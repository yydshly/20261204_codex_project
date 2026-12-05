import { readFileSync, readdirSync } from "node:fs";
import { extname, isAbsolute, join, relative, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const craft = fileURLToPath(new URL(".", import.meta.url));
const site = new URL("..", import.meta.url);
const voidTags = new Set("area base br col embed hr img input link meta param source track wbr".split(" "));
const rawTags = new Set(["script", "style", "textarea", "title", "template"]);
const caseFields = ["需要与做法", "生活与社会", "凭什么知道"];
const entities = new Map(Object.entries({ amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " }));

function decodeEntities(value) {
  return value.replace(/&(#x[\da-f]+|#\d+|[a-z]+);/gi, (entity, key) => {
    if (!key.startsWith("#")) return entities.get(key.toLowerCase()) ?? entity;
    const hex = key[1].toLowerCase() === "x";
    const codePoint = Number.parseInt(key.slice(hex ? 2 : 1), hex ? 16 : 10);
    return codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : entity;
  });
}

function readHtml(file) {
  const source = readFileSync(file, "utf8");
  const elements = [];
  const stack = [{ children: [] }];
  // Read authored HTML tags and quoted attributes while ignoring comments and embedded code.
  const tokens = /<!--[\s\S]*?-->|<![^>]*>|<(\/?)([a-z][\w:-]*)((?:[^<>"']|"[^"]*"|'[^']*')*)>|[^<]+|</gi;
  for (let token; (token = tokens.exec(source));) {
    const [literal, closing, rawTag, rawAttrs] = token;
    if (!rawTag) {
      if (!literal.startsWith("<!")) stack.at(-1).children.push(literal);
      continue;
    }
    const tag = rawTag.toLowerCase();
    if (closing) {
      const index = stack.findLastIndex(element => element.tag === tag);
      if (index > 0) stack.length = index;
      continue;
    }

    const attrs = new Map();
    for (const [, name, doubleQuoted, singleQuoted, bare] of rawAttrs.matchAll(
      /([^\s"'<>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>]+)))?/g
    )) {
      const key = name.toLowerCase();
      if (!attrs.has(key)) attrs.set(key, decodeEntities(doubleQuoted ?? singleQuoted ?? bare ?? ""));
    }
    const element = { tag, attrs, children: [], offset: token.index };
    elements.push(element);
    stack.at(-1).children.push(element);

    if (rawTags.has(tag)) {
      const end = new RegExp("</" + tag + "\\s*>", "gi");
      end.lastIndex = tokens.lastIndex;
      const closeTag = end.exec(source);
      tokens.lastIndex = closeTag ? end.lastIndex : source.length;
    } else if (!voidTags.has(tag) && !literal.endsWith("/>")) {
      stack.push(element);
    }
  }
  const ids = new Set(elements.map(element => element.attrs.get("id")).filter(Boolean));
  return { file, source, elements, ids, url: pathToFileURL(file) };
}

function* descendants(element) {
  for (const child of element.children) {
    if (typeof child === "string") continue;
    yield child;
    yield* descendants(child);
  }
}

function text(element) {
  const content = element.children.map(child => typeof child === "string" ? decodeEntities(child) : text(child));
  return content.join("").replace(/\s+/g, " ").trim();
}

function hasClass(element, name) {
  return (element.attrs.get("class") ?? "").split(/\s+/).includes(name);
}

function location(page, element) {
  const line = page.source.slice(0, element.offset).split("\n").length;
  return relative(craft, page.file) + ":" + line;
}

function htmlFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return htmlFiles(path);
    return entry.isFile() && /\.html?$/i.test(entry.name) ? [path] : [];
  });
}

function checkAnchors(pages, errors) {
  let checked = 0;
  for (const page of pages.values()) {
    for (const element of page.elements) {
      if (element.tag !== "a" && element.tag !== "area") continue;
      const href = element.attrs.get("href")?.trim();
      if (!href?.includes("#") || /^(?:[\w+.-]+:|\/\/)/.test(href)) continue;
      try {
        const url = href.startsWith("/") ? new URL(href.slice(1), site) : new URL(href, page.url);
        if (!url.hash) continue;
        let target = fileURLToPath(url);
        const subpath = relative(craft, target);
        if (isAbsolute(subpath) || subpath === ".." || subpath.startsWith(".." + sep)) continue;
        if (!extname(target)) target = join(target, "index.html");
        if (!/\.html?$/i.test(target)) continue;
        checked++;
        if (!pages.get(target)?.ids.has(decodeURIComponent(url.hash.slice(1)))) {
          errors.push(location(page, element) + " 找不到锚点 " + href);
        }
      } catch {
        errors.push(location(page, element) + " 无法解析链接 " + href);
      }
    }
  }
  return checked;
}

function checkCounts(page, eras, cases, errors) {
  const blocks = [
    [".scope-count", element => hasClass(element, "scope-count")],
    ["#case-count", element => element.attrs.get("id") === "case-count"],
  ];
  for (const [selector, matches] of blocks) {
    const nodes = page.elements.filter(matches);
    if (nodes.length !== 1) {
      errors.push("society.html " + selector + " 应恰有一处，目前有 " + nodes.length + " 处");
      continue;
    }
    const content = text(nodes[0]);
    for (const [pattern, expected, label] of [
      [/(\d+)\s*个阶段/g, eras, "阶段"],
      [/(\d+)\s*个史料节点/g, cases, "史料节点"],
    ]) {
      const counts = [...content.matchAll(pattern)].map(match => Number(match[1]));
      if (counts.length !== 1 || counts[0] !== expected) {
        errors.push(location(page, nodes[0]) + " " + selector + " 应显示 " + expected + " 个" + label + "，当前为「" + content + "」");
      }
    }
  }
}

function isExternalSource(href) {
  if (!/^https?:\/\/\S+$/i.test(href)) return false;
  try {
    return Boolean(new URL(href).hostname);
  } catch {
    return false;
  }
}

function evidenceCount(content) {
  const records = new Set();
  const urls = new Set();
  for (const link of content) {
    const href = link.attrs.get("href");
    const record = link.attrs.get("data-evidence")?.trim();
    if (link.tag !== "a" || !record || !isExternalSource(href)) continue;
    const address = new URL(href);
    address.hash = "";
    if (records.has(record) || urls.has(address.href)) continue;
    records.add(record);
    urls.add(address.href);
  }
  return records.size;
}

function checkCases(page, cases, errors) {
  for (const card of cases) {
    const id = card.attrs.get("id")?.trim();
    const where = location(page, card) + (id ? " #" + id : "");
    for (const name of ["id", "data-region"]) {
      if (!card.attrs.get(name)?.trim()) errors.push(where + " 缺少 " + name + " 或属性值为空");
    }
    if (!card.attrs.has("data-trails")) errors.push(where + " 缺少 data-trails");

    const content = [...descendants(card)];
    const lists = content.filter(element => element.tag === "dl");
    const items = lists.length === 1 ? [...descendants(lists[0])].filter(element =>
      element.tag === "dt" || element.tag === "dd"
    ) : [];
    const hasThreeFields = items.length === 6 && caseFields.every((name, index) => {
      const [term, definition] = items.slice(index * 2, index * 2 + 2);
      return term.tag === "dt" && text(term) === name && definition.tag === "dd" && text(definition);
    });
    if (!hasThreeFields) errors.push(where + " 缺少完整的三栏 dl（需要与做法／生活与社会／凭什么知道）");
    const sources = evidenceCount(content);
    if (sources < 2) {
      errors.push(where + " 只有 " + sources + " 项有效的独立出处标记，至少需要 2 项");
    }
  }
}

const pages = new Map(htmlFiles(craft).sort().map(file => [file, readHtml(file)]));
const issues = { 计数: [], 内部锚点: [], 史料卡片: [] };
const society = pages.get(join(craft, "society.html"));
const eras = society?.elements.filter(element => hasClass(element, "arc-era")) ?? [];
const cases = society?.elements.filter(element => hasClass(element, "arc-case")) ?? [];
if (society) {
  checkCounts(society, eras.length, cases.length, issues.计数);
  checkCases(society, cases, issues.史料卡片);
} else {
  issues.计数.push("缺少 society.html");
}
const anchors = checkAnchors(pages, issues.内部锚点);
console.log("技艺研究室离线校验 · " + pages.size + " 个 HTML 页面");
console.log("计数 · " + eras.length + " 个阶段，" + cases.length + " 个史料节点");
console.log("内部锚点 · " + anchors + " 条");
console.log("史料卡片 · 已检查 " + cases.length + " 张");

let total = 0;
for (const [group, errors] of Object.entries(issues)) {
  total += errors.length;
  for (const error of errors) console.log("[" + group + "] " + error);
}
console.log("错误 · " + total + " 项");
process.exitCode = total ? 1 : 0;
