"use strict";

window.setupEnvironment = ({ eras, collections, encode, sourceLink, visit }) => {
  const index = document.getElementById("environment-index");
  if (!index) return null;

  const topics = ["气候与生态", "洪水与水利", "旱灾与饥荒", "地震与重建", "海岸与风暴", "土地利用与污染"];
  const eraById = new Map(eras.map((era) => [era.id, era]));
  const recordsByEra = new Map(eras.map((era) => [era.id, []]));
  for (const record of collections.flatMap((part) => part.records)) {
    recordsByEra.get(record.era)?.push(record);
  }
  for (const entries of recordsByEra.values()) entries.sort((a, b) => (a.startYear ?? 0) - (b.startYear ?? 0));
  const records = [...recordsByEra.values()].flat();
  const byId = new Map(records.map((record) => [record.id, record]));
  const stages = [
    ["condition", "当时的环境"],
    ["impact", "谁受到影响"],
    ["response", "应对与治理"],
    ["legacy", "后续影响"]
  ];
  const href = (id) => "#environment/" + id;
  const panelId = (id) => "timeline-" + id;
  const query = index.querySelector("#environment-query");
  const period = index.querySelector("#environment-era-filter");
  const topic = index.querySelector("#environment-theme-filter");
  const result = index.querySelector("#environment-results");
  const status = index.querySelector("#environment-status");
  const normalize = (text) => text.normalize("NFKC").toLowerCase();
  const searchFields = new Map(records.map((record) => [record.id, normalize([
    record.title, record.date, record.place, eraById.get(record.era).title, ...record.themes,
    ...stages.map(([key]) => record[key].text)
  ].join(" "))]));

  function renderThemes(record) {
    return '<ul class="environment-tags" aria-label="环境主题">' +
      record.themes.map((theme) => "<li>" + encode(theme) + "</li>").join("") + "</ul>";
  }

  function renderStage(record, key, title) {
    const { text, sources } = record[key];
    return '<section class="environment-stage"><h4>' + title + "</h4><p>" + encode(text) +
      '</p><details class="environment-citations"><summary>查阅依据</summary><ul>' +
      sources.map(sourceLink).join("") + "</ul></details></section>";
  }

  function renderRecord(record) {
    return '<details class="environment-panel" id="' + panelId(record.id) + '"><summary>' +
      '<span class="environment-panel-label">环境、灾害与治理</span><span class="environment-panel-title">' +
      encode(record.title) + '</span></summary><div class="environment-body">' +
      '<div class="environment-context"><p>' + encode(record.date) + " · " + encode(record.place) + "</p>" +
      renderThemes(record) + '</div><div class="environment-stages">' +
      stages.map(([key, title]) => renderStage(record, key, title)).join("") + "</div>" +
      '<section class="environment-limits"><h4>证据范围</h4><p>' + encode(record.limits) + "</p></section>" +
      '<section class="environment-gaps"><h4>还待补充</h4><ul>' + record.gaps.map((gap) =>
        "<li>" + encode(gap) + "</li>"
      ).join("") + '</ul></section><a class="environment-link" href="' + href(record.id) +
      '">定位这条环境记录</a></div></details>';
  }

  function renderIndex() {
    const terms = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    const matches = records.filter((record) =>
      (!period.value || record.era === period.value) &&
      (!topic.value || record.themes.includes(topic.value)) &&
      terms.every((term) => searchFields.get(record.id).includes(term))
    );
    status.textContent = "显示 " + matches.length + " / " + records.length + " 项环境记录";
    result.innerHTML = matches.length ? matches.map((record) =>
      '<article class="environment-index-card"><p>' + encode(eraById.get(record.era).title) +
      '</p><h3><a href="' + href(record.id) + '">' + encode(record.title) +
      "</a></h3><p>" + encode(record.date) + " · " + encode(record.place) + "</p>" + renderThemes(record) + "</article>"
    ).join("") : '<p class="empty">没有找到符合条件的记录。<button type="button" class="text-button" data-environment-reset>清除筛选</button></p>';
  }

  period.insertAdjacentHTML("beforeend", eras.filter((era) => recordsByEra.get(era.id).length).map((era) =>
    '<option value="' + encode(era.id) + '">' + encode(era.title) + "</option>"
  ).join(""));
  topic.insertAdjacentHTML("beforeend", topics.map((item) =>
    '<option value="' + encode(item) + '">' + encode(item) + "</option>"
  ).join(""));
  index.querySelector("form").addEventListener("submit", (event) => event.preventDefault());
  query.addEventListener("input", renderIndex);
  period.addEventListener("change", renderIndex);
  topic.addEventListener("change", renderIndex);
  result.addEventListener("click", (event) => {
    if (!event.target.closest("[data-environment-reset]")) return;
    query.value = "";
    period.value = "";
    topic.value = "";
    renderIndex();
    query.focus();
  });
  renderIndex();
  index.hidden = !records.length;

  return {
    timelineForEra(id) {
      return recordsByEra.get(id).map(renderRecord).join("");
    },
    eraFor(id) {
      return byId.get(id)?.era;
    },
    openRecord(id) {
      const panel = document.getElementById(panelId(id));
      panel.open = true;
      visit(panel, panel.querySelector("summary"));
    },
    openIndex() {
      index.open = true;
      visit(index, index.querySelector("summary"));
    }
  };
};
