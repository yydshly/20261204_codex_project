import fs from "node:fs/promises";
import path from "node:path";
import {
  auditDir, cacheDir, cachePath, citedByStory, hasSession, normalizeAddress, sources, stories, writeCsv,
} from "./audit-data.mjs";

const fetchOptions = {
  redirect: "follow",
  headers: {
    "User-Agent": "HuaxiaSourceAudit/1.0 (https://github.com/yydshly/20261204_codex_project)",
    "Accept": "text/html,application/xhtml+xml,application/pdf,text/plain;q=0.9,*/*;q=0.1",
    "Accept-Language": "zh-CN,zh-TW;q=0.9,en;q=0.8",
  },
};
const urlKeys = [...new Set(stories.flatMap(story => [...citedByStory(story)]))].sort();
const byAddress = new Map();
for (const key of urlKeys) {
  const address = normalizeAddress(sources.get(key)[1], false);
  if (!byAddress.has(address)) byAddress.set(address, []);
  byAddress.get(address).push(key);
}
const network = new Map();
const failures = new Set([403, 429, 500, 502, 503, 504]);

function displayText(value) {
  return value.replace(/<[^>]*>/g, " ").replace(/&(?:nbsp|amp|quot|apos|lt|gt);|&#(?:x[0-9a-f]+|\d+);/gi, token => {
    const basic = {"&nbsp;":" ", "&amp;":"&", "&quot;":'"', "&apos;":"'", "&lt;":"<", "&gt;":">"};
    if (token in basic) return basic[token];
    const n = token.startsWith("&#x") ? parseInt(token.slice(3, -1), 16) : Number(token.slice(2, -1));
    return n > 0 && n <= 0x10FFFF ? String.fromCodePoint(n) : " ";
  }).replace(/\s+/g, " ").trim();
}

function titleMatch(expected, actual) {
  const simplify = title => title.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  const reference = simplify(expected);
  const title = simplify(actual);
  if (!title || /^(index|homepage|home|untitled|404|403|justamoment|accessdenied|requestrejected)$/.test(title)) return 0;
  const left = [...new Set(Array.from(reference).slice(0, -1).map((c, i, a) => c + (a[i + 1] || reference.at(-1))))];
  if (!left.length) return 0;
  return left.filter(pair => title.includes(pair)).length / left.length;
}

async function readBody(response, maxBytes) {
  const chunks = [];
  let size = 0;
  const reader = response.body?.getReader();
  if (!reader) return Buffer.alloc(0);
  try {
    while (size < maxBytes) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value.subarray(0, maxBytes - size));
      size += value.length;
    }
  } finally {
    await reader.cancel().catch(() => {});
  }
  return Buffer.concat(chunks);
}

