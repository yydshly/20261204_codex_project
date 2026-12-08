import {earlyPolities,highlightCore} from "./early-polities.mjs";
import {confuciusId,confuciusTitle} from "./confucius-episode.mjs";

export const qiLiangWifeId = "civilian-spring-qi-liang-wife";
export const qiLiangWifeTitle = "杞梁妻 · 从辞郊吊到孟姜女";

const zuo = ["《左传·襄公二十三年》","https://zh.wikisource.org/wiki/春秋左氏傳/襄公#襄公二十三年"];
const juHistory = ["山东地情档案 · 莒国故城","https://shandong-chorography.org/database/a/section/70/article/95/"];
const qiHistory = ["山东地情档案 · 临淄齐国故城","https://shandong-chorography.org/database/a/section/70/article/75/"];
const mencius = ["《孟子·告子下》","https://zh.wikisource.org/zh-hans/孟子/告子下"];
const lienu = ["《列女传》卷四 · 齐杞梁妻","https://zh.wikisource.org/zh-hans/列女傳/卷4#齐杞梁妻"];
const dunhuangText = ["中国世界文化遗产监测预警总平台 ·《雕玉集》与敦煌《捣练子》","https://www.wochmoc.org.cn/contents/29/1036.html"];
const intangible = ["国家级非物质文化遗产代表性项目 · 孟姜女传说","https://www.ihchina.cn/project_details/12192/"];
const shrine = ["河北省文化和旅游厅 · 山海关孟姜女传说与贞女祠","https://whly.hebei.gov.cn/c/2012-12-21/558051.html"];

const scene = {places:{
  xintian:{name:"新田 · 今山西侯马",coords:[111.33,35.61],precision:"region"},
  linzi:{name:"临淄 · 今山东淄博临淄",coords:[118.34,36.89],precision:"region"},
  qiBearing:{name:"来自齐国的方向 · 示意",coords:[118.05,36.60],precision:"region"},
  ju:{name:"莒国故地 · 今日照莒县一带",coords:[118.837,35.579],precision:"region"},
  dunhuang:{name:"敦煌 · 莫高窟藏经洞",coords:[94.804,40.037],precision:"region"},
  boshan:{name:"淄博博山 · 民间传唱",coords:[117.861,36.491],precision:"region"},
  shrine:{name:"山海关东 · 贞女祠一带",coords:[119.82,40.04],precision:"region"},
}};

const guides = {
  xintian:{label:"晋都新田",title:"晋都新田 · 今山西侯马",description:"接续赵氏孤儿故事的晋国方位。杞梁妻篇转向东面的齐和莒。",source:zuo},
  linzi:{label:"齐都临淄",title:"齐都临淄 · 今淄博临淄",description:"齐国故城用来辨认齐都与莒的方位。《左传》写在归途中相遇于郊，具体郊址和她家的地址都未详。",source:qiHistory},
  ju:{label:"莒国",title:"莒国 · 今日照莒县一带",description:"莒在临淄东南。今莒县所见莒国故城用于定位；且于、蒲侯氏等文献所记具体地点未作实定。",source:juHistory},
  dunhuang:{label:"敦煌写本",title:"敦煌 · 莫高窟藏经洞",description:"保存唐代故事的《雕玉集》和唐宋之际的《捣练子》写本都出自敦煌。图点标材料留存地。",source:dunhuangText},
  boshan:{label:"淄博博山",title:"博山 · 孟姜女歌谣",description:"淄博申报的孟姜女传说入列首批国家级非遗。博山还传唱相关民歌。",source:intangible},
  shrine:{label:"山海关贞女祠",title:"山海关以东 · 贞女祠",description:"当地的孟姜女庙又称贞女祠。现存建筑建于明代万历年间，记录后世纪念。",source:shrine},
};

const juRegion = {place:"qiliang-ju",coords:scene.places.ju.coords,
  name:"莒国",idleLabel:"莒国",color:"#8c6d58",approximate:true};

const at = (cue,fallback) => ({cue,fallback});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});

const traditions = [
  {name:"左传",event:"请到家里吊唁"},
  {name:"孟子",event:"善哭其夫"},
  {name:"列女传",event:"哭夫又写到城崩"},
];

