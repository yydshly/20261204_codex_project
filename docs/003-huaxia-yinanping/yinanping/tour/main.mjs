import { request, readArchive } from "./archive.mjs";
import { createMap } from "./map.mjs";
import { at, captionAt, clamp, PILOTS, progress, SHOT } from "./timeline.mjs";
import { evidence } from "./components/evidence.mjs";
import { silhouette } from "./components/silhouette.mjs";
import { timeScale } from "./components/time-scale.mjs";
import { inkTransition } from "./components/transition.mjs";

const get = id => document.getElementById(id);
const canvas = get("tour-map"), content = get("tour-reading"), dialog = get("tour-dialog");
const overlay = get("tour-module"), art = get("tour-silhouette"), wash = get("tour-ink");
const board = get("tour-subtitles"), page = document.body;
const playScrub = get("tour-play-scrub"), playRange = get("tour-play-range");
const rendering = new URLSearchParams(location.search).has("render");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const base = "assets/tour/";
const asset = name => base + name;
const audioBase = asset("audio/");
const audio = new Audio(), air = new Audio(asset("air.mp3"));
air.loop = true;
air.volume = 1;
audio.preload = "auto";
let atlas, steps, byStory, timelines;
let cursor = 0, current, previous, lastRender, initialized, picture;
let browseStart = 0, browseFrame = 0, playFrame = 0, playing = false, animation = 0;
let playId, playOffset = 0, clockStart = 0, soundFile, touch, lastWheel = 0;

const fact = {
  "emotion-hero-wu-zixu":["Wu"],"emotion-exp-shang-yang":["Qin","Qin State"],"emotion-v4-li-mu":["Zhao"],
  "civilian-qin-family-letter":["Qin Dynasty"],"return-li-ling-su-wu":["Han Dynasty"],"emotion-exp-geng-gong":["Han Dynasty"],
  "guard-early-zu-ti":["Eastern Jin"],"emotion-hero-liu-kun":["Western Jin","Eastern Jin"],"emotion-v4-ji-kang":["Cao Wei","Wei"],
  "city-suiyang":["Tang Dynasty"],"emotion-fl-yuan-guangting":["Tang Dynasty"],"emotion-horizon-zhang-yichao":["Tang Dynasty"],
  "emotion-sent-li-yu":["Southern Tang"],"emotion-hero-zong-ze":["Southern Song"],"return-yue-fei-withdrawal":["Southern Song"],
  "emotion-exp-diaoyucheng":["Southern Song"],"guard-medieval-yashan":["Southern Song"],
  "emotion-treachery-duomen":["Ming Dynasty"],"civilian-ming-suzhou-five":["Ming Dynasty"],"emotion-folk-she-guardian":["Ming Dynasty","Qing Dynasty"],
  "emotion-exp-jiangyin":["Southern Ming"],"emotion-v4-dai-mingshi":["Qing Dynasty"],"emotion-hero-deng-shichang":["Qing Dynasty"],
  "emotion-hero-lin-juemin":["Qing Dynasty"],"guard-modern-sihang":["Republic of China"],
  "emotion-hero-zhao-yiman":["Republic of China"],"emotion-v3-xinan-lianda":["Republic of China"],"emotion-folk-lisbon-maru":["Republic of China"],
};

const heading = (tag, text, cls) => {
  const node = document.createElement(tag);
  node.textContent = text || "";
  if (cls) node.className = cls;
  return node;
};
const href = story => "index.html#emotion-story-" + encodeURIComponent(story.story_id);
const bases = chapter => ({ map: chapter.lead_in_map || chapter.maps[0] || "today", camera: { zoom: 1 } });

