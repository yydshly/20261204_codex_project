(() => {
  "use strict";

  const byId = (id) => document.getElementById(id);
  const eventList = byId("events-list");

  function node(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function button(className, text, onClick) {
    const control = node("button", className, text);
    control.type = "button";
    control.addEventListener("click", onClick);
    return control;
  }

  const data = window.disasterTimeline;
  if (!data) {
    eventList.append(node("p", "empty-state", "暂时无法读取时间线资料。"));
    return;
  }

  const { eras, hazards, events, stages } = data;
  const tracks = window.disasterReadingTracks || [];
  const eraById = new Map(eras.map((era) => [era.id, era]));
  const eventsById = new Map(events.map((event) => [event.id, event]));
  const geoZones = new Map((window.disasterGeoZones || []).map((zone) => {
    const cases = zone.cases.map((id) => eventsById.get(id)).filter(Boolean);
    return [zone.id, {
      ...zone,
      eventIds: new Set(cases.map((event) => event.id)),
      hasExtensions: cases.some((event) => !isMainline(event))
    }];
  }));
  const disasterChains = new Map((window.disasterChains || []).map((chain) => {
    const cases = chain.nodes.flatMap((stage) => stage.cases.map((id) => eventsById.get(id))).filter(Boolean);
    return [chain.id, {
      ...chain,
      eventIds: new Set(cases.map((event) => event.id)),
      hasExtensions: cases.some((event) => !isMainline(event))
    }];
  }));
  const series = new Map((window.disasterTimelineSeries || []).map((sequence) => [
    sequence.id, { ...sequence, eventIds: new Set(sequence.steps.map((step) => step.event)) }
  ]));
  const places = new Map((window.disasterTimelinePlaces || []).map((place) => {
    const eventIds = new Set(place.cases);
    return [place.id, { ...place, eventIds, cases: events.filter((event) => eventIds.has(event.id)) }];
  }));
  function indexScopesByEvent(scopes) {
    const index = new Map();
    for (const scope of scopes.values()) {
      for (const id of scope.eventIds) {
        const entries = index.get(id) || [];
        entries.push(scope);
        index.set(id, entries);
      }
    }
    return index;
  }
  const placesByEvent = indexScopesByEvent(places);
  const geoZonesByEvent = indexScopesByEvent(geoZones);
  const chainsByEvent = indexScopesByEvent(disasterChains);
  const eventPaths = new Map();
  for (const sequence of series.values()) {
    sequence.steps.forEach((step, index) => {
      const paths = eventPaths.get(step.event) || [];
      paths.push({
        sequence,
        previous: sequence.steps[index - 1],
        next: sequence.steps[index + 1],
        related: sequence.steps.find((other) => other.event === step.related)
      });
      eventPaths.set(step.event, paths);
    });
  }
  const sitesByEvent = new Map((window.disasterWaterSites || []).map((site) => [site.event, site]));
  const temperatureTopic = { id: "heat-cold", title: "热浪与寒潮", includes: ["heat", "cold"] };
  const topicsById = new Map([...hazards, temperatureTopic].map((topic) => [topic.id, topic]));
  const distributionTopics = [
    { id: "flood", title: "洪涝" },
    { id: "drought", title: "干旱" },
    { id: "quake", title: "地震" },
    { id: "storm", title: "气旋与风暴潮" },
    { id: "landslide", title: "滑坡与泥石流" },
    { id: "fire", title: "火灾与山火" },
    { id: "volcano", title: "火山" },
    temperatureTopic
  ];
  const domains = new Map((window.disasterOverview || []).map((domain) => {
    const topics = new Set(domain.topics || []);
    const related = new Set([...(domain.related || []), ...domain.branches.flatMap((branch) => branch.cases)]);
    const excluded = new Set(domain.excluded || []);
    const eventIds = new Set(events.filter((event) =>
      !excluded.has(event.id) && (related.has(event.id) || event.hazards.some((topic) => topics.has(topic)))
    ).map((event) => event.id));
    const branches = domain.branches.map((branch) => {
      const ids = new Set(branch.cases);
      const cases = events.filter((event) => ids.has(event.id));
      return { ...branch, cases, eventIds: new Set(cases.map((event) => event.id)) };
    });
    return [domain.id, { ...domain, branches, eventIds }];
  }));
  const chapterArt = {
    foundations: ["seawall", "潮滩旁的石砌海塘"],
    relief: ["survey", "近代街区的震害调查"],
    infrastructure: ["barrier", "河口的可动防潮闸"],
    "risk-governance": ["warning", "海岸气象雷达站"],
    current: ["recovery", "高原河谷的重建住区"]
  };
  const search = byId("search");
  const tools = byId("research-tools");
  const toggleTools = byId("toggle-tools");
  const eraNav = byId("era-nav");
  const eraSelect = byId("era-select");
  const mainlineMode = byId("mode-natural");
  const allEntriesMode = byId("mode-all");
  const hazardNav = byId("hazard-nav");
  const distributionEras = byId("distribution-eras");
  const distributionHazards = byId("distribution-hazards");
  const clearFilters = byId("clear-filters");
  const clearOverview = byId("clear-overview");
  const geoGrid = byId("geo-grid");
  const chainNav = byId("chain-nav");
  const chainDetail = byId("chain-detail");
  const seriesNav = byId("series-nav");
  const seriesNote = byId("series-note");
  const placeDirectory = byId("place-directory");
  const placeGrid = byId("place-grid");
  const placeProfile = byId("place-profile");
  const trackNav = byId("track-nav");
  const trackDetail = byId("track-detail");
  const engineeringTabList = byId("engineering-tabs");
  const engineeringTabs = Array.from(engineeringTabList.children);
  const engineeringPanels = new Map(engineeringTabs.map((tab) => [tab.getAttribute("aria-controls"), tab]));
  const stageNav = byId("stage-nav");
  const stageDetail = byId("stage-detail");
  const sourcesDialog = byId("sources-dialog");
  const sourceSearch = byId("source-search");
  const sourceList = byId("source-list");
  const eraLinks = new Map();
  const hazardButtons = new Map();
  let activeScope = null;
  let activeTopic = "";
  let includeExtensions = false;
  let openedExtension = false;
  let visibleChapters = [];
  let scrollPending = false;

  const normalize = (text) => text.normalize("NFKC").toLocaleLowerCase("zh-CN").trim();
  const tokenize = (text) => normalize(text).split(/\s+/).filter(Boolean);
  const searchIndex = new Map(events.map((event) => [event.id, normalize([
    event.title, event.date, event.place, event.year, event.naturalCause, event.problem, event.response, event.outcome, event.limits,
    eraById.get(event.era)?.title,
    ...event.hazards.flatMap((id) => {
      const topic = topicsById.get(id);
      return topic ? [topic.title, ...(topic.aliases || [])] : [];
    }),
    ...event.sources.map((source) => source.title)
  ].join(" "))]));

  function eventId(event) {
    return "event/" + event.id;
  }

  function eraId(era) {
    return "era-" + era.id;
  }

  function isMainline(event) {
    return event.category === "natural" || event.category === "compound";
  }

  function showingAllEntries() {
    return includeExtensions || openedExtension;
  }

  function sourceLink(source) {
    try {
      const url = new URL(source.url);
      if (url.protocol !== "https:" && url.protocol !== "http:") return node("span", "", source.title);
      const link = node("a", "", source.title);
      link.href = url.href;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      return link;
    } catch {
      return node("span", "", source.title);
    }
  }

  function sourceLinks(sources) {
    const list = node("ul", "detail-links");
    for (const source of sources) {
      const item = node("li");
      item.append(sourceLink(source));
      list.append(item);
    }
    return list;
  }

  function eventTools(event) {
    const actions = node("div", "event-tools");
    const evidence = node("details", "event-sources");
    evidence.append(node("summary", "", "史料与出处（" + event.sources.length + "）"), sourceLinks(event.sources));

    const status = node("span", "copy-status");
    status.setAttribute("role", "status");
    const address = node("input", "event-copy-url");
    address.type = "text";
    address.readOnly = true;
    address.hidden = true;
    address.setAttribute("aria-label", "该事件的页面地址");
    const copy = button("copy-event", "复制链接", async () => {
      const url = new URL("#" + eventId(event), location.href).href;
      try {
        await navigator.clipboard.writeText(url);
        status.textContent = "已复制";
        address.hidden = true;
      } catch {
        address.value = url;
        address.hidden = false;
        status.textContent = "链接已选中，可手动复制。";
        address.focus();
        address.select();
      }
    });

    actions.append(evidence);
    if (sitesByEvent.has(event.id)) {
      actions.append(linkTo("water-site/" + event.id, "查现址与价值", "event-water-site"));
    }
    for (const place of placesByEvent.get(event.id) || []) {
      if (place !== activeScope) {
        actions.append(linkTo("place/" + place.id, place.title + "沿革", "event-place-link"));
      }
    }
    actions.append(copy, status, address);
    const perspectives = node("nav", "event-perspectives");
    for (const [kind, label, scopes] of [
      ["geo", "地理带", geoZonesByEvent.get(event.id)],
      ["chain", "灾害链", chainsByEvent.get(event.id)]
    ]) {
      for (const scope of scopes || []) {
        const link = linkTo(kind + "/" + scope.id, scope.title, "event-perspective-link");
        link.prepend(node("span", "event-perspective-kind", label));
        if (scope === activeScope) link.setAttribute("aria-current", "true");
        perspectives.append(link);
      }
    }
    if (event.relatedReading) {
      const link = node("a", "event-perspective-link", event.relatedReading.label);
      link.href = event.relatedReading.href;
      link.prepend(node("span", "event-perspective-kind", "华夏兴衰更替"));
      perspectives.append(link);
    }
    if (perspectives.childElementCount) {
      perspectives.setAttribute("aria-label", "关联阅读");
      actions.append(perspectives);
    }
    return actions;
  }

  function renderEvent(event) {
    const item = node("li", "event-item");
    const article = node("article", "history-event");
    article.id = eventId(event);
    article.tabIndex = -1;
    const title = node("h4", "event-title", event.title);
    title.id = "title-" + event.id;
    article.setAttribute("aria-labelledby", title.id);

    const date = node("div", "event-when");
    const dateText = node("p", "event-date");
    const dateParts = event.date.split("—");
    for (const [index, part] of dateParts.entries()) {
      if (index) dateText.append(node("wbr"));
      dateText.append(node("span", "date-segment", part + (index < dateParts.length - 1 ? "—" : "")));
    }
    date.append(dateText, node("p", "event-place", event.place));
    const content = node("div", "event-content");
    const topics = event.hazards.map((id) => topicsById.get(id)?.title).filter(Boolean).join(" · ");
    content.append(title, node("p", "event-topics", topics));

    const account = node("dl", "event-account");
    const parts = [
      ["自然成因", event.naturalCause, "natural-cause"],
      ["当时的问题", event.problem, "problem"],
      ["如何应对", event.response, "response"],
      ["结果与影响", event.outcome, "outcome"],
      ["代价与局限", event.limits, "limits"]
    ];
    for (const [label, text, part] of parts) {
      if (!text) continue;
      const group = node("div", "event-part event-" + part);
      group.append(node("dt", "", label), node("dd", "", text));
      account.append(group);
    }

    content.append(account);
    const place = activePlace();
    if (place) {
      const index = place.cases.indexOf(event);
      const steps = [place.cases[index - 1], place.cases[index + 1]].map((match) =>
        match && { event: match.id, label: match.title });
      content.append(eventNeighbors(place.title, "place/" + place.id, ...steps));
    } else {
      for (const path of eventPaths.get(event.id) || []) {
        content.append(eventNeighbors(path.sequence.title, "series/" + path.sequence.id, path.previous, path.next, path.related));
      }
    }
    content.append(eventTools(event));
    article.append(date, content);
    item.append(article);
    return item;
  }

  function linkTo(targetId, text, className) {
    const link = node("a", className, text);
    link.href = "#" + targetId;
    link.addEventListener("click", (event) => {
      if (event.ctrlKey || event.altKey || event.shiftKey || event.metaKey) return;
      event.preventDefault();
      if (sourcesDialog.open) sourcesDialog.close();
      moveTo(targetId);
    });
    return link;
  }

  function eventNeighbors(title, fragment, previous, next, related) {
    const neighbors = node("nav", "event-sequence");
    neighbors.setAttribute("aria-label", title + "的前后节点");
    neighbors.append(linkTo(fragment, title, "event-sequence-name"));
    for (const [label, step] of [["前一节点", previous], ["后一节点", next], ["对读", related]]) {
      if (!step) continue;
      const link = linkTo("event/" + step.event, step.label, "event-sequence-link");
      link.prepend(node("span", "", label));
      neighbors.append(link);
    }
    return neighbors;
  }

  function activePlace() {
    const place = places.get(activeScope?.id);
    return place === activeScope ? place : null;
  }

  function activeGeoZone() {
    const zone = geoZones.get(activeScope?.id);
    return zone === activeScope ? zone : null;
  }

  function activeDisasterChain() {
    const chain = disasterChains.get(activeScope?.id);
    return chain === activeScope ? chain : null;
  }

  function renderPlace(place, firstEvent) {
    for (const link of placeGrid.children) {
      if (link.hash === "#place/" + place?.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    placeProfile.hidden = !place;
    if (!place) return;

    byId("place-title").textContent = place.title;
    const details = byId("place-details");
    details.replaceChildren();
    for (const [label, text] of [["为什么反复发生", place.problem], ["办法怎么变", place.response], ["后来怎样", place.outcome], ["还缺的记录", place.gap]]) {
      const row = node("div");
      row.append(node("dt", "", label), node("dd", "", text));
      details.append(row);
    }
    const start = byId("place-start");
    start.replaceChildren();
    if (firstEvent) {
      start.append(linkTo(eventId(firstEvent), "从" + firstEvent.date + "读起 ↓", ""));
    }
  }

  function buildWaterSites() {
    const controls = byId("water-site-filters");
    const list = byId("water-site-list");
    const count = byId("water-site-count");
    const states = new Map([
      ["", "全部"],
      ["operating", "仍在运行"],
      ["adapted", "修复或转用"],
      ["remains", "遗存可辨"]
    ]);
    const buttons = new Map();
    const cards = [];
    for (const event of events) {
      const site = sitesByEvent.get(event.id);
      if (!site) continue;

      const card = node("article", "water-site-card");
      card.id = "water-site/" + event.id;
      card.tabIndex = -1;
      card.dataset.state = site.state;
      const header = node("header", "water-site-header");
      const metadata = node("div", "water-site-meta");
      metadata.append(node("span", "water-site-state", states.get(site.state)), node("span", "water-site-date", event.date));
      header.append(metadata, node("h4", "", site.name));

      const details = node("dl", "water-site-details");
      for (const [label, description] of [
        ["今天的位置", site.location],
        ["现存与使用", site.remains],
        ["今天的价值", site.value]
      ]) {
        const row = node("div");
        row.append(node("dt", "", label), node("dd", "", description));
        details.append(row);
      }

      const links = node("footer", "water-case-links");
      const historyLink = linkTo(eventId(event), "看治理经过与史料");
      historyLink.setAttribute("aria-label", "看" + site.name + "的治理经过与史料");
      links.append(historyLink);
      if (site.source) links.append(sourceLink(site.source));
      card.append(header, details, links);
      const related = eventsById.get(site.related);
      if (related) {
        links.append(linkTo(eventId(related), "对读 " + related.title, "water-site-related"));
      }
      list.append(card);
      cards.push(card);
    }

    function filterSites(state) {
      let visibleCount = 0;
      for (const card of cards) {
        card.hidden = Boolean(state && card.dataset.state !== state);
        if (!card.hidden) visibleCount++;
      }
      for (const [key, control] of buttons) {
        control.setAttribute("aria-pressed", String(key === state));
      }
      count.textContent = "显示 " + visibleCount + " 处／共 " + cards.length + " 处";
    }

    for (const [state, label] of states) {
      const control = button("filter-button", label, () => filterSites(state));
      buttons.set(state, control);
      controls.append(control);
    }
    filterSites("");
  }

  function chapter(era, eraEvents, next, filtered) {
    const section = node("section", "era-block");
    section.id = eraId(era);
    section.tabIndex = -1;
    const heading = node("header", filtered ? "era-heading era-heading-compact" : "era-heading");
    const copy = node("div", "era-copy");
    const title = node("h3", "", era.title);
    title.id = section.id + "-title";
    section.setAttribute("aria-labelledby", title.id);
    copy.append(node("p", "chapter-range", era.range), title);
    if (!filtered) copy.append(node("p", "chapter-summary", era.summary));
    heading.append(copy);
    const illustration = chapterArt[era.id];
    if (illustration && !filtered) {
      const [file, caption] = illustration;
      const figure = node("figure", "chapter-plate");
      const img = node("img");
      img.src = "assets/chapter-" + file + ".webp";
      img.alt = "";
      img.width = 1024;
      img.height = 512;
      img.loading = "lazy";
      img.decoding = "async";
      const legend = node("figcaption", "", caption);
      legend.append(node("span", "", "AI 示意"));
      figure.append(img, legend);
      heading.append(figure);
    }
    const list = node("ol", "event-list");
    list.append(...eraEvents.map(renderEvent));
    section.append(heading, list);
    if (!filtered && next && era.transition) {
      const transition = node("div", "chapter-transition");
      transition.append(node("p", "", era.transition), linkTo(eraId(next), "接着读 " + next.title + " ↓", "next-chapter"));
      section.append(transition);
    }
    return section;
  }

  function matchesTopic(event, id) {
    const combined = topicsById.get(id)?.includes;
    return combined ? combined.some((topic) => event.hazards.includes(topic)) : event.hazards.includes(id);
  }

  function distributionRow(control, label, count, total) {
    const item = node("li");
    const namespace = "http://www.w3.org/2000/svg";
    const bar = document.createElementNS(namespace, "svg");
    bar.setAttribute("viewBox", "0 0 100 6");
    bar.setAttribute("preserveAspectRatio", "none");
    bar.setAttribute("aria-hidden", "true");
    bar.setAttribute("focusable", "false");
    const track = document.createElementNS(namespace, "rect");
    track.setAttribute("width", "100");
    track.setAttribute("height", "6");
    const fill = track.cloneNode();
    fill.setAttribute("width", total ? String(100 * count / total) : "0");
    fill.setAttribute("class", "distribution-fill");
    bar.append(track, fill);
    control.append(node("span", "distribution-label", label), bar, node("span", "distribution-count", count));
    item.append(control);
    return item;
  }

  function renderDistribution(matches, byEra) {
    distributionEras.replaceChildren(...eras.map((era) => {
      const count = byEra.get(era.id).length;
      const link = linkTo(eraId(era), "", "distribution-row");
      link.setAttribute("aria-label", "跳到" + era.title + "，当前 " + count + " 条");
      return distributionRow(link, era.title, count, matches.length);
    }));

    const ranked = distributionTopics.map((topic) => ({
      ...topic, count: matches.filter((event) => matchesTopic(event, topic.id)).length
    })).sort((a, b) => b.count - a.count);
    const max = ranked[0]?.count || 0;
    distributionHazards.replaceChildren(...ranked.map(({ id, title, count }) => {
      const buttonId = "distribution-topic-" + id;
      const control = button("distribution-row", "", () => {
        selectTopic(activeTopic === id ? "" : id);
        byId(buttonId).focus({ preventScroll: true });
      });
      control.id = buttonId;
      control.setAttribute("aria-label", title + "，当前 " + count + " 条");
      control.setAttribute("aria-pressed", String(activeTopic === id));
      return distributionRow(control, title, count, max);
    }));
  }

  function renderTimeline() {
    const terms = tokenize(search.value);
    const filtered = Boolean(activeScope || activeTopic || terms.length);
    const allEntries = showingAllEntries();
    const inScope = events.filter((event) =>
      (allEntries || isMainline(event)) && (!activeScope || activeScope.eventIds.has(event.id))
    );
    const matches = inScope.filter((event) =>
      (!activeTopic || matchesTopic(event, activeTopic)) &&
      terms.every((term) => searchIndex.get(event.id).includes(term))
    );

    mainlineMode.setAttribute("aria-pressed", String(!allEntries));
    allEntriesMode.setAttribute("aria-pressed", String(allEntries));
    for (const [id, control] of hazardButtons) control.setAttribute("aria-pressed", id === activeTopic);
    clearFilters.hidden = !filtered;
    clearOverview.hidden = !activeScope;
    const zone = activeGeoZone();
    const chain = activeDisasterChain();
    clearOverview.textContent = chain ? "退出灾害链筛选" : zone ? "退出地理带筛选" : "退出专题筛选";
    for (const link of geoGrid.querySelectorAll(".geo-card")) {
      if (link.hash === "#geo/" + zone?.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    toggleTools.classList.toggle("has-filters", filtered);

    const activeSeries = activeScope && series.get(activeScope.id) === activeScope ? activeScope : null;
    const place = activePlace();
    renderPlace(place, matches[0]);
    for (const link of seriesNav.children) {
      if (link.hash === "#series/" + activeSeries?.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    seriesNote.textContent = activeSeries?.summary || "";
    seriesNote.hidden = !activeSeries;

    const byEra = new Map(eras.map((era) => [era.id, matches.filter((event) => event.era === era.id)]));
    renderDistribution(matches, byEra);
    visibleChapters = [];
    for (const [index, era] of eras.entries()) {
      const eraEvents = byEra.get(era.id);
      eraLinks.get(eraId(era)).querySelector(".era-count").textContent = eraEvents.length + " 条";
      eraSelect.options[index + 1].textContent = (era.compactRange || era.range) + " · " + eraEvents.length + " 条";
      if (eraEvents.length) visibleChapters.push(chapter(era, eraEvents, eras[index + 1], filtered));
    }
    const matchCount = matches.length === inScope.length ? matches.length : matches.length + " / " + inScope.length;
    const filterName = [activeScope?.title, topicsById.get(activeTopic)?.title].filter(Boolean).join(" · ");
    byId("result-count").textContent = filtered
      ? (filterName ? filterName + " · " : "") + "按年代显示 " + matchCount + " 个节点"
      : visibleChapters.length + " 个时期 · " + matches.length + " 个历史节点";
    if (visibleChapters.length) {
      eventList.replaceChildren(...visibleChapters);
    } else {
      const hint = allEntries ? "可以换一个关键词或清除筛选。" : "可以调整筛选，或切换到全部条目与延伸专题。";
      eventList.replaceChildren(node("p", "empty-state", "当前没有相关事件。" + hint));
    }
    updateActiveEra();
  }

  function resetFilters({ keepScope = false } = {}) {
    if (!keepScope) activeScope = null;
    activeTopic = "";
    search.value = "";
    renderTimeline();
  }

  function setTools(open) {
    tools.hidden = !open;
    toggleTools.setAttribute("aria-expanded", open);
    if (open) search.focus();
  }

  function selectTopic(id) {
    activeTopic = id;
    renderTimeline();
  }

  function buildNavigation() {
    for (const place of places.values()) {
      const link = linkTo("place/" + place.id, "", "place-link");
      link.append(node("strong", "", place.title), node("span", "", place.concern));
      placeGrid.append(link);
    }
    for (const sequence of series.values()) {
      seriesNav.append(linkTo("series/" + sequence.id, sequence.title, "series-link"));
    }
    eraSelect.append(new Option("选择历史时期", ""));
    for (const era of eras) {
      const id = eraId(era);
      const link = linkTo(id, "", "era-link");
      const range = node("span", "era-range");
      range.append(node("span", "", era.range), node("span", "era-count"));
      link.append(range, node("span", "era-name", era.title));
      eraLinks.set(id, link);
      eraNav.append(link);
      eraSelect.append(new Option(era.compactRange || era.range, id));
    }

    for (const topic of [{ id: "", title: "全部主题" }, ...hazards, temperatureTopic]) {
      const control = button("filter-button", topic.title, () => selectTopic(topic.id));
      hazardButtons.set(topic.id, control);
      hazardNav.append(control);
    }
  }

  function updateActiveEra() {
    const readingLine = Math.min(window.innerHeight * 0.25, 145);
    let current = visibleChapters[0];
    for (const section of visibleChapters) {
      if (section.getBoundingClientRect().top > readingLine) break;
      current = section;
    }

    for (const [id, link] of eraLinks) {
      if (id === current?.id) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    eraSelect.value = current?.id || "";
  }

  function selectEngineeringPanel(id) {
    for (const [panelId, tab] of engineeringPanels) {
      const selected = panelId === id;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      byId(panelId).hidden = !selected;
    }
  }

  function setFragment(id) {
    if (location.hash === "#" + id) return;
    try {
      history.pushState(null, "", "#" + id);
    } catch {
      location.hash = "#" + id;
    }
  }

  function buildEngineeringTabs() {
    function activate(tab) {
      const id = tab.getAttribute("aria-controls");
      selectEngineeringPanel(id);
      setFragment(id);
      tab.focus({ preventScroll: true });
    }
    selectEngineeringPanel(engineeringPanels.keys().next().value);
    engineeringTabList.hidden = false;
    for (const [index, tab] of engineeringTabs.entries()) {
      tab.addEventListener("click", () => activate(tab));
      tab.addEventListener("keydown", (event) => {
        const count = engineeringTabs.length;
        const targetIndices = {
          ArrowRight: (index + 1) % count,
          ArrowLeft: (index + count - 1) % count,
          Home: 0,
          End: count - 1
        };
        if (!Object.hasOwn(targetIndices, event.key)) return;
        event.preventDefault();
        activate(engineeringTabs[targetIndices[event.key]]);
      });
    }
  }

  function sectionTarget(id) {
    const target = byId(id);
    const panel = target?.closest(".engineering-panel");
    if (panel) selectEngineeringPanel(panel.id);
    if (target?.classList.contains("water-site-card") && target.hidden) {
      byId("water-site-filters").querySelector("button").click();
    }
    if (target) return target;
    if (!id.startsWith("event/") && !id.startsWith("era-")) return undefined;

    if (activeScope || activeTopic || search.value.trim()) {
      resetFilters({ keepScope: id.startsWith("event/") && activeScope?.eventIds.has(id.slice(6)) });
      return byId(id);
    }
    return undefined;
  }

  function moveTo(id, { fromHistory = false } = {}) {
    const [kind, scopeId, branchId] = id.split("/");
    const allEntries = showingAllEntries();
    const event = kind === "event" ? eventsById.get(scopeId) : undefined;
    const zone = kind === "geo" ? geoZones.get(scopeId) : undefined;
    const chain = kind === "chain" ? disasterChains.get(scopeId) : undefined;
    const domain = kind === "domain" ? domains.get(scopeId) : undefined;
    const sequence = kind === "series" ? series.get(scopeId) : undefined;
    const place = kind === "place" ? places.get(scopeId) : undefined;
    const selection = zone || chain || place || sequence || (branchId ? domain?.branches.find((branch) => branch.id === branchId) : domain);
    const extensionsOnly = selection?.eventIds.size > 0 &&
      [...selection.eventIds].every((eventId) => !isMainline(eventsById.get(eventId)));
    const staysInScope = event ? activeScope?.eventIds.has(event.id) : activeScope && id.startsWith("era-");
    openedExtension = Boolean(
      (zone || chain)?.hasExtensions || extensionsOnly || (event && !isMainline(event)) ||
      (openedExtension && staysInScope)
    );
    if (chain) renderDisasterChain(chain);
    if (id === "places") placeDirectory.open = true;
    if (place) placeDirectory.open = false;
    if (selection) {
      activeScope = selection;
      resetFilters({ keepScope: true });
    } else if ((id === "timeline" || id === "places") && activeScope) {
      resetFilters();
    } else if (showingAllEntries() !== allEntries) {
      renderTimeline();
    }
    const target = sectionTarget(selection ? "timeline" : id);
    if (!target) return;
    if (!fromHistory) setFragment(id);
    target.scrollIntoView({ block: "start" });
    target.focus({ preventScroll: true });
  }

  function restoreFragment() {
    let id;
    try {
      id = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    if (id.startsWith("event/") || id.startsWith("era-") || id.startsWith("domain/") || id.startsWith("series/") ||
        id.startsWith("place/") || id.startsWith("geo/") || id.startsWith("chain/") || id.startsWith("water-site/") ||
        id === "timeline" || id === "places") {
      moveTo(id, { fromHistory: true });
    } else {
      if (activeGeoZone() || activeDisasterChain()) {
        openedExtension = false;
        resetFilters();
      } else if (openedExtension) {
        openedExtension = false;
        if (!includeExtensions) renderTimeline();
      }
      if (byId(id)?.closest(".engineering-panel")) moveTo(id, { fromHistory: true });
    }
  }

  function buildEvolutionOverview() {
    const periods = byId("evolution-periods");
    for (const period of window.disasterEraEvolution || []) {
      const era = eraById.get(period.eraId);
      if (!era) continue;

      const card = node("li", "evolution-card");
      const heading = node("header", "evolution-period-heading");
      heading.append(node("p", "evolution-range", period.range), node("h3", "", period.periodTitle));

      const comparison = node("dl", "evolution-comparison");
      for (const [label, value, className] of [
        ["代表灾害", period.dominantHazards, ""],
        ["主要影响", period.typicalImpact, ""],
        ["应对变化", period.governanceShift, "evolution-shift"]
      ]) {
        const row = node("div", className);
        row.append(node("dt", "", label), node("dd", "", value));
        comparison.append(row);
      }

      const cases = node("div", "evolution-cases");
      const links = node("ul");
      for (const id of period.keyCases) {
        const event = eventsById.get(id);
        if (!event) continue;
        const item = node("li");
        item.append(linkTo(eventId(event), event.title, "evolution-case-link"));
        links.append(item);
      }
      cases.append(node("h4", "", "代表案例"), links);

      const jump = linkTo(eraId(era), "跳到该时期时间线", "evolution-jump");
      jump.setAttribute("aria-label", "跳到该时期时间线 · " + period.periodTitle);
      card.append(heading, comparison, cases, jump);
      periods.append(card);
    }
  }

  function buildGeoOverview() {
    const contours = {
      "alluvial-plains": "M4 10h13l5 3h26M4 30h10l7-3h27M4 17c10-7 15-1 17 2s7 5 13 0 11-5 14-3M4 23c10-7 15-1 17 2s7 5 13 0 11-5 14-3",
      "seismic-volcanic-belts": "M4 30 17 14l6 8 9-12 16 20H4Zm18 0 4-4-2-3 7-4M33 6c3 0 4-3 7-3m-2 7 7-2",
      "monsoon-coasts": "M4 26h9l8-7 12 1 5-7 10-4M4 13c4-4 8-4 12 0M4 20c3-2 6-2 8 0m21 7c4-3 7-3 11 0m-29 6c4-3 8-3 12 0m9 0c4-3 8-3 12 0",
      "arid-oases": "M4 25c9-2 13-10 21-10 8 0 10 7 23 8M5 14c6 0 10-4 14-4s6 1 9 3M4 31h44M23 28c3-4 8-6 13-6m-6-14h15m-9 5h12",
      "alpine-gorges": "M4 28 16 9l9 14 9-18 14 23M12 16l4 4 4-4m10-3 4 4 4-4M13 30l10-3 8 2 8-2m-20 7 8-2 8 2 8-2",
      "urban-heat-basins": "M4 30h44M8 30V14h9v16m0 0V10h11v20m6 0V18h10v12M11 19h3m6-4h4m-4 6h4m13 3h4M34 5c4 2 5 4 2 8m5-9c4 2 5 4 2 8",
      "global-climate-teleconnection": "M26 4a15 15 0 1 0 0 30 15 15 0 0 0 0-30Zm0 0c-8 8-8 22 0 30m0-30c8 8 8 22 0 30M12 15h28m-28 8h28M4 7c1 5 4 8 8 10m28 8 5 4 3-8",
    };
    const ns = "http://www.w3.org/2000/svg";
    for (const zone of geoZones.values()) {
      const item = node("li", "geo-tile");
      const card = linkTo("geo/" + zone.id, "", "geo-card");
      const heading = node("header", "geo-card-heading");
      const icon = document.createElementNS(ns, "svg");
      icon.setAttribute("class", "geo-icon");
      icon.setAttribute("viewBox", "0 0 52 38");
      icon.setAttribute("aria-hidden", "true");
      icon.setAttribute("focusable", "false");
      const outline = document.createElementNS(ns, "path");
      outline.setAttribute("d", contours[zone.id]);
      icon.append(outline);

      const title = node("h3", "", zone.title);
      title.id = "geo-title-" + zone.id;
      heading.append(icon, title);
      const hazards = node("p", "geo-hazards");
      hazards.append(node("strong", "", "常见风险"), node("span", "", zone.typicalHazards.join("、")));
      const action = node("p", "geo-action", "按年代读 " + zone.eventIds.size + " 个节点");
      action.id = "geo-action-" + zone.id;
      const arrow = node("span", "", "↘");
      arrow.setAttribute("aria-hidden", "true");
      action.append(arrow);
      card.setAttribute("aria-labelledby", title.id + " " + action.id);
      card.append(heading, node("p", "geo-geography", zone.geography),
        node("p", "geo-cause", zone.whyDisaster), hazards, action);
      item.append(card);
      geoGrid.append(item);
    }
  }

  function renderDisasterChain(chain) {
    for (const control of chainNav.children) {
      control.setAttribute("aria-pressed", String(control.dataset.chain === chain.id));
    }

    const flow = node("ol", "chain-flow");
    flow.setAttribute("role", "list");
    flow.setAttribute("aria-label", chain.title + "的传导阶段");
    for (const [index, stage] of chain.nodes.entries()) {
      const item = node("li", "chain-stage");
      item.append(node("h3", "chain-stage-title", stage.stageLabel), node("p", "chain-mechanism", stage.mechanism));

      const cases = node("ul", "chain-cases");
      cases.setAttribute("role", "list");
      cases.setAttribute("aria-label", "此阶段的案例");
      for (const id of stage.cases) {
        const event = eventsById.get(id);
        if (!event) continue;
        const entry = node("li");
        const link = linkTo(eventId(event), "", "chain-case");
        link.append(node("span", "chain-case-date", event.date), node("span", "", event.title));
        entry.append(link);
        cases.append(entry);
      }
      item.append(cases);
      if (index < chain.nodes.length - 1) {
        const arrow = node("span", "chain-arrow");
        arrow.setAttribute("aria-hidden", "true");
        item.append(arrow);
      }
      flow.append(item);
    }

    const action = node("div", "chain-action");
    const link = linkTo("chain/" + chain.id, "沿此灾害链在时间线中阅读", "chain-jump");
    action.append(link, node("span", "", chain.eventIds.size + " 个历史节点"));
    const intro = node("div", "chain-intro");
    intro.append(node("p", "chain-summary", chain.summary), action);
    chainDetail.replaceChildren(intro, flow);
  }

  function buildDisasterChains() {
    for (const chain of disasterChains.values()) {
      const control = button("chain-button", chain.title, () => renderDisasterChain(chain));
      control.dataset.chain = chain.id;
      control.setAttribute("aria-controls", chainDetail.id);
      chainNav.append(control);
    }
    const first = disasterChains.values().next().value;
    if (first) renderDisasterChain(first);
  }

  function buildOverview() {
    const grid = byId("overview-domains");
    const audit = byId("domain-audit");
    const auditTitle = byId("domain-audit-title");
    const auditList = byId("domain-audit-list");
    let currentControl = null;

    function showAudit(domain, control) {
      const open = control !== currentControl;
      currentControl?.setAttribute("aria-expanded", "false");
      currentControl = open ? control : null;
      audit.hidden = !open;
      if (!open) return;

      control.setAttribute("aria-expanded", "true");
      auditTitle.textContent = domain.title + "的支线与缺口";
      auditList.replaceChildren(...domain.branches.map((branch) => {
        const item = node("li", "audit-branch");
        const heading = node("h4", "", branch.title);
        item.append(heading);
        const flags = [];
        if (branch.cases.length === 1) flags.push("单案支线");
        if (branch.needsFollowup) flags.push("后续效果待补");
        if (flags.length) item.append(node("p", "audit-status", flags.join(" · ")));
        if (branch.cases.length) {
          const timelineLink = linkTo("domain/" + domain.id + "/" + branch.id,
            "按年代读 " + branch.cases.length + " 个节点 ↓", "audit-timeline-link");
          timelineLink.setAttribute("aria-label", "按年代读" + branch.title + "的" + branch.cases.length + "个节点");
          const cases = node("ul", "audit-cases");
          for (const event of branch.cases) {
            const caseItem = node("li");
            caseItem.append(linkTo(eventId(event), event.date + " · " + event.title, ""));
            cases.append(caseItem);
          }
          item.append(timelineLink, cases);
        } else {
          item.append(node("p", "audit-status", "待补专门案例"));
        }
        item.append(node("p", "audit-gap", branch.gap));
        return item;
      }));
      audit.scrollIntoView({ block: "start" });
      auditTitle.focus({ preventScroll: true });
    }

    byId("close-domain-audit").addEventListener("click", () => {
      currentControl?.focus();
      currentControl?.setAttribute("aria-expanded", "false");
      currentControl = null;
      audit.hidden = true;
    });

    let branchCount = 0;
    for (const domain of domains.values()) {
      branchCount += domain.branches.length;
      const card = node("article", "domain-card");
      const control = button("domain-toggle", "核对 " + domain.branches.length + " 条支线", () => showAudit(domain, control));
      control.setAttribute("aria-label", "核对" + domain.title + "的" + domain.branches.length + "条支线");
      control.setAttribute("aria-expanded", "false");
      control.setAttribute("aria-controls", audit.id);
      const action = linkTo("domain/" + domain.id, "看 " + domain.eventIds.size + " 个节点 ↓", "domain-action");
      action.setAttribute("aria-label", "按年代查看" + domain.title + "的" + domain.eventIds.size + "个节点");
      const actions = node("div", "domain-actions");
      actions.append(control, action);
      card.append(node("h3", "", domain.title), node("p", "domain-scope", domain.scope), actions);
      grid.append(card);
    }
    byId("overview-branch-count").textContent = "八个领域 · " + branchCount + " 条支线";
  }

  function buildCoverageReview() {
    const review = window.disasterCoverageReview;
    const baselineKeys = new Set(review.singleCases);
    const recentComparisons = new Set(review.recentComparisons);
    const groups = Array.from(domains.values(), (domain) => domain.branches.map((branch) => ({
      key: domain.id + "/" + branch.id,
      branch,
      domain
    })));
    const entries = groups.flat();
    const currentSingles = entries.filter(({ branch }) => branch.cases.length === 1);
    const followups = entries.filter(({ branch }) => branch.needsFollowup);
    const introduced = entries.filter(({ branch }) => branch.introduced);

    function renderReviewList(id, include, describe) {
      const target = byId(id);
      for (const group of groups) {
        const filtered = group.filter(include);
        if (!filtered.length) continue;
        const domainGroup = node("div", "review-domain");
        const list = node("ul", "review-branches");
        for (const { key, branch } of filtered) {
          const item = node("li");
          item.append(linkTo("domain/" + key, branch.title, ""));
          if (describe) item.append(node("p", "", describe(branch)));
          list.append(item);
        }
        domainGroup.append(node("h4", "", filtered[0].domain.title), list);
        target.append(domainGroup);
      }
    }

    const remainingOriginal = currentSingles.filter(({ key }) => baselineKeys.has(key)).length;
    const originalCount = "最初复核 " + review.branchCount + " 条支线时有 " + baselineKeys.size +
      " 条单案，其中 " + (baselineKeys.size - remainingOriginal) + " 条已补入对照。";
    const currentCount = currentSingles.length
      ? "当前全景还有 " + currentSingles.length + " 条单案支线。"
      : "当前 " + entries.length + " 条支线均可对读至少两个案例。";
    byId("single-case-count").textContent = originalCount + currentCount;
    byId("review-current-single").closest("details").hidden = currentSingles.length === 0;
    byId("followup-count").textContent = "当前有 " + followups.length +
      " 条支线需补关键后续结果。有些已记下拨款、工程或复通，仍需验证损失、健康或服务是否改善。";
    byId("introduced-count").textContent = "新增 " + introduced.length + " 条支线，按危险发生或应对启动时间接回历史长卷。";

    renderReviewList("review-current-single", ({ branch }) => branch.cases.length === 1);
    renderReviewList("review-recent-comparisons", ({ key }) => recentComparisons.has(key), (branch) =>
      "按年代读 " + branch.cases.length + " 个节点");
    renderReviewList("review-original-single", ({ key }) => baselineKeys.has(key), (branch) =>
      "复核前 1 案 · 现 " + branch.cases.length + " 案");
    renderReviewList("review-followup", ({ branch }) => branch.needsFollowup, (branch) => branch.gap);
    renderReviewList("review-introduced", ({ branch }) => branch.introduced);
  }

  function renderTrack(index) {
    Array.from(trackNav.children).forEach((control, position) => {
      control.setAttribute("aria-pressed", position === index);
    });
    const { title, summary, steps } = tracks[index];
    const heading = node("h3", "sr-only", title);
    const sequence = node("ol", "track-sequence");
    for (const step of steps) {
      const event = eventsById.get(step.event);
      if (!event) continue;
      const item = node("li", "track-step");
      item.append(
        node("p", "track-date", event.date),
        linkTo(eventId(event), step.label, "track-event-link"),
        node("p", "", step.reflection)
      );
      sequence.append(item);
    }
    trackDetail.replaceChildren(heading, node("p", "track-summary", summary), sequence);
  }

  function buildTracks() {
    for (const [index, track] of tracks.entries()) {
      const control = button("track-button", track.title, () => renderTrack(index));
      control.setAttribute("aria-controls", "track-detail");
      trackNav.append(control);
    }
    if (tracks.length) renderTrack(0);
  }

  function renderStage(index) {
    Array.from(stageNav.children).forEach((control, position) => {
      control.setAttribute("aria-pressed", position === index);
    });
    const { title, action, value, metric } = stages[index];
    const content = node("article", "stage-content");
    content.append(node("h3", "", title));
    for (const [label, text] of [["怎么做", action], ["保护什么", value], ["如何衡量", metric]]) {
      const block = node("div", "stage-block");
      block.append(node("h4", "", label), node("p", "", text));
      content.append(block);
    }
    stageDetail.replaceChildren(content);
  }

  function buildStages() {
    for (const [index, stage] of stages.entries()) {
      const control = button("stage-button", "", () => renderStage(index));
      const number = node("span", "stage-number", String(index + 1).padStart(2, "0"));
      number.setAttribute("aria-hidden", "true");
      control.append(number, node("span", "", stage.title));
      control.setAttribute("aria-controls", "stage-detail");
      stageNav.append(control);
    }
    if (stages.length) renderStage(0);
  }

  function renderSourceIndex() {
    const terms = tokenize(sourceSearch.value);
    const matches = events.filter((event) => terms.every((term) => searchIndex.get(event.id).includes(term)));
    const items = matches.map((event) => {
      const item = node("article", "source-item");
      const title = node("h3");
      title.append(linkTo(eventId(event), event.date + " · " + event.title, "source-event-link"));
      item.append(title, sourceLinks(event.sources));
      return item;
    });
    sourceList.replaceChildren(...items);
    if (!matches.length) sourceList.append(node("p", "empty-state", "没有找到相关史料。试试事件名、地名或机构名。"));
  }

  function selectTimelineMode(allEntries) {
    includeExtensions = allEntries;
    openedExtension = false;
    const linkedEvent = location.hash.startsWith("#event/") && eventsById.get(location.hash.slice(7));
    if (!allEntries && linkedEvent && !isMainline(linkedEvent)) {
      const chain = activeDisasterChain();
      history.replaceState(null, "", chain ? "#chain/" + chain.id : "#timeline");
    }
    renderTimeline();
  }

  mainlineMode.addEventListener("click", () => selectTimelineMode(false));
  allEntriesMode.addEventListener("click", () => selectTimelineMode(true));
  toggleTools.addEventListener("click", () => setTools(tools.hidden));
  byId("search-form").addEventListener("submit", (event) => event.preventDefault());
  search.addEventListener("input", renderTimeline);
  clearFilters.addEventListener("click", () => {
    if (activeScope) moveTo("timeline");
    else resetFilters();
    search.focus();
  });
  clearOverview.addEventListener("click", () => moveTo("timeline"));
  eraSelect.addEventListener("change", () => {
    if (eraSelect.value) moveTo(eraSelect.value);
  });
  window.addEventListener("scroll", () => {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(() => {
      scrollPending = false;
      updateActiveEra();
    });
  }, { passive: true });

  for (const control of document.querySelectorAll("[data-open-sources]")) {
    control.addEventListener("click", () => {
      renderSourceIndex();
      sourcesDialog.showModal();
      sourceSearch.focus();
    });
  }
  sourcesDialog.querySelector("[data-close-sources]").addEventListener("click", () => sourcesDialog.close());
  sourceSearch.addEventListener("input", renderSourceIndex);
  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || event.isComposing) return;
    const editing = event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]");
    if (sourcesDialog.open || editing) return;
    event.preventDefault();
    setTools(true);
  });

  buildNavigation();
  buildEvolutionOverview();
  buildGeoOverview();
  buildDisasterChains();
  buildOverview();
  buildCoverageReview();
  buildEngineeringTabs();
  buildWaterSites();
  buildTracks();
  buildStages();
  renderTimeline();
  window.addEventListener("hashchange", restoreFragment);
  requestAnimationFrame(restoreFragment);
})();
