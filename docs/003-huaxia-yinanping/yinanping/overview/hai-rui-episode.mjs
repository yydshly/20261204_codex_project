import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {panTerritories} from "./pan-territories.mjs";

export const haiRuiId="emotion-exp-hai-rui";
export const haiRuiTitle="海瑞与《治安疏》";

const life=["《明史》卷二二六 · 海瑞传及何以尚附传","https://zh.wikisource.org/wiki/明史/卷226#海瑞"];
const memorial=["海瑞《治安疏》传本","https://zh.wikisource.org/zh-hans/治安疏"];
const emperors=["《明史》卷十八 · 世宗本纪","https://zh.wikisource.org/wiki/明史/卷18"];
const court=["故宫博物院 · 嘉靖皇帝和西苑","https://www.dpm.org.cn/court/lineage/226241.html?hl=%E5%98%89%E9%9D%96"];
const record=["《明世宗实录》卷五五五 · 海瑞上疏和刑案","https://www.shidianguji.com/book/LS0026/chapter/1k6tolbeujmsl"];
const palace=["北京市文物局 · 故宫旧址的方位和尺度","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362686/595826/2024091010560744979.pdf#page=8"];
const town=["千岛湖新闻网 · 淳安旧县城贺城","https://www.qdhnews.com.cn/content/content_9883776.html"];
const park=["海口日报 · 海瑞的琼山籍贯与海瑞文化公园","https://www.ycqfw.gov.cn/html/2023/tt_0301/28578.html"];
const tombMap=["Mapcarta · OpenStreetMap 海瑞墓园位置","https://mapcarta.com/W314062741"];
const qingkou=["淮安考古 · 清口枢纽遗址","https://www.zgjssw.gov.cn/yaowen/202407/t20240701_8350933.shtml"];
const next=["《明史》卷二一三 · 张居正传","https://zh.wikisource.org/wiki/明史/卷213#張居正"];

const loc=(name,coords,source,description,labelSide="right",precision="region")=>({
  ...place(name,coords,source,description,labelSide),precision,
});
const places={
  qingkou:loc("淮安清口 · 上一篇",[118.97,33.63],qingkou,"接潘季驯治河，此处起向北为叙事换场。","left"),
  beijing:loc("北京 · 明朝京师",[116.397,39.916],life,"海瑞在京师的户部任职。地图仅用京师代表奏疏、下狱与出狱的发生区域。","right","city"),
  palace:loc("宫城 · 紫禁城",[116.391,39.916],palace,"宫城在西苑以东。图上轮廓表示城墙附近的范围。","above","site"),
  xiyuan:loc("西苑 · 今北海、中南海一带",[116.383,39.917],court,"明代皇家禁苑，位于宫城西边。嘉靖后期常居此一带。图标西苑范围。","left"),
  qiongshan:loc("琼山 · 今海口府城一带",[110.355,19.995],park,"海瑞是琼山县人。点标旧府城区域，和海口的海瑞墓分开。","right","city"),
  nanping:loc("南平 · 今福建南平延平",[118.175,26.642],life,"曾任南平县学教谕。点取今延平旧城一带，不指县学旧址。","right","city"),
  chunan:loc("淳安 · 今千岛湖一带",[119.028,29.584],town,"海瑞曾任淳安知县。旧县城贺城在今千岛湖水下，点只取区域。","left"),
  nanjing:loc("南京 · 明南京旧城",[118.798,32.052],life,"海瑞晚年在南京任职，1587年卒于官。图标城内活动区。","left","city"),
  jiangnan:loc("应天巡抚辖区 · 太湖东部一带",[120.78,31.25],life,"用太湖东部区域定位吴淞、白茆相关河工，不存精确工程范围。","right"),
  tomb:loc("海瑞墓 · 今海口龙华区",[110.29144,20.00805],tombMap,"海瑞文化公园以墓园为核心，地点与琼山故里分开。","left","site"),
  ming1564:loc("明",[112.0,31.1],court,"参考1564—1578年明疆域样本，图示嘉靖末年的大范围。","left"),
};
const base={
  map:"ming-beijing",mapLayout:"hai-rui",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-beijing-defense.svg",cellSize:96,columns:3,
    roles:["official","commander","emperor"],caption:"按身份绘制的人物示意"},
};
const timelineContext={
  contextMap:{replaceTerritories:true,territories:panTerritories,principal:"ming1564",references:[
    {place:"ming1564",name:"明",idleLabel:"明",color:"#b5694d"},
  ]},initialTerritories:["ming1564"],
};
const lens=(name,bounds,start,compactStart,locatorOverview)=>({
  regionalCamera:{id:haiRuiId+"-"+name,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
  fullMapContext:timelineContext,
});
const capital=lens("capital",[116.295,39.835,116.49,40.003],[116.390,39.930,1.02],[116.390,39.934,.95],
  "明代京师 · 西苑和宫城");
const capitalNote="西苑按区域定位 · 递疏、御前和狱中场面为示意";
const pin=(cue,place,label,owner="hai-ming")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place="beijing")=>({type:"hai-rui-visual",cue,state,place,locate:false});
const palaceOutline={type:"landmark-outline",place:"palace",coordinates:[
  [116.3864,39.9118],[116.3952,39.9118],[116.3952,39.9204],[116.3864,39.9204],
]};
const route=(cue,path,direction,until)=>({
  ...arrow(cue,path,direction,"planned","party",until),compact:true,priorityLabel:true,travelMs:4500,
});