function compile(chapters, scenes) {
  const entries = new Map(scenes.map(scene => [scene.story_id, scene]));
  const results = [];
  const byStory = new Map();
  for (const chapter of chapters) {
    const kind = chapter.eras ? "background" : chapter.id;
    const dots = chapter.entries.flatMap(story => chapter.id==="epilogue"
      ? (story.visit || []).map(place=>({story,place:{...place,off_map:place.coords[0]<63 || place.coords[0]>150 || place.coords[1]<2 || place.coords[1]>63}}))
      : [{story,place:story.event_place}]);
    results.push({ id: chapter.id, kind, chapter, shot: bases(chapter), dots });
    for (const story of chapter.holds || []) {
      const scene = entries.get(story.story_id);
      const origin = { chapter, story, scene, hero: fact[story.story_id] };
      const stem = chapter.id + "-" + story.story_id;
      const opening = scene.opening ? { ...origin, id: stem + "-opening", kind: "silhouette", shot: scene.shots[0] } : null;
      if (opening) results.push(opening);
      const shots = scene.shots.map((shot,index)=>({ ...origin, id: stem + (index ? "-"+(index+1) : ""), kind: "shot",
        shot, index, module: scene.expressions?.[index+1], dots }));
      results.push(...shots);
      byStory.set(story.story_id,{...origin, opening, shots, chapterModel:results.find(model=>model.id===chapter.id)});
    }
    if (chapter.eras) results.push({ id: chapter.id+"-closing",kind:"closing",chapter,shot:{...bases(chapter),map:chapter.maps.at(-1)},dots });
  }
  return { results, byStory };
}

function appendBackground(chapter) {
  const group = heading("dl", "", "tour-background");
  for (const [id,label] of [["realm","天下"],["society","社会"],["situation","局势"]]) {
    group.append(heading("dt", label),heading("dd",chapter.background[id]));
  }
  content.append(group);
}

function showPanel(model) {
  content.replaceChildren();
  content.dataset.panel = model.kind;
  if (model.kind === "title" || model.kind === "outro") {
    content.append(heading("h1",model.kind==="title" ? model.scene.title : "华夏意难平 · 地图导览"));
    return;
  }
  const era = model.story ? model.story.date || model.chapter.years : model.chapter.years;
  const shotYear = model.kind === "shot" ? model.shot.narration.match(/(?:约\s*)?(?:前\s*)?\d{2,4}\s*(?=年)/u)?.[0]?.trim() : undefined;
  const year = model.kind === "silhouette" ? model.story?.year : shotYear;
  if (year !== undefined && (model.kind === "silhouette" || model.index === 0)) {
    content.append(heading("time", typeof year === "number" ? (year < 0 ? "前" : "") + Math.abs(year) : year, "tour-year"));
  } else if (model.kind === "background") content.append(heading("time",model.chapter.years,"tour-year"));
  if (model.kind !== "shot" || model.index === 0) {
    content.append(heading("h1",model.scene?.title || model.chapter.title));
  } else content.append(heading("div", model.scene.title, "tour-story-title"));
  if (model.kind === "background") {
    appendBackground(model.chapter);
  } else if (model.kind === "shot") {
    content.append(heading("p",model.shot.narration,"tour-line"));
    if (model.index === model.scene.shots.length - 1 && model.scene.closing) {
      content.append(heading("p",model.scene.closing,"tour-closing"));
    }
    const dots = heading("div","","tour-shot-rail");
    dots.setAttribute("aria-label", "第 "+(model.index+1)+" 镜，共 "+model.scene.shots.length+" 镜");
    model.scene.shots.forEach((_,i)=>{
      const tick = heading("span","");
      if (i === model.index) tick.setAttribute("aria-current","step");
      dots.append(tick);
    });
    content.append(dots);
  } else if (model.kind !== "silhouette") {
    content.append(heading("p",model.kind==="closing"?model.chapter.closing:model.chapter.line,"tour-line"));
    if (model.chapter.caption && model.kind === "prologue") content.append(heading("p",model.chapter.caption,"tour-closing"));
  }
  if (page.dataset.mode === "browse" && ["prologue","background","silhouette"].includes(model.kind)) {
    const button=heading("button","播放导览","tour-start");
    button.type="button";
    button.addEventListener("click",()=>startPlayback(PILOTS.includes(model.story?.story_id)?model.story.story_id:PILOTS[0]));
    content.append(button);
  }
  content.dataset.era = era || "";
}

