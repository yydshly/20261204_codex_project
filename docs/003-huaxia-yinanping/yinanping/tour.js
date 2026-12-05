(() => {
  const byYear = (a, b) => a.year - b.year || a.story_id.localeCompare(b.story_id);

  function buildTour(definition, stories, archive) {
    const catalog = new Map(archive.map(story => [story.record, story]));
    const ordered = [...stories].sort((a, b) => a.order - b.order).map(story => {
      const { quote, visit } = catalog.get(story.story_id) || {};
      return { ...story, quote, visit, layer: story.event_place.off_map ? "edge" : "map" };
    });
    return definition.chapters.map(chapter => {
      const entries = chapter.id === "prologue" || chapter.id === "epilogue"
        ? [...ordered].sort(byYear) : ordered.filter(story => story.chapter_id === chapter.id);
      return { ...chapter, entries, holds: chapter.stops ? entries.filter(story => story.stop) : [] };
    });
  }

  if (typeof module === "object" && module.exports) {
    module.exports = { buildTour };
    return;
  }

  const ns = "http://www.w3.org/2000/svg";
  const get = id => document.getElementById(id);
  const basemap = get("tour-basemap");
  const stage = basemap.closest(".tour-stage");
  const overlay = get("tour-marks");
  const inset = get("tour-inset");
  const popover = get("tour-popover");
  const reading = get("tour-reading");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const timeline = get("tour-ticks");
  const hint = get("tour-status");
  const steps = [];
  const markers = new Map();
  const revealed = new Map();
  let atlas, bounds, current, controller, currentMarker, previousMark, displayedMap, selectedStep, frame, trackUntil = 0;

  function node(tag, cls, text) {
    const item = document.createElement(tag);
    if (cls) item.className = cls;
    if (text) item.textContent = text;
    return item;
  }

  function svgNode(tag, attributes, parent) {
    const item = document.createElementNS(ns, tag);
    for (const [key, value] of Object.entries(attributes)) item.setAttribute(key, value);
    parent.append(item);
    return item;
  }

  async function request(name, format) {
    const response = await fetch(name);
    if (!response.ok) throw new Error("无法读取 " + name);
    return response[format]();
  }

  async function readArchive() {
    const index = new DOMParser().parseFromString(await request("index.html", "text"), "text/html");
    window.HUAXIA_THREADS = [];
    window.HUAXIA_EMOTION_STORIES = [];
    window.HUAXIA_ADD_EMOTION_THREAD = thread => {
      window.HUAXIA_THREADS.push(thread);
      for (const chapter of thread.chapters) window.HUAXIA_EMOTION_STORIES.push({ ...chapter.emotion, record: chapter.id });
    };
    const paths = [...index.querySelectorAll("head script[src]")].map(script => script.getAttribute("src"))
      .filter(src => /^threads\/emotions?-[a-z0-9-]+\.js$/u.test(src) && src !== "threads/emotion-journeys.js");
    await Promise.all(paths.map(src => new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.async = false;
      script.src = src;
      script.onload = resolve;
      script.onerror = () => reject(new Error("无法读取故事资料 " + src));
      document.head.append(script);
    })));
    return window.HUAXIA_EMOTION_STORIES;
  }

  const readLink = story => "index.html#emotion-story-" + encodeURIComponent(story.story_id);

  function introduction(chapter, sheet) {
    sheet.append(node("p", "tour-step-meta", chapter.years + " · " + chapter.story_count + " 篇"),
      node("h2", "", chapter.title));
    const background = node("div", "tour-background");
    for (const [key, label] of [["realm","天下"],["society","社会"],["situation","局势"]]) {
      const detail = node("details");
      const summary = node("summary");
      summary.append(node("b", "", label), node("span", "", chapter.background[key]));
      detail.append(summary);
      background.append(detail);
    }
    sheet.append(background);
  }

  function createStep(chapter, kind, story) {
    const sheet = node("section", "tour-step");
    const id = story ? chapter.id + "-" + story.story_id : chapter.id + (kind === "closing" ? "-closing" : "");
    sheet.id = id;
    sheet.dataset.role = kind;
    sheet.dataset.chapter = chapter.id;
    if (story) sheet.dataset.story = story.story_id;
    if (kind === "background") {
      introduction(chapter, sheet);
    } else if (kind === "stop") {
      sheet.append(node("p","tour-step-meta", chapter.title + " · " + story.event_place.name),
        node("h2", "", chapter.stops.find(item => item.story_id === story.story_id).title),
        node("p", "tour-line", story.intro));
      if (story.quote?.text) {
        const quote = node("blockquote", "tour-quote", "「" + story.quote.text + "」");
        if (story.quote.by) quote.append(node("cite", "", story.quote.by));
        sheet.append(quote);
      }
      const link = node("a", "", "阅读全文 →");
      link.href = readLink(story);
      sheet.append(link);
    } else if (kind === "closing") {
      sheet.dataset.ready = "false";
      sheet.append(node("h2", "", chapter.title), node("p", "tour-line", chapter.closing));
    } else {
      if (kind === "prologue") sheet.append(node("p", "tour-step-meta", "华夏意难平"));
      sheet.append(node("h2", "", chapter.title), node("p", "tour-line", chapter.line));
      if (chapter.caption) sheet.append(node("p", "tour-caption", chapter.caption));
    }
    reading.append(sheet);
    steps.push({ chapter, kind, story, sheet });
    return sheet;
  }

  const shortLabels = ["序章","先秦","秦汉","魏晋","隋唐五代","宋辽金元","明","清","民国","当代","尾声"];

  function createReading(chapters) {
    chapters.forEach((chapter, i) => {
      const first = createStep(chapter, chapter.eras ? "background" : chapter.id);
      if (chapter.eras) {
        chapter.holds.forEach(story => createStep(chapter, "stop", story));
        createStep(chapter, "closing");
      }
      const item = node("li");
      const button = node("button", "", shortLabels[i]);
      button.type = "button";
      button.title = chapter.title;
      button.dataset.chapter = chapter.id;
      button.addEventListener("click", () => first.scrollIntoView({ block: "start" }));
      item.append(button);
      timeline.append(item);
    });
  }

  function stopPreview() {
    popover.hidden = true;
    inset.hidden = true;
    if (previousMark) previousMark.classList.remove("is-selected");
    previousMark = null;
  }

  async function preview(mark) {
    stopPreview();
    previousMark = mark.element;
    mark.element.classList.add("is-selected");
    const place = mark.place;
    get("tour-place").textContent = place.name;
    get("tour-preview").textContent = mark.story.intro;
    get("tour-full-story").href = readLink(mark.story);
    popover.hidden = false;
    if (mark.edge) {
      const [lon, lat] = place.coords;
      inset.hidden = false;
      inset.setAttribute("aria-label", place.name + "的坐标小窗");
      await window.drawTerritoryEmbed("today", inset, { bounds: [lon - 12, lat - 7, lon + 12, lat + 7], instant: true });
    }
  }

  function makeMark(story, place, edge) {
    const kind = edge ? "edge" : story.evidence === "legend" ? "legend" : "point";
    const g = svgNode("g", {
      class: "tour-marker", "data-story": story.story_id, "data-kind": kind,
      tabindex: "0", role: "button", "aria-label": place.name + " · " + story.intro,
    }, overlay);
    svgNode("rect", { x: -16, y: -16, width: 32, height: 32, class: "tour-marker-hit" }, g);
    svgNode("circle", { r: 9, class: "tour-pulse" }, g);
    svgNode("circle", { r: 7, class: "tour-dot-ring", visibility: story.stop && !edge ? "visible" : "hidden" }, g);
    if (edge) {
      svgNode("path", { d: "M-5,-6L6,0L-5,6L-2,0Z", class: "tour-dot", "pointer-events": "none" }, g);
    } else {
      svgNode("circle", { r: story.stop ? 4.6 : 3.5, class: "tour-dot" }, g);
      if (kind === "legend") svgNode("text", {x: 7, y: -6}, g).textContent = "传说";
    }
    return { story, place, edge, element: g };
  }

  function addStory(story) {
    if (markers.has(story.story_id)) return;
    if (current.chapter.id === "epilogue") {
      const visits = story.visit || [];
      for (const [index, place] of visits.entries()) {
        const off = place.coords[0] < bounds[0] || place.coords[0] > bounds[2] ||
          place.coords[1] < bounds[1] || place.coords[1] > bounds[3];
        markers.set(index ? story.story_id + "/" + index : story.story_id, makeMark(story, place, off));
      }
    } else {
      markers.set(story.story_id, makeMark(story, story.event_place, story.layer === "edge"));
    }
    overlay.dataset.count = markers.size;
    requestPosition();
  }

  function edgePoint(target, width, height) {
    const dx = target[0] - width / 2, dy = target[1] - height / 2;
    const across = (width / 2 - 18) / Math.abs(dx);
    const down = (height / 2 - 18) / Math.abs(dy);
    const ratio = Math.min(across, down);
    return {
      x: width / 2 + dx * ratio, y: height / 2 + dy * ratio,
      side: across < down ? (dx < 0 ? "left" : "right") : (dy < 0 ? "top" : "bottom"),
      angle: Math.atan2(dy, dx) * 180 / Math.PI,
    };
  }

  function spaceEdges(marks, side, extent) {
    const key = side === "left" || side === "right" ? "y" : "x";
    const group = marks.filter(mark => mark.position.side === side)
      .sort((a, b) => a.position[key] - b.position[key]);
    let previous = 18 - 32;
    for (const [index, mark] of group.entries()) {
      const max = extent - 18 - 32 * (group.length - index - 1);
      mark.position[key] = Math.min(max, Math.max(previous + 32, mark.position[key]));
      previous = mark.position[key];
    }
  }

  function position() {
    frame = 0;
    const matrix = atlas?.querySelector(".territory-camera")?.getCTM();
    if (!matrix) return;
    const width = overlay.clientWidth, height = overlay.clientHeight;
    const project = ([lon, lat]) => [matrix.a * lon + matrix.e, matrix.d * -lat + matrix.f];
    const outside = [];
    for (const mark of markers.values()) {
      const xy = project(mark.place.coords);
      if (!mark.edge) {
        mark.position = { x: xy[0], y: xy[1] };
      } else {
        mark.position = edgePoint(xy, width, height);
        outside.push(mark);
      }
    }
    for (const side of ["left","right","top","bottom"]) {
      spaceEdges(outside, side, side === "left" || side === "right" ? height : width);
    }
    for (const mark of markers.values()) {
      const { x, y, angle } = mark.position;
      mark.visible = mark.edge || (x >= 0 && x <= width && y >= 0 && y <= height);
      mark.element.style.display = mark.visible ? "" : "none";
      mark.element.setAttribute("transform", "translate(" + x + " " + y + ")");
      if (mark.edge) mark.element.querySelector("path").setAttribute("transform", "rotate(" + angle + ")");
    }
    const routePath = overlay.querySelector(".tour-route");
    if (routePath && current.chapter.eras) {
      routePath.setAttribute("d", [...markers.values()].filter(({story}) => story.route)
        .map(({story}) => [story.route.start, story.route.end].map(site => project(site.coords))
          .map(([x,y],i) => (i ? "L" : "M") + x + "," + y).join(" ")).join(" "));
    }
    if (performance.now() < trackUntil) requestPosition();
  }

  function requestPosition(transition = false) {
    if (transition && !reducedMotion.matches) trackUntil = performance.now() + 970;
    if (!frame) frame = requestAnimationFrame(position);
  }

  function resetMarkers() {
    markers.clear();
    overlay.replaceChildren();
    overlay.dataset.count = "0";
    svgNode("path", { class: "tour-route", "aria-hidden": "true" }, overlay);
    stopPreview();
  }

  function markCurrent(story) {
    currentMarker?.classList.remove("is-current");
    currentMarker = story ? markers.get(story.story_id)?.element : null;
    currentMarker?.classList.add("is-current");
  }

  function delay(ms, signal) {
    if (reducedMotion.matches || ms <= 0 || signal.aborted) return Promise.resolve();
    return new Promise(resolve => {
      const timer = setTimeout(end, ms);
      function end() {
        clearTimeout(timer);
        signal.removeEventListener("abort", end);
        resolve();
      }
      signal.addEventListener("abort", end, { once: true });
    });
  }

  async function placeMap(id, signal, focus, instant = false) {
    const changed = displayedMap && id !== displayedMap;
    const result = await window.drawTerritoryEmbed(id, basemap, { signal, focus, instant });
    if (!result || signal.aborted) return;
    atlas = result.svg;
    bounds = result.bounds;
    displayedMap = id;
    stage.dataset.map = id;
    const period = window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues).find(cue => cue.id === id)?.label;
    get("tour-map-cue").textContent = id === "today" ? "当代全图" : period || "";
    requestPosition(true);
    if (changed && !instant) await delay(800, signal);
  }

  async function play(step, signal) {
    const { chapter, kind, story, sheet } = step;
    const memory = revealed.get(chapter.id) || { count: 0, map: chapter.lead_in_map || chapter.maps[0] };
    revealed.set(chapter.id, memory);

    if (!current || current.chapter.id !== chapter.id) {
      current = step;
      resetMarkers();
      stage.dataset.mode = kind;
      get("tour-map-period").textContent = chapter.eras ? chapter.title : (kind === "prologue" ? "序章" : "尾声");
      for (const [id, button] of [...timeline.querySelectorAll("button")].map(button => [button.dataset.chapter,button])) {
        if (id === chapter.id) {
          button.setAttribute("aria-current", "step");
          timeline.scrollLeft = button.parentElement.offsetLeft - timeline.firstElementChild.offsetLeft - timeline.clientWidth / 3;
          get("tour-current").textContent = button.textContent + (chapter.years ? " · " + chapter.years : "");
        } else button.removeAttribute("aria-current");
      }
      await placeMap(memory.map, signal);
      if (signal.aborted) return;
      chapter.entries.slice(0, memory.count).forEach(addStory);
    } else {
      current = step;
      markCurrent();
      if (kind !== "epilogue" && stage.dataset.focus) {
        delete stage.dataset.focus;
        await placeMap(memory.map, signal);
      } else if (!atlas) {
        await placeMap(memory.map, signal);
      }
    }
    if (signal.aborted) return;
    delete stage.dataset.focus;
    if (!atlas || displayedMap !== memory.map) {
      await placeMap(memory.map, signal);
      if (signal.aborted) return;
    }

    if (markers.size < memory.count) chapter.entries.slice(0, memory.count).forEach(addStory);

    const target = kind === "background"
      ? chapter.entries.indexOf(chapter.holds[0])
      : kind === "stop" ? chapter.entries.indexOf(story) + 1 : chapter.entries.length;
    const pace = kind === "prologue" ? 4000 / chapter.entries.length : kind === "epilogue" ? 0 : 150;
    for (let i = memory.count; i < target && !signal.aborted; i++) {
      const next = chapter.entries[i];
      if (chapter.eras && displayedMap !== next.map_id) {
        await placeMap(next.map_id, signal);
        if (signal.aborted) return;
      }
      addStory(next);
      memory.count = i + 1;
      memory.map = displayedMap;
      if (pace) await delay(pace, signal);
    }
    if (signal.aborted) return;
    if (kind === "stop") {
      markCurrent(story);
      stage.dataset.focus = story.story_id;
      await placeMap(story.map_id, signal, story.layer === "map" ? story.event_place.coords : undefined);
    }
    if (!signal.aborted) sheet.dataset.ready = "true";
  }

  function selectStep() {
    selectedStep = 0;
    const view = innerWidth >= 850 ? Math.min(215, innerHeight * .35) : stage.getBoundingClientRect().bottom + 40;
    const active = steps.findLast(step => step.sheet.getBoundingClientRect().top <= view) || steps[0];
    if (active === current && controller && !controller.signal.aborted) return;
    controller?.abort();
    const next = new AbortController();
    controller = next;
    play(active, next.signal).catch(error => {
      if (next.signal.aborted) return;
      hint.hidden = false;
      hint.textContent = "导览暂时无法显示。" + error.message;
      console.error(error);
    });
  }

  function queueSelection() {
    if (!selectedStep) selectedStep = requestAnimationFrame(selectStep);
  }

  overlay.addEventListener("click", event => {
    const box = overlay.getBoundingClientRect();
    const x = event.clientX - box.left, y = event.clientY - box.top;
    let nearest, distance = Infinity;
    for (const mark of markers.values()) {
      if (!mark.visible || !mark.position) continue;
      const dx = Math.abs(x - mark.position.x), dy = Math.abs(y - mark.position.y);
      const d = dx * dx + dy * dy;
      if (dx <= 16 && dy <= 16 && d < distance) {
        nearest = mark; distance = d;
      }
    }
    if (nearest) preview(nearest).catch(console.error);
  });
  overlay.addEventListener("keydown", event => {
    if (!["Enter", " "].includes(event.key)) return;
    const mark = [...markers.values()].find(item => item.element === event.target);
    if (!mark) return;
    event.preventDefault();
    preview(mark).then(() => get("tour-close").focus()).catch(console.error);
  });
  get("tour-close").addEventListener("click", () => {
    const returnTo = previousMark;
    stopPreview();
    returnTo?.focus({ preventScroll: true });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !popover.hidden) get("tour-close").click();
  });

  Promise.all([request("data/tour/tour-chapters.json","json"), request("data/tour/tour-stops.json","json"), readArchive()])
    .then(([definition, stories, archive]) => {
      createReading(buildTour(definition, stories, archive));
      hint.hidden = true;
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "start" });
      addEventListener("scroll", queueSelection, { passive: true });
      addEventListener("resize", queueSelection);
      new ResizeObserver(() => requestPosition(true)).observe(overlay);
      selectStep();
    }).catch(error => {
      hint.textContent = "导览暂时无法加载。" + error.message;
      console.error(error);
    });
})();
