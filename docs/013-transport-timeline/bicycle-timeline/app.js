(() => {
  'use strict';

  const periods = [
    {id: 'origins', name: '两轮车以前', range: '1800 年以前', note: '从轮、轴和转向的机械条件读起。后世的自行车起源传说另行标明。'},
    {id: 'balance', name: '先学会转向与平衡', range: '1800–1859', note: '脚还在地上。制作者已在尝试怎样坐得稳、转得动、滑得远。'},
    {id: 'pedal', name: '脚踏、大轮与试错', range: '1860–1878', note: '脚离开地面后，前轮要同时转向和驱动。大轮、辐条、刹车和三轮结构随后被拿来试。'},
    {id: 'safety', name: '现代布局成形', range: '1879–1899', note: '后轮链传动让轮径和齿比可以分开选，自行车也开始通过标准零件与批量生产进入日常。'},
    {id: 'refine', name: '可变速、可维修、可量产', range: '1900–1959', note: '车架材料、刹车、花鼓和换挡在不同市场发展，实际使用也推动国产化和规格统一。'},
    {id: 'specialize', name: '整车为用途分化', range: '1960–1989', note: '小轮通勤、折叠、BMX 和山地车，把同一套基础构造变成不同的整车。'},
    {id: 'systems', name: '部件开始成套设计', range: '1990–2009', note: '手变、液压、避震、无内胎和电助力，需要车架与部件按接口协同工作。'},
    {id: 'today', name: '今天的产品组合', range: '2010 年以来', note: '从碎石路、城市共享到载货和电助力，整车继续随使用条件改变。'},
  ];
  const topics = [
    {id: 'frame', name: '车架与转向', keywords: '几何 材料 避震 立管 前叉 车把'},
    {id: 'drive', name: '脚踏与传动', keywords: '齿比 变速 链条 曲柄 飞轮 花鼓 齿盘'},
    {id: 'wheels', name: '轮组与轮胎', keywords: '轮子 辐条 轮圈 车胎 无内胎 钢丝'},
    {id: 'brakes', name: '制动', keywords: '刹车 手闸 碟刹 圈刹 拉线'},
    {id: 'types', name: '车型与骑姿', keywords: '双轮 三轮 折叠 货运 运动 赛车'},
    {id: 'industry', name: '制造与普及', keywords: '零件 标准 中国 维修 生产 产业'},
    {id: 'electric', name: '电助力', keywords: '电动 电池 电机 踏力 电门'},
  ];
  const find = (selector) => document.querySelector(selector);
  const normalize = (value) => String(value).normalize('NFKC').toLowerCase();
  const search = find('#search');
  const eraNav = find('#era-nav');
  const topicNav = find('#topic-nav');
  const eventList = find('#events');
  const detail = find('#event-detail');
  const resultCount = find('#result-count');
  const clear = find('#clear-filters');
  const keyFilter = find('#key-filter');
  const mobile = window.matchMedia('(max-width: 950px)');
  const topicsById = new Map(topics.map(topic => [topic.id, topic]));
  const events = [...(window.BIKE_EARLY ?? []), ...(window.BIKE_MIDDLE ?? []), ...(window.BIKE_MODERN ?? [])]
    .sort((a, b) => a.year - b.year)
    .map(event => ({
      ...event,
      searchText: normalize([event.year, event.date, event.title, event.summary, event.problem, event.solution, event.legacy,
        topicsById.get(event.track).name, topicsById.get(event.track).keywords, ...event.sources.map(source => source.label)].join(' ')),
    }));
  const byId = new Map(events.map(event => [event.id, event]));
  const keyNodes = new Set(['hand-tricycle', 'drais', 'front-pedal', 'high-wheel', 'lawson', 'rover', 'dunlop',
    'sturmey-archer', 'derailleur', 'flying-pigeon', 'breezer', 'sti', 'pas', 'tubeless', 'gravel']);
  const rows = new Map();
  let eraFilter = 'all';
  let topicFilter = 'all';
  let keysOnly = false;
  let selectedId = null;
  let visible = [];
  let shownDetail = null;

  function make(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function button(label, className) {
    const node = make('button', className, label);
    node.type = 'button';
    return node;
  }

  function eventLink(event, label) {
    const anchor = make('a', 'event-link', label ?? event.title);
    anchor.href = `#event/${event.id}`;
    return anchor;
  }

  function sourceLink(source) {
    if (!/^https?:\/\//i.test(source.url)) return null;
    const anchor = make('a', 'source-link', source.label);
    anchor.href = source.url;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
  }

  function sourceList(sources) {
    const ul = make('ul', 'reference-list');
    for (const source of sources) {
      const link = sourceLink(source);
      if (link) {
        const row = make('li');
        row.append(link);
        ul.append(row);
      }
    }
    return ul;
  }

  function labeledDetails(entries) {
    const list = make('dl', 'labeled-details');
    for (const [label, prose] of entries) {
      const row = make('div');
      row.append(make('dt', '', label), make('dd', '', prose));
      list.append(row);
    }
    return list;
  }

  function setupFilters() {
    topicNav.replaceChildren(...[{id: 'all', name: '全部主题'}, ...topics].map(topic => {
      const node = button(topic.name, 'topic-filter');
      node.dataset.track = topic.id;
      return node;
    }));
    eraNav.replaceChildren(...[{id: 'all', name: '全部时期'}, ...periods.filter(period => events.some(event => event.era === period.id))].map(period => {
      const node = button(undefined, 'era-filter');
      node.dataset.era = period.id;
      node.append(make('span', 'era-name', period.name));
      if (period.range) node.append(make('span', 'era-range', period.range));
      return node;
    }));
  }

  function eventRow(event) {
    const row = make('li', 'event-row');
    row.id = `event/${event.id}`;
    row.dataset.track = event.track;
    const date = make('span', 'event-date', event.date);
    date.id = `date-${event.id}`;
    const node = button(undefined, 'event-card');
    node.dataset.eventId = event.id;
    const title = make('span', 'event-title', event.title);
    title.id = `title-${event.id}`;
    const summary = make('span', 'event-summary', event.summary);
    summary.id = `summary-${event.id}`;
    node.setAttribute('aria-labelledby', title.id);
    node.setAttribute('aria-describedby', `${date.id} ${summary.id}`);
    const arrow = make('span', 'event-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    node.append(make('span', 'event-topic', topicsById.get(event.track).name), title, summary, arrow);
    row.append(date, node);
    rows.set(event.id, {row, button: node});
    return row;
  }

  function eventDetail(event, inline) {
    const panel = make('div', inline ? 'detail-card inline-detail' : 'detail-card');
    panel.dataset.track = event.track;
    if (inline) panel.id = 'inline-detail';
    const title = make('h3', 'detail-title', event.title);
    title.id = 'active-detail-title';
    title.tabIndex = -1;
    panel.append(
      make('p', 'event-topic', topicsById.get(event.track).name),
      title,
      make('p', 'detail-date', event.date),
      labeledDetails([
        ['要解决什么', event.problem], ['当时怎么做', event.solution], ['后来留下什么', event.legacy],
      ]),
      make('h4', 'reference-title', '史料来源'),
      sourceList(event.sources),
    );
    return panel;
  }

  function renderSelection() {
    eventList.querySelector('.inline-detail')?.remove();
    const selected = rows.has(selectedId) ? byId.get(selectedId) : null;
    const active = mobile.matches ? selected : (selected ?? visible[0]);
    for (const [id, {button: node}] of rows) {
      const on = id === active?.id;
      node.classList.toggle('is-active', on);
      node.removeAttribute(mobile.matches ? 'aria-pressed' : 'aria-expanded');
      node.setAttribute(mobile.matches ? 'aria-expanded' : 'aria-pressed', String(on));
      if (!mobile.matches || on) node.setAttribute('aria-controls', mobile.matches ? 'inline-detail' : 'event-detail');
      else node.removeAttribute('aria-controls');
    }
    detail.hidden = mobile.matches || !active;
    detail.replaceChildren();
    if (active) {
      const panel = eventDetail(active, mobile.matches);
      if (mobile.matches) rows.get(active.id).row.append(panel);
      else {
        detail.append(panel);
        detail.setAttribute('aria-labelledby', 'active-detail-title');
        if (shownDetail !== active.id) detail.scrollTop = 0;
      }
    }
    shownDetail = active?.id ?? null;
  }

  function renderEvents() {
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    visible = events.filter(event => (
      (eraFilter === 'all' || event.era === eraFilter) &&
      (topicFilter === 'all' || event.track === topicFilter) &&
      (!keysOnly || keyNodes.has(event.id)) &&
      terms.every(term => event.searchText.includes(term))
    ));
    const narrowed = eraFilter !== 'all' || topicFilter !== 'all' || keysOnly || terms.length > 0;
    resultCount.textContent = narrowed ? `显示 ${visible.length} / ${events.length} 个节点` : `共 ${events.length} 个节点`;
    clear.hidden = !narrowed;
    keyFilter.setAttribute('aria-pressed', String(keysOnly));
    for (const node of topicNav.children) node.setAttribute('aria-pressed', String(node.dataset.track === topicFilter));
    for (const node of eraNav.children) node.setAttribute('aria-pressed', String(node.dataset.era === eraFilter));

    rows.clear();
    const groups = [];
    for (const period of periods) {
      const page = visible.filter(event => event.era === period.id);
      if (!page.length) continue;
      const group = make('section', 'era-group');
      group.dataset.era = period.id;
      const heading = make('header', 'era-heading');
      const title = make('div', 'era-title-row');
      title.append(make('h3', '', period.name), make('span', 'era-range', period.range));
      heading.append(title, make('p', 'era-note', period.note));
      const list = make('ol', 'era-events');
      list.append(...page.map(eventRow));
      group.append(heading, list);
      groups.push(group);
    }
    if (!groups.length) groups.push(make('p', 'empty-state', events.length ? '没有找到匹配的节点。可以换个关键词或清除筛选。' : '没有读到时间线资料，请检查项目文件是否齐全。'));
    eventList.replaceChildren(...groups);
    if (selectedId && !rows.has(selectedId)) {
      selectedId = null;
      if (eventFromHash()) history.replaceState(null, '', '#timeline');
    }
    renderSelection();
  }

  function eventFromHash(hash = location.hash) {
    return hash.startsWith('#event/') ? byId.get(hash.slice(7)) : null;
  }

  function resetFilters() {
    eraFilter = 'all';
    topicFilter = 'all';
    keysOnly = false;
    search.value = '';
  }

  function reveal(event, {scroll = false, focus = false, record = false} = {}) {
    selectedId = event.id;
    if (!rows.has(event.id)) {
      resetFilters();
      renderEvents();
    } else renderSelection();
    if (record && location.hash !== `#event/${event.id}`) history.pushState(null, '', `#event/${event.id}`);
    if (scroll) rows.get(event.id).row.scrollIntoView({block: 'start'});
    if (focus) find('#active-detail-title')?.focus({preventScroll: true});
  }

  function closeSelection(returnFocus) {
    const card = rows.get(selectedId)?.button;
    selectedId = null;
    if (eventFromHash()) history.replaceState(null, '', '#timeline');
    renderSelection();
    if (returnFocus) card?.focus({preventScroll: true});
  }

  function changeFilter() {
    const resultsWereAbove = resultCount.getBoundingClientRect().top < 0;
    renderEvents();
    if (resultsWereAbove) resultCount.scrollIntoView({block: 'start'});
  }

  function setupTimeline() {
    setupFilters();
    const initial = eventFromHash();
    selectedId = initial?.id ?? null;
    renderEvents();
    if (initial) requestAnimationFrame(() => reveal(initial, {scroll: true}));
    search.addEventListener('input', renderEvents);
    find('#timeline-search').addEventListener('submit', event => event.preventDefault());
    eraNav.addEventListener('click', event => {
      const filter = event.target.closest('button[data-era]');
      if (!filter) return;
      eraFilter = filter.dataset.era;
      changeFilter();
    });
    topicNav.addEventListener('click', event => {
      const filter = event.target.closest('button[data-track]');
      if (!filter) return;
      topicFilter = filter.dataset.track;
      changeFilter();
    });
    keyFilter.addEventListener('click', () => {
      keysOnly = !keysOnly;
      changeFilter();
    });
    clear.addEventListener('click', () => {
      resetFilters();
      renderEvents();
      search.focus();
    });
    eventList.addEventListener('click', event => {
      const node = event.target.closest('.event-card');
      if (!node) return;
      if (mobile.matches && node.dataset.eventId === selectedId) closeSelection(false);
      else reveal(byId.get(node.dataset.eventId), {scroll: mobile.matches, focus: event.detail === 0, record: true});
    });
    document.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#event/"]');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const linked = eventFromHash(link.getAttribute('href'));
      if (!linked) return;
      event.preventDefault();
      reveal(linked, {scroll: true, focus: true, record: true});
    });
    document.addEventListener('keydown', event => {
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.closest('input, textarea, [contenteditable]')) {
        event.preventDefault();
        search.focus();
      }
      if (event.key === 'Escape' && selectedId && event.target.closest('.detail-card, .event-card')) {
        event.preventDefault();
        closeSelection(true);
      }
    });
    window.addEventListener('hashchange', () => {
      const event = eventFromHash();
      if (event) reveal(event, {scroll: true});
      else if (selectedId) {
        selectedId = null;
        renderSelection();
      }
    });
    mobile.addEventListener('change', renderSelection);
  }

  function setupGuides() {
    const tabs = find('#part-tabs');
    const view = find('#part-view');
    const guides = window.BIKE_PART_GUIDES ?? [];
    const tabNodes = guides.map(guide => {
      const node = button(guide.name, 'part-tab');
      node.dataset.track = guide.id;
      node.setAttribute('aria-controls', 'part-view');
      return node;
    });
    tabs.replaceChildren(...tabNodes);

    function show(index) {
      const guide = guides[index];
      for (const [i, node] of tabNodes.entries()) node.setAttribute('aria-pressed', String(i === index));
      view.dataset.track = guide.id;
      const trail = make('ol', 'milestone-trail');
      for (const event of guide.events.map(id => byId.get(id)).filter(Boolean).sort((a, b) => a.year - b.year)) {
        const step = make('li');
        step.append(make('span', 'milestone-date', event.date), eventLink(event));
        trail.append(step);
      }
      view.replaceChildren(
        make('h3', '', guide.question),
        make('p', 'part-explanation', guide.explanation),
        labeledDetails([['设计取舍', guide.tradeoff]]),
        trail,
      );
      if (guide.assembly) {
        const flow = make('ol', 'assembly-flow');
        for (const [name, notes] of guide.assembly) {
          const step = make('li');
          step.append(make('h4', '', name), make('p', '', notes));
          flow.append(step);
        }
        view.append(make('h4', 'assembly-title', '一辆整车如何走到量产和交付'), flow);
      }
      if (guide.sources?.length) view.append(sourceList(guide.sources));
    }

    for (const [index, node] of tabNodes.entries()) node.addEventListener('click', () => show(index));
    if (guides.length) show(0);

    const products = (window.BIKE_PRODUCT_GUIDES ?? []).map(product => {
      const card = make('article', 'product-card');
      const trail = make('div', 'product-trail');
      for (const event of product.events.map(id => byId.get(id)).filter(Boolean)) trail.append(eventLink(event));
      card.append(make('h3', '', product.name), make('p', 'product-task', product.task),
        labeledDetails([['常见组合', product.build], ['设计取舍', product.tradeoff]]), trail);
      if (product.source) card.append(sourceList([product.source]));
      return card;
    });
    find('#products-grid').replaceChildren(...products);
  }

  function setupGearLab() {
    const front = find('#front-teeth');
    const rear = find('#rear-teeth');
    const wheel = find('#wheel-circumference');
    const output = find('#gear-output');
    const presets = [...find('#gear-presets').querySelectorAll('button')];
    const setups = {direct: ['', '', 4.3], road: [42, 18, 2.1], climb: [32, 46, 2.24]};
    let current = 'road';

    function update() {
      const direct = current === 'direct';
      front.disabled = rear.disabled = direct;
      for (const node of presets) node.setAttribute('aria-pressed', String(node.dataset.gear === current));
      const inputs = direct ? [wheel] : [front, rear, wheel];
      if (inputs.some(node => !node.validity.valid || !Number.isFinite(node.valueAsNumber))) {
        output.textContent = '输入超出范围，请检查齿数与周长。';
        return;
      }
      const turns = direct ? 1 : front.valueAsNumber / rear.valueAsNumber;
      const rollout = turns * wheel.valueAsNumber;
      output.textContent = `脚踏 1 圈 · 轮转 ${turns.toFixed(2)} 圈 · 前进约 ${rollout.toFixed(2)} 米`;
    }

    for (const node of presets) node.addEventListener('click', () => {
      current = node.dataset.gear;
      [front.value, rear.value, wheel.value] = setups[current];
      update();
    });
    for (const node of [front, rear, wheel]) node.addEventListener('input', () => {
      if (current !== 'direct') current = '';
      update();
    });
    update();
  }

  function setupIndex() {
    const references = new Map();
    for (const event of events) {
      for (const source of event.sources) {
        if (!references.has(source.url)) references.set(source.url, {source, events: []});
        references.get(source.url).events.push(event);
      }
    }
    find('#sources-toggle').textContent = `展开 ${references.size} 项出处`;
    const items = [];
    for (const {source, events: citedBy} of references.values()) {
      const link = sourceLink(source);
      if (!link) continue;
      const row = make('li');
      const crosslinks = make('div', 'sources-citations');
      crosslinks.append(...citedBy.map(event => eventLink(event)));
      row.append(link, crosslinks);
      items.push(row);
    }
    find('#sources-list').replaceChildren(...items);
  }

  setupTimeline();
  setupGuides();
  setupGearLab();
  setupIndex();
})();
