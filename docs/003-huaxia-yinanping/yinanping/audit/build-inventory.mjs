import fs from "node:fs";
import path from "node:path";
import { cacheDir, cachePath, citedByStory, normalizeAddress, sources, stories, writeCsv } from "./audit-data.mjs";

const weakList = new Set([
  "emotion-late-qing-iron-tears", "emotion-modern-deng-jiaxian", "emotion-exp-nan-rendong",
  "emotion-folk-wang-shunyou", "emotion-v4-chinese-exclusion", "emotion-v4-angel-island",
  "civilian-late-liaodong-refugees", "civilian-republic-henan-famine-railway",
]);

export function sourceType([title, address]) {
  const { hostname, pathname } = new URL(address);
  if (/(?:^|\.)(?:wikipedia\.org|baike\.baidu\.com|baike\.sogou\.com|baike\.com|zhihu\.com|baidu\.com|quora\.com)$/.test(hostname)) return "百科及问答";
  if (/(?:^|\.)(?:wikisource\.org|ctext\.org|shidianguji\.com|guoxuedashi\.net|kanripo\.org)$/.test(hostname)) return "古籍及原始文献";
  if (hostname === "upload.wikimedia.org" && pathname.includes("/wikipedia/commons/")) return "维基共享扫描件";
  if (/(?:gov(?:\.cn|\.tw|\.hk|\.uk)?|mil|archives\.org\.uk)$/.test(hostname) || /(?:故宫博物院|博物馆|纪念馆|档案馆|档案局|国史馆|國史館|典藏網)/.test(title)) return "政府、档案或馆藏候选";
  if (/(?:edu|ac)(?:\.[a-z]+)?$/.test(hostname) || /(?:jstor\.org|cnki\.net|doi\.org|sinica\.edu\.tw|springer\.com|nature\.com|cambridge\.org|uchicago\.edu)$/.test(hostname)) return "院校或学术出版候选";
  if (/(?:people\.com\.cn|xinhuanet\.com|news\.cn|cctv\.com|cntv\.cn|gmw\.cn|81\.cn|cri\.cn|chinanews\.com\.cn)$/.test(hostname)) return "官方媒体候选";
  if (/(?:sohu\.com|163\.com|sina\.com\.cn|qq\.com|thepaper\.cn|ifeng\.com|toutiao\.com)$/.test(hostname)) return "商业平台";
  return "其他";
}

const entries = stories.map(story => ({
  ...story,
  sources: [...citedByStory(story)].map(key => {
    const source = sources.get(key);
    return { key, title: source[0], url: source[1], cache: cachePath(source[1]), category: sourceType(source) };
  }),
  direct: story.emotion.sources,
}));
const byUrl = new Map();
const usedKeys = new Map();
for (const { sources: references } of entries) {
  for (const source of references) {
    usedKeys.set(source.key, source);
    const url = normalizeAddress(source.url);
    if (!byUrl.has(url)) byUrl.set(url, new Set());
    byUrl.get(url).add(source.key);
  }
}
const weak = new Set(["百科及问答", "商业平台", "维基共享扫描件"]);
const rows = [];
for (const entry of entries) {
  const direct = entry.direct.map(key => usedKeys.get(key));
  const urls = new Set(direct.map(({ url }) => normalizeAddress(url)));
  const exactDocuments = new Set(direct.map(({ url }) => normalizeAddress(url, false)));
  const titles = direct.map(s => s.title + " [" + s.category + "]").join("；");
  if (urls.size < 3) rows.push(["直接出处少于 3 个", entry.id, urls.size, direct.map(s => s.key).join(" "), [...urls].join(" "), titles]);
  else if (exactDocuments.size < 3) rows.push(["不同文档少于 3 个", entry.id, exactDocuments.size, direct.map(s => s.key).join(" "), [...urls].join(" "), titles]);
  if (weakList.has(entry.id) || direct.every(s => weak.has(s.category))) {
    const finding = direct.every(s => weak.has(s.category)) ? "全部出处疑似偏弱" : "指令指定优先核对";
    rows.push([finding, entry.id, urls.size, direct.map(s => s.key).join(" "), [...urls].join(" "), titles]);
  }
}
for (const [url, keys] of byUrl) {
  if (keys.size > 1) rows.push(["同一网址多键", "", keys.size, [...keys].sort().join(" "), url, "合并前检查各副键是否被其他子站或脚本引用"]);
}
writeCsv("sources-structure.csv", ["检查项","篇目 id","数量","出处键","网址","备注"], rows);
fs.mkdirSync(cacheDir, {recursive: true});
fs.writeFileSync(path.join(cacheDir, "inventory.json"), JSON.stringify(entries), "utf8");
const types = {};
for (const source of usedKeys.values()) types[source.category] = (types[source.category] || 0) + 1;
console.log(JSON.stringify({stories:entries.length, quotes:entries.filter(s=>s.emotion.quote).length,
  sourceKeys:usedKeys.size, exactUrls:byUrl.size, types,
  structure: Object.fromEntries([...new Set(rows.map(row => row[0]))].map(key => [key, rows.filter(row=>row[0]===key).length])),
  inventory: path.join(cacheDir, "inventory.json")}));
