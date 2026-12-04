import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createContext, runInContext } from "node:vm";

const root = new URL("../", import.meta.url);
const local = (path) => fileURLToPath(new URL(path, root));
const html = readFileSync(local("index.html"), "utf8");
const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"[^>]*>/g)].map((match) => match[1]);
const pageScript = scripts.indexOf("app.js");
if (pageScript === -1) throw new Error("index.html 未加载 app.js");

const context = createContext({});
for (const file of scripts.slice(0, pageScript)) {
  runInContext(readFileSync(local(file), "utf8"), context, { filename: file, timeout: 5000 });
}
const {
  entries, eras, regions, groups, statuses, chapterHighlights, keyIds, comparisons, expandedComparisons,
  societyTracks, cottonTrail, reconstructions, reconstructedChapters, openingScenes, personReconstruction,
  wardrobeComparisons, wardrobesByChapter, wardrobeCropBounds, homeHighlights, wearingDiagrams, glossary, chapterDiagramIds,
  taxonomyOverrides, classifyAttire, materialLabels, garmentLabels,
} = runInContext(`({
  entries, eras, regions, groups, statuses, chapterHighlights, keyIds: [...keyEntryIds], comparisons, expandedComparisons,
  societyTracks, cottonTrail, reconstructions, reconstructedChapters, openingScenes, personReconstruction,
  wardrobeComparisons, wardrobesByChapter, wardrobeCropBounds, homeHighlights, wearingDiagrams,
  glossary, chapterDiagramIds, taxonomyOverrides, classifyAttire, materialLabels, garmentLabels,
})`, context);

const errors = [];
const check = (condition, message) => { if (!condition) errors.push(message); };
const nonempty = (value) => typeof value === "string" && value.trim().length > 0;
const entryById = new Map();
const eraCounts = Object.fromEntries(eras.map(({ id }) => [id, 0]));
const regionCounts = Object.fromEntries(Object.keys(regions).map((id) => [id, 0]));
const validId = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const asset = (file, label) => check(existsSync(local(`assets/${file}`)), `${label} 缺少 assets/${file}`);
const textFields = ["id", "date", "region", "place", "wearer", "evidence", "title", "summary", "detail", "observe", "social", "context"];

function checkSources(sources, label) {
  check(Array.isArray(sources) && sources.length > 0 && sources.every((source) =>
    Array.isArray(source) && source.length === 2 && nonempty(source[0]) && /^https?:\/\/[^\s]+$/.test(source[1])
  ), `${label} 的出处为空或格式不合法`);
}

for (const entry of entries) {
  const label = `条目 ${entry.id ?? entry.title}`;
  for (const field of textFields) check(nonempty(entry[field]), `${label} 缺少 ${field}`);
  check(validId.test(entry.id), `${label} 的 ID 格式不合法`);
  check(!entryById.has(entry.id), `重复条目 ID ${entry.id}`);
  entryById.set(entry.id, entry);
  check(Number.isFinite(entry.year), `${label} 的年份缺失或无效`);
  check(Object.hasOwn(regions, entry.region), `${label} 的地区 ${entry.region} 未定义`);
  if (Object.hasOwn(regions, entry.region)) regionCounts[entry.region]++;
  const matchingEras = eras.filter(({ start, end }) => entry.year >= start && entry.year <= end);
  check(matchingEras.length === 1, `${label} 匹配 ${matchingEras.length} 个时期`);
  if (matchingEras.length === 1) eraCounts[matchingEras[0].id]++;
  for (const [field, allowed] of Object.entries({ groups, status: statuses })) {
    check(Array.isArray(entry[field]) && entry[field].length > 0 && entry[field].every((key) => Object.hasOwn(allowed, key)),
      `${label} 的 ${field} 缺失或包含未知标签`);
  }
  checkSources(entry.sources, label);
  const { materials, garments } = classifyAttire(entry);
  check(materials.every((item) => Object.hasOwn(materialLabels, item)), `${label} 有未定义的衣料分类`);
  check(garments.every((item) => Object.hasOwn(garmentLabels, item)), `${label} 有未定义的部件分类`);
  if (entry.image) asset(`${entry.image.id}.webp`, label);
}

function checkEntries(ids, label) {
  for (const id of ids) check(entryById.has(id), `${label} 引用了不存在的条目 ${id}`);
}

