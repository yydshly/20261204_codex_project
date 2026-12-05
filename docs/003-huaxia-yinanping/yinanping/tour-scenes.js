(() => {
  const ns = "http://www.w3.org/2000/svg";
  const ink = document.getElementById("tour-scene");
  const note = document.getElementById("tour-map-note");
  const quote = document.getElementById("tour-float");
  const shade = document.getElementById("tour-shade");
  const comparison = document.getElementById("tour-compare");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const svgDefs = document.createElementNS(ns, "defs");
  let pathId = 0;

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

  function clear() {
    ink.replaceChildren();
    svgDefs.replaceChildren();
    quote.replaceChildren();
    hide(quote);
    hide(note);
    hide(shade);
    hide(comparison);
  }

  function territory(action, shot, atlas, signal) {
    if (action.from && !motion.matches) {
      const { map, edition } = action.from;
      window.drawTerritoryEmbed(map, comparison, {
        edition, focus: shot.camera.center, zoom: shot.camera.zoom, instant: true, signal,
      }).then(result => {
        if (!result || signal.aborted) return;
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
      if (element.dataset.polity !== action.polity) continue;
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

  function line(group, points, action, signal, remaining = false) {
    const dashed = action.approximate || remaining;
    const line = svg(group, "path", {
      class: "tour-scene-route" + (dashed ? " is-approximate" : "") + (action.water ? " is-water" : ""),
    });
    if (action.arrow) line.setAttribute("marker-end", "url(#tour-scene-arrow)");
    let maskLine;
    if (action.type === "route" && !motion.matches) {
      const id = "tour-route-reveal-" + ++pathId;
      const mask = svg(svgDefs, "mask", { id, maskUnits: "userSpaceOnUse", x: "-100%", y: "-100%", width: "300%", height: "300%" });
      maskLine = svg(mask, "path", {
        pathLength: 1, fill: "none", stroke: "white", "stroke-width": action.compact ? 14 : 20,
        "stroke-dasharray": "1 1",
      });
      line.setAttribute("mask", "url(#" + id + ")");
      animate(maskLine, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 820, easing: "ease-out", fill: "backwards" }, signal);
    } else if (action.type === "break" && !remaining) {
      line.style.opacity = 0;
      animate(line, [
        { opacity: .95, strokeDasharray: "3000 0" },
        { opacity: .85, strokeDasharray: "8 9", offset: .55 },
        { opacity: 0, strokeDasharray: "2 14" },
      ], { duration: 1050, easing: "ease-out" }, signal);
    }
    if (action.traveler && !motion.matches && !remaining) travelers(group, line, action.traveler, signal);
    return project => {
      const coords = points.map(project);
      const [[x, y], [endX, endY]] = coords;
      const d = action.arc
        ? "M" + x + "," + y + " Q" + (x + endX) / 2 + "," + (Math.min(y, endY) - Math.min(54, Math.abs(x - endX) / 5)) + " " + endX + "," + endY
        : coords.map(([px, py], i) => (i ? "L" : "M") + px + "," + py).join(" ");
      line.setAttribute("d", d);
      maskLine?.setAttribute("d", d);
    };
  }

  function travelers(group, route, kind, signal) {
    const boat = kind === "boat";
    const figures = Array.from({ length: boat ? 3 : 2 }, () => {
      const item = svg(group, "g", { class: "tour-route-traveler", "data-travel": kind });
      if (boat) svg(item, "path", { d: "M-8,1 H8 L4,5 H-4 Z M0,0 V-7 L5,-2 Z" });
      else {
        svg(item, "circle", { cx: 0, cy: -7, r: 2.1 });
        svg(item, "path", { d: "M0,-5L-1,0M-1,0L-5,4M-1,0L4,3M0,-4L4,-1" });
      }
      return item;
    });
    const start = performance.now();
    let handle;
    function follow(now) {
      if (signal.aborted) return;
      const progress = Math.min(1, (now - start) / 2050);
      if (route.hasAttribute("d")) {
        const length = route.getTotalLength();
        figures.forEach((item, i) => {
          const run = Math.max(0, progress - i * .11);
          const { x, y } = route.getPointAtLength(run * length);
          const bob = Math.sin(now / (boat ? 190 : 70) - i) * (boat ? 1 : 1.8);
          item.setAttribute("transform", "translate(" + x + " " + (y + bob - 3) + ")");
          item.style.opacity = Math.min(1, run * 10, (1 - progress) * 7);
        });
      }
      if (progress < 1) handle = requestAnimationFrame(follow);
      else figures.forEach(item => item.remove());
    }
    handle = requestAnimationFrame(follow);
    signal.addEventListener("abort", () => cancelAnimationFrame(handle), { once: true });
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
    const bulb = svg(mark, "g", { class: "tour-scene-bulb" });
    if (action.symbol === "region") {
      svg(bulb, "ellipse", { rx: 25, ry: 14, class: "tour-scene-region" });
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
    const label = site.name ? svg(mark, "text", { "text-anchor": "start" }) : null;
    if (label) label.textContent = site.name;
    const finalOpacity = state === "off" ? .16 : state === "dim" ? .34 : 1;
    animate(state === "on" ? mark : bulb, state === "on" ? [{ opacity: 0 }, { opacity: 1 }] : [{ opacity: 1 }, { opacity: finalOpacity }], {
      duration: state === "on" ? 370 : 600, delay: (action.delay || 0) + (action.stagger || 0) * index, fill: "backwards",
    }, signal);
    return { mark, label, site };
  }

  function labelPosition(label, x, y, width, height, occupied) {
    const length = label.getComputedTextLength() + 4;
    const offsets = [[11, -9], [11, 16], [-11 - length, -9], [-11 - length, 16], [-length / 2, -14], [-length / 2, 23]];
    for (const [dx, dy] of offsets) {
      const left = Math.max(5, Math.min(width - length - 5, x + dx));
      const top = y + dy - 11;
      if (top < 6 || top + 13 > height - 20 ||
          occupied.some(([l, t, r, b]) => left < r && left + length > l && top < b && top + 13 > t)) continue;
      label.setAttribute("x", left - x);
      label.setAttribute("y", dy);
      occupied.push([left - 2, top - 2, left + length + 2, top + 15]);
      label.removeAttribute("visibility");
      return;
    }
    label.setAttribute("visibility", "hidden");
  }

  function render(scene, shot, story, atlas, signal) {
    ink.append(svgDefs);
    const arrow = svg(svgDefs, "marker", {
      id: "tour-scene-arrow", viewBox: "0 0 10 10", refX: 13, refY: 5,
      markerWidth: 4, markerHeight: 4, orient: "auto",
    });
    svg(arrow, "path", { d: "M0,0 L10,5 L0,10 Z", class: "tour-scene-arrowhead" });
    const lines = svg(ink, "g"), points = svg(ink, "g");
    const updates = [], sites = [];
    if (shot.caption) {
      note.textContent = shot.caption;
      note.hidden = false;
    }
    for (const action of shot.actions) {
      if (action.type === "light") {
        action.places.forEach((id, index) => sites.push(place(points, scene.places[id], action, index, signal)));
      } else if (action.type === "route" || action.type === "break") {
        for (const path of action.paths || []) updates.push(line(lines, path.map(id => scene.places[id].coords), action, signal));
        for (const path of action.remaining || []) updates.push(line(lines, path.map(id => scene.places[id].coords), action, signal, true));
        for (const id of action.rings || []) updates.push(encircle(lines, scene.places[id].coords, action, signal));
      } else if (action.type === "shade") {
        shade.style.opacity = action.opacity;
        shade.hidden = false;
        animate(shade, [{ opacity: 0 }, { opacity: action.opacity }], { duration: 440 }, signal);
      } else if (action.type === "float") {
        const text = action.voice ? story?.quote?.text : action.text;
        if (!text) continue;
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
        territory(action, shot, atlas, signal);
      }
    }
    return (project, width, height) => {
      for (const update of updates) update(project);
      const locations = sites.map(site => ({ ...site, xy: project(site.site.coords) }));
      const occupied = locations.map(({ xy: [x, y] }) => [x - 5, y - 5, x + 5, y + 5]);
      for (const { mark, label, xy: [x, y] } of locations) {
        mark.setAttribute("transform", "translate(" + x + " " + y + ")");
        if (label && x >= 0 && x <= width && y >= 0 && y <= height) labelPosition(label, x, y, width, height, occupied);
      }
    };
  }

  window.HUAXIA_TOUR_SCENES = { clear, render };
})();
