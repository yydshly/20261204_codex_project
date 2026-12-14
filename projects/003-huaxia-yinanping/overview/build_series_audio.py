"""Record the full 003 overview using one voice throughout."""

from argparse import ArgumentParser
from concurrent.futures import ThreadPoolExecutor, as_completed
import hashlib
import json
from pathlib import Path
import re
import shutil
import subprocess
import sys
import time
from threading import Lock
from tempfile import TemporaryDirectory
import wave

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
OUTPUT = ROOT / "docs/003-huaxia-yinanping/yinanping/overview/voice"
sys.dont_write_bytecode = True
sys.path.insert(0, str(HERE.parent / "tour-tools"))
from build_audio import MODEL, RATE, VOICE, clip_cache, clip_request, config, request_clip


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


def voice_clip(text, speed, authorization, cache, before_request):
    return prepare_wave(request_clip(text, speed, authorization, cache, before_request))


def request_batch(lines, authorization, cache, before_request):
    if len(lines) == 1:
        return {lines[0]: voice_clip(*lines[0], authorization, cache, before_request)}
    # MiniMax's explicit pause marker keeps each cue separable while making
    # one TTS request. The waveform is measured before subtitle assembly.
    joined = "<#1.7#>".join(text for text, _ in lines)
    data = request_clip(joined, lines[0][1], authorization, cache, before_request)
    waveform = np.frombuffer(data, dtype="<i2")
    active = np.flatnonzero(np.abs(waveform.astype(np.int32)) > 163)
    gaps = np.flatnonzero(np.diff(active) > at(1000))
    if len(gaps) != len(lines) - 1:
        return {line: voice_clip(*line, authorization, cache, before_request) for line in lines}
    cuts = (active[gaps] + active[gaps + 1]) // 2
    clips = {}
    for line, part in zip(lines, np.split(waveform, cuts), strict=True):
        raw = part.tobytes()
        clips[line] = prepare_wave(raw)
        clip_cache(clip_request(*line), cache).with_suffix(".pcm").write_bytes(raw)
    return clips


def minimax_recordings(order, authorization, cache, workers, batch):
    batches = []
    if batch:
        waiting = {}
        for line in order:
            entry = clip_cache(clip_request(*line), cache)
            if entry.exists() or entry.with_suffix(".pcm").exists():
                batches.append([line])
            else:
                waiting.setdefault(line[1], []).append(line)
        for lines in waiting.values():
            batches.extend(lines[i:i + batch] for i in range(0, len(lines), batch))
    else:
        batches = [[line] for line in order]

    recordings = {}
    gate = Lock()
    next_request = 0.0

    def wait_turn():
        nonlocal next_request
        with gate:
            time.sleep(max(0.0, next_request - time.monotonic()))
            next_request = time.monotonic() + 2.4

    def record(lines):
        if len(lines) == 1:
            key = lines[0]
            raw = clip_cache(clip_request(*key), cache).with_suffix(".pcm")
            if raw.exists():
                return {key: prepare_wave(raw.read_bytes())}
        return request_batch(lines, authorization, cache, wait_turn)

    with ThreadPoolExecutor(max_workers=workers) as pool:
        jobs = [pool.submit(record, lines) for lines in batches]
        checkpoint = 50
        try:
            for job in as_completed(jobs):
                recordings.update(job.result())
                if len(recordings) >= checkpoint:
                    print(f"MiniMax clips: {len(recordings)}/{len(order)}", flush=True)
                    checkpoint += 50
        except BaseException:
            for job in jobs:
                job.cancel()
            raise
    return recordings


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