for (const era of eras) {
  check(Array.isArray(chapterHighlights[era.id]), `${era.id} 缺少阶段重点`);
  const ids = chapterHighlights[era.id] ?? [];
  checkEntries([...ids, era.exhibit], `时期 ${era.id}`);
  for (const id of ids) {
    const entry = entryById.get(id);
    if (entry) check(entry.year >= era.start && entry.year <= era.end, `阶段重点 ${id} 不在 ${era.id}`);
  }
}
for (const id of Object.keys(chapterHighlights)) check(Object.hasOwn(eraCounts, id), `未知阶段重点 ${id}`);
checkEntries(keyIds, "关键条目");
for (const pair of [...comparisons, ...expandedComparisons]) checkEntries(pair.ids, pair.label);
for (const track of societyTracks) checkEntries(track.ids, track.name);
checkEntries(cottonTrail.map(([id]) => id), "棉布专题");
checkEntries(Object.keys(reconstructions), "人物复原");
checkEntries(Object.keys(wearingDiagrams), "穿法图解");
checkEntries(Object.values(reconstructedChapters), "章节人物图");
checkEntries(openingScenes.map(({ entry }) => entry), "史前导览");
checkEntries(Object.values(personReconstruction), "身份复原图");
checkEntries(Object.keys(taxonomyOverrides), "衣料和部件校正");
for (const [term, value] of Object.entries(glossary)) {
  check(nonempty(value.meaning) && [...value.meaning].length <= 40, `术语 ${term} 的释义须为1—40字`);
  check(nonempty(value.scope), `术语 ${term} 缺少时地范围`);
  checkEntries(value.ids, `术语 ${term}`);
}
for (const [id, diagram] of Object.entries(wearingDiagrams)) checkSources(diagram.sources, `图解 ${id}`);
for (const [eraId, ids] of Object.entries(chapterDiagramIds)) {
  check(Object.hasOwn(eraCounts, eraId), `图解目录引用了未知时期 ${eraId}`);
  for (const id of ids) check(Object.hasOwn(wearingDiagrams, id), `图解目录缺少图解 ${id}`);
}
for (const [id, visual] of Object.entries(reconstructions)) {
  asset(`${visual.file ?? `reconstruction-${visual.sheet}`}.webp`, `人物复原 ${id}`);
}
for (const id of [...Object.values(reconstructedChapters), ...openingScenes.map(({ entry }) => entry), ...Object.values(personReconstruction)]) {
  check(Boolean(reconstructions[id]), `展示入口缺少 ${id} 的人物复原`);
}
for (const { image } of Object.values(statuses)) if (image) asset(`${image}.webp`, "身份图");

const wardrobeById = new Map();
const figureCount = wardrobeComparisons.reduce((sum, { figures }) => sum + figures.length, 0);
for (const group of wardrobeComparisons) {
  check(validId.test(group.id), `全身组 ID ${group.id} 的格式不合法`);
  check(!wardrobeById.has(group.id), `重复全身组 ID ${group.id}`);
  wardrobeById.set(group.id, group);
  asset(`wardrobe-${group.id}.webp`, group.label);
  for (const figure of group.figures) {
    if (figure.entry) checkEntries([figure.entry], figure.title);
    checkSources(figure.sources, figure.title);
    for (const field of ["title", "datePlace", "occasion", "material", "wearing", "headFeet", "evidence"]) {
      check(nonempty(figure[field]), `${figure.title} 缺少 ${field}`);
    }
  }
}
const indexedWardrobes = Object.values(wardrobesByChapter).flat();
for (const [eraId, ids] of Object.entries(wardrobesByChapter)) {
  check(Object.hasOwn(eraCounts, eraId), `全身目录引用了未知时期 ${eraId}`);
  for (const id of ids) check(wardrobeById.has(id), `${eraId} 引用了不存在的全身组 ${id}`);
}
for (const id of wardrobeById.keys()) {
  check(indexedWardrobes.filter((candidate) => candidate === id).length === 1, `全身组 ${id} 应恰好归入一个时期`);
}
for (const [id, bounds] of Object.entries(wardrobeCropBounds)) {
  check(bounds.length === wardrobeById.get(id)?.figures.length, `全身组 ${id} 的放大取景数量错误`);
  check(bounds.every(([start, end]) => start >= 0 && start < end && end <= 1), `全身组 ${id} 的取景坐标超界`);
}
for (const { era, group, figure } of homeHighlights) {
  check(wardrobesByChapter[era]?.includes(group) && wardrobeById.get(group)?.figures[figure], `首页人物入口无效 ${group}/${figure}`);
}

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join("\n"));
  process.exitCode = 1;
} else {
  console.log(`通过：${entries.length} 条记录，${wardrobeComparisons.length} 组全身对照，${figureCount} 位人物，${Object.keys(wearingDiagrams).length} 幅图解。`);
}
console.log("\n时期");
for (const { id, name } of eras) console.log(`  ${name} ${eraCounts[id]}`);
console.log("\n地区");
for (const [id, name] of Object.entries(regions)) console.log(`  ${name} ${regionCounts[id]}`);
