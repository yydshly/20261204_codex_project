import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const luXiangshengId="emotion-hero-lu-xiangsheng";
export const luXiangshengTitle="卢象升 · 鸡泽有兵，贾庄没等到";

const ming=["《明史》卷二六一 · 卢象升传","https://zh.wikisource.org/wiki/明史/卷261#盧象昇"];
const chronicle=["《明史》卷二四 · 崇祯十一年、十二年","https://zh.wikisource.org/wiki/明史/卷24#崇禎十一年"];
const draft=["王鸿绪《明史稿》卷二四四 · 卢象升传","https://www.shidianguji.com/book/NA03560/chapter/1m8rac5ipkmjs"];
const outlines=["《御定资治通鉴纲目三编》· 巨鹿贾庄、蒿水桥","https://zh.wikisource.org/zh-hans/御定資治通鑑綱目三編_(四庫全書本)/全覽2"];
const qingCampaign=["王戎笙主编《清代简史》· 崇德三年两军入塞","https://ivantsoi.myds.me/web/schoolebook/pdf/010010.pdf#page=16"];
const wall=["北京市人民政府 · 密云墙子路关","https://www.beijing.gov.cn/tsbj/sxym/202207/t20220726_2779403.html"];
const greenPass=["《大清一统志》· 迁安白羊青山口关","https://upload.wikimedia.org/wikipedia/commons/4/40/NLC892-411999027966-2242_大清一統志_第5冊.pdf#page=73"];
const shrine=["无锡博物院《无锡文博》· 宜兴卢忠肃公祠","https://www.wxmuseum.cn/StaticFile/pdfviewer/PDF/201502.pdf#page=84"];
const wuyouxing=["苏州市地方志办公室 · 吴有性与《温疫论》","https://dfzb.suzhou.gov.cn/dfzb/szdq/202208/093bc3836fb9477e881225487ecc6ca1.shtml"];

const places={
  julu:place("巨鹿 · 今河北邢台一带",[115.04,37.22],outlines,"接宋应星篇末，为贾庄和蒿水桥提供县城参照。","right"),
  beijing:place("北京 · 明朝京师",[116.397,39.911],chronicle,"清军入塞后京师戒严。卢象升入援，在武英殿答问。","left"),
  shanhai:place("山海关 · 东面的参照",[119.755,40.013],qingCampaign,"位于两处入塞关口的东面。","right"),
  shenyang:place("盛京 · 今沈阳",[123.454,41.795],qingCampaign,"清朝都城，两军出征的大背景。","right"),
  qiangzi:place("墙子岭 · 密云墙子路",[117.219,40.423],wall,"密云与兴隆交界关口，取今墙子路村一带。","left"),
  qingshan:place("青山口 · 今迁西青山关",[118.52,40.40],greenPass,"按历史关隘与今青山口村一带定位。","right"),
  tongzhou:place("通州 · 京师以东",[116.66,39.90],qingCampaign,"清军会合区域。两条线只连史载关口与会合方向。","left"),
  xuanfu:place("宣府 · 今张家口宣化",[115.045,40.61],ming,"宣府镇地域参照，曾属卢象升所督军务。","left"),
  datong:place("大同 · 今山西大同",[113.30,40.08],ming,"明军大同镇的参照。王朴为大同总兵。","left"),
  taiyuan:place("山西镇 · 太原参照",[112.55,37.87],ming,"标山西镇地域以辨方位，不作为虎大威出发营址。","left"),
  ningyuan:place("宁远 · 今辽宁兴城",[120.7075,40.6208],ming,"与山海关定位关宁一带，具体部队行线未详。","right"),
  zhuozhou:place("涿州 · 北京西南",[115.97,39.49],ming,"卢象升由涿州一带南向保定。","right"),
  baoding:place("保定",[115.49,38.86],ming,"卢象升进据保定，派诸将分路迎敌。","left"),
  qingdu:place("庆都 · 今望都",[115.15,38.71],ming,"保定西南。《明史》记卢部曾在庆都交战。","right"),
  jiazhuang:place("贾庄 · 巨鹿县南一带",[115.047,37.174],outlines,"古籍只到县南一带，战地与驻营点都作区域约位。","right"),
  jize:place("鸡泽 · 高起潜驻军一带",[114.885,36.916],ming,"取今鸡泽县城一带作方位参照，高起潜具体营址未详。","left"),
  shunde:place("顺德府 · 今河北邢台",[114.50,37.07],draft,"顺德知府于颖上报死讯，在地图上标府城。","left"),
  yixing:place("宜兴 · 东珠巷卢忠肃公祠",[119.82,31.36],shrine,"今宜城东珠巷东端一带。现存展陈和南明奉祀分开介绍。","left"),
  suzhou:place("苏州 · 下一篇",[120.62,31.30],wuyouxing,"以苏州串起明末吴有性与《温疫论》。","right"),
  ming1636:place("明",[113.1,35.65],atlas,"使用1636年的疆域年例，清军进入的地方另用箭头标示。","left"),
  qing1636:place("清（原后金）",[124.5,43.2],atlas,"皇太极于1636年改国号为清，都城在盛京。","right"),
  joseon1636:place("朝鲜",[127.7,38.05],atlas,"同时期相邻政权，用于全局定位。","right"),
};

