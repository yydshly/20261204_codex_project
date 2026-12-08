import {earlyPolities,highlightCore} from "./early-polities.mjs";
import {xianGaoId,xianGaoTitle} from "./xian-gao-episode.mjs";

export const shaoGongId = "emotion-v4-shao-gong";
export const shaoGongTitle = "召公护太子";

const shiji = ["《史记·周本纪》","https://zh.wikisource.org/zh-hans/史記/卷004#周宣王"];
const guoyu = ["《国语·周语上》","https://zh.wikisource.org/wiki/國語/卷01"];
const xinian = ["清华简《系年》第一章","https://zh.wikisource.org/zh-hans/清華簡/系年#第一章"];
const exhibition = ["中国国家博物馆 · 宅兹中国","https://www.chnmuseum.cn/portals/0/web/zt/202008zzzg/"];
const huozhou = ["《康熙霍州志》卷一","https://www.shidianguji.com/book/HY4396/chapter/1ksid4fja9z4a"];
const bronze = ["宝鸡青铜器博物院 · 以虎之名","https://www.bjqtm.com/clzl/lszl/%E4%BB%A5%E8%99%8E%E4%B9%8B%E5%90%8D%EF%BC%8C%E5%AE%9D%E5%8D%9A%E3%80%8A%E8%99%8E%E8%99%8E%E7%94%9F%E7%A6%8F%E3%80%8B%E6%96%B0%E5%B1%95%E5%AE%A3%E4%BC%A0"];

const scene = {places:{
  fenghao:{name:"丰镐 · 今西安西南",coords:[108.73,34.23],precision:"region"},
  luoyi:{name:"洛邑 · 今洛阳",coords:[112.45,34.66],precision:"region"},
  zhi:{name:"彘（zhì）· 今山西霍州一带",coords:[111.72,36.57],precision:"region"},
}};

const guides = {
  fenghao:{label:"丰镐",title:"西周王都 · 今西安西南",description:"王室和召公家的故事用王都一带定位。召公的住宅在哪里，人们如何围宅，史书没有交代。",source:shiji},
  luoyi:{label:"洛邑",title:"洛邑 · 今洛阳",description:"周王室在东方的据点，帮助辨认丰镐和周势力范围的关系。",source:exhibition},
  zhi:{label:"彘",title:"彘 · 今山西霍州一带",description:"今山西霍州一带，在丰镐东北、汾河沿岸。周厉王去彘的具体路线未详。",source:huozhou},
};

const at = (cue,fallback) => ({cue,fallback});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});

function shot({phase,heading,when,area,sites,opening,spoken,...visual}) {
  return {
    phase,heading,map:"zhou-west",orientation:{when,area,eraLabel:"西周晚期"},scene,spoken,
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,mobileLensAnchor:.34,
    lensPlaces:sites,mapGuide:{opening,places:sites.map(id=>guides[id])},
    narration:spoken.filter(({kind})=>kind!=="quote").map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+text.length*220+380,850),
    ...earlyPolities("zhou-west"),
    ...visual,
  };
}

