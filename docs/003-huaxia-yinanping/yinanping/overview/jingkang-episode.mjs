export const jingkangId = "jingkang-nandu";
export const jingkangTitle = "靖康之变与南渡";

const qin = ["《宋史》卷二三 · 钦宗纪","https://zh.wikisource.org/zh-hans/宋史/卷023"];
const hui = ["《宋史》卷二二 · 徽宗纪","https://zh.wikisource.org/zh-hans/宋史/卷022"];
const gao = ["《宋史》卷二四 · 高宗纪，商丘即位与移驻扬州","https://zh.wikisource.org/zh-hans/宋史/卷024"];
const crossing = ["《宋史》卷二五 · 高宗纪，渡江与接济流寓百姓","https://zh.wikisource.org/zh-hans/宋史/卷025"];
const linan = ["《宋史》卷二九 · 高宗纪，绍兴八年","https://zh.wikisource.org/zh-hans/宋史/卷029"];
const jinStart = ["《金史》卷二 · 太祖纪，起兵、建金与宋金联络","https://zh.wikisource.org/zh-hans/金史/卷2"];
const jin = ["《金史》卷三 · 太宗纪，灭辽、伐宋与二帝北迁","https://zh.wikisource.org/zh-hans/金史/卷3"];
const secondSiege = ["国立故宫博物院《靖康之难──宋金第二次汴京之役》","https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=3711"];
const taiyuanStudy = ["国立故宫博物院《靖康元年夏秋的太原之役》","https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=3682"];
const essay = ["李清照《金石录后序》· 京师告急、渡淮渡江与收藏去向","https://zh.wikisource.org/zh-hans/金石錄後序_(李清照)"];
const residents = ["庄绰《鸡肋编》卷中 · 兵乱中的山东、京西、淮南","https://www.shidianguji.com/book/SK2076/chapter/1llqojm5i87wv"];
const yilanStudy = ["《黑龙江流域文明研究》· 五国头城地望研究综述","https://ygx.sxu.edu.cn/db/%E6%9C%9F%E5%88%8A/heihxyxb/heih2017/1701pdf/170104.pdf#page=5"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  songName:place("",111.1,35.2),
  liaoName:place("",114.35,40.55),
  xiaName:place("",108.7,39.05),
  jinName:place("",126.15,45.75),
  jinSouthName:place("",112.5,35.8),
  southernSongName:place("",115.3,30.50),
  kaifeng:place("东京开封",114.34,34.80),
  yanjing:place("燕京 · 今北京",116.36,39.88),
  huining:place("会宁一带 · 今哈尔滨阿城",126.97,45.52),
  datong:place("云中 · 今大同",113.30,40.08),
  taiyuan:place("太原",112.55,37.87),
  zhending:place("真定 · 今河北正定",114.57,38.15),
  xinde:place("信德府 · 今邢台",114.50,37.07),
  chanzhou:place("澶州 · 今濮阳一带",115.044,35.709),
  wuguo:place("五国头城 · 通说今依兰",129.57,46.32),
  xiangzhou:place("相州 · 今安阳",114.35,36.10),
  dongping:place("东平府 · 今山东东平一带",116.36,35.96),
  jizhou:place("济州 · 今山东巨野一带",116.10,35.40),
  shangqiu:place("南京应天府 · 今商丘",115.65,34.39),
  yangzhou:place("扬州 · 长江北岸",119.42,32.39),
  zhenjiang:place("镇江 · 长江南岸",119.45,32.20),
  changzhou:place("常州",119.97,31.78),
  pingjiang:place("平江府 · 今苏州",120.62,31.30),
  xiuzhou:place("秀州 · 今嘉兴",120.75,30.75),
  hangzhou:place("临安 · 今杭州",120.16,30.25),
  jiankang:place("建康 · 今南京",118.78,32.06),
  qingzhou:place("青州",118.48,36.685),
  donghai:place("东海 · 今连云港一带",119.17,34.56),
  huai:place("淮河 · 过河方向示意",119.00,33.32),
  jiang:place("长江 · 过江方向示意",119.24,32.27),
  easternShandong:place("山东东部 · 来向示意",119.97,35.75),
  westPlain:place("中原南下 · 来向示意",114.70,33.83),
  jiangbei:place("长江北岸 · 去向示意",117.60,32.57),
  southRefuge:place("江浙安置区 · 示意",119.70,30.95),
}};
const north = [103.0,30.8,134.0,49.0];
const attack = [108.1,32.7,120.1,42.1];
const south = [111.5,28.1,123.2,37.6];
const riverView = [118.95,33.32,1.55];
const labels = (...references) => ({labelsOnly:true,references});
const polity = (place,name,year,id,color) => ({place,name,shape:{year,id},color});
const northSongLabel = polity("songName","北宋",1100,"Northern Song","#17685e");
const liaoLabel = polity("liaoName","辽",1100,"Liao Dynasty","#605280");
const xiaLabel = polity("xiaName","西夏",1100,"Western Xia","#365f7a");
const jinLabel = polity("jinName","金",1126,"Great Jin","#943d3a");
const southJinLabel = polity("jinSouthName","金",1139,"Great Jin","#943d3a");
const southSongLabel = polity("southernSongName","南宋",1139,"Southern Song","#946332");

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (id,label,description,source=qin) =>
  ({place:id,label,title:scene.places[id].name,description,source});
