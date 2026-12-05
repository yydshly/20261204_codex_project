import assert from "node:assert/strict";
import {readFileSync,writeFileSync} from "node:fs";
import {runInNewContext} from "node:vm";
import {buildSeries,yearText} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {buildSpine,storyBranch} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine.mjs";
import {openings,returnRoutes} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-script.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const load=(path)=>readFileSync(new URL(path,site),"utf8");
const json=(path)=>JSON.parse(load(path));
const stops=json("data/tour/tour-stops.json");
const library=buildSeries(json("data/tour/tour-chapters.json"),stops,
  json("data/tour/tour-scenes.json").scenes,json("overview/catalog.json"));
const spine=buildSpine(library);
const scope={window:{}};
for(const [,path] of load("tour.html").matchAll(/<script defer src="(\.\.\/geography\/[^"]+)"/gu)){
  if(["territory-map.js","territory-embed.js"].some(name=>path.split("?")[0].endsWith(name)))continue;
  runInNewContext(load(path),scope,{filename:path});
}
const cues=new Map(scope.window.TERRITORY_GUIDE_SECTIONS.flatMap(section=>section.cues).map(cue=>[cue.id,cue]));
assert.equal(spine.groups.length,34);
assert.equal(spine.forStory.size,252);
assert.deepEqual(spine.groups.flatMap(group=>group.stories.map(story=>story.story_id)),stops.map(stop=>stop.story_id));

for(const group of spine.groups){
  const [map,feature,back]=spine.units.slice(group.entry.index,group.entry.index+3);
  assert.deepEqual([map.kind,feature.kind,back.kind],["guide","feature","handoff"]);
  assert([map,feature,back].every(unit=>unit.group===group));
  assert(group.mapLine&&group.turn&&group.link,group.id);
  assert.equal(map.dots.length,group.stories.length);
  assert.equal(spine.forStory.get(feature.story.story_id),group);
  assert(group.maps.every(id=>cues.has(id)),group.id);
  for(const entry of group.stories){
    const branch=storyBranch(library,spine,entry.story_id);
    assert(branch.frames.every(frame=>frame.unit.group===group),entry.story_id);
    assert.equal(branch.frames.length,library.byStory.get(entry.story_id).frames.length,entry.story_id);
    assert.equal(branch.frames[0].start,0,entry.story_id);
    assert.equal(branch.frames.at(-1).end,branch.duration,entry.story_id);
  }
}
for(const [,items] of returnRoutes){
  const order=items.map(id=>spine.groups.find(group=>group.id===id)?.number);
  assert(order.every((number,i)=>number>0&&(!i||number>order[i-1])));
}
for(const [i,frame] of spine.frames.entries()){
  assert.equal(frame.start,spine.frames[i-1]?.end??0);
  assert(cues.has(frame.shot.map),frame.shot.map);
  if(frame.shot.next_map)assert(cues.has(frame.shot.next_map),frame.shot.next_map);
}
const guide=["# 华夏意难平 · 地图主线讲述稿","","**序章**","","先看城、边界和道路怎么变，再看人在这些地方怎么守、怎么走、怎么把日子接下去。","","9 个时代、34 个主题，252 篇故事都有一处可以返回的地图主线。",""];
for(const chapter of spine.chapters.filter(item=>item.eras)){
  const opener=openings[chapter.id];
  guide.push("## "+chapter.title+"｜"+opener.title,"",opener.line,"");
  for(const group of spine.groups.filter(item=>item.chapter.id===chapter.id)){
    const feature=spine.units[group.entry.index+1];
    guide.push("### "+group.number+" · "+group.theme.title+"｜"+group.title,"",
      "**底图**　"+group.maps.map(id=>cues.get(id).label).join(" → "),"",group.mapLine,"",
      "**代表故事**　"+feature.story.shortName,"",
      ...feature.frames.map((frame,i)=>(i+1)+". "+frame.shot.narration),"",
      "**回到地图**　"+group.turn,"",group.link,"","**故事支线**　"+group.stories.length+" 篇","",
      ...group.stories.map(story=>"- "+yearText(story)+" · "+story.event_place.name+"｜["+story.shortName+
        "](../../../docs/003-huaxia-yinanping/yinanping/index.html#emotion-story-"+story.story_id+")"),"");
  }
  guide.push("**转入下一段**　"+opener.end,"");
}
guide.push("## 尾声｜循迹至今","","从城池、渡口和家书一路走来，故事最终落在今天还能辨认的地方。","");
const manuscript=guide.join("\n");
const target=new URL("guide-script.md",import.meta.url);
if(process.argv.includes("--write-guide"))writeFileSync(target,manuscript);
else assert(readFileSync(target,"utf8").replace(/\r\n/gu,"\n")===manuscript,"讲述稿需要刷新");
console.log("地图主线校验通过：9 个时代、34 个主题、"+spine.frames.length+" 个讲述画面、252 条故事支线。");
