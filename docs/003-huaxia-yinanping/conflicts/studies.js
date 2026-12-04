(() => {
  const atlas = window.ConflictAtlas;
  const byId = id => document.getElementById(id);
  const section = byId("studies");
  const tabs = byId("study-tabs");
  const index = byId("study-sites");
  const leftSelect = byId("study-left-year");
  const rightSelect = byId("study-right-year");
  const plates = ["study-left-plate", "study-right-plate"].map(id => {
    const plate = byId(id);
    return { plate, frame: plate.querySelector(".study-frame"), canvas: plate.querySelector("canvas"), pins: plate.querySelector(".map-pins") };
  });
  const labels = atlas.controlLabels;
  const precisionLabels = { located: "今地可定位", approximate: "今地约址", disputed: "定位存疑" };
  const certaintyLabels = { documented: "有明确记载", qualified: "记载范围有限", disputed: "史料存疑" };
  const studies = new Map(atlas.studies.map(study => [study.id, study]));
  const initialYears = { "song-jin-west": [1141, 1142], "southern-ming-southwest": [1652, 1658], "late-qing-ports": [1895, 1898], "north-china-1931-1937": [1933, 1937], "resistance-handover": [1940, 1945] };
  const eventNames = new Map(atlas.events.map(event => [event.id, event.title]));
  const timelineStories = atlas.guides.flatMap(guide => guide.stories);
  let study;
  let selected;
  let years;
  let left;
  let right;
  const viewport = atlas.terrain.createViewport(plates.map(panel => panel.frame), draw, {
    controls: atlas.terrain.viewportTools(section.querySelector(".study-controls"), "分年地图"),
  });

  function element(tag, value, category) {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    if (category) node.className = category;
    return node;
  }

  function statusBadge(status, missing = false) {
    const badge = element("span", missing ? "暂无该年记录" : labels[status], "control-badge");
    badge.dataset.status = status;
    return badge;
  }

  function sourceList(sources) {
    const list = element("ul", undefined, "study-citations");
    for (const [title, url] of sources) {
      const item = element("li");
      const link = element("a", title);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      item.append(link);
      list.append(item);
    }
    return list;
  }

  function recordsAt(site, year) {
    return site.records.filter(record => record.year === year);
  }

  function updateYearOptions() {
    leftSelect.replaceChildren(...years.map(year => new Option(`${year}年`, year)));
    rightSelect.replaceChildren(new Option("单年查看", 0), ...years.filter(year => year !== left).map(year => new Option(`${year}年`, year)));
    leftSelect.value = left;
    rightSelect.value = right;
  }

  function studyHash() {
    return `#study/${study.id}/${left}/${right}/${selected.id}`;
  }

  function activateSite(site, goToRecord = false) {
    if (!site) return;
    selected = site;
    for (const button of section.querySelectorAll("button[data-study-site]")) {
      button.setAttribute("aria-pressed", button.dataset.studySite === selected.id);
    }
    showObservations();
    history.replaceState(null, "", studyHash());
    if (goToRecord) {
      const hidden = plates.filter(panel => !panel.plate.hidden).every(panel =>
        [...panel.pins.children].find(pin => pin.dataset.studySite === site.id)?.hidden);
      if (hidden) viewport.focus(site.lon, site.lat);
      byId("study-evidence").focus({ preventScroll: true });
      byId("study-location-title").scrollIntoView({ block: "nearest" });
    }
  }

  function draw() {
    if (!study) return;
    const visible = plates.filter(panel => !panel.plate.hidden);
    const width = Math.min(...visible.map(panel => panel.frame.clientWidth));
    const height = Math.min(...visible.map(panel => panel.frame.clientHeight));
    if (!width || !height) return;
    const bounds = atlas.terrain.bounds(study.sites);
    const projection = viewport.project(bounds, width, height, { minLon: .3, minLat: .24 });
    for (const { frame, canvas, pins } of visible) {
      const xPad = (frame.clientWidth - width) / 2;
      const yPad = (frame.clientHeight - height) / 2;
      const view = { ...projection, xy: location => {
        const [x, y] = projection.xy(location);
        return [x + xPad, y + yPad];
      } };
      const anchors = study.sites.map(site => view.xy([site.lon, site.lat]));
      atlas.terrain.draw(canvas, frame.clientWidth, frame.clientHeight, view);
      atlas.terrain.positionPins(canvas, frame.clientWidth, frame.clientHeight, [...pins.children], anchors);
    }
  }

  function showPlate(panel, year) {
    panel.plate.hidden = !year;
    if (!year) return;
    const latest = study.sites.map(site => recordsAt(site, year).at(-1));
    panel.plate.querySelector("figcaption").textContent = `${year}年 · ${latest.filter(Boolean).length}处有记载`;
    panel.frame.setAttribute("aria-label", `${year}年分地管辖图`);
    panel.pins.replaceChildren(...study.sites.map((site, number) => {
      const record = latest[number];
      const pin = element("button", String(number + 1), "control-dot study-pin");
      pin.type = "button";
      pin.dataset.studySite = site.id;
      pin.dataset.status = record?.status || "unknown";
      pin.classList.toggle("study-uncertain", site.precision !== "located" || (!!record && record.certainty !== "documented"));
      pin.classList.toggle("study-missing", !record);
      pin.title = `${site.name} · ${record ? `${record.date} · ${record.holder}` : "暂无该年记录"}`;
      pin.setAttribute("aria-label", pin.title);
      pin.setAttribute("aria-pressed", site === selected);
      pin.addEventListener("click", () => activateSite(site, true));
      return pin;
    }));
  }

  function showIndex() {
    index.replaceChildren(...study.sites.map((site, i) => {
      const item = element("li");
      const pick = element("button");
      pick.type = "button";
      pick.dataset.studySite = site.id;
      pick.setAttribute("aria-pressed", site === selected);
      pick.addEventListener("click", () => activateSite(site, true));
      pick.append(element("strong", `${i + 1}. ${site.name}`));
      for (const year of [left, right].filter(Boolean)) {
        const record = recordsAt(site, year).at(-1);
        pick.append(element("span", `${year} · ${record?.holder || "暂无该年记录"}`, "study-index-status"));
      }
      item.append(pick);
      return item;
    }));
  }

  function observation(record) {
    const item = element("li", undefined, "study-record");
    const marks = element("p", undefined, "study-record-head");
    marks.append(element("strong", record.date), statusBadge(record.status));
    if (record.certainty !== "documented") marks.append(element("span", certaintyLabels[record.certainty], "study-precision"));
    item.append(marks, element("h5", record.holder), element("p", record.detail), sourceList(record.sources));
    return item;
  }

  function showObservations() {
    byId("study-location-title").textContent = selected.name;
    byId("study-location-note").replaceChildren(element("span", precisionLabels[selected.precision], "study-precision"), document.createTextNode(` ${selected.location}`));
    const chosen = [left, right].filter(Boolean);
    byId("study-observations").replaceChildren(...chosen.map(year => {
      const group = element("div", undefined, "study-year-records");
      group.append(element("h5", `${year}年`));
      const records = recordsAt(selected, year);
      if (records.length) {
        const list = element("ol");
        list.append(...records.map(observation));
        group.append(list);
      } else group.append(element("p", "本专题暂无此地该年的记录，可查看其他年份。", "study-record-empty"));
      return group;
    }));
    const other = selected.records.filter(record => !chosen.includes(record.year));
    const more = byId("study-other-years");
    more.hidden = !other.length;
    more.open = false;
    const list = element("ol");
    list.append(...other.map(observation));
    byId("study-other-records").replaceChildren(list);
  }

  function showYears() {
    updateYearOptions();
    byId("study-map-pair").classList.toggle("single-year", !right);
    showPlate(plates[0], left);
    showPlate(plates[1], right);
    showIndex();
    const selectedYears = [left, right].filter(Boolean);
    const states = new Set(study.sites.flatMap(site => selectedYears.map(year => recordsAt(site, year).at(-1)?.status || "missing")));
    byId("study-legend").replaceChildren(...[...states].map(status => {
      const item = element("li");
      item.append(statusBadge(status === "missing" ? "unknown" : status, status === "missing"));
      return item;
    }));
    showObservations();
    draw();
  }

  function showRelated() {
    const storyLinks = byId("study-story-links");
    const linkedStories = timelineStories.filter(story => study.events.some(id => story.events.includes(id)));
    storyLinks.hidden = !linkedStories.length;
    storyLinks.replaceChildren(...linkedStories.map(story => {
      const item = element("li");
      const link = element("a", `回到时间线 · ${story.title}`);
      link.href = `#story/${story.id}`;
      item.append(link);
      return item;
    }));
    byId("study-event-links").replaceChildren(...study.events.filter(id => eventNames.has(id)).map(id => {
      const item = element("li");
      const link = element("a", eventNames.get(id));
      link.href = `#event/${id}`;
      link.addEventListener("click", action => {
        if (!action.ctrlKey && !action.metaKey && !action.shiftKey && !action.altKey) byId("atlas").scrollIntoView();
      });
      item.append(link);
      return item;
    }));
  }

  function showStudy(id, wantedLeft, wantedRight, siteId) {
    const next = studies.get(id) || atlas.studies[0];
    if (next !== study) viewport.reset();
    study = next;
    if (!study) return;
    years = [...new Set(study.sites.flatMap(site => site.records.map(record => record.year)))].sort((a, b) => a - b);
    const [first, second] = initialYears[study.id] || [];
    left = years.includes(wantedLeft) ? wantedLeft : years.includes(first) ? first : years[0];
    const other = years.filter(year => year !== left);
    right = wantedRight === 0 || other.includes(wantedRight) ? wantedRight : other.includes(second) ? second : other.at(-1) || 0;
    selected = study.sites.find(site => site.id === siteId)
      || study.sites.find(site => recordsAt(site, left).length && (!right || recordsAt(site, right).length))
      || study.sites.find(site => recordsAt(site, left).length || recordsAt(site, right).length)
      || study.sites[0];
    for (const link of tabs.children) {
      if (link.hash === `#study/${study.id}`) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
    byId("study-title").textContent = study.title;
    byId("study-summary").textContent = study.summary;
    showRelated();
    const archive = byId("study-archive");
    archive.hidden = !study.archives?.length;
    archive.replaceChildren(...(study.archives || []).map(({ title, description, sources }) => {
      const entry = element("div");
      entry.append(element("h4", title), element("p", description), sourceList(sources));
      return entry;
    }));
    byId("study-panel").hidden = false;
    showYears();
  }

  function followHash() {
    if (!location.hash.startsWith("#study/")) return;
    const [, id, a, b, site] = location.hash.split("/");
    if (!studies.has(id)) return;
    showStudy(id, Number(a), Number(b), site);
    section.scrollIntoView({ block: "start" });
  }

  tabs.append(...atlas.studies.map(item => {
    const link = element("a", item.title);
    link.href = `#study/${item.id}`;
    return link;
  }));
  leftSelect.addEventListener("change", () => {
    const previous = left;
    left = Number(leftSelect.value);
    if (right === left) right = previous;
    showYears();
    history.replaceState(null, "", studyHash());
  });
  rightSelect.addEventListener("change", () => {
    right = Number(rightSelect.value);
    showYears();
    history.replaceState(null, "", studyHash());
  });
  const observer = new ResizeObserver(draw);
  for (const { frame } of plates) observer.observe(frame);
  atlas.terrain.whenReady(draw);
  window.addEventListener("hashchange", followHash);
  showStudy();
  if (location.hash.startsWith("#study/")) requestAnimationFrame(followHash);
})();
