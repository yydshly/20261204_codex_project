"use strict";

window.setupPerspectives = ({ eras, collections, evidenceParts = [], encode, sourceLink, visit }) => {
  const coverage = document.getElementById("perspective-coverage");
  if (!coverage) return null;

  const angles = ["生活", "人文", "社会", "技艺", "影响"];
  const eraById = new Map(eras.map((era) => [era.id, era]));
  const cases = collections.flatMap((part) => part.cases).filter((item) => eraById.has(item.era));
  const caseById = new Map(cases.map((item) => [item.id, item]));
  const casesByEra = new Map(eras.map((era) => [era.id, []]));
  cases.forEach((item) => casesByEra.get(item.era).push(item));

  const notesByCase = new Map(cases.map((item) => [item.id, new Map()]));
  const noteById = new Map();
  for (const note of evidenceParts.flatMap((part) => part.notes)) {
    const item = caseById.get(note.caseId);
    if (!item?.gaps.some(({ text }) => text === note.gap)) continue;
    notesByCase.get(note.caseId).set(note.gap, note);
    noteById.set(note.id, note);
  }
  const forGap = (item, gap) => notesByCase.get(item.id).get(gap.text);
  const routeCase = (id) => caseById.get(noteById.get(id)?.caseId || id);

  const eraFilter = coverage.querySelector("#perspective-era-filter");
  const angleFilter = coverage.querySelector("#perspective-angle-filter");
  const progressFilter = coverage.querySelector("#perspective-progress-filter");
  const results = coverage.querySelector("#perspective-coverage-list");
  const status = coverage.querySelector("#perspective-coverage-status");
  const panelHref = (id) => "#perspective/" + id;
  const panelId = (id) => "timeline-" + id;

  function references(keys) {
    return '<details class="perspective-references"><summary>查阅依据</summary><ul>' +
      keys.map(sourceLink).join("") + "</ul></details>";
  }

  function renderEvidence(note) {
    return '<details class="gap-evidence" id="' + encode(note.id) + '">' +
      '<summary><span class="gap-evidence-badge">已有补证</span> ' + encode(note.title) + '</summary>' +
      '<div class="gap-evidence-body"><p class="gap-evidence-date">' + encode(note.date) + '</p>' +
      note.findings.map((finding) => '<section><h5>' + encode(finding.heading) + '</h5><p>' +
        encode(finding.text) + '</p>' + references(finding.sources) + '</section>'
      ).join("") +
      '<section class="gap-evidence-remaining"><h5>还缺哪些证据</h5><p>' + encode(note.remaining) + '</p></section>' +
      '<a class="perspective-permalink" href="' + panelHref(note.id) + '">定位这条补证</a></div></details>';
  }

  function gapList(item, gaps, includeEvidence = false) {
    return '<ul class="perspective-gap-list">' + gaps.map((gap) => {
      const note = forGap(item, gap);
      const details = !note ? "" : includeEvidence ? renderEvidence(note) :
        '<a class="gap-evidence-link" href="' + panelHref(note.id) + '">已有补证 · ' + encode(note.title) + "</a>";
      return "<li><span>" + encode(gap.angle) + "</span> " + encode(gap.text) + details + "</li>";
    }).join("") + "</ul>";
  }

  function renderCase(item) {
    const panel = panelId(item.id);
    return '<details class="perspective-panel" id="' + panel + '">' +
      '<summary><span class="perspective-panel-kind">多视角与影响</span><span class="perspective-panel-title">' +
      encode(item.title) + '</span><span class="perspective-panel-date">' + encode(item.date) + "</span></summary>" +
      '<div class="perspective-body"><p class="perspective-intro">' + encode(item.summary) + "</p>" +
      '<section class="perspective-voices"><h4>不同身份怎样经历</h4><div class="perspective-voice-grid">' +
      item.voices.map((voice) => '<article class="perspective-voice"><p class="perspective-angle">' + encode(voice.angle) +
        "</p><h5>" + encode(voice.role) + "</h5><p>" + encode(voice.text) + "</p>" + references(voice.sources) + "</article>"
      ).join("") + "</div></section>" +
      '<section class="perspective-effects"><h4>接下来发生了什么</h4><ol>' +
      item.effects.map((effect) => '<li><p class="perspective-effect-date">' + encode(effect.date) +
        '</p><div><h5>' + encode(effect.title) + "</h5><p>" + encode(effect.text) + "</p>" +
        references(effect.sources) + "</div></li>"
      ).join("") + "</ol></section>" +
      '<section class="perspective-boundary"><h4>史料能回答到哪里</h4><p>' + encode(item.boundary) + "</p></section>" +
      '<section class="perspective-case-gaps"><h4>待补问题与已有补证</h4>' + gapList(item, item.gaps, true) +
      '</section><a class="perspective-permalink" href="' + panelHref(item.id) + '">定位本案例</a></div></details>';
  }

  function renderCoverage() {
    const progress = progressFilter?.value || "";
    const matching = eras
      .filter((era) => !eraFilter.value || era.id === eraFilter.value)
      .flatMap((era) => casesByEra.get(era.id).map((item) => ({
        era,
        item,
        gaps: item.gaps.filter((gap) => {
          if (angleFilter.value && gap.angle !== angleFilter.value) return false;
          if (!progress) return true;
          return Boolean(forGap(item, gap)) === (progress === "evidence");
        })
      })))
      .filter((entry) => entry.gaps.length);
    const gapCount = matching.reduce((total, { gaps }) => total + gaps.length, 0);
    const evidenceCount = matching.reduce((total, { item, gaps }) =>
      total + gaps.filter((gap) => forGap(item, gap)).length, 0);
    status.textContent = "显示 " + gapCount + " 条线索，" + evidenceCount + " 条已有补证，涉及 " +
      new Set(matching.map(({ era }) => era.id)).size + " 个时期";
    results.innerHTML = matching.length ? matching.map(({ era, item, gaps }) =>
      '<article class="perspective-gap-card"><p>' + encode(era.title) + '</p><h4><a href="' + panelHref(item.id) + '">' +
      encode(item.title) + "</a></h4>" + gapList(item, gaps) + "</article>"
    ).join("") : '<p class="empty">当前筛选下没有登记的线索。各时期仍有其他研究空白。</p>';
  }

  const covered = [...casesByEra].filter(([, entries]) => entries.length).length;
  coverage.querySelector("#perspective-coverage-intro").textContent = "现有 " + cases.length + " 个案例，覆盖 " + covered +
    " 个时期。已有补证会列出查到的材料和仍待核对的问题。";
  eraFilter.insertAdjacentHTML("beforeend", eras.filter((era) => casesByEra.get(era.id).length).map((era) =>
    '<option value="' + encode(era.id) + '">' + encode(era.title) + "</option>"
  ).join(""));
  angleFilter.insertAdjacentHTML("beforeend", angles.map((angle) =>
    '<option value="' + encode(angle) + '">' + encode(angle) + "</option>"
  ).join(""));
  eraFilter.addEventListener("change", renderCoverage);
  angleFilter.addEventListener("change", renderCoverage);
  progressFilter?.addEventListener("change", renderCoverage);
  renderCoverage();
  coverage.hidden = !cases.length;

  return {
    timelineForEra(eraId) {
      return casesByEra.get(eraId).map(renderCase).join("");
    },
    hasRoute(id) {
      return Boolean(routeCase(id));
    },
    eraForRoute(id) {
      return routeCase(id).era;
    },
    open(id) {
      const item = routeCase(id);
      const panel = document.getElementById(panelId(item.id));
      panel.open = true;
      const target = noteById.has(id) ? document.getElementById(id) : panel;
      target.open = true;
      visit(target, target.querySelector("summary"));
    },
    openCoverage() {
      coverage.open = true;
      visit(coverage, coverage.querySelector("summary"));
    }
  };
};
