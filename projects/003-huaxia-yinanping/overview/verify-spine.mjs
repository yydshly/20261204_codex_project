import {chronologyPreview,chronologyQuickPreview} from "../../../docs/003-huaxia-yinanping/yinanping/overview/chronology-preview.mjs";
import assert from "node:assert/strict";
import tour from "../../../docs/003-huaxia-yinanping/yinanping/tour.js";
import {readFileSync,readdirSync,writeFileSync} from "node:fs";
import {createHash} from "node:crypto";
import {runInNewContext} from "node:vm";
import {buildSeries,yearText} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {buildSpine,spineEpisodeIds,storyBranch} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine.mjs";
import {buildSeries as buildStartupSeries,setStoryDirector} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series-core.mjs";
import {loadDirectors} from "../../../docs/003-huaxia-yinanping/yinanping/overview/episode-directors.mjs";
import {storyCatalog} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series-catalog.mjs";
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
import {dengJiaxianId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/deng-jiaxian-episode.mjs";
import {veteransReturnId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/veterans-return-episode.mjs";
import {zhangGuimeiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zhang-guimei-episode.mjs";
import {yingxiuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yingxiu-episode.mjs";
import {huangDanianId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/huang-danian-episode.mjs";
import {jingkangId,jingkangTitle} from "../../../docs/003-huaxia-yinanping/yinanping/overview/jingkang-episode.mjs";
import {liuYuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/liu-yu-episode.mjs";
import {zuTiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/zu-ti-episode.mjs";
import {jiKangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/ji-kang-episode.mjs";
import {gengGongId,fanQiangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/geng-gong-episode.mjs";
import {banChaoId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/ban-chao-episode.mjs";
import {baoChuId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/bao-chu-episode.mjs";
import {guoZhouId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/guo-jia-zhou-yu-episode.mjs";
import {caiYanId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/cai-yan-episode.mjs";
import {jianglingId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/jiangling-episode.mjs";
import {caoZhiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/cao-zhi-episode.mjs";
import {wuzhangId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/wuzhangyuan-episode.mjs";
import {yuGunId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/yu-gun-episode.mjs";
import {liuKunId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/liu-kun-episode.mjs";
import {feishuiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/feishui-episode.mjs";
import {oldPengze,taoId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/tao-yuanming-episode.mjs";
import {tanId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/tan-daoji-episode.mjs";
import {mulanId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/mulan-episode.mjs";
import {jiangWeiId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/jiang-wei-episode.mjs";
import {shuSuccessorsId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/shu-successors-episode.mjs";
import {caoMaoId} from "../../../docs/003-huaxia-yinanping/yinanping/overview/cao-mao-episode.mjs";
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
{
  const definition = json("data/tour/tour-chapters.json");
  const scenes = json("data/tour/tour-scenes.json").scenes;
  const index = storyCatalog(definition.chapters,stops,scenes,catalog);
  assert.deepEqual(index.ordered.map(story=>story.story_id),library.ordered.map(story=>story.story_id));
  assert.deepEqual([...index.forStory].map(([id,group])=>[id,group.id]),
    [...spine.forStory].map(([id,group])=>[id,group.id]));
  const directors = await loadDirectors(spineEpisodeIds());
  const startup = buildStartupSeries(definition,stops,scenes,catalog,undefined,{directors});
  const startupSpine = buildSpine(startup);
  const shots = ({frames}) => frames.map(({unit,shot,order})=>[unit.key,order,unit.caseTitle,shot]);
  assert.deepEqual(shots(startupSpine),shots(spine),"按需加载不能改变地图主线");
  const id = "emotion-horizon-chai-rong";
  assert(!directors.has(id),"柴荣应按需载入");
  const full = await loadDirectors([id]);
  setStoryDirector(startup,id,full.get(id));
  assert.deepEqual(shots(storyBranch(startup,startupSpine,id)),shots(storyBranch(library,spine,id)),
    "按需载入后必须还原完整故事");
}
const manifest=json("overview/spine-voice/manifest.json");
const audio=voiceTiming(manifest,"spine-voice");
const episodeAudio=voiceTiming(json("overview/episode-voice/manifest.json"),"episode-voice");
{
  const voiced = id => library.byStory.get(id)?.frames.every(({shot,order}) =>
    (shot.mainVoice ? audio : episodeAudio).shots.has(voiceKey(id,order)));
  const ordered = library.ordered.map(story=>story.story_id);
  const played = [];
  const seen = new Set();
  let id = ordered[0];
  while (id) {
    assert(!seen.has(id),"连播故事重复 "+id);
    assert(voiced(id),"连播故事缺少完整配音 "+id);
    seen.add(id);
    played.push(id);
    const ending = library.byStory.get(id).frames.at(-1).shot;
    if (ending.continueTo) {
      assert.equal(id,ordered.at(-1),"连播提前返回主线 "+id);
      assert.equal(ending.continueTo,"epilogue");
      break;
    }
    id = tour.nextRecordedStory(library,id,voiced);
  }
  assert.deepEqual(played,ordered,"逐篇连播须按目录完整播放");
  assert.equal(played.filter(id=>!library.byStory.get(id).story.supplemental).length,252);
  const chai = "emotion-horizon-chai-rong", detail = "emotion-sent-li-yu";
  assert.equal(tour.nextRecordedStory(library,chai,voiced),detail);
  assert.equal(tour.nextRecordedStory(library,detail,voiced),"emotion-v4-li-yu");
}
const filenames=manifest.tracks.map(track=>track.file);
for (const item of materials) {
  const matches=({shot})=>{
    const card=materialFor(shot);
    return card?.beat===item.beat && card.place===item.place;
  };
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
  const id="civilian-republic-nanjing-evidence-album";
  const before=library.byStory.get("guard-modern-sihang").frames.at(-1);
  const frames=library.byStory.get(id).frames;
  const [intro,studio,hide,find,submit,trial,life,reunion,end]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-exp-wang-mingzhang");
  assert.equal(end.relatedStories[0].id,library.nextStory.get(id).story_id);
  assert.deepEqual(intro.scene.places.nanjing.coords,before.shot.scene.places.nanjing.coords);
  const last=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  assert.equal(last.start+last.length,episodeAudio.shots.get(voiceKey(id,0)).start);
  const routes=shot=>shot.actions.filter(a=>a.type==="route").flatMap(a=>a.paths);
  const states=shot=>shot.actions.filter(a=>a.type==="album-visual").map(a=>a.state);
  assert.deepEqual(routes(intro),[["shanghai","nanjing"]]);
  assert.deepEqual(routes(hide),[["studio","temple"]]);
  assert.deepEqual(routes(find),[]);
  assert.deepEqual(routes(end),[["nanjing","teng"]]);
  assert.deepEqual(states(studio),["film","rolls","prints","cover"]);
  assert.deepEqual(states(find),["found","gap","hide","case"]);
  assert.equal(materialFor(submit).beat,"nanjing-petition");
  assert.deepEqual(states(trial),["forward","dossier","trial","verdict"]);
  assert.deepEqual(life.lensPlaces,["archive","datian"]);
  assert.deepEqual(reunion.lensPlaces,["memorial","archive"]);
  const stage={window:{}};
  runInNewContext(load("tour-album-stage.js"),stage);
  for(const {shot,order} of frames){
    const speech=episodeAudio.shots.get(voiceKey(id,order)).cues;
    assert.deepEqual(speech.map(({text})=>text),shot.spoken.map(({text})=>text));
    for(const action of shot.actions){
      if(action.cue)assert(speech.some(c=>c.text.includes(action.cue)),action.cue);
      if(action.type==="album-visual")assert(stage.window.tourAlbumStage.cards[action.state],action.state);
      if(action.type==="character"){
        assert(shot.characterArt.roles.includes(action.role));
        assert(action.detail.length<=7,action.detail);
      }
    }
  }
}
{
  const id="emotion-exp-wang-mingzhang";
  const before=library.byStory.get("civilian-republic-nanjing-evidence-album").frames.at(-1);
  const {frames,story}=library.byStory.get(id);
  const [intro,north,recall,train,wires,aid,breach,rescue,home,end]=frames.map(({shot})=>shot);
  assert.equal(frames.length,10);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.deepEqual(intro.scene.places.teng.coords,before.shot.scene.places.teng.coords);
  assert.equal(end.relatedStories[0].id,"emotion-fl-eight-women");
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  assert.deepEqual(intro.cityPlan.map(line=>line.part),["jinpu","longhai"]);
  const routes=shot=>shot.actions.filter(a=>a.type==="route").flatMap(a=>a.paths);
  const states=shot=>shot.actions.filter(a=>a.type==="tengxian-visual").map(a=>a.state);
  assert.deepEqual(routes(north),[["yan","zou"],["zou","jie"],["zou","bend","east"]]);
  assert.deepEqual(routes(recall),[["sha","teng"]]);
  assert.deepEqual(routes(train),[["lin","guan","teng"]]);
  assert.deepEqual(routes(wires),Array(3).fill(["teng","lin"]));
  assert.deepEqual(states(wires),["sheet","wire1","wire2","wire3","resolve"]);
  assert.equal(materialFor(wires).beat,"teng-telegrams");
  assert.equal(wires.spoken.find(c=>c.kind==="quote").text,story.quote.text);
  assert.equal(wires.actions.find(a=>a.state==="wire2").text,story.quote.text);
  assert.deepEqual(states(aid),["advance","gather","blocked","held"]);
  // Neither the exact point of relief being stopped nor an arrival at the station is documented.
  assert.deepEqual(routes(aid),[]);
  assert.deepEqual(routes(breach),[]);
  assert.deepEqual(states(rescue),["homes","brothers","survivor","recover"]);
  assert.deepEqual(routes(home),[["teng","wuhan"],["wuhan","xindu"]]);
  const stage={window:{}};
  runInNewContext(load("tour-tengxian-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>states(shot)),Object.keys(stage.window.tourTengxianStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flat()])assert(shot.scene.places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(shot.scene.places[action.place],action.place);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}
{
  const id="emotion-fl-eight-women";
  const before=library.byStory.get("emotion-exp-wang-mingzhang").frames.at(-1);
  const {frames,story}=library.byStory.get(id);
  const [entry,route,first,second,crossing,cover,film,visits,memory,end]=frames.map(({shot})=>shot);
  assert.equal(frames.length,10);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(end.relatedStories[0].id,"emotion-hero-chen-huaimin");
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=entry.scene.places;
  assert.deepEqual(places.river.coords,before.shot.scene.places.river.coords);
  assert.deepEqual(places.river.coords,story.event_place.coords);
  assert.deepEqual(places.river.coords,catalog[id].visit[0].coords);
  assert(places.river.coords[0]<places.village.coords[0]&&places.river.coords[1]>places.village.coords[1]);
  const [tributary,main]=crossing.cityPlan;
  assert.deepEqual(tributary.outline.at(-1),places.join.coords);
  assert(main.outline.some(point=>point===places.join.coords));
  assert(tributary.outline.includes(places.river.coords));
  assert.equal(entry.spoken.find(c=>c.kind==="quote").text,story.quote.text);
  assert.equal(entry.actions.find(a=>a.state==="entry").text,story.quote.text);
  const routes=shot=>shot.actions.filter(a=>a.type==="route").flatMap(a=>a.paths);
  assert.deepEqual(routes(route),[["linkou","river"],["hailin","river"]]);
  // Only the separate schematic depicts the crossing plan and the retreat.
  assert.deepEqual(routes(crossing),[]);
  assert.deepEqual(routes(cover),[]);
  assert.deepEqual(routes(memory),[["river","city"]]);
  assert.deepEqual(routes(end),[["river","wuhan"]]);
  const stage={window:{}};
  runInNewContext(load("tour-eight-women-stage.js"),stage);
  const {cards,members}=stage.window.tourEightWomenStage;
  const names=["冷云","胡秀芝","杨贵珍","安顺福","郭桂琴","黄桂清","李凤善","王惠民"];
  const cast=[first,second].flatMap(shot=>shot.actions.filter(a=>a.type==="character"));
  assert.deepEqual(cast.map(a=>a.name),names);
  assert.deepEqual(Array.from(members,([key,name])=>name),names);
  for(const [state,name] of members){
    const shot=[first,second].find(shot=>shot.actions.some(a=>a.state===state&&a.cue===name));
    assert(shot,name);
    assert.equal(materialFor(shot).beat,"wusihun-names");
  }
  const states=shot=>shot.actions.filter(a=>a.type==="eight-women-visual").map(a=>a.state);
  assert.deepEqual(states(cover),["bank","withdraw","chase","cover","escape","rescue","stranded","silence","remember"]);
  assert.deepEqual(states(film),["film","fiction","gallery","research"]);
  assert.deepEqual(states(visits),["report","found","known","brother","father","daughter"]);
  assert.deepEqual(new Set(frames.flatMap(({shot})=>states(shot))),new Set(Object.keys(cards)));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flat()])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}
{
  const id="emotion-hero-chen-huaimin";
  const before=library.byStory.get("emotion-fl-eight-women").frames.at(-1);
  const {frames,story}=library.byStory.get(id);
  const [opening,towns,training,family,diary,flight,dispatch,sister,letter,end]=frames.map(({shot})=>shot);
  assert.equal(frames.length,10);
  assert.equal(before.shot.relatedStories[0].id,id);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(end.relatedStories[0].id,"emotion-sent-lu-zuofu");
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=opening.scene.places;
  assert.deepEqual(places.wuhan.coords,before.shot.scene.places.wuhan.coords);
  const [yangtze,han]=towns.cityPlan;
  assert(yangtze.outline.includes(han.outline.at(-1)));
  assert(places.hankou.coords[1]>places.hanyang.coords[1]);
  assert(places.wuchang.coords[0]>places.hankou.coords[0]);
  const visual=shot=>shot.actions.filter(a=>a.type==="chen-huaimin-visual");
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  for(const shot of [opening,end])assert.equal(routes(shot)[0].riverTrack,"Yangtze");
  assert.deepEqual(routes(flight).map(a=>a.paths[0]),[
    ["border","wuhan"],["hankou","huanggang"],["xiaogan","huanggang"],["nanchang","huanggang"],
  ]);
  assert(routes(flight).every(a=>a.approximate&&a.traveler==="plane"&&a.until));
  assert.deepEqual(routes(letter),[],"寻人地不等于战时邮路");
  assert.deepEqual(routes(dispatch),[],"不复原陈怀民个人航迹");
  assert.equal(diary.spoken.find(c=>c.kind==="quote").text,story.quote.text);
  assert.equal(visual(diary).find(a=>a.state==="diary").text,story.quote.text);
  for(const shot of [diary,letter])assert.equal(materialFor(shot).beat,"chen-pages");
  assert.deepEqual(visual(dispatch).map(a=>a.state),["watch","dispatch","missing","record","loss","wait","tribute"]);
  assert.deepEqual(visual(letter).map(a=>a.state),["letter","peace","refuse","paper","again","tokyo","thanks"]);
  assert.deepEqual([training,family,sister].map(shot=>shot.actions.find(a=>a.type==="character").name),["陈天民","陈怀民","陈天乐"]);
  const stage={window:{}};
  runInNewContext(load("tour-chen-huaimin-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)),Object.keys(stage.window.tourChenHuaiminStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}
{
  const id="emotion-sent-lu-zuofu";
  const before=library.byStory.get("emotion-hero-chen-huaimin").frames.at(-1);
  const {frames,story}=library.byStory.get(id);
  const [intro,port,plan,transfer,short,dock,passengers,tally,boarding,voyage,end]=frames.map(({shot})=>shot);
  assert.equal(frames.length,11);
  assert.equal(before.shot.relatedStories[0].id,id);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(end.relatedStories[0].id,"emotion-v3-xinan-lianda");
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  for(const name of ["wuhan","yichang"])assert.deepEqual(places[name].coords,before.shot.scene.places[name].coords);
  const visual=shot=>shot.actions.filter(a=>a.type==="lu-zuofu-visual");
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  const journeys=shot=>routes(shot).map(a=>a.paths[0]);
  assert.deepEqual(journeys(intro),[["wuhan","yichang"],["yichang","chongqing"],["wuhan","yichang"]]);
  assert.deepEqual(journeys(transfer),[["yichang","chongqing"],["chongqing","yichang"],["yichang","chongqing"],["yichang","wan"],["wan","chongqing"]]);
  assert.deepEqual(journeys(short),[["yichang","badong"],["badong","yichang"]]);
  assert.deepEqual(journeys(voyage),[["yichang","wan"]],"口述不补途中停靠地");
  assert.deepEqual([port,plan,dock,passengers,tally,boarding,end].flatMap(journeys),[]);
  assert.equal(visual(plan).find(a=>a.state==="motto").text,story.quote.text);
  for(const shot of [plan,transfer,short])assert.equal(materialFor(shot).beat,"minsheng-transfer");
  assert.deepEqual(visual(dock).map(a=>a.state),["shift","open","carry","barge","alongside","lift","lights","workers"]);
  assert.deepEqual(visual(boarding).map(a=>a.state),["trainee","steamer","tender","before","quiet"]);
  const geo={window:{}};
  runInNewContext(load("../geography/basemap.js"),geo);
  const scenes=load("tour-scenes.js");
  const routeGeometry=runInNewContext(scenes.slice(scenes.indexOf("function riverPath("),scenes.indexOf("function line(group, points"))+"\nrouteGeometry",geo);
  const original=JSON.stringify(geo.window.GEO_BASE.rivers);
  for(const {shot} of frames)for(const route of routes(shot)){
    assert(route.water && route.riverTrack==="Yangtze" && route.traveler==="transport");
    const points=routeGeometry(shot.scene,route.paths[0],route.riverTrack);
    assert(points.length>=6,route.direction+" missing bends");
    assert(points.slice(1).every(([x,y],i)=>Math.hypot(x-points[i][0],y-points[i][1])<.4),route.direction+" river gap");
  }
  assert.equal(JSON.stringify(geo.window.GEO_BASE.rivers),original);
  const stage={window:{}};
  runInNewContext(load("tour-lu-zuofu-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)),Object.keys(stage.window.tourLuZuofuStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
  const next=episodeAudio.shots.get(voiceKey(end.relatedStories[0].id,0));
  assert.equal(next.start,previous.start+previous.length);
}
{
  const id="guard-modern-taierzhuang";
  const before=library.byStory.get(liandaId).frames.at(-1);
  const {frames}=library.byStory.get(id);
  assert.equal(frames.length,12);
  assert.equal(library.nextStory.get(liandaId).story_id,id);
  assert(before.shot.related.some(link=>link.id===id));
  const [intro,hub,canal,east,,rules,bearer,win,cut,retreat,rubble,end]=frames.map(({shot})=>shot);
  assert.equal(end.relatedStories[0].id,"emotion-ed-nanqiao-drivers");
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  assert.deepEqual(places.kunming.coords,before.shot.scene.places.kunming.coords);
  const visual=shot=>shot.actions.filter(a=>a.type==="taierzhuang-visual");
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  const journeys=shot=>routes(shot).map(a=>a.paths[0].join("/"));
  assert.deepEqual(hub.cityPlan.map(a=>a.part),["jinpu","longhai"]);
  assert.deepEqual(canal.cityPlan.map(a=>a.part),["jinpu","longhai","branch","canal"]);
  assert.deepEqual(journeys(canal),["lin/zao/yi/town","town/zhao","zhao/xuzhou"]);
  assert.deepEqual(journeys(east),["ju/linyi","lin/linyi","teng/lin/zao/yi/town"]);
  assert.deepEqual(journeys(win),["town/yi/zao"]);
  assert.deepEqual(journeys(cut),["teng/lin/xuzhou","huai/xuzhou"]);
  assert.deepEqual(journeys(retreat),["xuzhou/southwest"]);
  assert.deepEqual([intro,rules,bearer,rubble,end].flatMap(journeys),[]);
  assert.equal(materialFor(bearer).beat,"taier-bridge");
  assert.equal(materialFor(rubble).beat,"taier-rubble");
  assert.equal(visual(end).at(-2).state,"lamp");
  assert.equal(new Set(frames.flatMap(({shot})=>visual(shot).map(a=>a.state))).size,68);
  const stage={window:{}};
  runInNewContext(load("tour-taierzhuang-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)),Object.keys(stage.window.tourTaierzhuangStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}
{
  const id="emotion-ed-nanqiao-drivers";
  const before=library.byStory.get("guard-modern-taierzhuang").frames.at(-1);
  const {frames}=library.byStory.get(id);
  assert.equal(frames.length,12);
  assert.equal(library.nextStory.get("guard-modern-taierzhuang").story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  const [intro,supply,call,letter,journey,road,work,nurse,bridges,loss,records,end]=frames.map(({shot})=>shot);
  assert.equal(end.relatedStories[0].id,"emotion-hero-yang-jingyu");
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  assert.deepEqual(places.xuzhou.coords,before.shot.scene.places.xuzhou.coords);
  assert(Math.hypot(...places.kunming.coords.map((v,i)=>v-before.shot.scene.places.kunming.coords[i]))<.03,"昆明市区和上篇联大旧址相邻");
  const visual=shot=>shot.actions.filter(a=>a.type==="nanqiao-visual");
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  const journeys=shot=>routes(shot).map(a=>a.paths[0].join("/"));
  assert.deepEqual(journeys(supply),["yangon/mandalay/lashio","lashio/wanting/mangshi/longling/huitong/baosh/gongguo/xiaguan/lufeng/kunming"]);
  assert.deepEqual(journeys(journey),["singapore/vietnam/kunming"]);
  assert.deepEqual(journeys(road),["lashio/wanting/mangshi","mangshi/longling/huitong/baosh","baosh/gongguo/xiaguan/lufeng/kunming"]);
  assert(routes(road).every(a=>a.traveler==="truck" && a.approximate));
  for(const {shot} of frames){
    for(const leg of routes(shot)){
      const text=shot.spoken.map(line=>line.text).join("");
      let index=text.indexOf(leg.cue);
      for(const city of leg.paths[0].filter(id=>leg.via[id])){
        const next=text.indexOf(leg.via[city]);
        assert(next>index,city+" 应随旁白依次到达");
        index=next;
      }
      assert(leg.via[leg.paths[0].at(-1)]);
    }
  }
  assert.deepEqual([intro,work,nurse,bridges,loss,records,end].flatMap(journeys),[]);
  assert.equal(materialFor(call).beat,"nanqiao-call");
  assert.equal(materialFor(letter).beat,"nanqiao-letter");
  assert.equal(call.spoken.find(s=>s.kind==="quote").text,visual(call).find(a=>a.state==="pledge").text);
  assert.equal(visual(bridges).find(a=>a.state==="floating").place,"gongguo");
  assert.equal(visual(bridges).find(a=>a.state==="broken").place,"huitong");
  assert.equal(visual(loss).find(a=>a.state==="loss").cue,"一九四四年");
  assert.equal(new Set(frames.flatMap(({shot})=>visual(shot).map(a=>a.state))).size,62);
  const stage={window:{}};
  runInNewContext(load("tour-nanqiao-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)),Object.keys(stage.window.tourNanqiaoStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}


{
  const id="emotion-hero-yang-jingyu";
  const before=library.byStory.get("emotion-ed-nanqiao-drivers").frames.at(-1);
  const {frames}=library.byStory.get(id);
  assert.equal(frames.length,12);
  assert.equal(library.nextStory.get("emotion-ed-nanqiao-drivers").story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  const [intro,context,ridge,winter,divide,soup,coat,wounded,last,notes,song,end]=frames.map(({shot})=>shot);
  assert.equal(end.relatedStories[0].id,"emotion-v4-zhang-zizhong");
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  for(const city of ["wanting","mengjiang"])assert.deepEqual(places[city].coords,before.shot.scene.places[city].coords);
  assert.equal(context.map,"wartime-control");
  assert.equal(context.physical_map,false);
  const visual=shot=>shot.actions.filter(a=>a.type==="jingyu-visual");
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  const journey=shot=>routes(shot).map(a=>a.paths[0].join("/"));
  assert.deepEqual([ridge,winter,divide].flatMap(journey),["huanren/jian","jian/mengjiang","huadian/naerhong","mengjiang/huadian"]);
  for(const shot of [ridge,winter,divide])for(const leg of routes(shot)){
    const spoken=shot.spoken.map(s=>s.text).join("");
    assert(leg.approximate && spoken.indexOf(leg.via[leg.paths[0].at(-1)])>spoken.indexOf(leg.cue));
  }
  assert.deepEqual([intro,context,soup,coat,wounded,last,notes,song,end].flatMap(journey),[]);
  assert.deepEqual(visual(wounded).map(a=>a.state),["small","injured","forage","loss","guards","alone","ridge","arrival"]);
  assert(places.southwest.coords.every((coord,i)=>coord<places.mengjiang.coords[i]));
  assert(places.dadonggou.coords[0]>places.mengjiang.coords[0] && places.dadonggou.coords[1]<places.mengjiang.coords[1]);
  assert.equal(materialFor(notes).beat,"jingyu-diary");
  assert.equal(materialFor(song).beat,"jingyu-harmonica");
  assert.equal(visual(song).at(-1).text,song.spoken.find(s=>s.kind==="quote").text);
  const stage={window:{}};
  runInNewContext(load("tour-jingyu-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)),Object.keys(stage.window.tourJingyuStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.via)for(const cue of Object.values(action.via))assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}

{
  const id="emotion-v4-zhang-zizhong";
  const before=library.byStory.get("emotion-hero-yang-jingyu").frames.at(-1);
  const {frames}=library.byStory.get(id);
  assert.equal(frames.length,9);
  assert.equal(library.nextStory.get("emotion-hero-yang-jingyu").story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  const [intro,context,address,letter,crossing,last,rescue,journey,end]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  for(const city of ["mengjiang","yicheng"])assert.deepEqual(places[city].coords,before.shot.scene.places[city].coords);
  assert(places.yicheng.coords[0]<places.west.coords[0]);
  assert(places.west.coords[0]<places.river.coords[0] && places.river.coords[0]<places.east.coords[0]);
  assert(places.nangua.coords[0]>places.yicheng.coords[0] && places.nangua.coords[1]>places.yicheng.coords[1]);
  const visual=shot=>shot.actions.filter(a=>a.type==="zizhong-visual");
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  assert.deepEqual(routes(crossing)[0].paths,[["west","east"]]);
  assert(crossing.actions.some(a=>a.type==="river-feature" && a.place==="river"));
  assert.equal(routes(journey)[0].riverTrack,"Yangtze");
  assert.deepEqual([intro,context,address,letter,last,rescue,end].flatMap(routes),[]);
  assert.equal(materialFor(letter).beat,"zizhong-feng-letter");
  assert.equal(materialFor(journey).beat,"zizhong-yichang-farewell");
  for(const shot of [address,letter]){
    assert.equal(visual(shot).at(-1).text,shot.spoken.find(s=>s.kind==="quote").text);
  }
  const stage={window:{}};
  runInNewContext(load("tour-zizhong-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)),Object.keys(stage.window.tourZizhongStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until,...Object.values(action.via ?? {})])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}

{
  const id="emotion-v4-langyashan";
  const before=library.byStory.get("emotion-v4-zhang-zizhong").frames.at(-1);
  const {frames}=library.byStory.get(id);
  assert.equal(frames.length,10);
  assert.equal(library.nextStory.get("emotion-v4-zhang-zizhong").story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  const [intro,context,exit,roster,ridge,last,rescue,records,film,end]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  for(const city of ["nangua","langya"])assert.deepEqual(places[city].coords,before.shot.scene.places[city].coords);
  assert(places.langya.coords.every((coord,index)=>coord<places.yi.coords[index]));
  assert(places.outer.coords.every((coord,index)=>coord>places.langya.coords[index]));
  const visual=shot=>shot.actions.filter(a=>a.type==="langya-visual");
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  assert.deepEqual(routes(exit)[0].paths,[["langya","outer"]]);
  assert.deepEqual(routes(ridge)[0].paths,[["langya","summit"]]);
  assert.deepEqual([intro,context,roster,last,rescue,records,film,end].flatMap(routes),[]);
  assert.deepEqual(roster.actions.filter(a=>a.type==="character").map(a=>a.name),
    ["马宝玉","葛振林","胡德林","胡福才","宋学义"]);
  assert.deepEqual(visual(last).map(a=>a.state),["last","silence","loss","hurt"]);
  assert.equal(materialFor(records).beat,"langya-newspaper");
  const stage={window:{}};
  runInNewContext(load("tour-langya-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)),Object.keys(stage.window.tourLangyaStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until,...Object.values(action.via ?? {})])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="route")assert(action.approximate);
    }
  }
}

{
  const id="civilian-republic-henan-famine-railway";
  const before=library.byStory.get("emotion-v4-langyashan").frames.at(-1);
  const {frames}=library.byStory.get(id);
  assert.equal(frames.length,10);
  assert.equal(library.nextStory.get("emotion-v4-langyashan").story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  const [intro,drought,war,west,station,ride,arrival,aid,east,end]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  assert.deepEqual(places.luoyang.coords,before.shot.scene.places.luoyang.coords);
  assert.deepEqual(places.langya.coords,before.shot.scene.places.langya.coords);
  const visual=shot=>shot.actions.filter(a=>a.type==="henan-famine-visual");
  const journeys=shot=>shot.actions.filter(a=>a.type==="route");
  assert.deepEqual(journeys(west)[0].paths,[["luoyang","sanmen","lingbao","tongguan","xian","baoji"]]);
  assert.deepEqual(journeys(ride)[0].paths,[["lingbao","tongguan","xian"]]);
  assert.deepEqual(journeys(arrival)[0].paths,[["xian","baoji"]]);
  assert.deepEqual(journeys(east)[0].paths,[journeys(west)[0].paths[0].slice(0,-1).reverse()]);
  assert(journeys(west)[0].paths[0].every((id,index,ids)=>index===0||places[id].coords[0]<places[ids[index-1]].coords[0]));
  assert.deepEqual([intro,drought,war,station,aid,end].flatMap(journeys),[]);
  assert.equal(materialFor(station).beat,"henan-luoyang-engine");
  const stage={window:{}};
  runInNewContext(load("tour-henan-famine-stage.js"),stage);
  assert.deepEqual(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)),Object.keys(stage.window.tourHenanFamineStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(c=>c.text));
    for(const place of [...shot.lensPlaces,...journeys(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until,...Object.values(action.via ?? {})])if(cue)assert(voice.cues.some(c=>c.text.includes(cue)),cue);
      if(action.place)assert(places[action.place],action.place);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="route")assert(action.approximate && action.traveler==="rail");
    }
  }
}

{
  const id="emotion-exp-zuo-quan";
  const before=library.byStory.get("civilian-republic-henan-famine-railway").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  assert.equal(frames.length,11);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  const [intro,,,,,move,breakout,,rescue,,end]=frames.map(({shot})=>shot);
  const places=intro.scene.places;
  assert.deepEqual(places.matian.coords,before.shot.scene.places.matian.coords);
  assert.deepEqual(places.luoyang.coords,before.shot.scene.places.luoyang.coords);
  assert(places.matian.coords[1]>places.luoyang.coords[1]);
  assert(places.shiziling.coords[0]>places.matian.coords[0]);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  assert.deepEqual(routes(move)[0].paths,[["matian","shiziling"]]);
  assert.deepEqual(routes(breakout)[0].paths,[["shiziling","outside"]]);
  assert.equal(frames.flatMap(({shot})=>routes(shot)).length,2);
  assert(rescue.actions.some(action=>action.name==="李才清"&&action.place==="zhuang"));
  const quotes=frames.flatMap(({shot})=>shot.spoken.filter(line=>line.kind==="quote"));
  assert.deepEqual(quotes.map(line=>line.text),[story.quote.text]);
  const stage={window:{}};
  runInNewContext(load("tour-zuo-quan-stage.js"),stage);
  const panels=frames.flatMap(({shot})=>shot.actions.filter(action=>action.type==="zuo-quan-visual"));
  assert.deepEqual([...new Set(panels.map(action=>action.state))],Object.keys(stage.window.tourZuoQuanStage.cards));
  assert.equal(panels.find(action=>action.state==="quote").text,story.quote.text);
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(action=>action.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="route")assert(action.approximate&&action.arrow&&action.direction.includes("示意"));
    }
  }
}

{
  const id="emotion-fl-jizhong-tunnels";
  const before=library.byStory.get("emotion-exp-zuo-quan").frames.at(-1);
  const {frames}=library.byStory.get(id);
  const [opening,rail,crops,build,shelter,care,family,heritage,end]=frames.map(({shot})=>shot);
  assert.equal(frames.length,9);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=opening.scene.places;
  assert.deepEqual(places.ranzhuang.coords,before.shot.scene.places.ranzhuang.coords);
  assert.deepEqual(places.shiziling.coords,before.shot.scene.places.shiziling.coords);
  assert(places.ranzhuang.coords[0]>places.shiziling.coords[0]&&places.ranzhuang.coords[1]>places.shiziling.coords[1]);
  assert.deepEqual(rail.cityPlan[0].outline,["baoding","dingxian","shimen"].map(key=>places[key].coords));
  const visuals=shot=>shot.actions.filter(action=>action.type==="jizhong-visual");
  assert.deepEqual(visuals(crops).map(action=>action.state),["crops","harvest","witness"]);
  assert.deepEqual(visuals(shelter).map(action=>action.state),["bell","surface","shelter"]);
  for(const action of [...visuals(build),...visuals(shelter).slice(1),visuals(care).at(-1)]){
    assert.equal(action.panelHeight,192);
    assert.equal(action.place,"ranzhuang");
  }
  assert(family.actions.some(action=>action.name==="李新婷"));
  assert(visuals(heritage).some(action=>action.state==="film"));
  const stage={window:{}};
  runInNewContext(load("tour-jizhong-stage.js"),stage);
  const panels=frames.flatMap(({shot})=>visuals(shot));
  assert.deepEqual([...new Set(panels.map(action=>action.state))],Object.keys(stage.window.tourJizhongStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const place of shot.lensPlaces)assert(places[place],place);
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}

{
  const id="expedition-burma";
  const before=library.byStory.get("emotion-folk-lisbon-maru").frames.at(-1);
  const {frames}=library.byStory.get(id);
  const [intro,supply,join,,letter,friends,cityExit,northExit,evacuation,loss,home,end]=frames.map(({shot})=>shot);
  assert.equal(frames.length,12);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  assert(before.shot.spoken.at(-1).text.includes("缅甸"));
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  assert.deepEqual(places.dongji.coords,before.shot.scene.places.qingbang.coords);
  assert.deepEqual(places.toungoo.coords,[96.435,18.942]);
  const paths=shot=>shot.actions.filter(a=>a.type==="route");
  assert.deepEqual(paths(supply).map(route=>route.paths[0]),[
    ["rangoon","toungoo","mandalay","lashio"],["lashio","wanting","kunming"],
  ]);
  assert.deepEqual(paths(join).map(route=>route.paths[0]),[
    ["wanting","lashio","mandalay","toungoo"],["rangoon","toungoo"],
  ]);
  assert.deepEqual(paths(cityExit)[0].paths,[["toungoo","east"]]);
  assert.deepEqual(paths(northExit)[0].paths,[["taunggyi","north"]]);
  assert.deepEqual(paths(evacuation)[0].paths,[["maymyo","india"]]);
  assert.deepEqual(paths(home)[0].paths,[["north","tengchong","yunlong"]]);
  assert.equal(places.north.precision,"region");
  assert(loss.actions.some(a=>a.place==="north"&&a.state==="where"));

  const state={window:{}};
  runInNewContext(load("tour-dai-anlan-stage.js"),state);
  const panels=shot=>shot.actions.filter(a=>a.type==="dai-anlan-visual");
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>panels(shot).map(a=>a.state)))],
    Object.keys(state.window.tourDaiAnlanStage.cards));
  for(const shot of [letter,friends]){
    const quote=shot.spoken.find(line=>line.kind==="quote");
    assert(panels(shot).some(a=>a.cue===quote.text&&a.text===quote.text));
  }
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  assert.deepEqual(previous.cues.map(c=>c.text),before.shot.spoken.map(line=>line.text));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(c=>c.text),shot.spoken.map(line=>line.text));
    for(const place of [...shot.lensPlaces,...paths(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      for(const cue of [action.cue,action.until,...Object.values(action.via??{})])if(cue){
        assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      }
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="emotion-horizon-chang-shuhong";
  const before=library.byStory.get("expedition-burma").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  assert.equal(frames.length,11);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert(before.shot.relatedStories.some(link=>link.id===id));
  const [intro,album,journey,cliff,institute,clear,copy,statues,exhibit,conservation,end]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const places=intro.scene.places;
  assert.deepEqual(places.wuhu.coords,before.shot.scene.places.wuhu.coords);
  assert.deepEqual(places.mogao.coords,before.shot.scene.places.mogao.coords);
  assert(places.mogao.coords[0]>places.dunhuang.coords[0] && places.mogao.coords[1]<places.dunhuang.coords[1]);
  const routes=shot=>shot.actions.filter(a=>a.type==="route");
  assert.deepEqual(routes(journey).map(a=>a.paths[0]),[["lanzhou","anxi"],["anxi","dunhuang","mogao"]]);
  assert.deepEqual(routes(exhibit)[0].paths,[["mogao","lanzhou"]]);
  for(const [shot,key] of [[album,"1908"],[cliff,"cliff"],[copy,"285"],[statues,"45"]]){
    const material=materialFor(shot);
    assert.equal(material.beat,"chang-mogao-"+key);
    assert(material.source && material.license && material.zoomable);
  }
  const visual=shot=>shot.actions.filter(a=>a.type==="chang-shuhong-visual");
  assert(institute.spoken.some(line=>line.text.includes("一九四四年")));
  assert.deepEqual(visual(clear).map(a=>a.state),["sand-clear","barrier","inventory","notebook"]);
  assert.equal(visual(exhibit).find(a=>a.state==="quote").text,story.quote.text);
  assert.deepEqual(conservation.actions.filter(a=>a.type==="character").map(a=>a.name),["李云鹤","樊锦诗"]);
  const stage={window:{}};
  runInNewContext(load("tour-chang-shuhong-stage.js"),stage);
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)))],Object.keys(stage.window.tourChangShuhongStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const place of [...shot.lensPlaces,...routes(shot).flatMap(a=>a.paths.flat())])assert(places[place],place);
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      for(const cue of [action.cue,action.until,...Object.values(action.via??{})])if(cue){
        assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      }
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}


{
  const id="emotion-v4-wen-yiduo";
  const before=library.byStory.get("emotion-horizon-chang-shuhong").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  assert.equal(frames.length,10);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  const places=frames[0].shot.scene.places;
  for(const key of ["mogao","kunming"])assert.deepEqual(places[key].coords,before.shot.scene.places[key].coords);
  const [intro,context,attack,meeting,speech,notes,loss,paper,memory,end]=frames.map(frame=>frame.shot);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  assert(places.xicang.coords[0]<places.cuihu.coords[0] && places.gongtang.coords[1]>places.cuihu.coords[1]);
  assert(attack.spoken.some(line=>line.text.includes("十二日清晨")));
  for(const [shot,key] of [[meeting,"hall"],[speech,"portrait"],[memory,"hall"]]){
    const material=materialFor(shot);
    assert.equal(material.beat,"wen-yiduo-"+key);
    assert(material.source && material.license && material.zoomable);
  }
  const visual=shot=>shot.actions.filter(a=>a.type==="wen-yiduo-visual");
  assert.deepEqual(visual(notes).map(a=>a.state),["notes","pass","editor","type"]);
  assert.equal(visual(paper).find(a=>a.state==="headline").text,story.quote.text);
  assert.equal(visual(speech).find(a=>a.state==="question").text,speech.spoken.find(line=>line.kind==="quote").text);
  const connection=loss.actions.find(a=>a.type==="route");
  assert.deepEqual(connection.paths,[["gongtang","xicang"]]);
  assert.equal(connection.arrow,false);
  assert(loss.cityPlan[0].paths.every(ring=>ring.length>4));
  const stage={window:{}};
  runInNewContext(load("tour-wen-yiduo-stage.js"),stage);
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)))],Object.keys(stage.window.tourWenYiduoStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}


{
  const id="emotion-v4-liu-hulan";
  const before=library.byStory.get("emotion-v4-wen-yiduo").frames.at(-1);
  const {frames}=library.byStory.get(id);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(frames.length,9);
  const [intro,childhood,county,arrest,gather,account,news,museum,end]=frames.map(frame=>frame.shot);
  const places=intro.scene.places;
  assert.deepEqual(places.village.coords,before.shot.scene.places.wenshui.coords);
  assert(places.hills.coords[0]<places.wenshui.coords[0] && places.wenshui.coords[0]<places.village.coords[0]);
  assert(places.daxing.coords[0]<places.village.coords[0] && places.daxing.coords[1]>places.village.coords[1]);
  assert(places.fen.coords[0]>places.village.coords[0] && places.temple.coords[1]<places.village.coords[1]);
  assert.equal(arrest.cityPlan[0].part,"fen");
  assert(arrest.cityPlan[0].outline.length>20);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const route=shot=>shot.actions.find(action=>action.type==="route"&&action.paths);
  assert.deepEqual(route(county).paths,[["village","hills"]]);
  assert.deepEqual(route(arrest).paths,[["daxing","village"]]);
  assert.deepEqual(route(gather).paths,[["village","temple"]]);
  const visual=shot=>shot.actions.filter(action=>action.type==="liu-hulan-visual");
  assert.deepEqual(visual(gather).map(a=>a.state),["neighbor","gong","gather","ring","cloth","tin","kept"]);
  assert.equal(visual(account).find(a=>a.state==="quote").text,account.spoken.find(line=>line.kind==="quote").text);
  assert(account.spoken.some(line=>line.text.includes("石三槐、石六儿、张年成、石世辉、刘树山和陈树荣")));
  const stage={window:{}};
  runInNewContext(load("tour-liu-hulan-stage.js"),stage);
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)))],Object.keys(stage.window.tourLiuHulanStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route"&&action.paths)assert(action.approximate&&action.arrow);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}


{
  const id="emotion-folk-wheelbarrow";
  const before=library.byStory.get("emotion-v4-liu-hulan").frames.at(-1);
  const {frames}=library.byStory.get(id);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(frames.length,10);
  const [intro,home,stretcher,war,cargo,relay,returning,farm,memory,end]=frames.map(frame=>frame.shot);
  const places=intro.scene.places;
  assert.deepEqual(places.chengtou.coords,before.shot.scene.places.ganyu.coords);
  assert(places.xuzhou.coords[0]<places.chengtou.coords[0] && places.chengtou.coords[0]<places.coast.coords[0]);
  assert(places.nianzhuang.coords[0]>places.xuzhou.coords[0] && places.shuangdui.coords[1]<places.xuzhou.coords[1]);
  assert.deepEqual(war.actions.filter(a=>a.type==="route").map(a=>a.paths[0]),[
    ["xuzhou","haizhou"],["lincheng","xuzhou","suxian"],
  ]);
  const west=cargo.actions.find(a=>a.type==="route");
  assert.deepEqual(west.paths,[["chengtou","xuzhou"]]);
  assert(west.approximate && west.traveler==="wheelbarrow");
  assert(relay.actions.some(a=>a.type==="character" && a.name==="朱永兰"));
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const visual=shot=>shot.actions.filter(a=>a.type==="dong-cart-visual");
  assert.deepEqual(visual(cargo).map(a=>a.state),["structure","grain","depot","reload","attribution"]);
  assert.deepEqual(visual(farm).map(a=>a.state),["tractor","students"]);
  const stage={window:{}};
  runInNewContext(load("tour-dong-cart-stage.js"),stage);
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)))],Object.keys(stage.window.tourDongCartStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      for(const key of action.paths?.flat()||[])assert(places[key],key);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="route")assert(action.approximate);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}


{
  const id="emotion-v4-jiang-zhuyun";
  const before=library.byStory.get("emotion-folk-wheelbarrow").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(frames.length,10);
  const [intro,school,family,transfer,writing,carry,loss,after,museum,end]=frames.map(frame=>frame.shot);
  const places=intro.scene.places;
  for(const [a,b] of [["ganyu","chengtou"],["lan","gele"]])assert.deepEqual(places[a].coords,before.shot.scene.places[b].coords);
  assert(places.wanxian.coords[0]>places.chongqing.coords[0] && places.prison.coords[0]<places.chongqing.coords[0]);
  const boat=transfer.actions.find(a=>a.type==="route");
  assert.deepEqual(boat.paths,[["wanxian","chongqing"]]);
  assert.equal(boat.riverTrack,"Yangtze");
  assert.equal(boat.traveler,"boat");
  assert(loss.actions.some(a=>a.place==="lan" && a.symbol==="region"));
  assert(!loss.actions.some(a=>a.type==="route"));
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  for(const shot of [writing,museum]){
    const material=materialFor(shot);
    assert.equal(material.beat,"jiang-zhuyun-letter");
    assert(material.source && material.license && material.zoomable);
  }
  const visual=shot=>shot.actions.filter(a=>a.type==="jiang-letter-visual");
  assert.equal(visual(writing).find(a=>a.state==="quote").text,story.quote.text);
  assert.equal(writing.spoken.find(line=>line.kind==="quote").text,story.quote.text);
  assert(visual(carry).some(a=>a.state==="family-chain"));
  const stage={window:{}};
  runInNewContext(load("tour-jiang-letter-stage.js"),stage);
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>visual(shot).map(a=>a.state)))],Object.keys(stage.window.tourJiangLetterStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      for(const key of action.paths?.flat()||[])assert(places[key],key);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="route")assert(action.approximate);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}

{
  const id="emotion-ed-abing";
  const before=library.byStory.get("emotion-v4-jiang-zhuyun").frames.at(-1);
  const {frames}=library.byStory.get(id);
  const [intro,life,loans,recording,tracks,loss,archive,end]=frames.map(frame=>frame.shot);
  assert.equal(frames.length,8);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  assert.deepEqual(intro.scene.places.wuxi.coords,before.shot.scene.places.wuxi.coords);
  assert.equal(life.scene.places.home.precision,"site");
  assert(life.scene.places.huishan.coords[0]<life.scene.places.home.coords[0]);
  assert.equal(recording.scene.places.wuxi.precision,"region");
  assert(!recording.lensPlaces.includes("home"));
  assert(frames.every(({shot})=>shot.actions.every(action=>action.type!=="route")));
  const visual=shot=>shot.actions.filter(action=>action.type==="abing-visual");
  assert.deepEqual(visual(loans).map(action=>action.state),["erhu-loan","pipa-loan","practice"]);
  assert.deepEqual(visual(recording).map(action=>action.state),["listener","record","playback"]);
  assert.deepEqual(visual(tracks).map(action=>action.state),["erhu-tracks","pipa-tracks"]);
  assert.deepEqual(visual(archive).map(action=>action.state),["records","score","digital"]);
  assert(end.sources.some(([,url])=>url==="https://lib.zgysyjy.org.cn/ting_detail/598530.html"));
  const stage={window:{}};
  runInNewContext(load("tour-abing-stage.js"),stage);
  const cards=stage.window.tourAbingStage.cards;
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>visual(shot).map(action=>action.state)))],Object.keys(cards));
  for(const [key,names] of Object.entries({
    "erhu-tracks":["二泉映月","听松","寒春风曲"],
    "pipa-tracks":["大浪淘沙","龙船","昭君出塞"],
  })){
    assert.deepEqual([cards[key][2],...cards[key][3].split("|")],names);
  }
  let previous;
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    if(previous)assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(shot.scene.places[action.place],action.place);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      if(action.until)assert(action.untilAt>action.fallback,action.cue);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
    }
  }
}

{
  const id="emotion-exp-qian-xuesen";
  const before=library.byStory.get("emotion-ed-abing").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  const [intro,limited,book,letter,relay,talks,ship,work,end]=frames.map(frame=>frame.shot);
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(frames.length,9);
  assert(story.event_place.off_map);
  assert.deepEqual(intro.scene.places.wuxi.coords,before.shot.scene.places.wuxi.coords);
  const visual=shot=>shot.actions.filter(action=>action.type==="qian-letter-visual"&&action.state!=="close");
  const journeys=shot=>shot.actions.filter(action=>action.type==="journey-inset");
  assert(journeys(intro).every(action=>!action.connect));
  assert.deepEqual(visual(limited).map(action=>action.state),["held","restricted"]);
  assert.equal(visual(letter).find(a=>a.state==="letter-quote").text,story.quote.text);
  assert.equal(letter.spoken.find(line=>line.kind==="quote").text,story.quote.text);
  assert.deepEqual(journeys(relay).map(({from,to})=>[from,to]),[
    ["pasadena","belgium"],["belgium","shanghai"],["shanghai","beijing"],
  ]);
  assert(journeys(relay).every(action=>action.caption.includes("未标具体邮路")&&action.traveler==="letter"));
  const notice=visual(talks).find(action=>action.state==="permit");
  const evidence=visual(talks).find(action=>action.state==="talks");
  assert.equal(notice.cue,"八月四日");
  assert(evidence.fallback>notice.fallback);
  const crossing=journeys(ship).find(action=>action.traveler==="boat");
  assert.deepEqual([crossing.from,crossing.to],["port","hongkong"]);
  const border=ship.actions.find(action=>action.type==="route");
  assert.deepEqual(border.paths,[["hongkong","luohu"]]);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  const stage={window:{}};
  runInNewContext(load("tour-qian-letter-stage.js"),stage);
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>visual(shot).map(action=>action.state)))],Object.keys(stage.window.tourQianLetterStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(shot.scene.places[action.place],action.place);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
    }
    for(const action of journeys(shot)){
      const {atlas,from,to,labels,person}=action;
      const [w,s,e,n]=atlas.bounds;
      for(const id of new Set([from,to,...labels.map(label=>label.place),...(person?[person.place]:[])])){
        const [lon,lat]=shot.scene.places[id].coords;
        const lng=atlas.wrapLongitude&&lon<w?lon+360:lon;
        assert(lng>=w&&lng<=e&&lat>=s&&lat<=n,id+" 超出对应跨洋小图");
      }
    }
  }
}

{
  const id="emotion-folk-tomb-keepers";
  const before=library.byStory.get("emotion-exp-qian-xuesen").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  const [intro,burial,care,search,identified,letter,seal,recognition,volunteers,end]=frames.map(frame=>frame.shot);
  const {places}=intro.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  assert.equal(frames.length,10);
  assert.deepEqual(places.donggu.coords,story.event_place.coords);
  assert.deepEqual(places.donggu.coords,before.shot.scene.places.donggu.coords);
  assert(places.donggu.coords[1]>places.liudu.coords[1]);
  assert.equal(places.liudu.precision,"region");
  assert.equal(places.eastCemetery.precision,"region");
  assert.equal(places.shenyang.precision,"site");
  const visual=shot=>shot.actions.filter(action=>action.type==="tomb-keepers-visual");
  assert(visual(care).some(action=>action.state==="generations"));
  assert.deepEqual(visual(identified).map(action=>action.state),["verify-huang","burial","flowers","thanks"]);
  assert.equal(visual(identified).at(-1).text,story.quote.text);
  assert.equal(identified.spoken.find(line=>line.kind==="quote").text,story.quote.text);
  assert.deepEqual(letter.actions.find(action=>action.type==="route").paths,[["hainan","yanji"]]);
  assert.deepEqual(visual(seal).map(action=>action.state),["return","seal","samples","match"]);
  assert(visual(recognition).some(action=>action.state==="name-wall"));
  assert.deepEqual(volunteers.actions.find(action=>action.type==="route").paths,[["fuxin","liuzhou"]]);
  const stage={window:{}};
  runInNewContext(load("tour-tomb-keepers-stage.js"),stage);
  assert.deepEqual([...new Set(frames.flatMap(({shot})=>visual(shot).map(action=>action.state)))],Object.keys(stage.window.tourTombKeepersStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="route"){
        assert(action.approximate);
        assert(action.paths.flat().every(id=>places[id]),action.paths);
      }
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
    }
  }
}

{
  const id="emotion-modern-yang-qiu";
  const before=library.byStory.get("emotion-folk-tomb-keepers").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  const [intro,yang,aid,loss,taixing,transition,qiu,evening,memory,end]=frames.map(frame=>frame.shot);
  const {places}=intro.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  assert.equal(frames.length,10);
  assert.deepEqual(places.shenyang.coords,before.shot.scene.places.shenyang.coords);
  assert.deepEqual(places.yangHill.coords,story.event_place.coords);
  assert(places.yangHill.coords[1]>places.qiuHill.coords[1]);
  assert(places.yangHill.coords[1]<places.hagaru.coords[1]);
  assert(places.yangHill.coords[0]>places.hagaru.coords[0]);
  assert.equal(places.yangHill.precision,"region");
  assert.equal(places.qiuHill.precision,"region");
  assert.equal(places.taixing.precision,"site");
  assert(yang.lensPlaces.includes("yangHill")&&!yang.lensPlaces.includes("qiuHill"));
  const {part,paths:[water]}=yang.cityPlan[0];
  assert.equal(part,"changjin-water");
  assert(water.length>25);
  assert.deepEqual(water[0],water.at(-1));
  assert(water.every(([lon,lat])=>lon>127.1&&lon<127.3&&lat>40.4&&lat<40.6));
  assert(qiu.lensPlaces.includes("qiuHill")&&!qiu.lensPlaces.includes("yangHill"));
  assert.deepEqual(transition.actions.find(action=>action.type==="route").paths,[["lake","qiuHill"]]);
  assert.deepEqual(qiu.actions.filter(action=>action.type==="character").map(action=>action.name),
    ["邱少云","李元兴","李士虎","马遂群"]);
  assert(aid.actions.some(action=>action.name==="王贯一"));
  assert(loss.actions.some(action=>action.name==="杨德盛"));
  const shelf=new Set(end.sources.map(([,url])=>url));
  assert(shelf.has("https://www.chnmuseum.cn/sp/gbzp/xhsww/202109/t20210906_251159.shtml"));
  const stage={window:{}};
  runInNewContext(load("tour-yang-qiu-stage.js"),stage);
  const panels=frames.flatMap(({shot})=>shot.actions.filter(action=>action.type==="yang-qiu-visual"));
  assert.deepEqual([...new Set(panels.map(({state})=>state))],Object.keys(stage.window.tourYangQiuStage.cards));
  let previous=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,previous.start+previous.length);
    previous=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="route"){
        assert(action.approximate&&action.direction.includes("导览视线"));
        assert(action.paths.flat().every(id=>places[id]),action.paths);
      }
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
    }
  }
}

{
  const id="emotion-v4-liang-city-wall";
  const previous=library.byStory.get("emotion-modern-yang-qiu").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  assert.equal(library.nextStory.get(previous.unit.key).story_id,id);
  assert.equal(frames.length,9);
  const [intro,layout,site,park,decision,outer,inner,ruins,end]=frames.map(frame=>frame.shot);
  const {places}=intro.scene;
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  assert.deepEqual(places.beijing.coords,story.event_place.coords);
  assert.deepEqual(places.peninsula.coords,previous.shot.scene.places.qiuHill.coords);
  assert.deepEqual(places.museum.coords,previous.shot.scene.places.beijing.coords);
  assert(places.xizhi.coords[0]<places.palace.coords[0]&&places.dongzhi.coords[0]>places.palace.coords[0]);
  assert(places.yongding.coords[1]<places.qianmen.coords[1]&&places.qianmen.coords[1]<places.palace.coords[1]);
  assert(places.gongzhufen.coords[0]<places.west.coords[0]&&places.west.coords[0]<places.yuetan.coords[0]);
  assert.deepEqual(site.actions.filter(action=>action.type==="character").map(action=>action.name),["梁思成","陈占祥"]);
  for(const [shot,part,look] of [[layout,"inner","solid"],[layout,"outer","solid"],[site,"westProposal","proposal"],
    [park,"walk","park"],[decision,"center","center"],[decision,"westProposal","trace"],[outer,"outer","lost"],
    [inner,"southWork","work"],[inner,"inner","lost"],[ruins,"survivors","surviving"]]){
    assert(shot.actions.some(action=>action.parts?.[part]===look),part+" "+look);
  }
  assert.deepEqual(ruins.actions.filter(action=>action.owner==="liang-city-rebuilt").map(action=>action.place),["yongding"]);
  const stage={window:{}};
  runInNewContext(load("tour-liang-city-stage.js"),stage);
  const panels=frames.flatMap(({shot})=>shot.actions.filter(action=>action.type==="liang-city-visual"));
  assert.deepEqual([...new Set(panels.map(({state})=>state))],Object.keys(stage.window.tourLiangCityStage.cards));
  let voiceBefore=episodeAudio.shots.get(voiceKey(previous.unit.key,previous.order));
  for(const {order,shot} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,voiceBefore.start+voiceBefore.length);
    voiceBefore=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    const parts=new Set(shot.cityPlan?.map(feature=>feature.part));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      for(const part of Object.keys(action.parts ?? {}))assert(parts.has(part),part);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
    }
  }
}

{
  const id="guard-modern-shangganling";
  const before=library.byStory.get("emotion-v4-liang-city-wall").frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  const [intro,terrain,rescue,station,care,night,battle,memory,end]=frames.map(frame=>frame.shot);
  const {places}=intro.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,end.relatedStories[0].id);
  assert.equal(frames.length,9);
  assert.deepEqual(places.beijing.coords,before.shot.scene.places.beijing.coords);
  assert.deepEqual(places.shanggan.coords,story.event_place.coords);
  assert.equal(places.shanggan.precision,"region");
  assert(places.wusheng.coords[1]>places.shanggan.coords[1]&&places.shanggan.coords[1]>places.kimhwa.coords[1]);
  assert(places.westRidge.coords[0]<places.shanggan.coords[0]&&places.eastRidge.coords[0]>places.shanggan.coords[0]);
  assert(terrain.lensPlaces.includes("westRidge")&&terrain.lensPlaces.includes("eastRidge"));
  assert.deepEqual(intro.actions.find(action=>action.type==="route").paths,[["beijing","shanggan"]]);
  assert(rescue.actions.some(action=>action.name==="于明汉"));
  assert(station.actions.some(action=>action.name==="王清珍"));
  assert(care.actions.some(action=>action.name==="曹忠林"));
  assert(night.actions.some(action=>action.name==="护士长"));
  assert(battle.actions.some(action=>action.state==="campaign"));
  assert(memory.actions.some(action=>action.state==="two-songs"));
  const stage={window:{}};
  runInNewContext(load("tour-shangganling-stage.js"),stage);
  const panels=frames.flatMap(({shot})=>shot.actions.filter(action=>action.type==="shangganling-visual"));
  assert.deepEqual([...new Set(panels.map(({state})=>state))],Object.keys(stage.window.tourShangganlingStage.cards));
  for(const section of ["carry","night-route","station","routine","night-duty","loss","relay"]){
    const panel=panels.find(action=>action.state===section);
    assert.equal(panel.panelHeight,184);
    assert.equal(panel.locate,false);
  }
  let priorVoice=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,priorVoice.start+priorVoice.length);
    priorVoice=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="route"){
        assert.equal(shot,intro);
        assert(action.approximate&&action.direction.includes("导览视线"));
      }
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
    }
  }
}

{
  const id="emotion-v3-tang-feifan";
  const before=library.byStory.get(dachenId).frames.at(-1);
  const {story,frames}=library.byStory.get(id);
  const [intro,clinic,teams,research,publication,loss,field,publicHealth,end]=frames.map(frame=>frame.shot);
  const {places}=intro.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,dengJiaxianId);
  assert.equal(end.relatedStories[0].id,dengJiaxianId);
  assert.equal(frames.length,9);
  assert.deepEqual(places.beijing.coords,story.event_place.coords);
  assert(places.tongren.coords[0]>places.qianmen.coords[0]);
  assert(places.daxing.coords[1]<places.institute.coords[1]&&places.institute.coords[1]<places.tongren.coords[1]);
  assert(clinic.cityPlan.some(part=>part.part==="former-wall"));
  assert(teams.actions.some(action=>action.name==="张晓楼"&&action.place==="tongren"));
  assert(teams.actions.some(action=>action.name==="汤飞凡"&&action.place==="institute"));
  assert(teams.actions.some(action=>action.name==="黄元桐"));
  assert(research.spoken.some(line=>line.text.includes("一百零一个典型病例")));
  assert(publication.sources.some(([,url])=>url==="https://pubmed.ncbi.nlm.nih.gov/13461224/"));
  assert(publication.actions.some(action=>action.state==="journal-1957"));
  assert(loss.actions.some(action=>action.state==="news-1958"));
  assert(field.actions.some(action=>action.paths?.[0].join("/")==="tongren/daxing"));
  assert(publicHealth.actions.some(action=>action.name==="王宁利"));
  const stage={window:{}};
  runInNewContext(load("tour-tang-feifan-stage.js"),stage);
  const panels=frames.flatMap(({shot})=>shot.actions.filter(action=>action.type==="tang-feifan-visual"));
  assert.deepEqual([...new Set(panels.map(({state})=>state))],Object.keys(stage.window.tourTangFeifanStage.cards));
  let voiceBefore=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,voiceBefore.start+voiceBefore.length);
    voiceBefore=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      for(const cue of [action.cue,action.until])if(cue)assert(voice.cues.some(line=>line.text.includes(cue)),cue);
    }
  }
  assert.equal(episodeAudio.shots.get(voiceKey(dengJiaxianId,0)).start,voiceBefore.start+voiceBefore.length);
}

