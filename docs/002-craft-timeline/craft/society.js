"use strict";

const filters = document.getElementById("society-filters");
const fields = {
  region: filters.elements.region,
  trail: filters.elements.trail,
  q: filters.elements.query,
};
const legacySkillNames = new Map([
  ["tools", "材料与工具"],
  ["food", "取食与农业"],
  ["housing", "建造与水利"],
  ["trade", "交换、计量与物流"],
  ["writing", "纺织、印刷与记录"],
  ["industry", "机械、制造与质检"],
  ["energy", "供能、服务与维修"],
]);
const viewControls = document.getElementById("view-controls");
const count = document.getElementById("case-count");
const empty = document.getElementById("no-cases");
const exitTrail = document.getElementById("exit-trail");
const trails = document.getElementById("trails");
const trailNames = new Map([...trails.querySelectorAll(".trail")].map(section => [
  section.id.slice("trail-".length),
  section.querySelector("h3").textContent,
]));
const matrix = document.getElementById("era-trail-matrix");
const matrixGuide = document.getElementById("trail-matrix-guide");
const matrixScroll = matrix.querySelector(".trail-matrix-scroll");
const matrixHint = matrix.querySelector(".trail-matrix-scroll-hint");
const mobileMenu = document.getElementById("mobile-era-menu");
const mobileNav = mobileMenu.querySelector("nav");
const mobileCurrent = document.getElementById("mobile-era-current");
const eras = [...document.querySelectorAll(".arc-era")].map(section => ({
  section,
  link: document.querySelector(`.era-nav a[href="#${section.id}"]`),
  title: section.querySelector("h2").textContent,
  period: section.querySelector(".era-time").textContent,
  previous: section.querySelector('[data-step="prev"]'),
  next: section.querySelector('[data-step="next"]'),
  cases: [...section.querySelectorAll(".arc-case")].map(node => ({
    node,
    title: node.querySelector("h3").textContent,
    regions: words(node.dataset.region),
    skills: words(node.dataset.skills),
    trails: words(node.dataset.trails),
    searchText: normalize(node.textContent).replace(/\s+/g, ""),
  })),
}));
let currentEra;
let frame;
let noticeTimer;
let legacySkill = "";

function words(value) {
  return value.trim().split(/\s+/).filter(Boolean);
}

function normalize(value) {
  return value.normalize("NFKC").toLowerCase();
}

function makeJump(id, label, className) {
  const link = document.createElement("a");
  link.href = `#${id}`;
  link.textContent = label;
  if (className) link.className = className;
  return link;
}

function matrixLink(trail, target, label, accessibleLabel, className) {
  const link = document.createElement("a");
  link.href = `?trail=${encodeURIComponent(trail)}#${target.id}`;
  link.dataset.trail = trail;
  link.textContent = label;
  link.setAttribute("aria-label", accessibleLabel);
  link.className = className;
  return link;
}

function matrixHeading(row, text, scope) {
  const cell = document.createElement("th");
  cell.scope = scope;
  cell.textContent = text;
  row.append(cell);
  return cell;
}

function renderTrailMatrix() {
  const table = document.createElement("table");
  table.setAttribute("aria-labelledby", "trail-matrix-title");
  table.setAttribute("aria-describedby", "trail-matrix-guide");
  const headings = table.createTHead().insertRow();
  matrixHeading(headings, "技艺主线", "col");
  for (const era of eras) {
    const heading = matrixHeading(headings, era.title, "col");
    const period = document.createElement("span");
    period.textContent = era.period;
    heading.append(period);
  }

  const body = table.createTBody();
  for (const [trail, name] of trailNames) {
    const grouped = eras.map(({cases}) => cases.filter(entry => entry.trails.includes(trail)));
    const first = grouped.find(entries => entries.length)?.[0];
    const row = body.insertRow();
    const heading = matrixHeading(row, name, "row");
    if (first) heading.replaceChildren(matrixLink(trail, first.node, name, `${name}，聚焦阅读`, "matrix-trail-name"));

    for (const [index, entries] of grouped.entries()) {
      const cell = row.insertCell();
      const [firstInEra] = entries;
      if (firstInEra) {
        const label = `${name}，${eras[index].title}，${entries.length} 个节点，从「${firstInEra.title}」开始`;
        cell.append(matrixLink(trail, firstInEra.node, entries.length, label, "matrix-dot"));
      } else {
        const zero = document.createElement("span");
        zero.className = "matrix-dot";
        zero.textContent = "0";
        cell.append(zero);
      }
    }
  }
  matrixScroll.append(table);
  matrixGuide.hidden = false;
  matrixScroll.hidden = false;
}

