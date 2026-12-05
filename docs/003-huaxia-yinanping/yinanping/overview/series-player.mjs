import {createMap} from "../tour/map.mjs";
import {request} from "../tour/archive.mjs";
import {clamp} from "./timeline.mjs";
import {buildSeries,evidenceText,frameAt,marks,statusText,storyLink,summary,yearText} from "./series.mjs";
import {yashanPassage} from "./travel.mjs";
import {voiceTiming} from "./series-voice.mjs";
import {voicePlayer} from "./series-audio.mjs";
import {buildSpine,storyBranch} from "./spine.mjs";
import {returnRoutes} from "./spine-script.mjs";

const get=id=>document.getElementById(id);
const canvas=get("map"), sheet=get("sheet"), copy=get("copy"), mapCaption=get("atlas-caption");
const query=new URLSearchParams(location.search);
const guided=query.get("mode")!=="stories";
const reduced=matchMedia("(prefers-reduced-motion: reduce)");
const asset=(file)=>Object.assign(new Image(),{src:new URL(file,import.meta.url).href});
const textures={
  paper:asset("../assets/tour/xuan-paper.webp"), sea:asset("../assets/tour/ink-sea.webp"),
  walk:asset("stage/role-soldier.webp"), traveler:asset("stage/role-scholar.webp"),
  woman:asset("stage/role-woman.webp"),
  ship:asset("stage/scenery-ferry.webp"), letter:asset("stage/prop-letter.webp"),
};
const [definition,stops,sceneData,catalog,coast,manifest]=await Promise.all([
  request("data/tour/tour-chapters.json"),request("data/tour/tour-stops.json"),
  request("data/tour/tour-scenes.json"),request("overview/catalog.json"),
  request("data/tour/tour-near-coast.json"),
  guided?null:request("overview/voice/manifest.json").catch(()=>null),
]);
await Promise.all(Object.values(textures).map(image=>image.decode()));

const voice=manifest&&voiceTiming(manifest);
const library=buildSeries(definition,stops,sceneData.scenes,catalog,voice,{episodes:false});
const series=guided?buildSpine(library):library;
const map=createMap(canvas,coast,textures,true);
const controls={play:get("play"),back:get("back"),next:get("next"),seek:get("seek")};
const eras=new Map();
const charts=new Map(window.TERRITORY_GUIDE_SECTIONS.flatMap(section=>section.cues).map(cue=>[cue.id,cue]));
const regions={
  "pre-qin":["Western Zhou","Zhou","Qin","Chu","Han","Zhao","Wei","Yan","Qi"],
  "qin-han":["Qin","Qin Dynasty","Han","Han Dynasty","Western Han","Eastern Han"],
  "wei-jin":["Wei","Cao Wei","Jin","Western Jin","Eastern Jin","Liu Song","Northern Wei"],
  "sui-tang-five":["Sui","Sui Dynasty","Tang","Tang Dynasty","Southern Tang"],
  "song-liao-jin-yuan":["Northern Song","Southern Song","Yuan","Yuan Dynasty"],
  ming:["Ming","Ming Dynasty"],qing:["Qing","Qing Dynasty","Southern Ming"],
  republic:["Republic of China"],modern:["China"],
};
const graphics=new WeakMap();
let current, picture, time=0, raf=0, playing=false, requestId=0, branch=null;
const audio=voice&&voicePlayer(nextChapter,showVoiceFailure);
const activeTimeline=()=>branch?.timeline||series;

const node=(tag,text="",className="")=>{
  const el=document.createElement(tag);
  el.textContent=text;
  if(className)el.className=className;
  return el;
};
function button(text,callback,className=""){
  const el=node("button",text,className);
  el.type="button";
  el.onclick=callback;
  return el;
}
function readLink(story){
  const el=node("a","读全文 ↗","story-link");
  el.href=storyLink(story);
  return el;
}
function timeText(ms){
  const total=Math.ceil(ms/1000), sec=String(total%60).padStart(2,"0");
  return Math.floor(total/60)+":"+sec;
}
function mark(story){
  const key=story.mark;
  const el=node("span",marks[key].label,"kind kind-"+key);
  el.style.setProperty("--mark",marks[key].color);
  return el;
}

