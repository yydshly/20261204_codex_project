import fs from "node:fs";
import vm from "node:vm";
import { fileURLToPath } from "node:url";
import { stories } from "../../../docs/003-huaxia-yinanping/yinanping/audit/audit-data.mjs";

const guide = new URL("../../../docs/003-huaxia-yinanping/yinanping/", import.meta.url);
const data = file => JSON.parse(fs.readFileSync(new URL("data/tour/" + file, guide), "utf8"));
const rules = JSON.parse(fs.readFileSync(new URL("poses.json", import.meta.url), "utf8"));
const stops = data("tour-stops.json");
const scenes = data("tour-scenes.json").scenes;
const chapters = data("tour-chapters.json").chapters;
const archive = new Map(stories.map(story => [story.id, story]));
const kit = {window:{}};
const directory = new URL("../geography/",guide);
const html = fs.readFileSync(new URL("index.html",directory),"utf8");
for (const match of html.matchAll(/<script[^>]*src="([^"/?]+\.js)(?:\?[^"]*)?"/gu)) {
  if (match[1]==="territory-guide-audio.js") break;
  if (["territory-map.js","cities-timeline.js","territory-city-panel.js"].includes(match[1])) continue;
  const src = new URL(match[1],directory);
  vm.runInNewContext(fs.readFileSync(src,"utf8"),kit,{filename:fileURLToPath(src)});
}
const geo = kit.window;
const shapes = geo.TERRITORY_SHAPES;
const maps = new Map([...geo.TERRITORY_CHAPTERS,
  geo.TERRITORY_PHASE5_SONG?.chapter,geo.TERRITORY_PHASE5_NORTHWEST?.chapter]
  .filter(Boolean).map(chapter=>[chapter.id,chapter]));
const cues = geo.TERRITORY_GUIDE_SECTIONS.flatMap(part=>part.cues);
function projectionSource(id,edition) {
  const cue=cues.find(item=>item.id===id);
  const year=edition?cue.year:cue.embedYear??cue.year;
  const change=edition==="baseline"?cue.baseline:edition==="result"?cue.transition:cue.segments?.[0]?.transition||cue.transition;
  const transition=!(edition===undefined&&cue.embedYear!==undefined)&&(geo.TERRITORY_GUIDE_SITE_MAPS?.[cue.siteMap]||geo.TERRITORY_GUIDE_TRANSITION_MAPS?.[change]);
  const regular=maps.get(cue.chapter)?.maps.find(map=>cue.labelPrefix&&cue.embedYear===undefined?map.label.startsWith(cue.labelPrefix):String(map.year)===String(year));
  const visible=transition?.map||{...regular,...regular?.panorama,...regular?.mainMap};
  return { label:cue.label, year:visible.year,
    groups:(visible.polities||[]).map(p=>({id:p.id,rings:(shapes[p.shapeYear||visible.year]||[]).filter(s=>s.id===p.id).flatMap(s=>s.rings)})).filter(p=>p.rings.length) };
}
const roleMap={"将领":"general","士卒":"soldier","文人":"scholar","学者":"scholar","官员":"officer","帝王":"officer","宗室":"officer","女性家属":"woman"};
const eras=Object.fromEntries(chapters.flatMap((chapter,i)=>(chapter.eras||[]).map(era=>[era,i])));
const graph=stops.map(stop=>{
  const article=archive.get(stop.story_id);
  const motifs=article.emotion.motifs;
  const end=rules.fall.motifs.some(id=>motifs.includes(id)) && rules.fall.words.some(word=>article.record.title.includes(word));
  const matched=rules.priority.find(id=>motifs.includes(id));
  const first=article.emotion.protagonists?.[0];
  const age=eras[article.record.era.id] || 0;
  const style=age<3?"early":age<6?"song":age<8?"late":"modern";
  const role=roleMap[first?.role] || (first?.gender==="female"?"woman":"common");
  return {...stop, motifs, role, style, pose:end?"fall":rules.motifs[matched]?.pose||"stand",
    name:first?.name||article.record.title, basis:end?rules.fall.basis:matched};
});
const place=(id)=>scenes.find(scene=>scene.story_id===id);
const south=chapters.find(chapter=>chapter.id==="song-liao-jin-yuan");
const coast=data("tour-near-coast.json");
const voice=data("tour-audio.json").stories["guard-medieval-yashan"];
const geography={
  coast:coast.coast, land:coast.land, context:coast.context, far:geo.GEO_BASE.land,
  rivers:geo.GEO_BASE.rivers.filter(r=>/^(Yangtze|Yellow|Huai|Pearl|Yalu|Amur|Mekong|Chang Jiang|Huang He)( |$)/iu.test(r.name)).map(r=>r.path),
  ridges:Object.values(geo.TERRITORY_PHYSICAL||{}).flatMap(group=>(group.lines||[]).filter(line=>line.kind==="ridge").map(line=>line.coordinates)),
  maps:{ today:projectionSource("today"), song:projectionSource(south.maps[0]), south:projectionSource("yuan-linan","baseline"),
    yuan:projectionSource("yuan-linan","result"), tang:projectionSource("tang-before-rebellion"), retreat:projectionSource("tang-retreat","result"),
    ...Object.fromEntries(south.maps.map(id=>[id,projectionSource(id)])) }
};
const sound = JSON.parse(fs.readFileSync(new URL("audio.json",import.meta.url),"utf8"));
const info={ actors:graph, rules, sound, south, geography, yashan:place("guard-medieval-yashan"), yizhou:place("emotion-fl-yuan-guangting"), voice };
if (process.argv[2] === "-") process.stdout.write(JSON.stringify(info));
else if (process.argv[2]) fs.writeFileSync(process.argv[2],JSON.stringify(info));
