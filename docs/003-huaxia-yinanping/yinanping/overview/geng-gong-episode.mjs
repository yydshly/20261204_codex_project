export const gengGongId = "emotion-exp-geng-gong";
export const fanQiangId = "emotion-fl-fan-qiang";

const history = ["《后汉书》卷十九 · 耿恭传","https://zh.wikisource.org/zh-hant/後漢書/卷19"];
const western = ["《后汉书》卷八十八 · 西域传","https://zh.wikisource.org/zh-hant/後漢書/卷88"];
const xiongnu = ["中国社会科学网 · 汉代北方民族南迁及其融合发展","https://www.cssn.cn/skgz/bwyc/202503/t20250328_5865111.shtml"];
const site = ["新疆文物考古研究所 · 新疆奇台石城子遗址","https://atics.shu.edu.cn/info/1005/1763.htm"];
const location = ["《Antiquity》· 新疆石城子遗址考古","https://www.cambridge.org/core/journals/antiquity/article/military-garrison-or-cultural-mixing-pot-renewed-investigations-at-shichengzi-a-han-dynasty-settlement-in-xinjiang/768EDC15498EF33739C911502FD0649A"];
const yumen = ["丝路遗产 · 玉门关遗址","https://www.silkroads.org.cn/portal.php?aid=1273&mod=topic&topicid=26"];

export const gengFrontierPlaces = {
  luoyang:{name:"洛阳 · 东汉都城",coords:[112.62,34.73],labelSide:"left"},
  han:{name:"东汉",coords:[105.6,33.1]},
  north:{name:"北匈奴 · 北方草原",coords:[97,48.6],labelSide:"left"},
  south:{name:"南匈奴 · 缘边居地",coords:[107.2,41],labelSide:"left"},
  che:{name:"车师 · 天山两侧",coords:[87.8,42.65]},
  range:{name:"天山北侧 · 方向示意",coords:[90.55,44]},
  jinpu:{name:"金蒲城 · 吉木萨尔一带",coords:[89.18,44.00],labelSide:"left",precision:"region"},
  shule:{name:"疏勒城 · 奇台石城子",coords:[89.762,43.616]},
  liuzhong:{name:"柳中 · 鲁克沁一带",coords:[89.78,42.69],labelSide:"left",precision:"region"},
  yumen:{name:"玉门关 · 敦煌西北一带",coords:[93.86,40.35],labelSide:"left",precision:"region"},
  dunhuang:{name:"敦煌",coords:[94.66,40.14]},
  jiuquan:{name:"酒泉",coords:[98.51,39.74]},
  zhangye:{name:"张掖",coords:[100.46,38.93]},
  shanshan:{name:"鄯善 · 区域示意",coords:[89.1,38.95],labelSide:"left",precision:"region"},
};
const scene = {places:gengFrontierPlaces};
const bounds = [78,26,119,55];
const wide = [100.7,37.9,1.04];
const west = [92.0,42.0,1.62];
const fort = [90.4,42.80,3.35];
const reliefWide = [95.8,40.45,1.43];
const reliefClose = [91.0,42.9,3.14];
const gate = [91.55,41.40,2.38];
const contextMap = {
  replaceTerritories:true,region:[86.5,38,102,49],locatorOverview:"天山、河西与玉门关",
  caption:"东汉用37年例 · 驻地与事件另标",
  territories:{},principal:"han",
  references:[
    {place:"han",name:"东汉",idleLabel:"东汉",shape:{id:"Han Dynasty",year:37},color:"#ae7556",tone:"wu"},
  ],
};
const guide = [
  {label:"车师",title:"车师前部和后部 · 分布在天山两侧",description:"永平十七年，东汉重新设置管理和联络西域的官署。耿恭驻后部金蒲城，位置取吉木萨尔一带；关宠驻前部柳中，位置取今鄯善县鲁克沁一带。两地均按区域标示。",source:site},
  {label:"疏勒",title:"疏勒城 · 今新疆奇台石城子遗址",description:"据文献和发掘，考古人员基本确定石城子为此处疏勒城。城东、南有深涧，北、西有墙。守城图是示意。西域另有同名的疏勒国，在今喀什一带。",source:location},
  {label:"雪路",title:"从柳中到疏勒 · 山北走向",description:"《后汉书》只写范羌分得两千人，从山北往疏勒，遇到大雪。图上的折线表示大致方向。归程同样只连接史书明记的两个端点。",source:history},
  {label:"玉门关",title:"玉门关 · 今敦煌西北一带",description:"地图用汉代玉门关遗址所在一带辨认入塞方向。这里标的是关口区域，逐段归路以及途中死者的位置无从定位。",source:yumen},
];
const say = (text,kind="narration") => ({text,kind});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const tab = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={},symbol) => ({type:"light",places,symbol,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const hint = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const route = (paths,tone,traveler,timing,options={}) => ({
  type:"route",paths,tone,traveler,approximate:true,compact:true,arrow:true,travelMs:3600,...timing,...options,
});
const clear = timing => ({type:"focus-clear",...timing});
const person = (name,role,summary) => ({name,role,summary});

function frame({phase,heading,when,where,lead,spoken,view=west,...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel:"东汉"},spoken,scene,contextMap,
    map:"eastern-han-founded",physical_map:true,roomForEraRail:true,showStoryMarkers:false,
    shortSubtitles:true,speechPacing:"continuous",
    regionalCamera:{id:gengGongId,bounds,start:view},
    mapGuide:{opening:lead,places:guide},caption:contextMap.caption,initialTerritories:["han"],
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*227+430,1000),
    ...visual,
  };
}

