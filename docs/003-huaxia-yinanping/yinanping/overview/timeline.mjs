export const clamp = (n,min=0,max=1)=>Math.max(min,Math.min(max,n));
export const ease = (n)=>{ const p=clamp(n);return p*p*(3-2*p); };
export const STORY_LINK = id => "index.html#emotion-story-"+encodeURIComponent(id);

export function buildTimeline(script,chapter,stops) {
  const lookup = new Map(stops.map(s=>[s.story_id,s]));
  const stories = script.stories.map(s=>{
    const stop=lookup.get(s.id);
    if(!stop) throw new Error("缺少导览故事："+s.id);
    return {...stop,...s, map:s.thread===5?"dadu":stop.map_id};
  });
  let clock=0;
  const units=[];
  function add(unit,ms) {
    const start=clock;
    clock+=ms;
    units.push({...unit,start,end:clock});
  }
  add({key:"era",kind:"era",thread:0,text:Object.values(chapter.background)},22000);
  for(const thread of script.threads) {
    add({key:"thread-"+thread.number,kind:"thread",thread:thread.number,text:[thread.narration],map:thread.map,sign:thread.sign},thread.seconds*1000);
    const members=stories.filter(s=>s.thread===thread.number);
    for(let i=0;i<members.length;) {
      const first=members[i];
      if(first.level!=="C") {
        add({key:first.id,kind:"story",level:first.level,thread:thread.number,stories:[first],
          text:first.narration,map:first.map},first.level==="A"?25000:9200);
        i++;
        continue;
      }
      const consecutive=[];
      while(members[i]?.level==="C") consecutive.push(members[i++]);
      while(consecutive.length) {
        const bunch=consecutive.splice(0,consecutive.length===4?2:3);
        const phrase="同一时期，"+bunch.map(s=>s.narration).join("；")+"。";
        add({key:bunch[0].id,kind:"story",level:"C",thread:thread.number,stories:bunch,
          text:[phrase],map:bunch[0].map},bunch.length*3400);
      }
    }
  }
  add({key:"closing",kind:"closing",thread:5,text:[script.closing],map:"dadu"},6500);
  return {units,stories,duration:clock};
}

export function unitAt(units,time) {
  let left=0,right=units.length-1;
  while(left<right) {
    const middle=(left+right)>>1;
    if(time<units[middle].end) right=middle;
    else left=middle+1;
  }
  return {index:left,unit:units[left]};
}
