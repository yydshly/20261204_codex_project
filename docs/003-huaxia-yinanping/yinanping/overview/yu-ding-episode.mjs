import {earlyPolities,highlightCore} from "./early-polities.mjs";
import {shaoGongId,shaoGongTitle} from "./shao-gong-episode.mjs";

export const yuDingId = "emotion-v4-yu-ding-soldiers";
export const yuDingTitle = "禹鼎里的出征者";

const museum = ["中国国家博物馆 · “禹”青铜鼎","https://www.chnmuseum.cn/zp/zpml/kgfjp/202209/t20220901_257148.shtml"];
const eHou = ["上海博物馆 · 噩侯驭方鼎","https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00005602"];
const exhibition = ["上海博物馆 · 噩国青铜器精粹展","https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/I00004482"];
const excavation = ["上海博物馆《汉淮传奇》展册 · 南阳夏饷铺噩侯墓地","https://www.shanghaimuseum.net/mu/upload/202208/2c7c82f8-089a-40f7-acfe-24e1cb4d9024.pdf#page=2"];
const eBo = ["上海博物馆 · 南阳夏饷铺十六号墓所出噩伯鼎","https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00005614"];
const inscription = ["上海博物馆馆刊 · 禹鼎铭文释读","https://www.shanghaimuseum.net/mu/asset1/20150520/c92dd3e2-230b-4895-befd-de4856454a6e.pdf#page=36"];
const armies = ["王旭东 ·《金文“殷八师”与“成周八师”辨析》","https://www.aisixiang.com/data/173212.html"];

const scene = {places:{
  fenghao:{name:"丰镐 · 今西安西南",coords:[108.73,34.23]},
  luoyi:{name:"洛邑 · 今洛阳",coords:[112.45,34.66]},
  han:{name:"汉水中游 · 今襄阳一带",coords:[112.147,32.043],precision:"region"},
  nanyang:{name:"噩侯墓地 · 今南阳一带",coords:[112.6,33.10],precision:"region"},
  huai:{name:"淮河一带",coords:[117.10,32.78],precision:"region"},
  east:{name:"东方大致方位",coords:[117.30,35.16],precision:"region"},
  southReach:{name:"周南部诸地 · 示意",coords:[113.05,32.85],precision:"region"},
  eastReach:{name:"周东部诸地 · 示意",coords:[114.2,35.02],precision:"region"},
  beijing:{name:"中国国家博物馆 · 今北京",coords:[116.396,39.904]},
}};

const guides = {
  fenghao:{label:"丰镐",title:"丰镐 · 西周王室中心",description:"图以今西安西南的丰镐标王室所在。西六师与殷八师由周王调遣，此役的集结点未详。",source:armies},
  luoyi:{label:"洛邑",title:"洛邑 · 周王室的东部据点",description:"图点标今洛阳一带。关于殷八师驻地，学界有异说。两支军队出发的具体地点和路线仍未详。",source:armies},
  han:{label:"汉水",title:"汉水中游 · 今襄阳一带",description:"汉水用来接续上一段的地理位置，说明南阳、江汉与王室所在的相对方位。",source:excavation},
  nanyang:{label:"噩侯墓地",title:"南阳夏饷铺 · 噩侯墓地",description:"出土带噩侯、噩伯等铭文的器物。图点标南阳一带，墓地为地望线索，交战地点和噩国边界仍未详。",source:excavation},
  huai:{label:"淮河",title:"淮河方向 · 认识南淮夷的方位",description:"“南淮夷”是铭文对相关人群的称呼。这里以淮河参照方位，具体聚落和边界没有足够资料。",source:inscription},
  east:{label:"东方",title:"东夷 · 铭文里的称呼",description:"铭文说噩侯带领南淮夷和东夷。图上只标大方向，参加作战的人群没有明确名册。",source:inscription},
  southReach:{label:"禹鼎铭文",title:"禹的部众 · 器铭所记数字",description:"武公派禹出战。铭文分记百乘战车、二百人的一项编组和一千步卒。标牌是文献说明，精确战场位置仍未详。",source:inscription},
  eastReach:{label:"东部",title:"铭文所说的东国",description:"在图上用来辨认周的东部方向。鼎铭涉及的多处地名仍有释地争议。",source:inscription},
  beijing:{label:"国博藏禹鼎",title:"今北京 · 中国国家博物馆",description:"禹鼎现藏中国国家博物馆。材料出处为馆藏页，可查看器形和铭文介绍。",source:museum},
};

