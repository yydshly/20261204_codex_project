// Reuse 015's archaeological core areas. Their edges illustrate the view at
// this scale, while isolated labels indicate places without a known boundary.
const core = (place,corePeriod,coreName,name) => ({place,corePeriod,coreName,name,idleLabel:name});
const shang = [
  core("late-shang-core",0,"殷墟","晚商"),
  core("early-zhou-core",0,"周原","先周"),
];
const westernZhou = [
  core("western-zhou-fenghao",1,"丰镐","西周王室"),
  core("western-zhou-luoyi",1,"洛邑","洛邑"),
  core("western-zhou-jin",1,"晋","晋国"),
  core("western-zhou-yan",1,"燕","燕国"),
  core("western-zhou-lu",1,"鲁","鲁国"),
  core("western-zhou-zeng",1,"曾","曾国"),
];
const easternZhou = [
  core("eastern-zhou-core",2,"周","周王室"),
  core("spring-jin",2,"晋","晋国"),
  core("spring-qi",2,"齐","齐国"),
  core("spring-lu",2,"鲁","鲁国"),
  core("spring-chu",2,"楚","楚国"),
];
const guzhu = {place:"guzhu-region",coords:[119.1,40.4],name:"孤竹国一带",idleLabel:"孤竹国一带",
  approximate:true,color:"#78658d"};
const jingChu = {place:"jing-chu-direction",coords:[112.22,30.61],name:"荆楚方向",idleLabel:"荆楚方向",
  pointOnly:true,tone:"court"};
const periods = {"late-shang":shang,"zhou-west":westernZhou,zhou:easternZhou};

export function earlyPolities(map,{nextMap,showGuzhu=false,showJingChu=false,extraReferences=[],nextExtraReferences=[]}={}) {
  const select = id => [
    ...periods[id],
    ...(showGuzhu && id==="late-shang" ? [guzhu] : []),
    ...(showJingChu && id==="zhou-west" ? [jingChu] : []),
  ];
  const initial = [...select(map),...extraReferences];
  const next = nextMap ? [...select(nextMap),...nextExtraReferences] : [];
  return {
    physical_map:true,
    contextMap:{
      early:true,replaceTerritories:true,region:[101.5,24,126,43],
      caption:"色块为考古与文献所见核心范围示意",
      references:[...new Set([...initial,...next])],
    },
    initialTerritories:initial.map(({place})=>place),
    nextTerritories:next.length ? next.map(({place})=>place) : undefined,
  };
}

export const highlightCore = (places,cue,fallback=0) => ({type:"orientation",places,cue,fallback});
