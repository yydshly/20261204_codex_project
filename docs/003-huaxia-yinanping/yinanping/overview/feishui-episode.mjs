import {westernJinCharacterArt} from "./character-art.mjs";
import {feishuiTerritories,feishuiMapCredit} from "./feishui-territories.mjs";
import {oldPengze} from "./tao-yuanming-episode.mjs";
import {callout,character,episode,focus,link,place as namedPlace,say} from "./pre-qin-episode-tools.mjs";

export const feishuiId = "guard-ancient-feishui";
export const feishuiTitle = "淝水两岸 · 退阵与渡河";

const chronicle = ["《资治通鉴》卷一百五 · 383年两军进退与战后","https://zh.wikisource.org/wiki/資治通鑑_(胡三省音注)/卷105"];
const yan = ["《资治通鉴》卷一百二 · 王猛攻邺、前燕灭亡","https://www.shidianguji.com/book/SBCK029/chapter/SBCK029_339"];
const shu = ["《资治通鉴》卷一百三 · 前秦攻取梁、益","https://www.shidianguji.com/book/SK0742/chapter/1kfe1vjqhzf2z"];
const north = ["《资治通鉴》卷一百四 · 灭前凉、代与取襄阳","https://www.shidianguji.com/book/SBCK029/chapter/SBCK029_346"];
const jinRecord = ["《晋书》卷七十九 · 谢安、谢玄传","https://zh.wikisource.org/wiki/晉書/卷079"];
const qinRecord = ["《晋书》卷一百十四 · 苻坚载记","https://zh.wikisource.org/wiki/晉書/卷114"];
const zhu = ["《晋书》卷八十一 · 朱序与母亲韩氏","https://www.shidianguji.com/book/LS0005/chapter/LS0005_1079"];
const local = ["寿县人民政府 · 淝水之战古战场与八公山","https://www.shouxian.gov.cn/lyzn/y/7847321.html"];
const luokou = ["淮南市大通区人民政府 · 洛涧入淮口","https://www.hndt.gov.cn/dtgs/xzjd/8059364.html"];
const water = ["寿县水利局 · 寿县水资源综合规划","https://www.huainan.gov.cn/group1/M00/16/2B/rB406mSQAVCABxEJABOv70yf-l0961.pdf#page=12"];
const museum = ["《人民日报》· 安徽楚文化博物馆的战场沙盘","https://paper.people.com.cn/rmrb/images/2023-07/24/11/rmrb2023072411.pdf#page=1"];
const place = (name,...args)=>({...namedPlace(name,...args),mapName:name.split(" · ",1)[0]});
const anchor = (lon,lat) => ({coords:[lon,lat],precision:"region"});
const places = {
  changan:place("长安 · 前秦都城",[108.89,34.31],qinRecord,"以今西安西北汉长安故城一带为参照。苻坚从此南征。","left"),
  ye:place("邺 · 前燕都城",[114.63,36.27],yan,"今河北临漳一带。370年王猛等攻克邺，前燕亡。","right"),
  chengdu:place("成都 · 益州",[104.07,30.66],shu,"373年前秦攻取梁、益。成都用来辨认益州；381年前后西南控制情况因地而异。","left"),
  guzang:place("姑臧 · 前凉都城",[102.64,37.93],north,"今甘肃武威一带。376年张天锡降秦，前凉亡。","left"),
  dai:place("代地 · 盛乐参照",[111.8,40.38],north,"盛乐在今内蒙古和林格尔一带。拓跋什翼犍遇害后，前秦分置旧部。图用区域参照，未画代国精确疆界。","right"),
  jiankang:place("建康 · 东晋都城",[118.78,32.06],jinRecord,"今南京一带。谢安在朝廷主持防务，谢石统军、谢玄领前锋。","right"),
  xiangyang:place("襄阳 · 今湖北襄阳",[112.15,32.04],zhu,"汉水旁的东晋要地。378至379年秦军围攻。朱序被俘，韩氏参与补筑城防。","left"),
  jiangling:place("江陵 · 今湖北荆州",[112.23,30.33],chronicle,"用来定位东晋荆州方向的长江防务。此图只画战略方位。","left"),
  xiangcheng:place("项城 · 今河南沈丘附近约位",[115.10,33.34],chronicle,"383年苻坚屯大军在项城，得报后率轻骑前往寿阳。古项城仅作区域标示。","left"),
  yingkou:place("颍口 · 颍水入淮口",[116.39,32.52],local,"今寿县正阳关一带。用于标示苻融前锋先临淮河。","left"),
  shouyang:place("寿阳 · 今安徽寿县",[116.788,32.577],local,"淮南重镇。本篇以今寿县旧城一带标古寿阳，不把现存城墙当作东晋原貌。","left"),
  reliefApproach:anchor(116.952,32.64),
  xiashi:place("硖石 · 淮河峡口约位",[116.656,32.653],chronicle,"胡彬得知寿阳陷落后退保硖石。以凤台与八公山之间的淮河峡口标方位，营地未详。","left"),
  luojian:place("洛涧 · 今淮南东部洛口一带",[117.123,32.671],luokou,"洛涧是寿阳以东汇入淮河的一条水道。点位取洛口区域，不定位梁成布阵处或渡口。","right"),
  jinCamp:place("晋军驻地 · 洛涧以东约位",[117.257,32.646],chronicle,"《通鉴》记谢石、谢玄等一度止于离洛涧二十五里处。此处只作东面相对位置。","right"),
  bagong:place("八公山 · 寿县北",[116.805,32.652],local,"苻坚在寿阳望见山上草木疑为晋军。图只指山的方位。","left"),
  feishui:place("淝水 · 寿阳附近战事约位",[116.77,32.57],local,"事件点沿用导览的寿阳一带约位。近景用今天的东淝河提示两岸，渡河确址、阵列长度和古河道细节未详。","left"),
  dongfei:place("东淝河 · 今河道示意",[116.828,32.574],water,"蓝色线对照今东淝河，只用来辨方向。古河道和渡口未复原。","left"),
  eastBank:place("淝水东侧 · 晋军示意",[116.879,32.550],chronicle,"两军相对位置示意，不作古营址复原。","right"),
  westBank:place("淝水西侧 · 秦军示意",[116.790,32.548],chronicle,"秦军临水列阵的大致方向。下令后撤时用短箭头示意。","left"),
  back:anchor(116.698,32.555),
  huaibei:place("淮河以北 · 乡人送饭，地点不详",[116.70,32.780],chronicle,"《通鉴》只说苻坚到淮北饥甚，有民送饭与猪腿，未记姓名和村落。点用淮河北岸作区域提示。","right"),
  luoyang:place("洛阳 · 苻坚收拢散兵",[112.645,34.722],chronicle,"《通鉴》记苻坚一路收集离散者，到了洛阳规模有所恢复，后来回长安。","left"),
  guandong:place("关东 · 慕容垂重建燕",[114.45,37.26],chronicle,"此处只标太行山东一带的政局变化，不指一座都城。","right"),
  guanzhong:place("关中 · 姚苌起兵",[108.98,34.62],chronicle,"前秦战败后姚苌据关中一带起兵，后来建立后秦；不以此区域点代替后秦疆界。","left"),
  pengze:place("古彭泽 · 下一篇陶渊明",oldPengze.coords,oldPengze.source,"405年陶渊明辞彭泽县令。东晋县治取今江西湖口柳德昭一带约位。","right"),
};

