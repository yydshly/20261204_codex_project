import {xuanzangTerritories} from "./xuanzang-territories.mjs";

export const xuanzangId = "emotion-exp-xuanzang";

const chronology = ["山西大学云冈学研究院 · 南北朝纪年","https://ygx.sxu.edu.cn/portals/12nbc"];
const years = ["教育部国语辞典 · 中国历史纪年表","https://dict.revised.moe.edu.tw/appendix.jsp?ID=41&la=0&ver=0"];
const suiHistory = ["《隋书》卷二 · 隋灭陈","https://zh.wikisource.org/zh-hant/隋書/卷02"];
const changanSite = ["西安市地方志办公室 · 隋大兴城、唐长安城遗址","https://xadfz.xa.gov.cn/xadq/rwxa/1960625284585664514.html"];
const jadeGate = ["《历史地理研究》· 唐玉门关位置与玄奘路线","https://www.lsdlyj.com.cn/CN/Y2022/V42/I3/101"];
const tangHistory = ["《旧唐书》卷一 · 高祖本纪","https://zh.wikisource.org/wiki/舊唐書/卷1"];
const atlas = ["中国疆域变迁 · 015分镜","../geography/"];
const geometry = ["Cliopatria v0.2.1 · 历史疆域（CC BY 4.0）","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];
const calendar = ["台湾大学佛学资料库 · 丝路佛教年表","https://dlbs.liberal.ntu.edu.tw/museum/silk/db/index-year-table2.html"];
const record = ["《大唐西域记》· 玄奘与辩机","https://zh.wikisource.org/wiki/大唐西域記"];
const artifact = ["中国国家博物馆 · 玄奘题名石佛座","https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/t20211116_252250.shtml"];
const biography = (volume, title) => [`《大唐大慈恩寺三藏法师传》· ${title}`,`https://zh.wikisource.org/wiki/大唐大慈恩寺三藏法師傳/卷${volume}`];
const begin = biography("01","从长安到高昌");
const crossing = biography("02","高昌与中亚");
const learning = biography("03","入那烂陀");
const harsha = biography("04","天竺诸地与戒日王");
const returning = biography("05","经于阗东归");
const translating = biography("06","返抵长安与译场");

const stateMarkers = [
  ["liuSong","刘宋",114.85,31.3,"#b67951"],["wei450","北魏",113.5,38.2,"#77909e"],
  ["southQi","南齐",114.85,31.3,"#ab8c60"],["wei490","北魏",113.5,38.2,"#77909e"],
  ["liang520","梁",115.1,30.78,"#a28c64"],["wei520","北魏",113.5,38.2,"#77909e"],
  ["liang","梁",115.1,30.78,"#a28c64"],["eastWei","东魏",116.3,37.42,"#77909e"],["westWei","西魏",108.25,35.7,"#7d9a83"],
  ["northQi","北齐",116.3,37.42,"#77909e"],["northZhou","北周",108.25,35.7,"#7d9a83"],["unitedZhou","北周",108.25,35.7,"#7d9a83"],
  ["chen","陈",115.1,30.15,"#a28c64"],["westLiang","西梁",111.92,30.48,"#b69e78"],
  ["suiEarly","隋",112.2,36.36,"#b17c56"],["suiPre","隋",112.2,36.36,"#b17c56"],["chen587","陈",115.1,30.15,"#a28c64"],
  ["sui","隋",112.5,34.53,"#b17c56"],["tang","唐",111.64,33.3,"#b87851"],
];
const site = (name,lon,lat,extra={}) => ({name,coords:[lon,lat],...extra});
const region = (name,lon,lat) => site(name,lon,lat,{precision:"region"});
const scene = {places:{
  ...Object.fromEntries(stateMarkers.map(([id,,lon,lat])=>[id,{coords:[lon,lat]}])),
  jiankang:site("建康 · 今南京",118.79,32.06,{labelSide:"left"}),
  pingcheng:region("平城 · 今山西大同",113.30,40.09), luoyang:region("洛阳",112.62,34.73),
  guzang:region("姑臧 · 今甘肃武威",102.63,37.93), ye:region("邺城 · 今河北临漳一带",114.62,36.33),
  chungan:region("隋大兴、唐长安 · 今西安",108.94,34.26), hanChangan:region("汉长安故城一带",108.867,34.316),
  jiangling:region("江陵 · 今湖北荆州一带",112.21,30.35), northBank:region("长江北岸 · 渡江方向",118.19,32.49),
  jinyang:region("晋阳 · 今山西太原一带",112.48,37.73), shuo:region("朔方 · 今陕西靖边一带",108.86,38.0),
  gou:region("缑氏 · 今河南偃师一带",112.89,34.59), qinzhou:region("秦州 · 今甘肃天水",105.72,34.58),
  lanzhou:region("兰州一带",103.84,36.06), gansu:region("甘州 · 今甘肃张掖",100.46,38.93),
  guazhou:region("唐瓜州 · 今锁阳城遗址附近",96.203,40.247),
  yumen:region("唐代玉门关方向 · 关址约位",95.94,40.58),
  gobi:region("莫贺延碛 · 戈壁约位",94.73,41.42), turn:region("折回方向 · 地点未详",95.08,41.16),
  yiwu:region("伊吾 · 今新疆哈密",93.51,42.82), gaochang:site("高昌故城 · 今新疆吐鲁番",89.53,42.85),
  yanqi:region("焉耆 · 博斯腾湖一带",86.57,42.07), qiuci:region("龟兹 · 今新疆库车",82.96,41.72),
  lingshan:region("凌山 · 翻越天山方向",80.12,42.11), yisai:region("热海 · 伊塞克湖",77.32,42.42),
  suiye:region("碎叶 · 今吉尔吉斯斯坦托克马克一带",75.19,42.80), samarkand:region("康国 · 今撒马尔罕一带",66.96,39.66),
  iron:region("铁门 · 今乌兹别克斯坦南部一带",67.02,38.22), balkh:region("缚喝 · 今阿富汗巴尔赫一带",66.90,36.76),
  bamiyan:region("梵衍那 · 今阿富汗巴米扬",67.83,34.83), gandhara:region("健驮逻故地 · 今白沙瓦一带",71.58,34.02),
  kannauj:region("曲女城 · 今印度卡瑙杰",79.92,27.06), nalanda:site("那烂陀 · 今印度比哈尔邦",85.443,25.136),
  pamir:region("葱岭 · 帕米尔山地一带",73.50,37.01), tash:region("揭盘陀 · 今塔什库尔干一带",75.23,37.77),
  kashgar:region("疏勒 · 今新疆喀什",75.99,39.47), khotan:region("于阗 · 今新疆和田一带",79.92,37.11),
  niyang:region("尼壤 · 今新疆民丰一带",82.68,37.07), qiemo:region("今新疆且末一带",85.53,38.15),
  ruoqiang:region("今新疆若羌一带",88.17,39.02), shazhou:region("敦煌一带",94.66,40.14),
  temple:site("大慈恩寺 · 今西安大雁塔",108.964,34.219),
  hongfu:region("弘福寺 · 唐长安城内",108.912,34.23), yuhua:region("玉华寺 · 今陕西铜川一带",108.901,35.337),
}};
const bounds = [63,21,125,47];
const dynasties = [112.7,34.8,2.4];
const northwest = [102.0,38.15,2.6];
const contextMap = {
  replaceTerritories:true,territories:xuanzangTerritories,region:[99,29,122,41],locatorOverview:"建康、洛阳与关中",
  references:stateMarkers.map(([place,name,,,color])=>({place,name,color})),
};
const corridorContext = {...contextMap,region:[89,33,110,44],locatorOverview:"河西走廊与西域东部"};
const translationContext = {...contextMap,region:[106,33,111,36],locatorOverview:"长安与玉华寺"};
const note = (label,title,description,source) => ({label,title,description,source});
const polityGuide = [
  note("南朝","刘宋、南齐、梁、陈","四个政权先后以建康为都。江陵的西梁另立，依靠北周、隋，587年被隋撤并。",chronology),
  note("北朝","北魏分裂以后","东魏以邺为都，后来是北齐。西魏以长安为都，后来是北周。577年北周灭北齐。",years),
  note("隋统一","杨坚代周，隋军渡江","581年杨坚代北周；589年隋灭陈，南北重新统一。",suiHistory),
];
const westGuide = [
  note("玉门关","唐代玉门关 · 古关位置约示","玄奘经瓜州以后西出玉门关。各时代的关址有迁移，此处标示关外行进方向。沿线遇到的守吏在《慈恩传》中有记。",jadeGate),
  note("高昌","独立的高昌国 · 今吐鲁番","贞观初玄奘抵达的是麴文泰统治的高昌国。唐在640年才平高昌、设西州。",atlas),
  note("出发年代","贞观初 · 本篇沿用约629年的锚点","《慈恩传》系于贞观三年。学界另有627、628年等推算。路线按叙事顺序播放。",calendar),
];
const centralAsiaGuide = [
  note("焉耆与龟兹","天山南麓的两个绿洲国","焉耆在博斯腾湖附近，龟兹在今库车一带。玄奘过两地后转向天山。",record),
  note("西突厥","碎叶附近 · 西突厥的势力范围","《慈恩传》记玄奘在碎叶遇见叶护可汗，后来获派人指引。地图以会面地点定位。",crossing),
  note("康国","粟特地区的城邦之一","其中心在今撒马尔罕一带。从这一带南下经铁门到阿姆河以南的缚喝。",record),
];
const indiaGuide = [
  note("摩揭陀","那烂陀所在的地区","在今天印度东部的比哈尔邦一带。玄奘在那烂陀向戒贤请益，学习《瑜伽师地论》。",learning),
  note("曲女城","戒日王所在的北印度重镇","玄奘还往来于印度诸地。曲女城在今卡瑙杰一带，传记记载戒日王接待过他。",harsha),
  note("归途","过葱岭，走塔里木盆地南缘","返程经今塔什库尔干、喀什与和田一带。虚线只连接有记载的节点，不还原每一站的古道。",returning),
];
const legacyGuide = [
  note("657部","传记登记的归国书目","《慈恩传》卷六合计657部、520夹，包括经、律、论等多种典籍，另有佛像和舍利。",translating),
  note("西域记","十二卷 · 辩机参与整理","玄奘把西行见闻带回唐朝。辩机参与整理，书中记录了各地道路、城邑、风俗与佛教情况。",record),
  note("玉华寺","晚年译经地 · 玄奘题名石佛座","玄奘晚年在玉华寺与译经僧工作，译完《大般若经》。国博藏玉华寺出土的玄奘题名石佛座。",artifact),
];
const say = (text,kind="narration") => ({text,kind});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const tab = (beat,title,detail) => ({beat,title,detail});
const person = (name,role,summary) => ({name,role,summary});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const hint = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const terrain = (places,highlight,caption,timing) => ({type:"territory-context",places,highlight,caption,...timing});
const route = (path,tone,traveler,direction,timing,options={}) =>
  ({type:"route",paths:[path],tone,traveler,direction,approximate:true,compact:true,arrow:true,travelMs:4000,...timing,...options});
const quote = "宁可就西而死，岂归东而生！";

function frame({phase,heading,when,where,eraLabel="初唐",spoken,view=dynasties,lead,guidePlaces=westGuide,...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel},spoken,scene,
    map:"tang-reunites",contextMap,physical_map:true,roomForEraRail:true,showStoryMarkers:false,
    shortSubtitles:true,speechPacing:"continuous",inlinePlayback:true,regionalCamera:{id:xuanzangId,bounds,start:view},
    initialTerritories:[],caption:"位置与路线据文献示意",mapGuide:{opening:lead,places:guidePlaces},
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*230+420,1000),
    ...visual,
  };
}

