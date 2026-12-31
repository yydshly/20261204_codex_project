(() => {
  const byId = id => document.getElementById(id);
  const contexts = window.TERRITORY_CONTEXT || {};
  const visuals = window.TERRITORY_VISUALS || {};
  const records = window.TERRITORY_CHAPTERS;
  for (const [record, nextId] of [[window.TERRITORY_PHASE5_SONG, "song-jin"], [window.TERRITORY_PHASE5_NORTHWEST, "taiwan-penghu"]]) {
    if (!record) continue;
    const { chapter, context, visuals: mapNotes, event, areas } = record;
    const id = chapter.id;
    records.splice(records.findIndex(item => item.id === nextId), 0, chapter);
    contexts[id] = context;
    visuals[id] = mapNotes;
    window.TERRITORY_EVENTS[id] = event;
    if (areas) window.TERRITORY_CHANGE_AREAS[id] = areas;
  }
  const fullBounds = [63, 2, 150, 63];
  window.TERRITORY_FULL_BOUNDS = fullBounds;
  if (typeof document === "undefined") return;

  const inView = (item, index) => (item.from ?? 0) <= index && index <= (item.to ?? Infinity);
  const chapters = records.map(chapter => {
    const context = contexts[chapter.id] || {};
    return { ...chapter, context, maps: chapter.maps.map((map, index) => ({
      ...map,
      politicalCentres: context.views?.[index]?.centre ?? context.hud?.centre ?? "",
      neighbors: (map.neighbors || context.neighbors || []).filter(item => inView(item, index)),
      zones: visuals[chapter.id]?.zones?.[index] || [],
      coreIds: visuals[chapter.id]?.corePolities?.[index] || map.coreIds
    })) };
  });
  const acts = window.TERRITORY_ACTS;
  const legacyWaterChapters = ["liangzhu", "dujiangyan", "sui-canal", "yuan-canal", "yellow-river", "water-transfer"];
  const fullMapView = { factor: 1, x: 0, y: 0 };
  const frameDuration = 2300;
  const changeLocations = {
    "pre-qin-foundations": [112.50, 34.68, "周室东迁到洛邑"],
    "qin-unification": [117.15, 36.60, "秦并六国"],
    "han-hexi": [99.00, 39.54, "河西四郡走廊"],
    "three-kingdoms": [113.90, 30.12, "长江中游的分立转折"],
    "yongjia-southern-northern": [118.80, 32.05, "南朝政治中心建康"],
    "tang-west": [89.53, 42.85, "唐取高昌、经营安西"],
    "late-tang-contraction": [96.70, 40.35, "唐后期退出河西多地"],
    "five-dynasties-923": [113.38, 34.78, "大梁、洛阳先后易手"],
    "northern-song-unification": [116.39, 39.91, "燕云仍在辽手"],
    "song-jin": [115.41, 32.50, "宋金淮河界段"],
    "yuan-unification": [111.50, 28.80, "南宋旧境归元"],
    "yuan-ming": [116.39, 39.91, "元廷北撤，明取大都"],
    "ming-qing": [119.76, 40.01, "清军由山海关入关"],
    "qing-northwest": [80.75, 44.00, "伊犁军政驻地"],
    "high-qing-frontiers": [81.30, 43.92, "盛清西北军政枢纽"],
    "amur-frontier": [135.04, 48.49, "黑龙江和乌苏里江界段"],
    "late-qing-northwest": [81.30, 43.92, "伊犁交还与西北划界"],
    "taiwan-penghu": [120.53, 23.48, "台澎管辖更替"],
    "strait-government": [119.47, 24.76, "海峡两岸分治"],
    "hong-kong-macao": [113.84, 22.31, "珠江口两岸交接"],
    "modern-sovereign-china": [107.80, 19.91, "北部湾海上分界"],
  };
  const mobileLayout = matchMedia("(max-width: 820px)");
  const flow = byId("chapter-flow");
  const layout = byId("timeline");
  const cityToggle = byId("city-lens-toggle");
  const guideToggle = byId("voice-guide-toggle");
  const stage = document.querySelector(".map-stage");
  const timeline = byId("global-timeline");
  const tickTrack = byId("time-ticks");
  const viewModes = byId("view-modes");
  const demo = byId("chapter-demo");
  const hud = byId("map-hud");
  const drawer = byId("reading-drawer");
  const drawerScroll = byId("drawer-scroll");
  const canvas = byId("stage-canvas");
  const mapSvg = byId("territory-map");
  const mapZoom = byId("map-zoom");
  const guideRecenter = byId("guide-recenter");
  const guideOffscreenArrow = byId("guide-offscreen-arrow");
  const guideOffscreenStatus = byId("guide-offscreen-status");
  const chapterIndexDialog = byId("chapter-index");
  const playButton = byId("play-toggle");
  const playbackStrip = byId("playback-strip");
  const speed = byId("playback-speed");
  const layerNames = ["rain", "rivers", "passes"];
  const layerChoices = new Map();
  const beats = [];
  const ticks = [];
  const actButtons = [];
  const palette = {
    "Northern Song": "#11786d", "Southern Song": "#be761b", "Liao Dynasty": "#6856a0", "Great Jin": "#9a403e",
    "Western Xia": "#346c9e", "Kingdom of Dali": "#5c7842", "Han Dynasty": "#b65a35", "Xiongnu": "#665598",
    "Cao Wei": "#315f83", "Shu Han": "#9e4e62", "Eastern Wu": "#37734b", "Western Jin": "#216e86",
    "Former Zhao": "#a64f39", "Cheng Han": "#796239", "Northern Wei": "#8d4c82", "Liu Song Dynasty": "#277c70",
    "Sui Dynasty": "#366a89", "Chen Dynasty": "#ac6641", "Tang Dynasty": "#a65235", "Tibetan Empire": "#63568e",
    Nanzhao: "#3c7371", Balhae: "#687746", "Uyghur Khaganate": "#3d6b89", "Yuan Dynasty": "#5c5093",
    "Ming Dynasty": "#ad4b41", "Northern Yuan": "#6e5b93", "Later Jin Dynasty": "#3f687e", "Qing Dynasty": "#2b7861",
    "Dzungar Khanate": "#9e6840", Tibet: "#806a9e", "Russian Empire": "#874c78", "Empire of Japan": "#ae6c30",
    "Republic of China": "#3d759a", "People's Republic of China": "#38725b", "Communist Party of China": "#ac523d",
    CHN: "#38725b", TWN: "#3d759a",
    Qin: "#396d69", "Qin Dynasty": "#396d69", Chu: "#ae6240", Zhao: "#8760a0", Wei: "#7b692a",
    Han: "#a94662", Qi: "#3d7195", Yan: "#546e42"
  };
  const areaStyles = {
    "han-hexi": "gain", "sui-reunion": "gain", "tang-west": "gain", "yuan-unification": "gain",
    "qing-northwest": "gain", "hong-kong-macao": "gain", "late-tang-contraction": "loss", "amur-frontier": "loss"
  };
  const playbackFrames = makePlaybackFrames();
  const chapterIndices = new Map(chapters.map((chapter, index) => [chapter.id, index]));
  const eraStarts = window.TERRITORY_ERAS.map(era => chapterIndices.get(era.chapter));
  const eraRail = byId("map-era-rail");
  const eraToggle = byId("map-era-toggle");
  const eraLayer = byId("layer-era");
  const eraPreference = "territory-era-overview";
  const neighborLayer = byId("layer-neighbors");
  const neighborPreference = "territory-neighbor-context";
  const eraLinks = [];
  const cities = window.GEO_CITY_TIMELINES.map(city => ({ ...city, entries: city.entries.map(entry => {
    const chapterIndex = chapterIndices.get(entry.chapterId);
    const maps = chapters[chapterIndex].maps;
    const mapIndex = maps.findIndex(map => String(map.year) === String(entry.year));
    return { ...entry, chapterIndex, mapIndex, yearLabel: yearLabel(maps[mapIndex]) };
  }) }));
  const cityIndex = new Map(cities.map(city => [city.id, city]));
  const cityPanel = window.TerritoryCityPanel.create(byId("city-lens-panel"), {
    cities, onCity: selectCity, onEntry: index => { pauseCityPlayback(); showCityEntry(index); },
    onPlayback: toggleCityPlayback, onExit: () => exitCityLens()
  });
  const guideSections = window.TERRITORY_GUIDE_SECTIONS.map(section => ({ ...section, cues: section.cues.map(cue => {
    const index = chapterIndices.get(cue.chapter);
    const siteMap = window.TERRITORY_GUIDE_SITE_MAPS[cue.siteMap];
    const transition = window.TERRITORY_GUIDE_TRANSITION_MAPS[cue.transition];
    const baseline = window.TERRITORY_GUIDE_TRANSITION_MAPS[cue.baseline]?.map;
    const year = siteMap || transition ? 0 : chapters[index].maps.findIndex(map => cue.labelPrefix ? map.label.startsWith(cue.labelPrefix) : map.year === cue.year);
    const frames = window.getTerritoryGuideFrames(cue).map((frame, position) => window.withTerritoryGuideReferences(cue, frame, position));
    return { ...cue, index, year, siteMap, transition, baseline, frames };
  }) }));
  const guidesById = new Map(guideSections.flatMap(section => section.cues.map(cue => [cue.id, cue])));
  const voiceGuide = window.TerritoryVoiceGuide.create({
    sections: guideSections, assets: window.TERRITORY_GUIDE_AUDIO, onCue: showGuideCue, onFrame: showGuideFrame,
    onExit: () => exitGuide()
  });
  const guideEvidence = byId("guide-evidence");

  let active = -1;
  let mapView = fullMapView;
  let mapZoomStart;
  let mapZoomTimer;
  let mapDrag;
  let suppressMapClick = false;
  let yearIndex = 0;
  let focused = false;
  let wipe = false;
  let pair = [0, 1];
  let wipeDrag;
  let readingState;
  let restoredAt;
  let restoreFrame;
  let observer;
  let focusLine = 0;
  let pendingScrollSync = 0;
  let resizeFrame = 0;
  let stageRestoreFrame = 0;
  let readingScrollUntil = 0;
  let chapterInView = false;
  let pointer;
  let suppressTickClick = false;
  let playing = false;
  let playbackIndex = -1;
  let playTimer;
  let demoTimer;
  let demonstrating = false;
  let playbackSpeed = "1";
  let cityReturnState;
  let selectedCity = cityIndex.get("xian") || cities[0];
  let cityEntryIndex = -1;
  let cityPulseKey = 0;
  let cityPlaying = false;
  let cityTimer;
  let guideReturnState;
  let resumeAfterEvidence;
  let guideCue;

  function element(tag, content, className) {
    const node = document.createElement(tag);
    node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function link(label, href, external = false) {
    const anchor = element("a", label);
    anchor.href = href;
    if (external) { anchor.target = "_blank"; anchor.rel = "noopener"; }
    return anchor;
  }

  function button(label, action, className) {
    const control = element("button", label, className);
    control.type = "button";
    control.addEventListener("click", action);
    return control;
  }

  function mapRouteYear(map) { return String(map.routeYear ?? map.year); }
  function routeFor(chapter, map) { return "#chapter/" + chapter.id + (map ? "/" + mapRouteYear(map) : ""); }
  function guideRoute(cue, frameIndex) { return "#guide/" + cue.id + "/" + (frameIndex + 1); }
  const film = window.TERRITORY_FILM;
  const filmEntry = byId("film-entry");
  const filmUrl = filmEntry.href;
  const resumeAt = Number(new URLSearchParams(location.search).get("film"));
  if (resumeAt > 0 && resumeAt < film.duration) {
    filmEntry.textContent = "回到视频";
    filmEntry.title = "从 " + film.clock(resumeAt) + " 继续观看";
    filmEntry.href = filmUrl + "?t=" + resumeAt;
  }

  const stageShare = byId("stage-share");
  let shareTimer;

  function updateShareLabel() {
    const label = guideCue ? "分享分镜" : wipe ? "分享右图" : "分享年图";
    stageShare.setAttribute("aria-label", "复制" + label.slice(2) + "链接");
    stageShare.title = "复制" + label.slice(2) + "链接";
    if (!shareTimer) stageShare.textContent = label;
  }

  stageShare.addEventListener("click", async () => {
    const chapter = chapters[active];
    const target = guideCue ? guideRoute(guideCue, guideCue.frameIndex) :
      routeFor(chapter, chapter.maps[wipe ? pair[1] : yearIndex]);
    // 影片返回进度仅服务于当前阅读，不传给收到年图链接的人。
    const shared = new URL(target, location.href);
    shared.searchParams.delete("film");
    const url = shared.href;
    try {
      await navigator.clipboard.writeText(url);
    } catch {
      window.prompt("复制此链接", url);
      return;
    }
    stageShare.textContent = "已复制";
    clearTimeout(shareTimer);
    shareTimer = setTimeout(() => { shareTimer = undefined; updateShareLabel(); }, 1500);
  });
  function yearLabel(map) { return map.label.split("·")[0].trim(); }
  function actLabel(act) { return "第" + "一二三四五六"[act.id - 1] + "幕"; }

  function suspendStory() {
    if (mobileLayout.matches && chapterInView && !chapterAtFocus(active)) alignChapter(active);
    const state = {
      active, yearIndex, focused, wipe, pair, chapterInView, mapView, mapZoomStart, top: scrollY, left: scrollX,
      width: innerWidth, height: innerHeight, wipePosition: byId("wipe-position").value
    };
    stopDemo();
    pausePlayback();
    observer?.disconnect();
    cancelAnimationFrame(pendingScrollSync);
    pendingScrollSync = 0;
    focused = false;
    wipe = false;
    clearMapZoom();
    return state;
  }

  function restoreStory(state) {
    flow.hidden = false;
    clearMapZoom();
    activate(state.active, undefined, { deferDraw: true });
    ({ yearIndex, focused, wipe, pair, chapterInView, mapView, mapZoomStart } = state);
    byId("wipe-position").value = state.wipePosition;
    drawStage();
    if (chapterInView && (innerWidth !== state.width || innerHeight !== state.height)) {
      alignChapter(active);
    } else {
      window.scrollTo({ top: state.top, left: state.left, behavior: "instant" });
    }
    restoredAt = scrollY;
    observeFlow();
  }

  function showGuideCue(cue) {
    guideCue = { ...cue, frameIndex: 0 };
    activate(cue.index, { year: cue.year });
  }

  function guideTransition(step = guideCue?.frames[guideCue.frameIndex]) {
    return guideCue?.siteMap || window.TERRITORY_GUIDE_TRANSITION_MAPS[step?.transition] || guideCue?.transition;
  }

  function showGuideFrame(cue, frameIndex) {
    if (guideCue?.id !== cue.id) return;
    const previous = guideCue.frames[guideCue.frameIndex];
    const next = guideCue.frames[frameIndex];
    guideCue.frameIndex = frameIndex;
    if (previous.transition !== next.transition || previous.inset !== next.inset ||
        Boolean(previous.overview) !== Boolean(next.overview) || Boolean(previous.hideFrontiers) !== Boolean(next.hideFrontiers)) drawStage();
    else window.setTerritoryGuideFrame(mapSvg, frameIndex);
  }

  function setGuideMode(enabled) {
    layout.classList.toggle("is-voice-guide", enabled);
    timeline.classList.toggle("is-voice-guide", enabled);
    guideToggle.setAttribute("aria-expanded", enabled);
    guideToggle.textContent = enabled ? "退出导览" : "语音导览";
    byId("stage-mode").textContent = enabled ? "语音导览中" : "疆域主线";
  }

  function enterGuide(chapterId, trigger = guideToggle, moment) {
    exitCityLens({ focus: false });
    guideReturnState = { ...suspendStory(), trigger, changes: byId("layer-changes").checked };
    byId("layer-changes").checked = true;
    setGuideMode(true);
    flow.hidden = true;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    voiceGuide.open(chapterId, moment);
  }

  function exitGuide({ focus = true, updateRoute = true } = {}) {
    if (!guideReturnState) return;
    const state = guideReturnState;
    guideReturnState = undefined;
    resumeAfterEvidence = undefined;
    if (guideEvidence.open) guideEvidence.close();
    setMapErasExpanded(false);
    guideCue = undefined;
    voiceGuide.close();
    setGuideMode(false);
    byId("layer-changes").checked = state.changes;
    restoreStory(state);
    if (updateRoute && location.hash.startsWith("#guide/")) {
      const chapter = chapters[state.active];
      history.replaceState(null, "", routeFor(chapter, chapter.maps[state.yearIndex]));
    }
    if (focus) state.trigger.focus({ preventScroll: true });
  }

  function renderSources(target, sources) {
    const unique = new Map(sources.map(source => [source.url, source]));
    byId(target).replaceChildren(...[...unique.values()].map(source => {
      const item = element("li", "");
      item.append(link(source.title, source.url, true));
      return item;
    }));
  }

  function openGuideEvidence() {
    if (!guideCue || guideEvidence.open) return;
    const chapter = chapters[active];
    const step = guideCue.frames[guideCue.frameIndex];
    const transition = guideTransition(step);
    const map = transition?.map || chapter.maps[yearIndex];
    byId("guide-evidence-period").textContent = step.label;
    byId("guide-evidence-reading").textContent = [map.label, map.description || guideCue.mapNote || chapter.limits]
      .filter(Boolean).join("。");
    renderSources("guide-evidence-sources", transition?.sources || chapter.sources);
    resumeAfterEvidence = voiceGuide.hold();
    guideEvidence.showModal();
  }

  byId("voice-guide-evidence-toggle").addEventListener("click", openGuideEvidence);
  byId("sources-link").addEventListener("click", event => {
    if (!guideCue) return;
    event.preventDefault();
    openGuideEvidence();
  });
  guideEvidence.addEventListener("close", () => {
    const resume = resumeAfterEvidence;
    resumeAfterEvidence = undefined;
    resume?.();
  });

  function updateCityPanel() {
    cityPanel.show({ cityId: selectedCity.id, entryIndex: cityEntryIndex, playing: cityPlaying });
  }

  function selectCity(id) {
    if (!cityReturnState || !cityIndex.has(id)) return;
    pauseCityPlayback();
    selectedCity = cityIndex.get(id);
    cityEntryIndex = selectedCity.entries.findIndex(entry => entry.chapterIndex === active && entry.mapIndex === yearIndex);
    cityPulseKey++;
    updateCityPanel();
    drawStage();
    writeCityRoute();
  }

  function showCityEntry(index) {
    const entry = selectedCity.entries[index];
    if (!cityReturnState || !entry) return;
    cityEntryIndex = index;
    cityPulseKey++;
    activate(entry.chapterIndex, { year: entry.mapIndex });
    updateCityPanel();
    writeCityRoute();
  }

  function pauseCityPlayback() {
    clearTimeout(cityTimer);
    cityPlaying = false;
  }

  function toggleCityPlayback() {
    if (!cityReturnState) return;
    if (cityPlaying) {
      pauseCityPlayback();
      updateCityPanel();
      return;
    }
    cityPlaying = true;
    function step(index) {
      showCityEntry(index);
      cityTimer = setTimeout(() => {
        if (index + 1 < selectedCity.entries.length) step(index + 1);
        else {
          pauseCityPlayback();
          updateCityPanel();
        }
      }, frameDuration);
    }
    step(cityEntryIndex >= 0 && cityEntryIndex < selectedCity.entries.length - 1 ? cityEntryIndex : 0);
  }

  function writeCityRoute(push = false) {
    const entry = selectedCity.entries[cityEntryIndex];
    const hash = "#city/" + selectedCity.id + (entry ? "/" + entry.year : "");
    if (hash !== location.hash) {
      if (push) history.pushState(null, "", hash);
      else history.replaceState(null, "", hash);
    }
  }

  function enterCityLens({ city = selectedCity, entryIndex = -1, fromRoute = false } = {}) {
    cityReturnState = { ...suspendStory(), hash: fromRoute ? routeFor(chapters[active]) : location.hash };
    layout.classList.add("is-city-lens");
    cityToggle.setAttribute("aria-pressed", "true");
    selectedCity = city;
    cityEntryIndex = entryIndex < 0
      ? city.entries.findIndex(entry => entry.chapterIndex === active && entry.mapIndex === yearIndex)
      : entryIndex;
    cityPulseKey++;
    flow.hidden = true;
    if (entryIndex >= 0) {
      const entry = city.entries[entryIndex];
      activate(entry.chapterIndex, { year: entry.mapIndex });
    } else drawStage();
    updateCityPanel();
    cityPanel.revealEntry();
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    if (!fromRoute) writeCityRoute(true);
    cityPanel.focusCity();
  }

  function exitCityLens({ focus = true, updateRoute = true } = {}) {
    if (!cityReturnState) return;
    const state = cityReturnState;
    cityReturnState = undefined;
    pauseCityPlayback();
    cityPanel.hide();
    layout.classList.remove("is-city-lens");
    cityToggle.setAttribute("aria-pressed", "false");
    if (updateRoute) history.replaceState(null, "", state.hash || location.pathname + location.search);
    restoreStory(state);
    if (focus) cityToggle.focus({ preventScroll: true });
  }

  function makePlaybackFrames() {
    const extra = {
      "erlitou-origins": [
        { year: 0, shift: "从伊洛河谷的二里头遗址认识早期都邑，夏的疆界仍缺少可定位的证据。" }
      ],
      "pre-qin-foundations": [
        { year: 0, shift: "商王都与区域方国沿黄河分布，聚落和都邑构成早期政治网络。" },
        { year: 1, shift: "周王室通过分封联结各地，诸侯都邑从黄河流域延伸至燕地和江汉。" }
      ],
      "sui-reunion": [
        { year: 1, shift: "577年北周灭北齐，北方先行合并，陈仍据江南。" }
      ]
    };
    return chapters.flatMap((chapter, index) => {
      const selected = { index, year: chapter.playbackYear ?? chapter.maps.length - 1, shift: chapter.context.shift || chapter.chinaShift };
      const before = chapter.id === "strait-government" ? [
        { index, year: 1, shift: "1949年较早年例可对照内战中的控制变化，北平、南京先后易手。" }
      ] : (extra[chapter.id] || []).map(frame => ({ index, ...frame }));
      const after = chapter.id === "wartime-occupation" ? [
        { index, year: 2, shift: "1945年日本投降后分区受降，国民政府在台北受降并接收台湾和澎湖。" },
        { index, year: 3, shift: "1946年沈阳、哈尔滨分别接管，旅顺仍有苏军驻留，台澎已经由国民政府实际管辖。" }
      ] : [];
      if (chapter.id === "taiwan-penghu") selected.shift = "《马关条约》割让台澎，海峡两岸进入不同的行政体系。";
      return [...before, selected, ...after];
    });
  }

  function updatePlaybackControls() {
    const resumable = playbackIndex >= 0;
    playButton.textContent = playing ? "Ⅱ 暂停" : resumable ? "▶ 继续速览" : "▶ 静音速览";
    playbackStrip.hidden = !playing;
    stage.classList.toggle("is-playing", playing);
  }

  function pausePlayback({ reset = false } = {}) {
    if (!playing && (!reset || playbackIndex < 0)) return false;
    clearTimeout(playTimer);
    playing = false;
    if (reset) playbackIndex = -1;
    updatePlaybackControls();
    return true;
  }

  function queuePlayback() {
    clearTimeout(playTimer);
    if (!playing) return;
    playTimer = setTimeout(() => {
      if (playbackIndex + 1 < playbackFrames.length) showPlaybackFrame(playbackIndex + 1);
      else {
        pausePlayback({ reset: true });
        drawStage();
        beats[active].scrollIntoView({ block: "start", behavior: "instant" });
      }
    }, Math.min(frameDuration, 59000 / playbackFrames.length) / Number(speed.value));
  }

  function showPlaybackFrame(index) {
    playbackIndex = index;
    const frame = playbackFrames[index];
    const chapter = chapters[frame.index];
    const act = acts[chapter.act - 1];
    updatePlaybackControls();
    byId("playback-era").textContent = actLabel(act) + " · " + act.name + " · " + yearLabel(chapter.maps[frame.year]);
    byId("playback-shift").textContent = frame.shift;
    jump(frame.index, { push: false, playback: frame });
    history.replaceState(null, "", routeFor(chapter));
    queuePlayback();
  }

  function startPlayback({ restart = false, fast = false } = {}) {
    exitCityLens({ focus: false });
    exitGuide({ focus: false });
    stopDemo();
    if (restart || playbackIndex < 0) clearMapZoom();
    if (restart || playbackIndex < 0) speed.value = fast ? "2" : playbackSpeed;
    playing = true;
    const exact = playbackFrames.findIndex(frame => frame.index === active && frame.year === yearIndex);
    const firstInChapter = playbackFrames.findIndex(frame => frame.index === active);
    const index = restart ? 0 : playbackIndex >= 0 ? playbackIndex : Math.max(0, exact >= 0 ? exact : firstInChapter);
    const hash = routeFor(chapters[playbackFrames[index].index]);
    if (index === 0 && hash !== location.hash) history.pushState(null, "", hash);
    showPlaybackFrame(index);
  }

  function takeControl() {
    stopDemo();
    return pausePlayback({ reset: true });
  }

  function stopDemo() {
    if (!demonstrating) return;
    clearTimeout(demoTimer);
    demonstrating = false;
    stage.classList.remove("is-demonstrating");
    demo.setAttribute("aria-pressed", "false");
    demo.textContent = "▶ 看变化";
  }

  function startDemo() {
    pausePlayback({ reset: true });
    demonstrating = true;
    stage.classList.add("is-demonstrating");
    demo.setAttribute("aria-pressed", "true");
    demo.textContent = "Ⅱ 停止";
    wipe = false;
    const chapter = chapters[active];
    const first = chapter.comparisonStart ?? 0;
    const last = chapter.maps.length - 1;
    const frames = chapter.demoSequence ? chapter.maps.map((_, index) => index) : [first, last, first, last];
    function step(index) {
      yearIndex = frames[index];
      drawStage();
      demoTimer = setTimeout(index === frames.length - 1 ? stopDemo : () => step(index + 1), 1120);
    }
    step(0);
  }

  function inspect(feature) {
    const tooltip = byId("map-inspect");
    tooltip.hidden = !feature;
    if (!feature) return;
    const chapter = chapters[active];
    const snapshot = chapter.maps.find(map => map.label === feature.year);
    byId("inspect-title").textContent = feature.title;
    byId("inspect-owner").textContent = [snapshot ? yearLabel(snapshot) : feature.year, feature.owner].filter(Boolean).join(" · ");
    const segments = (feature.note || snapshot?.description || chapter.changeSummary).match(/[^。！？]+[。！？]?/g) || [];
    const owner = feature.owner?.split(/[（(]/)[0];
    const relevant = segments.find(text => text.includes(feature.title))
      || (owner && segments.find(text => text.includes(owner)));
    byId("inspect-note").textContent = relevant || segments[0] || chapter.changeSummary;
    const box = canvas.getBoundingClientRect();
    const x = Number.isFinite(feature.clientX) ? feature.clientX - box.left + 13 : 10;
    const y = Number.isFinite(feature.clientY) ? feature.clientY - box.top + 14 : 38;
    tooltip.style.left = Math.max(8, Math.min(x, box.width - tooltip.offsetWidth - 8)) + "px";
    tooltip.style.top = Math.max(6, Math.min(y, box.height - tooltip.offsetHeight - 12)) + "px";
  }

  function mapDecoration(chapter) {
    const data = window.TERRITORY_EVENTS?.[chapter.id] || {};
    const physical = window.TERRITORY_PHYSICAL || {};
    const enabled = playing || guideCue ? [] : layerNames.filter(name => byId("layer-" + name).checked);
    const changesOn = !wipe && byId("layer-changes").checked;
    const [first, last] = wipe ? [...pair].sort((a, b) => a - b) : [previousYearIndex(chapter), yearIndex];
    const events = data.changes || [];
    const exact = events.find(event => event.from === first && event.to === last);
    const selected = changesOn && last > first
      ? (exact ? [exact] : events.filter(event => event.from >= first && event.to <= last))
      : [];
    const shapes = window.TERRITORY_CHANGE_AREAS?.[chapter.id] || {};
    const rawAreas = !changesOn || first === last ? []
      : (shapes[first + "-" + last] || selected.flatMap(event => shapes[event.from + "-" + event.to] || []));
    const areas = rawAreas.map(area => ({ ...area, kind: area.kind || areaStyles[chapter.id] || "transfer" }));

    const lines = enabled.flatMap(name => physical[name]?.lines || []);
    if (enabled.includes("rivers")) {
      const canal = window.TERRITORY_CANALS?.[chapter.id];
      if (canal) lines.push(...canal);
    }
    const points = enabled.flatMap(name => physical[name]?.points || []);
    if (enabled.includes("passes")) {
      points.push(...(window.TERRITORY_PASSES || [])
        .filter(point => !point.chapters || point.chapters.includes(chapter.id))
        .map(point => ({ ...point, label: point.label || point.name, kind: "passes" })));
    }
    const frontiers = wipe ? [] : (visuals[chapter.id]?.frontiers || []).filter(line => inView(line, yearIndex));
    lines.push(...frontiers.map(line => ({ ...line, kind: ["territorialSea", "maritimeRights"].includes(line.kind) ? line.kind : "frontier" })));
    lines.push(...selected.flatMap(event => (event.lines || []).map(line => ({ ...line, kind: line.kind || "boundary" })))
      .filter(line => !frontiers.some(frontier => frontier.coordinates === line.coordinates)));
    points.push(...selected.flatMap(event => (event.points || []).map(point => ({ ...point, kind: point.kind || "change" }))));
    return {
      lines, points, areas, moves: selected.flatMap(event => event.moves || []),
      note: selected.map(event => event.note).filter(Boolean).join(" "),
      symbolLabels: chapter.id === "yuan-unification" && areas.length && first === 1 ? { gain: "南宋旧境归元" } : undefined
    };
  }

  function previousYearIndex(chapter) {
    if (demonstrating && !chapter.demoSequence) return chapter.comparisonStart ?? 0;
    return Math.max(0, yearIndex - 1);
  }

  function updateWipePosition() {
    const value = Number(byId("wipe-position").value);
    byId("wipe-grip").style.left = value + "%";
    if (wipe) window.setTerritoryWipe?.(mapSvg, value);
  }

  function drawHud(chapter, data = { ...chapter.context.hud, ...chapter.context.views?.[yearIndex] }) {
    byId("hud-centre").textContent = data.centre || chapter.shortTitle;
    byId("hud-trend").textContent = data.trend || chapter.era;
    byId("hud-trend").dataset.tone = data.tone || "foundation";
    byId("hud-extent").textContent = data.extent || chapter.changeSummary;
  }

  function drawStage() {
    const chapter = chapters[active];
    const siteMap = guideCue?.siteMap;
    const step = guideCue?.frames[guideCue.frameIndex];
    const guideMap = guideTransition(step);
    const map = guideMap?.map || chapter.maps[yearIndex];
    const frame = focused ? chapter : {
      ...chapter, bounds: fullBounds, detailCoast: false,
      maps: guideMap ? [map] : chapter.maps.map(item => item.panorama ? { ...item, ...item.panorama } : item)
    };
    const dates = wipe ? pair.map(index => yearLabel(chapter.maps[index])).join(" / ") : yearLabel(map);
    updateShareLabel();
    updateMapZoom();
    drawHud(chapter, guideMap?.hud);
    byId("stage-year").textContent = wipe ? dates : map.label;
    byId("stage-year").title = byId("stage-year").textContent;
    byId("time-year").textContent = dates;
    for (const control of viewModes.children) {
      control.setAttribute("aria-pressed", !wipe && Number(control.value) === yearIndex);
    }
    const extent = byId("extent");
    extent.setAttribute("aria-pressed", focused);
    extent.textContent = focused ? "返回完整全图" : "🔍 聚焦局部";

    byId("wipe-mode").setAttribute("aria-pressed", wipe);
    stage.classList.toggle("is-wiping", wipe);
    byId("wipe-settings").hidden = !wipe;
    byId("wipe-grip").hidden = !wipe;
    byId("wipe-first").value = pair[0];
    byId("wipe-second").value = pair[1];
    const decoration = guideMap ? guideMap.decoration : mapDecoration(chapter);
    const checked = playing || guideCue ? [] : layerNames.filter(name => byId("layer-" + name).checked);
    const changeVisible = byId("layer-changes").checked;
    const modernVisible = !siteMap && byId("layer-modern").checked;
    byId("layer-count").textContent = checked.length + Number(changeVisible) + Number(modernVisible) + Number(neighborLayer.checked);
    const note = byId("stage-note");
    const canalVisible = checked.includes("rivers") && Boolean(window.TERRITORY_CANALS?.[chapter.id]);
    const yuanWithoutHatch = chapter.id === "yuan-unification" && map.year === "1300" && !decoration?.areas?.length;
    const mapNote = yuanWithoutHatch ? "半岛紫色含从属关系，高丽王廷仍在开京。" : visuals[chapter.id]?.notes?.[yearIndex];
    const fullNote = guideMap?.map.description || mapNote || decoration?.note || map.mainMap?.note ||
      (canalVisible ? "虚线连运河遗址与城市，示意漕运走向。" : checked.map(name => window.TERRITORY_PHYSICAL?.[name]?.note).find(Boolean)) || "";
    const sentence = fullNote.match(/^[^。]+。/)?.[0] || fullNote;
    note.textContent = sentence.length > 38 ? sentence.replace(/[，；].*$/, "。") : sentence;
    note.title = fullNote;
    note.hidden = !note.textContent;
    const canalLink = byId("canal-link");
    canalLink.hidden = !canalVisible;
    canalLink.href = ["yuan-unification", "yuan-ming", "ming-qing"].includes(chapter.id)
      ? "water.html#chapter/yuan-canal" : "water.html#chapter/sui-canal";
    inspect(null);
    const compare = wipe ? { first: pair[0], second: pair[1], position: Number(byId("wipe-position").value) } : undefined;
    const previousIndex = previousYearIndex(chapter);
    const previousMap = guideMap?.previousMap ?? (guideMap ? null : guideCue?.baseline ??
      (!wipe && changeVisible && yearIndex > previousIndex ? chapter.maps[previousIndex] : null));
    const location = changeLocations[chapter.id];
    const locators = !guideCue && !cityReturnState && !focused && changeVisible &&
      yearIndex > (chapter.comparisonStart ?? 0) && !wipe && location ?
      [{ coordinates: location.slice(0, 2), label: location[2] }] : [];
    const inset = (!step?.overview && (step?.inset || guideMap?.inset)) ||
      (guideCue && chapter.id === "amur-frontier" ?
        { bounds: [118,40,144,57], anchor: [135.04,48.49], label: "东北两江", showChanges: true, polityIds: ["Qing Dynasty","Russian Empire"] } : undefined) ||
      (guideCue && chapter.id === "taiwan-penghu" && guideCue.id !== "postwar-sea-islands" ?
        { bounds: [116.3,21,123,26.2], anchor: [120.75,23.75], label: "台湾海峡" } : undefined) ||
      (!focused && chapter.id === "hong-kong-macao" ?
        { bounds: chapter.bounds, anchor: changeLocations[chapter.id].slice(0, 2), label: "珠江口", anchorLabel: "珠江口（港澳）" } : undefined);
    const guide = guideCue ? { ...guideCue,
      showFullPrevious: guideMap?.showFullPrevious,
      lines: guideCue.highlightFrontier && !step?.overview ? (visuals[chapter.id]?.frontiers || [])
        .filter(line => inView(line, yearIndex) && (guideCue.id !== "today" || ["territorialSea", "maritimeRights"].includes(line.kind))) : []
    } : undefined;
    window.drawTerritoryMap(frame, guideMap ? 0 : yearIndex, mapSvg, byId("territory-legend"), {
      animate: true, decoration, compare, onInspect: inspect, viewport: mapView, onGuidePosition: updateGuideDirection,
      hud, legendDetails: byId("legend-details"),
      scene: {
        palette, fullMap: !focused, zoomControls: mapZoom, eraRail, eraToggle, showNeighbors: neighborLayer.checked,
        modern: modernVisible ? window.TERRITORY_MODERN_REFERENCE : [],
        coreIds: map.coreIds, previousMap, previousPolities: guideCue ? previousMap?.coreIds : map.previousPolities ?? previousMap?.coreIds,
        pulse: demonstrating && yearIndex > (chapter.comparisonStart ?? 0), layerControl: byId("map-layers"), locators, inset, guide,
        cities: cityReturnState ? { items: cities, selectedId: selectedCity.id, activeKey: cityPulseKey, onSelect: selectCity } : undefined
      }
    });
    updateWipePosition();
  }

  function activate(index, snapshot, { deferDraw = false } = {}) {
    if (!chapters[index]) return;
    if (index === active) {
      if (snapshot) {
        yearIndex = snapshot.year;
        wipe = false;
        focused = false;
        drawStage();
      }
      return;
    }
    const chapter = chapters[index];
    const act = acts[chapter.act - 1];

    if (active >= 0) {
      beats[active].classList.remove("is-active");
      ticks[active].removeAttribute("aria-current");
    }
    active = index;
    yearIndex = snapshot?.year ?? chapter.defaultYear ?? chapter.maps.length - 1;
    if (!guideReturnState && !cityReturnState && !playing) clearMapZoom();
    focused = false;
    wipe = false;
    pair = [chapter.comparisonStart ?? 0, chapter.maps.length - 1];
    byId("wipe-position").value = 50;
    for (const id of ["wipe-first", "wipe-second"]) {
      byId(id).replaceChildren(...chapter.maps.map((map, i) => new Option(yearLabel(map), i)));
    }
    const defaultLayer = window.TERRITORY_EVENTS?.[chapter.id]?.layer;
    const matchingLayers = layerChoices.get(chapter.id) || [defaultLayer];
    for (const name of layerNames) byId("layer-" + name).checked = matchingLayers.includes(name);
    beats[index].classList.add("is-active");
    ticks[index].setAttribute("aria-current", "step");
    fitTickLabels();
    actButtons.forEach((control, i) => control.setAttribute("aria-current", acts[i].id === act.id));
    markMapEra(index);
    byId("header-act").textContent = actLabel(act) + " · " + act.name;
    byId("time-act").textContent = actLabel(act) + " · " + act.name;
    byId("prev").disabled = index === 0;
    byId("next").disabled = index === chapters.length - 1;
    viewModes.replaceChildren(...chapter.maps.map((map, i) => {
      const year = yearLabel(map);
      const compactYear = map.shortYear || (chapter.id === "pre-qin-foundations" ? year.replace(/^约(前\d+)年$/, "$1") : year);
      const control = button(compactYear, () => {
        pausePlayback();
        stopDemo();
        yearIndex = i;
        wipe = false;
        const hash = routeFor(chapter, map);
        if (hash !== location.hash) history.pushState(null, "", hash);
        drawStage();
      });
      if (compactYear !== year) control.setAttribute("aria-label", year);
      control.value = i;
      return control;
    }));
    document.title = chapter.shortTitle + " · 中国疆域变迁 · 华夏纪事";
    if (!deferDraw) drawStage();
  }

  function jump(index, { push = true, focus = false, playback, year } = {}) {
    if (!chapters[index]) return;
    const eraWasExpanded = canvas.classList.contains("is-era-open");
    if (eraWasExpanded) setMapErasExpanded(false);
    exitCityLens({ focus: false });
    exitGuide({ focus: false });
    restoredAt = undefined;
    chapterInView = true;
    const redraw = ((!playback && takeControl()) || eraWasExpanded) && index === active;
    const hash = routeFor(chapters[index], chapters[index].maps[year]);
    if (push && location.hash !== hash) history.pushState(null, "", hash);
    activate(index, playback ?? (year === undefined ? undefined : { year }));
    if (redraw) drawStage();
    alignChapter(index);
    if (focus) beats[index].querySelector("h2").focus({ preventScroll: true });
  }

  function alignChapter(index) {
    const top = document.querySelector(".site-head").offsetHeight + (mobileLayout.matches ? stage.offsetHeight : 12);
    const delta = beats[index].getBoundingClientRect().top - top;
    window.scrollTo({ top: scrollY + delta, left: scrollX, behavior: "instant" });
    restoredAt = scrollY;
    readingScrollUntil = 0;
  }

  function chapterAtFocus(index) {
    const rect = beats[index].getBoundingClientRect();
    return rect.top <= focusLine && rect.bottom > focusLine;
  }

  function switchStage(action) {
    if (!mobileLayout.matches || guideReturnState || cityReturnState) {
      action();
      return;
    }
    const index = active;
    const wasVisible = chapterInView;
    cancelAnimationFrame(stageRestoreFrame);
    cancelAnimationFrame(pendingScrollSync);
    pendingScrollSync = 0;
    stageRestoreFrame = requestAnimationFrame(() => {
      if (index === active && wasVisible && !guideReturnState && !cityReturnState) {
        if (!chapterAtFocus(index)) alignChapter(index);
        else restoredAt = scrollY;
      }
      stageRestoreFrame = 0;
      observeFlow();
    });
    action();
  }

  function syncScroll() {
    if (readingState || drawer.open || playing || resizeFrame || stageRestoreFrame || cityReturnState || guideReturnState) return;
    // Mobile tool focus can scroll the sticky stage without a reading gesture.
    if (performance.now() > readingScrollUntil) return;
    if (restoredAt !== undefined && Math.abs(scrollY - restoredAt) < 2) return;
    restoredAt = undefined;
    const index = beats.findIndex((_, position) => chapterAtFocus(position));
    chapterInView = index >= 0;
    if (index < 0 || index === active) return;
    takeControl();
    activate(index);
    history.replaceState(null, "", routeFor(chapters[index]));
  }

  function scheduleScrollSync() {
    if (pendingScrollSync || stageRestoreFrame || readingState || cityReturnState || guideReturnState) return;
    pendingScrollSync = requestAnimationFrame(() => {
      pendingScrollSync = 0;
      syncScroll();
    });
  }

  function observeFlow() {
    observer?.disconnect();
    if (readingState || cityReturnState || guideReturnState) return;
    const headerHeight = document.querySelector(".site-head").offsetHeight;
    const stageGap = mobileLayout.matches ? stage.offsetHeight : 12;
    const viewHeight = document.documentElement.clientHeight;
    const contentBottom = viewHeight - timeline.offsetHeight;
    focusLine = Math.round((headerHeight + stageGap + contentBottom) / 2);
    focusLine = Math.max(3, Math.min(viewHeight - 3, focusLine));
    // Observe a narrow band through the middle of the exposed reading area.
    observer = new IntersectionObserver(scheduleScrollSync, {
      rootMargin: (-focusLine + 2) + "px 0px " + (focusLine - viewHeight + 2) + "px 0px"
    });
    beats.forEach(beat => observer.observe(beat));
  }

  function resizeFlow() {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      observeFlow();
      if (!readingState && !cityReturnState && !guideReturnState && chapterInView && active >= 0) {
        if (!chapterAtFocus(active)) alignChapter(active);
      }
      resizeFrame = 0;
    });
  }

  function drawComparison(chapter, first, second) {
    for (const [slot, index] of [["one", first], ["two", second]]) {
      const map = chapter.maps[index];
      const showGain = slot === "two" && chapter.id === "yuan-unification" && second === chapter.maps.length - 1;
      const areas = showGain ? window.TERRITORY_CHANGE_AREAS[chapter.id]?.[first + "-" + second] : undefined;
      byId("year-" + slot).textContent = map.label;
      byId("reading-" + slot).textContent = map.description;
      window.drawTerritoryMap(chapter, index, byId("comparison-map-" + slot), byId("comparison-legend-" + slot), {
        decoration: areas ? { areas: areas.map(area => ({ ...area, kind: "gain" })),
          symbolLabels: { gain: first === chapter.comparisonStart ? "南宋旧境归元" : "南宋、大理旧境归元" } } : undefined,
        scene: { palette, showNeighbors: neighborLayer.checked }
      });
    }
  }

  function openReading(index, trigger, compareFirst = false) {
    if (index !== active) jump(index);
    else if (pausePlayback()) drawStage();
    stopDemo();
    const chapter = chapters[index];
    const aside = chapter.aside;
    cancelAnimationFrame(restoreFrame);
    readingState = { trigger, top: scrollY, left: scrollX };
    observer?.disconnect();
    cancelAnimationFrame(pendingScrollSync);
    pendingScrollSync = 0;
    trigger.setAttribute("aria-expanded", "true");
    byId("drawer-title").textContent = chapter.title;
    byId("lead").textContent = chapter.lead;
    byId("cause").textContent = chapter.cause;
    byId("effect").textContent = chapter.effect;
    byId("side-title").textContent = aside.label;
    byId("side-text").textContent = aside.text;
    byId("side-link").replaceChildren(...(aside.href ? [link(aside.linkTitle || "延伸阅读", aside.href)] : []));
    byId("limits").textContent = chapter.limits;
    byId("evidence").open = false;
    const overlays = window.TERRITORY_EVENTS?.[chapter.id]?.changes || [];
    const passSources = (window.TERRITORY_PASSES || [])
      .filter(point => point.chapters?.includes(chapter.id))
      .map(point => point.source).filter(Boolean);
    const allSources = [...chapter.sources, ...overlays.flatMap(event => event.sources || []), ...passSources,
      ...(chapter.context.sources || []), ...(visuals[chapter.id]?.sources || [])];
    renderSources("chapter-sources", allSources);
    byId("overlay-notes").replaceChildren(...overlays.filter(event => event.note).map(event => element("p", event.note)));
    byId("related").replaceChildren(link("读历史专题 · " + chapter.related.title, chapter.related.href));

    const modes = byId("compare-modes");
    modes.replaceChildren();
    const baseline = chapter.comparisonStart ?? 0;
    const last = chapter.maps.length - 1;
    if (last > 1) {
      const comparisons = [[baseline, last]];
      for (let first = 0; first < last; first++) {
        for (let second = first + 1; second <= last; second++) {
          if (first !== baseline || second !== last) comparisons.push([first, second]);
        }
      }
      for (const [first, second] of comparisons) {
        const label = yearLabel(chapter.maps[first]) + "与" + yearLabel(chapter.maps[second]);
        const control = button(label, () => {
          for (const choice of modes.children) choice.setAttribute("aria-pressed", choice === control);
          drawComparison(chapter, first, second);
        });
        control.setAttribute("aria-pressed", first === baseline && second === last);
        modes.append(control);
      }
    }
    drawer.showModal();
    drawComparison(chapter, baseline, last);
    drawerScroll.scrollTop = 0;
    if (compareFirst) {
      const comparison = byId("compare-reading").getBoundingClientRect();
      drawerScroll.scrollTop = comparison.top - drawerScroll.getBoundingClientRect().top - 8;
      byId("compare-title").focus({ preventScroll: true });
    }
  }

  function buildChapter(chapter, index) {
    const beat = element("section", "", "chapter-beat");
    const title = element("h2", chapter.shortTitle);
    title.id = "title-" + chapter.id;
    title.tabIndex = -1;
    beat.setAttribute("aria-labelledby", title.id);
    const card = element("div", "", "chapter-card");
    const context = chapter.context;
    const reasons = element("div", "", "chapter-reason");
    reasons.append(...(context.tags || chapter.causeTags).map(tag => element("span", tag)));
    const deep = button("展开深入细读与史料 ›", () => openReading(index, deep), "chapter-deep");
    const actions = element("div", "", "chapter-actions");
    actions.append(deep);
    if (guideSections.some(section => section.cues.some(cue => cue.chapter === chapter.id))) {
      const label = chapter.id === "song-jin" ? "▶ 听辽金宋如何更替" :
        chapter.id === "three-kingdoms" ? "▶ 听三国如何形成" : "▶ 听本章";
      const listen = button(label, () => enterGuide(chapter.id, listen), "chapter-deep");
      listen.setAttribute("aria-controls", "voice-guide");
      actions.append(listen);
    }
    deep.setAttribute("aria-expanded", "false");
    deep.setAttribute("aria-controls", drawer.id);
    const regional = element("section", "", "chapter-context");
    regional.append(element("h3", "周边格局与动因"), reasons, element("p", context.causes || chapter.causeBrief, "chapter-brief"));
    const result = element("section", "", "chapter-shift");
    result.append(element("h3", "中国因此变成什么"), element("p", context.shift || chapter.chinaShift));
    const people = context.people || window.TERRITORY_CHAPTER_HIGHLIGHTS[chapter.id];
    if (chapter.id === "song-jin") {
      const bridge = element("div", "", "chapter-bridge");
      bridge.append(
        link("1005年 · 澶渊之盟", guideRoute(guidesById.get("chanyuan-covenant"), 0)),
        link("1038年 · 西夏建国", guideRoute(guidesById.get("western-xia-founded"), 0))
      );
      regional.append(bridge);
    } else if (chapter.id === "amur-frontier") {
      const bridge = element("div", "", "chapter-bridge");
      bridge.append(
        link("1858年 · 北部划归，东部共管", guideRoute(guidesById.get("amur"), 0)),
        link("1860年 · 东部划归", guideRoute(guidesById.get("amur"), 1))
      );
      regional.append(bridge);
    }
    const keyPeople = element("p", "", "chapter-people");
    if (people?.length) {
      keyPeople.append(element("strong", "关键人物"));
      keyPeople.append(document.createTextNode(" " + people.map(person => person.name + " · " + person.role).join("　")));
    }
    const heading = element("div", "", "chapter-meta-line");
    const start = film.related[chapter.id];
    const section = film.sections.findLast(([seconds]) => seconds <= start);
    const clip = link("▶ " + section[2] + " " + film.clock(start), filmUrl + "?t=" + start);
    clip.title = "观看相关片段 · " + section[1];
    clip.setAttribute("aria-label", clip.title + " " + film.clock(start));
    heading.append(element("p", chapter.date, "chapter-date"), clip);
    card.append(
      heading, title,
      element("p", context.change || chapter.changeSummary, "chapter-change"), regional, result, ...(people?.length ? [keyPeople] : []), actions
    );
    if (index === chapters.length - 1) {
      actions.append(button("▶ 30 秒回放全史变化", () => {
        playButton.focus({ preventScroll: true });
        startPlayback({ restart: true, fast: true });
      }, "chapter-replay"));
    }
    beat.append(card);
    beats.push(beat);
    flow.append(beat);
  }

  function buildTimeline() {
    timeline.style.setProperty("--chapter-count", chapters.length);
    for (const act of acts) {
      const start = chapters.findIndex(chapter => chapter.act === act.id);
      const ids = chapters.filter(chapter => chapter.act === act.id).map(chapter => chapter.id);
      const group = button("", () => {
        if (guideReturnState) voiceGuide.goToChapters(ids);
        else jump(start, { focus: true });
      });
      group.append(element("span", act.short, "act-short"), element("span", act.compact, "act-compact"));
      group.style.setProperty("--act-ticks", ids.length);
      group.setAttribute("aria-label", actLabel(act) + " " + act.name);
      group.title = act.name;
      byId("act-groups").append(group);
      actButtons.push(group);
    }
    chapters.forEach((chapter, index) => {
      const tick = button("", event => {
        if (!suppressTickClick || event.detail === 0) visitTick(index, { focus: true });
      }, "time-tick");
      tick.append(element("span", window.TERRITORY_TICK_LABELS[chapter.id] || ""));
      tick.classList.toggle("is-close-reading", Boolean(chapter.closeReading));
      const label = chapter.date + " · " + chapter.shortTitle + (chapter.closeReading ? " · 精读节点" : "");
      tick.setAttribute("aria-label", label);
      tick.title = label;
      ticks.push(tick);
      tickTrack.append(tick);
    });
  }

  function visitTick(index, options) {
    if (guideReturnState) voiceGuide.goToChapters([chapters[index].id]);
    else jump(index, options);
  }

  function fitTickLabels() {
    const labels = ticks.map(tick => tick.firstElementChild).filter(label => label.textContent);
    const track = tickTrack.getBoundingClientRect();
    const candidates = labels.map(label => ({
      label, box: label.getBoundingClientRect(),
      priority: /^\d+$/.test(label.textContent) ? 2 : label.parentElement.hasAttribute("aria-current") ? 1 : 0
    })).sort((a, b) => b.priority - a.priority);
    const occupied = [];
    for (const { label, box } of candidates) {
      const fits = box.left >= track.left && box.right <= track.right &&
        !occupied.some(other => box.left < other.right + 4 && box.right > other.left - 4);
      label.classList.toggle("is-crowded", !fits);
      if (fits) occupied.push(box);
    }
  }

  function buildMapEras() {
    const list = byId("map-era-list");
    window.TERRITORY_ERAS.forEach(({ chapter, name, summary }, i) => {
      const selectEra = () => {
        const wasExpanded = canvas.classList.contains("is-era-open");
        if (guideReturnState) {
          setMapErasExpanded(false);
          voiceGuide.goToChapters([chapter]);
          if (wasExpanded && eraToggle.getClientRects().length) eraToggle.focus({ preventScroll: true });
        } else jump(eraStarts[i], { focus: true });
      };
      const item = element("li", "");
      const control = button("", selectEra, "map-era-link");
      control.title = summary;
      control.append(element("span", name, "map-era-name"), element("span", summary, "map-era-summary"));
      item.append(control);
      list.append(item);
      eraLinks.push(control);
    });
    eraToggle.addEventListener("click", () => {
      const expanded = !canvas.classList.contains("is-era-open");
      setMapErasExpanded(expanded);
      drawStage();
      if (expanded) eraRail.querySelector('[aria-current="step"]')?.focus({ preventScroll: true });
    });
    try { eraLayer.checked = localStorage.getItem(eraPreference) !== "off"; } catch {}
    canvas.classList.toggle("is-era-hidden", !eraLayer.checked);
    eraLayer.addEventListener("change", () => {
      try { localStorage.setItem(eraPreference, eraLayer.checked ? "on" : "off"); } catch {}
      canvas.classList.toggle("is-era-hidden", !eraLayer.checked);
      setMapErasExpanded(eraLayer.checked && eraToggle.getClientRects().length > 0);
      drawStage();
    });
  }

  function setMapErasExpanded(expanded) {
    canvas.classList.toggle("is-era-open", expanded);
    eraToggle.setAttribute("aria-expanded", expanded);
  }

  function markMapEra(index) {
    const selected = eraStarts.findLastIndex(start => start <= index);
    eraLinks.forEach((control, i) => {
      if (i === selected) control.setAttribute("aria-current", "step");
      else control.removeAttribute("aria-current");
    });
    if (selected < 0) return;
    byId("map-era-current").textContent = window.TERRITORY_ERAS[selected].name;
    if (eraRail.clientHeight && eraRail.scrollHeight > eraRail.clientHeight) {
      const choice = eraLinks[selected].getBoundingClientRect();
      const rail = eraRail.getBoundingClientRect();
      if (choice.top < rail.top) eraRail.scrollTop += choice.top - rail.top;
      else if (choice.bottom > rail.bottom) eraRail.scrollTop += choice.bottom - rail.bottom;
    }
  }

  function buildChapterIndex() {
    const list = byId("chapter-index-list");
    for (const act of acts) {
      const group = element("section", "", "chapter-index-group");
      group.append(element("h3", actLabel(act) + " · " + act.name));
      for (const [index, chapter] of chapters.entries()) {
        if (chapter.act !== act.id) continue;
        const choice = button("", () => {
          chapterIndexDialog.close();
          if (guideReturnState) visitTick(index);
          else jump(index, { focus: true });
        });
        choice.dataset.chapter = chapter.id;
        choice.append(element("span", chapter.shortTitle),
          element("small", chapter.date + (chapter.closeReading ? " · 精读" : "")));
        group.append(choice);
      }
      list.append(group);
    }
    byId("chapter-index-toggle").addEventListener("click", () => {
      list.querySelector("[aria-current]")?.removeAttribute("aria-current");
      const selected = list.querySelector(`[data-chapter="${chapters[active]?.id}"]`);
      selected?.setAttribute("aria-current", "step");
      chapterIndexDialog.showModal();
      selected?.focus();
    });
  }

  function updateMapZoom() {
    const { factor } = mapView;
    canvas.classList.toggle("is-zoomed", factor > 1);
    byId("map-zoom-in").disabled = factor >= 4;
    byId("map-zoom-out").disabled = factor <= 1;
    byId("map-zoom-reset").disabled = !mapZoomStart;
    byId("map-zoom-level").value = Number(factor.toFixed(2)) + "×";
  }

  function setMapView(view, preview = false, animate = false) {
    const limit = (view.factor - 1) / 2;
    const clamp = offset => Math.max(-limit, Math.min(limit, offset));
    mapView = { factor: view.factor, x: clamp(view.x), y: clamp(view.y) };
    updateMapZoom();
    window.setTerritoryViewport(mapSvg, mapView, preview, animate);
  }

  function updateGuideDirection(point) {
    guideRecenter.hidden = !point;
    guideOffscreenArrow.hidden = !point;
    let message = "";
    if (point) {
      const midX = point.width / 2, midY = point.height / 2;
      const dx = point.x - midX, dy = point.y - midY;
      const angle = Math.atan2(dy, dx);
      const directions = ["东", "东南", "南", "西南", "西", "西北", "北", "东北"];
      const direction = directions[(Math.round(angle / (Math.PI / 4)) + 8) % 8];
      const scale = Math.min((midX - 18) / Math.abs(dx), (midY - 18) / Math.abs(dy));
      let x = midX + dx * scale;
      const y = midY + dy * scale;
      if (dx > 0 && eraRail.getClientRects().length) {
        const map = canvas.getBoundingClientRect();
        const rail = eraRail.getBoundingClientRect();
        if (map.left + x > rail.left - 17 && map.top + y >= rail.top - 17 && map.top + y <= rail.bottom + 17) {
          x = rail.left - map.left - 17;
        }
      }
      guideOffscreenArrow.style.left = x + "px";
      guideOffscreenArrow.style.top = y + "px";
      guideOffscreenArrow.style.setProperty("--guide-arrow-angle", angle + "rad");
      message = point.label + "在画面" + direction + "方";
    }
    if (guideOffscreenStatus.textContent !== message) guideOffscreenStatus.textContent = message;
  }

  function clearMapZoom() {
    clearTimeout(mapZoomTimer);
    mapZoomStart = undefined;
    mapView = fullMapView;
  }

  function changeZoom(next, anchor = [0, 0], preview = false) {
    const factor = Math.max(1, Math.min(4, next));
    if (factor === mapView.factor) return;
    mapZoomStart ??= { view: mapView, top: scrollY, left: scrollX, chapter: active };
    const ratio = factor / mapView.factor;
    clearTimeout(mapZoomTimer);
    setMapView({
      factor, x: mapView.x * ratio + (1 - ratio) * anchor[0], y: mapView.y * ratio + (1 - ratio) * anchor[1]
    }, preview);
    if (preview) mapZoomTimer = setTimeout(() => window.setTerritoryViewport(mapSvg, mapView), 120);
  }

  function restoreMapZoom() {
    if (!mapZoomStart) return;
    const { view, top, left, chapter } = mapZoomStart;
    clearMapZoom();
    setMapView(view);
    if (chapter === active || guideReturnState || cityReturnState) {
      window.scrollTo({ top, left, behavior: "instant" });
      restoredAt = scrollY;
    }
  }

  function bindMapZoom() {
    byId("map-zoom-in").addEventListener("click", () => changeZoom(mapView.factor + .5));
    byId("map-zoom-out").addEventListener("click", () => changeZoom(mapView.factor - .5));
    byId("map-zoom-reset").addEventListener("click", restoreMapZoom);
    guideRecenter.addEventListener("click", () => {
      const view = window.getTerritoryGuideViewport(mapSvg);
      if (!view) return;
      clearTimeout(mapZoomTimer);
      mapSvg.focus({ preventScroll: true });
      setMapView(view, false, true);
    });
    mapSvg.addEventListener("wheel", event => {
      if (event.ctrlKey || event.metaKey || !event.cancelable || !event.deltaY ||
          Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      event.preventDefault();
      const box = mapSvg.getBoundingClientRect();
      const anchor = [(event.clientX - box.left) / box.width - .5, (event.clientY - box.top) / box.height - .5];
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? box.height : 1;
      changeZoom(mapView.factor * Math.exp(-event.deltaY * unit * .002), anchor, true);
    }, { passive: false });
    mapSvg.addEventListener("keydown", event => {
      if (event.target !== mapSvg) return;
      if (["+", "=", "-", "0"].includes(event.key)) {
        event.preventDefault();
        if (event.key === "0") restoreMapZoom();
        else changeZoom(mapView.factor + (event.key === "-" ? -.5 : .5));
        return;
      }
      const delta = { ArrowLeft: [.09, 0], ArrowRight: [-.09, 0], ArrowUp: [0, .09], ArrowDown: [0, -.09] }[event.key];
      if (!delta || mapView.factor <= 1) return;
      event.preventDefault();
      setMapView({ ...mapView, x: mapView.x + delta[0], y: mapView.y + delta[1] });
    });
    mapSvg.addEventListener("pointerdown", event => {
      suppressMapClick = false;
      if (mapView.factor <= 1 || !event.isPrimary || event.button !== 0) return;
      mapDrag = { pointer: event.pointerId, clientX: event.clientX, clientY: event.clientY, view: mapView };
    });
    mapSvg.addEventListener("pointermove", event => {
      if (mapDrag?.pointer !== event.pointerId) return;
      const dx = event.clientX - mapDrag.clientX, dy = event.clientY - mapDrag.clientY;
      if (!suppressMapClick && Math.hypot(dx, dy) < 5) return;
      if (!suppressMapClick) {
        suppressMapClick = true;
        clearTimeout(mapZoomTimer);
        mapSvg.setPointerCapture(event.pointerId);
        canvas.classList.add("is-map-dragging");
        inspect(null);
      }
      const { view } = mapDrag;
      setMapView({ ...view, x: view.x + dx / mapSvg.clientWidth, y: view.y + dy / mapSvg.clientHeight }, true);
    });
    const end = event => {
      if (mapDrag?.pointer !== event.pointerId) return;
      mapDrag = undefined;
      canvas.classList.remove("is-map-dragging");
      if (suppressMapClick) window.setTerritoryViewport(mapSvg, mapView);
    };
    for (const type of ["pointerup", "pointercancel", "lostpointercapture", "pointerleave"]) {
      mapSvg.addEventListener(type, end);
    }
    mapSvg.addEventListener("click", event => {
      if (!suppressMapClick || event.detail === 0) return;
      suppressMapClick = false;
      event.stopImmediatePropagation();
    }, true);
  }

  function scrubTo(clientX) {
    exitCityLens({ focus: false });
    const track = tickTrack.getBoundingClientRect();
    const index = Math.floor((clientX - track.left) * chapters.length / track.width);
    const target = Math.max(0, Math.min(chapters.length - 1, index));
    if (guideReturnState) {
      if (pointer.guideTarget !== target) {
        pointer.guideTarget = target;
        visitTick(target);
      }
      return;
    }
    if (target === active) {
      if (takeControl()) drawStage();
      return;
    }
    // Keep one history entry for the drag, then replace it as it moves.
    if (!pointer.wroteHistory) {
      history.pushState(null, "", routeFor(chapters[target]));
      pointer.wroteHistory = true;
    }
    jump(target, { push: false });
    history.replaceState(null, "", routeFor(chapters[active]));
  }

  tickTrack.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    suppressTickClick = false;
    pointer = { id: event.pointerId, x: event.clientX, dragged: false, wroteHistory: false };
  });
  tickTrack.addEventListener("pointermove", event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    if (!pointer.dragged) {
      if (Math.abs(event.clientX - pointer.x) < 7) return;
      pointer.dragged = true;
      tickTrack.setPointerCapture(event.pointerId);
    }
    scrubTo(event.clientX);
  });
  function finishScrub(event) {
    if (!pointer || pointer.id !== event.pointerId) return;
    suppressTickClick = pointer.dragged;
    if (pointer.dragged && event.type === "pointerup") scrubTo(event.clientX);
    pointer = null;
  }
  window.addEventListener("pointerup", finishScrub);
  window.addEventListener("pointercancel", finishScrub);
  tickTrack.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const index = ticks.indexOf(event.target);
    const positions = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: chapters.length - 1 };
    if (index < 0 || !(event.key in positions)) return;
    event.preventDefault();
    const target = Math.max(0, Math.min(chapters.length - 1, positions[event.key]));
    visitTick(target);
    ticks[target].focus({ preventScroll: true });
  });

  chapters.forEach(buildChapter);
  buildTimeline();
  buildMapEras();
  buildChapterIndex();
  bindMapZoom();
  const stageLegend = byId("stage-legend");
  function syncStageDisclosures() {
    hud.open = !mobileLayout.matches;
    stageLegend.open = !mobileLayout.matches;
  }
  syncStageDisclosures();
  mobileLayout.addEventListener("change", syncStageDisclosures);
  hud.addEventListener("toggle", () => { if (active >= 0) drawStage(); });
  demo.addEventListener("click", () => { if (demonstrating) stopDemo(); else startDemo(); });
  function togglePlayback() {
    if (guideReturnState) return;
    if (playing) {
      pausePlayback();
      drawStage();
    } else startPlayback();
  }
  playButton.addEventListener("click", togglePlayback);
  byId("play-restart").addEventListener("click", () => startPlayback({ restart: true }));
  speed.addEventListener("change", () => { playbackSpeed = speed.value; queuePlayback(); });
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) return;
    if (guideReturnState) voiceGuide.pause();
    if (cityPlaying) { pauseCityPlayback(); updateCityPanel(); }
    if (pausePlayback()) drawStage();
  });
  byId("prev").addEventListener("click", () => jump(active - 1, { focus: true }));
  byId("next").addEventListener("click", () => jump(active + 1, { focus: true }));
  cityToggle.addEventListener("click", () => { if (cityReturnState) exitCityLens(); else enterCityLens(); });
  guideToggle.addEventListener("click", () => {
    if (guideReturnState) exitGuide();
    else enterGuide(chapters[active]?.id);
  });
  byId("extent").addEventListener("click", () => {
    pausePlayback();
    stopDemo();
    focused = !focused;
    clearMapZoom();
    drawStage();
  });
  byId("wipe-mode").addEventListener("click", () => switchStage(() => {
    pausePlayback(); stopDemo(); wipe = !wipe; drawStage();
  }));
  const wipePosition = byId("wipe-position");
  wipePosition.addEventListener("input", updateWipePosition);
  wipePosition.addEventListener("keydown", event => {
    if (event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    wipePosition.value = event.key === "Home" ? wipePosition.min : wipePosition.max;
    updateWipePosition();
  });
  for (const [index, id] of ["wipe-first", "wipe-second"].entries()) {
    byId(id).addEventListener("change", event => {
      const value = Number(event.target.value);
      if (value === pair[1 - index]) pair[1 - index] = pair[index];
      pair[index] = value;
      yearIndex = pair[1];
      drawStage();
    });
  }
  for (const name of layerNames) {
    byId("layer-" + name).addEventListener("change", () => {
      pausePlayback();
      layerChoices.set(chapters[active].id, layerNames.filter(layer => byId("layer-" + layer).checked));
      drawStage();
    });
  }
  byId("layer-changes").addEventListener("change", () => { pausePlayback(); drawStage(); });
  byId("layer-modern").addEventListener("change", drawStage);
  try { neighborLayer.checked = localStorage.getItem(neighborPreference) !== "off"; } catch {}
  neighborLayer.addEventListener("change", () => {
    try { localStorage.setItem(neighborPreference, neighborLayer.checked ? "on" : "off"); } catch {}
    drawStage();
  });
  byId("map-layers").addEventListener("click", event => {
    if (event.target.closest("a")) byId("map-layers").open = false;
  });
  const grip = byId("wipe-grip");
  grip.addEventListener("pointerdown", event => {
    if (event.button !== 0) return;
    grip.setPointerCapture(event.pointerId);
    wipeDrag = event.pointerId;
  });
  grip.addEventListener("pointermove", event => {
    if (event.pointerId !== wipeDrag) return;
    const box = canvas.getBoundingClientRect();
    const fraction = (event.clientX - box.left) / box.width;
    byId("wipe-position").value = Math.min(100, Math.max(0, Math.round(100 * fraction)));
    updateWipePosition();
  });
  grip.addEventListener("lostpointercapture", () => { wipeDrag = undefined; });
  window.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      if (document.querySelector("dialog[open]")) return;
      const layers = byId("map-layers");
      if (layers.open) {
        layers.open = false;
        layers.querySelector("summary").focus({ preventScroll: true });
        return;
      }
      if (mobileLayout.matches && stageLegend.open) {
        stageLegend.open = false;
        stageLegend.querySelector("summary").focus({ preventScroll: true });
        return;
      }
      if (canvas.classList.contains("is-era-open") && eraToggle.getClientRects().length) {
        setMapErasExpanded(false);
        eraToggle.focus({ preventScroll: true });
        drawStage();
        return;
      }
      inspect(null);
      if (guideReturnState) { exitGuide(); return; }
      if (cityReturnState) {
        exitCityLens();
        return;
      }
      stopDemo();
      if (pausePlayback()) drawStage();
      return;
    }
    if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.isComposing ||
        document.querySelector("dialog[open]") || event.target.closest?.("input,select,textarea,[contenteditable]:not([contenteditable=false])")) return;
    if (event.key === " ") {
      if (event.target.closest?.("button,a,summary,[role=button]") || event.repeat) return;
      event.preventDefault();
      if (guideReturnState) voiceGuide.toggle();
      else if (cityReturnState) toggleCityPlayback();
      else togglePlayback();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      const offset = event.key === "ArrowLeft" ? -1 : 1;
      if (guideReturnState) voiceGuide.move(offset);
      else if (cityReturnState) {
        pauseCityPlayback();
        showCityEntry(Math.max(0, Math.min(cityEntryIndex + offset, selectedCity.entries.length - 1)));
        cityPanel.revealEntry();
      } else jump(active + offset, { focus: true });
    }
  });
  const stopReadingSync = () => { readingScrollUntil = 0; };
  stage.addEventListener("focusin", stopReadingSync);
  stage.addEventListener("pointerdown", stopReadingSync, { capture: true });
  document.querySelector(".site-head").addEventListener("pointerdown", stopReadingSync, { capture: true });
  byId("compare").addEventListener("click", event => openReading(active, event.currentTarget, true));
  drawer.addEventListener("click", event => {
    if (event.target === drawer && (event.clientX < drawer.getBoundingClientRect().left || event.clientY < drawer.getBoundingClientRect().top)) drawer.close();
  });
  drawer.addEventListener("close", () => {
    if (!readingState || drawer.open) return;
    const state = readingState;
    state.trigger.setAttribute("aria-expanded", "false");
    state.trigger.focus({ preventScroll: true });
    const restore = () => window.scrollTo({ top: state.top, left: state.left, behavior: "instant" });
    restore();
    restoreFrame = requestAnimationFrame(() => {
      if (readingState !== state || drawer.open) return;
      restore();
      restoredAt = scrollY;
      readingState = undefined;
      observeFlow();
    });
  });

  function route() {
    const hash = location.hash;
    exitCityLens({ focus: false, updateRoute: false });
    exitGuide({ focus: false, updateRoute: false });
    if (legacyWaterChapters.some(id => hash === "#chapter/" + id) || hash === "#lenses" || /^#lens\/[1-6]$/.test(hash)) {
      location.replace("water.html" + hash);
      return;
    }
    const [, chapterId, requestedYear] = hash.match(/^#chapter\/([\w-]+)(?:\/([\w-]+))?$/) || [];
    const index = chapterIndices.get(chapterId) ?? -1;
    const yearIndexFromRoute = requestedYear === undefined ? undefined :
      chapters[index]?.maps.findIndex(map => mapRouteYear(map) === requestedYear);
    const [, cueId, frameNumber] = hash.match(/^#guide\/([\w-]+)(?:\/([1-9]\d*))?$/) || [];
    const cue = guidesById.get(cueId);
    const frameIndex = Number(frameNumber ?? 1) - 1;
    if (readingState) {
      cancelAnimationFrame(restoreFrame);
      readingState.trigger.setAttribute("aria-expanded", "false");
      readingState = undefined;
      if (drawer.open) drawer.close();
      observeFlow();
    }
    const [, cityId, year] = hash.match(/^#city\/([\w-]+)(?:\/([\w-]+))?$/) || [];
    const city = cityIndex.get(cityId);
    const entryIndex = year === undefined ? -1 : city?.entries.findIndex(entry => String(entry.year) === year);
    if (city && (year === undefined || entryIndex >= 0)) {
      if (active < 0) activate(city.entries[entryIndex]?.chapterIndex ?? 0);
      enterCityLens({ city, entryIndex, fromRoute: true });
    } else if (cue && cue.frames[frameIndex]) {
      jump(cue.index, { push: false, year: cue.year });
      enterGuide(cue.chapter, guideToggle, { cueId, frameIndex });
    } else if (index >= 0 || !hash) {
      const target = Math.max(0, index);
      const chapter = chapters[target];
      const snapshot = yearIndexFromRoute >= 0 ? yearIndexFromRoute : chapter.defaultYear ?? chapter.maps.length - 1;
      jump(target, { push: false, year: snapshot });
    } else if (active < 0) {
      activate(0);
    } else if (takeControl()) {
      drawStage();
    }
  }

  history.scrollRestoration = "manual";
  route();
  observeFlow();
  const openingChapter = active;
  document.fonts.ready.then(() => {
    if (openingChapter === active && chapterInView && readingScrollUntil === 0 &&
        !readingState && !guideReturnState && !cityReturnState && !chapterAtFocus(active)) alignChapter(active);
  });
  const flowSize = new ResizeObserver(observeFlow);
  flowSize.observe(timeline);
  flowSize.observe(stage);
  new ResizeObserver(fitTickLabels).observe(tickTrack);
  window.addEventListener("hashchange", route);
  window.addEventListener("resize", resizeFlow);
  const pauseForScroll = () => { if (pausePlayback()) drawStage(); };
  flow.addEventListener("touchmove", pauseForScroll, { passive: true });
  const allowReadingScroll = () => { readingScrollUntil = performance.now() + 1500; };
  window.addEventListener("touchmove", event => {
    if (!event.defaultPrevented && !canvas.classList.contains("is-map-dragging")) allowReadingScroll();
  }, { passive: true });
  window.addEventListener("keydown", event => {
    if (!event.defaultPrevented && ["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key) &&
        !event.target.closest?.("select,input,textarea,button,a,[contenteditable]")) allowReadingScroll();
  });
  flow.addEventListener("focusin", event => {
    if (event.target.matches(":focus-visible") && event.target.closest(".chapter-beat") !== beats[active]) {
      allowReadingScroll();
      scheduleScrollSync();
    }
  });
  document.documentElement.addEventListener("pointerdown", event => {
    if ((event.target === document.documentElement || event.target === document.body) &&
        event.clientX >= document.documentElement.clientWidth) allowReadingScroll();
  });
  window.addEventListener("wheel", event => {
    if (!event.defaultPrevented && !event.ctrlKey && !event.metaKey) {
      allowReadingScroll();
      pauseForScroll();
    }
  }, { passive: true });
  window.addEventListener("scroll", scheduleScrollSync, { passive: true });
})();
