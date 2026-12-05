(() => {
  "use strict";

  const { eras, recordsByEra, groups, sources, categories, through, guides, threads } = window.HUAXIA_CHRONOLOGY;
  const element = id => document.getElementById(id);
  const escape = value => String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
  const anchor = record => "#record-" + record.id;
  const periodAnchor = era => "#period-" + era.id;
  const civilianPeriodAnchor = era => "#civilian-period-" + era.id;
  const screenPeriodAnchor = era => "#screen-period-" + era.id;
  const reviewAnchor = record => "#source-review-" + record.id;
  const reviewPeriodAnchor = era => "#source-period-" + era.id;
  const emotionAnchor = record => "#emotion-story-" + record.id;
  const transitionJudgmentLinks = {
    "emotion-treachery-zhao-gao": ["兴衰史评 · 李斯与赵高 · 沙丘传诏", "../transitions/rulers.html#judgment-li-si-zhao-gao"],
    "guard-ancient-wuzhangyuan": ["兴衰史评 · 诸葛亮屯田与五丈原的将士", "../transitions/rulers.html#judgment-zhuge-liang"],
    "return-yue-fei-withdrawal": ["兴衰史评 · 岳飞班师 · 送粮的人往哪里去", "../transitions/rulers.html#judgment-yue-fei-qin-hui"],
    "emotion-treachery-qin-hui": ["兴衰史评 · 秦桧与岳飞案的文书", "../transitions/rulers.html#judgment-yue-fei-qin-hui"],
    "guard-middle-yu-qian-beijing": ["兴衰史评 · 于谦与守城的北京军民", "../transitions/rulers.html#judgment-yu-qian"],
    "emotion-treachery-duomen": ["兴衰史评 · 于谦出事后，为什么要查他的家", "../transitions/rulers.html#judgment-yu-qian"],
    "emotion-exp-hai-rui": ["兴衰史评 · 海瑞怎样上疏，身后怎样被纪念", "../transitions/rulers.html#judgment-yan-song-hai-rui"],
    "emotion-horizon-zhang-juzheng": ["兴衰史评 · 张居正身后何以追夺和查抄", "../transitions/rulers.html#judgment-zhang-juzheng"],
    "guard-mq-ningyuan": ["兴衰史评 · 袁崇焕在宁远守城时谁管粮", "../transitions/rulers.html#judgment-yuan-chonghuan-mao-wenlong"],
    "emotion-folk-she-guardian": ["兴衰史评 · 后人如何守护袁崇焕墓", "../transitions/rulers.html#judgment-yuan-chonghuan-mao-wenlong"],
    "late-sino-japanese-war": ["兴衰史评 · 李鸿章赴马关谈判的原条目", "../transitions/rulers.html#judgment-li-hongzhang"],
  };
  function transitionJudgment(record) {
    const judgment = transitionJudgmentLinks[record.id];
    return judgment ? '<p class="related-links"><a href="' + escape(judgment[1]) + '">' +
      escape(judgment[0]) + '</a></p>' : "";
  }
  const emotionPeriodAnchor = era => "#emotion-period-" + era.id;
  const guardPeriodAnchor = era => "#guard-period-" + era.id;
  const stageAnchor = (era, position) => "#stage-" + era.id + "-" + (position + 1);
  const guideStages = era => guides[era.id]?.stages || era.progress;
  const destination = record => record.kind === "featured" || record.kind === "guide" ? record.url : anchor(record);
  const label = record => record.label || categories[record.kind];
  const connectionFields = [
    ["people", "人物"],
    ["places", "地方"],
    ["viewpoints", "群体与身份"],
  ];
  const valueConcepts = [
    { id: "home", title: "守家", label: "守家", summary: "从居民的立场看，家是亲人、住处和生计。能让谁留、让谁走、让谁回来，都影响守城对当地人的意义。", terms: ["护乡"] },
    { id: "solidarity", title: "义气", label: "义气与互助", summary: "在应募接应、寻亲、分粮和收容的记录里，看谁肯承担一部分风险与开支，又有哪些人因此得到帮助。", terms: ["互助"] },
    { id: "courage", title: "勇气", label: "勇气与孤勇", summary: "援兵未到、消息不全的时候，仍有人守城、报信、求援或照顾别人。具体的行动与当时的代价，可以一起读。", terms: ["孤勇"] },
    { id: "memory", title: "情怀", label: "情怀与记忆", summary: "求归的奏疏、亲人的祭稿、后来的纪念和争论，留下的是不同年代、不同的人怎样理解牵挂和责任。", terms: ["乡情", "记忆"] },
    { id: "care", title: "军纪与照护", label: "军队的精气神", summary: "从组织和行动看一支军队怎样担责，怎样对待同袍、伤者和当地居民。命令、实际做法与事后回忆可以对读。", terms: ["精气神", "军纪", "照护"] },
  ];
  const conceptByTitle = new Map(valueConcepts.map(concept => [concept.title, concept]));
  const emotionTones = new Map([
    ["admiration", "敬佩与振奋"],
    ["relief", "欣慰与感动"],
    ["grief", "悲痛与惋惜"],
    ["anger", "愤怒与不平"],
    ["dilemma", "两难与复杂"],
    ["longing", "思念与牵挂"],
  ]);
  const emotionMotifs = new Map([
    ["loyalty-injustice", "忠烈与冤屈"],
    ["last-stand", "孤军与死守"],
    ["treachery-collapse", "奸佞与溃败"],
    ["unfulfilled", "志业未竟"],
    ["home-and-country", "家国别离"],
    ["unsung-devotion", "隐姓与奉献"],
    ["cultural-flame", "文脉与风骨"],
    ["ordinary-courage", "乱世守望"],
  ]);
  const legacyFields = [
    ["honors", "迟到的公道与追封"],
    ["laterVoices", "后世人物的认知与留存"],
    ["impact", "留下了什么影响"],
    ["appraisal", "后世整体评价"],
    ["actions", "谁效仿并践行了这份情怀"],
  ];

  const featuredRows = [...document.querySelectorAll("#entries > li")];
  for (const row of featuredRows) {
    const link = row.querySelector("h3 a");
    const era = eras.find(period => period.id === row.dataset.era);
    const periodRecords = recordsByEra.get(era.id);
    const after = periodRecords.findIndex(record => record.id === row.dataset.after);
    periodRecords.splice(after < 0 ? periodRecords.length : after + 1, 0, {
      id: "feature-" + link.getAttribute("href").replace(/^entries\/|\.html$/g, ""),
      title: link.textContent,
      kind: "featured",
      date: row.querySelector(".period strong, .period time").textContent,
      lead: row.querySelector(".entry p").textContent,
      tags: [row.querySelector(".tags").textContent],
      people: (row.dataset.person || "").split("、").filter(Boolean),
      places: (row.dataset.place || "").split("、").filter(Boolean),
      url: link.getAttribute("href"),
      era,
    });
  }
  const records = [...recordsByEra.values()].flat();
  const byId = new Map(records.map(record => [record.id, record]));
  const threadById = new Map(threads.map(thread => [thread.id, thread]));
  const yearOf = record => record.year;
  const civilianYearOf = record => record.civilian?.year;
  const datedSequence = (items, getYear) => items.filter(record => Number.isInteger(getYear(record)))
    .sort((left, right) => getYear(left) - getYear(right));
  const guardRecords = datedSequence(records.filter(record => record.values?.length && record.guard !== false), yearOf);
  const civilianRecords = datedSequence(records, civilianYearOf);
  function datedReadingEntries(entries) {
    return datedSequence(entries.flatMap(entry => {
      const record = byId.get(entry.record);
      return record ? [{
        ...entry,
        record,
        era: record.era,
        date: entry.date || record.date,
        year: entry.year ?? record.year ?? record.civilian?.year,
      }] : [];
    }), yearOf);
  }

  const screenStories = datedReadingEntries(window.HUAXIA_SCREEN_STORIES);
  const screenByRecord = new Map(screenStories.map(entry => [entry.record.id, entry]));
  const screenByRelatedEmotion = new Map();
  for (const entry of screenStories) {
    for (const id of entry.relatedEmotions || []) {
      if (!screenByRelatedEmotion.has(id)) screenByRelatedEmotion.set(id, []);
      screenByRelatedEmotion.get(id).push(entry);
    }
  }
  const sourceReviews = datedReadingEntries(window.HUAXIA_SOURCE_REVIEWS);
  const reviewByRecord = new Map(sourceReviews.map(entry => [entry.record.id, entry]));
  const emotionStories = datedReadingEntries(window.HUAXIA_EMOTION_STORIES);
  const emotionByRecord = new Map(emotionStories.map((entry, index) => [entry.record.id, { ...entry, index }]));
  const emotionFilters = ["emotion-tone", "emotion-motif", "emotion-era"].map(element);
  const favoritesOnly = element("emotion-favorites-only");
  const favoriteStorageKey = "huaxia-yinanping-favorites-v1";
  let emotionFavorites = readEmotionFavorites() || new Set();
  let lastRandomEmotion = "";
  let activeView = "emotions";
  let readerTrigger;
  let readerReturnHash = "";
  const reader = element("story-reader");
  const viewPanels = [...document.querySelectorAll("[data-view]")];
  const viewLinks = [...document.querySelectorAll(".view-switch a")];
  const masthead = document.querySelector(".story-masthead");
  function updateHeaderOffset() {
    document.documentElement.style.setProperty("--story-header-height", masthead.offsetHeight + "px");
  }
  updateHeaderOffset();
  new ResizeObserver(updateHeaderOffset).observe(masthead);

  function readEmotionFavorites() {
    try {
      const saved = JSON.parse(localStorage.getItem(favoriteStorageKey) || "[]");
      return new Set(Array.isArray(saved) ? saved.filter(id => typeof id === "string") : []);
    } catch {
      return null;
    }
  }

  function countByEra(sequence) {
    const counts = new Map();
    for (const record of sequence) {
      counts.set(record.era.id, (counts.get(record.era.id) || 0) + 1);
    }
    return counts;
  }

  const guardCounts = countByEra(guardRecords);
  const civilianCounts = countByEra(civilianRecords);
  const screenCounts = countByEra(screenStories);
  const reviewCounts = countByEra(sourceReviews);
  const emotionCounts = countByEra(emotionStories);

  function referenceLinks(references) {
    const links = references.filter(([, url]) => /^https?:\/\//i.test(url)).map(([name, url]) =>
      '<a href="' + escape(url) + '">' + escape(name) + "</a>",
    );
    return links.length ? '<p class="record-sources">' + links.join(" · ") + "</p>" : "";
  }

  function sourceLinks(keys = []) {
    return referenceLinks([...new Set(keys)].map(key => sources.get(key)).filter(Boolean));
  }

  function guideRefs(ids = []) {
    const links = ids.map(id => byId.get(id)).filter(Boolean).map(record =>
      '<a href="' + escape(destination(record)) + '">' + escape(record.title) + "</a>",
    );
    return links.length ? '<p class="guide-refs">' + links.join(" · ") + "</p>" : "";
  }

  function renderStage(title, stage) {
    return '<summary><span class="stage-title">' + escape(title) + "</span>" +
      (stage.brief ? '<span class="stage-brief">' + escape(stage.brief) + "</span>" : "") +
      '</summary><div class="stage-body"><p>' + escape(stage.text) + "</p>" + guideRefs(stage.refs) + "</div>";
  }

  function renderGuide(era, guide, index) {
    const stages = guideStages(era);
    const human = guide?.human;
    return '<details class="era-guide"' + (index === 0 ? " open" : "") + "><summary>时期提要 <span>" +
      stages.length + '个阶段</span></summary><div class="stage-controls"><button class="text-button" type="button" data-toggle-stages>展开本期详细经过</button></div>' +
      '<ol class="stages">' + stages.map((stage, position) =>
        '<li><details class="stage-detail" id="' + stageAnchor(era, position).slice(1) + '">' +
          renderStage(stage.title, stage) + "</details></li>",
      ).join("") + "</ol>" +
      (human ? '<details class="stage-detail human-note">' +
        renderStage("这个时代的人怎样生活", human) + "</details>" : "") + "</details>";
  }

  function renderRecord(record) {
    const heading = '<span class="record-date">' + escape(record.date) + '</span><span class="record-name">' +
      escape(record.title) + '</span><span class="record-label">' + escape(label(record)) + "</span>" +
      (record.lead ? '<span class="record-teaser">' + escape(record.lead) + "</span>" : "");
    const id = "record-" + escape(record.id);
    if (record.kind === "featured") {
      return '<a class="record featured-record" id="' + id + '" href="' + escape(record.url) + '">' + heading + "</a>";
    }
    return '<details class="record" id="' + id + '" data-record="' + escape(record.id) + '"><summary>' +
      heading + '</summary><div class="record-body"></div></details>';
  }

  function renderCatalog(era) {
    const periodRecords = recordsByEra.get(era.id);
    return groups.map(group => {
      const items = periodRecords.filter(record => group.kinds.includes(record.kind));
      return items.length ? '<details class="record-group"><summary>' + escape(group.title) +
        " <span>" + items.length + '条</span></summary><div class="record-list">' +
        items.map(renderRecord).join("") + "</div></details>" : "";
    }).join("");
  }

  function renderEra(era, index) {
    const guide = guides[era.id];
    const next = eras[index + 1];
    const directory = connectionFields.filter(([key]) =>
      recordsByEra.get(era.id).some(record => record[key]?.length),
    ).map(([key, name]) =>
      '<a href="#connections" data-connection-kind="' + key + '" data-connection-era="' + escape(era.id) +
      '" data-connection-query="">查' + name + "</a>",
    );
    const guardCount = guardCounts.get(era.id);
    if (guardCount) {
      directory.push('<a href="' + guardPeriodAnchor(era) + '">守城与远征 · ' + guardCount + '篇</a>');
    }
    const civilianCount = civilianCounts.get(era.id);
    if (civilianCount) {
      directory.push('<a href="' + civilianPeriodAnchor(era) + '">民间故事 · ' + civilianCount + '篇</a>');
    }
    const emotionCount = emotionCounts.get(era.id);
    if (emotionCount) {
      directory.push('<a href="' + emotionPeriodAnchor(era) + '">情绪与故事 · ' + emotionCount + '篇</a>');
    }
    const screenCount = screenCounts.get(era.id);
    if (screenCount) {
      directory.push('<a href="' + screenPeriodAnchor(era) + '">作品对读 · ' + screenCount + '篇</a>');
    }
    const reviewCount = reviewCounts.get(era.id);
    if (reviewCount) {
      directory.push('<a href="' + reviewPeriodAnchor(era) + '">史料对读 · ' + reviewCount + '篇</a>');
    }
    return '<article class="era" id="' + periodAnchor(era).slice(1) + '">' +
      '<header><p class="era-date">' + escape(era.period) + "</p><h3>" + escape(era.title) +
      '</h3><p class="era-lead">' + escape(guide?.lead || era.summary) + "</p></header>" +
      (directory.length ? '<nav class="era-lookup" aria-label="' + escape(era.title) +
        '索引">' + directory.join(" · ") + "</nav>" : "") +
      renderGuide(era, guide, index) + renderCatalog(era) +
      '<nav class="era-navigation" aria-label="' + escape(era.title) + '阅读导航"><a href="#period-index">时期目录</a>' +
      (next ? '<a href="' + periodAnchor(next) + '">接着读 · ' + escape(next.title) + ' →</a>' : "") + "</nav>" +
      "</article>";
  }

  function renderThread(thread) {
    return '<details class="thread-track" id="thread-' + escape(thread.id) + '"><summary><span class="stage-title">' +
      escape(thread.title) + '</span><span class="stage-brief">' + escape(thread.lead) +
      '</span><span class="thread-count">' + thread.chapters.length + '篇</span></summary><ol>' +
      thread.chapters.map(chapter => {
        const record = byId.get(chapter.id);
        return '<li><p class="thread-date">' + escape(record.era.title + " · " + chapter.date) +
          '</p><h3><a href="' + escape(destination(record)) + '">' + escape(chapter.title) +
          '</a></h3><p>' + escape(chapter.brief) + "</p></li>";
      }).join("") + "</ol></details>";
  }

  function renderConnections(record) {
    const groups = connectionFields.flatMap(([key, label]) => {
      const names = record[key] || [];
      return names.length ? ["<div><dt>" + label + "</dt><dd>" + names.map(name =>
        '<a href="#connections" data-connection-kind="' + key + '" data-connection-query="' + escape(name) +
        '">' + escape(name) + "</a>",
      ).join(" · ") + "</dd></div>"] : [];
    });
    return groups.length ? '<dl class="record-connections">' + groups.join("") + "</dl>" : "";
  }

  function threadNavigation(record) {
    const thread = threadById.get(record.thread);
    if (!thread) return "";
    const index = thread.chapters.findIndex(chapter => chapter.id === record.id);
    const previous = thread.chapters[index - 1];
    const next = thread.chapters[index + 1];
    return '<nav class="related-links thread-nav" aria-label="' + escape(thread.title) + '专题顺读">' +
      (previous ? '<a href="' + anchor(previous) + '">上一篇 · ' + escape(previous.title) + '</a>' : "") +
      '<a href="#thread-' + escape(thread.id) + '">回到' + escape(thread.title) + "</a>" +
      (next ? '<a href="' + anchor(next) + '">下一篇 · ' + escape(next.title) + '</a>' : "") +
      "</nav>";
  }

  function renderValueDirectory() {
    element("guard-values").innerHTML = valueConcepts.map(concept => {
      const related = guardRecords.filter(record => record.values.some(value => value.title === concept.title));
      return '<details class="value-topic" id="value-' + concept.id + '"><summary><span class="stage-title">' +
        escape(concept.label) + '</span><span class="stage-brief">' + escape(concept.summary) +
        '</span><span class="thread-count">' + related.length + '篇</span></summary><ul>' +
        related.map(record =>
          '<li><a href="' + escape(destination(record)) + '">' + escape(record.title) +
          '</a><span>' + escape(record.era.title + " · " + record.date) + "</span></li>",
        ).join("") + "</ul></details>";
    }).join("");
  }

  function guardNavigation(record) {
    const index = guardRecords.indexOf(record);
    if (index < 0) return "";
    const previous = guardRecords[index - 1];
    const next = guardRecords[index + 1];
    return '<nav class="related-links guard-nav" aria-label="守城与远征年代顺读">' +
      (previous ? '<a href="' + anchor(previous) + '">按年代读上一篇 · ' + escape(previous.title) + '</a>' : "") +
      '<a href="#guard-sequence">回到守城与远征年代目录</a>' +
      (next ? '<a href="' + anchor(next) + '">按年代读下一篇 · ' + escape(next.title) + '</a>' : "") + '</nav>';
  }

  function sequencePeriods(sequence, periodLink, getYear) {
    const periods = [];
    const listed = new Set();
    for (const record of sequence) {
      const title = record.era.id === "yuan" && getYear(record) < 1271 ? "元朝前史 · 蒙古政权" : record.era.title;
      if (periods.at(-1)?.title !== title) {
        const id = listed.has(record.era.id) ? "" : periodLink(record.era).slice(1);
        periods.push({ era: record.era, title, continued: periods.some(period => period.title === title), entries: [], id });
        listed.add(record.era.id);
      }
      periods.at(-1).entries.push(record);
    }
    return periods;
  }

  function bindSequenceToggle(timeline, toggle) {
    const panels = () => [...timeline.querySelectorAll(":scope > .guard-period")];
    const update = () => {
      const current = panels();
      toggle.hidden = !current.length;
      toggle.textContent = current.every(panel => panel.open) ? "收起全部简介" : "展开全部简介";
    };
    toggle.addEventListener("click", () => {
      const current = panels();
      const open = current.some(panel => !panel.open);
      for (const panel of current) panel.open = open;
      update();
    });
    timeline.addEventListener("toggle", update, true);
    update();
    return update;
  }

  function renderCivilianSequence() {
    const timeline = element("civilian-timeline");
    timeline.innerHTML = sequencePeriods(civilianRecords, civilianPeriodAnchor, civilianYearOf).map((period, index) =>
      '<details class="guard-period"' + (period.id ? ' id="' + escape(period.id) + '"' : "") +
      (index === 0 ? " open" : "") + '><summary><strong>' +
      escape(period.title) + (period.continued ? "（续）" : "") + '</strong><span>' +
      period.entries.length + '篇</span></summary><ol>' +
      period.entries.map(record =>
        '<li><p class="thread-date">' + escape(record.civilian.date) + '</p><a class="guard-case-title" href="' +
        escape(destination(record)) + '">' + escape(record.title) + '</a><p class="civilian-name">' +
        escape(record.civilian.title) + '</p><p>' + escape(record.civilian.text) + '</p></li>',
      ).join("") + "</ol></details>",
    ).join("");
    const note = element("civilian-sequence-note");
    note.textContent = "共 " + civilianRecords.length + " 篇，涉及 " + civilianCounts.size + " 个历史时期。" + note.textContent;
    bindSequenceToggle(timeline, element("civilian-toggle"));
  }

  function emotionLabels(entry) {
    return [
      ...entry.tones.map(tone => emotionTones.get(tone)),
      ...(entry.motifs || []).map(motif => emotionMotifs.get(motif)),
    ].filter(Boolean);
  }

  function renderEmotionQuote(quote, linkSource = true) {
    if (!quote?.text) return "";
    const source = quote.source && sources.get(quote.source);
    const byline = escape(quote.by);
    const attribution = linkSource && source && /^https?:\/\//i.test(source[1]) ?
      '<a href="' + escape(source[1]) + '">' + byline + '</a>' : byline;
    return '<figure class="emotion-quote"><blockquote><p>' + escape(quote.text) +
      '</p></blockquote><figcaption>' + attribution + '</figcaption></figure>';
  }

  function renderEmotionComparisons(record) {
    const id = escape(record.id);
    const evidence = reviewByRecord.has(record.id) ?
      '<a class="emotion-shortcut" href="' + reviewAnchor(record) + '">史料对读</a>' : "";
    const directScreen = screenByRecord.has(record.id) ?
      '<a class="emotion-shortcut" href="#screen-work-' + id + '-1">作品对读</a>' : "";
    const relatedScreen = (screenByRelatedEmotion.get(record.id) || []).map(item =>
      '<a class="emotion-shortcut" href="#screen-work-' + escape(item.record.id) + '-1">《' +
      escape(item.works[0].title) + '》对读</a>',
    ).join("");
    return evidence + directScreen + relatedScreen;
  }

  function renderEmotionActions(entry, showComparisons = true) {
    if (!entry) return "";
    const { record } = entry;
    const id = escape(record.id);
    const saved = emotionFavorites.has(record.id);
    return '<div class="emotion-actions"><button type="button" class="text-button" data-emotion-favorite="' +
      id + '" aria-pressed="' + saved + '">' + (saved ? "已收藏" : "收藏") + '</button>' +
      (entry.quote?.text ? '<button type="button" class="text-button" data-emotion-share="' + id +
        '">生成引文卡</button>' : "") + (showComparisons ? renderEmotionComparisons(record) : "") + '</div>';
  }

  function evidenceBadge(entry) {
    const label = { legend: "传说", literature: "文学与戏曲" }[entry?.evidence];
    return label ? ' <span class="evidence-badge">' + label + '</span>' : "";
  }

  function emotionStoryLink(record) {
    const href = record.sections?.length ? emotionAnchor(record) : destination(record);
    return '<a href="' + escape(href) + '">' + escape(record.title) + '</a>' + evidenceBadge(emotionByRecord.get(record.id));
  }

  function yearsBetween(from, to) {
    return to - from - (from < 0 && to > 0 ? 1 : 0);
  }

  function recoveryNote(entry) {
    const recovery = entry?.rehabilitated;
    if (!recovery) return "";
    if (recovery.year === null) return recovery.what;
    const interval = Number.isInteger(recovery.deathYear) ?
      " · 相隔 " + yearsBetween(recovery.deathYear, recovery.year) + " 年" : "";
    return recovery.year + " 年 · " + recovery.what + interval;
  }

  function renderEmotionPaths(groups, list, prefix, heading) {
    const journeys = groups.map(journey => ({
      ...journey, records: journey.records.map(id => byId.get(id)).filter(Boolean),
    })).filter(journey => journey.records.length);
    element(list).innerHTML = journeys.map(journey =>
      '<section class="emotion-journey" id="' + prefix + escape(journey.id) + '"><' + heading + '>' +
      escape(journey.title) + '</' + heading + '><p>' + escape(journey.lead) + '</p><ol>' +
      journey.records.map(record => {
        const note = journey.id === "late-justice" ? recoveryNote(emotionByRecord.get(record.id)) : "";
        return '<li>' + emotionStoryLink(record) + (note ? '<span class="thread-date">' + escape(note) + '</span>' : "") + '</li>';
      }).join("") + '</ol></section>',
    ).join("");
  }

  function renderEmotionGuides() {
    renderEmotionPaths(window.HUAXIA_EMOTION_JOURNEYS, "emotion-journey-list", "emotion-journey-", "h3");
    renderEmotionPaths(window.HUAXIA_EMOTION_BRANCHES, "emotion-branch-list", "emotion-branch-", "h4");
    const quotes = emotionStories.filter(entry => entry.quote?.text);
    element("emotion-quote-count").textContent = quotes.length + " 则";
    element("emotion-quote-list").innerHTML = quotes.map(entry =>
      '<li><p class="thread-date">' + escape(entry.date) + '</p>' + renderEmotionQuote(entry.quote) +
      '<p>' + emotionStoryLink(entry.record) + '</p>' + renderEmotionActions(entry) + '</li>',
    ).join("");
  }

  function filteredEmotionStories() {
    const [tone, motif, era] = emotionFilters.map(filter => filter.value);
    return emotionStories.filter(entry => (!tone || entry.tones.includes(tone)) &&
      (!motif || entry.motifs?.includes(motif)) && (!era || entry.era.id === era) &&
      (!favoritesOnly.checked || emotionFavorites.has(entry.record.id)));
  }

  function renderEmotionDirectory() {
    const active = favoritesOnly.checked || emotionFilters.some(filter => filter.value);
    const stories = filteredEmotionStories();
    const timeline = element("emotion-timeline");
    const periods = sequencePeriods(stories, emotionPeriodAnchor, yearOf);
    element("emotion-reset").hidden = !active;
    element("emotion-random").disabled = !stories.length;
    element("emotion-count").textContent = stories.length ?
      stories.length + " 篇 · 按史事年代排列" :
      (favoritesOnly.checked && !emotionStories.some(entry => emotionFavorites.has(entry.record.id)) ?
        "清单还没有篇目。可以在故事简介或正文中收藏。" : "这组条件下没有篇目，可以清除筛选或改选时期。");
    timeline.innerHTML = periods.map((period, index) =>
      '<details class="guard-period"' + (period.id ? ' id="' + escape(period.id) + '"' : "") +
      (active || index === 0 ? " open" : "") + '><summary><strong>' + escape(period.title) +
      (period.continued ? "（续）" : "") + '</strong><span>' + period.entries.length + '篇</span></summary>' +
      (period.era.id === "modern" && period.id ?
        '<p class="modern-selection-note">本时期以可读的档案、馆藏、正式出版物和公开文件为起点，收录建设与公共救助，也记录灾难、离散、制度变化及个人权利遭受损害的经历。纪念材料用于说明后人如何接续，案件结果依可查文件交代。涉及当事人和亲属的经历，写到可靠记录可以支持的地方。</p>' : "") + '<ol>' +
      period.entries.map(entry =>
        '<li class="emotion-preview"><p class="thread-date">' + escape(entry.date) + '</p><h3><a href="' +
        escape(emotionAnchor(entry.record)) + '">' + escape(entry.record.title) +
        '</a>' + evidenceBadge(entry) + '</h3><p class="emotion-question">' + escape(entry.question) + '</p><p class="emotion-lead">' +
        escape(entry.record.lead) + '</p><ul class="emotion-labels" aria-label="感受与母题">' +
        emotionLabels(entry).map(label => '<li>' + escape(label) + '</li>').join("") + '</ul>' +
        renderEmotionActions(entry) + '</li>',
      ).join("") + "</ol></details>",
    ).join("");
    updateEmotionToggle();
  }

  function resetEmotionFilters() {
    for (const filter of emotionFilters) filter.value = "";
    favoritesOnly.checked = false;
    renderEmotionDirectory();
  }

  function syncEmotionFavorites() {
    for (const button of document.querySelectorAll("[data-emotion-favorite]")) {
      const saved = emotionFavorites.has(button.dataset.emotionFavorite);
      button.setAttribute("aria-pressed", saved);
      button.textContent = saved ? "已收藏" : "收藏";
    }
    if (favoritesOnly.checked) renderEmotionDirectory();
  }

  function renderEmotionRelations(entry) {
    const ids = Array.isArray(entry.counterpart) ? entry.counterpart : [entry.counterpart];
    const counterparts = ids.map(id => byId.get(id)).filter(Boolean);
    const echoes = (entry.echoes || []).map(id => byId.get(id)).filter(Boolean);
    return (counterparts.length ? '<p class="related-links"><strong>同一事件的另一视角</strong> ' +
      counterparts.map(emotionStoryLink).join(" · ") + '</p>' : '') +
      (echoes.length ? '<p class="related-links"><strong>华夏精神接力链 · 同题对读</strong> ' +
        echoes.map(emotionStoryLink).join(" · ") + '</p>' : '');
  }

  function renderEmotionLegacy(legacy) {
    if (!legacy) return "";
    return '<section class="story-legacy"><h3>后世回响与华夏传承</h3><dl>' +
      legacyFields.filter(([field]) => legacy[field]?.trim()).map(([field, label]) =>
        '<div class="legacy-field" data-legacy-field="' + field + '"><dt>' + label + '</dt><dd>' +
        escape(legacy[field]) + '</dd></div>',
      ).join("") +
      '</dl></section>';
  }

  function renderEmotionMemory(entry) {
    return '<dt>后来怎样记住</dt><dd>' + escape(entry.memory) + '</dd>' +
      (entry.debate ? '<dt>史学分歧与不同视角</dt><dd>' + escape(entry.debate) + '</dd>' : '');
  }

  function renderEmotionReading(record) {
    const entry = emotionByRecord.get(record.id);
    if (!entry) return "";
    return '<section class="record-evidence record-emotion"><h4>' + escape(entry.question) +
      '</h4><p class="emotion-tones">' +
      escape(emotionLabels(entry).join(" · ")) + evidenceBadge(entry) + '</p>' + renderEmotionQuote(entry.quote) + '<dl>' +
      '<dt>当时的处境</dt><dd>' + escape(entry.stakes) + '</dd>' +
      '<dt>留下的价值与追问</dt><dd>' + escape(entry.value) + '</dd>' +
      renderEmotionMemory(entry) + '</dl>' + renderEmotionLegacy(entry.legacy) +
      sourceLinks([...new Set([...entry.sources, ...(entry.legacy?.sources || [])])]) + renderEmotionActions(entry) +
      renderEmotionRelations(entry) + '</section>';
  }

  function emotionNavigation(record, fromReader = false) {
    const entry = emotionByRecord.get(record.id);
    const year = record.year ?? record.civilian?.year;
    if (!entry && (!fromReader || !Number.isInteger(year))) return "";
    const firstFromYear = entry ? entry.index : emotionStories.findIndex(story => story.year >= year);
    const previous = emotionStories[(firstFromYear < 0 ? emotionStories.length : firstFromYear) - 1];
    const next = emotionStories[entry ? entry.index + 1 : firstFromYear];
    const listLink = emotionCounts.has(record.era.id) ? emotionPeriodAnchor(record.era) : "#emotions";
    return '<nav class="related-links emotion-nav" aria-label="情绪故事年代顺读">' +
      (previous ? '<a href="' + emotionAnchor(previous.record) + '">上一篇 · ' + escape(previous.record.title) + '</a>' : '') +
      '<a href="' + listLink + '">返回年代故事目录</a>' +
      (next ? '<a href="' + emotionAnchor(next.record) + '">下一篇 · ' + escape(next.record.title) + '</a>' : '') +
      '</nav>';
  }

  function selectStoryView(id) {
    activeView = id;
    for (const panel of viewPanels) panel.hidden = panel.id !== id;
    for (const link of viewLinks) {
      if (link.hash === "#" + id) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }

  function renderStoryReader(record) {
    if (reader.open && reader.dataset.story === record.id) return;
    const entry = emotionByRecord.get(record.id);
    const sections = record.sections.filter(section => section.text);
    const citations = sections.filter(section => section.keys?.length).map(section =>
      '<li><strong>' + escape(section.title) + '</strong>' + sourceLinks(section.keys) + '</li>',
    ).join("");
    const backgroundLinks = renderEmotionComparisons(record) +
      '<a href="' + anchor(record) + '">查看资料库原条目</a><a href="' + periodAnchor(record.era) +
      '">时代背景 · ' + escape(record.era.title) + '</a>';
    const relatedDisaster = record.id === "emotion-v4-tangshan-earthquake" ?
      '<a href="../../001-disaster-governance-timeline/index.html#event/tangshan-earthquake">对读 001 · 唐山地震与灾害治理</a>' : "";
    const references = guideRefs(record.refs);
    element("story-reader-content").innerHTML =
      '<header><p class="story-reader-date">' + escape(entry?.date || record.date) + evidenceBadge(entry) +
      '</p><h2 id="story-reader-title" tabindex="-1">' + escape(record.title) + '</h2></header>' +
      renderEmotionQuote(entry?.quote, false) +
      '<div class="story-reader-body">' + sections.map(section =>
        '<section><h3>' + escape(section.title) + '</h3><p>' + escape(section.text) + '</p></section>',
      ).join("") + '</div>' +
      renderEmotionLegacy(entry?.legacy) +
      (entry ? '<section class="story-reflection"><h3>' + escape(entry.question) + '</h3><p>' +
        escape(entry.value) + '</p></section>' : '') +
      transitionJudgment(record) + renderEmotionActions(entry, false) + emotionNavigation(record, true) +
      '<details class="story-sources-drawer"><summary>展开史料出处、史学争议与延伸对读</summary>' +
      (citations ? '<ul class="story-section-sources">' + citations + '</ul>' : '') +
      sourceLinks([...new Set([...(record.keys || []), ...(entry?.sources || []), ...(entry?.legacy?.sources || [])])]) +
      renderMemory(record.memory) +
      (entry ? '<dl class="story-source-context">' + renderEmotionMemory(entry) + '</dl>' +
        renderEmotionRelations(entry) : '') +
      '<p class="related-links">' + backgroundLinks + relatedDisaster + '</p>' + references + '</details>';
    reader.dataset.story = record.id;
    if (!reader.open) reader.showModal();
    reader.scrollTop = 0;
    element("story-reader-title").focus({ preventScroll: true });
  }

  function showStory(record, trigger) {
    const hash = emotionAnchor(record);
    if (reader.open) {
      history.replaceState(history.state, "", hash);
    } else {
      readerTrigger = trigger;
      readerReturnHash = location.hash;
      history.pushState({ storyView: activeView, storyReturn: readerReturnHash }, "", hash);
    }
    visitFragment();
  }

  function exitStory() {
    if (history.state?.storyView) {
      history.back();
    } else {
      history.replaceState(null, "", "#" + activeView);
      visitFragment();
    }
  }

  element("story-reader-close").addEventListener("click", exitStory);
  reader.addEventListener("cancel", event => {
    event.preventDefault();
    exitStory();
  });

  function civilianNavigation(record) {
    const index = civilianRecords.indexOf(record);
    if (index < 0) return "";
    const previous = civilianRecords[index - 1];
    const next = civilianRecords[index + 1];
    return '<nav class="related-links civilian-nav" aria-label="按年代读民间故事">' +
      (previous ? '<a href="' + anchor(previous) + '">上一篇民间故事 · ' + escape(previous.title) + '</a>' : "") +
      '<a href="' + civilianPeriodAnchor(record.era) + '">返回本期民间故事</a>' +
      (next ? '<a href="' + anchor(next) + '">下一篇民间故事 · ' + escape(next.title) + '</a>' : "") + '</nav>';
  }

  function renderSourceReviews() {
    if (!sourceReviews.length) return;
    const timeline = element("source-timeline");
    timeline.innerHTML = sequencePeriods(sourceReviews, reviewPeriodAnchor, yearOf).map((period, index) =>
      '<details class="guard-period"' + (period.id ? ' id="' + escape(period.id) + '"' : "") +
      (index === 0 ? " open" : "") + '><summary><strong>' + escape(period.title) +
      (period.continued ? "（续）" : "") + '</strong><span>' + period.entries.length + '篇</span></summary><ol>' +
      period.entries.map(entry =>
        '<li><p class="thread-date">' + escape(entry.date) + '</p><a class="guard-case-title" href="' +
        escape(reviewAnchor(entry.record)) + '">' + escape(entry.question) + '</a><p>' +
        escape(entry.record.lead) + '</p></li>',
      ).join("") + '</ol></details>',
    ).join("");
    const note = element("source-sequence-note");
    note.textContent = sourceReviews.length + " 个史料问题，涉及 " + reviewCounts.size + " 个时期。" + note.textContent;
    element("source-gap-list").innerHTML = window.HUAXIA_SOURCE_GAPS.map(gap =>
      '<li><strong>' + escape(gap.title) + '</strong><p>' + escape(gap.text) + '</p>' +
      sourceLinks(gap.sources) + '</li>',
    ).join("");
    element("source-reviews").hidden = false;
    bindSequenceToggle(timeline, element("source-toggle"));
  }

  function renderSourceComparison(record) {
    const review = reviewByRecord.get(record.id);
    if (!review) return "";
    return '<section class="record-evidence" id="' + escape(reviewAnchor(record).slice(1)) +
      '"><h4 tabindex="-1">史料对读</h4><p class="evidence-question">' + escape(review.question) +
      '</p><dl>' + review.readings.map(reading =>
        '<dt>' + escape(reading.label) + '</dt><dd><p>' + escape(reading.text) + '</p>' +
        sourceLinks(reading.sources) + '</dd>',
      ).join("") + '<dt>目前能确认的经过</dt><dd><p>' + escape(review.finding) +
      '</p></dd><dt>仍缺哪一份材料</dt><dd><p>' + escape(review.followup) +
      '</p></dd></dl><p class="related-links"><a href="' + reviewPeriodAnchor(record.era) +
      '">返回本期史料问题</a></p></section>';
  }

  function renderScreenSequence() {
    if (!screenStories.length) return;
    const timeline = element("screen-timeline");
    timeline.innerHTML = sequencePeriods(screenStories, screenPeriodAnchor, yearOf).map((period, index) =>
      '<details class="guard-period"' + (period.id ? ' id="' + escape(period.id) + '"' : "") +
      (index === 0 ? " open" : "") + '><summary><strong>' +
      escape(period.title) + (period.continued ? "（续）" : "") + '</strong><span>' +
      period.entries.length + '篇</span></summary><ol>' +
      period.entries.map(entry =>
        '<li><p class="thread-date">' + escape(entry.date) + '</p>' + entry.works.map((work, position) =>
          '<p class="screen-entry"><a class="guard-case-title" href="#screen-work-' +
          escape(entry.record.id) + '-' + (position + 1) + '">《' + escape(work.title) + '》</a><span>' +
          escape(work.format) + ' · ' + escape(work.release) + '年</span></p>',
        ).join("") + "<p>" + escape(entry.record.lead) + "</p></li>",
      ).join("") + "</ol></details>",
    ).join("");
    const note = element("screen-sequence-note");
    const workCount = screenStories.reduce((count, entry) => count + entry.works.length, 0);
    note.prepend(document.createTextNode(screenStories.length + " 篇历史故事，涉及 " + workCount + " 部作品。"));
    element("screen-stories").hidden = false;
    bindSequenceToggle(timeline, element("screen-toggle"));
  }

  function renderScreenComparison(record) {
    const entry = screenByRecord.get(record.id);
    if (!entry) return "";
    const readingLinks = [];
    if (reviewByRecord.has(record.id)) {
      readingLinks.push('<a href="' + escape(reviewAnchor(record)) + '">读这段历史的多份材料</a>');
    }
    if (emotionByRecord.has(record.id)) {
      readingLinks.push('<a href="' + escape(emotionAnchor(record)) + '">读当事人的处境与选择</a>');
    }
    for (const id of entry.relatedEmotions || []) {
      const related = byId.get(id);
      if (related && emotionByRecord.has(id)) readingLinks.push(emotionStoryLink(related));
    }
    return '<section class="record-screen"><h4>作品对读</h4>' + entry.works.map((work, index) =>
      '<article class="screen-work" id="screen-work-' + escape(record.id) + '-' + (index + 1) +
      '"><h5 tabindex="-1">《' + escape(work.title) + '》</h5><p class="thread-date">' +
      escape(work.format) + ' · ' + escape(work.release) + '年</p>' +
      '<dl><dt>史料记了什么</dt><dd><p>' + escape(work.history) + '</p>' + referenceLinks(work.historySources) +
      '</dd><dt>作品怎样讲</dt><dd><p>' + escape(work.adaptation) + '</p>' + referenceLinks(work.workSources) +
      '</dd></dl>' + (readingLinks.length ? '<p class="related-links">' + readingLinks.join(" · ") + '</p>' : "") + '</article>',
    ).join("") + '<p class="related-links"><a href="' + screenPeriodAnchor(record.era) + '">返回本期作品对读</a></p></section>';
  }

  function renderGuardSequence() {
    const timeline = element("guard-timeline");
    timeline.innerHTML = sequencePeriods(guardRecords, guardPeriodAnchor, yearOf).map((period, index) =>
      '<details class="guard-period" data-guard-era="' + escape(period.era.id) + '"' +
      (period.id ? ' id="' + escape(period.id) + '"' : "") +
      (index === 0 ? " open" : "") + '><summary><strong>' +
      escape(period.title) + (period.continued ? "（续）" : "") + '</strong><span>' +
      period.entries.length + '篇</span></summary><ol>' +
      period.entries.map(record =>
        '<li><p class="thread-date">' + escape(record.date) + (record.memory ? " · " + escape(record.memory.title) : "") +
        '</p><a class="guard-case-title" href="' + escape(destination(record)) + '">' + escape(record.title) +
        "</a><p>" + escape(record.lead) + "</p></li>",
      ).join("") + "</ol></details>",
    ).join("");
    const note = element("guard-sequence-note");
    note.textContent = "共 " + guardRecords.length + " 篇，已收录 " + guardCounts.size + " 个历史时期，按事件起年排列。" + note.textContent;
    element("guard-period-shortcuts").innerHTML = eras.filter(era =>
      ["five-dynasties", "yuan"].includes(era.id) && guardCounts.has(era.id),
    ).map(era =>
      '<a href="' + guardPeriodAnchor(era) + '">' + escape(era.id === "yuan" ? "元朝与蒙古政权前史" : era.title) +
      ' · ' + guardCounts.get(era.id) + '篇</a>',
    ).join("");

    bindSequenceToggle(timeline, element("guard-toggle"));
  }

  function renderGuardAudit() {
    const audit = new Map(window.HUAXIA_GUARD_AUDIT.map(row => [row.era, row.topics]));
    const allTopics = [...audit.values()].flat();
    const completed = allTopics.filter(topic => byId.has(topic.record)).length;
    const note = element("guard-audit-note");
    const remaining = allTopics.length - completed;
    note.textContent = remaining ?
      allTopics.length + " 条线索中，" + completed + " 条已写成正文，" + remaining + " 条待补。" + note.textContent :
      "这批 " + completed + " 条线索已接入正文。" + note.textContent;
    element("guard-audit-list").innerHTML = eras.filter(era => audit.has(era.id)).map(era => {
      const topics = audit.get(era.id);
      return '<details class="guard-period"><summary><strong>' + escape(era.title) + '</strong><span>' +
        topics.length + '条线索</span></summary><ol>' + topics.map(topic => {
          const record = byId.get(topic.record);
          return '<li><p class="thread-date">' + escape(topic.date) + (record ? " · 已写成正文" : " · 待补") +
          '</p><h4 class="guard-case-title">' + escape(topic.title) +
          '</h4><p>' + escape(topic.text) + '</p><p class="record-sources">' +
          topic.sources.map(([name, url]) => '<a href="' + escape(url) + '">' + escape(name) + '</a>').join(' · ') +
          '</p>' + (record ? guideRefs([record.id]) : "") + "</li>";
        }).join("") + "</ol></details>";
    }).join("");
  }

  function renderCoverage() {
    const topicCount = (count, href, name) => count ?
      '<a href="' + href + '" aria-label="' + escape(name + "，" + count + " 篇") + '">' + count + "</a>" : "0";
    element("archive-coverage-rows").innerHTML = eras.map(era =>
      '<tr><th scope="row"><a href="' + periodAnchor(era) + '">' + escape(era.title) + '</a></th><td>' +
      recordsByEra.get(era.id).length + '</td><td>' +
      topicCount(emotionCounts.get(era.id), emotionPeriodAnchor(era), era.title + "情绪与故事") + '</td><td>' +
      topicCount(guardCounts.get(era.id), guardPeriodAnchor(era), era.title + "守城与远征") + '</td><td>' +
      topicCount(civilianCounts.get(era.id), civilianPeriodAnchor(era), era.title + "民间故事") + '</td></tr>',
    ).join("");
    element("archive-coverage").hidden = false;
  }

  function renderRecordValues(values) {
    if (!values?.length) return "";
    return '<section class="record-values"><h4>留下的心气</h4>' + values.map(value => {
      const concept = conceptByTitle.get(value.title);
      const name = concept ? '<a href="#value-' + concept.id + '">' + escape(concept.label) + "</a>" : escape(value.title);
      return '<div><h5>' + name + "</h5><p>" + escape(value.text) + "</p>" + sourceLinks(value.keys) + "</div>";
    }).join("") + "</section>";
  }

  function renderMemory(memory) {
    if (!memory) return "";
    return '<section class="record-memory"><h4>后来怎样记住</h4><p class="memory-kind">' +
      escape(memory.title) + '</p><p>' + escape(memory.text) + '</p>' + sourceLinks(memory.keys) + '</section>';
  }

  function hydrateRecord(detail) {
    const body = detail.querySelector(".record-body");
    if (body.hasChildNodes()) return;
    const record = byId.get(detail.dataset.record);
    const related = guideRefs(record.refs);
    const civilian = record.civilian;
    const person = civilian ? '<section class="record-civilian"><h4>' + escape(civilian.title) +
      '</h4><p>' + escape(civilian.text) + '</p>' + sourceLinks(civilian.keys) + '</section>' : "";
    body.innerHTML = renderConnections(record) + person + record.sections.filter(section => section.text).map(section =>
        '<section><h4>' + escape(section.title) + "</h4><p>" + escape(section.text) + "</p>" +
        sourceLinks(section.keys) + "</section>",
      ).join("") + sourceLinks(record.keys) + renderEmotionReading(record) + renderSourceComparison(record) +
      renderRecordValues(record.values) + renderMemory(record.memory) +
      renderScreenComparison(record) + transitionJudgment(record) +
      (related ? '<section class="record-related"><h4>相关史事</h4>' + related + "</section>" : "") +
      emotionNavigation(record) + civilianNavigation(record) + guardNavigation(record) + threadNavigation(record) +
      '<p class="related-links"><a href="' + periodAnchor(record.era) + '">返回本期提要</a>' +
      (record.url ? '<a href="' + escape(record.url) + '">在《华夏纪事》中对照阅读 →</a>' : "") + "</p>";
  }

  const periods = element("periods");
  periods.innerHTML = eras.map(renderEra).join("");
  renderCoverage();
  renderCivilianSequence();
  const updateEmotionToggle = bindSequenceToggle(element("emotion-timeline"), element("emotion-toggle"));
  if (emotionStories.length) {
    const options = [
      [...emotionTones].filter(([tone]) => emotionStories.some(entry => entry.tones.includes(tone))),
      [...emotionMotifs].filter(([motif]) => emotionStories.some(entry => entry.motifs?.includes(motif))),
      eras.filter(era => emotionCounts.has(era.id)).map(era => [era.id, era.title]),
    ];
    emotionFilters.forEach((filter, index) => {
      filter.insertAdjacentHTML("beforeend", options[index].map(([value, title]) =>
        '<option value="' + escape(value) + '">' + escape(title) + '</option>').join(""));
      filter.addEventListener("change", renderEmotionDirectory);
    });
    element("emotion-reset").addEventListener("click", () => {
      resetEmotionFilters();
      emotionFilters[0].focus();
    });
    favoritesOnly.addEventListener("change", renderEmotionDirectory);
    element("emotion-random").addEventListener("click", () => {
      const stories = filteredEmotionStories();
      const choices = stories.length > 1 ? stories.filter(entry => entry.record.id !== lastRandomEmotion) : stories;
      const selected = choices[Math.floor(Math.random() * choices.length)];
      if (!selected) return;
      lastRandomEmotion = selected.record.id;
      showStory(selected.record, element("emotion-random"));
    });
    document.addEventListener("click", event => {
      const favorite = event.target.closest("[data-emotion-favorite]");
      const share = event.target.closest("[data-emotion-share]");
      if (favorite) {
        const id = favorite.dataset.emotionFavorite;
        emotionFavorites = readEmotionFavorites() || emotionFavorites;
        if (emotionFavorites.has(id)) emotionFavorites.delete(id);
        else emotionFavorites.add(id);
        const status = element("emotion-storage-status");
        try {
          localStorage.setItem(favoriteStorageKey, JSON.stringify([...emotionFavorites]));
          status.hidden = true;
        } catch {
          status.textContent = "浏览器未能保存收藏，本次打开期间仍可使用。";
          status.hidden = false;
        }
        syncEmotionFavorites();
        if (!favorite.isConnected) favoritesOnly.focus();
      }
      if (share) {
        const entry = emotionByRecord.get(share.dataset.emotionShare);
        if (entry?.quote) window.openEmotionQuoteCard(entry, sources.get(entry.quote.source));
      }
    });
    window.addEventListener("storage", event => {
      if (event.key !== favoriteStorageKey && event.key !== null) return;
      emotionFavorites = readEmotionFavorites() || emotionFavorites;
      syncEmotionFavorites();
    });
    renderEmotionGuides();
    renderEmotionDirectory();
    window.setupEmotionMap?.({ byId, emotionByRecord, emotionStoryLink, sourceByKey: sources });
    window.setupEmotionViews?.({ entries: emotionStories, storyLink: emotionStoryLink, yearsBetween, recoveryNote });
  }
  renderSourceReviews();
  renderScreenSequence();
  renderGuardSequence();
  renderGuardAudit();
  renderValueDirectory();
  element("thread-list").innerHTML = threads.map(renderThread).join("");
  element("threads").hidden = !threads.length;
  window.setupHistoryConnections({ eras, records, destination, escape });

  const stageCount = eras.reduce((total, era) => total + guideStages(era).length, 0);
  element("coverage").textContent = "从早期人类到" + through + " · " + eras.length + "个时期 · " +
    stageCount + "段导读 · " + records.length + "条资料";
  element("period-links").innerHTML = eras.map(era =>
    '<li><a href="' + periodAnchor(era) + '">' + escape(era.title) + "</a></li>",
  ).join("");
  const periodDirectory = element("period-directory");
  periodDirectory.open = !window.matchMedia("(max-width: 51rem)").matches;
  element("period-index").hidden = false;

  const guidePanels = [...periods.querySelectorAll(".era-guide")];
  const rollup = element("toggle-guides");
  rollup.hidden = false;
  function updateSummaryToggle() {
    rollup.textContent = guidePanels.every(detail => detail.open) ? "收起全部时期提要" : "展开全部时期提要";
  }
  rollup.addEventListener("click", () => {
    const openAll = guidePanels.some(detail => !detail.open);
    for (const detail of guidePanels) detail.open = openAll;
    updateSummaryToggle();
  });

  function updateStageToggle(guide) {
    const hasClosedStage = guide.querySelector(".stage-detail:not([open])");
    guide.querySelector("[data-toggle-stages]").textContent = hasClosedStage ? "展开本期详细经过" : "收起本期详细经过";
  }

  periods.addEventListener("toggle", event => {
    const detail = event.target;
    if (detail.matches("details[data-record][open]")) hydrateRecord(detail);
    if (detail.matches(".stage-detail")) updateStageToggle(detail.closest(".era-guide"));
    if (detail.matches(".era-guide")) updateSummaryToggle();
  }, true);

  periods.addEventListener("click", event => {
    const button = event.target.closest("[data-toggle-stages]");
    if (!button) return;
    const guide = button.closest(".era-guide");
    const details = [...guide.querySelectorAll(".stage-detail")];
    const openAll = details.some(detail => !detail.open);
    for (const detail of details) detail.open = openAll;
    updateStageToggle(guide);
  });

  function visitFragment(animate = false) {
    const hash = location.hash;
    const workFragment = /^#screen-work-(.+)-([1-9]\d*)$/.exec(hash);
    const reviewFragment = /^#source-review-(.+)$/.exec(hash);
    const emotionFragment = /^#emotion-story-(.+)$/.exec(hash);
    if (emotionFragment) {
      const record = byId.get(emotionFragment[1]);
      if (record?.sections?.length) {
        if (!reader.open) readerReturnHash = history.state?.storyReturn;
        selectStoryView(history.state?.storyView || activeView);
        renderStoryReader(record);
      }
      return;
    }

    const returning = reader.open && readerReturnHash === hash;
    if (reader.open) reader.close();
    if (returning) {
      const origin = readerTrigger?.isConnected ? readerTrigger : viewLinks.find(link => link.hash === "#" + activeView);
      origin?.focus({ preventScroll: true });
      readerTrigger = undefined;
      return;
    }
    readerTrigger = undefined;
    const behavior = animate && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "auto";
    const nestedRecord = workFragment?.[1] || reviewFragment?.[1];
    if (nestedRecord) {
      selectStoryView("archive-library");
      const detail = element("record-" + nestedRecord);
      if (!detail?.matches("details[data-record]")) return;
      detail.closest(".record-group").open = true;
      detail.open = true;
      hydrateRecord(detail);
      const target = element(hash.slice(1));
      if (target) {
        target.querySelector("h4, h5").focus({ preventScroll: true });
        target.scrollIntoView({ block: "start", behavior });
      }
      return;
    }
    if (!hash) {
      selectStoryView("emotions");
      return;
    }
    if (hash.startsWith("#emotion-period-") && !element(hash.slice(1)) &&
        (favoritesOnly.checked || emotionFilters.some(filter => filter.value))) {
      resetEmotionFilters();
    }
    const target = element(hash.slice(1));
    if (!target) return;
    const view = target.closest("[data-view]");
    if (view) selectStoryView(view.id);
    if (target.matches("details[data-record]")) {
      target.closest(".record-group").open = true;
      target.open = true;
      hydrateRecord(target);
    }
    if (target.matches(".featured-record")) target.closest(".record-group").open = true;
    if (target.matches(".stage-detail")) {
      target.closest(".era-guide").open = true;
      target.open = true;
    }
    if (target.matches(".thread-track, .value-topic")) target.open = true;
    if (target.matches(".archive-coverage, .source-gaps")) target.open = true;
    if (target.matches(".guard-period")) {
      target.open = true;
      if (target.dataset.guardEra) {
        for (const panel of element("guard-timeline").querySelectorAll(".guard-period")) {
          if (panel.dataset.guardEra === target.dataset.guardEra) panel.open = true;
        }
      }
    }
    if (target.matches(".era")) target.querySelector(".era-guide").open = true;
    if (target.id === "period-index") periodDirectory.open = true;
    const focus = target.querySelector(":scope > summary, :scope > header h3, :scope > .section-head > h2, :scope > h2, :scope > h3") ||
      (target.getAttribute("aria-labelledby") && element(target.getAttribute("aria-labelledby"))) || target;
    if (focus.matches("h1, h2, h3")) focus.tabIndex = -1;
    focus.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior });
  }
  window.addEventListener("hashchange", () => visitFragment(true));
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (hash.startsWith("#emotion-story-")) {
      const record = byId.get(hash.slice("#emotion-story-".length));
      if (!record?.sections?.length) return;
      event.preventDefault();
      showStory(record, link);
    } else if (hash === location.hash) {
      visitFragment(true);
    }
  });
  visitFragment();

  const filter = element("theme-filter");
  const theme = element("theme");
  filter.hidden = false;
  function filterFeatured() {
    let count = 0;
    for (const row of featuredRows) {
      const matches = theme.value === "all" || row.dataset.themes.split(" ").includes(theme.value);
      row.hidden = !matches;
      if (matches) count += 1;
    }
    element("filter-status").textContent = "显示 " + count + " 篇专篇";
  }
  theme.addEventListener("change", filterFeatured);
  window.addEventListener("pageshow", filterFeatured);

  const query = element("search-query");
  const searchEra = element("search-era");
  const category = element("search-category");
  const results = element("search-results");
  const more = element("search-more");
  const status = element("search-status");
  const form = element("archive-search");
  const pageSize = 30;
  const normalize = text => text.normalize("NFKC").replace(/[《》〈〉「」『』“”‘’]/gu, "").toLowerCase();
  const searchable = eras.flatMap(era => [
    ...guideStages(era).map((stage, position) => ({
      id: stageAnchor(era, position).slice(1),
      kind: "guide",
      label: "时代导读",
      title: stage.title,
      era,
      lead: stage.brief,
      tags: (stage.refs || []).flatMap(id => {
        const record = byId.get(id);
        return record ? [record.title, ...(record.tags || [])] : [];
      }),
      sections: [{ text: stage.text }],
      url: stageAnchor(era, position),
    })),
    ...recordsByEra.get(era.id),
  ]);
  const keywordIndex = new Map(searchable.map(record => [record.id, normalize([
    record.title, record.date, record.era.title, label(record), record.lead,
    ...(record.tags || []),
    ...(record.places || []), ...(record.people || []), ...(record.viewpoints || []),
    ...(record.values || []).flatMap(value => [
      value.title, value.text, ...(conceptByTitle.get(value.title)?.terms || []),
    ]),
    record.memory?.title, record.memory?.text,
    record.civilian?.title, record.civilian?.text,
    ...(reviewByRecord.get(record.id)?.keywords || []),
    ...[emotionByRecord.get(record.id)].flatMap(entry => entry ? [
      ...emotionLabels(entry), ...entry.keywords, entry.question, entry.quote?.text, entry.quote?.by, entry.debate,
      ...legacyFields.map(([field]) => entry.legacy?.[field]),
    ] : []),
    ...(screenByRecord.get(record.id)?.works || []).flatMap(work => [work.title, work.format, work.release, work.history, work.adaptation]),
    ...(record.sections || []).flatMap(section => [section.title, section.text]),
  ].join(" "))]));

  searchEra.insertAdjacentHTML("beforeend", eras.map(era =>
    '<option value="' + escape(era.id) + '">' + escape(era.title) + "</option>",
  ).join(""));
  category.insertAdjacentHTML("beforeend", '<option value="guide">时代导读</option>');
  category.insertAdjacentHTML("beforeend", Object.entries(categories).map(([key, name]) =>
    '<option value="' + key + '">' + escape(name) + "</option>",
  ).join(""));
  let shown = pageSize;

  function search(reset = true) {
    if (reset) shown = pageSize;
    const words = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
    const active = words.length || searchEra.value || category.value;
    const matches = active ? searchable.filter(record =>
      (!searchEra.value || record.era.id === searchEra.value || record.relatedEras?.includes(searchEra.value)) &&
      (!category.value || record.kind === category.value) &&
      words.every(word => keywordIndex.get(record.id).includes(word)),
    ) : [];
    results.hidden = matches.length === 0;
    more.hidden = matches.length <= shown;
    status.textContent = active
      ? (matches.length ? "找到 " + matches.length + " 条，显示 " + Math.min(shown, matches.length) + " 条。" : "没有找到符合条件的资料。")
      : "";
    results.innerHTML = matches.slice(0, shown).map(record => {
      const metadata = [record.era.title, record.date, label(record)].filter(Boolean).join(" · ");
      return '<li><a href="' + escape(destination(record)) + '">' + escape(record.title) +
        '</a><span class="search-meta">' + escape(metadata) + "</span>" +
        (record.lead ? '<p class="search-lead">' + escape(record.lead) + "</p>" : "") + "</li>";
    }).join("");
  }

  element("search").hidden = false;
  form.addEventListener("submit", event => { event.preventDefault(); search(); });
  query.addEventListener("input", () => search());
  searchEra.addEventListener("change", () => search());
  category.addEventListener("change", () => search());
  more.addEventListener("click", () => { shown += pageSize; search(false); });
})();
