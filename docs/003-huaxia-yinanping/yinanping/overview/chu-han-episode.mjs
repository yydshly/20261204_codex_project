import {arrow,callout,episode,focus,link,place,point,say} from "./pre-qin-episode-tools.mjs?v=shaqiu";

export const chuHanId = "chu-han-struggle";
export const chuHanTitle = "从鸿门宴到汉王朝";

const xiang = ["《史记·项羽本纪》","https://zh.wikisource.org/zh-hans/史記/卷007"];
const han = ["《史记·高祖本纪》","https://zh.wikisource.org/zh-hans/史記/卷008"];
const zhang = ["《史记·留侯世家》","https://zh.wikisource.org/zh-hans/史記/卷055"];
const xiao = ["《史记·萧相国世家》","https://zh.wikisource.org/zh-hans/史記/卷053"];
const xian = ["陕西地方志《西安市志》 · 子婴出降、鸿门宴与迁都","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923625160882829.pdf#page=56"];
const gaixia = ["固镇县政府 · 垓下遗址与战场地望讨论","https://www.guzhen.gov.cn/zjgz/lswh/lsrw/40336717.html"];
const dingtao = ["山东地情档案 · 定陶与氾水","https://shandong-chorography.org/database/bh/section/22/article/193/"];

const places = {
  xianyang:place("咸阳 · 秦都",[108.87,34.38],han,"子婴出降后，刘邦进入咸阳，随后还军霸上。","left"),
  bashang:place("霸上 · 今西安东郊一带",[109.12,34.28],xian,"刘邦驻军地。子婴在附近的轵道旁出降，地图不作现场定位。","left"),
  hongmen:place("鸿门 · 今临潼新丰一带",[109.32,34.40],xian,"项羽进关后驻军一带。宴会中人物的行动取自《项羽本纪》。"),
  hangu:place("函谷关 · 今灵宝一带",[110.92,34.64],xian,"项羽由关东入关时遇到汉军前身拒守，下令破关。"),
  wan:place("宛 · 今河南南阳",[112.53,32.99],zhang,"刘邦由南阳西进武关，是入关时可从史书记下的节点之一。"),
  wuguan:place("武关 · 今陕西丹凤一带",[110.50,33.62],zhang,"刘邦由此进入关中。古道各处未精确复原。"),
  julu:place("巨鹿 · 今河北邢台一带",[115.00,37.15],xiang,"项羽北上救赵，在巨鹿一带击败秦军。点位约示战区。"),
  nanzheng:place("南郑 · 今汉中一带",[107.03,33.07],han,"刘邦受封巴、蜀、汉中，以南郑为都。"),
  chencang:place("陈仓 · 今宝鸡一带",[107.24,34.37],han,"刘邦由故道回军，在陈仓迎击章邯。"),
  qi:place("齐地 · 今山东中部一带",[118.35,36.82],xiang,"项羽率军在齐时，刘邦已向彭城进军。此点定位区域。"),
  pengcheng:place("彭城 · 今江苏徐州",[117.19,34.26],han,"项羽以此为西楚都城。前205年刘邦入彭城，项羽从齐回师大破汉军。"),
  xingyang:place("荥阳 · 今河南郑州以西",[113.44,34.80],han,"楚汉反复争夺的关口。刘邦在荥阳南驻军，向北接通黄河边的敖仓。"),
  aocang:place("敖仓 · 黄河南岸一带",[113.33,34.92],han,"荥阳北面的粮仓。汉军曾借通道取粮，通道被楚军夺断后缺粮。","left"),
  honggou:place("鸿沟 · 中原古运河方向",[113.75,34.95],han,"双方一度约定鸿沟西属汉、东属楚。图中点示中原约位，不重建古河道及整条和议边界。"),
  gaixia:place("垓下 · 今皖北沱河一带",[117.421,33.319],gaixia,"点位取固镇濠城垓下遗址一带。古战场范围与核心地点有不同说法。"),
  shouchun:place("寿春 · 今安徽寿县",[116.79,32.57],xiang,"《项羽本纪》记刘贾军经寿春方向，与诸军会于垓下。","left"),
  liang:place("梁地 · 彭越所部方向",[115.67,34.42],xiang,"彭越曾袭击楚军粮道，答应并力后也会于垓下。点位只示意梁地方向。","left"),
  wujiang:place("乌江 · 今和县乌江镇一带",[118.48,31.85],xiang,"《项羽本纪》记项羽在乌江自刎，《高祖本纪》则写追击至东城一带。"),
  dingtao:place("定陶 · 氾水之阳一带",[115.56,35.04],dingtao,"《高祖本纪》记刘邦于氾水之阳即皇帝位。点位为今菏泽定陶一带的区域参照。"),
  luoyang:place("洛阳 · 汉初暂都",[112.45,34.65],han,"刘邦称帝后先都洛阳，随后采纳刘敬、张良的建议入都关中。"),
  changan:place("长安 · 后来的西汉都城",[108.88,34.34],xian,"政治中心西移关中，后定在长安，与旧秦都咸阳不是同一个点。","left"),
};

