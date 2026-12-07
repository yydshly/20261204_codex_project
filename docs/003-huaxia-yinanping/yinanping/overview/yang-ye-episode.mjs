import {chanzhouId} from "./chanzhou-episode.mjs";

export const yangYeId = "guard-medieval-yang-ye";

const biography = ["《宋史》卷二七二 · 杨业、杨延昭传","https://zh.wikisource.org/wiki/宋史/卷272#楊業"];
const reign = ["《宋史》卷五 · 太宗本纪、雍熙北伐","https://zh.wikisource.org/zh-hans/宋史/卷005"];
const northernHan = ["《宋史》卷四八二 · 北汉刘氏","https://zh.wikisource.org/wiki/宋史/卷482#北漢劉氏"];
const liaoAccount = ["《辽史》卷八十三 · 耶律斜轸传","https://zh.wikisource.org/zh-hans/遼史/卷83#耶律斜轸"];
const chronicle = ["李焘《续资治通鉴长编》卷二十七 · 雍熙三年","https://zh.wikisource.org/zh-hans/續資治通鑑長編/卷027"];
const yanyunStudy = ["故宫博物院 ·《考古学视野下的燕云十六州》","https://www.dpm.org.cn/journal/260173.html"];
const shrine = ["国家体育总局 · 代县鹿蹄涧村杨忠武祠","https://www.sport.gov.cn/n315/n20001395/c20028642/content.html"];
const novel = ["《杨家将演义》第十八回 · 李陵碑杨业死节","https://zh.wikisource.org/zh-hans/楊家將演義/第18回"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  song:place("",114.32,37.32),
  han:place("",112.29,37.24),
  liao:place("",115.11,40.8),
  bian:place("开封 · 北宋都城",114.35,34.80),
  taiyuan:place("太原 · 北汉都城",112.45,37.71),
  you:place("幽州 · 今北京一带",116.36,39.89),
  yun:place("云州 · 今大同",113.30,40.08),
  ying:place("应州 · 今应县",113.19,39.55),
  shuo:place("朔州",112.43,39.33),
  huan:place("寰州 · 朔州东北一带",112.77,39.53),
  dai:place("代州 · 今代县",112.96,39.07),
  yanmen:place("雁门关",112.85,39.18),
  northernPass:place("",112.88,39.28),
  xixing:place("",112.78,39.15),
  xiong:place("雄州 · 今河北雄县",116.10,38.98),
  zhuo:place("涿州",115.97,39.49),
  qigou:place("岐沟关 · 涿州西南",115.83,39.42),
  feihu:place("飞狐道 · 今蔚县南一带",114.58,39.71),
  weizhou:place("蔚州 · 今蔚县",114.59,39.84),
  sanggan:place("桑干河上游一带",112.99,39.56),
  chenjia:place("陈家谷口 · 区域约位",112.15,39.27),
  valley:place("",112.49,39.47),
  junction:place("",112.31,39.31),
  returnSouth:place("",112.02,39.04),
  reliefLeft:place("",111.99,39.24),
  reliefRight:place("",112.30,39.24),
  shrine:place("鹿蹄涧村 · 杨忠武祠",113.06,39.00),
  chanzhou:place("澶州 · 今濮阳一带",115.044,35.709),
}};

const region = [106,32.2,120.2,43.4];
const frontier = [110.3,37.6,117.8,41.6];
const valleyRegion = [110.9,38.5,114.0,40.35];
const opening = [114.28,38.03,2.05];
const taiyuanView = [112.96,37.78,3.05];
const border = [112.84,39.21,2.63];
const field = [112.49,39.38,2.35];
const valleyView = [112.43,39.31,3.2];

