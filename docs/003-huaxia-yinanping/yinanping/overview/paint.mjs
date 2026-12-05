import { clamp,ease,unitAt } from "./timeline.mjs";

const PAPER="#EFE2C2",SEA="#C5D1C7",INK="#39352D",RED="#A44734",PALE="#846D52";
const lerp=(a,b,x)=>a+(b-a)*x;
const range=(t,a,b)=>ease((t-a)/(b-a));
const rgba=(hex,a)=>hex+Math.round(clamp(a)*255).toString(16).padStart(2,"0");
const VERTICAL_SCALE=1.48;
const pairs={
  changan:[108.94,34.26],kaifeng:[114.35,34.80],yanyun:[116.40,39.90],
  suzhou:[120.62,31.30],huangzhou:[114.87,30.45],yangzhou:[119.42,32.39],
  linan:[120.16,30.25],xiangyang:[112.14,32.04],yashan:[113.13,22.28],
};
const silkRoutes={
  "emotion-hero-zong-ze":[pairs.kaifeng,pairs.yangzhou],
  "return-yue-fei-withdrawal":[[114.02,33.57],[113.7,33.0],pairs.xiangyang],
  "guard-medieval-yashan":[pairs.linan,[119.29,26.08],[116.37,23.38],[110.09,20.91],pairs.yashan],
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
  function cameraFor(unit) {
    const k=Math.min(W/48,H/56);
    if(unit.kind!=="story") return camera(unit.thread===3?[112,34]:[108,34],k);
    const center=unit.stories[0].event_place.coords;
    if(unit.level==="C") {
      const selected=unit.stories.map(s=>s.event_place.coords);
      const bounds=[0,1].map(i=>[Math.min(...selected.map(p=>p[i])),Math.max(...selected.map(p=>p[i]))]);
      const mid=bounds.map(p=>(p[0]+p[1])/2);
      return camera(mid,k*(selected.length===1?1.42:1.12),.52,.46);
    }
    return camera(center,k*(unit.level==="A"?2.8:2.5),wide?.49:.52,.47);
  }
  function cameraForClock(index,u,elapsed) {
    const finish=cameraFor(u);
    if(index===0||elapsed>=2050) return finish;
    const start=cameraFor(segments[index-1]);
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
  function sprite(name,x,y,maxHeight,{width=Infinity,alpha=1,dark=false,fold=1,sway=0}={}) {
    const im=art[name];if(!im||alpha<.01) return;
    const f=Math.min(maxHeight/im.height,width/im.width),w=im.width*f,h=im.height*f;
    ctx.save();ctx.globalAlpha=alpha;ctx.translate(x,y);ctx.rotate(sway);
    ctx.scale(1,Math.max(.045,fold));
    if(fold<.93){
      ctx.fillStyle="#42332246";ctx.beginPath();ctx.ellipse(0,1,w*.47,h*.10*(1-fold),0,0,Math.PI*2);ctx.fill();
    }
    if(dark)ctx.filter="grayscale(1) brightness(.33) sepia(.16)";
    ctx.drawImage(im,-w*.5,-h,w,h);ctx.restore();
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
    const completed=new Set(segments.slice(0,index).flatMap(s=>s.stories?.map(story=>story.id)||[]));
    for(const s of homes) {
      if(!completed.has(s.id)) continue;
      const [rawX,rawY]=project(camera,s.event_place.coords);
      const off=2.6*S;const x=rawX+Math.cos(s.position*2.4)*off,y=rawY+Math.sin(s.position*2.4)*off;
      if(x<11*S||x>W-11*S||y<20*S||y>H-82*S)continue;
      if(u.kind==="closing"&&s.level!=="C"){
        sprite("role-"+s.cast.role,x,y,21*S,{alpha:s.level==="A"?.75:.54});
        circle(rawX,rawY,1.75*S,RED);
      }else if(s.level==="C") circle(x,y,2.5*S,"#9E67526D");
      else if(s.level==="A")circle(x,y,4*S,"#AB68447C","#86574577");
      else circle(x,y,3.1*S,"#AD61395E");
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
    circle(x,y,r,rgba(RED,.86));
    const dx=count>1?(i%2?-1:1)*(22+i*4)*S:22*S;
    const lx=clamp(x+dx,43*S,W-43*S),ly=clamp(y-(25+12*i)*S,150*S,H-180*S);
    line([[x,y],[lx,ly+13*S]],"#83574062",.75);
    const year=story.brief?.split("，",1)[0]||story.year+"年";
    slip([year],lx,ly,"year",act,act);
    hits.push({x,y,story});
  }
  function staged(story,camera,u,t) {
    const stage=story.cast;
    const a=u.level==="A";
    const elapsed=t-u.start;
    const motion=range(elapsed,260,1020);
    const ratio=clamp(elapsed/(u.end-u.start));
    const resolved=range(ratio,.82,.95);
    const [mapX,mapY]=project(camera,story.event_place.coords);
    const x=clamp(mapX,W*.30,W*.72),y=clamp(mapY+21*S,H*.30,H*.68);
    hits.push({x:mapX,y:mapY,story});
    const route=silkRoutes[story.id];
    if(route&&ratio<.85){
      const p=route.map(point=>project(camera,point));
      if(p.length>2||stage.action==="send-muster"){
        const drawn=[p[0],...p.slice(1).map((end,i)=>p[i].map((v,j)=>lerp(v,end[j],range(ratio,.09+i*.08,.45+i*.08))))];
        line(drawn,"#8F5D49A8",1.5,[4,4]);
      }
    }
    const readable=a&&ratio>.83;
    const dim=1-resolved*.65;
    if(stage.effect==="night"||stage.action==="fleet"){
      const night=stage.effect==="night"?range(elapsed,700,2200):range(ratio,.34,.49);
      const lit=ctx.createRadialGradient(x,y-80*S,12*S,x,y-55*S,Math.max(W,H)*.61);
      lit.addColorStop(0,"#3C354100");lit.addColorStop(1,rgba("#243143",night*.69));
      ctx.fillStyle=lit;ctx.fillRect(0,0,W,H);
    }
    const traveling=["march","leave","sail","withdraw","fleet"].includes(stage.action);
    const step=Math.floor(elapsed/85),phase=step/6;
    const gait=traveling?Math.sin(phase)*2*S*range(elapsed,1000,2700):0;
    const shift=traveling?Math.sin(Math.PI*range(ratio,.16,.84))*24*S:0;
    const artAlpha=motion*dim*(readable?.62:1);
    const bed=stage.action==="fleet"?y+12*S:y;
    const pitch=stage.action==="fleet"?Math.sin(elapsed/830)*.014:0;
    if(stage.action==="fleet"&&ratio>.58&&ratio<.79){
      const ring=range(ratio,.67,.75);
      ctx.globalAlpha=Math.sin(Math.PI*range(ratio,.58,.79));
      ctx.strokeStyle="#67877B";ctx.lineWidth=1.4*S;
      ctx.beginPath();ctx.ellipse(x+38*S,y+9*S,11*S+ring*15*S,3*S+ring*4*S,0,0,Math.PI*2);ctx.stroke();
      ctx.globalAlpha=1;
    }
    const sail=stage.action==="fleet"||stage.action==="sail";
    sprite(stage.scene,x,bed+(sail?gait:0),a?161*S:102*S,{width:a?276*S:178*S,fold:motion,alpha:artAlpha,sway:pitch});
    if(a||["march","leave","weave","north","sail","send"].includes(stage.action)){
      const enemy=["north","gate"].includes(stage.action);
      const side=stage.action==="fleet"?"child":stage.action==="weave"?"woman":stage.action==="leave"?"scholar":"soldier";
      sprite("role-"+side,x-36*S-shift*.35,y+10*S+(traveling?-gait:0),(a?66:53)*S,
        {fold:range(elapsed,450,1230),alpha:artAlpha,dark:enemy,sway:traveling?Math.sin(phase+.5)*.035:0});
    }
    if(stage.action==="fleet")sprite("role-general",x-69*S,y+7*S,53*S,{fold:motion,alpha:artAlpha});
    const personGone=stage.action==="fleet"?range(ratio,.58,.66):0;
    sprite("role-"+stage.role,x+20*S+shift,y+16*S+gait,(a?88:72)*S,
      {fold:motion,alpha:artAlpha*(1-personGone),sway:traveling?Math.sin(phase)*.036:0});
    const prop=stage.action==="fleet"&&ratio<.38?"prop-lantern":stage.prop;
    if(prop){
      const sending=stage.action.includes("send")||stage.action==="withdraw";
      const send=clamp((elapsed-2900)%(a?3000:2900)/1200);
      const prog=sending?ease(Math.max(0,send)):0;
      const dx=sending?44*S*prog:0,dy=sending?-30*S*prog:0;
      sprite(prop,x+52*S+shift+dx,y+17*S+dy,(a?31:27)*S,{fold:motion,alpha:artAlpha,sway:prog*.09});
    }
    if(stage.effect&&stage.effect!=="night"){
      const ag=stage.effect==="rain"?.23:.37;
      const approach=stage.action==="north"?range(ratio,.21,.75)*16*S:0;
      const effect=stage.action==="fleet"&&ratio<.36?"sails":stage.effect;
      const backdrop=effect.startsWith("scenery-")?effect:"effect-"+effect;
      sprite(backdrop,x-59*S+approach+Math.sin(elapsed/900)*3*S,
        y+16*S+(effect==="waves"?gait*.63:0),87*S,{width:121*S,alpha:ag*artAlpha,dark:effect==="sails"});
    }
    if(stage.action==="leave"&&ratio>.51&&ratio<.83) {
      sprite("prop-book",x-20*S-32*S*range(ratio,.51,.75),y+23*S,24*S,
        {alpha:artAlpha*(1-range(ratio,.77,.83)),sway:-.12});
    }
    if(stage.action==="weave") {
      sprite("prop-quilt",x-49*S,y+25*S,26*S,{alpha:artAlpha*.87,fold:range(ratio,.37,.49)});
    }
    if(stage.action==="gate" && ratio>.65){
      const open=range(ratio,.65,.77);
      const gap=15*S*open;
      ctx.fillStyle=rgba("#6D4C35",(1-open)*artAlpha);
      ctx.fillRect(x-11*S-gap,y-37*S,11*S,29*S);ctx.fillRect(x+gap,y-37*S,11*S,29*S);
      line([[x-16*S,y-9*S],[x+15*S,y-9*S]],rgba("#F3DFB8",open),2.8);
    }
    const nameY=Math.min(H-156*S,y-102*S);
    slip([story.name],clamp(x+(a?-104:103)*S,42*S,W-40*S),nameY,"name",dim,range(elapsed,90,690));
    if(a&&stage.sign&&ratio>.27&&!readable)slip([stage.sign],x+92*S,y-51*S,"status",dim,range(ratio,.27,.31));
    if(readable) {
      const sw=Math.min(W*.45,310*S),sh=sw*.72;
      const px=clamp(x+(wide?115:30)*S,14*S,W-sw-17*S);
      const py=clamp(y-sh-96*S,119*S,H-sh-156*S);
      const p=range(ratio,.83,.9), img=art[stage.panel];
      ctx.save();ctx.globalAlpha=p;
      ctx.fillStyle="#F6E8C9";ctx.fillRect(px-5*S,py-5*S,sw+10*S,sh+39*S);
      ctx.strokeStyle="#7C6750";ctx.lineWidth=.9*S;ctx.strokeRect(px-5*S,py-5*S,sw+10*S,sh+39*S);
      const cut=Math.min(img.height,img.width*sh/sw);
      ctx.drawImage(img,0,(img.height-cut)*.43,img.width,cut,px,py,sw,sh);
      text("读全文",px+sw/2,py+sh+17*S,15,RED);
      ctx.restore();
      if(p>.72)panel={x:px,y:py,w:sw,h:sh+35*S,story};
    }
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
    const camera=cameraForClock(index,u,elapsed);
    const mapId=u.kind==="era"?chapter.maps[Math.min(chapter.maps.length-1,Math.floor(p*chapter.maps.length))]:
      u.kind==="thread"&&u.thread===3&&p>.52?"huai":u.map;
    hits=[];panel=null;
    world(camera,mapId);
    ctx.drawImage(flat,0,0,W,H);
    memories(index,camera,u);
    chapterTitle(u,p);
    if(u.kind==="thread")coastCue(mapId,camera,u,p);
    if(u.kind==="story") {
      if(u.level==="C")u.stories.forEach((s,i)=>labelStory(s,camera,elapsed,i,u.stories.length));
      else staged(u.stories[0],camera,u,time);
    }
    const caption=subtitles(u,time,preview);
    return {unit:u.key,index,mapId,caption,panel,hits,level:u.level,thread:u.thread};
  }
  return {render};
}
