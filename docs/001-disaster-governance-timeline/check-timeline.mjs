import { readFileSync } from "node:fs";
import { Script, createContext } from "node:vm";

const dataFiles = [
  "timeline-data.js", "timeline-series.js", "timeline-places.js",
  "overview-data.js", "reading-tracks.js", "water-sites-data.js",
  "era-evolution-data.js", "geo-zones-data.js", "disaster-chains-data.js"
];
const read = (name) => readFileSync(new URL(name, import.meta.url), "utf8");
const context = createContext({ window: {} });
for (const name of dataFiles) new Script(read(name), { filename: name }).runInContext(context);
new Script(read("app.js"), { filename: "app.js" });

const {
  disasterTimeline: { eras, hazards, events },
  disasterTimelineSeries: series, disasterTimelinePlaces: places,
  disasterOverview: domains, disasterCoverageReview: review,
  disasterReadingTracks: tracks, disasterWaterSites: waterSites,
  disasterEraEvolution: evolution, disasterGeoZones: zones, disasterChains: chains
} = context.window;
const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const idSet = (items) => new Set(items.map(({ id }) => id));
const eventIds = idSet(events);
const hazardIds = idSet(hazards);
const eraBounds = new Map([
  ["foundations", [-Infinity, 1500]], ["relief", [1501, 1930]],
  ["infrastructure", [1931, 1999]], ["risk-governance", [2000, 2015]],
  ["current", [2016, Infinity]]
]);
const categories = new Set(["natural", "compound", "human-tech", "heritage-infra"]);
const textFields = ["date", "title", "place", "problem", "response", "outcome", "limits"];
const mainline = (event) => event.category === "natural" || event.category === "compound";
const hasText = (value) => typeof value === "string" && value.trim().length > 0;
const seenEvents = new Set();
let previousYear = -Infinity;
let sourceCount = 0;
let referenceCount = 0;

function checkSource(source, owner) {
  sourceCount++;
  let url;
  try { url = new URL(source?.url); } catch {}
  check(hasText(source?.title), owner + " 出处缺标题");
  check(url && /^https?:\/\//.test(source.url) && !/\s/.test(source.url) && url.hostname,
    owner + " 出处 URL 无效");
}

for (const event of events) {
  const { id, year, era, category } = event;
  check(typeof id === "string" && /^[a-z][a-z0-9-]*$/.test(id) && !seenEvents.has(id), id + " ID 无效或重复");
  seenEvents.add(id);
  check(Number.isInteger(year) && year >= previousYear, id + " 年份无效或倒序");
  previousYear = year;
  const bound = eraBounds.get(era);
  check(bound && year >= bound[0] && year <= bound[1], id + " 年代分期不符");
  check(categories.has(category), id + " 分类未定义");
  check(Array.isArray(event.hazards) && event.hazards.length > 0 &&
    event.hazards.every((hazard) => hazardIds.has(hazard)), id + " 灾种未定义");
  for (const field of textFields) check(hasText(event[field]), id + " 缺 " + field);
  if (mainline(event)) check(hasText(event.naturalCause), id + " 缺主线成因");
  check(Array.isArray(event.sources) && event.sources.length > 0, id + " 缺出处");
  for (const source of event.sources || []) checkSource(source, id);
  if (event.coords !== undefined) {
    const coords = event.coords;
    check(Array.isArray(coords) && coords.length === 2 && coords.every(Number.isFinite) &&
      Math.abs(coords[0]) <= 180 && Math.abs(coords[1]) <= 90, id + " 经纬度无效");
    check(hasText(event.coordsNote), id + " 缺坐标口径");
  }
}
check(idSet(eras).size === eras.length && eras.every((era) => eraBounds.has(era.id)), "年代定义异常");
check(hazardIds.size === hazards.length, "灾种定义重复");

function checkIds(ids, owner) {
  for (const id of ids) {
    referenceCount++;
    check(eventIds.has(id), owner + " 引用了不存在的事件 " + id);
  }
}

const branches = new Map();
for (const domain of domains) {
  checkIds(domain.related || [], domain.id + " 补充范围");
  checkIds(domain.excluded || [], domain.id + " 排除范围");
  check((domain.topics || []).every((id) => hazardIds.has(id)), domain.id + " 引用了不存在的灾种");
  for (const branch of domain.branches) {
    const route = domain.id + "/" + branch.id;
    check(!branches.has(route), route + " 领域支线 ID 重复");
    branches.set(route, branch);
    checkIds(branch.cases, route);
  }
}
for (const route of [...review.singleCases, ...review.recentComparisons]) {
  check(branches.has(route), route + " 覆盖盘点支线不存在");
}
for (const route of review.singleCases) {
  const branch = branches.get(route);
  if (branch) check(new Set(branch.cases).size >= 2, route + " 缺对照案例");
}
for (const route of [...series, ...tracks]) {
  for (const step of route.steps) {
    checkIds([step.event], route.id);
    if (step.related) checkIds([step.related], route.id + " 对照");
  }
}
for (const group of [...places, ...zones]) checkIds(group.cases, group.id);
const geoCases = new Set(zones.flatMap(({ cases }) => cases));
const mainlineCount = events.filter(mainline).length;
const geoMainlineCount = events.filter((event) => mainline(event) && geoCases.has(event.id)).length;
check(geoMainlineCount >= mainlineCount * 0.7, "地理带覆盖率低于自然主线的 70%");
for (const site of waterSites) {
  checkIds([site.event], site.name);
  if (site.related) checkIds([site.related], site.name + " 对照");
  if (site.source) checkSource(site.source, site.name);
}
const eraIds = idSet(eras);
for (const item of evolution) {
  check(eraIds.has(item.eraId), item.eraId + " 总览分期未定义");
  checkIds(item.keyCases, item.eraId + " 总览");
}
for (const chain of chains) {
  for (const stage of chain.nodes) checkIds(stage.cases, chain.id + " / " + stage.stageLabel);
}

const markup = read("index.html");
const routes = {
  event: eventIds, era: new Set(eras.map(({ id }) => "era-" + id)),
  series: idSet(series), place: idSet(places), geo: idSet(zones),
  chain: idSet(chains), domain: new Set([...idSet(domains), ...branches.keys()]),
  "water-site": new Set(waterSites.map(({ event }) => event))
};
const anchors = new Set();
for (const [, id] of markup.matchAll(/\bid="([^"]+)"/g)) {
  check(!anchors.has(id), "HTML ID 重复 " + id);
  anchors.add(id);
}
for (const [, href] of markup.matchAll(/\bhref="#([^"]+)"/g)) {
  const [kind, ...parts] = href.split("/");
  const valid = parts.length ? routes[kind]?.has(parts.join("/")) :
    anchors.has(href) || routes.era.has(href);
  check(valid, "页面锚点失效 #" + href);
}

if (errors.length) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else {
  const before1501 = events.filter(({ year }) => year <= 1500).length;
  const singles = events.filter(({ sources }) => sources.length === 1).length;
  const coords = events.filter((event) => event.coords).length;
  const counts = [...categories].map((key) => key + " " + events.filter((event) => event.category === key).length);
  console.log("通过 " + events.length + " 条事件（" + counts.join(" / ") + "），" +
    mainlineCount + " 条自然主线，" + before1501 + " 条在 1501 年以前");
  console.log(sourceCount + " 处出处，" + referenceCount + " 处有效事件引用，" +
    singles + " 条单一出处，" + coords + " 条含经纬度");
  console.log("地理带覆盖 " + geoMainlineCount + "/" + mainlineCount + " 条主线，" +
    review.singleCases.length + " 条原单案支线均有对照");
}
