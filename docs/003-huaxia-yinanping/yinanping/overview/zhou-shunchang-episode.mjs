import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const zhouShunchangId="emotion-treachery-late-ming";
export const zhouShunchangTitle="周顺昌被捕后 · 苏州有人凑路费";

const zhou=["《明史》卷二四五 · 周顺昌、朱祖文与苏州五人","https://zh.wikisource.org/wiki/明史/卷245"];
const wei=["《明史》卷三〇五 · 魏忠贤传","https://zh.wikisource.org/wiki/明史/卷305#魏忠賢"];
const epitaph=["张溥《五人墓碑记》","https://zh.wikisource.org/wiki/五人墓碑記"];
const local=["苏州市地方志办公室 · 周顺昌与苏州五人","https://dfzb.suzhou.gov.cn/dfzb/szdq/202103/0fdce6b7ad9c4b5a9775e4d713658712.shtml"];
const cemetery=["苏州市地方志办公室 · 山塘青山桥与五人墓","https://dfzb.suzhou.gov.cn/dfzb/szdq/202012/69ab70b5cd3b49adb61973b4329d63ed.shtml"];
const mingCampaign=["《明史》卷二七二 · 曹变蛟与松锦之战","https://zh.wikisource.org/zh-hans/明史/卷272"];
const qingCampaign=["《清史稿》卷二三七 · 洪承畴与松锦之战","https://zh.wikisource.org/zh-hans/清史稿/卷237#洪承疇"];
const wu=["《清史稿》卷四七四 · 吴三桂与山海关","https://zh.wikisource.org/wiki/清史稿/卷474#吳三桂"];
const shi=["《明史》卷二七四 · 史可法传","https://zh.wikisource.org/wiki/明史/卷274#史可法"];
const diary=["王秀楚《扬州十日记》传本","https://zh.wikisource.org/wiki/揚州十日記"];
const xiong=["《明史》卷二五九 · 熊廷弼传","https://zh.wikisource.org/wiki/明史/卷259"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({...place(name,coords,source,description,labelSide),precision});
const places={
  suzhou:loc("苏州府城 · 今苏州古城",[120.620,31.303],local,"吴县与长洲同在府城。逮捕、聚集和冲突取旧城范围示意。","right","region"),
  beijing:loc("京师 · 今北京",[116.398,39.916],zhou,"用明京师定位逮捕文书发出方向、周顺昌所入诏狱及朱祖文赴京。","left"),
  tomb:loc("山塘街五人墓 · 青山桥畔",[120.581,31.331],cemetery,"山塘街五人合葬处；与苏州府城约位不同。","left","site"),
  shanhaiguan:loc("山海关 · 今秦皇岛山海关区",[119.755,40.012],wu,"1644年吴三桂回守山海关，清军随后入关。"),
  ningyuan:loc("宁远 · 今兴城古城",[120.708,40.614],wu,"松锦之战后，吴三桂仍守宁远。","left"),
  songshan:loc("松山 · 今锦州南部松山一带",[121.145,41.012],mingCampaign,"战事节点取锦州南部松山地区，城址和营垒不在图上精确复原。","left","region"),
  jinzhou:loc("锦州 · 今锦州旧城",[121.128,41.117],mingCampaign,"明将祖大寿所守城；在松山以北。","left"),
  shengjing:loc("盛京 · 今沈阳旧城",[123.454,41.795],qingCampaign,"当时清朝的政治中心，洪承畴被俘后送往盛京。"),
  nanjing:loc("南京 · 南明弘光朝廷所在地",[118.794,32.050],shi,"北京易手后，弘光政权在南京建立。","left"),
  yangzhou:loc("扬州 · 今扬州旧城",[119.437,32.398],diary,"史可法守城和王秀楚一家避难的地点。只标城域，不指认藏身处。"),
  ming1626:loc("明",[111.0,34.1],atlas,"1626年例，标示天启年间明朝疆域的大致范围。","left","region"),
  jin1626:loc("后金",[125.1,43.9],atlas,"1626年例，标示天启年间后金活动范围。","right","region"),
  joseon1622:loc("朝鲜",[127.0,38.3],atlas,"1622年例，作辽东以东的区位参考。","right","region"),
  ming1636:loc("明",[112.2,35.6],atlas,"1636年例，作松锦战事之前的分布参照。","left","region"),
  qing1636:loc("清",[125.0,43.9],atlas,"清在盛京立国；本图用1636年例交代松锦战前格局。","right","region"),
  joseon1636:loc("朝鲜",[127.4,37.1],atlas,"1636年例，作区位参考。","right","region"),
};

const territory=entries=>({
  initialTerritories:entries.map(([place])=>place),
  contextMap:{replaceTerritories:true,territories:lateMingTerritories,principal:entries[0][0],
    references:entries.map(([place,name,color])=>({place,name,idleLabel:name,color}))},
});
const tianqi=territory([["ming1626","明","#b5694d"],["jin1626","后金","#866984"],["joseon1622","朝鲜","#6b8b83"]]);
const chongzhen=territory([["ming1636","明","#b5694d"],["qing1636","清","#866984"],["joseon1636","朝鲜","#6b8b83"]]);
const base={map:"qing-before",mapLayout:"zhou-shunchang",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"按身份绘制的示意人物"}};
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:zhouShunchangId+"-"+id,bounds,start,compactStart}});
const localLens=(id,bounds,start,compactStart,locatorOverview,fullMapContext=tianqi)=>({
  ...camera(id,bounds,start,compactStart),physical_map:true,
  contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext,
});
const south=camera("tianqi",[110.3,27.0,129.5,46.2],[119.8,36.7,.96],[120.1,37.2,.88]);
const suzhou=localLens("suzhou",[120.482,31.218,120.761,31.415],[120.626,31.336,.92],[120.630,31.352,.92],"苏州府城与西北的山塘街");
const corridor=camera("escort",[112.0,29.8,125.5,42.8],[119.25,36.36,.95],[119.70,36.57,.86]);
const capital=localLens("imperial-prison",[115.54,39.30,117.45,40.62],[116.45,40.0,1.0],[116.47,40.13,.90],"北京旧城 · 诏狱只标京师");
const coast=camera("songshan",[117.2,38.8,125.3,43.6],[121.13,41.53,.99],[121.55,41.61,.89]);
const gate=localLens("pass",[113.5,38.1,124.8,43.4],[119.5,41.05,.97],[119.87,41.17,.87],"北京、山海关与盛京",null);
const huai=localLens("yangzhou",[116.6,30.8,122.1,34.55],[119.17,32.87,1.01],[119.45,33.03,.92],"南京在西南，扬州在长江北岸",null);
const returnNorth=camera("next",[114.0,31.4,127.0,44.0],[119.9,38.2,.92],[120.0,38.5,.87]);

