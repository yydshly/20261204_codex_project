const timeline = document.querySelector("#timeline-results");
const eraLinks = document.querySelector("#era-links");
const eraNav = eraLinks.closest(".era-nav");
const form = document.querySelector("#filters");
const regionFilter = document.querySelector("#region-filter");
const statusFilter = document.querySelector("#status-filter");
const groupFilter = document.querySelector("#group-filter");
const materialFilter = document.querySelector("#material-filter");
const garmentFilter = document.querySelector("#garment-filter");
const search = document.querySelector("#search");
const keyFilter = document.querySelector("#key-filter");
const imageFilter = document.querySelector("#image-filter");
const expandedReading = document.querySelector("#expanded-reading");
const resultCount = document.querySelector("#result-count");
const childhoodStages = document.querySelector("#childhood-stages");
const resetFilters = document.querySelector("#reset-filters");
const timelineViews = document.querySelector("#timeline-view");
const comparisonSwitch = document.querySelector("#comparison-switch");
const comparisonContent = document.querySelector("#comparison-content");
const societySwitch = document.querySelector("#society-switch");
const societyContent = document.querySelector("#society-content");
const dialog = document.querySelector("#entry-dialog");
const dialogContent = document.querySelector("#entry-content");
const wardrobeDialog = document.querySelector("#wardrobe-dialog");
const byId = new Map(entries.map((entry) => [entry.id, entry]));
const entryTaxonomy = new Map(entries.map((entry) => [entry.id, classifyAttire(entry)]));
const wardrobeById = new Map(wardrobeComparisons.map((group) => [group.id, group]));
const childhoodVisuals = new Map(childrenWardrobes.map((group) => [
  group.figures[0].entry,
  {
    file: `wardrobe-${group.id}`, width: 1536, height: 1024, type: "AI 儿童全身对照",
    alt: group.figures.map(({ title }) => title).join("、"),
    note: group.note,
  },
]));
const orderedEntries = [...entries].sort((a, b) => a.year - b.year);
const entryOrder = new Map(orderedEntries.map(({ id }, index) => [id, index]));
const expandedEras = new Set();
const readingPairs = [...expandedComparisons, ...comparisons];
const glossaryForms = new Map(Object.entries(glossary).flatMap(([term, details]) =>
  [term, ...(details.aliases ?? [])].map((form) => [form.toLowerCase(), term])
));
const glossaryPattern = new RegExp([...glossaryForms.keys()].sort((a, b) => b.length - a.length).map((form) => {
  const literal = form.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&");
  return /^[a-z]/.test(form) ? `(?<![a-z0-9])${literal}(?![a-z0-9])` : literal;
}).join("|"), "giu");
const sourcesLink = (href) => /^https:/.test(href) ? ' target="_blank" rel="noopener"' : "";
let entryTrigger = null;
let entryReturnFocus = null;
let comparisonIndex = 0;
let societyIndex = 0;
let timelineView = "guide";
let mediaMode = "reconstruction";
let visibleEntries = [];
let eraObserver;
let timelineSearch = "";
let currentEntry;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function options(choices) {
  return Object.entries(choices).map(([key, text]) => `<option value="${key}">${text}</option>`).join("");
}

regionFilter.insertAdjacentHTML("beforeend", options({ china: regions.china, overseas: "海外各地区", ...Object.fromEntries(Object.entries(regions).filter(([key]) => key !== "china")) }));
groupFilter.insertAdjacentHTML("beforeend", options(groups));
materialFilter.insertAdjacentHTML("beforeend", options(materialLabels));
garmentFilter.insertAdjacentHTML("beforeend", options(garmentLabels));
statusFilter.insertAdjacentHTML("beforeend", options(Object.fromEntries(
  Object.entries(statuses).map(([key, status]) => [key, status.label])
)));
document.querySelector("#era-count").textContent = eras.length + " 个时期";

function entryImage(entry, className) {
  if (!entry.image) return "";
  return `<img class="${className}" src="assets/${entry.image.id}.webp" alt="${escapeHtml(entry.image.alt)}" loading="lazy">`;
}

function sceneImage(visual, className) {
  if (visual.file) {
    return `<img class="${className} scene-photo" src="assets/${visual.file}.webp" alt="${escapeHtml(visual.alt)}" width="${visual.width}" height="${visual.height}" loading="lazy">`;
  }
  const { sheet, panel, alt } = visual;
  const x = panel % 2;
  const y = Math.floor(panel / 2);
  return `<div class="scene-frame ${className}" style="--panel-x:${x};--panel-y:${y}">
    <img src="assets/reconstruction-${sheet}.webp" alt="${escapeHtml(alt)}" loading="lazy">
  </div>`;
}

function visualForEntry(entry) {
  return reconstructions[entry.id] ?? childhoodVisuals.get(entry.id);
}

