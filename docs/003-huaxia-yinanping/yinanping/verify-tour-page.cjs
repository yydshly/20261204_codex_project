const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { buildTour } = require("./tour.js");

const load = name => JSON.parse(fs.readFileSync(path.join(__dirname, "data", "tour", name), "utf8"));

async function verify() {
  const { stories } = await import("./audit/audit-data.mjs");
  const data = load("tour-chapters.json");
  const sourceStops = load("tour-stops.json");
  const chapters = buildTour(data, sourceStops, stories.map(story => story.emotion));
  assert.equal(chapters.length, 11);
  assert.deepEqual(chapters.map(chapter => chapter.id), data.chapters.map(chapter => chapter.id));
  for (const chapter of chapters.filter(chapter => !chapter.eras)) {
    assert.equal(chapter.entries.length, 252, chapter.id);
    assert(chapter.entries.every((story, index, all) => !index || story.year >= all[index - 1].year));
    if (chapter.id === "epilogue") {
      assert(chapter.entries.every(story => story.visit?.length && story.visit.every(place => place.coords?.length === 2)));
    }
  }

  const eras = chapters.filter(chapter => chapter.eras);
  const shown = eras.flatMap(chapter => chapter.entries);
  assert.equal(shown.length, 252);
  assert.equal(new Set(shown.map(story => story.story_id)).size, 252);
  assert.deepEqual(new Set(shown.map(story => story.story_id)), new Set(sourceStops.map(story => story.story_id)));
  const holds = eras.flatMap(chapter => chapter.holds);
  assert.equal(holds.length, 32);
  assert.equal(holds.filter(story => !story.quote?.text).length, 6);
  assert(holds.every(story => story.event_place.coords.length === 2 && story.event_place.coords.every(Number.isFinite)));
  const inset = shown.filter(story => story.layer === "edge");
  assert.equal(inset.length, 5);
  assert.deepEqual(new Set(inset.map(story => story.story_id)), new Set(sourceStops.filter(story => story.event_place.off_map).map(story => story.story_id)));
  assert(shown.filter(story => story.event_place.off_map).every(story => story.layer !== "map"));

  console.log("导览页面校验通过：11 段、252 个时代光点、32 个停靠、5 个画幅外小窗。");
}
verify().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
