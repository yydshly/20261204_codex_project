"""Render the separate look-dev stage from the existing map and narration assets."""
import argparse
import base64
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import math
from pathlib import Path
import subprocess
import tempfile
from threading import Thread
import wave

import numpy as np
from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
ASSETS = ROOT / "docs/003-huaxia-yinanping/yinanping/assets/tour/audio"
RATE = 32000
FPS = 24
SOUND = json.loads((HERE / "audio.json").read_text(encoding="utf-8"))
SAMPLES = {kind: value["duration"] for kind, value in SOUND.items()}
STILLS = {"prologue": ("01-prologue.png", 252), "song": ("02-song-era.png", 30), "roles": ("03-puppet-sheet.png", 48)}


class Server(ThreadingHTTPServer):
    request_queue_size = 96


class StageHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, seed, **kwargs):
        self.seed = seed
        super().__init__(*args, **kwargs)

    def log_message(self, *_):
        pass

    def do_GET(self):
        if self.path != "/look-dev-data.json":
            return super().do_GET()
        self.send_response(200)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(self.seed)))
        self.end_headers()
        self.wfile.write(self.seed)


def read_voice(clip):
    raw = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(ASSETS / clip), "-ar", str(RATE), "-ac", "1", "-f", "f32le", "-"],
        capture_output=True, check=True,
    ).stdout
    return np.frombuffer(raw, dtype=np.float32)


def ambient(kind, size):
    rng = np.random.default_rng(331 if kind == "yashan" else 814)
    source = rng.normal(0, 1, size)
    bins = np.fft.rfftfreq(size, 1 / RATE)
    # A low, diffuse wash; no sampled audio or specific reenactment audio.
    lo, hi = (100, 1350) if kind == "yashan" else (78, 670)
    response = np.minimum(1, bins / lo) ** 2 / (1 + (bins / hi) ** 4) / (1 + bins / 170)
    filtered = np.fft.irfft(np.fft.rfft(source) * response, n=size)
    t = np.arange(size) / RATE
    if kind == "yashan":
        filtered *= .32 + .68 * (.5 + .5 * np.sin(2 * np.pi * t / 4.4 - 1.1)) ** 2
    else:
        filtered *= .4 + .6 * (.5 + .5 * np.sin(2 * np.pi * t / 6)) ** 2
    filtered *= np.minimum(1, t / .45) * np.minimum(1, (t[-1] - t) / .62)
    return filtered


def soundtrack(kind, voice, path):
    samples = SAMPLES[kind] * RATE
    beds = ambient(kind, samples)
    words = np.zeros(samples, np.float32)
    spans = np.zeros(samples, dtype=bool)
    if kind == "yashan":
        for excerpt in SOUND[kind]["voice"]["clips"]:
            clip = voice[excerpt["shot"]]
            count = excerpt.get("sentences")
            end = clip["duration"] if count is None else clip["sentences"][count - 1]["end"]
            start = round(excerpt["start"] * RATE)
            record = read_voice(clip["file"])[: round(end * RATE / 1000)]
            words[start:start + len(record)] = record
            spans[start:start + len(record)] = True
    reference = np.sqrt(np.mean(words[spans] ** 2)) if np.any(spans) else .18
    beds *= reference * 10 ** (SOUND[kind]["ambient"]["relativeDb"] / 20) / np.sqrt(np.mean(beds ** 2))
    audio = words + beds * np.where(spans, .65, 1)
    audio *= min(1, .93 / np.max(np.abs(audio)))
    with wave.open(str(path), "wb") as wav:
        wav.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        wav.writeframes((audio * 32767).astype("<i2").tobytes())


def prepare(pw, url):
    browser = pw.chromium.launch(channel="chrome", headless=True)
    page = browser.new_page(viewport={"width":540,"height":960}, device_scale_factor=2, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url, wait_until="load")
    page.wait_for_function("window.LOOK_DEV?.ready")
    return page, errors


def frame(page, kind, seconds):
    return page.evaluate("([kind,t])=>window.LOOK_DEV.render(kind,t)", [kind,seconds])


