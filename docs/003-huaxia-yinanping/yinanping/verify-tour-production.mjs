import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { stories } from "./audit/audit-data.mjs";
import { buildTimeline, PILOTS } from "./tour/timeline.mjs";
import { textures } from "./tour/components/evidence.mjs";
import { biganEpisode, biganId } from "./overview/bigan-episode.mjs";

const local = fileURLToPath(new URL(".", import.meta.url));
const data = name => JSON.parse(fs.readFileSync(path.join(local,"data","tour",name),"utf8"));
const asset = name => path.join(local,"assets","tour",name);
const sceneList = data("tour-scenes.json").scenes;
const audio = data("tour-audio.json");
const chapters = data("tour-chapters.json").chapters;
const clocks = data("tour-timelines.json").stories;
const manifest = data("tour-images.json").images;
const stops = data("tour-stops.json");
const byId = new Map(stories.map(story => [story.id, story]));
const geography = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(local,"../geography/territory-guide-data.js"),"utf8"),geography);
const maps = geography.window.TERRITORY_GUIDE_SECTIONS.flatMap(section=>section.cues);

assert.equal(audio.provider, "MiniMax");
assert.equal(audio.voice, "Chinese (Mandarin)_Radio_Host");
assert.deepEqual(Object.keys(audio.stories),PILOTS);
assert.deepEqual(Object.keys(clocks),PILOTS);
assert.deepEqual(new Set(sceneList.filter(scene=>scene.opening).map(scene=>scene.story_id)),new Set(PILOTS));

const uses = new Set(["xuan-paper.webp","ink-sea.webp",...Object.values(textures)]);
const clips = new Set();
let timings = 0;
for (const id of PILOTS) {
  const scene = sceneList.find(s => s.story_id === id);
  const quote = byId.get(id).emotion.quote?.text;
  const chapter = chapters.find(c=>c.id===stops.find(stop=>stop.story_id===id).chapter_id);
  assert.equal(scene.opening.images.length,3);
  for (const file of [...scene.opening.images,scene.opening.transition]) uses.add(file);
  assert(Object.keys(scene.expressions).every(index=>Number(index)>0 && Number(index)<=scene.shots.length));
  for (const [index, module] of Object.entries(scene.expressions)) {
    const shot = scene.shots[Number(index)-1];
    if (module.type === "dots") {
      const marked = shot.actions.filter(a=>a.type==="light").flatMap(a=>a.places);
      assert.deepEqual(module.points,marked,"船阵点阵从崖山原有场景取标记");
    } else if (module.type === "evidence") {
      assert(Object.hasOwn(textures,module.template) && quote && shot.actions.some(action=>action.voice));
    } else {
      assert.equal(module.type,"time");
      assert(module.ticks.every((tick,i)=>tick.position>=0 && tick.position<=100 && (!i || tick.position>module.ticks[i-1].position)));
      const shown = scene.shots.map(item=>item.narration).join("\n");
      if (id === "emotion-hero-lin-juemin") {
        assert(shown.includes("4 月 27 日") && shown.includes(module.span));
        assert(module.ticks[0].label.includes("4月27日") && module.ticks[1].label===maps.find(c=>c.id==="wuchang-turn").period);
      } else {
        assert(shown.includes("1630年") && shown.includes("2020年"));
        assert(byId.get(id).emotion.quote.by.includes("道光十一年"));
        assert.deepEqual(module.ticks.map(tick=>tick.label),["1630","1831","2020"]);
        assert.equal(Number(module.span.split(" ")[0]),2020-1630);
      }
    }
  }

  const measures = audio.stories[id];
  assert.deepEqual(Object.keys(measures).sort(),["background",...scene.shots.map((_,i)=>String(i+1))].sort());
  for (const [index, clip] of Object.entries(measures)) {
    assert(Number.isInteger(clip.duration) && clip.duration>0);
    assert(/-[a-f0-9]{12}\.mp3$/u.test(clip.file) && fs.statSync(asset("audio/"+clip.file)).size>512);
    assert(!clips.has(clip.file));
    clips.add(clip.file);
    assert(clip.sentences.length>0 && clip.sentences[0].start===0);
    assert(clip.sentences.every(({start,end},i,all)=>end>start && end<=clip.duration && (!i || start>=all[i-1].end)));
    const source = index==="background" ? Object.values(chapter.background).join("") : scene.shots[Number(index)-1].narration;
    assert.equal(clip.sentences.filter(s=>!s.voice).map(s=>s.text).join(""),source);
    const voiced=clip.sentences.filter(s=>s.voice);
    if (voiced.length) {
      assert(scene.shots[Number(index)-1].actions.some(a=>a.voice) && voiced.map(s=>s.text).join("")===quote);
      assert(voiced[0].start-clip.sentences.filter(s=>!s.voice).at(-1).end>=600);
      assert(clip.duration-voiced.at(-1).end>=600);
    }
    timings+=clip.sentences.length;
  }
  const expected=buildTimeline(scene,measures);
  assert.deepEqual(clocks[id],{duration:expected.duration,events:expected.events.map(({audio,...event})=>event)});
  assert(expected.duration>=60000 && expected.duration<=90000);
  expected.events.forEach((item,index,all)=>{
    assert(item.end>item.start && (!index || item.start===all[index-1].end));
    assert((item.tracks || []).every(track=>track.end>=track.start && track.start>=0 && track.end<=item.end-item.start));
    if (item.audio) assert(item.speech+item.audio.duration<=item.end-item.start);
  });
}
const images = new Set(manifest.map(item=>item.file));
assert.equal(manifest.length,images.size,"图像登记重复");
assert.deepEqual(uses,images);
assert.deepEqual(new Set(fs.readdirSync(asset("")).filter(file=>file.endsWith(".webp"))),images);
for (const entry of manifest) {
  assert(entry.prompt?.includes("没有任何文字") && /^\d{4}-\d{2}-\d{2}$/u.test(entry.date) && entry.purpose);
  const bytes=fs.readFileSync(asset(entry.file));
  assert(bytes.subarray(8,12).toString()==="WEBP" && bytes.length<=250000,entry.file);
  if (entry.transparent) assert(bytes.subarray(12,16).toString()==="VP8X" && (bytes[20]&16),entry.file+" 缺少透明层");
}
const previews = biganEpisode(byId.get(biganId).emotion.quote).flatMap(({audioPreview}) =>
  audioPreview ? [path.basename(audioPreview)] : []);
assert.deepEqual(new Set(fs.readdirSync(asset("audio"))),new Set([...clips,...previews]));
assert(fs.statSync(asset("air.mp3")).size>0);
assert(data("tour-near-coast.json").coast.length>0);
console.log("制作校验通过：3 个样板，"+images.size+" 张生成图，"+clips.size+" 段录音，"+timings+" 个字幕时间点，时间轴无跨镜头动作。");
