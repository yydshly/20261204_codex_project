import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const zuogongWillowId="emotion-fl-zuogong-willow";
export const zuogongWillowTitle="甘肃驿道上的左公柳";

const qing=["《清史稿》卷四一二 · 左宗棠传","https://zh.wikisource.org/zh-hans/清史稿/卷412"];
const border=["中国测绘学会 · 清军收复新疆的形势和进军节点","https://www.csgpc.org/detail/6478.html"];
const grain=["《新疆图志》卷九十三 · 西征粮饷、安西储粮与出关转运","https://www.shidianguji.com/book/CADAL02085164/chapter/1lawyzytchwro"];
const memoir=["《左文襄公年谱》卷七 · 肃州、安西、哈密仓廒和车驼","https://ctext.org/wiki.pl?chapter=3622740&if=gb&remap=gb"];
const plant=["甘肃省档案馆 · 《左公柳》与左宗棠的生态情结，引左氏书牍奏稿","https://www.cngsda.net/shjj/3684.jhtml"];
const poem=["兰州财经大学档案馆 · 据杨昌浚诗稿与年谱考植柳诗","https://da.lzufe.edu.cn/info/1060/1649.htm"];
const print=["甘肃省档案馆 · 左公柳诗话及《甘棠遗泽》题跋","https://www.cngsda.net/shjj/3686.jhtml"];
const archive=["甘肃省档案馆 · 民国时期《保护左公柳办法》及护柳公文","https://www.cngsda.net/shjj/3685.jhtml"];
const local=["会宁县政府 · 《西北天际的一抹绿云》引地方志、行旅记和相关档案","https://www.huining.gov.cn/mlhn/lsyg/art/2026/art_0544b314935142cbb7690f147c89f2f8.html"];
const survey=["国家林草局 · 2024年泾川县古树普查、挂牌及责任登记","https://www.forestry.gov.cn/c/www/dfdt/590638.jhtml"];
const guo=["岳阳市档案馆 · 郭嵩焘故里湘阴","https://daj.yueyang.gov.cn/6658/60205/content_1664481.html"];

const sites={
  xiangyin:place("湘阴 · 接郭嵩焘篇",[112.909,28.690],guo,"从湖南往西北是导览视线的移动。","right"),
  xian:place("西安 · 陕甘驿路东段",[108.941,34.266],plant,"取西安旧城位置，通往甘肃的路线按地望简化。","right"),
  changwu:place("长武 · 由陕西入甘肃前",[107.799,35.206],local,"以县城示陕甘接壤处的驿道，不标单棵古树。","right"),
  jingchuan:place("泾川 · 古树登记县域",[107.367,35.332],survey,"以泾川县城指代县域。古树分布不等于县城里的一个点。","above"),
  pingliang:place("平凉 · 甘肃驿路",[106.665,35.539],archive,"只提示东段驿路上的城市和周边，不定位每个驿站。","right"),
  longde:place("隆德 · 民国护柳档案所涉地",[106.123,35.618],archive,"民国时属甘肃，今属宁夏。县城为区域参照，具体砍伐地点不详。","below"),
  huining:place("会宁 · 陇中驿道",[105.057,35.693],local,"以会宁县城定位，标长武至会宁的栽护记载所涉一段。","left"),
  dingxi:place("安定 · 今定西一带",[104.623,35.582],plant,"清代安定县，今定西市安定区。用作通向兰州的地望。","below"),
  lanzhou:place("兰州 · 陕甘总督驻地",[103.834,36.061],grain,"与郭嵩焘篇末相同的驿路参照点。","above"),
  wuwei:place("凉州 · 今武威",[102.637,37.928],grain,"河西走廊东段地望。","right"),
  zhangye:place("甘州 · 今张掖",[100.450,38.933],grain,"河西走廊中段地望。","below"),
  suzhou:place("肃州 · 今酒泉",[98.494,39.732],memoir,"驻军和筹运节点。取酒泉旧城一带，未定位粮台宅址。","below"),
  jiayuguan:place("嘉峪关 · 关城",[98.217,39.803],poem,"杨昌浚诗题涉及嘉峪关。图上用关城方位，作诗处未详。","above"),
  anxi:place("安西 · 今瓜州一带",[95.782,40.521],memoir,"以今瓜州县城为地望参照，历史州治、仓廒所在未精确复原。","above"),
  hami:place("哈密 · 关外转运",[93.514,42.819],grain,"关外粮饷分局之一。","right"),
  barkol:place("巴里坤 · 关外转运",[93.012,43.603],grain,"另一处粮饷分局。下一篇详讲其在运粮和进军中的作用。","above"),
  ili:place("伊犁 · 俄军占据一带",[81.327,43.916],border,"俄国1871年出兵占领伊犁。以今伊宁一带标地区，无精确占领边界。","above"),
  kashgar:place("喀什噶尔 · 今喀什",[75.989,39.470],border,"标阿古柏势力兴起所据地区。点位表示地望，不推定完整疆界。","right"),
};

