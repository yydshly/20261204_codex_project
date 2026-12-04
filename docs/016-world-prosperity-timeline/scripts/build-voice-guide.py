"""Generate offline MiniMax narration assets without exposing the API key."""

import argparse
from concurrent.futures import ThreadPoolExecutor
from hashlib import sha256
import json
import os
from pathlib import Path
import subprocess
from time import sleep
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen


ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "voice-guide-data.js"
MANIFEST = ROOT / "voice-guide-audio.js"
CASE_DATA = ROOT / "case-narration-data.js"
CASE_MANIFEST = ROOT / "case-narration-audio.js"
CLASSROOM_DATA = ROOT / "case-classroom-data.js"
CLASSROOM_MANIFEST = ROOT / "case-classroom-audio.js"
OVERVIEW_DATA = ROOT / "case-overview-data.js"
OVERVIEW_MANIFEST = ROOT / "case-overview-audio.js"
LESSON_MANIFEST = ROOT / "case-lesson-audio.js"
ASSETS = ROOT / "assets" / "voice-guide"
MANIFEST_PREFIX = "const voiceGuideAudio = "
CASE_PREFIX = "const caseNarrationAudio = "
CLASSROOM_PREFIX = "const caseClassroomAudio = "
OVERVIEW_PREFIX = "const caseOverviewAudio = "
LESSON_PREFIX = "const caseLessonAudio = "
STEP_BREAK = "<#0.55#>"
INTRO_PAUSE_MS = 320
TRUSTED_HOSTS = {"api.minimax.io", "api.minimax.cn", "api.minimaxi.com"}
TONES = {
    "戚家军": "戚家军/(qi1)(jia1)(jun1)",
    "淝水": "淝水/(fei2)(shui3)",
    "襄阳": "襄阳/(xiang1)(yang2)",
    "川陕": "川陕/(chuan1)(shan3)",
    "协饷": "协饷/(xie2)(xiang3)",
    "辽沈": "辽沈/(liao2)(shen3)",
    "郾城": "郾城/(yan3)(cheng2)",
    "樊城": "樊城/(fan2)(cheng2)",
    "焉耆": "焉耆/(yan1)(qi2)",
    "回纥": "回纥/(hui2)(he2)",
    "颉利": "颉利/(xie2)(li4)",
    "吴玠": "吴玠/(wu2)(jie4)",
    "吴璘": "吴璘/(wu2)(lin2)",
    "热兰遮": "热兰遮/(re4)(lan2)(zhe1)",
    "羯陵伽": "羯陵伽/(jie2)(ling2)(qie2)",
    "骠骑": "骠骑/(piao4)(qi2)",
    "粮秣": "粮秣/(liang2)(mo4)",
    "何尊": "何尊/(he2)(zun1)",
    "青铜钺": "青铜钺/(qing1)(tong2)(yue4)",
}


def load_script(path, prefix):
    return json.loads(path.read_text(encoding="utf-8").strip().removeprefix(prefix).removesuffix(";"))


def save_script(path, prefix, manifest):
    temporary = path.with_suffix(".tmp")
    temporary.write_text(prefix + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    temporary.replace(path)


def audio_length(path):
    seconds = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        text=True,
    )
    return round(float(seconds) * 1000)


def classroom_text_hash(steps):
    return sha256(json.dumps(steps, ensure_ascii=False).encode("utf-8")).hexdigest()[:12]


def combine_lessons():
    introductions = load_script(OVERVIEW_MANIFEST, OVERVIEW_PREFIX)
    details = load_script(CASE_MANIFEST, CASE_PREFIX)
    prior = load_script(LESSON_MANIFEST, LESSON_PREFIX).get("clips", {}) if LESSON_MANIFEST.exists() else {}
    clips = {}
    for cue_id, detail in details["clips"].items():
        intro = introductions["clips"][cue_id.replace("-case-", "-overview-", 1)]
        fingerprint = sha256(f"{intro['file']}:{detail['file']}:{INTRO_PAUSE_MS}".encode()).hexdigest()[:12]
        path = ASSETS / f"{cue_id}-lesson-{fingerprint}.mp3"
        if prior.get(cue_id, {}).get("file") == path.name and path.is_file():
            clips[cue_id] = prior[cue_id]
            continue

        intro_path = ASSETS / intro["file"]
        temporary = path.with_suffix(".building.mp3")
        audio_filter = f"[0:a]apad=pad_dur={INTRO_PAUSE_MS / 1000}[intro];[intro][1:a]concat=n=2:v=0:a=1[out]"
        subprocess.run(
            ["ffmpeg", "-hide_banner", "-loglevel", "error", "-nostdin", "-y", "-i", str(intro_path), "-i", str(ASSETS / detail["file"]),
             "-filter_complex", audio_filter, "-map", "[out]", "-codec:a", "libmp3lame", "-b:a", "80k", str(temporary)],
            check=True,
        )
        offset = audio_length(intro_path) + INTRO_PAUSE_MS
        starts = [0, *(offset + start for start in detail["starts"])]
        duration = audio_length(temporary)
        if starts[-1] >= duration:
            raise RuntimeError(f"{cue_id}: invalid stitched narration timing")
        temporary.replace(path)
        clips[cue_id] = {"file": path.name, "ms": duration, "starts": starts}
    source = load_script(OVERVIEW_DATA, "const caseOverviewData = ")
    expected = {f"{page}-case-{key}" for page, entries in source.items() for key in entries}
    if set(clips) != expected:
        raise RuntimeError("The overview and detail recordings do not cover the same cases.")
    manifest = {"provider": details["provider"], "model": details["model"], "voice": details["voice"], "clips": clips}
    save_script(LESSON_MANIFEST, LESSON_PREFIX, manifest)
    print(f"Combined {len(clips)} spoken lessons, {sum(clip['ms'] for clip in clips.values()) / 1000:.1f}s.")