export function xuanzangEpisode() {
  return [
    frame({
      phase:"opening",heading:"从刘裕的建康出发，看南北怎样并立",
      when:"420—502年 · 刘宋、南齐与北魏",where:"建康 · 平城 · 洛阳",eraLabel:"南北朝",map:"jiankang",
      lead:"从上一篇的刘宋看起：南朝在建康，北朝在平城。",
      guidePlaces:polityGuide,caption:"450年例 · 北魏与刘宋，随后换490年例",
      initialTerritories:[],stageBeats:[tab("song","南边刘宋","建康"),tab("wei","北魏统一北方","平城"),tab("qi","刘宋到南齐","仍都建康")],
      spoken:[
        say("接上刘裕篇末的建康。四百二十年，刘裕代晋建宋，史称刘宋。江南从此进入南朝的第一代。","context"),
        say("往北看平城，也就是今天山西大同。拓跋氏建立的北魏定都在这里。四百三十九年，北魏攻下北凉的都城姑臧，结束了北方主要政权并立的局面。","context"),
        say("这样，南边是刘宋，北边是北魏。四百七十九年，萧道成取代刘宋建立南齐，都城仍在建康。再往后，北魏孝文帝把都城从平城迁到洛阳。","context"),
      ],
      actions:[
        light(["jiankang"]),
        focus("jiankang","song","official","420年 · 刘宋定都建康","刘裕代晋，南朝的第一个朝代",at("刘裕代晋建宋",3460,3340),"envoy"),
        light(["pingcheng","guzang"],at("往北看平城",9015)),
        focus("pingcheng","wei","fort","北魏 · 都城平城","拓跋氏建立，今山西大同",at("北魏定都在这里",12995,3980)),
        focus("guzang","wei","fort","姑臧 · 北凉都城","439年北魏攻下姑臧，北凉失去都城",at("北凉的都城姑臧",16435,7420),"army"),
        terrain(["liuSong","wei450"],["wei450"],"450年例 · 北魏与刘宋",at("北边是北魏",23058,2100)),
        terrain(["southQi","wei490"],["southQi"],"490年例 · 北魏与南齐",at("萧道成取代刘宋建立南齐",26098,5140)),
        focus("jiankang","qi","fort","479年 · 南齐取代刘宋","萧道成建齐，仍以建康为都",at("萧道成取代刘宋建立南齐",26098,5140),"envoy"),
        route(["pingcheng","luoyang"],"geography","official","北魏迁都 · 平城至洛阳",at("把都城从平城迁到洛阳",32658,11700),{travelMs:2350}),
        focus("luoyang","wei","fort","北魏迁都洛阳","路线仅示都城迁移方向",at("把都城从平城迁到洛阳",32658,11700)),
      ],
      sources:[chronology,years,atlas,geometry],
    }),
    frame({
      phase:"context",heading:"南边梁陈相继，北边东魏和西魏分成两路",
      when:"502—577年 · 从两魏到周、齐与陈",where:"洛阳 · 邺城 · 长安 · 建康",eraLabel:"南北朝",map:"northern-zhou-qi",
      lead:"认住三个都城：东边邺城，西边长安，南边建康。",guidePlaces:polityGuide,
      caption:"520年例 · 梁与北魏",initialTerritories:["liang520","wei520"],
      stageBeats:[tab("liang","梁","建康"),tab("split","北魏分裂","邺城、长安"),tab("three","周齐与陈","南北对峙"),tab("merge","577年","北周灭北齐")],
      spoken:[
        say("五百零二年，萧衍在建康建立梁。北魏内部战争不断，五百三十四年前后分裂。东魏迁都邺城，在今河北临漳一带；西魏以长安为都。","context"),
        say("后来，东魏被高氏的北齐取代，都城还是邺；西魏被宇文氏的北周取代，仍都长安。南边，陈霸先代梁建立陈，也都建康。江陵另有萧氏西梁，依附北周。","context"),
        say("五百七十七年，北周军攻下邺城。北齐灭亡，北方两大政权合并，南边的陈还在。接下来，杨坚接手的就是这片已经合并的北方。","context"),
      ],
      actions:[
        light(["jiankang"]),
        focus("jiankang","liang","fort","梁 · 都城建康","萧衍代南齐建梁",at("萧衍在建康建立梁",1420,1300),"envoy"),
        terrain(["liang","eastWei","westWei"],["eastWei","westWei"],"536年例 · 梁与东魏、西魏",at("五百三十四年前后分裂",5280,5160)),
        focus("ye","split","fort","东魏 · 都城邺城","今河北临漳一带",at("东魏迁都邺城",7660,7540)),
        focus("hanChangan","split","fort","西魏 · 都城长安","北魏分裂后，长安成为西部政治中心",at("西魏以长安为都",11100,10980)),
        terrain(["northQi","northZhou","chen","westLiang"],["northQi","northZhou"],"576年例 · 北周、北齐、陈与西梁",at("东魏被高氏的北齐取代",13882,700)),
        focus("ye","three","official","北齐 · 取代东魏","高氏建齐，都城仍在邺",at("东魏被高氏的北齐取代",13882,700)),
        focus("hanChangan","three","official","北周 · 取代西魏","宇文氏建周，仍都长安",at("西魏被宇文氏的北周取代",17882,4700)),
        focus("jiankang","three","official","陈 · 取代南梁","陈霸先定都建康",at("陈霸先代梁建立陈",22582,9400),"envoy"),
        focus("jiangling","three","fort","西梁 · 江陵","萧氏另立，依附北周",at("江陵另有萧氏西梁",25862,12680)),
        route(["hanChangan","ye"],"army","column","北周向东 · 进取邺城",at("北周军攻下邺城",31082,1560),{beat:"merge",travelMs:2650}),
        terrain(["unitedZhou","chen","westLiang"],["unitedZhou"],"577年示意 · 北齐所据地区并入北周",at("北齐灭亡",32882,3360)),
        focus("ye","merge","fort","577年 · 北周灭北齐","北方合并，南边的陈仍在",at("北齐灭亡",32882,3360),"army"),
      ],
      sources:[chronology,years,atlas,geometry],
    }),
    frame({
      phase:"context",heading:"杨坚先接北周，再越长江灭陈",
      when:"581—589年 · 隋完成统一",where:"大兴 · 江陵 · 建康",eraLabel:"隋",map:"sui-before",
      lead:"先看长安一带换朝，再看隋军渡江。",guidePlaces:polityGuide,
      caption:"由北周、陈并立进入隋朝",initialTerritories:["unitedZhou","chen","westLiang"],
      stageBeats:[tab("found","581年建隋","杨坚代北周"),tab("liang","587年","西梁并入隋"),tab("cross","589年灭陈","渡江到建康")],
      spoken:[
        say("五百八十一年，杨坚取代北周，建立隋。都城后来迁入长安东南新建的大兴城。南边的陈，仍以建康为都。","context"),
        say("江陵的西梁被隋撤并后，隋军在五百八十九年分路渡过长江。隋军进入建康，陈朝结束，南北重新归一个朝廷。","context"),
      ],
      actions:[
        terrain(["suiEarly","chen","westLiang"],["suiEarly"],"581年示意 · 隋接过北周疆域",at("杨坚取代北周",1620,1500)),
        focus("chungan","found","official","581年 · 杨坚建立隋","北周结束，隋新建都城大兴",at("杨坚取代北周",1620,1500),"envoy"),
        terrain(["suiPre","chen587"],["suiPre"],"587年例 · 西梁撤并后，隋与陈",at("江陵的西梁被隋撤并后",10589)),
        focus("jiangling","liang","fort","587年 · 西梁撤并","江陵改由隋直接管辖",at("江陵的西梁被隋撤并后",10589)),
        route(["northBank","jiankang"],"army","boat","向南渡长江 · 进建康",at("分路渡过长江",14669,4080),{beat:"cross",travelMs:2200}),
        terrain(["sui"],["sui"],"600年例 · 隋统一后的格局",at("陈朝结束",17529,6940)),
        focus("jiankang","cross","fort","589年 · 陈朝结束","隋军入建康，南北重新统一",at("陈朝结束",17529,6940),"army"),
      ],
      sources:[suiHistory,chronology,changanSite,atlas,geometry],
    }),
    frame({
      phase:"context",heading:"从隋都大兴到唐都长安，玄奘准备出发",
      when:"617—629年前后 · 唐初",where:"晋阳 → 长安",map:"tang-established",
      lead:"先看李渊怎样入关立唐，再回到玄奘出发的长安。",
      initialTerritories:[],caption:"隋末起兵方向示意 · 末段换628年唐例",
      stageBeats:[tab("start","617年晋阳起兵","李渊入关"),tab("tang","618年建立唐","以长安为都"),tab("question","求学","玄奘到长安")],
      spoken:[
        say("隋统一后又走向战乱。六百一十七年，李渊从晋阳，也就是今天太原一带起兵。他率军向西南入关，占领都城大兴。","context"),
        say("次年，李渊在长安称帝，建立唐朝。到六百二十八年，隋末内地的主要割据基本平定。唐都长安建在隋大兴城的基础上。","context"),
        say("这时，在长安求学的僧人玄奘准备向西。他出自洛阳东南的缑氏，在国内访学时常听到经义有不同解释，想找原本，再亲自向懂这些经典的人问明白。","context"),
      ],
      actions:[
        light(["jinyang","chungan"],{stagger:160}),
        focus("jinyang","start","official","617年 · 李渊起兵","晋阳在今太原一带",at("李渊从晋阳",3480,3360),"army"),
        route(["jinyang","chungan"],"army","column","向西南入关 · 晋阳至大兴",at("率军向西南入关",7240,7120),{beat:"start",travelMs:2900}),
        focus("chungan","tang","fort","618年 · 李渊在长安建唐","都城沿用隋大兴城",at("李渊在长安称帝",11174,600),"envoy"),
        terrain(["tang"],["tang"],"628年例 · 唐初内地格局",at("隋末内地的主要割据基本平定",15414,4840)),
        light(["gou"],at("他出自洛阳东南的缑氏",25103,3460)),
        focus("chungan","question","book","玄奘 · 在长安问学","各家解释有异，想找原本问清经义",at("在长安求学的僧人玄奘",22223,580),"message"),
      ],
      sources:[years,atlas,tangHistory,changanSite,begin,calendar,geometry],
    }),
    frame({
      phase:"action",heading:"玄奘没拿到出境许可，沿河西一路有人接应",
      when:"贞观初 · 约629年",where:"长安 → 凉州 → 瓜州 → 玉门关",view:northwest,
      contextMap:corridorContext,initialTerritories:["tang"],caption:"628年唐例 · 西行具体起年有异说",
      lead:"沿关陇往西进入河西走廊，看谁帮他走到关口。",
      stageBeats:[tab("go","离开长安","往河西"),tab("monks","凉州僧侣","两名弟子送行"),tab("gate","瓜州与关外","地方吏与守吏接应")],
      spoken:[
        say("玄奘请求西行，没有得到唐朝允许。传记以贞观三年，也就是约六百二十九年记他的出发。他随外出谋生的人离开长安，经秦州、兰州，先到凉州。"),
        say("凉州就是今天武威一带。地方官让他返回，僧人慧威却派弟子慧琳、道整悄悄送他向西。他们把玄奘送了一程，余下的路得再找人接应。"),
        say("在瓜州，州吏李昌看到追查公文，据《慈恩传》，他私下毁了文书，劝玄奘快走。出了玉门关，有烽燧守吏听明白来意，给他水和马料。"),
      ],
      actions:[
        light(["chungan"]),
        route(["chungan","qinzhou","lanzhou","guzang"],"envoy","person","往西 · 长安经关陇到凉州",at("离开长安",9860,9740),{beat:"go",travelMs:5400}),
        focus("chungan","go","person","约629年 · 玄奘离开长安","未获出境许可，出发年份有异说",at("没有得到唐朝允许",1540,1420),"message"),
        focus("guzang","monks","person","凉州 · 慧威与两名弟子","慧琳、道整送玄奘向西",at("僧人慧威却派弟子",17569,3900),"message"),
        route(["guzang","gansu","guazhou"],"message","party","僧侣送行 · 沿河西继续向西",at("悄悄送他向西",20229,6560),{beat:"monks",travelMs:3850}),
        hint("从凉州向瓜州移动。",at("在瓜州",26328),[96.9,40.24,3.4]),
        focus("guazhou","gate","letter","瓜州 · 州吏李昌","《慈恩传》记他毁牒，劝玄奘离开",at("州吏李昌看到追查公文",27208,880),"message"),
        route(["guazhou","yumen"],"envoy","person","由瓜州出玉门关",at("出了玉门关",34248,7920),{beat:"gate",travelMs:2350}),
        focus("yumen","gate","water","关外 · 烽燧守吏","有人给水与马料；关址按区域约示",at("给他水和马料",37988,11660),"envoy"),
      ],
      people:[person("慧威、慧琳与道整","凉州僧侣和送行者","《慈恩传》记慧威派二弟子送玄奘向西。"),person("李昌与关外守吏","瓜州州吏和守边者","李昌据传毁掉追查文书。烽燧还有守吏提供饮水和马料。")],
      sources:[begin,calendar,record,jadeGate],
    }),
    frame({
      phase:"action",heading:"戈壁一度断水，高昌王后来给他写了通行书信",
      when:"唐贞观初 · 出关之后",where:"玉门关 → 伊吾 → 高昌",view:[93.45,41.52,3.2],
      contextMap:null,
      caption:"高昌当时自立 · 戈壁路线仅示大致走向",
      lead:"看人物怎样先折向东、再向西，最后到达高昌。",
      stageBeats:[tab("dry","戈壁失水","一度折向东"),tab("west","重新向西","找到水草到伊吾"),tab("gao","高昌相助","麴文泰给书信")],
      spoken:[
        say("传记说，玄奘进入莫贺延碛，这是一片难找水源的戈壁。他失手打翻水袋，一度往东折返。走了一段，又想起当初的誓愿。"),
        say(quote,"quote"),
        say("他重新往西。后来找到水草，到了今天哈密一带的伊吾。再向西是高昌，在吐鲁番盆地，当时由麴文泰统治，唐到六百四十年才在这里设置西州。"),
        say("高昌王原想把他留下讲经。玄奘坚持继续去天竺，高昌王最后备了资粮和书信，请沿途的政权照应。"),
      ],
      actions:[
        route(["yumen","gobi"],"envoy","person","出关往西北 · 进戈壁",at("进入莫贺延碛",1300,1180),{beat:"dry",travelMs:4200}),
        focus("gobi","dry","jug","莫贺延碛 · 水袋打翻","区域约位，具体失水处不详",at("打翻水袋",5600,5480),"army"),
        route(["gobi","turn"],"survivors","person","一度折向东 · 示意",at("往东折返",6980,6860),{beat:"dry",travelMs:2300}),
        {type:"float",text:"「"+quote+"」",attribution:"《慈恩传》卷一所载玄奘自语",cueKind:"quote",...at(quote,11293),until:"他重新往西",untilAt:15089},
        route(["turn","gobi","yiwu"],"envoy","person","重新往西 · 到伊吾",at("他重新往西",15089),{beat:"west",travelMs:5300}),
        focus("yiwu","west","water","伊吾 · 今新疆哈密一带","走出戈壁后，在绿洲歇脚",at("到了今天哈密一带的伊吾",17809,2720),"envoy"),
        hint("从伊吾沿天山向西，到吐鲁番盆地。",at("再向西是高昌",20309,5220),[91.4,42.45,3.14]),
        route(["yiwu","gaochang"],"envoy","person","向西 · 伊吾到吐鲁番",at("再向西是高昌",20309,5220),{beat:"gao",travelMs:3700}),
        focus("gaochang","gao","fort","高昌国 · 麴文泰","都城在吐鲁番盆地，640年唐才设西州",at("再向西是高昌",20309,5220),"geography"),
        focus("gaochang","gao","letter","高昌王 · 准备书信与资粮","玄奘离开高昌，得到沿途接应",at("最后备了资粮和书信",33942,5120),"message"),
      ],
      people:[person("麴文泰","高昌国君","试图留玄奘讲经，后来提供资粮和写给沿途政权的书信。")],
      sources:[begin,crossing,calendar,atlas],
    }),
    frame({
      phase:"action",heading:"经焉耆、龟兹翻天山，到碎叶遇见西突厥可汗",
      when:"出高昌后 · 天山横越",where:"吐鲁番 → 焉耆 → 库车 → 碎叶",view:[82.4,42.45,2.18],
      lead:"把几个绿洲接起来，再看玄奘怎样翻过天山。",guidePlaces:centralAsiaGuide,
      contextMap:null,
      caption:"绿洲、可汗会面地点与大致行进方向",
      stageBeats:[tab("yanqi","焉耆","博斯腾湖"),tab("qiuci","龟兹","库车"),tab("mountains","翻天山","凌山与热海"),tab("khan","西突厥","碎叶")],
      spoken:[
        say("玄奘从高昌继续往西。先到焉耆国，靠近今天的博斯腾湖；再到龟兹国，都城在今天库车一带。这是天山南麓两个各有国君的绿洲政权。"),
        say("他从龟兹一带又转向西北，经传记所说的凌山翻过天山，沿大清池，也就是伊塞克湖，走到碎叶。"),
        say("碎叶在今天吉尔吉斯斯坦托克马克附近，是西突厥活动的重要地方。据传记，玄奘在这里遇到叶护可汗，可汗派人送他继续西行。"),
      ],
      actions:[
        route(["gaochang","yanqi"],"envoy","person","往西 · 高昌到焉耆",at("从高昌继续往西",600,480),{beat:"yanqi",travelMs:3300}),
        focus("yanqi","yanqi","fort","焉耆国 · 博斯腾湖附近","天山南麓的绿洲政权",at("先到焉耆国",2480,2360)),
        route(["yanqi","qiuci"],"envoy","person","沿天山南麓 · 焉耆到龟兹",at("再到龟兹国",6240,6120),{beat:"qiuci",travelMs:2850}),
        focus("qiuci","qiuci","fort","龟兹国 · 今库车一带","天山南麓另一个绿洲政权",at("再到龟兹国",6240,6120)),
        hint("从库车向西北，翻过天山到伊塞克湖。",at("又转向西北",15933,1340),[79.11,42.08,2.98]),
        route(["qiuci","lingshan","yisai","suiye"],"envoy","person","向西北翻天山 · 往碎叶",at("又转向西北",15933,1340),{beat:"mountains",travelMs:6300}),
        focus("lingshan","mountains","pass","凌山 · 翻越天山","古道精确位置未定，图上画方向",at("凌山翻过天山",18633,4040),"army"),
        focus("suiye","khan","official","碎叶 · 西突厥活动重镇","传记记叶护可汗在这一带接应",at("在这里遇到叶护可汗",32173,7580),"message"),
      ],
      sources:[crossing,record,calendar],
    }),
    frame({
      phase:"action",heading:"从中亚城邦往南，跨过铁门走向天竺",
      when:"西行中段 · 越阿姆河与兴都库什",where:"碎叶 → 康国 → 铁门 → 巴米扬",view:[70.85,39.65,3.45],
      contextMap:null,
      caption:"中亚与北天竺 · 地名据记载约示",
      lead:"从碎叶向西到粟特地区，再向南越河与雪山。",guidePlaces:centralAsiaGuide,
      stageBeats:[tab("sogd","康国","撒马尔罕"),tab("iron","铁门","越阿姆河"),tab("south","跨雪山","到北天竺")],
      spoken:[
        say("离开碎叶后，玄奘继续往西，走到康国。它在今天撒马尔罕一带，是粟特商旅活动的地区里的一座城邦。"),
        say("再往南，要过山间的铁门，渡过阿姆河，进入吐火罗地区。缚喝在今阿富汗巴尔赫一带，是他在这里经过的佛教重镇。"),
        say("他翻过兴都库什山区，经过巴米扬，到达北天竺的健驮逻一带，位置在今天巴基斯坦白沙瓦附近。古人说的天竺包括许多政权，玄奘还要继续往东南。"),
      ],
      actions:[
        route(["suiye","samarkand"],"envoy","person","从碎叶往西 · 到康国",at("玄奘继续往西",1300,1180),{beat:"sogd",travelMs:3450}),
        focus("samarkand","sogd","fort","康国 · 粟特城邦","今天撒马尔罕一带",at("走到康国",2700,2580)),
        route(["samarkand","iron","balkh"],"envoy","person","越铁门及阿姆河 · 到缚喝",at("要过山间的铁门",10400,820),{beat:"iron",travelMs:4750}),
        focus("iron","iron","pass","铁门 · 通往阿姆河的山口","今乌兹别克斯坦南部一带",at("要过山间的铁门",10400,820),"army"),
        focus("balkh","iron","fort","缚喝 · 吐火罗地区","今阿富汗巴尔赫一带",at("缚喝在今阿富汗巴尔赫一带",14960,5380)),
        hint("从阿姆河一带向南，看山路通往北天竺。",at("他翻过兴都库什山区",20719),[71.2,34.65,3.65]),
        route(["balkh","bamiyan","gandhara"],"envoy","person","过雪山向东南 · 经巴米扬到健驮逻",at("他翻过兴都库什山区",20719),{beat:"south",travelMs:4900}),
        focus("gandhara","south","fort","健驮逻故地 · 北天竺","今巴基斯坦白沙瓦一带",at("白沙瓦附近",28839,8120)),
      ],
      sources:[crossing,record,calendar],
    }),
    frame({
      phase:"action",heading:"到那烂陀求学，见到了能讲清疑问的人",
      when:"在天竺求学期间",where:"健驮逻 → 摩揭陀 · 那烂陀与曲女城",view:[79.15,28.14,2.92],
      contextMap:null,
      caption:"古地名与今天位置并列 · 路线为主要节点示意",
      lead:"把视线落到那烂陀。最初的问题在这里得到回应。",guidePlaces:indiaGuide,
      stageBeats:[tab("arrive","到摩揭陀","那烂陀寺"),tab("study","从戒贤问学","《瑜伽师地论》"),tab("king","曲女城","戒日王接待")],
      spoken:[
        say("他又走到更靠东的摩揭陀，在今天印度比哈尔邦一带。这里有座著名的佛教学府，那烂陀。"),
        say("玄奘在这里向戒贤学习，包括他原本就想弄明白的《瑜伽师地论》。传记说，来到那烂陀以后，他还有多次外出访学。"),
        say("他也受到戒日王接待。曲女城是这位王在北印度的都城。玄奘多年问学访书，最终决定把所学和搜集的经本一起带回长安。"),
      ],
      actions:[
        route(["gandhara","nalanda"],"envoy","person","向东南 · 往摩揭陀与那烂陀",at("又走到更靠东的摩揭陀",360,240),{beat:"arrive",travelMs:4200}),
        hint("推近摩揭陀的那烂陀寺址。",at("这里有座著名的佛教学府",6100,5980),[84.35,26.25,4.0]),
        light(["nalanda"],at("这里有座著名的佛教学府",6100,5980)),
        focus("nalanda","arrive","house","那烂陀 · 摩揭陀地区","今印度比哈尔邦，佛教学府",at("这里有座著名的佛教学府",6100,5980),"envoy"),
        focus("nalanda","study","book","戒贤 · 在那烂陀传授佛学","玄奘学习《瑜伽师地论》",at("向戒贤学习",11417,980),"message"),
        hint("转到恒河上游一带的曲女城。",at("受到戒日王接待",21349,440),[80.5,27.72,3.9]),
        focus("kannauj","king","official","曲女城 · 戒日王的都城","今印度卡瑙杰，曾接待玄奘",at("受到戒日王接待",21349,440)),
      ],
      people:[person("戒贤","那烂陀教师","玄奘在他那里学习《瑜伽师地论》等经论。")],
      sources:[learning,harsha,returning,record,calendar],
    }),
    frame({
      phase:"action",heading:"回程改走盆地南缘，把经卷带回长安",
      when:"归程至645年 · 西往东",where:"葱岭 → 于阗 → 敦煌 → 长安",view:[75.80,32.85,2.18],
      contextMap:null,
      caption:"归途按主要节点示意 · 与去程分色",
      lead:"比较两条线路：去时过天山，归来走塔里木盆地南缘。",guidePlaces:indiaGuide,
      stageBeats:[tab("pass","翻葱岭","经塔什库尔干"),tab("khotan","于阗候复","今和田"),tab("home","645年归唐","敦煌到长安")],
      spoken:[
        say("归程先折向西北，再往东翻越葱岭，也就是帕米尔一带。经今天塔什库尔干和喀什附近，到达于阗。"),
        say("于阗在今天新疆和田一带，当时是盆地南缘的佛教绿洲国。玄奘在这里给唐朝上表，等朝廷回信，随后继续向东。"),
        say("他沿盆地南缘经今天民丰、且末和若羌一带，到敦煌，再经河西往东。六百四十五年，经卷随他回到长安。"),
      ],
      actions:[
        route(["gaochang","yanqi","qiuci","lingshan","suiye"],"geography",null,"去程 · 西越天山",at("归程先折向西北",120),{beat:"pass"}),
        route(["kannauj","gandhara","balkh"],"survivors","cargo","归程先向西北 · 从北天竺返回吐火罗",at("归程先折向西北",120),{beat:"pass",travelMs:2600}),
        hint("从吐火罗向东，翻过葱岭。",at("往东翻越葱岭",2020,1900),[76.8,36.90,2.55]),
        route(["balkh","pamir","tash","kashgar","khotan"],"survivors","cargo","归程向东 · 翻葱岭到于阗",at("往东翻越葱岭",2020,1900),{beat:"pass",travelMs:6200}),
        focus("tash","pass","pass","归程 · 越过葱岭","经今塔什库尔干一带，路线仅示意",at("今天塔什库尔干",5620,5500),"envoy"),
        focus("khotan","khotan","letter","于阗国 · 今和田一带","玄奘在这里上表，等待朝廷回信",at("于阗在今天新疆和田一带",9789),"message"),
        hint("从和田沿盆地南缘向东接到敦煌。",at("他沿盆地南缘",21283),[87.3,38.11,2.5]),
        route(["khotan","niyang","qiemo","ruoqiang","shazhou"],"survivors","cargo","向东 · 盆地南缘到敦煌",at("他沿盆地南缘",21283),{beat:"home",travelMs:4600}),
        focus("shazhou","home","fort","敦煌 · 归程重入河西","沿河西走廊继续东返",at("到敦煌",25543,4260),"envoy"),
        hint("由敦煌沿河西走廊回到长安。",at("再经河西往东",26383,5100),[103.4,37.55,1.98]),
        route(["shazhou","gansu","guzang","lanzhou","chungan"],"survivors","cargo","向东回唐都 · 敦煌到长安",at("再经河西往东",26383,5100),{beat:"home",travelMs:3800}),
        hint("把镜头收向长安，接到译场。",at("经卷随他回到长安",29363,8080),[107.2,35.36,3.0]),
        focus("chungan","home","chest","645年 · 携经回长安","下一步是在国内搭起译场",at("经卷随他回到长安",29363,8080),"envoy"),
      ],
      sources:[returning,translating,record,calendar],
    }),
    frame({
      phase:"aftermath",heading:"经卷回到长安，译场的人接着做了什么",
      when:"645年以后 · 译经与记述",where:"长安 · 玉华寺",view:[109.11,34.62,6.7],
      contextMap:translationContext,
      caption:"唐长安与玉华寺一带 · 译场位置约示",
      lead:"从行囊到译场，看这些经籍和见闻怎样留下。",guidePlaces:legacyGuide,
      stageBeats:[tab("return","657部","经、律、论等"),tab("translate","译经","弘福寺到慈恩寺"),tab("record","西域记","辩机参与整理"),tab("yuhua","晚年","玉华寺译经")],
      spoken:[
        say("传记把归国的典籍合计为六百五十七部，有经、律、论等，此外还有佛像和舍利。带回来的梵文经本，接下来要有人把它们译成汉文。","resolution"),
        say("唐太宗支持玄奘译经。译场先在长安弘福寺，后来到大慈恩寺。玄奘口译，其他僧人笔录、校对梵文、推敲汉语。慈恩寺还造塔安放带回的经像，今天能在那里看到大雁塔。","memory"),
        say("辩机参与整理《大唐西域记》。书里记了佛寺，也记了沿途的城邑、道路和风俗。晚年，玄奘和译经僧又到玉华寺，把《大般若经》译完。","memory"),
        say("这一次，往西的人还能带着经卷回来。再往后，安史之乱一起，先有常山、睢阳这些地方受到围攻。战乱又牵动河西，伊州守军后来很久都等不到从长安来的消息。","memory"),
      ],
      actions:[
        focus("chungan","return","chest","带回657部典籍","含经、律、论，另有佛像与舍利",at("六百五十七部",2580,2460),"message"),
        focus("hongfu","translate","book","弘福寺 · 译场起步","口译、笔录、校订分工协作",at("先在长安弘福寺",16380,2580),"envoy"),
        focus("temple","translate","house","大慈恩寺 · 今大雁塔","造塔贮存带回的经像",at("后来到大慈恩寺",18100,4300),"envoy"),
        focus("chungan","record","book","《大唐西域记》","玄奘的见闻，辩机参与整理",at("辩机参与整理",30464),"message"),
        focus("yuhua","yuhua","book","玉华寺 · 晚年译经","译完《大般若经》，今有题名石佛座",at("又到玉华寺",40824,10360),"message"),
        hint("下一组到安史之乱：先看常山与睢阳，再沿河西到伊州。",at("安史之乱一起",48828,3960),northwest),
      ],
      people:[person("辩机与译场诸僧","记录、整理与校订的人","辩机参与整理《大唐西域记》，译场多人分担笔录、核对原文和修订汉语。")],
      sources:[translating,record,artifact,calendar],
    }),
  ];
}