const wall = [105.1,31.2,118.3,39.0];
const banquet = [108.73,34.04,109.70,34.65];
const fiefs = [102.2,26.4,120.7,39.3];
const central = [105.3,30.2,120.8,38.4];
const east = [112.0,30.8,120.0,38.4];
const camera = (name,bounds,start) => ({id:chuHanId+"-"+name,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const tag = (cue,id,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,id,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,label,tone,traveler="column",travelMs=3500,until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,travelMs});
const ref = (place,name,coords,span,color,tone) =>
  ({place,name,idleLabel:name,coords,span,color,tone,approximate:true});
// Reuse the centers and spans of the three approximate cores in transitions/map-early.js.
const fiefContext = {
  replaceTerritories:true,region:[102,24,120,39],territories:{},principal:"han-fief",
  references:[
    ref("han-fief","汉王 · 巴蜀汉中",[105.5,31.8],[6,3.7],"#ae5b38","wu"),
    ref("three-qin","三秦 · 分封据点",[108.7,35.5],[4.9,3.6],"#796651","court"),
    ref("western-chu","西楚 · 彭城一带",[117.2,34.2],[3.5,2.6],"#4d7e77","yue"),
  ],
};
const ground = {physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[]}};

export function chuHanEpisode() {
  return episode(places,[
    {
      phase:"opening",map:"qin",segment:2,regionalCamera:camera("qin-end",wall,[112.1,35,1.14]),
      heading:"子婴交出印玺，谁来管关中",
      when:"约前207—前206年 · 秦亡之际",area:"巨鹿 · 武关 · 霸上",sites:["julu","wuguan","bashang"],
      opening:"从子婴出降接回两支反秦队伍，找出它们各从哪里来。",
      caption:"秦亡之际 · 约前210年秦疆作底",
      spoken:[
        say("上篇讲到，秦王子婴交出印玺，向刘邦投降。先把地图拉开。秦亡之前，刘邦和项羽都奉楚怀王的号令反秦。","context"),
        say("楚怀王叫项羽等人北上救赵，另派刘邦西进。项羽在巨鹿重创秦军。刘邦从宛城向西，经武关进入关中。","context"),
        say("楚怀王曾约定，先打进关中的人，就在那里称王。刘邦先到了。项羽手里却有更强的军队。两支军队的共同对手一倒，关中该归谁就成了争端。","question"),
      ],
      actions:[
        point("秦王子婴交出印玺","bashang"),
        tag("秦王子婴交出印玺","bashang","tablet","子婴 · 关中出降","秦王交出印玺，刘邦接收","geography","霸上附近","子婴出降"),
        point("项羽在巨鹿","julu"),
        tag("项羽在巨鹿","julu","soldier","项羽 · 北线救赵","在巨鹿击败秦军","army","巨鹿","项羽北线"),
        point("经武关","wuguan"),
        route("从宛城向西",["wan","wuguan","bashang"],"刘邦西进 · 武关 → 关中","march"),
        tag("经武关","wuguan","pass","刘邦 · 由武关入关中","原先与项羽同在反秦阵营","geography","武关","刘邦西进"),
      ],
      sources:[han,xiang,zhang,xian],
    },
    {
      phase:"action",map:"qin",segment:2,...ground,regionalCamera:camera("hongmen",banquet,[109.18,34.30,1.07]),
      heading:"两军在关中相对，刘邦去赴鸿门宴",
      when:"前206年前后 · 鸿门宴",area:"霸上 ↔ 鸿门 · 临潼",sites:["bashang","hongmen"],
      opening:"霸上是刘邦的军营。鸿门在它东面，是项羽驻军设宴的地方。",
      caption:"霸上与鸿门取区域位置 · 往返线示意",
      spoken:[
        say("项羽攻破函谷关后进驻鸿门，在今天临潼一带。刘邦的军队驻在西面的霸上。项伯把项羽准备攻打刘邦的消息送给张良。"),
        say("刘邦从霸上去鸿门说明来意。席间，范增屡次示意项羽动手，项羽没有应声。项庄起身舞剑，项伯也拔剑起舞，替刘邦挡在身前。"),
        say("樊哙闯进席间。刘邦借口出去，和樊哙等人抄小路回霸上。张良留下致谢。这场宴席没有打起来，关中该交给谁的问题还在。"),
      ],
      actions:[
        point("进驻鸿门","hongmen"),
        point("西面的霸上","bashang"),
        tag("进驻鸿门","hongmen","fort","鸿门 · 项羽驻军","刘邦驻霸上，两地各有兵马","army","项羽","驻鸿门"),
        route("刘邦从霸上去鸿门",["bashang","hongmen"],"向东赴宴","planned","party",2500,"范增屡次示意"),
        tag("范增屡次示意","hongmen","person","范增示意 · 项伯遮挡","项庄舞剑，项羽并未下令","ink","宴席","范增与项伯"),
        {type:"focus-clear",cue:"抄小路回霸上"},
        route("抄小路回霸上",["hongmen","bashang"],"向西回霸上","envoy","party",2600),
      ],
      sources:[xiang,han,zhang,xian],
    },
    {
      phase:"action",map:"qin",segment:2,physical_map:true,contextMap:fiefContext,
      initialTerritories:[],regionalCamera:camera("fiefs",fiefs,[111.0,33.1,1.09]),
      heading:"项羽封刘邦去汉中，关中分给三个秦降将",
      when:"前206年 · 诸王赴封地",area:"彭城 · 关中 · 汉中与巴蜀",sites:["pengcheng","nanzheng"],
      opening:"看三处淡色核心区。秦岭隔开汉中与关中，彭城在更东面。",
      caption:"分封核心区示意 · 其余封国从略",
      spoken:[
        say("秦亡后，掌握分封的是项羽。他自立为西楚霸王，定都东边的彭城。刘邦得了汉王的名号，所封的是巴、蜀和汉中，都城设在南郑。"),
        say("看汉中北边的秦岭。刘邦先进入的关中，如今分给了章邯、司马欣、董翳三名秦降将。史书里说的三秦，就是这三王的地盘。"),
        say("刘邦带着人从关中去汉中。《高祖本纪》记，到南郑后，一些士卒在路上逃归，留下的人中也有人唱歌想回东方。","memory"),
      ],
      actions:[
        {type:"territory-context",cue:"定都东边的彭城",places:["western-chu"]},
        point("定都东边的彭城","pengcheng"),
        tag("定都东边的彭城","pengcheng","fort","彭城 · 项羽立西楚","西楚以彭城为都","army","西楚","都彭城"),
        {type:"territory-context",cue:"所封的是巴、蜀和汉中",places:["western-chu","han-fief"],highlight:["han-fief"]},
        point("都城设在南郑","nanzheng"),
        tag("都城设在南郑","nanzheng","fort","南郑 · 刘邦受封为汉王","所封为巴、蜀、汉中","geography","汉王","都南郑"),
        {type:"territory-context",cue:"三名秦降将",places:["western-chu","han-fief","three-qin"],highlight:["three-qin"]},
        view("三名秦降将","秦岭以北是关中。三位秦降将分别掌握关中、上郡的一部分。",[111.0,33.6,1.14]),
        {type:"focus-clear",cue:"从关中去汉中"},
        route("从关中去汉中",["xianyang","nanzheng"],"往南赴封地","planned","party",3200),
      ],
      sources:[xiang,han,xian],
    },
    {
      phase:"action",map:"qin",segment:2,...ground,regionalCamera:camera("return",[104.8,31.1,110.5,35.85],[107.95,33.65,1.04]),
      heading:"出汉中、过陈仓，关中从争夺对象变成汉军后方",
      when:"前206年起 · 汉军重入关中",area:"南郑 → 陈仓 → 咸阳",sites:["nanzheng","chencang","xianyang"],
      opening:"跟着北进箭头越过秦岭。陈仓在西，咸阳在东。",
      caption:"史书记载节点 · 古道示意",
      spoken:[
        say("不少将士从关东来。韩信劝刘邦，趁他们还急着回乡，先打回关中。《高祖本纪》记刘邦从故道回来，在陈仓遇上雍王章邯。"),
        say("章邯在陈仓一带败退，转守废丘。刘邦向东到了咸阳。关中各处是逐步归汉的，废丘还抵抗到次年。"),
        say("早先进咸阳时，萧何已收下秦朝的律令、地图和户籍。后来他留守关中，筹军粮，补兵员。刘邦从此有了能支撑东征的后方。","resolution"),
      ],
      actions:[
        point("韩信劝刘邦","nanzheng"),
        tag("韩信劝刘邦","nanzheng","person","韩信 · 劝刘邦先取关中","关东来的士卒仍想东归","ink","韩信","建议出汉中"),
        {type:"focus-clear",cue:"从故道回来"},
        route("从故道回来",["nanzheng","chencang"],"越秦岭 · 北向陈仓","march", "column",2700),
        point("在陈仓遇上","chencang"),
        route("刘邦向东到了咸阳",["chencang","xianyang"],"由陈仓东进","march","column",2500),
        point("向东到了咸阳","xianyang"),
        tag("萧何已收下","xianyang","book","萧何 · 秦旧档与军粮","留守关中，调粮并补兵","geography","萧何","筹粮补兵"),
      ],
      sources:[han,xiao,xian],
    },
    {
      phase:"action",map:"qin",segment:2,...ground,regionalCamera:camera("pengcheng",central,[113.2,35.1,1.12]),
      heading:"汉军入彭城，项羽从齐地赶回",
      when:"前205年 · 彭城之战",area:"关中 → 彭城 · 齐地回师",sites:["xianyang","qi","pengcheng"],
      opening:"一支队伍自西向东，另一支由北方南返，两条线会在彭城。",
      caption:"前205年战事方向 · 两军线路简化",
      spoken:[
        say("前二百零五年，项羽还在北边的齐地用兵。刘邦联合几路诸侯，从关中向东，先进入了西楚都城彭城。"),
        say("项羽从齐地回师，从西面反攻彭城，汉军大败。撤退时汉军死伤很多。刘邦的父亲和妻子被楚军扣留。"),
        say("有些诸侯见汉军大败，转回项羽一边。刘邦向西收拢败兵，后来在荥阳一带稳住阵脚。彭城一战没有结束这场争夺。","resolution"),
      ],
      actions:[
        point("北边的齐地","qi"),
        route("从关中向东",["xianyang","pengcheng"],"汉与诸侯 · 向东入彭城","march","column",5400),
        point("进入了西楚都城","pengcheng"),
        route("项羽从齐地回师",["qi","pengcheng"],"项羽自齐南返 · 回师方向","army","column",3700),
        tag("汉军大败","pengcheng","soldier","彭城 · 项羽回师击败汉军","部分诸侯转而归楚","army","彭城","项羽回师"),
        {type:"focus-clear",cue:"刘邦向西收拢败兵"},
        route("刘邦向西收拢败兵",["pengcheng","xingyang"],"汉军西退","envoy","column",3400),
        point("荥阳一带","xingyang"),
      ],
      sources:[xiang,han,xiao],
    },
    {
      phase:"action",map:"chu-han-rivalry",regionalCamera:camera("stalemate",central,[113.2,34,1.32]),
      heading:"荥阳拉锯，粮道和盟友比一时胜负更要紧",
      when:"前205—前203年 · 中原拉锯",area:"关中 · 荥阳 · 鸿沟",sites:["xianyang","xingyang","aocang","honggou"],
      opening:"关中在西，彭城在东。先看夹在中间的荥阳和敖仓。",
      caption:"约前203年疆域 · 鸿沟约位",
      spoken:[
        say("荥阳挡在关中和西楚之间。刘邦从关中补兵运粮，又从荥阳接一条通道去敖仓取粮。楚军截断通道时，汉军一度缺粮。"),
        say("项羽也有粮道。彭越多次袭击楚军的补给。司马迁写，壮年人困在军中，老弱也累于运送粮草。两边都得靠后方供给。"),
        say("前二百零三年，两军一度议和。约定鸿沟以西归汉、以东归楚。项羽放回刘邦的父亲和妻子，随后带兵东归。","resolution"),
      ],
      actions:[
        point("荥阳挡在关中","xingyang"),
        route("从关中补兵运粮",["xianyang","xingyang"],"关中粮草东运","supply","supply",4000),
        point("敖仓取粮","aocang"),
        tag("截断通道","xingyang","grain","荥阳 · 通往敖仓的路被截","汉军曾一度缺粮","ink","荥阳","粮道被截"),
        point("鸿沟以西归汉","honggou"),
        tag("鸿沟以西归汉","honggou","letter","鸿沟 · 一度议和","约定西为汉、东为楚","geography","鸿沟","东西分界"),
      ],
      sources:[xiang,han,xiao],
    },
    {
      phase:"action",map:"chu-han-rivalry",regionalCamera:camera("gaixia",east,[116.5,33.15,1.23]),
      heading:"诸军会于垓下，项羽带人向南突围",
      when:"前203年末至前202年初 · 楚军败亡",area:"垓下 · 沱河一带 · 乌江方向",sites:["gaixia","shouchun","wujiang"],
      opening:"韩信、彭越等部向垓下会合。图上箭头表示大致来向。",
      caption:"垓下约位 · 合围与南走示意",
      spoken:[
        say("议和之后，刘邦接受张良、陈平的建议，继续追击。起初韩信、彭越没按约赶来，刘邦吃了败仗。给两人承诺分地之后，诸军才会合。"),
        say("韩信从齐地来。刘贾等军从寿春方向来，彭越也到了垓下。项羽兵少粮尽，营外被围。夜里听见四面楚歌，他以为楚地尽失。"),
        say("《项羽本纪》写，虞姬在帐中与他和歌。后来项羽带骑兵向南突围，跟得上的人越来越少。史书记他最后到了乌江，没有再渡江。"),
      ],
      actions:[
        point("诸军才会合","gaixia"),
        route("韩信从齐地来",["qi","gaixia"],"韩信 · 自齐来","march","column",3600),
        route("从寿春方向来",["shouchun","gaixia"],"刘贾等 · 自寿春来","envoy","column",2900),
        route("彭越也到了垓下",["liang","gaixia"],"彭越 · 梁地方向","planned","column",2900),
        {type:"route",cue:"营外被围",rings:["gaixia"],paths:[]},
        tag("听见四面楚歌","gaixia","soldier","垓下 · 楚军兵少粮尽","汉军与诸侯军完成包围","army","垓下","楚营被围"),
        {type:"focus-clear",cue:"向南突围"},
        route("向南突围",["gaixia","wujiang"],"楚骑南走 · 大致方向","envoy","rider",3200),
        point("到了乌江","wujiang"),
        tag("到了乌江","wujiang","person","乌江 · 项羽未渡","据《项羽本纪》","ink","乌江","项羽未渡"),
      ],
      sources:[xiang,han,gaixia],
    },
    {
      phase:"aftermath",map:"chu-han-rivalry",next_map:"western-han-founded",nextSegment:0,
      cutCue:"刘邦称帝",cutAfter:6000,afterCaption:"前202年 · 刘邦建立汉朝",
      regionalCamera:camera("han-founded",central,[112.8,34.2,1.18]),
      heading:"刘邦称帝，士卒终于可以回家",
      when:"前202年 · 汉朝建立",area:"定陶 → 洛阳 → 关中",sites:["dingtao","luoyang","changan"],
      opening:"称帝在今定陶一带。朝廷先到洛阳，随后西移关中。",
      caption:"从楚汉相持年例，切到汉朝建立的范围",
      spoken:[
        say("项羽败亡后，诸侯和将相推举汉王。前二百零二年，刘邦称帝，地点在氾水北岸，今山东定陶一带。","resolution"),
        say("汉初暂都洛阳。听了刘敬和张良的建议，朝廷向西进入关中，政治中心最终落在长安。汉朝沿用不少秦的郡县，也保留诸侯王。","resolution"),
        say("《高祖本纪》记，称帝后那年五月，军队解散，士卒获准回家。从秦末征发到楚汉交兵，能踏上归路，是战事结束对这些人的具体意味。","memory"),
      ],
      actions:[
        point("今山东定陶一带","dingtao"),
        tag("今山东定陶一带","dingtao","fort","定陶附近 · 刘邦即帝位","《史记》记在氾水之阳","geography","定陶","刘邦称帝"),
        point("汉初暂都洛阳","luoyang"),
        {type:"focus-clear",cue:"朝廷向西进入关中"},
        route("朝廷向西进入关中",["luoyang","changan"],"都城西移 · 关中","planned","cart",2600),
        point("最终落在长安","changan"),
        tag("士卒获准回家","changan","house","战后 · 士卒获准返乡","《高祖本纪》记五月罢兵","memory","战后","士卒归家"),
      ],
      relatedStories:[link("emotion-folk-tian-heng","田横与岛上等消息的人")],
      sources:[han,xiang,dingtao,xian],
    },
  ],{eraLabel:"秦汉",shortLabels:true});
}
