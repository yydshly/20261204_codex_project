const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const requireTwoSources = false; // 在 B 补齐单一出处后开启。
const eraIds = [
  "human-origins", "paleolithic", "neolithic", "legends", "xia-shang-zhou",
  "spring-warring", "qin-han", "three-jin-north-south", "sui-tang", "five-dynasties",
  "song-liao-jin", "yuan", "ming", "qing", "late-qing", "republic", "modern",
];
const timelineTypes = ["历史事件", "历史人物", "考古发现", "社会文化", "神话传说"];
const modules = {
  HISTORY_PARTS: "主时间线",
  HISTORY_RESEARCH: "专题深读",
  HISTORY_CULTURE: "文化",
  HISTORY_PERSPECTIVES: "多方视角",
  HISTORY_EVIDENCE: "证据边界",
  HISTORY_ENVIRONMENT: "环境",
  HISTORY_READING: "跨时期对照",
  HISTORY_GUIDED: "制度与专题导读",
  HISTORY_VALUE: "时代主线与人物",
  HISTORY_STORY_CONTEXT: "故事背景",
};

const html = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const context = vm.createContext({ window: {} });
const loaded = new Set();
for (const [, attributes, inline] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
  const file = attributes.match(/\bsrc="([^"]+)"/)?.[1];
  if (file?.startsWith("data/")) {
    assert(!loaded.has(file), "重复加载数据 " + file);
    loaded.add(file);
    vm.runInContext(fs.readFileSync(path.join(__dirname, file), "utf8"), context, { filename: file });
  } else if (!file && inline.includes("window.HISTORY_PARTS =")) {
    vm.runInContext(inline, context, { filename: "index.html" });
  }
}
assert(loaded.size, "没有从通史入口加载数据");
const data = context.window;
const partGroups = Object.entries(modules).map(([global, label]) => {
  assert(data[global], "缺少模块 " + label);
  return [label, [data[global]].flat()];
});

const nonempty = value => typeof value === "string" && value.trim().length > 0;
const list = value => Array.isArray(value) && value.length > 0;
const textList = value => list(value) && value.every(nonempty);
const validEra = id => eraIds.includes(id);
const validUrl = url => typeof url === "string" && /^https?:\/\//i.test(url) && URL.canParse(url);
const sources = new Map();
for (const [label, parts] of partGroups) {
  assert(parts.length, "模块没有数据 " + label);
  for (const part of parts) {
    for (const [key, source] of Object.entries(part.sources ?? {})) {
      assert(nonempty(source?.[0]) && validUrl(source?.[1]), label + " 的出处格式有误 " + key);
      assert(!sources.has(key), label + " 的出处键重复 " + key);
      sources.set(key, source);
    }
  }
}

const rows = new Map(eraIds.map(id => [id, { title: id, counts: new Map() }]));
const totals = new Map([...Object.values(modules), "专题时期对照", "待补问题"].map(label => [label, 0]));
const ids = new Map();
const eraViews = new Set();
const globalOnly = new Map();
const timelineCounts = new Map();
const caseEras = new Map();
const chapterEras = new Map();
const storyEras = new Map();
const readingGapIds = new Set();
const base = "id title";
const sourced = ["sources"];
const links = { text: "label href" };
const valueSection = { text: "label text", arrays: sourced };
const evidenceSection = { text: "kind text", arrays: sourced };
const biography = { text: "id name period role summary", children: { sections: [valueSection] } };
const timelineSpec = { text: base + " date type lead story value", arrays: ["sources", "tags"] };

function fields(item, spec, where) {
  assert(item && typeof item === "object", where + " 格式有误");
  for (const field of spec.text?.split(" ") ?? []) {
    assert(nonempty(item[field]), where + " 缺少字段 " + field);
  }
  for (const field of spec.arrays ?? []) {
    assert(textList(item[field]), where + " 缺少列表 " + field);
  }
  for (const [field, child] of Object.entries(spec.children ?? {})) {
    const value = item[field];
    if (Array.isArray(child)) {
      assert(list(value), where + " 缺少列表 " + field);
      value.forEach((entry, index) => fields(entry, child[0], where + "." + field + "[" + index + "]"));
    } else {
      fields(value, child, where + "." + field);
    }
  }
}

function checkedEra(id, where) {
  assert(validEra(id), where + " 的时期无效 " + id);
  return id;
}

function count(label, eras) {
  totals.set(label, totals.get(label) + 1);
  if (!eras.length) globalOnly.set(label, (globalOnly.get(label) ?? 0) + 1);
  for (const era of new Set(eras)) {
    const counts = rows.get(checkedEra(era, label)).counts;
    counts.set(label, (counts.get(label) ?? 0) + 1);
  }
}

function register(item, label, spec, eras) {
  const where = label + " " + item.id;
  fields(item, spec, where);
  assert(/^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(item.id), where + " 的 ID 格式有误");
  assert(!validEra(item.id), where + " 的 ID 占用了时期 ID");
  assert(!ids.has(item.id), where + " 的 ID 与 " + ids.get(item.id) + " 重复");
  ids.set(item.id, label);
  count(label, eras);
}

