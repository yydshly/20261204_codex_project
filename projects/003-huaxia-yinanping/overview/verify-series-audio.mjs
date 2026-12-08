import assert from "node:assert/strict";
import {createHash} from "node:crypto";
import {readFileSync,readdirSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {buildSeries} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {linesFor,voiceKey,voiceTiming} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series-voice.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const read=path=>JSON.parse(readFileSync(new URL(path,site),"utf8"));
const episodes=process.argv.includes("--episodes");
const directory=episodes?"episode-voice":"voice";
const folder=new URL("overview/"+directory+"/",site);
const manifest=read("overview/"+directory+"/manifest.json");
const timing=voiceTiming(manifest);
const series=buildSeries(read("data/tour/tour-chapters.json"),read("data/tour/tour-stops.json"),
  read("data/tour/tour-scenes.json").scenes,read("overview/catalog.json"),episodes?undefined:timing,{episodes});
const rate=32000;
const available=new Set(manifest.tracks.flatMap(track=>track.frames.map(frame=>frame.key)));
if(episodes){
  assert(available.size>0&&available.size<=series.byStory.size);
  for(const key of available){
    const story=series.byStory.get(key);
    assert(story&&story.frames.every(frame=>timing.shots.has(voiceKey(key,frame.order))),key);
    const storyCues=story.frames.flatMap(frame=>timing.shots.get(voiceKey(key,frame.order)).cues);
    assert(storyCues.some(cue=>cue.kind==="resolution"),key);
  }
}else{
  assert.equal(timing.chapters.size,11);
  assert.deepEqual([...timing.chapters.keys()],series.chapters.map(chapter=>chapter.id));
}
const byKey=new Map(series.frames.map(frame=>[voiceKey(frame.unit.key,frame.order),frame]));
assert.deepEqual(readdirSync(folder).filter(name=>name.endsWith(".mp3")).sort(),manifest.tracks.map(track=>track.file).sort());
let count=0;
for(const track of timing.chapters.values()){
  const filepath=fileURLToPath(new URL(track.file,folder));
  const fingerprint=createHash("sha256").update(readFileSync(filepath)).digest("hex").slice(0,12);
  assert.equal(track.file,track.chapter+"-"+fingerprint+".mp3");
  const pcm=execFileSync("ffmpeg",["-v","error","-i",filepath,"-ac","1","-ar",String(rate),"-f","s16le","-"],
    {maxBuffer:Math.ceil((track.duration+1000)*rate*2/1000)});
  const decoded=pcm.length*1000/(2*rate);
  assert(Math.abs(decoded-track.duration)<=75,track.file+" decoded "+decoded);
  for(const {key,shot} of track.frames){
    const id=voiceKey(key,shot);
    const frame=byKey.get(id);
    const {cues,start,length,pacing}=timing.shots.get(id);
    assert(frame&&frame.unit.chapter.id===track.chapter,id);
    assert.deepEqual(cues.map(({kind,text})=>({kind,text})),linesFor(frame),id);
    if(episodes && track.chapter==="pre-qin" && frame===frame.unit.frames.at(-1)){
      assert(length-cues.at(-1).end<=270,id+" 篇末留白过长");
    }
    if(frame.shot.speechPacing==="even"){
      assert.equal(pacing,"even",id);
      assert(cues[0].start<=90 && length-cues.at(-1).end<=250,id+" 幕首或幕末留白过长");
      for(const [index,cue] of cues.entries()){
        const before=cues[index-1];
        if(!before)continue;
        const quotation=cue.kind==="quote"||before.kind==="quote";
        assert(cue.start-before.end<=(quotation?210:150),id+" 句间留白过长");
      }
    }
    if(frame.shot.phase==="aftermath" && frame===frame.unit.frames.at(-1)){
      assert(cues.some(cue=>cue.kind==="memory"),id);
    }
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
}
const scope=episodes?available.size+"/"+series.byStory.size+" 篇完整配音，":"";
console.log(manifest.provider+" · "+manifest.voice+"："+scope+timing.chapters.size+" 条音轨，"+
  timing.shots.size+" 个画面，"+count+" 个有声提示，共 "+(timing.duration/60000).toFixed(1)+" 分钟。");
