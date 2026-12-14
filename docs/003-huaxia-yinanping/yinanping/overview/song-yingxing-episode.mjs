import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const songYingxingId="emotion-sent-song-yingxing";
export const songYingxingTitle="宋应星与《天工开物》 · 把工序写进书里";

const preface=["宋应星《天工开物·自序》","https://zh.wikisource.org/zh-hans/天工開物/自序"];
const rice=["《天工开物·乃粒·稻》","https://zh.wikisource.org/zh-hans/天工開物/稻"];
const cotton=["《天工开物·乃服·布衣》","https://zh.wikisource.org/zh-hans/天工開物/布衣"];
const porcelain=["《天工开物·陶埏·白瓷》","https://zh.wikisource.org/zh-hans/天工開物/白瓷"];
const bnf=["法国国家图书馆 · 宋应星与《天工开物》","https://heritage.bnf.fr/france-chine/zh-hans/tiangongkaiwu"];
const editions=["中国国家图书馆 · 《天工开物》的版本与流传","https://www.nlc.cn/pcab/ztzl/csb/2021/202211/P020221130456490928784.pdf#page=1"];
const osaka=["日本国立国会图书馆 · 1771年大阪刊本","https://ndlsearch.ndl.go.jp/en/books/R100000002-I000011138564"];
const shai=["中国国家图书馆 · 江西省图书馆展出1929年涉园石印本","https://www.nlc.cn/pcab/xctg/bd/20240910_2641092.shtml"];
const fenyiHistory=["央视《走遍中国·分宜》· 旧城与江口水库","https://www.cntv.cn/program/zbzg/topic/geography/C15118/20051230/101700.shtml"];
const xu=["《徐霞客游记》四库全书本卷八上","https://zh.wikisource.org/wiki/徐霞客遊記_(四庫全書本)/卷08上"];
const lu=["《明史·卢象升传》","https://www.shidianguji.com/book/LS0024/chapter/LS0024_1419"];
const scan=["《中华再造善本》影印 · 崇祯十年自刻本","https://commons.wikimedia.org/wiki/File:ZHSY100082_天工開物_明宋應星著_明崇禎十年自刻本.pdf"];

const places={
  jizu:place("鸡足山 · 云南宾川",[100.378,25.958],xu,"上一篇在这里交代静闻安葬。","left"),
  fengxin:place("奉新 · 宋应星家乡",[115.400,28.688],bnf,"在南昌以西，标奉新县城一带。","left"),
  fenyi:place("分宜旧城 · 县学所在一带",[114.69,27.82],fenyiHistory,"今江口水库一带，县学旧址未精确定位。","left"),
  nanchang:place("南昌 · 1637年初刻",[115.895,28.67],bnf,"据法国国家图书馆版本说明，首版在南昌刊印。","right"),
  songjiang:place("松江 · 原书提及的织造地",[121.23,31.02],cotton,"书里提到松江织造。图示工序按《布衣》一篇整理。","left"),
  jingdezhen:place("饶郡浮梁 · 景德镇",[117.182,29.277],porcelain,"原书明记景德镇烧瓷，在鄱阳湖以东。","right"),
  osaka:place("大阪 · 1771年刊本",[135.50,34.69],osaka,"据日本国立国会图书馆书目；传入路线未详。","left"),
  library:place("江西省图书馆 · 南昌",[115.933,28.718],shai,"2024年晒书展出1929年涉园石印本，图上标南昌馆藏。","left"),
  julu:place("巨鹿一带 · 下一篇",[115.04,37.22],lu,"仅标今巨鹿一带，下一篇再讲贾庄战事。","right"),
  ming1636:place("明",[111,33],atlas,"明与清用1636年疆域年例定位。"),
  qing1636:place("清（原后金）",[125.0,43.1],atlas,"1636年，后金改国号为清。"),
  joseon1636:place("朝鲜",[127.7,38.05],atlas,"同时期相邻政权。"),
};
const historical=["ming1636","qing1636","joseon1636"];
const base={
  map:"qing-before",physical_map:true,mapLayout:"song-yingxing",prioritizeCityLabels:true,
  initialTerritories:historical,
  contextMap:{replaceTerritories:true,territories:lateMingTerritories,principal:"ming1636",
    references:historical.map((key,index)=>({place:key,name:places[key].name,idleLabel:places[key].name,color:["#b5694d","#866984","#6b8b83"][index]}))},
};
const modern={map:"today",initialTerritories:[],contextMap:{replaceTerritories:true,references:[]}};
const camera=(key,bounds,start,compactStart)=>({regionalCamera:{id:songYingxingId+"-"+key,bounds,start,compactStart}});
const jiangxi=camera("jiangxi",[112.8,26.0,119.2,31.4],[116.1,28.9,1.02],[116.3,29.2,.91]);
const southeast=camera("lower-yangtze",[112.4,25.8,125.5,35.0],[118.5,30.6,1.01],[118.5,30.65,.92]);
const print={
  atlas:"1636年疆域年例 · 明末江西",
  process:"工序据原书演示 · 田间和工坊无确址",
};
const mark=(cue,place,label,owner="sy-site")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place,props={})=>({type:"song-yingxing-visual",state,place,cue,locate:false,...props});
const heading=(cue,guidance,view)=>({...callout(cue,guidance),view});
const mapLink=(cue,points,label)=>({...arrow(cue,points,label,"planned","direction"),compact:true,directionOverall:true});

