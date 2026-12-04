const modules = [
  { id: "M1", name: "远古—夏商", period: "约前8000—前1046年", theme: "农耕定居、治水协作与早期国家" },
  { id: "M2", name: "西周—战国", period: "前1046—前221年", theme: "礼制、变法与百家争鸣" },
  { id: "M3", name: "秦—两汉", period: "前221—220年", theme: "大一统与跨区域交流" },
  { id: "M4", name: "魏晋—隋唐", period: "220—907年", theme: "南北交融、科举与运河" },
  { id: "M5", name: "宋—元", period: "960—1368年", theme: "商业社会、货币与技术传播" },
  { id: "M6", name: "明—清前中期", period: "1368—1840年", theme: "海上交流、赋税变革与知识汇编" },
  { id: "M7", name: "晚清—民国", period: "1840—1949年", theme: "工业起步、共和与新文化" },
  { id: "M8", name: "1949—1999", period: "1949—1999年", theme: "制度建设、民生与改革开放" },
  { id: "M9", name: "2000年至今", period: "2000年至今", theme: "基础设施、数字服务与人工智能" },
];

const categories = ["制度治理", "兴农治水", "科技工程", "思想教育", "商业金融", "民生平权", "数字智能"];
const detailFields = [
  ["painPoint", "时代难题"], ["innovation", "关键创新"], ["mechanism", "运作机制"],
  ["socialShift", "社会影响"], ["modernLegacy", "现代回响"],
];
const requiredText = ["id", "moduleId", "era", "yearLabel", "figure", "figureRole", "title", "category",
  "tagline", ...detailFields.map(([field]) => field)];
const dataKey = "huaxia-chronicle.data.v1";
const themeKey = "huaxia-chronicle.theme.v1";
const viewKey = "huaxia-chronicle.view.v1";

const eraLinks = document.querySelector("#era-links");
const filters = document.querySelector("#filters");
const search = document.querySelector("#search");
const pinned = document.querySelector(".pinned");
const content = document.querySelector("#timeline-content");
const resultCount = document.querySelector("#result-count");
const progress = document.querySelector("#reading-progress");
const distribution = document.querySelector("#distribution");
const detailDialog = document.querySelector("#detail-dialog");
const detailContent = document.querySelector("#detail-content");
const previousNode = document.querySelector("#previous-node");
const nextNode = document.querySelector("#next-node");
const nodeCounter = document.querySelector("#node-counter");
const nodeAnnouncement = document.querySelector("#node-announcement");
const importDialog = document.querySelector("#import-dialog");
const fileInput = document.querySelector("#import-files");
const importStatus = document.querySelector("#import-status");
const applyImport = document.querySelector("#apply-import");
const resetData = document.querySelector("#reset-data");
const themeToggles = document.querySelectorAll("[data-theme-toggle]");
const quickActions = document.querySelector("#quick-actions");
const viewSwitch = document.querySelector("#view-switch");

