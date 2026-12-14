import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const famineId = "civilian-republic-henan-famine-railway";
export const famineTitle = "河南饥荒与陇海铁路";

const langya = ["盐田档案与史志信息网 · 狼牙山五壮士","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735105.html"];
const henan = ["四川大学历史文化学院 · 江沛谈1942—1943年河南灾荒","https://historytourism.scu.edu.cn/info/1035/3098.htm"];
const drought = ["中国人民大学清史研究所 · 孙金玲《1942—1943年河南灾荒述论》","https://iqh.ruc.edu.cn/old/zgzhslt/zhsh_zh/28c14a90265641aea6bead546c258a3e.htm"];
const service = ["美国国务院历史文献 · 1942年11月河南灾情初报","https://history.state.gov/historicaldocuments/frus1942China/d200"];
const wheat = ["美国国务院历史文献 · 1943年4月使馆转报陕粮运豫","https://history.state.gov/historicaldocuments/frus1943China/d178"];
const flows = ["夏明方《抗战时期中国的灾荒与人口迁移》","https://www.krzzjn.com/uploadfile/2020/0505/20200505081420882.pdf#page=12"];
const routes = ["中国天气网 · 河南灾荒与陇海铁路运送灾民","https://www.weather.com.cn/zt/kpzt/1760015.shtml"];
const track = ["人民网 · 河南灾民为什么沿陇海线西去","https://culture.people.com.cn/n/2012/1212/c172318-19876744.html"];
const baoji = ["宝鸡渭滨区政协 · 宝鸡铁路八十载","https://www.sxwb.gov.cn/html/22/2017-07-26/content-1562.html"];
const relief = ["《洛阳师范学院学报》· 战争与饥荒，洛阳赈济与转运","https://m.krzzjn.com/show-360-9459.html"];
const oral = ["映象网 · 河南大饥荒逃荒路线与李德明等亲历者口述","https://www.hnr.cn/hnr/3g/3gyw/3gzt/1942hnjh/201212/t20121207_255740.html"];
const forman = ["美国数字公共图书馆 · 福尔曼拍摄的洛阳一带车头上的灾民","https://dp.la/item/d2a07fd06f4f05833570f8508c957be3"];
const white = ["《时代》· 白修德1978年回忆陇海沿线采访","https://content.time.com/time/subscriber/article/0,33009,946032-6,00.html"];
const charity = ["大河网 · 张钫之子回忆西安的河南难民救助","https://5g.dahe.cn/news/20180901368518"];
const opera = ["《中州学刊》· 河南灾荒期间的赈灾义演与兴豫学校","https://www.zzxk1979.cn/Uploads/PdfFile/2021-09-08/6138759c5be60.pdf#page=147"];
const press = ["新华社转刊 · 张高峰《豫灾实录》与灾区采访","https://www.xinhuanet.com/politics/2012-12/03/c_124035846.htm"];
const matian = ["《人民日报》· 左权与太行山区麻田","https://cpc.people.com.cn/n1/2025/0625/c443712-40508668.html"];

