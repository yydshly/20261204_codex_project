(() => {
  'use strict';

  const periods = [
    {id: 'origins', name: '身体、畜力与车轮', date: '远古至公元前 1000 年', intro: '双脚负责走，动物提供拉力，水和车轮接过重量。最早的变化，是人能把更多东西带得更远。'},
    {id: 'routes', name: '古代道路与水网', date: '公元前 1000 年至 1768 年', intro: '道路、驿站和运河把单次出行接成网络。山路、城镇和河道各有能走的工具。'},
    {id: 'power', name: '机器开始出力', date: '1769–1859 年', intro: '蒸汽在道路、铁轨和水上分别试用。与此同时，两轮车和航空分别从转向、平衡与升力起步。'},
    {id: 'machines', name: '轻型车、汽车与城市', date: '1860–1902 年', intro: '车轮、链条和内燃机改变了道路交通，轨道也深入城市。电动道路车很早就参与了竞争。'},
    {id: 'scale', name: '交通进入大规模运行', date: '1903–1968 年', intro: '动力飞行、流水线、集装箱和高速铁路，把能运转的设备变成可以反复承运的系统。'},
    {id: 'modern', name: '接驳、电动化与太空', date: '1969 年以后', intro: '同一程可以换几种交通工具。电池、充电设施、换乘站和航天系统继续改变能去的地方。'},
  ];
  const modes = [
    {id: 'all', name: '全部'}, {id: 'human', name: '步行与人力'}, {id: 'animal', name: '畜力'},
    {id: 'road', name: '道路车辆'}, {id: 'water', name: '水运'}, {id: 'rail', name: '铁路'},
    {id: 'air', name: '航空'}, {id: 'space', name: '航天'},
  ];
  const journeys = [
    {
      name: '山路运粮', caseId: 'wood-ox',
      intro: '山道狭窄时，最后一段的坡度、路宽和脚下稳定，比一辆车能装多少更重要。下面是用于理解接驳的场景示例。',
      steps: [
        ['先到水陆转运处', '在有水路或宽路的地段，可以先用船或大车把物资送到集运点。', 'canal'],
        ['把大批货分小', '在路变窄以前，将粮食分装成人能背、牲口能驮或小车能推的份量。', 'pack'],
        ['带进山道', '按坡度和宽度换成适合的方式。要维持供给，途中还要组织接力与集结。', 'wood-ox'],
      ],
    },
    {
      name: '从小镇进大城', caseId: 'rail-steam',
      intro: '当铁路接过城市之间的长段，站点两端仍需要其他车辆负责短段。',
      steps: [
        ['镇上集客', '马车接上不同村镇和街道，按路线把乘客送往车站。', 'stagecoach'],
        ['铁路接主程', '列车沿固定线路拉多节车厢，运力集中到班次和车站。', 'rail-steam'],
        ['进城后分流', '到站后再用步行、公共马车或城市轨道前往不同街区。', 'metro'],
      ],
    },
    {
      name: '一批货物跨海', caseId: 'container',
      intro: '一个标准箱可以让公路、码头和船共用同一批货的外包装。港口工作的重点变成交换整箱。',
      steps: [
        ['从工厂装箱', '货物装进可吊装的箱体，卡车负责工厂到港口的道路段。', 'container'],
        ['港口吊上船', '吊机对接箱体，船承担跨水域的长段。', 'container'],
        ['到港换路或换轨', '另一端再把整箱交给卡车或铁路，运到目的地以后拆箱。', 'container'],
      ],
    },
    {
      name: '一位今天的旅客', caseId: 'network',
      intro: '起点、城际段和到站后的街区需要不同的速度与覆盖范围。站厅把它们接到一起。',
      steps: [
        ['骑行或公交到站', '短程工具可以接街道和小区，完成出发地到枢纽的一段。', 'pedal-assist'],
        ['城际段坐高铁', '专用轨道和按班次运行的列车，处理固定走廊上的跨城客流。', 'shinkansen'],
        ['到站转地铁或公交', '站厅和接驳通道让旅客换乘，最后还可以步行到街区。', 'network'],
      ],
    },
  ];

  const find = selector => document.querySelector(selector);
  const trials = new Set(['cugnot','rail-steam','drais','glider','wright']);
  const remains = new Set(['walking','canoe','pack','wheel','horse-chariot','sail','han-wheelbarrow']);
  const initialStatus = id => id === 'wood-ox' ? '形制待考' : trials.has(id) ? '试验' : remains.has(id) ? '遗存与图像' : '投入使用';
  const branchGroups = [
    {id: 'stopped', name: '试过后停下', image: 'gyro-monorail', intro: '有的停在模型，有的通过演示，甚至开过线。看卡住它们的是哪一步。'},
    {id: 'short-lived', name: '一度兴起，后来退潮', image: 'concorde', intro: '用过、卖过或营运过。后来需求变了，或有其他办法接手。'},
    {id: 'regional', name: '地方把一种方式用好', image: 'netherlands-cycle', intro: '山地、岛屿、河道和城市各有条件。同一技术在不同地方能有不同的价值。'},
  ];
  const ideaGroups = [
    {id: 'layout', name: '怎样重新布置工具', intro: '重新安排升力、支点、驱动和转向。'},
    {id: 'energy', name: '怎样换一种方式出力', intro: '借风、把动力移到沿线，或让车辆到点补能。'},
    {id: 'flow', name: '怎样重新组织行程', intro: '用路线、平台和借用规则改变一程怎么走。'},
    {id: 'access', name: '怎样让更多人能出行', intro: '从自己操纵工具，到平顺过街和上车。'},
  ];
  const stories = [
    ...window.MOBILITY_EARLY, ...window.MOBILITY_LAND, ...window.MOBILITY_WATER,
    ...window.MOBILITY_MACHINES, ...window.MOBILITY_EXPERIMENTS, ...window.MOBILITY_MODERN, ...window.MOBILITY_WHEELS,
    ...window.MOBILITY_FAILED_LAND, ...window.MOBILITY_SHORT, ...window.MOBILITY_REGIONAL,
    ...window.MOBILITY_IDEA_LAND, ...window.MOBILITY_IDEA_HORIZONS,
    ...window.MOBILITY_IDEA_ACCESS, ...window.MOBILITY_IDEA_PROTOTYPES_LAND, ...window.MOBILITY_IDEA_SYSTEMS,
    ...window.MOBILITY_VEHICLE_BIKES_ELECTRIC, ...window.MOBILITY_VEHICLE_MOTORCYCLES, ...window.MOBILITY_VEHICLE_CARS,
    ...window.MOBILITY_VEHICLE_SPECIALIZED, ...window.MOBILITY_VEHICLE_CHINA_ELECTRIC, ...window.MOBILITY_VEHICLE_CAR_STRUCTURE,
  ].map(story => ({
    status: initialStatus(story.id),
    branch: window.MOBILITY_EXISTING_BRANCHES[story.id],
    idea: window.MOBILITY_EXISTING_IDEAS[story.id],
    ...story,
  })).sort((a, b) => a.year - b.year);
  const byId = new Map(stories.map(story => [story.id, story]));
  const vehicleGuide = window.MOBILITY_VEHICLE_GUIDE;
  const byVehicle = new Map(vehicleGuide.map(vehicle => [vehicle.id, vehicle]));
  const byBranch = new Map(branchGroups.map(group => [group.id, group]));
  const branchStories = new Map(branchGroups.map(group => [group.id, stories.filter(story => story.branch?.kind === group.id)]));
  const byIdea = new Map(ideaGroups.map(group => [group.id, group]));
  const ancientScenarios = [...window.MOBILITY_LAND_SCENARIOS, ...window.MOBILITY_WATER_SCENARIOS];
  const byScenario = new Map(ancientScenarios.map(scenario => [scenario.id, scenario]));
  const scenariosOf = new Map(stories.map(story => [story.id, ancientScenarios.filter(scenario => (
    scenario.tools.some(tool => tool.id === story.id) || scenario.relay.some(leg => leg.id === story.id)
  ))]));
  const byEra = new Map(periods.map(period => [period.id, period]));
  const collections = window.MOBILITY_COLLECTIONS;
  const connections = window.MOBILITY_CONNECTIONS;
  const byCollection = new Map(collections.map(group => [group.id, group]));
  const collectionOf = new Map(collections.flatMap(group => group.stories.map(id => [id, group])));
  const values = window.MOBILITY_VALUES;
  const byValue = new Map(values.map(value => [value.id, value]));
  const valuesOf = new Map(stories.map(story => [story.id, values.filter(value => value.stories.includes(story.id))]));
  const modeNames = new Map(modes.map(mode => [mode.id, mode.name]));
  const timeline = find('#timeline-content');
  const trackNav = find('#track-nav');
  const eraNav = find('#era-nav');
  const clearTrack = find('#clear-track');
  const search = find('#story-search');
  const evidence = find('#evidence-filter');
  const topicFilter = find('#collection-filter');
  const valueFilter = find('#value-filter');
  const branchFilter = find('#branch-filter');
  const ideaFilter = find('#idea-filter');
  const expand = find('#expand-stories');
  const collectionView = find('#collection-view');
  const compareView = find('#compare-view');
  const normalize = value => value.normalize('NFKC').toLowerCase();
  let modeFilter = 'all';
  let expanded = false;

  function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value !== undefined) node.textContent = value;
    return node;
  }

  function button(label, className) {
    const node = element('button', className, label);
    node.type = 'button';
    return node;
  }

  function sourceLink(source) {
    if (!/^https?:\/\//i.test(source.url)) return null;
    const link = element('a', 'source-link', source.label);
    link.href = source.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
  }

  function storyLink(id, title) {
    const link = element('a', 'story-link', title ?? byId.get(id)?.title);
    link.href = `#story-${id}`;
    link.dataset.story = id;
    return link;
  }

  function galleryLink(prefix, id, title) {
    const link = element('a', 'gallery-link', title);
    link.href = `#${prefix}-${id}`;
    link.dataset[prefix] = id;
    return link;
  }

  function thumbnail(id, description = '') {
    const img = element('img');
    img.src = `assets/${id}.webp`;
    img.alt = description;
    img.loading = 'lazy';
    img.width = 640;
    img.height = 400;
    return img;
  }

  function miniCard(story, context) {
    const link = storyLink(story.id, story.title);
    link.className = 'mini-card';
    const body = element('span', 'mini-body');
    body.append(element('small', '', story.date), element('strong', '', story.title));
    if (context) body.append(element('span', 'mini-context', context));
    link.replaceChildren(thumbnail(story.id), body);
    return link;
  }

  function picture(story, {lazy = true, annotate = false} = {}) {
    const figure = element('figure', 'story-figure');
    const image = element('img');
    image.src = `assets/${story.id}.webp`;
    image.alt = story.caption;
    image.width = 640;
    image.height = 400;
    image.decoding = 'async';
    if (lazy) image.loading = 'lazy';
    const caption = element('figcaption');
    const imageKind = story.imageKind ?? (story.status === '图纸与构想' ? '构想示意' : '场景示意');
    caption.append(element('span', 'image-kind', imageKind), element('span', '', story.caption));
    figure.append(image, caption);
    if (annotate) {
      const reading = element('dl', 'picture-reading');
      for (const [label, explanation] of [['人力推车', '握把推行和扶稳'], ['车轮承重', '货不必全由人背'], ['山路限制', '转弯和会车受约束']]) {
        const item = element('div');
        item.append(element('dt', '', label), element('dd', '', explanation));
        reading.append(item);
      }
      figure.append(reading);
    }
    return figure;
  }

  function showVehicle(id) {
    const vehicle = byVehicle.get(id);
    if (!vehicle) return null;
    const panelId = `vehicle-${id}`;
    const view = find('#vehicle-view');
    if (view.firstElementChild?.id === panelId) return view.firstElementChild;
    const panel = element('section', 'vehicle-panel');
    panel.id = panelId;
    const title = element('h3', '', vehicle.name);
    title.id = `${panelId}-title`;
    panel.setAttribute('aria-labelledby', title.id);
    const header = element('header', 'vehicle-panel-header');
    header.append(title, element('p', '', vehicle.intro));
    const jump = button('先看还能怎么发展 ↓', 'text-button');
    header.append(jump);

    const steps = element('ol', 'vehicle-steps');
    for (const [storyId, label, effect] of vehicle.steps) {
      const story = byId.get(storyId);
      const link = storyLink(storyId, label);
      link.className = 'vehicle-step';
      const details = element('div', 'vehicle-step-copy');
      const meta = element('p', 'vehicle-step-meta');
      meta.append(element('span', 'vehicle-step-date', story.date));
      if (['图纸与构想', '试验', '文献记载'].includes(story.status)) meta.append(element('span', '', story.status));
      details.append(meta, element('strong', '', label), element('p', '', effect));
      link.replaceChildren(thumbnail(storyId, story.caption), details);
      const step = element('li');
      step.append(link);
      steps.append(step);
    }

    const footer = element('div', 'vehicle-footer');
    const links = element('div', 'vehicle-extra');
    links.append(...vehicle.related.map(([storyId, label]) => storyLink(storyId, `${label} ↗`)));
    if (vehicle.moreUrl) {
      const link = element('a', 'story-link', `${vehicle.more} ↗`);
      link.href = vehicle.moreUrl;
      links.append(link);
    }
    footer.append(links);

    const extensions = element('section', 'vehicle-extensions');
    const extensionHeading = element('h4', '', '沿这条路线还能怎么发展？');
    extensionHeading.id = `${panelId}-extensions`;
    extensionHeading.tabIndex = -1;
    extensions.setAttribute('aria-labelledby', extensionHeading.id);
    const proposals = element('ul', 'vehicle-proposals');
    for (const [storyId, name, question, check] of vehicle.extensions) {
      const proposal = element('li');
      const verification = element('p', 'vehicle-proposal-check');
      verification.append(element('strong', '', '要验证'), element('span', '', check));
      proposal.append(element('h5', '', name), element('p', '', question), verification, storyLink(storyId, '看这个想法的历史参照 ↗'));
      proposals.append(proposal);
    }
    extensions.append(extensionHeading, proposals);
    jump.addEventListener('click', () => {
      extensions.scrollIntoView({block: 'start'});
      extensionHeading.focus({preventScroll: true});
    });
    panel.append(header, steps);
    if (vehicle.variants) {
      const variants = element('section', 'vehicle-variants');
      const heading = element('h4', '', vehicle.variants.title);
      const cards = element('div', 'vehicle-variant-cards');
      cards.append(...vehicle.variants.cases.map(([storyId, note]) => miniCard(byId.get(storyId), note)));
      variants.append(heading, cards);
      panel.append(variants);
    }
    panel.append(footer, extensions);
    view.replaceChildren(panel);
    for (const link of find('#vehicle-nav').children) {
      if (link.dataset.vehicle === id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    return panel;
  }

  function openVehicle(id, {record = false, focus = false} = {}) {
    const panel = showVehicle(id);
    if (!panel) return;
    const hash = `#${panel.id}`;
    if (record && location.hash !== hash) history.pushState(null, '', hash);
    find('#vehicles').scrollIntoView({block: 'start'});
    if (focus) find('#vehicle-nav [aria-current]').focus({preventScroll: true});
  }

  function setupVehicles() {
    const nav = find('#vehicle-nav');
    for (const vehicle of vehicleGuide) {
      const link = galleryLink('vehicle', vehicle.id, vehicle.name);
      const copy = element('span', 'vehicle-choice-copy');
      copy.append(element('strong', '', vehicle.name), element('span', '', vehicle.summary));
      link.replaceChildren(thumbnail(vehicle.image), copy);
      nav.append(link);
    }
    showVehicle(vehicleGuide[0].id);
  }

  function factList(className, facts) {
    const list = element('dl', className);
    for (const [label, value] of facts) {
      const row = element('div');
      row.append(element('dt', '', label), element('dd', '', value));
      list.append(row);
    }
    return list;
  }

  function branchFacts(branch) {
    return factList('branch-facts', [['解决什么', branch.move], ['遇到什么', branch.limit], ['后来怎样', branch.result]]);
  }

  function ideaFacts(idea) {
    return factList('branch-facts idea-facts', [['提出的问题', idea.question], ['可以借鉴', idea.lesson]]);
  }

  function branchCard(story) {
    const article = element('article', 'branch-card');
    const body = element('div', 'branch-card-body');
    body.append(
      element('p', 'branch-date', `${story.date} · ${story.branch.region}`),
      element('h4', '', story.title),
      branchFacts(story.branch),
      storyLink(story.id, '跳到时间线 ↗'),
    );
    article.append(picture(story), body);
    return article;
  }

  function showBranch(id) {
    const group = byBranch.get(id);
    if (!group) return null;
    const view = find('#branch-view');
    const panelId = `branch-${id}`;
    if (view.firstElementChild?.id === panelId) return view.firstElementChild;
    const panel = element('section', 'branch-panel');
    panel.id = panelId;
    const title = element('h3', '', group.name);
    title.id = `${panelId}-title`;
    title.tabIndex = -1;
    panel.setAttribute('aria-labelledby', title.id);
    const header = element('div', 'branch-panel-header');
    const links = element('div', 'branch-panel-links');
    const reselect = element('a', 'gallery-link', '换一类 ↑');
    reselect.href = '#branch-nav';
    links.append(reselect, galleryLink('outcome', id, '在时间线中看这组 ↗'));
    header.append(title, links);
    const grid = element('div', 'branch-grid');
    grid.append(...branchStories.get(id).map(branchCard));
    panel.append(header, grid);
    view.replaceChildren(panel);
    for (const tile of find('#branch-nav').children) {
      if (tile.dataset.branch === id) tile.setAttribute('aria-current', 'true');
      else tile.removeAttribute('aria-current');
    }
    return panel;
  }

  function openBranch(id, {record = false, focus = false} = {}) {
    const panel = showBranch(id);
    if (!panel) return;
    const hash = `#${panel.id}`;
    if (record && location.hash !== hash) history.pushState(null, '', hash);
    panel.scrollIntoView({block: 'start'});
    if (focus) panel.querySelector('h3').focus({preventScroll: true});
  }

  function setupBranchGuide() {
    const nav = find('#branch-nav');
    nav.replaceChildren(...branchGroups.map(group => {
      const tile = galleryLink('branch', group.id, group.name);
      tile.className = 'branch-choice';
      const copy = element('span', 'branch-choice-copy');
      const heading = element('span', 'branch-choice-heading');
      heading.append(element('strong', '', group.name), element('small', '', `${branchStories.get(group.id).length} 个案例`));
      copy.append(heading, element('span', '', group.intro));
      tile.replaceChildren(thumbnail(group.image), copy);
      return tile;
    }));
    find('#branch-pair').append(
      miniCard(byId.get('hovercraft-channel'), '跨海峡载车客运 · 2000 年退出'),
      miniCard(byId.get('regional-hovercraft'), '岛岸短程 · 客运线路延续'),
    );
    showBranch(branchGroups[0].id);
  }

  function ideaCard(story) {
    const article = element('article', 'branch-card idea-card');
    const body = element('div', 'branch-card-body');
    const meta = element('p', 'idea-meta');
    meta.append(element('span', 'branch-date', story.date), element('span', 'evidence-tag', story.idea.stage));
    body.append(meta, element('h4', '', story.title), ideaFacts(story.idea), storyLink(story.id, '跳到时间线 ↗'));
    article.append(picture(story), body);
    return article;
  }

  function selectIdea(id) {
    const panel = document.getElementById(`idea-${id}`);
    if (!panel || !byIdea.has(id)) return null;
    for (const section of find('#idea-view').children) section.hidden = section !== panel;
    for (const link of find('#idea-nav').children) {
      if (link.dataset.idea === id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    return panel;
  }

  function openIdea(id, {record = false, focus = false} = {}) {
    const panel = selectIdea(id);
    if (!panel) return;
    const hash = `#${panel.id}`;
    if (record && location.hash !== hash) history.pushState(null, '', hash);
    find('#ideas').scrollIntoView({block: 'start'});
    if (focus) find('#idea-nav [aria-current]').focus({preventScroll: true});
  }

  function setupIdeas() {
    const nav = find('#idea-nav');
    const view = find('#idea-view');
    for (const group of ideaGroups) {
      const link = galleryLink('idea', group.id, group.name);
      link.append(element('span', '', group.intro));
      nav.append(link);
      const panel = element('section', 'idea-panel');
      panel.id = `idea-${group.id}`;
      const title = element('h3', 'sr-only', group.name);
      title.id = `${panel.id}-title`;
      panel.setAttribute('aria-labelledby', title.id);
      const timelineLink = element('a', 'idea-time-link', '沿时间线看这个方向 ↗');
      timelineLink.href = `#idea-time-${group.id}`;
      timelineLink.dataset.ideaTime = group.id;
      const grid = element('div', 'branch-grid');
      grid.append(...stories.filter(story => story.idea?.direction === group.id).map(ideaCard));
      panel.append(title, timelineLink, grid);
      view.append(panel);
    }
    selectIdea(ideaGroups[0].id);
  }

  function setupIdeaComparisons() {
    const list = find('#idea-comparison-list');
    const pairs = [
      {
        title: '怎样把台阶从一段行程中拿掉？',
        intro: '街角可以把高差铺成缓坡，车站则要让站台与车门一起对齐。一路上的每个断点都需要处理。',
        cases: [['berkeley-curb-cut', '过街 · 街角用坡面接上路面'], ['grenoble-low-floor', '登车 · 低门槛与站台配合']],
      },
      {
        title: '风能替驾驶者或发动机分担多少？',
        intro: '独轮车用布帆借顺风，旋筒船用转动的圆筒借侧风。判断效果都要看风向和线路。',
        cases: [['sail-wheelbarrow', '平路 · 人仍负责推车和转向'], ['rotor-ship', '海上 · 旋筒能与船舶主机配合']],
      },
    ];
    for (const {title, intro, cases} of pairs) {
      const panel = element('article', 'idea-comparison');
      const cards = element('div', 'idea-comparison-cards');
      cards.append(...cases.map(([id, note]) => miniCard(byId.get(id), note)));
      panel.append(element('h4', '', title), element('p', '', intro), cards);
      list.append(panel);
    }
  }

  function scenarioTool(tool) {
    const story = byId.get(tool.id);
    const card = element('article', 'scene-tool');
    const content = element('div', 'scene-tool-content');
    const facts = element('dl');
    for (const [label, text] of [['怎么用', tool.how], ['为什么选它', tool.why], ['使用限制', tool.limit]]) {
      const row = element('div');
      row.append(element('dt', '', label), element('dd', '', text));
      facts.append(row);
    }
    content.append(element('h5', '', tool.label), facts, storyLink(story.id, `${story.date} · 查看时间线 ↗`));
    card.append(picture(story), content);
    return card;
  }

  function scenarioRelay(scenario) {
    const block = element('div', 'scene-relay');
    const route = element('ol', 'relay-steps');
    route.setAttribute('aria-label', `${scenario.name}的交接顺序`);
    for (const leg of scenario.relay) {
      const story = byId.get(leg.id);
      const item = element('li');
      item.append(thumbnail(story.id), element('h5', '', leg.title), element('p', '', leg.handoff), storyLink(story.id, `时间线例证 · ${story.title} ↗`));
      route.append(item);
    }
    block.append(element('h4', 'scene-heading', '在哪儿换工具？'), element('p', '', scenario.relayNote), route);
    return block;
  }

  function showAncientScenario(id) {
    const scenario = byScenario.get(id);
    if (!scenario) return null;
    const panelId = `scenario-${id}`;
    const view = find('#ancient-scenario-view');
    if (view.firstElementChild?.id === panelId) return view.firstElementChild;
    const panel = element('section', 'scene-panel');
    panel.id = panelId;
    const intro = element('div', 'scene-intro');
    const title = element('h3', '', scenario.name);
    title.id = `${panelId}-title`;
    title.tabIndex = -1;
    panel.setAttribute('aria-labelledby', title.id);
    const decision = element('p', 'scene-decision');
    decision.append(element('strong', '', '怎么选'), element('span', '', scenario.choice));
    const reselect = element('a', 'scene-reselect', '换个场景 ↑');
    reselect.href = '#ancient-scenarios';
    intro.append(title, element('p', '', scenario.context), decision, reselect);
    const opening = element('div', 'scene-opening');
    opening.append(picture(byId.get(scenario.image)), intro);
    const tools = element('div', 'scene-tool-grid');
    tools.append(...scenario.tools.map(scenarioTool));
    const sources = element('details', 'scene-sources');
    const sourceList = element('ul');
    for (const source of scenario.sources) {
      const link = sourceLink(source);
      if (!link) continue;
      const item = element('li');
      item.append(link);
      sourceList.append(item);
    }
    sources.append(element('summary', '', '场景依据与出处'), sourceList);
    panel.append(opening, element('h4', 'scene-heading', '把工具放在一起比'), tools, scenarioRelay(scenario), sources);
    view.replaceChildren(panel);
    for (const choice of find('#ancient-scenario-nav').children) {
      if (choice.dataset.scenario === id) choice.setAttribute('aria-current', 'true');
      else choice.removeAttribute('aria-current');
    }
    return panel;
  }

  function openAncientScenario(id, {record = false, focus = false} = {}) {
    const panel = showAncientScenario(id);
    if (!panel) return;
    const hash = `#${panel.id}`;
    if (record && location.hash !== hash) history.pushState(null, '', hash);
    panel.scrollIntoView({block: 'start'});
    if (focus) panel.querySelector('h3').focus({preventScroll: true});
  }

  function setupAncientScenarios() {
    const nav = find('#ancient-scenario-nav');
    nav.replaceChildren(...ancientScenarios.map(scenario => {
      const tile = galleryLink('scenario', scenario.id, scenario.name);
      tile.className = 'scenario-choice';
      const text = element('span', 'scenario-choice-text');
      text.append(element('strong', '', scenario.name), element('small', '', scenario.rule));
      tile.replaceChildren(thumbnail(scenario.image), text);
      return tile;
    }));
    showAncientScenario(ancientScenarios[0].id);
  }

  function ancientRecord() {
    const panel = element('div', 'ancient-record');
    const heading = element('h4', '', '史书留下的两次运输');
    const list = element('dl');
    const records = [
      ['231 年 · 祁山', '「亮復出祁山，以木牛運」'],
      ['234 年 · 斜谷', '「亮悉大眾由斜谷出，以流馬運」'],
    ];
    for (const [date, quote] of records) {
      const row = element('div');
      row.append(element('dt', '', date), element('dd', '', quote));
      list.append(row);
    }
    panel.append(heading, list, element('p', 'ancient-note', '《三国志》记下工具用于运输的场合。裴松之注还保留了制作文字，部件和形制至今有不同解释。上图呈现山路转运场景。'));
    return panel;
  }

  function relatedPanel(story, feature) {
    const group = collectionOf.get(story.id);
    const links = element('details', 'story-related');
    links.open = feature;
    links.append(element('summary', '', '同类工具与同期方案'));

    const featured = connections.filter(edge => edge.from === story.id || edge.to === story.id)
      .map(edge => [edge.from === story.id ? edge.to : edge.from, edge.note]);
    const seen = new Set([story.id, ...featured.map(([id]) => id)]);
    const closest = candidates => candidates.filter(other => !seen.has(other.id))
      .sort((a, b) => Math.abs(a.year - story.year) - Math.abs(b.year - story.year)).slice(0, 2);
    const siblings = closest(stories.filter(other => collectionOf.get(other.id) === group));
    const neighbors = closest(stories.filter(other => collectionOf.get(other.id) !== group && other.era === story.era));
    const sections = [
      ['可以这样对读', featured.map(([id, note]) => [byId.get(id), note])],
      ['同类工具', siblings.map(other => [other, other.status])],
      ['同一阶段的其他办法', neighbors.map(other => [other, other.status])],
    ];
    for (const [title, items] of sections) {
      if (!items.length) continue;
      const row = element('div', 'relation-row');
      const cards = element('div', 'related-grid');
      cards.append(...items.map(([other, context]) => miniCard(other, context)));
      row.append(element('h4', '', title), cards);
      links.append(row);
    }

    const footer = element('div', 'relation-footer');
    footer.append(galleryLink('collection', group.id, `看全部${group.name}`), galleryLink('compare', story.era, '在同期图板中对照'));
    if (['ancient-carts', 'tricycles'].includes(group.id)) {
      const wheelLink = element('a', 'gallery-link', '对照车轮数与用途');
      wheelLink.href = '#wheel-layouts';
      footer.append(wheelLink);
    }
    for (const scenario of scenariosOf.get(story.id)) {
      footer.append(galleryLink('scenario', scenario.id, `场景 · ${scenario.name}`));
    }
    links.append(footer);
    return links;
  }

  function card(story, index) {
    const feature = story.id === 'wood-ox';
    const article = element('article', feature ? 'story-card story-feature' : 'story-card');
    article.id = `story-${story.id}`;
    article.dataset.track = story.track;
    article.setAttribute('aria-labelledby', `title-${story.id}`);
    const body = element('div', 'story-body');
    const meta = element('div', 'story-meta');
    meta.append(element('span', 'story-date', story.date), element('span', 'story-mode', modeNames.get(story.track)), element('span', 'evidence-tag', story.status));
    const heading = element('h3', 'story-title', story.title);
    heading.id = `title-${story.id}`;
    heading.tabIndex = -1;
    const effect = element('p', 'story-effect');
    effect.append(element('strong', '', '行程的改变'), element('span', '', story.effect));
    const valueLinks = element('div', 'story-values');
    valueLinks.append(...valuesOf.get(story.id).map(value => galleryLink('value', value.id, value.name)));
    if (story.branch) valueLinks.append(galleryLink('branch', story.branch.kind, byBranch.get(story.branch.kind).name));
    if (story.idea) valueLinks.append(galleryLink('idea', story.idea.direction, '创意与启发'));
    for (const vehicle of vehicleGuide.filter(group => group.steps.some(([id]) => id === story.id) || group.variants?.cases.some(([id]) => id === story.id))) {
      valueLinks.append(galleryLink('vehicle', vehicle.id, `${vehicle.name}演变图解`));
    }
    body.append(meta, heading, element('p', 'story-lead', story.lead), effect, valueLinks);
    if (feature) body.append(ancientRecord());

    const details = element('details', 'story-details');
    details.open = expanded;
    details.append(element('summary', '', '怎样运作 · 史料与分享'), element('p', 'story-how', story.how));
    if (story.branch) details.append(branchFacts(story.branch));
    if (story.idea) {
      details.append(element('p', 'idea-stage', `验证阶段 · ${story.idea.stage}`), ideaFacts(story.idea));
    }
    if (story.clue) {
      const clue = element('p', 'story-clue');
      clue.append(element('strong', '', '材料补充'), element('span', '', story.clue));
      details.append(clue);
    }
    const sources = element('ul', 'story-sources');
    for (const ref of story.sources) {
      const link = sourceLink(ref);
      if (link) {
        const item = element('li');
        item.append(link);
        sources.append(item);
      }
    }
    const actions = element('div', 'story-actions');
    const share = button('复制这张展签', 'text-button share-button');
    share.dataset.share = story.id;
    actions.append(share, storyLink(story.id, '展签位置 ↗'));
    details.append(sources, actions);
    body.append(details, relatedPanel(story, feature));
    article.append(picture(story, {lazy: index > 1, annotate: feature}), body);
    return article;
  }

  function renderTimeline() {
    const terms = normalize(search.value).trim().split(/\s+/).filter(Boolean);
    const topic = byCollection.get(topicFilter.value);
    const value = byValue.get(valueFilter.value);
    const branch = byBranch.get(branchFilter.value);
    const idea = byIdea.get(ideaFilter.value);
    const narrowed = modeFilter !== 'all' || evidence.value !== 'all' || topic || value || branch || idea || terms.length > 0;
    const visible = stories.filter(story => {
      const matchesMode = modeFilter === 'all' || story.track === modeFilter;
      const matchesEvidence = evidence.value === 'all' || story.status === evidence.value;
      if (!matchesMode || !matchesEvidence || (topic && collectionOf.get(story.id) !== topic) || (value && !valuesOf.get(story.id).includes(value))) return false;
      if (branch && story.branch?.kind !== branch.id) return false;
      if (idea && story.idea?.direction !== idea.id) return false;
      if (!terms.length) return true;
      const text = normalize([story.title, story.date, story.status, story.lead, story.how, story.effect, story.clue,
        modeNames.get(story.track), collectionOf.get(story.id).name, ...valuesOf.get(story.id).map(item => item.name), ...story.sources.map(source => source.label),
        story.branch && byBranch.get(story.branch.kind).name, ...Object.values(story.branch ?? {}),
        story.idea && byIdea.get(story.idea.direction).name, ...Object.values(story.idea ?? {})].join(' '));
      return terms.every(term => text.includes(term));
    });
    const chapters = [];
    const navigation = [];
    for (const period of periods) {
      const group = visible.filter(story => story.era === period.id);
      if (!group.length) continue;
      const chapter = element('section', 'chapter');
      chapter.id = `chapter-${period.id}`;
      chapter.setAttribute('aria-labelledby', `chapter-title-${period.id}`);
      const title = element('h2', '', period.name);
      title.id = `chapter-title-${period.id}`;
      title.tabIndex = -1;
      const intro = element('header', 'chapter-heading');
      intro.append(element('p', 'chapter-date', period.date), title, element('p', 'chapter-intro', period.intro));
      const grid = element('div', 'story-grid');
      grid.append(...group.map(story => card(story, visible.indexOf(story))));
      chapter.append(intro, grid);
      chapters.push(chapter);
      const link = element('a', 'era-link');
      link.href = `#${chapter.id}`;
      link.append(element('b', '', period.name), element('small', '', period.date));
      navigation.push(link);
    }
    eraNav.replaceChildren(...navigation);
    timeline.replaceChildren(...chapters);
    if (!chapters.length) timeline.append(element('p', 'empty', '没有符合条件的展签。可以改关键词或恢复全展。'));
    find('#story-count').textContent = narrowed ? `显示 ${visible.length} / ${stories.length} 张展签` : `${chapters.length} 章 · ${stories.length} 张图文展签`;
    clearTrack.hidden = !narrowed;
    const context = find('#browse-context');
    context.hidden = !(topic || value || branch || idea);
    context.textContent = [topic?.intro, value?.intro, branch?.intro, idea?.intro].filter(Boolean).join(' ');
    expand.disabled = visible.length === 0;
    expand.textContent = expanded ? '收起全部讲解' : '展开全部讲解';
    expand.setAttribute('aria-expanded', String(expanded));
    for (const node of trackNav.children) node.setAttribute('aria-pressed', String(node.dataset.mode === modeFilter));
  }

  function resetFilters({value = 'all', branch = 'all', idea = 'all'} = {}) {
    modeFilter = 'all';
    search.value = '';
    evidence.value = 'all';
    topicFilter.value = 'all';
    valueFilter.value = value;
    branchFilter.value = branch;
    ideaFilter.value = idea;
    renderTimeline();
  }

  function applyFilters() {
    renderTimeline();
    const chapterOrStory = location.hash.startsWith('#chapter-') || location.hash.startsWith('#story-');
    const staleValue = location.hash.startsWith('#value-') && `#value-${valueFilter.value}` !== location.hash;
    const staleBranch = location.hash.startsWith('#outcome-') && `#outcome-${branchFilter.value}` !== location.hash;
    const staleIdea = location.hash.startsWith('#idea-time-') && `#idea-time-${ideaFilter.value}` !== location.hash;
    if ((chapterOrStory && !document.getElementById(location.hash.slice(1))) || staleValue || staleBranch || staleIdea) history.replaceState(null, '', '#timeline');
  }

  function openStory(id, {record = false, focus = false} = {}) {
    if (!byId.has(id)) return;
    if (!document.getElementById(`story-${id}`)) resetFilters();
    const section = document.getElementById(`story-${id}`);
    const hash = `#${section.id}`;
    if (record && location.hash !== hash) history.pushState(null, '', hash);
    section.scrollIntoView({block: 'start'});
    if (focus) document.getElementById(`title-${id}`).focus({preventScroll: true});
  }

  function openChapter(id, {record = false, focus = false} = {}) {
    if (!byEra.has(id)) return;
    const anchor = `chapter-${id}`;
    if (!document.getElementById(anchor)) resetFilters();
    const section = document.getElementById(anchor);
    if (!section) return;
    if (record && location.hash !== `#${anchor}`) history.pushState(null, '', `#${anchor}`);
    section.scrollIntoView({block: 'start'});
    if (focus) document.getElementById(`chapter-title-${id}`).focus({preventScroll: true});
  }

  function showCollection(id) {
    const group = byCollection.get(id);
    if (!group) return null;
    const panel = element('section', 'collection-panel');
    panel.id = `collection-${id}`;
    const title = element('h3', '', group.name);
    title.tabIndex = -1;
    const cards = element('div', 'collection-stories');
    cards.append(...stories.filter(story => collectionOf.get(story.id) === group).map(story => miniCard(story, story.status)));
    panel.append(title, element('p', '', group.intro), cards);
    collectionView.replaceChildren(panel);
    collectionView.hidden = false;
    for (const tile of find('#collection-grid').children) {
      if (tile.dataset.collection === id) tile.setAttribute('aria-current', 'true');
      else tile.removeAttribute('aria-current');
    }
    return panel;
  }

  function setupCollections() {
    const gallery = find('#collection-grid');
    gallery.replaceChildren(...collections.map(group => {
      const tile = galleryLink('collection', group.id, group.name);
      tile.className = 'collection-tile';
      const body = element('span', 'collection-copy');
      const line = element('span', 'collection-name');
      line.append(element('strong', '', group.name), element('small', '', `${group.stories.length} 张`));
      body.append(line, element('span', '', group.intro));
      tile.replaceChildren(thumbnail(group.image), body);
      return tile;
    }));
  }

  function openFilteredTimeline(hash, filters, {record = false, focus = false} = {}) {
    resetFilters(filters);
    if (record && location.hash !== hash) history.pushState(null, '', hash);
    const section = find('#timeline');
    section.scrollIntoView({block: 'start'});
    if (focus) section.focus({preventScroll: true});
  }

  function openValue(id, options) {
    if (byValue.has(id)) openFilteredTimeline(`#value-${id}`, {value: id}, options);
  }

  function openOutcome(id, options) {
    if (byBranch.has(id)) openFilteredTimeline(`#outcome-${id}`, {branch: id}, options);
  }

  function openIdeaTimeline(id, options) {
    if (byIdea.has(id)) openFilteredTimeline(`#idea-time-${id}`, {idea: id}, options);
  }

  function setupValueGuide() {
    const grid = find('#value-grid');
    grid.replaceChildren(...values.map(value => {
      const link = galleryLink('value', value.id, value.name);
      link.className = 'value-tile';
      const copy = element('span', 'value-copy');
      copy.append(element('strong', '', value.name), element('span', '', value.intro), element('small', '', `看 ${value.stories.length} 张相关展签 ↗`));
      link.replaceChildren(thumbnail(value.image), copy);
      return link;
    }));
  }

  function setupWheelLayouts() {
    const options = window.MOBILITY_LAYOUTS;
    const nav = find('#wheel-nav');
    const view = find('#wheel-view');
    const choices = options.map(layout => {
      const choice = button(layout.label, 'wheel-choice');
      choice.dataset.wheel = layout.id;
      choice.setAttribute('aria-controls', 'wheel-view');
      choice.append(element('small', '', layout.short));
      return choice;
    });
    nav.replaceChildren(...choices);
    function show(index) {
      const layout = options[index];
      for (const [other, choice] of choices.entries()) choice.setAttribute('aria-pressed', String(other === index));
      const body = element('div', 'wheel-notes');
      const facts = element('dl', 'wheel-facts');
      for (const [label, text] of [['承重与出力', layout.support], ['能解决什么', layout.value], ['使用取舍', layout.tradeoff]]) {
        const row = element('div');
        row.append(element('dt', '', label), element('dd', '', text));
        facts.append(row);
      }
      const diagram = element('div', 'support-box');
      const diagramImage = element('div', 'support-plane');
      diagramImage.dataset.layout = layout.id;
      diagramImage.setAttribute('aria-hidden', 'true');
      diagramImage.append(element('span', 'support-front', '前 ↑'));
      for (const [x, y] of layout.points) {
        const point = element('span', 'support-point');
        point.style.left = `${x}%`;
        point.style.top = `${y}%`;
        diagramImage.append(point);
      }
      const diagramCopy = element('div');
      diagramCopy.append(element('strong', '', '从上方看触地点'), element('p', '', layout.diagram));
      diagram.append(diagramImage, diagramCopy);
      body.append(element('h3', '', layout.heading), facts, diagram);
      const examples = element('div', 'wheel-examples');
      examples.append(...layout.stories.map(id => miniCard(byId.get(id), byId.get(id).status)));
      const sheet = element('div', 'wheel-panel');
      sheet.append(picture(byId.get(layout.image)), body);
      view.replaceChildren(sheet, element('h4', 'wheel-examples-title', '看对应的历史实例'), examples);
    }
    choices.forEach((choice, index) => choice.addEventListener('click', () => show(index)));
    show(options.findIndex(layout => layout.id === 'three'));
  }

  function showComparison(id) {
    const period = byEra.get(id);
    if (!period) return null;
    const present = stories.filter(story => story.era === id);
    const panel = element('section', 'compare-panel');
    panel.id = `compare-${id}`;
    const title = element('h3', '', period.name);
    title.tabIndex = -1;
    const heading = element('header', 'compare-period');
    heading.append(title, element('p', '', `${period.date} · ${present.length} 张可对照展签`));
    panel.append(heading);
    const grid = element('div', 'compare-groups');
    for (const group of collections) {
      const related = present.filter(story => collectionOf.get(story.id) === group);
      if (!related.length) continue;
      const cluster = element('details', 'compare-group');
      const head = element('summary');
      const highlight = related.find(story => story.id === group.image) ?? related[0];
      head.append(thumbnail(highlight.id), element('strong', '', group.name), element('small', '', `${related.length} 张展签`));
      const cards = element('div', 'compare-items');
      cards.append(...related.map(story => miniCard(story, story.status)));
      cluster.append(head, cards);
      grid.append(cluster);
    }
    panel.append(grid);
    compareView.replaceChildren(panel);
    for (const choice of find('#compare-nav').children) choice.setAttribute('aria-pressed', String(choice.dataset.compare === id));
    return panel;
  }

  function setupComparison() {
    const nav = find('#compare-nav');
    nav.replaceChildren(...periods.map(period => {
      const choice = button(period.name, 'journey-button');
      choice.dataset.compare = period.id;
      return choice;
    }));
    nav.addEventListener('click', event => {
      const choice = event.target.closest('button[data-compare]');
      if (!choice) return;
      const panel = showComparison(choice.dataset.compare);
      if (location.hash !== `#${panel.id}`) history.pushState(null, '', `#${panel.id}`);
    });
    showComparison('routes');
  }

  function openGallery(prefix, id, {record = false, focus = false} = {}) {
    const panel = prefix === 'compare' ? showComparison(id) : showCollection(id);
    if (!panel) return;
    const hash = `#${panel.id}`;
    if (record && location.hash !== hash) history.pushState(null, '', hash);
    panel.scrollIntoView({block: 'start'});
    if (focus) panel.querySelector('h3').focus({preventScroll: true});
  }

  function setupTimeline() {
    for (const group of collections) topicFilter.add(new Option(group.name, group.id));
    for (const item of values) valueFilter.add(new Option(item.name, item.id));
    for (const group of branchGroups) branchFilter.add(new Option(group.name, group.id));
    for (const group of ideaGroups) ideaFilter.add(new Option(group.name, group.id));
    trackNav.replaceChildren(...modes.map(mode => {
      const node = button(mode.name, 'mode-button');
      node.dataset.mode = mode.id;
      return node;
    }));
    renderTimeline();
    trackNav.addEventListener('click', event => {
      const node = event.target.closest('button[data-mode]');
      if (!node) return;
      modeFilter = node.dataset.mode;
      applyFilters();
    });
    find('#search-form').addEventListener('submit', event => event.preventDefault());
    search.addEventListener('input', applyFilters);
    evidence.addEventListener('change', applyFilters);
    topicFilter.addEventListener('change', applyFilters);
    valueFilter.addEventListener('change', applyFilters);
    branchFilter.addEventListener('change', applyFilters);
    ideaFilter.addEventListener('change', applyFilters);
    expand.addEventListener('click', () => {
      expanded = !expanded;
      for (const details of timeline.querySelectorAll('.story-details')) details.open = expanded;
      expand.textContent = expanded ? '收起全部讲解' : '展开全部讲解';
      expand.setAttribute('aria-expanded', String(expanded));
    });
    clearTrack.addEventListener('click', () => {
      resetFilters();
      if (/^#(?:value|outcome|idea-time)-/.test(location.hash)) history.replaceState(null, '', '#timeline');
      search.focus();
    });
    document.addEventListener('click', event => {
      const link = event.target.closest('a[data-story],a[data-collection],a[data-compare],a[data-value],a[data-scenario],a[data-chapter],a[data-branch],a[data-outcome],a[data-idea],a[data-idea-time],a[data-vehicle]');
      if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      const options = {record: true, focus: true};
      if (link.dataset.story) openStory(link.dataset.story, options);
      else if (link.dataset.collection) openGallery('collection', link.dataset.collection, options);
      else if (link.dataset.compare) openGallery('compare', link.dataset.compare, options);
      else if (link.dataset.value) openValue(link.dataset.value, options);
      else if (link.dataset.scenario) openAncientScenario(link.dataset.scenario, options);
      else if (link.dataset.chapter) openChapter(link.dataset.chapter, options);
      else if (link.dataset.branch) openBranch(link.dataset.branch, options);
      else if (link.dataset.outcome) openOutcome(link.dataset.outcome, options);
      else if (link.dataset.idea) openIdea(link.dataset.idea, options);
      else if (link.dataset.ideaTime) openIdeaTimeline(link.dataset.ideaTime, options);
      else if (link.dataset.vehicle) openVehicle(link.dataset.vehicle, options);
    });
    const jumpToHash = () => {
      if (location.hash.startsWith('#story-')) openStory(location.hash.slice(7));
      else if (location.hash.startsWith('#chapter-')) openChapter(location.hash.slice(9));
      else if (location.hash.startsWith('#collection-')) openGallery('collection', location.hash.slice(12));
      else if (location.hash.startsWith('#compare-')) openGallery('compare', location.hash.slice(9));
      else if (location.hash.startsWith('#value-')) openValue(location.hash.slice(7));
      else if (location.hash.startsWith('#scenario-')) openAncientScenario(location.hash.slice(10));
      else if (location.hash.startsWith('#branch-')) openBranch(location.hash.slice(8));
      else if (location.hash.startsWith('#outcome-')) openOutcome(location.hash.slice(9));
      else if (location.hash.startsWith('#idea-time-')) openIdeaTimeline(location.hash.slice(11));
      else if (location.hash.startsWith('#idea-')) openIdea(location.hash.slice(6));
      else if (location.hash.startsWith('#vehicle-')) openVehicle(location.hash.slice(9));
    };
    if (location.hash) requestAnimationFrame(jumpToHash);
    window.addEventListener('hashchange', jumpToHash);
  }

  function setupJourneys() {
    const nav = find('#journey-nav');
    const view = find('#journey-view');
    const choices = journeys.map(route => button(route.name, 'journey-button'));
    nav.replaceChildren(...choices);
    function show(index) {
      const journey = journeys[index];
      for (const [i, node] of choices.entries()) node.setAttribute('aria-pressed', String(i === index));
      const narrative = element('div', 'journey-copy');
      narrative.append(element('h3', '', journey.name), element('p', 'journey-intro', journey.intro));
      const steps = element('ol', 'journey-steps');
      for (const [title, summary, id] of journey.steps) {
        const row = element('li');
        row.append(element('h4', '', title), element('p', '', summary));
        if (byId.has(id)) row.append(storyLink(id, '看对应展签 ↗'));
        steps.append(row);
      }
      narrative.append(steps);
      if (journey.caseId === 'wood-ox') narrative.append(galleryLink('scenario', 'mountain-grain', '比较山路上的工具和换装点 ↗'));
      const photo = byId.get(journey.caseId);
      view.replaceChildren(narrative);
      if (photo) view.append(picture(photo, {lazy: false}));
    }
    choices.forEach((node, i) => node.addEventListener('click', () => show(i)));
    show(0);
  }

  function setupSourceIndex() {
    const index = new Map();
    for (const [group, kind] of [[stories, 'story'], [ancientScenarios, 'scenario']]) {
      for (const item of group) {
        for (const source of item.sources) {
          if (!index.has(source.url)) index.set(source.url, {source, mentions: []});
          index.get(source.url).mentions.push([kind, item.id]);
        }
      }
    }
    const rows = [];
    for (const {source, mentions: targets} of index.values()) {
      const ref = sourceLink(source);
      if (!ref) continue;
      const row = element('li');
      const mentions = element('div', 'source-mentions');
      mentions.append(...targets.map(([kind, id]) => kind === 'story'
        ? storyLink(id)
        : galleryLink('scenario', id, byScenario.get(id).name)));
      row.append(ref, mentions);
      rows.push(row);
    }
    find('#source-count').textContent = `展开 ${rows.length} 项史料`;
    find('#source-list').replaceChildren(...rows);
  }

  function setupShare() {
    const dialog = find('#share-dialog');
    const fallback = find('#share-text');
    timeline.addEventListener('click', async event => {
      const node = event.target.closest('button[data-share]');
      if (!node) return;
      const story = byId.get(node.dataset.share);
      const text = [
        '人类交通史图览', `${story.date} · ${story.title}`, story.lead, '',
        story.how, story.effect, story.clue, '',
        story.branch && `${byBranch.get(story.branch.kind).name} · ${story.branch.region}`,
        story.branch?.move, story.branch?.limit, story.branch?.result,
        story.idea && `创意与启发 · ${story.idea.stage}`, story.idea?.question, story.idea?.lesson,
        '', '史料', ...story.sources.map(ref => `${ref.label} ${ref.url}`),
      ].filter(value => value !== undefined).join('\n');
      try {
        await navigator.clipboard.writeText(text);
        node.textContent = '已复制';
        find('#share-status').textContent = '展签文字和出处已复制。';
        setTimeout(() => { node.textContent = '复制这张展签'; }, 2300);
      } catch {
        fallback.value = text;
        dialog.showModal();
        fallback.focus();
        fallback.select();
      }
    });
  }

  setupVehicles();
  setupBranchGuide();
  setupIdeas();
  setupIdeaComparisons();
  setupAncientScenarios();
  setupWheelLayouts();
  setupValueGuide();
  setupCollections();
  setupComparison();
  setupTimeline();
  setupJourneys();
  setupSourceIndex();
  setupShare();
})();