const base={map:"qing",segment:0,characterArt:{src:"assets/tour/portraits/qing-zhenjiang.svg",cellSize:96,
  columns:4,roles:["writer","officer","daughter","villager"],caption:"人物按身份示意"},
  mapLayout:"zuogong-willow",prioritizeCityLabels:true};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:zuogongWillowId+"-"+id,bounds,start,compactStart}});
const sweep=lens("south-to-northwest",[99.2,23.5,119.2,41.6],[109.0,32.45,1],[108.7,33,.90]);
const western=lens("western",[70.5,31.4,112,50.8],[91,41.4,1],[91.4,41.3,.9]);
const corridor=lens("corridor",[91.25,34.8,106.15,45.2],[98.6,39.4,1],[98.8,40,.90]);
const gansu=lens("gansu",[101.9,33.65,110.68,39.1],[106,36.06,1],[106,36.2,.91]);
const handoff=lens("handoff",[95.2,32.7,109.3,42.8],[102.3,37.25,1],[102.8,37.5,.93]);
const pingliangLens=lens("pingliang",[105.2,34.17,108.74,36.97],[107.0,35.65,1],[106.87,35.71,.91]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const tree=(cue,place,until)=>({type:"actor",cue,place,until,symbol:"willow"});
const card=(cue,state,place="lanzhou")=>({type:"zuogong-willow-visual",cue,state,place,locate:false,panelHeight:153});
const close=cue=>({type:"zuogong-willow-visual",cue,state:"close"});
const route=(cue,path,direction,tone,traveler="party",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:4600,
});
const layoutNote="伊犁占据取015的1871年例 · 地名标后续西征节点";

