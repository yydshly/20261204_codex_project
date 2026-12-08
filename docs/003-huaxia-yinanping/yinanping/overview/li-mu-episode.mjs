export const liMuId = "emotion-v4-li-mu";

const biography = ["《史记·廉颇蔺相如列传》附李牧","https://zh.wikisource.org/zh-hans/史記/卷081#附_李牧"];
const tongjian = ["《通鉴笺注》卷八 · 李牧守边","https://www.shidianguji.com/zh/book/NA01992/chapter/1m43ozswm3e2y"];
const qinAnnals = ["《史记·秦始皇本纪》","https://zh.wikisource.org/zh-hans/史記/卷006"];
const postscript = ["《北齐书·斛律金传》附斛律光，史臣论","https://www.shidianguji.com/zh/book/LS0011/chapter/LS0011_78"];
const daiSite = ["河北省文物局 · 代王城墓群","https://wenwu.hebei.gov.cn/doc/003/002/381/00300238175_091be6df.pdf#page=72"];
const yanmenSite = ["《读史方舆纪要》山西二","https://ctext.org/wiki.pl?chapter=291343&if=gb&remap=gb"];
const campaignStudy = ["《历史地理研究》· 秦代太行以东赵地置郡新探","https://www.lsdlyj.com.cn/CN/abstract/article/2096-6822/69673"];

const scene = {places:{
  qin:{name:"咸阳",coords:[108.87,34.38],labelSide:"left"},
  zhao:{name:"邯郸",coords:[114.484,36.594]},
  dai:{name:"代 · 今蔚县一带",coords:[114.69,39.86]},
  yanmen:{name:"雁门 · 晋北一带",coords:[112.57,39.81],labelSide:"left"},
  jingxing:{name:"井陉 · 太行山东侧通道",coords:[114.04,38.02]},
  taihang:{name:"太行山西侧",coords:[113.18,37.9]},
  henei:{name:"河内 · 今豫北一带",coords:[113.48,35.25]},
  yan:{name:"燕",coords:[117.59,40.27]},
  wei:{name:"魏",coords:[111.87,35.80],labelSide:"left"},
  han:{name:"韩",coords:[112.44,34.44]},
  qi:{name:"齐",coords:[118.47,36.47]},
  chu:{name:"楚",coords:[114.72,31.27]},
}};

const bounds = [101.8,27.4,124.5,43.8];
const opening = [112.7,35.4,1];
const north = [113.3,38.95,1.72];
const theatre = [113.25,36.65,1.43];
const court = [113.88,36.45,2.05];

const polities = [
  ["qin","Qin","秦 · 咸阳","#aa5d3f","wu",[-8,5]],
  ["zhao","Zhao","赵 · 邯郸","#437e78","yue",[7,5]],
  ["yan","Yan","燕","#668390","context",[5,-7]],
  ["wei","Wei","魏","#a18b59","context",[-8,-7]],
  ["han","Han","韩","#917b8a","context",[-4,7]],
  ["qi","Qi","齐","#6d819e","context",[8,-4]],
  ["chu","Chu","楚","#8c8965","context",[5,5]],
];
const states = polities.map(([id])=>id);
const contextMap = {
  replaceTerritories:true,period:"战国末期",region:[105,29,122,42],principal:"zhao",
  caption:"约前250年列国底图 · 色块为大致范围",
  references:polities.map(([place,id,name,color,tone,locatorOffset])=>({
    place,name,idleLabel:name,compactName:name,color,tone,locatorOffset,
    labelSide:place==="qin"||place==="wei"?"left":undefined,
    shape:{id,year:-250},
  })),
};
const mapGuide = [
  {label:"雁门",title:"战国的雁门 · 今山西北部",description:"本传以代、雁门记李牧驻守的北部边地。这里标示晋北方位，今天代县的雁门关另有沿革。",source:yanmenSite},
  {label:"代",title:"代地 · 今河北蔚县一带",description:"蔚县代王城可作为认识战国代地的地理参照。图上的堡寨示意不指某一处遗址。",source:daiSite},
  {label:"井陉",title:"井陉 · 太行山通道",description:"《史记》将井陉和邯郸列入同次战事。箭头示意出兵方向，秦军各路的具体走向仍有不同考释。",source:campaignStudy},
  {label:"邯郸",title:"邯郸 · 赵都",description:"前228年秦军攻取邯郸，赵王迁被俘。李牧被捕杀的具体地点未详。",source:qinAnnals},
];

