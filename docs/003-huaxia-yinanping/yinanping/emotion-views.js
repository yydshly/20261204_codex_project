window.setupEmotionViews = ({ entries, storyLink, yearsBetween, recoveryNote }) => {
  const element = id => document.getElementById(id);
  const yearLabel = year => year < 0 ? "前" + Math.abs(year) + " 年" : year + " 年";
  const genderLabels = { male: "男", female: "女", unknown: "未详" };

  function node(tag, value, className) {
    const result = document.createElement(tag);
    if (value) result.textContent = value;
    if (className) result.className = className;
    return result;
  }

  function appendStory(parent, entry) {
    parent.insertAdjacentHTML("beforeend", storyLink(entry.record));
  }

  const today = new Date();
  const month = today.getMonth() + 1, day = today.getDate();
  const onThisDay = entries.filter(entry => entry.month === month && entry.day === day);
  element("emotion-today-date").textContent = month + " 月 " + day + " 日";
  element("emotion-today-results").replaceChildren(...(onThisDay.length ? onThisDay.map(entry => {
    const item = node("li");
    item.append(node("span", entry.date, "thread-date"));
    appendStory(item, entry);
    return item;
  }) : [node("li", "目前没有收录这一天的篇目。")]));

  const waiting = entries.filter(entry => entry.waiting)
    .sort((left, right) => left.waiting.from - right.waiting.from);
  const longestWait = Math.max(1, ...waiting.map(({ waiting }) =>
    waiting.to === null ? 0 : yearsBetween(waiting.from, waiting.to)));
  element("emotion-waiting-results").replaceChildren(...waiting.map(entry => {
    const { from, to, outcome, what } = entry.waiting;
    const item = node("li");
    appendStory(item, entry);
    item.append(node("p", what));
    const caption = yearLabel(from) + " → " + (to === null ? "未等到" :
      yearLabel(to) + " · " + yearsBetween(from, to) + " 年");
    const bar = node("span", "", "history-interval" + (to === null ? " is-unfinished" : ""));
    bar.setAttribute("aria-hidden", "true");
    if (to !== null) bar.style.setProperty("--interval", Math.max(5, yearsBetween(from, to) / longestWait * 100) + "%");
    item.append(bar, node("p", caption + "。 " + outcome, "thread-date"));
    return item;
  }));

  const recovered = entries.filter(entry => Number.isInteger(entry.rehabilitated?.year) && Number.isInteger(entry.rehabilitated.deathYear))
    .sort((left, right) => left.rehabilitated.deathYear - right.rehabilitated.deathYear);
  const longestRecovery = Math.max(1, ...recovered.map(({ rehabilitated }) =>
    yearsBetween(rehabilitated.deathYear, rehabilitated.year)));
  element("emotion-recovery-results").replaceChildren(...recovered.map(entry => {
    const item = node("li");
    appendStory(item, entry);
    const { deathYear, year } = entry.rehabilitated;
    const bar = node("span", "", "history-interval");
    bar.setAttribute("aria-hidden", "true");
    bar.style.setProperty("--interval", Math.max(5, yearsBetween(deathYear, year) / longestRecovery * 100) + "%");
    item.append(bar, node("p", yearLabel(deathYear) + "去世 → " + recoveryNote(entry), "thread-date"));
    return item;
  }));

  const entriesByYear = new Map();
  for (const entry of entries) {
    if (!entriesByYear.has(entry.year)) entriesByYear.set(entry.year, []);
    entriesByYear.get(entry.year).push(entry);
  }
  const sameYear = element("emotion-same-year-select");
  for (const [year, matches] of entriesByYear) {
    if (matches.length > 1) sameYear.add(new Option(yearLabel(year) + " · " + matches.length + " 篇", year));
  }
  function showSameYear() {
    const matches = entriesByYear.get(Number(sameYear.value)) || [];
    element("emotion-same-year-results").replaceChildren(...matches.map(entry => {
      const card = node("li");
      const heading = node("h4");
      appendStory(heading, entry);
      card.append(node("p", entry.date, "thread-date"), heading, node("p", entry.record.lead));
      return card;
    }));
  }
  if (entriesByYear.get(1645)?.length > 1) sameYear.value = 1645;
  sameYear.addEventListener("change", showSameYear);
  showSameYear();

  const fields = [["role", "身份"], ["gender", "性别"], ["group", "民族或所属政权"]];
  const demographic = fields.map(([field, label]) => ({
    field, label, filter: element("emotion-people-" + field), results: element("emotion-stats-" + field),
  }));
  const format = (field, value) => field === "gender" ? genderLabels[value] : value === "unknown" ? "未详" : value;
  for (const { field, filter } of demographic) {
    const values = [...new Set(entries.flatMap(entry => entry.protagonists.map(person => person[field])))];
    values.sort((left, right) => format(field, left).localeCompare(format(field, right), "zh-CN"));
    for (const value of values) filter.add(new Option(format(field, value), value));
  }

  function updatePeople() {
    const matching = person => demographic.every(({ field, filter }) => !filter.value || person[field] === filter.value);
    const matches = entries.filter(entry => entry.protagonists.some(matching));
    element("emotion-people-count").textContent = matches.length + " 篇";
    for (const { field, results } of demographic) {
      const counts = new Map();
      for (const entry of matches) {
        const values = new Set(entry.protagonists.filter(matching).map(person => person[field]));
        for (const value of values) counts.set(value, (counts.get(value) || 0) + 1);
      }
      results.replaceChildren(...[...counts].sort((left, right) => right[1] - left[1] ||
        format(field, left[0]).localeCompare(format(field, right[0]), "zh-CN")).map(([value, count]) =>
        node("li", format(field, value) + " · " + count + " 篇")));
    }
    const results = element("emotion-people-results");
    results.replaceChildren(...(matches.length ? matches.map(entry => {
      const item = node("li");
      appendStory(item, entry);
      item.append(node("span", entry.date, "thread-date"));
      return item;
    }) : [node("li", "当前组合没有符合的故事。")]));
  }
  for (const { filter } of demographic) filter.addEventListener("change", updatePeople);
  element("emotion-people-reset").addEventListener("click", () => {
    for (const { filter } of demographic) filter.value = "";
    updatePeople();
  });
  updatePeople();
};
