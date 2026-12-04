"use strict";

window.setupHistoryConnections = ({ eras, records, destination, escape }) => {
  const labels = { people: "人物", places: "地方", viewpoints: "群体与身份" };
  const normalize = value => value.normalize("NFKC").trim().toLowerCase();
  const aliases = {
    秦始皇: ["嬴政", "秦王政", "始皇帝"],
    刘邦: ["汉高祖", "汉高帝"],
    汉武帝: ["刘彻"],
    诸葛亮: ["孔明", "诸葛孔明"],
    唐太宗: ["李世民"],
    武则天: ["武曌"],
    唐玄宗: ["李隆基", "唐明皇"],
    宋太祖: ["赵匡胤"],
    宋神宗: ["赵顼"],
    岳飞: ["岳武穆"],
    忽必烈: ["元世祖"],
    朱元璋: ["明太祖", "洪武帝"],
    朱棣: ["明成祖", "永乐帝", "燕王朱棣"],
  };
  const canonicalPeople = new Map(Object.entries(aliases).flatMap(([name, bynames]) =>
    [name, ...bynames].map(alias => [normalize(alias), name]),
  ));
  const byName = new Map();
  for (const record of records) {
    for (const key of Object.keys(labels)) {
      for (const rawName of record[key] || []) {
        const raw = rawName?.trim();
        if (!raw) continue;
        const name = (key === "people" && canonicalPeople.get(normalize(raw))) || raw;
        const match = normalize(name);
        const id = key + ":" + match;
        if (!byName.has(id)) byName.set(id, {
          name, key, records: new Map(),
          terms: [match, ...(key === "people" ? (aliases[name] || []).map(normalize) : [])],
        });
        byName.get(id).records.set(record.id, record);
      }
    }
  }
  const subjects = [...byName.values()];
  const panel = document.getElementById("connections");
  const form = document.getElementById("connection-form");
  const query = document.getElementById("connection-query");
  const kind = document.getElementById("connection-kind");
  const era = document.getElementById("connection-era");
  const status = document.getElementById("connection-status");
  const results = document.getElementById("connection-results");
  const more = document.getElementById("connection-more");
  const pageSize = 18;
  let shown = pageSize;

  era.insertAdjacentHTML("beforeend", eras.map(period =>
    '<option value="' + escape(period.id) + '">' + escape(period.title) + "</option>",
  ).join(""));

  function render(reset = true) {
    if (reset) shown = pageSize;
    const word = normalize(query.value);
    const matches = subjects.filter(subject =>
      (!kind.value || subject.key === kind.value) && (!word || subject.terms.some(term => term.includes(word))),
    ).map(subject => ({
      ...subject,
      records: [...subject.records.values()].filter(record =>
        !era.value || record.era.id === era.value || record.relatedEras?.includes(era.value)),
    })).filter(subject => subject.records.length);
    if (word) matches.sort((left, right) => Number(right.terms.includes(word)) - Number(left.terms.includes(word)));

    const count = matches.length;
    status.textContent = count ? "找到 " + count + " 条线索，显示 " + Math.min(shown, count) + " 条。" : "没有找到符合条件的线索。";
    more.hidden = count <= shown;
    const markup = matches.slice(reset ? 0 : results.childElementCount, shown).map(subject => {
      const links = subject.records.map(record =>
        '<li><a href="' + escape(destination(record)) + '">' + escape(record.title) + "</a>" +
        '<small>' + escape(record.era.title + " · " + record.date) + "</small></li>",
      );
      return '<li><details class="connection-entry"><summary><strong>' + escape(subject.name) +
        '</strong><span>' + labels[subject.key] + " · " + links.length + "条相关资料</span></summary><ul>" +
        links.join("") + "</ul></details></li>";
    }).join("");
    if (reset) results.innerHTML = markup;
    else results.insertAdjacentHTML("beforeend", markup);
  }

  form.addEventListener("submit", event => { event.preventDefault(); render(); });
  query.addEventListener("input", () => render());
  kind.addEventListener("change", () => render());
  era.addEventListener("change", () => render());
  document.addEventListener("click", event => {
    const link = event.target.closest("[data-connection-query]");
    if (!link) return;
    query.value = link.dataset.connectionQuery;
    kind.value = link.dataset.connectionKind;
    era.value = link.dataset.connectionEra || "";
    render();
    if (query.value) results.querySelector("details")?.setAttribute("open", "");
  });
  more.addEventListener("click", () => { shown += pageSize; render(false); });
  panel.hidden = false;
  render();
};
