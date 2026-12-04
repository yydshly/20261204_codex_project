'use strict';

const eras = [
  { id: 'origins', title: '早期工具与文明', range: '约330万年前—公元前3世纪', intro: '工具、火、农耕和记录改变了人们取得食物、处理材料、保存信息与组织公共工程的方式。' },
  { id: 'mechanical', title: '机械、印刷与测量', range: '公元前2世纪—18世纪中叶', intro: '齿轮可以表示周期，印刷可以复用版面，测量仪器可以让观察互相校对，蒸汽试验开始应对矿井抽水。' },
  { id: 'industrial', title: '工业化与电气化', range: '1750—1899年', intro: '工厂把加工与动力集中起来，远距离通信开始依靠电信号，电力随后进入公共设施和照明。' },
  { id: 'electronic', title: '电子与早期计算', range: '1900—1970年', intro: '真空管和半导体让电信号可以控制、放大和切换。高速计算机、初期网络和人工智能研究同时出现。' },
  { id: 'digital', title: '个人计算与网络', range: '1971—2011年', intro: '微处理器让计算设备更容易集成。个人电脑、互联网、手机和云服务将计算带进家庭、办公室和随身设备。' },
  { id: 'ai-era', title: '深度学习与生成式 AI', range: '2012年至今', intro: '数据、并行算力和模型架构改变了机器识别与生成内容的能力。模型经对话、编辑器和多模态界面成为产品。' },
];

const tracks = {
  materials: '材料与工艺', energy: '能源与动力', information: '记录与信息',
  machines: '机械与自动化', chips: '电子与计算', networks: '通信与网络', health: '医学与公共卫生', ai: '人工智能',
};

const kinds = {
  breakthrough: '关键突破', exploration: '探索与原型', product: '器物与产品', adoption: '实际应用',
};

function monthAndDay(event) {
  const match = event.date.match(/^(\d{4})\s*年\s*(\d{1,2})\s*月\s*(?:(\d{1,2})\s*日|(上旬|中旬|下旬))?/);
  if (Number(match?.[1]) !== event.year) return 13 * 32;
  const periodStart = { 上旬: 1, 中旬: 11, 下旬: 21 };
  return Number(match[2]) * 32 + (match[3] ? Number(match[3]) : periodStart[match[4]] ?? 0);
}

function compareEventDates(left, right) {
  return left.year - right.year || monthAndDay(left) - monthAndDay(right);
}

const additionalDeviceEvents = [
  ...(window.TECH_RADIO_TV ?? []), ...(window.TECH_DEVICE_COMPUTERS ?? []), ...(window.TECH_DEVICE_MOBILE ?? []),
];
const mainDeviceEventIds = new Set([
  'cmos-low-standby-1963', 'intel-1103-dram', 'westinghouse-tft-lcd', 'macintosh-128k-1984',
  'yoshino-li-ion-prototype-1985', 'arm-newton-1993', 'fujitsu-plasma-1996', 'apple-a11-2017',
]);
const detailModelIds = new Set(additionalDeviceEvents.filter(event => !mainDeviceEventIds.has(event.id)).map(event => event.id));

