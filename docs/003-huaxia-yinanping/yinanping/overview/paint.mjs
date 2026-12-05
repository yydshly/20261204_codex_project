import { clamp,ease,unitAt } from "./timeline.mjs";
import {buildDirection,deliveryState,stageAt,symbolFor} from "./direction.mjs";
import {buildTravel,travelAt} from "./travel.mjs";

const PAPER="#EFE2C2",SEA="#C5D1C7",INK="#39352D",RED="#A44734",PALE="#846D52";
const lerp=(a,b,x)=>a+(b-a)*x;
const range=(t,a,b)=>ease((t-a)/(b-a));
const rgba=(hex,a)=>hex+Math.round(clamp(a)*255).toString(16).padStart(2,"0");
const VERTICAL_SCALE=1.48;
const pairs={
  changan:[108.94,34.26],kaifeng:[114.35,34.80],yanyun:[116.40,39.90],
  suzhou:[120.62,31.30],huangzhou:[114.87,30.45],
};

function shape(rings,closed=false) {
  const path=new Path2D();
  for(const ring of rings) {
    if(ring.length<2) continue;
    path.moveTo(ring[0][0],-ring[0][1]);
    for(const [lon,lat] of ring.slice(1)) path.lineTo(lon,-lat);
    if(closed) path.closePath();
  }
  return path;
}
function loadArt(url) {
  const image=new Image();image.src=url;
  return image.decode().then(()=>image);
}
export const assets={
  scenic:["pass","city","palace","tents","fleet","house","study","ferry","hill","prison"].map(s=>"scenery-"+s),
  props:["letter","chest","book","memorial","order","lantern","jug","loom","quilt"].map(s=>"prop-"+s),
  effects:["fire","smoke","waves","dust","rain","snow","sails","horsemen"].map(s=>"effect-"+s),
  cast:["general","soldier","scholar","woman","child","rider"].map(s=>"role-"+s),
  panels:["zong","yue","diao","yashan"].map(s=>"panel-"+s),
};
export async function loadStage() {
  const art=Object.fromEntries(await Promise.all(Object.values(assets).flat().map(async name=>
    [name,await loadArt(new URL("stage/"+name+".webp",import.meta.url))])));
  art.paper=await loadArt(new URL("../assets/tour/xuan-paper.webp",import.meta.url));
  return art;
}

