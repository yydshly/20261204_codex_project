import {clamp} from "./timeline.mjs";
import {moments,openings} from "./spine-script.mjs";
import {contexts,openingPeople,handoffPeople} from "./spine-context.mjs";
import {eraNarration,introLine,storytelling} from "./spine-storytelling.mjs";
import {hexiHandoff,yizhouId} from "./yizhou-episode.mjs";
import {luoyangId} from "./luoyang-episode.mjs";
import {liYuId} from "./li-yu-episode.mjs";
import {yangYeId} from "./yang-ye-episode.mjs";
import {chanzhouId} from "./chanzhou-episode.mjs";
import {fanEstateEpisode,fanEstateId} from "./fan-estate-episode.mjs?v=bi-sheng-1";
import {jingkangId,jingkangTitle,jingkangEpisode} from "./jingkang-episode.mjs";
import {zongZeId,zongZeTitle} from "./zong-ze-episode.mjs";
import {yueWithdrawalId} from "./yue-fei-withdrawal-episode.mjs";
import {diaoyuEpisode,diaoyuId,diaoyuTitle} from "./diaoyucheng-episode.mjs?v=4";
import {yashanId,yashanEpisode} from "./yashan-episode.mjs?v=linan-1";
import {wenTianxiangId,wenTianxiangEpisode} from "./wen-tianxiang-episode.mjs?v=heart-1";
import {huangDaopoId,huangDaopoEpisode} from "./huang-daopo-episode.mjs?v=quehua-1";
import {fangXiaoruId,fangTitle} from "./fang-xiaoru-episode.mjs";
import {yuQianId} from "./yu-qian-episode.mjs";
import {panJixunId} from "./pan-jixun-episode.mjs";
import {suzhouFiveId} from "./suzhou-five-episode.mjs";
import {xuJingwenId} from "./xu-jingwen-episode.mjs";
import {jiangyinId} from "./jiangyin-episode.mjs";
import {daiMingshiId} from "./dai-mingshi-episode.mjs";
import {guanChenId,guanChenEpisode} from "./guan-chen-episode.mjs";
import {linJueminId} from "./lin-juemin-episode.mjs";
import {songJiaorenId} from "./song-jiaoren-episode.mjs";
import {palaceRelicsId} from "./palace-relics-episode.mjs";
import {liandaId,liandaEpisode} from "./lianda-episode.mjs";
import {lisbonMaruId,lisbonMaruEpisode} from "./lisbon-maru-episode.mjs?v=dai-anlan-3";
import {dachenId} from "./dachen-episode.mjs";
import {dengJiaxianId,dengJiaxianEpisode} from "./deng-jiaxian-episode.mjs?v=duguima-1";
import {veteransReturnId} from "./veterans-return-episode.mjs";
import {zhangGuimeiId} from "./zhang-guimei-episode.mjs";
import {yingxiuId} from "./yingxiu-episode.mjs";
import {huangDanianId} from "./huang-danian-episode.mjs";
import {epilogueFrames} from "./epilogue.mjs";
import {zhengXiaEpisode,zhengXiaId} from "./zheng-xia-episode.mjs?v=wang-fu-1";
import {biganHandoff,biganId} from "./bigan-episode.mjs";
import {wuZixuId} from "./wu-zixu-episode.mjs";
import {shangYangId} from "./shang-yang-episode.mjs";
import {liMuId} from "./li-mu-episode.mjs";
import {qinLetterEpisode,qinLetterId} from "./qin-letter-episode.mjs?v=liye";
import {suiyangEpisode,suiyangId} from "./anshi-cities-episode.mjs";
import {xuanzangId} from "./xuanzang-episode.mjs";
import {liuYuId} from "./liu-yu-episode.mjs";
import {zuTiId,zuTiEpisode} from "./zu-ti-episode.mjs";
import {jiKangEpisode,jiKangId} from "./ji-kang-episode.mjs";
import {gengGongId} from "./geng-gong-episode.mjs";
import {suWuLiLingEpisode,suWuLiLingId} from "./su-wu-li-ling-episode.mjs?v=sima-qian";
import {peoplePlacements} from "./spine-people.mjs";
import {preQinOpening} from "./pre-qin-opening.mjs";
import {preQinTraditions,traditionsKey} from "./pre-qin-traditions.mjs";