function preferredScene(entry) {
  return mediaMode === "reconstruction" ? visualForEntry(entry) : null;
}

function imageForMode(entry, className) {
  const visual = preferredScene(entry);
  return visual ? sceneImage(visual, className) : entryImage(entry, className);
}

function sceneCaption(visual) {
  return `<span class="reproduction-label">${visual.type}</span><span>${visual.note}</span>`;
}

function renderHeroTimeline() {
  document.querySelector("#hero-timeline").innerHTML = homeHighlights.map(({ era, group, figure, date, label }) => {
    const wardrobe = wardrobeById.get(group);
    return `<li><a href="#${era}" data-era-jump>
      <span class="hero-portrait"><span class="wardrobe-single-image" style="${wardrobeCropStyle(wardrobe, figure)}">
        <img src="${wardrobeImagePath(wardrobe)}" alt="" width="1536" height="1024">
      </span></span>
      <span class="hero-stop-date">${escapeHtml(date)}</span>
      <strong>${escapeHtml(label)}</strong>
    </a></li>`;
  }).join("");
}

function renderOriginScenes() {
  document.querySelector("#origin-scenes").innerHTML = openingScenes.map(({entry: id, title, text}) => {
    const entry = byId.get(id);
    const visual = reconstructions[id];
    return `<article class="origin-card">
      <a class="origin-image-link entry-link" href="#entry/${id}"${mediaMode === "archive" ? " hidden" : ""} aria-label="${title}的图像和依据">
        ${sceneImage(visual, "origin-photo")}
      </a>
      <div class="origin-copy"><p class="entry-date">${entry.date}</p><h3><a class="entry-link" href="#entry/${id}">${title} ↗</a></h3>
        <p>${text}</p>${mediaMode === "reconstruction" ? `<p class="origin-label">${visual.type}</p>` : ""}
      </div>
    </article>`;
  }).join("");
}

function statusTags(entry) {
  return entry.status.map((key) => `<span class="status-tag ${key}">${statuses[key].label}</span>`).join("");
}

function entryReading(entry) {
  return `
    <p>${entry.detail}</p>
    <dl class="reading-notes">
      <div><dt>看哪几个细节</dt><dd>${entry.observe}</dd></div>
      <div><dt>衣着与社会</dt><dd>${entry.social}</dd></div>
      <div><dt>证据范围</dt><dd>${entry.context}</dd></div>
    </dl>`;
}

function entryCard(entry, inLane) {
  const image = imageForMode(entry, "entry-thumb");
  const visual = preferredScene(entry);
  const label = visual?.type ?? (entry.image ? "原始史料图" : "");
  return `
    <article class="entry-card${image ? " has-image" : ""}">
      ${image ? `<a class="entry-link thumbnail-link" href="#entry/${entry.id}" tabindex="-1" aria-hidden="true">${image}<span class="thumbnail-label${visual ? "" : " archive-label"}">${label}</span></a>` : ""}
      <div class="entry-copy">
        <p class="entry-date">${inLane ? `${entry.date} <span>·</span> ` : ""}${entry.place} <span>·</span> ${entry.evidence}</p>
        <h${inLane ? 5 : 4} class="entry-card-title"><a href="#entry/${entry.id}" class="entry-link">${entry.title}</a></h${inLane ? 5 : 4}>
        <p class="entry-summary">${entry.summary}</p>
        <div class="entry-identity">${statusTags(entry)}<p class="entry-wearer">${entry.wearer}</p></div>
        <details class="entry-reading"${expandedReading.checked ? " open" : ""}>
          <summary>细读衣着与社会</summary>
          <div>${entryReading(entry)}<ul class="reading-sources">${entry.sources.map((source) => `<li>${sourceAnchor(source)}</li>`).join("")}</ul></div>
        </details>
      </div>
    </article>`;
}

function lane(label, side, cases) {
  return `
    <section class="lane ${side}" aria-label="${label}">
      <h4><span class="lane-dot"></span>${label}</h4>
      ${cases.length ? cases.map((entry) => entryCard(entry, true)).join("") : '<p class="empty-lane">这一时期暂无符合筛选条件的条目。</p>'}
    </section>`;
}

function matchesFilter(entry) {
  const region = regionFilter.value;
  if (region === "overseas" && entry.region === "china") return false;
  if (region && region !== "overseas" && entry.region !== region) return false;
  if (statusFilter.value && !entry.status.includes(statusFilter.value)) return false;
  if (groupFilter.value && !entry.groups.includes(groupFilter.value)) return false;
  const { materials, garments } = entryTaxonomy.get(entry.id);
  if (materialFilter.value && !materials.includes(materialFilter.value)) return false;
  if (garmentFilter.value && !garments.includes(garmentFilter.value)) return false;
  if (keyFilter.checked && !keyEntryIds.has(entry.id)) return false;
  if (imageFilter.checked && !(preferredScene(entry) || entry.image)) return false;
  const query = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const searchable = [
    entry.date, entry.place, regions[entry.region], entry.wearer, entry.evidence,
    entry.title, entry.summary, entry.detail, entry.context, entry.observe, entry.social,
    ...entry.status.map((key) => statuses[key].label),
    ...entry.groups.map((group) => groups[group]), ...entry.sources.map(([label]) => label),
  ].join(" ").toLowerCase();
  return query.every((term) => searchable.includes(term));
}

