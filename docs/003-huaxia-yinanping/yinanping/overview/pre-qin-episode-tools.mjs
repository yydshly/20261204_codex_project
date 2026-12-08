export const say = (text,kind="narration") => ({text,kind});
export const place = (name,coords,source,description,labelSide) => ({name,coords,source,description,labelSide,precision:"region"});
export const point = (cue,...places) => ({type:"light",places,cue});
export const focus = (cue,place,symbol,title,detail,tone="ink") =>
  ({type:"focus",beat:cue,cue,place,symbol,title,detail,tone});
export const callout = (cue,guidance) => ({type:"guidance",cue,guidance});
export const character = (cue,place,name,role,detail,until) =>
  ({type:"character",cue,place,name,role,detail,until});
export const arrow = (cue,path,direction,tone="planned",traveler="party",until) =>
  ({type:"route",cue,paths:[path],approximate:true,arrow:true,direction,tone,traveler,travelMs:3650,until});
export const original = (quote,until) =>
  ({type:"float",voice:true,cueKind:"quote",cue:quote.text,beat:"quote",title:"原声",detail:quote.by,until});
export const link = (id,label) => ({id,label:"接着看 · "+label});

export function episode(places,frames,{eraLabel="东周 · 战国",shortLabels=false}={}) {
  const scene = {places};
  return frames.map(({sites,spoken,actions,when,area,opening,sources,tradition=false,eraLabel:shotEraLabel,...frame},originalOrder)=>{
    // Browsing and reduced-motion playback use the same phrasing anchors as recorded narration.
    const offsets = [];
    const time = spoken.reduce((at,{text})=>{
      offsets.push(at);
      return at+text.length*230+400;
    },250);
    const cueAt = cue => {
      const line = spoken.findIndex(({text})=>text.includes(cue));
      if(line<0)throw new Error(frame.heading+" 缺少对应旁白 "+cue);
      return offsets[line]+spoken[line].text.indexOf(cue)*230;
    };
    return {
      ...frame,originalOrder,scene,spoken,time:time+900,sources,
      orientation:{when,area,eraLabel:shotEraLabel ?? (tradition?"神话与传说":frame.map==="today"?"今日寻迹":eraLabel)},
      inlinePlayback:originalOrder===0,showStoryMarkers:false,cueWithinLine:true,shortSubtitles:true,
      speechPacing:"even",
      roomForEraRail:true,mobileLensAnchor:.41,lensPlaces:sites,
      evidenceLabel:tradition?"神话与传说 · 地图标文献或流传地":frame.evidenceLabel,
      mapGuide:{opening,places:sites.map(id=>{
        const {name,description,source}=places[id];
        return {label:shortLabels ? name.split(" · ",1)[0] : name,title:name,description,source};
      })},
      narration:spoken.filter(line=>line.kind!=="quote").map(({text})=>text).join(""),
      stageBeats:actions.filter(action=>action.beat).map(({beat,title,detail,stageLabel,stageDetail})=>
        ({beat,title:stageLabel ?? title,detail:stageDetail ?? detail})),
      actions:actions.map(action=>({...action,
        fallback:action.cue ? cueAt(action.cue):0,
        ...(action.until && {untilAt:cueAt(action.until)}),
      })),
    };
  });
}
