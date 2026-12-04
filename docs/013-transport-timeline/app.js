(() => {
  'use strict';

  const tracks = [
    {id: 'all', label: '全部'},
    {id: 'early', label: '步行与畜力', keywords: '走路 人力 牲口 牛车 马车 轮车 陆路 驿站'},
    {id: 'water', label: '水运与航海', keywords: '船 舟 筏 帆 航海 水路 运河 码头 集装箱'},
    {id: 'rail', label: '轨道交通', keywords: '火车 铁路 地铁 高铁 机车 轨道 车站'},
    {id: 'cycle', label: '自行车', keywords: '单车 脚踏车 骑行 两轮 人力车'},
    {id: 'road', label: '汽车与摩托', keywords: '汽车 摩托 电动车 电动汽车 马路 公路'},
    {id: 'air', label: '航空与航天', keywords: '飞机 气球 飞艇 火箭 航天 民航 卫星'},
  ];
  const eras = [
    {id: 'all', label: '全部时期'},
    {id: 'origins', label: '步行、畜力与轮车', range: '史前—1768', intro: '人和牲畜提供牵引，车轮、舟船与道路让更重的货物走得更远。'},
    {id: 'steam', label: '蒸汽与早期飞行', range: '1769—1859', intro: '蒸汽动力先后登上道路车、机车和船，气球与滑翔试验开辟了离开地面的两种办法。'},
    {id: 'cycle', label: '自行车成形', range: '1860—1889', intro: '脚踏与链条改变两轮车的传动，蒸汽地铁与沿线供电也为城市客运带来新的走法。'},
    {id: 'motors', label: '汽车与动力飞行', range: '1890—1919', intro: '汽油机、电池与批量制造改变道路交通，飞机则从试飞走向定期载客。'},
    {id: 'modern', label: '现代规模化', range: '1920—1989', intro: '客货运输扩大规模，日常骑乘、碰撞保护和平顺登车也进入车辆和站点设计。'},
    {id: 'contemporary', label: '智能与低碳网络', range: '1990 至今', intro: '卫星定位、纯电动力与综合枢纽，改变了出行者找路线、补能和换乘的方式。'},
  ];

  const find = selector => document.querySelector(selector);
  const search = find('#search');
  const trackNav = find('#track-filters');
  const eraNav = find('#era-nav');
  const count = find('#result-count');
  const clear = find('#clear-filters');
  const expand = find('#expand-details');
  const milestone = find('#milestone-filter');
  const effectFilter = find('#effect-filter');
  const effectDescription = find('#effect-description');
  const readingLayout = find('.reading-layout-main');
  const list = find('#events-list');
  const detail = find('#event-detail');
  const mobile = window.matchMedia('(max-width: 900px)');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const formatYears = new Intl.NumberFormat('zh-CN');
  const trackById = new Map(tracks.map(track => [track.id, track]));
  const eraById = new Map(eras.map(era => [era.id, era]));
  const valuesById = new Map((window.MOBILITY_VALUES ?? []).map(value => [value.id, value]));
  const effectsByStory = new Map();
  for (const value of valuesById.values()) {
    for (const id of value.stories) {
      if (!effectsByStory.has(id)) effectsByStory.set(id, []);
      effectsByStory.get(id).push(value.id);
    }
  }

  const exhibitLinks = window.TRANSPORT_EXHIBIT_LINKS ?? {};
  const normalize = value => String(value).normalize('NFKC').toLowerCase();
  const queryTerms = () => normalize(search.value).trim().split(/\s+/).filter(Boolean);
  const matchesQuery = (event, terms) => terms.every(term => event.searchText.includes(term));
  const events = [...(window.TRANSPORT_EVENTS ?? [])].sort((a, b) => a.year - b.year).map(event => {
    const storyId = exhibitLinks[event.id]?.[0].split('#story-')[1];
    const effects = (event.effects ?? effectsByStory.get(storyId) ?? []).filter(id => valuesById.has(id));
    return {
      ...event,
      effects,
      searchText: normalize([
        event.year, event.date, event.title, event.summary, event.detail,
        trackById.get(event.track)?.label, trackById.get(event.track)?.keywords,
        ...effects.map(id => valuesById.get(id).name),
        ...event.sources.map(source => source.label),
      ].join(' ')),
    };
  });
  const eventById = new Map(events.map(event => [event.id, event]));
  const trackTotals = new Map(tracks.map(({id}) => [id, events.filter(event => id === 'all' || event.track === id).length]));
  const eraTotals = new Map(eras.map(({id}) => [id, events.filter(event => id === 'all' || event.era === id).length]));

  let trackFilter = 'all';
  let eraFilter = 'all';
  let milestoneFilter = false;
  let selectedId = null;
  let showAllDetails = false;
  let visibleEvents = [];
  let handledUrl = '';
  const rows = new Map();

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function buildNavigation() {
    trackNav.replaceChildren(...tracks.map(track => {
      const button = element('button', 'track-filter');
      button.type = 'button';
      button.dataset.track = track.id;
      button.append(element('span', '', track.label), element('span', 'filter-count'));
      return button;
    }));
    eraNav.replaceChildren(...eras.map(era => {
      const button = element('button', 'era-link');
      button.type = 'button';
      button.dataset.era = era.id;
      button.append(element('span', 'era-label', era.label));
      if (era.range) button.append(element('span', 'era-range', era.range));
      button.append(element('span', 'filter-count'));
      return button;
    }));
    for (const value of valuesById.values()) {
      if (!events.some(event => event.effects.includes(value.id))) continue;
      effectFilter.add(new Option(value.name, value.id));
    }
    effectFilter.parentElement.hidden = effectFilter.options.length < 2;
  }

  function makeEventRow(event) {
    const row = element('li', 'timeline-event');
    row.id = `event/${event.id}`;
    row.dataset.track = event.track;
    const button = element('button', 'event-card');
    button.type = 'button';
    button.dataset.eventId = event.id;
    const date = element('span', 'event-date', event.date);
    const title = element('span', 'event-title', event.title);
    const summary = element('span', 'event-summary', event.summary);
    date.id = `date-${event.id}`;
    title.id = `title-${event.id}`;
    summary.id = `summary-${event.id}`;
    button.setAttribute('aria-labelledby', title.id);
    button.setAttribute('aria-describedby', `${date.id} ${summary.id}`);
    const arrow = element('span', 'event-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    button.append(element('span', 'event-meta', trackById.get(event.track).label), title, summary, arrow);
    row.append(date, button);
    rows.set(event.id, {row, button, inlineDetail: null});
    return row;
  }

  const inlineDetailId = id => `inline-event-detail-${id}`;
  const inlineTitleId = id => `inline-detail-title-${id}`;

  function adjacentEvent(id, offset) {
    const index = visibleEvents.findIndex(event => event.id === id);
    return index < 0 ? null : visibleEvents[index + offset];
  }

  function makeDetail(event, isInline) {
    const panel = element('div', isInline ? 'detail-inner event-inline-detail' : 'detail-inner');
    panel.dataset.track = event.track;
    panel.dataset.eventId = event.id;
    if (isInline) panel.id = inlineDetailId(event.id);
    const [path, imageId, label, alt] = exhibitLinks[event.id] ?? [];
    if (imageId) {
      const figure = element('figure', 'detail-hero');
      const image = element('img');
      image.src = `./mobility-exhibit/assets/${imageId}.webp`;
      image.alt = alt ?? '';
      image.width = 640;
      image.height = 400;
      image.loading = 'lazy';
      image.decoding = 'async';
      figure.append(image, element('figcaption', '', '图览示意'));
      panel.append(figure);
    }

    const title = element('h3', 'detail-title', event.title);
    title.id = isInline ? inlineTitleId(event.id) : 'detail-title';
    title.tabIndex = -1;
    panel.append(element('p', 'detail-kicker', trackById.get(event.track).label), title,
      element('p', 'detail-date', event.date), element('p', 'detail-copy', event.detail));

    if (event.effects.length) {
      const effects = element('p', 'detail-effects');
      effects.append(element('strong', '', '运输效果'), element('span', '', event.effects.map(id => valuesById.get(id).name).join(' · ')));
      panel.append(effects);
    }
    const relatedEvents = (event.related ?? []).map(id => eventById.get(id)).filter(Boolean);
    if (relatedEvents.length) {
      const group = element('div', 'detail-related');
      const links = element('ul');
      for (const related of relatedEvents) {
        const link = element('a', '', related.title);
        link.href = `#event/${related.id}`;
        const item = element('li');
        item.append(link);
        links.append(item);
      }
      group.append(element('h4', '', '技术关联节点'), links);
      panel.append(group);
    }

    for (const item of event.guides ?? []) {
      const guide = element('a', 'detail-guide', `${item.label} ↗`);
      guide.href = item.href;
      panel.append(guide);
    }
    if (event.sources.length) {
      const sources = element('div', 'detail-sources');
      const links = element('ul');
      for (const source of event.sources) {
        if (!/^https?:\/\//i.test(source.url)) continue;
        const link = element('a', 'detail-source', source.label);
        link.href = source.url;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const arrow = element('span', 'detail-source-arrow', '↗');
        arrow.setAttribute('aria-hidden', 'true');
        link.append(arrow);
        const item = element('li');
        item.append(link);
        links.append(item);
      }
      sources.append(element('h4', 'detail-source-label', '史料来源'), links);
      panel.append(sources);
    }
    if (path) {
      const exhibit = element('a', 'detail-exhibit', `${label} ↗`);
      exhibit.href = `./${path}`;
      panel.append(exhibit);
    }

    const navigation = element('div', 'detail-navigation');
    for (const [offset, text] of [[-1, '← 上一条'], [1, '下一条 →']]) {
      const neighbor = adjacentEvent(event.id, offset);
      const button = element('button', '', text);
      button.type = 'button';
      button.disabled = !neighbor;
      if (neighbor) {
        button.dataset.navigateEvent = neighbor.id;
        button.title = neighbor.title;
      }
      navigation.append(button);
    }
    panel.append(navigation);
    return panel;
  }

  function renderDetail() {
    const useInline = showAllDetails || mobile.matches;
    const active = rows.has(selectedId) ? eventById.get(selectedId) : null;
    const sidebarEvent = useInline ? null : active;
    readingLayout.classList.toggle('details-expanded', showAllDetails);
    expand.disabled = !visibleEvents.length;
    expand.setAttribute('aria-expanded', String(showAllDetails && visibleEvents.length > 0));
    expand.textContent = showAllDetails ? '收起全部详情' : '展开全部详情';

    for (const [id, entry] of rows) {
      const {row, button} = entry;
      const isActive = id === active?.id;
      const showInline = useInline && (showAllDetails || isActive);
      row.classList.toggle('is-active', isActive);
      button.classList.toggle('is-active', isActive);
      if (showInline) {
        entry.inlineDetail ??= makeDetail(eventById.get(id), true);
        if (!entry.inlineDetail.parentElement) row.append(entry.inlineDetail);
        button.setAttribute('aria-controls', inlineDetailId(id));
      } else {
        entry.inlineDetail?.remove();
        if (useInline) button.removeAttribute('aria-controls');
        else button.setAttribute('aria-controls', 'event-detail');
      }
      if (useInline) button.setAttribute('aria-expanded', String(showInline));
      else button.removeAttribute('aria-expanded');
      if (useInline && !showAllDetails) button.removeAttribute('aria-pressed');
      else button.setAttribute('aria-pressed', String(isActive));
    }

    detail.hidden = !sidebarEvent;
    detail.replaceChildren();
    if (sidebarEvent) {
      detail.dataset.track = sidebarEvent.track;
      detail.setAttribute('aria-labelledby', 'detail-title');
      detail.append(makeDetail(sidebarEvent, false));
      detail.scrollTop = 0;
    } else {
      detail.removeAttribute('aria-labelledby');
    }
  }

  function render() {
    const terms = queryTerms();
    const effectId = effectFilter.value;
    const scoped = events.filter(event => (effectId === 'all' || event.effects.includes(effectId))
      && (!milestoneFilter || event.milestone) && matchesQuery(event, terms));
    const matchesTrack = event => trackFilter === 'all' || event.track === trackFilter;
    const matchesEra = event => eraFilter === 'all' || event.era === eraFilter;
    visibleEvents = scoped.filter(event => matchesTrack(event) && matchesEra(event));
    if (!visibleEvents.some(event => event.id === selectedId)) selectedId = visibleEvents[0]?.id ?? null;

    const trackCandidates = scoped.filter(matchesEra);
    const eraCandidates = scoped.filter(matchesTrack);
    const trackButtons = trackNav.querySelectorAll('.track-filter');
    for (const button of trackButtons) {
      const id = button.dataset.track;
      const active = id === trackFilter;
      const total = trackTotals.get(id);
      const current = trackCandidates.filter(event => id === 'all' || event.track === id).length;
      button.querySelector('.filter-count').textContent = current === total ? String(total) : `${current}/${total}`;
      button.setAttribute('aria-pressed', String(active));
      button.classList.toggle('is-active', active);
    }
    for (const button of eraNav.querySelectorAll('.era-link')) {
      const id = button.dataset.era;
      const active = id === eraFilter;
      const total = eraTotals.get(id);
      const current = eraCandidates.filter(event => id === 'all' || event.era === id).length;
      button.querySelector('.filter-count').textContent = current === total ? String(total) : `${current}/${total}`;
      if (active) button.setAttribute('aria-current', 'true');
      else button.removeAttribute('aria-current');
      button.classList.toggle('is-active', active);
    }
    milestone.setAttribute('aria-pressed', String(milestoneFilter));
    const effect = valuesById.get(effectId);
    effectDescription.textContent = effect?.intro ?? '';
    effectDescription.hidden = !effect;

    const hasFilters = trackFilter !== 'all' || eraFilter !== 'all' || effectId !== 'all' || milestoneFilter || terms.length > 0;
    count.textContent = hasFilters ? `显示 ${visibleEvents.length} / ${events.length} 个事件` : `共 ${events.length} 个事件`;
    clear.hidden = !hasFilters;
    rows.clear();
    list.replaceChildren();
    for (const era of eras.slice(1)) {
      const eventsInEra = visibleEvents.filter(event => event.era === era.id);
      if (!eventsInEra.length) continue;
      const group = element('section', 'era-group');
      const heading = element('header', 'era-heading');
      heading.append(element('h3', '', era.label), element('span', 'era-period', era.range), element('p', '', era.intro));
      const groupList = element('ol', 'event-list');
      let previous = null;
      for (const event of eventsInEra) {
        if (previous && event.year - previous.year >= 500) {
          groupList.append(element('li', 'time-gap', `相邻节点相隔约 ${formatYears.format(event.year - previous.year)} 年`));
        }
        groupList.append(makeEventRow(event));
        previous = event;
      }
      group.append(heading, groupList);
      list.append(group);
    }
    if (!visibleEvents.length) {
      const empty = element('div', 'empty-state');
      empty.append(element('p', '', '没有找到匹配的事件。试试其他关键词或清除筛选。'));
      list.append(empty);
    }
    renderDetail();
  }

  function resetFilters() {
    trackFilter = 'all';
    eraFilter = 'all';
    effectFilter.value = 'all';
    milestoneFilter = false;
    search.value = '';
  }

  const eventFromHash = (hash = location.hash) => hash.startsWith('#event/') ? eventById.get(hash.slice(7)) : null;

  function writeUrl(hash = location.hash, replace = false) {
    const url = new URL(location.href);
    const values = {track: trackFilter, era: eraFilter, effect: effectFilter.value, milestone: milestoneFilter ? '1' : '', q: search.value.trim()};
    for (const [key, value] of Object.entries(values)) {
      if (value && (key === 'q' || value !== 'all')) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    url.hash = hash;
    if (url.href === location.href) return;
    try {
      if (replace) history.replaceState(null, '', url.href);
      else history.pushState(null, '', url.href);
    } catch {
      if (hash && location.hash !== hash) {
        // 写入锚点可能立即触发 popstate，先标记即将到达的地址。
        handledUrl = new URL(hash, location.href).href;
        location.hash = hash;
      }
      return;
    }
    handledUrl = location.href;
  }

  function allowEvent(event) {
    if (trackFilter !== 'all' && event.track !== trackFilter) trackFilter = 'all';
    if (eraFilter !== 'all' && event.era !== eraFilter) eraFilter = 'all';
    if (effectFilter.value !== 'all' && !event.effects.includes(effectFilter.value)) effectFilter.value = 'all';
    if (!event.milestone) milestoneFilter = false;
    if (!matchesQuery(event, queryTerms())) search.value = '';
  }

  function scrollToEvent(id, smooth = false) {
    rows.get(id)?.row.scrollIntoView({block: 'start', behavior: smooth && !reducedMotion.matches ? 'smooth' : 'auto'});
  }

  function restoreUrl() {
    if (handledUrl === location.href) return;
    handledUrl = location.href;
    const params = new URLSearchParams(location.search);
    trackFilter = trackById.has(params.get('track')) ? params.get('track') : 'all';
    eraFilter = eraById.has(params.get('era')) ? params.get('era') : 'all';
    const effectId = params.get('effect');
    effectFilter.value = [...effectFilter.options].some(option => option.value === effectId) ? effectId : 'all';
    milestoneFilter = params.get('milestone') === '1' || params.get('milestone') === 'true';
    search.value = params.get('q') ?? '';
    const linked = eventFromHash();
    selectedId = linked?.id ?? null;
    if (linked) allowEvent(linked);
    render();
    if (linked) {
      writeUrl(location.hash, true);
      requestAnimationFrame(() => {
        if (location.hash === `#event/${linked.id}`) scrollToEvent(linked.id);
      });
    }
  }

  function updateFilters(replace = false) {
    render();
    const linked = eventFromHash();
    writeUrl(linked && !rows.has(linked.id) ? '#timeline' : location.hash, replace);
  }

  function closeMobileDetail() {
    selectedId = null;
    renderDetail();
    if (eventFromHash()) writeUrl('#timeline', true);
  }

  function reveal(id, {scroll = false, focus = false, smooth = false} = {}) {
    selectedId = id;
    if (rows.has(id)) renderDetail();
    else {
      allowEvent(eventById.get(id));
      render();
    }
    writeUrl(`#event/${id}`);
    if (focus) document.getElementById(showAllDetails || mobile.matches ? inlineTitleId(id) : 'detail-title')?.focus({preventScroll: true});
    if (scroll) scrollToEvent(id, smooth);
  }

  buildNavigation();
  find('#hero-count').textContent = events.length;
  restoreUrl();

  search.addEventListener('input', () => updateFilters(true));
  effectFilter.addEventListener('change', () => updateFilters());
  find('#timeline-search').addEventListener('submit', event => event.preventDefault());
  search.setAttribute('aria-keyshortcuts', '/');
  milestone.addEventListener('click', () => {
    milestoneFilter = !milestoneFilter;
    updateFilters();
  });
  trackNav.addEventListener('click', event => {
    const button = event.target.closest('button[data-track]');
    if (!button) return;
    trackFilter = button.dataset.track;
    updateFilters();
  });
  eraNav.addEventListener('click', event => {
    const button = event.target.closest('button[data-era]');
    if (!button) return;
    eraFilter = button.dataset.era;
    updateFilters();
  });
  clear.addEventListener('click', () => {
    resetFilters();
    updateFilters();
    search.focus();
  });
  expand.addEventListener('click', () => {
    showAllDetails = !showAllDetails;
    if (!selectedId) selectedId = visibleEvents[0]?.id ?? null;
    renderDetail();
  });
  list.addEventListener('click', event => {
    const button = event.target.closest('.event-card[data-event-id]');
    if (!button) return;
    if (mobile.matches && !showAllDetails && selectedId === button.dataset.eventId) {
      closeMobileDetail();
      return;
    }
    reveal(button.dataset.eventId, {scroll: mobile.matches, focus: event.detail === 0});
  });
  document.addEventListener('click', event => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const button = event.target.closest('button[data-navigate-event]');
    const link = event.target.closest('a[href^="#event/"]');
    const id = button?.dataset.navigateEvent ?? eventFromHash(link?.getAttribute('href') ?? '')?.id;
    if (!id) return;
    event.preventDefault();
    reveal(id, {scroll: true, smooth: true, focus: Boolean(button) || event.detail === 0});
  });
  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || event.isComposing) return;
    if (event.target.closest?.('input, textarea, select, [contenteditable]')) return;
    if (event.key === '/') {
      event.preventDefault();
      search.focus();
      return;
    }
    if (event.key === 'Escape') {
      const panel = event.target.closest?.('.detail-inner');
      const entry = panel && rows.get(panel.dataset.eventId);
      if (!entry) return;
      if (mobile.matches && !showAllDetails) closeMobileDetail();
      event.preventDefault();
      entry.button.focus();
      return;
    }
    if (mobile.matches || (event.key !== 'ArrowUp' && event.key !== 'ArrowDown')) return;
    const neighbor = adjacentEvent(selectedId, event.key === 'ArrowDown' ? 1 : -1);
    if (!neighbor) return;
    event.preventDefault();
    reveal(neighbor.id, {scroll: true, focus: true});
  });
  window.addEventListener('popstate', restoreUrl);
  window.addEventListener('hashchange', restoreUrl);
  mobile.addEventListener('change', () => {
    if (!mobile.matches && !selectedId) selectedId = visibleEvents[0]?.id ?? null;
    renderDetail();
  });
})();
