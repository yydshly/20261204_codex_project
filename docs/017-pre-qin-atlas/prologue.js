window.makePreQinPrologue = ({onEnter,speed,subtitles,clock}) => {
  const {stages,riverGroups,sources} = window.PRE_QIN_PROLOGUE;
  const track = window.PRE_QIN_AUDIO.prologue;
  const $ = id => document.getElementById(id);
  const root = $("map-prologue"), frame = $("prologue-frame"), map = $("prologue-map");
  const audio = $("prologue-audio"), progress = $("prologue-progress"), play = $("prologue-play");
  const caption = $("prologue-caption"), status = $("prologue-status");
  const pace = $("prologue-speed"), subtitleToggle = $("prologue-subtitles");
  const fullMap = $("prologue-full-map"), localMap = $("prologue-local-map");
  const insetButton = $("prologue-inset"), insetMap = $("prologue-inset-map");
  const {lakes} = window.GEO_BASE;
  const modern = window.TERRITORY_MODERN_REFERENCE;
  const qin = window.TERRITORY_SHAPES[-221];
  const atlasPoints = new Map(window.PRE_QIN.events.map(event => [event.id,event.point]));
  const ns = "http://www.w3.org/2000/svg";
  const geography = "../003-huaxia-yinanping/geography/";
  const overviewBounds = [72,16,136,54];

  const {waters,mainRivers,allRivers,flowPaths} = window.PRE_QIN_RIVER_GEOMETRY;

  const lines = [];
  const motionTimes = new Map();
  const starts = stages.map((stage,index) => {
    const start = lines.length;
    stage.lines.forEach((text,cue) => {
      const motion = Array.isArray(stage.motion) ? stage.motion[cue] : stage.motion;
      if (motion && track) {
        const from = motionTimes.get(motion)?.[0] ?? track.starts[lines.length];
        motionTimes.set(motion,[from,track.starts[lines.length+1] ?? track.ms]);
      }
      lines.push({text,stage:index,motion});
    });
    return start;
  });
  let intent = "preview", selected = -1, currentLine = -1, reading = false, canPlay = Boolean(track);
  let wholeMap = true, mainMotion, animation;
  let wheelDirection = 0, wheelTotal = 0, lastWheel = -Infinity, nextWheel = 0;

  function add(parent, type, attributes = {}, content) {
    const el = document.createElementNS(ns,type);
    for (const [key,value] of Object.entries(attributes)) el.setAttribute(key,value);
    if (content !== undefined) el.textContent = content;
    parent.append(el);
    return el;
  }

  function svgPath(points, xy, closed = false) {
    return "M"+points.map(pair => xy(pair).map(value => value.toFixed(1)).join(",")).join("L")+(closed ? "Z" : "");
  }

  function createInset() {
    const [west,south,east,north] = [72,8,136,54];
    const yScale = Math.min(148/((east-west)*.83),80/(north-south));
    const xScale = yScale*.83;
    const xy = ([x,y]) => [80+(x-(west+east)/2)*xScale,46-(y-(south+north)/2)*yScale];
    const path = (points, closed) => svgPath(points,xy,closed);
    const [left,top] = xy([-20,80]);
    add(insetMap,"image",{href:geography+"territory-asia.webp",x:left,y:top,width:200*xScale,height:85*yScale,
      preserveAspectRatio:"none"});
    add(insetMap,"path",{class:"prologue-inset-outline",
      d:modern.map(({coordinates,closed}) => path(coordinates,closed)).join("")});
    const historical = add(insetMap,"path",{class:"prologue-historical prologue-inset-historical",
      d:qin.flatMap(({rings}) => rings.map(ring => path(ring,true))).join(""),visibility:"hidden"});
    for (const id of allRivers) {
      const {ink,paths} = waters[id];
      add(insetMap,"path",{class:"prologue-inset-river",d:paths.map(line => path(line)).join(""),
        stroke:ink,"data-inset-river":id});
    }
    const area = add(insetMap,"rect",{class:"prologue-inset-region",rx:2});
    const layer = add(insetMap,"g",{class:"prologue-inset-motion"});
    return {area,historical,xy,motion:window.makePreQinWaterMotion(layer,xy,.66)};
  }
  const insetMotion = createInset();

  function setInsetArea([west,south,east,north]) {
    const [x,y] = insetMotion.xy([west,north]), [right,bottom] = insetMotion.xy([east,south]);
    const area = insetMotion.area;
    area.setAttribute("x",x);
    area.setAttribute("y",y);
    area.setAttribute("width",right-x);
    area.setAttribute("height",bottom-y);
    area.classList.toggle("is-local",!wholeMap);
  }

  function paintMotion() {
    if (root.hidden || !mainMotion) return;
    const motion = lines[currentLine]?.motion;
    const time = motionTimes.get(motion);
    const progress = time ? Math.max(0,Math.min(1,(audio.currentTime*1000-time[0])/(time[1]-time[0]))) : 0;
    const flows = (flowPaths[motion] ?? []).map(([id,points]) => ({id,points,ink:waters[id].ink}));
    mainMotion(motion,flows,progress);
    insetMotion.motion(motion,flows,progress);
  }

  function flowArrows(paths, xy, width, height) {
    const segments = [];
    let length = 0;
    for (const line of paths) {
      const points = line.map(xy);
      for (let i=1;i<points.length;i++) {
        const [x,y] = points[i-1], [nextX,nextY] = points[i];
        const dx = nextX-x, dy = nextY-y, size = Math.hypot(dx,dy);
        const midX = x+dx/2, midY = y+dy/2;
        if (size < .1 || midX < 18 || midX > width-18 || midY < 24 || midY > height-7) continue;
        segments.push({x,y,dx,dy,size,from:length,line});
        length += size;
      }
    }
    if (length < 5) return [];
    const spacing = length/Math.max(1,Math.round(length/(wholeMap ? 48 : 62)));
    const compact = length < 26;
    const scale = compact ? .65 : wholeMap && width < 440 ? .86 : 1;
    const arrows = [];
    for (let distance=spacing/2;distance<length;distance+=spacing) {
      const segment = segments.findLast(({from}) => from <= distance);
      const {x,y,dx,dy,size,from} = segment;
      const fraction = (distance-from)/size;
      // Use the tangent across a few neighboring bends at overview scale.
      const tangent = segments.reduce(([tx,ty],item) => {
        if (item.line !== segment.line) return [tx,ty];
        const shared = Math.min(distance+5,item.from+item.size)-Math.max(distance-5,item.from);
        return shared > 0 ? [tx+item.dx*shared/item.size,ty+item.dy*shared/item.size] : [tx,ty];
      },[0,0]);
      const angle = Math.atan2(tangent[1],tangent[0]);
      const offset = compact ? 5 : 0;
      const point = [x+dx*fraction+offset*Math.sin(angle),y+dy*fraction-offset*Math.cos(angle),angle*180/Math.PI,scale];
      if (arrows.every(([ax,ay]) => Math.hypot(point[0]-ax,point[1]-ay)>22)) arrows.push(point);
    }
    return arrows;
  }

  function draw(stage) {
    if (!stage || root.hidden) return;
    const {width,height} = frame.getBoundingClientRect();
    if (!width || !height) return;
    const [west,south,east,north] = wholeMap ? overviewBounds : stage.bounds;
    const reserved = Number.parseFloat(getComputedStyle(frame).getPropertyValue("--prologue-map-reserve"));
    const availableHeight = height-reserved;
    const sy = Math.min((width-30)/((east-west)*.83),(availableHeight-30)/(north-south));
    const sx = sy*.83;
    const xy = ([x,y]) => [width/2+(x-(west+east)/2)*sx,availableHeight/2+17-(y-(south+north)/2)*sy];
    const path = (points, closed) => svgPath(points,xy,closed);
    const body = $("prologue-geography");
    body.replaceChildren();
    map.setAttribute("viewBox",`0 0 ${width} ${height}`);
    map.dataset.view = wholeMap ? "full" : "local";
    const overview = wholeMap || stage.focus;
    const [left,top] = xy(overview ? [-20,80] : [89,47]);
    add(body,"image",{href:geography+(overview ? "territory-asia.webp" : "terrain-east.webp"),x:left,y:top,
      width:(overview ? 200 : 44)*sx,height:(overview ? 85 : 30)*sy,preserveAspectRatio:"none",opacity:.9});
    if (!overview) add(body,"path",{class:"prologue-lakes",d:lakes.map(line => path(line,true)).join("")});
    add(body,"path",{class:overview ? "prologue-country is-overview" : "prologue-country",
      d:modern.map(({coordinates,closed}) => path(coordinates,closed)).join("")});
    if (stage.focus) {
      const [w,s,e,n] = stage.focus;
      const [x,y] = xy([w,n]), [right,bottom] = xy([e,s]);
      add(body,"rect",{class:"prologue-scope",x,y,width:right-x,height:bottom-y,rx:6});
    }
    if (stage.focus) add(body,"path",{class:"prologue-historical","id":"prologue-historical",
      d:qin.flatMap(({rings}) => rings.map(ring => path(ring,true))).join(""),visibility:"hidden"});
    const group = riverGroups[stage.group];
    const riverIds = group
      ? [...mainRivers.filter(id => !group.rivers.includes(id) && (wholeMap || stage.rivers.includes(id))),...group.rivers]
      : mainRivers;
    const hot = add(body,"g",{class:"prologue-waterways"});
    for (const id of riverIds) {
      const {ink,paths} = waters[id];
      add(hot,"path",{class:"prologue-water",d:paths.map(line => path(line)).join(""),stroke:ink,"data-river":id});
    }
    for (const id of group?.rivers ?? mainRivers) {
      const {ink,paths} = waters[id];
      for (const [x,y,heading,scale] of flowArrows(paths,xy,width,availableHeight)) {
        add(hot,"path",{class:"prologue-flow",d:"M-8 -5L6 0L-8 5L-5 0Z",fill:ink,
          transform:`translate(${x} ${y}) rotate(${heading}) scale(${scale})`,"data-flow-for":id});
      }
    }
    mainMotion = window.makePreQinWaterMotion(add(body,"g",{class:"prologue-motion"}),xy,width < 440 ? .95 : 1.14);
    setInsetArea(stage.bounds);
    const flowKey = $("prologue-flow-key");
    flowKey.hidden = !hot.querySelector("[data-flow-for]");
    flowKey.textContent = group ? "○ 起点　→ 顺流　◆ 去向" : "→ 顺流方向";
    const labelLayer = add(body,"g",{class:"prologue-markers"});
    const points = (stage.sites ?? []).map(([id,label]) => ({id,label,at:xy(atlasPoints.get(id))}));
    const onMap = ([x,y]) => x>=13 && x<=width-13 && y>=29 && y<=availableHeight+3;
    const pins = (group?.pins ?? []).map(([kind,name,lon,lat]) => ({kind,name,at:xy([lon,lat])})).filter(({at}) => onMap(at));
    const used = [[9,7,150,45],[width-116,7,width-8,48],...pins.map(({at:[x,y]}) => [x-5,y-5,x+5,y+5])];
    const fits = ([l,t,r,b]) => l>=9 && r<=width-9 && t>=9 && b<=availableHeight+17 &&
      !used.some(([a,c,d,e]) => l<d && r>a && t<e && b>c);
    const measure = add(labelLayer,"text",{visibility:"hidden"});
    function label(text,x,y,kind = "geo") {
      const className = `prologue-${kind}-name`;
      measure.setAttribute("class",className);
      measure.textContent = text;
      const labelWidth = Math.ceil(measure.getComputedTextLength())+4;
      const pad = kind === "water" ? 12 : 7;
      const candidates = [[x+pad,y-8],[x-labelWidth-pad,y-8],[x+pad,y+19],[x-labelWidth-pad,y+19],
        [x-labelWidth/2,y-22],[x-labelWidth/2,y+29],[x-labelWidth/2,y-40],[x-labelWidth/2,y+45]];
      if (kind === "geo") candidates.unshift([x-labelWidth/2,y-7]);
      const position = candidates.find(([l,b]) => fits([l-3,b-14,l+labelWidth,b+3]));
      if (!position) return;
      const [l,b] = position;
      used.push([l-3,b-14,l+labelWidth,b+3]);
      if (kind !== "geo") add(labelLayer,"path",{class:`prologue-leader is-${kind}`,d:`M${x} ${y}L${Math.max(l,Math.min(x,l+labelWidth))} ${b-5}`});
      return add(labelLayer,"text",{class:className,x:l,y:b},text);
    }
    const pinSize = wholeMap && width < 440 ? stage.group === "coast" ? 3.4 : 4.5 : 6;
    for (const {kind,name,at:[x,y]} of pins) {
      if (kind === "mouth") {
        add(labelLayer,"path",{class:"prologue-mouth",d:`M${x} ${y-pinSize}L${x+pinSize} ${y}L${x} ${y+pinSize}L${x-pinSize} ${y}Z`,"data-pin":kind});
      } else {
        add(labelLayer,"circle",{class:`prologue-${kind}`,cx:x,cy:y,r:kind === "source" ? pinSize : 3,"data-pin":kind});
      }
      label(name,x,y,"water");
    }
    for (const [id,name,lon,lat] of group?.reaches ?? []) {
      const at = xy([lon,lat]);
      if (!onMap(at)) continue;
      label(name,...at,"reach")?.setAttribute("data-reach-label",id);
    }
    for (const {id,label:name,at:[x,y]} of points) {
      if (!onMap([x,y])) continue;
      if (!wholeMap || stage.id === "yuanmou") label(name,x,y,"site");
      add(labelLayer,"circle",{class:"prologue-site-ring",cx:x,cy:y,r:wholeMap ? 5 : 7});
      const marker = add(labelLayer,"circle",{class:"prologue-site",cx:x,cy:y,r:wholeMap ? 3 : 4,"data-site":id});
      add(marker,"title",{},name);
    }
    const matched = new Set(pins.map(({name}) => name));
    if (!wholeMap || !group) for (const [name,x,y] of stage.labels) {
      if (!matched.has(name)) label(name,...xy([x,y]));
    }
    measure.remove();
    paintHighlights(stage);
  }

  function paintHighlights(stage) {
    const line = currentLine-starts[selected];
    const group = riverGroups[stage.group];
    const emphasis = stage.emphasis?.[line] ?? stage.rivers ?? mainRivers;
    const motion = lines[currentLine]?.motion;
    const names = (flowPaths[motion] ?? []).map(([id]) => id);
    for (const element of root.querySelectorAll("[data-river],[data-flow-for],[data-inset-river],[data-reach-label]")) {
      const id = element.dataset.river ?? element.dataset.flowFor ?? element.dataset.insetRiver ?? element.dataset.reachLabel;
      const active = names.includes(id);
      element.classList.toggle("is-active-reach",active);
      element.classList.toggle("is-context",!active && !emphasis.includes(id));
      element.classList.toggle("is-other-basin",Boolean(group && !group.rivers.includes(id)));
    }
    const reach = group?.reaches?.find(([id]) => id === motion);
    const reachBadge = $("prologue-reach");
    reachBadge.hidden = !reach;
    reachBadge.textContent = reach ? group.routes[0][0]+reach[1] : "";
    const qinMap = stage.id === "scope" && line === 1;
    const qinLayer = $("prologue-historical");
    if (qinLayer) qinLayer.setAttribute("visibility",qinMap ? "visible" : "hidden");
    insetMotion.historical.setAttribute("visibility",qinMap ? "visible" : "hidden");
    $("prologue-outline-key").textContent = qinMap ? "朱色 · 前 221 年秦统一主体范围" : "虚线 · 导览主要范围";
    paintMotion();
  }

  add(map,"g",{id:"prologue-geography","aria-hidden":"true"});
  const stageButtons = stages.map(({name},index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = name;
    btn.addEventListener("click",() => go(starts[index]));
    return btn;
  });
  $("prologue-stages").append(...stageButtons);
  $("prologue-source-list").append(...sources.map(([name,url]) => {
    const li = document.createElement("li"), link = document.createElement("a");
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = name;
    li.append(link);
    return li;
  }));

  function showRoutes(group) {
    const container = $("prologue-routes");
    container.hidden = !group;
    container.replaceChildren(...(group?.routes ?? []).map(([river,...places]) => {
      const row = document.createElement("div"), title = document.createElement("strong");
      const chain = document.createElement("ol");
      title.textContent = river;
      for (const place of places) {
        const point = document.createElement("li");
        point.textContent = place;
        chain.append(point);
      }
      row.append(title,chain);
      return row;
    }));
  }

  function setView(full) {
    wholeMap = full;
    fullMap.setAttribute("aria-pressed",String(full));
    localMap.setAttribute("aria-pressed",String(!full));
    insetButton.setAttribute("aria-label",full ? "全图小地图，切换到局部" : "全图小地图，返回全图");
    $("prologue-inset-label").textContent = full ? "全图 · 看局部" : "全图 · 返回";
    draw(stages[selected]);
  }

  fullMap.addEventListener("click",() => setView(true));
  localMap.addEventListener("click",() => setView(false));
  insetButton.addEventListener("click",() => setView(!wholeMap));

  function renderLine(index) {
    const line = lines[index], stage = stages[line.stage];
    if (selected !== line.stage) {
      selected = line.stage;
      root.dataset.stage = stage.id;
      $("prologue-map-label").textContent = `现代地理参照 · ${stage.title}`;
      $("prologue-position").textContent = `地理序章 · ${selected+1} / ${stages.length}`;
      $("prologue-stage-title").textContent = stage.title;
      showRoutes(riverGroups[stage.group]);
      $("prologue-outline-key").hidden = !stage.focus;
      $("prologue-copy").replaceChildren(...stage.lines.map(text => {
        const p = document.createElement("p");
        p.textContent = text;
        return p;
      }));
      stageButtons.forEach((btn,i) => {
        if (i === selected) btn.setAttribute("aria-current","step");
        else btn.removeAttribute("aria-current");
      });
      $("prologue-prev").disabled = selected === 0;
      $("prologue-next").textContent = selected === stages.length-1 ? "进入元谋" : "下一段";
      draw(stage);
    }
    if (currentLine !== index) {
      currentLine = index;
      caption.textContent = line.text;
      [...$("prologue-copy").children].forEach((p,i) => p.classList.toggle("is-current",i === index-starts[selected]));
      paintHighlights(stage);
    }
    caption.hidden = !subtitles.checked || !reading;
  }

  function audioLine() {
    const ms = Math.round(audio.currentTime*1000);
    return Math.max(0,track.starts.findLastIndex(start => start <= ms));
  }

  function syncTime() {
    if (root.hidden) return;
    if (track && audio.currentTime > 0) renderLine(audioLine());
    progress.value = audio.currentTime;
    if (track) $("prologue-time").textContent = `${clock(audio.currentTime)} / ${clock(track.ms/1000)}`;
    play.textContent = audio.paused ? (audio.ended ? "重听 MiniMax" : "播放 MiniMax 讲解") : "暂停讲解";
    paintMotion();
  }

  function animate() {
    if (root.hidden || audio.paused) return;
    const line = audioLine();
    if (line !== currentLine) renderLine(line);
    else paintMotion();
    animation = requestAnimationFrame(animate);
  }

  function showStatus(text) {
    status.textContent = text;
    status.hidden = !text;
  }

  function go(index) {
    reading = true;
    if (canPlay) audio.currentTime = track.starts[index]/1000;
    renderLine(index);
    syncTime();
  }

  function close() {
    root.hidden = true;
    audio.pause();
    cancelAnimationFrame(animation);
  }

  function enter() {
    close();
    onEnter(intent);
  }

  function advance(direction) {
    const next = selected + direction;
    if (next < 0) return false;
    if (next < stages.length) go(starts[next]);
    else enter();
    return true;
  }

  async function listen() {
    if (!canPlay) return;
    reading = true;
    showStatus("");
    if (audio.ended) go(0);
    renderLine(Math.max(0,currentLine));
    try { await audio.play(); }
    catch (error) {
      if (error.name !== "AbortError" && !root.hidden) showStatus("请点击播放重试，或用下方段落继续阅读。");
    }
  }

  function syncSettings() {
    pace.value = speed.value;
    subtitleToggle.checked = subtitles.checked;
    audio.defaultPlaybackRate = audio.playbackRate = Number(speed.value);
    caption.hidden = !subtitles.checked || !reading;
  }
  for (const option of speed.options) pace.append(option.cloneNode(true));
  pace.addEventListener("change",() => {
    speed.value = pace.value;
    speed.dispatchEvent(new Event("change"));
  });
  subtitleToggle.addEventListener("change",() => {
    subtitles.checked = subtitleToggle.checked;
    subtitles.dispatchEvent(new Event("change"));
  });
  speed.addEventListener("change",syncSettings);
  subtitles.addEventListener("change",syncSettings);
  play.addEventListener("click",() => audio.paused ? listen() : audio.pause());
  $("prologue-prev").addEventListener("click",() => advance(-1));
  $("prologue-next").addEventListener("click",() => advance(1));
  $("prologue-enter").addEventListener("click",enter);
  progress.addEventListener("input",() => {
    reading = true;
    audio.currentTime = Number(progress.value);
    renderLine(audioLine());
    syncTime();
  });
  frame.addEventListener("wheel",event => {
    if (intent !== "read" || event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX) || (selected === 0 && event.deltaY < 0)) return;
    event.preventDefault();
    const direction = Math.sign(event.deltaY);
    const now = performance.now();
    const reversing = direction !== wheelDirection;
    if (reversing || now-lastWheel > 150) wheelTotal = 0;
    wheelDirection = direction;
    lastWheel = now;
    if (!reversing && now < nextWheel) return;
    wheelTotal += Math.abs(event.deltaY)*([1,24,frame.clientHeight][event.deltaMode] ?? 1);
    if (wheelTotal < 56) return;
    wheelTotal = 0;
    nextWheel = now+245;
    advance(direction);
  },{passive:false});
  frame.addEventListener("keydown",event => {
    if (event.target !== frame) return;
    const direction = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1
      : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (direction && advance(direction)) event.preventDefault();
  });
  for (const type of ["timeupdate","seeked","play","pause"]) audio.addEventListener(type,syncTime);
  audio.addEventListener("play",() => {
    cancelAnimationFrame(animation);
    animation = requestAnimationFrame(animate);
  });
  audio.addEventListener("pause",() => cancelAnimationFrame(animation));
  audio.addEventListener("loadedmetadata",() => {
    progress.max = audio.duration;
    progress.disabled = false;
    syncTime();
  });
  audio.addEventListener("ended",() => {
    if (root.hidden) return;
    if (intent === "tour") enter();
    else syncTime();
  });
  audio.addEventListener("error",() => {
    canPlay = false;
    play.disabled = progress.disabled = true;
    if (!root.hidden) showStatus("MiniMax 音频暂不可用，可以继续读地图或进入时间线。");
  });
  new ResizeObserver(() => draw(stages[selected])).observe(frame);

  return {
    close,
    open(next = "preview", reveal = true) {
      intent = next;
      wheelDirection = wheelTotal = nextWheel = 0;
      lastWheel = -Infinity;
      root.classList.toggle("is-guiding",next !== "preview");
      root.hidden = false;
      audio.pause();
      reading = next === "read" || next === "tour";
      if (canPlay && !audio.getAttribute("src")) audio.src = `guide-audio/${track.file}`;
      if (canPlay) audio.currentTime = 0;
      play.disabled = !canPlay;
      $("prologue-enter").textContent = next === "tour" ? "跳过导读，播放元谋 →" : "进入时间线 →";
      caption.setAttribute("aria-live",next === "read" ? "polite" : "off");
      if (!canPlay) showStatus("可以按段落阅读，或直接进入元谋。");
      syncSettings();
      selected = currentLine = -1;
      setView(true);
      renderLine(0);
      syncTime();
      if (reveal) {
        root.scrollIntoView({block:"start",behavior:"instant"});
        (next === "tour" && canPlay ? play : frame).focus({preventScroll:true});
      }
      if (next === "tour") listen();
    }
  };
};
