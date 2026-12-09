export const zhengXiaId = "emotion-middle-zheng-refugees";

const petition = ["郑侠《西塘集》卷一 · 进图奏疏、进呈经过与所见流民","https://zh.wikisource.org/zh-hans/西塘集_(四庫全書本)/卷1"];
const history = ["《宋史》卷三二一 · 郑侠传","https://zh.wikisource.org/zh-hans/宋史/卷321#郑侠"];
const cityStudy = ["孟凡人《北宋东京开封府城的形制布局》· 外城南墙与安上门推测位置","https://img.dpm.org.cn/Uploads/File/2019/11/25/u5ddbb7e042505.pdf#page=12"];
const debate = ["刘杰《〈流民图〉与“及时雨”——熙宁七年郑侠上书始末考》","https://ccj.pku.edu.cn/article/info?id=387890552"];
const painting = ["故宫博物院论文 · 遗失的风俗画：郑侠《流民图》","https://www.dpm.org.cn/Uploads/File/2020/05/13/u5ebbc5c10175d.pdf#page=7"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  song:place("",114.0,36.2),
  suzhou:place("苏州 · 范氏义庄",120.616,31.311),
  yangzhou:place("扬州",119.42,32.39),
  huaian:place("淮河与淮扬水路",119.15,33.51),
  sizhou:place("泗州 · 汴水入淮处",118.04,32.92),
  kaifeng:place("东京开封",114.35,34.80),
  northeast:place("开封东北 · 来向示意",116.15,36.12),
  outskirts:place("城外缺粮人家 · 示意",114.24,34.735),
  gate:place("安上门 · 宋外城南墙偏西",114.31,34.758),
  wallWest:place("",114.263,34.752),
  wallEast:place("",114.374,34.765),
  pavilion:place("阁门 · 奏报入口示意",114.355,34.810),
  registry:place("银台通进司 · 位置示意",114.378,34.822),
  court:place("宫城 · 宋神宗",114.346,34.822),
  prefecture:place("开封府 · 查办驿卒",114.337,34.798),
  granary:place("京城官仓 · 位置示意",114.380,34.803),
  temples:place("京城诸寺售粮 · 示意",114.368,34.782),
  southeast:place("往东南寻粮 · 去向示意",116.12,33.42),
  south:place("往南寻粮 · 去向示意",114.50,32.92),
  yingzhou:place("英州 · 今广东英德一带",113.405,24.187),
}};
const corridor = [111.8,28.6,123.7,38.3];
const fromSuzhou = [117.12,33.11,1.45];
const region = [111.0,31.35,119.2,38.2];
const city = [114.23,34.716,114.43,34.87];
const gateView = [114.33,34.759,1.36];
const courtView = [114.356,34.786,1.26];
const polity = {labelsOnly:true,replaceTerritories:true,references:[
  {place:"song",name:"北宋",shape:{year:1100,id:"Northern Song"},color:"#526d5a"},
]};

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (place,label,description,source=petition) =>
  ({place,label,title:scene.places[place].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:4000,...timing,...visual,
});

const capital = guide("kaifeng","开封","北宋东京，郑侠监门、上奏的地方。",history);
const gate = guide("gate","安上门","俗称戴楼门，位于外城南墙偏西。考古报告仅把具体门址列为推测。",cityStudy);
const registry = guide("registry","银台通进司","郑侠记韩维主持此处，把图和奏疏上呈。城内方位和递送线为流程示意。");
const granary = guide("granary","开仓售粮","郑侠追记京城数处寺院售粮，未列寺名。图中官仓、寺院点均代表一类地点。");
const hearing = [
  {name:"阁门",event:"首次递交未获受理"},
  {name:"银台司",event:"郑侠启用急递"},
  {name:"御前",event:"韩维转呈图疏"},
];
const response = [
  {name:"粮食",event:"京城开仓售粮"},
  {name:"征敛",event:"查减征收、暂缓催索"},
  {name:"去向",event:"令各路查报流散原因"},
];

