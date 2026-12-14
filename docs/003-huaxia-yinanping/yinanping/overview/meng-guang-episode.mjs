import {callout,episode,focus,link,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const mengGuangId = "emotion-early-meng-guang-home";
export const mengGuangTitle = "孟光与梁鸿 · 那一盘饭之前";

const biography = ["《后汉书》卷八十三·梁鸿传","https://zh.wikisource.org/wiki/後漢書/卷83#梁鴻"];
const pinglingGeo = ["《咸阳市秦都区志》· 平陵县沿革","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923610537178923.pdf#page=45"];
const balingGeo = ["《西安市灞桥区志》· 霸陵县地望","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201405/P020240923622120867961.pdf#page=42"];
const writings = ["《陕西省志·著述志》· 梁鸿","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/szdylpdf/201404/P020240923621682037125.pdf#page=146"];
const wuGeo = ["中国历史地理信息系统·吴县","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_40405"];
const idiom = ["《成语典》· 举案齐眉的典源与书证","https://dict.idioms.moe.edu.tw/bookView.jsp?ID=92"];
const suzhou = ["苏州市方志馆·成语里的苏州：举案齐眉","https://dfzb.suzhou.gov.cn/dfzb/szdq/202211/05e3b930ff5844a78ffbf0b8a1bbb77c.shtml"];
const hongshan = ["无锡市新吴区文物保护点一览表·梁鸿墓、鸿隐堂","https://www.wnd.gov.cn/doc/2019/11/29/2719750.shtml"];
const folk = ["无锡市级非物质文化遗产代表性项目·梁孟传说","https://www.wuxi.gov.cn/doc/2025/02/18/2929923.shtml"];
const frontier = ["《后汉书》卷十九·耿恭传","https://zh.wikisource.org/wiki/後漢書/卷19"];
const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});

export const pingling = place("扶风平陵 · 今陕西咸阳一带",[108.65,34.34],pinglingGeo,"指东汉右扶风所辖平陵县所在一带。两人的旧居坐标未详。","left");
const places = {
  pingling,
  baling:place("霸陵山中 · 今西安东部山地一带",[109.15,34.30],balingGeo,"用霸陵县地望引导辨认山地。两人耕织的住处未详。","right"),
  luoyang:place("洛阳 · 东汉都城",[112.62,34.73],biography,"《梁鸿传》记路过京师作《五噫歌》。诗中的北芒为城北山地。","above"),
  qilu:place("齐鲁之间 · 今山东一带",[117.15,36.15],biography,"传记只写在齐鲁之间暂居，未注明哪一县。齐鲁在这里是旧地名。","left"),
  wuzhong:place("吴中 · 今苏州及周边",[120.620,31.303],wuGeo,"以吴县旧治附近指吴中地域。皋伯通宅、舂米处和安葬处在本传中都没有可定位的地址。","left"),
  hongshan:place("无锡鸿山 · 今日寻迹",[120.492,31.491],hongshan,"落点标鸿山街道一带。今有称梁鸿墓的文保点，此处是后世纪念地。","above"),
  hexi:place("河西走廊 · 今甘肃西部",[99.94,39.01],frontier,"下篇连接洛阳、河西和西域。这里用区域位置指方向。","above"),
  yumen:place("玉门关 · 敦煌西北一带",[93.86,40.35],frontier,"下篇故事中守军向东到达的入塞关口，落点为区域。","left"),
};

const backdrop = {map:"eastern-han-founded",mapLayout:"meng-guang-home"};
const guanzhong = [105.2,31.4,114.8,37.6];
const heartland = [102.2,26.0,127.5,43.2];
const eastern = [111.6,27.3,124.6,39.7];
const wuRegion = [117.1,29.5,123.9,33.8];
const camera = (id,bounds,start) => ({id:mengGuangId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,path,direction,tone,traveler,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,
  approximate:true,arrow:true,compact:true,travelMs:4000,
});
const sign = (cue,place,symbol,label,until) => ({type:"evidence",cue,place,symbol,label,until,pin:"below"});
const clear = cue => ({type:"focus-clear",cue});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const work = (cue,step,until) => ({type:"household-work",cue,place:"wuzhong",step,until});

