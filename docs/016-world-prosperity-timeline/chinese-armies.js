const armyTemplate = document.querySelector("#army-entry");
const huoFilmTemplate = document.querySelector("#huo-qubing-film-template");
const armyEras = new Map(Array.from(document.querySelectorAll("[data-army-era]"), list => [list.dataset.armyEra, list]));
const armyForm = document.querySelector("#army-filters");
const armySearch = document.querySelector("#army-search");
const armyTopic = document.querySelector("#army-topic");
const armyResults = document.querySelector("#army-results");
const armyEmpty = document.querySelector("#army-empty");
const eraCounts = new Map(Array.from(document.querySelectorAll(".army-eras a"), link => [link.hash.slice(1), link.querySelector(".army-era-count")]));

const armyCards = chineseArmies.map(entry => {
  const card = armyTemplate.content.firstElementChild.cloneNode(true);
  card.id = `army-${entry.id}`;
  card.dataset.narrationCase = entry.id;
  card.querySelectorAll("[data-field]").forEach(node => {
    node.textContent = entry[node.dataset.field];
  });
  const overview = caseOverviewData.china[entry.id];
  card.querySelectorAll("[data-overview-field]").forEach(node => {
    node.textContent = overview[node.dataset.overviewField];
  });
  const [, example, takeaway] = caseClassroom.china[entry.id];
  card.querySelector("[data-classroom-example]").textContent = example;
  card.querySelector("[data-classroom-takeaway]").textContent = takeaway;
  card.querySelector("[data-case-evidence]").append(caseEvidencePanel("china", entry));
  if (entry.id === "han-cavalry") {
    card.querySelector(".case-orientation").after(huoFilmTemplate.content.cloneNode(true));
  }

  const factsHeading = card.querySelector("h4");
  factsHeading.id = `${card.id}-title`;
  card.setAttribute("aria-labelledby", factsHeading.id);
  card.querySelector("[data-narrate]").setAttribute("aria-label", `听${entry.name}讲解`);
  card.querySelector(".army-permalink").href = `#${card.id}`;

  const links = card.querySelector(".source-links");
  for (const [title, url] of caseSourceEntries("china", entry)) {
    const item = document.createElement("li");
    item.append(caseSourceLink(title, url));
    links.append(item);
  }

  if (entry.parent) {
    const link = card.querySelector(".army-context");
    link.href = `index.html#case-${entry.parent}`;
    link.hidden = false;
  }
  armyEras.get(entry.era).append(card);
  const searchable = [
    entry.period, entry.name, entry.kind, entry.keywords, entry.strength, entry.record, entry.limit,
    overview.subject, overview.place, overview.result, example, takeaway,
    ...entry.topics.map(key => armyTopics[key])
  ].join(" ").toLocaleLowerCase("zh-CN");
  return { entry, card, searchable };
});

for (const [value, label] of Object.entries(armyTopics)) {
  armyTopic.add(new Option(label, value));
}

const armyFilm = document.querySelector("#huo-qubing-film");
const armyFilmPlayer = armyFilm.querySelector("video");

function filterArmies() {
  const words = armySearch.value.toLocaleLowerCase("zh-CN").trim().split(/\s+/).filter(Boolean);
  const totals = new Map(Array.from(armyEras.keys(), key => [key, 0]));
  let visible = 0;

  for (const { entry, card, searchable } of armyCards) {
    const matchesTopic = !armyTopic.value || entry.topics.includes(armyTopic.value);
    card.hidden = !matchesTopic || !words.every(word => searchable.includes(word));
    if (!card.hidden) {
      totals.set(entry.era, totals.get(entry.era) + 1);
      visible++;
    }
  }

  for (const [id, list] of armyEras) {
    const amount = totals.get(id);
    list.closest(".chapter").hidden = amount === 0;
    eraCounts.get(id).textContent = `${amount} 例`;
  }
  armyEmpty.hidden = visible !== 0;
  armyResults.textContent = `显示 ${visible} / ${chineseArmies.length} 个案例`;
  if (armyFilm.closest("[hidden]")) armyFilmPlayer.pause();
  document.dispatchEvent(new Event("timelinecaseschange"));
}

function resetArmyFilters() {
  armySearch.value = "";
  armyTopic.value = "";
  filterArmies();
}

function revealArmyLink() {
  const target = document.getElementById(window.location.hash.slice(1));
  if (!target || (target !== armyFilm && !target.matches(".army-card") && !armyEras.has(target.id))) return;
  if (target.closest("[hidden]")) resetArmyFilters();
  target.scrollIntoView({ block: "start" });
}

document.querySelector("#army-total").textContent = `${chineseArmies.length} 个军队案例`;
armySearch.addEventListener("input", filterArmies);
armyTopic.addEventListener("change", filterArmies);
armyForm.addEventListener("submit", event => event.preventDefault());
armyForm.addEventListener("reset", event => {
  event.preventDefault();
  resetArmyFilters();
  armySearch.focus();
});

window.addEventListener("hashchange", revealArmyLink);
document.addEventListener("click", event => {
  const link = event.target.closest("a[href^='#']");
  if (link?.hash === window.location.hash) revealArmyLink();
});
window.addEventListener("keydown", event => {
  if (event.key !== "/" || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
  if (event.target.closest?.("input, select, textarea, [contenteditable]")) return;
  event.preventDefault();
  armySearch.focus();
});

filterArmies();
revealArmyLink();