export function shaoGongEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"从禹鼎回到西周王都",when:"西周晚期 · 周厉王在位",area:"丰镐 · 洛邑",
      sites:["fenghao","luoyi"],lensSpan:6.4,inlinePlayback:true,
      caption:"西周核心范围示意 · 地名为约位",
      opening:"丰镐在关中，洛邑在东面。先看王都里的人。",
      spoken:[
        say("上一段，我们从禹鼎看见周王室怎么调兵。这一段回到王都，看看厉王在位时，城里的人还能不能开口说话。","context"),
        say("地图上，丰镐在今天西安西南。往东是洛邑，也就是今天的洛阳一带。淡色范围标出王室和诸侯的主要据点。","context"),
        say("周厉王是当时在位的周王。召公是他身边的一位大臣，叫召穆公虎。青铜器上的铭文，也留着召伯虎的名字。"),
      ],
      stageBeats:[beat("shao-royal-centres","王室两处据点","丰镐在西，洛邑在东"),beat("shao-people","厉王与召公","一个执政，一个进谏")],
      actions:[
        highlightCore(["western-zhou-fenghao","western-zhou-luoyi"]),
        light(["fenghao"],at("回到王都",4000)),
        focus("fenghao","shao-royal-centres","fort","丰镐 · 西周王都","今西安西南",at("丰镐在今天",10600),"geography"),
        light(["luoyi"],at("往东是洛邑",13900)),
        focus("luoyi","shao-royal-centres","fort","洛邑 · 王室东方据点","今洛阳一带",at("往东是洛邑",13900),"geography"),
        focus("fenghao","shao-people","official","周厉王 · 在位君主","在丰镐执政",at("周厉王是",22600)),
        focus("fenghao","shao-people","official","召穆公虎 · 西周大臣","青铜铭文留名召伯虎",at("召公是",25900),"message"),
      ],sources:[shiji,guoyu,bronze,exhibition],
    }),
    shot({
      phase:"action",heading:"王都的人从议论到不敢开口",when:"厉王在位 · 《国语》所记",area:"丰镐一带",
      sites:["fenghao"],lensSpan:4.2,
      caption:"以王都定位 · 图标指人和事",
      opening:"召公劝厉王，让城里的人把意见说出来。",
      spoken:[
        say("《国语》说，王都一带有人批评厉王。厉王派人监视，告到他那里，就有人因此被杀。"),
        say("街上的人碰见，连话也不敢说，只敢交换眼神。古书把这叫作道路以目。"),
        say("召公告诉厉王，堵住百姓的嘴，就像堵住河水。积得久了，一旦冲开，伤的人会更多。厉王没有听。","resolution"),
      ],
      stageBeats:[beat("shao-watch","厉王派人监视","议论可能招祸"),beat("shao-street","道路以目","见面只敢交换眼神"),beat("shao-remonstrate","召公进谏","用堵河作譬喻")],
      actions:[
        highlightCore(["western-zhou-fenghao"]),
        light(["fenghao"]),
        focus("fenghao","shao-watch","official","厉王派人监视议论","《国语》记受到告发的人被杀",at("厉王派人监视",4800),"blocked"),
        focus("fenghao","shao-street","resident","道路以目","街上碰见，只敢交换眼神",at("街上的人碰见",9700)),
        focus("fenghao","shao-remonstrate","water","召公进谏 · 堵住人言像堵河","以堵河作譬喻，厉王未听",at("就像堵住河水",19800),"message"),
      ],sources:[guoyu,shiji],
    }),
    shot({
      phase:"action",heading:"厉王去了彘，太子留在王都",when:"常用纪年 · 前841年",area:"丰镐 → 山西霍州一带",
      sites:["fenghao","zhi"],lensSpan:5.4,mobileLensAnchor:.41,
      caption:"东北方向示意 · 具体道路未详",
      opening:"从丰镐往东北看，古书所记的彘在今山西霍州一带。",
      spoken:[
        say("按常用纪年，公元前八四一年，王都一带反对厉王的人起来了。史书称这些人为国人，没有留下参加者的名册。","context"),
        say("《史记》说厉王出奔，《国语》说他被放逐到彘。彘在丰镐的东北方向，今天山西霍州一带。"),
        say("厉王走了，太子静还在王都。静是厉王的儿子，也是当时的王位继承人。","resolution"),
      ],
      stageBeats:[beat("shao-upheaval","前841年","王都一带反对厉王"),beat("shao-exile","厉王出奔","丰镐东北 · 彘"),beat("shao-heir","太子静","仍在王都")],
      actions:[
        highlightCore(["western-zhou-fenghao"]),
        light(["fenghao"]),
        focus("fenghao","shao-upheaval","resident","国人反对厉王","史书没有参加者名册",at("反对厉王的人起来了",5300),"blocked"),
        {type:"focus-clear",...at("厉王出奔",12500)},
        {type:"route",beat:"shao-exile",paths:[["fenghao","zhi"]],approximate:true,arrow:true,tone:"march",
          direction:"东北 · 出奔方向",traveler:"official",travelMs:2800,...at("厉王出奔",12500)},
        light(["zhi"],at("今天山西霍州一带",19300)),
        focus("zhi","shao-exile","survey","彘 · 今山西霍州一带","出奔所至，古道未详",at("今天山西霍州一带",19300),"geography"),
        focus("fenghao","shao-heir","person","太子静 · 厉王的儿子","仍在王都一带",at("太子静还在王都",21600)),
      ],sources:[shiji,guoyu,huozhou,exhibition],
    }),
    shot({
      phase:"action",heading:"一个孩子脱身，另一个被交出去",when:"厉王离开王都后",area:"丰镐 · 召公住宅未定",
      sites:["fenghao"],lensSpan:3.8,
      caption:"仅标王都一带 · 召公住宅确址未详",
      opening:"同一个王都标记先后指向太子静和召公之子。",
      spoken:[
        say("《史记》说，太子静躲进召公家。有人知道了，围住住宅。召公想起当初的劝谏，也决意保住太子。"),
        say(quote.text,"quote"),
        say("召公用自己的儿子代替太子，静得以脱身。这个儿子叫什么，有多大，后来怎样，史书都没有交代。","resolution"),
      ],
      quote,
      stageBeats:[beat("shao-house","召公家","太子藏身，住宅被围"),beat("shao-exchange","召公之子","太子脱身，儿子下落未详")],
      actions:[
        light(["fenghao"]),
        focus("fenghao","shao-house","house","太子静藏在召公家","以丰镐一带标王都",at("太子静躲进召公家",2100)),
        focus("fenghao","shao-house","house","国人围住召公家","史书未记住宅确址",at("围住住宅",5900),"blocked"),
        {type:"focus-clear",cueKind:"quote",fallback:11600},
        {type:"float",voice:true,cueKind:"quote",fallback:11600,until:"召公用自己的儿子",untilAt:15100},
        focus("fenghao","shao-exchange","person","太子静脱身","召公之子被交出去",at("静得以脱身",16500)),
        focus("fenghao","shao-exchange","person","召公之子 · 史书未留姓名","年龄和后来的下落都未详",at("这个儿子叫什么",17800),"message"),
      ],sources:[shiji,guoyu],
    }),
    shot({
      phase:"action",heading:"厉王离开后，谁来主持王政？",when:"西周晚期 · 共和时期",area:"王都丰镐 · 厉王在彘",
      sites:["fenghao","zhi","luoyi"],lensSpan:5.5,
      caption:"政务交接 · 两种记载沿用同一底图",
      opening:"王在彘，政务仍要处理。《史记》和清华简留下两种记载。",
      spoken:[
        say("厉王留在彘。王离开了，王都的政务还要有人管。后人把这段时期叫作共和。","context"),
        say("《史记》说，由召公和周公两位大臣处理政务。清华简《系年》说，在位十四年的是共伯和，这三个字指的是一个人。"),
        say("两份古书对主持政务的人记得不同。按它们的记载，后来接过王位的都是厉王的儿子静。","resolution"),
      ],
      stageBeats:[beat("shao-interim","共和时期","厉王在彘，王都仍要理政"),beat("shao-shiji","《史记》所记","周公、召公执政"),beat("shao-xinian","清华简所记","共伯和在位十四年")],
      actions:[
        light(["zhi"]),
        focus("zhi","shao-interim","official","周厉王留在彘","王都另有人理政"),
        focus("fenghao","shao-shiji","book","《史记》 · 周公、召公理政","书中称这一时期为共和",at("《史记》说",9300),"message"),
        focus("fenghao","shao-xinian","tablet","清华简《系年》 · 共伯和","简文记共伯和在位十四年",at("清华简《系年》说",14100),"message"),
      ],sources:[shiji,xinian],
    }),
    shot({
      phase:"aftermath",heading:"太子即位，另一人的故事仍未知",when:"共和十四年 · 宣王继位",area:"彘 · 王都丰镐",
      sites:["zhi","fenghao"],lensSpan:5.4,
      caption:"两地分别定位 · 史书记厉王死于彘",
      opening:"彘地传来厉王去世的结局。视线回到王都丰镐。",
      relatedStories:[{id:xianGaoId,label:"接着看 · "+xianGaoTitle}],
      spoken:[
        say("《史记》写，共和十四年，厉王死在彘。太子静在召公家长大。周公和召公共立他为王，就是周宣王。","resolution"),
        say("后来，《国语》留下召公劝厉王的话。《史记》留下宣王的名字，也留下那次用儿子换太子脱身的经过。","memory"),
        say("书翻到下一页，太子已经是宣王。被交出去的那个人，我们还只能叫他召公的儿子。","memory"),
      ],
      stageBeats:[beat("shao-death","厉王死于彘","《史记》记共和十四年"),beat("shao-succession","太子静即位","成为周宣王"),beat("shao-memory","召公的儿子","只留下称呼")],
      actions:[
        light(["zhi"]),
        focus("zhi","shao-death","official","周厉王死于彘","《史记》记在共和十四年",at("厉王死在彘",3550),"geography"),
        light(["fenghao"],at("共立他为王",8900)),
        highlightCore(["western-zhou-fenghao"],"共立他为王",8900),
        focus("fenghao","shao-succession","official","太子静 · 周宣王","即位经过见《史记·周本纪》",at("共立他为王",8900)),
        focus("fenghao","shao-memory","book","史书只留下「召公之子」","姓名和下落未详",at("被交出去的那个人",23500),"message"),
      ],sources:[shiji,guoyu,xinian],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