const polityIds=["ming1636","qing1636","joseon1636"];
const political={initialTerritories:polityIds,contextMap:{
  replaceTerritories:true,territories:lateMingTerritories,principal:"ming1636",
  references:polityIds.map((key,index)=>({place:key,name:places[key].name,idleLabel:places[key].name,color:["#b5694d","#866984","#6b8b83"][index]})),
}};
const base={
  map:"qing-before",physical_map:true,mapLayout:"lu-xiangsheng",prioritizeCityLabels:true,...political,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"},
};
const camera=(key,bounds,start,compactStart)=>({regionalCamera:{id:luXiangshengId+"-"+key,bounds,start,compactStart}});
const north=camera("north",[108,32.2,129.5,45.8],[117.8,39.56,1.01],[118.1,39.7,.90]);
const passes=camera("passes",[114.75,38.6,121.45,42.0],[117.6,40.14,1.10],[117.55,40.18,.94]);
const plain=camera("plain",[112.3,35.9,119.7,41.2],[115.6,38.50,1.04],[115.77,38.67,.92]);
const camps={
  ...camera("camps",[114.34,36.64,115.52,37.60],[114.92,37.16,1.13],[114.95,37.19,.99]),
  initialTerritories:[],contextMap:{replaceTerritories:true,references:[],locatorOverview:"河北南部 · 巨鹿与鸡泽"},
  fullMapContext:political,
};
const mark=(cue,place,label,owner="lu-ming")=>({type:"city-control",cue,place,label,owner});
const pan=(cue,guidance,view)=>({...callout(cue,guidance),view});
const art=(cue,state,place,props={})=>({type:"lu-xiangsheng-visual",state,place,cue,locate:false,...props});
const march=(cue,path,label,tone="planned",traveler="party",until)=>({
  ...arrow(cue,path,label,tone,traveler,until),compact:true,directionOverall:true,priorityLabel:true,travelMs:3700,
});
const who=(cue,place,name,role,detail,until)=>character(cue,place,name,role,detail,until);
const frontier="明与清取1636年疆域年例 · 箭头示行军方向";
const twoCamps="贾庄、蒿水桥和鸡泽军营均取区域约位";

