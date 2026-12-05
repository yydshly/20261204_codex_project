import { SHOT, clamp, ease, progress } from "./timeline.mjs";
import { dotLevel } from "./components/dots.mjs";
import { marks } from "../overview/series.mjs";

const ink = "#1C2629";
const paper = "#E8DFCB";
const coastInk = "#5B5446";
const red = "#C4533A";
const faint = "#A89F8A";
const gold = "#D9B26F";
const moon = "#EFE8D8";
const bounds = [63, 2, 150, 63];
const midpoint = [(bounds[0] + bounds[2]) / 2, (bounds[1] + bounds[3]) / 2];
const lerp = (a, b, t) => a + (b - a) * t;
const rgba = (hex, a) => hex + Math.round(clamp(a) * 255).toString(16).padStart(2, "0");

function pathOf(rings, close) {
  const path = new Path2D();
  for (const ring of rings) {
    if (ring.length < 2) continue;
    path.moveTo(ring[0][0], -ring[0][1]);
    for (const [x, y] of ring.slice(1)) path.lineTo(x, -y);
    if (close) path.closePath();
  }
  return path;
}

function guideMaps() {
  const pages = new Map([...window.TERRITORY_CHAPTERS,
    window.TERRITORY_PHASE5_SONG?.chapter, window.TERRITORY_PHASE5_NORTHWEST?.chapter]
    .filter(Boolean).map(chapter => [chapter.id, chapter]));
  const cues = new Map(window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues).map(cue => [cue.id, cue]));
  const saved = new Map();
  return (id, edition, segment) => {
    const key = [id, edition, segment].join("/");
    if (saved.has(key)) return saved.get(key);
    const cue = cues.get(id);
    const year = edition === undefined && segment === undefined ? cue.embedYear ?? cue.year : cue.year;
    const variant = segment !== undefined ? cue.segments?.[segment]?.transition || cue.transition
      : edition === "baseline" ? cue.baseline
      : edition === "result" ? cue.transition : cue.segments?.[0]?.transition || cue.transition;
    const explicitYear = year === cue.embedYear && edition === undefined && segment === undefined;
    const transition = !explicitYear && (window.TERRITORY_GUIDE_SITE_MAPS?.[cue.siteMap] ||
      window.TERRITORY_GUIDE_TRANSITION_MAPS?.[variant]);
    const regular = pages.get(cue.chapter)?.maps.find(map => !explicitYear && cue.labelPrefix
      ? map.label.startsWith(cue.labelPrefix) : String(map.year) === String(year));
    const chart = transition?.map || { ...regular, ...regular?.panorama, ...regular?.mainMap };
    const shapeYears = window.TERRITORY_SHAPES;
    const fields = (chart.polities || []).flatMap(polity => {
      const entries = (shapeYears[polity.shapeYear || chart.year] || []).filter(shape => shape.id === polity.id);
      return entries.length ? [{ ...polity, path: pathOf(entries.flatMap(shape => shape.rings), true) }] : [];
    });
    const result = { cue, fields, year: chart.year };
    saved.set(key, result);
    return result;
  };
}

function camera(shot, w, h, local, paperStage) {
  const portrait = w < h;
  const coverW = w * (paperStage ? .96 : portrait ? .94 : .85);
  const coverH = h * (paperStage ? .92 : portrait ? .63 : .88);
  const center = shot.camera?.center || midpoint;
  const cos = Math.cos(center[1] * Math.PI / 180);
  const base = Math.min(coverW / ((bounds[2] - bounds[0]) * cos), coverH / (bounds[3] - bounds[1]));
  const scaleWidth = w < 500 ? 52 : 74;
  const pixelsPerDegree = Math.min(base * (shot.camera?.zoom || 1), scaleWidth * 111.195 / (local ? 1 : 50));
  return { x: center[0], y: center[1], k: pixelsPerDegree, cos,
    ax: w * (paperStage || portrait ? .5 : shot.camera?.center ? .69 : .63),
    ay: h * (paperStage ? .48 : portrait ? .37 : .48), scaleWidth };
}

function moveCamera(from, to, t) {
  return { x: lerp(from.x,to.x,t), y: lerp(from.y,to.y,t),
    k: Math.exp(lerp(Math.log(from.k),Math.log(to.k),t)),
    cos: lerp(from.cos,to.cos,t), ax: lerp(from.ax,to.ax,t), ay: lerp(from.ay,to.ay,t),
    scaleWidth: to.scaleWidth };
}

function distances(points) {
  const sizes = points.slice(1).map((point, i) => Math.hypot(point[0] - points[i][0],point[1] - points[i][1]));
  return sizes;
}