function checkEraView(item, label, view, spec) {
  const id = checkedEra(item.id, label + " " + view);
  const key = view + "/" + id;
  assert(!eraViews.has(key), "重复的时期视图 " + key);
  eraViews.add(key);
  fields(item, spec, key);
  // 文化、时代主线和生活专题用时期 ID 查找，是同一时期的不同视图。
}

function checkSourceUses(item, where) {
  if (Array.isArray(item)) {
    item.forEach((value, index) => checkSourceUses(value, where + "[" + index + "]"));
    return;
  }
  if (!item || typeof item !== "object") return;
  if ("era" in item) checkedEra(item.era, where);
  if ("eras" in item && !Array.isArray(item.eras)) assert.fail(where + " 的时期列表格式有误");
  if ("eras" in item && item.eras.every(id => typeof id === "string")) {
    assert(textList(item.eras), where + " 的时期列表为空");
    for (const id of item.eras) checkedEra(id, where);
  }
  if (Array.isArray(item.sources)) {
    assert(textList(item.sources), where + " 的出处列表为空");
    assert.equal(new Set(item.sources).size, item.sources.length, where + " 有重复出处");
    for (const key of item.sources) assert(sources.has(key), where + " 的出处键不存在 " + key);
  }
  for (const [key, value] of Object.entries(item)) {
    if (key !== "sources") checkSourceUses(value, (item.id || where) + "." + key);
  }
}

const prelude = data.HISTORY_RESEARCH.flatMap(part => part.prelude ? [part.prelude] : []);
const eras = [...prelude, ...data.HISTORY_PARTS.flatMap(part => part.eras)];
assert.deepEqual(eras.map(era => era.id), eraIds, "主时间线时期缺失、重复或顺序有误");
let singleSources = 0;
for (const era of eras) {
  const label = modules.HISTORY_PARTS;
  checkEraView(era, label, "时间线", {
    text: base + " kicker period summary",

  });
  assert(Array.isArray(era.entries) && Array.isArray(era.progress), era.id + " 缺少时间线或时代进展");
  for (const step of era.progress) fields(step, { text: "title text" }, era.id + " 时代进展");
  rows.get(era.id).title = era.title;
  timelineCounts.set(era.id, era.entries.length);
  for (const entry of era.entries) {
    register(entry, label, timelineSpec, [era.id]);
    storyEras.set(entry.id, era.id);
    assert(timelineTypes.includes(entry.type), entry.id + " 的条目类型无效 " + entry.type);
    if (entry.sources.length === 1) singleSources++;
    if (requireTwoSources) assert(entry.sources.length >= 2, entry.id + " 至少需要两个出处");
  }
}

for (const part of data.HISTORY_RESEARCH) {
  const label = modules.HISTORY_RESEARCH;
  for (const chapter of part.chapters) {
    register(chapter, label, {
      text: base + " period lead",
      children: {
        phases: [{ text: "date title text", arrays: sourced }],
        society: { text: "text", arrays: sourced },
        evidence: { text: "text", arrays: sourced },
      },
    }, [chapter.era]);
    assert(Array.isArray(chapter.people), chapter.id + " 缺少人物列表");
    for (const person of chapter.people) fields(person, { text: "name text", arrays: sourced }, chapter.id + " 人物");
    chapterEras.set(chapter.id, chapter.era);
  }
  for (const comparison of part.comparisons ?? []) {
    register(comparison, "专题时期对照", {
      text: base + " note",
      arrays: sourced,
      children: { rows: [{ text: "name" }] },
    }, [comparison.era]);
    assert(Array.isArray(comparison.range) && Array.isArray(comparison.ticks) && Number.isFinite(comparison.selected),
      comparison.id + " 缺少对照年代范围、刻度或选中项");
    for (const row of comparison.rows) assert(Array.isArray(row.chapters) && list(row.years), comparison.id + " 缺少对照行数据");
  }
}

for (const part of data.HISTORY_CULTURE) for (const era of part.eras) {
  const label = modules.HISTORY_CULTURE;
  checkEraView(era, label, "文化", { text: "id focus", arrays: ["gaps"] });
  assert(list(era.items), era.id + " 缺少文化材料");
  for (const item of era.items) {
    register(item, label, { text: base + " date kind limits place value what", arrays: sourced }, [era.id]);
  }
}

for (const part of data.HISTORY_PERSPECTIVES) for (const item of part.cases) {
  register(item, modules.HISTORY_PERSPECTIVES, {
    text: base + " date summary boundary",
    children: {
      voices: [{ text: "angle role text", arrays: sourced }],
      effects: [{ text: "date title text", arrays: sourced }],
      gaps: [{ text: "angle text" }],
    },
  }, [item.era]);
  caseEras.set(item.id, item.era);
}

