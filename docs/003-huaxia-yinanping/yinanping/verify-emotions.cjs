const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { hasSession, normalizeAddress, storySourceKeys } = require("./source-rules.cjs");

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const context = vm.createContext({ window: {}, console });
const scripts = [];
for (const [, file, inline] of html.matchAll(/<script(?:\s+[^>]*?\bsrc="([^"]+)")?[^>]*>([\s\S]*?)<\/script>/g)) {
  const script = new vm.Script(file ? fs.readFileSync(path.join(__dirname, file), "utf8") : inline, {
    filename: file || "index.html",
  });
  scripts.push(file || "index.html");
  if (!["connections.js", "timeline.js"].includes(file)) script.runInContext(context);
}

const dataPosition = scripts.indexOf("chronology-data.js");
const emotionIndexPosition = scripts.indexOf("threads/emotion-index.js");
const classicsPosition = scripts.indexOf("threads/emotion-classics.js");
const enrichmentPosition = scripts.indexOf("threads/emotion-legacy-enrichment.js");
assert(emotionIndexPosition > 0 && emotionIndexPosition < dataPosition, "情绪索引加载顺序有误");
assert(classicsPosition > emotionIndexPosition && enrichmentPosition > classicsPosition && enrichmentPosition < dataPosition,
  "传承补录应在旧篇索引之后、通史资料组装之前加载");
assert.equal(enrichmentPosition, scripts.lastIndexOf("threads/emotion-legacy-enrichment.js"), "重复加载传承补录");
const threadFiles = fs.readdirSync(path.join(__dirname, "threads")).filter(file => /^emotions-.+\.js$/.test(file));
for (const file of threadFiles) {
  const scriptPath = "threads/" + file;
  const position = scripts.indexOf(scriptPath);
  assert(position > 0 && position < emotionIndexPosition, "脚本顺序有误 " + scriptPath);
  assert.equal(position, scripts.lastIndexOf(scriptPath), "重复加载 " + scriptPath);
}

const { HUAXIA_CHRONOLOGY, HUAXIA_THREADS, HUAXIA_EMOTION_STORIES, HUAXIA_EMOTION_JOURNEYS } = context.window;
const { HUAXIA_EMOTION_BRANCHES, HUAXIA_SCREEN_STORIES, HUAXIA_SOURCE_REVIEWS } = context.window;
const coreThreads = new Map([
  ["emotions-ancient-heroism", 7],
  ["emotions-loyalty-treachery", 5],
  ["emotions-late-heroism", 10],
  ["emotions-modern-devotion", 6],
  ["emotions-horizons", 11],
  ["emotions-expansion-early", 14],
  ["emotions-expansion-late", 12],
  ["emotions-sentiment-panorama", 16],
  ["emotions-frontier-legacy", 14],
  ["emotions-echoes-and-dreams", 16],
  ["emotions-folk-ordinary", 12],
  ["emotions-v4-early", 14],
  ["emotions-v4-middle", 17],
  ["emotions-v4-late", 16],
  ["emotions-v4-legends", 6],
]);
const expansionThreads = ["emotions-expansion-early", "emotions-expansion-late", "emotions-sentiment-panorama",
  "emotions-frontier-legacy", "emotions-echoes-and-dreams", "emotions-folk-ordinary"];
let previousPosition = 0;
for (const id of expansionThreads) {
  const position = scripts.indexOf(`threads/${id}.js`);
  assert(position > previousPosition && position < emotionIndexPosition, "扩容脚本加载顺序有误 " + id);
  previousPosition = position;
}
const records = [...HUAXIA_CHRONOLOGY.recordsByEra.values()].flat();
const byId = new Map(records.map(record => [record.id, record]));
assert.equal(byId.size, records.length, "全站资料 ID 重复");
const chapters = HUAXIA_THREADS.flatMap(thread => thread.chapters);
assert.equal(new Set(chapters.map(chapter => chapter.id)).size, chapters.length, "专题章节 ID 重复");
const tones = new Set(["admiration", "relief", "grief", "anger", "dilemma", "longing"]);
const motifs = new Set(["loyalty-injustice", "last-stand", "treachery-collapse", "unfulfilled",
  "home-and-country", "unsung-devotion", "cultural-flame", "ordinary-courage"]);
