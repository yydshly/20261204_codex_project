import { clamp, ease } from "/docs/003-huaxia-yinanping/yinanping/tour/timeline.mjs";

const DATA = await fetch("/look-dev-data.json").then(r => r.json());
const timetables = await fetch("./timeline.json").then(r => r.json());
const hero = "../hero/";
const coastInfo = await fetch(hero+"plates/fleet-line.json").then(r => r.json());
const wallInfo = await fetch(hero+"plates/wall-line.json").then(r => r.json());
const stage = document.querySelector("#stage");
const refs = {
  paper: "materials/atlas-a.webp", yashan: "materials/yashan-sky-b.webp",
  yizhou: "materials/yizhou-sky-b.webp", gate: "materials/gate-rocks.webp",
  boat: "materials/ya-support.webp", hull: "plates/fleet-waterline.webp",
  reflection: "plates/fleet-reflection.webp", wall: "plates/earth-wall.webp",
  watcher: "plates/tang-guard.webp", brush: "plates/map-brush.webp"
};
const art = Object.fromEntries(await Promise.all(Object.entries(refs).map(async ([id,path]) => {
  const im = new Image();
  im.src = hero+path;
  await im.decode();
  return [id,im];
})));
await document.fonts.load("42px Song","华夏意难平崖山伊州");
const scene = document.createElement("canvas");
const labels = document.createElement("canvas");
const red = "#A94C37", ink = "#494036", night = "#101D2A";
let W = 540, H = 960;

const blend = (a,b,p) => a + (b-a)*p;
const ramp = (x,a,b) => ease(clamp((x-a)/(b-a)));
const ll = (a,b,p) => a.map((v,i) => blend(v,b[i],p));
const place = (id, name) => DATA[id].places[name].coords;
const storyPaths = (kind,index,type) => DATA[kind].shots[index].actions.find(a=>a.type===type).paths
  .map(route => route.map(name => place(kind,name)));
function path(rings,close=false) {
  const p = new Path2D();
  for (const r of rings) {
    if (r.length<2) continue;
    p.moveTo(r[0][0],-r[0][1]);
    for (const [x,y] of r.slice(1)) p.lineTo(x,-y);
    if (close) p.closePath();
  }
  return p;
}
const geo = DATA.geography;
const land = path(geo.context,true), nearLand = path(geo.land,true);
const rivers = path(geo.rivers);
const regimes = Object.fromEntries(Object.entries(geo.maps).map(([key,map])=>
  [key,map.groups.map(group=>[group.id,path(group.rings,true)])]));
const yRoute = storyPaths("yashan",2,"route")[0];
const iRoutes = storyPaths("yizhou",1,"break");
const focal = {yashan:place("yashan","yashan"),yizhou:place("yizhou","yizhou")};