export function makePainter(canvas,geo,art,chapter,schedule,reading) {
  const flat=document.createElement("canvas");
  const base=flat.getContext("2d");
  const ctx=canvas.getContext("2d",{alpha:false});
  const land=shape(geo.context,true), nearLand=shape(geo.land,true);
  const coast=shape(geo.coast), rivers=shape(geo.rivers);
  const inkRidges=geo.ridges.flatMap(r=>r.filter((_,j)=>j%3===0));
  const maps=Object.fromEntries(Object.entries(geo.maps).map(([id,m])=>[id,{
    ...m, groups:m.groups.map(g=>({...g,shape:shape(g.rings,true)})),
  }]));
  const huai=geo.rivers.reduce((best,ring)=>{
    const candidate=ring.filter(([x,y])=>x>=111&&x<=121&&y>=31.9&&y<=34.9);
    return candidate.length>best.length&&candidate.length/ring.length>.55?candidate:best;
  },[]);
  const segments=schedule.units;
  const words=reading?.captions||[];
  const wordMap=new Map(segments.map(u=>[u.key,words.filter(w=>w.key===u.key)]));
  const directions=buildDirection(segments,words);
  const journeys=buildTravel(segments,words);
  const continuity=segments.map((_,index)=>deliveryState(segments,index));
  const costumes=new Map();
  const homes=schedule.stories.map((story,i)=>({...story,position:i}));
  let W=540,H=960,S=1,ratio=2,key="",wide=false;
  let panel=null,hits=[];

  function dimensions(w,h,pixelRatio) {
    W=w;H=h;ratio=pixelRatio;
    wide=w>h*.92;
    S=Math.min(W/540,H/(wide?760:960));
    for(const surface of [canvas,flat]){
      if(surface.width!==Math.round(w*ratio)||surface.height!==Math.round(h*ratio)){
        surface.width=Math.round(w*ratio);surface.height=Math.round(h*ratio);key="";
      }
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    base.setTransform(ratio,0,0,ratio,0,0);
  }
  function fill(color,context=ctx) {
    context.fillStyle=color;context.fillRect(0,0,W,H);
  }
  function circle(x,y,r,fillColor,strokeColor) {
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);
    if(fillColor){ctx.fillStyle=fillColor;ctx.fill();}
    if(strokeColor){ctx.strokeStyle=strokeColor;ctx.lineWidth=1.1*S;ctx.stroke();}
  }
  function text(value,x,y,size=19,color=INK,align="center",weight=400) {
    ctx.font=`${weight} ${size*S}px Song,"Microsoft YaHei",serif`;
    ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillStyle=color;ctx.fillText(value,x,y);
  }
  function line(points,color,width=1.3,dashes=[],context=ctx) {
    if(points.length<2) return;
    context.save();context.strokeStyle=color;context.lineWidth=width*S;context.lineCap="round";
    context.lineJoin="round";context.setLineDash(dashes.map(x=>x*S));context.beginPath();
    context.moveTo(...points[0]);for(const pt of points.slice(1)) context.lineTo(...pt);
    context.stroke();context.restore();
  }
  function project(camera,[lon,lat]) {
    return [W*camera.ax+(lon-camera.lon)*camera.k*Math.cos(camera.lat*Math.PI/180),H*camera.ay-(lat-camera.lat)*camera.k*VERTICAL_SCALE];
  }
  const camera=(coords,k,ax=.535,ay=.47)=>({lon:coords[0],lat:coords[1],k,ax,ay});
  const morph=(a,b,t)=>Object.fromEntries(Object.keys(a).map(k=>[k,lerp(a[k],b[k],t)]));
  function cameraFor(unit,coordOverride) {
    const k=Math.min(W/48,H/56);
    if(unit.kind!=="story") return camera(unit.thread===3?[112,34]:[108,34],k);
    const center=coordOverride||unit.stories[0].event_place.coords;
    if(unit.level==="C") {
      const selected=unit.stories.map(s=>s.event_place.coords);
      const bounds=[0,1].map(i=>[Math.min(...selected.map(p=>p[i])),Math.max(...selected.map(p=>p[i]))]);
      const mid=bounds.map(p=>(p[0]+p[1])/2);
      return camera(mid,k*(selected.length===1?1.42:1.12),.52,.46);
    }
    return camera(center,k*(unit.level==="A"?2.8:2.5),wide?.49:.52,.47);
  }
  function travelling(unit,clock) {
    const route=journeys.get(unit.key);
    return route?travelAt(route,clock):null;
  }
  function cameraForTravel(unit,trip) {
    const follow=trip&&trip.mode!=="letter";
    const finish=cameraFor(unit,follow?trip.position:null);
    if(follow&&unit.level==="C") [finish.lon,finish.lat]=trip.position;
    if(!trip)return finish;
    const from=trip.points[0].coords;
    const xy=trip.mode==="letter"?from.map((n,i)=>lerp(n,trip.points.at(-1).coords[i],.48)):
      from.map((n,i)=>lerp(n,trip.location[i],trip.distance<6?.53:.9));
    const width=clamp(trip.distance/11,.34,1);
    const vista=camera(xy,Math.min(W/39,H/56)*(3.1-width),.50,.485);
    return morph(finish,vista,trip.visibility);
  }
  function cameraForClock(index,u,elapsed,trip) {
    const finish=cameraForTravel(u,trip);
    if(index===0||elapsed>=2050) return finish;
    const prior=segments[index-1];
    const start=cameraForTravel(prior,travelling(prior,prior.end));
    const far=Math.hypot(finish.lon-start.lon,finish.lat-start.lat)>9 && start.k/finish.k>.55;
    if(!far)return morph(start,finish,range(elapsed,0,2050));
    const bridge=morph(start,finish,.55);
    bridge.k=Math.min(start.k,finish.k)*.68;
    return elapsed<920?morph(start,bridge,range(elapsed,0,920)):morph(bridge,finish,range(elapsed,920,2050));
  }
  function world(camera,mapId) {
    const cache=[W,H,ratio,mapId,camera.lon,camera.lat,camera.k,camera.ax,camera.ay].map(x=>typeof x==="number"?x.toFixed(3):x).join("|");
    if(cache===key) return;
    key=cache;
    fill(SEA,base);
    base.strokeStyle="#78928647";base.lineWidth=.58*S;
    for(let y=0,j=0;y<H;y+=10*S,j++) {
      base.beginPath();
      for(let x=-11+(j%3)*8*S;x<W;x+=26*S){base.moveTo(x,y);base.quadraticCurveTo(x+5*S,y-2.3*S,x+10*S,y);}
      base.stroke();
    }
    const proj=xy=>project(camera,xy);
    const origin=proj([0,0]),k=camera.k,landShape=k>29*S?nearLand:land;
    base.save();base.translate(...origin);base.scale(k*Math.cos(camera.lat*Math.PI/180),k*VERTICAL_SCALE);
    base.fillStyle=PAPER;base.fill(landShape,"evenodd");
    base.save();base.clip(landShape,"evenodd");
    const group=maps[mapId]?.groups||[];
    const highlight=mapId==="dadu"||mapId==="yuan-linan"?"Yuan":
      ["yanyun","kaifeng","jingkang"].includes(mapId)?"Northern Song":"Southern Song";
    for(const g of group){
      const major=g.id.includes(highlight);
      base.fillStyle=major?"#BD614340":"#877A6626";
      base.fill(g.shape,"evenodd");
      base.lineWidth=.44*S/k;base.strokeStyle=major?"#9E513559":"#80756739";base.stroke(g.shape);
    }
    base.save();base.setTransform(ratio,0,0,ratio,0,0);base.globalCompositeOperation="multiply";base.globalAlpha=.15;
    base.fillStyle=base.createPattern(art.paper,"repeat");base.fillRect(0,0,W,H);base.restore();
    base.restore();
    base.strokeStyle="#39372D92";base.lineWidth=.92*S/k;base.stroke(landShape);
    if(k>29*S){base.strokeStyle="#443D315F";base.lineWidth=.42*S/k;base.stroke(coast);}
    base.strokeStyle="#59736783";base.lineWidth=1.45*S/k;base.stroke(rivers);
    base.strokeStyle="#ECDFC098";base.lineWidth=.64*S/k;base.stroke(rivers);
    base.restore();
    for(const xy of inkRidges) {
      const [x,y]=proj(xy);
      if(x<0||x>W||y<0||y>H) continue;
      line([[x-7*S,y+3*S],[x-3*S,y-2*S],[x,y-6*S],[x+5*S,y+3*S]],"#584D3F49",.78,[],base);
      line([[x+2*S,y+1*S],[x+6*S,y-3*S],[x+10*S,y+3*S]],"#584D3F34",.56,[],base);
    }
  }
  function slip(lines,x,y,style,opacity=1,drop=1) {
    if(opacity<.01||!lines?.length) return;
    const font=style==="thread"?20:15;
    const horizontal=style==="year";
    const cols=horizontal?1:lines.length;
    const height=horizontal?25:Math.max(...lines.map(s=>[...s].length))*font+16;
    const width=horizontal?Math.max(62,lines[0].length*11+9):cols*(font+10);
    ctx.save();ctx.globalAlpha=opacity;
    ctx.translate(x,y-(1-drop)*26*S);
    ctx.rotate(Math.sin(drop*Math.PI)*.05);
    ctx.fillStyle="#F2E5C8";ctx.fillRect(-width*S/2,-9*S,width*S,height*S);
    ctx.strokeStyle=style==="status"?RED:"#887154";ctx.lineWidth=(style==="status"?1.2:.54)*S;
    ctx.strokeRect(-width*S/2,-9*S,width*S,height*S);
    if(style==="thread"){ctx.fillStyle=RED;ctx.fillRect(-width*S/2,-9*S,width*S,3*S);}
    if(horizontal) text(lines[0],0,3*S,12,RED);
    else lines.forEach((word,i)=>[...word].forEach((char,j)=>text(char,((cols-1)/2-i)*(font+10)*S,
      (5+j*font)*S,font,style==="status"?RED:INK)));
    ctx.restore();
  }
  function sprite(name,x,y,maxHeight,{width=Infinity,alpha=1,dark=false,fold=1,sway=0,face=1}={}) {
    const im=art[name];if(!im||alpha<.01) return;
    const f=Math.min(maxHeight/im.height,width/im.width),w=im.width*f,h=im.height*f;
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(sway);
    ctx.scale(face,Math.max(.045,fold));
    if(fold<.93){
      ctx.fillStyle="#42332246";ctx.beginPath();ctx.ellipse(0,1,w*.47,h*.10*(1-fold),0,0,Math.PI*2);ctx.fill();
    }
    if(dark)ctx.filter="grayscale(1) brightness(.33) sepia(.16)";
    ctx.drawImage(im,-w*.5,-h,w,h);ctx.restore();
  }
  function costume(role) {
    const key=role.role+":"+role.tone+":"+role.style;
    if(costumes.has(key))return costumes.get(key);
    const source=art["role-"+role.role];
    const sheet=document.createElement("canvas");
    sheet.width=source.width;sheet.height=source.height;
    const render=sheet.getContext("2d");
    render.filter=role.style==="opponent"?"grayscale(1) brightness(.37)":
      `hue-rotate(${role.tone}deg) saturate(.86)`;
    render.drawImage(source,0,0);
    costumes.set(key,sheet);
    return sheet;
  }
  function puppet(role,x,y,height,face,opacity) {
    if(role.alpha*opacity<.018)return;
    const im=costume(role);
    const width=height*im.width/im.height;
    ctx.save();ctx.translate(x,y);ctx.scale(face,Math.max(.07,role.fold));
    ctx.globalAlpha=role.alpha*opacity*(role.style==="memory"?.57:1);
    if(!role.wrist&&!role.ankles)ctx.drawImage(im,-width/2,-height,width,height);
    else {
      // Pivot small parts of the original cutout to suggest the puppet's rods.
      const cuts=[];
      if(role.wrist)cuts.push({rect:[width*.02,-height*.59,width*.48,height*.35],angle:role.wrist});
      if(role.ankles)cuts.push({rect:[-width/2,-height*.24,width,height*.24],angle:role.ankles});
      const body=new Path2D();body.rect(-width/2,-height,width,height);
      for(const {rect} of cuts)body.rect(...rect);
      ctx.save();ctx.clip(body,"evenodd");
      ctx.drawImage(im,-width/2,-height,width,height);ctx.restore();
      for(const {rect,angle} of cuts){
        const [x,y,w]=rect,hinge=x+w*.45;
        ctx.save();
        ctx.translate(hinge,y);ctx.rotate(angle);ctx.translate(-hinge,-y);
        ctx.beginPath();ctx.rect(...rect);ctx.clip();
        ctx.drawImage(im,-width/2,-height,width,height);ctx.restore();
      }
    }
    ctx.restore();
  }
  function plaque(value,x,y,{tone=INK,size=15,alpha=1,lead=false}={}) {
    if(alpha<.02)return;
    ctx.save();ctx.globalAlpha=alpha;
    ctx.font=`500 ${size*S}px Song,"Microsoft YaHei",serif`;
    const width=ctx.measureText(value).width+15*S;
    const h=22*S;
    ctx.fillStyle=lead?"#F6E5C5":"#F1E6CF";
    const left=x-width/2;
    ctx.fillRect(left,y-h/2,width,h);
    ctx.strokeStyle=lead?RED:"#8B745798";ctx.lineWidth=(lead?1:.6)*S;
    ctx.strokeRect(left,y-h/2,width,h);
    if(lead){ctx.fillStyle=RED;ctx.fillRect(left,y-h/2,2.1*S,h);}
    text(value,x,y+.4*S,size,tone);
    ctx.restore();
  }
  function marker(story,x,y,style="memory",alpha=1) {
    const {color,kind,glyph}=symbolFor(story);
    const full=style!=="memory";
    const r=(full?10.3:4.1)*S;
    ctx.save();ctx.globalAlpha=alpha*(full?1:.67);
    ctx.beginPath();
    if(kind==="guard"){
      ctx.moveTo(x,y-r);ctx.lineTo(x+r,y);ctx.lineTo(x,y+r);ctx.lineTo(x-r,y);ctx.closePath();
    }else if(kind==="writing"){
      ctx.rect(x-r*.79,y-r*.79,r*1.58,r*1.58);
    }else if(kind==="travel"){
      ctx.moveTo(x,y-r);ctx.lineTo(x+r*.92,y+r*.77);ctx.lineTo(x-r*.92,y+r*.77);ctx.closePath();
    }else ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fillStyle=full?"#F1E2C5":color;ctx.fill();
    ctx.strokeStyle=color;ctx.lineWidth=(full?1.4:.75)*S;ctx.stroke();
    if(full)text(glyph,x,y+(kind==="travel"?1.8:0)*S,10.6,color);
    ctx.restore();
  }
  function coastCue(mapId,camera,u,p) {
    const dots=pins=>pins.forEach(([point,label],i)=>{
      const [x,y]=project(camera,point),a=range(p,i*.12,i*.12+.32);
      circle(x,y,4.2*S,rgba(RED,a*.8));
      if(a>.7)text(label,x+8*S,y-10*S,14,INK,"left");
    });
    if(u.thread===1){
      const [x,y]=project(camera,pairs.yanyun);
      ctx.save();ctx.globalAlpha=.32*p;ctx.fillStyle="#827763";
      ctx.beginPath();ctx.ellipse(x,y,64*S,27*S,-.15,0,Math.PI*2);ctx.fill();ctx.restore();
      const border=maps[mapId]?.groups.find(g=>g.id.includes("Liao"));
      if(border) {
        ctx.save();ctx.beginPath();ctx.ellipse(x,y,92*S,38*S,-.15,0,Math.PI*2);ctx.clip();
        const o=project(camera,[0,0]);ctx.translate(...o);
        ctx.scale(camera.k*Math.cos(camera.lat*Math.PI/180),camera.k*VERTICAL_SCALE);
        ctx.lineWidth=1.6*S/camera.k;ctx.strokeStyle=rgba(RED,p*.8);ctx.stroke(border.shape);ctx.restore();
      }
      dots([[pairs.yanyun,"燕云"]]);
    }
    if(u.thread===2)dots([[pairs.kaifeng,"开封"],[pairs.suzhou,"苏州"],[pairs.huangzhou,"黄州"]]);
    if(u.thread===3 && huai.length>2){
      line(huai.map(point=>project(camera,point)),rgba(RED,.9*p),1.8);
      const [x,y]=project(camera,huai[Math.floor(huai.length/2)]);
      text("淮河",x,y+14*S,15,RED);
    }
    if(u.thread===4 && p>.10) {
      const polys=maps.south.groups.filter(g=>/Mongol|Yuan/.test(g.id));
      const o=project(camera,[0,0]);ctx.save();ctx.translate(...o);
      ctx.scale(camera.k*Math.cos(camera.lat*Math.PI/180),camera.k*VERTICAL_SCALE);
      ctx.beginPath();ctx.rect(74,-59,67,12+21*p);ctx.clip();
      ctx.fillStyle=rgba("#A35F50",p*.16);
      for(const g of polys)ctx.fill(g.shape,"evenodd");
      ctx.restore();
    }
  }
  function memories(index,camera,u) {
    const completed=new Set(continuity[index].previous.map(story=>story.id));
    for(const s of homes) {
      if(!completed.has(s.id)) continue;
      const [rawX,rawY]=project(camera,s.event_place.coords);
      const off=4.2*S;const x=rawX+Math.cos(s.position*2.4)*off,y=rawY+Math.sin(s.position*2.4)*off;
      if(x<11*S||x>W-11*S||y<20*S||y>H-82*S)continue;
      if(u.kind==="closing"&&s.level!=="C"){
        sprite("role-"+s.cast.role,x,y,21*S,{alpha:s.level==="A"?.75:.54});
        circle(rawX,rawY,1.75*S,RED);
      }else marker(s,x,y,"memory",u.thread===s.thread?.91:.5);
      hits.push({x,y,story:s});
    }
  }
  function chapterTitle(u,progress) {
    const load=u.kind==="era";
    [...chapter.title].forEach((char,i)=>text(char,48*S,(105+i*(load?51:28))*S,load?45:25,INK,"center",500));
    if(load) text(chapter.years,48*S,332*S,18,RED);
    if(u.kind==="thread"){
      const x=W-56*S,y=114*S;
      slip(u.sign,x,y,"thread",1,range(progress,0,.6/(u.end-u.start)*1000));
    }
  }
  function labelStory(story,camera,elapsed,i,count) {
    const act=range(elapsed,i*230,i*230+500);
    if(!act)return;
    const [x,y]=project(camera,story.event_place.coords);
    const r=(2+3.2*act)*S;
    circle(x,y,r*(2.9-act),rgba(RED,.10*(1-act)));
    marker(story,x,y,"focus",act);
    const dx=count>1?(i%2?-1:1)*(22+i*4)*S:22*S;
    const lx=clamp(x+dx,43*S,W-43*S),ly=clamp(y-(25+12*i)*S,150*S,H-180*S);
    line([[x,y],[lx,ly+13*S]],"#83574062",.75);
    const show=story.brief?.split("，",1)[0]||story.year+"年";
    const label=story.name+" · "+show;
    const pad=62*S;
    plaque(label,clamp(lx,pad,W-pad),ly,{size:12,alpha:act,tone:symbolFor(story).color});
    hits.push({x,y,story});
  }
  function journey(story,camera,trip,t) {
    const {mode,visibility,points,trail,travelers,location}=trip;
    if(visibility<.02)return;
    const color=symbolFor(story).color;
    const projectPoint=point=>project(camera,point);
    const from=projectPoint(points[0].coords);
    const head=projectPoint(location);
    const cycle=Math.floor(t/74)*.72;
    const boat=mode==="sail";
    line(points.map(point=>projectPoint(point.coords)),rgba(color,.42*visibility),1.55,[4,5]);
    line(trail.map(projectPoint),rgba(color,.84*visibility),2,[5,3]);
    for(const point of [points[0],points.at(-1)]){
      const [x,y]=projectPoint(point.coords);
      if(x<53*S||x>W-53*S||y<137*S||y>H-208*S)continue;
      circle(x,y,3.3*S,rgba(color,visibility*.80));
      if(Math.hypot(x-head[0],y-head[1])>61*S){
        plaque(point.name,x,y-17*S,{tone:color,size:13,alpha:visibility});
      }
    }
    travelers.forEach((traveler,index)=>{
      const [x,y]=projectPoint(traveler.coords);
      const [before,after]=traveler.direction.map(projectPoint);
      const dx=after[0]-before[0],dy=after[1]-before[1];
      const length=Math.hypot(dx,dy)||1;
      const spread=(index===0?0:index===1?-25:29)*S;
      const stepBack=mode==="walk"?index*10*S:0;
      const tx=x-(dy*spread+dx*stepBack)/length;
      const ty=y+(dx*spread-dy*stepBack)/length;
      const alpha=visibility*traveler.fade;
      if(mode==="letter"){
        const arc=Math.min(38*S,Math.hypot(x-from[0],y-from[1])*.24)*Math.sin(trip.progress*Math.PI);
        sprite("prop-memorial",x,y-arc-7*S,40*S,{alpha,sway:Math.sin(t/220)*.14});
      }else if(boat){
        const tide=Math.sin(t/680-index*.76);
        line([[tx-dx/length*21*S,ty-dy/length*21*S],[tx-dx/length*5*S,ty-dy/length*5*S]],
          rgba("#53716E",.45*alpha),1.3,[3,3]);
        sprite("scenery-ferry",tx,ty+(tide*2+5)*S,(index===0?48:37)*S,
          {width:(index===0?88:67)*S,alpha,sway:tide*.025,face:dx<0?-1:1});
      }else if(traveler.figure){
        const swing=Math.sin(cycle-index*1.25);
        const role={...traveler.figure,alpha:1,fold:1,wrist:swing*.09,ankles:swing*.18};
        puppet(role,tx,ty+(swing*2.5+7)*S,(index===0?68:53)*S,dx<0?-1:1,alpha);
        if(story.id==="li-qingzhao-jinshi"&&traveler.figure.id==="zhao")
          sprite("prop-chest",tx+(dx<0?11:-11)*S,ty-18*S,20*S,{alpha});
      }
    });
    const pinY=clamp(head[1]+26*S,166*S,H-225*S);
    const pinX=clamp(head[0],81*S,W-81*S);
    plaque(trip.title,pinX,pinY,{tone:color,size:16,lead:true,alpha:visibility});
    text(mode==="letter"?"文书往来示意":"路线示意",pinX,pinY+23*S,12,rgba(INK,visibility),"center",500);
    hits.push({x:head[0],y:head[1],story});
  }
  function staged(story,camera,u,t,trip) {
    const stage=story.cast;
    const a=u.level==="A";
    const elapsed=t-u.start;
    const ratio=clamp(elapsed/(u.end-u.start));
    const beat=stageAt(directions.get(story.id),t);
    const motion=range(elapsed,190,1020);
    const readable=a&&ratio>.85;
    const paperAlpha=(1-range(ratio,.86,.97)*.58)*(1-(trip?.visibility??0));
    const [mapX,mapY]=project(camera,trip&&trip.mode!=="letter"?trip.position:story.event_place.coords);
    const x=clamp(mapX,W*.49,W*.53),y=clamp(mapY+49*S,H*.47,H*.65);
    const span=Math.min(W*.245,120*S);
    const color=symbolFor(story).color;
    hits.push({x:mapX,y:mapY,story});
    marker(story,mapX,mapY,"focus",range(elapsed,100,590)*paperAlpha);
    if(stage.effect==="night"||stage.action==="fleet"){
      const night=stage.effect==="night"?range(elapsed,700,2200):range(ratio,.34,.54);
      const lit=ctx.createRadialGradient(x,y-54*S,15*S,x,y-52*S,Math.max(W,H)*.57);
      lit.addColorStop(0,"#3C354100");lit.addColorStop(1,rgba("#243143",night*.54*paperAlpha));
      ctx.fillStyle=lit;ctx.fillRect(0,0,W,H);
    }
    const sailing=stage.action==="fleet"||stage.action==="sail";
    const tide=sailing?Math.sin(elapsed/850):0;
    sprite(stage.scene,x,y-16*S+4*S*tide,(a?158:123)*S,{width:(a?373:314)*S,fold:motion,
      alpha:motion*paperAlpha*.70,sway:tide*.014});
    if(stage.effect&&stage.effect!=="night"){
      const effect=stage.action==="fleet"&&ratio<.35?"sails":stage.effect;
      const backdrop=effect.startsWith("scenery-")?effect:"effect-"+effect;
      sprite(backdrop,x-span*.91,y-4*S+(effect==="waves"?tide*2*S:0),86*S,
        {width:127*S,alpha:paperAlpha*motion*.38,dark:effect==="sails"});
    }
    line([[x-span*1.41,y+5*S],[x+span*1.41,y+5*S]],rgba("#785B45",motion*.46*paperAlpha),.8);
    const positions=new Map();
    for(const actor of beat.actors) {
      const ax=clamp(x+actor.slot*span,36*S,W-36*S);
      const foot=y+(actor.depth+actor.bob+(actor.pose==="sail"?tide*2:0))*S;
      const scale=(actor.lead?(a?149:139):(a?120:114))*S*actor.height;
      const face=actor.heading||(actor.slot>.25?-1:1);
      puppet(actor,ax,foot,Math.min(scale,actor.role==="rider"?98*S:Infinity),face,paperAlpha);
      positions.set(actor.id,{ax,foot,face,scale,alpha:actor.alpha});
    }
    if(beat.prop){
      const owner=positions.get(beat.prop.owner);
      const receiver=positions.get(beat.prop.to);
      if(owner){
        const progress=receiver?beat.handoff:0;
        const propX=lerp(owner.ax+owner.face*29*S,receiver?receiver.ax-receiver.face*29*S:owner.ax,progress);
        const bend=receiver?Math.sin(progress*Math.PI)*23*S:0;
        const propY=lerp(owner.foot-owner.scale*.33,receiver?receiver.foot-receiver.scale*.32:owner.foot,progress)-bend;
        if(receiver&&progress>.03&&progress<.97)
          line([[owner.ax,owner.foot-owner.scale*.32],[propX,propY]],rgba(color,.57*paperAlpha),1,[3,3]);
        sprite(beat.prop.name,propX,propY,beat.prop.name==="prop-loom"?49*S:28*S,
          {width:73*S,alpha:owner.alpha*paperAlpha,fold:motion});
      }
    }
    if(stage.action==="gate"&&beat.title==="开城安顿军民"){
      const step=range(beat.elapsed,170,1120);
      line([[x-25*S,y-13*S],[x+(18+step*12)*S,y-13*S]],rgba("#F6DFAF",step*paperAlpha),3);
    }
    if(stage.action==="fleet"&&beat.title==="崖山海上"){
      const wash=range(beat.elapsed,650,1900);
      if(wash>0){
        ctx.save();ctx.strokeStyle=rgba("#496B6A",(1-wash)*.56*paperAlpha);ctx.lineWidth=1.15*S;
        ctx.beginPath();ctx.ellipse(x+span*.57,y+(9+wash*5)*S,(19+wash*17)*S,(3+wash*3)*S,0,0,Math.PI*2);
        ctx.stroke();ctx.restore();
      }
    }
    if(stage.action==="leave"&&beat.title==="书画散失"){
      const lost=range(beat.elapsed,380,1560);
      sprite("prop-book",x-span*.17-lost*26*S,y+12*S,25*S,{alpha:paperAlpha*lost*(1-lost*.56),sway:-.1});
    }
    if(!readable){
      const when=story.brief?.split("，",1)[0]||story.year+"年";
      let where=story.event_place.name+" · "+when;
      if(trip?.progress===0&&trip.mode==="sail")where="临安 · 1276年";
      if(story.id==="return-yue-fei-withdrawal"&&trip.progress>0){
        where=trip.returning?"临安 · 次年":"南返途中 · 1140年";
      }
      if(story.id==="li-qingzhao-jinshi"&&trip.progress>0)where="南迁途中 · "+when;
      plaque(where,x,y-182*S,{tone:color,size:14,lead:true,alpha:motion*paperAlpha});
      plaque(beat.title,x,y+55*S,{tone:color,size:16,alpha:Math.max(.18,beat.actors[0]?.fold??motion)*paperAlpha});
      for(const actor of beat.actors){
        const at=positions.get(actor.id);
        if(!at)continue;
        plaque(actor.name,at.ax,y+26*S,{lead:actor.lead,size:13.5,tone:actor.style==="opponent"?INK:color,
          alpha:actor.alpha*paperAlpha});
      }
    }
    if(readable) {
      const sw=Math.min(W*.45,310*S),sh=sw*.72;
      const px=clamp(x+(wide?95:24)*S,14*S,W-sw-17*S);
      const py=clamp(y-sh-130*S,126*S,H-sh-156*S);
      const p=range(ratio,.85,.915), img=art[stage.panel];
      ctx.save();ctx.globalAlpha=p;
      ctx.fillStyle="#F6E8C9";ctx.fillRect(px-5*S,py-5*S,sw+10*S,sh+39*S);
      ctx.strokeStyle="#7C6750";ctx.lineWidth=.9*S;ctx.strokeRect(px-5*S,py-5*S,sw+10*S,sh+39*S);
      const cut=Math.min(img.height,img.width*sh/sw);
      ctx.drawImage(img,0,(img.height-cut)*.43,img.width,cut,px,py,sw,sh);
      text("读全文",px+sw/2,py+sh+17*S,15,RED);
      ctx.restore();
      if(p>.72)panel={x:px,y:py,w:sw,h:sh+35*S,story};
    }
    return {title:beat.title,actors:beat.actors.map(({id,name,pose,lead})=>({id,name,pose,lead}))};
  }

  function itinerary(index,unit,camera,elapsed,p,trip) {
    const state=continuity[index];
    if(unit.kind!=="story") return;
    const story=state.current[0],color=symbolFor(story).color;
    if(state.prior&&elapsed<2050&&(!trip||trip.visibility<.1)){
      const a=project(camera,state.prior.event_place.coords);
      const b=project(camera,trip&&trip.mode!=="letter"?trip.position:story.event_place.coords);
      const run=range(elapsed,0,1410);
      const opacity=(1-range(elapsed,1470,2050))*.67;
      if(Math.hypot(a[0]-b[0],a[1]-b[1])>13*S){
        const turn=Math.min(27*S,Math.abs(b[0]-a[0])*.18+6*S);
        const trace=Array.from({length:13},(_,i)=>{
          const k=i/12*run;
          return [lerp(a[0],b[0],k),lerp(a[1],b[1],k)-Math.sin(k*Math.PI)*turn];
        });
        line(trace,rgba(color,opacity),1.7,[1,5]);
        const head=trace.at(-1);
        circle(...head,2.4*S,rgba(color,opacity));
      }
    }
    const label=state.current.length===1?story.name:state.current.map(s=>s.name).join("、");
    const start=52*S;
    text(label,W*.60,start+43*S,state.current.length>2?17:23,color,"center",500);
    const prev=state.prior?.name;
    const next=state.upcoming?.name;
    const link=p>.83&&next?"下接 "+next:elapsed<2200&&prev?prev+" → "+story.name:"";
    if(link)text(link,W*.60,start+66*S,12,PALE,"center",500);
  }

  function wrap(value,maxWidth,size) {
    ctx.font=`${size*S}px Song,"Microsoft YaHei",serif`;
    const lines=[];
    for(const part of value) {
      if(!lines.length)lines.push(part);
      else{
        const at=lines.length-1;
        if(ctx.measureText(lines[at]+part).width<=maxWidth)lines[at]+=part;
        else lines.push(part);
      }
    }
    return lines;
  }
  function subtitles(u,t,preview) {
    const exact=wordMap.get(u.key)?.find(w=>t>=w.start&&t<w.end)?.text;
    const delta=(t-u.start)/(u.end-u.start);
    const expected=preview?u.text[Math.min(u.text.length-1,Math.floor(delta*u.text.length))]:null;
    const value=exact||expected;
    const height=(wide?122:135)*S;
    const grad=ctx.createLinearGradient(0,H-height-29*S,0,H-9*S);
    grad.addColorStop(0,"#F3E4C100");grad.addColorStop(.45,"#F2E5C8ED");grad.addColorStop(1,"#F2E5C8");
    ctx.fillStyle=grad;ctx.fillRect(0,H-height-29*S,W,height+29*S);
    if(!value) return "";
    const size=wide?22:23;
    const max=Math.min(W*.87,880*S);
    const sentences=wrap([...value],max,size);
    sentences.slice(0,3).forEach((row,i)=>text(row,W/2,H-height*.51+(i-(Math.min(3,sentences.length)-1)/2)*31*S,size,INK));
    return value;
  }
  function render(t,w=540,h=960,pixelRatio=2,{preview=false}={}) {
    dimensions(w,h,pixelRatio);
    const time=clamp(t,0,schedule.duration-1);
    const {index,unit:u}=unitAt(segments,time);
    const elapsed=time-u.start,p=elapsed/(u.end-u.start);
    const trip=travelling(u,time);
    const camera=cameraForClock(index,u,elapsed,trip);
    const mapId=u.kind==="era"?chapter.maps[Math.min(chapter.maps.length-1,Math.floor(p*chapter.maps.length))]:
      u.kind==="thread"&&u.thread===3&&p>.52?"huai":u.map;
    hits=[];panel=null;
    world(camera,mapId);
    ctx.drawImage(flat,0,0,W,H);
    memories(index,camera,u);
    chapterTitle(u,p);
    itinerary(index,u,camera,elapsed,p,trip);
    if(u.kind==="thread")coastCue(mapId,camera,u,p);
    let performance=null;
    if(u.kind==="story") {
      if(u.level==="C"){
        if(!trip||trip.progress===1)u.stories.forEach((s,i)=>labelStory(s,camera,elapsed,i,u.stories.length));
      }else performance=staged(u.stories[0],camera,u,time,trip);
      if(trip)journey(u.stories[0],camera,trip,time);
    }
    const caption=subtitles(u,time,preview);
    const transit=trip&&{progress:trip.progress,location:trip.location,visibility:trip.visibility,
      positions:trip.travelers.map(s=>s.coords),camera:[camera.lon,camera.lat]};
    return {unit:u.key,index,mapId,caption,panel,hits,level:u.level,thread:u.thread,performance,transit,
      previous:continuity[index].prior?.name??null,next:continuity[index].upcoming?.name??null};
  }
  return {render};
}