const coveredTones = new Set();
const coveredMotifs = new Set();
const cited = new Set();
const seen = new Set();
const periodCounts = new Map(HUAXIA_CHRONOLOGY.eras.map(era => [era.id, 0]));
const nonempty = value => typeof value === "string" && value.trim().length > 0;
const webLink = url => typeof url === "string" && URL.canParse(url) && /^https?:\/\//i.test(url);
const counterpartIds = entry => Array.isArray(entry.counterpart) ? entry.counterpart :
  entry.counterpart ? [entry.counterpart] : [];
const legacyFields = ["impact", "appraisal", "actions"];
const enrichedEntries = new Set();
function checkSources(keys, id) {
  assert(keys?.length, id + " 缺少史料");
  for (const key of keys) {
    const source = HUAXIA_CHRONOLOGY.sources.get(key);
    assert(source && nonempty(source[0]), id + " 的史料键无效 " + key);
    assert(webLink(source[1]), id + " 的史料网址无效 " + key);
    assert(!hasSession(source[1]), id + " 使用了临时会话或登录网址 " + key);
    cited.add(key);
  }
}

function checkLabels(values, choices, highest, covered, id) {
  assert(Array.isArray(values) && values.length && values.length <= highest &&
    values.length === new Set(values).size, id + " 的标签数量不合规范");
  for (const value of values) {
    assert(choices.has(value), id + " 的标签无效 " + value);
    covered.add(value);
  }
}

const roles = new Set(["帝王", "宗室", "官员", "将领", "士卒", "文人", "学者", "工匠", "商人", "农民",
  "僧道", "医者", "女性家属", "平民", "其他"]);
const genders = new Set(["male", "female", "unknown"]);
function checkStoryMetadata(entry, id, year) {
  {
    assert(Array.isArray(entry.protagonists) && entry.protagonists.length >= 1 && entry.protagonists.length <= 4,
      id + " 的主要当事人应为 1—4 人");
    for (const person of entry.protagonists) {
      assert(nonempty(person.name) && roles.has(person.role) && genders.has(person.gender) && nonempty(person.group),
        id + " 的主要当事人字段有误");
    }
  }
  {
    assert(Array.isArray(entry.visit) && entry.visit.length, id + " 缺少今日寻迹");
    for (const place of entry.visit) {
      assert(nonempty(place.name) && nonempty(place.note), id + " 的寻迹名称或说明为空");
      assert(Array.isArray(place.coords) && place.coords.length === 2 &&
        place.coords.every(coordinate => Number.isFinite(coordinate) && +coordinate.toFixed(3) === coordinate),
        id + " 的寻迹坐标应为最多三位小数的经度、纬度");
      assert(place.overseas === undefined || typeof place.overseas === "boolean", id + " 的海外标识无效");
      const [lon, lat] = place.coords;
      assert(place.overseas ? Math.abs(lon) <= 180 && Math.abs(lat) <= 90 :
        lon >= 70 && lon <= 140 && lat >= 15 && lat <= 55, id + " 的寻迹坐标超出范围");
      checkSources([place.source], id + " 今日寻迹");
    }
  }
  if (entry.month !== undefined || entry.day !== undefined) {
    const { month, day } = entry;
    const leap = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
    const monthLengths = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    assert(Number.isInteger(month) && Number.isInteger(day) && month >= 1 && month <= 12 &&
      day >= 1 && day <= monthLengths[month - 1], id + " 的公历月日无效");
  }
  if (entry.motifs.includes("loyalty-injustice") || entry.rehabilitated !== undefined) {
    const item = entry.rehabilitated;
    assert(item && nonempty(item.what) && (item.year === null || Number.isInteger(item.year)),
      id + " 的平反或追认字段无效");
    if (item.year !== null) {
      assert(item.deathYear === undefined || Number.isInteger(item.deathYear) && item.deathYear <= item.year,
        id + " 的去世年晚于追认或日期无效");
      assert(nonempty(item.by), id + " 缺少平反或追认者");
      checkSources([item.source], id + " 平反或追认");
    }
  }
  if (entry.waiting !== undefined) {
    const { from, to, what, outcome } = entry.waiting;
    assert(Number.isInteger(from) && (to === null || (Number.isInteger(to) && to >= from)) &&
      nonempty(what) && nonempty(outcome), id + " 的等待字段无效");
  }
}

