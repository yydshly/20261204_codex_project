const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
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
  TERRITORY_NEIGHBOR_ATLAS: neighborAtlas,
  TERRITORY_SHAPES: shapes,
  TERRITORY_CHANGE_AREAS: changes,
  TERRITORY_GUIDE_SITE_MAPS: sites,
  TERRITORY_GUIDE_TRANSITION_MAPS: transitions,
  getTerritoryGuideFrames: guideFrames,
  withTerritoryGuideReferences: addReferences,
} = context.window;
assert(Array.isArray(chapters), "未加载主线章节");
assert(Array.isArray(sections), "未加载导览分镜");
assert(audio && typeof audio === "object", "未加载音频清单");
assert(Array.isArray(bounds) && bounds.length === 4 && bounds.every(Number.isFinite), "未加载全图经纬度范围");

const cueList = sections.flatMap(section => section.cues);
assert.equal(chapters.length, 31, "主线章节数");
assert.equal(cueList.length, 92, "导览分镜数");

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
const chapterById = new Map(chapters.map(chapter => [chapter.id, chapter]));
const views = new Map();

// 对应 territory-map.js 的 resolvePolities。图签年份、底图年例和周边年例可以各不相同。
function features(map, polity) {
  const source = map.useContextShapes
    ? neighborAtlas.slices[map.contextYear ?? map.year].map(index => neighborAtlas.features[index])
    : shapes[polity.shapeYear ?? map.year];
  return (source || []).filter(feature => feature.id === polity.id);
}

for (const chapter of chapters) {
  const years = chapter.maps.map(map => String(map.routeYear ?? map.year));
  assert(years.every(year => /^[\w-]+$/.test(year)) && new Set(years).size === years.length,
    `${chapter.id} 的年图链接标识无效或重复`);
}
const guideMaps = [...Object.values(sites), ...Object.values(transitions)];
for (const map of new Set([...chapters.flatMap(chapter => chapter.maps),
  ...guideMaps.flatMap(entry => entry.previousMap ? [entry.map, entry.previousMap] : [entry.map])])) {
  assert(map?.year && map.label && Array.isArray(map.polities), "年图缺少年份、图名或政权列表");
  if (map.contextYear !== undefined) {
    assert(neighborAtlas.slices[map.contextYear]?.length, `${map.label} 缺少指定年例的周边范围`);
  }
  for (const polity of [...map.polities, ...(map.panorama?.polities || [])]) {
    assert(features(map, polity).some(feature => feature.rings.some(ring => ring.length >= 3)),
      `${map.label} 缺少 ${polity.id} 的底图范围（${polity.shapeYear ?? map.year}）`);
  }
}
for (const city of context.window.GEO_CITY_TIMELINES) {
  for (const entry of city.entries) {
    const chapter = chapterById.get(entry.chapterId);
    assert(chapter?.maps.some(map => map.year === String(entry.year)),
      `${city.name} 引用了不存在的年图 ${entry.chapterId}/${entry.year}`);
  }
}

function verifyCoordinates(at, label) {
  assert(Array.isArray(at) && at.length === 2 && at.every(Number.isFinite), `${label}缺少有效经纬度`);
  const [lon, lat] = at;
  assert(lon >= west && lon <= east && lat >= south && lat <= north,
    `${label}坐标超出全图范围：${lon}, ${lat}`);
}

// 与 tools/build_territory_guide_audio.py 的默认合成参数及 json.dumps 格式保持一致。
// 只核对生成指纹，不接入语音服务。连续录音重新分镜时还要保留原整段的指纹。
function speechFingerprint(texts) {
  const tones = ["龟兹/(qiu1)(ci2)", "燕云/(yan1)(yun2)", "淮河/(huai2)(he2)", "汴洛/(bian4)(luo4)",
    "曹丕/(cao2)(pi1)", "嬴政/(ying2)(zheng4)", "洹河/(huan2)(he2)", "智伯/(zhi4)(bo2)"];
  const payloads = texts.map(text => {
    const payload = {
      model: "speech-2.8-hd", text, language_boost: "Chinese", stream: false, output_format: "hex",
      voice_setting: { voice_id: "Chinese (Mandarin)_Radio_Host", speed: 0.97, vol: 1, pitch: 0 },
      audio_setting: { sample_rate: 32000, bitrate: 64000, format: "mp3", channel: 1 }
    };
    const tone = tones.filter(value => text.includes(value.split("/")[0]));
    if (tone.length) payload.pronunciation_dict = { tone };
    return JSON.stringify(payload).replace(/"(?:[^"\\]|\\.)*"|[:,]/g, token => token.length === 1 ? token + " " : token);
  });
  return createHash("sha256").update(payloads.join("\n")).digest("hex").slice(0, 12);
}