const household = [
  {name:"孟光",event:"同县人，自择婚事",symbol:"resident"},
  {name:"梁鸿",event:"读过书，家境清贫",symbol:"book"},
];
const effects = [
  {name:"皋伯通",event:"从廊下移入家中",symbol:"house"},
  {name:"梁鸿",event:"有了处所，闭门著书",symbol:"book"},
];

export function mengGuangEpisode() {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("origins",guanzhong,[110.4,34.3,1]),
      heading:"从洛阳往西，认出这一家人的故乡",
      when:"东汉 · 关中旧乡，成婚年份未详",area:"东汉洛阳 → 关中扶风平陵",
      caption:"东汉疆域用37年例 · 叙事时间另标",sites:["luoyang","pingling"],
      opening:"从马援篇末的关中接过来。在扶风平陵，先认出两位同县人。",
      spoken:[
        say("马援家的申诉说完了。沿地图从都城洛阳往西，看渭河流过的关中。这里有东汉的扶风平陵，大致在今天陕西咸阳一带。孟光和梁鸿都是平陵人。","context"),
        say("《后汉书》说，梁鸿家贫，读过书，也曾替人做工。孟光挑选婚配的人，到三十岁还没嫁。父母问她想找怎样的人，她说想找像梁鸿这样的人。梁鸿听说后，向她家求婚。"),
        say("婚前，她准备了布衣、麻鞋和纺织用的器具。看她带的这些东西，就知道婚后的日子，还要靠自己动手。","question"),
      ],
      actions:[
        point("从都城洛阳往西","luoyang"),
        view("看渭河流过的关中","洛阳在东，扶风平陵在西面的关中。沿渭河方向找今咸阳一带。",[109.9,34.24,1.02]),
        point("孟光和梁鸿都是平陵人","pingling"),
        view("孟光和梁鸿都是平陵人","视线落到平陵所在一带。标古县，宅址未详。",[109.1,34.02,1.2]),
        chain("梁鸿家贫","pingling",household,1),
        chain("孟光挑选婚配的人","pingling",household,0),
        {type:"person-chain-clear",cue:"婚前，她准备了布衣"},
        sign("她准备了布衣","pingling","garment","婚前备下布衣、麻鞋和纺织用具"),
      ],
      sources:[biography,pinglingGeo],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("farming",[107.0,32.5,112.05,36.4],[109.28,34.0,1.04]),
      heading:"是孟光开口，两人才进了霸陵山中",
      when:"成婚以后 · 两人在霸陵耕织",area:"扶风平陵 → 霸陵山中",
      caption:"两地约位 · 山中住处未详",sites:["pingling","baling"],
      opening:"这一段从平陵往东走。到霸陵以后，地图指出夫妻共同维持生计的地方。",
      spoken:[
        say("婚后过了一阵，孟光先问梁鸿，从前说想进山生活，为什么现在没动静？梁鸿答应了。两人从关中平陵往东，进了今西安东部一带的霸陵山中。","context"),
        say("史书说他们以种地、纺织为业，闲时读诗书、弹琴。地和织具支撑起衣食。至于耕了哪一块田、织了多少布，传记里没留下这样的数目。","resolution"),
      ],
      actions:[
        point("孟光先问梁鸿","pingling"),
        focus("孟光先问梁鸿","pingling","resident","孟光 · 先提出进山","她问梁鸿怎么还没付诸行动","ink"),
        clear("两人从关中平陵往东"),
        route("两人从关中平陵往东",["pingling","baling"],"两人进山 · 向东","envoy","party"),
        view("进了今西安东部一带","沿关中向东看霸陵山中。虚线指方向，住处与经行道路未详。",[109.15,34.05,1.12]),
        point("进了今西安东部一带","baling"),
        sign("种地、纺织为业","baling","loom","在霸陵以耕织为生","至于耕了哪一块田"),
        focus("闲时读诗书、弹琴","baling","stalk","两人靠种地和纺织过日子","有闲时读诗书、弹琴，史书未记田地确址","memory"),
      ],
      sources:[biography,balingGeo,writings],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("capital",heartland,[111.05,34.42,1.18]),
      heading:"梁鸿路过洛阳，写下《五噫歌》",
      when:"汉章帝在位时 · 作歌的具体年份未详",area:"霸陵一带 → 东汉洛阳 → 齐鲁之间",
      caption:"虚线仅连史书所记地点 · 迁居年份未详",sites:["baling","luoyang","qilu"],
      opening:"线先跟梁鸿到都城，再换成携家迁居的标识。两段出行的原因分别讲。",
      spoken:[
        say("后来梁鸿向东出关，路过东汉都城洛阳，写下《五噫歌》。歌里写他登上城北的北邙山，望见皇都。一边是宫殿高，一边是人的劳苦。每一句末尾，都叹一声。","context"),
        say("《后汉书》说，汉章帝听见这首歌，觉得不妥，想找梁鸿，却没找到。梁鸿改了姓名，带着孟光和孩子迁到齐鲁之间，也就是今天山东一带。书里没说他们住在哪一县。","resolution"),
      ],
      actions:[
        route("梁鸿向东出关",["baling","luoyang"],"梁鸿 · 向东到洛阳","envoy","person","汉章帝听见"),
        point("路过东汉都城洛阳","luoyang"),
        view("路过东汉都城洛阳","把视线从关中移到洛阳。山上的位置按城北区域理解。",[112.05,34.35,1.21]),
        focus("写下《五噫歌》","luoyang","pen","梁鸿 · 在洛阳作《五噫歌》","用宫室与民众劳苦对照，章帝听说后求访","ink"),
        clear("梁鸿改了姓名"),
        route("梁鸿改了姓名",["luoyang","qilu"],"一家迁居 · 向东到齐鲁","withdraw","family"),
        point("迁到齐鲁之间","qilu"),
        view("迁到齐鲁之间","洛阳以东是齐鲁，大致为今山东一带。搬家的具体日期与所经道路未详。",[114.8,35.6,1.17]),
        focus("今天山东一带","qilu","house","齐鲁之间 · 一家暂居","齐鲁在这里是旧地名，东汉时不是两个诸侯国","geography"),
      ],
      sources:[biography,writings,pinglingGeo],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("migration",eastern,[118.6,35.36,1.05]),
      heading:"离开齐鲁往东南，吴中有人收留",
      when:"居齐鲁以后 · 一家迁往吴中",area:"齐鲁之间 → 吴中 · 太湖东侧",
      caption:"去向示意 · 水陆分段未详",sites:["qilu","wuzhong"],
      opening:"从山东方向向东南移动，在太湖东侧找到吴中。",
      spoken:[
        say("在齐鲁住了些时候，他们又往东南，去了吴中。地图从山东一带向南移，看到长江下游和太湖。吴中就在太湖东侧，今天的苏州及周边。","context"),
        say("梁鸿的诗写到途中曾舍车登船。哪一站换的船，走的是哪条水道，史书没说清。到吴中后，当地一位叫皋伯通的人让他们住下来。传记说，他们起初住的是屋檐下的廊房。","resolution"),
      ],
      actions:[
        point("在齐鲁住了些时候","qilu"),
        route("他们又往东南",["qilu","wuzhong"],"转往吴中 · 向东南","envoy","family"),
        view("他们又往东南","从齐鲁往东南，跨到长江下游太湖所在区域。图线只连去向。",[118.57,33.98,1.06]),
        point("吴中就在太湖东侧","wuzhong"),
        view("吴中就在太湖东侧","用太湖和今苏州辨认吴中。到吴的确切路线与住所未详。",[120.30,31.8,1.1]),
        sign("曾舍车登船","wuzhong","boat","诗里有登船 · 换船处未详","当地一位叫皋伯通"),
        focus("叫皋伯通的人让他们住下来","wuzhong","house","皋伯通 · 给一家人暂住处","当地大户。史传说夫妻起初住在廊下","memory"),
      ],
      sources:[biography,wuGeo,suzhou],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("daily-work",wuRegion,[120.30,31.36,1.03]),
      heading:"举起那盘饭以前，一人舂米，一人备饭",
      when:"在吴期间 · 廊下借住、做工谋生",area:"吴中 · 今苏州一带",
      caption:"生活动作示意 · 廊房位置未详",sites:["wuzhong"],
      opening:"地图停在吴中。用两个动作解释舂米和木食盘，接着看皋伯通怎样帮忙。",
      spoken:[
        say("住在别人屋下，得想办法维持生计。梁鸿受雇给人舂米，就是拿木杵在石臼里捣谷，把外壳舂掉。做完活回来，孟光给他备好饭。","context"),
        say("史书说，孟光端着盛饭菜的木盘，把它举到和眉毛齐平。这里的案，就是端饭的木盘。这就是后来人说的举案齐眉。"),
        say("皋伯通看到孟光端饭的样子，由此对梁鸿另眼相看，给一家人换了住处，让他们住进自己家。梁鸿这才有个地方可以闭门写书。史书没记下孟光自己怎样讲这段日子。","resolution"),
      ],
      actions:[
        point("住在别人屋下","wuzhong"),
        work("梁鸿受雇给人舂米","pounding","做完活回来"),
        callout("梁鸿受雇给人舂米","杵上下捣，石臼装着谷物。梁鸿靠这项工作谋生。"),
        work("把它举到和眉毛齐平","serving","皋伯通看到"),
        callout("把它举到和眉毛齐平","案是盛饭菜的木托盘。动画示意孟光把它举到眉毛的高度。"),
        chain("给一家人换了住处","wuzhong",effects,0),
        chain("闭门写书","wuzhong",effects,1),
        callout("史书没记下孟光自己","这一段由《梁鸿传》保存。已记劳动和照应，未留下孟光自己的讲述。"),
      ],
      sources:[biography,idiom,suzhou],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("return",heartland,[118.4,32.9,1.16]),
      heading:"梁鸿葬在吴地，孟光带着孩子回扶风",
      when:"梁鸿病重以后 · 归葬与归乡",area:"吴中 → 关中扶风",
      caption:"墓地按吴中概示 · 返乡线只指去向",sites:["wuzhong","pingling"],
      opening:"同一个地方先留住梁鸿。地图上回关中的，是安葬之后的孟光和孩子。",
      spoken:[
        say("后来梁鸿病重，托皋伯通一件事。他不想让孩子把灵柩带回原籍，希望就地安葬。梁鸿去世，皋伯通等人在吴地找了葬地。传记说，葬在古人要离的墓旁。","context"),
        say("葬完以后，孟光和孩子向西回到扶风。来吴地时是一家同行，这一回走的是母亲和孩子。史书在这里停了笔，孟光归乡后怎么过日子，没有再写下去。","resolution"),
      ],
      actions:[
        point("后来梁鸿病重","wuzhong"),
        focus("不想让孩子把灵柩带回原籍","wuzhong","letter","梁鸿 · 嘱托就地安葬","家人不必携灵柩远回关中","memory"),
        focus("皋伯通等人在吴地找了葬地","wuzhong","stele","梁鸿 · 葬在吴地","传记称靠近要离墓。图只标吴中区域","memory"),
        clear("孟光和孩子向西回到扶风"),
        route("孟光和孩子向西回到扶风",["wuzhong","pingling"],"孟光与孩子 · 向西回扶风","withdraw","guardian-child"),
        view("孟光和孩子向西回到扶风","从吴中向西回到关中。跟着母亲和孩子，路线只标去向。",[113.55,33.3,1.08]),
        point("向西回到扶风","pingling"),
        focus("孟光归乡后怎么过日子","pingling","resident","孟光和孩子 · 回到扶风","这是传记最后交代的去向","memory"),
      ],
      sources:[biography,suzhou,pinglingGeo],
    },
    {
      ...backdrop,map:"today",phase:"aftermath",regionalCamera:camera("memory",wuRegion,[120.55,31.38,1]),
      heading:"成语留了下来，无锡还传梁孟的故事",
      when:"后世成语 · 今天的寻迹地点",area:"太湖以东 · 苏州与无锡鸿山",
      caption:"今日地图 · 鸿山标后世纪念地点",sites:["wuzhong","hongshan"],
      opening:"区分后来流传的成语、地方纪念点和传记里无法精确定位的行动。",
      spoken:[
        say("后来人用举案齐眉说夫妻互相敬重。读回《后汉书》，会看到这件事发生在两人迁居、借住的时候。有人工作回来，有人备好饭，也有人肯给他们一个住处。","memory"),
        say("今天在太湖附近，苏州地方志记着这个典故。无锡把梁孟传说列入市级非遗。无锡鸿山一带还有称梁鸿墓的文保点，地图把这一带作为今天的寻迹地点。","resolution"),
      ],
      actions:[
        point("后来人用举案齐眉","wuzhong"),
        focus("后来人用举案齐眉","wuzhong","book","举案齐眉 · 后世用来讲夫妻相敬","原传同时记下做工、借住与端饭","memory"),
        clear("无锡鸿山"),
        point("无锡鸿山","hongshan"),
        view("无锡鸿山","从苏州一带转到无锡鸿山。落点标鸿山街道，文保点与故事现场分开。",[120.45,31.51,1.13]),
        focus("称梁鸿墓的文保点","hongshan","stele","无锡鸿山 · 梁鸿墓与梁孟传说","用作今日寻迹。古代住所和葬地确址未详","memory"),
      ],
      sources:[biography,idiom,suzhou,hongshan,folk],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("next",[83,24.5,128.5,51],[115.6,31.9,1.08]),
      heading:"从吴中回到东汉全图，再看西域",
      when:"回到公元75年前后 · 接耿恭、范羌",area:"吴中 → 洛阳 → 河西走廊",
      caption:"跨篇移镜 · 东汉疆域用37年例",sites:["wuzhong","luoyang","hexi","yumen"],
      opening:"从吴地拉远，经洛阳往西找河西和玉门关。地图上的移动是进入下一个故事。",
      spoken:[
        say("孟光一家已经回到扶风，端过的那盘饭却被史书和后来的成语记了下来。现在回到东汉地图，从吴中拉远，找都城洛阳，再往西找到河西走廊。","memory"),
        say("前面讲过往北出塞的苏武。接下来把时间拨到公元七十五年前后，往河西以西看。守将耿恭的士卒被困在西域，军吏范羌又怎么把活着的人接到玉门关？","question"),
      ],
      actions:[
        point("从吴中拉远","wuzhong"),
        view("从吴中拉远","从吴中拉回东汉全图。镜头经洛阳向西看河西走廊。",[108.4,36.0,1]),
        point("找都城洛阳","luoyang"),
        point("再往西找到河西走廊","hexi"),
        view("往河西以西看","从洛阳望向河西与玉门关。这里是故事过渡，人物没有从吴地去西域。",[101.0,38.45,1.06]),
        point("接到玉门关","yumen"),
        focus("接到玉门关","yumen","fort","下一篇 · 耿恭与范羌","从东汉西域驻地讲起，最后看谁到了玉门关","ink"),
      ],
      relatedStories:[link("emotion-exp-geng-gong","耿恭与范羌 · 十三人到玉门关")],
      sources:[biography,frontier],
    },
  ],{eraLabel:"东汉",shortLabels:true});
}