let quoteCount = 0;
const storySourceUrls = new Map();
const fewerThanThree = [];
const chapterById = new Map(chapters.map(chapter => [chapter.id, chapter]));
for (const entry of HUAXIA_EMOTION_STORIES) {
  const id = entry.record;
  const record = byId.get(id);
  assert(record && !seen.has(id), "不存在或反复收录的篇目 " + id);
  seen.add(id);
  assert(Number.isInteger(entry.year ?? record.year ?? record.civilian?.year), id + " 缺少年份");
  assert(nonempty(entry.date || record.date), id + " 缺少纪年说明");
  assert([entry.question, entry.stakes, entry.value, entry.memory].every(nonempty), id + " 缺少必要内容");
  assert(entry.keywords?.length && entry.keywords.every(nonempty), id + " 缺少检索词");
  checkLabels(entry.tones, tones, 3, coveredTones, id);
  checkLabels(entry.motifs, motifs, 2, coveredMotifs, id);
  checkSources(entry.sources, id);
  const documentCount = new Set(entry.sources.map(key => normalizeAddress(HUAXIA_CHRONOLOGY.sources.get(key)[1], false))).size;
  assert(documentCount >= 2, id + " 缺少两个可区分的出处");
  if (documentCount < 3) fewerThanThree.push(id);
  checkStoryMetadata(entry, id, entry.year ?? record.year ?? record.civilian?.year);
  assert(entry.evidence === undefined || ["history", "legend", "literature"].includes(entry.evidence),
    id + " 的证据分类无效");
  assert(entry.legacy, id + " 缺少后世回响");
  for (const field of legacyFields) assert(nonempty(entry.legacy[field]), id + " 缺少传承字段 " + field);
  for (const field of ["honors", "laterVoices"]) {
    if (field in entry.legacy) assert(nonempty(entry.legacy[field]), id + " 的可选传承字段为空 " + field);
  }
  checkSources(entry.legacy.sources, id + " 后世回响");
  if (entry.legacy.honors && entry.legacy.laterVoices) enrichedEntries.add(id);
  if (entry.quote) {
    assert(nonempty(entry.quote.text) && nonempty(entry.quote.by), id + " 引文缺少正文或署名");
    assert([...entry.quote.text].length <= 40, id + " 引文超过 40 字");
    checkSources([entry.quote.source], id);
    quoteCount++;
  }
  const chapter = chapterById.get(id);
  for (const key of storySourceKeys({ emotion: entry, chapter, record })) {
    const source = HUAXIA_CHRONOLOGY.sources.get(key);
    if (!source) continue;
    const url = normalizeAddress(source[1]);
    const existing = storySourceUrls.get(url);
    assert(!existing || existing === key, "同一网址重复登记 " + existing + " / " + key + " " + url);
    storySourceUrls.set(url, key);
  }
  const counterparts = counterpartIds(entry);
  assert.equal(new Set(counterparts).size, counterparts.length, id + " 的对照篇目重复");
  assert(!counterparts.includes(id), id + " 的对照误指本篇");
  for (const linked of [...counterparts, ...(entry.echoes || [])]) {
    assert(byId.has(linked), id + " 的关联篇目不存在 " + linked);
  }
  for (const linked of counterparts) {
    const reverse = HUAXIA_EMOTION_STORIES.find(story => story.record === linked);
    assert(reverse && counterpartIds(reverse).includes(id), id + " 的对照篇目缺少回链 " + linked);
  }
  periodCounts.set(record.era.id, periodCounts.get(record.era.id) + 1);
}

if (process.argv.includes("--strict-sources")) {
  assert(!fewerThanThree.length, fewerThanThree.length + " 篇少于三个不同文档\n" + fewerThanThree.join("\n"));
}

const newChapters = chapters.filter(chapter => chapter.emotion);
for (const chapter of newChapters) {
  assert(chapter.sections.length >= 3 && seen.has(chapter.id), chapter.id + " 缺少正文或情绪目录收录");
  for (const section of chapter.sections) checkSources(section.sources, chapter.id);
  for (const value of chapter.values || []) checkSources(value.sources, chapter.id);
  checkSources(chapter.memory?.sources, chapter.id);
  for (const id of chapter.refs || []) assert(byId.has(id), chapter.id + " 的正文关联篇目不存在 " + id);
}
for (const [id, entry] of Object.entries(context.window.HUAXIA_CIVILIAN_INDEX)) {
  assert(byId.has(id), "民间人物篇目不存在 " + id);
  checkSources(entry.sources, id);
}