{
  const id="civilian-modern-duguima";
  const {frames}=library.byStory.get(id);
  const previous=library.byStory.get(dengJiaxianId).frames.at(-1);
  const [arrival,choice,care,homes,visits,medicine,ending]=frames.map(({shot})=>shot);
  const {places}=arrival.scene;
  assert.equal(library.nextStory.get(dengJiaxianId).story_id,id);
  assert(previous.shot.spoken.at(-1).text.includes("从上海坐火车往北走"));
  assert.equal(previous.shot.relatedStories.at(-1).id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-ed-saihanba-hongqi");
  assert.equal(ending.relatedStories[0].id,"emotion-ed-saihanba-hongqi");
  assert(places.hohhot.coords[1]<places.wulanhua.coords[1]&&places.wulanhua.coords[1]<places.grassland.coords[1]);
  assert(arrival.actions.some(action=>action.paths?.[0].join("/")==="shanghai/wulanhua"&&action.approximate&&action.traveler==="rail"));
  assert(choice.actions.some(action=>action.name==="都贵玛"&&action.place==="wulanhua"));
  assert(care.actions.some(action=>action.paths?.[0].join("/")==="wulanhua/grassland"&&action.approximate));
  assert(care.actions.some(action=>action.state==="night"&&action.cue==="床围着自己摆成一圈"));
  assert(homes.actions.some(action=>action.name==="扎拉木吉"&&action.role==="child"));
  assert(visits.actions.some(action=>action.name==="孙保卫"&&action.place==="wulanhua"));
  assert(visits.actions.some(action=>action.name==="扎拉木吉"&&action.role==="zala"));
  assert(medicine.actions.some(action=>action.state==="kit-pass"&&action.cue==="旧药箱交给"));
  const stage={window:{}};
  runInNewContext(load("tour-duguima-stage.js"),stage);
  const panels=frames.flatMap(({shot})=>shot.actions.filter(action=>action.type==="duguima-visual"));
  assert.deepEqual(panels.map(action=>action.state),Object.keys(stage.window.tourDuguimaStage.cards));
  let prior=episodeAudio.shots.get(voiceKey(dengJiaxianId,previous.order));
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      for(const cue of [action.cue,action.until].filter(Boolean)) assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
}

{
  const id="emotion-ed-saihanba-hongqi";
  const {story,frames}=library.byStory.get(id);
  const before=library.byStory.get("civilian-modern-duguima").frames.at(-1);
  const [dry,source,work,flow,management,shift,loss,trial,nursery,watch]=frames.map(({shot})=>shot);
  const {places}=dry.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-modern-yu-min");
  assert.equal(watch.relatedStories[0].id,"emotion-modern-yu-min");
  assert.deepEqual(story.event_place.coords,places.lin.coords);
  assert(places.head.coords[0]<places.wang.coords[0]&&places.wang.coords[0]<places.cave.coords[0]);
  assert(places.cave.coords[1]>places.divider.coords[1]&&places.divider.coords[1]>places.hejian.coords[1]);
  assert(places.saihanba.coords[1]>places.chengde.coords[1]&&places.chengde.coords[1]>places.lin.coords[1]);
  assert(source.actions.some(action=>action.river==="Zhang"));
  assert(work.actions.some(action=>action.name==="吴祖太"));
  assert(work.actions.some(action=>action.name==="李茂德"));
  const routes=flow.actions.filter(action=>action.type==="route"&&action.water);
  assert.deepEqual(routes.map(action=>action.paths[0]),[
    ["head","wang","cave","bend","divider"],["divider","hejian"],["divider","hengshui"],["third","donggang"],
  ]);
  assert(routes.every(action=>action.traveler==="water"));
  assert(management.actions.some(action=>action.name==="张学义"));
  assert(shift.spoken[0].text.includes("把时间拨回一九六二年"));
  assert(loss.spoken.some(line=>line.text.includes("不到百分之五")&&line.text.includes("不到百分之八")));
  assert(trial.actions.some(action=>action.state==="trial-rate"));
  assert(nursery.actions.some(action=>action.name==="陈彦娴"));
  assert(watch.actions.some(action=>action.name==="刘军"));
  assert(watch.actions.some(action=>action.name==="王娟"));
  const stage={window:{}};
  runInNewContext(load("tour-canal-forest-stage.js"),stage);
  const cards=stage.window.tourCanalForestStage.cards;
  const initial=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  let prior=initial;
  const seen=[];
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="canal-forest-visual"){
        assert.equal(cards[action.state][0],order<5?"canal":"forest");
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual(seen.sort(),Object.keys(cards).sort());
}

{
  const id="emotion-modern-yu-min";
  const {frames}=library.byStory.get(id);
  const before=library.byStory.get("emotion-ed-saihanba-hongqi").frames.at(-1);
  const [opening,talk,teams,southbound,room,report,family,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-exp-jiao-yulou");
  assert.equal(ending.relatedStories[0].id,"emotion-exp-jiao-yulou");
  assert(places.saihanba.coords[1]>places.beijing.coords[1]&&places.beijing.coords[1]>places.shanghai.coords[1]);
  assert(places.jiading.name.includes("约域"));
  assert(places.home.description.includes("只标城市"));
  assert(talk.actions.some(action=>action.name==="钱三强"));
  assert(teams.actions.some(action=>action.state==="discussion"));
  assert(southbound.actions.some(action=>action.name==="孙和生"));
  assert(southbound.actions.some(action=>action.name==="蔡少辉"));
  assert(room.actions.some(action=>action.state==="recheck"));
  assert.deepEqual(report.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["shanghai","beijing"],["beijing","shanghai"],
  ]);
  assert(family.actions.some(action=>action.name==="孙玉芹"));
  assert(family.actions.some(action=>action.state==="kitchen"));
  const stage={window:{}};
  runInNewContext(load("tour-yu-min-stage.js"),stage);
  const cards=stage.window.tourYuMinStage.cards;
  let prior=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  const seen=[];
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="yu-min-visual"){
        assert((action.avoidPlaces??[]).every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual(seen.sort(),Object.keys(cards).sort());
}

{
  const id="emotion-exp-jiao-yulou";
  const {frames}=library.byStory.get(id);
  const before=library.byStory.get("emotion-modern-yu-min").frames.at(-1);
  const [opening,river,survey,sand,drain,salt,hospital,continueWork,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-yu-you-ren");
  assert.equal(ending.relatedStories[0].id,"emotion-v4-yu-you-ren");
  assert.deepEqual(river.actions.find(action=>action.river==="Huang").bounds,[114.42,34.83,115.15,35.25]);
  assert.deepEqual(river.actions.find(action=>action.tone==="jiao-old-river").paths[0],["bend","lankao","minquan","oldEast"]);
  assert(places.zhaoduo.coords[0]>places.lankao.coords[0]&&places.qinzhai.coords[1]>places.lankao.coords[1]);
  assert(places.zhengzhou.coords[0]<places.lankao.coords[0]);
  assert(survey.spoken.some(line=>line.text.includes("一百二十人")));
  assert(sand.actions.some(action=>action.name==="魏铎彬"));
  assert(drain.actions.some(action=>action.state==="drain"));
  assert(salt.actions.some(action=>action.name==="秦家安"));
  assert(hospital.actions.some(action=>action.name==="张钦礼"));
  assert(continueWork.actions.some(action=>action.name==="姬素花"));
  assert(continueWork.actions.some(action=>action.name==="游文超"));
  assert(continueWork.actions.some(action=>action.name==="刘俊生"));
  const stage={window:{}};
  runInNewContext(load("tour-jiao-yulou-stage.js"),stage);
  const cards=stage.window.tourJiaoYulouStage.cards;
  let prior=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  const seen=new Set();
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="jiao-yulou-visual"){
        assert((action.avoidPlaces??[]).every(place=>places[place]));
        seen.add(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(cards).sort());
}

{
  const id="emotion-v4-yu-you-ren";
  const {frames}=library.byStory.get(id);
  const before=library.byStory.get("emotion-exp-jiao-yulou").frames.at(-1);
  const [opening,early,departure,separation,diary,poem,tomb,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-ed-yuan-longping");
  assert.equal(ending.relatedStories[0].id,"emotion-ed-yuan-longping");
  assert(places.sanyuan.coords[0]<places.taipei.coords[0]&&places.sanyuan.coords[1]>places.taipei.coords[1]);
  assert.equal(places.datun.precision,"site");
  assert.deepEqual(places.datun.coords,[121.515064,25.183581]);
  assert(places.datun.coords[1]>places.taipei.coords[1]);
  assert.equal(departure.map,"strait");
  assert(departure.actions.some(action=>action.traveler==="plane"&&action.paths[0].join(",")==="chongqing,taipei"));
  assert(separation.actions.some(action=>action.state==="blocked"));
  assert(diary.actions.some(action=>action.state==="reorder"));
  assert(poem.actions.some(action=>action.type==="bearing"&&!action.traveler&&action.paths[0].join(",")==="taipei,sanyuan"));
  assert(tomb.actions.some(action=>action.type==="bearing"&&action.paths[0].join(",")==="datun,northwest"));
  assert(ending.actions.some(action=>action.state==="exhibit"&&action.place==="xian"));
  const shortVerses=poem.spoken.filter(line=>line.kind==="quote").map(line=>line.text);
  assert.equal(shortVerses.length,2);
  assert(shortVerses.join("").length<=40);
  assert.deepEqual(poem.actions.filter(action=>action.lines).map(action=>action.lines),[shortVerses.slice(0,1),shortVerses]);
  const stage={window:{}};
  runInNewContext(load("tour-yu-you-ren-stage.js"),stage);
  const cards=stage.window.tourYuYouRenStage.cards;
  let prior=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  const seen=new Set();
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(["route","bearing"].includes(action.type))assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="yu-you-ren-visual"){
        assert((action.avoidPlaces??[]).every(place=>places[place]));
        seen.add(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(cards).sort());
}

{
  const id="emotion-ed-yuan-longping";
  const {frames}=library.byStory.get(id);
  const before=library.byStory.get("emotion-v4-yu-you-ren").frames.at(-1);
  const [opening,replant,search,assistants,south,wild,telegram,network,trial,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(before.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-sent-third-front");
  assert.equal(ending.relatedStories[0].id,"emotion-sent-third-front");
  assert(places.xian.coords[1]>places.anjiang.coords[1]&&places.anjiang.coords[1]>places.nanhong.coords[1]);
  assert(replant.actions.some(action=>action.state==="different-plants"));
  assert(search.actions.some(action=>action.name==="邓哲（邓则）"));
  assert(search.actions.some(action=>action.state==="six"));
  assert(assistants.actions.some(action=>action.name==="李必湖"));
  assert(assistants.actions.some(action=>action.name==="尹华奇"));
  assert(south.actions.some(action=>action.name==="冯克珊"));
  assert(wild.actions.some(action=>action.state==="same-root"));
  assert.deepEqual(telegram.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["nanhong","beijing"],["beijing","nanhong"],
  ]);
  assert(network.actions.some(action=>action.name==="颜龙安"));
  assert(network.actions.some(action=>action.state==="three-lines"&&action.place==="suzhou"));
  assert(trial.actions.some(action=>action.state==="rollout"));
  assert(ending.actions.some(action=>action.name==="李建武"));
  const stage={window:{}};
  runInNewContext(load("tour-yuan-longping-stage.js"),stage);
  const cards=stage.window.tourYuanLongpingStage.cards;
  let prior=episodeAudio.shots.get(voiceKey(before.unit.key,before.order));
  const seen=new Set();
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="yuan-longping-visual"){
        assert((action.avoidPlaces??[]).every(place=>places[place]));
        seen.add(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(cards).sort());
}

{
  const id="emotion-sent-third-front";
  const {frames}=library.byStory.get(id);
  const previous=library.byStory.get("emotion-ed-yuan-longping").frames.at(-1);
  const [opening,context,selection,workers,trucks,housing,construction,production,memory]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previous.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-modern-guo-yonghuai");
  assert.equal(memory.relatedStories[0].id,"emotion-modern-guo-yonghuai");
  assert(places.panzhihua.coords[0]<places.anjiang.coords[0]);
  assert(places.chengdu.coords[1]>places.panzhihua.coords[1]&&places.kunming.coords[1]<places.panzhihua.coords[1]);
  assert(context.actions.some(action=>action.place==="jiuquan"));
  assert(selection.actions.some(action=>action.river==="Jinsha"));
  assert(workers.actions.some(action=>action.name==="赵忠玉"));
  assert.deepEqual(trucks.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["chengdu","panzhihua"],["kunming","panzhihua"],
  ]);
  assert(trucks.actions.filter(action=>action.type==="route").every(action=>action.traveler==="truck"));
  assert(housing.actions.some(action=>action.name==="黄凌云"));
  assert(construction.actions.some(action=>action.name==="蒋明麟"));
  assert.deepEqual(production.actions.filter(action=>action.state).map(action=>action.state),["iron","july","rail","steel","rolling"]);
  assert(memory.actions.some(action=>action.name==="林维辅"));
  const stage={window:{}};
  runInNewContext(load("tour-third-front-stage.js"),stage);
  let prior=episodeAudio.shots.get(voiceKey(previous.unit.key,previous.order));
  const seen=new Set();
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.role);
      if(action.type==="third-front-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.add(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(stage.window.tourThirdFrontStage.cards).sort());
}

{
  const id="emotion-modern-guo-yonghuai";
  const {frames,story}=library.byStory.get(id);
  const previous=library.byStory.get("emotion-sent-third-front").frames.at(-1);
  const [opening,us,returning,teaching,letters,flight,accident,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previous.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-tangshan-earthquake");
  assert.equal(ending.relatedStories[0].id,"emotion-v4-tangshan-earthquake");
  assert(places.panzhihua.coords[0]<places.beijing.coords[0]&&places.institute.coords[0]<places.tangshan.coords[0]);
  assert(us.actions.some(action=>action.to==="ithaca"&&action.person?.name==="郭永怀"));
  assert(returning.insetAtlas.wrapLongitude&&returning.actions.some(action=>action.from==="westcoast"&&action.to==="hongkong"));
  assert(returning.actions.some(action=>action.type==="route"&&action.paths[0].join()==="hongkong,shenzhen"));
  assert(teaching.actions.some(action=>action.name==="温功碧"));
  assert.equal(letters.spoken.find(line=>line.kind==="quote").text,story.quote.text);
  assert(letters.actions.some(action=>action.name==="郭芹"));
  assert.deepEqual(flight.actions.filter(action=>action.type==="character").map(action=>action.name),["郭永怀","牟方东"]);
  const plane=flight.actions.find(action=>action.traveler==="plane");
  assert(plane.approximate&&plane.paths[0].join()==="lanzhou,nearBeijing");
  assert.equal(places.nearBeijing.precision,"region");
  assert.deepEqual(accident.actions.filter(action=>action.state).map(action=>action.state),["date","names","case","papers","record"]);
  assert(ending.actions.some(action=>action.state==="memorial"));
  const stage={window:{}};
  runInNewContext(load("tour-guo-yonghuai-stage.js"),stage);
  let prior=episodeAudio.shots.get(voiceKey(previous.unit.key,previous.order));
  const seen=new Set();
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="journey-inset"){
        assert(places[action.from]&&places[action.to]&&shot.insetAtlas);
        assert(action.labels.every(label=>places[label.place]));
      }
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
      if(action.type==="guo-yonghuai-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.add(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(stage.window.tourGuoYonghuaiStage.cards).sort());
}

{
  const id="emotion-v4-tangshan-earthquake";
  const {frames,story}=library.byStory.get(id);
  const previous=library.byStory.get("emotion-modern-guo-yonghuai").frames.at(-1);
  const [opening,quake,neighbors,rescuers,medical,transfer,letter,rebuild,memorial,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previous.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-modern-liu-gaokao");
  assert.equal(ending.relatedStories[0].id,"emotion-modern-liu-gaokao");
  assert.deepEqual(places.epicenter.coords,[118+11/60,39+38/60]);
  assert.notDeepEqual(places.epicenter.coords,places.walls.coords);
  assert.equal(quake.spoken.find(line=>line.kind==="quote").text,story.quote.text);
  assert(neighbors.actions.some(action=>action.name==="郭建平"));
  assert(rescuers.actions.some(action=>action.traveler==="truck"&&
    action.paths[0].join()==="qinhuangdao,funing,changli,luan,guye,xinhua"));
  assert(medical.actions.some(action=>action.traveler==="rail"&&action.paths[0].join()==="qingdao,jinan,fengrun"));
  assert(transfer.actions.some(action=>action.traveler==="rail"&&action.tone==="tang-evac"&&
    action.paths[0].join()==="fengrun,cangzhou,weifang,yantai,qingdao"));
  assert(letter.actions.some(action=>action.traveler==="letter"&&action.paths[0].join()==="qingdao,yinchuan"));
  assert(rebuild.actions.some(action=>action.state==="apartments"));
  assert(memorial.actions.some(action=>action.name==="彭丛宾"));
  const stage={window:{}};
  runInNewContext(load("tour-tangshan-earthquake-stage.js"),stage);
  let prior=episodeAudio.shots.get(voiceKey(previous.unit.key,previous.order));
  const seen=new Set();
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
      if(action.type==="tangshan-earthquake-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.add(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(stage.window.tourTangshanEarthquakeStage.cards).sort());
}

{
  const id="emotion-modern-liu-gaokao";
  const {frames}=library.byStory.get(id);
  const previous=library.byStory.get("emotion-v4-tangshan-earthquake").frames.at(-1);
  const [opening,field,notice,preparing,exam,admission,campus,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previous.unit.key).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-modern-chen-typesetting");
  assert.equal(ending.relatedStories[0].id,"emotion-modern-chen-typesetting");
  assert(places.tangshan.coords[1]>places.longyan.coords[1]&&places.tongbo.coords[1]>places.longyan.coords[1]);
  assert(field.actions.some(action=>action.state==="six"&&action.cue==="反复读了六遍"));
  assert(notice.actions.some(action=>action.state==="newspaper"&&action.place==="beijing"));
  assert(preparing.actions.some(action=>action.state==="art"));
  assert(exam.actions.some(action=>action.name==="刘海平"));
  assert.deepEqual(admission.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["longyan","fuzhou"],["longyan","xiamen"],
  ]);
  assert(admission.spoken.some(line=>line.text.includes("厦门大学汉语言文学")));
  assert(admission.spoken.some(line=>line.text.includes("专业却是历史")));
  assert(campus.actions.some(action=>action.name==="刘海平"&&action.place==="longyan"));
  const stage={window:{}};
  runInNewContext(load("tour-liu-gaokao-stage.js"),stage);
  let prior=episodeAudio.shots.get(voiceKey(previous.unit.key,previous.order));
  const seen=new Set();
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    prior=voice;
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate&&action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
      if(action.type==="liu-gaokao-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.add(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual([...seen].sort(),Object.keys(stage.window.tourLiuGaokaoStage.cards).sort());
}


{
  const id="emotion-modern-chen-typesetting";
  const previousId="emotion-modern-liu-gaokao";
  const nextId="emotion-sent-rural-teacher";
  const {frames}=library.byStory.get(id);
  const [opening,people,glyphs,trial,sample,press,collection,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert(places.xiamen.coords[1]<places.pku.coords[1] && places.fengxin.coords[1]<places.museum.coords[1]);
  assert.deepEqual(people.actions.filter(action=>action.type==="character").map(action=>action.name),["陈堃銶","王选"]);
  assert(glyphs.actions.some(action=>action.state==="outline" && action.cue==="记录字的轮廓"));
  assert(trial.actions.some(action=>action.state==="codes" && action.cue==="编码和坐标"));
  assert(sample.actions.some(action=>action.state==="sample" && action.cue==="报头是《汉字信息处理》"));
  assert.deepEqual(press.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["pku","xinhua"],["pku","daily"],
  ]);
  assert(press.actions.some(action=>action.name==="秦振山" && action.place==="daily"));
  assert(collection.actions.some(action=>action.state==="museum" && action.place==="museum"));

  const stage={window:{}};
  runInNewContext(load("tour-chen-typesetting-stage.js"),stage);
  const previous=library.byStory.get(previousId).frames.at(-1);
  let prior=episodeAudio.shots.get(voiceKey(previousId,previous.order));
  const seen=[];
  for(const {shot,order} of frames){
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.equal(voice.start,prior.start+prior.length);
    assert.deepEqual(voice.cues.map(cue=>cue.text),shot.spoken.map(line=>line.text));
    prior=voice;
    for(const action of shot.actions){
      if(action.place)assert(places[action.place],action.place);
      if(action.type==="route")assert(action.approximate && action.paths.flat().every(place=>places[place]));
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
      if(action.type==="chen-typesetting-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(voice.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourChenTypesettingStage.cards));
}


{
  const id="emotion-sent-rural-teacher";
  const previousId="emotion-modern-chen-typesetting";
  const nextId="emotion-folk-wang-shunyou";
  const {frames,story}=library.byStory.get(id);
  const [opening,arrival,school,students,transfer,baiyang,following,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert.equal(places.zaoxia.precision,"region");
  assert.match(places.zaoxia.description,/未作确址/);
  assert(places.beijing.coords[1]>places.zaoxia.coords[1] && places.muli.coords[0]<places.zaoxia.coords[0]);
  assert.deepEqual(arrival.actions.filter(action=>action.type==="rural-teacher-visual").map(action=>action.state),[
    "bus","ascent","walk","stone","stay",
  ]);
  assert(school.actions.some(action=>action.state==="carry"));
  assert.deepEqual(students.actions.filter(action=>action.type==="character").map(action=>action.name),["小强","小红"]);
  assert(transfer.spoken.some(line=>line.text.includes("泥洋小学撤销") && line.text.includes("联名信")));
  assert(transfer.actions.some(action=>action.state==="baiyang" && action.place==="zaoxia"));
  assert(baiyang.actions.some(action=>action.name==="李霞"));
  assert(following.actions.some(action=>action.name==="胡祖涛"));
  assert.equal(ending.spoken.find(line=>line.kind==="quote").text,story.quote.text);

  const stage={window:{}};
  runInNewContext(load("tour-rural-teacher-stage.js"),stage);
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
      if(action.type==="rural-teacher-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourRuralTeacherStage.cards));
}


{
  const id="emotion-folk-wang-shunyou";
  const previousId="emotion-sent-rural-teacher";
  const nextId="civilian-modern-kaishan-island";
  const {frames,story}=library.byStory.get(id);
  const [opening,round,snow,daily,letters,change,later,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert(places.fengxin.coords[0]>places.muli.coords[0] && places.island.coords[0]>places.muli.coords[0]);
  assert.deepEqual(round.actions.filter(action=>action.traveler==="horse").map(action=>action.paths[0]),[
    ["muli","baidiao"],["baidiao","sanjueya"],["sanjueya","luobo"],
  ]);
  assert.deepEqual(round.actions.filter(action=>action.tone==="mail-past").map(action=>action.paths[0]),[
    ["muli","baidiao"],["baidiao","sanjueya"],
  ]);
  assert(snow.actions.some(action=>action.state==="snow" && action.cue==="雪埋到他的膝盖"));
  assert(daily.actions.some(action=>action.type==="route" && action.paths[0].join("/")==="baidiao/muli"));
  assert(letters.spoken.some(line=>line.text.includes("海旭燕") && line.text.includes("益争拉初")));
  assert(change.actions.some(action=>action.state==="road" && action.place==="sanjueya"));
  assert(later.actions.some(action=>action.name==="何勇" && action.place==="donglonggou"));
  assert(later.actions.some(action=>action.type==="route" && action.traveler==="truck"));
  assert.equal(ending.spoken.find(line=>line.kind==="quote").text,story.quote.text);

  const stage={window:{}};
  runInNewContext(load("tour-wang-shunyou-stage.js"),stage);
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
      if(action.type==="wang-shunyou-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourWangShunyouStage.cards));
}

{
  const id="civilian-modern-kaishan-island";
  const previousId="emotion-folk-wang-shunyou";
  const nextId="emotion-v4-veterans-return";
  const {frames}=library.byStory.get(id);
  const [opening,arrival,daily,supply,outbound,watch,relief,electricity,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert(places.port.coords[0]>places.muli.coords[0] && places.island.coords[0]>places.port.coords[0]);
  assert.deepEqual(places.island.coords,[119.872,34.530]);
  assert.deepEqual(arrival.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["port","island"],["port","island"],
  ]);
  assert.deepEqual(outbound.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["port","island"],["island","port"],
  ]);
  assert(supply.actions.some(action=>action.name==="王苏" && action.place==="port"));
  assert(daily.actions.some(action=>action.state==="cistern"));
  assert(watch.actions.some(action=>action.state==="log"));
  assert(relief.actions.some(action=>action.name==="颜兵" && action.place==="island"));
  assert(electricity.actions.some(action=>action.state==="desalinate"));

  const stage={window:{}};
  runInNewContext(load("tour-kaishan-island-stage.js"),stage);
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
      if(action.type==="kaishan-island-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourKaishanIslandStage.cards));
}

{
  const id="emotion-modern-huang-xuhua";
  const nextId="emotion-exp-nan-rendong";
  const {frames,story}=library.byStory.get(id);
  const [opening,letters,magazine,home,sea,legacy,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(veteransReturnId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert.equal(magazine.spoken.find(line=>line.kind==="quote").text,story.quote.text);
  assert(places.tianqian.coords[0]>places.zhaoqing.coords[0]);
  assert.equal(places.tianqian.precision,"region");
  assert.equal(places.sea.precision,"region");
  for(const [shot,from,to] of [
    [opening,"shanghai","beijing"],[letters,"tianqian","beijing"],
    [home,"tianqian","zhaoqing"],[ending,"tianqian","pingtang"],
  ])assert.deepEqual(shot.actions.find(action=>action.type==="route").paths[0],[from,to]);
  assert(!sea.actions.some(action=>action.type==="route"),"海试只显示海域");
  assert(magazine.actions.some(action=>action.state==="accounts"));
  assert(home.actions.some(action=>action.state==="dates"));
  assert(legacy.actions.some(action=>action.name==="宋思蒙"));

  const stage={window:{}};
  runInNewContext(load("tour-huang-xuhua-stage.js"),stage);
  const previous=library.byStory.get(veteransReturnId).frames.at(-1);
  let prior=episodeAudio.shots.get(voiceKey(veteransReturnId,previous.order));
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
      if(action.type==="huang-xuhua-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourHuangXuhuaStage.cards));
}

{
  const id="emotion-exp-nan-rendong";
  const previousId="emotion-modern-huang-xuhua";
  const nextId="emotion-modern-wang-wei";
  const {frames,story}=library.byStory.get(id);
  const [opening,survey,walk,relocation,construction,commission,ending]=frames.map(frame=>frame.shot);
  const {places}=opening.scene;
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert.deepEqual(places.fast.coords,story.event_place.coords);
  assert.equal(places.fast.precision,"site");
  assert(places.county.coords[0]>places.fast.coords[0] && places.kedu.coords[1]>places.fast.coords[1]);
  assert.deepEqual(relocation.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["fast","kedu"],["kedu","fast"],
  ]);
  assert(walk.actions.some(action=>action.name==="杨朝明") && walk.actions.some(action=>action.name==="杨天信"));
  assert(survey.actions.some(action=>action.state==="survey" && action.cue==="九十处洼地"));
  assert(relocation.actions.some(action=>action.state==="homes" && action.cue==="十二户人家要搬"));
  assert.equal(construction.spoken.find(line=>line.kind==="quote").text,story.quote.text);
  assert(commission.actions.some(action=>action.name==="姜鹏"));
  assert(commission.actions.findIndex(action=>action.state==="trial")<
    commission.actions.findIndex(action=>action.state==="approved"));

  const stage={window:{}};
  runInNewContext(load("tour-nan-rendong-stage.js"),stage);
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
      if(action.type==="nan-rendong-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourNanRendongStage.cards));
}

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

{
  const id="emotion-early-tiying-petition";
  const previousId="emotion-exp-jia-yi";
  const nextId="emotion-horizon-chao-cuo";
  const {frames,story}=library.byStory.get(id);
  const [intro,charge,travel,petition,decree,later,ending]=frames.map(frame=>frame.shot);
  const {places}=intro.scene;
  assert.equal(story.year,-167);
  assert.equal(library.nextStory.get(previousId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,nextId);
  assert.equal(ending.relatedStories[0].id,nextId);
  assert.equal(places.linzi.precision,"region");
  assert.equal(places.changan.precision,"region");
  assert(charge.actions.some(action=>action.state==="gaps"&&action.cue==="却没写明告的是哪一条罪"));
  assert(travel.spoken.some(line=>line.text.includes("本传另记文帝四年")));
  assert.deepEqual(travel.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[["linzi","changan"]]);
  assert(travel.actions.filter(action=>action.type==="route").every(action=>action.approximate));
  assert.equal(petition.spoken.find(line=>line.kind==="quote").text,petition.quote.text);
  assert.match(petition.quote.by,/汉书·刑法志/);
  assert.deepEqual(decree.actions.filter(action=>action.state?.startsWith("reform-")).map(action=>action.state),
    ["reform-labor","reform-cane","reform-capital"]);
  assert.deepEqual(later.actions.filter(action=>action.state?.endsWith("-reduction")).map(action=>action.state),
    ["first-reduction","second-reduction"]);

  const stage={window:{}};
  runInNewContext(load("tour-tiying-stage.js"),stage);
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
      if(action.type==="character")assert(shot.characterArt.roles.includes(action.role),action.name);
      if(action.type==="tiying-visual"){
        assert(action.avoidPlaces.every(place=>places[place]));
        seen.push(action.state);
      }
      for(const cue of [action.cue,action.until].filter(Boolean))assert(row.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,row.cues,shot.cueWithinLine)<row.length,shot.heading);
    }
  }
  assert.deepEqual(seen,Object.keys(stage.window.tourTiyingStage.cards));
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
  assert.equal(records.listenNext,"emotion-exp-jia-yi");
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

{
  const id="emotion-horizon-chao-cuo", prior="emotion-early-tiying-petition";
  const frames=storyBranch(library,spine,id).frames;
  const [fiefs,decree,revolt,execution,supply,aftermath]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(prior).story_id,id);
  const previous=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,previous.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail.track===head.track && tail.start+tail.length===head.start);
  assert(fiefs.actions.some(action=>action.highlight?.includes("liuJi")));
  assert(fiefs.actions.some(action=>action.highlight?.includes("liuChang")));
  assert(decree.spoken.some(line=>line.kind==="quote"&&line.text===library.byStory.get(id).story.quote.text));
  assert.deepEqual(paths(revolt),[["guangling","huaiCross"],["huaiCross","suiyang"]]);
  assert(revolt.actions.some(action=>action.rings?.includes("linzi")));
  const partition=revolt.actions.find(action=>action.highlight?.includes("jiaodong"));
  assert.deepEqual(partition.highlight,["jinan","zichuan","jiaoxi","jiaodong"]);
  assert.deepEqual(partition.places.filter(place=>!["court","liang","qi"].includes(place)).sort(),
    ["wu","chu","zhao","jinan","zichuan","jiaoxi","jiaodong"].sort());
  assert.deepEqual(paths(execution),[["changan","suiyang"]]);
  assert(supply.actions.some(action=>action.type==="break"&&action.paths[0].includes("sikou")));
  assert.deepEqual(paths(aftermath),[["suiyang","dantu"]]);
  for(const {shot,order} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      const sites=[...(action.paths ?? []).flat(),...(action.places ?? []),...(action.rings ?? []),action.place].filter(Boolean);
      const regionIds=new Set(shot.contextMap?.references.map(region=>region.place));
      for(const site of sites){
        assert(action.type==="territory-context" ? regionIds.has(site) : shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="emotion-exp-zhou-yafu", prior="emotion-horizon-chao-cuo";
  const frames=storyBranch(library,spine,id).frames;
  const [frontier,camps,detour,siege,court,charge,prison,memory]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(prior).story_id,id);
  const previous=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,previous.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail.track===head.track && tail.start+tail.length===head.start);
  assert(frontier.actions.some(action=>action.places?.includes("shangjun")&&action.places?.includes("yunzhong")));
  assert.deepEqual(paths(camps),[["bashang","jimen"],["jimen","xiliu"]]);
  const passage=camps.actions.find(action=>action.type==="local-passage");
  assert.deepEqual([passage.place,passage.labels,passage.symbol],["xiliu",["营门","营内"],"cart"]);
  assert(camps.spoken.some(line=>line.kind==="quote"&&line.text===library.byStory.get(id).story.quote.text));
  assert.deepEqual(paths(detour),[["bashang","xiaomian","luoyang"],["bashang","lantian","wuguan","luoyang"]]);
  assert(siege.actions.some(action=>action.type==="break"&&action.paths[0].includes("sikou")));
  assert.deepEqual(paths(court),[["suiyang","changan"]]);
  assert.deepEqual(charge.actions.filter(action=>action.type==="person-chain").map(action=>action.active),[0,1,2]);
  assert(paths(prison).length===0&&prison.spoken.some(({text})=>text.includes("妻子把他拦住了")));
  assert.equal(memory.map,"today");
  for(const {shot,order} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    const sites=action=>[...(action.paths??[]).flat(),...(action.places??[]),...(action.rings??[]),action.place].filter(Boolean);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      for(const site of sites(action)) assert(shot.scene.places[site],site);
    }
  }
}

{
  const id="civilian-han-ganfu", prior="emotion-exp-zhou-yafu";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,detained,westbound,journey,returning,report,memory]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(prior).story_id,id);
  const previous=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,previous.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert.equal(opening.map,"hexi-before");
  assert.deepEqual(paths(detained),[["changan","longxi"]]);
  assert(westbound.actions.filter(action=>action.paths).every(action=>action.type==="bearing"));
  assert(westbound.actions.some(action=>action.type==="person-chain"&&action.rows[1].name==="甘父"));
  assert.deepEqual(paths(journey),[["dayuan","kangju"],["kangju","yuezhi"],["yuezhi","daxia"]]);
  assert(journey.spoken.some(({text})=>text.includes("王的儿子")&&text.includes("王的夫人")));
  assert(returning.actions.filter(action=>action.paths).every(action=>action.type==="bearing"));
  assert(returning.actions.some(action=>action.type==="person-chain"&&action.active===2));
  assert(report.actions.some(action=>action.type==="person-chain"&&action.rows[0].event==="百余名随行人"));
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,"emotion-ed-ji-an");
  for(const {shot,order} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    const regions=new Set(shot.contextMap?.references.map(region=>region.place));
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      const sites=[...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean);
      for(const site of sites){
        assert(action.type==="territory-context" ? regions.has(site) : shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="emotion-ed-ji-an", prior="civilian-han-ganfu", next="guard-ancient-wei-qing";
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const priorFrames=storyBranch(library,spine,prior).frames;
  const frames=storyBranch(library,spine,id).frames;
  const [opening,dispute,relief,trial,posts,memory]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(prior,priorFrames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert.deepEqual(paths(opening),[["changan","henei"]]);
  assert(dispute.scene.places.henei.coords[1]>dispute.scene.places.huang.coords[1]);
  assert(dispute.scene.places.huang.coords[1]>dispute.scene.places.henan.coords[1]);
  assert.deepEqual(dispute.actions.filter(action=>action.type==="territory-context").map(action=>action.highlight),
    [["henei"],["henan"],["henei"],["henei","henan"]]);
  assert(!relief.actions.some(action=>action.type==="route"));
  const decisions=relief.actions.filter(action=>action.type==="person-chain");
  assert.deepEqual(decisions.map(action=>action.active),[0,1,2]);
  assert.deepEqual(decisions[0].rows.map(row=>row.symbol),["staff","grain","bowl"]);
  assert(trial.spoken.some(line=>line.kind==="quote" && line.text===library.byStory.get(id).story.quote.text));
  assert.deepEqual(paths(trial),[["huang","changan"]]);
  assert.deepEqual(paths(posts),[["xingyang","donghai"],["donghai","huaiyang"]]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      for(const site of [...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean)){
        assert(shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="guard-ancient-wei-qing", prior="emotion-ed-ji-an", next="guard-ancient-huo-qu-bing";
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const frames=storyBranch(library,spine,id).frames;
  const [opening,campaign,annexation,settlement,border,memory]=frames.map(({shot})=>shot);
  const last=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,last.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert(opening.actions.some(action=>action.type==="river-feature"&&action.river==="Huang"));
  assert.deepEqual(paths(campaign),[["yunzhong","gaoque"],["gaoque","hetao"]]);
  const change=annexation.actions.find(action=>action.type==="territory-context");
  assert(annexation.initialTerritories.includes("hetao")&&!change.places.includes("hetao"));
  assert.deepEqual(change.highlight,["after","shuofang","wuyuan"]);
  assert(annexation.actions.some(action=>action.type==="stronghold"&&action.place==="shuofang"));
  assert.deepEqual(paths(settlement),[["interior","shuofang"],["supplies","shuofang"]]);
  assert.deepEqual(settlement.actions.filter(action=>action.type==="route").map(action=>action.traveler),["family","supply"]);
  assert(border.actions.filter(action=>action.paths).every(action=>action.type==="bearing"));
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      const areaNames=shot.contextMap?.references.map(region=>region.place);
      for(const site of [...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean)){
        assert(action.type==="territory-context" ? areaNames.includes(site) : shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="guard-ancient-huo-qu-bing", prior="guard-ancient-wei-qing", next="emotion-hero-li-guang";
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const frames=storyBranch(library,spine,id).frames;
  const [opening,spring,summer,autumn,settlement,commandery,memory]=frames.map(({shot})=>shot);
  const last=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,last.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert.equal(opening.map,"hexi-before");
  const openingLeaders=opening.actions.filter(action=>action.type==="light").flatMap(action=>action.places);
  assert(openingLeaders.includes("xiutu")&&openingLeaders.includes("hunye"));
  assert(opening.scene.places.xiutu.coords[0]>opening.scene.places.hunye.coords[0]);
  assert(opening.spoken.some(({text})=>text.includes("武威")&&text.includes("休屠王")&&text.includes("张掖")&&text.includes("浑邪王")));
  assert.deepEqual(paths(spring),[["longxi","yanzhi"]]);
  assert(summer.actions.some(action=>action.type==="light"&&action.places.includes("qilian")));
  assert(summer.actions.some(action=>action.type==="light"&&action.places.includes("tianshan")));
  assert(summer.actions.filter(action=>action.paths).every(action=>action.type==="bearing"));
  assert(autumn.actions.some(action=>action.type==="focus"&&action.cue.includes("李息")));
  assert(autumn.actions.some(action=>action.place==="xiutu"&&action.cue.includes("浑邪王杀了休屠王")));
  assert(autumn.actions.some(action=>action.place==="changan"&&action.cue.includes("封他为侯")));
  assert(autumn.spoken.some(({text})=>text.includes("四万余人")&&text.includes("号称十万")));
  assert(autumn.actions.some(action=>action.traveler==="letter"&&action.paths[0].join()==="river,changan"));
  assert(frames.every(({shot})=>!shot.contextMap?.references.some(region=>region.approximate)));
  assert.equal(settlement.map,"hexi-before");
  assert.equal(settlement.next_map,"hexi");
  assert(settlement.afterCaption.includes("前50年"));
  assert.deepEqual(paths(settlement),[["westHexi","frontierColonies"],["eastland","hetao"]]);
  assert.deepEqual(settlement.actions.filter(action=>action.type==="route").map(action=>action.traveler),["family","resident"]);
  assert.equal(commandery.map,"hexi");
  assert.deepEqual(commandery.actions.filter(action=>action.type==="light").map(action=>action.places[0]),
    ["wuwei","zhangye","jiuquan","dunhuang","xuanquan"]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      for(const site of [...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean)){
        assert(shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="emotion-hero-li-guang", prior="guard-ancient-huo-qu-bing";
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,suWuLiLingId);
  const frames=storyBranch(library,spine,id).frames;
  const [opening,request,detour,missed,report,people,memory]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(prior,storyBranch(library,spine,prior).frames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert.equal(opening.map,"nanyue-before");
  assert(opening.caption.includes("约前112年"));
  assert.deepEqual(paths(opening),[["dingxiang","northWei"],["dai","northHuo"]]);
  assert.deepEqual(paths(request),[["dingxiang","outside"]]);
  assert.deepEqual(paths(detour),[["outside","northWei"],["outside","east"]]);
  assert.deepEqual(paths(missed),[["outside","east"],["northWei","northWest"],["northWei","south"]]);
  assert(frames.every(({shot})=>shot.actions.filter(action=>action.paths).every(action=>action.type==="bearing"&&action.approximate)));
  assert(missed.caption.includes("迷路处与相遇处未详"));
  assert(report.actions.some(action=>action.guidance?.includes("同行军士")));
  assert(people.actions.some(action=>action.guidance?.includes("伤亡与归乡去向未单列")));
  assert.equal(memory.relatedStories[0].id,suWuLiLingId);
  for(const {order,shot} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      for(const site of [...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean)){
        assert(shot.scene.places[site],site);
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

{
  const id="sima-qian-shiji", next="emotion-sent-juyan-clerks";
  assert.equal(library.nextStory.get(suWuLiLingId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const frames=storyBranch(library,spine,id).frames;
  const [opening,travels,father,sentence,writing,legacy,border]=frames.map(({shot})=>shot);
  const tail=episodeAudio.shots.get(voiceKey(suWuLiLingId,suWuBranch.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert.equal(opening.map,"nanyue-commanderies");
  assert.deepEqual(paths(opening),[["juyan","changan"]]);
  assert.deepEqual(paths(travels),[["longmen","jianghuai"],["jianghuai","kuaiji"]]);
  assert(frames.every(({shot})=>shot.actions.filter(action=>action.paths).every(action=>action.type==="bearing"&&action.approximate)));
  assert(father.actions.some(action=>action.place==="heluo"&&action.title.includes("司马谈")));
  assert(sentence.caption.includes("狱址未详"));
  assert.deepEqual(writing.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[library.byStory.get(id).story.quote.text]);
  assert.deepEqual([writing.next_map,writing.nextSegment],["qin",2]);
  assert.equal(legacy.next_map,"today");
  assert.equal(border.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      for(const site of [...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean)){
        assert(shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="emotion-sent-juyan-clerks", prior="sima-qian-shiji", next="emotion-hero-chen-tang";
  const stop=stops.find(item=>item.story_id===id);
  const frames=storyBranch(library,spine,id).frames;
  const [opening,ration,people,post,shoes,letter,legacy]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const priorFrames=storyBranch(library,spine,prior).frames;
  const tail=episodeAudio.shots.get(voiceKey(prior,priorFrames.at(-1).order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert.deepEqual([stop.event_place.name,stop.event_place.coords,stop.year,stop.approximate],
    ["悬泉置",post.scene.places.xuanquan.coords,-61,false]);
  assert.notDeepEqual(opening.scene.places.fort.coords,opening.scene.places.xuanquan.coords);
  const tally=ration.actions.find(action=>action.type==="tally");
  assert.deepEqual([tally.place,tally.count,tally.total],["fort",22,22]);
  assert(people.actions.some(action=>action.type==="focus"&&action.title.startsWith("尚武")));
  assert(people.actions.some(action=>action.place==="huaiyang"&&action.title.includes("籍贯")));
  assert.deepEqual(paths(people),[]);
  assert(post.spoken.some(line=>line.text.includes("长罗侯常惠的部属")));
  assert.deepEqual(shoes.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[library.byStory.get(id).story.quote.text]);
  assert.deepEqual([...paths(shoes),...paths(letter)],[]);
  assert(letter.actions.some(action=>action.type==="person-chain"&&action.active===2));
  assert.deepEqual([legacy.map,legacy.next_map,legacy.relatedStories[0].id],["today","hexi",next]);
  for(const {order,shot} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    const phrases=[shot.cutCue,...shot.actions.flatMap(({cue,until})=>[cue,until])].filter(Boolean);
    for(const phrase of phrases)assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
    for(const action of shot.actions){
      for(const site of [...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean)){
        assert(shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="emotion-hero-chen-tang", prior="emotion-sent-juyan-clerks", next="emotion-fl-wang-zhaojun";
  const frames=storyBranch(library,spine,id).frames;
  const [,orders,march,rescued,siege,report,exile,memory]=frames.map(({shot})=>shot);
  const tailFrame=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,tailFrame.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  const stop=stops.find(item=>item.story_id===id);
  assert.deepEqual([stop.year,stop.event_place.name,stop.event_place.precision,stop.event_place.coords],
    [-36,"康居","region",siege.scene.places.talas.coords]);
  assert(orders.actions.some(action=>action.cue==="假传皇帝命令"));
  assert.deepEqual(paths(march),[["wensu","lake","east"],["congl","dayuan"]]);
  assert(march.actions.filter(action=>action.paths).every(action=>action.approximate));
  assert(rescued.actions.some(action=>action.title?.includes("470 人")));
  assert(rescued.actions.some(action=>action.title?.startsWith("开牟")));
  const city=siege.actions.find(action=>action.type==="stronghold");
  assert.equal(city.layout,"double-wall");
  assert.deepEqual(Object.keys(city.states),["siege","outerLost","breach"]);
  assert(siege.actions.some(action=>action.title?.startsWith("杜勋")));
  assert.match(siege.orientation.when,/前36年/u);
  assert.match(report.orientation.when,/前35年/u);
  assert.deepEqual(report.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[library.byStory.get(id).story.quote.text]);
  assert.deepEqual(paths(exile),[["changan","dunhuang"],["dunhuang","anding"],["anding","changan"]]);
  assert.equal(memory.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    const beats=shot.actions.flatMap(action=>[action,...Object.values(action.states ?? {})]);
    for(const action of beats){
      for(const phrase of [action.cue,action.until].filter(Boolean))
        assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      for(const site of [...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean)){
        assert(shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="emotion-fl-wang-zhaojun", prior="emotion-hero-chen-tang", next="emotion-early-li-shan-care";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,palace,departure,petition,children,versions,heritage,handoff]=frames.map(({shot})=>shot);
  const tailFrame=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,tailFrame.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert(opening.actions.some(action=>action.places?.includes("wuyuan")&&action.places?.includes("yunzhong")));
  assert(palace.actions.some(action=>action.rows?.map(row=>row.name).join("/") === "汉书/后汉书"));
  assert.deepEqual(paths(departure),[["changan","north"]]);
  assert(departure.actions.some(action=>action.places?.includes("shanggu")));
  assert(departure.actions.some(action=>action.places?.includes("dunhuang")));
  assert(departure.actions.some(action=>action.title?.startsWith("侯应")));
  assert.deepEqual(petition.actions.filter(action=>action.paths).map(action=>[action.paths,action.traveler]),
    [[[["north","changan"]],"letter"]]);
  assert(children.actions.some(action=>action.rows?.some(row=>row.event.includes("须卜居次"))));
  assert.deepEqual(paths(children),[["north","changan"]]);
  assert(versions.actions.some(action=>action.rows?.map(row=>row.name).join("/") === "史书/笔记/杂剧"));
  assert.deepEqual(paths(versions),[]);
  assert.equal(heritage.map,"today");
  assert.deepEqual(heritage.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[library.byStory.get(id).story.quote.text]);
  assert(heritage.actions.some(action=>action.place==="grave"&&action.detail?.includes("有待确认")));
  assert.deepEqual([handoff.map,handoff.next_map,handoff.relatedStories[0].id],["xin-breakup","eastern-han-founded",next]);
  for(const {order,shot} of frames){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    const beats=shot.actions.flatMap(action=>[action,...Object.values(action.states ?? {})]);
    for(const phrase of [shot.cutCue,...beats.flatMap(({cue,until})=>[cue,until])].filter(Boolean)){
      assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
    }
    for(const action of beats){
      for(const site of [...(action.paths??[]).flat(),...(action.places??[]),action.place].filter(Boolean)){
        assert(shot.scene.places[site],site);
      }
    }
  }
}

{
  const id="emotion-early-li-shan-care", prior="emotion-fl-wang-zhaojun", next="emotion-exp-ma-yuan";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,departure,care,home,letter,grave,handoff]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const preceding=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,preceding.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert(opening.orientation.when.includes("事发年份未详"));
  assert.deepEqual(opening.lensPlaces,["luoyang","yuyang"]);
  assert.deepEqual(paths(departure),[["yuyang","xiaqiu"]]);
  assert(departure.actions.some(action=>action.approximate&&action.traveler==="carry-child"));
  assert(care.actions.some(action=>action.rows?.map(row=>row.name).join("/") === "李续/李善"));
  assert(home.orientation.when.includes("十岁"));
  assert.deepEqual(paths(home),[["xiaqiu","yuyang"]]);
  assert(home.actions.some(action=>action.approximate&&action.traveler==="guardian-child"));
  assert.deepEqual(paths(letter),[["xiaqiu","luoyang"]]);
  assert(letter.actions.some(action=>action.approximate&&action.traveler==="letter"));
  assert.deepEqual(paths(grave),[["luoyang","yuyang"]]);
  assert(grave.actions.some(action=>action.place==="rinan"&&action.title?.includes("日南")));
  assert(handoff.actions.some(action=>action.place==="hejian"&&action.title?.includes("河间相")));
  assert(handoff.actions.some(action=>action.type==="person-chain-clear"));
  assert.deepEqual(paths(handoff),[]);
  assert.equal(handoff.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    assert(shot.sources.every(source=>Array.isArray(source)&&source.length===2&&source[0]&&/^https?:\/\//.test(source[1])));
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,places,place} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
    }
  }
}

{
  const id="emotion-exp-ma-yuan", prior="emotion-early-li-shan-care", next="emotion-early-meng-guang-home";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,departure,choice,siege,negotiation,charges,resolution]=frames.map(({shot})=>shot);
  const preceding=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,preceding.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert.deepEqual(preceding.shot.scene.places.hutou.coords,opening.scene.places.hutou.coords);
  assert.deepEqual(opening.scene.places.hutou.coords,library.byStory.get(id).story.event_place.coords);
  assert.equal(opening.map,"eastern-han-founded");
  assert(opening.actions.some(action=>action.title?.includes("相单程")));
  assert.deepEqual(departure.spoken.filter(({kind})=>kind==="quote").map(({text})=>text),[library.byStory.get(id).story.quote.text]);
  assert.deepEqual(paths(choice),[["liEast","chong"],["yuanEast","hutou"]]);
  assert(choice.actions.filter(action=>action.paths).every(action=>action.approximate&&!action.traveler));
  assert(choice.actions.some(action=>action.place==="tianmen"&&action.title?.includes("另一说")));
  assert.deepEqual(paths(siege),[["yuanDownstream","hutou"]]);
  assert(siege.actions.some(action=>action.water&&action.traveler==="transport"&&action.approximate));
  assert(siege.actions.some(action=>action.title?.includes("船到此受阻")));
  assert(negotiation.actions.some(action=>action.title?.includes("宋均")));
  assert(negotiation.actions.some(action=>action.label?.includes("吕种")));
  assert.deepEqual(paths(charges),[["hutou","luoyang"]]);
  assert(charges.actions.some(action=>action.traveler==="letter"));
  assert(charges.actions.some(action=>action.title?.includes("暂葬")&&action.detail.includes("没有精确坐标")));
  assert(resolution.spoken.some(({text})=>text.includes("二十九年")));
  assert.equal(resolution.relatedStories[0].id,next);
  assert.deepEqual(paths(resolution),[]);
  for(const {order,shot} of frames){
    assert(shot.sources.every(source=>Array.isArray(source)&&source.length===2&&source[0]&&/^https?:\/\//.test(source[1])));
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,places,place} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
    }
  }
}

{
  const id="emotion-early-meng-guang-home", prior="emotion-exp-ma-yuan", next=gengGongId;
  const frames=storyBranch(library,spine,id).frames;
  const [opening,farm,song,migration,daily,home,legacy,handoff]=frames.map(({shot})=>shot);
  const previous=storyBranch(library,spine,prior).frames.at(-1);
  const following=storyBranch(library,spine,next).frames[0];
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(previous.shot.scene.places.guanzhong.coords,opening.scene.places.pingling.coords);
  for(const [left,leftId,right,rightId] of [[previous,prior,frames[0],id],[frames.at(-1),id,following,next]]){
    const tail=episodeAudio.shots.get(voiceKey(leftId,left.order));
    const head=episodeAudio.shots.get(voiceKey(rightId,right.order));
    assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  }
  assert(opening.orientation.when.includes("年份未详"));
  assert.deepEqual(paths(farm),[["pingling","baling"]]);
  assert.deepEqual(paths(song),[["baling","luoyang"],["luoyang","qilu"]]);
  assert.deepEqual(paths(migration),[["qilu","wuzhong"]]);
  assert.deepEqual(daily.actions.filter(action=>action.type==="household-work").map(({step,place,until})=>[step,place,until]),
    [["pounding","wuzhong","做完活回来"],["serving","wuzhong","皋伯通看到"]]);
  assert(daily.actions.some(action=>action.rows?.some(row=>row.name==="皋伯通")));
  assert.deepEqual(paths(home),[["wuzhong","pingling"]]);
  assert(home.actions.some(action=>action.traveler==="guardian-child"));
  assert.equal(legacy.map,"today");
  assert(legacy.actions.some(action=>action.place==="hongshan"&&action.detail?.includes("今日寻迹")));
  assert.equal(handoff.relatedStories[0].id,next);
  assert.deepEqual(paths(handoff),[]);
  for(const {order,shot} of frames){
    assert(shot.sources.every(source=>Array.isArray(source)&&source.length===2&&source[0]&&/^https?:\/\//.test(source[1])));
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,places,place,approximate} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      if(routes)assert(approximate);
      for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
    }
  }
}

{
  const id=fanQiangId, prior=gengGongId, next="garrison-ban-chao-return";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,merge,snow,gate,home,after,handoff]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const preceding=storyBranch(library,spine,prior).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(prior,preceding.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  for(const name of ["shule","dunhuang","liuzhong","yumen"]){
    assert.deepEqual(opening.scene.places[name].coords,preceding.shot.scene.places[name].coords);
  }
  assert.deepEqual(paths(opening),[["shule","dunhuang"]]);
  assert(opening.actions.some(action=>action.traveler==="garment"));
  assert.deepEqual(paths(merge),[["zhangye","jiuquan","dunhuang","liuzhong"],["shanshan","liuzhong"]]);
  assert.equal(new Set(merge.actions.filter(action=>action.paths).map(action=>action.tone)).size,2);
  assert.deepEqual(paths(snow),[["liuzhong","range","shule"]]);
  assert(snow.actions.some(action=>action.traveler==="garrison"&&action.approximate));
  assert.deepEqual(gate.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[library.byStory.get(id).story.quote.text]);
  assert(gate.actions.some(action=>action.type==="stronghold-state"&&action.state==="relief"));
  assert.deepEqual(home.actions.filter(action=>action.type==="tally").map(({place,count})=>[place,count]),[["shule",26],["yumen",13]]);
  assert.deepEqual(paths(home),[["shule","yumen"]]);
  assert(after.actions.some(action=>action.title?.includes("郑众")));
  assert(after.actions.some(action=>action.place==="gong"&&action.title?.includes("县丞")));
  assert.equal(handoff.relatedStories[0].id,next);
  assert.deepEqual(paths(handoff),[]);
  for(const {order,shot} of frames){
    assert(shot.sources.every(source=>Array.isArray(source)&&source.length===2&&source[0]&&/^https?:\/\//.test(source[1])));
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,places,place,approximate} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      if(routes)assert(approximate);
      for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
    }
  }
}

{
  const id=banChaoId, next="emotion-early-bao-chu-family";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,stay,petition,family,handover,home,withdrawal,handoff]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(fanQiangId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const preceding=storyBranch(library,spine,fanQiangId).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(fanQiangId,preceding.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
  assert.deepEqual(petition.scene.places.qiuci.coords,preceding.shot.scene.places.qiuci.coords);
  assert.deepEqual(opening.scene.places.yumen.coords,preceding.shot.scene.places.yumen.coords);
  assert.notDeepEqual(opening.scene.places.shule.coords,opening.scene.places.qitai.coords);
  assert.deepEqual(paths(opening),[["shanshan","yutian","shule"]]);
  assert.deepEqual(paths(stay),[["shule","yutian"],["yutian","shule"]]);
  assert(stay.actions.some(action=>action.place==="shule"&&action.title?.includes("黎弇")));
  assert(stay.actions.some(action=>action.place==="yutian"&&action.title?.includes("于阗王侯")));
  assert.deepEqual(paths(petition),[["qiuci","luoyang"]]);
  assert.equal(petition.actions.find(action=>action.paths).traveler,"letter");
  assert.deepEqual(petition.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[library.byStory.get(id).story.quote.text]);
  assert.deepEqual(paths(family),[["qiuci","yumen"]]);
  assert.equal(family.actions.find(action=>action.paths).traveler,"person");
  assert(family.actions.some(action=>action.place==="luoyang"&&action.title?.includes("班昭上书")));
  assert.deepEqual(handover.actions.filter(action=>action.type==="person-chain").map(action=>action.rows[action.active].name),
    ["班超","任尚","吏士"]);
  assert.deepEqual(paths(home),[["qiuci","luoyang"]]);
  assert.equal(home.actions.find(action=>action.paths).traveler,"resident");
  assert.deepEqual(paths(withdrawal),[["dunhuang","liuzhong"],["liuzhong","dunhuang"]]);
  assert.equal(handoff.next_map,"han-breakup");
  assert(handoff.spoken.some(line=>line.text.includes(handoff.cutCue)));
  assert.equal(handoff.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    assert(shot.sources.every(source=>Array.isArray(source)&&source.length===2&&source[0]&&/^https?:\/\//.test(source[1])));
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,place,approximate} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      if(routes)assert(approximate);
      for(const site of [...(routes??[]).flat(),place].filter(Boolean))assert(shot.scene.places[site],site);
    }
  }
}


{
  const watched=[
    [baoChuId,banChaoId,guoZhouId],
    [guoZhouId,baoChuId,caiYanId],
    [caiYanId,guoZhouId,"guard-early-jiangling"],
  ];
  for(const [id,prior,next] of watched){
    const branch=storyBranch(library,spine,id).frames;
    const preceding=storyBranch(library,spine,prior).frames.at(-1);
    assert.equal(library.nextStory.get(prior).story_id,id);
    assert.equal(library.nextStory.get(id).story_id,next);
    const tail=episodeAudio.shots.get(voiceKey(prior,preceding.order));
    const head=episodeAudio.shots.get(voiceKey(id,0));
    assert(tail && head && tail.track===head.track && tail.start+tail.length===head.start);
    assert.equal(branch.at(-1).shot.relatedStories[0].id,next);
    assert.deepEqual(paths(branch.at(-1).shot),[]);
    const entry=branch[0].shot;
    const shared={[baoChuId]:"xinfeng",[guoZhouId]:"xuchang",[caiYanId]:"chenliu"}[id];
    assert.deepEqual(entry.scene.places[shared].coords,preceding.shot.scene.places[shared].coords);
    for(const {order,shot} of branch){
      const recorded=episodeAudio.shots.get(voiceKey(id,order));
      assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
      for(const {cue,until,paths:routes,places,place,approximate} of shot.actions){
        for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
        if(routes)assert(approximate);
        for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
      }
    }
  }
  const staged=shot=>shot.actions.filter(action=>action.type==="person-chain").map(action=>action.rows[action.active].name);
  const [baz,food,rescue,asylum,home]=storyBranch(library,spine,baoChuId).frames.map(({shot})=>shot);
  assert.deepEqual(paths(baz),[["luoyang","changan"]]);
  assert(baz.actions.some(action=>action.places?.includes("fengyi")));
  assert(baz.actions.some(action=>action.places?.includes("fufeng")));
  const foodPassage=food.actions.find(action=>action.type==="local-passage");
  assert.deepEqual(foodPassage.labels,["采蓬实","回家做饭"]);
  assert.deepEqual(foodPassage.icons,["stalk","house"]);
  assert.equal(foodPassage.symbol,"grain");
  assert.deepEqual(paths(food),[]);
  assert.deepEqual(paths(rescue),[]);
  assert.deepEqual(staged(rescue),["鲍出","母亲","邻家老人"]);
  assert.deepEqual(paths(asylum),[["xinfeng","nanyang"]]);
  assert.deepEqual(paths(home),[["nanyang","xinfeng"]]);
  assert.equal(home.actions.find(action=>action.paths).traveler,"carry-elder");

  const [opening,expedition,chibi,jiangling,plan,baqiu,transfer]=storyBranch(library,spine,guoZhouId).frames.map(({shot})=>shot);
  assert(opening.contextMap.labelsOnly);
  assert.deepEqual(paths(expedition),[["yi","yanshan","liucheng"],["liucheng","yi"]]);
  assert(expedition.caption.includes("病逝确址未详"));
  assert.deepEqual(expedition.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[catalog[guoZhouId].quote.text]);
  assert.equal(chibi.map,"red-cliffs-geography");
  assert.deepEqual(paths(jiangling),[["chibi","jiangling"]]);
  assert(jiangling.actions.some(action=>action.title?.includes("江陵易手")));
  assert.deepEqual(paths(plan),[["jiangling","jing"],["jiangling","chengdu"]]);
  const planRoute=plan.actions.find(action=>action.tone==="planned");
  assert.deepEqual(planRoute.paths,[["jiangling","chengdu"]]);
  assert.equal(planRoute.tone,"planned");
  assert.equal(planRoute.traveler,null);
  assert.deepEqual(paths(baqiu),[["jing","baqiu"],["baqiu","wuhu"]]);
  assert(baqiu.caption.includes("裴注"));
  assert.deepEqual(staged(transfer),["周瑜","鲁肃","程普"]);
  assert.deepEqual(paths(transfer),[["jiangling","lukou"]]);
}


{
  const id=caiYanId;
  const [entry,frontier,ransom,farewell,hearing,writing,memory,handoff]=storyBranch(library,spine,id).frames.map(({shot})=>shot);
  assert.deepEqual(paths(entry),[]);
  assert.deepEqual(paths(frontier),[["central","south"]]);
  assert(frontier.actions.some(action=>action.places?.includes("meiji")));
  assert(frontier.actions.some(action=>action.places?.includes("pingyang")));
  assert.deepEqual(paths(ransom),[["central","south"]]);
  assert.equal(ransom.actions.find(action=>action.paths).traveler,"jade-offering");
  assert(ransom.actions.some(action=>action.type==="note"&&action.text.includes("归年未定")));
  assert.deepEqual(farewell.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[catalog[id].quote.text]);
  assert.deepEqual(farewell.actions.filter(action=>action.type==="note").map(action=>action.text.split(" · ")[0]),["诗篇","史传"]);
  assert.deepEqual(paths(farewell),[["south","central"]]);
  assert.deepEqual(paths(hearing),[]);
  assert.deepEqual(hearing.actions.filter(action=>action.type==="person-chain").map(action=>action.rows[action.active].name),
    ["董祀","蔡琰","曹操"]);
  assert.equal(hearing.actions.find(action=>action.type==="local-passage").symbol,"letter");
  assert.deepEqual(writing.actions.filter(action=>action.type==="person-chain").map(action=>action.rows[action.active].event),
    ["父亲给过她四千来卷","还能背诵四百余篇","请纸笔，写成后送出"]);
  assert.equal(writing.actions.find(action=>action.type==="local-passage").symbol,"pen");
  assert.equal(memory.next_map,"today");
  assert.equal(handoff.next_map,"jingzhou-hanzhong");
  assert.equal(handoff.nextSegment,2);
  for(const shot of [memory,handoff])assert(shot.spoken.some(line=>line.text.includes(shot.cutCue)));
}


{
  const id=jianglingId, next="emotion-v4-cao-zhi";
  const branch=storyBranch(library,spine,id).frames;
  const [entry,front,change,households,messages,retreat,memory,handoff]=branch.map(({shot})=>shot);
  assert.equal(library.nextStory.get(caiYanId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const preceding=storyBranch(library,spine,caiYanId).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(caiYanId,preceding.order));
  const head=episodeAudio.shots.get(voiceKey(id,0));
  assert(tail&&head&&tail.track!==head.track&&head.start===0);
  assert.deepEqual(entry.scene.places.jiangling.coords,preceding.shot.scene.places.jiangling.coords);
  assert.equal(entry.map,preceding.shot.next_map);
  assert.equal(entry.segment,1);
  assert.deepEqual(entry.factions.map(({id})=>id),["cao","liu","sun"]);
  assert(front.scene.places.fancheng.coords[1]>front.scene.places.xiangyang.coords[1]);
  assert.deepEqual(paths(front),[["jiangling","fancheng"],["caoRelief","fancheng"],["fancheng","jiangling"],["caoRelief","fancheng"]]);
  assert.deepEqual(change.actions.filter(action=>action.type==="city-control").map(({place,owner})=>[place,owner]),
    [["gongan","liu"],["jiangling","liu"],["gongan","sun"],["jiangling","sun"]]);
  assert.equal(change.nextSegment,2);
  assert.equal(change.actions.find(action=>action.place==="jiangling"&&action.owner==="sun").cue,change.cutCue);
  assert.deepEqual(paths(change),[["xunyang","gongan"]]);
  const stages=shot=>shot.actions.filter(action=>action.type==="person-chain").map(action=>action.rows[action.active].name);
  assert.deepEqual(stages(households),["老人","病人","缺衣粮"]);
  assert.deepEqual(paths(messages),[["retreat","jiangling"],["jiangling","retreat"]]);
  assert.deepEqual(messages.actions.filter(action=>action.paths).map(action=>action.traveler),["person","letter"]);
  assert.equal(retreat.actions.find(action=>action.type==="local-passage").labels[1],"尚十余骑");
  assert.deepEqual(paths(retreat),[["fancheng","maicheng"],["maicheng","zhang"]]);
  assert.equal(memory.next_map,"today");
  assert.equal(handoff.next_map,"three-kingdoms");
  assert.equal(handoff.relatedStories[0].id,next);
  for(const {order,shot} of branch){
    const recorded=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recorded?.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,places,place,approximate} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      if(routes)assert(approximate);
      for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
    }
  }
}

{
  const branch=storyBranch(library,spine,caoZhiId).frames;
  const [entry,family,departure,poem,legacy,handoff]=branch.map(({shot})=>shot);
  const next="guard-ancient-wuzhangyuan";
  assert.equal(library.nextStory.get(jianglingId).story_id,caoZhiId);
  assert.equal(library.nextStory.get(caoZhiId).story_id,next);
  const preceding=storyBranch(library,spine,jianglingId).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(jianglingId,preceding.order));
  const head=episodeAudio.shots.get(voiceKey(caoZhiId,0));
  assert.equal(tail.track,head.track);
  assert.equal(tail.start+tail.length,head.start);
  assert.equal(preceding.shot.next_map,entry.map);
  assert.deepEqual(entry.factions.map(({id})=>id),["cao","shu","wu"]);
  assert(entry.caption.includes("250年例"));
  assert(family.spoken.some(({text})=>text.includes("毒枣")&&text.includes("死因仍缺少确证")));
  assert.deepEqual(paths(departure),[["luoyang","east"]]);
  assert(departure.actions.some(({type})=>type==="split-lodging"));
  assert(departure.caption.includes("分宿地点未详"));
  assert.equal(poem.spoken.find(({kind})=>kind==="quote").text,catalog[caoZhiId].quote.text);
  assert(poem.actions.some(({type,voice})=>type==="float"&&voice));
  assert(legacy.actions.some(({place})=>place==="yushan") ||
    legacy.actions.some(({places})=>places?.includes("yushan")));
  assert.equal(handoff.relatedStories[0].id,next);
  for(const {order,shot} of branch){
    const recorded=episodeAudio.shots.get(voiceKey(caoZhiId,order));
    assert.deepEqual(recorded?.cues.map(({text,kind})=>({text,kind})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,places,place,approximate} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      if(routes)assert(approximate);
      for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
    }
  }
}

{
  const branch=storyBranch(library,spine,wuzhangId).frames;
  const [entry,banks,farms,orders,report,retreat,memory,handoff]=branch.map(({shot})=>shot);
  const next="emotion-sent-cao-mao";
  assert.equal(library.nextStory.get(caoZhiId).story_id,wuzhangId);
  assert.equal(library.nextStory.get(wuzhangId).story_id,next);
  const preceding=storyBranch(library,spine,caoZhiId).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(caoZhiId,preceding.order));
  const head=episodeAudio.shots.get(voiceKey(wuzhangId,0));
  assert.equal(tail.track,head.track);
  assert.equal(tail.start+tail.length,head.start);
  assert.deepEqual(entry.factions.map(({id})=>id),["cao","shu","wu"]);
  assert.deepEqual(paths(entry),[["hanzhong","bao","xie","wuzhang"]]);
  const {weiRiver,wuzhang,weiLine}=entry.scene.places;
  const geography={window:{}};
  runInNewContext(load("../geography/basemap.js"),geography);
  const mainRiver=geography.window.GEO_BASE.rivers.find(({name})=>name==="Wei").path;
  for (const {coords:[lon,lat]} of [wuzhang,weiLine,entry.scene.places.farms]){
    const i=mainRiver.findIndex(([next],j)=>j>0&&mainRiver[j-1][0]<=lon&&next>=lon);
    assert(i>0);
    const [[left,south],[right,north]]=mainRiver.slice(i-1,i+1);
    assert(lat<south+(north-south)*(lon-left)/(right-left),"营地或屯田示意点误放到了渭水北侧");
  }
  assert(weiRiver.coords[1]>wuzhang.coords[1]);
  assert.deepEqual(stops.find(({story_id})=>story_id===wuzhangId).event_place.coords,wuzhang.coords);
  assert.deepEqual(preceding.shot.scene.places.wuzhang.coords,wuzhang.coords);
  assert(banks.actions.some(({type,river})=>type==="river-feature"&&river==="Wei"));
  assert.deepEqual(farms.actions.filter(({type})=>type==="river-farms").map(({state})=>state),
    ["garrison","tillage","residents","discipline"]);
  assert(orders.actions.some(({title})=>title?.includes("小说场面")));
  assert.deepEqual(paths(report),[["wuzhang","xie"],["farms","weiLine"],["weiLine","xie"],["wuzhang","xie","bao"]]);
  assert.deepEqual(paths(retreat),[["wuzhang","xie","bao","hanzhong"],["wuzhang","xie","bao","hanzhong"]]);
  assert.equal(memory.next_map,"today");
  assert.equal(handoff.relatedStories[0].id,next);
  for(const {order,shot} of branch){
    const recorded=episodeAudio.shots.get(voiceKey(wuzhangId,order));
    assert.deepEqual(recorded?.cues.map(({text,kind})=>({text,kind})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,places,place,approximate} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      if(routes)assert(approximate);
      for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
    }
  }
}

{
  const branch=storyBranch(library,spine,caoMaoId).frames;
  const [entry,meeting,decision,encounter,account,families,succession,handoff]=branch.map(({shot})=>shot);
  assert.equal(library.nextStory.get(wuzhangId).story_id,caoMaoId);
  assert.equal(library.nextStory.get(caoMaoId).story_id,jiKangId);
  const preceding=storyBranch(library,spine,wuzhangId).frames.at(-1);
  const tail=episodeAudio.shots.get(voiceKey(wuzhangId,preceding.order));
  const head=episodeAudio.shots.get(voiceKey(caoMaoId,0));
  assert.equal(tail.track,head.track);
  assert.equal(tail.start+tail.length,head.start);
  assert.deepEqual(entry.factions.map(({id})=>id),["cao","shu","wu"]);
  assert.deepEqual(entry.scene.places.luoyang.coords,preceding.shot.scene.places.luoyang.coords);
  assert.deepEqual(stops.find(({story_id})=>story_id===caoMaoId).event_place.coords,entry.scene.places.luoyang.coords);
  assert.equal(meeting.spoken.find(({kind})=>kind==="quote").text,catalog[caoMaoId].quote.text);
  for(const [shot,layout] of [[decision,"decision"],[encounter,"encounter"]]){
    const stages=shot.actions.filter(({type})=>type==="palace-sequence");
    assert.deepEqual(stages.map(({step})=>step),[0,1,2,3]);
    assert(stages.every(action=>action.layout===layout&&action.place==="luoyang"));
    assert.equal(paths(shot).length,0,"宫城内外只用示意图，不画成实测路线");
  }
  assert(account.spoken.some(({text})=>text.includes("司马昭的奏表")||text.includes("司马昭在奏表里")));
  assert(families.spoken.some(({text})=>text.includes("向雄在市中痛哭")));
  assert.deepEqual(paths(succession),[["ye","luoyang"]]);
  assert.equal(handoff.map,"today");
  assert.equal(handoff.next_map,"three-kingdoms");
  assert.equal(handoff.relatedStories[0].id,jiKangId);
  for(const {order,shot} of branch){
    const recorded=episodeAudio.shots.get(voiceKey(caoMaoId,order));
    assert.deepEqual(recorded?.cues.map(({text,kind})=>({text,kind})),shot.spoken,shot.heading);
    for(const {cue,until,paths:routes,places,place,approximate} of shot.actions){
      for(const phrase of [cue,until].filter(Boolean))assert(recorded.cues.some(line=>line.text.includes(phrase)),phrase);
      if(routes)assert(approximate);
      for(const site of [...(routes??[]).flat(),...(places??[]),place].filter(Boolean))assert(shot.scene.places[site],site);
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
  assert.equal(closing.listenNext,next);
  assert.deepEqual(closing.relatedStories.map(({id})=>id),[next,"emotion-v4-li-yu"]);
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
  const detail="emotion-sent-li-yu";
  const next="guard-medieval-yang-ye";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,fall,northward,life,writing,death,closing]=frames.map(({shot})=>shot);
  const priorEnd=storyBranch(library,spine,prior).frames.at(-1);
  const detailEnd=storyBranch(library,spine,detail).frames.at(-1);
  const handoffs=[
    [voiceKey(prior,priorEnd.order),voiceKey(detail,0)],
    [voiceKey(detail,detailEnd.order),voiceKey(id,0)],
  ];
  assert.equal(priorEnd.shot.listenNext,detail);
  assert.equal(library.nextStory.get(prior).story_id,detail);
  assert.equal(library.nextStory.get(detail).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for (const [before,after] of handoffs) {
    const tail=episodeAudio.shots.get(before), head=episodeAudio.shots.get(after);
    assert(tail.track===head.track && tail.start+tail.length===head.start,after);
  }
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


{
  const id="emotion-v4-liang-zhu";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,6);
  const [opening,retelling,gazetteer,local,stage,today]=frames.map(({shot})=>shot);
  assert(opening.orientation.when.startsWith("1169")&&opening.evidenceLabel.includes("文献年代"));
  assert.deepEqual(retelling.actions.filter(a=>a.owner==="retold").map(a=>a.place),["shangyu","kuaiji","mingzhou"]);
  assert(retelling.spoken.some(line=>line.text.includes("仍有争议")));
  assert(gazetteer.quote.text.startsWith(gazetteer.actions.find(a=>a.state==="quote").cue));
  assert(gazetteer.spoken.some(line=>line.text.includes("没有写两人化蝶")));
  assert(local.sources.some(([title])=>title.includes("咸淳毗陵志")));
  assert(local.actions.some(a=>a.place==="shanjuan"&&a.owner==="folklore"));
  assert.deepEqual(stage.actions.filter(a=>a.type==="liang-zhu-visual").map(a=>[a.place,a.state]),[
    ["shanghai","yueStage"],["shanghai","farewell"],["shanghai","balcony"],["shanghai","butterflies"],["sichuan","sichuanStage"],["sichuan","birds"],
  ]);
  assert.deepEqual(local.actions.filter(a=>a.type==="liang-zhu-visual").map(a=>a.state),["inscription","comparison"]);
  assert.equal(stage.map,"today");
  assert.deepEqual(today.scene.places.park.coords,[121.480,29.911]);
  assert.equal(today.relatedStories[0].id,"emotion-v4-lu-you-shen-garden");
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    assert(!shot.actions.some(a=>a.type==="route"||a.type==="bearing"));
    assert(shot.actions.filter(a=>a.type==="liang-zhu-visual").length>=2);
    assert(shot.actions.filter(a=>a.type==="liang-zhu-visual").every(a=>a.cue && a.place));
    for (const action of shot.actions) {
      if(action.place)assert(actionPlaceExists(shot,action,action.place));
      if(action.cue)assert(voice.cues.some(({text})=>text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,action.cue);
    }
  }
}

{
  const id="emotion-v4-lu-you-shen-garden";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,5);
  const [opening,accounts,returnVisit,poems,today]=frames.map(({shot})=>shot);
  assert.deepEqual(opening.scene.places.garden.coords,[120.593,29.993]);
  assert.equal(opening.map,"huai");
  assert(accounts.evidenceLabel.includes("有异说"));
  assert(accounts.sources.some(([title])=>title.includes("陈鹄、周密")));
  assert.deepEqual(returnVisit.actions.filter(a=>a.type==="shen-garden-visual").map(a=>a.state),[
    "return1192","changedGate","wallAgain","engraving",
  ]);
  assert(returnVisit.orientation.when.startsWith("1192"));
  assert(poems.orientation.when.startsWith("1199"));
  assert.equal(poems.spoken.find(line=>line.kind==="quote").text,poems.quote.text);
  assert.equal(today.relatedStories[0].id,"emotion-exp-lu-you");
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    const drawings=shot.actions.filter(a=>a.type==="shen-garden-visual");
    assert(drawings.length>=3);
    assert(!shot.actions.some(a=>a.type==="route" || a.type==="bearing"));
    for (const action of drawings) {
      assert(actionPlaceExists(shot,action,action.place),action.place);
      assert(voice.cues.some(({text})=>text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,action.cue);
    }
  }
}

{
  const id="emotion-exp-lu-you";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,6);
  const [opening,journey,relief,poem,printing,closing]=frames.map(({shot})=>shot);
  assert.equal(opening.map,"huai");
  assert.deepEqual(journey.actions.find(a=>a.type==="route").paths,[["kuizhou","nanzheng"]]);
  const strategy=journey.actions.find(a=>a.type==="bearing");
  assert.deepEqual(strategy.paths,[["longyou","changan"]]);
  assert(strategy.approximate && !strategy.traveler && strategy.direction.endsWith("建议"));
  assert.deepEqual(relief.actions.filter(a=>a.type==="shi-er-visual").map(a=>a.state),[
    "flood","granary","distribute","recall",
  ]);
  assert.equal(poem.actions.find(a=>a.state==="shiErGrief").text,poem.spoken.find(l=>l.kind==="quote").text);
  assert.equal(poem.spoken.filter(l=>l.kind==="quote").at(-1).text,poem.quote.text);
  assert(printing.actions.some(a=>a.state==="eightyFive" && a.place==="jiangzhou"));
  assert.equal(closing.relatedStories[0].id,"emotion-fl-yu-jie");
  assert(storyBranch(library,spine,"emotion-fl-yu-jie").frames.every(({order})=>
    episodeAudio.shots.has(voiceKey("emotion-fl-yu-jie",order))));
  for (const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    const visuals=shot.actions.filter(a=>a.type==="shi-er-visual");
    assert(visuals.length);
    for (const action of visuals) {
      assert(actionPlaceExists(shot,action,action.place),action.place);
      assert(voice.cues.some(({text})=>text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,action.cue);
    }
  }
  const consecutiveQuotes=episodeAudio.shots.get(voiceKey(id,3)).cues.filter(c=>c.kind==="quote");
  assert(consecutiveQuotes[1].start-consecutiveQuotes[0].end<=210);
}

{
  const id="emotion-fl-yu-jie";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,7);
  const [intro,invite,moveCity,network,daily,recall,ending]=frames.map(({shot})=>shot);
  assert.equal(intro.map,"mongol-rise");
  assert(intro.initialTerritories.includes("formerJin") && intro.caption.includes("示意"));
  for (const key of intro.initialTerritories) {
    const coords=intro.scene.places[key].coords;
    assert(Array.isArray(coords) && coords.length===2 && coords.every(Number.isFinite),key);
  }
  assert.equal(invite.spoken.find(l=>l.kind==="quote").text,invite.quote.text);
  assert.deepEqual(moveCity.actions.find(a=>a.type==="route").paths,[["oldTown","fort"]]);
  assert.equal(moveCity.actions.find(a=>a.type==="route").traveler,"refugees");
  assert.deepEqual(moveCity.scene.places.fort.coords,[106.310,29.990]);
  assert.deepEqual(network.actions.filter(a=>a.type==="city-control").map(a=>a.place),["kuzhu","dahuo","qingju","fort"]);
  assert.deepEqual(daily.actions.filter(a=>a.type==="yu-jie-visual").map(a=>a.state),[
    "field","storeGrain","market","yamen","unnamed",
  ]);
  assert(recall.spoken.some(l=>l.text.includes("确切死因没有定论")));
  assert.equal(ending.relatedStories[0].id,"emotion-exp-diaoyucheng");
  const next=storyBranch(library,spine,"emotion-exp-diaoyucheng").frames[0];
  assert(next.shot.spoken[0].text.startsWith("余玠篇里"));
  for(const {shot,order} of frames) {
    const voice=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(voice.cues.map(({kind,text})=>({kind,text})),shot.spoken);
    for(const action of shot.actions.filter(a=>a.type==="yu-jie-visual")) {
      assert(actionPlaceExists(shot,action,action.place),action.place);
      assert(voice.cues.some(c=>c.text.includes(action.cue)),action.cue);
      assert(cueStart(action,voice.cues,shot.cueWithinLine)<voice.length,action.cue);
    }
  }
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
  const id="guard-middle-yu-qian-beijing", frames=storyBranch(library,spine,id).frames;
  const [opening,tumu,decision,preparing,pass,city,withdrawal,ending]=frames.map(({shot})=>shot);
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  const illustrations=shot=>shot.actions.filter(action=>action.type==="beijing-defense-visual").map(action=>action.state);
  assert.equal(library.nextStory.get(fangXiaoruId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-treachery-duomen");
  assert.deepEqual(opening.initialTerritories,["ming1449","oirat1449","joseon"]);
  assert.deepEqual(routes(tumu).map(action=>action.paths[0]),[
    ["beijing","juyong","xuanfu","datong"],["datong","xuanfu","tumu"],["tumu","juyong","beijing"],
  ]);
  assert(routes(decision).some(action=>action.direction.includes("拟向南迁")));
  assert.deepEqual(routes(preparing).map(action=>[action.tone,action.paths[0]]),
    [["supply",["tongzhou","beijing"]],["civilian",["suburb","beijing"]]]);
  assert.deepEqual(routes(pass)[0].paths[0],["zijing","beijing"]);
  assert.deepEqual(illustrations(city),["nine","northGate","westGate","oldGate","roof","relief","unknown"]);
  assert.equal(city.scene.places.zhangyi.precision,"region");
  assert.deepEqual(routes(withdrawal)[0].paths[0],["beijing","liangxiang","zijing"]);
  assert(illustrations(withdrawal).includes("memorial"));
  assert.deepEqual(illustrations(ending),["twoCourts","redeemed","next"]);
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}
{
  const id="emotion-fl-wang-yangming", frames=storyBranch(library,spine,id).frames;
  const [opening,south,west,care,hut,inquiry,burial,ending]=frames.map(({shot})=>shot);
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  const visuals=shot=>shot.actions.filter(action=>action.type==="longchang-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-treachery-duomen").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-gui-youguang");
  assert(opening.actions.some(action=>action.type==="character"&&action.name==="王守仁"));
  assert.deepEqual(routes(south)[0].paths[0],["beijing","hangzhou"]);
  assert.deepEqual(routes(west).map(action=>action.paths[0]),[
    ["hangzhou","quzhou"],["quzhou","guangxin"],["guangxin","pingxiang","liling"],
    ["liling","changsha"],["changsha","dongting","yuanRiver","longchang"],
  ]);
  assert.deepEqual(visuals(care),["bush","caveHome","companions","water","porridge","song"]);
  assert.equal(hut.spoken.find(line=>line.kind==="quote").text,hut.quote.text);
  assert.deepEqual(visuals(hut),["visitors","localWords","build","newHut","students","name"]);
  assert.deepEqual(visuals(inquiry),["question","night","practice","recollection","reading","laterStudy"]);
  assert(burial.actions.filter(action=>action.type==="longchang-visual").every(action=>!action.locate));
  assert.equal(ending.map,"today");
  assert.equal(ending.relatedStories[0].id,"emotion-v4-gui-youguang");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}
{
  const id="emotion-v4-gui-youguang", frames=storyBranch(library,spine,id).frames;
  const [opening,repair,mother,grandmother,wife,absence,tree]=frames.map(({shot})=>shot);
  const visuals=shot=>shot.actions.filter(action=>action.type==="xiangji-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-fl-wang-yangming").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-yang-jisheng");
  assert(opening.actions.some(action=>action.type==="guidance"&&action.cue==="把地图向东移"));
  assert(opening.scene.places.kunshan.name.includes("旧屋确址未详"));
  assert.deepEqual(visuals(repair),["darkRoom","rain","patch","windows","sunlight","garden","shelves"]);
  assert.deepEqual(visuals(mother),["openYard","fence","wall","nurse","sister","knock","reply","tears"]);
  assert.deepEqual(visuals(grandmother),["grandmother","closeDoor","tablet","handOver","oldThings"]);
  assert.deepEqual(visuals(wife),["wife","talk","brush","sistersAsk","postscript"]);
  assert.deepEqual(visuals(absence),["absence","twoYears","secondRepair","empty"]);
  assert.deepEqual(visuals(tree),["museum","sapling","canopy","finalWords"]);
  assert.equal(tree.map,"today");
  assert.notDeepEqual(tree.scene.places.museum.coords,tree.scene.places.kunshan.coords);
  assert.equal(tree.spoken.at(-1).text,tree.quote.text);
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      if(action.place)assert(actionPlaceExists(shot,action,action.place),action.place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="xiangji-visual")assert.equal(action.locate,false);
    }
  }
}
{
  const id="emotion-v4-yang-jisheng", frames=storyBranch(library,spine,id).frames;
  const [opening,frontier,demotion,charges,court,family,will,ending]=frames.map(({shot})=>shot);
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  const visuals=shot=>shot.actions.filter(action=>action.type==="yang-jisheng-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-v4-gui-youguang").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"guard-mq-taizhou");
  assert(opening.actions.some(action=>action.type==="guidance"&&action.cue==="把地图往北移"));
  assert.deepEqual(routes(frontier)[0].paths[0],["gubeikou","miyun","beijing"]);
  assert.equal(routes(frontier)[0].traveler,"rider");
  assert(frontier.physical_map&&frontier.contextMap.labelsOnly);
  assert.deepEqual(frontier.contextMap.references.map(reference=>reference.place),["tumer","mingSide"]);
  assert.deepEqual(routes(demotion).map(action=>action.paths[0]),[
    ["beijing","lintao"],["lintao","zhucheng"],["zhucheng","nanjing"],["nanjing","beijing"],
  ]);
  assert.deepEqual(visuals(charges),["charges","merit","soldiers","civilians","paperPath","princes"]);
  assert.deepEqual(visuals(court),["inquiry","prison","sentence","objection","wait"]);
  assert.deepEqual(visuals(family),["review","addName","support","plea","blocked"]);
  assert.deepEqual(visuals(will),["will","care","yearbook","execution","poem"]);
  assert.equal(will.scene.places.westMarket.precision,"region");
  assert.equal(will.spoken.at(-1).text,will.quote.text);
  assert.equal(ending.map,"today");
  assert.equal(ending.relatedStories[0].id,"guard-mq-taizhou");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}
{
  const id="guard-mq-taizhou", frames=storyBranch(library,spine,id).frames;
  const [opening,coast,muster,drill,raids,xinhe,huajie,aftermath,memory]=frames.map(({shot})=>shot);
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  const visuals=shot=>shot.actions.filter(action=>action.type==="taizhou-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-v4-yang-jisheng").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-fl-pan-jixun");
  assert.deepEqual(visuals(opening),["pirates","shoreHomes"]);
  assert.deepEqual(coast.lensPlaces,["taizhou","haimen","tao","xinhe"]);
  assert.deepEqual(visuals(muster),["villages","gather","numbers","roll"]);
  assert.deepEqual(visuals(drill),["teams","wetlands","signals","together","shields","branches","cooperate","ready"]);
  assert.deepEqual(routes(raids).map(action=>action.paths[0]),[
    ["haimen","ninghai"],["eastSea","tao"],["eastSea","xinhe"],
  ]);
  assert.deepEqual(visuals(xinhe),["wang","wall","watch","held","reinforce","helpers","provisions","loss"]);
  assert.deepEqual(routes(xinhe)[0].paths[0],["huangyan","haimen","xinhe"]);
  assert.deepEqual(routes(huajie).map(action=>action.paths[0]),[
    ["tao","huajie"],["ninghai","taizhou"],["taizhou","huajie"],
  ]);
  assert.equal(huajie.scene.places.huajie.precision,"region");
  assert.equal(xinhe.scene.places.wentai.precision,"region");
  assert(visuals(huajie).includes("rescue"));
  assert.deepEqual(visuals(aftermath),["nine","returns","food"]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,"emotion-fl-pan-jixun");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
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

{
  const id="emotion-exp-hai-rui", frames=storyBranch(library,spine,id).frames;
  const [arrival,career,decision,memorial,response,prison,release,service,legacy]=frames.map(({shot})=>shot);
  const states=shot=>shot.actions.filter(action=>action.type==="hai-rui-visual").map(action=>action.state);
  assert.equal(library.nextStory.get(panJixunId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-horizon-zhang-juzheng");
  assert(arrival.spoken[0].text.includes("潘季驯治河的清口"));
  assert.deepEqual(career.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["qiongshan","nanping"],["nanping","chunan"],["chunan","beijing"],
  ]);
  assert.equal(career.scene.places.chunan.precision,"region");
  assert.deepEqual(states(career),["home","teach","county","relay","report"]);
  assert.deepEqual(states(decision),["ritual","praise","risk","coffin","farewell","submit"]);
  assert(decision.spoken[1].text.includes("《明史》所载内侍黄锦的话"));
  assert.deepEqual(states(memorial),["example","spending","households","silence","request","quote"]);
  assert.equal(memorial.spoken.at(-1).text,memorial.quote.text);
  assert.deepEqual(states(response),["discard","testimony","reread","held","response","order"]);
  assert.deepEqual(states(prison),["prison","sentence","pending","plea","two"]);
  assert.deepEqual(states(release),["meal","news","succession","release"]);
  assert.deepEqual(states(service),["rivers","fields","belongings","market","farewellRiver"]);
  assert.equal(legacy.map,"today");
  assert.equal(legacy.relatedStories[0].id,"emotion-horizon-zhang-juzheng");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="emotion-horizon-zhang-juzheng", frames=storyBranch(library,spine,id).frames;
  const [arrival,audit,accounts,land,mourning,charges,house,appeals,ending]=frames.map(({shot})=>shot);
  const stages=shot=>shot.actions.filter(action=>action.type==="zhang-juzheng-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-exp-hai-rui").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-folk-ge-cheng");
  assert(arrival.spoken[0].text.includes("海瑞")&&arrival.initialTerritories.includes("ming1564"));
  assert.deepEqual(stages(audit),["dispatch","deadline","checkoff","registers","review"]);
  assert.equal(accounts.spoken.at(-1).text,accounts.quote.text);
  assert(land.actions.some(action=>action.type==="route"&&action.paths[0].at(-1)==="fuzhou"));
  assert.deepEqual(stages(land),["survey","unlisted","arrears","receipts","merge","silver","continues"]);
  assert.deepEqual(mourning.actions.find(action=>action.type==="route").paths[0],["jiangling","xiangyang","nanyang","beijing"]);
  assert.deepEqual(charges.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[
    ["beijing","nanjing"],["beijing","jiangling"],
  ]);
  assert.deepEqual(stages(house),["registerHouse","sealed","deaths","interrogation","son","different"]);
  assert.equal(house.scene.places.jiangling.precision,"city");
  assert.deepEqual(stages(appeals),["petition","allowance","exile","restored"]);
  assert.equal(ending.map,"today");
  assert.equal(ending.relatedStories[0].id,"emotion-folk-ge-cheng");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="emotion-folk-ge-cheng", frames=storyBranch(library,spine,id).frames;
  const [arrival,work,stop,letters,surrender,memory,handoff]=frames.map(({shot})=>shot);
  const visuals=shot=>shot.actions.filter(action=>action.type==="ge-cheng-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-horizon-zhang-juzheng").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-sent-xu-guangqi");
  assert(arrival.spoken[0].text.includes("江陵")&&arrival.initialTerritories.includes("ming1588"));
  assert.equal(work.spoken.at(-1).text,work.quote.text);
  assert.equal(work.actions.find(action=>action.cueKind==="quote").text,work.quote.text);
  assert.deepEqual(visuals(stop),["collect","extra","rumor","stop","wages"]);
  assert(stop.spoken[0].text.includes("妄议")&&stop.spoken[1].text.includes("报给朝廷"));
  assert.deepEqual(visuals(letters),["clash","close","sun","cao","dispersal"]);
  assert.deepEqual(letters.actions.find(action=>action.type==="route").paths,[["suzhou","beijing"]]);
  assert.equal(surrender.scene.places.suzhou.precision,"city");
  assert.deepEqual(visuals(surrender),["surrender","responsibility","reply","prison"]);
  assert.deepEqual(visuals(memory),["beside","years","stone","protected"]);
  assert.equal(handoff.relatedStories[0].id,"emotion-sent-xu-guangqi");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="emotion-sent-xu-guangqi", frames=storyBranch(library,spine,id).frames;
  const [arrival,translation,geometry,returnHome,farm,edition,calendar,memory,handoff]=frames.map(({shot})=>shot);
  const visuals=shot=>shot.actions.filter(action=>action.type==="xu-guangqi-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-folk-ge-cheng").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"civilian-late-liaodong-refugees");
  assert(arrival.spoken[0].text.includes("苏州山塘")&&arrival.initialTerritories.includes("ming1588"));
  assert.deepEqual(translation.actions.find(action=>action.type==="route").paths,[["shanghai","beijing"]]);
  assert.deepEqual(visuals(geometry),["baseline","arcs","meeting","triangle","proof","printed"]);
  assert.deepEqual(returnHome.actions.find(action=>action.type==="route").paths,[["beijing","shanghai"]]);
  assert.deepEqual(visuals(farm),["root","cut","save"]);
  assert.equal(edition.spoken.find(line=>line.kind==="quote").text,edition.quote.text);
  assert.equal(edition.actions.find(action=>action.cueKind==="quote").text,edition.quote.text);
  assert.deepEqual(visuals(calendar),["eclipse","compare","office","observe","died","li"]);
  assert.deepEqual(visuals(memory),["farmBook","chen","continued","memorial"]);
  assert(handoff.actions.some(action=>action.place==="liaoyang")&&handoff.spoken[0].text.includes("把时间拨回"));
  assert.equal(handoff.relatedStories[0].id,"civilian-late-liaodong-refugees");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="civilian-late-liaodong-refugees", frames=storyBranch(library,spine,id).frames;
  const [opening,cities,frontier,flight,island,proposal,muster,aftermath,next]=frames.map(({shot})=>shot);
  const visuals=shot=>shot.actions.filter(action=>action.type==="liaodong-refugees-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-sent-xu-guangqi").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-horizon-qin-liangyu");
  assert.equal(opening.map,"later-jin-established");
  assert.deepEqual(cities.actions.filter(action=>action.owner==="ld-jin").map(action=>action.place),["shenyang","liaoyang"]);
  assert.deepEqual(frontier.lensPlaces,["zhenjiang","uiju"]);
  assert(flight.actions.some(action=>action.type==="character"&&action.name==="朱世仲"));
  assert.deepEqual(flight.actions.find(action=>action.type==="route").paths,[["coast","pidao"]]);
  assert.deepEqual(visuals(island),["farm","recruit","supply","burden"]);
  const shoreline=island.actions.find(action=>action.type==="landmark-outline");
  assert.equal(shoreline.place,"pidao");
  assert(shoreline.coordinates.every(([lon,lat])=>lon>124.59&&lon<124.70&&lat>39.53&&lat<39.58));
  const seaRoute=proposal.actions.find(action=>action.type==="route");
  assert.deepEqual(seaRoute.paths,[["pidao","offshore","dengzhou"]]);
  assert(seaRoute.direction.includes("奏疏提案")&&seaRoute.traveler==="boat");
  assert.match(proposal.spoken.at(-1).text,/送交有关部门商议/);
  assert.deepEqual(visuals(muster),["muster","register","elsewhere","quote","twoRoles"]);
  assert.equal(muster.spoken.find(line=>line.kind==="quote").text,"荷锄是民，受甲即兵。");
  assert.equal(muster.actions.find(action=>action.cueKind==="quote").text,muster.quote.text);
  assert(aftermath.initialTerritories.includes("qing1636"));
  assert.equal(next.relatedStories[0].id,"emotion-horizon-qin-liangyu");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="emotion-horizon-qin-liangyu", frames=storyBranch(library,spine,id).frames;
  const [home,levy,march,hun,winter,petition,chongqing,guizhou,guards,shizhu,memory,handoff]=frames.map(({shot})=>shot);
  const visuals=shot=>shot.actions.filter(action=>action.type==="qin-liangyu-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("civilian-late-liaodong-refugees").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-treachery-late-ming");
  assert.deepEqual(home.lensPlaces,["zhongzhou","shizhu"]);
  assert.deepEqual(levy.actions.filter(action=>action.type==="character").map(action=>action.name),["秦邦屏","秦民屏"]);
  assert.deepEqual(march.actions.find(action=>action.type==="route").paths,[["shizhu","shanhaiguan","shenyang"]]);
  assert.deepEqual(visuals(hun),["northBank","southBank","casualties","out"]);
  assert.deepEqual(visuals(winter),["sew","coats","handout","close","discipline"]);
  assert(winter.spoken[0].text.includes("一千五百件冬衣")&&winter.spoken[1].text.includes("三千兵到榆关"));
  assert.equal(petition.spoken.find(line=>line.kind==="quote").text,petition.quote.text);
  assert.equal(petition.actions.find(action=>action.cueKind==="quote").text,petition.quote.text);
  assert.deepEqual(chongqing.actions.find(action=>action.type==="route").paths,[["shizhu","zhongzhou","chongqing"]]);
  assert(guizhou.caption.includes("大方标成阵亡点"));
  assert(guards.orientation.when.includes("1630年"));
  assert.deepEqual(visuals(shizhu),["request","defeat","hold","death"]);
  assert(shizhu.actions.some(action=>action.place==="chengdu"&&action.label.includes("大西政权")));
  assert.deepEqual(memory.lensPlaces,["grave","museum"]);
  assert.equal(handoff.relatedStories[0].id,"emotion-treachery-late-ming");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="emotion-treachery-late-ming", frames=storyBranch(library,spine,id).frames;
  const [context,accusation,crowd,escort,prison,tomb,songshan,gate,yangzhou,handoff]=frames.map(({shot})=>shot);
  const visuals=shot=>shot.actions.filter(action=>action.type==="zhou-shunchang-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-horizon-qin-liangyu").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-xiong-tingbi");
  assert.deepEqual(context.initialTerritories,["ming1626","jin1626","joseon1622"]);
  assert.deepEqual(visuals(accusation),["appeal","farewell","charge"]);
  assert.deepEqual(visuals(crowd),["coins","crowd","dispersed","report"]);
  assert.deepEqual(escort.actions.filter(action=>action.type==="route").map(action=>[action.tone,action.traveler,action.paths]),[
    ["retreat","escort",[["suzhou","beijing"]]],["planned","party",[["suzhou","beijing"]]],
  ]);
  assert.deepEqual(visuals(escort),["porridge","borrow"]);
  assert.deepEqual(visuals(prison),["prison","zhuDeath","rehab"]);
  assert.deepEqual(tomb.lensPlaces,["suzhou","tomb"]);
  assert(tomb.spoken.some(line=>line.text.includes("一六二七年")&&line.text.includes("一六二六年")));
  assert.equal(tomb.spoken.find(line=>line.kind==="quote").text,tomb.quote.text);
  assert.equal(tomb.actions.find(action=>action.cueKind==="quote").text,tomb.quote.text);
  assert.deepEqual(songshan.initialTerritories,["ming1636","qing1636","joseon1636"]);
  assert.deepEqual(visuals(songshan),["cut","wait"]);
  assert.equal(songshan.actions.find(action=>action.cue==="回守宁远").traveler,"column");
  assert.deepEqual(gate.actions.filter(action=>action.place==="beijing"&&action.type==="city-control").map(action=>action.owner),[
    "zs-ming","zs-shun","zs-qing",
  ]);
  assert.deepEqual(visuals(yangzhou),["aid","family"]);
  assert.equal(handoff.relatedStories[0].id,"emotion-v4-xiong-tingbi");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="emotion-v4-xiong-tingbi", frames=storyBranch(library,spine,id).frames;
  const [entry,appointments,plans,fort,city,retreat,trial,family,burial,present,handoff]=frames.map(({shot})=>shot);
  const visuals=shot=>shot.actions.filter(action=>action.type==="xiong-tingbi-visual").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-treachery-late-ming").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"emotion-v4-zuo-shi");
  assert.deepEqual(entry.initialTerritories,["ming1626","jin1626","joseon1622"]);
  assert(entry.lensPlaces.includes("guangning"));
  assert.deepEqual(appointments.actions.filter(action=>action.type==="character").map(action=>action.name),["熊廷弼","王化贞"]);
  assert.deepEqual(visuals(plans),["riverCamps","crossingProposal","fragile","scouts","concentrate"]);
  assert(plans.caption.includes("不对应实际营址"));
  assert.deepEqual(visuals(fort),["fort","converge","failedRelief","fortLost"]);
  assert.deepEqual(visuals(city),["rumor","depart","occupation"]);
  assert.deepEqual(city.actions.filter(action=>action.type==="city-control").map(action=>action.owner),["xt-ming","xt-jin"]);
  assert.deepEqual(retreat.actions.find(action=>action.type==="route").paths,[["dalinghe","shanhaiguan"]]);
  assert.equal(retreat.actions.find(action=>action.type==="route").traveler,"refugees");
  assert(retreat.actions.some(action=>action.type==="character"&&action.place==="qiantun"));
  assert.deepEqual(visuals(trial),["jointVerdict","linkedCases","frontierEdict","differentYears"]);
  assert(!trial.actions.some(action=>action.type==="route"),"传首地点没有逐一确认");
  assert(family.actions.some(action=>action.name==="熊兆珪"));
  assert.equal(burial.spoken.find(line=>line.kind==="quote").text,burial.quote.text);
  assert.equal(burial.actions.find(action=>action.cueKind==="quote").text,burial.quote.text);
  assert.deepEqual(burial.actions.filter(action=>action.type==="xiong-tingbi-visual").map(action=>action.cue),[
    "下诏停止追缴","当时没有获准",burial.quote.text,"准许熊家把遗骸",
  ]);
  const burialTiming=episodeAudio.shots.get(voiceKey(id,frames[8].order));
  const burialCues=burial.actions.filter(action=>action.type==="xiong-tingbi-visual")
    .map(action=>cueStart(action,burialTiming.cues,burial.cueWithinLine));
  assert(burialCues.every((ms,index)=>index===0 || ms>burialCues[index-1]));
  assert.notDeepEqual(present.scene.places.park.coords,present.scene.places.jiangxia.coords);
  assert.equal(handoff.relatedStories[0].id,"emotion-v4-zuo-shi");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,shot.heading);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="emotion-v4-zuo-shi", frames=storyBranch(library,spine,id).frames;
  const [entry,court,escort,rescue,cloak,visit,burial,yangzhou,modern,handoff]=frames.map(({shot})=>shot);
  const visuals=shot=>shot.actions.filter(action=>action.type==="zuo-guangdou-visual"&&action.state!=="close").map(action=>action.state);
  assert.equal(library.nextStory.get("emotion-v4-xiong-tingbi").story_id,id);
  assert.equal(library.nextStory.get(id).story_id,"civilian-ming-suzhou-five");
  assert.deepEqual(entry.initialTerritories,["ming1626","jin1626","joseon1622"]);
  assert.deepEqual(visuals(court),["memorial","dismissed","inquest"]);
  assert.deepEqual(visuals(escort),["farewell","coerced"]);
  assert.deepEqual(escort.actions.find(action=>action.type==="route").paths,[["tongcheng","beijing"]]);
  assert.deepEqual(rescue.actions.filter(action=>action.type==="character").map(action=>action.name),["孙奇逢","鹿正"]);
  assert.deepEqual(rescue.actions.find(action=>action.type==="route").paths,[["rongcheng","shanhaiguan"]]);
  assert.deepEqual(visuals(rescue),["shelter","blocked","funds","tooLate"]);
  assert.equal(cloak.evidenceLabel,"清初方苞的追述");
  assert.equal(visit.evidenceLabel,"清初方苞的追述");
  assert.deepEqual(visuals(visit),["gate","basket","encounter","quote","leave","died"]);
  assert.equal(visit.spoken.find(line=>line.kind==="quote").text,visit.quote.text);
  assert.equal(visit.actions.find(action=>action.cueKind==="quote").text,visit.quote.text);
  assert.deepEqual(visuals(burial),["family","bones","awards","title"]);
  assert.deepEqual(yangzhou.actions.filter(action=>action.place==="yangzhou"&&action.type==="city-control").map(action=>action.owner),["zg-ming","zg-qing"]);
  assert.deepEqual(modern.lensPlaces,["shrine","memorial"]);
  assert.equal(handoff.relatedStories[0].id,"civilian-ming-suzhou-five");
  const nextOpening=storyBranch(library,spine,"civilian-ming-suzhou-five").frames[0];
  assert.deepEqual(nextOpening.shot.actions.find(action=>action.type==="route").paths,[["yangzhou","zhenjiang","suzhou"]]);
  assert(episodeAudio.shots.get(voiceKey(suzhouFiveId,nextOpening.order)).cues[0].text.includes("扬州往南看镇江"));
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    let last=-1;
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      const time=cueStart(action,recording.cues,shot.cueWithinLine);
      assert(time<recording.length,shot.heading);
      if(action.type==="zuo-guangdou-visual"){
        assert(time>=last,action.cue);
        last=time;
      }
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const id="guard-mq-ningyuan";
  const successor="emotion-folk-she-guardian";
  const frames=storyBranch(library,spine,id).frames;
  const [entry,withdrawal,march,defense,ice,aftermath,later,memorial]=frames.map(({shot})=>shot);
  const stateNames=shot=>shot.actions.filter(action=>action.type==="ningyuan-visual").map(action=>action.state);
  const routeAt=(shot,cue)=>shot.actions.find(action=>action.type==="route"&&action.cue===cue);
  assert.equal(library.nextStory.get(suzhouFiveId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,successor);
  assert.deepEqual(entry.initialTerritories,["ming1626","jin1626","joseon1622"]);
  assert.deepEqual(withdrawal.actions.filter(action=>action.owner==="ny-withdrawn").map(action=>action.place),["jinzhou","youtun","daling"]);
  assert.deepEqual(routeAt(march,"向西渡过辽河").paths,[["shenyang","liao","jinzhou","ningyuan"]]);
  assert(defense.actions.some(({name,role})=>name==="罗立"&&role==="army"));
  assert(defense.actions.some(({name})=>name==="金启倧"));
  assert.deepEqual(entry.scene.places.juehua.coords,[120.796667,40.498333]);
  assert(ice.fullMapContext?.initialTerritories.includes("jin1626"));
  assert(ice.waterDetail?.landRings.length > 1,"宁远近景应有单独岛岸");
  assert.deepEqual(routeAt(ice,"后金军踏冰到了岛上").paths,[["shore","juehua"]]);
  assert.deepEqual(stateNames(ice),["store","ice","noAid"]);
  assert.deepEqual(aftermath.actions.filter(action=>action.type==="city-control"&&action.place==="juehua").map(action=>action.owner),["ny-jin","ny-island"]);
  assert.deepEqual(stateNames(later),["secondDefense","close","case"]);
  assert.equal(memorial.map,"today");
  assert.equal(memorial.relatedStories[0].id,successor);
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    let last=-1;
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      const time=cueStart(action,recording.cues,shot.cueWithinLine);
      assert(time<recording.length,shot.heading);
      if(action.type==="ningyuan-visual"){
        assert(time>=last,action.cue);
        last=time;
      }
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const id="emotion-folk-she-guardian";
  const previous="guard-mq-ningyuan";
  const frames=storyBranch(library,spine,id).frames;
  const [entry,oral,stele,retention,letters,contacts,repair,daughter,handoff]=frames.map(({shot})=>shot);
  const visual=shot=>shot.actions.filter(action=>action.type==="she-guardian-visual").map(action=>action.state);
  const preceding=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,xuJingwenId);
  assert.deepEqual(entry.scene.places.tomb.coords,preceding.scene.places.donghuashi.coords);
  assert.equal(entry.map,"today");
  assert.deepEqual(entry.lensPlaces,["palace","guangqu","tomb"]);
  assert(oral.evidenceLabel.startsWith("家族传述"));
  assert(!oral.actions.some(action=>action.type==="route"),"首次收葬的路径未详");
  assert(stele.evidenceLabel.startsWith("现场碑刻"));
  assert.equal(stele.quote.text,"有明袁大将军墓");
  assert.deepEqual(visual(stele),["dateOnStone","signedStone","reading","stoneLimits"]);
  assert.equal(stele.actions.find(action=>action.cueKind==="quote").text,stele.quote.text);
  assert.equal(stele.actions.find(action=>action.material).material,"she-guardian-stone");
  assert.equal(retention.actions.at(-1).state,"restorationTablet");
  assert(letters.actions.some(action=>action.name==="焦立江"));
  assert.deepEqual(contacts.actions.filter(action=>action.type==="route").map(action=>action.paths),
    [[["tomb","shijie"]],[["shijie","tomb"]]]);
  assert.deepEqual(visual(repair),["repair","sweep","opening","movingOut","protection"]);
  assert(daughter.actions.some(action=>action.name==="焦颖"));
  assert.deepEqual(visual(daughter),["recorder","interview","flowers"]);
  assert.equal(handoff.relatedStories[0].id,xuJingwenId);
  assert.equal(handoff.map,"qing-before");
  const nextOpening=storyBranch(library,spine,xuJingwenId).frames[0];
  assert(episodeAudio.shots.get(voiceKey(xuJingwenId,nextOpening.order)).cues[0].text.includes("再向西北看长江边的江阴"));
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    let last=-1;
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const cue of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(cue)),cue);
      const time=cueStart(action,recording.cues,shot.cueWithinLine);
      assert(time<recording.length,shot.heading);
      if(action.type==="she-guardian-visual"){
        assert(time>=last,action.cue);
        last=time;
      }
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const id="emotion-sent-song-yingxing";
  const next="emotion-hero-lu-xiangsheng";
  const frames=storyBranch(library,spine,id).frames;
  const [entry,preface,rice,cotton,porcelain,printed,editions,handoff]=frames.map(({shot})=>shot);
  const stages=shot=>shot.actions.filter(action=>action.type==="song-yingxing-visual").map(action=>action.state);
  const previousEnd=storyBranch(library,spine,xuJingwenId).frames.at(-1).shot;
  assert.equal(library.nextStory.get(xuJingwenId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.equal(previousEnd.relatedStories[0].id,id);
  assert.deepEqual(entry.scene.places.jizu.coords,previousEnd.scene.places.jizu.coords);
  assert.deepEqual(entry.lensPlaces,["jizu","fengxin","fenyi"]);
  assert(entry.initialTerritories.includes("ming1636"));
  assert.equal(preface.actions.find(action=>action.cueKind==="quote").text,preface.quote.text);
  assert.deepEqual(stages(rice),["soak","sprout","nursery","transplant","water"]);
  assert.deepEqual(stages(cotton),["gin","bow","spin","weave"]);
  assert.deepEqual(stages(porcelain),["wheel","shape","trim","glaze","saggar","kiln"]);
  assert.equal(printed.actions.find(action=>action.state==="print").place,"nanchang");
  assert(editions.actions.some(action=>action.approximate&&action.direction.includes("版本关系")));
  assert.equal(handoff.relatedStories[0].id,next);
  assert(episodeAudio.shots.get(voiceKey(next,0)));
  for (const shot of [preface,rice,cotton,porcelain]) {
    const material=materialFor(shot);
    assert(material?.credit.includes("公共领域"),shot.heading);
    assert(readFileSync(new URL("../../../docs/003-huaxia-yinanping/yinanping/"+material.file,import.meta.url)).length>0);
  }
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    let previousStart=-1;
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      const time=cueStart(action,recording.cues,shot.cueWithinLine);
      assert(time<recording.length,action.cue);
      if(action.type==="song-yingxing-visual"){
        assert(time>=previousStart,action.cue);
        previousStart=time;
      }
    }
  }
}

{
  const previous="emotion-sent-song-yingxing";
  const id="emotion-hero-lu-xiangsheng";
  const next="civilian-ming-wu-youxing";
  const frames=storyBranch(library,spine,id).frames;
  const [entry,passes,commands,south,request,battle,recognition,petition,memory]=frames.map(({shot})=>shot);
  const stage=shot=>shot.actions.filter(action=>action.type==="lu-xiangsheng-visual").map(action=>action.state);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(entry.scene.places.julu.coords,storyBranch(library,spine,previous).frames.at(-1).shot.scene.places.julu.coords);
  assert.deepEqual(entry.initialTerritories,["ming1636","qing1636","joseon1636"]);
  assert.deepEqual(passes.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),
    [["qiangzi","tongzhou"],["qingshan","tongzhou"],["tongzhou","zhuozhou"]]);
  assert.deepEqual(stage(commands),["split","twoCommands"]);
  assert.deepEqual(stage(south),["rations","elders","grain","dates"]);
  assert.deepEqual(request.fullMapContext.initialTerritories,entry.initialTerritories);
  assert.deepEqual(request.actions.filter(action=>action.type==="route").map(action=>action.paths[0]),[["jiazhuang","jize"]]);
  assert.deepEqual(stage(request),["distance","unanswered","waiting"]);
  assert.deepEqual(stage(battle),["formation","surrounded","exhausted","fell","survivors"]);
  assert.equal(recognition.actions.find(action=>action.cueKind==="quote").text,recognition.quote.text);
  assert.deepEqual(stage(petition),["wife","brothers","versions","granted","title"]);
  assert.equal(memory.relatedStories[0].id,next);
  assert(episodeAudio.shots.get(voiceKey(next,0)));
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.arrow&&action.approximate,action.direction);
    }
  }
}

{
  const previous="emotion-hero-lu-xiangsheng";
  const id="civilian-ming-wu-youxing";
  const next="emotion-sent-chongzhen";
  const frames=storyBranch(library,spine,id).frames;
  const [entry,regions,households,diagnosis,theory,modern,writing,editions,handoff]=frames.map(({shot})=>shot);
  const stage=shot=>shot.actions.filter(action=>action.type==="wu-youxing-visual").map(action=>action.state);
  const previousEnd=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(entry.scene.places.yixing.coords,previousEnd.scene.places.yixing.coords);
  assert.deepEqual(entry.scene.places.suzhou.coords,previousEnd.scene.places.suzhou.coords);
  assert.deepEqual(entry.lensPlaces,["yixing","taihu","suzhou","dongshan"]);
  assert.deepEqual(regions.actions.filter(action=>action.cueKind==="quote").map(action=>action.place),
    ["shandong","zhejiang","nanzhili","beizhili"]);
  assert(![regions,modern,editions].some(shot=>shot.actions.some(action=>action.type==="route")),
    "疫病记录与刊本地不得画成已知传播线或行程");
  assert.deepEqual(stage(households),["gazetteer","family","door","waiting","delayed"]);
  assert.deepEqual(stage(diagnosis),["symptoms","differentCourses","oldCategory","separate"]);
  assert.deepEqual(stage(theory),["historicalTheory","mouthNose","questions"]);
  assert.deepEqual(stage(modern),["modernAgent","modernTransmission","modernLimits","records"]);
  assert.deepEqual(stage(editions),["continued","siku","kyoto","backToPreface"]);
  assert.equal(handoff.relatedStories[0].id,next);
  assert(episodeAudio.shots.get(voiceKey(next,0)));
  for(const [shot,beat] of [[regions,"wenyi-preface"],[writing,"wenyi-signature"],[editions,"wenyi-kyoto"]]){
    assert.equal(materialFor(shot).beat,beat);
    assert(materialFor(shot).credit.includes("早稻田大学图书馆"));
  }
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      if(action.place)assert(actionPlaceExists(shot,action,action.place),action.place);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const id="emotion-sent-chongzhen", previous="civilian-ming-wu-youxing", next="city-yangzhou";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,8);
  const [entry,west,debate,approaches,city,fall,burial,handoff]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"chongzhen-visual").map(action=>action.state);
  const previousEnd=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.deepEqual(entry.scene.places.beijing.coords,previousEnd.scene.places.beijing.coords);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.equal(handoff.relatedStories[0].id,next);
  assert(episodeAudio.shots.get(voiceKey(next,0)),"篇末自动接到扬州短讲");
  assert.deepEqual(entry.initialTerritories,["ming1636","qing1636","joseon1636"]);
  assert.deepEqual(city.initialTerritories,[]);
  assert.deepEqual(city.fullMapContext.initialTerritories,entry.initialTerritories);
  assert.deepEqual(actions(west,"route").map(a=>a.paths[0].join("/")),["xian/taiyuan","taiyuan/ningwu/datong","datong/xuanfu"]);
  assert(!actions(debate,"route").some(a=>a.paths.flat().includes("nanjing")),"议迁从未成行");
  assert.deepEqual(actions(approaches,"route").map(a=>a.paths[0].join("/")),["xuanfu/juyong","juyong/changping/beijing","ningyuan/shanhai"]);
  assert.deepEqual(cards(city),["layout","shelter","rations","donation"]);
  assert.deepEqual(cards(fall),["outerFall","innerFall","clothing","versions"]);
  assert.deepEqual(cards(burial),["burial","sites"]);
  assert.deepEqual(actions(handoff,"city-control").filter(a=>a.place==="beijing").map(a=>a.owner),["shun","qing"]);
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.arrow&&action.approximate,action.direction);
    }
  }
}

{
  const id="city-yangzhou", previous="emotion-sent-chongzhen", next="emotion-ed-jiading-1645";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,9);
  const [open,advance,help,breach,family,relief,archive,memory,handoff]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const stage=shot=>actions(shot,"yangzhou-visual").map(action=>action.state);
  const previousEnd=storyBranch(library,spine,previous).frames.at(-1).shot;
  for(const site of ["nanjing","yangzhou"])assert.deepEqual(open.scene.places[site].coords,previousEnd.scene.places[site].coords);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.equal(handoff.relatedStories[0].id,next);
  assert(episodeAudio.shots.get(voiceKey(next,0)),"篇末自动接到嘉定短讲");
  assert.equal(open.map,"qing-south");
  assert.equal(open.segment,0);
  assert.deepEqual(breach.cityPlan.map(({part})=>part),["old","new"]);
  assert.deepEqual(actions(advance,"route").map(a=>a.paths[0].join("/")),["guidefu/sizhou","sizhou/yangzhou","wuchang/jiujiang/nanjing"]);
  assert.deepEqual(actions(help,"route").map(a=>a.paths[0].join("/")),["gaoyou/yangzhou"]);
  assert(![family,relief,archive].some(shot=>actions(shot,"route").length),"家宅、缺口关与避难路线没有确址");
  assert.deepEqual(stage(family),["voice","family","water","missingFamily","helper"]);
  assert.deepEqual(stage(relief),["notice","burial","grain","distribution","scarcity","survivors","brother"]);
  assert.deepEqual(stage(archive),["militaryRecord","familyRecord","reported","comparison","edition"]);
  assert.equal(memory.map,"today");
  assert.deepEqual(actions(handoff,"city-control").filter(a=>a.place==="nanjing").map(a=>a.owner),["nanming","qing"]);
  assert.deepEqual(actions(handoff,"route").map(a=>a.paths[0].join("/")),["guazhou/zhenjiang","zhenjiang/nanjing"]);
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.arrow&&action.approximate,action.direction);
    }
  }
}

{
  const id="emotion-ed-jiading-1645", previous="city-yangzhou", next="emotion-exp-jiangyin";
  const frames=storyBranch(library,spine,id).frames;
  assert.equal(frames.length,9);
  const [opening,boats,defense,loutang,loss,versions,returning,memory,handoff]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"jiading-visual").map(action=>action.state);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const prior=storyBranch(library,spine,previous).frames.at(-1).shot;
  for(const site of ["yangzhou","nanjing","jiading"])assert.deepEqual(opening.scene.places[site].coords,prior.scene.places[site].coords);
  assert.equal(opening.segment,1);
  assert.equal(handoff.relatedStories[0].id,next);
  const upcoming=storyBranch(library,spine,next);
  assert.deepEqual(handoff.scene.places.jiangyin.coords,upcoming.frames[0].shot.scene.places.jiangyin.coords);
  assert(episodeAudio.shots.get(voiceKey(next,0)));
  assert.deepEqual(actions(boats,"route").map(a=>a.paths[0]),[["eastGate","wushong"]]);
  assert.deepEqual(actions(loutang,"route").map(a=>a.paths[0]),[["jiading","loutang"]]);
  assert(![opening,loss,versions,returning].some(shot=>actions(shot,"route").length),"传闻、居民失散和死难异载不用路线补全");
  assert.deepEqual(cards(boats),["edict","villages","boats","captive"]);
  assert.deepEqual(cards(defense),["gates","levy","household"]);
  assert.deepEqual(cards(loutang),["rumor","meal","confirmed","bricks"]);
  assert.deepEqual(cards(loss),["notice","breach","escape","loss"]);
  assert.deepEqual(cards(versions),["hou","versions","wallText","quote"]);
  assert.equal(actions(versions,"jiading-visual").at(-1).text,versions.quote.text);
  assert.deepEqual(cards(returning),["collect","coffins","returning","counting"]);
  assert.equal(memory.map,"today");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(shot.sources.length>=2,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.arrow&&action.approximate,action.direction);
    }
  }
}

{
  const id="emotion-fl-gu-yanwu",previous="emotion-exp-jiangyin",next="emotion-hero-xia-wanchun";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,household,flight,letter,north,stones,book,printing,ending]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"gu-yanwu-visual").map(action=>action.state);
  assert.equal(frames.length,9);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.equal(ending.relatedStories[0].id,next);
  assert(episodeAudio.shots.get(voiceKey(next,0)),"夏完淳开篇须可自动接播");
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert(before.relatedStories.some(story=>story.id===id));
  assert.deepEqual(opening.scene.places.jiangyin.coords,before.scene.places.jiangyin.coords);
  assert.equal(cues.get(opening.map).segments[opening.segment].transition,"nanjing-1645-captured");
  assert.deepEqual(cards(household),["adoption","daily","teaching","companion"]);
  assert.deepEqual(actions(household,"character").map(({name})=>name),["王氏","曹氏"]);
  assert.deepEqual(actions(flight,"route").map(a=>a.paths[0]),[["kunshan","changshu"]]);
  assert.deepEqual(actions(flight,"city-control").filter(a=>a.owner==="qing").map(({place})=>place),["kunshan","changshu"]);
  assert.deepEqual(cards(letter),["letter","refusal"]);
  assert.deepEqual(north.lensPlaces,["kunshan","changbai","yanmen","huayin"]);
  assert(![letter,north,ending].some(shot=>actions(shot,"route").length),"信件及相距多年的地点不连成行程");
  assert.deepEqual(cards(stones),["stones","copy","compare","catalog"]);
  assert.equal(actions(book,"float")[0].cue,library.byStory.get(id).story.quote.text);
  assert.deepEqual(cards(printing),["printing","later"]);
  assert.equal(ending.map,"today");
  assert(ending.actions.some(action=>action.beat==="夏完淳在狱中"&&action.place==="songjiang"));
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const phrase of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.arrow&&action.approximate,action.direction);
    }
  }
}

{
  const id="emotion-hero-xia-wanchun",previous="emotion-fl-gu-yanwu",next="emotion-hero-li-dingguo";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,family,arrest,mothers,wife,death,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"xia-wanchun-visual").map(action=>action.state);
  assert.equal(frames.length,7);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.equal(memory.relatedStories[0].id,next);
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  for(const name of ["songjiang","qiandeng"])assert.deepEqual(opening.scene.places[name].coords,before.scene.places[name].coords);
  assert.equal(cues.get(opening.map).segments[opening.segment].transition,"nanjing-1645-captured");
  assert.deepEqual(actions(opening,"city-control").filter(a=>a.owner==="qing").map(a=>a.place),["nanjing","suzhou","songjiang"]);
  assert.deepEqual(actions(family,"character").map(a=>a.name),["夏允彝","陈子龙","夏完淳"]);
  assert.deepEqual(actions(arrest,"route").map(a=>a.paths[0]),[["songjiang","nanjing"]]);
  assert.match(arrest.caption,/方向.*未详/);
  assert.deepEqual(cards(mothers),["twoMothers","care","olderSister","youngerSister","separated"]);
  assert.deepEqual(cards(wife),["nephew","wife","expecting","heir","lamp","otherLetter"]);
  assert(![mothers,wife,memory].some(shot=>actions(shot,"route").length),"家书与托付关系不画成实际行程");
  assert.equal(actions(death,"float")[0].cue,library.byStory.get(id).story.quote.text);
  assert.deepEqual(cards(memory),["survival","edition","memorial"]);
  assert.equal(memory.map,"today");
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean))assert(actionPlaceExists(shot,action,place),place);
      for(const phrase of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const id="emotion-hero-li-dingguo",previous="emotion-hero-xia-wanchun",next="guard-mq-zeelandia";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,guilin,loss,alliance,coast,river,retreat,border,disband,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"li-dingguo-visual").map(action=>action.state);
  const routes=shot=>actions(shot,"route").map(action=>action.paths[0]);
  const owner=(shot,place)=>actions(shot,"city-control").filter(mark=>mark.place===place).map(mark=>mark.owner);
  assert.equal(frames.length,10);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(before.relatedStories[0].id,id);
  assert.deepEqual(opening.scene.places.songjiang.coords,before.scene.places.songjiang.coords);
  assert.deepEqual(owner(guilin,"guilin"),["qing","guard"]);
  assert.deepEqual(owner(loss,"guilin"),["guard","qing"]);
  assert(routes(guilin).some(route=>route.includes("yanguan")));
  assert.deepEqual(routes(loss).slice(-2),[["guilin","liuzhou"],["wuzhou","guilin"]]);
  assert.deepEqual(routes(alliance),[["xiamen","xinhui"],["anlong","kunming"]]);
  assert.match(actions(alliance,"route")[0].direction,/未会师/);
  assert.deepEqual(owner(coast,"zhoushan"),["guard","qing"]);
  assert.deepEqual(routes(river),[["chongming","guazhou"],["zhenjiang","nanjing"],["nanjing","wuhu"]]);
  assert.deepEqual(cards(retreat),["cutoff","scattered"]);
  assert.deepEqual(owner(border,"kunming"),["guard","qing","qing"]);
  assert.equal(actions(border,"float")[0].cue,library.byStory.get(id).story.quote.text);
  assert.match(disband.scene.places.nantian.description,/另列/);
  assert.deepEqual(routes(disband),[["ningbo","hangzhou"]],"有异说的悬岙不画精确押解起点");
  assert.deepEqual(cards(disband),["luoLun","luDeath","dismiss","companions"]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);
  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const labels=action.type==="territory-context"?new Set(shot.contextMap.references.map(reference=>reference.place)):null;
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(labels?.has(place)||actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean))assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const id="guard-mq-zeelandia",previous="emotion-hero-li-dingguo",next="emotion-v4-huang-zongxi";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,island,crossing,landing,forts,villages,siege,surrender,settlement,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"zeelandia-visual").map(action=>action.state);
  const routes=shot=>actions(shot,"route").map(action=>action.paths[0]);
  const owners=(shot,place)=>actions(shot,"city-control").filter(mark=>mark.place===place).map(mark=>mark.owner);

  assert.equal(frames.length,10);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.deepEqual(opening.scene.places.ningbo.coords,before.scene.places.ningbo.coords);
  assert.deepEqual(cards(opening),["base","chart"]);
  assert.deepEqual(routes(opening),[["nanjing","estuary"]]);
  assert(island.contextMap.labelsOnly);
  assert.equal(Object.keys(island.contextMap.territories).length,0,"用已知据点说明各方格局");
  assert.deepEqual(routes(crossing),[["liaoluo","penghu"],["penghu","dongji"],["dongji","penghu"],["penghu","luermen"]]);
  assert.deepEqual(routes(landing),[["luermen","taijiang"],["taijiang","heliao"]]);
  assert.match(landing.caption,/旧港为约位/);
  assert.deepEqual(owners(forts,"chihkan"),["dutch","guard"]);
  assert.deepEqual(owners(forts,"anping"),["dutch"]);
  for(const place of ["xingang","shanhua","madou","jiali"]){
    assert.deepEqual(owners(villages,place),["resident"],place);
  }
  assert.deepEqual(cards(villages),["elders","grain","plots"]);
  assert.deepEqual(cards(siege),["relief","reliefFails","outwork","negotiation"]);
  assert.deepEqual(owners(siege,"outwork"),["dutch","guard"]);
  assert.deepEqual(owners(surrender,"anping"),["dutch","guard"]);
  assert.deepEqual(cards(surrender),["treaty","handover","peopleLeave","supplies","departure"]);
  assert.deepEqual(cards(settlement),["county","land","rule","hunting"]);
  assert.equal(memory.map,"today");
  assert(!memory.contextMap);
  assert.equal(memory.relatedStories[0].id,next);

  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const labels=action.type==="territory-context"?new Set(shot.contextMap.references.map(reference=>reference.place)):null;
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(labels?.has(place)||actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const id="emotion-v4-huang-zongxi",previous="guard-mq-zeelandia",next="emotion-v4-liu-rushi";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,retreat,draft,finish,ruler,school,readers,print,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"huang-zongxi-visual").map(action=>action.state);
  const owners=(shot,place)=>actions(shot,"city-control").filter(mark=>mark.place===place).map(mark=>mark.owner);
  assert.equal(frames.length,9);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.deepEqual(opening.scene.places.anping.coords,before.scene.places.anping.coords);
  assert.deepEqual(opening.scene.places.yuyao.coords,before.scene.places.yuyao.coords);
  assert.deepEqual(owners(opening,"nanjing"),["guard","qing"]);
  assert.deepEqual(owners(retreat,"qiantang"),["guard","qing"]);
  assert.deepEqual(actions(retreat,"route").map(action=>action.paths[0]),[["shaoxing","coast"],["yuyao","siming"]]);
  assert.deepEqual(cards(draft),["draft","fire","baggage","hull","son"]);
  assert.equal(actions(draft,"route").length,0,"题辞未记停舟地，古稿不上精确线路");
  assert.equal(actions(finish,"float")[0].cue,library.byStory.get(id).story.quote.text);
  assert.deepEqual(cards(finish),["rain","classic","mingyi","book"]);
  assert.deepEqual(cards(ruler),["ruler","private","law"]);
  assert.deepEqual(cards(school),["school","discuss","contents"]);
  assert.deepEqual(cards(readers),["reader","editors"]);
  assert.deepEqual(owners(readers,"banpu"),["reference"]);
  assert.deepEqual(cards(print),["reprint","newspaper","price"]);
  assert.equal(actions(print,"route").length,0,"版本传播节点各自标示");
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);

  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const labels=action.type==="territory-context"?new Set(shot.contextMap.references.map(reference=>reference.place)):null;
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(labels?.has(place)||actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const id="emotion-v4-liu-rushi",previous="emotion-v4-huang-zongxi",next="emotion-v4-zhang-huangyan";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,visit,fall,legend,hearing,letter,aid,campaign,family,house,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"liu-rushi-visual").map(action=>action.state);
  const owners=(shot,place)=>actions(shot,"city-control").filter(mark=>mark.place===place).map(mark=>mark.owner);

  assert.equal(frames.length,11);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.deepEqual(opening.scene.places.yuyao.coords,before.scene.places.yuyao.coords);
  assert.deepEqual(opening.scene.places.changshu.coords,before.scene.places.changshu.coords);
  assert.deepEqual(cards(visit),["visit","gift","reply","marriage"]);
  assert.deepEqual(owners(fall,"nanjing"),["guard","guard","qing"]);
  assert.deepEqual(actions(fall,"route").map(action=>action.paths[0]),[["yangzhou","nanjing"],["nanjing","beijing"]]);
  assert.deepEqual(cards(legend),["biography","anecdote","compare"]);
  assert.equal(actions(legend,"route").length,0,"尚湖只定位后出笔记的地点");
  assert.deepEqual(actions(hearing,"route").map(action=>action.paths[0]),[["changshu","nanjing"],["nanjing","changshu"]]);
  assert.deepEqual(cards(hearing),["arrest","witness"]);
  assert.deepEqual(cards(letter),["courier","strategy"]);
  assert.equal(actions(letter,"route").length,0,"信使路线未详");
  assert.equal(actions(aid,"float")[0].cue,library.byStory.get(id).story.quote.text);
  assert.deepEqual(cards(aid),["fire","villa","funds","yao"]);
  assert.equal(actions(aid,"route").length,0,"诗注未记助募物资线路");
  assert.deepEqual(actions(campaign,"route").map(action=>action.paths[0]),[["chongming","zhenjiang","nanjing"]]);
  assert.deepEqual(cards(family),["family","servants","demand","will","petition"]);
  assert.deepEqual(cards(house),["divided","bean"]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);

  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const labels=action.type==="territory-context"?new Set(shot.contextMap.references.map(reference=>reference.place)):null;
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(labels?.has(place)||actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const id="emotion-v4-zhang-huangyan",previous="emotion-v4-liu-rushi",next="emotion-v4-nalan-lushi";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,riverDefense,advance,withdraw,returnEast,supply,disband,island,custody,poems,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const routes=shot=>actions(shot,"route").map(action=>action.paths[0]);
  const cards=shot=>actions(shot,"zhang-huangyan-visual").map(action=>action.state);

  assert.equal(frames.length,11);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.deepEqual(opening.scene.places.hangzhou.coords,before.scene.places.hangzhou.coords);
  assert.deepEqual(routes(opening),[["ningbo","tiantai"],["tiantai","shaoxing"]]);
  assert.deepEqual(routes(riverDefense),[["zhoushan","kinmen"]]);
  assert.deepEqual(routes(advance),[["chongming","guazhou"],["zhenjiang","nanjing"],["nanjing","wuhu"]]);
  assert.deepEqual(routes(withdraw),[["nanjing","zhenjiang","chongming"],["wuhu","tongling"]]);
  assert.deepEqual(routes(returnEast),[["gaohou","zongyang"],["zongyang","qimen","xiuning"],["xiuning","yanzhou"],["yanzhou","tiantai","coast"]]);
  assert.deepEqual(cards(returnEast),["shelter","house","riceBoat","restStop"]);
  assert.deepEqual(cards(supply),["regroup","dike","relocate","supplies"]);
  assert.deepEqual(cards(disband),["losses","ports","disband","letter"]);
  assert.deepEqual(cards(island),["hermit","capture","disputed","escaped"]);
  assert.equal(routes(island).length,0,"悬岙只标区域，不能画成已知的押解起点");
  assert.deepEqual(routes(custody),[["ningbo","hangzhou"]]);
  assert.deepEqual(cards(custody),["hometownPoem","refusal","family"]);
  assert.deepEqual(cards(poems),["companions","graveNames","westLakePoem","tombs"]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);

  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const labels=action.type==="territory-context"?new Set(shot.contextMap.references.map(reference=>reference.place)):null;
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(labels?.has(place)||actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const id="emotion-v4-nalan-lushi",previous="emotion-v4-zhang-huangyan";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,inscription,dream,burial,elegy,printing,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"nalan-lushi-visual").map(action=>action.state);

  assert.equal(frames.length,7);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,daiMingshiId);
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.deepEqual(opening.scene.places.nanping.coords,before.scene.places.nanping.coords);
  assert.equal(actions(opening,"route").length,0,"从西湖到北京只是导览转场");
  assert.deepEqual(actions(inscription,"character").map(action=>action.name),["卢氏"]);
  assert.deepEqual(cards(inscription),["inscription","household","death","grieving"]);
  assert.deepEqual(cards(dream),["dreamDate","dreamHands","dreamMoon","sunset","awake"]);
  assert.deepEqual(actions(burial,"route").map(action=>action.paths[0]),[["beijing","zaojia"]]);
  assert.equal(library.byStory.get(id).story.quote.text,elegy.spoken.find(line=>line.kind==="quote").text);
  assert.equal(elegy.actions.find(action=>action.cueKind==="quote").text,elegy.spoken.find(line=>line.kind==="quote").text);
  assert.deepEqual(cards(elegy),["jinluTitle","jinlu","steps","threeYears","imaginedLetter","ash"]);
  assert.equal(actions(elegy,"route").length,0,"忌日词中假想的寄信没有地图路线");
  assert.deepEqual(cards(printing),["collect","tongzhi","handwritten","editions"]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,daiMingshiId);

  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const labels=action.type==="territory-context"?new Set(shot.contextMap.references.map(reference=>reference.place)):null;
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(labels?.has(place)||actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const id="emotion-v4-cao-xueqin",next="civilian-qing-chen-yun";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,west,fiction,copies,afterCao,chengjia,chengyi,dispute,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"cao-xueqin-visual").map(action=>action.state);

  assert.equal(frames.length,9);
  assert.equal(library.nextStory.get(daiMingshiId).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const before=storyBranch(library,spine,daiMingshiId).frames.at(-1).shot;
  assert.deepEqual(opening.scene.places.tongcheng.coords,before.scene.places.tongcheng.coords);
  assert(!before.spoken.some(line=>line.text.includes("镜头会移到珠江口")));
  assert.deepEqual(actions(opening,"route").map(action=>action.paths[0]),[["jiangning","beijing"]]);
  assert.deepEqual(cards(west),["duncheng","yellowLeaves","dunmin","painting"]);
  assert.deepEqual(cards(fiction),["archive","fiction","storyPeople","evidence"]);
  assert.equal(actions(fiction,"route").length,0,"小说场景无对应历史路线");
  assert.deepEqual(cards(copies),["copy","jiaxu","quote","gengchen","margins"]);
  assert.equal(actions(copies,"cao-xueqin-visual").find(action=>action.cueKind==="quote").text,library.byStory.get(id).story.quote.text);
  assert.deepEqual(cards(afterCao),["mourning","death","jiachen","beforePrint"]);
  assert.deepEqual(cards(chengjia),["collect","types","chengjia"]);
  assert.deepEqual(cards(chengyi),["chengyi","chapter67","fromEditors"]);
  assert.deepEqual(cards(dispute),["gaoe","otherDraft","byline"]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);

  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const labels=action.type==="territory-context"?new Set(shot.contextMap.references.map(reference=>reference.place)):null;
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(labels?.has(place)||actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const id="civilian-qing-chen-yun",previous="emotion-v4-cao-xueqin",next="emotion-qing-xie-hailu";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,needle,marriage,neighbors,hardship,leave,moveNorth,death,memory]=frames.map(({shot})=>shot);
  const actions=(shot,type)=>shot.actions.filter(action=>action.type===type);
  const cards=shot=>actions(shot,"chen-yun-visual").map(action=>action.state);
  const routes=shot=>actions(shot,"route").map(action=>action.paths[0]);

  assert.equal(frames.length,9);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const before=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.deepEqual(opening.scene.places.xishan.coords,before.scene.places.memorial.coords);
  assert.equal(routes(opening).length,0,"西山到苏州是导览转场");
  assert.deepEqual(cards(needle),["household","needle","school","recognize"]);
  assert.deepEqual(cards(marriage),["wedding","pavilion","mend"]);
  assert.deepEqual(cards(neighbors),["rentedRoom","fish","refuse","shoes","rod","garden"]);
  assert.deepEqual(cards(hardship),["lu","store","sutra","tenDays","debt"]);
  assert.deepEqual(actions(leave,"character").map(action=>action.name),["租屋老妇","华夫人（夏氏）"]);
  assert.deepEqual(routes(leave),[["suzhou","eastHill"]]);
  assert.deepEqual(routes(moveNorth),[["eastHill","yangzhou"]]);
  assert.deepEqual(cards(death),["lastWords","death","funeral","burial"]);
  assert.deepEqual(cards(memory),["finder","afterword","press","missing","english","evidence"]);
  assert.equal(memory.map,"today");
  assert.equal(memory.relatedStories[0].id,next);

  for(const {shot,order} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow,action.direction);
    }
  }
}

{
  const previous="civilian-qing-chen-yun",id="emotion-qing-xie-hailu",next="emotion-exp-lin-zexu";
  const frames=storyBranch(library,spine,id).frames;
  const [intro,rescue,sea,ship,shore,book,last]=frames.map(({shot})=>shot);
  const values=(shot,type,key)=>shot.actions.filter(action=>action.type===type).map(action=>action[key]);
  const panels=shot=>values(shot,"xie-hailu-visual","state");

  assert.equal(frames.length,7);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(intro.scene.places.suzhou.coords,storyBranch(library,spine,previous).frames.at(-1).shot.scene.places.canglang.coords);
  assert.equal(values(intro,"route","paths").length,0,"苏州到澳门是导览转场");
  assert.equal(values(rescue,"route","paths").length,0,"海难地点未详");
  assert.deepEqual(values(sea,"route","paths"),[[["wanshan","qizhou","lingshui","vietnamCoast"]]]);
  assert.deepEqual(panels(sea),["southwest","northeast","close","chart"]);
  assert.deepEqual(panels(ship),["deck","compass","rudder","cargo","crew"]);
  assert.deepEqual(panels(shore),["interpreter","store","debt","uncertain"]);
  assert.deepEqual(panels(book),["meeting","dictation","book","pronunciation"]);
  assert.deepEqual(values(book,"character","name"),["李秋田","谢清高","杨炳南"]);
  assert.equal(last.relatedStories[0].id,next);

  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow&&action.direction.includes("书载走向示意"));
    }
  }
}

{
  const previous="emotion-qing-xie-hailu",id="emotion-exp-lin-zexu",next="emotion-hero-guan-chen";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,delivery,pools,fishers,war,detour,family,west,letter,memory]=frames.map(({shot})=>shot);
  const values=(shot,type,key)=>shot.actions.filter(action=>action.type===type).map(action=>action[key]);
  const panels=shot=>values(shot,"lin-zexu-visual","state");
  const routes=shot=>values(shot,"route","paths").map(([path])=>path);

  assert.equal(frames.length,10);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const handoff=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  for(const key of ["macao","humen"])assert.deepEqual(opening.scene.places[key].coords,handoff[key].coords);
  assert(values(delivery,"city-control","place").includes("shajiao"));
  assert.deepEqual(panels(pools),["pools","brine","lime","drain","workers","memorial","stone"]);
  assert.deepEqual(routes(fishers),[["humen","estuary"]]);
  assert.deepEqual(routes(war).map(path=>[path[0],path.at(-1)]),[["coast","dinghai"],["dinghai","dagu"]]);
  assert.deepEqual(routes(detour),[["zhenhai","zhenjiang"],["zhenjiang","huaian","kaifeng"],["kaifeng","xian"]]);
  assert.equal(family.spoken.find(line=>line.kind==="quote").text,library.byStory.get(id).story.quote.text);
  assert.deepEqual(routes(west),[["xian","lanzhou","jiayu","hami"],["hami","qitai","dihua"],["dihua","huiyuan"]]);
  assert.deepEqual(routes(letter),[["aksu","xian"]]);
  assert.equal(memory.relatedStories[0].id,next);

  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow&&/示意|大致方向/.test(action.direction));
    }
  }
}

