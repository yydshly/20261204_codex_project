import {readFileSync} from "node:fs";
import {chronologyPreview} from "../../../docs/003-huaxia-yinanping/yinanping/overview/chronology-preview.mjs";

const source = new URL("../../../docs/003-huaxia-yinanping/yinanping/data/tour/tour-chapters.json",import.meta.url);
const {chapters} = JSON.parse(readFileSync(source,"utf8"));
process.stdout.write(JSON.stringify([{chapter:"overview-pilot",frames:chronologyPreview(chapters).map(({unit,order,shot})=>({
  key:unit.key,shot:order,kind:unit.kind,minimum:3200,focus:false,pacing:shot.speechPacing,action:null,lines:shot.spoken,
}))}]));