const say = (text,kind="narration") => ({text,kind});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const tab = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const label = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const note = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const area = (places,beat,timing) => ({type:"orientation",places,beat,...timing});
const arrow = (paths,beat,timing,tone="march",traveler="column") =>
  ({type:"route",paths,beat,tone,traveler,arrow:true,approximate:true,travelMs:2050,compact:true,...timing});
const shelter = (state,beat,when) => ({type:"border-shelter",place:"yanmen",state,beat,...when});
const later = {show:["qin","wei","qi","yan","chu"],outline:"zhao"};
const afterHan = states.filter(state=>state!=="han");

function frame({phase,heading,when,where,lead,spoken,view=theatre,caption=contextMap.caption,initialTerritories=states,...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel:"东周·战国"},spoken,scene,contextMap,
    map:"qin-before",physical_map:true,roomForEraRail:true,showStoryMarkers:false,speechPacing:"continuous",
    regionalCamera:{id:liMuId,bounds,start:view},mapGuide:{opening:lead,places:mapGuide},
    caption,initialTerritories,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*225+400,1000),
    ...visual,
  };
}

export function liMuEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"赵国北边是代与雁门，南面是都城邯郸",
      when:"战国末期",where:"秦 · 赵 · 北部边地",view:opening,inlinePlayback:true,
      lead:"从秦的咸阳往东北看，先找赵都邯郸，再找代与雁门。",
      stageBeats:[tab("states","秦与赵","先认列国"),tab("border","代与雁门","再看赵的北边")],
      spoken:[
        say("从商鞅故事里的秦往东北看。绿色是赵国，都城在邯郸。秦还在它的西南面。","context"),
        say("沿赵国继续往北，今山西北部一带是战国雁门的地理参照。代地可以从今天的河北蔚县附近找起。","context"),
        say("李牧是赵国的将领。《史记》记他早年常驻代、雁门，防备匈奴侵扰。","context"),
      ],
      actions:[
        area(["qin","zhao"],"states",at("从商鞅故事")),
        light(["yanmen","dai"],at("沿赵国继续往北",7400)),
        note("代与雁门都在赵的北部。李牧在这里守边。",at("沿赵国继续往北",7400),north),
        area(["zhao"],"border",at("李牧是赵国的将领",14000)),
        label("yanmen","border","fort","李牧 · 赵国守将","代与雁门 · 赵的北部边地",at("李牧是赵国的将领",14100),"geography"),
      ],
      sources:[biography,daiSite,yanmenSite],
    }),
    frame({
      phase:"action",heading:"烽火一亮，先把人和牲畜收进堡寨",
      when:"李牧早年守赵北",where:"代与雁门 · 堡寨与田牧",view:north,
      lead:"堡寨小图示意军民怎样配合，位置与人数均作示意。",
      caption:"赵国北边 · 堡寨示意，地望取区域尺度",
      stageBeats:[tab("supply","平时","市租养兵"),tab("signal","敌来","烽火传警"),tab("shelter","进堡","军民收保")],
      spoken:[
        say("李牧把边市收来的租税用在军中，给士卒备下给养，平时练习骑马射箭。"),
        say("匈奴来时，哨点点起烽火。李牧的规矩是先赶快退入堡寨，士卒不要擅自出去追敌。"),
        say("照这套办法守了几年，边地少有损失。可连赵军里也有人觉得，自己的将领太胆小。","resolution"),
      ],
      actions:[
        light(["dai","yanmen"]),
        shelter("watch","supply",at("李牧把边市",180)),
        shelter("signal","signal",at("哨点点起烽火",5700,1700)),
        shelter("shelter","shelter",at("退入堡寨",7800,3430)),
        note("烽火一亮，边民先退进堡里，士卒留守。",at("退入堡寨",7800,3430)),
      ],
      people:[
        {name:"边民",role:"代与雁门的农牧人家",summary:"听到烽火警报就往堡寨避护。《史记》留下了这套安排，个人姓名和去向已难追查。"},
        {name:"赵军士卒",role:"北边守军",summary:"平时练骑射，遇袭守堡。《史记》记下有士卒曾误把守将的克制看成胆怯。"},
      ],
      sources:[biography,tongjian],
    }),
    frame({
      phase:"action",heading:"第一次被换下之后，边民连田牧都难维持",
      when:"赵国北边 · 李牧先被召回，后复任",where:"赵北 · 堡寨与田牧",view:north,
      lead:"同一片边地，换将前后，百姓的处境变了。",
      caption:"对照《史记》记载 · 边地处境示意",
      stageBeats:[tab("replaced","第一次换将","频频出战"),tab("lost-farms","田牧受阻","人畜损失"),tab("recall","李牧复任","旧法恢复")],
      spoken:[
        say("赵王一度召回李牧，派别人接任。此后匈奴一来，新将就出战，屡次失利。"),
        say("《史记》说，边地的人连耕种和放牧都做不成了。赵王只得请李牧回来。"),
        say("李牧提出，仍按旧办法守。赵王答应了。后来他打退来犯的匈奴，北边得以安定一段时间。","resolution"),
      ],
      actions:[
        light(["dai","yanmen"]),
        shelter("sortie","replaced",at("赵王一度召回",150)),
        shelter("loss","lost-farms",at("连耕种和放牧",5200,1250)),
        shelter("reopen","recall",at("仍按旧办法守",9700,1500)),
        note("李牧复任，烽火、收保的旧规矩恢复。",at("仍按旧办法守",9700,1500)),
      ],
      sources:[biography,tongjian],
    }),
    frame({
      phase:"action",heading:"李牧从北边的守将，成了秦赵战场的主将",
      when:"前229年 · 秦王政十八年",where:"太行山 · 井陉 · 邯郸",
      initialTerritories:afterHan,caption:"底图取约前250年 · 韩国已于前230年亡",
      lead:"两支箭头标秦军来向。太行山东西两侧和华北平原一并可见。",
      stageBeats:[tab("defence","李牧御秦","接连拒秦"),tab("jingxing","王翦","西路出井陉"),tab("henei","杨端和","南路围邯郸")],
      spoken:[
        say("后来，李牧被调去抵御秦军。李牧先后在宜安、番吾击退秦军。","context"),
        say("前二百二十九年，秦再大举攻赵。王翦从太行山一线下井陉。"),
        say("另一支秦军由杨端和率领，从河内一带北上，包围赵国都城邯郸。"),
        say("赵国派李牧和司马尚抵御。邯郸城外的仗还在打，朝中却先有人指控两位守将。","resolution"),
      ],
      actions:[
        area(["qin","zhao"],"defence",at("李牧被调去抵御秦军",200)),
        light(["jingxing"],at("王翦从太行山",6200,2700)),
        arrow([["taihang","jingxing"]],"jingxing",at("王翦从太行山",6200,2700)),
        label("jingxing","jingxing","pass","王翦 · 下井陉","史书记载的进军方向",at("王翦从太行山",6200,2800),"geography"),
        light(["henei"],at("从河内一带北上",12000,2050)),
        arrow([["henei","zhao"]],"henei",at("从河内一带北上",12000,2050)),
        {type:"break",rings:["zhao"],radius:26,tone:"march",...at("包围赵国都城",14100,3550)},
        note("西路出井陉，南路围邯郸。箭头示意来向。",at("包围赵国都城",14100,3550),[113.9,35.95,1.46]),
        label("zhao","henei","fort","杨端和 · 围邯郸","南路秦军来自河内一带",at("包围赵国都城",14100,3620),"blocked"),
      ],
      sources:[biography,qinAnnals,campaignStudy],
    }),
    frame({
      phase:"action",heading:"邯郸传出换将令，前线撤下了两个人",
      when:"前229年前后 · 秦攻赵期间",where:"邯郸朝廷 · 赵军前线",view:court,
      initialTerritories:afterHan,caption:"邯郸是赵都 · 李牧遇害的具体地点未详",
      lead:"地图上的邯郸标出换将令出自哪里。军中发生的事按史书记述讲。",
      stageBeats:[tab("charge","郭开","诬告两将"),tab("order","赵王","派人接兵"),tab("removed","前线","两将一死一罢")],
      spoken:[
        say("据《史记》，秦国用重金收买赵王的近臣郭开。他对赵王说，李牧和司马尚要反。","context"),
        say("赵王派赵葱和颜聚接管军队。李牧不肯接受换将的命令。"),
        say("后来，赵国派人秘密抓住李牧，把他杀了。一起抵御秦军的司马尚也被罢免。","resolution"),
      ],
      actions:[
        area(["zhao"],"charge",at("赵王的近臣郭开",200,3480)),
        label("zhao","charge","official","郭开 · 赵王近臣","据《史记》，受秦金后称两位守将要反",at("赵王的近臣郭开",200,3480),"message"),
        label("zhao","order","letter","邯郸发出换将令","赵葱、颜聚接替 · 李牧不受命",at("赵王派赵葱",8400),"message"),
        {type:"shade",opacity:.19,...at("秘密抓住李牧",14600,1470)},
        label("zhao","removed","book","李牧被杀 · 司马尚被罢免","此处只标赵都，遇害地点未详",at("司马尚也被罢免",14800,3860),"blocked"),
      ],
      people:[
        {name:"郭开",role:"赵王近臣",summary:"据《史记》，他接受秦人的金钱，指控两位守将谋反。"},
        {name:"司马尚",role:"与李牧共同御秦的赵将",summary:"赵王换将后被罢免。史书这段记载到此为止。"},
      ],
      sources:[biography,qinAnnals],
    }),
    frame({
      phase:"aftermath",heading:"邯郸失守后，赵地的抵抗还延续了一程",
      relatedStories:[{id:"jing-ke-qin",label:"沿时间线继续 · 荆轲与易水送别"}],
      when:"前228年 · 邯郸失守；前222年 · 秦取代",where:"邯郸 · 北走代地",
      initialTerritories:afterHan,
      caption:"虚线沿用旧赵轮廓 · 代地只标位置",
      lead:"邯郸失守后，镜头回到李牧早年驻守过的代地。",
      stageBeats:[tab("capital-fall","前228年","邯郸失守"),tab("dai-remnant","北走代地","赵嘉立为代王"),tab("legacy","前222年以后","旧事进入史书")],
      spoken:[
        say("前二百二十八年，邯郸失守，赵王迁被秦军俘虏。","resolution"),
        say("赵公子嘉北走代地，自立为代王。直到前二百二十二年，秦军才攻取代地，俘虏赵嘉。","resolution"),
        say("后来写《北齐书》的人，讲到北齐将领斛律光被杀，又想起赵国的李牧。两个朝廷在外敌仍在的时候，先除掉了自己的守将。","memory"),
        say("先秦的史事讲到这里。接着再沿古书和地名，看几则故事怎样流传下来。","memory"),
      ],
      actions:[
        {type:"territory-context",places:later.show,outline:later.outline,beat:"capital-fall",
          caption:"约前250年旧赵轮廓 · 代地以点位参照",...at("邯郸失守",800,1990)},
        light(["zhao"],at("邯郸失守",800,1990)),
        label("zhao","capital-fall","fort","前228年 · 邯郸失守","赵王迁被俘，赵都失去",at("邯郸失守",800,2360),"blocked"),
        arrow([["zhao","dai"]],"dai-remnant",at("赵公子嘉北走",5600),"supply","official"),
        light(["dai"],at("自立为代王",6200,2150)),
        note("虚线指向代地。赵嘉北走的详细行程未详。",at("赵公子嘉北走",5600),[114.05,38.1,1.45]),
        label("dai","dai-remnant","fort","赵嘉北走 · 在代地立国","前222年秦取代地，俘虏赵嘉",at("秦军才攻取代地",7900,5250),"geography"),
        label("zhao","legacy","book","《北齐书》又提到李牧","用赵国失去守将的旧事评论斛律光",at("又想起赵国的李牧",15100,5310),"memory"),
        note("由赵都和代地回望李牧，再进入先秦故事的后世流传。",at("先秦的史事讲到这里",23100),opening),
      ],
      people:[
        {name:"赵嘉",role:"赵国公子",summary:"邯郸失守后北走代地，自立为代王。前222年秦取代地，他被俘。"},
        {name:"斛律光",role:"北齐守将",summary:"在北齐被朝廷杀害。《北齐书》借李牧的旧事评论他的遭遇。",storyId:"emotion-hero-hulu-guang"},
      ],
      sources:[biography,qinAnnals,postscript],
    }),
  ].map((shot,originalOrder)=>({...shot,originalOrder,
    ...(originalOrder===4&&quote?.text ? {
      spoken:[...shot.spoken,say(quote.text,"quote")],
      actions:[...shot.actions,{type:"float",voice:true,cueKind:"quote",fallback:22000}],
    }:{}),
  }));
}