{
  const previous="emotion-hero-guan-chen",id="civilian-late-zhenjiang-1842",next="emotion-ed-wei-yuan";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,gate,escape,family,flood,fall,aftermath,memory]=frames.map(({shot})=>shot);
  const values=(shot,type,key)=>shot.actions.filter(action=>action.type===type).map(action=>action[key]);
  const panels=shot=>values(shot,"zhenjiang-refugee-visual","state");
  const routes=shot=>values(shot,"route","paths").map(([path])=>path);
  const handoff=storyBranch(library,spine,previous).frames.at(-1).shot;

  assert.equal(frames.length,8);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert(handoff.relatedStories.some(story=>story.id===id));
  assert(handoff.actions.some(action=>action.beat==="next-zhenjiang-refugees"));
  for(const key of ["wusong","zhenjiang"])assert.deepEqual(opening.scene.places[key].coords,handoff.scene.places[key].coords);
  assert.deepEqual(routes(opening).map(path=>[path[0],path.at(-1)]),[["wusong","jiaoshan"]]);
  assert.deepEqual(values(gate,"character","name"),["海龄","法芝瑞"]);
  assert.deepEqual(routes(escape),[["zhenjiang","dantu"]]);
  assert.deepEqual(routes(family),[["dantu","jinsha"]]);
  assert.deepEqual(routes(flood),[["jinsha","nandu"]]);
  assert.deepEqual(panels(flood),["bridge","kin","close","flood","bamboo","night"]);
  assert.deepEqual(panels(fall),["fall","families","accounts","reunion"]);
  assert(panels(aftermath).includes("relief"));
  assert.equal(memory.relatedStories[0].id,next);

  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      for(const phrase of [action.cue,action.until].filter(Boolean)){
        assert(recording.cues.some(line=>line.text.includes(phrase)),phrase);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow&&/示意|水路未详/.test(action.direction));
    }
  }
}