function along(points,fraction) {
  const sizes=distances(points);
  let left=sizes.reduce((a,b)=>a+b,0)*clamp(fraction);
  for(let i=0;i<sizes.length;i++){
    const [a,b]=points[i], [x,y]=points[i+1];
    if(left<=sizes[i]||i===sizes.length-1){
      const ratio=sizes[i]?clamp(left/sizes[i]):0;
      return {end:[lerp(a,x,ratio),lerp(b,y,ratio)],heading:[x-a,y-b]};
    }
    left-=sizes[i];
  }
  return {end:points[0],heading:[0,0]};
}

function trace(ctx, points, fraction, color, dashed, width = 2.2, head = false) {
  if (points.length < 2 || fraction <= 0) return;
  const sizes = distances(points);
  let left = sizes.reduce((a,b)=>a+b,0)*fraction;
  let end = points[0];
  ctx.beginPath();
  ctx.moveTo(...end);
  let heading=[0,0];
  for (let i=0; i<sizes.length && left > 0; i++) {
    const [x,y] = points[i+1], [a,b] = points[i];
    const ratio = sizes[i] ? Math.min(1,left/sizes[i]) : 1;
    end = [lerp(a,x,ratio),lerp(b,y,ratio)];
    heading=[x-a,y-b];
    ctx.lineTo(...end);
    left -= sizes[i];
  }
  ctx.strokeStyle = color;
  ctx.lineCap = "round";
  ctx.lineWidth = width;
  ctx.setLineDash(dashed ? [5,5] : []);
  ctx.stroke();
  ctx.setLineDash([]);
  if (head) point(ctx, end, 2.7, gold, 0);
  return {end,heading};
}

function point(ctx, [x,y], size, color, ring = 1, outline = color) {
  ctx.beginPath();
  ctx.arc(x,y,size,0,2*Math.PI);
  ctx.fillStyle = color;
  ctx.fill();
  if (ring) {
    ctx.beginPath();
    ctx.arc(x,y,size+3,0,2*Math.PI);
    ctx.strokeStyle = outline;
    ctx.lineWidth = ring;
    ctx.stroke();
  }
}