function mountModule(model, voiceAction) {
  overlay.hidden = true;
  overlay.replaceChildren();
  overlay.className = "tour-module";
  if (model.module?.type === "evidence") evidence(overlay,model.module,model.story.quote,asset);
  else if (model.module?.type === "time") timeScale(overlay,model.module);
  else if (voiceAction) {
    const original=model.story.quote;
    const quote=heading("blockquote",voiceAction.voice ? "「"+original.text+"」" : voiceAction.text);
    overlay.classList.add("tour-float");
    overlay.append(quote);
    if (voiceAction.voice) overlay.append(heading("cite",original.by));
  }
}

function update(model, prior, offset, force = false, frame) {
  const animate = force || !motion.matches;
  const voiceIndex = (model.shot.actions || []).findIndex(action=>action.type==="float");
  const voiceAction = model.shot.actions?.[voiceIndex];
  const key = page.dataset.mode + model.id;
  if (lastRender !== key) {
    lastRender=key;
    showPanel(model);
    mountModule(model,voiceAction);
    page.dataset.kind=model.kind;
    get("tour-era").textContent=model.chapter.title;
    if (page.dataset.mode==="browse") get("tour-progress").style.setProperty("--progress", (cursor/(steps.length-1)*100)+"%");
  }
  const readerPhase=animate && !frame && model.kind==="shot" ? progress(offset,SHOT.text,SHOT.text+300) : 1;
  content.style.opacity = readerPhase;
  const phase=model.kind==="silhouette" && animate ? clamp(offset/3000) : 0;
  silhouette(art,model.kind==="silhouette"?model.scene.opening.images:null,asset,phase);
  inkTransition(wash,model.scene?.opening?.transition,asset,phase);
  if (overlay.childElementCount) {
    const modulePhase = model.module?.type==="time" ? progress(offset,900,1700)
      : progress(offset,frame?.tracks?.[voiceIndex]?.start ?? 0,frame?.tracks?.[voiceIndex]?.end ?? SHOT.float);
    const reveal=animate ? modulePhase : 1;
    overlay.hidden = reveal === 0;
    overlay.style.opacity=reveal;
    overlay.style.transform="translateY("+ (1-reveal)*14 +"px)";
  } else overlay.hidden=true;
  const sentence = frame ? captionAt(frame,offset) : null;
  const line=sentence?.text || "";
  if (board.textContent !== line) board.textContent=line;
  board.hidden=!line;
  if (model.shot.next_map && offset >= 1400) {
    const changed = { ...model, shot: { ...model.shot, map: model.shot.next_map } };
    picture = atlas.draw(changed, model, offset, frame?.tracks, animate, offset - 1400);
  } else picture=atlas.draw(model,prior,offset,frame?.tracks,animate);
  canvas.dataset.scale = Math.round(picture.scale);
  canvas.dataset.map = picture.chart.id;
  canvas.dataset.near = String(Boolean(picture.near));
}

function browseLoop(now) {
  const offset=now-browseStart;
  const end=current.kind==="prologue"?4300:current.kind==="silhouette"?2600:3500;
  update(current,previous,offset);
  if (offset<end && !motion.matches && current.kind!=="silhouette") browseFrame=requestAnimationFrame(browseLoop);
  else browseFrame=0;
}
function select(index, replace = true) {
  const next=Math.max(0,Math.min(steps.length-1,index));
  previous=current;
  cursor=next;
  current=steps[cursor];
  lastRender=null;
  browseStart=performance.now();
  cancelAnimationFrame(browseFrame);
  browseLoop(browseStart);
  if (replace) history.replaceState(null,"","#"+current.id);
}

function choose(id) {
  const i=steps.findIndex(item=>item.id===id);
  if (i>=0) select(i);
}
function step(direction) {
  if (page.dataset.mode!=="browse" || dialog.open) return;
  const next=cursor+direction;
  if (steps[next]) select(next);
}