{
  const previous="civilian-late-zhenjiang-1842",id="emotion-ed-wei-yuan",next="emotion-folk-wu-xun";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,translation,world,print,arrival,revised,abridged,memory]=frames.map(({shot})=>shot);
  const panels=shot=>shot.actions.filter(action=>action.type==="wei-yuan-visual").map(action=>action.state);
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.zhenjiang.coords,storyBranch(library,spine,previous).frames.at(-1).shot.scene.places.zhenjiang.coords);
  assert.deepEqual(opening.actions.filter(action=>action.type==="character").map(action=>action.name),["林则徐","魏源"]);
  assert.deepEqual(routes(opening)[0].paths,[["zhenjiang","yangzhou"]]);
  assert(panels(translation).includes("sources")&&panels(world).includes("world"));
  assert.equal(world.actions.find(action=>action.state==="originalWords").text,library.byStory.get(id).story.quote.text);
  assert.deepEqual(panels(print).slice(0,2),["fifty","sixty"]);
  assert.deepEqual(routes(arrival)[0].paths,[["yangzhou","nagasaki"]]);
  assert(arrival.scene.places.nagasaki.description.includes("实际航迹未定"));
  assert(panels(revised).includes("mapVolumes")&&panels(abridged).includes("pronunciation"));
  assert.equal(memory.relatedStories[0].id,next);

  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow&&action.traveler==="book");
    }
  }
}

