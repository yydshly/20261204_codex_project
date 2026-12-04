(() => {
  function element(tag, className, text) {
    const node = document.createElement(tag);
    node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function button(className, text, onClick) {
    const control = element("button", className, text);
    control.type = "button";
    control.addEventListener("click", onClick);
    return control;
  }

  function yearLabel({ year, yearLabel }) {
    if (yearLabel) return yearLabel;
    if (typeof year !== "number") return "当代";
    return year < 0 ? `前${-year}年` : `${year}年`;
  }

  function create(container, { cities, onCity, onEntry, onPlayback, onExit }) {
    const header = element("header", "city-lens-header");
    const actions = element("div", "city-lens-actions");
    const exit = button("city-exit", "← 返回疆域主线", onExit);
    const play = button("city-playback", "▶ 沿时间看此城", onPlayback);
    actions.append(exit, play);

    const chooser = element("div", "city-chooser");
    chooser.setAttribute("role", "group");
    chooser.setAttribute("aria-label", "切换城市");
    const chips = cities.map(city => {
      const chip = button("city-chip", city.name, () => onCity(city.id));
      chip.dataset.cityId = city.id;
      return chip;
    });
    chooser.append(...chips);

    const intro = element("div", "city-lens-intro");
    const title = element("h2", "city-lens-title");
    title.tabIndex = -1;
    const summary = element("p", "city-lens-summary");
    intro.append(title, summary);
    header.append(chooser, intro);

    const timeline = element("div", "city-lens-timeline");
    const list = element("ol", "city-steps");
    list.setAttribute("role", "list");
    timeline.append(list);
    container.replaceChildren(actions, header, timeline);

    let currentCity;
    let currentEntry = -1;
    let steps = [];

    function showCity(city) {
      chips.forEach(chip => chip.setAttribute("aria-pressed", chip.dataset.cityId === city.id));
      title.textContent = city.name;
      summary.textContent = city.summary;
      list.setAttribute("aria-label", `${city.name}历史时间轴`);

      steps = city.entries.map((entry, index) => {
        const control = button("city-step", undefined, () => onEntry(index));
        control.dataset.entryIndex = index;
        const heading = element("span", "city-step-heading");
        heading.append(element("span", "city-step-year", yearLabel(entry)), element("strong", "city-step-name", entry.historicalName));
        const metadata = element("span", "city-step-metadata");
        metadata.append(element("span", "city-step-polity", entry.polity), element("span", "city-step-role", entry.role));
        control.append(heading, metadata, element("span", "city-step-note", entry.note));
        return control;
      });
      list.replaceChildren(...steps.map(step => {
        const item = element("li", "city-step-item");
        item.append(step);
        return item;
      }));
      timeline.scrollTop = 0;
      currentCity = city.id;
      currentEntry = -1;
    }

    function show({ cityId, entryIndex, playing }) {
      const city = cities.find(item => item.id === cityId);
      if (!city) return;
      container.hidden = false;
      if (currentCity !== cityId) showCity(city);
      play.textContent = playing ? "暂停此城演进" : "▶ 沿时间看此城";
      if (entryIndex === currentEntry) return;

      const previous = steps[currentEntry];
      const step = steps[entryIndex];
      if (previous) previous.removeAttribute("aria-current");
      if (step) step.setAttribute("aria-current", "step");
      currentEntry = entryIndex;
      if (playing) revealEntry();
    }

    function revealEntry() {
      const step = steps[currentEntry];
      if (!step) return;
      if (timeline.scrollHeight <= timeline.clientHeight) return;

      const frame = timeline.getBoundingClientRect();
      const row = step.getBoundingClientRect();
      if (row.top < frame.top) timeline.scrollTop += row.top - frame.top - 8;
      else if (row.bottom > frame.bottom) timeline.scrollTop += row.bottom - frame.bottom + 8;
    }

    return {
      show,
      revealEntry,
      hide() { container.hidden = true; },
      focusCity() { title.focus({ preventScroll: true }); },
    };
  }

  window.TerritoryCityPanel = { create };
})();
