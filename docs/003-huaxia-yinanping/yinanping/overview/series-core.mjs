import {hasDirector} from "./episode-directors.mjs";
import {indexStories} from "./series-catalog.mjs";
import {clamp,unitAt} from "./timeline.mjs";
import {themes} from "./series-themes.mjs";
import {voiceKey} from "./series-voice.mjs";
import {editYizhou,yizhouId} from "./yizhou-episode.mjs";
import {scenePeople} from "./spine-context.mjs";

const motifs={
  guard:["last-stand","home-and-country","treachery-collapse","loyalty-injustice"],
  travel:["exile-and-return","far-from-home","waiting","unfulfilled"],
  writing:["cultural-flame","friendship","true-affection"],
};
export const marks={
  guard:{label:"守",color:"#a04531"},
  travel:{label:"行",color:"#396b65"},
  writing:{label:"文",color:"#775336"},
  life:{label:"生",color:"#607145"},
};
export const statusText={
  route:"行进", siege:"围困", retreat:"退守", cutoff:"隔绝", point:"故事",
};
export const evidenceText={legend:"传说",literature:"文学"};
export const bounds=[63,2,150,63];
export const offMap=([lon,lat])=>lon<bounds[0]||lat<bounds[1]||lon>bounds[2]||lat>bounds[3];
export const yearText=story=>story.intro.split("，",1)[0];
export const summary=story=>story.intro.slice(story.intro.indexOf("：")+1);
export const storyLink=story=>"index.html#emotion-story-"+encodeURIComponent(story.story_id);
const reading=(text,min,max)=>clamp(1000+Array.from(text).length*210,min,max);
const mapShot=(map,camera={},actions=[])=>({map,camera,actions});
const placeDot=story=>({story,place:story.event_place});

function marker(story) {
  if(story.dynamic_type==="route"||story.dynamic_type==="retreat")return "travel";
  if(story.dynamic_type==="cutoff"||story.dynamic_type==="siege")return "guard";
  if(story.motifs.includes("cultural-flame"))return "writing";
  for(const [name,tags] of Object.entries(motifs)){
    if(tags.some(tag=>story.motifs.includes(tag)))return name;
  }
  return "life";
}

function basicShot(story) {
  const route=story.route;
  const place=story.event_place;
  const scene={places:{event:place}};
  const actions=[{type:"light",places:["event"]}];
  if(route) {
    const {start,end}=route;
    Object.assign(scene.places,{start,end});
    if(!start.off_map&&!end.off_map){
      actions.unshift({type:"route",paths:[["start","end"]],approximate:true});
      actions[1]={type:"light",places:["start","end"]};
    }
  }
  if(story.dynamic_type==="siege")actions.unshift({type:"route",rings:["event"]});
  if(story.dynamic_type==="cutoff"&&!place.off_map)actions.unshift({type:"shade",opacity:.43});
  const visible=Object.values(scene.places).filter(p=>!p.off_map);
  const pair=visible.length>1?visible.slice(-2):null;
  const [x,y]=pair?pair[0].coords.map((v,i)=>(v+pair[1].coords[i])/2):place.coords;
  const span=pair?Math.max(...pair[0].coords.map((v,i)=>Math.abs(v-pair[1].coords[i]))):0;
  const cam=place.off_map?{}:{center:[x,y],zoom:span?clamp(50/span,1.2,4.8):3.1};
  return {...mapShot(story.map_id,cam,place.off_map?[]:actions),narration:summary(story),scene};
}

function sceneShots(scene,story) {
  return scene.shots.map((shot,index)=>{
    const narration=shot.narration.replace(/\s*[（(]015[）)]/gu,"");
    const motion=shot.actions.some(action=>action.type==="route"||action.type==="break");
    const quote=shot.actions.some(action=>action.type==="float"&&action.voice)?story.quote:null;
    return {...shot,narration,quote,scene,
      people:scenePeople[story.story_id]?.[index+1],
      time:reading(narration, motion?3750:2950,6200)+(quote?1400:0),
    };
  });
}

function episodeShots(story, featureShots, hasScreenplay, director) {
  if (director) return director.draw(story);
  const {opening,action,outcome,memory}=story.episode;
  const place=story.event_place;
  const focus=place.off_map?{}:{center:place.coords,zoom:3.2};
  const anchor=mapShot(story.map_id,focus,place.off_map?[]:[{type:"light",places:["event"]}]);
  const scene={places:{event:place}};
  const framing=(phase,narration)=>({...anchor,scene,phase,narration,time:reading(narration,3500,11000)});
  const body=featureShots.map((shot,originalOrder)=>({
    ...shot,originalOrder,phase:"action",
    ...(hasScreenplay?{}:{narration:action,time:reading(action,3500,10500)}),
  }));
  const episode=[
    framing("opening",opening),
    ...body,
    {...framing("aftermath",outcome+memory),outcome,memory},
  ];
  return story.story_id===yizhouId?editYizhou(episode,story):episode;
}

