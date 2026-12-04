(() => {
  const byId = id => document.getElementById(id);
  const { guides, events, people, relationships, studies, themes, periodById } = window.ConflictAtlas;
  const eventNames = new Map(events.map(event => [event.id, event.title]));
  const comparisonEvents = new Set(events.filter(event => event.control).map(event => event.id));
  const personNames = new Map(people.map(person => [person.id, person.name]));
  const pairNames = new Map(relationships.map(pair => [pair.id, pair.title]));
  const storyNames = new Map(guides.flatMap(guide => guide.stories.map(story => [story.id, story.title])));
  const toc = byId("guide-periods");
  const storyLinks = byId("guide-story-links");
  const jump = byId("timeline-jump");
  const jumpStories = byId("timeline-jump-stories");
  const stream = byId("guide-stream");
  const timelineQuery = byId("timeline-query");
  const filterButtons = [...byId("timeline-filters").querySelectorAll("button")];
  const themeFilter = byId("theme-filter");
  const sections = new Map();
  const nodes = new Map();
  const themeById = new Map(themes.map(theme => [theme.id, theme]));
  const frontierIds = new Set(themeById.get("frontier").stories.map(([id]) => id));
  const pageTitle = "华夏对抗史 · 华夏纪事";
  const readingKey = "huaxia-conflicts:last-story";
  let activePeriod;
  let previousArchive;
  let scrollPending = false;
  let activeTheme;
  let themeIds;
  let timelineFilter = "all";

  const normalize = text => text.normalize("NFKC").toLocaleLowerCase("zh-CN");
  const words = text => normalize(text).trim().split(/\s+/).filter(Boolean);
  const labelFor = guide => periodById.get(guide.id).label;

  function element(tag, content, className) {
    const node = document.createElement(tag);
    if (content !== undefined) node.textContent = content;
    if (className) node.className = className;
    return node;
  }

  function link(title, href) {
    const node = element("a", title);
    node.href = href;
    return node;
  }

  function linkList(ids, names, route) {
    const list = element("ul");
    for (const id of ids) {
      if (!names.has(id)) continue;
      list.append(linkItem(names.get(id), `#${route}/${id}`));
    }
    return list;
  }

  function linkItem(title, href, external = false) {
    const item = element("li");
    const address = link(title, href);
    if (external) {
      address.target = "_blank";
      address.rel = "noopener";
    }
    item.append(address);
    return item;
  }

  function renderDetail(detail) {
    const box = element("details", undefined, "timeline-detail");
    const stages = element("ol", undefined, "timeline-detail-stages");
    for (const stage of detail.stages) {
      const item = element("li");
      item.append(element("p", stage.date, "era-range"), element("h5", stage.title), element("p", stage.text));
      stages.append(item);
    }
    box.append(element("summary", "读故事经过"), stages);
    if (detail.links?.length) {
      const related = element("nav", undefined, "timeline-detail-reading");
      related.setAttribute("aria-label", "接着读");
      const list = element("ul");
      list.append(...detail.links.map(([title, href]) => linkItem(title, href)));
      related.append(list);
      box.append(related);
    }
    if (detail.sources.length) {
      const references = element("details", undefined, "timeline-story-sources timeline-references timeline-detail-sources");
      const list = element("ul");
      list.append(...detail.sources.map(([title, href]) => linkItem(title, href, true)));
      references.append(element("summary", "查故事出处"), list);
      box.append(references);
    }
    return box;
  }

  function renderStory(story, guide) {
    const entry = element("li", undefined, "timeline-event timeline-node");
    entry.id = `story-${story.id}`;
    const article = element("article", undefined, "timeline-event-card timeline-story");
    const heading = element("h4");
    const storyLink = link(story.title, `#story/${story.id}`);
    heading.id = `story-title-${story.id}`;
    heading.append(storyLink);
    article.setAttribute("aria-labelledby", heading.id);
    const headingRow = element("div", undefined, "timeline-event-heading");
    entry.dataset.kind = story.kind || "main";
    const kind = { closeup: "专题切面", followup: "战后续读" }[story.kind];
    if (kind) headingRow.append(element("span", kind, "story-kind"));
    headingRow.append(heading);
    article.append(headingRow, element("p", story.summary, "timeline-story-text timeline-summary"));
    if (story.detail) {
      const detail = renderDetail(story.detail);
      detail.addEventListener("toggle", () => {
        if (detail.open) rememberStory(story.id);
      });
      article.append(detail);
    }

    const geography = element("p", undefined, "timeline-story-value timeline-geography");
    geography.append(element("strong", "地理线索"), document.createTextNode(story.geography));
    article.append(geography);

    const connections = element("dl", undefined, "timeline-connections");
    for (const [label, ids, names, route] of [
      ["人物", story.people, personNames, "person"],
      ["对读", story.pairs, pairNames, "pair"],
      ["续读", story.followups || [], storyNames, "story"],
    ]) {
      const list = linkList(ids, names, route);
      if (!list.children.length) continue;
      const row = element("div");
      const value = element("dd");
      value.append(list);
      row.append(element("dt", label), value);
      connections.append(row);
    }
    if (connections.children.length) article.append(connections);

    const eventLinks = linkList(story.events, eventNames, "event");
    for (const item of eventLinks.children) {
      const address = item.firstElementChild;
      const id = address.hash.slice(7);
      if (!comparisonEvents.has(id)) continue;
      const compare = link("战前战后", `${address.hash}/compare`);
      compare.className = "timeline-compare-link";
      compare.setAttribute("aria-label", `${eventNames.get(id)}的战前战后对照`);
      item.append(compare);
    }
    for (const study of studies) {
      if (study.events.some(id => story.events.includes(id))) {
        eventLinks.append(linkItem(`分年核对 · ${study.title}`, `#study/${study.id}`));
      }
    }
    if (eventLinks.children.length) {
      const details = element("details", undefined, "timeline-story-sources timeline-references");
      details.append(element("summary", "查相关事件与地图"), eventLinks);
      article.append(details);
    }
    entry.append(element("p", story.date, "timeline-node-date timeline-date"), article);
    const searchText = normalize([story.date, story.title, story.summary, story.geography, labelFor(guide),
      ...story.events.map(id => eventNames.get(id)), ...story.people.map(id => personNames.get(id)),
      ...(story.detail?.stages || []).flatMap(stage => [stage.title, stage.text])].join(" "));
    nodes.set(story.id, { guide, entry, storyLink, story, searchText });
    return entry;
  }

  function renderEra(guide, index) {
    const section = element("section", undefined, "timeline-era");
    section.id = `timeline-${guide.id}`;
    const heading = element("h3", guide.title);
    heading.id = `era-title-${guide.id}`;
    heading.tabIndex = -1;
    section.setAttribute("aria-labelledby", heading.id);
    const header = element("header", undefined, "timeline-era-header");
    const copy = element("div", undefined, "timeline-era-copy");
    copy.append(element("p", labelFor(guide), "timeline-era-period"), heading, element("p", guide.overview, "timeline-era-summary"));
    header.append(copy);
    const list = element("ol", undefined, "timeline-events");
    list.append(...guide.stories.map(story => renderStory(story, guide)));
    section.append(header, list);
    if (index + 1 < guides.length) section.append(element("p", guide.transition, "timeline-transition"));
    sections.set(guide.id, { section, heading });
    return section;
  }

  function markPeriod(id, force = false) {
    if (activePeriod === id && !force) return;
    activePeriod = id;
    const guide = guides.find(guide => guide.id === id);
    const visible = guide?.stories.filter(story => !nodes.get(story.id).entry.hidden) || [];
    storyLinks.replaceChildren(...visible.map(story => linkItem(story.title, `#story/${story.id}`)));
    jumpStories.replaceChildren(...visible.map(story => new Option(story.title, `story/${story.id}`)));
    jump.value = id || "";
    for (const item of toc.querySelectorAll("a")) {
      if (item.hash === `#read/${id}`) item.setAttribute("aria-current", "location");
      else item.removeAttribute("aria-current");
    }
    markStoryLink();
  }

  function markStoryLink() {
    for (const item of storyLinks.querySelectorAll("a")) {
      if (item.hash === location.hash) item.setAttribute("aria-current", "location");
      else item.removeAttribute("aria-current");
    }
  }

  function followScroll() {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(() => {
      scrollPending = false;
      const threshold = parseFloat(getComputedStyle(stream.firstElementChild).scrollMarginTop) + 12;
      const visible = guides.filter(guide => !sections.get(guide.id).section.hidden);
      const chapter = visible.findLast(guide => sections.get(guide.id).section.getBoundingClientRect().top <= threshold);
      markPeriod((chapter || visible[0])?.id);
    });
  }

  function applyFilters() {
    const terms = words(timelineQuery.value);
    let count = 0;
    for (const { entry, story, searchText } of nodes.values()) {
      const onFrontier = ["external", "mixed"].includes(story.scope) || (story.scope === "polity" && frontierIds.has(story.id));
      entry.hidden = (timelineFilter === "detail" && !story.detail) ||
        (timelineFilter === "external" && !onFrontier) ||
        (themeIds && !themeIds.has(story.id)) || !terms.every(term => searchText.includes(term));
      if (!entry.hidden) count += 1;
    }
    for (const guide of guides) {
      const visible = guide.stories.some(story => !nodes.get(story.id).entry.hidden);
      sections.get(guide.id).section.hidden = !visible;
      toc.querySelector(`a[href="#read/${guide.id}"]`).parentElement.hidden = !visible;
      byId("timeline-jump-periods").querySelector(`option[value="${guide.id}"]`).disabled = !visible;
    }
    for (const button of filterButtons) button.setAttribute("aria-pressed", String(timelineFilter === button.value));
    themeFilter.setAttribute("aria-pressed", String(Boolean(themeIds)));
    byId("timeline-filter-status").textContent = count ? `显示 ${count} / ${nodes.size} 个故事` : "没有符合条件的故事。";
    const visiblePeriod = sections.get(activePeriod)?.section.hidden === false ? activePeriod :
      guides.find(guide => !sections.get(guide.id).section.hidden)?.id;
    markPeriod(visiblePeriod, true);
  }

  function clearFilters(reason) {
    timelineFilter = "all";
    timelineQuery.value = "";
    themeIds = undefined;
    applyFilters();
    if (reason) byId("timeline-filter-status").textContent = `已自动清除筛选，以显示${reason} · 共 ${nodes.size} 个故事`;
  }

  function showResume(id) {
    const title = storyNames.get(id);
    byId("reading-resume").hidden = !title;
    if (!title) return;
    const address = byId("reading-resume-link");
    address.href = `#story/${id}`;
    address.textContent = `继续阅读：${title}`;
  }

  function rememberStory(id) {
    try { localStorage.setItem(readingKey, id); } catch { /* Storage may be disabled. */ }
    showResume(id);
  }

  function renderConflictDensity() {
    const categories = [
      { id: "external", label: "外战与边防", scopes: ["external", "mixed"] },
      { id: "civil", label: "内战与更替", scopes: ["civil"] },
      { id: "polity", label: "并立政权", scopes: ["polity"] }
    ];
    const svgElement = (name, attributes, content) => {
      const node = document.createElementNS("http://www.w3.org/2000/svg", name);
      for (const [key, value] of Object.entries(attributes)) node.setAttribute(key, value);
      if (content !== undefined) node.textContent = content;
      return node;
    };
    const column = 88;
    const baseline = 110;
    const max = Math.max(...guides.map(guide => guide.stories.length));
    const svg = svgElement("svg", { viewBox: `0 0 ${column * guides.length} 147`, "aria-label": "各时期的故事数量，包含内外并行的边防故事", role: "group" });
    svg.append(svgElement("line", { x1: 0, x2: column * guides.length, y1: baseline, y2: baseline, class: "density-axis" }));
    for (const [index, guide] of guides.entries()) {
      const counts = categories.map(category => guide.stories.filter(story => category.scopes.includes(story.scope)).length);
      const label = labelFor(guide);
      const description = `${label}，共 ${guide.stories.length} 个故事，${categories.map((category, i) => `${category.label} ${counts[i]} 个`).join("，")}`;
      const address = svgElement("a", { href: `#read/${guide.id}`, "aria-label": description, class: "density-period" });
      address.append(svgElement("title", {}, description));
      const center = column * (index + .5);
      address.append(svgElement("rect", { x: center - 41, y: 0, width: 82, height: 147, class: "density-hit" }));
      let bottom = baseline;
      for (const [i, category] of categories.entries()) {
        const height = counts[i] * 86 / max;
        bottom -= height;
        if (height) address.append(svgElement("rect", { x: center - 19, y: bottom, width: 38, height, "data-scope": category.id }));
      }
      address.append(svgElement("text", { x: center, y: bottom - 5 }, guide.stories.length));
      const caption = svgElement("text", { x: center, y: 127 });
      const lines = label.length > 7 ? [label.slice(0, 5), label.slice(5)] : [label];
      for (const [line, name] of lines.entries()) caption.append(svgElement("tspan", { x: center, dy: line ? 13 : 0 }, name));
      address.append(caption);
      svg.append(address);
    }
    const legend = element("ul", undefined, "density-legend");
    for (const {id, label} of categories) {
      const item = element("li", label);
      item.dataset.scope = id;
      legend.append(item);
    }
    const plot = element("div", undefined, "density-plot");
    plot.append(svg);
    byId("conflict-density").append(plot, legend, element("p", "按本站收录故事统计，内外并行题材计入外战与边防。"));
  }

  function renderThemes() {
    const options = byId("theme-options");
    for (const theme of themes) {
      const button = element("button", theme.title);
      button.type = "button";
      button.id = `theme-choice-${theme.id}`;
      button.setAttribute("aria-controls", "theme-path");
      button.setAttribute("aria-pressed", "false");
      button.addEventListener("click", () => {
        const hash = activeTheme === theme ? "#stories" : `#theme/${theme.id}`;
        if (location.hash === hash) selectTheme();
        else location.hash = hash;
      });
      options.append(button);
    }
    byId("reading-themes").hidden = !themes.length;
  }

  function selectTheme(theme) {
    if (theme === activeTheme) return;
    activeTheme = theme;
    themeIds = undefined;
    applyFilters();
    for (const button of byId("theme-options").children) {
      button.setAttribute("aria-pressed", String(button.id === `theme-choice-${theme?.id}`));
    }
    byId("theme-path").hidden = !theme;
    if (!theme) return;
    byId("theme-question").textContent = theme.question;
    const groups = new Map();
    for (const [id, context] of theme.stories) {
      const { story, guide } = nodes.get(id);
      const group = theme.id === "frontier" && theme.stories.length > 10
        ? (guide.id === "modern-borders" ? "现代定界" : ["late-qing", "early-republic", "resistance-and-civil"].includes(guide.id) ? "近代抗争" : "古代边防")
        : "";
      if (!groups.has(group)) groups.set(group, element("ol"));
      const item = linkItem(story.title, `#story/${id}`);
      item.prepend(element("p", story.date, "era-range"));
      item.append(element("p", context));
      groups.get(group).append(item);
    }
    byId("theme-stories").replaceChildren(...Array.from(groups, ([label, list], index) => {
      if (!label) return list;
      const details = element("details", undefined, "theme-group");
      details.open = index === 0;
      details.append(element("summary", `${label} · ${list.children.length} 个故事`), list);
      return details;
    }));
  }

  function mountGlobalSearch() {
    const query = byId("global-query");
    const results = byId("global-results");
    const list = byId("global-result-list");
    const search = [
      ["故事", [...nodes.values()].map(({ story, searchText }) => [story.title, `#story/${story.id}`, searchText])],
      ["事件", events.map(event => [event.title, `#event/${event.id}`, normalize([event.title, event.date, event.region,
        event.summary, ...event.places.map(place => place.name), ...event.people.map(([name]) => name)].join(" "))])],
      ["人物", people.map(person => [person.name, `#person/${person.id}`, normalize([person.name, person.title, person.context, person.legacy].join(" "))])],
      ["对读", relationships.map(pair => [pair.title, `#pair/${pair.id}`, normalize([pair.title, ...pair.people.map(id => personNames.get(id))].join(" "))])],
      ["分年", studies.map(study => [study.title, `#study/${study.id}`, normalize([study.title, ...study.sites.map(site => site.name)].join(" "))])]
    ];
    const update = () => {
      const terms = words(query.value);
      results.hidden = !terms.length;
      if (!terms.length) return;
      const matches = search.flatMap(([category, entries]) => entries.filter(([, , text]) => terms.every(term => text.includes(term)))
        .sort((a, b) => Number(normalize(b[0]).includes(terms[0])) - Number(normalize(a[0]).includes(terms[0])))
        .slice(0, 4).map(([title, href]) => {
          const item = linkItem(title, href);
          item.prepend(element("span", category));
          return item;
        }));
      list.replaceChildren(...matches);
      byId("global-status").textContent = matches.length ? "按类别显示最相关结果" : "没有找到相关条目。";
    };
    query.addEventListener("input", update);
    query.addEventListener("focus", update);
    byId("global-search").addEventListener("focusout", event => {
      if (!event.currentTarget.contains(event.relatedTarget)) results.hidden = true;
    });
    byId("global-search").addEventListener("keydown", event => {
      if (event.key === "Escape") {
        query.focus();
        results.hidden = true;
      }
    });
    byId("global-search").addEventListener("submit", event => {
      event.preventDefault();
      const first = list.querySelector("a");
      if (!results.hidden && first) first.click();
    });
    list.addEventListener("click", () => { results.hidden = true; });
  }

  function scrollTo(node, focus) {
    const hash = location.hash;
    requestAnimationFrame(() => {
      if (location.hash !== hash) return;
      focus?.focus({ preventScroll: true });
      node.scrollIntoView({ block: "start" });
    });
  }

  function applyRoute() {
    const hash = location.hash;
    if (hash.startsWith("#drawer/")) return;
    const drawerReturn = window.ConflictAtlas.drawerReturn;
    if (byId("event-drawer").open && drawerReturn?.hash === hash) return;
    const eventRoute = /^#(?:event|chain)\//.test(hash);
    const studyRoute = hash.startsWith("#study/");
    const figureRoute = /^#(?:person|pair)\//.test(hash) || hash === "#people-stories" || hash === "#pair-stories" || hash === "#figure-browser";
    const archive = eventRoute || hash === "#atlas" ? "event-browser" : studyRoute || hash === "#studies" ? "study-browser" : "";
    const navHash = archive === "study-browser" ? "#studies" : archive ? "#atlas" : figureRoute ? "#people-stories" : "#stories";
    for (const entry of document.querySelectorAll(".masthead nav a")) {
      if (entry.hash === navHash) entry.setAttribute("aria-current", "location");
      else entry.removeAttribute("aria-current");
    }

    if (archive) {
      const panel = byId(archive);
      if (!panel.open || archive !== previousArchive || hash === "#atlas" || hash === "#studies") {
        panel.open = true;
        scrollTo(byId(archive === "event-browser" ? "atlas" : "studies"));
      }
    }
    previousArchive = archive;
    if (figureRoute) {
      byId("figure-browser").open = true;
      if (hash === "#people-stories" || hash === "#pair-stories") scrollTo(byId(hash.slice(1)));
    }

    if (!eventRoute && !/^#(?:person|pair)\//.test(hash)) document.title = pageTitle;
    if (hash === "#overview") {
      byId("overview").open = true;
      scrollTo(byId("stories"));
    }
    if (hash === "#stories" || hash === "#timeline") {
      selectTheme();
      if (hash === "#timeline") scrollTo(byId("stories"), byId("guide-heading"));
    }
    if (hash === "#frontier" || hash.startsWith("#theme/")) {
      const theme = themeById.get(hash === "#frontier" ? "frontier" : hash.slice(7));
      if (theme) {
        selectTheme(theme);
        scrollTo(byId("reading-themes"), byId(`theme-choice-${theme.id}`));
      }
    }
    if (hash.startsWith("#read/")) {
      const id = hash.slice(6);
      const chapter = sections.get(id);
      if (chapter) {
        if (chapter.section.hidden) clearFilters("所选时期");
        markPeriod(id);
        jump.value = id;
        scrollTo(chapter.section, jump === document.activeElement ? undefined : chapter.heading);
      }
    }
    if (hash.startsWith("#story/")) {
      const node = nodes.get(hash.slice(7));
      if (node) {
        if (node.entry.hidden) clearFilters("所选故事");
        markPeriod(node.guide.id);
        rememberStory(node.story.id);
        jump.value = `story/${node.story.id}`;
        document.title = `${node.story.title} · 华夏对抗史`;
        scrollTo(node.entry, jump === document.activeElement ? undefined : node.storyLink);
      }
    }
    markStoryLink();
  }

  const periods = element("ol");
  for (const guide of guides) {
    const item = element("li");
    item.append(link(labelFor(guide), `#read/${guide.id}`));
    periods.append(item);
    byId("timeline-jump-periods").append(new Option(labelFor(guide), guide.id));
    const summary = linkItem(labelFor(guide), `#read/${guide.id}`);
    summary.append(element("span", `${guide.stories.length} 个故事 · ${guide.stories.filter(story => story.detail).length} 个详读`));
    byId("overview-periods").append(summary);
  }
  toc.append(periods);
  stream.append(...guides.map(renderEra));
  renderConflictDensity();
  try { showResume(localStorage.getItem(readingKey)); } catch { /* Reading remains available without storage. */ }
  byId("reading-resume-clear").addEventListener("click", () => {
    try { localStorage.removeItem(readingKey); } catch { /* Also clear the in-page shortcut. */ }
    showResume();
    timelineQuery.focus({ preventScroll: true });
  });
  renderThemes();
  mountGlobalSearch();
  byId("timeline-layout").hidden = false;
  applyFilters();
  timelineQuery.addEventListener("input", applyFilters);
  byId("timeline-filters").addEventListener("submit", event => event.preventDefault());
  for (const button of filterButtons) button.addEventListener("click", () => {
    if (button.value === "all") clearFilters();
    else {
      timelineFilter = button.value;
      applyFilters();
    }
  });
  themeFilter.addEventListener("click", () => {
    themeIds = themeIds ? undefined : new Set(activeTheme.stories.map(([id]) => id));
    applyFilters();
  });
  jump.addEventListener("change", () => {
    const hash = jump.value.startsWith("story/") ? `#${jump.value}` : jump.value ? `#read/${jump.value}` : "#timeline";
    if (hash === location.hash) applyRoute();
    else location.hash = hash;
  });
  document.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const target = event.target.closest("a");
    if (target?.hash === location.hash && /^#(?:read\/|story\/|event\/|theme\/|timeline$|overview$|atlas$|studies$|people-stories$|pair-stories$|person\/|pair\/)/.test(target.hash) && !event.defaultPrevented) applyRoute();
  });
  window.addEventListener("scroll", followScroll, { passive: true });
  window.addEventListener("hashchange", applyRoute);
  applyRoute();
})();
