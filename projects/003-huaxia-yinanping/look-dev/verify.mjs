import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const folder=fileURLToPath(new URL(".",import.meta.url));
const data=JSON.parse(execFileSync(process.execPath,[path.join(folder,"compile.mjs"),"-"],{maxBuffer:8_000_000}));
const filenames=["01-prologue.png","02-song-era.png","03-puppet-sheet.png"];
const shared=path.join(folder,"samples");

assert.equal(data.actors.length,252);
assert.equal(new Set(data.actors.map(item=>item.story_id)).size,252);
assert.equal(data.actors.filter(item=>item.chapter_id===data.south.id).length,30);
assert.equal(data.actors.filter(item=>item.event_place.off_map).length,5);
assert.equal(data.rules.sheet.length*data.rules.sheet_poses.length*2,48);
assert(data.actors.every(item=>item.pose&&item.style&&item.role));
assert.equal(String(data.geography.maps.south.year),"1272");
assert.equal(String(data.geography.maps.retreat.year),"800");
assert(data.geography.land.length>0&&data.geography.coast.length>0&&data.geography.rivers.length>0);
for (const name of filenames) {
  const png=fs.readFileSync(path.join(shared,name));
  assert.equal(png.subarray(1,4).toString(),"PNG",name);
  assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1080,1920],name);
}
function jpegSize(buf) {
  for(let i=2;i+8<buf.length;) {
    assert.equal(buf[i],255);
    const marker=buf[i+1];
    const length=buf.readUInt16BE(i+2);
    if (marker===192 || marker===193 || marker===194) return [buf.readUInt16BE(i+7),buf.readUInt16BE(i+5)];
    i+=2+length;
  }
  throw Error("未找到 JPEG 尺寸");
}
let prior=0;
for(const part of data.sound.yashan.voice.clips){
  const clip=data.voice[part.shot];
  assert(clip,"找不到故事库 MP3");
  const end=part.sentences?clip.sentences[part.sentences-1].end:clip.duration;
  assert(part.start*1000>=prior,"相邻旁白片段重叠");
  prior=part.start*1000+end;
}
assert(prior<=data.sound.yashan.duration*1000);
let count=0;
const videoArg=process.argv[2];
for(const [kind,config] of Object.entries(data.sound)){
  const dir=path.join(shared,"frames",kind);
  const expected=Array.from({length:config.duration*2},(_,i)=>
    String(Math.floor(i/2)).padStart(2,"0")+"-"+(i%2?5:0)+".jpg");
  assert.deepEqual(fs.readdirSync(dir).sort(),expected,kind+" 逐帧截图不全");
  expected.forEach(name=>assert.deepEqual(jpegSize(fs.readFileSync(path.join(dir,name))),[1080,1920],name));
  count+=expected.length;
  if(!videoArg)continue;
  const video=path.join(videoArg,kind+"-look-dev.mp4");
  const verified=JSON.parse(execFileSync("ffprobe",["-v","error","-show_entries",
    "stream=codec_type,width,height,r_frame_rate:format=duration","-of","json",video],{encoding:"utf8"}));
  const image=verified.streams.find(item=>item.codec_type==="video");
  assert.deepEqual([image.width,image.height,image.r_frame_rate],[1080,1920,"24/1"]);
  assert(verified.streams.some(item=>item.codec_type==="audio"));
  assert(Math.abs(Number(verified.format.duration)-config.duration)<.06);
}
console.log("定调校验通过：两张全景、一张角色样张、48 个姿态格、"+count+" 张半秒间隔截图"+(videoArg?"、两条竖屏视频。":"。"));
