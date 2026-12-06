(() => {
  const byYear = (a, b) => a.year - b.year || a.story_id.localeCompare(b.story_id);

  function buildTour(definition, stories, archive) {
    const catalog = new Map(archive.map(story => [story.record, story]));
    const ordered = [...stories].sort((a, b) => a.order - b.order).map(story => {
      const { quote, visit, evidence } = catalog.get(story.story_id) || {};
      return { ...story, quote, visit, evidence, layer: story.event_place.off_map ? "edge" : "map" };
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

  const query = new URLSearchParams(location.search);
  if (query.get("mode") === "stories") {
    location.replace("tour-paper.html" + location.search + location.hash);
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
  const modal = get("tour-dialog");
  const scenes = window.HUAXIA_TOUR_SCENES;
  const steps = [];
  const markers = new Map();
  const expanded = new Set();
  let atlas, bounds, current, controller, currentMarker, previousMark, selectedStep, frame, positionScene, trackUntil = 0;
  let spine, library, branch, mainReading, branchReading, storyBranch, returnRoutes, yashanPassage;
  let speech, visual, camera;
  const listen = get("tour-listen");
  const subtitle = get("tour-subtitle");
  const chapterSteps = new Map(), chapterIndex = new Map(), themeSteps = new Map();
  const activeSteps = () => branch?.steps || steps;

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

  const readLink = story => "index.html#emotion-story-" + encodeURIComponent(story.story_id);
  function button(label, handler) {
    const control = node("button", "", label);
    control.type = "button";
    control.addEventListener("click", handler);
    return control;
  }
  function link(label, href) {
    const item = node("a", "", label);
    item.href = href;
    return item;
  }
  function introduction(chapter, sheet, opening) {
    sheet.append(node("p", "tour-step-meta", chapter.title + " · " + chapter.years + " · " + chapter.story_count + " 篇"),
      node("h2", "", opening.title), node("p", "tour-line", opening.line));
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

  function contextLabels(place) {
    const row = node("p","tour-context-labels");
    row.append(node("span","",place.when), node("span","",place.area));
    return row;
  }

  function scenePeople(people) {
    const list = node("ul", "tour-people");
    list.setAttribute("aria-label", "本段人物");
    for (const {name,role,summary,storyId} of people) {
      const item = node("li", "tour-person");
      const person = storyId ? button(name, () => openStory(storyId,undefined,true)) : node("strong", "tour-person-name", name);
      if (storyId) person.setAttribute("aria-label", "读"+name+"的故事");
      item.append(person,node("span","tour-person-role",role),node("p","",summary));
      list.append(item);
    }
    return list;
  }

  function createStep(frame, parent, onBranch = false) {
    const { unit, shot, order } = frame;
    const { story, group, opening } = unit;
    const chapter = chapterIndex.get(unit.chapter.id);
    const kind = story ? "scene" : unit.kind;
    const sheet = node("section", "tour-step");
    const base = story ? chapter.id + "-" + story.story_id : unit.key;
    sheet.id = (onBranch ? "story-" : "") + base + (order ? "-" + (order + 1) : "");
    sheet.dataset.role = kind;
    sheet.dataset.chapter = chapter.id;
    if (group) sheet.dataset.theme = group.id;
    if (story) sheet.dataset.story = story.story_id;
    const original = (shot.originalOrder ?? order) + 1;
    const orientation = camera.orientShot({shot, scene:shot.scene, story, group, kind, order:original});
    const step = { chapter, kind, story, sheet, shot, scene: shot.scene, group, dots: unit.dots, onBranch,
      orientation, voiceKey: unit.key, voiceShot: order };
    const controls = node("div", "tour-scene-controls");
    if (kind === "background") {
      introduction(chapter, sheet, opening);
      controls.append(button("跳到本时代主题", () => contents(chapter)));
    } else if (kind === "guide" || kind === "handoff") {
      const guiding = kind === "guide";
      const next = order + 1 < unit.frames.length;
      sheet.append(node("p", "tour-step-meta", group.number + " / " + spine.groups.length + " · " +
        group.title + (guiding ? "" : " · 后来")),
        node("h2", "", shot.heading || group.narrative.question), contextLabels(orientation),
        node("p","tour-line",shot.narration));
      if (guiding) {
        controls.append(button("看代表故事 →", () => navigate(step, 1, true)));
      } else {
        if (shot.memory) sheet.append(node("p","tour-memory",shot.memory));
        if (!shot.heading) sheet.append(node("p","tour-scene-closing",group.link));
        controls.append(button(next ? "接着看 →" : "继续下一站 →", () => navigate(step, 1, true)));
      }
      controls.append(button("本主题 · " + group.stories.length + " 篇", () => contents(chapter, group)));
    } else if (kind === "scene") {
      const final = order === unit.frames.length - 1;
      const phase = {opening:"当时的处境",action:"经过",aftermath:"结局与后续"}[shot.phase];
      if (onBranch && shot.phase) sheet.dataset.phase = shot.phase;
      if (!onBranch || shot.originalOrder !== undefined) sheet.dataset.shot = String(onBranch ? original : order + 1);
      sheet.append(node("p", "tour-step-meta", group.theme.title + " · " +
        (shot.heading ? story.shortName : onBranch ? phase : "代表场面") + " · " + (order + 1) + "/" + unit.frames.length),
        node("h2", "", shot.heading || story.shortName), contextLabels(orientation));
      if (!onBranch && !shot.heading && !shot.people?.length) sheet.append(node("p","tour-episode-question",group.narrative.question));
      if (onBranch && story.evidence !== "history") {
        sheet.append(node("p","tour-caption",story.evidence === "legend" ? "传说及其流传" : "文学作品及其流传"));
      }
      sheet.append(node("p", "tour-line", shot.outcome || shot.displayNarration || shot.narration));
      if (onBranch && shot.memory) {
        if (!shot.heading) sheet.append(node("h3","tour-memory-title","后来"));
        sheet.append(node("p","tour-memory",shot.memory));
      }
      if (onBranch) controls.append(button("返回地图主线", () => leaveStory()));
      else controls.append(button("展开完整故事", () => openStory(story.story_id)));
      if (unit.frames.length > 1 && order) controls.append(button("← 上一镜", () => navigate(step, -1, true)));
      if (unit.frames.length > 1 && !final) {
        const next = unit.frames[order + 1].shot.phase;
        controls.append(button(next === "aftermath" ? "看结局与后续 →" : "下一镜 →", () => navigate(step, 1, true)));
      }
      if (!onBranch && final) controls.append(button(shot.heading ? "沿河西看后续 →" : "看这件事的后续 →", () => navigate(step, 1, true)));
      if (onBranch && final && group.handoff.frames.length > 1) {
        const after = shot.continueAt ? group.handoff.frames.findIndex(frame=>frame.shot.handoffId===shot.continueAt) : 0;
        const label = shot.continueAt ? "继续看沙州起事 →" : "沿河西看后续 →";
        controls.append(button(label, () => jump(steps.find(item => item.voiceKey===group.handoff.key && item.voiceShot===after))));
      }
      if (onBranch) controls.append(link("阅读全文 →", readLink(story)));
    } else if (kind === "closing") {
      sheet.dataset.ready = "false";
      sheet.append(node("p", "tour-step-meta", chapter.title + " · 时代收尾"),
        node("h2", "", opening.title), node("p", "tour-line", opening.end));
    } else {
      const intro = kind === "prologue";
      sheet.append(node("p", "tour-step-meta", intro ? "9 个时代 · 34 个主题 · 252 篇故事" : "尾声 · 当代全图"),
        node("h2", "", intro ? "沿地图看三千年" : "循迹至今"),
        node("p", "tour-line", shot.narration));
      if (intro) {
        sheet.append(node("p", "tour-caption", "向下滚动，跟着地图走。每段先看格局、再看人物；故事支线读完可以返回原处。"));
        controls.append(button("从先秦开始 →", () => jump(chapterSteps.get("pre-qin"))));
      } else controls.append(button("按主题回看", revisit));
    }
    if (shot.people?.length) {
      sheet.dataset.people = "";
      sheet.querySelector(".tour-line").after(scenePeople(shot.people));
    }
    if (shot.noteText) sheet.append(node("p","tour-reading-note",shot.noteText));
    for (const {id,label} of shot.relatedStories || []) {
      controls.append(button(label+" →", () => openStory(id,undefined,true)));
    }
    if (controls.childElementCount) sheet.append(controls);
    if (shot.sources?.length) {
      const sources = node("details","tour-reading-sources");
      sources.append(node("summary","","史料与地望"));
      for (const [label,url] of shot.sources) {
        const source = link(label,url);
        source.target = "_blank";
        source.rel = "noopener";
        sources.append(source);
      }
      sheet.append(sources);
    }
    parent.append(sheet);
    return step;
  }

  const shortLabels = ["序章","先秦","秦汉","魏晋","隋唐五代","宋辽金元","明","清","民国","当代","尾声"];

  function createReading(chapters) {
    mainReading = node("div", "tour-document");
    branchReading = node("div", "tour-branch");
    branchReading.hidden = true;
    reading.append(mainReading, branchReading);
    for (const frame of spine.frames) {
      const step = createStep(frame, mainReading);
      steps.push(step);
      if (!chapterSteps.has(step.chapter.id)) chapterSteps.set(step.chapter.id, step);
      if (step.kind === "guide") themeSteps.set(step.group.id, step);
    }
    chapters.forEach((chapter, i) => {
      const item = node("li");
      const control = button(shortLabels[i], () => jump(chapterSteps.get(chapter.id)));
      control.title = chapter.title;
      control.dataset.chapter = chapter.id;
      item.append(control);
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
    if (speech?.active()) speech.pause();
    stopPreview();
    previousMark = mark.element;
    mark.element.classList.add("is-selected");
    const place = mark.place;
    get("tour-place").textContent = place.name;
    get("tour-preview").textContent = mark.story.intro;
    get("tour-full-story").href = readLink(mark.story);
    get("tour-open-story").onclick = () => openStory(mark.story.story_id);
    popover.hidden = false;
    if (mark.edge) {
      const [lon, lat] = place.coords;
      inset.hidden = false;
      inset.setAttribute("aria-label", place.name + "的坐标小窗");
      await window.drawTerritoryEmbed("today", inset, { bounds: [lon - 12, lat - 7, lon + 12, lat + 7], instant: true,
        signal: controller.signal });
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
      const mark = makeMark(story, story.event_place, story.event_place.off_map);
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
    stage.dataset.cityScale = String(45 * 111.195 / Math.abs(matrix.d) < 20);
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
      const browsing = !current.chapter.eras || expanded.has(current.chapter.id) || current.kind !== "scene" ||
        mark.story.story_id === current.story?.story_id;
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

  async function placeMap(id, signal, options = {}) {
    const result = await window.drawTerritoryEmbed(id, basemap, { ...options, signal });
    if (!result || signal.aborted) return;
    atlas = result.svg;
    bounds = result.bounds;
    stage.dataset.map = id;
    const period = window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues).find(cue => cue.id === id)?.label;
    const heading = get("tour-map-cue");
    const area = stage.dataset.overview === "true" ? "全段地点" : current?.orientation?.area;
    heading.textContent = area || (id === "today" ? "当代全图" : period || "");
    heading.title = [current?.orientation?.when, period].filter(Boolean).join(" · ");
    requestPosition(true);
  }

  function sceneFor(step) {
    const {shot, story, scene, sheet} = step;
    if (!story || !scene || (shot.phase && shot.phase !== "action")) return { shot, scene };
    const order = shot.originalOrder ?? Number(sheet.dataset.shot) - 1;
    const sailed = story.story_id === "guard-medieval-yashan" && order === 2;
    const walked = (story.story_id === "return-yue-fei-withdrawal" && order === 3) ||
      (story.story_id === "emotion-v3-xinan-lianda" && order === 1);
    if (!sailed && !walked) return { shot, scene };
    const places = { ...scene.places };
    const path = sailed ? yashanPassage(story.event_place).map((place, i, points) => {
      if (i === 0) return "linan";
      if (i === points.length - 1) return "yashan";
      const key = "sea-" + i;
      places[key] = place;
      return key;
    }) : null;
    const actions = shot.actions.map(action => action.type === "route" && !action.water
      ? { ...action, paths: path ? [path] : action.paths, traveler: sailed ? "boat" : "party" }
      : action);
    return { shot: { ...shot, actions }, scene: { ...scene, places } };
  }

  function deconflictLabels(shot, scene) {
    const names = new Set((shot?.actions || []).filter(action => action.type === "light")
      .flatMap(action => action.places.map(id => scene?.places[id]?.name?.split(/[（(]/u,1)[0]).filter(Boolean)));
    for (const name of atlas.querySelectorAll(".territory-place-name")) {
      const text = name.textContent.trim();
      name.classList.toggle("tour-repeated-place", [...names].some(place => text.startsWith(place)));
    }
    for (const name of atlas.querySelectorAll(".territory-detail-labels text")) {
      name.classList.toggle("tour-repeated-place", Boolean(shot && scene && name.textContent === "现代河道"));
    }
  }

  async function play(step, signal) {
    const { chapter, kind, story, sheet } = step;
    const sceneFrame = sceneFor(step);
    const scene = sceneFrame.scene;
    const order = sceneFrame.shot.originalOrder === undefined ? Number(sheet.dataset.shot) : sceneFrame.shot.originalOrder + 1;
    const shot = visual.directVisual({ ...sceneFrame, story, group:step.group, kind, order });
    const view = camera.stageView({shot, scene, story, kind}, overlay.clientWidth, overlay.clientHeight);
    if (speech?.active()) expanded.delete(chapter.id);
    const overview = expanded.has(chapter.id);
    current?.sheet.removeAttribute("data-active");
    current = step;
    updateListen();
    sheet.dataset.ready = "false";
    sheet.dataset.active = "true";
    stage.dataset.mode = kind;
    stage.dataset.layer = step.onBranch ? "branch" : "main";
    stage.dataset.physicalMap = String(!overview && Boolean(shot?.physical_map));
    stage.dataset.overview = String(overview);
    allStories.hidden = !chapter.eras;
    allStories.setAttribute("aria-pressed", String(overview));
    positionScene = null;
    scenes.clear();
    resetMarkers();
    delete stage.dataset.focus;
    updateTimeline(step);
    const map = shot?.map || story?.map_id || (kind === "closing" ? chapter.maps.at(-1) : chapter.lead_in_map || chapter.maps[0]);
    const lens = overview ? {} : view;
    await placeMap(map, signal, {...lens, edition:shot.edition, segment:shot.segment,
      fade: !shot.actions?.some(action => action.type === "recede" && action.from) });
    if (signal.aborted) return;
    deconflictLabels(overview ? null : shot, scene);
    if (chapter.eras) {
      const entries = overview ? chapter.entries : shot.showStoryMarkers === false ? [] : (step.group?.stories || chapter.entries);
      entries.forEach(entry => addStory(entry));
      if (story) stage.dataset.focus = story.story_id;
      if (story) markCurrent(story);
      if (scene && !overview) {
        const cues = speech?.isCurrent(step) ? speech.recording(step)?.cues : null;
        positionScene = scenes.render(scene, {...shot, lens}, story, atlas, signal,
          action => visual.cueStart(action, cues), () => speech?.elapsed(step));
      }
      requestPosition(true);
    } else {
      for (const entry of chapter.entries) {
        if (signal.aborted) return;
        addStory(entry, kind === "prologue");
        if (kind === "prologue" && !reducedMotion.matches) await delay(4000 / chapter.entries.length, signal);
      }
    }
    if (!signal.aborted) sheet.dataset.ready = "true";
    const hasCut = Boolean(shot.next_map && (kind !== "guide" || speech?.isCurrent(step)));
    if (overview || (!positionScene && !hasCut)) return;
    const start = performance.now();
    const cues = speech?.recording(step)?.cues || [];
    const change = cues.find(item => shot.cutCue ? item.text.includes(shot.cutCue) :
      /边兵调往|吐蕃|收缩|降元/u.test(item.text)) || cues[Math.floor(cues.length / 2)];
    let changed = false;
    async function changeMap() {
      const control = shot.controlChange;
      await placeMap(shot.next_map, signal, {...lens, edition:shot.nextEdition, instant:reducedMotion.matches});
      if (signal.aborted) return;
      deconflictLabels(shot, scene);
      if (control) {
        positionScene?.showControlChange(control);
        requestPosition();
      }
      if (shot.afterCaption && (!control || !reducedMotion.matches)) {
        get("tour-map-note").textContent = shot.afterCaption;
        get("tour-map-note").hidden = false;
      }
    }
    function advance(now) {
      if (signal.aborted) return;
      const played = speech?.elapsed(step);
      const elapsed = played ?? (reducedMotion.matches ? Infinity : now - start);
      if (positionScene?.advance(elapsed)) requestPosition();
      const cutAt = played != null && change ? Math.min(change.end, change.start + (shot.cutOffset || 0)) : shot.cutAfter ?? 1100;
      if (!changed && hasCut && elapsed >= cutAt) {
        changed = true;
        changeMap().catch(error => { if (!signal.aborted) console.error(error); });
      }
      if (positionScene?.pending() || (hasCut && !changed)) requestAnimationFrame(advance);
    }
    requestAnimationFrame(advance);
  }

  function updateTimeline({chapter, kind, group, onBranch}) {
    get("tour-map-period").textContent = chapter.eras ? chapter.title : (kind === "prologue" ? "序章" : "尾声");
    for (const button of timeline.querySelectorAll("button")) {
      if (button.dataset.chapter === chapter.id) {
        if (!button.hasAttribute("aria-current")) {
          timeline.scrollLeft = button.parentElement.offsetLeft - timeline.firstElementChild.offsetLeft - timeline.clientWidth / 3;
        }
        button.setAttribute("aria-current", "step");
        const middle = chapter.years ? " · " + chapter.years : "";
        get("tour-current").textContent = button.textContent + middle +
          (group ? " · " + (onBranch ? "故事支线" : group.number + "/" + spine.groups.length) : "");
      } else button.removeAttribute("aria-current");
    }
  }

  function selectStep() {
    selectedStep = 0;
    if (speech?.active()) return;
    const view = innerWidth >= 850 ? Math.min(215, innerHeight * .35) : stage.getBoundingClientRect().bottom + 40;
    const list = activeSteps();
    const active = list.findLast(step => step.sheet.getBoundingClientRect().top <= view) || list[0];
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
    const list = activeSteps();
    const next = list[list.indexOf(from) + direction];
    if (!next && direction > 0 && branch) leaveStory();
    if (!next) return;
    if (speech?.active()) speech.start(list, next);
    else reveal(next, focus);
  }
  function reveal(next, focus = false) {
    next.sheet.scrollIntoView({ block: "start", behavior: "instant" });
    if (focus) {
      const heading = next.sheet.querySelector("h2");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
    activate(next);
  }

  function dialog(title, ...children) {
    if (speech?.active()) speech.pause();
    get("tour-dialog-title").textContent = title;
    get("tour-dialog-body").replaceChildren(...children);
    if (!modal.open) modal.showModal();
  }

  function contents(chapter, group) {
    if (group) {
      const search = node("input", "tour-search");
      search.type = "search";
      search.placeholder = "搜索本主题的人物、地点和故事";
      search.setAttribute("aria-label", search.placeholder);
      const list = node("ul", "tour-story-list");
      const update = () => {
        const query = search.value.trim();
        const stories = group.stories.filter(story => !query ||
          [story.shortName, story.title, story.intro, ...story.people.map(person => person.name)].some(text => text.includes(query)));
        list.replaceChildren(...stories.map(story => {
          const item = node("li");
          const entry = button(story.shortName, () => openStory(story.story_id));
          entry.append(node("small", "", story.intro.split("：")[0]));
          item.append(entry);
          return item;
        }));
        if (!stories.length) list.append(node("li", "", "没有匹配的故事。"));
      };
      search.addEventListener("input", update);
      update();
      dialog(group.theme.title + " · " + group.stories.length + " 篇", search, list);
      return;
    }
    const chapters = node("div", "tour-topics");
    for (const item of spine.chapters.filter(item => item.eras)) {
      const detail = node("details");
      detail.open = item.id === chapter?.id || item.id === current?.chapter.id;
      detail.append(node("summary", "", item.title + " · " + item.years));
      for (const topic of spine.groups.filter(topic => topic.chapter.id === item.id)) {
        detail.append(button(topic.theme.title + " · " + topic.stories.length + " 篇", () => jump(themeSteps.get(topic.id))));
      }
      chapters.append(detail);
    }
    dialog("时代与主题", chapters, link("逐篇有声版 ↗", "tour-paper.html?mode=stories"), link("纸本预览 ↗", "tour-paper.html"));
  }

  function revisit() {
    const menu = node("div", "tour-topics");
    for (const [name, ids] of returnRoutes) {
      const group = node("details");
      group.append(node("summary", "", name));
      for (const id of ids) {
        const step = themeSteps.get(id);
        group.append(button(step.chapter.title + " · " + step.group.theme.title, () => jump(step)));
      }
      menu.append(group);
    }
    menu.firstElementChild.open = true;
    dialog("沿同一条线回看", menu);
  }

  function jump(step) {
    if (!step) return;
    if (modal.open) modal.close();
    if (branch) leaveStory(step);
    else if (speech?.active()) speech.start(steps, step);
    else reveal(step, true);
  }

  function openStory(id, shotNumber, fromStoryLink = false) {
    const group = spine.forStory.get(id);
    if (!group) return;
    const listening = speech?.active();
    if (listening) speech.pause();
    if (modal.open) modal.close();
    const keepPosition = fromStoryLink || group === current?.group;
    const back = branch && keepPosition ? branch.back : keepPosition && current ? current : themeSteps.get(group.id);
    const top = branch && keepPosition ? branch.top : back === current ? current.sheet.getBoundingClientRect().top : null;
    const timeline = storyBranch(library, spine, id);
    branchReading.replaceChildren();
    branch = {
      steps: timeline.frames.map(frame => createStep(frame, branchReading, true)), back, top,
    };
    mainReading.hidden = true;
    branchReading.hidden = false;
    filterScroll();
    const entry = branch.steps.find(step => step.shot.originalOrder === shotNumber - 1) || branch.steps[0];
    if (listening) speech.start(branch.steps, entry);
    else reveal(entry, true);
  }

  function filterScroll() {
    lastWheel = touch = null;
  }

  function leaveStory(destination) {
    if (!branch) return;
    if (speech?.active()) speech.pause();
    const { back, top } = branch;
    branch = null;
    branchReading.replaceChildren();
    branchReading.hidden = true;
    mainReading.hidden = false;
    filterScroll();
    if (destination || top === null) reveal(destination || back, true);
    else {
      window.scrollBy({ top: back.sheet.getBoundingClientRect().top - top, behavior: "instant" });
      const heading = back.sheet.querySelector("h2");
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      activate(back);
    }
  }

  function activeSceneAt(target) {
    return current?.kind === "scene" && current.shot.phase !== "aftermath" && !modal.open &&
      !target.closest(".tour-step[data-people], .tour-timeline, .tour-header, .tour-popover, button, a");
  }

  let lastWheel, touch;
  document.addEventListener("wheel", event => {
    if (event.ctrlKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    if (!event.target.closest(".tour-timeline") && speech?.active()) speech.pause();
    if (!activeSceneAt(event.target)) return;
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
      if (Math.abs(dy) > Math.max(26, Math.abs(contact.clientX - touch.x))) {
        if (speech?.active()) speech.pause();
        navigate(current, Math.sign(dy));
      }
    }
    touch = null;
  }, { passive: true });
  document.addEventListener("touchcancel", () => { touch = null; }, { passive: true });

  allStories.addEventListener("click", () => {
    if (speech?.active()) speech.pause();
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
  get("tour-contents").addEventListener("click", () => contents());
  get("tour-dialog-close").addEventListener("click", () => modal.close());

  listen.addEventListener("click", () => {
    if (!current || !speech) return;
    if (speech.active()) speech.pause();
    else {
      hint.hidden = true;
      speech.start(activeSteps(), current, true);
    }
  });

  function updateListen() {
    if (!current || !speech) return;
    const playing = speech.active();
    const available = speech.recording(current);
    const original = current.onBranch && !speech.complete(current);
    listen.disabled = !playing && !available;
    listen.textContent = playing ? "暂停讲解" : !available ? "本镜配音待补" :
      original ? "播放原有旁白" : "播放讲解";
    listen.setAttribute("aria-pressed", String(playing));
  }

  function enableSpeech(create) {
    Promise.all(["spine-voice","voice","episode-voice"].map(folder =>
      request("overview/"+folder+"/manifest.json","json")))
      .then(([main, branches, complete]) => {
        speech = create({main,branches,complete}, {
          onFrame: step => reveal(step),
          onCue: cue => {
            subtitle.textContent = cue ? (cue.kind === "quote" ? "「" + cue.text + "」" : cue.text) : "";
            subtitle.hidden = !cue;
          },
          onState: updateListen,
          onError: error => {
            hint.hidden = false;
            hint.textContent = "讲解音频暂时无法播放。" + (error?.message || "");
          },
        });
        updateListen();
      }).catch(() => {
        listen.textContent = "讲解音频未载入";
      });
  }

  Promise.all([
    request("data/tour/tour-chapters.json", "json"), request("data/tour/tour-stops.json", "json"),
    request("overview/catalog.json", "json"), request("data/tour/tour-scenes.json", "json"),
    import("./overview/series.mjs"), import("./overview/spine.mjs"), import("./overview/spine-script.mjs"),
    import("./overview/travel.mjs"), import("./overview/spine-visuals.mjs"),
    import("./overview/guide-speech.mjs"), import("./overview/spine-camera.mjs"),
  ]).then(([definition, stories, catalog, screenplay, data, route, script, travel, visuals, audio, mapCamera]) => {
      visual = visuals;
      camera = mapCamera;
      library = data.buildSeries(definition, stories, screenplay.scenes, catalog);
      spine = route.buildSpine(library);
      storyBranch = route.storyBranch;
      returnRoutes = script.returnRoutes;
      yashanPassage = travel.yashanPassage;
      const archive = Object.entries(catalog).map(([record, entry]) => ({record, ...entry}));
      const chapters = buildTour(definition, stories, archive);
      chapters.forEach(chapter => chapterIndex.set(chapter.id, chapter));
      createReading(chapters);
      hint.hidden = true;
      get("tour-contents").disabled = false;
      enableSpeech(audio.guideSpeech);
      addEventListener("scroll", queueSelection, { passive: true });
      addEventListener("resize", queueSelection);
      new ResizeObserver(() => requestPosition(true)).observe(overlay);
      const story = query.get("story");
      const theme = themeSteps.get(query.get("theme"));
      const era = chapterSteps.get(query.get("era"));
      const hashStep = () => steps.find(step => step.sheet.id === location.hash.slice(1));
      const hash = hashStep();
      addEventListener("hashchange", () => jump(hashStep()));
      if (story && spine.forStory.has(story)) openStory(story, Number(query.get("shot")) || undefined);
      else if (theme || era || hash) reveal(theme || era || hash);
      else selectStep();
    }).catch(error => {
      hint.textContent = "导览暂时无法加载。" + error.message;
      console.error(error);
    });
})();
