import {readFileSync,writeFileSync} from "node:fs";
import {stories} from "../../../docs/003-huaxia-yinanping/yinanping/audit/audit-data.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const file=new URL("overview/catalog.json",site);
const stops=JSON.parse(readFileSync(new URL("data/tour/tour-stops.json",site),"utf8"));
const records=new Map(stories.map(story=>[story.id,story]));
const rows=Object.fromEntries(stops.map(({story_id:id})=>{
  const {record,emotion}=records.get(id);
  return [id,{
    title:record.title,
    evidence:emotion.evidence||"history",
    motifs:emotion.motifs,
    people:emotion.protagonists.map(({name,role,gender})=>({name,role,gender})),
    visit:emotion.visit.map(({name,coords,note})=>({name,coords,note})),
    ...(emotion.quote?.text?{quote:{text:emotion.quote.text,by:emotion.quote.by}}:{}),
  }];
}));
const output=JSON.stringify(rows)+"\n";
if(process.argv.includes("--check")){
  const saved=readFileSync(file,"utf8").replace(/\r\n/gu,"\n");
  if(saved!==output)throw new Error("故事索引待更新");
}else writeFileSync(file,output);
console.log("地图导览：已核对 "+stops.length+" 条故事索引");
