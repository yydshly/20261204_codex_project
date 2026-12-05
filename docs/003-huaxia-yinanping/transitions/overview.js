(() => {
  const entries = new Map([
    ...window.transitionEarly, ...window.transitionMiddle, ...window.transitionLate,
  ].map((entry) => [entry.id, entry]));
  const byId = (id) => document.getElementById(id);
  const escape = (value) => String(value ?? '').replace(/[&<>"']/g, (symbol) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[symbol]);
  const link = ({ label, href }) => `<a href="${escape(href)}">${escape(label)}</a>`;
  const format = new Intl.NumberFormat('zh-CN');
  const number = (value) => value == null ? '—' : format.format(value);
  const yearLabel = (year) => year < 0 ? `前${-year}年` : `${year || 1}年`;
  const range = (from, to) => `${yearLabel(from)}—${yearLabel(to)}`;
  const storyLinks = (nodes) => nodes.map((id) => link({ label: entries.get(id).title, href: '#' + id }));
  const duration = ({ from, to }) => to - from - Number(from < 0 && to > 0);
  const sorters = {
    from: (a, b) => a.from - b.from,
    duration: (a, b) => duration(b) - duration(a),
    peak: (a, b) => (a.peak?.[0] ?? Infinity) - (b.peak?.[0] ?? Infinity),
    endType: (a, b) => a.endType.localeCompare(b.endType, 'zh-CN'),
  };

  function renderDynasties() {
    const sort = sorters[byId('dynasty-sort').value];
    const rows = [...window.transitionDynasties].sort((a, b) => sort(a, b) || a.from - b.from);
    byId('dynasty-table').innerHTML = rows.map((row) => `<tr>
      <th scope="row">${escape(row.name)}</th><td>${range(row.from, row.to)}<br>${duration(row)}年</td>
      <td>${escape(row.founding)}</td><td>${row.peak ? range(...row.peak) : '—'}</td>
      <td>${escape(row.crises.join('、'))}</td><td><strong>${escape(row.endType)}</strong><br>${escape(row.ending)}</td>
      <td><details><summary>${row.nodes.length} 段史事</summary><ul>${storyLinks(row.nodes)
        .map((html) => `<li>${html}</li>`).join('')}</ul></details>
        ${row.sources.map(link).join(' · ')}</td></tr>`).join('');
  }

  const decline = new Map(Object.keys(window.transitionAnalysis.factors).map((type) => [type, 0]));
  for (const entry of entries.values()) {
    for (const { type, direction } of entry.factors) {
      if (direction === 'decline') decline.set(type, decline.get(type) + 1);
    }
  }
  const maximum = Math.max(1, ...decline.values());
  byId('decline-tally').innerHTML = [...decline].sort((a, b) => b[1] - a[1]).map(([type, count]) => `<li>
    <span>${escape(window.transitionAnalysis.factors[type])}</span>
    <meter value="${count}" max="${maximum}" aria-label="${escape(window.transitionAnalysis.factors[type])}"></meter>
    <strong>${count}</strong></li>`).join('');

  const censuses = window.transitionCensuses;
  byId('census-data').innerHTML = censuses.map((row) => `<tr><th scope="row">${yearLabel(row.year)}</th>
    <td><button type="button" data-census-year="${row.year}">${escape(row.name)}</button></td>
    <td>${number(row.households)}</td><td>${number(row.people)}</td>
    <td>${escape(row.note)} ${link(row.source)}</td></tr>`).join('');
  byId('overview-frameworks').innerHTML = window.transitionFrameworks.map(({ name, text, nodes, sources }) => `<article>
    <h3>${escape(name)}</h3><p>${escape(text)}</p>
    <p>${storyLinks(nodes).join(' · ')}</p>
    <p>${sources.map(link).join(' · ')}</p></article>`).join('');

  const areas = new Map(window.transitionTerritorySeries);
  const primaryAreas = ['商', '西周', '东周', '秦', '西汉', '东汉', '曹魏', '西晋', '北魏', '隋', '唐', '北宋', '南宋', '元', '明', '清', '民国大陆政权'];
  const primary = primaryAreas.flatMap((name) => areas.get(name).map((segment) => [...segment, name]));
  byId('area-polity').innerHTML = '<option value="">历代中原与大陆政权样本</option>' +
    [...areas.keys()].map((name) => `<option>${escape(name)}</option>`).join('');

  const start = -1900;
  const end = 1949;
  const x = (year) => 51 + (year - start) * 790 / (end - start);
  const y = (proportion) => 224 - proportion * 184;
  const ticks = [-1900, -1500, -1000, -500, 1, 500, 1000, 1500, 1949];
  const { disasters, conflicts } = window.transitionFrequencies;

  function intervalLines(series, key) {
    const max = Math.max(1, ...series.map(([, , value]) => value));
    return series.map(([from, to, value], index) => {
      const lineY = y(value / max);
      const next = series[index + 1];
      // Draw a join only when the next interval starts immediately after this one.
      const join = next && to + 1 === next[0] && next[3] === series[index][3];
      const right = x(Math.min(to + 1, end));
      const points = `M${x(from)} ${lineY}H${Math.max(x(from) + .5, right)}`;
      const continuation = join ? `V${y(next[2] / max)}` : '';
      return `<path class="series-${key}" d="${points}${continuation}"/>`;
    }).join('');
  }

  function renderChart() {
    const selected = byId('area-polity').value;
    const area = selected ? areas.get(selected).map((row) => [...row, selected]) : primary;
    const unit = byId('census-unit').value;
    const population = censuses.filter((row) => row[unit] != null);
    const max = Math.max(...population.map((row) => row[unit]));
    const points = population.map((row) => [x(row.year), y(row[unit] / max), row]);
    const input = byId('overview-year');
    const selectedYear = input.valueAsNumber;
    const valid = input.validity.valid && Number.isInteger(selectedYear) && selectedYear !== 0;
    const position = valid ? x(selectedYear) : null;
    byId('overview-chart').innerHTML = `<svg viewBox="0 0 870 263" role="img" aria-label="疆域、登记户口、灾害及战事共用时间轴">
      ${[0, .25, .5, .75, 1].map((tick) => `<path class="chart-grid" d="M50 ${y(tick)}H842"/>
        <text x="44" y="${y(tick) + 4}" text-anchor="end">${tick * 100}%</text>`).join('')}
      ${ticks.map((tick) => `<text x="${x(tick)}" y="246" text-anchor="middle">${yearLabel(tick)}</text>`).join('')}
      ${intervalLines(area, 'area')}${intervalLines(disasters, 'disasters')}${intervalLines(conflicts, 'conflicts')}
      <polyline class="series-census census-connector" points="${points.map(([px, py]) => `${px},${py}`).join(' ')}"/>
      ${points.map(([px, py, row]) => `<circle class="series-census" cx="${px}" cy="${py}" r="4">
        <title>${escape(row.name)} · ${number(row[unit])}${unit === 'households' ? '户' : '口'}</title></circle>`).join('')}
      ${position == null ? '' : `<path class="chart-selected" d="M${position} 35V225"/>`}
    </svg>`;
    if (!valid) {
      byId('overview-reading').textContent = '请输入公元前1900年至1949年的整数年份，以负数表示公元前，没有公元0年。';
      return;
    }
    const territory = area.find(([from, to]) => from <= selectedYear && to >= selectedYear);
    const census = censuses.find(({ year }) => year === selectedYear);
    const disaster = disasters.find(([from, to]) => from <= selectedYear && to >= selectedYear);
    const conflict = conflicts.find(([from, to]) => from <= selectedYear && to >= selectedYear);
    byId('overview-reading').textContent = [
      yearLabel(selectedYear),
      territory ? `${territory[3]}疆域约 ${number(territory[2])} 平方公里` : '所选疆域缺少源图',
      census?.[unit] == null ? '所选单位当年无记录' : `${census.name}登记 ${number(census[unit])} ${unit === 'households' ? '户' : '口'}`,
      `${range(...disaster.slice(0, 2))}收录灾害 ${disaster[2]} 件、战事 ${conflict[2]} 件`,
    ].join(' · ');
  }

  byId('dynasty-sort').addEventListener('change', renderDynasties);
  byId('area-polity').addEventListener('change', renderChart);
  byId('census-unit').addEventListener('change', renderChart);
  byId('overview-year').addEventListener('change', renderChart);
  byId('census-data').addEventListener('click', (event) => {
    const button = event.target.closest('[data-census-year]');
    if (!button) return;
    byId('overview-year').value = button.dataset.censusYear;
    renderChart();
  });
  renderDynasties();
  renderChart();
})();
