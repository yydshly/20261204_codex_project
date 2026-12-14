import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const liaodongRefugeesId="civilian-late-liaodong-refugees";
export const liaodongRefugeesTitle="辽沈失守后 · 渡海的人在哪里安家";

const history=["《明史》卷二五九 · 杨镐、袁应泰、毛文龙传","https://zh.wikisource.org/zh-hans/明史/卷259"];
const field=["《汉学研究》第20卷第1期 · 辽沈失守与东江镇概况","https://ccs.ncl.edu.tw/Chinese_studies_20_1/131-161.pdf#page=2"];
const gate=["《安东县志》卷一 · 镇江城即九连城","https://www.shidianguji.com/book/LGS10116584/chapter/1m3kklpxxuype"];
const uijuReport=["《光海君日记》卷一六七 · 义州府尹报告","https://sillok.history.go.kr/id/wob_11307026_001"];
const support=["《清史研究》· 镇江民众的接应及后金迁民","https://qsyj.ruc.edu.cn/EN/article/downloadArticleFile.do?attachType=PDF&id=2224#page=3"];
const liang=["《明熹宗实录》卷二十七 · 监军梁之垣奏报辽东形势","https://www.shidianguji.com/zh/book/LS0026/chapter/1k6tp4bopau56"];
const proposal=["《明熹宗实录》卷二十五 · 天启二年八月毛文龙奏疏","https://sillok.history.go.kr/mc/id/msilok_013_0250_0010_0010_0060_0100"];
const stipend=["《崇祯长编》附录 · 崇祯元年七月岛兵查饷","https://sillok.history.go.kr/mc/id/msilok_014_0040_0030_0070_0090_0010"];
const korea=["韩国学术文献索引 · 《1627—1637年朝鲜的辽民对策和讨伐论》","https://kci.go.kr/kciportal/landing/article.kci?arti_id=ART002875175"];
const joseonHistory=["《明史》卷三二〇 · 朝鲜传","https://zh.wikisource.org/zh-hant/明史_(四庫全書本)/卷320"];
const sea=["孔令伟考释《登津山宁四镇海图》· 皮岛与东江镇","https://www1.ihp.sinica.edu.tw/storage/publish2L/96-3-3%20%E5%AD%94%E4%BB%A4%E5%81%89.pdf#page=18"];
const islandPoint=["GeoNames / OpenStreetMap · Ka Island（椵岛）","https://mapcarta.com/16098518"];
const coastSource=["Natural Earth 1:10m Land v5.1.1 · 椵岛海岸线","https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/"];
const islandOutline=[
  [124.6913,39.5696],[124.6981,39.5629],[124.6956,39.5538],[124.6755,39.5385],[124.6616,39.5384],
  [124.6448,39.5477],[124.5959,39.5379],[124.5974,39.5446],[124.6309,39.5651],
];
const oldMap=["国立故宫博物院藏《登津山宁四镇海图》· 平图021455","https://catalog.digitalarchives.tw/item/00/12/8d/4a.html"];
const qin=["《明史》卷二七〇 · 秦良玉传","https://zh.wikisource.org/wiki/明史/卷270#秦良玉"];
const quote={
  text:"荷锄是民，受甲即兵。",
  by:"《崇祯长编》所录崇祯元年七月诏答",
};

