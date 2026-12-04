"use strict";

const filters = document.getElementById("filters");
const count = document.getElementById("count");
const catalogRows = [...document.querySelectorAll(".atlas-table tbody tr")];
const normalize = value => value.normalize("NFKC").toLowerCase();
const entries = catalogRows.map(row => ({
  row,
  skills: row.dataset.skills.split(" "),
  sources: row.dataset.sources.split(" "),
  text: normalize([row.textContent, row.dataset.skills, row.dataset.sources, row.dataset.terms].join(" ")),
}));

function filterEntries() {
  const {ability, source, query} = filters.elements;
  const words = normalize(query.value).trim().split(/\s+/).filter(Boolean);
  let matches = 0;
  for (const entry of entries) {
    const show = (!ability.value || entry.skills.includes(ability.value))
      && (!source.value || entry.sources.includes(source.value))
      && words.every(word => entry.text.includes(word));
    entry.row.hidden = !show;
    if (show) matches++;
  }
  count.textContent = matches
    ? "显示 " + matches + " / " + entries.length + " 项技艺。点技艺名可查看材料、步骤和检验方法。"
    : "没有符合条件的技艺。可换个关键词，或清除筛选查看全部。";
}

filters.hidden = false;
filters.addEventListener("input", filterEntries);
filters.addEventListener("submit", event => event.preventDefault());
filters.addEventListener("reset", () => requestAnimationFrame(filterEntries));
window.addEventListener("pageshow", filterEntries);
filterEntries();