def configuration(env_file):
    settings = {}
    if env_file:
        for raw in env_file.read_text(encoding="utf-8-sig").splitlines():
            name, equals, value = raw.strip().removeprefix("export ").partition("=")
            if equals and name.strip() in {"MINIMAX_API_BASE", "MINIMAX_API_KEY"}:
                settings[name.strip()] = value.strip().strip("\"'")
    api_key = os.getenv("MINIMAX_API_KEY") or settings.get("MINIMAX_API_KEY")
    base = os.getenv("MINIMAX_API_BASE") or settings.get("MINIMAX_API_BASE") or "https://api.minimaxi.com"
    url = urlsplit(base)
    if not api_key:
        raise SystemExit("Set MINIMAX_API_KEY or pass --env-file.")
    if url.scheme != "https" or url.hostname not in TRUSTED_HOSTS or url.username or url.password:
        raise SystemExit("MINIMAX_API_BASE must be an official MiniMax HTTPS endpoint.")
    return api_key, f"https://{url.hostname}/v1/t2a_v2"


def step_timings(subtitle_file, steps, duration):
    parsed = urlsplit(subtitle_file or "")
    if parsed.scheme != "https" or not parsed.hostname or parsed.username or parsed.password:
        raise ValueError("The subtitle file must use HTTPS.")
    with urlopen(subtitle_file, timeout=30) as response:
        captions = json.load(response)
    starts = []
    offset = 0
    for step in steps:
        timestamps = [caption["time_begin"] for caption in captions if offset <= caption["text_begin"] < offset + len(step)]
        if not timestamps:
            raise ValueError("No timestamp for a narration step.")
        starts.append(round(min(timestamps)))
        offset += len(step) + len(STEP_BREAK)
    if starts != sorted(set(starts)) or not 0 <= starts[0] < starts[-1] < duration:
        raise ValueError("Invalid narration timeline.")
    starts[0] = 0
    return starts


def request_synthesis(request, cue_id):
    failure = "temporarily unavailable"
    for delay in (0, 12, 24, 36):
        if delay:
            sleep(delay)
        try:
            with urlopen(request, timeout=90) as response:
                result = json.load(response)
        except HTTPError as error:
            failure = f"HTTP {error.code}"
            if error.code != 429 and error.code < 500:
                break
        except (OSError, URLError, ValueError) as error:
            failure = type(error).__name__
        else:
            if (result.get("base_resp") or {}).get("status_code") != 1002:
                return result
            failure = "rate limit (1002)"
    raise RuntimeError(f"{cue_id}: MiniMax request failed ({failure})")