for (const part of data.HISTORY_EVIDENCE) for (const note of part.notes) {
  assert(caseEras.has(note.caseId), note.id + " 指向不存在的多方视角案例 " + note.caseId);
  register(note, modules.HISTORY_EVIDENCE, {
    text: base + " caseId date gap remaining",
    children: { findings: [{ text: "heading text", arrays: sourced }] },
  }, [caseEras.get(note.caseId)]);
}

const environmentText = { text: "text", arrays: sourced };
for (const part of data.HISTORY_ENVIRONMENT) for (const item of part.records) {
  register(item, modules.HISTORY_ENVIRONMENT, {
    text: base + " date limits place",
    arrays: ["gaps", "themes"],
    children: { condition: environmentText, impact: environmentText, response: environmentText, legacy: environmentText },
  }, [item.era]);
}

for (const part of data.HISTORY_READING) {
  for (const gap of part.gaps) {
    register(gap, "待补问题", {
      text: base + " covered missing materials", children: { links: [links] },
    }, []);
    readingGapIds.add(gap.id);
  }
  for (const comparison of part.comparisons) {
    register(comparison, modules.HISTORY_READING, {
      text: base + " limits question takeaway",
      children: { stages: [{ text: "href period title text", arrays: sourced }] },
    }, comparison.eras ?? []);
  }
}

for (const part of data.HISTORY_GUIDED) for (const card of part.cards) {
  register(card, modules.HISTORY_GUIDED, {
    text: base + " gapId topic period lead summary limits",
    children: { steps: [{ text: "label title brief detail", arrays: sourced }], links: [links] },
  }, card.eras ?? [card.era]);
  assert(readingGapIds.has(card.gapId), card.id + " 指向不存在的待补问题 " + card.gapId);
  for (const comparison of [card.comparison, ...(card.comparisons ?? [])].filter(Boolean)) {
    fields(comparison, { text: "title", children: { items: [{ text: "brief detail evidenceLabel label", arrays: sourced }] } }, card.id);
  }
  if (card.contrast) fields(card.contrast, { text: "brief detail title", arrays: sourced }, card.id);
}

for (const part of data.HISTORY_VALUE) {
  const label = modules.HISTORY_VALUE;
  for (const view of ["eras", "lives", "threads"]) {
    for (const item of part[view] ?? []) {
      const spec = view === "threads"
        ? { text: "id question", children: { steps: [{ text: "brief label text", arrays: sourced }], angles: [{ text: "href label text" }], links: [links] } }
        : { text: "id summary", children: { sections: [valueSection], links: [links] } };
      checkEraView(item, label, view, spec);
      if (item.evidence) for (const section of item.evidence) fields(section, evidenceSection, item.id);
      count(label, [item.id]);
    }
  }
  for (const group of ["founders", "rulers", "figures"]) {
    for (const person of part[group] ?? []) {
      register(person, label, biography, [person.era]);
      if (person.evidence) for (const section of person.evidence) fields(section, evidenceSection, person.id);
      if (group === "rulers") assert(nonempty(person.dynasty) && Number.isFinite(person.order), person.id + " 缺少王朝或排序");
    }
  }
  for (const [era, course] of Object.entries(part.courses ?? {})) {
    checkedEra(era, "分期导航");
    assert(list(course), era + " 的分期导航为空");
    for (const link of course) fields(link, links, era + " 分期导航");
  }
}

for (const [index, group] of data.HISTORY_STORY_CONTEXT.groups.entries()) {
  const label = modules.HISTORY_STORY_CONTEXT;
  fields(group, {
    arrays: ["ids"], children: { environment: { text: "label text", arrays: sourced } },
  }, label + "[" + index + "]");
  const affected = group.ids.map(id => {
    const era = storyEras.get(id) ?? chapterEras.get(id);
    assert(era, "故事背景指向不存在的故事或章节 " + id);
    return era;
  });
  if (group.actors) fields(group.actors, { text: "label text", arrays: sourced }, label + "[" + index + "]");
  count(label, affected);
}

for (const view of ["文化", "eras", "lives", "threads"]) {
  for (const era of eraIds) assert(eraViews.has(view + "/" + era), "缺少时期视图 " + view + "/" + era);
}
for (const [label, parts] of partGroups) checkSourceUses(parts, label);
console.log("通史校验通过 · " + loaded.size + " 个数据脚本 · " + eraIds.length + " 个时期 · " + sources.size + " 个出处键");
console.log([...totals].map(([label, n]) => label + " " + n).join("，"));
console.log("主时间线单出处 " + singleSources + " 条" + (requireTwoSources ? "（最少 2 条检查已启用）" : "（B 完成后启用最少 2 条检查）"));
for (const [id, { title, counts }] of rows) {
  const details = [...totals.keys()].filter(label => label !== modules.HISTORY_PARTS && counts.has(label));
  console.log(title + "｜主时间线 " + timelineCounts.get(id) +
    (details.length ? "，" + details.map(label => label + " " + counts.get(label)).join("，") : ""));
}
console.log("未单独标时期：" + [...globalOnly].map(([label, n]) => label + " " + n).join("，"));
