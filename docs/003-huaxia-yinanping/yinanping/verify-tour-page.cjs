const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { buildTour } = require("./tour.js");

const load = name => JSON.parse(fs.readFileSync(path.join(__dirname, "data", "tour", name), "utf8"));

async function verify() {
  const html = fs.readFileSync(path.join(__dirname,"tour.html"),"utf8");
  const stage = fs.readFileSync(path.join(__dirname,"tour-literary-stage.js"),"utf8");
  const lazyStages = [...stage.matchAll(/lazyStage\("[^"]+","([^"]+)","([^"]+)"/gu)];
  assert(lazyStages.length > 0);
  for (const [,url,exportName] of lazyStages) {
    const file = fs.readFileSync(path.join(__dirname,url.split("?")[0]),"utf8");
    assert(file.includes("window."+exportName), exportName);
    assert(!html.includes('src="'+url+'"'), url+" must load on demand");
  }
  assert(!html.includes('src="../geography/territory-neighbor-shapes.js'),"neighbor geometries must load on demand");

  const { stories } = await import("./audit/audit-data.mjs");
  const { tourPeriod } = await import("./overview/tour-period.mjs");
  const { catalogLayout } = await import("./overview/catalog-layout.mjs");
  const data = load("tour-chapters.json");
  const sourceStops = load("tour-stops.json");
  const chapters = buildTour(data, sourceStops, stories.map(story => story.emotion));
  assert.equal(chapters.length, 11);
  assert.deepEqual(chapters.map(chapter => chapter.id), data.chapters.map(chapter => chapter.id));
  for (const chapter of chapters.filter(chapter => !chapter.eras)) {
    assert.equal(chapter.entries.length, 252, chapter.id);
    assert(chapter.entries.every((story, index, all) => !index || story.year >= all[index - 1].year));
    if (chapter.id === "epilogue") {
      assert(chapter.entries.every(story => story.visit?.length && story.visit.every(place => place.coords?.length === 2)));
    }
  }

  const eras = chapters.filter(chapter => chapter.eras);
  const shown = eras.flatMap(chapter => chapter.entries);
  assert.equal(shown.length, 252);
  assert.equal(new Set(shown.map(story => story.story_id)).size, 252);
  assert.deepEqual(new Set(shown.map(story => story.story_id)), new Set(sourceStops.map(story => story.story_id)));
  const evidence = new Map(stories.map(({id,emotion}) => [id,emotion.evidence]));
  const periodFor = (id, when) => {
    const story = sourceStops.find(stop => stop.story_id === id);
    return tourPeriod({chapter: data.chapters.find(chapter => chapter.id === story.chapter_id),
      story: {...story, evidence: evidence.get(id)}, orientation: when && {when}});
  };
  assert(shown.every(story => periodFor(story.story_id)));
  assert.equal(periodFor("emotion-exp-bigan-boyi","商末周初 · 前1046年前后"),"商周之际");
  assert.equal(periodFor("emotion-exp-bigan-boyi","北魏494年 · 北宋1090年"),"北魏、北宋");
  assert.equal(periodFor("emotion-fl-yuan-guangting","天宝末年"),"唐");
  assert.equal(periodFor("guard-medieval-yashan"),"南宋、元");
  assert.equal(periodFor("emotion-v4-wen-tianxiang"),"元");
  assert.equal(periodFor("emotion-v4-angel-island"),"清末至民国");
  assert.equal(periodFor("emotion-v4-jingwei"),"传说流传");
  assert.equal(periodFor("emotion-folk-mulan-fubing"),"南北朝 · 文学");
  const holds = eras.flatMap(chapter => chapter.holds);
  assert.equal(holds.length, 32);
  assert.equal(holds.filter(story => !story.quote?.text).length, 6);
  assert(holds.every(story => story.event_place.coords.length === 2 && story.event_place.coords.every(Number.isFinite)));
  const inset = shown.filter(story => story.layer === "edge");
  assert.equal(inset.length, 5);
  assert.deepEqual(new Set(inset.map(story => story.story_id)), new Set(sourceStops.filter(story => story.event_place.off_map).map(story => story.story_id)));
  assert(shown.filter(story => story.event_place.off_map).every(story => story.layer !== "map"));

  for (const [width,height] of [[920,710],[390,424]]) {
    for (const zoom of [1,4]) {
      const pins = shown.map(story => {
        const [lon,lat] = story.event_place.coords;
        const edge = story.layer === "edge";
        const position = edge ? {x:16,y:height/2} : {
          x:width/2 + (lon-106.5)*width*zoom/87,
          y:height/2 - (lat-32.5)*height*zoom/61,
        };
        return {story,edge,position};
      }).filter(({edge,position:{x,y}})=>edge || (x>=0 && x<=width && y>=0 && y<=height));
      const {groups} = catalogLayout(pins,width,height,(_group,compact)=>({width:compact ? 82 : 104}));
      assert.deepEqual(groups.flatMap(group=>group.pins.map(pin=>pin.story.story_id)).sort(),
        pins.map(pin=>pin.story.story_id).sort(),width+"×"+height+" at "+zoom);
      assert(groups.filter(group=>group.edge).every(group=>group.pins.length===1));
      for (const [index,{box:a}] of groups.entries()) {
        assert(a && a.x>=0 && a.y>=0 && a.x+a.w<=width && a.y+a.h<=height);
        assert(groups.slice(0,index).every(({box:b})=>
          a.x+a.w<=b.x || a.y+a.h<=b.y || b.x+b.w<=a.x || b.y+b.h<=a.y));
      }
    }
  }

  console.log("导览页面校验通过：11 段、252 个时代光点、32 个停靠、5 个画幅外小窗。");
}
verify().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