for (const cue of cueList) {
  const label = `分镜 ${cue.id}`;
  assert(chapterIds.has(cue.chapter), `${label}引用了不存在的章节：${cue.chapter}`);
  const chapter = chapterById.get(cue.chapter);
  if (cue.baseline) assert(transitions[cue.baseline]?.map, `${label}缺少旧界参照图 ${cue.baseline}`);
  const base = cue.siteMap ? sites[cue.siteMap]?.map : cue.transition ? transitions[cue.transition]?.map :
    chapter.maps.find(map => cue.labelPrefix ? map.label.startsWith(cue.labelPrefix) : map.year === cue.year);
  assert(base, `${label} 无法定位 ${cue.chapter} 的年图或过渡图 ${cue.siteMap ?? cue.transition ?? cue.labelPrefix ?? cue.year}`);
  assert(typeof cue.period === "string" && cue.period.trim(), `${label}缺少 period`);
  verifyCoordinates(cue.at, label);
  if (cue.embedYear !== undefined) {
    assert(chapter.maps.some(map => String(map.year) === cue.embedYear), `${label}引用了不存在的嵌入年图`);
  }
  const { file, ms, frameMs } = audio[cue.id] ?? {};
  assert(typeof file === "string" && /^[^/\\]+\.mp3$/i.test(file), `${label}缺少音频文件名`);
  assert(audioFiles.has(file), `${label}的音频文件不存在：${file}`);
  assert(fs.statSync(path.join(audioDirectory, file)).size > 0, `${label}的录音为空：${file}`);
  const texts = cue.segments ? cue.segments.map(segment => segment.text) : [cue.text];
  assert(texts.every(text => typeof text === "string" && text.trim()), `${label}缺少讲解词`);
  const fingerprint = speechFingerprint(texts);
  const { segmentFingerprint } = audio[cue.id];
  if (segmentFingerprint) assert.equal(segmentFingerprint, fingerprint, `${label}重新分段后须重新核对时间点`);
  const recorded = segmentFingerprint ? speechFingerprint([texts.join("")]) : fingerprint;
  assert([recorded, recorded + "-local"].some(key => file === `${cue.id}-${key}.mp3`),
    `${label}的录音与当前讲解词不匹配：${file}`);
  assert(Number.isFinite(ms) && ms > 0, `${label}的音频时长无效`);
  if (cue.segments) {
    assert(Array.isArray(frameMs) && frameMs.length === cue.segments.length && frameMs[0] === 0 && frameMs.every(Number.isFinite),
      `${label}的音频时间点与地图镜头数不符`);
  }
  const frames = guideFrames(cue).map((frame, index) => addReferences(cue, frame, index));
  views.set(cue.id, frames.map((frame, index) => {
    const title = `${label} 第 ${index + 1} 帧`;
    verifyCoordinates(frame.at, title);
    const map = frame.transition ? transitions[frame.transition]?.map : base;
    assert(map, `${title}缺少过渡图 ${frame.transition}`);
    if (frame.line !== undefined) {
      assert(context.window.TERRITORY_VISUALS[cue.chapter]?.frontiers?.[frame.line], `${title}缺少对应界线`);
    }
    for (const id of frame.inset?.polityIds || transitions[frame.transition ?? cue.transition]?.inset?.polityIds || []) {
      assert(map.polities.some(p => p.id === id), `${title}局部图缺少 ${id}`);
    }
    return map;
  }));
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

// SVG 每个 feature 使用 evenodd 填充。逐地检查，能找出政权重叠和错误的局部斜纹。
function contains({ rings }, [lon, lat]) {
  let inside = false;
  for (const ring of rings) {
    let [x0, y0] = ring.at(-1);
    for (const [x, y] of ring) {
      if ((y0 > lat) !== (y > lat) && lon < x0 + (lat - y0) * (x - x0) / (y - y0)) inside = !inside;
      x0 = x;
      y0 = y;
    }
  }
  return inside;
}

function owners(map, at) {
  const polities = map.panorama?.polities ?? map.polities;
  return [...new Set(polities.filter(p => features(map, p).some(shape => contains(shape, at))).map(p => p.colorId || p.id))];
}

function assertOwner(map, at, owner) {
  assert.deepEqual(owners(map, at), [owner], `${map.label} 的 ${at} 应只归 ${owner} 着色`);
}

// 串起口播真正使用的年例。历史事件年与年图取样年可能不同，不按文案年份猜测。
function sequence(id, expected) {
  const maps = views.get(id);
  assert(maps?.length, `缺少分镜 ${id}`);
  const years = Array.from(maps, map => map.routeYear ?? map.year);
  assert.deepEqual(years.filter((year, index) => year !== years[index - 1]), expected.split(" "), `${id} 镜头年例顺序错误`);
  return maps;
}

const nanjing = [118.8, 32.05], linan = [120.16, 30.25], kaifeng = [114.34, 34.8];
const sui = sequence("sui", "587 600");
assertOwner(sui[0], nanjing, "Chen Dynasty");
assertOwner(sui.at(-1), nanjing, "Sui Dynasty");
const [song] = sequence("yanyun", "979");
assertOwner(song, [112.55, 37.87], "Northern Song");
assertOwner(song, [116.39, 39.91], "Liao Dynasty");
sequence("chanyuan-covenant", "1005");
assertOwner(sequence("western-xia-founded", "1038")[0], [106.23, 38.49], "Western Xia");
const [huai] = sequence("huai", "1142");
assertOwner(huai, kaifeng, "Great Jin");
assertOwner(huai, linan, "Southern Song");
const yuan = sequence("yuan-linan", "1272 1300");
assertOwner(yuan[0], linan, "Southern Song");
assertOwner(yuan.at(-1), linan, "Yuan Dynasty");
for (const [name, at, changed] of [["临安", linan, true], ["开封", kaifeng, false], ["大理", [100.23, 25.6], false]]) {
  assert.equal(changes["yuan-unification"]["1-2"].some(area => contains(area, at)), changed, `1272—1300 年 ${name} 高亮错误`);
}

const [oldAmur] = sequence("amur-before", "1855");
const amur = sequence("amur", "1858 1860 1870");
// Only the final frame may switch to 1870. Otherwise the west changes while the east is being explained.
assert.equal(amur[1].contextYear ?? amur[1].year, "1860", "第二次东北划界须使用1860年的周边格局");
assertOwner(amur[1], [88, 43], "Qing Dynasty");
const junction = [135.04, 48.49];
const lines = context.window.TERRITORY_VISUALS;
const amurLines = lines["amur-frontier"].frontiers;
function assertOnLine(line, at) {
  assert(line.coordinates.some(([x, y]) => x === at[0] && y === at[1]), `${line.label}未接到导览定位点 ${at}`);
}
assertOnLine(lines["song-jin"].frontiers[0], guideFrames(cueList.find(cue => cue.id === "huai"))[0].at);
for (const [id, index] of [["amur-before", 0], ["amur", -1]]) {
  const cue = cueList.find(cue => cue.id === id);
  assert.deepEqual([...guideFrames(cue).at(index).at], junction, `${id} 交汇点焦点偏离河道`);
}
const treatyFrames = guideFrames(cueList.find(cue => cue.id === "amur"));
for (const [index, line] of amurLines.entries()) {
  assertOnLine(line, junction);
  assert.equal(treatyFrames[index].line, index, `${line.label}与导览条约顺序不符`);
  assertOnLine(line, treatyFrames[index].at);
}
const firstTreaty = transitions["amur-1858"].decoration.areas;
const secondTreaty = transitions["amur-1860"].decoration.areas;
const combined = changes["amur-frontier"]["0-1"];
assert.match(amur[0].places.find(p => p.name === "海参崴").owner, /共管/);
for (const place of amur[0].places) {
  // 江口、湖面等自然地标以 null 明确禁用归属推断。
  if (place.owner !== null && firstTreaty.some(area => area.kind === "joint" && contains(area, [place.lon, place.lat]))) {
    assert.match(place.owner ?? "", /共管/, `1858 年 ${place.name} 提示不能沿用条约前的底色`);
  }
}
const aigun = oldAmur.places.find(place => place.name === "瑷珲");
for (const [region, at] of [
  ["北", [127.4, 51]], ["北", [138, 53]], ["东", [138, 48.5]],
  ["东", [131.49, 43.6]], ["东", [131.88, 43.12]],
  ["清", [126.64, 45.75]], ["清", [aigun.lon, aigun.lat]]
]) {
  const selected = areas => areas.filter(area => contains(area, at));
  const first = selected(firstTreaty);
  const second = selected(secondTreaty);
  assertOwner(oldAmur, at, "Qing Dynasty");
  assertOwner(amur[1], at, region === "清" ? "Qing Dynasty" : "Russian Empire");
  assertOwner(amur.at(-1), at, region === "清" ? "Qing Dynasty" : "Russian Empire");
  assert.deepEqual(Array.from(first, area => area.kind), { 北: ["loss"], 东: ["joint"], 清: [] }[region],
    `1858 年北部划归与东部共管误分：${at}`);
  assert.deepEqual(Array.from(second, area => area.kind), region === "东" ? ["loss"] : [],
    `1860 年只应突出东部原共管区：${at}`);
  assert.equal(selected(combined).length > 0, first.some(area => area.kind === "loss") || second.length > 0,
    `东北主线高亮与两次划归并集不符：${at}`);
}

// 伊犁一带应随勘界前、俄军占领、约定交还后的年例变色。
const ili = [81.32, 43.92];
const northwest = sequence("northwest-occupied", "1860 1871");
assertOwner(northwest[0], ili, "Qing Dynasty");
assertOwner(northwest.at(-1), ili, "Russian Empire");
assertOwner(sequence("northwest", "1881")[0], ili, "Qing Dynasty");
// 视线从东北移向西北或台澎后，同一处右岸城址仍须留在清方。
const aigunPoint = [aigun.lon, aigun.lat];
for (const map of [...amur, ...northwest, ...views.get("northwest"), ...views.get("taiwan-before")]) {
  assertOwner(map, aigunPoint, "Qing Dynasty");
  const year = map.contextYear ?? map.year;
  const matches = neighborAtlas.slices[year].map(i => neighborAtlas.features[i]).filter(area => contains(area, aigunPoint));
  assert.deepEqual(Array.from(matches, area => area.id), ["Qing Dynasty"], `${year} 年周边参照错绘新瑷珲城`);
}

const taipei = [121.52, 25.04];
const hainan = [109.75, 19.25];
const roc = "Republic of China", prc = "People's Republic of China";
assertOwner(sequence("taiwan-before", "1894")[0], taipei, "Qing Dynasty");
assertOwner(sequence("taiwan", "1900")[0], taipei, "Empire of Japan");
const reception = sequence("taiwan-1946", "1945-taipei 1946");
assertOwner(reception[0], taipei, "Empire of Japan");
assertOwner(reception.at(-1), taipei, roc);
for (const pair of ["0-1", "1-2", "0-2"]) {
  const areas = changes["taiwan-penghu"][pair];
  assert(areas.some(area => contains(area, taipei)), `台澎 ${pair} 未标出台北`);
  for (const at of [[119.30, 26.08], [119.10, 25.40], [118.10, 24.48]]) {
    assert(!areas.some(area => contains(area, at)), `台澎 ${pair} 错将福建沿岸 ${at} 列入管辖变更`);
  }
}

const wartime = sequence("wartime-control", "1936 1944");
assertOwner(wartime[0], nanjing, roc);
assertOwner(wartime.at(-1), nanjing, "Occupation in China");
sequence("postwar-surrender", "1945-northeast 1945-nanjing 1945-hong-kong 1945-beiping");
assertOwner(sequence("strait", "1949-october 1950").at(-1), hainan, roc);
const [may] = sequence("postwar-islands-ports", "1950-hainan 1955");
assertOwner(may, hainan, prc);
assertOwner(may, taipei, roc);
// 1950 年初的海南旧色不能通过周边图层重新叠到五月结果上。
assert(may.contextExclude?.includes(roc) || !neighborAtlas.slices[may.contextYear ?? "1950"]
  .some(i => neighborAtlas.features[i].id === roc && contains(neighborAtlas.features[i], hainan)),
  "1950 年五月的周边参照仍含年初海南旧色");
for (const chapter of chapters) {
  for (const map of chapter.maps) {
    const year = map.routeYear ?? map.year;
    if (!(Number(year) >= 1955 || year === "contemporary")) continue;
    const [mainland, islands] = year === "contemporary" ? ["CHN", "TWN"] : [prc, roc];
    const atlas = neighborAtlas.slices[year].map(i => neighborAtlas.features[i]);
    for (const [at, owner] of [[hainan, mainland], [[122.11, 30.03], mainland], [taipei, islands], [[119.57, 23.57], islands]]) {
      assertOwner(map, at, owner);
      assert.deepEqual(Array.from(atlas.filter(feature => contains(feature, at)), feature => feature.id), [owner],
        `${year} 周边与主线管辖色不同：${at}`);
    }
  }
}

// 视频入口与地图共同读取同一份时码表；分镜号从 1 开始。
const film = context.window.TERRITORY_FILM;
const filmRoot = path.resolve(__dirname, "../../015-huaxia-geography");
const filmPage = fs.readFileSync(path.join(filmRoot, "overview.html"), "utf8");
assert.equal(film.sections.length, 16);
assert.equal((filmPage.match(/<article>/g) || []).length, film.sections.length, "分段讲稿未对齐");
assert.equal(film.cues.length, 81);
assert.equal(filmPage.match(/<video\b/g)?.length, 1);
for (const [, url] of filmPage.matchAll(/(?:src|poster|href)="([^"]+)"/g)) {
  if (/^(?:https?:|#)/.test(url)) continue;
  assert(fs.existsSync(path.resolve(filmRoot, url.split(/[?#]/)[0])), "缺少总览资源 " + url);
}
new vm.Script(fs.readFileSync(path.join(filmRoot, "overview.js"), "utf8"));
for (const items of [film.sections, film.cues]) {
  assert.equal(items[0][0], 0);
  items.forEach(([at, ...values], i) => {
    assert(Number.isFinite(at) && at < film.duration && (!i || at > items[i - 1][0]), "时码顺序异常 " + at);
    assert(values.every(value => typeof value === "string" && value.trim()), "空白影片描述 " + at);
  });
}
const times = new Set(film.cues.map(([at]) => at));
for (const [at] of film.sections) assert(times.has(at), "段首缺少年图 " + at);
assert.deepEqual(Object.keys(film.related).sort(), [...chapterIds].sort(), "章节与影片入口不一致");
for (const at of Object.values(film.related)) assert(times.has(at), "找不到相关片段 " + at);
for (const [, route] of film.cues) {
  const [kind, id, key] = route.split("/");
  if (kind === "chapter") {
    const maps = chapterById.get(id)?.maps;
    assert(maps?.some(map => String(map.routeYear ?? map.year) === key), "无效年图 " + route);
  } else {
    const cue = cueList.find(cue => cue.id === id);
    assert(kind === "guide" && cue && guideFrames(cue)[Number(key) - 1], "无效分镜 " + route);
  }
}
console.log("视频总览校验通过：16 段讲稿、81 个年图或分镜链接、31 个章节回看入口。");

const frameCount = [...views.values()].reduce((sum, maps) => sum + maps.length, 0);
console.log(`015 校验通过：${scripts.size} 个脚本，${chapters.length} 个章节，${cueList.length} 个分镜，${frameCount} 帧地图引用，${referencedFiles.size} 个语音指纹，0 个未引用文件。关键年图、划界与管辖色点测通过。`);