function updateMatrixHint() {
  matrixHint.hidden = matrixScroll.scrollWidth <= matrixScroll.clientWidth;
}

function updateCurrentEra() {
  frame = undefined;
  const guideLine = Math.min(120, innerHeight / 4);
  const active = eras.find(({section}) => {
    if (section.hidden) return false;
    const bounds = section.getBoundingClientRect();
    return bounds.top <= guideLine && bounds.bottom > guideLine;
  });
  if (active === currentEra) return;
  currentEra?.link.removeAttribute("aria-current");
  currentEra?.mobileLink.removeAttribute("aria-current");
  active?.link.setAttribute("aria-current", "location");
  active?.mobileLink.setAttribute("aria-current", "location");
  mobileCurrent.textContent = active?.title || "";
  currentEra = active;
}

function scheduleEraUpdate() {
  frame ??= requestAnimationFrame(updateCurrentEra);
}

function updateStep(link, era, label, suffix = "") {
  link.hidden = !era;
  if (!era) return;
  link.href = `#${era.section.id}`;
  link.textContent = `${label} · ${era.title}${suffix}`;
}

function renderTrailSteps(entries, name) {
  document.querySelectorAll(".trail-stepper").forEach(stepper => stepper.remove());
  if (!name) return;
  for (const [index, entry] of entries.entries()) {
    const previous = entries[index - 1];
    const next = entries[index + 1];
    const stepper = document.createElement("nav");
    stepper.className = "trail-stepper";
    stepper.setAttribute("aria-label", `${name}串读导航`);
    const position = document.createElement("span");
    position.className = "trail-position";
    position.textContent = `${name} ${index + 1}/${entries.length}`;
    if (previous) {
      stepper.append(makeJump(previous.node.id, `← ${previous.title}`, "trail-previous"));
    }
    stepper.append(position);
    if (next) {
      stepper.append(makeJump(next.node.id, `${next.title} →`, "trail-next"));
    }
    entry.node.querySelector("article").append(stepper);
  }
}

function updateTimeline(notice = "") {
  const region = fields.region.value;
  const trail = fields.trail.value;
  const terms = words(normalize(fields.q.value));
  const visibleCases = [];

  for (const era of eras) {
    let visibleCount = 0;
    for (const entry of era.cases) {
      const matches = (!region || entry.regions.includes(region)) &&
        (!legacySkill || entry.skills.includes(legacySkill)) &&
        (!trail || entry.trails.includes(trail)) &&
        terms.every(term => entry.searchText.includes(term));
      entry.node.hidden = !matches;
      if (matches) {
        visibleCases.push(entry);
        visibleCount++;
      }
    }
    era.section.hidden = visibleCount === 0;
    era.link.hidden = era.section.hidden;
    if (era.mobileLink) era.mobileLink.hidden = era.section.hidden;
  }

  const visibleEras = eras.filter(({section}) => !section.hidden);
  for (const [index, era] of visibleEras.entries()) {
    updateStep(era.previous, visibleEras[index - 1], "← 上一阶段");
    updateStep(era.next, visibleEras[index + 1], "下一阶段", " →");
  }
  const trailName = trailNames.get(trail);
  renderTrailSteps(visibleCases, trailName);
  exitTrail.hidden = !trailName;
  empty.hidden = visibleCases.length > 0;
  const trailStatus = trailName ? `正在串读「${trailName}」。` : "";
  const legacyStatus = legacySkill ? `旧链接带有「${legacySkillNames.get(legacySkill)}」筛选。` : "";
  const summary = `${trailStatus}${legacyStatus}显示 ${visibleEras.length} 个阶段，${visibleCases.length} 个史料节点。`;
  clearTimeout(noticeTimer);
  count.textContent = summary + notice;
  if (notice) {
    noticeTimer = setTimeout(() => { count.textContent = summary; }, 6000);
  }
  scheduleEraUpdate();
  return visibleCases;
}

function hiddenInTimeline(target) {
  return target?.closest(".arc-case[hidden], .arc-era[hidden]");
}

