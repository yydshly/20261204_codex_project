import {clamp,ease} from "./timeline.mjs";
import {cast} from "./direction.mjs";

const point=(name,coords)=>({name,coords});
const kaifeng=point("汴京",[114.35,34.8]);
const linan=point("临安",[120.16,30.25]);
export const yashanPassage=(destination)=>[
  linan,point("",[122.38,29.53]),point("",[121.08,26.57]),
  point("",[117.59,22.75]),point("",[111.14,20.56]),destination,
];

// These paths connect known places in the existing tour. Unnamed waypoints
// only shape a schematic line. They do not claim additional stops.
const plans={
  "li-qingzhao-jinshi":{
    title:"夫妇南迁",mode:"walk",actors:["li","zhao"],route:({route})=>[route.start,route.end],
    from:["夫妇南迁",450],until:["书画和拓本","end",-550],
  },
  "emotion-hero-zong-ze":{
    title:"奏书送往扬州",mode:"letter",actors:[],
    route:()=>[kaifeng,point("扬州",[119.42,32.39])],
    from:["高宗南去扬州",250],until:["请回旧都","end",-650],
  },
  "return-yue-fei-withdrawal":{
    title:"随军南迁",mode:"walk",actors:["yue","song","people"],
    route:story=>[story.event_place,point("",[113.7,33]),point("汉水一带",[112.14,32.04])],
    from:["有百姓拦路",80],until:["次年宋金议和","start",-180],
    stop:{after:2150,resume:["岳飞留下五天",720]},
    afterward:linan,
  },
  "guard-yuan-linan":{
    title:"渡江南下",mode:"walk",actors:["yuan"],route:({route})=>[route.start,route.end],
    from:["伯颜军渡江",130],until:["伯颜军渡江","end",450],
  },
  "guard-medieval-yashan":{
    title:"船队沿海南下",mode:"sail",actors:[],
    route:story=>yashanPassage(story.event_place),
    from:["沿海一路南行",100],until:["战船连在一起","start",0],
  },
};

const interpolate=(one,two,p)=>one.map((value,i)=>value+(two[i]-value)*p);
function measure(points){
  let total=0;
  const segments=points.slice(1).map(({coords:to},i)=>{
    const from=points[i].coords;
    const lat=(from[1]+to[1])*Math.PI/360;
    const length=Math.hypot((to[0]-from[0])*Math.cos(lat),to[1]-from[1]);
    const segment={from,to,length,offset:total};
    total+=length;
    return segment;
  });
  return {segments,total};
}
function sample(track,progress){
  const distance=clamp(progress)*track.total;
  const segment=track.segments.find(s=>distance<=s.offset+s.length)||track.segments.at(-1);
  return interpolate(segment.from,segment.to,clamp((distance-segment.offset)/segment.length));
}

export function buildTravel(units,captions) {
  const journeys=new Map();
  for(const unit of units){
    const plan=plans[unit.key];
    if(!plan)continue;
    const lines=captions.filter(line=>line.key===unit.key);
    const time=(cue,offset,edge="start")=>{
      const line=lines.find(line=>line.text.includes(cue));
      if(!line)throw new Error("行进缺少配音提示："+unit.key+" "+cue);
      return line[edge]+offset;
    };
    const start=time(...plan.from);
    const end=time(plan.until[0],plan.until[2],plan.until[1]);
    const hold=plan.stop&&{from:start+plan.stop.after,to:time(...plan.stop.resume)};
    const points=plan.route(unit.stories[0]);
    journeys.set(unit.key,{...plan,points,track:measure(points),start,end,hold});
  }
  return journeys;
}

export function travelAt(route,time) {
  const {mode,track,title,points,start,end,hold,afterward}=route;
  const ramp=(a,b)=>ease((time-a)/(b-a));
  // With a stop, the escort approaches the people, waits, then moves again.
  const progress=hold
    ? .29*ramp(start,hold.from)+.71*ramp(hold.to,end)
    : ramp(start,end);
  const visibility=hold
    ? Math.max(ramp(start,start+560)*(1-ramp(hold.from,hold.from+630)),ramp(hold.to,hold.to+660)*(1-ramp(end-180,end+460)))
    : ramp(start,start+550)*(1-ramp(end-300,end+420));
  const location=sample(track,progress);
  const position=afterward?interpolate(location,afterward.coords,ramp(end+450,end+2500)):location;
  const distance=progress*track.total;
  const trail=[points[0].coords,...track.segments.filter(seg=>seg.offset+seg.length<distance).map(seg=>seg.to),location];
  const leaderAhead=sample(track,progress+.012);
  const leaderBehind=sample(track,progress-.012);
  const followers=route.actors.filter(id=>id!=="people"||time>=hold?.to);
  const count=mode==="sail"?3:mode==="letter"?1:followers.length;
  const travelers=Array.from({length:count},(_,index)=>{
    const gap=mode==="sail"?.084:.06;
    const lag=gap*index;
    const along=Math.max(index===2&&hold ? .29 : 0,progress-lag);
    const coords=sample(track,along);
    return {
      figure:cast[followers[index]],coords,
      direction:[sample(track,along-.01),sample(track,along+.01)],
      fade:mode==="sail"?ease((along-.075)/.052):index===2&&hold?ramp(hold.to,hold.to+650):1,
    };
  });
  return {mode,title,points,progress,visibility,position,trail,travelers,
    location,direction:[leaderBehind,leaderAhead],distance:track.total,
    returning:Boolean(afterward&&time>end+450),
  };
}
