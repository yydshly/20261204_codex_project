const ink = "#342D24";
const red = "#C4533A";
const joint = "#EEE1C8";
const poseData = {
  stand: { torso:0, yaw:0, front:[-12,15], back:[8,13], legs:[[-7,5],[8,-3]] },
  walk: { torso:-5, yaw:0, front:[-39,34], back:[34,13], legs:[[-31,28],[28,-17]] },
  write: { torso:-13, yaw:-9, front:[-68,53], back:[-28,-36], legs:[[-59,78],[4,36]] },
  watch: { torso:-5, yaw:7, front:[-154,84], back:[-16,25], legs:[[-10,6],[12,-6]] },
  guard: { torso:2, yaw:0, front:[-51,21], back:[18,0], legs:[[-15,10],[14,-7]] },
  kneel: { torso:-24, yaw:9, front:[-68,37], back:[-38,-23], legs:[[-65,128],[-47,123]] },
  fall: { torso:0, yaw:8, front:[-47,21], back:[18,-15], legs:[[-15,32],[6,21]] }
};

const silhouettes = {
  general: "M-12 1Q-5-6 1-2Q8-6 15 1L20 17L13 19L14 31L5 38L-10 36L-14 17L-19 16Z",
  soldier: "M-9 0L9 0L13 11L10 19L11 34L-9 34L-11 16L-14 13Z",
  scholar: "M-8 0Q0-5 9 0L14 13L9 17L15 38L-14 40L-10 19L-14 11Z",
  officer: "M-11 0Q-2-4 10 0L16 13L10 18L13 39L-15 39L-10 17L-16 12Z",
  woman: "M-7 0Q0-4 8 0L12 12L8 15L15 39Q4 43-13 39L-7 15L-12 12Z",
  child: "M-7 0Q0-3 8 0L10 12L7 17L10 32L-10 32L-8 17L-10 10Z",
  common: "M-9 0Q0-3 9 1L13 13L8 17L11 34L-10 35L-10 17L-13 12Z"
};
const limb = { upper:"M-4-2L4-2L3 21L-3 23Z", fore:"M-3-2L3-2L2 13L4 16L1 20L-3 19L-3 14Z",
  shin:"M-3-2L4-2L3 20L8 23Q10 27 5 27L-4 26Z" };
const hat = {
  early: "M-13-4Q-7-17 3-16L8-20L12-18L12-3L-13-1Z",
  song: "M-11-5Q-9-16 0-16Q9-16 11-5L26-7L27-3L10 1L-21 0L-23-4Z",
  late: "M-15-4Q-7-14 3-14Q8-13 13-6L17-3Q13 1-15-1Z",
  modern: "M-12-8L8-11L15-7L15-3L20-1L20 2L-12-1Z",
  helmet: "M-14 2L-12-9Q-2-17 8-12L14-4L12 1L5 0L3 9L-3 8L-6 1Z",
  crest: "M-14 2L-12-10Q-8-14-2-15L0-19Q8-25 15-18L7-19L4-14Q12-12 14-4L12 1L5 0L3 9L-3 8L-6 1Z",
  scarf: "M-12-2L-9-10Q-6-13 1-13L6-17L12-12L14-3L9 0L-3-1L-12 2Z",
  bun: "M-12-4Q-12-16-2-14L4-12Q11-11 12-4L9 1L-13 0Z",
  child: "M-11-4Q-10-14 2-13Q8-14 11-7L13-2L-10 0Z"
};
const part = (path, fill = ink) => `<path d="${path}" fill="${fill}"/>`;
const turn = (x,y,degrees,inner) => `<g transform="translate(${x} ${y}) rotate(${degrees})">${inner}</g>`;
const peg = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${joint}" opacity=".54"/>`;
const bevel = '<path d="M-8 6Q0 10 7 6" fill="none" stroke="#AC9771" opacity=".56" stroke-width=".65"/>';
const brush = '<path d="M0 20l7 14" fill="none" stroke="#342D24" stroke-width="1.8" stroke-linecap="round"/>';
const spear = '<path d="M3 14v47M3 7l3 8H0Z" fill="#342D24" stroke="#342D24" stroke-width="1.8"/>';
const chain = (x,y,[a,b],end,object="",upperLength=21) =>
  turn(x,y,a,part(limb.upper)+turn(0,upperLength,b,part(end)+object)+peg(0,upperLength,1.15))+peg(x,y,1.35);

