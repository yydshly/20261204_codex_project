import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const chongzhenId="emotion-sent-chongzhen";
export const chongzhenTitle="崇祯 · 北京城外的援军没到";

const annals=["《明史》卷二十四 · 崇祯十六、十七年","https://zh.wikisource.org/zh-hans/明史/卷24#崇祯十七年"];
const shun=["《明史》卷三〇九 · 李自成传","https://zh.wikisource.org/wiki/明史/卷309#李自成"];
const events=["谷应泰《明史纪事本末》卷七十九 · 甲申之变","https://zh.wikisource.org/zh-hans/明史紀事本末/卷79"];
const biography=["故宫博物院 · 崇祯皇帝","https://www.dpm.org.cn/court/lineage/226246.html"];
const burial=["北京市文物局 · 思陵和王承恩墓保护范围","https://wwj.beijing.gov.cn/bjww/362771/362782/dsphdwbdwdbhfwjjkdd/548384/index.html"];
const walls=["北京市文物局刊《明清北京城垣和城门（续）》","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10861804/2020090816551232929.pdf#page=57"];
const nanming=["故宫博物院 · 南明弘光政权及其覆灭","https://www.dpm.org.cn/court/event/159031.html"];
const qing=["故宫博物院 · 清廷迁都北京","https://www.dpm.org.cn/court/event/159873.html"];
const atlas=["Cliopatria · 明、清与朝鲜疆域年例（CC BY 4.0）","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];

const places={
  beijing:place("北京 · 明朝京师",[116.397,39.912],annals,"与吴有性篇末使用同一京师坐标。这里只标京师，进城后另说明内外城。","right"),
  shenyang:place("盛京 · 今沈阳",[123.454,41.795],qing,"清的政治中心，在山海关外。","left"),
  xian:place("西安 · 大顺建政",[108.94,34.26],shun,"李自成攻取西安，次年在这里称王，建号大顺。","left"),
  luoyang:place("河南 · 洛阳参照",[112.45,34.62],annals,"仅标河南的地理参照。明史在崇祯十三年记载河南饥民加入李自成队伍。","right"),
  tongguan:place("潼关 · 西安东面",[110.29,34.61],annals,"孙传庭退守潼关，李自成攻克。关口取明清旧城所在一带。","right"),
  taiyuan:place("太原 · 山西省城",[112.55,37.87],shun,"大顺军渡黄河后攻取太原。","right"),
  ningwu:place("宁武关 · 今山西宁武",[112.304,39.001],annals,"周遇吉由代州退到宁武继续守城，城破战死。","left"),
  datong:place("大同",[113.30,40.08],annals,"李自成所部至大同，总兵降。","left"),
  xuanfu:place("宣府 · 今河北宣化",[115.045,40.61],annals,"指宣府镇城所在一带，大顺军由此继续东进。","right"),
  juyong:place("居庸关 · 京师西北",[116.069,40.288],annals,"唐通与监军杜之秩在此投降，京师西北屏障失守。","left"),
  changping:place("昌平 · 今北京市昌平区",[116.23,40.22],annals,"大顺军进入居庸关后攻取昌平，图点为昌平旧州城一带。","right"),
  shanhai:place("山海关 · 京师东北",[119.755,40.013],events,"吴三桂入关受召的节点之一。城破前未能入京，史书对沿途日期记法有差别。","right"),
  ningyuan:place("宁远 · 今辽宁兴城",[120.7075,40.6208],events,"吴三桂奉命撤宁远回援。图上用旧城约位。","right"),
  nanjing:place("南京 · 议迁与弘光建政",[118.80,32.05],nanming,"议迁时只标拟赴之地，年内福王在南京建立弘光朝廷。","right"),
  yangzhou:place("扬州 · 南京东北、长江以北",[119.42,32.39],nanming,"清代篇开端，史可法在扬州督守。","right"),
  xizhimen:place("西直门 · 内城西侧",[116.355,39.941],walls,"据谷应泰书，曾开门接纳城外避难者。","left"),
  guangan:place("彰义门 · 今广安门一带",[116.347,39.891],walls,"明代京师外城西门。城破各书记法有别，这里只对照内外城位置。","left"),
  palace:place("紫禁城 · 今故宫",[116.397,39.917],walls,"在内城内。用宫城约位，不标宫中人物的逐步路线。","right"),
  jingshan:place("万岁山 · 今景山",[116.396,39.925],biography,"在紫禁城以北，明代俗称煤山。","right"),
  siling:place("思陵 · 昌平明十三陵西南部",[116.193,40.249],burial,"陵区约位，帝后葬在此处。王承恩墓另在同一陵区。","left"),
  ming1636:place("明",[115.2,34.2],atlas,"朱由检在北京。关内底色取1636年例，仅供理解前情。","left"),
  qing1636:place("清（原后金）",[124.4,42.45],atlas,"政治中心在盛京，早期底色取1636年例。","right"),
  joseon1636:place("朝鲜",[127.7,37.95],atlas,"同时期相邻政权，只在视野覆盖朝鲜半岛时标示。","right"),
};
const ids=["ming1636","qing1636","joseon1636"];
const backdrop={
  initialTerritories:ids,
  contextMap:{replaceTerritories:true,territories:lateMingTerritories,principal:"ming1636",
    references:ids.map((key,index)=>({place:key,name:places[key].name,idleLabel:places[key].name,color:["#b5694d","#476b6c","#77866d"][index]}))},
};
const base={map:"qing-entry",segment:0,physical_map:true,mapLayout:"chongzhen",prioritizeCityLabels:true,...backdrop,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"}};
const camera=(key,bounds,start,compactStart)=>({regionalCamera:{id:chongzhenId+"-"+key,bounds,start,compactStart}});
const wide=camera("wide",[105,28,130.5,46],[116.5,36.93,1.02],[116.4,37.55,.90]);
const west=camera("west",[106.4,33.5,118.2,42.4],[112.35,38,1.03],[112.6,38.16,.92]);
const approaches=camera("approaches",[112.3,37.2,122.65,42.55],[117.05,39.9,1.04],[117.03,39.98,.89]);
const local=(key,bounds,start,compactStart)=>({...camera(key,bounds,start,compactStart),initialTerritories:[],
  contextMap:{replaceTerritories:true,references:[]},fullMapContext:backdrop});
const city={
  ...local("city",[116.245,39.845,116.547,40.00],[116.394,39.917,1.02],[116.397,39.927,.94]),
  // Based on the historic gate locations described in the city-wall study; simplified for orientation.
  cityPlan:[
    {part:"outer",outline:[[116.355,39.9005],[116.342,39.896],[116.342,39.878],[116.351,39.873],[116.446,39.873],[116.453,39.879],[116.453,39.893],[116.433,39.901]]},
    {part:"inner",outline:[[116.355,39.9005],[116.355,39.930],[116.3545,39.947],[116.361,39.950],[116.433,39.950],[116.433,39.901],[116.397,39.8995]]},
    {part:"palace",outline:[[116.390,39.912],[116.391,39.924],[116.402,39.924],[116.403,39.912]]},
  ],
};
const final=camera("transition",[109.1,27.6,125.4,43.6],[118.5,35.78,1.03],[118.49,36.28,.91]);
const mark=(cue,place,label,owner="ming")=>({type:"city-control",cue,place,label,owner});
const guide=(cue,text,view)=>({...callout(cue,text),...(view&&{view})});
const card=(cue,state,props={})=>({type:"chongzhen-visual",state,place:"beijing",cue,locate:false,panelHeight:130,...props});
const move=(cue,path,label,tone="advance",traveler="column",until)=>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3300});
const frontier="疆域底色取1636年例 · 1644年变化依城点与方向线标出";
const cityBasis="内外城和宫城为简化轮廓 · 不作逐段行迹";

