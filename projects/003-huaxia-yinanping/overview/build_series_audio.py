"""Record the full 003 overview using one voice throughout."""

from argparse import ArgumentParser
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
from tempfile import TemporaryDirectory
import wave

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUTPUT = ROOT / "docs/003-huaxia-yinanping/yinanping/overview/voice"
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE.parent / "tour-tools"))
from build_audio import MODEL, RATE, VOICE, config, request_clip


def at(milliseconds):
    return milliseconds * RATE // 1000


def prepare_wave(data):
    waveform = np.frombuffer(data, dtype="<i2").astype(np.float32) / 32768
    voiced = np.flatnonzero(np.abs(waveform) > .005)
    if not len(voiced):
        raise ValueError("The recording contains no audible speech")
    waveform = waveform[max(0, voiced[0] - at(22)):voiced[-1] + at(57)]
    peak = float(np.max(np.abs(waveform)))
    volume = float(np.sqrt(np.mean(waveform[np.abs(waveform) > .005] ** 2)))
    return waveform * min(.90 / peak, .113 / max(volume, .01), 1.7)


def voice_clip(text, speed, authorization, cache):
    return prepare_wave(request_clip(text, speed, authorization, cache))


def windows_recordings(order, stage):
    # Read historical year digits in their usual Mandarin form. Captions
    # retain the original spelling and punctuation from the verified corpus.
    digits = str.maketrans("0123456789", "零一二三四五六七八九")
    plan = [{"text": re.sub(r"\d{2,4}(?=\s*年)", lambda match: match[0].translate(digits), text),
             "quote": speed < .9} for text, speed in order]
    script = stage / "windows-plan.json"
    script.write_text(json.dumps(plan, ensure_ascii=False), encoding="utf-8")
    shell = shutil.which("pwsh") or "powershell.exe"
    subprocess.run([shell, "-NoProfile", "-File", str(HERE / "record_windows.ps1"),
                    "-Plan", str(script), "-Destination", str(stage)], check=True)
    recordings = {}
    for index, key in enumerate(order):
        with wave.open(str(stage / f"{index:04}.wav"), "rb") as item:
            assert (item.getframerate(), item.getnchannels(), item.getsampwidth()) == (RATE, 1, 2)
            recordings[key] = prepare_wave(item.readframes(item.getnframes()))
    return recordings


def atmosphere(frame, duration, rng):
    t = np.arange(at(duration), dtype=np.float32) / RATE
    sound = np.zeros(len(t), dtype=np.float32)
    if frame["kind"] in ("prologue", "background", "thread", "closing", "epilogue"):
        envelope = np.clip(np.minimum(t / .90, (min(t[-1], 5.1) - t) / 1.2), 0, 1)
        sound += (.75 * np.sin(t * (2 * np.pi * 196)) +
                  .16 * np.sin(t * (2 * np.pi * 392.1))) * envelope * .005
    if frame["focus"] and frame["action"]:
        width = min(len(t), at(1040))
        raw = rng.normal(0, 1, width)
        soft = np.convolve(raw, np.ones(22) / 22, mode="same")
        swell = np.sin(np.pi * np.arange(width) / width) ** 2
        sound[:width] += soft * swell * .010
    return sound


def assemble(frame, recordings, rng):
    start = 300
    pieces = []
    for line in frame["lines"]:
        if line["kind"] == "quote":
            start += 230
        spoken = recordings[(line["text"], pace(line))]
        length = (len(spoken) * 1000 + RATE - 1) // RATE
        end = start + length
        pieces.append(({**line, "start": start, "end": end}, spoken))
        start = end + (600 if line["kind"] == "quote" else 360)
    tail = 300 if frame["kind"] in ("thread", "closing", "epilogue") else 170
    duration = max(frame["minimum"], start + tail)
    sound = atmosphere(frame, duration, rng)
    for cue, wave in pieces:
        index = at(cue["start"])
        sound[index:index + len(wave)] += wave
    chunk = (np.clip(sound, -.98, .98) * 32767).astype("<i2").tobytes()
    return chunk, {"key": frame["key"], "shot": frame["shot"], "length": duration,
                   "cues": [cue for cue, _ in pieces]}


def pace(line):
    return .88 if line["kind"] == "quote" else .96


def chapter_track(chapter, recordings, build_dir, output):
    rng = np.random.default_rng(46706)
    target = build_dir / (chapter["chapter"] + ".mp3")
    args = ["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(RATE),
            "-ac", "1", "-i", "-", "-codec:a", "libmp3lame", "-b:a", "64k", str(target)]
    frames = []
    with subprocess.Popen(args, stdin=subprocess.PIPE) as encoder:
        for frame in chapter["frames"]:
            chunk, metadata = assemble(frame, recordings, rng)
            encoder.stdin.write(chunk)
            frames.append(metadata)
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError("Could not encode " + chapter["chapter"])
    fingerprint = hashlib.sha256(target.read_bytes()).hexdigest()[:12]
    path = output / (chapter["chapter"] + "-" + fingerprint + ".mp3")
    if not path.exists():
        shutil.copy2(target, path)
    duration = sum(frame["length"] for frame in frames)
    print(f"{chapter['chapter']}: {duration / 1000:.2f}s, {len(frames)} frames", flush=True)
    return {"chapter": chapter["chapter"], "file": path.name, "duration": duration, "frames": frames}


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--provider", choices=("minimax", "windows"), default="minimax")
    parser.add_argument("--spine", action="store_true", help="Record the map-led overview")
    parser.add_argument("--env-file", type=Path)
    parser.add_argument("--cache", type=Path)
    parser.add_argument("--workers", type=int, default=5)
    args = parser.parse_args()
    if args.provider == "minimax" and not args.cache:
        parser.error("--cache is required for MiniMax")
    output = OUTPUT.with_name("spine-voice") if args.spine else OUTPUT
    output.mkdir(parents=True, exist_ok=True)
    plan_script = "spine-voice-plan.mjs" if args.spine else "voice-plan.mjs"
    plan = json.loads(subprocess.check_output(["node", str(HERE / plan_script)], encoding="utf-8"))
    order = dict.fromkeys((line["text"], pace(line)) for part in plan for frame in part["frames"] for line in frame["lines"])
    print(f"Recording {len(order)} unique lines with {args.provider}", flush=True)
    with TemporaryDirectory(prefix="huaxia-series-voice-") as build_dir:
        stage = Path(build_dir)
        if args.provider == "windows":
            provider, model, voice = "Windows Speech", "System.Speech", "Microsoft Kangkang"
            recordings = windows_recordings(order, stage)
        else:
            provider, model, voice = "MiniMax", MODEL, VOICE
            authorization = config(args.env_file)
            args.cache.mkdir(parents=True, exist_ok=True)
            with ThreadPoolExecutor(max_workers=args.workers) as pool:
                jobs = {line: pool.submit(voice_clip, *line, authorization, args.cache) for line in order}
                recordings = {line: job.result() for line, job in jobs.items()}
        tracks = [chapter_track(part, recordings, stage, output) for part in plan]
    manifest = {"provider": provider, "model": model, "voice": voice,
                "duration": sum(track["duration"] for track in tracks), "tracks": tracks}
    pending = output / "manifest.pending.json"
    pending.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    pending.replace(output / "manifest.json")
    print(f"Complete: {len(tracks)} tracks, {manifest['duration'] / 1000:.2f}s", flush=True)


if __name__ == "__main__":
    main()
