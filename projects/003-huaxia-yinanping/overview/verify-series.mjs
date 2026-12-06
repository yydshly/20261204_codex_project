import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {execFileSync} from "node:child_process";
import {fileURLToPath} from "node:url";
import {runInNewContext} from "node:vm";
import {buildSeries,frameAt,marks} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {anxiBeitingId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/anxi-beiting-episode.mjs";
import {biganId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/bigan-episode.mjs";
import {wuZixuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/wu-zixu-episode.mjs";
import {shangYangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/shang-yang-episode.mjs";
import {themes} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series-themes.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const read=path=>readFileSync(new URL(path,site),"utf8");
const json=path=>JSON.parse(read(path));
const stops=json("data/tour/tour-stops.json");
const {scenes}=json("data/tour/tour-scenes.json");
const chapterData=json("data/tour/tour-chapters.json");
const catalog=json("overview/catalog.json");
const directedPhases={
  [biganId]:["opening","action","action","aftermath","aftermath"],
  [wuZixuId]:["opening","action","action","action","action","aftermath","aftermath"],
  [shangYangId]:["opening","action","action","action","action","action","aftermath"],
};
const guide={window:{}};
for(const [,path] of read("tour-paper.html").matchAll(/<script defer src="(\.\.\/geography\/[^"]+)"/gu)){
  if(["territory-map.js","territory-embed.js"].some(name=>path.endsWith(name)))continue;
  runInNewContext(read(path),guide,{filename:path});
}
const cues=new Set(guide.window.TERRITORY_GUIDE_SECTIONS.flatMap(section=>section.cues.map(cue=>cue.id)));
const series=buildSeries(chapterData,stops,scenes,catalog);
const actual=series.units.filter(unit=>unit.kind==="story");
assert.equal(actual.length,252);
assert.deepEqual(actual.map(unit=>unit.key),stops.map(story=>story.story_id));
assert.equal(series.byStory.size,catalog&&Object.keys(catalog).length);
assert.equal(actual.filter(unit=>unit.featureShots.length>1).length,32);
assert.equal(series.chapters.filter(chapter=>chapter.eras).length,9);
for(const chapter of series.chapters.filter(chapter=>chapter.eras)){
  const entries=actual.filter(unit=>unit.chapter.id===chapter.id);
  assert.equal(entries.length,chapter.story_count);
  assert(entries.every(entry=>entry.theme.title));
  const markers=series.units.filter(unit=>unit.kind==="thread"&&unit.chapter.id===chapter.id);
  assert.equal(markers.length,themes[chapter.id].length);
  assert(entries.every((entry,i)=>!i||entry.story.year>=entries[i-1].story.year));
  assert.equal(series.units.find(unit=>unit.key===chapter.id+"-end").dots.length,entries.length);
}
for(const unit of actual) {
  assert(marks[unit.story.mark],unit.key);
  assert(unit.frames.every(frame=>frame.shot.narration&&!/（015）/u.test(frame.shot.narration)),unit.key);
  const {frames,featureShots}=unit;
  assert.equal(frames[0].shot.phase,"opening",unit.key);
  const last=frames.at(-1).shot;
  assert.equal(last.phase,"aftermath",unit.key);
  assert(unit.story.episode.sources.length,unit.key);
  if(directedPhases[unit.key]){
    assert.deepEqual(frames.map(({shot})=>shot.phase),directedPhases[unit.key]);
    assert(frames.every(({shot})=>shot.sources.length>=2&&shot.spoken.length));
    assert(last.spoken.some(line=>line.kind==="memory"));
  }else{
    assert.equal(frames.length,featureShots.length+2,unit.key);
    assert(frames.slice(1,-1).every(({shot},i)=>shot.phase==="action"&&
      (shot.originalOrder===i || (unit.key===anxiBeitingId && shot.originalOrder===undefined && shot.sources?.length))),unit.key);
    assert(last.outcome&&last.memory,unit.key);
  }
  if(featureShots.length===1)assert.equal(featureShots[0].map,unit.story.map_id,unit.key);
  if(unit.story.event_place.off_map)assert(unit.frames.every(frame=>!frame.shot.camera.center),unit.key);
}
for(const [i,frame] of series.frames.entries()){
  assert(cues.has(frame.shot.map),frame.shot.map);
  if(frame.shot.next_map)assert(cues.has(frame.shot.next_map),frame.shot.next_map);
  assert.equal(frame.start,series.frames[i-1]?.end??0);
  assert.equal(frameAt(series,frame.start),frame);
}
assert.equal(series.units[0].dots.length,252);
assert(series.units.at(-1).dots.length>=252);
assert(read("index.html").includes('href="tour.html">全史地图导览'));
assert(read("tour-paper.html").includes('href="?mode=stories"'));
assert(read("overview/series-player.mjs").includes('pilot.href="tour-song.html"'));
assert(read("tour-song.html").includes('src="overview/player.mjs"'));
execFileSync(process.execPath,[fileURLToPath(new URL("prepare-series.mjs",import.meta.url)),"--check"]);
console.log("全史地图导览校验通过："+actual.length+" 篇，9 个时代、"+
  series.units.filter(u=>u.kind==="thread").length+" 条线索、32 个重点故事，"+series.frames.length+" 个画面。");