export function haiRuiEpisode(quote) {
  return episode(places,[
    {
      ...base,physical_map:false,...lens("handoff",[111,29.8,124,43],[118.17,35.1,1.02],[118.10,35.1,.90],
        "从淮安清口沿图往北到北京"),...timelineContext,
      phase:"opening",when:"1566年 · 明嘉靖末年",area:"淮安清口 / 北京京师",
      heading:"从清口往北，一份奏疏递到嘉靖面前",
      opening:"清口在南，京师在北。时间拨回嘉靖末年，落点在北京。",
      caption:"明疆域采用1564—1578年的样本 · 从清口往北是镜头转场",sites:["qingkou","beijing"],
      spoken:[
        say("上一回，地图从潘季驯治河的清口往北看。现在把时间拨回嘉靖末年，跟着地图移到北京。京师就是明朝的首都。这一篇，要从一份递给皇帝的奏疏说起。","context"),
        say("奏疏是官员写给皇帝的文书。这份后来叫《治安疏》。写它的是在户部管钱粮事务的海瑞。他出身的琼山，却在地图最南边的海南岛。","action"),
      ],
      actions:[
        pin(null,"qingkou","淮安清口 · 上一篇","hai-muted"),
        {...callout("移到北京","镜头向北 · 从清口到明朝京师"),view:[116.95,38.03,1.07]},
        pin("京师就是明朝的首都","beijing","北京 · 明朝京师"),
        visual("奏疏是官员写给皇帝","document"),
        character("钱粮事务的海瑞","beijing","海瑞","official","京师户部主事 · 《治安疏》作者","他出身的琼山"),
      ],
      sources:[life,memorial,qingkou],
    },
    {
      ...base,...lens("career",[106.2,16.3,126.0,43],[114.30,29.6,.94],[115.08,29.65,.88],
        "海南琼山、福建南平、浙江淳安和北京"),
      phase:"action",when:"上疏前 · 从县学到户部",area:"琼山 / 南平 / 淳安 / 北京",
      heading:"海南来的海瑞，先在地方做过官",
      opening:"按生平顺序点出琼山、南平、淳安与京师。线表示地理方向。",
      caption:"线路连接履历节点 · 不详处不绘驿路 · 淳安标旧县城区域",sites:["qiongshan","nanping","chunan","beijing"],
      spoken:[
        say("在海南岛北边找琼山，就是今天海口的府城一带。海瑞在那里长大。后来他中举，到福建南平的县学教书，又在浙江淳安做知县。图上的淳安标在千岛湖一带，明代的老县城如今在水下。","context"),
        say("《明史》讲了件淳安任上的事。总督胡宗宪的儿子路过，因不满意接待，把驿站的差役倒吊起来。海瑞替驿吏出头，把来人的钱收进官库，向总督报告。后来辗转任职，海瑞进京做了户部主事。","action"),
      ],
      actions:[
        pin("海南岛北边找琼山","qiongshan","琼山 · 今海口府城"),
        visual("海瑞在那里长大","home","qiongshan"),
        pin("到福建南平","nanping","南平 · 县学"),
        route("到福建南平",["qiongshan","nanping"],"向东北 · 到南平任教谕","又在浙江淳安"),
        visual("县学教书","teach","nanping"),
        pin("又在浙江淳安","chunan","淳安 · 县治约位"),
        route("又在浙江淳安",["nanping","chunan"],"向北 · 从南平到淳安","图上的淳安"),
        visual("做知县","county","chunan"),
        visual("把驿站的差役","relay","chunan"),
        visual("把来人的钱收进官库","report","chunan"),
        pin("海瑞进京","beijing","北京 · 户部任职"),
        route("海瑞进京",["chunan","beijing"],"历任之后北上 · 入京供职"),
      ],
      sources:[life,park,town],
    },
    {
      ...base,...capital,
      phase:"action",when:"嘉靖末年 · 京师",area:"北京 / 西苑",
      heading:"别人递贺表，海瑞递的是劝谏",
      opening:"西苑在宫城西边。把官员送来的贺表和海瑞准备的奏疏分开看。",
      caption:"西苑在宫城以西 · 紫禁城轮廓约示",sites:["beijing","xiyuan","palace"],
      spoken:[
        say("当时的皇帝朱厚熜，年号嘉靖，长期住在宫城以西的西苑。他设坛祈祷，求长生。地方大员报祥瑞，礼官写贺表。早先直言的杨最、杨爵都获了罪。海瑞却想把朝廷里少有人直说的事写出来。","context"),
        say("备棺这件事，出自《明史》所载内侍黄锦的话。黄锦说，海瑞料到触怒皇帝恐怕难免一死，先买了棺材，跟妻儿道别，准备留在朝中等着问罪。他还是把奏疏递了上去。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 海瑞任户部主事"),
        palaceOutline,
        pin("宫城以西的西苑","xiyuan","西苑 · 宫城以西","hai-court"),
        character("当时的皇帝朱厚熜","xiyuan","朱厚熜","emperor","嘉靖皇帝 · 常居西苑","早先直言"),
        visual("设坛祈祷","ritual","xiyuan"),
        visual("礼官写贺表","praise","xiyuan"),
        visual("杨最、杨爵都获了罪","risk"),
        character("内侍黄锦","xiyuan","黄锦","official","嘉靖身边的内侍 · 本传记述者","海瑞料到"),
        visual("先买了棺材","coffin"),
        visual("跟妻儿道别","farewell"),
        visual("把奏疏递了上去","submit"),
      ],
      sources:[life,court,memorial,palace],
    },
    {
      ...base,...capital,
      phase:"action",when:"嘉靖末年 · 读《治安疏》",area:"京师户部 / 西苑",
      heading:"奏疏里说了什么？先看三段",
      opening:"沿文意看三个段落。奏疏内容是海瑞自己的陈述和主张。",
      caption:"奏疏取传本文字 · 分段为讲解标示",sites:["beijing","xiyuan"],quote,
      spoken:[
        say("海瑞先说汉文帝。贾谊在汉文帝时也直言忧患。用这个例子，海瑞劝嘉靖别把直言当成冒犯。接着他问，皇帝一心求长生，大兴土木，耗的是什么钱？他写到赋役加重、贪官害民，还有水旱之下百姓难以为生。","context"),
        say("他说，大臣只说好话，小官怕得罪人，不敢把实情讲出来。他请嘉靖回到朝堂听政，让大臣讲出利弊，少花无用的钱，也整顿对百姓的赋税和差役。奏疏末尾，他写道。","action"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"xiyuan","西苑 · 奏疏递往御前","hai-court"),
        visual("海瑞先说汉文帝","example"),
        visual("一心求长生","spending"),
        visual("赋役加重","households"),
        visual("大臣只说好话","silence"),
        visual("回到朝堂听政","request"),
        {...visual(quote.text,"quote"),cueKind:"quote",text:quote.text},
      ],
      sources:[memorial,life],
    },
    {
      ...base,...capital,
      phase:"action",when:"奏疏送达后 · 嘉靖阅疏",area:"北京 / 西苑",
      heading:"奏疏被扔在地上，又被拿起来读",
      opening:"先看奏疏怎样被搁下与重读，再回到下狱的命令。",
      caption:capitalNote,sites:["xiyuan","beijing"],
      spoken:[
        say("《明史》记，嘉靖看了大怒，把奏疏扔在地上，催身边的人去抓海瑞，怕他跑掉。黄锦这才说起备棺和道别的事，告诉皇帝，这个人不会逃。嘉靖沉默了一阵，又把奏疏拿起来读。","context"),
        say("那份奏疏留在宫里，嘉靖翻看过多次。《明史》说，嘉靖还曾承认海瑞的话说得对，却说自己病久，难以处理政事。后来，他还是下令把海瑞关进诏狱，追问有没有人指使。","action"),
      ],
      actions:[
        pin(null,"xiyuan","西苑 · 御前","hai-court"),
        character("嘉靖看了大怒","xiyuan","朱厚熜","emperor","先怒斥，后重读奏疏","黄锦这才"),
        visual("把奏疏扔在地上","discard","xiyuan"),
        character("黄锦这才","xiyuan","黄锦","official","陈说海瑞备棺等候问罪","嘉靖沉默"),
        visual("这个人不会逃","testimony","xiyuan"),
        visual("又把奏疏拿起来读","reread","xiyuan"),
        visual("奏疏留在宫里","held","xiyuan"),
        visual("却说自己病久","response","xiyuan"),
        pin("关进诏狱","beijing","京师 · 海瑞下诏狱","hai-case"),
        visual("追问有没有人指使","order"),
      ],
      sources:[life,emperors,court,record],
    },
    {
      ...base,...capital,
      phase:"action",when:"嘉靖末年 · 下狱与拟罪",area:"京师 / 诏狱 / 刑部",
      heading:"一份奏疏，让两个人进了狱",
      opening:"刑部拟罪、御前是否批准，以及何以尚的请释，是三件事。",
      caption:"诏狱和刑部按京师标示 · 案件流转为示意",sites:["beijing","xiyuan"],
      spoken:[
        say("诏狱是奉皇帝命令关押审问的牢狱。海瑞的案子后来交给刑部，刑部拟了死罪，报给嘉靖。皇帝把案卷留在宫里，没有发下执行的命令。海瑞还得继续等。","context"),
        say("同在户部办事的何以尚，官职是司务。他揣测皇帝未必真想杀海瑞，就写奏疏请嘉靖放人。嘉靖发怒，下令打他、审问他。他也被关进诏狱，两人都没能马上出来。","action"),
      ],
      actions:[
        pin(null,"beijing","京师 · 诏狱与刑部","hai-case"),
        visual("奉皇帝命令关押","prison"),
        visual("刑部拟了死罪","sentence"),
        visual("没有发下执行","pending"),
        character("何以尚，官职是司务","beijing","何以尚","official","户部司务 · 上疏请释海瑞","他也被关进"),
        visual("写奏疏请嘉靖放人","plea"),
        visual("他也被关进诏狱","two"),
      ],
      sources:[life,emperors,record],
    },
    {
      ...base,...capital,
      phase:"resolution",when:"1566—1567年之交 · 从嘉靖到隆庆",area:"北京京师",
      heading:"嘉靖去世，海瑞与何以尚获释",
      opening:"看皇位更替后，狱中的海瑞如何听见这个消息，两人如何恢复自由。",
      caption:capitalNote,sites:["beijing","xiyuan"],
      spoken:[
        say("嘉靖去世的消息刚传出来，看守牢狱的官员给海瑞送来酒菜。按《明史》所记，海瑞起初以为是行刑前的一餐。听说去世的是皇帝，自己将要出狱，他悲恸大哭。","context"),
        say("接位的是明穆宗，年号隆庆。海瑞和何以尚都获释，海瑞先恢复原先的官职。几年前他在县里替驿吏出过头。如今出了狱，他还会回到地方做官。","resolution"),
      ],
      actions:[
        pin(null,"beijing","北京 · 狱中等待","hai-case"),
        visual("给海瑞送来酒菜","meal"),
        visual("听说去世的是皇帝","news"),
        visual("接位的是明穆宗","succession"),
        visual("海瑞和何以尚都获释","release"),
        pin("恢复原先的官职","beijing","北京 · 恢复原职"),
      ],
      sources:[life,emperors],
    },
    {
      ...base,...lens("later",[110.6,27.4,123.3,42.1],[117.6,34.75,1.03],[118.0,34.9,.92],
        "从京师到应天与南京"),
      phase:"resolution",when:"1569—1587年 · 应天与南京",area:"北京 / 应天辖区 / 南京",
      heading:"他到江南办河工，后来在南京任上去世",
      opening:"沿任职方向向南，依次看江南河工、田地争议和南京送葬。",
      caption:"线路连接任职节点 · 不指认河工的确切范围或送葬路线",sites:["beijing","jiangnan","nanjing"],
      spoken:[
        say("隆庆三年，海瑞巡抚应天一带。他请求疏通吴淞江、白茆河，让水有出路。又让大户退还兼并来的田地。有人受益，也有人借机诬告。海瑞离任时，《明史》记有人在路上哭送。","context"),
        say("万历十五年，他在南京任上去世。同僚王用汲进屋，只见粗布帷帐、破旧竹箱，便凑钱办丧事。史书说，当地百姓停市，灵柩从江上走，两岸还有穿白衣的人送行。","resolution"),
      ],
      actions:[
        pin(null,"beijing","北京 · 前一幕"),
        pin("海瑞巡抚应天一带","jiangnan","应天辖区 · 江南","hai-muted"),
        route("海瑞巡抚应天一带",["beijing","jiangnan"],"由京师向南 · 应天任职","疏通吴淞江"),
        visual("疏通吴淞江","rivers","jiangnan"),
        visual("大户退还兼并来的田地","fields","jiangnan"),
        pin("他在南京任上去世","nanjing","南京 · 海瑞卒官"),
        character("同僚王用汲","nanjing","王用汲","official","同僚 · 筹钱办丧事","当地百姓停市"),
        visual("粗布帷帐、破旧竹箱","belongings","nanjing"),
        visual("当地百姓停市","market","nanjing"),
        visual("两岸还有穿白衣的人","farewellRiver","nanjing"),
      ],
      sources:[life,park],
    },
    {
      ...base,map:"today",...lens("memory",[107.1,17.2,123.4,42],[115.2,29.3,1.04],[115.1,29.6,.92],
        "南京、海南海瑞墓与北京"),fullMapContext:null,
      phase:"aftermath",eraLabel:"今日寻迹",when:"今日 · 从南京回看海口",area:"南京 / 琼山 / 海口龙华",
      heading:"奏疏后来还有人读，海口还留着他的墓",
      opening:"琼山是故里，海瑞墓在海口龙华。传本的文字仍可以读到。",
      caption:"墓园按今地定位 · 琼山故里为府城区域",sites:["nanjing","qiongshan","tomb"],
      spoken:[
        say("今天到海南海口，琼山府城一带是他的故里。海瑞墓在海口龙华区，以墓园为中心建成了文化公园。那份曾被扔在地上的奏疏，也靠后来的传本留下来。","memory"),
        say("镜头再回北京。下一篇是张居正。这回，我们要看朝廷里有人怎样把整顿吏治和钱粮的办法推下去，又有哪些事在他身后变了。","memory"),
      ],
      actions:[
        pin(null,"nanjing","南京 · 上一幕","hai-muted"),
        pin("琼山府城一带","qiongshan","琼山 · 故里"),
        pin("海瑞墓在海口龙华区","tomb","海口龙华 · 海瑞墓","hai-muted"),
        visual("以墓园为中心","tomb","tomb"),
        visual("后来的传本留下来","survives","tomb"),
        {...callout("镜头再回北京","镜头向北 · 回到明朝朝廷"),view:[116.26,34.35,.88]},
        pin("下一篇是张居正","beijing","北京 · 下一篇","hai-muted"),
      ],
      relatedStories:[link("emotion-horizon-zhang-juzheng","张居正")],
      sources:[life,park,memorial,next],
    },
  ],{eraLabel:"明 · 嘉靖至万历",shortLabels:true});
}