const loc=(name,coords,source,description,side="right",precision="city")=>({...place(name,coords,source,description,side),precision});
const places={
  beijing:loc("京师 · 今北京",[116.398,39.916],history,"明朝京师和岛兵奏报送达地。","left"),
  shanhaiguan:loc("山海关 · 今秦皇岛山海关",[119.756,40.013],field,"由京师往辽西，出关的门户。","left"),
  hetuala:loc("赫图阿拉 · 今新宾永陵一带",[124.83,41.70],history,"后金建立初期的中心，按旧城一带标示。"),
  sarhu:loc("萨尔浒 · 今抚顺东面",[124.271,41.894],history,"1619年战事所涉范围较大；点标萨尔浒一带。","right","region"),
  shenyang:loc("沈阳 · 1621年失守",[123.454,41.795],history,"沈阳旧城一带，1621年先于辽阳失守。","left"),
  liaoyang:loc("辽阳 · 1621年失守",[123.182,41.274],history,"辽东重镇，按辽阳旧城标示。","left"),
  hunhe:loc("浑河 · 沈阳南面",[123.430,41.734],qin,"标沈阳南面浑河一带，援辽战斗的确切地点不在此指认。","left","region"),
  jinzhou:loc("金州 · 今大连金州旧城",[121.729,39.104],liang,"辽东南部。梁之垣转述当地军民相关情况，朱世仲本人行踪未详。","left"),
  coast:loc("辽东南岸 · 沿海一带",[123.55,39.88],field,"沿海军民渡海的方向起点，未记录各户登船处。","left","region"),
  zhenjiang:loc("辽东镇江 · 今丹东九连城",[124.445,40.199],gate,"标丹东东北九连城一带，与江对岸的义州相邻。","left","region"),
  yalu:loc("鸭绿江 · 朝鲜在东岸",[124.407,40.103],gate,"点标今丹东与新义州相望的江段，用来辨认两岸方向。","right","region"),
  uiju:loc("义州 · 鸭绿江对岸",[124.530,40.200],uijuReport,"朝鲜义州府尹是镇江事件的报告人，点标义州城区一带。"),
  pidao:loc("椵岛 · 又称皮岛",[124.644,39.554],islandPoint,"点取今天地图的椵岛。明代东江镇的主要据点之一，研究见孔令伟及馆藏海图。","right","site"),
  offshore:loc("黄海北部 · 航向示意",[122.27,38.72],sea,"为使海上方向可辨而取的转折坐标，并非史料记载的船只经停点。","left","region"),
  dengzhou:loc("登州 · 今山东蓬莱",[120.751,37.821],oldMap,"登州府城约位。奏疏提议家属渡海经登州，具体安置点未详。","left"),
  shizhu:loc("石砫 · 今重庆石柱一带",[108.114,30.006],qin,"秦良玉所领石砫宣抚司，以今石柱一带标示。","right","region"),
  ming1626:loc("明",[116.5,37.1],atlas,"1626年例供战事之后的方位参照。","left","region"),
  jin1626:loc("后金",[124.9,43.1],atlas,"1626年例，不能代替逐年疆界。","right","region"),
  joseon1622:loc("朝鲜",[127.3,38.65],atlas,"1622年例，供辨认鸭绿江东岸。","right","region"),
  ming1636:loc("明",[114.8,36.8],atlas,"1636年例供皮岛陷落之前的方位参照。","left","region"),
  qing1636:loc("清",[124.4,43.2],atlas,"1636年后金改国号为清，采用附近年例。","right","region"),
  joseon1636:loc("朝鲜",[127.3,38.65],atlas,"1636年例，朝鲜与清合攻皮岛发生于1637年。","right","region"),
};
const territory=(entries)=>({
  initialTerritories:entries.map(([key])=>key),
  contextMap:{replaceTerritories:true,territories:lateMingTerritories,principal:entries[0][0],references:
    entries.map(([place,name,color])=>({place,name,idleLabel:name,color}))},
});
const afterFall=territory([["ming1626","明","#b5694d"],["jin1626","后金","#866984"],["joseon1622","朝鲜","#6b8b83"]]);
const endOfIsland=territory([["ming1636","明","#b5694d"],["qing1636","清","#866984"],["joseon1636","朝鲜","#6b8b83"]]);
const art={src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
  roles:["general","official","resident","army"],caption:"按身份绘制的示意人物"};
