import {lateMingTerritories} from "./late-ming-territories.mjs";

export const atlas = ["Cliopatria v0.2.1 · 明、后金／清和朝鲜的时期范围","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];
const plain = {replaceTerritories:true,references:[]};

export const place = (name,lon,lat) => ({name,coords:[lon,lat]});
export const words = (text,kind="narration") => ({kind,text});
export const at = (cue,fallback) => ({cue,fallback});
export const until = (cue,untilAt) => ({until:cue,untilAt});
export const label = places => ({type:"light",places,symbol:"label",stagger:240});
export const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
export const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
export const clear = timing => ({type:"focus-clear",...timing});
export const route = (path,tone,direction,timing={},options={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,directionOverall:true,
  travelMs:3800,...timing,...options,
});
export const guide = (place,label,description,source) => ({place,label,title:label,description,source});
export const person = (name,role,summary) => ({name,role,summary});

export function lateMingFrames(id,scene,late) {
  const period = late ? [["ming1636","明"],["qing1636","清（原后金）"],["joseon1636","朝鲜"]] :
    [["ming1626","明"],["jin1626","后金"],["joseon1622","朝鲜"]];
  const initialTerritories = period.map(([key])=>key);
  const fullContext = {
    replaceTerritories:true,territories:lateMingTerritories,principal:initialTerritories[0],
    references:period.map(([place,name],index)=>({place,name,idleLabel:name,color:["#b5694d","#8b6d85","#6b8b83"][index]})),
  };
  return ({phase,heading,when,area,lead,spoken,bounds,view,caption,mapPlaces,regionalTerritories=false,...visual})=>({
    phase,scene,map:"qing-before",heading,orientation:{when,area,eraLabel:"晚明"},
    spoken,caption,physical_map:true,contextMap:regionalTerritories?fullContext:plain,
    initialTerritories:regionalTerritories?initialTerritories:[],
    fullMapContext:{contextMap:fullContext,initialTerritories},
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,
    speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(item=>item.kind!=="quote").map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual,
  });
}
