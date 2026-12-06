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
  const mapLayers = get("tour-map-layers");
  const mapToolbar = get("tour-map-controls");
  const overlay = get("tour-marks");
  const inset = get("tour-inset");
  const popover = get("tour-popover");
  const reading = get("tour-reading");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const timeline = get("tour-ticks");
  const eraRail = get("tour-era-rail");
  const hint = get("tour-status");
  const allStories = get("tour-all-stories");
  const modal = get("tour-dialog");
  const scenes = window.HUAXIA_TOUR_SCENES;
  const mapCues = new Map(window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues.map(cue => [cue.id, cue])));
  const projectionChanges = new MutationObserver(requestPosition);
  const steps = [];
  const markers = new Map();
  const expanded = new Set();
  let atlas, atlasCamera, bounds, mapView, current, controller, currentMarker, previousMark, frame, positionScene;
  let spine, library, branch, mainReading, branchReading, storyBranch, returnRoutes, yashanPassage;
  let overviewReferences, storyReferences;
  let speech, visual, camera, tourPeriod, continuous = false, selectionFrame, alignedScroll;
  let activeEra;
  let regionalView, viewportControls;
  const desktopLayout = matchMedia("(min-width: 850px)");
  const listen = get("tour-listen");
  const media = get("tour-audio");
  const eraLayerControl = get("tour-era-layer");
  let eraLayer = "history";
  const audioStatus = get("tour-audio-status");
  const volume = get("tour-volume");
  const subtitle = get("tour-subtitle");
  const chapterSteps = new Map(), chapterIndex = new Map(), themeSteps = new Map();
  const eraControls = new Map();
  const storySteps = step => step.case?.steps || [step];
  const phaseOf = ({kind,shot}) =>
    kind === "guide" || shot.phase === "opening" ? "背景" :
    kind === "handoff" || shot.phase === "aftermath" ? "结局与后续" : "经过";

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
  function appendLiteraryReference(sheet, reference) {
    if (!reference) return;
    const note = node("p", "tour-reading-note tour-literary-reference");
    note.append("名著关联 · ", link("《" + reference.work + "》", reference.textUrl),
      " " + reference.summary);
    if (reference.historyUrl) note.append(" ", link("查看依据", reference.historyUrl));
    sheet.append(note);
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
      const person = storyId ? button(name, () => openStory(storyId)) : node("strong", "tour-person-name", name);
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
      controls.append(button("本时代的故事", () => contents(chapter)));
    } else if (kind === "guide" || kind === "handoff") {
      const guiding = kind === "guide";
      sheet.append(node("h3", "tour-frame-title", shot.heading || (guiding ? group.narrative.question : "故事怎样收场")),
        contextLabels(orientation),
        node("p","tour-line",shot.narration));
      if (!guiding) {
        if (shot.memory) sheet.append(node("p","tour-memory",shot.memory));
        if (!shot.heading) sheet.append(node("p","tour-scene-closing",group.link));
        if (order === unit.frames.length - 1) {
          appendLiteraryReference(sheet, overviewReferences.get(group.id));
          controls.append(link("阅读全文 →", readLink(library.byStory.get(group.story).story)));
        }
      }
    } else if (kind === "scene") {
      const final = order === unit.frames.length - 1;
      if (onBranch && shot.phase) sheet.dataset.phase = shot.phase;
      if (!onBranch || shot.originalOrder !== undefined) sheet.dataset.shot = String(onBranch ? original : order + 1);
      if (shot.heading) sheet.append(node("h3", "tour-frame-title", shot.heading));
      sheet.append(contextLabels(orientation));
      if (onBranch && story.evidence !== "history") {
        sheet.append(node("p","tour-caption",story.evidence === "legend" ? "传说及其流传" : "文学作品及其流传"));
      }
      sheet.append(node("p", "tour-line", shot.outcome || shot.displayNarration || shot.narration));
      if (onBranch && shot.memory) {
        if (!shot.heading) sheet.append(node("h3","tour-memory-title","后来"));
        sheet.append(node("p","tour-memory",shot.memory));
      }
      if (onBranch && final && group.handoff.frames.length > 1) {
        const after = shot.continueAt ? group.handoff.frames.findIndex(frame=>frame.shot.handoffId===shot.continueAt) : 0;
        const label = shot.continueAt ? "继续看沙州起事 →" : "沿河西看后续 →";
        controls.append(button(label, () => jump(steps.find(item => item.voiceKey===group.handoff.key && item.voiceShot===after))));
      }
      if (onBranch && final) {
        appendLiteraryReference(sheet, storyReferences.get(story.story_id));
        if (shot.nextTheme) controls.append(button(shot.nextTheme.label + " →", () => jump(themeSteps.get(shot.nextTheme.id))));
        controls.append(link("阅读全文 →", readLink(story)));
      }
    } else if (kind === "closing") {
      sheet.dataset.ready = "false";
      sheet.append(node("p", "tour-step-meta", chapter.title + " · 时代收尾"),
        node("h2", "", opening.title), node("p", "tour-line", opening.end));
    } else {
      const intro = kind === "prologue";
      sheet.append(node("p", "tour-step-meta", intro ? "序章 · 全史概述" : "尾声 · 当代全图"),
        node("h2", "", intro ? "沿地图看三千年" : "循迹至今"),
        node("p", "tour-line", shot.narration));
      if (intro) {
        sheet.append(node("p", "tour-intro-scope",
          "主导览按时代讲 " + spine.groups.length + " 篇代表故事。全部 " + chapter.entries.length +
          " 篇都能从地图地点或故事目录打开。"));
        controls.append(button("从先秦读起", () => jump(chapterSteps.get("pre-qin"))));
        const serial = button("连续播放导览", playContinuously);
        serial.id = "tour-play-series";
        serial.disabled = true;
        controls.append(serial);
        sheet.insertBefore(controls, sheet.querySelector(".tour-line"));
      } else controls.append(button("按主题回看", revisit));
    }
    if (shot.people?.length) sheet.querySelector(".tour-line").after(scenePeople(shot.people));
    if (shot.noteText) sheet.append(node("p","tour-reading-note",shot.noteText));
    for (const {id,label} of shot.relatedStories || []) {
      controls.append(button(label+" →", () => openStory(id)));
    }
    if (shot.audioPreview || shot.inlinePlayback) {
      const player = button("播放旁白", () => toggleSpeech(step));
      player.className = "tour-story-listen";
      player.disabled = true;
      controls.classList.add("tour-story-audio");
      controls.append(player);
      if (shot.audioPreview) {
        const standalone = link("单听音轨 ↗", shot.audioPreview);
        standalone.target = "_blank";
        standalone.rel = "noopener";
        standalone.className = "tour-story-audio-link";
        controls.append(standalone);
      }
      sheet.querySelector(".tour-line").before(controls);
    }
    if (controls.childElementCount && !controls.parentNode) sheet.append(controls);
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

  function fillCase(storyCase) {
    const {article, steps:shots} = storyCase;
    const first = shots[0];
    const {chapter, group, story, onBranch} = first;
    const feature = story || library.byStory.get(group.story).story;
    const header = node("header", "tour-case-header");
    const context = node("div", "tour-case-context");
    const counter = node("span", "tour-case-count");
    context.append(node("p", "", chapter.title + " / " + group.theme.title), counter);
    const heading = node("div", "tour-case-heading");
    const title = node("h2", "tour-case-title", feature.shortName);
    title.id = first.sheet.id + "-title";
    article.dataset.story = feature.story_id;
    article.setAttribute("aria-labelledby", title.id);
    heading.append(title);
    if (onBranch) heading.append(button("返回原处", () => leaveStory()));
    else if (group.stories.some(item => item.story_id !== feature.story_id)) {
      heading.append(button("相关故事", () => contents(chapter, group)));
    }
    const phases = node("nav", "tour-phases");
    phases.setAttribute("aria-label", "故事章节");
    const controls = new Map();
    shots.forEach((step, index) => {
      const phase = phaseOf(step);
      step.case = storyCase;
      step.caseIndex = index;
      step.sheet.setAttribute("aria-label", phase + "，第 " + (index + 1) + " 幕");
      if (controls.has(phase)) return;
      const control = button(phase, () => move(step));
      control.setAttribute("aria-controls", step.sheet.id);
      controls.set(phase, control);
      phases.append(control);
    });
    header.append(context, heading, phases);
    article.prepend(header);
    Object.assign(storyCase, {header, counter, controls});
  }

  function appendReading(frames, parent, onBranch = false) {
    const cases = [];
    let storyCase;
    const list = frames.map(frame => {
      const {group} = frame.unit;
      if (!group) storyCase = undefined;
      else if (storyCase?.group !== group) {
        const article = node("article", "tour-case");
        parent.append(article);
        storyCase = {article, group, steps:[]};
        cases.push(storyCase);
      }
      const step = createStep(frame, storyCase?.article || parent, onBranch);
      storyCase?.steps.push(step);
      return step;
    });
    cases.forEach(fillCase);
    return list;
  }

  function overviewTimeline(chapters, openings) {
    const overview = node("section", "tour-overview");
    overview.setAttribute("aria-labelledby", "tour-overview-title");
    const heading = node("h3", "", "沿时间线读九个时代");
    heading.id = "tour-overview-title";
    const list = node("ol", "tour-overview-list");
    for (const chapter of chapters.filter(entry => entry.eras)) {
      const row = node("li");
      const control = button("", () => jump(chapterSteps.get(chapter.id)));
      const header = node("span", "tour-overview-era");
      header.append(node("strong", "", chapter.title), node("span", "", chapter.years));
      control.append(header, node("span", "tour-overview-preview", openings[chapter.id].preview));
      row.append(control);
      list.append(row);
    }
    overview.append(heading, list);
    return overview;
  }

  function createReading(chapters, openings) {
    mainReading = node("div", "tour-document");
    branchReading = node("div", "tour-branch");
    branchReading.hidden = true;
    reading.append(mainReading, branchReading);
    steps.push(...appendReading(spine.frames, mainReading));
    steps[0].sheet.append(overviewTimeline(chapters, openings));
    steps.forEach((step, index) => {
      if (!chapterSteps.has(step.chapter.id)) chapterSteps.set(step.chapter.id, step);
      if (step.kind === "guide") themeSteps.set(step.group.id, step);
      const group = step.case;
      if (!group || group.steps.at(-1) !== step) return;
      const next = steps[index + 1];
      if (!next) return;
      const footer = node("footer", "tour-case-footer");
      const label = next.kind === "guide" ? "下一篇 · " + library.byStory.get(next.group.story).story.shortName : "时代收尾";
      footer.append(button(label + " ↓", () => move(next)));
      group.article.append(footer);
    });
    const eras = eraRail.querySelector("ol");
    chapters.forEach((chapter, i) => {
      const item = node("li");
      const control = button(shortLabels[i], () => jump(chapterSteps.get(chapter.id)));
      control.title = chapter.title;
      control.dataset.chapter = chapter.id;
      item.append(control);
      timeline.append(item);
      if (!chapter.eras) return;
      const label = chapter.title;
      const eraItem = node("li");
      const eraButton = button("", () => jump(chapterSteps.get(chapter.id)));
      eraButton.title = chapter.years;
      const period = node("span", "tour-era-period");
      period.hidden = true;
      eraButton.append(node("span", "", label), period);
      eraItem.append(eraButton);
      eras.append(eraItem);
      eraControls.set(chapter.id, {label, control:eraButton, period});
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
    const kind = edge ? "edge" : story.evidence === "legend" ? "legend" : story.evidence === "literature" ? "literature" : "point";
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
    const matrix = atlasCamera?.getCTM();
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
  }

  function requestPosition() {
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

  const traditional = story => ["legend","literature"].includes(story.evidence);

  function eraEntries(chapter, show) {
    eraLayerControl.hidden = !show;
    if (!show) return [];
    const history = chapter.entries.filter(story => !traditional(story));
    const tradition = chapter.entries.filter(traditional);
    for (const tab of eraLayerControl.querySelectorAll("button")) {
      const isHistory = tab.dataset.eraLayer === "history";
      const count = isHistory ? history.length : tradition.length;
      tab.textContent = (isHistory ? "史事 " : "传说与文学 ") + count;
      tab.hidden = !count;
      tab.setAttribute("aria-pressed", String(eraLayer === tab.dataset.eraLayer));
    }
    return eraLayer === "tradition" ? tradition : history;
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
    const key = JSON.stringify([id, options.edition, options.segment, options.bounds, options.focus, options.zoom, options.regional]);
    const changed = mapView !== key;
    if (changed) {
      const result = await window.drawTerritoryEmbed(id, basemap, { ...options, signal });
      if (!result || signal.aborted) return;
      mapView = key;
      atlas = result.svg;
      const nextCamera = atlas.querySelector(".territory-camera");
      if (nextCamera !== atlasCamera) {
        projectionChanges.disconnect();
        atlasCamera = nextCamera;
        if (atlasCamera) projectionChanges.observe(atlasCamera, {attributeFilter:["transform"]});
      }
      bounds = result.bounds;
    }
    stage.dataset.map = id;
    const period = mapCues.get(id)?.label;
    const heading = get("tour-map-cue");
    const area = stage.dataset.overview === "true" ? "全段地点" : current?.orientation?.area;
    heading.textContent = area || (id === "today" ? "当代全图" : period || "");
    heading.title = [current?.orientation?.when, period].filter(Boolean).join(" · ");
    requestPosition();
    return changed;
  }

  function regionalCamera(config, signal) {
    if (regionalView?.id !== config.id || regionalView.atlas !== atlas) {
      regionalView = {id:config.id, atlas, bounds:config.bounds, view:config.start};
    }
    const state = regionalView;
    let flight;
    function apply(view) {
      regionalView.view = view;
      syncViewport();
    }
    function steer(to, now) {
      if (reducedMotion.matches) {
        apply(to);
        return;
      }
      if (state.view.every((value, i) => Math.abs(value - to[i]) < .001)) return;
      flight = {from:state.view, to, start:now, painted:now};
    }
    steer(config.start, performance.now());
    return {
      steer,
      advance(now) {
        if (!flight || signal.aborted || regionalView !== state || now - flight.painted < 28) return;
        const fraction = reducedMotion.matches ? 1 : Math.min(1, (now - flight.start) / 1450);
        const mix = fraction ** 2 * (3 - 2 * fraction);
        apply(flight.from.map((start, i) => start + (flight.to[i] - start) * mix));
        flight.painted = now;
        if (fraction === 1) flight = null;
      },
      moving: () => Boolean(flight),
    };
  }

  function syncViewport(options) {
    const {clientWidth:width,clientHeight:height} = overlay;
    if (!width || !height) return;
    const view = regionalView ? camera.regionalViewport(regionalView.bounds, regionalView.view, width, height) : null;
    viewportControls.setAutomatic(view,options);
  }

  function easeMap(previous, signal) {
    const next = atlasCamera?.getCTM();
    if (!previous?.a || !next?.a) return;
    const {clientWidth:width,clientHeight:height} = overlay;
    const limitX = width * .032, limitY = height * .028;
    const offset = (mid, scale, oldScale, translate, oldTranslate, limit) =>
      Math.max(-limit, Math.min(limit, (mid - translate) * oldScale / scale + oldTranslate - mid));
    const x = offset(width / 2, next.a, previous.a, next.e, previous.e, limitX);
    const y = offset(height / 2, next.d, previous.d, next.f, previous.f, limitY);
    const zoom = Math.min(.065, Math.abs(Math.log(next.d / previous.d)) * .04);
    const scale = 1 + Math.max(2 * Math.abs(x) / width, 2 * Math.abs(y) / height, zoom);
    if (scale < 1.004) return;
    // Move one composited layer. The atlas, routes and pins keep their relative positions.
    const animation = mapLayers.animate([
      {transform:`translate(${x}px,${y}px) scale(${scale})`},
      {transform:"none"},
    ], {duration:235,easing:"cubic-bezier(.18,.62,.35,1)"});
    const cancel = () => animation.cancel();
    signal.addEventListener("abort", cancel, {once:true});
    animation.finished.then(
      () => signal.removeEventListener("abort", cancel),
      () => signal.removeEventListener("abort", cancel),
    );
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

  async function play(step, signal, manual) {
    const adjusted = viewportControls.clear();
    const { chapter, kind, story, sheet } = step;
    const sceneFrame = sceneFor(step);
    const scene = sceneFrame.scene;
    const order = sceneFrame.shot.originalOrder === undefined ? Number(sheet.dataset.shot) : sceneFrame.shot.originalOrder + 1;
    const shot = visual.directVisual({ ...sceneFrame, story, group:step.group, kind, order });
    const view = camera.stageView({shot, scene, story, kind}, overlay.clientWidth, overlay.clientHeight);
    if (speech?.active()) expanded.delete(chapter.id);
    const overview = expanded.has(chapter.id);
    const region = overview ? null : shot.regionalCamera;
    if (!region) regionalView = null;
    current?.sheet.removeAttribute("data-active");
    if (current !== step) audioStatus.hidden = true;
    current = step;
    updateListen();
    if (speech && !speech.active() && step.case?.steps[0].shot.audioPreview) speech.warm(step).catch(() => {});
    sheet.dataset.ready = "false";
    sheet.dataset.active = "true";
    stage.dataset.mode = kind;
    stage.dataset.layer = step.onBranch ? "branch" : "main";
    stage.dataset.physicalMap = String(Boolean(shot.physical_map && (!overview || shot.contextMap?.replaceTerritories)));
    stage.dataset.overview = String(overview);
    allStories.hidden = !chapter.eras;
    allStories.textContent = overview ? "返回讲解" : "时代总图";
    allStories.setAttribute("aria-pressed", String(overview));
    const overviewStories = eraEntries(chapter,overview);
    positionScene = null;
    scenes.clear(Boolean(region));
    resetMarkers();
    delete stage.dataset.focus;
    updateTimeline(step);
    updateEraRail(step);
    const map = shot?.map || story?.map_id || (kind === "closing" ? chapter.maps.at(-1) : chapter.lead_in_map || chapter.maps[0]);
    const lens = overview ? (chapter.id === "pre-qin" ? {bounds:[101.5,23.4,127,42.4]} : {}) :
      region ? {bounds:region.bounds, regional:region.id} : view;
    const previousCamera = !region && manual && !reducedMotion.matches ? atlasCamera?.getCTM() : null;
    const changedMap = await placeMap(map, signal, {...lens, edition:shot.edition, segment:shot.segment, instant:manual,
      fade: !shot.actions?.some(action => action.type === "recede" && action.from) });
    if (signal.aborted) return;
    const tracking = region && regionalCamera(region, signal);
    syncViewport({redraw:true,alreadyDrawn:changedMap || !adjusted});
    mapToolbar.hidden = !atlasCamera;
    deconflictLabels(overview ? null : shot, scene);
    if (chapter.eras) {
      const entries = overview ? overviewStories : shot.showStoryMarkers === false ? [] : (step.group?.stories || chapter.entries);
      entries.forEach(entry => addStory(entry));
      if (story) stage.dataset.focus = story.story_id;
      if (story) markCurrent(story);
      if (scene && !overview) {
        const cues = speech?.isCurrent(step) ? speech.recording(step)?.cues : null;
        positionScene = scenes.render(scene, {...shot, lens}, story, atlas, signal,
          action => visual.cueStart(action, cues), () => speech?.elapsed(step),
          target => tracking?.steer(target, performance.now()));
      } else if (scene && shot.contextMap?.replaceTerritories) {
        positionScene = scenes.render(scene,{
          contextMap:shot.contextMap,caption:shot.contextMap.caption,actions:[],roomForEraRail:true,
        },story,atlas,signal);
      }
      requestPosition();
    } else {
      for (const entry of chapter.entries) {
        if (signal.aborted) return;
        addStory(entry, kind === "prologue");
        if (kind === "prologue" && !reducedMotion.matches) await delay(4000 / chapter.entries.length, signal);
      }
    }
    if (signal.aborted) return;
    if (previousCamera) easeMap(previousCamera, signal);
    sheet.dataset.ready = "true";
    const hasCut = Boolean(shot.next_map && (kind !== "guide" || speech?.isCurrent(step)));
    if (overview || (!positionScene && !hasCut)) return;
    const start = performance.now();
    const cues = speech?.recording(step)?.cues || [];
    const change = cues.find(item => shot.cutCue ? item.text.includes(shot.cutCue) :
      /边兵调往|吐蕃|收缩|降元/u.test(item.text)) || cues[Math.floor(cues.length / 2)];
    let changed = false;
    async function changeMap() {
      const control = shot.controlChange;
      const changedMap = await placeMap(shot.next_map, signal, {...lens, edition:shot.nextEdition, instant:reducedMotion.matches});
      if (signal.aborted) return;
      syncViewport({redraw:true,alreadyDrawn:changedMap});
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
      tracking?.advance(now);
      if (positionScene?.advance(elapsed)) requestPosition();
      const cutAt = played != null && change ? Math.min(change.end, change.start + (shot.cutOffset || 0)) : shot.cutAfter ?? 1100;
      if (!changed && hasCut && elapsed >= cutAt) {
        changed = true;
        changeMap().catch(error => { if (!signal.aborted) console.error(error); });
      }
      if (positionScene?.pending() || tracking?.moving() || (hasCut && !changed)) requestAnimationFrame(advance);
    }
    requestAnimationFrame(advance);
  }

  function updateTimeline({chapter, kind}) {
    if (stage.dataset.chapter === chapter.id) return;
    stage.dataset.chapter = chapter.id;
    get("tour-map-period").textContent = chapter.eras ? chapter.title : (kind === "prologue" ? "序章" : "尾声");
    for (const button of timeline.querySelectorAll("button")) {
      if (button.dataset.chapter === chapter.id) {
        if (!button.hasAttribute("aria-current")) {
          timeline.scrollLeft = button.parentElement.offsetLeft - timeline.firstElementChild.offsetLeft - timeline.clientWidth / 3;
        }
        button.setAttribute("aria-current", "step");
        const middle = chapter.years ? " · " + chapter.years : "";
        get("tour-current").textContent = button.textContent + middle;
      } else button.removeAttribute("aria-current");
    }
  }

  function updateEraRail(step) {
    const entry = eraControls.get(step.chapter.id);
    if (activeEra !== entry) {
      activeEra?.control.removeAttribute("aria-current");
      if (activeEra) activeEra.period.hidden = true;
      activeEra = entry;
      entry?.control.setAttribute("aria-current", "step");
    }
    if (!entry) return;
    const label = step.story || step.orientation?.eraLabel ? tourPeriod(step) : "";
    const detail = label === entry.label ? "" : label;
    if (entry.period.textContent !== detail) entry.period.textContent = detail;
    entry.period.hidden = !detail;
    // Keep the active era visible on short screens without moving the page.
    const rail = eraRail.getBoundingClientRect();
    const control = entry.control.getBoundingClientRect();
    if (control.top < rail.top) eraRail.scrollTop += control.top - rail.top;
    else if (control.bottom > rail.bottom) eraRail.scrollTop += control.bottom - rail.bottom;
  }

  function activate(step, manual = false) {
    controller?.abort();
    const next = new AbortController();
    controller = next;
    play(step, next.signal, manual).catch(error => {
      if (next.signal.aborted) return;
      hint.hidden = false;
      hint.textContent = "导览暂时无法显示。" + error.message;
      console.error(error);
    });
  }

  function syncStoryNavigation(step) {
    const storyCase = step.case;
    if (!storyCase) return;
    storyCase.counter.textContent = (step.caseIndex + 1) + " / " + storyCase.steps.length;
    for (const [phase, control] of storyCase.controls) {
      if (phase === phaseOf(step)) control.setAttribute("aria-current", "step");
      else control.removeAttribute("aria-current");
    }
  }

  function readingTop() {
    return parseFloat(getComputedStyle(stage).top) + (desktopLayout.matches ? 0 : stage.offsetHeight);
  }

  function stepTop(step) {
    return step.sheet.getBoundingClientRect().top - (step.case?.header.offsetHeight || 0);
  }

  function selectStep() {
    selectionFrame = 0;
    const aligned = alignedScroll;
    alignedScroll = undefined;
    if (modal.open || (aligned !== undefined && Math.abs(scrollY - aligned) < 2)) return;
    const visible = branch?.steps || steps;
    const threshold = readingTop() + 32;
    // Each story stays in normal document flow, so its frames can be found in scroll order.
    let low = 0, high = visible.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (stepTop(visible[mid]) <= threshold) low = mid + 1;
      else high = mid;
    }
    const step = visible[Math.max(0, low - 1)];
    if (!step || current === step) return;
    if (speech?.active()) speech.pause();
    continuous = false;
    syncStoryNavigation(step);
    activate(step, true);
  }

  function queueSelection() {
    if (!selectionFrame) selectionFrame = requestAnimationFrame(selectStep);
  }

  function reveal(step, focus = false, manual = false) {
    const target = Math.max(0, window.scrollY + stepTop(step) - readingTop());
    if (Math.abs(window.scrollY - target) > 1) {
      window.scrollTo({top:target, behavior:"instant"});
      alignedScroll = window.scrollY;
    }
    if (focus) {
      const heading = step.sheet.querySelector("h2, h3, .tour-context-labels") || step.sheet;
      heading.tabIndex = -1;
      heading.focus({preventScroll:true});
    }
    syncStoryNavigation(step);
    activate(step, manual);
  }

  function move(step) {
    if (speech?.active()) speech.pause();
    continuous = false;
    reveal(step, true, true);
  }

  function dialog(title, ...children) {
    if (speech?.active()) speech.pause();
    get("tour-dialog-title").textContent = title;
    get("tour-dialog-body").replaceChildren(...children);
    if (!modal.open) modal.showModal();
  }

  function contents(chapter, group) {
    const search = node("input", "tour-search");
    search.type = "search";
    search.placeholder = "搜索故事、人物、地点或名著";
    search.setAttribute("aria-label", search.placeholder);
    const filters = node("div", "tour-catalog-filters");
    const era = node("select");
    era.setAttribute("aria-label", "按时代查找");
    for (const {id,title} of [{id:"",title:"所有时代"}, ...spine.chapters.filter(item => item.eras)]) {
      const option = node("option","",title);
      option.value = id;
      era.append(option);
    }
    era.value = chapter?.eras ? chapter.id : current?.chapter.eras ? current.chapter.id : "";
    if (!group) filters.append(era);
    filters.append(search);
    const list = node("ul", "tour-story-list");
    const update = () => {
      const term = search.value.replace(/[《》]/gu, "").trim();
      const excluded = current?.story?.story_id || group?.story;
      const stories = (group?.stories || spine.ordered).filter(story =>
        (group ? story.story_id !== excluded : !era.value || story.chapter_id === era.value) &&
        (!term || [story.shortName, story.title, story.intro, storyReferences.get(story.story_id)?.work ?? "",
          ...story.people.map(person => person.name)]
          .some(text => text.includes(term))));
      list.replaceChildren(...stories.map(story => {
        const item = node("li");
        const topic = spine.forStory.get(story.story_id);
        const work = storyReferences.get(story.story_id)?.work;
        const workMatch = term && work?.includes(term);
        const entry = button(story.shortName, () => {
          if (topic.story === story.story_id && !group && !workMatch) jump(themeSteps.get(topic.id));
          else openStory(story.story_id);
        });
        entry.append(node("small", "", story.intro.split("：")[0]));
        if (workMatch) entry.append(node("small", "", "《" + work + "》"));
        item.append(entry);
        return item;
      }));
      if (term && !group) {
        for (const [id, note] of overviewReferences) {
          if (note.story || ![note.work, note.person ?? ""].some(text => text.includes(term))) continue;
          const step = steps.find(item => item.group?.id === id && item.sheet.querySelector(".tour-literary-reference"));
          if (!step || (era.value && step.chapter.id !== era.value)) continue;
          const item = node("li");
          const entry = button(note.person + " · 《" + note.work + "》", () => jump(step));
          entry.append(node("small", "", step.chapter.title));
          item.append(entry);
          list.append(item);
        }
      }
      if (!list.childElementCount) list.append(node("li", "tour-catalog-empty", "没有找到符合条件的故事。"));
    };
    era.addEventListener("change", update);
    search.addEventListener("input", update);
    update();
    const catalogControl = node("div", "tour-catalog-actions");
    if (group) catalogControl.append(button("查看全部故事", () => contents(chapter)));
    else {
      const play = button("连续播放导览", playContinuously);
      play.disabled = !speech;
      catalogControl.append(play, link("逐篇有声版 ↗", "tour-paper.html?mode=stories"), link("纸本预览 ↗", "tour-paper.html"));
    }
    dialog(group ? group.theme.title + " · 相关故事" : "故事目录", filters, catalogControl, list);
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
    else move(step);
  }

  function openStory(id, shotNumber) {
    const group = spine.forStory.get(id);
    if (!group) return;
    if (modal.open) modal.close();
    if (branch && current?.story?.story_id === id) {
      stopPreview();
      return;
    }
    const back = current || themeSteps.get(group.id);
    const timeline = storyBranch(library, spine, id);
    const fragment = document.createDocumentFragment();
    const nextSteps = appendReading(timeline.frames, fragment, true);
    branch = {steps:nextSteps, back, scrollY:current ? window.scrollY : null, parent:branch,
      article:fragment.firstElementChild};
    branchReading.replaceChildren(fragment);
    mainReading.hidden = true;
    branchReading.hidden = false;
    const entry = branch.steps.find(step => step.shot.originalOrder === shotNumber - 1) || branch.steps[0];
    move(entry);
  }

  function leaveStory(destination) {
    if (!branch) return;
    const {back, scrollY, parent} = branch;
    branch = destination ? null : parent;
    branchReading.replaceChildren(...(branch ? [branch.article] : []));
    branchReading.hidden = !branch;
    mainReading.hidden = Boolean(branch);
    move(destination || back);
    if (!destination && scrollY !== null) window.scrollTo({top:scrollY,behavior:"instant"});
  }

  function playContinuously() {
    if (!speech) return;
    if (modal.open) modal.close();
    if (branch) leaveStory(steps[0]);
    continuous = true;
    hint.hidden = true;
    audioStatus.hidden = true;
    speech.start(steps, steps[0]);
  }

  allStories.addEventListener("click", () => {
    if (speech?.active()) speech.pause();
    const id = current.chapter.id;
    if (expanded.has(id)) expanded.delete(id);
    else {
      eraLayer = "history";
      expanded.add(id);
    }
    activate(current);
  });
  eraLayerControl.addEventListener("click", event => {
    const layer = event.target.closest("button")?.dataset.eraLayer;
    if (!layer || eraLayer === layer || !expanded.has(current.chapter.id)) return;
    eraLayer = layer;
    resetMarkers();
    eraEntries(current.chapter,true).forEach(story => addStory(story));
    if (current.story) markCurrent(current.story);
  });

  overlay.addEventListener("click", event => {
    const box = overlay.getBoundingClientRect();
    const x = (event.clientX - box.left) * overlay.clientWidth / box.width;
    const y = (event.clientY - box.top) * overlay.clientHeight / box.height;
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

  function toggleSpeech(start = current) {
    if (!start || !speech) return;
    if (speech.active() && current?.case === start.case) {
      speech.pause();
      return;
    }
    hint.hidden = true;
    audioStatus.hidden = true;
    if (start !== current) continuous = false;
    speech.start(continuous ? steps : storySteps(start), start, true);
  }

  listen.addEventListener("click", () => toggleSpeech());
  volume.addEventListener("input", () => {
    media.volume = volume.valueAsNumber / 100;
    media.muted = media.volume === 0;
    get("tour-volume-value").value = volume.value + "%";
  });

  function updateListen() {
    if (!current || !speech) return;
    const playing = speech.active();
    const loading = speech.loading();
    const available = speech.recording(current);
    const original = current.onBranch && !speech.complete(current);
    listen.disabled = !playing && !available;
    listen.textContent = loading ? "加载声音…" : playing ? (continuous ? "暂停连播" : "暂停讲解") : !available ? "本镜配音待补" :
      continuous ? "继续连播" :
      original ? "播放已有旁白" : current.group ? "播放本故事" : "播放讲解";
    listen.setAttribute("aria-pressed", String(playing));
    listen.toggleAttribute("data-loading", loading);
    for (const player of reading.querySelectorAll(".tour-story-listen")) {
      const active = player.closest(".tour-case") === current.case?.article;
      player.disabled = active && !playing && !available;
      player.textContent = active && loading ? "加载声音…" : active && playing ? "暂停旁白" : "播放旁白";
      player.setAttribute("aria-pressed", String(active && playing));
    }
  }

  function enableSpeech(create) {
    Promise.all(["spine-voice","voice","episode-voice"].map(folder =>
      request("overview/"+folder+"/manifest.json?v=warring-states-story","json")))
      .then(([main, branches, complete]) => {
        speech = create({main,branches,complete}, {
          media,
          onFrame: step => reveal(step),
          onCue: cue => {
            subtitle.textContent = cue ? (cue.kind === "quote" ? "「" + cue.text + "」" : cue.text) : "";
            subtitle.hidden = !cue;
            if (regionalView) requestPosition();
          },
          onState: updateListen,
          onError: error => {
            audioStatus.textContent = error?.name === "NotAllowedError"
              ? "浏览器未允许出声，请再点一次播放。"
              : "音轨暂时无法播放，请重试。";
            const backup = current?.case?.steps[0].shot.audioPreview;
            if (backup) {
              const direct = link("单听音轨 ↗", backup);
              direct.target = "_blank";
              direct.rel = "noopener";
              audioStatus.append(direct);
            }
            audioStatus.hidden = false;
          },
        });
        get("tour-play-series").disabled = false;
        if (current?.case?.steps[0].shot.audioPreview) speech.warm(current).catch(() => {});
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
    import("./overview/guide-speech.mjs?v=wu-zixu"), import("./overview/spine-camera.mjs?v=wu-map-flow"),
    import("./overview/literary-references.mjs?v=4"), import("./overview/tour-period.mjs?v=wu-zixu"), import("./overview/map-controls.mjs"),
  ]).then(([definition, stories, catalog, screenplay, data, route, script, travel, visuals, audio, mapCamera, literary, periods, {mapControls}]) => {
      visual = visuals;
      camera = mapCamera;
      viewportControls = mapControls({
        surface:mapLayers, toolbar:mapToolbar, projection:()=>atlasCamera?.getCTM(), bounds:()=>bounds,
        draw(view,preview) {
          if (!atlasCamera) return;
          window.setTerritoryViewport(atlas,view,preview);
          positionScene?.syncViewport(view,preview);
          if (!preview && current) {
            const {shot,scene} = sceneFor(current);
            deconflictLabels(stage.dataset.overview === "true" ? null : shot,scene);
          }
          requestPosition();
        },
        onExplore() {
          mapLayers.getAnimations().forEach(animation=>animation.cancel());
          stopPreview();
        },
      });
      tourPeriod = periods.tourPeriod;
      library = data.buildSeries(definition, stories, screenplay.scenes, catalog);
      spine = route.buildSpine(library);
      storyBranch = route.storyBranch;
      returnRoutes = script.returnRoutes;
      overviewReferences = literary.overviewReferences;
      storyReferences = literary.storyReferences;
      yashanPassage = travel.yashanPassage;
      const archive = Object.entries(catalog).map(([record, entry]) => ({record, ...entry}));
      const chapters = buildTour(definition, stories, archive);
      chapters.forEach(chapter => chapterIndex.set(chapter.id, chapter));
      createReading(chapters, script.openings);
      addEventListener("scroll", queueSelection, {passive:true});
      addEventListener("resize", queueSelection);
      hint.hidden = true;
      get("tour-contents").disabled = false;
      enableSpeech(audio.guideSpeech);
      new ResizeObserver(() => {
        if (regionalView) syncViewport();
        requestPosition();
      }).observe(overlay);
      document.fonts?.addEventListener("loadingdone", requestPosition);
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