function chapterGuide(era) {
  const exhibit = byId.get(mediaMode === "reconstruction" ? reconstructedChapters[era.id] : era.exhibit);
  const visual = preferredScene(exhibit);
  const photo = imageForMode(exhibit, "chapter-photo");
  return `
    <div class="chapter-guide${photo ? "" : " chapter-text-only"}">
      <div class="chapter-copy">
        <p class="chapter-date">${era.date}</p>
        <h3 id="${era.id}-title">${era.name}</h3>
        <p>${era.intro}</p>
        <p class="chapter-context">${era.society}</p>
        ${era.id === "origins" ? '<a class="chapter-more" href="#origins-walk">看史前穿衣的六组线索 ↓</a>' : ""}
        ${chapterDiagramLinks(era.id)}
      </div>
      ${photo ? `<figure class="chapter-exhibit">
        <a class="entry-link" href="#entry/${exhibit.id}">
          ${photo}
          <span class="chapter-caption"><strong>${exhibit.title} ↗</strong>
          ${visual ? sceneCaption(visual) : exhibit.image ? `<span>${exhibit.image.credit}</span>` : ""}</span>
        </a>
      </figure>` : ""}
    </div>`;
}

function chapterDiagramLinks(chapterId) {
  return (chapterDiagramIds[chapterId] ?? []).map((id) =>
    `<a class="entry-link chapter-more" href="#entry/${id}">${escapeHtml(wearingDiagrams[id].title)} ↗</a>`
  ).join("");
}

function cottonTradeLinks(chapterId) {
  if (chapterId === "court-global") {
    return `<a class="chapter-more" href="#cotton-trade">追踪印花棉如何进入机器时代 ↓</a>`;
  }
  if (chapterId !== "working") return "";
  return `<aside class="cotton-trade" id="cotton-trade" aria-labelledby="cotton-trade-title">
    <h4 id="cotton-trade-title">棉布怎样走进不同人的衣橱</h4>
    <p>从印度外销印花、英国机织、跨洋订货和成衣制作，读到印度人怎样以手纺布表达政治选择。</p>
    <p>沿时间排列的各站来自不同地点和馆藏。单件棉布的工厂、商路和穿着者，以各条目能够查实的记录为准。</p>
    <ol>${cottonTrail.map(([id, label]) => {
      const entry = byId.get(id);
      return `<li><a class="entry-link" href="#entry/${id}"><span>${entry.date}</span><strong>${label} ↗</strong></a></li>`;
    }).join("")}</ol>
  </aside>`;
}

function chapterWardrobes(era) {
  const groups = wardrobesByChapter[era.id];
  if (!groups) return "";
  return `<div class="chapter-gallery">
    <h4>全身着装对照 <span class="reproduction-label">AI 复原</span></h4>
    <div class="chapter-wardrobe-list">
      ${groups.map((id) => {
        const group = wardrobeById.get(id);
        return `<button type="button" class="chapter-wardrobe-trigger" data-wardrobe-inline="${id}" aria-expanded="false" aria-controls="${era.id}-wardrobe">
          ${mediaMode === "reconstruction" ? `<img src="${wardrobeImagePath(group)}" alt="" width="1536" height="1024" loading="lazy">` : ""}
          <span class="chapter-wardrobe-label"><span><strong>${escapeHtml(group.label)}</strong><small>${escapeHtml(group.period)}</small></span><span class="chapter-wardrobe-mark" aria-hidden="true">+</span></span>
        </button>`;
      }).join("")}
    </div>
    <div class="chapter-wardrobe-inline" id="${era.id}-wardrobe" hidden></div>
  </div>`;
}

function chronologicalCases(cases) {
  return `<ol class="chronology">${cases.map((entry) => `
    <li><p class="chrono-date"><span>${entry.date}</span><small>${regions[entry.region]}</small></p>${entryCard(entry, false)}</li>`).join("")}</ol>`;
}

function featuredCases(era, cases) {
  const featured = cases.filter((entry) => chapterHighlights[era.id].includes(entry.id));
  return featured.length ? featured : cases.slice(0, 3);
}