const formerQin={id:"fu-qin",name:"前秦",color:"#993f2d"};
const eastJin={id:"jin",name:"东晋",color:"#21566c"};
const battleEra={
  replaceTerritories:true,territories:feishuiTerritories,principal:"qinBattle",
  region:[96,24,125,44],locatorOverview:"前秦与东晋 · 战前概形",
  references:[
    {place:"qinBattle",coords:[112.28,37.55],name:"前秦",color:"#b16348"},
    {place:"jinBattle",coords:[114.97,28.65],name:"东晋",color:"#497e88"},
  ],
};
const battleFull={contextMap:battleEra,caption:"战前范围概形 · 寿阳易手另标"};
const localMaps={
  replaceTerritories:true,territories:{},references:[],
  region:[116.2,32.30,117.6,32.91],locatorOverview:"淮河与寿阳",
};
const breakUpMap={
  replaceTerritories:true,territories:{},references:[],
  region:[106.5,27,120.5,41],locatorOverview:"关中、淮河与江南",
};
const national=[99.4,25.3,123.6,43.7];
const front=[107.9,29.0,120.1,36.5];
const huai=[116.34,32.25,117.49,33.04];
const banks=[116.55,32.38,117.03,32.77];
const frame={map:"yongjia",mapLayout:"feishui-banks",physical_map:true,prioritizeCityLabels:true,
  characterArt:westernJinCharacterArt,eraLabel:"东晋 · 十六国",factions:[formerQin,eastJin]};
