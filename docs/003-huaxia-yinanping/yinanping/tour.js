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
  const allStories = get("tour-all-stories");
  const scenes = window.HUAXIA_TOUR_SCENES;
  const steps = [];
  const markers = new Map();
  const expanded = new Set();
  let atlas, bounds, palette, current, controller, currentMarker, previousMark, selectedStep, frame, positionScene, trackUntil = 0;
  const scaleObserver = new MutationObserver(updateMapDetail);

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

  function createStep(chapter, kind, story, scene, shotIndex) {
    const sheet = node("section", "tour-step");
    const base = story ? chapter.id + "-" + story.story_id : chapter.id + (kind === "closing" ? "-closing" : "");
    sheet.id = shotIndex ? base + "-" + (shotIndex + 1) : base;
    sheet.dataset.role = kind;
    sheet.dataset.chapter = chapter.id;
    if (story) sheet.dataset.story = story.story_id;
    if (kind === "background") {
      introduction(chapter, sheet);
    } else if (kind === "scene") {
      const shot = scene.shots[shotIndex];
      const final = shotIndex === scene.shots.length - 1;
      sheet.dataset.shot = String(shotIndex + 1);
      sheet.append(node("p", "tour-step-meta", chapter.title + " · " + (shotIndex + 1) + " / " + scene.shots.length),
        node("h2", "", scene.title), node("p", "tour-line", shot.narration));
      if (final && scene.closing) sheet.append(node("p", "tour-scene-closing", scene.closing));
      const controls = node("div", "tour-scene-controls");
      for (const [label, direction] of [["← 上一镜", -1], ["下一镜 →", 1]]) {
        if (direction === -1 && !shotIndex || direction === 1 && final) continue;
        const button = node("button", "", label);
        button.type = "button";
        button.addEventListener("click", () => navigate(steps.find(step => step.sheet === sheet), direction, true));
        controls.append(button);
      }
      if (final) {
        const link = node("a", "", "阅读全文 →");
        link.href = readLink(story);
        controls.append(link);
      }
      sheet.append(controls);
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
    steps.push({ chapter, kind, story, sheet, shot: scene?.shots[shotIndex], scene });
    return sheet;
  }

  const shortLabels = ["序章","先秦","秦汉","魏晋","隋唐五代","宋辽金元","明","清","民国","当代","尾声"];

  function createReading(chapters, sceneList) {
    const authored = new Map(sceneList.map(scene => [scene.story_id, scene]));
    chapters.forEach((chapter, i) => {
      const first = createStep(chapter, chapter.eras ? "background" : chapter.id);
      if (chapter.eras) {
        for (const story of chapter.holds) {
          const scene = authored.get(story.story_id);
          if (scene) scene.shots.forEach((_, index) => createStep(chapter, "scene", story, scene, index));
          else createStep(chapter, "stop", story);
        }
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

  function addStory(story, flash = false) {
    if (markers.has(story.story_id)) return;
    if (current.chapter.id === "epilogue") {
      const visits = story.visit || [];
      for (const [index, place] of visits.entries()) {
        const off = place.coords[0] < bounds[0] || place.coords[0] > bounds[2] ||
          place.coords[1] < bounds[1] || place.coords[1] > bounds[3];
        markers.set(index ? story.story_id + "/" + index : story.story_id, makeMark(story, place, off));
      }
    } else {
      const mark = makeMark(story, story.event_place, story.layer === "edge");
      mark.element.classList.toggle("tour-stream-flash", flash);
      markers.set(story.story_id, mark);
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
      const browsing = !current.chapter.eras || expanded.has(current.chapter.id) ||
        (current.kind === "stop" && mark.story === current.story);
      mark.visible = (browsing || !mark.edge) && (mark.edge || (x >= 0 && x <= width && y >= 0 && y <= height));
      mark.element.style.display = mark.visible ? "" : "none";
      mark.element.setAttribute("tabindex", browsing && mark.visible ? "0" : "-1");
      mark.element.setAttribute("aria-hidden", !browsing || !mark.visible ? "true" : "false");
      mark.element.setAttribute("transform", "translate(" + x + " " + y + ")");
      if (mark.edge) mark.element.querySelector("path").setAttribute("transform", "rotate(" + angle + ")");
    }
    const routePath = overlay.querySelector(".tour-route");
    if (routePath && expanded.has(current.chapter.id)) {
      routePath.setAttribute("d", [...markers.values()].filter(({story}) => story.route)
        .map(({story}) => [story.route.start, story.route.end].map(site => project(site.coords))
          .map(([x,y],i) => (i ? "L" : "M") + x + "," + y).join(" ")).join(" "));
    }
    positionScene?.(project, width, height);
    if (performance.now() < trackUntil) requestPosition();
  }

  function requestPosition(transition = false) {
    if (transition && !reducedMotion.matches) trackUntil = performance.now() + 970;
    if (!frame) frame = requestAnimationFrame(position);
  }

  function resetMarkers() {
    markers.clear();
    currentMarker = null;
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

  function updateMapDetail() {
    // Use the same rounded distance the reader sees in the 015 scale bar.
    const scale = parseFloat(atlas.querySelector(".territory-scale text")?.textContent);
    stage.toggleAttribute("data-physical-map", scale < 20 ||
      (current.shot?.physical_map === true && !expanded.has(current.chapter.id)));
  }

  async function placeMap(id, signal, options = {}) {
    const result = await window.drawTerritoryEmbed(id, basemap, { ...options, signal });
    if (!result || signal.aborted) return;
    if (atlas !== result.svg) {
      atlas = result.svg;
      const instruments = atlas.querySelector(".territory-instruments");
      scaleObserver.observe(instruments, { subtree: true, childList: true, characterData: true });
    }
    bounds = result.bounds;
    palette = result.palette;
    stage.dataset.map = id;
    updateMapDetail();
    const period = window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues).find(cue => cue.id === id)?.label;
    get("tour-map-cue").textContent = id === "today" ? "当代全图" : period || "";
    requestPosition(true);
  }

  function fitReading(sheet) {
    if (innerWidth >= 850) return;
    const content = sheet.lastElementChild;
    const height = content.getBoundingClientRect().bottom - sheet.getBoundingClientRect().top;
    document.documentElement.style.setProperty("--tour-reading-room", Math.max(170, Math.ceil(height) + 10) + "px");
  }

  async function play(step, signal) {
    const { chapter, kind, story, sheet, shot, scene } = step;
    const overview = expanded.has(chapter.id);
    const chapterChanged = current?.chapter !== chapter;
    current?.sheet.removeAttribute("data-active");
    current = step;
    sheet.dataset.ready = "false";
    sheet.dataset.active = "true";
    fitReading(sheet);
    stage.dataset.mode = kind;
    stage.dataset.overview = String(overview);
    allStories.hidden = !chapter.eras;
    allStories.setAttribute("aria-pressed", String(overview));
    positionScene = null;
    scenes.clear();
    resetMarkers();
    delete stage.dataset.focus;
    if (chapterChanged) updateTimeline(chapter, kind);
    const map = shot?.map || story?.map_id || (kind === "closing" ? chapter.maps.at(-1) : chapter.lead_in_map || chapter.maps[0]);
    const focus = overview ? undefined : shot ? shot.camera.center : story?.layer === "map" ? story.event_place.coords : undefined;
    await placeMap(map, signal, { focus, zoom: shot?.camera.zoom, edition: shot?.edition, segment: shot?.segment,
      fade: !shot?.actions.some(action => action.type === "recede" && action.from) });
    if (signal.aborted) return;
    if (chapter.eras) {
      chapter.entries.forEach(entry => addStory(entry));
      if (story) stage.dataset.focus = story.story_id;
      if (kind === "stop") markCurrent(story);
      if (shot && !overview) positionScene = scenes.render(scene, shot, story, atlas, palette, signal);
      requestPosition(true);
    } else {
      for (const entry of chapter.entries) {
        if (signal.aborted) return;
        addStory(entry, kind === "prologue");
        if (kind === "prologue" && !reducedMotion.matches) await delay(4000 / chapter.entries.length, signal);
      }
    }
    if (!signal.aborted) sheet.dataset.ready = "true";
    if (shot?.next_map && !overview) {
      await delay(1100, signal);
      if (!signal.aborted) await placeMap(shot.next_map, signal, { focus, zoom: shot.camera.zoom });
    }
  }

  function updateTimeline(chapter, kind) {
    get("tour-map-period").textContent = chapter.eras ? chapter.title : (kind === "prologue" ? "序章" : "尾声");
    for (const button of timeline.querySelectorAll("button")) {
      if (button.dataset.chapter === chapter.id) {
        button.setAttribute("aria-current", "step");
        timeline.scrollLeft = button.parentElement.offsetLeft - timeline.firstElementChild.offsetLeft - timeline.clientWidth / 3;
        get("tour-current").textContent = button.textContent + (chapter.years ? " · " + chapter.years : "");
      } else button.removeAttribute("aria-current");
    }
  }

  function selectStep() {
    selectedStep = 0;
    const view = innerWidth >= 850 ? Math.min(215, innerHeight * .35) : stage.getBoundingClientRect().bottom + 40;
    const active = steps.findLast(step => step.sheet.getBoundingClientRect().top <= view) || steps[0];
    if (active === current && controller && !controller.signal.aborted) return;
    activate(active);
  }

  function activate(step) {
    controller?.abort();
    const next = new AbortController();
    controller = next;
    play(step, next.signal).catch(error => {
      if (next.signal.aborted) return;
      hint.hidden = false;
      hint.textContent = "导览暂时无法显示。" + error.message;
      console.error(error);
    });
  }

  function queueSelection() {
    if (!selectedStep) selectedStep = requestAnimationFrame(selectStep);
  }

  function navigate(from, direction, focus = false) {
    const next = steps[steps.indexOf(from) + direction];
    if (!next) return;
    next.sheet.scrollIntoView({ block: "start", behavior: "instant" });
    if (focus) {
      const heading = next.sheet.querySelector("h2");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    activate(next);
  }

  function activeSceneAt(target) {
    return current?.kind === "scene" && !target.closest(".tour-timeline, .tour-header, .tour-popover, button, a");
  }

  let lastWheel, touch;
  document.addEventListener("wheel", event => {
    if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX) || !activeSceneAt(event.target)) return;
    const now = performance.now();
    event.preventDefault();
    if (!lastWheel || now - lastWheel.time > 180 || Math.sign(event.deltaY) !== lastWheel.direction) {
      navigate(current, Math.sign(event.deltaY));
    }
    lastWheel = { time: now, direction: Math.sign(event.deltaY) };
  }, { passive: false });
  document.addEventListener("touchstart", event => {
    touch = activeSceneAt(event.target) && event.touches.length === 1
      ? { x: event.touches[0].clientX, y: event.touches[0].clientY, step: current } : null;
  }, { passive: true });
  document.addEventListener("touchmove", event => {
    if (touch && event.touches.length === 1 && event.cancelable) {
      const contact = event.touches[0];
      if (Math.abs(contact.clientY - touch.y) > Math.abs(contact.clientX - touch.x)) event.preventDefault();
    }
  }, { passive: false });
  document.addEventListener("touchend", event => {
    if (touch && touch.step === current && event.touches.length === 0) {
      const contact = event.changedTouches[0];
      const dy = touch.y - contact.clientY;
      if (Math.abs(dy) > Math.max(26, Math.abs(contact.clientX - touch.x))) navigate(current, Math.sign(dy));
    }
    touch = null;
  }, { passive: true });
  document.addEventListener("touchcancel", () => { touch = null; }, { passive: true });

  allStories.addEventListener("click", () => {
    const id = current.chapter.id;
    if (expanded.has(id)) expanded.delete(id);
    else expanded.add(id);
    activate(current);
  });

  overlay.addEventListener("click", event => {
    const box = overlay.getBoundingClientRect();
    const x = event.clientX - box.left, y = event.clientY - box.top;
    let nearest, distance = Infinity;
    for (const mark of markers.values()) {
      if (!mark.visible || !mark.position || mark.element.getAttribute("aria-hidden") === "true") continue;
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

  Promise.all([
    request("data/tour/tour-chapters.json", "json"), request("data/tour/tour-stops.json", "json"),
    readArchive(), request("data/tour/tour-scenes.json", "json"),
  ]).then(([definition, stories, archive, screenplay]) => {
      createReading(buildTour(definition, stories, archive), screenplay.scenes);
      hint.hidden = true;
      if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView({ block: "start" });
      addEventListener("scroll", queueSelection, { passive: true });
      addEventListener("resize", () => {
        if (current) fitReading(current.sheet);
        queueSelection();
      });
      document.fonts.ready.then(() => {
        if (current) fitReading(current.sheet);
      });
      new ResizeObserver(() => requestPosition(true)).observe(overlay);
      selectStep();
    }).catch(error => {
      hint.textContent = "导览暂时无法加载。" + error.message;
      console.error(error);
    });
})();
