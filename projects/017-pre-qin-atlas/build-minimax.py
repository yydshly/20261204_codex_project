"""Generate the atlas's offline MiniMax recordings and narration cue times."""

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
from hashlib import sha256
import json
import os
from pathlib import Path
import re
import subprocess
from time import sleep
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, Request, build_opener, urlopen


SITE = Path(__file__).resolve().parents[2] / "docs" / "017-pre-qin-atlas"
ASSETS = SITE / "guide-audio"
MANIFEST = SITE / "tour-audio.js"
PREFIX = "window.PRE_QIN_AUDIO = "
MODEL = "speech-2.8-hd"
VOICE = "Chinese (Mandarin)_Radio_Host"
STEP_BREAK = "<#0.5#>"
TONES = ("粟黍/(su4)(shu3)", "渭河/(wei4)(he2)", "琉璃河/(liu2)(li2)(he2)", "岷江/(min2)(jiang1)",
         "洹河/(huan2)(he2)", "栎阳/(yue4)(yang2)", "郢/(ying3)", "繻葛/(xu1)(ge3)",
         "邲/(bi4)", "鄂君启/(e4)(jun1)(qi3)", "嬴政/(ying2)(zheng4)", "葵丘/(kui2)(qiu1)",
         "虢季子白/(guo2)(ji4)(zi3)(bai2)", "虢川司/(guo2)(chuan1)(si1)", "猃狁/(xian3)(yun3)",
         "钜阳/(ju4)(yang2)", "伊阙/(yi1)(que4)", "田单/(tian2)(dan1)", "莒/(ju3)")


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def auth(config):
    token = os.environ.get("MINIMAX_API_KEY")
    base = os.environ.get("MINIMAX_API_BASE", "https://api.minimaxi.com")
    if not token and config:
        source = config.read_text(encoding="utf-8-sig")
        provider = re.search(r"(?ms)^\[model_providers\.minimax\][ \t]*\n(.*?)(?=^\[|\Z)", source)
        if provider:
            secret = re.search(r'(?m)^\s*experimental_bearer_token\s*=\s*("[^"\n]+")', provider[1])
            token = json.loads(secret[1]) if secret else None
    host = urlsplit(base)
    if host.scheme != "https" or host.hostname not in {"api.minimax.cn", "api.minimaxi.com", "api.minimax.io"}:
        raise SystemExit("Configure an official MiniMax HTTPS endpoint.")
    if not token:
        raise SystemExit("Set MINIMAX_API_KEY or point --provider-config to an existing MiniMax provider configuration.")
    return token, f"https://{host.hostname}/v1/t2a_v2"


def payload(text, timings):
    packet = {
        "model": MODEL, "text": text, "language_boost": "Chinese", "stream": False, "output_format": "hex",
        "voice_setting": {"voice_id": VOICE, "speed": 0.96, "vol": 1, "pitch": 0},
        "audio_setting": {"sample_rate": 32000, "bitrate": 64000, "format": "mp3", "channel": 1},
    }
    tones = [tone for tone in TONES if tone.partition("/")[0] in text]
    if tones:
        packet["pronunciation_dict"] = {"tone": tones}
    if timings:
        packet.update(subtitle_enable=True, subtitle_type="sentence")
    return json.dumps(packet, ensure_ascii=False).encode("utf-8")