const events = [
  ...(window.TECH_EARLY ?? []), ...(window.TECH_INDUSTRIAL ?? []),
  ...(window.TECH_MODERN ?? []), ...(window.TECH_COMMUNICATION_EVENTS ?? []),
  ...additionalDeviceEvents,
].sort(compareEventDates);
const eventIndex = new Map(events.map(event => [event.id, event]));
const communicationGuide = window.TECH_COMMUNICATION_GUIDE ?? { topics: {}, chapters: [] };
const communicationTopics = document.querySelector('#communication-topics');
const communicationFilters = document.querySelector('#communication-filters');
const communicationChapters = communicationGuide.chapters.map(chapter => {
  const topicByEvent = new Map(Object.entries(chapter.events).flatMap(([topic, ids]) => ids.map(id => [id, topic])));
  return { ...chapter, entries: events.filter(event => topicByEvent.has(event.id)).map(event => ({
    event, topic: topicByEvent.get(event.id),
  })) };
});
const communicationChapterByEvent = new Map(communicationChapters.flatMap(chapter =>
  chapter.entries.map(({ event }) => [event.id, chapter]),
));
const deviceGuide = window.TECH_DEVICE_GUIDE ?? { families: {}, familyPaths: {}, components: {}, periods: [], entries: [] };
const deviceEntryIndex = new Map(deviceGuide.entries.map(([id, families, components, note]) =>
  [id, { families, components, note }],
));
const devicePeriods = deviceGuide.periods.map((period, index) => {
  const previousEnd = deviceGuide.periods[index - 1]?.end ?? -Infinity;
  return { ...period, entries: events.filter(event =>
    event.year > previousEnd && event.year <= period.end && deviceEntryIndex.has(event.id),
  ).map(event => ({ event, ...deviceEntryIndex.get(event.id) })) };
});
const devicePeriodByEvent = new Map(devicePeriods.flatMap(period => period.entries.map(({ event }) => [event.id, period])));
const deviceFilters = document.querySelector('#device-filters');
const deviceFamily = document.querySelector('#device-family-filter');
const deviceComponent = document.querySelector('#device-component-filter');
const deviceProduct = document.querySelector('#device-product-filter');
const deviceReset = document.querySelector('#device-reset');
const deviceNavigation = document.querySelector('#device-period-nav');
const deviceCards = document.querySelector('#device-component-cards');
const deviceEvents = document.querySelector('#device-event-list');
const guides = window.TECH_GUIDES ?? [];
const comparisons = window.TECH_COMPARISONS ?? [];
const turningPoints = window.TECH_TURNING_POINTS ?? [];
const turningEventIds = new Set(turningPoints.flatMap(item => item.steps.map(([id]) => id)));
const timeline = document.querySelector('#timeline');
const eventList = document.querySelector('#events');
const eraNavigations = document.querySelectorAll('#era-nav, #mobile-era-nav');
const eventFilters = document.querySelector('#filter-form');
const eventSearch = document.querySelector('#event-search');
const eraFilter = document.querySelector('#era-filter');
const trackFilter = document.querySelector('#track-filter');
const kindFilter = document.querySelector('#kind-filter');
const turningFilter = document.querySelector('#turning-filter');
const detailModelFilter = document.querySelector('#detail-model-filter');
const resetFilters = document.querySelector('#reset-filters');
const toggleDetails = document.querySelector('#toggle-details');
const sourceSearch = document.querySelector('#source-search');
const pages = Object.fromEntries(['home', 'timeline', 'communication', 'devices', 'paths', 'approach', 'sources'].map(id => [id, document.getElementById(id)]));
const sections = eras.map(era => ({ ...era, events: events.filter(event => event.era === era.id) }));

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escapeHtml = value => String(value).replace(/[&<>"']/g, character => htmlEntities[character]);
const normalize = value => value.normalize('NFKC').toLocaleLowerCase('zh-Hans');
const eventUrl = event => `#event/${event.id}`;

const eventSearchIndex = new Map(events.map(event => [event.id, normalize([
  event.id, event.date, event.year, event.title, event.place, event.summary, event.detail,
  tracks[event.track], kinds[event.kind], ...(event.keywords ?? []), ...event.links.map(link => link.label),
].join(' '))]));

function matchesSearch(haystack, query) {
  return query.every(term => haystack.includes(term));
}

function searchTerms(value) {
  return normalize(value).trim().split(/\s+/).filter(Boolean);
}

function optionList(first, options) {
  return `<option value="">${first}</option>${options.map(([value, label]) => `<option value="${value}">${label}</option>`).join('')}`;
}

function appendRadios(fieldset, name, choices) {
  fieldset.insertAdjacentHTML('beforeend', choices.map(([value, label]) => `
    <label><input class="sr-only" type="radio" name="${name}" value="${value}" ${value ? '' : 'checked'}><span>${label}</span></label>`).join(''));
}

function setupFilters() {
  eraFilter.innerHTML = optionList('全部时期', eras.map(({ id, title }) => [id, title]));
  trackFilter.innerHTML = optionList('全部线索', Object.entries(tracks));
  appendRadios(kindFilter, 'kind', [['', '全部类型'], ...Object.entries(kinds)]);
  appendRadios(communicationTopics, 'communication-topic', [['', '全部线索'], ...Object.entries(communicationGuide.topics)]);
  appendRadios(deviceFamily, 'device-family', [['', '全部设备'], ...Object.entries(deviceGuide.families)]);
  deviceComponent.innerHTML = optionList('全部部件', Object.entries(deviceGuide.components).map(([id, part]) => [id, part.label]));
}

function markupSource(link) {
  return `<a href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} <span aria-hidden="true">↗</span><span class="sr-only">（新窗口）</span></a>`;
}

function markupRelated(event) {
  const related = (event.related ?? []).map(id => eventIndex.get(id)).filter(Boolean).sort(compareEventDates);
  const groups = [
    ['前序基础', related.filter(item => item.year < event.year)],
    ['同期关联', related.filter(item => item.year === event.year)],
    ['后续演进', related.filter(item => item.year > event.year)],
  ];
  return groups.filter(([, items]) => items.length).map(([label, items]) =>
    `<p class="link-heading">${label}</p><ul class="event-related">${items.map(item => `
      <li><a href="${eventUrl(item)}">${escapeHtml(item.title)}</a></li>`).join('')}</ul>`,
  ).join('');
}

function markupRecent(event) {
  return event.year >= 2025 && (event.kind === 'product' || event.kind === 'adoption') ?
    '<span class="kind kind--recent">近期进展</span>' : '';
}

function markupStudyLinks(links, path, label) {
  if (!links.length) return '';
  return `<p class="link-heading">${label}</p><ul class="event-related">${links.map(item => `
    <li><a href="#${path}/${item.id}">${escapeHtml(item.title)}</a></li>`).join('')}</ul>`;
}

function markupEventEvidence(event) {
  return `<p class="event-meta"><span>${escapeHtml(event.place)}</span><span>${tracks[event.track]}</span></p>
    <p>${escapeHtml(event.detail)}</p>
    <p class="link-heading">原文与记录</p>
    <ul class="event-links">${event.links.map(link => `<li>${markupSource(link)}</li>`).join('')}</ul>`;
}

function markupEvent(event, open) {
  return `<details class="event timeline-event" id="event/${event.id}" ${open ? 'open' : ''}>
    <summary>
      <span class="event-date">${escapeHtml(event.date)}</span>
      <span><span class="event-heading"><span class="event-title">${escapeHtml(event.title)}</span><span class="kind kind--${event.kind}">${kinds[event.kind]}</span>${markupRecent(event)}</span>
      <span class="event-summary">${escapeHtml(event.summary)}</span></span>
      <span class="event-toggle" aria-hidden="true"></span>
    </summary>
    <div class="event-details">
      ${markupEventEvidence(event)}
      ${markupRelated(event)}
      ${markupStudyLinks(comparisons.filter(item => item.stages.some(([id]) => id === event.id)), 'compare', '演进对照')}
      ${markupStudyLinks(turningPoints.filter(item => item.steps.some(([id]) => id === event.id)), 'turning', '关键转折')}
      ${communicationChapterByEvent.has(event.id) ? `<p><a class="event-permalink" href="#communication/event/${event.id}">在电子与通信时间线展开</a></p>` : ''}
      ${devicePeriodByEvent.has(event.id) ? `<p><a class="event-permalink" href="#devices/event/${event.id}">在电子设备时间线展开</a></p>` : ''}
      <a class="event-permalink" href="${eventUrl(event)}">此节点的直达链接</a>
    </div>
  </details>`;
}

function markupEra(era, previouslyOpen, nextEra) {
  return `<section class="era-section" id="era/${era.id}" aria-labelledby="era-heading-${era.id}">
    <header class="era-header">
      <div class="era-header-line"><h3 id="era-heading-${era.id}" tabindex="-1">${era.title}</h3><p class="era-range">${era.range}</p></div>
      <p>${era.intro}</p>
    </header>
    ${era.events.map(event => markupEvent(event, previouslyOpen.has(`event/${event.id}`))).join('')}
    ${nextEra ? `<p class="next-period"><a href="#era/${nextEra.id}">下一时期 · ${nextEra.title} <span aria-hidden="true">→</span></a></p>` : ''}
  </section>`;
}

function renderTimeline() {
  const query = searchTerms(eventSearch.value);
  const selectedEra = eraFilter.value;
  const selectedTrack = trackFilter.value;
  const selectedKind = kindFilter.querySelector(':checked').value;
  const turningOnly = turningFilter.checked;
  const searching = query.length > 0;
  const includeDetailModels = searching || detailModelFilter.checked;
  const scopeCount = includeDetailModels ? events.length : events.length - detailModelIds.size;
  const filtered = sections.map(era => ({ ...era, events: era.events.filter(event =>
    (includeDetailModels || !detailModelIds.has(event.id)) &&
    (!selectedEra || selectedEra === event.era) && (!selectedTrack || selectedTrack === event.track) &&
    (!selectedKind || selectedKind === event.kind) && (!turningOnly || turningEventIds.has(event.id)) &&
    matchesSearch(eventSearchIndex.get(event.id), query),
  ) }));
  const count = filtered.reduce((total, era) => total + era.events.length, 0);
  const visibleEras = filtered.filter(era => era.events.length);
  const previouslyOpen = new Set([...eventList.querySelectorAll('.event[open]')].map(element => element.id));
  eventList.innerHTML = count ? visibleEras.map((era, i) => markupEra(era, previouslyOpen, visibleEras[i + 1])).join('') :
    `<p class="empty">${events.length ? '没有匹配的节点。可以清除筛选，或换一个关键词。' : '时间线数据未加载。请确认项目的数据文件与此页面在同一目录。'}</p>`;
  const eraLinks = filtered.map(era => {
    const label = `<span>${era.title}<small class="era-nav-range">${era.range}</small></span><small>${era.events.length}</small>`;
    return era.events.length ? `<a href="#era/${era.id}" ${selectedEra === era.id ? 'aria-current="location"' : ''}>${label}</a>` : `<span>${label}</span>`;
  }).join('');
  for (const navigation of eraNavigations) navigation.innerHTML = eraLinks;
  const filtering = Boolean(searching || selectedEra || selectedTrack || selectedKind || turningOnly);
  const countLabel = filtering ? `显示 ${count} / ${scopeCount} 个节点` : includeDetailModels ?
    `共 ${scopeCount} 个节点` : `主干 ${scopeCount} / ${events.length} 个节点`;
  document.querySelector('#timeline-count').textContent = searching ? `${countLabel} · 搜索覆盖全部节点` : countLabel;
  resetFilters.hidden = !(filtering || detailModelFilter.checked);
  toggleDetails.hidden = !count;
  updateToggleButton();
}

function updateToggleButton() {
  const allOpen = !eventList.querySelector('.event:not([open])');
  toggleDetails.textContent = allOpen ? '收起全部详情' : '展开全部详情';
}

function getSourceIndex() {
  const index = new Map();
  for (const event of events) {
    for (const link of event.links) {
      const url = new URL(link.url);
      if (!index.has(url.href)) index.set(url.href, { ...link, host: url.hostname, events: [], labels: new Set() });
      const item = index.get(url.href);
      item.labels.add(link.label);
      if (!item.events.includes(event)) item.events.push(event);
    }
  }
  return [...index.values()].map(item => ({ ...item, search: normalize([
    ...item.labels, item.host, item.url, ...item.events.flatMap(event => [event.title, event.date, event.place]),
  ].join(' ')) }));
}

const sources = getSourceIndex();

function renderSources() {
  const query = searchTerms(sourceSearch.value);
  const results = sources.filter(item => matchesSearch(item.search, query));
  document.querySelector('#source-count').textContent = query.length ? `找到 ${results.length} / ${sources.length} 项出处` : `共 ${sources.length} 项出处`;
  document.querySelector('#source-list').innerHTML = results.length ? results.map(item => `
    <article class="source-item"><h2>${markupSource(item)}</h2><p class="source-host">${escapeHtml(item.host)}</p>
    <p class="source-events">${item.events.map(event => `<a href="${eventUrl(event)}">${escapeHtml(event.title)}</a>`).join('')}</p></article>`).join('') :
    '<p class="empty">没有找到匹配的出处。</p>';
}

function renderGuides() {
  document.querySelector('#guide-list').innerHTML = guides.map(guide => `
    <article class="guide">
      <h3>${escapeHtml(guide.title)}</h3><p>${escapeHtml(guide.summary)}</p>
      <ol>${guide.steps.map(([id, note]) => {
        const event = eventIndex.get(id);
        if (!event) return '';
        return `<li><a href="${eventUrl(event)}">${escapeHtml(event.title)}</a><span>${escapeHtml(note)}</span></li>`;
      }).join('')}</ol>
    </article>`).join('');
}

function renderComparisons() {
  document.querySelector('#comparison-list').innerHTML = comparisons.map(item => `
    <article class="comparison" id="compare/${item.id}" aria-labelledby="compare-heading-${item.id}">
      <h3 id="compare-heading-${item.id}" tabindex="-1">${escapeHtml(item.title)}</h3>
      <p class="comparison-description">${escapeHtml(item.description)}</p>
      <ol class="comparison-stages${item.stages.length > 3 ? ' comparison-stages--extended' : ''}" role="list" aria-label="按年代对照">${item.stages.map(([id, title, note]) => {
        const event = eventIndex.get(id);
        if (!event) return '';
        return `<li>
          <p class="comparison-stage-meta"><span>${escapeHtml(event.date)}</span><span class="kind kind--${event.kind}">${kinds[event.kind]}</span>${markupRecent(event)}</p>
          <h4>${escapeHtml(title)}</h4><p>${escapeHtml(note)}</p>
          <a href="${eventUrl(event)}">${escapeHtml(event.title)} <span aria-hidden="true">↗</span></a>
        </li>`;
      }).join('')}</ol>
      <p class="comparison-takeaway">${escapeHtml(item.takeaway)}</p>
      <a class="comparison-permalink" href="#compare/${item.id}">此对照的直达链接</a>
    </article>`).join('');
}

function renderTurningPoints() {
  document.querySelector('#turning-list').innerHTML = turningPoints.map(item => `
    <article class="turning-card" id="turning/${item.id}" aria-labelledby="turning-heading-${item.id}">
      <h3 id="turning-heading-${item.id}" tabindex="-1">${escapeHtml(item.title)}</h3>
      <p class="turning-shift">${escapeHtml(item.shift)}</p>
      <dl class="turning-effects">
        <div><dt>跨过的技术门槛</dt><dd>${escapeHtml(item.bottleneck)}</dd></div>
        <div><dt>谁能使用，取决于什么</dt><dd>${escapeHtml(item.reach)}</dd></div>
      </dl>
      <ol class="turning-steps" role="list" aria-label="相关时间线节点">${item.steps.map(([id, label]) => {
        const event = eventIndex.get(id);
        if (!event) return '';
        return `<li><span>${escapeHtml(event.date)}</span><a href="${eventUrl(event)}">${escapeHtml(label)}</a></li>`;
      }).join('')}</ol>
      <a class="comparison-permalink" href="#turning/${item.id}">此转折的直达链接</a>
    </article>`).join('');
}

function renderCommunication() {
  const selectedTopic = communicationTopics.querySelector(':checked').value;
  const list = document.querySelector('#communication-list');
  const openIds = new Set([...list.querySelectorAll('details[open]')].map(element => element.id));
  const chapters = communicationChapters.map(chapter => ({
    ...chapter, entries: chapter.entries.filter(({ topic }) => !selectedTopic || selectedTopic === topic),
  })).filter(chapter => chapter.entries.length);
  const navigation = document.querySelector('#communication-chapters');
  navigation.innerHTML = chapters.map(chapter =>
    `<a href="#communication/${chapter.id}"><span>${escapeHtml(chapter.label)}</span><small>${escapeHtml(chapter.range)}</small></a>`,
  ).join('');
  const currentChapter = communicationChapterAt(window.location.hash.slice(1));
  if (currentChapter) markCurrentLocation(navigation, `#communication/${currentChapter.id}`);
  const count = chapters.reduce((total, chapter) => total + chapter.entries.length, 0);
  document.querySelector('#communication-count').textContent = selectedTopic ? `显示 ${count} / ${communicationChapterByEvent.size} 个节点` : `共 ${count} 个节点`;
  list.innerHTML = chapters.map((chapter, i) => `
    <section class="communication-era" id="communication/${chapter.id}" aria-labelledby="communication-heading-${chapter.id}">
      <header class="era-header">
        <div class="era-header-line"><h2 id="communication-heading-${chapter.id}" tabindex="-1">${escapeHtml(chapter.title)}</h2><p class="era-range">${escapeHtml(chapter.range)}</p></div>
        <p>${escapeHtml(chapter.intro)}</p>
      </header>
      <ol class="communication-entries" role="list">${chapter.entries.map(({ event, topic }) => {
        const id = `communication/event/${event.id}`;
        return `<li><details class="communication-entry timeline-event" id="${id}" ${openIds.has(id) ? 'open' : ''}>
          <summary>
            <span class="event-date">${escapeHtml(event.date)}</span>
            <span><span class="communication-entry-title"><span class="event-title">${escapeHtml(event.title)}</span><span class="communication-topic-label">${escapeHtml(communicationGuide.topics[topic])}</span>${markupRecent(event)}</span>
            <span class="event-summary">${escapeHtml(event.summary)}</span></span>
            <span class="event-toggle" aria-hidden="true"></span>
          </summary>
          <div class="event-details">
            ${markupEventEvidence(event)}
            ${markupRelated(event)}
            <a class="event-permalink" href="#${id}">此节点的直达链接</a>
            <a class="event-permalink" href="${eventUrl(event)}">在总时间线中查看</a>
          </div>
        </details></li>`;
      }).join('')}</ol>
      ${chapters[i + 1] ? `<p class="next-period"><a href="#communication/${chapters[i + 1].id}">下一时期 · ${escapeHtml(chapters[i + 1].label)} <span aria-hidden="true">→</span></a></p>` : ''}
    </section>`).join('');
}

function renderDeviceComponents() {
  deviceCards.innerHTML = Object.entries(deviceGuide.components).map(([id, part]) => `
    <article class="device-component">
      <h3>${escapeHtml(part.label)}</h3>
      <p class="device-component-effect">${escapeHtml(part.effect)}</p>
      <p class="device-component-description">${escapeHtml(part.description)}</p>
      <button type="button" class="bare-button" data-device-component="${id}">看${escapeHtml(part.label)}相关节点 <span aria-hidden="true">↓</span></button>
    </article>`).join('');
}

function markupDeviceEntry({ event, families, components, note }, openIds) {
  const id = `devices/event/${event.id}`;
  const familyNames = families.map(family => deviceGuide.families[family]).join('、');
  const partNames = components.map(component => deviceGuide.components[component].label).join('、');
  return `<li><details class="device-entry timeline-event" id="${id}" ${openIds.has(id) ? 'open' : ''}>
    <summary>
      <span class="event-date">${escapeHtml(event.date)}</span>
      <span><span class="communication-entry-title"><span class="event-title">${escapeHtml(event.title)}</span><span class="kind kind--${event.kind}">${kinds[event.kind]}</span><span class="device-family-label">${escapeHtml(familyNames)}</span>${markupRecent(event)}</span>
      <span class="event-summary">${escapeHtml(note)}</span></span>
      <span class="event-toggle" aria-hidden="true"></span>
    </summary>
    <div class="event-details">
      <p class="link-heading">相关部件 · ${escapeHtml(partNames)}</p>
      ${markupEventEvidence(event)}
      ${markupRelated(event)}
      <a class="event-permalink" href="#${id}">此节点的直达链接</a>
      <a class="event-permalink" href="${eventUrl(event)}">在总时间线中查看</a>
    </div>
  </details></li>`;
}

function renderDeviceTimeline() {
  const family = deviceFamily.querySelector(':checked').value;
  const component = deviceComponent.value;
  const productOnly = deviceProduct.checked;
  const periods = devicePeriods.map(period => ({ ...period, entries: period.entries.filter(entry =>
    (!family || entry.families.includes(family)) && (!component || entry.components.includes(component)) &&
    (!productOnly || entry.event.kind === 'product'),
  ) })).filter(period => period.entries.length);
  const count = periods.reduce((total, period) => total + period.entries.length, 0);
  const filtered = Boolean(family || component || productOnly);
  deviceReset.hidden = !filtered;
  document.querySelector('#device-count').textContent = filtered ? `显示 ${count} / ${devicePeriodByEvent.size} 个节点` : `共 ${count} 个节点`;
  const familyPath = document.querySelector('#device-family-path');
  familyPath.textContent = deviceGuide.familyPaths[family] ?? '';
  familyPath.hidden = !family;
  deviceNavigation.innerHTML = periods.map(period =>
    `<a href="#devices/period/${period.id}"><span>${escapeHtml(period.title)}</span><small>${escapeHtml(period.range)}</small></a>`,
  ).join('');
  const activePeriod = devicePeriodAt(window.location.hash.slice(1));
  if (activePeriod) markCurrentLocation(deviceNavigation, `#devices/period/${activePeriod.id}`);
  const openIds = new Set([...deviceEvents.querySelectorAll('details[open]')].map(element => element.id));
  deviceEvents.innerHTML = count ? periods.map(period => `
    <section class="communication-era" id="devices/period/${period.id}" aria-labelledby="device-heading-${period.id}">
      <header class="era-header">
        <div class="era-header-line"><h3 id="device-heading-${period.id}" tabindex="-1">${escapeHtml(period.title)}</h3><p class="era-range">${escapeHtml(period.range)}</p></div>
        <p>${escapeHtml(period.intro)}</p>
      </header>
      <ol class="communication-entries" role="list">${period.entries.map(entry => markupDeviceEntry(entry, openIds)).join('')}</ol>
    </section>`).join('') : '<p class="empty">没有匹配的节点。可以清除筛选，或查看其他设备与部件组合。</p>';
}

function activatePage(name) {
  for (const [page, element] of Object.entries(pages)) element.hidden = page !== name && !(page === 'home' && name === 'timeline');
  for (const link of document.querySelectorAll('[data-page]')) {
    if (link.dataset.page === name) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

function focusAndScroll(target, focusTarget = target) {
  focusTarget.focus({ preventScroll: true });
  target.scrollIntoView({ block: 'start' });
}

function markCurrentLocation(navigation, href) {
  navigation.querySelector('[aria-current]')?.removeAttribute('aria-current');
  navigation.querySelector(`[href="${href}"]`)?.setAttribute('aria-current', 'location');
}

function markTimelineEra(id) {
  for (const navigation of eraNavigations) markCurrentLocation(navigation, `#era/${id}`);
}

function communicationChapterAt(path) {
  const [section, id, eventId] = path.split('/');
  if (section !== 'communication') return undefined;
  return id === 'event' ? communicationChapterByEvent.get(eventId) : communicationChapters.find(chapter => chapter.id === id);
}

function devicePeriodAt(path) {
  const [section, type, id] = path.split('/');
  if (section !== 'devices') return undefined;
  if (type === 'event') return devicePeriodByEvent.get(id);
  if (type === 'period') return devicePeriods.find(period => period.id === id);
}

function route() {
  const hash = window.location.hash.slice(1);
  if (hash === 'main') return;
  const [section, id] = hash.split('/');
  const devicePeriod = devicePeriodAt(hash);
  if (devicePeriod) {
    activatePage('devices');
    if (!document.getElementById(hash)) {
      deviceFilters.reset();
      renderDeviceTimeline();
    }
    const target = document.getElementById(hash);
    if (target) {
      markCurrentLocation(deviceNavigation, `#devices/period/${devicePeriod.id}`);
      if (id === 'event') target.open = true;
      focusAndScroll(target, target.querySelector(id === 'event' ? 'summary' : 'h3'));
    }
    return;
  }
  const communicationChapter = communicationChapterAt(hash);
  if (communicationChapter) {
    activatePage('communication');
    if (!document.getElementById(hash)) {
      communicationFilters.reset();
      renderCommunication();
    }
    const target = document.getElementById(hash);
    if (target) {
      markCurrentLocation(document.querySelector('#communication-chapters'), `#communication/${communicationChapter.id}`);
      if (id === 'event') target.open = true;
      focusAndScroll(target, target.querySelector(id === 'event' ? 'summary' : 'h2'));
    }
    return;
  }
  if (['turning', 'compare', 'routes'].includes(section)) {
    activatePage('paths');
    const target = document.getElementById(hash) ?? document.getElementById(section);
    focusAndScroll(target, target.querySelector('h2, h3'));
    return;
  }
  if (['devices', 'communication', 'paths', 'approach', 'sources', 'method'].includes(section)) {
    const page = section === 'method' ? 'sources' : section;
    activatePage(page);
    if (page === 'devices') markCurrentLocation(deviceNavigation, '#devices');
    if (page === 'communication') markCurrentLocation(document.querySelector('#communication-chapters'), '#communication');
    if (section === 'method') focusAndScroll(document.querySelector('#method'), document.querySelector('#method-title'));
    else {
      document.getElementById(`${page}-title`).focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
    return;
  }

  activatePage('timeline');
  if (section === 'event' && eventIndex.has(id)) {
    if (!document.getElementById(hash)) {
      eventFilters.reset();
      detailModelFilter.checked = detailModelIds.has(id);
      renderTimeline();
    }
    const target = document.getElementById(hash);
    target.open = true;
    markTimelineEra(eventIndex.get(id).era);
    focusAndScroll(target, target.querySelector('summary'));
  } else if (section === 'era' && eras.some(era => era.id === id)) {
    if (!document.getElementById(hash)) {
      eventFilters.reset();
      renderTimeline();
    }
    const target = document.getElementById(hash);
    if (target) {
      markTimelineEra(id);
      focusAndScroll(target, target.querySelector('h3'));
    }
  } else if (section === 'timeline') {
    focusAndScroll(timeline, document.querySelector('#timeline-title'));
  } else if (section === 'home') {
    document.querySelector('#main').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function clearHiddenAnchor(page) {
  const hash = window.location.hash.slice(1);
  if (hash.startsWith(`${page}/`) && !document.getElementById(hash)) {
    window.history.replaceState(window.history.state, '', `#${page}`);
  }
}

eventFilters.addEventListener('input', renderTimeline);
eventFilters.addEventListener('submit', event => event.preventDefault());
resetFilters.addEventListener('click', () => {
  eventFilters.reset();
  renderTimeline();
  eventSearch.focus();
});
toggleDetails.addEventListener('click', () => {
  const willOpen = Boolean(eventList.querySelector('.event:not([open])'));
  for (const element of eventList.querySelectorAll('.event')) element.open = willOpen;
  updateToggleButton();
});
eventList.addEventListener('toggle', updateToggleButton, true);
document.querySelector('#source-form').addEventListener('submit', event => event.preventDefault());
sourceSearch.addEventListener('input', renderSources);
communicationFilters.addEventListener('input', () => {
  renderCommunication();
  clearHiddenAnchor('communication');
});
deviceFilters.addEventListener('input', () => {
  renderDeviceTimeline();
  clearHiddenAnchor('devices');
});
deviceReset.addEventListener('click', () => {
  deviceFilters.reset();
  renderDeviceTimeline();
  deviceFamily.querySelector(':checked').focus();
});
deviceCards.addEventListener('click', event => {
  const button = event.target.closest('[data-device-component]');
  if (!button) return;
  deviceFilters.reset();
  deviceComponent.value = button.dataset.deviceComponent;
  renderDeviceTimeline();
  clearHiddenAnchor('devices');
  focusAndScroll(deviceFilters, deviceComponent);
});
window.addEventListener('hashchange', route);
document.addEventListener('click', event => {
  if (event.button !== 0 || event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return;
  const href = event.target.closest('a[href^="#"]')?.getAttribute('href');
  if (href && href === window.location.hash && href !== '#main') {
    event.preventDefault();
    route();
  }
});
document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey ||
      event.target.matches('input, textarea, select, [contenteditable="true"]')) return;
  if (!pages.sources.hidden || !timeline.hidden) {
    event.preventDefault();
    (pages.sources.hidden ? eventSearch : sourceSearch).focus();
  }
});

const latest = events.at(-1);
if (latest) document.querySelector('#latest').innerHTML = `最晚收录至 <a class="subtle-link" href="${eventUrl(latest)}">${escapeHtml(latest.date)}</a>`;
setupFilters();
renderTimeline();
renderSources();
renderGuides();
renderComparisons();
renderTurningPoints();
renderCommunication();
renderDeviceComponents();
renderDeviceTimeline();
const initialHash = window.location.hash;
route();
if (initialHash) {
  window.addEventListener('load', () => window.requestAnimationFrame(() => {
    if (window.location.hash === initialHash && document.activeElement === document.body) route();
  }), { once: true });
}