def synthesize(cue, model, voice, auth, prior):
    cue_id = cue["id"]
    steps = cue.get("steps")
    text = STEP_BREAK.join(steps) if steps else cue["text"]
    payload = {
        "model": model, "text": text, "language_boost": "Chinese", "stream": False, "output_format": "hex",
        "voice_setting": {"voice_id": voice, "speed": cue.get("speed", 0.96), "vol": 1, "pitch": 0},
        "audio_setting": {"sample_rate": 32000, "bitrate": 64000, "format": "mp3", "channel": 1},
    }
    tones = [tone for term, tone in TONES.items() if term in text]
    if tones:
        payload["pronunciation_dict"] = {"tone": tones}
    if steps:
        payload.update({"subtitle_enable": True, "subtitle_type": "sentence"})
    content = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    signature = sha256(content).hexdigest()[:12]
    path = ASSETS / f"{cue_id}-{signature}.mp3"
    current = prior.get(cue_id, {})
    text_hash = cue.get("textHash")
    if (text_hash and current.get("textHash") == text_hash and current.get("provider") == "MiniMax"
            and current.get("model") == model and current.get("voice") == voice
            and current.get("starts") and (ASSETS / current["file"]).is_file()):
        return cue_id, current
    if current.get("file") == path.name and path.is_file() and path.stat().st_size > 512 and (not steps or current.get("starts")):
        return cue_id, current

    api_key, endpoint = auth
    request = Request(endpoint, data=content, headers={"Authorization": f"Bearer {api_key}", "Content-Type": "application/json"})
    result = request_synthesis(request, cue_id)
    status = (result.get("base_resp") or {}).get("status_code")
    audio = (result.get("data") or {}).get("audio")
    milliseconds = (result.get("extra_info") or {}).get("audio_length", 0)
    if status != 0 or not audio or milliseconds <= 0:
        raise RuntimeError(f"{cue_id}: MiniMax status {status}; no usable audio")
    try:
        binary = bytes.fromhex(audio)
    except ValueError:
        raise RuntimeError(f"{cue_id}: MiniMax returned invalid MP3 data") from None
    if len(binary) < 512:
        raise RuntimeError(f"{cue_id}: MiniMax returned incomplete MP3 data")

    clip = {"file": path.name, "ms": milliseconds}
    if text_hash:
        clip.update(provider="MiniMax", model=model, voice=voice, textHash=text_hash)
    if steps:
        try:
            clip["starts"] = step_timings(result["data"].get("subtitle_file"), steps, milliseconds)
        except (ValueError, OSError, TypeError, KeyError) as error:
            raise RuntimeError(f"{cue_id}: MiniMax timestamps unavailable ({type(error).__name__})") from None
    temporary = path.with_suffix(".tmp")
    temporary.write_bytes(binary)
    temporary.replace(path)
    return cue_id, clip


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--env-file", type=Path)
    cli.add_argument("--model", default="speech-2.8-hd")
    cli.add_argument("--voice", default="Chinese (Mandarin)_Radio_Host")
    mode = cli.add_mutually_exclusive_group()
    mode.add_argument("--cases", action="store_true", help="Generate synchronized case details.")
    mode.add_argument("--classroom", action="store_true", help="Generate the classroom-style case narration.")
    mode.add_argument("--case-overviews", action="store_true", help="Generate the orientation for each case.")
    mode.add_argument("--combine", action="store_true", help="Join the saved orientation and detailed recordings with ffmpeg.")
    args = cli.parse_args()
    if args.combine:
        combine_lessons()
        return
    auth = configuration(args.env_file)
    if args.classroom:
        classroom = load_script(CLASSROOM_DATA, "const caseClassroom = ")
        cues = [
            {"id": f"{page}-classroom-{entry}", "steps": parts[:3], "speed": 0.93, "textHash": classroom_text_hash(parts[:3])}
            for page, cases in classroom.items()
            for entry, parts in cases.items()
        ]
        output, prefix = CLASSROOM_MANIFEST, CLASSROOM_PREFIX
    elif args.cases:
        narration = load_script(CASE_DATA, "const caseNarration = ")
        cues = [{"id": f"{page}-case-{entry}", "steps": steps} for page, cases in narration.items() for entry, steps in cases.items()]
        output, prefix = CASE_MANIFEST, CASE_PREFIX
    elif args.case_overviews:
        overview = load_script(OVERVIEW_DATA, "const caseOverviewData = ")
        cues = [{"id": f"{page}-overview-{entry}", "text": details["intro"]} for page, cases in overview.items() for entry, details in cases.items()]
        output, prefix = OVERVIEW_MANIFEST, OVERVIEW_PREFIX
    else:
        cues = [cue for page in load_script(DATA, "const voiceGuideData = ").values() for cue in page]
        output, prefix = MANIFEST, MANIFEST_PREFIX
    previous = load_script(output, prefix) if output.exists() else {}
    prior = previous.get("clips", {})
    ASSETS.mkdir(parents=True, exist_ok=True)
    clips = {}
    failures = []
    with ThreadPoolExecutor(max_workers=2 if args.cases or args.case_overviews else 3) as executor:
        jobs = [executor.submit(synthesize, cue, args.model, args.voice, auth, prior) for cue in cues]
        for cue, job in zip(cues, jobs):
            try:
                cue_id, clip = job.result()
                clips[cue_id] = clip
                print(f"{cue_id}: {clip['ms'] / 1000:.1f}s", flush=True)
            except RuntimeError as error:
                failures.append(cue["id"])
                last_clip = prior.get(cue["id"])
                if last_clip and (ASSETS / last_clip["file"]).is_file():
                    clips[cue["id"]] = last_clip
                print(error, flush=True)

    manifest = {"provider": "MiniMax", "model": args.model, "voice": args.voice, "clips": clips}
    if args.classroom and previous.get("transition"):
        manifest["transition"] = previous["transition"]
    save_script(output, prefix, manifest)
    if failures:
        raise SystemExit(f"MiniMax updates incomplete: {len(failures)} of {len(cues)} requests failed; {len(clips)} clips available.")
    print(f"MiniMax audio ready: {len(clips)} clips, {sum(clip['ms'] for clip in clips.values()) / 1000:.1f}s.")


if __name__ == "__main__":
    main()