function clearSound() {
  audio.pause();
  air.pause();
  soundFile=null;
}
function syncAudio(frame, offset) {
  const time=offset-(frame.speech || 0);
  air.volume = frame.audio && time>=0 && time<frame.audio.duration ? .55 : 1;
  if (!frame.audio || time<0 || time>=frame.audio.duration) {
    audio.pause();
    return;
  }
  const file=frame.audio.file;
  if (soundFile!==file) {
    soundFile=file;
    audio.src=audioBase+file;
  }
  const seek=time/1000;
  if (Math.abs(audio.currentTime-seek)>.36) audio.currentTime=seek;
  if (audio.paused) audio.play().catch(()=>{});
}

function renderEpisode(id, time, sound = false) {
  const story=byStory.get(id);
  const timeline=timelines.get(id);
  const {frame,offset}=at(timeline,time);
  const key = "-"+frame.kind+"-"+(frame.index ?? "");
  let model, prior;
  if (frame.kind==="shot") {
    model=story.shots[frame.index];
    prior=story.shots[frame.index-1] || story.chapterModel;
  } else if (frame.kind==="silhouette") {
    model={...story.opening,id:id+key};
  } else if (frame.kind==="background") {
    model={...story.chapterModel,id:id+key};
    prior=story.opening;
  } else {
    model={...story.opening,id:id+key,kind:frame.kind};
  }
  update(model,prior,offset,rendering,frame);
  if (sound) syncAudio(frame,offset);
  playRange.max=timeline.duration;
  playRange.value=Math.round(time);
  return { kind:frame.kind, index:frame.index, offset, duration:timeline.duration };
}

function playback(now) {
  const token=animation;
  const timeline=timelines.get(playId);
  const time=playOffset+now-clockStart;
  if (time>=timeline.duration) {
    const i=PILOTS.indexOf(playId);
    if (i<PILOTS.length-1) startPlayback(PILOTS[i+1]);
    else leavePlayback();
    return;
  }
  renderEpisode(playId,time,true);
  if (playing && token===animation) playFrame=requestAnimationFrame(playback);
}

function resumePlayback() {
  playing=true;
  clockStart=performance.now();
  clearSound();
  air.play().catch(()=>{});
  get("tour-pause").textContent="暂停";
  animation++;
  cancelAnimationFrame(playFrame);
  playFrame=requestAnimationFrame(playback);
}

function pausePlayback() {
  if (playing) playOffset=Math.min(timelines.get(playId).duration-1,playOffset+performance.now()-clockStart);
  playing=false;
  cancelAnimationFrame(playFrame);
  clearSound();
  get("tour-pause").textContent="继续";
}

function startPlayback(id, time = 0) {
  playId=id;
  playOffset=time;
  page.dataset.mode="play";
  dialog.close();
  cancelAnimationFrame(browseFrame);
  lastRender=null;
  resumePlayback();
}
function leavePlayback() {
  pausePlayback();
  dialog.close();
  page.dataset.mode="browse";
  const start=byStory.get(playId)?.opening;
  if (start) choose(start.id);
  else select(cursor);
}

function dialogButton(group,label,callback) {
  const button=heading("button",label,"tour-menu-item");
  button.type="button";
  button.addEventListener("click",callback);
  group.append(button);
  return button;
}

function openDialog(title) {
  get("tour-dialog-title").textContent=title;
  const host=get("tour-dialog-content");
  host.replaceChildren();
  if (!dialog.open) dialog.showModal();
  return host;
}