const eRegion = {place:"e-bronze-region",coords:scene.places.nanyang.coords,
  name:"噩侯墓地一带",idleLabel:"噩侯墓地一带",approximate:true,color:"#78638d"};
const regions = [
  eRegion,
  {place:"south-huai-direction",coords:scene.places.huai.coords,name:"南淮夷方向",idleLabel:"南淮夷方向",pointOnly:true,tone:"court"},
  {place:"east-groups-direction",coords:scene.places.east.coords,name:"东夷方向",idleLabel:"东夷方向",pointOnly:true,tone:"court"},
];

const at = (cue,fallback=0) => ({cue,fallback});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});

function shot({phase,heading,when,area,sites,opening,spoken,referenceSites=[],map="zhou-west",...visual}) {
  return {
    phase,heading,map,orientation:{when,area,eraLabel:map==="today"?"今日寻迹":"西周晚期"},scene,spoken,
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,
    lensPlaces:sites,mapGuide:{opening,places:[...sites,...referenceSites].map(id=>guides[id])},
    narration:spoken.filter(({kind})=>kind!=="quote").map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+text.length*220+380,850),
    ...(map==="today"?{physical_map:true}:earlyPolities(map,{extraReferences:regions})),
    ...visual,
  };
}

export function yuDingEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"从昭王的汉水，走到后来的西周",when:"西周晚期 · 多系厉王时",area:"丰镐 · 洛邑 · 南阳一带",
      sites:["fenghao","luoyi","han","nanyang"],lensSpan:6.7,mobileLensAnchor:.35,inlinePlayback:true,
      caption:"西周核心分布参照 · 噩侯墓地只标约域",
      opening:"丰镐在西，洛邑在东，噩侯墓地在更南边。",
      spoken:[
        say("上一段走到汉水，周昭王南征没有回来。到了西周晚期，周王室仍在关中的丰镐，洛邑仍是它在东方的据点。","context"),
        say("往南找今天的河南南阳。那一带发现过噩侯家族的墓地，是辨认噩国的一条线索。","context"),
        say("噩是一个古国，那个侯叫驭方。噩侯驭方和周王的交往，留在了两件青铜鼎里。要从这两件鼎听起。"),
      ],
      stageBeats:[beat("yu-court","西周王室","关中与洛邑"),beat("yu-e-region","噩国线索","南阳噩侯墓地"),beat("yu-two-vessels","两件青铜鼎","同一个噩侯驭方")],
      actions:[
        light(["han"]),
        light(["fenghao","luoyi"],at("丰镐",6900)),
        highlightCore(["western-zhou-fenghao","western-zhou-luoyi"],"丰镐",6900),
        focus("fenghao","yu-court","fort","西周王室","丰镐在关中，洛邑在东面",at("周王室仍在",6500),"geography"),
        light(["nanyang"],at("往南找",10000)),
        highlightCore(["e-bronze-region"],"往南找",10000),
        focus("nanyang","yu-e-region","survey","南阳 · 噩侯墓地一带","考古线索，边界和战场未详",at("噩侯家族的墓地",14800),"geography"),
        focus("nanyang","yu-two-vessels","ding","噩侯驭方 · 噩国君主","交往和征战，见于两件鼎",at("两件青铜鼎",21900),"message"),
      ],sources:[museum,excavation,eHou],
    }),
    shot({
      phase:"action",heading:"同一个驭方，先是周王的宾客",when:"西周晚期 · 两鼎纪事先后",area:"周王室 · 噩国方位",
      sites:["luoyi","nanyang"],lensSpan:4.9,mobileLensAnchor:.34,
      caption:"鼎形为器物示意 · 宴饮地点未定",
      opening:"先读噩侯驭方自己铸的鼎。",
      spoken:[
        say("噩侯驭方那件鼎说，周王带兵南征回来，在途中接受了驭方献上的壶。两人饮酒，还一同射箭。"),
        say("周王后来送给他玉、马和箭。驭方把这次礼遇铸进鼎里，想把它留给后代。"),
        say("翻到禹的那件鼎，同一个驭方已经在攻打周的南部和东部。两件鼎写了交往和交战，驭方为什么动兵，鼎上并没交代。","resolution"),
      ],
      stageBeats:[beat("yu-visit","驭方为宾","献壶、同宴、会射"),beat("yu-gifts","周王回赠","玉、马和箭"),beat("yu-conflict","两方交兵","改读禹鼎")],
      actions:[
        highlightCore(["western-zhou-luoyi","e-bronze-region"]),
        light(["nanyang"]),
        focus("nanyang","yu-visit","ding","噩侯驭方鼎","献壶、同宴、射箭"),
        focus("nanyang","yu-gifts","ding","周王赐给噩侯玉、马和箭","驭方铸鼎纪念",at("周王后来送给他",9700),"message"),
        focus("nanyang","yu-conflict","ding","换读禹鼎","噩侯已经率人攻周",at("翻到禹的那件鼎",15800),"blocked"),
      ],sources:[eHou,museum,exhibition],
    }),
    shot({
      phase:"action",heading:"王师受挫，武公再派禹出战",when:"西周晚期 · 铭文记述",area:"王室据点 · 南部和东部受攻方向",
      sites:["fenghao","luoyi","huai","east","nanyang"],referenceSites:["eastReach"],lensSpan:7.2,mobileLensAnchor:.32,
      caption:"箭头示攻击方向 · 经行与战场未详",
      opening:"王室与东南各方同图。箭头只帮助认方向。",
      spoken:[
        say("禹鼎记，噩侯驭方带着南淮夷和东夷，攻打周在南部和东部的地方。这两个名称，是铭文对相关人群的称呼。"),
        say("周王调了西六师和殷八师，两支都是王室的军队，最初没能攻克噩国。"),
        say("后来派出禹的是武公，也就是禹的上级。这个禹是西周的领兵者，也是后来铸鼎纪功的人。"),
      ],
      stageBeats:[beat("yu-attacks","南部与东部","鼎铭记受攻方向"),beat("yu-kings-armies","王师受挫","西六师与殷八师"),beat("yu-commander","武公派禹","本篇的领兵者")],
      actions:[
        light(["luoyi"]),
        highlightCore(["south-huai-direction","east-groups-direction"],"南淮夷和东夷",1750),
        {type:"bearing",beat:"yu-attacks",paths:[["huai","southReach"],["east","eastReach"]],arrow:true,approximate:true,
          tone:"blocked",direction:"南部与东部受攻",...at("攻打周在南部和东部",5100)},
        highlightCore(["western-zhou-fenghao","western-zhou-luoyi"],"周王调了",11200),
        focus("luoyi","yu-kings-armies","soldier","王命 · 西六师与殷八师","王师作战不利，集结地点未详",at("西六师和殷八师",11700)),
        focus("luoyi","yu-commander","official","武公再派禹出战","西周领兵者，也是作鼎者",at("后来派出禹的是武公",17700),"message"),
      ],sources:[museum,inscription,exhibition,armies],
    }),
    shot({
      phase:"action",heading:"鼎上写着「徒千」，一千人的一笔",when:"武公再派部众 · 按器铭分列",area:"周南部方向 · 兵员铭文",
      sites:["luoyi","nanyang"],referenceSites:["southReach"],lensSpan:5.4,mobileLensAnchor:.35,
      caption:"点阵每点代表百名步卒 · 图卡为铭文说明",
      opening:"这几项是武公交给禹的部众。",
      spoken:[
        say("武公给禹的部众，铭文一项一项记。先是百乘战车，也就是一百辆。另有一项二百人，有研究者认为是随战车服役的人。"),
        say("接着是鼎上的两个字。"),
        say(quote.text,"quote"),
        say("意思是一千名步卒。图上每个点代表一百人。鼎上留下了这批步卒的总数，谁来自哪一户，谁又能回去，都没有姓名可查。","resolution"),
      ],
      quote,
      stageBeats:[beat("yu-chariots","百乘","一百辆战车"),beat("yu-two-hundred","二百人","另记一项编组"),beat("yu-footmen","徒千","一千名步卒")],
      actions:[
        focus("southReach","yu-chariots","cart","百乘战车","铭文记到一百辆战车",at("百乘战车",3800)),
        focus("southReach","yu-two-hundred","person","二百人一项","有研究者释为随战车服役",at("二百人",9000)),
        {type:"focus-clear",cueKind:"quote",fallback:14700},
        {type:"float",voice:true,cueKind:"quote",fallback:14700,until:"意思是一千名步卒",untilAt:16700},
        {type:"tally",place:"southReach",count:1000,total:1000,perDot:100,label:"武公部 · 步卒",beat:"yu-footmen",...at("意思是一千名步卒",16700)},
      ],sources:[museum,inscription,armies],
    }),
    shot({
      phase:"aftermath",heading:"驭方被俘，随征的人后来怎样？",when:"交战结束 · 器铭所见",area:"噩国方位 · 编员与百姓",
      sites:["nanyang","luoyi"],referenceSites:["southReach"],lensSpan:5.1,mobileLensAnchor:.36,
      caption:"墓地是考古线索 · 战场和死伤未详",
      opening:"从禹的战功，回看士卒和当地人。",
      spoken:[
        say("禹鼎最后记下了胜负。禹领兵攻噩，俘获了先前与周王宴饮的噩侯驭方。禹铸鼎记功，希望后代记住这一仗。","resolution"),
        say("鼎上还记着一句严厉的命令，连老人和小孩都不放过。从这句话可以知道当时下过什么令，当地居民实际遭了什么，铭文却没有逐一记下来。"),
        say("至于那一千名步卒，谁死伤、谁回乡，同样没有留下名册。我们今天能读到的，还是他们被记进鼎里的那一笔。","memory"),
      ],
      stageBeats:[beat("yu-capture","驭方被俘","禹鼎留下战功"),beat("yu-residents","当地百姓","命令留下，遭遇未详"),beat("yu-after-soldiers","一千步卒","战后去向未详")],
      actions:[
        focus("nanyang","yu-capture","ding","禹鼎记噩侯驭方被俘","图点为噩侯墓地一带",at("俘获了",4000),"message"),
        focus("southReach","yu-residents","house","命令波及老人和孩子","具体居民的遭遇未详",at("老人和小孩",12800),"blocked"),
        focus("southReach","yu-after-soldiers","soldier","鼎铭合计了一千步卒","死伤和返乡人数均未详",at("谁死伤、谁回乡",23100)),
      ],sources:[museum,inscription,exhibition],
    }),
    shot({
      phase:"aftermath",heading:"南阳再见噩伯，北京还能看到禹鼎",when:"春秋早期器物 · 今日馆藏",area:"今河南南阳 · 今北京",
      map:"today",sites:["nanyang","beijing"],lensSpan:9.6,mobileLensAnchor:.33,
      caption:"今地参照 · 墓地与馆藏分别定位",
      opening:"南阳定位出土区域，北京定位今日馆藏。",
      relatedStories:[{id:shaoGongId,label:"接着看 · "+shaoGongTitle}],
      spoken:[
        say("回到今天的南阳。夏饷铺出土了一件春秋早期的噩伯鼎。战斗过去以后，还有器物留下了噩人的称号。","memory"),
        say("再往北看北京。今天禹鼎收藏在中国国家博物馆。上海博物馆也把两件鼎和墓地文物放在一起介绍。","memory"),
        say("两件鼎留下了同一个人的两种处境。也让我们知道，围绕周王和诸侯的选择，还有许多史料里只留下一个数字的人。","resolution"),
      ],
      stageBeats:[beat("yu-e-bo","南阳出土","春秋早期噩伯鼎"),beat("yu-museum","今北京","国博藏禹鼎")],
      actions:[
        light(["nanyang"]),
        focus("nanyang","yu-e-bo","ding","南阳夏饷铺出土噩伯鼎","器铭保存了噩伯称号",at("春秋早期的噩伯鼎",5000),"message"),
        light(["beijing"],at("再往北看北京",10900)),
        focus("beijing","yu-museum","ding","中国国家博物馆","禹鼎的今日馆藏",at("中国国家博物馆",14500),"geography"),
      ],sources:[eBo,museum,excavation,exhibition],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
