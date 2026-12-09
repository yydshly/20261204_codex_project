import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const wangFuId = "emotion-v4-su-shi-wang-fu";
export const wangFuTitle = "苏轼与王弗 · 密州的一夜";

const epitaph = ["苏轼《亡妻王氏墓志铭》 · 识典古籍《东坡集》","https://www.shidianguji.com/book/HY0645/chapter/1koeuwo5u3rjc"];
const lyrics = ["苏轼《江城子·乙卯正月二十日夜记梦》","https://zh.wikisource.org/wiki/江城子_(蘇軾)/乙卯正月二十日夜記夢"];
const history = ["《宋史》卷三三八 · 苏轼传","https://zh.wikisource.org/wiki/宋史/卷338#蘇軾"];
const memorial = ["苏轼《密州谢上表》","https://zh.wikisource.org/zh-hans/密州謝上表"];
const brother = ["苏辙《超然台赋并叙》","https://zh.wikisource.org/wiki/超然臺賦"];
const michou = ["京报网 · 苏轼与密州，州治与任职时间","https://news.bjd.com.cn/2023/09/10/10558725.shtml"];
const grave = ["四川日报 · 眉山苏洵家族墓地与王弗墓","https://sichuan.scol.com.cn/ggxw/202402/82462899.html"];
const gravesite = ["四川省人民政府 · 苏洵家族墓地保护范围","https://zh.wikisource.org/zh-hans/四川省人民政府關於公布四川省全國重點文物保護單位和省級文物保護單位保護範圍的通知"];
const refugees = ["郑侠《西塘集》卷一 · 开封流民奏疏","https://zh.wikisource.org/zh-hans/西塘集_(四庫全書本)/卷1"];