let initialData = [];
let records = [];
let visibleRecords = [];
let detailIndex = -1;
let usingImportedData = false;
let selectedCategories = new Set();
let pendingImport;
let selectionVersion = 0;
let timelineSections = [];
let activeEra;
let scrollFrame;
let chartPreview;
let dataReady = false;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function readLocal(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function storeLocal(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}

function normalizeText(value) {
  return value.normalize("NFKC").toLocaleLowerCase("zh-CN");
}

function validateRecords(value) {
  if (!Array.isArray(value) || !value.length) throw new Error("需要至少一个节点组成的 JSON 数组。");
  const ids = new Set();
  return value.map((record, index) => {
    const label = "第 " + (index + 1) + " 条";
    if (!record || typeof record !== "object" || Array.isArray(record)) throw new Error(label + "须为对象。");
    for (const field of requiredText) {
      if (typeof record[field] !== "string" || !record[field].trim()) {
        throw new Error(label + "缺少有效的 " + field + "。");
      }
    }
    if (ids.has(record.id)) throw new Error("节点 ID 重复：" + record.id);
    ids.add(record.id);
    if (!modules.some((module) => module.id === record.moduleId)) throw new Error(label + "的 moduleId 须在 M1–M9 内。");
    if (!Number.isSafeInteger(record.yearSort) || record.yearSort === 0) throw new Error(label + "的 yearSort 须为非零整数。");
    if (!Number.isInteger(record.impactLevel) || record.impactLevel < 1 || record.impactLevel > 5) {
      throw new Error(label + "的 impactLevel 须为 1 至 5 的整数。");
    }
    if (!categories.includes(record.category) || !Array.isArray(record.secondaryCategories) ||
        record.secondaryCategories.some((category) => !categories.includes(category))) {
      throw new Error(label + "的领域不符合约定的七个分类。");
    }
    if (!Array.isArray(record.keywords) || record.keywords.some((keyword) => typeof keyword !== "string") ||
        typeof record.quote !== "string") {
      throw new Error(label + "的 keywords 须为字符串数组，quote 须为字符串。");
    }
    return record;
  });
}

function categoryBadge(category) {
  const badge = element("span", "category-badge");
  badge.dataset.category = category;
  badge.append(element("span", "category-dot"), document.createTextNode(category));
  return badge;
}

function currentMatches(record, terms) {
  const selected = !selectedCategories.size || [record.category, ...record.secondaryCategories]
    .some((category) => selectedCategories.has(category));
  if (!selected || !terms.length) return selected;
  const searchable = normalizeText([
    record.figure, record.figureRole, record.title, record.era, record.yearLabel,
    record.tagline, record.category, ...record.secondaryCategories, ...record.keywords,
    ...detailFields.map(([field]) => record[field]),
  ].join(" "));
  return terms.every((word) => searchable.includes(word));
}

function buildNavigation() {
  for (const module of modules) {
    const link = element("a", "era-link", module.name);
    link.href = "#" + module.id;
    link.dataset.era = module.id;
    link.addEventListener("click", (event) => {
      if (link.getAttribute("aria-disabled") === "true") event.preventDefault();
    });
    eraLinks.append(link);
  }
  for (const category of ["", ...categories]) {
    const button = element("button", "filter");
    button.type = "button";
    button.dataset.filter = category;
    if (category) {
      button.dataset.category = category;
      button.append(element("span", "category-dot"));
    }
    button.append(document.createTextNode(category || "全部领域"));
    button.addEventListener("click", () => {
      const top = document.querySelector("#timeline").getBoundingClientRect().top;
      const headingTop = document.querySelector(".timeline-heading").getBoundingClientRect().top;
      if (!category) selectedCategories.clear();
      else if (selectedCategories.has(category)) selectedCategories.delete(category);
      else selectedCategories.add(category);
      renderTimeline();
      if (top < 0 && headingTop < pinned.offsetHeight) {
        window.scrollTo({ top: window.scrollY + top, behavior: "instant" });
      }
    });
    filters.append(button);
  }
}

function createCard(record) {
  const row = element("li", "event-row");
  row.dataset.category = record.category;
  const date = element("div", "event-date", record.yearLabel);
  if (typeof record.dateNote === "string" && record.dateNote) date.append(element("span", "", record.dateNote));
  const marker = element("span", "event-marker");
  marker.setAttribute("aria-hidden", "true");
  const card = element("button", "event-card");
  card.type = "button";
  card.setAttribute("aria-haspopup", "dialog");
  const info = element("span", "event-info");
  const meta = element("span", "event-meta");
  meta.append(categoryBadge(record.category), element("span", "", record.figure));
  info.append(meta, element("strong", "event-title", record.title), element("span", "event-summary", record.tagline));
  const open = element("span", "event-open", "+");
  open.setAttribute("aria-hidden", "true");
  card.append(info, open);
  card.addEventListener("click", () => showDetails(record));
  row.append(date, marker, card);
  return row;
}

function renderTimeline() {
  const terms = normalizeText(search.value).split(/\s+/u).filter(Boolean);
  const visible = records.filter((record) => currentMatches(record, terms));
  for (const button of filters.children) {
    const category = button.dataset.filter;
    button.setAttribute("aria-pressed", String(category ? selectedCategories.has(category) : !selectedCategories.size));
  }
  const fragment = document.createDocumentFragment();
  timelineSections = [];
  visibleRecords = [];
  for (const module of modules) {
    const moduleRecords = visible.filter((record) => record.moduleId === module.id);
    const link = eraLinks.querySelector('[data-era="' + module.id + '"]');
    if (!moduleRecords.length) {
      link.setAttribute("aria-disabled", "true");
      link.tabIndex = -1;
      continue;
    }
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    const section = element("section", "era-section");
    section.id = module.id;
    section.setAttribute("aria-labelledby", module.id + "-title");
    section.setAttribute("aria-label", module.name);
    const chapter = element("header", "chapter");
    const heading = element("h2", "", module.name);
    heading.id = module.id + "-title";
    chapter.append(element("span", "chapter-period", module.period), heading, element("p", "chapter-note", module.theme));
    const list = element("ol", "event-list");
    list.append(...moduleRecords.map(createCard));
    section.append(chapter, list);
    fragment.append(section);
    timelineSections.push(section);
    visibleRecords.push(...moduleRecords);
  }
  if (!visible.length) {
    const empty = element("div", "empty-state");
    empty.append(element("p", "", "没有符合当前条件的展签。"));
    const clear = element("button", "quiet-button", "清除筛选");
    clear.type = "button";
    clear.addEventListener("click", () => {
      clearFilters();
      search.focus();
    });
    empty.append(clear);
    fragment.append(empty);
  }
  content.replaceChildren(fragment);
  content.setAttribute("aria-busy", "false");
  resultCount.textContent = visible.length === records.length
    ? "共 " + records.length + " 个展签"
    : "显示 " + visible.length + " 个展签，共 " + records.length + " 个";
  activeEra = undefined;
  updateReadingPosition();
}

function clearFilters() {
  search.value = "";
  selectedCategories.clear();
  renderTimeline();
}

function updateReadingPosition() {
  const scrollLimit = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (scrollLimit > 0 ? Math.min(100, window.scrollY / scrollLimit * 100) : 0) + "%";
  quickActions.hidden = window.scrollY <= window.innerHeight;
  const readingLine = pinned.getBoundingClientRect().bottom + 68;
  let current = timelineSections[0];
  for (const section of timelineSections) {
    if (section.getBoundingClientRect().top > readingLine) break;
    current = section;
  }
  if (current?.id === activeEra) {
    if (!current) for (const link of eraLinks.children) link.removeAttribute("aria-current");
    return;
  }
  activeEra = current?.id;
  for (const link of eraLinks.children) {
    if (link.dataset.era === activeEra) {
      link.setAttribute("aria-current", "location");
      const parentBounds = eraLinks.getBoundingClientRect();
      const linkBounds = link.getBoundingClientRect();
      if (linkBounds.right > parentBounds.right || linkBounds.left < parentBounds.left) {
        eraLinks.scrollLeft += (linkBounds.left - parentBounds.left) - (parentBounds.width - linkBounds.width) / 2;
      }
    } else link.removeAttribute("aria-current");
  }
}

function queueReadingUpdate() {
  if (scrollFrame) return;
  scrollFrame = requestAnimationFrame(() => {
    scrollFrame = undefined;
    updateReadingPosition();
  });
}

function goToEra(moduleId, category) {
  search.value = "";
  selectedCategories = new Set(category ? [category] : []);
  renderTimeline();
  const section = document.getElementById(moduleId);
  if (!section) return;
  history.replaceState(null, "", "#" + moduleId);
  section.scrollIntoView();
}

function renderDistribution() {
  const legend = element("div", "distribution-legend");
  for (const category of categories) {
    const item = element("span");
    item.dataset.category = category;
    item.append(element("i", "category-dot"), document.createTextNode(category));
    legend.append(item);
  }
  distribution.replaceChildren(legend);
  const totals = modules.map((module) => records.filter((record) => record.moduleId === module.id));
  const max = Math.max(1, ...totals.map((group) => group.length));
  modules.forEach((module, index) => {
    const group = totals[index];
    const row = element("div", "chart-row");
    const track = element("div", "chart-track");
    for (const category of categories) {
      const count = group.filter((record) => record.category === category).length;
      if (!count) continue;
      const segment = element("button");
      segment.type = "button";
      segment.style.flexBasis = (100 * count / max) + "%";
      segment.dataset.category = category;
      segment.title = module.name + " · " + category + " · " + count + " 个";
      segment.setAttribute("aria-label", segment.title + "，查看展签");
      segment.addEventListener("mouseenter", () => { chartPreview.textContent = segment.title; });
      segment.addEventListener("mouseleave", () => { chartPreview.textContent = ""; });
      segment.addEventListener("focus", () => { chartPreview.textContent = segment.title; });
      segment.addEventListener("blur", () => { chartPreview.textContent = ""; });
      segment.addEventListener("click", () => goToEra(module.id, category));
      track.append(segment);
    }
    row.append(element("span", "", module.name), track, element("span", "chart-total", group.length));
    distribution.append(row);
  });
  chartPreview = element("div", "chart-preview");
  distribution.append(chartPreview);
}

function appendReference(record) {
  const list = element("ul", "detail-sources");
  const sources = Array.isArray(record.sources) ? record.sources : [];
  for (const source of sources) {
    if (typeof source?.label !== "string" || !source.label.trim() || typeof source?.url !== "string") continue;
    let url;
    try { url = new URL(source.url); } catch { continue; }
    if (!["https:", "http:"].includes(url.protocol)) continue;
    const link = element("a", "", source.label);
    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const icon = element("span", "external-icon", "↗");
    icon.setAttribute("aria-hidden", "true");
    link.append(icon, element("span", "visually-hidden", "（在新标签页打开）"));
    const item = element("li");
    item.append(link);
    list.append(item);
  }
  const hasSources = list.childElementCount > 0;
  const note = typeof record.note === "string" ? record.note.trim() : "";
  if (!hasSources && !note) return;
  const section = element("section", "detail-section detail-reference");
  section.append(element("h3", "", hasSources ? "出处与延伸阅读" : "编目说明"));
  if (hasSources) section.append(list);
  if (note) {
    if (hasSources) section.append(element("h4", "reference-note-label", "编目说明"));
    section.append(element("p", "", note));
  }
  detailContent.append(section);
}

function renderDetail(record) {
  const meta = element("div", "event-meta");
  const date = [record.yearLabel, record.dateNote, record.era].filter(Boolean).join(" · ");
  meta.append(categoryBadge(record.category), element("span", "", date));
  if (record.impactLevel === 5) meta.append(element("span", "milestone", "里程碑"));
  const heading = element("h2", "", record.title);
  heading.id = "detail-title";
  const person = element("p", "detail-person", record.figure + " · " + record.figureRole);
  const summary = element("p", "detail-intro", record.tagline);
  const keywords = element("div", "detail-keywords");
  const tags = [...new Set([...record.secondaryCategories, ...record.keywords])].filter((tag) => tag !== record.category);
  keywords.append(...tags.map((tag) => element("span", "", tag)));
  detailContent.replaceChildren(meta, heading, person, summary, keywords);
  for (const [field, label] of detailFields) {
    const section = element("section", "detail-section");
    section.append(element("h3", "", label), element("p", "", record[field]));
    detailContent.append(section);
  }
  if (record.quote.trim()) detailContent.append(element("blockquote", "detail-quote", record.quote));
  appendReference(record);
}

function renderDetailAt(index) {
  const record = visibleRecords[index];
  if (!record) return;
  detailIndex = index;
  renderDetail(record);
  detailContent.scrollTop = 0;
  nodeCounter.textContent = (index + 1) + " / " + visibleRecords.length;
  nodeAnnouncement.textContent = "，" + record.title;
  const focused = document.activeElement;
  previousNode.disabled = index === 0;
  nextNode.disabled = index === visibleRecords.length - 1;
  if (focused === previousNode && previousNode.disabled) nextNode.focus();
  if (focused === nextNode && nextNode.disabled) previousNode.focus();
}

function showDetails(record) {
  renderDetailAt(visibleRecords.indexOf(record));
  detailDialog.showModal();
}

function setStatus(message, error = false) {
  importStatus.textContent = message;
  importStatus.dataset.error = String(error);
}

function setRecords(nextRecords) {
  records = [...nextRecords].sort((first, second) =>
    first.yearSort - second.yearSort || first.id.localeCompare(second.id));
  renderTimeline();
  renderDistribution();
}

async function prepareImport() {
  const version = ++selectionVersion;
  pendingImport = undefined;
  applyImport.disabled = true;
  const files = [...fileInput.files];
  if (!files.length) {
    setStatus("");
    return;
  }
  setStatus("正在检查 JSON…");
  try {
    const batches = await Promise.all(files.map(async (file) => {
      try {
        return validateRecords(JSON.parse((await file.text()).replace(/^\uFEFF/u, "")));
      } catch (error) {
        throw new Error(file.name + " — " + error.message);
      }
    }));
    const incoming = batches.flat();
    const replaced = new Set(incoming.map((record) => record.moduleId));
    const next = validateRecords([...records.filter((record) => !replaced.has(record.moduleId)), ...incoming]);
    if (version !== selectionVersion) return;
    pendingImport = next;
    applyImport.disabled = false;
    const periodNames = modules.filter((module) => replaced.has(module.id)).map((module) => module.name);
    setStatus("共 " + incoming.length + " 条，将替换 " + periodNames.join("、") + "的展签。");
  } catch (error) {
    if (version === selectionVersion) setStatus(error.message, true);
  }
}

function setTheme(isDark) {
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  for (const toggle of themeToggles) {
    toggle.setAttribute("aria-pressed", String(isDark));
    toggle.setAttribute("aria-label", isDark ? "关闭夜览" : "开启夜览");
  }
  quickActions.querySelector(".quick-theme").textContent = isDark ? "日览" : "夜览";
}

function setView(isCompact) {
  document.documentElement.dataset.view = isCompact ? "compact" : "standard";
  viewSwitch.textContent = isCompact ? "标准视图" : "精简视图";
  viewSwitch.setAttribute("aria-pressed", String(isCompact));
}

buildNavigation();
setTheme(readLocal(themeKey) === "dark");
setView(readLocal(viewKey) === "compact");
for (const toggle of themeToggles) {
  toggle.addEventListener("click", () => {
    const isDark = document.documentElement.dataset.theme !== "dark";
    setTheme(isDark);
    storeLocal(themeKey, isDark ? "dark" : "light");
  });
}
viewSwitch.addEventListener("click", () => {
  const isCompact = document.documentElement.dataset.view !== "compact";
  setView(isCompact);
  storeLocal(viewKey, isCompact ? "compact" : "standard");
  queueReadingUpdate();
});
previousNode.addEventListener("click", () => renderDetailAt(detailIndex - 1));
nextNode.addEventListener("click", () => renderDetailAt(detailIndex + 1));
detailDialog.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
  event.preventDefault();
  renderDetailAt(detailIndex + (event.key === "ArrowLeft" ? -1 : 1));
});
quickActions.querySelector("a").addEventListener("click", () => {
  document.querySelector(".brand").focus({ preventScroll: true });
});
search.addEventListener("input", () => { if (dataReady) renderTimeline(); });
window.addEventListener("scroll", queueReadingUpdate, { passive: true });
window.addEventListener("resize", queueReadingUpdate);
new ResizeObserver(() => {
  document.documentElement.style.setProperty("--pinned-height", pinned.offsetHeight + "px");
  queueReadingUpdate();
}).observe(pinned);

