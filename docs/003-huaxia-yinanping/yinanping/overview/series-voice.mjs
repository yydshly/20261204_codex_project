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
    if(unit.frames.length===1)return [{kind:"narration",text:story.intro+"。"}];
    const lines=[];
    if(frame.order===0)lines.push({kind:"title",text:story.shortName+"。"});
    lines.push(...(shot.narration.match(/[^。！？；]+[。！？；]?/gu)||[]).map(text=>({kind:"narration",text})));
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
