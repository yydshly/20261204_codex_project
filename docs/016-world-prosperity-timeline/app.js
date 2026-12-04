const { eras, themes, presets, entries } = historyAtlas;
const casesById = new Map(entries.map(entry => [entry.id, entry]));
const chronology = document.querySelector("#chronicle");
const eraPicker = document.querySelector("#era-picker");
const scopePicker = document.querySelector("#huaxia");
const search = document.querySelector("#search");
const region = document.querySelector("#region");
const theme = document.querySelector("#theme");
const resultCount = document.querySelector("#result-count");
const presetList = document.querySelector("#presets");
const compareA = document.querySelector("#compare-a");
const compareB = document.querySelector("#compare-b");
const comparison = document.querySelector("#comparison");
let activeEra = "";
const scopeStorageKey = "world-prosperity-timeline-scope";
let activeScope = readTimelineScope();
const relatedArmies = {
  "spring-autumn-warring": ["wei", "对照战国魏武卒的选练"],
  "qin-empire": ["qin", "秦军为何能连续灭六国"],
  han: ["han-cavalry", "霍去病的骑兵强在哪"],
  "eastern-han": ["ban-chao", "班超如何组织西域联军"],
  sui: ["sui-chen", "隋军如何调度水陆各路"],
  tang: ["tang-lijing", "李靖所部为什么能出塞"],
  song: ["yue", "岳家军如何收复襄阳六郡"],
  yuan: ["yuan-navy", "元军怎样在江河上作战"],
  ming: ["early-ming", "明初北伐军为何能攻入大都"],
  "late-ming": ["qi", "戚家军如何把地方资源变成战力"],
  "self-strengthening": ["beiyang", "北洋海军做到了什么"],
  "china-1949-1978": ["cpv", "对照抗美援朝的动员与保障"],
  qing: ["zuo-west", "晚清西征军怎样补给"]
};

const supportingFields = [
  ["economy", "经济为什么能发展"],
  ["governance", "治理与公共成效"],
  ["limit", "代价与约束"]
];
const growthSteps = ["原来具备什么", "关键变化是什么", "为什么能延续"];
const militaryFields = [
  ["organization", "兵从哪来，如何组织"],
  ["supply", "军费与补给怎么维持"],
  ["advantage", "优势在哪些战场发挥"],
  ["boundary", "什么条件下会失效"]
];

