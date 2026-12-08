(() => {
  const {chapters, events, topics, evidence, sources, formatYears} = window.PRE_QIN;
  const byId = new Map(events.map(event => [event.id,event]));
  const stops = new Map(window.PRE_QIN_TOUR.map(stop => [stop.id,stop]));
  const {tracks} = window.PRE_QIN_AUDIO;
  const findContemporaries = window.makePreQinTimeIndex(events);
  const $ = id => document.getElementById(id);
  const audio = $("audio");
  const progress = $("audio-progress");
  const continuous = $("continuous");
  const subtitle = $("map-subtitle");
  const subtitleToggle = $("show-subtitles");
  const speed = $("playback-speed");
  const mapFrame = $("map-frame");
  const storyToggle = $("story-scroll-toggle");
  const storyPanel = $("story-scroll");
  const storyPrevious = $("story-previous");
  const storyNext = $("story-next");
  const search = $("search-dialog");
  const searchField = $("search-field");
  const visuals = window.makePreQinVisuals(() => map.refreshCallout(visuals.activeFrame));
  const map = window.makePreQinMap($("map"), id => select(byId.get(id)), visuals.position);
  const smallScreen = matchMedia("(max-width: 790px)");
  const eraIndex = $("timeline");
  const topicKeys = ["all",...Object.keys(topics)];
  const cueButtons = [...document.querySelectorAll("[data-cue]")];
  const sceneGuide = $("scene-guide");
  const offsets = new Map();
  const chapterEvents = chapters.map((_,index) => events.filter(item => item.chapter === index));
  const storyIndexes = new Map(events.map((item,index) => [item.id,index]));
  const captions = new Map(events.map(item => {
    const clip = tracks[item.id];
    return [item.id,window.makePreQinCaptions(stops.get(item.id),clip,window.PRE_QIN_SUBTITLE_TIMES?.[clip?.file])];
  }));
  const riverStarts = new Map([...window.PRE_QIN_HISTORY_WATER].flatMap(([id,detail]) => {
    if (!detail.record) return [];
    const lead = detail.note.split(/[，。]/u)[0].slice(0,8);
    const first = captions.get(id)?.find(line => line.cue === 0 && line.text.includes(lead));
    return first ? [[id,first.start]] : [];
  }));
  function spokenTime(lines,text) {
    const index = lines.findIndex(line => line.text.includes(text));
    if (index < 0) return undefined;
    const line = lines[index];
    const duration = (lines[index+1]?.start ?? line.to)-line.start;
    return line.start+duration*line.text.indexOf(text)/line.text.length;
  }
  const mapBeats = new Map([...stops.values()].filter(stop => stop.scene.mapBeats).map(stop => [
    stop.id,stop.scene.mapBeats.map(beat => {
      const lines = captions.get(stop.id).filter(line => line.cue === beat.cue);
      return {...beat,time:spokenTime(lines,beat.phrase) ?? lines[0].from};
    })
  ]));
  const routeTimings = new Map(events.filter(item => item.route?.speech).map(item => {
    const {cue,speech} = item.route;
    const lines = captions.get(item.id).filter(line => line.cue === cue);
    const start = lines[0].from, end = lines.at(-1).to;
    const timings = speech.map(([first,last],index) => {
      const from = spokenTime(lines,first) ?? start+(end-start)*index/speech.length;
      const to = spokenTime(lines,last) ?? start+(end-start)*(index+1)/speech.length;
      return [from,Math.max(from+350,to)];
    });
    return [item.id,timings];
  }));
  let totalMs = 0;
  for (const item of events) {
    offsets.set(item.id,totalMs);
    totalMs += tracks[item.id]?.ms ?? 0;
  }
  const bookmarkKey = "pre-qin-atlas-tour-v1";
  const settingsKey = "pre-qin-atlas-player-v1";
  let topic = "all", event, visible = events, mode = "browse", cue, sceneSeen = false;
  let tourChapter = null, timeComparison = null, timePeers = [];
  let bookmark = readBookmark();
  let recordedSecond;
  let cuePreview = false, motionFrame = 0;
  let scrollReading = false, readingCaption, captionIndex = -1;
  let wheelDirection = 0, wheelTotal = 0, lastWheel = 0, nextWheel = 0;
  const recordedStops = events.filter(item => tracks[item.id]).length;
  const guideLength = totalMs + (window.PRE_QIN_AUDIO.prologue?.ms ?? 0);
  $("tour-meta").textContent = `${chapters.length} 个时期 · ${events.length} 个史事 · 约 ${Math.round(guideLength/60000)} 分钟` +
    (recordedStops < events.length ? ` · ${recordedStops} 站有语音` : "");
  eraIndex.open = false;
  showBookmark();
  restorePlayerSettings();
  const prologue = window.makePreQinPrologue({speed,subtitles:subtitleToggle,clock,onEnter(intent) {
    if (intent === "tour") startTour();
    else if (intent === "read") startStory();
    else openEvent(events[0]);
  }});

  function html(tag, value, className) {
    const element = document.createElement(tag);
    if (value !== undefined) element.textContent = value;
    if (className) element.className = className;
    return element;
  }

  function button(value, className, handler) {
    const element = html("button",value,className);
    element.type = "button";
    element.addEventListener("click",handler);
    return element;
  }

  function dot(key) {
    const element = html("i",undefined,"topic-dot");
    element.setAttribute("aria-hidden","true");
    element.style.setProperty("--topic-color",topics[key].color);
    element.dataset.symbol = topics[key].symbol;
    return element;
  }

  function sourceItems(keys) {
    return [...new Set(keys)].map(key => {
      const [label,url] = sources[key];
      const item = html("li");
      const link = html("a",label);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      item.append(link);
      return item;
    });
  }

  const stageButtons = chapters.map((chapter,index) => {
    const element = button(undefined,"stage",() => {
      select(visible.find(item => item.chapter === index));
      if (smallScreen.matches) {
        eraIndex.open = false;
        $("atlas").scrollIntoView({block:"start",behavior:"instant"});
        $(mode === "tour" ? "tour-play" : "map-play").focus({preventScroll:true});
      }
    });
    element.append(html("strong",chapter.name), html("small",chapter.span));
    $("stages").append(element);
    return element;
  });
  const mapEraButtons = chapters.map((chapter,index) => {
    const element = button(undefined,"map-era-stop",() => select(visible.find(item => item.chapter === index)));
    element.append(html("span",chapter.name,"map-era-name"),html("span","","map-era-period"),html("time","","map-era-date"));
    $("map-era").append(element);
    return element;
  });
  const wuYueStory = $("wu-yue-story");
  const wuYueStops = new Map();
  for (const [id,label] of [
    ["wu-chu","前 506 年 · 吴入郢"], [null,"前 494 年 · 越败于夫椒"], ["huangchi","前 482 年 · 黄池之会"],
    ["wu-yue","前 473 年 · 越灭吴"], ["yue-after-wu","越灭吴后 · 楚越消长"]
  ]) {
    const tile = id ? button(label,undefined,() => openEvent(byId.get(id))) : html("span",label);
    if (id) wuYueStops.set(id,tile);
    wuYueStory.append(tile);
  }
  const filterButtons = topicKeys.map(key => {
    const element = button(undefined,"filter",() => {
      if (topic === key) return;
      setScrollReading(false);
      topic = key;
      visible = topic === "all" ? events : events.filter(item => item.topic === topic);
      const closest = visible.find(item => item.chapter === event.chapter && item.year >= event.year) ??
        visible.find(item => item.chapter === event.chapter) ??
        visible.find(item => item.year >= event.year) ?? visible.at(-1);
      select(visible.includes(event) ? event : closest);
    });
    if (key !== "all") element.append(dot(key));
    element.append(document.createTextNode(topics[key]?.name ?? "全部"));
    $("filters").append(element);
    return element;
  });
  $("references").append(...sourceItems(["ancient","origins","xiaShang","eastern","spring","shiji"]));

  function refreshPeriod() {
    const chapter = chapters[event.chapter];
    const chapterEvents = visible.filter(item => item.chapter === event.chapter);
    $("map-period").textContent = `${chapter.name} · ${chapter.span}`;
    $("map-overview-title").textContent = chapter.map;
    $("map-event-title").textContent = event.title;
    wuYueStory.hidden = !wuYueStops.has(event.id);
    for (const [id,button] of wuYueStops) {
      if (id === event.id) button.setAttribute("aria-current","step");
      else button.removeAttribute("aria-current");
    }
    mapEraButtons.forEach((btn,index) => {
      const active = index === event.chapter;
      const name = chapters[index].name;
      btn.disabled = !visible.some(item => item.chapter === index);
      btn.title = active ? `${event.eraPeriod} · ${event.displayDate}` : name;
      btn.setAttribute("aria-label",active ? `${name}，${event.eraPeriod}，${event.eraDate}` : name);
      if (active) btn.setAttribute("aria-current","date");
      else btn.removeAttribute("aria-current");
      btn.querySelector(".map-era-period").textContent = active && event.eraPeriod !== name ? event.eraPeriod : "";
      btn.querySelector("time").textContent = active ? event.eraDate : "";
    });
    $("era-position").textContent = `${event.chapter+1} / ${chapters.length} 个时期`;
    $("era-context").textContent = chapter.period;
    $("cluster-title").textContent = `${chapter.name}的节点`;
    $("cluster-intro").textContent = chapter.intro;
    $("cluster-count").textContent = `${chapterEvents.length} 个节点`;
    stageButtons.forEach((btn,index) => {
      btn.disabled = !visible.some(item => item.chapter === index);
      if (index === event.chapter) btn.setAttribute("aria-current","step");
      else btn.removeAttribute("aria-current");
    });
    filterButtons.forEach((btn,index) => btn.setAttribute("aria-pressed",String(topicKeys[index] === topic)));
    const items = chapterEvents.map(item => {
      const li = html("li");
      const btn = button(undefined,"event-card",() => {
        select(item);
        revealAtlas();
      });
      if (item === event) btn.setAttribute("aria-current","true");
      btn.append(dot(item.topic),html("strong",item.title),html("time",item.displayDate));
      li.append(btn);
      return li;
    });
    $("event-list").replaceChildren(...items);
    renderMap();
  }

  function renderMap() {
    const compared = timeComparison && (timeComparison.base === event ? timePeers : [timeComparison.base,...timePeers]);
    map.show(event,visible.filter(item => item.chapter === event.chapter),$("regions").checked,$("modern").checked,
      cue,compared || null,visuals.activeFrame);
  }

  function setTimeComparison(open, redraw = true, base = event, phase = 0) {
    if (open) audio.pause();
    timeComparison = open ? findContemporaries(base,phase) : null;
    if (timeComparison) {
      timeComparison.base = base;
      const peers = new Set(stops.get(base.id).scene.peers ?? []);
      timeComparison.matches.sort((a,b) => Number(peers.has(b.id)) - Number(peers.has(a.id)));
      $("time-uncertain").open = false;
    }
    timePeers = timeComparison?.matches.slice(0,4) ?? [];
    $("time-compare").hidden = !open;
    $("regions").disabled = open;
    $("time-compare-toggle").setAttribute("aria-pressed",String(open));
    if (open) renderTimeComparison();
    if (redraw) renderMap();
  }

  function renderTimeComparison() {
    const {base,window:windowYears,matches,uncertain,phasesById,phase,vicinity} = timeComparison;
    const scope = base.uncertainDate ? "可能年代范围" : vicinity ? "前后时段" : "基准年代范围";
    $("time-window").textContent = windowYears
      ? `${scope} · ${formatYears(windowYears)}`
      : "这一站属于传说时代，暂无可用于对照的年代范围。";
    $("time-base").textContent = base.title;
    const options = (base.comparePhases ?? []).map(({label,range},index) => {
      const option = html("option",`${label}（${formatYears(range)}）`);
      option.value = index;
      return option;
    });
    $("time-phase-control").hidden = !options.length;
    $("time-phase").replaceChildren(...options);
    $("time-phase").value = phase;
    const rows = items => items.map(item => {
      const row = html("li");
      const control = document.createElement("input");
      control.type = "checkbox";
      control.checked = timePeers.includes(item);
      control.setAttribute("aria-label",`在地图上标出${item.title}`);
      control.addEventListener("change",() => {
        timePeers = control.checked ? [...timePeers,item] : timePeers.filter(peer => peer !== item);
        updateTimeCount();
        renderMap();
      });
      const link = button(undefined,undefined,() => openEvent(item));
      link.dataset.eventId = item.id;
      const phases = phasesById?.get(item.id);
      const date = phases?.map(({label,range}) => `${label}（${formatYears(range)}）`).join("、") ?? item.displayDate;
      link.append(html("strong",item.title),html("small",`${date} · ${item.place}`));
      row.append(control,link);
      return row;
    });
    $("time-compare-list").replaceChildren(...rows(matches));
    $("time-uncertain").hidden = !uncertain.length;
    $("time-uncertain-summary").textContent = `年代有争议的参照 · ${uncertain.length} 站`;
    $("time-uncertain-list").replaceChildren(...rows(uncertain));
    updateTimeCount();
    updateTimeSelection();
  }

  function updateTimeSelection() {
    const atBase = timeComparison.base === event;
    $("time-base").disabled = atBase;
    $("time-rebase").hidden = atBase;
    for (const link of $("time-compare").querySelectorAll("button[data-event-id]")) {
      if (link.dataset.eventId === event.id) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    }
  }

  function updateTimeCount() {
    const {matches,uncertain,window:windowYears} = timeComparison;
    $("time-compare-count").textContent = matches.length || uncertain.length
      ? `${matches.length} 站可按年代对照 · 已勾选 ${timePeers.length} 站`
      : windowYears ? "当前区间没有其他可对照的站点。" : "";
  }

  function renderCue() {
    const active = cue !== undefined;
    $("scene-note").hidden = !active;
    for (const [index,btn] of cueButtons.entries()) {
      btn.setAttribute("aria-current",index === cue ? "step" : "false");
    }
    for (const [index,line] of [...$("tour-lines").children].entries()) {
      if (index === cue) line.setAttribute("aria-current","step");
      else line.removeAttribute("aria-current");
    }
    if (active) $("scene-note").textContent = stops.get(event.id).labels[cue];
  }

  function refreshReader(changed) {
    const navigation = mode === "browse" ? visible : tourItems();
    const position = navigation.indexOf(event);
    $("event-position").textContent = `${position+1} / ${navigation.length}`;
    $("prev").disabled = position === 0;
    $("next").disabled = position === navigation.length-1;
    if (!changed) return;
    $("event-date").textContent = event.displayDate;
    $("event-date-source").hidden = !event.sourceDate;
    $("event-date-source").textContent = event.sourceDate ? `原年代表述 · ${event.sourceDate}` : "";
    $("event-reading-note").hidden = !event.readingNote;
    $("event-reading-note").textContent = event.readingNote ?? "";
    $("event-proof").textContent = evidence[event.proof];
    $("event-proof").dataset.proof = event.proof;
    $("event-title").textContent = event.title;
    $("event-place").textContent = event.place;
    $("event-topic").replaceChildren(dot(event.topic),document.createTextNode(topics[event.topic].name));
    $("event-summary").textContent = event.summary;
    $("event-change").textContent = event.change;
    const area = window.PRE_QIN_PLACES.get(event.id);
    $("place-history").hidden = !area;
    if (area) {
      $("place-history-title").textContent = area.name;
      $("place-history-summary").textContent = area.summary;
      const related = area.ids.map(id => byId.get(id)).sort((a,b) => a.year-b.year);
      const at = related.indexOf(event);
      const areaStops = [...new Set([related[0],related[at-1],event,related[at+1],related.at(-1)].filter(Boolean))];
      $("place-history-stops").replaceChildren(...(related.length > 1 ? areaStops.map(item => {
        const row = html("li");
        const label = item === event ? html("span") : button(undefined,undefined,() => openEvent(item));
        if (item === event) label.setAttribute("aria-current","location");
        label.append(html("time",item.displayDate),html("strong",item.title));
        row.append(label);
        return row;
      }) : []));
    }
    $("event-sources").replaceChildren(...sourceItems(event.refs));
    const stop = stops.get(event.id);
    $("tour-lines").replaceChildren(...stop.steps.map(text => html("li",text)));
    $("event-clue-list").replaceChildren(...window.PRE_QIN_VISUALS.diagrams[event.id].map(label => html("li",label)));
    const comparisons = $("event-comparisons");
    const peers = [...new Set([...(stop.scene.peers ?? []),...(stop.scene.related ?? [])])];
    comparisons.hidden = peers.length === 0;
    comparisons.open = false;
    $("comparison-list").replaceChildren(...peers.map(id => {
      const peer = byId.get(id);
      const row = html("li");
      const link = button(undefined,undefined,() => openEvent(peer));
      link.append(html("strong",peer.title),html("small",peer.displayDate));
      row.append(link);
      return row;
    }));
    $("event-evidence").open = false;
    const chapter = chapterEvents[event.chapter];
    const end = tourEnd(chapter);
    $("chapter-duration").textContent = clock((end-offsets.get(chapter[0].id))/1000);
    $("chapter-remaining").textContent = clock((end-offsets.get(event.id))/1000);
    $("chapter-from-here").hidden = event === chapter[0];
  }

  function select(item, { keepPlaying = (mode === "tour" || continuous.checked) && !audio.paused,
    updateUrl = true, restart = false, startMs = 0, previewCaption } = {}) {
    if (!item) return;
    prologue.close();
    if (mode !== "browse" && tourChapter !== null && item.chapter !== tourChapter) {
      if (mode === "tour") rememberPosition();
      mode = "browse";
      tourChapter = null;
      keepPlaying = false;
    }
    if (mode === "done" && item !== event) mode = "browse";
    const changed = event !== item || restart;
    event = item;
    readingCaption = previewCaption;
    const track = tracks[item.id];
    if (changed) {
      audio.pause();
      cuePreview = scrollReading;
      if (track) {
        audio.src = `guide-audio/${track.file}`;
        audio.playbackRate = audio.defaultPlaybackRate;
        if (startMs > 0) audio.currentTime = startMs/1000;
      } else {
        audio.removeAttribute("src");
        audio.load();
      }
      sceneSeen = mode === "tour" || scrollReading;
      cue = sceneSeen ? 0 : undefined;
      progress.value = "0";
      progress.disabled = true;
      showAudioStatus(track ? "" : "本站 MiniMax 配音待更新。可阅读讲稿，或用地图下方的三个按钮查看各段。");
      $("player-time").textContent = "0:00";
      if (updateUrl) history.replaceState(null,"",`#event=${event.id}`);
      if (timeComparison) {
        if (!keepPlaying && !restart && (item === timeComparison.base || timeComparison.matches.includes(item) ||
          timeComparison.uncertain.includes(item))) updateTimeSelection();
        else setTimeComparison(false,false);
      }
    }
    if (previewCaption) {
      sceneSeen = cuePreview = true;
      cue = previewCaption.cue;
      if (track) audio.currentTime = previewCaption.start/1000;
    }
    refreshReader(changed);
    visuals.update(event,cue,previewCaption ? previewCaption.start/1000 : audio.currentTime,track);
    refreshPeriod();
    renderCue();
    updatePlayer();
    if (changed && keepPlaying) play();
  }

  function revealAtlas() {
    const target = $("atlas");
    target.scrollIntoView({ block:"start", behavior:"instant" });
    $("event-title").tabIndex = -1;
    $("event-title").focus({preventScroll:true});
  }

  function openEvent(item) {
    if (!visible.includes(item)) {
      topic = "all";
      visible = events;
    }
    select(item);
    revealAtlas();
  }

  function goRelative(offset, fromAudio = false) {
    const items = mode === "browse" ? visible : tourItems();
    const target = items[items.indexOf(event)+offset];
    if (target) select(target,{keepPlaying:fromAudio || (mode === "tour" || continuous.checked) && !audio.paused});
  }

  function clock(seconds) {
    const whole = Math.floor(seconds || 0);
    return `${Math.floor(whole/60)}:${String(whole%60).padStart(2,"0")}`;
  }

  function restorePlayerSettings() {
    let settings;
    try { settings = JSON.parse(localStorage.getItem(settingsKey)); } catch {}
    if ([...speed.options].some(option => option.value === settings?.speed)) speed.value = settings.speed;
    subtitleToggle.checked = settings?.subtitles !== false;
    audio.defaultPlaybackRate = audio.playbackRate = Number(speed.value);
  }

  function savePlayerSettings() {
    try { localStorage.setItem(settingsKey,JSON.stringify({speed:speed.value,subtitles:subtitleToggle.checked})); } catch {}
  }

  function renderSubtitle(nextCue, currentMs) {
    const lines = captions.get(event.id);
    captionIndex = nextCue === undefined ? -1 :
      Math.max(lines.findIndex(line => line.cue === nextCue),
        lines.findLastIndex(line => line.cue === nextCue && line.start <= currentMs));
    const text = lines[captionIndex]?.text ?? "";
    if (subtitle.textContent !== text) subtitle.textContent = text;
    const hidden = !subtitleToggle.checked || !text;
    const changed = subtitle.hidden !== hidden;
    subtitle.hidden = hidden;
    if (scrollReading) {
      const position = storyIndexes.get(event.id)+1;
      const label = `第 ${position}/${events.length} 站 · ${captionIndex+1}/${lines.length} 段`;
      if ($("story-position").textContent !== label) $("story-position").textContent = label;
      storyPrevious.disabled = position === 1 && captionIndex <= 0;
      storyNext.disabled = position === events.length && captionIndex === lines.length-1;
    }
    return changed;
  }

  function setScrollReading(enabled) {
    if (scrollReading === enabled) return;
    scrollReading = enabled;
    wheelDirection = wheelTotal = lastWheel = nextWheel = 0;
    storyToggle.setAttribute("aria-pressed",String(enabled));
    storyPanel.hidden = !enabled;
    if (!enabled) {
      subtitle.setAttribute("aria-live","off");
      mapFrame.removeAttribute("tabindex");
      mapFrame.removeAttribute("aria-describedby");
      return;
    }
    mapFrame.tabIndex = 0;
    mapFrame.setAttribute("aria-describedby","story-scroll-help");
    audio.pause();
    rememberPosition();
    mode = "browse";
    tourChapter = null;
    topic = "all";
    visible = events;
    if (timeComparison) setTimeComparison(false,false);
    select(event,{keepPlaying:false,previewCaption:captions.get(event.id)[Math.max(0,captionIndex)]});
  }

  function adjacentStoryCaption(direction) {
    const lines = captions.get(event.id);
    const caption = lines[captionIndex+direction];
    if (caption) return {item:event,caption};
    const item = events[storyIndexes.get(event.id)+direction];
    if (item) return {item,caption:captions.get(item.id).at(direction === 1 ? 0 : -1)};
  }

  function openStoryCaption({item,caption}) {
    audio.pause();
    if (timeComparison) setTimeComparison(false);
    if (item !== event) {
      select(item,{keepPlaying:false,previewCaption:caption});
      return;
    }
    readingCaption = caption;
    sceneSeen = cuePreview = true;
    if (tracks[item.id]) audio.currentTime = caption.start/1000;
    updatePlayer();
  }

  function stepStory(direction) {
    const target = adjacentStoryCaption(direction);
    if (target) openStoryCaption(target);
  }

  function readBookmark() {
    try {
      const saved = JSON.parse(localStorage.getItem(bookmarkKey));
      const track = tracks[saved?.id];
      if (!byId.has(saved?.id) || !Number.isFinite(saved.ms)) return null;
      const ms = track && saved.file === track.file ? Math.max(0,Math.min(saved.ms,track.ms-500)) : 0;
      const scope = byId.get(saved.id).chapter === saved.chapter ? saved.chapter : null;
      return {id:saved.id,file:track?.file ?? null,ms,chapter:scope};
    } catch {
      return null;
    }
  }

  function showBookmark() {
    $("tour-resume").hidden = !bookmark;
    $("tour-bookmark").hidden = !bookmark;
    if (bookmark) $("tour-bookmark").textContent = `上次 · ${bookmark.chapter === null ? "" : chapters[bookmark.chapter].name+"本章 · "}${byId.get(bookmark.id).title} · ${clock(bookmark.ms/1000)}`;
  }

  function rememberPosition() {
    const track = tracks[event?.id];
    if (mode !== "tour" || (track && (audio.readyState < 1 || audio.ended))) return;
    const ms = track ? Math.round(audio.currentTime*1000) : 0;
    const key = `${event.id}/${Math.floor(ms/1000)}`;
    if (key === recordedSecond) return;
    recordedSecond = key;
    bookmark = {id:event.id,file:track?.file ?? null,ms,chapter:tourChapter};
    try { localStorage.setItem(bookmarkKey,JSON.stringify(bookmark)); } catch {}
    showBookmark();
  }

  function finishTour() {
    mode = "done";
    bookmark = null;
    recordedSecond = undefined;
    try { localStorage.removeItem(bookmarkKey); } catch {}
    showBookmark();
  }

  function showAudioStatus(text) {
    $("audio-status").textContent = text;
    $("audio-status").hidden = !text;
  }

  function updatePlayer() {
    if (!event) return;
    const playing = !audio.paused && !audio.ended;
    const announce = scrollReading && !playing ? "polite" : "off";
    if (subtitle.getAttribute("aria-live") !== announce) subtitle.setAttribute("aria-live",announce);
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    progress.max = duration || 1;
    progress.disabled = duration === 0;
    progress.value = audio.currentTime;
    $("player-time").textContent = playing || audio.currentTime > 0 ? clock(audio.currentTime) : clock(duration);
    $("play-icon").setAttribute("href",playing ? "#i-pause" : "#i-play");
    $("play").setAttribute("aria-label",playing ? "暂停普通话讲解" : "播放普通话讲解");
    const track = tracks[event.id];
    $("play").disabled = !track;
    $("map-play-icon").setAttribute("href",playing ? "#i-pause" : "#i-play");
    $("map-play-label").textContent = !track ? "配音待更新" : playing ? "暂停讲解" : audio.currentTime > 0 && !audio.ended ? "继续本站" : "播放本站";
    $("map-play").disabled = !track;
    if (playing) sceneSeen = true;
    updateScene(track);
    updateMapMotion();
    renderTour(playing);
    rememberPosition();
  }

  function updateScene(track) {
    const seconds = readingCaption ? readingCaption.start/1000 : audio.currentTime;
    const currentMs = Math.round(seconds*1000);
    const nextCue = readingCaption?.cue ??
      (sceneSeen && track ? Math.max(0,track.starts.findLastIndex(ms => ms <= currentMs)) : cue);
    const subtitleVisibilityChanged = renderSubtitle(nextCue,currentMs);
    const updatedCallout = visuals.update(event,nextCue,seconds,track);
    if (nextCue !== cue) {
      cue = nextCue;
      renderCue();
      renderMap();
    } else if (subtitleVisibilityChanged) {
      renderMap();
    } else if (updatedCallout) {
      map.refreshCallout(visuals.activeFrame);
    }
  }

  function updateMapMotion() {
    const track = tracks[event?.id];
    if (!track && cue !== undefined) {
      map.setPlayback(0,1,true);
      sceneGuide.style.setProperty("--scene-progress","1");
      return;
    }
    if (track && cue !== undefined) {
      const start = track.starts[cue];
      const length = Math.max(1,(track.starts[cue+1] ?? track.ms)-start);
      const elapsed = Math.max(0,Math.min(length,audio.currentTime*1000-start));
      const riverTime = readingCaption?.start ?? audio.currentTime*1000;
      const beat = mapBeats.get(event.id)?.findLast(beat => beat.cue === cue && beat.time <= riverTime);
      const riverStart = cue === 0 ? riverStarts.get(event.id) : undefined;
      const riverProgress = riverStart === undefined ? undefined
        : Math.min(1,(riverTime-riverStart)/Math.max(1,track.starts[1]-riverStart));
      const routeProgress = cue === event.route?.cue ? routeTimings.get(event.id)?.map(([from,to]) =>
        Math.max(0,Math.min(1,(riverTime-from)/(to-from)))) : undefined;
      map.setPlayback(elapsed/1000,length/1000,cuePreview,{
        riverProgress:beat?.water ? Math.min(1,(riverTime-beat.time)/5200) : riverProgress,
        routeProgress,beat:beat?.id
      });
      sceneGuide.style.setProperty("--scene-progress",String(cuePreview ? 1 : elapsed/length));
    }
    if (!motionFrame && !audio.paused && !audio.ended && cue !== undefined) {
      motionFrame = requestAnimationFrame(() => {
        motionFrame = 0;
        if (audio.paused || audio.ended) return;
        updateScene(tracks[event.id]);
        updateMapMotion();
      });
    }
  }

  function renderTour(playing) {
    const enabled = mode !== "browse";
    $("tour-dock").hidden = !enabled;
    $("continuous-control").hidden = enabled;
    $("tour-from-here").hidden = enabled;
    $("chapter-controls").hidden = mode === "tour";
    for (const btn of filterButtons) btn.disabled = mode === "tour";
    if (!enabled) return;
    const finished = mode === "done";
    const items = tourItems();
    const position = items.indexOf(event)+1;
    $("tour-previous").disabled = position === 1;
    $("tour-next").disabled = position === items.length;
    const chapter = chapters[event.chapter].name;
    const start = offsets.get(items[0].id);
    const length = tourEnd(items)-start;
    const currentMs = finished ? length : offsets.get(event.id)-start+audio.currentTime*1000;
    const scoped = tourChapter !== null;
    $("tour-next-chapter").hidden = !(finished && scoped && chapterEvents[tourChapter+1]?.length);
    const label = finished ? (scoped ? "本章导览结束" : "全程导览结束") :
      `${chapter} · ${scoped ? "本章 · " : ""}第 ${position} / ${items.length} 站`;
    if ($("tour-position").textContent !== label) $("tour-position").textContent = label;
    const hasAudio = Boolean(tracks[event.id]);
    const date = !finished && !hasAudio ? `${event.displayDate} · 本站配音待更新` : event.displayDate;
    if ($("tour-date").textContent !== date) $("tour-date").textContent = date;
    $("tour-elapsed").textContent = `${clock(currentMs/1000)} / ${clock(length/1000)}`;
    $("tour-progress").max = length || 1;
    $("tour-progress").value = currentMs;
    $("tour-play-icon").setAttribute("href",playing ? "#i-pause" : "#i-play");
    $("tour-dock").setAttribute("aria-label",scoped ? "本章导览" : "全程导览");
    const playLabel = !finished && !hasAudio ? (position === items.length ? "结束导览" : "播放下一站") :
      `${finished ? "从头重播" : playing ? "暂停" : "继续"}${scoped ? "本章导览" : "全程导览"}`;
    $("tour-play").setAttribute("aria-label",playLabel);
    $("tour-play").title = playLabel;
  }

  function tourItems() {
    return tourChapter === null ? events : chapterEvents[tourChapter];
  }

  function tourEnd(items) {
    const last = items.at(-1);
    return offsets.get(last.id)+(tracks[last.id]?.ms ?? 0);
  }

  function startTour(item = events[0], startMs = 0, scope = null) {
    setScrollReading(false);
    map.startGuide();
    tourChapter = scope;
    mode = "tour";
    topic = "all";
    visible = events;
    $("modern").checked = true;
    $("regions").checked = true;
    recordedSecond = undefined;
    select(item,{keepPlaying:true,restart:true,startMs});
    $("atlas").scrollIntoView({block:"start",behavior:"instant"});
    $("tour-play").focus({preventScroll:true});
  }

  function exitTour() {
    audio.pause();
    rememberPosition();
    mode = "browse";
    tourChapter = null;
    cue = undefined;
    sceneSeen = false;
    readingCaption = undefined;
    refreshReader(false);
    renderCue();
    renderMap();
    updatePlayer();
    $("play").focus({preventScroll:true});
  }

  function openPrologue(intent) {
    audio.pause();
    rememberPosition();
    mode = "browse";
    tourChapter = null;
    setScrollReading(false);
    updatePlayer();
    prologue.open(intent);
  }

  function startStory() {
    map.startGuide();
    setScrollReading(true);
    const item = events[0];
    openStoryCaption({item,caption:captions.get(item.id)[0]});
    $("atlas").scrollIntoView({block:"start",behavior:"instant"});
    mapFrame.focus({preventScroll:true});
  }

  async function play() {
    if (!tracks[event.id]) return;
    prologue.close();
    if (timeComparison) setTimeComparison(false);
    readingCaption = undefined;
    cuePreview = false;
    const track = audio.src;
    try {
      await audio.play();
      if (audio.src === track) showAudioStatus("");
    } catch (error) {
      if (audio.src === track && error.name !== "AbortError") showAudioStatus("未能播放，请点击播放按钮重试。");
    }
  }

  $("prev").addEventListener("click", () => goRelative(-1));
  $("next").addEventListener("click", () => goRelative(1));
  $("zoom-in").addEventListener("click", () => map.zoom(1.25));
  $("zoom-out").addEventListener("click", () => map.zoom(.8));
  $("reset-map").addEventListener("click", () => map.reset());
  $("locate-event").addEventListener("click",map.locate);
  $("regions").addEventListener("change",renderMap);
  $("modern").addEventListener("change",renderMap);
  $("map-hints").addEventListener("change",() => {
    visuals.syncHints();
    map.refreshCallout(visuals.activeFrame);
  });
  subtitleToggle.addEventListener("change",() => {
    savePlayerSettings();
    updateScene(tracks[event.id]);
  });
  speed.addEventListener("change",() => {
    audio.defaultPlaybackRate = audio.playbackRate = Number(speed.value);
    savePlayerSettings();
  });
  storyToggle.addEventListener("click",() => {
    setScrollReading(!scrollReading);
    if (scrollReading) mapFrame.focus({preventScroll:true});
  });
  $("story-scroll-start").addEventListener("click",() => openPrologue("read"));
  $("prologue-open").addEventListener("click",() => openPrologue("preview"));
  storyPrevious.addEventListener("click",() => stepStory(-1));
  storyNext.addEventListener("click",() => stepStory(1));
  mapFrame.addEventListener("wheel",event => {
    if (!scrollReading || timeComparison || event.ctrlKey || event.metaKey || event.shiftKey ||
        Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
    const direction = Math.sign(event.deltaY);
    const target = adjacentStoryCaption(direction);
    if (!target) return;
    event.preventDefault();
    const now = performance.now();
    if (direction !== wheelDirection || now-lastWheel > 150) wheelTotal = 0;
    const reversing = direction !== wheelDirection;
    wheelDirection = direction;
    lastWheel = now;
    if (!reversing && now < nextWheel) return;
    wheelTotal += Math.abs(event.deltaY) * ([1,24,mapFrame.clientHeight][event.deltaMode] ?? 1);
    if (wheelTotal < 56) return;
    wheelTotal = 0;
    nextWheel = now+235;
    openStoryCaption(target);
  },{passive:false});
  mapFrame.addEventListener("keydown",event => {
    if (!scrollReading || event.target !== mapFrame) return;
    if (event.key === "Escape") {
      setScrollReading(false);
      storyToggle.focus({preventScroll:true});
      return;
    }
    const direction = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
    if (!direction || !adjacentStoryCaption(direction)) return;
    event.preventDefault();
    stepStory(direction);
  });
  $("tour-start").addEventListener("click",() => openPrologue("tour"));
  $("tour-resume").addEventListener("click",() => {
    if (bookmark) startTour(byId.get(bookmark.id),bookmark.ms,bookmark.chapter);
  });
  $("tour-from-here").addEventListener("click",() => startTour(event));
  $("chapter-tour").addEventListener("click",() => startTour(chapterEvents[event.chapter][0],0,event.chapter));
  $("chapter-from-here").addEventListener("click",() => startTour(event,0,event.chapter));
  $("time-compare-toggle").addEventListener("click",() => setTimeComparison(!timeComparison));
  $("time-base").addEventListener("click",() => openEvent(timeComparison.base));
  $("time-phase").addEventListener("change",event => {
    const control = event.currentTarget;
    setTimeComparison(true,true,timeComparison.base,Number(control.value));
  });
  $("time-rebase").addEventListener("click",() => {
    setTimeComparison(true);
    $("time-compare-close").focus({preventScroll:true});
  });
  $("time-compare-close").addEventListener("click",() => {
    setTimeComparison(false);
    $("time-compare-toggle").focus();
  });
  $("tour-exit").addEventListener("click",exitTour);
  $("tour-next-chapter").addEventListener("click",() => startTour(chapterEvents[tourChapter+1][0],0,tourChapter+1));
  $("tour-previous").addEventListener("click",() => goRelative(-1));
  $("tour-next").addEventListener("click",() => goRelative(1,mode === "tour" && !tracks[event.id]));
  $("tour-play").addEventListener("click",() => {
    if (mode === "done" && tourChapter === null) openPrologue("tour");
    else if (mode === "done") startTour(tourItems()[0],0,tourChapter);
    else if (!tracks[event.id]) {
      if (event !== tourItems().at(-1)) goRelative(1,true);
      else {
        finishTour();
        updatePlayer();
      }
    } else if (audio.paused) play();
    else audio.pause();
  });
  for (const id of ["play","map-play"]) $(id).addEventListener("click", () => {
    if (mode === "done") {
      mode = "browse";
      tourChapter = null;
      refreshReader(false);
    }
    if (audio.paused || audio.ended) play();
    else audio.pause();
  });
  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) {
      if (timeComparison) setTimeComparison(false);
      cuePreview = false;
      sceneSeen = true;
      readingCaption = undefined;
      audio.currentTime = Number(progress.value);
    }
  });
  for (const [index,btn] of cueButtons.entries()) btn.addEventListener("click",() => {
    if (timeComparison) setTimeComparison(false);
    sceneSeen = true;
    cuePreview = audio.paused;
    const track = tracks[event.id];
    readingCaption = scrollReading && audio.paused ? captions.get(event.id).find(line => line.cue === index) : undefined;
    if (track) audio.currentTime = track.starts[index]/1000;
    else {
      cue = index;
      visuals.update(event,cue,0,null);
      renderCue();
      renderMap();
    }
    updatePlayer();
  });
  for (const type of ["loadedmetadata","timeupdate","play","pause","emptied","seeked"]) audio.addEventListener(type,updatePlayer);
  audio.addEventListener("ended", () => {
    const items = mode === "tour" ? tourItems() : visible;
    if ((mode === "tour" || continuous.checked) && event !== items.at(-1)) {
      goRelative(1,true);
      return;
    }
    if (mode === "tour") finishTour();
    updatePlayer();
  });
  audio.addEventListener("error", () => showAudioStatus("讲解文件暂时无法载入。上方可阅读讲解文字。"));
  window.addEventListener("pagehide",rememberPosition);

  function normalize(value) {
    return value.normalize("NFKC").toLowerCase()
      .replace(/公元\s*前/g,"前")
      .replace(/(^|[\s(])-\s*(?=\d)/g,"$1前")
      .replace(/前\s*(?=\d)/g,"前")
      .replace(/(\d)\s+(?=(万|年))/g,"$1");
  }

  function updateSearch() {
    const terms = normalize(searchField.value).split(/[\s·,。、:;—–/]+/).filter(Boolean);
    const filters = terms.map(term => {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
      // Require a complete number so a year like 770 cannot match 770000.
      return new RegExp(`${/^\d/.test(term) ? "(?<![\\d.])" : ""}${escaped}${/\d$/.test(term) ? "(?![\\d.])" : ""}`);
    });
    const matches = terms.length ? events.filter(item => {
      const text = normalize(`${item.title} ${item.place} ${item.displayDate} ${item.date} ${item.sourceDate ?? ""} ${item.summary} ${item.change} ${item.readingNote ?? ""} ${item.eraPeriod} ${chapters[item.chapter].name} ${topics[item.topic].name}`);
      return filters.every(filter => filter.test(text));
    }) : [];
    $("search-count").textContent = terms.length ? `找到 ${matches.length} 个节点` : "可按年代、地名或史事查找，也可组合关键词。";
    const items = matches.map(item => {
      const li = html("li");
      const btn = button(undefined,undefined,() => {
        topic = "all";
        visible = events;
        search.close();
        openEvent(item);
      });
      btn.append(html("strong",item.title),html("small",`${item.displayDate} · ${item.place}`));
      li.append(btn);
      return li;
    });
    $("search-results").replaceChildren(...items);
  }

  $("search-open").addEventListener("click", () => {
    search.showModal();
    updateSearch();
    searchField.focus();
  });
  $("search-close").addEventListener("click", () => search.close());
  searchField.addEventListener("input",updateSearch);
  searchField.addEventListener("keydown", event => {
    if (event.key === "Enter") $("search-results").querySelector("button")?.click();
  });
  $("method").addEventListener("toggle", () => {
    if ($("method").open && location.hash === "#method") $("method").scrollIntoView();
  });

  function loadHash() {
    if (location.hash === "#method") $("method").open = true;
    if (location.hash === "#timeline") eraIndex.open = true;
    if (!location.hash.startsWith("#event=")) return;
    const item = byId.get(location.hash.slice(7));
    if (!item) return;
    if (!visible.includes(item)) {
      topic = "all";
      visible = events;
    }
    select(item,{updateUrl:false});
  }

  window.addEventListener("hashchange",loadHash);
  loadHash();
  if (!event) select(byId.get("liangzhu"), {updateUrl:false});
  if (!location.hash || location.hash === "#map-prologue") prologue.open("preview",false);
})();