function info(hit) {
  if (page.dataset.mode!=="browse") return;
  const host=openDialog(hit?.place.name || "本图依据");
  if (hit) {
    host.append(heading("p",hit.story.intro));
    if (hit.place.off_map) {
      const inset=heading("div","","tour-overseas-inset stage-canvas");
      host.append(inset);
      const [x,y]=hit.place.coords;
      window.drawTerritoryEmbed("today",inset,{bounds:[x-10,y-6,x+10,y+6],instant:true}).catch(()=>{inset.hidden=true;});
    }
  } else {
    host.append(heading("p",picture.chart.mapNote || picture.chart.label));
    if (current.shot.caption) host.append(heading("p",current.shot.caption));
    if (picture.near) host.append(heading("p","近景海岸采用 Natural Earth 1:10m 现代地理。"));
    if (current.scene?.opening && (current.kind==="silhouette" || current.module?.type==="evidence")) {
      host.append(heading("p","剪影与物证底纹为示意，AI 生成。物证文字取自篇目原声。"));
    }
    for (const [label,link] of [["015 中国疆域变迁","../geography/"],["图像生成记录","data/tour/tour-images.json"]]) {
      const a=heading("a",label);a.href=link;host.append(a);
    }
  }
  if (hit?.story || current.story) {
    const a=heading("a","阅读全文");a.href=href(hit?.story || current.story);host.append(a);
  }
}

function allStories() {
  const host=openDialog("本段全部故事");
  const values=current.chapter.entries;
  for (const story of values) {
    const row=heading("div","","tour-story-row");
    const model=byStory.get(story.story_id);
    if (model) dialogButton(row,story.intro,()=>{dialog.close();choose(model.opening?.id || model.shots[0].id);});
    else {
      const a=heading("a",story.intro);a.href=href(story);row.append(a);
    }
    host.append(row);
  }
}

function timeMenu(play = false) {
  const host=openDialog(play?"跳段":"导览时间线");
  if (!play && current.chapter.eras) dialogButton(host,"本段全部故事",allStories);
  if (play) {
    playScrub.hidden=false;
    host.append(playScrub);
    dialogButton(host,"继续播放",()=>startPlayback(playId,playOffset));
    for (const id of PILOTS) dialogButton(host,byStory.get(id).scene.title,()=>startPlayback(id));
    dialogButton(host,"返回浏览",leavePlayback);
  } else {
    playScrub.hidden=true;
    for (const chapter of steps.filter(model=>["prologue","background","epilogue"].includes(model.kind))) {
      dialogButton(host,chapter.chapter.title,()=>{dialog.close();choose(chapter.id);});
    }
  }
}

function bind() {
  get("tour-info").onclick=()=>info();
  get("tour-progress").onclick=()=>timeMenu();
  get("tour-pause").onclick=()=>{
    if (playing) { pausePlayback(); timeMenu(true); }
    else resumePlayback();
  };
  get("tour-jump").onclick=()=>{pausePlayback();timeMenu(true);};
  playRange.oninput=event=>{
    playOffset=Number(event.currentTarget.value);
    renderEpisode(playId,playOffset);
  };
  get("tour-dialog-close").onclick=()=>dialog.close();
  canvas.addEventListener("click",event=>{
    if (page.dataset.mode!=="browse") return;
    const room=canvas.getBoundingClientRect(), x=event.clientX-room.left,y=event.clientY-room.top;
    const nearest=picture.hits.map(hit=>({hit,d:Math.hypot(x-hit.xy[0],y-hit.xy[1])})).sort((a,b)=>a.d-b.d)[0];
    if (nearest?.d<=17) info(nearest.hit);
  });
  let direction=0;
  addEventListener("wheel",event=>{
    if (page.dataset.mode!=="browse" || dialog.open || Math.abs(event.deltaY)<Math.abs(event.deltaX)) return;
    const now=performance.now(), sign=Math.sign(event.deltaY);
    if (now-lastWheel>145 || sign!==direction) step(sign);
    lastWheel=now;
    direction=sign;
  },{passive:true});
  addEventListener("touchstart",event=>{
    if (event.touches.length===1) touch=[event.touches[0].clientX,event.touches[0].clientY];
  },{passive:true});
  addEventListener("touchmove",event=>{
    if (touch && current?.kind === "silhouette" && page.dataset.mode === "browse" && !motion.matches) {
      update(current,previous,3000 * clamp(Math.abs(touch[1]-event.touches[0].clientY) / (innerHeight*.32)));
    }
  },{passive:true});
  addEventListener("touchend",event=>{
    if (!touch) return;
    const point=event.changedTouches[0];
    const dx=point.clientX-touch[0], dy=touch[1]-point.clientY;
    touch=null;
    if (Math.abs(dy)>Math.max(Math.abs(dx),26)) step(Math.sign(dy));
  },{passive:true});
  addEventListener("keydown",event=>{
    if (event.key==="Escape" && page.dataset.mode==="play" && !dialog.open) return leavePlayback();
    if (dialog.open) return;
    if (["ArrowDown","PageDown","ArrowRight"].includes(event.key)) step(1);
    if (["ArrowUp","PageUp","ArrowLeft"].includes(event.key)) step(-1);
  });
  addEventListener("resize",()=>{
    if (page.dataset.mode==="browse") update(current,previous,3900);
    else if (playId && !playing) renderEpisode(playId,playOffset);
  });
  addEventListener("hashchange",()=>{ if (page.dataset.mode==="browse") choose(location.hash.slice(1)); });
}