const entity = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
function html(value) {
  return String(value).replace(/[&<>"']/g, character => entity[character]);
}

function options(items) {
  return items.map(([value, label]) => `<option value="${html(value)}">${html(label)}</option>`).join("");
}

function caseSources(entry) {
  const links = caseSourceEntries("world", entry);
  return links.filter(([, url], index) => links.findIndex(([, otherUrl]) => url === otherUrl) === index);
}

function sourceLinks(entry) {
  return `<ul class="source-links">${caseSources(entry).map(([title, url]) =>
    `<li><a href="${html(url)}" target="_blank" rel="noopener noreferrer">${html(title)}</a></li>`
  ).join("")}</ul>`;
}

function causeChain(entry) {
  const { growth } = caseAnalysis[entry.id];
  return `<ol class="cause-chain" aria-label="兴盛的三个环节">${growth.map((explanation, index) =>
    `<li><span class="step-label">${growthSteps[index]}</span><h4>${html(entry.chain[index])}</h4><p>${html(explanation)}</p></li>`
  ).join("")}</ol>`;
}

function militaryAnalysis(entry) {
  const { war } = caseAnalysis[entry.id];
  if (!war && !entry.military) return "";

  const dimensions = war ? `<dl class="military-grid">${militaryFields.map(([key, label]) =>
    `<div><dt>${label}</dt><dd>${html(war[key])}</dd></div>`
  ).join("")}</dl>` : "";
  return `<section class="military-analysis">
    <h4>${entry.themes.includes("military") ? "军队强在哪、为什么" : "军制与安全安排"}</h4>
    <p>${html(entry.military)}</p>
    ${dimensions}
  </section>`;
}

function caseCard(entry) {
  const overview = caseOverviewData.world[entry.id];
  const [, example, takeaway] = caseClassroom.world[entry.id];
  const related = casesById.get(entry.related);
  const relatedArmy = relatedArmies[entry.id];
  const tags = entry.themes.map(key => `<span class="tag tag-${key}">${html(themes[key])}</span>`).join("");
  const analysis = supportingFields.filter(([key]) => entry[key]).map(([key, label]) =>
    `<div class="mechanism mechanism-${key}"><h4>${html(label)}</h4><p>${html(entry[key])}</p></div>`
  ).join("");

  return `<details class="case" id="case-${entry.id}" data-narration-case="${entry.id}">
    <summary>
      <span class="case-date">${html(entry.period)}</span>
      <span class="case-overview">
        <span class="case-area">${html(overview.place)}</span>
        <strong class="case-name">${html(entry.name)}</strong>
        <span class="case-lead">${html(overview.result)}</span>
        <span class="tags">${tags}</span>
      </span>
      <span class="case-toggle" aria-hidden="true"></span>
    </summary>
    <div class="case-detail">
      <section class="case-orientation" data-narration-step="0">
        <header>
          <h3>先看总览</h3>
          <button class="button button-outline case-narration-trigger" type="button" data-narrate aria-label="听${html(entry.name)}讲解">听讲解</button>
        </header>
        <dl class="case-orientation-facts">
          <div><dt>什么时候</dt><dd>${html(entry.period)}</dd></div>
          <div><dt>是谁／是什么</dt><dd>${html(overview.subject)}</dd></div>
          <div><dt>在哪儿</dt><dd>${html(overview.place)}</dd></div>
          <div><dt>做了什么</dt><dd>${html(overview.result)}</dd></div>
        </dl>
      </section>
      <section class="case-example" data-narration-step="1">
        <h3>用一个例子看原因</h3>
        <p>${html(example)}</p>
      </section>
      <section class="case-growth">
        <h3>为什么兴盛</h3>
        ${causeChain(entry)}
      </section>
      ${militaryAnalysis(entry)}
      <div class="mechanisms">${analysis}</div>
      <p class="case-takeaway" data-narration-step="2"><strong>一句话记住</strong> ${html(takeaway)}</p>
      <div data-case-evidence></div>
      <div class="case-references">
        <div><h4>资料出处</h4>${sourceLinks(entry)}</div>
        <div class="related">
          <a href="#case-${entry.id}">本案例链接</a>
          ${entry.id === "song" ? `<a href="#films">看宋朝影像导读</a>` : ""}
          ${relatedArmy ? `<a href="chinese-armies.html#army-${html(relatedArmy[0])}">${html(relatedArmy[1])}</a>` : ""}
          <button class="button button-outline" type="button" data-compare="${entry.id}">与${html(related.name)}对读</button>
        </div>
      </div>
    </div>
  </details>`;
}

function matches(entry, words) {
  if (activeScope === "huaxia" && !huaxiaCases.has(entry.id)) return false;
  if (activeEra && activeEra !== entry.era) return false;
  if (region.value && region.value !== entry.region) return false;
  if (theme.value && !entry.themes.includes(theme.value)) return false;

  const { growth, war } = caseAnalysis[entry.id];
  const { subject, place, result } = caseOverviewData.world[entry.id];
  const [, example, takeaway] = caseClassroom.world[entry.id];
  const searchable = [
    entry.name, entry.area, entry.region, entry.period, entry.lead, subject, place, result, ...entry.chain,
    ...growth, ...militaryFields.map(([key]) => war?.[key] ?? ""),
    example, takeaway, entry.why, entry.military ?? "", ...entry.themes.map(key => themes[key]),
    ...supportingFields.map(([key]) => entry[key] || "")
  ].join(" ").toLocaleLowerCase("zh-CN");

  return words.every(word => searchable.includes(word));
}

function renderTimeline() {
  const opened = new Set(Array.from(chronology.querySelectorAll(".case[open]"), detail => detail.id));
  const words = search.value.toLocaleLowerCase("zh-CN").trim().split(/\s+/).filter(Boolean);
  const visible = entries.filter(entry => matches(entry, words));

  eraPicker.querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.era === activeEra));
  });
  scopePicker.querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(button.dataset.timelineScope === activeScope));
  });

  const count = activeScope === "huaxia" ? huaxiaCases.size : entries.length;
  resultCount.textContent = `显示 ${visible.length} / ${count} 个案例`;
  chronology.innerHTML = eras.map(era => {
    const group = visible.filter(entry => entry.era === era.id);
    if (!group.length) return "";
    return `<section class="chapter" id="era-${era.id}" aria-labelledby="title-${era.id}">
      <header class="chapter-heading">
        <span class="chapter-period">${html(activeScope === "huaxia" ? era.huaxiaRange : era.range)}</span>
        <h3 id="title-${era.id}">${html(activeScope === "huaxia" ? era.huaxiaTitle : era.title)}</h3>
        <p>${html(activeScope === "huaxia" ? era.huaxiaIntro : era.intro)}</p>
      </header>
      <div class="chapter-cases">${group.map(caseCard).join("")}</div>
    </section>`;
  }).join("");

  if (!visible.length) {
    chronology.innerHTML = '<div class="empty"><p>没有找到符合条件的案例。</p><button class="button button-outline" type="button" data-reset>清除筛选</button></div>';
  }

  for (const host of chronology.querySelectorAll("[data-case-evidence]")) {
    const card = host.closest("[data-narration-case]");
    host.append(caseEvidencePanel("world", casesById.get(card.dataset.narrationCase), true));
  }
  for (const id of opened) {
    const detail = document.getElementById(id);
    if (detail) detail.open = true;
  }
  document.dispatchEvent(new Event("timelinecaseschange"));
}