const person = (name,role,summary,storyId) => ({name,role,summary,storyId});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:4100,...timing,...visual,
});

const bian = guide("kaifeng","开封","北宋称东京。它是两次围攻所指的京城。");
const yan = guide("yanjing","燕京","今北京一带。辽称南京；曾由金交北宋，后再被金夺取。",jin);
const ning = guide("huining","会宁","今哈尔滨阿城一带，金初核心地区。《金史》记二帝曾被带到上京。",jin);
const tai = guide("taiyuan","太原","在开封西北。首轮进攻时守住，1126年秋失守。",taiyuanStudy);
const shang = guide("shangqiu","商丘","北宋的南京应天府。1127年赵构在这里即位。",gao);
const yang = guide("yangzhou","扬州","宋廷移驻长江北岸。1129年金军逼近后，高宗急渡长江。",crossing);
const hang = guide("hangzhou","临安","今杭州。绍兴八年起成为朝廷常驻地。",linan);
const qing = guide("qingzhou","青州","李清照写家里未带走的一批书物留在青州旧宅，后来毁于兵火。",essay);
const wu = guide("wuguo","五国头城","主要用今黑龙江依兰作为地望，也有异说。徽宗死于五国城。",yilanStudy);
const compare = [
  {name:"辽",event:"先据燕京，北宋在南"},
  {name:"金",event:"东北起兵，攻取辽地"},
  {name:"北宋",event:"联金攻辽，曾接收燕京"},
];

function frame({phase,heading,map,bounds=north,view=[116.1,38.65,1.27],when,area,lead,spoken,
  caption="路线示意 · 只标主要节点",mapPlaces=[bian,yan],eraLabel="宋辽金",...visual}) {
  return {phase,scene,map,heading,orientation:{when,area,eraLabel},
    spoken,caption,mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:jingkangId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",
    inlinePlayback:true,narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual};
}

