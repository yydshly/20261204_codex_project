import { clamp, ease } from "/docs/003-huaxia-yinanping/yinanping/tour/timeline.mjs";
import { actor, boat } from "./puppet.mjs";

const DATA = await fetch("/look-dev-data.json").then(r=>r.json());
const W=540, H=960, ink="#3B3A36", paper="#ECE3CF", sea="#C9CFC9", red="#C4533A";
const map=document.querySelector("#map"), svg=document.querySelector("#puppets");
const ctx=map.getContext("2d");
const shell=document.querySelector("#paper"), captions=document.querySelector("#caption");
const stageText = ["section","heading","subhead","year","notes"].map(id=>document.querySelector("#"+id));
const sheet=document.querySelector("#role-sheet");
const texture=new Image();
texture.src="/docs/003-huaxia-yinanping/yinanping/assets/tour/xuan-paper.webp";
await texture.decode();
await document.fonts.ready;
map.width=W*2;map.height=H*2;

function asPath(rings, closed=false) {
  const path=new Path2D();
  for (const ring of rings) {
    if (ring.length<2) continue;
    path.moveTo(ring[0][0],-ring[0][1]);
    for (const [x,y] of ring.slice(1)) path.lineTo(x,-y);
    if (closed) path.closePath();
  }
  return path;
}
const geo=DATA.geography;
const coast=asPath(geo.coast);
const land=asPath(geo.land,true);
const context=asPath(geo.context,true);
const atlasCoast=asPath(geo.far.flatMap(ring=>ring.slice(1).flatMap((end,i)=>{
  const start=ring[i];
  return [80,10,145,56].some((edge,j)=>Math.abs(start[j%2]-edge)<.002&&Math.abs(end[j%2]-edge)<.002)?[]:[[start,end]];
})));
const rivers=asPath(geo.rivers);
const polities=Object.fromEntries(Object.entries(geo.maps).map(([key,map])=>[key,map.groups.map(group=>({...group,path:asPath(group.rings,true)}))]));

