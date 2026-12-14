(() => {
  const ns = "http://www.w3.org/2000/svg";
  const ink = document.getElementById("tour-scene");
  const contextInk = document.getElementById("tour-map-context");
  const note = document.getElementById("tour-map-note");
  const factionList = document.getElementById("tour-map-factions");
  const quote = document.getElementById("tour-float");
  const beatList = document.getElementById("tour-map-beats");
  const guide = document.getElementById("tour-map-guide");
  const locator = document.getElementById("tour-locator");
  const subtitle = document.getElementById("tour-subtitle");
  const shade = document.getElementById("tour-shade");
  const comparison = document.getElementById("tour-compare");
  const mapToolbar = document.getElementById("tour-map-controls");
  const materialTrigger = document.getElementById("tour-material-trigger");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const svgDefs = document.createElementNS(ns, "defs");
  let pathId = 0;
  let guidePlaces;
  let contextLayer;
  let labelWidths = new WeakMap();
  document.fonts?.addEventListener("loadingdone", () => { labelWidths = new WeakMap(); });

  function labelWidth(label) {
    if (!labelWidths.has(label)) {
      const width = label.getComputedTextLength();
      if (width) labelWidths.set(label, width);
      return width;
    }
    return labelWidths.get(label);
  }

  function svg(parent, tag, attributes = {}) {
    const element = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    parent.append(element);
    return element;
  }

  function animate(element, frames, options, signal) {
    if (motion.matches || signal.aborted) return;
    const animation = element.animate(frames, options);
    const abort = () => animation.cancel();
    signal.addEventListener("abort", abort, { once: true });
    animation.finished.then(
      () => signal.removeEventListener("abort", abort),
      () => signal.removeEventListener("abort", abort)
    );
    return animation;
  }

  const hide = element => { element.hidden = true; };

  function clear(keepGuide = false) {
    ink.replaceChildren();
    svgDefs.replaceChildren();
    quote.replaceChildren();
    hide(quote);
    hide(note);
    hide(factionList);
    if (!keepGuide) {
      hide(guide);
      guidePlaces = null;
      clearContext();
    }
    if (beatList) {
      beatList.replaceChildren();
      hide(beatList);
    }
    hide(shade);
    hide(comparison);
  }

  function clearContext() {
    if (contextLayer) contextInk.replaceChildren();
    contextInk.removeAttribute("data-early-polities");
    contextLayer = null;
  }

  function territory(action, shot, atlas, signal, mapViewport) {
    if (action.from && !motion.matches) {
      const { map, edition } = action.from;
      window.drawTerritoryEmbed(map, comparison, {
        ...shot.lens, edition, instant:true, signal,
      }).then(result => {
        if (!result || signal.aborted) return;
        const view = mapViewport?.();
        if (view) window.setTerritoryViewport(result.svg,view,true);
        comparison.hidden = false;
        const animation = animate(comparison, [
          { clipPath: "inset(0 0 0 0)", opacity: 1 },
          { clipPath: "inset(0 100% 0 0)", opacity: 0 },
        ], { duration: 1100, easing: "steps(4, end)" }, signal);
        animation?.finished.then(() => { if (!signal.aborted) hide(comparison); }, () => {});
      }).catch(console.error);
    }
    if (action.from) return;
    for (const element of atlas.querySelectorAll("[data-polity]")) {
      if (element.dataset.polity !== action.polity || (action.settled && element.style.opacity === "0.12")) continue;
      element.classList.toggle("tour-receded-shape", action.shrink && element.matches(".territory-shape"));
      element.style.opacity = ".12";
      if (!action.settled) animate(element, [
        { opacity: 1, scale: "1 1" },
        { opacity: .12, scale: action.shrink && element.matches(".territory-shape") ? "1 .48" : "1 1" },
      ], { duration: 1100, easing: "steps(5, end)" }, signal);
      // The 015 renderer reuses its layers when revisiting the same map.
      signal.addEventListener("abort", () => {
        element.classList.remove("tour-receded-shape");
        element.style.removeProperty("opacity");
      }, { once: true });
    }
  }

  function transferPolity({polity,owner}, atlas, signal) {
    for (const element of atlas.querySelectorAll("[data-polity]")) {
      if (element.dataset.polity !== polity || element.dataset.tourTransfer === owner) continue;
      element.dataset.tourTransfer = owner;
      signal.addEventListener("abort", () => delete element.dataset.tourTransfer, {once:true});
    }
  }

  function controlChange(parent, areas, signal) {
    const result = svg(parent, "g", {class:"tour-control-change"});
    const id = "tour-control-hatch-" + ++pathId;
    const pattern = svg(svgDefs,"pattern",{id,width:7,height:7,patternUnits:"userSpaceOnUse"});
    svg(pattern,"rect",{width:7,height:7,fill:"#e4ddef","fill-opacity":.54});
    svg(pattern,"path",{d:"M-1 1l2-2 M-1 8l9-9 M6 8l2-2",stroke:"#4d3967","stroke-width":1.35});
    const marks = areas.map(({rings}) => ({rings,path:svg(result,"path",{
      fill:"url(#"+id+")","fill-rule":"evenodd",stroke:"#4d3967","stroke-width":1.15,
    })}));
    animate(result,[{clipPath:"inset(0 0 0 100%)"},{clipPath:"inset(0 0 0 0)"}],
      {duration:1550,easing:"steps(7,end)",fill:"backwards"},signal);
    return project => {
      for (const {path,rings} of marks) {
        const d = rings.map(ring => ring.map((point,i) => (i ? "L" : "M") + project(point).join(",")).join("") + "Z").join("");
        path.setAttribute("d",d);
      }
    };
  }

  function riverFeature(parent, action, signal) {
    let centre = action.coordinates;
    if (!centre) {
      const [west,south,east,north] = action.bounds;
      const within = ([lon,lat]) => lon >= west && lon <= east && lat >= south && lat <= north;
      const river = window.GEO_BASE.rivers.find(({name,path}) => name === action.river && path.some(within));
      centre = river?.path.filter(within) || [];
    }
    const bank = action.westBank ? centre.map(([lon,lat])=>[lon-action.westBank,lat]).reverse() : [];
    const outline = [...centre,...bank];
    const path = svg(parent,"path",{class:bank.length ? "tour-river-bank" : "tour-river-guide",
      "data-feature":action.place,"data-schematic":String(Boolean(action.schematic))});
    if (bank.length) parent.prepend(path);
    animate(path,[{opacity:0},{opacity:1}],{duration:420,fill:"backwards"},signal);
    return project => {
      path.setAttribute("d",outline.map((coord,i)=>(i?"L":"M")+project(coord).join(",")).join("")+
        (bank.length ? "Z" : ""));
    };
  }

  // The basemap splits the main stem at Wuhan and labels the upper reaches Chang Jiang.
  // Join only touching ends, leaving the underlying geography and branch streams intact.
  function riverPath(rivers, name) {
    const parts = rivers.filter(r=>r.name===name || (name==="Yangtze" && r.name==="Chang Jiang"))
      .map(r=>r.path).sort((a,b)=>b.length-a.length);
    if (!parts.length || name!=="Yangtze") return parts[0];
    const main = parts.shift().slice();
    const near = ([x,y],[u,v])=>Math.hypot(x-u,y-v)<.015;
    for (;;) {
      const i = parts.findIndex(path=>near(main.at(-1),path[0])||near(main.at(-1),path.at(-1))
        || near(main[0],path[0])||near(main[0],path.at(-1)));
      if (i<0) return main;
      const part = parts.splice(i,1)[0].slice();
      if (near(main.at(-1),part[0])||near(main.at(-1),part.at(-1))) {
        if (!near(main.at(-1),part[0])) part.reverse();
        main.push(...part.slice(1));
      } else {
        if (!near(main[0],part.at(-1))) part.reverse();
        main.unshift(...part.slice(0,-1));
      }
    }
  }

  function routeGeometry(scene, path, riverTrack) {
    const nodes=path.map(id=>scene.places[id].coords);
    if (!riverTrack) return nodes;
    // Follow the basemap's modern river as a direction guide between the recorded places.
    const river=riverPath(window.GEO_BASE?.rivers || [],riverTrack);
    if (!river?.length) return nodes;
    const nearest=([x,y])=>river.reduce((best,[lon,lat],index)=>{
      const distance=(lon-x)**2+(lat-y)**2;
      return distance<best.distance ? {distance,index} : best;
    },{distance:Infinity,index:0}).index;
    return nodes.slice(1).reduce((route,end,index)=>{
      const from=nearest(nodes[index]);
      const to=nearest(end);
      const leg=river.slice(Math.min(from,to),Math.max(from,to)+1);
      return route.concat(from>to ? leg.reverse() : leg,[end]);
    },[nodes[0]]);
  }

  function line(group, points, action, signal, remaining = false, clock = () => null) {
    const dashed = action.approximate || remaining;
    const line = svg(group, "path", {
      class: "tour-scene-route" + (dashed ? " is-approximate" : "") + (action.water ? " is-water" : "") + (action.type === "bearing" ? " is-bearing" : ""),
      "data-tone": action.tone || "default",
    });
    if (action.arrow) line.setAttribute("marker-end",
      "url(#" + ({march:"tour-march-arrow",planned:"tour-march-arrow",dispatch:"tour-march-arrow",
        supply:"tour-return-arrow",envoy:"tour-return-arrow",survivors:"tour-survivors-arrow",
        "cao-support":"tour-march-arrow","shu-move":"tour-shu-arrow","civilian":"tour-civilian-arrow",
        "pan-yellow":"tour-pan-yellow-arrow","pan-huai":"tour-pan-huai-arrow","pan-canal":"tour-pan-canal-arrow",
        crossing:"tour-pan-huai-arrow",drift:"tour-pan-yellow-arrow",
        "poet-li":"tour-poet-li-arrow","poet-du":"tour-poet-du-arrow","poet-gao":"tour-poet-gao-arrow",
        "poet-yong":"tour-poet-yong-arrow","tang-move":"tour-tang-move-arrow","tang-retreat":"tour-tang-retreat-arrow",
        "mawei-south":"tour-mawei-south-arrow","mawei-north":"tour-mawei-north-arrow",
        "capital-tang":"tour-capital-tang-arrow","capital-allies":"tour-capital-allies-arrow",
        "chang-west":"tour-pan-yellow-arrow","chang-east":"tour-return-arrow",
        "dai-rail":"tour-pan-huai-arrow","dai-supply":"tour-return-arrow","dai-in":"tour-return-arrow",
        "dai-enemy":"tour-pan-yellow-arrow","dai-withdraw":"tour-pan-huai-arrow",
        "dai-return":"tour-pan-huai-arrow","dai-civil":"tour-pan-yellow-arrow",
        "zuoquan-move":"tour-return-arrow","zuoquan-out":"tour-pan-huai-arrow",
        "henan-escape":"tour-return-arrow","henan-relief":"tour-pan-yellow-arrow",
        "langya-civilian":"tour-return-arrow","langya-ridge":"tour-scene-arrow",
        "zizhong-cross":"tour-pan-huai-arrow","zizhong-water":"tour-pan-huai-arrow",
        "jingyu-move":"tour-return-arrow","jingyu-split":"tour-pan-huai-arrow",
        "nanqiao-road":"tour-return-arrow","nanqiao-rail":"tour-pan-huai-arrow","nanqiao-home":"tour-civilian-arrow",
        "taier-guard":"tour-return-arrow","taier-look":"tour-pan-huai-arrow","taier-attack":"tour-scene-arrow",
        "lu-cargo":"tour-pan-huai-arrow","lu-people":"tour-return-arrow","lu-back":"tour-civilian-arrow",
        "chen-air":"tour-return-arrow","chen-raid":"tour-scene-arrow","chen-look":"tour-pan-huai-arrow",
        "eight-return":"tour-return-arrow","eight-look":"tour-pan-huai-arrow",
        "teng-guard":"tour-return-arrow","teng-look":"tour-pan-huai-arrow","teng-wire":"tour-pan-huai-arrow",
        "teng-memory":"tour-civilian-arrow","capital-yan":"tour-scene-arrow"}[action.tone] || "tour-scene-arrow") + ")");
    let maskLine;
    const revealDuration = 820;
    const elapsed = Math.max(0, clock() ?? 0);
    if ((action.type === "route" || action.type === "bearing") && !action.steady && !motion.matches && elapsed < revealDuration) {
      const id = "tour-route-reveal-" + ++pathId;
      const mask = svg(svgDefs, "mask", { id, maskUnits: "userSpaceOnUse", x: "-100%", y: "-100%", width: "300%", height: "300%" });
      maskLine = svg(mask, "path", {
        pathLength: 1, fill: "none", stroke: "white", "stroke-width": action.compact ? 14 : 20,
        "stroke-dasharray": "1 1",
      });
      line.setAttribute("mask", "url(#" + id + ")");
      const reveal = animate(maskLine, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }],
        { duration: revealDuration, easing: "ease-out", fill: "backwards" }, signal);
      if (reveal && elapsed) reveal.currentTime = elapsed;
    } else if (action.type === "break" && !remaining) {
      line.style.opacity = action.fragment ? ".43" : "0";
      animate(line, [
        { opacity: .95, strokeDasharray: "3000 0" },
        { opacity: .85, strokeDasharray: "8 9", offset: .55 },
        { opacity: action.fragment ? .43 : 0, strokeDasharray: "2 14" },
      ], { duration: 1050, delay:action.delay || 0, easing:"ease-out", fill:"backwards" }, signal);
    }
    // A long, sparsely labelled road can have several place cues within one audio line.
    // Reproject their distance fractions with the path so zooming cannot detach the vehicle.
    const waypoints = action.arrivals?.map(stop=>({...stop, fraction:0}));
    if (action.traveler && !motion.matches && !remaining) travelers(group, line, action, signal, clock, waypoints);
    return project => {
      const coords = points.map(project);
      if (waypoints?.length) {
        const distances=[0];
        for(let i=1;i<coords.length;i++){
          const [x,y]=coords[i], [px,py]=coords[i-1];
          distances.push(distances[i-1]+Math.hypot(x-px,y-py));
        }
        for (const stop of waypoints) stop.fraction=distances[stop.index]/(distances.at(-1)||1);
      } else if (action.channelClearance && coords.length>2) {
        // A port is a city anchor, often slightly off the river. The last sub-pixel
        // bend onto the anchor should not turn the arrow back down the channel.
        const [tx,ty]=coords.at(-1);
        let i=coords.length-2;
        while(i>0 && Math.hypot(coords[i][0]-tx,coords[i][1]-ty)<action.channelClearance)i--;
        coords.splice(i+1,coords.length-2-i);
      }
      const [[x, y], [endX, endY]] = coords;
      const d = action.arc
        ? "M" + x + "," + y + " Q" + (x + endX) / 2 + "," + (Math.min(y, endY) - (action.lift || Math.min(54, Math.abs(x - endX) / 5))) + " " + endX + "," + endY
        : coords.map(([px, py], i) => (i ? "L" : "M") + px + "," + py).join(" ");
      line.setAttribute("d", d);
      maskLine?.setAttribute("d", d);
    };
  }

  function routeDirection(parent, path, action, signal) {
    const mark = svg(parent,"g",{class:"tour-route-direction","data-direction":action.direction,"data-tone":action.tone});
    const tether = svg(mark,"line",{class:"tour-direction-tether"});
    const chip = svg(mark,"g");
    const paper = svg(chip,"rect",{class:"tour-direction-paper",height:23,rx:3});
    const icon = svg(chip,"path",{class:"tour-direction-icon",d:action.type==="bearing" && action.direction.includes("↔") ? "M-6 0H6M-2 -4L-6 0L-2 4M2 -4L6 0L2 4" : "M-5 0H6M2 -4L6 0L2 4"});
    const text = svg(chip,"text",{class:"tour-direction-text",x:27,y:16});
    text.textContent = action.direction;
    animate(chip,[{opacity:0},{opacity:1}],{duration:350,fill:"backwards"},signal);
    return (project,available,height,occupied,_topInset,_bottomInset,canvasWidth=available) => {
      if (parent.dataset.retired==="true") return;
      const points = path.map(project);
      const [startX,startY] = points[0];
      const [lastX,lastY] = points.at(-1);
      const legAngle = Math.atan2(lastY-startY,lastX-startX)*180/Math.PI;
      const possible = action.riverTrack && points.length>3
        ? [.5,.35,.65,.2,.8].map(t=>{
          const i=Math.round(t*(points.length-1)), [x,y]=points[i], [a,b]=points[i-1];
          return {x,y,angle:Math.atan2(y-b,x-a)*180/Math.PI};
        }) : points.slice(1).flatMap(([x,y],i)=>{
        const [fromX,fromY] = points[i];
        const dx=x-fromX,dy=y-fromY;
        return (action.priorityLabel ? [.5,.28,.72,.93,.07] : [.5,.28,.72]).map(t=>({x:fromX+t*dx,y:fromY+t*dy,angle:Math.atan2(dy,dx)*180/Math.PI}));
      });
      const width = Math.ceil(labelWidth(text))+34;
      let placement;
      let anchor;
      const anchorLimit = action.water ? canvasWidth : available;
      for (const point of possible) {
        const {x,y} = point;
        if (x < 10 || x >= anchorLimit-9 || y < 22 || y >= height-45) continue;
        const candidates = [[x-width/2,y-42],[x-width/2,y+12],[x+13,y-31],[x-width-13,y+7],
          [x-width/2,y-62],[x-width-15,y-12],[x+15,y-12]];
        if (action.priorityLabel) {
          candidates.push([x-width-18,y+34],[x+18,y+34],[x-width/2,y+55]);
        }
        const slots = candidates.map(([left,top])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(8,Math.min(height-30,top))]);
        placement = slots.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
          l < or && l+width > ol && t < ob && t+23 > ot));
        if (placement) {
          anchor = point;
          break;
        }
      }
      mark.style.display = placement ? "" : "none";
      if (!placement) return;
      const {x,y,angle} = anchor;
      const [left,top] = placement;
      chip.setAttribute("transform",`translate(${left} ${top})`);
      paper.setAttribute("width",width);
      icon.setAttribute("transform",`translate(14 11.5) rotate(${action.directionOverall || action.tone==="custody" ? legAngle : angle})`);
      tether.setAttribute("x1",x);
      tether.setAttribute("y1",y);
      tether.setAttribute("x2",Math.max(left+7,Math.min(left+width-7,x)));
      tether.setAttribute("y2",Math.max(top,Math.min(top+23,y)));
      occupied.push([left-3,top-3,left+width+3,top+26]);
    };
  }

  const symbols = {
    butterflies: "M-6 -1q-6-8-6-2q0 4 6 3q-4 5-1 6q2 0 2-5q3 4 4 0q0-2-4-2q4-4 2-6q-3-1-3 6zm11-6q-5-4-5 0q1 2 5 1q-2 4 1 4q2 0 1-4q4 2 5-1q0-4-5-1q-2-1-2 1z",
    "paired-birds": "M-12-1q4-5 9 1q3-5 7-6q-4 4-4 8q-4 1-7 5l1-4q-4-1-6-4zm11 3q4-3 7 1q2-3 6-3q-3 3-2 5q-4 1-6 3l1-3q-3-1-6-3z",
    oar: "M-8 8L3 -3M0 -6L7 -10L10 -7L6 0ZM-10 0q3 2 6 0m-8 4q3 2 6 0",
    wheelbarrow: "M-11-4H2L6 1H-8ZM6 1l6-4M-6 5a2.8 2.8 0 1 0 5.6 0a2.8 2.8 0 1 0-5.6 0",
    cart: "M-11 4H9L7-3H-8L-11 4ZM-7 5a2 2 0 1 0 .01 0m10 0a2 2 0 1 0 .01 0M7-3l5-3M-5-4l2-4h5l2 4",
    tablet: "M-5,-10h10l2,2v16l-2,2h-10l-2,-2v-16zM-3,-5h5m-5,5h6m-6,5h4",
    ding: "M-9,-4H9L7,3Q0,7 -7,3ZM-6,-4V-9H-3V-4 M3,-4V-9H6V-4 M-5,4L-6,9 M0,5V10 M5,4L6,9",
    shoe: "M-10,2Q-9,-2-8,-7H-4L-1,-2L7,-1Q11,0 10,5H-10ZM-10,2H9",
    garment: "M-4,-9l-7,4l3,7l4,-2v9h8v-9l4,2l3,-7l-7,-4zM-4,-9q4,6 8,0",
    coin: "M0,-8a8,8 0 1,0 .01,0M-2,-2h4v4h-4z",
    "jade-offering": "M3,-8a6,6 0 1,0 .01,0M3,-4a2,2 0 1,0 .01,0 M-11,6h8l2-5h-8zm2-5 2-4h5",
    star: "M0,-9L2,-2L9,0L2,2L0,9L-2,2L-9,0L-2,-2Z",
    person: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0 M-1,0L-5,5 M-1,0L4,5 M0,-4L5,-1",
    fort: "M-9,6V-3H-6V-7H-2V-3H2V-7H6V-3H9V6ZM-2,6V3A2,2 0 0 1 2,3V6",
    bridge: "M-10 6h20M-10 0h6m8 0h6M-7 0v6m14-6v6M-2-4l-2 4 3 2-2 4M3-4 1 0l3 2-2 4",
    helmet: "M-8,1C-8,-6 -4,-9 0,-9S8,-6 8,1H-8ZM-7,1V7L-3,9V2M7,1V7L3,9V2M0,-9V-11",
    mask: "M-9,-7Q0,-10 9,-7L8,3Q4,9 0,10Q-4,9 -8,3ZM-6,-3H-2M2,-3H6M0,-3L-1,2H1M-3,5Q0,3 3,5",
    pass: "M-10,5L-5,-5L-1,2L4,-8L10,5 M-1,2V8",
    staff: "M-1,8L3,-8 M3,-8C-6,-9 -7,-4 -4,-2 M3,-6C-4,-7 -5,-3 -2,-1",
    letter: "M-8,-5H8V5H-8ZM-8,-5L0,1L8,-5",
    medical: "M-8,-6H8V6H-8ZM0,-3V3M-3,0H3",
    wave: "M-11,1H-5L-2,-6L2,6L5,1H11",
    survey: "M-8,5H8M-7,2L-4,-3L0,0L4,-6L8,2M-1,8H1",
    stele: "M-8,8H8M-6,6V-5Q0,-11 6,-5V6ZM-2,-3H2M-2,0H2M-2,3H2",
    book: "M0,-4Q-5,-8 -10,-5V5Q-5,3 0,7Q5,3 10,5V-5Q5,-8 0,-4V7",
    brush: "M3,-3L8,-9L10,-7L4,-1 M4,-1Q4,4 -7,8Q-8,2 -3,-1L3,-3",
    patch: "M-8,-8H5L8,-5V7H-8ZM5,-8V-4H8 M-5,-3H1 M-5,0H3 M-5,3H1 M3,3L7,6",
    pen: "M-10 8H9M-7 4L4-8Q7-10 9-7L-3 4L-8 6Z M2-5L5-2",
    clearing: "M-8 8V-6M-12 0L-8-5L-4 0M-12 4L-8 0L-4 4 M0 8L5 2H10 M3 0L1 4L-1 0Z",
    rain: "M-10 0H8Q11 0 11-3Q10-6 6-6Q2-11-2-6Q-8-8-9-3Q-13-3-10 0Z M-7 4L-10 9M0 4L-3 9M7 4L4 9",
    custody: "M-8 8V-4Q0-11 8-4V8ZM-4-5V8M0-7V8M4-5V8M-8 2H8",
    shield: "M-7 -8H7V1Q7 6 0 9Q-7 6 -7 1ZM0 -5V5M-3 -1H3",
    grain: "M-4,-6H4L2,-2Q7,0 7,5Q0,9 -7,5Q-7,0 -2,-2ZM-3,-1H3",
    cotton: "M0 10V2M0 6L-5 3M0 6L5 3M0-6C-5-10-10-4-7 1Q-4 6 0 3Q4 6 7 1C10-4 5-10 0-6Z",
    ox: "M-11,0Q-8,-4 -2,-3H4L6,-6L10,-5L11,-2L9,1H6L5,5M-8,2L-7,6M-4,1L-3,5M-11,0L-12,-4M7,-6Q5,-8 6,-9M9,-5Q12,-7 12,-8",
    stalk: "M0,8V-9M0,3Q-7,2 -8,-3Q-2,-3 0,1M0,-2Q7,-2 8,-8Q2,-8 0,-4M0,7Q5,6 8,2",
    loom: "M-9,7V-7H9V7 M-9,3H9 M-5,-6V3 M0,-6V3 M5,-6V3 M-7,7H7",
    house: "M-10,-2L0,-9L10,-2 M-7,-3V7H7V-3 M-2,7V2H2V7",
    water: "M-10,-3Q-7,-6 -4,-3T2,-3T8,-3 M-10,3Q-7,0 -4,3T2,3T8,3",
    bowl: "M-9,0H9Q6,9 0,8Q-6,9 -9,0 M-3,-3Q-5,-5 -3,-8 M3,-3Q1,-5 3,-8",
    chest: "M-9,-6H9V6H-9ZM-9,-2H9 M-4,-6V6 M4,-6V6 M-2,-2H2V2H-2Z",
    boat: "M-12,2Q-5,5 11,0L6,7H-7Z M0,1V-9 M0,-8L7,-1H0",
    skiff: "M-12 0Q0 4 12 0L7 5H-7ZM-4 0L2 -5L9 2M2 -5L4 -7 M-9 8h17",
    transport: "M-13 -1H12L7 6H-8ZM-8 -1V-5H4V-1M-5 -5V-9H0V-5M5 -1V-8M4 -7H9",
    wreck: "M-12 2L-5 0L-1 3L5 -3L11 -4M-10 1L-6 6L0 6M4 -2L8 2L11 -4 M-9 9h16",
    cave: "M-11 7L-9 -3L-1 -9L7 -5L11 7ZM-4 7V1Q0 -5 4 1V7",
    radio: "M0 -1V8M-6 8H6M0 -4a1.4 1.4 0 1 0 .01 0M-4 -7Q-8 -3 -4 1M4 -7Q8 -3 4 1M-7 -10Q-13 -3 -7 4M7 -10Q13 -3 7 4",
    jug: "M-4,-7H4 M-3,-6V-3Q-8,2 -6,7H6Q8,2 3,-3V-6 M5,-1Q11,-1 8,5",
    car: "M-11,4V0L-7,-2L-4,-6H4L8,-2L11,0V4ZM-6,5a2,2 0 1,0 .01,0M6,5a2,2 0 1,0 .01,0M-7,-2H8",
    plane: "M0,-11L2,-8V-2L11,3V5L2,2V7L5,9V11L0,9L-5,11V9L-2,7V2L-11,5V3L-2,-2V-8Z",
    truck: "M-11 3V-5H3V3M3 3V-2H8L11 1V4H-11M-7 5a2 2 0 1 0 .01 0m14 0a2 2 0 1 0 .01 0",
    rail: "M-11,4H11 M-8,3V-3H-2V-8H5V3H9 M-5,4a2,2 0 1,0 .01,0 M5,4a2,2 0 1,0 .01,0",
    hammer: "M-10 7L1 -4 M-7 9L4 -2 M-4 -6L0 -10L10 0L6 4Z",
    flute: "M-9 6L6 -9L9 -6L-6 9ZM-4 2l.4 .4m4-5 .4 .4m4-5 .4 .4",
    music: "M-10,4Q0,8 10,4L8,-2H-8Z M-5,0H5 M-6,2H6 M-7,4H7",
    soldier: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0L-5,6 M-1,0L4,5 M0,-4L6,-2 M6,-10V6",
    official: "M-6 -6H6M-3 -6V-9H3V-6M-2 -5V-3Q0 -1 2 -3V-5M-3 0-7 6H7L3 0ZM0 0V6",
    camel: "M-14 1l3-6 3 1q3-5 7-2q3-3 7 2h4l2-5 4-1 2 3-4 2-2 6-4 1 1 6M-8 1l-2 7m6-7 1 7m7-7 1 7m-13-9q8 2 16 0",
    willow: "M-2 9Q2 3 0-3M0-1Q-9-8-12 2v4M0-1Q7-11 11-3l1 9M0-3Q-4-13-10-7l-2 4M0-3Q7-13 12-7l2 4M-2 2q-5-4-6 5m11-6q4-3 5 5",
    resident: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0L-5,6 M-1,0L4,5 M-1,-4L-5,-2 M-8,-5H-4V1H-8Z",
    swaddle: "M-8 3Q-6-5 1-5Q6-7 9-3Q11 1 5 5Q-1 9-8 3ZM3-3a1.3 1.3 0 1 0 .01 0M-5 2l5 2m-3-6l7 4",
    "carry-child": "M-3-9a2.1 2.1 0 1 0 .01 0 M-3-5l-1 6-4 6m4-6 4 6M-3-4Q0 1 6-1M1-2q2-5 6-4t0 4Q5 0 1-2Z",
    "carry-elder": "M4-8a2 2 0 1 0 .01 0M3-5L1 1l-5 6m5-6 5 6M3-4l4 4m-4-4-5 2M-6-8a1.7 1.7 0 1 0 .01 0M-10-5h9l-2 7h-5zm1 3h7",
    "guardian-child": "M-5-9a2 2 0 1 0 .01 0M-5-5l-1 6-4 6m4-6 4 6M-5-4l5 4 3-1M5-4a1.6 1.6 0 1 0 .01 0M5-1v4l-3 4m3-4 3 4",
    horse: "M-12 3l3-5 10 1 4-6 4-1 3 5-5 1-4 5H-8l-2 5m13-5 3 5M-7-2v-4h6v5m-8-1-4 2",
    rider: "M-11,4L-9,-2L1,-1L5,-7L9,-5L7,1L4,3L6,8 M-6,3L-7,8 M-3,-4L-2,-8L1,-9 M-2,-8L3,-4",
    direction: "M-5,-4L1,0L-5,4 M0,-4L6,0L0,4",
  };

  function travelers(group, route, action, signal, clock, waypoints) {
    const kind = action.traveler;
    const shapes = {refugees:["cart","resident","person"],party:["resident","person"],family:["person","resident","resident"],column:["soldier","resident"],garrison:["soldier","soldier","soldier"],escort:["soldier","person","soldier"],cargo:["chest"],supply:["letter","grain","resident"]}[kind] || [kind];
    const count = action.travelerCount ?? (kind === "boat" ? 3 : shapes.length);
    const figures = Array.from({ length: count }, (_, index) => {
      const symbol = shapes[index % shapes.length];
      const item = svg(group, "g", {class:"tour-route-traveler","data-travel":kind,"data-symbol":symbol,"data-tone":action.tone});
      if (kind==="truck" && action.tone==="nanqiao-road") window.tourNanqiaoStage.truck(item,svg);
      else svg(item, "path", {d:symbols[symbol],"stroke-linecap":"round","stroke-linejoin":"round"});
      return item;
    });
    const start = performance.now();
    let handle, path, length;
    function follow(now) {
      if (signal.aborted) return;
      const elapsed = Math.max(0, clock() ?? now - start);
      let progress = Math.min(1, elapsed / (action.travelMs || (kind === "letter" ? 2050 : 3200)));
      if (waypoints?.length) {
        let previous = {at:0,fraction:0};
        progress=1;
        for (const stop of waypoints) {
          if (elapsed<stop.at) {
            const t=(elapsed-previous.at)/(stop.at-previous.at);
            progress=previous.fraction+(stop.fraction-previous.fraction)*t;
            break;
          }
          previous=stop;
        }
      }
      const geometry = route.getAttribute("d");
      if (geometry) {
        if (geometry !== path) {
          path = geometry;
          length = route.getTotalLength();
        }
        figures.forEach((item, i) => {
          const gap = kind === "garrison" ? .13 : .08;
          const run = Math.max(0, Math.min(1, (progress - i * gap) / (1 - i * gap)));
          const { x, y } = route.getPointAtLength(run * length);
          const bob = kind === "direction" || kind === "plane" ? 0 : Math.sin(elapsed / (kind === "boat" ? 190 : 95) - i) * (kind === "boat" ? 1 : 1.8);
          let direction = "";
          if (kind === "plane") {
            const at = run * length;
            const ahead = route.getPointAtLength(Math.min(length,at+2));
            const behind = route.getPointAtLength(Math.max(0,at-2));
            const degrees = Math.atan2(ahead.y-behind.y,ahead.x-behind.x)*180/Math.PI+90;
            direction = " rotate(" + degrees + ")";
          }
          item.setAttribute("transform", "translate(" + x + " " + (y + bob - 3) + ")" + direction);
          item.style.opacity = Math.min(1, run * 15, (1 - progress) * 12);
        });
      }
      if (progress < 1) handle = requestAnimationFrame(follow);
      else figures.forEach(item => item.remove());
    }
    handle = requestAnimationFrame(follow);
    signal.addEventListener("abort", () => cancelAnimationFrame(handle), { once: true });
  }

  function insetFrame(parent, title, type, expanded = false) {
    const panel = svg(parent,"svg",{
      class:"tour-illustration","data-illustration":type,viewBox:"0 0 360 158",x:12,y:expanded ? 57 : 49,
      width:360,height:158,
    });
    svg(panel,"rect",{class:"tour-illustration-paper",x:1,y:1,width:358,height:156,rx:6});
    svg(panel,"text",{class:"tour-illustration-title",x:12,y:23}).textContent=title;
    const position = (_,width) => {
      const size=expanded ? Math.min(598,width-26) : Math.min(432,width-(width<=550?124:26));
      panel.setAttribute("width",size);
      panel.setAttribute("height",size*158/360);
    };
    return {panel,position};
  }

  function overseasJourney(parent, atlas, places, action, signal, clock, characterArt) {
    const inset=insetFrame(parent,action.title,"overseas",action.expanded);
    const {panel}=inset;
    panel.dataset.journey=action.from+"/"+action.to;
    const [west,south,east,north]=atlas.bounds;
    const projection=([longitude,lat])=>{
      const lon=atlas.wrapLongitude && longitude<west ? longitude+360 : longitude;
      return [10+(lon-west)*340/(east-west),140-(lat-south)*98/(north-south)];
    };
    svg(panel,"rect",{class:"tour-illustration-sea",x:10,y:42,width:340,height:98,rx:3});
    svg(panel,"path",{class:"tour-illustration-land",d:atlas.land,"fill-rule":"evenodd"});
    const endpoints=[places[action.from],places[action.to]];
    if (action.connect !== false) {
      const track = action.points?.map(point=>Array.isArray(point) ? point : places[point].coords) ?? endpoints.map(site=>site.coords);
      line(panel,track,{
        type:"route",tone:action.tone||"dispatch",arc:!action.points,lift:27,compact:true,
        approximate:true,arrow:true,traveler:action.traveler,travelerCount:action.travelerCount,travelMs:action.travelMs,
      },signal,false,clock)(projection);
    }
    const labels = action.labels?.map(label=>({...label, site:places[label.place]})) ?? endpoints.map(site=>({site}));
    for (const {site,name,dx=0,dy=16,anchor,place} of labels) {
      const [x,y]=projection(site.coords);
      svg(panel,"circle",{class:"tour-illustration-pin",cx:x,cy:y,r:3.7});
      svg(panel,"text",{class:"tour-illustration-label","data-stop":place,x:x+dx,y:y+dy,"text-anchor":anchor??(x>280?"end":"start")}).textContent=
        name ?? (action.connect === false ? site.mapName || site.name : site.name);
    }
    if (action.person && characterArt?.roles.includes(action.person.role)) {
      const {name,place,role} = action.person;
      const [x,y] = projection(places[place].coords);
      const badge = svg(panel,"g",{"data-inset-person":name});
      svg(badge,"title").textContent = name + " · " + characterArt.caption;
      portraitCell(badge,characterArt,role,x-14,y-38,28).setAttribute("href",characterArt.src);
    }
    svg(panel,"text",{class:"tour-illustration-caption",x:12,y:151}).textContent=action.caption || "往返方向示意 · 底图 Natural Earth";
    return inset;
  }

  function movableTypeDemo(parent, step, signal) {
    const captions = {
      woodblock:["雕版 · 一页一块","要改一页，另刻一块"],
      carve:["制字 · 在胶泥上刻反字","每块胶泥只刻一字"],
      fire:["烧字 · 用火烧硬","一枚一枚，烧成可用的字模"],
      copies:["备字 · 常用字做许多枚","《梦溪笔谈》记“之”“也”每字二十余枚"],
      store:["收字 · 按韵放入木格","照读音分组，方便查找"],
      new:["缺字 · 临时刻烧","木格里没有的字，可临时备一枚"],
      base:["底板 · 调黏料","松脂、蜡、纸灰铺在铁板上"],
      frame:["套框 · 铁框围住版面","铁框限定这一版的宽度和边缘"],
      compose:["排字 · 按文稿拣字","每个反字独立入框"],
      heat:["用火 · 烘软黏料","排版时烘软可校平；拆版时再次烘软"],
      level:["校平 · 压齐字面","用平板按压，让字面齐平"],
      set:["固版 · 冷却固定","每枚字的字面保持在同一高度"],
      ink:["刷墨 · 只刷字面","墨色落在凸起的字上"],
      cover:["覆纸 · 从纸背刷印","版上的反字依次沾到纸上"],
      print:["揭纸 · 反字印成正字","左边看字模，右边看纸上的正字"],
      alternate:["双板 · 左边刷印，右边排字","一块铁板印这一页，另一块排下一页"],
      switch:["换板 · 接着印下一页","两块铁板轮流排字和刷印"],
      release:["拆版 · 字模从铁板上落下","再次烘软黏料，拂下字模"],
      rearrange:["再用 · 同一枚字换到另一页","字可以另排，字模还能接着用"],
      whyClay:["材质 · 烧泥与木字","沈括记木纹不匀，沾水不平，易粘黏料"],
    };
    const [title,caption] = captions[step];
    const inset = insetFrame(parent,title,"movable-type");
    const {panel} = inset;
    panel.dataset.typeStep = step;
    panel.setAttribute("role","img");
    panel.setAttribute("aria-label",title+"。"+caption+"。工序示意");
    const text = (group,value,x,y,cls="label",attrs={}) =>
      svg(group,"text",{class:"tour-type-"+cls,x,y,"text-anchor":"middle",...attrs}).textContent=value;
    const rect = (group,x,y,width,height,cls) =>
      svg(group,"rect",{class:"tour-type-"+cls,x,y,width,height,rx:2});
    const move = (node,x,y,delay=0,duration=600) => animate(node,
      [{translate:x+"px "+y+"px",opacity:.48},{translate:"0px 0px",opacity:1}],
      {duration,delay,easing:"ease-out",fill:"backwards"},signal);
    const tile = (group,glyph,x,y,{dark=false,sized=29}={}) => {
      const block=svg(group,"g",{transform:"translate("+x+" "+y+")","data-letter":glyph});
      rect(block,0,3,sized,sized,"tile-edge");
      rect(block,0,0,sized,sized,dark?"tile-fired":"tile");
      text(block,glyph,-sized/2,sized*.73,"glyph",{transform:"scale(-1 1)"});
      return block;
    };
    const flames = (group,x,y) => {
      const heat=svg(group,"g",{class:"tour-type-heat"});
      for (const offset of [-22,0,22]) {
        svg(heat,"path",{d:"M"+(x+offset)+" "+y+"q-7-6 0-13q7-6 1-11"});
      }
      animate(heat,[{opacity:.35},{opacity:1}],{duration:540,fill:"backwards"},signal);
    };
    const board = (group,x,y,{letters=true,framed=true,inked=false,drop=false,small=false}={}) => {
      const width=small?108:140, height=small?44:53;
      rect(group,x-2,y+6,width+4,height,"iron-edge");
      rect(group,x-2,y,width+4,height,"iron");
      rect(group,x+3,y+4,width-6,height-8,"binder");
      if(framed) rect(group,x,y,width,height,"frame");
      if(letters) {
        const side=small?24:29;
        ["水","山"].forEach((glyph,index)=>{
          const active=tile(group,glyph,x+width/2-side-3+index*(side+6),y+(height-side)/2,{sized:side,dark:inked});
          if(drop)move(active,(index?1:-1)*24,-20,index*105);
        });
      }
    };
    const print = (group,x,y,folded=false) => {
      const paper=svg(group,"g");
      rect(paper,x,y,110,48,"sheet");
      if(!folded) {
        text(paper,"山",x+38,y+32,"printed");
        text(paper,"水",x+73,y+32,"printed");
      }
      return paper;
    };
    const cabinet = (group,x,y) => {
      rect(group,x,y,134,64,"wood");
      rect(group,x+5,y+5,60,54,"drawer");
      rect(group,x+69,y+5,60,54,"drawer");
      tile(group,"之",x+12,y+22,{sized:22,dark:true});
      tile(group,"之",x+37,y+22,{sized:22,dark:true});
      tile(group,"也",x+83,y+22,{sized:22,dark:true});
      text(group,"分韵木格",x+67,y+77);
    };
    const arrow = (group,x,y) => svg(group,"path",{class:"tour-type-arrow",d:"M"+x+" "+y+"h22m-7-5l7 5-7 5"});
    const art=svg(panel,"g",{"aria-hidden":"true"});

    if (step==="woodblock") {
      rect(art,30,52,134,60,"wood");
      for (const y of [65,78,91]) svg(art,"path",{class:"tour-type-grain",d:"M41 "+y+"q38 -3 57 0t52 -1"});
      text(art,"整页雕版",97,130);
      arrow(art,170,81);
      move(tile(art,"水",224,61,{sized:40}),-20,0);
      move(tile(art,"山",277,61,{sized:40}),-22,0,110);
      text(art,"拆成单字",270,130);
    } else if (["carve","fire","new","copies"].includes(step)) {
      const glyphs=step==="copies"?["之","之","之","也","也","也"]:step==="new"?["龘"]:["水","山"];
      const pitch=step==="copies"?44:55;
      glyphs.forEach((glyph,index)=>{
        const x=180-(glyphs.length-1)*pitch/2+index*pitch;
        const from=step==="fire"?11:-10;
        move(tile(art,glyph,x-19,step==="fire"?49:57,{sized:38,dark:step==="fire"}),from,-6,65*index);
      });
      if(step==="fire" || step==="new") flames(art,180,120);
      text(art,step==="copies"?"图中枚数只作示意":step==="fire"?"胶泥坯烧硬":"字面为反字",180,133);
    } else if (step==="store" || step==="rearrange") {
      cabinet(art,26,46);
      arrow(art,175,75);
      move(tile(art,step==="store"?"之":"水",231,63,{sized:37,dark:true}),step==="store"?48:-40,0);
      text(art,step==="store"?"同韵归格":"换到下一版",265,122);
    } else if (step==="whyClay") {
      rect(art,61,55,72,45,"wood");
      svg(art,"path",{class:"tour-type-grain",d:"M68 65q18 7 57 -1m-57 9q27 12 57 1m-57 9q25 8 57 0"});
      text(art,"木字 · 易沾水、粘料",97,123);
      tile(art,"水",240,55,{sized:44,dark:true});
      text(art,"泥字 · 可加热拆下",264,123);
    } else if (step==="alternate" || step==="switch") {
      board(art,40,57,{small:true,inked:step==="alternate",drop:step==="switch"});
      board(art,212,57,{small:true,inked:step==="switch",drop:step==="alternate"});
      arrow(art,170,77);
      text(art,step==="alternate"?"甲板 · 这页刷印":"甲板 · 排下一页",94,124);
      text(art,step==="alternate"?"乙板 · 另排一页":"乙板 · 换上刷印",266,124);
    } else if (step==="print") {
      board(art,25,54,{small:true,inked:true});
      text(art,"反字 · 铁版",79,124);
      arrow(art,162,77);
      move(print(art,215,51),-28,8,0,700);
      text(art,"正字 · 印张",270,124);
    } else if (step==="release") {
      board(art,34,55,{letters:false,small:true});
      flames(art,89,126);
      arrow(art,166,79);
      move(tile(art,"水",219,66,{dark:true}),-57,-9,50,715);
      move(tile(art,"山",270,75,{dark:true}),-76,-23,145,715);
    } else {
      const x=110, y=step==="heat"?48:60;
      board(art,x,y,{letters:!["base","frame"].includes(step),framed:step!=="base",drop:step==="compose",inked:step==="ink" || step==="cover"});
      if(step==="heat") flames(art,180,127);
      if(step==="level") move(rect(art,119,y-1,122,9,"level"),0,-20);
      if(step==="ink") {
        const brush=svg(art,"path",{class:"tour-type-brush",d:"M174 68l35-28m-30 25l-11 7-6 10 14-3 8-12"});
        move(brush,-34,0);
      }
      if(step==="cover") move(print(art,125,60,true),0,-17);
      if(step==="base" || step==="frame") text(art,step==="base"?"铁板　＋　黏料":"铁框放在铁板上",180,134);
    }
    text(panel,caption,12,147,"caption",{"text-anchor":"start"});
    return {...inset,position:(_,width,height) => {
      const size=Math.min(width<550?338:375,width-30);
      panel.setAttribute("width",size);
      panel.setAttribute("height",size*158/360);
      panel.setAttribute("y",height<340?48:64);
    }};
  }


  function wangFuText(parent, {mode,lines,note}, signal) {
    const headings = {
      poem:"词句 · 《江城子》上片",
      window:"词中梦境 · 小轩窗",
      silence:"词中梦境 · 相顾无言",
      moon:"词末想象 · 明月与短松",
    };
    const inset = insetFrame(parent,headings[mode],"wang-fu");
    const {panel}=inset;
    panel.dataset.wangFuMode=mode;
    panel.setAttribute("role","img");
    panel.setAttribute("aria-label",[headings[mode],...lines,note].join("。"));
    const glyphs=svg(panel,"g",{"aria-hidden":"true",class:"tour-wang-fu-verses"});
    lines.forEach((line,i)=>{
      svg(glyphs,"text",{x:16,y:65+i*28,class:"tour-wang-fu-line"}).textContent=line;
    });
    svg(panel,"text",{x:16,y:136,class:"tour-wang-fu-note"}).textContent=note;
    const art=svg(panel,"g",{class:"tour-wang-fu-art","aria-hidden":"true"});
    if(mode==="window" || mode==="silence"){
      svg(art,"rect",{x:251,y:36,width:90,height:95,rx:12,class:"tour-wang-fu-window-light"});
      svg(art,"path",{d:"M255 128V39H337V128M255 70h82m-61-31v31m20-31v31m20-31v31",class:"tour-wang-fu-lattice"});
      svg(art,"path",{d:"M305 101q-6-6-6-13a9 9 0 1 1 12 7l4 6q12 8 13 22h-39q2-15 16-22m-6-19a4 4 0 1 1 1-6",class:"tour-wang-fu-person"});
      if(mode==="silence"){
        svg(art,"path",{d:"M272 99q-8-4-8-11a9 9 0 1 1 14 6l-2 6q9 5 11 23h-31q1-17 16-24m-8-12q2-9 9-9",class:"tour-wang-fu-person"});
      }
    }else{
      svg(art,"circle",{cx:303,cy:55,r:mode==="moon"?16:11,class:"tour-wang-fu-moon"});
      svg(art,"path",{d:"M232 120q30-53 60-26 21-26 51 17v17H232z",class:"tour-wang-fu-hills"});
      if(mode==="moon"){
        svg(art,"path",{d:"M258 122v-29m-13 9 13-13 14 13m-9 8-5-8-10 9m63 11v-39m-18 15 18-20 18 20m-32 9 14-14 14 14",class:"tour-wang-fu-pines"});
      }
    }
    animate(art,[{opacity:0,translate:"0 3px"},{opacity:1,translate:"0 0"}],{duration:760,easing:"ease-out",fill:"backwards"},signal);
    animate(glyphs,[{opacity:0},{opacity:1}],{duration:560,easing:"ease-out",fill:"backwards"},signal);
    return {...inset,position:(_,width,height) => {
      const size=Math.min(width<550?336:380,width-26);
      panel.setAttribute("width",size);
      panel.setAttribute("height",size*158/360);
      panel.setAttribute("y",height<340?49:65);
    }};
  }


  function huangzhouWork(parent, {mode,lines,note}, signal) {
    const headings = {
      snow:"雪堂 · 城东的新住处", rain:"《寒食诗》· 雨里的小屋",
      hearth:"《寒食诗》· 破灶上的饭", river:"《前赤壁赋》· 七月泛舟",
      rocks:"《后赤壁赋》· 十月水落", works:"从黄州留下的文字",
    };
    const drawings = {
      snow:["M6 37 48 12 86 37M15 39v39h61V39M33 78V51h27v27","M22 62l5-5 6 5m30 0 5-6 5 6M16 33l11-6m31 1 10 6"],
      rain:["M7 48l32-22 34 22M15 47v21h49V47M25 69h13V52h18v17","M5 10 0 20m22-14-7 14m35-14-7 14m32-12-7 14m17 15-7 14M3 78q9-6 18 0t18 0t18 0t18 0"],
      hearth:["M15 52h51v25H15zM29 77V66q12-13 25 0v11M23 34h35l-7 16H30z","M32 29q-8-9 1-16m10 15q6-9-1-16m10 15q9-7 5-13M22 83l9-8m20 8-4-9m10 7 7-9"],
      river:["M3 52q25-22 46-6 12-15 31-7M17 59q25 5 51 0l-13 11H29zM34 57l7-15h11l8 16","M4 81q9-4 18 0t18 0t18 0t18 0"],
      rocks:["M2 49l8-18 13 8L41 5l18 23 7 24 17 7M2 74l13-11 12 3 17-11 15 5 12 9 15-1","M72 8a10 10 0 1 0 10 15A13 13 0 0 1 72 8zM3 83h78"],
      works:["M42 32q-16-14-32-6v44q15-7 32 7 17-14 32-7V26q-16-8-32 6zM42 32v45","M17 37l16 5m-16 5 16 5m-16 5 16 5m18-20 15-5m-15 15 15-5m-15 15 15-5"],
    };
    const inset = insetFrame(parent,headings[mode],"huangzhou");
    const {panel}=inset;
    panel.dataset.work=mode;
    panel.setAttribute("role","img");
    panel.setAttribute("aria-label",[headings[mode],...lines,note].join("。"));
    const text=svg(panel,"g",{"aria-hidden":"true"});
    lines.forEach((line,index)=>{
      svg(text,"text",{x:16,y:63+index*33,class:"tour-huangzhou-work-line"}).textContent=line;
    });
    svg(text,"text",{x:16,y:130,class:"tour-huangzhou-work-note"}).textContent=note;
    const art=svg(panel,"g",{transform:"translate(254 37)",class:"tour-huangzhou-work-art","aria-hidden":"true"});
    svg(art,"circle",{cx:44,cy:43,r:43});
    drawings[mode].forEach((d,index)=>svg(art,"path",{d,class:index?"is-detail":"is-figure"}));
    animate(art,[{opacity:0},{opacity:1}],{duration:660,easing:"ease-out",fill:"backwards"},signal);
    animate(text,[{opacity:0,translate:"0 3px"},{opacity:1,translate:"0 0"}],{duration:460,easing:"ease-out",fill:"backwards"},signal);
    return {...inset,position:(_,width,height)=>{
      const size=Math.min(width<550?326:376,width-24);
      panel.setAttribute("width",size);
      panel.setAttribute("height",size*158/360);
      panel.setAttribute("y",height<340?50:62);
    }};
  }

  function jinshiFolio(parent, state, signal) {
    const cards={
      books:["青州 · 留下","大而重的印本","先减去不便装运的书","book"],
      paintings:["青州 · 留下","多幅的画","最后又舍去寻常的画","scroll"],
      bronzes:["青州 · 留下","无铭文的古器","随后也减去沉重的器物","ding"],
      carts:["青州 · 载走","十五车书","十五车是书，另有挑出的画与古器","cart"],
      rooms:["青州 · 待运","十余间屋的书物","锁在青州旧宅，原拟次年再搬","house"],
      fire:["青州 · 失散","旧宅毁于兵火","这一批书物留在青州","fire"],
      priorities:["池阳 · 临别交代","先舍行装和衣被","再舍书画、古器，宗器随身","chest"],
      bedside:["浙东 · 仍在手中","床下的几只竹箱","李清照自己开合，藏着书画砚墨","chest"],
      stolen:["会稽 · 失窃","五只竹箱","据后序，夜里有人凿墙搬走","boxes"],
      recovered:["会稽 · 悬赏","十八轴","邻人送来的卷轴，以轴计数","scroll"],
      fragments:["会稽 · 所剩","不成套的书册","书册和少数书帖仍被珍存","book"],
      catalog:["《金石录》· 第一部分","十卷目录","按年代编排所见金石","catalog"],
      annotations:["《金石录》· 第二部分","二十卷题跋","考订铜器铭文、碑刻与史事","stele"],
      afterword:["李清照 · 写下后序","翻书如见故人","写共同校书，也写乱中聚散","pen"],
    };
    const figures={
      scroll:"M4 25H58Q67 25 67 33v29Q67 71 58 71H4Q-1 71 0 65V34Q0 25 4 25Zm10 13h35m-35 10h24m-24 10h40M4 24v48m60-48v48",
      fire:"M3 66l16-15 15 15m-26-2v12h24V64M44 70q-20-14 0-36q-1 15 8 17q8-11 5-24q24 22 15 36q-8 16-28 7z",
      boxes:"M0 33h21v14H0zM27 33h21v14H27zM54 33h21v14H54zM13 55h21v14H13zM41 55h21v14H41z",
      catalog:"M4 24h62v48H4zm11 10h43m-43 9h43m-43 9h43m-43 9h43m-44-36v46",
    };
    const [title, headline, note, icon]=cards[state];
    const inset=insetFrame(parent,title,"jinshi");
    const {panel}=inset;
    panel.dataset.folio=state;
    panel.setAttribute("role","img");
    panel.setAttribute("aria-label",[title,headline,note].join("。"));
    svg(panel,"path",{d:"M14 36H345M14 118H345",class:"tour-jinshi-rule"});
    svg(panel,"text",{x:16,y:88,class:"tour-jinshi-headline"}).textContent=headline;
    svg(panel,"text",{x:16,y:139,class:"tour-jinshi-detail"}).textContent=note;
    const art=svg(panel,"g",{class:"tour-jinshi-art","aria-hidden":"true",transform:"translate(254 42)"});
    svg(art,"rect",{width:85,height:69,rx:4});
    svg(art,"path",{d:figures[icon] || symbols[icon],
      transform:figures[icon] ? "translate(9 -11) scale(.87)" : "translate(43 35) scale(2.55)"});
    animate(art,[{opacity:0},{opacity:1}],{duration:560,easing:"ease-out",fill:"backwards"},signal);
    return {...inset,position:(_,width,height)=>{
      const size=Math.min(width<550 ? 322 : 372,width-24);
      panel.setAttribute("width",size);
      panel.setAttribute("height",size*158/360);
      panel.setAttribute("y",height<340 ? 50 : 65);
    }};
  }

  function surveyDemo(parent, step, signal, clock) {
    const titles={
      carry:"飞行平台 · 搭载观测仪器",
      measure:"空中观测 · 记录重力变化",
      interpret:"结合资料 · 研判地下岩层",
      test:"反复试验 · 检查仪器和数据",
    };
    const inset=insetFrame(parent,titles[step],"survey");
    const {panel}=inset;
    panel.dataset.survey=step;
    svg(panel,"rect",{class:"tour-illustration-sea",x:10,y:42,width:340,height:35,rx:3});
    svg(panel,"path",{class:"tour-survey-rock",d:"M10 81Q62 72 110 78T209 82T350 75V136H10Z"});
    svg(panel,"path",{class:"tour-survey-stratum",d:"M10 101Q97 88 165 107T350 98M10 120Q127 108 195 123T350 118"});
    if (step==="measure" || step==="test") {
      svg(panel,"path",{class:"tour-survey-observation",d:"M57 63V81M115 63V81M175 63V82M235 63V82M295 63V78"});
    }
    if(step==="interpret"){
      svg(panel,"path",{class:"tour-survey-density",d:"M127 103Q178 85 206 108T177 129Q140 130 127 103Z"});
      svg(panel,"text",{class:"tour-illustration-label",x:221,y:118}).textContent="密度有差异的岩层";
    } else {
      line(panel,[[28,60],[330,60]],{
        type:"route",tone:"envoy",compact:true,approximate:true,traveler:"plane",travelMs:3800,
      },signal,false,clock)(point=>point);
    }
    svg(panel,"text",{class:"tour-illustration-caption",x:12,y:150}).textContent="航空重力测量原理示意";
    animate(panel,[{opacity:0},{opacity:1}],{duration:285,fill:"backwards"},signal);
    return inset;
  }


  function hillRefuge(parent, site, action, signal) {
    const group = svg(parent,"g",{class:"tour-hill-refuge","data-state":"paths",role:"img"});
    const anchor = svg(group,"path",{class:"tour-letter-tether"});
    const panel = svg(group,"g");
    const width = 224, height = 126;
    svg(panel,"rect",{class:"tour-letter-paper",width,height,rx:5});
    svg(panel,"path",{class:"tour-hill-ground",d:"M12 91L35 74 55 45 82 33 117 39 147 29 176 54 211 91Z"});
    svg(panel,"path",{class:"tour-hill-trail",d:"M31 91L64 77 67 64 106 56 128 42"});
    svg(panel,"path",{class:"tour-hill-block",d:"M57 72l14 10m1-11-13 13"});
    svg(panel,"path",{class:"tour-hill-wall",d:"M78 58L92 50 152 50 168 61M78 58v11l14-8h60l16 10V61"});
    svg(panel,"path",{class:"tour-hill-fence",d:"M75 71L91 80H156L172 71M77 68v8m10-3v9m13-7v9m12-9v9m12-9v9m12-9v9m12-9v9m13-11v8m8-14v9"});
    const household = svg(panel,"g",{class:"tour-hill-household"});
    svg(household,"path",{d:symbols["guardian-child"],transform:"translate(133 39) scale(.8)"});
    svg(household,"path",{d:symbols.resident,transform:"translate(110 39) scale(.8)"});
    const watch = svg(panel,"g",{class:"tour-hill-watch"});
    for (const x of [91,115,139]) svg(watch,"path",{d:symbols.person,transform:`translate(${x} 48) scale(.65)`});
    const strangers = svg(panel,"g",{class:"tour-hill-strangers"});
    for (const x of [31,46,59]) svg(strangers,"path",{d:symbols.person,transform:`translate(${x} 87) scale(.66)`});
    const caption = svg(panel,"text",{class:"tour-hill-caption",x:width/2,y:112,"text-anchor":"middle"});
    function state(value,label) {
      group.dataset.state=value;
      caption.textContent=label;
      group.setAttribute("aria-label","禹山山寨示意。"+label);
      if (value==="retreat") animate(strangers,[{opacity:.86,translate:"0 0"},{opacity:0,translate:"-15px 5px"}],
        {duration:1200,fill:"backwards"},signal);
    }
    state("paths",action.caption);
    const position = (project,available,heightMap,occupied,topInset,bottomInset) => {
      if (!group.isConnected) return;
      const [x,y]=project(site.coords);
      const top=Math.max(44,topInset ?? 44);
      const bottom=Math.max(top,Math.min(heightMap-20,bottomInset ?? heightMap)-height-8);
      const slots=[[x-width/2,y-height-20],[x+25,y-height/2],[x-width-25,y-height/2],[x-width/2,y+25],[x-width/2,top]]
        .map(([left,y])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(top,Math.min(bottom,y))]);
      const [left,upper]=slots.find(([l,t])=>!occupied.some(([a,b,c,d])=>l<c&&l+width>a&&t<d&&t+height>b)) || slots[0];
      panel.setAttribute("transform",`translate(${left} ${upper})`);
      anchor.setAttribute("d",`M${x} ${y}L${left+width/2} ${upper+height/2}`);
      occupied.push([left-3,upper-3,left+width+3,upper+height+3]);
    };
    position.state=state;
    position.remove=()=>group.remove();
    return position;
  }

  function stronghold(parent, site, action, signal) {
    const group = svg(parent,"g",{class:"tour-stronghold","data-state":"garrison","data-layout":action.layout});
    svg(group,"ellipse",{class:"tour-stronghold-ring",rx:83,ry:54,pathLength:1});
    const city = svg(group,"g",{class:"tour-stronghold-city"});
    svg(city,"path",{class:"tour-stronghold-ground",d:"M-68 21 -56 -27 -32 -41 43 -39 62 -23 68 20 45 40 -51 38 Z"});

    const walled = action.layout === "walled-city";
    const layered = action.layout === "double-wall";
    const tether = walled || layered ? svg(parent,"path",{class:"tour-stronghold-tether"}) : null;
    if (layered) {
      svg(city,"path",{class:"tour-stronghold-outer-wall",
        d:"M-68 21 -56 -27 -32 -41 43 -39 62 -23 68 20 45 40 -51 38Z"});
    }
    if (tether) group.before(tether);
    const wall = walled
      ? "M-49 -23 -40 -31 29 -31 29 -22 -41 -22 -41 22 -13 22 -13 30 -42 30 -49 23 Z M49 -12V23L42 30H13V22H40V-12Z"
      : "M-49 -23 -40 -31 41 -31 49 -23 49 23 42 30 13 30 13 22 40 22 40 -22 -41 -22 -41 22 -13 22 -13 30 -42 30 -49 23 Z";
    svg(city,"path",{class:"tour-stronghold-wall",d:wall});
    if (walled) {
      svg(city,"path",{class:"tour-stronghold-wall tour-stronghold-corner",d:"M29 -31H41L49 -23V-12H40V-22H29Z"});
      svg(city,"path",{class:"tour-stronghold-breach",d:"M36 -32l6 -7m-3 12l12 -5m-3 12l10 -1"});
    }
    if (action.layout === "ravine") {
      svg(city,"path",{class:"tour-stronghold-ravine",d:"M66 -42Q56 -30 64 -11T61 16Q53 42 21 51L-29 48"});
      svg(city,"path",{class:"tour-stronghold-cut",d:"M56 6l12 12m0 -12L56 18"});
      svg(city,"path",{class:"tour-stronghold-well",d:"M28 2a6 6 0 1 0 .01 0M28 10a2 2 0 1 0 .01 0"});
    }
    const gate = svg(city,"g",{class:"tour-stronghold-gate"});
    svg(gate,"path",{d:"M-13 22H0V30H-13Z"});
    svg(gate,"path",{d:"M0 22H13V30H0Z"});
    for (const x of [-24,0,24]) {
      const commander = x === 0 && action.commander;
      svg(city,"path",{class:commander ? "tour-stronghold-commander" : "tour-stronghold-guard",
        d:symbols[commander ? "official" : "soldier"],transform:`translate(${x} -9) scale(${commander ? 1.12 : .82})`});
    }
    svg(city,"path",{class:"tour-stronghold-grain",d:symbols.grain,transform:"translate(0 11) scale(.8)"});
    let approachRoad, approachTrees;
    if (action.approach) {
      const approach = svg(group,"g",{class:"tour-stronghold-approach","aria-hidden":"true"});
      approachRoad = svg(approach,"path",{class:"tour-stronghold-approach-road",pathLength:1,
        d:"M-81 49L-60 44L-36 52L-17 39L-13 30"});
      approachTrees = svg(approach,"path",{class:"tour-stronghold-approach-trees",
        d:"M-64 54V35m-8 11 8-10 8 10m-7 5V38 M-41 57V41m-6 9 6-8 6 8"});
    }
    const caption = svg(group,"text",{class:"tour-stronghold-caption",x:0,y:75,"text-anchor":"middle"});
    caption.textContent = action.caption || "伊州 · 唐军驻守";
    const overview = (action.layout === "mountain" || walled || layered) && ink.closest(".tour-stage")?.dataset.overview === "true";
    if (overview) caption.style.fontSize = "18px";
    const position = (project,width,height,occupied) => {
      const [x,y] = project(site.coords);
      const scale = (width >= 600 ? 1.36 : action.approach ? .84 : 1) * (overview ? .64 : 1);
      const top = y - (walled || layered ? 52 * scale : 0);
      group.setAttribute("transform",`translate(${x} ${top}) scale(${scale})`);
      tether?.setAttribute("d",`M${x} ${y}V${top+38*scale}`);
      if (occupied) occupied.push([x-85*scale,top-54*scale,x+85*scale,top+78*scale]);
    };
    position.state = (state,label) => {
      group.dataset.state = state;
      if (state === "siege" || state === "waterCut") animate(group.firstChild,[{strokeDashoffset:1,opacity:0},{strokeDashoffset:0,opacity:1}],
        {duration:870,fill:"backwards"},signal);
      if (state === "road-open" && approachRoad) {
        animate(approachTrees,[{opacity:1},{opacity:.08}],{duration:600,fill:"backwards"},signal);
        animate(approachRoad,[{strokeDashoffset:1},{strokeDashoffset:0}],{delay:380,duration:1200,fill:"backwards"},signal);
      }
      caption.textContent = label || {siege:"伊州 · 城外招降",hold:"袁光庭 · 拒降固守",exhausted:"伊州 · 粮尽兵竭",ending:"袁光庭死于伊州"}[state];
    };
    return position;
  }

  function navalFormation(parent, site, action) {
    const connector=svg(parent,"path",{class:"tour-fleet-pointer"});
    const anchor=svg(parent,"circle",{class:"tour-fleet-anchor",r:3.5});
    const group = svg(parent,"g",{class:"tour-fleet","data-state":action.state});
    svg(group,"rect",{class:"tour-fleet-panel",x:-91,y:-41,width:182,height:111,rx:7});
    const water = svg(group,"g",{class:"tour-fleet-water"});
    svg(water,"path",{d:"M-84 -25H84 M-93 4H93 M-83 31H83"});
    svg(group,"path",{class:"tour-fleet-rope",d:"M-61 -20H61L70 18H-70ZM-21 -20L0 0L21 -20"});
    const ships = [
      [-61,-20,-13,-16],[-21,-20,-8,-22],[21,-20,8,-22],[61,-20,13,-16],
      [-70,18,-18,14],[-35,18,-8,20],[0,0,0,0],[35,18,8,20],[70,18,18,14],
    ];
    ships.forEach(([x,y,dx,dy],i)=>{
      const berth=svg(group,"g",{transform:"translate("+x+" "+y+")"});
      const ship=svg(berth,"g",{class:i===6?"tour-fleet-ship is-royal":"tour-fleet-ship"});
      ship.style.setProperty("--drift",dx+"px "+dy+"px");
      const hull=svg(ship,"path",{d:"M-12 2Q0 7 12 2L8 8H-8ZM-8 1V-4H8V1M0 -4V-13L8 -5H0"});
      hull.classList.add("tour-fleet-hull");
      if (i===6) svg(ship,"circle",{class:"tour-fleet-royal-light",r:3.1,cx:0,cy:1});
    });
    svg(group,"path",{class:"tour-fleet-fire",d:"M-61 47q-6 -5 2 -13q-1 5 3 7q4 -4 4 -8q8 10 1 14z M-35 47q-5 -5 1 -11q0 5 3 6q2 -4 2 -7q7 8 2 12z"});
    svg(group,"path",{class:"tour-fleet-block",d:"M83 -23l13 13m0 -13l-13 13"});
    const caption=svg(group,"text",{class:"tour-fleet-caption",x:0,y:61,"text-anchor":"middle"});
    caption.textContent=action.caption;
    const fullMap=ink.closest(".tour-stage")?.dataset.overview==="true";
    if (fullMap) caption.style.fontSize="19px";
    const position=(project,width,height,occupied)=>{
      const [x,y]=project(site.coords);
      const scale=(width>=620?1.03:.79)*(fullMap ? .73 : 1);
      const inset=99*scale;
      const suggested=x-inset-19 >= inset ? x-inset-19 : x+inset+19;
      const centerX=Math.max(inset,Math.min(width-inset,suggested));
      const centerY=Math.max(inset*.58,Math.min(height*.54,y-16));
      group.setAttribute("transform","translate("+centerX+" "+centerY+") scale("+scale+")");
      const edge=centerX+(x>centerX?1:-1)*91*scale;
      connector.setAttribute("d","M"+x+" "+y+"L"+edge+" "+centerY);
      anchor.setAttribute("cx",x);
      anchor.setAttribute("cy",y);
      const visible=x>=0&&x<ink.clientWidth&&y>=0&&y<height;
      for(const item of [group,connector,anchor]) item.style.display=visible?"":"none";
      if(visible)occupied.push([centerX-inset,centerY-42*scale,centerX+inset,centerY+73*scale]);
    };
    position.state=(state,label)=>{
      group.dataset.state=state;
      caption.textContent=label;
    };
    return position;
  }

  function encircle(group, coords, action, signal) {
    const loop = svg(group, "circle", { class: "tour-scene-loop", r: 23, pathLength: 1 });
    animate(loop, [
      { strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: 0, opacity: .95 },
    ], { duration: 620, fill: "backwards" }, signal);
    if (action.pulse) {
      // Alarm waves move across the map while the point stays anchored.
      const wave = svg(group, "circle", { class: "tour-scene-loop is-wave", r: 23 });
      animate(wave, [
        { scale: ".55", opacity: .9 }, { scale: "1.9", opacity: 0 },
      ], { duration: 1500, iterations: 3, fill: "forwards" }, signal);
      return project => {
        const [x, y] = project(coords);
        for (const item of [loop, wave]) {
          item.setAttribute("cx", x);
          item.setAttribute("cy", y);
        }
      };
    }
    return project => {
      const [x, y] = project(coords);
      loop.setAttribute("cx", x);
      loop.setAttribute("cy", y);
    };
  }

  function place(group, site, action, index, signal) {
    const state = action.state || "on";
    const extent = action.symbol === "region" ? site.extent : null;
    const mark = svg(group, "g", { class: "tour-scene-point", "data-light": state });
    if (action.type === "river-feature") mark.dataset.featureLabel = action.place;
    if (action.tone) mark.dataset.tone = action.tone;
    const bulb = svg(mark, "g", { class: "tour-scene-bulb" });
    if (action.outline === "Tang Dynasty") {
      svg(bulb,"circle",{class:"tour-frontier-post",r:9});
      svg(bulb,"path",{class:"tour-frontier-post-wall",d:symbols.fort,transform:"scale(.57)"});
    } else if (action.symbol === "water") {
      svg(bulb, "path", {d:symbols.water,class:"tour-scene-water"});
    } else if (action.symbol === "region") {
      svg(bulb, "ellipse", { rx: 25, ry: 14, class: "tour-scene-region", ...(extent?{"data-geographic-extent":"true"}:{}) });
    } else if (action.symbol === "label") {
      svg(bulb, "circle", { r: 2.8, class: "tour-geography-pin" });
    } else {
      svg(bulb, "circle", { r: site.name ? 8 : 4.4, class: "tour-scene-halo" });
      svg(bulb, "circle", { r: site.name ? 3.6 : 2.5, class: "tour-scene-dot" });
    }
    if (action.symbol === "flag") svg(bulb, "path", {
      d: "M0,-1 V-23 Q6,-27 16,-23 V-15 Q6,-19 0,-15 Z", class: "tour-scene-symbol",
    });
    if (action.symbol === "letter") {
      svg(bulb, "rect", { x: -8, y: -6, width: 16, height: 12, rx: 2, class: "tour-scene-symbol" });
      svg(bulb, "path", { d: "M-7,-4 L0,0 L7,-4", class: "tour-scene-envelope" });
    }
    const leader = site.name ? svg(mark,"line",{class:"tour-point-leader",visibility:"hidden"}) : null;
    const label = site.name ? svg(mark, "text", { "text-anchor": "start" }) : null;
    if (label) label.textContent = site.mapName || site.name;
    const finalOpacity = state === "off" ? .16 : state === "dim" ? .34 : 1;
    animate(state === "on" ? mark : bulb, state === "on" ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: finalOpacity }], {
      duration: state === "on" ? 370 : 600, delay: (action.delay || 0) + (action.stagger || 0) * index, fill: "backwards",
    }, signal);
    return { mark, label, leader, site, extent, area:extent ? bulb.firstElementChild : null };
  }

  function labelPosition(label, leader, x, y, width, height, occupied, labelSide) {
    const enlarged = label.parentNode.classList.contains("tour-city-control");
    const length = labelWidth(label) + 4;
    const lineHeight = enlarged ? 19 : 13;
    const downward = enlarged ? 22 : 16;
    const west = [[-11 - length, -9], [-11 - length, downward]];
    const east = [[11, -9], [11, downward]];
    const above = [-length / 2,-16], below = [-length / 2,downward+7];
    const offsets = labelSide === "left" ? [...west,...east] : [...east,...west];
    if (enlarged && (labelSide === "above" || labelSide === "below")) {
      offsets.unshift(...(labelSide === "above" ? [above,below] : [below,above]));
    }
    offsets.push([-length/2,-14],[-length/2,23],[11,-31],[11,39]);
    if (enlarged) {
      for (const dy of [37, 50, -31, -43, 65, -59]) {
        offsets.push([-length/2,dy],[-length-12,dy],[12,dy]);
      }
    }
    for (const [dx, dy] of offsets) {
      const left = Math.max(5, Math.min(width - length - 5, x + dx));
      const top = y + dy - lineHeight + 2;
      if (top < 6 || top + lineHeight > height - 20 ||
          occupied.some(([l, t, r, b]) => left < r && left + length > l && top < b && top + lineHeight > t)) continue;
      label.setAttribute("x", left - x);
      label.setAttribute("y", dy);
      occupied.push([left - 2, top - 2, left + length + 2, top + lineHeight + 2]);
      label.removeAttribute("visibility");
      const edge = Math.min(left+length,Math.max(left,x));
      leader.setAttribute("x1",edge < x ? -7 : 7);
      leader.setAttribute("x2",edge-x);
      leader.setAttribute("y2",dy-4);
      leader.setAttribute("visibility",Math.hypot(edge-x,dy-4)>17 ? "visible" : "hidden");
      return;
    }
    label.setAttribute("visibility", "hidden");
    leader.setAttribute("visibility", "hidden");
  }

  function actor(parent, action, site, signal) {
    const figure = svg(parent, "g", {class:"tour-actor", "data-symbol":action.symbol});
    const icon = svg(figure, "path", {d:symbols[action.symbol], transform:"translate(0 -13)"});
    animate(icon, [{opacity:0, translate:"0 5px"},{opacity:1, translate:"0 0"}],
      {duration:480,fill:"backwards"}, signal);
    return project => {
      const [x,y] = project(site.coords);
      figure.setAttribute("transform","translate("+x+" "+y+")");
    };
  }

  function fieldPlot(parent, site) {
    const plot = svg(parent,"g",{class:"tour-field-plot","data-state":"fallow","aria-hidden":"true"});
    svg(plot,"path",{class:"tour-field-ground",d:"M-92 12L-45 -43 91 -43 67 12Z"});
    svg(plot,"path",{class:"tour-field-furrows",
      d:"M-74 2H69 M-65 -8H74 M-57 -18H79 M-49 -28H84 M-41 -38H88"});
    const crop = svg(plot,"g",{class:"tour-field-crop"});
    for (const [x,y] of [[-56,-3],[-30,-3],[-4,-3],[22,-3],[48,-3],[-36,-24],[-10,-24],[16,-24],[42,-24],[68,-24]]) {
      svg(crop,"path",{d:symbols.stalk,transform:"translate("+x+" "+y+") scale(.59)"});
    }
    const position = (project,width) => {
      const [x,y] = project(site.coords);
      const scale = width < 500 ? .73 : 1.11;
      plot.setAttribute("transform","translate("+x+" "+(y-57*scale)+") scale("+scale+")");
    };
    position.state = state => { plot.dataset.state=state; };
    return position;
  }

  function evidence(parent, action, site, signal) {
    const marker = svg(parent, "g", {class:"tour-evidence", "data-symbol":action.symbol});
    svg(marker, "line", {class:"tour-evidence-tether", x1:0, y1:0});
    const chip = svg(marker, "g", {class:"tour-evidence-chip"});
    const paper = svg(chip, "rect", {x:0, y:0, height:30, rx:3});
    svg(chip, "path", {d:symbols[action.symbol], transform:"translate(15 15)"});
    const label = svg(chip, "text", {x:30,y:19});
    label.textContent = action.label;
    animate(marker, [{opacity:0},{opacity:1}], {duration:440,fill:"backwards"}, signal);
    return (project,width,height,occupied) => {
      const [x,y] = project(site.coords);
      const visible = x >= 0 && x <= width && y >= 0 && y <= height;
      marker.style.visibility = visible ? "" : "hidden";
      if (!visible) return;
      const span = Math.ceil(labelWidth(label)) + 41;
      marker.setAttribute("transform","translate("+x+" "+y+")");
      const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
      const shifts = action.pin === "below" ? [[15,19],[-span-15,19],[15,-49],[-span-15,-49]] :
        [[15,-49],[-span-15,-49],[15,19],[-span-15,19]];
      shifts.push([15,-102],[-span-15,-102]);
      const candidates = shifts.map(([dx,dy]) => [clamp(x+dx,8,width-span-8),clamp(y+dy,9,height-78)]);
      const placement = action.pin ? candidates.find(([l,t]) =>
        !occupied.some(([al,at,ar,ab])=>l < ar && l+span > al && t < ab && t+30 > at)) : candidates[0];
      if (!placement) {
        marker.style.visibility = "hidden";
        return;
      }
      const [left, top] = placement;
      chip.setAttribute("transform","translate("+(left-x)+" "+(top-y)+")");
      paper.setAttribute("width",span);
      const tether = marker.firstChild;
      tether.setAttribute("x2",Math.max(left+6,Math.min(left+span-6,x))-x);
      tether.setAttribute("y2",top+30-y);
      occupied.push([left-3,top-3,left+span+3,top+33]);
    };
  }

  function sceneFocus(parent, scene, signal) {
    const mark = svg(parent,"g",{class:"tour-scene-focus"});
    svg(mark,"circle",{class:"tour-scene-focus-area",r:31});
    svg(mark,"circle",{class:"tour-scene-focus-pin",r:15});
    const icon = svg(mark,"path",{class:"tour-scene-focus-icon"});
    const tether = svg(mark,"line",{class:"tour-scene-focus-tether",x1:0,y1:-16,pathLength:1});
    const card = svg(mark,"g",{class:"tour-scene-focus-card"});
    const paper = svg(card,"rect",{class:"tour-scene-focus-paper",rx:5,height:58});
    const title = svg(card,"text",{class:"tour-scene-focus-title",x:13,y:23});
    const detail = svg(card,"text",{class:"tour-scene-focus-detail",x:13,y:43});
    let site, placement;
    const position = (project,width,height,occupied,topInset,bottomInset) => {
      if (!site) return;
      const [x,y] = project(site.coords);
      mark.setAttribute("transform",`translate(${x} ${y})`);
      const span = Math.min(width-24,Math.ceil(Math.max(labelWidth(title),labelWidth(detail)))+26);
      const above = y - 92;
      const minTop = topInset ?? 42;
      const maxTop = Math.max(minTop, Math.min(height-104,(bottomInset ?? height)-64));
      const clamp = (left, top) => [Math.max(12,Math.min(width-span-12,left)),
        Math.max(minTop,Math.min(top,maxTop))];
      const preferred = topInset === undefined ? [x-span/2,Math.min(above,height-150)] :
        [x-span/2,above >= topInset ? above : y+26];
      const below = [x-span/2,y+26];
      const candidates = [placement === "below" ? below : preferred,[x-span-27,y-33],[x+27,y-33],[x-span/2,y-115],[x-span/2,y+38]]
        .map(([left,top]) => clamp(left,top));
      const [left,top] = candidates.find(([l,t]) => !occupied.some(([ol,ot,or,ob]) =>
        l < or && l + span > ol && t < ob && t + 58 > ot)) || candidates[0];
      card.setAttribute("transform",`translate(${left-x} ${top-y})`);
      paper.setAttribute("width",span);
      tether.setAttribute("x2",Math.max(left+6,Math.min(left+span-6,x))-x);
      tether.setAttribute("y2",top+58-y);
      occupied.push([left-4,top-4,left+span+4,top+62],[x-17,y-17,x+17,y+17]);
    };
    position.clear = () => {
      site = undefined;
      mark.setAttribute("display","none");
    };
    position.set = action => {
      site = scene.places[action.place];
      placement = action.placement;
      mark.removeAttribute("display");
      mark.dataset.beat = action.beat;
      mark.dataset.precision = site.precision || "site";
      mark.dataset.tone = action.tone || "ink";
      icon.setAttribute("d",symbols[action.symbol]);
      title.textContent = action.title;
      detail.textContent = action.detail;
      labelWidths.delete(title);
      labelWidths.delete(detail);
      if (action.tone === "tradition") {
        animate(tether,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
          {duration:400,easing:"ease-out"},signal);
      }
      if (action.tone === "performance") {
        animate(icon,[{opacity:0,translate:"0 5px"},{opacity:1,translate:"0 -3px"},{opacity:1,translate:"0 0"}],
          {duration:760,easing:"ease-out",fill:"backwards"},signal);
      }
      animate(card,[{opacity:.45,translate:"0 4px"},{opacity:1,translate:"0 0"}],{duration:300},signal);
    };
    return position;
  }

  function borderShelter(parent, site, signal) {
    const group = svg(parent,"g",{class:"tour-border-shelter"});
    const line = svg(group,"line",{class:"tour-border-leader",x1:0,y1:0});
    svg(group,"circle",{class:"tour-border-anchor",r:4});
    const panel = svg(group,"g",{class:"tour-border-panel"});
    const width = 220, height = 108;
    svg(panel,"rect",{class:"tour-border-paper",width,height,rx:5});
    const title = svg(panel,"text",{class:"tour-border-title",x:11,y:18});
    title.textContent = "边地堡寨 · 示意";
    const stateLine = svg(panel,"text",{class:"tour-border-status",x:11,y:94});
    svg(panel,"path",{class:"tour-border-field",d:"M15 56l12-8h38l-13 8z M13 61h40m-42 5h39"});
    svg(panel,"path",{class:"tour-border-wall",d:"M158 62V43h5V37h7v6h9v-6h7v6h8v-6h7v6h6v19z M177 62V51q5-6 10 0v11"});
    svg(panel,"path",{class:"tour-border-beacon",d:"M110 51l3-18h8l2 18z M115 28q-4-8 3-11q5 6 1 12"});
    const direction = svg(panel,"path",{class:"tour-border-path",d:"M68 52H155m-5-4 5 4-5 4"});
    const people = svg(panel,"g",{class:"tour-border-people"});
    [[46,48],[62,57],[74,48]].forEach(([x,y]) => {
      svg(people,"path",{d:symbols.person,transform:`translate(${x} ${y}) scale(.78)`});
    });
    const soldier = svg(panel,"g",{class:"tour-border-soldier"});
    svg(soldier,"path",{d:symbols.soldier,transform:"translate(188 57) scale(.82)"});
    for (const [x,y,text] of [[21,77,"田牧"],[106,64,"烽火"],[168,77,"堡寨"]]) {
      svg(panel,"text",{class:"tour-border-caption",x,y}).textContent = text;
    }
    let dx = 0, shift = 0;
    const update = (project, avail, h, occupied, topInset, bottomInset) => {
      const [x,y] = project(site.coords);
      const minTop = topInset ?? 42;
      const maxTop = Math.max(minTop,Math.min(h-height-16,(bottomInset ?? h)-height-9));
      const clamp = ([left,top]) => [Math.max(8,Math.min(avail-width-8,left)),Math.max(minTop,Math.min(maxTop,top))];
      const offsets = [[x+16,y+12],[x-width-16,y-24],[x-width/2,y+22],[x-width/2,y-height-20]];
      const candidates = offsets.map(clamp);
      const [left,top] = candidates.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l < or && l+width > ol && t < ob && t+height > ot)) || candidates[0];
      group.setAttribute("transform",`translate(${x} ${y})`);
      panel.setAttribute("transform",`translate(${left-x} ${top-y})`);
      line.setAttribute("x2",Math.max(left+5,Math.min(left+width-5,x))-x);
      line.setAttribute("y2",Math.max(top+6,Math.min(top+height-6,y))-y);
      occupied.push([left-4,top-4,left+width+4,top+height+4]);
    };
    update.set = state => {
      const states = {
        watch:["平时：边民田牧，守军训练",0,0],
        signal:["察觉入侵，哨点点起烽火",0,0],
        shelter:["依烽火退避，军民收护入堡",109,0],
        sortie:["换将后，守军出堡迎战",0,-80],
        loss:["屡次失利，边民难以田牧",0,-9],
        reopen:["李牧复任，恢复预警和收保",0,0],
      };
      const [message,x,march] = states[state];
      group.dataset.state = state;
      stateLine.textContent = message;
      const move = (node,from,to) => {
        node.style.transform = `translateX(${to}px)`;
        if (from !== to) animate(node,[{transform:`translateX(${from}px)`},{transform:`translateX(${to}px)`}],
          {duration:1450,easing:"ease-in-out"},signal);
      };
      move(people,dx,x);
      move(soldier,shift,march);
      dx=x;
      shift=march;
      direction.style.visibility = state === "shelter" ? "visible" : "hidden";
    };
    return update;
  }

  function letterPlan(parent, site, signal) {
    const group = svg(parent,"g",{class:"tour-letter-plan"});
    const tether = svg(group,"line",{class:"tour-letter-tether",x1:0,y1:0});
    svg(group,"circle",{class:"tour-letter-anchor",r:4});
    const panel = svg(group,"g");
    const width=230, height=102;
    svg(panel,"rect",{class:"tour-letter-paper",width,height,rx:5});
    svg(panel,"path",{class:"tour-letter-tablet",d:"M53 7H177L181 10V29L177 32H53L49 29V10Z"});
    svg(panel,"text",{class:"tour-letter-title",x:115,y:24,"text-anchor":"middle"}).textContent="先查古安陆的布价";
    for (const [id,x,condition,answer,symbol] of [
      ["cloth",10,"合算","做夏衣，和钱捎来","garment"],
      ["money",120,"太贵","寄钱，在前线买","coin"],
    ]) {
      const choice = svg(panel,"g",{class:"tour-letter-choice","data-choice":id});
      const mid=x+50;
      svg(choice,"path",{class:"tour-letter-tether",d:`M115 32V40H${mid}V46`});
      svg(choice,"rect",{class:"tour-letter-option",x,y:46,width:100,height:47,rx:3});
      svg(choice,"path",{class:"tour-letter-symbol",d:symbols[symbol],transform:`translate(${x+21} 65) scale(.73)`});
      svg(choice,"text",{class:"tour-letter-condition",x:x+39,y:68}).textContent=condition;
      svg(choice,"text",{class:"tour-letter-answer",x:x+50,y:86,"text-anchor":"middle"}).textContent=answer;
    }
    const position = (project, available, h, occupied, topInset, bottomInset) => {
      const [x,y] = project(site.coords);
      const topBound=topInset ?? 42;
      const bottomBound=Math.max(topBound,Math.min(h-height-16,(bottomInset ?? h)-height-9));
      const candidates=[[x-width/2,y-height-16],[x+16,y-52],[x-width-16,y-52],[x-width/2,y+18]]
        .map(([left,top])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(topBound,Math.min(bottomBound,top))]);
      const [left,top]=candidates.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l < or && l+width > ol && t < ob && t+height > ot)) || candidates[0];
      group.setAttribute("transform",`translate(${x} ${y})`);
      panel.setAttribute("transform",`translate(${left-x} ${top-y})`);
      tether.setAttribute("x2",Math.max(left+7,Math.min(left+width-7,x))-x);
      tether.setAttribute("y2",Math.max(top+6,Math.min(top+height-6,y))-y);
      occupied.push([left-3,top-3,left+width+3,top+height+3]);
    };
    position.set = state => {
      group.dataset.state=state;
      const active=panel.querySelector(`[data-choice="${state}"]`);
      if (active) animate(active,[{opacity:.55},{opacity:1}],{duration:360},signal);
    };
    return position;
  }

  function garrisonTally(parent, scene, total, signal, perDot=1) {
    const group = svg(parent,"g",{class:"tour-garrison-tally"});
    const tether = svg(group,"line",{class:"tour-letter-tether",x1:0,y1:0});
    const panel = svg(group,"g");
    const width = 196, height = 81;
    svg(panel,"rect",{class:"tour-letter-paper",width,height,rx:5});
    const label = svg(panel,"text",{class:"tour-tally-label",x:14,y:24});
    const count = svg(panel,"text",{class:"tour-tally-count",x:182,y:25,"text-anchor":"end"});
    const dots = Array.from({length:Math.ceil(total/perDot)},(_,index)=>svg(panel,"circle",{
      cx:17+(index%13)*13.5,cy:46+Math.floor(index/13)*17,r:3.25,class:"tour-tally-person",
    }));
    if (perDot>1) svg(panel,"text",{class:"tour-tally-unit",x:14,y:70}).textContent="每点 "+perDot+" 人";
    let site, reserved = [];
    const position = (project,available,canvasHeight,occupied,topInset,bottomInset) => {
      if (!site) return;
      const [x,y] = project(site.coords);
      const minTop = topInset ?? 40;
      const maxTop = Math.max(minTop,Math.min(canvasHeight-height-12,(bottomInset ?? canvasHeight)-height-12));
      const positions = [[x-width/2,y-height-20],[x+16,y-height/2],[x-width-16,y-height/2],[x-width/2,y+16]];
      if (reserved.length) positions.push([x-width/2,minTop]);
      const candidates = positions
        .map(([left,top])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(minTop,Math.min(maxTop,top))]);
      const bounds = occupied.concat(reserved.map(({coords}) => {
        const [cx,cy] = project(coords);
        return [cx-13,cy-13,cx+13,cy+13];
      }));
      const [left,top] = candidates.find(([l,t])=>!bounds.some(([ol,ot,or,ob])=>
        l < or && l+width > ol && t < ob && t+height > ot)) || candidates[0];
      group.setAttribute("transform",`translate(${x} ${y})`);
      panel.setAttribute("transform",`translate(${left-x} ${top-y})`);
      tether.setAttribute("x2",Math.max(left+7,Math.min(left+width-7,x))-x);
      tether.setAttribute("y2",Math.max(top+6,Math.min(top+height-6,y))-y);
      occupied.push([left-3,top-3,left+width+3,top+height+3]);
    };
    position.set = action => {
      site = scene.places[action.place];
      reserved = (action.keepVisible || []).map(id => scene.places[id]);
      group.removeAttribute("display");
      group.dataset.count = action.count;
      label.textContent = action.label;
      count.textContent = (action.approximate ? "约" : "")+action.count.toLocaleString("zh-CN")+" 人";
      dots.forEach((dot,index)=>dot.dataset.present=String(index*perDot<action.count));
      animate(panel,[{opacity:.48},{opacity:1}],{duration:460,fill:"backwards"},signal);
    };
    position.clear = () => {
      site = undefined;
      group.setAttribute("display","none");
    };
    return position;
  }

  function personChain(parent, site, rows, signal) {
    const group = svg(parent,"g",{class:"tour-person-chain"});
    const tether = svg(group,"line",{class:"tour-letter-tether",x1:0,y1:0});
    const panel = svg(group,"g");
    const width = 218, rowHeight = 33, height = rowHeight*rows.length+12;
    svg(panel,"rect",{class:"tour-letter-paper",width,height,rx:5});
    svg(panel,"path",{class:"tour-chain-stem",d:`M16 21V${21+rowHeight*(rows.length-1)}`});
    const items = rows.map(({name,event,symbol},index)=>{
      const row = svg(panel,"g",{class:"tour-chain-row",transform:`translate(0 ${6+index*rowHeight})`});
      svg(row,"rect",{class:"tour-chain-band",x:26,y:2,width:184,height:26,rx:3});
      svg(row,"circle",{class:"tour-chain-dot",cx:16,cy:15,r:4});
      const icon = symbols[symbol];
      if (icon) svg(row,"path",{class:"tour-chain-symbol",d:icon,transform:"translate(41 15) scale(.7)"});
      svg(row,"text",{class:"tour-chain-name",x:icon?53:34,y:20}).textContent=name;
      svg(row,"text",{class:"tour-chain-event",x:Math.max(95,(icon?58:39)+[...name].length*12),y:20}).textContent=event;
      return row;
    });
    const position = (project,available,canvasHeight,occupied,topInset,bottomInset) => {
      const [x,y] = project(site.coords);
      const minTop = topInset ?? 40;
      const maxTop = Math.max(minTop,Math.min(canvasHeight-height-12,(bottomInset ?? canvasHeight)-height-12));
      const candidates = [[x-width/2,y-height-22],[x+17,y-height/2],[x-width-17,y-height/2],[x-width/2,y+21]]
        .map(([left,top])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(minTop,Math.min(maxTop,top))]);
      const [left,top] = candidates.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l < or && l+width > ol && t < ob && t+height > ot)) || candidates[0];
      group.setAttribute("transform",`translate(${x} ${y})`);
      panel.setAttribute("transform",`translate(${left-x} ${top-y})`);
      tether.setAttribute("x2",Math.max(left+7,Math.min(left+width-7,x))-x);
      tether.setAttribute("y2",Math.max(top+6,Math.min(top+height-6,y))-y);
      occupied.push([left-3,top-3,left+width+3,top+height+3]);
    };
    position.set = active => {
      group.dataset.active = active;
      items.forEach((row,index)=>row.dataset.state=index===active?"current":index<active?"seen":"upcoming");
      animate(items[active],[{opacity:.48},{opacity:1}],{duration:330,fill:"backwards"},signal);
    };
    position.remove = () => group.remove();
    return position;
  }

  function palaceSequence(parent, site, action, signal) {
    const {title,rows}=action.diagram;
    const mark=svg(parent,"g",{class:"tour-palace-sequence","data-layout":action.layout});
    const tether=svg(mark,"line",{class:"tour-letter-tether",x1:0,y1:0});
    const panel=svg(mark,"g");
    const width=241, rowHeight=action.compact ? 24 : 29, rowTop=action.compact ? 26 : 29;
    const height=rowTop+rowHeight*rows.length+5, jointY=rowTop+14;
    svg(panel,"rect",{class:"tour-letter-paper",width,height,rx:5});
    svg(panel,"text",{x:12,y:20,class:"tour-palace-title"}).textContent=title;
    svg(panel,"path",{class:"tour-palace-thread",d:`M16 ${jointY}v${rowHeight*(rows.length-1)}`});
    const progress=svg(panel,"path",{class:"tour-palace-progress",pathLength:1});
    const entries=rows.map(([name,detail,symbol],index)=>{
      const row=svg(panel,"g",{class:"tour-palace-row",transform:`translate(0 ${rowTop+rowHeight*index})`});
      svg(row,"rect",{class:"tour-palace-back",x:26,y:0,width:205,height:rowHeight-4,rx:3});
      svg(row,"circle",{class:"tour-palace-joint",cx:16,cy:14,r:3.6});
      const glyph=svg(row,"path",{class:"tour-palace-symbol",d:symbols[symbol],transform:"translate(40 13) scale(.78)"});
      svg(row,"text",{class:"tour-palace-name",x:53,y:action.compact?16:17}).textContent=name;
      svg(row,"text",{class:"tour-palace-detail",x:221,y:action.compact?16:17,"text-anchor":"end"}).textContent=detail;
      return {row,glyph};
    });
    const position=(project,available,canvasHeight,occupied,topInset,bottomInset)=>{
      const [x,y]=project(site.coords);
      const floor=topInset ?? 41;
      const ceil=Math.max(floor,Math.min(canvasHeight-20,bottomInset ?? canvasHeight)-height-7);
      const candidates=[[x-width-24,y-height/2],[x+23,y-height/2],[x-width/2,y-height-24],[x-width/2,y+19]];
      if (action.compact) candidates.push([x-width/2,floor],[x-width/2,ceil]);
      const choices=candidates.map(([left,top])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(floor,Math.min(ceil,top))]);
      const [left,top]=choices.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l < or && l+width > ol && t < ob && t+height > ot)) || choices[0];
      mark.setAttribute("transform",`translate(${x} ${y})`);
      panel.setAttribute("transform",`translate(${left-x} ${top-y})`);
      tether.setAttribute("x2",Math.max(left+7,Math.min(left+width-7,x))-x);
      tether.setAttribute("y2",Math.max(top+8,Math.min(top+height-8,y))-y);
      occupied.push([left-3,top-3,left+width+3,top+height+3]);
    };
    position.set = step => {
      mark.dataset.active=String(step);
      progress.setAttribute("d",`M16 ${jointY}v${rowHeight*step}`);
      if (step) animate(progress,[{strokeDashoffset:1/step},{strokeDashoffset:0}],
        {duration:440,easing:"ease-out"},signal);
      entries.forEach(({row,glyph},index)=>{
        row.dataset.state=action.layout==="meeting" ? "seen" : index===step ? "current" : index<step ? "seen" : "upcoming";
        if (index===step) animate(glyph,[{opacity:.18,translate:"-6px 0"},{opacity:1,translate:"0 0"}],
          {duration:480,easing:"ease-out"},signal);
      });
    };
    animate(panel,[{opacity:.35},{opacity:1}],{duration:360,fill:"backwards"},signal);
    return position;
  }

  function riverFarms(parent, site, signal) {
    const mark=svg(parent,"g",{class:"tour-river-farms"});
    const tether=svg(mark,"line",{class:"tour-letter-tether",x1:0,y1:0});
    const panel=svg(mark,"g");
    const width=231, height=115;
    svg(panel,"rect",{class:"tour-letter-paper",width,height,rx:5});
    const caption=svg(panel,"text",{x:11,y:22,class:"tour-farms-title"});
    const river=svg(panel,"path",{class:"tour-farms-water",d:"M13 36Q34 28 53 36T93 36T133 36T173 36T216 36"});
    const groups=[
      ["garrison",45,"fort","守营士卒"],
      ["tillage",114,"stalk","屯田军士"],
      ["residents",185,"house","渭滨居民"],
    ].map(([role,x,symbol,name])=>{
      const group=svg(panel,"g",{"data-role":role,transform:`translate(${x} 0)`});
      svg(group,"rect",{class:"tour-farms-tile",x:-33,y:45,width:66,height:61,rx:3});
      const picture=svg(group,"path",{class:"tour-farms-symbol",d:symbols[symbol],transform:"translate(0 66) scale(1.15)"});
      svg(group,"text",{x:0,y:97,"text-anchor":"middle",class:"tour-farms-label"}).textContent=name;
      return {group,picture};
    });
    const stages = {
      garrison:["一部分士卒留守营地",0],
      tillage:["分出一部分去渭滨耕田",1],
      residents:["军士与本地农人在一带耕作",2],
      discipline:["史传记百姓安住，军无擅取",-1],
    };
    const position=(project,available,canvasHeight,occupied,topInset,bottomInset)=>{
      const [x,y]=project(site.coords);
      const minTop=Math.max(topInset ?? 40,available<340 ? 119 : 0);
      const maxTop=Math.max(minTop,Math.min(canvasHeight-20,bottomInset ?? canvasHeight)-height-9);
      const candidates=[[x-width-30,y-height/2],[x+26,y-height/2],[x-width/2,y-height-20],[x-width/2,y+28]]
        .map(([left,top])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(minTop,Math.min(maxTop,top))]);
      const [left,top]=candidates.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l < or && l+width > ol && t < ob && t+height > ot)) || candidates[0];
      mark.setAttribute("transform",`translate(${x} ${y})`);
      panel.setAttribute("transform",`translate(${left-x} ${top-y})`);
      tether.setAttribute("x2",Math.max(left+6,Math.min(left+width-6,x))-x);
      tether.setAttribute("y2",Math.max(top+8,Math.min(top+height-8,y))-y);
      occupied.push([left-3,top-3,left+width+3,top+height+3]);
    };
    position.set = state => {
      const [label,active]=stages[state];
      mark.dataset.state=state;
      caption.textContent=label;
      groups.forEach(({group,picture},index)=>{
        const selected=active===index;
        group.dataset.visible=String(active===-1 || index<=active);
        group.dataset.active=String(selected);
        if (selected) animate(picture,[{opacity:.24,translate:"0 4px"},{opacity:1,translate:"0 0"}],
          {duration:530,easing:"ease-out"},signal);
      });
      animate(river,[{opacity:.35},{opacity:1}],{duration:460,fill:"backwards"},signal);
    };
    return position;
  }

  function splitLodging(parent, site, signal) {
    const mark = svg(parent,"g",{class:"tour-split-lodging"});
    const tether = svg(mark,"line",{class:"tour-letter-tether",x1:0,y1:0});
    const panel = svg(mark,"g",{class:"tour-split-panel"});
    const w=234, h=108;
    svg(panel,"rect",{class:"tour-letter-paper",width:w,height:h,rx:5});
    svg(panel,"text",{class:"tour-split-title",x:12,y:21}).textContent="同向东行 · 分开住宿";
    svg(panel,"path",{class:"tour-split-trail",d:"M36 64H66 M66 64Q103 64 121 46H177 M66 64Q103 64 121 82H177"});
    svg(panel,"path",{class:"tour-split-bar",d:"M81 58V71"});
    svg(panel,"text",{class:"tour-split-caption",x:12,y:69}).textContent="东归";
    const figures = [["曹植",46],["曹彪",82]];
    for (const [name,y] of figures) {
      svg(panel,"path",{class:"tour-split-house",d:symbols.house,transform:`translate(205 ${y}) scale(.85)`});
      svg(panel,"text",{class:"tour-split-caption",x:131,y:y-7}).textContent=name;
      const figure = svg(panel,"path",{class:"tour-split-person",d:symbols.person,transform:`translate(178 ${y}) scale(.75)`});
      animate(figure,[
        {transform:"translate(69px,64px) scale(.75)",opacity:0},
        {transform:"translate(69px,64px) scale(.75)",opacity:1,offset:.18},
        {transform:`translate(121px,${y}px) scale(.75)`,offset:.65},
        {transform:`translate(178px,${y}px) scale(.75)`,opacity:1},
      ],{duration:1450,easing:"ease-in-out",fill:"backwards"},signal);
    }
    animate(panel,[{opacity:.3},{opacity:1}],{duration:360,fill:"backwards"},signal);
    return (project,width,height,occupied,topInset,bottomInset) => {
      const [x,y]=project(site.coords);
      const minTop=topInset ?? 42;
      const maxTop=Math.max(minTop,Math.min(height-20,bottomInset ?? height)-h-9);
      const slots=[[x-w/2,y-h-22],[x-w-28,y-h/2],[x+28,y-h/2],[x-w/2,y+18]]
        .map(([left,top])=>[Math.max(8,Math.min(width-w-8,left)),Math.max(minTop,Math.min(maxTop,top))]);
      const [left,top]=slots.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l < or && l+w > ol && t < ob && t+h > ot)) || slots[0];
      mark.setAttribute("transform",`translate(${x} ${y})`);
      panel.setAttribute("transform",`translate(${left-x} ${top-y})`);
      tether.setAttribute("x2",Math.max(left+8,Math.min(left+w-8,x))-x);
      tether.setAttribute("y2",Math.max(top+8,Math.min(top+h-8,y))-y);
      occupied.push([left-3,top-3,left+w+3,top+h+3]);
    };
  }

  function stageBeats(entries, select) {
    if (!entries?.length || !beatList) return null;
    const items = new Map();
    const list = [];
    for (const stage of entries) {
      const {beat, title, detail} = stage;
      const item = document.createElement("li");
      const entry = select ? document.createElement("button") : item;
      if (select) {
        entry.type = "button";
        entry.addEventListener("click", () => select(stage));
        item.append(entry);
      }
      item.dataset.beat = beat;
      const label = document.createElement("strong");
      const caption = document.createElement("span");
      label.textContent = title;
      caption.textContent = detail;
      entry.append(label, caption);
      items.set(beat, entry);
      list.push(item);
    }
    beatList.replaceChildren(...list);
    beatList.hidden = false;
    let active;
    return beat => {
      const entry = items.get(beat);
      if (!entry || active === entry) return;
      active?.removeAttribute("aria-current");
      active = entry;
      active.setAttribute("aria-current", "step");
    };
  }

  function gatePassage(parent, site, signal, action, clock) {
    const panel = svg(parent,"g",{class:"tour-gate-passage"});
    svg(panel,"rect",{width:164,height:55,rx:4,class:"tour-gate-paper"});
    svg(panel,"path",{d:"M27 22H136m-5-4 5 4-5 4",class:"tour-gate-way"});
    const [from,to] = action.labels || ["南门","北门"];
    const [startIcon,endIcon] = action.icons || ["fort","fort"];
    for (const [x,name,icon] of [[21,from,startIcon],[143,to,endIcon]]) {
      svg(panel,"path",{d:symbols[icon],transform:`translate(${x} 20) scale(.65)`,class:"tour-gate-icon"});
      svg(panel,"text",{x,y:43,"text-anchor":"middle"}).textContent = name;
    }
    const timber = svg(panel,"g",{class:"tour-gate-timber"});
    if (action.symbol) {
      svg(timber,"path",{d:symbols[action.symbol],transform:"translate(44 17) scale(.76)"});
    } else {
      svg(timber,"path",{d:"M36 22h15m-13-3v6m11-6v6"});
      if (motion.matches) timber.setAttribute("transform","translate(80 0)");
      else animate(timber,[{translate:"0 0"},{translate:"80px 0"}],
        {duration:1450,fill:"forwards",easing:"ease-in-out"},signal);
    }
    const began = performance.now();
    const position = (project,width,height,occupied,topInset,bottomInset) => {
      if (parent.style.opacity === "0") return;
      const [x,y] = project(site.coords);
      const align = value => Math.max(8,Math.min(width-172,value));
      const choices = [[align(x-82),y+24],[align(x-82),y-155],[align(x-186),y-22]];
      if (action.symbol) {
        const limit = Math.min(height-22,bottomInset ?? height);
        choices.unshift([align(x-82),Math.min(y+24,limit-63)],[align(x-82),limit-63],[8,limit-63]);
      }
      const [left,top] = choices.find(([l,t])=>t>=8&&t+55<height-22&&!occupied.some(([ol,ot,or,ob])=>
        l<or&&l+164>ol&&t<ob&&t+55>ot)) || choices[0];
      panel.setAttribute("transform",`translate(${left} ${Math.max(8,Math.min(top,height-78))})`);
      occupied.push([left,top,left+164,top+55]);
    };
    if (action.symbol) {
      let previous;
      position.advance = () => {
        if (parent.dataset.retired === "true") return;
        const elapsed = clock() ?? performance.now()-began;
        const progress = motion.matches ? 1 : Math.max(0,Math.min(1,elapsed / (action.duration || 1450)));
        if (progress === previous) return;
        previous = progress;
        timber.setAttribute("transform",`translate(${progress*80} 0)`);
      };
    }
    return position;
  }

  function householdWork(parent, site, action, clock) {
    const pounding = action.step === "pounding";
    const title = pounding ? "梁鸿 · 受雇舂米" : "孟光 · 举盘齐眉";
    const width = 202, height = 106;
    const group = svg(parent,"g",{class:"tour-household-work","data-step":action.step,role:"img","aria-label":title});
    const tether = svg(group,"line",{class:"tour-textile-tether"});
    const paper = svg(group,"g");
    svg(paper,"rect",{class:"tour-textile-paper",width,height,rx:5});
    svg(paper,"text",{class:"tour-textile-title",x:12,y:22}).textContent = title;
    svg(paper,"text",{class:"tour-textile-detail",x:12,y:93}).textContent =
      pounding ? "木杵捣谷，石臼接住" : "盛饭的木盘 · 提到齐眉";
    const drawing = svg(paper,"g",{class:"tour-textile-drawing"});
    const moving = svg(drawing,"g",{class:"tour-household-moving"});
    const arm = svg(drawing,"path");
    if (pounding) {
      svg(drawing,"path",{d:"M73 41a5 5 0 1 0 .01 0M73 48l-2 18-7 14m7-14 8 14"});
      svg(drawing,"path",{d:"M83 62Q105 67 127 62L122 78Q104 83 88 78Z M83 62Q104 57 127 62"});
      svg(moving,"path",{d:"M105 29V65m-4-36h8","stroke-width":3.2});
    } else {
      svg(drawing,"circle",{cx:39,cy:43,r:5});
      svg(drawing,"path",{d:"M39 48l-3 18-7 14m7-14 8 14"});
      svg(drawing,"circle",{cx:138,cy:49,r:5});
      svg(drawing,"path",{d:"M138 54v17m0 0h18v9m-18-20-13 7h-8m37 14h-27"});
      svg(drawing,"path",{d:"M48 42H117","stroke-dasharray":"3 4",opacity:.57});
      svg(moving,"path",{d:"M72 62H112M78 57h10l-2 5m8-6h12l-3 6","stroke-width":2.55});
    }
    const began = performance.now();
    const position = (project,available,canvasHeight,occupied,topInset,bottomInset) => {
      if (parent.dataset.retired === "true") return;
      const [x,y] = project(site.coords);
      const top = topInset ?? 36;
      const bottom = Math.max(top,Math.min(canvasHeight,bottomInset ?? canvasHeight)-height-10);
      const slots = [[x-width/2,y-height-20],[x-width-22,y-height/2],[x+22,y-height/2],[x-width/2,y+20]]
        .map(([left,above])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(top,Math.min(bottom,above))]);
      const [left,above] = slots.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>l<or&&l+width>ol&&t<ob&&t+height>ot)) || slots[0];
      paper.setAttribute("transform",`translate(${left} ${above})`);
      tether.setAttribute("x1",x);
      tether.setAttribute("y1",y);
      tether.setAttribute("x2",Math.max(left+7,Math.min(left+width-7,x)));
      tether.setAttribute("y2",Math.max(above+6,Math.min(above+height-6,y)));
      occupied.push([left-3,above-3,left+width+3,above+height+3]);
    };
    position.advance = () => {
      if (parent.dataset.retired === "true") return;
      const elapsed = Math.max(0,clock() ?? performance.now()-began);
      const rise = motion.matches ? 1 : Math.min(1,elapsed/1450);
      const strike = motion.matches ? 0 : Math.sin(Math.min(elapsed,2520)*Math.PI/630)**2;
      const lift = pounding ? 16*strike : 20*rise*(2-rise);
      moving.setAttribute("transform",`translate(0 ${-lift})`);
      arm.setAttribute("d",pounding ? `M73 51L90 ${53-lift*.5}L105 ${48-lift}` :
        `M39 54L57 ${65-lift*.5}L73 ${62-lift}`);
    };
    return position;
  }

  function cottageWeather(parent, site) {
    const width = 176, height = 113;
    const titleFor = {built:"茅屋搭成",wind:"风卷茅草",rain:"屋漏逢夜雨"};
    const group = svg(parent,"g",{class:"tour-cottage-weather",role:"img"});
    const leader = svg(group,"line",{class:"tour-textile-tether"});
    const card = svg(group,"g");
    svg(card,"rect",{class:"tour-textile-paper",width,height,rx:5});
    const title = svg(card,"text",{class:"tour-textile-title",x:12,y:19});
    svg(card,"text",{class:"tour-cottage-credit",x:164,y:19,"text-anchor":"end"}).textContent = "据诗示意";
    const sketch = svg(card,"g",{class:"tour-cottage-sketch"});
    svg(sketch,"path",{class:"tour-cottage-stream",d:"M13 92q25-9 50-2t45 5 54-4m-139 9q24-3 45 0t33 5 50-4"});
    svg(sketch,"path",{class:"tour-cottage-wall",d:"M47 85V61l38-28 37 28v24ZM80 85V68h16v17"});
    svg(sketch,"path",{class:"tour-cottage-rafter",d:"m38 64 47-33 47 33M53 80h18m32 0h15"});
    svg(sketch,"path",{class:"tour-cottage-roof",d:"M35 64l41-34 11-4 12 5 35 32-6 3-40-32-49 35Z"});
    const straw = svg(sketch,"g",{class:"tour-cottage-straw"});
    svg(straw,"path",{d:"M87 27l30 15m-19-1 31 13m-17-17 28 14m-28 7 21 7m1-15 19 9m-18 7 19 5"});
    const rain = svg(sketch,"g",{class:"tour-cottage-rain"});
    svg(rain,"path",{d:"M23 31l-5 12m18-16-5 12m20-10-5 12m75-13-5 12m25-12-5 12m20-11-5 12m-13 18-5 12m23-9-5 12M101 50l-3 12m1 4-3 10m15-19-3 11m1 4-3 9m-14 4q12-5 23 0"});
    let state;
    let sceneClock;
    let startedAt;
    let previous;
    const position = (project,available,canvasHeight,occupied,topInset,bottomInset,mapWidth) => {
      const [x,y] = project(site.coords);
      const scale = available < 380 ? .81 : 1;
      const w = width*scale, h = height*scale;
      const top = topInset ?? 47;
      const bottom = Math.max(top,Math.min(canvasHeight,bottomInset ?? canvasHeight)-h-8);
      if (x < 0 || x > mapWidth || y < 0 || y > canvasHeight) {
        group.setAttribute("visibility","hidden");
        return;
      }
      const candidates = [[x-w-22,y-h-11],[x+22,y-h-11],[x-w/2,y+19],
        [x-w/2,y-h-23],[x-w-21,y-28],[x+21,y-28]];
      for (let ySlot=top;ySlot<=bottom;ySlot+=12) {
        candidates.push([x-w/2,ySlot],[7,ySlot],[available-w-7,ySlot]);
      }
      const slots = candidates.map(([l,t])=>[Math.max(7,Math.min(available-w-7,l)),Math.max(top,Math.min(bottom,t))]);
      const slot = slots.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l-2<or && l+w+2>ol && t-2<ob && t+h+2>ot));
      if (!slot) {
        group.setAttribute("visibility","hidden");
        return;
      }
      group.removeAttribute("visibility");
      const [left,yTop] = slot;
      card.setAttribute("transform",`translate(${left} ${yTop}) scale(${scale})`);
      leader.setAttribute("x1",x);
      leader.setAttribute("y1",y);
      leader.setAttribute("x2",Math.max(left+7,Math.min(left+w-7,x)));
      leader.setAttribute("y2",Math.max(yTop+6,Math.min(yTop+h-6,y)));
      occupied.push([left-3,yTop-3,left+w+3,yTop+h+3]);
    };
    position.set = (action,clock) => {
      state = action.state;
      group.dataset.state = state;
      title.textContent = titleFor[state];
      group.setAttribute("aria-label","草堂示意，"+titleFor[state]);
      sceneClock = clock;
      startedAt = performance.now();
      previous = undefined;
      position.advance();
    };
    position.advance = () => {
      if (state === "built") return;
      const elapsed = Math.max(0,sceneClock() ?? performance.now()-startedAt);
      const progress = motion.matches ? 1 : Math.min(elapsed/1500,1);
      const phase = state === "rain" && !motion.matches ? Math.floor(elapsed/100)%6 : progress;
      if (phase === previous) return;
      previous = phase;
      if (state === "wind") {
        straw.setAttribute("transform",`translate(${progress*31} ${-progress*15}) rotate(${-progress*8} 100 43)`);
        straw.style.opacity = String(1-progress*.6);
      } else {
        rain.setAttribute("transform",`translate(${-phase*.65} ${phase*1.1})`);
      }
    };
    return position;
  }

  function textilePanel(parent, site) {
    const panelWidth=226, panelHeight=132;
    const group=svg(parent,"g",{class:"tour-textile"});
    const tether=svg(group,"line",{class:"tour-textile-tether"});
    const panel=svg(group,"g");
    svg(panel,"rect",{class:"tour-textile-paper",width:panelWidth,height:panelHeight,rx:6});
    const label=(parent,text,x,y,className)=> {
      const element=svg(parent,"text",{x,y,class:className});
      element.textContent=text;
      return element;
    };
    const name=label(panel,"",12,23,"tour-textile-title");
    const details=label(panel,"",12,123,"tour-textile-detail");
    const drawing=svg(panel,"g",{transform:"translate(11 34)",class:"tour-textile-drawing"});
    const parts=svg(panel,"g",{class:"tour-textile-parts"});
    const steps=["gin","bow","spin","loom"];
    const names=["去籽","弹棉","纺纱","织布"];
    let drawProgress, progressClock, active=false, lastProgress=-1;

    const pictures={
      gin:shape=>{
        shape("M65 51V9H121V51M58 51H133M67 19H118M67 34H118");
        const rolls=[{x:88,y:19},{x:88,y:34}].map(({x,y})=>{
          const roller=svg(drawing,"g");
          svg(roller,"circle",{cx:x,cy:y,r:7});
          svg(roller,"path",{d:`M${x-5} ${y}h10m-5 -5v10`});
          return {roller,x,y};
        });
        const feed=shape("M18 23q-2-7 5-7q4-7 12-1q7 0 7 6q1 6-8 6H24q-7 2-6-4z","tour-textile-cotton");
        const seed=svg(drawing,"circle",{cx:103,cy:24,r:3,class:"tour-textile-seed"});
        const fiber=shape("M129 22q12-8 20 0t20 0","tour-textile-thread");
        return p=>{
          feed.setAttribute("transform",`translate(${p*47} 0)`);
          feed.style.opacity=1-p;
          seed.setAttribute("cy",24+22*p);
          seed.style.opacity=p;
          fiber.style.opacity=p;
          rolls.forEach(({roller,x,y},i)=>roller.setAttribute("transform",`rotate(${p*320*(i===0?-1:1)} ${x} ${y})`));
        };
      },
      bow:shape=>{
        shape("M38 24Q99-21 163 24","tour-textile-wood");
        const string=shape("M38 24H163","tour-textile-thread");
        const fluff=shape("M-34 41Q-40 36-30 33Q-24 27-16 33Q-8 26 0 32Q10 24 16 33Q30 27 35 39Q42 44 31 48H-28Q-40 47-34 41Z","tour-textile-cotton");
        return p=>{
          const pulse=Math.sin(p*Math.PI*10)*(1-p)*10;
          string.setAttribute("d",`M38 24Q100 ${24+pulse} 163 24`);
          fluff.setAttribute("transform",`translate(100 0) scale(${.65+.65*p} 1)`);
        };
      },
      spin:shape=>{
        shape("M38 51H173M60 48L71 28L82 48M131 49V31L158 30V49");
        const wheel=svg(drawing,"g");
        svg(wheel,"circle",{cx:71,cy:27,r:20});
        svg(wheel,"path",{d:"M51 27H91M71 7V47M57 13L85 41M57 41L85 13"});
        shape("M89 18L151 31M90 35L151 32");
        const yarn=shape("M151 31L191 17","tour-textile-thread");
        return p=>{
          wheel.setAttribute("transform",`rotate(${p*540} 71 27)`);
          yarn.setAttribute("d",`M151 31L${164+31*p} 17`);
        };
      },
      loom:shape=>{
        shape("M44 53V5H157V53M39 53H165M42 14H158M42 48H158","tour-textile-wood");
        for(let x=54;x<155;x+=9) shape(`M${x} 15V48`,"tour-textile-thread");
        const shuttle=shape("M-9 0L-5-3H5L9 0L5 3H-5Z","tour-textile-shuttle");
        const weft=shape("M54 22H54","tour-textile-weft");
        return p=>{
          const x=54+92*(1-Math.abs((p*4)%2-1));
          shuttle.setAttribute("transform",`translate(${x} 31)`);
          weft.setAttribute("d",`M54 22H${54+92*p}M54 40H${54+92*p}`);
        };
      },
      cloth:shape=>{
        shape("M62 5H137V51H62Z","tour-textile-cotton");
        for(let i=0;i<7;i++) {
          for(let j=0;j<4;j++) {
            if((i+j)%2===0) svg(drawing,"rect",{x:65+i*10,y:8+j*10,width:10,height:10,
              class:i%2?"tour-textile-weft":"tour-textile-thread"});
          }
        }
        return p=>drawing.style.opacity=.45+.55*p;
      },
      homes:shape=>{
        const lanes=shape("M43 28H74M74 28L128 10M74 28H128M74 28L128 46","tour-textile-lanes");
        shape(symbols.person,"tour-textile-actor").setAttribute("transform","translate(27 27)");
        shape(symbols.loom).setAttribute("transform","translate(57 27) scale(.66)");
        [10,28,46].forEach(y=>shape(symbols.house).setAttribute("transform",`translate(145 ${y}) scale(.83)`));
        return p=>lanes.style.strokeDashoffset=(1-p)*30;
      },
      market:shape=>{
        shape(symbols.house).setAttribute("transform","translate(25 28)");
        shape("M42 28H153m-7-5 7 5-7 5","tour-textile-lanes");
        const packet=shape("M-7 -7H8V7H-7ZM-3 -6V6M4 -6V6","tour-textile-shuttle");
        label(drawing,"外郡 (未详)",143,16,"tour-textile-detail");
        return p=>packet.setAttribute("transform",`translate(${48+p*82} 28)`);
      },
    };
    const captions={
      gin:["搅车 · 两轴分开籽与棉","滚轴带出棉絮，棉籽下落"],
      bow:["弹弓 · 弓弦弹松棉絮","硬结弹散，棉絮变蓬松"],
      spin:["纺车 · 棉絮抽捻成纱","轮转牵纱，纱收在锭上"],
      loom:["织机 · 梭子带纬穿行","经线有纵向，纬线横向交织"],
      cloth:["织物 · 换色纱织出花样","格纹示意经纬显色"],
      homes:["从一人教到各家接着做","每个屋形只代表示意的织户"],
      market:["各家织物 · 卖到了外郡","史料未记所到州县及路线"],
    };

    const position=(project,width,height,occupied,topInset,bottomInset)=>{
      const [x,y]=project(site.coords);
      const minTop=Math.max(topInset ?? 42,44);
      const maxTop=Math.max(minTop,Math.min(height*.7,bottomInset ?? height-65)-panelHeight-8);
      const candidates=[[x-panelWidth-23,y-61],[x+22,y-61],[x-panelWidth/2,y-panelHeight-24],[x-panelWidth/2,y+22]]
        .map(([left,top])=>[Math.max(8,Math.min(width-panelWidth-8,left)),Math.max(minTop,Math.min(maxTop,top))]);
      const [left,top]=candidates.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l<or&&l+panelWidth>ol&&t<ob&&t+panelHeight>ot)) || candidates[0];
      const visible=x>=0&&x<=ink.clientWidth&&y>=0&&y<=height;
      group.style.display=visible?"":"none";
      if(!visible)return;
      panel.setAttribute("transform",`translate(${left} ${top})`);
      tether.setAttribute("x1",x);
      tether.setAttribute("y1",y);
      tether.setAttribute("x2",Math.max(left+5,Math.min(left+panelWidth-5,x)));
      tether.setAttribute("y2",Math.max(top+5,Math.min(top+panelHeight-5,y)));
      occupied.push([left-3,top-3,left+panelWidth+3,top+panelHeight+3]);
    };
    position.set=(step,clock)=>{
      group.dataset.step=step;
      [name.textContent,details.textContent]=captions[step];
      drawing.replaceChildren();
      parts.replaceChildren();
      drawing.style.opacity="";
      const activeStep=steps.indexOf(step==="cloth"?"loom":step);
      if(activeStep>=0)names.forEach((text,i)=>{
        const x=12+i*53;
        svg(parts,"rect",{x,y:90,width:45,height:19,rx:3,"data-current":String(i===activeStep)});
        label(parts,text,x+10,103,"tour-textile-step");
      });
      drawProgress=pictures[step]((d,className="")=>svg(drawing,"path",{d,class:className}));
      progressClock=clock;
      active=!motion.matches;
      lastProgress=-1;
      position.advance();
    };
    position.advance=()=>{
      if(!drawProgress)return;
      const p=active?Math.min(1,Math.max(0,(progressClock() ?? 0)/2200)):1;
      if(p!==lastProgress)drawProgress(p);
      lastProgress=p;
      group.dataset.motion=p<1?"running":"settled";
      active=p<1;
    };
    position.pending=()=>active;
    return position;
  }

  function factionLegend(entries) {
    if (!entries?.length) return;
    const items = entries.map(({id,name}) => {
      const item = document.createElement("li");
      item.dataset.faction = id;
      item.textContent = name;
      return item;
    });
    factionList.replaceChildren(...items);
    factionList.hidden = false;
    return active => {
      factionList.hidden = !active.length;
      for (const item of items) {
        item.dataset.active = String(active.includes(item.dataset.faction));
      }
    };
  }

  function mapGuide(config) {
    if (!config) return null;
    const line = guide.querySelector(".tour-map-guide-line");
    line.textContent = config.opening;
    const setLine = (text, labels) => {
      line.textContent = text;
      if (!labels) return;
      const detail = guide.querySelector(".tour-place-detail");
      for (const button of guide.querySelectorAll(".tour-map-places button")) {
        button.hidden = !labels.includes(button.textContent);
        if (button.hidden && button.getAttribute("aria-expanded") === "true") {
          button.setAttribute("aria-expanded", "false");
          detail.hidden = true;
        }
      }
    };
    if (guidePlaces === config.places) return setLine;
    guidePlaces = config.places;
    const detail = guide.querySelector(".tour-place-detail");
    const list = guide.querySelector(".tour-map-places");
    const buttons = config.places.map(place => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = place.label;
      button.setAttribute("aria-controls", detail.id);
      button.setAttribute("aria-expanded", "false");
      button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") !== "true";
        for (const item of buttons) item.setAttribute("aria-expanded", String(open && item === button));
        detail.querySelector("strong").textContent = place.title;
        detail.querySelector("p").textContent = place.description;
        const source = detail.querySelector("a");
        source.href = place.source[1];
        source.title = place.source[0];
        detail.hidden = !open;
      });
      return button;
    });
    detail.hidden = true;
    list.replaceChildren(...buttons);
    guide.hidden = false;
    return setLine;
  }

  function mapContext(scene, config) {
    if (!config) {
      clearContext();
      return null;
    }
    if (contextLayer?.config === config) return contextLayer.position;
    contextInk.replaceChildren();
    contextInk.toggleAttribute("data-early-polities", Boolean(config.early));
    let currentPlaces = new Set();
    let visiblePlaces;
    const visible = site => visiblePlaces ? visiblePlaces.has(site.place) : !site.earlierShape;
    const early = window.TERRITORY_VISUALS["pre-qin-foundations"].zones;
    const core = svg(contextInk,"g",{class:"tour-spring-zones"});
    if (config.labelsOnly) core.setAttribute("visibility","hidden");
    const ref = svg(contextInk,"g",{class:"tour-spring-names"});
    const entries = config.references.map(site => {
      const earlyZones = early[site.corePeriod ?? 2];
      const inherited = (site.corePeriod !== undefined || !config.territories) &&
        earlyZones.find(zone => zone.name.startsWith((site.coreName || site.name[0]) + " ·"));
      const shape = site.shape || site.earlierShape;
      const neighborAtlas = shape?.neighbor ? window.TERRITORY_NEIGHBOR_ATLAS : null;
      const neighborIndex = neighborAtlas?.slices[shape.year]?.find(index=>neighborAtlas.features[index].id===shape.id);
      const dated = shape?.neighbor ? neighborAtlas?.features[neighborIndex] :
        shape && window.TERRITORY_SHAPES[shape.year]?.find(({id})=>id===shape.id);
      const rings = dated?.rings || config.territories?.[site.place] || (inherited && [inherited.coordinates]);
      const coords = site.coords || scene.places[site.place]?.coords || [0,1].map(axis =>
        inherited.coordinates.reduce((sum,point) => sum + point[axis],0) / inherited.coordinates.length);
      const fill = site.color || inherited?.color || (site.place==="wu" ? "#b06037" : "#348169");
      const area = svg(core,rings ? "path" : "ellipse",{class:"tour-spring-zone","data-place":site.place,fill});
      if (rings) {
        area.setAttribute("d",rings.map(ring=>ring.map(([lon,lat],i)=>(i?"L":"M")+lon+","+(-lat)).join("")+"Z").join(""));
        area.setAttribute("fill-rule","evenodd");
      }
      if (config.territories || shape) {
        area.classList.add(site.corePeriod === undefined ? "tour-polity-area" : "tour-core-area");
        area.classList.toggle("is-principal",site.place===config.principal);
        area.setAttribute("stroke",fill);
        area.setAttribute("vector-effect","non-scaling-stroke");
      }
      if (config.early && rings) {
        area.classList.add("tour-early-core");
        area.setAttribute("stroke",fill);
        area.setAttribute("vector-effect","non-scaling-stroke");
      }
      if (site.approximate) {
        area.classList.add("tour-early-approximate");
        area.setAttribute("stroke",fill);
      }
      if (site.pointOnly) area.setAttribute("display","none");
      const polity = Boolean(rings);
      const group = svg(ref,"g",{class:"tour-map-reference","data-place":site.place,"data-tone":site.tone || "context",
        "data-kind":polity ? "polity" : site.approximate ? "approximate" : "place"});
      if (polity) group.style.setProperty("--tour-polity-fill",fill);
      const dot = polity ? null : svg(group,"circle",{r:3,class:"tour-reference-dot"});
      const leader = svg(group,"line",{class:"tour-reference-leader"});
      const label = svg(group,"g",{class:"tour-reference-label"});
      const paper = svg(label,"rect",{rx:3});
      const name = svg(label,"text",{x:7,y:15,class:"tour-reference-name"});
      name.textContent = site.name;
      return {site,coords,area,rings,polity,group,dot,leader,paper,label,name};
    });
    let ordered = entries;
    const position = (project,width,height,occupied,marked,canvasWidth) => {
      const [offsetX,offsetY] = project([0,0]);
      const [unitX,unitY] = project([1,-1]);
      const projected = `matrix(${unitX-offsetX} 0 0 ${unitY-offsetY} ${offsetX} ${offsetY})`;
      for (const {site,coords,area,rings,polity,group,dot,leader,label,paper,name} of ordered) {
        const [lon,lat] = coords;
        const [x,y] = project([lon,lat]);
        const shown = visible(site);
        const active = currentPlaces.has(site.place);
        area.classList.toggle("is-mentioned",active);
        if (group.classList.contains("is-mentioned") !== active) labelWidths.delete(name);
        group.classList.toggle("is-mentioned",active);
        if (rings) {
          area.setAttribute("transform",projected);
        } else {
          const [spanX,spanY] = site.span || [1.38,.86];
          const [east,north] = project([lon+spanX/2,lat+spanY/2]);
          area.setAttribute("cx",x);
          area.setAttribute("cy",y);
          area.setAttribute("rx",Math.abs(east-x));
          area.setAttribute("ry",Math.abs(north-y));
        }
        const inView = shown && x >= 6 && x < canvasWidth - 6 && y >= 5 && y < height - 18;
        group.style.display = inView ? "" : "none";
        if (!inView) continue;
        dot?.setAttribute("visibility",marked.has(site.place) ? "hidden" : "visible");
        const activeName = canvasWidth < 520 ? site.compactName || site.name : site.name;
        const periodLabel = visiblePlaces && site.periodLabel;
        const text = polity
          ? (periodLabel || site.idleLabel || site.name).split(" · ",1)[0]
          : periodLabel || (active ? activeName : site.idleLabel || site.name[0]);
        if (name.textContent !== text) {
          name.textContent = text;
          labelWidths.delete(name);
        }
        const span = Math.ceil(labelWidth(name)) + 14;
        const tall = polity ? (canvasWidth < 600 ? (config.early ? 23 : 29) : 34) : 22;
        const west = -span-10, east = 10;
        const [first,second] = site.labelSide === "left" ? [west,east] : [east,west];
        const offsets = [[first,-tall-6],[second,-tall-6],[first,9],[second,9],[-span/2,-tall-24],[-span/2,22],
          [-span/2,-tall-49],[-span/2,37],[-span/2,61]];
        if (polity) {
          offsets.unshift([-span/2,-tall/2],[-span/2,-tall-7],[-span/2,9],[first,-tall/2],[second,-tall/2]);
          offsets.push([first,-tall-36],[second,-tall-36],[first,32],[second,32]);
        }
        if (config.early) {
          offsets.push([-span/2,6],[-span/2,2],[west-35,-tall/2],[east+35,-tall/2],
            [west-32,13],[east+32,13],[west-32,-tall-12],[east+32,-tall-12]);
        }
        const candidates = offsets.map(([dx,dy])=>[Math.max(7,Math.min(width-span-7,x+dx)),
          Math.max(7,Math.min(height-tall-18,y+dy))]);
        const available = ([l,t]) => !occupied.some(([ol,ot,or,ob]) =>
          l < or && l+span > ol && t < ob && t+tall > ot);
        const onArea = ([l,t]) => area.isPointInFill(new DOMPoint(
          (l+span/2-offsetX)/(unitX-offsetX), (t+tall/2-offsetY)/(unitY-offsetY)));
        const placement = (polity && area.isPointInFill && candidates.find(box=>available(box)&&onArea(box))) ||
          candidates.find(available);
        label.setAttribute("visibility",placement ? "visible" : "hidden");
        group.setAttribute("transform",`translate(${x} ${y})`);
        if (!placement) {
          leader.setAttribute("visibility","hidden");
          continue;
        }
        const [left,top] = placement;
        const anchored = x >= left && x <= left+span && y >= top && y <= top+tall;
        leader.setAttribute("visibility",!polity || !anchored ? "visible" : "hidden");
        if (polity) {
          name.setAttribute("y",tall/2);
          name.setAttribute("dominant-baseline","central");
        }
        label.setAttribute("transform",`translate(${left-x} ${top-y})`);
        paper.setAttribute("width",span);
        paper.setAttribute("height",tall);
        leader.setAttribute("x2",Math.max(left,Math.min(left+span,x))-x);
        leader.setAttribute("y2",Math.max(top,Math.min(top+tall,y))-y);
        occupied.push([left-3,top-2,left+span+3,top+tall+2]);
      }

    };
    position.show = ids => {
      currentPlaces = new Set(ids);
      const priority = ({site,polity}) => (polity ? 2 : 0) + Number(site.place===config.principal) + 2*Number(currentPlaces.has(site.place));
      ordered = [...entries].sort((a,b) => priority(b)-priority(a));
    };
    position.territories = (places,outline,instant = false) => {
      visiblePlaces = places ? new Set(places) : null;
      for (const {site,area} of entries) {
        const shown = visible(site);
        const outlined = outline === site.place;
        area.classList.toggle("is-context-instant",instant);
        area.classList.toggle("is-context-hidden",!shown&&!outlined);
        area.classList.toggle("is-context-outline",outlined);
      }
    };
    contextLayer = {config,position};
    return position;
  }

  function storyStrip(parent, config, art, signal) {
    const height = 112;
    const strip = svg(parent,"g",{class:"tour-story-strip","data-kind":config.kind,
      role:"img",visibility:"hidden"});
    const border = svg(strip,"rect",{class:"tour-story-strip-paper",height,rx:6});
    const portraitClip = svg(strip,"clipPath",{id:"tour-story-strip-medallion"});
    svg(portraitClip,"circle",{cx:0,cy:52,r:16});
    svg(strip,"text",{class:"tour-story-strip-title",x:12,y:19}).textContent = config.title;
    const baseline = svg(strip,"path",{class:"tour-story-strip-line"});
    const progress = svg(strip,"path",{class:"tour-story-strip-progress",pathLength:1});
    const steps = config.steps.map(({name,symbol,role})=>{
      const node = svg(strip,"g",{class:"tour-story-strip-step"});
      svg(node,"circle",{class:"tour-story-strip-symbol-bg",cy:52,r:18});
      const cell = art?.roles.indexOf(role) ?? -1;
      if (cell >= 0) {
        const size = art.cellSize;
        const x = cell % art.columns * size;
        const y = Math.floor(cell / art.columns) * size;
        const medallion = svg(node,"g",{"clip-path":"url(#tour-story-strip-medallion)"});
        const crop = svg(medallion,"svg",{x:-16,y:36,width:32,height:32,
          viewBox:[x,y,size,size].join(" "),overflow:"hidden"});
        svg(crop,"image",{href:art.src,width:art.columns*size,
          height:Math.ceil(art.roles.length/art.columns)*size});
      } else {
        svg(node,"path",{class:"tour-story-strip-icon",d:symbols[symbol] || symbols.person,transform:"translate(0 52)"});
      }
      svg(node,"text",{class:"tour-story-strip-label",y:85,"text-anchor":"middle"}).textContent = name;
      return node;
    });
    const detail = svg(strip,"text",{class:"tour-story-strip-detail",x:12,y:103});
    let current = -1;
    const position = (_project,available,canvasHeight,occupied,topInset,bottomInset)=>{
      if (current < 0) return;
      const hidden = available < (config.minWidth ?? 0);
      strip.style.display = hidden ? "none" : "";
      if (hidden) return;
      const width = Math.min(350,available-20);
      const left = Math.max(10,(available-width)/2);
      const minTop = Math.max(49,topInset ?? 0);
      const end = (bottomInset ?? (canvasHeight-50))-height-8;
      const preferred = Math.max(minTop,Math.min(end,canvasHeight*.24));
      const candidates = config.topFirst ? [minTop,preferred] : [preferred,minTop];
      const top = candidates.find(y=>!occupied.some(([l,t,r,b])=>
        l<left+width+3 && left-3<r && t<y+height+3 && y-3<b)) ?? candidates[0];
      strip.setAttribute("transform",`translate(${left} ${top})`);
      border.setAttribute("width",width);
      const interval = (width-18) / steps.length;
      const start = 9 + interval/2;
      baseline.setAttribute("d",`M${start} 52h${interval*(steps.length-1)}`);
      progress.setAttribute("d",`M${start} 52h${interval*current}`);
      steps.forEach((step,index)=>step.setAttribute("transform",`translate(${start+interval*index} 0)`));
      occupied.push([left-3,top-3,left+width+3,top+height+3]);
    };
    position.set = ({step,note})=>{
      if (current !== step) {
        animate(steps[step],[{opacity:.5},{opacity:1}],{duration:360,fill:"backwards"},signal);
      }
      current = step;
      strip.removeAttribute("visibility");
      strip.dataset.step = step;
      strip.setAttribute("aria-label",config.title+"，"+config.steps[step].name+"，"+note);
      detail.textContent = note;
      steps.forEach((node,index)=>node.dataset.state = index===step ? "current" : index<step ? "seen" : "upcoming");
    };
    return position;
  }

  function portraitCell(parent,art,role,x,y,width) {
    const size = art.cellSize;
    const cell = art.roles.indexOf(role);
    const rows = Math.ceil(art.roles.length / art.columns);
    const left = (cell % art.columns) * size;
    const top = Math.floor(cell / art.columns) * size;
    const crop = svg(parent,"svg",{x,y,width,height:width,viewBox:[left,top,size,size].join(" "),overflow:"hidden"});
    return svg(crop,"image",{width:art.columns*size,height:rows*size});
  }

  function character(parent, leaders, site, action, art, signal) {
    const width = action.cardWidth ?? 126, height = 44;
    const mark = svg(parent,"g",{
      class:"tour-character","data-person":action.name,"data-role":action.role,
      "data-place":action.place,visibility:"hidden",
    });
    svg(mark,"title").textContent = [action.name,site.name,action.detail,art.caption ?? "AI 生成示意"].join(" · ");
    const tether = svg(leaders,"path",{class:"tour-character-tether","data-role":action.role,visibility:"hidden"});
    const pin = svg(mark,"circle",{class:"tour-character-pin",r:5});
    const card = svg(mark,"g");
    const paper = svg(card,"rect",{class:"tour-character-paper",width,height,rx:4});
    svg(card,"circle",{class:"tour-character-ground",cx:24,cy:22,r:17});
    const portrait = portraitCell(card,art,action.role,5,3,38);
    const name = svg(card,"text",{class:"tour-character-name",x:47,y:19});
    name.textContent = action.name;
    svg(card,"text",{class:"tour-character-detail",x:47,y:34}).textContent = action.detail;
    const invisible = () => {
      mark.setAttribute("visibility","hidden");
      tether.setAttribute("visibility","hidden");
      return false;
    };
    return {
      mark,
      remove() {
        mark.remove();
        tether.remove();
      },
      position(project,available,mapHeight,occupied,allowed) {
        if (!allowed || mark.dataset.retired === "true") return invisible();
        const [x,y] = project(site.coords);
        if (x < 7 || x > available-7 || y < 7 || y > mapHeight-16) return invisible();
        function fit(w,h) {
          const options = [
            [-w/2,-h-25],[16,-h-8],[-w-16,-h-8],[16,16],[-w-16,16],[-w/2,27],
            [24,-h/2],[-w-24,-h/2],[-w/2,-h-50],[-w/2,50],
            [-w-20,-h-45],[24,-h-45],[-w/2,-h-82],
          ];
          if (available < 400) {
            for (const [,,,bottom] of occupied) {
              if (bottom < y-55 && bottom > y-215) options.push([-w/2,bottom+3-y]);
            }
          }
          return options.map(([dx,dy])=>[Math.max(7,Math.min(available-w-7,x+dx)),y+dy])
            .find(([l,t])=>t >= 8 && t+h <= mapHeight-22 && !occupied.some(([ol,ot,or,ob])=>
              l-3 < or && l+w+3 > ol && t-3 < ob && t+h+3 > ot));
        }
        const scale = available < 400 ? .88 : 1;
        let w = width*scale, h = height*scale;
        let slot = fit(w,h);
        const compact = !slot && scale < 1;
        if (compact) {
          w = (42+action.name.length*14)*scale;
          h = 32*scale;
          slot = fit(w,h);
        }
        if (!slot) return invisible();
        const [l,t] = slot;
        mark.classList.toggle("tour-character-compact",compact);
        paper.setAttribute("width",w/scale);
        paper.setAttribute("height",h/scale);
        name.setAttribute("x",compact ? 34 : 47);
        name.setAttribute("y",compact ? 21 : 19);
        card.setAttribute("transform","translate("+l+" "+t+") scale("+scale+")");
        pin.setAttribute("cx",x);
        pin.setAttribute("cy",y);
        tether.setAttribute("d","M"+x+","+y+"L"+
          Math.max(l+4,Math.min(l+w-4,x))+","+Math.max(t,Math.min(t+h,y)));
        if (mark.getAttribute("visibility") === "hidden") {
          mark.removeAttribute("visibility");
          tether.removeAttribute("visibility");
          if (!portrait.hasAttribute("href")) {
            portrait.setAttribute("href",art.src);
            animate(card,[{opacity:0},{opacity:1}],{duration:260},signal);
          }
        }
        occupied.push([l-3,t-3,l+w+3,t+h+3]);
        return true;
      },
    };
  }

  function render(scene, shot, story, atlas, signal, schedule = () => 0, clock = () => null, steer = () => {}, interaction = {}) {
    ink.append(svgDefs);
    for (const id of ["tour-scene-arrow","tour-march-arrow","tour-return-arrow","tour-survivors-arrow","tour-pan-yellow-arrow","tour-pan-huai-arrow","tour-pan-canal-arrow","tour-shu-arrow","tour-civilian-arrow",
      "tour-poet-li-arrow","tour-poet-du-arrow","tour-poet-gao-arrow","tour-poet-yong-arrow","tour-tang-move-arrow","tour-tang-retreat-arrow",
      "tour-mawei-south-arrow","tour-mawei-north-arrow","tour-capital-tang-arrow","tour-capital-allies-arrow"]) {
      const arrow = svg(svgDefs, "marker", {
        id, viewBox: "0 0 10 10", refX: 13, refY: 5,
        markerWidth: 4, markerHeight: 4, orient: "auto",
      });
      svg(arrow, "path", {d:"M0,0 L10,5 L0,10 Z",class:"tour-scene-arrowhead"});
    }
    const land = svg(ink,"g"), lines = svg(ink,"g"), routeLabels = svg(ink,"g");
    const castLeaders = shot.characterArt && svg(ink,"g");
    const points = svg(ink,"g");
    const updates = [], sites = [], captions = [], timedPassages = [], channels = [];
    if (shot.localRelief) {
      const {file,bounds:[west,south,east,north]} = shot.localRelief;
      const relief = svg(land,"image",{href:file,class:"tour-local-relief",preserveAspectRatio:"none","aria-hidden":"true"});
      updates.push(project => {
        const [x,y] = project([west,north]);
        const [right,bottom] = project([east,south]);
        relief.setAttribute("x",x);
        relief.setAttribute("y",y);
        relief.setAttribute("width",Math.max(0,right-x));
        relief.setAttribute("height",Math.max(0,bottom-y));
      });
    }
    if (shot.waterDetail) {
      const {rings,landRings,citySchematic}=shot.waterDetail;
      if (citySchematic) svg(land,"rect",{width:"100%",height:"100%",class:"tour-city-schematic-ground"});
      const layers = [[rings,"tour-local-water"]];
      if (landRings) layers.push([landRings,"tour-local-coast"]);
      const shapes = layers.map(([polygons,className]) => svg(land,"path",{
        class:className, "fill-rule":"evenodd",
        d:polygons.map(ring=>ring.map(([lon,lat],i)=>(i?"L":"M")+lon+","+(-lat)).join("")+"Z").join(""),
      }));
      updates.push(project=>{
        const [x,y]=project([0,0]);
        const [east,south]=project([1,-1]);
        const matrix="matrix("+(east-x)+" 0 0 "+(south-y)+" "+x+" "+y+")";
        for (const shape of shapes) shape.setAttribute("transform",matrix);
      });
    }
    for (const coordinates of shot.waterways || []) {
      updates.push(riverFeature(land,{coordinates,place:"chengdu-waterways"},signal));
    }
    const planParts = new Map();
    if (shot.cityPlan) {
      const plan=svg(land,"g",{class:"tour-city-plan","aria-hidden":"true"});
      for (const {part,outline,paths=[outline],open,hidden} of shot.cityPlan) {
        const shape=svg(plan,"path",{"data-part":part,...(hidden && {"data-look":"hidden"})});
        planParts.set(part,shape);
        updates.push(project=>{
          const d=paths.map(line=>line.map(point=>project(point).join(",")).join("L")+(open?"":"Z"));
          shape.setAttribute("d","M"+d.join("M"));
        });
      }
    }
    const castLayer = shot.characterArt && svg(ink,"g",{class:"tour-character-layer"});
    const characters = new Map();
    const marked = new Set();
    const strongholds = new Map(), fields = new Map(), fleets = new Map();
    let tally, chain, textile, riverWorks, farms, palace;
    const withdrawals = [];
    const transfers = [];
    let activeCity;
    let focus, shelter, choices, mapViewport, illustration, cottage, literaryStage;
    const mapStages = shot.mapStages;
    const stageRoute = mapStages && svg(lines,"g");
    let stageRouteCoords, updateStageRoute;
    let chosenStage;
    const setBeat = stageBeats(mapStages || shot.stageBeats, mapStages && (stage => {
      chosenStage = stage;
      showStage(stage);
      interaction.selectStage?.(stage);
    }));
    const guideLine = mapGuide(shot.mapGuide);
    const showFactions = factionLegend(shot.factions);
    const cityPins = new Map();
    const strip = shot.storyStrip && storyStrip(points,shot.storyStrip,shot.characterArt,signal);
    const geographic = mapContext(scene,shot.contextMap);
    geographic?.territories(shot.initialTerritories,undefined,true);
    geographic?.show([]);
    if (shot.caption) {
      note.textContent = shot.caption;
      const attribution = shot.mapAttribution ?? shot.waterDetail?.source;
      if (attribution) {
        const [title,url]=attribution;
        const link=document.createElement("a");
        link.textContent=shot.mapAttribution ? title : "ESA 水域";
        link.title=title;
        link.href=url;
        link.target="_blank";
        link.rel="noopener";
        note.append(shot.mapAttribution ? document.createElement("br") : " · ",link);
      }
      note.hidden = false;
    }
    function showStage(stage, instant = false) {
      geographic?.territories(stage.places, undefined, instant);
      geographic?.show(stage.highlight);
      setBeat(stage.beat);
      guideLine?.(stage.guidance, stage.links);
      note.textContent = stage.caption;
      note.hidden = false;
      if (stage.focus) {
        focus ??= sceneFocus(points,scene,signal);
        focus.set(stage.focus);
      }
      stageRoute.replaceChildren();
      stageRouteCoords = stage.route?.map(id => scene.places[id].coords);
      updateStageRoute = stageRouteCoords && line(stageRoute,stageRouteCoords,
        {type:"route",approximate:true,arrow:true,tone:"dispatch",steady:Boolean(chosenStage)},signal);
    }
    if (mapStages) showStage(mapStages[0], true);
    const timedStages = (interaction.narrated && mapStages ? mapStages.slice(1) : [])
      .map(stage => ({...stage,type:"map-stage"}));
    const actions = [...timedStages,...shot.actions].flatMap(action => action.type !== "stronghold" ? [action] : [action,
      ...Object.entries(action.states || Object.fromEntries(
        ["siege","hold","exhausted","ending"].filter(state=>action[state]).map(state=>[state,action[state]])))
        .map(([state,timing])=>({...timing,type:"stronghold-state",place:action.place,state})),
    ]);
    const pending = actions.map(action => ({action, time:schedule(action)})).sort((a,b) => a.time-b.time);
    const retirements = [];
    let custodyCaption;
    let next = 0;
    function apply({action,time}) {
      setBeat?.(action.beat);
      const actionClock = () => {
        const elapsed = clock();
        return elapsed == null ? null : elapsed - time;
      };
      if (action.view) {
        steer(action.compactView && ink.clientWidth < 500 ? action.compactView : action.view);
        geographic?.show([]);
      }
      if (action.guidance) guideLine?.(action.guidance);
      if (action.type === "visit-pins") {
        interaction.visitPins?.();
      } else if (action.type === "city-plan-state") {
        for (const [part,look] of Object.entries(action.parts)) {
          const shape=planParts.get(part);
          if (shape) shape.dataset.look=look;
        }
      } else if (action.type === "map-stage") {
        if (!chosenStage) showStage(action);
      } else if (action.type === "orientation") {
        geographic?.show(action.places);
      } else if (action.type === "territory-context") {
        geographic?.territories(action.places,action.outline);
        geographic?.show(action.highlight || action.places || []);
        if (action.caption) note.textContent = action.caption;
      } else if (action.type === "story-strip") {
        strip?.set(action);
      } else if (action.type === "journey-inset") {
        illustration?.panel.remove();
        illustration=overseasJourney(points,action.atlas ?? shot.insetAtlas,scene.places,action,signal,actionClock,shot.characterArt);
      } else if (action.type === "journey-inset-close") {
        illustration?.panel.remove();
        illustration=null;
      } else if (action.type === "wang-fu-text") {
        illustration?.panel.remove();
        illustration=wangFuText(points,action,signal);
      } else if (action.type === "huangzhou-work") {
        illustration?.panel.remove();
        illustration=huangzhouWork(points,action,signal);
      } else if (action.type === "jinshi-folio") {
        illustration?.panel.remove();
        illustration=action.state==="close" ? null : jinshiFolio(points,action.state,signal);
      } else if (["liang-zhu-visual","shen-garden-visual","shi-er-visual","yu-jie-visual","bayan-visual","zheng-sixiao-visual","xie-fangde-visual","zhao-mengfu-visual","dou-e-visual","deng-letter-visual","anqing-visual","land-deed-visual","beijing-defense-visual","longchang-visual","xiangji-visual","yang-jisheng-visual","taizhou-visual","hai-rui-visual","zhang-juzheng-visual","ge-cheng-visual","xu-guangqi-visual","liaodong-refugees-visual","qin-liangyu-visual","zhou-shunchang-visual","xiong-tingbi-visual","zuo-guangdou-visual","ningyuan-visual","she-guardian-visual","song-yingxing-visual","lu-xiangsheng-visual","wu-youxing-visual","chongzhen-visual","yangzhou-visual","jiading-visual","gu-yanwu-visual","xia-wanchun-visual","li-dingguo-visual","zeelandia-visual","huang-zongxi-visual","liu-rushi-visual","zhang-huangyan-visual","nalan-lushi-visual","cao-xueqin-visual","chen-yun-visual","xie-hailu-visual","lin-zexu-visual","zhenjiang-refugee-visual","wei-yuan-visual","wu-xun-visual","yuanmingyuan-visual","shi-dakai-visual","guo-songtao-visual","zuogong-willow-visual","western-campaign-visual","iron-tears-visual","chinese-exclusion-visual","zhennan-visual","zuo-baogui-visual","deng-shichang-visual","taiwan-1895-visual","dasheng-visual","weihai-visual","tan-sitong-visual","guangxu-visual","jingzhang-visual","qiu-jin-visual","qiaopi-visual","wu-liande-visual","angel-island-visual","shen-shou-visual","wang-guowei-visual","ji-hongchang-visual","fang-zhimin-visual","zhao-yiman-visual","burma-road-visual","sichuan-army-visual","sihang-visual","album-visual","tengxian-visual","eight-women-visual","chen-huaimin-visual","lu-zuofu-visual","taierzhuang-visual","nanqiao-visual","jingyu-visual","zizhong-visual","langya-visual","henan-famine-visual","zuo-quan-visual","jizhong-visual","dai-anlan-visual","chang-shuhong-visual","wen-yiduo-visual","liu-hulan-visual","dong-cart-visual","jiang-letter-visual","abing-visual","qian-letter-visual","tomb-keepers-visual","yang-qiu-visual","liang-city-visual","shangganling-visual","tang-feifan-visual","duguima-visual","canal-forest-visual","yu-min-visual","jiao-yulou-visual","yu-you-ren-visual","yuan-longping-visual","third-front-visual","guo-yonghuai-visual","tangshan-earthquake-visual","liu-gaokao-visual","chen-typesetting-visual","rural-teacher-visual","wang-shunyou-visual","kaishan-island-visual","huang-xuhua-visual","nan-rendong-visual","wang-wei-visual","sun-zhigang-visual","jia-yi-visual","tiying-visual","nanyuan-visual"].includes(action.type)) {
        literaryStage?.remove();
        literaryStage=action.state==="close" ? null : window.drawTourLiteraryStage({parent:points,visual:action,site:scene.places[action.place],
          svg,animate,signal,clock:actionClock,quote:shot.quote?.text,
          clearPoints:[...(action.avoidPlaces||[]).map(key=>scene.places[key].coords),...(action.routeClearance||[])]});
        literaryStage?.advance();
      } else if (action.type === "movable-type") {
        illustration?.panel.remove();
        illustration=movableTypeDemo(points,action.step,signal);
      } else if (action.type === "survey-demo") {
        illustration?.panel.remove();
        illustration=surveyDemo(points,action.step,signal,actionClock);
      } else if (action.type === "character" && castLayer) {
        const slot = action.slot ?? action.place;
        characters.get(slot)?.remove();
        characters.delete(slot);
        const person = character(castLayer, castLeaders, scene.places[action.place], action, action.art ?? shot.characterArt, signal);
        characters.set(slot,person);
        if (action.until) retirements.push({node:person.mark,at:schedule({cue:action.until,fallback:action.untilAt})});
      } else if (action.type === "river-feature") {
        updates.push(riverFeature(land,action,signal));
        if (action.label !== false) {
          marked.add(action.place);
          sites.push(place(points,scene.places[action.place],{...action,symbol:"label"},0,signal));
        }
      } else if (action.type === "landmark-outline") {
        const outline = svg(land,"path",{class:"tour-landmark-outline","aria-hidden":"true"});
        updates.push(project => {
          outline.setAttribute("d",action.coordinates.map((point,index) =>
            (index ? "L" : "M")+project(point).join(",")).join("")+"Z");
        });
      } else if (action.type === "local-passage") {
        const layer = svg(points,"g");
        retirements.push({node:layer,at:schedule({cue:action.until,fallback:action.untilAt})});
        const passage = gatePassage(layer,scene.places[action.place],signal,action,actionClock);
        captions.push(passage);
        if (passage.advance) timedPassages.push(passage.advance);
      } else if (action.type === "cottage-weather") {
        if (!cottage) {
          cottage = cottageWeather(points,scene.places[action.place]);
          timedPassages.push(cottage.advance);
        }
        cottage.set(action,actionClock);
      } else if (action.type === "household-work") {
        const layer = svg(points,"g");
        retirements.push({node:layer,at:schedule({cue:action.until,fallback:action.untilAt})});
        const work = householdWork(layer,scene.places[action.place],action,actionClock);
        captions.push(work);
        timedPassages.push(work.advance);
      } else if (action.type === "evidence") {
        const layer = action.until ? svg(points,"g") : points;
        if (action.until) retirements.push({node:layer,at:schedule({cue:action.until,fallback:action.untilAt})});
        const layout = evidence(layer, action, scene.places[action.place], signal);
        captions.push((...args) => {
          if (layer.dataset.retired !== "true") layout(...args);
        });
      } else if (action.type === "faction-focus") {
        showFactions?.(action.parties);
      } else if (action.type === "city-control") {
        let pin = cityPins.get(action.place);
        if (!pin) {
          pin = place(points,scene.places[action.place],action,0,signal);
          pin.mark.classList.add("tour-city-control");
          pin.mark.dataset.city = action.place;
          cityPins.set(action.place,pin);
          marked.add(action.place);
          sites.push(pin);
        }
        if (shot.prioritizeCityLabels) activeCity = pin.mark;
        pin.mark.dataset.faction = action.owner;
        pin.label.textContent = action.label;
        labelWidths.delete(pin.label);
      } else if (action.type === "focus-clear") {
        focus?.clear();
      } else if (action.type === "focus") {
        focus ??= sceneFocus(points,scene,signal);
        focus.set(action);
      } else if (action.type === "textile-process" || action.type === "textile-sharing") {
        textile ??= textilePanel(points,scene.places[action.place]);
        const began=performance.now();
        textile.set(action.step,()=>actionClock() ?? performance.now()-began);
      } else if (action.type === "river-works") {
        riverWorks ??= window.createTourPanRiverStage(points,{svg,motion});
        const began=performance.now();
        riverWorks.state(action.state,scene.places[action.place],()=>actionClock() ?? performance.now()-began);
      } else if (action.type === "letter-plan") {
        choices ??= letterPlan(points,scene.places[action.place],signal);
        choices.set(action.state);
      } else if (action.type === "border-shelter") {
        shelter ??= borderShelter(points,scene.places[action.place],signal);
        shelter.set(action.state);
      } else if (action.type === "stronghold") {
        const hill=action.layout==="hill-refuge";
        const draw=hill ? hillRefuge : stronghold;
        const city = draw(points,scene.places[action.place],action,signal);
        strongholds.set(action.place,city);
        (hill || ["ravine","double-wall"].includes(action.layout) ? captions : updates).push(city);
      } else if (action.type === "stronghold-state") {
        strongholds.get(action.place)?.state(action.state,action.caption);
      } else if (action.type === "stronghold-clear") {
        strongholds.get(action.place)?.remove?.();
        strongholds.delete(action.place);
      } else if (action.type === "fleet") {
        fleets.set(action.place,navalFormation(points,scene.places[action.place],action));
      } else if (action.type === "fleet-state") {
        fleets.get(action.place)?.state(action.state,action.caption);
      } else if (action.type === "field-plot") {
        const plot = fieldPlot(land,scene.places[action.place]);
        fields.set(action.place,plot);
        updates.push(plot);
      } else if (action.type === "field-state") {
        fields.get(action.place)?.state(action.state);
      } else if (action.type === "palace-sequence") {
        palace ??= palaceSequence(points,scene.places[action.place],action,signal);
        palace.set(action.step);
      } else if (action.type === "river-farms") {
        farms ??= riverFarms(points,scene.places[action.place],signal);
        farms.set(action.state);
      } else if (action.type === "split-lodging") {
        captions.push(splitLodging(points,scene.places[action.place],signal));
      } else if (action.type === "person-chain") {
        chain ??= personChain(points,scene.places[action.place],action.rows,signal);
        chain.set(action.active);
      } else if (action.type === "person-chain-clear") {
        chain?.remove();
        chain = undefined;
      } else if (action.type === "tally") {
        tally ??= garrisonTally(points,scene,action.total,signal,action.perDot);
        tally.set(action);
      } else if (action.type === "tally-clear") {
        tally?.clear();
      } else if (action.type === "battle-direction") {
        // Display offsets around the documented site show orientation only.
        const layer = svg(lines,"g",{class:"tour-battle-direction","data-place":action.place});
        if (action.until) retirements.push({node:layer,at:schedule({cue:action.until,fallback:action.untilAt})});
        const draw = line(layer,action.vectors,{...action,type:"bearing"},signal,false,actionClock);
        const anchor = scene.places[action.place].coords;
        updates.push((project,width) => {
          const [x,y] = project(anchor);
          const scale = width < 500 ? .69 : 1;
          draw(([dx,dy]) => [x+dx*scale,y+dy*scale]);
        });
      } else if (action.type === "actor") {
        const layer = action.until ? svg(points,"g") : points;
        if (action.until) retirements.push({node:layer,at:schedule({cue:action.until,fallback:action.untilAt})});
        updates.push(actor(layer, action, scene.places[action.place], signal));
      } else if (action.type === "light") {
        action.places.forEach((id, index) => {
          marked.add(id);
          sites.push(place(points, scene.places[id], action, index, signal));
        });
      } else if (action.type === "route" || action.type === "break" || action.type === "bearing") {
        const routeLayer = action.until ? svg(lines,"g") : lines;
        const end = action.until ? schedule({cue:action.until,cueOffset:action.untilOffset,fallback:action.untilAt}) : null;
        if (end != null) retirements.push({node:routeLayer,at:end});
        let directionPath;
        (action.paths || []).forEach((path, index) => {
          const geometry = routeGeometry(scene,path,action.riverTrack);
          if (index===0) directionPath=geometry;
          if (action.via && !index && interaction.narrated) {
            const arrivals = path.flatMap((id,index)=>{
              const cue=action.via[id];
              return cue ? [{index,at:schedule({cue})-time+320}] : [];
            });
            if (arrivals.at(-1)?.index===path.length-1 && arrivals.every((stop,i)=>stop.at>(arrivals[i-1]?.at ?? 0))) {
              action={...action,arrivals};
            }
          }
          if (action.channelClearance) channels.push({routeLayer,geometry,padding:action.channelClearance,continuous:!!action.via});
          if (action.type === "break") {
            for (let i = 1; i < geometry.length; i++) {
              updates.push(line(routeLayer, geometry.slice(i-1,i+1), {...action, delay:(i-1)*240}, signal));
            }
          } else updates.push(line(routeLayer, geometry, index && !action.allPaths ? {...action, traveler:null} : action,
            signal, false, actionClock));
        });
        for (const path of action.remaining || []) updates.push(line(routeLayer, path.map(id => scene.places[id].coords), action, signal, true));
        for (const id of action.rings || []) updates.push(encircle(routeLayer, scene.places[id].coords, action, signal));
        if (action.direction && action.paths?.length) {
          const captionLayer = svg(routeLabels,"g");
          if (end != null) retirements.push({node:captionLayer,at:end});
          if (action.tone === "custody") {
            if (custodyCaption) {
              custodyCaption.dataset.retired = "true";
              custodyCaption.style.display = "none";
            }
            custodyCaption = captionLayer;
          }
          captions.push(routeDirection(captionLayer,directionPath,action,signal));
        }
      } else if (action.type === "note") {
        note.textContent = action.text;
        note.hidden = false;
      } else if (action.type === "shade") {
        shade.style.opacity = action.opacity;
        shade.hidden = false;
        animate(shade, [{ opacity: 0 }, { opacity: action.opacity }], { duration: 440 }, signal);
      } else if (action.type === "float") {
        const spokenQuote = shot.quote ?? story?.quote;
        const text = action.voice ? spokenQuote?.text : action.text;
        if (!text) return;
        quote.textContent = action.voice ? "「" + text + "」" : text;
        const attribution=action.attribution || (action.voice && spokenQuote?.by);
        if (attribution) {
          const cite = document.createElement("cite");
          cite.textContent = attribution;
          quote.append(cite);
        }
        quote.hidden = false;
        if(action.until)retirements.push({node:quote,at:schedule({cue:action.until,fallback:action.untilAt})});
        animate(quote, [
          { opacity: 0, transform: "translate(-50%, 9px)" },
          { opacity: 1, transform: "translate(-50%, 0)" },
        ], { duration: 520, delay: 280, fill: "backwards" }, signal);
        if (action.hold) animate(quote, [
          { boxShadow: "0 4px 22px #debf8340" }, { boxShadow: "0 4px 22px #1728235c" },
        ], { duration: action.hold, delay: 800 }, signal);
        if (action.repeat) animate(quote, [
          { opacity: .25 }, { opacity: 1, offset: .34 }, { opacity: .75 },
        ], { duration: 680, delay: 800, iterations: action.repeat }, signal);
      } else if (action.type === "transfer-polity") {
        transfers.push(action);
        transferPolity(action,atlas,signal);
        const former = factionList.querySelector('[data-faction="'+action.former+'"]');
        if (former) {
          former.textContent = action.formerLabel;
          former.dataset.former = "true";
        }
        showFactions?.([action.owner]);
      } else if (action.type === "recede") {
        if (!action.from) withdrawals.push(action);
        territory(action, shot, atlas, signal, () => mapViewport);
      }
    }
    const position = (project,width,height,storyPoints,mapScale) => {
      updateStageRoute?.(project);
      for (const update of updates) update(project,width,height);
      illustration?.position(project,width,height);
      const locations = sites.map(site => ({ ...site, xy: project(site.site.coords) }));
      const pad = storyPoints ? 8 : 5;
      const occupied = [...(storyPoints || []),...locations.map(({xy:[x,y]})=>[x-pad,y-pad,x+pad,y+pad])];
      if (stageRouteCoords) {
        const [[x1,y1],[x2,y2]] = stageRouteCoords.map(project);
        occupied.push([Math.min(x1,x2)-5,Math.min(y1,y2)-5,Math.max(x1,x2)+5,Math.max(y1,y2)+5]);
      }
      if (shot.factions) locations.sort((a,b) => Number(b.mark.classList.contains("tour-city-control")) -
        Number(a.mark.classList.contains("tour-city-control")));
      const rail = shot.roomForEraRail ? document.getElementById("tour-era-rail") : null;
      const labelArea = rail && !rail.hidden ? Math.max(width * .6, width - rail.offsetWidth - 15) : width;
      const topInset = shot.factions && !factionList.hidden ? factionList.offsetTop + factionList.offsetHeight + 8 :
        rail && !beatList?.hidden ? beatList.offsetTop + beatList.offsetHeight + 8 : undefined;
      let bottomInset;
      if (rail) {
        const origin = ink.getBoundingClientRect();
        const spokenOverlay = quote.hidden ? subtitle : quote;
        for (const element of [note,factionList,guide,spokenOverlay,locator,mapToolbar,materialTrigger,illustration?.panel,...(beatList?.children || [])]) {
          if (!element || element.hidden) continue;
          const rect = element.getBoundingClientRect();
          if (element === spokenOverlay && shot.mapGuide) bottomInset = rect.top - origin.top;
          occupied.push([rect.left - origin.left - 4,rect.top - origin.top - 3,
            rect.right - origin.left + 4,rect.bottom - origin.top + 3]);
        }
      }
      for (const fleet of fleets.values()) fleet(project,labelArea,height,occupied);
      const literaryTop=Math.max(topInset ?? 0,note.hidden ? 0 : note.offsetTop+note.offsetHeight+7);
      literaryStage?.position(project,labelArea,height,occupied,literaryTop,bottomInset);
      strip?.(project,labelArea,height,occupied,topInset,bottomInset);
      textile?.(project,labelArea,height,occupied,topInset,bottomInset);
      riverWorks?.(project,labelArea,height,occupied,literaryTop,bottomInset);
      farms?.(project,labelArea,height,occupied,topInset,bottomInset);
      if (!shot.prioritizeCityLabels) palace?.(project,labelArea,height,occupied,topInset,bottomInset);
      focus?.(project,labelArea,height,occupied,topInset,bottomInset);
      shelter?.(project,labelArea,height,occupied,topInset,bottomInset);
      choices?.(project,labelArea,height,occupied,topInset,bottomInset);
      tally?.(project,labelArea,height,occupied,topInset,bottomInset);
      chain?.(project,labelArea,height,occupied,topInset,bottomInset);
      // Keep ship, port labels and portraits separate, even on the short return leg.
      for (const {routeLayer,geometry,padding,continuous} of channels) {
        if (routeLayer.dataset.retired==="true") continue;
        let last;
        for(const point of geometry) {
          const [x,y]=project(point);
          if(last && Math.hypot(x-last[0],y-last[1])<6) continue;
          if (last && continuous) {
            // Protect the entire lane occupied by a lorry, including between distant towns.
            const steps=Math.min(100,Math.ceil(Math.hypot(x-last[0],y-last[1])/padding));
            for(let i=1;i<steps;i++){
              const a=last[0]+(x-last[0])*i/steps,b=last[1]+(y-last[1])*i/steps;
              occupied.push([a-padding,b-14,a+padding,b+9]);
            }
          }
          last=[x,y];
          occupied.push([x-padding,y-padding-2,x+padding,y+padding-5]);
        }
      }
      const placeLabel = ({mark,label,leader,site,extent,area,xy:[x,y]}) => {
        mark.setAttribute("transform", "translate(" + x + " " + y + ")");
        if (area) {
          const [[left,bottom],[right,top]] = [extent.slice(0,2),extent.slice(2)].map(project);
          area.setAttribute("rx",(right-left)/2);
          area.setAttribute("ry",(bottom-top)/2);
        }
        if (label) {
          const visible = x >= 0 && x <= width && y >= 0 && y <= height;
          if (visible) labelPosition(label,leader,x,y,labelArea,height,occupied,site.labelSide);
          else {
            label.setAttribute("visibility","hidden");
            leader.setAttribute("visibility","hidden");
          }
        }
      };
      cottage?.(project,labelArea,height,occupied,topInset,bottomInset,width);
      const current = activeCity && locations.find(({mark})=>mark===activeCity);
      if (current) placeLabel(current);
      if (shot.prioritizeCityLabels) palace?.(project,labelArea,height,occupied,topInset,bottomInset);
      for (const caption of captions) caption(project,labelArea,height,occupied,topInset,bottomInset,width);
      geographic?.(project,labelArea,height,occupied,marked,width);
      for (const location of locations) {
        if (location !== current) placeLabel(location);
      }
      if (characters.size) {
        const detail = !mapScale.full && mapScale.kmPer45px < 340 && width >= 320 && height >= 275;
        let shown = 0;
        const limit = width < 580 ? 2 : 3;
        for (const person of [...characters.values()].reverse()) {
          if (person.position(project,labelArea,height,occupied,detail && shown < limit)) shown++;
        }
      }
    };
    position.advance = time => {
      const before = next;
      while (next < pending.length && pending[next].time <= time) apply(pending[next++]);
      literaryStage?.advance();
      textile?.advance();
      riverWorks?.advance();
      for (const advance of timedPassages) advance();
      let retired = false;
      for (const item of retirements) {
        if (!item.done && time >= item.at) {
          item.done = true;
          retired = true;
          if (item.node === quote) quote.hidden = true;
          else {
            item.node.dataset.retired = "true";
            item.node.style.opacity = 0;
            // Seeking across several cues must not flash all expired routes at once.
            const remaining = 350 - Math.max(0, time - item.at);
            if (remaining > 0) animate(item.node,[{opacity:remaining/350},{opacity:0}],{duration:remaining},signal);
          }
        }
      }
      return before !== next || retired;
    };
    position.pending = () => next < pending.length || retirements.some(item=>!item.done) || literaryStage?.pending() || textile?.pending() || riverWorks?.pending();
    position.syncViewport = (view,preview) => {
      mapViewport = view;
      const map = comparison.hidden ? null : comparison.querySelector(".territory-embed-live");
      if (map) window.setTerritoryViewport(map,view,true);
      if (!preview) {
        for (const action of withdrawals) territory({...action,settled:true},shot,atlas,signal);
        for (const action of transfers) transferPolity(action,atlas,signal);
      }
    };
    position.setTerritories = places => {
      geographic?.territories(places);
      geographic?.show([]);
    };
    position.showControlChange = ({chapter,years}) => {
      const areas = window.TERRITORY_EARLY_CHANGES?.[chapter]?.[years];
      if (areas?.length) updates.push(controlChange(land,areas,signal));
    };
    position.advance(0);
    return position;
  }

  window.HUAXIA_TOUR_SCENES = { clear, render };
})();