const journeys = new Set();
for (const journey of HUAXIA_EMOTION_JOURNEYS) {
  assert(nonempty(journey.id) && !journeys.has(journey.id) && nonempty(journey.title) && nonempty(journey.lead),
    "策展路线的名称、ID 或导语无效");
  journeys.add(journey.id);
  assert(journey.records.length >= 2 && new Set(journey.records).size === journey.records.length, journey.title);
  for (const id of journey.records) assert(byId.has(id), journey.title + " 的篇目不存在 " + id);
}

const v4StoryCount = [...coreThreads].reduce((total, [id, count]) =>
  total + (id.startsWith("emotions-v4-") ? count : 0), 0);
assert.equal(HUAXIA_EMOTION_STORIES.length, 199 + v4StoryCount, "情绪故事数与基线及新增篇目不符");
for (const [era, minimum] of Object.entries({
  "xia-shang-zhou": 5, "spring-warring": 12, "three-jin-north-south": 15, "sui-tang": 16,
  "five-dynasties": 8, yuan: 8, qing: 12,
})) {
  assert(periodCounts.get(era) >= minimum, era + " 未达到扩充后的最低篇数");
}
assert(quoteCount >= 140, "原声墙少于基线及新增民间篇目的 140 则引文");
assert(enrichedEntries.size >= 60, "不少于 60 篇应同时具备追认和后世人物记录");
for (const id of ["return-yue-fei-withdrawal", "guard-middle-yu-qian-beijing", "guard-mq-ningyuan", "city-yangzhou",
  "guard-ancient-wuzhangyuan", "qu-yuan-poetry", "sima-qian-shiji", "city-changshan", "city-suiyang", "guard-yuan-linan",
  "guard-medieval-yashan", "guard-ancient-huo-qu-bing", "return-li-ling-su-wu", "guard-medieval-yang-ye", "guard-mq-taizhou",
  "guard-mq-zeelandia", "guard-mq-western-campaign", "expedition-burma", "guard-modern-sihang", "guard-modern-shangganling"]) {
  assert(enrichedEntries.has(id), id + " 尚缺后世追认或后世人物记录");
}
for (const id of ["su-shi-huangzhou-writing", "guard-medieval-chanzhou", "perspective-dujiangyan"]) {
  assert(seen.has(id), "复用的篇目未接入时间主线 " + id);
}
assert.equal(journeys.size, 13, "策展路线数与规划不符");
const legendJourney = HUAXIA_EMOTION_JOURNEYS.find(journey => journey.id === "legend-and-opera");
assert(legendJourney && legendJourney.records.length >= 6 && legendJourney.records.every(id =>
  ["legend", "literature"].includes(HUAXIA_EMOTION_STORIES.find(story => story.record === id)?.evidence)),
"传说路线缺少体裁标注");
for (const id of ["late-justice", "what-was-lost", "homes-across-water", "friends-who-remember", "mourning-a-spouse"]) {
  const journey = HUAXIA_EMOTION_JOURNEYS.find(candidate => candidate.id === id);
  assert(journey && journey.records.length >= 5 && journey.records.length <= 10, id + " 路线应有 5—10 篇");
  assert(journey.records.every(record => seen.has(record)), id + " 路线包含无故事详情的条目");
}
for (const id of ["people-keep-their-homeland", "dreams-across-centuries"]) {
  const journey = HUAXIA_EMOTION_JOURNEYS.find(candidate => candidate.id === id);
  assert(journey, "缺少新增的策展路线 " + id);
  let previousYear = -Infinity;
  for (const recordId of journey.records) {
    const record = byId.get(recordId);
    const entry = HUAXIA_EMOTION_STORIES.find(story => story.record === recordId);
    assert(entry, journey.title + " 缺少情绪正文 " + recordId);
    const year = entry.year ?? record.year ?? record.civilian?.year;
    assert(year >= previousYear, journey.title + " 的故事时间未顺排 " + recordId);
    previousYear = year;
  }
}
assert.equal(HUAXIA_EMOTION_BRANCHES.length, 3, "支线数量与规划不符");
for (const branch of HUAXIA_EMOTION_BRANCHES) {
  assert(nonempty(branch.id) && !journeys.has(branch.id) && nonempty(branch.title) && nonempty(branch.lead),
    "支线的名称、ID 或导语无效");
  journeys.add(branch.id);
  assert(branch.records.length >= 2 && new Set(branch.records).size === branch.records.length, branch.title);
  let previous = -Infinity;
  for (const id of branch.records) {
    const record = byId.get(id);
    const entry = HUAXIA_EMOTION_STORIES.find(story => story.record === id);
    assert(record && entry, branch.title + " 的情绪篇目不存在 " + id);
    const year = entry.year ?? record.year ?? record.civilian?.year;
    assert(year >= previous, branch.title + " 的故事时间未顺排");
    previous = year;
  }
}
for (const id of ["emotion-v3-yurang-houying", "civilian-ming-suzhou-five", "civilian-ming-wu-youxing",
  "emotion-v3-wu-liande", "emotion-v3-tang-feifan", "emotion-v3-xinan-lianda"]) {
  const entry = HUAXIA_EMOTION_STORIES.find(story => story.record === id);
  assert(entry?.quote?.source && entry.echoes?.length, id + " 缺少可查引文或对读");
}
const landmarks = context.window.HUAXIA_EMOTION_LANDMARKS;
assert(landmarks.length >= 12 && landmarks.length <= 15, "地图地标数量不符");
assert.equal(new Set(landmarks.map(place => place.id)).size, landmarks.length, "地图地标 ID 重复");
for (const place of landmarks) {
  assert(nonempty(place.name) && nonempty(place.lead), place.id + " 缺少名称或地图说明");
  assert(Number.isFinite(place.lon) && Number.isFinite(place.lat), place.id + " 缺少坐标");
  assert(place.records.length && place.records.length === new Set(place.records).size, place.id + " 的地点资料为空或有重复");
  if (place.source) assert(nonempty(place.source[0]) && webLink(place.source[1]), place.id + " 地点出处无效");
  for (const id of place.records) {
    const record = byId.get(id);
    const entry = HUAXIA_EMOTION_STORIES.find(story => story.record === id);
    assert(record && Number.isInteger(entry?.year ?? record.year ?? record.civilian?.year), place.id + " 地图篇目无效 " + id);
  }
}