function setActiveEra(id) {
  const current = eraLinks.querySelector("[aria-current]");
  const next = [...eraLinks.querySelectorAll("a")].find((link) => link.hash === `#${id}`);
  if (current === next) return;
  current?.removeAttribute("aria-current");
  if (!next) return;
  next.setAttribute("aria-current", "location");
  if (eraNav.scrollHeight <= eraNav.clientHeight) return;
  const container = eraNav.getBoundingClientRect();
  const item = next.getBoundingClientRect();
  const distance = item.top < container.top ? item.top - container.top : Math.max(0, item.bottom - container.bottom);
  if (distance) eraNav.scrollBy({ top: distance, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

function bindEraObserver() {
  eraObserver?.disconnect();
  const sections = [...timeline.querySelectorAll(".era")];
  const readingLine = Math.round(innerHeight * .2);
  eraObserver = new IntersectionObserver(() => {
    const active = sections.find((section) => section.getBoundingClientRect().bottom > readingLine);
    setActiveEra(active?.id);
  }, { rootMargin: `-${readingLine}px 0px -${Math.max(0, innerHeight - readingLine - 2)}px 0px` });
  for (const section of sections) eraObserver.observe(section);
}

function chapterCases(era, showGuide) {
  if (timelineView === "parallel") {
    const china = era.cases.filter((entry) => entry.region === "china");
    const world = era.cases.filter((entry) => entry.region !== "china");
    return `<div class="lanes">
      ${regionFilter.value && regionFilter.value !== "china" ? "" : lane("中国", "china", china)}
      ${regionFilter.value === "china" ? "" : lane("其他地区", "world", world)}
    </div>`;
  }
  if (!showGuide) return chronologicalCases(era.cases);
  const featured = featuredCases(era, era.cases);
  const expanded = expandedEras.has(era.id);
  return `${cottonTradeLinks(era.id)}<div class="chapter-entry-controls"><h4>着装节点</h4>
    ${featured.length < era.cases.length ? `<button class="text-button" type="button" data-era-expanded="${era.id}" aria-expanded="${expanded}" aria-controls="${era.id}-entries">${expanded ? "收起到阶段要点" : `展开全部 ${era.cases.length} 条`}</button>` : ""}
    </div><div id="${era.id}-entries">${chronologicalCases(expanded ? era.cases : featured)}</div>`;
}

function renderTimeline() {
  syncTimelineUrl();
  visibleEntries = orderedEntries.filter(matchesFilter);
  const filtered = Object.values(filterFields).some((field) => field.value)
    || keyFilter.checked || imageFilter.checked || Boolean(search.value.trim());
  const showGuide = timelineView === "guide" && !filtered;
  childhoodStages.hidden = !showGuide;
  resetFilters.hidden = !filtered;
  resultCount.textContent = filtered
    ? `显示 ${visibleEntries.length} / ${entries.length} 条`
    : `${eras.length} 个时期 · ${visibleEntries.length} 条着装记录`;

  const periods = eras.map((era) => ({
    ...era,
    cases: visibleEntries.filter(({ year }) => year >= era.start && year <= era.end),
  }));
  eraLinks.innerHTML = periods.map((era) => {
    const label = `<span>${era.name}</span><small>${era.date}</small>`;
    return era.cases.length
      ? `<a class="era-link" href="#${era.id}">${label}</a>`
      : `<span class="era-link is-inactive">${label}</span>`;
  }).join("");
  timeline.innerHTML = periods.filter((era) => era.cases.length).map((era) => `
    <section class="era" id="${era.id}" aria-labelledby="${era.id}-title">
      ${chapterGuide(era)}
      ${showGuide ? chapterWardrobes(era) : ""}
      ${chapterCases(era, showGuide)}
    </section>`).join("");
  if (!visibleEntries.length) {
    timeline.innerHTML = '<div class="no-results"><h3>没有找到匹配的条目</h3><p>可以缩短关键词，或清除地区和人群筛选。</p><button class="text-button" type="button" data-clear>清除筛选</button></div>';
  }
  bindEraObserver();
}

function renderComparison() {
  const pair = readingPairs[comparisonIndex];
  comparisonSwitch.querySelectorAll("button").forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === comparisonIndex));
  });
  comparisonContent.innerHTML = `
    <div class="comparison-panel" aria-labelledby="pair-title">
      <div class="pair-intro"><div>${pair.scope ? `<p class="pair-scope">${pair.scope}</p>` : ""}<h3 id="pair-title">${pair.title}</h3></div><p>${pair.note}</p></div>
      <div class="pair-grid${pair.ids.length === 3 ? " three-cases" : ""}">${pair.ids.map((id) => {
        const entry = byId.get(id);
        const visual = preferredScene(entry);
        const image = imageForMode(entry, "pair-photo");
        return `
          <article class="pair-card">
            ${image ? `<figure class="pair-image">${image}<figcaption>${visual ? sceneCaption(visual) : entry.image.credit}</figcaption></figure>` : ""}
            <div class="pair-copy">
              <p class="entry-date">${entry.place} · ${entry.date}</p>
              <div class="entry-identity">${statusTags(entry)}</div>
              <h4>${entry.wearer}</h4><p>${entry.title}</p>
              <dl class="pair-notes"><div><dt>看图或读物</dt><dd>${entry.observe}</dd></div><div><dt>社会背景</dt><dd>${entry.social}</dd></div></dl>
              <a class="entry-link text-link" href="#entry/${entry.id}">查看史料与完整条目 <span aria-hidden="true">↗</span></a>
            </div>
          </article>`;
      }).join("")}</div>
    </div>`;
}

