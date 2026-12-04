(() => {
  "use strict";

  const groups = [
    {
      id: "prehistory", title: "史前与传说",
      artEra: "paleolithic",
      eras: ["human-origins", "paleolithic", "neolithic", "legends"],
    },
    {
      id: "early", title: "早期王朝",
      eras: ["xia-shang-zhou", "spring-warring"],
    },
    {
      id: "imperial", title: "秦汉至隋唐",
      eras: ["qin-han", "three-jin-north-south", "sui-tang"],
    },
    {
      id: "song-yuan", title: "五代至宋元",
      eras: ["five-dynasties", "song-liao-jin", "yuan"],
    },
    {
      id: "ming-qing", title: "明代至清中叶",
      eras: ["ming", "qing"],
    },
    {
      id: "modern", title: "近现代中国",
      eras: ["late-qing", "republic", "modern"],
    },
  ];

  const typeClasses = new Map([
    ["考古发现", "archaeology"], ["历史事件", "event"], ["历史人物", "person"],
    ["神话传说", "myth"], ["社会文化", "culture"], ["深读专题", "research"],
  ]);

  const eraKeywords = {
    paleolithic: "原始社会 史前社会 旧石器",
    neolithic: "原始社会 史前社会 新石器",
    legends: "远古神话 上古传说",
    "xia-shang-zhou": "夏商西周 先秦",
    "spring-warring": "春秋战国 东周 先秦",
    "three-jin-north-south": "魏晋南北朝",
    "song-liao-jin": "辽宋夏金",
    yuan: "元朝",
    ming: "明代",
    qing: "清朝 清代",
    "late-qing": "清朝 清代 近代史",
    republic: "中华民国 近代史",
    modern: "新中国 当代中国 现代史",
  };

  const element = (id) => document.getElementById(id);
  const parts = window.HISTORY_PARTS;
  const researchParts = window.HISTORY_RESEARCH;
  const cultureParts = window.HISTORY_CULTURE || [];
  const perspectiveParts = window.HISTORY_PERSPECTIVES || [];
  const evidenceParts = window.HISTORY_EVIDENCE || [];
  const environmentParts = window.HISTORY_ENVIRONMENT || [];
  const readingParts = window.HISTORY_READING || [];
  const guidedParts = window.HISTORY_GUIDED || [];
  const valueParts = window.HISTORY_VALUE || [];
  const backgroundPart = window.HISTORY_STORY_CONTEXT;
  const backgroundById = new Map(backgroundPart?.groups.flatMap((group) =>
    group.ids.map((id) => [id, group])
  ) || []);
  const eras = [...researchParts.flatMap((part) => part.prelude ? [part.prelude] : []), ...parts.flatMap((part) => part.eras)];
  const sources = new Map(Object.entries(Object.assign({}, ...[...parts, ...researchParts, ...cultureParts, ...perspectiveParts, ...evidenceParts, ...environmentParts, ...readingParts, ...guidedParts, ...valueParts].map((part) => part.sources), backgroundPart?.sources)));
  const uniqueSourceKeys = [...new Map([...sources].map(([key, [, url]]) => [url, key])).values()];
  const eraMap = new Map(eras.map((era) => [era.id, era]));
  const groupMap = new Map(groups.map((group) => [group.id, group]));
  const groupByEra = new Map(groups.flatMap((group) => group.eras.map((id) => [id, group])));
  const stories = eras.flatMap((era) => era.entries.map((story) => ({ ...story, era })));
  const storyMap = new Map(stories.map((story) => [story.id, story]));
  const chapters = researchParts.flatMap((part) => part.chapters).map((chapter) => ({
    ...chapter, type: "深读专题", date: chapter.period, era: eraMap.get(chapter.era),
  }));
  const chapterMap = new Map(chapters.map((chapter) => [chapter.id, chapter]));
  const chaptersBefore = new Map();
  for (const chapter of chapters) {
    if (!chapter.before) continue;
    const attached = chaptersBefore.get(chapter.before) || [];
    attached.push(chapter);
    chaptersBefore.set(chapter.before, attached);
  }
  const entriesByEra = new Map(eras.map((era) => [
    era.id,
    era.entries.length
      ? era.entries.flatMap(({ id }) => [...(chaptersBefore.get(id) || []), storyMap.get(id)])
      : chapters.filter((chapter) => chapter.era === era),
  ]));
  const catalogItems = [...entriesByEra.values()].flat();
  const chaptersByEra = new Map([...entriesByEra].map(([id, entries]) => [
    id, entries.filter((item) => chapterMap.has(item.id)),
  ]));
  const chronologicalChapters = catalogItems.filter((item) => chapterMap.has(item.id));
  const chapterPositions = new Map(chronologicalChapters.map((chapter, index) => [chapter.id, index]));
  const parallels = new Map(researchParts.flatMap((part) => part.comparisons || []).map((panel) => [panel.id, panel]));
  const navLinks = document.querySelectorAll("[data-nav]");
  const timelineIndex = element("timeline-index");
  const timelineJump = element("timeline-jump");
  const timelineStream = element("timeline-stream");
  const query = element("story-query");
  const eraFilter = element("era-filter");
  const typeFilters = element("type-filters");
  const storyGrid = element("story-grid");
  const loadMore = element("load-more");
  const dialog = element("story-dialog");
  const closeButton = dialog.querySelector(".dialog-close");
  const dialogBody = element("dialog-body");
  const pageSize = 12;
  let storyLimit = pageSize;
  let activeType = "";
  let activeEra = "";
  let activeSection = "";
  let lastPageHash = "";
  let dialogOpener = null;
  let openedFromPage = false;

  const encode = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[character]));
  const normalize = (value) => String(value).normalize("NFKC").toLowerCase();
  const eraHref = (id) => "#era/" + id;
  const storyHref = (id) => "#story/" + id;
  const momentHref = (id) => "#moment/" + id;
  const chapterHref = (id) => "#chapter/" + id;
  const parallelHref = (id) => "#parallel/" + id;
  const searchText = new Map(catalogItems.map((item) => [
    item.id,
    normalize([
      item.title, item.date, item.type, item.lead, item.era.title, item.era.period, eraKeywords[item.era.id] || "",
      ...(chapterMap.has(item.id)
        ? [...item.phases.flatMap(({ title, date, text }) => [title, date, text]),
          ...item.people.flatMap(({ name, text }) => [name, text]), item.society.text, item.evidence.text]
        : [item.story, item.value, ...item.tags]),
      backgroundById.get(item.id)?.environment?.text,
      backgroundById.get(item.id)?.actors?.text,
    ].join(" ")),
  ]));

  function sourceLink(key) {
    const [title, url] = sources.get(key) || [];
    if (!title || !/^https?:\/\//i.test(url)) return "";
    return '<li><a href="' + encode(url) + '" target="_blank" rel="noopener noreferrer">' + encode(title) + "</a></li>";
  }

  function renderStoryBackground(id) {
    const background = backgroundById.get(id);
    if (!background) return "";

    const { environment, actors, links: relatedLinks = [] } = background;
    const links = relatedLinks.filter(({ href }) => href !== chapterHref(id));
    const sections = [environment, actors].filter(Boolean);
    const summary = environment && actors ? "看环境与各方处境" : environment ? "看当时的环境" : "看各方处境";
    const context = sections.map(({ label, text }) =>
      '<div><strong>' + encode(label) + '</strong><p>' + encode(text) + '</p></div>'
    ).join("");
    const references = [...new Set(sections.flatMap((section) => section.sources))];
    const related = links.length ? '<ul class="story-background-links">' + links.map(({ label, href }) =>
      '<li><a href="' + encode(href) + '">' + encode(label) + '</a></li>'
    ).join("") + "</ul>" : "";

    return '<details class="timeline-story-sources story-background"><summary>' + summary +
      '</summary><div class="story-background-body"><div class="story-background-grid">' + context +
      '</div>' + related + '<details class="story-background-evidence"><summary>查阅背景史料</summary><ul>' +
      references.map(sourceLink).join("") + "</ul></details></div></details>";
  }

  function typePill(story) {
    return '<span class="type-pill type-' + typeClasses.get(story.type) + '">' + encode(story.type) + "</span>";
  }

  function storyMeta(story) {
    return '<div class="story-meta">' + typePill(story) + "<span>" + encode(story.date) + "</span></div>";
  }

  function storyCard(story) {
    const href = chapterMap.has(story.id) ? chapterHref(story.id) : storyHref(story.id);
    return '<a class="story-card" href="' + href + '">' + storyMeta(story) +
      "<h3>" + encode(story.title) + "</h3><p>" + encode(story.lead) +
      '</p><p class="card-era">' + encode(story.era.title) + "</p></a>";
  }

  function timelineEvent(story) {
    return '<li class="timeline-event" id="moment-' + story.id + '" tabindex="-1"><p class="timeline-node-date">' + encode(story.date) +
      '</p><div class="timeline-event-card"><div class="timeline-event-heading"><h4>' + encode(story.title) + "</h4>" +
      typePill(story) + '</div><p class="timeline-event-lead">' + encode(story.lead) +
      '</p><details class="timeline-story-detail"><summary>展开故事与出处</summary><p class="timeline-story-text">' + encode(story.story) +
      '</p><div class="timeline-story-value"><strong>历史价值</strong><p>' + encode(story.value) +
      '</p></div><details class="timeline-story-sources"><summary>参考出处</summary><ul>' +
      story.sources.map(sourceLink).join("") + "</ul></details></details>" +
      renderStoryBackground(story.id) + "</div></li>";
  }

  function chapterNavigation(chapter) {
    const index = chapterPositions.get(chapter.id);
    const link = (position, relation, label) => {
      const target = chronologicalChapters[position];
      return target
        ? '<a href="' + chapterHref(target.id) + '" rel="' + relation + '"><span>' + label +
          "</span>" + encode(target.title) + "</a>"
        : "";
    };
    return '<nav class="research-navigation" aria-label="相邻深读专题">' +
      link(index - 1, "prev", "上一篇专题") + link(index + 1, "next", "下一篇专题") + "</nav>";
  }

  function timelineChapter(chapter) {
    const sections = [...chapter.phases, ...chapter.people, chapter.society, chapter.evidence];
    const references = [...new Set(sections.flatMap((section) => section.sources))];
    const citation = (key) => {
      const [title, url] = sources.get(key) || [];
      if (!title || !/^https?:\/\//i.test(url)) return "";
      const number = references.indexOf(key) + 1;
      return '<a class="research-citation" href="' + encode(url) + '" target="_blank" rel="noopener noreferrer" title="' +
        encode(title) + '" aria-label="出处 ' + number + '：' + encode(title) + '">[' + number + "]</a>";
    };
    const paragraph = (section) => encode(section.text) + " " + section.sources.map(citation).join("");
    const headingId = "chapter-title-" + chapter.id;
    const processId = "chapter-process-" + chapter.id;
    const people = chapter.people.length
      ? '<section><h5>' + (chapter.era.id === "legends" ? "传说中的人物" : "人物") + "</h5><dl>" +
        chapter.people.map((person) => "<div><dt>" + encode(person.name) + "</dt><dd>" + paragraph(person) + "</dd></div>").join("") +
        "</dl></section>"
      : "";
    const outline = '<ol class="research-outline" aria-label="事件过程提要">' + chapter.phases.map((phase) =>
      "<li><span>" + encode(phase.date) + "</span>" + encode(phase.title) + "</li>"
    ).join("") + "</ol>";
    return '<li class="timeline-event timeline-research" id="chapter-' + chapter.id + '" tabindex="-1">' +
      '<p class="timeline-node-date">' + encode(chapter.period) + "</p>" +
      '<article class="research-article" aria-labelledby="' + headingId + '">' +
      '<div class="timeline-event-heading"><h4 id="' + headingId + '">' + encode(chapter.title) + "</h4>" + typePill(chapter) +
      '</div><p class="research-lead">' + encode(chapter.lead) + "</p>" + outline +
      '<details class="research-reading"><summary>展开过程、人物和史料</summary>' +
      '<div class="research-process-heading"><h5 id="' + processId + '">事情怎样发展</h5>' +
      '<span class="research-swipe-note">横向滑动阅读</span></div>' +
      '<ol class="research-steps" role="list" tabindex="0" aria-labelledby="' + processId + '">' + chapter.phases.map((phase) =>
        '<li><p class="research-phase-date">' + encode(phase.date) + "</p><h6>" + encode(phase.title) +
        "</h6><p>" + paragraph(phase) + "</p></li>"
      ).join("") + '</ol><div class="research-context">' + people +
      "<section><h5>社会与生活</h5><p>" + paragraph(chapter.society) + "</p></section></div>" +
      '<div class="research-evidence"><h5>史料依据与争议</h5><p>' + paragraph(chapter.evidence) +
      '</p><details class="timeline-story-sources"><summary>本专题的参考出处</summary><ol>' +
      references.map(sourceLink).join("") + "</ol></details></div>" + chapterNavigation(chapter) + "</details>" +
      renderStoryBackground(chapter.id) + "</article></li>";
  }

  const parallelYear = (year) => year < 0 ? "前" + (-year) : String(year);

  function timelineComparison(panel) {
    const [start, end] = panel.range;
    const percent = (year) => (year - start) * 100 / (end - start);
    const chart = panel.rows.map((row) => {
      const [first, last] = row.years;
      const href = row.chapters.find((id) => chapterMap.has(id));
      const label = href ? '<a href="' + chapterHref(href) + '">' + encode(row.name) + "</a>" : "<strong>" + encode(row.name) + "</strong>";
      const range = parallelYear(first) + "—" + parallelYear(last) + "年";
      return '<li class="parallel-row"><div class="parallel-name">' + label + "<span>" + range +
        '</span></div><div class="parallel-track" aria-hidden="true"><span class="parallel-duration" style="--from:' +
        percent(first) + "%;--to:" + percent(last) + '%"></span></div></li>';
    }).join("");
    const summaryId = "parallel-summary-" + panel.id;
    return '<details class="parallel-panel" id="parallel-' + panel.id + '" data-parallel="' + panel.id + '" style="--year-position:' +
      percent(panel.selected) + '%"><summary id="' + summaryId + '">对照年代 · ' + encode(panel.title) +
      '</summary><div class="parallel-body"><label class="parallel-controls"><span>选一个年份</span>' +
      '<input type="range" data-parallel-year min="' + start + '" max="' + end + '" value="' + panel.selected +
      '" aria-label="' + encode(panel.title) + '的公元年份"></label>' +
      '<p class="parallel-result" aria-live="polite"></p><div class="parallel-scale" aria-hidden="true">' +
      panel.ticks.map((year, index) =>
        '<span' + (index === Math.floor(panel.ticks.length / 2) ? ' class="parallel-mid-tick"' : "") +
        ' style="--tick:' + percent(year) + '%">' + parallelYear(year) + "</span>"
      ).join("") +
      '</div><ul class="parallel-chart" aria-labelledby="' + summaryId + '">' + chart + "</ul>" +
      '<p class="parallel-note">' + encode(panel.note) + "</p>" +
      '<ul class="parallel-sources">' + panel.sources.map(sourceLink).join("") + "</ul></div></details>";
  }

  function showParallelYear(container, year) {
    const panel = parallels.get(container.dataset.parallel);
    const [start, end] = panel.range;
    const activeNames = [];
    container.style.setProperty("--year-position", (year - start) * 100 / (end - start) + "%");
    container.querySelector("[data-parallel-year]").setAttribute("aria-valuetext", "公元" + parallelYear(year) + "年");
    container.querySelectorAll(".parallel-row").forEach((item, index) => {
      const row = panel.rows[index];
      const isActive = year >= row.years[0] && year <= row.years[1];
      if (isActive) activeNames.push(row.name);
      item.classList.toggle("is-active", isActive);
    });
    const active = activeNames.length ? activeNames.join("、") : "暂无该年条目";
    container.querySelector(".parallel-result").textContent = "公元" + parallelYear(year) + "年 · " + active;
  }

  function timelineEra(era) {
    const group = groupByEra.get(era.id);
    const titleId = "timeline-title-" + era.id;
    const art = (group?.artEra || group?.eras[0]) === era.id
      ? '<div class="era-art timeline-era-art group-art-' + group.id + '" aria-hidden="true"></div>'
      : "";
    const progressTitle = era.id === "legends" ? "传说与社会观念" : "社会与时代发展";
    const progress = era.progress.length
      ? '<section class="timeline-progress"><h4>' + progressTitle + "</h4><dl>" + era.progress.map(({ title, text }) =>
        "<div><dt>" + encode(title) + "</dt><dd>" + encode(text) + "</dd></div>"
      ).join("") + "</dl></section>"
      : "";
    return '<section class="timeline-era" id="timeline-era-' + era.id + '" aria-labelledby="' + titleId +
      '"><header class="timeline-era-header"><div class="timeline-era-copy"><p class="timeline-era-period">' +
      encode(era.period) + '</p><h3 id="' + titleId + '" tabindex="-1">' + encode(era.title) +
      '</h3><p class="timeline-era-kicker">' + encode(era.kicker) + '</p><p class="timeline-era-summary">' +
      encode(era.summary) + "</p>" + (culture?.linkForEra(era.id) || "") +
      (reading?.linkForEra?.(era.id) || "") + "</div>" + art + '</header>' +
      (historyValue?.renderEra(era.id) || "") +
      (perspectives?.timelineForEra(era.id) || "") + (environment?.timelineForEra(era.id) || "") + progress +
      [...parallels.values()].filter((panel) => panel.era === era.id).map(timelineComparison).join("") +
      '<ol class="timeline-events" role="list">' +
      entriesByEra.get(era.id).map((item) => chapterMap.has(item.id) ? timelineChapter(item) : timelineEvent(item)).join("") + "</ol></section>";
  }

  function renderTimeline() {
    timelineIndex.innerHTML = '<p class="timeline-index-label">跳转时代</p>' + groups.map((group) =>
      '<div class="timeline-index-group"><p>' + encode(group.title) + "</p>" +
      group.eras.filter((id) => eraMap.has(id)).map((id) => {
        const eraChapters = chaptersByEra.get(id);
        const chapterMenu = eraChapters.length
          ? '<details class="timeline-index-chapters"><summary aria-label="' + encode(eraMap.get(id).title) +
            '的深读专题">本时代专题</summary>' + eraChapters.map((chapter) =>
            '<a href="' + chapterHref(chapter.id) + '">' + encode(chapter.title) + "</a>"
          ).join("") + "</details>"
          : "";
        return '<a href="' + eraHref(id) + '" data-era="' + id + '">' + encode(eraMap.get(id).title) + "</a>" + chapterMenu;
      }).join("") + "</div>"
    ).join("");
    timelineStream.innerHTML = eras.map(timelineEra).join("");
    const parallelIndex = element("parallel-index");
    parallelIndex.hidden = !parallels.size;
    parallelIndex.innerHTML = "<span>并行年代对照</span>" + [...parallels.values()].map((panel) =>
      '<a href="' + parallelHref(panel.id) + '">' + encode(panel.shortTitle || panel.title) + "</a>"
    ).join("");
  }

  function updateNav(section) {
    if (activeSection === section) return;
    activeSection = section;
    navLinks.forEach((link) => {
      if (link.dataset.nav === section) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function visit(target, focusTarget = target) {
    target.scrollIntoView({ block: "start" });
    focusTarget?.focus({ preventScroll: true });
  }

  function updateActiveEra(id) {
    if (id === activeEra) return;
    activeEra = id;
    timelineJump.value = id;
    const before = timelineIndex.querySelector("[aria-current]");
    const current = timelineIndex.querySelector('[data-era="' + id + '"]');
    before?.removeAttribute("aria-current");
    if (!current) return;
    current.setAttribute("aria-current", "location");
    const linkBounds = current.getBoundingClientRect();
    const indexBounds = timelineIndex.getBoundingClientRect();
    if (linkBounds.top < indexBounds.top) timelineIndex.scrollTop += linkBounds.top - indexBounds.top - 8;
    if (linkBounds.bottom > indexBounds.bottom) timelineIndex.scrollTop += linkBounds.bottom - indexBounds.bottom + 8;
  }

  function showStory(story) {
    const index = story.era.entries.findIndex(({ id }) => id === story.id);
    const previous = story.era.entries[index - 1];
    const next = story.era.entries[index + 1];
    const adjacentStory = (item, label, relation) => item
      ? '<a data-adjacent-story rel="' + relation + '" href="' + storyHref(item.id) + '"><span>' +
        label + "</span>" + encode(item.title) + "</a>"
      : "";
    dialogBody.innerHTML = storyMeta(story) +
      '<h2 id="dialog-title" tabindex="-1">' + encode(story.title) + '</h2><p class="story-lead">' + encode(story.lead) +
      '</p><p class="story-text">' + encode(story.story) +
      '</p><section class="story-value"><h3>历史价值</h3><p>' + encode(story.value) +
      '</p></section>' + renderStoryBackground(story.id) +
      '<section class="story-sources"><h3>参考出处</h3><ul>' + story.sources.map(sourceLink).join("") +
      '</ul></section><div class="story-tags" aria-label="故事主题">' +
      story.tags.map((tag) => "<span>" + encode(tag) + "</span>").join("") +
      '</div><a class="dialog-era" href="' + momentHref(story.id) + '">在时间线中查看</a>' +
      '<nav class="story-pagination" aria-label="同一时代的相邻故事">' +
      adjacentStory(previous, "上一篇", "prev") + adjacentStory(next, "下一篇", "next") + "</nav>";
    if (!dialog.open) dialog.showModal();
    dialogBody.scrollTop = 0;
  }

  function route() {
    const hash = location.hash;
    const [page, id] = hash.slice(1).split("/");
    if (page === "story" && storyMap.has(id)) {
      const story = storyMap.get(id);
      if (!openedFromPage) {
        lastPageHash = momentHref(story.id);
        updateNav("era-map");
        updateActiveEra(story.era.id);
        element("moment-" + id).scrollIntoView({ block: "start" });
      }
      showStory(story);
      return;
    }

    if (dialog.open) {
      dialog.close();
      const returnToOpener = openedFromPage && hash === lastPageHash && dialogOpener?.isConnected;
      const opener = dialogOpener;
      dialogOpener = null;
      openedFromPage = false;
      if (returnToOpener) {
        opener.focus({ preventScroll: true });
        return;
      }
    }

    const eraId = page === "group" ? groupMap.get(id)?.eras.find((key) => eraMap.has(key)) : id;
    if ((page === "era" || page === "group") && eraMap.has(eraId)) {
      updateNav("era-map");
      updateActiveEra(eraId);
      visit(element("timeline-era-" + eraId), element("timeline-title-" + eraId));
    } else if (page === "moment" && storyMap.has(id)) {
      updateNav("era-map");
      updateActiveEra(storyMap.get(id).era.id);
      const target = element("moment-" + id);
      target.querySelector(".timeline-story-detail").open = true;
      visit(target);
    } else if (page === "chapter" && chapterMap.has(id)) {
      updateNav("era-map");
      updateActiveEra(chapterMap.get(id).era.id);
      timelineJump.value = "chapter/" + id;
      const target = element("chapter-" + id);
      target.querySelector(".research-reading").open = true;
      visit(target);
    } else if (page === "parallel" && parallels.has(id)) {
      const panel = element("parallel-" + id);
      updateNav("era-map");
      updateActiveEra(parallels.get(id).era);
      panel.open = true;
      visit(panel, panel.querySelector("summary"));
    } else if (page === "perspective" && perspectives?.hasRoute?.(id)) {
      updateNav("era-map");
      updateActiveEra(perspectives.eraForRoute(id));
      perspectives.open(id);
    } else if (page === "perspective" && id === "coverage" && perspectives) {
      updateNav("culture");
      perspectives.openCoverage();
    } else if (page === "environment" && environment?.eraFor(id)) {
      updateNav("era-map");
      updateActiveEra(environment.eraFor(id));
      environment.openRecord(id);
    } else if (page === "environment" && id === "index" && environment) {
      updateNav("era-map");
      environment.openIndex();
    } else if (page === "reading" && reading?.hasRoute(id)) {
      updateNav("era-map");
      reading.open(id);
    } else if (historyValue?.hasRoute(page, id)) {
      updateNav("era-map");
      const valueEra = historyValue.eraFor(page, id);
      if (valueEra) updateActiveEra(valueEra);
      historyValue.open(page, id);
    } else if (page === "culture" && culture) {
      updateNav("culture");
      culture.open(id);
    } else if (page === "era-map") {
      updateNav(page);
      visit(element(page), element("era-title"));
    } else if (["overview", "story-index", "sources"].includes(page)) {
      updateNav(page);
    } else {
      updateNav("overview");
    }
  }

  function closeStory() {
    if (openedFromPage) {
      history.back();
      return;
    }
    history.replaceState(null, "", lastPageHash || "#story-index");
    route();
  }

  function renderCatalog() {
    const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    const filtered = catalogItems.filter((story) =>
      (!activeType || story.type === activeType) &&
      (!eraFilter.value || story.era.id === eraFilter.value) &&
      terms.every((term) => searchText.get(story.id).includes(term))
    );
    const count = Math.min(storyLimit, filtered.length);
    element("result-count").textContent = count < filtered.length
      ? "显示 " + count + " / " + filtered.length + " 篇"
      : "共 " + filtered.length + " 篇";
    storyGrid.innerHTML = count
      ? filtered.slice(0, count).map(storyCard).join("")
      : '<div class="empty">没有找到匹配的故事。<button class="text-button" type="button" data-clear-filters>清除筛选</button></div>';
    loadMore.hidden = count >= filtered.length;
    return count;
  }

  function applyFilters() {
    storyLimit = pageSize;
    typeFilters.querySelectorAll("button").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.value === activeType));
    });
    renderCatalog();
  }

  function focusSearch() {
    if (location.hash !== "#story-index") location.hash = "#story-index";
    element("story-index").scrollIntoView();
    query.focus({ preventScroll: true });
  }

  element("era-count").textContent = eras.length;
  element("story-count").textContent = stories.length;
  element("chapter-count").textContent = chapters.length;
  element("data-error").hidden = parts.length === document.querySelectorAll('[data-history="short"]').length &&
    researchParts.length === document.querySelectorAll('[data-history="research"]').length;
  const culture = window.setupCultureArchive?.({ eras, collections: cultureParts, chaptersByEra, encode, sourceLink, visit });
  if (culture) element("culture-error").hidden = cultureParts.length === document.querySelectorAll('[data-history="culture"]').length;
  const perspectives = window.setupPerspectives?.({ eras, collections: perspectiveParts, evidenceParts, encode, sourceLink, visit });
  if (perspectives) {
    element("perspective-error").hidden = perspectiveParts.length === document.querySelectorAll('[data-history="perspectives"]').length &&
      evidenceParts.length === document.querySelectorAll('[data-history="evidence"]').length;
    element("perspective-jump").hidden = !perspectiveParts.length;
  }
  const environment = window.setupEnvironment?.({ eras, collections: environmentParts, encode, sourceLink, visit });
  if (environment) {
    element("environment-error").hidden = environmentParts.length === document.querySelectorAll('[data-history="environment"]').length;
    element("environment-jump").hidden = !environmentParts.length;
  }
  const reading = window.setupReading?.({ collections: readingParts, guidedParts, encode, sourceLink, visit });
  if (reading) {
    element("reading-error").hidden = readingParts.length === document.querySelectorAll('[data-history="reading"]').length &&
      guidedParts.length === document.querySelectorAll('[data-history="guided"]').length;
    element("reading-jump").hidden = !readingParts.length;
  }
  const historyValue = window.setupHistoryValue?.({ eras, parts: valueParts, encode, sourceLink, visit });
  const valueError = element("value-error");
  if (valueError) {
    valueError.hidden = Boolean(historyValue) &&
      valueParts.length === document.querySelectorAll('[data-history="value"]').length;
  }
  renderTimeline();
  timelineStream.querySelectorAll("[data-parallel]").forEach((panel) =>
    showParallelYear(panel, Number(panel.querySelector("input").value))
  );
  timelineStream.addEventListener("input", (event) => {
    if (event.target.matches("[data-parallel-year]")) {
      showParallelYear(event.target.closest("[data-parallel]"), Number(event.target.value));
    }
  });
  const eraOptions = eras.map((era) =>
    '<option value="' + era.id + '">' + encode(era.title) + "</option>"
  ).join("");
  eraFilter.insertAdjacentHTML("beforeend", eraOptions);
  timelineJump.insertAdjacentHTML("beforeend", eras.map((era) =>
    '<optgroup label="' + encode(era.title) + '"><option value="' + era.id + '">' + encode(era.title) +
    " · 总览</option>" + chaptersByEra.get(era.id).map((chapter) =>
      '<option value="chapter/' + chapter.id + '">' + encode(chapter.title) + "</option>"
    ).join("") + "</optgroup>"
  ).join(""));
  typeFilters.innerHTML = ["", ...typeClasses.keys()].map((type) =>
    '<button type="button" value="' + encode(type) + '" aria-pressed="' + String(type === "") + '">' +
    encode(type || "全部类型") + "</button>"
  ).join("");
  element("source-library-title").textContent = "浏览参考资料（" + uniqueSourceKeys.length + " 条）";
  element("source-list").innerHTML = uniqueSourceKeys.map(sourceLink).join("");
  renderCatalog();

  element("catalog-form").addEventListener("submit", (event) => event.preventDefault());
  query.addEventListener("input", applyFilters);
  eraFilter.addEventListener("change", applyFilters);
  typeFilters.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    activeType = button.value;
    applyFilters();
  });
  element("story-grid").addEventListener("click", (event) => {
    if (!event.target.closest("[data-clear-filters]")) return;
    query.value = "";
    eraFilter.value = "";
    activeType = "";
    applyFilters();
    query.focus();
  });
  loadMore.addEventListener("click", () => {
    const firstNew = storyLimit;
    storyLimit += pageSize;
    renderCatalog();
    storyGrid.children[firstNew]?.focus();
  });
  timelineJump.addEventListener("change", () => {
    if (!timelineJump.value) return;
    const href = timelineJump.value.startsWith("chapter/") ? "#" + timelineJump.value : eraHref(timelineJump.value);
    if (location.hash === href) route();
    else location.hash = href;
  });
  document.querySelector("[data-search-shortcut]").addEventListener("click", focusSearch);
  document.addEventListener("keydown", (event) => {
    if (event.key === "/" && !event.ctrlKey && !event.altKey && !event.metaKey && !dialog.open &&
        !event.target.matches("input, textarea, select, [contenteditable]")) {
      event.preventDefault();
      focusSearch();
    }
  });
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a");
    const href = link?.getAttribute("href");
    if (href?.startsWith("#story/") && storyMap.has(href.slice(7))) {
      event.preventDefault();
      if (link.hasAttribute("data-adjacent-story")) {
        history.replaceState(null, "", href);
        route();
        element("dialog-title").focus({ preventScroll: true });
        return;
      }
      lastPageHash = location.hash;
      dialogOpener = link;
      openedFromPage = true;
      history.pushState(null, "", href);
      route();
    } else if (href?.includes("/") && location.hash === href) {
      event.preventDefault();
      route();
    }
  });
  closeButton.addEventListener("click", closeStory);
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeStory();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) closeStory();
  });

  const header = document.querySelector(".site-header");
  const pageSections = [...navLinks].map((link) => element(link.dataset.nav));
  const timelineSections = eras.map((era) => element("timeline-era-" + era.id));
  let scrollFrame = 0;

  function syncReadingPosition() {
    scrollFrame = 0;
    const headerBottom = header.getBoundingClientRect().bottom;
    const section = pageSections.findLast((item) => item.getBoundingClientRect().top <= headerBottom + 32);
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
    updateNav(atBottom ? "sources" : section?.id || "overview");
    const readingEdge = headerBottom + timelineJump.offsetHeight + 76;
    const index = timelineSections.findLastIndex((item) => item.getBoundingClientRect().top <= readingEdge);
    updateActiveEra(eras[Math.max(0, index)]?.id || "");
  }

  function queuePositionSync() {
    if (!scrollFrame) scrollFrame = requestAnimationFrame(syncReadingPosition);
  }

  window.addEventListener("scroll", queuePositionSync, { passive: true });
  window.addEventListener("resize", queuePositionSync);
  window.addEventListener("hashchange", route);
  route();
  queuePositionSync();
})();
