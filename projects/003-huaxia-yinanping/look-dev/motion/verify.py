"""Check the timed screenshot runs and the separately delivered review videos."""
import argparse
from pathlib import Path
import json
import subprocess

from PIL import Image, ImageStat


def verify(videos):
    here=Path(__file__).resolve().parent
    timeline=json.loads((here/"timeline.json").read_text(encoding="utf-8"))
    assert set(timeline)=={"yashan","yizhou"}
    for story,plan in timeline.items():
        duration=plan["duration"]
        assert duration==(30 if story=="yashan" else 25)
        for key,(a,b) in ((key,plan[key]) for key in ("lift","lower")):
            assert 0<a<b<duration and b-a==2,key
        assert plan["lift"][1]<plan["lower"][0]
        directory=here/story
        files={f"{i//2:02d}-{5 if i%2 else 0}.jpg" for i in range(duration*2)}
        assert {p.name for p in directory.glob("*.jpg")}==files,story
        for name in files:
            with Image.open(directory/name) as im:
                assert im.size==(1080,1920) and im.mode=="RGB",(story,name)
                im.verify()
        midpoint=(sum(plan["lift"])/2)
        def luminance(t):
            with Image.open(directory/f"{int(t):02d}-{5 if t%1 else 0}.jpg") as im:
                return ImageStat.Stat(im.convert("L")).mean[0]
        assert luminance(midpoint)<.55*luminance(plan["lift"][0]),story
        assert luminance(plan["lift"][1])>1.3*luminance(midpoint),story
        if story=="yizhou":
            for night,dusk in [(12,14),(16.5,18)]:
                assert luminance(night)<luminance(dusk)
            assert luminance(21)<luminance(18)
        if videos:
            video=videos/(story+"-motion-r3.mp4")
            probe=subprocess.run(["ffprobe","-v","error","-show_streams","-show_format","-of","json",str(video)],
                                 check=True,capture_output=True)
            data=json.loads(probe.stdout)
            streams={s["codec_type"]:s for s in data["streams"]}
            track=streams["video"]
            assert (track["width"],track["height"],track["r_frame_rate"])==(1080,1920,"24/1")
            assert int(track["nb_frames"])==duration*24 and streams["audio"]["codec_name"]=="aac"
            assert abs(float(data["format"]["duration"])-duration)<.1
            assert video.stat().st_size<20_000_000
        print(f"{story}: {duration}s, {len(files)} half-second JPEG proofs"+(", H.264/AAC verified" if videos else ""))


if __name__=="__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--videos",type=Path)
    verify(parser.parse_args().videos)