export function songYingxingEpisode(quote) {
  return episode(places,[
    {
      ...base,...camera("from-jizu",[97,21.6,121.8,36.2],[107.4,29.3,.96],[109,29.2,.9]),
      phase:"opening",heading:"从鸡足山转向江西，先找奉新和分宜",
      when:"晚明 · 崇祯年间",area:"云南鸡足山 / 江西奉新与分宜",
      opening:"镜头沿西南到江西。奉新标家乡，分宜旧城标宋应星任教之处。",
      caption:print.atlas,sites:["jizu","fengxin","fenyi"],
      spoken:[
        say("上一回，徐霞客把静闻安葬在云南鸡足山。现在从云南把镜头向东北移到江西。地图上，奉新在南昌以西。宋应星是奉新人。从奉新再往西南，到了分宜。","context"),
        say("明末，宋应星在分宜当教谕，就是在县学里教书的官。图上标的是江口水库一带的分宜旧城。他在分宜任内写成《天工开物》。这本书写的，是人怎样把田里的稻和手里的泥，变成一家人用得上的东西。","context"),
      ],
      actions:[
        mark("云南鸡足山","jizu","鸡足山 · 上一篇"),
        heading("向东北移到江西","云南 → 东北方向 → 江西 · 导览镜头",[110.8,28.6,1.26]),
        mark("奉新在南昌以西","nanchang","南昌 · 方位参照"),
        mark("奉新在南昌以西","fengxin","奉新 · 宋应星家乡"),
        mark("再往西南","fenyi","分宜旧城 · 江口水库一带"),
        heading("到了分宜","奉新在北，分宜旧城在西南",[115.42,28.8,2.05]),
        character("宋应星在分宜当教谕","fenyi","宋应星","scholar","分宜县学教谕", "江口水库一带"),
        visual("在分宜任内写成","writing","fenyi"),
      ],
      sources:[xu,bnf,fenyiHistory,preface,atlas],
    },
    {
      ...base,...jiangxi,phase:"action",heading:"吃精米、穿绣衣的人，有没有看过田和织机",
      when:"1637年 · 《天工开物》序",area:"分宜旧城 · 序文中的田和织机",
      caption:"把衣食放到书的最前面 · 据序文",quote,
      opening:"顺着序文里的精米和绣衣，看看种田和织布的人。",
      sites:["fenyi"],spoken:[
        say("宋应星在序里问，那些吃精米、穿绣衣的人，可曾看过种田的锄头、犁和织衣的机子？工匠知道怎么做，只靠嘴讲，许多细处就说不全，所以他把工序写下来，也画了图。"),
        say("全书先说粮食和衣服，把珠玉放在最后。他还特意对想考取功名的读书人说了一句话。"),
        ...(quote?[say(quote.text,"quote")]:[]),
      ],
      actions:[
        mark(null,"fenyi","分宜旧城 · 序文背景"),
        visual("吃精米、穿绣衣","daily","fenyi"),
        visual("种田的锄头、犁","makers","fenyi"),
        visual("把工序写下来","writing","fenyi"),
        visual("先说粮食和衣服","contents","fenyi"),
        ...(quote?[visual(quote.text,"preface","fenyi",{text:quote.text,cueKind:"quote",material:"tiangong-preface"})]:[]),
      ],
      sources:[preface,bnf,scan],
    },
    {
      ...base,...jiangxi,phase:"action",heading:"种稻，得先分出一小块田育秧",
      when:"明末 · 《乃粒》记载",area:"《天工开物·乃粒·稻》",
      caption:print.process,opening:"跟着稻种从草包进秧田，再看秧苗进大田。",
      sites:["fenyi"],spoken:[
        say("打开《乃粒》，先看一粒稻种。农人用稻秆或麦秆包住种谷，浸上几天。等它生出芽，再撒到秧田里。这时稻苗只长了一点，书里叫它秧。"),
        say("过些日子，农人把秧从苗床里拔起来，分栽到大田。原书还说，田里旱干了，或者水漫得太高，这时都插不了秧。书上没有记下画里的田在哪个村。"),
      ],
      actions:[
        visual("稻秆或麦秆包住种谷","soak","fenyi"),
        visual("等它生出芽","sprout","fenyi"),
        visual("撒到秧田里","nursery","fenyi"),
        visual("分栽到大田","transplant","fenyi",{material:"tiangong-rice"}),
        visual("田里旱干了","water","fenyi"),
      ],
      sources:[rice,bnf,scan],
    },
    {
      ...base,...southeast,phase:"action",heading:"一团棉如何变成布",
      when:"明末 · 《乃服》记载",area:"江西向东北 / 松江织造",
      caption:"松江见于原书 · 流程用《布衣》篇示意",
      opening:"从江西沿长江方向看向松江。跟着棉籽、棉条、线和布走一遍。",
      sites:["fenyi","songjiang"],spoken:[
        say("粮食说完，目光从江西移向长江下游。宋应星在《乃服》里提到松江织造。棉花收下来还裹着籽，先用书里叫赶车的工具，把棉籽和棉絮分开。"),
        say("再把棉弓悬起来，弹松结成团的棉絮，搓成小条。小条在纺车上牵出细线，线再上织机。织机把一根根长线拉齐，横线来回穿过，布才一排一排织出来。"),
      ],
      actions:[
        mark("长江下游","songjiang","松江 · 长江下游"),
        heading("宋应星在《乃服》里提到松江","地图向东北移到松江 · 接着看棉从籽到布",[120.3,31.25,1.24]),
        visual("赶车的工具","gin","songjiang",{material:"tiangong-cotton"}),
        visual("棉弓悬起来","bow","songjiang"),
        visual("纺车上牵出细线","spin","songjiang"),
        visual("横线来回穿过","weave","songjiang"),
      ],
      sources:[cotton,bnf,scan],
    },
    {
      ...base,...jiangxi,phase:"action",heading:"景德镇，一个泥团怎样变成瓷碗",
      when:"明末 · 《陶埏》记载",area:"鄱阳湖以东 / 浮梁景德镇",
      caption:"书中有景德镇 · 碗与工具按工序分解",
      opening:"从长江下游回到江西，看陶车、手指和修坯刀各做什么。",
      sites:["jingdezhen"],spoken:[
        say("接着回到江西，从鄱阳湖往东，找到浮梁的景德镇。宋应星写到，做碗的人用短竹棍拨动陶车。车盘一转，手指就按住泥团的中间，再把泥一圈一圈带起来，捏出碗壁。"),
        say("坯稍稍干了，再用刀修整。书里把上釉叫过锈，先让釉浆在碗里荡一圈，再从碗沿向外流。还没烧的杯碗要放进粗泥做的匣钵，带着这层护套进窑。"),
      ],
      actions:[
        mark("鄱阳湖往东","jingdezhen","浮梁景德镇 · 鄱阳湖以东"),
        visual("短竹棍拨动陶车","wheel","jingdezhen",{material:"tiangong-porcelain"}),
        visual("捏出碗壁","shape","jingdezhen"),
        visual("用刀修整","trim","jingdezhen"),
        visual("把上釉叫过锈","glaze","jingdezhen"),
        visual("粗泥做的匣钵","saggar","jingdezhen"),
        visual("这层护套进窑","kiln","jingdezhen"),
      ],
      sources:[porcelain,bnf,scan],
    },
    {
      ...base,...jiangxi,phase:"action",heading:"一册稿子，要有人出钱才能刻成书",
      when:"1637年 · 崇祯十年",area:"分宜 / 南昌",
      caption:"分宜是任教地 · 南昌是刊印地",
      opening:"先看宋应星在序里怎样谈手头的难处，再看首版怎样印出来。",
      sites:["fenyi","nanchang"],spoken:[
        say("写书的人也有难处。宋应星说，手头没有余钱买书，还想多找些人一起核对，也没能办到。朋友涂绍煃出钱相助，宋应星在序里写的是他的字，佰聚。"),
        say("一六三七年，这本书在南昌刊印。木版印下来的，除了字，还有农人插秧、有人弹棉、工匠制瓷的图。后来的读者翻到这些页，能沿着图弄明白工具放在哪里、手该怎样动。"),
      ],
      actions:[
        mark(null,"fenyi","分宜 · 任教"),
        visual("没有余钱买书","draft","fenyi"),
        character("朋友涂绍煃","fenyi","涂绍煃","scholar","字伯聚，序作佰聚；资助刻书","一六三七年"),
        visual("出钱相助","patron","fenyi"),
        mark("在南昌刊印","nanchang","南昌 · 初版"),
        visual("在南昌刊印","print","nanchang"),
        visual("还有农人插秧","plates","nanchang"),
      ],
      sources:[preface,bnf,editions,scan],
    },
    {
      ...base,...modern,...camera("versions",[108,20,145,44],[124.0,31,.98],[125.0,32,.88]),
      phase:"action",eraLabel:"从旧刻到重印",heading:"书传到日本，后来又有人据刊本重印",
      when:"1771年及民国",area:"南昌 / 日本大阪 / 巴黎馆藏",
      caption:"只连版本关系 · 早期传递路线不详",
      opening:"先找得到书的地点，再看哪一版传给了下一位读者。",
      sites:["nanchang","osaka"],spoken:[
        say("这本书后来传到日本。日本国立国会图书馆今天还藏着一部一七七一年在大阪刻印的本子。图上的虚线连的是两个版本地点，书当时坐哪条船去日本，并不清楚。","memory"),
        say("到了民国，藏书家陶湘据日本刊本再印。江西省图书馆收藏的一册，是一九二九年的涉园石印本。法国国家图书馆今天也收藏有早期刻本。几地留住的本子，又让人能接着读宋应星写下的工序。","memory"),
      ],
      actions:[
        mark("传到日本","nanchang","南昌 · 崇祯刊本"),
        mark("在大阪刻印","osaka","大阪 · 1771年刊本","sy-edition"),
        mapLink("在大阪刻印",["nanchang","osaka"],"南昌刊本 → 大阪刊本 · 版本关系"),
        visual("在大阪刻印","osaka","osaka"),
        visual("陶湘据日本刊本再印","reprint","nanchang"),
        visual("一九二九年的涉园石印本","library","nanchang"),
        visual("法国国家图书馆","paris","nanchang"),
      ],
      sources:[osaka,editions,bnf,shai],
    },
    {
      ...base,...modern,...camera("afterword",[108,23,123,40],[115.55,30.20,1.14],[115.7,30.4,1.05]),phase:"aftermath",heading:"今天还能翻到，那些做事的人仍在纸上",
      when:"2024年展出 / 回望明末",area:"江西省图书馆 · 接着向北看巨鹿",
      caption:"今馆藏地点 · 末尾切回晚明",
      opening:"一册书回到读者眼前。接着把时间拨回晚明，往北进入下一篇。",
      sites:["library"],relatedStories:[link("emotion-hero-lu-xiangsheng","卢象升 · 等不来的援军")],
      spoken:[
        say("二零二四年，江西省图书馆晒书，把所藏的涉园石印本拿给读者看。","resolution"),
        say("书里的许多工匠没留下名字，宋应星却记下了他们手上的动作。一根棉线是怎样拉出来的，一个泥碗又怎样送进了窑。","memory"),
        say("现在把书合上，把时间拨回晚明。从江西往北看，转到今天河北巨鹿一带。下一篇，那里还有一支军队在等援军。","context"),
      ],
      actions:[
        mark("江西省图书馆晒书","library","南昌 · 江西省图书馆","sy-edition"),
        visual("把所藏的涉园石印本","display","library"),
        visual("一根棉线是怎样拉出来的","hands","library"),
        visual("现在把书合上","close","library"),
        heading("从江西往北看","江西 → 北向河北巨鹿 · 下一篇",[115.4,32.4,.75]),
        mark("河北巨鹿一带","julu","巨鹿一带 · 下一篇"),
      ],
      sources:[shai,bnf,cotton,porcelain,lu],
    },
  ],{eraLabel:"明末 · 崇祯年间",shortLabels:true});
}
