import {liuYuTerritories} from "./liu-yu-territories.mjs";

export const liuYuId = "civilian-jin-changan-fathers";

const song = ["《宋书》卷六十一 · 刘义真传","https://www.shidianguji.com/book/NGJ8924119990125431003/chapter/1lq09dsdzyaer"];
const annals = ["《宋书》卷二 · 武帝纪中","https://zh.wikisource.org/zh-hant/宋書/卷2"];
const before = ["《资治通鉴》卷一百一十八 · 东晋进兵关中","https://wk.100ke.info/zh-hans/資治通鑑_(四庫全書本)/卷118"];
const after = ["《资治通鉴》卷一百一十九 · 晋军撤出关中","https://zh.wikisource.org/zh-hant/資治通鑑/卷119"];
const study = ["中央研究院文哲所 · 〈見與不見的戰爭〉，北伐路线图","https://www.litphil.sinica.edu.tw/bulletin/49/49-1-40.pdf#page=9"];
const site = ["中国社会科学网 · 汉长安城的沿用与考古","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552697.shtml"];
const jinHistory = ["《晋书》卷一百三十 · 赫连勃勃载记","https://zh.wikisource.org/wiki/晉書/卷130"];
const generals = ["《宋书》卷四十八 · 朱龄石、傅弘之传","https://zh.wikisource.org/zh-hant/宋書_(四庫全書本)/卷048"];
const kuai = ["《宋书》卷四十九 · 蒯恩传","https://zh.wikisource.org/zh-hant/宋書/卷49"];
const yao = ["《晋书》卷一百一十六 · 姚苌载记","https://zh.wikisource.org/wiki/晉書/卷116"];
const shaanxi = ["《陕西省志·大事记》· 淝水战后及后秦建国","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923616206405975.pdf#page=94"];
const tongwan = ["陕西师范大学 · 修筑统万城","https://heshan.snnu.edu.cn/info/1041/2979.htm"];
const songFounding = ["《宋书》卷三 · 刘裕称帝","https://zh.wikisource.org/wiki/宋書/卷3"];
const northernSong = ["故宫博物院 · 赵匡胤","https://www.dpm.org.cn/lemmas/242238.html"];
const weiAnnals = ["《魏书》卷三 · 太宗纪","https://zh.wikisource.org/wiki/魏書/卷3"];
const weiRiver = ["《魏书》卷二十五 · 长孙嵩传","https://www.shidianguji.com/book/NGJ892412004000380218072/chapter/1lwywtkweu4hf"];
const pingchengSite = ["中国社会科学网 · 汉魏两晋南北朝都城模式及其演变","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552600.shtml"];
const westernQin = ["临夏州博物馆 · 西秦迁都枹罕","https://www.lxzbwg.cn/Article/Content?ItemID=44a7e093-c1bc-416b-8478-a82de69099e4"];
const qifu = ["《晋书》卷一百二十五 · 乞伏炽磐载记","https://zh.wikisource.org/wiki/晉書/卷125"];
const liangs = ["中国甘肃网 · 何为“五凉”","https://story.gscn.com.cn/system/2023/02/02/012900661.shtml"];
const jiuquanHistory = ["甘肃文旅 · 西凉王李暠对敦煌酒泉的经营","https://www.gswbj.gov.cn/a/2023/02/16/16474.html"];
const yan = ["《读史方舆纪要》卷三 · 冯跋据和龙","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷三"];
const rouranHistory = ["《魏书》卷一百零三 · 蠕蠕传","https://zh.wikisource.org/wiki/魏書/卷103"];
const neighbors = ["中央研究院文哲所 · 魏晋南北朝周边民族大事年表","https://www.litphil.sinica.edu.tw/newsletter/123/123-95-150.pdf#page=15"];
const chouchiHistory = ["《蜀鉴》卷六 · 杨盛攻取祁山","https://www.shidianguji.com/book/CADAL01036289/chapter/1lchofyetxy4q"];
const shapes = ["Cliopatria v0.2.1 · 416、417年疆域估计（CC BY 4.0）","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];

const scene = {places:{
  jiankang:{name:"建康 · 今南京",coords:[118.79,32.06],labelSide:"left"},
  pengcheng:{name:"彭城 · 今徐州",coords:[117.185,34.265],labelSide:"left"},
  xuchang:{name:"许昌一带",coords:[113.852,34.037],precision:"region"},
  luoyang:{name:"洛阳 · 汉魏故城一带",coords:[112.62,34.72],precision:"region"},
  hongnong:{name:"弘农 · 今灵宝一带",coords:[110.91,34.69],precision:"region"},
  tongguan:{name:"潼关一带",coords:[110.292,34.606],precision:"region"},
  weiMouth:{name:"黄河与渭水交汇一带",coords:[110.25,34.605],precision:"region"},
  weiWater:{coords:[109.54,34.52],precision:"region"},
  weiBridge:{name:"渭桥一带 · 桥址未详",coords:[109.03,34.40],precision:"region"},
  changan:{name:"长安 · 汉长安故城",coords:[108.867,34.316],labelSide:"left"},
  longshang:{name:"陇山以西 · 故乡未详",coords:[106.87,34.66],precision:"region",labelSide:"left"},
  qingni:{name:"青泥 · 蓝田一带",coords:[109.32,34.11],precision:"region"},
  pingcheng:{name:"平城 · 今山西大同",coords:[113.30,40.09],precision:"region"},
  helong:{name:"和龙 · 今辽宁朝阳",coords:[120.45,41.58],precision:"region"},
  fuhan:{name:"枹罕 · 今甘肃临夏一带",coords:[103.12,35.58],precision:"region"},
  guzang:{name:"姑臧 · 今甘肃武威",coords:[102.63,37.93],precision:"region"},
  jiuquan:{name:"酒泉 · 今甘肃酒泉",coords:[98.494,39.733],precision:"region"},
  chouchi:{name:"仇池 · 今甘肃西和一带",coords:[105.35,33.78],precision:"region"},
  qishan:{name:"祁山 · 今甘肃礼县一带",coords:[105.40,34.14],precision:"region"},
  nearRiver:{name:"黄河北岸 · 方位示意",coords:[115.40,36.84],precision:"region"},
  tongwan:{name:"统万城 · 今陕西靖边",coords:[108.856,38.001],labelSide:"left"},
  northApproach:{name:"关中以北 · 进军方位",coords:[108.93,35.8],precision:"region"},
  jinBefore:{coords:[116.0,31.15]},jinAfter:{coords:[114.32,32.65]},
  qin:{coords:[109.65,35.52]},wei:{coords:[114.68,38.05]},xia:{coords:[108.15,37.7]},westQin:{coords:[104.55,36.42]},
  northYan:{coords:[119.18,40.61]},rouran:{name:"漠北草原 · 区域示意",coords:[111.05,44.35],precision:"region"},
  tuyuhun:{name:"青海一带 · 区域示意",coords:[98.85,36.95],precision:"region"},
}};
const bounds = [91,24,128,47];
const cameraView = ([lon,lat,zoom]) => [lon,lat,zoom*1.32];
const wide = [112.5,34.0,1.15];
const central = [112.82,34.53,2.95];
const passes = [110.38,34.62,4.4];
const guanzhong = [109.72,34.42,5.3];
const stay = [108.85,34.44,5.9];
const retreat = [109.31,34.24,5.7];
const north = [109.27,35.15,3.4];
const initial = ["jinBefore","qin","wei","xia","westQin"];
const surroundings = [...initial,"northYan","rouran","tuyuhun"];
const taken = ["jinAfter","wei","xia","westQin"];
const contextMap = {
  replaceTerritories:true,territories:liuYuTerritories,principal:"jinBefore",region:[107,32,120,38],
  locatorOverview:"建康、洛阳与关中",caption:"416年例 · 东晋与后秦",
  references:[
    {place:"jinBefore",name:"东晋",idleLabel:"东晋",color:"#b9754f",tone:"wu"},
    {place:"jinAfter",name:"东晋",idleLabel:"东晋",color:"#b9754f",tone:"wu"},
    {place:"qin",name:"后秦",idleLabel:"后秦",color:"#798d79",tone:"yue"},
    {place:"wei",name:"北魏",idleLabel:"北魏",color:"#6e889b",tone:"yue"},
    {place:"xia",name:"赫连夏",idleLabel:"赫连夏",color:"#9a8198",tone:"yue"},
    {place:"westQin",name:"西秦",idleLabel:"西秦",color:"#a89872",tone:"yue"},
    {place:"northYan",name:"北燕",color:"#a49a69",tone:"yue"},
    {place:"rouran",name:"柔然",color:"#8d9c70",tone:"yue"},
    {place:"tuyuhun",name:"吐谷浑",color:"#7b9a91",tone:"yue"},
  ],
};
const places = [
  {label:"建康",title:"建康 · 东晋朝廷在今南京一带",description:"刘裕出兵时，刘穆之留在建康主持后方。刘裕离开长安后，先向东返回彭城。",source:annals},
  {label:"洛阳",title:"洛阳 · 晋军先取得的旧都",description:"王镇恶、檀道济一路由许昌向西。图上以汉魏洛阳故城一带标示，虚线连接已知地点。",source:study},
  {label:"长安",title:"长安 · 后秦沿用的汉长安故城",description:"长安标在汉长安城遗址一带。渭桥、青泥等以区域标示，行军线为大致方向。",source:site},
  {label:"父老与流人",title:"三秦父老与陇上流人 · 《宋书》卷六十一",description:"父老到门前挽留刘裕，寄居关中的陇上流人盼返乡。指向陇山以西的箭头表示愿望，史书没有交代他们有没有回到家乡。",source:song},
];
const factions = {
  qin:{label:"后秦",title:"后秦 · 姚氏在关中建立的秦",description:"秦始皇统一六百多年后，关中又有政权以秦为国号。383年，前秦苻坚在淝水败给东晋。原属前秦的姚苌次年自立，386年在长安称帝，国号大秦，史称后秦。417年姚泓降晋，后秦灭亡。",source:yao},
  xia:{label:"赫连夏",title:"赫连夏 · 赫连勃勃建立的大夏",description:"先秦的夏朝见于导览开头。这里是十六国的夏，407年由赫连勃勃建立。统万城在今陕西靖边，始筑于413年，后来成为夏的都城。418年夏军从东晋手中夺得长安。",source:tongwan},
  westQin:{label:"西秦",title:"西秦 · 乞伏氏，都城枹罕",description:"西秦是乞伏氏建立的政权。当时在位的是乞伏炽磐，都城枹罕在今甘肃临夏。414年取乐都、灭南凉，向青海东部扩张。",source:westernQin},
  wei:{label:"北魏",title:"北魏 · 拓跋氏，都城平城",description:"拓跋珪迁都平城（今大同）。416年在位的是拓跋嗣。刘裕北伐时，北魏军列兵黄河北岸，双方交战。",source:weiAnnals},
  northYan:{label:"北燕",title:"北燕 · 冯跋，都城和龙",description:"当时冯跋主政，驻和龙，也称龙城，在今辽宁朝阳一带。位置在北魏东北。",source:yan},
  rouran:{label:"柔然",title:"柔然 · 漠北草原上的政权",description:"活动于更北的漠北草原。416年前后由大檀统领，北魏北面仍有与柔然相接的边防。",source:rouranHistory},
  northLiang:{label:"北凉",title:"北凉 · 沮渠蒙逊，都城姑臧",description:"沮渠蒙逊掌北凉，迁都姑臧，在今甘肃武威。这一幕用都城标示北凉的位置。",source:liangs},
  westLiang:{label:"西凉",title:"西凉 · 李暠，都城酒泉",description:"李暠在敦煌建立西凉，后来迁都酒泉。416年，酒泉和敦煌所在的河西西段仍在西凉手中。这一幕以酒泉定位。",source:jiuquanHistory},
  tuyuhun:{label:"吐谷浑",title:"吐谷浑 · 青海一带的政权",description:"主要活动在青海一带，当时的首领是树洛干。西秦与吐谷浑在陇右西面也发生过战争。",source:neighbors},
  chouchi:{label:"仇池",title:"仇池 · 杨盛的陇南势力",description:"杨氏据仇池一带。在刘裕北伐的同一年，仇池首领杨盛攻下后秦的祁山。地图以仇池和祁山一带定位。",source:chouchiHistory},
  song:{label:"刘宋",title:"刘宋 · 南朝的第一个朝代",description:"420年刘裕代晋建宋，定都建康，史称刘宋。宋辽金元段里的宋从960年赵匡胤建立北宋讲起，两次建国相隔540年。",source:songFounding},
};
const say = (text,kind="narration") => ({text,kind});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const tab = (beat,title,detail) => ({beat,title,detail});
const person = (name,role,summary) => ({name,role,summary});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography",options={}) =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing,...options});
const clear = timing => ({type:"focus-clear",...timing});
const hint = (guidance,timing,view) => ({type:"guidance",guidance,view:view && cameraView(view),...timing});
const route = (path,tone,traveler,direction,timing,options={}) => ({
  type:"route",paths:[path],tone,traveler,direction,approximate:true,compact:true,arrow:true,travelMs:4000,...timing,...options,
});
const territory = (places,highlight,timing,caption) => ({type:"territory-context",places,highlight,caption,...timing});
const bearing = (from,to,direction,timing,tone="geography") => ({
  type:"bearing",paths:[[from,to]],direction,approximate:true,arrow:true,tone,...timing,
});
const chain = (place,beat,rows,active,timing) => ({type:"person-chain",place,beat,rows,active,...timing});
const holdRows = [{name:"刘裕",event:"东还彭城"},{name:"刘义真",event:"留镇长安"},{name:"王修",event:"辅佐留守"}];
const breakRows = [{name:"王镇恶",event:"被沈田子所杀"},{name:"沈田子",event:"被王修所杀"},{name:"王修",event:"被刘义真所杀"}];
const fathersWords = "长安十陵，是公家坟墓。";

function frame({phase,heading,when,where,lead,spoken,view=wide,guidePlaces=places,eraLabel="东晋末",...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel},
    spoken,scene,map:"yongjia",contextMap,physical_map:true,roomForEraRail:true,showStoryMarkers:false,
    shortSubtitles:true,speechPacing:"continuous",inlinePlayback:true,
    regionalCamera:{id:liuYuId,bounds,start:cameraView(view)},
    caption:contextMap.caption,mapGuide:{opening:lead,places:guidePlaces},initialTerritories:initial,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*229+410,1000),
    ...visual,
  };
}

