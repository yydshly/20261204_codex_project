"""Align the existing MiniMax recordings with the atlas's original script locally."""

import argparse
from bisect import bisect_left
from concurrent.futures import ThreadPoolExecutor
from difflib import SequenceMatcher
from itertools import groupby
import json
import os
from pathlib import Path
import subprocess
import unicodedata

from faster_whisper import WhisperModel


SITE = Path(__file__).resolve().parents[2] / "docs" / "017-pre-qin-atlas"
OUTPUT = SITE / "subtitle-times.js"
PREFIX = "window.PRE_QIN_SUBTITLE_TIMES = "


def plain(text):
    return "".join(char for char in unicodedata.normalize("NFKC", text) if char.isalnum()).lower()


def speech_characters(model, file):
    segments, _ = model.transcribe(
        str(SITE / "guide-audio" / file), language="zh", beam_size=1, word_timestamps=True,
        temperature=0, condition_on_previous_text=False,
        initial_prompt="以下是先秦时空图的简体中文普通话讲解。",
    )
    characters = []
    for segment in segments:
        for word in segment.words or ():
            text = plain(word.word)
            for index, char in enumerate(text):
                time = word.start + (word.end - word.start) * index / len(text)
                characters.append((char, round(1000 * time)))
    return characters


def align_part(captions, speech):
    start, end = captions[0]["from"], captions[0]["to"]
    if len(captions) == 1:
        return [start]
    lines = [plain(caption["text"]) for caption in captions]
    script = "".join(lines)
    spoken = [(char, time) for char, time in speech if start - 240 <= time < end + 100]
    matcher = SequenceMatcher(None, script, "".join(char for char, _ in spoken), autojunk=False)
    if not script or matcher.ratio() < .38:
        return [caption["start"] for caption in captions]

    matches = {0: start, len(script): end}
    for original, recognized, size in matcher.get_matching_blocks():
        for offset in range(size):
            if original + offset:
                matches[original + offset] = max(start, min(end, spoken[recognized + offset][1]))
    indexes = sorted(matches)
    minimum = min(750, (end - start) // (len(lines) + 1))
    times = [start]
    position = 0
    for index, line in enumerate(lines[:-1], 1):
        position += len(line)
        right = bisect_left(indexes, position)
        a, b = indexes[right - 1], indexes[right]
        estimated = matches[a] + (matches[b] - matches[a]) * (position - a) / (b - a)
        latest = end - minimum * (len(lines) - index)
        times.append(max(times[-1] + minimum, min(latest, round(estimated))))
    return times


def all_captions():
    return json.loads(subprocess.check_output([
        "node", "-e",
        """global.window=global;
        for(const name of ['data','history-water-data','tour-data','tour-audio','captions']) require(process.argv[1]+'/'+name+'.js');
        const clips=PRE_QIN_AUDIO.tracks;
        console.log(JSON.stringify(Object.fromEntries(PRE_QIN_TOUR.filter(s=>clips[s.id]).map(s=>
          [clips[s.id].file,makePreQinCaptions(s,clips[s.id])]))));""",
        SITE.as_posix(),
    ]))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--only", action="append", help="Refresh a station by ID. Repeat for more than one station.")
    args = parser.parse_args()
    captions = all_captions()
    previous = json.loads(OUTPUT.read_text(encoding="utf-8").strip().removeprefix(PREFIX).removesuffix(";")) if OUTPUT.exists() else {}
    results = {file: starts for file, starts in previous.items()
               if file in captions and len(starts) == len(captions[file])}
    selected = [(file, rows) for file, rows in captions.items()
                if not args.only or file.rsplit("-", 1)[0] in args.only]
    if not selected:
        parser.error("No matching recorded station.")
    workers = 2
    model = WhisperModel("base", device="cpu", compute_type="int8", local_files_only=True,
                         cpu_threads=min(6, max(1, (os.cpu_count() or 2) // workers)), num_workers=workers)

    def align(item):
        file, rows = item
        speech = speech_characters(model, file)
        return file, [time for _, part in groupby(rows, key=lambda row: row["from"])
                      for time in align_part(list(part), speech)]

    with ThreadPoolExecutor(max_workers=workers) as pool:
        for count, (file, starts) in enumerate(pool.map(align, selected), 1):
            results[file] = starts
            if count % 20 == 0 or count == len(selected):
                print(f"Aligned {count}/{len(selected)} stations", flush=True)
    content = ",\n".join(f"  {json.dumps(file)}: {json.dumps(results[file])}" for file in captions if file in results)
    temporary = OUTPUT.with_suffix(".tmp")
    temporary.write_text(PREFIX + "{\n" + content + "\n};\n", encoding="utf-8")
    temporary.replace(OUTPUT)


if __name__ == "__main__":
    main()
