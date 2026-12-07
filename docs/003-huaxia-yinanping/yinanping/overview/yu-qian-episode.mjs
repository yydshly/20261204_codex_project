import {yuQianTerritories} from "./yu-qian-territories.mjs";

export const yuQianId = "emotion-treachery-duomen";

const bio = ["《明史》卷一七〇 · 于谦、于冕、吴宁传","https://zh.wikisource.org/wiki/明史/卷170"];
const expedition = ["《明史》卷十 · 英宗前纪，出征与土木堡之败","https://zh.wikisource.org/wiki/明史/卷10"];
const defense = ["《明史》卷十一 · 景帝纪，京师防御、迎回上皇与景泰末年","https://zh.wikisource.org/wiki/明史/卷11"];
const restoration = ["《明史》卷十二 · 英宗后纪，复位与于谦案","https://zh.wikisource.org/wiki/明史/卷12"];
const capitalRecord = ["《明史》卷七 · 成祖纪，迁都北京","https://zh.wikisource.org/wiki/明史/卷7"];
const vindication = ["《明史》卷十三 · 宪宗纪，成化初年昭雪与谕祭","https://www.shidianguji.com/book/SK0735/chapter/1lc2a4m960h0o"];
const cityHistory = ["北京市人大常委会 · 明代北京的城墙和九门","https://www.bjrd.gov.cn/fwhd/bjrdzz/2025n/d2q/bjsq02/202503/t20250318_4037622.html"];
const ancientRoad = ["北京市科学技术协会 · 居庸关至宣府的驿传","https://www.bjskpj.cn/beijing/26-geography/20254-2024-11-28-03-41-36"];
const suburb = ["《建筑遗产》· 嘉靖外城原规划考，旧彰义门","https://www.jgcm.ac.cn/jah/cn/article/pdf/preview/10.12329/20969368.2024.02007.pdf#page=6"];
const palaceHistory = ["李宝臣《明宫廷的东苑》· 南宫的范围与崇质殿","https://peking.bjd.com.cn/content/s69b9fe69e4b0cd719e9f2492.html"];
const palaceRoute = ["《明代安南籍官宦史事考述》· 引《英宗实录》卷二七四","https://www.cuhk.edu.hk/ics/journal/articles/v38p045.pdf#page=35"];
const capitalShrine = ["北京市纪委监委 · 东城于忠肃公祠","https://www.bjsupervision.gov.cn/gzzc/xcjy/201711/t20171128_39616.html"];
const hangzhouShrine = ["杭州政协新闻网 · 钱塘故居与三台山于谦墓","https://www.hzzx.gov.cn/content/2024-12/09/content_8823361.htm"];
const atlas = ["Cliopatria v0.2.1 · 明、瓦剌、朝鲜年区间","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  beijing:place("北京 · 京师",116.394,39.924),
  nanjing:place("南京 · 明朝旧都",118.796,32.055),
  qiantang:place("钱塘 · 今杭州",120.166,30.236),
  henan:place("河南 · 巡抚所涉区域",113.65,34.75),
  shanxi:place("山西 · 巡抚所涉区域",112.55,37.87),
  juyongguan:place("居庸关",116.071,40.290),
  xuanfu:place("宣府 · 今张家口宣化",115.05,40.61),
  datong:place("大同",113.30,40.08),
  tumu:place("土木堡 · 怀来土木镇一带",115.60,40.385),
  northApproach:place("",115.91,41.6),
  zijingguan:place("紫荆关 · 今易县西北",115.17,39.43),
  liangxiang:place("良乡 · 今北京房山",116.14,39.73),
  tongzhou:place("通州 · 粮仓所在地",116.655,39.91),
  outerTown:place("北京城外 · 官民入城示意",116.331,39.917),
  desheng:place("德胜门 · 北",116.380,39.949),
  anding:place("",116.408,39.950),
  dongzhi:place("",116.434,39.942),
  chaoyang:place("",116.434,39.924),
  chongwen:place("",116.418,39.900),
  zhengyang:place("",116.392,39.900),
  xuanwu:place("",116.374,39.900),
  fucheng:place("",116.355,39.923),
  xizhi:place("西直门 · 西",116.355,39.940),
  zhangyi:place("旧彰义门一带 · 城西南约位",116.330,39.889),
  wallNW:place("",116.355,39.946),
  wallNE:place("",116.434,39.950),
  wallSE:place("",116.434,39.900),
  wallSW:place("",116.355,39.900),
  nanpalace:place("南宫 · 今南池子南段一带",116.4025,39.9084),
  donghuamen:place("东华门 · 宫城东侧",116.402,39.9180),
  fengtian:place("奉天门一带 · 今太和门",116.3916,39.9128),
  capitalShrine:place("于忠肃公祠 · 北京东城",116.423,39.905),
  lakeside:place("于谦墓 · 杭州三台山",120.125,30.230),
  xuzhou:place("徐州",117.181,34.259),
  peixian:place("沛县",116.937,34.721),
  ming1449:place("",108.9,34.8),
  oirat1449:place("",106.0,47.4),
  ming1450:place("",108.9,34.8),
  oirat1450:place("",105.4,47.0),
  joseon:place("",126.8,37.4),
}};