def synthesis(content, authorization):
    token, endpoint = authorization
    request = Request(endpoint, data=content, headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
    for delay in (0, 4, 12):
        if delay:
            sleep(delay)
        try:
            with build_opener(NoRedirect()).open(request, timeout=60) as response:
                result = json.load(response)
            status = result.get("base_resp", {}).get("status_code")
            if status not in {1002, 1039}:
                break
            failure = f"rate limit {status}"
        except HTTPError as error:
            failure = f"HTTP {error.code}"
            if error.code != 429 and error.code < 500:
                raise RuntimeError(failure) from None
        except (OSError, URLError, ValueError) as error:
            failure = type(error).__name__
    else:
        raise RuntimeError(failure)
    data = result.get("data") or {}
    duration = result.get("extra_info", {}).get("audio_length", 0)
    if status != 0 or not data.get("audio") or duration <= 0:
        raise RuntimeError(f"MiniMax status {status}")
    audio = bytes.fromhex(data["audio"])
    if len(audio) < 512:
        raise RuntimeError("MiniMax returned incomplete audio")
    return audio, duration, data.get("subtitle_file")


def caption_starts(url, steps, duration):
    address = urlsplit(url or "")
    if address.scheme != "https" or not address.hostname or address.username or address.password:
        raise ValueError("Missing secure caption file")
    with urlopen(url, timeout=20) as response:
        captions = json.load(response)
    starts = [0]
    offset = len(steps[0]) + len(STEP_BREAK)
    for step in steps[1:]:
        times = [c["time_begin"] for c in captions if offset <= c["text_begin"] < offset + len(step)]
        starts.append(round(min(times)))
        offset += len(step) + len(STEP_BREAK)
    if starts != sorted(set(starts)) or starts[-1] >= duration:
        raise ValueError("Non-increasing caption offsets")
    return starts


def ffmpeg(audio, args):
    return subprocess.run(
        ["ffmpeg", "-v", "error", *args, "pipe:1"], input=audio, capture_output=True, check=True, timeout=25
    ).stdout


def stitch(steps, authorization):
    pcm = bytearray()
    starts = []
    for script in steps:
        starts.append(round(len(pcm) / 64))
        audio, _, _ = synthesis(payload(script, False), authorization)
        pcm.extend(ffmpeg(audio, ["-i", "pipe:0", "-ar", "32000", "-ac", "1", "-f", "s16le"]))
        pcm.extend(bytes(16000))
    audio = ffmpeg(pcm, ["-f", "s16le", "-ar", "32000", "-ac", "1", "-i", "pipe:0", "-b:a", "64k", "-f", "mp3"])
    return audio, round(len(pcm) / 64), starts


def recording_request(stop):
    steps = stop.get("audioParts", stop["steps"])
    content = payload(STEP_BREAK.join(steps), True)
    filename = f"{stop['id']}-{sha256(content).hexdigest()[:12]}.mp3"
    return steps, content, filename


def recording(stop, request, authorization):
    steps, content, filename = request
    path = ASSETS / filename
    audio, duration, url = synthesis(content, authorization)
    try:
        starts = caption_starts(url, steps, duration)
    except (OSError, ValueError, KeyError, TypeError):
        audio, duration, starts = stitch(steps, authorization)
    temporary = path.with_suffix(".tmp")
    temporary.write_bytes(audio)
    temporary.replace(path)
    if "audioParts" in stop:
        return {"file": filename, "ms": duration, "starts": [0, starts[1], starts[-1]], "visualStarts": starts[1:-1]}
    return {"file": filename, "ms": duration, "starts": starts}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--provider-config", type=Path)
    parser.add_argument("--only", help="Render one event when checking a narration change.")
    parser.add_argument("--manifest-only", action="store_true", help="Keep only current, usable recordings in the manifest without calling MiniMax.")
    args = parser.parse_args()
    raw = subprocess.check_output([
        "node", "-e",
        "global.window={}; for (const name of ['data','history-water-data','tour-data','prologue-data']) require(process.argv[1]+'/'+name+'.js');"
        "console.log(JSON.stringify([window.PRE_QIN_PROLOGUE,...window.PRE_QIN_TOUR]));",
        SITE.as_posix(),
    ])
    prologue, *historical_stops = json.loads(raw)
    stops = [prologue, *historical_stops]
    saved = json.loads(MANIFEST.read_text(encoding="utf-8").removeprefix(PREFIX).strip().removesuffix(";")) if MANIFEST.exists() else {}
    tracks = saved.get("tracks", {}).copy()
    if saved.get("prologue"):
        tracks[prologue["id"]] = saved["prologue"]
    ASSETS.mkdir(exist_ok=True)
    selected = [stop for stop in stops if not args.only or stop["id"] == args.only]
    if not selected:
        raise SystemExit("No matching event.")
    requests = {stop["id"]: recording_request(stop) for stop in stops}
    current_tracks = {}
    for stop in stops:
        stop_id = stop["id"]
        steps, _, filename = requests[stop_id]
        track = tracks.get(stop_id, {})
        path = ASSETS / filename
        expected = 3 if "audioParts" in stop else len(steps)
        if track.get("file") == filename and path.is_file() and path.stat().st_size > 512 and len(track.get("starts", [])) == expected:
            current_tracks[stop_id] = track
    tracks = current_tracks
    pending = [stop for stop in selected if stop["id"] not in tracks]
    failed = False
    if pending and not args.manifest_only:
        authorization = auth(args.provider_config)
        with ThreadPoolExecutor(max_workers=2) as pool:
            jobs = {pool.submit(recording, stop, requests[stop["id"]], authorization): stop["id"] for stop in pending}
            for job in as_completed(jobs):
                stop_id = jobs[job]
                try:
                    tracks[stop_id] = job.result()
                    print(f"{stop_id} ready", flush=True)
                except (RuntimeError, OSError, ValueError, subprocess.SubprocessError) as error:
                    failed = True
                    print(f"{stop_id} failed ({type(error).__name__}: {error if isinstance(error, RuntimeError) else 'audio processing'})", flush=True)
    manifest = {"provider": "MiniMax", "model": MODEL, "voice": VOICE,
                "tracks": {stop["id"]: tracks[stop["id"]] for stop in historical_stops if stop["id"] in tracks}}
    if prologue["id"] in tracks:
        manifest["prologue"] = tracks[prologue["id"]]
    temporary = MANIFEST.with_suffix(".tmp")
    temporary.write_text(PREFIX + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    temporary.replace(MANIFEST)
    print(f"MiniMax ready: {len(tracks)}/{len(stops)}")
    return int(failed)


if __name__ == "__main__":
    raise SystemExit(main())