const color=(hex,a)=>hex+Math.round(clamp(a)*255).toString(16).padStart(2,"0");
const ramp=(x,a,b)=>ease(clamp((x-a)/(b-a)));
const mix=(a,b,t)=>a+(b-a)*t;
const smooth=(a,b,t)=>a.map((part,i)=>mix(part,b[i],t));
const view=(center,km,ax=279,ay=466)=>({center,k:63*111.195/km,km,ax,ay});
function change(first,last,t) {
  return view(smooth(first.center,last.center,t),Math.exp(mix(Math.log(first.km),Math.log(last.km),t)),
    mix(first.ax,last.ax,t),mix(first.ay,last.ay,t));
}
function plot(camera,[lon,lat]) {
  const [x,y]=camera.center;
  return [camera.ax+(lon-x)*camera.k*Math.cos(y*Math.PI/180),camera.ay-(lat-y)*camera.k];
}
function transform(camera) {
  const [lon,lat]=camera.center, kx=camera.k*Math.cos(lat*Math.PI/180);
  ctx.translate(camera.ax-lon*kx,camera.ay+lat*camera.k);
  ctx.scale(kx,camera.k);
}
const usualView=view([108.5,32.8],980,271,469);
const worldClip={x:26,y:151,w:488,h:641};
const sceneClip={x:77,y:111,w:437,h:678};
function base() {
  ctx.setTransform(2,0,0,2,0,0);
  ctx.fillStyle=paper;ctx.fillRect(0,0,W,H);
  ctx.globalAlpha=.19;ctx.fillStyle=ctx.createPattern(texture,"repeat");ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
  const stain=ctx.createRadialGradient(270,486,211,270,486,527);
  stain.addColorStop(0,"#694E2800");stain.addColorStop(1,"#69502B4C");
  ctx.fillStyle=stain;ctx.fillRect(0,0,W,H);
  ctx.strokeStyle="#71634C70";ctx.lineWidth=.8;ctx.strokeRect(18,18,W-36,H-36);
  ctx.strokeStyle="#62533A39";ctx.lineWidth=.5;ctx.strokeRect(22,22,W-44,H-44);
}
function water(rect) {
  ctx.fillStyle=sea;ctx.fillRect(rect.x,rect.y,rect.w,rect.h);
  ctx.lineWidth=.65;ctx.strokeStyle="#687F7548";
  for(let y=rect.y+5,i=0;y<rect.y+rect.h;y+=9,i++){
    ctx.beginPath();
    for(let x=rect.x-32+(i%3)*9;x<rect.x+rect.w;x+=26) {
      ctx.moveTo(x,y);ctx.quadraticCurveTo(x+4,y-3,x+8,y);
      ctx.quadraticCurveTo(x+12,y+3,x+16,y);
    }
    ctx.stroke();
  }
}
function ridges(camera,near) {
  const size=near?5.6:3.7;
  ctx.lineWidth=near?.95:.68;ctx.strokeStyle="#685D4976";
  const step=near?1:2;
  for (const line of geo.ridges) for(let i=0;i<line.length;i+=step) {
    const [x,y]=plot(camera,line[i]);
    ctx.beginPath();ctx.moveTo(x-size*1.7,y+size*.55);
    ctx.quadraticCurveTo(x-size,y+size*.2,x-.3,y-size);
    ctx.quadraticCurveTo(x+size*.55,y-size*.1,x+size*1.35,y+size*.58);
    ctx.moveTo(x+size*.39,y+size*.53);ctx.quadraticCurveTo(x+size*.86,y-size*.5,x+size*1.15,y-size*.57);
    ctx.lineTo(x+size*2,y+size*.54);ctx.stroke();
  }
}
function chartGrid(rect,camera) {
  if(camera.km>=120)return;
  const n=.20;
  const [cx,cy]=camera.center;
  const stretch=camera.k*Math.cos(cy*Math.PI/180);
  const west=cx+(rect.x-camera.ax)/stretch;
  const north=cy-(rect.y-camera.ay)/camera.k;
  ctx.strokeStyle="#74634A32";ctx.lineWidth=.48;
  ctx.beginPath();
  for(let lon=Math.ceil(west/n)*n;lon<west+rect.w/stretch;lon+=n){
    const [x]=plot(camera,[lon,cy]);
    ctx.moveTo(x,rect.y);ctx.lineTo(x,rect.y+rect.h);
  }
  for(let lat=Math.floor(north/n)*n;lat>=north-rect.h/camera.k;lat-=n){
    const [,y]=plot(camera,[cx,lat]);
    ctx.moveTo(rect.x,y);ctx.lineTo(rect.x+rect.w,y);
  }
  ctx.stroke();
}
function geography(camera, layers, rect, physical=false) {
  const near=camera.km<200 || physical;
  ctx.save();
  ctx.beginPath();ctx.rect(rect.x,rect.y,rect.w,rect.h);ctx.clip();
  water(rect);
  ctx.save();transform(camera);
  const landShape=near?land:context;
  ctx.fillStyle=paper;ctx.fill(landShape,"evenodd");
  ctx.save();
  ctx.clip(landShape,"evenodd");
  if (!near) for (const layer of layers) for (const group of polities[layer.map]||[]) {
    const main=group.id===layer.hero;
    const fill=main?red:"#9E947E";
    ctx.fillStyle=color(fill,layer.opacity*(main?.22:.17));
    ctx.shadowColor=color(fill,layer.opacity*(main?.22:.11));
    ctx.shadowBlur=3.7;
    ctx.fill(group.path,"evenodd");
    ctx.shadowBlur=0;
  }
  ctx.save();
  ctx.setTransform(2,0,0,2,0,0);
  ctx.globalAlpha=.16;ctx.fillStyle=ctx.createPattern(texture,"repeat");
  ctx.fillRect(rect.x,rect.y,rect.w,rect.h);
  ctx.restore();
  ctx.restore();
  ctx.strokeStyle=color(ink,.76);ctx.lineWidth=(near?1.3:.72)/camera.k;
  ctx.stroke(near?coast:atlasCoast);
  ctx.strokeStyle=color("#746D56",.58);ctx.lineWidth=(near?2:1.2)/camera.k;ctx.stroke(rivers);
  ctx.strokeStyle=color(paper,.87);ctx.lineWidth=(near?.78:.45)/camera.k;ctx.stroke(rivers);
  ctx.restore();
  chartGrid(rect,camera);
  ridges(camera,near);
  ctx.restore();
  ctx.strokeStyle="#6C5E4655";ctx.lineWidth=.7;ctx.strokeRect(rect.x,rect.y,rect.w,rect.h);
}
function writeText([x,y],text,size=13,fill=ink,align="left") {
  ctx.font=`500 ${size}px Noto, "Microsoft YaHei", serif`;
  ctx.fillStyle=fill;ctx.textAlign=align;ctx.textBaseline="middle";
  ctx.fillText(text,x,y);
}
function scale(camera,x,y) {
  const n=Math.round(camera.km/ (camera.km>=100?100:10))* (camera.km>=100?100:10);
  const length=n*camera.k/111.195;
  ctx.strokeStyle=ink;ctx.lineWidth=.8;
  ctx.beginPath();ctx.moveTo(x,y+5);ctx.lineTo(x,y);ctx.lineTo(x+length,y);ctx.lineTo(x+length,y+5);ctx.stroke();
  writeText([x,y+16],n+" 公里",10);
}
const textTag=(loc,text,{main=false,opacity=1,slip=0,kind="local"}={})=>{
  const [x,y]=loc;
  if(x<32 || x>W-32 || y<146 || y>812) return "";
  const fs=kind==="local"?12.5:16;
  const height=fs*text.length+10;
  const tx=x+8,ty=y-12+slip;
  const content=[...text].map((letter,i)=>`<tspan x="7" y="${10+i*fs}">${letter}</tspan>`).join("");
  return `<g transform="translate(${tx.toFixed(2)} ${ty.toFixed(2)})" opacity="${opacity.toFixed(3)}">
  <path d="M0 8l-8 4" stroke="${main?red:"#74644C"}" stroke-width=".7"/>
  <rect x="0" y="0" width="15" height="${height}" fill="#EEE3CC" stroke="${main?red:"#897860"}" stroke-width="${main?1.2:.5}"/>
  <text text-anchor="middle" dominant-baseline="middle" font-family="Noto, Microsoft YaHei, serif" font-size="${fs}" fill="#3B3A36">${content}</text></g>`;
};
function setText(values) {
  stageText.forEach((element,index)=>element.textContent=values[index]||"");
}
function setSVG(actors) { svg.innerHTML=actors; }
function setScene(kind,values) {
  shell.dataset.kind=kind;
  sheet.hidden=kind!=="roles";
  setText(values);
  captions.textContent="";
  base();
}