const base={map:"qing-before",mapLayout:"liaodong-refugees",prioritizeCityLabels:true,characterArt:art};
const camera=(name,bounds,start,compactStart,locatorOverview)=>({
  regionalCamera:{id:liaodongRefugeesId+"-"+name,bounds,start,compactStart},locatorOverview,
});
const locality=(name,bounds,start,compactStart,locatorOverview,fullMapContext=afterFall)=>({
  ...camera(name,bounds,start,compactStart,locatorOverview),
  physical_map:true,contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext,
});
const position=camera("entry",[113.7,36.8,130.2,46.8],[122.1,41.77,1.08],[122.1,42.0,.92],"从京师出山海关，往东北到辽东");
const cities=camera("cities",[118.7,37.0,128.9,45.1],[123.25,41.1,1.02],[123.39,41.40,.91],"沈阳在北，辽阳在南");
const frontier=locality("frontier",[122.8,38.75,126.68,41.49],[124.63,40.37,1.02],[124.57,40.51,.91],"鸭绿江两岸 · 镇江、义州、椵岛");
const cost=locality("island",[124.02,39.0,125.39,40.27],[124.60,39.73,1.02],[124.61,39.79,.92],"椵岛在鸭绿江口东面");
const shipping=camera("shipping",[117.64,35.4,127.55,42.56],[122.35,39.30,1.03],[122.65,39.53,.9],"北岸海岛与山东登州隔海相望");
const compare=locality("muster",[121.1,37.7,127.8,42.2],[124.17,40.05,1.06],[124.14,40.27,.92],"皮岛与辽东沿海各岛");
const overviewEnd=camera("end",[117.9,36.1,129.21,44.8],[123.79,40.35,1.05],[123.91,40.61,.90],"辽东、山东沿海与朝鲜西海岸");
const transition=camera("next",[101.9,26.1,128.9,45.5],[115.6,36.85,.97],[115.65,37.67,.87],"从辽东转向西南 · 石砫即今石柱一带");

