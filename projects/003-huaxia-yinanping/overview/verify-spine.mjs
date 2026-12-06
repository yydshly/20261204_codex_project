import assert from "node:assert/strict";
import {readFileSync,readdirSync,writeFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {runInNewContext} from "node:vm";
import {buildSeries,yearText} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {buildSpine,storyBranch} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine.mjs";
import {spineLines} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-narration.mjs";
import {directVisual,cueStart} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-visuals.mjs";
import {stageView,orientShot} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-camera.mjs";
import {voiceKey,voiceTiming} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series-voice.mjs";
import {openings,returnRoutes} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-script.mjs";
import {biganId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/bigan-episode.mjs";
import {wuZixuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/wu-zixu-episode.mjs";
import {shangYangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/shang-yang-episode.mjs";
import {peoplePlacements} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-people.mjs";
import {references,overviewReferences,storyReferences} from "../../../docs/003-huaxia-yinanping/yinanping/overview/literary-references.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const load=(path)=>readFileSync(new URL(path,site),"utf8");
const json=(path)=>JSON.parse(load(path));
const stops=json("data/tour/tour-stops.json");
const catalog=json("overview/catalog.json");
const library=buildSeries(json("data/tour/tour-chapters.json"),stops,
  json("data/tour/tour-scenes.json").scenes,catalog);
const spine=buildSpine(library);
const manifest=json("overview/spine-voice/manifest.json");
const audio=voiceTiming(manifest,"spine-voice");
const filenames=manifest.tracks.map(track=>track.file);
assert.deepEqual(readdirSync(new URL("overview/spine-voice/",site)).filter(name=>name.endsWith(".mp3")).sort(),filenames.sort());
assert.equal(audio.shots.size,spine.frames.length);
for(const file of filenames){
  const hash=createHash("sha256").update(readFileSync(new URL("overview/spine-voice/"+file,site))).digest("hex").slice(0,12);
  assert(file.endsWith("-"+hash+".mp3"),file);
}
const scope={window:{}};
for(const [,path] of load("tour.html").matchAll(/<script defer src="(\.\.\/geography\/[^"]+)"/gu)){
  if(["territory-map.js","territory-embed.js"].some(name=>path.split("?")[0].endsWith(name)))continue;
  runInNewContext(load(path),scope,{filename:path});
}
const cues=new Map(scope.window.TERRITORY_GUIDE_SECTIONS.flatMap(section=>section.cues).map(cue=>[cue.id,cue]));
assert.equal(spine.groups.length,35);
assert.equal(spine.forStory.size,252);
assert.deepEqual(spine.groups.flatMap(group=>group.stories.map(story=>story.story_id)),stops.map(stop=>stop.story_id));
assert.equal(storyReferences.size,references.filter(note=>note.story).length,"故事短注重复");
assert.equal(overviewReferences.size,references.filter(note=>note.after).length,"导览短注重复");
for(const {story,after,work,person,summary,textUrl,historyUrl} of references){
  assert(story||after,work);
  assert(story||person,work);
  assert(work?.trim()&&summary?.trim()&&[...summary].length<=90,work);
  assert.equal(new URL(textUrl).protocol,"https:",work);
  if(historyUrl)assert.equal(new URL(historyUrl).protocol,"https:",work);
  const group=spine.groups.find(item=>item.id===after);
  if(after)assert(group,work);
  if(story){
    const attached=spine.forStory.get(story);
    assert(attached,work);
    if(after)assert.equal(group.id,attached.id,work);
  }
}

for(const group of spine.groups){
  const [map,feature,back]=spine.units.slice(group.entry.index,group.entry.index+3);
  assert.deepEqual([map.kind,feature.kind,back.kind],["guide","feature","handoff"]);
  assert([map,feature,back].every(unit=>unit.group===group));
  assert(group.narrative.question.endsWith("？")&&group.narrative.lead&&group.narrative.outcome&&group.link,group.id);
  if([biganId,wuZixuId,shangYangId].includes(group.story))assert.equal(spineLines(map.frames[0])[0].kind,"context",group.id);
  else assert.equal(spineLines(map.frames[0])[0].text,group.narrative.question,group.id);
  assert.equal(spineLines(back.frames[0])[0].kind,[wuZixuId,shangYangId].includes(group.story)?"memory":"resolution",group.id);
  assert([...feature.frames,...back.frames].some(frame=>spineLines(frame).some(cue=>cue.kind==="memory")),group.id);
  assert(Object.values(group.context).every(Boolean),group.id);
  assert.equal(map.dots.length,group.stories.length);
  assert.equal(spine.forStory.get(feature.story.story_id),group);
  assert(feature.frames.some(frame=>directVisual({shot:frame.shot, scene:frame.shot.scene,
    story:feature.story, order:frame.shot.originalOrder+1}).actions.some(action=>["evidence","focus"].includes(action.type))),group.id);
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
  const row=audio.shots.get(voiceKey(frame.unit.key,frame.order));
  assert.deepEqual(row.cues.map(({kind,text})=>({kind,text})),spineLines(frame));
  const directed=directVisual({shot:frame.shot,scene:frame.shot.scene,story:frame.unit.story,
    group:frame.unit.group,kind:frame.unit.kind,order:frame.shot.originalOrder+1});
  for(const action of directed.actions){
    const ids=[...(action.paths||[]).flat(),...(action.places||[]),...(action.place?[action.place]:[])];
    assert(ids.every(id=>frame.shot.scene?.places[id]),frame.unit.key);
    assert(cueStart(action,row.cues)<row.length,frame.unit.key);
  }
  for(const [i,item] of row.cues.entries()){
    assert(item.end>item.start&&item.end<=row.length,frame.unit.key);
    if(i)assert(item.start>=row.cues[i-1].end,frame.unit.key);
  }
}
console.log("音画校验通过："+audio.shots.size+" 个讲述画面，"+manifest.tracks.length+" 条音轨，"+(manifest.duration/60000).toFixed(1)+" 分钟。");
const hexi=spine.groups.find(group=>group.id==="emotion-fl-yuan-guangting");
const yizhou=storyBranch(library,spine,hexi.story).frames.map(frame=>frame.shot);
assert.equal(yizhou.length,7);
assert(yizhou.every(shot=>shot.heading&&shot.orientation));
assert.deepEqual(yizhou[1].lensPlaces,yizhou[2].lensPlaces);
assert.equal(yizhou[2].next_map,"tang-retreat");
const episodeAudio=voiceTiming(json("overview/episode-voice/manifest.json"),"episode-voice");
const wuGroup=spine.forStory.get(wuZixuId);
const wuBranch=storyBranch(library,spine,wuZixuId).frames;
const wuFeature=spine.units[wuGroup.entry.index+1];
const wuMain=[wuGroup.entry.frames[0],...wuFeature.frames,wuGroup.handoff.frames[0]];
assert.equal(wuBranch.length,7);
assert.deepEqual(wuMain.map(frame=>frame.shot),wuBranch.map(frame=>frame.shot));
for(const [frames, timing] of [[wuMain,audio],[wuBranch,episodeAudio]]) {
  const rows=frames.map(frame=>timing.shots.get(voiceKey(frame.unit.key,frame.order)));
  for(const [i,row] of rows.entries()){
    if(!i)continue;
    const before=rows[i-1];
    assert.strictEqual(row.track,before.track,"伍子胥中途换轨");
    assert.equal(row.start,before.start+before.length,"伍子胥音轨不连续");
    assert(row.cues[0].start+before.length-before.cues.at(-1).end<=400,"伍子胥换镜音频留白过长");
  }
}
assert.equal(spine.units[wuGroup.handoff.index+1].group.id,"emotion-exp-shang-yang");
assert.deepEqual(wuBranch[0].shot.lensPlaces,["wu","yue"]);
assert.equal(wuBranch[0].shot.orientation.eraLabel,"东周·春秋");
assert.deepEqual(wuBranch[0].shot.actions.filter(action=>action.type==="orientation").flatMap(action=>action.places),
  ["luoyi","jin","qi","chu","wu","yue"]);
assert(wuBranch[0].shot.contextMap.references.every(({place,name})=>wuBranch[0].shot.scene.places[place]&&name));
assert.deepEqual(wuBranch[3].shot.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),
  [["wu","qi"],["qi","wu"]]);
assert(wuBranch[3].shot.actions.some(action=>action.place==="qi"&&action.label==="儿子留齐"));
for(const frame of wuBranch){
  const shot=frame.shot;
  const record=episodeAudio.shots.get(voiceKey(wuZixuId,frame.order));
  assert(record,shot.heading);
  assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken);
  assert(shot.sources.length>=2&&shot.roomForEraRail,shot.heading);
  assert.equal(shot.map,wuBranch[0].shot.map,"伍子胥中途替换底图");
  assert.deepEqual(shot.regionalCamera.bounds,wuBranch[0].shot.regionalCamera.bounds);
  assert.strictEqual(shot.contextMap,wuBranch[0].shot.contextMap,"伍子胥全篇共用春秋背景");
  assert(shot.mapGuide.opening && shot.mapGuide.places.length>=4,shot.heading);
  for(const action of shot.actions){
    const beat=record.cues.find(item=>item.text.includes(action.cue));
    assert(beat&&cueStart(action,record.cues)<record.length,action.cue || shot.heading);
    if(action.type==="route"){
      assert(action.approximate&&action.arrow&&action.traveler&&action.travelMs,shot.heading);
      assert(cueStart(action,record.cues)+action.travelMs<=record.length,action.cue);
    }
  }
}
const shangGroup=spine.forStory.get(shangYangId);
const shangBranch=storyBranch(library,spine,shangYangId).frames;
const shangFeature=spine.units[shangGroup.entry.index+1];
const shangMain=[shangGroup.entry.frames[0],...shangFeature.frames,shangGroup.handoff.frames[0]];
assert.equal(shangBranch.length,7);
assert.deepEqual(shangMain.map(frame=>frame.shot),shangBranch.map(frame=>frame.shot));
assert.equal(spine.units[shangGroup.handoff.index+1].group.story,"emotion-v4-li-mu");
const shangOpening=shangBranch[0].shot;
const {references:shangReferences,territories:shangTerritories}=shangOpening.contextMap;
assert.equal(shangReferences.filter(({earlierShape})=>!earlierShape).length,8);
function inTerritory(rings,[x,y]) {
  let inside=false;
  for(const ring of rings) {
    for(let i=1;i<ring.length;i++) {
      const [a,b]=ring[i-1];
      const [c,d]=ring[i];
      if((b>y)!==(d>y)&&x<(c-a)*(y-b)/(d-b)+a) inside=!inside;
    }
  }
  return inside;
}
for(const {place,earlierShape} of shangReferences) {
  const rings=earlierShape ? scope.window.TERRITORY_SHAPES[earlierShape.year].find(({id})=>id===earlierShape.id).rings :
    shangTerritories[place];
  assert(rings?.length,place);
  for(const ring of rings) assert.deepEqual([...ring[0]],[...ring.at(-1)],place);
  assert(inTerritory(rings,shangOpening.scene.places[place].coords),place);
}
assert.deepEqual(shangOpening.initialTerritories,["jin"]);
const contextSequence=shangOpening.actions.filter(action=>action.type==="territory-context");
assert.deepEqual(contextSequence.map(action=>action.places),[["han"],["han","zhao"],["han","zhao","wei"],undefined]);
assert(contextSequence.slice(0,3).every(action=>action.outline==="jin"&&action.cue==="分别建立韩"));
for(const place of ["yong","yueyang","xianyang"]) {
  assert(inTerritory(shangTerritories.qin,shangOpening.scene.places[place].coords),place);
}
assert(!inTerritory(shangTerritories.qin,shangOpening.scene.places.hexi.coords),"河西争地须单独标记");
assert(!inTerritory(shangTerritories.qin,[104.07,30.67]),"商鞅时期的秦不含后来的蜀地");
const [riverGuide,westBank]=shangOpening.actions.filter(action=>action.type==="river-feature");
assert.equal(riverGuide.place,"yellowRiver");
assert.equal(westBank.place,"hexi");
const [riverWest,riverSouth,riverEast,riverNorth]=westBank.bounds;
const riverPath=scope.window.GEO_BASE.rivers.find(({name,path})=>name===westBank.river&&
  path.some(([lon,lat])=>lon>=riverWest&&lon<=riverEast&&lat>=riverSouth&&lat<=riverNorth)).path;
const [bankX,bankY]=shangOpening.scene.places.hexi.coords;
const bankSegment=riverPath.findIndex(([lon,lat],i)=>lon>=riverWest&&lon<=riverEast&&lat>=bankY&&riverPath[i+1]?.[1]<bankY);
assert(bankSegment>=0);
const [[startX,startY],[endX,endY]]=riverPath.slice(bankSegment,bankSegment+2);
const riverX=startX+(endX-startX)*(bankY-startY)/(endY-startY);
assert(bankX<riverX&&bankX>riverX-westBank.westBank,"河西标点须落在黄河西岸示意带内");
assert(shangBranch[4].shot.actions.some(action=>action.type==="river-feature"&&action.place==="hexi"));
assert(shangBranch[2].shot.actions.some(action=>action.type==="local-passage"&&action.place==="yueyang"));
for(const [frames,timing] of [[shangMain,audio],[shangBranch,episodeAudio]]) {
  let previous;
  for(const frame of frames) {
    const shot=frame.shot;
    const row=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.equal(shot.map,"jin-after");
    assert(shot.physical_map&&shot.contextMap.replaceTerritories,"商鞅各幕须隐藏有误的旧年图疆界");
    assert.strictEqual(shot.contextMap,shangBranch[0].shot.contextMap);
    assert.deepEqual(row.cues.map(({text,kind})=>({text,kind})),shot.spoken);
    if(previous) {
      assert.strictEqual(previous.track,row.track);
      assert.equal(previous.start+previous.length,row.start);
    }
    for(const action of shot.actions) {
      const cue=row.cues.find(item=>item.text.includes(action.cue));
      assert(cue,action.cue);
      assert(cueStart(action,row.cues)<cue.end,action.cue);
      if(action.type==="route")assert(cueStart(action,row.cues)+action.travelMs<=row.length,action.cue);
    }
    if(shot===shangOpening){
      const cuts=contextSequence.map(action=>cueStart(action,row.cues));
      assert(cuts.every((at,i)=>i===0||at>cuts[i-1]),"晋国图与三国色块按旁白依次推进");
    }
    previous=row;
  }
}
const bigan=spine.groups[0];
assert.equal(bigan.id,biganId);
const biganBranch=storyBranch(library,spine,biganId).frames;
const biganFeature=spine.units[bigan.entry.index+1];
assert.equal(biganBranch[0].shot,bigan.entry.frames[0].shot);
assert.deepEqual(biganFeature.frames.map(frame=>frame.shot),biganBranch.slice(1).map(frame=>frame.shot));
assert.equal(spine.units[bigan.handoff.index+1].group.story,"emotion-hero-wu-zixu");
assert.equal(bigan.handoff.frames[0].shot.next_map,"zhou");
assert.deepEqual(biganBranch[0].shot.lensPlaces,["yin","fenghao"]);
const preview=biganBranch[0].shot.audioPreview;
const previewHash=createHash("sha256").update(readFileSync(new URL(preview,site))).digest("hex").slice(0,12);
assert(preview.endsWith("-"+previewHash+".mp3"));
assert.equal(biganBranch[2].shot.spoken.find(line=>line.kind==="quote").text,catalog[biganId].quote.text);
assert.equal(biganBranch[3].shot.next_map,"zhou-west");
assert.deepEqual(biganBranch[4].shot.lensPlaces,["yin","weihui"]);
for(const frame of biganBranch){
  const record=episodeAudio.shots.get(voiceKey(biganId,frame.order));
  assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),frame.shot.spoken);
}
for(const frame of [bigan.entry.frames[0],...biganFeature.frames,bigan.handoff.frames[0]]){
  const record=audio.shots.get(voiceKey(frame.unit.key,frame.order));
  const {stageBeats,actions}=frame.shot;
  assert(stageBeats.length&&stageBeats.every(item=>item.title&&actions.some(action=>action.beat===item.beat)));
  assert.equal(new Set(stageBeats.map(item=>item.beat)).size,stageBeats.length);
  let previous=0;
  for(const action of frame.shot.actions.filter(action=>action.type==="focus")){
    if(action.cue)assert(record.cues.some(line=>line.text.includes(action.cue)),action.cue);
    const start=cueStart(action,record.cues);
    assert(start>=previous && start<record.length,action.beat);
    previous=start;
  }
  if(frame.shot.cutCue)assert(record.cues.some(item=>item.text.includes(frame.shot.cutCue)),frame.shot.cutCue);
}
const disruption=episodeAudio.shots.get(voiceKey(hexi.story,2));
const [departure,loss,breakup]=[
  yizhou[2].actions.find(action=>action.traveler==="garrison"),
  {cue:yizhou[2].cutCue,cueOffset:yizhou[2].cutOffset},
  yizhou[2].actions.find(action=>action.type==="break"),
].map(action=>cueStart(action,disruption.cues));
assert(departure>disruption.cues[0].start&&departure<loss&&loss<breakup&&breakup<disruption.length);
const {chapter:changeChapter,years:changeYears}=yizhou[2].controlChange;
assert(scope.window.TERRITORY_EARLY_CHANGES[changeChapter][changeYears].some(area=>area.rings.length));
const city=yizhou[4].actions.find(action=>action.type==="stronghold");
assert.equal(city.place,"yizhou");
const siegeAudio=episodeAudio.shots.get(voiceKey(hexi.story,4));
const siegeBeats=[city.siege,city.hold,city.exhausted].map(action=>cueStart(action,siegeAudio.cues));
assert(siegeBeats.every((beat,i)=>beat<siegeAudio.length&&(!i||beat>siegeBeats[i-1])));
assert(yizhou[5].spoken.some(cue=>cue.kind==="quote"&&cue.text===catalog[hexi.story].quote.text));
assert(yizhou.at(-1).memory.includes("姓名"));
const [wide]=hexi.entry.frames;
const feature=spine.units[hexi.entry.index+1];
assert.deepEqual(feature.frames.map(frame=>frame.shot),yizhou);
assert.equal(feature.frames[0].shot.physical_map,true);
assert.deepEqual(yizhou[0].lensPlaces,["yizhou"]);
assert.deepEqual(yizhou[0].actions.map(action=>[action.beat,action.place]),
  [["frontier-town","yizhou"],["appointment","yizhou"],["modern-hami","yizhou"]]);