for (const dialog of [detailDialog, importDialog]) {
  dialog.querySelector("[data-close]").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
}
for (const trigger of document.querySelectorAll("[data-import-trigger]")) {
  trigger.addEventListener("click", () => {
    selectionVersion++;
    fileInput.value = "";
    pendingImport = undefined;
    applyImport.disabled = true;
    resetData.disabled = !usingImportedData || !initialData.length;
    setStatus("");
    importDialog.showModal();
  });
}
fileInput.addEventListener("change", prepareImport);
applyImport.addEventListener("click", () => {
  if (!pendingImport) return;
  const saved = storeLocal(dataKey, JSON.stringify(pendingImport));
  usingImportedData = true;
  dataReady = true;
  selectedCategories.clear();
  search.value = "";
  setRecords(pendingImport);
  pendingImport = undefined;
  fileInput.value = "";
  applyImport.disabled = true;
  resetData.disabled = !initialData.length;
  setStatus(saved ? "已导入，刷新后仍可使用。" : "已导入本次页面。浏览器存储不可用，刷新后将恢复原数据。", !saved);
});
resetData.addEventListener("click", () => {
  const saved = storeLocal(dataKey, null);
  usingImportedData = false;
  selectedCategories.clear();
  search.value = "";
  setRecords(initialData);
  resetData.disabled = true;
  selectionVersion++;
  fileInput.value = "";
  pendingImport = undefined;
  applyImport.disabled = true;
  setStatus(saved ? "已恢复初始展签。" : "本次页面已恢复。浏览器存储不可用，刷新后仍可能显示之前的导入。", !saved);
});
document.querySelector(".participation").addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !dataReady) return;
  event.preventDefault();
  goToEra(link.hash.slice(1));
});

