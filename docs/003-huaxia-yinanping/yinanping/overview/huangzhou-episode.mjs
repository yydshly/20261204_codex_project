import {arrow,callout,character,episode,focus,place,say} from "./pre-qin-episode-tools.mjs";

export const huangzhouId = "su-shi-huangzhou-writing";
export const huangzhouTitle = "苏轼在黄州 · 从乌台诗案到江边";

const history = ["《宋史》卷三三八 · 苏轼传","https://zh.wikisource.org/wiki/宋史/卷338#蘇軾"];
const memorial = ["苏轼《湖州谢上表》","https://zh.wikisource.org/zh-hans/湖州謝上表"];
const caseRecord = ["《乌台诗案》 · 识典古籍","https://www.shidianguji.com/mid-page/7600524003892232218"];
const chronology = ["王宗稷《东坡先生年谱》 · 定惠院、临皋亭","https://www.shidianguji.com/mid-page/7604602376167522354"];
const expenses = ["苏轼《答秦太虚书》","https://www.shidianguji.com/book/HY0645/chapter/1koeuxc71d6oy"];
const fields = ["苏轼《东坡八首（并叙）》","https://www.shidianguji.com/mid-page/7525192130739830794"];
const snow = ["苏轼《雪堂记》 · 《东坡全集》卷一〇四","https://zh.wikisource.org/zh/東坡全集_(四庫全書本)/卷104"];
const cold = ["台北故宫博物院藏《黄州寒食诗》卷","https://digitalarchive.npm.gov.tw/Collection/Detail?dep=P&id=14714"];
const coldDating = ["国家文化记忆库 · 《寒食诗》成诗与手卷","https://tcmb.culture.tw/zh-tw/detail?id=20120326000059&indexCode=BOCH_CountryCulture_61"];
const firstFu = ["苏轼《前赤壁赋》","https://zh.wikisource.org/zh-hans/前赤壁賦"];
const secondFu = ["苏轼《后赤壁赋》","https://zh.wikisource.org/zh-hans/後赤壁賦"];
const fan = ["苏轼《与范子丰二首（之一）》","https://zh.wikisource.org/wiki/與范子豐二首（之一）"];
const eastCliff = ["生态中国网 · 黄冈东坡赤壁","https://www.eco.gov.cn/news_info/40199.html"];
const battle = ["《三国志》卷五十四 · 周瑜传","https://zh.wikisource.org/zh-hans/三國志/卷54"];
const sitesStudy = ["中国人民大学清史研究所 · 赤壁之战地望诸说","https://iqh.ruc.edu.cn/old/zglsdlyj/lsdl_dmxyd/dmyj/143deeb3c1134827a39e8ae16f0d2c92.htm"];

const loc = (name,coords,source,detail,labelSide) =>
  ({...place(name,coords,source,detail,labelSide),mapName:name.split(" · ",1)[0]});
const places = {
  huzhou:loc("湖州 · 今浙江湖州",[120.10,30.87],memorial,"1079年苏轼在湖州到任，写下谢表，后从这里被逮。","right"),
  kaifeng:loc("开封 · 北宋都城",[114.35,34.80],history,"苏轼在京师御史台受审。光点标开封城。","left"),
  huangzhou:loc("黄州 · 今湖北黄冈",[114.874,30.449],history,"位于长江北岸，苏轼在此安置。光点标州城一带。","right"),
  dinghui:loc("定惠院 · 城内约位",[114.884,30.451],chronology,"初到黄州时寓居的院落。地图只示城内约位。","right"),
  lingao:loc("临皋亭 · 江边约位",[114.866,30.428],chronology,"后来移居临皋亭。地图只示黄州城南、江边一带。","left"),
  dongpo:loc("东坡 · 城东约位",[114.908,30.451],fields,"旧友请得的废营地一带，雪堂也筑于东坡。田块边界未详。","right"),
  cliff:loc("黄州赤壁 · 今黄冈",[114.863,30.457],eastCliff,"苏轼游赤壁的黄州地点，以今东坡赤壁一带作参照。","right"),
  localRiver:loc("长江 · 黄州段",[114.797,30.398],eastCliff,"用现代河道作方位参照。","left"),
  upstreamRiver:loc("长江 · 武汉至黄州一带",[114.48,30.62],sitesStudy,"用现代河道作方位参照，上游通向蒲圻、乌林一带。","left"),
  battlefield:loc("蒲圻—乌林 · 赤壁战址一说",[113.620,29.884],sitesStudy,"建安十三年赤壁之战的常见地望之一，标示蒲圻（今湖北赤壁市）隔江望乌林的一带。另有异说。","left"),
};