function settle(list,camera) {
  const assigned=[];
  const dots=list.filter(item=>!item.event_place.off_map).map(item=>({...item,at:plot(camera,item.event_place.coords)}));
  for(const item of dots) {
    let selected=item.at;
    outer: for(let ring=0;ring<9;ring++) for(let i=0;i<Math.max(1,ring*7);i++){
      const t=i/Math.max(1,ring*7)*Math.PI*2+ring*.41;
      const picked=[item.at[0]+11*ring*Math.cos(t),item.at[1]+11*ring*Math.sin(t)];
      if(picked[0]<48||picked[0]>478||picked[1]<197||picked[1]>734) continue;
      if(assigned.every(other=>Math.hypot(other.mark[0]-picked[0],other.mark[1]-picked[1])>=9.7)){
        selected=picked;break outer;
      }
    }
    assigned.push({...item,mark:selected});
  }
  return assigned;
}
function overview(song=false) {
  const list=song?DATA.actors.filter(actor=>actor.chapter_id===DATA.south.id):DATA.actors;
  setScene("overview",[song?"宋辽金元":"序章",song?"宋辽金元":"三千年的人",list.length+" 则故事",song?"960—1368":"",
    song?"年例取本段首张 015 分镜 · 其余故事人物均按原数据落点":"图外类别保留在下侧边栏 · 人物密度反映收录分布"]);
  const camera=song?view([110,33],790,270,473):usualView;
  geography(camera,[{map:song?"song":"today",hero:song?"Northern Song":"",opacity:1}],worldClip);
  if(song){
    writeText([47,181],"天下",10,"#974A33");
    writeText([82,181],DATA.south.background.realm,11.3);
    writeText([47,204],"社会",10,"#974A33");
    writeText([82,204],DATA.south.background.society,11.3);
    writeText([47,227],"局势",10,"#974A33");
    writeText([82,227],DATA.south.background.situation,11.3);
  }
  const figures=settle(list,camera);
  const tags=song?[[[114.35,34.80],"开封"],[[120.16,30.25],"临安"],[[113.08,22.25],"崖山"]]:[];
  const outside=list.filter(item=>item.event_place.off_map);
  if(outside.length)writeText([370,768],"图外 "+outside.length+" 则",11,"#655945");
  const bodies=figures.map((row)=>{
    const [x,y]=row.mark;
    if(Math.hypot(x-row.at[0],y-row.at[1])>2){
      ctx.beginPath();ctx.moveTo(...row.at);ctx.lineTo(x,y-1);
      ctx.strokeStyle="#6E5D403E";ctx.lineWidth=.5;ctx.stroke();
    }
    return actor({x,y,role:row.role,style:row.style,pose:row.pose,height:row.stop?12.5:11.2,accent:true,id:row.story_id});
  });
  outside.forEach((row,i)=>bodies.push(actor({x:410+i*16,y:746,height:12.5,role:row.role,style:row.style,pose:row.pose,accent:true,id:row.story_id})));
  const legend=[["watch","守望"],["guard","死守"],["walk","远行"],["write","书写"],["kneel","跪伏"],["fall","牺牲"]];
  legend.forEach(([pose,label],i)=>{
    const x=62+i*79;
    bodies.push(actor({x,y:860,height:21,pose,role:"scholar",accent:true}));
    writeText([x,883],label,10.5,ink,"center");
  });
  setSVG(bodies.join("")+tags.map(([xy,name])=>textTag(plot(camera,xy),name,{main:true})).join(""));
  scale(camera,44,759);
  shell.dataset.actors=String(figures.length+outside.length);
}
function roleSheet() {
  setScene("roles",["角色样张","衣冠与姿态","六个角色 · 四个姿态","","皮影以轮廓区分角色，关节独立，可交替摆动"]);
  setSVG("");
  sheet.replaceChildren();
  for(const [style,label] of [["song","宋代"],["modern","近现代"]]){
    const block=document.createElement("section");block.className="role-group";
    const title=document.createElement("h2");title.textContent=label;block.append(title);
    const table=document.createElement("table");table.className="role-matrix";
    const cols=DATA.rules.sheet_poses.map(row=>row[1]);
    table.innerHTML="<thead><tr><th></th>"+cols.map(l=>"<th>"+l+"</th>").join("")+"</tr></thead>";
    const body=document.createElement("tbody");
    for(const [role,label] of DATA.rules.sheet){
      const row=document.createElement("tr");
      row.innerHTML="<th scope=\"row\">"+label+"</th>"+DATA.rules.sheet_poses.map(([pose])=>'<td><svg viewBox="0 0 68 42">'+actor({x:34,y:40,height:34,role,style,pose,accent:true})+"</svg></td>").join("");
      body.append(row);
    }
    table.append(body);block.append(table);sheet.append(block);
  }
  shell.dataset.actors="48";
}
function line(points,color,width=1.4,dash=[]) {
  if(points.length<2)return;
  ctx.strokeStyle=color;ctx.lineWidth=width;ctx.lineCap="round";ctx.lineJoin="round";ctx.setLineDash(dash);
  ctx.beginPath();ctx.moveTo(...points[0]);points.slice(1).forEach(xy=>ctx.lineTo(...xy));ctx.stroke();ctx.setLineDash([]);
}
function pathAt(points,p){
  const distances=points.slice(1).map((xy,i)=>Math.hypot(xy[0]-points[i][0],(xy[1]-points[i][1])*1.07));
  const total=distances.reduce((a,b)=>a+b,0);
  let left=clamp(p)*total;
  for(let i=0;i<distances.length;i++){
    if(left<=distances[i])return smooth(points[i],points[i+1],left/(distances[i]||1));
    left-=distances[i];
  }
  return points.at(-1);
}
function light(rect,level,focus,warm=0) {
  ctx.save();
  ctx.beginPath();ctx.rect(rect.x,rect.y,rect.w,rect.h);ctx.clip();
  if(warm>0){ctx.fillStyle=color("#9C6235",warm*.20);ctx.fillRect(rect.x,rect.y,rect.w,rect.h);}
  if(level>0){
    const halo=ctx.createRadialGradient(focus[0],focus[1],5,focus[0],focus[1],132);
    halo.addColorStop(0,"#B37B3E17");halo.addColorStop(.44,color("#36271B",level*.29));halo.addColorStop(1,color("#22201D",level*.72));
    ctx.fillStyle=halo;ctx.fillRect(rect.x,rect.y,rect.w,rect.h);
  }
  ctx.restore();
}
function sourceCaption(t) {
  for(const clip of DATA.sound.yashan.voice.clips){
    const lines=DATA.voice[clip.shot].sentences;
    const ms=(t-clip.start)*1000;
    const e=lines.slice(0,clip.sentences??lines.length).find(entry=>ms>=entry.start&&ms<entry.end);
    if(e)return e.text;
  }
  return "";
}
function yashan(t) {
  const sample=DATA.yashan;
  const p=Object.fromEntries(Object.entries(sample.places).map(([id,value])=>[id,value.coords]));
  const heading=t>15.6?"1279 年":"";
  setScene("dynamic",["崖山","朝廷退到海上","",heading,"航路、船阵与取水方向均为示意 · 研究用小样"]);
  const path=sample.shots[2].actions.find(a=>a.type==="route").paths[0].map(id=>p[id]);
  const shipProgress=ramp(t,2.65,8.15);
  const boatPath=pathAt(path,shipProgress);
  let camera=change(usualView,view([118.1,27.2],315,328,445),ramp(t,0,2.4));
  if(t>2.65)camera=change(camera,view(boatPath,315,328,445),ramp(t,2.65,3.4));
  if(t>8)camera=change(view(boatPath,315,328,445),view([113.15,21.87],34,315,485),ramp(t,8,10.30));
  const projection=xy=>plot(camera,xy);
  const loss=ramp(t,15.6,17.6);
  geography(camera,[{map:"south",hero:"Southern Song",opacity:1-loss},{map:"yuan",hero:"",opacity:loss}],sceneClip);
  const traveled=Array.from({length:Math.ceil(30*shipProgress)+1},(_,i)=>pathAt(path,shipProgress*i/(Math.ceil(30*shipProgress)||1)));
  ctx.save();ctx.beginPath();ctx.rect(sceneClip.x,sceneClip.y,sceneClip.w,sceneClip.h);ctx.clip();
  if(t<12.8)line(traveled.map(projection),color(ink,.58*(1-ramp(t,8.4,12.8))),1.2,[4,5]);
  const four=sample.shots[3].actions.find(a=>a.compact).paths[0];
  const settled=ramp(t,8.35,11.2);
  const points=four.map((id,i)=>smooth(pathAt(path,shipProgress-(.025*i+.005)),p[id],settled));
  if(settled>0)line(points.map(projection),color("#665440",.76*settled*(1-loss)),1.1);
  if(t>10.7)line([projection(p.yashan),projection(p.shuidao)],color(red,.78*(1-ramp(t,12.25,14.2))),1.2,[4,5]);
  ctx.restore();
  const night=ramp(t,11.7,13.5);
  const focus=projection(smooth(boatPath,points[0],settled));
  light(sceneClip,night,focus,ramp(t,10,11.8)*(1-night));
  const boats=points.map((xy,i)=>{
    const [a,b]=projection(xy), d=ramp(t,15.5+i*.72,16.75+i*.72);
    const x=a+[0,-11,6,-6][i]*(1-settled), y=b+[0,4,12,16][i]*(1-settled);
    const ship=boat({x,y,size:mix(24,42,settled),alpha:1-d*.78,angle:mix(-18,0,settled),light:1-d,lead:i===0});
    const vapor=d>0&&d<1?`<path transform="translate(${x.toFixed(2)} ${y.toFixed(2)})" d="M0 0q-6-8 0-14t1-18" fill="none" stroke="#574337" stroke-width="1.2" opacity="${(.38*Math.sin(Math.PI*d)).toFixed(3)}"/>`:"";
    const dot=d>=.68?`<circle cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" r="2.2" fill="${red}"/>`:"";
    return ship+vapor+dot;
  }).join("");
  const tags= (t<6.5?textTag(projection(p.linan),"临安",{opacity:1-ramp(t,3.8,5.5)}):"")+
    (t>7?textTag(projection(p.yashan),"崖山",{main:true,opacity:ramp(t,7,8.2)}):"")+
    (t>11.05?textTag([focus[0]-42,focus[1]+35],"断水",{main:true,slip:-22*(1-ramp(t,11.05,11.65)),opacity:ramp(t,11.05,11.45)*(1-ramp(t,16.3,17))}):"");
  setSVG(boats+tags);
  scale(camera,44,754);
  captions.textContent=sourceCaption(t);
}