async function request(address, store) {
  const file = cachePath(address);
  if (process.argv.includes("--resume")) {
    try {
      const saved = JSON.parse(await fs.readFile(file + ".json", "utf8"));
      const succeeded = saved.status >= 200 && saved.status < 300 && !saved.error;
      if (succeeded && store) {
        await Promise.any([".html", ".pdf"].map(ext => fs.access(file + ext)));
      }
      if (succeeded || !process.argv.includes("--retry-failed")) return saved;
    } catch (error) {
      if (error.code !== "ENOENT" && !(error instanceof AggregateError)) throw error;
    }
  }
  const result = { status: 0, final: "", title: "", contentType: "", error: "" };
  if (hasSession(address)) return { ...result, error: "跳过含临时会话标记的请求" };
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const response = await fetch(address, { ...fetchOptions, signal: AbortSignal.timeout(9000) });
      result.status = response.status;
      result.final = response.url;
      result.contentType = response.headers.get("content-type") || "";
      result.error = "";
      if (!response.ok) {
        await response.body?.cancel();
        if (failures.has(response.status) && attempt === 0) {
          await new Promise(resolve => setTimeout(resolve, 1100));
          continue;
        }
        break;
      }
      const isPDF = /pdf/i.test(result.contentType) || new URL(result.final).pathname.endsWith(".pdf");
      const bytes = await readBody(response, isPDF && store ? 30 * 1024 * 1024 : 3 * 1024 * 1024);
      if (isPDF || bytes.subarray(0, 5).toString() === "%PDF-") {
        if (store) await fs.writeFile(file + ".pdf", bytes);
      } else {
        const head = bytes.subarray(0, 5000).toString("ascii");
        const charset = result.contentType.match(/charset\s*=\s*["']?([\w-]+)/i) ||
          head.match(/charset\s*=\s*["']?([\w-]+)/i);
        let text = bytes.toString("utf8");
        try { if (charset) text = new TextDecoder(charset[1]).decode(bytes); } catch {}
        result.title = displayText(text.match(/<title(?:\s[^>]*)?>([\s\S]*?)<\/title>/i)?.[1] || "");
        if (store) await fs.writeFile(file + ".html", text);
      }
      break;
    } catch (error) {
      result.error = error.cause?.code || error.name;
    }
  }
  await fs.writeFile(file + ".json", JSON.stringify(result));
  return result;
}

await fs.mkdir(cacheDir, {recursive: true});
const groups = new Map();
for (const address of byAddress.keys()) {
  const hostname = new URL(address).hostname.replace(/^www\./, "");
  if (!groups.has(hostname)) groups.set(hostname, []);
  groups.get(hostname).push(address);
}
const quoteAddresses = new Set(stories.filter(story => story.emotion.quote).map(story =>
  normalizeAddress(sources.get(story.emotion.quote.source)[1], false)));
let variants = {};
try { variants = JSON.parse(await fs.readFile(path.join(auditDir, "link-review.json"), "utf8")); }
catch (error) { if (error.code !== "ENOENT") throw error; }
let count = 0;
async function runDomain(queue) {
  for (const address of queue) {
    network.set(address, await request(address, quoteAddresses.has(address)));
    if (++count % 100 === 0) console.log("已请求 " + count + "/" + byAddress.size + " 个文档");
  }
}
const domains = [...groups.values()].sort((left, right) => right.length - left.length);
await Promise.all(Array.from({ length: 20 }, async () => {
  while (domains.length) await runDomain(domains.shift());
}));
const totals = {};
const rows = urlKeys.map(key => {
  const [title, original] = sources.get(key);
  const address = normalizeAddress(original, false);
  const { status, final, title: fetched, contentType, error } = network.get(address);
  const similarity = titleMatch(title, fetched);
  const review = variants[key]?.url === original ? variants[key] : {};
  let verdict = "ok";
  if (hasSession(original) || (final && hasSession(final))) verdict = "session";
  else if (status < 200 || status >= 300 || error) verdict = "dead";
  else if (similarity < 0.22) verdict = "mismatch";
  else if (final && normalizeAddress(final, false) !== address) verdict = "moved";
  verdict = review.status || verdict;
  totals[verdict] = (totals[verdict] || 0) + 1;
  const note = review.note || error || (!fetched ? "无可提取 HTML 标题，需人工核题" :
    (verdict === "mismatch" ? "自动标题低相似，须区分异名、繁简、卷名、错链" : ""));
  const redirected = final ? new URL(final) : null;
  const signed = redirected && [...redirected.searchParams.keys()].some(key => /^(?:signature|x-amz-signature|ossaccesskeyid)$/i.test(key));
  const finalPublic = redirected && (signed || hasSession(final)) ? redirected.origin : final;
  return [key, title, review.previous || original, verdict, finalPublic, review.replacement, status || "", fetched,
    similarity.toFixed(2), contentType, note, original];
});
writeCsv("links.csv", ["出处键","登记标题","原网址","状态","最终网址","替代网址","HTTP 状态码","页面标题","相似度","类型","备注","当前登记网址"], rows);
console.log(JSON.stringify({sources:urlKeys.length, documents:byAddress.size, totals}));