function syncViewUrl(targetId, push = false) {
  const url = new URL(location.href);
  for (const [name, field] of Object.entries(fields)) {
    const value = field.value.trim();
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  if (legacySkill) url.searchParams.set("skill", legacySkill);
  else url.searchParams.delete("skill");
  if (targetId) {
    url.hash = targetId;
  } else if (hiddenInTimeline(document.getElementById(url.hash.slice(1)))) {
    url.hash = "";
  }
  if (url.href === location.href) return;
  if (push) history.pushState(history.state, "", url);
  else history.replaceState(history.state, "", url);
}

function moveToTarget(target, smooth = false) {
  if (trails.contains(target)) trails.open = true;
  mobileMenu.open = false;
  const focusTarget = target === trails ? trails.querySelector("summary") : target;
  if (focusTarget.tabIndex < 0 && !focusTarget.hasAttribute("tabindex")) {
    focusTarget.tabIndex = -1;
  }
  focusTarget.focus({preventScroll: true});
  const animate = smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({behavior: animate ? "smooth" : "auto"});
  scheduleEraUpdate();
}

function clearFilters() {
  for (const field of Object.values(fields)) field.value = "";
  legacySkill = "";
}

function focusTrail(trail, target, push = false) {
  legacySkill = "";
  fields.trail.value = trail;
  const [firstCase] = updateTimeline();
  const destination = target || firstCase?.node || viewControls;
  syncViewUrl(destination.id, push);
  moveToTarget(destination, true);
}

function applyFilters() {
  updateTimeline();
  syncViewUrl();
}

function restoreFromUrl() {
  const params = new URLSearchParams(location.search);
  const skill = params.get("skill");
  legacySkill = legacySkillNames.has(skill) ? skill : "";
  for (const [name, field] of Object.entries(fields)) {
    field.value = params.get(name) || "";
    if (field instanceof HTMLSelectElement && field.selectedIndex < 0) field.value = "";
  }
  updateTimeline();
  const target = document.getElementById(location.hash.slice(1));
  if (target) moveToTarget(hiddenInTimeline(target) ? viewControls : target);
}

for (const [id, name] of trailNames) {
  fields.trail.add(new Option(name, id));
}
renderTrailMatrix();
new ResizeObserver(updateMatrixHint).observe(matrixScroll);
matrix.addEventListener("click", event => {
  if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.target.closest("a[data-trail]");
  if (!link) return;
  event.preventDefault();
  clearFilters();
  focusTrail(link.dataset.trail, document.getElementById(link.hash.slice(1)), true);
});
for (const era of eras) {
  era.mobileLink = makeJump(era.section.id, era.title);
  mobileNav.append(era.mobileLink);
}
mobileNav.append(makeJump(trails.id, "按技艺串读"));
mobileMenu.hidden = false;
mobileMenu.addEventListener("keydown", event => {
  if (event.key !== "Escape" || !mobileMenu.open) return;
  mobileMenu.open = false;
  mobileMenu.querySelector("summary").focus();
});

for (const button of trails.querySelectorAll(".trail-focus-btn")) {
  button.hidden = false;
  button.setAttribute("aria-label", `聚焦阅读·${trailNames.get(button.dataset.trail)}`);
  button.addEventListener("click", () => {
    clearFilters();
    focusTrail(button.dataset.trail, undefined, true);
  });
}

filters.hidden = false;
filters.addEventListener("input", event => {
  if (event.target === fields.trail) legacySkill = "";
  applyFilters();
});
filters.addEventListener("submit", event => event.preventDefault());
filters.addEventListener("reset", event => {
  event.preventDefault();
  clearFilters();
  applyFilters();
});
exitTrail.addEventListener("click", () => {
  filters.reset();
  fields.trail.focus({preventScroll: true});
});
document.addEventListener("click", event => {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  const link = event.target.closest('a[href^="#"]');
  const target = link && document.getElementById(link.hash.slice(1));
  if (!target) return;
  event.preventDefault();
  if (link.hash !== location.hash) history.pushState(history.state, "", link.hash);
  if (hiddenInTimeline(target)) {
    clearFilters();
    updateTimeline("已恢复全部节点，以显示目标史料。");
    syncViewUrl();
  }
  moveToTarget(target, true);
});
addEventListener("scroll", scheduleEraUpdate, {passive: true});
addEventListener("resize", scheduleEraUpdate);
addEventListener("popstate", restoreFromUrl);
addEventListener("pageshow", restoreFromUrl);