function movement(frame){
  const {unit,shot}=frame, {story}=unit;
  if(!story)return null;
  if(shot.actions.some(a=>a.type==="break"))return "隔绝";
  if(shot.actions.some(a=>a.type==="recede"))return "退守";
  if(shot.actions.some(a=>a.rings?.length))return "围困";
  if(shot.actions.some(a=>a.paths?.length&&!a.water&&!a.compact&&a.type==="route")){
    return story.dynamic_type==="retreat"?"退守":"行进";
  }
  if(shot.actions.some(a=>a.type==="shade"))return "停望";
  return statusText[story.dynamic_type]||"故事";
}
function travelType(frame){
  const {unit,shot}=frame;
  if(!unit.story)return null;
  if(unit.key==="guard-medieval-yashan"&&(shot.originalOrder??frame.order)===2)return "ship";
  if(/送信|把信|写信|家书|诏令|奏书/u.test(shot.narration))return "letter";
  if(/船队|坐船|乘船|水路|东渡|航海|渡江/u.test(shot.narration))return "ship";
  if(["republic","modern"].includes(unit.chapter.id))return "modern";
  const first=unit.story.people[0];
  if(first?.gender==="female")return "woman";
  if(["文人","学者","官员","僧道"].includes(first?.role))return "traveler";
  return "walk";
}
function stageShot(frame){
  const {shot,unit}=frame;
  if(unit.key!=="guard-medieval-yashan"||(shot.originalOrder??frame.order)!==2)return shot;
  const turns=yashanPassage(unit.story.event_place).slice(1,-1);
  const keys=turns.map((_,i)=>"offshore"+i);
  const places={...shot.scene.places,...Object.fromEntries(keys.map((key,i)=>[key,turns[i]]))};
  const actions=shot.actions.map(action=>action.type==="route"?
    {...action,paths:[["linan",...keys,"yashan"]]}:action);
  return {...shot,actions,scene:{...shot.scene,places}};
}
function routeGuide(shot){
  const route=shot.actions.find(action=>action.type==="route"&&action.paths?.length&&!action.water&&!action.compact);
  if(!route)return null;
  const points=route.paths[0].map(key=>shot.scene.places[key].coords);
  if(points.some(point=>!point))return null;
  const box=[0,1].map(axis=>{
    const values=points.map(point=>point[axis]);
    return [Math.min(...values),Math.max(...values)];
  });
  const span=Math.max(...box.map(([a,b])=>b-a));
  return {
    points,
    view:span<.7?shot.camera:{
      center:box.map(([a,b])=>(a+b)/2),zoom:Math.min(shot.camera.zoom,Math.max(1,47/span)),
    },
  };
}
function tracksFor(frame){
  const duration=frame.end-frame.start;
  const speech=frame.recording?.cues.filter(cue=>cue.kind==="narration");
  const opens=speech?.[0]?.start??550;
  const closes=speech?.at(-1)?.end??3650;
  return frame.shot.actions.map(action=>{
    if(action.type==="route"&&!action.water){
      return {start:Math.max(0,opens-270),end:Math.min(duration-170,closes+120)};
    }
    if(action.type==="break")return {start:Math.max(0,opens-100),end:Math.min(duration-170,closes)};
    return null;
  });
}
function asMap(frame) {
  if(graphics.has(frame))return graphics.get(frame);
  const {unit}=frame;
  const shot=stageShot(frame);
  const guide=routeGuide(shot);
  const type=travelType(frame);
  const party=type==="ship"&&unit.story.story_id==="guard-medieval-yashan"
    ? ["ship","ship","ship"]
    : unit.story?.story_id==="return-yue-fei-withdrawal"&&(shot.originalOrder??frame.order)===3
      ? ["walk","walk","woman"]:type?[type]:[];
  const data={
    kind:unit.story||unit.kind==="guide"?"shot":unit.kind,chapter:unit.chapter,
    shot:guide?{...shot,camera:guide.view}:shot,story:unit.story,dots:unit.dots,scene:shot.scene,
    hero:regions[unit.chapter.id],party,travelPath:guide?.points,tracks:tracksFor(frame),
  };
  graphics.set(frame,data);
  return data;
}
function renderPanel(frame) {
  const {unit,shot}=frame, {chapter,story,theme}=unit;
  const group=unit.group;
  document.querySelector(".atlas").dataset.layer=branch?"story":guided?"guide":"voice";
  get("era").textContent=chapter.eras?chapter.title+"  /  "+chapter.years:unit.kind==="prologue"?"序章":"尾声";
  get("counter").textContent=branch?"故事支线":group?"主线 "+group.number+" / "+series.groups.length:
    story?story.order+" / "+series.ordered.length:chapter.eras?chapter.story_count+" 篇":"";
  const title=(label)=>Object.assign(node("h1",label),{id:"scene-title"});
  const lead=(label)=>{
    const line=node("p",label,"line");
    line.dataset.reading=label;
    return line;
  };
  const pieces=[];
  if(unit.kind==="prologue"){
    pieces.push(title("沿地图看三千年"),
      lead(guided?"先看城、边界和道路怎么变，再看人在这些地方怎么守、怎么走、怎么把日子接下去。":chapter.line),
      node("p",guided?"9 个时代 · 34 个主题 · 252 篇故事":"先秦至当代 · 9 个时代 · 252 篇故事","story-meta"),
      node("p",guided?"沿主线走完一遍。想停下来时，可以从主题或地图标记进入故事，再回到原处。":chapter.caption,"aside"));
    pieces.push(button(guided?"从先秦开始引导 ›":"从先秦开始 ›",()=>{
      go(series.units[1].start);
      if(guided&&!playing)play();
    },"start"));
  }else if(unit.kind==="background"&&unit.opening){
    pieces.push(node("p",chapter.title+" · 时代开场","tagline"),title(unit.opening.title),lead(unit.opening.line));
  }else if(unit.kind==="guide"){
    pieces.push(node("p",group.theme.title+" · 看地图","tagline"),title(group.title),lead(shot.narration));
  }else if(unit.kind==="handoff"){
    pieces.push(node("p",group.theme.title+" · 回到地图","tagline"),title(group.title),lead(group.turn),
      node("p",group.link,"leading-next"));
  }else if(unit.kind==="background"){
    pieces.push(title(chapter.title));
    const list=node("dl","","context");
    for(const [key,label] of [["realm","天下"],["society","社会"],["situation","局势"]]){
      const detail=node("dd",chapter.background[key]);
      detail.dataset.speech=key;
      list.append(node("dt",label),detail);
    }
    pieces.push(list);
  }else if(unit.kind==="thread"){
    pieces.push(node("p","时代线索","tagline"),title(theme.title),lead(theme.line));
  }else if(unit.kind==="closing"||unit.kind==="epilogue"){
    pieces.push(title(unit.kind==="closing"?chapter.title+" · 收尾":"循迹至今"),
      lead(unit.opening?.end||chapter.closing||chapter.line));
    if(unit.kind==="epilogue")pieces.push(node("p",guided
      ?"从城池、渡口和家书一路走来，故事最终落在今天还能辨认的地方。点击标记，查看纪念地、参访线索与全文。"
      :"点击地图标记，查看故事留下的纪念地与参访线索。","aside"));
    if(unit.kind==="epilogue"&&guided){
      pieces.push(button("按主题回看 ›",revisitMenu,"start"));
    }
  }else {
    const meta=node("p","","story-meta");
    const shotYear=shot.narration.match(/^(?:约\s*)?(?:前\s*)?\d{2,4}\s*年/u)?.[0];
    meta.append(mark(story));
    if(shotYear||unit.frames.length===1)meta.append(node("span",shotYear||yearText(story)));
    if(unit.frames.length===1)meta.append(node("span",story.event_place.name));
    if(evidenceText[story.evidence])meta.append(node("span",evidenceText[story.evidence],"evidence-tag"));
    const label=group?group.theme.title+" · "+(branch?"故事支线":"代表故事"):theme.title;
    pieces.push(node("p",label,"tagline"),title(story.shortName),meta,lead(shot.narration));
    if(unit.frames.length>1){
      const row=node("div","","beats");
      row.setAttribute("aria-label","故事分镜");
      unit.frames.forEach((beat,i)=>{
        const select=button(String(i+1),()=>go(beat.start));
        select.setAttribute("aria-label","第 "+(i+1)+" 镜");
        if(beat===frame)select.setAttribute("aria-current","step");
        row.append(select);
      });
      pieces.push(row);
    }
    if(shot.quote){
      const quote=node("figure","","voice");
      quote.dataset.speech="quote";
      quote.append(node("blockquote","「"+shot.quote.text+"」"),node("figcaption",shot.quote.by));
      pieces.push(quote);
    }
    if(!shot.quote&&unit.frames.length>1&&story.people.length){
      const people=node("p","","cast-list");
      people.setAttribute("aria-label","篇目人物");
      people.append(...story.people.slice(0,3).map(person=>node("span",person.name)));
      pieces.push(people);
    }
  }
  copy.replaceChildren(...pieces);
  get("return-guide").hidden=!branch;
  const more=get("more-story");
  more.hidden=!(guided&&group&&!branch);
  if(!more.hidden)more.textContent=unit.kind==="feature"?"展开完整故事":"看代表故事";
  get("read-story").hidden=!story;
  if(story)get("read-story").href=storyLink(story);
  get("catalog").textContent=group?"本主题 · "+group.stories.length+" 篇":
    chapter.eras?"本时代故事":"查找故事";
  const outside=get("off-map");
  outside.hidden=!story?.event_place.off_map;
  if(!outside.hidden)outside.textContent=story.event_place.name+" ↗";
  canvas.dataset.map=shot.map;
  canvas.dataset.motion=movement(frame)||"";
  const printed=shot.caption||((story?.route&&!story.event_place.off_map)?"路线大致示意":"");
  mapCaption.replaceChildren();
  if(printed)mapCaption.append(node("span",printed));
  const state=movement(frame);
  if(state&&state!=="故事")mapCaption.append(node("strong",state));
  for(const [chapterId,control] of eras){
    if(chapterId===chapter.id)control.setAttribute("aria-current","step");
    else control.removeAttribute("aria-current");
  }
}