{
  const previous="emotion-ed-wei-yuan",id="emotion-folk-wu-xun",next="emotion-v4-yuanmingyuan";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,savings,building,classes,cooperation,linqing,legacy,ending]=frames.map(({shot})=>shot);
  const panels=shot=>shot.actions.filter(action=>action.type==="wu-xun-visual").map(action=>action.state);
  const roads=shot=>shot.actions.filter(action=>action.type==="route").map(action=>action.paths[0]);
  const places=opening.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const key of ["yangzhou","liulin"]){
    assert.deepEqual(places[key].coords,storyBranch(library,spine,previous).frames.at(-1).shot.scene.places[key].coords);
  }
  assert.deepEqual(places.liulin.coords,library.byStory.get(id).story.event_place.coords);
  assert(places.yangerzhuang.coords[0]<places.liulin.coords[0]&&places.yangerzhuang.coords[1]>places.liulin.coords[1]);
  assert(places.linqing.coords[0]>places.yangerzhuang.coords[0]&&places.linqing.coords[1]>places.yangerzhuang.coords[1]);
  assert.deepEqual(roads(opening),[["yangzhou","tangyi"]]);
  assert.deepEqual(roads(cooperation),[["liulin","yangerzhuang"]]);
  assert.deepEqual(roads(linqing),[["yangerzhuang","linqing"]]);
  assert(panels(savings).includes("rent")&&panels(building).includes("managers"));
  assert(panels(classes).includes("free")&&panels(cooperation).includes("yangDate")&&panels(linqing).includes("primer"));
  assert.equal(classes.actions.find(action=>action.state==="wordsAtDoor").text,library.byStory.get(id).story.quote.text);
  assert(legacy.actions.some(action=>action.name==="杨然狄"));
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow&&/示意|导览转场/.test(action.direction));
    }
  }
}