function shot(ll,scale,x=.54,y=.53) { return {ll,scale,x,y}; }
function move(a,b,p) {
  return shot(ll(a.ll,b.ll,p),Math.exp(blend(Math.log(a.scale),Math.log(b.scale),p)),
    blend(a.x,b.x,p),blend(a.y,b.y,p));
}
function pos(camera,xy) {
  const [lon,lat] = camera.ll;
  return [camera.x*W+(xy[0]-lon)*camera.scale*Math.cos(lat*Math.PI/180),
    camera.y*H-(xy[1]-lat)*camera.scale];
}
function setGeo(ctx,camera) {
  const [x,y]=pos(camera,[0,0]);
  ctx.translate(x,y);
  ctx.scale(camera.scale*Math.cos(camera.ll[1]*Math.PI/180),camera.scale);
}
function cover(ctx,img,zoom=1) {
  const s = Math.max(W/img.width,H/img.height)*zoom;
  const w=img.width*s, h=img.height*s;
  ctx.drawImage(img,(W-w)*.5,(H-h)*.48,w,h);
}
function fill(ctx,color,opacity=1) {
  ctx.save();
  ctx.globalAlpha=opacity;
  ctx.fillStyle=color;
  ctx.fillRect(0,0,W,H);
  ctx.restore();
}
function stroke(ctx,p,color,width,dash=[]) {
  if (p.length<2) return;
  ctx.save();
  ctx.strokeStyle=color;
  ctx.lineWidth=width;
  ctx.lineCap="round";
  ctx.lineJoin="round";
  ctx.setLineDash(dash);
  ctx.beginPath();
  ctx.moveTo(...p[0]);
  for (const xy of p.slice(1)) ctx.lineTo(...xy);
  ctx.stroke();
  ctx.restore();
}
function dot(ctx,x,y,r,c) {
  ctx.fillStyle=c;
  ctx.beginPath();
  ctx.arc(x,y,r,0,2*Math.PI);
  ctx.fill();
}
function text(ctx,w,x,y,{size=20,color=ink,align="center",outline=false}={}) {
  ctx.font= `${size}px Song, "Microsoft YaHei", serif`;
  ctx.textAlign=align;
  ctx.textBaseline="middle";
  if (outline) {
    ctx.lineWidth=2.4;
    ctx.strokeStyle="#15202AB0";
    ctx.strokeText(w,x,y);
  }
  ctx.fillStyle=color;
  ctx.fillText(w,x,y);
}
function vertical(ctx,word,x,y,step,size,color) {
  [...word].forEach((char,i)=>text(ctx,char,x,y+step*i,{size,color}));
}
function tag(ctx,label,x,y,alpha=1,strong=false) {
  if (x<5 || x>W-28 || y<26 || y>H-116 || alpha<.01) return;
  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.fillStyle="#EDDDC0";
  ctx.fillRect(x-10,y-10,22,label.length*17+7);
  ctx.strokeStyle=strong?red:"#8A7D61";
  ctx.lineWidth=strong?1.1:.45;
  ctx.strokeRect(x-10,y-10,22,label.length*17+7);
  vertical(ctx,label,x+1,y+1,17,14,"#4D3829");
  ctx.restore();
}
function mapPaper(ctx,camera,map,focus,loss=0) {
  fill(ctx,"#C1CDC5");
  ctx.save();
  ctx.strokeStyle="#78958940";
  ctx.lineWidth=.46;
  for(let y=6,i=0;y<H;y+=9,i++) {
    ctx.beginPath();
    for(let x=-18+i%3*7;x<W;x+=25) {
      ctx.moveTo(x,y);
      ctx.quadraticCurveTo(x+5,y-3,x+10,y);
    }
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  setGeo(ctx,camera);
  const shape=camera.scale>36?nearLand:land;
  ctx.fillStyle="#E7DABB";
  ctx.fill(shape,"evenodd");
  ctx.save();
  ctx.clip(shape,"evenodd");
  for(const [name,border] of regimes[map]) {
    const highlight=name===focus;
    ctx.fillStyle=highlight?"#BB604743":"#8D806A29";
    if (highlight && loss>0) {
      ctx.save();
      // An editorial dissolve along latitude, clipped to the 015 historical outline.
      const lat=blend(38,23,loss);
      const fade=ctx.createLinearGradient(0,-lat+2,0,-lat-1);
      fade.addColorStop(0,"#BB604747");
      fade.addColorStop(1,"#BB604700");
      ctx.fillStyle=fade;
      ctx.fill(border,"evenodd");
      ctx.restore();
    } else {
      ctx.fill(border,"evenodd");
    }
  }
  ctx.save();
  ctx.setTransform(stage.width/W,0,0,stage.height/H,0,0);
  ctx.globalCompositeOperation="multiply";
  ctx.globalAlpha=.16;
  ctx.drawImage(art.paper,81,38,348,266,0,0,W,H);
  ctx.restore();
  if(camera.scale<39) {
    ctx.globalAlpha=.78;
    // The texture is pinned to a map window and remains on the land side.
    ctx.drawImage(art.brush,75,-58,66,70);
    ctx.globalAlpha=1;
  }
  ctx.restore();
  ctx.strokeStyle="#59584F8C";
  ctx.lineWidth=1.02/camera.scale;
  ctx.stroke(shape);
  ctx.strokeStyle="#55776B77";
  ctx.lineWidth=1.06/camera.scale;
  ctx.stroke(rivers);
  ctx.restore();
  if(camera.scale<37) {
    ctx.save();
    ctx.strokeStyle="#74634B4D";
    ctx.lineWidth=.57;
    for(const ridge of geo.ridges) for(const pt of ridge.filter((_,i)=>i%2===0)) {
      const [x,y]=pos(camera,pt);
      ctx.beginPath();
      ctx.moveTo(x-4,y+2);
      ctx.quadraticCurveTo(x-1,y-5,x+2,y-2);
      ctx.lineTo(x+6,y+2);
      ctx.stroke();
    }
    ctx.restore();
  }
}
function along(route,p) {
  const dist = route.slice(1).map(([x,y],i)=>Math.hypot(x-route[i][0],y-route[i][1]));
  let rest=clamp(p)*dist.reduce((a,b)=>a+b,0);
  for (let i=0;i<dist.length;i++) {
    if (rest<=dist[i]) return ll(route[i],route[i+1],rest/(dist[i]||1));
    rest-=dist[i];
  }
  return route.at(-1);
}
function seaMap(ctx,t) {
  const trip=ramp(t,3.15,9.4);
  const center=along(yRoute,trip);
  const long=shot([104.8,34.8],15.6,.51,.53);
  const follow=shot(center,24,.57,.52);
  const local=shot(focal.yashan,77,.52,.56);
  let camera=move(long,follow,ramp(t,1.2,4.1));
  camera=move(camera,local,ramp(t,8.3,10.5));
  if(t>=26.5) camera=move(local,shot([115,27],19,.61,.57),ramp(t,28.5,30));
  mapPaper(ctx,camera,"south","Southern Song",ramp(t,2.8,9.3));
  const project=point=>pos(camera,point);
  if(t<10.8 && t>2.4) {
    const shadow=Array.from({length:25},(_,i)=>project(along(yRoute,i/24*trip)));
    stroke(ctx,shadow,"#8F4A36AC",1.35,[3,4]);
    const size=blend(26,41,ramp(t,2.8,8.6));
    for(let i=3;i>=0;i--) {
      const f=clamp(trip-i*.053);
      const [x,y]=project(along(yRoute,f));
      ctx.save();
      ctx.translate(x+(i%2?4:-4),y+Math.sin(t*.89+i)*1.5);
      ctx.rotate(-.12+.047*Math.sin(t*.91+i*.7));
      ctx.filter="sepia(.35) saturate(.72) brightness(.72)";
      ctx.drawImage(art.boat,0,0,art.boat.width*.31,art.boat.height,-size*.5,-size*.59,size,size*.64);
      ctx.restore();
    }
  }
  const start=project(place("yashan","linan"));
  if(t<6.7) tag(ctx,"临安",start[0]+10,start[1]-31,1-ramp(t,4.9,6.7));
  const [x,y]=project(focal.yashan);
  if(t>7) {
    dot(ctx,x,y,t>=28.5?4.9:3.7,red);
    tag(ctx,"崖山",x+15,y-19,ramp(t,7,8.9),true);
  }
}
function desertMap(ctx,t) {
  const broad=shot([96,39.1],14.8,.52,.53);
  const local=shot(focal.yizhou,68,.58,.55);
  let camera=move(broad,local,ramp(t,5.5,8));
  if(t>21.7) camera=move(local,broad,ramp(t,23.7,25));
  mapPaper(ctx,camera,t<4.55?"tang":"retreat","Tang Dynasty",ramp(t,2.1,6.0));
  const project=point=>pos(camera,point);
  let i=0;
  for(const route of iRoutes) for(let k=1;k<route.length;k++) {
    const a=project(route[k-1]), b=project(route[k]);
    const fractured=ramp(t,1.85+i*.67,2.45+i*.67);
    const growth=ramp(t,.20+i*.11,.79+i*.11);
    const tail=ll(a,b,Math.min(growth,.5+(.5*(1-fractured))));
    stroke(ctx,[a,tail],`rgba(127,66,47,${.91*(1-fractured)})`,1.7);
    stroke(ctx,[a,b],`rgba(96,74,55,${.32*fractured})`,.95,[3,5]);
    i++;
  }
  for(const id of ["changan","anxi","beiting","yizhou"]) {
    const [x,y]=project(place("yizhou",id));
    const live=id==="yizhou";
    if(id!=="changan" && t>=2) {
      ctx.strokeStyle=live?red:"#A87355";
      ctx.lineWidth=1.2;
      ctx.beginPath();
      ctx.arc(x,y,live?5.8:4.9,0,Math.PI*2);
      ctx.stroke();
    }
    dot(ctx,x,y,live?2.8:2.1,live?red:ink);
    tag(ctx,DATA.yizhou.places[id].name,x+14,y-21,1,live);
  }
  const [x,y]=project(focal.yizhou);
  const falling=ramp(t,4.64,5.33);
  tag(ctx,"失联十余年",x+57,y-56-39*(1-falling),falling*(1-ramp(t,8,9)));
  if(t>=4.55 && t<8) text(ctx,"底色为800年格局；三城当时仍由唐军坚守",W-25,45,{size:10.2,align:"right"});
}
function radial(ctx,x,y,rx,ry,color,alpha) {
  if(alpha<=.001) return;
  ctx.save();
  ctx.translate(x,y);
  ctx.scale(rx,ry);
  ctx.globalAlpha=alpha;
  const g=ctx.createRadialGradient(0,0,0,0,0,1);
  g.addColorStop(0,color);
  g.addColorStop(1,"#00000000");
  ctx.fillStyle=g;
  ctx.fillRect(-1,-1,2,2);
  ctx.restore();
}
function ribbon(ctx,x,y,w,t,alpha,color) {
  ctx.save();
  ctx.globalAlpha=alpha;
  ctx.strokeStyle=color;
  ctx.lineWidth=.65;
  for(let j=0;j<15;j++) {
    const length=w*(.20+.65*Math.sin(j*.9+.25)**2)*(1-j/19);
    const mid=x+Math.sin(t*.8+j*.9)*w*.09;
    ctx.beginPath();
    ctx.moveTo(mid-length,y+j*2.1);
    ctx.quadraticCurveTo(mid,y+j*2.1+Math.sin(t+j)*1.6,mid+length,y+j*2.1);
    ctx.stroke();
  }
  ctx.restore();
}
const lamps = [[.12,.72],[.26,.57],[.37,.81],[.52,.57],[.64,.75],[.73,.44],
  [.79,.57],[.87,.65],[.94,.38],[.58,.34],[.38,.58]];
function seaScene(ctx,t,level,{still=false,part="all"}={}) {
  const wide=W>H;
  if(part!=="props") {
    cover(ctx,art.yashan,wide?1.04:1);
    fill(ctx,"#273649",.29);
    fill(ctx,night,level*.67);
    // Diffuse ink fog passes behind the silhouette.
    radial(ctx,W*(.50+.10*Math.sin(t*.12)),H*.47,W*.78,H*.155,"#BED0D3",.15-level*.041);
    radial(ctx,W*.48,H*.51,W*.57,H*.099,"#8DB3C0",.13);
  }
  if(part==="image") return;
  ctx.save();
  ctx.filter="brightness(.55) contrast(.91) saturate(.6)";
  const gateW=W*(wide?.43:.53);
  const gateH=gateW*.77;
  const crop=art.gate.width/2;
  ctx.drawImage(art.gate,0,0,crop,art.gate.height,-W*.10,H*.39,gateW,gateH);
  ctx.drawImage(art.gate,crop,0,crop,art.gate.height,W-gateW+W*.13,H*.35,gateW,gateH);
  ctx.restore();
  const fleetW=W*(wide?.70:.90), fleetH=fleetW*art.hull.height/art.hull.width;
  const x=(W-fleetW)*.5, float=Math.sin(t*1.41)*1.15;
  const top=H*(wide?.455:.48)-fleetH*.25+float;
  const stretch=fleetW/coastInfo.width;
  // Reflection strips start at the individual projected hull contacts.
  ctx.save();
  ctx.globalAlpha=(.58-level*.14);
  for(let col=0;col<coastInfo.width;col+=12) {
    const wave=(Math.sin(t*1.15+col/41)+1)*.6;
    const sy=coastInfo.line[Math.min(col+6,coastInfo.width-1)];
    const width=Math.min(12,coastInfo.width-col);
    ctx.drawImage(art.reflection,col,0,width,art.reflection.height,x+col*stretch,
      top+sy*stretch+wave,width*stretch,art.reflection.height*stretch*.91);
  }
  ctx.restore();
  ctx.save();
  ctx.filter=`brightness(${1-level*.22}) contrast(.92)`;
  ctx.drawImage(art.hull,x,top,fleetW,fleetH);
  ctx.restore();
  ctx.save();
  ctx.globalAlpha=.22;
  for(let col=8;col<coastInfo.width-17;col+=17) {
    const sy=coastInfo.line[col];
    if(sy<coastInfo.height*.36 || Math.abs(sy-coastInfo.line[col+8])>18) continue;
    const y=top+sy*stretch+1;
    stroke(ctx,[[x+col*stretch-2,y],[x+(col+13)*stretch,y+1]],"#8B9D9D",.67);
  }
  ctx.restore();
  for(const [i,[u,v]] of lamps.entries()) {
    const central=i===3;
    const order=i<3?i:i-1;
    const light=still?(central?1:0):
      (central?ramp(t,15.5,17.1)*(1-ramp(t,25.2,26.12)):
      .65*ramp(t,15.5,16.8)*(1-ramp(t,18.6+order*.625,19.02+order*.625)));
    if(light<=.001) continue;
    const px=x+u*fleetW, py=top+v*fleetH;
    if(central) {
      stroke(ctx,[[px,py-8],[px,py-2]],"#BD885B",.7);
      ctx.fillStyle="#C28046";
      ctx.beginPath();
      ctx.ellipse(px,py,3.1,3.8,0,0,Math.PI*2);
      ctx.fill();
    }
    radial(ctx,px,py,central?37:12,central?34:12,"#FFA653",light*(central?.54:.40));
    dot(ctx,px,py,central?2.9:1.15,`rgba(255,205,123,${light})`);
    if(central) {
      const bottom=top+coastInfo.line[Math.round(u*(coastInfo.width-1))]*stretch;
      ribbon(ctx,px,Math.max(py+8,bottom-2),wide?25:23,t,light*.76,"#F1AC64");
    }
  }
  ribbon(ctx,W*.51,top+fleetH*.96,wide?W*.26:W*.34,t,.19,"#94AEB5");
}
function desertScene(ctx,t,level,part="all") {
  if(part!=="props") {
    cover(ctx,art.yizhou);
    fill(ctx,"#283B57",level*.57);
    fill(ctx,"#101824",level*.34);
  }
  if(part==="image") return;
  const x=W*.60,y=H*.724;
  radial(ctx,x,y-H*.058,W*.23,H*.15,"#C48C50",.31*(1-level*.87));
  const wallW=W*1.28,wallH=wallW*art.wall.height/art.wall.width;
  const wallX=x-wallW*wallInfo.platform[0],wallY=y-wallH*wallInfo.platform[1];
  ctx.save();
  ctx.filter=`brightness(${.86-level*.49}) saturate(.81)`;
  ctx.drawImage(art.wall,wallX,wallY,wallW,wallH);
  ctx.restore();
  const h=H*.183,w=h*art.watcher.width/art.watcher.height;
  const pivotX=x,pivotY=y+1.5;
  radial(ctx,x,pivotY+1,w*.34,h*.035,"#514236",.44*(1-level*.45));
  const tick=Math.floor(t*10)/10;
  ctx.save();
  ctx.translate(pivotX,pivotY);
  ctx.rotate(Math.sin(tick*1.82)*.005);
  ctx.filter=`brightness(${.93-level*.69}) saturate(.86)`;
  ctx.drawImage(art.watcher,-w*.5,-h,w,h);
  // A two-piece shadow hinge restrained to the shoulder/raised arm silhouette.
  ctx.save();
  ctx.beginPath();
  ctx.rect(w*.03,-h*.90,w*.51,h*.33);
  ctx.clip();
  ctx.translate(w*.023,-h*.69);
  ctx.rotate(Math.sin(tick*1.43)*.013);
  ctx.translate(-w*.023,h*.69);
  ctx.drawImage(art.watcher,-w*.5,-h,w,h);
  ctx.restore();
  ctx.restore();
}

function nightYizhou(t) {
  for(const [start,mid,end] of timetables.yizhou.cycles) {
    if(t>=start && t<end) return t<mid?.82*ramp(t,start,mid):.82*(1-ramp(t,mid,end));
  }
  return ramp(t,...timetables.yizhou.night);
}
function captionAt(kind,t) {
  for(const clip of timetables[kind].voices) {
    const entry=DATA.voice[clip.shot];
    const tick=1000*(t-clip.start);
    const value=entry.sentences.slice(0,clip.sentences??entry.sentences.length).find(s=>tick>=s.start && tick<s.end);
    if(value) return value.text;
  }
  return "";
}
function captions(ctx,line,dark) {
  if(!line) return;
  let lines=[line];
  if(line.length>16) {
    const marks=[...line].map((c,i)=>"、，；。".includes(c)?i+1:0).filter(i=>i>3 && i<line.length-3);
    const at=marks.sort((a,b)=>Math.abs(a-line.length/2)-Math.abs(b-line.length/2))[0]??Math.ceil(line.length/2);
    lines=[line.slice(0,at),line.slice(at)];
  }
  const size=W>H?22:29.5;
  lines.forEach((part,i)=>text(ctx,part,W/2,H-(lines.length-i)*size*1.27-21,
    {size,color:dark?"#F6E9CE":"#352820",outline:dark}));
}
function lettering(ctx,kind,horizon,t,still=false) {
  const wide=W>H;
  const x=wide?50:57,y=wide?59:85;
  const dark=horizon && (kind==="yashan" || nightYizhou(t)>.3);
  const color=dark?"#F4E6CD":"#342B24";
  vertical(ctx,kind==="yashan"?"崖山":"伊州",x,y,wide?51:62,wide?46:57,color);
  vertical(ctx,kind==="yashan"?(horizon?"夜":"崖门"):"守望",x+41,y-10,20,17,dark?"#DDB584":red);
  if(kind==="yizhou" && horizon) {
    const fade=still?1:1-.80*ramp(t,19.7,21.45);
    tag(ctx,"失联十余年",W*.765,H*.615,fade,true);
  }
  if(kind==="yashan") {
    const caption=still?DATA.yashan.shots[3].narration.split("。")[0]+"。":captionAt(kind,t);
    captions(ctx,caption,dark);
  }
  if(still) {
    ctx.strokeStyle=color;
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.arc(W-40,42,9.5,0,2*Math.PI);
    ctx.stroke();
    text(ctx,"i",W-40,41,{size:12,color});
  }
}
function lens(t,direction,[a,b]) {
  const progress=clamp((t-a)/(b-a)), q=ease(progress);
  if(direction==="lift") {
    return {horizon:q>=.5,amount:q<.5?2*q:2*(1-q),direction:1};
  }
  return {horizon:q<.5,amount:q<.5?2*q:2*(1-q),direction:-1};
}
function state(kind,t) {
  const {lift,lower}=timetables[kind];
  if(t>=lift[0]&&t<lift[1]) return lens(t,"lift",lift);
  if(t>=lower[0]&&t<lower[1]) return lens(t,"lower",lower);
  return {horizon:t>=lift[1]&&t<lower[0],amount:0,direction:0};
}
function size(width,height,scale) {
  W=width;
  H=height;
  for(const c of [stage,scene,labels]) {
    if(c.width!==W*scale || c.height!==H*scale) {
      c.width=W*scale;
      c.height=H*scale;
    }
  }
}
function context(c) {
  const ctx=c.getContext("2d");
  ctx.setTransform(c.width/W,0,0,c.height/H,0,0);
  ctx.clearRect(0,0,W,H);
  return ctx;
}
function render(kind,t,{width=540,height=960,scale=2,still=false}={}) {
  size(width,height,scale);
  const look=still?{horizon:true,amount:0,direction:0}:state(kind,t);
  const subject=context(scene), typography=context(labels);
  if (kind==="yashan") {
    if (look.horizon) seaScene(subject,t,still?1:ramp(t,12.7,16.6),{still});
    else seaMap(subject,t);
  } else if (look.horizon) desertScene(subject,t,still?.14:nightYizhou(t));
  else desertMap(subject,t);
  lettering(typography,kind,look.horizon,t,still);
  const ctx=context(stage);
  fill(ctx,night);
  const turn=look.amount;
  ctx.save();
  // The paper and stage never coexist. Each side tips through the same dark hinge.
  ctx.translate(W*.5,H*.53);
  ctx.scale(1+turn*.09,1-turn*.46);
  ctx.translate(-W*.5,-H*.53+turn*H*.12*look.direction*(look.horizon?1:-1));
  ctx.globalAlpha=1-ramp(turn,.05,1);
  if(turn<.002) ctx.drawImage(scene,0,0,W,H);
  else for(let strip=0;strip<60;strip++) {
    const y=strip*H/60;
    const scale=1+(strip/60-.5)*turn*.58*look.direction;
    const ph=scene.height/60;
    ctx.drawImage(scene,0,strip*ph,scene.width,ph,(1-scale)*W*.5,y,scale*W,H/60+.35);
  }
  ctx.restore();
  ctx.globalAlpha=1-ramp(turn,.35,.98);
  ctx.drawImage(labels,0,0,W,H);
  ctx.globalAlpha=1;
  return {space:look.horizon?"stage":"map",transition:turn};
}
window.MOTION={
  render,ready:true,
  jpeg(kind,t){
    render(kind,t);
    return stage.toDataURL("image/jpeg",.89).split(",")[1];
  },
  poster(kind,w,h){
    size(w/2,h/2,2);
    const t=18.1;
    const layers=["image","props"].map(part=>{
      const ctx=context(scene);
      if(kind==="yashan") seaScene(ctx,t,1,{still:true,part});
      else desertScene(ctx,t,.14,part);
      return scene.toDataURL("image/png").split(",")[1];
    });
    lettering(context(labels),kind,true,t,true);
    layers.push(labels.toDataURL("image/png").split(",")[1]);
    return layers;
  }
};
render("yashan",0);