const visits = context.window.HUAXIA_EMOTION_VISITS;
assert.equal(visits.length, HUAXIA_EMOTION_STORIES.length, "寻迹坐标数与故事篇数不同");
assert.equal(new Set(visits.map(place => place.record)).size, seen.size, "地图寻迹缺少故事或重复收录");

function checkReadingIndex(entries) {
  const ids = new Set();
  for (const entry of entries) {
    const record = byId.get(entry.record);
    assert(record && !ids.has(record.id), "对读篇目未登记或重复 " + entry.record);
    assert(Number.isInteger(entry.year ?? record.year ?? record.civilian?.year), record.id + " 的对读缺少排序年份");
    ids.add(record.id);
  }
  return ids;
}

const screenIds = checkReadingIndex(HUAXIA_SCREEN_STORIES);
const reviewIds = checkReadingIndex(HUAXIA_SOURCE_REVIEWS);
for (const entry of HUAXIA_SCREEN_STORIES) {
  assert(entry.works.length, entry.record + " 缺少对读作品");
  for (const work of entry.works) {
    assert([work.title, work.format, work.release, work.history, work.adaptation].every(nonempty),
      entry.record + " 的作品信息缺项");
    for (const references of [work.historySources, work.workSources]) {
      assert(references.length && references.every(([name, url]) => nonempty(name) && webLink(url)),
        entry.record + " 缺少可查的双边出处");
    }
  }
  for (const id of entry.relatedEmotions || []) assert(seen.has(id), entry.record + " 缺少关联情绪正文 " + id);
}
for (const review of HUAXIA_SOURCE_REVIEWS) {
  assert([review.question, review.finding, review.followup].every(nonempty) && review.readings.length >= 2,
    review.record + " 的史料对读缺项");
  for (const reading of review.readings) checkSources(reading.sources, review.record);
}
for (const id of ["city-suiyang", "return-yue-fei-withdrawal", "guard-mq-taizhou", "emotion-hero-lin-juemin",
  "emotion-hero-zhao-yiman", "guard-modern-sihang", "emotion-v3-xinan-lianda", "emotion-fl-jizhong-tunnels",
  "emotion-sent-qiaopi", "civilian-modern-first-atomic-train"]) {
  assert(screenIds.has(id) && reviewIds.has(id), id + " 缺少作品或史料对读");
  const screen = HUAXIA_SCREEN_STORIES.find(entry => entry.record === id);
  assert(seen.has(id) || screen.relatedEmotions?.length, id + " 缺少情绪正文入口");
}

