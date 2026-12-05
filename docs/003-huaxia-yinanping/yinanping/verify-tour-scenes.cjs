const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const load = name => JSON.parse(fs.readFileSync(path.join(__dirname, "data", "tour", name), "utf8"));
const { scenes } = load("tour-scenes.json");
const guide = { window: {} };
for (const file of ["territory-guide-data.js", "territory.js"]) {
  const source = path.join(__dirname, "..", "geography", file);
  vm.runInNewContext(fs.readFileSync(source, "utf8"), guide, { filename: source });
}
const bounds = guide.window.TERRITORY_FULL_BOUNDS;
const cues = new Map(guide.window.TERRITORY_GUIDE_SECTIONS.flatMap(section => section.cues.map(cue => [cue.id, cue])));
const stops = load("tour-chapters.json").chapters.flatMap(chapter => chapter.stops ?? []);
const samples = ["guard-medieval-yashan", "emotion-fl-yuan-guangting", "emotion-hero-lin-juemin"];
const all = process.argv.includes("--all") || scenes.length !== samples.length;
const required = new Set(all ? stops.map(stop => stop.story_id) : samples);
const types = new Set(["light", "route", "break", "recede", "shade", "float"]);
const attribution = /(?<!\d)015(?!\d)/u;

function inside(coords, label) {
  assert(Array.isArray(coords) && coords.length === 2 && coords.every(Number.isFinite), label + " 坐标无效");
  const [west, south, east, north] = bounds;
  const [lon, lat] = coords;
  assert(lon >= west && lon <= east && lat >= south && lat <= north, label + " 坐标超出 015 全图");
}

function checkMap(frame, label) {
  const cue = cues.get(frame.map);
  assert(cue, label + " 找不到 015 分镜 " + frame.map);
  assert([undefined, "baseline", "result"].includes(frame.edition), label + " 底图版本无效");
  if (frame.edition === "baseline") assert(cue.baseline, label + " 缺少 015 底图旧例");
  if (frame.edition === "result") assert(cue.year || cue.transition, label + " 缺少 015 底图结果");
  if (frame.segment !== undefined) {
    assert(!frame.edition && Number.isInteger(frame.segment) && cue.segments?.[frame.segment], label + " 找不到 015 分镜分步");
  }
}

async function verify() {
  assert.equal(stops.length, 32, "现有停靠数变化");
  const { stories } = await import("./audit/audit-data.mjs");
  const archive = new Map(stories.map(story => [story.id, story.emotion]));
  const seen = new Set();
  let shots = 0, voices = 0, verbatim = 0;
  for (const scene of scenes) {
    const id = scene.story_id;
    const story = archive.get(id);
    assert(story && required.has(id) && !seen.has(id), id + " 不是本阶段停靠，或重复");
    seen.add(id);
    assert(scene.title?.trim(), id + " 缺少场景标题");
    if (Object.hasOwn(scene, "closing")) {
      assert(scene.closing?.trim(), id + " 收尾为空");
      assert.doesNotMatch(scene.closing.normalize("NFKC"), attribution, id + " 收尾含内部出处标记");
    }
    const max = id === "emotion-hero-lin-juemin" ? 6 : 5;
    assert(scene.shots.length >= 4 && scene.shots.length <= max, id + " 镜头数越界");
    const places = new Set(Object.keys(scene.places));
    for (const [key, place] of Object.entries(scene.places)) inside(place.coords, id + " " + key);

    for (const [index, shot] of scene.shots.entries()) {
      const label = id + " 第 " + (index + 1) + " 镜";
      shots++;
      checkMap(shot, label);
      if (shot.next_map) checkMap({ map: shot.next_map }, label);
      assert(!Object.hasOwn(shot, "quote") && !Object.hasOwn(shot, "voice"), label + " 原声从故事库加载");
      assert(shot.narration?.trim() && shot.actions?.length, label + " 缺少旁白或动作");
      assert.doesNotMatch(shot.narration.normalize("NFKC"), attribution, label + " 旁白含内部出处标记");
      if (Object.hasOwn(shot, "physical_map")) assert.equal(typeof shot.physical_map, "boolean", label + " 底图模式无效");
      const count = [...shot.narration].length;
      if (shot.verbatim === true && count > 40) verbatim++;
      else assert(count <= 40, label + " 旁白超过 40 字");
      const { center, zoom } = shot.camera;
      assert(Number.isFinite(zoom) && zoom >= 1, label + " 缩放无效");
      if (center) inside(center, label);
      else assert.equal(zoom, 1, label + " 放大镜头缺少中心");

      for (const action of shot.actions) {
        const { type } = action;
        assert(types.has(type), label + " 地图动作无效");
        if (type === "light") {
          assert(action.places?.length && action.places.every(key => places.has(key)), label + " 光点找不到坐标");
          assert([undefined, "on", "dim", "off"].includes(action.state), label + " 光点状态无效");
          assert([undefined, "flag", "letter", "region", "label"].includes(action.symbol), label + " 光点符号无效");
          if (action.outline !== undefined) assert(typeof action.outline === "string" && action.outline.trim(), label + " 描边缺少政权标识");
        } else if (type === "route" || type === "break") {
          assert(action.paths?.length || action.rings?.length, label + " 缺少路线或标记");
          if (action.rings) assert(type === "route" && action.rings.every(key => places.has(key)), label + " 标记找不到坐标");
          for (const line of [...(action.paths ?? []), ...(action.remaining ?? [])]) {
            assert(line.length >= 2 && line.every(key => places.has(key)), label + " 路线找不到坐标");
            if (action.arc) assert.equal(line.length, 2, label + " 示意弧线只用起终点");
          }
          if (action.approximate) assert(shot.caption?.includes("示意"), label + " 缺少示意图注");
        } else if (type === "recede") {
          assert(action.polity?.trim(), label + " 缺少 015 政权标识");
          if (action.from) checkMap(action.from, label);
        } else if (type === "shade") {
          assert(action.opacity > 0 && action.opacity <= 1, label + " 压暗程度无效");
        } else if (type === "float") {
          if (action.voice) {
            assert(!Object.hasOwn(action, "text"), label + " 不得在场景中重复登记原声");
            assert(story.quote?.text && story.quote.source, label + " 故事库没有可用原声");
            voices++;
          } else {
            assert(action.text?.trim(), label + " 缺少浮字");
          }
        }
      }
    }
  }
  assert.deepEqual(seen, required, "场景未覆盖本阶段所有停靠");
  console.log("场景校验通过：" + seen.size + "/" + stops.length + " 个停靠场景，" +
    shots + " 个镜头，" + voices + " 则原声取自故事库。" +
    (verbatim ? " " + verbatim + " 镜旁白超过 40 字并保留供稿原句。" : ""));
}
verify().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