const loc = (name,coords,source,description,labelSide) =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0]});
const places = {
  capital:loc("东京开封 · 北宋都城",[114.35,34.80],epitaph,"1065年王弗在京师去世。1079年苏轼在开封的御史台受审。","left"),
  hangzhou:loc("杭州 · 上一处任所",[120.16,30.25],history,"熙宁七年，苏轼由杭州通判调任密州。","right"),
  qizhou:loc("齐州 · 今济南",[117.00,36.67],brother,"苏辙在济南任职时，苏轼请求到京东一带任官，希望兄弟离得近些。","left"),
  mizhou:loc("密州 · 今山东诸城",[119.41,35.997],michou,"1074年苏轼到任，次年作悼亡词。具体作词房舍未详，图标州治一带。","right"),
  qingshen:loc("青神 · 王弗家乡",[103.846,29.831],epitaph,"王弗是眉州青神人。婚嫁与旧居的具体地点没有标定。","left"),
  fengxiang:loc("凤翔 · 今陕西宝鸡凤翔",[107.39,34.52],epitaph,"王弗曾随苏轼在凤翔生活。宅院位置未详。","left"),
  grave:loc("彭山安镇乡可龙里 · 今眉山苏坟山一带",[103.899,30.117],grave,"王弗归葬处。点位取苏洵家族墓地范围；墓志以苏轼父母墓为参照。","left"),
  xuzhou:loc("徐州 · 今江苏徐州",[117.18,34.26],history,"苏轼离密州后，转任徐州。","right"),
  huzhou:loc("湖州 · 今浙江湖州",[120.10,30.87],history,"1079年苏轼任湖州知州时遭弹劾，被押往开封。","right"),
  huangzhou:loc("黄州 · 今湖北黄冈",[114.864,30.446],history,"诗案后，苏轼被责授黄州团练副使，1080年到黄州。","left"),
};
const region = (place,name,coords,id,color) => ({place,name,coords,idleLabel:name,shape:{year:1100,id},color});
const realms = [
  region("song","北宋",[113,31.8],"Northern Song","#537465"),
  region("liao","辽",[117.45,42.6],"Liao Dynasty","#597d91"),
  region("xia","西夏",[105.1,39],"Western Xia","#947451"),
  region("dali","大理国",[101.5,25.9],"Kingdom of Dali","#82715a"),
];
const east = [111.2,28.2,123.8,39.1];
const west = [99.8,27.5,110.6,37.6];
const span = [97.5,25.7,124.4,41.6];
const diachrony = [108.5,27.1,123.6,39.7];
const base = {
  map:"kaifeng",mapLayout:"wang-fu",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/song-wang-fu.svg",cellSize:96,columns:4,
    roles:["wang-fu","su-shi","su-zhe","su-xun"],caption:"宋代人物身份示意"},
};
const camera = (key,bounds,start,locatorOverview) => ({
  regionalCamera:{id:wangFuId+"-"+key,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},principal:"song",region:bounds,references:realms,locatorOverview},
});
const pin = (cue,place,label,owner="song") => ({type:"city-control",cue,place,owner,label});
const turn = (cue,view,text) => ({...callout(cue,text),view});
const go = (cue,sites,direction,tone="envoy",traveler="party",until) =>
  ({...arrow(cue,sites,direction,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4300});
const bearing = (cue,sites,direction) =>
  ({type:"bearing",cue,paths:[sites],direction,tone:"memory",approximate:true,compact:true,priorityLabel:true});
const person = (cue,place,name,role,detail,slot="person",until) =>
  ({...character(cue,place,name,role,detail,until),slot});
const clear = cue => ({type:"focus-clear",cue});
const textCard = (cue,mode,lines,note) => ({type:"wang-fu-text",cue,mode,lines,note});
const far = "千里孤坟，无处话凄凉。";
const windowWords = "夜来幽梦忽还乡，小轩窗，正梳妆。";
const tears = "相顾无言，惟有泪千行。";
const endWords = "明月夜，短松冈。";

export function wangFuEpisode(quote) {
  return episode(places,[
    {
      ...base,...camera("from-capital",east,[115.1,34.9,1.14],"从开封看向京东与江南"),
      phase:"opening",when:"1074年 · 熙宁七年",area:"开封 · 杭州 → 密州",
      heading:"郑侠在开封进图时，苏轼还在杭州",
      opening:"从开封向东看密州。另用一条箭头标出苏轼实际从杭州转任密州的方向。",
      caption:"北宋疆域借1100年例辨方位 · 开封为导览起点",
      sites:["capital","hangzhou","mizhou","qizhou"],
      spoken:[
        say("上篇在北宋都城开封，郑侠把流民画进图里。也是一零七四年，苏轼还在杭州任职。地图先从开封往东看，今天山东诸城一带，就是密州当年的州治。","context"),
        say("再看苏轼实际走的方向。从杭州往北，他调来做密州知州。他自己在谢表里说，想和弟弟离得近些。弟弟苏辙当时在密州西北的齐州，就是今天的济南。","action"),
        say("兄弟的任所，终于在同一片地方了。可另一位家人，早就葬在更远的蜀地。苏轼在密州写下的那首词，记着他与王弗的一场梦。","resolution"),
      ],
      actions:[
        pin(null,"capital","开封 · 上一站"),
        pin("还在杭州任职","hangzhou","杭州 · 苏轼原任所"),
        turn("从开封往东看",[117.4,34.9,1.20],"导览向东 · 找到密州州治"),
        pin("就是密州","mizhou","密州 · 今诸城"),
        go("从杭州往北",["hangzhou","mizhou"],"向北 · 从杭州调任密州"),
        turn("从杭州往北",[118.15,33.85,1.13],"青线从杭州起 · 这是苏轼调任的方向"),
        pin("苏辙当时","qizhou","齐州 · 今济南"),
        person("苏辙当时","qizhou","苏辙","su-zhe","苏轼之弟","brother"),
        person("苏轼在密州","mizhou","苏轼","su-shi","任密州知州"),
      ],sources:[refugees,history,michou,memorial,brother],
    },
    {
      ...base,...camera("wang-fu",west,[104.25,30.7,1.15],"蜀地青神与关中凤翔"),
      phase:"action",when:"回看早年 · 北宋嘉祐年间",area:"眉州青神 · 凤翔",
      heading:"王弗读过书，也会听出客人话里的意思",
      opening:"关于王弗的这些细节来自苏轼后来写的墓志。地图先认她的故乡，再移到两人曾同住的凤翔。",
      caption:"材料 · 苏轼《亡妻王氏墓志铭》",
      sites:["qingshen","fengxiang"],
      spoken:[
        say("把时间拨回早年。王弗是眉州青神人，在今天四川眉山南边。她嫁给苏轼，两人有一个儿子，叫苏迈。苏轼写，她从来不主动说自己读过书，他忘了书里的话，她却能提醒他。","context"),
        say("后来她随苏轼到凤翔。在今天陕西宝鸡一带，苏轼在外间和客人谈话，她会站在屏风后听。客人走了，她就提醒，有人总顺着你的意思说话。","action"),
        say("这些话，是苏轼在墓志里记下来的。他写她聪敏安静，也写她会劝自己在离亲人很远的地方谨慎些。","resolution"),
      ],
      actions:[
        pin(null,"qingshen","青神 · 王弗家乡","memory"),
        person("王弗是眉州青神人","qingshen","王弗","wang-fu","眉州青神人"),
        focus("他忘了书里的话","qingshen","book","王弗知书","苏轼有时记不起，她能说出书里的内容"),
        clear("后来她随苏轼"),
        turn("后来她随苏轼",[106.3,33.4,1.19],"向北看 · 关中的凤翔"),
        pin("到凤翔","fengxiang","凤翔 · 今宝鸡凤翔"),
        bearing("到凤翔",["qingshen","fengxiang"],"青神与凤翔 · 两处地点对照"),
        person("在今天陕西宝鸡","fengxiang","王弗","wang-fu","随苏轼在凤翔"),
        focus("屏风后听","fengxiang","house","屏风后听客","她提醒苏轼，有人常揣摩他的心意说话"),
      ],sources:[epitaph,history],
    },
    {
      ...base,...camera("burial",span,[111.9,33.2,1.19],"从东京开封到蜀地家墓"),
      phase:"action",when:"1065—1066年 · 治平年间",area:"东京开封 → 眉州东北",
      heading:"她在开封去世，依家人的嘱咐归葬眉州",
      opening:"用墓志标清去世、暂殡和归葬。京城西郊的具体殡处、途中经过的道路未详。",
      caption:"墓志所载去世与葬地 · 虚线只示归葬方向",
      sites:["capital","grave"],
      storyStrip:{kind:"wang-fu-record",title:"墓志所记 · 从京师回蜀",minWidth:208,topFirst:true,
        steps:[{name:"京师去世",symbol:"fort"},{name:"城西暂殡",symbol:"book"},{name:"归葬彭山",symbol:"stele"}]},
      spoken:[
        say("治平二年，也就是一零六五年，王弗在京师开封去世。苏轼在墓志里写她只有二十七岁。同年六月，灵柩暂时停在京城西边。城西究竟在哪里，墓志没有写。","context"),
        say("苏洵嘱咐儿子，王弗陪你走过艰难，往后要把她葬在你母亲墓旁。依墓志所记，次年六月，王弗归葬眉州东北的彭山县安镇乡可龙里。今天可在眉山苏坟山一带辨认这个葬地。","resolution"),
        say("墓志连位置也记下了，在苏轼父母墓的西北八步。去世的开封和安葬的眉州，相隔很远。后来写词时，他又在东面的密州。","memory"),
      ],
      actions:[
        pin(null,"capital","开封 · 京城"),
        {type:"story-strip",cue:"开封去世",step:0,note:"1065年 · 王弗卒于京师"},
        {type:"story-strip",cue:"京城西边",step:1,note:"同年六月 · 暂殡于开封城西，确址不详"},
        person("苏洵嘱咐","capital","苏洵","su-xun","嘱将王弗归葬","father","次年六月"),
        go("王弗归葬",["capital","grave"],"向西南 · 由京师归葬眉州","memory",null),
        turn("王弗归葬",[108,32.25,1.1],"归葬方向 · 京师开封到蜀地眉州"),
        pin("彭山县安镇乡","grave","彭山 · 王弗葬地","memory"),
        {type:"story-strip",cue:"彭山县安镇乡",step:2,note:"墓志记次年六月归葬，葬地在眉州东北"},
        focus("西北八步","grave","book","墓志记家墓的相对位置","王弗墓在苏轼父母墓西北八步"),
      ],sources:[epitaph,grave,gravesite],
    },
    {
      ...base,...camera("ten-years",span,[112.8,33.3,1.04],"密州任所与眉州葬地"),
      phase:"action",when:"1075年 · 熙宁八年乙卯",area:"密州 · 遥望眉州",
      heading:"人在密州，王弗的墓在蜀地",
      opening:"题记留下正月二十日夜。两处实地点之间只标相隔的方向，词句将距离写成思念。",
      caption:"实地点对照 · 两点间虚线表示相隔方位",
      sites:["mizhou","grave"],
      quote,
      spoken:[
        say("回到密州，时间是一零七五年。词题写的是乙卯正月二十日夜记梦。王弗去世已近十年。苏轼在山东的任所，她葬在四川的家墓旁。","context"),
        say(quote.text,"quote"),
        say("上片把这份相隔写进另一句。","narration"),
        say(far,"quote"),
        say("这一夜为何梦见她，苏轼并没有另留一个缘由。词题告诉我们的是，他为这一夜的梦写了词。接着读下片，才进入梦里。","resolution"),
      ],
      actions:[
        pin(null,"mizhou","密州 · 苏轼作词"),
        pin("葬在四川","grave","眉州 · 王弗葬地","memory"),
        textCard(quote.text,"poem",["十年生死两茫茫","不思量，自难忘"],"词上片 · 写相思"),
        bearing(far,["mizhou","grave"],"密州 ↔ 眉州 · 相隔方位"),
        textCard(far,"poem",["千里孤坟","无处话凄凉"],"词上片 · 写两地相隔"),
      ],sources:[lyrics,epitaph,michou],
    },
    {
      ...base,...camera("dream-window",east,[118.5,35.8,1.53],"仍在密州 · 下片写梦"),
      phase:"action",when:"1075年 · 词里的梦",area:"密州 · 词境",
      heading:"梦里回乡，两个人相看无言",
      opening:"地图仍停在密州。窗与月只取自词中的意象。",
      caption:"《江城子》下片 · 词境示意",
      sites:["mizhou"],
      spoken:[
        say("《江城子》的下片，苏轼写自己梦中忽然回到故乡。词里有一扇小窗，王弗正在窗前梳妆。","context"),
        say(windowWords,"quote"),
        say("然后，两个人只是看着对方。以下是词里的原句。","narration"),
        say(tears,"quote"),
        say("末尾还写到月色和矮松。","narration"),
        say(endWords,"quote"),
        say("墓志让我们知道王弗安葬在哪里。小窗、重逢和这片月色，则是词写出的景象。读起来像眼前的事，词题却从一开始就说，这是一场梦。","memory"),
      ],
      actions:[
        pin(null,"mizhou","密州 · 写词的任所"),
        {type:"shade",cue:"梦中忽然",opacity:.22},
        textCard(windowWords,"window",["夜来幽梦忽还乡","小轩窗，正梳妆"],"窗与人物 · 依词意示意"),
        textCard(tears,"silence",["相顾无言","惟有泪千行"],"词中梦境 · 相见而无话"),
        textCard(endWords,"moon",["明月夜，短松冈"],"词末想象 · 月与短松"),
      ],sources:[lyrics,epitaph],
    },
    {
      ...base,...camera("to-huangzhou",diachrony,[117.4,34.1,1.08],"从密州任上走到黄州"),
      phase:"aftermath",when:"1075—1080年 · 密州到黄州",area:"密州 · 徐州 · 湖州 · 开封 · 黄州",
      heading:"再往后，从密州的悼亡词走到黄州的江边",
      opening:"墓志和词都流传下来。再沿苏轼离开密州后的任所，接到下一篇黄州。",
      caption:"任所与贬谪节点 · 路线只示走向",
      sites:["mizhou","xuzhou","huzhou","capital","huangzhou"],
      spoken:[
        say("后来的人读这首词，记住了窗前相看无言。回去再读墓志，还能见到王弗在屏风后听客、在丈夫忘了书文时开口提醒。墓志和词都留了下来。","memory"),
        say("苏轼离开密州，先到徐州任职，后来转到湖州。一零七九年，有人从他的表章和诗文里挑出字句，指为讥讽朝政。他从湖州被押回开封，到御史台受审，这就是乌台诗案。","action"),
        say("他最终被贬到长江边的黄州。地图沿开封往南，来到今天湖北黄冈一带。下一篇，从他到黄州之后，讲到一间漏雨的屋子、江边和留下来的文字。","memory"),
      ],
      actions:[
        pin(null,"mizhou","密州 · 旧任所"),
        focus("回去再读墓志","mizhou","book","墓志与词一同留下","纪实的细节和词里的梦"),
        clear("苏轼离开密州"),
        pin("先到徐州","xuzhou","徐州 · 继任"),
        go("先到徐州",["mizhou","xuzhou"],"密州 → 徐州","envoy","party","后来转到湖州"),
        pin("后来转到湖州","huzhou","湖州 · 被逮前任所"),
        go("后来转到湖州",["xuzhou","huzhou"],"徐州 → 湖州","envoy","party","被押回开封"),
        pin("被押回开封","capital","开封 · 御史台审案","memory"),
        go("被押回开封",["huzhou","capital"],"向西北 · 由湖州押回开封","custody","escort","被贬到长江边"),
        turn("被贬到长江边",[114.9,32.4,1.24],"由汴京向南 · 接到长江北岸的黄州"),
        go("被贬到长江边",["capital","huangzhou"],"向南 · 贬到黄州","envoy","party"),
        pin("长江边的黄州","huangzhou","黄州 · 今湖北黄冈","memory"),
        person("来到今天湖北","huangzhou","苏轼","su-shi","安置黄州"),
      ],sources:[epitaph,lyrics,history],
      relatedStories:[link("su-shi-huangzhou-writing","苏轼在黄州")],
    },
  ],{eraLabel:"北宋 · 英宗至神宗",shortLabels:true});
}
