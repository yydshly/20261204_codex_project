const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const geography = path.resolve(__dirname, "../../../geography");
const readJson = name => JSON.parse(fs.readFileSync(path.join(__dirname, name), "utf8"));
const tour = readJson("tour-chapters.json");
const stops = readJson("tour-stops.json");
const guide = { window: {} };
const mapPath = path.resolve(__dirname, tour.map_source);
assert.equal(mapPath, path.join(geography, "territory-guide-data.js"));
vm.runInNewContext(fs.readFileSync(mapPath, "utf8"), guide, { filename: mapPath });
const territoryPath = path.join(geography, "territory.js");
vm.runInNewContext(fs.readFileSync(territoryPath, "utf8"), guide, { filename: territoryPath });
const bounds = guide.window.TERRITORY_FULL_BOUNDS;
assert(Array.isArray(bounds) && bounds.length === 4 && bounds.every(Number.isFinite), "未加载 015 全图范围");
assert(bounds[0] < bounds[2] && bounds[1] < bounds[3], "015 全图范围无效");
const maps = new Map(guide.window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues.map(cue => [cue.id, cue])));
const kinds = new Set(["point", "route", "siege", "retreat", "cutoff"]);
const precisions = new Set(["site", "city", "region"]);
const mythology = new Set(["emotion-v4-jingwei", "emotion-v4-kuafu", "emotion-v4-niulang-zhinu"]);

function frameYear(cue) {
  const periodYear = cue.period?.match(/(前|-)?(\d{2,4})/u);
  if (periodYear) return Number(periodYear[2]) * (periodYear[1] ? -1 : 1);
  return /^-?\d+$/u.test(cue.year ?? "") ? Number(cue.year) : null;
}

function mapFor(chapter, year) {
  const candidates = chapter.lead_in_map ? [chapter.lead_in_map, ...chapter.maps] : chapter.maps;
  let selected = null;
  for (const id of candidates) {
    const anchor = frameYear(maps.get(id));
    if (anchor !== null && anchor <= year && (!selected || selected.year <= anchor)) {
      selected = { id, year: anchor };
    }
  }
  return selected;
}

function inRange([lon, lat], [west, south, east, north]) {
  return west <= lon && lon <= east && south <= lat && lat <= north;
}

function verifyLocation(location, id) {
  assert(location && typeof location.name === "string" && location.name.trim(), id + " 缺地点");
  assert(Array.isArray(location.coords) && location.coords.length === 2 && location.coords.every(Number.isFinite), id + " 坐标格式错误");
  assert(inRange(location.coords, [-180, -90, 180, 90]), id + " 超出经纬度范围");
  assert(!Object.hasOwn(location, "overseas"), id + " 仍使用 overseas 字段");
  assert.equal(location.off_map, !inRange(location.coords, bounds), id + " off_map 与 015 全图范围不一致");
}

function verifyFieldNames(value, parent) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => verifyFieldNames(item, parent + "[" + index + "]"));
  } else if (value && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      assert(!/\p{Script=Han}/u.test(key), parent + " 的字段名包含中文：" + key);
      verifyFieldNames(child, parent + "." + key);
    }
  }
}

