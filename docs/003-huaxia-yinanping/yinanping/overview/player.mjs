import { buildTimeline,clamp,ease,unitAt,STORY_LINK } from "./timeline.mjs";
import { loadStage,makePainter } from "./paint.mjs";

const el=id=>document.getElementById(id);
const json=async href=>{
  const res=await fetch(new URL(href,import.meta.url));
  if(!res.ok)throw Error(href+" "+res.status);
  return res.json();
};
const options=new URLSearchParams(location.search);
const rendering=options.has("render");
const page=el("map");
const audio=new Audio();
let audioReady=null,starting=false;
const motion=matchMedia("(prefers-reduced-motion: reduce)");
const dialog=el("dialog");
let epoch=0,active=false,frame=0,glide=0,seconds=0;
let painter,schedule,script,current;

function apply(clock,options={}) {
  seconds=clamp(clock,0,schedule.duration-1);
  const manual=options.width===undefined;
  const w=options.width||window.innerWidth,h=options.height||window.innerHeight;
  current=painter.render(seconds,w,h,options.dpr||Math.min(devicePixelRatio,2),{preview:!active&&!rendering});
  if(!manual||rendering) return current;
  el("position").value=seconds;
  el("caption").textContent=current.caption;
  const unit=schedule.units[current.index];
  const link=el("panel-link");
  const panel=current.panel;
  link.hidden=!panel;
  if(panel){
    link.href=STORY_LINK(panel.story.id);
    Object.assign(link.style,{left:panel.x+"px",top:panel.y+"px",width:panel.w+"px",height:panel.h+"px"});
  }
  el("full-panel").hidden=unit.level!=="A"||active;
  el("prior").disabled=current.index===0;
  el("next").disabled=current.index===schedule.units.length-1;
  return current;
}
function label(){
  const button=el("root-play");
  button.textContent=active?"Ⅱ":"▷";
  button.setAttribute("aria-label",active?"暂停导览":"播放导览");
}
function stop(){
  active=false;
  audio.pause();
  cancelAnimationFrame(frame);
  label();
}
function prepareAudio(){
  if(audioReady)return audioReady;
  audioReady=fetch(new URL("audio/reading.mp3",import.meta.url)).then(async response=>{
    if(!response.ok)throw Error("录音："+response.status);
    // An in-memory track permits accurate seeking on simple local file servers
    // that return the whole recording instead of supporting byte ranges.
    const url=URL.createObjectURL(await response.blob());
    await new Promise((resolve,reject)=>{
      const clear=()=>{
        audio.removeEventListener("loadedmetadata",loaded);
        audio.removeEventListener("error",failed);
      };
      const loaded=()=>{clear();resolve();};
      const failed=()=>{clear();URL.revokeObjectURL(url);reject(Error("无法加载录音"));};
      audio.addEventListener("loadedmetadata",loaded,{once:true});
      audio.addEventListener("error",failed,{once:true});
      audio.src=url;
    });
  }).catch(error=>{
    audioReady=null;
    throw error;
  });
  return audioReady;
}
async function playback() {
  if(active){stop();return}
  if(starting)return;
  cancelAnimationFrame(glide);
  if(seconds>=schedule.duration-500)seconds=0;
  starting=true;
  try{
    await prepareAudio();
    audio.currentTime=seconds/1000;
    await audio.play();
  }catch{
    el("message").hidden=false;
    el("message").textContent="录音暂时无法播放，仍可浏览故事。";
    return;
  }finally{
    starting=false;
  }
  el("message").hidden=true;
  active=true;label();
  const tick=()=>{
    if(!active)return;
    apply(audio.currentTime*1000);
    frame=requestAnimationFrame(tick);
  };
  frame=requestAnimationFrame(tick);
}
function jump(index,at,animate=true){
  const selected=clamp(index,0,schedule.units.length-1);
  const unit=schedule.units[selected];
  const offset=at??Math.min(2210,(unit.end-unit.start)*.66);
  const target=clamp(unit.start+offset,unit.start,unit.end-1);
  if(active){
    audio.currentTime=target/1000;
    apply(target);
    return;
  }
  cancelAnimationFrame(glide);
  if(!animate||motion.matches||selected===current?.index){apply(target);return}
  const start=performance.now();
  const draw=now=>{
    const p=clamp((now-start)/1130);
    apply(unit.start+(target-unit.start)*ease(p));
    if(p<1)glide=requestAnimationFrame(draw);
  };
  glide=requestAnimationFrame(draw);
}
function move(direction){
  const now=performance.now();
  if(now-epoch<330)return;
  epoch=now;
  jump((current?.index??0)+direction);
}
function open(title,content) {
  if(active)stop();
  el("dialog-title").textContent=title;
  el("dialog-content").replaceChildren(...content);
  dialog.showModal();
}
const paragraph=text=>Object.assign(document.createElement("p"),{textContent:text});

