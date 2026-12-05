// This is the text contract between the director's timeline, the recorded
// track and the captions. The speech builder and verifier use these same lines.
export function linesFor(frame) {
  const {unit,shot}=frame;
  const {chapter,story}=unit;
  if(unit.kind==="background"){
    return Object.keys(chapter.background).map(key=>({
      kind:key,text:chapter.background[key],
    }));
  }
  if(unit.kind==="story"){
    if(shot.spoken)return shot.spoken;
    const captions=(text,kind)=>(text.match(/[^。！？；]+[。！？；]?/gu)||[]).map(text=>({kind,text}));
    if(!shot.phase&&unit.frames.length===1)return [{kind:"narration",text:story.intro+"。"}];
    if(shot.phase==="opening"){
      const label={legend:"这是一则传说。",literature:"这一篇讲的是文学作品及其流传。"}[story.evidence];
      return [...(label?[{kind:"context",text:label}]:[]),...captions(shot.narration,"narration")];
    }
    if(shot.phase==="aftermath")return [
      ...captions(shot.outcome,"resolution"),...captions(shot.memory,"memory"),
    ];
    const lines=captions(shot.narration,"narration");
    if(!shot.phase&&frame.order===0)lines.unshift({kind:"title",text:story.shortName+"。"});
    if(shot.quote)lines.push({kind:"quote",text:shot.quote.text});
    return lines;
  }
  const line=unit.kind==="thread"?unit.theme.line:chapter.closing||chapter.line;
  const lines=[{kind:"narration",text:line}];
  if(unit.kind==="prologue")lines.push({kind:"note",text:chapter.caption});
  return lines;
}

export const voiceKey=(key,shot)=>key+"/"+shot;

export function voiceTiming(manifest, directory) {
  const shots=new Map(),chapters=new Map();
  let clock=0;
  for(const item of manifest.tracks){
    const track={...item,directory,start:clock,end:clock+item.duration};
    chapters.set(track.chapter,track);
    let elapsed=0;
    for(const shot of track.frames){
      const key=voiceKey(shot.key,shot.shot);
      if(shots.has(key))throw new Error("重复的配音："+key);
      shots.set(key,{...shot,track,start:elapsed});
      elapsed+=shot.length;
    }
    if(elapsed!==track.duration)throw new Error("段落音轨时长不一致："+track.chapter);
    clock+=track.duration;
  }
  if(clock!==manifest.duration)throw new Error("全史配音总时长不一致");
  return {shots,chapters,duration:clock};
}