const READ=(line,min,max)=>clamp(1200+[...line].length*145,min,max);
const dot=story=>({story,place:story.event_place});

const namedPlaces={
  "emotion-hero-wu-zixu":["wu","yue","qi"],
  "civilian-qin-family-letter":["huaiyang","anlu"],
  "city-changshan":["suiyang","linhuai"],
  "emotion-ed-bazi-army":["yancheng","hanshui"],
  "emotion-fl-yu-jie":["linan","leizhou","yashan"],
};

function overviewShot(maps,group,feature,text,scenePlaces) {
  const sample=[group.stories[0],feature.story,group.stories.at(-1)];
  const named=(namedPlaces[group.id]||[]).flatMap(key=>scenePlaces?.[key]?[[key,scenePlaces[key]]]:[]);
  const pins=[...new Set(sample)].filter(story=>!story.event_place.off_map)
    .map(story=>[story.story_id,story.event_place]);
  const anchors=Object.fromEntries(named.length?named:pins.filter(([,place],i)=>pins.findIndex(([,other])=>other.name===place.name)===i));
  const coords=Object.values(anchors).map(place=>place.coords);
  const limits=[0,1].map(axis=>{
    const extent=coords.map(point=>point[axis]);
    return [Math.min(...extent),Math.max(...extent)];
  });
  const range=Math.max(...limits.map(([a,b])=>b-a));
  return {
    map:maps[0],next_map:maps[1],cutAfter:3500,
    camera:coords.length?{center:limits.map(([a,b])=>(a+b)/2),zoom:clamp(43/range,1,2.55)}:{},
    actions:[{type:"light",places:Object.keys(anchors),stagger:210}],
    scene:{places:anchors},narration:text,
    time:READ(text,7200,13100),
  };
}

function split(library) {
  const groups=[],forStory=new Map();
  let group;
  for(const unit of library.units){
    if(unit.kind==="thread"){
      const id=unit.key.slice(0,-"-thread".length);
      const plan=moments[id];
      const context=contexts[id];
      const narrative=storytelling[id];
      if(!plan||!context||!narrative)throw new Error("主题缺少地图讲述或前情："+id);
      group={...plan,id,context,narrative,chapter:unit.chapter,theme:unit.theme,stories:[]};
      groups.push(group);
    }else if(unit.story){
      if(!unit.story.supplemental)group.stories.push(unit.story);
      forStory.set(unit.key,group);
    }
  }
  for(const group of groups)group.stories.sort((a,b)=>a.order-b.order);
  return {groups,forStory};
}

const followupsByStory = {
  [luoyangId]:[liYuId],[yangYeId]:[chanzhouId],[fanEstateId]:[zhengXiaId],
  [wenTianxiangId]:[huangDaopoId],[zhangGuimeiId]:[yingxiuId,huangDanianId],
};

export function spineEpisodeIds() {
  return [...Object.values(moments).map(moment=>moment.story),zongZeId,diaoyuId,fangXiaoruId,
    ...Object.values(followupsByStory).flat()];
}