try {
  const [scriptData,chapterData,stopList,geo,voice,art]=await Promise.all([
    json("song-script.json"),json("../data/tour/tour-chapters.json"),
    json("../data/tour/tour-stops.json"),json("atlas.json"),json("audio/captions.json"),loadStage(),
  ]);
  script=scriptData;
  const chapter=chapterData.chapters.find(c=>c.id===script.chapter_id);
  schedule=buildTimeline(script,chapter,stopList.filter(s=>s.chapter_id===chapter.id));
  await document.fonts.load("26px Song","宋辽金元华夏意难平");
  painter=makePainter(page,geo,art,chapter,schedule,voice);
  const record={
    schedule,ready:true,
    frame(ms,w=540,h=960,dpr=2){return apply(ms,{width:w,height:h,dpr})},
    jpeg(ms,w=540,h=960,dpr=2,quality=.88){this.frame(ms,w,h,dpr);return page.toDataURL("image/jpeg",quality).split(",")[1]},
    batch(start,count,fps){return Array.from({length:count},(_,i)=>this.jpeg(start+i*1000/fps))},
  };
  window.SONG_OVERVIEW=record;
  el("message").hidden=true;
  el("position").max=schedule.duration;
  if(rendering){
    document.querySelector(".top").hidden=true;
    record.frame(0);
  } else {
    document.querySelector(".controls").hidden=false;
    prepareAudio().catch(()=>{});
    const direct=schedule.units.findIndex(unit=>unit.stories?.some(story=>story.id===options.get("story")));
    if(direct<0)apply(150);
    else {
      const at=Number(options.get("at"));
      jump(direct,options.has("at")&&Number.isFinite(at)?at*1000:0,false);
    }
    window.addEventListener("resize",()=>apply(seconds));
  }
  el("root-play").onclick=playback;
  el("prior").onclick=()=>move(-1);
  el("next").onclick=()=>move(1);
  el("full-panel").onclick=()=>jump(current.index,(schedule.units[current.index].end-schedule.units[current.index].start)*.95,false);
  el("position").oninput=ev=>{
    const t=Number(ev.target.value);
    cancelAnimationFrame(glide);
    audio.currentTime=t/1000;apply(t);
  };
  audio.onended=()=>{stop();apply(schedule.duration-1);};
  el("source").onclick=()=>open("本图依据",[
    paragraph("海岸、河流、疆界和分镜沿用 015。路线方向、大致走向、人物与船只的数量、阵形均为舞台示意。"),
    paragraph("菱形「守」标出守御和军政，三角「行」标出迁徙与往返，方形「文」标出文字记忆，圆形「生」标出生活和技艺。浅色标识是已讲故事，点开可读简介。"),
    paragraph("短点线串接导览中的前后故事。长虚线串起史料或已有导览所记的地点，随人物、船队和奏书展开。沿途连线和小人的队形只表示大致走向。"),
    paragraph("古舆图的纸纹与布景独立呈现。布景和画格使用皮影或水墨画法，故事与年代取自意难平资料。"),
    paragraph("梁祝与窦娥按条目中的传说和剧本讲述。"),
  ]);
  el("chapter-picker").onclick=()=>{
    const list=document.createElement("div");list.className="links";
    for(const thread of script.threads){
      const button=Object.assign(document.createElement("button"),{textContent:thread.sign.join("")});
      const index=schedule.units.findIndex(u=>u.kind==="thread"&&u.thread===thread.number);
      button.onclick=()=>{dialog.close();jump(index,1300);};list.append(button);
    }
    open("五条线索",[list]);
  };
  el("close").onclick=()=>dialog.close();
  page.onclick=ev=>{
    const nearest=current?.hits.map(hit=>({...hit,delta:Math.hypot(ev.offsetX-hit.x,ev.offsetY-hit.y)})).sort((a,b)=>a.delta-b.delta)[0];
    if(nearest?.delta<=23) {
      const story=nearest.story;
      const link=Object.assign(document.createElement("a"),{href:STORY_LINK(story.id),textContent:"读全文"});
      open(story.name,[paragraph(story.brief),link]);
    }
  };
  document.addEventListener("keydown",ev=>{
    if(dialog.open||["INPUT","BUTTON","A"].includes(document.activeElement.tagName))return;
    if(["ArrowDown","ArrowRight","ArrowUp","ArrowLeft"].includes(ev.key)){
      ev.preventDefault();move(["ArrowDown","ArrowRight"].includes(ev.key)?1:-1);
    }
  });
  page.addEventListener("wheel",ev=>{
    if(!active&&Math.abs(ev.deltaY)>16){ev.preventDefault();move(Math.sign(ev.deltaY));}
  },{passive:false});
  let y=null;
  page.addEventListener("touchstart",ev=>{y=ev.touches[0].clientY;},{passive:true});
  page.addEventListener("touchend",ev=>{
    const delta=y===null?0:y-ev.changedTouches[0].clientY;
    if(!active&&Math.abs(delta)>33)move(Math.sign(delta));
    y=null;
  },{passive:true});
} catch(e) {
  el("message").textContent="导览加载失败，请刷新页面。";
  console.error(e);
}