function frame({phase,heading,when,area,lead,spoken,bounds=city,view=gateView,mapPlaces=[capital,gate],
  caption="开封城内点位示意",...visual}) {
  return {
    phase,scene,map:"kaifeng",heading,orientation:{when,area,eraLabel:"北宋"},spoken,caption,
    physical_map:true,contextMap:polity,regionalCamera:{id:zhengXiaId,bounds,start:view},
    mapGuide:{opening:lead,places:mapPlaces},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual,
  };
}

export function zhengXiaEpisode({afterDiQing=false}={}) {
  const fromEstate = frame({
      phase:"opening",heading:"从苏州回到开封，谁在城外找粮？",
      when:"1073—1074年 · 熙宁旱荒",area:"苏州 · 淮河 · 东京开封",
      bounds:corridor,view:fromSuzhou,caption:"苏州至开封 · 地图转场",
      mapPlaces:[guide("suzhou","苏州","前一篇的范氏义庄。水路线用于定位两座城市。"),capital],
      lead:"沿前一篇的水路从苏州向西北，看回北宋的都城。",
      spoken:[
        line("上一段在苏州。一家人遇上荒年，可以按义庄规矩求助。再往后二十多年，我们沿水路向西北看，回到东京开封。","context"),
        line("一千零七十三年秋冬，北方久不下雨。到了次年春，郑侠的奏疏说，蝗灾过后，麦苗已经枯焦，黍粟也误了播种。"),
        line("粮价又涨得快。该交的钱还在催，有人卖屋上的木料和瓦换钱。一些人带着老小离乡，想到南方找吃的。"),
      ],
      actions:[
        light(["suzhou","kaifeng"]),
        focus("suzhou","estate-handoff","house","苏州 · 范氏义庄","前一篇讲田租怎样发到各房"),
        route(["suzhou","yangzhou","huaian","sizhou","kaifeng"],"envoy","向西北回望东京开封",at("沿水路向西北",5500),{water:true}),
        steer("沿运河向西北，把视线移回东京开封。",[115.60,34.07,1.48],at("沿水路向西北",5500)),
        focus("kaifeng","capital-drought","stalk","东京周边 · 久旱、缺粮","奏疏记麦苗枯焦、播种耽搁",at("一千零七十三年秋冬",10900),"shire"),
        steer("欠收遇上米价上涨。郑侠还记下有人拆卖木瓦以应付催缴。",[114.84,34.50,2.2],at("粮价又涨得快",20500)),
      ],
      sources:[petition,history],
    });
  const afterCourt = frame({
    phase:"opening",heading:"还在汴京，城外有人找粮",
    when:"1073—1074年 · 熙宁旱荒",area:"东京开封及周边",
    bounds:region,view:[114.8,34.6,1.32],caption:"1074年 · 汴京与周边",
    mapPlaces:[capital],lead:"接上狄青篇末的汴京，把视线从朝廷移到城外来寻粮的人。",
    spoken:[
      line("上一段在汴京，朝廷让人取来狄青的画像。现在还在这座城。时间往后推几年，我们看一看城外为什么来了那么多找粮的人。","context"),
      ...fromEstate.spoken.slice(1),
    ],
    actions:[light(["kaifeng"]),...fromEstate.actions.slice(4)],
    sources:fromEstate.sources,
  });
  return [
    afterDiQing ? afterCourt : fromEstate,
    frame({
      phase:"action",heading:"逃荒的人从哪里来？",
      when:"1074年春 · 百姓经由开封逃荒",area:"开封东北来向 · 东京城外",
      bounds:region,view:[115.65,35.53,1.42],caption:"箭头表示来向 · 原籍未详",
      mapPlaces:[capital,guide("northeast","东北来向","《宋史》记东北来的流民相扶而行。图中箭头只表示来向。")],
      lead:"看从开封东北方向赶来的人，以及城外同样缺粮的住户。",
      spoken:[
        line("《宋史》写，从开封东北方向来的人在风沙里相互搀扶。郑侠说，有人推车，有人挑担，车上也只剩锅和破篮一类家什。"),
        line("郑侠问他们为什么走，有人说蝗旱接连不断，要到南边等庄稼成熟。城边也有人缺粮，买来麦麸和麻籽榨过油的渣，掺米煮成粥。"),
        line("他还记到有人挖草根，拾树上的果实。史料留下了这些人求口粮的办法，他们是哪一户、从哪个村来，许多无从查起。"),
      ],
      actions:[
        light(["kaifeng"]),
        route(["northeast","kaifeng"],"supply","从东北方向来到开封附近",at("从开封东北方向来的人",1100),{traveler:"refugees",travelMs:6200}),
        focus("northeast","origin","resident","东北来向 · 推车、挑担","许多人相扶而来，史料少记原籍",at("有人推车，有人挑担",6500)),
        steer("看东京城外。有的人经城南下，城边原有住户也在缺粮。",[114.70,34.94,2.0],at("城边也有人缺粮",17200)),
        focus("kaifeng","bran-porridge","bowl","开封城边 · 麦麸掺米煮粥","有人把麻渣、麦麸混进米里充饥",at("掺米煮成粥",20900)),
      ],
      people:[person("逃荒的百姓","经开封往南找粮的人","有人推车，有人挑担。《西塘集》记有扶老携幼的群体，少见个人姓名。")],
      sources:[petition,history],
    }),
    frame({
      phase:"action",heading:"安上门上的郑侠，把所见画了下来",
      when:"1074年春 · 郑侠监安上门",area:"开封外城南墙 · 安上门",
      mapPlaces:[gate,guide("outskirts","城外","奏疏写门外有人买麸、拆屋卖木瓦。点位只用来区别城门与城外。")],
      caption:"外城南墙示意 · 门址据考古推测",
      lead:"安上门又叫戴楼门，在宋东京外城南墙偏西。",
      spoken:[
        line("把地图推近。郑侠是福州福清人，中过进士，当时管开封外城的安上门。这座门又叫戴楼门，在外城南墙偏西。"),
        line("他在自己的奏疏里说，画的是自己在安上门每天见到的事。画里有买麦麸的人，也有拆卖梁柱和砖瓦、拿去还官钱的人。"),
        line("郑侠把画附进奏疏，请朝廷开仓救贫，也批评一些新法施行中催得太急。原画后来佚失，今天还能读到他随画递上的奏疏。"),
      ],
      actions:[
        {type:"route",paths:[["wallWest","gate","wallEast"]],tone:"geography",approximate:true,
          direction:"宋外城南墙 · 走向示意",...at("这座门又叫戴楼门",6600)},
        light(["gate"]),
        focus("gate","zheng-at-gate","official","安上门 · 郑侠在此监门","外城南墙偏西，具体门址据考古推测",at("当时管开封外城的安上门",4700)),
        light(["outskirts"],at("画里有买麦麸的人",13800),{symbol:"resident"}),
        focus("outskirts","from-life","bowl","城外 · 买麸、卖木瓦的人","《西塘集》留下郑侠所见和画中题材",at("画里有买麦麸的人",13800)),
        focus("gate","picture-with-petition","book","《流民图》随奏疏递呈","请求开仓赈济，并陈述催缴之苦",at("把画附进奏疏",22500)),
      ],
      people:[person("郑侠","进士、东京安上门监门官","写下每日所见，把画同奏疏一并投递。王安石早年曾赏识他。")],
      sources:[petition,history,cityStudy,painting],
    }),
    frame({
      phase:"action",heading:"阁门没收，画怎样到了御前？",
      when:"1074年 · 农历三月二十六日",area:"阁门 · 银台通进司 · 御前",
      view:courtView,caption:"宫门、递铺路径示意",
      mapPlaces:[gate,registry,guide("court","御前","《西塘集》记郑侠的图与奏疏到神宗手里，韩维转呈。")],
      lead:"先看挡住奏报的地方，再跟着急递走到银台通进司。",
      spoken:[
        line("他先把图和奏疏送到阁门，那里没有收下。农历三月二十六日，他把图疏当作机密急奏，擅自叫递铺走马递，也就是用马送急件。"),
        line("这一回，图疏送到了银台通进司。这是接收奏报的地方。郑侠自己记，主持此司的韩维把图和奏疏转呈，宋神宗才看到。"),
        line("经手的递铺士卒也被送到开封府受查。郑侠在事后记录里说，是自己擅用急递，士卒照令办差，后来获释。"),
      ],
      actions:[
        light(["gate","pavilion"]),
        {type:"person-chain",place:"registry",rows:hearing,active:0,...at("送到阁门",1700)},
        route(["gate","pavilion"],"dispatch","图疏送到阁门，未获受理",at("送到阁门",1700),
          {traveler:"letter",travelMs:2100,until:"擅自叫递铺走马递",untilAt:8700}),
        light(["registry"],at("擅自叫递铺走马递",8700)),
        route(["gate","registry"],"dispatch","马递 · 图疏送银台司",at("擅自叫递铺走马递",8700),{traveler:"rider",travelMs:5000}),
        {type:"person-chain",place:"registry",rows:hearing,active:1,...at("图疏送到了银台通进司",13200)},
        light(["court"],at("韩维把图和奏疏转呈",19700)),
        route(["registry","court"],"dispatch","韩维转呈御前",at("韩维把图和奏疏转呈",19700),{traveler:"letter",travelMs:3200}),
        {type:"person-chain",place:"registry",rows:hearing,active:2,...at("韩维把图和奏疏转呈",19700)},
        route(["registry","prefecture"],"planned","递铺士卒送开封府查问",at("送到开封府受查",25300),{traveler:"party",travelMs:2900}),
        steer("郑侠自认擅用急递。按他事后所记，经手的递铺士卒获释。",courtView,at("士卒照令办差，后来获释",30900)),
      ],
      people:[person("韩维","主持银台通进司的官员","据郑侠自述，韩维把图疏转呈，并把递铺士卒送交开封府查问。"),
        person("递铺士卒","负责传递急件的人","姓名未见。郑侠自述，自己出头发令，后来为他们辨明责任，士卒获释。")],
      sources:[petition,history],
    }),
    frame({
      phase:"action",heading:"朝廷回应了什么？",
      when:"1074年春 · 售粮、减征与查报",area:"宋廷 · 京城官仓 · 在京诸寺",
      view:courtView,caption:"售粮地点与路线示意",
      mapPlaces:[guide("court","御前","据《宋史》，神宗阅图后，命查市易、发常平仓并令诸路查流民原因。",history),granary],
      lead:"同一张地图上看两件事：官粮向城里走，查问发往各路。",
      spoken:[
        line("《宋史》说，神宗反复看画。朝廷命司农发常平仓，郑侠记有差官在京城的寺院售米，粮价一度回落。"),
        line("朝廷也命查减开封一些摊派和征收，暂缓追讨青苗、免役等欠项。各路还要报上来，为什么这么多人离乡。"),
        line("有些法令随后又继续施行。《宋史》把进图、朝廷处置和后来下雨连着写，今人研究对其中的先后和作用还有辨析。"),
      ],
      actions:[
        light(["court"]),
        focus("court","shenzong","official","宋神宗 · 阅图后命查办","《宋史》记朝廷下令处理粮价和征收"),
        {type:"focus-clear",...at("命司农发常平仓",4650)},
        light(["granary","temples"],at("命司农发常平仓",4650)),
        {type:"person-chain",place:"court",rows:response,active:0,...at("命司农发常平仓",4650)},
        route(["granary","temples"],"supply","开仓 · 在京诸寺售粮",at("在京城的寺院售米",7550),{traveler:"grain",travelMs:4600}),
        {type:"person-chain",place:"court",rows:response,active:1,...at("命查减开封一些摊派和征收",13100)},
        {type:"person-chain",place:"court",rows:response,active:2,...at("各路还要报上来",19900)},
        steer("减征、停催和开仓是有记载的处置。部分法令后来继续施行。",courtView,at("有些法令随后又继续施行",24500)),
      ],
      sources:[petition,history,debate],
    }),
    frame({
      phase:"aftermath",heading:"画里的人后来去了哪里？",
      when:"1074年春夏 · 经开封继续南行",area:"东京开封 · 南方与东南去向",
      bounds:region,view:[115.58,34.16,1.37],caption:"虚线只示方向 · 未见逐户去向",
      mapPlaces:[capital,guide("south","往南","郑侠自述有流民经过东京往南和东南寻粮，未逐户写下终点。"),
        guide("southeast","往东南","郑侠记有人在野外歇宿，采野菜充饥。这里只给大致方向。")],
      lead:"跟着史料能确认的方向走，到了据此无法追踪的地方停下。",
      spoken:[
        line("官仓开过，米价也一度降了。郑侠记下的另一些人，在春夏间经过开封又往南、往东南走，露宿野地，采野菜充饥。","resolution"),
        line("他记得有人说南边有庄稼可以等，也说地方回报把流离说得轻。可这批人沿哪条路走，后来谁领到粮、谁回到家，现存记录很少能逐户查清。"),
      ],
      actions:[
        light(["kaifeng"]),
        focus("kaifeng","beyond-capital","resident","经过开封 · 仍有人继续找粮","郑侠记有人往南、往东南走"),
        route(["kaifeng","south"],"supply","往南找粮 · 方向示意",at("往南、往东南走",8100),{traveler:"refugees",travelMs:5000}),
        route(["kaifeng","southeast"],"supply","往东南找粮 · 方向示意",at("往东南走",8600),{traveler:"refugees",travelMs:5600}),
        steer("虚线在这里停下。文献写了去向，没留下各户的结局。",[115.58,34.16,1.37],at("谁领到粮、谁回到家",17700)),
      ],
      sources:[petition,history],
    }),
    frame({
      phase:"aftermath",heading:"多年后，还能找到画里的什么？",
      when:"后续 · 郑侠被徙英州，奏疏留传",area:"开封 · 英州 · 再回开封",
      bounds:[108.0,21.0,122.0,39.2],view:[114.36,31.49,1.58],
      caption:"迁谪只示走向 · 卷轴是图标",
      mapPlaces:[capital,guide("yingzhou","英州","今广东英德一带。《宋史》记郑侠后来被迁置于此，地方有人送子弟从学并替他修屋。",history)],
      lead:"往南看郑侠的后半段，再回开封看留下来的文字。",
      spoken:[
        line("郑侠继续上书，后来被迁到岭南的英州，就是今天广东英德一带。《宋史》写，当地人送孩子来跟他读书，又替他盖了住处。","resolution"),
        line("《流民图》的北宋原画如今已经佚失。文集还留着奏疏。我们还能读到安上门外那碗掺了麦麸的粥，以及一路找粮的人。","memory"),
        line(afterDiQing ? "先把视线留在开封。同一时期，有另一位北宋官员也留下了一篇文字。下一站往东看，从密州的一夜说起。" :
          "先把视线留在开封。再过半个世纪，这座都城又会有一场大变，接下来要走南路的，是另一批人。","memory"),
      ],
      actions:[
        light(["kaifeng","yingzhou"]),
        route(["kaifeng","yingzhou"],"planned","郑侠后来被迁往英州",at("被迁到岭南的英州",3100),{traveler:"party",travelMs:5600}),
        focus("yingzhou","yingzhou","house","英州 · 当地人送子弟从学","有人为郑侠另盖屋子安置",at("当地人送孩子来跟他读书",9300)),
        steer("回到开封。留传下来的奏疏仍写得到安上门外的人。",[114.46,34.70,2.0],at("文集还留着奏疏",16500)),
        focus("kaifeng","surviving-record","book","开封 · 原画已佚，奏疏留存","卷轴图标表示文献留存",at("文集还留着奏疏",16500)),
      ],
      relatedStories:afterDiQing ? [{id:"emotion-v4-su-shi-wang-fu",label:"接着看 · 苏轼在密州悼念王弗"}] :
        [{id:"emotion-middle-fan-estate",label:"回读范氏义庄"}],
      sources:[history,petition,painting],
    }),
  ];
}
