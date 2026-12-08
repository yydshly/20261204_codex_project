(() => {
  const ns = "http://www.w3.org/2000/svg";
  const ink = document.getElementById("tour-scene");
  const contextInk = document.getElementById("tour-map-context");
  const note = document.getElementById("tour-map-note");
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

  function line(group, points, action, signal, remaining = false, clock = () => null) {
    const dashed = action.approximate || remaining;
    const line = svg(group, "path", {
      class: "tour-scene-route" + (dashed ? " is-approximate" : "") + (action.water ? " is-water" : "") + (action.type === "bearing" ? " is-bearing" : ""),
      "data-tone": action.tone || "default",
    });
    if (action.arrow) line.setAttribute("marker-end",
      "url(#" + ({march:"tour-march-arrow",planned:"tour-march-arrow",dispatch:"tour-march-arrow",
        supply:"tour-return-arrow",envoy:"tour-return-arrow",survivors:"tour-survivors-arrow",
        "pan-yellow":"tour-pan-yellow-arrow","pan-huai":"tour-pan-huai-arrow","pan-canal":"tour-pan-canal-arrow"}[action.tone] || "tour-scene-arrow") + ")");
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
    if (action.traveler && !motion.matches && !remaining) travelers(group, line, action, signal, clock);
    return project => {
      const coords = points.map(project);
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
    const icon = svg(chip,"path",{class:"tour-direction-icon",d:"M-5 0H6M2 -4L6 0L2 4"});
    const text = svg(chip,"text",{class:"tour-direction-text",x:27,y:16});
    text.textContent = action.direction;
    animate(chip,[{opacity:0},{opacity:1}],{duration:350,fill:"backwards"},signal);
    return (project,available,height,occupied) => {
      if (parent.dataset.retired==="true") return;
      const points = path.map(project);
      const [startX,startY] = points[0];
      const [lastX,lastY] = points.at(-1);
      const legAngle = Math.atan2(lastY-startY,lastX-startX)*180/Math.PI;
      const possible = points.slice(1).flatMap(([x,y],i)=>{
        const [fromX,fromY] = points[i];
        const dx=x-fromX,dy=y-fromY;
        return [.5,.28,.72].map(t=>({x:fromX+t*dx,y:fromY+t*dy,angle:Math.atan2(dy,dx)*180/Math.PI}));
      });
      const width = Math.ceil(labelWidth(text))+34;
      let placement;
      let anchor;
      for (const point of possible) {
        const {x,y} = point;
        if (x < 10 || x >= available-9 || y < 22 || y >= height-45) continue;
        const candidates = [[x-width/2,y-42],[x-width/2,y+12],[x+13,y-31],[x-width-13,y+7],
          [x-width/2,y-62],[x-width-15,y-12],[x+15,y-12]]
          .map(([left,top])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(8,Math.min(height-30,top))]);
        placement = candidates.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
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
    oar: "M-8 8L3 -3M0 -6L7 -10L10 -7L6 0ZM-10 0q3 2 6 0m-8 4q3 2 6 0",
    cart: "M-11 4H9L7-3H-8L-11 4ZM-7 5a2 2 0 1 0 .01 0m10 0a2 2 0 1 0 .01 0M7-3l5-3M-5-4l2-4h5l2 4",
    tablet: "M-5,-10h10l2,2v16l-2,2h-10l-2,-2v-16zM-3,-5h5m-5,5h6m-6,5h4",
    ding: "M-9,-4H9L7,3Q0,7 -7,3ZM-6,-4V-9H-3V-4 M3,-4V-9H6V-4 M-5,4L-6,9 M0,5V10 M5,4L6,9",
    garment: "M-4,-9l-7,4l3,7l4,-2v9h8v-9l4,2l3,-7l-7,-4zM-4,-9q4,6 8,0",
    coin: "M0,-8a8,8 0 1,0 .01,0M-2,-2h4v4h-4z",
    star: "M0,-9L2,-2L9,0L2,2L0,9L-2,2L-9,0L-2,-2Z",
    person: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0 M-1,0L-5,5 M-1,0L4,5 M0,-4L5,-1",
    fort: "M-9,6V-3H-6V-7H-2V-3H2V-7H6V-3H9V6ZM-2,6V3A2,2 0 0 1 2,3V6",
    pass: "M-10,5L-5,-5L-1,2L4,-8L10,5 M-1,2V8",
    staff: "M-1,8L3,-8 M3,-8C-6,-9 -7,-4 -4,-2 M3,-6C-4,-7 -5,-3 -2,-1",
    letter: "M-8,-5H8V5H-8ZM-8,-5L0,1L8,-5",
    medical: "M-8,-6H8V6H-8ZM0,-3V3M-3,0H3",
    wave: "M-11,1H-5L-2,-6L2,6L5,1H11",
    survey: "M-8,5H8M-7,2L-4,-3L0,0L4,-6L8,2M-1,8H1",
    stele: "M-8,8H8M-6,6V-5Q0,-11 6,-5V6ZM-2,-3H2M-2,0H2M-2,3H2",
    book: "M0,-4Q-5,-8 -10,-5V5Q-5,3 0,7Q5,3 10,5V-5Q5,-8 0,-4V7",
    pen: "M-10 8H9M-7 4L4-8Q7-10 9-7L-3 4L-8 6Z M2-5L5-2",
    custody: "M-8 8V-4Q0-11 8-4V8ZM-4-5V8M0-7V8M4-5V8M-8 2H8",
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
    rail: "M-11,4H11 M-8,3V-3H-2V-8H5V3H9 M-5,4a2,2 0 1,0 .01,0 M5,4a2,2 0 1,0 .01,0",
    hammer: "M-10 7L1 -4 M-7 9L4 -2 M-4 -6L0 -10L10 0L6 4Z",
    flute: "M-9 6L6 -9L9 -6L-6 9ZM-4 2l.4 .4m4-5 .4 .4m4-5 .4 .4",
    music: "M-10,4Q0,8 10,4L8,-2H-8Z M-5,0H5 M-6,2H6 M-7,4H7",
    soldier: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0L-5,6 M-1,0L4,5 M0,-4L6,-2 M6,-10V6",
    official: "M-6 -6H6M-3 -6V-9H3V-6M-2 -5V-3Q0 -1 2 -3V-5M-3 0-7 6H7L3 0ZM0 0V6",
    resident: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0L-5,6 M-1,0L4,5 M-1,-4L-5,-2 M-8,-5H-4V1H-8Z",
    rider: "M-11,4L-9,-2L1,-1L5,-7L9,-5L7,1L4,3L6,8 M-6,3L-7,8 M-3,-4L-2,-8L1,-9 M-2,-8L3,-4",
    direction: "M-5,-4L1,0L-5,4 M0,-4L6,0L0,4",
  };

  function travelers(group, route, action, signal, clock) {
    const kind = action.traveler;
    const shapes = {refugees:["cart","resident","person"],party:["resident","person"],family:["person","resident","resident"],column:["soldier","resident"],garrison:["soldier","soldier","soldier"],escort:["soldier","person","soldier"],cargo:["chest"],supply:["letter","grain","resident"]}[kind] || [kind];
    const count = kind === "boat" ? 3 : shapes.length;
    const figures = Array.from({ length: count }, (_, index) => {
      const symbol = shapes[index % shapes.length];
      const item = svg(group, "g", {class:"tour-route-traveler","data-travel":kind,"data-symbol":symbol,"data-tone":action.tone});
      svg(item, "path", {d:symbols[symbol],"stroke-linecap":"round","stroke-linejoin":"round"});
      return item;
    });
    const start = performance.now();
    let handle, path, length;
    function follow(now) {
      if (signal.aborted) return;
      const elapsed = Math.max(0, clock() ?? now - start);
      const progress = Math.min(1, elapsed / (action.travelMs || (kind === "letter" ? 2050 : 3200)));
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

  function insetFrame(parent, title, type) {
    const panel = svg(parent,"svg",{
      class:"tour-illustration","data-illustration":type,viewBox:"0 0 360 158",x:12,y:49,
      width:360,height:158,
    });
    svg(panel,"rect",{class:"tour-illustration-paper",x:1,y:1,width:358,height:156,rx:6});
    svg(panel,"text",{class:"tour-illustration-title",x:12,y:23}).textContent=title;
    const position = (_,width) => {
      const size=Math.min(432,width-(width<=550?124:26));
      panel.setAttribute("width",size);
      panel.setAttribute("height",size*158/360);
    };
    return {panel,position};
  }

  function overseasJourney(parent, atlas, places, action, signal, clock) {
    const inset=insetFrame(parent,action.title,"overseas");
    const {panel}=inset;
    panel.dataset.journey=action.from+"/"+action.to;
    const [west,south,east,north]=atlas.bounds;
    const projection=([lon,lat])=>[10+(lon-west)*340/(east-west),140-(lat-south)*98/(north-south)];
    svg(panel,"rect",{class:"tour-illustration-sea",x:10,y:42,width:340,height:98,rx:3});
    svg(panel,"path",{class:"tour-illustration-land",d:atlas.land,"fill-rule":"evenodd"});
    const endpoints=[places[action.from],places[action.to]];
    line(panel,endpoints.map(site=>site.coords),{
      type:"route",tone:action.tone||"dispatch",arc:true,lift:27,compact:true,
      approximate:true,arrow:true,traveler:action.traveler,travelMs:action.travelMs,
    },signal,false,clock)(projection);
    for (const site of endpoints) {
      const [x,y]=projection(site.coords);
      svg(panel,"circle",{class:"tour-illustration-pin",cx:x,cy:y,r:3.7});
      svg(panel,"text",{class:"tour-illustration-label",x,y:y+16,"text-anchor":x>280?"end":"start"}).textContent=site.name;
    }
    svg(panel,"text",{class:"tour-illustration-caption",x:12,y:151}).textContent="往返方向示意 · 底图 Natural Earth";
    return inset;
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


  function stronghold(parent, site, action, signal) {
    const group = svg(parent,"g",{class:"tour-stronghold","data-state":"garrison","data-layout":action.layout});
    svg(group,"ellipse",{class:"tour-stronghold-ring",rx:83,ry:54,pathLength:1});
    const city = svg(group,"g",{class:"tour-stronghold-city"});
    svg(city,"path",{class:"tour-stronghold-ground",d:"M-68 21 -56 -27 -32 -41 43 -39 62 -23 68 20 45 40 -51 38 Z"});

    const walled = action.layout === "walled-city";
    const tether = walled ? svg(parent,"path",{class:"tour-stronghold-tether"}) : null;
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
    const caption = svg(group,"text",{class:"tour-stronghold-caption",x:0,y:75,"text-anchor":"middle"});
    caption.textContent = action.caption || "伊州 · 唐军驻守";
    const overview = (action.layout === "mountain" || walled) && ink.closest(".tour-stage")?.dataset.overview === "true";
    if (overview) caption.style.fontSize = "18px";
    const position = (project,width,height,occupied) => {
      const [x,y] = project(site.coords);
      const scale = (width >= 600 ? 1.36 : 1) * (overview ? .64 : 1);
      const top = y - (walled ? 52 * scale : 0);
      group.setAttribute("transform",`translate(${x} ${top}) scale(${scale})`);
      tether?.setAttribute("d",`M${x} ${y}V${top+38*scale}`);
      if (occupied) occupied.push([x-85*scale,top-54*scale,x+85*scale,top+78*scale]);
    };
    position.state = (state,label) => {
      group.dataset.state = state;
      if (state === "siege" || state === "waterCut") animate(group.firstChild,[{strokeDashoffset:1,opacity:0},{strokeDashoffset:0,opacity:1}],
        {duration:870,fill:"backwards"},signal);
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
    if (label) label.textContent = site.name;
    const finalOpacity = state === "off" ? .16 : state === "dim" ? .34 : 1;
    animate(state === "on" ? mark : bulb, state === "on" ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: finalOpacity }], {
      duration: state === "on" ? 370 : 600, delay: (action.delay || 0) + (action.stagger || 0) * index, fill: "backwards",
    }, signal);
    return { mark, label, leader, site, extent, area:extent ? bulb.firstElementChild : null };
  }

  function labelPosition(label, leader, x, y, width, height, occupied, labelSide) {
    const length = labelWidth(label) + 4;
    const west = [[-11 - length, -9], [-11 - length, 16]];
    const east = [[11, -9], [11, 16]];
    const offsets = (labelSide === "left" ? [...west,...east] : [...east,...west])
      .concat([[-length / 2,-14],[-length / 2,23],[11,-31],[11,39]]);
    for (const [dx, dy] of offsets) {
      const left = Math.max(5, Math.min(width - length - 5, x + dx));
      const top = y + dy - 11;
      if (top < 6 || top + 13 > height - 20 ||
          occupied.some(([l, t, r, b]) => left < r && left + length > l && top < b && top + 13 > t)) continue;
      label.setAttribute("x", left - x);
      label.setAttribute("y", dy);
      occupied.push([left - 2, top - 2, left + length + 2, top + 15]);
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
    let site;
    const position = (project,available,canvasHeight,occupied,topInset,bottomInset) => {
      if (!site) return;
      const [x,y] = project(site.coords);
      const minTop = topInset ?? 40;
      const maxTop = Math.max(minTop,Math.min(canvasHeight-height-12,(bottomInset ?? canvasHeight)-height-12));
      const candidates = [[x-width/2,y-height-20],[x+16,y-height/2],[x-width-16,y-height/2],[x-width/2,y+16]]
        .map(([left,top])=>[Math.max(8,Math.min(available-width-8,left)),Math.max(minTop,Math.min(maxTop,top))]);
      const [left,top] = candidates.find(([l,t])=>!occupied.some(([ol,ot,or,ob])=>
        l < or && l+width > ol && t < ob && t+height > ot)) || candidates[0];
      group.setAttribute("transform",`translate(${x} ${y})`);
      panel.setAttribute("transform",`translate(${left-x} ${top-y})`);
      tether.setAttribute("x2",Math.max(left+7,Math.min(left+width-7,x))-x);
      tether.setAttribute("y2",Math.max(top+6,Math.min(top+height-6,y))-y);
      occupied.push([left-3,top-3,left+width+3,top+height+3]);
    };
    position.set = action => {
      site = scene.places[action.place];
      group.removeAttribute("display");
      group.dataset.count = action.count;
      label.textContent = action.label;
      count.textContent = action.count+" 人";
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
    const items = rows.map(({name,event},index)=>{
      const row = svg(panel,"g",{class:"tour-chain-row",transform:`translate(0 ${6+index*rowHeight})`});
      svg(row,"rect",{class:"tour-chain-band",x:26,y:2,width:184,height:26,rx:3});
      svg(row,"circle",{class:"tour-chain-dot",cx:16,cy:15,r:4});
      svg(row,"text",{class:"tour-chain-name",x:34,y:20}).textContent=name;
      svg(row,"text",{class:"tour-chain-event",x:95,y:20}).textContent=event;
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
    return position;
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

  function gatePassage(parent, site, signal) {
    const panel = svg(parent,"g",{class:"tour-gate-passage"});
    svg(panel,"rect",{width:164,height:55,rx:4,class:"tour-gate-paper"});
    svg(panel,"path",{d:"M27 22H136m-5-4 5 4-5 4",class:"tour-gate-way"});
    for (const [x,name] of [[21,"南门"],[143,"北门"]]) {
      svg(panel,"path",{d:symbols.fort,transform:`translate(${x} 20) scale(.65)`,class:"tour-gate-icon"});
      svg(panel,"text",{x,y:43,"text-anchor":"middle"}).textContent = name;
    }
    const timber = svg(panel,"g",{class:"tour-gate-timber"});
    svg(timber,"path",{d:"M36 22h15m-13-3v6m11-6v6"});
    if (motion.matches) timber.setAttribute("transform","translate(80 0)");
    else animate(timber,[{translate:"0 0"},{translate:"80px 0"}],
      {duration:1450,fill:"forwards",easing:"ease-in-out"},signal);
    return (project,width,height,occupied) => {
      if (parent.style.opacity === "0") return;
      const [x,y] = project(site.coords);
      const align = value => Math.max(8,Math.min(width-172,value));
      const choices = [[align(x-82),y+24],[align(x-82),y-155],[align(x-186),y-22]];
      const [left,top] = choices.find(([l,t])=>t>=8&&t+55<height-22&&!occupied.some(([ol,ot,or,ob])=>
        l<or&&l+164>ol&&t<ob&&t+55>ot)) || choices[0];
      panel.setAttribute("transform",`translate(${left} ${Math.max(8,Math.min(top,height-78))})`);
      occupied.push([left,top,left+164,top+55]);
    };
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
      const rings = shape
        ? window.TERRITORY_SHAPES[shape.year].find(({id})=>id===shape.id).rings
        : config.territories?.[site.place] || (inherited && [inherited.coordinates]);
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

  function riverSection(layer, site, signal) {
    const group = svg(layer,"g",{class:"tour-river-section",role:"img"});
    svg(group,"rect",{class:"tour-river-section-paper",width:324,height:137,rx:6});
    const title=svg(group,"text",{x:13,y:21,class:"tour-river-section-title"});
    const detail=svg(group,"text",{x:13,y:124,class:"tour-river-section-caption"});
    const path=(className,d)=>svg(group,"path",{class:className,d});
    path("tour-river-section-earth","M18 90H100L126 106H198L224 90H306");
    path("tour-river-section-water","M110 91H214L198 105H126Z");
    path("tour-river-section-flood","M54 64H270V90H224L198 105H126L100 90H54Z");
    path("tour-river-section-near","M95 90l8-21 10 21m98 0 10-21 8 21");
    path("tour-river-section-far","M39 90l10-45 12 45m202 0 12-45 10 45");
    path("tour-river-section-level","M112 96h100");
    path("tour-river-section-level tour-river-section-high-level","M57 64H267");
    const words = [
      [49,38,"遥堤","far"],[103,56,"缕堤","near"],[162,85,"黄河主槽","main"],[221,56,"缕堤","near"],[275,38,"遥堤","far"],
    ];
    for (const [x,y,text,kind] of words) {
      svg(group,"text",{x,y,"text-anchor":"middle","data-bank":kind}).textContent=text;
    }
    const copy={
      near:["平水时 · 缕堤把水收在主槽","目标是借较急的水流冲刷泥沙。"],
      far:["近堤之外 · 再筑遥堤","两层堤之间给涨水留出余地。"],
      high:["水超过近堤 · 遥堤挡外溢","示意水位变化，未按工程尺度绘制。"],
    };
    const position=(project,width,height,occupied,topInset,bottomInset)=>{
      if (ink.closest(".tour-stage")?.dataset.overview==="true") return;
      const [x,y]=project(site.coords);
      const scale=Math.min(1,(width-25)/324);
      const w=324*scale,h=137*scale;
      const top=Math.min(height-h-20,Math.max(76,topInset ?? 62));
      const bottom=Math.max(top,(bottomInset ?? height-108)-h-12);
      const left=Math.max(14,Math.min(width-w-11,x-w*.55));
      const upper=Math.max(top,Math.min(bottom,y-h-34));
      group.setAttribute("transform",`translate(${left} ${upper}) scale(${scale})`);
      occupied.push([left-4,upper-4,left+w+4,upper+h+4]);
    };
    position.state=state=>{
      const [heading,caption]=copy[state];
      title.textContent=heading;
      detail.textContent=caption;
      group.dataset.state=state;
      group.setAttribute("aria-label",heading+"。"+caption);
      animate(group,[{opacity:.36},{opacity:1}],{duration:460,fill:"backwards"},signal);
    };
    return position;
  }

  function render(scene, shot, story, atlas, signal, schedule = () => 0, clock = () => null, steer = () => {}, interaction = {}) {
    ink.append(svgDefs);
    for (const id of ["tour-scene-arrow","tour-march-arrow","tour-return-arrow","tour-survivors-arrow","tour-pan-yellow-arrow","tour-pan-huai-arrow","tour-pan-canal-arrow"]) {
      const arrow = svg(svgDefs, "marker", {
        id, viewBox: "0 0 10 10", refX: 13, refY: 5,
        markerWidth: 4, markerHeight: 4, orient: "auto",
      });
      svg(arrow, "path", {d:"M0,0 L10,5 L0,10 Z",class:"tour-scene-arrowhead"});
    }
    const land = svg(ink,"g"), lines = svg(ink,"g"), points = svg(ink,"g");
    const updates = [], sites = [], captions = [];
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
    const marked = new Set();
    const strongholds = new Map(), fields = new Map(), fleets = new Map();
    let tally, chain, textile, riverWorks;
    const withdrawals = [];
    let focus, shelter, choices, mapViewport, illustration;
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
    const geographic = mapContext(scene,shot.contextMap);
    geographic?.territories(shot.initialTerritories,undefined,true);
    geographic?.show([]);
    if (shot.caption) {
      note.textContent = shot.caption;
      if(shot.waterDetail?.source){
        const [title,url]=shot.waterDetail.source;
        const link=document.createElement("a");
        link.textContent="ESA 水域";
        link.title=title;
        link.href=url;
        link.target="_blank";
        link.rel="noopener";
        note.append(" · ",link);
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
        steer(action.view);
        geographic?.show([]);
      }
      if (action.guidance) guideLine?.(action.guidance);
      if (action.type === "visit-pins") {
        interaction.visitPins?.();
      } else if (action.type === "map-stage") {
        if (!chosenStage) showStage(action);
      } else if (action.type === "orientation") {
        geographic?.show(action.places);
      } else if (action.type === "territory-context") {
        geographic?.territories(action.places,action.outline);
        geographic?.show(action.highlight || action.places || []);
        if (action.caption) note.textContent = action.caption;
      } else if (action.type === "journey-inset") {
        illustration?.panel.remove();
        illustration=overseasJourney(points,shot.insetAtlas,scene.places,action,signal,actionClock);
      } else if (action.type === "survey-demo") {
        illustration?.panel.remove();
        illustration=surveyDemo(points,action.step,signal,actionClock);
      } else if (action.type === "river-feature") {
        updates.push(riverFeature(land,action,signal));
        marked.add(action.place);
        sites.push(place(points,scene.places[action.place],{...action,symbol:"label"},0,signal));
      } else if (action.type === "local-passage") {
        const layer = svg(points,"g");
        retirements.push({node:layer,at:schedule({cue:action.until,fallback:action.untilAt})});
        captions.push(gatePassage(layer,scene.places[action.place],signal));
      } else if (action.type === "evidence") {
        const layer = action.until ? svg(points,"g") : points;
        if (action.until) retirements.push({node:layer,at:schedule({cue:action.until,fallback:action.untilAt})});
        const layout = evidence(layer, action, scene.places[action.place], signal);
        captions.push((...args) => {
          if (layer.dataset.retired !== "true") layout(...args);
        });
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
        riverWorks ??= riverSection(points,scene.places[action.place],signal);
        riverWorks.state(action.state);
      } else if (action.type === "letter-plan") {
        choices ??= letterPlan(points,scene.places[action.place],signal);
        choices.set(action.state);
      } else if (action.type === "border-shelter") {
        shelter ??= borderShelter(points,scene.places[action.place],signal);
        shelter.set(action.state);
      } else if (action.type === "stronghold") {
        const city = stronghold(points,scene.places[action.place],action,signal);
        strongholds.set(action.place,city);
        (action.layout === "ravine" ? captions : updates).push(city);
      } else if (action.type === "stronghold-state") {
        strongholds.get(action.place)?.state(action.state,action.caption);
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
      } else if (action.type === "person-chain") {
        chain ??= personChain(points,scene.places[action.place],action.rows,signal);
        chain.set(action.active);
      } else if (action.type === "tally") {
        tally ??= garrisonTally(points,scene,action.total,signal,action.perDot);
        tally.set(action);
      } else if (action.type === "tally-clear") {
        tally?.clear();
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
        if (action.until) retirements.push({
          node:routeLayer, at:schedule({cue:action.until,cueOffset:action.untilOffset,fallback:action.untilAt}),
        });
        (action.paths || []).forEach((path, index) => {
          const geometry = path.map(id => scene.places[id].coords);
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
          let captionLayer = routeLayer;
          if (action.tone === "custody") {
            if (custodyCaption) {
              custodyCaption.dataset.retired = "true";
              custodyCaption.style.display = "none";
            }
            custodyCaption = captionLayer = svg(routeLayer,"g");
          }
          captions.push(routeDirection(captionLayer,action.paths[0].map(id=>scene.places[id].coords),action,signal));
        }
      } else if (action.type === "note") {
        note.textContent = action.text;
        note.hidden = false;
      } else if (action.type === "shade") {
        shade.style.opacity = action.opacity;
        shade.hidden = false;
        animate(shade, [{ opacity: 0 }, { opacity: action.opacity }], { duration: 440 }, signal);
      } else if (action.type === "float") {
        const text = action.voice ? story?.quote?.text : action.text;
        if (!text) return;
        quote.textContent = action.voice ? "「" + text + "」" : text;
        const attribution=action.attribution || (action.voice && story.quote.by);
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
      } else if (action.type === "recede") {
        if (!action.from) withdrawals.push(action);
        territory(action, shot, atlas, signal, () => mapViewport);
      }
    }
    const position = (project,width,height,storyPoints) => {
      updateStageRoute?.(project);
      for (const update of updates) update(project,width,height);
      illustration?.position(project,width);
      const locations = sites.map(site => ({ ...site, xy: project(site.site.coords) }));
      const pad = storyPoints ? 8 : 5;
      const occupied = [...(storyPoints || []),...locations.map(({xy:[x,y]})=>[x-pad,y-pad,x+pad,y+pad])];
      if (stageRouteCoords) {
        const [[x1,y1],[x2,y2]] = stageRouteCoords.map(project);
        occupied.push([Math.min(x1,x2)-5,Math.min(y1,y2)-5,Math.max(x1,x2)+5,Math.max(y1,y2)+5]);
      }
      const rail = shot.roomForEraRail ? document.getElementById("tour-era-rail") : null;
      const labelArea = rail && !rail.hidden ? Math.max(width * .6, width - rail.offsetWidth - 15) : width;
      const topInset = rail && !beatList?.hidden ? beatList.offsetTop + beatList.offsetHeight + 8 : undefined;
      let bottomInset;
      if (rail) {
        const origin = ink.getBoundingClientRect();
        const spokenOverlay = quote.hidden ? subtitle : quote;
        for (const element of [note,guide,spokenOverlay,locator,mapToolbar,materialTrigger,illustration?.panel,...(beatList?.children || [])]) {
          if (!element || element.hidden) continue;
          const rect = element.getBoundingClientRect();
          if (element === spokenOverlay && shot.mapGuide) bottomInset = rect.top - origin.top;
          occupied.push([rect.left - origin.left - 4,rect.top - origin.top - 3,
            rect.right - origin.left + 4,rect.bottom - origin.top + 3]);
        }
      }
      for (const fleet of fleets.values()) fleet(project,labelArea,height,occupied);
      textile?.(project,labelArea,height,occupied,topInset,bottomInset);
      riverWorks?.(project,labelArea,height,occupied,topInset,bottomInset);
      focus?.(project,labelArea,height,occupied,topInset,bottomInset);
      shelter?.(project,labelArea,height,occupied,topInset,bottomInset);
      choices?.(project,labelArea,height,occupied,topInset,bottomInset);
      tally?.(project,labelArea,height,occupied,topInset,bottomInset);
      chain?.(project,labelArea,height,occupied,topInset,bottomInset);
      for (const caption of captions) caption(project,labelArea,height,occupied);
      geographic?.(project,labelArea,height,occupied,marked,width);
      for (const {mark,label,leader,site,extent,area,xy:[x,y]} of locations) {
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
      }
    };
    position.advance = time => {
      const before = next;
      while (next < pending.length && pending[next].time <= time) apply(pending[next++]);
      textile?.advance();
      let retired = false;
      for (const item of retirements) {
        if (!item.done && time >= item.at) {
          item.done = true;
          retired = true;
          if (item.node === quote) quote.hidden = true;
          else {
            item.node.dataset.retired = "true";
            item.node.style.opacity = 0;
            animate(item.node,[{opacity:1},{opacity:0}],{duration:350},signal);
          }
        }
      }
      return before !== next || retired;
    };
    position.pending = () => next < pending.length || retirements.some(item=>!item.done) || textile?.pending();
    position.syncViewport = (view,preview) => {
      mapViewport = view;
      const map = comparison.hidden ? null : comparison.querySelector(".territory-embed-live");
      if (map) window.setTerritoryViewport(map,view,true);
      if (!preview) for (const action of withdrawals) territory({...action,settled:true},shot,atlas,signal);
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