export function buildSpine(library) {
  const {groups,forStory}=split(library);
  const units=[],frames=[];
  let duration=0;
  function add(unit,shots) {
    const info={...unit,index:units.length,start:duration};
    info.frames=shots.map((script,order)=>{
      const placement=peoplePlacements[info.key]?.[order+1];
      const shot=placement?{
        ...script,
        people:[...(script.people||[]),...placement.people],
        peopleNarration:placement.narration,
        sources:[...(script.sources||[]),...placement.sources],
        actions:[...script.actions,...placement.actions],
      }:script;
      const frame={unit:info,order,index:frames.length,start:duration,end:duration+shot.time,shot};
      frames.push(frame);
      duration=frame.end;
      return frame;
    });
    info.end=duration;
    units.push(info);
    return info;
  }
  const intro=library.units[0];
  add(intro,[{...intro.frames[0].shot,narration:introLine,time:9500}]);
  let number=0;
  for(const chapter of library.chapters.filter(chapter=>chapter.eras)){
    const original=library.units.find(unit=>unit.key===chapter.id);
    const [line,end]=eraNarration[chapter.id];
    const opening={title:openings[chapter.id].title,line,end};
    const mapOpening=chapter.id==="pre-qin"?preQinOpening:chapter.id==="ming"?{map:"dadu"}:{};
    add({...original,opening},[{...original.frames[0].shot,...mapOpening,narration:line,time:11500}]);
    const seen=[];
    for(const group of groups.filter(row=>row.chapter.id===chapter.id)){
      group.number=++number;
      const feature=library.byStory.get(group.story);
      if(!feature||forStory.get(feature.key)!==group)throw new Error("代表故事须在本主题内："+group.id);
      const pins=group.stories.map(dot);
      const nextDots=[...seen,...pins];
      if(group.id==="emotion-ed-bazi-army"){
        const {story}=library.byStory.get("li-qingzhao-jinshi");
        const keeper=library.byStory.get(zongZeId);
        group.preludes=[
          add({key:jingkangId,kind:"feature",chapter,group,story,dots:pins,storyModule:true,
            caseTitle:jingkangTitle,readLabel:"读李清照的故事 →"},jingkangEpisode()),
          add({...keeper,kind:"feature",group,dots:pins,storyModule:true,caseTitle:zongZeTitle},
            keeper.frames.map(frame=>frame.shot)),
        ];
      }
      if(group.id==="emotion-fl-yu-jie"){
        const fortress=library.byStory.get(diaoyuId);
        group.preludes=[add({...fortress,kind:"feature",group,dots:pins,storyModule:true,caseTitle:diaoyuTitle},
          diaoyuEpisode(fortress.story.quote))];
      }
      if(group.id===fangXiaoruId){
        const predecessor=library.byStory.get(fangXiaoruId);
        group.preludes=[add({...predecessor,kind:"feature",group,dots:pins,storyModule:true,caseTitle:fangTitle},
          predecessor.frames.map(frame=>frame.shot))];
      }
      const hexi=group.id===yizhouId;
      const bigan=group.id===biganId;
      const fullEpisode=[wuZixuId,shangYangId,liMuId,qinLetterId,suWuLiLingId,gengGongId,jiKangId,zuTiId,liuYuId,xuanzangId,suiyangId,luoyangId,yangYeId,fanEstateId,yueWithdrawalId,yashanId,wenTianxiangId,yuQianId,panJixunId,suzhouFiveId,xuJingwenId,jiangyinId,daiMingshiId,guanChenId,linJueminId,songJiaorenId,palaceRelicsId,liandaId,lisbonMaruId,dachenId,dengJiaxianId,veteransReturnId,zhangGuimeiId].includes(group.story);
      const suiyangGuide=group.story===suiyangId ? suiyangEpisode({chronological:false}) : null;
      const chronologicalOpening=group.story===fanEstateId ? fanEstateEpisode()[0] :
        group.story===yashanId ? yashanEpisode()[0] : suiyangGuide?.[0] ?? feature.frames[0].shot;
      const overview=bigan||fullEpisode||hexi ? chronologicalOpening : overviewShot(group.maps,group,feature,group.narrative.lead,
        feature.featureShots[0].scene?.places);
      if(!bigan&&!fullEpisode&&!hexi)overview.people=openingPeople[group.id];
      group.entry=add({key:group.id+"-map",kind:"guide",chapter,group,dots:pins},[overview]);
      const selected=group.shots.length?group.shots:[1];
      const chosen=selected.map(number=>feature.featureShots[number-1]);
      if(chosen.some(shot=>!shot))throw new Error("代表故事缺少分镜："+group.id);
      const directed=bigan||hexi ? feature.frames.slice(1) : fullEpisode ? feature.frames.slice(1,-1) : null;
      add({...feature,kind:"feature",group,dots:nextDots},directed?directed.map(frame=>frame.shot):chosen.map((shot,i)=>({
        ...shot,narration:group.narrative.featureNarration?.[selected[i]]??shot.narration,
        time:Math.max(4700,shot.time),originalOrder:selected[i]-1,
      })));
      const memory=feature.story.episode.memory;
      const handoff={...overview,map:group.maps.at(-1),next_map:null,caption:"",narration:group.narrative.outcome,memory,
        people:handoffPeople[feature.key],
        time:READ(group.narrative.outcome+memory+group.link,8500,17500)};
      const chronologicalEnd=feature.frames.at(-1).shot;
      const guideEnd=group.story===lisbonMaruId ? lisbonMaruEpisode(feature.story.quote,{chronological:false}).at(-1) :
        group.story===liandaId ? liandaEpisode(feature.story.quote,{chronological:false}).at(-1) :
        group.story===qinLetterId ? qinLetterEpisode({chronological:false}).at(-1) :
        group.story===suWuLiLingId ? suWuLiLingEpisode({chronological:false}).at(-1) :
        group.story===jiKangId ? jiKangEpisode(feature.story.quote,{chronological:false}).at(-1) :
        group.story===zuTiId ? zuTiEpisode().at(-1) :
        group.story===wenTianxiangId ? wenTianxiangEpisode(feature.story.quote).at(-1) :
        group.story===guanChenId ? guanChenEpisode(feature.story.quote,{chronological:false}).at(-1) :
        group.story===dengJiaxianId ? dengJiaxianEpisode(feature.story.quote,{chronological:false}).at(-1) : suiyangGuide?.at(-1) ?? chronologicalEnd;
      group.handoff=add({key:group.id+"-link",kind:"handoff",chapter,group,dots:pins},bigan?[biganHandoff()]:fullEpisode?[guideEnd]:hexi?
        hexiHandoff({...handoff,memory:undefined,mapGuide:undefined,physical_map:false},feature.frames[0].shot.scene):[handoff]);
      const nextStories=followupsByStory[group.story] || [];
      for(const nextStory of nextStories){
        const followup=library.byStory.get(nextStory);
        const shots=nextStory===zhengXiaId ? zhengXiaEpisode() :
          nextStory===huangDaopoId ? huangDaopoEpisode(followup.story.quote) : followup.frames.map(frame=>frame.shot);
        add({...followup,kind:"feature",group,dots:nextDots,storyModule:true},shots);
      }
      seen.push(...pins);
    }
    if(chapter.id==="pre-qin")add({key:traditionsKey,kind:"tradition",chapter},[preQinTraditions(library)]);
    if(chapter.id==="modern")continue;
    const originalEnd=library.units.find(unit=>unit.key===chapter.id+"-end");
    const closing=originalEnd.frames[0].shot;
    const map=units.at(-1).storyModule ? units.at(-1).frames.at(-1).shot.map : closing.map;
    add({...originalEnd,opening,dots:seen},[{...closing,map,narration:end,time:9500}]);
  }
  const end=library.units.at(-1);
  add(end,epilogueFrames());
  return {units,frames,duration,chapters:library.chapters,
    ordered:library.ordered.filter(story=>!story.supplemental).sort((a,b)=>a.order-b.order),
    byStory:library.byStory,groups,forStory};
}

export function storyBranch(library,guide,id) {
  const story=library.byStory.get(id);
  const group=guide.forStory.get(id);
  const unit={...story,group,dots:group.stories.map(dot),start:0,index:0};
  unit.frames=story.frames.map((frame,index)=>({...frame,unit,index,
    start:frame.start-story.start,end:frame.end-story.start}));
  unit.end=story.end-story.start;
  return {frames:unit.frames,duration:unit.end};
}
