import {readFileSync} from "node:fs";
import {buildSeries} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {buildSpine} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine.mjs";
import {spineLines} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-narration.mjs";

const site = new URL("../../../docs/003-huaxia-yinanping/yinanping/", import.meta.url);
const read = path => JSON.parse(readFileSync(new URL(path, site), "utf8"));
const library = buildSeries(read("data/tour/tour-chapters.json"), read("data/tour/tour-stops.json"),
  read("data/tour/tour-scenes.json").scenes, read("overview/catalog.json"));
const spine = buildSpine(library);
process.stdout.write(JSON.stringify(spine.chapters.filter(chapter => chapter.id !== "epilogue").map(chapter => ({
  chapter: chapter.id,
  frames: spine.frames.filter(frame => (frame.unit.chapter.id === chapter.id || (chapter.id === "modern" && frame.unit.kind === "epilogue"))).map(frame => ({
    key: frame.unit.key, shot: frame.order, kind: frame.unit.kind,
    minimum: frame.shot.minimumPlayback ?? Math.min(frame.shot.time, 4600), focus: Boolean(frame.unit.story),
    ...(frame.shot.speechPacing && {pacing:frame.shot.speechPacing}),
    action: null, lines: spineLines(frame),
  })),
}))));