const eastAsia = [87,24,133,55];
const frontier = [111.65,37.9,118.22,42.18];
const capitalRegion = [114.35,38.55,117.31,40.77];
const westApproach = [114.78,39.04,116.84,40.09];
const oldCity = [116.283,39.862,116.469,39.976];
const imperialCity = [116.378,39.899,116.416,39.928];
const northSouth = [108,26,128,43];
const plain = {replaceTerritories:true,references:[]};
const contextMap = {
  replaceTerritories:true,territories:yuQianTerritories,principal:"ming1449",
  references:[
    {place:"ming1449",name:"明",idleLabel:"明",color:"#b5694d"},
    {place:"oirat1449",name:"瓦剌",idleLabel:"瓦剌",color:"#81759a"},
    {place:"ming1450",name:"明",idleLabel:"明",color:"#b5694d"},
    {place:"oirat1450",name:"瓦剌",idleLabel:"瓦剌",color:"#81759a"},
    {place:"joseon",name:"朝鲜",idleLabel:"朝鲜",color:"#728c84"},
  ],
};
const beforeBattle = ["ming1449","oirat1449","joseon"];
const afterBattle = ["ming1450","oirat1450","joseon"];
const wall = ["wallNW","desheng","anding","wallNE","dongzhi","chaoyang","wallSE",
  "chongwen","zhengyang","xuanwu","wallSW","fucheng","xizhi","wallNW"];