{
  const previous="emotion-folk-wu-xun",id="emotion-v4-yuanmingyuan",next="emotion-v4-shi-dakai";
  const frames=storyBranch(library,spine,id).frames;
  const [arrival,coast,approach,flight,guards,fire,paris,recovery,stones,keepers,ending]=frames.map(({shot})=>shot);
  const states=shot=>shot.actions.filter(action=>action.type==="yuanmingyuan-visual").map(action=>action.state);
  const roads=shot=>shot.actions.filter(action=>action.type==="route").map(action=>action.paths[0]);
  const people=shot=>shot.actions.filter(action=>action.type==="character").map(action=>action.name);
  const priorEnd=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(arrival.scene.places.liulin.coords,priorEnd.liulin.coords);
  assert.deepEqual(arrival.scene.places.garden.coords,priorEnd.beijing.coords);
  assert.deepEqual(roads(coast),[["bay","beitang"],["beitang","dagu"],["dagu","tianjin"]]);
  assert.deepEqual(roads(approach),[["tianjin","zhangjiawan"],["zhangjiawan","baliqiao"]]);
  assert.deepEqual(roads(flight),[["garden","miyun","chengde"]]);
  assert.deepEqual(people(guards),["任亮","文丰"]);
  assert.deepEqual(states(fire),["andal","captives","fire","treaty"]);
  const receiving=paris.actions.find(action=>action.type==="journey-inset");
  assert.deepEqual([receiving.from,receiving.to,receiving.connect],["garden","paris",false]);
  assert.deepEqual(roads(recovery),[["changping","shouhuang"]]);
  assert.deepEqual(roads(stones),[["cuiyuan","garden"]]);
  assert.deepEqual(people(keepers),["董监"]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const places=[action.place,action.from,action.to,...(action.paths?.flat()||[])].filter(Boolean);
      for(const place of places)assert(actionPlaceExists(shot,action,place),place);
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const previous="emotion-v4-yuanmingyuan",id="emotion-v4-shi-dakai",next="emotion-ed-guo-songtao";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,tianjing,journey,approach,crossing,siege,parley,outcome,ending]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const priorEnd=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.deepEqual(opening.scene.places.zizda.coords,priorEnd.anshun.coords);
  assert.deepEqual(opening.scene.places.garden.coords,priorEnd.garden.coords);
  const routes=shot=>shot.actions.filter(action=>action.type==="route").map(action=>action.paths[0]);
  assert.deepEqual(routes(tianjing),[["tianjing","anqing"]]);
  assert.deepEqual(routes(journey).at(-1),["yunnan","jinsha","xichang"]);
  assert.deepEqual(routes(approach).at(-1),["mianning","zizda"]);
  assert.deepEqual(routes(crossing),[["launch","crossing"]]);
  assert.deepEqual(routes(siege),[["zizda","songlin"]]);
  const waters=shot=>shot.actions.filter(action=>action.type==="river-feature");
  for(const shot of [crossing,siege,parley,ending]){
    const [dadu,songlin]=waters(shot);
    assert.deepEqual([dadu.place,songlin.place],["dadu","songlin"]);
    assert(dadu.coordinates.some(coords=>coords.every((value,i)=>value===songlin.coordinates.at(-1)[i])));
  }
  assert.deepEqual(routes(outcome),[["zizda","chengdu"]]);
  const panels=shot=>shot.actions.filter(action=>action.type==="shi-dakai-visual").map(action=>action.state);
  assert.deepEqual(panels(parley),["letter","accounts","detained"]);
  assert.deepEqual(panels(outcome),["countsStart","countsEnd","survivors"]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const previous="emotion-v4-shi-dakai",id="emotion-ed-guo-songtao",next="emotion-fl-zuogong-willow";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,coast,asia,europe,dispatch,oxford,returning,ending]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.anshun.coords,storyBranch(library,spine,previous).frames.at(-1).shot.scene.places.anshun.coords);
  assert.deepEqual(coast.actions.find(action=>action.type==="route").paths[0],["shanghai","eastSea","taiwanStrait","guangdongSea","hongkong"]);
  const journeys=shot=>shot.actions.filter(action=>action.type==="journey-inset").map(({from,to})=>[from,to]);
  assert.deepEqual(journeys(asia),[["hongkong","singapore"],["singapore","ceylon"],["ceylon","aden"]]);
  assert.deepEqual(journeys(europe),[["aden","suez"],["portSaid","malta"],["malta","gibraltar"],["gibraltar","london"]]);
  assert.deepEqual(journeys(dispatch),[["london","beijing"],["beijing","london"]]);
  assert.deepEqual(journeys(oxford),[["paddington","oxford"]]);
  assert(oxford.spoken.some(line=>line.kind==="quote"));
  assert(returning.spoken.some(line=>line.kind==="resolution"));
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,action.from,action.to,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      if(action.type==="journey-inset"){
        const [west,south,east,north]=shot.insetAtlas.bounds;
        const points=[action.from,action.to,...(action.points||[]),...(action.labels||[]).map(label=>label.place)];
        for(const point of points){
          const [lon,lat]=Array.isArray(point)?point:shot.scene.places[point].coords;
          assert(lon>=west&&lon<=east&&lat>=south&&lat<=north,action.title);
        }
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const previous="emotion-ed-guo-songtao",id="emotion-fl-zuogong-willow",next="guard-mq-western-campaign";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,background,supply,planting,poem,repair,protection,survey,ending]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.lanzhou.coords,storyBranch(library,spine,previous).frames.at(-1).shot.scene.places.lanzhou.coords);
  assert(background.actions.some(action=>action.place==="ili"&&action.owner==="russia"));
  assert(background.actions.some(action=>action.place==="kashgar"&&action.cue.includes("阿古柏")));
  const routes=shot=>shot.actions.filter(action=>action.type==="route").map(action=>action.paths[0]);
  assert.deepEqual(routes(supply),[["wuwei","zhangye","suzhou"],["suzhou","jiayuguan","anxi","hami"]]);
  assert.deepEqual(planting.actions.filter(action=>action.symbol==="willow").map(action=>action.place),["changwu","jingchuan","huining"]);
  assert(poem.spoken.some(line=>line.kind==="quote"&&line.text.includes("新栽杨柳三千里")));
  assert(repair.actions.some(action=>action.state==="replant"));
  assert.deepEqual(protection.actions.filter(action=>action.type==="zuogong-willow-visual").map(action=>action.state),["register","duties","enforce"]);
  assert.equal(survey.map,"today");
  assert.deepEqual(routes(ending)[0].slice(-2),["zhangye","suzhou"]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const previous="emotion-fl-zuogong-willow",id="guard-mq-western-campaign",next="emotion-late-qing-iron-tears";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,funding,grain,relay,north,south,release,advance,treaty,ending]=frames.map(({shot})=>shot);
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  const prior=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.deepEqual(opening.scene.places.suzhou.coords,prior.suzhou.coords);
  const routes=shot=>shot.actions.filter(action=>action.type==="route").map(action=>action.paths[0]);
  assert.deepEqual(routes(funding),[["jiangsu","lanzhou"],["shanghai","lanzhou","suzhou"]]);
  assert.deepEqual(routes(grain),[["suzhou","anxi","hami","barkol"],["guihua","baotou","barkol"]]);
  assert.deepEqual(routes(relay),[["hami","barkol","gucheng"]]);
  assert(relay.actions.some(action=>action.state==="relay"&&action.cue.includes("各有四回")));
  assert.deepEqual(routes(north),[["gucheng","gumudi","dihua"],["dihua","manas"]]);
  assert.deepEqual(routes(south),[["dihua","daban","toqsun"],["hami","shanshan","turpan"],["barkol","mulei","shanshan","turpan"]]);
  assert(release.actions.some(action=>action.place==="daban"&&action.state==="released"));
  assert(release.actions.some(action=>action.place==="manas"&&action.state==="households"));
  assert(advance.actions.some(action=>action.place==="ili"&&action.owner==="russia"));
  assert.deepEqual([treaty.map,treaty.next_map,treaty.cutCue],["northwest-occupied","northwest","接收伊犁主要地区"]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const place of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
      if(action.type==="route")assert(action.approximate&&action.arrow);
    }
  }
}