function renderSociety() {
  const track = societyTracks[societyIndex];
  societySwitch.querySelectorAll("button").forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === societyIndex));
  });
  societyContent.innerHTML = `
    <article class="society-panel">
      <div class="society-intro"><h3>${track.title}</h3><p>${track.text}</p></div>
      <ol class="track-list">${track.ids.map((id) => {
        const entry = byId.get(id);
        return `<li><p class="entry-date">${entry.date} · ${entry.place}</p>
          <h4><a class="entry-link" href="#entry/${entry.id}">${entry.title} ↗</a></h4><p>${entry.social}</p></li>`;
      }).join("")}</ol>
    </article>`;
}

function renderPeople() {
  document.querySelector("#people-grid").innerHTML = Object.entries(statuses).filter(([, value]) => value.image).map(([key, status]) => {
    const total = entries.filter((entry) => entry.status.includes(key)).length;
    return `<button type="button" class="person-card ${key}" data-person="${key}">
      <span class="person-visual" aria-hidden="true">${mediaMode === "reconstruction"
        ? sceneImage(reconstructions[personReconstruction[key]], "person-scene")
        : `<img src="assets/${status.image}.webp" alt="" loading="lazy">`}</span>
      <div><span class="person-name">${status.label}</span><span class="person-intro">${status.description}</span><span class="person-total">${total} 条记录 <span aria-hidden="true">↗</span></span></div>
    </button>`;
  }).join("");
}

function renderReferences() {
  document.querySelector("#references").innerHTML = references.filter(({ local }) => !local || location.protocol === "file:").map(({ title, text, href, owner }) => `
    <article class="reference"><p>${owner}</p><h3><a href="${href}"${sourcesLink(href)}>${title} <span aria-hidden="true">↗</span></a></h3><p>${text}</p></article>`
  ).join("");
  document.querySelector("#source-list").innerHTML = orderedEntries.map((entry) => `
    <li><a class="entry-link" href="#entry/${entry.id}">${entry.title}</a><span>${entry.sources.map(sourceAnchor).join("")}</span></li>`
  ).join("");
  document.querySelector("#glossary-list").innerHTML = Object.entries(glossary).map(([term, details]) => `
    <div><dt>${escapeHtml(term)}</dt><dd>${glossaryDefinition(details)}</dd></div>
  `).join("");
}

function glossaryDefinition({ meaning, scope, ids }, currentId) {
  return `<span class="glossary-meaning">${escapeHtml(meaning)}</span><span class="glossary-scope">${escapeHtml(scope)}</span>
    ${ids.filter((id) => id !== currentId).map((id) =>
      `<a class="entry-link glossary-related" href="#entry/${id}">${escapeHtml(byId.get(id).title)} ↗</a>`
    ).join("")}`;
}