def even_out_pauses(recording):
    window = at(10)
    blocks = recording[:len(recording) // window * window].reshape(-1, window)
    energy = np.sqrt(np.mean(blocks ** 2, axis=1))
    peak = np.max(np.abs(blocks), axis=1)
    audible = np.flatnonzero((energy > .007) | (peak > .027)) * window
    if not len(audible):
        return recording
    # Measure brief windows so a stray quiet sample does not split a pause.
    # Keep the edges of each phrase and crossfade only inside the silence.
    parts = []
    start = max(0, audible[0] - at(25))
    fade = np.linspace(0, 1, at(8), dtype=np.float32)
    for gap in np.flatnonzero(np.diff(audible) > at(265)):
        end = audible[gap] + window + at(95)
        start_next = audible[gap + 1] - at(95)
        parts.append(recording[start:end - len(fade)])
        parts.append(recording[end - len(fade):end] * (1 - fade) +
                     recording[start_next:start_next + len(fade)] * fade)
        start = start_next + len(fade)
    parts.append(recording[start:audible[-1] + window + at(40)])
    return np.concatenate(parts)


def assemble(frame, recordings, rng):
    pacing = frame.get("pacing")
    even = pacing == "even"
    start = 85 if even else 120 if pacing == "continuous" else 300
    pauses = {"quote": 205} if even else {"question": 680, "resolution": 460, "quote": 600}
    sentence_pause = 145 if even else 360
    pieces = []
    for line in frame["lines"]:
        if line["kind"] == "quote":
            if not even:
                start += 230
            elif pieces and pieces[-1][0]["kind"] != "quote":
                start += 60
        spoken = recordings[(line["text"], pace(line))]
        if even:
            spoken = even_out_pauses(spoken)
        length = (len(spoken) * 1000 + RATE - 1) // RATE
        end = start + length
        pieces.append(({**line, "start": start, "end": end}, spoken))
        start = end + pauses.get(line["kind"], sentence_pause)
    if pacing in ("even", "continuous"):
        tail = 240 if even else 190
        duration = max(frame["minimum"], pieces[-1][0]["end"] + tail)
    else:
        tail = 300 if frame["kind"] in ("thread", "closing", "epilogue") else 170
        duration = max(frame["minimum"], start + tail)
    sound = atmosphere(frame, duration, rng)
    for cue, wave in pieces:
        index = at(cue["start"])
        sound[index:index + len(wave)] += wave
    chunk = (np.clip(sound, -.98, .98) * 32767).astype("<i2").tobytes()
    metadata = {"key": frame["key"], "shot": frame["shot"], "length": duration,
                "cues": [cue for cue, _ in pieces]}
    if pacing in ("even", "continuous"):
        metadata["pacing"] = pacing
    return chunk, metadata


def pace(line):
    return {"question": .91, "resolution": .92, "quote": .88}.get(line["kind"], .96)


def frame_key(frame):
    return frame["key"], frame["shot"]


def matches(frame, previous):
    return previous and previous.get("pacing") == frame.get("pacing") and previous["length"] >= frame["minimum"] and frame["lines"] == [
        {key: cue[key] for key in ("kind", "text")} for cue in previous["cues"]
    ]


def file_digest(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1 << 20), b""):
            digest.update(block)
    return digest.hexdigest()


def recover_episode_level(chunk, frame):
    """Restore quiet, previously MP3-only speech once, without retiming any cues."""
    samples = np.frombuffer(chunk, dtype="<i2").astype(np.float32) / 32768
    # Measure only the narrated intervals. Keep one gain for the entire shot,
    # including its pauses, so a quiet syllable is never separately boosted.
    levels = []
    for cue in frame["cues"]:
        voice = samples[at(cue["start"]):at(cue["end"])]
        if voice.size:
            levels.append(float(np.sqrt(np.mean(voice ** 2))))
    level = float(np.median(levels)) if levels else 0
    if not .001 <= level < .074:
        return chunk
    samples *= min(.086 / level, 32)
    # A few peaks may have survived much louder than the rest of an old take.
    hot = np.abs(samples) > .76
    peaks = samples[hot]
    samples[hot] = np.sign(peaks) * (.76 + .17 * np.tanh((np.abs(peaks) - .76) / .17))
    return np.rint(samples * 32767).astype("<i2").tobytes()


