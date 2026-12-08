import {readFileSync} from "node:fs";
import {buildSeries} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series.mjs";
import {linesFor} from "../../../docs/003-huaxia-yinanping/yinanping/overview/series-voice.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const read=path=>JSON.parse(readFileSync(new URL(path,site),"utf8"));
const episodes=process.argv.includes("--episodes");
const series=buildSeries(read("data/tour/tour-chapters.json"),read("data/tour/tour-stops.json"),
  read("data/tour/tour-scenes.json").scenes,read("overview/catalog.json"),undefined,{episodes});
const result=series.chapters.map(chapter=>({
  chapter:chapter.id,
  frames:series.frames.filter(frame=>frame.unit.chapter.id===chapter.id&&(!episodes||frame.unit.kind==="story")).map(frame=>({
    key:frame.unit.key,shot:frame.order,kind:frame.unit.kind,
    minimum:frame.shot.speechPacing || (episodes && frame===frame.unit.frames.at(-1)) ? 0 : frame.end-frame.start,
    focus:frame.unit.story?.stop||false,
    ...(frame.shot.speechPacing && {pacing:frame.shot.speechPacing}),
    action:frame.shot.actions.some(action=>action.type==="break")?"break":
      frame.shot.actions.some(action=>action.type==="route")?"route":null,
    lines:linesFor(frame),
  })),
})).filter(chapter=>chapter.frames.length);
process.stdout.write(JSON.stringify(result));
