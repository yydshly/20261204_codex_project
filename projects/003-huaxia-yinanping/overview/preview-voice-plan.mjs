import {readFileSync} from "node:fs";
import {chronologyPreview,chronologyQuickPreview} from "../../../docs/003-huaxia-yinanping/yinanping/overview/chronology-preview.mjs";

const source = new URL("../../../docs/003-huaxia-yinanping/yinanping/data/tour/tour-chapters.json",import.meta.url);
const {chapters} = JSON.parse(readFileSync(source,"utf8"));
const quick = process.argv.includes("--quick");
const frames = (quick ? chronologyQuickPreview : chronologyPreview)(chapters);
process.stdout.write(JSON.stringify([{chapter:quick?"overview-quick":"overview-pilot",frames:frames.map(({unit,order,shot,recordedAs})=>({
  key:unit.key,shot:order,kind:unit.kind,minimum:3200,focus:false,pacing:shot.speechPacing,action:null,lines:shot.spoken,recordedAs,
}))}]));