function readTimelineScope() {
  if (window.location.hash === "#huaxia") return "huaxia";
  if (window.location.hash === "#timeline") return "world";
  try {
    return sessionStorage.getItem(scopeStorageKey) === "huaxia" ? "huaxia" : "world";
  } catch {
    return "world";
  }
}

function resetFilters(selectedTheme = "", selectedScope = activeScope) {
  const scopeChanged = activeScope !== selectedScope;
  activeEra = "";
  activeScope = selectedScope;
  try {
    sessionStorage.setItem(scopeStorageKey, activeScope);
  } catch {
    // The route in the address bar still works when local storage is restricted.
  }
  search.value = "";
  region.value = "";
  theme.value = selectedTheme;
  if (scopeChanged) renderEraPicker();
  renderTimeline();
}

function renderComparison() {
  const first = casesById.get(compareA.value);
  const second = casesById.get(compareB.value);
  const preset = presets.find(({ ids }) => ids.includes(first.id) && ids.includes(second.id));

  presetList.querySelectorAll("button").forEach(button => {
    button.setAttribute("aria-pressed", String(presets[Number(button.dataset.preset)] === preset));
  });

  if (first === second) {
    comparison.innerHTML = '<p class="compare-insight">请选一个不同的案例来对读。</p>';
    return;
  }

  const columns = [first, second].map(entry => `<div class="compare-case-header">
    <span>${html(entry.period)} · ${html(caseOverviewData.world[entry.id].place)}</span>
    <h3><a href="#case-${entry.id}">${html(entry.name)}</a></h3>
  </div>`).join("");
  const firstAnalysis = caseAnalysis[first.id];
  const secondAnalysis = caseAnalysis[second.id];
  const militaryRows = firstAnalysis.war || secondAnalysis.war
    ? militaryFields.map(([key, label]) => [label, firstAnalysis.war?.[key], secondAnalysis.war?.[key]])
    : [];
  const comparisonFields = [
    ["是谁／是什么", caseOverviewData.world[first.id].subject, caseOverviewData.world[second.id].subject],
    ["做成了什么", caseOverviewData.world[first.id].result, caseOverviewData.world[second.id].result],
    ["具体例子", caseClassroom.world[first.id][1], caseClassroom.world[second.id][1]],
    ["一句话总结", caseClassroom.world[first.id][2], caseClassroom.world[second.id][2]],
    ...growthSteps.map((label, index) => [label, firstAnalysis.growth[index], secondAnalysis.growth[index]]),
    ["军事能力概览", first.military, second.military],
    ...militaryRows,
    ...supportingFields.map(([key, label]) => [label, first[key], second[key]])
  ];
  const rows = comparisonFields.filter(([, left, right]) => left || right).map(([label, left, right]) =>
    `<div class="compare-row"><h4>${html(label)}</h4><div>
      <p>${html(left || "本案例缺少这一维度的对读材料。")}</p>
      <p>${html(right || "本案例缺少这一维度的对读材料。")}</p>
    </div></div>`
  ).join("");

  comparison.innerHTML = `<div class="compare-display">
    <div class="compare-headers">${columns}</div>
    ${rows}
  </div>${preset ? `<aside class="compare-insight"><h3>${html(preset.title)}</h3><p>${html(preset.insight)}</p></aside>` : ""}`;
}

function pickPair(first, second) {
  compareA.value = first;
  compareB.value = second;
  renderComparison();
}