function markGlossaryTerms(entry) {
  const walker = document.createTreeWalker(dialogContent, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest("a, button, summary, svg, .detail-alternate, [aria-hidden]")
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const seen = new Set();
  for (const node of nodes) {
    const fragment = document.createDocumentFragment();
    let cursor = 0;
    for (const match of node.data.matchAll(glossaryPattern)) {
      const term = glossaryForms.get(match[0].toLowerCase());
      if (seen.has(term)) continue;
      seen.add(term);
      const id = `term-definition-${seen.size}`;
      const template = document.createElement("template");
      template.innerHTML = `<button type="button" class="glossary-term" aria-expanded="false" aria-controls="${id}">${escapeHtml(match[0])}</button><span class="glossary-definition" id="${id}" hidden>${glossaryDefinition(glossary[term], entry.id)}</span>`;
      fragment.append(node.data.slice(cursor, match.index), template.content);
      cursor = match.index + match[0].length;
    }
    if (cursor) {
      fragment.append(node.data.slice(cursor));
      node.replaceWith(fragment);
    }
  }
}

function sourceAnchor([label, href]) {
  return `<a class="source-link" href="${escapeHtml(href)}"${sourcesLink(href)}>${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
}

function wearingDiagram(diagram) {
  if (!diagram) return "";
  let diagramVisual;
  if (diagram.visual) {
    diagramVisual = renderStructureVisual(diagram.visual);
  } else if (diagram.layers) {
    diagramVisual = `<div class="silk-layers" aria-hidden="true"><span>外</span>${Array.from({length: diagram.layers}, (_, i) => `<b>${i + 1}</b>`).join("")}<span>内</span></div>`;
  } else {
    diagramVisual = `<div class="shoe-section" role="img" aria-label="横截面示意：鹿皮鞋面包在外，内侧椴树韧皮网固定干草，脚下是一层皮底。">
        <div class="shoe-section-slice" aria-hidden="true">
          <span class="shoe-leather"></span><span class="shoe-mesh"></span>
          <span class="shoe-grass"></span><span class="shoe-foot">脚</span><span class="shoe-sole"></span>
        </div>
      </div>`;
  }
  return `<figure class="wearing-diagram">
    <figcaption><h3>${escapeHtml(diagram.title)}</h3><p>${escapeHtml(diagram.subtitle)}</p></figcaption>
    ${diagramVisual}
    <ol class="wearing-parts${diagram.layers ? " wearing-silk" : ""}">
      ${diagram.parts.map(([title, detail, texture]) => `<li>
        ${texture ? `<span class="shoe-swatch shoe-${texture}" aria-hidden="true"></span>` : ""}
        <strong>${escapeHtml(title)}</strong><span>${escapeHtml(detail)}</span>
      </li>`).join("")}
    </ol>
    <p class="wearing-note">${escapeHtml(diagram.note)}</p>
    <ul>${diagram.sources.map((source) => `<li>${sourceAnchor(source)}</li>`).join("")}</ul>
  </figure>`;
}

function showEntry(entry) {
  const refocusTitle = dialogContent.contains(document.activeElement);
  currentEntry = entry;
  const visual = visualForEntry(entry);
  const wardrobes = wardrobeComparisons.filter((group) => group.figures.some((person) => person.entry === entry.id));
  const hasArchive = Boolean(entry.image);
  const showScene = visual && mediaMode === "reconstruction";
  const archiveFigure = hasArchive ? `<figure class="detail-image">${entryImage(entry, "detail-photo")}<figcaption><span class="archive-label">原始史料图</span> ${entry.image.credit}</figcaption></figure>` : "";
  const sceneFigure = visual ? `<figure class="detail-image">${sceneImage(visual, "detail-photo")}<figcaption>${sceneCaption(visual)}</figcaption></figure>` : "";
  dialogContent.innerHTML = `
    <article class="entry-detail">
      <p class="entry-date">${entry.date} · ${entry.place}</p>
      <h2 id="entry-title" tabindex="-1">${entry.title}</h2>
      <dl class="entry-attributes"><div><dt>穿着人群</dt><dd>${entry.wearer}</dd></div><div><dt>证据类型</dt><dd>${entry.evidence}</dd></div><div><dt>社会身份</dt><dd>${statusTags(entry)}</dd></div></dl>
      ${showScene ? sceneFigure : archiveFigure}
      ${showScene && hasArchive ? `<details class="detail-alternate"><summary>查看原始史料图</summary>${archiveFigure}</details>` : ""}
      ${mediaMode === "archive" && visual ? `<details class="detail-alternate"><summary>查看人物复原图</summary>${sceneFigure}</details>` : ""}
      ${wardrobes.map((wardrobe) => `<p><a class="text-link" href="#comparisons" data-wardrobe-target="${escapeHtml(wardrobe.id)}">看全身对照 · ${escapeHtml(wardrobe.label)} ↘</a></p>`).join("")}
      ${wearingDiagram(wearingDiagrams[entry.id])}
      ${entryReading(entry)}
      <h3>出处</h3>
      <ul>${entry.sources.map((source) => `<li>${sourceAnchor(source)}</li>`).join("")}</ul>
    </article>`;
  markGlossaryTerms(entry);
  if (!dialog.open) dialog.showModal();
  const neighbors = entryNeighbors(entry);
  updateDialogSteps(dialog, neighbors.previous, neighbors.next,
    neighbors.index < 0 ? "" : `${neighbors.index + 1} / ${visibleEntries.length}`);
  if (refocusTitle) dialogContent.querySelector("#entry-title").focus({ preventScroll: true });
  dialog.scrollTop = 0;
}

function entryNeighbors(entry) {
  const index = visibleEntries.indexOf(entry);
  if (index >= 0) return { index, previous: visibleEntries[index - 1], next: visibleEntries[index + 1] };
  const rank = entryOrder.get(entry.id);
  const nextIndex = visibleEntries.findIndex((candidate) => entryOrder.get(candidate.id) > rank);
  return {
    index,
    previous: visibleEntries[(nextIndex < 0 ? visibleEntries.length : nextIndex) - 1],
    next: visibleEntries[nextIndex],
  };
}

function updateDialogSteps(target, previous, next, label) {
  const back = target.querySelector('[data-step="-1"]');
  const forward = target.querySelector('[data-step="1"]');
  const position = target.querySelector(".dialog-position");
  const focused = document.activeElement;
  back.disabled = !previous;
  forward.disabled = !next;
  position.textContent = label;
  if ((focused === back && back.disabled) || (focused === forward && forward.disabled)) {
    (next ? forward : previous ? back : target.querySelector(".icon-button")).focus();
  }
}

function bindDialogSteps(target, change) {
  target.querySelector(".dialog-nav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-step]");
    if (button) change(Number(button.dataset.step));
  });
  target.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
      || event.target.closest("input, textarea, select, [contenteditable]")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      change(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
}

bindDialogSteps(dialog, (direction) => {
  const { previous, next } = entryNeighbors(currentEntry);
  const entry = direction === -1 ? previous : next;
  if (!entry) return;
  history.replaceState(history.state, "", `#entry/${entry.id}`);
  showEntry(entry);
});

