(() => {
  const byId = id => document.getElementById(id);
  const frame = byId("theater-frame");
  const canvas = byId("map-base");
  const pins = byId("map-pins");
  const options = byId("place-options");
  const image = new Image();
  const base = [-20, -5, 180, 80];
  const eastAsia = [72, 15, 141, 56];
  const grids = [.05, .1, .25, .5, 1, 2, 5, 10, 15];
  const scales = [1, 2, 5, 10, 25, 50, 100, 200, 300, 500, 750, 1000, 1500, 2000];
  const tools = byId("theater-frame").querySelector(".map-tools");
  let places = [];
  let markers = [];
  let choices = [];
  let selected = 0;
  let overview = false;

  function bounds(points, wide = false) {
    const lons = points.map(point => point.lon);
    const lats = points.map(point => point.lat);
    if (wide) {
      lons.push(eastAsia[0], eastAsia[2]);
      lats.push(eastAsia[1], eastAsia[3]);
    }
    return [Math.min(...lons), Math.min(...lats), Math.max(...lons), Math.max(...lats)];
  }

  function project([west, south, east, north], width, height, { focus, zoom = 1, minLon = 5, minLat = 3.6 } = {}) {
    const middleLat = (south + north) / 2;
    const [lon, lat] = focus || [(west + east) / 2, middleLat];
    const cos = Math.cos(middleLat * Math.PI / 180);
    const margin = Math.min(width, height) * .16;
    const yScale = Math.min((width - margin * 2) / (Math.max(minLon, east - west) * cos), (height - margin * 2) / Math.max(minLat, north - south)) * zoom;
    const xScale = yScale * cos;
    return { lon, lat, xScale, yScale, xy: ([x, y]) => [width / 2 + (x - lon) * xScale, height / 2 - (y - lat) * yScale] };
  }

  function viewportTools(container, label, before = null) {
    const group = document.createElement("div");
    group.className = "map-tools map-tools-inline";
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", `${label}范围`);
    function button(text, title) {
      const control = document.createElement("button");
      control.type = "button";
      control.textContent = text;
      control.setAttribute("aria-label", title);
      control.title = title;
      group.append(control);
      return control;
    }
    const controls = {
      zoomIn: button("+", `放大${label}`),
      zoomOut: button("−", `缩小${label}`),
      restore: button("⌖", `恢复${label}初始范围`),
    };
    container.insertBefore(group, before);
    return controls;
  }

  function createViewport(frames, draw, { controls = {} } = {}) {
    const minZoom = .65;
    const maxZoom = 8;
    const buttonStep = 1.5;
    const { zoomIn, zoomOut, restore } = controls;
    let zoom = 1;
    let focus;
    let projection;
    let renderedZoom = 1;
    let paint = 0;

    function update() {
      if (zoomIn) zoomIn.disabled = zoom >= maxZoom;
      if (zoomOut) zoomOut.disabled = zoom <= minZoom;
      if (paint) return;
      paint = requestAnimationFrame(() => {
        paint = 0;
        draw();
      });
    }

    function clamp(value, minimum, maximum) {
      return Math.max(minimum, Math.min(maximum, value));
    }

    function moveTo(lon, lat) {
      focus = [clamp(lon, base[0], base[2]), clamp(lat, base[1], base[3])];
      update();
    }

    function reset() {
      focus = undefined;
      zoom = 1;
      update();
    }

    function offsetCenter(dx, dy) {
      const [lon, lat] = focus || [projection.lon, projection.lat];
      const ratio = renderedZoom / zoom;
      return [lon + dx / projection.xScale * ratio, lat - dy / projection.yScale * ratio];
    }

    function pan(dx, dy) {
      if (projection) moveTo(...offsetCenter(-dx, -dy));
    }

    function scale(factor, x = 0, y = 0) {
      if (!projection) return false;
      const nextZoom = clamp(zoom * factor, minZoom, maxZoom);
      if (nextZoom === zoom) return false;
      const offset = 1 - zoom / nextZoom;
      const nextCenter = offsetCenter(x * offset, y * offset);
      zoom = nextZoom;
      moveTo(...nextCenter);
      return true;
    }

    for (const frame of frames) {
      frame.tabIndex = 0;
      frame.classList.add("map-pan-zoom");
      frame.addEventListener("wheel", event => {
        if (event.ctrlKey || event.metaKey || !event.deltaY) return;
        const size = frame.getBoundingClientRect();
        const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? size.height : 1;
        const factor = Math.exp(-clamp(event.deltaY * unit, -220, 220) / 380);
        if (scale(factor, event.clientX - size.left - size.width / 2, event.clientY - size.top - size.height / 2)) event.preventDefault();
      }, { passive: false });

      const pointers = new Map();
      let dragging = false;

      function beginDrag() {
        if (dragging) return;
        dragging = true;
        for (const id of pointers.keys()) frame.setPointerCapture(id);
        frame.dataset.dragging = "";
      }

      frame.addEventListener("pointerdown", event => {
        if (event.button !== 0 || event.target.closest(".map-tools") || pointers.size >= 2) return;
        if (pointers.size && (event.pointerType !== "touch" || [...pointers.values()][0].type !== "touch")) return;
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY, type: event.pointerType });
        if (pointers.size === 2) {
          beginDrag();
          if (!frame.hasPointerCapture(event.pointerId)) frame.setPointerCapture(event.pointerId);
        }
      });
      frame.addEventListener("pointermove", event => {
        const start = pointers.get(event.pointerId);
        if (!start) return;
        const dx = event.clientX - start.x;
        const dy = event.clientY - start.y;
        // A small movement still counts as a click on a point.
        if (!dragging && Math.hypot(dx, dy) < 5) return;
        beginDrag();
        const other = [...pointers.entries()].find(([id]) => id !== event.pointerId)?.[1];
        if (other) {
          const rect = frame.getBoundingClientRect();
          const oldDistance = Math.hypot(start.x - other.x, start.y - other.y);
          const newDistance = Math.hypot(event.clientX - other.x, event.clientY - other.y);
          pan(dx / 2, dy / 2);
          if (oldDistance > 0 && newDistance > 0) scale(newDistance / oldDistance,
            (event.clientX + other.x) / 2 - rect.left - rect.width / 2,
            (event.clientY + other.y) / 2 - rect.top - rect.height / 2);
        } else {
          pan(dx, dy);
        }
        start.x = event.clientX;
        start.y = event.clientY;
      });
      function endDrag(event) {
        if (event.type === "pointerleave" && dragging) return;
        if (event.type === "lostpointercapture" && (event.target !== frame || frame.hasPointerCapture(event.pointerId))) return;
        pointers.delete(event.pointerId);
        if (!pointers.size) {
          dragging = false;
          delete frame.dataset.dragging;
        }
      }
      for (const event of ["pointerup", "pointercancel", "pointerleave", "lostpointercapture"]) {
        frame.addEventListener(event, endDrag);
      }

      frame.addEventListener("keydown", event => {
        if (event.target !== frame || event.ctrlKey || event.metaKey || event.altKey) return;
        const step = 42;
        switch (event.key) {
          case "ArrowLeft": pan(step, 0); break;
          case "ArrowRight": pan(-step, 0); break;
          case "ArrowUp": pan(0, step); break;
          case "ArrowDown": pan(0, -step); break;
          case "+": case "=": scale(buttonStep); break;
          case "-": case "−": scale(1 / buttonStep); break;
          case "Home": reset(); break;
          default: return;
        }
        event.preventDefault();
      });
    }

    zoomIn?.addEventListener("click", () => scale(buttonStep));
    zoomOut?.addEventListener("click", () => scale(1 / buttonStep));
    restore?.addEventListener("click", reset);
    return {
      project(area, width, height, options = {}) {
        projection = project(area, width, height, { ...options, focus, zoom });
        renderedZoom = zoom;
        return projection;
      },
      focus: moveTo,
      reset,
    };
  }

  function drawGrid(context, width, height, projection) {
    const { lon, lat, xScale, yScale, xy } = projection;
    const step = grids.find(value => value * xScale >= 62) || grids.at(-1);
    const west = lon - width / (2 * xScale);
    const north = lat + height / (2 * yScale);
    context.strokeStyle = "#49675344";
    context.fillStyle = "#36574e";
    context.font = "10px Georgia, serif";
    context.setLineDash([2, 4]);
    context.beginPath();
    for (let value = Math.ceil(west / step) * step; ; value += step) {
      const [x] = xy([value, lat]);
      if (x >= width) break;
      context.moveTo(x, 0);
      context.lineTo(x, height);
      if (x > 30 && x < width - 59) context.fillText(`${Number(Math.abs(value).toFixed(2))}°${value < 0 ? "W" : "E"}`, x + 3, 13);
    }
    for (let value = Math.floor(north / step) * step; ; value -= step) {
      const [, y] = xy([lon, value]);
      if (y >= height) break;
      context.moveTo(0, y);
      context.lineTo(width, y);
      if (y > 64 && y < height - 34) context.fillText(`${Number(Math.abs(value).toFixed(2))}°${value < 0 ? "S" : "N"}`, 4, y - 3);
    }
    context.stroke();
    context.setLineDash([]);
  }

  function drawScale(context, height, { yScale }) {
    const distance = scales.reduce((best, value) => Math.abs(value * yScale / 111.195 - 63) < Math.abs(best * yScale / 111.195 - 63) ? value : best);
    const length = distance * yScale / 111.195;
    context.fillStyle = "#fff9eadf";
    context.fillRect(10, height - 33, Math.max(58, length + 13), 23);
    context.fillStyle = "#2f4d43";
    context.font = "11px Georgia, serif";
    context.fillText(`${distance} km`, 16, height - 22);
    context.strokeStyle = "#2f4d43";
    context.beginPath();
    context.moveTo(16, height - 20);
    context.lineTo(16, height - 15);
    context.lineTo(16 + length, height - 15);
    context.lineTo(16 + length, height - 20);
    context.stroke();
    context.fillText("N", 14, 24);
    context.beginPath();
    context.moveTo(18, 28);
    context.lineTo(13, 44);
    context.lineTo(18, 41);
    context.lineTo(23, 44);
    context.closePath();
    context.fill();
  }

  function placePins(width, height, xy) {
    const active = [];
    const used = [[0, 0, 30, 51], [width - 56, 0, width, tools.offsetHeight + 22], [0, height - 35, 125, height]];
    places.forEach((place, i) => {
      const [x, y] = xy([place.lon, place.lat]);
      const marker = markers[i];
      marker.hidden = x < 12 || x > width - 12 || y < 12 || y > height - 12;
      marker.style.left = `${x}px`;
      marker.style.top = `${y}px`;
      if (!marker.hidden) {
        used.push([x - 9, y - 9, x + 9, y + 9]);
        active.push({ marker, x, y, i });
      }
    });
    active.sort((a, b) => Number(b.i === selected) - Number(a.i === selected));
    for (const { marker, x, y } of active) {
      const label = marker.firstChild;
      label.hidden = false;
      const w = label.offsetWidth;
      const h = label.offsetHeight;
      const offsets = [[11, -h / 2], [-11 - w, -h / 2], [-w / 2, -11 - h], [-w / 2, 11], [10, 10], [-10 - w, 10]];
      const offset = offsets.find(([dx, dy]) => {
        const [left, top, right, bottom] = [x + dx, y + dy, x + dx + w, y + dy + h];
        return left >= 3 && top >= 3 && right <= width - 3 && bottom <= height - 3 &&
          used.every(([a, b, c, d]) => right <= a || bottom <= b || left >= c || top >= d);
      });
      label.hidden = !offset;
      if (offset) {
        const [dx, dy] = offset;
        label.style.left = `${14 + dx}px`;
        label.style.top = `${14 + dy}px`;
        used.push([x + dx, y + dy, x + dx + w, y + dy + h]);
      }
    }
  }

  function drawTerrain(target, width, height, projection, drawOverlay) {
    const context = target.getContext("2d");
    if (!context) return;
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    target.width = Math.round(width * ratio);
    target.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.fillStyle = "#b7cdc9";
    context.fillRect(0, 0, width, height);
    if (image.naturalWidth) {
      const [x, y] = projection.xy([base[0], base[3]]);
      const [right, bottom] = projection.xy([base[2], base[1]]);
      context.drawImage(image, x, y, right - x, bottom - y);
    }
    drawOverlay?.(context);
    drawGrid(context, width, height, projection);
    drawScale(context, height, projection);
  }

  function positionPins(canvas, width, height, points, anchors) {
    const used = [];
    const offsets = [[0, 0], [30, 0], [-30, 0], [0, 30], [0, -30], [25, 25], [-25, -25], [25, -25], [-25, 25], [48, 0], [-48, 0]];
    const context = canvas.getContext("2d");
    anchors.forEach(([x, y], index) => {
      const pin = points[index];
      pin.hidden = x < 0 || y < 0 || x > width || y > height;
      if (pin.hidden) return;
      const candidate = offsets.map(([dx, dy]) => [x + dx, y + dy]).find(([left, top]) =>
        left >= 14 && top >= 14 && left <= width - 14 && top <= height - 14 &&
        used.every(([px, py]) => Math.hypot(px - left, py - top) >= 28));
      const [left, top] = candidate || [x, y];
      used.push([left, top]);
      pin.style.left = `${left}px`;
      pin.style.top = `${top}px`;
      if (context && (left !== x || top !== y)) {
        context.strokeStyle = "#354c45";
        context.fillStyle = "#354c45";
        context.beginPath();
        context.moveTo(left, top);
        context.lineTo(x, y);
        context.stroke();
        context.beginPath();
        context.arc(x, y, 2.5, 0, 2 * Math.PI);
        context.fill();
      }
    });
  }

  function draw() {
    const width = frame.clientWidth;
    const height = frame.clientHeight;
    if (!width || !height || !places.length) return;
    const projection = viewport.project(bounds(places, overview), width, height);
    drawTerrain(canvas, width, height, projection);
    placePins(width, height, projection.xy);
  }

  function select(index) {
    selected = index;
    const point = places[index];
    byId("place-title").textContent = point.name;
    byId("place-note").textContent = point.note;
    [markers, choices].forEach(list => list.forEach((button, i) => button.setAttribute("aria-pressed", i === index)));
    if (markers[index].hidden) viewport.focus(point.lon, point.lat);
    else draw();
  }

  function reset(wide = false) {
    overview = wide;
    byId("map-overview").setAttribute("aria-pressed", overview);
    byId("map-overview").textContent = overview ? "返回事件范围" : "东亚全图";
    viewport.reset();
  }

  function locationButton(point, index, marker) {
    const button = document.createElement("button");
    button.type = "button";
    if (marker) {
      button.className = "map-pin";
      button.setAttribute("aria-label", point.name);
      const label = document.createElement("span");
      label.className = "pin-label";
      label.textContent = point.name;
      button.append(label);
    } else {
      button.textContent = point.name;
    }
    button.addEventListener("click", () => select(index));
    return button;
  }

  const viewport = createViewport([frame], draw, {
    controls: { zoomIn: byId("zoom-in"), zoomOut: byId("zoom-out") },
  });
  byId("reset-map").addEventListener("click", () => reset());
  byId("map-overview").addEventListener("click", () => reset(!overview));
  new ResizeObserver(draw).observe(frame);
  image.addEventListener("load", draw);
  image.src = "../geography/territory-asia.webp";

  window.ConflictAtlas.terrain = { bounds, project, draw: drawTerrain, positionPins, createViewport, viewportTools, whenReady: render => image.addEventListener("load", render) };

  window.ConflictAtlas.setPlaces = points => {
    places = points;
    markers = points.map((point, i) => locationButton(point, i, true));
    choices = points.map((point, i) => locationButton(point, i, false));
    pins.replaceChildren(...markers);
    options.replaceChildren(...choices);
    selected = 0;
    reset();
    select(0);
  };
})();