function syncCaptions(frame,passed,read=playing){
  const cue=read?frame.recording?.cues.find(line=>passed>=line.start&&passed<line.end):null;
  const mark=cue?.kind||"";
  if(copy.dataset.speaking!==mark)copy.dataset.speaking=mark;
  const line=copy.querySelector("[data-reading]");
  if(!line)return;
  const sent=cue?.kind==="narration"&&frame.unit.frames.length>1?cue.text:line.dataset.reading;
  if(line.textContent!==sent)line.textContent=sent;
}

function display(at,originFrame=null,elapsed=null,read=playing){
  const timeline=activeTimeline();
  time=clamp(at,0,timeline.duration-1);
  const frame=frameAt(timeline,time);
  if(frame!==current)renderPanel(frame);
  current=frame;
  const prior=originFrame||timeline.frames[frame.index-1]||frame;
  const model=asMap(frame);
  const passed=elapsed??time-frame.start;
  const cutAfter=frame.shot.cutAfter??1400;
  const nextMap=passed>=cutAfter?frame.shot.next_map:null;
  picture=nextMap
    ? map.draw({...model,shot:{...model.shot,map:nextMap}},model,passed,model.tracks,!reduced.matches,passed-cutAfter)
    : map.draw(model,asMap(prior),passed,model.tracks,!reduced.matches);
  canvas.dataset.map=picture.chart.id;
  if(guided&&!branch&&!frame.unit.story){
    const label=nextMap&&frame.shot.afterCaption?frame.shot.afterCaption:picture.chart.label;
    let stamp=mapCaption.querySelector(".chart-label");
    if(!stamp){stamp=node("span","","chart-label");mapCaption.append(stamp);}
    if(stamp.textContent!==label)stamp.textContent=label;
  }
  syncCaptions(frame,passed,read);
  controls.seek.value=time;
  get("progress").textContent=timeText(time)+" / "+timeText(timeline.duration);
  controls.back.disabled=frame.index===0;
  controls.next.disabled=frame.index===timeline.frames.length-1&&!branch;
}
function playingUI(){
  controls.play.firstElementChild.textContent=playing?"Ⅱ":"▶";
  controls.play.lastElementChild.textContent=playing?"暂停":branch?"播放故事":guided?"播放主线":"语音导览";
  controls.play.setAttribute("aria-pressed",String(playing));
}
function pause(){
  cancelAnimationFrame(raf);
  audio?.pause();
  requestId++;
  playing=false;
  playingUI();
  if(current)syncCaptions(current,time-current.start);
}
function voiceNotice(text=""){
  const status=get("voice-status");
  status.textContent=text;
  status.hidden=!text;
}
function showVoiceFailure(){
  pause();
  voiceNotice("这一段语音暂时无法播放。可再次点语音导览重试。");
}
async function play(){
  if(guided){
    cancelAnimationFrame(raf);
    const timeline=activeTimeline();
    if(time>=timeline.duration-50)time=0;
    playing=true;
    playingUI();
    const start=performance.now()-time;
    let last=0;
    const tick=now=>{
      const elapsed=now-start;
      if(now-last>=32||elapsed>=timeline.duration-1){
        display(elapsed);
        last=now;
      }
      if(elapsed>=timeline.duration-1)pause();
      else raf=requestAnimationFrame(tick);
    };
    raf=requestAnimationFrame(tick);
    return;
  }
  if(!audio)return;
  cancelAnimationFrame(raf);
  if(time>=series.duration-50)time=0;
  const frame=frameAt(series,time);
  const track=frame.recording.track;
  const request=++requestId;
  playing=true;
  playingUI();
  voiceNotice();
  try{
    const started=await audio.start(track,time-track.start);
    if(!started||request!==requestId)return;
  }catch{
    if(request===requestId)showVoiceFailure();
    return;
  }
  const next=voice.chapters.get(series.chapters[series.chapters.findIndex(chapter=>chapter.id===track.chapter)+1]?.id);
  audio.warm(next).catch(()=>{});
  let lastTick=0;
  const tick=now=>{
    if(request!==requestId||!playing)return;
    if(now-lastTick>=32){
      display(audio.time());
      lastTick=now;
    }
    raf=requestAnimationFrame(tick);
  };
  raf=requestAnimationFrame(tick);
}
function nextChapter(track){
  if(!playing)return;
  if(track.end>=series.duration){
    display(series.duration-1);
    pause();
  }else{
    display(track.end);
    play();
  }
}
function go(at,animate=true){
  const wasPlaying=playing;
  const prior=current;
  pause();
  if(wasPlaying){
    display(at);
    play();
    return;
  }
  const changed=prior&&prior!==frameAt(activeTimeline(),at);
  const start=performance.now();
  display(at,prior,animate&&changed?0:null);
  if(!animate||!changed||reduced.matches)return;
  const mapShift=current.shot.next_map?(current.shot.cutAfter??1400)+1100:0;
  const ending=Math.max(1600,mapShift,...asMap(current).tracks.map(track=>track?.end??0));
  const previewLength=Math.min(3900,ending);
  const preview=now=>{
    const passed=now-start;
    display(at,prior,passed*ending/previewLength);
    if(passed<previewLength)raf=requestAnimationFrame(preview);
  };
  raf=requestAnimationFrame(preview);
}
function step(delta){
  const timeline=activeTimeline();
  if(branch&&delta>0&&current.index===timeline.frames.length-1){
    leaveBranch();
    return;
  }
  const target=timeline.frames[clamp(current.index+delta,0,timeline.frames.length-1)];
  if(target!==current)go(target.start);
}