const pin=(cue,site,label,owner="ld-ming")=>({type:"city-control",cue,place:site,label,owner});
const stage=(cue,state,site="pidao")=>({type:"liaodong-refugees-visual",cue,state,place:site,locate:false});
const person=(cue,site,name,role,detail,until)=>character(cue,site,name,role,detail,until);
const route=(cue,nodes,direction,tone,traveler,until)=>({
  ...arrow(cue,nodes,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,
  travelMs:traveler==="boat"?5600:3500,travelerCount:traveler==="boat"?1:undefined,
});

export function liaodongRefugeesEpisode(){
  return episode(places,[
    {
      ...base,...position,map:"later-jin-established",
      phase:"opening",when:"1616—1619年 · 后金兴起与萨尔浒战败",area:"京师 / 山海关 / 赫图阿拉、萨尔浒",
      heading:"出山海关往东北，明朝碰到了谁",
      opening:"接徐光启篇末，往前看两年。先认明朝、后金、朝鲜的位置，再找萨尔浒。",
      caption:"底图取1619年例 · 战场以大范围地望标示",sites:["beijing","shanhaiguan","hetuala","sarhu"],
      spoken:[
        say("徐光启篇末，我们把时间拨回了辽沈失守那一年。先往前看一段，从京师往东，出了山海关，再向东北就是辽东。明朝在这里有沈阳、辽阳等重镇。东边隔着鸭绿江，是朝鲜。","context"),
        say("更往东北，努尔哈赤在赫图阿拉建立后金。一六一九年，杨镐统领的明军在萨尔浒一带败给后金。那是野战失利，沈阳、辽阳当时还在明军手里。接下来两年，战事才逼到两城。","action"),
      ],
      actions:[
        pin(null,"beijing","京师 · 明朝"),
        pin("出了山海关","shanhaiguan","山海关 · 辽西门户"),
        {...callout("再向东北就是辽东","从山海关向东北 → 辽东"),view:[122.1,41.83,1.09]},
        pin("有沈阳、辽阳等重镇","shenyang","沈阳 · 明守"),
        pin("有沈阳、辽阳等重镇","liaoyang","辽阳 · 明守"),
        pin("东边隔着鸭绿江","yalu","鸭绿江 · 东岸是朝鲜","ld-record"),
        pin("努尔哈赤在赫图阿拉","hetuala","赫图阿拉 · 后金早期中心","ld-jin"),
        pin("在萨尔浒一带败给后金","sarhu","萨尔浒一带 · 明军战败","ld-jin"),
      ],
      sources:[history,field],
    },
    {
      ...base,...cities,...afterFall,
      phase:"action",when:"1621年 · 沈阳、辽阳相继失守",area:"沈阳 / 辽阳",
      heading:"先失沈阳，再失辽阳",
      opening:"先后点出两城的变化，再寻找辽东人能去的方向。",
      caption:"疆域采用明、后金1626年例与朝鲜1622年例 · 城点按1621年先后变化",sites:["shenyang","liaoyang","coast"],
      spoken:[
        say("一六二一年，后金先攻下北面的沈阳。贺世贤等守将战死，赶来接应的明军也有许多人没能回来。后金军再往南，攻到辽阳。","context"),
        say("在辽阳，负有辽东防务的袁应泰把附近几路守军调来。城还是失守了，袁应泰死在城中。两座大城接连易手，沿海有人等着明军来接，也有人转往海岛。","action"),
      ],
      actions:[
        pin(null,"shenyang","沈阳 · 先失"),
        pin("后金先攻下北面的沈阳","shenyang","沈阳 · 后金攻取","ld-jin"),
        stage("赶来接应的明军","loss","shenyang"),
        pin("后金军再往南","liaoyang","辽阳 · 南面的重镇"),
        route("后金军再往南",["shenyang","liaoyang"],"沈阳向南 → 辽阳 · 进军方向","blocked","direction","在辽阳"),
        person("袁应泰把附近","liaoyang","袁应泰","official","明朝辽东经略","城还是失守了"),
        pin("城还是失守了","liaoyang","辽阳 · 后金攻取","ld-jin"),
        stage("袁应泰死在城中","twoCities","liaoyang"),
        pin("沿海有人等着","coast","辽东南岸 · 有人避难","ld-water"),
      ],
      sources:[history,field],
    },
    {
      ...base,...frontier,
      phase:"action",when:"1621年 · 镇江与江对岸的报告",area:"鸭绿江 / 辽东镇江 / 朝鲜义州",
      heading:"同在鸭绿江边，镇江有人接应，义州有人上报",
      opening:"辽东镇江在今天丹东九连城一带。隔江向东，看到记录这件事的义州。",
      caption:"镇江、义州按区域或城区标示 · 连线表示消息来源",sites:["zhenjiang","uiju"],
      spoken:[
        say("往东南来到鸭绿江边。这里的镇江，在今天丹东九连城一带。明将毛文龙到这里时，城里有一部分人接应。史料里能找到城中军官陈良策的名字，参与的百姓没有留下完整的名单。","context"),
        say("隔江看朝鲜这一边。义州府尹把镇江有人接应的事报给朝鲜朝廷，所以今天能从江对岸的一份记录再看这件事。明军没能长期守住镇江。后来，毛文龙把据点转到海上。","action"),
      ],
      actions:[
        pin(null,"zhenjiang","辽东镇江 · 丹东九连城"),
        person("明将毛文龙","zhenjiang","毛文龙","general","明将 · 到辽东镇江","城中军官陈良策"),
        person("城中军官陈良策","zhenjiang","陈良策","army","镇江城中军官 · 参与接应","隔江看朝鲜"),
        stage("城里有一部分人接应","gate","zhenjiang"),
        pin("义州府尹","uiju","义州 · 朝鲜府尹上报","ld-record"),
        stage("江对岸的一份记录","across","uiju"),
        stage("没能长期守住镇江","withdraw","zhenjiang"),
      ],
      sources:[gate,uijuReport,support,field],
    },
    {
      ...base,...shipping,...afterFall,
      phase:"action",when:"1621—1622年 · 有人退到沿海与海岛",area:"辽东南岸 / 鸭绿江口以东",
      heading:"岸上等不到接应，有人把海岛当落脚处",
      opening:"先看奏报里留下名字的辽民，再沿渡海方向找到皮岛。",
      caption:"渡海虚线示总体走向 · 各家启航点和到达岛屿未详",sites:["jinzhou","coast","pidao"],
      spoken:[
        say("沿海还有另一种选择。明朝监军梁之垣转述，辽民朱世仲等人说，金州一带有人盼明军登岸，来的船却少，迟迟没有大军。奏报只留下了片刻的等待，没接着写朱世仲一家的去向。","context"),
        say("有人已经渡海。看鸭绿江入海口东面，铁山半岛以南的这座小岛，朝鲜文献叫椵岛，明朝也叫皮岛。海上还有其他岛屿。毛文龙后来在这一带经营东江镇，皮岛是主要驻地。","action"),
      ],
      actions:[
        pin(null,"jinzhou","金州 · 辽民盼援"),
        person("辽民朱世仲","jinzhou","朱世仲","resident","辽民 · 奏报记录他的陈述","没接着写"),
        stage("金州一带有人盼明军登岸","waiting","jinzhou"),
        pin("有人已经渡海","coast","辽东南岸 · 渡海方向","ld-water"),
        stage("有人已经渡海","close"),
        route("有人已经渡海",["coast","pidao"],"辽东沿海向东南 → 海岛 · 避难方向","civilian","boat","毛文龙后来"),
        pin("明朝也叫皮岛","pidao","椵岛 · 又称皮岛","ld-water"),
        stage("皮岛是主要驻地","base"),
      ],
      sources:[liang,field,sea,islandPoint],
    },
    {
      ...base,...cost,
      phase:"action",when:"1622年前后 · 岛上的生计",area:"椵岛（皮岛）/ 鸭绿江口东面",
      heading:"上了岛，吃饭和当兵还是两本账",
      opening:"推近皮岛，把开地耕种和海运口粮画出来，朝鲜方面还记下了接济的压力。",
      caption:"椵岛轮廓据现代海岸数据 · 岛上农地、供粮为示意",sites:["pidao"],
      spoken:[
        say("把镜头推近皮岛。渡海的人要先找活路。有人在岛上开地耕种，有人被东江镇招作兵。岛上的吃用还靠外来接济，山东有海运粮，近处朝鲜也要供给。","context"),
        say("《光海君日记》的后注留下来自朝鲜的一面，说岛粮给当地带来压力。《明史》也记朝鲜方面说供粮难以为继，请明朝从山东运粮。每一船送来的米，关系到岛上人能不能继续住下去。","action"),
      ],
      actions:[
        {type:"landmark-outline",place:"pidao",coordinates:islandOutline},
        pin(null,"pidao","椵岛 · 东江镇皮岛","ld-water"),
        stage("有人在岛上开地耕种","farm"),
        stage("有人被东江镇招作兵","recruit"),
        stage("山东有海运粮","supply"),
        stage("岛粮给当地带来压力","burden"),
      ],
      sources:[sea,joseonHistory,uijuReport,coastSource],
    },
    {
      ...base,...shipping,...afterFall,
      phase:"action",when:"1622年 · 毛文龙的安置提案",area:"东江诸岛 / 山东登州",
      heading:"选壮丁入伍，家属要送到哪里",
      opening:"随奏疏把选兵和家属安置拆成两条线。由海岛一带向西南，隔海到登州。",
      caption:"虚线为奏疏所提方向 · 递交议处与落实安置分开",sites:["pidao","dengzhou"],
      spoken:[
        say("一六二二年，有人疑心渡海的辽民里有后金的眼线，想禁他们过海。毛文龙上奏替辽民辩护。他提议从辽民中选壮丁入伍，把他们的家属用船送过海，经登州再往远处安置。登州在海的西南面，是今天山东蓬莱一带。","context"),
        say("图上这条虚线，是毛文龙打算安排的方向。奏疏送交有关部门商议。哪些人上了哪条船，到了登州以后住哪一家，这份记录没有写下来。对要出海的家人来说，还得有人找船，也得有人在对岸接。","action"),
      ],
      actions:[
        pin(null,"pidao","东江海岛 · 以皮岛标位","ld-water"),
        stage("想禁他们过海","suspect"),
        person("毛文龙上奏","pidao","毛文龙","general","东江明将 · 提议安置家属","把他们的家属"),
        stage("从辽民中选壮丁入伍","family"),
        stage("把他们的家属用船送过海","close"),
        route("把他们的家属用船送过海",["pidao","offshore","dengzhou"],"向西南 → 登州 · 奏疏提案","planned","boat","奏疏送交"),
        pin("登州在海的西南面","dengzhou","登州 · 今蓬莱一带"),
        stage("奏疏送交有关部门商议","pending","dengzhou"),
      ],
      sources:[proposal,field,oldMap],
    },
    {
      ...base,...compare,
      phase:"resolution",when:"1628年 · 黄中色查饷",area:"皮岛及周边岛屿 / 明朝",
      heading:"下田是百姓，应役时又算不算兵",
      opening:"从皮岛的册子看毛文龙与管饷官争的范围，再读崇祯朝的答复。",
      caption:"只示意点验范围及兵民身份 · 原声出自《崇祯长编》",sites:["pidao"],quote,
      spoken:[
        say("到了崇祯元年，也就是一六二八年，管粮饷的官员黄中色来查兵员。要知道有多少人可以按兵领粮领饷。毛文龙在奏报里说，查到的是皮岛本岛，其他岛上以及出哨、下田的人，还没核实。","context"),
        say("崇祯的答复说，辽民避难聚到海岛，和内地常额招募的兵不尽相同。答复里有一句话。","action"),
        say(quote.text,"quote"),
        say("平时握着锄头耕地，领了甲又可应役。同一个人在不同时候，会有两种身份。账册该怎么数，关系到这些人能不能领到饷。","resolution"),
      ],
      actions:[
        pin(null,"pidao","皮岛 · 查兵员与粮饷","ld-record"),
        person("官员黄中色","pidao","黄中色","official","查核岛兵及粮饷","毛文龙在奏报里说"),
        stage("按兵领粮领饷","muster"),
        stage("查到的是皮岛本岛","register"),
        stage("其他岛上以及出哨、下田的人","elsewhere"),
        {...stage(quote.text,"quote"),cueKind:"quote",text:quote.text},
        stage("平时握着锄头耕地","twoRoles"),
      ],
      sources:[stipend,korea],
    },
    {
      ...base,...overviewEnd,...endOfIsland,
      phase:"aftermath",when:"1629—1637年 · 岛上的人还要再找去处",area:"山东登州 / 椵岛 / 朝鲜西岸",
      heading:"主将死后，避难的人仍没有安稳下来",
      opening:"从查饷之后继续讲到皮岛陷落。只能交代有记录的群体去向。",
      caption:"疆域采用1636年例参照 · 1637年岛上事件按史料标点",sites:["pidao","dengzhou"],
      spoken:[
        say("一六二九年，毛文龙被辽东经略袁崇焕处死。明朝撤走部分岛兵和辽民，东江镇后继的将领又起纷争。有辽民离开岛镇，往朝鲜内地另谋生路。","memory"),
        say("到一六三七年，后金已改国号为清。朝鲜向清议降之后，与清军一起攻下皮岛。此后有辽民被搜捕，遣交清朝。早年渡海求一处落脚的那些人，哪些又回到辽东，文书只能让我们看见一部分。","memory"),
      ],
      actions:[
        pin(null,"pidao","皮岛 · 东江镇","ld-water"),
        stage("毛文龙被辽东经略袁崇焕处死","change"),
        stage("明朝撤走部分岛兵和辽民","leaving"),
        pin("与清军一起攻下皮岛","pidao","皮岛 · 1637年失守","ld-jin"),
        stage("与清军一起攻下皮岛","fall"),
        stage("此后有辽民被搜捕","dispersed"),
      ],
      sources:[history,korea,field,atlas],
    },
    {
      ...base,...transition,...afterFall,
      phase:"aftermath",when:"回到1621年 · 下一篇秦良玉",area:"浑河 / 今重庆石柱",
      heading:"同在辽东战场，还有从石砫赶来的人",
      opening:"回到沈阳南面的浑河，再看西南石砫。两地之间只做篇间定位。",
      caption:"疆域用1622、1626年例参照 · 镜头方向不表示军队行军路线",sites:["hunhe","shizhu"],
      spoken:[
        say("下一个故事要回到沈阳失守那一年。那时，沈阳南面的浑河，还有从西南远道来援的人。地图往西南看，长江上游的石砫，也就是今天重庆石柱一带。派兵来援的是秦良玉，她的家人和士卒，就站在下一篇的开头。","memory"),
      ],
      actions:[
        pin("沈阳南面的浑河","hunhe","浑河 · 援辽战场一带","ld-record"),
        {...callout("地图往西南看","镜头向西南 → 石砫 · 今重庆石柱"),view:[111.0,34.35,1.03]},
        pin("长江上游的石砫","shizhu","石砫 · 秦良玉所领"),
      ],
      relatedStories:[link("emotion-horizon-qin-liangyu","秦良玉还得带兵")],
      sources:[qin,atlas],
    },
  ],{shortLabels:true,eraLabel:"明 · 万历至崇祯"});
}
