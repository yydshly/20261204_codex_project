import {earlyPolities,highlightCore} from "./early-polities.mjs";
import {zhaoOrphanId,zhaoOrphanTitle} from "./zhao-orphan-episode.mjs";

export const xianGaoId = "emotion-folk-xian-gao";
export const xianGaoTitle = "弦高犒秦师";

const zhou = ["《史记·周本纪》","https://zh.wikisource.org/zh-hans/史記/卷004#周平王"];
const zuo = ["《左传》僖公三十至三十三年","https://zh.wikisource.org/zh-hans/春秋左氏傳/僖公#僖公三十三年"];
const qin = ["《史记·秦本纪》","https://zh.wikisource.org/zh-hans/史記/卷005#秦缪公"];
const lushi = ["《吕氏春秋·悔过》","https://zh.wikisource.org/wiki/吕氏春秋_(四庫全書本)/卷16#悔過"];
const gu = ["顾炎武《日知录》卷二十五 · 名以同事而晦（影印）","https://upload.wikimedia.org/wikipedia/commons/7/71/NLC511-023031404015121-27611_%E6%97%A5%E7%9F%A5%E9%8C%84%EF%BC%88%E5%85%AB%EF%BC%89.pdf#page=90"];
const yong = ["宝鸡市文物局 · 秦雍城遗址","https://wwj.baoji.gov.cn/col1896/col9958/202608/t20260826_1297017.html"];
const zheng = ["新郑市文化广电和旅游局 · 郑韩故城保护规划","https://public.xinzheng.gov.cn/D47Y/3569426.jhtml"];
const hua = ["《偃师县志》卷二 · 费滑","https://www.shidianguji.com/zh/book/NLG312001066424/chapter/1l9q2v8l9npye"];
const xiao = ["《能仁学报》·《春秋左传注》地名订补四则","https://www.ny.edu.hk/web/cht/hkbc_journal/HKBC_16th%20Journal/06.pdf#page=16"];

const scene = {places:{
  fenghao:{name:"丰镐 · 今西安西南",coords:[108.73,34.23],precision:"region"},
  yong:{name:"雍城 · 今宝鸡凤翔一带",coords:[107.40,34.49],precision:"region"},
  jin:{name:"晋国 · 汾河下游一带",coords:[111.42,35.83],precision:"region"},
  luoyi:{name:"洛邑 · 今洛阳",coords:[112.45,34.66],precision:"region"},
  hua:{name:"滑地 · 传指今偃师南部",coords:[112.75,34.55],precision:"region"},
  zheng:{name:"郑都 · 今河南新郑",coords:[113.73,34.40],precision:"region"},
  xiao:{name:"崤山 · 今河南西部",coords:[111.60,34.67],precision:"region"},
}};

const guides = {
  fenghao:{label:"丰镐",title:"丰镐 · 西周王都",description:"西周末年以后，周王室由关中东迁洛邑。虚线连接前后的王室所在。",source:zhou},
  yong:{label:"雍城",title:"秦都雍城 · 今陕西宝鸡凤翔",description:"秦穆公在位时秦国的都城。地名用来辨认秦军向东出发的方向，实际行程未详。",source:yong},
  jin:{label:"晋国",title:"晋国 · 黄河以北的汾河一带",description:"春秋诸侯国。《史记》记秦军东行经过晋地。《左传》记晋与姜戎后来在崤击败秦军。",source:qin},
  luoyi:{label:"洛邑",title:"洛邑 · 今河南洛阳一带",description:"周王室东迁后的所在。《左传》记秦军经过周王城北门。弦高也原打算到周地做买卖。",source:zuo},
  hua:{label:"滑地",title:"滑地 · 偃师南部一带的传统地望",description:"《左传》记两方在滑相遇，后记秦灭滑。后世地志把费滑系于今偃师南部。相遇地点与滑地边缘均未详。",source:hua},
  zheng:{label:"郑都",title:"郑都 · 今河南新郑",description:"本篇以郑韩故城所在定位都城。杞子原来负责郑都北门，史书提到的客馆无确址。",source:zheng},
  xiao:{label:"崤山",title:"崤山 · 今河南西部",description:"《左传》记晋与姜戎在崤击败秦军。图点代表山地范围，一场战事的具体地点仍有考释分歧。",source:xiao},
};

const extraReferences = [
  {place:"xian-qin",coords:scene.places.yong.coords,name:"秦国",idleLabel:"秦国",color:"#947044",approximate:true},
  {place:"xian-zheng",coords:scene.places.zheng.coords,name:"郑国",idleLabel:"郑国",color:"#5e776b",approximate:true},
];

