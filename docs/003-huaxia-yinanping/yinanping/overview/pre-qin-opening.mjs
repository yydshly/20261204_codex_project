import {warringStates,warringStatesSource} from "./warring-states.mjs";

const places = {
  yin:{name:"殷都 · 今安阳",coords:[114.31,36.12]},
  zhouyuan:{name:"周原 · 今岐山、扶风",coords:[107.65,34.45]},
  subutun:{name:"苏埠屯 · 今青州",coords:[118.56,36.82]},
  fenghao:{name:"丰镐 · 今西安西南",coords:[108.73,34.23]},
  luoyi:{name:"洛邑 · 今洛阳",coords:[112.45,34.66]},
  jin:{name:"晋 · 汾河下游",coords:[111.33,35.75]},
  lu:{name:"鲁 · 曲阜",coords:[116.99,35.61]},
  chunqiuQi:{name:"齐 · 临淄",coords:[118.32,36.86]},
  chunqiuChu:{name:"楚 · 江汉",coords:[112.22,30.61]},
  qin:{name:"秦 · 关中",coords:[108.70,34.34]},
  wei:{name:"魏 · 安邑一带",coords:[111.23,35.14]},
  zhao:{name:"赵 · 邯郸",coords:[114.48,36.61]},
  han:{name:"韩 · 新郑",coords:[113.73,34.40]},
  qi:{name:"齐 · 临淄",coords:[118.32,36.86]},
  chu:{name:"楚 · 江汉",coords:[112.22,30.61]},
  yan:{name:"燕 · 蓟城一带",coords:[116.40,39.90]},
  yellowRiver:{name:"黄河",coords:[110.418,36.734]},
  weiRiver:{name:"渭河",coords:[108.369,34.212],labelSide:"left"},
};
const core = (place, idleLabel, period, tone, labelSide, coreName = idleLabel.split(" · ")[0]) => ({
  place,name:places[place].name,idleLabel,corePeriod:period,coreName,tone,labelSide,
});
const state = (place,color,tone) => ({
  place,name:places[place].name,idleLabel:places[place].name[0]+"国",color,tone,
});

const geography = [
  {label:"殷都",title:"殷墟 · 今河南安阳",description:"洹河两岸的殷墟是晚商王都遗址。图上淡褐色标出王都核心的大致位置。",
    source:["联合国教科文组织 · 殷墟","https://whc.unesco.org/en/list/1114/"]},
  {label:"周原",title:"周原 · 今陕西岐山、扶风",description:"关中西部发现先周大型夯土建筑。图上可顺着渭河一带找周人兴起的地方。",
    source:["中国社会科学网 · 周原遗址发现三重城墙","https://www.cssn.cn/skgz/bwyc/202412/t20241229_5828208.shtml"]},
  {label:"丰镐",title:"丰京、镐京 · 今西安西南",description:"西周王室的主要都邑在沣河两岸。丰京在西，镐京在东。",
    source:["中国社会科学网 · 丰镐遗址考古","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552703.shtml"]},
  {label:"洛邑",title:"洛邑 · 今河南洛阳",description:"洛邑在丰镐以东。《史记》记周平王立后东迁洛邑。虚线标的是两地之间的方向。",
    source:["《史记·周本纪》","https://zh.wikisource.org/zh-hans/史記/卷004#周平王"]},
  {label:"战国图依据",title:"约前400年 · 战国初期",description:"战国图沿用商鞅篇的疆域底稿。秦在关中，韩、赵、魏在其东面，齐、楚、燕分处东、南、北方。色块概示各国范围。",
    source:warringStatesSource},
];

const stages = [
  {beat:"late-shang",title:"晚商",detail:"殷都与周原",
    places:["yin","zhouyuan","subutun"],highlight:["yin","zhouyuan"],
    caption:"晚商 · 色块标示遗址与活动核心",
    guidance:"东看安阳的殷都，西看关中的周原。",links:["殷都","周原"]},
  {beat:"eastern-zhou",title:"周室东迁",detail:"丰镐到洛邑",
    places:["fenghao","luoyi","jin","lu","chunqiuQi","chunqiuChu"],highlight:["fenghao","luoyi"],
    caption:"前770年周室东迁 · 色块示意春秋各地核心",
    guidance:"沿虚线向东到洛邑，再看晋、齐、鲁、楚。",links:["丰镐","洛邑"],
    route:["fenghao","luoyi"],cue:"等周王室东迁",fallback:4600},
  {beat:"warring",title:"战国列国",detail:"秦与东方列国",
    places:["qin","wei","zhao","han","qi","chu","yan"],highlight:["qin"],
    caption:"约前400年 · 列国疆域示意",
    guidance:"秦在关中。向东越过黄河，可见韩、赵、魏。",links:["战国图依据"],cue:"一路走到秦统一之前",fallback:11500},
];

export const preQinOpening = {
  scene:{places},
  camera:{center:[112.5,34.8],zoom:1},
  regionalCamera:{id:"pre-qin-opening",bounds:[103,27.8,123,41.5],start:[113.1,34.1,1]},
  orientation:{when:"晚商到战国",area:"关中 · 黄河 · 中原"},
  physical_map:true,
  showStoryMarkers:false,
  roomForEraRail:true,
  mapGuide:{opening:stages[0].guidance,places:geography},
  contextMap:{
    replaceTerritories:true,region:[103,27.8,123,41.5],locatorOverview:"先秦地图取景",
    territories:warringStates,principal:"qin",caption:stages[0].caption,
    references:[
      core("yin","殷墟",0,"wu"),
      core("zhouyuan","周原",0,"yue","left"),
      core("subutun","苏埠屯 · 商文化遗存",0,"context"),
      core("fenghao","丰镐",1,"yue","left"),
      core("luoyi","洛邑",2,"court",undefined,"周"),
      core("jin","晋",2,"yue","left"),
      core("lu","鲁",2),
      core("chunqiuQi","齐",2),
      core("chunqiuChu","楚",2),
      state("qin","#ac5a38","wu"),state("wei","#a77a40","court"),
      state("zhao","#8c819f"),state("han","#9e9b58"),state("qi","#6284a0"),
      state("chu","#6c8b72"),state("yan","#668d8f"),
    ],
  },
  mapStages:stages,
  // The modern middle reaches are orientation cues, not historical river courses.
  actions:[
    {type:"river-feature",river:"Huang",bounds:[110.20,35.2,110.85,38.12],place:"yellowRiver",tone:"river"},
    {type:"river-feature",river:"Wei",bounds:[106.9,34.15,109.93,34.71],place:"weiRiver",tone:"river"},
  ],
};
