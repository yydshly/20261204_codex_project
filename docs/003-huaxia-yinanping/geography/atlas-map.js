/* Coordinates are longitude, latitude. Both raster and vector layers use the
   same equirectangular projection, adjusted at the centre of the visible area. */
(() => {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.querySelector("#map");
  const overview = [101.8, 29.3, 121.7, 41.1];
  const reliefs = [
    ["terrain-east.webp", [89, 17, 133, 47]],
    ["terrain-liangzhu.webp", [119.64, 30.22, 120.24, 30.60]],
    ["terrain-min.webp", [102.45, 30.15, 104.85, 31.85]]
  ];
  const anchors = {
    liangzhu: [119.9908, 30.3955], dujiangyan: [103.61, 31],
    "sui-canal": [112.49, 34.71], "yuan-canal": [116.58, 35.40],
    "yellow-river": [114.75, 34.90], "water-transfer": [111.72, 32.68]
  };
  const shortNames = ["良渚", "都江堰", "隋代运河", "元代运河", "黄河改道", "南水北调"];
  const water = "#709da1", ink = "#344b3f", red = "#9d4228", pale = "#fbf6e5";
  let state;

  function el(parent, tag, attrs = {}, content) {
    const node = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
    if (content !== undefined) node.textContent = content;
    parent.append(node);
    return node;
  }
  function boxOf(points) {
    const b = [Infinity, Infinity, -Infinity, -Infinity];
    for (const [x,y] of points) {
      b[0] = Math.min(b[0],x); b[2] = Math.max(b[2],x);
      b[1] = Math.min(b[1],y); b[3] = Math.max(b[3],y);
    }
    return b;
  }
  const intersects = (a,b) => a[0]<=b[2] && a[2]>=b[0] && a[1]<=b[3] && a[3]>=b[1];
  const indexed = paths => paths.map(points => ({ points, bounds: boxOf(points) }));
  const land = indexed(GEO_BASE.land), lakes = indexed(GEO_BASE.lakes);
  const rivers = GEO_BASE.rivers.map(r => ({ points:r.path, bounds:boxOf(r.path), rank:r.rank }));

  function projection(bounds, width, height) {
    const [w,s,e,n] = bounds, cx = (w+e)/2, cy=(s+n)/2;
    const cos = Math.cos(cy*Math.PI/180);
    const sy = Math.min(width/((e-w)*cos), height/(n-s));
    const sx = sy*cos;
    return {
      xy: ([lon,lat]) => [width/2+(lon-cx)*sx, height/2-(lat-cy)*sy],
      box: [cx-width/(2*sx),cy-height/(2*sy),cx+width/(2*sx),cy+height/(2*sy)],
      pxPerKm:sy/111.195
    };
  }
  function path(points, project) {
    return points.map((point,i) => {
      const [x,y] = project(point);
      return (i ? "L" : "M") + x.toFixed(1) + "," + y.toFixed(1);
    }).join("");
  }
  function addImage(group, url, bounds, project) {
    const [w,s,e,n] = bounds, [x,y] = project([w,n]), [r,b] = project([e,s]);
    el(group,"image",{href:url,x,y,width:r-x,height:b-y,preserveAspectRatio:"none"});
  }
  function nice(value) {
    const mult = 10**Math.floor(Math.log10(value)), v=value/mult;
    return (v>=5 ? 5 : v>=2 ? 2 : 1)*mult;
  }
  function drawGrid(group, proj, width, height) {
    const {xy,box:[w,s,e,n]}=proj;
    const step=nice((e-w)/Math.max(2,width/190));
    const decimals=Math.max(0,-Math.floor(Math.log10(step)));
    const textStyle={fill:"#405747","font-size":10,"font-family":"Georgia,serif","paint-order":"stroke",stroke:"#f4f1dc","stroke-width":2};
    for(let lon=Math.ceil(w/step)*step;lon<e;lon+=step){
      const [x]=xy([lon,n]);
      el(group,"path",{d:`M${x} 0v${height}`,stroke:ink,"stroke-opacity":.16,"stroke-dasharray":"2 5"});
      if(x>20 && x<width-28) el(group,"text",{x:x+3,y:13,...textStyle},lon.toFixed(decimals)+"°E");
    }
    for(let lat=Math.ceil(s/step)*step;lat<n;lat+=step){
      const [,y]=xy([w,lat]);
      el(group,"path",{d:`M0 ${y}h${width}`,stroke:ink,"stroke-opacity":.16,"stroke-dasharray":"2 5"});
      if(y>62 && y<height-38) el(group,"text",{x:5,y:y-3,...textStyle},lat.toFixed(decimals)+"°N");
    }
  }
  function northAndScale(group, proj, height) {
    const compass=el(group,"g",{transform:"translate(17 26)"});
    el(compass,"text",{x:0,y:4,fill:ink,"text-anchor":"middle","font-size":12,"font-weight":"bold","font-family":"Georgia"}, "N");
    el(compass,"path",{d:"M0 8 L-5 25 L0 21 L5 25 Z",fill:pale,stroke:ink,"stroke-width":1});
    el(compass,"path",{d:"M0 8 L-5 25 L0 21 Z",fill:ink});
    const km=nice(84/proj.pxPerKm), length=km*proj.pxPerKm;
    const bar=el(group,"g",{transform:`translate(13 ${height-12})`});
    el(bar,"rect",{x:-5,y:-20,width:Math.max(48,length+10),height:24,rx:2,fill:pale,opacity:.87});
    el(bar,"path",{d:`M0 -4v4h${length}v-4`,fill:"none",stroke:ink,"stroke-width":1.5});
    el(bar,"text",{x:0,y:-7,fill:ink,"font-size":11},km+" km");
  }
  function locator(group, chapter, width, height) {
    const w=120,h=78;
    const mini=el(group,"svg",{x:width-w-10,y:height-h-10,width:w,height:h,viewBox:`0 0 ${w} ${h}`,"aria-hidden":true});
    const proj=projection([99,25,124,43],w,h);
    addImage(mini,...reliefs[0],proj.xy);
    const [west,south,east,north]=chapter.bounds;
    const [x,y]=proj.xy([west,north]),[r,b]=proj.xy([east,south]);
    if(r-x<7 && b-y<7) el(mini,"circle",{cx:(r+x)/2,cy:(b+y)/2,r:4,fill:red,stroke:"white","stroke-width":1.5});
    else el(mini,"rect",{x,y,width:r-x,height:b-y,stroke:red,"stroke-width":1.7,fill:"none"});
    el(mini,"rect",{x:0,y:0,width:w,height:h,fill:"none",stroke:"#6b7b65","stroke-width":2});
  }
  function drawLabels(group, marks, width, height, hasInset) {
    const used=marks.map(({x,y})=>[x-5,y-5,x+5,y+5]);
    used.push([0,0,26,55],[0,height-37,84,height]);
    if(hasInset) used.push([width-131,height-90,width,height]);
    for(const m of marks){
      const fs=width<450?12:14;
      const labelWidth=Array.from(m.label).reduce((n,c)=>n+(c.charCodeAt(0)>255?fs:fs*.58),0);
      const offset=10;
      const options=[[offset,4],[-labelWidth-offset,4],[-labelWidth/2,-11],[-labelWidth/2,22],[offset,-13],[-labelWidth-offset,21],[offset,22]];
      let best=null, score=Infinity;
      for(const [dx,dy] of options){
        const x=Math.max(3,Math.min(width-labelWidth-3,m.x+dx));
        const y=Math.max(fs+3,Math.min(height-5,m.y+dy));
        const rect=[x-2,y-fs-1,x+labelWidth+2,y+4];
        const overlap=used.reduce((sum,u)=>sum+Math.max(0,Math.min(rect[2],u[2])-Math.max(rect[0],u[0]))*Math.max(0,Math.min(rect[3],u[3])-Math.max(rect[1],u[1])),0);
        if(overlap<score){score=overlap;best={x,y,rect};}
        if(!score) break;
      }
      const node=m.link?el(group,"a",{href:"#chapter/"+m.link,"aria-label":"阅读"+m.label}):group;
      if(m.link) el(node,"circle",{cx:m.x,cy:m.y,r:12,fill:"transparent"});
      el(node,"circle",{cx:m.x,cy:m.y,r:m.active?5.7:4.3,fill:m.active?red:"#405f4e",stroke:pale,"stroke-width":2});
      el(node,"text",{x:best.x,y:best.y,fill:m.active?"#6e301f":"#263e33","font-size":fs,"font-weight":650,"paint-order":"stroke",stroke:pale,"stroke-width":3.8,"stroke-linejoin":"round"},m.label);
      used.push(best.rect);
    }
  }

  function draw(){
    if(!state || !svg.clientWidth) return;
    const {chapter,wide,before}=state;
    const width=Math.round(svg.clientWidth),height=Math.round(svg.clientHeight);
    const bounds=wide?overview:chapter.bounds;
    const proj=projection(bounds,width,height);
    const selected=before?chapter.beforeLines:chapter.afterLines;
    const hasInset=!wide && width>=620;
    svg.replaceChildren();
    svg.setAttribute("viewBox",`0 0 ${width} ${height}`);
    el(svg,"title",{id:"map-title"},chapter.title+" · "+(wide?"跨区总览":"本地范围"));
    el(svg,"desc",{id:"map-desc"},(before?"变化前。":"变化后。")+(selected.length?selected.map(l=>l.name).join("；"):"本阶段标出遗址区域供定位。"));
    el(svg,"rect",{width,height,fill:"#b4cdca"});
    const [w,s,e,n]=proj.box;
    const frame=reliefs[0][1];
    if(w<frame[0] || s<frame[1] || e>frame[2] || n>frame[3]){
      const ground=el(svg,"g",{fill:"#ddddbc"});
      for(const shape of land) if(intersects(shape.bounds,proj.box)) el(ground,"path",{d:path(shape.points,proj.xy)+"Z"});
    }
    for(const relief of reliefs) {
      if(relief!==reliefs[0] && (wide || !intersects(relief[1],bounds) || bounds[2]-bounds[0]>4)) continue;
      addImage(svg,...relief,proj.xy);
    }
    const showHydro=e-w>.5;
    document.querySelector("#river-key").hidden=!showHydro;
    if(showHydro){
      const waterGroup=el(svg,"g",{fill:water,opacity:.85});
      for(const lake of lakes) if(intersects(lake.bounds,proj.box)) el(waterGroup,"path",{d:path(lake.points,proj.xy)+"Z"});
      for(const river of rivers){
        if(intersects(river.bounds,proj.box)) el(waterGroup,"path",{d:path(river.points,proj.xy),fill:"none",stroke:water,"stroke-width":river.rank<=4?1.35:.7});
      }
    }
    drawGrid(svg,proj,width,height);
    const lines=el(svg,"g",{fill:"none","stroke-linecap":"round","stroke-linejoin":"round"});
    for(const line of selected){
      const d=path(line.points,proj.xy);
      el(lines,"path",{d,stroke:pale,"stroke-width":4.6,opacity:.85});
      el(lines,"path",{d,stroke:red,"stroke-width":2.5,"stroke-dasharray":"7 4"});
    }
    const marks=wide?GEO_CHAPTERS.map((c,i)=>{
      const [x,y]=proj.xy(anchors[c.id]);
      return {x,y,label:shortNames[i],active:chapter.id===c.id,link:c.id};
    }):chapter.places.map(p=>{
      const [x,y]=proj.xy([p.lon,p.lat]); return {x,y,label:p.name,active:true};
    });
    if(hasInset) locator(svg,chapter,width,height);
    drawLabels(svg,marks,width,height,hasInset);
    northAndScale(svg,proj,height);
  }
  new ResizeObserver(draw).observe(svg.parentElement);
  window.setAtlasMap=(chapter,wide,before)=>{state={chapter,wide,before};draw();};
})();