{
  const previous="guard-mq-western-campaign",id="emotion-late-qing-iron-tears",next="emotion-v4-chinese-exclusion";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,famine,reports,press,plate,donations,letters,ending]=frames.map(({shot})=>shot);
  const previousPlaces=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.suzhouWest.coords,previousPlaces.suzhou.coords);
  assert.deepEqual(opening.scene.places.henan.coords,previousPlaces.henan.coords);
  assert.deepEqual(opening.scene.places.taohuawu.coords,previousPlaces.taohuawu.coords);
  const stages=shot=>shot.actions.filter(action=>action.type==="iron-tears-visual").map(({state})=>state);
  assert.deepEqual(stages(famine),["memorial"]);
  assert.deepEqual(stages(press),["workshop","printed"]);
  assert.deepEqual(stages(plate),["first","pawn","house","reading"]);
  assert.deepEqual(stages(donations),["appeal","collection","close","ledger"]);
  assert.deepEqual(stages(letters),["witness","mountains","limits"]);
  assert.deepEqual([plate,donations,ending].map(shot=>materialFor(shot).beat),
    ["iron-tears-first","iron-tears-last","iron-tears-london"]);
  const routes=shot=>shot.actions.filter(action=>action.type==="route").map(action=>action.paths[0]);
  assert.deepEqual(routes(reports),[["kaifeng","jiyuan"],["jiyuan","taohuawu"],["jiyuan","shanghai"]]);
  assert.deepEqual(routes(donations),[["taohuawu","shanghai"]]);
  assert.deepEqual(routes(letters),[["kaifeng","jiyuan"]]);
  assert.equal(ending.actions.find(action=>action.type==="journey-inset").to,"london");
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const name of [action.place,action.from,action.to,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const previous="emotion-late-qing-iron-tears",id="emotion-v4-chinese-exclusion",next="guard-mq-zhennan";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,crossing,rail,strike,law,permit,denied,family,ending]=frames.map(({shot})=>shot);
  const previousPlaces=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.taohuawu.coords,previousPlaces.taohuawu.coords);
  assert.equal(opening.actions.find(action=>action.cue==="香港岛已割给英国").owner,"britain");
  assert.equal(crossing.insetAtlas.wrapLongitude,true);
  const journeys=shot=>shot.actions.filter(action=>action.type==="journey-inset").map(({from,to})=>[from,to]);
  assert.deepEqual(journeys(crossing),[["hongkong","sanfrancisco"]]);
  const crossingPoints=crossing.actions.find(action=>action.type==="journey-inset").points;
  assert(crossingPoints.some(point=>Array.isArray(point)&&point[0]>180));
  assert.deepEqual(journeys(rail),[["sanfrancisco","sacramento"],["sacramento","summit"],["summit","promontory"]]);
  assert.deepEqual(journeys(strike),[["sacramento","summit"]]);
  assert.deepEqual(journeys(permit),[["hongkong","sanfrancisco"]]);
  assert.deepEqual(journeys(family),[["sanfrancisco","angel"]]);
  assert.deepEqual([law,permit,family].map(shot=>materialFor(shot).beat),
    ["exclusion-act-1882","exclusion-return-certificate","exclusion-lee-inquiry"]);
  const stages=shot=>shot.actions.filter(action=>action.type==="chinese-exclusion-visual").map(({state})=>state);
  assert.deepEqual(stages(denied),["void","denied","decision"]);
  assert.deepEqual(stages(family),["inquiry","family","close","repeal","memory"]);
  assert.deepEqual(ending.actions.find(action=>action.type==="route").paths,[["hongkong","zhennan"]]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const name of [action.place,action.from,action.to,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const previous="emotion-v4-chinese-exclusion",id="guard-mq-zhennan",next="emotion-exp-zuo-baogui";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,approach,recruit,defense,battle,locals,withdrawal,terms,memory,ending]=frames.map(({shot})=>shot);
  const previousPlaces=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const name of ["hongkong","zhennan"]){
    assert.deepEqual(opening.scene.places[name].coords,previousPlaces[name].coords);
  }
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  assert.deepEqual(routes(approach).map(action=>action.paths[0]),[["bacninh","langson"],["dongdang","zhennan"]]);
  assert.deepEqual(routes(recruit).map(action=>action.paths[0]),[["qinzhou","longzhou"],["longzhou","pingxiang","zhennan"]]);
  assert(defense.scene.places.qianai.coords[1]>defense.scene.places.zhennan.coords[1]);
  assert.deepEqual(battle.localRelief,defense.localRelief);
  const [west,south,east,north]=defense.localRelief.bounds;
  assert(defense.localRelief.file.endsWith(".webp"));
  assert(readFileSync(new URL(defense.localRelief.file,site)).length>0);
  for(const name of ["zhennan","qianai"]){
    const [lon,lat]=defense.scene.places[name].coords;
    assert(lon>west&&lon<east&&lat>south&&lat<north);
  }
  assert.deepEqual(routes(battle).map(action=>action.paths[0]),
    [["dongdang","zhennan","qianai"],["qianai","dongdang","langson"]]);
  assert.deepEqual(routes(withdrawal)[0].paths,[["langson","dongdang","zhennan","longzhou"]]);
  const states=shot=>shot.actions.filter(action=>action.type==="zhennan-visual"&&action.state!=="close").map(({state})=>state);
  assert.deepEqual([defense,battle,locals,withdrawal,terms].map(states),[
    ["passTerrain","coordination"],["assist","loss"],["supplyLocals"],["ceasefire","follow","request"],["treaty","delimit","crossings"],
  ]);
  assert.equal(materialFor(memory).beat,"zhennan-1887-map");
  assert.deepEqual(routes(ending).at(-1).paths,[["fengtian","yalu","pyongyang"]]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(routes(shot).every(action=>action.direction&&action.arrow&&action.approximate&&action.traveler),shot.heading);
    for(const action of shot.actions){
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const previous="guard-mq-zhennan",id="emotion-exp-zuo-baogui",next="emotion-hero-deng-shichang";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,clash,march,civilians,city,battle,withdrawal,memory,ending]=frames.map(({shot})=>shot);
  const previousPlaces=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const name of ["zhennan","fengtian","yalu","pyongyang"]){
    assert.deepEqual(opening.scene.places[name].coords,previousPlaces[name].coords);
  }
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  assert.deepEqual(routes(march).map(action=>action.paths[0]),
    [["fengtian","fenghuang","yalu","uiju"],["uiju","dingzhou","pyongyang"]]);
  assert.deepEqual(routes(withdrawal)[0].paths,[["pyongyang","dingzhou","uiju","yalu"]]);
  assert.deepEqual(routes(battle).map(action=>action.paths[0]),[["hanseong","pyongyang"],["won","pyongyang"]]);
  const sceneStates=shot=>shot.actions.filter(action=>action.type==="zuo-baogui-visual"&&action.state!=="close").map(({state})=>state);
  assert.deepEqual([clash,civilians,city,withdrawal].map(sceneStates),[
    ["seaLoss","declaration"],["localGrain","requisition","leave"],["city","choice"],["whiteFlag","casualties","print"],
  ]);
  assert(city.scene.places.xuanwu.coords[1]>city.scene.places.pyongyang.coords[1]);
  assert(city.waterways.flat().some(([lon,lat])=>lon===city.scene.places.taedong.coords[0]&&lat===city.scene.places.taedong.coords[1]));
  assert(city.mapAttribution[1].includes("openstreetmap.org/copyright"));
  assert.equal(new Set(city.actions.filter(a=>a.type==="character").map(a=>a.role)).size,3);
  assert.equal(materialFor(withdrawal).beat,"zuo-pyongyang-print");
  assert(memory.actions.some(action=>action.name==="石玉林"&&action.place==="home"));
  assert.deepEqual(memory.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[memory.quote.text]);
  assert.deepEqual(routes(ending)[0].paths,[["pyongyang","dadong"]]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(routes(shot).every(action=>action.direction&&action.arrow&&action.approximate&&action.traveler),shot.heading);
    for(const action of shot.actions){
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const previous="emotion-exp-zuo-baogui",id="emotion-hero-deng-shichang",next="emotion-ed-taiwan-1895";
  const frames=storyBranch(library,spine,id).frames;
  const [escort,meeting,flag,accounts,loss,returning,identify,names,ending]=frames.map(({shot})=>shot);
  const previousPlaces=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const name of ["pyongyang","dadong"]){
    assert.deepEqual(escort.scene.places[name].coords,previousPlaces[name].coords);
  }
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  const naval=shot=>routes(shot).filter(action=>action.traveler==="boat");
  assert.deepEqual(naval(escort).map(action=>action.paths[0]),[
    ["daku","bohai","dalian"],["dalian","daliansea","dadong"],
  ]);
  assert.deepEqual(naval(meeting)[0].paths,[["taedong","approach","dadong"]]);
  assert.deepEqual(naval(returning).map(action=>action.paths[0]),[["dadong","daliansea","lushun"],["lushun","liugong"]]);
  assert.equal(routes(accounts).length,0,"有争议的撞击对象不作为确定的航线");
  const states=shot=>shot.actions.filter(action=>action.type==="deng-shichang-visual").map(({state})=>state);
  assert.deepEqual([flag,accounts,loss,identify,names].map(states),[
    ["photo","flagDown","flagUp","hit"],
    ["sinking","accountQing","accountWitness","accountStudy","openQuestion"],
    ["death","crew","rescue","counts"],
    ["survey","plate","identified"],["telescope","display","limits"],
  ]);
  assert.deepEqual(flag.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[flag.quote.text]);
  assert.equal(materialFor(flag).beat,"deng-zhiyuan-photo");
  assert(loss.actions.some(action=>action.name==="刘应霖"));
  assert.deepEqual(routes(ending)[0].paths,[["dadong","changhua"]]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(routes(shot).every(action=>action.direction&&action.approximate&&action.arrow),shot.heading);
    for(const action of shot.actions){
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const previous="emotion-hero-deng-shichang",id="emotion-ed-taiwan-1895",next="emotion-sent-zhang-jian";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,landing,advance,recruit,relief,bagua,accounts,south,memory,ending]=frames.map(({shot})=>shot);
  const previousPlaces=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const name of ["dadong","changhua"]){
    assert.deepEqual(opening.scene.places[name].coords,previousPlaces[name].coords);
  }
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  const paths=shot=>routes(shot).flatMap(action=>action.paths);
  assert.deepEqual(paths(landing),[["lushun","seaNorth","landing"]]);
  assert.deepEqual(paths(advance),[["landing","ruifang","keelung"],["keelung","taipei"]]);
  assert(recruit.actions.some(action=>action.name==="吴汤兴"&&action.place==="tongluo"));
  assert(recruit.actions.some(action=>action.name==="徐骧"&&action.place==="toufen"));
  assert.deepEqual(paths(relief),[["toufen","xishan"],["gongguan","xishan"],["stonewall","xishan"]]);
  assert(relief.actions.some(action=>action.name==="赖襄臣"&&action.place==="gongguan"));
  assert(relief.actions.some(action=>action.name==="陈捷顺"&&action.place==="stonewall"));
  assert.deepEqual(paths(bagua),[["dadu","bagua"],["bagua","yunlin"]]);
  assert.equal(routes(accounts).length,0,"徐骧遇难的两种地望以独立点标出");
  assert.deepEqual(accounts.actions.filter(action=>action.owner==="disputed").map(action=>action.place),["dounan","zengwen"]);
  assert.deepEqual(paths(south),[["yunlin","tainan"],["budai","tainan"],["fangliao","tainan"]]);
  assert.equal(memory.map,"taiwan");
  assert.equal(materialFor(memory).beat,"taiwan-baguashan-museum");
  assert.deepEqual(memory.spoken.filter(line=>line.kind==="quote").map(line=>line.text),[memory.quote.text]);
  assert.deepEqual(paths(ending),[["bagua","nantong"]]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(routes(shot).every(action=>action.direction&&action.approximate&&action.arrow),shot.heading);
    for(const action of shot.actions){
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}



{
  const previous="emotion-ed-taiwan-1895",id="emotion-sent-zhang-jian",next="guard-mq-liugongdao";
  const frames=storyBranch(library,spine,id).frames;
  const [intro,capital,machines,cotton,trade,school,learning,archives,ending]=frames.map(({shot})=>shot);
  const previousPlaces=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const name of ["bagua","nantong"]){
    assert.deepEqual(intro.scene.places[name].coords,previousPlaces[name].coords);
  }
  const routes=shot=>shot.actions.filter(action=>action.type==="route");
  const paths=shot=>routes(shot).flatMap(action=>action.paths);
  const states=shot=>shot.actions.filter(action=>action.type==="dasheng-visual").map(({state})=>state);
  assert.deepEqual(paths(intro),[["bagua","nantong"]]);
  assert.deepEqual(states(capital),["raise","official","shares"]);
  assert.deepEqual(paths(machines),[["shanghai","wusong","estuary","tiansheng"],["tiansheng","tangzha"]]);
  assert.deepEqual(states(cotton),["clean","carding","drawing","roving","spinning","pack"]);
  assert.equal(materialFor(machines).beat,"dasheng-coal-pass");
  assert.equal(materialFor(trade).beat,"dasheng-mill-photo");
  assert.deepEqual(paths(school),[["tangzha","school"]]);
  assert.equal(routes(school)[0].tone,"dasheng-fund");
  assert(learning.spoken.some(line=>line.kind==="quote"&&line.text===learning.quote.text));
  assert.equal(archives.map,"today");
  assert.deepEqual(paths(ending),[["tangzha","liugong"]]);
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    assert(routes(shot).every(action=>action.direction&&action.approximate&&action.arrow),shot.heading);
    for(const action of shot.actions){
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}



{
  const previous="emotion-sent-zhang-jian",id="guard-mq-liugongdao",next="emotion-horizon-tan-sitong";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,defense,landing,retreat,surround,night,ridao,terms,home,memory,ending]=frames.map(({shot})=>shot);
  const previousPlaces=storyBranch(library,spine,previous).frames.at(-1).shot.scene.places;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const name of ["tangzha","liugong"]){
    assert.deepEqual(opening.scene.places[name].coords,previousPlaces[name].coords);
  }
  const paths=shot=>shot.actions.filter(action=>action.type==="route").flatMap(action=>action.paths);
  const states=shot=>shot.actions.filter(action=>action.type==="weihai-visual").map(({state})=>state);
  assert.equal(defense.localRelief.file,"assets/tour/sources/weihai-modern-coast.svg");
  assert(defense.mapAttribution[0].includes("OpenStreetMap"));
  assert.equal(materialFor(defense).beat,"weihai-harbor-chart");
  assert.equal(materialFor(night).beat,"weihai-fleet-photo");
  assert.deepEqual(paths(landing),[["rongcheng","longxu"],["longxu","gushan","baichi"],["longxu","qiaotou","wenquan","fenglin"]]);
  assert.deepEqual(paths(retreat),[["bay","fenglin"],["fenglin","inland"]]);
  assert.deepEqual(paths(surround),[["offBay","northMouth"],["offBay","southMouth"],["zhaobeizui","bay"]]);
  assert.deepEqual(paths(night),[["southMouth","bay"],["bay","dongcun"]]);
  assert.deepEqual(paths(ridao),[["ridao","headquarters"]]);
  assert.equal(paths(terms).length,0,"条约准许家属迁出，不画尚无材料可证的各家路线");
  assert.deepEqual(states(terms),["signed","handover","troops","families","residents"]);
  assert.deepEqual(paths(home),[["liugong","northMouth","westSea","yantai"]]);
  assert.equal(memory.map,"today");
  assert.equal(ending.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      if(action.type==="route")assert(action.direction&&action.approximate&&action.arrow);
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}



{
  const previous="guard-mq-liugongdao",id="emotion-horizon-tan-sitong",next="emotion-sent-guangxu";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,book,lecture,arrival,council,coup,trial,editions,ending]=frames.map(({shot})=>shot);
  const last=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.liugong.coords,last.scene.places.liugong.coords);
  assert.equal(ending.relatedStories[0].id,next);
  const routes=shot=>shot.actions.filter(({type})=>type==="route");
  const cards=shot=>shot.actions.filter(({type,state})=>type==="tan-sitong-visual"&&state!=="close").map(({state})=>state);
  assert.deepEqual(routes(opening)[0].paths,[["liugong","liuyang"]]);
  assert.deepEqual(routes(arrival)[0].paths,[["changsha","beijing"]]);
  assert.deepEqual(routes(ending)[0].paths,[["council","yingtai"]]);
  assert.equal(materialFor(book).beat,"tan-sitong-photo");
  assert.deepEqual(cards(lecture),["school","society","paper"]);
  assert.deepEqual(cards(council),["appointments","memorials"]);
  assert.deepEqual(cards(coup),["coup","handover","choice"]);
  assert.deepEqual(cards(trial),["attribution","variants","six"]);
  assert.equal(routes(trial).length,0,"不画未经证实的押送路线");
  assert(!trial.spoken.some(({kind})=>kind==="quote"));
  assert.deepEqual(coup.spoken.filter(({kind})=>kind==="quote").map(({text})=>text),
    ["不有行者，无以图将来；不有死者，无以酬圣主。"]);
  assert.deepEqual(cards(editions),["yokohamaPrint","versions"]);
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      if(action.type==="route")assert(action.approximate&&action.arrow&&action.direction);
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
    }
  }
}