export function buildSeries(definition,stops,scenes,catalog,voice,{episodes=true,directors=new Map()}={}) {
  const {entries,indexed,ordered}=indexStories(stops,scenes,catalog,episodes);
  for(const story of ordered)story.mark=marker(story);
  const nextStory=new Map(ordered.slice(0,-1).map((story,index)=>[story.story_id,ordered[index+1]]));
  const chapters=definition.chapters;
  const units=[],frames=[],byStory=new Map();
  let duration=0;
  function add(unit,shots) {
    unit.start=duration;
    unit.index=units.length;
    unit.frames=shots.map((shot,i)=>{
      const recording=voice?.shots.get(voiceKey(unit.key,i));
      if(voice&&(!recording||recording.start+recording.track.start!==duration)){
        throw new Error("画面缺少对应配音或时间错位："+unit.key+"/"+i);
      }
      const frame={unit,shot,start:duration,end:duration+(recording?.length??shot.time),
        order:i,index:frames.length,recording};
      duration=frame.end;
      frames.push(frame);
      return frame;
    });
    unit.end=duration;
    units.push(unit);
    if(unit.story)byStory.set(unit.story.story_id,unit);
  }
  const prologue=chapters[0],epilogue=chapters.at(-1);
  const chronology=[...indexed].sort((a,b)=>a.year-b.year||a.order-b.order);
  add({key:prologue.id,kind:"prologue",chapter:prologue,dots:chronology.map(placeDot)},
    [{...mapShot("today"),time:6800}]);
  for(const chapter of chapters.filter(chapter=>chapter.eras)){
    const stories=ordered.filter(story=>story.chapter_id===chapter.id);
    const byAnchor=new Map(themes[chapter.id].map(([id,title,line])=>[id,{title,line}]));
    const maps=[...(chapter.lead_in_map?[chapter.lead_in_map]:[]),...chapter.maps];
    add({key:chapter.id,kind:"background",chapter,dots:[]},[
      {...mapShot(maps[0]),time:6900},
    ]);
    let theme,previous=null,seen=[];
    for(const story of stories){
      if(byAnchor.has(story.story_id)){
        theme=byAnchor.get(story.story_id);
        add({key:story.story_id+"-thread",kind:"thread",chapter,theme,dots:[...seen]},
          [{...mapShot(story.map_id),time:reading(theme.line,4500,6900)}]);
      }
      if(!theme)throw new Error("本段缺少开场线索："+chapter.id);
      const scene=entries.get(story.story_id);
      const featureShots=scene?sceneShots(scene,story):[basicShot(story)];
      if(!scene)featureShots[0].time=reading(featureShots[0].narration,3350,5100);
      const director=directors.get(story.story_id);
      const caseTitle=director?.title;
      const unit={key:story.story_id,kind:"story",chapter,theme,story,previous,featureShots,caseTitle,hasScreenplay:Boolean(scene),dots:[...seen]};
        // Browser startup leaves the non-featured episodes unexpanded.
      const shots=!episodes?featureShots:!director&&hasDirector(story.story_id)?[]:
        episodeShots(story,featureShots,unit.hasScreenplay,director);
      add(unit,shots);
      if(!story.supplemental)seen.push(placeDot(story));
      previous=story;
    }
    add({key:chapter.id+"-end",kind:"closing",chapter,theme,dots:seen},
      [{...mapShot(maps.at(-1)),time:5000}]);
  }
  add({key:epilogue.id,kind:"epilogue",chapter:epilogue,
    dots:indexed.flatMap(story=>story.visit.map(place=>({story,place:{...place,off_map:offMap(place.coords)}})))},
    [{...mapShot("today"),time:7000}]);
  if(voice&&(duration!==voice.duration||frames.length!==voice.shots.size))throw new Error("配音与画面数量不一致");
  return {chapters,ordered,units,frames,byStory,nextStory,duration};
}

export function setStoryDirector(library,id,director) {
  if (!director) return;
  const unit=library.byStory.get(id);
  let time=unit.start;
  unit.caseTitle=director.title;
  unit.frames=episodeShots(unit.story,unit.featureShots,unit.hasScreenplay,director).map((shot,order)=>{
    const start=time;
    time+=shot.time;
    return {unit,shot,order,start,end:time};
  });
  unit.end=time;
}

export function frameAt(series,time) {
  return unitAt(series.frames,clamp(time,0,series.duration-1)).unit;
}
