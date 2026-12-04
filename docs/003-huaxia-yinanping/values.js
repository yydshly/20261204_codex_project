window.setupHistoryValue = ({ eras, parts, encode, sourceLink, visit }) => {
  const lookup = (id) => document.getElementById(id);
  const index = lookup("value-founders");
  if (!index) return null;

  const eraValues = new Map(parts.flatMap((part) => part.eras || []).map((entry) => [entry.id, entry]));
  const threads = new Map(parts.flatMap((part) => part.threads || []).map((entry) => [entry.id, entry]));
  const courses = Object.assign({}, ...parts.map((part) => part.courses));
  const lives = new Map(parts.flatMap((part) => part.lives || []).map((entry) => [entry.id, entry]));
  const figures = new Map(parts.flatMap((part) => part.figures || []).map((entry) => [entry.id, entry]));
  const rulers = new Map(parts.flatMap((part) => part.rulers || [])
    .sort((a, b) => a.order - b.order).map((entry) => [entry.id, entry]));
  const dynastyTitles = Object.assign({}, ...parts.map((part) => part.rulerGroups));
  const founders = new Map(parts.flatMap((part) => (part.founders || []).map((entry) => [
    entry.id, { ...entry, group: part.founderGroup || "" },
  ])));
  const foundersByEra = new Map(eras.map((era) => [era.id, new Map()]));
  for (const founder of founders.values()) {
    const groups = foundersByEra.get(founder.era);
    if (!groups) continue;
    if (!groups.has(founder.group)) groups.set(founder.group, []);
    groups.get(founder.group).push(founder);
  }
  index.hidden = !founders.size;
  lookup("value-founders-jump").hidden = !founders.size;
  lookup("value-founder-list").innerHTML = eras.filter((era) => foundersByEra.get(era.id).size).map((era) => {
    const groups = [...foundersByEra.get(era.id)];
    const count = groups.reduce((total, [, people]) => total + people.length, 0);
    return '<details class="value-index-era"><summary><strong>' + encode(era.title) + '</strong><span>' +
      count + ' 人</span></summary><div>' + groups.map(([group, people]) =>
      (group ? "<h4>" + encode(group) + "</h4>" : "") + "<ul>" + people.map((founder) =>
        '<li><a href="#founder/' + encode(founder.id) + '">' + encode(founder.name) +
        '</a><span>' + encode(founder.period) + "</span></li>"
      ).join("") + "</ul>"
    ).join("") + "</div></details>";
  }).join("");

  function renderContent(entry, heading) {
    const sectionTag = entry.ordered ? "li" : "section";
    const sections = entry.sections.map(({ label, text, sources }) => {
      const references = sources.map(sourceLink).join("");
      return '<' + sectionTag + ' class="value-section"><' + heading + '>' + encode(label) + '</' + heading +
        '><p>' + encode(text) + '</p>' + (references ?
          '<details class="value-sources"><summary aria-label="' + encode(label + "的出处") +
          '">查阅出处</summary><ul>' + references + "</ul></details>" : "") + "</" + sectionTag + ">";
    }).join("");
    const related = (entry.links || []).map(({ href, label }) =>
      '<a href="' + encode(href) + '">' + encode(label) + '</a>'
    ).join("");
    const evidence = entry.evidence?.map(({ kind, text, sources }) =>
      '<details class="value-evidence-item"><summary>' + encode(kind) + '</summary><p>' + encode(text) +
      '</p><ul>' + sources.map(sourceLink).join("") + '</ul></details>'
    ).join("");
    return '<div class="value-content">' + (entry.ordered ? '<ol class="value-sequence">' + sections + '</ol>' : sections) +
      (evidence ? '<div class="value-evidence" role="group" aria-label="按材料类型查阅证据">' + evidence + "</div>" : "") +
      (related ?
      '<nav class="value-related" aria-label="相关内容"><span>接着读</span>' + related + "</nav>" : "") + "</div>";
  }

  function renderPerson(person, idPrefix, heading) {
    return '<details class="value-person" id="' + idPrefix + encode(person.id) + '"><summary><strong>' +
      encode(person.name) + '</strong><span>' + encode(person.period) + '</span><span>' +
      encode(person.role) + '</span></summary><p class="value-person-intro">' + encode(person.summary) +
      '</p>' + renderContent(person, heading) + '</details>';
  }

  function renderThread(entry) {
    const id = encode(entry.id);
    const course = (courses[entry.id] || []).map(({ label, href }) =>
      '<li><a href="' + encode(href) + '">' + encode(label) + '</a></li>'
    ).join("");
    const stops = entry.steps.map(({ label, brief }) =>
      '<li><span>' + encode(label) + '</span><strong>' + encode(brief) + '</strong></li>'
    ).join("");
    const angles = entry.angles.map(({ label, text, href }) =>
      '<li><a href="' + encode(href) + '">' + encode(label) + '</a><p>' + encode(text) + '</p></li>'
    ).join("");
    const bridge = entry.bridge;
    return '<section class="value-panel history-mainline" id="value-thread-' + id +
      '" aria-labelledby="thread-title-' + id + '"><div class="history-mainline-preview">' +
      (course ? '<nav class="history-mainline-course" aria-label="本期主线"><strong>本期主线</strong>' +
        '<ol role="list">' + course + '</ol></nav>' : "") +
      '<h4 id="thread-title-' + id + '">' + encode(entry.question) + '</h4>' +
      '<ol class="history-mainline-steps" role="list">' + stops + '</ol></div>' +
      '<details class="history-mainline-reading" id="value-thread-reading-' + id + '">' +
      '<summary>展开因果与史料</summary>' + renderContent({ sections: entry.steps, links: entry.links }, "h5") +
      (angles ? '<section class="history-mainline-angles"><h5>从这些角度继续看</h5>' +
        '<ul role="list">' + angles + '</ul></section>' : "") +
      (bridge ? '<p class="history-mainline-bridge"><a href="' + encode(bridge.href) + '">' +
        encode(bridge.label) + '</a><span>' + encode(bridge.text) + '</span></p>' : "") +
      '</details></section>';
  }

  function renderRulers(era) {
    const entries = [...rulers.values()].filter((person) => person.era === era);
    if (!entries.length) return "";
    const groups = [...new Set(entries.map((person) => person.dynasty))].map((id) => {
      const reigns = entries.filter((person) => person.dynasty === id);
      return '<details class="value-index-era" id="value-reigns-' + encode(era) + '-' + encode(id) + '"><summary>' +
        '<strong>' + encode(dynastyTitles[id] || id) + '</strong><span>' + reigns.length + ' 人</span></summary>' +
        '<div class="value-people">' + reigns.map((person) => renderPerson(person, "value-ruler-", "h4")).join("") +
        '</div></details>';
    }).join("");
    return '<details class="value-panel" id="value-rulers-' + encode(era) + '"><summary>' +
      '<strong>历任皇帝与实际执政者</strong><span>' + entries.length + ' 人 · 按朝代展开</span></summary>' +
      '<div class="value-people">' + groups + '</div></details>';
  }

  function renderEra(id) {
    const entry = eraValues.get(id);
    const thread = threads.get(id);
    const life = lives.get(id);
    const eraFigures = [...figures.values()].filter((person) => person.era === id);
    const peopleGroups = [...foundersByEra.get(id)];
    const count = peopleGroups.reduce((total, [, people]) => total + people.length, 0);
    const eraPanel = entry
      ? '<details class="value-panel value-era" id="value-era-' + encode(id) + '"><summary>' +
        '<strong>时代价值</strong>' + (thread
          ? '</summary><p class="value-person-intro">' + encode(entry.summary) + '</p>'
          : '<span>' + encode(entry.summary) + '</span></summary>') +
        renderContent(entry, "h4") + "</details>"
      : "";
    const founderPanel = count
      ? '<details class="value-panel value-founders" id="value-founders-' + encode(id) + '"><summary>' +
        '<strong>开国与奠基人物</strong><span>' + count + ' 人</span></summary><div class="value-people">' +
        peopleGroups.map(([group, people]) =>
          (group ? '<h4 class="value-people-label">' + encode(group) + "</h4>" : "") +
          people.map((founder) => renderPerson(founder, "value-person-", group ? "h5" : "h4")).join("")
        ).join("") + "</div></details>"
      : "";
    const figurePanel = eraFigures.length
      ? '<details class="value-panel value-figures" id="value-figures-' + encode(id) + '"><summary>' +
        '<strong>关键人物</strong><span>' + eraFigures.map((person) => encode(person.name)).join("、") +
        '</span></summary><div class="value-people">' +
        eraFigures.map((person) => renderPerson(person, "value-figure-", "h4")).join("") + "</div></details>"
      : "";
    const lifePanel = life
      ? '<details class="value-panel value-life" id="value-life-' + encode(id) + '"><summary>' +
        '<strong>普通人怎样生活</strong><span>' + encode(life.summary) + "</span></summary>" +
        renderContent(life, "h4") + "</details>"
      : "";
    return (thread ? renderThread(thread) : "") + eraPanel + renderRulers(id) + founderPanel + figurePanel + lifePanel;
  }

  function hasRoute(page, id) {
    return (page === "value" && (id === "index" ? founders.size > 0 : eraValues.has(id))) ||
      (page === "founder" && founders.has(id)) || (page === "figure" && figures.has(id)) ||
      (page === "ruler" && rulers.has(id)) || (page === "life" && lives.has(id)) ||
      (page === "thread" && threads.has(id));
  }

  function eraFor(page, id) {
    if (page === "founder") return founders.get(id)?.era;
    if (page === "figure") return figures.get(id)?.era;
    if (page === "ruler") return rulers.get(id)?.era;
    if (page === "thread" && threads.has(id)) return id;
    if (page === "life" ? lives.has(id) : eraValues.has(id)) return id;
  }

  function open(page, id) {
    let target = index;
    if (page === "thread") {
      const reading = lookup("value-thread-reading-" + id);
      reading.open = true;
      visit(lookup("value-thread-" + id), reading.querySelector("summary"));
      return;
    } else if (page === "founder") {
      lookup("value-founders-" + eraFor(page, id)).open = true;
      target = lookup("value-person-" + id);
    } else if (page === "figure") {
      lookup("value-figures-" + eraFor(page, id)).open = true;
      target = lookup("value-figure-" + id);
    } else if (page === "ruler") {
      const ruler = rulers.get(id);
      lookup("value-rulers-" + ruler.era).open = true;
      lookup("value-reigns-" + ruler.era + "-" + ruler.dynasty).open = true;
      target = lookup("value-ruler-" + id);
    } else if (page === "life") {
      target = lookup("value-life-" + id);
    } else if (id !== "index") {
      target = lookup("value-era-" + id);
    }
    target.open = true;
    visit(target, target.querySelector("summary"));
  }

  return { renderEra, hasRoute, eraFor, open };
};
