(() => {
  const atlas = window.ConflictAtlas;
  const byId = id => document.getElementById(id);
  const section = byId("comparison");
  const labels = {
    held: "原有或延续控制", captured: "易手", occupied: "暂时占领", restored: "恢复管辖", ceded: "条约割让",
    boundary: "条约定界", contested: "争夺或未定", withdrawn: "一方撤出", leased: "租借管治", unknown: "未见记录",
    proposed: "文书安排", overlap: "控制交错", surrender: "受降记录"
  };
  atlas.controlLabels = labels;
  const unknown = { status: "unknown", holder: "—" };
  const panels = ["plate-before", "plate-after"].map(id => {
    const plate = byId(id);
    return { plate, frame: plate.querySelector(".compare-frame"), canvas: plate.querySelector("canvas"), pins: plate.querySelector(".map-pins"), points: [] };
  });
  const rows = byId("compare-rows");
  let control;
  let right = "after";
  let selected = 0;
  const viewport = atlas.terrain.createViewport(panels.map(panel => panel.frame), draw, {
    controls: atlas.terrain.viewportTools(section, "对照地图", section.querySelector(".compare-plates")),
  });

  function make(tag, value, className) {
    const node = document.createElement(tag);
    if (value !== undefined) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function mapPoint(name, index, status, holder) {
    const point = make("button", String(index + 1), "control-dot");
    point.type = "button";
    point.dataset.status = status;
    point.title = `${name} · ${labels[status]} · ${holder}`;
    point.setAttribute("aria-label", point.title);
    point.addEventListener("click", () => select(index));
    return point;
  }

  function fillPanel(panel, phase) {
    const { date, summary, layers } = control[phase];
    panel.plate.querySelector(".compare-date").textContent = date;
    panel.plate.querySelector(".compare-summary").textContent = summary;
    panel.layers = layers;
    fillLayerEvidence(panel.plate.querySelector(".layer-evidence"), layers);
    panel.points = control.sites.map((site, index) => {
      const { status, holder } = site[phase] || unknown;
      return mapPoint(site.name, index, status, holder);
    });
    panel.pins.replaceChildren(...panel.points);
  }

  function fillLayerEvidence(section, layers) {
    section.replaceChildren();
    section.hidden = !layers;
    if (!layers) return;
    const keys = make("ul", undefined, "layer-keys");
    for (const feature of [...(layers.areas || []), ...(layers.lines || [])]) {
      const item = make("li");
      const swatch = make("i", undefined, feature.paths ? "layer-swatch line" : "layer-swatch");
      swatch.style.setProperty("--layer", feature.color);
      swatch.setAttribute("aria-hidden", "true");
      item.append(swatch, make("span", feature.label));
      keys.append(item);
    }
    const sources = make("ul", undefined, "layer-sources");
    for (const [label, url] of layers.sources) {
      const item = make("li");
      const link = make("a", label);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener";
      item.append(link);
      sources.append(item);
    }
    section.append(make("strong", layers.title), keys, make("p", layers.note), sources);
  }

  function fillRows() {
    rows.replaceChildren(...control.sites.map((site, index) => {
      const row = make("tr");
      const head = make("th");
      head.scope = "row";
      const name = make("button", `${index + 1}. ${site.name}`, "control-site");
      name.type = "button";
      name.addEventListener("click", () => select(index, true));
      head.append(name);
      row.append(head);
      for (const phase of ["before", right]) {
        const { status, holder } = site[phase] || unknown;
        const cell = make("td");
        const badge = make("span", labels[status], "control-badge");
        badge.dataset.status = status;
        cell.append(badge, make("span", holder, "control-holder"));
        row.append(cell);
      }
      return row;
    }));
  }

  function select(index, locate = false) {
    selected = index;
    for (const panel of panels) panel.points.forEach((point, i) => point.setAttribute("aria-pressed", i === index));
    [...rows.children].forEach((row, i) => row.querySelector("button").setAttribute("aria-pressed", i === index));
    if (locate && panels.every(panel => panel.points[index].hidden)) {
      const { lon, lat } = control.sites[index];
      viewport.focus(lon, lat);
    }
  }

  function drawLayers(context, projection, layers) {
    if (!layers) return;
    function trace(paths, closed) {
      context.beginPath();
      for (const path of paths) {
        context.moveTo(...projection.xy(path[0]));
        for (let index = 1; index < path.length; index++) context.lineTo(...projection.xy(path[index]));
        if (closed) context.closePath();
      }
    }
    context.save();
    context.lineJoin = "round";
    for (const { year, id, color } of layers.areas || []) {
      trace(atlas.areaShapes[year][id].rings, true);
      context.fillStyle = context.strokeStyle = color;
      context.globalAlpha = .24;
      context.fill("evenodd");
      context.globalAlpha = .66;
      context.lineWidth = .95;
      context.stroke();
    }
    context.globalAlpha = 1;
    for (const { paths, color, waypoints } of layers.lines || []) {
      trace(paths, false);
      context.setLineDash([]);
      context.lineWidth = 4;
      context.strokeStyle = "#fffaed";
      context.stroke();
      context.setLineDash([5, 2.7]);
      context.lineWidth = 2.2;
      context.strokeStyle = color;
      context.stroke();
      if (waypoints) {
        context.setLineDash([]);
        context.lineWidth = 1;
        context.fillStyle = "#fffaed";
        for (const coords of paths.flat()) {
          context.beginPath();
          context.arc(...projection.xy(coords), 2.2, 0, 2 * Math.PI);
          context.fill();
          context.stroke();
        }
      }
    }
    context.restore();
  }

  function draw() {
    if (!control || section.hidden) return;
    const width = Math.min(...panels.map(({ frame }) => frame.clientWidth));
    const height = Math.min(...panels.map(({ frame }) => frame.clientHeight));
    if (!width || !height) return;
    const bounds = control.bounds || atlas.terrain.bounds(control.sites);
    const projection = viewport.project(bounds, width, height, { minLon: .30, minLat: .24 });
    for (const panel of panels) {
      const { frame, canvas } = panel;
      const frameWidth = frame.clientWidth;
      const left = (frameWidth - width) / 2;
      const top = (frame.clientHeight - height) / 2;
      const shifted = {
        ...projection, xy: coords => {
          const [x, y] = projection.xy(coords);
          return [x + left, y + top];
        }
      };
      atlas.terrain.draw(canvas, frameWidth, frame.clientHeight, shifted, context => drawLayers(context, shifted, panel.layers));
      const anchors = control.sites.map(({ lon, lat }) => shifted.xy([lon, lat]));
      atlas.terrain.positionPins(canvas, frameWidth, frame.clientHeight, panel.points, anchors);
    }
  }

  function setRight(phase) {
    right = phase;
    const isAfter = right === "after";
    const label = control[right].label || (isAfter ? "战后" : "战中");
    byId("compare-after").setAttribute("aria-pressed", isAfter);
    byId("compare-during").setAttribute("aria-pressed", !isAfter);
    byId("compare-right-label").textContent = label;
    byId("compare-column").textContent = label;
    fillPanel(panels[1], right);
    panels[1].frame.setAttribute("aria-label", `${label}地点图`);
    fillRows();
    select(selected);
    draw();
  }

  byId("compare-after").addEventListener("click", () => setRight("after"));
  byId("compare-during").addEventListener("click", () => setRight("during"));
  const observer = new ResizeObserver(draw);
  for (const { frame } of panels) observer.observe(frame);
  atlas.terrain.whenReady(draw);
  atlas.drawComparison = draw;

  atlas.setComparison = data => {
    control = data;
    if (!control) return;
    viewport.reset();
    selected = 0;
    byId("compare-toolbar").hidden = !control.during;
    byId("compare-after").textContent = control.after.label || "战后";
    byId("compare-during").textContent = control.during?.label || "战中";
    byId("compare-note").textContent = control.note;
    const label = control.before.label || "战前";
    byId("compare-left-label").textContent = label;
    byId("compare-left-column").textContent = label;
    panels[0].frame.setAttribute("aria-label", `${label}地点图`);
    fillPanel(panels[0], "before");
    setRight("after");
  };
})();