export function createMap(canvas, coastData, textures, overview=false) {
  const ctx = canvas.getContext("2d");
  const reference = guideMaps();
  const geo = window.GEO_BASE;
  const farLand = pathOf(coastData.context, true);
  const farCoast = pathOf(geo.land.flatMap(ring => ring.slice(1).flatMap((end, i) => {
    const start = ring[i];
    const lineOnEdge = geo.bounds.some((limit,index) => {
      const axis = index % 2;
      return Math.abs(start[axis]-limit)<.002 && Math.abs(end[axis]-limit)<.002;
    });
    return lineOnEdge ? [] : [[start,end]];
  })));
  const nearLand = pathOf(coastData.land, true);
  const nearCoast = pathOf(coastData.coast);
  const rivers = pathOf(geo.rivers.filter(river=>river.rank <= 5).map(river=>river.path));
  let hits = [];

  function viewport() {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio, 2);
    const w = box.width, h = box.height;
    if (canvas.width !== Math.round(w*ratio) || canvas.height !== Math.round(h*ratio)) {
      canvas.width = Math.round(w*ratio); canvas.height = Math.round(h*ratio);
    }
    ctx.setTransform(ratio,0,0,ratio,0,0);
    return [w,h,ratio];
  }

  function physical(cam, w, h, ratio, near, layers, opacity, retreat) {
    const fx = cam.k * cam.cos;
    ctx.save();
    ctx.translate(cam.ax - cam.x*fx, cam.ay + cam.y*cam.k);
    ctx.scale(fx,cam.k);

    // Use the unclipped geographic context at atlas scale, with the shoreline
    // strokes and historical layers supplied by 015.
    ctx.fillStyle = paper;
    const land = near ? nearLand : farLand;
    ctx.fill(land, "evenodd");
    ctx.strokeStyle = rgba(coastInk,.55);
    ctx.lineWidth = .8 / cam.k;
    ctx.stroke(near ? nearCoast : farCoast);
    ctx.save();
    ctx.clip(land,"evenodd");
    for (const { chart, hero, alpha } of layers) {
      if (!near && opacity > 0) {
        for (const polity of chart.fields) {
          const main = hero?.includes(polity.id);
          const falling = retreat?.polity === polity.id ? retreat.progress : 0;
          if (main && falling > 0) {
            ctx.fillStyle = rgba(red, .30 * alpha * (1 - falling) * opacity);
            ctx.fill(polity.path, "evenodd");
          }
          ctx.fillStyle = rgba(main && !falling ? red : faint,
            (main && !falling ? .30 : .20 * (falling || 1)) * alpha * opacity);
          ctx.fill(polity.path,"evenodd");
        }
      }
    }
    ctx.restore();
    if (textures.paper?.complete && textures.paper.naturalWidth) {
      ctx.save();
      ctx.clip(land,"evenodd");
      ctx.setTransform(ratio,0,0,ratio,0,0);
      ctx.globalAlpha = .10;
      ctx.fillStyle = ctx.createPattern(textures.paper,"repeat");
      ctx.fillRect(0,0,w,h);
      ctx.restore();
    }
    ctx.strokeStyle = rgba(coastInk,.24);
    ctx.lineWidth = .65 / cam.k;
    ctx.stroke(rivers);
    ctx.restore();
  }

  function labels(items, w, h) {
    ctx.font = '600 12px "Noto Sans SC", sans-serif';
    ctx.textBaseline = "middle";
    const occupied = [];
    for (const {text, xy:[x,y], primary} of items) {
      if (!text || x < 4 || x > w-4 || y < 42 || y > h-12) continue;
      const width = ctx.measureText(text).width + 12;
      for (const [left,top] of [[x+9,y-22],[x-width-9,y-22],[x+9,y+7],[x-width-9,y+7]]) {
        if (left < 6 || left+width>w-6 || occupied.some(([l,t,r,b])=>left<r && left+width>l && top<b && top+19>t)) continue;
        ctx.fillStyle = primary ? red : paper;
        ctx.fillRect(left,top,width,19);
        ctx.fillStyle = primary ? moon : ink;
        ctx.fillText(text,left+6,top+9.5);
        occupied.push([left-2,top-2,left+width+2,top+21]);
        break;
      }
    }
  }

  function draw(model, previous, ms, tracks, animate, cutTime = ms) {
    const [w,h,ratio] = viewport();
    const shot = model.shot, source = previous?.shot || shot;
    const phase = (name)=>animate ? ease(progress(ms,0,SHOT[name])) : 1;
    const local = model.story?.story_id === "guard-modern-sihang";
    const target = camera(shot,w,h,local,overview);
    const from = camera(source,w,h,previous?.story?.story_id === "guard-modern-sihang",overview);
    const cam = moveCamera(from,target,phase("camera"));
    if(overview&&animate&&model.travelPath?.length>1){
      const routeIndex=shot.actions.findIndex(a=>a.type==="route"&&a.paths?.length&&!a.water&&!a.compact);
      const track=tracks?.[routeIndex];
      if(track){
        const movement=ease(progress(ms,track.start,track.end));
        const {end:[lon,lat]}=along(model.travelPath,movement);
        const glide=Math.min(.17,Math.sin(Math.PI*movement)*.21);
        cam.x=lerp(cam.x,lon,glide);
        cam.y=lerp(cam.y,lat,glide);
      }
    }
    const project = ([x,y])=>[cam.ax+(x-cam.x)*cam.k*cam.cos, cam.ay-(y-cam.y)*cam.k];
    const scale = cam.scaleWidth*111.195/cam.k;
    const near = scale < 200 || shot.physical_map;
    const swap = animate ? ease(progress(cutTime,0,SHOT.cut)) : 1;
    const now = reference(shot.map,shot.edition,shot.segment);
    const before = reference(source.map,source.edition,source.segment);
    const stages = now !== before && swap < 1
      ? [{chart:before,hero:previous?.hero,alpha:1-swap},{chart:now,hero:model.hero,alpha:swap}]
      : [{chart:now,hero:model.hero,alpha:1}];
    ctx.fillStyle = overview ? "#c7d1c8" : ink;
    ctx.fillRect(0,0,w,h);
    if(overview){
      ctx.beginPath();
      for(let y=7;y<h;y+=13)for(let x=(y%3)*11-9;x<w;x+=39){
        ctx.moveTo(x,y);ctx.quadraticCurveTo(x+5,y-3,x+11,y);
      }
      ctx.strokeStyle="#647e7333";ctx.lineWidth=.65;ctx.stroke();
    }
    if (textures.sea?.complete && textures.sea.naturalWidth) {
      ctx.save(); ctx.globalAlpha=.075; ctx.fillStyle=ctx.createPattern(textures.sea,"repeat"); ctx.fillRect(0,0,w,h); ctx.restore();
    }

    const level = (action,index) => {
      if (!animate) return 1;
      const track = tracks?.[index];
      return track ? progress(ms,track.start,track.end) : progress(ms,0,SHOT[action.type] || 800);
    };
    let dark = 0, retreat;
    for (const [i,action] of (shot.actions || []).entries()) {
      if (action.type==="shade") dark = action.opacity * level(action,i);
      if (action.type==="recede") retreat={polity:action.polity,progress:action.settled?1:level(action,i)};
    }
    if (retreat && swap >= 1 && !near) {
      const baseIndex=(shot.actions || []).findIndex(action=>action.type==="recede" && action.from);
      if (baseIndex>=0 && retreat.progress < 1) {
        stages[0].alpha=retreat.progress;
        const base=shot.actions[baseIndex].from;
        stages.unshift({chart:reference(base.map,base.edition),hero:[retreat.polity],alpha:1-retreat.progress});
      }
    }
    physical(cam,w,h,ratio,near,stages,near?0:1,retreat);
    const falloff=ctx.createRadialGradient(cam.ax,cam.ay,Math.min(w,h)*.11,cam.ax,cam.ay,Math.hypot(w,h)*.64);
    falloff.addColorStop(0,"#1C262900");
    falloff.addColorStop(1,rgba(ink,(overview ? .16 : .48)+dark*.52));
    ctx.fillStyle=falloff;
    ctx.fillRect(0,0,w,h);

    hits=[];
    const annotation=[];
    const mark=(story, place, alpha, marked=false)=>{
      let xy=project(place.coords);
      const off=place.off_map;
      if(overview&&off&&model.story&&story!==model.story)return;
      if (off) {
        xy=[Math.max(16,Math.min(w-16,xy[0])),Math.max(100,Math.min(h*.55,xy[1]))];
        ctx.fillStyle=overview?red:rgba(gold,.75);
        const side=overview&&place.coords[0]<cam.x?-1:1;
        ctx.beginPath();ctx.moveTo(xy[0]-side*4,xy[1]+4);ctx.lineTo(xy[0]+side*5,xy[1]);ctx.lineTo(xy[0]-side*4,xy[1]-4);ctx.fill();
      } else if(overview && story?.mark) {
        const [x,y]=xy, radius=marked?4.4:3.1;
        const color=marks[story.mark].color;
        ctx.beginPath();
        if(story.evidence==="legend"){
          ctx.arc(x,y,radius+1,0,Math.PI*2);
          ctx.setLineDash([2,2]);ctx.strokeStyle=rgba(color,alpha);
          ctx.stroke();ctx.setLineDash([]);
        }else{
          if(story.mark==="guard"){ctx.moveTo(x,y-radius);ctx.lineTo(x+radius,y);ctx.lineTo(x,y+radius);ctx.lineTo(x-radius,y);ctx.closePath();}
          else if(story.mark==="travel"){ctx.moveTo(x,y-radius);ctx.lineTo(x+radius,y+radius);ctx.lineTo(x-radius,y+radius);ctx.closePath();}
          else if(story.mark==="writing")ctx.rect(x-radius*.7,y-radius*.7,radius*1.4,radius*1.4);
          else ctx.arc(x,y,radius,0,Math.PI*2);
          ctx.fillStyle=rgba(color,alpha);ctx.fill();
        }
      } else point(ctx,xy,marked?4:2.4,rgba(red,alpha),0);
      if (xy[0]>=0 && xy[0]<=w && xy[1]>=0 && xy[1]<=h) hits.push({xy,story,place});
    };
    model.dots?.forEach(({story,place},i)=>{
      const p=model.kind==="prologue" && animate ? clamp((ms - i*16)/500) : 1;
      if (model.kind==="prologue" && animate && ms < i*16) return;
      const alpha=model.kind==="prologue" ? lerp(.91,overview ? .53 : .21,p) : model.all ? .63 : overview ? .49 : .26;
      mark(story,place,alpha,story?.stop);
    });
    if(overview&&model.story?.event_place.off_map)mark(model.story,model.story.event_place,1,true);

    if (model.kind==="shot") {
      for (const [i,action] of shot.actions.entries()) {
        const p=level(action,i);
        if (action.type==="route" || action.type==="break") {
          for (const line of action.paths || []) {
            let coords=line.map(key=>project(model.scene.places[key].coords));
            if (action.arc && coords.length===2) {
              const [[a,b],[x,y]]=coords;
              coords=Array.from({length:21},(_,j)=>{
                const f=j/20;
                return [lerp(a,x,f),lerp(b,y,f) - 4*f*(1-f)*Math.min(54,Math.abs(x-a)*.20)];
              });
            }
            if (action.type==="break") {
              coords.slice(1).forEach((end,j)=>trace(ctx,[coords[j],end],1,
                rgba(red,1-clamp(p*(coords.length-1)-j)),false));
            } else {
              trace(ctx,coords,p,action.water?"#557879":red,action.approximate,action.water?1.3:2.3,!overview&&(p<1 || action.arrow));
              if(overview&&!action.water&&!action.compact&&coords.length>1){
                model.party?.forEach((role,j)=>{
                  const advance=p-j*.085;
                  traveler(along(coords,advance),role,advance,ms,j);
                });
              }
            }
          }
          for (const line of action.remaining || []) trace(ctx,line.map(key=>project(model.scene.places[key].coords)),1,red,true);
          for (const key of action.rings || []) {
            const xy=project(model.scene.places[key].coords);
            ctx.beginPath();ctx.arc(...xy,overview?lerp(36,16,p):22,0,Math.PI*2*(overview?1:p));
            ctx.strokeStyle=red;ctx.lineWidth=1.4;
            if(overview)ctx.setLineDash([3,3]);
            ctx.stroke();ctx.setLineDash([]);
          }
        } else if (action.type==="light") {
          for (const [j,key] of action.places.entries()) {
            const place=model.scene.places[key], xy=project(place.coords);
            const timing=animate ? clamp(p - ((action.stagger || 0)*j+(action.delay || 0))/1500) : 1;
            const dot=model.module?.type==="dots" ? dotLevel(model.module,key,p) : null;
            const strong=action.state!=="off" && action.state!=="dim";
            const a=dot === null ? (strong ? timing : 1-timing*.79) : .16+dot*.84;
            const fill=strong || timing < .50 ? (overview?marks[model.story?.mark]?.color||red:red) : faint;
            if (action.symbol!=="label") {
              if (action.symbol==="region") {
                ctx.beginPath();ctx.ellipse(...xy,23,12,0,0,2*Math.PI);
                ctx.fillStyle=rgba(red,.30*a);ctx.fill();
              } else point(ctx,xy,place.name?5:3,rgba(fill,a),1,rgba(action.outline ? "#A65235" : fill,action.outline && !strong ? 1-timing : a));
              if (action.symbol==="flag") {
                const [x,y]=xy;ctx.fillStyle=red;ctx.fillRect(x-1,y-17,1.5,15);ctx.fillRect(x,y-17,10,5);
              }
            }
            if (a>.15) annotation.push({text:place.name,xy,primary:strong && !action.outline && action.symbol!=="label"});
          }
        }
      }
    }
    if(overview&&model.story&&!model.story.event_place.off_map){
      const place=model.story.event_place;
      const xy=project(place.coords);
      if(shot.actions.some(action=>action.type==="light"&&action.places.includes("event"))){
        ctx.beginPath();ctx.arc(...xy,7+Math.sin(phase("light")*Math.PI)*11,0,Math.PI*2);
        ctx.strokeStyle=rgba(marks[model.story.mark].color,.60);ctx.lineWidth=.9;ctx.stroke();
      }
      if(xy[0]>0&&xy[0]<w&&xy[1]>0&&xy[1]<h)hits.push({xy,story:model.story,place});
    }
    labels(annotation,w,h);
    return { chart:now.cue, scale, near, hits };
  }

  function traveler({end:[x,y],heading:[dx,dy]},type,p,ms,index) {
    const party=textures[type];
    if(p<.035 || p>.99 || Math.hypot(dx,dy)<2)return;
    const elapsed=Math.min(ms,2400);
    const wave=Math.sin(Math.floor(elapsed/85)*.76-index);
    const scale=type==="letter"?.61:index? .77:1;
    const height=(type==="ship"?38:49)*scale;
    const heading=Math.hypot(dx,dy);
    const formation=index===0?0:index===1?-13:15;
    const ox=-dy/heading*formation,oy=dx/heading*formation;
    ctx.save();
    ctx.globalAlpha=Math.min(1,p*12,(1-p)*15);
    ctx.translate(x+ox,y+oy+wave*(type==="ship"?1.3:2.6)+4);
    ctx.scale(dx<0?-1:1,1);
    ctx.rotate(wave*.045);
    if(party?.naturalWidth){
      const width=party.naturalWidth*height/party.naturalHeight;
      ctx.drawImage(party,-width*.5,-height,width,height);
    }else{
      // Generic figure for modern routes. The map does not imply a uniform or likeness.
      point(ctx,[0,-23],3.9,coastInk,0);
      trace(ctx,[[0,-18],[0,-10],[3+wave*4,-2]],1,coastInk,false,2.9);
      trace(ctx,[[0,-10],[-3-wave*4,-3]],1,coastInk,false,2.5);
      trace(ctx,[[0,-17],[5+wave*2,-13]],1,coastInk,false,2);
    }
    ctx.restore();
  }

  return { draw, overview };
}
