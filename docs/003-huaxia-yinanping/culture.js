"use strict";

window.setupCultureArchive = ({ eras, collections, chaptersByEra, encode, sourceLink, visit }) => {

  const section = document.getElementById("culture");
  const label = document.getElementById("culture-title");
  const form = document.getElementById("culture-form");
  const query = document.getElementById("culture-query");
  const eraFilter = document.getElementById("culture-era");
  const kindFilter = document.getElementById("culture-kind");
  const status = document.getElementById("culture-status");
  const scope = document.getElementById("culture-scope");
  const grid = document.getElementById("culture-grid");
  const more = document.getElementById("culture-more");
  const coverage = document.getElementById("culture-coverage-list");
  const pageSize = 12;
  let limit = pageSize;

  const options = new Map([
    ["器物与遗址", "artifacts"],
    ["典籍与记录", "records"],
    ["技艺与知识", "knowledge"],
    ["礼俗与信仰", "belief"],
    ["艺术与表达", "arts"],
    ["制度与生活", "society"],
  ]);
  const archives = new Map(collections.flatMap((part) => part.eras.map((archive) => [archive.id, archive])));
  const erasById = new Map(eras.map((era) => [era.id, era]));
  const normalize = (value) => value.normalize("NFKC").toLowerCase();
  const itemHref = (id) => "#culture/" + id;
  const records = eras.flatMap((era) => (archives.get(era.id)?.items || []).map((item) => ({
    ...item,
    era,
    search: normalize([item.title, item.date, item.place, item.kind, item.what, item.value, item.limits, era.title].join(" ")),
  })));
  const recordsById = new Map(records.map((record) => [record.id, record]));

  function counts(era, archive) {
    return era.entries.length + " 篇短篇 · " + chaptersByEra.get(era.id).length +
      " 篇专题 · " + archive.items.length + " 项文化记录";
  }

  function gapList(archive) {
    return "<ul>" + archive.gaps.map((gap) => "<li>" + encode(gap) + "</li>").join("") + "</ul>";
  }

  function renderCoverage() {
    coverage.innerHTML = eras.filter(({ id }) => archives.has(id)).map((era) => {
      const archive = archives.get(era.id);
      return '<article class="culture-coverage-era"><h3><a href="' + itemHref(era.id) + '">' +
        encode(era.title) + '</a></h3><p class="culture-counts">' + counts(era, archive) +
        "</p>" + gapList(archive) + "</article>";
    }).join("");
  }

  function renderScope() {
    const archive = archives.get(eraFilter.value);
    scope.hidden = !archive;
    if (!archive) return;
    const era = erasById.get(archive.id);
    scope.innerHTML =
      '<div><h3>' + encode(era.title) + '</h3><p class="culture-counts">' + counts(era, archive) +
      '</p><p class="culture-focus">' + encode(archive.focus) + '</p><a class="culture-return" href="#era/' +
      era.id + '">读这一时期的时间线</a></div><div class="culture-gaps">' +
      "<h4>待补线索</h4>" + gapList(archive) + "</div>";
  }

  function renderRecord(record) {
    const titleId = "culture-title-" + record.id;
    return '<article class="culture-card" id="culture-record-' + record.id + '" aria-labelledby="' + titleId + '" tabindex="-1">' +
      '<div class="culture-card-meta"><span class="culture-kind culture-kind-' + options.get(record.kind) + '">' +
      encode(record.kind) + '</span><a href="' + itemHref(record.era.id) + '">' + encode(record.era.title) +
      '</a></div><h3 id="' + titleId + '"><a href="' + itemHref(record.id) + '">' + encode(record.title) +
      '</a></h3><p class="culture-card-date">' + encode(record.date) + " · " + encode(record.place) +
      '</p><p class="culture-what">' + encode(record.what) +
      '</p><dl class="culture-fields"><div><dt>留存价值</dt><dd>' + encode(record.value) +
      "</dd></div><div><dt>证据范围</dt><dd>" + encode(record.limits) +
      '</dd></div></dl><details class="culture-citations"><summary>查阅出处</summary><ul>' +
      record.sources.map(sourceLink).join("") + "</ul></details></article>";
  }

  function render(focusedId) {
    renderScope();
    const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
    const matches = records.filter((record) =>
      (!eraFilter.value || record.era.id === eraFilter.value) &&
      (!kindFilter.value || record.kind === kindFilter.value) &&
      words.every((word) => record.search.includes(word))
    );
    if (focusedId) {
      const position = matches.findIndex((record) => record.id === focusedId);
      limit = Math.max(limit, Math.ceil((position + 1) / pageSize) * pageSize);
    }
    const count = Math.min(matches.length, limit);
    status.textContent = count === matches.length
      ? "共 " + count + " 项文化记录"
      : "显示 " + count + " / " + matches.length + " 项文化记录";
    grid.innerHTML = count
      ? matches.slice(0, count).map(renderRecord).join("")
      : '<div class="empty">没有符合条件的记录。<button class="text-button" type="button" data-culture-reset>清除筛选</button></div>';
    more.hidden = count === matches.length;
  }

  function setFilters(era = "", focusedId) {
    query.value = "";
    eraFilter.value = era;
    kindFilter.value = "";
    limit = pageSize;
    render(focusedId);
  }

  function changeFilters() {
    limit = pageSize;
    render();
  }

  eraFilter.insertAdjacentHTML("beforeend", eras.filter(({ id }) => archives.has(id)).map((era) =>
    '<option value="' + era.id + '">' + encode(era.title) + "</option>"
  ).join(""));
  kindFilter.insertAdjacentHTML("beforeend", [...options.keys()].map((kind) =>
    '<option value="' + encode(kind) + '">' + encode(kind) + "</option>"
  ).join(""));
  form.addEventListener("submit", (event) => event.preventDefault());
  query.addEventListener("input", changeFilters);
  eraFilter.addEventListener("change", changeFilters);
  kindFilter.addEventListener("change", changeFilters);
  grid.addEventListener("click", (event) => {
    if (!event.target.closest("[data-culture-reset]")) return;
    setFilters();
    query.focus();
  });
  more.addEventListener("click", () => {
    const firstNewIndex = limit;
    limit += pageSize;
    render();
    grid.children[firstNewIndex]?.focus();
  });

  renderCoverage();
  render();

  return {
    linkForEra(id) {
      const archive = archives.get(id);
      return archive
        ? '<a class="timeline-culture-link" href="' + itemHref(id) + '">查看文化档案 · ' + archive.items.length + " 项</a>"
        : "";
    },
    open(id) {
      const record = recordsById.get(id);
      if (record) {
        setFilters(record.era.id, record.id);
        visit(document.getElementById("culture-record-" + record.id));
        return;
      }
      if (archives.has(id)) setFilters(id);
      visit(section, label);
    },
  };
};
