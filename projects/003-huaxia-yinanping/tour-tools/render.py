"""Render the published player, its exact timecodes, and its MiniMax audio."""
from concurrent.futures import ThreadPoolExecutor
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import argparse
import json
import math
from pathlib import Path
import subprocess
import threading
import wave

import numpy as np
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[3]
GUIDE = ROOT / "docs/003-huaxia-yinanping/yinanping"
ASSETS = GUIDE / "assets/tour"
DATA = GUIDE / "data/tour"
STORIES = {"guard-medieval-yashan": "yashan", "emotion-hero-lin-juemin": "lin-juemin",
           "emotion-folk-she-guardian": "she-guardian"}
RATE = 32000


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

class RenderServer(ThreadingHTTPServer):
    request_queue_size = 128


def pcm(path):
    data = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ar", str(RATE), "-ac", "1", "-f", "f32le", "-"],
                          capture_output=True, check=True).stdout
    return np.frombuffer(data, dtype=np.float32)


def mix(timeline, clips, output):
    sample_count = round(timeline["duration"] * RATE / 1000)
    voices = np.zeros(sample_count, np.float32)
    spoken = np.zeros(sample_count, np.float32)
    for frame in timeline["events"]:
        kind = frame["kind"]
        key = "background" if kind == "background" else str(frame["index"] + 1) if kind == "shot" else None
        if key is None:
            continue
        clip = clips[key]
        start = round((frame["start"] + frame["speech"]) * RATE / 1000)
        duration = round(clip["duration"] * RATE / 1000)
        line = pcm(ASSETS / "audio" / clip["file"])[:duration]
        voices[start:start + len(line)] = line
        spoken[start:start + len(line)] = 1
    ambience = np.resize(pcm(ASSETS / "air.mp3"), sample_count)
    source_level = np.sqrt(np.mean(voices[spoken > 0] ** 2))
    background_level = np.sqrt(np.mean(ambience ** 2))
    step = RATE // 25
    sample_gain = np.interp(np.arange(sample_count), np.arange(0, sample_count, step), 1 - .45 * spoken[::step])
    final = voices + ambience * (source_level / background_level) * 10 ** (-18 / 20) * sample_gain
    final *= min(1, .95 / np.max(np.abs(final)))
    with wave.open(str(output), "wb") as file:
        file.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        file.writeframes((final * 32767).astype("<i2").tobytes())


def render(identifier, url, args, clock, clips):
    stem = STORIES[identifier] + "-" + args.format
    book = clock[identifier]
    wav = args.output / (stem + ".wav")
    mix(book, clips[identifier], wav)
    frames = math.ceil(book["duration"] * args.fps / 1000)
    if args.preview_seconds:
        frames = min(frames, math.ceil(args.preview_seconds * args.fps))
    width, height = (1080, 1920) if args.format == "vertical" else (1920, 1080)
    target = args.output / (stem + ".mp4")
    command = ["ffmpeg","-y","-hide_banner","-v","error","-f","image2pipe","-vcodec","mjpeg","-framerate",str(args.fps),
               "-i","-","-i",str(wav),"-c:v","libx264","-threads","2","-preset","veryfast","-b:v","1480k",
               "-maxrate","1690k","-bufsize","3200k","-pix_fmt","yuv420p","-c:a","aac","-b:a","96k",
               "-shortest","-movflags","+faststart",str(target)]
    process = subprocess.Popen(command, stdin=subprocess.PIPE)
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(channel="chrome", headless=True)
            page = browser.new_page(viewport={"width": width // 2, "height": height // 2}, device_scale_factor=2)
            failures = []
            page.on("pageerror", lambda error: failures.append(str(error)))
            for attempt in range(3):
                try:
                    page.goto(url + "?render=1", wait_until="load")
                    page.evaluate("window.HUAXIA_TOUR_PLAYER.ready")
                    failures.clear()
                    break
                except Exception:
                    if attempt == 2:
                        raise
            cdp = page.context.new_cdp_session(page)
            import base64
            for frame in range(frames):
                page.evaluate("([id,ms]) => window.HUAXIA_TOUR_PLAYER.renderAt(id,ms)",
                              [identifier, frame * 1000 / args.fps])
                capture = cdp.send("Page.captureScreenshot", {"format":"jpeg","quality":82,"captureBeyondViewport":False,
                    "clip":{"x":0,"y":0,"width":width//2,"height":height//2,"scale":2}})
                process.stdin.write(base64.b64decode(capture["data"]))
                if frame and frame % (10 * args.fps) == 0:
                    print(stem, round(frame / args.fps), "/", round(frames / args.fps), "seconds", flush=True)
            if failures:
                raise RuntimeError(f"{stem}: {failures}")
    finally:
        process.stdin.close()
        code = process.wait()
        if code:
            raise RuntimeError(f"ffmpeg failed: {stem} ({code})")
    if target.stat().st_size > 20_000_000:
        raise RuntimeError(f"Review video exceeds 20 MB: {target}")
    verified = subprocess.run(["ffprobe","-v","error","-select_streams","v:0","-show_entries","stream=width,height",
                              "-of","csv=p=0",str(target)],capture_output=True,text=True,check=True).stdout.strip()
    if verified != f"{width},{height}":
        raise RuntimeError(f"Unexpected exported dimensions: {target}: {verified}")
    print(target, target.stat().st_size, "bytes", flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--format", choices=["vertical","horizontal"], default="vertical")
    parser.add_argument("--fps", type=int, default=24)
    parser.add_argument("--preview-seconds", type=float)
    parser.add_argument("--story", choices=list(STORIES))
    parser.add_argument("--jobs", type=int, default=2)
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    http = RenderServer(("127.0.0.1", 0), partial(Quiet,directory=str(ROOT/"docs")))
    threading.Thread(target=http.serve_forever,daemon=True).start()
    url = f"http://127.0.0.1:{http.server_port}/003-huaxia-yinanping/yinanping/tour.html"
    clocks = json.loads((DATA/"tour-timelines.json").read_text(encoding="utf-8"))["stories"]
    audio = json.loads((DATA/"tour-audio.json").read_text(encoding="utf-8"))["stories"]
    with ThreadPoolExecutor(max_workers=args.jobs) as workers:
        pending = [workers.submit(render,identifier,url,args,clocks,audio) for identifier in ([args.story] if args.story else STORIES)]
        for result in pending:
            result.result()


if __name__ == "__main__":
    main()
