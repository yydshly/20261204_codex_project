// Run after edits to the two underlying timelines.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const here = __dirname;
const conflicts = path.resolve(here, '../conflicts');
const disasters = path.resolve(here, '../../001-disaster-governance-timeline');
const read = (file) => fs.readFileSync(file, 'utf8');
const run = (file, window) => vm.runInNewContext(read(file), { window }, { filename: file, timeout: 5000 });

function frequencies(events, field) {
  const counts = new Map();
  for (const event of events) {
    const year = event[field];
    if (!Number.isInteger(year) || year < -1900 || year > 1949) continue;
    const bin = Math.floor(year / 50) * 50;
    counts.set(bin, (counts.get(bin) ?? 0) + 1);
  }
  // Zero denotes no entries in the site in a bin, not no historical events.
  return Array.from({ length: 77 }, (_, index) => {
    const start = -1900 + index * 50;
    return [start, start + 49, counts.get(start) ?? 0];
  });
}

const disaster = {};
run(path.join(disasters, 'timeline-data.js'), disaster);
const atlas = { ConflictAtlas: { events: [], studies: [], guides: [], people: [], relationships: [] } };
const scripts = Array.from(read(path.join(conflicts, 'index.html')).matchAll(/src="((?:data-|expansion-|theater-|counterpoints-)[a-z-]+\.js)"/g), ([, source]) => source);
for (const script of scripts) {
  const file = path.join(conflicts, script);
  if (/\.events\.push\(/.test(read(file))) run(file, atlas);
}
const topEvents = atlas.ConflictAtlas.events.filter((event) => !event.parent);
const unique = new Map(topEvents.map((event) => [event.id, event]));
if (!scripts.length || !unique.size || !disaster.disasterTimeline.events.length) throw new Error('Missing timeline inputs');
const output = { disasters: frequencies(disaster.disasterTimeline.events, 'year'), conflicts: frequencies(unique.values(), 'start') };
const rows = Object.entries(output).map(([name, bins]) =>
  `  ${name}: [\n    ${bins.map((bin) => JSON.stringify(bin)).join(',\n    ')}\n  ],`);
fs.writeFileSync(path.join(here, 'overview-frequencies.js'), '// Generated from the sibling sites by build-frequency-series.cjs.\n' +
  `window.transitionFrequencies = {\n${rows.join('\n')}\n};\n`);