const line = (text,kind="narration") => ({kind,text});
const cue = (text,fallback=0,offset=0) => ({cue:text,fallback,cueOffset:offset});
const light = (places,timing={},options={}) => ({type:"light",places,...timing,...options});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (place,label,description,source=biography) =>
  ({place,label,title:scene.places[place].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const hint = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const route = (paths,tone,direction,timing={},options={}) => ({
  type:"route",paths,tone,direction,approximate:true,arrow:true,compact:true,travelMs:4400,...timing,...options,
});
const fort = (place,timing={}) => ({type:"route",rings:[place],tone:"army",...timing});
const claim = (place,tone,timing) => light([place],timing,{tone,symbol:"anchor"});

const earlyPolities = {labelsOnly:true,principal:"han",references:[
  {place:"song",name:"北宋",shape:{year:960,id:"Later Zhou"},color:"#526d5a"},
  {place:"han",name:"北汉",shape:{year:960,id:"Northern Han"},color:"#8a633d"},
  {place:"liao",name:"辽",shape:{year:960,id:"Liao Dynasty"},color:"#56778d"},
]};
const frontPolities = {labelsOnly:true,references:[
  {place:"song",name:"北宋",shape:{year:979,id:"Northern Song"},color:"#526d5a"},
  {place:"liao",name:"辽",shape:{year:979,id:"Liao Dynasty"},color:"#56778d"},
]};
const capitals = [
  guide("taiyuan","太原","北汉都城。晋阳古城所在区域，979年归北宋。",northernHan),
  guide("yun","云州","今大同一带。936年起燕云诸州转入契丹控制，宋灭北汉时仍在辽境。",yanyunStudy),
  guide("you","幽州","今北京一带，是辽的南京。燕云之名取幽州、云州一带。",yanyunStudy),
];
const passes = [
  guide("dai","代州","今山西代县一带。杨业归宋后曾奉命在此守边。"),
  guide("yanmen","雁门","代州以北的山口，宋军由此出塞。图中只示大致走向。"),
  guide("shuo","朔州","986年宋西路军一度攻取，后来宋军撤出。",reign),
];
const valleyGuide = [
  passes[2],
  guide("chenjia","陈家谷","宋方记杨业与潘美、王侁在此约定接应。图上只标作地域示意，宋辽记载不同。"),
  passes[0],
];

function frame({heading,when,area,lead,spoken,view=opening,places=capitals,bounds=region,
  map="yanyun",physical_map=false,contextMap=frontPolities,caption="979年例 · 年份与城标见本幕",...visual}) {
  return {
    scene,map,heading,orientation:{when,area,eraLabel:"北宋·辽"},spoken,physical_map,caption,contextMap,
    regionalCamera:{id:yangYeId,bounds,start:view},
    mapGuide:{opening:lead,places},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),
    ...visual,
  };
}

export function yangYeEpisode() {
  return [
    frame({
      phase:"opening",heading:"燕云在哪儿？太原为什么夹在宋辽之间？",
      when:"960年至979年 · 宋初北方",area:"开封 · 太原 · 幽州与云州",
      map:"song-before",contextMap:earlyPolities,
      caption:"960年例 · 北宋承后周辖地，北汉仍在",
      lead:"接上李煜篇末的燕云，先看北汉还在时，三方各在哪里。",
      spoken:[
        line("李煜篇末，我们从江南看到了燕云。图上先退到北汉还在的时候，认清北方这三个政权。","context"),
        line("看南边的开封，这是北宋的都城。往西北到太原，是刘氏建立的北汉。同是五代十国里的政权，北汉在山西一带，和江南的南唐隔得很远。"),
        line("再看太原以北，云州在今天的大同，幽州在今天北京一带。两地都是燕云要地，已经归辽。北汉受宋进攻时，曾向辽求援。"),
        line("夹在宋辽之间的太原，有一个守将叫杨业。他起初领的是北汉的兵。"),
      ],
      actions:[
        light(["you","yun"]),
        focus("you","yanyun-anchor","fort","燕云 · 幽州和云州是两处要地","后晋时期转入契丹管辖，辽南部的重要州城"),
        light(["bian"],cue("看南边的开封",9300)),
        focus("bian","song-capital","fort","北宋 · 都城开封","承后周的主要辖地",cue("北宋的都城",11200)),
        light(["taiyuan"],cue("往西北到太原",12500)),
        focus("taiyuan","han-capital","fort","北汉 · 都城太原","刘氏据河东，介于北宋和辽之间",cue("刘氏建立的北汉",13500)),
        hint("从太原北望云州，再向东看幽州。",[114.24,39.0,2.62],cue("再看太原以北",23900)),
        focus("yun","liao-yun","fort","云州 · 今大同","北汉的太原在它南面",cue("云州在今天的大同",25700)),
        focus("you","liao-you","fort","幽州 · 辽的南京","今北京一带",cue("幽州在今天北京",27600)),
        route([["yun","taiyuan"]],"envoy","北汉曾向北求辽援",cue("曾向辽求援",32900)),
        focus("taiyuan","yang-in-han","soldier","杨业 · 北汉将领","年轻时为刘崇效力，后来任建雄军节度使",cue("有一个守将叫杨业",38500)),
      ],
      people:[person("杨业","北汉将领","年轻时为刘崇效力，后来任建雄军节度使。归宋后仍参与河东北部的边防。")],
      sources:[northernHan,biography,yanyunStudy],
    }),
    frame({
      phase:"action",heading:"太原降了，杨业从北汉转到宋军",
      when:"979年 · 北汉亡，杨业归宋",area:"开封 · 太原 · 雁门",
      map:"song-before",next_map:"yanyun",cutCue:"刘继元出降",cutAfter:19000,
      contextMap:earlyPolities,initialTerritories:["song","han","liao"],view:taiyuanView,
      caption:"960年例 · 取北汉、北宋所在区域",afterCaption:"979年末例 · 太原归宋，燕云仍归辽",
      lead:"盯住太原的颜色。城降以后，北汉的标识退去。",
      spoken:[
        line("九百七十九年，赵匡胤的弟弟宋太宗赵光义亲征太原。援兵没能替北汉解围，太原成了一座危城。"),
        line("《宋史》说，杨业劝国主刘继元归降，为城中人留条生路。刘继元出降，北汉到此结束。杨业也随之入宋。"),
        line("宋太宗早听过杨业的名字，召见并授官。后来把他调到代州，守住太原以北、通往辽境的山口。"),
      ],
      actions:[
        light(["taiyuan"]),
        route([["bian","taiyuan"]],"army","宋军北上围太原",cue("亲征太原",5100),
          {traveler:"garrison",until:"刘继元出降",untilAt:19800}),
        fort("taiyuan",{...cue("太原成了一座危城",8200),until:"刘继元出降",untilAt:19800}),
        focus("taiyuan","advise","official","杨业劝刘继元出降","《宋史》记其理由是保全城中百姓",cue("杨业劝国主",14100)),
        {type:"territory-context",places:["song","liao"],...cue("刘继元出降",19000)},
        focus("taiyuan","han-falls","fort","979年 · 北汉亡，太原归宋","宋太宗召见杨业并授官",cue("北汉到此结束",21100)),
        light(["dai","yanmen"],cue("后来把他调到代州",29100)),
        hint("从太原向北到代州，再看它前面的雁门关。",[112.76,38.57,3.48],cue("后来把他调到代州",29100)),
        route([["taiyuan","dai"]],"dispatch","杨业转赴代州驻防",cue("调到代州",30100),{traveler:"rider"}),
      ],
      people:[person("刘继元","北汉末主","太原被围后向北宋出降，北汉灭亡。"),
        person("赵光义","宋太宗","979年亲征太原，北汉亡后任用杨业在代州守边。")],
      sources:[northernHan,biography,liaoAccount],
    }),
    frame({
      phase:"action",heading:"杨业在代州守什么？",
      when:"归宋后至986年以前 · 雁门边防",area:"代州 · 雁门关",
      bounds:valleyRegion,view:border,places:passes,
      caption:"979年例 · 关口和路线取大致位置",
      lead:"雁门在代州北面，关前越过群山就是宋辽边地。",
      spoken:[
        line("代州在山南，雁门关挡在它北面。守住这里，是让辽军不容易沿山口走进太原方向。"),
        line("辽军一度进雁门。《宋史》记，杨业从西边的山路绕到关口北面，向南回击。战后他升任云州观察使，仍在代州一带守边。"),
        line("传里还说，代北天冷，杨业坐在外面处理军务，身旁不生火。他平日和士卒一起挨冻受苦，士卒愿意跟他作战。"),
      ],
      actions:[
        light(["dai","yanmen"]),
        focus("yanmen","pass","pass","雁门关 · 代州北面的山口","由太原往北出入的重要关口"),
        route([["northernPass","yanmen"]],"army","辽军由关北南下",cue("辽军一度进雁门",9120),
          {traveler:"garrison",until:"向南回击",untilAt:16300}),
        route([["dai","xixing","northernPass","yanmen"]],"dispatch","绕到关北 · 向南回击",
          cue("从西边的山路绕到",12000),{traveler:"rider",travelMs:4700}),
        focus("dai","guards","soldier","杨业仍在代州守边","升任云州观察使，云州城当时仍在辽境",cue("升任云州观察使",19900)),
        focus("dai","soldiers","resident","代北的将领与戍兵","史传写杨业与卒伍同甘苦，士卒愿意跟随",cue("和士卒一起挨冻受苦",28000)),
      ],
      sources:[biography,liaoAccount],
    }),
    frame({
      phase:"action",heading:"986年，宋军为什么分路北上？",
      when:"986年初 · 雍熙北伐",area:"雄州 · 飞狐 · 雁门",
      bounds:frontier,view:[114.31,39.45,1.32],places:[...passes.slice(1),capitals[1],capitals[2]],
      caption:"979年例作背景 · 986年推进由城标表示",
      lead:"先辨东、中、西三路。宋军短期进展以城标表示，不划新边界。",
      spoken:[
        line("宋灭北汉后曾进攻幽州，没有夺下。九百八十六年，辽圣宗年少，朝政由萧太后主持。北宋一些边官请趁这时收回幽州等地，宋太宗发兵北伐。"),
        line("东面，曹彬、米信等从雄州一带向幽州方向进军。中间，田重进走飞狐道，往蔚州方向推进。"),
        line("最西面，潘美领兵出雁门，杨业是副将。西路一度攻下寰、朔、应、云四州，推进到桑干河一带。"),
      ],
      actions:[
        light(["you","yun"]),
        focus("you","goal","fort","北宋目标 · 幽州等燕云要地","979年宋军攻幽州未能取城，986年再度北伐",cue("请趁这时收回幽州",9600)),
        light(["xiong","zhuo"],cue("东面，曹彬",17100)),
        route([["xiong","zhuo"]],"army","东路 · 由雄州北上",cue("东面，曹彬",17100),{traveler:"garrison"}),
        light(["feihu","weizhou"],cue("中间，田重进",21700)),
        route([["feihu","weizhou"]],"army","中路 · 由飞狐向蔚州",cue("中间，田重进",21700),{traveler:"garrison"}),
        light(["yanmen"],cue("最西面，潘美",27800)),
        route([["yanmen","huan","shuo","ying","yun"]],"army","西路 · 由雁门北上",cue("潘美领兵出雁门",28100),
          {traveler:"garrison",travelMs:5700}),
        light(["huan","shuo","ying","yun","sanggan"],cue("攻下寰、朔、应、云四州",31400),{tone:"army",stagger:270}),
        focus("sanggan","four-states","fort","桑干河一带 · 西路暂取四州","寰、朔、应、云是战时得失",cue("桑干河一带",34900),"army"),
      ],
      people:[person("曹彬、米信","宋军东路将领","由雄州一带北上。"),person("田重进","宋军中路将领","取道飞狐，进向蔚州等地。"),
        person("潘美","宋军西路主将","由雁门北上，杨业为副将。"),
        person("萧绰","辽朝皇太后","辽圣宗年少时主持朝政，北伐时调军抵御。")],
      sources:[reign,chronicle,liaoAccount],
    }),
    frame({
      phase:"action",heading:"东路败退，四州的居民怎么办？",
      when:"986年 · 岐沟关败退，西路转护民",area:"涿州 · 岐沟关 · 代州 · 寰州",
      bounds:frontier,view:[114.45,39.41,1.75],places:[...passes,capitals[1]],
      caption:"979年例作背景 · 东路退与寰州易手另标",
      lead:"先看东线败退，再移向西线。城控制权变了，里面还有人。",
      spoken:[
        line("后来，曹彬所部在岐沟关一带败给辽军。东路向南退，各路接到班师的命令，潘美和杨业也退回代州。"),
        line("可北边还有四州居民。宋廷转而命西路军掩护他们迁往内地。这时，辽将耶律斜轸的军队已经反攻，寰州又回到辽军手里。"),
        line("军队能按令撤走，居民得先出城，找到有人保护的路，才可能走到宋境。"),
      ],
      actions:[
        light(["zhuo","qigou","dai","huan","shuo","ying","yun"]),
        focus("qigou","east-defeat","fort","岐沟关 · 东路作战失利","以今涿州西南一带约示",cue("岐沟关一带败给辽军",2100),"blocked"),
        route([["zhuo","qigou","xiong"]],"survivors","曹彬所部自东线南退",cue("东路向南退",5200),{traveler:"garrison"}),
        route([["sanggan","ying","yanmen","dai"]],"survivors","潘美、杨业退回代州",cue("也退回代州",10600),{traveler:"garrison"}),
        hint("东线退后，镜头回到代州、寰州及云应朔。",[112.85,39.53,3.1],cue("可北边还有四州居民",12900)),
        focus("dai","evacuation-order","letter","朝廷改命 · 护送居民南迁","西路军接应的对象是四州居民",cue("掩护他们迁往内地",18700)),
        claim("huan","army",cue("寰州又回到辽军手里",24900)),
        focus("huan","huan-retaken","fort","寰州 · 辽军重新占领","其余州民的撤离更急迫",cue("寰州又回到辽军手里",24900),"blocked"),
      ],
      people:[person("耶律斜轸","辽军将领","负责西面反攻，所部进入宋西路一度攻取的地区。")],
      sources:[biography,reign,chronicle,liaoAccount],
    }),
    frame({
      phase:"action",heading:"护民的计划没有采用，出战前只约好接应",
      when:"986年 · 西路军再出之前",area:"云州 · 朔州 · 代州 · 陈家谷",
      bounds:valleyRegion,physical_map:true,contextMap:null,view:field,places:valleyGuide,
      caption:"护民计划和陈家谷的路线均为示意",
      lead:"蓝虚线表示杨业提出的撤民方向。这套方案最终没有采用。",
      spoken:[
        line("杨业提出，先给云州守将送信，让云州百姓先走。等宋军到应州牵住辽军，再让朔州居民出城，由谷口的兵接应。这样可以避开辽军主力。"),
        line("王侁是监督这支宋军的官员。他要直接往雁门北面出兵，还拿杨业过去号称无敌来质问他。另一名监督军务的刘文裕也同意王侁。"),
        line("撤民的方案最终没用。杨业领兵出发前，另和潘美、王侁约定，若他退到陈家谷口，那里要有兵接应。"),
      ],
      actions:[
        light(["yun","shuo","ying","dai","yanmen"]),
        route([["shuo","valley","yanmen"],["yun","ying"]],"planned","护民原计划（未用）",cue("让云州百姓先走",3900),
          {until:"王侁是监督",untilAt:16500}),
        focus("shuo","protect","resident","提议 · 分批护送居民出城","箭头只示方案，史书没有逐户记录",cue("再让朔州居民出城",9700)),
        focus("dai","disagree","official","王侁主张直接北上","刘文裕赞成，护送方案未被采用",cue("他要直接往雁门北面出兵",18900),"blocked"),
        route([["dai","yanmen","northernPass"]],"army","奉命出兵 · 方向示意",cue("杨业领兵出发前",29800),
          {traveler:"garrison",travelMs:4800}),
        hint("杨业最后指向更西面的谷口，请他们在此留兵。",valleyView,cue("若他退到陈家谷口",33100)),
        light(["chenjia"],cue("若他退到陈家谷口",33100)),
        focus("chenjia","meeting-point","fort","约定接应 · 陈家谷口","潘美、王侁留兵等杨业转战回来",cue("那里要有兵接应",36600)),
      ],
      people:[person("王侁","西路监军","不采纳杨业避开辽军主力的建议，主张向雁门北面出兵。侁读深。"),
        person("刘文裕","随军监督官","在军议中赞成王侁。")],
      sources:[biography,chronicle],
    }),
    frame({
      phase:"action",heading:"两条线为什么没有在陈家谷会合？",
      when:"986年 · 接应军先离，败兵后到",area:"朔州以南 · 陈家谷约位",
      bounds:valleyRegion,physical_map:true,contextMap:null,view:valleyView,places:valleyGuide,
      caption:"按宋方记述示意 · 不给观望台和撤离小路定点",
      lead:"先看接应军离谷，再跟杨业从战场退回。两段路线分开显示。",
      spoken:[
        line("一开始，潘美和王侁确实把兵摆在谷口。他们从天没亮等到上午，还没有等到杨业退回来。"),
        line("据《宋史》，王侁让人登高察看，误以为辽军已经退走，想争战功，便带兵离开谷口。潘美没能制止，沿交河往西南移兵。"),
        line("后来听到杨业战败，潘美下令退走。到傍晚，杨业带着残部一路打，一路退回陈家谷，约好接应的人已经不在了。"),
      ],
      actions:[
        light(["chenjia","shuo"]),
        {type:"actor",place:"reliefLeft",symbol:"soldier",until:"带兵离开谷口",untilAt:13900},
        {type:"actor",place:"reliefRight",symbol:"soldier",until:"沿交河往西南移兵",untilAt:20200},
        focus("chenjia","waiting","fort","天未亮至上午 · 接应军在谷口","回撤的杨业尚未到达"),
        route([["chenjia","junction"]],"march","王侁先带兵离谷",cue("带兵离开谷口",13900),
          {traveler:"garrison",until:"潘美下令退走",untilAt:23500}),
        focus("chenjia","wang-leaves","official","王侁误判辽军退去","王侁先离，潘美没能制止",cue("误以为辽军已经退走",11300),"blocked"),
        route([["chenjia","returnSouth"]],"survivors","潘美沿交河向西南移兵",cue("沿交河往西南移兵",20200),{traveler:"garrison",travelMs:3100}),
        focus("returnSouth","pan-withdraws","official","闻败 · 潘美下令退兵","此时谷口已没有等待接应的兵",cue("潘美下令退走",24000),"blocked"),
        route([["shuo","valley","chenjia"]],"supply","杨业残部从朔州方向退回谷口",cue("一路退回陈家谷",29400),
          {traveler:"column",travelMs:3500}),
        focus("chenjia","no-relief","fort","傍晚 · 谷口无人接应","宋方记载：杨业到时，接应部队已经撤走",cue("接应的人已经不在了",33700),"blocked"),
      ],
      sources:[biography,chronicle,liaoAccount],
    }),
    frame({
      phase:"aftermath",heading:"杨业身边留下了谁？",
      when:"986年 · 陈家谷失援之后",area:"陈家谷一带 · 伤俘经过不定点",
      bounds:valleyRegion,physical_map:true,contextMap:null,view:valleyView,places:valleyGuide,
      caption:"《宋史》记陈家谷，《辽史》另记狼牙村 · 不合并为一地点",
      lead:"在谷口停住。史书留下少数姓名，多数士卒的名字已经找不到。",
      spoken:[
        line("《宋史》记，杨业身边还剩一百多人。他劝大家各自逃回去报信，说家里都有父母妻儿。众人不肯走。","resolution"),
        line("有名可查的一个是淄州刺史王贵。他的箭用完了，战死。杨业的儿子杨延玉也死在这一仗。别的士卒大多连名字也没留下。"),
        line("杨业重伤被俘。《宋史》写他三日不食而死。《辽史》也说他被俘后三日死，另把他被擒前的最后一段写在狼牙村。"),
      ],
      actions:[
        light(["chenjia"]),
        focus("chenjia","last-soldiers","soldier","史传记身边还有百余人","杨业劝他们各自回去报信"),
        {type:"evidence",place:"reliefLeft",symbol:"soldier",label:"王贵 · 矢尽战死",...cue("一个是淄州刺史王贵",11700),
          until:"杨业重伤被俘",untilAt:24400},
        {type:"evidence",place:"reliefRight",symbol:"soldier",label:"杨延玉 · 此役战死",...cue("杨业的儿子杨延玉",17400),
          until:"杨业重伤被俘",untilAt:24400},
        focus("chenjia","captured","person","杨业重伤被俘","宋辽记下不同的败退地名",cue("杨业重伤被俘",24400),"blocked"),
        focus("chenjia","three-days","tablet","被俘后三日死","绝食见《宋史》，《辽史》也记三日而死",cue("三日不食而死",27500)),
      ],
      people:[person("王贵","随杨业出战的淄州刺史","《宋史》记他矢尽而战死。"),
        person("杨延玉","杨业之子","《宋史》记他死于同一仗。")],
      sources:[biography,liaoAccount],
    }),
    frame({
      phase:"aftermath",heading:"朝廷追赠、乡里立祠，然后接到澶州",
      when:"986年以后 · 记忆与宋辽边地",area:"代县 · 开封 · 澶州",
      view:[112.96,38.8,2.9],places:[passes[0],valleyGuide[1],
        guide("shrine","杨忠武祠","现存祠位于代县鹿蹄涧村，反映后人如何纪念杨业与杨氏家族。",shrine)],
      caption:"后世纪念地点与宋代战场分别定位",
      lead:"扬名的将领有传、有祠。普通士卒和迁民的结局留下得少。",
      spoken:[
        line("战后，宋廷追赠杨业太尉。潘美被降官，王侁、刘文裕都被除名。至于准备迁走的居民，史书写到朝廷给部分迁民发米，各家走到了哪里，记得很少。","resolution"),
        line("今天代县鹿蹄涧村有杨忠武祠。杨业的儿子杨延昭后来仍在边地领兵。《杨家将》所写撞李陵碑，是后来小说和戏曲的演绎。","memory"),
        line("边地的战事没有就此停下。从雁门向东南，移到今天河南濮阳一带的澶州。十多年后，宋辽又在那儿相遇。","memory"),
      ],
      actions:[
        light(["dai","chenjia","bian"]),
        focus("bian","accountability","tablet","宋廷 · 追赠与处分","追赠杨业太尉，潘美降官，王侁、刘文裕除名",cue("宋廷追赠杨业太尉",1150)),
        focus("dai","civilians","resident","迁民 · 有部分获发米","史书多记处置命令，无法逐户追踪",cue("给部分迁民发米",13100)),
        light(["shrine"],cue("鹿蹄涧村有杨忠武祠",20000)),
        focus("shrine","shrine","stele","代县鹿蹄涧村 · 杨忠武祠","给后人留下可到访的纪念地",cue("鹿蹄涧村有杨忠武祠",20000)),
        hint("视线从代州移向东南，澶州在开封偏东北。",[114.30,36.7,2.8],cue("从雁门向东南",34900)),
        light(["chanzhou"],cue("河南濮阳一带的澶州",38600)),
        focus("chanzhou","chanzhou-next","fort","下一站 · 澶州","1004年宋辽在此交战，随后议和",cue("河南濮阳一带的澶州",38600)),
      ],
      people:[person("杨延昭","杨业之子、宋朝守边将领","父亲死后继续任职，后来曾领遂城丁壮守城。")],
      relatedStories:[{id:chanzhouId,label:"接读澶州与宋辽议和"}],
      sources:[biography,reign,shrine,novel],
    }),
  ];
}