{
  const previous="emotion-horizon-tan-sitong",id="emotion-sent-guangxu",next="emotion-ed-zhan-tianyou";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,edict,reversal,classes,reopen,death,evidence,renamed,sites,ending]=frames.map(({shot})=>shot);
  const last=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const place of ["caishikou","yingtai"]){
    assert.deepEqual(opening.scene.places[place].coords,last.scene.places[place].coords);
  }
  assert.equal(opening.localRelief.file,last.localRelief.file);
  assert.equal(ending.relatedStories[0].id,next);
  const paths=shot=>shot.actions.filter(({type})=>type==="route").flatMap(({paths})=>paths);
  const states=shot=>shot.actions.filter(({type,state})=>type==="guangxu-visual"&&state!=="close").map(({state})=>state);
  assert.deepEqual(paths(opening),[["caishikou","yingtai"]]);
  assert.deepEqual(states(opening),["regency","island","sealed"]);
  assert.deepEqual(states(edict),["edict","charter"]);
  assert.deepEqual(states(reversal),["restored","exam","retain","reason"]);
  assert.deepEqual(states(classes),["work","admissions","subjects"]);
  assert.deepEqual(states(reopen),["closure","resumed","halls"]);
  assert.deepEqual(states(death),["dates"]);
  assert.deepEqual(states(evidence),["samples","findings","limits"]);
  assert.deepEqual(paths(evidence),[["yingtai","chongling"]]);
  assert(!evidence.actions.some(({type})=>type==="character"),"死因检测与人名猜测分开呈现");
  assert.deepEqual(states(renamed),["rename","red"]);
  assert.equal(materialFor(sites).beat,"guangxu-university-site");
  assert(edict.spoken.some(({kind,text})=>kind==="quote"&&text==="又须博采西学之切于时务者，实力讲求。"));
  for(const {order,shot} of frames){
    const recording=episodeAudio.shots.get(voiceKey(id,order));
    assert(recording,shot.heading);
    assert.deepEqual(recording.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      if(action.type==="route")assert(action.direction&&action.approximate&&action.arrow);
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,recording.cues,shot.cueWithinLine)<recording.length,action.cue);
    }
  }
}

{
  const previous="emotion-sent-guangxu",id="emotion-ed-zhan-tianyou",next="emotion-horizon-qiu-jin";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,survey,grade,tunnel,train,joined,inspection,modern,ending]=frames.map(({shot})=>shot);
  const last=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.xizhimen.coords,last.scene.places.xizhimen.coords);
  assert.equal(ending.relatedStories[0].id,next);
  const paths=shot=>shot.actions.filter(({type})=>type==="route").flatMap(({paths})=>paths);
  const cards=shot=>shot.actions.filter(({type,state})=>type==="jingzhang-visual"&&state!=="close").map(({state})=>state);
  assert.deepEqual(paths(opening)[0],["xizhimen","liucun"]);
  assert.deepEqual(paths(survey).slice(1),[
    ["liucun","guangan","xizhimen","qinghe","nankou"],
    ["nankou","juyong","qinglong","badaling","chadao"],
    ["chadao","huailai","xuanhua","zhangjiakou"],
  ]);
  assert.deepEqual(cards(grade),["grade","choose"]);
  assert.deepEqual(cards(tunnel),["portals","shafts","faces","tools","through"]);
  assert.deepEqual(cards(train),["inbound","stopped","reversed","outbound"]);
  assert.equal(paths(train).length,0,"车站换向在示意图内演示");
  assert.deepEqual(cards(joined),["parallel","dates"]);
  assert.equal(materialFor(inspection).beat,"jingzhang-qinglong-photo");
  assert(inspection.actions.some(({type,traveler})=>type==="route"&&traveler==="rail"));
  assert.notDeepEqual(modern.scene.places.newZhang.coords,modern.scene.places.zhangjiakou.coords);
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      if(action.type==="route")assert(action.direction&&action.approximate&&action.arrow);
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
    }
  }
}

{
  const previous="emotion-ed-zhan-tianyou",id="emotion-horizon-qiu-jin",next="emotion-sent-qiaopi";
  const frames=storyBranch(library,spine,id).frames;
  const [intro,first,second,school,anqing,verdict,memorial,outro]=frames.map(({shot})=>shot);
  const preceding=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(intro.scene.places.shaoxing.coords,preceding.scene.places.shaoxing.coords);
  assert.equal(outro.relatedStories[0].id,next);
  const cards=shot=>shot.actions.filter(({type,state})=>type==="qiu-jin-visual"&&state!=="close").map(({state})=>state);
  assert.deepEqual(cards(second),["delay","second","song","masthead"]);
  assert.deepEqual(cards(school),["school","parallel"]);
  assert.deepEqual(cards(verdict),["end","variants","printed"]);
  assert.deepEqual(cards(memorial),["friends","rebuilt","preserved"]);
  assert.equal(materialFor(first).beat,"qiu-jin-first-issue");
  assert.equal(materialFor(memorial).beat,"qiu-jin-museum-copy");
  assert.deepEqual(first.actions.filter(({type})=>type==="character").map(({name})=>name),["秋瑾","陈伯平","徐双韵"]);
  assert(anqing.actions.some(({type,tone,traveler,paths})=>type==="route"&&tone==="qiu-dispatch"&&
    traveler==="letter"&&paths[0].join(",")==="anqing,hangzhou"));
  assert(anqing.actions.some(({type,name,place})=>type==="character"&&name==="程毅"&&place==="school"));
  const quotes=frames.flatMap(({shot})=>shot.spoken.filter(({kind})=>kind==="quote"));
  assert.equal(quotes.length,1);
  assert.equal(quotes[0].text,first.actions.find(({voice})=>voice).cue);
  assert(!verdict.actions.some(({voice})=>voice),"题字异说只能放在对照卡，不作为原声");
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      if(action.type==="route")assert(action.direction&&action.approximate&&action.arrow);
      for(const name of [action.place,...(action.paths?.flat()||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,name),name);
      }
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
    }
  }
}

{
  const previous="emotion-horizon-qiu-jin",id="emotion-sent-qiaopi",next="emotion-v3-wu-liande";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,xie,huang,outbound,reply,archive,handoff]=frames.map(({shot})=>shot);
  const prior=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  for(const key of ["shanghai","thailand"]){
    assert.deepEqual(opening.scene.places[key].coords,prior.scene.places[key].coords);
  }
  assert.equal(handoff.relatedStories[0].id,next);
  assert(xie.actions.some(({type,paths,traveler,approximate})=>type==="route"&&
    paths[0].join(",")==="thailand,quanzhou"&&traveler==="letter"&&approximate));
  assert.equal(materialFor(xie).beat,"qiaopi-xie");
  assert.equal(materialFor(outbound).beat,"qiaopi-li");
  assert.equal(materialFor(huang),null,"黄氏报平安只据回信转述，不把其他纸页认作她的原件");
  for(const [start,end,shot] of [["taishan","havana",outbound],["havana","taishan",reply]]){
    const trip=shot.actions.find(({type,connect})=>type==="journey-inset"&&connect);
    assert.deepEqual([trip.from,trip.to],[start,end]);
    assert.equal(trip.traveler,"letter");
    assert.equal(trip.points,undefined,"航线不详，只示两端方向");
    assert(trip.caption.includes("航线不详"));
    assert.equal(trip.person.place,"havana");
    assert.equal(shot.insetAtlas.wrapLongitude,true);
    const [west,south,east,north]=shot.insetAtlas.bounds;
    for(const location of [start,end]){
      let [lon,lat]=shot.scene.places[location].coords;
      if(lon<west)lon+=360;
      assert(lon>=west&&lon<=east&&lat>=south&&lat<=north);
    }
  }
  assert.deepEqual(reply.actions.filter(({type})=>type==="qiaopi-visual").map(({state})=>state),["silver","supplies","liUnknown"]);
  assert(archive.actions.some(({place})=>place==="archiveQuanzhou"));
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const sites=[action.place,action.from,action.to,...(action.paths?.flat()||[])].filter(Boolean);
      assert(sites.every(name=>actionPlaceExists(shot,action,name)),shot.heading);
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
    }
  }
}

{
  const previous="emotion-sent-qiaopi",id="emotion-v3-wu-liande",next="emotion-hero-lin-juemin";
  const frames=storyBranch(library,spine,id).frames;
  const [rail,city,arrival,ward,winter,conference,legacy,outro]=frames.map(({shot})=>shot);
  const prior=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(rail.scene.places.fuchiatien.coords,prior.scene.places.harbin.coords);
  assert.equal(outro.relatedStories[0].id,next);
  assert.deepEqual(rail.actions.filter(({type})=>type==="route").map(({paths})=>paths[0]),[
    ["manzhouli","hailar","fuchiatien"],["fuchiatien","changchun","fengtian"],
  ]);
  assert.deepEqual(arrival.actions.find(({type})=>type==="route").paths[0],["tianjin","fengtian","changchun","fuchiatien"]);
  assert.notDeepEqual(city.scene.places.daoli.coords,city.scene.places.fuchiatien.coords);
  const cards=shot=>shot.actions.filter(({type,state})=>type==="wu-liande-visual"&&state!=="close").map(({state})=>state);
  assert.deepEqual(cards(city),["jurisdictions","chamber","houseCalls"]);
  assert.deepEqual(cards(ward),["checks","carriage","station","families","mesny"]);
  assert.deepEqual(cards(winter),["coordination","burial","spring","record"]);
  assert.equal(materialFor(ward).beat,"wu-liande-station");
  assert.equal(materialFor(conference).beat,"wu-liande-conference");
  assert(arrival.actions.some(({type,name})=>type==="character"&&name==="林家瑞"));
  assert(legacy.actions.some(({type,name})=>type==="character"&&name==="林家瑞"));
  assert(legacy.spoken.some(({kind})=>kind==="quote")&&legacy.actions.some(({voice})=>voice));
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const sites=[action.place,...(action.paths?.flat()||[])].filter(Boolean);
      assert(sites.every(name=>actionPlaceExists(shot,action,name)),shot.heading);
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
    }
  }
}

{
  const previous="emotion-hero-lin-juemin",id="emotion-v4-angel-island",next="emotion-v4-song-jiaoren";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,review,arrival,detention,poems,preservation,outro]=frames.map(({shot})=>shot);
  const prior=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.fuzhou.coords,prior.scene.places.fuzhou.coords);
  assert(prior.relatedStories.some(({id:story})=>story===id));
  assert.equal(outro.relatedStories[0].id,next);
  assert.equal(opening.map,"qing-ending","移民站开站仍在晚清");
  assert.equal(review.actions.find(({type,connect})=>type==="journey-inset"&&connect).to,"angel");
  for(const [shot,from,to] of [[arrival,"hongkong","sanfrancisco"],[detention,"sanfrancisco","hongkong"]]){
    const direction=shot.actions.find(action=>action.type==="journey-inset"&&action.from===from&&action.to===to);
    assert(direction?.caption.includes("航线不详"));
    assert.equal(direction.points,undefined,"未补写跨洋停靠点");
    assert.equal((direction.atlas ?? shot.insetAtlas).wrapLongitude,true);
  }
  assert.equal(materialFor(arrival).beat,"angel-island-lee-letter");
  assert.equal(materialFor(poems).beat,"angel-island-wall");
  for(const [shot,attribution] of [[detention,"晚年回忆"],[poems,"作者不详"]]){
    assert(shot.quote.by.includes(attribution));
    assert.deepEqual(shot.spoken.filter(({kind})=>kind==="quote").map(({text})=>text),[shot.quote.text]);
    assert(shot.actions.some(action=>action.voice&&action.cue===shot.quote.text));
  }
  assert(!preservation.actions.some(action=>action.voice));
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const sites=[action.place,action.from,action.to,...(action.paths?.flat()||[])].filter(Boolean);
      assert(sites.every(name=>actionPlaceExists(shot,action,name)),shot.heading);
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
    }
  }
}

{
  const previous="emotion-v4-song-jiaoren",id="emotion-republic-shen-embroidery",next="emotion-v4-wang-guowei";
  const frames=storyBranch(library,spine,id).frames;
  const [arrival,travel,school,stitches,draft,publish,remember]=frames.map(({shot})=>shot);
  const prior=storyBranch(library,spine,previous).frames.at(-1).shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(arrival.scene.places.shanghai.coords,prior.scene.places.zhabeiPark.coords);
  assert(prior.relatedStories.some(({id:story})=>story===id));
  assert.equal(remember.relatedStories[0].id,next);
  const routes=[...arrival.actions,...travel.actions,...school.actions,...publish.actions,...remember.actions].filter(({type})=>type==="route");
  assert(routes.every(({approximate,directionOverall})=>approximate&&directionOverall));
  assert.deepEqual(routes.flatMap(({paths})=>paths),[["shanghai","suzhou"],["suzhou","beijing"],["beijing","tianjin"],
    ["tianjin","nantong"],["nantong","press"],["site","summerPalace"]]);
  assert.deepEqual(stitches.actions.map(({state})=>state).filter(Boolean),["light","first","stitch","shading","embroidery"]);
  assert.equal(stitches.quote.text,stitches.spoken.find(({kind})=>kind==="quote").text);
  assert.deepEqual(draft.actions.map(({state})=>state).filter(Boolean),["dictation","pace","proof","tools","rest"]);
  for(const [shot,beat] of [[arrival,"shen-shou-portrait"],[stitches,"shen-shou-flower-bird"],[publish,"shen-shou-manual"]]){
    assert.equal(materialFor(shot).beat,beat);
  }
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const sites=[action.place,...(action.paths?.flat()||[])].filter(Boolean);
      assert(sites.every(name=>actionPlaceExists(shot,action,name)),shot.heading);
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
    }
  }
}

{
  const previous="emotion-republic-shen-embroidery",id="emotion-v4-wang-guowei",next="emotion-horizon-palace-relics";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,teaching,evidence,graduation,letter,household,outro]=frames.map(({shot})=>shot);
  const incoming=storyBranch(library,spine,previous).frames.at(-1).shot;
  const following=storyBranch(library,spine,next).frames[0].shot;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.deepEqual(opening.scene.places.summerPalace.coords,incoming.scene.places.summerPalace.coords);
  assert.deepEqual(outro.scene.places.palace.coords,following.scene.places.palace.coords);
  assert.equal(outro.relatedStories[0].id,next);
  assert.deepEqual(opening.actions.filter(({type})=>type==="city-control").map(({place})=>place),["summerPalace","beijing","wuhan","nanjing"]);
  assert(opening.physical_map && opening.contextMap.replaceTerritories);
  assert.deepEqual(evidence.actions.map(({state})=>state).filter(Boolean),["bone","oracleName","compare","result","work"]);
  assert(evidence.spoken[1].text.includes("《史记》却写成振"));
  assert.equal(letter.quote.text,letter.spoken.find(({kind})=>kind==="quote").text);
  assert.equal(materialFor(letter).beat,"wang-guowei-letter");
  assert.equal(materialFor(outro).beat,"wang-guowei-stele");
  assert(household.actions.some(({name})=>name==="钱妈"));
  assert(household.actions.some(({name})=>name==="赵万里"));
  const routes=[teaching,evidence,letter,outro].flatMap(({actions})=>actions.filter(({type})=>type==="route"));
  assert(routes.every(({approximate,directionOverall})=>approximate&&directionOverall));
  assert.deepEqual(routes.flatMap(({paths})=>paths),[["summerPalace","tsinghua"],["tsinghua","yinxu"],["tsinghua","summerPalace"],["stele","palace"]]);
  assert(graduation.spoken.some(({text})=>text.includes("戴家祥和谢国桢")));
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const sites=[action.place,...(action.paths?.flat()||[])].filter(Boolean);
      assert(sites.every(name=>actionPlaceExists(shot,action,name)),shot.heading);
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
    }
  }
}

{
  const id="emotion-exp-ji-hongchang",previous="emotion-horizon-palace-relics",next="emotion-exp-fang-zhimin";
  const frames=storyBranch(library,spine,id).frames;
  const [opening,chabei,tianjin,rescue,letter,outro]=frames.map(({shot})=>shot);
  const incoming=storyBranch(library,spine,previous).frames;
  assert.equal(library.nextStory.get(previous).story_id,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.equal(incoming.at(-1).shot.relatedStories[0].id,id);
  assert.deepEqual(opening.scene.places.palace.coords,incoming[0].shot.scene.places.palace.coords);
  assert.deepEqual(chabei.actions.filter(({type})=>type==="city-control").map(({place})=>place),
    ["zhangjiakou","kangbao","baochang","guyuan","duolun"]);
  assert(tianjin.actions.some(({name})=>name==="胡红霞"));
  const routes=rescue.actions.filter(({type})=>type==="route");
  assert.deepEqual(routes.map(({tone,paths})=>[tone,paths[0]]),
    [["ji-help",["tianjin","taian"]],["ji-danger",["tianjin","jail"]]]);
  assert(routes.every(({approximate})=>approximate));
  assert.equal(letter.quote.text,catalog[id].quote.text);
  assert.equal(materialFor(letter).beat,"ji-hongchang-letter");
  assert.equal(outro.relatedStories[0].id,next);
  for(const {order,shot} of frames){
    const audio=episodeAudio.shots.get(voiceKey(id,order));
    assert(audio,shot.heading);
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      const sites=[action.place,...(action.paths?.flat()||[])].filter(Boolean);
      assert(sites.every(name=>actionPlaceExists(shot,action,name)),shot.heading);
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,action.cue);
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
  assert.deepEqual(main.slice(0,-1).map(({shot})=>shot.spoken),branch.slice(0,-1).map(({shot})=>shot.spoken));
  assert.deepEqual(main.at(-1).shot.spoken.slice(0,-1),branch.at(-1).shot.spoken.slice(0,-1));
  assert.match(main.at(-1).shot.spoken.at(-1).text,/东极岛/);
  assert.match(branch.at(-1).shot.spoken.at(-1).text,/台儿庄/);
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
  assert.deepEqual(main.slice(0,-1).map(({shot})=>shot.spoken),branch.slice(0,-1).map(({shot})=>shot.spoken));
  assert.deepEqual(main.at(-1).shot.spoken.slice(0,-1),branch.at(-1).shot.spoken.slice(0,-1));
  assert(main.at(-1).shot.relatedStories.some(link=>link.id==="civilian-modern-dachen"));
  assert(branch.at(-1).shot.relatedStories.some(link=>link.id==="expedition-burma"));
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
  assert(legacy.relatedStories.some(link=>link.id==="expedition-burma"));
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

  const quickFrames=chronologyQuickPreview(library.chapters,frames);
  const quickManifest=json("overview/quick-voice/manifest.json");
  const quickTiming=voiceTiming(quickManifest,"quick-voice");
  assert.equal(quickManifest.provider,preview.provider);
  assert.equal(quickManifest.voice,preview.voice);
  assert.equal(quickTiming.chapters.size,1);
  assert.equal(quickTiming.shots.size,quickFrames.length);
  assert.deepEqual(readdirSync(new URL("overview/quick-voice/",site)).filter(name=>name.endsWith(".mp3")),
    quickManifest.tracks.map(({file})=>file));
  const track=quickManifest.tracks[0];
  const fingerprint=createHash("sha256").update(readFileSync(new URL("overview/quick-voice/"+track.file,site))).digest("hex").slice(0,12);
  assert(track.file.endsWith("-"+fingerprint+".mp3"),track.file);
  assert.deepEqual([...new Set(quickFrames.map(({unit})=>unit.chapter.id))],
    library.chapters.filter(chapter=>chapter.eras).map(chapter=>chapter.id));
  const milestones={
    "pre-qin":["late-shang","zhou-west","zhou","jin-after"],
    "qin-han":["qin","chu-han-rivalry","western-han-founded","eastern-han-founded","three-kingdoms"],
    "wei-jin":["three-kingdoms","western-jin","yongjia","jiankang","northern-zhou-qi","sui"],
    "sui-tang-five":["sui","tang-established","tang-west","tang-retreat","five-dynasties","yanyun-transfer","song-before"],
    "song-liao-jin-yuan":["yanyun","kaifeng","jingkang","huai","mongol-rise","yuan-linan","dadu"],
    ming:["dadu","ming-beijing","later-jin-established","qing-established","qing-entry"],
    qing:["qing-south","nerchinsk","ili","amur","northwest","taiwan","wuchang-turn"],
    republic:["republic-formed","wartime-control","postwar-surrender","civil-war-advance","strait"],
    modern:["strait","postwar-islands-ports","today","estuary-hong-kong","estuary"],
  };
  for (const [era,maps] of Object.entries(milestones)) {
    const sequence=quickFrames.filter(({unit})=>unit.chapter.id===era).flatMap(({shot})=>[shot.map,shot.next_map]);
    let position=-1;
    for (const map of maps) {
      position=sequence.indexOf(map,position+1);
      assert(position>=0,era+" 速览缺少或跳过 "+map);
    }
  }
  assert(quickFrames.some(({shot})=>shot.contextMap?.principal==="qinBattle" && shot.heading.includes("前秦")));
  let elapsed=0;
  for(const {unit,order,shot,recordedAs} of quickFrames) {
    const audio=quickTiming.shots.get(voiceKey(unit.key,order));
    assert.equal(audio.start,elapsed,shot.heading);
    elapsed+=audio.length;
    assert.deepEqual(audio.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    if (recordedAs) assert.deepEqual(audio.cues,timing.shots.get(voiceKey(recordedAs.key,recordedAs.shot)).cues);
    for (const id of [shot.map,shot.next_map].filter(Boolean)) assert(cues.has(id),id);
    if (shot.next_map) assert(audio.cues.some(({text})=>text.includes(shot.cutCue)),shot.heading);
    for (const action of shot.actions) {
      for (const id of [action.place,action.from,action.to,...(action.places||[]),...(action.paths?.flat()||[])].filter(Boolean)) {
        assert(actionPlaceExists(shot,action,id),shot.heading+" "+id);
      }
      if(action.cue) assert(audio.cues.some(({text})=>text.includes(action.cue)),shot.heading+" "+action.cue);
      assert(cueStart(action,audio.cues,shot.cueWithinLine)<audio.length,shot.heading);
    }
    for(const [id] of shot.related || []) assert(library.byStory.has(id),id);
  }
  console.log("历史主线速览校验通过："+quickFrames.length+" 幕，"+(elapsed/1000).toFixed(1)+" 秒，九个时代和图音提示完整。");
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
{
  const prior="emotion-horizon-sichuan-army", id="emotion-v4-tong-zhao-nanyuan", next="guard-modern-sihang";
  const frames=storyBranch(library,spine,id).frames;
  const from=storyBranch(library,spine,prior).frames.at(-1), to=storyBranch(library,spine,next).frames[0];
  const audio=({order},key)=>episodeAudio.shots.get(voiceKey(key,order));
  assert.equal(library.nextStory.get(prior).story_id,id);
  assert.equal(from.shot.listenNext,id);
  assert.equal(library.nextStory.get(id).story_id,next);
  assert.equal(frames.at(-1).shot.listenNext,next);
  for(const [a,b] of [[audio(from,prior),audio(frames[0],id)],[audio(frames.at(-1),id),audio(to,next)]]){
    assert(a.track===b.track && a.start+a.length===b.start,id);
  }
  const stage={window:{}};
  runInNewContext(load("tour-nanyuan-stage.js"),stage);
  const states=new Set();
  const characters=new Set();
  const paths=[];
  for(const frame of frames){
    const {shot}=frame;
    const record=audio(frame,id);
    assert.deepEqual(record.cues.map(({kind,text})=>({kind,text})),shot.spoken,shot.heading);
    for(const action of shot.actions){
      for(const cue of [action.cue,action.until].filter(Boolean)){
        assert(record.cues.some(line=>line.text.includes(cue)),cue);
        assert(cueStart({cue},record.cues)<record.length,cue);
      }
      for(const place of [action.place,...(action.paths?.flat()||[]),...(action.avoidPlaces||[])].filter(Boolean)){
        assert(actionPlaceExists(shot,action,place),place);
      }
      if(action.type==="nanyuan-visual"){
        assert(stage.window.tourNanyuanStage.cards[action.state],action.state);
        states.add(action.state);
      }
      if(action.type==="character"){
        assert(shot.characterArt.roles.includes(action.role),action.name);
        characters.add(action.name);
      }
      if(action.paths){
        assert(action.approximate && action.arrow,action.cue);
        paths.push(action.paths[0].join(","));
      }
    }
  }
  assert.deepEqual([...states],Object.keys(stage.window.tourNanyuanStage.cards));
  assert.deepEqual([...characters],["佟麟阁","军训团学员","赵登禹","乔德林"]);
  assert.deepEqual(paths,["tuanhe,nanyuan","nanyuan,southCity","nanyuan,dahongmen,southCity","beiping,baoding"]);
}

const manuscript=guide.join("\n");
const target=new URL("guide-script.md",import.meta.url);
if(process.argv.includes("--write-guide"))writeFileSync(target,manuscript);
else assert(readFileSync(target,"utf8").replace(/\r\n/gu,"\n")===manuscript,"讲述稿需要刷新");
console.log("地图主线校验通过：9 个时代、"+spine.groups.length+" 个主题、"+spine.frames.length+" 个讲述画面、252 条故事支线。");
