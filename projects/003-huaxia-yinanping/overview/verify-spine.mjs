import {chronologyPreview} from "../../../docs/003-huaxia-yinanping/yinanping/overview/chronology-preview.mjs";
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
import {liMuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/li-mu-episode.mjs";
import {changshanId,suiyangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/anshi-cities-episode.mjs";
import {xuanzangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/xuanzang-episode.mjs";
import {luoyangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/luoyang-episode.mjs";
import {liYuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/li-yu-episode.mjs";
import {yangYeId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yang-ye-episode.mjs";
import {chanzhouId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/chanzhou-episode.mjs";
import {fanEstateId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/fan-estate-episode.mjs";
import {zhengXiaId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zheng-xia-episode.mjs";
import {zongZeId,zongZeTitle} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zong-ze-episode.mjs";
import {yueWithdrawalId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yue-fei-withdrawal-episode.mjs";
import {diaoyuId,diaoyuTitle} from "../../../docs/003-huaxia-yinanping/yinanping/overview/diaoyucheng-episode.mjs";
import {yashanId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yashan-episode.mjs";
import {wenTianxiangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/wen-tianxiang-episode.mjs";
import {huangDaopoId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/huang-daopo-episode.mjs";
import {fangXiaoruId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/fang-xiaoru-episode.mjs";
import {yuQianId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yu-qian-episode.mjs";
import {panJixunId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/pan-jixun-episode.mjs";
import {suzhouFiveId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/suzhou-five-episode.mjs";
import {xuJingwenId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/xu-jingwen-episode.mjs";
import {jiangyinId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/jiangyin-episode.mjs";
import {daiMingshiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/dai-mingshi-episode.mjs";
import {guanChenId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/guan-chen-episode.mjs";
import {linJueminId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/lin-juemin-episode.mjs";
import {songJiaorenId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/song-jiaoren-episode.mjs";
import {palaceRelicsId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/palace-relics-episode.mjs";
import {liandaId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/lianda-episode.mjs";
import {lisbonMaruId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/lisbon-maru-episode.mjs";
import {dachenId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/dachen-episode.mjs";
import {dengJiaxianId,dengJiaxianEpisode} from "../../../docs/003-huaxia-yinanping/yinanping/overview/deng-jiaxian-episode.mjs";
import {veteransReturnId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/veterans-return-episode.mjs";
import {zhangGuimeiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zhang-guimei-episode.mjs";
import {yingxiuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yingxiu-episode.mjs";
import {huangDanianId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/huang-danian-episode.mjs";
import {jingkangId,jingkangTitle} from "../../../docs/003-huaxia-yinanping/yinanping/overview/jingkang-episode.mjs";
import {liuYuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/liu-yu-episode.mjs";
import {zuTiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zu-ti-episode.mjs";
import {yuGunId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yu-gun-episode.mjs";
import {liuKunId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/liu-kun-episode.mjs";
import {feishuiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/feishui-episode.mjs";
import {oldPengze,taoId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/tao-yuanming-episode.mjs";
import {tanId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/tan-daoji-episode.mjs";
import {mulanId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/mulan-episode.mjs";
import {jiangWeiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/jiang-wei-episode.mjs";
import {shuSuccessorsId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/shu-successors-episode.mjs";
import {jiKangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/ji-kang-episode.mjs";
import {gengGongId,fanQiangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/geng-gong-episode.mjs";
import {suWuLiLingId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/su-wu-li-ling-episode.mjs";
import {qinLetterId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/qin-letter-episode.mjs";
import {peoplePlacements} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-people.mjs";
import {references,overviewReferences,storyReferences} from "../../../docs/003-huaxia-yinanping/yinanping/overview/literary-references.mjs";
import {materials,materialFor} from "../../../docs/003-huaxia-yinanping/yinanping/overview/tour-materials.mjs";

const actionPlaceExists=(shot,action,id)=>Boolean(shot.scene?.places[id]?.coords?.every(Number.isFinite) ||
  action.type==="orientation"&&shot.contextMap?.references.some(site=>site.place===id));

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
const episodeAudio=voiceTiming(json("overview/episode-voice/manifest.json"),"episode-voice");
const filenames=manifest.tracks.map(track=>track.file);
for (const item of materials) {
  const matches=({shot})=>materialFor(shot)?.beat===item.beat;
  const overviewFrame=spine.frames.find(matches);
  const frame=overviewFrame ?? library.frames.find(matches);
  assert(frame,item.title);
  const timing=overviewFrame ? audio : episodeAudio;
  const spoken=timing.shots.get(voiceKey(frame.unit.key,frame.order)).cues;
  assert(spoken.some(line=>line.text.includes(materialFor(frame.shot).timing.cue)),item.title);
  assert(readFileSync(new URL(item.file,site)).subarray(8,12).equals(Buffer.from("WEBP")),item.file);
  assert(item.credit && new URL(item.source).protocol==="https:" && new URL(item.evidence).protocol==="https:",item.title);
}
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
{
  const id="emotion-modern-wang-wei";
  const previousId="emotion-exp-nan-rendong";
  const nextId="emotion-modern-sun-zhigang-2003";
  const {frames,story}=library.byStory.get(id);
  const [opening,incident,search,resolution,memorial,letters,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert.deepEqual(places.waters.coords,story.event_place.coords);
  assert.equal(places.waters.precision,"region");
  assert.equal(places.xincun.precision,"region");
  assert(incident.actions.some(action=>action.state==="accounts"));
  assert(incident.actions.some(action=>action.name==="赵宇"));
  assert(!incident.actions.some(action=>action.type==="route"),"事故画面只标海域");
  assert.deepEqual(search.actions.find(action=>action.type==="route").paths[0],["waters","xincun"]);
  assert(search.actions.some(action=>action.name==="黎亚喜" && action.place==="xincun"));
  assert(resolution.actions.some(action=>action.state==="days" && action.cue==="持续了十四天"));
  assert(memorial.actions.some(action=>action.state==="flowers" && action.place==="hangzhou"));
  assert.equal(letters.spoken.find(line=>line.kind==="quote").text,story.quote.text);

  const stage={window:{}};
  runInNewContext(load("tour-wang-wei-stage.js"),stage);
  const previous=library.byStory.get(previousId).frames.at(-1);
  let prior=episodeAudio.shots.get(voiceKey(previousId,previous.order));
  const seen=[];
  for(const {shot,order} of frames){
    const row=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(row.start,prior.start+prior.length);
    assert.deepEqual(row.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    prior=row;
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate && action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
      if(action.type==="wang-wei-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourWangWeiStage.cards));
}

{
  const id="emotion-modern-sun-zhigang-2003";
  const previousId="emotion-modern-wang-wei";
  const nextId="emotion-folk-zhang-guimei";
  const {frames}=library.byStory.get(id);
  const [opening,police,transfer,family,news,trial,law,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert.deepEqual(opening.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),
    [["hangzhou","guangzhou"],["wuhan","shenzhen"],["shenzhen","guangzhou"]]);
  assert(police.actions.some(action=>action.state==="error"&&action.place==="huangcun"));
  assert.equal(places.huangcun.precision,"region");
  assert.equal(places.jiangcun.precision,"region");
  assert.deepEqual(transfer.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[["huangcun","jiangcun"]]);
  assert.deepEqual(transfer.actions.filter(action=>action.state?.startsWith("chain-")).map(action=>action.state),
    ["chain-origin","chain-district","chain-city","chain-clinic"]);
  assert(family.actions.some(action=>action.state==="forensic"&&action.cue==="鉴定指向外伤所致的休克"));
  assert(news.actions.some(action=>action.state==="newspaper"&&action.cue==="报纸刊登了"));
  assert.deepEqual(trial.actions.filter(action=>action.state).map(action=>action.state),["finding","injury-trial","duty-trial","appeal"]);
  assert.deepEqual(law.actions.filter(action=>action.state).map(action=>action.state),["review","decree","change","support","departure"]);

  const stage={window:{}};
  runInNewContext(load("tour-sun-zhigang-stage.js"),stage);
  const previous=library.byStory.get(previousId).frames.at(-1);
  let prior=episodeAudio.shots.get(voiceKey(previousId,previous.order));
  const seen=new Set();
  for(const {shot,order} of frames){
    const row=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(row.start,prior.start+prior.length);
    assert.deepEqual(row.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    prior=row;
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
      if(action.type==="sun-zhigang-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.add(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual([...seen],Object.keys(stage.window.tourSunZhigangStage.cards));
  assert.equal(episodeAudio.shots.get(voiceKey(nextId,0)).start,prior.start+prior.length);
}

{
  const id="emotion-exp-jia-yi";
  const previousId="emotion-v4-han-xin";
  const nextId="emotion-early-tiying-petition";
  const {frames,story}=library.byStory.get(id);
  const [opening,departure,xiang,returning,meeting,outcome,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.byStory.get(previousId).frames.at(-1).shot.listenNext,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert.deepEqual(departure.actions.find(action=>action.type==="route").paths[0],["changan","linxiang"]);
  assert.deepEqual(returning.actions.find(action=>action.type==="route").paths[0],["linxiang","changan"]);
  assert.equal(places.xiang.precision,"region");
  assert.match(places.xiang.description,/只指湘江/);
  assert.equal(places.weiyang.precision,"region");
  assert(xiang.actions.some(action=>action.state==="xiang"&&action.place==="xiang"));
  assert(meeting.actions.some(action=>action.state==="seats"&&action.cue==="文帝把自己的坐席往前挪"));
  assert(meeting.actions.some(action=>action.state==="poem"&&action.cue==="唐代李商隐后来写"));
  assert.equal(outcome.spoken.find(line=>line.kind==="quote").text,story.quote.text);

  const stage={window:{}};
  runInNewContext(load("tour-jia-yi-stage.js"),stage);
  const previous=library.byStory.get(previousId).frames.at(-1);
  let prior=episodeAudio.shots.get(voiceKey(previousId,previous.order));
  assert(prior.cues.some(cue=>cue.text.includes("先听洛阳来的贾谊")));
  const seen=[];
  for(const {shot,order} of frames){
    const row=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(row.start,prior.start+prior.length);
    assert.deepEqual(row.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    prior=row;
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
      if(action.type==="jia-yi-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourJiaYiStage.cards));
}

const preQin = spine.units.find(unit=>unit.key==="pre-qin").frames[0].shot;
assert.equal(preQin.showStoryMarkers,false);
assert.deepEqual(preQin.mapStages.map(stage=>stage.beat),["late-shang","eastern-zhou","warring"]);
const openingCues = audio.shots.get(voiceKey("pre-qin",0)).cues;
const coreZones = scope.window.TERRITORY_VISUALS["pre-qin-foundations"].zones;
let lastStage = 0;
for(const stage of preQin.mapStages){
  if(stage.cue){
    const spoken=openingCues.find(cue=>cue.text.includes(stage.cue));
    assert(spoken&&spoken.start>lastStage,stage.beat);
    lastStage=spoken.start;
  }
  assert(stage.links.every(label=>preQin.mapGuide.places.some(link=>link.label===label)),stage.beat);
  assert([...stage.highlight,...(stage.route||[])].every(place=>stage.places.includes(place)),stage.beat);
  for(const place of stage.places){
    assert(preQin.scene.places[place]?.coords,place);
    const reference=preQin.contextMap.references.find(item=>item.place===place);
    assert(reference,place);
    assert(reference.corePeriod===undefined ? preQin.contextMap.territories[place]?.length :
      coreZones[reference.corePeriod].some(zone=>zone.name.startsWith(reference.coreName+" ·")),place);
  }
}
const tradition = spine.units.find(unit=>unit.key==="pre-qin-traditions");
assert.equal(tradition.kind,"tradition");
assert.equal(spine.units[tradition.index+1].key,"pre-qin-end");
const traditionShot=tradition.frames[0].shot;
const traditionCues=audio.shots.get(voiceKey(tradition.key,0)).cues;
const traditionStops=library.ordered.filter(story=>story.chapter_id==="pre-qin"&&["legend","literature"].includes(story.evidence));
assert.deepEqual(traditionShot.traditionTopics.map(topic=>topic.id),traditionStops.map(story=>story.story_id));
let lastTraditionStart=-1;
for(const stage of traditionShot.mapStages){
  const story=traditionStops.find(story=>story.story_id===stage.id);
  assert.equal(traditionShot.scene.places[stage.focus.place],story.event_place,stage.title);
  const timed=traditionCues.find(cue=>cue.text===stage.cue);
  assert(timed&&timed.start>lastTraditionStart,stage.title);
  lastTraditionStart=timed.start;
}
assert.equal(spine.groups.length,35);
assert.equal(spine.ordered.length,252);
assert.equal(spine.forStory.size,254);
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
  if([biganId,wuZixuId,shangYangId,liMuId,qinLetterId,suWuLiLingId,gengGongId,jiKangId,zuTiId,liuYuId,xuanzangId,suiyangId,luoyangId,yangYeId,fanEstateId,yueWithdrawalId,yashanId,wenTianxiangId,yuQianId,panJixunId,suzhouFiveId,xuJingwenId,jiangyinId,daiMingshiId,guanChenId,linJueminId,songJiaorenId,palaceRelicsId,liandaId,lisbonMaruId,dachenId,dengJiaxianId,veteransReturnId,zhangGuimeiId,"emotion-fl-yuan-guangting"].includes(group.story))assert.equal(spineLines(map.frames[0])[0].kind,"context",group.id);
  else assert.equal(spineLines(map.frames[0])[0].text,group.narrative.question,group.id);
  assert.equal(spineLines(back.frames[0])[0].kind,[wuZixuId,shangYangId,suiyangId,yuQianId,panJixunId,suzhouFiveId,xuJingwenId,jiangyinId,daiMingshiId,linJueminId,songJiaorenId,palaceRelicsId,liandaId,lisbonMaruId,dachenId,dengJiaxianId,veteransReturnId,zhangGuimeiId].includes(group.story)?"memory":"resolution",group.id);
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
    assert(ids.every(id=>actionPlaceExists(frame.shot,action,id)),frame.unit.key);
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
assert(yizhou[1].lensPlaces.every(place=>yizhou[2].lensPlaces.includes(place)));
assert.equal(yizhou[2].next_map,"tang-retreat");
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
const liMuGroup=spine.forStory.get(liMuId);
const liMuBranch=storyBranch(library,spine,liMuId).frames;
const liMuMain=[...liMuGroup.entry.frames,...spine.units[liMuGroup.entry.index+1].frames,...liMuGroup.handoff.frames];
assert.equal(liMuBranch.length,6);
assert.deepEqual(liMuMain.map(frame=>frame.shot),liMuBranch.map(frame=>frame.shot));
assert.equal(spine.units[liMuGroup.handoff.index+1].key,"pre-qin-traditions");
assert.deepEqual(liMuBranch[1].shot.actions.filter(action=>action.type==="border-shelter").map(action=>action.state),
  ["watch","signal","shelter"]);
assert.deepEqual(liMuBranch[2].shot.actions.filter(action=>action.type==="border-shelter").map(action=>action.state),
  ["sortie","loss","reopen"]);
assert(liMuBranch[1].shot.people.some(person=>person.name==="边民"));
assert(liMuBranch[4].shot.people.some(person=>person.name==="司马尚"));
assert(liMuBranch.at(-1).shot.actions.some(action=>action.outline==="zhao"&&!action.places.includes("zhao")));
const liMuMap=liMuBranch[0].shot;
for(const {place,shape} of liMuMap.contextMap.references){
  assert(liMuMap.scene.places[place],place);
  assert(scope.window.TERRITORY_SHAPES[shape.year].some(item=>item.id===shape.id),shape.id);
}
for(const [frames,timing] of [[liMuMain,audio],[liMuBranch,episodeAudio]]) {
  for(const frame of frames){
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),frame.shot.spoken,frame.shot.heading);
    for(const action of frame.shot.actions){
      if(action.cue)assert(record.cues.some(cue=>cue.text.includes(action.cue)),action.cue);
      if(action.place)assert(frame.shot.scene.places[action.place],action.place);
      for(const path of action.paths||[])assert(path.every(place=>frame.shot.scene.places[place]),path);
      if(action.fallback)assert(action.fallback<record.length,action.cue);
    }
  }
}
const qinLetterGroup=spine.forStory.get(qinLetterId);
const qinLetterBranch=storyBranch(library,spine,qinLetterId).frames;
const qinLetterMain=[...qinLetterGroup.entry.frames,...spine.units[qinLetterGroup.entry.index+1].frames,...qinLetterGroup.handoff.frames];
assert.deepEqual(qinLetterMain.slice(0,-1).map(frame=>frame.shot),qinLetterBranch.slice(0,-1).map(frame=>frame.shot));
assert.equal(spine.units[qinLetterGroup.handoff.index+1].group.id,"civilian-han-ganfu");
const [qinOpening,letterSent,letterOptions,letterWaiting,letterFound,letterNext]=qinLetterBranch.map(frame=>frame.shot);
assert.equal(qinOpening.contextMap.references.length,2);
assert.equal(qinOpening.scene.places.anlu.name,"古安陆 · 今湖北云梦一带");
const sent=letterSent.actions.find(action=>action.type==="route");
assert.deepEqual(sent.paths,[["huaiyang","anlu"]]);
assert(sent.approximate&&sent.traveler==="tablet");
const originalLine=letterSent.spoken.find(line=>line.kind==="quote");
assert.equal(originalLine.text,"母毋恙也？");
assert(letterSent.actions.some(action=>action.cueKind==="quote"&&action.text.includes(originalLine.text)&&action.until));
assert.deepEqual(letterOptions.actions.filter(action=>action.type==="letter-plan").map(action=>action.state),["compare","cloth","money"]);
assert(!letterOptions.actions.some(action=>action.type==="route")&&!letterWaiting.actions.some(action=>action.type==="route"));
assert(letterWaiting.people.some(person=>person.name==="益"));
assert.equal(letterFound.map,"today");
assert.deepEqual([letterNext.map,letterNext.segment,letterNext.relatedStories[0].id],["qin",1,"tour-qin-liye"]);
assert.equal(qinLetterMain.at(-1).shot.next_map,"western-han-founded");
for(const [frames,timing] of [[qinLetterMain,audio],[qinLetterBranch,episodeAudio]]){
  for(const frame of frames){
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),frame.shot.spoken,frame.shot.heading);
    for(const action of frame.shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      if(action.place)assert(frame.shot.scene.places[action.place],action.place);
      if(action.fallback)assert(action.fallback<record.length,action.cue);
    }
  }
}

const shaqiuId="emotion-treachery-zhao-gao";
const shaqiu=storyBranch(library,spine,shaqiuId).frames;
const [empire,tourEnd,edict,shangjun,court,fall]=shaqiu.map(frame=>frame.shot);
assert.deepEqual([empire.map,empire.segment,empire.nextSegment],["qin",1,2]);
assert.deepEqual(tourEnd.actions.find(action=>action.traveler==="cart").paths,[["langya","shaqiu"]]);
assert.deepEqual(edict.actions.find(action=>action.traveler==="letter").paths,[["shaqiu","shangjun"]]);
assert.deepEqual(court.actions.find(action=>action.traveler==="cart").paths,[["shaqiu","jingxing","jiuyuan","xianyang"]]);
assert(shangjun.caption.includes("不精确落点")&&court.spoken.some(line=>line.text.includes("《赵正书》")));
assert.equal(fall.map,"qin");
assert.equal(fall.relatedStories[0].id,"tour-dazexiang");
const letterEnd=episodeAudio.shots.get(voiceKey(qinLetterId,qinLetterBranch.at(-1).order));
const shaqiuStart=episodeAudio.shots.get(voiceKey(shaqiuId,0));
const liyeId="tour-qin-liye";
const liye=storyBranch(library,spine,liyeId).frames;
const liyeStart=episodeAudio.shots.get(voiceKey(liyeId,0));
const liyeEnd=episodeAudio.shots.get(voiceKey(liyeId,liye.at(-1).order));
assert.equal(library.nextStory.get(qinLetterId).story_id,liyeId);
assert.equal(library.nextStory.get(liyeId).story_id,shaqiuId);
assert.equal(qinLetterBranch.at(-1).shot.relatedStories[0].id,liyeId);
assert.equal(liye.at(-1).shot.relatedStories[0].id,shaqiuId);
assert.equal(spine.forStory.get(liyeId),qinLetterGroup);
assert(letterEnd.track===liyeStart.track&&letterEnd.start+letterEnd.length===liyeStart.start);
assert(liyeEnd.track===shaqiuStart.track&&liyeEnd.start+liyeEnd.length===shaqiuStart.start);
const liyeActions=liye.flatMap(({shot})=>shot.actions);
const documents=liyeActions.filter(action=>action.type==="evidence").map(action=>action.label);
for(const id of ["8-1151","K27","9-2350","9-14","9-762"]){
  assert(documents.some(label=>label.startsWith(id)),id);
}
assert(liyeActions.some(action=>action.type==="person-chain"&&action.rows.some(row=>row.name==="县廷")));
for(const frame of liye){
  const {shot}=frame;
  assert.equal(shot.map,"qin");
  assert.equal(shot.scene.places.qianling.precision,"site");
  assert.equal(shot.scene.places.dongting.precision,"region");
  const record=episodeAudio.shots.get(voiceKey(liyeId,frame.order));
  assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    assert(record.cues.some(line=>line.text.includes(action.cue)),action.cue);
  }
}
for(const frame of shaqiu){
  const {shot}=frame;
  const record=episodeAudio.shots.get(voiceKey(shaqiuId,frame.order));
  assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const cue of [...shot.actions.map(action=>action.cue),shot.cutCue].filter(Boolean)){
    assert(record.cues.some(line=>line.text.includes(cue)),cue);
  }
}

const chuHanId="chu-han-struggle";
const chuHan=storyBranch(library,spine,chuHanId).frames;
const [qinEnd,banquet,fiefs,returnToGuanzhong,pengcheng,stalemate,gaixia,hanFounded]=chuHan.map(frame=>frame.shot);
const paths=shot=>shot.actions.flatMap(action=>action.paths || []);
assert(paths(qinEnd).some(path=>path.includes("wuguan")&&path.at(-1)==="bashang"));
assert.deepEqual(paths(banquet),[["bashang","hongmen"],["hongmen","bashang"]]);
assert.deepEqual(fiefs.actions.filter(action=>action.type==="territory-context").at(-1).places,
  ["western-chu","han-fief","three-qin"]);
assert(fiefs.contextMap.references.every(site=>site.approximate&&site.span.every(value=>value>0)));
assert.deepEqual(paths(returnToGuanzhong),[["nanzheng","chencang"],["chencang","xianyang"]]);
assert(paths(pengcheng).some(path=>path[0]==="qi"&&path.at(-1)==="pengcheng"));
assert.equal(stalemate.map,"chu-han-rivalry");
assert(gaixia.actions.some(action=>action.rings?.includes("gaixia")));
assert.equal(gaixia.relatedStories[0].id,"emotion-v4-xiang-yu-wujiang");
assert.equal(hanFounded.next_map,"western-han-founded");
const shaqiuEnd=episodeAudio.shots.get(voiceKey(shaqiuId,shaqiu.at(-1).order));
const chuHanStart=episodeAudio.shots.get(voiceKey(chuHanId,0));
const dazeId="tour-dazexiang";
const daze=storyBranch(library,spine,dazeId).frames;
const dazeStart=episodeAudio.shots.get(voiceKey(dazeId,0));
const dazeEnd=episodeAudio.shots.get(voiceKey(dazeId,daze.at(-1).order));
assert.equal(library.nextStory.get(shaqiuId).story_id,dazeId);
assert.equal(library.nextStory.get(dazeId).story_id,chuHanId);
assert.equal(daze.at(-1).shot.relatedStories[0].id,chuHanId);
assert(shaqiuEnd.track===dazeStart.track&&shaqiuEnd.start+shaqiuEnd.length===dazeStart.start);
assert(dazeEnd.track===chuHanStart.track&&dazeEnd.start+dazeEnd.length===chuHanStart.start);
const [dazeRain,dazeChoice,dazeWest,dazeSpread,dazeLoss]=daze.map(({shot})=>shot);
assert.deepEqual(dazeRain.actions.find(action=>action.type==="bearing").paths,[["daze","yuyang"]]);
assert(dazeChoice.spoken.some(({text})=>text.includes("目前还没有定论")));
assert.deepEqual(dazeWest.actions.filter(action=>action.type==="route").flatMap(action=>action.paths),[["daze","qi"],["qi","chen"]]);
assert.deepEqual(dazeSpread.actions.flatMap(action=>action.paths||[]),[["chen","handan"]],"沛、吴两地各自起兵");
assert(dazeLoss.actions.some(action=>action.paths?.some(path=>path.join("/") === "chen/ruyin/chengfu")));
for(const {shot,order} of daze){
  assert.equal(shot.map,"qin");
  const recording=episodeAudio.shots.get(voiceKey(dazeId,order));
  assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken);
  for(const action of shot.actions){
    for(const phrase of [action.cue,action.until].filter(Boolean)){
      assert(recording.cues.some(({text})=>text.includes(phrase)),phrase);
    }
    for(const site of [action.place,...(action.places||[]),...(action.paths||[]).flat()].filter(Boolean)){
      assert(shot.scene.places[site],site);
    }
  }
}
for(const {shot,order} of chuHan){
  const recorded=episodeAudio.shots.get(voiceKey(chuHanId,order));
  assert.deepEqual(recorded.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    for(const phrase of [action.cue,action.until].filter(Boolean)){
      assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
    }
    for(const id of [...(action.paths || []).flat(),...(action.rings || []),action.place].filter(Boolean)){
      assert(shot.scene.places[id],id);
    }
  }
  if(shot.cutCue)assert(recorded.cues.some(line=>line.text.includes(shot.cutCue)),shot.cutCue);
}

const wujiangId="emotion-v4-xiang-yu-wujiang";
const wujiangFrames=storyBranch(library,spine,wujiangId).frames;
{
  const [siege,flight,eastCity,boat,dispute,memory]=wujiangFrames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(chuHanId).story_id,wujiangId);
  assert.equal(hanFounded.relatedStories[0].id,wujiangId);
  const last=episodeAudio.shots.get(voiceKey(chuHanId,chuHan.at(-1).order));
  const first=episodeAudio.shots.get(voiceKey(wujiangId,0));
  assert(last.track===first.track&&last.start+last.length===first.start);
  assert(siege.actions.some(action=>action.rings?.includes("gaixia")));
  assert.deepEqual(flight.actions.flatMap(action=>action.paths||[]),[["gaixia","huai"],["huai","yinling"]]);
  assert.deepEqual(eastCity.actions.flatMap(action=>action.paths||[]),[["yinling","eastCity"]]);
  assert(boat.actions.some(action=>action.type==="actor"&&action.symbol==="boat"));
  assert(boat.actions.some(action=>action.type==="river-feature"&&action.river==="Yangtze"));
  assert(boat.spoken.some(line=>line.kind==="quote"&&line.text===library.byStory.get(wujiangId).story.quote.text));
  assert(dispute.actions.some(action=>action.type==="bearing"&&!action.traveler&&action.approximate));
  assert(memory.map==="today"&&memory.actions.some(action=>action.title?.includes("后世演绎")));
  for(const {shot,order} of wujiangFrames){
    const recording=episodeAudio.shots.get(voiceKey(wujiangId,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(({text})=>text.includes(phrase)),phrase);
      }
      for(const place of [action.place,...(action.places||[]),...(action.paths||[]).flat()].filter(Boolean)){
        assert(shot.scene.places[place],place);
      }
    }
  }
}

{
  const id="emotion-folk-tian-heng";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,qiLoss,island,summons,travels,news,remembrance]=frames.map(({shot})=>shot);
  assert.equal(opening.map,"western-han-founded");
  assert.equal(qiLoss.map,"chu-han-rivalry");
  assert.equal(island.map,"today");
  assert.deepEqual(island.actions.filter(action=>action.symbol==="region").flatMap(action=>action.places),
    ["jimo","yuzhou"]);
  assert(island.caption.includes("岛址未定")&&paths(island).length===0);
  assert.deepEqual(paths(summons),[["luoyang","coast"],["luoyang","coast"]]);
  assert.deepEqual(paths(travels),[["coast","shixiang"]]);
  assert.deepEqual(paths(news),[["luoyang","coast"]]);
  assert(frames.flatMap(({shot})=>paths(shot).flat()).every(id=>id!=="jimo"&&id!=="yuzhou"));
  assert(remembrance.spoken.some(line=>line.kind==="quote"&&line.text===library.byStory.get(id).story.quote.text));
  assert.equal(remembrance.relatedStories[0].id,"emotion-v4-han-xin");
  const end=episodeAudio.shots.get(voiceKey(wujiangId,wujiangFrames.at(-1).order));
  const start=episodeAudio.shots.get(voiceKey(id,0));
  assert(end.track===start.track&&end.start+end.length===start.start);
  for(const {shot,order} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      for(const place of [...(action.paths || []).flat(),...(action.places || []),action.place].filter(Boolean)){
        assert(shot.scene.places[place],place);
      }
    }
  }
}

{
  const id="emotion-v4-han-xin", prior="emotion-folk-tian-heng";
  const frames=storyBranch(library,spine,id).frames;
  const [kingdoms,zhao,qi,rank,dai,palace,records]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(prior).story_id,id);
  const end=episodeAudio.shots.get(voiceKey(prior,storyBranch(library,spine,prior).frames.at(-1).order));
  const start=episodeAudio.shots.get(voiceKey(id,0));
  assert(end.track===start.track&&end.start+end.length===start.start);
  assert.deepEqual(kingdoms.contextMap.references.map(({place})=>place).sort(),
    ["court","yan","zhao","liang","han","huainan","changsha","chu"].sort());
  assert(kingdoms.contextMap.references.every(region=>region.approximate));
  assert(kingdoms.spoken.some(line=>line.text.includes("两个人")));
  assert.deepEqual(paths(zhao),[["taihang","jingxing"]]);
  assert.deepEqual(paths(qi),[["zhao","lixia","linzi"],["linzi","weiRiver"]]);
  assert.deepEqual(paths(rank),[["xiapi","chen"],["chen","luoyang"]]);
  assert.deepEqual(paths(dai),[["changan","handan"]]);
  assert.equal(palace.lensPlaces[0],"palace");
  assert(palace.caption.includes("遗址区域")&&paths(palace).length===0);
  assert(records.spoken.some(({text})=>text.includes("没有案卷可复核")));
  for(const {shot,order} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      const referenced=[...(action.paths || []).flat(),...(action.places || []),action.place].filter(Boolean);
      const regions=new Set(shot.contextMap?.references.map(region=>region.place));
      for(const place of referenced){
        assert(action.type==="territory-context" ? regions.has(place) : shot.scene.places[place],place);
      }
    }
  }
}

const suWuGroup=spine.forStory.get(suWuLiLingId);
const suWuBranch=storyBranch(library,spine,suWuLiLingId).frames;
const suWuMain=[...suWuGroup.entry.frames,...spine.units[suWuGroup.entry.index+1].frames,...suWuGroup.handoff.frames];
assert.equal(suWuGroup.id,"civilian-han-ganfu");
assert.deepEqual(suWuMain.slice(0,-1).map(frame=>frame.shot),suWuBranch.slice(0,-1).map(frame=>frame.shot));
assert.equal(spine.units[suWuGroup.handoff.index+1].group.id,"emotion-early-li-shan-care");
const [hanFrontier,suWuSent,liLingSent,meeting,changHui,returnPaths,hanNext]=suWuBranch.map(frame=>frame.shot);
assert.deepEqual(hanFrontier.contextMap.references.map(site=>site.shape),
  [{id:"Han Dynasty",year:-110},{id:"Xiongnu",year:-110}]);
assert.deepEqual(hanFrontier.actions.find(action=>action.beat==="hexi").paths,[["wuwei","zhangye","jiuquan","dunhuang"]]);
assert.deepEqual(suWuSent.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),
  [["changan","court"],["court","northSea"]]);
assert(suWuSent.actions.some(action=>action.symbol==="region"&&action.places.includes("northSea")));
assert.deepEqual(liLingSent.actions.filter(action=>action.paths).map(action=>action.paths[0]),
  [["juyan","junji"],["junji","withdrawal"],["withdrawal","hanSide"]]);
assert(liLingSent.actions.some(action=>action.rings?.includes("junji")));
assert(meeting.actions.some(action=>action.beat==="answer"&&action.detail.includes("李绪")));
assert(changHui.people.some(person=>person.name==="常惠")&&!changHui.actions.some(action=>action.type==="route"));
assert.deepEqual(returnPaths.actions.filter(action=>action.paths).map(action=>action.paths[0]),
  [["court","changan"],["changan","court"]]);
assert(returnPaths.actions.some(action=>action.beat==="stayed"&&action.title.includes("前74年")));
assert.equal(suWuMain.at(-1).shot.nextTheme.id,"emotion-early-li-shan-care");
assert.equal(hanNext.relatedStories[0].id,"sima-qian-shiji");
assert(hanNext.spoken.at(-1).text.includes("史官司马迁"));
for(const [frames,timing] of [[suWuMain,audio],[suWuBranch,episodeAudio]]){
  for(const frame of frames){
    const {actions,stageBeats,spoken,scene,heading}=frame.shot;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),spoken,heading);
    assert(stageBeats.every(({beat})=>actions.some(action=>action.beat===beat)),heading);
    for(const action of actions){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      const locations=[action.place,...action.places||[],...action.paths?.flat()||[],...action.rings||[]].filter(Boolean);
      assert(locations.every(place=>scene.places[place]),heading);
      assert(!action.paths||action.approximate,heading);
      assert(cueStart(action,record.cues)<record.length,heading);
    }
  }
}

const gengGroup=spine.forStory.get(gengGongId);
const gengBranch=storyBranch(library,spine,gengGongId).frames;
const gengMain=[...gengGroup.entry.frames,...spine.units[gengGroup.entry.index+1].frames,...gengGroup.handoff.frames];
assert.equal(gengGroup.id,"emotion-early-li-shan-care");
assert.deepEqual(gengMain.map(frame=>frame.shot),gengBranch.map(frame=>frame.shot));
const [hanPosts,withdraw,water,supplies,relief,snow,home,recorded]=gengBranch.map(frame=>frame.shot);
assert.deepEqual(hanPosts.contextMap.references.map(site=>site.shape),[{id:"Han Dynasty",year:37}]);
assert(hanPosts.actions.some(action=>action.places?.includes("north")&&action.symbol==="region"));
assert.deepEqual(withdraw.actions.find(action=>action.type==="route"&&action.paths).paths,[["jinpu","shule"]]);
assert.deepEqual(Object.keys(water.actions.find(action=>action.type==="stronghold").states),["waterCut","digging","waterFound"]);
assert(supplies.people.some(person=>person.name==="车师后王夫人"));
assert.deepEqual(relief.actions.find(action=>action.type==="route").paths,
  [["zhangye","jiuquan","dunhuang","liuzhong"],["shanshan","liuzhong"]]);
assert.deepEqual(snow.actions.find(action=>action.type==="route").paths,[["liuzhong","range","shule"]]);
assert(snow.actions.some(action=>action.states?.relief));
assert.equal(snow.spoken.find(line=>line.kind==="quote").text,catalog[fanQiangId].quote.text);
assert.equal(snow.actions.find(action=>action.type==="float").text,"「"+catalog[fanQiangId].quote.text+"」");
assert.deepEqual(home.actions.filter(action=>action.type==="tally").map(({place,count,total})=>[place,count,total]),
  [["shule",26,26],["yumen",13,26]]);
assert.deepEqual(home.actions.find(action=>action.type==="route").paths,[["shule","yumen"]]);
assert(home.people.some(person=>person.name==="郑众")&&recorded.spoken.some(line=>line.text.includes("石修")));
for(const [frames,timing] of [[gengMain,audio],[gengBranch,episodeAudio]]){
  for(const frame of frames){
    const {actions,stageBeats,spoken,scene,heading}=frame.shot;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),spoken,heading);
    const beats=actions.flatMap(action=>[action,...Object.values(action.states || {})]);
    assert(stageBeats.every(({beat})=>beats.some(action=>action.beat===beat)),heading);
    for(const action of beats){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      const locations=[action.place,...action.places||[],...action.paths?.flat()||[],...action.rings||[]].filter(Boolean);
      assert(locations.every(place=>scene.places[place]),heading);
      assert(!action.paths||action.approximate,heading);
      assert(cueStart(action,record.cues)<record.length,heading);
    }
  }
}

const jiGroup=spine.forStory.get(jiKangId);
const jiBranch=storyBranch(library,spine,jiKangId).frames;
const jiMain=[...jiGroup.entry.frames,...spine.units[jiGroup.entry.index+1].frames,...jiGroup.handoff.frames];
assert.equal(jiGroup.id,"guard-early-jiangling");
assert.deepEqual(jiMain.slice(0,-1).map(frame=>frame.shot),jiBranch.slice(0,-1).map(frame=>frame.shot));
assert.equal(jiMain.at(-1).shot.nextTheme.id,"emotion-ed-northern-forts");
assert.equal(spine.units[jiGroup.handoff.index+1].group.id,"emotion-ed-northern-forts");
const [jiangling,weiCourt,forge,luCase,hearing,market,oldHouse,jinHandoff]=jiBranch.map(frame=>frame.shot);
assert.deepEqual([jiangling.map,jiangling.segment,jiangling.next_map],["jingzhou-hanzhong",2,"three-kingdoms"]);
assert.deepEqual(jiangling.actions.find(action=>action.type==="route").paths,
  [["xunyang","middleRiver","upperRiver","jiangling"]]);
assert.deepEqual(weiCourt.contextMap.references.map(site=>site.shape),
  [{id:"Cao Wei",year:250},{id:"Shu Han",year:250},{id:"Eastern Wu",year:250}]);
assert(weiCourt.actions.some(action=>action.title==="魏帝曹奂 · 大将军司马昭"));
assert(forge.actions.some(action=>action.place==="shanyang"&&action.symbol==="hammer"));
assert(luCase.people.some(person=>person.name==="徐氏"));
for(const [shot,names] of [[luCase,["吕巽","吕安","嵇康"]],[hearing,["吕安案","钟会","司马昭"]]]){
  const chain=shot.actions.filter(action=>action.type==="person-chain");
  assert.deepEqual(chain.map(action=>action.active),[0,1,2]);
  assert(chain.every(action=>action.rows.map(({name})=>name).join()===names.join()));
}
assert.equal(market.spoken.find(line=>line.kind==="quote").text,catalog[jiKangId].quote.text);
assert.equal(market.actions.find(action=>action.type==="float").text,"「"+catalog[jiKangId].quote.text+"」");
assert(oldHouse.actions.some(action=>action.symbol==="flute"&&action.place==="shanyang"));
assert(oldHouse.actions.some(action=>action.beat==="written"&&action.detail.includes("嵇康和吕安")));
assert.deepEqual([jinHandoff.next_map,jinHandoff.nextTheme.id],["western-jin-founded",shuSuccessorsId]);
for(const [frames,timing] of [[jiMain,audio],[jiBranch,episodeAudio]]){
  for(const frame of frames){
    const {actions,stageBeats,spoken,scene,heading,cutCue}=frame.shot;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),spoken,heading);
    assert(stageBeats.every(({beat})=>actions.some(action=>action.beat===beat)),heading);
    if(cutCue)assert(record.cues.some(line=>line.text.includes(cutCue)),cutCue);
    for(const action of actions){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      const locations=[action.place,...action.places||[],...action.paths?.flat()||[]].filter(Boolean);
      assert(locations.every(place=>scene.places[place]),heading);
      assert(!action.paths||action.approximate,heading);
      assert(cueStart(action,record.cues)<record.length,heading);
    }
  }
}

{
  const nextId=jiangWeiId;
  const frames=storyBranch(library,spine,shuSuccessorsId).frames;
  const [opening,succession,xingshi,warning,threeArmies,detour,surrender,handoff]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(jiKangId).story_id,shuSuccessorsId);
  assert.equal(library.nextStory.get(shuSuccessorsId).story_id,nextId);
  assert.equal(handoff.nextTheme.id,nextId);
  assert.deepEqual([opening.map,opening.next_map],["western-jin-founded","three-kingdoms"]);
  assert(frames.slice(1).every(({shot})=>shot.map==="three-kingdoms"));
  const order=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const hasRoute=(shot,...places)=>order(shot,"bearing").some(action=>action.paths[0].join()===places.join());
  assert(hasRoute(succession,"chengdu","hanzhong")&&hasRoute(succession,"hanzhong","fu"));
  assert(hasRoute(xingshi,"changan","luogu","xingshi")&&hasRoute(xingshi,"xingshi","luogu","changan"));
  assert(hasRoute(xingshi,"fu","hanzhong")&&hasRoute(xingshi,"chengdu","fu","xingshi"));
  assert(hasRoute(warning,"tazhong","chengdu"));
  assert(hasRoute(threeArmies,"hanzhong","yangan","jiange")&&hasRoute(threeArmies,"yinping","jiange"));
  assert(hasRoute(detour,"yinping","jiangyou")&&hasRoute(detour,"jiangyou","fu","mian"));
  assert(order(detour,"city-control").some(({place,owner})=>place==="jiange"&&owner==="shu"));
  assert(order(surrender,"transfer-polity").some(({polity,owner,cue})=>polity==="Shu Han"&&owner==="cao"&&cue.includes("投降")));
  assert(hasRoute(surrender,"chengdu","luoxian")&&hasRoute(handoff,"qi","fu"));
  for (const {unit,order,shot} of frames){
    const {actions,spoken,scene,heading}=shot;
    const recorded=episodeAudio.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(recorded.cues.map(({kind,text})=>({kind,text})),spoken,heading);
    for (const action of actions){
      const cues=[action.cue,action.until].filter(Boolean);
      assert(cues.every(cue=>recorded.cues.some(({text})=>text.includes(cue))),heading);
      if (action.cue) assert(cueStart(action,recorded.cues,true)<recorded.length,heading);
      if (action.until) assert(cueStart(action,recorded.cues,true)<cueStart({cue:action.until},recorded.cues,true),heading);
      for (const path of action.paths||[]){
        assert(action.arrow&&action.approximate&&action.direction,heading);
        assert(path.every(point=>scene.places[point]),heading);
      }
    }
  }
}

{
  const frames=storyBranch(library,spine,jiangWeiId).frames;
  const [opening,arrest,advance,evidence,locked,rising,aftermath,east]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(shuSuccessorsId).story_id,jiangWeiId);
  assert.equal(library.nextStory.get(jiangWeiId).story_id,east.nextTheme.id);
  assert(frames.every(({shot})=>shot.actions.some(action=>action.type==="transfer-polity"&&action.polity==="Shu Han")));
  assert.deepEqual(opening.lensPlaces,["fu","chengdu"]);
  assert(arrest.actions.some(action=>action.tone==="custody"&&action.paths[0].join()==="chengdu,mianWest"));
  assert(advance.actions.some(action=>action.traveler==="column"&&action.paths[0].join()==="fu,chengdu"));
  for (const planned of advance.actions.filter(action=>action.tone==="planned"))
    assert(!planned.traveler&&planned.direction.includes("未成"));
  const cards=shot=>shot.actions.filter(action=>action.type==="palace-sequence");
  assert.deepEqual(cards(evidence).map(action=>action.step),[0,1,2,3]);
  assert(evidence.spoken.find(line=>line.kind==="quote").text===catalog[jiangWeiId].quote.text);
  assert.deepEqual(cards(locked).map(action=>action.step),[0,1,2,3]);
  assert.deepEqual(cards(rising).map(action=>action.step),[0,1,2,3]);
  assert(aftermath.actions.some(action=>action.type==="city-control"&&action.place==="mianWest"));
  assert.deepEqual([east.cutCue,east.next_map],["司马炎在洛阳取代魏","western-jin-founded"]);
  for (const {unit,order,shot} of frames) {
    const rec=episodeAudio.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(rec.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for (const action of shot.actions) {
      for (const cue of [action.cue,action.until].filter(Boolean))
        assert(rec.cues.some(({text})=>text.includes(cue)),cue);
      if (action.until) assert(cueStart(action,rec.cues,true)<cueStart({cue:action.until},rec.cues,true),action.cue);
      assert([action.place,...action.paths?.flat()||[],...action.rings||[]].filter(Boolean)
        .every(id=>shot.scene.places[id]),shot.heading);
    }
  }
}

{
  const frames=storyBranch(library,spine,yuGunId).frames;
  const [opening,princes,ascent,agreement,works,held,linlv,end]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(jiangWeiId).story_id,yuGunId);
  assert.equal(library.nextStory.get(yuGunId).story_id,end.nextTheme.id);
  assert.deepEqual([opening.map,opening.next_map,opening.cutCue],["western-jin-founded","western-jin","孙皓在建业投降"]);
  const hasRoute=(shot,traveler,...path)=>shot.actions.some(action=>action.traveler===traveler&&action.paths[0].join()===path.join());
  assert(hasRoute(princes,"column","luoyang","yangdi"));
  assert(hasRoute(ascent,"family","yangdi","yushan"));
  assert.deepEqual(ascent.scene.places.yushan.coords,stops.find(({story_id})=>story_id===yuGunId).event_place.coords);
  assert.equal(agreement.spoken.find(({kind})=>kind==="quote").text,catalog[yuGunId].quote.text);
  assert(works.actions.some(({type})=>type==="stronghold-clear"));
  assert.deepEqual(works.actions.filter(({type})=>type==="stronghold-state").map(({state})=>state),["wall","fence","share"]);
  assert.deepEqual(held.actions.filter(({type})=>type==="stronghold-state").map(({state})=>state),["approach","hold","retreat"]);
  assert(hasRoute(linlv,"family","yushan","linlv")&&hasRoute(linlv,"family","linlv","datou"));
  assert(linlv.actions.some(action=>action.type==="field-state"&&action.state==="growing"));
  assert(end.actions.some(action=>action.symbol==="tablet"&&action.place==="datou"));
  const {src,cellSize,columns,roles}=opening.characterArt;
  const atlasArt=readFileSync(new URL(src,site));
  assert.equal(atlasArt.toString("ascii",8,12),"WEBP");
  assert(cellSize>0 && columns>0 && new Set(roles).size===roles.length);
  const cast=frames.flatMap(({shot})=>{
    assert.deepEqual(shot.characterArt,opening.characterArt);
    const characters=shot.actions.filter(({type})=>type==="character");
    assert(characters.length>0,shot.heading);
    for (const {name,role,detail} of characters) {
      assert(name.length>=2 && name.length<=5 && detail.length<=7 && roles.includes(role),name);
    }
    return characters;
  });
  assert.deepEqual(princes.actions.filter(({type,place})=>type==="character"&&place==="luoyang")
    .map(({name})=>name),["司马衷","司马伦"]);
  assert(cast.some(({name,place})=>name==="庾衮"&&place==="yangdi"));
  assert(cast.some(({name,place})=>name==="庾衮"&&place==="yushan"));
  assert(cast.every(({name})=>name!=="郭秀"),"史书未记郭秀登禹山，不为他标位置");
  for (const {unit, order, shot} of frames){
    const rec=episodeAudio.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(rec.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for (const action of shot.actions){
      for (const cue of [action.cue,action.until].filter(Boolean))
        assert(rec.cues.some(({text})=>text.includes(cue)),cue);
      if (action.until) assert(cueStart(action,rec.cues,true)<cueStart({cue:action.until},rec.cues,true),action.cue);
      assert([action.place,...action.paths?.flat()||[]].filter(Boolean).every(id=>shot.scene.places[id]),shot.heading);
    }
  }
}

{
  const frames=storyBranch(library,spine,liuKunId).frames;
  const [arrive,rebuild,breach,relief,leping,flight,end]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(yuGunId).story_id,liuKunId);
  assert.equal(library.nextStory.get(liuKunId).story_id,zuTiId);
  assert.equal(end.nextTheme.id,zuTiId);
  assert.deepEqual(arrive.scene.places.jinyang.coords,stops.find(({story_id})=>story_id===liuKunId).event_place.coords);
  const route=(shot,...ids)=>shot.actions.some(action=>action.approximate && action.paths?.some(path=>path.join()===ids.join()));
  assert(route(arrive,"gate","jinyang")&&route(arrive,"jinyang","ye"));
  assert(rebuild.actions.some(action=>action.type==="field-state"&&action.state==="plowing"));
  assert(breach.actions.some(action=>action.place==="jinyang"&&action.owner==="liu-han"));
  assert(breach.spoken.some(({text})=>text.includes("雁门应敌")&&text.includes("往东收兵")));
  assert(route(breach,"jinyang","yanmen") && route(breach,"jinyang","changshan"));
  assert(route(relief,"daidi","jinyang") && relief.actions.some(action=>action.place==="jinyang"&&action.owner==="jin"));
  assert.deepEqual(relief.actions.filter(({place})=>["yangyi","yangqu"].includes(place)).map(({place})=>place),["yangyi","yangqu"]);
  assert(route(leping,"leping","xiangguo") && route(leping,"yangqu","xiangguo"));
  assert(route(flight,"feihu","ji"));
  assert(end.spoken.some(({kind,text})=>kind==="quote"&&text===catalog[liuKunId].quote.text));
  assert(route(end,"ji","liaoxi"));
  for (const {unit,order,shot} of frames){
    const rec=episodeAudio.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(rec.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert.equal(shot.characterArt.src,"assets/tour/portraits/western-jin-roles.webp");
    assert(shot.actions.some(action=>action.type==="character"),shot.heading);
    for (const action of shot.actions){
      for (const cue of [action.cue,action.until].filter(Boolean)) assert(rec.cues.some(({text})=>text.includes(cue)),cue);
      if (action.until) assert(cueStart(action,rec.cues,true)<cueStart({cue:action.until},rec.cues,true),action.cue);
      assert([action.place,...action.paths?.flat()||[],...action.rings||[]].filter(Boolean).every(id=>shot.scene.places[id]),shot.heading);
      if (action.type==="character") assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

const zuGroup=spine.forStory.get(zuTiId);
const zuBranch=storyBranch(library,spine,zuTiId).frames;
const zuMain=[...zuGroup.entry.frames,...spine.units[zuGroup.entry.index+1].frames,...zuGroup.handoff.frames];
assert.equal(zuGroup.id,"emotion-ed-northern-forts");
assert.deepEqual(zuMain.slice(0,-1).map(frame=>frame.shot),zuBranch.slice(0,-1).map(frame=>frame.shot));
assert.equal(zuBranch.at(-1).shot.nextTheme.id,feishuiId);
assert.equal(library.nextStory.get(zuTiId).story_id,feishuiId);
assert.notDeepEqual(zuMain.at(-1).shot.spoken,zuBranch.at(-1).shot.spoken);
assert.equal(spine.units[zuGroup.handoff.index+1].group.id,"emotion-sent-tao-yuanming");
const [unification,jinBreakup,refugees,crossing,qiao,front,communities,unfulfilled,localMemory]=zuBranch.map(frame=>frame.shot);
assert.deepEqual([unification.map,unification.next_map],["western-jin-founded","western-jin"]);
assert(unification.actions.some(action=>action.direction==="顺江向东 · 建业"));
assert.deepEqual(jinBreakup.contextMap.references.map(ref=>ref.shape.year),[310,310,310]);
const refugeeRoute=refugees.actions.find(action=>action.type==="route");
assert.deepEqual(refugeeRoute.paths,[["north","huaisi"]]);
assert.equal(refugeeRoute.traveler,"refugees");
assert(refugees.people.some(person=>person.name==="同行的老人和病人"));
assert.deepEqual(crossing.actions.find(action=>action.type==="route").paths,[["jingkou","northBank"]]);
const oath=crossing.spoken.find(line=>line.kind==="quote");
assert.equal(oath.text,"祖逖不能清中原而复济者，有如大江！");
assert(crossing.actions.some(action=>action.type==="float"&&action.text==="「"+oath.text+"」"));
assert(crossing.actions.some(action=>action.detail==="《通鉴》作淮阴，《晋书》作江阴"));
assert(qiao.people.some(person=>person.name==="桓宣")&&qiao.actions.some(action=>action.rings?.includes("qiao")&&action.until));
assert(front.actions.some(action=>action.place==="fengqiu"&&action.title.includes("韩潜")));
assert(communities.people.some(person=>person.name==="卫策")&&communities.people.some(person=>person.name==="沿黄河坞堡的住民"));
assert(unfulfilled.actions.some(action=>action.type==="bearing"&&action.direction==="拟北渡黄河"));
assert(!unfulfilled.actions.some(action=>action.type==="route"&&action.paths?.flat().includes("northOfRiver")));
assert(localMemory.people.some(person=>person.name==="李产"));
assert(localMemory.actions.some(action=>action.paths?.at(-1).at(-1)==="shouchun"));
for(const [frames,timing] of [[zuMain,audio],[zuBranch,episodeAudio]]){
  for(const frame of frames){
    const {actions,stageBeats,spoken,scene,heading,cutCue}=frame.shot;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),spoken,heading);
    assert(stageBeats.every(({beat})=>actions.some(action=>action.beat===beat)),heading);
    if(cutCue)assert(record.cues.some(line=>line.text.includes(cutCue)),cutCue);
    for(const action of actions){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      const locations=[action.place,...action.places||[],...action.paths?.flat()||[],...action.rings||[]].filter(Boolean);
      assert(locations.every(place=>scene.places[place]),heading);
      assert(!action.paths||action.approximate,heading);
      assert(cueStart(action,record.cues)<record.length,heading);
      if(action.direction) assert(action.paths?.[0].length>=2&&action.arrow,action.direction);
    }
  }
}
{
  const frames=storyBranch(library,spine,feishuiId).frames;
  const [opening,rivers,advance,luojian,crossing,flight,end]=frames.map(({shot})=>shot);
  assert.equal(end.nextTheme.id,library.nextStory.get(feishuiId).story_id);
  assert.deepEqual(opening.scene.places.feishui.coords,stops.find(({story_id})=>story_id===feishuiId).event_place.coords);
  assert.deepEqual(opening.initialTerritories,[]);
  assert.deepEqual(Object.keys(opening.contextMap.territories),["qinBattle","jinBattle"]);
  const contains=([x,y],rings)=>rings.some(points=>points.reduce((inside,[a,b],i)=>{
    const [c,d]=points.at(i-1);
    return (b>y)!==(d>y) && x < a+(c-a)*(y-b)/(d-b) ? !inside : inside;
  },false));
  for (const [side,places] of [["qinBattle",["changan","ye","guzang","chengdu","dai","xiangyang"]],
    ["jinBattle",["jiankang","shouyang"]]]) {
    for (const place of places) assert(contains(opening.scene.places[place].coords,opening.contextMap.territories[side]),place);
  }
  const route=(shot,a,b)=>shot.actions.some(action=>action.approximate&&action.paths?.some(path=>path[0]===a&&path.at(-1)===b));
  assert(rivers.actions.some(action=>action.name==="韩氏"&&action.place==="xiangyang"));
  assert(route(advance,"changan","xiangcheng")&&route(advance,"xiangcheng","shouyang"));
  assert(route(advance,"reliefApproach","xiashi"));
  assert(route(luojian,"jinCamp","luojian")&&route(luojian,"luojian","shouyang"));
  assert(route(crossing,"westBank","back")&&route(crossing,"eastBank","westBank"));
  assert(crossing.actions.some(action=>action.type==="river-feature"&&action.schematic));
  assert(route(flight,"shouyang","huaibei")&&flight.actions.some(action=>action.name==="淮北乡人"&&action.place==="huaibei"));
  for (const {unit,order,shot} of frames){
    const rec=episodeAudio.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(rec.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert.equal(shot.characterArt.src,"assets/tour/portraits/western-jin-roles.webp");
    assert(shot.actions.some(action=>action.type==="character"),shot.heading);
    for (const action of shot.actions) {
      for (const cue of [action.cue,action.until].filter(Boolean)) assert(rec.cues.some(({text})=>text.includes(cue)),cue);
      if (action.until) assert(cueStart(action,rec.cues,true)<cueStart({cue:action.until},rec.cues,true),action.cue);
      assert([action.place,...action.paths?.flat()||[]].filter(Boolean).every(id=>shot.scene.places[id]),shot.heading);
    }
  }
}

{
  const frames=storyBranch(library,spine,taoId).frames;
  const [opening,office,preface,biography,home,end]=frames.map(({shot})=>shot);
  const previous=storyBranch(library,spine,feishuiId).frames.at(-1).shot;
  assert.equal(previous.nextTheme.id,taoId);
  assert.equal(end.nextTheme.id,library.nextStory.get(taoId).story_id);
  assert.deepEqual(previous.scene.places.pengze.coords,oldPengze.coords);
  assert.deepEqual(opening.scene.places.pengze.coords,oldPengze.coords);
  assert.deepEqual(stops.find(({story_id})=>story_id===taoId).event_place.coords,oldPengze.coords);
  assert(opening.actions.some(action=>action.type==="territory-context"&&action.places.length===0));
  assert(opening.actions.some(action=>action.type==="river-feature"&&action.river==="Yangtze"));
  assert(preface.caption.startsWith("本人自序"));
  assert(biography.caption.startsWith("后出史传"));
  const route=(shot,from,to)=>shot.actions.find(action=>action.paths?.some(path=>path[0]===from&&path.at(-1)===to));
  assert(route(office,"chaisang","pengze")?.approximate);
  const mourning=route(preface,"pengze","wuchang");
  assert(mourning?.approximate && !mourning.traveler);
  assert(route(home,"pengze","chaisang")?.approximate);
  assert(home.actions.some(action=>action.type==="field-state"&&action.state==="plowing"));
  assert.equal(office.spoken.find(({kind})=>kind==="quote").text,catalog[taoId].quote.text);
  for (const {unit,order,shot} of frames){
    const rec=episodeAudio.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(rec.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for (const action of shot.actions) {
      for (const cue of [action.cue,action.until].filter(Boolean)) assert(rec.cues.some(({text})=>text.includes(cue)),cue);
      if (action.until) assert(cueStart(action,rec.cues,true)<cueStart({cue:action.until},rec.cues,true),action.cue);
      if (action.type==="character") assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const frames=storyBranch(library,spine,tanId).frames;
  const [opening,riverForts,food,withdrawal,summons,caseRecord,end]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(liuYuId).story_id,tanId);
  assert.equal(end.nextTheme.id,library.nextStory.get(tanId).story_id);
  assert.deepEqual(opening.scene.places.jiankang.coords,stops.find(({story_id})=>story_id===tanId).event_place.coords);
  assert.equal(opening.map,"jiankang");
  assert.match(opening.caption,/约450年疆域参照/);
  const owners=(shot,place)=>shot.actions.filter(action=>action.type==="city-control"&&action.place===place).map(action=>action.owner);
  assert.deepEqual(owners(riverForts,"luoyang"),["wei","song","wei"]);
  assert.deepEqual(owners(riverForts,"huatai"),["wei","song"]);
  assert.deepEqual(owners(food,"huatai"),["song","wei"]);
  assert(withdrawal.actions.some(action=>action.title==="夜里 · 量沙并报数"&&action.detail.includes("营地未定位")));
  assert(withdrawal.actions.some(action=>action.paths?.[0]?.join(",")==="licheng,southward"&&action.approximate));
  assert(summons.actions.some(action=>action.name==="向氏"&&action.place==="xunyang"));
  assert(caseRecord.actions.some(action=>action.name==="薛彤"&&action.place==="jiankang"));
  assert(caseRecord.actions.some(action=>action.name==="高进之"&&action.place==="xunyang"));
  assert.equal(caseRecord.spoken.find(({kind})=>kind==="quote").text,catalog[tanId].quote.text);
  assert.deepEqual(owners(end,"gubu"),["wei"]);
  assert.deepEqual(owners(end,"jiankang"),["song"]);
  for (const {unit,order,shot} of frames){
    const record=episodeAudio.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for (const action of shot.actions) {
      for (const cue of [action.cue,action.until].filter(Boolean)) assert(record.cues.some(({text})=>text.includes(cue)),cue);
      if (action.until) assert(cueStart(action,record.cues,true)<cueStart({cue:action.until},record.cues,true),action.cue);
      if (action.type==="character") assert(shot.characterArt.roles.includes(action.role),action.name);
      assert([action.place,...action.paths?.flat()||[],...action.rings||[]].filter(Boolean).every(place=>shot.scene.places[place]),shot.heading);
    }
  }
}

{
  const frames=storyBranch(library,spine,mulanId).frames;
  const [opening,division,notice,register,journey,home,end]=frames.map(({shot})=>shot);
  assert.equal(storyBranch(library,spine,tanId).frames.at(-1).shot.nextTheme.id,mulanId);
  assert.equal(library.nextStory.get(tanId).story_id,mulanId);
  assert.equal(end.nextTheme.id,library.nextStory.get(mulanId).story_id);
  assert.equal(opening.map,"jiankang");
  assert(division.actions.some(action=>action.paths?.[0]?.join(",")==="pingcheng,luoyang"&&action.approximate));
  const contains=([x,y],rings)=>rings.some(points=>points.reduce((inside,[a,b],i)=>{
    const [c,d]=points.at(i-1);
    return (b>y)!==(d>y) && x < a+(c-a)*(y-b)/(d-b) ? !inside : inside;
  },false));
  const ranges=division.contextMap.territories;
  for (const [key,site] of [["westernWei","guazhou"],["westernWei","changan"],["easternWei","ye"],["liang","jiankang"]]){
    assert(contains(division.scene.places[site].coords,ranges[key]),site);
  }
  for (const [city,coords] of [["成都",[104.07,30.65]],["汉中",[107.04,33.07]]]){
    assert(contains(coords,ranges.liang) && !contains(coords,ranges.westernWei),city);
  }
  assert(notice.storyStrip.kind==="poem" && register.storyStrip.kind==="record");
  assert.equal(notice.spoken.find(({kind})=>kind==="quote").text,catalog[mulanId].quote.text);
  assert(register.actions.some(action=>action.place==="guazhou"));
  for (const shot of [notice,journey,home]){
    assert(shot.evidenceLabel.startsWith("文学叙事"));
    assert(!shot.actions.some(action=>action.paths || action.type==="city-control" || action.type==="character"));
  }
  assert(journey.actions.some(action=>action.type==="river-feature"&&action.river==="Huang"));
  assert(home.storyStrip.steps.some(step=>step.role==="sister"));
  for (const {unit,order,shot} of frames){
    const rec=episodeAudio.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(rec.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    const stages=shot.actions.filter(action=>action.type==="story-strip");
    if (shot.storyStrip){
      assert.deepEqual([...new Set(stages.map(action=>action.step))],shot.storyStrip.steps.map((_,index)=>index));
      for (const step of shot.storyStrip.steps.filter(step=>step.role)) assert(shot.characterArt.roles.includes(step.role),step.name);
      if (shot.storyStrip.kind==="poem") assert(readFileSync(new URL(shot.characterArt.src,site)).length>1000);
    }
    for (const action of shot.actions) {
      for (const cue of [action.cue,action.until].filter(Boolean)) assert(rec.cues.some(({text})=>text.includes(cue)),cue);
      if (action.until) assert(cueStart(action,rec.cues,true)<cueStart({cue:action.until},rec.cues,true),action.cue);
    }
  }
}

{
  const stories=library.ordered.filter(story=>story.chapter_id==="wei-jin");
  assert.equal(stories.length,17);
  let previous;
  for(const story of stories){
    const frames=storyBranch(library,spine,story.story_id).frames;
    for(const frame of frames){
      const record=episodeAudio.shots.get(voiceKey(story.story_id,frame.order));
      assert(record,story.story_id+" 缺少逐幕配音");
      assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),spineLines(frame),story.story_id);
      if(previous) assert(previous.track===record.track && previous.start+previous.length===record.start,
        story.story_id+" 魏晋南北朝的下一幕必须接着上一幕播放");
      previous=record;
    }
  }
}

{
  const id="emotion-sent-wang-bo";
  const frames=storyBranch(library,spine,id).frames;
  const [north,unification,founding,transfer,pavilion,sea,memory]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(xuanzangId).story_id,id);
  const previous=storyBranch(library,spine,xuanzangId).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(xuanzangId,previous.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual([north.segment,north.nextSegment,unification.next_map,founding.next_map],
    [0,1,"sui","tang-reunites"]);
  assert(unification.actions.some(action=>action.paths?.some(path=>path.join() === "guangling,jingkou")));
  assert(unification.actions.some(action=>action.paths?.some(path=>path.join() === "hengjiang,caishi")));
  assert(transfer.actions.some(action=>action.name==="王福畤" && action.place==="jiaozhi"));
  assert(pavilion.actions.some(action=>action.type==="river-feature" && action.river==="Gan"));
  assert(sea.actions.filter(action=>action.paths).every(action=>action.approximate && !action.traveler));
  assert(memory.actions.some(action=>action.name==="韩愈" && action.place==="yuanzhou"));
  for(const frame of frames){
    const record=episodeAudio.shots.get(voiceKey(id,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),frame.shot.spoken,frame.shot.heading);
    for(const action of frame.shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
    }
  }
}

{
  const id="emotion-treachery-li-yang";
  const previous="emotion-sent-wang-bo";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,advice,harvest,commands,visit,warning,advance,memory,handoff]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-fl-jianzhen");
  const before=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const after=episodeAudio.shots.get(voiceKey(id,0));
  assert(before.track===after.track && before.start+before.length===after.start,id);
  assert.equal(opening.contextMap.references[0].shape.year,754);
  assert(advice.actions.some(action=>action.paths?.[0].join()==="changan,jingzhou"));
  assert.equal(harvest.storyStrip.steps.length,3);
  assert.deepEqual(commands.actions.filter(action=>action.owner==="commands").map(action=>action.place),["taiyuan","fanyang","pinglu"]);
  assert(visit.actions.some(action=>action.type==="float" && action.cue===catalog[id].quote.text));
  assert.deepEqual(warning.actions.filter(action=>action.traveler==="letter").map(action=>action.paths[0].join()),["taiyuan,huaqing","eastfort,huaqing"]);
  assert(advance.actions.some(action=>action.owner==="yan" && action.place==="luoyang"));
  assert(memory.actions.some(action=>action.place==="changshan" && action.symbol==="letter"));
  assert.equal(handoff.relatedStories[0].id,"emotion-fl-jianzhen");
  assert(readFileSync(new URL(opening.characterArt.src,site)).length>1000);
  for(const {order,shot} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)) assert(record.cues.some(line=>line.text.includes(cue)),cue);
      if(action.paths) assert(action.approximate && action.arrow && action.paths.flat().every(site=>actionPlaceExists(shot,action,site)),action.direction);
      if(action.type==="character") assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-fl-jianzhen";
  const previous="emotion-treachery-li-yang";
  const frames=storyBranch(library,spine,id).frames;
  const [invitation,first,stopped,drift,loss,departure,atSea,landing,precepts,memory]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert(invitation.contextMap.references.some(site=>site.shape?.id==="Nara Japan" && site.shape.neighbor));
  assert.equal(invitation.quote.text,catalog[id].quote.text);
  assert(first.actions.every(action=>action.type!=="route" || !action.cue.includes("第一次")));
  assert(stopped.actions.every(action=>action.traveler!=="boat"));
  assert(drift.actions.some(action=>action.type==="bearing" && action.paths[0].join()==="openSeaNorth,openSeaSouth"));
  assert(drift.actions.some(action=>action.place==="zhenzhou" && action.type==="city-control"));
  assert(loss.actions.some(action=>action.name==="荣叡" && action.place==="duanzhou"));
  assert(departure.actions.some(action=>action.name==="普照" && action.place==="huangsi"));
  assert.deepEqual(atSea.actions.filter(action=>action.traveler==="boat").map(action=>action.paths[0].join()),
    ["huangsi,okinawa","okinawa,yaku","yaku,satsuma"]);
  assert(landing.actions.some(action=>action.name==="延庆" && action.place==="satsuma"));
  assert(precepts.actions.some(action=>action.place==="toshodai" && action.type==="city-control"));
  assert.equal(memory.map,"today");
  assert(readFileSync(new URL(invitation.characterArt.src,site),"utf8").startsWith("<svg"));
  for(const {order,shot} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)) assert(record.cues.some(line=>line.text.includes(cue)),cue);
      if(action.paths) assert(action.approximate && action.arrow && action.paths.flat().every(site=>actionPlaceExists(shot,action,site)),action.direction);
      if(action.traveler==="boat") assert(action.travelerCount===1 && action.water);
      if(action.type==="character") assert((action.art || shot.characterArt).roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-sent-libai-gaoshi";
  const previous="emotion-fl-jianzhen";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,meeting,roads,war,gao,li,du,letters,memory]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"city-changshan");
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert(opening.contextMap.references.some(place=>place.shape?.id==="Tang Dynasty" && place.shape?.year===754));
  assert(opening.contextMap.references.some(place=>place.shape?.id==="Nara Japan" && place.shape.neighbor));
  assert.equal(meeting.quote.text,catalog[id].quote.text);
  assert.deepEqual(meeting.actions.filter(action=>action.type==="character").map(action=>action.name),["李白","杜甫","高适"]);
  assert(["chuitai","shanfu"].every(place=>meeting.actions.some(action=>action.place===place && action.type==="city-control")));
  assert.deepEqual(roads.actions.filter(action=>["route","bearing"].includes(action.type)).map(action=>action.tone),["poet-li","poet-du","poet-gao"]);
  assert.deepEqual(war.factions.map(faction=>faction.id),["tang","yan","yong"]);
  assert(gao.actions.some(action=>action.type==="city-control" && action.place==="anzhou"));
  assert(li.actions.some(action=>action.traveler==="boat" && action.water && action.paths[0].length>2));
  assert(li.actions.filter(action=>action.paths?.flat().includes("yelang")).every(action=>action.type==="bearing" && !action.traveler));
  assert(du.actions.some(action=>action.traveler==="family" && action.paths[0].join()==="fengxian,fuzhou"));
  assert(letters.actions.some(action=>action.traveler==="letter" && action.paths[0].join()==="shuzhou,chengdu"));
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,"city-changshan");
  assert(readFileSync(new URL(opening.characterArt.src,site),"utf8").startsWith("<svg"));
  for(const {order,shot} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions) {
      for(const cue of [action.cue,action.until].filter(Boolean)) assert(record.cues.some(line=>line.text.includes(cue)),cue);
      if(action.paths) assert(action.approximate && action.arrow && action.paths.flat().every(site=>actionPlaceExists(shot,action,site)),action.direction);
      if(action.type==="character") assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-exp-du-fu";
  const previous="city-changshan";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,entry,build,storm,poem,returning,river,hunan,memory]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-gao-feng-tongguan");
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert(opening.contextMap.references.some(place=>place.shape?.year===754));
  assert(entry.actions.some(action=>action.traveler==="family" && action.paths[0].join()==="tonggu,jianmen,chengdu"));
  assert.deepEqual(build.actions.filter(action=>action.type==="character").map(action=>action.name),["杜甫","王十五司马","严武"]);
  assert.deepEqual(storm.actions.filter(action=>action.type==="cottage-weather").map(action=>action.state),["built","wind","rain"]);
  assert.equal(poem.quote.text,catalog[id].quote.text);
  assert([build,storm,poem].every(shot=>shot.waterways?.length===3 && shot.mapAttribution?.[0].includes("ODbL")));
  assert(returning.actions.some(action=>action.type==="city-control" && action.owner==="revolt"));
  assert(river.actions.some(action=>action.traveler==="boat" && action.paths[0].join()==="kuizhou,wuxia,yiling,jiangling"));
  assert(hunan.actions.some(action=>action.traveler==="boat" && action.paths[0].join()==="yuezhou,tanzhou,hengzhou"));
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,"emotion-v4-gao-feng-tongguan");
  assert(readFileSync(new URL(opening.characterArt.src,site),"utf8").startsWith("<svg"));
  for(const {order,shot} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions) {
      for(const cue of [action.cue,action.until].filter(Boolean)) assert(record.cues.some(line=>line.text.includes(cue)),cue);
      if(action.paths) assert(action.approximate && action.arrow && action.paths.flat().every(site=>actionPlaceExists(shot,action,site)),action.direction);
      if(action.traveler==="boat") assert(action.travelerCount===1 && action.water);
      if(action.type==="character") assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-v4-gao-feng-tongguan";
  const previous="emotion-exp-du-fu";
  const frames=storyBranch(library,spine,id).frames;
  const [west,reassignment,advance,luoyang,pass,court,memorial,command,ending]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-mawei");
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual(west.contextMap.references.map(place=>place.shape.id),["Tang Dynasty","Tibetan Empire"]);
  assert(reassignment.actions.some(action=>action.type==="bearing" && action.paths[0].join()==="beiting,dunhuang,liangzhou,huaqing"));
  assert(advance.actions.some(action=>action.type==="city-control" && action.place==="heyang"));
  assert(advance.actions.some(action=>action.paths?.[0].join()==="fanyang,lingchang,chenliu"));
  assert.deepEqual(luoyang.actions.filter(action=>action.type==="city-control" && action.place==="luoyang").map(action=>action.owner),["tang","rebels"]);
  assert(luoyang.actions.some(action=>action.paths?.[0].join()==="luoyang,shanzhou"));
  assert(pass.actions.some(action=>action.tone==="tang-retreat" && action.paths[0].join()==="shanzhou,tongguan"));
  assert(pass.actions.some(action=>action.type==="river-feature" && action.river==="Huang"));
  assert.deepEqual(court.actions.filter(action=>action.type==="story-strip").map(action=>action.step),[0,1,2]);
  assert.equal(memorial.quote.text,catalog[id].quote.text);
  assert.deepEqual(command.actions.filter(action=>action.type==="character").map(action=>action.name),["李承光","哥舒翰","崔乾祐","火拔归仁"]);
  assert.deepEqual(command.actions.filter(action=>action.type==="city-control" && action.place==="tongguan").map(action=>action.owner),["tang","rebels"]);
  assert.equal(ending.relatedStories[0].id,"emotion-v4-mawei");
  assert(readFileSync(new URL(west.characterArt.src,site),"utf8").startsWith("<svg"));
  for(const {order,shot} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions) {
      for(const cue of [action.cue,action.until].filter(Boolean)) assert(record.cues.some(line=>line.text.includes(cue)),cue);
      if(action.paths) assert(action.approximate && action.arrow && action.paths.flat().every(site=>actionPlaceExists(shot,action,site)),action.direction);
      if(action.type==="character") assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-v4-mawei";
  const previous="emotion-v4-gao-feng-tongguan";
  const next="city-suiyang";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,9);
  const [capital,food,halt,consort,fork,south,north,courts,literature]=frames.map(({shot})=>shot);
  const ending=storyBranch(library,spine,previous).frames.at(-1);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const tail=episodeAudio.shots.get(voiceKey(previous,ending.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert(capital.actions.some(action=>action.place==="tongguan" && action.owner==="rebels"));
  assert.deepEqual(capital.actions.filter(action=>action.place==="changan" && action.type==="city-control").map(action=>action.owner),["tang","rebels"]);
  assert(capital.actions.some(action=>action.type==="river-feature" && action.river==="Wei"));
  assert(food.actions.some(action=>action.name==="郭从谨" && action.place==="xianyang"));
  assert(halt.actions.some(action=>action.rings?.includes("mawei") && action.cue==="护卫接着围住驿站"));
  assert.equal(consort.quote.text,catalog[id].quote.text);
  assert.deepEqual(fork.actions.filter(action=>action.paths).map(action=>[action.tone,action.paths[0].join()]),
    [["mawei-south","mawei,fufeng"],["mawei-north","mawei,fengtian"]]);
  assert.deepEqual(south.actions.filter(action=>action.paths).map(action=>action.paths[0].join()),
    ["fufeng,chencang,sanguan","sanguan,hanzhong","hanzhong,jiange,chengdu"]);
  assert.deepEqual(north.actions.filter(action=>action.paths).map(action=>action.paths[0].join()),
    ["mawei,fengtian,xinping,anding","anding,lingwu"]);
  assert(courts.actions.some(action=>action.name==="唐肃宗李亨" && action.place==="lingwu"));
  assert(courts.actions.some(action=>action.traveler==="letter" && action.paths[0].join()==="lingwu,chengdu"));
  assert.equal(literature.map,"today");
  assert.equal(literature.relatedStories[0].id,next);
  assert.deepEqual(literature.actions.filter(action=>action.type==="story-strip").map(action=>action.step),[0,1,2]);
  assert(literature.actions.every(action=>!action.paths && (!action.place || ["mawei","changan","suiyang"].includes(action.place))));
  assert(readFileSync(new URL(capital.characterArt.src,site),"utf8").startsWith("<svg"));
  for(const {order,shot} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)) assert(record.cues.some(line=>line.text.includes(cue)),cue);
      if(action.paths) assert(action.approximate && action.arrow && action.paths.flat().every(place=>actionPlaceExists(shot,action,place)),action.direction);
      if(action.type==="character") assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="guard-medieval-two-capitals";
  const previous="emotion-ed-nan-jiyun";
  const next="emotion-fl-yuan-guangting";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,allies,departure,battle,westernCity,corridor,easternCity,residents,memory]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual(opening.actions.filter(action=>action.type==="city-control" && ["changan","luoyang"].includes(action.place)).map(action=>action.owner),["yan","yan"]);
  assert(allies.initialTerritories.includes("uyghur"));
  assert(allies.contextMap.references.some(ref=>ref.shape.id==="Uyghur Khaganate" && ref.shape.year===754));
  assert(allies.actions.some(action=>action.type==="bearing" && action.paths[0].join()==="uyghur,fengxiang" && action.traveler==="rider"));
  assert(departure.actions.some(action=>action.paths?.[0].join()==="fengxiang,xiangji"));
  assert(battle.actions.some(action=>action.type==="battle-direction" && action.tone==="capital-allies"));
  assert.deepEqual(westernCity.actions.filter(action=>action.type==="city-control" && action.place==="changan").map(action=>action.owner),["yan","tang"]);
  assert(westernCity.actions.some(action=>action.place==="changEast" && action.owner==="uyghur"));
  assert(corridor.actions.some(action=>action.paths?.[0].join()==="tongguan,shanzhou" && action.tone==="capital-tang"));
  assert.deepEqual(easternCity.actions.filter(action=>action.type==="city-control" && action.place==="luoyang").map(action=>action.owner),["yan","tang"]);
  assert(easternCity.actions.some(action=>action.paths?.[0].join()==="luoyang,ye" && action.tone==="capital-yan"));
  assert.deepEqual(residents.actions.filter(action=>action.type==="story-strip").map(action=>action.step),[0,1,2]);
  assert.equal(memory.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...action.paths?.flat()||[]].filter(Boolean)) assert(actionPlaceExists(shot,action,place),place);
      if(action.paths || action.vectors)assert(action.approximate && action.arrow,action.cue);
      if(action.vectors)assert(action.vectors.length>=2 && action.vectors.every(point=>point.length===2 && point.every(Number.isFinite)));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-sent-bai-yuan";
  const previous="garrison-tang-anxi-beiting";
  const next="emotion-early-liu-liu-farewell";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,ride,decrees,scrolls,letter,collection,loss,poem,connection]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert(opening.contextMap.references.some(ref=>ref.shape.id==="Tang Dynasty" && ref.shape.year===800));
  assert.deepEqual(opening.actions.filter(action=>action.type==="character").map(action=>action.name),["白居易","元稹"]);
  assert(ride.actions.some(action=>action.paths?.[0].join()==="south,city"));
  const split=decrees.actions.filter(action=>action.type==="route");
  assert.deepEqual(split.map(action=>action.paths[0].join()),["changan,tongzhou","changan,jiangzhou"]);
  assert.notEqual(split[0].tone,split[1].tone);
  assert(scrolls.storyStrip.steps.some(step=>step.name.includes("二十六轴")));
  assert(scrolls.actions.some(action=>action.traveler==="letter" && action.paths[0].join()==="jiangzhou,tongzhou"));
  assert(letter.actions.some(action=>action.traveler==="letter" && action.paths[0].join()==="tongzhou,jiangzhou"));
  assert(letter.actions.some(action=>action.name==="熊孺登" && action.place==="jiangzhou"));
  assert(collection.storyStrip.steps.some(step=>step.name.includes("五十卷")));
  assert(loss.actions.some(action=>action.paths?.[0].join()==="ezhou,hongdu"));
  assert.equal(poem.quote.text,catalog[id].quote.text);
  assert.equal(connection.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...action.paths?.flat()||[]].filter(Boolean)) assert(actionPlaceExists(shot,action,place),place);
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-early-liu-liu-farewell";
  const previous="emotion-sent-bai-yuan";
  const next="emotion-horizon-zhang-yichao";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,appointment,change,fork,debt,obituary,trust,memory]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert(opening.contextMap.references.some(ref=>ref.shape.id==="Tang Dynasty" && ref.shape.year===800));
  assert(appointment.actions.some(action=>action.place==="bozhou" && action.label?.includes("原拟")));
  assert(change.actions.some(action=>action.place==="bozhou" && action.label?.includes("未赴任")));
  assert(!frames.some(({shot})=>shot.actions.some(action=>action.paths?.flat().includes("bozhou"))));
  assert.deepEqual(fork.actions.filter(action=>action.type==="route").map(action=>action.paths[0].join()),
    ["hengyang,liuzhou","hengyang,lianzhou"]);
  assert.deepEqual(debt.actions.filter(action=>action.type==="story-strip").map(action=>action.step),[0,1,2]);
  assert(obituary.actions.some(action=>action.traveler==="letter" && action.paths[0].join()==="liuzhou,hengyang"));
  assert.equal(obituary.quote.text,catalog[id].quote.text);
  assert(trust.actions.some(action=>action.paths?.[0].join()==="liuzhou,wannian"));
  assert.deepEqual(trust.actions.filter(action=>action.type==="character").map(action=>action.name),["裴行立","卢遵"]);
  assert.equal(memory.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...action.paths?.flat()||[]].filter(Boolean)) assert(actionPlaceExists(shot,action,place),place);
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-horizon-zhang-yichao";
  const previous="emotion-early-liu-liu-farewell";
  const next="emotion-fl-hehuang-elders";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,uprising,report,visit,register,liangzhou,handover,mural,closing]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual(opening.initialTerritories,["tang","tibet","uyghur"]);
  assert.deepEqual(uprising.actions.filter(action=>action.type==="city-control" && action.place==="shazhou")
    .map(action=>action.owner),["tibet","guiyi"]);
  assert.deepEqual(report.actions.filter(action=>action.type==="route").map(action=>action.paths[0].join()),
    ["shazhou,tiande","tiande,changan"]);
  assert(visit.actions.some(action=>action.name==="悟真" && action.place==="changan"));
  const recordedNames=register.actions.filter(action=>action.owner==="register").map(action=>action.place);
  assert.deepEqual(recordedNames,["xizhou","yizhou","shazhou","guazhou","suzhou","ganzhou","shanzhou","kuozhou","hezhou","lanzhou","minzhou"]);
  assert.deepEqual(liangzhou.actions.filter(action=>action.type==="city-control" && action.place==="liangzhou")
    .map(action=>action.owner),["tibet","guiyi"]);
  assert(handover.actions.some(action=>action.name==="张淮深" && action.place==="shazhou"));
  assert.equal(mural.quote.text,catalog[id].quote.text);
  assert.equal(materialFor(mural).file,"assets/tour/sources/zhang-mogao.webp");
  assert.equal(closing.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...action.paths?.flat()||[]].filter(Boolean)) assert(actionPlaceExists(shot,action,place),place);
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-fl-hehuang-elders";
  const previous="emotion-horizon-zhang-yichao";
  const next="emotion-middle-luoyang-return";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,clothes,poem,passes,arrivals,gate,policy,compare,closing]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual(opening.initialTerritories,["tang","tibet"]);
  assert.deepEqual(clothes.actions.filter(action=>action.type==="story-strip").map(action=>action.step),[0,1,2]);
  assert.equal(poem.quote.text,catalog[id].quote.text);
  assert(poem.actions.some(action=>action.paths?.[0].join()==="changan,jiangnan"));
  for(const place of ["qinzhou","yuanzhou","anle","sixpasses","xiaoguan"]){
    assert.deepEqual(passes.actions.filter(action=>action.type==="city-control" && action.place===place)
      .map(action=>action.owner),["tibet","tang"],place);
  }
  assert(arrivals.actions.some(action=>action.paths?.[0].join()==="longyou,changan"));
  assert.deepEqual(gate.actions.filter(action=>action.type==="character").map(action=>action.name),["唐宣宗","河陇来人"]);
  assert(policy.actions.some(action=>action.traveler==="letter"));
  assert(policy.actions.some(action=>action.traveler==="cart"));
  assert.deepEqual(compare.actions.filter(action=>action.type==="route").map(action=>action.direction),
    ["849年 · 河陇老幼","851年 · 沙州图籍"]);
  assert.equal(closing.map,"tang-luoyang");
  assert.equal(closing.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...action.paths?.flat()||[]].filter(Boolean)) assert(actionPlaceExists(shot,action,place),place);
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-fl-cao-yijin";
  const previous="emotion-middle-luoyang-return";
  const next="emotion-folk-dunhuang-scribes";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,neighbors,embassy,marriages,yulin,mogao,closing]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert(opening.actions.some(action=>action.paths?.[0].join()==="luoyang,ganzhou,shazhou"));
  assert.deepEqual(neighbors.contextMap.references.map(({name,shape})=>[name,shape.year]),
    [["甘州回鹘",923],["西州回鹘",923],["于阗",923]]);
  assert(neighbors.contextMap.references.every(({shape})=>shape.neighbor));
  assert.deepEqual(embassy.actions.filter(({type})=>type==="route").map(({paths})=>paths[0]),
    [["shazhou","luoyang"],["luoyang","shazhou"]]);
  assert(marriages.actions.some(({paths,until})=>paths?.[0].join()==="shazhou,ganzhou" && until==="两边也结了亲"));
  assert(marriages.actions.some(({paths})=>paths?.[0].join()==="shazhou,khotan"));
  assert.equal(yulin.quote.text,catalog[id].quote.text);
  assert.deepEqual(yulin.actions.filter(({type})=>type==="character").map(({name})=>name),["曹议金","甘州回鹘夫人","曹元德"]);
  assert.deepEqual(mogao.actions.filter(({type})=>type==="character").map(({name})=>name),["翟氏","宋氏"]);
  assert(closing.actions.some(({beat,place})=>beat==="cao-wutai-mural" && place==="mogao"));
  assert.deepEqual(closing.actions.find(({type})=>type==="route").paths,[["taiyuan","wutai","zhenzhou"]]);
  assert.equal(closing.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...action.paths?.flat()||[]].filter(Boolean)) assert(actionPlaceExists(shot,action,place),place);
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-folk-dunhuang-scribes";
  const previous="emotion-fl-cao-yijin";
  const next="guard-five-jianzhou-945";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,hands,colophon,repair,mulian,catalogue,openingCave,collections,closing]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual(opening.storyStrip.steps.map(({name})=>name),["供养人","画工","书手"]);
  assert.deepEqual(hands.actions.filter(({type})=>type==="character").map(({name})=>name),["董保德","张富盈"]);
  assert.equal(colophon.quote.text,catalog[id].quote.text);
  assert(colophon.narration.includes("没写这一卷是哪一年修的") && repair.narration.includes("九三四年的发愿文"));
  assert.deepEqual(repair.actions.filter(({type})=>type==="story-strip").map(({step})=>step),[0,1,2]);
  assert.equal(materialFor(mulian)?.beat,"dunhuang-mulian-scroll");
  assert.deepEqual(catalogue.storyStrip.steps.map(({name})=>name),["敦研345","BD14129","S.3624"]);
  assert(catalogue.actions.some(({note})=>note?.includes("欠三卷")));
  assert(openingCave.actions.some(({place})=>place==="libraryCave"));
  assert.deepEqual(collections.actions.filter(({type})=>type==="journey-inset").map(({to,connect})=>[to,connect]),
    [["london",false],["paris",false]]);
  assert.equal(closing.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,action.from,action.to,...action.paths?.flat()||[]].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="guard-five-jianzhou-945";
  const previous="emotion-folk-dunhuang-scribes";
  const next="civilian-dunhuang-womens-association";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,courts,siege,road,hold,fall,retreat,settlement,closing]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual(opening.lensPlaces,["dunhuang","jinling","jianzhou","quanzhou"]);
  assert.deepEqual(courts.actions.filter(({place})=>place==="fuzhou").map(({owner})=>owner),["min","local"]);
  assert(siege.actions.some(({rings})=>rings?.includes("jianzhou")));
  assert(siege.actions.some(({paths})=>paths?.[0].join()==="quanzhou,jianzhou"));
  assert(road.actions.some(({approach})=>approach) && road.actions.some(({state})=>state==="road-open"));
  assert(hold.quote.text.startsWith("吾世事王氏"));
  assert(fall.actions.some(({place,owner})=>place==="jianzhou" && owner==="nt"));
  assert(fall.narration.includes("有人冻死"));
  assert(retreat.actions.some(({paths})=>paths?.[0].join()==="jianzhou,quanzhou"));
  assert(retreat.narration.includes("回来多少人，都没有写明"));
  assert(settlement.actions.some(({name})=>name==="王崇文"));
  assert.equal(closing.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...action.paths?.flat()||[],...action.rings||[]].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="civilian-dunhuang-womens-association";
  const previous="guard-five-jianzhou-945";
  const next="emotion-horizon-chai-rong";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,people,promise,rules,donors,gifts,closing]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual(opening.lensPlaces,["jianzhou","shazhou"]);
  assert.equal(people.scene.places.shazhou.precision,"region");
  assert.deepEqual(people.actions.filter(({type})=>type==="character").map(({name})=>name),["功德进","侯富子"]);
  assert.equal(promise.quote.text,"遇危则相扶，难则相救。");
  assert.deepEqual(rules.storyStrip.steps.map(({name})=>name),["油一合","白面一斤","粟一斗","送殡"]);
  assert.equal(rules.storyStrip.kind,"charter");
  assert.equal(donors.storyStrip.kind,"ledger");
  assert(donors.actions.some(({name,detail})=>name==="慕容营田" && detail.includes("粟、饼")));
  assert.equal(gifts.storyStrip.kind,"ledger");
  for(const amount of ["三石四斗","八百四十枚","三十合","一百零一丈","三十三束"]){
    assert(gifts.narration.includes(amount) && gifts.actions.some(({note})=>note?.includes(amount)),amount);
  }
  assert.equal(closing.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      if(action.place)assert(actionPlaceExists(shot,action,action.place),action.place);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-horizon-chai-rong";
  const previous="civilian-dunhuang-womens-association";
  const next="emotion-sent-li-yu";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,motive,water,gates,halt,garrison,returnHome,closing]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(previous,storyBranch(library,spine,previous).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length===head.start,id);
  assert.deepEqual(opening.contextMap.references.map(({name})=>name),["后周","辽","北汉","南唐"]);
  assert.equal(motive.quote.text,catalog[id].quote.text);
  assert.deepEqual(water.actions.filter(({paths})=>paths).map(({paths})=>paths[0].join()),[
    "cang,qian","qian,duliu","duliu,yijin",
  ]);
  assert.deepEqual(gates.actions.filter(({owner})=>owner==="zhou").map(({place})=>place),["yijin","waqiao","mo","ying"]);
  assert(gates.actions.some(({paths})=>paths?.[0].join()==="yijin,waqiao"));
  assert.deepEqual(halt.actions.filter(({paths})=>paths).map(({paths})=>paths[0].join()),["waqiao,guan"]);
  assert(halt.actions.some(({place,owner})=>place==="you" && owner==="liao"));
  for(const [name,place] of [["陈思让","waqiao"],["韩令坤","yijin"],["韩通","yijin"]]){
    assert(garrison.actions.some(action=>action.name===name && action.place===place),name);
  }
  assert(garrison.actions.some(({paths})=>paths?.[0].join()==="di,yijin"));
  assert(returnHome.actions.some(({paths})=>paths?.[0].join()==="waqiao,bian"));
  assert(returnHome.actions.some(({name,role})=>name==="柴宗训" && role==="child"));
  assert.equal(closing.optionalFollowup,next);
  assert.equal(closing.listenNext,"emotion-v4-li-yu");
  assert.deepEqual(closing.relatedStories.map(({id})=>id),[closing.listenNext,next]);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...(action.paths?.flat() || []),...(action.rings || [])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

{
  const id="emotion-v4-li-yu";
  const prior="emotion-horizon-chai-rong";
  const alternate="emotion-sent-li-yu";
  const next="guard-medieval-yang-ye";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,fall,northward,life,writing,death,closing]=frames.map(({shot})=>shot);
  const priorEnd=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,priorEnd.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(priorEnd.shot.listenNext,id);
  assert.equal(library.nextStory.get(prior).story_id,alternate);
  assert.equal(library.nextStory.get(alternate).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail.track===head.track && tail.start+tail.length<head.start,id);
  assert.deepEqual(opening.contextMap.references.map(({name})=>name),["北宋","南唐","吴越"]);
  assert(fall.actions.some(({type,places:visible})=>type==="territory-context" && visible.includes("former") && !visible.includes("nt")));
  assert(fall.actions.some(({place,owner})=>place==="jinling" && owner==="song"));
  assert.deepEqual(northward.actions.filter(({paths})=>paths).map(({paths})=>paths[0].join()),["jinling,bian"]);
  assert(life.storyStrip.steps.some(({name})=>name==="看见旧书"));
  assert.equal(writing.quote.text,catalog[id].quote.text);
  assert(writing.actions.some(({type})=>type==="float") && writing.actions.every(({paths})=>!paths));
  assert.deepEqual(death.storyStrip.steps.map(({name})=>name),["徐铉墓志","史书记卒","后出笔记"]);
  assert(death.narration.includes("没有当时的材料可以坐实"));
  assert.equal(closing.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(audio.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},audio.cues)<audio.length,cue);
      }
      for(const place of [action.place,...(action.paths?.flat() || []),...(action.rings || [])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      if(action.paths)assert(action.approximate && action.arrow,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
    }
  }
}

const boyiId="emotion-v4-boyi-shuqi";
const boyi=storyBranch(library,spine,boyiId).frames;
assert.equal(spine.forStory.get(boyiId).id,biganId);
assert.equal(boyi.length,5);
assert.equal(boyi[2].shot.next_map,"zhou-west");
assert.deepEqual(boyi[0].shot.initialTerritories,["late-shang-core","early-zhou-core","guzhu-region"]);
assert(boyi[0].shot.contextMap.references.find(site=>site.place==="guzhu-region").approximate);
assert(boyi[2].shot.nextTerritories.includes("western-zhou-fenghao"));
assert(!boyi[2].shot.nextTerritories.includes("late-shang-core"));
assert.equal(boyi[3].shot.actions.some(action=>action.paths),false,"首阳山地望并列，未绘退隐路线");
assert.equal(boyi[4].shot.quote.text,catalog[boyiId].quote.text);
for(const {shot,order} of boyi){
  const record=episodeAudio.shots.get(voiceKey(boyiId,order));
  assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const locations=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
    assert(locations.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(record.cues.some(line=>line.text.includes(action.cue)),action.cue);
    if(action.paths) assert(action.approximate && action.arrow,shot.heading);
    assert(cueStart(action,record.cues)<record.length,shot.heading);
  }
}
assert(chronologyPreview(library.chapters).find(frame=>frame.unit.key==="summary-pre-qin").shot.related
  .some(([id])=>id===boyiId),"商周易代概览可以打开伯夷与叔齐");

const zhaoWangId="emotion-v4-zhou-zhaowang";
const zhaoWang=storyBranch(library,spine,zhaoWangId).frames;
assert.equal(spine.forStory.get(zhaoWangId).id,biganId);
assert.equal(boyi.at(-1).shot.relatedStories[0].id,zhaoWangId);
assert(chronologyPreview(library.chapters).some(frame=>frame.unit.key==="summary-pre-qin" &&
  frame.shot.related?.some(([id])=>id===zhaoWangId)),"西周概况可打开周昭王南征");
assert.equal(zhaoWang.length,6);
assert.deepEqual(zhaoWang.slice(0,5).map(frame=>frame.shot.map),Array(5).fill("zhou-west"));
assert.equal(zhaoWang[1].shot.actions.find(action=>action.type==="route").approximate,true);
assert.equal(zhaoWang[2].shot.actions.find(action=>action.type==="river-feature").river,"Han");
assert(zhaoWang[1].shot.initialTerritories.includes("western-zhou-zeng"));
assert(zhaoWang[1].shot.contextMap.references.find(site=>site.place==="jing-chu-direction").pointOnly);
assert(zhaoWang[5].shot.initialTerritories.includes("spring-qi"));
assert.equal(zhaoWang[4].shot.actions.some(action=>action.paths || action.traveler),false,"胶船一说只有文献提示");
assert.equal(zhaoWang[5].shot.quote.text,catalog[zhaoWangId].quote.text);
for(const {shot,order} of zhaoWang){
  const record=episodeAudio.shots.get(voiceKey(zhaoWangId,order));
  assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const locations=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
    assert(locations.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(record.cues.some(line=>line.text.includes(action.cue)),action.cue);
    assert(cueStart(action,record.cues)<record.length,shot.heading);
  }
}

const yuDingId="emotion-v4-yu-ding-soldiers";
const yuDing=storyBranch(library,spine,yuDingId).frames;
assert.equal(spine.forStory.get(yuDingId).id,biganId);
assert.equal(zhaoWang.at(-1).shot.relatedStories[0].id,yuDingId);
assert(chronologyPreview(library.chapters).some(frame=>frame.unit.key==="summary-pre-qin" &&
  frame.shot.related?.some(([id])=>id===yuDingId)),"西周概况可打开禹鼎");
assert.equal(yuDing.length,6);
assert(yuDing[0].shot.initialTerritories.includes("western-zhou-fenghao"));
assert(yuDing[0].shot.contextMap.references.find(site=>site.place==="e-bronze-region").approximate);
assert(yuDing[2].shot.actions.filter(action=>action.paths).every(action=>action.approximate));
const footmen=yuDing[3].shot.actions.find(action=>action.type==="tally");
assert.deepEqual([footmen.total,footmen.count,footmen.perDot],[1000,1000,100]);
assert.equal(yuDing[3].shot.quote.text,catalog[yuDingId].quote.text);
assert.equal(yuDing.at(-1).shot.map,"today");
const yuRecordings=yuDing.map(({order})=>episodeAudio.shots.get(voiceKey(yuDingId,order)));
assert([0,yuDing.length].includes(yuRecordings.filter(Boolean).length),"禹鼎音轨到齐后再发布");
for(const {shot,order} of yuDing){
  const record=yuRecordings[order];
  if(record) assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const locations=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
    assert(locations.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(shot.spoken.some(line=>line.text.includes(action.cue)),action.cue);
    assert(cueStart(action,record?.cues || [])<(record?.length ?? shot.time),shot.heading);
  }
}

const shaoGongId="emotion-v4-shao-gong";
const shaoGong=storyBranch(library,spine,shaoGongId).frames;
assert.equal(spine.forStory.get(shaoGongId).id,biganId);
assert.equal(yuDing.at(-1).shot.relatedStories[0].id,shaoGongId);
assert(chronologyPreview(library.chapters).some(frame=>frame.unit.key==="summary-pre-qin" &&
  frame.shot.related?.some(([id])=>id===shaoGongId)),"西周概况可打开召公护太子");
assert.equal(shaoGong.length,6);
assert(shaoGong.every(({shot})=>shot.map==="zhou-west" &&
  ["western-zhou-fenghao","western-zhou-luoyi","western-zhou-jin"].every(place=>shot.initialTerritories.includes(place))));
const exile=shaoGong[2].shot.actions.find(action=>action.type==="route");
assert(exile.approximate && exile.arrow && exile.traveler);
assert.deepEqual(exile.paths,[["fenghao","zhi"]]);
assert.deepEqual(shaoGong[3].shot.quote,catalog[shaoGongId].quote);
assert(!shaoGong[3].shot.actions.some(action=>action.paths),"围宅确址未详");
assert(shaoGong[4].shot.sources.some(([title])=>title.includes("《系年》")));
const shaoRecordings=shaoGong.map(({order})=>episodeAudio.shots.get(voiceKey(shaoGongId,order)));
assert([0,shaoGong.length].includes(shaoRecordings.filter(Boolean).length),"召公音轨到齐后再发布");
for(const {shot,order} of shaoGong){
  const record=shaoRecordings[order];
  if(record) assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const locations=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
    assert(locations.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(shot.spoken.some(line=>line.text.includes(action.cue)),action.cue);
    assert(cueStart(action,record?.cues || [])<(record?.length ?? shot.time),shot.heading);
  }
}

const xianGaoId="emotion-folk-xian-gao";
const xianGao=storyBranch(library,spine,xianGaoId).frames;
assert.equal(shaoGong.at(-1).shot.relatedStories[0].id,xianGaoId);
assert(chronologyPreview(library.chapters).some(frame=>frame.unit.key==="summary-pre-qin" &&
  frame.shot.related?.some(([id])=>id===xianGaoId)),"春秋概况可打开弦高");
assert.equal(xianGao.length,6);
assert.equal(xianGao[0].shot.map,"zhou-west");
assert.equal(xianGao[0].shot.next_map,"zhou");
for(const place of ["xian-qin","spring-jin","xian-zheng"]){
  assert(xianGao[0].shot.nextTerritories.includes(place));
  assert(xianGao.slice(1).every(({shot})=>shot.initialTerritories.includes(place)),place);
}
const east=xianGao[1].shot.actions.find(action=>action.beat==="xian-east" && action.type==="route");
const warning=xianGao[2].shot.actions.find(action=>action.beat==="xian-warning" && action.type==="route");
const west=xianGao[4].shot.actions.find(action=>action.beat==="xian-west" && action.type==="route");
assert.deepEqual([east,warning,west].map(action=>action.paths[0]),
  [["yong","luoyi","hua"],["hua","zheng"],["hua","xiao"]]);
assert([east,warning,west].every(action=>action.approximate && action.arrow && action.traveler));
assert.deepEqual(xianGao[2].shot.quote,catalog[xianGaoId].quote);
assert(xianGao[2].shot.sources.some(([title])=>title.includes("《吕氏春秋·悔过》")));
const xianRecordings=xianGao.map(({order})=>episodeAudio.shots.get(voiceKey(xianGaoId,order)));
assert([0,xianGao.length].includes(xianRecordings.filter(Boolean).length),"弦高音轨到齐后再发布");
for(const {shot,order} of xianGao){
  const record=xianRecordings[order];
  if(record) assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const locations=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
    assert(locations.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(shot.spoken.some(line=>line.text.includes(action.cue)),action.cue);
    assert(cueStart(action,record?.cues || [])<(record?.length ?? shot.time),shot.heading);
  }
}

const orphanId="emotion-v4-zhao-orphan";
const orphan=storyBranch(library,spine,orphanId).frames;
assert.equal(xianGao.at(-1).shot.relatedStories[0].id,orphanId);
assert(chronologyPreview(library.chapters).some(frame=>frame.unit.key==="summary-pre-qin" &&
  frame.shot.related?.some(([id])=>id===orphanId)),"春秋概况可打开赵氏孤儿");
assert.deepEqual(orphan.map(({shot})=>shot.map),["zhou","zhou","zhou","zhou","dadu","today"]);
assert(orphan.slice(0,4).every(({shot})=>shot.initialTerritories.includes("spring-jin")));
assert.equal(orphan[2].shot.quote.text,catalog[orphanId].quote.text);
assert.deepEqual(orphan[4].shot.actions.filter(action=>action.type==="person-chain").map(({active})=>active),[0,1,2]);
assert(orphan.at(-1).shot.actions.some(action=>action.place==="cangshan" && action.tone==="tradition"));
assert(orphan.slice(0,-1).every(({shot})=>shot.actions.every(action=>action.place!=="cangshan")));
assert(orphan.every(({shot})=>shot.actions.every(action=>!action.paths)),"藏山只标后世传说位置");
const orphanVoice=orphan.map(({order})=>episodeAudio.shots.get(voiceKey(orphanId,order)));
assert([0,orphan.length].includes(orphanVoice.filter(Boolean).length),"赵氏孤儿音轨到齐后再发布");
for(const {shot,order} of orphan){
  const record=orphanVoice[order];
  if(record) assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const locations=[action.place,...(action.places||[])].filter(Boolean);
    assert(locations.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(shot.spoken.some(line=>line.text.includes(action.cue)),action.cue);
    assert(cueStart(action,record?.cues || [])<(record?.length ?? shot.time),shot.heading);
  }
}

const qiLiangWifeId="civilian-spring-qi-liang-wife";
const qiLiangWife=storyBranch(library,spine,qiLiangWifeId).frames;
assert.equal(orphan.at(-1).shot.relatedStories[0].id,qiLiangWifeId);
assert(chronologyPreview(library.chapters).some(frame=>frame.unit.key==="summary-pre-qin" &&
  frame.shot.related?.some(([id])=>id===qiLiangWifeId)),"春秋概况可打开杞梁妻");
assert.deepEqual(qiLiangWife.map(({shot})=>shot.map),["zhou","zhou","zhou","zhou","tang-retreat","today"]);
assert(qiLiangWife.slice(0,4).every(({shot})=>["spring-qi","qiliang-ju"].every(place=>shot.initialTerritories.includes(place))));
const attack=qiLiangWife[1].shot.actions.find(({type})=>type==="route");
const homeward=qiLiangWife[2].shot.actions.find(({type})=>type==="route");
assert.deepEqual([attack,homeward].map(action=>action.paths[0]),[["qiBearing","ju"],["ju","linzi"]]);
assert([attack,homeward].every(action=>action.approximate && action.arrow && action.traveler));
assert(qiLiangWife.slice(3).every(({shot})=>shot.actions.every(action=>!action.paths)),"后世写本与传说地只定位");
assert.deepEqual(qiLiangWife[3].shot.actions.filter(action=>action.type==="person-chain").map(({active})=>active),[0,1,2]);
assert(!qiLiangWife.some(({shot})=>shot.quote),"现有故事库未配置本篇原声");
const qiLiangVoice=qiLiangWife.map(({order})=>episodeAudio.shots.get(voiceKey(qiLiangWifeId,order)));
assert([0,qiLiangWife.length].includes(qiLiangVoice.filter(Boolean).length),"杞梁妻音轨到齐后再发布");
for(const {shot,order} of qiLiangWife){
  const record=qiLiangVoice[order];
  if(record) assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const locations=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
    assert(locations.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(shot.spoken.some(line=>line.text.includes(action.cue)),action.cue);
    assert(cueStart(action,record?.cues || [])<(record?.length ?? shot.time),shot.heading);
  }
}

const confuciusId="emotion-fl-confucius";
const confucius=storyBranch(library,spine,confuciusId).frames;
assert.equal(qiLiangWife.at(-1).shot.relatedStories[0].id,confuciusId);
assert(chronologyPreview(library.chapters).some(frame=>frame.unit.key==="summary-pre-qin" &&
  frame.shot.related?.some(([id])=>id===confuciusId)),"春秋概况可打开孔子周游列国");
assert.deepEqual(confucius.map(({shot})=>shot.map),["zhou","zhou","zhou","zhou","zhou","zhou","today"]);
assert(confucius.slice(0,6).every(({shot})=>["spring-lu","spring-qi"].every(place=>shot.initialTerritories.includes(place))));
const journeys=confucius.flatMap(({shot})=>shot.actions.filter(action=>action.paths));
assert.deepEqual(journeys.map(({paths})=>paths[0]),[
  ["qufu","weidu"],["weidu","caodu","songdu"],["songdu","zhengdu"],["zhengdu","chendu"],["weidu","qufu"],
]);
assert(journeys.every(action=>action.approximate&&action.arrow&&action.traveler));
assert(confucius.slice(3,5).every(({shot})=>shot.actions.every(action=>!action.paths)),"绝粮处和赴楚行程未实定");
assert.deepEqual(confucius[3].shot.quote,catalog[confuciusId].quote);
const confuciusVoice=confucius.map(({order})=>episodeAudio.shots.get(voiceKey(confuciusId,order)));
assert([0,confucius.length].includes(confuciusVoice.filter(Boolean).length),"孔子音轨到齐后再发布");
for(const {shot,order} of confucius){
  const record=confuciusVoice[order];
  if(record) assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const locations=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
    assert(locations.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(shot.spoken.some(line=>line.text.includes(action.cue)),action.cue);
    if(action.until) assert(shot.spoken.some(line=>line.text.includes(action.until)),action.until);
    assert(cueStart(action,record?.cues || [])<(record?.length ?? shot.time),shot.heading);
  }
}

const yurangId="emotion-v3-yurang-houying";
const yurang=storyBranch(library,spine,yurangId).frames;
assert.equal(confucius.at(-1).shot.relatedStories[0].id,wuZixuId);
assert.equal(wuBranch.at(-1).shot.relatedStories[0].id,yurangId);
assert.equal(yurang.at(-1).shot.relatedStories[0].id,shangYangId);
assert(chronologyPreview(library.chapters).some(frame=>frame.unit.key==="summary-pre-qin" &&
  frame.shot.related?.some(([id])=>id===yurangId)),"三家分晋的概览可打开豫让、侯嬴与朱亥");
assert.deepEqual(yurang.map(({shot})=>shot.map),["jin-before","jin-before","jin-before","jin-before","qin-before","qin-before","qin-before","qin-before"]);
assert.equal(yurang[3].shot.next_map,"jin-after");
assert.deepEqual(yurang[3].shot.initialTerritories,["jin-polity"]);
assert.deepEqual(yurang[3].shot.nextTerritories,["split-han","split-zhao","split-wei"]);
assert.deepEqual(yurang[1].shot.quote,catalog[yurangId].quote);
assert(yurang.slice(1,3).every(({shot})=>shot.actions.every(action=>!action.paths)),"两次相遇未实定路线");
const reliefRoutes=yurang.slice(4,7).flatMap(({shot})=>shot.actions.filter(action=>action.paths));
assert.deepEqual(reliefRoutes.map(({paths})=>paths[0]),[
  ["daliang","ye"],["daliang","ye"],["ye","handan"],["handan","ye","daliang"],
]);
assert(reliefRoutes.every(action=>action.approximate&&action.arrow&&action.traveler));
for(const {shot,order} of yurang){
  const record=episodeAudio.shots.get(voiceKey(yurangId,order));
  assert(record,shot.heading);
  assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  for(const action of shot.actions){
    const points=[action.place,...(action.places||[]),...(action.paths?.flat()||[]),...(action.rings||[])].filter(Boolean);
    assert(points.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
    if(action.cue) assert(record.cues.some(line=>line.text.includes(action.cue)),action.cue);
    if(action.until) assert(record.cues.some(line=>line.text.includes(action.until)),action.until);
    assert(cueStart(action,record.cues,true)<record.length,shot.heading);
  }
}

const newPreQin = [
  ["emotion-v4-niulang-zhinu",3,"emotion-v4-yu-ding-soldiers"],
  ["emotion-v4-jingwei",3,"emotion-v4-kuafu"],
  ["emotion-v4-kuafu",3,"emotion-exp-lianpo"],
  ["emotion-exp-lianpo",4,"qu-yuan-poetry"],
  ["qu-yuan-poetry",4,"emotion-v4-bai-qi"],
  ["emotion-v4-bai-qi",4,"perspective-dujiangyan"],
  ["perspective-dujiangyan",4,liMuId],
  ["jing-ke-qin",4,qinLetterId],
];
for(const [id,count,next] of newPreQin){
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,count,id);
  assert.equal(frames.at(-1).shot.relatedStories[0].id,next,id);
  const isLegend=catalog[id].evidence==="legend";
  const originals=frames.flatMap(({shot})=>shot.spoken.filter(line=>line.kind==="quote"));
  assert.deepEqual(originals.map(({text})=>text),[catalog[id].quote.text],id);
  for(const {order,shot} of frames){
    const row=episodeAudio.shots.get(voiceKey(id,order));
    assert(row&&shot.sources.length>=2,id+"/"+order);
    assert.deepEqual(row.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    if(isLegend)assert(shot.evidenceLabel.includes("神话")&&!shot.actions.some(action=>action.paths),shot.heading);
    assert(shot.actions.some(({beat})=>beat),shot.heading);
    for(const action of shot.actions){
      const points=[action.place,...(action.places||[]),...(action.paths?.flat()||[]),...(action.rings||[])].filter(Boolean);
      assert(points.every(place=>actionPlaceExists(shot,action,place)),shot.heading);
      assert(!action.paths||action.approximate,shot.heading);
      if(action.cue)assert(row.cues.some(cue=>cue.text.includes(action.cue)),action.cue);
      if(action.until)assert(row.cues.some(cue=>cue.text.includes(action.until)),action.until);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
}
const preQinStories=[...library.byStory.values()].map(unit=>unit.story).filter(story=>story.chapter_id==="pre-qin");
assert.equal(preQinStories.length,21);
for(const story of preQinStories){
  const frames=storyBranch(library,spine,story.story_id).frames;
  assert(frames.length>=3&&frames.every(({order})=>episodeAudio.shots.has(voiceKey(story.story_id,order))),story.story_id);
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
  yizhou[2].actions.filter(action=>action.type==="break").at(-1),
].map(action=>cueStart(action,disruption.cues));
assert(departure>disruption.cues[0].start&&departure<breakup&&breakup<loss&&loss<disruption.length);
assert.deepEqual(yizhou[2].actions.find(action=>action.traveler==="garrison").paths[0],
  ["anxi","dunhuang","ganzhou","longyou","fengxiang"]);
const cityLosses=yizhou[2].actions.filter(action=>["lost-liang","lost-gan","lost-su","lost-gua"].includes(action.beat));
assert.deepEqual(cityLosses.map(action=>action.place),["liangzhou","ganzhou","suzhou","guazhou"]);
assert(cityLosses.every((action,i)=>!i||cueStart(cityLosses[i-1],disruption.cues)<cueStart(action,disruption.cues)));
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
assert.deepEqual([wide,...feature.frames].map(frame=>frame.shot),yizhou);
assert.equal(feature.frames[0].shot.physical_map,true);
assert(yizhou[0].lensPlaces.includes("changan")&&yizhou[0].lensPlaces.includes("yizhou"));
assert.deepEqual(yizhou[0].actions.filter(action=>action.type==="focus").map(action=>[action.beat,action.place]),
  [["capital","changan"],["hexi-guard","liangzhou"],["appointment","yizhou"],["modern-hami","yizhou"]]);
assert.equal(yizhou[3].actions.find(action=>action.tone==="attempt").paths.length,2);
assert(yizhou[3].physical_map,"孤城镜头不得用较晚疆域覆盖当时的驻军");
assert(yizhou[5].actions.some(action=>action.paths?.some(path=>path.join("/")==="northPass/changan")));
assert.deepEqual(yizhou[5].actions.filter(action=>action.type==="focus").map(action=>action.beat),
  ["dispatch-out","borrow-route","dispatch-arrived","death-reported","posthumous-title"]);
assert.deepEqual(hexi.handoff.frames.map(frame=>frame.shot.orientation.when),
  ["781—784年 · 两镇的去留","790—791年 · 北庭败后","八世纪末至848年 · 沙州","849年 · 唐宣宗大中三年","851年 · 唐宣宗大中五年",
    "咸通年间及其后","904—907年 · 唐末","907—959年 · 五代"]);
assert(hexi.handoff.frames[1].shot.actions.some(action=>action.paths?.some(path=>path.join("/")==="beiting/xizhou")));
assert(hexi.handoff.frames[2].shot.actions.some(action=>action.place==="mogao"&&action.beat==="hongbian"));
assert(hexi.handoff.frames.at(-2).shot.actions.some(action=>action.place==="bianzhou"&&action.beat==="tang-ends"));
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
const liuGroup=spine.forStory.get(liuYuId);
const liuBranch=storyBranch(library,spine,liuYuId).frames;
const liuMain=[...liuGroup.entry.frames,...spine.units[liuGroup.entry.index+1].frames,...liuGroup.handoff.frames];
assert.deepEqual(liuMain.map(frame=>frame.shot),liuBranch.map(frame=>frame.shot));
assert.equal(liuGroup.entry.index,zuGroup.handoff.index+1);
const [map416,northern416,western416,march,enter,fathers,leave,split,evacuate,liuLoss]=liuBranch.map(frame=>frame.shot);
assert.equal(map416.initialTerritories.includes("qin"),true);
assert(map416.spoken.some(line=>line.text.includes("前秦的苻坚")&&line.text.includes("姚氏的秦叫作后秦")));
assert(map416.actions.some(action=>action.place==="tongwan"&&action.title.includes("赫连夏")));
assert.deepEqual(map416.mapGuide.places.map(place=>place.label),["建康","后秦","赫连夏"]);
const polityIntroductions = [
  [map416,"东晋","jiankang"],[map416,"后秦","changan"],[map416,"赫连夏","tongwan"],
  [northern416,"北魏","pingcheng"],[northern416,"北燕","helong"],[northern416,"柔然","rouran"],
  [western416,"西秦","fuhan"],[western416,"北凉","guzang"],[western416,"西凉","jiuquan"],
  [western416,"吐谷浑","tuyuhun"],[western416,"仇池","chouchi"],
];
for(const [shot,name,place] of polityIntroductions){
  assert(shot.spoken.some(line=>line.text.includes(name)),name);
  assert(shot.actions.some(action=>action.type==="focus"&&action.place===place&&action.title.includes(name)),name);
}
assert.deepEqual(northern416.mapGuide.places.map(place=>place.label),["北魏","北燕","柔然"]);
assert.deepEqual(western416.mapGuide.places.map(place=>place.label),["西秦","北凉","西凉","吐谷浑","仇池"]);
assert(western416.actions.some(action=>action.paths?.[0]?.join("/") === "luoyang/changan"));
assert(liuLoss.spoken.some(line=>line.text.includes("刘裕在建康代晋建宋")));
assert(liuLoss.spoken.some(line=>line.text.includes("赵匡胤才建立北宋")));
assert(liuLoss.actions.some(action=>action.place==="jiankang"&&action.title.includes("刘宋定都建康")));
assert(liuLoss.mapGuide.places.some(place=>place.label==="刘宋"));
assert(march.actions.some(action=>action.traveler==="supply"&&action.paths[0][0]==="hongnong"));
assert(enter.actions.some(action=>action.traveler==="boat"&&action.paths[0].at(-1)==="weiBridge"));
const change=enter.actions.find(action=>action.type==="territory-context");
assert.equal(change.cue,"姚泓投降");
assert(!change.places.includes("qin")&&change.places.includes("jinAfter"));
assert(fathers.actions.some(action=>action.type==="bearing"&&action.direction.includes("盼往西")));
assert(!fathers.actions.some(action=>action.type==="route"));
assert.equal(fathers.actions.find(action=>action.type==="float").text,"「"+fathers.spoken.find(line=>line.kind==="quote").text+"」");
assert(leave.actions.some(action=>action.traveler==="column"&&action.paths[0].at(-1)==="pengcheng"));
assert(leave.actions.some(action=>action.type==="person-chain"&&action.rows[action.active].name==="刘义真"));
assert(split.actions.some(action=>action.direction?.includes("夏军向南")));
assert(evacuate.actions.some(action=>action.traveler==="refugees"&&action.paths[0].at(-1)==="qingni"));
assert(evacuate.actions.some(action=>action.type==="focus"&&action.title.includes("段宏")));
assert.equal(liuLoss.initialTerritories.length,0);
assert(liuLoss.actions.some(action=>action.title?.includes("长安归夏")));
for(const [frames,timing] of [[liuMain,audio],[liuBranch,episodeAudio]]){
  for(const frame of frames){
    const {actions,stageBeats,spoken,scene,heading}=frame.shot;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),spoken,heading);
    assert(stageBeats.every(({beat})=>actions.some(action=>action.beat===beat)),heading);
    for(const action of actions){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert([action.place,...action.places||[],...action.paths?.flat()||[]].filter(Boolean)
        .every(place=>scene.places[place]),heading);
      assert(cueStart(action,record.cues)<record.length,heading);
      if(action.direction)assert(action.approximate&&action.arrow,action.direction);
    }
  }
}
const travelGroup=spine.forStory.get(xuanzangId);
const travelBranch=storyBranch(library,spine,xuanzangId).frames;
const travelMain=[...travelGroup.entry.frames,...spine.units[travelGroup.entry.index+1].frames,...travelGroup.handoff.frames];
assert.equal(travelGroup.chapter.id,"sui-tang-five");
assert.equal(spine.units[travelGroup.handoff.index+1].group.id,"city-changshan");
assert.deepEqual(travelMain.map(frame=>frame.shot),travelBranch.map(frame=>frame.shot));
const [songQi,splitWei,suiUnion,tangFounding,gateExit,gobiPass,tianshan,centralAsia,nalanda,returnEast,returnBooks]=travelBranch.map(f=>f.shot);
assert(songQi.actions.some(action=>action.places?.includes("liuSong")&&action.places?.includes("wei450")));
assert(splitWei.actions.some(action=>action.places?.includes("eastWei")&&action.places?.includes("westWei")));
assert(splitWei.actions.some(action=>action.places?.includes("unitedZhou")&&!action.places?.includes("northQi")));
assert(suiUnion.actions.some(action=>action.places?.join()==="sui"&&action.cue==="陈朝结束"));
assert(tangFounding.actions.some(action=>action.direction?.includes("晋阳至大兴")));
assert(gateExit.people.some(person=>person.name.includes("慧威"))&&gateExit.people.some(person=>person.name.includes("李昌")));
assert(gobiPass.actions.some(action=>action.direction?.includes("折向东")));
assert(gobiPass.actions.some(action=>action.direction?.includes("重新往西")));
assert.equal(gobiPass.actions.find(action=>action.type==="float").text,"「"+gobiPass.spoken.find(line=>line.kind==="quote").text+"」");
assert(tianshan.actions.some(action=>action.paths?.flat().includes("lingshan")));
assert(centralAsia.actions.some(action=>action.paths?.flat().includes("iron")));
assert(nalanda.people.some(person=>person.name==="戒贤"));
assert(returnEast.actions.some(action=>action.traveler==="cargo"&&action.paths?.flat().includes("khotan")));
assert(returnBooks.actions.some(action=>action.title?.includes("657部")));
for(const [frames,timing] of [[travelMain,audio],[travelBranch,episodeAudio]]){
  for(const frame of frames){
    const {actions,stageBeats,spoken,scene,heading}=frame.shot;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),spoken,heading);
    assert(stageBeats.every(({beat})=>actions.some(action=>action.beat===beat)),heading);
    for(const action of actions){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert([action.place,...action.places||[],...action.paths?.flat()||[]].filter(Boolean)
        .every(place=>scene.places[place]),heading);
      assert(cueStart(action,record.cues)<record.length,heading);
      if(action.direction)assert(action.approximate&&action.arrow,action.direction);
    }
  }
}
const citiesGroup=spine.forStory.get(suiyangId);
const citiesBranch=storyBranch(library,spine,suiyangId).frames;
const citiesMain=[...citiesGroup.entry.frames,...spine.units[citiesGroup.entry.index+1].frames,...citiesGroup.handoff.frames];
const changshanBranch=storyBranch(library,spine,changshanId).frames;
assert.equal(citiesGroup.id,changshanId);
assert.equal(citiesGroup.entry.index,travelGroup.handoff.index+1);
assert.equal(spine.units[citiesGroup.handoff.index+1].group.id,"emotion-fl-yuan-guangting");
assert.deepEqual(citiesMain.slice(1,-1).map(frame=>frame.shot),citiesBranch.slice(1,-1).map(frame=>frame.shot));
assert.deepEqual(changshanBranch.slice(0,-1).map(f=>f.shot),citiesMain.slice(0,4).map(f=>f.shot));
assert(citiesBranch[0].shot.spoken[0].text.startsWith("马嵬"));
assert.equal(citiesBranch.at(-1).shot.relatedStories[0].id,"emotion-ed-nan-jiyun");
const [commands,advanceAn,resistance,fallChangshan,refugeesYan,twoFronts,joinSuiyang,askLinhuai,returnNingling,fallSuiyang,remember]=citiesBranch.map(f=>f.shot);
assert(["fanyang","pinglu","taiyuan"].every(id=>commands.actions.some(action=>action.place===id)));
assert(advanceAn.actions.some(action=>action.paths?.[0].includes("lingchang")&&action.direction?.includes("黄河")));
assert(resistance.actions.some(action=>action.paths?.[0].at(-1)==="taiyuan"&&action.traveler==="letter"));
assert(fallChangshan.actions.some(action=>action.paths?.[0].includes("jingxing")&&action.direction?.includes("收复常山")));
assert(refugeesYan.people.some(person=>person.name==="颜泉明"));
assert(twoFronts.actions.some(action=>action.title?.includes("潼关失守")));
assert(joinSuiyang.people.some(person=>person.name==="陆家姑"));
assert(askLinhuai.people.some(person=>person.name==="南霁云"));
assert(askLinhuai.actions.some(action=>action.place==="linhuai"&&action.title.includes("没有发兵")));
assert(askLinhuai.actions.some(action=>action.type==="float"&&action.text==="「"+askLinhuai.spoken.find(line=>line.kind==="quote").text+"」"));
assert(returnNingling.actions.some(action=>action.paths?.[0]?.join("/")==="ningling/suiyang"));
assert(fallSuiyang.spoken.some(line=>line.text.includes("张巡杀了自己的侍妾")));
assert(fallSuiyang.actions.some(action=>action.place==="yanshi"&&action.title.includes("遇害")));
assert(remember.people.some(person=>person.name==="于嵩"));
{
  const id="emotion-ed-nan-jiyun";
  const next="guard-medieval-two-capitals";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,breakout,meal,decision,returning,fall,memory]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(suiyangId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const [prior,following] of [["emotion-v4-mawei",suiyangId],[suiyangId,id]]){
    const last=storyBranch(library,spine,prior).frames.at(-1);
    const tail=episodeAudio.shots.get(voiceKey(prior,last.order));
    const head=episodeAudio.shots.get(voiceKey(following,0));
    assert(tail.track===head.track && tail.start+tail.length===head.start,prior);
  }
  assert(opening.actions.some(action=>action.name==="南霁云" && action.place==="suiyang"));
  assert(breakout.actions.some(action=>action.paths?.[0].join()==="suiyang,linhuai" && action.traveler==="rider"));
  assert.equal(meal.quote.text,catalog[id].quote.text);
  assert(meal.actions.some(action=>action.type==="city-control" && action.label.includes("未发援兵")));
  assert(decision.actions.some(action=>action.paths?.[0].join()==="linhuai,ningling" && action.traveler==="rider"));
  assert(decision.actions.some(action=>action.name==="廉坦" && action.place==="ningling"));
  assert(returning.actions.some(action=>action.paths?.[0].join()==="ningling,suiyang" && action.traveler==="column"));
  assert.deepEqual(returning.actions.filter(action=>action.type==="tally").map(({place,count})=>[place,count]),[["ningling",3000],["suiyang",1000]]);
  assert.deepEqual(fall.actions.filter(action=>action.type==="city-control").map(action=>action.owner),["tang","yan"]);
  assert.equal(memory.relatedStories[0].id,next);
  assert.deepEqual(memory.actions.filter(action=>action.type==="story-strip").map(action=>action.step),[0,1,2]);
  for(const {shot,order} of frames){
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...action.paths?.flat()||[],...action.rings||[]].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      if(action.direction)assert(action.arrow && action.approximate,action.direction);
    }
  }
}
for(const [frames,timing] of [[citiesMain,audio],[citiesBranch,episodeAudio],[changshanBranch,episodeAudio]]){
  for(const frame of frames){
    const {actions,stageBeats,spoken,scene,heading}=frame.shot;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),spoken,heading);
    assert(stageBeats.every(({beat})=>actions.some(action=>action.beat===beat)),heading);
    const scheduled=actions.flatMap(action=>[action,...Object.values(action.states || {})]);
    for(const action of scheduled){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert([action.place,...action.places||[],...action.paths?.flat()||[],...action.rings||[]].filter(Boolean)
        .every(place=>scene.places[place]),heading);
      assert(cueStart(action,record.cues)<record.length,heading);
      if(action.direction)assert(action.approximate&&action.arrow,action.direction);
    }
  }
}
const featuredPeople=new Set([liMuGroup.id,qinLetterGroup.id,suWuGroup.id,gengGroup.id,jiGroup.id,zuGroup.id,liuGroup.id,travelGroup.id,citiesGroup.id]);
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
for(const [storyId,originalOrder,name] of [[gengGongId,4,"范羌"],[hexi.story,2,"郭昕"]]){
  const frame=spine.frames.find(frame=>frame.unit.kind==="feature" && frame.unit.key===storyId && frame.shot.originalOrder===originalOrder);
  assert(frame?.shot.people?.some(person=>person.name===name),name);
}
const luoyangGroup=spine.forStory.get(luoyangId);
assert.equal(spine.units[hexi.handoff.index+1].group.id,luoyangId);
const luoyangBranch=storyBranch(library,spine,luoyangId).frames;
const luoyangMain=[...luoyangGroup.entry.frames,...spine.units[luoyangGroup.entry.index+1].frames,...luoyangGroup.handoff.frames];
assert.deepEqual(luoyangMain.map(frame=>frame.shot),luoyangBranch.map(frame=>frame.shot));
const [liangMap,southMap,ruins,recruit,neighborHelp,rebuild,luoyangMemory,jinling]=luoyangMain.map(frame=>frame.shot);
assert(liangMap.actions.some(action=>action.place==="shazhou"));
assert.equal(liangMap.next_map,"five-dynasties");
assert.deepEqual(southMap.actions.filter(action=>action.type==="focus").map(action=>action.place),
  ["chengdu","jiangling","jiangdu","hangzhou","fuzhou","changsha","guangzhou"]);
assert(ruins.orientation.when.includes("887年")&&ruins.people.some(person=>person.name==="张全义"));
assert(ruins.actions.some(action=>action.paths?.[0].join("/") === "heyang/luoyang"));
assert.deepEqual(recruit.actions.find(action=>action.traveler==="refugees").paths.map(path=>path.at(-1)),["xinan","yanshi","dengfeng"]);
assert(recruit.actions.filter(action=>action.traveler).every(action=>action.approximate));
assert(neighborHelp.actions.some(action=>action.traveler==="ox"&&action.direction==="邻里把牛牵来"));
assert(rebuild.actions.some(action=>action.beat==="later-tang-capital"));
assert(luoyangMemory.people.some(person=>person.name==="张齐贤"));
assert.equal(jinling.next_map,"song-before");
const followup=spine.units[luoyangGroup.handoff.index+1];
assert.equal(followup.key,liYuId);
assert.equal(followup.group,luoyangGroup);
assert(followup.storyModule);
assert.equal(spine.units[followup.index+1].key,"sui-tang-five-end");
const liYuBranch=storyBranch(library,spine,liYuId).frames;
assert.deepEqual(followup.frames.map(frame=>frame.shot),liYuBranch.map(frame=>frame.shot));
const [jiangBoundary,summons,advance,jiangRelief,cityWaiting,surrender,lyric,yanyun]=followup.frames.map(frame=>frame.shot);
assert.equal(jiangBoundary.map,"song-before");
assert.equal(jiangBoundary.physical_map,false);
assert.equal(jiangBoundary.actions.find(action=>action.beat==="river-border").place,"yangzhou");
assert(summons.actions.some(action=>action.paths?.[0].join("/")==="bianjing/jinling"));
assert(advance.actions.some(action=>action.paths?.[0].at(-1)==="caishi"&&action.traveler==="boat"));
assert(advance.actions.some(action=>action.paths?.[0].join("/")==="hangzhou/changzhou/runzhou/jinling"));
assert(jiangRelief.actions.some(action=>action.paths?.[0].join("/")==="hongzhou/hukou/wankou"));
assert(jiangRelief.actions.some(action=>action.paths?.[0].join("/")==="jinling/bianjing"));
assert(cityWaiting.actions.some(action=>action.beat==="shortage")&&cityWaiting.actions.some(action=>action.beat==="exam"));
assert(surrender.actions.some(action=>action.paths?.[0].join("/")==="jinling/bianjing"));
assert(lyric.spoken.some(line=>line.kind==="quote"&&line.text===followup.story.quote.text));
assert.equal(yanyun.map,"yanyun");
assert.equal(yanyun.nextTheme.id,"guard-medieval-yang-ye");
for(const {shot} of followup.frames){
  assert(cues.has(shot.map),shot.heading);
  for(const action of shot.actions){
    const names=[action.place,...(action.places||[]),...(action.paths?.flat()||[]),...(action.rings||[])].filter(Boolean);
    assert(names.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
    for(const cue of [action.cue,action.until].filter(Boolean))assert(shot.spoken.some(line=>line.text.includes(cue)),cue);
  }
}
for(const [frames,timing] of [[[...luoyangMain,...followup.frames],audio],[[...luoyangBranch,...liYuBranch],episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    if(shot.cutCue)assert(record.cues.some(line=>line.text.includes(shot.cutCue)),shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean))
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert([action.place,...action.places||[],...action.paths?.flat()||[],...action.rings||[]].filter(Boolean)
        .every(place=>shot.scene.places[place]),shot.heading);
      assert(cueStart(action,record.cues)<record.length,shot.heading);
    }
  }
}
const yangGroup=spine.forStory.get(yangYeId);
assert.equal(spine.units[followup.index+2].key,"song-liao-jin-yuan");
assert.equal(spine.units[followup.index+3],yangGroup.entry);
const yangMain=[...yangGroup.entry.frames,...spine.units[yangGroup.entry.index+1].frames,...yangGroup.handoff.frames];
const yangBranch=storyBranch(library,spine,yangYeId).frames;
assert.deepEqual(yangMain.map(frame=>frame.shot),yangBranch.map(frame=>frame.shot));
assert.equal(spine.units[yangGroup.handoff.index+1].key,chanzhouId);
const [threeStates,taiyuanFalls,yanmen,advanceNorth,eastDefeat,removeResidents,chenjia,valleyLife,yangLegacy]=yangMain.map(frame=>frame.shot);
assert.equal(threeStates.map,"song-before");
assert.deepEqual(threeStates.contextMap.references.map(({name})=>name),["北宋","北汉","辽"]);
assert.equal(taiyuanFalls.next_map,"yanyun");
assert.equal(taiyuanFalls.cutCue,"刘继元出降");
assert(yanmen.actions.some(action=>action.paths?.[0].join("/")==="dai/xixing/northernPass/yanmen"));
assert.deepEqual(advanceNorth.actions.filter(action=>action.type==="route").map(action=>action.paths[0][0]),["xiong","feihu","yanmen"]);
assert(eastDefeat.actions.some(action=>action.beat==="huan-retaken"));
assert(removeResidents.actions.some(action=>action.tone==="planned"&&action.until==="王侁是监督"&&!action.traveler));
assert(chenjia.actions.some(action=>action.paths?.[0].join("/")==="chenjia/junction"));
assert(chenjia.actions.some(action=>action.paths?.[0].join("/")==="shuo/valley/chenjia"));
assert(chenjia.actions.filter(action=>action.type==="actor").every(action=>action.until));
assert.deepEqual(valleyLife.people.map(person=>person.name),["王贵","杨延玉"]);
assert(yangLegacy.spoken.some(line=>line.text.includes("演绎")));
for(const [frames,timing] of [[yangMain,audio],[yangBranch,episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(cues.has(shot.map),shot.heading);
    if(shot.cutCue)assert(record.cues.some(cue=>cue.text.includes(shot.cutCue)),shot.heading);
    for(const action of shot.actions){
      const names=[action.place,...(action.places||[]),...(action.paths?.flat()||[]),...(action.rings||[])].filter(Boolean);
      assert(names.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
const chanzhouMain=spine.units[yangGroup.handoff.index+1];
assert(chanzhouMain.storyModule);
const chanzhouBranch=storyBranch(library,spine,chanzhouId).frames;
assert.deepEqual(chanzhouMain.frames.map(frame=>frame.shot),chanzhouBranch.map(frame=>frame.shot));
const [,liaoAdvance,imperialDebate,letters,riverCrossing,negotiation,covenant,affectedResidents,borderLife]=chanzhouMain.frames.map(frame=>frame.shot);
assert(liaoAdvance.actions.some(action=>action.beat==="ying-holds"));
assert(liaoAdvance.actions.some(action=>action.paths?.[0].at(-1)==="chan"&&action.traveler==="garrison"));
assert(imperialDebate.actions.some(action=>action.paths?.[0].join("/")==="bian/changyuan/chan"&&action.traveler==="party"));
assert(letters.actions.some(action=>action.traveler==="letter"&&action.paths[0].at(-1)==="bian"));
assert(letters.people.some(person=>person.name==="王继忠"));
assert(riverCrossing.actions.some(action=>action.type==="river-feature"&&action.schematic&&action.coordinates.length>2));
assert(riverCrossing.actions.some(action=>action.paths?.[0].join("/")==="south/ferry/north"));
assert(negotiation.actions.some(action=>action.beat==="guannan"&&action.place==="xiong"));
assert(negotiation.actions.some(action=>action.paths?.[0].join("/")==="south/north/liaoCamp"));
assert(covenant.actions.some(action=>action.beat==="tribute-terms"&&action.title.includes("白银十万两、绢二十万匹")));
assert.deepEqual(affectedResidents.people.map(person=>person.name),["石兴","华斌"]);
assert(borderLife.actions.some(action=>action.beat==="ox-tax"));
assert.equal(borderLife.nextTheme.id,"emotion-ed-bi-sheng");
for(const [frames,timing] of [[chanzhouMain.frames,audio],[chanzhouBranch,episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(cues.has(shot.map),shot.heading);
    for(const action of shot.actions){
      const names=[action.place,...(action.places||[]),...(action.paths?.flat()||[]),...(action.rings||[])].filter(Boolean);
      assert(names.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
{
  const id="emotion-ed-bi-sheng";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,7);
  const track=json("overview/episode-voice/manifest.json").tracks.find(t=>t.chapter==="song-liao-jin-yuan");
  const sequence=[...new Set(track.frames.map(frame=>frame.key))];
  const index=sequence.indexOf(id);
  assert.deepEqual(sequence.slice(index-1,index+2),["guard-medieval-chanzhou",id,fanEstateId]);
  assert.deepEqual(frames.flatMap(({shot})=>shot.actions.filter(action=>action.type==="movable-type").map(action=>action.step)),
    ["woodblock","carve","fire","copies","store","new","base","frame","compose","heat","level","set",
      "set","ink","cover","print","alternate","switch","heat","release","store","rearrange","whyClay"]);
  const opening=frames[0].shot;
  assert.match(opening.caption,/1100年例.*制字地点未详/u);
  for(const {shape} of opening.contextMap.references){
    assert(scope.window.TERRITORY_SHAPES[shape.year].some(({id})=>id===shape.id));
  }
  const workshop=frames.slice(1,-1).map(({shot})=>shot);
  assert(workshop.every(shot=>shot.lensPlaces.length===0&&shot.actions.every(action=>!action.place)));
  const ending=frames.at(-1).shot;
  assert.equal(ending.relatedStories[0].id,fanEstateId);
  assert.match(ending.scene.places.zhenjiang.description,/沈括晚年/u);
  for(const frame of frames){
    const {shot}=frame;
    const record=episodeAudio.shots.get(voiceKey(id,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for(const action of shot.actions){
      if(action.cue)assert(record.cues.some(({text})=>text.includes(action.cue)));
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length);
    }
  }
}
const fanGroup=spine.forStory.get(fanEstateId);
assert.equal(spine.units[chanzhouMain.index+1],fanGroup.entry);
const estateMain=[...fanGroup.entry.frames,...spine.units[fanGroup.entry.index+1].frames,...fanGroup.handoff.frames];
const estateBranch=storyBranch(library,spine,fanEstateId).frames;
assert.deepEqual(estateMain.slice(1).map(frame=>frame.shot),estateBranch.slice(1).map(frame=>frame.shot));
assert(estateMain[0].shot.spoken[0].text.startsWith("上一段讲澶州罢兵"));
assert(estateBranch[0].shot.spoken[0].text.startsWith("上一段在润州"));
const [canalToSuzhou,estateOrigin,rents,eligible,reserve,estateRelief,petitions,repair]=estateMain.map(frame=>frame.shot);
assert.deepEqual(canalToSuzhou.actions.filter(action=>action.traveler==="boat").map(action=>action.paths[0]),
  [["kaifeng","suixian","songzhou","sizhou","huaian","yangzhou"],["yangzhou","jingkou","changzhou","suzhou"]]);
assert.equal(estateOrigin.people[0].name,"范仲淹");
assert.deepEqual(rents.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1,2]);
assert.deepEqual(rents.actions.filter(action=>action.traveler==="grain").map(action=>action.paths[0]),[["field","estate"],["estate","homes"]]);
assert(eligible.spoken.some(line=>line.text.includes("男女满五岁")));
assert.deepEqual(reserve.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1,2]);
assert(estateRelief.actions.some(action=>action.paths?.[0].join("/")==="nearby/estate"));
assert.deepEqual(petitions.people.map(person=>person.name),["范纯仁","范纯礼"]);
assert.deepEqual(petitions.actions.filter(action=>action.traveler==="letter").map(action=>action.paths[0]),[["suixian","kaifeng"],["kaifeng","estate"]]);
assert(repair.actions.some(action=>action.beat==="carved-rules"));
assert(repair.actions.some(action=>action.beat==="zheng-link"));
for(const [frames,timing] of [[estateMain,audio],[estateBranch,episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      const names=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(names.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
{
  const id="emotion-exp-di-qing";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,9);
  const [opening,,,,rendezvous,pass,yong,court,ending]=frames.map(({shot})=>shot);
  for(const place of ["suzhou","yong","guangyuan","thanglong"])assert(opening.lensPlaces.includes(place));
  assert.match(opening.scene.places.guangyuan.description,/区域提示/u);
  assert(rendezvous.actions.some(a=>a.place==="pass"&&a.title?.includes("溃败")));
  assert(rendezvous.actions.some(a=>a.paths?.[0].join("/")==="gui/bin"));
  assert(pass.actions.some(a=>a.paths?.[0].join("/")==="bin/pass/guiren"));
  assert(pass.actions.some(a=>a.name==="孙节"&&a.place==="guiren"));
  assert.deepEqual(yong.actions.filter(a=>a.type==="city-control"&&a.place==="yong").map(a=>a.owner),["nong","song"]);
  assert(court.actions.some(a=>a.paths?.[0].join("/")==="capital/chenzhou"));
  assert.equal(ending.relatedStories[0].id,"emotion-middle-zheng-refugees");
  const {tracks}=json("overview/episode-voice/manifest.json");
  const sequence=[...new Set(tracks.find(t=>t.chapter==="song-liao-jin-yuan").frames.map(f=>f.key))];
  const at=sequence.indexOf(id);
  assert.deepEqual(sequence.slice(at-1,at+2),[fanEstateId,id,"emotion-middle-zheng-refugees"]);
  for(const frame of frames){
    const {shot}=frame;
    const voice=episodeAudio.shots.get(voiceKey(id,frame.order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for(const action of shot.actions){
      const ids=[...(action.paths||[]).flat(),...(action.places||[]),...(action.place?[action.place]:[])];
      assert(ids.every(id=>actionPlaceExists(shot,action,id)));
      if(action.cue)assert(voice.cues.some(({text})=>text.includes(action.cue)));
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role));
    }
  }
  assert.match(load(opening.characterArt.src),/<svg\b/u);
}
{
  const id="emotion-v4-su-shi-wang-fu";
  const next="su-shi-huangzhou-writing";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,6);
  const [opening,life,burial,poem,dream,ending]=frames.map(({shot})=>shot);
  assert(opening.actions.some(a=>a.paths?.[0].join("/")==="hangzhou/mizhou"));
  assert(!opening.actions.some(a=>a.paths?.[0].join("/")==="capital/mizhou"));
  assert(life.actions.some(a=>a.name==="王弗"&&a.place==="fengxiang"));
  assert(burial.actions.some(a=>a.paths?.[0].join("/")==="capital/grave"));
  assert(burial.spoken.some(line=>line.text.includes("城西究竟在哪里")));
  assert(poem.actions.some(a=>a.type==="bearing"&&a.paths[0].join("/")==="mizhou/grave"&&!a.traveler&&!a.arrow));
  assert.deepEqual(dream.lensPlaces,["mizhou"]);
  assert(!dream.actions.some(a=>a.paths?.length));
  assert.deepEqual(dream.actions.filter(a=>a.type==="wang-fu-text").map(a=>a.mode),["window","silence","moon"]);
  assert(ending.actions.some(a=>a.paths?.[0].join("/")==="capital/huangzhou"));
  assert.equal(ending.relatedStories[0].id,next);
  const {tracks}=json("overview/episode-voice/manifest.json");
  const track=tracks.find(t=>t.chapter==="song-liao-jin-yuan");
  const sequence=[...new Set(track.frames.map(f=>f.key))];
  const at=sequence.indexOf(id);
  assert.deepEqual(sequence.slice(at-1,at+2),[zhengXiaId,id,next]);
  for(const frame of frames){
    const {shot}=frame;
    const voice=episodeAudio.shots.get(voiceKey(id,frame.order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for(const action of shot.actions){
      assert([...(action.paths||[]).flat(),...(action.place?[action.place]:[])].every(place=>actionPlaceExists(shot,action,place)));
      if(action.cue)assert(voice.cues.some(({text})=>text.includes(action.cue)));
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length);
      if(action.type==="wang-fu-text"){
        assert(voice.cues.some(({kind,text})=>kind==="quote"&&text===action.cue));
        assert(action.lines.every(line=>action.cue.includes(line)));
      }
    }
  }
  const nextFrames=storyBranch(library,spine,next).frames;
  assert.equal(track.frames.filter(f=>f.key===next).length,nextFrames.length);
  assert.match(load(opening.characterArt.src),/<svg\b/u);
}
{
  const id="su-shi-huangzhou-writing";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,7);
  const [opening,settlement,farming,snow,cold,visits,comparison]=frames.map(({shot})=>shot);
  const routes=opening.actions.filter(a=>a.type==="route");
  assert.deepEqual(routes.map(a=>a.paths[0]),[["huzhou","kaifeng"],["kaifeng","huangzhou"]]);
  assert.equal(routes[0].tone,"custody");
  assert(settlement.actions.some(a=>a.type==="route"&&a.paths[0].join("/")==="dinghui/lingao"));
  assert.deepEqual(settlement.actions.filter(a=>a.type==="story-strip").map(a=>a.step),[0,1,2]);
  assert(farming.actions.some(a=>a.type==="character"&&a.name==="马正卿"));
  assert.deepEqual(farming.actions.filter(a=>a.type==="story-strip").map(a=>a.step),[0,1,2]);
  assert(snow.actions.some(a=>a.mode==="snow"));
  assert.equal(materialFor(cold).beat,"huangzhou-cold-food-hand");
  assert.deepEqual(visits.actions.filter(a=>a.type==="huangzhou-work").map(a=>a.mode),["river","rocks"]);
  assert.deepEqual(visits.lensPlaces,["cliff"]);
  const bearing=comparison.actions.find(a=>a.type==="bearing");
  assert.deepEqual(bearing.paths,[["battlefield","cliff"]]);
  assert(!bearing.traveler&&!bearing.arrow&&!comparison.actions.some(a=>a.type==="route"));
  assert(comparison.scene.places.battlefield.coords[0]<comparison.scene.places.cliff.coords[0]);
  assert(comparison.spoken.some(a=>a.text.includes("也还有别的说法")));
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for (const action of shot.actions) {
      assert([...(action.paths||[]).flat(),...(action.place?[action.place]:[])].every(place=>actionPlaceExists(shot,action,place)));
      if(action.cue)assert(voice.cues.some(({text})=>text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role));
    }
  }
  assert.match(load(opening.characterArt.src),/<svg\b/u);
}

{
  const id="emotion-ed-bazi-army", before="su-shi-huangzhou-writing", next="li-qingzhao-jinshi";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,8);
  const [opening,crossing,pledge,locals,handoff,reassigned,city,ending]=frames.map(({shot})=>shot);
  assert.equal(opening.map,"kaifeng");
  assert.equal(opening.next_map,"linan");
  assert(opening.spoken.some(a=>a.text.includes(opening.cutCue)));
  assert.deepEqual(crossing.actions.filter(a=>a.type==="route").map(a=>a.paths[0]),[
    ["southBank","xinxiang"],["xinxiang","gongcheng"],
  ]);
  assert(crossing.actions.some(a=>a.type==="river-feature"&&a.schematic));
  assert(crossing.actions.filter(a=>a.type==="route").every(a=>a.approximate));
  assert.equal(pledge.actions.find(a=>a.type==="float").cue,pledge.quote.text);
  assert(locals.actions.some(a=>a.title==="傅选、孟德、刘泽、焦文通"));
  assert.deepEqual(handoff.actions.filter(a=>a.type==="route").map(a=>a.paths[0]),[
    ["gongcheng","kaifeng"],["kaifeng","yangzhou"],
  ]);
  assert(handoff.actions.some(a=>a.place==="huazhou"&&a.type==="city-control"));
  const riverJourney=reassigned.actions.find(a=>a.traveler==="boat");
  assert(riverJourney.water&&riverJourney.approximate);
  assert.equal(riverJourney.paths[0][0],"linan");
  assert.deepEqual(riverJourney.paths[0].slice(-2),["wokou","yingshang"]);
  assert(reassigned.actions.some(a=>a.paths?.[0].join("/")==="yingshang/shunchang"&&a.traveler==="party"));
  assert(city.actions.some(a=>a.name==="陈规")&&city.actions.some(a=>a.name==="许清"));
  assert(city.actions.some(a=>a.state==="siege")&&city.actions.some(a=>a.state==="hold"));
  assert(city.spoken.some(a=>a.text.includes("史书没有留下这些人家的逐户去向")));
  assert.equal(ending.relatedStories[0].id,next);
  const track=json("overview/episode-voice/manifest.json").tracks.find(t=>t.chapter==="song-liao-jin-yuan");
  const sequence=[...new Set(track.frames.map(f=>f.key))];
  const at=sequence.indexOf(id);
  assert.deepEqual(sequence.slice(at-1,at+3),[before,id,next,zongZeId]);
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for (const action of shot.actions) {
      assert([...(action.paths||[]).flat(),...(action.place?[action.place]:[])].every(place=>actionPlaceExists(shot,action,place)));
      if(action.cue)assert(voice.cues.some(({text})=>text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role));
    }
  }
  assert.match(load(opening.characterArt.src),/<svg\b/u);
}

{
  const id="li-qingzhao-jinshi";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,8);
  const [opening,packing,crossing,parting,hongzhou,zhedong,theft,edition]=frames.map(({shot})=>shot);
  assert.equal(opening.next_map,"linan");
  assert.deepEqual(packing.actions.filter(a=>a.type==="jinshi-folio").map(a=>a.state),[
    "books","paintings","bronzes","carts","rooms",
  ]);
  assert.deepEqual(crossing.actions.filter(a=>a.type==="route").map(a=>a.paths[0]),[
    ["qingzhou","donghai"],["donghai","huai"],["huai","jiang","jiankang"],
  ]);
  assert(crossing.actions.some(a=>a.type==="jinshi-folio"&&a.state==="fire"));
  assert(parting.actions.some(a=>a.place==="huzhou"&&a.label.includes("未到任")));
  assert(!parting.actions.some(a=>(a.paths||[]).flat().includes("huzhou")));
  assert(hongzhou.actions.some(a=>a.type==="city-control"&&a.place==="hongzhou"&&a.owner==="jin"));
  assert(hongzhou.actions.filter(a=>a.type==="story-strip").length===4);
  assert(zhedong.actions.some(a=>a.type==="route"&&a.traveler==="boat"&&a.paths[0][0]==="zhangAn"));
  assert(zhedong.actions.some(a=>a.type==="bearing"&&!a.traveler&&!a.arrow));
  assert.deepEqual(theft.actions.filter(a=>a.type==="jinshi-folio").map(a=>a.state),["stolen","recovered","fragments"]);
  assert(edition.spoken.some(a=>a.text.includes("绍兴二年和四年")));
  assert.equal(materialFor(edition).beat,"jinshi-museum-edition");
  assert.equal(edition.relatedStories[0].id,zongZeId);
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for (const action of shot.actions) {
      assert([...(action.paths||[]).flat(),...(action.place?[action.place]:[])].every(place=>actionPlaceExists(shot,action,place)));
      if(action.cue)assert(voice.cues.some(({text})=>text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role));
    }
  }
  assert.match(load(opening.characterArt.src),/<svg\b/u);
}

{
  const id="emotion-treachery-qin-hui";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,8);
  const [opening,recall,accusation,hearing,question,verdict,pleas,restoration]=frames.map(({shot})=>shot);
  assert.deepEqual([opening.map,opening.next_map],["linan-stabilized","huai"]);
  assert(opening.actions.some(a=>a.place==="huai"&&a.label.includes("淮河中流")));
  assert(opening.actions.some(a=>a.place==="dasanguan"&&a.label.includes("大散关")));
  assert.deepEqual(recall.actions.find(a=>a.type==="route").paths,[["ezhou","linan"]]);
  assert.deepEqual(accusation.actions.find(a=>a.type==="route").paths,[["zhenjiang","linan"]]);
  assert(accusation.spoken.some(line=>line.text.includes("这是指控")));
  assert.deepEqual(hearing.actions.filter(a=>a.type==="character").map(a=>a.name),["何铸","万俟卨"]);
  assert(hearing.actions.some(a=>a.type==="story-strip"&&a.cue==="没找到旁证"));
  assert.equal(question.actions.find(a=>a.type==="float").cue,question.quote.text);
  assert(question.spoken.some(line=>line.text.includes("另看案牍")));
  assert.deepEqual(verdict.storyStrip.steps.map(a=>a.name),["岳飞","岳云","张宪"]);
  assert.deepEqual(pleas.actions.find(a=>a.type==="route").paths,[["linan","guangnan"]]);
  assert(pleas.spoken.some(line=>line.text.includes("程宏图")));
  assert.deepEqual(restoration.storyStrip.steps.map(a=>a.name),["1162年","1165年","今日岳王庙"]);
  assert(restoration.actions.some(a=>a.type==="city-control"&&a.place==="tomb"));
  assert(restoration.spoken.some(line=>line.text.includes("张敌万")));
  assert.equal(restoration.relatedStories[0].id,"emotion-hero-xin-qiji");
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for (const action of shot.actions) {
      assert([...(action.paths||[]).flat(),...(action.place?[action.place]:[])].every(place=>actionPlaceExists(shot,action,place)));
      if(action.cue)assert(voice.cues.some(({text})=>text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role));
    }
  }
  assert.match(load(opening.characterArt.src),/<svg\b/u);
}

{
  const id="emotion-hero-xin-qiji";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,8);
  const [opening,rising,audience,news,capture,returning,essays,memory]=frames.map(({shot})=>shot);
  assert.equal(opening.map,"huai");
  assert(opening.initialTerritories.includes("jin")&&opening.initialTerritories.includes("song"));
  assert(rising.spoken.some(line=>line.text.includes("总序里自己写的")));
  assert.deepEqual(audience.actions.find(a=>a.type==="route").paths,[["dongping","jiankang"]]);
  assert(audience.actions.some(a=>a.type==="character"&&a.name==="贾瑞"));
  assert.deepEqual(news.actions.find(a=>a.type==="route").paths,[["jiankang","haizhou"]]);
  assert(capture.actions.some(a=>a.type==="bearing"&&a.direction.includes("仅示方向")));
  assert(!capture.actions.some(a=>a.type==="city-control"&&a.place==="northward"));
  assert(capture.spoken.some(line=>line.text.includes("五十骑")&&line.text.includes("本传没有列人数")));
  assert(returning.actions.some(a=>a.type==="route"&&a.paths[0].includes("easternHuai")));
  assert(returning.actions.some(a=>a.type==="city-control"&&a.label.includes("渡处未详")));
  assert.deepEqual(essays.actions.filter(a=>a.owner==="plan").map(a=>a.place),["shanyang","haoliang","xiangyang"]);
  assert(essays.spoken.some(line=>line.text.includes("确切进呈年有异说")));
  assert.equal(memory.actions.find(a=>a.type==="float").cue,memory.quote.text);
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for (const action of shot.actions) {
      assert([...(action.paths||[]).flat(),...(action.place?[action.place]:[])].every(place=>actionPlaceExists(shot,action,place)));
      if(action.cue)assert(voice.cues.some(({text})=>text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role));
    }
  }
  assert.match(load(opening.characterArt.src),/<svg\b/u);
}

const zhengMain=spine.units[fanGroup.handoff.index+1];
const zhengBranch=storyBranch(library,spine,zhengXiaId).frames;
assert.equal(zhengMain.key,zhengXiaId);
assert(zhengMain.storyModule);
assert.deepEqual(zhengMain.frames.slice(1,-1).map(frame=>frame.shot),zhengBranch.slice(1,-1).map(frame=>frame.shot));
assert(zhengMain.frames.at(-1).shot.spoken.at(-1).text.includes("再过半个世纪"));
assert(zhengBranch.at(-1).shot.spoken.at(-1).text.includes("密州的一夜"));
assert(zhengMain.frames[0].shot.spoken[0].text.startsWith("上一段在苏州"));
assert(zhengBranch[0].shot.spoken[0].text.startsWith("上一段在汴京"));
const [fromSuzhou,refugeeArrival,gateReport,delivery,reliefOrder,refugeeDeparture]=zhengMain.frames.map(frame=>frame.shot);
assert(fromSuzhou.actions.some(action=>action.paths?.[0].join("/")==="suzhou/yangzhou/huaian/sizhou/kaifeng"));
assert(refugeeArrival.actions.some(action=>action.paths?.[0].join("/")==="northeast/kaifeng"&&action.traveler==="refugees"));
assert(gateReport.actions.some(action=>action.place==="gate"&&action.beat==="zheng-at-gate"));
assert.deepEqual(delivery.actions.filter(action=>action.paths).map(action=>action.paths[0]),
  [["gate","pavilion"],["gate","registry"],["registry","court"],["registry","prefecture"]]);
assert(delivery.people.some(person=>person.name==="递铺士卒"));
assert(reliefOrder.actions.some(action=>action.paths?.[0].join("/")==="granary/temples"&&action.traveler==="grain"));
assert.deepEqual(refugeeDeparture.actions.filter(action=>action.traveler==="refugees").map(action=>action.paths[0]),
  [["kaifeng","south"],["kaifeng","southeast"]]);
const jingkang=spine.units[zhengMain.index+1];
assert.equal(jingkang.key,jingkangId);
assert.equal(jingkang.caseTitle,jingkangTitle);
const zongMain=spine.units[jingkang.index+1];
assert.deepEqual(jingkang.group.preludes,[jingkang,zongMain]);
assert.equal(zongMain.key,zongZeId);
assert.equal(zongMain.caseTitle,zongZeTitle);
assert.equal(spine.units[zongMain.index+1],jingkang.group.entry);
for(const [frames,timing] of [[zhengMain.frames,audio],[zhengBranch,episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      const names=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(names.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
assert.deepEqual(jingkang.frames.map(frame=>frame.shot.phase),
  ["opening","action","action","action","action","action","aftermath","aftermath"]);
const [songLiao,yanjing,firstSiege,secondSiege,northward,enthronement,southbound,linanSettlement]=jingkang.frames.map(frame=>frame.shot);
assert.deepEqual([songLiao.map,songLiao.next_map,yanjing.map,yanjing.next_map,firstSiege.map,secondSiege.map,linanSettlement.next_map],
  ["kaifeng","jin-founded","song-jin-alliance","yanjing-handover","jin-replaces-liao","jingkang","linan-stabilized"]);
assert(firstSiege.actions.some(action=>action.paths?.[0].join("/")==="yanjing/xinde/chanzhou/kaifeng"));
assert(secondSiege.actions.some(action=>action.paths?.[0].join("/")==="taiyuan/kaifeng"));
assert(secondSiege.actions.some(action=>action.paths?.[0].join("/")==="zhending/kaifeng"));
assert(northward.actions.some(action=>action.beat==="north-wuguo"&&action.place==="wuguo"));
assert(enthronement.actions.some(action=>action.beat==="jianyan-ascends"&&action.place==="shangqiu"));
assert(southbound.actions.some(action=>action.paths?.[0].join("/")==="donghai/huai/jiang/jiankang"&&action.traveler==="boat"));
assert(linanSettlement.actions.some(action=>action.beat==="boats-for-families"&&action.place==="zhenjiang"));
for(const frame of jingkang.frames){
  const {shot}=frame;
  const recorded=audio.shots.get(voiceKey(jingkangId,frame.order));
  assert.deepEqual(recorded.cues.map(({kind,text})=>({kind,text})),shot.spoken);
  assert(shot.sources.length>=2,shot.heading);
  const timed=[...shot.actions];
  if(shot.cutCue)timed.push({cue:shot.cutCue,fallback:shot.cutAfter});
  for(const action of timed){
    const names=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
    assert(names.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
    for(const cue of [action.cue,action.until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(cue)),cue);
    assert(cueStart(action,recorded.cues,true)<recorded.length,shot.heading);
  }
}
const zongBranch=storyBranch(library,spine,zongZeId).frames;
assert.deepEqual(zongMain.frames.map(frame=>frame.shot),zongBranch.map(frame=>frame.shot));
const [zongOpening,zongCi,zongCity,zongRecruit,zongRiver,zongMemorial,zongSickbed,zongSuccession,zongAfter]=zongMain.frames.map(frame=>frame.shot);
assert.deepEqual([zongOpening.map,zongOpening.next_map],["linan-stabilized","linan"]);
assert(zongOpening.actions.some(action=>action.paths?.[0].join("/")==="shangqiu/yangzhou"));
assert(zongCi.actions.some(action=>action.place==="cizhou"&&action.beat==="repair-ci"));
assert.deepEqual(zongCity.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1,2]);
assert.deepEqual(zongRecruit.people.map(person=>person.name),["王善","王彦"]);
assert(zongRecruit.actions.some(action=>action.paths?.[0].join("/")==="gongcheng/riverNorth/riverSouth/kaifeng"));
assert(zongRiver.actions.some(action=>action.paths?.[0].join("/")==="kaifeng/huazhou"));
assert(zongRiver.actions.some(action=>action.paths?.[0].join("/")==="kaifeng/sishui"));
assert.deepEqual(zongMemorial.actions.filter(action=>action.traveler==="letter").map(action=>action.paths[0]),
  [["kaifeng","yangzhou"],["yangzhou","kaifeng"]]);
assert.equal(zongSickbed.spoken.find(line=>line.kind==="quote").text,Array(3).fill(zongMain.story.quote.text).join("。")+"。");
assert(zongSickbed.actions.some(action=>action.type==="bearing"&&!action.traveler));
assert.deepEqual(zongSuccession.people.map(person=>person.name),["杜充","宗颖"]);
assert(zongAfter.actions.some(action=>action.paths?.[0].join("/")==="kaifeng/southernStop"&&action.traveler==="refugees"));
assert(zongAfter.actions.some(action=>action.place==="zhenjiang"&&action.beat==="zhenjiang-memory"));
for(const [frames,timing] of [[zongMain.frames,audio],[zongBranch,episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    const timed=[...shot.actions];
    if(shot.cutCue)timed.push({cue:shot.cutCue,fallback:shot.cutAfter});
    for(const action of timed){
      const names=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(names.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
const yueGroup=spine.forStory.get(yueWithdrawalId);
const yueFeature=spine.units[yueGroup.entry.index+1];
const yueMain=[...yueGroup.entry.frames,...yueFeature.frames,...yueGroup.handoff.frames];
const yueBranch=storyBranch(library,spine,yueWithdrawalId).frames;
assert.equal(spine.units[zongMain.index+1],yueGroup.entry);
assert.equal(yueMain.length,8);
assert.deepEqual(yueMain.map(frame=>frame.shot),yueBranch.map(frame=>frame.shot));
const [yueOpening,yueBattles,yueOrder,yueCivilians,yueMigration,yue1141,yueTreaty,yueMemory]=yueMain.map(frame=>frame.shot);
assert.deepEqual(yueOpening.initialTerritories,["jin","song"]);
assert.deepEqual(yueBattles.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),
  [["ezhou","yancheng"],["yancheng","yingchang"],["riverSouth","riverNorth"]]);
assert(yueOrder.actions.some(action=>action.traveler==="letter"&&action.paths[0].join("/")==="linan/yancheng"));
assert(yueCivilians.actions.some(action=>action.traveler==="grain"&&action.until));
assert.deepEqual(yueMigration.actions.filter(action=>action.type==="route").map(({traveler,tone,paths})=>[traveler,tone,paths[0]]),
  [["garrison","planned",["yancheng","caizhou","ezhou"]],["refugees","supply",["roadside","hanshui"]]]);
assert(yue1141.actions.some(action=>action.beat==="yue-accusation"));
assert.deepEqual([yueTreaty.map,yueTreaty.next_map,yueMemory.map],["linan-stabilized","huai","huai"]);
assert(yueTreaty.actions.some(action=>action.beat==="huai-east-boundary"));
assert(yueTreaty.actions.some(action=>action.beat==="western-frontier"));
assert(yueMemory.actions.some(action=>action.beat==="migrant-memory"));
for(const [frames,timing] of [[yueMain,audio],[yueBranch,episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>0,shot.heading);
    const actions=[...shot.actions];
    if(shot.cutCue)actions.push({cue:shot.cutCue,fallback:shot.cutAfter});
    for(const action of actions){
      const places=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(places.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
const diaoyuGroup=spine.forStory.get(diaoyuId);
const [diaoyuMain]=diaoyuGroup.preludes;
const diaoyuBranch=storyBranch(library,spine,diaoyuId).frames;
assert.equal(diaoyuMain.key,diaoyuId);
assert.equal(diaoyuMain.caseTitle,diaoyuTitle);
assert.equal(spine.units[yueGroup.handoff.index+1],diaoyuMain);
assert.equal(spine.units[diaoyuMain.index+1],diaoyuGroup.entry);
assert.equal(diaoyuGroup.story,"guard-medieval-yashan");
assert.equal(diaoyuMain.frames.length,10);
assert.deepEqual(diaoyuMain.frames.slice(1,-1).map(frame=>frame.shot),diaoyuBranch.slice(1,-1).map(frame=>frame.shot));
assert(diaoyuMain.frames[0].shot.spoken[0].text.startsWith("岳飞篇结束时"));
assert(diaoyuBranch[0].shot.spoken[0].text.startsWith("余玠篇里"));
const [diaoyuOpening,finJin,conflictSichuan,buildForts,marchSichuan,defend,withdrawSiege,isolated,openGate,diaoyuMemory]=
  diaoyuMain.frames.map(frame=>frame.shot);
assert.deepEqual([diaoyuOpening.map,diaoyuOpening.next_map],["huai","mongol-rise"]);
assert(finJin.actions.some(action=>action.places?.includes("formerJin")&&action.cue==="金朝灭亡"));
assert(conflictSichuan.actions.some(action=>action.paths?.[0].join("/")==="hanzhong/lizhou/chengdu"));
assert(buildForts.actions.some(action=>action.traveler==="refugees"&&action.paths[0].join("/")==="oldTown/diaoyu"));
assert(marchSichuan.actions.some(action=>action.paths?.[0].join("/")==="bao/hanzhong/lizhou/jianmen"));
assert.deepEqual(defend.actions.filter(action=>action.type==="stronghold-state").map(action=>action.state),["siege","hold","hold"]);
assert(withdrawSiege.actions.some(action=>action.type==="note"&&action.text.includes("死因有异说")));
assert(withdrawSiege.actions.some(action=>action.paths?.[0].join("/")==="diaoyu/outside"));
assert.equal(isolated.map,"yuan-established");
assert(openGate.actions.some(action=>action.paths?.[0].join("/")==="crossing/diaoyu"&&action.traveler==="boat"));
assert.deepEqual(openGate.actions.filter(action=>action.type==="stronghold-state").map(action=>action.state),["hold","relief"]);
assert.equal(openGate.spoken.find(line=>line.kind==="quote").text,diaoyuMain.story.quote.text);
assert(diaoyuMemory.actions.some(action=>action.beat==="yashan-handoff"));
assert(diaoyuBranch.at(-1).shot.actions.some(action=>action.beat==="bayan-handoff"));
for(const [frames,timing] of [[diaoyuMain.frames,audio],[diaoyuBranch,episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const reference of shot.contextMap?.references||[]){
      assert(scope.window.TERRITORY_SHAPES[reference.shape.year].some(shape=>shape.id===reference.shape.id),reference.name);
    }
    for(const action of [...shot.actions,...(shot.cutCue?[{cue:shot.cutCue,fallback:shot.cutAfter}]:[])]){
      const places=[action.place,...(action.places||[]),...(action.paths?.flat()||[]),...(action.rings||[])].filter(Boolean);
      assert(places.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
const yashanGroup=spine.forStory.get(yashanId);
{
  const id="guard-yuan-linan";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,7);
  assert.equal(diaoyuBranch.at(-1).shot.relatedStories[0].id,id);
  assert.equal(frames.at(-1).shot.relatedStories[0].id,yashanId);
  const [opening,cross,downriver,approach,mission,surrender,end]=frames.map(({shot})=>shot);
  assert.equal(opening.map,"yuan-crossing");
  assert(opening.actions.some(a=>a.paths?.[0].join("/")==="xiangyang/yingzhou/lowerHan/confluence"));
  assert(cross.actions.some(a=>a.paths?.[0].join("/")==="northBank/qingshan" && a.traveler==="boat"));
  assert.equal(cross.scene.places.qingshan.precision,"region");
  assert(downriver.actions.some(a=>a.paths?.[0].join("/")==="ezhou/jiangzhou/dingjia"));
  assert(approach.actions.some(a=>a.paths?.[0].join("/")==="changzhou/gaoting"));
  assert.equal(mission.spoken.find(l=>l.kind==="quote").text,mission.quote.text);
  assert.deepEqual(surrender.actions.filter(a=>a.type==="bayan-visual").map(a=>a.state),["surrender","archive","soldiers","home"]);
  assert.deepEqual(end.actions.filter(a=>a.type==="route").map(a=>a.paths[0]),[
    ["linan","shangdu"],["linan","jingkou"],["linan","wenzhou","fuzhou"],
  ]);
  for (const {shot,order} of frames) {
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for (const action of shot.actions) {
      for (const key of [action.place,...(action.paths?.flat()||[])].filter(Boolean)) {
        assert(actionPlaceExists(shot,action,key),key);
      }
      for (const cue of [action.cue,action.until].filter(Boolean)) {
        assert(audio.cues.some(c=>c.text.includes(cue)),cue);
      }
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,shot.heading);
    }
  }
}
const yashanFeature=spine.units[yashanGroup.entry.index+1];
const yashanMain=[...yashanGroup.entry.frames,...yashanFeature.frames,...yashanGroup.handoff.frames];
const yashanBranch=storyBranch(library,spine,yashanId).frames;
assert.equal(yashanGroup,diaoyuGroup);
assert.equal(spine.units[diaoyuMain.index+1],yashanGroup.entry);
assert.equal(yashanFeature.key,yashanId);
assert.equal(yashanMain.length,9);
assert.deepEqual(yashanMain.slice(1).map(frame=>frame.shot),yashanBranch.slice(1).map(frame=>frame.shot));
assert(yashanMain[0].shot.spoken[0].text.startsWith("上一篇，王立"));
assert(yashanBranch[0].shot.spoken[0].text.startsWith("上一篇讲到一千二百七十六年的临安"));
const [fallOfLinan,twoPrinces,alongCoast,secondRuler,linkedFleet,cutWater,battleAtSea,outcomes,coastalMemory]=
  yashanMain.map(frame=>frame.shot);
assert.equal(fallOfLinan.map,"yuan-established");
assert(fallOfLinan.actions.some(action=>action.type==="recede"&&action.polity==="Southern Song"));
assert(twoPrinces.actions.some(action=>action.paths?.[0].join("/")==="linan/wuzhou/wenzhou"));
assert(twoPrinces.actions.some(action=>action.beat==="zhao-shi-reign"));
assert(alongCoast.actions.some(action=>action.paths?.[0].join("/")==="quanzhou/coastWater/jingao"&&action.traveler==="boat"));
assert(secondRuler.actions.some(action=>action.beat==="bing-reign"&&action.place==="nao"));
assert.deepEqual(linkedFleet.actions.filter(action=>action.type.startsWith("fleet")).map(action=>action.state),
  ["loose","linked","center"]);
assert(cutWater.actions.some(action=>action.type==="break"&&action.paths[0].join("/")==="yashan/waterWay/shore"));
assert.deepEqual(battleAtSea.actions.filter(action=>action.tone==="army").map(action=>action.paths[0]),
  [["bayNorth","northBend","waterWay","yashan"],["baySouth","southernBend","outerFleet","yashan"]]);
assert([linkedFleet,cutWater,battleAtSea].every(shot=>shot.waterDetail.rings.length&&shot.waterDetail.license==="CC BY 4.0"));
assert(battleAtSea.actions.some(action=>action.state==="silent"&&action.cue==="背着赵昺投海"));
assert(outcomes.actions.some(action=>action.beat==="zhang-last"&&action.place==="hailing"));
assert.deepEqual([coastalMemory.map,coastalMemory.edition],["yuan-linan","result"]);
assert(coastalMemory.relatedStories.some(story=>story.id==="emotion-v4-wen-tianxiang"));
for(const [frames,timing] of [[yashanMain,audio],[yashanBranch,episodeAudio]]){
  for(const frame of frames){
    const {shot}=frame;
    const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    let hasFleet=false;
    for(const action of shot.actions){
      const places=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(places.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
      if(action.type==="fleet")hasFleet=true;
      if(action.type==="fleet-state")assert(hasFleet,shot.heading);
    }
  }
}
const wenGroup=spine.forStory.get(wenTianxiangId);
const wenFeature=spine.units[wenGroup.entry.index+1];
const wenMain=[...wenGroup.entry.frames,...wenFeature.frames,...wenGroup.handoff.frames];
const wenBranch=storyBranch(library,spine,wenTianxiangId).frames;
assert.equal(spine.units[yashanGroup.handoff.index+1],wenGroup.entry);
assert.equal(wenFeature.key,wenTianxiangId);
assert.equal(spine.units[wenGroup.handoff.index+1].key,huangDaopoId);
assert.equal(wenMain.length,9);
assert.deepEqual(wenMain.slice(0,-1).map(frame=>frame.shot),wenBranch.slice(0,-1).map(frame=>frame.shot));
assert.equal(wenMain.at(-1).shot.relatedStories[0].id,huangDaopoId);
assert.equal(wenBranch.at(-1).shot.relatedStories[0].id,"emotion-v4-zheng-sixiao");
const [,wupo,seaPoem,escortSouth,escortNorth,daduChoice,zhengqi,chaishi,wenMemory]=wenMain.map(frame=>frame.shot);
assert(wupo.actions.some(action=>action.place==="wupo"&&action.beat==="wen-captured"));
assert.deepEqual(seaPoem.actions.filter(action=>action.beat).map(action=>action.beat),
  ["poem-written","asked-to-surrender","poem-instead"]);
assert.equal(seaPoem.spoken.find(cue=>cue.kind==="quote").text,wenFeature.story.quote.text);
const itinerary=[...escortSouth.actions,...escortNorth.actions].filter(action=>action.tone==="custody"&&action.type==="route");
assert.deepEqual(itinerary.map(action=>[action.paths[0][0],action.paths[0].at(-1)]),
  [["guangzhou","nanan"],["nanan","jizhou"],["jizhou","jiankang"],["jiankang","huaian"],["huaian","hejian"],["hejian","dadu"]]);
assert(itinerary.every(action=>action.approximate&&action.arrow&&action.traveler));
assert(daduChoice.actions.some(action=>action.beat==="not-released"&&action.place==="prison"));
assert(zhengqi.actions.some(action=>action.type==="float"&&action.cue===zhengqi.spoken.find(cue=>cue.kind==="quote").text));
assert.deepEqual(chaishi.actions.filter(action=>action.place==="chaishi").map(action=>action.beat),
  ["last-at-chaishi","ouyang-collects"]);
assert(wenMemory.actions.some(action=>action.beat==="fangfan-memory"&&action.place==="wupomemory"));
for(const [frames,timing] of [[wenMain,audio],[wenBranch,episodeAudio]]){
  for(const {unit,order,shot} of frames){
    const record=timing.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      const places=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(places.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
{
  const id="emotion-v4-zheng-sixiao", frames=storyBranch(library,spine,id).frames;
  const [intro,orchid,well,press,ending]=frames.map(({shot})=>shot);
  assert.deepEqual(frames.map(({shot})=>shot.map),["dadu","dadu","qing-before","qing-before","today"]);
  assert(intro.actions.some(a=>a.type==="character"&&a.name==="郑思肖"));
  assert(orchid.actions.some(a=>a.material==="zheng-orchid"&&a.state==="orchid"));
  assert.equal(well.spoken.find(c=>c.kind==="quote").text,library.byStory.get(id).story.quote.text);
  assert.equal(well.scene.places.temple.precision,"region");
  assert.deepEqual(press.actions.filter(a=>a.type==="zheng-sixiao-visual").map(a=>a.state),["copy","present","print","record"]);
  assert(ending.actions.some(a=>a.state==="disputed"&&a.place==="temple"));
  assert(ending.actions.some(a=>a.state==="kept"&&a.place==="osaka"));
  assert.equal(library.nextStory.get(wenTianxiangId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-xie-fangde");
  assert.equal(ending.relatedStories[0].id,"emotion-v4-xie-fangde");
  for (const {shot,order} of frames) {
    const record=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.actions.every(a=>!a.paths));
    for (const action of shot.actions) {
      assert(!action.place || actionPlaceExists(shot,action,action.place));
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
{
  const id="emotion-v4-xie-fangde", frames=storyBranch(library,spine,id).frames;
  const [front,family,town,north,temple,ending]=frames.map(({shot})=>shot);
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  assert.equal(front.map,"yuan-crossing");
  assert(front.actions.some(a=>a.state==="zhang"&&a.place==="anren"));
  assert(front.actions.some(a=>a.type==="city-control"&&a.place==="xinzhou"&&a.owner==="yuan"));
  assert.deepEqual(routes(family).map(a=>a.paths[0]),[["xinzhou","tangshi"],["guixi","jiankang"]]);
  assert.equal(family.scene.places.guixi.precision,"region");
  assert(family.actions.some(a=>a.state==="familyFarewell"&&a.place==="jiankang"));
  assert(town.actions.some(a=>a.state==="riceShoes"&&a.place==="jianyang"));
  assert.deepEqual(routes(north).map(a=>a.paths[0]),[["jianyang","caishi"],["caishi","dadu"]]);
  assert.equal(temple.spoken.find(c=>c.kind==="quote").text,library.byStory.get(id).story.quote.text);
  assert.deepEqual(routes(ending).map(a=>a.paths[0]),[["temple","yiyang"]]);
  assert.equal(library.nextStory.get(id).story_id,huangDaopoId);
  assert.equal(ending.relatedStories[0].id,huangDaopoId);
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(routes(shot).every(a=>a.approximate&&a.traveler));
    for (const a of shot.actions) {
      for (const key of [a.place,...(a.paths?.flat()||[])].filter(Boolean)) assert(actionPlaceExists(shot,a,key),key);
      for (const cue of [a.cue,a.until].filter(Boolean)) assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      assert(cueStart(a,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
}
const huangFeature=spine.units[wenGroup.handoff.index+1];
const huangBranch=storyBranch(library,spine,huangDaopoId).frames;
assert.equal(huangFeature.frames.length,8);
assert.deepEqual(huangFeature.frames.slice(1,-1).map(frame=>frame.shot),huangBranch.slice(1,-1).map(frame=>frame.shot));
assert(huangBranch[0].shot.spoken[0].text.startsWith("接着看宋元之交的江南"));
assert.equal(huangBranch.at(-1).shot.relatedStories[0].id,"emotion-v4-zhao-mengfu");
assert(huangBranch.at(-1).shot.spoken.at(-1).text.includes("把济南的山水画给周密"));
const [findPlaces,returnBySea,growCotton,cleanCotton,makeCloth,spreadCraft,shrineMemory,modernCraft]=
  huangFeature.frames.map(frame=>frame.shot);
assert.equal(findPlaces.map,"dadu");
assert.deepEqual(findPlaces.mapGuide.places.map(place=>place.place),["songjiang","wuni","yazhou"]);
const seaRoute=returnBySea.actions.find(action=>action.type==="route");
assert(seaRoute.approximate&&seaRoute.water&&seaRoute.arrow&&seaRoute.traveler==="boat");
assert.deepEqual([seaRoute.paths[0][0],seaRoute.paths[0].at(-1)],["yazhou","wuni"]);
assert(returnBySea.caption.includes("停靠地无载"));
assert(growCotton.actions.some(action=>action.beat==="already-growing-cotton"));
const textileSteps=[...cleanCotton.actions,...makeCloth.actions].filter(action=>action.type==="textile-process");
assert.deepEqual(textileSteps.map(action=>action.step),["gin","bow","spin","loom","cloth"]);
assert.deepEqual(spreadCraft.actions.filter(action=>action.type==="textile-sharing").map(action=>action.step),["homes","market"]);
assert(spreadCraft.spoken.some(cue=>cue.kind==="quote"&&cue.text===huangFeature.story.quote.text));
assert(spreadCraft.people.some(person=>person.name==="乌泥泾学织妇女"));
assert(shrineMemory.actions.some(action=>action.beat==="shrine-relocated"));
assert(modernCraft.actions.some(action=>action.beat==="kang-teaches"));
for(const [frames,timing] of [[huangFeature.frames,audio],[huangBranch,episodeAudio]]){
  for(const {unit,order,shot} of frames){
    const record=timing.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    assert(shot.sources.every(([title,url])=>title&&new URL(url).protocol==="https:"),shot.heading);
    for(const action of shot.actions){
      const places=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(places.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(record.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
{
const id="emotion-v4-zhao-mengfu", frames=storyBranch(library,spine,id).frames;
const [intro,office,friends,landscape,directions,end]=frames.map(({shot})=>shot);
assert.equal(library.nextStory.get(huangDaopoId).story_id,id);
assert.equal(library.nextStory.get(id).story_id,"emotion-v4-dou-e");
assert.deepEqual(frames.map(({shot})=>shot.map),["dadu","dadu","dadu","today","today","today"]);
const routes=frames.flatMap(({shot})=>shot.actions.filter(action=>action.type==="route"));
assert.deepEqual(routes.map(action=>action.paths[0]),[["wuxing","dadu"],["dadu","jinan"],["jinan","wuxing"]]);
assert(routes.every(action=>action.approximate&&action.arrow&&action.traveler));
assert(intro.actions.some(action=>action.place==="wuni"&&action.type==="city-control"));
assert(office.actions.some(action=>action.state==="workerBack"&&action.place==="jinan"));
assert(friends.actions.some(action=>action.name==="周密"&&action.place==="hangzhou"));
assert(landscape.scene.places.que.coords[0]<landscape.scene.places.hua.coords[0]);
assert.deepEqual(landscape.actions.filter(action=>action.type==="zhao-mengfu-visual").map(action=>action.state),
  ["unroll","quePainting","huaPainting","peopleOnPaper"]);
assert.equal(directions.spoken.find(line=>line.kind==="quote").text,library.byStory.get(id).story.quote.text);
assert.equal(materialFor(landscape).file,materialFor(end).file);
assert.equal(materialFor(end).place,"taipei");
for(const {shot,order} of frames){
  const voice=episodeAudio.shots.get(voiceKey(id,order));
  assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  assert(shot.sources.length>=2,shot.heading);
  for(const action of shot.actions){
    assert(!action.place || actionPlaceExists(shot,action,action.place),shot.heading);
    for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
    assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
  }
}
}
{
  const id="emotion-v4-dou-e", frames=storyBranch(library,spine,id).frames;
  const [opening,home,trial,vows,retrial,memory]=frames.map(({shot})=>shot);
  const states=shot=>shot.actions.filter(action=>action.type==="dou-e-visual").map(action=>action.state);
  assert.equal(library.byStory.get(id).story.evidence,"literature");
  assert.equal(library.nextStory.get("emotion-v4-zhao-mengfu").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-middle-deng-letter");
  assert(opening.actions.some(action=>action.name==="关汉卿"&&action.place==="dadu"));
  assert.deepEqual(states(opening),["form","names"]);
  assert.deepEqual(states(home),["debt","family","twoWomen","intrusion"]);
  assert.deepEqual(states(trial),["soup","wrongBowl","accused","protect","confession","verdict"]);
  assert.equal(trial.spoken.find(line=>line.kind==="quote").text,library.byStory.get(id).story.quote.text);
  assert.equal(trial.quote.text,trial.spoken.find(line=>line.kind==="quote").text);
  assert.deepEqual(states(vows),["backStreet","farewell","silk","snow","drought","fulfilled"]);
  assert.deepEqual(states(retrial),["inspector","reopened","doctor","witness","cleared","care"]);
  assert([home,trial,vows,retrial].every(shot=>shot.evidenceLabel.startsWith("戏曲情节")));
  assert.equal(trial.scene.places.chuzhou.precision,"region");
  assert(memory.actions.some(action=>action.state==="versions"&&action.place==="yangzhou"));
  assert.equal(memory.relatedStories[0].id,"emotion-middle-deng-letter");
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    assert(shot.actions.every(action=>action.type!=="route"),shot.heading);
    for(const action of shot.actions){
      assert(!action.place || actionPlaceExists(shot,action,action.place),shot.heading);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
}
{
  const id="emotion-middle-deng-letter", frames=storyBranch(library,spine,id).frames;
  const [intro,receipt,trip,meeting,courier,ending]=frames.map(({shot})=>shot);
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  assert.equal(library.nextStory.get("emotion-v4-dou-e").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"guard-yuan-anqing");
  assert(intro.actions.some(action=>action.name==="邓文原"));
  assert(intro.caption.includes("落笔地点未详"));
  assert.deepEqual(routes(receipt).map(action=>action.paths[0]),[["qianshan","xinzhou"]]);
  assert.deepEqual(routes(trip).map(action=>action.paths[0]),
    [["xinzhou","yushan"],["yushan","yongfeng"],["yongfeng","qianshan"],["qianshan","dexing"]]);
  assert(trip.actions.some(action=>action.state==="uncertainReturn"&&action.locate===false));
  assert.equal(trip.scene.places.yongfeng.mapName,"永丰");
  assert.equal(materialFor(receipt).beat,"deng-family-first");
  assert.equal(materialFor(ending).beat,"deng-family-rubbing");
  assert.deepEqual(routes(meeting).map(action=>action.paths[0]),[["xuancheng","hangzhou"]]);
  assert.match(routes(meeting)[0].direction,/信中提议/);
  assert.equal(routes(courier).length,0);
  assert(courier.actions.some(action=>action.state==="unlocated"&&action.locate===false));
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    assert(routes(shot).every(action=>action.approximate&&action.arrow&&action.traveler));
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
    }
  }
}
{
  const id="guard-yuan-anqing", frames=storyBranch(library,spine,id).frames;
  const [intro,,farming,defences,river,siege,loss,ending]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get("emotion-middle-deng-letter").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"civilian-yuan-wang-qingfu");
  assert.equal(intro.contextMap.references[0].shape.year,1300);
  assert.deepEqual(intro.actions.find(action=>action.type==="territory-context").places,[]);
  assert.deepEqual(intro.actions.filter(action=>action.type==="city-control").map(action=>action.owner),
    ["aq-yuan","aq-yuan","aq-song","aq-tianwan","aq-yingtian","aq-pingjiang","aq-yuan"]);
  assert(farming.actions.some(action=>action.state==="porridge"));
  assert(defences.actions.some(action=>action.state==="shield"));
  assert.deepEqual(river.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),
    [["upstream","xiaogushan"],["xiaogushan","anqing"],["xiaogushan","shankou","anqing"]]);
  assert.deepEqual(siege.actions.filter(action=>action.type==="anqing-visual").map(action=>action.state),
    ["eastGate","westGate","southGate","surrounded","westDefence","fallen"]);
  assert(siege.actions.filter(action=>action.place).every(action=>action.place==="anqing"));
  assert(loss.actions.some(action=>action.state==="hanJian") && loss.actions.some(action=>action.state==="townspeople"));
  assert.equal(ending.relatedStories[0].id,"civilian-yuan-wang-qingfu");
  for(const {shot,order} of frames) {
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions) {
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate && action.arrow && action.riverTrack==="Yangtze");
    }
  }
}
{
  const id="civilian-yuan-wang-qingfu", frames=storyBranch(library,spine,id).frames;
  const [opening,land,exchange,redemption,witnesses,discovery]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get("guard-yuan-anqing").story_id,id);
  assert(opening.actions.some(action=>action.cue==="地图向北走" && action.view));
  assert(!opening.actions.some(action=>action.type==="route"));
  assert.deepEqual(land.actions.filter(action=>action.type==="character").map(action=>action.name),["王清甫","王福元"]);
  assert(land.actions.some(action=>action.state==="limits" && action.locate===false));
  const visuals=shot=>shot.actions.filter(action=>action.type==="land-deed-visual").map(action=>action.state);
  assert.deepEqual(visuals(exchange),["giveLand","payment","grainNotNotes","useUnknown"]);
  assert.deepEqual(visuals(redemption),["noDeadline","returnLand","keepFarming","outcomeUnknown"]);
  assert(witnesses.actions.some(action=>action.state==="liability"));
  assert.equal(discovery.map,"today");
  assert.notDeepEqual(discovery.scene.places.cave.coords,discovery.scene.places.longhua.coords);
  assert.equal(discovery.scene.places.cave.precision,"region");
  assert(discovery.actions.some(action=>action.state==="hiddenUnknown"));
  for(const {shot,order} of frames) {
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions) {
      if(action.place)assert(actionPlaceExists(shot,action,action.place),action.place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
    }
  }
}
{
const fangGroup=spine.forStory.get(fangXiaoruId);
const [fangFeature]=fangGroup.preludes;
const fangBranch=storyBranch(library,spine,fangXiaoruId).frames;
assert(fangFeature.storyModule);
assert.deepEqual(spine.units.slice(huangFeature.index,fangFeature.index+1).map(unit=>unit.key),
  [huangDaopoId,"song-liao-jin-yuan-end","ming",fangXiaoruId]);
assert.equal(spine.units[fangFeature.index+1],fangGroup.entry);
assert.equal(fangGroup.story,yuQianId);
assert.equal(fangFeature.frames.length,10);
assert.deepEqual(fangFeature.frames.map(frame=>frame.shot),fangBranch.map(frame=>frame.shot));
const [yuanEnd,foundMing,curbPrinces,beipingBattles,headSouth,crossRiver,fangLife,fangDeath,tenClans,fangMemory]=
  fangFeature.frames.map(frame=>frame.shot);
assert(yuanEnd.actions.some(action=>action.place==="poyang"&&action.beat==="poyang-fought"));
assert.deepEqual([foundMing.map,foundMing.next_map],["dadu","ming-beijing"]);
assert.deepEqual(foundMing.initialTerritories,["oldYuan"]);
assert.deepEqual(foundMing.actions.find(action=>action.type==="territory-context").places,["earlyMing","northYuan"]);
assert.equal(foundMing.actions.find(action=>action.type==="territory-context").cue,foundMing.cutCue);
assert.deepEqual(curbPrinces.initialTerritories,["laterMing","northYuan"]);
assert(curbPrinces.actions.some(action=>action.beat==="zhou-prince-first"));
assert(beipingBattles.actions.some(action=>action.tone==="retreat"&&action.paths[0][0]==="jinan"));
assert.deepEqual(headSouth.actions.find(action=>action.paths?.[0].includes("lingbi")&&
  action.paths[0].includes("guazhou")).paths[0],["lingbi","sizhou","xuyi","yangzhou","guazhou"]);
const crossing=crossRiver.actions.find(action=>action.traveler==="boat");
assert(crossing.water&&crossing.approximate);
assert.deepEqual(crossing.paths,[["guazhou","zhenjiang"]]);
assert(crossRiver.actions.some(action=>action.beat==="gate-opens"&&action.place==="jinchuan"));
assert(fangLife.people.some(person=>person.name==="方孝孺"));
assert(fangDeath.spoken.some(cue=>cue.kind==="quote"&&cue.text===fangFeature.story.quote.text));
assert(tenClans.actions.some(action=>action.beat==="registered-count"&&action.detail.includes("抄没")));
assert(tenClans.actions.some(action=>action.beat==="claimed-death-count"&&action.detail.includes("后出")));
assert.deepEqual(fangMemory.relatedStories.map(story=>story.id),[fangGroup.story]);
for(const [frames,timing] of [[fangFeature.frames,audio],[fangBranch,episodeAudio]]){
  for(const {unit,order,shot} of frames){
    const record=timing.shots.get(voiceKey(unit.key,order));
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      const places=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(places.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
      for(const cue of [action.cue,action.until,shot.cutCue].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
      }
      assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
    }
  }
}
}
{
  const group=spine.forStory.get(yuQianId);
  const yu=spine.units[group.entry.index+1];
  assert.equal(yu.key,yuQianId);
  assert.equal(spine.units[group.entry.index-1].key,fangXiaoruId);
  assert.equal(spine.units[group.handoff.index+1].group.id,"emotion-fl-wang-yangming");
  const main=[...group.entry.frames,...yu.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,yuQianId).frames;
  assert.deepEqual(main.map(frame=>frame.shot),branch.map(frame=>frame.shot));
  assert.equal(main.length,10);
  const [context,expedition,preparation,approach,battle,returnToCapital,coup,trial,burial,memorial]=
    main.map(frame=>frame.shot);
  assert.deepEqual(context.initialTerritories,["ming1449","oirat1449","joseon"]);
  assert.deepEqual(expedition.actions.find(action=>action.tone==="retreat").paths,[["datong","xuanfu","tumu"]]);
  assert(preparation.actions.some(action=>action.traveler==="supply"&&action.paths[0][0]==="tongzhou"));
  assert(preparation.actions.some(action=>action.traveler==="refugees"));
  assert(approach.actions.some(action=>action.beat==="pass-lost"&&action.place==="zijingguan"));
  assert.deepEqual(battle.actions.filter(action=>["desheng-holds","xizhi-holds","civilians-help"].includes(action.beat))
    .map(action=>action.place),["desheng","xizhi","zhangyi"]);
  const walls=battle.actions.find(action=>action.tone==="city-wall").paths[0];
  assert.equal(walls[0],walls.at(-1));
  assert.deepEqual(battle.fullMapContext.initialTerritories,context.initialTerritories);
  const returnRoute=returnToCapital.actions.find(action=>action.direction==="英宗经居庸关南归");
  assert(returnRoute.paths[0].includes("juyongguan"));
  assert.deepEqual(coup.actions.find(action=>action.type==="route").paths,[["nanpalace","donghuamen","fengtian"]]);
  assert(trial.spoken.some(cue=>cue.kind==="quote"&&cue.text===yu.story.quote.text));
  assert(burial.actions.some(action=>action.beat==="duoer-mourns"));
  assert(memorial.actions.some(action=>action.beat==="hangzhou-memorial"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const record=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      assert(shot.sources.length>=2,shot.heading);
      for(const action of shot.actions){
        const places=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(places.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const cue of [action.cue,action.until].filter(Boolean)){
          assert(record.cues.some(line=>line.text.includes(cue)),cue);
        }
        assert(cueStart(action,record.cues,shot.cueWithinLine)<record.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(panJixunId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,panJixunId).frames;
  assert.equal(unit.key,panJixunId);
  assert.equal(library.nextStory.get("guard-mq-taizhou").story_id,panJixunId);
  assert.equal(spine.units[group.entry.index-1],spine.forStory.get(yuQianId).handoff);
  assert.equal(spine.units[group.handoff.index+2].key,"civilian-ming-suzhou-five");
  assert.equal(main.length,9);
  assert.deepEqual(main.map(frame=>frame.shot),branch.map(frame=>frame.shot));
  const [map,newCanal,sunkBoats,twoFloods,dikes,confluence,laterFloods,record,end]=main.map(frame=>frame.shot);
  const tracks=Object.fromEntries(map.actions.filter(action=>action.type==="route").map(action=>[action.tone,action.paths[0]]));
  assert.equal(tracks["pan-huai"].at(-1),"qingkou");
  assert(tracks["pan-yellow"].includes("qingkou")&&tracks["pan-canal"].includes("qingkou"));
  assert(!tracks["pan-canal"].includes("xiazhen"),"1565年前不能走新河");
  assert(map.spoken[0].text.includes("戚继光")&&map.spoken[0].text.includes("沛县"));
  assert.deepEqual(map.actions.filter(action=>action.type==="river-works").map(action=>action.state),["shared","silt","flood"]);
  assert.deepEqual(newCanal.actions.find(action=>action.direction?.includes("南阳新河")).paths,[["nanyang","xiazhen","liucheng"]]);
  assert.deepEqual(newCanal.actions.filter(action=>action.type==="river-works").map(action=>action.state),["newChannel","clear","newTraffic"]);
  assert(sunkBoats.actions.some(action=>action.beat==="boats-lost"));
  assert(twoFloods.actions.some(action=>action.paths?.[0].includes("northSpill")));
  assert.deepEqual(dikes.actions.filter(action=>action.type==="river-works").map(action=>action.state),["spread","scour","near","far","high"]);
  assert(confluence.actions.some(action=>action.tone==="pan-dyke"));
  assert(confluence.actions.some(action=>action.beat==="workers-at-gate"));
  assert.deepEqual(confluence.actions.filter(action=>action.type==="river-works").map(action=>action.state),["storage","flush","gate","open","clear"]);
  assert(laterFloods.actions.some(action=>action.beat==="sizhou-inundation"));
  assert(laterFloods.actions.some(action=>action.state==="backwater"));
  assert(record.spoken.some(cue=>cue.kind==="quote"&&cue.text===unit.story.quote.text));
  assert(end.relatedStories.some(story=>story.id==="civilian-ming-suzhou-five"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const audioFrame=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(audioFrame.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      assert(shot.sources.length>=2,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const cue of [action.cue,action.until].filter(Boolean)){
          assert(audioFrame.cues.some(line=>line.text.includes(cue)),cue);
        }
        assert(cueStart(action,audioFrame.cues,shot.cueWithinLine)<audioFrame.length,shot.heading);
      }
    }
  }
}

for(const [id,next,phases] of [
  [suzhouFiveId,xuJingwenId,[
    ["suzhou-zhou"],["warrant-in-suzhou","suzhou-crowd"],[],["zhu-brings-food","zhou-dies-in-custody"],["five-at-shantang"],
  ]],
  [xuJingwenId,"emotion-exp-jiangyin",[
    ["xintang-mooring"],["dai-clothes","locals-ferry","jingwen-porridge","ai-no-news"],["xu-retrieves"],
    ["sidansi-welcome","old-plum"],["jingwen-tomb"],
  ]],
]){
  const group=spine.forStory.get(id);
  const detail=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...detail.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,id).frames;
  assert.equal(detail.key,id);
  assert.deepEqual(main.map(({shot})=>shot),branch.map(({shot})=>shot));
  assert.equal(main.length,phases.length);
  assert(main.at(-1).shot.relatedStories.some(story=>story.id===next));
  main.forEach(({shot},index)=>{
    assert(phases[index].every(beat=>shot.actions.some(action=>action.beat===beat)),shot.heading);
    const context=shot.fullMapContext;
    assert(context.initialTerritories.every(key=>context.contextMap.territories[key]?.length),shot.heading);
  });
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)){
          assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        }
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}

{
  const group=spine.forStory.get(jiangyinId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,jiangyinId).frames;
  assert.equal(unit.key,jiangyinId);
  assert.equal(spine.units[group.handoff.index+2].key,"emotion-v4-dai-mingshi");
  assert.deepEqual(main.map(({shot})=>shot),branch.map(({shot})=>shot));
  const [entry,river,county,food,relief,breach,memory]=main.map(({shot})=>shot);
  for(const [shot,before,after] of [
    [entry,"beijing-1644-shun","beijing-1644-qing"],
    [river,"nanjing-1645","nanjing-1645-captured"],
  ]){
    assert.equal(cues.get(shot.map).segments[shot.segment].transition,before);
    assert.equal(cues.get(shot.next_map).segments[shot.nextSegment].transition,after);
  }
  assert.deepEqual(county.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),
    [["jiangyin","shashan"],["shashan","jiangyin"]]);
  assert.deepEqual(food.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1,2,3]);
  assert(relief.actions.some(action=>action.paths?.[0].includes("chongming")));
  assert(relief.actions.some(action=>action.paths?.[0].includes("jingjiang")));
  assert(breach.actions.some(action=>action.layout==="walled-city"));
  assert(breach.actions.some(action=>action.state==="ending"&&action.cue==="最后城墙出现缺口"));
  assert(breach.spoken.some(cue=>cue.kind==="quote"&&cue.text===unit.story.quote.text));
  assert(memory.actions.some(action=>action.beat==="yinbai-burial"));
  assert(memory.relatedStories.some(story=>story.id==="emotion-v4-dai-mingshi"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)){
          assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        }
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
      if(shot.cutCue) assert(voice.cues.some(line=>line.text.includes(shot.cutCue)),shot.cutCue);
    }
  }
}

{
  const group=spine.forStory.get(daiMingshiId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,daiMingshiId).frames;
  assert.equal(unit.key,daiMingshiId);
  assert.equal(spine.units[group.entry.index-1],spine.forStory.get(jiangyinId).handoff);
  assert.equal(spine.units[group.handoff.index+2].key,"emotion-hero-guan-chen");
  assert.deepEqual(main.map(({shot})=>shot),branch.map(({shot})=>shot));
  const [opening,letters,printing,charge,decision,returning,memory]=main.map(({shot})=>shot);
  assert.equal(opening.map,"qing-south");
  assert.equal(opening.segment,2,"康熙年例不得误拿南京失守前布局");
  assert.deepEqual(letters.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1,2,3]);
  assert(letters.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  assert(printing.actions.some(action=>action.traveler==="party"&&action.paths[0].at(-1)==="beijing"));
  assert(charge.actions.some(action=>action.beat==="letter-as-evidence"));
  assert(decision.actions.some(action=>action.beat==="initial-ningguta"&&action.place==="ningguta"));
  assert(decision.actions.some(action=>action.beat==="fang-exile-bukui"&&action.place==="bukui"));
  assert(returning.actions.some(action=>action.traveler==="cart"&&action.paths[0].join("/")==="beijing/tongcheng"));
  assert.equal(materialFor(memory).file,"assets/tour/sources/dai-nanshan-cover.webp");
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(guanChenId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,guanChenId).frames;
  assert.equal(main.length,9);
  assert.deepEqual(main.slice(0,-1).map(({shot})=>shot.spoken),branch.slice(0,-1).map(({shot})=>shot.spoken));
  assert(main.at(-1).shot.relatedStories.some(story=>story.id===linJueminId));
  assert.equal(spine.units[group.entry.index-1].key,"emotion-v4-nalan-lushi-link");
  assert.equal(spine.units[group.handoff.index+2].key,"emotion-hero-lin-juemin");
  const [humen,coast,outer,inner,confluence,defense,battle,burial,ending]=branch.map(({shot})=>shot);
  assert(humen.actions.some(action=>action.paths?.[0].join("/")==="pearl/humentide/wuyong/guangzhou"));
  assert(coast.actions.some(action=>action.traveler==="boat"&&action.paths[0].at(-1)==="dagu"));
  assert(outer.actions.some(action=>action.beat==="lian-in-shajiao"&&action.place==="shajiao"));
  assert.deepEqual(inner.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1,2]);
  assert(inner.actions.some(action=>action.beat==="shajiao-burial"&&action.place==="baicaoshan"));
  assert(confluence.actions.some(action=>action.paths?.[0].join("/")==="wusong/huangpu/huangpuBend/huangpuCity"));
  assert(confluence.actions.some(action=>action.paths?.[0].at(-1)==="nanjing"));
  assert(defense.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  const {eastBattery,westBattery}=defense.scene.places;
  assert(eastBattery.coords[0]>westBattery.coords[0]);
  assert(humen.waterDetail.rings.length>0&&defense.waterDetail.rings.length>0);
  assert(battle.actions.some(action=>action.beat==="named-wusong-defenders"));
  assert(burial.actions.some(action=>action.paths?.[0].join("/")==="westBattery/jiading"));
  assert(ending.actions.some(action=>action.beat==="nanking-treaty"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      assert(shot.sources.length>=2,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(linJueminId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,linJueminId).frames;
  assert.equal(main.length,9);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  assert.equal(spine.units[group.entry.index-1].key,"emotion-exp-lin-zexu-link");
  const [opening,organizers,departure,writing,choice,uprising,delivery,republic,donation]=branch.map(({shot})=>shot);
  assert.deepEqual([opening.map,opening.next_map],["taiwan-before","taiwan"]);
  assert(organizers.actions.some(action=>action.beat==="hongkong-partys-hub"&&action.place==="hongkong"));
  assert(departure.actions.some(action=>action.traveler==="boat"&&action.paths[0][0]==="mawei"&&action.paths[0].at(-1)==="hongkong"));
  assert.deepEqual(writing.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1]);
  assert.equal(materialFor(writing).file,"assets/tour/sources/lin-letter-manuscript.webp");
  assert(choice.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  assert(uprising.actions.some(action=>action.traveler==="boat"&&action.paths[0][0]==="hongkong"&&action.paths[0].at(-1)==="guangzhou"));
  assert(delivery.actions.some(action=>action.traveler==="letter"&&action.approximate&&action.paths[0].join("/")==="hongkong/zaoti"));
  assert(delivery.people.some(person=>person.name==="陈意映")&&delivery.people.some(person=>person.name==="林仲新"));
  assert.deepEqual([republic.map,republic.next_map],["wuchang-turn","republic-formed"]);
  assert.equal(materialFor(donation).file,materialFor(writing).file);
  assert(donation.actions.some(action=>action.place==="museum"&&action.beat==="lin-letter-donation"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      assert(shot.sources.length>=2,shot.heading);
      const actions=shot.cutCue?[...shot.actions,{cue:shot.cutCue,fallback:shot.cutAfter}]:shot.actions;
      for(const action of actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(songJiaorenId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,songJiaorenId).frames;
  assert.equal(main.length,9);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  assert.equal(spine.units[group.handoff.index+1].key,"emotion-horizon-palace-relics-map");
  const [opening,early,idea,election,planned,hospital,investigation,judgment,memory]=branch.map(({shot})=>shot);
  assert.deepEqual([opening.map,opening.next_map],["wuchang-turn","republic-formed"]);
  assert(early.actions.some(action=>action.place==="wuchang"&&action.beat==="hubei-charter"));
  assert.deepEqual(idea.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1,2]);
  const seats=election.actions.find(action=>action.type==="person-chain").rows;
  assert.deepEqual(seats.map(({event})=>event),["国民党 269 / 596 席","国民党 123 / 274 席","席位最多，均未过半"]);
  assert(planned.actions.filter(action=>action.type==="route").every(action=>action.approximate&&!action.traveler));
  assert.equal(materialFor(planned).file,"assets/tour/sources/song-shanghai-station-1908.webp");
  assert(hospital.actions.some(action=>action.traveler==="party"&&action.paths?.[0].join("/")==="northStation/railwayHospital"));
  assert(investigation.actions.some(action=>action.traveler==="letter"));
  assert(judgment.actions.some(action=>action.beat==="daliyuan-finds-hong-liable")&&judgment.actions.some(action=>action.beat==="yuan-zhao-question"));
  assert(memory.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      assert(shot.sources.length>=2,shot.heading);
      const actions=shot.cutCue?[...shot.actions,{cue:shot.cutCue,fallback:shot.cutAfter}]:shot.actions;
      for(const action of actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(palaceRelicsId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,palaceRelicsId).frames;
  assert.equal(main.length,10);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  assert.equal(spine.units[group.entry.index-1].key,"emotion-v4-angel-island-link");
  assert.equal(spine.units[group.handoff.index+2].key,"emotion-v3-xinan-lianda");
  const [opening,shipment,inventory,south,middle,north,workers,east,sea,legacy]=branch.map(({shot})=>shot);
  assert(opening.actions.some(action=>action.beat==="shanhaiguan-threatens-beiping"));
  assert(shipment.actions.some(action=>action.traveler==="rail"&&action.paths[0].at(-1)==="pukou"));
  assert(shipment.actions.some(action=>action.traveler==="boat"&&action.paths[0][0]==="pukou"&&action.paths[0].at(-1)==="shanghai"));
  assert(inventory.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  assert.deepEqual([south.map,south.segment,south.next_map,south.nextSegment],["wartime-control",0,"wartime-control",1]);
  assert(south.actions.some(action=>action.paths?.[0].at(-1)==="baxian"));
  assert(middle.actions.some(action=>action.paths?.[0].join("/")==="chongqing/yibin/angu"));
  assert(north.actions.some(action=>action.paths?.[0].join("/")==="baoji/hanzhong/chengdu/emei"));
  assert.equal(materialFor(north).file,"assets/tour/sources/palace-er-shi-drum.webp");
  assert(workers.people.some(person=>person.name==="窦洪海")&&workers.people.some(person=>person.name.includes("张有贵")));
  assert(east.actions.some(action=>action.paths?.[0][0]==="chongqing"&&action.paths[0].at(-1)==="nanjing"));
  const batches=sea.actions.filter(action=>action.type==="person-chain");
  assert.deepEqual(batches.map(action=>action.active),[0,1,2]);
  assert.deepEqual(batches[0].rows.map(({event})=>Number(event.split("箱")[0])),[320,1680,972]);
  assert(legacy.actions.some(action=>action.beat==="boxes-remain-nanjing"));
  assert(legacy.actions.some(action=>action.paths?.[0].join("/")==="beikou/taipei"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      assert(shot.sources.length>=2,shot.heading);
      const actions=shot.cutCue?[...shot.actions,{cue:shot.cutCue,fallback:shot.cutAfter}]:shot.actions;
      for(const action of actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(liandaId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,liandaId).frames;
  assert.equal(main.length,10);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  assert.equal(spine.units[group.entry.index-1].key,"emotion-horizon-palace-relics-link");
  assert.equal(spine.units[group.handoff.index+2].key,"emotion-folk-lisbon-maru");
  const [opening,changsha,roads,walk,neighbors,rooms,alarm,reopening,cargo,legacy]=branch.map(({shot})=>shot);
  assert(opening.actions.some(action=>action.beat==="nankai-campus-bombed"));
  assert(changsha.actions.some(action=>action.beat==="nanyue-liberal-arts"));
  for(const [path,traveler] of [
    ["hongkong/haiphong","boat"],["haiphong/hanoi/hekou/kunming","rail"],
    ["changsha/guilin/liuzhou/nanning/yueBoundary/hanoi/hekou/kunming","cart"],
    ["changsha/changde/yuanling/yuping/guiyang/anshun/qujing/kunming","party"],
  ]) assert(roads.actions.some(action=>action.paths?.[0].join("/")===path&&action.traveler===traveler),path);
  assert(walk.actions.some(action=>action.paths?.[0].join("/")==="yuanling/huangxian"&&action.traveler==="cart"));
  assert(walk.actions.some(action=>action.beat==="lianda-arrives-after-68-days"));
  assert(neighbors.actions.some(action=>action.beat==="yuping-residents-open-doors"));
  assert(neighbors.actions.some(action=>action.beat==="zeng-lectures-at-zhenyuan"));
  assert(rooms.actions.some(action=>action.paths?.[0].join("/")==="mengzi/kunming"));
  for(const beat of ["wuhua-early-warning","lianda-alarm-interrupts-class","lianda-class-resumes"])
    assert(alarm.actions.some(action=>action.beat===beat));
  assert(alarm.actions.some(action=>action.paths?.[0].join("/")==="hillside/kunming"));
  assert.deepEqual([reopening.map,reopening.segment],["postwar-surrender",3]);
  assert.deepEqual(reopening.actions.filter(action=>action.type==="focus").slice(-3).map(action=>action.place),["pku","tsinghua","nankai"]);
  assert(cargo.actions.some(action=>action.paths?.[0].join("/")==="tianjinPort/pku"&&action.traveler==="rail"));
  assert(legacy.actions.some(action=>action.beat==="normal-college-stays-kunming"));
  assert(legacy.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(lisbonMaruId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,lisbonMaruId).frames;
  assert.equal(main.length,8);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  assert.equal(spine.units[group.entry.index-1].key,"emotion-ed-burma-road-link");
  assert.equal(spine.units[group.handoff.index+1].key,"republic-end");
  const [opening,sinking,rescue,ashore,cave,boats,inland,legacy]=branch.map(({shot})=>shot);
  assert(opening.actions.some(action=>action.beat==="lisbon-maru-departs-hong-kong"));
  assert(sinking.actions.some(action=>action.traveler==="transport"&&action.paths[0][0]==="hongkong"));
  assert(sinking.actions.some(action=>action.beat==="lisbon-hit-october-one"));
  assert(sinking.actions.some(action=>action.beat==="lisbon-sinks-october-two"));
  assert.deepEqual(sinking.scene.places.wreck.coords,[122.75865,30.22901]);
  assert.deepEqual(rescue.scene.places.miaozihu.coords,[122.68,30.2]);
  assert.deepEqual(rescue.scene.places.qingbang.coords,[122.705,30.202]);
  assert(rescue.waterDetail.landRings.length, "东极近景须显示两个岛岸");
  for(const island of ["miaozihu","qingbangLanding"]){
    assert(rescue.actions.some(action=>action.traveler==="skiff"&&action.paths[0][0]===island),island);
    assert(rescue.actions.some(action=>action.traveler==="skiff"&&action.paths[0].at(-1)===island),island);
  }
  assert(rescue.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  assert(ashore.actions.some(action=>action.type==="float"&&action.text.includes("106 ＋ 青浜项 278 ＝ 384")));
  assert(cave.actions.some(action=>action.beat==="three-hidden-in-xiaowan-cave"));
  assert(boats.actions.some(action=>action.paths?.[0].join("/")==="qingbangLanding/huluSea/hulu"));
  assert(boats.actions.some(action=>action.beat==="liuheng-stop-in-recollections"));
  assert(boats.actions.some(action=>action.paths?.[0].join("/")==="zhitou/guojuCoast"&&action.traveler==="skiff"));
  assert(inland.actions.some(action=>action.paths?.[0].join("/")==="xiangshan/yunhe"));
  assert(inland.actions.some(action=>action.type==="bearing"&&action.paths[0].join("/")==="yunhe/chongqing"));
  assert(inland.actions.some(action=>action.beat==="chongqing-radio-broadcast"));
  assert(legacy.actions.some(action=>action.beat==="dongji-1948-archive-roll"));
  assert(legacy.related.some(link=>link.id==="civilian-modern-dachen"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(dachenId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,dachenId).frames;
  assert.equal(main.length,8);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  assert.equal(spine.units[group.handoff.index+1].key,"emotion-v3-tang-feifan-map");
  const [opening,islands,decision,boarding,crossing,settlement,livelihood,memory]=branch.map(({shot})=>shot);
  assert.equal(opening.map,"strait");
  assert.equal(opening.nextSegment,1);
  assert(opening.spoken.some(line=>line.text.includes(opening.cutCue)));
  assert(opening.actions.some(action=>action.beat==="dachen-1954-kinmen"));
  assert.equal(islands.physical_map,true);
  assert.deepEqual(islands.scene.places.upper.coords,[121.8983,28.4925]);
  assert.deepEqual(islands.scene.places.lower.coords,[121.8861,28.4458]);
  assert.deepEqual(islands.scene.places.yjs.coords,[121.8122,28.6106]);
  assert(islands.waterDetail.landRings.length>3,"大陈与一江山近景须显示真实岛岸");
  assert(islands.actions.some(action=>action.beat==="dachen-yijiangshan-changes-hands"));
  assert(decision.sources.some(([,url])=>url.endsWith("/d91")));
  assert.equal(materialFor(boarding).file,"assets/tour/sources/dachen-evacuation-80-g-654920.webp");
  assert(boarding.actions.some(action=>action.traveler==="skiff"&&action.paths[0].join("/")==="shore/transfer"));
  assert(crossing.actions.some(action=>action.traveler==="transport"&&action.paths[0].join("/")==="transfer/eastSea/northTaiwan/keelung"));
  assert(crossing.actions.some(action=>action.beat==="dachen-keelung-reception"));
  assert(settlement.actions.some(action=>action.beat==="dachen-islands-after-evacuation"));
  for(const place of ["fisheryKeelung","toucheng","hualien","fugang","qijin","ligang"]){
    assert(settlement.actions.some(action=>action.type==="actor"&&action.place===place&&action.symbol==="house"),place);
  }
  assert(livelihood.people.some(person=>person.name==="郑先生"));
  assert(livelihood.actions.some(action=>action.paths?.[0].join("/")==="qijin/ligang"));
  assert(memory.people.some(person=>person.name==="王先生"));
  assert(memory.actions.some(action=>action.beat==="dachen-memory-in-hualien"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(dengJiaxianId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,dengJiaxianId).frames;
  assert.equal(main.length,7);
  assert.deepEqual(main.slice(0,-1).map(({shot})=>shot.spoken),branch.slice(0,-1).map(({shot})=>shot.spoken));
  assert.deepEqual(main.at(-1).shot.spoken.slice(0,-1),branch.at(-1).shot.spoken.slice(0,-1));
  assert.equal(spine.units[group.entry.index-1].key,"emotion-ed-abing-link");
  assert.equal(spine.units[group.handoff.index+1].key,"emotion-v4-tangshan-earthquake-map");
  const [opening,home,west,correspondence,tutoring,hospital,memory]=branch.map(({shot})=>shot);
  assert(opening.actions.some(action=>action.beat==="deng-1958-beijing"));
  assert(opening.actions.some(action=>action.beat==="deng-confidential-assignment-1958"));
  assert(home.spoken.some(line=>line.text.includes("起初仍在北京")));
  assert(home.people.some(person=>person.name==="许鹿希"));
  assert.equal(west.scene.places.northwestern.precision,"region");
  assert.equal(west.scene.places.northwestern.extent.length,4);
  assert(west.actions.some(action=>action.symbol==="region"&&action.places.includes("northwestern")));
  assert(!west.actions.some(action=>action.place==="northwestern"||action.paths?.flat().includes("northwestern")));
  assert(west.actions.some(action=>action.type==="bearing"&&action.approximate&&action.paths[0].join("/")==="beijing/westward"));
  assert(west.actions.some(action=>action.beat==="deng-xu-learns-after-news"));
  assert(correspondence.actions.some(action=>action.traveler==="letter"&&action.paths[0].join("/")==="beijing/shanghai"));
  assert(tutoring.actions.some(action=>action.beat==="deng-neighbor-yu-helps"));
  assert(hospital.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  assert(hospital.actions.some(action=>action.beat==="deng-hu-carries-revisions"));
  assert(hospital.actions.some(action=>action.beat==="deng-death-1986"));
  assert(memory.actions.some(action=>action.beat==="deng-family-publishes-biography"));
  assert(memory.actions.some(action=>action.beat==="deng-family-preserves-manuscripts"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const unit=spine.units.find(item=>item.key===huangDanianId);
  const main=unit.frames;
  const branch=storyBranch(library,spine,huangDanianId).frames;
  assert(unit.storyModule);
  assert.equal(spine.units[unit.index-1].key,yingxiuId);
  assert.equal(spine.units[unit.index+1].key,"epilogue");
  assert.equal(main.length,7);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  const [opening,abroad,returned,research,teaching,succession,memory]=branch.map(({shot})=>shot);
  const routes=shot=>shot.actions.filter(action=>action.type==="journey-inset").map(action=>[action.from,action.to,action.traveler]);
  assert.equal(opening.spoken[0].kind,"context");
  assert(opening.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  assert.deepEqual(routes(abroad),[["changchun","leeds","plane"],["leeds","changchun","plane"],["changchun","cambridge","plane"]]);
  assert.deepEqual(routes(returned),[["changchun","cambridge","letter"],["cambridge","changchun","plane"]]);
  assert.notDeepEqual(abroad.scene.places.leeds.coords,abroad.scene.places.cambridge.coords);
  assert(abroad.insetAtlas.land.startsWith("M"));
  assert.deepEqual(research.actions.filter(action=>action.type==="survey-demo").map(action=>action.step),["carry","measure","interpret","test"]);
  assert(teaching.actions.some(action=>action.place==="yingxiu"&&action.beat==="huang-wenchuan-study-area"));
  assert.deepEqual(succession.people.map(person=>person.name),["于平","刘财","李桐林","马国庆"]);
  assert(succession.actions.some(action=>action.beat==="huang-2022-review"));
  assert.equal(memory.spoken[0].kind,"memory");
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,action.from,action.to,...(action.places||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        if(action.cue) assert(voice.cues.some(line=>line.text.includes(action.cue)),action.cue);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(zhangGuimeiId);
  const unit=spine.units[group.handoff.index+1];
  const main=unit.frames;
  const branch=storyBranch(library,spine,yingxiuId).frames;
  assert.equal(unit.key,yingxiuId);
  assert(unit.storyModule);
  assert.equal(spine.units[unit.index+1].key,huangDanianId);
  assert.equal(main.length,7);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  const [opening,roads,locals,relief,yu,ma,memory]=branch.map(({shot})=>shot);
  const has=(shot,beat)=>shot.actions.some(action=>action.beat===beat);
  assert.equal(opening.spoken[0].kind,"context");
  assert.deepEqual(opening.scene.places.epicenter.coords,[103.4,31]);
  assert.notDeepEqual(opening.scene.places.epicenter.coords,opening.scene.places.yingxiu.coords);
  assert.notDeepEqual(opening.scene.places.yingxiu.coords,opening.scene.places.weizhou.coords);
  assert(roads.actions.some(action=>action.type==="break"&&!action.traveler&&action.paths[0].includes("yingxiu")));
  assert(has(locals,"yingxiu-tan-and-teachers"));
  assert(has(locals,"yingxiu-water-through-gap"));
  assert(relief.actions.some(action=>action.traveler==="party"&&action.paths[0].join("/") === "zipingpu/yingxiu"));
  const boats=relief.actions.filter(action=>action.traveler==="skiff");
  assert.equal(boats.length,2);
  assert(boats.every(action=>action.water&&action.approximate));
  assert.deepEqual(boats[0].paths[0],[...boats[1].paths[0]].reverse());
  assert(has(yu,"yingxiu-yu-rescued"));
  assert(has(ma,"yingxiu-ma-rescued-179-hours"));
  assert(has(ma,"yingxiu-clinic-handoff"));
  assert(has(memory,"yingxiu-school-reopens"));
  assert.equal(memory.spoken[0].kind,"memory");
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.rings||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(zhangGuimeiId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,zhangGuimeiId).frames;
  assert.equal(main.length,7);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  assert.equal(spine.units[group.entry.index-1].key,"emotion-v4-tangshan-earthquake-link");
  assert.equal(spine.units[group.handoff.index+1].key,yingxiuId);
  const [opening,funds,enrollment,graduates,returns,alumni,closing]=branch.map(({shot})=>shot);
  const carries=(shot,traveler,path)=>shot.actions.some(action=>action.traveler===traveler&&action.paths?.[0].join("/")===path);
  assert(opening.actions.some(action=>action.type==="guidance"&&action.cue.includes("往西推")));
  assert(funds.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  assert(funds.actions.some(action=>action.beat==="huaping-city-and-county-fund"));
  assert(carries(enrollment,"family","shilongba/school"));
  assert.equal(enrollment.scene.places.shilongba.precision,"region");
  assert(enrollment.actions.some(action=>action.beat==="huaping-bed-name-slip"));
  assert(carries(graduates,"person","school/kunming"));
  assert(carries(graduates,"person","school/dehong"));
  assert(returns.actions.some(action=>action.place==="ninglang"&&action.beat==="huaping-ninglang-job-offer"));
  assert(!returns.actions.some(action=>action.paths?.flat().includes("ninglang")));
  assert(carries(returns,"person","kunming/school"));
  assert(carries(alumni,"person","dehong/maguan"));
  assert(alumni.actions.some(action=>action.beat==="huaping-liu-rehabilitation"));
  assert.equal(closing.spoken[0].kind,"memory");
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        if(action.cue) assert(voice.cues.some(line=>line.text.includes(action.cue)),action.cue);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
{
  const group=spine.forStory.get(veteransReturnId);
  const unit=spine.units[group.entry.index+1];
  const main=[...group.entry.frames,...unit.frames,...group.handoff.frames];
  const branch=storyBranch(library,spine,veteransReturnId).frames;
  assert.equal(main.length,8);
  assert.deepEqual(main.map(({shot})=>shot.spoken),branch.map(({shot})=>shot.spoken));
  assert.equal(spine.units[group.entry.index-1].key,"emotion-v3-tang-feifan-link");
  assert.equal(spine.units[group.handoff.index+1].key,"emotion-exp-nan-rendong-map");
  const [opening,jiang,campaign,policy,zhou,he,homecoming,search]=branch.map(({shot})=>shot);
  assert.equal(opening.map,"strait");
  assert(opening.actions.some(action=>action.beat==="veterans-from-deng"));
  assert(jiang.actions.some(action=>action.traveler==="plane"&&action.paths[0].join("/")==="guangzhou/shanghai"));
  assert(jiang.actions.some(action=>action.traveler==="rail"&&action.paths[0].join("/")==="shanghai/ningbo"));
  assert(jiang.actions.some(action=>action.traveler==="skiff"&&action.paths[0].join("/")==="ningbo/shenjiamen"));
  assert(jiang.actions.some(action=>action.beat==="veterans-jiang-meets-mother"));
  assert(campaign.spoken.some(line=>line.kind==="quote"&&line.text===unit.story.quote.text));
  for(const beat of ["veterans-association-founded","veterans-mothers-day-protest","veterans-june-leaflet-archive"]){
    assert(campaign.actions.some(action=>action.beat===beat),beat);
  }
  for(const beat of ["veterans-july-ends-martial-law","veterans-october-announcement","veterans-mainland-reception-notice","veterans-november-registration"]){
    assert(policy.actions.some(action=>action.beat===beat),beat);
  }
  assert(zhou.actions.some(action=>action.traveler==="plane"&&action.paths[0].join("/")==="hongkong/hongqiao"));
  assert(zhou.actions.some(action=>action.beat==="veterans-zhou-reunites-father"));
  assert(he.actions.some(action=>action.beat==="veterans-he-luohu-entry"));
  assert(homecoming.actions.some(action=>action.traveler==="rail"&&action.paths[0].join("/")==="beijing/wuhan/shiyan"));
  assert(homecoming.actions.some(action=>action.traveler==="car"&&action.paths[0].join("/")==="shiyan/fangxian"));
  assert(homecoming.actions.some(action=>action.beat==="veterans-he-reunites-siblings"));
  assert(homecoming.actions.some(action=>action.beat==="veterans-he-parents-graves"));
  assert(search.actions.some(action=>action.beat==="veterans-wang-changzhou-arrival"));
  assert(search.actions.some(action=>action.beat==="veterans-li-finds-children"));
  assert(search.actions.some(action=>action.beat==="veterans-family-search-column"));
  for(const [frames,timing] of [[main,audio],[branch,episodeAudio]]){
    for(const {unit,order,shot} of frames){
      const voice=timing.shots.get(voiceKey(unit.key,order));
      assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const action of shot.actions){
        const sites=[action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
        assert(sites.every(name=>shot.scene.places[name]?.coords.every(Number.isFinite)),shot.heading);
        for(const phrase of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(phrase)),phrase);
        assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
      }
    }
  }
}
const yizhouBranch=storyBranch(library,spine,hexi.story).frames;
for(const [frame,timing] of [...[wide,...feature.frames,...hexi.handoff.frames].map(frame=>[frame,audio]),
  ...yizhouBranch.map(frame=>[frame,episodeAudio])]){
  const {shot}=frame;
  const record=timing.shots.get(voiceKey(frame.unit.key,frame.order));
  assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
  assert(shot.sources?.length,shot.heading);
  const actions=shot.actions.flatMap(action=>[
    action,...(action.type==="stronghold"?[action.siege,action.hold,action.exhausted,action.ending]:[]),
  ]);
  for(const action of actions){
    assert([action.place,...action.places||[],...action.paths?.flat()||[]].filter(Boolean)
      .every(place=>shot.scene.places[place]),shot.heading);
    if(!action.cue) continue;
    const line=record.cues.find(item=>item.text.includes(action.cue));
    assert(line,action.cue);
    assert(cueStart(action,record.cues)<line.end,action.cue);
    assert(action.fallback<shot.time,action.cue);
  }
}
const close=feature.frames[2];
for(const [width,height] of [[390,425],[1120,850]]){
  const panorama=stageView({shot:wide.shot,scene:wide.shot.scene,kind:"guide"},width,height);
  const region=stageView({shot:close.shot,scene:close.shot.scene,story:close.unit.story,kind:"scene"},width,height);
  assert(panorama.bounds[2]-panorama.bounds[0]>region.bounds[2]-region.bounds[0]);
  assert.deepEqual(orientShot({shot:close.shot,scene:close.shot.scene,story:close.unit.story,order:3}),
    {when:"与长安隔绝期间",area:"伊州 · 北庭 · 安西",eraLabel:"唐 · 河西"});
}
const eras=spine.chapters.filter(item=>item.eras);
assert.deepEqual(Object.keys(openings),eras.map(chapter=>chapter.id));
assert(eras.every(chapter=>openings[chapter.id].preview?.trim()),"九个时代都需要速览");

{
  const ending=spine.units.at(-1);
  const previous=spine.units[ending.index-1];
  const frames=ending.frames;
  assert.equal(ending.key,"epilogue");
  assert.equal(previous.key,huangDanianId);
  assert.equal(previous.frames.at(-1).shot.continueTo,ending.key);
  assert(previous.frames.every(({shot})=>shot.mainVoice));
  assert.equal(frames.length,5);
  assert.equal(manifest.provider,"MiniMax");
  assert(!audio.chapters.has("epilogue"));
  const territory={window:{}};
  runInNewContext(load("../geography/territory.js"),territory);
  const bounds=Array.from(territory.window.TERRITORY_FULL_BOUNDS);
  let prior=audio.shots.get(voiceKey(previous.key,previous.frames.length-1));
  for(const frame of frames){
    const {shot,order}=frame;
    const voice=audio.shots.get(voiceKey(ending.key,order));
    assert.equal(voice.track.chapter,"modern");
    assert.equal(voice.track,prior.track);
    assert.equal(voice.start,prior.start+prior.length);
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    assert.equal(shot.map,"today");
    assert.deepEqual(shot.regionalCamera.bounds,bounds);
    let lastCue=-1;
    for(const action of shot.actions){
      if(action.place) assert(shot.scene.places[action.place],action.place);
      if(action.cue) assert(voice.cues.some(line=>line.text.includes(action.cue)),action.cue);
      const start=cueStart(action,voice.cues,shot.cueWithinLine);
      assert(start>=lastCue && start<voice.length,action.cue);
      lastCue=start;
    }
    prior=voice;
  }
  assert.equal(frames[0].shot.inheritCamera,true);
  assert.deepEqual(frames[0].shot.actions.at(-1).view,[106.5,32.5,1]);
  const visits=frames.at(-1).shot.visitSites;
  assert.deepEqual(visits.map(site=>site.id),["anyang","yunmeng","wuhan","dunhuang","hechuan","fuzhou","yingxiu","changchun"]);
  for(const visit of visits){
    assert(library.byStory.has(visit.storyId),visit.id);
    assert(new URL(visit.source[1]).protocol==="https:" && visit.description,visit.id);
    const [lon,lat]=visit.coords;
    assert(lon>=bounds[0] && lon<=bounds[2] && lat>=bounds[1] && lat<=bounds[3],visit.id);
  }
  assert.equal(frames.at(-1).shot.actions.at(-1).type,"visit-pins");
}

{
  const frames=chronologyPreview(library.chapters);
  const preview=json("overview/preview-voice/manifest.json");
  const timing=voiceTiming(preview,"preview-voice");
  assert.equal(preview.provider,"MiniMax");
  assert.equal(preview.voice,manifest.voice);
  assert.equal(timing.shots.size,frames.length);
  assert.deepEqual([...new Set(frames.map(({unit})=>unit.chapter.id))],["prologue","pre-qin","qin-han","wei-jin","sui-tang-five","song-liao-jin-yuan","ming","qing","republic","modern","epilogue"]);
  assert.equal(frames.filter(({shot})=>shot.catalogMap).length,1);
  assert(frames.at(-1).shot.catalogMap);
  for(const track of timing.chapters.values()){
    const hash=createHash("sha256").update(readFileSync(new URL("overview/preview-voice/"+track.file,site))).digest("hex").slice(0,12);
    assert(track.file.endsWith("-"+hash+".mp3"),track.file);
  }
  assert.deepEqual(readdirSync(new URL("overview/preview-voice/",site)).filter(name=>name.endsWith(".mp3")).sort(),
    preview.tracks.map(({file})=>file).sort());
  for(const {unit,order,shot} of frames){
    assert(cues.has(shot.map),shot.map);
    const recorded=timing.shots.get(voiceKey(unit.key,order));
    if(shot.next_map){
      assert(cues.has(shot.next_map),shot.next_map);
      assert(recorded.cues.some(line=>line.text.includes(shot.cutCue)),shot.cutCue);
      assert(cueStart({cue:shot.cutCue},recorded.cues,true)<recorded.length,shot.cutCue);
    }
    assert.deepEqual(recorded.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for(const action of shot.actions){
      const ids=[action.place,action.from,action.to,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean);
      assert(ids.every(id=>actionPlaceExists(shot,action,id)),shot.heading);
      if(action.cue) assert(recorded.cues.some(line=>line.text.includes(action.cue)),action.cue);
      assert(cueStart(action,recorded.cues,shot.cueWithinLine)<recorded.length,shot.heading);
    }
    for(const [id] of shot.related || []) assert(library.byStory.has(id),id);
    for(const [,url] of shot.sources){
      const source=new URL(url,site);
      if(source.protocol==="file:"){
        assert.equal(source.pathname,new URL("../geography/",site).pathname,url);
        assert([...cues.values()].some(cue=>source.hash==="#chapter/"+cue.chapter),url);
      }else assert.equal(source.protocol,"https:",url);
    }
  }
  console.log("全史概览样板校验通过："+frames.length+" 幕，"+(preview.duration/1000).toFixed(1)+" 秒。");
}

const guide=["# 华夏意难平 · 地图主线讲述稿","","**序章**","",spine.frames[0].shot.narration,"",
  "主导览沿 "+spine.groups.length+" 个主题讲述代表故事。全部 "+spine.ordered.length+" 篇都能从地图地点或故事目录打开。","",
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
    const directed=[biganId,wuZixuId,shangYangId,liMuId,qinLetterId,suWuLiLingId,gengGongId,jiKangId,zuTiId,liuYuId,xuanzangId,suiyangId,luoyangId,yangYeId,fanEstateId,yueWithdrawalId,yashanId,wenTianxiangId,guanChenId,linJueminId,songJiaorenId,palaceRelicsId,liandaId,lisbonMaruId,dachenId,dengJiaxianId,veteransReturnId,zhangGuimeiId].includes(group.story);
    const entry=group.entry.frames[0];
    const followup=directed
      ? group.handoff.frames.flatMap(frame=>["**转入下一篇**　"+recordedText(frame),...sourceLines(frame.shot)])
      : group.handoff.frames.length>1
      ? group.handoff.frames.flatMap(({shot})=>["- "+shot.orientation.when+" · "+shot.narration,...peopleLines(shot,"  ")])
      : ["**结果**　"+group.narrative.outcome,
        ...group.handoff.frames.flatMap(({shot})=>shot.peopleNarration?["",shot.peopleNarration.text,...peopleSources(shot)]:[]),
        "","**后续**　"+feature.story.episode.memory,"",group.link,...peopleLines(group.handoff.frames[0].shot)];
    const nextEpisode=[];
    for(let i=group.handoff.index+1;spine.units[i]?.storyModule&&spine.units[i].group===group;i++){
      const continuation=spine.units[i];
      nextEpisode.push("","**接续故事**　"+(continuation.caseTitle||continuation.story.shortName),"",
        ...continuation.frames.flatMap((frame,index)=>[(index+1)+". **"+frame.shot.heading+"** "+recordedText(frame),
          ...peopleLines(frame.shot,"   "),...sourceLines(frame.shot,"   ")]),"");
    }
    guide.push("### "+group.number+" · "+group.theme.title+"｜"+group.title,"",
      "**底图**　"+group.maps.map(id=>cues.get(id).label).join(" → "),"",
      "**时间和地点**　"+group.context.when+" · "+group.context.area,"",
      ...(group.preludes||[]).flatMap(prelude=>["**前情**　"+prelude.caseTitle,"",
        ...prelude.frames.flatMap((frame,i)=>[(i+1)+". **"+frame.shot.heading+"** "+recordedText(frame),
          ...peopleLines(frame.shot,"   "),...sourceLines(frame.shot,"   ")]),""]),
       "**这一站的问题**　"+group.narrative.question,"",entry.shot.narration,...peopleLines(entry.shot),...(directed?sourceLines(entry.shot):[]),"",
      "**代表故事**　"+feature.story.shortName,"",
      ...feature.frames.flatMap((frame,i)=>{
        const {shot}=frame;
        if(directed)return [(i+1)+". **"+shot.heading+"** "+recordedText(frame),...peopleLines(shot,"   "),...sourceLines(shot,"   ")];
        const line=shot.peopleNarration?spineLines(frame).filter(cue=>cue.kind!=="quote").map(cue=>cue.text).join("")
          :shot.narration+(shot.people || []).map(person=>person.spokenIntro || "").join("");
        return [(i+1)+". "+(shot.noteText?shot.noteText+" ":"")+line,...peopleLines(shot,"   "),...peopleSources(shot,"   ")];
      }),"",
      ...followup,...nextEpisode,"","**故事支线**　"+group.stories.length+" 篇","",
      ...group.stories.map(story=>"- "+yearText(story)+" · "+story.event_place.name+"｜["+story.shortName+
        "](../../../docs/003-huaxia-yinanping/yinanping/index.html#emotion-story-"+story.story_id+")"),"");
  }
  if(chapter.id==="pre-qin"){
    guide.push("### 古书与传说留下的地方","",
      recordedText(tradition.frames[0]),...sourceLines(tradition.frames[0].shot),"");
  }
  guide.push("**转入下一段**　"+opener.end,"");
}
const endingFrames=spine.units.at(-1).frames;
guide.push("## 尾声｜循迹至今","",...endingFrames.flatMap((frame,i)=>[
  (i+1)+". **"+frame.shot.heading+"** "+recordedText(frame),...sourceLines(frame.shot,"   "),"",
]));
for(const {category,name,description,source} of endingFrames.at(-1).shot.visitSites){
  guide.push("- **"+category+" · "+name+"** "+description+" ["+source[0]+"]("+source[1]+")");
}
guide.push("");
const manuscript=guide.join("\n");
const target=new URL("guide-script.md",import.meta.url);
if(process.argv.includes("--write-guide"))writeFileSync(target,manuscript);
else assert(readFileSync(target,"utf8").replace(/\r\n/gu,"\n")===manuscript,"讲述稿需要刷新");
console.log("地图主线校验通过：9 个时代、"+spine.groups.length+" 个主题、"+spine.frames.length+" 个讲述画面、252 条故事支线。");
