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

  function nextRecordedStory(library, id, voiced) {
    const next = library.nextStory.get(id);
    if (!next || !voiced(id)) return;
    if (voiced(next.story_id)) return next.story_id;

    const story = library.byStory.get(id);
    const ending = story.frames.at(-1).shot;
    if (ending.listenNext && voiced(ending.listenNext)) {
      const nextRecorded = library.ordered.slice(library.ordered.indexOf(next)).find(entry =>
        entry.chapter_id === story.chapter.id && voiced(entry.story_id));
      if (nextRecorded?.story_id === ending.listenNext) return ending.listenNext;
    }
    if (next.chapter_id !== story.chapter.id) {
      // A partially recorded edition may name another voiced story in the next era.
      return ending.relatedStories?.find(({id}) =>
        library.byStory.get(id)?.chapter.id === next.chapter_id && voiced(id))?.id;
    }
  }

  if (typeof module === "object" && module.exports) {
    module.exports = { buildTour, nextRecordedStory };
    return;
  }

  const query = new URLSearchParams(location.search);
  if (query.get("mode") === "stories") {
    location.replace("tour-paper.html" + location.search + location.hash);
    return;
  }

  const previewMode = query.get("mode") === "overview";
  const playAll = !previewMode && query.get("play") === "all";
  const playAllLabel = "从头连播252篇";
  let quickMode = previewMode && query.get("pace") === "quick";
  const quickPlayback = [];
  const quickChapterSteps = new Map();
  let quickSteps = [];
  document.body.toggleAttribute("data-overview-guide",previewMode);
  const ns = "http://www.w3.org/2000/svg";
  const get = id => document.getElementById(id);
  const basemap = get("tour-basemap");
  const stage = basemap.closest(".tour-stage");
  const mapLayers = get("tour-map-layers");
  const mapToolbar = get("tour-map-controls");
  const locator = get("tour-locator");
  const mapOptions = stage.querySelector(".tour-map-options");
  const materialTrigger = get("tour-material-trigger");
  const citySetting = get("tour-modern-cities");
  const materialSetting = get("tour-image-setting");
  const speed = get("tour-playback-speed");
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
  let scenes, mapCues;
  const mapReady = new Promise(resolve => document.addEventListener("DOMContentLoaded", () => {
    scenes = window.HUAXIA_TOUR_SCENES;
    mapCues = new Map(window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues.map(cue => [cue.id, cue])));
    resolve();
  }, {once:true}));
  const projectionChanges = new MutationObserver(requestPosition);
  const steps = [];
  const queuedStories = new WeakMap();
  const markers = new Map();
  const catalogClusters = new Map();
  let catalogLayout, catalogLayers;
  let overviewOpen = false;
  let atlas, atlasCamera, bounds, mapView, current, controller, currentMarker, previousMark, frame, positionScene;
  let storyIndex, spine, library, branch, mainReading, branchReading, storyBranch, returnRoutes;
  let ready, storyEngine, storyAudio, storyOpening = 0;
  let directors, updateEpisode;
  const episodeRequests = new Map();
  const preparedEpisodes = new Set();
  let overviewReferences, storyReferences;
  let speech, visual, camera, tourPeriod, selectionFrame, alignedScroll;
  let scrollingStep, scrollSettle;
  let previousInlinePlayers = [];
  let activeEra;
  let regionalView, viewportControls, mapReference, materialFor, activeMaterial;
  const desktopLayout = matchMedia("(min-width: 850px)");
  const listen = get("tour-listen");
  const playbackMenu = get("tour-playback-menu");
  const playbackSummary = playbackMenu.querySelector("summary");
  const startAll = get("tour-start-all");
  startAll.hidden = previewMode;
  get("tour-start-all-link").hidden = !previewMode;
  const previousFrame = get("tour-prev-frame");
  const nextFrame = get("tour-next-frame");
  const depth = get("tour-depth");
  const mapLoading = get("tour-map-loading");
  previousFrame.hidden = nextFrame.hidden = depth.hidden = !previewMode;
  eraRail.hidden = previewMode;
  const media = get("tour-audio");
  const eraLayerControl = get("tour-era-layer");
  let eraLayer = "history";
  const audioStatus = get("tour-audio-status");
  const volume = get("tour-volume");
  const subtitle = get("tour-subtitle");
  const chapterSteps = new Map(), chapterIndex = new Map(), themeSteps = new Map();
  const eraControls = new Map();
  function storySteps(step) {
    const own = step.case?.steps || [step];
    const next = !previewMode && chapterSteps.get(own.at(-1).shot.continueTo);
    return next ? own.concat(steps.slice(steps.indexOf(next))) : own;
  }

  function nextVoicedStory(step) {
    if (!step.onBranch || !speech) return;
    if (!previewMode && step.case.steps.at(-1).shot.continueTo) return;
    return nextRecordedStory(library,step.story.story_id,id => speech.hasEpisode(id));
  }

  function queueNextStory(step) {
    if (branch?.steps.at(-1) !== step) return;
    const id = nextVoicedStory(step);
    if (!id) return;
    const parent = branch;
    const append = () => {
      if (branch !== parent || !speech.episodeReady(library.byStory.get(id)?.frames)) return;
      const following = {...parent,...prepareStory(id)};
      queuedStories.set(following.steps[0],following);
      return following.steps;
    };
    return preparedEpisodes.has(id) ? append() : loadEpisode(id).then(append);
  }
  const phaseOf = ({kind,shot}) =>
    kind === "guide" || shot.phase === "opening" || shot.phase === "context" ? "背景" :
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

  async function request(name, format, priority = "auto") {
    const response = await fetch(name,{priority});
    if (!response.ok) throw new Error("无法读取 " + name);
    return response[format]();
  }

  const readLink = story => story.readHref || "index.html#emotion-story-" + encodeURIComponent(story.story_id);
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
  function preference(key,value) {
    try {
      if (value === undefined) return localStorage.getItem("huaxia-tour-" + key);
      localStorage.setItem("huaxia-tour-" + key,value);
    } catch {}
  }
  function materialPhoto(card) {
    const image = node("img");
    image.src = card.file;
    image.alt = card.title;
    image.decoding = "async";
    return image;
  }
  function openMaterial(card) {
    if (speech?.active()) speech.pause();
    const figure = node("figure","tour-material-figure");
    const image = materialPhoto(card);
    if (card.readFromRight || card.zoomable) {
      const pane = node("div","tour-manuscript");
      pane.tabIndex = 0;
      pane.setAttribute("role","region");
      pane.setAttribute("aria-label",card.title+(card.readFromRight ? "，从右向左阅读" : "，从上向下阅读"));
      pane.append(image);
      const zoom = button("按原尺寸阅读",() => {
        const expanded = pane.classList.toggle("expanded");
        zoom.setAttribute("aria-pressed",String(expanded));
        zoom.textContent = expanded ? "适应窗口" : "按原尺寸阅读";
        if (expanded && card.readFromRight) pane.scrollLeft = pane.scrollWidth;
      });
      zoom.setAttribute("aria-pressed","false");
      figure.append(pane,zoom);
    } else {
      figure.append(image);
    }
    const caption = node("figcaption");
    caption.append(node("strong","",card.kind),node("p","",card.summary),node("small","",card.credit));
    const sources = node("p","tour-material-sources");
    const sourceLabel = card.license ? "图像出处与授权" : "图像出处";
    for (const [title,url] of [[sourceLabel,card.source],["许可条款",card.license],["文物或地点依据",card.evidence]]) {
      if (!url) continue;
      const source = link(title + " ↗",url);
      source.target = "_blank";
      source.rel = "noopener noreferrer";
      sources.append(source);
    }
    caption.append(sources);
    figure.append(caption);
    dialog(card.title,figure);
  }
  function addMaterial(sheet,card) {
    const preview = button("",() => openMaterial(card));
    preview.className = "tour-reading-material";
    const image = materialPhoto(card);
    image.loading = "lazy";
    const label = node("span");
    label.append(node("small","",card.kind),node("strong","",card.title));
    preview.append(image,label);
    sheet.append(preview);
  }
  function displayMaterial(card) {
    activeMaterial = card;
    const show = Boolean(card && materialSetting.checked);
    materialTrigger.hidden = !show;
    if (show) {
      materialTrigger.querySelector("img").src = card.file;
      materialTrigger.title = card.title;
      materialTrigger.querySelector("span").textContent = card.buttonText || "资料图";
      materialTrigger.setAttribute("aria-label","查看资料图：" + card.title);
    }
  }
  materialTrigger.addEventListener("click", () => { if (activeMaterial) openMaterial(activeMaterial); });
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
    if (chapter.id === "pre-qin") sheet.append(node("p", "tour-reading-note",
      "切换地图上的三个时期，沿黄河、渭河找古都。河道用现代底图作方位参考。打开「时代总图」可按类型查看故事。"));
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
      const person = storyId ? button(name, () => selectStory(storyId)) : node("strong", "tour-person-name", name);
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
    const base = story ? chapter.id + "-" + (unit.storyModule ? unit.key : story.story_id) : unit.key;
    sheet.id = (onBranch ? "story-" : "") + base + (order ? "-" + (order + 1) : "");
    sheet.dataset.role = kind;
    sheet.dataset.chapter = chapter.id;
    if (group) sheet.dataset.theme = group.id;
    if (story) sheet.dataset.story = story.story_id;
    const original = (shot.originalOrder ?? order) + 1;
    const orientation = camera.orientShot({shot, scene:shot.scene, story, group, kind, order:original});
    const material = materialFor(shot);
    const step = { chapter, kind, story, sheet, shot, material, scene: shot.scene, group, dots: unit.dots, onBranch,
      orientation, caseTitle: unit.caseTitle, voiceKey: unit.key, voiceShot: order };
    const controls = node("div", "tour-scene-controls");
    if (kind === "summary") {
      createSummary(step,controls,order,unit.size);
    } else if (kind === "background") {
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
          const reference = overviewReferences.get(group.id);
          const next = spine.units[unit.index + 1];
          if (!next?.storyModule || next.key !== reference?.story) {
            appendLiteraryReference(sheet, reference);
          }
          controls.append(link("阅读全文 →", readLink(library.byStory.get(group.story).story)));
        }
      }
    } else if (kind === "scene") {
      const final = order === unit.frames.length - 1;
      if (onBranch && shot.phase) sheet.dataset.phase = shot.phase;
      if (!onBranch || shot.originalOrder !== undefined) sheet.dataset.shot = String(onBranch ? original : order + 1);
      if (shot.heading) sheet.append(node("h3", "tour-frame-title", shot.heading));
      sheet.append(contextLabels(orientation));
      if (onBranch && (shot.evidenceLabel || story.evidence !== "history")) {
        const label = shot.evidenceLabel || (story.evidence === "legend" ? "传说及其流传" : "文学作品及其流传");
        sheet.append(node("p","tour-caption",label));
      }
      sheet.append(node("p", "tour-line", shot.outcome || shot.displayNarration || shot.narration));
      if (onBranch && shot.memory) {
        if (!shot.heading) sheet.append(node("h3","tour-memory-title","后来"));
        sheet.append(node("p","tour-memory",shot.memory));
      }
      if (onBranch && final && (shot.continueAt || story.story_id === "emotion-fl-yuan-guangting")) {
        const after = shot.continueAt ? group.handoff.frames.findIndex(frame=>frame.shot.handoffId===shot.continueAt) : 0;
        const label = shot.continueAt ? "继续看沙州起事 →" : "沿河西看后续 →";
        controls.append(button(label, () => jump(steps.find(item => item.voiceKey===group.handoff.key && item.voiceShot===after))));
      }
      if (!previewMode && onBranch && final && shot.continueTo) {
        controls.append(button("接着看尾声 ↓", () => jump(chapterSteps.get(shot.continueTo))));
      }
      if (final && (onBranch || unit.storyModule)) {
        appendLiteraryReference(sheet, storyReferences.get(story.story_id));
        if (shot.nextTheme) controls.append(button(shot.nextTheme.label + " →", () => jump(themeSteps.get(shot.nextTheme.id))));
        controls.append(link(unit.readLabel || story.readLabel || "阅读全文 →", readLink(story)));
        if (onBranch && previewMode && !branch && current?.kind === "summary" && current.voiceKey !== "summary-stories") {
          controls.append(button("返回概览并继续播放 →", () => {
            const previous = leaveStory();
            if (previous && speech?.recording(previous)) toggleSpeech(previous);
          }));
          sheet.querySelector(".tour-line").before(controls);
        }
      }
    } else if (kind === "tradition") {
      const topics = node("div","tour-tradition-topics");
      for (const topic of shot.traditionTopics) {
        const detail = node("details");
        const story = library.byStory.get(topic.id).story;
        const summary = node("summary", "", topic.title);
        summary.append(node("small","",topic.kind));
        detail.append(summary,node("p","",topic.text),
          button("打开地图讲解 →", () => selectStory(topic.id)),
          link("阅读全文 →",readLink(story)));
        topics.append(detail);
      }
      sheet.append(node("p","tour-step-meta","先秦 · 神话、传说与戏曲"),
        node("h2","",shot.heading),node("p","tour-line",shot.narration),topics);
    } else if (kind === "closing") {
      sheet.dataset.ready = "false";
      sheet.append(node("p", "tour-step-meta", chapter.title + " · 时代收尾"),
        node("h2", "", opening.title), node("p", "tour-line", opening.end));
    } else if (kind === "epilogue" && shot.scene) {
      sheet.append(node("p","tour-step-meta","尾声 · 循迹至今 · "+(order+1)+" / "+unit.frames.length),
        node("h2","",shot.heading),contextLabels(orientation),node("p","tour-line",shot.displayNarration || shot.narration));
      if (shot.visitSites) {
        addVisitList(step);
        controls.append(button("按主题回看", revisit));
      }
    } else {
      const intro = kind === "prologue";
      sheet.append(node("p", "tour-step-meta", intro ? "序章 · 全史概述" : "尾声 · 当代全图"),
        node("h2", "", intro ? "沿地图看三千年" : "循迹至今"),
        node("p", "tour-line", shot.narration));
      if (intro) {
        sheet.append(node("p", "tour-intro-scope",
          "在底部「播放方式」选择逐篇连播、完整概览或速览，也可以从「故事目录」选篇。"));
        controls.append(button("从先秦读起", () => jump(chapterSteps.get("pre-qin"))));
        sheet.insertBefore(controls, sheet.querySelector(".tour-line"));
      } else controls.append(button("按主题回看", revisit));
    }
    if (shot.people?.length) sheet.querySelector(".tour-line").after(scenePeople(shot.people));
    if (shot.noteText) sheet.append(node("p","tour-reading-note",shot.noteText));
    if (material) addMaterial(sheet,material);
    for (const {id,label} of shot.relatedStories || []) {
      controls.append(button(label+" →", () => selectStory(id)));
    }
    if (shot.audioPreview || shot.inlinePlayback) {
      const player = button(kind === "tradition" ? "听五则短讲" : onBranch ? "播放旁白" : "连续播放",
        () => toggleSpeech(step.case && step.case === current?.case ? current : step));
      player.className = "tour-story-listen";
      player.disabled = !speech;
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

  function createSummary(step,controls,order,count) {
    const {chapter,shot,sheet} = step;
    const intro = chapter.id === "prologue";
    const catalog = shot.catalogMap;
    sheet.append(node("p","tour-step-meta",intro ? "全史概览 · 序章" : catalog ? "故事总览 · "+storyIndex.indexed.length+" 篇" :
      chapter.title+" · "+chapter.years+" · "+(order+1)+" / "+count),
      node("h2","",shot.heading));
    if (step.orientation) sheet.append(contextLabels(step.orientation));
    if (intro) {
      const begin = button("播放全史概览",()=>{
        setOverviewDepth(false,false);
        playContinuously();
      });
      begin.id = "tour-play-series";
      const quick = button("播放历史主线速览",()=>{
        setOverviewDepth(true,false);
        playContinuously();
      });
      quick.id = "tour-play-quick";
      begin.disabled = quick.disabled = true;
      controls.append(begin,quick,link("完整地图导览 →","tour.html"));
      const scope = node("p","tour-summary-scope","序章 → 先秦 → 秦汉 → 魏晋南北朝 → 隋唐五代 → 宋辽金元 → 明 → 清 → 民国 → 当代 → 故事总览");
      scope.id = "tour-summary-scope";
      sheet.append(controls,scope,node("p","tour-line",shot.narration));
      return;
    }
    const narration = node("div","tour-line tour-summary-narration");
    for (const line of shot.spoken) narration.append(node("p","",line.text));
    sheet.append(narration);
    if (catalog) {
      const filters = node("div","tour-scene-controls tour-summary-filter");
      const eras = node("select");
      const count = node("span","tour-summary-count");
      eras.setAttribute("aria-label","按时代显示地图地点");
      count.setAttribute("aria-live","polite");
      for (const [id,title] of [["","所有时代"],...storyIndex.chapters.filter(item=>item.eras).map(item=>[item.id,item.title])]) {
        const option = node("option","",title);
        option.value = id;
        eras.append(option);
      }
      eras.value = "";
      step.catalogEra = eras;
      step.catalogCount = count;
      eras.addEventListener("change",()=>{if (current === step && sheet.dataset.ready === "true") showSummaryStories(step);});
      filters.append(eras,count);
      const directory = node("details","tour-map-groups");
      directory.open = desktopLayout.matches;
      directory.hidden = true;
      const title = node("summary","","地图上的故事分组");
      const list = node("ul","tour-map-group-list");
      directory.append(title,list);
      step.catalogDirectory = {directory,title,list,signature:null};
      sheet.append(filters);
      controls.append(button("筛选全部故事",()=>contents()),link("进入完整地图导览 →","tour.html"));
      sheet.append(controls,directory);
      return;
    }
    for (const [id,title] of shot.related || []) {
      controls.append(button("听故事 · "+title,()=>selectStory(id)));
    }
    if (order === 0) controls.append(link("展开这个时代 →","tour.html?era="+chapter.id));
    if (controls.childElementCount) narration.before(controls);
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
    context.append(node("p", "", chapter.title + " / " + (first.shot.caseContext || group.theme.title)), counter);
    const heading = node("div", "tour-case-heading");
    const title = node("h2", "tour-case-title", first.caseTitle || feature.shortName);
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
      const {group, storyModule} = frame.unit;
      const caseKey = storyModule ? frame.unit.key : group?.id;
      if (!group) storyCase = undefined;
      else if (storyCase?.key !== caseKey) {
        const article = node("article", "tour-case");
        parent.append(article);
        storyCase = {article, key:caseKey, steps:[]};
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

  function createReading(chapters, openings, frames, quickFrames) {
    mainReading = node("div", "tour-document");
    branchReading = node("div", "tour-branch");
    branchReading.hidden = true;
    reading.append(mainReading, branchReading);
    steps.push(...appendReading(frames, mainReading));
    if (!previewMode) steps[0].sheet.append(overviewTimeline(chapters, openings));
    steps.forEach((step, index) => {
      if (!chapterSteps.has(step.chapter.id)) chapterSteps.set(step.chapter.id, step);
      if (step.kind === "guide") themeSteps.set(step.group.id, step);
      const group = step.case;
      if (!group || group.steps.at(-1) !== step) return;
      const next = steps[index + 1];
      if (!next) return;
      const footer = node("footer", "tour-case-footer");
      const label = next.kind === "guide" || next.story ?
        "下一篇 · " + (next.caseTitle || (next.story || library.byStory.get(next.group.story).story).shortName) :
        next.kind === "epilogue" ? "接着看尾声" : next.kind === "tradition" ? "接着看 · 神话与传说" : "时代收尾";
      footer.append(button(label + " ↓", () => move(next)));
      group.article.append(footer);
    });
    const eras = eraRail.querySelector("ol");
    chapters.forEach((chapter, i) => {
      if (!chapterSteps.has(chapter.id)) return;
      const item = node("li");
      const label = previewMode && chapter.id === "epilogue" ? "故事总览" : shortLabels[i];
      const control = button(label, () => jump(visibleChapterStep(chapter.id)));
      control.title = chapter.title;
      control.dataset.chapter = chapter.id;
      item.append(control);
      timeline.append(item);
      if (!chapter.eras || previewMode) return;
      const eraItem = node("li");
      const eraButton = button("", () => jump(chapterSteps.get(chapter.id)));
      eraButton.title = chapter.years;
      const period = node("span", "tour-era-period");
      period.hidden = true;
      eraButton.append(node("span", "", chapter.title), period);
      eraItem.append(eraButton);
      eras.append(eraItem);
      eraControls.set(chapter.id, {label:chapter.title,control:eraButton,period});
    });
    if (previewMode) {
      const fragment = document.createDocumentFragment();
      quickPlayback.push(...appendReading(quickFrames,fragment));
      steps.at(-1).sheet.before(fragment);
      for (const step of quickPlayback) {
        if (!quickChapterSteps.has(step.chapter.id)) quickChapterSteps.set(step.chapter.id,step);
      }
      quickSteps = [steps[0],...quickPlayback,steps.at(-1)];
      setOverviewDepth(quickMode,false);
    }
  }

  function visibleChapterStep(chapterId) {
    return (quickMode && quickChapterSteps.get(chapterId)) || chapterSteps.get(chapterId);
  }

  function setOverviewDepth(quick,align = true) {
    if (!previewMode) return;
    if (speech?.active()) speech.pause();
    quickMode = quick;
    document.body.toggleAttribute("data-quick-guide",quick);
    for (const step of steps.slice(1,-1)) step.sheet.hidden = quick;
    for (const step of quickPlayback) step.sheet.hidden = !quick;
    depth.textContent = quick ? "完整概览" : "速览";
    depth.setAttribute("aria-pressed",String(quick));
    depth.setAttribute("aria-label",quick ? "切换至完整概览" : "切换至历史主线速览");
    const url = new URL(location.href);
    if (quick) url.searchParams.set("pace","quick");
    else url.searchParams.delete("pace");
    if (url.href!==location.href) history.replaceState(history.state,"",url);
    if (align && current && !branch) reveal(current.sheet.hidden ? visibleChapterStep(current.chapter.id) : current,false,true);
    updateFrameButtons();
  }

  const readingSteps = () => branch?.steps || (quickMode ? quickSteps : steps);

  function updateFrameButtons() {
    if (!previewMode) return;
    const list = readingSteps();
    const index = list.indexOf(current);
    previousFrame.disabled = index<=0;
    nextFrame.disabled = index<0 || index>=list.length-1;
  }

  function turnFrame(direction) {
    const list = readingSteps();
    const next = list[list.indexOf(current)+direction];
    if (next && current) move(next);
  }

  previousFrame.addEventListener("click",()=>turnFrame(-1));
  nextFrame.addEventListener("click",()=>turnFrame(1));
  depth.addEventListener("click",()=>setOverviewDepth(!quickMode));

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
    const evidence = get("tour-preview-evidence");
    evidence.hidden = !place.category && !traditional(mark.story);
    evidence.textContent = place.category || (mark.story.evidence === "legend"
      ? "神话或民间传说 · 图上标相关地名或流传地"
      : mark.story.evidence === "literature" ? "文学作品 · 图上标作品相关地" : "");
    get("tour-preview").textContent = place.description || mark.story.intro;
    const source = get("tour-visit-source");
    source.hidden = !place.category;
    if (place.category) {
      source.title = place.source[0];
      source.href = place.source[1];
    }
    get("tour-full-story").href = readLink(mark.story);
    get("tour-open-story").onclick = () => selectStory(mark.story.story_id);
    popover.hidden = false;
    if (mark.edge) {
      const [lon, lat] = place.coords;
      inset.hidden = false;
      inset.setAttribute("aria-label", place.name + "的坐标小窗");
      await window.drawTerritoryEmbed("today", inset, { bounds: [lon - 12, lat - 7, lon + 12, lat + 7], instant: true,
        signal: controller.signal });
    }
  }

  function addVisitList(step) {
    const list = node("ul","tour-visit-list");
    for (const place of step.shot.visitSites) {
      const item = node("li");
      const control = button("", () => {
        if (current !== step || step.sheet.dataset.ready !== "true") {
          step.selectedVisit = place.id;
          jump(step);
          return;
        }
        if (!markers.has(place.id)) {
          speech?.pause();
          step.visitDirectory = false;
          showEpilogueVisits(step);
        }
        preview(markers.get(place.id));
      });
      control.append(node("small","",place.category),node("strong","",place.name));
      item.append(control);
      list.append(item);
    }
    const expanded = button("浏览全部寻迹点", () => {
      if (current !== step || step.sheet.dataset.ready !== "true") {
        step.visitDirectory = true;
        jump(step);
        return;
      }
      speech?.pause();
      step.visitDirectory = !step.visitDirectory;
      showEpilogueVisits(step);
    });
    expanded.className = "tour-visit-toggle";
    expanded.setAttribute("aria-pressed","false");
    step.visitToggle = expanded;
    step.sheet.append(list,expanded);
  }

  function showEpilogueVisits(step) {
    resetMarkers();
    if (step.visitDirectory) {
      step.chapter.entries.forEach(story => addStory(story));
    } else {
      for (const place of step.shot.visitSites) {
        const story = library.byStory.get(place.storyId).story;
        const mark = makeMark(story,place,false);
        mark.element.dataset.visitType = place.category;
        markers.set(place.id,mark);
      }
      overlay.dataset.count = markers.size;
    }
    step.visitToggle.setAttribute("aria-pressed",String(Boolean(step.visitDirectory)));
    step.visitToggle.textContent = step.visitDirectory ? "回到尾声精选" : "浏览全部寻迹点";
    requestPosition();
  }

  function makeMark(story, place, edge) {
    const kind = edge ? "edge" : traditional(story) ? story.evidence : "point";
    const type = story.evidence === "legend" ? "传说 · " : story.evidence === "literature" ? "文学 · " : "";
    const g = svgNode("g", {
      class: "tour-marker", "data-story": story.story_id, "data-kind": kind,
      tabindex: "0", role: "button", "aria-label": type + place.name + " · " + (place.description || story.intro),
    }, overlay);
    svgNode("rect", { x: -16, y: -16, width: 32, height: 32, class: "tour-marker-hit" }, g);
    svgNode("circle", { r: 9, class: "tour-pulse" }, g);
    svgNode("circle", { r: 7, class: "tour-dot-ring", visibility: story.stop && !edge ? "visible" : "hidden" }, g);
    if (edge) {
      svgNode("path", { d: "M-5,-6L6,0L-5,6L-2,0Z", class: "tour-dot", "pointer-events": "none" }, g);
    } else {
      svgNode("circle", { r: place.category ? 5.5 : story.stop ? 4.6 : 3.5, class: "tour-dot" }, g);
    }
    return { story, place, edge, element: g };
  }

  function showSummaryStories(step) {
    resetMarkers();
    const era = step.catalogEra.value;
    for (const story of storyIndex.indexed) {
      if (!era || story.chapter_id === era) addStory(story);
    }
    step.catalogCount.textContent = "已选 "+markers.size+" 篇";
  }

  function catalogRepresentatives(stories) {
    const priority = story => Number(!traditional(story))*4 + Number(story.stop)*2 +
      Number(storyIndex.forStory.get(story.story_id)?.story === story.story_id);
    const ordered = [...stories].sort((a,b)=>priority(b)-priority(a));
    const chosen = [];
    const eras = new Set();
    for (const story of ordered) {
      if (eras.has(story.chapter_id)) continue;
      chosen.push(story);
      eras.add(story.chapter_id);
      if (chosen.length === 3) return chosen;
    }
    return chosen.concat(ordered.filter(story=>!chosen.includes(story)).slice(0,3-chosen.length));
  }

  function catalogLabel(story) {
    const name = story.people[0]?.name;
    const text = name && !/姓名未载|不详|无名/u.test(name) ? name : story.shortName;
    return text.split(/[（(]/u,1)[0].trim() || story.shortName;
  }

  function describeCatalogGroup({pins},compact) {
    const stories = pins.map(pin=>pin.story);
    const representatives = catalogRepresentatives(stories);
    const names = [...new Set(representatives.map(catalogLabel))];
    const count = stories.length;
    const prefix = count>1 ? 32 : 23;
    const limit = compact ? (count===1 ? 5 : 4) : 6;
    const letters = [...(count===1 ? stories[0].shortName : names[0]+"等")];
    const name = letters.length>limit ? letters.slice(0,limit-1).join("")+"…" : letters.join("");
    return {stories,representatives,names,name,prefix,width:prefix+name.length*11+6};
  }

  function catalogPin(group,key,compact) {
    const {pins,edge,label:{stories,representatives,names,name,prefix}} = group;
    const count = pins.length;
    const kind = count>1 ? "cluster" : pins[0].element.dataset.kind;
    const summary = count>1
      ? count+" 篇附近故事 · "+representatives.map(story=>story.shortName).join("、")
      : pins[0].element.getAttribute("aria-label");
    const {anchors,labels} = catalogLayers;
    const marker = svgNode("g",{
      class:"tour-catalog-pin",tabindex:"0",role:"button","aria-label":summary,
      "data-story-count":count,"data-kind":kind,
    },labels);
    svgNode("title",{},marker).textContent = summary;
    const paper = svgNode("rect",{class:"tour-catalog-pin-paper",rx:5},marker);
    const hit = svgNode("rect",{class:"tour-catalog-pin-hit",y:-1,height:32},marker);
    let arrow;
    if (count>1) {
      svgNode("rect",{class:"tour-catalog-pin-badge",x:4,y:6,width:24,height:18,rx:9},marker);
      svgNode("text",{class:"tour-catalog-pin-number",x:16,y:15,
        "text-anchor":"middle","dominant-baseline":"central"},marker).textContent = count;
    } else if (edge) {
      arrow = svgNode("path",{class:"tour-catalog-pin-bullet",d:"M-5-5L5 0L-5 5L-2 0Z"},marker);
    } else svgNode("circle",{class:"tour-catalog-pin-bullet",cx:14,cy:15,r:3.8},marker);
    svgNode("text",{class:"tour-catalog-pin-name",x:prefix,y:19},marker).textContent = name;
    const anchor = svgNode("g",{class:"tour-catalog-pin-origin","data-kind":kind},anchors);
    const leader = svgNode("line",{class:"tour-catalog-pin-leader"},anchor);
    const dot = svgNode("circle",{class:"tour-catalog-pin-bullet",r:count>1 ? 4 : 3},anchor);
    const show = () => {
      if (count>1) contents(undefined,undefined,stories);
      else preview({...pins[0],element:marker}).catch(console.error);
    };
    marker.addEventListener("click",event=>{event.stopPropagation();show();});
    marker.addEventListener("keydown",event=>{
      if (!["Enter"," "].includes(event.key)) return;
      event.preventDefault();
      show();
      if (count===1) get("tour-close").focus({preventScroll:true});
    });
    const linked = value => {
      marker.classList.toggle("is-linked",value);
      anchor.classList.toggle("is-linked",value);
    };
    const directoryItem = node("li");
    const entry = button("",show);
    entry.setAttribute("aria-label",summary);
    const shownNames = names.slice(0,2);
    const representative = count===1 ? stories[0].shortName : shownNames.join("、") + (count>shownNames.length ? "等" : "");
    entry.append(node("span","tour-map-group-count",String(count)),node("span","",representative));
    entry.addEventListener("pointerenter",()=>linked(true));
    entry.addEventListener("pointerleave",()=>linked(false));
    entry.addEventListener("focus",()=>linked(true));
    entry.addEventListener("blur",()=>linked(false));
    marker.addEventListener("pointerenter",()=>linked(true));
    marker.addEventListener("pointerleave",()=>linked(false));
    marker.addEventListener("focus",()=>linked(true));
    marker.addEventListener("blur",()=>linked(false));
    directoryItem.append(entry);
    return {marker,paper,hit,anchor,dot,leader,arrow,directoryItem,key,count,compact};
  }

  function positionCatalogClusters(width,height) {
    if (!catalogLayers) {
      catalogLayers = {
        anchors:svgNode("g",{"aria-hidden":"true"},overlay),
        labels:svgNode("g",{},overlay),
      };
    }
    const pins = [...markers.values()].filter(({edge,position:{x,y}})=>edge || (x>=0 && x<=width && y>=0 && y<=height));
    const {groups,compact} = catalogLayout(pins,width,height,describeCatalogGroup);
    const used = new Set();
    const placed = [];
    for (const group of groups) {
      const {x,y,box} = group;
      const key = group.pins.map(pin=>pin.story.story_id).join("/");
      used.add(key);
      let pin = catalogClusters.get(key);
      if (pin && pin.compact!==compact) {
        pin.marker.remove();
        pin.anchor.remove();
        pin = null;
      }
      if (!pin) {
        pin = catalogPin(group,key,compact);
        catalogClusters.set(key,pin);
      }
      pin.marker.setAttribute("transform","translate("+box.x+" "+box.y+")");
      pin.paper.setAttribute("width",box.w);
      pin.paper.setAttribute("height",box.h);
      pin.hit.setAttribute("width",box.w);
      pin.arrow?.setAttribute("transform","translate(14 15) rotate("+group.pins[0].position.angle+")");
      pin.dot.setAttribute("cx",x);
      pin.dot.setAttribute("cy",y);
      pin.leader.setAttribute("x1",x);
      pin.leader.setAttribute("y1",y);
      pin.leader.setAttribute("x2",Math.max(box.x,Math.min(box.x+box.w,x)));
      pin.leader.setAttribute("y2",Math.max(box.y,Math.min(box.y+box.h,y)));
      placed.push(pin);
    }
    for (const [key,pin] of catalogClusters) {
      if (used.has(key)) continue;
      pin.marker.remove();
      pin.anchor.remove();
      catalogClusters.delete(key);
    }
    const {catalogDirectory} = current;
    const ordered = placed.sort((a,b)=>b.count-a.count);
    const signature = (compact ? "mobile|" : "wide|")+ordered.map(group=>group.key).join("|");
    if (catalogDirectory.signature!==signature) {
      catalogDirectory.signature = signature;
      catalogDirectory.directory.hidden = !ordered.length;
      catalogDirectory.title.textContent = "本图 "+ordered.length+" 处故事标记";
      catalogDirectory.list.replaceChildren(...ordered.map(group=>group.directoryItem));
    }
    const tally = "本图 "+pins.length+" 篇 · 已选 "+markers.size+" 篇";
    if (current.catalogCount.textContent!==tally) current.catalogCount.textContent = tally;
    overlay.dataset.clusters = placed.filter(pin=>pin.count>1).length;
    return new Set(pins);
  }

  function addStory(story, flash = false) {
    if (markers.has(story.story_id)) return;
    if (current.chapter.id === "epilogue" && !current.shot.catalogMap) {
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
    const kmPer45px = 45 * 111.195 / Math.abs(matrix.d);
    stage.dataset.cityScale = String(kmPer45px < 20);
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
    const grouped = current?.shot.catalogMap ? positionCatalogClusters(width,height) : null;
    for (const mark of markers.values()) {
      const { x, y, angle } = mark.position;
      const browsing = !current.chapter.eras || stage.dataset.overviewLayer || current.kind !== "scene" ||
        mark.story.story_id === current.story?.story_id;
      const visible = !grouped?.has(mark) && (browsing || !mark.edge) &&
        (mark.edge || (x >= 0 && x <= width && y >= 0 && y <= height));
      if (visible !== mark.visible || browsing !== mark.browsing) {
        mark.visible = visible;
        mark.browsing = browsing;
        mark.element.style.display = visible ? "" : "none";
        mark.element.setAttribute("tabindex", browsing && visible ? "0" : "-1");
        mark.element.setAttribute("aria-hidden", browsing && visible ? "false" : "true");
      }
      if (mark.x !== x || mark.y !== y) {
        mark.x = x;
        mark.y = y;
        mark.element.setAttribute("transform", "translate(" + x + " " + y + ")");
      }
      if (mark.edge && mark.angle !== angle) {
        mark.angle = angle;
        mark.element.querySelector("path").setAttribute("transform", "rotate(" + angle + ")");
      }
    }
    const routePath = overlay.querySelector(".tour-route");
    if (routePath && stage.dataset.overviewLayer) {
      routePath.setAttribute("d", [...markers.values()].filter(({story}) => story.route)
        .map(({story}) => [story.route.start, story.route.end].map(site => project(site.coords))
          .map(([x,y],i) => (i ? "L" : "M") + x + "," + y).join(" ")).join(" "));
    }
    const points = previewMode ? [...markers.values()].filter(mark=>mark.visible && !mark.edge)
      .map(({position:{x,y}})=>[x-8,y-8,x+8,y+8]) : undefined;
    positionScene?.(project,width,height,points,{full:stage.dataset.overview === "true",kmPer45px});
    mapReference?.update(atlas,matrix,width,height,project,bounds);
  }

  function requestPosition() {
    if (!frame) frame = requestAnimationFrame(position);
  }

  function resetMarkers() {
    markers.clear();
    catalogClusters.clear();
    catalogLayers = null;
    delete overlay.dataset.clusters;
    currentMarker = null;
    overlay.replaceChildren();
    overlay.dataset.count = "0";
    svgNode("path", { class: "tour-route", "aria-hidden": "true" }, overlay);
    stopPreview();
  }

  const traditional = story => ["legend","literature"].includes(story.evidence);

  function eraEntries(chapter, show) {
    eraLayerControl.hidden = !show;
    stage.dataset.overviewLayer = show ? eraLayer : "";
    get("tour-era-traditions").hidden = !show || chapter.id !== "pre-qin" || eraLayer !== "tradition";
    if (!show) return [];
    const history = chapter.entries.filter(story => !traditional(story));
    const tradition = chapter.entries.filter(traditional);
    for (const tab of eraLayerControl.querySelectorAll("button[data-era-layer]")) {
      const isHistory = tab.dataset.eraLayer === "history";
      const count = isHistory ? history.length : tradition.length;
      tab.textContent = (isHistory ? "史事 " : "传说与文学 ") + count;
      tab.hidden = !count;
      tab.setAttribute("aria-pressed", String(eraLayer === tab.dataset.eraLayer));
    }
    get("tour-era-key").textContent = eraLayer === "tradition"
      ? "虚线圈：神话或民间传说。空心圈：文学。点位标相关地，年代常取文献记录。"
      : "朱砂点标史事相关地，点击看简介。";
    return eraLayer === "tradition" ? tradition : history;
  }

  function markCurrent(story) {
    currentMarker?.classList.remove("is-current");
    currentMarker = story ? markers.get(story.story_id)?.element : null;
    currentMarker?.classList.add("is-current");
  }

  async function placeMap(id, signal, options = {}) {
    const key = JSON.stringify([id, options.edition, options.segment, options.bounds, options.focus, options.zoom]);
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
    mapLoading.hidden = true;
    mapLoading.parentElement.setAttribute("aria-busy","false");
    const period = mapCues.get(id)?.label;
    const heading = get("tour-map-cue");
    const area = stage.dataset.overviewLayer ? "全段地点" : current?.orientation?.area;
    heading.textContent = area || (id === "today" ? "当代全图" : period || "");
    heading.title = [current?.orientation?.when, period].filter(Boolean).join(" · ");
    requestPosition();
    return changed;
  }

  function regionalCamera(config, signal) {
    const start = overlay.clientWidth < 500 && config.compactStart ? config.compactStart : config.start;
    if (regionalView?.id !== config.id || regionalView.bounds !== config.bounds) {
      regionalView = {id:config.id, bounds:config.bounds, view:start};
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
      flight = {from:state.view, to, painted:now, elapsed:0};
    }
    steer(start, performance.now());
    return {
      steer,
      advance(now) {
        if (!flight || signal.aborted || regionalView !== state || now - flight.painted < 28) return;
        flight.elapsed += (now-flight.painted) * (speech?.active() ? media.playbackRate : 1);
        const fraction = reducedMotion.matches ? 1 : Math.min(1, flight.elapsed / 1450);
        const mix = fraction ** 2 * (3 - 2 * fraction);
        const [fromLon, fromLat, fromZoom] = flight.from;
        const [toLon, toLat, toZoom] = flight.to;
        const ratio = toZoom / fromZoom;
        // For a close view, reach the city before magnifying its streets.
        // On the way out, pull back before moving away from the city.
        const centerMix = ratio > 8 ? Math.min(1, mix * 2) :
          ratio < 1 / 8 ? Math.max(0, mix * 2 - 1) : mix;
        apply([
          fromLon + (toLon - fromLon) * centerMix,
          fromLat + (toLat - fromLat) * centerMix,
          fromZoom * ratio ** mix,
        ]);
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

  function deconflictLabels(shot, scene) {
    const names = new Set((shot?.actions || []).filter(action => action.type === "light")
      .flatMap(action => action.places.map(id => scene?.places[id]?.name?.split(/[（(·]/u,1)[0].trim()).filter(Boolean)));
    for (const name of atlas.querySelectorAll(".territory-place-name")) {
      const text = name.textContent.trim();
      name.classList.toggle("tour-repeated-place", [...names].some(place => text.startsWith(place)));
    }
    for (const name of atlas.querySelectorAll(".territory-detail-labels text")) {
      name.classList.toggle("tour-repeated-place", Boolean(shot && scene && name.textContent === "现代河道"));
    }
    const namesUnderPolities = ".territory-place-name, .territory-detail-labels text";
    const contextNames = stage.dataset.overview === "true" && shot?.contextMap?.labelsOnly
      ? new Set(shot.contextMap.references.map(reference => (reference.idleLabel || reference.name).split(" · ", 1)[0]))
      : new Set();
    const polityLabels = [...atlas.querySelectorAll(".territory-polity-name")].filter(label => {
      label.classList.remove("tour-polity-label-compact");
      return !label.classList.toggle("tour-repeated-place", contextNames.has(label.textContent.trim()));
    });
    const overlaps = (a,b) => a.left-2 < b.right && a.right+2 > b.left &&
      a.top-2 < b.bottom && a.bottom+2 > b.top;
    let polityBoxes = [];
    if (stage.dataset.physicalMap !== "true" && stage.dataset.cityScale !== "true") {
      const boxes = polityLabels.map(label => label.getBoundingClientRect());
      const compact = boxes.map((box,i)=>boxes.some((other,j)=>i!==j && overlaps(box,other)));
      polityLabels.forEach((label,i)=>label.classList.toggle("tour-polity-label-compact",compact[i]));
      polityBoxes = polityLabels.map(label => label.getBoundingClientRect());
    }
    const placeLabels = [...atlas.querySelectorAll(namesUnderPolities)];
    const hidden = polityBoxes.length ? placeLabels.map(label => {
      const rect = label.getBoundingClientRect();
      return polityBoxes.some(box=>overlaps(rect,box));
    }) : [];
    placeLabels.forEach((label,i)=>label.classList.toggle("territory-label-behind-polity",Boolean(hidden[i])));
  }

  async function play(step, signal, manual) {
    const adjusted = viewportControls.clear();
    const { chapter, kind, story, sheet, scene, shot: initialShot } = step;
    const order = initialShot.originalOrder === undefined ? Number(sheet.dataset.shot) : initialShot.originalOrder + 1;
    const shot = visual.directVisual({ ...step, order });
    const view = camera.stageView({shot, scene, story, kind}, overlay.clientWidth, overlay.clientHeight);
    const overview = Boolean(chapter.eras && overviewOpen);
    const elapsedOnEntry = speech?.elapsed(step);
    const narrated = elapsedOnEntry != null;
    const browseEra = overview && !narrated;
    const showScene = !browseEra;
    const assets = showScene ? window.prepareTourSceneAssets(shot) : null;
    const recording = narrated ? speech.recording(step) : null;
    const cues = recording?.cues || [];
    const hasCut = Boolean(showScene && shot.next_map && (kind !== "guide" || narrated || shot.nextSegment !== undefined));
    const change = cues.find(item => shot.cutCue ? item.text.includes(shot.cutCue) :
      /边兵调往|吐蕃|收缩|降元/u.test(item.text)) || cues[Math.floor(cues.length / 2)];
    const fallbackCut = shot.cutAfter ?? 1100;
    const cutAt = change ? (shot.cueWithinLine && shot.cutCue
      ? visual.cueStart({cue:shot.cutCue,cueOffset:shot.cutOffset,fallback:fallbackCut},cues,true)
      : Math.min(change.end, change.start + (shot.cutOffset || 0))) : fallbackCut;
    let changed = hasCut && narrated && elapsedOnEntry >= cutAt;
    let region = overview ? null : shot.regionalCamera;
    if (region && shot.inheritCamera && current?.shot.continueTo === chapter.id && atlasCamera) {
      const start = camera.regionalEntry(region.bounds,atlasCamera.getCTM(),overlay.clientWidth,overlay.clientHeight);
      if (start) region = {...region,start};
    }
    const wasRegional = Boolean(regionalView);
    if (!region) regionalView = null;
    current?.sheet.removeAttribute("data-active");
    if (current?.chapter !== chapter) {
      eraLayer = "history";
      if (previewMode && manual && current && atlas) {
        mapLoading.textContent = "正在切换地图…";
        mapLoading.hidden = false;
        mapLoading.parentElement.setAttribute("aria-busy","true");
      }
    }
    if (current !== step) {
      audioStatus.hidden = true;
      mapOptions.open = false;
    }
    current = step;
    syncCityLabels(step);
    mapReference.invalidateLabels();
    updateFrameButtons();
    updateListen();
    if (speech && !speech.active() && step.case?.steps[0].shot.audioPreview) speech.warm(step).catch(() => {});
    sheet.dataset.ready = "false";
    sheet.dataset.active = "true";
    stage.dataset.mode = kind;
    stage.dataset.layer = step.onBranch ? "branch" : "main";
    stage.dataset.physicalMap = String(Boolean(shot.physical_map && (!overview || (!shot.mapStages && shot.contextMap?.replaceTerritories))));
    stage.dataset.overview = String(overview);
    stage.dataset.mapLayout = shot.mapLayout || "";
    stage.toggleAttribute("data-historical-coast",Boolean(shot.historicalCoast && !overview));
    stage.toggleAttribute("data-summary-catalog",Boolean(shot.catalogMap));
    locator.setAttribute("aria-pressed",String(overview));
    locator.disabled = !chapter.eras;
    locator.title = chapter.eras ? (overview ? "回到本幕" : "点击放大时代总图") : "朱砂框是主地图的取景";
    get("tour-traditions-shortcut").hidden = previewMode || chapter.id !== "pre-qin" || kind === "tradition" || overview;
    allStories.hidden = !chapter.eras;
    allStories.textContent = overview ? "回到本幕" : "时代总图";
    allStories.setAttribute("aria-pressed", String(overview));
    const overviewStories = eraEntries(chapter,browseEra);
    mapToolbar.querySelector('[data-map-control="reset"]').setAttribute(
      "aria-label", overview ? "回到时代总图取景" : "回到本幕取景");
    positionScene = null;
    const material = showScene ? step.material : null;
    const speaking = narrated && speech.active();
    displayMaterial(speaking ? null : material);
    scenes.clear(Boolean(region && (kind !== "summary" || shot.mapGuide)));
    resetMarkers();
    delete stage.dataset.focus;
    updateTimeline(step);
    updateEraRail(step);
    const map = shot?.map || story?.map_id || (kind === "closing" ? chapter.maps.at(-1) : chapter.lead_in_map || chapter.maps[0]);
    const lens = overview ? (browseEra && chapter.id === "pre-qin" ? {bounds:[101.5,23.4,127,42.4]} : {}) :
      region ? {bounds:region.bounds} : view;
    const previousCamera = !region && manual && !reducedMotion.matches ? atlasCamera?.getCTM() : null;
    const [changedMap] = await Promise.all([
      placeMap(changed ? shot.next_map : map, signal, {...lens,
        edition:changed ? shot.nextEdition : shot.edition, segment:changed ? shot.nextSegment : shot.segment, instant:manual,
        fade: !shot.actions?.some(action => action.type === "recede" && action.from) }),
      assets,
    ]);
    if (signal.aborted) return;
    const tracking = region && regionalCamera(region, signal);
    syncViewport({redraw:true,alreadyDrawn:changedMap || (!adjusted && (!wasRegional || Boolean(region)))});
    mapToolbar.hidden = !atlasCamera;
    deconflictLabels(showScene ? shot : null, scene);
    if (shot.catalogMap) {
      showSummaryStories(step);
    } else if (chapter.eras) {
      const entries = browseEra ? overviewStories : shot.showStoryMarkers === false ? [] :
        (step.group?.stories || chapter.entries).filter(entry => !traditional(entry) || entry.story_id === story?.story_id);
      entries.forEach(entry => addStory(entry));
      if (story) stage.dataset.focus = story.story_id;
      if (story) markCurrent(story);
    } else if (!scene) {
      if (kind === "prologue" && !reducedMotion.matches) streamPrologue(chapter.entries,signal);
      else chapter.entries.forEach(entry=>addStory(entry));
    }
    const mapContextShot = overview && shot.fullMapContext ? {...shot,...shot.fullMapContext} : shot;
    if (scene && showScene) {
      positionScene = scenes.render(scene, {...mapContextShot, lens}, story, atlas, signal,
        action => visual.cueStart(action, cues, shot.cueWithinLine), () => speech?.elapsed(step),
        target => tracking?.steer(target, performance.now()), {
          narrated: Boolean(recording),
          visitPins: shot.visitSites && (() => {
            if (markers.has(shot.visitSites[0].id) || step.visitDirectory && markers.size) return;
            showEpilogueVisits(step);
          }),
          selectStage: selection => {
            if (kind === "tradition") {
              if (speech?.active()) {
                speech.start(steps, step, false, selection.cue);
                return;
              }
              step.selectedCue = selection.cue;
            } else speech?.pause();
            requestPosition();
          },
        });
    } else if (scene && !shot.mapStages && shot.contextMap?.replaceTerritories) {
      positionScene = scenes.render(scene,{
        contextMap:mapContextShot.contextMap,initialTerritories:mapContextShot.initialTerritories,
        caption:shot.caption ?? shot.contextMap.caption,actions:[],roomForEraRail:true,
      },story,atlas,signal);
    }
    requestPosition();
    if (signal.aborted) return;
    if (previousCamera) easeMap(previousCamera, signal);
    sheet.dataset.ready = "true";
    if (shot.visitSites && (step.selectedVisit || step.visitDirectory)) {
      const selected = step.selectedVisit;
      delete step.selectedVisit;
      if (selected) step.visitDirectory = false;
      showEpilogueVisits(step);
      if (selected) preview(markers.get(selected));
    }
    if (!showScene || (!positionScene && !hasCut)) return;
    const start = performance.now();
    const materialAt = material && speaking ? visual.cueStart(material.timing,cues) : null;
    let materialPending = materialAt !== null;
    function showAfterCut() {
      if (mapContextShot.nextTerritories) {
        positionScene?.setTerritories(mapContextShot.nextTerritories);
        requestPosition();
      }
      const control = shot.controlChange;
      if (control) {
        positionScene?.showControlChange(control);
        requestPosition();
      }
      if (shot.afterCaption && (!control || !reducedMotion.matches)) {
        get("tour-map-note").textContent = shot.afterCaption;
        get("tour-map-note").hidden = false;
      }
    }
    async function changeMap() {
      const changedMap = await placeMap(shot.next_map, signal, {...lens, edition:shot.nextEdition, segment:shot.nextSegment, instant:reducedMotion.matches});
      if (signal.aborted) return;
      syncViewport({redraw:true,alreadyDrawn:changedMap});
      deconflictLabels(shot, scene);
      showAfterCut();
    }
    if (narrated && positionScene?.advance(elapsedOnEntry)) {
      mapReference.invalidateLabels();
      requestPosition();
    }
    if (changed) showAfterCut();
    function advance(now) {
      if (signal.aborted) return;
      const played = speech?.elapsed(step);
      const elapsed = played ?? (reducedMotion.matches ? Infinity : now - start);
      tracking?.advance(now);
      if (positionScene?.advance(elapsed)) {
        mapReference.invalidateLabels();
        requestPosition();
      }
      if (materialPending && elapsed >= materialAt) {
        materialPending = false;
        displayMaterial(material);
        requestPosition();
      }
      if (!changed && hasCut && elapsed >= cutAt) {
        changed = true;
        changeMap().catch(error => { if (!signal.aborted) console.error(error); });
      }
      if (positionScene?.pending() || tracking?.moving() || materialPending || (hasCut && !changed)) requestAnimationFrame(advance);
    }
    requestAnimationFrame(advance);
  }

  function updateTimeline({chapter, shot}) {
    if (stage.dataset.chapter === chapter.id) return;
    stage.dataset.chapter = chapter.id;
    get("tour-map-period").textContent = shot.catalogMap ? "故事总览" :
      chapter.eras ? chapter.title : chapter.id === "prologue" ? "序章" : "尾声";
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

  function cancelScrollSelection() {
    clearTimeout(scrollSettle);
    scrollingStep = null;
  }

  function streamPrologue(entries,signal) {
    const started = performance.now();
    let index = 0;
    function addVisible(now) {
      if (signal.aborted) return;
      const visible = Math.min(entries.length,index+7,1 + Math.floor((now-started)*entries.length/4000));
      while (index < visible) addStory(entries[index++],true);
      if (index < entries.length) requestAnimationFrame(addVisible);
    }
    requestAnimationFrame(addVisible);
  }

  function activate(step, manual = false) {
    cancelScrollSelection();
    controller?.abort();
    const next = new AbortController();
    controller = next;
    play(step, next.signal, manual).catch(error => {
      if (next.signal.aborted) return;
      hint.hidden = false;
      hint.textContent = "导览暂时无法显示。" + error.message;
      mapLoading.textContent = "地图暂时无法加载";
      mapLoading.parentElement.setAttribute("aria-busy","false");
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

  function selectStep(fromScroll = false) {
    selectionFrame = 0;
    if (modal.open || (alignedScroll!==undefined && Math.abs(scrollY-alignedScroll)<2)) return;
    alignedScroll = undefined;
    const visible = readingSteps();
    const threshold = readingTop() + 32;
    // Each story stays in normal document flow, so its frames can be found in scroll order.
    let low = 0, high = visible.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (stepTop(visible[mid]) <= threshold) low = mid + 1;
      else high = mid;
    }
    const step = visible[Math.max(0, low - 1)];
    if (!step || current === step) {
      cancelScrollSelection();
      return;
    }
    const show = () => {
      if (modal.open) {
        cancelScrollSelection();
        return;
      }
      if (speech?.active()) speech.pause();
      syncStoryNavigation(step);
      activate(step, true);
    };
    if (!fromScroll || !current || speech?.active()) {
      show();
    } else if (scrollingStep !== step) {
      cancelScrollSelection();
      scrollingStep = step;
      // Skip intermediate maps when momentum carries the reader past a frame.
      scrollSettle = setTimeout(show,105);
    }
  }

  function queueSelection() {
    if (!selectionFrame) selectionFrame = requestAnimationFrame(()=>selectStep(true));
  }

  function reveal(step, focus = false, manual = false) {
    const target = Math.max(0, window.scrollY + stepTop(step) - readingTop() + (previewMode && desktopLayout.matches && !step.onBranch ? 3 : 0));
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
    reveal(step, true, true);
  }

  function dialog(title, ...children) {
    if (speech?.active()) speech.pause();
    get("tour-dialog-title").textContent = title;
    get("tour-dialog-body").replaceChildren(...children);
    if (!modal.open) modal.showModal();
  }

  function contents(chapter, group, nearby, resumeStory = Boolean(current?.onBranch && speech?.active())) {
    const search = node("input", "tour-search");
    search.type = "search";
    search.placeholder = "搜索故事、人物、地点或名著";
    search.setAttribute("aria-label", search.placeholder);
    const filters = node("div", "tour-catalog-filters");
    const era = node("select");
    era.setAttribute("aria-label", "按时代查找");
    for (const {id,title} of [{id:"",title:"所有时代"}, ...storyIndex.chapters.filter(item => item.eras)]) {
      const option = node("option","",title);
      option.value = id;
      era.append(option);
    }
    era.value = chapter?.eras ? chapter.id : current?.chapter.eras ? current.chapter.id : "";
    if (!group) filters.append(era);
    const theme = node("select");
    theme.setAttribute("aria-label","按主题查找");
    function updateThemes() {
      const selected = theme.value;
      theme.replaceChildren();
      for (const [id,title] of [["","所有主题"], ...storyIndex.groups
        .filter(item=>!era.value || item.chapter.id===era.value).map(item=>[item.id,item.title])]) {
        const option = node("option","",title);
        option.value = id;
        theme.append(option);
      }
      theme.value = [...theme.options].some(option=>option.value===selected) ? selected : "";
    }
    if (previewMode && !group) {
      updateThemes();
      filters.append(theme);
    }
    filters.append(search);
    const list = node("ul", "tour-story-list");
    const resultCount = nearby && node("p","tour-nearby-count");
    const update = () => {
      const term = search.value.replace(/[《》]/gu, "").trim();
      const excluded = current?.story?.story_id || group?.story;
      const stories = (nearby || storyIndex.ordered).filter(story =>
        (group ? storyIndex.forStory.get(story.story_id)?.id === group.id && story.story_id !== excluded :
          !era.value || story.chapter_id === era.value) &&
        (!theme.value || storyIndex.forStory.get(story.story_id)?.id === theme.value) &&
        (!term || [story.shortName, story.title, story.intro, story.event_place.name, storyReferences.get(story.story_id)?.work ?? "",
          ...story.people.map(person => person.name)]
          .some(text => text.includes(term))));
      const featured = nearby ? catalogRepresentatives(stories) : [];
      const ordered = featured.concat(stories.filter(story=>!featured.includes(story)));
      list.replaceChildren(...ordered.map(story => {
        const item = node("li");
        const topic = storyIndex.forStory.get(story.story_id);
        const work = storyReferences.get(story.story_id)?.work;
        const workMatch = term && work?.includes(term);
        const entry = button("", () => {
          const step = themeSteps.get(topic.id);
          if (previewMode && !resumeStory && step && topic.story === story.story_id && !group && !workMatch) {
            jump(step);
            return;
          }
          selectStory(story.story_id, undefined, resumeStory);
        });
        const highlighted = featured.includes(story);
        entry.append(node(highlighted ? "strong" : "span","",story.shortName));
        if (highlighted) {
          entry.classList.add("tour-nearby-feature");
          const people = story.people.slice(0,2).map(person=>person.name+"（"+person.role+"）").join("、");
          const evidence = story.evidence === "legend" ? "传说" : story.evidence === "literature" ? "文学" : "";
          if (people || evidence) entry.append(node("span","tour-nearby-people",[evidence,people].filter(Boolean).join(" · ")));
        }
        if (nearby) {
          entry.classList.add("tour-nearby-entry");
          entry.append(node("span","tour-nearby-summary",story.intro));
        } else entry.append(node("small","",story.intro.split("：")[0]));
        if (workMatch) entry.append(node("small", "", "《" + work + "》"));
        item.append(entry);
        return item;
      }));
      if (term && !group && !nearby) {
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
      if (resultCount) resultCount.textContent = "显示 "+stories.length+" / "+nearby.length+" 篇";
    };
    era.addEventListener("change",()=>{updateThemes();update();});
    theme.addEventListener("change",update);
    search.addEventListener("input", update);
    update();
    if (!mainReading) ready.then(() => { if (list.isConnected) update(); });
    const catalogControl = node("div", "tour-catalog-actions");
    if (nearby || group) catalogControl.append(button("查看全部故事", () => contents(chapter, undefined, undefined, resumeStory)));
    else {
      const play = previewMode ? button(quickMode ? "播放历史主线速览" : "播放全史概览", playContinuously) :
        button(playAllLabel, playFromFirstStory);
      play.disabled = !speech;
      if (play.disabled) ready.then(() => { play.disabled = !speech; });
      catalogControl.append(play, link("逐篇有声版 ↗", "tour-paper.html?mode=stories"), link("纸本预览 ↗", "tour-paper.html"));
    }
    dialog(nearby ? "此处附近 · "+nearby.length+" 篇故事" :
      group ? group.theme.title + " · 相关故事" : "故事目录",filters,catalogControl,...(resultCount ? [resultCount] : []),list);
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
    if (!step.onBranch && step.sheet.hidden) step = visibleChapterStep(step.chapter.id);
    if (modal.open) modal.close();
    if (branch) leaveStory(step);
    else move(step);
  }

  function prepareStory(id) {
    const timeline = storyBranch(library, spine, id);
    for (const {shot} of timeline.frames) window.prepareTourSceneAssets(shot)?.catch(()=>{});
    const fragment = document.createDocumentFragment();
    const storySteps = appendReading(timeline.frames, fragment, true);
    return {steps:storySteps, article:fragment.firstElementChild};
  }

  function mountStory(next) {
    branch = next;
    branchReading.replaceChildren(branch.article);
    mainReading.hidden = true;
    branchReading.hidden = false;
  }

  async function selectStory(id, shotNumber, resume = false) {
    const selection = ++storyOpening;
    const dialogWasOpen = modal.open;
    const status = dialogWasOpen ? node("p","tour-catalog-empty") : hint;
    if (dialogWasOpen) {
      status.setAttribute("role","status");
      get("tour-dialog-body").querySelector("[data-story-loading]")?.remove();
      status.dataset.storyLoading = "";
      get("tour-dialog-body").prepend(status);
    }
    status.textContent = "正在准备故事讲解…";
    status.hidden = false;
    try {
      const [, , recordings] = await Promise.all([
        ready,loadStoryEngine(),previewMode ? loadStoryAudio() : null,
      ]);
      await loadEpisode(id);
      if (selection !== storyOpening) return;
      if (dialogWasOpen) {
        status.remove();
        if (!modal.open) return;
      } else hint.hidden = true;
      if (recordings && speech) speech.setStoryAudio(recordings);
      const entry = openStory(id, shotNumber);
      if (resume && entry && speech?.recording(entry)) toggleSpeech(entry);
    } catch (error) {
      if (selection !== storyOpening) return;
      status.textContent = "故事讲解暂时无法加载，请重试。";
      status.hidden = false;
      console.error(error);
    }
  }

  function openStory(id, shotNumber) {
    const group = spine.forStory.get(id);
    if (!group) return;
    if (modal.open) modal.close();
    if (branch && current?.story?.story_id === id) {
      stopPreview();
      return current;
    }
    const back = current || themeSteps.get(group.id) || steps[0];
    if (previewMode && !branch) speech?.remember(back);
    mountStory({...prepareStory(id), back, scrollY:current ? window.scrollY : null, parent:branch});
    const entry = branch.steps.find(step => step.shot.originalOrder === shotNumber - 1) || branch.steps[0];
    move(entry);
    return entry;
  }

  function leaveStory(destination, continuous = false) {
    if (!branch) return;
    const {back, scrollY, parent} = branch;
    branch = destination ? null : parent;
    branchReading.replaceChildren(...(branch ? [branch.article] : []));
    branchReading.hidden = !branch;
    mainReading.hidden = Boolean(branch);
    const returnStep = destination || (back.sheet.hidden ? visibleChapterStep(back.chapter.id) : back);
    if (continuous) reveal(returnStep);
    else move(returnStep);
    if (!destination && returnStep===back && scrollY!==null && !previewMode) window.scrollTo({top:scrollY,behavior:"instant"});
    return returnStep;
  }

  function playTraditions() {
    const step = steps.find(item => item.kind === "tradition");
    if (!step) return;
    if (branch) leaveStory(step);
    delete step.selectedCue;
    if (speech) speech.start(steps, step);
    else move(step);
  }

  get("tour-era-traditions").addEventListener("click", playTraditions);
  get("tour-traditions-shortcut").addEventListener("click", playTraditions);

  function playContinuously() {
    if (!speech) return;
    if (modal.open) modal.close();
    if (branch) leaveStory(steps[0]);
    hint.hidden = true;
    audioStatus.hidden = true;
    const list = quickMode ? quickPlayback : steps;
    speech.start(list,list[0]);
  }

  function playFromFirstStory() {
    if (!speech) return;
    if (branch) leaveStory(steps[0]);
    const first = openStory(library.ordered[0].story_id);
    hint.hidden = true;
    audioStatus.hidden = true;
    speech.start(storySteps(first), first);
  }

  allStories.addEventListener("click", () => {
    if (!current?.chapter.eras) return;
    overviewOpen = !overviewOpen;
    if (overviewOpen) eraLayer = "history";
    activate(current, true);
  });
  locator.addEventListener("click", () => {
    if (current?.chapter.eras) allStories.click();
  });
  eraLayerControl.addEventListener("click", event => {
    const layer = event.target.closest("button")?.dataset.eraLayer;
    if (!layer || eraLayer === layer || !stage.dataset.overviewLayer) return;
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
  modal.addEventListener("cancel",event=>{
    event.preventDefault();
    modal.close();
  });
  playbackMenu.addEventListener("click", event => {
    if (event.target.closest("#tour-start-all")) {
      playbackMenu.open = false;
      playbackSummary.focus({preventScroll:true});
      playFromFirstStory();
    }
    const overview = event.target.closest("[data-overview-pace]");
    if (overview && previewMode && speech && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      playbackMenu.open = false;
      playbackSummary.focus({preventScroll:true});
      setOverviewDepth(overview.dataset.overviewPace === "quick",false);
      playContinuously();
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (modal.open) {
        event.preventDefault();
        modal.close();
      } else if (playbackMenu.open) {
        playbackMenu.open = false;
        playbackSummary.focus({preventScroll:true});
      } else if (!popover.hidden) get("tour-close").click();
      else if (mapOptions.open) {
        mapOptions.open = false;
        mapOptions.querySelector("summary").focus();
      }
      return;
    }
    if (!previewMode || !current || modal.open || event.defaultPrevented || event.altKey || event.ctrlKey ||
        event.metaKey || event.shiftKey ||
        event.target.closest?.("input,select,textarea,[contenteditable],.tour-map-layers,.tour-playback-menu")) return;
    if (event.key === " " && !event.target.closest?.("button,a,summary")) {
      if (!listen.disabled && !event.repeat) toggleSpeech();
      event.preventDefault();
    }
    if (["ArrowLeft","ArrowUp","ArrowRight","ArrowDown"].includes(event.key)) {
      event.preventDefault();
      if (!event.repeat) turnFrame(event.key==="ArrowLeft" || event.key==="ArrowUp" ? -1 : 1);
    }
  });
  const soundOptions = volume.closest("details");
  document.addEventListener("click",event => {
    for (const options of [mapOptions, playbackMenu, soundOptions]) {
      if (options.open && !options.contains(event.target)) options.open = false;
    }
  });
  get("tour-contents").addEventListener("click", () => contents());
  get("tour-dialog-close").addEventListener("click", () => modal.close());

  function toggleSpeech(start = current) {
    if (!start || !speech) return;
    if (speech.active() && (current === start || (start.case && current?.case === start.case))) {
      speech.pause();
      return;
    }
    hint.hidden = true;
    audioStatus.hidden = true;
    const selectedCue = start.selectedCue;
    delete start.selectedCue;
    if (quickMode && start===steps[0]) start = quickPlayback[0];
    const list = start.onBranch ? storySteps(start) : quickMode ? (start===steps.at(-1) ? [start] : quickPlayback) : steps;
    speech.start(list,start,true,selectedCue);
  }

  if (previewMode) listen.title = "播放或暂停旁白（空格）";
  listen.addEventListener("click", () => toggleSpeech());
  const storedRate = preference("speed");
  if ([...speed.options].some(option=>option.value===storedRate)) speed.value=storedRate;
  function applySpeed() {
    media.defaultPlaybackRate = media.playbackRate = Number(speed.value);
  }
  applySpeed();
  speed.addEventListener("change", () => {
    applySpeed();
    preference("speed",speed.value);
  });
  media.addEventListener("loadedmetadata",applySpeed);
  const cityKey = previewMode ? "overview-cities" : "cities";
  let manualCities = preference(cityKey);
  function syncCityLabels(step) {
    const earlyRegions = step?.shot.contextMap?.early;
    const defaultsOn = (!previewMode && !earlyRegions) || ["modern","epilogue"].includes(step?.chapter.id);
    citySetting.checked = manualCities ? manualCities==="on" : defaultsOn;
    mapReference?.showCities(citySetting.checked);
  }
  syncCityLabels();
  citySetting.addEventListener("change", () => {
    manualCities = citySetting.checked ? "on" : "off";
    preference(cityKey,manualCities);
    syncCityLabels(current);
    requestPosition();
  });
  materialSetting.checked=preference("images")!=="off";
  function toggleMaterials() {
    stage.dataset.materials=materialSetting.checked?"on":"off";
    reading.dataset.materials=stage.dataset.materials;
    displayMaterial(activeMaterial);
  }
  toggleMaterials();
  materialSetting.addEventListener("change", () => {
    preference("images",materialSetting.checked?"on":"off");
    toggleMaterials();
  });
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
    const next = available && !playing && nextVoicedStory(current);
    const elapsed = speech.elapsed(current);
    const continuing = !current.onBranch && elapsed > 0 && elapsed < available?.length - 12;
    listen.disabled = !playing && !available;
    listen.textContent = loading ? "加载声音…" : playing ? (current.onBranch ? "暂停讲解" : "暂停连播") :
      !available ? "本镜配音待补" : current.onBranch ? (next ? "连续听故事" : original ? "播放已有旁白" : "播放本故事") :
      continuing ? "继续连播" : !previewMode && current === steps[0] ? "播放概述" : "连续播放";
    listen.setAttribute("aria-pressed", String(playing));
    listen.toggleAttribute("data-loading", loading);
    const activePlayers = new Set((current.case?.article || current.sheet).querySelectorAll(".tour-story-listen"));
    for (const player of new Set([...previousInlinePlayers,...activePlayers])) {
      const active = activePlayers.has(player);
      player.disabled = active && !playing && !available;
      const branchPlayer = Boolean(player.closest(".tour-branch"));
      player.textContent = active && loading ? "加载声音…" :
        active && playing ? (branchPlayer ? "暂停旁白" : "暂停连播") :
        active && !available ? "配音待补" :
        branchPlayer ? (active && next ? "连续听故事" : "播放旁白") : active && continuing ? "继续连播" :
        player.closest('[data-role="tradition"]') ? "听五则短讲" : "连续播放";
      player.setAttribute("aria-pressed", String(active && playing));
    }
    previousInlinePlayers = activePlayers;
  }

  const manifest = (folder, version = "003-rollout-5") =>
    request("overview/"+folder+"/manifest.json?v="+version,"json");

  function loadStoryAudio() {
    if (!storyAudio) storyAudio = Promise.all([
      manifest("spine-voice"),manifest("voice"),manifest("episode-voice"),
    ]).then(([main,branches,complete]) => ({main,branches,complete})).catch(error => {
      storyAudio = undefined;
      throw error;
    });
    return storyAudio;
  }

  function enableSpeech(create, recordings) {
    const {preview} = recordings;
    speech = create(recordings, {
      media,
      onFrame: step => {
        if (branch && !step.onBranch) {
          leaveStory(step,true);
          return;
        }
        const following = queuedStories.get(step);
        if (following) {
          queuedStories.delete(step);
          mountStory(following);
        }
        reveal(step);
        if (step.onBranch) {
          const next = nextVoicedStory(step);
          if (next) loadEpisode(next).catch(()=>{}); // Queueing retries a failed prefetch.
        }
        if (following) alignedScroll = window.scrollY;
      },
      onNext: queueNextStory,
      onComplete: list => {
        if (list===quickPlayback && quickMode && !branch) reveal(quickSteps.at(-1),false,true);
      },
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
    for (const player of reading.querySelectorAll(".tour-story-listen")) player.disabled = false;
    startAll.disabled = false;
    if (preview) {
      get("tour-play-series").disabled = false;
      const quickDuration = quickPlayback.reduce((sum,step)=>sum+speech.recording(step).length,0);
      const seconds = Math.round(quickDuration/1000);
      const quickButton = get("tour-play-quick");
      quickButton.textContent = "主线速览 · "+Math.floor(seconds/60)+"分"+(seconds%60)+"秒";
      quickButton.disabled = false;
      get("tour-summary-scope").append(" · 完整概览约 "+Math.round(preview.duration/60000)+" 分钟");
    }
    get("tour-sound-status").hidden = true;
    if (current?.case?.steps[0].shot.audioPreview) speech.warm(current).catch(() => {});
    updateListen();
    if (playAll && !modal.open && current?.onBranch && current.caseIndex === 0 &&
        current.story.story_id === library.ordered[0]?.story_id && speech.recording(current)) {
      toggleSpeech(current);
    }
  }

  const loadingMap = new AbortController();
  const openingMap = mapReady.then(() => {
    if (!playAll && !["story","era","theme"].some(key => query.has(key)) && !location.hash) {
      return placeMap("today",loadingMap.signal,{instant:true});
    }
  }).catch(()=>{});

  const directory = openingMap.then(() => Promise.all([
    request("data/tour/tour-chapters.json","json","high"),
    request("data/tour/tour-stops.json?v=sihang-1","json","high"),
    request("overview/catalog.json?v=sihang-1","json","high"),
    request("data/tour/tour-scenes.json","json","high"),
    import("./overview/series-catalog.mjs"),import("./overview/literary-references.mjs?v=4"),
  ])).then(([definition, stories, catalog, screenplay, {storyCatalog}, literary]) => {
    storyIndex = storyCatalog(definition.chapters,stories,screenplay.scenes,catalog);
    overviewReferences = literary.overviewReferences;
    storyReferences = literary.storyReferences;
    get("tour-contents").disabled = false;
    return {definition,stories,catalog,screenplay};
  });

  function loadEpisode(id) {
    if (preparedEpisodes.has(id) || !library.byStory.has(id)) return Promise.resolve();
    if (!episodeRequests.has(id)) {
      episodeRequests.set(id,directors([id]).then(loaded => {
        updateEpisode(library,id,loaded.get(id));
        preparedEpisodes.add(id);
      }).finally(() => episodeRequests.delete(id)));
    }
    return episodeRequests.get(id);
  }

  function loadStoryEngine() {
    if (!storyEngine) storyEngine = openingMap.then(() => Promise.all([
      directory,import("./overview/series-core.mjs"),import("./overview/episode-directors.mjs"),
      directory.then(() => import("./overview/spine.mjs?v=tour-startup-1")),
    ])).then(async ([{definition,stories,catalog,screenplay},data,episodes,route]) => {
      directors = episodes.loadDirectors;
      updateEpisode = data.setStoryDirector;
      const loaded = await directors(route.spineEpisodeIds());
      library = data.buildSeries(definition,stories,screenplay.scenes,catalog,undefined,{directors:loaded});
      spine = route.buildSpine(library);
      storyBranch = route.storyBranch;
      for (const id of loaded.keys()) preparedEpisodes.add(id);
    }).catch(error => {
      storyEngine = undefined;
      throw error;
    });
    return storyEngine;
  }

  // Start the small playback indexes alongside the atlas and script data.
  // Overview only needs its two recordings; full episodes load on drill-down.
  const recordings = openingMap.then(() => previewMode ? Promise.all([
    manifest("preview-voice"),manifest("quick-voice","quick-chronology-1"),
  ]).then(([preview,quick]) => ({preview,quick})) : loadStoryAudio()).catch(() => null);
  ready = openingMap.then(() => Promise.all([
    directory,previewMode ? null : loadStoryEngine(),import("./overview/spine-script.mjs"),
    import("./overview/spine-visuals.mjs?v=tour-epilogue"),
    import("./overview/guide-speech.mjs?v=tour-startup-1"),import("./overview/spine-camera.mjs?v=tour-epilogue"),
    import("./overview/tour-period.mjs?v=wu-zixu"),import("./overview/map-controls.mjs"),
    import("./overview/tour-map-reference.mjs?v=tour-performance-1"),
    import("./overview/tour-materials.mjs?v=jiang-letter-1"),
    previewMode ? import("./overview/chronology-preview.mjs?v=quick-chronology-1") : null,
    previewMode ? import("./overview/catalog-layout.mjs") : null,
  ])).then(async ([{definition,stories,catalog},,script,visuals,audio,mapCamera,periods,{mapControls},
    {referenceMap},materials,preview,mapCatalog]) => {
      catalogLayout = mapCatalog?.catalogLayout;
      visual = visuals;
      camera = mapCamera;
      materialFor = materials.materialFor;
      mapReference = referenceMap({layer:get("tour-present-map"),locator,stage,legend:get("tour-map-legend"),avoidAtlasLabels:previewMode,
        modernOutline:window.TERRITORY_MODERN_REFERENCE});
      mapReference.showCities(citySetting.checked);
      viewportControls = mapControls({
        surface:mapLayers, toolbar:mapToolbar, projection:()=>atlasCamera?.getCTM(), bounds:()=>bounds,
        draw(view,preview) {
          if (!atlasCamera) return;
          window.setTerritoryViewport(atlas,view,preview);
          positionScene?.syncViewport(view,preview);
          if (!preview && current) {
            const {shot,scene} = current;
            deconflictLabels(stage.dataset.overviewLayer ? null : shot,scene);
          }
          requestPosition();
        },
        onExplore() {
          mapLayers.getAnimations().forEach(animation=>animation.cancel());
          stopPreview();
        },
      });
      tourPeriod = periods.tourPeriod;
      returnRoutes = script.returnRoutes;
      const archive = Object.entries(catalog).map(([record, entry]) => ({record, ...entry}));
      const chapters = buildTour(definition, stories, archive);
      chapters.forEach(chapter => chapterIndex.set(chapter.id, chapter));
      const overviewFrames = preview?.chronologyPreview(definition.chapters);
      createReading(chapters,script.openings,overviewFrames || spine.frames,
        preview?.chronologyQuickPreview(definition.chapters,overviewFrames));
      addEventListener("scroll", queueSelection, {passive:true});
      addEventListener("resize", queueSelection);
      hint.hidden = true;
      new ResizeObserver(() => {
        if (regionalView) syncViewport();
        requestPosition();
      }).observe(overlay);
      const mapGuide = get("tour-map-guide");
      new ResizeObserver(([entry]) => {
        const inset = parseFloat(getComputedStyle(entry.target).bottom);
        const clearance = Math.ceil(entry.target.getBoundingClientRect().height + inset + 8);
        entry.target.parentElement.style.setProperty("--tour-guide-clearance", clearance + "px");
      }).observe(mapGuide);
      document.fonts?.addEventListener("loadingdone", requestPosition);
      const story = playAll ? library.ordered[0]?.story_id : query.get("story");
      const theme = themeSteps.get(query.get("theme"));
      const era = visibleChapterStep(query.get("era"));
      const hashStep = () => [...steps,...quickPlayback].find(step => step.sheet.id === location.hash.slice(1));
      const hash = hashStep();
      addEventListener("hashchange", () => jump(hashStep()));
      if (!previewMode && story && storyIndex.forStory.has(story)) {
        await loadEpisode(story);
        openStory(story,Number(query.get("shot")) || undefined);
      } else if (theme || era || hash) jump(theme || era || hash);
      else selectStep();
      const voices = await recordings;
      if (voices) enableSpeech(audio.guideSpeech,voices);
      else {
        listen.textContent = "讲解音频未载入";
        get("tour-sound-status").textContent = "旁白暂时未载入";
      }
      if (previewMode && story && storyIndex.forStory.has(story)) selectStory(story,Number(query.get("shot")) || undefined);
    }).catch(error => {
      hint.textContent = "导览暂时无法加载。" + error.message;
      mapLoading.textContent = "地图暂时无法加载";
      mapLoading.parentElement.setAttribute("aria-busy","false");
      console.error(error);
    });
})();