export function zuogongWillowEpisode(quote){
  return episode(sites,[
    {
      ...base,...sweep,phase:"opening",when:"1876年前后 · 湖南转到甘肃",area:"湘阴 / 兰州 / 河西方向",
      heading:"一条有人走、也有人种树的路",
      caption:"跨篇转场 · 湖南往西北 · 不表示人物行程",
      opening:"先找到兰州和从兰州通向河西的方向。",
      sites:["xiangyin","xian","lanzhou","wuwei"],
      spoken:[
        say("郭嵩焘篇末停在湖南湘阴。他出海前后，清朝还在筹备另一件事。沿地图往西北看，陕西再往西是甘肃，兰州是陕甘总督的驻地。","context"),
        say("当时的陕甘总督左宗棠也是湘阴人。他要把队伍和粮食送往新疆。我们先看这条路怎么走，再看队伍走过之后，驿卒和行人身边留下了什么。"),
      ],
      actions:[
        pin(null,"xiangyin","湘阴 · 接上篇"),
        route("往西北看",["xiangyin","lanzhou"],"湘阴 ↖ 兰州 · 导览转场","envoy",null),
        pin("陕西再往西","xian","西安 · 陕西"),
        pin("兰州是陕甘总督的驻地","lanzhou","兰州 · 陕甘总督驻地","qing"),
        character("陕甘总督左宗棠","lanzhou","左宗棠","officer","湘阴人 · 陕甘总督"),
      ],sources:[qing,border,plant,guo],
    },
    {
      ...base,...western,map:"northwest-occupied",segment:1,phase:"action",when:"1875—1876年 · 清廷准备西征",area:"伊犁 / 喀什 / 哈密 / 肃州",
      heading:"西征之前，先找清军的出发地",
      caption:layoutNote,
      sites:["ili","kashgar","hami","lanzhou","suzhou"],
      spoken:[
        say("当时的新疆有两处要分开看。西南一侧，浩罕来的阿古柏以喀什一带为根基，占了南疆多地。更靠西北的伊犁，已被俄军占据。"),
        say("一八七五年，清廷命左宗棠督办新疆军务。次年他把驻地从兰州移到肃州，也就是今天的酒泉。再往西走，过了嘉峪关，才到哈密这一带。"),
      ],
      actions:[
        pin("阿古柏以喀什","kashgar","喀什 · 阿古柏据地","guard"),
        pin("伊犁，已被俄军占据","ili","伊犁 · 俄军占据","russia"),
        pin("从兰州移到肃州","lanzhou","兰州 · 原驻地","qing"),
        route("从兰州移到肃州",["lanzhou","wuwei","zhangye","suzhou"],"向西北 · 兰州 → 肃州","envoy"),
        pin("今天的酒泉","suzhou","肃州 · 今酒泉","qing"),
        pin("过了嘉峪关","jiayuguan","嘉峪关 · 出关"),
        pin("到哈密这一带","hami","哈密 · 关外节点","qing"),
      ],sources:[qing,border,grain],
    },
    {
      ...base,...corridor,phase:"action",when:"1876年前后 · 从河西往关外运粮",area:"凉州 / 肃州 / 嘉峪关 / 安西 / 哈密",
      heading:"有粮仓，还得有人一程一程把粮送到",
      caption:"清代底色取1820年例 · 赭线标军粮西运方向",
      opening:"沿河西走廊追踪西运的车驮，看清关内、关外的接力。",
      sites:["lanzhou","wuwei","zhangye","suzhou","jiayuguan","anxi","hami","barkol"],
      spoken:[
        say("军粮要先筹到，再往前送。凉州和甘州，也就是今天的武威和张掖，都在河西走廊。看这一路，肃州汇了粮车和驮队，再把粮接着往西运。"),
        say("过嘉峪关，走到安西，也就是今天甘肃瓜州一带。再往外，哈密和巴里坤设转运分局。奏报里记着要找车、驴骡和骆驼。走在这些路上的运夫，多数没有留下名字。"),
      ],
      actions:[
        pin(null,"lanzhou","兰州 · 后方","qing"),
        pin("凉州和甘州","wuwei","凉州 · 今武威"),
        pin("武威和张掖","zhangye","甘州 · 今张掖"),
        route("肃州汇了粮车和驮队",["wuwei","zhangye","suzhou"],"河西西运 · 到肃州","willow-grain","cart"),
        pin("肃州汇了粮车和驮队","suzhou","肃州 · 汇粮转运","qing"),
        pin("过嘉峪关","jiayuguan","嘉峪关"),
        route("走到安西",["suzhou","jiayuguan","anxi","hami"],"出关西运 · 安西 → 哈密","willow-grain","camel"),
        pin("走到安西","anxi","安西 · 今瓜州一带"),
        pin("哈密和巴里坤","hami","哈密 · 转运分局","qing"),
        pin("哈密和巴里坤","barkol","巴里坤 · 转运分局","qing"),
        card("运夫，多数没有留下名字","haulers","suzhou"),
      ],sources:[grain,memoir,qing],
    },
    {
      ...base,...gansu,phase:"action",when:"西征前后 · 陕甘驿道陆续植柳",area:"长武 / 泾川 / 会宁 / 兰州",
      heading:"路修过，树还要一伏一伏地浇",
      caption:"绿色标驿道栽护路段 · 底色取1820年例",
      sites:["xian","changwu","jingchuan","pingliang","huining","dingxi","lanzhou"],
      spoken:[
        say("把视线沿兰州往东移，回到陕西长武和甘肃泾川、会宁这一线。左宗棠借旧驿道整路，督促营里的人和沿途地方种树。路旁种的有柳，也有榆。"),
        say("种下去还得活。左宗棠在信里说，兰州东路坡上的树要浇过三伏，还不能混用带苦味的水。给树浇水的人，史料没有一一留下名字。后来，驿卒和往来的行人，可以沿着树荫走一段路。"),
      ],
      actions:[
        pin(null,"lanzhou","兰州 · 驿路西向枢纽","qing"),
        pin("陕西长武","changwu","长武 · 陕甘交界一带"),
        pin("甘肃泾川","jingchuan","泾川 · 今寻迹区"),
        pin("会宁这一线","huining","会宁 · 驿道一段"),
        route("借旧驿道整路",["changwu","jingchuan","pingliang","huining","dingxi","lanzhou"],"驿道示意 · 长武至兰州","willow-green",null),
        tree("路旁种的有柳","changwu"),
        tree("路旁种的有柳","jingchuan"),
        tree("路旁种的有柳","huining"),
        card("种下去还得活","watering","lanzhou"),
        close("后来，驿卒"),
        route("驿卒和往来的行人",["pingliang","huining","dingxi"],"驿路行旅 · 方向示意","willow-green","party"),
      ],sources:[plant,local,archive],
    },
    {
      ...base,...corridor,phase:"action",when:"1879年春 · 杨昌浚由兰州西行",area:"兰州 / 肃州 / 嘉峪关",
      heading:"经过嘉峪关的人，把路旁的树写进了诗",
      caption:"杨昌浚行程依记述示意 · 诗有传抄异文",
      sites:["lanzhou","suzhou","jiayuguan"],
      spoken:[
        say("一八七九年春，受命帮办甘肃、新疆善后事务的杨昌浚，从兰州往西走。他看到道旁的柳树已经有了浓荫，在嘉峪关前写下诗。"),
        say(quote.text,"quote"),
        say("诗里用三千里写他一路的感受。后来这两句有不同的抄法。要查某一段种了多少树，还要另外找地方记录。"),
      ],
      actions:[
        pin(null,"lanzhou","兰州 · 西行起点","qing"),
        character("杨昌浚","lanzhou","杨昌浚","writer","帮办甘肃、新疆善后","从兰州往西走"),
        route("从兰州往西走",["lanzhou","wuwei","zhangye","suzhou","jiayuguan"],"西行 · 兰州 → 嘉峪关","willow-green","party"),
        pin("在嘉峪关前","jiayuguan","嘉峪关 · 诗题所涉"),
        {...original(quote),beat:undefined},
        card("要查某一段","poem","suzhou"),
      ],sources:[poem,print,local],
    },
    {
      ...base,...corridor,phase:"action",when:"晚清 · 补种和巡护",area:"道旁柳荫 / 驿道两侧",
      heading:"有地方被砍空，有人接着补种",
      caption:"树标为栽护示意 · 底色取1820年例",
      sites:["lanzhou","suzhou","jiayuguan"],
      spoken:[
        say("左宗棠调任之后，晚清画报的题跋说，有些地方的柳树被偷砍，路边一度没有树了。杨昌浚后来做了陕甘总督，又命人补种，让兵丁巡看。"),
        say("《点石斋画报》把这件事画成《甘棠遗泽》。画里，行人沿着道旁的树荫走。题跋记下的是栽过又补、补了还得管的事。"),
      ],
      actions:[
        pin(null,"lanzhou","陕甘总督驻地 · 兰州","qing"),
        route(null,["lanzhou","wuwei","zhangye","suzhou","jiayuguan"],"河西驿道 · 栽护区域","willow-green",null),
        tree(null,"zhangye","被偷砍"),
        tree("又命人补种","zhangye"),
        character("杨昌浚后来做了陕甘总督","lanzhou","杨昌浚","writer","继任陕甘总督 · 补种、巡护"),
        card("被偷砍","loss"),
        card("又命人补种","replant"),
        card("把这件事画成","print"),
      ],sources:[poem,print,local],
    },
    {
      ...base,...pingliangLens,map:"wartime-control",segment:0,phase:"resolution",when:"1935年 · 地方给路旁柳树编号",area:"泾川 / 平凉 / 隆德",
      heading:"一棵树由谁照看，写进了公文",
      caption:"底图取1936年例 · 隆德当时属甘肃，今属宁夏",
      sites:["jingchuan","pingliang","longde"],
      spoken:[
        say("到了民国，甘肃还有专门保护左公柳的公文。一九三五年的办法要求，县里给树逐棵挂牌编号，分段交人照看。空出来的就补栽，由附近住户照料浇水。","resolution"),
        say("砍树并没有就此停住。档案还记着，隆德后来有人借处理枯树来盗卖柳树。地方查办后，再要求补种。每一项规定能不能落实，就落到了这些县、乡和住户身上。"),
      ],
      actions:[
        pin(null,"jingchuan","泾川 · 护柳县域"),
        pin(null,"pingliang","平凉 · 驿道经行"),
        card("一九三五年的办法","register","pingliang"),
        card("空出来的就补栽","duties","pingliang"),
        pin("隆德后来有人","longde","隆德 · 查办砍柳","reference"),
        card("地方查办后","enforce","longde"),
      ],sources:[archive,local],
    },
    {
      ...base,...pingliangLens,map:"today",segment:0,phase:"aftermath",when:"2024年 · 泾川县古树档案",area:"今甘肃泾川 / 河西肃州方向",
      heading:"今天找古柳，先看那块保护牌",
      caption:"泾川县城为县域定位 · 不指某棵树",
      sites:["jingchuan"],
      spoken:[
        say("今天到甘肃泾川，那里还有以左公柳为代表的古树群。二零二四年，县林草部门更新保护牌，也把普查所得的树籍存成纸本和电子档案。要查眼前的树有多老，就去看它自己的记录。","memory"),
      ],
      actions:[
        pin(null,"jingchuan","泾川 · 今日古树保护"),
        tree("左公柳为代表","jingchuan"),
        card("更新保护牌","survey","jingchuan"),
      ],sources:[survey,archive],
    },
    {
      ...base,...handoff,phase:"aftermath",when:"回到1876年 · 接西征篇",area:"泾川 / 兰州 / 肃州",
      heading:"沿着驿路再往西，回到西征开始",
      caption:"虚线为跨篇方向 · 今城名帮助辨认地望",
      sites:["jingchuan","lanzhou","suzhou"],
      spoken:[
        say("泾川的古树册，记的是今天仍有人照看的树。","memory"),
        say("下一篇，时间拨回西征开始。沿这条路往西，到河西的肃州，看看粮食和饷银怎样筹来，又怎样送到哈密以西。","transition"),
      ],
      actions:[
        pin(null,"jingchuan","泾川 · 刚走过的驿路"),
        route("沿这条路往西",["jingchuan","pingliang","huining","dingxi","lanzhou","wuwei","zhangye","suzhou"],"沿驿路西看 · 泾川 → 肃州","willow-grain",null),
        pin("到河西的肃州","suzhou","肃州 · 下一篇","qing"),
      ],relatedStories:[link("guard-mq-western-campaign","西征的粮和饷怎样筹运")],sources:[memoir,grain],
    },
  ],{eraLabel:"晚清 · 西北驿路",shortLabels:true});
}
