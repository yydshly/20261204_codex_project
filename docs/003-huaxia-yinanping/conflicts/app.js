(() => {
  const byId = id => document.getElementById(id);
  const events = window.ConflictAtlas.events.sort((a, b) => a.start - b.start || a.end - b.end);
  const eventsById = new Map(events.map(event => [event.id, event]));
  const chains = window.ConflictAtlas.chains;
  const studies = window.ConflictAtlas.studies;
  const timelineStories = window.ConflictAtlas.guides.flatMap(guide => guide.stories);
  const types = {
    external: "对外战争", civil: "内战与起事", polity: "并立政权交战", mixed: "内外相连"
  };
  const { periodForYear } = window.ConflictAtlas;
  const periods = [{ id: "all", label: "全部时期" }, ...window.ConflictAtlas.periods];
  const chapterByEvent = {
    "qin-unification": ["qin-unification"], "han-xiongnu-wudi": ["han-hexi"], "red-cliffs": ["three-kingdoms"],
    "sui-chen": ["sui-reunion"], "tang-tubo-anxi": ["tang-west"], "jingkang-song-jin": ["song-jin"],
    "song-jin": ["song-jin"], "mongol-xia-jin": ["yuan-unification"], "song-yuan": ["yuan-unification"],
    "ming-founding-war": ["yuan-ming"], "ming-qing-transition": ["ming-qing"],
    "qing-dzungar-tarim": ["qing-northwest"], "second-opium-war": ["amur-frontier"],
    "first-sino-japanese-war": ["taiwan-penghu", [0, 1]], "taiwan-yiwei-handover-1895": ["taiwan-penghu", [0, 1]],
    "sino-japanese-war-1937": ["taiwan-penghu", [1, 2]],
    "chinese-civil-war-1946": ["strait-government"]
  };
  const eventList = byId("event-list");
  const query = byId("query");
  const dynasty = byId("dynasty");
  const type = byId("type");
  const region = byId("region");
  const change = byId("change");
  const previous = byId("previous");
  const next = byId("next");
  const eventPath = id => `#event/${id}`;
  const drawer = byId("event-drawer");
  const mapPanel = document.querySelector(".map-panel");
  let visible = [];
  let current;
  let period = "all";
  let chain = chains[0];
  let chapter;
  let yearIndex = 0;
  let mapMode = "theater";
  let eventBeforeDrawer;

  function setText(id, value) {
    byId(id).textContent = value;
  }

  function element(tag, content) {
    const node = document.createElement(tag);
    if (content !== undefined) node.textContent = content;
    return node;
  }

  function button(label, action) {
    const node = element("button", label);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }

  function formatYear(year) {
    return year < 0 ? `前${-year}年` : `${year}年`;
  }

  function searchText(event) {
    const controlText = event.control?.sites.flatMap(site => [site.name, site.before.holder, site.during?.holder, site.after.holder]) || [];
    const studyText = studies.filter(item => item.events.includes(event.id)).flatMap(item => [item.title,
      ...item.sites.flatMap(site => [site.name, ...site.records.map(record => record.date)])]);
    return [event.title, event.date, event.dynasty, types[event.type], event.region, event.summary, event.outcome, event.significance,
      ...event.people.flat(), ...event.sides, ...event.causes, ...event.stages.flat(),
      ...event.places.flatMap(place => [place.name, place.note]), ...controlText, ...studyText, ...Object.values(event.territory)]
      .join(" ").normalize("NFKC").toLocaleLowerCase("zh-CN");
  }

  function fillOptions(select, entries) {
    for (const [value, label] of entries) select.add(new Option(label, value));
  }

  function markSelected(index) {
    const active = eventList.children[index]?.firstElementChild;
    for (const item of eventList.children) {
      const link = item.firstElementChild;
      if (link === active) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    previous.disabled = index <= 0;
    next.disabled = index < 0 || index >= visible.length - 1;
    setText("position", index < 0 ? "—" : `${index + 1} / ${visible.length}`);
    if (!active) return;
    const scroll = eventList.getBoundingClientRect();
    const row = active.getBoundingClientRect();
    if (row.top < scroll.top || row.bottom > scroll.bottom) eventList.scrollTop += row.top - scroll.top - (scroll.height - row.height) / 2;
  }

  function setMapMode(mode) {
    const headings = { theater: "战场与要地", comparison: "战前战后对照", territory: "疆域年图" };
    for (const [panel, control] of [["theater", "theater-mode"], ["comparison", "compare-mode"], ["territory", "territory-mode"]]) {
      byId(panel).hidden = panel !== mode;
      byId(control).setAttribute("aria-pressed", panel === mode);
    }
    mapMode = mode;
    if (drawer.open) {
      const suffix = { theater: "", comparison: "/compare", territory: "/territory" }[mode];
      byId("drawer-full").href = `${eventPath(current.id)}${suffix}`;
    }
    byId("event-content").classList.toggle("comparing", mode === "comparison");
    setText("map-heading", headings[mode]);
    setText("map-region", mode === "comparison" ? `${current.region} · ${current.title}` : current.region);
    if (mode === "comparison") window.ConflictAtlas.drawComparison();
    if (mode === "territory") drawYear(yearIndex);
  }

  function drawYear(index) {
    yearIndex = index;
    byId("map-years").querySelectorAll("button").forEach((node, i) => node.setAttribute("aria-pressed", i === index));
    setText("territory-reading", `${chapter.maps[index].description} ${chapter.limits}`);
    window.drawTerritoryMap(chapter, index, byId("territory-map"), byId("territory-legend"));
  }

  function setMap(event) {
    const [chapterId, years] = chapterByEvent[event.id] || [];
    const match = window.TERRITORY_CHAPTERS.find(item => item.id === chapterId);
    chapter = match && { ...match, maps: years ? years.map(index => match.maps[index]) : match.maps, assetBase: "../geography/" };
    yearIndex = 0;
    byId("territory-mode").hidden = !chapter;
    byId("compare-mode").hidden = byId("comparison-jump").hidden = !event.control;
    const related = byId("territory-link");
    related.hidden = !chapter;
    if (chapter) {
      related.href = `../geography/index.html#chapter/${chapter.id}`;
      related.textContent = `打开疆域专题 · ${chapter.shortTitle} ↗`;
      byId("map-years").replaceChildren(...chapter.maps.map((map, i) => button(map.label, () => drawYear(i))));
    }
    window.ConflictAtlas.setComparison(event.control);
    setMapMode((mapMode === "comparison" && event.control) || (mapMode === "territory" && chapter) ? mapMode : "theater");
    window.ConflictAtlas.setPlaces(event.places);
  }

  function showRelated(event) {
    const ids = new Set([event.parent, ...events.filter(item => item.parent === event.id).map(item => item.id), ...(event.related || [])]);
    const related = [...ids].map(id => eventsById.get(id)).filter(Boolean);
    byId("related-events").hidden = !related.length;
    byId("related-list").replaceChildren(...related.map(item => {
      const li = element("li");
      const link = element("a", item.id === event.parent ? `返回全程 · ${item.title}` : item.title);
      link.href = eventPath(item.id);
      link.addEventListener("click", action => {
        if (action.ctrlKey || action.metaKey || action.altKey || action.shiftKey) return;
        requestAnimationFrame(() => byId("event-title").focus({ preventScroll: true }));
        byId("map-heading").scrollIntoView({ block: "start" });
      });
      li.append(link);
      return li;
    }));
  }

  function showStudyLinks(event) {
    const linked = studies.filter(item => item.events.includes(event.id));
    byId("event-study-links").replaceChildren(...linked.map(item => {
      const entry = element("li");
      const link = element("a", `分年核对 · ${item.title}`);
      link.href = `#study/${item.id}`;
      entry.append(link);
      return entry;
    }));
  }

  function showEvent(event) {
    if (/^#(?:event|chain)\//.test(location.hash)) document.title = `${event.title} · 华夏对抗史`;
    if (event === current) return;
    current = event;
    setText("event-date", event.date);
    setText("event-dynasty", event.dynasty);
    setText("event-type", types[event.type]);
    setText("event-title", event.title);
    setText("event-summary", event.summary);
    const storyLinks = byId("event-story-links");
    const linkedStories = timelineStories.filter(story => story.events.includes(event.id));
    storyLinks.hidden = !linkedStories.length;
    storyLinks.replaceChildren(...linkedStories.map(story => {
      const item = element("li");
      const link = element("a", `回到时间线 · ${story.title}`);
      link.href = `#story/${story.id}`;
      item.append(link);
      return item;
    }));
    setText("outcome", event.outcome);
    setText("change-kind", event.territory.kind);
    setText("before", event.territory.before);
    setText("after", event.territory.after);
    setText("significance", event.significance);
    setText("limits", event.limits);
    byId("sides").replaceChildren(...event.sides.map(side => element("li", side)));
    byId("causes").replaceChildren(...event.causes.map(cause => element("li", cause)));
    byId("stages").replaceChildren(...event.stages.map(([date, title, detail]) => {
      const item = element("li");
      const body = element("div");
      body.append(element("strong", title), element("p", detail));
      const stageDate = element("span", date);
      stageDate.className = "stage-date";
      item.append(stageDate, body);
      return item;
    }));
    byId("people").replaceChildren(...event.people.map(([name, role]) => {
      const pair = element("div");
      pair.append(element("dt", name), element("dd", role));
      return pair;
    }));
    const personLinks = byId("event-person-links");
    const linkedPeople = window.ConflictAtlas.people.filter(person => person.events.includes(event.id));
    personLinks.hidden = !linkedPeople.length;
    personLinks.replaceChildren(...linkedPeople.map(person => {
      const item = element("li");
      const link = element("a", `读${person.name}的故事`);
      link.href = `#person/${person.id}`;
      item.append(link);
      return item;
    }));
    const sources = new Map([...event.sources, ...(event.control?.sources || [])].map(([title, url]) => [url, title]));
    byId("sources").replaceChildren(...Array.from(sources, ([url, title]) => {
      const item = element("li");
      const link = element("a", title);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      item.append(link);
      return item;
    }));
    showRelated(event);
    showStudyLinks(event);
    setMap(event);
  }

  const searchable = events.map(event => ({ event, text: searchText(event), period: periodForYear(event.start).id }));

  function inScope(row) {
    return row.event.start >= chain.start && row.event.start <= chain.end && (period === "all" || row.period === period);
  }

  function updateDynasties() {
    const active = dynasty.value;
    const options = new Set(searchable.filter(inScope).map(row => row.event.dynasty));
    dynasty.replaceChildren(new Option("全部朝代", ""));
    fillOptions(dynasty, [...options].map(name => [name, name]));
    if (options.has(active)) dynasty.value = active;
  }

  function refresh(preferredId, updateHash = false) {
    const terms = query.value.trim().normalize("NFKC").toLocaleLowerCase("zh-CN").split(/\s+/).filter(Boolean);
    byId("reset-filters").hidden = !(terms.length || chain.id !== "all" || period !== "all" || dynasty.value || type.value || region.value || change.value);
    byId("periods").querySelectorAll("button").forEach(node => node.setAttribute("aria-pressed", node.value === period));
    byId("theater-chains").querySelectorAll("button").forEach(node => node.setAttribute("aria-pressed", node.value === chain.id));
    visible = searchable.filter(row => inScope(row) &&
      (!dynasty.value || dynasty.value === row.event.dynasty) && (!type.value || type.value === row.event.type) && (!region.value || region.value === row.event.region) &&
      (!change.value || change.value === row.event.territory.kind) && terms.every(term => row.text.includes(term)))
      .map(row => row.event);
    setText("result-count", `${visible.length} 条`);
    byId("event-content").hidden = !visible.length;
    byId("empty").hidden = !!visible.length;
    eventList.replaceChildren(...visible.map(event => {
      const item = element("li");
      const link = element("a");
      link.href = eventPath(event.id);
      const eventYear = element("span", event.date);
      eventYear.className = "event-year";
      link.append(eventYear, element("strong", event.title));
      item.append(link);
      return item;
    }));
    if (!visible.length) {
      markSelected(-1);
      return;
    }
    let index = visible.findIndex(event => event.id === preferredId);
    if (index < 0) index = 0;
    const event = visible[index];
    if (updateHash && location.hash !== eventPath(event.id)) history.replaceState(null, "", eventPath(event.id));
    showEvent(event);
    markSelected(index);
  }

  function followHash() {
    const [, drawerId, drawerView] = location.hash.match(/^#drawer\/event\/([^/]+)(?:\/(compare|territory))?$/) || [];
    if (drawerId && eventsById.has(drawerId)) {
      openDrawer(eventsById.get(drawerId), drawerView);
      return;
    }
    const [, id, view] = location.hash.split("/");
    const archiveEvent = location.hash.startsWith("#event/") && eventsById.has(id);
    if (drawer.open) leaveDrawer(!archiveEvent);
    if (location.hash.startsWith("#chain/")) {
      const match = chains.find(item => item.id === location.hash.slice(7));
      if (match) {
        resetFilters(match.featured, false, match);
        if (match.id !== "all" && current?.control) setMapMode("comparison");
        return;
      }
      resetFilters("song-jin");
      return;
    }
    if (!archiveEvent) return;
    const index = visible.findIndex(event => event.id === id);
    if (index >= 0) {
      showEvent(visible[index]);
      markSelected(index);
    } else resetFilters(id);
    const mode = mapModeForRoute(view);
    if (view) {
      if (mode !== mapMode) setMapMode(mode);
      const hash = location.hash;
      requestAnimationFrame(() => {
        if (location.hash !== hash) return;
        byId("map-heading").scrollIntoView({ block: "start" });
      });
    }
  }

  function mapModeForRoute(view) {
    if (view === "compare" && current.control) return "comparison";
    if (view === "territory" && chapter) return "territory";
    return "theater";
  }

  function openDrawer(event, view) {
    if (!drawer.open) {
      eventBeforeDrawer = { event: current, mode: mapMode, year: yearIndex };
      byId("drawer-map").append(mapPanel);
      drawer.showModal();
    }
    showEvent(event);
    setText("drawer-title", event.title);
    setText("drawer-date", event.date);
    setText("drawer-summary", event.summary);
    setMapMode(mapModeForRoute(view));
    drawer.scrollTop = 0;
  }

  function leaveDrawer(restorePrevious = true) {
    const origin = window.ConflictAtlas.drawerReturn;
    const previousMap = eventBeforeDrawer;
    drawer.close();
    byId("event-content").prepend(mapPanel);
    delete window.ConflictAtlas.drawerReturn;
    eventBeforeDrawer = undefined;
    if (restorePrevious && previousMap?.event) {
      showEvent(previousMap.event);
      setMapMode(previousMap.mode);
      if (previousMap.mode === "territory") drawYear(previousMap.year);
    }
    if (origin?.hash === location.hash) {
      requestAnimationFrame(() => {
        origin.link.focus({ preventScroll: true });
        window.scrollTo({ top: origin.top, behavior: "instant" });
      });
    }
  }

  function closeDrawer() {
    if (window.ConflictAtlas.drawerReturn) history.back();
    else location.hash = "#timeline";
  }

  function resetFilters(id = current?.id, updateHash = false, selectedChain = chains[0]) {
    query.value = dynasty.value = type.value = region.value = change.value = "";
    period = "all";
    chain = selectedChain;
    updateDynasties();
    refresh(id, updateHash);
  }

  byId("theater-chains").append(...chains.map(item => {
    const node = button(item.label, () => {
      const hash = `#chain/${item.id}`;
      if (location.hash === hash) followHash();
      else location.hash = hash;
    });
    node.value = item.id;
    return node;
  }));

  byId("periods").append(...periods.map(({ id, label }) => {
    const node = button(label, () => {
      period = id;
      updateDynasties();
      refresh(current?.id, true);
    });
    node.value = id;
    return node;
  }));
  fillOptions(type, Object.entries(types));
  fillOptions(region, [...new Set(events.map(event => event.region))].sort((a, b) => a.localeCompare(b, "zh-CN")).map(item => [item, item]));
  fillOptions(change, [...new Set(events.map(event => event.territory.kind))].map(item => [item, item]));
  updateDynasties();
  setText("event-total", events.length);
  const placeNames = events.flatMap(event => [...event.places, ...(event.control?.sites || [])].map(place => place.name));
  setText("place-total", new Set([...placeNames, ...studies.flatMap(item => item.sites.map(site => site.name))]).size);
  if (events.length) setText("period-range", `${events[0].date.startsWith("约") ? "约" : ""}${formatYear(events[0].start)}—${formatYear(Math.max(...events.map(event => event.end)))}`);

  byId("reset-filters").addEventListener("click", () => {
    resetFilters(current?.id, true);
    query.focus();
  });
  query.addEventListener("input", () => refresh(current?.id, true));
  for (const input of [dynasty, type, region, change]) input.addEventListener("change", () => refresh(current?.id, true));
  query.form.addEventListener("submit", event => event.preventDefault());
  previous.addEventListener("click", () => { location.hash = eventPath(visible[visible.indexOf(current) - 1].id); });
  next.addEventListener("click", () => { location.hash = eventPath(visible[visible.indexOf(current) + 1].id); });
  byId("theater-mode").addEventListener("click", () => setMapMode("theater"));
  byId("compare-mode").addEventListener("click", () => setMapMode("comparison"));
  byId("territory-mode").addEventListener("click", () => setMapMode("territory"));
  byId("comparison-jump").addEventListener("click", () => {
    setMapMode("comparison");
    byId("compare-mode").focus({ preventScroll: true });
    byId("map-heading").scrollIntoView({ block: "start" });
  });
  byId("territory-jump").addEventListener("click", event => {
    event.preventDefault();
    byId("territory-change").focus({ preventScroll: true });
    byId("territory-change").scrollIntoView({ block: "start" });
  });
  byId("guide-stream").addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[href^="#event/"]');
    if (!link) return;
    event.preventDefault();
    window.ConflictAtlas.drawerReturn = { hash: location.hash, link, top: window.scrollY };
    location.hash = `#drawer/${link.hash.slice(1)}`;
  });
  byId("drawer-close").addEventListener("click", closeDrawer);
  drawer.addEventListener("cancel", event => {
    event.preventDefault();
    closeDrawer();
  });
  drawer.addEventListener("click", event => {
    if (event.target !== drawer) return;
    const rect = drawer.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) closeDrawer();
  });
  window.addEventListener("hashchange", followHash);
  refresh("song-jin");
  followHash();
})();