export function rig(role, period, action, t=0, accent=false) {
  const base=poseData[action] || poseData.stand;
  const gait=action==="walk" ? Math.sin(t*Math.PI*2)*12 : 0;
  const crouch=action==="kneel" || action==="write";
  const legs=base.legs.map(([angle,knee],i)=>[angle+(i?gait:-gait),knee]);
  const [first,second]=legs;
  const headOutline = "M-10-2Q-9-10-1-11Q9-11 11-4L11 1L13 4L10 7L5 9L2 12L-6 11L-8 5Z";
  const civilCap=role==="officer"?hat[period]:hat.scarf;
  const olderCap=role==="general"?hat.crest:role==="soldier"?hat.helmet:civilCap;
  const cap=role==="woman"?hat.bun:role==="child"?hat.child:period==="modern"?hat.modern:olderCap;
  const modernJacket=period==="modern"?'<path d="M-6 0l7 9L8 0M1 9v23" fill="none" stroke="#B8A886" stroke-width=".85" opacity=".7"/>':bevel;
  const weapon=action==="guard"?spear:action==="write"?brush:"";
  const belt=accent?'<path d="M-10 22L10 21L10 24L-10 26Z" fill="#C4533A"/>':"";
  const skirt=action==="write"?'<path d="M-22 32H31V36H-22Z" fill="#A29171" stroke="#342D24" stroke-width=".9"/>':"";
  const upper = turn(0,22,base.torso+(action==="watch"?2*Math.sin(t*2.1):0),
    chain(-8,6,[base.back[0]+gait*.5,base.back[1]],limb.fore)+
    part(silhouettes[role]||silhouettes.common)+modernJacket+belt+
    turn(0,-3,base.yaw,part(headOutline)+part(cap))+
    chain(8,6,[base.front[0]-gait*.5,base.front[1]],limb.fore,weapon));
  const shadow=chain(-5,56,second,limb.shin)+chain(6,56,first,limb.shin)+upper+skirt;
  return `<g transform="translate(0 ${crouch?16:0}) rotate(${action==="fall"?77:0} 0 63) scale(${role==="child"?.82:1})">${shadow}</g>`;
}

export function actor({x,y,role="common",style="song",pose="stand",height=54,face=1,t=0,accent=false,alpha=1,id=""}) {
  const scale=height/96;
  return `<g data-actor="${id}" opacity="${alpha.toFixed(3)}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${(scale*face).toFixed(4)} ${scale.toFixed(4)}) translate(0 -96)">${rig(role,style,pose,t,accent)}</g>`;
}

export function boat({x,y,angle=0,size=45,alpha=1,light=1,lead=false}) {
  return `<g opacity="${alpha.toFixed(3)}" transform="translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${angle.toFixed(1)}) scale(${(size/60).toFixed(3)})">
    <path d="M-31-1L-24 7Q-4 15 24 8L34-6Q28-2 16 1L-19 1Z" fill="${ink}"/>
    <path d="M-22 2Q2 7 25 2" fill="none" stroke="#B69F75" stroke-width="1"/>
    <path d="M-15 0L-15-5L3-5L11 0ZM-8-5L-9-27L-6-27L-5-5Z" fill="${ink}"/>
    <path d="M-5-27Q9-24 18-12L15-8Q8-15-4-16Z" fill="#695D46" opacity=".9"/>
    ${lead?actor({x:-20,y:2,height:12,role:"soldier",style:"song",pose:"stand",accent:true}):""}
    ${light>0?`<circle cx="-10" cy="-1" r="${lead?2.8:1.8}" fill="${lead?red:"#DDB675"}" opacity="${light}"/>`:""}
  </g>`;
}