export function gengGongEpisode() {
  return [
    frame({
      phase:"opening",heading:"从东汉的洛阳往西，车师在天山两侧",
      when:"48年后匈奴分为南北 · 74年汉军进驻车师",where:"洛阳 · 敦煌 · 天山",view:wide,inlinePlayback:true,
      lead:"先认洛阳和敦煌，再看天山两边为什么都有汉军驻点。",
      stageBeats:[tab("han","东汉","洛阳到敦煌"),tab("xiongnu","北匈奴","南北已分开"),tab("posts","天山驻军","金蒲与柳中")],
      spoken:[
        say("苏武回的是西汉的长安。现在往后一百多年，看东汉。都城在洛阳，向西过河西走廊，到敦煌，再出塞才是西域。","context"),
        say("这时匈奴已经分成南北两部。南匈奴归附东汉，住在北部边郡附近。北匈奴仍活动在北方草原，也争夺通往西域的车师。","context"),
        say("七十四年，汉军使车师两部归降，朝廷恢复西域都护，负责与西域各地联络和统领驻军。","context"),
        say("耿恭是其中一路守将，驻在天山北侧的金蒲城。关宠守山南的柳中。两处各有数百人。","context"),
      ],
      actions:[
        light(["luoyang"]),
        focus("luoyang","han","fort","洛阳 · 东汉都城","向西循河西走廊，通往敦煌",at("都城在洛阳",5680,5560)),
        light(["dunhuang"],at("到敦煌",8940,8820)),
        route([["zhangye","jiuquan","dunhuang"]],"geography",null,at("向西过河西走廊",7080,6960),{steady:true,arrow:false}),
        clear(at("这时匈奴",12078)),
        light(["south"],at("南匈奴归附东汉",14518,2440),"region"),
        light(["north"],{beat:"xiongnu",...at("北匈奴仍活动",17718,5640)},"region"),
        hint("南匈奴在边郡附近；北匈奴仍在北方草原。",at("北匈奴仍活动",17718,5640)),
        light(["che"],at("七十四年",22396),"region"),
        hint("车师横跨天山两侧，地图拉近两个驻点。",at("七十四年",22396),west),
        focus("jinpu","posts","soldier","耿恭 · 金蒲城","驻车师后部，今天山北麓",at("耿恭是其中一路守将",31383)),
        light(["jinpu"],at("天山北侧的金蒲城",34203,2820),"region"),
        light(["liuzhong"],at("关宠守山南的柳中",36323,4940),"region"),
        focus("liuzhong","posts","soldier","关宠 · 柳中","驻车师前部，今天山以南",at("关宠守山南的柳中",36323,4940)),
      ],
      sources:[history,western,xiongnu,site],
    }),
    frame({
      phase:"action",heading:"出城接应的人没回来，耿恭转去有深涧的疏勒",
      when:"75年春夏 · 北匈奴攻车师",where:"金蒲城 → 疏勒城",view:fort,
      caption:"金蒲到疏勒 · 走向示意",
      lead:"金蒲和疏勒都在天山北侧，疏勒的城旁有深涧。",
      stageBeats:[tab("attack","北匈奴来攻","车师后部受袭"),tab("loss","接应落空","出发的三百人覆没"),tab("withdraw","转守疏勒","城旁有涧水")],
      spoken:[
        say("七十五年春，北匈奴进攻车师后部。耿恭从金蒲城派一名军官带三百人去救。"),
        say("这队人在路上遇到匈奴骑兵，全队覆没。车师后王安得随后被杀，金蒲城也遭围攻。"),
        say("这次围兵退去后，耿恭在五月把守军转到疏勒。城旁有一道深涧，有水，也能借地势守住城。"),
        say("地图落在今天奇台的石城子遗址。考古人员结合城墙和深涧，基本确定这里就是耿恭驻守的疏勒城。","context"),
      ],
      actions:[
        light(["che"],{},"region"),
        light(["jinpu"],{},"region"),
        focus("jinpu","attack","soldier","金蒲城 · 车师后部受袭","耿恭派三百人出城接应",at("北匈奴进攻车师后部",1320,1200),"army"),
        {type:"route",rings:["che"],beat:"loss",...at("全队覆没",10148,2860)},
        focus("che","loss","soldier","接应的三百人覆没","史书仅记途中遭遇，地点未详",at("全队覆没",10148,2860),"army"),
        {type:"route",rings:["jinpu"],...at("金蒲城也遭围攻",13668,6380)},
        clear(at("在五月把守军转到疏勒",17902,2120)),
        route([["jinpu","shule"]],"army","garrison",at("在五月把守军转到疏勒",17902,2120),{beat:"withdraw",view:fort,direction:"向东南转守疏勒"}),
        light(["shule"],at("城旁有一道深涧",20222,4440)),
        focus("shule","withdraw","fort","疏勒城 · 有涧水可守","东、南靠深涧，取水又有屏障",at("城旁有一道深涧",20222,4440)),
      ],
      people:[person("出城接应的三百人","耿恭派去援救车师的部队","由一名司马带领，在路上遭遇匈奴骑兵而覆没。传文没有逐一留下姓名。")],
      sources:[history,site,location],
    }),
    frame({
      phase:"action",heading:"围兵截了城外的涧水，守军只好往城里挖",
      when:"75年夏 · 疏勒再被围",where:"疏勒城 · 涧水与城中井",view:fort,
      caption:"疏勒守城 · 城墙和水道示意",
      lead:"分辨城外涧水和城中井。",
      stageBeats:[tab("cut-water","断水","涧水被截"),tab("dig-well","掘井","先未得水"),tab("found-water","井出了水","围兵一度退去")],
      spoken:[
        say("七月，北匈奴再来围城，把城下的涧水截断。城旁就有水，城里的人却取不到。"),
        say("守军在城里凿井，挖了很深，起初还是没有水。《后汉书》记下了吏士口渴难当，设法榨出马粪里的水分喝。"),
        say("传里接着写，井后来出了水。耿恭让吏士把水扬给城外的围兵看。围兵这一次退走了，疏勒的难处还没有完。"),
      ],
      actions:[
        {type:"stronghold",place:"shule",commander:true,layout:"ravine",caption:"疏勒城 · 东南有深涧",states:{
          waterCut:{caption:"涧水被截 · 城外取水中断",beat:"cut-water",...at("把城下的涧水截断",2420,2300)},
          digging:{caption:"城中凿井 · 起初无水",beat:"dig-well",...at("守军在城里凿井",7768)},
          waterFound:{caption:"井出了水 · 围兵一度退去",beat:"found-water",...at("井后来出了水",19835,1240)},
        }},
        hint("蓝线是城外深涧，圆圈是城中井。",at("把城下的涧水截断",2420,2300)),
      ],
      sources:[history,site],
    }),
    frame({
      phase:"action",heading:"另一座城也被围，有人悄悄给疏勒送粮",
      when:"75年下半年 · 西域驻军相继告急",where:"柳中 · 疏勒城",view:fort,
      caption:"柳中告急 · 疏勒补给见底",
      lead:"从围城外的消息，回到守军每天要面对的水和粮。",
      stageBeats:[tab("isolated","两处告急","关宠也被围"),tab("helped","有人给粮","车师后王的夫人"),tab("starving","粮食吃尽","守城只剩数十人")],
      spoken:[
        say("同一时期，西域都护陈睦遇害，关宠在柳中被围。汉明帝去世，援军一时没有到。车师又和匈奴合兵进攻疏勒。"),
        say("疏勒还得到过一点接济。《后汉书》提到，车师后王的夫人暗中给耿恭送粮，也告知围城一方的消息。她的名字没有写下来。"),
        say("到了粮食用尽，守军只好煮铠甲和弩上的筋革来吃。人与人还一起守着，接连有人死去，城里只剩数十人。"),
      ],
      actions:[
        light(["liuzhong"],{},"region"),
        light(["shule"]),
        focus("liuzhong","isolated","fort","柳中 · 关宠也被围","两处驻军均告急，援军一时未到",at("关宠在柳中被围",3480,3360),"army"),
        focus("shule","helped","grain","车师后王夫人 · 暗中给粮","也传来消息；史书未留姓名",at("车师后王的夫人",15818,3580),"message"),
        clear(at("到了粮食用尽",22982)),
        {type:"stronghold",place:"shule",commander:true,caption:"疏勒 · 补给逐渐见底",...at("到了粮食用尽",22982),states:{
          exhausted:{caption:"粮尽 · 守军煮食筋革",beat:"starving",...at("煮铠甲和弩上的筋革",25162,2180)},
        }},
      ],
      people:[person("车师后王夫人","城外秘密接济的人","史书记下她给城里送粮、传来围城一方的消息。具体送粮经过与她的姓名未详。")],
      sources:[history,western],
    }),
    frame({
      phase:"action",heading:"援兵到柳中，范羌还要往疏勒走",
      when:"76年正月 · 援兵会于柳中",where:"河西、鄯善 → 柳中 → 疏勒方向",view:reliefWide,
      caption:"援军会合与分兵 · 路线示意",
      lead:"先看援兵到柳中，再看范羌分兵。",
      stageBeats:[tab("relief","援军会合","河西三郡与鄯善"),tab("guan","关宠已死","诸将准备回军"),tab("fan","范羌坚请","拨两千人接疏勒")],
      spoken:[
        say("关宠早先上书求救。汉章帝即位后，朝中有人主张不救，鲍昱主张派兵。朝廷最后派河西的张掖、酒泉、敦煌三郡和鄯善出兵。"),
        say("七十六年正月，援军在柳中会合。得知关宠已经死了，几个将领打算领兵回去。"),
        say("军中有个叫范羌的人。他是耿恭的部下，原先去敦煌给士卒领寒衣，跟着援军到了柳中。"),
        say("范羌坚持请援军去接耿恭。诸将没有继续往前，分出两千人交给范羌，让他接着走。"),
      ],
      actions:[
        light(["zhangye","jiuquan","dunhuang","shanshan"],{stagger:210,...at("河西的张掖",8700,8580)}),
        route([["zhangye","jiuquan","dunhuang","liuzhong"],["shanshan","liuzhong"]],"envoy","column",
          at("援军在柳中会合",14866,1400),{beat:"relief",allPaths:true}),
        light(["liuzhong"],at("援军在柳中会合",14866,1400),"region"),
        focus("liuzhong","guan","fort","柳中 · 援军得知关宠已死","几位将领准备回军",at("得知关宠已经死了",16446,2980),"army"),
        focus("dunhuang","fan","garment","范羌 · 曾到敦煌领寒衣","耿恭的部下，随援军出塞",at("原先去敦煌",24153,3360),"envoy"),
        focus("liuzhong","fan","soldier","范羌 · 坚持再走一段","诸将分出两千人，由他去接应",at("分出两千人交给范羌",32836,4400),"envoy"),
        hint("从柳中再往疏勒。",at("范羌坚持请援军",28436),[91.5,42.10,2.15]),
        light(["shule"],at("范羌坚持请援军",28436)),
      ],
      people:[
        person("关宠","与耿恭分驻两处的守将","守柳中，曾上书求救。援军得知消息时，他已经去世。"),
        {...person("范羌","耿恭部下的军吏","从去敦煌领寒衣，到请领援兵继续去疏勒。史书也留下了他夜里叫门的话。"),storyId:fanQiangId},
      ],
      sources:[history,western,site],
    }),
    frame({
      phase:"action",heading:"雪路走到城下，范羌隔着门喊出了自己的名字",
      when:"76年初 · 雪夜抵达疏勒",where:"柳中 → 山北 → 疏勒城",view:reliefClose,
      caption:"范羌从山北来 · 走向示意",
      lead:"援军离开柳中，沿山北方向接近疏勒。具体经过的山口未详。",
      stageBeats:[tab("snow","山北雪路","范羌带援兵去疏勒"),tab("call","夜里叫门","守军听出是范羌"),tab("opened","城门打开","两边抱在一起哭")],
      spoken:[
        say("范羌带着这两千人，从山北往疏勒赶。路上遇到大雪，援军勉强才到了城下。"),
        say("夜里，城里的人听见兵马声，以为围兵又来了。范羌在城外远远地喊。"),
        say("我范羌也，汉遣军迎校尉耳。","quote"),
        say("守军听见是范羌，才把城门打开。史书写，两边的人抱在一起哭。第二天，他们一起离开疏勒。","resolution"),
      ],
      actions:[
        light(["liuzhong"],{},"region"),
        light(["shule"]),
        route([["liuzhong","range","shule"]],"envoy","garrison",at("从山北往疏勒赶",1960,1840),{beat:"snow",travelMs:5500,direction:"从山北接应疏勒"}),
        hint("这条折线只表示山北方向。",at("从山北往疏勒赶",1960,1840)),
        {type:"stronghold",place:"shule",commander:true,layout:"ravine",caption:"疏勒城 · 夜闻兵马",...at("以为围兵又来了",9818,2360),view:fort,states:{
          relief:{caption:"认出范羌 · 打开城门",beat:"opened",...at("才把城门打开",19991,1900)},
        }},
        {type:"float",text:"「我范羌也，汉遣军迎校尉耳。」",attribution:"《后汉书·耿恭传》",
          cueKind:"quote",beat:"call",fallback:13660,until:"守军听见是范羌",untilAt:18091},
      ],
      sources:[history,site],
    }),
    frame({
      phase:"action",heading:"二十六人从城里出来，过关时只剩十三人",
      when:"76年三月 · 到达玉门关",where:"疏勒城 → 玉门关一带",view:gate,
      caption:"归关路线只连史载的两端",
      lead:"每点一人，只数耿恭原部。",
      stageBeats:[tab("depart","疏勒出发","耿恭部二十六人"),tab("return","走到玉门关","只剩十三人"),tab("zheng","郑众接应","洗沐、换衣、上书")],
      spoken:[
        say("《后汉书》记，离开疏勒时，耿恭的守城吏士还有二十六人。范羌带来的援兵护着他们往东走。"),
        say("追兵赶在后面，队伍只得边战边走。守城的人早已饥疲，有人死在路上。史书没有写他们分别倒在哪一段。"),
        say("三月，到了玉门关，耿恭的守城队伍只剩十三人。他们衣服破了，鞋也走坏了。"),
        say("在关口接应的是中郎将郑众。他让这些人洗沐，给他们换上衣服，又把城里发生过什么写进奏疏。","resolution"),
      ],
      actions:[
        light(["shule"]),
        {type:"tally",place:"shule",count:26,total:26,label:"疏勒出城 · 耿恭部",beat:"depart",...at("还有二十六人",3640,3520)},
        route([["shule","yumen"]],"survivors","party",at("往东走",6800,6680),{travelMs:10000,direction:"往东走 · 玉门关"}),
        light(["yumen"],at("到了玉门关",17844,600),"region"),
        {type:"tally",place:"yumen",count:13,total:26,label:"到玉门关 · 耿恭部",beat:"return",...at("只剩十三人",20464,3220)},
        {type:"tally-clear",...at("中郎将郑众",26041,1400)},
        focus("yumen","zheng","garment","郑众 · 玉门关接应","为饥疲的幸存者洗沐换衣、上书",at("中郎将郑众",26041,1400),"envoy"),
      ],
      people:[
        person("耿恭的守城吏士","从疏勒撤出的二十六人","史书只记沿途有人死去，到玉门关余十三人，未逐一写下伤亡者的姓名和地点。"),
        person("郑众","在玉门关接应的中郎将","为归来的守军安排洗沐换衣，又写下奏疏说明守城实情。"),
      ],
      sources:[history,yumen],
    }),
    frame({
      phase:"aftermath",heading:"有些名字进了史书，更多人的名字没有留下",
      when:"76年 · 归洛阳及其后",where:"玉门关 · 洛阳",view:wide,
      caption:"归塞以后 · 汉廷记下来的事",
      lead:"把远征地图拉回洛阳，看回去的人得到了什么安置。",
      stageBeats:[tab("luoyang","回到洛阳","守军得到安置"),tab("remember","史书记下的人","石修、张封、范羌")],
      spoken:[
        say("守军归来后，耿恭到了洛阳。史书还写着，司马石修做了洛阳市丞，张封到了雍营，范羌做了共县的县丞，有九人编入宫廷卫队。","resolution"),
        say("范晔写《后汉书》时，把耿恭守疏勒和苏武留匈奴放在一起回看。今天读这两段事，还能看见接应的人，也能记住那些史书只留下人数的士卒。","memory"),
      ],
      actions:[
        light(["yumen"],{},"region"),
        light(["luoyang"],at("耿恭到了洛阳",1520,1400)),
        focus("luoyang","luoyang","fort","洛阳 · 朝廷安置归来的人","石修、张封、范羌获授职",at("耿恭到了洛阳",1520,1400)),
        focus("luoyang","remember","book","《后汉书》 · 耿恭传","范晔并读苏武和耿恭的经历",at("范晔写《后汉书》时",13789),"message"),
      ],
      sources:[history,site],
    }),
  ].map((shot,originalOrder)=>({...shot,originalOrder}));
}