function yizhou(t) {
  const sample=DATA.yizhou;
  const p=Object.fromEntries(Object.entries(sample.places).map(([id,value])=>[id,value.coords]));
  setScene("dynamic",["伊州","一城守望","","","800年年例为背景 · 三城当时仍由唐军坚守"]);
  const start=view([96.9,39.2],305,284,470);
  const local=view([93.51,42.82],32,326,486);
  const camera=change(start,local,ramp(t,7.2,9.6));
  const at=xy=>plot(camera,xy);
  const landChange=ramp(t,3,6);
  geography(camera,[{map:"tang",hero:"Tang Dynasty",opacity:1-landChange},{map:"retreat",hero:"",opacity:landChange}],sceneClip);
  const paths=sample.shots[1].actions.find(a=>a.type==="break").paths;
  ctx.save();ctx.beginPath();ctx.rect(sceneClip.x,sceneClip.y,sceneClip.w,sceneClip.h);ctx.clip();
  let segment=0;
  for(const names of paths) for(let i=0;i<names.length-1;i++){
    const a=at(p[names[i]]),b=at(p[names[i+1]]);
    const broken=ramp(t,2.35+segment*.67,2.95+segment*.67);
    line([a,b],color(ink,.88*(1-broken)),1.55);
    if(broken>0)line([a,b],color(ink,.25*broken*(1-ramp(t,6.7,9.9))),.85,[3,5]);
    segment++;
  }
  for(const name of ["anxi","beiting","yizhou"]){
    if(!landChange)continue;
    const xy=at(p[name]);ctx.beginPath();ctx.arc(...xy,name==="yizhou"?6:4.5,0,Math.PI*2);
    ctx.strokeStyle=color(red,landChange*(1-ramp(t,9,10.6)));ctx.lineWidth=1.15;ctx.stroke();
  }
  ctx.restore();
  const stay=at(p.yizhou);
  const warm=ramp(t,7.2,9);
  const dark=ramp(t,9.4,11.2);
  light(sceneClip,.86*dark,stay,warm*(1-dark));
  const watch=actor({x:stay[0],y:stay[1]+18,role:"general",style:"song",pose:"watch",height:mix(15,56,ramp(t,7.3,9.6)),accent:true,t:t/3});
  const status=textTag([stay[0]+44,stay[1]-21],"失联十余年",{main:true,kind:"note",slip:-30*(1-ramp(t,5,5.68)),opacity:ramp(t,5,5.55)});
  const links=["anxi","beiting","changan"].map(key=>textTag(at(p[key]),sample.places[key].name,{opacity:1-ramp(t,7.1,8.8)})).join("");
  setSVG(watch+status+links+textTag([stay[0]-45,stay[1]+17],"伊州",{main:true}));
  scale(camera,44,754);
}

window.LOOK_DEV={
  render:(kind,t=0)=>{
    if(kind==="prologue")overview();
    else if(kind==="song")overview(true);
    else if(kind==="roles")roleSheet();
    else if(kind==="yashan")yashan(t);
    else if(kind==="yizhou")yizhou(t);
    else throw Error("未知样张："+kind);
    return {at:t,kind,actors:shell.dataset.actors};
  }, ready:true
};
window.LOOK_DEV.render("prologue");