const places = {
  langya:place("狼牙山 · 河北易县",[115.16,39.14],langya,"接上狼牙山篇末。","right"),
  luoyang:place("洛阳 · 陇海铁路",[112.44,34.68],relief,"用洛阳城区标车站及赈济会办事处所在区域。","left"),
  zhengzhou:place("郑州 · 陇海线与平汉线",[113.65,34.75],track,"陇海线与平汉线交会处，作为河南中部地理参照。","left"),
  kaifeng:place("开封 · 日占区",[114.35,34.80],henan,"抗战时期的日占城市，仅标位置。","right"),
  yuxi:place("豫西 · 洛阳一带",[112.14,34.55],drought,"豫西灾区以区域表示。旱情与蝗灾程度各县有别。","left"),
  yudong:place("豫东 · 河南东部",[114.91,34.56],drought,"以一处区域标识提示豫东一些地方也有严重蝗灾，非灾区精确边界。","right"),
  sanmen:place("陕县一带 · 今三门峡",[111.19,34.77],track,"陇海铁路豫西段，中间节点约位。","right"),
  lingbao:place("灵宝 · 豫西",[110.88,34.54],oral,"李德明回忆经过灵宝时听见炮声。以县域标示，无确切车次。","left"),
  tongguan:place("潼关 · 秦豫交界",[110.25,34.56],track,"陇海铁路由豫西进陕西的关口，以潼关站附近一带约位。","right"),
  xian:place("西安 · 陕西关中",[108.96,34.27],oral,"李德明在这里下车找亲戚，没能给孩子找到医生。","right"),
  north:place("西安北关 · 难民落脚一带",[108.956,34.293],oral,"李德明回忆所说的北关，标城北区域，不指具体地窖。","left"),
  nanyuan:place("南院门 · 西安城内",[108.944,34.258],opera,"当地义演的所在街区，不标舞台门牌。","right"),
  baoji:place("宝鸡 · 陇海铁路西段",[107.15,34.37],baoji,"西去的落脚和转运地。陇海线在抗战前已通到宝鸡。","left"),
  chongqing:place("重庆 · 《大公报》刊发地",[106.55,29.56],press,"1943年2月1日刊出《豫灾实录》。连线只示传播关系。","left"),
  matian:place("麻田 · 当时的山西辽县",[113.510,36.788],matian,"下篇回到1942年5月太行山区。","right"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"henan-famine-"+id,bounds,start,compactStart},
});
const handoff = lens("handoff",[109.5,32,118.4,41],[113.43,36.28,1.04],[113.48,38,.63]);
const henanView = lens("henan",[110.8,32.62,116.12,36.34],[113.51,34.58,.94],[113.58,35.56,.72]);
const railway = lens("rail",[105.9,33.3,113.18,36.1],[109.79,34.64,.92],[109.78,35.72,.93]);
const luoView = lens("luoyang",[111.8,34.18,113.33,35.45],[112.42,34.71,1],[112.42,34.99,.82]);
const city = lens("city",[108.85,34.205,109.06,34.348],[108.952,34.275,.97],[108.949,34.296,.64]);
const grain = lens("relief",[105.7,28.7,114.4,36.55],[110.33,32.84,.94],[110.52,34.58,.65]);
const follow = lens("follow",[106,32.25,115,38.2],[110.2,34.9,.93],[110.2,36.7,.65]);
const rail = ["luoyang","sanmen","lingbao","tongguan","xian","baoji"];
const line = ids => [{part:"track",open:true,outline:ids.map(id=>places[id].coords)}];
const base = {
  map:"wartime-control",segment:0,mapLayout:"henan-famine",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{
    src:"assets/tour/portraits/republic-henan-famine.svg",cellSize:96,columns:8,
    roles:["parent","child","worker","reporter","aid","performer","relative","farmer"],
    caption:"人物为身份示意。铁路只连主要节点，个别车次和上下车点未详。",
  },
};
const pin = (cue,place,label,owner="place") => ({type:"city-control",cue,place,label,owner:"henan-"+owner});
const actor = (cue,place,name,role,detail,until) => ({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(126,55+name.length*14,55+detail.length*11),
});
const route = (cue,path,direction,tone,until,options={}) => ({
  ...arrow(cue,path,direction,"henan-"+tone,"rail",until),
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,travelMs:2200,channelClearance:13,...options,
});
const panel = (cue,state,place,properties={}) => ({
  type:"henan-famine-visual",cue,state,place,locate:false,panelHeight:144,...properties,
});
const position = (cue,view,compactView,guidance) => ({type:"guidance",cue,view,compactView,guidance});