export function liuYuEpisode() {
  return [
    frame({
      phase:"opening",heading:"祖逖北伐近百年后，东晋和后秦隔着半张地图",
      when:"416年 · 东晋末",where:"建康 · 洛阳 · 长安",
      lead:"先认东晋和后秦，再看关中以北的夏。",
      guidePlaces:[places[0],factions.qin,factions.xia],
      stageBeats:[tab("jin","东晋","建康"),tab("qin","后秦","姚氏在长安"),tab("north","赫连夏","陕北统万城")],
      spoken:[
        say("祖逖病逝于雍丘近百年后，东晋的朝廷还在长江边的建康。此时掌握军政的是刘裕，这次由他领军北上。","context"),
        say("往西北看，关中是后秦的地盘。前秦的苻坚在淝水败给东晋。原属前秦的将领姚苌后来在长安称帝，国号也叫秦，史书把姚氏的秦叫作后秦。","context"),
        say("到四百一十六年，后秦仍控制长安和东面的洛阳。姚兴去世，儿子姚泓接位，后秦陷入内争。","context"),
        say("再从长安往北看。赫连勃勃在四百零七年建立的夏，史书也叫赫连夏。他在今天陕西靖边一带修建统万城，那里后来成了夏的都城。","context"),
      ],
      actions:[
        light(["jiankang","luoyang","changan"],{stagger:170}),
        territory(initial,["jinBefore"],at("东晋的朝廷还在长江边的建康",2600,2480)),
        focus("jiankang","jin","official","东晋 · 都城建康","刘裕主持军政，领军北上",at("东晋的朝廷还在长江边的建康",2600,2480),"envoy",{placement:"below"}),
        territory(initial,["qin"],at("关中是后秦的地盘",11236,1240)),
        focus("changan","qin","fort","长安 · 姚氏后秦","前秦是苻氏的秦",at("关中是后秦的地盘",11236,1240),"army",{placement:"below"}),
        focus("changan","qin","official","416年 · 姚泓接位","姚兴去世，后秦陷入内争",at("儿子姚泓接位",31459,5700),"army",{placement:"below"}),
        hint("沿长安往北，看赫连夏修建的统万城。",at("再从长安往北看",34764),[110.5,36.15,1.42]),
        territory(initial,["xia","wei"],at("赫连勃勃在四百零七年建立的夏",36424,1660)),
        focus("tongwan","north","fort","赫连夏 · 统万城","都城在今陕西靖边",at("赫连勃勃在四百零七年建立的夏",36424,1660),"message",{placement:"below"}),
        light(["tongwan"],at("陕西靖边一带修建统万城",42064,7300)),

      ],
      people:[person("刘裕","东晋将领","掌握东晋军政。416年领军北伐后秦。"),person("姚泓","后秦末代君主","继姚兴而立，次年在长安向晋军投降。")],
      sources:[before,annals,yao,shaanxi,tongwan,shapes],
    }),
    frame({
      phase:"context",heading:"平城的北魏、东北的北燕、草原上的柔然",
      when:"416年 · 北方政权并立",where:"平城 · 和龙 · 漠北草原",view:[113.3,39.7,1.06],
      caption:"416年例 · 北方格局与已知都城",
      initialTerritories:surroundings,
      lead:"把地图移到北方，先找平城，再看东北和草原。",
      guidePlaces:[factions.wei,factions.northYan,factions.rouran],
      stageBeats:[tab("wei","北魏","平城"),tab("yan","北燕","和龙"),tab("rouran","柔然","漠北")],
      spoken:[
        say("往东北移到平城，也就是今天山西大同。这里是北魏的都城。开国的拓跋珪已经去世，四百一十六年在位的是拓跋嗣。","context"),
        say("刘裕北伐时，晋军水路上要走黄河。北魏在黄河北岸布兵，双方后来交战，所以刘裕西行还要面对北魏。","context"),
        say("再沿地图往东北看，冯跋统治的北燕在和龙，也叫龙城，就是今天辽宁朝阳一带。","context"),
        say("更北的漠北草原是柔然的活动范围，当时由大檀统领。看过北面，再把地图向西移。","context"),
      ],
      actions:[
        territory(surroundings,["wei"],at("往东北移到平城",120)),
        focus("pingcheng","wei","fort","北魏 · 都城平城","今山西大同，416年由拓跋嗣统治",at("这里是北魏的都城",3880,3760),"envoy",{placement:"below"}),
        focus("nearRiver","wei","soldier","北魏军 · 黄河北岸","晋军借道黄河时，两军曾交战",at("北魏在黄河北岸布兵",14671,3300),"army",{placement:"below"}),
        hint("北魏在晋军水路的北侧。",at("晋军水路上要走黄河",12611,1240),[114.2,38.5,1.28]),
        hint("向东北移到和龙，今辽宁朝阳。",at("再沿地图往东北看",21215),[118.9,40.0,1.2]),
        territory(surroundings,["northYan"],at("冯跋统治的北燕",23135,1920)),
        focus("helong","yan","fort","北燕 · 都城和龙","冯跋主政，今辽宁朝阳一带",at("冯跋统治的北燕",23135,1920),"geography",{placement:"below"}),
        hint("再往北看漠北草原。",at("更北的漠北草原",29244),[112.4,42.4,1.06]),
        territory(surroundings,["rouran"],at("柔然的活动范围",30704,1460)),
        focus("rouran","rouran","person","柔然 · 漠北草原","此时的统领是大檀，标示活动区域",at("柔然的活动范围",30704,1460),"geography",{placement:"below"}),
      ],
      sources:[weiAnnals,weiRiver,pingchengSite,yan,rouranHistory,shapes],
    }),
    frame({
      phase:"context",heading:"长安以西的西秦、河西两凉和周边势力",
      when:"416年 · 陇右、河西与陇南",where:"枹罕 · 姑臧 · 酒泉 · 青海 · 仇池",view:[103.9,36.2,1.32],
      caption:"416年例 · 北凉、西凉与仇池以地点标示",
      initialTerritories:surroundings,
      lead:"从关中往西辨认西秦、两凉，再回到祁山。",
      guidePlaces:[factions.westQin,factions.northLiang,factions.westLiang,factions.tuyuhun,factions.chouchi],
      stageBeats:[tab("westQin","西秦","枹罕"),tab("liang","河西两凉","武威、酒泉"),tab("tuyuhun","吐谷浑","青海一带"),tab("chouchi","仇池","甘肃陇南")],
      spoken:[
        say("回到长安，再往西看。关中是姚氏的后秦，陇右还有乞伏氏的西秦。西秦由乞伏炽磐统治，都城枹罕，在今天甘肃临夏一带。它前两年攻下乐都，灭了南凉。","context"),
        say("从临夏往西北，就进了河西走廊。北凉由沮渠蒙逊掌政，都城姑臧，也就是今天的武威。再往西是李暠的西凉，都城在酒泉，敦煌也在西凉手中。","context"),
        say("河西往南，青海一带还有吐谷浑，当时的首领是树洛干。它和西秦也交过战。","context"),
        say("再回到今天甘肃陇南一带。这里还有杨盛掌握的仇池。同一年，杨盛攻下后秦的祁山。","context"),
        say("由此回看关中。长安是后秦都城，东面是刘裕的主攻方向。接下来先沿东面的洛阳看晋军怎样进兵。","context"),
      ],
      actions:[
        territory(surroundings,["qin","westQin"],at("陇右还有乞伏氏的西秦",4860,4740)),
        focus("fuhan","westQin","fort","西秦 · 都城枹罕","乞伏炽磐主政，今甘肃临夏一带",at("西秦由乞伏炽磐统治",7620,7500),"message",{placement:"below"}),
        hint("北凉和西凉沿河西走廊东西并立。",at("从临夏往西北",17712),[100.65,38.56,1.54]),
        light(["guzang"],at("北凉由沮渠蒙逊掌政",21232,3520)),
        focus("guzang","liang","fort","北凉 · 都城姑臧","沮渠蒙逊掌政，今甘肃武威",at("北凉由沮渠蒙逊掌政",21232,3520),"army",{placement:"below"}),
        light(["jiuquan"],at("再往西是李暠的西凉",26872,9160)),
        focus("jiuquan","liang","fort","西凉 · 都城酒泉","李暠掌政；敦煌也属西凉",at("再往西是李暠的西凉",26872,9160),"envoy",{placement:"below"}),
        hint("从河西向南，看青海一带。",at("河西往南",33098),[100.83,36.54,1.28]),
        territory(surroundings,["tuyuhun"],at("青海一带还有吐谷浑",34118,1020)),
        focus("tuyuhun","tuyuhun","person","吐谷浑 · 青海一带","当时由树洛干统领",at("青海一带还有吐谷浑",34118,1020),"envoy",{placement:"below"}),
        hint("从青海向东看陇南的仇池。",at("再回到今天甘肃陇南一带",40337),[105.87,34.44,2.63]),
        light(["chouchi"],at("杨盛掌握的仇池",43177,2840)),
        focus("chouchi","chouchi","fort","仇池 · 杨盛","今甘肃陇南西和一带",at("杨盛掌握的仇池",43177,2840),"message",{placement:"below"}),
        bearing("chouchi","qishan","杨盛攻取祁山 · 方位",at("杨盛攻下后秦的祁山",45317,4980),"message"),
        clear(at("由此回看关中",47451)),
        hint("由边邻收回长安与洛阳，接回刘裕的主攻线。",at("由此回看关中",47451),central),
        territory(initial,["qin","jinBefore"],at("由此回看关中",47451)),
        bearing("luoyang","changan","晋军由东向西 · 洛阳到长安",at("东面是刘裕的主攻方向",50911,3460)),
      ],
      sources:[qifu,westernQin,liangs,jiuquanHistory,neighbors,chouchiHistory,shapes],
    }),
    frame({
      phase:"action",heading:"王镇恶、檀道济先取洛阳，晋军到了潼关却缺粮",
      when:"416—417年 · 由河南逼近关中",where:"许昌 → 洛阳 → 弘农 · 潼关",view:central,
      lead:"先向西取洛阳；再向西，到潼关前需要粮。",
      stageBeats:[tab("start","北伐出发","建康到彭城"),tab("advance","向西进兵","许昌到洛阳"),tab("luoyang","洛阳易手","守将归降"),tab("supply","弘农送粮","百姓送粮")],
      spoken:[
        say("刘裕率主力从建康出发，经彭城北上。晋军分路进兵，先看走在前头的一支。"),
        say("王镇恶和檀道济从许昌一线向西，先到洛阳。四百一十六年，后秦守将投降，洛阳转归东晋。"),
        say("王镇恶继续向西进到潼关一带。后秦军把住关口，晋军粮食接不上。王镇恶亲自到弘农，向当地百姓劝说。"),
        say("据《资治通鉴》，当地百姓送来粮食，晋军这才缓过来。送粮的人姓甚名谁，史书没有逐一写下。"),
      ],
      actions:[
        route(["jiankang","pengcheng"],"envoy","column","刘裕北上 · 建康到彭城",at("从建康出发",1160,1040),{beat:"start",until:"从许昌一线向西",untilAt:9129,untilOffset:1640}),
        hint("先看刘裕北上彭城，再跟前锋转向洛阳。",at("从建康出发",1160,1040),wide),
        light(["xuchang"],at("从许昌一线向西",9129,1640)),
        hint("王镇恶、檀道济从许昌一线向西。",at("从许昌一线向西",9129,1640),central),
        route(["xuchang","luoyang"],"envoy","column","向西 · 许昌到洛阳",at("从许昌一线向西",9129,1640),{beat:"advance",until:"后秦守将投降",untilAt:13809,untilOffset:6320}),
        focus("luoyang","luoyang","fort","416年 · 洛阳转归东晋","后秦守将投降，晋军进占洛阳",at("后秦守将投降",13809,6320),"envoy"),
        clear(at("继续向西进到潼关一带",18112,660)),
        route(["luoyang","hongnong","tongguan"],"envoy","column","继续向西 · 潼关",at("继续向西进到潼关一带",18112,660),{beat:"advance",until:"后秦军把住关口",untilAt:20512,untilOffset:3060}),
        hint("潼关是往西进入关中的关口。",at("继续向西进到潼关一带",18112,660),passes),
        focus("tongguan","supply","fort","潼关一线 · 晋军受阻","后秦军守关，晋军缺粮",at("后秦军把住关口",20512,3060),"army"),
        route(["hongnong","tongguan"],"message","supply","弘农百姓 · 送粮到军中",at("当地百姓送来粮食",29848,1760),{beat:"supply"}),
        focus("hongnong","supply","grain","弘农百姓 · 送来粮食","军食恢复，送粮者姓名未详",at("当地百姓送来粮食",29848,1760),"message",{placement:"below"}),
      ],
      people:[person("王镇恶与檀道济","晋军前锋","沿许昌、洛阳一线进兵。到潼关受阻后，王镇恶亲赴弘农。"),person("弘农送粮的百姓","沿途居民","《资治通鉴》记他们送粮，军食恢复。送粮者的姓名未见记载。")],
      sources:[before,annals,study],
    }),
    frame({
      phase:"action",heading:"王镇恶沿渭水西上，从北门进长安",
      when:"417年 · 后秦灭亡",where:"黄河入渭处 → 渭桥一带 → 长安",view:guanzhong,
      lead:"顺着船形看黄河折入渭水，再看长安北门。",
      stageBeats:[tab("sail","西上渭水","晋军船队溯流而上"),tab("gate","北门入城","王镇恶率兵进城"),tab("fall","后秦亡","姚泓投降")],
      spoken:[
        say("四百一十七年，王镇恶率水军从黄河转入渭水。船队逆流向西，到了长安北面的渭桥一带。"),
        say("士卒离船上岸，王镇恶从北门领兵进城。后秦君主姚泓投降，长安易手，后秦也就此灭亡。"),
        say("随后刘裕进了长安。晋军已经打进关中。当地人接下来想知道的是，这支军队能留下多久。","resolution"),
      ],
      actions:[
        light(["weiMouth"]),
        route(["weiMouth","weiWater","weiBridge"],"envoy","boat","顺渭水向西 · 长安北面",at("从黄河转入渭水",2700,2580),{beat:"sail",until:"士卒离船上岸",untilAt:8394}),
        route(["weiBridge","changan"],"envoy","column","从北门进城",at("士卒离船上岸",8394),{beat:"gate",travelMs:2400,until:"姚泓投降",untilAt:13574,untilOffset:5180}),
        focus("changan","gate","soldier","王镇恶 · 北门入城","士卒弃船登岸，自北入城",at("从北门领兵进城",10754,2360),"envoy"),
        territory(taken,["jinAfter"],at("姚泓投降",13574,5180),"417年例 · 后秦亡，长安归东晋"),
        focus("changan","fall","fort","417年 · 东晋入长安","姚泓投降，后秦退出地图",at("姚泓投降",13574,5180),"envoy"),
        hint("切到417年例。长安位置取汉长安城遗址。",at("姚泓投降",13574,5180)),
      ],
      sources:[before,annals,study,site,shapes],
    }),
    frame({
      phase:"action",heading:"父老赶到门前挽留，寄居关中的人想回故乡",
      when:"417年 · 刘裕将离长安",where:"长安 · 陇山以西",view:stay,initialTerritories:taken,
      caption:"417年例 · 长安已归东晋",
      lead:"先听到门前来的人，再看他们所盼的去向。",
      stageBeats:[tab("ask","父老挽留","盼刘裕留在关中"),tab("home","盼回故乡","流落关中的陇上人")],
      spoken:[
        say("刘裕将离开长安时，《宋书》说，一群关中父老赶到门前，流着泪挽留。史书把他们的话记了下来。"),
        say(fathersWords,"quote"),
        say("父老提的是汉朝的陵墓，借这句话劝刘裕留下。他们盼晋军能把关中守稳。"),
        say("还有些人原住在陇山以西，流落到关中。他们盼着借这次进军，往西回到故乡。史书留下了这个愿望。"),
      ],
      actions:[
        light(["changan"]),
        focus("changan","ask","resident","关中父老 · 到门前挽留","盼刘裕留下，把关中守稳",at("一群关中父老赶到门前",2840,2720),"message",{placement:"below"}),
        {type:"float",text:"「"+fathersWords+"」",attribution:"《宋书》所记三秦父老的话",cueKind:"quote",...at(fathersWords,8689),until:"父老提的是汉朝的陵墓",untilAt:11550},
        clear(at("原住在陇山以西",18713,800)),
        bearing("changan","longshang","盼往西回乡 · 行程未详",at("往西回到故乡",23493,5580),"message"),
        focus("longshang","home","house","陇山以西 · 流人的故乡","去向未详；箭头表示返乡愿望",at("往西回到故乡",23493,5580),"message",{placement:"below"}),
        hint("从关中往西看陇山；具体乡里未详。",at("原住在陇山以西",18713,800),[108.0,34.45,5.08]),
      ],
      people:[person("关中父老","到门前挽留的当地人","据《宋书》，他们提到汉代陵墓，劝刘裕留在关中。史书未留下个人姓名。"),person("寄居关中的陇上人","流落异乡的百姓","盼能借晋军西进返回故乡。他们后来有没有成行，史书没有交代。")],
      sources:[song,after],
    }),
    frame({
      phase:"action",heading:"刘裕东还彭城，留下次子和诸将守长安",
      when:"417年末 · 刘裕离开关中",where:"长安 → 彭城 · 建康",view:wide,initialTerritories:taken,
      caption:"417年例 · 东晋进占关中后",
      lead:"一支队伍往东，刘义真等留在长安。",
      stageBeats:[tab("reason","为何离开","诸将思归"),tab("east","谁先走","刘裕东还彭城"),tab("stay","谁留下","刘义真等")],
      spoken:[
        say("刘裕为什么要走？他答复父老，说自己受朝廷之命，不能自行留下。史书还记了两件事：跟随出征的将士服役已久，多想回去。"),
        say("主持后方政务的刘穆之在建康去世。刘裕顾虑南方无人主持大局，决意离开长安，先向东回到彭城。"),
        say("刘裕留下年幼的次子刘义真镇守长安。王修负责辅佐，王镇恶、沈田子、傅弘之等将领也留下来。"),
      ],
      actions:[
        light(["changan","pengcheng","jiankang"],{stagger:160}),
        focus("jiankang","reason","official","建康 · 刘穆之去世","原由他主持后方政务",at("刘穆之在建康去世",13285,1500),"geography",{placement:"below"}),
        clear(at("先向东回到彭城",19485,7700)),
        route(["changan","luoyang","pengcheng"],"envoy","column","刘裕先东还 · 彭城",at("决意离开长安",17985,6200),{beat:"east",travelMs:3100}),
        focus("pengcheng","east","person","刘裕 · 东还彭城","领军离开长安，南方朝廷仍在建康",at("先向东回到彭城",19485,7700),"envoy"),
        hint("刘裕东还；刘义真等留守长安。",at("刘裕留下年幼的次子刘义真",21562),guanzhong),
        focus("changan","stay","soldier","刘义真 · 留镇长安","王修辅佐；王镇恶等将领同守",at("刘裕留下年幼的次子刘义真",21562),"army",{placement:"below"}),
        chain("changan","stay",holdRows,1,at("刘裕留下年幼的次子刘义真",21562)),
      ],
      people:[person("刘穆之","留在建康主持后方的官员","刘裕在长安时去世。《资治通鉴》把他的死列为刘裕决定东还的重要原因。"),person("刘义真与王修","留在长安的次子和长史","刘义真名义上镇守关中，王修以长史身份辅佐他。")],
      sources:[song,annals,after],
    }),
    frame({
      phase:"action",heading:"夏军从北面逼近，长安守军先乱了",
      when:"418年 · 夏军进逼",where:"关中以北 → 长安",view:north,initialTerritories:taken,
      caption:"417年底色 · 418年进军方向另标",
      lead:"赫连夏从北面南下，长安的留守军却先乱了。",
      guidePlaces:[factions.xia,places[2],places[3]],
      stageBeats:[tab("approach","夏军南下","逼近关中"),tab("break","守军失和","三人相继遇害"),tab("replace","另派守将","朱龄石接替")],
      spoken:[
        say("四百一十八年，赫连勃勃的夏军从北面向关中推进。就在这个时候，留下守长安的人先出了乱子。"),
        say("沈田子杀了王镇恶，王修随后杀了沈田子。刘义真听信身边人的话，又命人杀了王修。守军失去主事的人，城里也不安。"),
        say("刘裕在东边得到消息，派朱龄石来接替，命刘义真轻装尽快撤离。"),
      ],
      actions:[
        light(["changan","northApproach"]),
        route(["northApproach","changan"],"army","column","夏军向南 · 逼近关中",at("夏军从北面向关中推进",2440,2320),{beat:"approach",travelMs:5700}),
        focus("changan","approach","fort","长安留守军 · 夏军逼近","图线只标从北面进军的方向",at("夏军从北面向关中推进",2440,2320),"army"),
        clear(at("沈田子杀了王镇恶",8783)),
        chain("changan","break",breakRows,0,at("沈田子杀了王镇恶",8783)),
        chain("changan","break",breakRows,1,at("王修随后杀了沈田子",10603,1820)),
        chain("changan","break",breakRows,2,at("又命人杀了王修",14863,6080)),
        focus("changan","replace","official","朱龄石 · 接手留守","刘义真奉命尽快撤离",at("派朱龄石来接替",21780,1900),"message",{placement:"below"}),
      ],
      people:[person("王镇恶、沈田子、王修","留守长安的将领与长史","沈田子杀王镇恶。王修处死沈田子，随后被刘义真下令杀死。"),person("朱龄石","刘裕再派来的守将","接替刘义真留守关中，后来也没能留在长安。")],
      sources:[song,after,annals],
    }),
    frame({
      phase:"action",heading:"撤军到青泥溃败，段宏回身找到了刘义真",
      when:"418年 · 晋军撤离",where:"长安 → 青泥 · 蓝田一带",view:retreat,initialTerritories:[],
      caption:"418年 · 只标撤军去向与已知地点",
      lead:"同一条撤退路，有人走散，有人回去找人。",
      stageBeats:[tab("retreat","向东南撤","带着辎重"),tab("rout","青泥溃败","后队被追上"),tab("rescue","段宏寻人","找回刘义真"),tab("captives","被俘将士","被俘未归")],
      spoken:[
        say("晋军从长安向东南撤。诸将载着财货，还带着一些史书称为子女的人，队伍走得很慢。傅弘之劝丢下辎重赶路，没有被采纳。"),
        say("夏军追来，蒯恩带兵断后。到了青泥，也就是今天蓝田一带，后队溃败，蒯恩等将领被俘。"),
        say("刘义真与身边的人走散，躲进草里。参军段宏单骑沿路呼喊，找到了他，把他背走。","resolution"),
        say("傅弘之被俘后拒降，被杀。蒯恩也死在夏国。至于车上的人和普通士卒，史书没有逐一交代。","resolution"),
      ],
      actions:[
        light(["changan"]),
        route(["changan","qingni"],"survivors","refugees","向东南撤 · 青泥",at("晋军从长安向东南撤",120),{beat:"retreat",travelMs:14000,until:"后队溃败",untilAt:18489,untilOffset:6180}),
        focus("qingni","retreat","cart","撤军带着重车","傅弘之劝轻装快走；部分随车人员身份未详",at("傅弘之劝丢下辎重赶路",8300,8180),"survivors",{placement:"below"}),
        focus("qingni","rout","soldier","青泥 · 后队溃败","蒯恩断后，随后与诸将被俘",at("后队溃败",18489,6180),"army",{placement:"below"}),
        focus("qingni","rescue","person","段宏 · 沿路寻找","刘义真走散后，被段宏找到并背走",at("参军段宏单骑沿路呼喊",25530,3720),"envoy",{placement:"below"}),
        focus("qingni","captives","soldier","被俘将领 · 没能归来","傅弘之拒降遇害，蒯恩死于夏国",at("傅弘之被俘后拒降",30869),"army",{placement:"below"}),
      ],
      people:[person("傅弘之与蒯恩","撤军的将领","傅弘之劝弃辎重，被俘后拒降遇害。蒯恩断后，被俘后死在夏国。"),person("段宏","回头寻人的参军","沿路呼喊，找到走散的刘义真，把他背走。"),person("随车的人与普通士卒","撤退途中被卷入的人","《宋书》称随车有“子女”，个人身份和意愿未详。书中也未逐一记下普通士卒的去向。")],
      sources:[song,after,generals,kuai],
    }),
    frame({
      phase:"aftermath",heading:"长安转归赫连夏，挽留刘裕的人后来怎样？",
      when:"418—420年 · 长安再易手，东晋结束",where:"长安 · 潼关 · 建康",view:guanzhong,eraLabel:"东晋至刘宋",initialTerritories:[],
      caption:"418年 · 城市归属据史书记载",
      lead:"长安转归赫连夏，再看南方的建康怎样从晋变成宋。",
      guidePlaces:[factions.xia,factions.song,places[2]],
      stageBeats:[tab("loss","长安再失","朱龄石退，夏军进"),tab("memory","父老与流人","姓名与后来的去向未详"),tab("song","刘宋","建康称帝")],
      spoken:[
        say("据《晋书》，长安有百姓把朱龄石逐出城，迎夏军入城。朱龄石撤到潼关一带，后来被夏军所杀。距晋军入城，不过一年左右。","resolution"),
        say("那群门前的父老，后来怎样了？那些想向西回家的陇上人，有没有走成？《宋书》记下了他们的挽留和愿望，之后的去向没有交代。","memory"),
        say("四百二十年，刘裕在建康代晋建宋。因为开国者姓刘，史书称刘宋。这是南朝的第一个朝代。","memory"),
        say("到了九百六十年，赵匡胤才建立北宋。回到刘裕这个时候，南北仍然分立。我们沿时间往后，等到隋朝，才会再次看到统一。","memory"),
      ],
      actions:[
        light(["changan"]),
        route(["changan","tongguan"],"survivors","garrison","朱龄石东退 · 潼关",at("撤到潼关一带",5940,5820),{beat:"loss",travelMs:2300,until:"后来被夏军所杀",untilAt:7400,untilOffset:7280}),
        focus("changan","loss","resident","418年 · 长安归夏","《晋书》记城中有百姓逐朱龄石，迎夏军",at("迎夏军入城",4080,3960),"army"),
        focus("changan","memory","resident","父老与陇上流人","史书记下愿望，后来的去向未详",at("那群门前的父老",12225),"message",{placement:"below"}),
        hint("由关中拉远，回到南方的建康。",at("刘裕在建康代晋建宋",25415,1560),wide),
        {type:"note",text:"420年 · 建康，刘裕代晋建宋",...at("刘裕在建康代晋建宋",25415,1560)},
        focus("jiankang","song","official","420年 · 刘宋定都建康","东晋结束；南朝的第一个朝代",at("刘裕在建康代晋建宋",25415,1560),"envoy",{placement:"below"}),
        hint("刘裕的刘宋（420年）｜赵匡胤的北宋（960年）",at("赵匡胤才建立北宋",36276,1460)),
      ],
      sources:[song,after,annals,site,jinHistory,generals,tongwan,songFounding,northernSong],
    }),
  ];
}
