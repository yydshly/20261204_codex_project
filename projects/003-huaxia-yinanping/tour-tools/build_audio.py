"""Synthesize the three pilot stories with the MiniMax voice used by the guide."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import io
import json
import os
from pathlib import Path
import re
import subprocess
import time
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen
import wave

ROOT = Path(__file__).resolve().parents[3]
GUIDE = ROOT / "docs/003-huaxia-yinanping/yinanping"
DATA = GUIDE / "data/tour"
OUTPUT = GUIDE / "assets/tour/audio"
PILOTS = ("guard-medieval-yashan", "emotion-hero-lin-juemin", "emotion-folk-she-guardian")
MODEL = "speech-2.8-hd"
VOICE = "Chinese (Mandarin)_Radio_Host"
RATE = 32000
PRONUNCIATION = {
    "郦食其": "(li4)(yi4)(ji1)",
    "龙且": "(long2)(ju1)",
    "陈豨": "(chen2)(xi1)",
    "下邳": "(xia4)(pi1)",
    "臧荼": "(zang1)(tu2)",
    "蒯通": "(kuai3)(tong1)",
    "良狗亨": "(liang2)(gou3)(peng1)",
}


def load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


def config(path):
    values = {}
    if path:
        for line in path.read_text(encoding="utf-8-sig").splitlines():
            key, separator, value = line.removeprefix("export ").partition("=")
            if separator and key.strip() in ("MINIMAX_API_BASE", "MINIMAX_API_KEY"):
                values[key.strip()] = value.strip().strip("'").strip('"')
    key = os.getenv("MINIMAX_API_KEY") or values.get("MINIMAX_API_KEY")
    url = urlsplit(os.getenv("MINIMAX_API_BASE") or values.get("MINIMAX_API_BASE", "https://api.minimaxi.com"))
    if not key or url.scheme != "https" or url.hostname not in ("api.minimaxi.com", "api.minimax.cn", "api.minimax.io"):
        raise SystemExit("Supply the project's authorized MiniMax configuration.")
    return key, f"https://{url.hostname}/v1/t2a_v2"


def split(text):
    return re.findall(r"[^。！？；，]+[。！？；，]*|[。！？；，]+", text)


def clip_request(text, speed):
    packet = {"model": MODEL, "text": text, "language_boost": "Chinese", "stream": False,
              "output_format": "hex", "voice_setting": {"voice_id": VOICE, "speed": speed, "vol": 1, "pitch": 0},
              "audio_setting": {"sample_rate": RATE, "bitrate": 64000, "format": "mp3", "channel": 1}}
    tone = [f"{name}/{reading}" for name, reading in PRONUNCIATION.items() if name in text]
    if tone:
        packet["pronunciation_dict"] = {"tone": tone}
    return json.dumps(packet, ensure_ascii=False).encode()


def clip_cache(encoded, cache):
    return cache / (hashlib.sha256(encoded).hexdigest()[:16] + ".mp3")


def request_clip(text, speed, authorization, cache, before_request=None):
    encoded = clip_request(text, speed)
    target = clip_cache(encoded, cache)
    if not target.exists():
        if authorization is None:
            raise RuntimeError("MiniMax clip is not cached")
        key, endpoint = authorization
        req = Request(endpoint, data=encoded,
                      headers={"Authorization": f"Bearer {key}", "Content-Type": "application/json"})
        error = "empty audio"
        for delay in (0, 2, 7, 15, 30, 55):
            if delay:
                time.sleep(delay)
            if before_request:
                before_request()
            try:
                with urlopen(req, timeout=70) as response:
                    result = json.load(response)
                raw = (result.get("data") or {}).get("audio")
                if raw:
                    target.write_bytes(bytes.fromhex(raw))
                    break
                error = (result.get("base_resp") or {}).get("status_code", "empty audio")
                if error not in (1002, "empty audio"):
                    break
            except HTTPError as exc:
                error = f"HTTP {exc.code}"
                if exc.code != 429 and exc.code < 500:
                    break
            except (URLError, TimeoutError, ValueError) as exc:
                error = type(exc).__name__
        else:
            raise RuntimeError(f"MiniMax unavailable ({error})")
        if not target.exists():
            raise RuntimeError(f"MiniMax unavailable ({error})")
    return subprocess.run(["ffmpeg", "-v", "error", "-i", str(target), "-f", "s16le", "-ar", str(RATE), "-ac", "1", "-"],
                          capture_output=True, check=True).stdout


def plan():
    chapters = {chapter["id"]: chapter for chapter in load("tour-chapters.json")["chapters"]}
    stops = {stop["story_id"]: stop for stop in load("tour-stops.json")}
    archive = json.loads(subprocess.run(
        ["node", "--input-type=module", "-e",
         "import { stories } from './audit/audit-data.mjs'; console.log(JSON.stringify(Object.fromEntries(stories.filter(s=>s.emotion.quote).map(s=>[s.id,s.emotion.quote.text]))));"],
        cwd=GUIDE, capture_output=True, check=True, encoding="utf-8",
    ).stdout)
    by_id = {scene["story_id"]: scene for scene in load("tour-scenes.json")["scenes"]}
    for identifier in PILOTS:
        chapter = chapters[stops[identifier]["chapter_id"]]
        # A story episode opens with the supplied three lines for its era.
        yield identifier, "background", list(chapter["background"].values()), None
        for i, shot in enumerate(by_id[identifier]["shots"], 1):
            quote = archive[identifier] if any(a.get("voice") for a in shot["actions"]) else None
            yield identifier, str(i), split(shot["narration"]), quote


def pcm_wave(data):
    output = io.BytesIO()
    with wave.open(output, "wb") as sound:
        sound.setparams((1, 2, RATE, 0, "NONE", "not compressed"))
        sound.writeframes(data)
    return output.getvalue()


def build(pilot, shot, paragraphs, quote, authorization, cache):
    # Source wording is preserved. Separate requests establish measured sentence times.
    sentence_texts = [part for paragraph in paragraphs for part in split(paragraph)]
    chunks, captions = [], []
    length = 0

    def silence(milliseconds):
        nonlocal length
        frames = RATE * milliseconds // 1000
        chunks.append(bytes(frames * 2))
        length += frames

    def append(text, speed, voice=False):
        nonlocal length
        start = round(length * 1000 / RATE)
        data = request_clip(text, speed, authorization, cache)
        length += len(data) // 2
        chunks.append(data)
        captions.append({"text": text, "start": start, "end": round(length * 1000 / RATE), "voice": voice})

    for index, sentence in enumerate(sentence_texts):
        if index:
            silence(115)
        append(sentence, .93)
    if quote:
        silence(600)
        for index, sentence in enumerate(split(quote)):
            if index:
                silence(115)
            append(sentence, .84, voice=True)
        silence(600)
    wav = pcm_wave(b"".join(chunks))
    fingerprint = hashlib.sha256(wav).hexdigest()[:12]
    name = f"{pilot}-{shot}-{fingerprint}.mp3"
    out = OUTPUT / name
    if not out.exists():
        subprocess.run(["ffmpeg","-v","error","-y","-f","wav","-i","-","-c:a","libmp3lame","-b:a","64k",str(out)],
                       input=wav, check=True)
    print(pilot, shot, round(length * 1000 / RATE), flush=True)
    return pilot, shot, {"file": name, "duration": round(length * 1000 / RATE), "sentences": captions}


def main():
    args = argparse.ArgumentParser(description=__doc__)
    args.add_argument("--env-file", type=Path)
    args.add_argument("--cache", required=True, type=Path)
    settings = args.parse_args()
    authorization = config(settings.env_file)
    settings.cache.mkdir(parents=True, exist_ok=True)
    OUTPUT.mkdir(parents=True, exist_ok=True)
    result = {"provider": "MiniMax", "model": MODEL, "voice": VOICE, "stories": {}}
    with ThreadPoolExecutor(max_workers=4) as pool:
        tasks = [pool.submit(build, *item, authorization, settings.cache) for item in plan()]
        for task in tasks:
            pilot, shot, clip = task.result()
            result["stories"].setdefault(pilot, {})[shot] = clip
    (DATA / "tour-audio.json").write_text(json.dumps(result, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