function readHash() {
  if (location.hash.startsWith("#entry/")) {
    const entry = byId.get(location.hash.slice(7));
    if (entry) {
      showEntry(entry);
      return;
    }
  }
  if (dialog.open) dialog.close();
  const id = location.hash.slice(1);
  if (eras.some((era) => era.id === id)) setActiveEra(id);
}

function focusSearch() {
  form.scrollIntoView({ block: "center" });
  search.focus({ preventScroll: true });
}

function resetTimelineFilters(status = "") {
  for (const field of Object.values(filterFields)) field.value = "";
  statusFilter.value = status;
  search.value = "";
  keyFilter.checked = false;
  imageFilter.checked = false;
  renderTimeline();
}

const filterFields = {
  region: regionFilter,
  status: statusFilter,
  group: groupFilter,
  material: materialFilter,
  garment: garmentFilter,
};

function syncTimelineUrl() {
  const url = new URL(location.href);
  const values = {
    ...Object.fromEntries(Object.entries(filterFields).map(([key, field]) => [key, field.value])),
    q: search.value,
    view: timelineView === "guide" ? "" : timelineView,
    media: mediaMode === "reconstruction" ? "" : mediaMode,
    key: keyFilter.checked ? "1" : "",
    img: imageFilter.checked ? "1" : "",
  };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.search !== location.search) history.replaceState(history.state, "", url);
  timelineSearch = location.search;
}

function restoreTimelineUrl() {
  const params = new URLSearchParams(location.search);
  for (const [key, field] of Object.entries(filterFields)) {
    field.value = params.get(key) ?? "";
    if (field.selectedIndex < 0) field.selectedIndex = 0;
  }
  search.value = params.get("q") ?? "";
  keyFilter.checked = params.get("key") === "1";
  imageFilter.checked = params.get("img") === "1";
  const view = params.get("view");
  timelineView = ["chronology", "parallel"].includes(view) ? view : "guide";
  mediaMode = params.get("media") === "archive" ? "archive" : "reconstruction";
  updateViewButtons();
  updateMediaButtons();
}

form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("input", renderTimeline);
form.addEventListener("reset", (event) => {
  event.preventDefault();
  resetTimelineFilters();
  if (document.activeElement === document.body || document.activeElement === resetFilters) search.focus();
});
timeline.addEventListener("click", (event) => {
  if (event.target.closest("[data-clear]")) form.reset();
  const button = event.target.closest("[data-era-expanded]");
  if (!button) return;
  const era = eras.find((period) => period.id === button.dataset.eraExpanded);
  const cases = orderedEntries.filter(({ year }) => year >= era.start && year <= era.end);
  const expanded = !expandedEras.has(era.id);
  if (expanded) expandedEras.add(era.id);
  else expandedEras.delete(era.id);
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? "收起到阶段要点" : `展开全部 ${cases.length} 条`;
  document.getElementById(`${era.id}-entries`).innerHTML = chronologicalCases(expanded ? cases : featuredCases(era, cases));
});
document.querySelector(".hero").addEventListener("click", (event) => {
  const link = event.target.closest("[data-era-jump]");
  if (link && !document.getElementById(link.hash.slice(1))) resetTimelineFilters();
});
document.querySelector("#people-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-person]");
  if (!button) return;
  resetTimelineFilters(button.dataset.person);
  location.hash = "#timeline";
  document.querySelector("#timeline").scrollIntoView();
  statusFilter.focus({ preventScroll: true });
});
timelineViews.addEventListener("click", (event) => {
  const button = event.target.closest("[data-view]");
  if (!button) return;
  timelineView = button.dataset.view;
  updateViewButtons();
  renderTimeline();
});

function updateViewButtons() {
  for (const control of timelineViews.querySelectorAll("[data-view]")) {
    control.setAttribute("aria-pressed", String(control.dataset.view === timelineView));
  }
}