export function famineEpisode() {
  return episode(places,[
    {
      ...base,...handoff,phase:"opening",when:"1942年",area:"河北易县 / 河南洛阳",
      heading:"从躲进山的人，讲到去车站的人",
      caption:"由河北易县转到河南洛阳 · 导览转场",sites:["langya","luoyang"],
      opening:"上一回，狼牙山的百姓为躲战火离开。现在往南，看看河南的百姓为什么在荒年也走出了家门。",
      spoken:[
        say("在河北易县，狼牙山里的百姓要躲战火。现在沿地图往南，时间走到一九四二年，来到河南洛阳。","context"),
        say("后来，有越来越多的人赶到这座城的火车站，他们想往西，去陕西找口吃的。先看看，家里的粮食为什么撑不住了。"),
      ],
      actions:[
        pin(null,"langya","狼牙山 · 上一篇","hub"),panel("狼牙山","mountain","langya"),
        position("沿地图往南",[113.25,36.2,1.12],[113.37,38.1,.74],"由河北易县转到河南洛阳。"),
        pin("河南洛阳","luoyang","洛阳 · 河南","hub"),panel("河南洛阳","turn","luoyang"),
        panel("火车站","station","luoyang"),
      ],
      sources:[langya,routes,flows],
    },
    {
      ...base,...henanView,phase:"action",when:"1942年春夏到秋收",area:"河南 / 黄河中下游",
      heading:"麦子没收上来，秋粮也没接上",
      caption:"旱、蝗按区域提示 · 各地受灾时间与程度不同",sites:["luoyang","yuxi","zhengzhou","yudong"],
      opening:"先看庄稼过了哪几道坎。上一季歉收，还可以盼下一季，直到两个收成都落了空。",
      spoken:[
        say("一九四二年，河南春夏少雨。该长穗的时候，麦苗缺水。许多地方的夏粮少收了，人们还指着秋天的庄稼填上这个缺口。"),
        say("可干旱接着来，秋粮也长不好。再看豫东等地，一些地方又闹蝗灾。庄稼受了旱，剩下的还遭虫吃。家里存粮一天天见底。"),
      ],
      actions:[
        pin(null,"luoyang","洛阳","hub"),pin(null,"zhengzhou","郑州"),
        pin("河南春夏","yuxi","豫西 · 旱情区域","dry"),panel("河南春夏","dry","yuxi"),
        panel("麦苗缺水","wheat","yuxi"),panel("指着秋天","autumn","yuxi"),
        pin("豫东","yudong","豫东等地 · 蝗灾","dry"),panel("又闹蝗灾","locust","yudong"),
        panel("存粮一天天","empty","zhengzhou"),
      ],
      sources:[drought,henan,service],
    },
    {
      ...base,...henanView,phase:"action",when:"1942年秋冬",area:"洛阳 / 郑州 / 开封",
      heading:"粮越少，战时的担子还在",
      caption:"标开封日占与豫西后方方向 · 不绘1942年控制区边界",sites:["luoyang","zhengzhou","kaifeng"],
      opening:"河南又在战时前线。把地图放回战局里，才看得懂为什么粮食紧缺，其他地方的粮也难运来。",
      spoken:[
        say("河南当时就在抗战前线。往东看，开封已被日军占领，许多交通线受阻。豫西还有国民政府的驻军，军粮要筹，地方征粮也还在进行。"),
        say("一九四二年十一月，美国驻华使馆转报了谢伟思走访后的观察。他提到收成差、实物税和军粮征用。赶在歉收的时候，家里能拿出来的粮更少了。"),
        say("灾区有赈济，也办过收容所和施粥。但粮食运不到、救济来得又慢的地方，很多人只好先离乡。"),
      ],
      actions:[
        pin(null,"luoyang","洛阳 · 向西有铁路","hub"),pin("开封已被","kaifeng","开封 · 日军占领","blocked"),
        panel("交通线受阻","traffic","kaifeng"),panel("军粮要筹","levy","luoyang"),
        panel("美国驻华使馆","firstfile","luoyang"),
        panel("家里能拿出来","strain","zhengzhou"),panel("收容所和施粥","porridge","luoyang"),
        panel("先离乡","leave","luoyang"),
      ],
      sources:[henan,drought,service,relief],
    },
    {
      ...base,...railway,phase:"action",when:"1942—1943年 · 西去",area:"洛阳 / 潼关 / 陕西关中",
      heading:"洛阳往西，过了潼关就是陕西",
      caption:"陇海铁路主要节点 · 连线为走向示意",sites:rail,
      cityPlan:line(rail),
      opening:"先沿铁路线走一遍。洛阳是许多人聚集的地方，潼关是进陕西的关口，西安和宝鸡有各自的去处。",
      spoken:[
        say("从洛阳车站往西，陇海铁路经过豫西，到了潼关就进入陕西。接着沿关中平原往西，到西安，还可以继续到宝鸡。"),
        say("当时，战事和封锁让往东、往北的许多路难走。西去的铁路还通，洛阳也设了办事处，组织把灾民往陕西转运。"),
      ],
      actions:[
        pin(null,"luoyang","洛阳","hub"),
        route("车站往西",rail,"灾民向西入陕","escape",null,{via:{tongguan:"潼关",xian:"到西安",baoji:"到宝鸡"}}),
        panel("陇海铁路","rail","luoyang"),pin("潼关","tongguan","潼关 · 入陕","hub"),panel("潼关","pass","tongguan"),
        pin("到西安","xian","西安","hub"),pin("到宝鸡","baoji","宝鸡 · 继续西行","hub"),
        panel("到宝鸡","baoji","baoji"),panel("难走","border","luoyang"),
        panel("办事处","register","luoyang"),
      ],
      sources:[routes,relief,track,baoji,flows],
    },
    {
      ...base,...luoView,phase:"action",when:"1942—1943年 · 洛阳一带",area:"洛阳 / 陇海铁路站旁",
      heading:"有车，也未必挤得上去",
      caption:"福尔曼铁路照片 · 约1943年，洛阳一带",sites:["luoyang"],
      opening:"把地图拉近到洛阳。灾民走到车站，还要过一道关，等到真正开往陕西的车。",
      spoken:[
        say("张高峰是《大公报》的记者。他到河南采访，看到车上挤满了男男女女，也记下了有人从车上摔下来。"),
        say("摄影记者福尔曼在洛阳一带拍到，连火车头上都挤着逃荒的人。白修德后来回忆，有人一群群在站旁等车，也有人沿着铁轨步行。"),
        say("照片留下了这些人在路上的样子。车头上挤着的人叫什么，后来到了哪一站，照片的编目并没写。"),
      ],
      actions:[
        pin(null,"luoyang","洛阳 · 车站一带","hub"),actor("张高峰","luoyang","张高峰","reporter","《大公报》记者","摄影记者"),
        panel("挤满了","crowd","luoyang"),panel("有人从车上","risk","luoyang"),
        actor("福尔曼","luoyang","福尔曼","reporter","拍摄陇海线灾民","白修德"),
        panel("火车头上","forman","luoyang",{material:"henan-luoyang-engine"}),actor("白修德后来","luoyang","白修德","reporter","同行采访的记者","照片留下"),panel("站旁等车","waiting","luoyang"),
        panel("铁轨步行","walking","luoyang"),panel("叫什么","unknown","luoyang",{material:"henan-luoyang-engine"}),
      ],
      sources:[press,forman,white],
    },
    {
      ...base,...railway,phase:"action",when:"荒年 · 据李德明回忆",area:"灵宝 / 潼关 / 西安",
      heading:"李德明抱着孩子，坐到了西安",
      caption:"灵宝与西安据口述 · 潼关为铁路经过地",sites:["lingbao","tongguan","xian"],
      cityPlan:line(rail),
      opening:"有一位逃荒的母亲留下了自己的名字。沿西去的铁路线，跟她走过豫西，再到西安。",
      spoken:[
        say("李德明记得，她抱着孩子，趴在西去的火车顶上。路上很冷，孩子又冻又饿。到河南灵宝附近，她听见了炮声。"),
        say("灵宝再往西，铁路线过潼关，就进了关中。到西安，她下了火车。那里有个先到的亲戚，她想托他给怀里发烧的孩子找个医生。"),
      ],
      actions:[
        pin(null,"luoyang","洛阳 · 铁路参照"),pin("河南灵宝","lingbao","灵宝 · 回忆所记","hub"),
        panel("抱着孩子","lap","lingbao"),panel("路上很冷","cold","lingbao"),
        actor("河南灵宝","lingbao","李德明","parent","带孩子西去","到西安"),
        panel("听见了炮声","lingbao","lingbao"),
        route("灵宝再往西",["lingbao","tongguan","xian"],"西行 · 过潼关","escape",null,{via:{tongguan:"过潼关",xian:"到西安"}}),
        pin("过潼关","tongguan","潼关 · 河南入陕西","hub"),panel("过潼关","cross","tongguan"),
        pin("到西安","xian","西安 · 下车","hub"),actor("下了火车","xian","李德明","parent","在西安找亲戚"),
        panel("下了火车","seek","xian"),panel("找个医生","doctor","xian"),
      ],
      sources:[oral,track,flows],
    },
    {
      ...base,...city,phase:"resolution",when:"到陕西以后 · 李德明回忆",area:"西安北关 / 宝鸡",
      heading:"到了西安，她还是没能救下孩子",
      caption:"落脚地点按城区或区域标示 · 口述未载车次",sites:["xian","north","baoji"],
      cityPlan:line(["xian","baoji"]),
      opening:"西安有人设收容和施粥，也有很多人挤在城外等。李德明记得自己落脚的地方在北关。",
      spoken:[
        say("李德明说，当时她进不了城，就在西安北关和其他难民一道先住下，挖了个地窖遮身。她没找到医生，怀里的孩子没能活下来。","resolution"),
        say("后来，她跟几个同乡又上了火车，继续往宝鸡走。她丈夫先前已经往宝鸡去了。","resolution"),
      ],
      actions:[
        pin(null,"xian","西安","hub"),panel("李德明说","xian","xian"),
        actor("李德明说","xian","李德明","parent","找地方落脚","又上了"),
        pin("西安北关","north","北关 · 难民落脚处","hub"),panel("西安北关","north","north"),
        panel("挖了个地窖","shelter","north"),panel("没找到医生","child","north"),
        position("跟几个同乡",[108.11,34.38,.078],[108.11,34.79,.051],"离开西安北关，向西去宝鸡。"),
        route("又上了火车",["xian","baoji"],"再向西 · 宝鸡","escape",null,{via:{baoji:"往宝鸡走"}}),
        panel("几个同乡","together","xian"),pin("往宝鸡走","baoji","宝鸡","hub"),panel("她丈夫","baojiNext","baoji"),
      ],
      sources:[oral,baoji,charity],
    },
    {
      ...base,...city,phase:"aftermath",when:"1942年起 · 陕西",area:"西安 / 宝鸡",
      heading:"有人领到一碗粥，有的孩子后来能上学",
      caption:"南院门以街区约位 · 义演筹款和灾民口述分别据各自材料",sites:["north","nanyuan","baoji"],
      opening:"进陕西之后，各家遭遇不同。西安有人施粥，也有人筹钱办学，接济已经离开家乡的孩子。",
      spoken:[
        say("西安的收容所也一度不够用了。有灾民领到粮、喝上粥，也有人只好往宝鸡等地方再走。","memory"),
        say("在西安，旅陕河南同乡会的会长叫张钫。他们要给逃到陕西的河南孩子办兴豫学校。豫剧演员常香玉在南院门义演，把演出所得用来筹办学校。","memory"),
        say("铁路把人送到了陕西，到站以后，吃饭、住下和上学，还得有人一件件帮着办。也有许多河南人，从此在宝鸡生活下来。","memory"),
      ],
      actions:[
        pin(null,"north","北关 · 西安"),panel("收容所","shelters","north"),panel("喝上粥","bowl","north"),
        panel("再走","onward","north"),actor("叫张钫","nanyuan","张钫","aid","旅陕河南同乡会","常香玉"),
        panel("兴豫学校","school","nanyuan"),pin("南院门","nanyuan","南院门 · 西安","hub"),
        actor("常香玉","nanyuan","常香玉","performer","豫剧演员","铁路把人"),
        panel("南院门义演","opera","nanyuan"),position("也有许多河南人",[108.12,34.38,.078],[108.12,34.76,.051],"回到关中全图，标出西安以西的宝鸡。"),
        pin("在宝鸡生活","baoji","宝鸡 · 落脚地","hub"),panel("在宝鸡生活","settle","baoji"),
      ],
      sources:[oral,charity,opera,baoji],
    },
    {
      ...base,...grain,phase:"aftermath",when:"1943年2月至4月",area:"重庆 / 陕西 / 河南洛阳",
      heading:"同一条铁路，又把赈粮往东运",
      caption:"西去的是灾民 · 东运的是赈粮",sites:["chongqing","xian","tongguan","luoyang"],
      cityPlan:line(["xian","tongguan","lingbao","sanmen","luoyang"]),
      opening:"前面的火车往西载人。到了次年春天，这条线上也有火车反过来，把陕西的粮食运进河南。",
      spoken:[
        say("一九四三年二月，重庆的《大公报》刊出张高峰的《豫灾实录》。他把在河南见到的灾情写出来，更多读者能看到这些人怎么过日子。","memory"),
        say("到了四月，美国驻华使馆公文转报中国报纸的消息，说陕西的小麦正在沿陇海线向东运进河南。消息还说，有几天铁路停了普通运输，专运救灾粮。","memory"),
        say("公文可以告诉我们粮从哪边来，却记不清每一家人最后领到多少。出去的人和运进来的粮，在同一条路上走的是两个方向。","memory"),
      ],
      actions:[
        pin("重庆","chongqing","重庆 · 刊发地","hub"),panel("豫灾实录","paper","chongqing"),
        actor("张高峰的","chongqing","张高峰","reporter","《豫灾实录》作者","到了四月"),
        pin("陕西的小麦","xian","陕西 · 赈粮东运","hub"),panel("美国驻华使馆","relief","xian"),
        route("沿陇海线向东",["xian","tongguan","lingbao","sanmen","luoyang"],"陕粮东运 · 入河南","relief",null,{via:{luoyang:"运进河南"}}),
        pin("运进河南","luoyang","河南 · 陕粮运入","hub"),panel("陕西的小麦","sacks","xian"),
        panel("专运救灾粮","grainTrain","luoyang"),panel("两个方向","twoway","luoyang"),
      ],
      sources:[press,wheat,henan,flows],
    },
    {
      ...base,...follow,phase:"aftermath",when:"回看1942年",area:"陕西宝鸡 / 山西辽县麻田",
      heading:"把视线从陇海线转回太行山",
      caption:"由关中转看太行山 · 导览转场",sites:["baoji","luoyang","matian"],
      opening:"西去的火车让一些家庭找到了落脚地。再往东看，战火烧到的太行山里，也有人仓促转移。",
      spoken:[
        say("再看宝鸡和洛阳。这段路有去的人、有留下的人，也有再也没能和家人一起到站的人。战时报纸和幸存者口述，让我们还记得他们。","memory"),
        say("下一篇，从陇海线回到太行山，把时间拨回一九四二年五月。去山西辽县麻田，看左权和八路军总部的人怎样转移。","transition"),
      ],
      actions:[
        pin(null,"baoji","宝鸡 · 落脚和转运","hub"),pin(null,"luoyang","洛阳 · 西行起点"),
        panel("一起到站","end","baoji"),
        position("下一篇",[112,35.23,1.06],[111.7,37.36,.78],"由陕西、河南转看太行山区。"),
        pin("辽县麻田","matian","麻田 · 山西辽县","hub"),panel("辽县麻田","next","matian"),
      ],
      sources:[oral,baoji,matian],relatedStories:[link("emotion-exp-zuo-quan","左权")],
    },
  ],{eraLabel:"民国 · 河南灾荒",shortLabels:true});
}