const gates = ["desheng","anding","dongzhi","chaoyang","chongwen","zhengyang","xuanwu","fucheng","xizhi"];
const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const until = (cue,fall) => ({until:cue,untilAt:fall});
const label = (places,timing={},style={}) => ({type:"light",places,stagger:270,symbol:"label",...timing,...style});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (place,label,description,source) => ({place,label,title:scene.places[place].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const clear = timing => ({type:"focus-clear",...timing});
const route = (path,tone,direction,timing,options={}) => ({
  type:"route",paths:[path],tone,direction,directionOverall:true,approximate:true,arrow:true,compact:true,
  travelMs:4200,...timing,...options,
});
const oldWall = timing => ({type:"route",paths:[wall],tone:"city-wall",approximate:true,steady:true,...timing});

const capital = guide("beijing","北京","朱棣迁都后的京师。1449年被夺的是皇帝，城到这时还在明朝手里。",defense);
const tumu = guide("tumu","土木堡","今河北怀来土木镇一带。1449年，明军由大同回撤，经过宣府后在这里被围。",expedition);
const xuanfu = guide("xuanfu","宣府","今河北张家口宣化。出征和回撤的史载节点，图上以今地定位。",ancientRoad);
const pass = guide("zijingguan","紫荆关","今河北易县西北。1449年秋瓦剌军攻陷关口，接着逼近北京。",defense);
const northGate = guide("desheng","德胜门","明北京内城两座北门之一。《明史》在这里记下石亨、范广率守军迎战。",bio);
const westGate = guide("xizhi","西直门","明北京内城西墙北门，孙镗等人在这一侧抵挡来军。",cityHistory);
const oldGate = guide("zhangyi","旧彰义门","城西南旧门一带，以地望示意。它和嘉靖年间才筑成的外城广安门不是同一座城门。",suburb);
const palace = guide("nanpalace","南宫","南内在宫城东南，点位取今南池子南段约位。英宗归来后被安置在南宫。",palaceHistory);
const eastGate = guide("donghuamen","东华门","紫禁城东门，与德胜门等京师城门分属不同层级。据实录，英宗从此入宫。",palaceRoute);
const shrine = guide("capitalShrine","北京于谦祠","位于东城西裱褙胡同一带，院落是于谦旧居的纪念地。",capitalShrine);
const tomb = guide("lakeside","杭州于谦墓","杭州西湖南边三台山麓，是于谦后来归葬的地方。",hangzhouShrine);
const yu = person("于谦","钱塘人，明朝兵部尚书","永乐年间中进士，曾巡抚河南、山西。土木堡之变后主管京师防守。");
const ying = person("朱祁镇","明英宗","亲征时被俘，归来称太上皇。1457年从南宫入宫复位。");
const jing = person("朱祁钰","明景泰帝，英宗的弟弟","兄长被俘后先监国，随后即位，与于谦等人守住京师。");
const esen = person("也先","瓦剌首领","1449年攻明并俘获英宗，后攻北京未果。次年同意英宗还朝。");
const shi = person("石亨","明朝守将","参加北京保卫战。八年后，他又参与迎英宗复位。");

function frame({phase,heading,when,area,lead,spoken,bounds=capitalRegion,view=[115.9,39.75,1.07],
  context=contextMap,initial=beforeBattle,caption="1440—1449年形势 · 进退走向示意",mapPlaces=[capital],...visual}) {
  return {
    phase,scene,map:"ming-beijing",heading,orientation:{when,area,eraLabel:"明 · 北京"},
    spoken,caption,contextMap:context,initialTerritories:initial,physical_map:true,
    ...(context===plain ? {fullMapContext:{contextMap,initialTerritories:phase==="aftermath"||
      when.startsWith("1457") ? afterBattle : beforeBattle}} : {}),
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:yuQianId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,
    speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(item=>item.kind!=="quote").map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual,
  };
}

export function yuQianEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"北京成为都城以后，西北的关口离它有多近？",
      when:"1421—1449年 · 从迁都到北边告急",area:"南京 · 北京 · 大同 · 宣府",
      bounds:eastAsia,view:[113.6,37.9,.98],caption:"1440—1449年形势 · 先沿图找两京与北边",
      mapPlaces:[capital,guide("datong","大同","北京以西的边镇，是1449年瓦剌南攻和英宗亲征所涉地点。",expedition),xuanfu],
      lead:"先定位明朝都城，再沿北京的西北方向找宣府、大同，以及明朝与瓦剌相接的边地。",
      spoken:[
        line("上一回我们跟着朱棣，从南京走到北京。二十八年以后，这座都城的西北，宣府和大同要挡住从草原南下的兵。向北看，瓦剌是蒙古各部中的一支，此时领兵的是也先。再往东是朝鲜，这一次战场在北京西北。","context"),
        line("于谦是钱塘人，家乡在今天杭州。早年他在河南、山西做巡抚，管过灾荒和地方粮储。出事的时候，他已经回到北京，在管军务的兵部任职。"),
        line("一四四九年，瓦剌兵南下。英宗朱祁镇接受宦官王振的意见，决定亲自出兵。于谦和兵部尚书邝埜劝阻，英宗没有听。邝埜随行，于谦留在北京。"),
      ],
      actions:[
        label(["nanjing","beijing"]),
        focus("beijing","capital-established","fort","北京 · 1421年迁都","南京继续保留旧都地位"),
        label(["xuanfu","datong"],at("宣府和大同",5800)),
        steer("北京往西北接宣府，往西到大同。淡紫色标出瓦剌势力。",[114.2,41.1,1.11],at("向北看，瓦剌",10000)),
        focus("oirat1449","esen-oirat","rider","瓦剌 · 也先领兵","明朝北边的蒙古各部之一",at("此时领兵的是也先",14700)),
        label(["qiantang","henan","shanxi"],at("于谦是钱塘人",22500)),
        focus("qiantang","yu-qiantang","person","浙江钱塘 · 于谦的家乡","曾在河南、山西参与赈济和备粮",at("于谦是钱塘人",22500)),
        steer("从地方看回京师。兵部负责明朝的军务。",[114.9,37.5,1.03],at("他已经回到北京",30400)),
        focus("beijing","yu-ministry","official","北京兵部 · 于谦留守","兵部尚书邝埜随英宗出征",at("于谦留在北京",48800)),
      ],
      people:[yu,ying,esen,person("邝埜","明朝兵部尚书","与于谦劝英宗停止亲征，随军出发，土木堡之败中死难。")],
      sources:[capitalRecord,expedition,bio,atlas],
    }),
    frame({
      phase:"action",heading:"从北京往西出征，回程在土木堡断了",
      when:"1449年 · 正统十四年秋",area:"居庸关 · 宣府 · 大同 · 怀来土木堡",
      bounds:frontier,view:[115.35,40.15,1.06],mapPlaces:[xuanfu,tumu,capital],
      lead:"先看深蓝色的出关路线，再看明军怎样从大同折回，最后在土木堡停下。",
      spoken:[
        line("英宗的队伍从北京出发，经居庸关、宣府，一直走到大同。这条路大致是往西。抵达大同后，明军决定撤回，又走过宣府，向北京方向折返。"),
        line("队伍走到怀来一带的土木堡时，瓦剌兵已经追到并围住明军。军队溃败，随行的兵部尚书邝埜等人死在军中。英宗被俘，没有跟着明军回到北京。"),
        line("守京师的精锐，大批折在回程。消息往东传进北京，城还在明朝手里，却一下少了能用的军队，也失去了当时在位的皇帝。"),
      ],
      actions:[
        label(["beijing","juyongguan","xuanfu","datong"]),
        route(["beijing","juyongguan","xuanfu","datong"],"march","明军出关向西",at("从北京出发",1800),
          {traveler:"garrison",travelMs:5050,...until("决定撤回",11300)}),
        route(["datong","xuanfu","tumu"],"retreat","明军由大同折回",at("决定撤回",11300),{traveler:"garrison"}),
        label(["tumu"],at("土木堡时",19900)),
        route(["northApproach","tumu"],"army","瓦剌军追至土木堡",at("瓦剌兵已经追到",21900),{traveler:"rider",rings:["tumu"]}),
        focus("tumu","tumu-surrounded","fort","土木堡 · 回撤途中被围","皇帝、将领和士卒都在这支出征队伍里",at("围住明军",23500),"army"),
        focus("tumu","ying-captured","custody","英宗被俘 · 明军溃败","邝埜等官员和大量士卒死难，数目有出入",at("英宗被俘",28200),"army"),
        route(["tumu","juyongguan","beijing"],"dispatch","败讯向东入京",at("消息往东传进北京",34300),
          {traveler:"letter",...until("一下少了能用",39200)}),
        focus("beijing","defeat-reaches-capital","letter","北京 · 收到土木堡败讯","城仍在，朝廷要重新组织防守",at("消息往东传进北京",34300)),
      ],
      people:[ying,esen,person("邝埜与出征士卒","随军人员","史书记下部分官员姓名，普通兵卒只留下了零散记述。")],
      sources:[expedition,bio,ancientRoad,atlas],
    }),
    frame({
      phase:"action",heading:"退到南京，还是留下来守？先让京师有兵有粮",
      when:"1449年 · 监国、即位与备守",area:"北京城区 · 东面通州 · 周边州县",
      bounds:[116.12,39.66,116.82,40.15],view:[116.52,39.92,1.08],context:plain,initial:[],
      caption:"通州在城东 · 居民入城方位示意",
      mapPlaces:[capital,guide("tongzhou","通州粮仓","通州当时存有粮食。于谦主张先让官军到这里领粮，把盈余用于运输。",bio),northGate],
      lead:"先看城东通州的粮，再把镜头推近北京，辨认九门与城外居民的位置。",
      spoken:[
        line("朝中有人主张退到南京。于谦说，北京是朝廷所在，这时往南退，北边就更难守了。皇太后先让英宗的弟弟朱祁钰主持朝政。各地还等着号令，朱祁钰随后即位，就是景泰帝。"),
        line("于谦升任兵部尚书。原来守京的兵损失得多，他催调河南、山东等地的兵，又请招募当地民兵，修整兵器甲胄。城东通州的仓里有粮，他请官军到通州领取，把城外邻近的居民移进城。"),
        line("朝廷还要把守军分到九个城门外。于谦和将领一起出城迎敌。这就是为什么接下来要认三处地方：北面的德胜门，西面的西直门，还有城西南的旧彰义门。"),
      ],
      actions:[
        label(["beijing"]),
        focus("beijing","beijing-or-leave","official","京师还有一条路可选 · 留守","于谦反对南迁",at("于谦说",4200)),
        focus("beijing","jing-enthroned","official","朱祁钰 · 先监国，再即位","明朝有了在京主持军政的皇帝",at("朱祁钰随后即位",13700)),
        focus("beijing","yu-mobilizes","soldier","调外地军队 · 招民兵 · 修兵械","京营受损，从周边各地补充兵力",at("他催调河南、山东",22000)),
        label(["tongzhou"],at("城东通州",30200)),
        clear(at("他请官军到通州领取",33100)),
        route(["tongzhou","beijing"],"supply","由通州向西送粮",at("他请官军到通州领取",33100),
          {traveler:"supply",...until("朝廷还要把守军",38800)}),
        route(["outerTown","fucheng"],"survivors","城外居民进入京城",at("居民移进城",36500),
          {traveler:"refugees",...until("北面的德胜门",47200)}),
        oldWall(at("九个城门外",39700)),
        steer("看北京当时的内城。后来才修的南外城还不存在。",[116.405,39.935,1.30],at("九个城门外",39700)),
        label(["desheng","xizhi","zhangyi"],at("北面的德胜门",47200),{stagger:710}),
      ],
      people:[yu,jing,person("京师及城外军民","守城与避难者","官军从通州领粮，邻近外郭的居民被安排入城，部分人在接下来的战斗里参与抵抗。")],
      sources:[bio,defense,cityHistory,suburb],
    }),
    frame({
      phase:"action",heading:"紫荆关失守，瓦剌从西南逼近京师",
      when:"1449年 · 农历十月，紫荆关被攻破",area:"紫荆关 · 京师西南",
      bounds:westApproach,view:[115.86,39.73,1.04],mapPlaces:[pass,capital],
      lead:"土木堡在北京西北。到了秋天攻京，瓦剌这次由北京西南面的紫荆关进来。",
      spoken:[
        line("土木堡失利是在北京西北。到了农历十月，也先攻北京，走的是西南面的另一处关口。这里是紫荆关，今天在河北易县西北。"),
        line("关被攻破，守关的孙祥战死，瓦剌军继续逼近京城。朝廷此前已让诸将分守九门，于谦和石亨负责德胜门一带。下一幕把镜头放到城墙边。"),
      ],
      actions:[
        label(["beijing","zijingguan"]),
        focus("zijingguan","pass-location","pass","紫荆关 · 位于北京西南","这一次从这里进京畿，和土木堡回师方向不同",at("这里是紫荆关",8300)),
        focus("zijingguan","pass-lost","fort","紫荆关失守 · 孙祥战死","守关者挡不住南下的瓦剌兵",at("守关的孙祥战死",14900),"army"),
        route(["zijingguan","beijing"],"army","瓦剌由西南逼近",at("瓦剌军继续逼近京城",17300),{traveler:"rider"}),
        focus("beijing","enemy-near-capital","fort","北京 · 守军已分守城门","于谦与石亨在德胜门一带",at("分守九门",21400)),
      ],
      people:[yu,shi,esen,person("孙祥","紫荆关守将","据景帝本纪，紫荆关失守时战死。")],
      sources:[bio,defense,cityHistory],
    }),
    frame({
      phase:"action",heading:"从德胜门到城西南，守军和百姓一起挡住了瓦剌",
      when:"1449年 · 农历十月，北京保卫战",area:"德胜门 · 西直门 · 城西南",
      bounds:oldCity,view:[116.391,39.925,1.06],context:plain,initial:[],
      caption:"明内城轮廓与旧彰义门地望示意",mapPlaces:[northGate,westGate,oldGate],
      lead:"从城北德胜门，看到城西西直门，再找城西南旧彰义门一带的居民。",
      spoken:[
        line("城北的德胜门遇敌时，有石亨和范广率兵抵挡。瓦剌军又到西直门，孙镗等人迎击。到了城西南旧彰义门一带，守将武兴战死，记载说居民爬上屋顶，拿砖石帮着抵抗。援兵来到以后，瓦剌军退开。"),
        line("双方相持数日，也先没有拿下北京。附近仍有人惊惶南逃。兵部侍郎吴宁请把胜讯传出去，先让各地知道京城还守着。"),
      ],
      actions:[
        oldWall({}),label(gates),
        focus("desheng","desheng-holds","fort","德胜门 · 石亨、范广率兵迎击","于谦与诸将已在城外布防",at("石亨和范广率兵抵挡",2400)),
        route(["desheng","xizhi"],"army","由北门转向城西",at("瓦剌军又到西直门",5150),
          {traveler:"rider",...until("到了城西南",8500)}),
        focus("xizhi","xizhi-holds","soldier","西直门 · 孙镗等守军迎击","瓦剌转向西侧后仍被抵住",at("孙镗等人迎击",6750)),
        label(["zhangyi"],at("到了城西南",8500)),
        steer("旧彰义门一带在内城九门之外。图点只标大致街区。",[116.382,39.885,1.03],at("旧彰义门一带",9980)),
        focus("zhangyi","civilians-help","resident","城西南 · 居民上屋投砖石","守将武兴战死，记载未留居民姓名",at("居民爬上屋顶",14600)),
        focus("beijing","city-stands","fort","北京守住了","守军击退城外来兵，外援也在接近",at("也先没有拿下北京",24200)),
        focus("beijing","news-sent-out","letter","吴宁请求把胜讯传给各地","城已解围，附近仍有人惊惶南逃",at("兵部侍郎吴宁",28100)),
      ],
      people:[yu,shi,person("范广、孙镗、武兴","守城军官","范广、孙镗分别参与北门与西门的守御。武兴在城西南作战时死难。"),
        person("城西南的居民","在交战处帮忙的城民","《明史》于谦传写他们上屋投掷砖石，姓名未载。"),
        person("吴宁","兵部侍郎","守城时协理军务，战后建议宣布捷报，安抚近畿居民。")],
      sources:[bio,defense,cityHistory,suburb],
    }),
    frame({
      phase:"action",heading:"英宗回城以后，北京同时住着两位皇帝",
      when:"1449—1457年初 · 撤军、英宗归来与皇储变化",area:"紫荆关 · 居庸关 · 北京南宫",
      bounds:capitalRegion,view:[115.94,39.82,1.03],initial:beforeBattle,
      caption:"1440—1449年样本 · 撤军按节点示意",mapPlaces:[pass,capital,palace],
      lead:"跟着迎回英宗的路线进城。景泰帝仍在宫中主政，英宗住进南宫。",
      spoken:[
        line("也先听说外地援军快到了，怕退路被切断，挟着英宗走良乡，由紫荆关向西撤出。英宗仍被扣在瓦剌。"),
        line("到了第二年，也先同意放英宗回来。明朝派杨善、赵荣等出使。英宗自北而归，经过居庸关，进了北京。景泰帝仍是皇帝，哥哥称太上皇，住进宫城东南的南宫。"),
        line("守城时和于谦共事的石亨，后来上书推荐于谦的儿子于冕。于谦说，军中还有真正立功却没获举荐的士卒，不能因为他是自己的儿子就给他官。石亨听后更不满。"),
        line("皇位以后由谁接，也一直在变。景泰帝改立自己的儿子朱见济。这个孩子后来去世，皇太子的位置空着。到了景泰八年，景泰帝病重。两位曾经在位的兄弟，还在同一座城里。"),
      ],
      actions:[
        label(["beijing","liangxiang","zijingguan"]),
        route(["beijing","liangxiang","zijingguan"],"retreat","走良乡向西撤出",at("挟着英宗走良乡",4500),
          {traveler:"rider",...until("到了第二年",9400)}),
        {type:"territory-context",places:afterBattle,highlight:afterBattle,caption:"1450年代疆域样本 · 会见地未详",...at("到了第二年",9400)},
        label(["juyongguan"],at("经过居庸关",19000)),
        route(["beijing","juyongguan","northApproach"],"envoy","使者出关往北",at("派杨善、赵荣等出使",5600),
          {traveler:"rider",...until("英宗自北而归",8100)}),
        route(["northApproach","juyongguan","beijing"],"survivors","英宗经居庸关南归",at("英宗自北而归",8100),{traveler:"party"}),
        focus("juyongguan","ying-back-pass","pass","居庸关 · 奉命迎上皇","明使北去，英宗南回",at("经过居庸关",10200)),
        label(["nanpalace"],at("住进宫城东南的南宫",16600)),
        focus("nanpalace","ying-south-palace","house","太上皇住入南宫","景泰帝仍主持朝政",at("住进宫城东南的南宫",16600)),
        focus("beijing","yu-refuses-family-credit","soldier","于谦谢绝给儿子官职","他请先看未获举荐的军中士卒",at("军中还有真正立功",25800)),
        focus("beijing","crown-prince-vacant","tablet","储位空缺 · 景泰帝病重","朱见济早逝，1457年初尚未再立皇太子",at("皇太子的位置空着",42300)),
      ],
      people:[ying,jing,yu,shi,person("杨善、赵荣","奉命出使的明朝官员","出使瓦剌期间促成英宗归来。")],
      sources:[bio,defense,palaceHistory,atlas],
    }),
    frame({
      phase:"action",heading:"从南宫到东华门，几条街间换了皇帝",
      when:"1457年 · 景泰八年正月",area:"北京南宫 · 东华门 · 奉天门",
      bounds:imperialCity,view:[116.4005,39.911,1.06],context:plain,initial:[],
      caption:"按《英宗实录》标节点 · 南宫取区域约位",mapPlaces:[palace,eastGate,
        guide("fengtian","奉天门","今太和门一带。夺门路线示意南宫、东华门与奉天门朝会区域的关系。",palaceRoute)],
      lead:"这次镜头留在宫城东南。夺门之变是同一座京城里的复位行动。",
      spoken:[
        line("景泰帝病重时，石亨、宦官曹吉祥、徐有贞等人商议迎英宗复位。有人是昔日一起守过城的将领，也有人当年主张南迁。天没亮，一行人带兵去南宫迎英宗。"),
        line("现存的官修记录把路线写了出来：从南宫出来，经宫城东侧的东华门，到奉天门朝会区域。群臣进来时，英宗已重新登上御座。后来这件事被称作夺门之变。"),
        line("复位者很快抓了于谦，还有当过大学士的王文。史书说，他们被指控要迎接外地藩王的儿子来继承皇位。守北京时分兵把门的人，如今要回答自己有没有图谋改立皇帝。"),
      ],
      actions:[
        label(["nanpalace"]),
        focus("nanpalace","stone-coalition","official","石亨、曹吉祥、徐有贞等","景泰帝病重，几人迎英宗复位"),
        label(["donghuamen","fengtian"],at("经宫城东侧的东华门",18000)),
        clear(at("从南宫出来",16600)),
        route(["nanpalace","donghuamen","fengtian"],"army","南宫 → 东华门 → 奉天门一带",at("从南宫出来",16600),
          {traveler:"party",travelMs:4900,...until("复位者很快抓了于谦",29200)}),
        focus("fengtian","ying-takes-throne","official","英宗在宫中复位","景泰朝结束，随后改元天顺",at("英宗已重新登上御座",23600),"army"),
        focus("fengtian","yu-wang-arrest","custody","于谦、王文 · 被逮捕","两人被控迎立另一宗室，尚在定案",at("复位者很快抓了于谦",29200),"army"),
      ],
      people:[ying,jing,yu,shi,person("徐有贞、曹吉祥","复位一方的官员和宦官","徐有贞从前名徐珵，曾建议南迁。两人参与迎回英宗。")],
      sources:[restoration,defense,bio,palaceHistory,palaceRoute],
    }),
    frame({
      phase:"action",heading:"当年守城的功还在，案子却定成了死罪",
      when:"1457年 · 天顺初年的案件",area:"北京 · 宫城及京师",
      bounds:oldCity,view:[116.404,39.929,1.07],context:plain,initial:[],
      caption:"案情以京师定位 · 不复原审判或处刑地点",mapPlaces:[capital,shrine],
      lead:"把战功、指控和最后的决定放在同一座城里看。",
      spoken:[
        line("都御史萧惟祯把案子定为谋逆，判了死刑。王文急着申辩。于谦觉得，石亨等人既然早有决定，再辩也没用。后来的《明史》记下，英宗一度犹豫，因为于谦确实有守城的功。"),
        line("徐有贞进言，说不杀于谦，这次复位就没法名正言顺。英宗最后批准。于谦和王文被处死，于谦的家人受到牵连，儿子于冕被发去戍边。"),
        line("抄家的人打开一间锁得很紧的正室，里头是景泰帝赏给于谦的蟒衣和剑器。后来英宗看到继任兵部尚书陈汝言被查出许多赃物，按本传的记载，他说。"),
        line(quote.text,"quote"),
      ],
      actions:[
        oldWall({}),
        focus("beijing","case-sentence","tablet","京师 · 案子以谋逆定罪","王文抗辩。史传所记的问答来自后出的叙述",at("把案子定为谋逆",2200),"army"),
        focus("beijing","ying-hesitates","official","英宗知道于谦有守城之功","最终仍批准死刑",at("英宗一度犹豫",12900)),
        focus("beijing","execution","custody","于谦、王文被处死","于谦家人被牵连，儿子于冕被发戍",at("于谦和王文被处死",22500),"army"),
        label(["capitalShrine"],at("抄家的人打开",30200)),
        focus("capitalShrine","cupboard","chest","锁着的正室 · 蟒衣与剑器","《明史》记抄查所见，点取今旧居纪念地",at("蟒衣和剑器",38000)),
        {type:"float",voice:true,...at(quote.text,49500)},
      ],
      people:[yu,ying,person("王文","与于谦同案的大学士","面对迎立外藩的指控申辩，仍被判死。"),
        person("于冕","于谦的儿子","父亲被处死后被发往戍所，成化初年获复官。")],
      sources:[bio,restoration,palaceRoute,capitalShrine],
    }),
    frame({
      phase:"aftermath",heading:"有人来哭祭，有人把灵柩送回杭州",
      when:"1457—1458年 · 收殓和归葬",area:"北京 · 杭州三台山",
      bounds:northSouth,view:[116.73,36.52,1.12],context:plain,initial:[],
      caption:"归葬路线用起讫地示意 · 途中停靠未详",mapPlaces:[shrine,tomb],
      lead:"先留在京师，看谁来祭奠和收殓，再跟着灵柩南下杭州。",
      spoken:[
        line("来哭祭的人里，有一位曾在曹吉祥手下当差的军官，叫朵儿。他带酒到于谦受刑的地方祭拜。曹吉祥打了他，据《明史》记载，他第二天又去了。","resolution"),
        line("负责收殓的是都督陈逵。次年灵柩南归，女婿朱骥参与送葬。地图从北京一直向南，到钱塘，也就是今天杭州。于谦葬在西湖三台山一带。","memory"),
      ],
      actions:[
        label(["beijing"]),
        focus("beijing","duoer-mourns","jug","朵儿带酒哭祭","受罚以后，第二天再来",at("叫朵儿",5800)),
        focus("beijing","chen-collects","person","陈逵收殓于谦遗体","《明史》另记女婿朱骥送归安葬",at("负责收殓的是都督陈逵",14000)),
        clear(at("灵柩南归",17800)),
        route(["beijing","lakeside"],"survivors","自京师南归杭州",at("灵柩南归",17800),{traveler:"party",travelMs:5100}),
        steer("由北京拉向江南。灵柩归到于谦故乡的西湖旁。",[117.79,34.53,1.06],at("地图从北京一直向南",23500)),
        label(["lakeside"],at("于谦葬在西湖",28700)),
        focus("lakeside","tomb-hangzhou","stele","杭州三台山 · 于谦归葬","史书记下1458年归葬杭州",at("于谦葬在西湖",28700)),
      ],
      people:[person("朵儿","曾隶曹吉祥的指挥","到行刑地哭祭，遭惩罚以后仍再去。"),
        person("陈逵","明朝都督","收殓遗体，使遗体得以归葬。"),
        person("朱骥","于谦女婿","《明史》吴宁传记他送于谦灵柩归葬。")],
      sources:[bio,restoration,hangzhouShrine],
    }),
    frame({
      phase:"aftermath",heading:"从冤案到墓祠，再看明朝的人怎样守住别处",
      when:"1460年代以后 · 昭雪、祭告与纪念",area:"杭州三台山 · 北京东城 · 徐州与沛县",
      bounds:northSouth,view:[119.3,31.4,1.41],context:plain,initial:[],
      caption:"北京与杭州各有纪念地 · 近旁地名取今地",
      mapPlaces:[tomb,shrine],
      lead:"看看后来从朝中到乡里，哪些人把于谦的名字接着留了下来。",
      memory:"于冕申诉、朝廷谕祭，杭州三台山墓祠与北京东城祠堂至今可寻。",
      spoken:[
        line("英宗死后，宪宗即位。于冕获赦，上书为父亲诉冤，朝廷为于谦恢复名誉。成化二年，本纪记下一次谕祭，也记下朝廷恢复了于冕的官职。","memory"),
        line("到了弘治年间，杭州墓旁设了旌功祠。今天到西湖三台山，还能找到于谦墓；在北京东城也能找到纪念他的于谦祠。一处在他守过的城，一处在他归葬的故乡。","memory"),
        line("下一段，我们从京城换到地方。沿江河去徐州、沛县，也到东南海边，看明朝的人怎样治河、守海，维持城里乡间的日子。"),
      ],
      actions:[
        label(["lakeside"]),
        focus("lakeside","name-cleared","tablet","成化初年 · 于冕为父申诉","1466年，朝廷谕祭于谦，并复于冕官",at("于冕获赦",5800)),
        focus("lakeside","hangzhou-memorial","stele","三台山 · 杭州墓祠","弘治年间设旌功祠，后来多次修复",at("杭州墓旁设了旌功祠",19100)),
        label(["capitalShrine"],at("在北京东城",26400)),
        steer("镜头向北拉远。杭州的墓与北京的祠，标出两地的记忆。",[117.2,36.8,.96],at("在北京东城",26400)),
        focus("capitalShrine","beijing-memorial","stele","北京东城 · 于忠肃公祠","地址在西裱褙胡同一带",at("找到纪念他的于谦祠",27400)),
        clear(at("沿江河去徐州、沛县",39500)),
        steer("沿京杭之间转向徐州、沛县一带，接着看治河。",[117.7,34.3,1.28],at("沿江河去徐州、沛县",39500)),
        label(["xuzhou","peixian"],at("沿江河去徐州、沛县",39500)),
        focus("peixian","next-river","water","下一站 · 徐州与沛县","接到潘季驯治河",at("怎样治河",41900)),
      ],
      people:[person("于冕","于谦之子","成化初年获赦，为父申诉，后来恢复官职。")],
      relatedStories:[{id:"guard-middle-yu-qian-beijing",label:"读守北京的另一篇记录"},{id:"emotion-fl-pan-jixun",label:"接读潘季驯治河"}],
      sources:[bio,vindication,hangzhouShrine,capitalShrine],
    }),
  ];
}
