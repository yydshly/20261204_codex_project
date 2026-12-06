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
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const svgDefs = document.createElementNS(ns, "defs");
  let pathId = 0;
  let guidePlaces;
  let locatorRegion;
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
    contextLayer = null;
    hide(locator);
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
    const [west,south,east,north] = action.bounds;
    const within = ([lon,lat]) => lon >= west && lon <= east && lat >= south && lat <= north;
    const river = window.GEO_BASE.rivers.find(({name,path}) => name === action.river && path.some(within));
    const centre = river?.path.filter(within) || [];
    const bank = action.westBank ? centre.map(([lon,lat])=>[lon-action.westBank,lat]).reverse() : [];
    const outline = [...centre,...bank];
    const path = svg(parent,"path",{class:bank.length ? "tour-river-bank" : "tour-river-guide",
      "data-feature":action.place});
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
      class: "tour-scene-route" + (dashed ? " is-approximate" : "") + (action.water ? " is-water" : ""),
      "data-tone": action.tone || "default",
    });
    if (action.arrow) line.setAttribute("marker-end",
      "url(#" + ({march:"tour-march-arrow",planned:"tour-march-arrow",dispatch:"tour-march-arrow",
        supply:"tour-return-arrow"}[action.tone] || "tour-scene-arrow") + ")");
    let maskLine;
    if (action.type === "route" && !action.steady && !motion.matches) {
      const id = "tour-route-reveal-" + ++pathId;
      const mask = svg(svgDefs, "mask", { id, maskUnits: "userSpaceOnUse", x: "-100%", y: "-100%", width: "300%", height: "300%" });
      maskLine = svg(mask, "path", {
        pathLength: 1, fill: "none", stroke: "white", "stroke-width": action.compact ? 14 : 20,
        "stroke-dasharray": "1 1",
      });
      line.setAttribute("mask", "url(#" + id + ")");
      animate(maskLine, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 820, easing: "ease-out", fill: "backwards" }, signal);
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

  const symbols = {
    person: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0 M-1,0L-5,5 M-1,0L4,5 M0,-4L5,-1",
    fort: "M-9,6V-3H-6V-7H-2V-3H2V-7H6V-3H9V6ZM-2,6V3A2,2 0 0 1 2,3V6",
    pass: "M-10,5L-5,-5L-1,2L4,-8L10,5 M-1,2V8",
    staff: "M-1,8L3,-8 M3,-8C-6,-9 -7,-4 -4,-2 M3,-6C-4,-7 -5,-3 -2,-1",
    letter: "M-8,-5H8V5H-8ZM-8,-5L0,1L8,-5",
    stele: "M-8,8H8M-6,6V-5Q0,-11 6,-5V6ZM-2,-3H2M-2,0H2M-2,3H2",
    book: "M0,-4Q-5,-8 -10,-5V5Q-5,3 0,7Q5,3 10,5V-5Q5,-8 0,-4V7",
    grain: "M-4,-6H4L2,-2Q7,0 7,5Q0,9 -7,5Q-7,0 -2,-2ZM-3,-1H3",
    loom: "M-9,7V-7H9V7 M-9,3H9 M-5,-6V3 M0,-6V3 M5,-6V3 M-7,7H7",
    house: "M-10,-2L0,-9L10,-2 M-7,-3V7H7V-3 M-2,7V2H2V7",
    water: "M-10,-3Q-7,-6 -4,-3T2,-3T8,-3 M-10,3Q-7,0 -4,3T2,3T8,3",
    bowl: "M-9,0H9Q6,9 0,8Q-6,9 -9,0 M-3,-3Q-5,-5 -3,-8 M3,-3Q1,-5 3,-8",
    chest: "M-9,-6H9V6H-9ZM-9,-2H9 M-4,-6V6 M4,-6V6 M-2,-2H2V2H-2Z",
    boat: "M-12,2Q-5,5 11,0L6,7H-7Z M0,1V-9 M0,-8L7,-1H0",
    jug: "M-4,-7H4 M-3,-6V-3Q-8,2 -6,7H6Q8,2 3,-3V-6 M5,-1Q11,-1 8,5",
    rail: "M-11,4H11 M-8,3V-3H-2V-8H5V3H9 M-5,4a2,2 0 1,0 .01,0 M5,4a2,2 0 1,0 .01,0",
    music: "M-10,4Q0,8 10,4L8,-2H-8Z M-5,0H5 M-6,2H6 M-7,4H7",
    soldier: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0L-5,6 M-1,0L4,5 M0,-4L6,-2 M6,-10V6",
    official: "M-6 -6H6M-3 -6V-9H3V-6M-2 -5V-3Q0 -1 2 -3V-5M-3 0-7 6H7L3 0ZM0 0V6",
    resident: "M0,-9a2.4,2.4 0 1,0 .01,0 M0,-5L-1,0L-5,6 M-1,0L4,5 M-1,-4L-5,-2 M-8,-5H-4V1H-8Z",
    rider: "M-11,4L-9,-2L1,-1L5,-7L9,-5L7,1L4,3L6,8 M-6,3L-7,8 M-3,-4L-2,-8L1,-9 M-2,-8L3,-4",
    direction: "M-5,-4L1,0L-5,4 M0,-4L6,0L0,4",
  };

  function travelers(group, route, action, signal, clock) {
    const kind = action.traveler;
    const shapes = {party:["resident","person"],column:["soldier","resident"],garrison:["soldier","soldier","soldier"],cargo:["chest"],supply:["letter","grain","resident"]}[kind] || [kind];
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
          const bob = kind === "direction" ? 0 : Math.sin(elapsed / (kind === "boat" ? 190 : 95) - i) * (kind === "boat" ? 1 : 1.8);
          item.setAttribute("transform", "translate(" + x + " " + (y + bob - 3) + ")");
          item.style.opacity = Math.min(1, run * 15, (1 - progress) * 12);
        });
      }
      if (progress < 1) handle = requestAnimationFrame(follow);
      else figures.forEach(item => item.remove());
    }
    handle = requestAnimationFrame(follow);
    signal.addEventListener("abort", () => cancelAnimationFrame(handle), { once: true });
  }

  function stronghold(parent, site, action, signal) {
    const group = svg(parent,"g",{class:"tour-stronghold","data-state":"garrison"});
    svg(group,"ellipse",{class:"tour-stronghold-ring",rx:83,ry:54,pathLength:1});
    const city = svg(group,"g",{class:"tour-stronghold-city"});
    svg(city,"path",{class:"tour-stronghold-ground",d:"M-68 21 -56 -27 -32 -41 43 -39 62 -23 68 20 45 40 -51 38 Z"});
    svg(city,"path",{class:"tour-stronghold-wall",d:"M-49 -23 -40 -31 41 -31 49 -23 49 23 42 30 13 30 13 22 40 22 40 -22 -41 -22 -41 22 -13 22 -13 30 -42 30 -49 23 Z"});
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
    caption.textContent = "伊州 · 唐军驻守";
    const position = (project,width) => {
      const [x,y] = project(site.coords);
      const scale = width >= 600 ? 1.36 : 1;
      group.setAttribute("transform",`translate(${x} ${y}) scale(${scale})`);
    };
    position.state = state => {
      group.dataset.state = state;
      if (state === "siege") animate(group.firstChild,[{strokeDashoffset:1,opacity:0},{strokeDashoffset:0,opacity:1}],
        {duration:870,fill:"backwards"},signal);
      caption.textContent = {siege:"伊州 · 城外招降",hold:"袁光庭 · 拒降固守",exhausted:"伊州 · 粮尽兵竭",ending:"袁光庭死于伊州"}[state];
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
      svg(bulb, "ellipse", { rx: 25, ry: 14, class: "tour-scene-region" });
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
    return { mark, label, leader, site };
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
    const tether = svg(mark,"line",{class:"tour-scene-focus-tether",x1:0,y1:-16});
    const card = svg(mark,"g",{class:"tour-scene-focus-card"});
    const paper = svg(card,"rect",{class:"tour-scene-focus-paper",rx:5,height:58});
    const title = svg(card,"text",{class:"tour-scene-focus-title",x:13,y:23});
    const detail = svg(card,"text",{class:"tour-scene-focus-detail",x:13,y:43});
    let site;
    const position = (project,width,height,occupied,topInset,bottomInset) => {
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
      const candidates = [preferred,[x-span-27,y-33],[x+27,y-33],[x-span/2,y-115],[x-span/2,y+38]]
        .map(([left,top]) => clamp(left,top));
      const [left,top] = candidates.find(([l,t]) => !occupied.some(([ol,ot,or,ob]) =>
        l < or && l + span > ol && t < ob && t + 58 > ot)) || candidates[0];
      card.setAttribute("transform",`translate(${left-x} ${top-y})`);
      paper.setAttribute("width",span);
      tether.setAttribute("x2",Math.max(left+6,Math.min(left+span-6,x))-x);
      tether.setAttribute("y2",top+58-y);
      occupied.push([left-4,top-4,left+span+4,top+62],[x-17,y-17,x+17,y+17]);
    };
    position.set = action => {
      site = scene.places[action.place];
      mark.dataset.beat = action.beat;
      mark.dataset.tone = action.tone || "ink";
      icon.setAttribute("d",symbols[action.symbol]);
      title.textContent = action.title;
      detail.textContent = action.detail;
      labelWidths.delete(title);
      labelWidths.delete(detail);
      animate(card,[{opacity:.45,translate:"0 4px"},{opacity:1,translate:"0 0"}],{duration:300},signal);
    };
    return position;
  }

  function stageBeats(entries) {
    if (!entries?.length || !beatList) return null;
    const items = new Map();
    for (const {beat, title, detail} of entries) {
      const entry = document.createElement("li");
      entry.dataset.beat = beat;
      const label = document.createElement("strong");
      const caption = document.createElement("span");
      label.textContent = title;
      caption.textContent = detail;
      entry.append(label, caption);
      items.set(beat, entry);
    }
    beatList.replaceChildren(...items.values());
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

  function mapGuide(config) {
    if (!config) return null;
    const line = guide.querySelector(".tour-map-guide-line");
    line.textContent = config.opening;
    const setLine = text => { line.textContent = text; };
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

  function showLocator(config, scene) {
    if (locatorRegion !== config.region) {
      const map = locator.querySelector("svg");
      const outline = project => window.TERRITORY_MODERN_REFERENCE.map(({coordinates,closed}) =>
        coordinates.map((point,i)=>(i?"L":"M")+project(point).map(value=>value.toFixed(2)).join(",")).join("")+
        (closed?"Z":"")).join("");
      map.replaceChildren();
      const national = svg(map,"g",{class:"tour-locator-national"});
      const local = svg(map,"g",{class:"tour-locator-local"});
      const country = ([lon,lat]) => [5+(lon-73)*1.22,4+(54-lat)*1.28];
      const [west,south,east,north] = config.region;
      const [x,y] = country([west,north]);
      const [right,bottom] = country([east,south]);
      svg(national,"path",{class:"tour-locator-outline",d:outline(country)});
      svg(national,"rect",{class:"tour-locator-frame",x,y,width:right-x,height:bottom-y,rx:1});

      const region = ([lon,lat]) => [12+(lon-west)*60/(east-west),7+(north-lat)*42/(north-south)];
      svg(local,"path",{class:"tour-locator-outline",d:outline(region)});
      const shifts = {luoyi:[9,4],jin:[-8,-6],chu:[-9,1],qi:[8,-3],wu:[9,-4],yue:[9,7]};
      for (const site of config.references) {
        const [px,py] = region(scene.places[site.place].coords);
        const [dx,dy] = site.locatorOffset || shifts[site.place];
        const mark = svg(local,"g",{class:"tour-locator-polity","data-place":site.place,"data-tone":site.tone});
        svg(mark,"line",{x1:px,y1:py,x2:px+dx*.64,y2:py+dy*.64});
        svg(mark,"circle",{cx:px,cy:py,r:1.45});
        svg(mark,"text",{x:px+dx,y:py+dy,"text-anchor":"middle","dominant-baseline":"central"}).textContent = site.name[0];
      }
      locatorRegion = config.region;
      delete locator.dataset.mode;
    }
    locator.hidden = false;
  }

  function mapContext(scene, config) {
    if (!config) {
      clearContext();
      return null;
    }
    if (contextLayer?.config === config) return contextLayer.position;
    contextInk.replaceChildren();
    showLocator(config,scene);
    let currentPlaces = new Set();
    let visiblePlaces;
    const locatorPlaces = locator.querySelectorAll(".tour-locator-polity");
    const visible = site => visiblePlaces ? visiblePlaces.has(site.place) : !site.earlierShape;
    const early = config.territories ? [] : window.TERRITORY_VISUALS["pre-qin-foundations"].zones[2];
    const core = svg(contextInk,"g",{class:"tour-spring-zones"});
    const ref = svg(contextInk,"g",{class:"tour-spring-names"});
    const entries = config.references.map(site => {
      const inherited = early.find(zone=>zone.name.startsWith(site.name.slice(0,1)+" ·"));
      const rings = site.earlierShape
        ? window.TERRITORY_SHAPES[site.earlierShape.year].find(({id})=>id===site.earlierShape.id).rings
        : config.territories?.[site.place] || (inherited && [inherited.coordinates]);
      const fill = site.color || inherited?.color || (site.place==="wu" ? "#b06037" : "#348169");
      const area = svg(core,rings ? "path" : "ellipse",{class:"tour-spring-zone","data-place":site.place,fill});
      if (rings) {
        area.setAttribute("d",rings.map(ring=>ring.map(([lon,lat],i)=>(i?"L":"M")+lon+","+(-lat)).join("")+"Z").join(""));
        area.setAttribute("fill-rule","evenodd");
      }
      if (config.territories) {
        area.classList.add("tour-polity-area");
        area.classList.toggle("is-principal",site.place===config.principal);
        area.setAttribute("stroke",fill);
        area.setAttribute("vector-effect","non-scaling-stroke");
      }
      const group = svg(ref,"g",{class:"tour-map-reference","data-place":site.place,"data-tone":site.tone || "context"});
      const dot = svg(group,"circle",{r:3,class:"tour-reference-dot"});
      const leader = svg(group,"line",{class:"tour-reference-leader"});
      const label = svg(group,"g",{class:"tour-reference-label"});
      const paper = svg(label,"rect",{rx:3});
      const name = svg(label,"text",{x:7,y:15,class:"tour-reference-name"});
      name.textContent = site.name;
      return {site,area,rings,group,dot,leader,paper,label,name};
    });
    const position = (project,width,height,occupied,marked,canvasWidth) => {
      let cropped = false;
      const [offsetX,offsetY] = project([0,0]);
      const [unitX,unitY] = project([1,-1]);
      const projected = `matrix(${unitX-offsetX} 0 0 ${unitY-offsetY} ${offsetX} ${offsetY})`;
      for (const {site,area,rings,group,dot,leader,label,paper,name} of entries) {
        const [lon,lat] = scene.places[site.place].coords;
        const [x,y] = project([lon,lat]);
        const shown = visible(site);
        const active = currentPlaces.has(site.place);
        area.classList.toggle("is-mentioned",active);
        if (group.classList.contains("is-mentioned") !== active) labelWidths.delete(name);
        group.classList.toggle("is-mentioned",active);
        if (rings) {
          area.setAttribute("transform",projected);
        } else {
          const [east,north] = project([lon+.69,lat+.43]);
          area.setAttribute("cx",x);
          area.setAttribute("cy",y);
          area.setAttribute("rx",Math.abs(east-x));
          area.setAttribute("ry",Math.abs(north-y));
        }
        const inView = shown && x >= 6 && x < canvasWidth - 6 && y >= 5 && y < height - 18;
        cropped ||= shown && (x <= 0 || x >= width || y <= 0 || y >= height);
        group.style.display = inView ? "" : "none";
        if (!inView) continue;
        dot.setAttribute("visibility",marked.has(site.place) ? "hidden" : "visible");
        const activeName = canvasWidth < 520 ? site.compactName || site.name : site.name;
        const text = visiblePlaces && site.periodLabel ? site.periodLabel : active ? activeName : site.idleLabel || site.name[0];
        if (name.textContent !== text) {
          name.textContent = text;
          labelWidths.delete(name);
        }
        const span = Math.ceil(labelWidth(name)) + 14;
        const tall = 22;
        const west = -span-10, east = 10;
        const [first,second] = site.labelSide === "left" ? [west,east] : [east,west];
        const offsets = [[first,-tall-6],[second,-tall-6],[first,9],[second,9],[-span/2,-tall-24],[-span/2,22]];
        if (active && site.compactName) offsets.push([-span/2,-tall-62],[-span/2,38]);
        const candidates = offsets.map(([dx,dy])=>[Math.max(7,Math.min(width-span-7,x+dx)),
          Math.max(7,Math.min(height-tall-18,y+dy))]);
        const placement = candidates.find(([l,t]) => !occupied.some(([ol,ot,or,ob]) =>
          l < or && l+span > ol && t < ob && t+tall > ot));
        label.setAttribute("visibility",placement ? "visible" : "hidden");
        leader.setAttribute("visibility",placement ? "visible" : "hidden");
        group.setAttribute("transform",`translate(${x} ${y})`);
        if (!placement) continue;
        const [left,top] = placement;
        label.setAttribute("transform",`translate(${left-x} ${top-y})`);
        paper.setAttribute("width",span);
        paper.setAttribute("height",tall);
        leader.setAttribute("x2",Math.max(left,Math.min(left+span,x))-x);
        leader.setAttribute("y2",Math.max(top,Math.min(top+tall,y))-y);
        occupied.push([left-3,top-2,left+span+3,top+tall+2]);
      }
      const mode = cropped ? "regional" : "national";
      if (locator.dataset.mode !== mode) {
        const title = (config.period || "春秋")+"列国方位";
        locator.dataset.mode = mode;
        locator.querySelector("span").textContent = cropped ? title : "故事所在区域";
        locator.setAttribute("aria-label",cropped ?
          title+"，"+config.references.filter(visible).map(({name})=>name[0]).join("、") : "以今天的地形定位故事区域");
      }
    };
    position.show = ids => { currentPlaces = new Set(ids); };
    position.territories = (places,outline,instant = false) => {
      visiblePlaces = places ? new Set(places) : null;
      for (const [i,{site,area}] of entries.entries()) {
        const shown = visible(site);
        const outlined = outline === site.place;
        area.classList.toggle("is-context-instant",instant);
        area.classList.toggle("is-context-hidden",!shown&&!outlined);
        area.classList.toggle("is-context-outline",outlined);
        locatorPlaces[i].toggleAttribute("hidden",!shown);
      }
      delete locator.dataset.mode;
    };
    contextLayer = {config,position};
    return position;
  }

  function render(scene, shot, story, atlas, signal, schedule = () => 0, clock = () => null, steer = () => {}) {
    ink.append(svgDefs);
    for (const id of ["tour-scene-arrow","tour-march-arrow","tour-return-arrow"]) {
      const arrow = svg(svgDefs, "marker", {
        id, viewBox: "0 0 10 10", refX: 13, refY: 5,
        markerWidth: 4, markerHeight: 4, orient: "auto",
      });
      svg(arrow, "path", {d:"M0,0 L10,5 L0,10 Z",class:"tour-scene-arrowhead"});
    }
    const land = svg(ink,"g"), lines = svg(ink,"g"), points = svg(ink,"g");
    const updates = [], sites = [], captions = [];
    const marked = new Set();
    const strongholds = new Map();
    const withdrawals = [];
    let focus, mapViewport;
    const setBeat = stageBeats(shot.stageBeats);
    const guideLine = mapGuide(shot.mapGuide);
    const geographic = mapContext(scene,shot.contextMap);
    geographic?.territories(shot.initialTerritories,undefined,true);
    geographic?.show([]);
    if (shot.caption) {
      note.textContent = shot.caption;
      note.hidden = false;
    }
    const actions = shot.actions.flatMap(action => action.type !== "stronghold" ? [action] : [action,
      ...["siege","hold","exhausted","ending"].filter(state=>action[state])
        .map(state=>({...action[state],type:"stronghold-state",place:action.place,state})),
    ]);
    const pending = actions.map(action => ({action, time:schedule(action)})).sort((a,b) => a.time-b.time);
    const retirements = [];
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
      if (action.type === "orientation") {
        geographic?.show(action.places);
      } else if (action.type === "territory-context") {
        geographic?.territories(action.places,action.outline);
        geographic?.show(action.highlight || action.places || []);
        if (action.caption) note.textContent = action.caption;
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
        captions.push(evidence(layer, action, scene.places[action.place], signal));
      } else if (action.type === "focus") {
        focus ??= sceneFocus(points,scene,signal);
        focus.set(action);
      } else if (action.type === "stronghold") {
        const city = stronghold(points,scene.places[action.place],action,signal);
        strongholds.set(action.place,city);
        updates.push(city);
      } else if (action.type === "stronghold-state") {
        strongholds.get(action.place)?.state(action.state);
      } else if (action.type === "actor") {
        updates.push(actor(points, action, scene.places[action.place], signal));
      } else if (action.type === "light") {
        action.places.forEach((id, index) => {
          marked.add(id);
          sites.push(place(points, scene.places[id], action, index, signal));
        });
      } else if (action.type === "route" || action.type === "break") {
        const routeLayer = action.until ? svg(lines,"g") : lines;
        if (action.until) retirements.push({
          node:routeLayer, at:schedule({cue:action.until,fallback:action.untilAt}),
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
        for (const id of action.rings || []) updates.push(encircle(lines, scene.places[id].coords, action, signal));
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
        if (action.voice && story.quote.by) {
          const cite = document.createElement("cite");
          cite.textContent = story.quote.by;
          quote.append(cite);
        }
        quote.hidden = false;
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
    const position = (project, width, height) => {
      for (const update of updates) update(project,width,height);
      const locations = sites.map(site => ({ ...site, xy: project(site.site.coords) }));
      const occupied = locations.map(({ xy: [x, y] }) => [x - 5, y - 5, x + 5, y + 5]);
      const rail = shot.roomForEraRail ? document.getElementById("tour-era-rail") : null;
      const labelArea = rail ? Math.max(width * .6, width - rail.offsetWidth - 15) : width;
      const topInset = rail && !beatList?.hidden ? beatList.offsetTop + beatList.offsetHeight + 8 : undefined;
      let bottomInset;
      if (rail) {
        const origin = ink.getBoundingClientRect();
        for (const element of [note,guide,subtitle,locator,mapToolbar,...(beatList?.children || [])]) {
          if (!element || element.hidden) continue;
          const rect = element.getBoundingClientRect();
          if (element === subtitle && shot.mapGuide) bottomInset = rect.top - origin.top;
          occupied.push([rect.left - origin.left - 4,rect.top - origin.top - 3,
            rect.right - origin.left + 4,rect.bottom - origin.top + 3]);
        }
      }
      focus?.(project,labelArea,height,occupied,topInset,bottomInset);
      for (const caption of captions) caption(project,labelArea,height,occupied);
    for (const { mark, label, leader, site, xy: [x, y] } of locations) {
        mark.setAttribute("transform", "translate(" + x + " " + y + ")");
        if (label) {
          const visible = x >= 0 && x <= width && y >= 0 && y <= height;
          if (visible) labelPosition(label,leader,x,y,labelArea,height,occupied,site.labelSide);
          else {
            label.setAttribute("visibility","hidden");
            leader.setAttribute("visibility","hidden");
          }
        }
      }
      geographic?.(project,labelArea,height,occupied,marked,width);
    };
    position.advance = time => {
      const before = next;
      while (next < pending.length && pending[next].time <= time) apply(pending[next++]);
      for (const item of retirements) {
        if (!item.done && time >= item.at) {
          item.done = true;
          item.node.style.opacity = 0;
          animate(item.node,[{opacity:1},{opacity:0}],{duration:350},signal);
        }
      }
      return before !== next;
    };
    position.pending = () => next < pending.length || retirements.some(item=>!item.done);
    position.syncViewport = (view,preview) => {
      mapViewport = view;
      const map = comparison.hidden ? null : comparison.querySelector(".territory-embed-live");
      if (map) window.setTerritoryViewport(map,view,true);
      if (!preview) for (const action of withdrawals) territory({...action,settled:true},shot,atlas,signal);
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
