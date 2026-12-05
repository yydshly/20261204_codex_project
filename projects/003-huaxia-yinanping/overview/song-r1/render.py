"""Render the same browser canvas and MiniMax track used by the public sample."""
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from threading import Thread
import argparse
import base64
import json
import math
import subprocess
import sys
import tempfile

from playwright.sync_api import sync_playwright
from PIL import Image

HERE=Path(__file__).resolve().parent
ROOT=HERE.parents[3]
AUDIO=ROOT/"docs/003-huaxia-yinanping/yinanping/overview/audio/reading.mp3"
FPS=24
STEPS=[
    ("thread-3",3.2,"ipad-thread-3.jpg"),
    ("emotion-hero-zong-ze",10.2,"ipad-zong-ze.jpg"),
    ("guard-medieval-yashan",19.2,"ipad-yashan.jpg"),
]
UNITS=json.loads((HERE/"cues.json").read_text(encoding="utf8"))
SECONDS=math.ceil(UNITS[-1]["end"]/1000)


class LocalHandler(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass


class LocalServer(ThreadingHTTPServer):
    request_queue_size=128


def open_stage(playwright,url):
    browser=playwright.chromium.launch(channel="chrome",headless=True)
    page=browser.new_page(viewport={"width":540,"height":960},device_scale_factor=2)
    errors=[]
    page.on("pageerror",lambda error:errors.append(str(error)))
    page.goto(url,wait_until="load",timeout=45000)
    page.wait_for_function("window.SONG_OVERVIEW?.ready",timeout=45000)
    return browser,page,errors


def artwork(url,output,checks=False):
    output.mkdir(parents=True,exist_ok=True)
    with sync_playwright() as play:
        browser,page,errors=open_stage(play,url)
        by_key={u["key"]:u for u in UNITS}
        for key,secs,name in STEPS:
            time=by_key[key]["start"]+secs*1000
            raw=page.evaluate("t=>window.SONG_OVERVIEW.jpeg(t,1366,1024,1,.93)",time)
            (output/name).write_bytes(base64.b64decode(raw))
        if checks:
            examples=[("era",2),("thread-1",4),
                      ("emotion-ed-bi-sheng",2),("emotion-middle-zheng-refugees",4),
                      ("emotion-hero-zong-ze",9),("emotion-hero-zong-ze",23.5),
                      ("guard-medieval-yashan",12),("closing",3)]
            for key,secs in examples:
                time=by_key[key]["start"]+secs*1000
                raw=page.evaluate("t=>window.SONG_OVERVIEW.jpeg(t)",time)
                (output/(key+"-"+str(secs)+".jpg")).write_bytes(base64.b64decode(raw))
        assert not errors,errors
        browser.close()


def encode_slice(url,frames,start,end,clip):
    count=(end-start)*FPS
    pipeline=subprocess.Popen(
        ["ffmpeg","-y","-v","error","-f","image2pipe","-vcodec","mjpeg","-framerate",str(FPS),"-i","-",
         "-an","-threads","2","-c:v","libx264","-preset","ultrafast","-crf","25","-g","48",
         "-pix_fmt","yuv420p",str(clip)],
        stdin=subprocess.PIPE,
    )
    try:
        with sync_playwright() as play:
            browser,page,errors=open_stage(play,url)
            for offset in range(0,count,8):
                payload=[start*1000+offset*1000/FPS,min(8,count-offset),FPS]
                pictures=page.evaluate("([s,n,f])=>window.SONG_OVERVIEW.batch(s,n,f)",payload)
                for i,jpeg in enumerate(pictures):
                    pixels=base64.b64decode(jpeg)
                    pipeline.stdin.write(pixels)
                    at=offset+i
                    if at%FPS==0:
                        with Image.open(BytesIO(pixels)) as proof:
                            proof.save(frames/(f"{start+at//FPS:03d}.jpg"),quality=74,optimize=True)
            assert not errors,errors
            browser.close()
    finally:
        pipeline.stdin.close()
        if pipeline.wait() and sys.exc_info()[0] is None:
            raise RuntimeError(f"ffmpeg failed for {start}–{end}s")
    print(f"{start:03d}–{end:03d}s",flush=True)


def full_sample(url,output,max_workers,proof):
    output.parent.mkdir(parents=True,exist_ok=True)
    proof.mkdir(parents=True,exist_ok=True)
    artwork(url,proof)
    with tempfile.TemporaryDirectory(prefix="huaxia-overview-video-") as temp:
        folder=Path(temp)
        ranges=[(left,min(left+30,SECONDS)) for left in range(0,SECONDS,30)]
        with ThreadPoolExecutor(max_workers=max_workers) as pool:
            jobs=[]
            for start,end in ranges:
                clip=folder/f"clip-{start:03d}.mp4"
                jobs.append(pool.submit(encode_slice,url,proof,start,end,clip))
            for job in jobs:
                job.result()
        stitch=folder/"concat.txt"
        stitch.write_text("".join(f"file 'clip-{start:03d}.mp4'\n" for start,_ in ranges),encoding="utf8")
        subprocess.run(["ffmpeg","-y","-v","error","-f","concat","-safe","0","-i",str(stitch),
                        "-i",str(AUDIO),"-map","0:v","-map","1:a","-c:v","libx264","-threads","10",
                        "-preset","veryfast","-crf","22","-maxrate","1450k","-bufsize","2600k","-c:a","aac",
                        "-b:a","128k","-movflags","+faststart","-shortest",str(output)],check=True)
    print(output,output.stat().st_size,flush=True)


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--video",type=Path)
    ap.add_argument("--proof",type=Path)
    ap.add_argument("--frames-dir",type=Path,default=HERE/"frames")
    ap.add_argument("--workers",type=int,default=5)
    ap.add_argument("--probe",type=Path)
    args=ap.parse_args()
    if not (args.video or args.proof or args.probe):
        ap.error("select --video or --proof")
    server=LocalServer(("127.0.0.1",0),partial(LocalHandler,directory=str(ROOT)))
    Thread(target=server.serve_forever,daemon=True).start()
    url=f"http://127.0.0.1:{server.server_port}/docs/003-huaxia-yinanping/yinanping/tour-song.html?render=1"
    try:
        if args.proof:
            artwork(url,args.proof,checks=True)
        if args.probe:
            args.probe.mkdir(parents=True,exist_ok=True)
            encode_slice(url,args.probe,0,2,args.probe/"probe.mp4")
        if args.video:
            full_sample(url,args.video,args.workers,args.frames_dir)
    finally:
        server.shutdown()


if __name__=="__main__":
    main()
