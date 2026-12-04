import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";

export const auditDir = path.dirname(fileURLToPath(import.meta.url));
export const cacheDir = process.env.HUAXIA_AUDIT_CACHE || path.join(tmpdir(), "huaxia-003-audit");
const site = path.dirname(auditDir);
const html = fs.readFileSync(path.join(site, "index.html"), "utf8");
const context = vm.createContext({ window: {}, console });
for (const [, file, inline] of html.matchAll(/<script(?:\s+[^>]*?\bsrc="([^"]+)")?[^>]*>([\s\S]*?)<\/script>/g)) {
  if (["timeline.js", "connections.js", "emotion-views.js"].includes(file)) continue;
  vm.runInContext(file ? fs.readFileSync(path.join(site, file), "utf8") : inline, context, {
    filename: file || "index.html",
  });
}
const { HUAXIA_CHRONOLOGY, HUAXIA_EMOTION_STORIES, HUAXIA_THREADS } = context.window;
export const sources = HUAXIA_CHRONOLOGY.sources;
const records = new Map([...HUAXIA_CHRONOLOGY.recordsByEra.values()].flat().map(record => [record.id, record]));
const chapters = new Map(HUAXIA_THREADS.flatMap(thread => thread.chapters).map(chapter => [chapter.id, chapter]));
export const stories = HUAXIA_EMOTION_STORIES.map(emotion => ({
  id: emotion.record,
  emotion,
  record: records.get(emotion.record),
  chapter: chapters.get(emotion.record),
})).sort((a, b) => Number(b.id.startsWith("emotion-v4-")) - Number(a.id.startsWith("emotion-v4-")));

export function citedByStory({ emotion, chapter, record }) {
  return new Set([
    ...emotion.sources,
    ...emotion.legacy.sources,
    emotion.quote?.source,
    emotion.rehabilitated?.source,
    ...emotion.visit.map(place => place.source),
    ...(chapter?.sections || record.sections).flatMap(section => section.sources || []),
    ...(chapter?.values || record.values || []).flatMap(value => value.sources || []),
    ...(chapter?.memory?.sources || record.memory?.sources || []),
  ].filter(Boolean));
}

export function normalizeAddress(address, includeFragment = true) {
  const url = new URL(address);
  if (!includeFragment) url.hash = "";
  return url.href;
}

export function hasSession(address) {
  const url = new URL(address);
  const parameter = /^(?:jsessionid|phpsessid|session(?:_?id|_?key|_?token)?|login(?:_?token|_?id)?|access_token)$/i;
  return [...url.searchParams.keys()].some(key => parameter.test(key)) ||
    /(?:^|[;/])(?:jsessionid|phpsessid|session)(?:[=/;]|$)/i.test(decodeURI(url.pathname).replace(/%3[bB]/g, ";").replace(/%3[dD]/g, "=")) ||
    /(?:^|\/)(?:login|sign-in|signin)(?:\/|[.]|$)/i.test(url.pathname);
}

export function cachePath(url) {
  const key = createHash("sha256").update(normalizeAddress(url, false)).digest("hex");
  return path.join(cacheDir, key);
}

export function writeCsv(name, headers, rows) {
  const cell = value => '"' + String(value ?? "").replaceAll('"', '""') + '"';
  const output = [headers, ...rows].map(row => row.map(cell).join(",")).join("\n") + "\n";
  fs.writeFileSync(path.join(auditDir, name), "\uFEFF" + output, "utf8");
}