async function loadRecords() {
  let loadError;
  try {
    const batches = await Promise.all(modules.map(async (module) => {
      const response = await fetch("data/" + module.id.toLowerCase() + ".json");
      if (!response.ok) throw new Error("无法载入 " + module.name + "的数据。");
      const batch = validateRecords(await response.json());
      if (batch.some((record) => record.moduleId !== module.id)) throw new Error(module.name + "的 moduleId 与文件不符。");
      return batch;
    }));
    initialData = validateRecords(batches.flat());
  } catch (error) {
    loadError = error;
  }

  let startData = initialData;
  const saved = readLocal(dataKey);
  if (saved) {
    try {
      startData = validateRecords(JSON.parse(saved));
      usingImportedData = true;
    } catch {
      storeLocal(dataKey, null);
    }
  }
  fileInput.disabled = false;
  resetData.disabled = !usingImportedData || !initialData.length;
  if (startData.length) {
    dataReady = true;
    setRecords(startData);
    const anchor = modules.find((module) => location.hash === "#" + module.id);
    if (anchor) document.getElementById(anchor.id)?.scrollIntoView({ behavior: "instant" });
  } else {
    content.setAttribute("aria-busy", "false");
    resultCount.textContent = "未能载入默认展签。";
    const empty = element("div", "empty-state");
    empty.append(element("p", "", "请用本地 HTTP 服务器打开本页，或通过页首按钮导入 JSON。"));
    content.replaceChildren(empty);
    console.error(loadError);
  }
}

loadRecords();
