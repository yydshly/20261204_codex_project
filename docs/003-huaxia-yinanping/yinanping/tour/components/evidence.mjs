export const textures = { letter: "letter-paper.webp", chronicle: "chronicle-paper.webp", stele: "stone-rubbing.webp" };

export function evidence(host, module, original, asset) {
  host.replaceChildren();
  host.className = "tour-module tour-evidence";
  host.style.backgroundImage = 'url("' + asset(textures[module.template]) + '")';
  const title = document.createElement("span");
  title.className = "tour-kicker";
  title.textContent = { letter: "书信", chronicle: "史册", stele: "碑刻" }[module.template];
  const words = document.createElement("blockquote");
  words.textContent = "「" + original.text + "」";
  const by = document.createElement("cite");
  by.textContent = original.by;
  host.append(title, words, by);
}
