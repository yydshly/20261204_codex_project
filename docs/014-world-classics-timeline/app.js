(function () {
  "use strict";

  const find = (selector) => document.querySelector(selector);
  const eras = window.classicsTimeline;
  const events = find("#events");
  if (!Array.isArray(eras) || !eras.length) {
    events.textContent = "时间线数据未加载。可从项目说明打开批次页。";
    return;
  }

  const domains = ["历史", "科技", "人文", "经济", "程序", "人性", "思考", "技艺"];
  const routes = (window.classicsReadingRoutes || []).map((route) => ({
    ...route,
    ids: new Set(route.workIds),
  }));
  const filters = find("#filters");
  const search = find("#search");
  const grade = find("#grade");
  const reading = find("#reading-mode");
  const yearJump = find("#year-jump");
  const eraJump = find("#era-jump");
  const resultCount = find("#result-count");
  const clearFilters = find("#clear-filters");
  const showAll = find("#show-all");
  const firstWork = find("#first-work");
  const header = find(".site-header");
  const routePicker = find("#routes");
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const workTotal = eras.reduce((count, era) => count + era.works.length, 0);
  const allWorks = new Map();
  let selectedDomain = "";
  let selectedRoute;
  let scope = "";
  let activeEra;
  let spyFrame = 0;
  let lastHash;

  function element(tag, className, content) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (content) node.textContent = content;
    return node;
  }

  function jumpLink(label, href, className) {
    const anchor = element("a", className, label);
    anchor.href = href;
    anchor.setAttribute("data-jump", "");
    return anchor;
  }

  function button(label, className) {
    const control = element("button", className, label);
    control.type = "button";
    return control;
  }

  function collapsible(label, className) {
    const details = element("details", className);
    details.append(element("summary", "", label));
    return details;
  }

  function readingDetails(work) {
    const details = collapsible("深度导读", "work-guide");
    const body = element("div", "guide-body");
    const guide = work.guide || {};
    const fields = [
      ["为什么值得读", guide.why || work.why],
      ["核心思考", guide.ideas],
      ["适合读者与门槛", guide.audience],
    ];
    if (!Object.values(guide).some(Boolean)) {
      body.append(element("p", "guide-pending", "深度导读待补充"));
    }
    for (const [label, text] of fields) {
      if (!text) continue;
      const block = element("div", "guide-block");
      block.append(element("p", "guide-label", label), element("p", "guide-copy", text));
      body.append(block);
    }
    details.append(body);
    return details;
  }

  function workCard(work) {
    const card = element("article", "work");
    card.id = "work-" + work.id;
    card.tabIndex = -1;

    const heading = element("div", "work-heading");
    const names = element("div", "work-names");
    names.append(element("h4", "work-title", "《" + work.title + "》" + (work.titleQualifier || "")));
    if (work.original) names.append(element("p", "original-title", work.original));
    heading.append(names);
    if (work.grade) {
      const badge = element("span", "grade", work.grade);
      badge.dataset.grade = work.grade;
      badge.title = "推荐等级 " + work.grade;
      heading.append(badge);
    }

    const byline = element("div", "work-byline");
    byline.append(element("p", "work-author", [work.author, work.kind].filter(Boolean).join(" · ")));
    if (work.difficulty) {
      const difficulty = element("span", "difficulty");
      const stars = element("span", "stars", "★".repeat(work.difficulty) + "☆".repeat(5 - work.difficulty));
      stars.setAttribute("aria-hidden", "true");
      difficulty.append(element("span", "", "门槛"), stars,
        element("span", "sr-only", work.difficulty + " 星，共 5 星"));
      byline.append(difficulty);
    }

    const tags = element("ul", "work-meta");
    if (work.reading) tags.append(element("li", "reading", work.reading));
    for (const domain of work.domains) tags.append(element("li", "domain-tag", domain));

    card.append(heading, byline, element("p", "work-summary", work.summary), tags, readingDetails(work));
    return card;
  }

  function eraInsights(era) {
    const details = collapsible("本时代三个认知跃迁", "era-insights");
    details.id = "insights-" + era.id;
    if (!era.insights.length) {
      details.append(element("p", "insight-empty", "本时代的认知跃迁待补充。"));
    } else {
      const list = element("ol", "insight-list");
      for (const insight of era.insights) {
        const item = element("li");
        item.append(element("p", "insight-title", insight.title.replace(/。$/, "")),
          element("p", "", insight.body));
        list.append(item);
      }
      details.append(list);
    }
    return details;
  }

  function createEra(era) {
    const section = element("section", "era-section");
    section.id = "era-" + era.id;
    section.classList.toggle("is-empty", !era.works.length);

    const banner = element("header", "era-banner");
    const tag = element("p", "era-range");
    tag.append(element("span", "era-code", era.id), element("span", "", era.date));
    const title = element("h2", "era-title", era.title);
    title.id = section.id + "-title";
    title.tabIndex = -1;
    section.setAttribute("aria-labelledby", title.id);

    const count = element("span", "era-count");
    const only = jumpLink("仅看本时代", "#only-" + era.id, "scope-link");
    const actions = element("div", "era-actions");
    actions.append(count, only);
    const top = element("div", "era-banner-top");
    const heading = element("div", "era-heading");
    heading.append(tag, title);
    top.append(heading, actions);

    const insights = eraInsights(era);
    banner.append(top, element("p", "era-overview", era.overview), insights);
    section.append(banner);

    const timeline = element("div", "timeline");
    const noMatch = element("p", "era-no-match");
    const groups = new Map();
    for (const work of era.works) {
      if (!groups.has(work.year)) {
        const wrapper = element("div", "year-group");
        wrapper.classList.toggle("long-date", work.year.length >= 8);
        const date = element("h3", "year-date");
        date.append(element("span", "", work.year));
        date.id = "year-" + era.id + "-" + (groups.size + 1);
        date.tabIndex = -1;
        const cards = element("div", "year-works");
        wrapper.append(date, cards);
        timeline.append(wrapper);
        groups.set(work.year, {wrapper, date, cards, entries: []});
      }
      const group = groups.get(work.year);
      const card = workCard(work);
      const searchText = normalized([
        work.title, work.titleQualifier, work.original, work.author, work.summary, work.year, work.kind,
        work.why, ...Object.values(work.guide || {}), ...work.domains, ...(work.aliases || []),
      ].join(" "));
      group.cards.append(card);
      group.entries.push({work, card, searchText});
      allWorks.set(card.id, {card, era: era.id});
    }
    section.append(noMatch, timeline);

    const anchor = jumpLink("", "#" + section.id, "era-link");
    const name = element("span", "era-link-main");
    name.append(element("span", "era-link-date", era.id + " · " + era.date),
      element("span", "era-link-title", era.title));
    const badge = element("span", "era-link-state");
    anchor.append(name, badge);
    find("#era-nav").append(anchor);
    eraJump.add(new Option(era.id + " " + era.title, era.id));
    return {era, section, title, groups, count, only, insights, noMatch, anchor, badge};
  }

  function normalized(text) {
    return text.normalize("NFKC").toLocaleLowerCase();
  }

  function resetFilters() {
    filters.reset();
    selectedDomain = "";
    selectedRoute = undefined;
  }

  function renderResults() {
    const terms = normalized(search.value.trim()).split(/\s+/).filter(Boolean);
    const filtered = Boolean(terms.length || selectedDomain || grade.value || reading.value || selectedRoute);
    const matches = ({work, searchText}) =>
      (!selectedRoute || selectedRoute.ids.has(work.id)) &&
      (!selectedDomain || work.domains.includes(selectedDomain)) &&
      (!grade.value || work.grade === grade.value) &&
      (!reading.value || work.reading === reading.value) &&
      terms.every((term) => searchText.includes(term));

    for (const [domain, control] of domainButtons) control.setAttribute("aria-pressed", String(domain === selectedDomain));
    for (const [id, anchor] of routeLinks) {
      if (id === selectedRoute?.id) anchor.setAttribute("aria-current", "true");
      else anchor.removeAttribute("aria-current");
    }

    let total = 0;
    let inScope = 0;
    let firstYear;
    yearJump.replaceChildren(new Option("定位年份", ""));
    for (const item of entries) {
      const inView = !scope || scope === item.era.id;
      item.section.hidden = !inView;
      const scopedHere = scope === item.era.id;
      item.only.textContent = scopedHere ? "全量浏览" : "仅看本时代";
      item.only.href = scopedHere ? "#era-" + item.era.id : "#only-" + item.era.id;
      item.only.setAttribute("aria-label", scopedHere ? "全量浏览，从 " + item.era.id + " 继续" : "仅看本时代 " + item.era.id);

      let count = 0;
      for (const [year, group] of item.groups) {
        let hits = 0;
        for (const entry of group.entries) {
          entry.card.hidden = !matches(entry);
          if (!entry.card.hidden) hits++;
        }
        count += hits;
        group.wrapper.hidden = !hits;
        if (hits && inView) {
          if (!firstYear) firstYear = {date: group.date, era: item.era.id};
          yearJump.add(new Option(scope ? year : item.era.id + " · " + year, group.date.id));
        }
      }
      const hasWorks = item.era.works.length > 0;
      item.section.classList.toggle("is-unmatched", filtered && !count);
      item.noMatch.hidden = count > 0;
      item.noMatch.textContent = hasWorks ? "本时代没有符合当前筛选的作品。" : "作品待补齐";
      item.count.textContent = count + (filtered ? " 部匹配" : " 部作品");
      item.badge.textContent = filtered || hasWorks ? String(count) : "待补齐";
      item.anchor.setAttribute("aria-label", item.era.id + " " + item.era.title +
        (filtered || hasWorks ? "，" + count + (filtered ? " 部匹配" : " 部作品") : "，待补齐"));
      total += count;
      if (inView) inScope += count;
    }

    const countLabel = filtered ? "全量命中 " + total + " 部" : total + " 部作品";
    const context = [selectedRoute?.title, scope ? scope + " 显示 " + inScope + " 部" : "", countLabel];
    resultCount.textContent = context.filter(Boolean).join(" · ");
    clearFilters.hidden = !filtered;
    showAll.hidden = !scope;
    find("#year-control").hidden = !firstYear;
    firstWork.hidden = !firstYear || Boolean(scope) || (!filtered && firstYear.era === entries[0].era.id);
    if (firstYear) firstWork.href = "#" + firstYear.date.id;
    scheduleSpy();
  }

  function highlight(id) {
    if (activeEra === id) return;
    activeEra = id;
    if (id === "all") allEraLink.setAttribute("aria-current", "location");
    else allEraLink.removeAttribute("aria-current");
    for (const item of entries) {
      if (item.era.id === id) item.anchor.setAttribute("aria-current", "location");
      else item.anchor.removeAttribute("aria-current");
    }
    eraJump.value = id;
  }

  function runScrollSpy() {
    spyFrame = 0;
    const visible = entries.filter((item) => !item.section.hidden);
    const readingLine = header.getBoundingClientRect().bottom + 30;
    let current = scope || "all";
    for (const item of visible) {
      if (item.section.getBoundingClientRect().top > readingLine) break;
      current = item.era.id;
    }
    if (visible.length && scrollY > 0 && Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight) {
      current = visible[visible.length - 1].era.id;
    }
    highlight(current);
  }

  function scheduleSpy() {
    if (!spyFrame) spyFrame = requestAnimationFrame(runScrollSpy);
  }

  function scrollToNode(node, smooth, scrollTarget = node) {
    if (!node) return;
    node.focus({preventScroll: true});
    scrollTarget.scrollIntoView({block: "start", behavior: smooth && !reducedMotion.matches ? "smooth" : "instant"});
    scheduleSpy();
  }

  function updateScope(nextScope) {
    scope = nextScope;
    renderResults();
  }

  function route(smooth) {
    let hash = location.hash.slice(1);
    try {
      hash = decodeURIComponent(hash);
    } catch {
      return;
    }
    lastHash = location.hash;
    const matchingEra = entries.find(({era}) => "era-" + era.id === hash || "only-" + era.id === hash);
    const matchingRoute = routes.find(({id}) => hash === "route-" + id || (hash === "software" && id === "program"));
    if (matchingEra) {
      updateScope(hash.startsWith("only-") ? matchingEra.era.id : "");
      highlight(matchingEra.era.id);
      scrollToNode(matchingEra.title, smooth, matchingEra.section);
    } else if (matchingRoute) {
      resetFilters();
      selectedRoute = matchingRoute;
      routePicker.open = true;
      updateScope("");
      scrollToNode(resultCount, smooth, filters);
    } else if (hash === "routes" || hash === "topics") {
      routePicker.open = true;
      scrollToNode(routePicker.querySelector("summary"), smooth, routePicker);
    } else if (hash === "approach") {
      scrollToNode(find("#approach-title"), smooth, find("#approach"));
    } else if (hash === "insights" || hash.startsWith("insights-")) {
      const item = hash === "insights"
        ? entries.find(({era}) => era.id === activeEra && era.insights.length)
          || entries.find(({era}) => era.insights.length)
          || entries.find(({era}) => era.id === activeEra) || entries[0]
        : entries.find(({insights}) => insights.id === hash);
      if (!item) return;
      if (scope && scope !== item.era.id) updateScope("");
      item.insights.open = true;
      scrollToNode(item.insights.querySelector("summary"), smooth);
    } else if (allWorks.has(hash)) {
      const {card, era} = allWorks.get(hash);
      if (card.hidden) resetFilters();
      updateScope(scope === era ? scope : "");
      card.querySelector(".work-guide").open = true;
      scrollToNode(card, smooth);
    } else if (hash.startsWith("year-")) {
      const target = document.getElementById(hash);
      if (target?.closest(".era-section")?.hidden) updateScope("");
      if (target && !target.parentElement?.hidden) scrollToNode(target, smooth);
    } else if (hash === "timeline" || hash === "all-eras" || !hash) {
      if (hash !== "all-eras") resetFilters();
      updateScope("");
      if (hash) scrollToNode(find("#timeline"), smooth);
    }
  }

  function navigate(hash) {
    if (location.hash !== hash) history.pushState(null, "", hash);
    route(true);
  }

  const allEraLink = jumpLink("全部时代（总计 " + workTotal + " 部）", "#all-eras", "era-link all-era-link");
  find("#era-nav").append(allEraLink);
  eraJump.add(new Option("全部时代 · " + workTotal + " 部", "all"));
  const entries = eras.map(createEra);
  events.append(...entries.map(({section}) => section));

  const domainButtons = new Map();
  for (const domain of domains) {
    const control = button(domain, "domain-chip");
    control.setAttribute("aria-pressed", "false");
    control.addEventListener("click", () => {
      selectedDomain = selectedDomain === domain ? "" : domain;
      renderResults();
    });
    find("#domain-chips").append(control);
    domainButtons.set(domain, control);
  }

  const routeLinks = new Map();
  for (const item of routes) {
    const anchor = jumpLink("", "#route-" + item.id, "route-option");
    const heading = element("div", "route-option-heading");
    heading.append(element("span", "route-title", item.title), element("span", "route-count", item.ids.size + " 部"));
    anchor.append(heading, element("p", "route-description", item.description));
    find("#route-list").append(anchor);
    routeLinks.set(item.id, anchor);
  }
  routePicker.hidden = !routes.length;

  filters.addEventListener("submit", (event) => event.preventDefault());
  search.addEventListener("input", renderResults);
  grade.addEventListener("change", renderResults);
  reading.addEventListener("change", renderResults);
  clearFilters.addEventListener("click", () => {
    resetFilters();
    const destination = scope ? "#only-" + scope : "#timeline";
    if (location.hash !== destination) history.replaceState(null, "", destination);
    lastHash = location.hash;
    renderResults();
    search.focus({preventScroll: true});
  });
  eraJump.addEventListener("change", () => navigate(eraJump.value === "all" ? "#all-eras" : "#era-" + eraJump.value));
  yearJump.addEventListener("change", () => {
    if (yearJump.value) navigate("#" + yearJump.value);
    yearJump.value = "";
  });
  document.addEventListener("click", (event) => {
    const anchor = event.target.closest("a[data-jump]");
    if (!anchor || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
        event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(anchor.getAttribute("href"));
  });
  window.addEventListener("scroll", scheduleSpy, {passive: true});
  window.addEventListener("resize", scheduleSpy);
  window.addEventListener("hashchange", () => {
    if (location.hash !== lastHash) route(false);
  });
  events.addEventListener("toggle", scheduleSpy, true);
  renderResults();
  route(false);
})();