export function chongzhenEpisode(quote){
  return episode(places,[
    {
      ...base,...wide,phase:"opening",when:"1643—1644年 · 明、清与大顺",area:"北京 / 盛京 / 西安",
      heading:"京师大疫之后，急报从哪里来",
      opening:"沿用上一幕的北京点，再看东北关外和西面的西安。",
      caption:frontier,sites:["beijing","shenyang","xian","nanjing"],
      spoken:[
        say("吴有性那一篇收在大疫后的北京。时间走到一六四四年，守在京师的是明朝皇帝朱由检，年号崇祯。北京往东北，越过山海关，盛京，也就是今天的沈阳，是清的政治中心。","context"),
        say("眼前这支要到京城的兵，却从西面来。前一年，李自成攻下潼关和西安。到一六四四年正月，他在西安称王，立国号大顺。先记住北京、盛京和西安，下面跟着大顺军往北看。","context"),
      ],
      actions:[
        mark(null,"beijing","北京 · 明朝京师"),
        character("明朝皇帝朱由检","beijing","朱由检","official","明朝崇祯皇帝","北京往东北"),
        mark("越过山海关","shanhai","山海关 · 关内外通道","reference"),
        mark("盛京，也就是","shenyang","盛京 · 清","qing"),
        mark("攻下潼关","tongguan","潼关 · 1643年失守","shun"),
        mark("潼关和西安","xian","西安 · 大顺","shun"),
        character("他在西安称王","xian","李自成","general","在西安建号大顺","先记住"),
        guide("先记住","北京在东，盛京在东北，大顺在西",[116.4,37.75,1.10]),
      ],
      sources:[annals,shun,biography,qing,atlas],
    },
    {
      ...base,...west,phase:"action",when:"1644年春 · 大顺军渡河东进",area:"西安 / 太原 / 宁武关 / 大同 / 宣府",
      heading:"渡过黄河，为什么到宁武才遇到硬仗",
      opening:"箭头按有记载的城关接续。大顺军的主力北上后转向京师。",
      caption:frontier,sites:["xian","luoyang","taiyuan","ningwu","datong","xuanfu"],
      spoken:[
        say("李自成此前到了河南，碰上大旱。按《明史》记载，有饥民加入他的队伍。到了这一年，从西安向东北看，大顺军渡过黄河，打进山西，攻下太原。"),
        say("总兵周遇吉在代州迎战，粮食吃尽后，退守宁武关。大顺军攻破关城，周遇吉战死。再往北到大同，守将投降。随后大顺军向东进入宣府，也就是今天张家口的宣化。"),
      ],
      actions:[
        mark(null,"xian","西安 · 大顺","shun"),
        mark("此前到了河南","luoyang","河南 · 旱灾与饥民","reference"),
        guide("从西安向东北看","西安东北方向过黄河，进入山西"),
        move("渡过黄河",["xian","taiyuan"],"大顺军东北进山西 · 方向示意","advance","column","再往北到大同"),
        mark("攻下太原","taiyuan","太原 · 失守","shun"),
        mark("退守宁武关","ningwu","宁武关 · 周遇吉退守","ming"),
        character("退守宁武关","ningwu","周遇吉","general","退守宁武关","再往北到大同"),
        mark("攻破关城","ningwu","宁武关 · 失守","shun"),
        move("再往北到大同",["taiyuan","ningwu","datong"],"太原 ↑ 宁武关 ↑ 大同","advance","column","大顺军向东"),
        mark("守将投降","datong","大同 · 守将降","shun"),
        move("大顺军向东",["datong","xuanfu"],"大同 → 宣府","advance"),
        mark("进入宣府","xuanfu","宣府 · 今宣化","shun"),
      ],
      sources:[annals,shun,events,atlas],
    },
    {
      ...base,...wide,phase:"action",when:"1644年春 · 议迁与调兵",area:"北京 / 南京 / 宁远",
      heading:"南京去不去，援兵从哪来",
      opening:"南京用议案纸页标示。关外撤兵另画真实方向。",
      caption:"南京是议案中的去处 · 没有发生南迁",sites:["beijing","nanjing","shanhai","ningyuan"],
      spoken:[
        say("太原失守的消息到了北京。李建泰上疏劝崇祯南迁。李邦华等人又提出，让太子先到南京主持军务，把人和政务留下一条后路。南京是明朝旧都。崇祯说，君主应当与社稷共存亡，两种办法都没有实行。"),
        say("他选择留在北京，下诏从各镇召兵。东面这一路，从辽西的宁远撤兵入关，领兵的是吴三桂。另一路，明将唐通到了京师，随后奉命去守居庸关。"),
      ],
      actions:[
        mark(null,"beijing","北京 · 朝议"),
        character("李建泰上疏","beijing","李建泰","official","上疏请南迁","李邦华等人"),
        card("劝崇祯南迁","proposal"),
        character("李邦华等人","beijing","李邦华","official","请太子赴南京","南京是明朝旧都"),
        mark("到南京主持军务","nanjing","南京 · 议案目的地","reference"),
        card("两种办法都没有实行","stayed"),
        card("从各镇召兵","summons"),
        mark("辽西的宁远","ningyuan","宁远 · 撤军起点"),
        mark("从辽西的宁远","shanhai","山海关 · 入关方向"),
        move("撤兵入关",["ningyuan","shanhai"],"宁远 ↙ 山海关 · 回援方向","planned","garrison","另一路"),
        character("领兵的是吴三桂","shanhai","吴三桂","general","奉命入关回援","另一路"),
        character("明将唐通到了京师","beijing","唐通","general","奉命守居庸关","去守居庸关"),
        mark("去守居庸关","juyong","居庸关 · 唐通奉命守"),
      ],
      sources:[annals,events,biography,atlas],
    },
    {
      ...base,...approaches,phase:"action",when:"1644年农历三月 · 北京两面",area:"宣府 / 居庸关 / 昌平 / 山海关",
      heading:"西面的关口一个个丢了，东面的兵没赶进城",
      opening:"对照两条线。大顺军从西北逼近，吴三桂所部从关外西返。",
      caption:"进军线连史载节点 · 援军不画到北京",sites:["xuanfu","juyong","changping","beijing","shanhai","ningyuan"],
      spoken:[
        say("先看北京西北。大顺军从宣府进到居庸关，唐通和监军杜之秩投降。接下来昌平失守，兵就到了京城外。《明史》记，这时候驻在京城外的明军已经溃散。"),
        say("再看东边。谷应泰的书把吴三桂抵达山海关，记在昌平失守当天。沿途日子另有异载。可以确定的是，北京城破之前，他没能带兵进城。留在京师的是那些已经守在城门上的人。"),
      ],
      actions:[
        mark(null,"beijing","北京 · 等援"),
        mark(null,"xuanfu","宣府 · 大顺军东进","shun"),
        move("从宣府进到居庸关",["xuanfu","juyong"],"宣府 → 居庸关"),
        mark("唐通和监军杜之秩投降","juyong","居庸关 · 守军降","shun"),
        character("唐通和监军","juyong","唐通","general","在居庸关降顺","接下来昌平失守"),
        mark("接下来昌平失守","changping","昌平 · 失守","shun"),
        move("接下来昌平失守",["juyong","changping","beijing"],"居庸关 ↓ 昌平 ↓ 京师","advance","column","再看东边"),
        mark("京城外的明军已经溃散","beijing","北京 · 城外围军溃散"),
        mark("再看东边","ningyuan","宁远 · 吴三桂撤离"),
        move("吴三桂抵达山海关",["ningyuan","shanhai"],"宁远 ↙ 山海关 · 明援军","planned","garrison"),
        mark("抵达山海关","shanhai","山海关 · 吴三桂到关"),
        card("没能带兵进城","missing"),
      ],
      sources:[annals,shun,events],
    },
    {
      ...base,...city,phase:"action",when:"1644年农历三月十七至十八 · 城里城外",area:"西直门 / 明北京内城与外城",
      heading:"有兵无饷，有人只想先进城避难",
      opening:"推近北京，用示意图分辨内城、外城和西直门。",
      caption:cityBasis,sites:["xizhimen","beijing","guangan"],
      spoken:[
        say("地图推近。北京的内城在北，后加的外城在它南面。西直门在内城西侧。谷应泰记，有人赶到西直门避难，守门的人一度打开城门，后来打起来，有避难的人死在城门附近。"),
        say("同一本书还记着，京军几个月没有领到军饷，临时叫人守城，到的也少。有市民哭着捐出银子助饷。书里留下了这些事，没有留下捐银人和那些难民的姓名。"),
      ],
      actions:[
        card("北京的内城在北","layout"),
        mark("西直门在内城西侧","xizhimen","西直门 · 内城西门"),
        card("有人赶到西直门避难","shelter"),
        character("有人赶到西直门避难","xizhimen","避难的百姓","resident","从西直门入城","同一本书"),
        card("没有领到军饷","rations"),
        card("捐出银子助饷","donation"),
      ],
      sources:[annals,events,walls],
    },
    {
      ...base,...city,phase:"action",when:"1644年农历三月十八夜至十九晨 · 城破",area:"南外城 / 紫禁城 / 景山",
      heading:"从外城到内城，宫里的人怎样了",
      opening:"先更新南外城，再转向宫城和北面的万岁山。",
      caption:cityBasis,sites:["guangan","palace","jingshan"],
      quote,
      spoken:[
        say("按《明史》本纪，三月十八日傍晚，外城告破。谷应泰写到周皇后与太子和两个王告别，随后去世。崇祯伤了长平公主，她后来苏醒，活过了城破这一夜。"),
        say("十九日天将亮，内城陷落。紫禁城北面有座万岁山，当时也叫煤山，今天叫景山。崇祯在那里去世，负责城防的太监王承恩也死在那里。《明史》还记下他衣襟上最后一句。"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("后来的记载在用字上有出入。我们读的是《明史》里的那一版。城下和宫里的死伤，各家留下的是零散记录。"),
      ],
      actions:[
        mark("外城告破","guangan","南外城西侧 · 外城失守","shun"),
        card("外城告破","outerFall"),
        mark("周皇后与太子","palace","紫禁城 · 宫城"),
        character("周皇后与太子","palace","周皇后","resident","与太子诸王诀别","崇祯伤了"),
        character("长平公主","palace","长平公主","resident","受伤后苏醒","十九日天将亮"),
        card("内城陷落","innerFall"),
        mark("内城陷落","beijing","北京 · 大顺接掌","shun"),
        mark("有座万岁山","jingshan","万岁山 · 今景山","reference"),
        character("负责城防的太监王承恩","jingshan","王承恩","official","奉命提督城守","《明史》还记下"),
        ...(quote?[card(quote.text,"clothing",{cueKind:"quote",text:quote.text})]:[]),
        card("记载在用字上有出入","versions"),
      ],
      sources:[annals,events,shun,biography,walls],
    },
    {
      ...base,...local("burial",[115.75,39.55,117.0,40.63],[116.27,40.08,1.06],[116.32,40.12,.91]),
      phase:"action",when:"1644年 · 从京师到昌平",area:"北京 / 昌平思陵",
      heading:"昌平的人，打开了田贵妃的墓",
      opening:"北京与思陵用迁葬方向线连接。今日保护范围在出处中可查。",
      caption:"思陵取陵区约位 · 图线示北京至昌平方向",sites:["beijing","siling"],
      spoken:[
        say("城破数日后，按《明史》本纪，帝后遗体从京师送到昌平。当地人打开田贵妃的墓，把崇祯和周皇后葬在那里。清朝进北京后再以帝礼安葬，陵后来称思陵。"),
        say("今天的明十三陵保护范围里，思陵和王承恩墓分开列着。史书还留下守城和捐银的记录。在城门边躲避战乱的人，后来到了哪里，多数已经查不出来。"),
      ],
      actions:[
        mark(null,"beijing","北京 · 大顺接掌","shun"),
        mark("送到昌平","siling","思陵一带 · 昌平","reference"),
        move("送到昌平",["beijing","siling"],"京师 ↖ 昌平 · 迁葬","planned","party"),
        card("打开田贵妃的墓","burial"),
        mark("陵后来称思陵","siling","思陵 · 明十三陵","reference"),
        card("王承恩墓分开列着","sites"),
      ],
      sources:[annals,biography,burial],
    },
    {
      ...base,...final,phase:"aftermath",when:"1644—1645年 · 北京再易手，南京立弘光",area:"山海关 / 北京 / 南京 / 扬州",
      heading:"北京两次换了旗号，江南的故事才刚开始",
      opening:"随着旁白看北京两次换色。再沿长江找到南京和扬州。",
      caption:"1644年各城分别标明归属 · 底色仍为入关前年例",sites:["shanhai","beijing","nanjing","yangzhou"],
      relatedStories:[link("city-yangzhou","扬州城门被打开以后")],
      spoken:[
        say("再把地图拉远。李自成进了北京。随后，大顺军到山海关，吴三桂引清军入关。大顺军战败，退出北京，清军接掌京师。同一座城，这一年换了两次归属。","resolution"),
        say("把视线移到江南。南京拥立明朝宗室福王朱由崧，建立南明弘光朝。顺着长江往东北看，江北就是扬州，史可法后来在那里督守。下一篇，跟着地图去看城门内的人。","memory"),
      ],
      actions:[
        mark("李自成进了北京","beijing","北京 · 大顺接掌","shun"),
        mark("大顺军到山海关","shanhai","山海关 · 大顺与清军交战","reference"),
        move("大顺军到山海关",["beijing","shanhai"],"大顺军 → 山海关","advance","column","大顺军战败"),
        move("吴三桂引清军入关",["shanhai","beijing"],"清军由山海关 → 北京","planned","column","把视线移到江南"),
        mark("清军接掌京师","beijing","北京 · 清军接掌","qing"),
        card("同一座城，这一年换了两次归属","succession"),
        card("把视线移到江南","close"),
        guide("把视线移到江南","从北京往南到长江，辨认南京和江北的扬州",[118.78,33.55,1.24]),
        mark("南京拥立","nanjing","南京 · 南明弘光","ming"),
        character("福王朱由崧","nanjing","朱由崧","official","福王，南京即位","顺着长江"),
        mark("江北就是扬州","yangzhou","扬州 · 下一篇","ming"),
      ],
      sources:[annals,shun,qing,nanming,atlas],
    },
  ],{eraLabel:"明末 · 崇祯年间",shortLabels:true});
}