const readImage = name => new Promise((resolve,reject)=>{
  const img=new Image();
  img.onload=()=>resolve(img);
  img.onerror=()=>reject(new Error("无法读取 "+name));
  img.src=asset(name);
});

initialized = Promise.all([
  request("data/tour/tour-chapters.json"),request("data/tour/tour-stops.json"),request("data/tour/tour-scenes.json"),
  request("data/tour/tour-near-coast.json"),request("data/tour/tour-images.json"),
  request("data/tour/tour-audio.json"),request("data/tour/tour-timelines.json"),readArchive(),
  document.fonts.load('600 12px "Noto Sans SC"'),document.fonts.ready,
]).then(async ([definition,stops,shots,detail,manifest,voices,clocks,archive])=>{
  const chapters=window.HUAXIA_BUILD_TOUR(definition,stops,archive);
  const images=new Map(await Promise.all(manifest.images.map(async item=>[item.file,await readImage(item.file)])));
  timelines=new Map(Object.entries(clocks.stories).map(([id,timeline])=>[id,{
    ...timeline,
    events: timeline.events.map(event => {
      const key=event.kind==="background" ? "background" : event.kind==="shot" ? String(event.index+1) : null;
      return key ? { ...event, audio:voices.stories[id][key] } : event;
    }),
  }]));
  atlas=createMap(canvas,detail,{paper:images.get("xuan-paper.webp"),sea:images.get("ink-sea.webp")});
  const compiled=compile(chapters,shots.scenes);
  steps=compiled.results;byStory=compiled.byStory;
  bind();
  get("tour-status").hidden=true;
  page.classList.add("is-ready");
  page.dataset.mode=rendering?"render":"browse";
  if (!rendering) {
    const linked=steps.findIndex(model=>model.id===location.hash.slice(1));
    select(linked<0?0:linked,false);
  }
  return true;
}).catch(error=>{
  get("tour-status").textContent="导览暂时无法加载。"+error.message;
  console.error(error);
  throw error;
});

window.HUAXIA_TOUR_PLAYER = {
  ready: initialized,
  duration:id=>timelines.get(id).duration,
  renderAt:(id,ms)=>renderEpisode(id,ms),
  browseAt:(id,offset)=>{
    const next=steps.findIndex(model=>model.id===id);
    if (next<0) throw new Error("找不到镜头："+id);
    previous=current;cursor=next;current=steps[cursor];
    lastRender=null;page.dataset.mode="browse";
    cancelAnimationFrame(browseFrame);
    update(current,previous,offset ?? (current.kind==="silhouette"?1500:5000));
  },
  frames:()=>steps.map(({id,kind,story,index})=>({id,kind,story:story?.story_id,index})),
  timeline:id=>timelines.get(id),
};
