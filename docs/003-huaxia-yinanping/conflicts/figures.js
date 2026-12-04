(() => {
  const byId = id => document.getElementById(id);
  const { people, guides, events, relationships, periods } = window.ConflictAtlas;
  const guidePeriods = new Map(periods.map(period => [period.id, period.label]));
  const eventNames = new Map(events.map(event => [event.id, event.title]));
  const peopleById = new Map(people.map(person => [person.id, person]));
  const pairsById = new Map(relationships.map(pair => [pair.id, pair]));
  const timelineStories = guides.flatMap(guide => guide.stories);
  const roleNames = { civil: "臣僚", military: "武将", ruler: "帝王与执政者" };
  const pairKinds = { field: "战场对手", court: "内部冲突", memory: "后世演绎", negotiation: "政策与谈判" };
  const query = byId("person-query");
  const period = byId("person-period");
  const role = byId("person-role");
  const list = byId("person-list");
  const heading = byId("person-name");
  const pairSelect = byId("pair-select");
  let matching = [];
  let selected;
  let selectedPair;

  function personPath(person) {
    return `#person/${person.id}`;
  }

  function linkEntry(title, href, suffix) {
    const entry = document.createElement("li");
    const link = document.createElement("a");
    link.textContent = title;
    link.href = href;
    if (suffix) {
      const label = document.createElement("span");
      label.textContent = suffix;
      link.append(label);
    }
    entry.append(link);
    return entry;
  }

  function showSources(id, sources) {
    byId(id).replaceChildren(...sources.map(([title, href]) => {
      const item = linkEntry(title, href);
      item.firstElementChild.target = "_blank";
      item.firstElementChild.rel = "noopener";
      return item;
    }));
  }

  function showTimelineLinks(id, stories) {
    const list = byId(id);
    list.hidden = !stories.length;
    list.replaceChildren(...stories.map(story => linkEntry(`回到时间线 · ${story.title}`, `#story/${story.id}`)));
  }

  function showAdjacent(id, person, label) {
    const link = byId(id);
    link.hidden = !person;
    if (person) {
      link.href = personPath(person);
      link.textContent = `${label} ${person.name}`;
    } else link.removeAttribute("href");
  }

  function showProfile(person) {
    const index = matching.indexOf(person);
    showAdjacent("person-previous", matching[index - 1], "← 上一位");
    showAdjacent("person-next", matching[index + 1], "下一位 →");
    for (const entry of list.children) {
      const link = entry.firstElementChild;
      if (link.hash === personPath(person)) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    if (selected === person) return;
    selected = person;
    heading.textContent = person.name;
    byId("person-context").textContent = person.context;
    byId("person-story-title").textContent = person.title;
    byId("person-story").textContent = person.story;
    byId("person-legacy").textContent = person.legacy;
    const pairs = relationships.filter(pair => pair.people.includes(person.id));
    byId("person-pairs").hidden = !pairs.length;
    byId("person-pair-list").replaceChildren(...pairs.map(pair => linkEntry(pair.title, `#pair/${pair.id}`)));
    byId("person-note").textContent = person.note;
    byId("person-references").open = false;
    const eventReferences = byId("person-event-references");
    eventReferences.open = false;
    eventReferences.hidden = !person.events.length;
    showSources("person-sources", person.sources);
    byId("person-events").replaceChildren(...person.events.map(id => linkEntry(eventNames.get(id), `#event/${id}`)));
    const guide = byId("person-guide");
    guide.href = `#read/${person.period}`;
    guide.textContent = `看${guidePeriods.get(person.period)}时间线`;
    showTimelineLinks("person-timeline-links", timelineStories.filter(story => (
      story.people.includes(person.id) || story.pairs.some(id => pairsById.get(id).people.includes(person.id))
    )));
    const furtherReading = byId("person-further-reading");
    furtherReading.hidden = !person.furtherReading;
    if (person.furtherReading) {
      const [label, url] = person.furtherReading;
      furtherReading.textContent = label;
      furtherReading.href = url;
    } else furtherReading.removeAttribute("href");
  }

  const orderedPeople = guides.flatMap(guide => people.filter(person => person.period === guide.id));
  const searchable = orderedPeople.map(person => ({
    person,
    text: [person.name, person.context, person.title, person.story, person.legacy, person.note, ...person.roles.map(item => roleNames[item])].join(" ").toLowerCase(),
  }));

  function refresh(preferred = selected) {
    const terms = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    matching = searchable.filter(({ person, text }) => (
      (!period.value || person.period === period.value)
      && (!role.value || person.roles.includes(role.value))
      && terms.every(term => text.includes(term))
    )).map(row => row.person);
    byId("person-count").textContent = matching.length ? `${matching.length} 位人物` : "没有符合条件的人物";
    byId("person-reader").hidden = !matching.length;
    byId("person-reset").hidden = !(query.value || period.value || role.value);
    list.replaceChildren(...matching.map(person => linkEntry(person.name, personPath(person), person.context)));
    if (matching.length) showProfile(matching.includes(preferred) ? preferred : matching[0]);
  }

  function clearFilters() {
    query.value = "";
    period.value = "";
    role.value = "";
  }

  function applyFilters() {
    refresh();
    const linkedPerson = peopleById.get(location.hash.slice(8));
    if (location.hash.startsWith("#person/") && !matching.includes(linkedPerson)) {
      history.replaceState(null, "", "#people-stories");
      document.title = "华夏对抗史 · 华夏纪事";
    }
  }

  function openProfile() {
    if (!location.hash.startsWith("#person/")) return;
    const person = peopleById.get(location.hash.slice(8));
    if (!person) return;
    if (!matching.includes(person)) {
      clearFilters();
      refresh(person);
    } else showProfile(person);
    document.title = `${person.name} · 华夏对抗史`;
    requestAnimationFrame(() => {
      if (location.hash !== personPath(person)) return;
      const active = list.querySelector("[aria-current]");
      const index = list.parentElement;
      const navBounds = index.getBoundingClientRect();
      const activeBounds = active.getBoundingClientRect();
      if (activeBounds.top < navBounds.top || activeBounds.bottom > navBounds.bottom) {
        index.scrollTop += activeBounds.top - navBounds.top;
      }
      heading.focus({ preventScroll: true });
      heading.scrollIntoView({ block: "start" });
    });
  }

  function showPair(pair) {
    if (selectedPair === pair) return;
    selectedPair = pair;
    pairSelect.value = pair.id;
    byId("pair-context").textContent = `${guidePeriods.get(pair.period)} · ${pairKinds[pair.kind]}`;
    byId("pair-title").textContent = pair.title;
    byId("pair-story").textContent = pair.story;
    byId("pair-legacy").textContent = pair.legacy;
    const participants = pair.people.map(id => peopleById.get(id));
    byId("pair-people").replaceChildren(...participants.map(person => linkEntry(person.name, personPath(person))));
    byId("pair-references").open = false;
    showSources("pair-sources", pair.sources);
    showTimelineLinks("pair-timeline-links", timelineStories.filter(story => story.pairs.includes(pair.id)));
  }

  function openRoute() {
    const hash = location.hash;
    if (hash.startsWith("#person/")) {
      openProfile();
      return;
    }
    if (!hash.startsWith("#pair/")) return;
    const pair = pairsById.get(hash.slice(6));
    if (!pair) return;
    showPair(pair);
    document.title = `${pair.title} · 华夏对抗史`;
    requestAnimationFrame(() => {
      if (location.hash !== hash) return;
      if (document.activeElement !== pairSelect) byId("pair-title").focus({ preventScroll: true });
      byId("pair-stories").scrollIntoView({ block: "start" });
    });
  }

  for (const [id, label] of guidePeriods) {
    if (people.some(person => person.period === id)) period.add(new Option(label, id));
  }
  for (const [id, label] of Object.entries(roleNames)) role.add(new Option(label, id));
  query.addEventListener("input", applyFilters);
  period.addEventListener("change", applyFilters);
  role.addEventListener("change", applyFilters);
  byId("person-reset").addEventListener("click", () => {
    clearFilters();
    applyFilters();
    query.focus();
  });
  byId("person-browser").hidden = false;
  refresh();
  if (relationships.length) {
    for (const [id, label] of guidePeriods) {
      const pairs = relationships.filter(pair => pair.period === id);
      if (!pairs.length) continue;
      const group = document.createElement("optgroup");
      group.label = label;
      group.append(...pairs.map(pair => new Option(pair.title, pair.id)));
      pairSelect.append(group);
    }
    pairSelect.addEventListener("change", () => { location.hash = `#pair/${pairSelect.value}`; });
    showPair(relationships[0]);
    byId("pair-stories").hidden = false;
    byId("person-pair-jump").hidden = false;
  }
  window.addEventListener("hashchange", openRoute);
  document.addEventListener("click", event => {
    if (event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    const link = event.target.closest("a");
    if (link?.hash === location.hash && /^#(?:person|pair)\//.test(link.hash)) {
      event.preventDefault();
      openRoute();
    }
  });
  openRoute();
})();