def chapter_track(chapter, recordings, build_dir, output, previous=None, episodes=False, rerecord=(), cache=None,
                  overview_source=None):
    rng = np.random.default_rng(46706)
    target = build_dir / (chapter["chapter"] + ".mp3")
    args = ["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(RATE),
            "-ac", "1", "-i", "-", "-codec:a", "libmp3lame", "-b:a", "64k", str(target)]
    frames = []
    # Re-encoding an MP3 on every append progressively lowers the old voices.
    # Retain one lossless, pre-encoder master per chapter in the local cache.
    master = None
    if cache is not None and episodes:
        master = cache / "episode-masters" / (chapter["chapter"] + ".flac")
        master.parent.mkdir(parents=True, exist_ok=True)
        signature = master.with_suffix(".json")
        staged = build_dir / master.name
        args.extend(["-c:a", "flac", "-compression_level", "2", str(staged)])
    reused = {}
    lossless = False
    if previous:
        if master and master.is_file() and signature.is_file():
            try:
                saved = json.loads(signature.read_text(encoding="utf-8"))
                lossless = saved["file"] == previous["file"] and saved["sha256"] == file_digest(master)
            except (OSError, ValueError, KeyError, TypeError):
                pass
        source = master if lossless else output / previous["file"]
        samples = subprocess.check_output(
            ["ffmpeg", "-v", "error", "-i", str(source),
             "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-"]
        )
        # MP3 decoder padding varies. Only adjust silence after the final cue.
        expected = at(previous["duration"]) * 2
        if len(samples) != expected:
            last = previous["frames"][-1]
            tail = last["length"] - last["cues"][-1]["end"]
            if lossless or abs(len(samples) - expected) > at(min(tail, 75)) * 2:
                raise ValueError(f"Unexpected chapter length: {source.name}")
            samples = samples[:expected].ljust(expected, b"\0")
        elapsed = 0
        for frame in previous["frames"]:
            end = elapsed + frame["length"]
            reused[frame_key(frame)] = (samples[at(elapsed)*2:at(end)*2], frame)
            elapsed = end
    if overview_source:
        source_dir, overview = overview_source
        audio = subprocess.check_output(
            ["ffmpeg", "-v", "error", "-i", str(source_dir / overview["file"]),
             "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-"]
        )
        excerpts = {}
        elapsed = 0
        for frame in overview["frames"]:
            end = elapsed + frame["length"]
            excerpts[frame_key(frame)] = (audio[at(elapsed)*2:at(end)*2], frame)
            elapsed = end
        for frame in chapter["frames"]:
            if not frame.get("recordedAs"):
                continue
            chunk, original = excerpts[frame_key(frame["recordedAs"])]
            reused[frame_key(frame)] = (chunk, {**original, "key":frame["key"], "shot":frame["shot"]})
    with subprocess.Popen(args, stdin=subprocess.PIPE) as encoder:
        plan = chapter["frames"]
        for index, frame in enumerate(plan):
            old = reused.get(frame_key(frame))
            if frame["key"] not in rerecord and old and matches(frame, old[1]):
                chunk, metadata = old
                if master and not lossless:
                    chunk = recover_episode_level(chunk, metadata)
            else:
                chunk, metadata = assemble(frame, recordings, rng)
            if episodes and (index == len(plan) - 1 or plan[index + 1]["key"] != frame["key"]):
                # Older episodes reserved several seconds for the last map. Keep a short
                # beat after the last word so the next story can play in the same track.
                end = metadata["cues"][-1]["end"] + 270
                if metadata["length"] > end:
                    chunk = chunk[:at(end) * 2]
                    metadata = {**metadata, "length": end}
            encoder.stdin.write(chunk)
            frames.append(metadata)
        encoder.stdin.close()
        if encoder.wait():
            raise RuntimeError("Could not encode " + chapter["chapter"])
    fingerprint = hashlib.sha256(target.read_bytes()).hexdigest()[:12]
    path = output / (chapter["chapter"] + "-" + fingerprint + ".mp3")
    if not path.exists():
        shutil.copy2(target, path)
    if master:
        pending = master.with_suffix(".flac.partial")
        shutil.copyfile(staged, pending)
        stamp = {"file": path.name, "sha256": file_digest(pending)}
        pending.replace(master)
        signature.write_text(json.dumps(stamp), encoding="utf-8")
    duration = sum(frame["length"] for frame in frames)
    print(f"{chapter['chapter']}: {duration / 1000:.2f}s, {len(frames)} frames", flush=True)
    return {"chapter": chapter["chapter"], "file": path.name, "duration": duration, "frames": frames}