def proof(url, output):
    with sync_playwright() as pw:
        page, errors = prepare(pw,url)
        for kind,(name,count) in STILLS.items():
            assert int(frame(page,kind,0)["actors"]) == count
            page.screenshot(path=str(output/name),scale="device")
        for kind,seconds in [("yashan",4.5),("yashan",13),("yizhou",4.5),("yizhou",12)]:
            frame(page,kind,seconds)
            page.screenshot(path=str(output/f"{kind}-{seconds}.png"),scale="device")
        assert not errors, errors


def full_sample(url, kind, data, output, videos):
    target = videos / (kind + "-look-dev.mp4")
    shot_dir = output / "frames" / kind
    shot_dir.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="huaxia-look-audio-") as scratch:
        audio = Path(scratch) / "track.wav"
        soundtrack(kind,data["voice"],audio)
        pipeline = subprocess.Popen(
            ["ffmpeg","-y","-v","error","-f","image2pipe","-vcodec","mjpeg","-framerate",str(FPS),"-i","-",
             "-i",str(audio),"-c:v","libx264","-threads","2","-preset","fast","-crf","19","-pix_fmt","yuv420p",
             "-c:a","aac","-b:a","128k","-movflags","+faststart","-shortest",str(target)],
            stdin=subprocess.PIPE,
        )
        try:
            with sync_playwright() as pw:
                page, errors=prepare(pw,url)
                cdp=page.context.new_cdp_session(page)
                still_interval = FPS//2
                for i in range(FPS*SAMPLES[kind]):
                    frame(page,kind,i/FPS)
                    capture=cdp.send("Page.captureScreenshot",{
                        "format":"jpeg","quality":88,"captureBeyondViewport":False,
                        "clip":{"x":0,"y":0,"width":540,"height":960,"scale":2}
                    })
                    image = base64.b64decode(capture["data"])
                    pipeline.stdin.write(image)
                    if i%still_interval==0:
                        seconds, sub = divmod(i, FPS)
                        path = shot_dir / f"{seconds:02d}-{5 if sub else 0}.jpg"
                        path.write_bytes(image)
                assert not errors,errors
        finally:
            pipeline.stdin.close()
            if pipeline.wait():
                raise RuntimeError(f"ffmpeg could not encode {kind}")
    print(kind, SAMPLES[kind], "seconds,", SAMPLES[kind]*2, "frame proofs", target.stat().st_size, "bytes",flush=True)


def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--proof",type=Path)
    parser.add_argument("--videos",type=Path)
    args=parser.parse_args()
    if not args.proof and not args.videos:
        raise SystemExit("Supply --proof or a separate --videos directory.")
    with tempfile.TemporaryDirectory(prefix="huaxia-look-data-") as scratch:
        datafile=Path(scratch)/"seed.json"
        subprocess.run(["node",str(HERE/"compile.mjs"),str(datafile)],cwd=ROOT,check=True)
        seed=datafile.read_bytes()
        server=Server(("127.0.0.1",0),partial(StageHandler,seed=seed,directory=str(ROOT)))
        Thread(target=server.serve_forever,daemon=True).start()
        url=f"http://127.0.0.1:{server.server_port}/projects/003-huaxia-yinanping/look-dev/stage.html"
        if args.proof:
            args.proof.mkdir(parents=True,exist_ok=True)
            proof(url,args.proof)
        else:
            args.videos.mkdir(parents=True,exist_ok=True)
            output=HERE/"samples"
            output.mkdir(parents=True,exist_ok=True)
            with sync_playwright() as pw:
                page, errors=prepare(pw,url)
                for kind,(name,count) in STILLS.items():
                    assert int(frame(page,kind,0)["actors"]) == count
                    page.screenshot(path=str(output/name),scale="device")
                assert not errors,errors
            with ThreadPoolExecutor(max_workers=2) as workers:
                jobs=[workers.submit(full_sample,url,kind,json.loads(seed),output,args.videos) for kind in SAMPLES]
                for job in jobs:
                    job.result()
        server.shutdown()


if __name__ == "__main__":
    main()