export function jingkangEpisode() {
  return [
    frame({
      phase:"opening",heading:"还是开封，北边的邻国换了",map:"kaifeng",next_map:"jin-founded",
      cutCue:"一千一百一十五年建立金",cutAfter:24000,view:[114.45,34.85,1.64],
      contextMap:labels(northSongLabel,liaoLabel,xiaLabel,jinLabel),initialTerritories:["songName","liaoName","xiaName"],
      when:"1100—1115年 · 北宋、辽与金兴起",area:"开封 · 燕京 · 会宁",mapPlaces:[bian,yan,ning],
      caption:"1100年例 → 金初政权核心示意",
      lead:"从郑侠守过的开封向北找燕京，再向东北看女真起兵。",
      spoken:[
        line("上一段留在开封的安上门，郑侠看见有人逃荒。约半个世纪后，开封又遇上难民。这次先把地图拉远，从都城向北看。","context"),
        line("澶渊议和后，北宋在南，契丹建立的辽在北。燕京，也就是今天北京一带，是辽的南京。西北还有西夏。"),
        line("辽的东北有女真部落。完颜阿骨打一千一百一十四年起兵反辽，一千一百一十五年建立金。看东北会宁一带，金从这一带兴起。"),
      ],
      actions:[
        light(["kaifeng"]),
        focus("kaifeng","zheng-handoff","fort","开封 · 仍是北宋都城","前一篇停在外城安上门"),
        steer("向北看燕京，北宋与辽长期南北相邻。",[115.5,38.15,1.35],at("从都城向北看",7700)),
        light(["yanjing"],at("燕京，也就是今天北京",11500)),
        focus("yanjing","liao-nanjing","fort","燕京 · 辽的南京","今北京一带，在北宋都城的北面",at("燕京，也就是今天北京",11500)),
        steer("再向东北，金从松花江流域一带兴起。",[123.5,42.3,1.34],at("一千一百一十五年建立金",24800)),
        {type:"territory-context",places:["songName","liaoName","xiaName","jinName"],highlight:["jinName"],
          ...at("一千一百一十五年建立金",24800)},
        light(["huining"],at("一千一百一十五年建立金",24800)),
        focus("huining","jin-founded","fort","1115年 · 女真建立金","完颜阿骨打从东北起兵反辽",at("一千一百一十五年建立金",24800)),
      ],
      sources:[jinStart,hui,residents],
    }),
    frame({
      phase:"action",heading:"燕京几次易手，南北格局开始变化",map:"song-jin-alliance",next_map:"yanjing-handover",
      cutCue:"次年把燕京交给北宋",cutAfter:17900,view:[119.65,40.6,1.35],
      when:"1120—1123年 · 海上之盟与燕京易手",area:"开封 · 燕京 · 会宁",
      caption:"海上之盟 · 只标联络关系",mapPlaces:[bian,yan,ning],
      lead:"盯住燕京的同一个点。这里先在辽手里，之后先到金，再交宋。",
      spoken:[
        line("金攻辽的时候，北宋想取回燕云。宋金使者走海路，双方约定攻辽，后人叫它海上之盟。燕京当时仍属辽。"),
        line("一千一百二十二年，北宋出兵没有打下燕京。金军攻下燕京，次年把燕京交给北宋，宋朝改设燕山府。"),
        line("看燕京的一个城标，辽、金、北宋都先后控制过这里。宋辽原来的相持，已经松动，金和宋很快就会直接接壤。"),
      ],
      actions:[
        light(["kaifeng","yanjing","huining"]),
        {type:"person-chain",place:"yanjing",rows:compare,active:0},
        focus("yanjing","liao-before","fort","燕京原属辽 · 今北京","宋金使者经海路联络",at("燕京当时仍属辽",9000)),
        {type:"person-chain",place:"yanjing",rows:compare,active:1,...at("金军攻下燕京",14100)},
        focus("yanjing","jin-takes-yanjing","fort","1122年 · 金军攻下燕京","宋军未能攻下，辽的南京先落到金手中",at("金军攻下燕京",14100),"army"),
        {type:"person-chain",place:"yanjing",rows:compare,active:2,...at("次年把燕京交给北宋",17900)},
        focus("yanjing","song-receives-yanjing","fort","1123年 · 金交燕京给北宋","北宋设置燕山府",at("次年把燕京交给北宋",17900),"envoy"),
      ],
      sources:[jinStart,jin,hui],
    }),
    frame({
      phase:"action",heading:"第一次围开封，西路还被挡在太原",map:"jin-replaces-liao",
      bounds:attack,view:[115.38,37.80,1.28],
      when:"1125年冬—1126年春 · 辽亡与首围",area:"燕京 · 太原 · 澶州 · 开封",
      mapPlaces:[yan,tai,bian],caption:"辽旧域转色 · 进军为走向示意",
      lead:"向南的两支箭头分开看：西路停太原，东路已渡黄河。",
      spoken:[
        line("一千一百二十五年，辽天祚帝被金俘获。辽原来的北方地盘大多转入金手里。燕山一带的争执之后，金在这一年冬天分两路攻宋。"),
        line("西路完颜宗翰从云中，也就是今天的大同方向攻太原。太原一时没有被攻下。东路完颜宗望经燕京南下，从澶州一带渡过黄河，进到开封附近。"),
        line("这时徽宗已经把皇位传给儿子钦宗，李纲等人在开封守城。宋廷同意议和，金军暂时退去，太原的危局还没有解。"),
      ],
      actions:[
        light(["yanjing","kaifeng","taiyuan"]),
        focus("yanjing","liao-falls","fort","1125年 · 辽亡，金成为北邻","地图斜纹沿用辽旧地转入金的范围",at("辽天祚帝被金俘获",1300),"army"),
        route(["datong","taiyuan"],"army","西路宗翰 · 南下太原",at("西路完颜宗翰从云中",13000),{traveler:"garrison",travelMs:5600}),
        focus("taiyuan","taiyuan-holds","fort","太原 · 西路暂被挡住","守城官员有张孝纯、王禀",at("太原一时没有被攻下",17300)),
        light(["chanzhou"],at("从澶州一带渡过黄河",21600)),
        route(["yanjing","xinde","chanzhou","kaifeng"],"march","东路宗望 · 渡河进开封",at("东路完颜宗望经燕京南下",19100),
          {traveler:"garrison",travelMs:7200}),
        steer("东路渡黄河到开封，西路仍停在太原。",[114.96,36.9,1.48],at("从澶州一带渡过黄河",21600)),
        focus("kaifeng","first-defense","fort","开封 · 李纲督守","首轮围攻后，宋金议和，金军撤离京城",at("李纲等人在开封守城",27900)),
        route(["kaifeng","chanzhou"],"planned","首围暂解 · 东路金军北退",at("金军暂时退去",32300),
          {traveler:"column",travelMs:3000}),
      ],
      people:[person("李纲","北宋守城宰执","第一次围攻开封时督军防守。"),
        person("张孝纯、王禀","北宋太原守城官将","西路金军久攻，太原最后失守，张孝纯被俘，王禀死于城破。")],
      sources:[qin,gao,jin,taiyuanStudy],
    }),
    frame({
      phase:"action",heading:"太原失守，两路都到了开封",map:"jingkang",bounds:attack,view:[114.84,35.90,1.35],
      when:"1126年秋—1127年初 · 二围与破城",area:"太原 · 真定 · 开封",
      mapPlaces:[tai,guide("zhending","真定","今河北正定。第二次进军，东路金军攻克真定后南下。",gao),bian],
      caption:"两路进军示意 · 浅色表示北宋旧域",
      lead:"先看西路的太原、东路的真定，再跟两支箭头到开封。",
      spoken:[
        line("一千一百二十六年秋，金军再来。太原被围久了，守军和城里百姓都缺食，外援没能解围，太原失守。西路军得以向南。"),
        line("东路金军攻下真定，也就是今天河北的正定。两路先后渡河，最后在开封会合。第二次攻城，城门防线被突破。"),
        line("此时还在宋朝的靖康年号，换成公历，破城已经到了一千一百二十七年初。接下来的春天，徽宗、钦宗被废，北宋亡了。"),
      ],
      actions:[
        light(["taiyuan","zhending","kaifeng"]),
        focus("taiyuan","taiyuan-lost","fort","1126年秋 · 太原失守","围城久，城里缺食，外援未能解围",at("太原失守",9900),"army"),
        route(["taiyuan","kaifeng"],"army","西路 · 太原失守后继续南下",at("西路军得以向南",11300),{traveler:"garrison",travelMs:5400}),
        focus("zhending","zhending-lost","fort","真定 · 东路破城后南下","今河北正定，两路金兵先后过黄河",at("东路金军攻下真定",13300),"army"),
        route(["zhending","kaifeng"],"march","东路 · 由河北南下开封",at("两路先后渡河",18700),{traveler:"garrison",travelMs:5600}),
        steer("两路会到开封。太原和真定分别在西北与东北。",[115.02,34.99,1.56],at("两路先后渡河",18700)),
        focus("kaifeng","kaifeng-lost","fort","1127年初 · 开封城破","宋历仍是靖康元年闰十一月",at("城门防线被突破",22300),"army"),
        focus("kaifeng","northern-song-ends","tablet","1127年春 · 北宋亡","徽宗、钦宗被废，随后被带往金境",at("徽宗、钦宗被废",30600),"blocked"),
      ],
      sources:[qin,gao,secondSiege,taiyuanStudy],
    }),
    frame({
      phase:"action",heading:"两位皇帝先后被押往北方",map:"jingkang",
      view:[119.2,40.26,1.22],when:"1127年起 · 北押、迁置",area:"开封 · 燕京 · 上京 · 五国城",
      mapPlaces:[bian,yan,ning,wu],caption:"北押分批 · 虚线只连可辨节点",
      lead:"先从开封沿线找燕京和上京，再定位松花江下游的五国城。",
      spoken:[
        line("一千一百二十七年春，徽宗、钦宗被金军先后带走。被掳的还有宗室、宫人、官吏和工匠。史书列了这些人的身份，许多人的姓名却没有留下。"),
        line("从开封往北，徽宗一行到过燕京。次年史书又记两位皇帝被送往上京，也就是今天哈尔滨阿城一带，此后仍有迁置。"),
        line("向东北看五国城。通常把它放在今天黑龙江依兰一带，具体地望也有异说。《宋史》明记徽宗死于五国城。钦宗也没有再回到宋境。"),
      ],
      actions:[
        light(["kaifeng"]),
        focus("kaifeng","taken-from-capital","resident","开封 · 二帝与被掳人群","宗室之外还有宫人、工匠等，史书少留个人姓名"),
        route(["kaifeng","yanjing"],"planned","徽宗北押 · 经燕京",at("徽宗一行到过燕京",13200),{traveler:"column",travelMs:4500}),
        light(["yanjing"],at("徽宗一行到过燕京",13200)),
        focus("yanjing","north-yanjing","fort","燕京 · 徽宗北押途中节点","两批人在不同时间从开封北行",at("徽宗一行到过燕京",13200)),
        route(["yanjing","huining"],"planned","继续北押 · 到金上京",at("两位皇帝被送往上京",18500),{traveler:"column",travelMs:5300}),
        steer("从燕京向东北找上京。虚线只连主节点。",[126.15,43.96,1.42],at("两位皇帝被送往上京",18500)),
        light(["huining"],at("哈尔滨阿城一带",22100)),
        focus("huining","north-huining","fort","上京 · 会宁府一带","二帝曾被金廷带到上京",at("哈尔滨阿城一带",22100)),
        route(["huining","wuguo"],"planned","后来迁置 · 五国城地望",at("向东北看五国城",27100),{traveler:"column",travelMs:3900}),
        light(["wuguo"],at("今天黑龙江依兰一带",29200)),
        focus("wuguo","north-wuguo","fort","五国城 · 通说今依兰","徽宗死于此地，具体城址仍有异说",at("今天黑龙江依兰一带",29200)),
      ],
      sources:[qin,hui,gao,jin,yilanStudy],
    }),
    frame({
      phase:"action",heading:"另一条路上，赵构先到了商丘",map:"linan",bounds:south,view:[115.75,35.65,1.55],
      when:"1126年底—1127年 · 赵构在外募兵与即位",area:"相州 · 济州 · 南京应天府",
      mapPlaces:[bian,guide("xiangzhou","相州","今河南安阳。赵构在外任河北兵马大元帅，曾在此召集人马。",gao),shang],
      caption:"应天府即位 · 往来只示节点",
      lead:"把镜头从北押那条路拉回开封旁边。赵构在城外另有一条路。",
      spoken:[
        line("把时间拨回开封失守前后，看看往南的一条路。徽宗的儿子康王赵构当时在城外。他在相州，也就是今天安阳一带召集人马，后来移到东平、济州。"),
        line("金军在开封另立张邦昌。其后，留在东京的孟皇后垂帘听政，写信让赵构继承皇位，也派人相迎。赵构从济州到了应天府。"),
        line("当时叫南京的应天府，是今天河南商丘。一千一百二十七年，赵构在那里即位，改年号建炎。后人把从这里延续下来的宋称为南宋。"),
      ],
      actions:[
        light(["kaifeng","xiangzhou"]),
        focus("xiangzhou","prince-outside","official","相州 · 康王赵构在城外","今安阳一带，曾在相州召集兵马",at("他在相州",7700)),
        route(["xiangzhou","dongping","jizhou"],"envoy","赵构 · 往东平、济州",at("后来移到东平、济州",12500),{traveler:"party",travelMs:4000}),
        route(["kaifeng","jizhou"],"dispatch","东京 · 孟皇后遣人递书",at("写信让赵构继承皇位",19400),{traveler:"letter",travelMs:3600}),
        route(["jizhou","shangqiu"],"envoy","从济州往西南到商丘",at("赵构从济州到了应天府",23700),{traveler:"party",travelMs:4100}),
        light(["shangqiu"],at("今天河南商丘",27500)),
        focus("shangqiu","jianyan-ascends","official","1127年 · 赵构在商丘即位","应天府是宋代的南京，改元建炎",at("赵构在那里即位",31300)),
        steer("南宋从商丘立起来。这是即位地点，朝廷还要向江南辗转。",[115.96,34.96,1.55],at("赵构在那里即位",31300)),
      ],
      people:[person("赵构","康王、后来的宋高宗","开封陷落时在外，后来于应天府即位，改元建炎。"),
        person("孟皇后","宋哲宗皇后","靖康后受尊为元祐皇后，垂帘并手书请赵构继统。")],
      sources:[gao,qin,jin],
    }),
    frame({
      phase:"aftermath",heading:"百姓南下，路上能带走什么？",map:"linan",bounds:south,view:riverView,
      when:"靖康以后 · 民间渡淮与渡江",area:"山东与中原 · 淮河 · 建康",
      mapPlaces:[qing,guide("donghai","东海","《金石录后序》所记渡淮前的节点。约指今连云港一带。",essay),
        guide("jiankang","建康","今天的南京。李清照夫妇家藏南运，渡江后到建康。",essay)],
      caption:"逃难箭头只示来向 · 家藏线据后序",
      lead:"先看北地居民的大致南下方向，再跟一条有本人记录的渡河路线。",
      spoken:[
        line("南渡的人里有官员，也有普通人。庄绰记战后几年，山东、京西、淮南不少地方毁坏，米贵也买不到。各家往哪里走，要看能不能过河、能不能找到住处。","resolution"),
        line("李清照在《金石录后序》里写到夫妇家中怎样挑拣书和古器，反复减省，最后仍载了十五车书。在东海一带登船，渡淮，再过长江，到了建康，也就是今天的南京。"),
        line("青州旧宅还留着十多间屋的书物，她本打算再来运。按她的记载，留在青州的东西后来毁于兵火。许多没有写下见闻的家庭，结局难以逐户追寻。"),
      ],
      actions:[
        light(["qingzhou","jiankang"]),
        route(["westPlain","jiangbei"],"supply","兵乱中向淮南方向避难",at("南渡的人里有官员",400),{traveler:"refugees",travelMs:5900}),
        route(["easternShandong","huai"],"supply","经淮河方向南行 · 示意",at("山东、京西、淮南",5600),{traveler:"refugees",travelMs:5500}),
        focus("qingzhou","li-packing","chest","青州 · 反复取舍书和古器","《金石录后序》记仍载十五车书",at("反复减省，最后仍载了十五车书",17200)),
        route(["qingzhou","donghai"],"envoy","书车南运 · 到东海一带",at("反复减省，最后仍载了十五车书",17200),{traveler:"cart",travelMs:4300}),
        light(["donghai","huai","jiang"],at("在东海一带登船",21500)),
        steer("顺船向南，先渡淮，再渡长江，最后到建康。",[120.03,31.85,1.5],at("在东海一带登船",21500)),
        route(["donghai","huai","jiang","jiankang"],"envoy","从东海登船 · 渡淮再渡江",at("在东海一带登船",21500),{water:true,traveler:"boat",travelMs:6300}),
        focus("jiankang","li-crosses","boat","建康 · 渡淮、渡江后抵达","今天江苏南京，线只提示转运和过河顺序",at("到了建康",26300)),
        steer("回望青州。没有带走的那批书物，据李清照记载毁于兵火。",[119.15,34.48,1.51],
          at("留在青州的东西后来毁于兵火",33700)),
        focus("qingzhou","qingzhou-books-lost","book","青州旧宅 · 留下的书物毁于兵火","这里据李清照自己的记述",at("留在青州的东西后来毁于兵火",33700),"blocked"),
      ],
      people:[person("李清照","南渡亲历者、《金石录后序》作者","留下了所带书物及一部分散失的具体经过。","li-qingzhao-jinshi")],
      sources:[residents,essay,gao],
    }),
    frame({
      phase:"aftermath",heading:"从扬州过江，最后在临安站住",map:"linan",next_map:"linan-stabilized",
      cutCue:"一千一百三十八年后",cutAfter:28500,bounds:south,view:[118.28,32.07,1.5],
      contextMap:labels(southJinLabel,southSongLabel),initialTerritories:[],
      when:"1127—1138年 · 江南辗转与临安",area:"商丘 · 扬州 · 镇江 · 临安",
      eraLabel:"南宋与金",mapPlaces:[shang,yang,hang],
      caption:"1138年前后形势 · 议和界线另有时间",
      lead:"先看商丘到扬州、镇江。南宋建立以后，朝廷仍在迁移。",
      spoken:[
        line("赵构即位后，同年移驻长江北岸的扬州。一千一百二十九年，金兵逼近，他急过长江到了镇江，随后经常州、平江等地到杭州。","resolution"),
        line("那年朝廷还命常州、镇江准备船只接渡官吏、军民家属，又在杭州等地减价售米，接济从东北流寓来的人。诏令有记载，各户是否真渡得过去，很少有详情。"),
        line("朝廷此后在江南几度辗转。一千一百三十八年后，临安，也就是今天的杭州，成为常驻地。北面的开封已经回不去，淮河两边还要继续打、继续谈。","memory"),
      ],
      actions:[
        light(["shangqiu","yangzhou","hangzhou"]),
        route(["shangqiu","yangzhou"],"envoy","南宋朝廷 · 先至扬州",at("同年移驻长江北岸的扬州",3200),{traveler:"party",travelMs:4100}),
        focus("yangzhou","south-to-yangzhou","official","扬州 · 宋廷移驻江北","1129年金军逼近，赵构急渡长江",at("金兵逼近",8200)),
        route(["yangzhou","zhenjiang"],"envoy","由扬州向南渡江 · 到镇江",at("急过长江到了镇江",9500),{water:true,traveler:"boat",travelMs:3600}),
        light(["zhenjiang","changzhou","pingjiang"],at("经常州、平江",11700)),
        route(["zhenjiang","changzhou","pingjiang","xiuzhou","hangzhou"],"envoy","镇江经常州、平江向杭州",at("经常州、平江",11700),
          {traveler:"party",travelMs:5400}),
        focus("zhenjiang","boats-for-families","boat","镇江、常州 · 奉命备船接渡","诏令所及还有军民家属",at("准备船只接渡",18500)),
        focus("hangzhou","grain-for-refugees","grain","杭州等地 · 减价售米赈济","史书记接济流寓者，未逐户记录领取结果",at("减价售米",21900)),
        steer("朝廷几经辗转，临安最终成为常驻地。后来还有宋金议和。",[118.31,30.64,1.4],at("一千一百三十八年后",28400)),
        {type:"territory-context",places:["jinSouthName","southernSongName"],...at("一千一百三十八年后",28400)},
        light(["kaifeng"],at("北面的开封已经回不去",35500)),
        focus("hangzhou","linan-settled","fort","1138年前后 · 临安成常驻地","这是朝廷落脚，和1127年商丘即位是两件事",at("成为常驻地",32400)),
      ],
      sources:[gao,crossing,linan],
    }),
  ];
}