function leaveBranch(to=branch?.returnAt){
  if(!branch)return;
  pause();
  branch=null;
  controls.seek.max=series.duration;
  go(to);
}
function jumpGuide(unit){
  if(branch)leaveBranch(unit.start);
  else go(unit.start);
}
function openStory(story,shot=0,offset=0){
  const unit=library.byStory.get(story.story_id);
  if(sheet.open)sheet.close();
  if(!guided){
    go(unit.start);
    return;
  }
  const group=series.forStory.get(story.story_id);
  const returnAt=branch&&current?.unit.group===group?branch.returnAt:
    current?.unit.group===group?time:group.entry.start;
  pause();
  branch={returnAt,timeline:storyBranch(library,series,story.story_id)};
  controls.seek.max=branch.timeline.duration;
  const frame=branch.timeline.frames[shot]||branch.timeline.frames[0];
  go(clamp(frame.start+offset,frame.start,frame.end-1),offset===0);
}

function modal(title,...content){
  pause();
  get("sheet-title").textContent=title;
  get("sheet-content").replaceChildren(...content);
  if(!sheet.open)sheet.showModal();
}
function selectUnit(unit){
  sheet.close();
  jumpGuide(unit);
}
function showStory(story,place=story.event_place){
  const content=[node("p",yearText(story)+" · "+place.name,"story-meta"),node("p",summary(story),"line")];
  if(place.note)content.push(node("p",place.note,"aside"));
  if(place.off_map){
    const [lon,lat]=place.coords;
    const format=(n,positive,negative)=>(n>=0?positive:negative)+Math.abs(n).toFixed(2)+"°";
    content.push(node("p",format(lon,"东经","西经")+" · "+format(lat,"北纬","南纬"),"coordinate"));
  }
  content.push(button(guided?"进入故事支线":"跳到故事",()=>openStory(story),"start"),readLink(story));
  modal(story.shortName,...content);
}
function catalogMenu(includeEra=false){
  const chapter=current.unit.chapter;
  const group=includeEra?null:current.unit.group;
  const entries=group?.stories??(chapter.eras?series.ordered.filter(story=>story.chapter_id===chapter.id):series.ordered);
  const filter=node("input","","filter");
  filter.type="search";
  filter.placeholder="搜索人物、地点或事件";
  filter.setAttribute("aria-label",filter.placeholder);
  const list=node("ol","","story-list");
  const draw=()=>{
    const query=filter.value.trim();
    const shown=entries.filter(story=>!query||[story.title,story.intro,...story.people.map(p=>p.name)].some(text=>text.includes(query)));
    list.replaceChildren(...shown.map(story=>{
      const item=node("li");
      const action=button("",()=>openStory(story));
      action.append(mark(story),node("span",story.shortName),node("time",yearText(story)));
      item.append(action);
      return item;
    }));
    if(!shown.length)list.append(node("li","没有找到相关故事。","aside"));
  };
  filter.oninput=draw;
  draw();
  const title=group?.theme.title||chapter.eras&&chapter.title||"全史";
  const all=group?button("本时代全部 "+chapter.story_count+" 篇",()=>catalogMenu(true),"all-stories"):null;
  modal(title+" · "+entries.length+" 篇故事",filter,...(all?[all]:[]),list);
}
function eraMenu(){
  const list=node("div","","era-menu");
  for(const chapter of series.chapters){
    const unit=series.units.find(unit=>unit.key===chapter.id);
    const title=chapter.eras?chapter.title+"　"+chapter.years:chapter.id==="prologue"?"序章":"尾声";
    if(guided&&chapter.eras){
      const detail=node("details");
      detail.open=chapter.id===current.unit.chapter.id;
      detail.append(node("summary",title),button("时代开场",()=>selectUnit(unit)));
      for(const group of series.groups.filter(item=>item.chapter.id===chapter.id)){
        detail.append(button(group.theme.title+" · "+group.stories.length+" 篇",()=>selectUnit(group.entry)));
      }
      list.append(detail);
    }else list.append(button(title,()=>selectUnit(unit)));
  }
  const alternate=node("a",guided?"打开逐篇有声版 ↗":"返回地图主线 ↗","story-link");
  alternate.href=guided?"?mode=stories":"tour.html";
  const pilot=node("a","宋辽金元配音样板 ↗","story-link");
  pilot.href="tour-song.html";
  list.append(alternate,pilot);
  modal(guided?"时代与主题目录":"沿时间轴跳转",list);
}
function revisitMenu(){
  const list=node("div","","era-menu");
  for(const [title,ids] of returnRoutes){
    const detail=node("details");
    detail.append(node("summary",title));
    for(const id of ids){
      const group=series.groups.find(item=>item.id===id);
      detail.append(button(group.chapter.title+" · "+group.theme.title,()=>selectUnit(group.entry)));
    }
    list.append(detail);
  }
  list.firstElementChild.open=true;
  modal("沿同一个主题回看",list);
}
function basis(){
  const {unit}=current;
  const source=node("a","查看 015 中国疆域变迁 ↗","story-link");
  source.href="../geography/index.html";
  modal("本图依据",node("p","当前底图来自 015 分镜「"+charts.get(canvas.dataset.map)?.label+"」。"),
    node("p","地图采用相应分镜的疆域和地理资料。故事锚点表示事发地点或大致区域，年份以前加“约”的条目按现有记录排序。"),
    node("p","虚线与人物动作为叙事示意。守、行、文、生分别标记守御、迁徙、文字与日常生活。地图只标记本项目收录的故事。"),
    ...(manifest?[node("p",manifest.provider==="MiniMax"
      ?"普通话配音使用 MiniMax 语音合成，与 015 同音色。"
      :"本版普通话配音由 "+manifest.voice+" 本地合成。原宋辽金元样板仍可以试听 MiniMax。")]:[]),
    ...(unit.story?.event_place.basis?[node("p",unit.story.event_place.basis)]:[]),source);
}

