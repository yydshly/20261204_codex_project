import {westernJinCharacterArt} from "./character-art.mjs";
import {callout,character,episode,focus,link,original,place as namedPlace,say} from "./pre-qin-episode-tools.mjs";

export const tanId = "emotion-v4-tan-daoji";
export const tanTitle = "檀道济 · 从历城退回的人";

const songBio = ["《宋书》卷四十三 · 檀道济传","https://www.hanyuguoxue.com/zh-hant/book/songshu/juan-43"];
const southBio = ["《南史》卷十五 · 檀道济传","https://zh.wikisource.org/wiki/南史/卷15#檀道濟"];
const campaign430 = ["《资治通鉴》卷一百二十一 · 430年黄河诸城易手","https://zh.wikisource.org/wiki/資治通鑑/卷121"];
const campaign431 = ["《资治通鉴》卷一百二十二 · 431年救滑台与撤军","https://zh.wikisource.org/wiki/資治通鑑/卷122"];
const court = ["《资治通鉴》卷一百二十三 · 436年召还和处置","https://zh.wikisource.org/wiki/資治通鑑/卷123"];
const defenders = ["《宋书》卷七十六 · 朱修之与滑台将士","https://zh.wikisource.org/wiki/宋書/卷76#朱脩之"];
const atlas450 = ["《中国疆域变迁》约450年分镜 · Zunkir 据 Graff 与 Xiong 绘制，CC BY-SA 4.0","https://commons.wikimedia.org/wiki/File:Tuoba-Wei_et_Liu-Song.svg"];
const huataiSite = ["河南省文物考古研究院 · 滑县文物保护区域评估报告","https://www.hnhx.gov.cn/portal/rootfiles/2023/02/06/1677317150332677-1677317150390281.pdf#page=7"];
const shouzhangSite = ["《东平州乡土志》卷二 · 梁山北旧寿张","https://www.shidianguji.com/book/NLG312001067007/chapter/1l9q9xwmozk09"];
const crossingSite = ["胡渭《禹贡锥指》卷十三中之上 · 孟津一带的委粟津","https://zh.wikisource.org/zh-hans/禹貢錐指_(四庫全書本)/卷13中之上"];
const lichengSite = ["中国历史地理信息系统 · 古历城县治","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_45022"];
const xunyangSite = ["中国历史地理信息系统 · 刘宋寻阳郡治","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_32601"];
const gubuSite = ["南京市文旅局 · 六合瓜埠山","https://wlj.nanjing.gov.cn/zwfw/bszlxz/202601/t20260121_5773976.html"];
const place = (name,...args)=>({...namedPlace(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  jiankang:place("建康 · 刘宋都城",[118.79,32.04],songBio,"今南京一带。420年刘裕建宋。436年朝廷拘捕檀道济的确址未详。","right"),
  pingcheng:place("平城 · 北魏都城",[113.30,40.08],campaign431,"今山西大同。430年前后，北魏皇帝是拓跋焘。","left"),
  luoyang:place("洛阳 · 黄河以南",[112.65,34.72],campaign430,"以汉魏洛阳故城一带为参照。429年前已属北魏，430年两度易手。","left"),
  hulao:place("虎牢 · 今河南汜水一带",[113.16,34.82],campaign430,"430年魏军撤离，宋军进驻，同年冬又被魏军攻取。","right"),
  huatai:place("滑台 · 今河南滑县一带",[114.52,35.59],huataiSite,"城点按滑县旧城一带作区域参照。朱修之430年驻守，431年城陷被俘。","left"),
  pengcheng:place("彭城 · 今江苏徐州",[117.19,34.26],campaign430,"刘宋北面的重镇。430年到彦之自历城退到彭城。","right"),
  xuchang:place("须昌 · 今山东东平一带",[116.23,36.02],campaign430,"《通鉴》记到彦之由淮入泗，到须昌后沿黄河西进。图上取东平湖一带作区域参照。","right"),
  huai:place("淮河 · 彭城以南",[117.28,33.00],campaign430,"淮河用于给彭城与建康定位。430年前后淮北仍有刘宋城镇。","right"),
  huang:place("黄河 · 今河道参照",[115.40,35.30],huataiSite,"蓝线仅为现代水系参照。古黄河的流向、渡口及宋魏控制线不能按今天的河道推定。","left"),
  shouzhang:place("古寿张 · 今梁山北一带",[116.09,35.89],shouzhangSite,"据地方志在梁山北一带标旧县；不是今天的寿张镇。会战的具体地点未载。","left"),
  jishui:place("古济水一带 · 只标区域",[116.43,36.20],campaign431,"史书说檀道济进至济上，转战二十余日。此点指沿线区域，不标古河道或战场确址。","left"),
  licheng:place("历城 · 今山东济南",[117.000,36.649],lichengSite,"古历城县治的参照点。断粮和撤军发生在这一段行程；量沙的营地确址未载。","right"),
  xunyang:place("寻阳 · 今九江西南一带",[115.944,29.642],xunyangSite,"江州刺史檀道济还镇之处。取寻阳郡治柴桑作区域参照。","left"),
  gubu:place("瓜步 · 今南京六合瓜埠",[118.864,32.244],gubuSite,"450年北魏军到长江北岸的瓜步，点标瓜埠山一带。","right"),
  shicheng:place("石头城 · 建康西部",[118.751,32.053],southBio,"《南史》记宋文帝登石头城望江。点用今南京清凉山一带定位。","left"),
  yangtze:place("长江 · 今水系参照",[118.67,32.16],gubuSite,"用今天的河道辨别瓜步、建康与长江两岸。","left"),
  northBank:{coords:[112.58,35.18],precision:"region"},
  southward:{coords:[116.98,35.24],precision:"region"},
};
const liuSong = {id:"song",name:"刘宋",color:"#21566c"};
const northernWei = {id:"wei",name:"北魏",color:"#693858"};
const wide = [105.1,26.5,124.8,44.2];
const fromHuai = [110.15,29.3,120.7,39.1];
const front = [111.9,33.65,118.8,37.65];
const riverCities = [113.82,35.05,117.89,37.22];
const capitalReach = [114.7,28.58,120.28,33.43];
const localMaps = {replaceTerritories:true,territories:{},references:[],region:front,locatorOverview:"黄河诸城与淮北"};
const frame = {map:"jiankang",mapLayout:"tan-daoji",physical_map:true,prioritizeCityLabels:true,
  characterArt:westernJinCharacterArt,eraLabel:"刘宋 · 北魏",factions:[liuSong,northernWei],contextMap:localMaps};
const camera = (id,bounds,start)=>({id:tanId+"-"+id,bounds,start});
const city = (cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const view = (cue,position,guidance)=>({...callout(cue,guidance),view:position});
const bearing = (cue,path,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,
  travelMs:4200,approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const ring = (cue,place,until)=>({type:"route",cue,paths:[],rings:[place],radius:31,tone:"march",until});
const river = (cue,place,name,bounds)=>({type:"river-feature",cue,place,river:name,bounds,tone:"river"});
const focusClear = cue=>({type:"focus-clear",cue});
const yellow = cue=>river(cue,"huang","Huang",[112.3,34.64,117.6,36.04]);
const yangtze = cue=>river(cue,"yangtze","Yangtze",[118.58,31.90,119.4,32.34]);

export function tanEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",physical_map:false,contextMap:undefined,
      regionalCamera:camera("two-courts",wide,[114.15,34.95,.96]),
      when:"420—430年 · 刘宋与北魏争黄河南岸",area:"建康 · 平城 · 黄河 · 淮北",
      heading:"刘裕在建康建立刘宋，北面的战线还在来回变",
      caption:"约450年疆域参照 · 城镇按当幕标记",
      sites:["jiankang","pingcheng","luoyang","hulao","huatai","pengcheng"],
      opening:"先用两朝的都城定位，再看黄河以南和淮河以北的城镇。",
      spoken:[
        say("上一回结束在长江边的建康。四百二十年，刘裕在这里建了刘宋。檀道济就是当年随他北伐的前锋，曾从许昌打到洛阳。","context"),
        say("往北看，今天山西大同一带的平城，是北魏的都城。四百三十年前后，北边在位的是拓跋焘，南边在建康的是刘裕的儿子宋文帝刘义隆。","context"),
        say("两国在黄河以南争夺城池。刘裕去世后，洛阳、虎牢和滑台先后落入北魏。再往南，淮河以北的彭城，仍由刘宋守着。图上的后期疆域用来辨南北，前线要跟着城池的归属看。","resolution"),
      ],
      actions:[
        city("在这里建了刘宋","jiankang","song","建康 · 刘宋都城"),
        character("在这里建了刘宋","jiankang","刘裕","emperor","420年建刘宋","南边在建康的是"),
        character("檀道济就是当年随他北伐的前锋","luoyang","檀道济","officer","曾随刘裕攻洛阳","今天山西大同一带"),
        city("山西大同一带的平城","pingcheng","wei","平城 · 北魏都城"),
        character("北边在位的是拓跋焘","pingcheng","拓跋焘","officer","北魏皇帝"),
        character("宋文帝刘义隆","jiankang","刘义隆","emperor","宋文帝"),
        view("两国在黄河以南争夺城池",[115.37,34.34,1.62],"黄河南面的几座城由北魏攻取，刘宋还守着淮北的彭城。"),
        yellow("两国在黄河以南"),
        city("洛阳、虎牢和滑台","luoyang","wei","洛阳 · 当时属魏"),
        city("洛阳、虎牢和滑台","hulao","wei","虎牢 · 属魏"),
        city("洛阳、虎牢和滑台","huatai","wei","滑台 · 属魏"),
        river("淮河以北的彭城","huai","Huai",[115.6,32.52,118.8,33.30]),
        city("淮河以北的彭城","pengcheng","song","彭城 · 刘宋镇守"),
      ],
      sources:[songBio,campaign430,atlas450],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("river-forts",fromHuai,[116.20,34.31,.97]),
      when:"430年 · 到彦之北上，北魏反攻",area:"淮河 · 洛阳 · 虎牢 · 滑台",
      heading:"北魏先撤，宋军进城；入冬以后，两座城又丢了",
      caption:"战时据点 · 蓝线为今河道",
      sites:["pengcheng","xuchang","luoyang","hulao","huatai"],
      opening:"青色是刘宋，紫色是北魏。三座城先后变色，滑台一直守到下一幕。",
      spoken:[
        say("四百三十年，宋文帝派到彦之统兵北上，想把黄河以南的失地夺回来。船队由淮河入泗水，水浅走得很慢，到秋天才到须昌一带。北魏让沿河守军先撤过黄河，宋军进驻洛阳、虎牢和滑台。","context"),
        say("留守滑台的是朱修之。宋将王仲德担心，魏军是回去集合兵力，等天冷了还会再来。果然这一年入冬，北魏军渡河来攻，洛阳、虎牢又丢了。"),
        say("到彦之带着患病的士卒向彭城退。滑台还没失守，魏军随后围城。朝廷让檀道济接手，从东面去救留在滑台的守军。","resolution"),
      ],
      actions:[
        city("把黄河以南的失地夺回来","luoyang","wei","洛阳 · 魏"),
        city("把黄河以南的失地夺回来","hulao","wei","虎牢 · 魏"),
        city("把黄河以南的失地夺回来","huatai","wei","滑台 · 魏"),
        river("船队由淮河入泗水","huai","Huai",[115.6,32.52,118.8,33.30]),
        bearing("船队由淮河入泗水",["huai","pengcheng","xuchang"],"到彦之 · 溯淮、泗北上","envoy","boat","宋军进驻洛阳"),
        city("才到须昌一带","xuchang","song","须昌 · 到彦之船队到达"),
        yellow("北魏让沿河守军"),
        city("宋军进驻洛阳","luoyang","song","洛阳 · 宋军进驻"),
        city("宋军进驻洛阳","hulao","song","虎牢 · 宋军进驻"),
        city("宋军进驻洛阳","huatai","song","滑台 · 宋军进驻"),
        character("留守滑台的是朱修之","huatai","朱修之","officer","奉命留守滑台"),
        view("北魏军渡河来攻",[114.33,34.9,1.12],"魏军由孟津一带渡河反攻，洛阳、虎牢失守，滑台仍由朱修之守着。"),
        bearing("北魏军渡河来攻",["northBank","luoyang"],"魏军 · 向南渡河攻洛阳","march","column","到彦之带着"),
        city("洛阳、虎牢又丢了","luoyang","wei","洛阳 · 魏夺回"),
        city("洛阳、虎牢又丢了","hulao","wei","虎牢 · 魏夺回"),
        city("向彭城退","licheng","song","历城 · 退军经过"),
        bearing("向彭城退",["licheng","pengcheng"],"到彦之 · 向南撤往彭城","custody","column"),
        city("向彭城退","pengcheng","song","彭城 · 宋军撤回"),
        ring("魏军随后围城","huatai"),
      ],
      sources:[campaign430,campaign431,defenders,huataiSite,crossingSite],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("food-and-forts",riverCities,[116.18,36.07,.90]),
      when:"431年 · 援军到历城，滑台被攻破",area:"滑台 · 古寿张 · 古济水 · 历城",
      heading:"檀道济在济水沿线多次打赢，仍没能把粮和援兵送进滑台",
      caption:"进兵虚线示意 · 清水、高梁亭未定位",
      sites:["huatai","shouzhang","jishui","licheng"],
      opening:"从滑台向东看古济水一带，分清是守军盼援，还是援军缺粮。",
      spoken:[
        say("第二年正月，檀道济奉命去救滑台。《通鉴》写他从清水出兵，先到寿张一带。王仲德、段宏等随他作战。宋军转战高梁亭，又到济水一带，二十多天里多次打赢。","context"),
        say("到了历城，也就是今天济南一带，北魏的叔孙建等纵轻骑前后拦截，烧了谷草。檀道济的兵少了吃的，到了这里就走不动了。"),
        say("滑台那边，朱修之带人守了几个月。《宋书》说，粮尽时，守军只得熏鼠充饥。城破后，朱修之和同军的邢怀明都被俘，朱修之后来辗转回到刘宋。多数守城士卒后来去了哪里，书里没有一一交代。","resolution"),
      ],
      actions:[
        city("奉命去救滑台","huatai","song","滑台 · 朱修之还在守"),
        ring("奉命去救滑台","huatai"),
        city("先到寿张一带","shouzhang","song","古寿张 · 援军交战"),
        character("先到寿张一带","shouzhang","檀道济","officer","领援军北上","到了历城"),
        callout("王仲德、段宏等随他作战","王仲德与段宏随檀道济作战。段宏就是上篇在青泥找到刘义真的参军。"),
        {type:"light",cue:"又到济水一带",places:["jishui"],symbol:"label",tone:"river"},
        bearing("又到济水一带",["shouzhang","jishui","licheng"],"沿济水一带转战 · 到历城","envoy","column"),
        city("到了历城","licheng","song","历城 · 援军受阻"),
        character("北魏的叔孙建等","licheng","叔孙建","officer","北魏将领，领兵截援","滑台那边"),
        focus("烧了谷草","licheng","grain","援军缺粮 · 停在历城","《通鉴》记魏骑烧谷草，援军未能再进","army"),
        focusClear("滑台那边"),
        view("滑台那边",[114.78,35.56,1.70],"从历城转回西面的滑台。城里等了数月，援军没能进城。"),
        character("朱修之带人守了几个月","huatai","朱修之","officer","数月坚守滑台","都被俘"),
        focus("守军只得熏鼠充饥","huatai","grain","滑台粮尽","《宋书》记将士熏鼠充饥","army"),
        city("城破后","huatai","wei","滑台 · 城破归魏"),
        character("邢怀明都被俘","huatai","邢怀明","officer","《宋书》记同被俘","书里没有一一交代"),
      ],
      sources:[songBio,campaign431,defenders,huataiSite,shouzhangSite,lichengSite],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("withdrawal",[114.8,33.85,118.87,37.31],[116.9,36.21,1.05]),
      when:"431年 · 军粮用尽，从历城撤还",area:"历城 · 南撤方向 · 寻阳",
      heading:"唱筹量沙怎样见于史书，撤回的又是哪支军队",
      caption:"唱筹量沙见《南史》《通鉴》",
      sites:["licheng","xunyang"],
      opening:"历城是退军的已知地点；图上的近景只示意当时处境。",
      spoken:[
        say("历城这一路也没有粮了，檀道济只能撤。按《南史》和《资治通鉴》的说法，有士兵逃到魏营，说宋军已经断粮，魏兵便来追。","context"),
        say("史书说，夜里宋军把沙子当成粮食来量，一边大声报数，再把剩下的一点米撒在上面。天亮后，魏军误以为宋军还有粮。据《通鉴》，那个报讯的士兵被魏军当成说谎的人杀了。"),
        say("史书还说，檀道济自己穿白衣坐车，让士卒披甲，领着队伍徐徐撤出。魏军疑有伏兵，没有逼近。《宋书》也记他带队从历城撤回，却没有记量沙的细节。量在哪里、用了多少沙和米，都没有留下记录。","resolution"),
      ],
      actions:[
        city("历城这一路也没有粮了","licheng","song","历城 · 断粮撤还"),
        character("有士兵逃到魏营","licheng","宋军逃兵","villager","告知北魏缺粮，姓名未载","史书说，夜里"),
        ring("魏兵便来追","licheng","领着队伍徐徐撤出"),
        focus("把沙子当成粮食来量","licheng","grain","夜里 · 量沙并报数","《南史》《通鉴》记唱筹量沙；营地未定位","memory"),
        focus("剩下的一点米撒在上面","licheng","grain","把少量米撒在沙上","后出史书的叙述；没有留下军粮或用沙的数目","memory"),
        focus("那个报讯的士兵","licheng","person","报讯士兵未能归来","《通鉴》记魏军以所报为假，将他杀死","army"),
        focusClear("檀道济自己穿白衣"),
        character("檀道济自己穿白衣","licheng","檀道济","officer","领着披甲士卒撤出"),
        view("领着队伍徐徐撤出",[116.5,34.55,1.0],"撤下的是檀道济这支援军。滑台守军已经被俘。路线只指方向。"),
        bearing("领着队伍徐徐撤出",["licheng","southward"],"从历城撤还 · 只标南退方向","custody","column"),
        callout("没有记量沙的细节","《宋书》只记从历城率军撤回。量沙过程按《南史》《通鉴》的叙述呈现。"),
      ],
      sources:[songBio,southBio,campaign431,lichengSite],
    },
    {
      ...frame,phase:"action",factions:[liuSong],regionalCamera:camera("summons",capitalReach,[117.23,30.68,.83]),
      when:"435—436年 · 从寻阳入朝，再被召回",area:"寻阳 · 长江下游 · 建康",
      heading:"一道召命让他入都，另一道召命截在归船开动以前",
      caption:"《宋书》记两次召命 · 渡口和途经地点未详",
      sites:["xunyang","jiankang"],
      opening:"寻阳在上游、建康在下游。先看随召入都，再看船为什么没能开。",
      spoken:[
        say("北伐结束，檀道济带着自己的队伍回到刘宋，官升司空，继续以江州刺史的身份镇守寻阳，也就是今天江西九江一带。四百三十五年，北魏又犯边，宋文帝病重，这时朝廷召他下江到建康。","context"),
        say("执掌朝政的彭城王刘义康担心，万一皇帝去世，功高、有兵、又有几个能任事的儿子的檀道济将难以控制。《南史》记他的妻子向氏担忧，这道召命会给他带来祸事。"),
        say("到第二年春天，皇帝一度好转，檀道济获准回寻阳。他到了船边还没动身，皇帝的病又加重。按《南史》和《通鉴》的说法，刘义康假托诏命把他叫回，在送行的场合将他扣下。","resolution"),
      ],
      actions:[
        city("镇守寻阳","xunyang","song","寻阳 · 檀道济驻地"),
        character("以江州刺史的身份镇守寻阳","xunyang","檀道济","officer","任江州刺史，驻守寻阳","这时朝廷召他"),
        city("到建康","jiankang","song","建康 · 召檀道济入朝"),
        bearing("这时朝廷召他",["xunyang","jiankang"],"召檀道济 · 向东顺江入都","envoy","boat","皇帝一度好转"),
        character("彭城王刘义康担心","jiankang","刘义康","prince","宋文帝弟，掌朝政","皇帝一度好转"),
        character("妻子向氏担忧","xunyang","向氏","elder","《南史》记她曾出言提醒","皇帝一度好转"),
        focus("檀道济获准回寻阳","jiankang","boat","准备回镇 · 船未开","已下船，等候出发；具体渡口未载","memory"),
        character("到了船边还没动身","jiankang","檀道济","officer","还没启程就被召回"),
        city("在送行的场合将他扣下","jiankang","song","建康 · 被扣下"),
        focus("在送行的场合将他扣下","jiankang","tablet","再召 · 被交给廷尉","《宋书》记被收押，后出史书写刘义康假托诏命","army"),
      ],
      sources:[songBio,southBio,court,xunyangSite],
    },
    {
      ...frame,phase:"action",factions:[liuSong],regionalCamera:camera("the-two-cases",capitalReach,[117.26,30.75,.90]),
      when:"436年 · 建康与寻阳两地处置",area:"建康 · 寻阳",
      heading:"与檀道济一同遇害的，有亲属，也有随他多年的人",
      caption:"处置分在两地 · 诏书所列为朝廷指控",
      sites:["jiankang","xunyang"],
      opening:"先看都城受刑的人，再沿江向上看被追到寻阳的人。",
      spoken:[
        say("四百三十六年春，朝廷下诏，说檀道济私下给人钱财、招揽强悍之人，想趁皇帝病重作乱。这些是诏书里的指控。被拘的时候，《南史》记下檀道济说的一句话。","context"),
        say(quote.text,"quote"),
        say("三月，檀道济和儿子檀植等人在建康被杀。跟随他多年的参军薛彤，也在建康伏法。朝廷又派人到寻阳，杀了他的几个儿子和另一名参军高进之。孙辈檀孺获赦，军中的一般士卒后来怎样，史书没有逐一交代。","resolution"),
      ],
      actions:[
        city("朝廷下诏","jiankang","song","建康 · 朝廷下诏"),
        character("被拘的时候","jiankang","檀道济","officer","被拘后交廷尉","三月，檀道济"),
        original(quote,"三月，檀道济"),
        view("三月，檀道济",[117.59,30.94,.91],"《宋书》记檀道济与儿子檀植等在建康被杀。"),
        focus("儿子檀植等人","jiankang","tablet","建康 · 檀道济与亲属被杀","《宋书》记子檀植等同遭处置","army"),
        focusClear("参军薛彤"),
        character("参军薛彤","jiankang","薛彤","officer","参军 · 建康遇害"),
        view("朝廷又派人到寻阳",[117.22,30.53,.94],"江州治所在寻阳。高进之和檀道济几名儿子也遭处置。"),
        bearing("朝廷又派人到寻阳",["jiankang","xunyang"],"朝廷遣人 · 向西到寻阳","dispatch","party"),
        city("朝廷又派人到寻阳","xunyang","song","寻阳 · 旧部与亲属被杀"),
        character("另一名参军高进之","xunyang","高进之","officer","参军 · 寻阳遇害"),
        callout("孙辈檀孺获赦","《宋书》记檀孺获赦。已知被牵连者的名单在此，不等于全部旧部都被处置。"),
      ],
      sources:[songBio,southBio,court,xunyangSite],
    },
    {
      ...frame,phase:"aftermath",physical_map:false,contextMap:undefined,
      regionalCamera:camera("across-the-river",[113.2,29.9,122.5,36.0],[117.93,32.9,1.09]),
      when:"450年 · 魏军到瓜步，史传回望",area:"瓜步 · 长江 · 建康石头城",
      heading:"十四年后，宋文帝隔着长江望向瓜步",
      caption:"约450年疆域 · 瓜步是魏军到达处，建康仍属刘宋",
      sites:["gubu","shicheng","jiankang"],
      opening:"长江以北是魏军到达的瓜步，南岸是仍由刘宋掌握的建康。",
      spoken:[
        say("四百五十年，也就是檀道济死后十四年，北魏军打到了长江北岸的瓜步。江南岸就是建康，刘宋的都城还在。","context"),
        say("《南史》说，宋文帝登上石头城望江，感叹如果檀道济还在，何至于此。十四年前在朝廷手里失去的，还有跟他一同打过仗的人。史书留下了檀道济的名字，也留下了薛彤和高进之。","memory"),
        say("接着把地图移向北朝。下一篇从《木兰诗》看北方怎样征兵，也看看一首诗能留下哪些生活线索。","resolution"),
      ],
      actions:[
        city("长江北岸的瓜步","gubu","wei","瓜步 · 魏军到长江北岸"),
        city("江南岸就是建康","jiankang","song","建康 · 刘宋都城仍在"),
        yangtze("江南岸就是建康"),
        view("登上石头城望江",[119.05,31.83,3.14],"北岸是瓜步，南岸石头城的宋文帝隔江望去。"),
        character("登上石头城望江","shicheng","刘义隆","emperor","《南史》记登城望江"),
        focus("如果檀道济还在","shicheng","tablet","450年 · 宋文帝回望","《南史》记宋文帝登城感叹","memory"),
        focusClear("接着把地图移向北朝"),
        view("接着把地图移向北朝",[116.43,34.92,.95],"由江畔拉远，下一篇转向北朝的征兵与《木兰诗》。"),
      ],
      nextTheme:link("emotion-folk-mulan-fubing","《木兰诗》与北朝征兵"),
      sources:[southBio,atlas450,gubuSite],
    },
  ],{shortLabels:true});
}
