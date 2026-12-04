const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const args = new Set(process.argv.slice(2));
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const page = read('index.html');
const context = vm.createContext({window: {}});
vm.runInContext(page.match(/<script>(window\.ConflictAtlas[^<]+)<\/script>/)[1], context);
const dataScript = /^(?:periods-config|data-|expansion-|theater-|study-|guide-|figures-|counterpoints-|control-shapes)/;
for (const [, source] of page.matchAll(/<script defer src="([^"]+)"/g)) {
  const [file] = source.split(/[?#]/, 1);
  const script = new vm.Script(read(file), {filename: file});
  if (dataScript.test(file) || file.endsWith('/basemap.js')) script.runInContext(context);
}

const { guides, events, people, relationships, themes, studies, chains, periods, periodForYear, storyStartYear } = context.window.ConflictAtlas;
const stories = guides.flatMap(guide => guide.stories);
const errors = [];
const urls = new Map();
const check = (test, detail) => { if (!test) errors.push(detail); };

function index(rows, name) {
  const ids = new Map();
  for (const row of rows) {
    check(row.id && !ids.has(row.id), `${name}: duplicate or missing ID ${row.id}`);
    ids.set(row.id, row);
  }
  return ids;
}

const lookups = {
  read: index(guides, 'period'), story: index(stories, 'story'), event: index(events, 'event'),
  person: index(people, 'person'), pair: index(relationships, 'pair'), theme: index(themes, 'theme'),
  study: index(studies, 'study'), chain: index(chains, 'chain')
};
const knownHtmlAnchors = new Set(Array.from(page.matchAll(/\bid="([^"]+)"/g), ([, id]) => id));

function references(ids, lookup, owner) {
  for (const id of ids || []) check(lookups[lookup].has(id), `${owner}: missing ${lookup}/${id}`);
}

function inspectLink(label, href, owner) {
  check(Boolean(label && href), `${owner}: empty link`);
  if (!label || !href) return;
  if (/^https?:\/\//i.test(href)) {
    const address = new URL(href);
    address.hash = '';
    const link = urls.get(address.href) || new Set();
    link.add(owner);
    urls.set(address.href, link);
    return;
  }
  const [target, hash] = href.split('#');
  if (target && target !== 'index.html') {
    check(fs.existsSync(path.resolve(root, target)), `${owner}: missing file ${target}`);
    return;
  }
  if (!hash) return;
  const [route, id, mode] = hash.split('/');
  if (!id) {
    check(knownHtmlAnchors.has(route) || ['timeline', 'frontier'].includes(route), `${owner}: missing #${route}`);
    return;
  }
  check(lookups[route]?.has(id), `${owner}: broken #${hash}`);
  if (route === 'event' && mode === 'compare') check(lookups.event.get(id)?.control, `${owner}: no comparison data for #${hash}`);
}

function inspectLinks(links, owner) {
  for (const [label, href] of links || []) inspectLink(label, href, owner);
}

const position = new Map(stories.map((story, index) => [story.id, index]));
const usedEvents = new Set();
const crossing = [];
check(guides.map(guide => guide.id).join() === periods.map(period => period.id).join(), 'Guide order differs from the shared periods');
for (const guide of guides) {
  let previous = -Infinity;
  let broadEnd = -Infinity;
  for (const story of guide.stories) {
    const start = storyStartYear(story.date);
    check(start >= previous, `${story.id}: invalid date or story order ${story.date}`);
    check(periodForYear(start)?.id === guide.id, `${story.id}: start year outside period ${guide.id}`);
    previous = start;
    check(['main', 'closeup', 'followup'].includes(story.kind), `${story.id}: invalid kind ${story.kind}`);
    check(['external', 'civil', 'polity', 'mixed'].includes(story.scope), `${story.id}: invalid scope ${story.scope}`);
    const years = Array.from(story.date.matchAll(/(前\s*)?(\d+)(?!\d|月)/g), ([, before, digits]) => {
      if (digits.length < (start < 500 ? String(Math.abs(start)).length : 3)) return start;
      return Number(digits) * (before ? -1 : 1);
    });
    if (story.kind === 'main') {
      if (start < broadEnd) crossing.push(`${guide.id}/${story.id} (${story.date})`);
      broadEnd = Math.max(broadEnd, ...years);
    }
    references(story.events, 'event', story.id);
    references(story.people, 'person', story.id);
    references(story.pairs, 'pair', story.id);
    references(story.followups, 'story', story.id);
    for (const id of story.followups || []) check(position.get(id) > position.get(story.id), `${story.id}: followup ${id} is not later`);
    for (const id of story.events) usedEvents.add(id);
    if (story.detail) {
      check(story.detail.stages.length && story.detail.sources.length, `${story.id}: detail needs stages and sources`);
      inspectLinks(story.detail.sources, story.id);
      inspectLinks(story.detail.links, story.id);
    }
  }
}
for (const theme of themes) {
  references(theme.stories.map(([id]) => id), 'story', theme.id);
  check(theme.stories.every(([id], i) => !i || position.get(id) > position.get(theme.stories[i - 1][0])), `${theme.id}: theme order differs from the timeline`);
}
for (const event of events) {
  references(event.parent ? [event.parent] : [], 'event', event.id);
  references(event.related, 'event', event.id);
  inspectLinks(event.sources, event.id);
  inspectLinks(event.control?.sources, event.id);
  for (const phase of ['before', 'during', 'after']) inspectLinks(event.control?.[phase]?.layers?.sources, event.id);
}
for (const person of people) {
  references([person.period], 'read', person.id);
  references(person.events, 'event', person.id);
  inspectLinks(person.sources, person.id);
}
for (const pair of relationships) {
  references([pair.period], 'read', pair.id);
  references(pair.people, 'person', pair.id);
  inspectLinks(pair.sources, pair.id);
}
for (const study of studies) {
  references(study.events, 'event', study.id);
  for (const archive of study.archives || []) inspectLinks(archive.sources, `${study.id}/archives`);
  for (const site of study.sites) for (const record of site.records) inspectLinks(record.sources, `${study.id}/${site.id}`);
}

const tally = `时间线现有 ${stories.length} 个节点，其中 ${stories.filter(story => story.detail).length} 个可展开读分场景正文。`;
const readme = read('README.md');
const tallyPattern = /时间线现有 \d+ 个节点，其中 \d+ 个可展开读分场景正文。/;
if (args.has('--sync-readme') && tallyPattern.test(readme)) {
  const updated = readme.replace(tallyPattern, tally);
  if (updated !== readme) fs.writeFileSync(path.join(root, 'README.md'), updated);
} else check(readme.includes(tally), `README count: ${tally} Use --sync-readme.`);
for (const [, label, href] of readme.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)) inspectLink(label, href, 'README.md');

const orphans = events.filter(event => !usedEvents.has(event.id)).sort((a, b) => a.start - b.start);
console.log(`${periods.length} periods, ${stories.length} stories, ${stories.filter(story => story.detail).length} expanded stories, ${events.length} events, ${people.length} profiles, ${relationships.length} pairs, ${studies.length} studies.`);
console.log(`${orphans.length} archive events without direct story links:`);
for (const event of orphans) console.log(`  ${event.date}  ${event.id}  ${event.title}`);
if (crossing.length) console.log(`Overlapping main spans to review (informational):\n  ${crossing.join('\n  ')}`);
for (const error of errors) console.error(error);
console.log(`${errors.length} structural errors.`);
if (errors.length) process.exitCode = 1;

async function inspectExternalLinks() {
  const queue = [...urls.entries()];
  const report = {available: 0, missing: [], unverified: []};
  const headers = {'user-agent': 'Mozilla/5.0 (compatible; ChronicleSourceCheck/1.0)'};
  async function probe(url, method) {
    const response = await fetch(url, {method, headers, signal: AbortSignal.timeout(6500)});
    await response.body?.cancel();
    return response.status;
  }
  async function worker() {
    while (queue.length) {
      const [url, owners] = queue.shift();
      const use = [...owners].slice(0, 4).join(', ');
      try {
        let status = await probe(url, 'HEAD');
        if (status >= 400) status = await probe(url, 'GET');
        if (status < 400) report.available += 1;
        else if ([404, 410].includes(status)) report.missing.push(`${status} ${url} (${use})`);
        else report.unverified.push(`${status} ${url} (${use})`);
      } catch (error) {
        report.unverified.push(`${error.cause?.code || error.name} ${url} (${use})`);
      }
    }
  }
  await Promise.all(Array.from({length: 10}, worker));
  console.log(`External sources: ${report.available} available, ${report.missing.length} missing, ${report.unverified.length} unverified.`);
  for (const item of report.missing) console.log(`  Missing: ${item}`);
  for (const item of report.unverified) console.log(`  Unverified: ${item}`);
  if (report.missing.length) process.exitCode = 1;
}

if (args.has('--links')) inspectExternalLinks().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