for(const chapter of series.chapters){
  if(!chapter.eras)continue;
  const unit=series.units.find(item=>item.key===chapter.id);
  const control=button(chapter.title,()=>jumpGuide(unit));
  eras.set(chapter.id,control);
  get("era-rail").append(control);
}
for(const key of Object.keys(marks))get("legend").append(mark({mark:key}));
controls.seek.max=series.duration;
controls.seek.disabled=false;
controls.play.disabled=!guided&&!audio;
if(!guided){
  const alternate=get("mode-link");
  alternate.textContent="地图主线";
  alternate.href="tour.html";
}
get("eras").firstChild.textContent=guided?"目录 ":"时代 ";
get("eras").disabled=false;
get("loading").hidden=true;
document.querySelector(".atlas").setAttribute("aria-busy","false");

controls.play.onclick=()=>playing?pause():play();
controls.back.onclick=()=>step(-1);
controls.next.onclick=()=>step(1);
controls.seek.oninput=()=>{
  const wasPlaying=playing;
  pause();
  display(Number(controls.seek.value));
  if(wasPlaying)play();
};
get("dismiss").onclick=()=>sheet.close();
get("basis").onclick=basis;
get("off-map").onclick=()=>showStory(current.unit.story);
get("catalog").onclick=()=>catalogMenu();
get("eras").onclick=eraMenu;
get("return-guide").onclick=()=>leaveBranch();
get("more-story").onclick=()=>openStory(library.byStory.get(current.unit.group.story).story);
canvas.addEventListener("click",event=>{
  if(!picture)return;
  const nearest=picture.hits.reduce((picked,hit)=>{
    const distance=Math.hypot(hit.xy[0]-event.offsetX,hit.xy[1]-event.offsetY);
    return distance<picked.distance?{hit,distance}:picked;
  },{hit:null,distance:24});
  if(nearest.hit?.story)showStory(nearest.hit.story,nearest.hit.place);
});
document.addEventListener("keydown",event=>{
  if(sheet.open||event.target.closest("a, button, input"))return;
  const arrows={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};
  if(!arrows[event.key])return;
  event.preventDefault();
  step(arrows[event.key]);
});
let touch=null;
canvas.addEventListener("touchstart",event=>{touch=event.touches[0].clientY;},{passive:true});
canvas.addEventListener("touchend",event=>{
  if(touch===null)return;
  const change=touch-event.changedTouches[0].clientY;
  touch=null;
  if(Math.abs(change)>50)step(Math.sign(change));
},{passive:true});
window.addEventListener("resize",()=>display(time));
const sourceStory=series.byStory.get(query.get("story"));
const sourceEra=series.units.find(unit=>unit.key===query.get("era"));
const sourceTheme=series.groups?.find(group=>group.id===query.get("theme"));
const offset=Number(query.get("at"))*1000||0;
const initial=sourceStory||sourceTheme?.entry||sourceEra;
const wantedShot=sourceStory?.frames[Number(query.get("shot"))-1];
const initialTime=initial?clamp((wantedShot?.start??initial.start)+offset,initial.start,initial.end-1):0;
if(guided&&sourceStory)openStory(sourceStory.story,wantedShot?.order,offset);
else display(initialTime);
playingUI();
if(audio)audio.warm(current.recording.track).catch(()=>{});
else if(!guided)voiceNotice("完整语音暂时无法载入。仍可逐步浏览。");
if(!initial&&!reduced.matches){
  const started=performance.now();
  const illuminate=now=>{
    display(0,null,now-started);
    if(now-started<4400)raf=requestAnimationFrame(illuminate);
  };
  raf=requestAnimationFrame(illuminate);
}

export {series,display};
