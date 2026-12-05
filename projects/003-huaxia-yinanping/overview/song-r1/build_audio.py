"""Read this sample with the same authorized MiniMax voice as 015."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
import math
import os
from pathlib import Path
import re
import subprocess
import sys

import numpy as np

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
OUTPUT = ROOT/"docs/003-huaxia-yinanping/yinanping/overview/audio"
sys.path.insert(0,str(HERE.parents[1]/"tour-tools"))
from build_audio import config, request_clip, RATE, MODEL, VOICE


def parts(unit):
    return [fragment for paragraph in unit["text"] for fragment in re.findall(
        r"[^。！？；]+[。！？；]?|[。！？；]",paragraph)]


def samples(clip,factor):
    if abs(factor-1)<.014:
        return clip
    # atempo preserves narrator pitch, even when preview timings are shorter.
    command=["ffmpeg","-v","error","-f","s16le","-ar",str(RATE),"-ac","1","-i","-",
             "-af",f"atempo={factor:.5f}","-f","s16le","-"]
    return subprocess.run(command,input=clip,capture_output=True,check=True).stdout


def shorten_noise(clip):
    a=np.frombuffer(clip,dtype="<i2")
    hits=np.flatnonzero(np.abs(a.astype(np.int32))>110)
    if not len(hits):
        raise ValueError("Narration contains no audible speech")
    return a[max(0,hits[0]-200):min(a.size,hits[-1]+620)].tobytes()


def fit(clips,ms):
    total=sum(len(c)//2 for c in clips)
    target=max(1,ms*RATE//1000)
    tempo=total/target
    if tempo<=1.0:
        return clips
    for factor in (tempo*1.025,tempo*1.11,tempo*1.22):
        output=[samples(c,factor) for c in clips]
        if sum(len(c)//2 for c in output)<=target:
            return output
    raise ValueError("Narration exceeds timing budget")


def swell(t):
    return np.clip(np.minimum(t/.42,(t[-1]-t)/.72),0,1)


def sound(unit,n,length,reference,rng):
    t=np.arange(length)/RATE
    out=np.zeros(length,dtype=np.float32)
    if unit["kind"] in ("thread","era"):
        span=min(length,int(5.4*RATE))
        x=t[:span]
        # A breathy, flute-like sustained opening sound.
        tone=.74*np.sin(2*np.pi*(220 if n%2 else 196)*x)+.16*np.sin(2*np.pi*393*x)
        out[:span]+=tone*swell(x)*reference*.075
    if unit.get("level")=="A":
        freq=np.fft.rfftfreq(length,1/RATE)
        noise=np.fft.rfft(rng.normal(size=length))
        noise/=1+(freq/(420 if "yashan" in unit["key"] else 285))**2.8
        wave=np.fft.irfft(noise,n=length)
        wave/=max(.0001,np.sqrt(np.mean(wave**2)))
        wash=(.55+.45*np.sin(2*np.pi*t/5.5)**2)
        out+=wave*swell(t)*wash*reference*.115
    foley_level=reference*10**(-30/20)

    def add_foley(at,width,kind):
        start=round(at*RATE)
        count=min(round(width*RATE),length-start)
        if count<=0:
            return
        x=t[:count]
        raw=rng.normal(size=count)
        if kind=="paper":
            tone=(raw-np.roll(raw,2))*.42*np.exp(-13*x)
        elif kind=="board":
            tone=(.62*np.sin(2*np.pi*196*x)+.28*np.sin(2*np.pi*307*x)+.14*raw)*np.exp(-21*x)
        else:
            ink=np.convolve(raw,np.ones(14)/14,mode="same")
            tone=ink*1.3*np.sin(np.pi*np.clip(x/width,0,1))**1.4
        out[start:start+count]+=tone*foley_level

    if unit["kind"] in ("thread","story"):
        add_foley(.13,.32,"paper")
    if unit.get("level") in ("A","B"):
        add_foley(.63,.27,"board")
    if unit["key"] in ("emotion-hero-zong-ze","return-yue-fei-withdrawal","guard-medieval-yashan"):
        add_foley(2.30,.78,"brush")
    return out


def main():
    ap=argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--env-file",type=Path)
    ap.add_argument("--cache",type=Path,required=True)
    args=ap.parse_args()
    auth=config(args.env_file)
    args.cache.mkdir(parents=True,exist_ok=True)
    OUTPUT.mkdir(parents=True,exist_ok=True)
    units=json.loads((HERE/"cues.json").read_text(encoding="utf8"))
    sentences={text for unit in units for text in parts(unit)}
    with ThreadPoolExecutor(max_workers=3) as pool:
        futures={text:pool.submit(request_clip,text,.96,auth,args.cache) for text in sorted(sentences)}
        recordings={text:shorten_noise(future.result()) for text,future in futures.items()}
    print(f"{len(recordings)} MiniMax passages",flush=True)
    end=round(units[-1]["end"]*RATE/1000)
    whole=np.zeros(end,np.float32)
    timings=[]
    rng=np.random.default_rng(67512)
    for n,unit in enumerate(units):
        starts=unit["start"]
        length=unit["end"]-starts
        start=round(starts*RATE/1000)
        end=round(unit["end"]*RATE/1000)
        pre=250 if unit["kind"]=="story" else 320
        tail=1200 if unit["kind"]=="thread" else 800 if unit["kind"]=="story" else 480
        sentences=parts(unit)
        gap=400
        budget=length-pre-tail-(len(sentences)-1)*gap
        clips=fit([recordings[text] for text in sentences],budget)
        cursor=round(pre*RATE/1000)
        track=np.zeros(end-start,np.float32)
        for text,clip in zip(sentences,clips):
            a=np.frombuffer(clip,dtype="<i2").astype(np.float32)/32768
            if cursor+len(a)>len(track):
                raise ValueError(unit["key"])
            track[cursor:cursor+len(a)]=a
            timings.append({"key":unit["key"],"text":text,"start":starts+round(cursor*1000/RATE),
                "end":starts+round((cursor+len(a))*1000/RATE)})
            cursor+=len(a)+gap*RATE//1000
        active=track[np.abs(track)>.013]
        ref=float(np.sqrt(np.mean(active*active)))
        effect=sound(unit,n,len(track),ref,rng)
        whole[start:end]=track+effect
    whole*=min(.96/max(abs(whole)),1.15)
    subprocess.run(["ffmpeg","-y","-v","error","-f","s16le","-ar",str(RATE),"-ac","1","-i","-",
                    "-c:a","libmp3lame","-b:a","64k",str(OUTPUT/"reading.mp3")],
                   input=(whole*32767).astype("<i2").tobytes(),check=True)
    (OUTPUT/"captions.json").write_text(json.dumps({
        "provider":"MiniMax","model":MODEL,"voice":VOICE,"duration":units[-1]["end"],"captions":timings,
    },ensure_ascii=False,separators=(",",":"))+"\n",encoding="utf8")
    print(f"Complete: {len(timings)} captions, {units[-1]['end']/1000}s",flush=True)


if __name__=="__main__":
    main()