export function luXiangshengEpisode(quote){
  return episode(places,[
    {
      ...base,...north,phase:"opening",when:"1638年秋 · 崇祯十一年",area:"巨鹿 / 北京 / 盛京",
      heading:"从巨鹿往北看，清军越过的是哪段长城",
      opening:"先找巨鹿和京师，再看盛京与长城。下一幕推近两个入口。",
      caption:frontier,sites:["julu","beijing","shanhai","shenyang"],
      spoken:[
        say("宋应星那篇收尾时，地图从江西移到了巨鹿。现在从巨鹿往北看，是明朝的京师北京。出了关往东北，盛京，也就是今天的沈阳，是清朝的都城。","context"),
        say("宁远篇里，明朝和后金曾隔着辽西走廊相守。到一六三八年，后金已经改国号为清。这一次，清军从山海关以西的长城关口突入。京师戒严，管宣府、大同和山西一带军务的卢象升，奉诏带兵进京救援。","context"),
      ],
      actions:[
        mark(null,"julu","巨鹿 · 上一篇所指"),
        mark("明朝的京师北京","beijing","北京 · 明朝京师"),
        mark("盛京，也就是","shenyang","盛京 · 今沈阳","lu-qing"),
        mark("山海关以西","shanhai","山海关 · 东面参照"),
        pan("长城关口突入","京师东北两处入口，都在山海关西面",[118.25,40.15,1.55]),
        who("卢象升","beijing","卢象升","general","宣大、山西总督，奉诏入援"),
      ],
      sources:[ming,chronicle,qingCampaign,atlas],
    },
    {
      ...base,...passes,phase:"action",when:"1638年秋 · 清军分路入塞",area:"墙子岭 / 青山口 / 通州",
      heading:"两处长城关口先后告破，清军进到通州一带",
      opening:"用同一张地图从西到东认两个关口，先看越墙，再看往哪儿走。",
      caption:"关口取今地参照 · 入塞箭头不复原古道",sites:["qiangzi","qingshan","tongzhou","beijing"],
      spoken:[
        say("一支由岳托率领，从密云东侧的墙子岭进来。明朝守这一带的总督吴阿衡战死。另一支由多尔衮率领，从今天河北迁西一带的青山口越过长城。"),
        say("两路随后向通州一带会合。图上只连史书记下的关口和方向。清军继续往南，战事越过京郊，进到今天河北中南部。"),
      ],
      actions:[
        mark(null,"beijing","北京 · 明朝京师"),
        mark("墙子岭进来","qiangzi","墙子岭 · 岳托入塞","lu-qing"),
        who("岳托率领","qiangzi","岳托","general","率右路经墙子岭入塞","明朝守这一带"),
        art("吴阿衡战死","wall","qiangzi"),
        mark("青山口越过长城","qingshan","青山口 · 多尔衮入塞","lu-qing"),
        who("多尔衮率领","qingshan","多尔衮","general","率左路由青山口入塞","两路随后"),
        mark("向通州一带会合","tongzhou","通州一带 · 两路会合","lu-qing"),
        march("两路随后",["qiangzi","tongzhou"],"墙子岭 → 通州一带","advance","rider"),
        march("两路随后",["qingshan","tongzhou"],"青山口 → 通州一带","advance","rider"),
        art("图上只连","close","tongzhou"),
        mark("清军继续往南","zhuozhou","涿州 · 清军南下方向","lu-qing"),
        march("清军继续往南",["tongzhou","zhuozhou"],"通州一带 → 涿州方向","advance","rider"),
        pan("清军继续往南","进军方向由京郊向河北平原南移",[117.17,39.43,1.16]),
      ],
      sources:[chronicle,ming,qingCampaign,wall,greenPass],
    },
    {
      ...base,...north,phase:"action",when:"1638年秋冬 · 明军分督",area:"北京 / 宣府、大同、山西 / 山海关、宁远",
      heading:"都是援军，分别归两个人调动",
      opening:"用地图标明宣大与关宁，给两路明军各留一个名字。",
      caption:"军镇是名号和方位的参照 · 分兵由朝廷决定",sites:["beijing","xuanfu","datong","shanhai","ningyuan"],
      spoken:[
        say("崇祯帝问卢象升怎么应对，他主张迎战。掌管军务的杨嗣昌和监军太监高起潜曾主张议和。按《明史稿》，高起潜还说，在野外交战并非所长。"),
        say("朝廷把援军分给两人。宣府、大同和山西三镇归卢象升。来自山海关和宁远一带的关宁兵，由高起潜管。从这一刻起，卢象升要让那支援军出动，就得请高起潜调兵。"),
      ],
      actions:[
        mark(null,"beijing","北京 · 入援与分督"),
        who("崇祯帝问","beijing","卢象升","general","入援京师，主张迎战","掌管军务"),
        who("掌管军务的","beijing","杨嗣昌","official","掌兵部，参与议和商议","高起潜曾主张"),
        who("高起潜还说","beijing","高起潜","official","监军，后分督关宁兵","朝廷把援军"),
        art("朝廷把援军","split","beijing"),
        mark("宣府、大同和山西","xuanfu","宣府 · 今宣化"),
        mark("宣府、大同和山西","datong","大同"),
        mark("宣府、大同和山西","taiyuan","山西镇 · 地域参照"),
        mark("来自山海关","shanhai","山海关 · 关宁","lu-other"),
        mark("和宁远一带","ningyuan","宁远 · 关宁","lu-other"),
        art("由高起潜管","twoCommands","beijing"),
      ],
      sources:[chronicle,ming,draft],
    },
    {
      ...base,...plain,phase:"action",when:"1638年冬 · 保定以南",area:"涿州 / 保定 / 庆都 / 巨鹿",
      heading:"从涿州到保定，粮越走越少",
      opening:"顺着南向箭头追到保定、庆都，再把视线移向巨鹿。三宫营地无确址。",
      caption:"有记载的节点依次点亮 · 三宫营址未详",sites:["zhuozhou","baoding","qingdu","julu"],
      spoken:[
        say("清兵分路南下，卢象升从涿州往南到保定，派部下分头迎击，在庆都一带交战。之后朝廷让大学士刘宇亮督师，《明史》还记着巡抚停止供饷。王朴带一部离开，留下的兵继续南行。"),
        say("在三宫野外扎营时，有本地老人找到营门，劝卢象升另募乡兵。他担心再拖累父老。老人们就把家里的粟米拿来给士卒，有人送了一升枣，让军里煮来充饥。十二月，卢象升进到巨鹿县南的贾庄。"),
      ],
      actions:[
        mark("从涿州往南","zhuozhou","涿州 · 南行起点"),
        mark("到保定","baoding","保定 · 进据"),
        march("从涿州往南",["zhuozhou","baoding"],"涿州 ↓ 保定","planned","garrison"),
        mark("在庆都一带交战","qingdu","庆都 · 今望都"),
        march("在庆都一带交战",["baoding","qingdu"],"保定 → 庆都交战","planned","garrison","之后朝廷"),
        art("停止供饷","rations","baoding"),
        pan("留下的兵继续南行","视线往南移到巨鹿，三宫只在画片提示",[115.4,37.65,1.36]),
        art("有本地老人","elders","julu"),
        art("粟米拿来给士卒","grain","julu"),
        art("送了一升枣","dates","julu"),
        mark("贾庄","jiazhuang","贾庄 · 巨鹿县南"),
        march("进到巨鹿县南",["qingdu","jiazhuang"],"庆都以后 ↓ 贾庄 · 节点连接","planned","garrison"),
      ],
      sources:[ming,draft,outlines],
    },
    {
      ...base,...camps,phase:"action",when:"崇祯十一年十二月 · 公历1639年初",area:"巨鹿贾庄 / 鸡泽",
      heading:"派人去鸡泽求援，贾庄还是没等到",
      opening:"贾庄与鸡泽分开标。只画杨廷麟求援的方向，鸡泽军点留在原处。",
      caption:twoCamps,sites:["jiazhuang","jize"],
      spoken:[
        say("镜头现在推近巨鹿。卢象升在县南贾庄，高起潜的关宁兵驻在鸡泽一带。《明史》记两军相隔不到五十里。那是史书所记的约数，图上标的是两个地区。"),
        say("随军参与谋划的杨廷麟，从卢营去鸡泽求援。传记只记下高起潜没有应援，两军原本各有主官，之前对怎么打也有分歧。高起潜当时如何作决定，书里没有交代。"),
        say("杨廷麟去的是鸡泽。直到交战，那支兵也没有来接应。卢象升率部从贾庄出发，到了附近的蒿水桥一带。"),
      ],
      actions:[
        mark(null,"jiazhuang","贾庄 · 卢象升所部"),
        mark("关宁兵驻在鸡泽","jize","鸡泽 · 高起潜所部","lu-other"),
        art("两军相隔不到五十里","distance","jiazhuang"),
        who("参与谋划的杨廷麟","jiazhuang","杨廷麟","official","行营赞画，受命去鸡泽求援","传记只记下"),
        march("去鸡泽求援",["jiazhuang","jize"],"贾庄 → 鸡泽 · 杨廷麟求援","envoy","official"),
        art("没有应援","unanswered","jize"),
        who("高起潜当时","jize","高起潜","official","掌关宁兵，史书记求援不应","杨廷麟去的是"),
        art("没有来接应","waiting","jiazhuang"),
        mark("到了附近的蒿水桥","jiazhuang","蒿水桥与贾庄 · 县南约位"),
      ],
      sources:[ming,draft,outlines],
    },
    {
      ...base,...camps,phase:"action",when:"崇祯十一年十二月 · 巨鹿之战",area:"蒿水桥 · 与贾庄同用县南约位",
      heading:"蒿水桥被围，中军和两翼各自怎样",
      opening:"小图表示围困和队伍去向。阵位、逃出方向和人数从略。",
      caption:"战斗布置作示意 · 蒿水桥沿用巨鹿县南约位",sites:["jiazhuang","jize"],
      spoken:[
        say("卢象升所部到了蒿水桥，和清军交战。他领中军，虎大威在左，杨国柱在右。《明史》说，第二天大批清军骑兵围住他们。从早晨战到下午，火药和箭矢用尽。"),
        say("卢象升受伤战死。管马的杨陆凯伏在他身上护住遗体，也战死了。随从顾显同样没有回来。虎大威和杨国柱冲出包围，许多将士没能突围。死者具体有多少，不能从这段记载里数出来。"),
      ],
      actions:[
        mark(null,"jiazhuang","蒿水桥一带 · 战斗地点约位"),
        mark(null,"jize","鸡泽 · 援军未到","lu-other"),
        art("他领中军","formation","jiazhuang"),
        art("骑兵围住他们","surrounded","jiazhuang"),
        art("火药和箭矢用尽","exhausted","jiazhuang"),
        who("卢象升受伤战死","jiazhuang","卢象升","general","在蒿水桥一带战死","管马的杨陆凯"),
        who("管马的杨陆凯","jiazhuang","杨陆凯","army","管马，护住遗体而死","随从顾显"),
        art("随从顾显","fell","jiazhuang"),
        art("冲出包围","survivors","jiazhuang"),
      ],
      sources:[ming,draft,outlines],
    },
    {
      ...base,...camps,phase:"action",when:"战后 · 巨鹿与顺德府",area:"巨鹿县南 / 顺德府",
      heading:"谁在战场认出他，谁把死讯报上去",
      opening:"麻衣和白网巾在史书中是辨认特征。跟着报告看到顺德府。",
      quote,caption:"衣着示意据《明史》 · 古战场为区域约位",sites:["jiazhuang","shunde"],
      spoken:[
        say("高起潜得知败讯后离开，也没有报告卢象升已经战死。朝廷后来下令查验。杨廷麟在战场找到遗体。上面还穿着麻衣，戴着白网巾。一个士卒远远认出他，失声哭了。"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("消息传开，三郡的乡人也哭。顺德知府于颖把查验的情形报给朝廷。《明史》记了八十天，遗体才得以装殓。"),
      ],
      actions:[
        mark(null,"jiazhuang","巨鹿县南 · 战后查验"),
        who("杨廷麟在战场","jiazhuang","杨廷麟","official","找到卢象升的遗体","上面还穿着麻衣"),
        art("穿着麻衣","clothing","jiazhuang"),
        ...(quote?[art(quote.text,"recognition","jiazhuang",{cueKind:"quote",text:quote.text})]:[]),
        mark("顺德知府于颖","shunde","顺德府 · 今邢台"),
        art("把查验的情形报给朝廷","report","shunde"),
        art("《明史》记了八十天","burialWait","shunde"),
      ],
      sources:[ming,draft,outlines],
    },
    {
      ...base,...camera("petition",[110.9,27.4,124.3,43.5],[116.75,35.8,1.04],[116.9,36.2,.91]),
      phase:"action",when:"战后数年 · 家属请恤",area:"北京朝廷 / 宜兴籍贯",
      heading:"家人递了两次请求，抚恤仍等了很久",
      opening:"用文书先后区分王氏和卢家弟弟，再看后来获准的祭葬。",
      caption:"宜兴只标籍贯 · 家属行程与奏请地点未详",sites:["beijing","yixing"],
      spoken:[
        say("按史传的次序，战后次年，卢象升的妻子王氏向朝廷请恤，请求朝廷给战死的丈夫应有的抚恤。又过一年，卢家的弟弟再请，朝廷起初没有准。两种史传写的弟弟名字不同，先后请恤的次序却相同。"),
        say("后来朝中有人再为他说话，这才追赠他官职，准予赐祭安葬。南明福王时，又给了他忠烈的谥号，立祠奉祀。"),
      ],
      actions:[
        mark(null,"beijing","北京 · 朝廷批复"),
        mark(null,"yixing","宜兴 · 卢象升籍贯"),
        art("妻子王氏向朝廷请恤","wife","beijing"),
        art("卢家的弟弟再请","brothers","beijing"),
        art("两种史传","versions","beijing"),
        art("朝中有人再为他说话","granted","beijing"),
        art("忠烈的谥号","title","beijing"),
      ],
      sources:[ming,draft,outlines],
    },
    {
      ...base,map:"today",initialTerritories:[],contextMap:{replaceTerritories:true,references:[]},
      ...camera("memory",[117.35,29.12,123.01,33.45],[120.07,31.50,1.02],[120.12,31.64,.97]),
      phase:"aftermath",when:"今日宜兴寻迹 / 接回1642年",area:"宜兴东珠巷 / 苏州",
      heading:"祠里还有同袍的群像，下一站到苏州",
      opening:"先看宜兴后来修建的纪念地，再把时间拨回同一时代的苏州。",
      caption:"今宜兴纪念地点 · 行程从略",sites:["yixing","suzhou"],
      relatedStories:[link("civilian-ming-wu-youxing","吴有性 · 写下《温疫论》")],
      spoken:[
        say("今天在宜兴东珠巷，还能见到后来重建的卢忠肃公祠。按无锡博物院的介绍，东厢陈列了一组紫砂像，塑的是卢象升和麾下的将士。《明史》里那位哭出声的士卒和送枣的乡人没有留下名字，他们做的事却被记了下来。","resolution"),
        say("记住这一篇营门前的粮，和迟迟没等来的援军。接下来把时间拨回晚明，从宜兴往东看苏州。那几年江南还有另一桩难事，吴有性把遇到的疫病写进了《温疫论》。","memory"),
      ],
      actions:[
        mark(null,"yixing","宜兴东珠巷 · 卢忠肃公祠","lu-memory"),
        art("东厢陈列","shrine","yixing"),
        art("送枣的乡人","remember","yixing"),
        art("时间拨回晚明","close","yixing"),
        pan("从宜兴往东看苏州","太湖两侧 · 从宜兴向东转到苏州",[120.30,31.55,1.12]),
        mark("往东看苏州","suzhou","苏州 · 吴有性下一篇","lu-memory"),
      ],
      sources:[shrine,ming,wuyouxing],
    },
  ],{eraLabel:"明末 · 崇祯年间",shortLabels:true});
}
