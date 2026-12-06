import {clamp} from "./timeline.mjs";
import {moments,openings} from "./spine-script.mjs";
import {contexts,openingPeople,handoffPeople} from "./spine-context.mjs";
import {eraNarration,introLine,outroLine,storytelling} from "./spine-storytelling.mjs";
import {hexiHandoff,yizhouId} from "./yizhou-episode.mjs";
import {biganHandoff,biganId} from "./bigan-episode.mjs";
import {wuZixuId} from "./wu-zixu-episode.mjs";
import {shangYangId} from "./shang-yang-episode.mjs";
import {peoplePlacements} from "./spine-people.mjs";

const READ=(line,min,max)=>clamp(1200+[...line].length*145,min,max);
const dot=story=>({story,place:story.event_place});

const namedPlaces={
  "emotion-hero-wu-zixu":["wu","yue","qi"],
  "civilian-qin-family-letter":["huaiyang","anlu"],
  "emotion-fl-yuan-guangting":["changan","yizhou","beiting","anxi"],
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
    map:maps[0],next_map:group.id===yizhouId?null:maps[1],cutAfter:3500,
    physical_map:group.id===yizhouId,
    lensPlaces:group.id===yizhouId?["changan","longyou","hexi","dunhuang","yizhou"]:undefined,
    caption:group.id===yizhouId?"灰线 · 后来受阻的旧路走向示意":"",
    camera:coords.length?{center:limits.map(([a,b])=>(a+b)/2),zoom:clamp(43/range,1,2.55)}:{},
    actions:[{type:"light",places:Object.keys(anchors),stagger:210}],
    scene:{places:group.id==="emotion-fl-yuan-guangting"?{...scenePlaces,...anchors}:anchors},narration:text,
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
      group.stories.push(unit.story);
      forStory.set(unit.key,group);
    }
  }
  return {groups,forStory};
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
    add({...original,opening},[{...original.frames[0].shot,narration:line,time:11500}]);
    const seen=[];
    for(const group of groups.filter(row=>row.chapter.id===chapter.id)){
      group.number=++number;
      const feature=library.byStory.get(group.story);
      if(!feature||forStory.get(feature.key)!==group)throw new Error("代表故事须在本主题内："+group.id);
      const pins=group.stories.map(dot);
      const nextDots=[...seen,...pins];
      const hexi=group.id===yizhouId;
      const bigan=group.id===biganId;
      const fullEpisode=[wuZixuId,shangYangId].includes(group.story);
      const overview=bigan||fullEpisode ? feature.frames[0].shot : overviewShot(group.maps,group,feature,hexi?"先看唐都长安。":group.narrative.lead,
        (hexi?feature.frames[0].shot:feature.featureShots[0]).scene?.places);
      if(!bigan&&!fullEpisode)overview.people=openingPeople[group.id];
      group.entry=add({key:group.id+"-map",kind:"guide",chapter,group,dots:pins},[overview]);
      const selected=group.shots.length?group.shots:[1];
      const chosen=selected.map(number=>feature.featureShots[number-1]);
      if(chosen.some(shot=>!shot))throw new Error("代表故事缺少分镜："+group.id);
      const directed=bigan ? feature.frames.slice(1) : fullEpisode ? feature.frames.slice(1,-1) : hexi ? feature.frames : null;
      add({...feature,kind:"feature",group,dots:nextDots},directed?directed.map(frame=>frame.shot):chosen.map((shot,i)=>({
        ...shot,narration:group.narrative.featureNarration?.[selected[i]]??shot.narration,
        time:Math.max(4700,shot.time),originalOrder:selected[i]-1,
      })));
      const memory=feature.story.episode.memory;
      const handoff={...overview,map:group.maps.at(-1),next_map:null,caption:"",narration:group.narrative.outcome,memory,
        people:handoffPeople[feature.key],
        time:READ(group.narrative.outcome+memory+group.link,8500,17500)};
      group.handoff=add({key:group.id+"-link",kind:"handoff",chapter,group,dots:pins},bigan?[biganHandoff()]:fullEpisode?[feature.frames.at(-1).shot]:hexi?
        hexiHandoff({...handoff,memory:undefined,physical_map:false},feature.frames[0].shot.scene):[handoff]);
      seen.push(...pins);
    }
    const originalEnd=library.units.find(unit=>unit.key===chapter.id+"-end");
    add({...originalEnd,opening,dots:seen},
      [{...originalEnd.frames[0].shot,narration:end,time:9500}]);
  }
  const end=library.units.at(-1);
  add(end,[{...end.frames[0].shot,narration:outroLine,time:11000}]);
  return {units,frames,duration,chapters:library.chapters,ordered:library.ordered,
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