function updateMediaButtons() {
  const archival = mediaMode === "archive";
  for (const control of document.querySelectorAll("[data-media]")) control.setAttribute("aria-pressed", String(control.dataset.media === mediaMode));
  document.querySelector(".hero-reconstruction").hidden = archival;
  document.querySelector(".hero-exhibits").hidden = !archival;
  document.querySelector("#media-note").textContent = archival
    ? "当前显示馆藏实物、画作与档案照片。未配图的条目仍可查看出处。"
    : "优先显示 AI 人物复原，也会展示有出处的原始史料图。";
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-media]");
  if (!button || button.dataset.media === mediaMode) return;
  mediaMode = button.dataset.media;
  updateMediaButtons();
  renderOriginScenes();
  renderTimeline();
  renderComparison();
  renderPeople();
});
expandedReading.addEventListener("change", () => {
  for (const detail of timeline.querySelectorAll(".entry-reading")) detail.open = expandedReading.checked;
});
document.querySelector(".search-link").addEventListener("click", focusSearch);
document.addEventListener("keydown", (event) => {
  const editing = event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]");
  if (event.key === "/" && !editing && !document.querySelector("dialog[open]") && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    focusSearch();
  }
});
comparisonSwitch.innerHTML = readingPairs.map((pair, index) =>
  `<button type="button" data-pair="${index}" aria-pressed="false">${pair.label}</button>`
).join("");
comparisonSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pair]");
  if (!button) return;
  comparisonIndex = Number(button.dataset.pair);
  renderComparison();
});
childhoodStages.innerHTML = `<strong>儿童着装</strong>${eras.flatMap((era) =>
  childrenWardrobes.filter((group) => wardrobesByChapter[era.id]?.includes(group.id)).map((group) =>
    `<a href="#${era.id}" data-childhood-stage="${group.id}">${escapeHtml(group.shortLabel)} <span aria-hidden="true">↘</span></a>`
  )
).join("")}`;
childhoodStages.addEventListener("click", (event) => {
  const link = event.target.closest("[data-childhood-stage]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const trigger = timeline.querySelector(`[data-wardrobe-inline="${link.dataset.childhoodStage}"]`);
  if (trigger?.getAttribute("aria-expanded") === "false") trigger.click();
});
societySwitch.innerHTML = societyTracks.map((track, index) =>
  `<button type="button" data-track="${index}" aria-pressed="false">${track.name}</button>`
).join("");
societySwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-track]");
  if (!button) return;
  societyIndex = Number(button.dataset.track);
  renderSociety();
});
document.addEventListener("click", (event) => {
  const link = event.target.closest(".entry-link");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const fromWardrobeDialog = wardrobeDialog.open && wardrobeDialog.contains(link);
  if (fromWardrobeDialog) wardrobeDialog.close();
  if (dialog.open) {
    history.replaceState(history.state, "", link.hash);
  } else {
    const thumbnailTitle = link.classList.contains("thumbnail-link")
      ? link.closest("article").querySelector(".entry-card-title a")
      : null;
    entryTrigger = fromWardrobeDialog ? document.activeElement : thumbnailTitle ?? link;
    history.pushState({ entryFromPage: true }, "", link.hash);
  }
  readHash();
});
document.querySelector("#close-entry").addEventListener("click", () => dialog.close());
dialogContent.addEventListener("click", (event) => {
  const term = event.target.closest(".glossary-term");
  if (!term) return;
  const expanded = term.getAttribute("aria-expanded") === "true";
  term.setAttribute("aria-expanded", String(!expanded));
  document.getElementById(term.getAttribute("aria-controls")).hidden = expanded;
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => {
  const trigger = entryTrigger;
  entryTrigger = null;
  if (location.hash.startsWith("#entry/")) {
    if (history.state?.entryFromPage) {
      entryReturnFocus = trigger;
      history.back();
      return;
    }
    history.replaceState(null, "", "#timeline");
    document.querySelector("#timeline").scrollIntoView();
    document.querySelector("#timeline-title").focus({ preventScroll: true });
  }
  if (trigger?.isConnected) requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
});
window.addEventListener("hashchange", () => {
  readHash();
  const trigger = entryReturnFocus;
  entryReturnFocus = null;
  if (!dialog.open && trigger?.isConnected) requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
});
window.addEventListener("resize", bindEraObserver);
window.addEventListener("popstate", () => {
  if (location.search === timelineSearch) return;
  restoreTimelineUrl();
  renderTimeline();
  renderOriginScenes();
  renderComparison();
  renderPeople();
  readHash();
});

restoreTimelineUrl();
renderHeroTimeline();
renderTimeline();
renderOriginScenes();
renderComparison();
renderPeople();
renderSociety();
renderReferences();
readHash();
