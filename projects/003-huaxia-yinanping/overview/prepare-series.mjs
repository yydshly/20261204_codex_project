import {readFileSync,writeFileSync} from "node:fs";
import {moments} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-script.mjs";
import {storytelling} from "../../../docs/003-huaxia-yinanping/yinanping/overview/spine-storytelling.mjs";
import {makeEpisode} from "./episode-text.mjs";
import {stories,sources} from "../../../docs/003-huaxia-yinanping/yinanping/audit/audit-data.mjs";

const site=new URL("../../../docs/003-huaxia-yinanping/yinanping/",import.meta.url);
const file=new URL("overview/catalog.json",site);
const stops=JSON.parse(readFileSync(new URL("data/tour/tour-stops.json",site),"utf8"));
const records=new Map(stories.map(story=>[story.id,story]));
const featured=new Map(Object.entries(moments).map(([group,plan])=>[plan.story,storytelling[group]]));
const rows=Object.fromEntries(stops.map(({story_id:id,intro})=>{
  const entry=records.get(id);
  const {record,emotion}=entry;
  const episode=makeEpisode(entry);
  const staged=featured.get(id);
  if(staged) Object.assign(episode,{opening:staged.lead,action:intro+"。",outcome:staged.outcome});
  if(episode.sources.some(key=>!sources.has(key)))throw new Error("讲述出处未登记："+id);
  return [id,{
    title:record.title,
    episode,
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
