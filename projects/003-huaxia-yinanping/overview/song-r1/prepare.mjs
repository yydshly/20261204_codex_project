import { readFileSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { buildTimeline } from "../../../../docs/003-huaxia-yinanping/yinanping/overview/timeline.mjs";

const guide=new URL("../../../../docs/003-huaxia-yinanping/yinanping/overview/",import.meta.url);
const load=(file)=>JSON.parse(readFileSync(new URL(file,guide),"utf8"));
const script=load("song-script.json");
const chapter=load("../data/tour/tour-chapters.json").chapters.find(c=>c.id===script.chapter_id);
const stopList=load("../data/tour/tour-stops.json").filter(s=>s.chapter_id===chapter.id);
const compiler=fileURLToPath(new URL("../../look-dev/compile.mjs",import.meta.url));
const {geography}=JSON.parse(execFileSync(process.execPath,[compiler,"-"],{encoding:"utf8",maxBuffer:16e6}));
const maps=Object.fromEntries(Object.entries(geography.maps).filter(([id])=>chapter.maps.includes(id)||id==="south"||id==="yuan"));
const {units}=buildTimeline(script,chapter,stopList);
writeFileSync(new URL("atlas.json",guide),JSON.stringify({...geography,maps})+"\n");
writeFileSync(new URL("cues.json",import.meta.url),JSON.stringify(units.map(u=>({
  key:u.key,kind:u.kind,level:u.level,thread:u.thread,start:u.start,end:u.end,text:u.text,
})),null,2)+"\n");
const source=["# 宋辽金元 · 旁白稿","","## 时代开篇","",...Object.values(chapter.background),"",
  ...script.threads.flatMap(thread=>[
    "## 线索 "+thread.number+" · "+thread.sign.join(""),"",thread.narration,"",
    ...units.filter(u=>u.kind==="story"&&u.thread===thread.number).flatMap(u=>{
      const list=u.stories.map(s=>s.name).join("、");
      return ["### "+({A:"甲",B:"乙",C:"丙"})[u.level]+" · "+list,"",...u.text,""];
    }),
  ]),"## 段落收尾","",script.closing,""];
writeFileSync(new URL("narration.md",import.meta.url),source.join("\n"));
console.log("宋辽金元 · "+units.length+" 单元，"+(units.at(-1).end/1000)+" 秒");
