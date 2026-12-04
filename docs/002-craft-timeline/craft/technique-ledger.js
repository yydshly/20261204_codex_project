"use strict";

const filters = document.getElementById("ledger-filters");
const results = document.getElementById("ledger-results");
const empty = document.getElementById("ledger-empty");

function normalize(value) {
  return value.normalize("NFKC").toLowerCase().trim();
}

function entries(section, selector) {
  return [...section.querySelectorAll(selector)].map(element => ({
    element,
    text: normalize(element.textContent),
  }));
}

const chains = [...document.querySelectorAll(".process-chain")].map(section => ({
  section,
  steps: entries(section, ".process-steps > li"),
  roles: entries(section, ".role-track li"),
}));

function matchEntries(entriesToFilter, words, selected) {
  let matches = 0;
  for (const {element, text} of entriesToFilter) {
    const visible = selected && words.every(word => text.includes(word));
    element.hidden = !visible;
    if (visible) matches++;
  }
  return matches;
}

function updateLedger() {
  const words = normalize(filters.elements.query.value).split(/\s+/).filter(Boolean);
  const selectedChain = filters.elements.chain.value;
  let steps = 0;
  let roles = 0;

  for (const {section, steps: chainSteps, roles: chainRoles} of chains) {
    const selected = !selectedChain || section.id === selectedChain;
    const foundSteps = matchEntries(chainSteps, words, selected);
    const foundRoles = matchEntries(chainRoles, words, selected);
    section.hidden = !(foundSteps || foundRoles);
    section.querySelector(".process-steps").hidden = foundSteps === 0;
    section.querySelector(".role-track").hidden = foundRoles === 0;
    steps += foundSteps;
    roles += foundRoles;
  }

  results.textContent = `显示 ${steps} 项工艺条目，${roles} 条现代岗位或工位对照。`;
  empty.hidden = steps + roles > 0;
}

function showLinkedEntry(hash) {
  if (!hash) return;
  const item = document.getElementById(hash.slice(1));
  if (!item?.closest(".process-chain") || !item.closest("[hidden]")) return;
  filters.reset();
  updateLedger();
  item.scrollIntoView();
}

filters.hidden = false;
results.hidden = false;
filters.addEventListener("input", updateLedger);
filters.addEventListener("submit", event => event.preventDefault());
filters.addEventListener("reset", () => requestAnimationFrame(updateLedger));
document.querySelector(".technique-ledger").addEventListener("click", event => {
  showLinkedEntry(event.target.closest('a[href^="#"]')?.hash);
});
addEventListener("hashchange", () => showLinkedEntry(location.hash));
addEventListener("pageshow", () => {
  updateLedger();
  showLinkedEntry(location.hash);
});
