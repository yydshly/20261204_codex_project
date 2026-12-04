"use strict";

const chronology = document.getElementById("daily-chronology");
const era = document.getElementById("daily-era");
const list = document.getElementById("dated-results");
const status = document.getElementById("chronology-status");
const entries = [...document.querySelectorAll(".daily-timeline li[data-year]")].map(node => ({
  id: node.id,
  year: node.dataset.year ? Number(node.dataset.year) : Infinity,
  date: node.querySelector(".date").textContent,
  title: node.querySelector("h4").textContent,
  topic: node.closest(".daily-branch").querySelector("h3").textContent,
})).sort((first, second) => first.year - second.year);

function indexPart(tag, className, text) {
  const part = document.createElement(tag);
  part.className = className;
  part.textContent = text;
  return part;
}

function updateChronology() {
  const {from, until} = era.selectedOptions[0].dataset;
  const matches = entries.filter(({year}) => (!from || year >= Number(from)) && (!until || year < Number(until)));
  const items = matches.map(({id, date, topic, title}) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.setAttribute("href", "#" + id);
    link.append(indexPart("span", "index-date", date), indexPart("span", "index-type", topic), indexPart("strong", "index-title", title));
    item.append(link);
    return item;
  });
  list.replaceChildren(...items);
  status.textContent = `显示 ${matches.length} 个节点，全页共 ${entries.length} 个。`;
}

chronology.hidden = false;
document.querySelectorAll("[data-catalog-jump]").forEach(link => { link.hidden = false; });
era.addEventListener("change", updateChronology);
addEventListener("pageshow", updateChronology);
updateChronology();