const at = (cue,fallback) => ({cue,fallback});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const route = (beat,places,direction,tone,timing,traveler) =>
  ({type:"route",beat,paths:[places],approximate:true,arrow:true,direction,tone,...timing,
    ...(traveler ? {traveler,travelMs:3250} : {})});

function shot({phase,heading,when,area,sites,opening,spoken,map="zhou",...visual}) {
  return {
    phase,heading,map,orientation:{when,area,eraLabel:map==="zhou-west"?"西周至春秋":"春秋"},scene,spoken,
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,mobileLensAnchor:.4,
    lensPlaces:sites,mapGuide:{opening,places:sites.map(id=>guides[id])},
    narration:spoken.filter(({kind})=>kind!=="quote").map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+text.length*220+380,850),
    ...earlyPolities(map,map==="zhou-west"?{nextMap:"zhou",nextExtraReferences:extraReferences}:{extraReferences}),
    ...visual,
  };
}

export function xianGaoEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"周王东迁后，一条路通向几个诸侯国",when:"西周末年至春秋 · 两个时期",
      area:"丰镐 · 洛邑 · 秦晋郑",sites:["yong","fenghao","jin","luoyi","zheng"],lensSpan:7.4,
      inlinePlayback:true,map:"zhou-west",next_map:"zhou",cutCue:"周王室迁到洛邑",cutAfter:8300,
      caption:"核心范围示意 · 春秋底图约前550年",
      opening:"王室由西往东迁。等到弦高出场，地图上还是秦、晋、郑分立。",
      spoken:[
        say("上一段，召公保住的太子成了周宣王。再往后，西周覆亡，周王室迁到洛邑，也就是今天的洛阳一带。","context"),
        say("到了春秋，秦在西边，都城雍城在今天陕西凤翔一带。晋在北边，靠着黄河和汾河。郑在洛邑东南，都城在今天的新郑。","context"),
        say("这是四处不同的地方。当秦军要从关中往东走，既会经过别国的地界，也会遇到往周地做生意的人。"),
      ],
      stageBeats:[beat("xian-migration","周室东迁","丰镐到洛邑"),beat("xian-polities","春秋诸侯","秦在西、晋在北、郑在东南")],
      actions:[
        light(["fenghao"]),
        highlightCore(["western-zhou-fenghao"]),
        route("xian-migration",["fenghao","luoyi"],"向东 · 王室迁往洛邑","planned",at("周王室迁到洛邑",8300)),
        light(["luoyi"],at("今天的洛阳一带",9800)),
        focus("yong","xian-polities","fort","秦国 · 都城雍城","今陕西凤翔一带",at("秦在西边",12500),"geography"),
        highlightCore(["xian-qin"],"秦在西边",12500),
        focus("jin","xian-polities","fort","晋国 · 在黄河以北","汾河下游一带",at("晋在北边",16900),"geography"),
        highlightCore(["spring-jin"],"晋在北边",16900),
        focus("zheng","xian-polities","fort","郑国 · 都城在洛邑东南","今河南新郑",at("郑在洛邑东南",19800),"geography"),
        highlightCore(["xian-zheng"],"郑在洛邑东南",19800),
      ],sources:[zhou,zuo,yong,zheng],
    }),
    shot({
      phase:"action",heading:"北门钥匙，为什么在秦人手里？",when:"前630—前627年",area:"雍城 → 洛邑 → 滑地 · 郑都",
      sites:["yong","luoyi","hua","zheng"],lensSpan:6.8,
      caption:"东行标已知经过地 · 古道及客馆确址未详",
      opening:"秦军的目标在郑都。实到之处从洛邑标到滑地。",
      spoken:[
        say("三年前，秦、晋一起围郑。后来秦与郑单独议和，秦国留了人在郑驻守。秦人杞子随后掌管郑都的北门钥匙。","context"),
        say("杞子派人告诉秦穆公，悄悄派兵来就能袭取郑国。大臣蹇叔劝他路远易被察觉，秦穆公还是让孟明视等人领兵东去。"),
        say("前六二七年春，秦军经过周王城北门，走到滑地。滑在洛邑与郑都之间，通常按今洛阳偃师南部一带标示。"),
      ],
      stageBeats:[beat("xian-key","北门钥匙","秦人杞子掌管"),beat("xian-plan","计划袭郑","杞子送信到秦"),beat("xian-east","秦军东行","过洛邑，到滑地")],
      actions:[
        focus("zheng","xian-key","fort","杞子 · 留在郑国的秦人","掌管郑都北门钥匙",at("掌管郑都的北门钥匙",8300),"geography"),
        route("xian-plan",["zheng","yong"],"向西 · 杞子通报秦国","dispatch",
          {...at("杞子派人告诉秦穆公",11800),until:"秦军经过周王城北门",untilAt:25200},"letter"),
        focus("yong","xian-plan","official","秦穆公决定出兵","蹇叔劝他路远易被察觉",at("秦穆公还是让",20100),"message"),
        {type:"focus-clear",...at("秦军经过周王城北门",25200)},
        route("xian-east",["yong","luoyi","hua"],"向东 · 秦军到滑地","march",at("秦军经过周王城北门",25200),"column"),
        light(["hua"],at("走到滑地",28400)),
        focus("hua","xian-east","pass","滑地 · 洛邑与郑都之间","传统地望，交会点未详",at("今洛阳偃师南部",32700),"geography"),
      ],sources:[zuo,qin,yong,hua],
    }),
    shot({
      phase:"action",heading:"弦高留在秦军面前，奚施赶回郑国",when:"前627年春 · 滑地遇秦军",area:"洛邑 · 滑地 → 郑都",
      sites:["luoyi","hua","zheng"],lensSpan:4.0,mobileLensAnchor:.4,
      caption:"报信线只示方向 · 奚施之名见《吕氏春秋》",
      opening:"同一处相遇，两件事同时发生。一人留下，一人回郑。",
      spoken:[
        say("郑国商人弦高本要去周地做生意，在滑地遇到秦军。他先送皮革，再拿十二头牛招待军队，说郑君已经知道他们要来。"),
        say(quote.text,"quote"),
        say("话里的意思是，郑国已得到消息，还派人来招待你们。弦高一面留下应对秦军，一面让人赶回郑都报信。"),
        say("《左传》没写报信者的姓名。成书较晚的《吕氏春秋》称他是奚施，也是去周地做买卖的郑国商人。"),
      ],
      quote,
      stageBeats:[beat("xian-merchant","弦高 · 行商","去周地途中遇秦军"),beat("xian-oxen","犒秦师","皮革与十二头牛"),beat("xian-warning","奚施 · 报信","从滑地折回郑都")],
      actions:[
        light(["hua","zheng"]),
        focus("hua","xian-merchant","resident","弦高 · 郑国行商","原打算去洛邑一带做买卖",at("在滑地遇到秦军",3100)),
        focus("hua","xian-oxen","ox","十二头牛送到秦军面前","《左传》还记先送皮革",at("十二头牛",6000),"message"),
        {type:"focus-clear",cueKind:"quote",fallback:11600},
        {type:"float",voice:true,cueKind:"quote",fallback:11600,until:"话里的意思是",untilAt:15700},
        {...focus("hua","xian-oxen","resident","弦高留在滑地","称郑君已知秦军将至",at("弦高一面留下",19900)),placement:"below"},
        route("xian-warning",["hua","zheng"],"回郑 · 急报","supply",at("赶回郑都报信",23000),"resident"),
        focus("zheng","xian-warning","letter","奚施 · 《吕氏春秋》所记","同行商人，折回郑国报信",at("称他是奚施",28500),"message"),
      ],sources:[zuo,lushi,qin,hua],
    }),
    shot({
      phase:"action",heading:"急报到了，郑穆公先去查客馆",when:"前627年 · 郑都收到急报",area:"滑地 · 郑都",
      sites:["hua","zheng"],lensSpan:3.8,
      caption:"郑都以故城定位 · 客馆和交涉地点未详",
      opening:"收到急报以后，郑国发觉留城的秦人已经动手准备。",
      spoken:[
        say("消息到了郑都。郑穆公派人去看秦人住的客馆，果然发现他们已装好行李、磨好兵器、喂饱了马。"),
        say("郑穆公让大臣皇武子去交涉。他说，招待各位的东西快用完了，请各位离开。杞子逃去齐国，另外两个秦人去了宋国。"),
        say("秦军领兵的孟明视判断郑国已有防备。突袭赶不上了，继续围城也难以为继，于是决定撤回。","resolution"),
      ],
      stageBeats:[beat("xian-inn","查看客馆","秦人已整装"),beat("xian-dismiss","皇武子交涉","三名秦人离开郑都"),beat("xian-stop","郑都有备","袭郑停止")],
      actions:[
        light(["zheng"]),
        highlightCore(["xian-zheng"]),
        focus("zheng","xian-inn","house","郑穆公派人查看客馆","秦人已经整装、备马",at("看秦人住的客馆",3250),"blocked"),
        focus("zheng","xian-dismiss","official","皇武子 · 郑国大臣","奉命请留郑的秦人离开",at("皇武子去交涉",11300),"message"),
        focus("zheng","xian-dismiss","person","留在郑国的秦人离开","杞子去齐，另外两人去宋",at("杞子逃去齐国",17600)),
        focus("hua","xian-stop","soldier","孟明视放弃袭郑","秦军改向西撤",at("孟明视判断",22700),"blocked"),
      ],sources:[zuo,qin,zheng],
    }),
    shot({
      phase:"aftermath",heading:"郑躲过突袭，滑地却遭了兵祸",when:"前627年 · 秦军灭滑，西归至崤",
      area:"郑都 · 滑地 → 崤山",sites:["zheng","hua","luoyi","xiao"],lensSpan:5.1,
      caption:"滑与崤均标约域 · 西归线为大致方向",
      opening:"地图分开标郑和滑，再沿秦军的归路看到崤山。",
      spoken:[
        say("这次突袭没有打到郑都。秦军从滑地西撤之前，却灭了滑。《左传》只有很短的一句，滑地居民后来去了哪里，没有记下。","resolution"),
        say("再沿归路向西看，晋军与姜戎在崤山打败秦军，孟明视在内的三名秦将被俘。《左传》记他们后来获释，秦穆公为没听劝而自责。","resolution"),
        say("一份急报让郑国来得及防备，滑地的人却还是没能避开这场战争。","memory"),
      ],
      stageBeats:[beat("xian-results","两地不同结局","郑避袭，滑被灭"),beat("xian-west","秦军西归","在崤遇晋与姜戎"),beat("xian-hua-people","滑地居民","史书没有逐人记下")],
      actions:[
        light(["zheng","hua"]),
        focus("zheng","xian-results","fort","郑都 · 避开这次突袭","急报传到，城里来得及防备"),
        focus("hua","xian-results","house","滑地遭兵祸","《左传》记秦灭滑",at("却灭了滑",4600),"blocked"),
        {type:"focus-clear",...at("沿归路向西看",12900)},
        route("xian-west",["hua","xiao"],"向西 · 秦军归路","yue",at("沿归路向西看",12900),"column"),
        focus("xiao","xian-west","pass","崤山 · 今河南西部","晋与姜戎击败秦军，三将被俘",at("孟明视在内",18100),"blocked"),
        focus("hua","xian-hua-people","resident","滑地居民 · 去向未详","古书未留人数或名册",at("滑地的人",27900),"message"),
      ],sources:[zuo,qin,hua,xiao],
    }),
    shot({
      phase:"aftermath",heading:"顾炎武从旧书里找回奚施",when:"后世记忆 · 从《左传》到《日知录》",
      area:"滑地 · 郑都",sites:["hua","zheng"],lensSpan:3.9,
      caption:"图标回看故事两端 · 人物后来的行踪未详",
      opening:"弦高留在滑地，急报传回郑都。两个人从不同的文字里被记住。",
      relatedStories:[{id:zhaoOrphanId,label:"接着看 · "+zhaoOrphanTitle}],
      spoken:[
        say("后人常讲的是那十二头牛。《左传》记一人留下犒军，另有人急报郑国。《吕氏春秋》留下了奚施的名字。","memory"),
        say("清代顾炎武读到这两份记载，在《日知录》里专门把奚施的名字抄了出来。两名行商后来的日子，我们已经很难从这几段古书里追到。","memory"),
        say("这件事在图上有两头。看滑地，要记得有人留下与秦军说话。看郑都，也要记得有人把消息带回来。","resolution"),
      ],
      stageBeats:[beat("xian-record","两份古书","《吕氏春秋》记奚施"),beat("xian-gu","顾炎武再写","《日知录》补记奚施"),beat("xian-two","两名郑商","一人留下，一人报信")],
      actions:[
        light(["hua","zheng"]),
        focus("hua","xian-record","ox","《左传》记弦高犒师","皮革和十二头牛"),
        focus("zheng","xian-record","letter","《吕氏春秋》留下奚施之名","送信回郑的行商",at("留下了奚施的名字",8900),"message"),
        focus("zheng","xian-gu","book","《日知录》重提奚施","顾炎武补记协力的人",at("在《日知录》里",14500),"message"),
        focus("hua","xian-two","resident","弦高留在滑地","与秦军说话",at("看滑地",25600)),
        focus("zheng","xian-two","letter","奚施带急报回郑","《吕氏春秋》所记",at("看郑都",28900),"message"),
      ],sources:[zuo,lushi,gu],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