function followTimelineLink() {
  const hash = window.location.hash;
  if (hash === "#huaxia") {
    resetFilters("", "huaxia");
    scopePicker.scrollIntoView({ block: "start" });
    return;
  }
  if (hash === "#timeline") {
    if (activeScope !== "world") resetFilters("", "world");
    return;
  }
  if (hash === "#military-cases") {
    resetFilters("military");
    document.querySelector("#military-cases").scrollIntoView({ block: "start" });
    return;
  }
  const era = eras.find(item => hash === `#era-${item.id}`);
  if (era) {
    const targetId = `era-${era.id}`;
    if (!document.getElementById(targetId)) resetFilters("", "world");
    document.getElementById(targetId).scrollIntoView({ block: "start" });
    return;
  }
  if (!hash.startsWith("#case-")) return;
  const id = hash.slice(6);
  if (!casesById.has(id)) return;

  let entry = document.getElementById(`case-${id}`);
  if (!entry) {
    resetFilters("", "world");
    entry = document.getElementById(`case-${id}`);
  }
  entry.open = true;
  entry.scrollIntoView({ block: "start" });
}

function renderEraPicker() {
  const huaxia = activeScope === "huaxia";
  const available = huaxia ? eras.filter(era => era.huaxiaTitle) : eras;
  eraPicker.innerHTML = `<button type="button" class="era-all" data-era=""><span>所有时期</span></button>` +
    available.map(era => `<button type="button" data-era="${era.id}"><span>${html(huaxia ? era.huaxiaRange : era.range)}</span><strong>${html(huaxia ? era.huaxiaTitle : era.title)}</strong></button>`).join("");
}

document.querySelector("#total-cases").textContent = `${eras.length} 个时期 · ${entries.length} 个案例`;
renderEraPicker();
region.insertAdjacentHTML("beforeend", options([...new Set(entries.map(entry => entry.region))].map(name => [name, name])));
theme.insertAdjacentHTML("beforeend", options(Object.entries(themes)));

scopePicker.addEventListener("click", event => {
  const button = event.target.closest("[data-timeline-scope]");
  if (!button) return;
  const mode = button.dataset.timelineScope;
  const hash = mode === "huaxia" ? "#huaxia" : "#timeline";
  try {
    window.history.replaceState(null, "", hash);
  } catch {
    window.location.hash = hash;
  }
  resetFilters("", mode);
});

eraPicker.addEventListener("click", event => {
  const button = event.target.closest("[data-era]");
  if (!button) return;
  activeEra = button.dataset.era;
  renderTimeline();
});

document.querySelector("#filters").addEventListener("submit", event => event.preventDefault());
document.querySelector("#filters").addEventListener("reset", event => {
  event.preventDefault();
  resetFilters();
});
search.addEventListener("input", renderTimeline);
region.addEventListener("change", renderTimeline);
theme.addEventListener("change", renderTimeline);

chronology.addEventListener("click", event => {
  const pairButton = event.target.closest("[data-compare]");
  if (pairButton) {
    const entry = casesById.get(pairButton.dataset.compare);
    pickPair(entry.id, entry.related);
    window.location.hash = "compare";
    document.querySelector("#compare").scrollIntoView({ block: "start" });
    compareA.focus({ preventScroll: true });
  }
  if (event.target.closest("[data-reset]")) {
    resetFilters();
    search.focus();
  }
});

presetList.innerHTML = presets.map((preset, index) =>
  `<button type="button" data-preset="${index}"><strong>${html(preset.title)}</strong><span>${html(preset.note)}</span></button>`
).join("");
presetList.addEventListener("click", event => {
  const button = event.target.closest("[data-preset]");
  if (button) pickPair(...presets[Number(button.dataset.preset)].ids);
});

const comparisonOptions = options(entries.map(entry => [entry.id, entry.name]));
compareA.innerHTML = comparisonOptions;
compareB.innerHTML = comparisonOptions;
compareA.addEventListener("change", renderComparison);
compareB.addEventListener("change", renderComparison);

document.querySelector("#source-count").textContent = `${entries.reduce((total, entry) => total + caseSources(entry).length, 0)} 项`;
document.querySelector("#source-groups").innerHTML = entries.map(entry =>
  `<div><h3><a href="#case-${entry.id}">${html(entry.name)}</a></h3>${sourceLinks(entry)}</div>`
).join("");

window.addEventListener("hashchange", followTimelineLink);
document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#case-'], a[href^='#era-'], a[href='#military-cases'], a[href='#huaxia'], a[href='#timeline']");
  if (link && link.hash === window.location.hash) followTimelineLink();
});
window.addEventListener("keydown", event => {
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
  if (event.target.closest?.("input, select, textarea, [contenteditable]")) return;
  event.preventDefault();
  search.focus();
});

renderTimeline();
pickPair(...presets[0].ids);
followTimelineLink();
