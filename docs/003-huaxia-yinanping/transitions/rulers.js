(() => {
  const regimes = [
    ...window.rulerEarly, ...window.rulerMiddle, ...window.rulerLate, ...window.rulerRegional
  ].sort((a, b) => a.from - b.from);
  const powerParts = [window.powerEarly, window.powerMiddle, window.powerLate];
  const powerCases = powerParts.flatMap((part) => part.cases).sort((a, b) => a.year - b.year);
  const powerTracks = [
    ['藩王能调谁的兵', [
      ['han-jingdi-seven-kingdoms', '西汉七国'], ['western-jin-princes', '西晋诸王'],
      ['jianwen-yan-guards', '建文削藩'], ['kangxi-feudatories', '康熙撤藩']
    ]],
    ['内廷怎样握住宫门和奏章', [
      ['han-he-di-zheng-zhong', '郑众助和帝'], ['dezong-neishi-shence', '德宗与神策军'],
      ['wenzong-ganlu', '甘露之变'], ['wanli-zhang-feng', '冯保与奏章'], ['tianqi-wei-court', '魏忠贤与刑狱']
    ]],
    ['掌兵的人还能不能自行筹饷', [
      ['later-tang-mutiny-treasury', '后唐军饷'], ['song-taizu-junquan', '宋初收兵'],
      ['gaozong-qinhui-general-funds', '南宋调饷'], ['tongzhi-two-palaces', '晚清中枢与督抚']
    ]]
  ];
  const governmentByYear = new Map(powerParts.flatMap((part) => part.comparisons.map((record) => [record.year, record])));
  const relatedMaps = new Map([
    [-206, ['qin-unification', '参看约前250年与约前210年的战国和秦朝疆域图']],
    [263, ['three-kingdoms', '参看东汉与250年魏蜀吴疆域图']],
    [550, ['sui-reunion', '接看587、600年南北统一前后的疆域图']],
    [619, ['sui-reunion', '参看隋末分立之前的587、600年疆域图']],
    [923, ['five-dynasties-923', '对照923年内两幅疆域图，看后梁与后唐的交接']],
    [1004, ['song-jin', '接看1100年宋辽对峙的疆域图']],
    [1127, ['song-jin', '参看1100、1142年宋辽金疆域图']],
    [1253, ['yuan-unification', '参看1142、1300年从多国分立到元的疆域图']],
    [1364, ['yuan-ming', '参看1300、1420年元明变局前后的疆域图']],
    [1644, ['ming-qing', '参看1630、1700年明清易代前后的疆域图']]
  ]);
  const rankName = { e: '在位称帝', r: '其他君主', p: '名位另列' };
  const rankPriority = ['p', 'r', 'e'];
  const epochs = [
    [-221, '秦汉'], [220, '三国两晋南北朝'], [581, '隋唐五代'],
    [960, '宋辽夏金及蒙元'], [1368, '明清及同期政权']
  ];
  const comparisons = [
    [-206, '前206年 秦亡与楚汉分立', '项羽分封诸王，自立为西楚霸王。刘邦以汉王治理巴、蜀与汉中，后来出关争夺三秦。', '#handover-qin-chu-to-han'],
    [263, '263年 魏、蜀、吴', '曹魏能从北方征发军粮进攻，蜀汉仍靠成都与分守各处的军队，吴国则依据江防等待局势变化。', '#handover-shu-han-enters-wei'],
    [550, '550年 东西魏、北齐与南梁', '高洋以东魏的河北官军建立北齐。西魏还以关中为根基，梁朝的建康和江陵则因侯景之乱逐步分开。', '#handover-northern-wei-divides'],
    [619, '619年 隋末唐初', '唐据关中，王世充据洛阳，窦建德在河北立夏，萧铣在江陵用梁号。各方凭已有的军府、州县和粮道维持朝廷。', '#handover-sui-to-tang'],
    [923, '923年 五代十国', '李存勖从河东起家并取得开封。西川、江南等地的政权各有兵粮，改朝后的洛阳仍须分别争取它们。', '#handover-liang-to-later-tang-handover'],
    [1004, '1004年 宋、辽与党项', '宋真宗抵澶州，宋辽于旧历年末议和。辽保有燕云诸州，宋以岁付银绢维持北边和议。西北李德明接手定难军，仍有自己的军府和财源。', '#song-liao-xia'],
    [1127, '1127年 宋、金、西夏', '金攻陷开封并另立张邦昌，赵构在应天府建立行在，西夏继续经营西北州城。三地能调用的官署、兵源和税粮各有范围。', '#handover-northern-to-southern-song-handover'],
    [1253, '1253年 蒙古、南宋与大理', '大理要面对从北面来的蒙古军。南宋主要守沿江和川陕，蒙古攻取洱海后还需借用当地人手才可能向南推进。', '#handover-dali-to-mongol'],
    [1364, '1364年 元末并立', '元廷仍在大都。朱元璋在应天称吴王，张士诚据平江，明玉珍据四川。江南供粮、长江交通和地方军队各由不同一方掌握。', '#jia-lu-river-red-turbans'],
    [1644, '1644年 明、顺、清与南明', '首都北京接连易手，南京也依托明朝旧官署拥立新君。掌握首都、得到地方财赋和能否号令地方军队发生在不同时间。', '#handover-beijing-ming-shun-qing']
  ];
  const sequences = new Map([
    [263, {
      events: [['五月', '曹魏下诏，令邓艾、钟会等进攻蜀汉。'], ['十一月', '刘禅向邓艾投降。吴国孙休仍在位，吴军随后攻向长江上游的永安。']],
      sources: [
        { label: '《三国志》卷四·陈留王纪', href: 'https://zh.wikisource.org/wiki/三國志/卷04' },
        { label: '《晋书》卷五十七·罗宪传', href: 'https://zh.wikisource.org/wiki/晉書/卷057' }
      ]
    }],
    [1127, {
      events: [['三月', '金在开封立张邦昌。'], ['四月', '张邦昌迎元祐皇后孟氏，随后归还宋的受命之宝。'], ['五月初一', '赵构在应天府即帝位。']],
      sources: [
        { label: '《宋史》卷二十四·高宗纪', href: 'https://zh.wikisource.org/zh-hant/宋史/卷024' },
        { label: '《宋史》卷四百七十五·张邦昌传', href: 'https://zh.wikisource.org/wiki/宋史/卷475' }
      ]
    }],
    [1644, {
      events: [
        ['三月十九', '李自成军进入北京，崇祯帝自缢。'],
        ['四月末至五月初二', '山海关战后，李自成撤出北京，多尔衮入城。'],
        ['五月十五', '朱由崧在南京即帝位，弘光朝与北京清廷并立。'],
        ['十月初十', '顺治帝在北京颁登基诏，清廷正式定都北京。']
      ],
      sources: [
        { label: '故宫博物院·清廷迁都北京', href: 'https://www.dpm.org.cn/court/event/159873.html' },
        { label: '故宫博物院·南明弘光政权及其覆灭', href: 'https://www.dpm.org.cn/court/event/159031.html' }
      ]
    }]
  ]);

  const lookup = (id) => document.getElementById(id);
  const encode = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const yearText = (year) => year < 0 ? `公元前${-year}年` : `${year}年`;
  const dates = (first, last) => first === last ? yearText(first) :
    (first < 0 && last < 0 ? `公元前${-first}—前${-last}年` : `${yearText(first)}—${yearText(last)}`);
  const readingHref = (href) => href.startsWith('#') && !/^#(?:year|regime|reign|power)-/.test(href) ? `index.html${href}` : href;
  const linkList = (items) => `<ul>${items.map(({ label, href }) =>
    `<li><a href="${encode(readingHref(href))}">${encode(label)}</a></li>`).join('')}</ul>`;
  const reignId = (id, [name, start, , rank]) =>
    `reign-${id}-${start < 0 ? 'b' : ''}${Math.abs(start)}-${rank}-${name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/-$/, '')}`;
  const regimeByReign = new Map(regimes.flatMap(({ id, reigns }) => reigns.map((row) => [reignId(id, row), id])));
  const casesByReign = new Map();
  const powerReigns = new Map();
  const regimesById = new Map(regimes.map((regime) => [regime.id, regime]));
  for (const story of powerCases) {
    const links = new Map();
    for (const [regimeId, name] of story.targets) {
      for (const row of (regimesById.get(regimeId)?.reigns ?? []).filter(([title]) => title.includes(name))) {
        const id = reignId(regimeId, row);
        const cases = casesByReign.get(id) ?? [];
        cases.push(story);
        casesByReign.set(id, cases);
        links.set(id, { label: `${row[0]} · ${dates(row[1], row[2])}`, href: `#${encodeURIComponent(id)}` });
      }
    }
    powerReigns.set(story.id, [...links.values()]);
  }

  function count(sets) {
    const people = new Map();
    for (const { id, reigns } of sets) {
      for (const [name, , , rank, , , , , personKey] of reigns) {
        const key = personKey ?? `${id}/${name}`;
        if (!people.has(key) || rankPriority.indexOf(rank) > rankPriority.indexOf(people.get(key))) {
          people.set(key, rank);
        }
      }
    }
    const totals = { e: 0, r: 0, p: 0 };
    for (const rank of people.values()) totals[rank]++;
    return totals;
  }

  const totals = count(regimes);
  lookup('ruler-totals').innerHTML = Object.entries(totals).map(([rank, value]) =>
    `<div><dt>${rankName[rank]}（人）</dt><dd>${value}</dd></div>`).join('');
  const form = lookup('year-form');
  const yearInput = lookup('ruler-year');
  const regimeInput = lookup('ruler-regime');
  const queryInput = lookup('ruler-query');
  const directory = lookup('ruler-directory');
  const status = lookup('ruler-status');
  const clear = lookup('ruler-clear');
  const yearReading = lookup('ruler-year-reading');
  const yearGovernment = lookup('ruler-year-government');
  const examples = lookup('ruler-examples');
  const powerTopic = lookup('power-topic');
  const powerList = lookup('power-cases');
  regimeInput.insertAdjacentHTML('beforeend', epochs.map(([start, label], i) => {
    const matching = regimes.filter(({ from }) => from >= start && from < (epochs[i + 1]?.[0] ?? Infinity));
    return `<optgroup label="${label}">${matching.map(({ id, name }) =>
      `<option value="${encode(id)}">${encode(name)}</option>`).join('')}</optgroup>`;
  }).join(''));
  const exampleYears = new Map(comparisons.map(([year, label]) => [year, label]));
  for (const [year, { title }] of governmentByYear) {
    if (!exampleYears.has(year)) exampleYears.set(year, `${yearText(year)} ${title}`);
  }
  examples.innerHTML = [...exampleYears].sort(([first], [second]) => first - second).map(([year, label]) =>
    `<a href="#year-${year}">${encode(label)}</a>`).join('');
  powerTopic.insertAdjacentHTML('beforeend', ['藩王', '宦官', '外戚与摄政', '权臣', '军镇与统帅']
    .map((topic) => `<option>${topic}</option>`).join(''));
  lookup('power-tracks').innerHTML = powerTracks.map(([title, links]) => `<div>
    <h3>${encode(title)}</h3>${linkList(links.map(([id, label]) => ({ label, href: `#power-${id}` })))}
  </div>`).join('');

  function renderReign(row, id) {
    const [name, first, last, rank, state, people, constraint, result] = row;
    const anchor = reignId(id, row);
    const cases = casesByReign.get(anchor) ?? [];
    return `<article class="ruler-card" id="${encode(anchor)}">
      <header><h3 tabindex="-1"><a href="#${encodeURIComponent(anchor)}">${encode(name)}</a></h3><p>${dates(first, last)} · ${rankName[rank]}</p></header>
      <dl>
        <div><dt>接手国情</dt><dd>${encode(state)}</dd></div>
        <div><dt>相关人物</dt><dd>${encode(people)}</dd></div>
        <div><dt>受到的制约</dt><dd>${encode(constraint)}</dd></div>
        <div><dt>作为与结果</dt><dd>${encode(result)}</dd></div>
      </dl>
      ${cases.length ? `<nav class="ruler-power-links" aria-label="${encode(name)}的掌权与受制案例">
        ${linkList(cases.map((story) => ({ label: `${story.topic} · ${story.title}`, href: `#power-${story.id}` })))}
      </nav>` : ''}
    </article>`;
  }

  function renderRegime(regime, filtered) {
    const { id, name, from, to, note, reigns, links, sources } = regime;
    const counts = Object.entries(count([regime])).filter(([, value]) => value).map(([rank, value]) => `${rankName[rank]} ${value} 人`);
    return `<details class="ruler-regime" id="regime-${encode(id)}"${filtered ? ' open' : ''}>
      <summary>${encode(name)} <span>${dates(from, to)} · ${counts.join(' · ')}</span></summary>
      <div class="ruler-regime-body">
        ${note ? `<p class="regime-note">${encode(note)}</p>` : ''}
        <div class="ruler-cards">${reigns.map((row) => renderReign(row, id)).join('')}</div>
        ${links?.length ? `<nav class="regime-links" aria-label="${encode(name)}的相关史事">${linkList(links)}</nav>` : ''}
        <details class="regime-links"><summary>纪年与史事出处</summary>${linkList(sources)}</details>
      </div>
    </details>`;
  }

  function renderPowerIndex() {
    const stories = powerCases.filter(({ topic }) => !powerTopic.value || powerTopic.value === topic);
    lookup('power-count').textContent = `${stories.length} 段史事，按年代排列`;
    powerList.innerHTML = stories.map((story) => `<details class="power-case" id="power-${encode(story.id)}">
      <summary><span>${encode(story.date)} · ${encode(story.topic)}</span>${encode(story.title)}</summary>
      <div class="power-case-body">
        <p class="power-scene">${encode(story.scene)}</p>
        <dl class="power-facts">
          <div><dt>谁掌握实权</dt><dd>${encode(story.control)}</dd></div>
          <div><dt>皇帝还能怎么选</dt><dd>${encode(story.choice)}</dd></div>
          <div><dt>后来怎样交接</dt><dd>${encode(story.result)}</dd></div>
          ${story.neighbors ? `<div><dt>周边变化</dt><dd>${encode(story.neighbors)}</dd></div>` : ''}
        </dl>
        <div class="power-reading-links">
          <nav aria-label="相关君主"><p>相关君主</p>${linkList(powerReigns.get(story.id))}</nav>
          <nav aria-label="前后史事"><p>前后史事</p>${linkList(story.links)}</nav>
        </div>
        <details class="regime-links"><summary>史料出处</summary>${linkList(story.sources)}</details>
      </div>
    </details>`).join('');
  }

  function renderGovernment(year) {
    const record = governmentByYear.get(year);
    yearGovernment.hidden = !record;
    if (!record) {
      yearGovernment.replaceChildren();
      return;
    }
    const map = relatedMaps.get(year);
    const links = map ? [...record.links, { label: map[1], href: `../geography/index.html#chapter/${map[0]}` }] : record.links;
    yearGovernment.innerHTML = `<details class="government-comparison" open>
      <summary>${encode(record.title)}</summary>
      <div class="government-body">
        <p>${encode(record.frame)}</p>
        <div id="year-history-map" hidden></div>
        <div class="ruler-cards">${record.rows.map(({ name, territory, supply, revenue, offices }) => `<article class="ruler-card">
          <h3>${encode(name)}</h3>
          <dl>
            <div><dt>据点与辖地</dt><dd>${encode(territory)}</dd></div>
            <div><dt>粮道与军需</dt><dd>${encode(supply)}</dd></div>
            <div><dt>税源与负担</dt><dd>${encode(revenue)}</dd></div>
            <div><dt>州县和官署</dt><dd>${encode(offices)}</dd></div>
          </dl>
        </article>`).join('')}</div>
        <nav class="regime-links" aria-label="治理对照的相关史事">${linkList(links)}</nav>
        <details class="regime-links"><summary>治理对照出处</summary>${linkList(record.sources)}</details>
      </div>
    </details>`;
    window.renderGovernanceMap(year, lookup('year-history-map'), map?.[0]);
  }

  function render() {
    const year = yearInput.value ? yearInput.valueAsNumber : null;
    const words = queryInput.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    const regimeFilter = regimeInput.value;
    const filtered = Boolean(year !== null || words.length || regimeFilter);
    const matching = regimes.filter(({ id }) => !regimeFilter || regimeFilter === id).map((regime) => ({
      ...regime,
      reigns: regime.reigns.filter((row) => {
        if (year !== null && (row[1] > year || row[2] < year)) return false;
        if (!words.length) return true;
        const notes = casesByReign.get(reignId(regime.id, row)) ?? [];
        const text = [regime.name, ...row, ...notes.flatMap(({ title, topic, scene, control, choice, result, neighbors }) =>
          [title, topic, scene, control, choice, result, neighbors])].join(' ').toLocaleLowerCase();
        return words.every((word) => text.includes(word));
      })
    })).filter(({ reigns }) => reigns.length > 0);
    const items = matching.reduce((sum, { reigns }) => sum + reigns.length, 0);
    directory.classList.toggle('year-comparison', year !== null);
    directory.innerHTML = matching.map((regime) => renderRegime(regime, filtered)).join('');
    status.textContent = matching.length ? `${year !== null ? yearText(year) + ' · ' : ''}${matching.length} 组政权，${items} 段在位与名位记录` : '没有符合条件的记录，可以换一个年份或关键词。';
    clear.hidden = !filtered;

    const comparison = comparisons.find(([exampleYear]) => year === exampleYear);
    const sequence = sequences.get(year);
    yearReading.hidden = !comparison;
    yearReading.innerHTML = comparison ? `<h3>${comparison[1]}</h3><p>${comparison[2]}</p>
      ${sequence ? `<div class="year-sequence"><h4>当年交接先后（农历）</h4>
        <ol>${sequence.events.map(([date, text]) => `<li><strong>${encode(date)}</strong> ${encode(text)}</li>`).join('')}</ol>
        <details><summary>纪年出处</summary>${linkList(sequence.sources)}</details>
      </div>` : ''}
      <a href="index.html${comparison[3]}">读这次交接与周边变化 →</a>` : '';
    renderGovernment(year);
    for (const example of examples.querySelectorAll('a')) {
      if (example.hash === `#year-${year}`) example.setAttribute('aria-current', 'true');
      else example.removeAttribute('aria-current');
    }
  }

  function route() {
    let hash;
    try {
      hash = decodeURIComponent(location.hash.slice(1));
    } catch {
      return;
    }
    if (hash.startsWith('power-') && powerReigns.has(hash.slice(6))) {
      if (!lookup(hash)) {
        powerTopic.value = '';
        renderPowerIndex();
      }
      const target = lookup(hash);
      target.open = true;
      target.querySelector('summary').focus({ preventScroll: true });
      target.scrollIntoView();
      return;
    }
    if (hash.startsWith('judgment-') && lookup(hash)) {
      const target = lookup(hash);
      target.querySelector('h3').focus({ preventScroll: true });
      target.scrollIntoView();
      return;
    }
    const yearRoute = /^(year|map)-(-?\d+)$/.exec(hash);
    if (yearRoute) {
      const [, part, value] = yearRoute;
      const year = Number(value);
      if (!Number.isInteger(year) || year < Number(yearInput.min) || year > Number(yearInput.max) || !year) return;
      yearInput.value = year;
      yearInput.setCustomValidity('');
      queryInput.value = '';
      regimeInput.value = '';
      render();
      const map = lookup('year-history-map');
      if (part === 'map' && map && !map.hidden) {
        map.querySelector('h3').focus({ preventScroll: true });
        map.scrollIntoView();
      }
      return;
    }
    const id = hash.startsWith('regime-') ? hash.slice(7) : regimeByReign.get(hash);
    if (id && regimes.some((regime) => regime.id === id)) {
      yearInput.value = '';
      yearInput.setCustomValidity('');
      queryInput.value = '';
      regimeInput.value = id;
      render();
      const target = lookup(hash);
      target.querySelector(target.matches('.ruler-card') ? 'h3' : 'summary').focus({ preventScroll: true });
      target.scrollIntoView();
      return;
    }
    if (!hash || hash === 'reigns') {
      yearInput.value = '';
      yearInput.setCustomValidity('');
      queryInput.value = '';
      regimeInput.value = '';
      render();
    }
  }

  yearInput.addEventListener('input', () => yearInput.setCustomValidity(yearInput.value === '0' ? '公元纪年没有第 0 年。' : ''));
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (yearInput.value) {
      const hash = `#year-${yearInput.valueAsNumber}`;
      if (location.hash === hash) route();
      else location.hash = hash;
    } else {
      history.replaceState(null, '', '#reigns');
      render();
    }
  });
  regimeInput.addEventListener('change', render);
  queryInput.addEventListener('input', render);
  clear.addEventListener('click', () => {
    yearInput.value = '';
    yearInput.setCustomValidity('');
    queryInput.value = '';
    regimeInput.value = '';
    history.replaceState(null, '', '#reigns');
    render();
    yearInput.focus({ preventScroll: true });
  });
  powerTopic.addEventListener('change', renderPowerIndex);
  for (const links of [examples, directory, powerList, lookup('power-tracks')]) {
    links.addEventListener('click', (event) => {
      const anchor = event.target.closest('a[href^="#"]');
      if (anchor && event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey &&
          anchor.hash === location.hash) route();
    });
  }
  window.addEventListener('hashchange', route);
  const judgmentFields = [
    ['situation', '国情'], ['constraints', '权力制约'], ['policy', '施政'], ['result', '成就与后果'],
  ];
  function renderJudgments(records) {
    return `<div class="judgment-cards">${records.map((record) => `<article id="judgment-${encode(record.id)}">
      <h3 tabindex="-1">${encode(record.title)}</h3><p class="judgment-date">${encode(record.date)}</p>
      ${record.text ? `<p>${encode(record.text)}</p>` : `<dl class="judgment-fields">
        ${judgmentFields.map(([field, label]) => `<div><dt>${label}</dt><dd>${encode(record[field])}</dd></div>`).join('')}
      </dl>`}
      ${linkList(record.links)}
    </article>`).join('')}</div>`;
  }
  lookup('ruler-judgment-cases').innerHTML = renderJudgments(window.rulerJudgments.filter(({ situation }) => situation));
  lookup('judgment-cases').innerHTML = renderJudgments(window.rulerJudgments.filter(({ text }) => text));
  renderPowerIndex();
  render();
  route();
})();