function shot({phase,heading,when,area,sites,opening,spoken,map="zhou",eraLabel="春秋 · 齐莒",...visual}) {
  return {
    phase,heading,map,orientation:{when,area,eraLabel},scene,spoken,
    showStoryMarkers:false,shortSubtitles:true,roomForEraRail:true,mobileLensAnchor:.41,
    lensPlaces:sites,mapGuide:{opening,places:sites.map(id=>guides[id])},
    narration:spoken.map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+text.length*220+380,850),
    ...(map==="zhou"?earlyPolities(map,{extraReferences:[juRegion]}):map==="today"?{physical_map:true}:{}),
    ...visual,
  };
}

export function qiLiangWifeEpisode() {
  return [
    shot({
      phase:"opening",heading:"从晋国往东，找到齐都和莒国",when:"春秋 · 前550年",
      area:"晋都新田 · 齐都临淄 · 莒国",sites:["xintian","linzi","ju"],lensSpan:10.6,inlinePlayback:true,
      caption:"春秋核心范围示意 · 莒国以故城一带约位",
      evidenceLabel:"春秋史事 · 齐莒方位",
      opening:"先从晋都向东看临淄，再从齐都往东南看莒国。",
      spoken:[
        say("上一段从晋国看赵武的故事。几十年后，沿着地图往东，找到齐国的都城临淄，就在今天淄博的临淄一带。","context"),
        say("从临淄往东南看，莒是另一个诸侯国。今天的日照莒县，还留着莒国故城一带的遗址。","context"),
        say("公元前五五零年，齐庄公出兵攻莒。接下来讲一个跟随齐军出征的人，也讲他没能回去见到的妻子。"),
      ],
      stageBeats:[beat("qiliang-east","视线向东","由晋地转到齐都"),beat("qiliang-neighbours","齐国和莒国","临淄以东南为莒地"),beat("qiliang-year","前550年","齐庄公出兵攻莒")],
      actions:[
        light(["xintian"]),
        highlightCore(["spring-jin"]),
        light(["linzi"],at("往东，找到齐国",3500)),
        highlightCore(["spring-qi"],"往东，找到齐国",3500),
        focus("linzi","qiliang-east","fort","齐都临淄 · 今山东淄博","从晋地往东看",at("找到齐国的都城临淄",5600),"geography"),
        light(["ju"],at("从临淄往东南看",10700)),
        highlightCore(["qiliang-ju"],"从临淄往东南看",10700),
        focus("ju","qiliang-neighbours","fort","莒国 · 今日照莒县一带","在齐都临淄的东南面",at("莒是另一个诸侯国",13000),"geography"),
        focus("ju","qiliang-year","book","前550年 · 齐庄公攻莒","切到齐军和杞梁的经过",at("齐庄公出兵攻莒",20800),"message"),
      ],sources:[zuo,juHistory,qiHistory],
    }),
    shot({
      phase:"action",heading:"齐军转向莒地，杞梁没能回来",when:"前550年 · 齐庄公袭莒",
      area:"齐地往东南 · 莒国故地",sites:["linzi","ju"],lensSpan:4.1,
      caption:"箭头示攻莒方向 · 交战地点未作精确定位",
      evidenceLabel:"《左传》所记 · 齐军袭莒",
      opening:"莒地是丈夫出事的地方。临淄一带用来辨认齐军回去的方向。",
      spoken:[
        say("《左传》说，齐庄公刚从晋国用兵回来，没先回到都城，接着袭击了莒。齐庄公在攻城时负伤，退了下来。"),
        say("齐军里有杞梁，名叫杞殖。他和同袍华周当晚到了莒地，后来遇上莒国的军队。莒君重礼劝他们立盟，华周没有答应。"),
        say("莒君亲自击鼓进兵，杞梁没能生还。随后莒国派人求和，齐庄公返回齐国。史书接下来把话留给了他的妻子。","resolution"),
      ],
      stageBeats:[beat("qiliang-attack","袭莒","齐庄公转兵莒地"),beat("qiliang-soldier","杞梁和华周","齐军中的两名同袍"),beat("qiliang-ju","莒君与齐军交战","杞梁没能回来")],
      actions:[
        highlightCore(["spring-qi","qiliang-ju"]),
        {type:"route",beat:"qiliang-attack",paths:[["qiBearing","ju"]],approximate:true,arrow:true,tone:"march",
          direction:"东南 · 齐军袭莒",traveler:"column",travelMs:3000,...at("接着袭击了莒",4100)},
        light(["ju"],at("攻城时负伤",7100)),
        focus("ju","qiliang-soldier","soldier","杞梁 · 名杞殖","和同袍华周到莒地",at("齐军里有杞梁",10600)),
        focus("ju","qiliang-ju","official","莒君邀立盟","齐军华周没有答应",at("莒君重礼劝他们立盟",19700),"geography"),
        focus("ju","qiliang-ju","book","杞梁未能生还","莒国随后派人求和",at("杞梁没能生还",27000),"blocked"),
      ],sources:[zuo,juHistory,lienu],
    }),
    shot({
      phase:"action",heading:"她请齐侯来家里吊唁",when:"前550年 · 齐侯归途中",
      area:"莒地 → 齐地主体 · 郊外相遇",sites:["ju","linzi"],lensSpan:4.0,
      caption:"归途标大致方向 · 郊外相遇与住宅确址未详",
      evidenceLabel:"《左传》所记 · 杞梁妻辞郊吊",
      opening:"齐都在莒地西北。齐侯先在郊外派人吊唁，后来到了她家。",
      spoken:[
        say("齐庄公在归途中，于郊外遇见杞梁妻，派人就地吊唁。郊外就是城邑外边，具体相遇在哪一处，古书没有写。"),
        say("她谢绝了。她说，若杞殖有罪，不必劳烦国君来吊唁。若他无罪，先人的旧屋还在，请到家里行礼。"),
        say("《左传》结尾记，齐侯到了她家吊唁。那一次，她能为丈夫、也为这个家争取应有的礼数。史书记下她的请求，她自己的姓名和此后的生活，都没有写。","resolution"),
      ],
      stageBeats:[beat("qiliang-return","齐侯返齐","归途中在郊外遇见她"),beat("qiliang-refusal","妻子辞郊吊","请到自己家中行礼"),beat("qiliang-house","到家吊唁","齐侯最后照她所请")],
      actions:[
        light(["ju"]),
        {type:"route",beat:"qiliang-return",paths:[["ju","linzi"]],approximate:true,arrow:true,tone:"planned",
          direction:"西北 · 齐侯归返方向",traveler:"official",travelMs:3000,...at("齐庄公在归途中",650),
          until:"她谢绝了",untilAt:11000},
        light(["linzi"],at("于郊外遇见杞梁妻",2050)),
        focus("linzi","qiliang-return","resident","齐侯在郊外遇见杞梁妻","图点为临淄一带约位",at("于郊外遇见杞梁妻",2900)),
        focus("linzi","qiliang-refusal","person","她请齐侯到家里行礼","先人的旧屋还在",at("她谢绝了",11000),"message"),
        focus("linzi","qiliang-house","house","齐侯来到她家吊唁","原文没有留下住宅确址",at("齐侯到了她家吊唁",22700),"geography"),
      ],sources:[zuo,lienu,qiHistory],
    }),
    shot({
      phase:"aftermath",heading:"从请到家中，再读到哭夫与城崩",when:"从《左传》《孟子》到传世《列女传》",
      area:"齐地 · 后出的书怎么写",sites:["linzi"],lensSpan:3.7,eraLabel:"齐地 · 后世记述",
      caption:"古书对读 · 齐地为旧事参照",
      evidenceLabel:"从早期记事到后出叙事",
      opening:"在同一处地图参照上，依次读三种文字。",
      spoken:[
        say("《左传》记的是一场吊唁。到《孟子》，淳于髡借杞梁妻等人善哭其夫，来讲哀悼怎样影响地方风俗。","memory"),
        say("传世《列女传》又写，她在城下哭了十天，连路人也跟着落泪，城墙随后崩塌。这段书写的是一座城墙。","memory"),
        say("有了哭城的故事，后来的人还会把城墙换成更熟悉的长城。接下来去看看这种讲法留在哪些写本里。","resolution"),
      ],
      stageBeats:[beat("qiliang-zuo","《左传》","地点与礼数"),beat("qiliang-mencius","《孟子》","哭夫影响风俗"),beat("qiliang-lienu","《列女传》","城下哭夫，写到城崩")],
      actions:[
        light(["linzi"]),
        {type:"person-chain",place:"linzi",beat:"qiliang-zuo",rows:traditions,active:0},
        {type:"person-chain",place:"linzi",beat:"qiliang-mencius",rows:traditions,active:1,...at("到《孟子》",2500)},
        {type:"person-chain",place:"linzi",beat:"qiliang-lienu",rows:traditions,active:2,...at("传世《列女传》又写",10700)},
      ],sources:[zuo,mencius,lienu,dunhuangText],
    }),
    shot({
      phase:"aftermath",heading:"在敦煌写本里，家属带上了寒衣",when:"唐代故事 · 唐宋之际的曲子",
      area:"敦煌藏经洞 · 写本留存地",sites:["dunhuang"],lensSpan:5.5,map:"tang-retreat",eraLabel:"敦煌写本 · 传说",
      caption:"唐后期底图定位敦煌 · 坐标为写本留存地",
      evidenceLabel:"文学与传说 · 秦代故事见较晚写本",
      opening:"视线往西转到敦煌，只定位后世故事留存在哪里。",
      spoken:[
        say("从山东转到西边的敦煌。莫高窟藏经洞保存的《雕玉集》，引了一则唐代故事，把背景放在秦始皇征人筑长城的时候。","memory"),
        say("另一件敦煌写本，名叫《捣练子》。曲中唱到孟姜女，做好了寒衣没人送，只好自己带着衣服去找久不归家的丈夫。","memory"),
        say("这时故事里的难处也变了。前头是战死后该在哪里吊唁，到了这支曲子，家属还得自己上路，把衣服送出去。","resolution"),
      ],
      stageBeats:[beat("qiliang-cave","敦煌藏经洞","写本保存地"),beat("qiliang-wall-story","唐代故事写秦","筑城劳役进入故事"),beat("qiliang-coat","《捣练子》","孟姜女送寒衣")],
      actions:[
        light(["dunhuang"]),
        focus("dunhuang","qiliang-cave","cave","敦煌 · 莫高窟藏经洞","两件写本的留存地",at("莫高窟藏经洞",3100),"geography"),
        focus("dunhuang","qiliang-wall-story","book","《雕玉集》 · 唐代故事","故事写到秦时的筑城劳役",at("秦始皇征人筑长城",10200),"tradition"),
        focus("dunhuang","qiliang-coat","garment","《捣练子》 · 送寒衣","孟姜女自己把衣服送出去",at("曲中唱到孟姜女",16500),"tradition"),
      ],sources:[dunhuangText,lienu,intangible],
    }),
    shot({
      phase:"aftermath",heading:"今天，祠里和歌里各留一种记忆",when:"今日寻迹 · 地方传说",
      relatedStories:[{id:confuciusId,label:"接着看 · "+confuciusTitle}],
      area:"山东淄博博山 · 河北山海关",sites:["boshan","shrine"],lensSpan:6.3,map:"today",eraLabel:"今日寻迹",
      caption:"后世流传 · 两地分别标传唱和纪念",
      evidenceLabel:"后世传唱与纪念",
      opening:"山海关东找贞女祠，淄博博山找民间传唱。",
      spoken:[
        say("今天来到渤海边，山海关东有一座贞女祠，也叫孟姜女庙。现在看到的建筑，建于明代万历年间。","memory"),
        say("再回到山东淄博。博山民间还传唱孟姜女的歌。二零零六年，淄博申报的孟姜女传说，列入首批国家级非遗。","memory"),
        say("送寒衣的故事传了下来。再翻回《左传》，那位没有留下名字的妻子，最早被记住的，是她开口请齐侯到家里来。","resolution"),
      ],
      stageBeats:[beat("qiliang-shrine","山海关贞女祠","后世纪念"),beat("qiliang-boshan","淄博博山","民间传唱"),beat("qiliang-memory","读回《左传》","她请在家中受吊")],
      actions:[
        light(["shrine"],at("山海关东有一座贞女祠",2450)),
        focus("shrine","qiliang-shrine","stele","山海关东 · 贞女祠一带","现存建筑建于明万历年间",at("山海关东有一座贞女祠",2450),"tradition"),
        light(["boshan"],at("再回到山东淄博",11800)),
        focus("boshan","qiliang-boshan","music","淄博博山 · 民间传唱","淄博申报，2006年列入首批非遗",at("博山民间还传唱",13300),"tradition"),
        focus("boshan","qiliang-memory","book","读回《左传》","她请齐侯到家中吊唁",at("再翻回《左传》",23400),"message"),
      ],sources:[shrine,intangible,zuo],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
