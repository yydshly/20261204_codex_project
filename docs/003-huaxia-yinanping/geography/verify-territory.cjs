const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const context = vm.createContext({ window: {} });
const scripts = new Set();

for (const [, attributes, inline] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
  const source = attributes.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
  const file = source?.split(/[?#]/, 1)[0];
  const name = file || `index.html 内联脚本 ${scripts.size + 1}`;
  assert(!scripts.has(name), `脚本重复加载：${name}`);
  scripts.add(name);
  const code = file ? fs.readFileSync(path.join(__dirname, file), "utf8") : inline;
  vm.runInContext(code, context, { filename: name });
}
assert(scripts.size > 0, "地图入口未加载脚本");

const {
  TERRITORY_CHAPTERS: chapters,
  TERRITORY_GUIDE_SECTIONS: sections,
  TERRITORY_GUIDE_AUDIO: audio,
  TERRITORY_FULL_BOUNDS: bounds,
  getTerritoryGuideFrames: guideFrames,
} = context.window;
assert(Array.isArray(chapters), "未加载主线章节");
assert(Array.isArray(sections), "未加载导览分镜");
assert(audio && typeof audio === "object", "未加载音频清单");
assert(Array.isArray(bounds) && bounds.length === 4 && bounds.every(Number.isFinite), "未加载全图经纬度范围");

const cueList = sections.flatMap(section => section.cues);
assert.equal(chapters.length, 31, "主线章节数");
assert.equal(cueList.length, 90, "导览分镜数");

function idsOf(records, label) {
  const ids = new Set();
  for (const { id } of records) {
    assert(typeof id === "string" && id.trim(), `${label}缺少 ID`);
    assert(!ids.has(id), `${label} ID 重复：${id}`);
    ids.add(id);
  }
  return ids;
}

const chapterIds = idsOf(chapters, "章节");
const cueIds = idsOf(cueList, "分镜");
const audioDirectory = path.join(__dirname, "guide-audio");
const audioEntries = fs.readdirSync(audioDirectory, { withFileTypes: true });
const audioFiles = new Set(audioEntries.filter(entry => entry.isFile()).map(entry => entry.name));
const referencedFiles = new Set();
const [west, south, east, north] = bounds;

function verifyCoordinates(at, label) {
  assert(Array.isArray(at) && at.length === 2 && at.every(Number.isFinite), `${label}缺少有效经纬度`);
  const [lon, lat] = at;
  assert(lon >= west && lon <= east && lat >= south && lat <= north,
    `${label}坐标超出全图范围：${lon}, ${lat}`);
}

for (const cue of cueList) {
  const label = `分镜 ${cue.id}`;
  assert(chapterIds.has(cue.chapter), `${label}引用了不存在的章节：${cue.chapter}`);
  assert(typeof cue.period === "string" && cue.period.trim(), `${label}缺少 period`);
  verifyCoordinates(cue.at, label);
  if (cue.embedYear !== undefined) {
    const chapter = chapters.find(chapter => chapter.id === cue.chapter);
    assert(chapter.maps.some(map => String(map.year) === cue.embedYear), `${label}引用了不存在的嵌入年图`);
  }
  for (const [index, segment] of (cue.segments || []).entries()) {
    if (segment.at !== undefined) verifyCoordinates(segment.at, `${label}第 ${index + 1} 个地图位置`);
  }
  const { file, ms, frameMs } = audio[cue.id] ?? {};
  assert(typeof file === "string" && /^[^/\\]+\.mp3$/i.test(file), `${label}缺少音频文件名`);
  assert(audioFiles.has(file), `${label}的音频文件不存在：${file}`);
  assert(Number.isFinite(ms) && ms > 0, `${label}的音频时长无效`);
  if (cue.segments) {
    assert(Array.isArray(frameMs) && frameMs.length === cue.segments.length && frameMs[0] === 0 && frameMs.every(Number.isFinite),
      `${label}的音频时间点与地图镜头数不符`);
  }
  const frames = guideFrames(cue);
  assert(frames[0]?.seconds === 0 && frames.every(({ seconds }, index) =>
    Number.isFinite(seconds) && seconds * 1000 < ms && (index === 0 || seconds > frames[index - 1].seconds)),
    `${label}的地图时间点超出音频时长或顺序有误`);
  referencedFiles.add(file);
}

for (const id of Object.keys(audio)) {
  assert(cueIds.has(id), `音频清单引用了不存在的分镜：${id}`);
}
const unreferenced = audioEntries.map(entry => entry.name).filter(file => !referencedFiles.has(file)).sort();
assert(unreferenced.length === 0, `guide-audio/ 有 ${unreferenced.length} 个未引用文件：\n${unreferenced.join("\n")}`);

console.log(`015 校验通过：${scripts.size} 个脚本，${chapters.length} 个章节，${cueList.length} 个分镜，${referencedFiles.size} 个音频文件，0 个未引用文件。`);
