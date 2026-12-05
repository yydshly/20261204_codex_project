import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync,readdirSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {buildSeries} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {linesFor,voiceTiming} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series-voice.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const read=path=>JSON.parse(readFileSync(new URL(path,site),"utf8"));
const folder=new URL("overview/voice/",site);
const manifest=read("overview/voice/manifest.json");
const timing=voiceTiming(manifest);
const series=buildSeries(read("data/tour/tour-chapters.json"),read("data/tour/tour-stops.json"),
  read("data/tour/tour-scenes.json").scenes,read("overview/catalog.json"),timing);
const rate=32000;
assert.equal(timing.chapters.size,11);
assert.deepEqual([...timing.chapters.keys()],series.chapters.map(chapter=>chapter.id));
assert.deepEqual(readdirSync(folder).filter(name=>name.endsWith(".mp3")).sort(),manifest.tracks.map(track=>track.file).sort());
const recordings=new Map();
for(const track of timing.chapters.values()){
  const filepath=fileURLToPath(new URL(track.file,folder));
  const fingerprint=createHash("sha256").update(readFileSync(filepath)).digest("hex").slice(0,12);
  assert.equal(track.file,track.chapter+"-"+fingerprint+".mp3");
  const pcm=execFileSync("ffmpeg",["-v","error","-i",filepath,"-ac","1","-ar",String(rate),"-f","s16le","-"],
    {maxBuffer:96*1024*1024});
  const decoded=pcm.length*1000/(2*rate);
  assert(Math.abs(decoded-track.duration)<=75,track.file+" decoded "+decoded);
  recordings.set(track.chapter,pcm);
}
let count=0;
for(const frame of series.frames){
  const {cues,track,start,length}=frame.recording;
  const expected=linesFor(frame);
  assert.deepEqual(cues.map(({kind,text})=>({kind,text})),expected,frame.unit.key);
  const pcm=recordings.get(track.chapter);
  for(const [i,cue] of cues.entries()){
    assert(cue.start>=(cues[i-1]?.end??0)&&cue.end>cue.start&&cue.end<=length,frame.unit.key);
    const a=Math.round((start+cue.start)*rate/1000)*2;
    const b=Math.min(pcm.length-2,Math.round((start+cue.end)*rate/1000)*2);
    let loud=0;
    for(let k=a;k<b;k+=64) if(Math.abs(pcm.readInt16LE(k))>1024)loud++;
    assert(loud>(b-a)/64*.07,frame.unit.key+" "+cue.text);
    count++;
  }
}
console.log(manifest.provider+" · "+manifest.voice+"：11 条音轨，"+series.frames.length+" 个画面，"+
  count+" 则旁白及原声有实际音频，共 "+(series.duration/60000).toFixed(1)+" 分钟。");