def cached_episode_plan(plan, cache):
    def available(line):
        path = clip_cache(clip_request(line["text"], pace(line)), cache)
        return path.is_file() or path.with_suffix(".pcm").is_file()

    selected = []
    for chapter in plan:
        incomplete = {frame["key"] for frame in chapter["frames"] if not all(map(available, frame["lines"]))}
        frames = [frame for frame in chapter["frames"] if frame["key"] not in incomplete]
        if frames:
            selected.append({**chapter, "frames": frames})
    return selected


def main():
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--provider", choices=("minimax", "windows"), default="minimax")
    output_kind = parser.add_mutually_exclusive_group()
    output_kind.add_argument("--spine", action="store_true", help="Record the map-led overview")
    output_kind.add_argument("--preview", action="store_true", help="Record the short chronology preview")
    output_kind.add_argument("--quick", action="store_true", help="Record the chronology highlights")
    output_kind.add_argument("--episodes", action="store_true", help="Record the complete story episodes")
    parser.add_argument("--cached-only", action="store_true", help="Assemble only episodes with every cue cached")
    parser.add_argument("--env-file", type=Path)
    parser.add_argument("--cache", type=Path)
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument("--chapter", help="Replace one existing overview chapter")
    scope.add_argument("--story", action="append", help="Replace a story. Repeat for stories in the same chapter")
    parser.add_argument("--rerecord", action="store_true", help="Refresh the selected stories' voice even if the script has not changed")
    parser.add_argument("--workers", type=int, default=5)
    parser.add_argument("--batch", type=int, choices=range(2, 9), help="Group missing MiniMax cues per request")
    args = parser.parse_args()
    if args.provider == "minimax" and not args.cache:
        parser.error("--cache is required for MiniMax")
    if args.cached_only and (not args.episodes or args.provider != "minimax"):
        parser.error("--cached-only requires MiniMax episodes")
    if args.story and not args.episodes:
        parser.error("--story requires --episodes")
    if args.rerecord and not args.story:
        parser.error("--rerecord requires --story")
    if args.chapter and args.episodes:
        parser.error("Use --story to update an episode")
    if args.cached_only and (args.chapter or args.story):
        parser.error("--cached-only applies to a full episode rebuild")
    if args.quick and (args.chapter or args.provider != "minimax"):
        parser.error("--quick requires a full MiniMax build")
    directory = "quick-voice" if args.quick else "preview-voice" if args.preview else "spine-voice" if args.spine else "episode-voice" if args.episodes else "voice"
    output = OUTPUT.with_name(directory)
    output.mkdir(parents=True, exist_ok=True)
    plan_script = "preview-voice-plan.mjs" if args.preview or args.quick else "spine-voice-plan.mjs" if args.spine else "voice-plan.mjs"
    command = ["node", str(HERE / plan_script)]
    if args.episodes:
        command.append("--episodes")
    if args.quick:
        command.append("--quick")
    plan = json.loads(subprocess.check_output(command, encoding="utf-8"))
    previous_tracks = {}
    if args.chapter or args.story:
        saved = json.loads((output / "manifest.json").read_text(encoding="utf-8"))
        if saved["provider"] != "MiniMax" or saved["model"] != MODEL or saved["voice"] != VOICE or args.provider != "minimax":
            parser.error("A partial update needs the existing MiniMax voice")
        previous_tracks = {part["chapter"]: part for part in saved["tracks"]}
        if args.chapter:
            plan = [part for part in plan if part["chapter"] == args.chapter]
        else:
            stories = set(args.story)
            plan = [part for part in plan if any(frame["key"] in stories for frame in part["frames"])]
            found = {frame["key"] for part in plan for frame in part["frames"]}
            if not stories <= found:
                parser.error("Unknown story: " + ", ".join(sorted(stories - found)))
            for part in plan:
                keys = {frame_key(frame) for frame in previous_tracks.get(part["chapter"], {}).get("frames", [])}
                part["frames"] = [frame for frame in part["frames"] if frame["key"] in stories or frame_key(frame) in keys]
        if len(plan) != 1 or plan[0]["chapter"] not in previous_tracks:
            parser.error("Partial update did not identify one existing chapter")
    if args.cached_only:
        plan = cached_episode_plan(plan, args.cache)
        print(f"Complete cached stories: {len({frame['key'] for part in plan for frame in part['frames']})}", flush=True)
    previous_frames = {frame_key(frame): frame for part in previous_tracks.values() for frame in part["frames"]}
    overview_source = None
    if args.quick:
        source_dir = output.with_name("preview-voice")
        existing = json.loads((source_dir / "manifest.json").read_text(encoding="utf-8"))
        if (existing["provider"], existing["model"], existing["voice"]) != ("MiniMax", MODEL, VOICE):
            parser.error("The complete overview uses a different voice")
        overview, = existing["tracks"]
        overview_source = source_dir, overview
        current_manifest = output / "manifest.json"
        if current_manifest.is_file():
            current = json.loads(current_manifest.read_text(encoding="utf-8"))
            previous_tracks = {track["chapter"]: track for track in current["tracks"]}
            previous_frames.update({frame_key(frame): frame for track in previous_tracks.values() for frame in track["frames"]})
        excerpts = {frame_key(frame): frame for frame in overview["frames"]}
        for frame in plan[0]["frames"]:
            if frame.get("recordedAs"):
                original = excerpts[frame_key(frame["recordedAs"])]
                if not matches(frame, original):
                    raise ValueError(f"Overview excerpt no longer matches {frame_key(frame)}")
                previous_frames[frame_key(frame)] = original
    rerecord = set(args.story) if args.rerecord else set()
    order = dict.fromkeys((line["text"], pace(line)) for part in plan for frame in part["frames"]
                          if frame["key"] in rerecord or not matches(frame, previous_frames.get(frame_key(frame)))
                          for line in frame["lines"])
    print(f"Recording {len(order)} unique lines with {args.provider}", flush=True)
    with TemporaryDirectory(prefix="huaxia-series-voice-") as build_dir:
        stage = Path(build_dir)
        if args.provider == "windows":
            provider, model, voice = "Windows Speech", "System.Speech", "Microsoft Kangkang"
            recordings = windows_recordings(order, stage)
        else:
            provider, model, voice = "MiniMax", MODEL, VOICE
            authorization = None if args.cached_only else config(args.env_file)
            args.cache.mkdir(parents=True, exist_ok=True)
            recordings = minimax_recordings(order, authorization, args.cache, args.workers, args.batch)
        rebuilt = {part["chapter"]: chapter_track(part, recordings, stage, output,
                                                  previous_tracks.get(part["chapter"]), episodes=args.episodes,
                                                  rerecord=rerecord, cache=args.cache, overview_source=overview_source)
                   for part in plan}
        tracks = list((previous_tracks | rebuilt).values())
    manifest = {"provider": provider, "model": model, "voice": voice,
                "duration": sum(track["duration"] for track in tracks), "tracks": tracks}
    pending = output / "manifest.pending.json"
    pending.write_text(json.dumps(manifest, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    pending.replace(output / "manifest.json")
    for chapter, track in rebuilt.items():
        previous = previous_tracks.get(chapter)
        if previous and previous["file"] != track["file"]:
            (output / previous["file"]).unlink()
    print(f"Complete: {len(tracks)} tracks, {manifest['duration'] / 1000:.2f}s", flush=True)


if __name__ == "__main__":
    main()
