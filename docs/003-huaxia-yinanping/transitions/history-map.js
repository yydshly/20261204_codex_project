(() => {
  const stories = new Map([
    ...(window.governanceMapEarly ?? []),
    ...(window.governanceMapMiddle ?? []),
    ...(window.governanceMapLate ?? [])
  ].map((story) => [story.year, story]));
  const mapYears = Array.from(stories.keys()).sort((a, b) => a - b);

  const layers = {
    areas: '控制核心区',
    seat: '都城与割据',
    occupation: '占领与易手',
    front: '对敌与对峙',
    politics: '政治与治理',
    economy: '经济与补给'
  };
  const areaColors = ['#66774b', '#ac7044', '#777394', '#448b86', '#a66575', '#616f9d', '#967e3b', '#876e65'];
  const ns = 'http://www.w3.org/2000/svg';

  function element(parent, tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    parent.append(node);
    return node;
  }

  function shape(parent, tag, attributes) {
    const node = document.createElementNS(ns, tag);
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    parent.append(node);
    return node;
  }

  function button(parent, className, label) {
    const node = element(parent, 'button', className, label);
    node.type = 'button';
    node.setAttribute('aria-pressed', 'false');
    return node;
  }

  const yearText = (year) => year < 0 ? `前${-year}年` : `${year}年`;

  function projection([west, south, east, north], width, height) {
    const centerLon = (west + east) / 2;
    const centerLat = (south + north) / 2;
    const ratio = Math.cos(centerLat * Math.PI / 180);
    const yScale = Math.min((width - 44) / ((east - west) * ratio), (height - 44) / (north - south));
    const xScale = ratio * yScale;
    return {
      xy: ([lon, lat]) => [width / 2 + (lon - centerLon) * xScale, height / 2 - (lat - centerLat) * yScale],
      xScale,
      yScale
    };
  }

  function markerPositions(markers, xy, width, height) {
    const positions = [];
    // Dense city clusters get short leader lines to their true locations.
    // Stable positions preserve the key when a layer or event is toggled.
    for (const marker of markers) {
      const [x, y] = xy(marker.coordinates);
      const candidates = [[x, y]];
      for (const radius of [29, 51, 76, 104]) {
        for (let angle = 0; angle < 8; angle++) {
          const radian = angle * Math.PI / 4;
          candidates.push([x + radius * Math.cos(radian), y + radius * Math.sin(radian)]);
        }
      }
      const free = candidates.find(([px, py]) =>
        px >= 18 && py >= 18 && px < width - 18 && py < height - 18 &&
        !(px > width - 52 && py < 33) && !(px < 105 && py > height - 31) &&
        positions.every(({ px: ox, py: oy }) => Math.hypot(px - ox, py - oy) >= 29));
      const [px, py] = free ?? [x, y];
      positions.push({ x, y, px, py });
    }
    return positions;
  }

  function placeLabels(views, positions, width, height) {
    const boxes = positions.map(({ px, py }) => [px - 16, py - 16, px + 16, py + 16]);
    boxes.push([width - 49, 0, width, 34], [0, height - 29, 103, height]);
    const priority = ['seat', 'occupation', 'front', 'politics', 'economy'];
    const order = views.map((_, index) => index).sort((a, b) =>
      priority.indexOf(views[a].marker.kind) - priority.indexOf(views[b].marker.kind));
    const named = new Set();
    for (const index of order) {
      const view = views[index];
      const { px, py } = positions[index];
      const name = view.mapLabel.textContent;
      const labelWidth = Array.from(name).length * 13 + 4;
      const candidates = [
        [px + 17, py - 8],
        [px - labelWidth - 17, py - 8],
        [px - labelWidth / 2, py + 16],
        [px - labelWidth / 2, py - 32]
      ];
      const position = name && !named.has(name) && candidates.find(([x, y]) =>
        x >= 4 && y >= 4 && x + labelWidth <= width - 4 && y + 16 <= height - 4 &&
        !boxes.some(([left, top, right, bottom]) =>
          x < right && x + labelWidth > left && y < bottom && y + 16 > top));
      view.labelPlaced = Boolean(position);
      if (position) {
        const [x, y] = position;
        view.mapLabel.setAttribute('x', x + 2);
        view.mapLabel.setAttribute('y', y + 12);
        boxes.push([x, y, x + labelWidth, y + 16]);
        named.add(name);
      }
    }
  }

  function renderTerritoryContext(root, chapterId) {
    const chapter = window.TERRITORY_CHAPTERS.find(({ id }) => id === chapterId);
    if (!chapter) return;
    const atlasChapter = { ...chapter, assetBase: '../geography/' };
    const details = element(root, 'details', 'map-context');
    element(details, 'summary', '', '对照其他时点的疆域轮廓');
    element(details, 'p', '', '图志按下方标出的时点绘制。对照都城、关口和江河，找出这一年变化前后的位置。');
    const options = element(details, 'div', 'map-filters');
    options.setAttribute('role', 'group');
    options.setAttribute('aria-label', '疆域图年份');
    const plate = element(details, 'div', 'map-context-plate');
    const svg = shape(plate, 'svg', {});
    const legend = element(details, 'div', 'map-context-legend');
    const caption = element(details, 'p');
    const note = element(details, 'p', 'map-context-note', chapter.limits);
    note.append(' ');
    element(note, 'a', '', '完整疆域图志与出处 →').href = `../geography/index.html#chapter/${chapterId}`;
    const controls = chapter.maps.map((map) => button(options, 'map-context-option', map.label));
    const draw = (index) => {
      controls.forEach((control, ii) => control.setAttribute('aria-pressed', String(ii === index)));
      caption.textContent = chapter.maps[index].description;
      window.drawTerritoryMap(atlasChapter, index, svg, legend);
    };
    controls.forEach((control, index) => control.addEventListener('click', () => draw(index)));
    details.addEventListener('toggle', () => {
      if (details.open && !controls.some((control) => control.getAttribute('aria-pressed') === 'true')) draw(0);
    });
  }

  window.renderGovernanceMap = (year, root, chapterId) => {
    const story = stories.get(year);
    if (!story) return;
    root.hidden = false;
    root.classList.add('year-history-map');
    const yearLabel = yearText(year);
    element(root, 'h3', 'map-heading', `${yearLabel} · ${story.title}`).tabIndex = -1;
    element(root, 'p', 'map-scope', story.scope);

    const filters = element(root, 'div', 'map-filters');
    filters.setAttribute('role', 'group');
    filters.setAttribute('aria-label', '地图图层');
    const layerButtons = new Map(Object.entries(layers).map(([kind, label]) => {
      const control = button(filters, 'map-filter', '');
      control.dataset.kind = kind;
      element(control, 'span', 'map-layer-symbol').setAttribute('aria-hidden', 'true');
      element(control, 'span', '', label);
      return [kind, control];
    }));

    const layout = element(root, 'div', 'map-layout');
    const visual = element(layout, 'div', 'map-visual');
    const frame = element(visual, 'div', 'map-frame');
    const svg = shape(frame, 'svg', { class: 'map-base', role: 'img', 'aria-labelledby': 'year-map-title year-map-description' });
    shape(svg, 'title', { id: 'year-map-title' }).textContent = `${yearLabel} ${story.title}`;
    shape(svg, 'desc', { id: 'year-map-description' }).textContent = '浅色椭圆指示控制核心区。编号点可用图下的地点索引选择。';
    const terrain = shape(svg, 'image', { href: '../geography/territory-asia.webp', preserveAspectRatio: 'none' });
    const areaLayer = shape(svg, 'g', { class: 'map-areas' });
    const ellipses = story.areas.map((area, index) => shape(areaLayer, 'ellipse', {
      stroke: areaColors[index % areaColors.length],
      fill: areaColors[index % areaColors.length]
    }));
    const defs = shape(svg, 'defs', {});
    const arrow = shape(defs, 'marker', { id: 'year-map-arrow', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 5, markerHeight: 5, orient: 'auto' });
    shape(arrow, 'path', { d: 'M0 0L10 5L0 10Z', fill: 'context-stroke' });
    const routeLayer = shape(svg, 'g', { class: 'map-routes' });
    const leaders = shape(svg, 'g', { class: 'map-leaders' });
    const labels = shape(svg, 'g', { class: 'map-labels', 'aria-hidden': 'true' });
    const scale = shape(svg, 'g', { class: 'map-scale', 'aria-hidden': 'true' });
    const scaleBg = shape(scale, 'rect', { x: 0, y: 0, height: 19, rx: 2 });
    const scaleLine = shape(scale, 'path', {});
    const scaleText = shape(scale, 'text', { x: 5, y: 11 });
    const north = element(frame, 'span', 'map-north', '↑ 北');
    north.setAttribute('aria-hidden', 'true');

    const detail = element(visual, 'div', 'map-selection');
    detail.setAttribute('aria-live', 'polite');
    const detailTitle = element(detail, 'strong');
    const detailText = element(detail, 'span');
    const key = element(visual, 'ol', 'map-key');
    key.setAttribute('aria-label', '地图地点索引');

    const markerViews = story.markers.map((marker, index) => {
      const pin = button(frame, 'map-pin', String(index + 1));
      pin.dataset.kind = marker.kind;
      pin.setAttribute('aria-label', `${index + 1} ${marker.name}，${layers[marker.kind]}`);
      const item = element(key, 'li');
      const itemButton = button(item, 'map-key-button', '');
      itemButton.dataset.kind = marker.kind;
      element(itemButton, 'span', 'map-number', String(index + 1));
      element(itemButton, 'span', '', marker.name);
      const leader = shape(leaders, 'line', {});
      const anchor = shape(leaders, 'circle', { r: 1.8 });
      const mapLabel = shape(labels, 'text', {});
      mapLabel.textContent = marker.name.split(/\s*·|[（(]/, 1)[0].trim();
      const path = marker.via?.length ? shape(routeLayer, 'polyline', {
        'data-kind': marker.kind, 'marker-end': 'url(#year-map-arrow)'
      }) : null;
      return { marker, pin, item, itemButton, leader, anchor, path, mapLabel, labelPlaced: false, moved: false };
    });

    const caption = element(visual, 'div', 'map-caption');
    const areaKey = element(caption, 'ul', 'map-area-key');
    areaKey.setAttribute('aria-label', '控制核心区图例');
    story.areas.forEach((area, index) => {
      const item = element(areaKey, 'li', '', area.name);
      item.style.setProperty('--area-color', areaColors[index % areaColors.length]);
    });
    element(caption, 'p', '', '浅色虚线圈示意所标时段的控制核心。箭线连接行军或补给的主要节点，海岸和地形使用现代底图。');

    const chronology = element(layout, 'div', 'map-chronology');
    element(chronology, 'h4', '', '重大事件与施政结果');
    const eventList = element(chronology, 'ol', 'map-events');
    const eventViews = story.events.map((event) => {
      const item = element(eventList, 'li');
      const control = button(item, 'map-event', '');
      const heading = element(control, 'span', 'map-event-heading');
      element(heading, 'span', 'map-event-date', event.date);
      element(heading, 'strong', '', event.title);
      element(control, 'span', 'map-event-text', event.text);
      return { event, control };
    });

    const sources = element(root, 'details', 'map-sources');
    element(sources, 'summary', '', '地图依据与史料');
    for (const area of story.areas) {
      const row = element(sources, 'p');
      element(row, 'strong', '', area.name);
      row.append(` · ${area.note}`);
    }
    const sourceList = element(sources, 'ul');
    for (const source of story.sources) {
      const link = element(element(sourceList, 'li'), 'a', '', source.label);
      link.href = source.href;
    }
    element(element(sourceList, 'li'), 'a', '', '地形底图 · Natural Earth').href = 'https://www.naturalearthdata.com/';
    if (chapterId) renderTerritoryContext(root, chapterId);
    const navigation = element(root, 'nav', 'map-navigation');
    navigation.setAttribute('aria-label', '沿时间线读地图');
    const index = mapYears.indexOf(year);
    const previous = mapYears[index - 1];
    const next = mapYears[index + 1];
    if (previous) element(navigation, 'a', '', `← ${yearText(previous)}地图`).href = `#map-${previous}`;
    if (next) element(navigation, 'a', '', `${yearText(next)}地图 →`).href = `#map-${next}`;

    const visible = new Set(layerButtons.keys());
    let selectedMarker = null;
    let selectedEvent = null;

    function update() {
      for (const [kind, control] of layerButtons) control.setAttribute('aria-pressed', String(visible.has(kind)));
      areaKey.hidden = !visible.has('areas');
      areaLayer.style.display = visible.has('areas') ? '' : 'none';

      const highlighted = selectedEvent?.markers ?? (selectedMarker ? [selectedMarker.id] : []);
      for (const view of markerViews) {
        const { marker, pin, item, itemButton, leader, anchor, path, mapLabel, labelPlaced, moved } = view;
        const show = visible.has(marker.kind);
        const selected = highlighted.includes(marker.id);
        pin.hidden = item.hidden = !show;
        leader.style.display = anchor.style.display = show && moved ? '' : 'none';
        mapLabel.style.display = show && labelPlaced ? '' : 'none';
        if (path) path.style.display = show ? '' : 'none';
        pin.classList.toggle('map-pin-dim', highlighted.length > 0 && !selected);
        pin.setAttribute('aria-pressed', String(selected));
        itemButton.setAttribute('aria-pressed', String(selected));
      }
      for (const { event, control } of eventViews) control.setAttribute('aria-pressed', String(event === selectedEvent));

      if (selectedMarker) {
        detailTitle.textContent = `${selectedMarker.name} · ${selectedMarker.date} · ${selectedMarker.polity}`;
        detailText.textContent = selectedMarker.text;
      } else if (selectedEvent) {
        detailTitle.textContent = selectedEvent.title;
        const places = story.markers.filter(({ id }) => highlighted.includes(id)).map(({ name }) => name).join('、');
        detailText.textContent = `${places}。 ${selectedEvent.text}`;
      } else {
        detailTitle.textContent = '查看此地如何变化';
        detailText.textContent = '点地图编号或地点名，读此地的史事。点事件，定位有关地点。';
      }
    }

    for (const [kind, control] of layerButtons) {
      control.addEventListener('click', () => {
        if (visible.delete(kind)) {
          if (selectedMarker?.kind === kind) selectedMarker = null;
          if (selectedEvent && !story.markers.some(({ id, kind: type }) =>
            visible.has(type) && selectedEvent.markers.includes(id))) selectedEvent = null;
        } else {
          visible.add(kind);
        }
        update();
      });
    }
    for (const { marker, pin, itemButton } of markerViews) {
      const select = () => {
        selectedEvent = null;
        selectedMarker = selectedMarker === marker ? null : marker;
        update();
      };
      pin.addEventListener('click', select);
      itemButton.addEventListener('click', select);
    }
    for (const { event, control } of eventViews) {
      control.addEventListener('click', () => {
        selectedMarker = null;
        selectedEvent = selectedEvent === event ? null : event;
        for (const marker of story.markers) {
          if (selectedEvent?.markers.includes(marker.id)) visible.add(marker.kind);
        }
        update();
      });
    }

    function draw() {
      const { clientWidth: width, clientHeight: height } = frame;
      if (width < 50 || height < 50) return;
      const { xy, xScale, yScale } = projection(story.bounds, width, height);
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      const kmPerPixel = 111.195 / yScale;
      const distance = [20, 50, 100, 200, 500, 1000].findLast((value) => value / kmPerPixel <= 82) ?? 20;
      const length = distance / kmPerPixel;
      scale.setAttribute('transform', `translate(8, ${height - 27})`);
      scaleBg.setAttribute('width', Math.max(56, length + 10));
      scaleLine.setAttribute('d', `M5 12v3h${length}v-3`);
      scaleText.textContent = `${distance} 公里`;
      const [left, top] = xy([-20, 80]);
      const [right, bottom] = xy([180, -5]);
      for (const [name, value] of Object.entries({ x: left, y: top, width: right - left, height: bottom - top })) {
        terrain.setAttribute(name, value);
      }
      story.areas.forEach(({ center, span }, index) => {
        const [cx, cy] = xy(center);
        for (const [name, value] of Object.entries({ cx, cy, rx: span[0] * xScale / 2, ry: span[1] * yScale / 2 })) {
          ellipses[index].setAttribute(name, value);
        }
      });
      const positions = markerPositions(story.markers, xy, width, height);
      positions.forEach(({ x, y, px, py }, index) => {
        const view = markerViews[index];
        view.pin.style.left = `${px}px`;
        view.pin.style.top = `${py}px`;
        view.moved = px !== x || py !== y;
        view.leader.setAttribute('x1', x);
        view.leader.setAttribute('y1', y);
        view.leader.setAttribute('x2', px);
        view.leader.setAttribute('y2', py);
        view.anchor.setAttribute('cx', x);
        view.anchor.setAttribute('cy', y);
        if (view.path) {
          const { via, coordinates } = view.marker;
          const last = via[via.length - 1];
          const route = last[0] === coordinates[0] && last[1] === coordinates[1] ? via : [...via, coordinates];
          view.path.setAttribute('points', route.map(xy).map((point) => point.join(',')).join(' '));
        }
      });
      placeLabels(markerViews, positions, width, height);
      update();
    }

    const resize = new ResizeObserver(() => {
      if (root.isConnected) draw();
      else resize.disconnect();
    });
    resize.observe(frame);
    update();
  };
})();
