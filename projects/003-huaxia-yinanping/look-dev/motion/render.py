"""Render the approved storyboard and the two frame-accurate review samples."""
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from io import BytesIO
from pathlib import Path
from threading import Thread
import argparse
import base64
import json
import subprocess
import sys
import tempfile
import wave

import numpy as np
from PIL import Image
from playwright.sync_api import sync_playwright

MOTION=Path(__file__).resolve().parent
LOOK=MOTION.parent
sys.path.insert(0,str(LOOK))
from render import FPS, RATE, ROOT, Server, StageHandler, ambient, read_voice
sys.path.insert(0,str(LOOK/"hero"))
from accuracy import PLANES, geometry
from compose import export

TIMES=json.loads((MOTION/"timeline.json").read_text(encoding="utf-8"))
POSTERS={
    "yashan-b-r3":("yashan","yashan-b"),
    "yashan-wide-r3":("yashan","yashan-wide"),
    "yizhou-b-r3":("yizhou","yizhou-b"),
}
VIDEO_NAMES={"yashan":"yashan-motion-r3.mp4","yizhou":"yizhou-motion-r3.mp4"}


def prepare(playwright,url):
    browser=playwright.chromium.launch(channel="chrome",headless=True)
    page=browser.new_page(viewport={"width":540,"height":960},device_scale_factor=2)
    errors=[]
    page.on("pageerror",lambda exc:errors.append(str(exc)))
    page.goto(url,wait_until="load")
    page.wait_for_function("window.MOTION?.ready")
    return browser,page,errors


def soundtrack(kind,voice,filename):
    plan=TIMES[kind]
    frames=plan["duration"]*RATE
    beds=ambient(kind,frames)
    words=np.zeros(frames,np.float32)
    speaking=np.zeros(frames,dtype=bool)
    for item in plan["voices"]:
        clip=voice[item["shot"]]
        sentences=clip["sentences"][:item.get("sentences")]
        end=round(sentences[-1]["end"]*RATE/1000)
        record=read_voice(clip["file"])[:end]
        start=round(item["start"]*RATE)
        assert start+len(record)<=frames and not np.any(speaking[start:start+len(record)])
        words[start:start+len(record)]=record
        for phrase in sentences:
            left=start+round(phrase["start"]*RATE/1000)
            right=start+round(phrase["end"]*RATE/1000)
            speaking[left:right]=True
    reference=np.sqrt(np.mean(words[speaking]**2)) if np.any(speaking) else .24
    beds*=reference*10**(plan["relativeDb"]/20)/np.sqrt(np.mean(beds**2))
    audio=words+beds*np.where(speaking,.70,1)
    audio*=min(1,.94/np.max(np.abs(audio)))
    with wave.open(str(filename),"wb") as out:
        out.setparams((1,2,RATE,0,"NONE",""))
        out.writeframes((audio*32767).astype("<i2").tobytes())


def check_transition(page,kind):
    plan=TIMES[kind]
    for name,before,after in [("lift","map","stage"),("lower","stage","map")]:
        a,b=plan[name]
        calls=[a-.01,(a+b)/2,b+.01]
        frames=page.evaluate("([kind,ts])=>ts.map(t=>window.MOTION.render(kind,t))",[kind,calls])
        assert frames[0]["space"]==before and frames[-1]["space"]==after,frames
        assert frames[1]["transition"]>.999,frames


def posters(url,data):
    with sync_playwright() as pw:
        browser,page,errors=prepare(pw,url)
        for name,(kind,plane_id) in POSTERS.items():
            plane=PLANES[plane_id]
            photo=page.evaluate("([k,w,h])=>window.MOTION.poster(k,w,h)",[kind,plane.width,plane.height])
            layers=[Image.open(BytesIO(base64.b64decode(p))).convert("RGBA") for p in photo]
            accurate,_=geometry(plane_id,plane,data)
            export(name,(accurate,*layers))
            print(name,flush=True)
        for kind in TIMES:
            check_transition(page,kind)
        assert not errors,errors
        browser.close()


def movie(url,kind,data,target,video_dir,quick=False):
    plan=TIMES[kind]
    frames=target/kind
    frames.mkdir(parents=True,exist_ok=True)
    duration=plan["duration"]
    with tempfile.TemporaryDirectory(prefix="huaxia-r3-audio-") as scratch:
        track=Path(scratch)/"sound.wav"
        soundtrack(kind,data["voice"],track)
        if not quick:
            out=video_dir/VIDEO_NAMES[kind]
            encoder=subprocess.Popen(
                ["ffmpeg","-y","-v","error","-f","image2pipe","-vcodec","mjpeg","-framerate",str(FPS),"-i","-",
                 "-i",str(track),"-c:v","libx264","-threads","3","-preset","fast","-crf","22",
                 "-pix_fmt","yuv420p","-c:a","aac","-b:a","128k","-movflags","+faststart","-shortest",str(out)],
                stdin=subprocess.PIPE,
            )
        with sync_playwright() as pw:
            browser,page,errors=prepare(pw,url)
            check_transition(page,kind)
            steps=range(0,FPS*duration,FPS//2) if quick else range(FPS*duration)
            try:
                for i in steps:
                    jpeg=page.evaluate("([id,t])=>window.MOTION.jpeg(id,t)",[kind,i/FPS])
                    pixels=base64.b64decode(jpeg)
                    if not quick:
                        encoder.stdin.write(pixels)
                    if i%(FPS//2)==0:
                        seconds,remainder=divmod(i,FPS)
                        (frames/f"{seconds:02d}-{5 if remainder else 0}.jpg").write_bytes(pixels)
            finally:
                if not quick:
                    encoder.stdin.close()
                    if encoder.wait():
                        raise RuntimeError(f"Video encoder failed for {kind}")
            assert not errors,errors
            browser.close()
    print(kind,duration,"seconds,",duration*2,"proofs",flush=True)


def main():
    cli=argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--posters",action="store_true")
    cli.add_argument("--quick",type=Path)
    cli.add_argument("--videos",type=Path)
    args=cli.parse_args()
    if not (args.posters or args.videos or args.quick):
        cli.error("select --posters, --quick FRAME_DIR or --videos REVIEW_VIDEO_DIR")
    with tempfile.TemporaryDirectory(prefix="huaxia-r3-data-") as scratch:
        seedpath=Path(scratch)/"seed.json"
        subprocess.run(["node",str(LOOK/"compile.mjs"),str(seedpath)],cwd=ROOT,check=True)
        seed=seedpath.read_bytes()
        data=json.loads(seed)
        server=Server(("127.0.0.1",0),partial(StageHandler,seed=seed,directory=str(ROOT)))
        Thread(target=server.serve_forever,daemon=True).start()
        url=f"http://127.0.0.1:{server.server_port}/projects/003-huaxia-yinanping/look-dev/motion/stage.html"
        try:
            if args.posters:
                posters(url,data)
            if args.videos or args.quick:
                if args.videos:
                    args.videos.mkdir(parents=True,exist_ok=True)
                with ThreadPoolExecutor(max_workers=2) as workers:
                    jobs=[workers.submit(movie,url,kind,data,args.quick or MOTION,args.videos,bool(args.quick)) for kind in TIMES]
                    for job in jobs:
                        job.result()
        finally:
            server.shutdown()


if __name__=="__main__":
    main()