assert.equal(yizhou[3].actions.find(action=>action.tone==="attempt").paths.length,3);
assert.deepEqual(yizhou[5].actions.filter(action=>action.type==="focus").map(action=>action.beat),
  ["dispatch-out","dispatch-arrived","death-reported","posthumous-title"]);
assert.deepEqual(hexi.handoff.frames.map(frame=>frame.shot.orientation.when),
  ["781—790年 · 两镇的去留","约七十年后 · 848年","849年 · 唐宣宗大中三年","851年 · 唐宣宗大中五年",
    "咸通年间及其后","904—907年 · 唐末","907—959年 · 五代"]);
const northId="garrison-tang-anxi-beiting";
assert(yizhou[5].relatedStories.some(entry=>entry.id===northId));
const north=storyBranch(library,spine,northId).frames;
assert.deepEqual(north.map(({shot})=>shot.orientation.when),["肃宗末年至781年","784年 · 兴元元年","790—791年"]);
assert(north[2].shot.actions.some(action=>action.beat==="guo-unknown" && action.place==="anxi"));
assert(hexi.handoff.frames.some(frame=>frame.shot.handoffId===north[2].shot.continueAt));
for(const frame of spine.frames){
  for(const entry of frame.shot.relatedStories || [])assert(spine.forStory.has(entry.id),entry.id);
  for(const {name,role,summary,storyId} of frame.shot.people || []){
    assert(name && role && summary,name || frame.unit.key);
    if(storyId)assert(spine.forStory.has(storyId),storyId);
  }
}
const peopleUnits=new Map(spine.units.map(unit=>[unit.key,unit]));
const featuredPeople=new Set();
for(const [key,placements] of Object.entries(peoplePlacements)){
  for(const [order,placement] of Object.entries(placements)){
    const frame=peopleUnits.get(key)?.frames[Number(order)-1];
    assert(frame?.shot.people?.length,key+"/"+order);
    assert.equal(frame.shot.peopleNarration,placement.narration,key);
    assert(placement.sources.every(([title,url])=>title&&new URL(url).protocol==="https:"),key);
    const recorded=audio.shots.get(voiceKey(key,frame.order));
    for(const action of placement.actions){
      const place=frame.shot.scene.places[action.place];
      const line=recorded.cues.find(cue=>cue.kind==="context"&&cue.text.includes(action.cue));
      assert(place?.coords.every(Number.isFinite)&&!place.off_map,action.beat);
      assert(line&&cueStart(action,recorded.cues)===line.start,action.beat);
    }
    featuredPeople.add(frame.unit.group.id);
  }
}
console.log("人物补述校验通过："+featuredPeople.size+" 个主题，旁白、地图地点和出处逐一对应。");
for(const [storyId,originalOrder,name] of [["emotion-exp-geng-gong",2,"范羌"],["city-suiyang",2,"南霁云"],[hexi.story,2,"郭昕"]]){
  const frame=spine.frames.find(frame=>frame.unit.kind==="feature" && frame.unit.key===storyId && frame.shot.originalOrder===originalOrder);
  assert(frame?.shot.people?.some(person=>person.name===name),name);
}
assert.equal(spine.units[hexi.handoff.index+1].group.id,"emotion-middle-luoyang-return");
for(const frame of [...feature.frames,...hexi.handoff.frames]){
  const {shot}=frame;
  const record=audio.shots.get(voiceKey(frame.unit.key,frame.order));
  const actions=shot.actions.flatMap(action=>[
    action,...(action.type==="stronghold"?[action.siege,action.hold,action.exhausted,action.ending]:[]),
  ]);
  for(const action of actions){
    if(!action.cue) continue;
    const line=record.cues.find(item=>item.text.includes(action.cue));
    assert(line,action.cue);
    assert(cueStart(action,record.cues)<line.end,action.cue);
    assert(action.fallback<record.length,action.cue);
  }
}
const close=feature.frames[3];
for(const [width,height] of [[390,425],[1120,850]]){
  const panorama=stageView({shot:wide.shot,scene:wide.shot.scene,kind:"guide"},width,height);
  const region=stageView({shot:close.shot,scene:close.shot.scene,story:close.unit.story,kind:"scene"},width,height);
  assert(panorama.bounds[2]-panorama.bounds[0]>region.bounds[2]-region.bounds[0]);
  assert.deepEqual(orientShot({shot:close.shot,scene:close.shot.scene,story:close.unit.story,order:3}),
    {when:"与长安隔绝期间",area:"伊州 · 北庭 · 安西"});
}
const eras=spine.chapters.filter(item=>item.eras);
assert.deepEqual(Object.keys(openings),eras.map(chapter=>chapter.id));
assert(eras.every(chapter=>openings[chapter.id].preview?.trim()),"九个时代都需要速览");
const guide=["# 华夏意难平 · 地图主线讲述稿","","**序章**","",spine.frames[0].shot.narration,"",
  "主导览按时代讲 "+spine.groups.length+" 篇代表故事。全部 "+spine.forStory.size+" 篇都能从地图地点或故事目录打开。","",
  "### 沿时间线读九个时代","",
  ...eras.map(chapter=>"- **"+chapter.title+"**（"+chapter.years+"）"+openings[chapter.id].preview),""];
