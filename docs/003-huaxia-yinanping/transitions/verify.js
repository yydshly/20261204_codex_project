const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const here = __dirname;
const site = path.dirname(here);
const errors = [];
const warnings = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const read = (file) => fs.readFileSync(file, 'utf8');
const run = (file, context) => vm.runInNewContext(read(file), context, { filename: file, timeout: 5000 });
const pairs = ['Early', 'Middle', 'Late'];
const combine = (data, prefix, parts = pairs) => parts.flatMap((part) => data[prefix + part]);
const ids = (rows) => rows.map(({ id }) => id);
const same = (left, right) => left.length === right.length && left.every((key) => right.includes(key));

function unique(values, owner) {
  const seen = new Set();
  for (const value of values) {
    check((typeof value === 'string' && value.length) || Number.isFinite(value), `${owner}: empty identifier`);
    check(!seen.has(value), `${owner}: duplicate ${value}`);
    seen.add(value);
  }
  return seen;
}

function literal(file, name, opening, closing) {
  const source = read(path.join(here, file));
  const definition = source.indexOf(`const ${name} = `);
  const start = source.indexOf(opening, definition);
  const end = source.indexOf('\n  ' + closing, start);
  if (definition < 0 || start < 0 || end < 0) throw new Error(`${file}: missing ${name} configuration`);
  return vm.runInNewContext(`(${source.slice(start, end + '\n  '.length + closing.length)})`, {}, { timeout: 5000 });
}

function visitLinks(value, visit, owner) {
  if (!value || typeof value !== 'object') return;
  const prefix = value.id ? `${owner}/${value.id}` : owner;
  if (typeof value.href === 'string') visit(value.href, prefix);
  for (const child of Object.values(value)) visitLinks(child, visit, prefix);
}

const html = (file) => read(path.join(site, file));
const htmlIds = (markup) => Array.from(markup.matchAll(/\bid=["']([^"']+)["']/g), ([, id]) => id);
const pagePaths = {
  timeline: path.join(here, 'index.html'),
  rulers: path.join(here, 'rulers.html'),
  chronicle: path.join(site, 'index.html'),
  geography: path.join(site, 'geography', 'index.html')
};
const anchors = new Map();

function verifyLink(href, from, owner) {
  if (/^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith('//')) return;
  const [rawFile, rawHash] = href.split('#');
  let file = rawFile ? path.resolve(path.dirname(from), decodeURIComponent(rawFile.split('?')[0])) : from;
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) {
    errors.push(`${owner}: missing file ${href}`);
    return;
  }
  if (!rawHash) return;
  const hash = decodeURIComponent(rawHash);
  if (!anchors.has(file)) anchors.set(file, new Set(htmlIds(read(file))));
  const year = /^year-(-?\d+)$/.exec(hash);
  if (file === pagePaths.rulers && year) {
    const limits = /id="ruler-year"[^>]+min="(-?\d+)"[^>]+max="(\d+)"/.exec(html('transitions/rulers.html'));
    check(Number(year[1]) >= Number(limits?.[1]) && Number(year[1]) <= Number(limits?.[2]) && Number(year[1]) !== 0,
      `${owner}: year outside directory ${href}`);
    return;
  }
  check(anchors.get(file).has(hash), `${owner}: missing anchor ${href}`);
}

function chronologyAnchors() {
  const page = html('index.html');
  const context = { window: {} };
  vm.runInNewContext(page.match(/<script>(window\.HISTORY_PARTS.+?)<\/script>/s)[1], context);
  for (const [, src] of page.matchAll(/<script[^>]+src="([^"]+)"[^>]+data-history=/g)) {
    run(path.join(site, src), context);
  }
  const data = context.window;
  const output = new Set([...htmlIds(page), 'value/index', 'environment/index']);
  for (const part of data.HISTORY_RESEARCH) {
    for (const chapter of part.chapters) output.add('chapter/' + chapter.id);
    for (const panel of part.comparisons ?? []) output.add('parallel/' + panel.id);
  }
  for (const era of [...data.HISTORY_PARTS.flatMap((part) => part.eras), ...data.HISTORY_RESEARCH.flatMap((part) => part.prelude ? [part.prelude] : [])]) {
    for (const story of era.entries) {
      output.add('moment/' + story.id);
      output.add('story/' + story.id);
    }
  }
  for (const [prefix, parts] of [['environment', data.HISTORY_ENVIRONMENT], ['reading', [...data.HISTORY_READING, ...data.HISTORY_GUIDED]]]) {
    function addIds(value) {
      if (!value || typeof value !== 'object') return;
      if (typeof value.id === 'string') output.add(`${prefix}/${value.id}`);
      for (const child of Object.values(value)) addIds(child);
    }
    addIds(parts);
  }
  return output;
}