const camera=(id,bounds,start)=>({id:feishuiId+"-"+id,bounds,start});
const city=(cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const view=(cue,position,guidance)=>({...callout(cue,guidance),view:position});
const move=(cue,from,to,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[[from,to]],direction,tone,traveler,until,travelMs:3600,approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const on=(cue,...parties)=>({type:"faction-focus",cue,parties});
const waterLine=cue=>({type:"river-feature",cue,place:"dongfei",schematic:true,
  coordinates:[[116.813,32.638],[116.820,32.608],[116.828,32.574],[116.838,32.550],[116.831,32.519],[116.845,32.477],[116.848,32.444]]});

export function feishuiEpisode() {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("rise",national,[112.0,34.05,.88]),
      contextMap:battleEra,initialTerritories:[],
      when:"321年以后—376年 · 北方重分重合",area:"寿春一带 · 长安 · 邺 · 姑臧 · 代地",
      heading:"祖逖留下的是江淮防线的一段，北方后来又被合在一起",
      caption:"北方旧国以都城定位 · 消长按旁白分步显示",
      sites:["shouyang","changan","ye","guzang","dai"],
      opening:"从祖约退到的寿春一带往北看。先辨认长安和几个北方政权的驻地。",
      spoken:[
        say("祖逖去世以后，祖约退到寿春一带。后来这座淮河边的城叫寿阳，就在今天安徽寿县。往后六十多年，东晋仍要守这条通向江南的路，北方的对手却已经变了。","context"),
        say("西边的长安是前秦都城。苻坚是前秦的君主。三百七十年，王猛带前秦军打进邺，灭了慕容氏的前燕。三年后，秦军又从东晋手里拿下梁州、益州。"),
        say("三百七十六年，河西姑臧的前凉投降。北边拓跋氏的代国也被攻破，拓跋什翼犍在内乱中遇害。到这里，北方几个主要政权陆续归入前秦的控制。"),
      ],
      actions:[
        city("祖约退到寿春一带","shouyang","jin","寿春一带 · 后称寿阳"),on("祖约退到寿春一带","jin"),
        city("长安是前秦都城","changan","fu-qin","长安 · 前秦都城"),on("长安是前秦都城","fu-qin","jin"),
        character("苻坚是前秦的君主","changan","苻坚","emperor","前秦君主","王猛带前秦军打进邺"),
        city("王猛带前秦军打进邺","ye","fu-qin","370年 · 前燕都城陷落"),
        move("王猛带前秦军打进邺","changan","ye","秦军 · 东向前燕","army","column","三年后，秦军又从东晋手里"),
        character("王猛带前秦军打进邺","ye","王猛","officer","领兵攻克邺城","三年后，秦军又从东晋手里"),
        city("秦军又从东晋手里拿下梁州","chengdu","fu-qin","373年 · 梁益入秦"),
        city("河西姑臧的前凉投降","guzang","fu-qin","376年 · 前凉降秦"),
        city("北边拓跋氏的代国","dai","fu-qin","376年 · 代国旧地"),
        {type:"territory-context",cue:"北方几个主要政权",places:["qinBattle","jinBattle"],caption:"战前前秦、东晋主要范围 · 各城另标年份"},
      ],
      sources:[yan,shu,north,feishuiMapCredit],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("rivers",front,[114.5,31.29,.94]),contextMap:battleEra,
      when:"379—383年 · 东晋守江淮",area:"襄阳 · 江陵 · 建康",
      heading:"先守上游和淮河，再守江南的都城",
      caption:"战前范围为概形 · 襄阳379年易手",
      sites:["xiangyang","jiangling","shouyang","jiankang"],
      opening:"建康在长江下游，寿阳在它的西北，襄阳则在更西的汉水边。",
      spoken:[
        say("东晋的都城在长江下游的建康，也就是今天南京。往西有江陵，长江上游的防务从这里往外守。寿阳在建康西北的淮河边，守在都城前面。再往西，襄阳卡着汉水。","context"),
        say("前秦围襄阳时，守城的朱序有位母亲韩氏。她登城看了西北角，带着婢女和城中女子，在里面再筑一道墙。后来外城那一角果然破了，守军退到她们筑的新墙。"),
        say("三百七十九年，襄阳最后还是失守，朱序被俘，在前秦任职。四年后苻坚大举南下，东晋由谢安在建康主持防务，谢石统领前线大军，谢玄带前锋。"),
      ],
      actions:[
        city("长江下游的建康","jiankang","jin","建康 · 东晋都城"),on("长江下游的建康","jin","fu-qin"),
        city("往西有江陵","jiangling","jin","江陵 · 长江中游"),
        city("寿阳在建康西北","shouyang","jin","寿阳 · 淮河前线"),
        city("襄阳卡着汉水","xiangyang","jin","襄阳 · 汉水要地"),
        view("前秦围襄阳时",[113.0,31.72,1.24],"先看襄阳。朱序母亲韩氏与城中女子参与补城。"),
        character("有位母亲韩氏","xiangyang","韩氏","elder","带城中女子筑墙","襄阳最后还是失守"),
        focus("再筑一道墙","xiangyang","fort","墙内再筑一道墙","《晋书》记韩氏与婢女、城中女子筑墙","civilian"),
        city("襄阳最后还是失守","xiangyang","fu-qin","379年 · 襄阳失守"),
        {type:"focus-clear",cue:"朱序被俘"},
        character("朱序被俘","xiangyang","朱序","officer","东晋守将被俘"),
        view("东晋由谢安在建康",[116.40,31.52,1.01],"建康部署应战。谢石统军，谢玄领前锋。"),
        character("东晋由谢安在建康","jiankang","谢安","officer","主持东晋防务"),
      ],
      sources:[zhu,chronicle,jinRecord,feishuiMapCredit],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("advance",front,[113.70,32.39,.90]),contextMap:battleEra,
      when:"383年秋冬 · 两军相向",area:"长安 · 项城 · 颍口 · 寿阳",
      heading:"军队来自许多地方，到寿阳的时间却不同",
      caption:"战前范围为概形 · 行军虚线只连已知节点",
      sites:["changan","xiangcheng","yingkou","shouyang","xiashi"],
      opening:"把苻坚的主力和苻融的前锋分开，再看由东面溯淮的晋军。",
      spoken:[
        say("三百八十三年秋，苻坚从长安出发，到了项城。此时河西的军队才到咸阳，巴蜀的军队还沿江而下。军队虽多，各路还没到齐。苻坚的弟弟苻融带着前锋，先到了颍水汇入淮河的颍口。","context"),
        say("十月，苻融攻下寿阳，守将徐元喜被俘。东晋派水军将领胡彬来救，船队还没能进城，就听到了寿阳失守的消息，只好退到硖石。"),
        say("胡彬粮尽，派人悄悄给谢石送信。这人被秦军捉住。苻融判断晋军少，催苻坚赶来。苻坚把大军留在项城，只带轻骑赶到寿阳。这样前锋先撞上了来援的晋军。","resolution"),
      ],
      actions:[
        city("苻坚从长安出发","changan","fu-qin","长安 · 苻坚出发"),on("苻坚从长安出发","fu-qin","jin"),
        move("苻坚从长安出发","changan","xiangcheng","苻坚 · 自长安向东南","army","column","十月，苻融攻下寿阳"),
        city("到了项城","xiangcheng","fu-qin","项城 · 主力驻留"),
        character("到了项城","xiangcheng","苻坚","emperor","率军至项城","只带轻骑赶到寿阳"),
        city("淮河的颍口","yingkou","fu-qin","颍口 · 前锋到淮河"),
        character("淮河的颍口","yingkou","苻融","prince","前锋先到颍口","十月，苻融攻下寿阳"),
        move("十月，苻融攻下寿阳","yingkou","shouyang","苻融 · 沿淮攻寿阳","army","column","胡彬粮尽"),
        city("守将徐元喜被俘","shouyang","fu-qin","十月 · 寿阳失守"),
        character("守将徐元喜被俘","shouyang","徐元喜","officer","守将被俘","苻融判断晋军少"),
        view("只好退到硖石",[116.70,32.37,2.48],"胡彬的水军没能进寿阳。在图上看从淮河来向折回硖石。"),
        move("只好退到硖石","reliefApproach","xiashi","胡彬水军 · 转退硖石","envoy","boat","只带轻骑赶到寿阳"),
        city("只好退到硖石","xiashi","jin","硖石 · 胡彬退守"),
        character("只好退到硖石","xiashi","胡彬","officer","水军退保硖石"),
        callout("这人被秦军捉住","胡彬的送信人未留姓名，信件也未能送到晋营。"),
        view("只带轻骑赶到寿阳",[115.88,32.63,1.84],"主力留在项城。苻坚领轻骑先赶到寿阳。"),
        move("只带轻骑赶到寿阳","xiangcheng","shouyang","轻骑 · 项城至寿阳","custody","rider"),
        character("只带轻骑赶到寿阳","shouyang","苻坚","emperor","主力仍在项城"),
      ],
      sources:[chronicle,qinRecord,local,feishuiMapCredit],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("luojian",huai,[117.06,32.53,1.03]),contextMap:localMaps,fullMapContext:battleFull,
      when:"383年冬 · 朱序传话，晋军先打洛涧",area:"寿阳 · 洛涧 · 晋军驻地",
      heading:"朱序送来一句消息，先到的秦军还没有后援",
      caption:"营地是相对位置 · 洛涧按入淮口定位",
      sites:["shouyang","luojian","jinCamp"],
      opening:"寿阳往东是洛涧。晋军要西进，先得跨过这条入淮的水道。",
      spoken:[
        say("前秦派朱序到晋军营里劝降。他原来守过襄阳，现在替秦送话，却私下告诉谢石，秦军尚未集齐，可以先打它已经到达的前锋。谢石本来想拖住秦军，谢琰劝他采用这个主意。","context"),
        say("谢玄派刘牢之先到洛涧。守在对岸的是秦将梁成。刘牢之的队伍渡过洛涧，打败梁成，又分兵切断了秦军退路。不少秦兵争着向淮河逃，史书记下很多死伤，普通兵卒大多没有姓名。"),
        say("前面的阻拦打开了，晋军水陆并进逼向寿阳。注意先过的是洛涧。下一幕两军隔着的，是寿阳旁边的淝水。","resolution"),
      ],
      actions:[
        city("前秦派朱序到晋军营里","shouyang","fu-qin","寿阳 · 秦营"),
        city("前秦派朱序到晋军营里","jinCamp","jin","洛涧之东 · 晋营约位"),
        move("前秦派朱序到晋军营里","shouyang","jinCamp","朱序 · 东到晋营","dispatch","rider","谢玄派刘牢之先到洛涧"),
        character("私下告诉谢石","jinCamp","朱序","officer","带来秦军消息","谢玄派刘牢之先到洛涧"),
        city("秦将梁成","luojian","fu-qin","洛涧 · 梁成列阵"),
        character("秦将梁成","luojian","梁成","officer","阻住西进水道","打败梁成"),
        move("队伍渡过洛涧","jinCamp","luojian","刘牢之 · 向西过洛涧","envoy","column","晋军水陆并进逼向寿阳"),
        city("打败梁成","luojian","jin","洛涧 · 晋军破秦"),
        character("打败梁成","luojian","刘牢之","officer","先破秦军前锋"),
        callout("不少秦兵争着向淮河逃","洛涧秦兵败走，兵卒多未留下姓名。"),
        move("晋军水陆并进逼向寿阳","luojian","shouyang","晋军 · 西进寿阳","march","column"),
      ],
      sources:[chronicle,zhu,jinRecord,luokou,feishuiMapCredit],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("crossing",banks,[116.812,32.546,1.02]),contextMap:localMaps,fullMapContext:battleFull,
      when:"383年冬 · 淝水两岸列阵与渡河",area:"寿阳 · 八公山 · 淝水两岸",
      heading:"秦军原只想退一点，为什么后来止不住",
      caption:"用今东淝河示意两岸 · 阵地和渡口未定位",
      sites:["shouyang","dongfei","bagong"],
      opening:"朱砂为秦，青色为晋。先看秦军离河，再看晋军向西渡河。",
      spoken:[
        say("苻坚在寿阳登城，望见晋军，也把八公山的草木疑作敌兵。秦军靠着淝水列阵，晋军过不去。谢玄派人请苻融把队形退一点，让晋军过河交锋。","context"),
        say("苻坚和苻融答应后撤，打算等晋军渡到一半再打。但秦军往后一退，就停不住。《资治通鉴》写朱序在阵后喊秦兵败了。眼前的撤退和阵后的喊声混在一起，原有的队形散了。"),
        say("谢玄、谢琰和桓伊趁势渡水。苻融骑马去拦溃兵，坐骑倒了，他被晋兵杀死。前面的一点退让，最后变成整队败走。仍有后续部队没赶到这里，无法按他们都在场来理解这一战。","resolution"),
      ],
      actions:[
        waterLine("苻坚在寿阳登城"),
        city("苻坚在寿阳登城","shouyang","fu-qin","寿阳 · 秦军据城"),
        character("苻坚在寿阳登城","shouyang","苻坚","emperor","登寿阳城望阵","秦军往后一退"),
        {type:"light",cue:"八公山的草木",places:["bagong"],symbol:"label",tone:"river"},
        city("秦军靠着淝水列阵","westBank","fu-qin","秦军 · 临淝水"),
        city("秦军靠着淝水列阵","eastBank","jin","晋军 · 淝水东侧"),
        character("谢玄派人请苻融","eastBank","谢玄","officer","请求秦军退阵"),
        move("答应后撤","westBank","back","秦军 · 向后让岸","army","column","谢玄、谢琰和桓伊"),
        character("朱序在阵后喊","back","朱序","officer","阵后传出败讯","苻融骑马去拦溃兵"),
        callout("原有的队形散了","军令原是稍退，前线却失去了重整队形的机会。"),
        move("谢玄、谢琰和桓伊趁势渡水","eastBank","westBank","晋军 · 自东向西过淝水","envoy","column"),
        city("谢玄、谢琰和桓伊趁势渡水","westBank","jin","晋军 · 已渡淝水"),
        character("苻融骑马去拦溃兵","back","苻融","prince","试图收拢退兵","他被晋兵杀死"),
        character("整队败走","westBank","谢玄","officer","率部过河"),
      ],
      sources:[chronicle,jinRecord,qinRecord,local,water,feishuiMapCredit],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("flight",huai,[116.78,32.53,1.04]),contextMap:localMaps,fullMapContext:battleFull,
      when:"383年冬 · 晋复寿阳，秦军北撤",area:"寿阳 · 淮河以北",
      heading:"有人逃上北岸，有人给败走的苻坚送饭",
      caption:"北撤只示方向 · 送饭的村落和会合点未详",
      sites:["shouyang","dongfei","huaibei"],
      opening:"先看寿阳易手，再跟着败退的人往淮北走。",
      spoken:[
        say("晋军收回寿阳。此前被俘的守将徐元喜、曾来劝降的朱序，还有原前凉的张天锡，趁秦军溃退回到了东晋。秦兵逃走时互相踩踏，有人又死于饥寒。《通鉴》所记的风声鹤唳，就是逃兵听到动静，疑心追兵又到了。","context"),
        say("苻坚中了箭，逃到淮河以北。《通鉴》记，有个没留下姓名的百姓，见他饿了，送来饭和猪腿。苻坚吃了，想送丝绸和丝绵答谢。乡人说，他不愿因一顿饭收取报酬，转身走了。"),
        say("慕容垂带的那支队伍还完整，苻坚去投奔他。有人劝慕容垂趁机下手，他没有听，把部队交给苻坚。其他散掉的士卒各回到哪里，史书没有一一写下。","resolution"),
      ],
      actions:[
        waterLine("晋军收回寿阳"),
        city("晋军收回寿阳","shouyang","jin","寿阳 · 晋军收复"),
        character("还有原前凉的张天锡","shouyang","张天锡","prince","同朱序等回晋","苻坚中了箭"),
        move("秦兵逃走时","shouyang","huaibei","秦兵 · 渡淮向北退","custody","column","苻坚中了箭"),
        move("苻坚中了箭","shouyang","huaibei","苻坚 · 北往淮北","custody","rider"),
        city("逃到淮河以北","huaibei","fu-qin","淮北 · 仅标区域"),
        character("逃到淮河以北","huaibei","苻坚","emperor","负伤退往淮北"),
        character("没留下姓名的百姓","huaibei","淮北乡人","villager","送饭，未收报酬","慕容垂带的那支队伍"),
        callout("转身走了","乡人的名字和送饭的村落，史书均未记。"),
        focus("慕容垂带的那支队伍","huaibei","person","慕容垂接应苻坚","会合地未详。这张图只定位退入淮北的阶段。","memory"),
      ],
      sources:[chronicle,qinRecord,local,feishuiMapCredit],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("aftermath",national,[112.8,33.27,.80]),contextMap:breakUpMap,
      when:"383年以后 · 前秦分裂与江南的后续",area:"洛阳 · 关东 · 关中 · 寿县",
      heading:"渡河打完了，战败的后果才刚开始",
      caption:"战后政权据点示意 · 不补画某一日的疆界",
      sites:["luoyang","guandong","guanzhong","shouyang"],
      opening:"从退兵走过的地方看前秦分裂，再回到今天的寿县。",
      spoken:[
        say("苻坚收拢散兵，到洛阳时又聚起了一批人，随后回到长安。前秦的危机这才铺开。后来，慕容垂在关东另建后燕，姚苌起兵建立后秦。东晋进一步向北用兵，和它隔江淮相持的，不再是一个统一的前秦。","context"),
        say("今天去寿县，东淝河、八公山还可以互相定位。安徽楚文化博物馆用沙盘讲这个古战场。史书还留着寿阳未能进城的援军、在洛涧死散的士卒，以及那个没有留下名字、送饭就走的乡人。","memory"),
        say("淝水之后，江南的东晋仍在。下一篇沿江向上，到二十多年后的彭泽，看看陶渊明为什么辞官回家。","resolution"),
      ],
      actions:[
        city("到洛阳时又聚起了一批人","luoyang","fu-qin","洛阳 · 收集散兵"),
        move("随后回到长安","luoyang","changan","苻坚部 · 从洛阳西返","custody","column","今天去寿县"),
        city("随后回到长安","changan","fu-qin","长安 · 苻坚回到关中"),
        city("慕容垂在关东另建后燕","guandong","later-yan","关东 · 后燕兴起"),
        character("慕容垂在关东另建后燕","guandong","慕容垂","officer","在关东建后燕","今天去寿县"),
        city("姚苌起兵建立后秦","guanzhong","later-qin","关中 · 后秦兴起"),
        character("姚苌起兵建立后秦","guanzhong","姚苌","officer","在关中建后秦","今天去寿县"),
        view("今天去寿县",[116.13,31.5,2.32],"由战后的政局回到寿县。沙盘是后世对战事的展示。"),
        city("今天去寿县","shouyang","jin","寿县 · 淝水战事寻迹"),
        focus("安徽楚文化博物馆","shouyang","tablet","寿县 · 淮河与古战场","安徽楚文化博物馆以沙盘讲述淝水之战","memory"),
        {type:"focus-clear",cue:"下一篇沿江向上"},
        view("下一篇沿江向上",[116.20,30.4,2.22],"沿江往上，下一篇去彭泽。"),
        city("二十多年后的彭泽","pengze","jin","古彭泽 · 下一篇陶渊明"),
      ],
      nextTheme:link("emotion-sent-tao-yuanming","陶渊明辞官"),
      sources:[chronicle,qinRecord,local,museum,oldPengze.source],
    },
  ],{shortLabels:true});
}