const peopleLines=(shot,indent="")=>(shot.people || []).map(({name,role,summary})=>indent+"- **"+name+"**（"+role+"）"+summary);
const sourceLines=(shot,indent="")=>(shot.sources || []).map(([title,url])=>indent+"  ["+title+"]("+url+")");
const peopleSources=(shot,indent="")=>shot.peopleNarration?sourceLines(shot,indent):[];
const recordedText=frame=>spineLines(frame).map(({kind,text})=>kind==="quote"?"「"+text+"」":text).join("");
for(const chapter of spine.chapters.filter(item=>item.eras)){
  const opener=spine.units.find(unit=>unit.key===chapter.id).opening;
  guide.push("## "+chapter.title+"｜"+opener.title,"",opener.line,"");
  for(const group of spine.groups.filter(item=>item.chapter.id===chapter.id)){
    const feature=spine.units[group.entry.index+1];
    const directed=[biganId,wuZixuId,shangYangId].includes(group.story);
    const entry=group.entry.frames[0];
    const followup=directed
      ? ["**转入下一篇**　"+recordedText(group.handoff.frames[0]),...sourceLines(group.handoff.frames[0].shot)]
      : group.handoff.frames.length>1
      ? group.handoff.frames.flatMap(({shot})=>["- "+shot.orientation.when+" · "+shot.narration,...peopleLines(shot,"  ")])
      : ["**结果**　"+group.narrative.outcome,
        ...group.handoff.frames.flatMap(({shot})=>shot.peopleNarration?["",shot.peopleNarration.text,...peopleSources(shot)]:[]),
        "","**后续**　"+feature.story.episode.memory,"",group.link,...peopleLines(group.handoff.frames[0].shot)];
    guide.push("### "+group.number+" · "+group.theme.title+"｜"+group.title,"",
      "**底图**　"+group.maps.map(id=>cues.get(id).label).join(" → "),"",
      "**时间和地点**　"+group.context.when+" · "+group.context.area,"",
       "**这一站的问题**　"+group.narrative.question,"",entry.shot.narration,...peopleLines(entry.shot),...(directed?sourceLines(entry.shot):[]),"",
      "**代表故事**　"+feature.story.shortName,"",
      ...feature.frames.flatMap((frame,i)=>{
        const {shot}=frame;
        if(directed)return [(i+1)+". **"+shot.heading+"** "+recordedText(frame),...peopleLines(shot,"   "),...sourceLines(shot,"   ")];
        const line=shot.peopleNarration?spineLines(frame).filter(cue=>cue.kind!=="quote").map(cue=>cue.text).join("")
          :shot.narration+(shot.people || []).map(person=>person.spokenIntro || "").join("");
        return [(i+1)+". "+(shot.noteText?shot.noteText+" ":"")+line,...peopleLines(shot,"   "),...peopleSources(shot,"   ")];
      }),"",
      ...followup,"","**故事支线**　"+group.stories.length+" 篇","",
      ...group.stories.map(story=>"- "+yearText(story)+" · "+story.event_place.name+"｜["+story.shortName+
        "](../../../docs/003-huaxia-yinanping/yinanping/index.html#emotion-story-"+story.story_id+")"),"");
  }
  guide.push("**转入下一段**　"+opener.end,"");
}
guide.push("## 尾声｜循迹至今","",spine.frames.at(-1).shot.narration,"");
const manuscript=guide.join("\n");
const target=new URL("guide-script.md",import.meta.url);
if(process.argv.includes("--write-guide"))writeFileSync(target,manuscript);
else assert(readFileSync(target,"utf8").replace(/\r\n/gu,"\n")===manuscript,"讲述稿需要刷新");
console.log("地图主线校验通过：9 个时代、"+spine.groups.length+" 个主题、"+spine.frames.length+" 个讲述画面、252 条故事支线。");