const pin=(cue,site,label,owner="zs-ming")=>({type:"city-control",cue,place:site,label,owner});
const art=(cue,state,site="suzhou",extra={})=>({type:"zhou-shunchang-visual",cue,state,place:site,locate:false,...extra});
const way=(cue,nodes,direction,tone="planned",traveler="party",until)=>({
  ...arrow(cue,nodes,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,
  travelMs:traveler==="letter"?3800:4800,
});

export function zhouShunchangEpisode(quote){
  return episode(places,[
    {
      ...base,...south,...tianqi,
      phase:"opening",when:"1626年 · 天启六年",area:"北京 / 苏州 / 辽东",
      heading:"把地图转回1626年，看京师和苏州",
      opening:"接秦良玉篇末，从川东转向江南，回到明朝天启年间。",
      caption:"明、后金取1626年例 · 朝鲜取1622年例",sites:["beijing","suzhou"],
      spoken:[
        say("上一回从秦良玉的冬衣回到天启年间。现在把地图转向东边的苏州。北面的北京是明朝京师，东北辽东已有后金。这一回的事，从京师往南，发生在江南的苏州城里。","context"),
        say("天启皇帝在位时，魏忠贤掌东厂。东厂是替皇帝巡查、侦缉的机构。这一时期，魏忠贤借它和依附他的官员排斥政敌。退居苏州的周顺昌，也被卷进了追查。","context"),
      ],
      actions:[
        pin(null,"suzhou","苏州 · 江南府城"),
        pin("北面的北京","beijing","北京 · 明朝京师"),
        {...callout("东北辽东已有后金","京师向东北看是辽东 · 后金"),view:[121.48,38.3,.98]},
        character("魏忠贤掌东厂","beijing","魏忠贤","official","天启年间掌东厂","退居苏州的周顺昌"),
        art("东厂是替皇帝","agency","beijing"),
        {...callout("退居苏州的周顺昌","镜头向南 · 回到苏州"),view:[119.8,34.7,1.03]},
      ],
      sources:[wei,zhou,atlas],
    },
    {
      ...base,...suzhou,
      phase:"action",when:"天启年间 · 周顺昌退居苏州",area:"苏州府城",
      heading:"周顺昌是谁，为什么被逮",
      opening:"从旧城认人。先交代他怎样帮乡里，再分辨告发与史传的判断。",
      caption:"逮捕地点只取苏州府城一带",sites:["suzhou"],
      spoken:[
        say("周顺昌是苏州吴县人，做过吏部官员，参与选任官员。回到苏州后，乡里有冤屈，或碰到关乎全郡的事，他常替人向官府陈说。","context"),
        say("后来，被押往京师的魏大中经过苏州，他出面送行，还当着差役的面痛斥魏忠贤。《明史》说，倪文焕和李实先后以贿赂等事告发他，并把这些指控记为诬告。朝廷派差役来苏州逮他。","action"),
      ],
      actions:[
        pin(null,"suzhou","苏州府城 · 旧城约位"),
        character(null,"suzhou","周顺昌","official","吴县人 · 曾任吏部官员","被押往京师的魏大中"),
        art("常替人向官府陈说","appeal"),
        character("魏大中经过苏州","suzhou","魏大中","official","被押经苏州 · 周顺昌送行","《明史》说"),
        art("他出面送行","farewell"),
        art("把这些指控记为诬告","charge"),
      ],
      sources:[zhou,local],
    },
    {
      ...base,...suzhou,
      phase:"action",when:"1626年 · 苏州请命与冲突",area:"苏州府城",
      heading:"有人凑盘缠，有人到场请命",
      opening:"送行、请命、冲突依次展示，街巷和站位为示意。",
      caption:"府城约位 · 古文《五人墓碑记》有不同年次",sites:["suzhou"],
      spoken:[
        say("张溥记载，同社的士人替周顺昌鸣冤，还凑了钱，送他在路上用。乡人陆续赶来。按《明史》，文震亨等几个人去见巡抚和巡按，请他们把民情报给朝廷。","action"),
        say("来抓人的差役斥骂百姓，把锁具扔在地上。人群冲上去，发生了冲突。府县官员出面劝解，人群才散开。周顺昌自己到了官府。巡抚毛一鹭随后把冲突报到朝廷。","action"),
      ],
      actions:[
        pin(null,"suzhou","苏州 · 送行与请命"),
        art("还凑了钱","coins"),
        character("文震亨等几个人","suzhou","文震亨等","resident","求将民情报往京师","来抓人的差役"),
        art("请他们把民情报给朝廷","crowd"),
        art("发生了冲突","dispersed"),
        art("把冲突报到朝廷","report"),
      ],
      sources:[zhou,epitaph],
    },
    {
      ...base,...corridor,...tianqi,
      phase:"action",when:"1626年 · 周顺昌被押往京师",area:"苏州 / 北京",
      heading:"同是北上，一人被押，一人去照料",
      opening:"用两条先后出现的线路区分羁押和照料；路线均为方向示意。",
      caption:"苏州、京师为可定位节点 · 不复原中途行程",sites:["suzhou","beijing"],
      spoken:[
        say("周顺昌被押离苏州，向北送到北京。张溥写过市民凑盘缠。《明史》还记下另一个人，吴中的生员朱祖文，也就是在地方官学有学籍的读书人。","context"),
        say("朱祖文到京师，设法给关在狱里的周顺昌送粥、送汤药。官府催缴所谓赃款，他还四处借钱。史传记下了他照料的是谁，没记这几样东西具体由谁递进牢里。","action"),
      ],
      actions:[
        pin(null,"suzhou","苏州 · 北上起点"),
        way("向北送到北京",["suzhou","beijing"],"押送向北 · 苏州 → 京师","retreat","escort","朱祖文到京师"),
        pin("向北送到北京","beijing","北京 · 诏狱","zs-custody"),
        character("吴中的生员朱祖文","suzhou","朱祖文","resident","吴中生员 · 随后赴京","朱祖文到京师"),
        way("朱祖文到京师",["suzhou","beijing"],"赴京照料 · 方向示意","planned","party"),
        {...callout("关在狱里的周顺昌","路线走完后看北端 · 北京诏狱所在的京师"),view:[117.55,41.55,1.22]},
        art("送粥、送汤药","porridge","beijing",{locate:true}),
        art("他还四处借钱","borrow","beijing",{locate:true}),
      ],
      sources:[zhou,epitaph],
    },
    {
      ...base,...capital,
      phase:"action",when:"1626—1627年 · 京师",area:"北京旧城",
      heading:"周顺昌没回来，家人后来进京申冤",
      opening:"舞台只展示史载人物去向和上疏，诏狱及递送地点不详。",
      caption:"诏狱按京师范围定位 · 供词和指控不当作定论",sites:["beijing"],
      spoken:[
        say("周顺昌在北京下了诏狱。按《明史》，许显纯审讯时施以酷刑，周顺昌在天启六年六月死在狱中。后来灵柩送回苏州，朱祖文哀痛发病，也去世了。","action"),
        say("次年，崇祯即位。周顺昌获追赠，后来获谥忠介。他的大儿子周茂兰赴京上疏，为父亲申诉，还请求让后人能够在祠堂里祭念。朝廷准了他的请求。","memory"),
      ],
      actions:[
        pin(null,"beijing","北京 · 诏狱所在的京师","zs-custody"),
        character("许显纯审讯时","beijing","许显纯","official","主持审讯","死在狱中"),
        art("死在狱中","prison","beijing"),
        art("朱祖文哀痛发病","zhuDeath","beijing"),
        character("周茂兰赴京上疏","beijing","周茂兰","resident","周顺昌长子 · 上疏申冤"),
        art("为父亲申诉","rehab","beijing"),
      ],
      sources:[zhou,wei],
    },
    {
      ...base,...suzhou,map:"today",fullMapContext:null,
      phase:"aftermath",when:"1626年后 · 从碑记到今天",area:"苏州古城 / 山塘街",
      heading:"山塘街的墓，留下五个人的姓名",
      opening:"由案发所在的府城转到今山塘街。碑文保留名字，也有作者自己的判断。",
      caption:"五人墓标现代寻迹点 · 碑上年代与史传分开",sites:["suzhou","tomb"],
      spoken:[
        say("回苏州看这场冲突的另一端。颜佩韦、杨念如、马杰、沈扬和周文元五人被处死。周文元是周顺昌的车夫，其余四人是市民。后来地方人士请用魏忠贤废祠旧址，把五人合葬。","memory"),
        say("今天在苏州城西北的山塘街，仍能找到五人墓。张溥把他们的名字写进《五人墓碑记》。这篇碑文的通行本写丁卯年，相当于一六二七年。《明史》和地方志把周顺昌案记在一六二六年。这段时间线依后两者。张溥写立碑的用意时说，","memory"),
        say(quote.text,"quote"),
      ],
      quote,
      actions:[
        pin(null,"suzhou","苏州府城 · 请命与冲突"),
        character("周文元是周顺昌的车夫","suzhou","周文元","resident","车夫 · 五人之一","后来地方人士"),
        art("颜佩韦、杨念如","names"),
        pin("山塘街，仍能找到","tomb","山塘街 · 五人墓","zs-memory"),
        {...callout("城西北的山塘街","从府城向西北 · 山塘街五人墓"),view:[120.582,31.365,1.12]},
        art("把五人合葬","burial","tomb"),
        art("通行本写丁卯年","dates","tomb"),
        art(quote.text,"inscription","tomb",{cueKind:"quote",text:quote.text}),
      ],
      sources:[zhou,epitaph,local,cemetery],
      relatedStories:[link("civilian-ming-suzhou-five","单读苏州五人的故事")],
    },
    {
      ...base,...coast,...chongzhen,map:"qing-established",
      phase:"action",when:"1641—1642年 · 松锦之战",area:"宁远 / 松山 / 锦州 / 盛京",
      heading:"十多年后，松山城里的人没等到援军",
      opening:"从天启跳到崇祯年间。由苏州党狱转到另一段已相隔十多年的明清战事。",
      caption:"疆域取1636年例 · 松山城按锦州南部约位",sites:["ningyuan","songshan","jinzhou","shengjing"],
      spoken:[
        say("现在把年份往后拨十多年，地图转到辽西海边。北京还是明朝京师，原来的后金已改国号为清。明将洪承畴调兵去解锦州之围，从宁远方向向北进到松山。松山在锦州南面。","context"),
        say("清军截断粮道，明军有的往南退，有的进松山城固守。守了约半年，援军没到。城破后，辽东巡抚邱民仰、总兵曹变蛟等遇害，洪承畴被押向盛京，随后降清。吴三桂则在此前败退后回守宁远。","action"),
      ],
      actions:[
        pin("从宁远方向","ningyuan","宁远 · 明军所从方向"),
        way("向北进到松山",["ningyuan","songshan"],"明军向北 · 宁远 → 松山","army","column","清军截断粮道"),
        pin("松山在锦州南面","jinzhou","锦州 · 被围"),
        pin("向北进到松山","songshan","松山 · 明军入守"),
        art("清军截断粮道","cut","songshan"),
        art("援军没到","wait","songshan"),
        pin("城破后","songshan","松山 · 1642年失守","zs-custody"),
        character("总兵曹变蛟等遇害","songshan","曹变蛟","general","松山守将 · 城破遇害","洪承畴被押"),
        way("洪承畴被押向盛京",["songshan","shengjing"],"被俘后押往盛京 · 大致方向","retreat","party","吴三桂则"),
        pin("洪承畴被押向盛京","shengjing","盛京 · 洪承畴被押至此","zs-qing"),
        way("回守宁远",["songshan","ningyuan"],"各部退却方向 · 回看宁远","retreat","column"),
      ],
      sources:[mingCampaign,qingCampaign,wu,atlas],
    },
    {
      ...base,...gate,map:"qing-entry",
      phase:"resolution",when:"1644年 · 北京和山海关",area:"宁远 / 山海关 / 北京",
      heading:"北京易手，吴三桂回守山海关",
      opening:"把明、大顺与清在北京的先后次序标在同一点上。",
      caption:"城点表示归属发生变化 · 箭头只表示行进方向",sites:["ningyuan","shanhaiguan","beijing"],
      spoken:[
        say("再过两年，朝廷调守宁远的吴三桂入关救援。这支兵往西走时，李自成的大顺军已经进了北京。吴三桂折返守山海关，派人向关外的多尔衮求援，随后归附清廷。","action"),
        say("北京这个点接着再换一次颜色。清军从山海关向西入关，后来接掌北京。与此同时，南京建立了南明的弘光朝廷。把镜头移到长江边，最后看一看扬州。","resolution"),
      ],
      actions:[
        pin(null,"beijing","北京 · 明都"),
        pin("调守宁远","ningyuan","宁远 · 吴三桂驻地"),
        way("这支兵往西走",["ningyuan","shanhaiguan"],"宁远入关 · 由东北向西南","army","column","李自成的大顺军"),
        pin("大顺军已经进了北京","beijing","北京 · 大顺接手","zs-shun"),
        art("大顺军已经进了北京","shun","beijing"),
        character("吴三桂折返守山海关","shanhaiguan","吴三桂","general","明将 · 回守后向清方求援","清军从山海关"),
        pin("吴三桂折返守山海关","shanhaiguan","山海关 · 吴三桂回守"),
        art("派人向关外的多尔衮求援","ask","shanhaiguan"),
        way("清军从山海关向西",["shanhaiguan","beijing"],"清军入关 · 山海关 → 北京","army","column"),
        pin("后来接掌北京","beijing","北京 · 清接掌","zs-qing"),
        art("后来接掌北京","qing","beijing"),
      ],
      sources:[wu,shi],
    },
    {
      ...base,...huai,map:"qing-south",
      phase:"aftermath",when:"1645年 · 扬州失守",area:"南京 / 扬州",
      heading:"城里等不到援军，一家人先找地方躲",
      opening:"先辨方向，再从史可法传转到王秀楚传本写的一家人的经历。",
      caption:"仅标两座城 · 不标军民在城内的具体去向",sites:["nanjing","yangzhou"],
      spoken:[
        say("长江边的南京是弘光朝廷所在。朝南京的东北一看，扬州在长江北面。清军从北方来，史可法回到扬州，把求援文书发往各镇。援军没赶到，清军攻入扬州，史可法遇害。","action"),
        say("城破后，传本《扬州十日记》里，王秀楚写到他和妻儿找地方躲避。这家人曾在草间避险，后来他和妻子救护受伤的兄长。这是传本里留下一家人的经历，图上只标他们所在的扬州城。","memory"),
      ],
      actions:[
        pin(null,"nanjing","南京 · 南明弘光朝廷","zs-ming"),
        pin("扬州在长江北面","yangzhou","扬州 · 长江北岸"),
        character("史可法回到扬州","yangzhou","史可法","official","南明督师 · 回守扬州","清军攻入扬州"),
        art("把求援文书发往各镇","aid","yangzhou"),
        pin("清军攻入扬州","yangzhou","扬州 · 1645年失守","zs-qing"),
        character("王秀楚写到他和妻儿","yangzhou","王秀楚一家","resident","《扬州十日记》传本所述"),
        art("他和妻儿找地方躲避","family","yangzhou"),
      ],
      sources:[shi,diary],
      relatedStories:[link("city-yangzhou","细读扬州守城与失守")],
    },
    {
      ...base,...returnNorth,...tianqi,
      phase:"aftermath",when:"回到天启年间 · 下一篇",area:"苏州 / 北京 / 辽东",
      heading:"回到天启年间，去看熊廷弼的案子",
      opening:"回到与周顺昌案相近的年代，另看一位曾经主持辽东防务的人。",
      caption:"时间倒拨 · 1626年例供方位参照",sites:["suzhou","beijing","shanhaiguan"],
      spoken:[
        say("这些事跨了近二十年。再把时间拨回天启年间，从苏州转向京师和东北边防。下一篇看熊廷弼，他曾主持辽东防务，也在天启年间被朝廷处死。他的家人后来等到什么，我们接着看。","memory"),
      ],
      actions:[
        pin(null,"suzhou","苏州 · 周顺昌案"),
        {...callout("从苏州转向京师","时间倒拨 · 沿苏州向北看京师和辽东"),view:[119.51,38.53,1.03]},
        pin("从苏州转向京师","beijing","北京 · 下一篇熊廷弼案"),
        pin("东北边防","shanhaiguan","山海关 · 通往辽东"),
      ],
      relatedStories:[link("emotion-v4-xiong-tingbi","熊廷弼与等待收葬的人")],
      sources:[zhou,xiong,atlas],
    },
  ],{shortLabels:true,eraLabel:"明 · 天启至明清之际"});
}