const region = (place,name,coords,id,color) => ({place,name,coords,idleLabel:name,shape:{year:1100,id},color});
const realms = [
  region("song","北宋",[112.5,31.6],"Northern Song","#537465"),
  region("liao","辽",[117.45,42.6],"Liao Dynasty","#597d91"),
  region("xia","西夏",[105.1,39],"Western Xia","#947451"),
  region("dali","大理国",[101.5,25.9],"Kingdom of Dali","#82715a"),
];
const broad = [108.5,27.7,123.8,39.7];
const city = [114.75,30.32,115.00,30.56];
const upperRiver = [112.9,29.18,115.53,31.57];
const base = {
  map:"kaifeng",mapLayout:"huangzhou",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/song-huangzhou.svg",cellSize:96,columns:2,
    roles:["su-shi","ma-zhengqing"],caption:"宋代人物身份示意"},
};
const camera = (name,bounds,start,locatorOverview) => ({
  regionalCamera:{id:huangzhouId+"-"+name,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},principal:"song",region:bounds,references:realms,locatorOverview},
});
const local = (name,caption) => camera(name,city,[114.875,30.46,1.14],caption);
const pin = (cue,place,label,owner="song") => ({type:"city-control",cue,place,owner,label});
const river = (cue,close=true) => ({
  type:"river-feature",cue,place:close?"localRiver":"upstreamRiver",river:"Yangtze",
  bounds:close?[114.74,30.33,115.01,30.58]:[112.9,29.18,115.53,31.57],tone:"river",
});
const clear = cue => ({type:"focus-clear",cue});
const turn = (cue,view,guidance) => ({...callout(cue,guidance),view});
const go = (cue,path,direction,tone="envoy",traveler="party",until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4800});
const person = (cue,place,name,role,detail,slot="person",until) => ({
  ...character(cue,place,name,role,detail,until),slot,
});
const step = (cue,step,note) => ({type:"story-strip",cue,step,note});
const strip = (kind,title,steps) => ({
  kind,title,minWidth:214,topFirst:true,steps:steps.map(([name,symbol])=>({name,symbol})),
});
const work = (cue,mode,lines,note) => ({type:"huangzhou-work",cue,mode,lines,note});

const rainyHouse = "小屋如渔舟，濛濛水云里。";
const hearth = "空庖煮寒菜，破灶烧湿苇。";
const water = "山高月小，水落石出。";