assert.equal(coveredTones.size, tones.size, "感受未完整覆盖");
assert.equal(coveredMotifs.size, motifs.size, "母题未完整覆盖");
for (const period of ["xia-shang-zhou", "spring-warring", "qin-han", "three-jin-north-south", "sui-tang", "five-dynasties",
  "song-liao-jin", "yuan", "ming", "qing", "late-qing", "republic", "modern"]) {
  assert(periodCounts.get(period) > 0, "核心时期缺少情绪故事 " + period);
}

const editorialPhrases = /须逐条查传|可分别核对|可以分别核对|可以核对哪些话|公开报道可以核对|公开影件和报道可以核对|正史保存了|能分别核对|访谈可以核对身份/;
const chapterLengths = [];
const folkLengths = [];
for (const [id, expectedCount] of coreThreads) {
  const thread = HUAXIA_THREADS.find(candidate => candidate.id === id);
  assert.equal(thread?.chapters.length, expectedCount, id + " 的核心篇目数量不符");
  for (const chapter of thread.chapters) {
    assert(chapter.emotion?.legacy, chapter.id + " 缺少后世回响");
    assert.equal(chapter.sections.length, 3, chapter.id + " 正文应有三节");
    for (const section of chapter.sections) {
      assert(nonempty(section.title) && nonempty(section.text), chapter.id + " 有空白章节");
      const phrase = section.text.match(editorialPhrases)?.[0];
      assert(!phrase, chapter.id + " 正文残留考据说明用语 " + phrase);
    }
    const length = chapter.sections.reduce((total, section) => total + [...section.text.replace(/\s/gu, "")].length, 0);
    assert(length >= 280, chapter.id + " 的三节正文仅有 " + length + " 个非空白字符");
    if (id.startsWith("emotions-v4-")) {
      assert(length >= 380 && length <= 500, chapter.id + " 的三节正文不在 380—500 字之间");
      assert(chapter.emotion.quote && nonempty(chapter.emotion.legacy.laterVoices) && chapter.emotion.echoes?.length,
        chapter.id + " 缺少原声、后世人物或同题对读");
      assert(/^emotion-v4-[a-z]+(?:-[a-z]+)*$/.test(chapter.id), chapter.id + " 的新增篇目 ID 格式有误");
    }
    chapterLengths.push(length);
    if (id === "emotions-folk-ordinary") {
      assert(chapter.emotion?.quote && nonempty(chapter.emotion.legacy.laterVoices) && chapter.emotion.echoes?.length,
        chapter.id + " 缺少原声、后世人物或同题对读");
      folkLengths.push(length);
    }
  }
}
const average = chapterLengths.reduce((total, length) => total + length, 0) / chapterLengths.length;
assert(average >= 350, "核心正文平均少于 350 个非空白字符");
const folkAverage = folkLengths.reduce((total, length) => total + length, 0) / folkLengths.length;
assert(folkAverage >= 350, "新民间正文平均少于 350 个非空白字符");
const workCount = HUAXIA_SCREEN_STORIES.reduce((total, entry) => total + entry.works.length, 0);
console.log(`通过校验：${HUAXIA_EMOTION_STORIES.length} 篇情绪故事，${quoteCount} 则原声，${HUAXIA_EMOTION_JOURNEYS.length} 条路线，${HUAXIA_EMOTION_BRANCHES.length} 条支线。`);
console.log(`核心 ${chapterLengths.length} 篇，每篇三节，平均 ${average.toFixed(1)} 字符，最短 ${Math.min(...chapterLengths)}，最长 ${Math.max(...chapterLengths)}。`);
console.log(`新增民间 ${folkLengths.length} 篇，平均 ${folkAverage.toFixed(1)} 字符，最短 ${Math.min(...folkLengths)}，最长 ${Math.max(...folkLengths)}。`);
console.log(`后世回响覆盖率 100%，${enrichedEntries.size} 篇同时含追认及后世人物记录。`);
console.log(`${landmarks.length} 个地图地标、${visits.length} 个寻迹坐标，${workCount} 部作品对应 ${screenIds.size} 篇史事，${reviewIds.size} 组史料对读，核对 ${cited.size} 个有效史料键。`);
for (const era of HUAXIA_CHRONOLOGY.eras) console.log(`${era.title}：${periodCounts.get(era.id)} 篇`);
