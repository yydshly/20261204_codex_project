import assert from "node:assert/strict";
import fs from "node:fs";
import { buildTimeline,unitAt } from "../../../../docs/003-huaxia-yinanping/yinanping/overview/timeline.mjs";

const guide=new URL("../../../../docs/003-huaxia-yinanping/yinanping/overview/",import.meta.url);
const read=(url)=>JSON.parse(fs.readFileSync(url,"utf8"));
const load=(file)=>read(new URL(file,guide));
const script=load("song-script.json");
const chapter=load("../data/tour/tour-chapters.json").chapters.find(c=>c.id===script.chapter_id);
const stops=load("../data/tour/tour-stops.json").filter(s=>s.chapter_id===chapter.id);
const atlas=load("atlas.json");
const {stories,units,duration}=buildTimeline(script,chapter,stops);
const voice=load("audio/captions.json");
const source=read(new URL("cues.json",import.meta.url));
const manifest=read(new URL("../../look-dev/images.json",import.meta.url)).images.filter(row=>row.id.startsWith("overview-song-"));
const archive=new URL("../../look-dev/",import.meta.url);
assert.equal(stories.length,30);
assert.deepEqual(new Set(stories.map(s=>s.id)),new Set(stops.map(s=>s.story_id)));
assert.deepEqual(Object.fromEntries(["A","B","C"].map(level=>[level,stories.filter(s=>s.level===level).length])),{A:4,B:10,C:16});
assert.equal(new Set(stories.map(s=>s.id)).size,30);
assert.equal(duration,333000);
assert.deepEqual(chapter.maps,["yanyun","kaifeng","jingkang","huai","yuan-linan","dadu"]);
assert.equal(voice.provider,"MiniMax");
assert.equal(voice.duration,duration);
assert.equal(manifest.length,6);
for(const asset of manifest){
  assert(asset.prompt&&asset.generated_on&&asset.reference);
  assert(fs.existsSync(new URL(asset.file,archive)),asset.file);
  assert(fs.existsSync(new URL(asset.reference,archive)),asset.reference);
}
assert(fs.statSync(new URL("audio/reading.mp3",guide)).size>1_000_000);
assert.deepEqual([...new Set(stories.map(s=>s.thread))],[1,2,3,4,5]);
for(const s of stories){
  const stop=stops.find(t=>t.story_id===s.id);
  if(s.level==="B"){
    assert.equal(s.narration.length,2,s.id);
    assert(s.narration.every(v=>[...v].length<=24),s.id);
    assert(s.narration.join("").length>=30,s.id);
    assert(s.narration[0].includes(s.year+"年"),s.id);
  }
  if(s.level==="C"){
    assert.equal(typeof s.narration,"string");
    assert(s.narration.length<=24,s.id);
  }
  if(s.level!=="A"){
    for(const possible of String(s.narration).matchAll(/(\d{3,4})年/g))
      assert.equal(Number(possible[1]),stop.year,s.id);
    assert.equal(s.brief,stop.brief,s.id);
  }
  assert(s.event_place.coords.every(Number.isFinite),s.id);
}
assert.equal(source.length,units.length);
for(let i=0;i<units.length;i++){
  const unit=units[i];
  assert.equal(unitAt(units,unit.start).index,i);
  assert.equal(unit.start,i?units[i-1].end:0);
  assert.deepEqual(unit.text,source[i].text);
  const captions=voice.captions.filter(c=>c.key===unit.key);
  assert.equal(captions.map(c=>c.text).join(""),unit.text.join(""),unit.key);
  assert(captions.every((c,j)=>c.start>=unit.start&&c.end<=unit.end&&c.end>c.start&&
    (!j||c.start>=captions[j-1].end+392)),unit.key);
  if(unit.map)assert(atlas.maps[unit.map]?.groups.length,unit.map);
}
assert(chapter.maps.every(id=>atlas.maps[id]?.groups.length));
const frames=new URL("frames/",import.meta.url);
if(process.argv.includes("--frames")){
  const series=fs.readdirSync(frames);
  assert.equal(series.filter(name=>/^\d{3}\.jpg$/.test(name)).length,333);
  for(let i=0;i<333;i++)assert(series.includes(String(i).padStart(3,"0")+".jpg"));
  for(const file of ["ipad-thread-3.jpg","ipad-zong-ze.jpg","ipad-yashan.jpg"])assert(series.includes(file));
}
console.log("整段样板校验通过：30 篇、5 条线索、31 单元、333 秒，出处年份、音轨与字幕一致。");
