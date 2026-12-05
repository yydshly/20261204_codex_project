(() => {
  const periods = [
    { id: 'origins', start: -Infinity, title: '早期都邑与商周', date: '约前1900年—前770年', intro: '从二里头如何集中工匠与物料，读到商王室怎样征战祭祀、周人怎样联结封国，继而追问王室为什么迁往东方。' },
    { id: 'spring-warring', start: -770, title: '春秋战国', date: '前770—前221年', intro: '周王室东迁后，各国先以会盟争取盟主地位，后来靠变法、征收和兼并扩大力量。沿秦的东进与南下，读地理和治理怎样一起改变胜负。' },
    { id: 'early-empires', start: -221, title: '秦汉与新朝', date: '前221年—220年', intro: '读秦怎样把命令送到县廷，汉如何在郡县与封国之间分配权力，以及边疆开拓、改制和战乱怎样改变立国的条件。' },
    { id: 'north-south-era', start: 220, title: '三国两晋南北朝', date: '220—581年', intro: '沿长江与北方军镇来回读。吴蜀魏从不同地方起家，西晋短暂归并，江南与华北在此后的迁徙和战争中各自重组。' },
    { id: 'sui-tang', start: 581, title: '隋唐', date: '581—907年', intro: '从统一南北和开运河读到唐的扩展与安史之乱。追踪朝廷什么时候能掌握粮运和军队，什么时候必须依赖边镇。' },
    { id: 'competing-states', start: 907, title: '五代与辽宋夏金', date: '907—13世纪初', intro: '从五代的军权交接读到宋的建立，再看辽、夏、金各自怎样立国。会盟、财政和城市的变化，共同塑造了南北并立的局面。' },
    { id: 'mongol-yuan-era', start: 1206, title: '蒙古兴起与元朝', date: '1206—1368年', intro: '与南宋晚期并读蒙古的扩张。征战改变了多国格局，元廷随后必须把城池、人口、港口和粮道接进新的治理秩序。' },
    { id: 'ming-era', start: 1368, title: '明朝', date: '1368—1644年', intro: '从明初重建州县和赋役读起，沿迁都、边防与海路，看到明廷怎样动员钱粮，又怎样在内外压力叠加时失去北京。' },
    { id: 'modern-transition', start: 1644, title: '清初至清中期', date: '1644—1839年', intro: '读清廷怎样接收明朝州县、平定多方政权和扩展边疆，再追查地方征税及筹饷能否支撑长期战事。' },
    { id: 'late-qing', start: 1839, title: '晚清', date: '1839—1912年', intro: '从禁烟与通商条约读到内战、洋务和清末改革。沿军队、学堂与铁路，追踪地方力量和革命组织怎样改变清廷的选择。' },
    { id: 'republic-era', start: 1912, title: '民国时期', date: '1912—1949年', intro: '从临时约法与共和试验出发，接着读到全国性政权的重组、抗日战争、战后谈判和内战，直到1949年的政权更替。' }
  ];
  const entries = [
    ...window.transitionEarly,
    ...window.transitionMiddle,
    ...window.transitionLate
  ].sort((first, second) => first.year - second.year);
  const chapters = periods.map((period, index) => ({
    ...period,
    entries: entries.filter(({ year }) => year >= period.start && year < (periods[index + 1]?.start ?? Infinity))
  }));
  const entriesById = new Map(entries.map((entry) => [entry.id, entry]));
  const handoversByEntry = new Map([
    ...window.handoverEarly, ...window.handoverMiddle, ...window.handoverLate
  ].map((handover) => [handover.entry, handover]));
  const handovers = entries.map(({ id }) => handoversByEntry.get(id)).filter(Boolean);
  const handoverPositions = new Map(handovers.map(({ id }, index) => [id, index]));
  const openings = { ...window.openingEarly, ...window.openingEarlyLater, ...window.openingMiddle, ...window.openingLate };
  const relatedHandovers = new Map();
  for (const handover of handovers) {
    for (const entryId of [...handover.before, ...handover.after]) {
      const related = relatedHandovers.get(entryId) ?? [];
      related.push(handover);
      relatedHandovers.set(entryId, related);
    }
  }
  const turningGuides = {
    origins: [['zhengzhou-bronze-workshops', '早商扩大生产'], ['shang-eastern-campaigns', '商末向东方用兵'], ['western-zhou', '周接收商旧地'], ['zhou-li-gonghe', '王室危机与共和']],
    'spring-warring': [['qi-kuiqiu-alliance', '诸侯会盟'], ['jin-chengpu-balance', '晋楚争夺盟友'], ['wu-yue-jiangnan-rise', '吴越从江南进入争衡'], ['jin-three-families', '三家取得诸侯名分'], ['shang-yang-measure', '秦改征收和军功']],
    'early-empires': [['qin-daze-commands-break', '秦的地方号令失灵'], ['han-wudi-tui-en-and-mobei', '汉武帝推恩与经营河套'], ['han-salt-iron-debate', '汉廷争论战后财赋'], ['han-wang-family-power', '外戚掌握中枢'], ['eastern-han-partisan-prohibitions', '东汉党锢']],
    'north-south-era': [['western-jin-eight-princes', '西晋宗王争夺中央'], ['yongjia-and-southward-migration', '洛阳陷落与人口迁徙'], ['former-qin-takes-ye', '前秦吞并前燕'], ['northern-wei-luoyang', '北魏迁都'], ['northern-wei-six-garrisons', '六镇军民起事']],
    'sui-tang': [['sui-liyang-rupture', '隋军从辽东撤回'], ['talas-and-frontier-overstretch', '盛唐多线用兵'], ['tang-two-tax-adjustment', '战后改征两税'], ['yuanhe-huaixi-recovery', '朝廷再争地方任命'], ['tang-ganlu-and-factionalism', '甘露之变与宦官掌禁军'], ['tang-court-moved-luoyang', '唐廷被迫迁都']],
    'competing-states': [['li-yu-jinling-wuyue', '南唐和吴越的不同交接'], ['fu-bi-liao-increase-payment', '宋辽盟约遇到新的压力'], ['yuanyou-service-law-reversal', '新法在朝廷反复'], ['song-jin-maritime-alliance', '宋选择联金攻辽'], ['longxing-campaign-fu-li', '南宋再战与议和'], ['southern-song-huizi-inflation', '开禧筹饷与会子信用']],
    'mongol-yuan-era': [['cai-zhou-duanping-strains', '宋蒙灭金后转向竞争'], ['xiangyang-han-river-cutoff', '襄阳失守打开江路'], ['yuan-imperial-exams', '元朝重开科举'], ['yuan-two-capitals-war', '两都争夺继承'], ['jia-lu-river-red-turbans', '征役叠加水患']],
    'ming-era': [['yu-qian-beijing-defense', '土木堡战败后守京'], ['tianshun-restoration', '英宗复位'], ['longqing-mongol-treaty', '开放北边互市'], ['zhang-juzheng-fiscal-registers', '重核赋税'], ['late-ming-mine-tax-and-factions', '矿监税使与江南抗税'], ['sarhu-military-tax', '辽东战事加重征收']],
    'modern-transition': [['yongzheng-land-tax', '按地征丁银'], ['qing-grand-council-and-population', '军机处与州县负担'], ['qianlong-yili', '西北扩张'], ['qianlong-canton-rules', '调整海贸口岸'], ['macartney-trade-petitions', '英清争论通商安排'], ['qing-fiscal-pressure', '长期用兵转向捐纳']],
    'late-qing': [['nanking-treaty-1842', '战后条约改变港口秩序'], ['xinyou-tongzhi-reorganization', '宫廷与地方重组权力'], ['sino-japanese-war-shimonoseki', '甲午战败'], ['qing-constitutional-timetable', '立宪期限与地方期待']],
    'republic-era': [['republic-parliament-and-loan', '议会与政府争夺权力'], ['nationalist-communist-split-1927', '北伐联盟破裂'], ['xian-negotiations', '内战与抗日重新排序'], ['civil-war-land-reform-mobilization', '土地改革与战时供给'], ['gold-yuan-war-finance', '内战时的币制危机']]
  };
  const politicalLandscapes = {
    estates: '都邑与封国',
    divided: '多方并立为主',
    empire: '王朝统合为主',
    changing: '格局多次转换'
  };
  const overviewPeriods = {
    origins: ['商周', 'estates'],
    'spring-warring': ['春秋战国', 'divided'],
    'early-empires': ['秦汉', 'empire'],
    'north-south-era': ['三国南北朝', 'divided'],
    'sui-tang': ['隋唐', 'empire'],
    'competing-states': ['五代宋辽', 'divided'],
    'mongol-yuan-era': ['蒙古元朝', 'changing'],
    'ming-era': ['明', 'empire'],
    'modern-transition': ['清初中期', 'empire'],
    'late-qing': ['晚清', 'empire'],
    'republic-era': ['民国', 'changing']
  };

  const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);

  function linkList(links) {
    return `<ul>${links.map(({ label, href, related, kind }) => `<li><a href="${escape(href)}">${escape(label)}</a>${
      related ? ` · <a href="${escape(related.href)}">${escape(related.label)}</a>` : ''
    }${kind === 'research' ? ' <small>研究</small>' : ''}</li>`).join('')}</ul>`;
  }

  function storyLinks(ids) {
    return ids.map((id) => ({ label: entriesById.get(id).sceneTitle, href: `#${id}` }));
  }

  function renderEraOverview() {
    const cellWidth = 100;
    document.getElementById('era-overview-legend').innerHTML = Object.entries(politicalLandscapes)
      .map(([type, label]) => `<li><span class="landscape-${type}" aria-hidden="true"></span>${label}</li>`).join('');
    document.getElementById('era-overview-strip').innerHTML =
      `<svg viewBox="0 0 ${chapters.length * cellWidth} 68" aria-label="按时期查难题与交接">${chapters.map((period, index) => {
        const [shortTitle, type] = overviewPeriods[period.id];
        const periodHandovers = period.entries.map(({ id }) => handoversByEntry.get(id)).filter(Boolean);
        return `<g transform="translate(${index * cellWidth},0)">
          <a class="overview-period landscape-${type}" href="#challenge-${period.id}" aria-label="${escape(period.title)}，${politicalLandscapes[type]}，${periodHandovers.length}处交接">
            <rect x="2" y="3" width="96" height="29" rx="2"></rect>
            <text x="50" y="22" text-anchor="middle">${shortTitle}</text>
          </a>
          ${periodHandovers.map(({ id, date, title }, position) =>
            `<a class="overview-handover" href="#handover-${escape(id)}" aria-label="${escape(`${date} ${title}`)}" transform="translate(${(position + 1) * cellWidth / (periodHandovers.length + 1)},47)">
              <title>${escape(`${date} ${title}`)}</title>
              <circle class="overview-hit" r="7"></circle><circle class="overview-dot" r="2.7"></circle>
            </a>`).join('')}
        </g>`;
      }).join('')}</svg>`;
  }

  function renderDecision(periodId) {
    const { date, title, debate, choice, result, story, sources } = window.eraDecisions[periodId];
    return `<details class="era-decision" id="decision-${periodId}">
      <summary>决策细读 · ${escape(title)}</summary>
      <div class="decision-body">
        <p class="challenge-date">${escape(date)}</p>
        <dl class="decision-account">
          <div><dt>当时有哪些办法</dt><dd>${escape(debate)}</dd></div>
          <div><dt>为什么这样选</dt><dd>${escape(choice)}</dd></div>
          <div><dt>后来怎么样</dt><dd>${escape(result)}</dd></div>
        </dl>
        <nav class="decision-links" aria-label="史事及史料">${linkList([story, ...sources])}</nav>
      </div>
    </details>`;
  }

  function renderChallenge(period, nextPeriod) {
    const { title, stakes, steps, comparisons, outcome, handoff, sources } = window.eraChallenges[period.id];
    const next = nextPeriod
      ? { label: `下一时期 · ${nextPeriod.title}`, href: `#challenge-${nextPeriod.id}` }
      : { label: '接读1949年后的接管', href: '#opening-republic-to-prc-mainland-handover' };
    return `<details class="era-challenge" id="challenge-${period.id}">
      <summary>首要难题 · ${escape(title)}</summary>
      <div class="challenge-body">
        <p>${escape(stakes)}</p>
        <h4>各方怎样应对</h4>
        <ol class="challenge-steps" role="list">${steps.map(({ date, title, text, href }) => `<li>
          <span class="challenge-date">${escape(date)}</span>
          <div><h5><a href="${escape(href)}">${escape(title)}</a></h5><p>${escape(text)}</p></div>
        </li>`).join('')}</ol>
        ${renderDecision(period.id)}
        ${comparisons ? `<h4>同一时期的不同处境</h4>
          <dl class="challenge-comparison">${comparisons.map(({ label, text, href }) => `<div>
            <dt>${href ? `<a href="${escape(href)}">${escape(label)}</a>` : escape(label)}</dt><dd>${escape(text)}</dd>
          </div>`).join('')}</dl>` : ''}
        <h4>成效与代价</h4><p>${escape(outcome)}</p>
        <h4>下一时期接到什么</h4><p>${escape(handoff)}</p>
        <details class="handover-sources"><summary>参考出处与延伸阅读</summary>${linkList(sources)}</details>
        <nav class="opening-next" aria-label="沿年代读治理难题">
          <a href="#challenge-index">↑ 回难题索引</a>
          <a href="${escape(next.href)}">${escape(next.label)} →</a>
        </nav>
      </div>
    </details>`;
  }

  function renderOpening(handover, nextHandover) {
    const opening = openings[handover.id];
    if (!opening) return '';
    const { title, date, scene, institutions, legacy, context, links, sources } = opening;
    const archaeology = handover.kind === 'archaeology';
    return `<details class="opening" id="opening-${escape(handover.id)}">
      <summary>${archaeology ? '都邑怎样维持' : '接手之后'} · ${escape(title)}</summary>
      <div class="opening-body">
        <p class="handover-date">${escape(date)}</p>
        <p class="opening-scene">${escape(scene)}</p>
        <dl class="handover-account">
          <div><dt>${archaeology ? '延续与变化' : '沿用与改制'}</dt><dd>${escape(institutions)}</dd></div>
          <div><dt>${archaeology ? '后来怎样变化' : '难题后来怎样发展'}</dt><dd>${escape(legacy)}</dd></div>
        </dl>
        ${context ? `<div class="handover-context">
          <h6>周边变化 · ${escape(context.title)} <span>${escape(context.date)}</span></h6>
          <p>${escape(context.text)}</p>
        </div>` : ''}
        <nav class="opening-links" aria-label="追读后续史事">${linkList(links)}</nav>
        <details class="handover-sources"><summary>开局史料</summary>${linkList(sources)}</details>
        <nav class="opening-next" aria-label="在交接和开局之间串读">
          <a href="#handover-${escape(handover.id)}">↑ 回看这次交接</a>
          ${nextHandover && openings[nextHandover.id] ? `<a href="#opening-${escape(nextHandover.id)}">下一处开局 · ${escape(openings[nextHandover.id].title)} →</a>` : ''}
        </nav>
      </div>
    </details>`;
  }

  function renderHandover(handover) {
    const id = escape(handover.id);
    const context = handover.context;
    const archaeology = handover.kind === 'archaeology';
    const reignYears = handover.reignYears ?? [entriesById.get(handover.entry).year];
    const reignLinks = reignYears.filter((year) => year >= -221 && year <= 1917).map((year) => ({
      label: year < 0 ? `公元前${-year}年` : `${year}年`, href: `rulers.html#year-${year}`
    }));
    const next = storyLinks(handover.after);
    if (handover.further) next.push(handover.further);
    const position = handoverPositions.get(handover.id);
    const previousHandover = handovers[position - 1];
    const nextHandover = handovers[position + 1];
    return `<section class="handover" id="handover-${id}" aria-labelledby="handover-title-${id}">
      <header>
        <p class="handover-date">${archaeology ? '都邑更替' : '政权交接'} · ${escape(handover.date ?? entriesById.get(handover.entry).sceneDate)}</p>
        <h5 id="handover-title-${id}" tabindex="-1">${escape(handover.title)}</h5>
      </header>
      <dl class="handover-account">
        <div><dt>${archaeology ? '旧中心怎样变化' : '旧政权为什么撑不住'}</dt><dd>${escape(handover.loss)}</dd></div>
        <div><dt>${archaeology ? '新中心靠什么发展' : '新政权靠什么接得住'}</dt><dd>${escape(handover.takeover)}</dd></div>
        <div><dt>${archaeology ? '延续了什么，还有哪些待考' : '接过的制度和难题'}</dt><dd>${escape(handover.inheritance)}</dd></div>
      </dl>
      <div class="handover-context">
        <h6>同期周边 · ${escape(context.title)} <span>${escape(context.date)}</span></h6>
        <p>${escape(context.text)}</p>
      </div>
      <nav class="handover-path" aria-label="${escape(handover.title)}的前后史事">
        <div><p>交接之前</p>${linkList(storyLinks(handover.before))}</div>
        <div><p>交接之后</p>${linkList(next)}</div>
      </nav>
      <details class="handover-sources"><summary>交接史料</summary>${linkList(handover.sources)}</details>
      ${renderOpening(handover, nextHandover)}
      <nav class="handover-adjacent" aria-label="沿时间线读交接">
        ${previousHandover ? `<a href="#handover-${escape(previousHandover.id)}" aria-label="上一处交接：${escape(previousHandover.title)}">← 上一处交接</a>` : ''}
        ${nextHandover ? `<a class="next-story" href="#handover-${escape(nextHandover.id)}">下一处交接 · ${escape(nextHandover.title)} →</a>` : ''}
      </nav>
      ${reignLinks.length ? `<nav class="handover-reigns" aria-label="并读交接当年的君主">并读君主与治理
        ${reignLinks.map(({ label, href }) => `<a href="${href}">${label}</a>`).join('')}
      </nav>` : ''}
    </section>`;
  }

  function renderEntry(entry) {
    const date = escape(entry.date).replaceAll('—', '—</span><wbr><span>');
    const handover = handoversByEntry.get(entry.id);
    const related = relatedHandovers.get(entry.id) ?? [];
    return `<article class="entry" id="${escape(entry.id)}" aria-labelledby="title-${escape(entry.id)}">
      <div class="entry-time">
        <p class="entry-date"><span>${date}</span></p>
        <a class="permalink" href="#${escape(entry.id)}" aria-label="${escape(entry.sceneTitle)}的直达链接">本段链接</a>
      </div>
      <div class="entry-content">
        <header class="entry-header">
          <p class="scene-date">${escape(entry.sceneDate)}</p>
          <h4 id="title-${escape(entry.id)}" tabindex="-1">${escape(entry.sceneTitle)}</h4>
          ${(entry.people ?? []).length ? `<ul class="entry-people" aria-label="关键人物" role="list">
            ${entry.people.map((name) => `<li><button type="button" data-person="${escape(name)}" aria-pressed="false">${escape(name)}</button></li>`).join('')}
          </ul>` : ''}
        </header>
        <div class="story-body">
        <p class="scene-lead">${escape(entry.scene)}</p>
        <div class="entry-body">
          <div class="mainline">
            <h5>${escape(entry.title)}</h5>
            <p class="entry-question">${escape(entry.question)}</p>
            <p>${escape(entry.rise)}</p>
            ${entry.choice ? `<div class="entry-choice">
              <h6>${entry.people?.length ? '当时的选择' : '从材料能看出什么'}</h6>
              <p>${escape(entry.choice)}</p>
            </div>` : ''}
            <p>${escape(entry.turn)}</p>
          </div>
          <aside class="neighbor" aria-label="同期周边">
            <p class="neighbor-heading">同期周边</p>
            ${entry.neighbors.map(({ name, date, text }) => `<div class="neighbor-item">
              <p><strong>${escape(name)}</strong><span>${escape(date)}</span></p>
              <p>${escape(text)}</p>
            </div>`).join('')}
          </aside>
        </div>
        <details>
          <summary>兴衰阶段 · ${escape(window.transitionAnalysis.phases[entry.phase])}</summary>
          <ul>
            ${entry.factors.map(({ type, direction, note }) => `<li><strong>${escape(window.transitionAnalysis.factors[type])} · ${escape(window.transitionAnalysis.directions[direction])}</strong>　${escape(note)}</li>`).join('')}
          </ul>
          ${entry.debate?.length ? `<h5>史学解释</h5><ul>
            ${entry.debate.map(({ by, view, source }) => `<li><strong>${escape(by)}</strong>　${escape(view)} ${linkList([source])}</li>`).join('')}
          </ul>` : ''}
        </details>
        <details>
          <summary>史料与延伸阅读</summary>
          <div class="references">
            <div><p>站内专题</p>${linkList(entry.read)}</div>
            <div><p>参考出处</p>${linkList(entry.sources)}</div>
          </div>
        </details>
        </div>
        ${handover ? renderHandover(handover) : ''}
        <footer class="entry-handoff">
          <p>${escape(entry.handoff)}</p>
          <div class="adjacent"></div>
        </footer>
        ${related.length ? `<div class="related-handover"><p>相关交接</p>${linkList(related.map(({ id, title }) => ({ label: title, href: `#handover-${id}` })))}</div>` : ''}
      </div>
    </article>`;
  }

  const eraNav = document.getElementById('era-links');
  eraNav.innerHTML = chapters.map((period) => `
    <a href="#${period.id}"><span>${period.date}</span>${period.title}</a>
  `).join('');

  const challengeIndex = document.getElementById('challenge-index');
  renderEraOverview();
  document.getElementById('challenge-links').innerHTML = chapters.map(({ id, title }) => `
    <li><a href="#challenge-${id}"><span>${escape(title)}</span>${escape(window.eraChallenges[id].title)}</a></li>
  `).join('');
  document.getElementById('challenge-route-list').innerHTML = window.challengeRoutes.map(({ title, text, links }) => `
    <section class="challenge-theme">
      <h4>${escape(title)}</h4>
      <p>${escape(text)}</p>
      ${linkList(links)}
    </section>
  `).join('');
  const handoverIndex = document.getElementById('handover-index');
  handoverIndex.querySelector('summary').textContent = `交接索引 · ${handovers.length} 处`;
  document.getElementById('handover-links').innerHTML = chapters.map((period) => {
    const periodHandovers = period.entries.map(({ id }) => handoversByEntry.get(id)).filter(Boolean);
    if (!periodHandovers.length) return '';
    return `<div><p>${escape(period.title)}</p><ul>${periodHandovers.map(({ id, date, title }) => `<li>
      <span>${escape(date)}</span><a href="#handover-${escape(id)}">${escape(title)}</a>
      ${openings[id] ? `<a class="opening-index-link" href="#opening-${escape(id)}" aria-label="读开局 · ${escape(openings[id].title)}">读开局 →</a>` : ''}
    </li>`).join('')}</ul></div>`;
  }).join('');

  const timeline = document.getElementById('entries');
  timeline.innerHTML = chapters.map((period, index) => `
    <section class="period" id="${period.id}" aria-labelledby="title-${period.id}">
      <header class="period-header">
        <p>${period.date}</p>
        <h3 id="title-${period.id}" tabindex="-1">${period.title}</h3>
        <p class="period-intro">${period.intro}</p>
        <nav class="period-guide" aria-label="${period.title}的关键转折">
          <p>关键转折</p>
          <ol role="list">${turningGuides[period.id].map(([id, label]) => `<li><a href="#${id}">${label}</a></li>`).join('')}</ol>
        </nav>
      </header>
      ${renderChallenge(period, chapters[index + 1])}
      <ol class="entry-list" role="list">
        ${period.entries.map((entry) => `<li>${renderEntry(entry)}</li>`).join('')}
      </ol>
    </section>
  `).join('');

  const search = document.getElementById('timeline-search');
  const status = document.getElementById('search-status');
  const person = document.getElementById('person-filter');
  const jump = document.getElementById('story-jump');
  const eraJump = document.getElementById('era-jump');
  const clear = document.getElementById('clear-filters');
  const outlineView = document.getElementById('outline-view');
  const challengePeriodNav = document.getElementById('challenge-period-nav');
  const challengeRoutes = document.getElementById('challenge-routes');
  const overview = document.getElementById('era-overview');
  const searchText = (values) => values.join(' ').toLocaleLowerCase();
  eraJump.insertAdjacentHTML('beforeend', chapters.map((period) => `
    <option value="${period.id}">${period.title} · ${period.date}</option>
  `).join(''));
  jump.insertAdjacentHTML('beforeend', chapters.map((period) => `
    <optgroup label="${escape(period.title)}">
      ${period.entries.map((entry) => `<option value="${escape(entry.id)}">${escape(entry.sceneDate)} · ${escape(entry.sceneTitle)}</option>`).join('')}
    </optgroup>
  `).join(''));

  const people = new Map();
  const records = entries.map((entry) => {
    const article = document.getElementById(entry.id);
    const names = entry.people ?? [];
    const handover = handoversByEntry.get(entry.id);
    const opening = handover && openings[handover.id];
    for (const name of names) people.set(name, (people.get(name) ?? 0) + 1);
    return {
      entry,
      names,
      hasHandover: Boolean(handover),
      item: article.parentElement,
      handoff: article.querySelector('.entry-handoff p'),
      navigation: article.querySelector('.adjacent'),
      opening: article.querySelector('.opening'),
      text: [entry.date, entry.sceneDate, entry.sceneTitle, entry.scene, entry.title, entry.question, entry.rise, entry.choice, entry.turn,
        window.transitionAnalysis.phases[entry.phase],
        ...entry.factors.flatMap(({ type, note }) => [window.transitionAnalysis.factors[type], note]),
        ...(entry.debate ?? []).flatMap(({ by, view }) => [by, view]),
        ...names, ...entry.neighbors.flatMap(Object.values), ...entry.read.map(({ label }) => label),
        ...(handover ? [handover.date, handover.title, handover.loss, handover.takeover, handover.inheritance, ...Object.values(handover.context)] : [])
      ].join(' ').toLocaleLowerCase(),
      openingText: opening ? [opening.date, opening.title, opening.scene, opening.institutions, opening.legacy,
        ...Object.values(opening.context ?? {})].join(' ').toLocaleLowerCase() : ''
    };
  });
  const nameOrder = new Intl.Collator('zh-u-co-pinyin');
  const sortedPeople = [...people].sort(([first, firstCount], [second, secondCount]) =>
    secondCount - firstCount || nameOrder.compare(first, second));
  person.insertAdjacentHTML('beforeend', [
    ['跨多段核心人物', sortedPeople.filter(([, count]) => count > 1)],
    ['单段出现人物', sortedPeople.filter(([, count]) => count === 1)]
  ].map(([label, group]) => `<optgroup label="${label}">${group.map(([name, count]) =>
    `<option value="${escape(name)}">${escape(name)} · ${count}段</option>`).join('')}</optgroup>`).join(''));

  const periodViews = chapters.map(({ id }) => {
    const section = document.getElementById(id);
    const { title, stakes, steps, comparisons, outcome, handoff } = window.eraChallenges[id];
    const decision = window.eraDecisions[id];
    return {
      id,
      section,
      challenge: section.querySelector('.era-challenge'),
      decision: section.querySelector('.era-decision'),
      guide: section.querySelector('.period-guide'),
      challengeText: searchText([title, stakes, outcome, handoff,
        ...steps.flatMap(({ date, title, text }) => [date, title, text]),
        ...(comparisons ?? []).flatMap(({ label, text }) => [label, text])]),
      decisionText: searchText([decision.date, decision.title, decision.debate, decision.choice,
        decision.result, ...decision.sources.map(({ label }) => label)])
    };
  });
  const routeViews = Array.from(challengeRoutes.querySelectorAll('.challenge-theme'), (section) => ({
    section, text: section.textContent.toLocaleLowerCase()
  }));
  const autoOpened = new Set();
  const eraLinks = new Map([...eraNav.querySelectorAll('a')].map((link) => [link.hash.slice(1), link]));

  function markCurrentEra(id) {
    for (const [periodId, link] of eraLinks) {
      if (periodId === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  }

  if ('IntersectionObserver' in window) {
    const inView = new Set();
    const observer = new IntersectionObserver((changes) => {
      for (const { target, isIntersecting } of changes) {
        if (isIntersecting) inView.add(target.id);
        else inView.delete(target.id);
      }
      const active = periodViews.findLast(({ id, section }) => inView.has(id) && !section.hidden);
      if (active) markCurrentEra(active.id);
    }, { rootMargin: '0px 0px -75% 0px' });
    for (const { section } of periodViews) observer.observe(section);
  }

  function filterTimeline() {
    const query = search.value.toLocaleLowerCase().trim();
    const words = query.split(/\s+/).filter(Boolean);
    const name = person.value;
    const filtered = Boolean(query || name);
    const outline = outlineView.checked && !filtered;
    const openPanels = new Set();
    const matchesText = (text) => words.length && words.every((word) => text.includes(word));
    timeline.classList.toggle('outline-mode', outline);
    const matchesInOrder = records.filter((record) => {
      const matches = (!outline || record.hasHandover) && (!name || record.names.includes(name)) &&
        words.every((word) => record.text.includes(word) || record.openingText.includes(word));
      record.item.hidden = !matches;
      if (matches && words.some((word) => !record.text.includes(word))) openPanels.add(record.opening);
      return matches;
    });
    let challengeCount = 0;
    let decisionCount = 0;
    for (const view of periodViews) {
      const hasStories = Boolean(view.section.querySelector('.entry-list > li:not([hidden])'));
      const matchesChallenge = (!name || hasStories) && matchesText(view.challengeText);
      const matchesDecision = (!name || hasStories) && matchesText(view.decisionText);
      const matchesPeriod = matchesChallenge || matchesDecision;
      view.section.hidden = !hasStories && !matchesPeriod && !outline;
      view.guide.hidden = filtered || outline;
      view.challenge.hidden = filtered && !matchesPeriod;
      if (outline || matchesPeriod) openPanels.add(view.challenge);
      if (outline || matchesDecision) openPanels.add(view.decision);
      if (matchesChallenge) challengeCount++;
      if (matchesDecision) decisionCount++;
    }
    const activeEraLink = eraNav.querySelector('[aria-current="location"]');
    if (activeEraLink && document.getElementById(activeEraLink.hash.slice(1)).hidden) markCurrentEra();
    let routeCount = 0;
    for (const route of routeViews) {
      const match = !name && matchesText(route.text);
      route.section.hidden = filtered && !match;
      if (match) routeCount++;
    }
    challengeIndex.hidden = filtered && !routeCount;
    challengePeriodNav.hidden = overview.hidden = challengeIndex.querySelector(':scope > p').hidden = filtered;
    if (routeCount) openPanels.add(challengeIndex);
    for (const panel of autoOpened) {
      if (openPanels.has(panel)) continue;
      panel.open = false;
      autoOpened.delete(panel);
    }
    for (const panel of openPanels) {
      if (!panel.open) {
        panel.open = true;
        autoOpened.add(panel);
      }
    }
    for (const button of timeline.querySelectorAll('[data-person]')) {
      button.setAttribute('aria-pressed', String(button.dataset.person === name));
    }
    matchesInOrder.forEach((record, index) => {
      const previous = matchesInOrder[index - 1]?.entry;
      const next = matchesInOrder[index + 1]?.entry;
      record.handoff.hidden = filtered || outline;
      record.navigation.innerHTML = `
        ${previous ? `<a href="#${escape(previous.id)}" aria-label="上一段 ${escape(previous.sceneTitle)}">← 上一段</a>` : ''}
        ${next ? `<a class="next-story" href="#${escape(next.id)}">接读 · ${escape(next.sceneTitle)} →</a>` : ''}`;
      record.navigation.parentElement.hidden = (filtered && !previous && !next) || outline;
    });
    clear.hidden = !filtered;
    handoverIndex.hidden = filtered;
    const count = matchesInOrder.length;
    if (outline) status.textContent = `${chapters.length} 个时期，${handovers.length} 处交接`;
    else if (!filtered) status.textContent = `${chapters.length} 个时期，${count} 段史事`;
    else if (count || challengeCount || decisionCount || routeCount) {
      const results = [
        `${count} 段史事`, challengeCount && `${challengeCount} 处时代难题`,
        decisionCount && `${decisionCount} 处决策细读`, routeCount && `${routeCount} 条串读路线`
      ].filter(Boolean).join('，');
      status.textContent = `${name ? `${name} · ` : ''}找到 ${results}`;
    }
    else status.textContent = '没有符合条件的史事。可以换个关键词或清除筛选。';
  }

  function clearFilters() {
    search.value = '';
    person.value = '';
    filterTimeline();
  }

  function scrollToHash() {
    const target = document.getElementById(location.hash.slice(1));
    if (!target || !target.matches('.period, .entry, .handover, .opening, .era-challenge, .era-decision, #handover-index, #challenge-index, #challenge-routes')) return;
    if (outlineView.checked && target.matches('.entry')) {
      document.querySelector('[name="timeline-view"][value="full"]').checked = true;
      filterTimeline();
    }
    if (target.closest('[hidden]') || (target === challengeIndex && search.value.trim())) clearFilters();
    const enclosingDetails = target.parentElement.closest('details');
    if (enclosingDetails) {
      enclosingDetails.open = true;
      autoOpened.delete(enclosingDetails);
    }
    const period = target.closest('.period');
    if (period) {
      markCurrentEra(period.id);
      eraJump.value = period.id;
      jump.value = target.closest('.entry')?.id ?? '';
    }
    if (target.matches('details')) {
      target.open = true;
      autoOpened.delete(target);
      target.querySelector('summary').focus({ preventScroll: true });
    } else {
      target.querySelector('h3, h4, h5').focus({ preventScroll: true });
    }
    target.scrollIntoView();
  }

  search.addEventListener('input', filterTimeline);
  person.addEventListener('change', filterTimeline);
  document.querySelector('.view-choice').addEventListener('change', filterTimeline);
  clear.addEventListener('click', () => {
    clearFilters();
    search.focus();
  });
  for (const menu of [jump, eraJump]) {
    menu.addEventListener('change', () => {
      if (!menu.value) return;
      const hash = `#${menu.value}`;
      if (location.hash === hash) scrollToHash();
      else location.hash = hash;
    });
  }
  timeline.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-person]');
    if (!button) return;
    search.value = '';
    person.value = person.value === button.dataset.person ? '' : button.dataset.person;
    filterTimeline();
    person.focus({ preventScroll: true });
    document.getElementById('timeline').scrollIntoView();
  });
  document.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    const href = event.target.closest('a')?.getAttribute('href');
    if (href === location.hash) scrollToHash();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !event.ctrlKey && !event.altKey && !event.metaKey &&
        !event.isComposing && !event.target.matches('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      search.focus();
    }
  });
  filterTimeline();
  window.addEventListener('hashchange', scrollToHash);
  if (location.hash) requestAnimationFrame(scrollToHash);
})();
