import fs from "node:fs";
import path from "node:path";
import { auditDir, cacheDir, sources, stories, writeCsv } from "./audit-data.mjs";

const loadReview = name => {
  const file = path.join(auditDir, name);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
};
const review = loadReview("claim-review.json");
const visitReview = loadReview("visit-review.json");
const coastlineFile = path.join(cacheDir, "coastline.json");
const coastline = fs.existsSync(coastlineFile) ? JSON.parse(fs.readFileSync(coastlineFile, "utf8")) : {};
const claimRows = [];
const visitRows = [];
const marks = new Set(["consistent", "minor", "conflict", "unverifiable", "disputed"]);
const totals = {};
const visitTotals = {};

function classify(text) {
  if (/追复|追封|谥号|追认|平反|改葬|恢复名誉|无罪/.test(text)) return "平反或追认";
  if (/\d{1,4}\s*[年月日]|正月|闰月|(?:崇祯|永乐|天宝|道光|万历|咸丰|洪武|建炎|绍兴)[元一二三四五六七八九十]+年/.test(text)) return "年代与月日";
  if (/[两二三四五六七八九十百千万\d]+(?:[天月载人艘匹户里座名件]|余[人艘里名年])/.test(text)) return "数字与时长";
  if (/任命|出任|出身|籍贯|将军|节度使|太守|督师|知县|少将/.test(text)) return "人物与身份";
  if (/故居|遗址|史馆|博物馆|祠堂|墓|关|宫|驿/.test(text)) return "地名或记忆地点";
  return "经过、记忆或解释";
}

function evidence(keys) {
  return [...new Set(keys)].map(key => sources.get(key)).filter(Boolean)
    .map(([title, url]) => title + " " + url).join("；");
}

function addClaim(story, field, text, keys, type = classify(text)) {
  const manual = review[story.id]?.find(item => item.field === field && item.text === text);
  if (manual && (!marks.has(manual.mark) || !manual.evidence)) {
    throw Error("无效的人工核查记录：" + story.id + " " + field);
  }
  const mark = manual?.mark || "pending";
  totals[mark] = (totals[mark] || 0) + 1;
  claimRows.push([
    story.id, text, type, manual?.evidence || "", mark,
    manual?.note || "待对照正文。此行仅提取待核句或解释，登记出处是检索入口。",
    field, evidence(keys),
  ]);
}

function addSentences(story, field, text, keys) {
  for (const part of text?.match(/[^。！？；]+[。！？；]?/gu) || []) {
    const sentence = part.trim();
    if (sentence) addClaim(story, field, sentence, keys);
  }
}

for (const story of stories) {
  const { emotion, record, chapter } = story;
  const metadataSources = emotion.sources;
  const originalSections = chapter?.sections || record.sections;
  originalSections.forEach((section, index) =>
    addSentences(story, "section." + (index + 1), section.text, section.sources?.length ? section.sources : metadataSources));
  for (const field of ["laterVoices", "impact", "appraisal", "actions", "honors"]) {
    addSentences(story, "legacy." + field, emotion.legacy[field], emotion.legacy.sources);
  }
  addClaim(story, "year", String(record.year ?? emotion.year) + "｜" + record.date, metadataSources, "主线年与纪年");
  if (emotion.month !== undefined) {
    addClaim(story, "month/day", emotion.month + " 月 " + emotion.day + " 日｜" + record.date,
      metadataSources, "公历月日与原纪年");
  }
  if (emotion.rehabilitated) {
    const { year, by, what, source, deathYear } = emotion.rehabilitated;
    addClaim(story, "rehabilitated", [year ?? "未列年份", by, what,
      Number.isInteger(deathYear) ? "去世年 " + deathYear : ""].filter(Boolean).join("｜"),
      source ? [source] : metadataSources, "平反或追认");
  }
  if (emotion.waiting) {
    const { from, to, what, outcome } = emotion.waiting;
    addClaim(story, "waiting", [from, to ?? "没有等到", what, outcome].join("｜"),
      metadataSources, "等待起讫及结果");
  }
  for (const place of emotion.visit) {
    const [lon, lat] = place.coords;
    const key = [place.name, ...place.coords].join("|");
    const manual = visitReview[story.id]?.[key];
    const landCheck = coastline[story.id]?.[key] || "";
    const approximate = /约位|一带|区域|附近|约点/.test(place.note + place.name);
    const status = manual?.mark || (landCheck === "陆地线外" ? "coastline-check" : (approximate ? "approximate" : "pending"));
    visitTotals[status] = (visitTotals[status] || 0) + 1;
    visitRows.push([story.id, place.name, lon, lat, place.note, evidence([place.source]), status,
      landCheck, manual?.evidence || "", manual?.note || (landCheck === "陆地线外" ? "初筛发现点在陆地线外，需核对小岛、港区和历史事件地点"
        : "已检查数据格式，精确位置与地名还需查对")]);
  }
}
writeCsv("claims.csv", ["篇目 id","事实原文","类型","对照来源标题与网址","标记","处理意见","字段","原登记出处"], claimRows);
writeCsv("visit.csv", ["篇目 id","寻迹点","经度","纬度","现有说明","现有出处","复核标记","Natural Earth 初筛","核查依据","处理意见"], visitRows);
console.log(JSON.stringify({ stories: stories.length, claims: totals, visits: visitTotals }));