async function verify() {
  verifyFieldNames(tour, "tour-chapters.json");
  verifyFieldNames(stops, "tour-stops.json");
  const { stories, citedByStory } = await import("../../audit/audit-data.mjs");
  const byId = new Map(stories.map(story => [story.id, story]));
  assert.equal(byId.size, 252);
  assert.equal(stops.length, 252);
  assert.equal(tour.chapters.length, 11);
  assert.equal(tour.chapters[0].id, "prologue");
  assert.equal(tour.chapters.at(-1).id, "epilogue");
  const chapters = new Map(tour.chapters.map(chapter => [chapter.id, chapter]));
  assert.equal(chapters.size, 11, "段落 ID 重复");

  const prescribedStops = new Map();
  const eraMap = new Map();
  for (const chapter of tour.chapters) {
    for (const id of [...chapter.maps, ...[chapter.lead_in_map].filter(Boolean)]) {
      assert(maps.has(id), "015 找不到分镜 " + id);
    }
    if (!chapter.eras) continue;
    assert(chapter.stops.length >= 2 && chapter.stops.length <= 4, chapter.id + " 停靠数量错误");
    for (const { story_id: id } of chapter.stops) {
      assert(byId.has(id) && !prescribedStops.has(id), "停靠篇目不存在或重复 " + id);
      assert(chapter.eras.includes(byId.get(id).record.era.id), "停靠篇目时期有误 " + id);
      prescribedStops.set(id, chapter.id);
    }
    for (const era of chapter.eras) {
      assert(!eraMap.has(era), "时期重复 " + era);
      eraMap.set(era, chapter.id);
    }
  }

  const seen = new Set();
  const counts = new Map();
  const lastYears = new Map();
  for (const [index, stop] of stops.entries()) {
    const id = stop.story_id;
    const story = byId.get(id);
    assert(story && !seen.has(id), "篇目不存在或重复 " + id);
    seen.add(id);
    assert.equal(stop.order, index + 1, id + " 排序号错误");
    const chapter = chapters.get(stop.chapter_id);
    assert(chapter?.eras && eraMap.get(story.record.era.id) === chapter.id, id + " 时期归属错误");
    if (index > 0 && stops[index - 1].chapter_id !== chapter.id) {
      assert(!counts.has(chapter.id), chapter.id + " 被分散到多处");
      assert(tour.chapters.indexOf(chapter) > tour.chapters.indexOf(chapters.get(stops[index - 1].chapter_id)), "段落顺序错误");
    }
    const year = story.record.year ?? story.emotion.year;
    assert.equal(stop.year, year, id + " 年份不符");
    assert.equal(stop.date, story.record.date, id + " 原纪年不符");
    assert(year >= (lastYears.get(chapter.id) ?? -Infinity), id + " 段内年份倒序");
    lastYears.set(chapter.id, year);
    counts.set(chapter.id, (counts.get(chapter.id) || 0) + 1);

    assert(maps.has(stop.map_id), id + " 分镜不存在");
    assert.deepEqual({ id: stop.map_id, year: stop.map_year }, mapFor(chapter, year), id + " 分镜年份不符");
    assert.equal(stop.stop, prescribedStops.has(id), id + " 停靠标记不符");
    if (stop.stop) assert.equal(stop.has_original_voice, Boolean(story.emotion.quote), id + " 原声状态不符");
    assert.equal(typeof stop.approximate, "boolean", id + " 年代精度错误");
    const yearLabel = (stop.approximate ? "约" : "") + (year < 0 ? "前" : "") + Math.abs(year) + "年";
    const prefix = yearLabel + "，" + stop.event_place.name + "：";
    assert(stop.intro.startsWith(prefix) && stop.intro.length > prefix.length && [...stop.intro].length <= 30, id + " 简介格式或字数错误");
    assert(!/[！!\r\n]/u.test(stop.intro), id + " 简介标点错误");

    verifyLocation(stop.event_place, id);
    assert(precisions.has(stop.event_place.precision), id + " 事件地精度错误");
    assert([...citedByStory(story)].some(key => stop.event_place.basis?.includes("（" + key + "）")), id + " 事件地未登记本篇地点依据");
    if (mythology.has(id)) assert(stop.evidence === "legend" && stop.event_place.precision === "region", id + " 缺传说标记");
    assert(kinds.has(stop.dynamic_type), id + " 动态类型错误");
    if (stop.dynamic_type === "route") {
      verifyLocation(stop.route?.start, id + " 起点");
      verifyLocation(stop.route?.end, id + " 终点");
      assert.notDeepEqual(stop.route.start.coords, stop.route.end.coords, id + " 路线两端重合");
    } else {
      assert(!stop.route, id + " 非路线篇目有路线坐标");
    }
  }
  for (const chapter of tour.chapters.filter(chapter => chapter.eras)) {
    assert.equal(counts.get(chapter.id), chapter.story_count, chapter.id + " 故事数量不符");
  }
  const routes = stops.filter(stop => stop.dynamic_type === "route").length;
  const offMap = stops.filter(stop => stop.event_place.off_map).length;
  const withoutQuote = stops.filter(stop => stop.stop && !stop.has_original_voice).length;
  console.log("通过校验：252 篇，9 段，" + prescribedStops.size + " 个停靠（" + withoutQuote +
    " 处仅播简介），" + routes + " 条路线，" + offMap + " 个 015 全图范围外事件点。");
}

verify().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