function yinanpingAnchors(file) {
  const markup = read(file);
  const context = { window: {} };
  for (const [, src, inline] of markup.matchAll(/<script(?:\s+[^>]*?\bsrc="([^"]+)")?[^>]*>([\s\S]*?)<\/script>/g)) {
    if (src === 'timeline.js' || src === 'connections.js') continue;
    if (src) run(path.join(path.dirname(file), src), context);
    else vm.runInNewContext(inline, context, { timeout: 5000 });
  }
  return new Set([
    ...htmlIds(markup),
    ...[...context.window.HUAXIA_CHRONOLOGY.recordsByEra.values()].flat().map(({ id }) => `record-${id}`),
    ...context.window.HUAXIA_EMOTION_STORIES.map(({ record }) => `emotion-story-${record}`),
  ]);
}

function verify() {
  const context = { window: {} };
  for (const name of fs.readdirSync(here).filter((name) => name.endsWith('.js'))) {
    const file = path.join(here, name);
    new vm.Script(read(file), { filename: file });
    if (/^(?:data|handover|opening|era|map|power|rulers|overview)-/.test(name) || name === 'dynasties.js') run(file, context);
  }
  const data = context.window;
  const entries = combine(data, 'transition');
  const handovers = combine(data, 'handover');
  const openingIds = ['Early', 'EarlyLater', 'Middle', 'Late'].flatMap((part) => Object.keys(data['opening' + part]));
  const periods = literal('timeline.js', 'periods', '[', ']');
  const guides = literal('timeline.js', 'turningGuides', '{', '}');
  const entryIds = unique(ids(entries), 'stories');
  unique(ids(data.transitionDynasties), 'dynasties');
  for (const row of data.transitionDynasties) {
    check(row.from <= row.to && row.to <= 1949, `${row.id}: invalid dynasty interval`);
    check(row.peak === null || (row.peak.length === 2 && row.from <= row.peak[0] &&
      row.peak[0] <= row.peak[1] && row.peak[1] <= row.to), `${row.id}: invalid peak interval`);
    check(row.nodes.length > 0 && row.nodes.every((id) => entryIds.has(id)), `${row.id}: invalid dynasty story reference`);
  }
  for (const { name, nodes } of data.transitionFrameworks) {
    check(nodes.length >= 2 && nodes.length <= 3 && nodes.every((id) => entryIds.has(id)),
      `${name}: invalid framework story reference`);
  }
  const handoverIds = [...unique(ids(handovers), 'handovers')];
  const periodIds = [...unique(ids(periods), 'periods')];

  const analysis = data.transitionAnalysis;
  const requiredDebates = new Set([
    'qin-daze-commands-break',
    'wang-mang-coinage',
    'yellow-turban-mobilization',
    'yongjia-and-southward-migration',
    'sui-liyang-rupture',
    'late-tang',
    'huang-chao-and-tang-end',
    'wang-anshi-green-sprouts',
    'southern-song-and-jin',
    'southern-song-huizi-inflation',
    'jia-lu-river-red-turbans',
    'late-ming-mine-tax-and-factions',
    'li-zicheng-dashun',
    'qing-consolidation',
    'sino-japanese-war-shimonoseki',
    'wuchang-uprising-abdication',
  ]);
  for (const id of requiredDebates) check(entryIds.has(id), `required debate: missing story ${id}`);
  const nonempty = (value) => typeof value === 'string' && !!value.trim();

  const storyFields = ['date', 'title', 'question', 'sceneDate', 'sceneTitle', 'scene', 'rise', 'choice', 'turn', 'handoff'];
  for (const part of pairs) {
    const rows = data['transition' + part];
    rows.forEach((row, index) => {
      check(Number.isInteger(row.year) && row.year !== 0 && row.year <= 1949 &&
        (!index || rows[index - 1].year <= row.year), `${row.id}: invalid story year or chronology`);
      for (const field of storyFields) check(typeof row[field] === 'string' && row[field].trim(), `${row.id}: missing ${field}`);
      for (const field of ['people', 'neighbors', 'read', 'sources']) check(Array.isArray(row[field]), `${row.id}: missing ${field}`);
      unique(row.people, `${row.id} people`);
      check(row.sources.length >= 3, `${row.id}: fewer than three sources`);
      unique(row.sources.map(({ href }) => href), `${row.id} source URLs`);
      for (const source of row.sources) {
        check(nonempty(source?.label) && nonempty(source?.href), `${row.id}: incomplete source`);
      }
      if (['founding', 'peak', 'collapse'].includes(row.phase)) {
        for (const field of ['rise', 'turn']) {
          check(row[field].length >= 150 && row[field].length <= 250, `${row.id}: ${field} must be 150–250 characters`);
        }
        check(row.sources.some(({ kind }) => kind === 'research'), `${row.id}: missing research citation`);
      }
      check(Object.hasOwn(analysis.phases, row.phase), `${row.id}: invalid phase`);
      const hasFactors = Array.isArray(row.factors) && row.factors.length >= 1 && row.factors.length <= 3;
      check(hasFactors, `${row.id}: expected one to three factors`);
      if (hasFactors) {
        unique(row.factors.map(({ type }) => type), `${row.id} factor types`);
        for (const { type, direction, note } of row.factors) {
          check(Object.hasOwn(analysis.factors, type), `${row.id}: invalid factor type ${type}`);
          check(Object.hasOwn(analysis.directions, direction), `${row.id}: invalid factor direction ${direction}`);
          check(nonempty(note), `${row.id}: missing factor note`);
        }
      }
      if (requiredDebates.has(row.id)) {
        check(Array.isArray(row.debate) && row.debate.length >= 2, `${row.id}: needs at least two interpretations`);
      }
      for (const { by, view, source } of row.debate ?? []) {
        check(nonempty(by) && nonempty(view) && nonempty(source?.label) && /^https:\/\//.test(source?.href ?? ''),
          `${row.id}: incomplete research interpretation`);
      }
    });
  }
  const storySources = entries.flatMap(({ sources }) => sources);
  const researchCount = storySources.filter(({ kind }) => kind === 'research').length;
  check(researchCount / storySources.length >= .2, 'less than 20% of story sources classified as research');
  unique(handovers.map(({ entry }) => entry), 'handover story assignments');
  for (const { id, entry, before, after } of handovers) {
    for (const ref of [entry, ...before, ...after]) check(entryIds.has(ref), `${id}: missing story ${ref}`);
  }
  unique(openingIds, 'openings');
  check(same(handoverIds, openingIds), 'handover and opening identifiers differ');
  const overview = literal('timeline.js', 'overviewPeriods', '{', '}');
  for (const [label, object] of [['guides', guides], ['overview', overview], ['challenges', data.eraChallenges], ['decisions', data.eraDecisions]]) {
    check(same(periodIds, Object.keys(object)), `period identifiers differ from ${label}`);
  }
  for (const [period, links] of Object.entries(guides)) {
    for (const [id] of links) check(entryIds.has(id), `${period}: missing guide story ${id}`);
  }
  const timelineIds = [
    ...htmlIds(html('transitions/index.html')),
    ...[...periodIds, ...entryIds].flatMap((id) => [id, `title-${id}`]),
    ...periodIds.flatMap((id) => [`challenge-${id}`, `decision-${id}`]),
    ...handoverIds.flatMap((id) => [`handover-${id}`, `handover-title-${id}`]),
    ...openingIds.map((id) => `opening-${id}`)
  ];
  anchors.set(pagePaths.timeline, unique(timelineIds, 'timeline anchors'));

  const regimes = combine(data, 'ruler', [...pairs, 'Regional']);
  const powerCases = pairs.flatMap((part) => data['power' + part].cases);
  const government = pairs.flatMap((part) => data['power' + part].comparisons);
  const maps = combine(data, 'governanceMap');
  const comparisons = literal('rulers.js', 'comparisons', '[', ']');
  const relatedMaps = literal('rulers.js', 'relatedMaps', '[', ']');
  const mapYears = [...unique(maps.map(({ year }) => year), 'governance maps')];
  const exampleYears = [...unique(comparisons.map(([year]) => year), 'example overviews')];
  for (const [owner, years] of [
    ['governance comparisons', government.map(({ year }) => year)],
    ['territory context', relatedMaps.map(([year]) => year)]
  ]) {
    unique(years, owner);
    check(same(exampleYears, years), `${owner}: years differ from overview examples`);
  }
  check(same(exampleYears, mapYears), 'governance map years differ from overview examples');
  const rulerIds = [
    ...htmlIds(html('transitions/rulers.html')),
    ...regimes.flatMap(({ id, reigns }) => [
      `regime-${id}`,
      ...reigns.map(([name, first, , rank]) =>
        `reign-${id}-${first < 0 ? 'b' : ''}${Math.abs(first)}-${rank}-${name.replace(/[^\p{L}\p{N}]+/gu, '-').replace(/-$/, '')}`)
    ]),
    ...ids(powerCases).map((id) => `power-${id}`),
    ...ids(data.rulerJudgments).map((id) => `judgment-${id}`),
    ...mapYears.map((year) => `map-${year}`)
  ];
  anchors.set(pagePaths.rulers, unique(rulerIds, 'ruler anchors'));
  for (const { year, markers, events } of maps) {
    const markerIds = unique(ids(markers), `${year} map markers`);
    for (const event of events) {
      for (const id of event.markers) check(markerIds.has(id), `${year}: missing map marker ${id}`);
    }
  }

  anchors.set(pagePaths.chronicle, chronologyAnchors());
  const conflictDirectory = path.join(site, 'conflicts');
  const conflictPage = path.join(conflictDirectory, 'index.html');
  const conflictContext = { window: { ConflictAtlas: {} } };
  run(path.join(conflictDirectory, 'guide-themes.js'), conflictContext);
  anchors.set(conflictPage, new Set([
    ...htmlIds(read(conflictPage)),
    ...conflictContext.window.ConflictAtlas.themes.map(({ id }) => `theme/${id}`),
  ]));
  const yinanpingPage = path.join(site, 'yinanping', 'index.html');
  anchors.set(yinanpingPage, yinanpingAnchors(yinanpingPage));
  const disasterDirectory = path.join(path.dirname(site), '001-disaster-governance-timeline');
  const disasterContext = { window: {} };
  run(path.join(disasterDirectory, 'timeline-data.js'), disasterContext);
  anchors.set(path.join(disasterDirectory, 'index.html'), new Set([
    ...htmlIds(read(path.join(disasterDirectory, 'index.html'))),
    ...disasterContext.window.disasterTimeline.events.map(({ id }) => `event/${id}`),
  ]));
  const atlasMarkup = html('geography/index.html');
  const shapeScripts = Array.from(atlasMarkup.matchAll(/<script[^>]+src="([^"?]*shapes\.js)(?:\?[^"]*)?"/g), ([, src]) => src);
  for (const src of [...shapeScripts, 'territory-chapters.js', 'territory-modern.js']) {
    run(path.join(site, 'geography', src), context);
  }
  unique(ids(data.TERRITORY_CHAPTERS), 'territory chapters');
  anchors.set(pagePaths.geography, new Set([
    ...htmlIds(atlasMarkup), ...ids(data.TERRITORY_CHAPTERS).map((id) => 'chapter/' + id)
  ]));
  for (const chapter of data.TERRITORY_CHAPTERS) {
    for (const plate of chapter.maps) {
      if (plate.image) {
        verifyLink(plate.image.src, pagePaths.geography, chapter.id);
        continue;
      }
      for (const { id, shapeYear = plate.year } of plate.polities) {
        check(data.TERRITORY_SHAPES[shapeYear]?.some((shape) => shape.id === id),
          `${chapter.id}: missing ${shapeYear} shape for ${id}`);
      }
    }
  }
  const [fiveDynastiesId] = relatedMaps.find(([year]) => year === 923)?.[1] ?? [];
  const fiveDynasties = data.TERRITORY_CHAPTERS.find(({ id }) => id === fiveDynastiesId);
  check((fiveDynasties?.maps.filter(({ year }) => year === '923').length ?? 0) >= 2,
    '923 atlas reference needs both phases of the same year');
  if (fiveDynasties) {
    visitLinks(fiveDynasties, (href, label) => verifyLink(href, pagePaths.geography, label), '923 atlas');
  }

  for (const [key, value] of Object.entries(data)) {
    if (key.startsWith('TERRITORY_')) continue;
    const fromRulers = /^(?:ruler|power|governanceMap)/.test(key);
    const origin = fromRulers ? pagePaths.rulers : pagePaths.timeline;
    visitLinks(value, (href, label) => {
      if (href.includes('../001-disaster-governance-timeline/') && href.includes('#')) {
        check(/^\.\.\/\.\.\/001-disaster-governance-timeline\/index\.html#event\/[a-z0-9-]+$/.test(href),
          `${label}: expected 001 event anchor ${href}`);
      }
      if (href.includes('../002-craft-timeline/')) {
        check(/^\.\.\/\.\.\/002-craft-timeline\/craft\/[a-z0-9-]+\.html(?:#[a-z0-9-]+)?$/.test(href),
          `${label}: expected 002 topic link ${href}`);
      }
      if (href.includes('../yinanping/index.html#')) {
        check(/^\.\.\/yinanping\/index\.html#(?:emotion-story|record)-[a-z0-9-]+$/.test(href),
          `${label}: expected a 003 story anchor ${href}`);
      }
      const owner = fromRulers && /^#(?!year-|regime-|reign-|power-|judgment-)/.test(href) ? pagePaths.timeline : origin;
      verifyLink(href, owner, label);
    }, key);
  }
  const reverseJudgments = literal('../yinanping/timeline.js', 'transitionJudgmentLinks', '{', '}');
  for (const record of data.rulerJudgments) {
    for (const { href } of record.links.filter(({ href }) => href.startsWith('../yinanping/index.html#'))) {
      const story = href.replace(/^.*#(?:emotion-story|record)-/, '');
      check(reverseJudgments[story]?.[1] === `../transitions/rulers.html#judgment-${record.id}`,
        `${record.id}: missing corresponding return link from ${story}`);
    }
  }
  for (const [story, [, href]] of Object.entries(reverseJudgments)) {
    const expected = `../yinanping/index.html#`;
    check(data.rulerJudgments.some((record) => href.endsWith(`#judgment-${record.id}`) &&
      record.links.some((link) => [`${expected}emotion-story-${story}`, `${expected}record-${story}`].includes(link.href))),
    `${story}: missing matching judgment link`);
    verifyLink(href, yinanpingPage, story);
  }
  const outbound = entries.flatMap(({ read }) => read);
  check(outbound.filter(({ href }) => href.includes('../001-disaster-governance-timeline/')).length >= 15,
    'fewer than 15 story links to 001');
  check(outbound.filter(({ href }) => href.startsWith('../yinanping/')).length >= 20,
    'fewer than 20 story links to 003');
  const docs = path.dirname(site);
  const guide = path.join(docs, '004-huaxia-transitions', 'index.html');
  const projectIndex = path.join(docs, 'index.html');
  const indexCard = read(projectIndex).match(/<article[^>]+id="project-004"[\s\S]*?<\/article>/)?.[0] ?? '';
  check(indexCard.includes('./004-huaxia-transitions/'), '004 entry missing in the project index');
  anchors.set(projectIndex, new Set(htmlIds(read(projectIndex))));
  for (const file of [pagePaths.timeline, pagePaths.rulers, guide]) {
    for (const [, href] of read(file).matchAll(/\b(?:href|src)="([^"]+)"/g)) verifyLink(href, file, path.basename(file));
  }
  for (const [, href] of indexCard.matchAll(/\bhref="([^"]+)"/g)) verifyLink(href, projectIndex, 'project 004');
  for (const [year, , , href] of comparisons) verifyLink(href, pagePaths.timeline, `${year} overview`);
  for (const [year, [id]] of relatedMaps) verifyLink(`../geography/index.html#chapter/${id}`, pagePaths.rulers, `${year} territory`);
  for (const [, track] of literal('rulers.js', 'powerTracks', '[', ']')) {
    for (const [id] of track) verifyLink(`#power-${id}`, pagePaths.rulers, 'power track');
  }

  const names = new Set(entries.flatMap(({ people }) => people));
  const knownAliases = [
    ['唐哀帝', '李柷'], ['秦始皇', '嬴政'], ['秦二世', '胡亥'], ['汉武帝', '刘彻'], ['汉景帝', '刘启'],
    ['光武帝', '刘秀'], ['北魏孝文帝', '拓跋宏', '元宏'], ['唐太宗', '李世民'], ['唐玄宗', '李隆基'],
    ['唐代宗', '李俶', '李豫'], ['唐德宗', '李适'], ['唐文宗', '李昂'], ['宋太祖', '赵匡胤'], ['宋高宗', '赵构'],
    ['明太祖', '朱元璋'], ['成祖', '朱棣'], ['万历帝', '朱翊钧'], ['崇祯帝', '朱由检'],
    ['康熙帝', '玄烨'], ['雍正帝', '胤禛'], ['乾隆帝', '弘历'], ['宣统帝', '溥仪']
  ];
  for (const variants of knownAliases) {
    const used = variants.filter((name) => names.has(name));
    if (used.length > 1) warnings.push(`review name variants: ${used.join(' / ')}`);
  }
  return `${entries.length} stories, ${handovers.length} handovers/openings, ${periods.length} periods, ` +
    `${data.challengeRoutes.length} routes, ${data.rulerJudgments.length} judgments, ${mapYears.length} example years`;
}

try {
  const summary = verify();
  for (const warning of warnings) console.warn(warning);
  for (const error of errors) console.error(error);
  if (errors.length) process.exitCode = 1;
  else console.log(`Verified ${summary}. No duplicate IDs or broken local links.`);
} catch (error) {
  console.error(error);
  process.exitCode = 1;
}