export function huangzhouEpisode() {
  return episode(places,[
    {
      ...base,...camera("case",broad,[117.1,32.6,1.15],"湖州、开封与黄州"),
      phase:"opening",when:"1079—1080年 · 元丰二至三年",area:"湖州 → 开封 → 黄州",
      heading:"从湖州被押到开封，再从开封去黄州",
      opening:"接上王弗篇。先沿押送方向回到御史台，再换线去黄州，区分审案和贬居。",
      caption:"北宋疆域借1100年例辨方位 · 路线只示走向",
      sites:["huzhou","kaifeng","huangzhou"],
      spoken:[
        say("上篇，苏轼在密州写词悼念王弗。四年以后，他到湖州做知州。这回惹祸的文字，是到任时呈给皇帝的一封谢表，还有过去写过的诗。御史指这些字句是在讥讽朝政和新法。","context"),
        say("地图从湖州往西北走。苏轼被押到北宋都城开封，关进御史台审问。这就是乌台诗案。到了元丰二年岁末，朝廷把他贬为黄州团练副使。人得留在黄州，也不能签办公事。","action"),
        say("从开封往南，走到长江北岸，就是今天湖北黄冈一带。苏轼在一零八零年到黄州，先得想办法住下来。","resolution"),
      ],
      actions:[
        pin(null,"huzhou","湖州 · 知州任所"),
        focus("一封谢表","huzhou","letter","《湖州谢上表》","御史从谢表和诗文中摘取字句"),
        clear("从湖州往西北走"),
        go("从湖州往西北走",["huzhou","kaifeng"],"向西北 · 湖州押往开封","custody","escort","从开封往南"),
        turn("从湖州往西北走",[116.7,33.4,1.22],"由江南到北宋都城"),
        pin("关进御史台","kaifeng","开封 · 御史台","memory"),
        person("关进御史台","kaifeng","苏轼","su-shi","御史台受审","person","从开封往南"),
        focus("把他贬为黄州团练副使","kaifeng","tablet","责授黄州团练副使","本州安置，不得签办公事"),
        clear("从开封往南"),
        go("从开封往南",["kaifeng","huangzhou"],"向南 · 开封贬往黄州"),
        turn("从开封往南",[114.58,32.35,1.35],"沿地图向南 · 找到长江北岸"),
        pin("湖北黄冈一带","huangzhou","黄州 · 今湖北黄冈","memory"),
        person("到黄州","huangzhou","苏轼","su-shi","初到黄州"),
      ],sources:[history,memorial,caseRecord,chronology],
    },
    {
      ...base,...local("settle","黄州城与城南长江"),phase:"action",when:"1080年 · 到黄州第一年",
      area:"定惠院 → 临皋亭",
      heading:"先借住院中，再搬到江边",
      opening:"定惠院和临皋亭以约位说明城内、江边的关系。接着看苏轼在信中记下的日用开支。",
      caption:"住处为区域约位 · 移居线只示方向",
      sites:["huangzhou","dinghui","lingao"],
      storyStrip:strip("huangzhou-expenses","《答秦太虚书》里的开支",[
        ["四千五百钱","coin"],["分三十份","house"],["一天一百五十","coin"],
      ]),
      spoken:[
        say("先在黄州城里，苏轼借住定惠院。后来搬到临皋亭，那是在城南的长江边。图上标的是两处的大致位置。","context"),
        say("家口不少，俸禄又断了。苏轼在给秦太虚的信里说，他取出四千五百钱，分成三十份挂在屋梁上。每天早晨取一份，当日只用一百五十钱。","action"),
        say("一天用剩的钱，就放进一截大竹筒，留着招待客人。他靠这办法控制花销。再过一年，一位旧友替他到州里找到了可以耕种的地。","resolution"),
      ],
      actions:[
        pin(null,"huangzhou","黄州 · 长江北岸"),
        pin("借住定惠院","dinghui","定惠院 · 城内约位"),
        person("借住定惠院","dinghui","苏轼","su-shi","初寓定惠院"),
        river("城南的长江边"),
        pin("搬到临皋亭","lingao","临皋亭 · 江边约位"),
        go("搬到临皋亭",["dinghui","lingao"],"向城南 · 移居方向","envoy",null),
        person("那是在城南","lingao","苏轼","su-shi","移居临皋亭","person","给秦太虚的信"),
        step("取出四千五百钱",0,"取作一个月的日用"),
        step("分成三十份",1,"分份后挂在屋梁上"),
        step("只用一百五十钱",2,"每日一份，余钱留待客"),
      ],sources:[chronology,expenses,fields],
    },
    {
      ...base,...local("fields","黄州城东一带"),phase:"action",when:"1081年 · 到黄州第二年",
      area:"黄州城 → 东坡",
      heading:"马正卿到州里请地，苏轼亲手开荒",
      opening:"按《东坡八首》序逐步展示旧友请地、废营地的模样和躬耕。地图不画虚构田界。",
      caption:"东坡只标城东一带 · 田界未详",
      sites:["huangzhou","dongpo"],
      storyStrip:strip("huangzhou-fields","一片旧营地怎么变成田",[
        ["向州里请地","letter"],["荆棘瓦砾","clearing"],["亲手耕种","stalk"],
      ]),
      spoken:[
        say("这位旧友叫马正卿。苏轼在《东坡八首》的序里写，到黄州第二年，日子越来越紧。马正卿便向州里申请一片废弃的营地，让他自己种。","context"),
        say("从州城向东看，就是东坡一带。那片地有几十亩，长满荆棘，地里尽是瓦砾。赶上大旱，开荒格外费力。苏轼还是亲手耕种，把这片地写进八首诗里。","action"),
        say("先有朋友替他请来的荒地，后来才有了东坡上的屋子。","resolution"),
      ],
      actions:[
        pin(null,"huangzhou","黄州 · 州城"),
        person("旧友叫马正卿","huangzhou","马正卿","ma-zhengqing","替苏轼请地","friend","赶上大旱"),
        step("向州里申请",0,"马正卿替苏轼请废营地"),
        turn("从州城向东看",[114.897,30.454,1.3],"向城东 · 找到东坡一带"),
        go("从州城向东看",["huangzhou","dongpo"],"向城东 · 东坡方位","envoy",null),
        pin("就是东坡一带","dongpo","东坡 · 城东约位","memory"),
        step("长满荆棘",1,"废营地有数十亩，荆棘瓦砾遍地"),
        step("亲手耕种",2,"遇旱开荒，写下《东坡八首》"),
        person("亲手耕种","dongpo","苏轼","su-shi","在东坡躬耕"),
      ],sources:[fields,history],
    },
    {
      ...base,...local("snow-hall","东坡 · 雪堂"),phase:"action",when:"1082年 · 元丰五年春",
      area:"东坡 · 雪堂",
      heading:"在东坡筑雪堂，也把东坡用作自己的号",
      opening:"雪堂按文献作图符，位置只定位到东坡一带。",
      caption:"《雪堂记》· 雪堂图符示意",
      sites:["dongpo"],
      spoken:[
        say("一零八二年春，苏轼在东坡筑了一间雪堂。《雪堂记》说，雪堂盖成以后，他在四壁画雪。《宋史》也记下了他在这里自号东坡居士。","context"),
        say("后世叫他苏东坡，这两个字原来是黄州城东的一片地。也在这一年，他把雨中的日子写进两首寒食诗。","resolution"),
      ],
      actions:[
        pin(null,"dongpo","东坡 · 城东约位","memory"),
        focus("筑了一间雪堂","dongpo","house","雪堂","城东起屋 · 位置取东坡一带"),
        work("在四壁画雪","snow",["在东坡筑雪堂","在四壁画雪"],"据《雪堂记》· 房屋为示意"),
        person("自号东坡居士","dongpo","苏轼","su-shi","自号东坡居士"),
      ],sources:[snow,chronology,history,fields,cold],
    },
    {
      ...base,...local("cold-food","黄州 · 寒食诗写作地"),phase:"action",when:"1082年 · 寒食",
      area:"黄州 · 《寒食诗》",
      heading:"雨围着小屋，湿苇塞进破灶",
      opening:"诗的两句依旁白出现。另可打开苏轼手书书影，辨别作诗与书卷的时间。",
      caption:"诗作于1082年 · 手卷书写日期未定 · 小屋确址未详",
      sites:["huangzhou"],
      spoken:[
        say("这是苏轼到黄州后的第三个寒食节。他写江水涨起来，要漫进门里。雨里的小屋，在诗中像一条渔船。","context"),
        say(rainyHouse,"quote"),
        say("接下来，他写灶上的饭。","narration"),
        say(hearth,"quote"),
        say("破灶里烧的是湿芦苇，锅里煮的是寒菜。诗作于一零八二年，现存的手书是哪一年写的，没有定论。后来黄庭坚在卷后留下题跋。","memory"),
      ],
      actions:[
        pin(null,"huangzhou","黄州 · 作诗地，确址未详"),
        work(rainyHouse,"rain",["小屋如渔舟","濛濛水云里"],"诗中的比喻 · 小屋与雨为示意"),
        work(hearth,"hearth",["空庖煮寒菜","破灶烧湿苇"],"《寒食诗》· 写的是屋里的饭"),
        {...focus("现存的手书","huangzhou","book","《黄州寒食诗》手卷","藏本附有黄庭坚题跋"),beat:"huangzhou-cold-food-hand"},
      ],sources:[cold,coldDating],
    },
    {
      ...base,...local("cliff","黄州城西北的长江边"),phase:"action",when:"1082年 · 农历七月与十月",
      area:"黄州赤壁 · 前后《赤壁赋》",
      heading:"两次赤壁夜游，江水看上去变了",
      opening:"镜头留在黄州江边。两篇赋先后换出舟、水和岸的意象，泛舟线路未详。",
      caption:"据前后《赤壁赋》 · 泛舟位置与岸线场景为示意",
      sites:["cliff"],
      spoken:[
        say("还是一零八二年。沿黄州往城西北看，长江边有一处赤壁。农历七月，苏轼和客人在这里泛舟。前一篇《赤壁赋》里，吹着风，江水没有起波。","context"),
        say("农历十月，他又到了这一带。这一次，水退下去，石头露了出来。后一篇赋写道。","action"),
        say(water,"quote"),
        say("这是苏轼和客人在黄州见到的江岸。赋里还想到周瑜和曹操，但那场仗打在哪里，要另看一张图。","memory"),
      ],
      actions:[
        river("长江边有一处赤壁"),
        pin("有一处赤壁","cliff","黄州赤壁 · 城西北","song"),
        person("苏轼和客人","cliff","苏轼","su-shi","黄州泛舟","person","农历十月"),
        work("在这里泛舟","river",["农历七月 · 泛舟","清风徐来，水波不兴"],"《前赤壁赋》· 江景示意"),
        work(water,"rocks",["农历十月 · 再游","山高月小，水落石出"],"《后赤壁赋》· 江景示意"),
      ],sources:[firstFu,secondFu,eastCliff],
    },
    {
      ...base,...camera("two-cliffs",upperRiver,[114.24,30.21,1.23],"沿长江分辨两个赤壁"),
      phase:"aftermath",when:"208年战事 · 1082年写作",area:"蒲圻—乌林 ↔ 黄州",
      heading:"苏轼游的是黄州赤壁，三国战址另有考证",
      opening:"用两处标记对读文地和战址。虚线只表示相对方位，蒲圻—乌林是战址的常见说法之一。",
      caption:"两地对照 · 虚线为方位 · 三国战址仍有异说",
      sites:["cliff","battlefield"],
      spoken:[
        say("先看右边的黄州赤壁，今天在湖北黄冈。苏轼在这一带游览，写下前后两篇赋。他后来写信给范子丰，也说自己拿不准这里是不是周瑜破曹操的地方。","context"),
        say("再沿长江向西南看。建安十三年，周瑜等人在赤壁与曹军交战。今天谈到这场仗，常见的地望是上游的蒲圻和乌林一带，就在地图左边，也还有别的说法。","action"),
        say("两个标记，一个指黄州的写作地，一个指三国战址的一种说法。回到黄州，朋友替他请下的那片地，雨中的小屋，和几回到江边的经历，都有文字留了下来。","memory"),
      ],
      actions:[
        river(null,false),
        pin(null,"cliff","黄州赤壁 · 苏轼游地","song"),
        focus("他后来写信给范子丰","cliff","letter","苏轼在信中存疑","谈及黄州赤壁是否为周瑜破曹处"),
        clear("再沿长江向西南看"),
        turn("再沿长江向西南看",[114.2,30.22,1.14],"沿长江向西南 · 比较上下游"),
        {type:"bearing",cue:"蒲圻和乌林",paths:[["battlefield","cliff"]],
          direction:"上游 ↔ 下游 · 两处赤壁的方位",tone:"memory",approximate:true,compact:true,priorityLabel:true},
        pin("蒲圻和乌林","battlefield","蒲圻—乌林 · 战址一说","memory"),
        focus("三国战址的一种说法","battlefield","fort","208年赤壁之战","蒲圻—乌林为常见地望之一，另有异说"),
        clear("回到黄州"),
        work("回到黄州","works",["东坡 · 《东坡八首》","黄州赤壁 · 前后《赤壁赋》"],"黄州 · 书信与《寒食诗》也流传至今"),
      ],sources:[fan,firstFu,secondFu,battle,sitesStudy,eastCliff],
    },
  ],{eraLabel:"北宋 · 神宗",shortLabels:true});
}
