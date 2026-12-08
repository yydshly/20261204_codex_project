import {tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const tianbaoReportsId = "emotion-treachery-li-yang";
export const tianbaoReportsTitle = "一束好禾与范阳的急报";

const kaiyuan = ["《资治通鉴》卷二百一十四 · 张九龄罢相、边镇募兵", "https://zh.wikisource.org/wiki/資治通鑑/卷214"];
const garrisons = ["《资治通鉴》卷二百一十五 · 唐边镇治所", "https://zh.wikisource.org/wiki/資治通鑑/卷215"];
const succession = ["《资治通鉴》卷二百一十六 · 李林甫死、杨国忠为相", "https://zh.wikisource.org/wiki/資治通鑑/卷216"];
const warnings = ["《资治通鉴》卷二百一十七 · 关中饥荒、使者查访与范阳举兵", "https://zh.wikisource.org/wiki/資治通鑑/卷217"];
const aftermath = ["《资治通鉴》卷二百一十八 · 潼关失守与马嵬之变", "https://zh.wikisource.org/wiki/資治通鑑_(四庫全書本)/卷218"];
const anBiography = ["《旧唐书》卷二百上 · 安禄山传", "https://zh.wikisource.org/wiki/舊唐書/卷200上"];
const famine = ["陕西省地方志 · 《西安市志》天宝年间大事", "https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923625160882829.pdf#page=79"];
const oldMap = ["中国疆域变迁 · 754年疆域概形", "../geography/index.html#chapter/late-tang-contraction"];
const commands = ["香港教育局 · 天宝十大节度使分布图", "https://www.edb.gov.hk/attachment/sc/curriculum-development/kla/pshe/references-and-resources/chinese-history/war4_sc.pdf#page=4"];
const eastFort = ["呼和浩特日报 · 东受降城相关遗址", "https://static.0471tv.org.cn/rb/pc/att/202312/04/7f97b908-f356-40e3-8129-8a9cfcd534a7.pdf#page=1"];
const manuscript = ["国立故宫博物院 · 《祭姪文稿》原件与释文", "https://tcmb.culture.tw/zh-tw/detail?id=故書00006000000&indexCode=NPM_Uncategorized"];
const jianzhen = ["京都国立博物馆 · 鉴真与扬州大明寺", "https://www.kyohaku.go.jp/zh-s/learn/assets/guides/2021_kairitsu_guide_zh-s.pdf#page=3"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ")[0]});
const places = {
  changan:loc("长安 · 今陕西西安",[108.94,34.26],warnings,"京师。玄宗下诏，宰相议政；战前来自各地的奏报也送往朝廷。","left"),
  luoyang:loc("洛阳 · 唐东都",[112.48,34.63],warnings,"与长安同为唐的都城。天宝十四载十二月失守，次年安禄山在这里称帝。","right"),
  jingzhou:loc("荆州 · 今湖北荆州江陵一带",[112.19,30.35],kaiyuan,"737年张九龄贬为荆州长史。今荆州古城一带用于定位，途中所经未详。","right"),
  fufeng:loc("扶风郡 · 治雍县，今凤翔一带",[107.39,34.52],famine,"唐天宝年间的扶风郡治在今宝鸡凤翔一带。房琯奏报郡内水灾，史书没有细列受灾村落。","left"),
  huaqing:loc("华清宫 · 骊山北麓",[109.21,34.36],warnings,"754年安禄山应召，在长安东面的华清宫见玄宗。755年冬初闻军报时玄宗也在华清宫。","right"),
  fanyang:loc("范阳 · 治幽州，今北京西南部",[116.35,39.89],commands,"东北边镇。辅璆琳到此查访，安禄山从这里发兵。点位作唐幽州城区域定位。","right"),
  pinglu:loc("平卢 · 治营州，今辽宁朝阳",[120.45,41.58],commands,"平卢节度使治营州。三处治所用点标记，军镇职掌不限于一座城。","right"),
  taiyuan:loc("太原 · 河东治所，今太原晋源",[112.45,37.71],commands,"河东节度使治所。安禄山起兵后，杨光翽在这里被劫走，太原随即上报。","left"),
  eastfort:loc("东受降城 · 河套东段约位",[111.23,40.27],eastFort,"唐北部边防城，与太原分别报告安禄山起兵。图点取河套东段，行驿和城址细部未作复原。","left"),
  gaocheng:loc("藁城 · 今河北石家庄东部",[114.83,38.03],warnings,"安禄山南下时经过藁城，常山太守颜杲卿曾在这里往迎。","right"),
  lingchang:loc("灵昌 · 今河南滑县一带",[114.53,35.57],warnings,"史载叛军由此越过黄河。现代河道和唐时不同，图点只示古渡的大致方位。","left"),
  chenliu:loc("陈留 · 今河南开封东南",[114.53,34.57],warnings,"叛军过河后，陈留太守郭纳开城投降。","right"),
  changshan:loc("常山 · 郡治真定，今河北正定一带",[114.57,38.15],manuscript,"颜杲卿、颜季明在常山守城。史料和颜真卿日后所写的祭文在这里相接。","right"),
  tongguan:loc("潼关 · 关中东口",[110.29,34.58],aftermath,"安禄山陷东都后，唐军仍守关中东口。756年潼关失守，玄宗离开长安。","right"),
  mawei:loc("马嵬 · 今陕西兴平一带",[108.37,34.31],aftermath,"玄宗西行至此时，随行军士杀死杨国忠。图示区域位置。","left"),
  yangzhou:loc("扬州 · 今江苏扬州",[119.42,32.39],jianzhen,"鉴真受邀东渡的起点。篇末回拨到742年，接下一篇。","right"),
};

const tang = {id:"tang",name:"唐",color:"#6d4c35"};
const command = {id:"commands",name:"安禄山兼领三镇",color:"#4c587a"};
const rebels = {id:"rebels",name:"安禄山叛军",color:"#934027"};
const yan = {id:"yan",name:"燕 · 已知据点",color:"#9c4129"};
const extent = [100.2,26.1,125.2,45.5];
const northeast = [103.4,31.0,124.2,44.9];
const guanzhong = [105.6,31.6,111.9,36.6];
const central = [103.9,27.3,121.0,42.9];
const east = [105.7,30.1,121.3,33.9];
const context = {
  replaceTerritories:true,territories:{},principal:"tang",region:[105,28,122,43],
  locatorOverview:"唐朝 · 长安与东北军镇",
  references:[{place:"tang",name:"唐",coords:[111.35,32.6],shape:{id:"Tang Dynasty",year:754},color:"#ad704c",tone:"wu"}],
};
const frame = {
  map:"tang-before-rebellion",mapLayout:"tianbao-reports",physical_map:true,contextMap:context,
  initialTerritories:["tang"],factions:[tang],prioritizeCityLabels:true,characterArt:tangCharacterArt,
  caption:"754年唐疆域概形 · 史事年份见本幕",
};
const contested = {...frame,
  contextMap:{...context,references:[{...context.references[0],color:"#ad9a79",tone:"muted"}]},
  factions:[tang,rebels,yan],caption:"战前轮廓作参照 · 控制变化按城池标记",
};
const camera = (id,bounds,start) => ({id:tianbaoReportsId+"-"+id,bounds,start});
const pin = (cue,place,owner,label) => ({type:"city-control",cue,place,owner,label});
const travel = (cue,path,label,tone,traveler,until,travelMs=3200) =>
  ({...arrow(cue,path,label,tone,traveler,until),travelMs,compact:true,priorityLabel:true});
const look = (cue,view,guidance) => ({...callout(cue,guidance),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const item = (name,symbol,role) => ({name,symbol,role});
const focusClear = cue => ({type:"focus-clear",cue});
const faction = (cue,...parties) => ({type:"faction-focus",cue,parties});

export function tianbaoReportsEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("empire",extent,[110.8,35.7,.96]),
      when:"736年 · 唐玄宗开元二十四年",area:"长安 · 洛阳 · 东北边境",
      heading:"从赣江回长安，先认唐朝的两座都城",
      opening:"王勃篇末读到了后人的修阁记。这一篇把时间拨回开元年间。",
      sites:["changan","luoyang","fanyang"],
      spoken:[
        say("王勃写过洪州的秋水，后来韩愈又写了修阁记。现在把时间拨回七百三十六年。天下还是唐的，皇帝已经换成唐玄宗李隆基。","context"),
        say("先认两座城。关中是京师长安，往东越过潼关是东都洛阳。再往东北，幽州一带有常年驻军。这一幅取七百五十四年的疆域作参照。"),
        say("故事先从长安朝廷讲起。谁能当着皇帝说一句不同的话，后来也关系到边境的急报能不能被听进去。","resolution"),
      ],
      actions:[
        pin("关中是京师长安","changan","tang","长安 · 京师"),
        pin("东都洛阳","luoyang","tang","洛阳 · 东都"),
        pin("幽州一带有常年驻军","fanyang","tang","幽州 · 东北边镇"),
        look("故事先从长安朝廷讲起",[109.1,34.75,1.15],"先看长安的人事变化，后面再回东北三镇。"),
      ],sources:[kaiyuan,garrisons,oldMap],
    },
    {
      ...frame,phase:"context",regionalCamera:camera("advice",central,[109.65,33.42,1.43]),
      when:"736—737年 · 张九龄罢相后贬荆州",area:"长安 → 荆州",
      heading:"张九龄说赏可以给，能不能做宰相要另议",
      opening:"分清朝廷里的李林甫、张九龄，与从边镇进入中枢的牛仙客。",
      sites:["changan","jingzhou"],
      spoken:[
        say("牛仙客曾在河西领兵，仓库充实，军械齐备。玄宗想提拔他。宰相张九龄认为，这些本来就是边将的职责，可以奖赏，升迁和加封却要另议。","context"),
        say("李林甫赞成玄宗的用人。后来玄宗以结党为由，免去张九龄主持政务的职务，李林甫接掌中书，牛仙客也入相。"),
        say("次年，张九龄举荐过的御史周子谅上书指责牛仙客，受杖后死在流放途中。张九龄再受牵连，离开长安，往南到荆州做长史。","resolution"),
      ],
      actions:[
        pin("玄宗想提拔他","changan","tang","长安 · 朝廷议人事"),
        character("宰相张九龄认为","changan","张九龄","official","宰相 · 进谏","李林甫赞成"),
        character("李林甫赞成","changan","李林甫","official","后掌中书","牛仙客也入相"),
        character("牛仙客也入相","changan","牛仙客","general","由边将入相","次年"),
        focus("御史周子谅上书","changan","letter","周子谅弹劾牛仙客","周子谅受杖，流放途中去世。","ink"),
        focusClear("离开长安"),
        travel("离开长安",["changan","jingzhou"],"向南 · 张九龄贬荆州","custody","party"),
        pin("到荆州做长史","jingzhou","tang","荆州 · 贬任长史"),
        character("到荆州做长史","jingzhou","张九龄","official","由京师到荆州"),
      ],sources:[kaiyuan,oldMap],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("harvest",guanzhong,[108.22,34.44,1.4]),
      when:"752—754年 · 杨国忠继相，关中饥荒",area:"关中 · 扶风郡 · 长安",
      heading:"一种奏报是好禾，另一种是水灾",
      opening:"看扶风郡和长安之间的两种说法，以及报告水灾的人遇到什么。",
      sites:["fufeng","changan"],
      storyStrip:{kind:"record",title:"同一场灾情，传到长安的是两种消息",topFirst:true,steps:[
        item("关中饥荒","grain","水旱相继"),item("杨国忠献禾","official","朝廷采信"),item("房琯报灾","letter","御史追问"),
      ]},
      spoken:[
        say("七百五十二年，李林甫死后，杨国忠做了宰相。接下来关中水旱相继，连京师周围也闹了饥荒。","context"),
        say("玄宗担心久雨伤了庄稼。杨国忠挑出长得好的禾苗呈了上去，说雨多却没有伤稼。玄宗信了。史书没记禾苗究竟从哪一片田来。"),
        say("长安西面的扶风郡，太守房琯上报水灾，杨国忠让御史追问他。关中已有灾情，上报实情的人反而要先回答官府的追问。","resolution"),
      ],
      actions:[
        pin("杨国忠做了宰相","changan","tang","长安 · 杨国忠继任"),
        strip("关中水旱相继",0,"《通鉴》记载关中水旱相继，随后发生大饥。"),
        character("长得好的禾苗","changan","杨国忠","official","献好禾 · 说未伤稼","扶风郡"),
        strip("长得好的禾苗",1,"杨国忠把长得好的禾苗送进宫，玄宗采信他的说法。"),
        pin("扶风郡","fufeng","tang","扶风郡 · 房琯任太守"),
        character("太守房琯上报水灾","fufeng","房琯","official","报灾后遭御史追问"),
        travel("太守房琯上报水灾",["fufeng","changan"],"向东 · 扶风水灾奏报","dispatch","letter"),
        strip("太守房琯上报水灾",2,"房琯上报扶风郡受灾，随后遭御史追问。"),
      ],sources:[succession,warnings,famine],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("commands",northeast,[116.65,38.47,1.01]),
      when:"754—755年 · 三镇的兵权如何分开",area:"太原 · 范阳 · 营州",
      heading:"地图上是三个治所，发兵却听同一个人",
      opening:"三个蓝色地名属于唐朝边镇，点位标治所。",
      sites:["taiyuan","fanyang","pinglu","huaqing"],factions:[tang,command],
      spoken:[
        say("把图向东北移。河东的治所在太原，范阳的治所在幽州，平卢的治所在营州。三处都有常驻兵马，到天宝后期都归节度使安禄山调遣。","context"),
        say("杨国忠说安禄山会反，让皇帝召他试试。七百五十四年，他接到召命就来，在华清宫见了玄宗，玄宗反而更信任他。"),
        say("次年，杨国忠和韦见素又请把安禄山调回京师，让三镇分别换将。拟好的诏书被留在宫中，没有发出去。三镇的兵权还在一人手中。","resolution"),
      ],
      actions:[
        pin("河东的治所在太原","taiyuan","commands","河东 · 太原"),
        pin("范阳的治所在幽州","fanyang","commands","范阳 · 幽州"),
        pin("平卢的治所在营州","pinglu","commands","平卢 · 营州"),
        character("节度使安禄山调遣","fanyang","安禄山","general","兼领三个军镇","安禄山会反"),
        travel("接到召命就来",["fanyang","huaqing"],"向西南 · 安禄山应召","envoy","rider","次年"),
        pin("在华清宫见了玄宗","huaqing","tang","华清宫 · 玄宗会见安禄山"),
        look("在华清宫见了玄宗",[109.85,35.4,1.1],"华清宫在长安以东。来朝后，安禄山仍领三镇。"),
        focus("拟好的诏书被留在宫中","huaqing","letter","分领三镇 · 诏令未发","方案留在朝廷，三个治所未换将。","ink"),
      ],sources:[garrisons,commands,warnings,anBiography],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("envoys",northeast,[112.5,37.16,.99]),
      when:"755年 · 奉命查访与回报",area:"长安朝廷 ⇄ 范阳",
      heading:"去范阳查访的人，回朝以后怎么说",
      opening:"顺着箭头辨清送使方向和回报方向。虚线只示两端。",
      sites:["changan","fanyang"],factions:[tang,command],quote,
      spoken:[
        say("分兵的诏书没发，玄宗另派宫里的使者辅璆琳去范阳。名义上是赐珍果，暗里去察看安禄山有没有异动。","context"),
        say("《资治通鉴》记载，辅璆琳收了安禄山的重礼，回朝说他一心为国。玄宗认为东北还靠安禄山镇守，他对大臣说。"),
        say(quote.text,"quote"),
        say("受贿的事后来败露。另一个使者冯神威带着皇帝手诏去范阳，回来报告差点不能再见到皇帝。那时朝廷已经起疑，三镇仍没有换将。","resolution"),
      ],
      actions:[
        pin("去范阳","fanyang","commands","范阳 · 查访所在"),
        travel("使者辅璆琳去范阳",["changan","fanyang"],"向东北 · 辅璆琳去范阳","envoy","rider","回朝说他一心为国"),
        character("辅璆琳收了","fanyang","辅璆琳","messenger","奉命查访 · 受了重礼","回朝说他一心为国"),
        travel("回朝说他一心为国",["fanyang","changan"],"向西南 · 回报朝廷","dispatch","letter","受贿的事后来败露"),
        pin("玄宗认为东北还靠","changan","tang","唐廷 · 一度采信回报"),
        original(quote,"受贿的事后来败露"),
        travel("冯神威带着皇帝手诏",["changan","fanyang"],"向东北 · 冯神威送手诏","envoy","letter","回来报告"),
        character("冯神威带着皇帝手诏","fanyang","冯神威","messenger","再访 · 奉皇帝手诏","回来报告"),
        travel("回来报告",["fanyang","changan"],"向西南 · 冯神威回朝","dispatch","rider"),
      ],sources:[warnings,anBiography],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("warnings",northeast,[112.5,38.40,1.03]),
      when:"755年冬 · 范阳起兵，两路报急",area:"范阳 · 太原 · 东受降城 · 华清宫",
      heading:"太原和东受降城都报急，玄宗起初仍不信",
      opening:"朱色标叛军，蓝色和青色分别标两路奏报。两路军报与叛军行军是不同的方向。",
      sites:["fanyang","taiyuan","eastfort","huaqing"],factions:[tang,rebels],
      spoken:[
        say("七百五十五年冬，安禄山拿讨伐杨国忠当名目，从范阳举兵，队伍向南开入河北。史书写到，有的州县开门，有的官吏弃城。","context"),
        say("还有一队人往太原去，假称献善射的人，劫走了副留守杨光翽。军情由太原上报。北面河套东段的东受降城，也报安禄山反了。"),
        say("玄宗起初以为，有人与安禄山有怨，才捏造消息。等反讯坐实，朝廷才向洛阳和河东派人募兵。","resolution"),
      ],
      actions:[
        pin("从范阳举兵","fanyang","rebels","范阳 · 安禄山举兵"),
        character("从范阳举兵","fanyang","安禄山","general","举兵 · 向河北南下","还有一队人"),
        travel("队伍向南开入河北",["fanyang","gaocheng"],"向南 · 叛军进入河北","army","column","玄宗起初以为"),
        travel("一队人往太原去",["fanyang","taiyuan"],"向西南 · 遣人赴太原","custody","rider","军情由太原上报",2400),
        pin("劫走了副留守杨光翽","taiyuan","tang","太原 · 副留守被劫"),
        travel("军情由太原上报",["taiyuan","huaqing"],"向西南 · 太原报急","dispatch","letter","等反讯坐实"),
        pin("东受降城","eastfort","tang","东受降城 · 河套东段约位"),
        travel("也报安禄山反了",["eastfort","huaqing"],"向南 · 东受降城报急","envoy","letter","等反讯坐实"),
        pin("玄宗起初以为","huaqing","tang","唐廷 · 起初不信两路奏报"),
        focus("等反讯坐实","huaqing","letter","反讯坐实 · 朝廷才调人募兵","洛阳、河东分别募兵，玄宗当时仍在华清宫。","ink"),
      ],sources:[warnings,eastFort,commands],
    },
    {
      ...contested,phase:"action",regionalCamera:camera("advance",central,[113.56,36.13,1.19]),
      when:"755年冬至756年初 · 从河北到洛阳",area:"藁城 · 灵昌 · 陈留 · 洛阳 · 潼关",
      heading:"叛军渡过黄河，唐的东都失守",
      opening:"从河北向南越过黄河，再沿河南向西。城池随旁白变色，燕在洛阳称帝时才上图。",
      sites:["gaocheng","lingchang","chenliu","luoyang","tongguan"],
      spoken:[
        say("沿叛军南下的方向看，史书先写到藁城，再写到灵昌。叛军从灵昌渡过黄河。陈留太守郭纳后来开城投降。","context"),
        say("叛军再往西攻东都。封常清从洛阳招来许多没练过阵的新兵，几次打败仗，只得往西退。洛阳失守以后，安禄山在这里称帝，国号燕。"),
        say("洛阳换了旗号，长安还在唐廷手里。横在两座都城之间的潼关，成了唐军挡住叛军西进的关口。","resolution"),
      ],
      actions:[
        faction("沿叛军南下的方向看","tang","rebels"),
        pin("先写到藁城","gaocheng","rebels","藁城 · 安禄山南下所经"),
        travel("再写到灵昌",["gaocheng","lingchang"],"向南 · 沿河北至灵昌","army","column","陈留太守郭纳"),
        travel("从灵昌渡过黄河",["lingchang","chenliu"],"向南渡黄河 · 灵昌至陈留","army","column","叛军再往西"),
        pin("陈留太守郭纳后来开城","chenliu","rebels","陈留 · 开城投降"),
        look("叛军再往西",[112.28,34.96,1.63],"渡河后转向西，先看陈留和洛阳，再看潼关。"),
        travel("叛军再往西",["chenliu","luoyang"],"向西 · 陈留至东都","army","column","洛阳失守以后"),
        character("封常清从洛阳招来","luoyang","封常清","general","临时募兵 · 守东都","洛阳失守以后"),
        travel("只得往西退",["luoyang","tongguan"],"向西退 · 由东都趋潼关","dispatch","column","洛阳换了旗号"),
        pin("洛阳失守以后","luoyang","rebels","洛阳 · 东都失守"),
        faction("国号燕","tang","yan"),
        pin("国号燕","luoyang","yan","洛阳 · 安禄山称帝"),
        pin("长安还在唐廷手里","changan","tang","长安 · 唐朝廷仍在"),
        pin("两座都城之间的潼关","tongguan","tang","潼关 · 唐军守关"),
      ],sources:[warnings,anBiography,aftermath,oldMap],
    },
    {
      ...contested,phase:"aftermath",factions:[tang,yan],regionalCamera:camera("aftermath",central,[110.45,35.03,1.61]),
      when:"756—758年 · 唐廷西行，留下的人",area:"潼关 · 长安 · 马嵬 · 常山",
      heading:"后来，留下来的还有守城人家中的一页祭文",
      opening:"先看玄宗出长安，再转到常山，看颜家留下的文字。",
      sites:["tongguan","changan","mawei","changshan"],
      spoken:[
        say("七百五十六年，潼关也失守了。玄宗从长安向西离开，走到马嵬时，护送的军士杀死了杨国忠。","memory"),
        say("转回河北的常山。颜杲卿在那里起兵，常山失守后，他和儿子颜季明都死了。七百五十八年，颜真卿为颜季明写下祭文，城破后一个家失去了谁，也被记了下来。","resolution"),
      ],
      actions:[
        pin("潼关也失守了","tongguan","yan","潼关失守 · 关中门户打开"),
        travel("玄宗从长安向西离开",["changan","mawei"],"向西 · 玄宗离开长安","custody","escort","转回河北的常山"),
        pin("走到马嵬时","mawei","tang","马嵬 · 杨国忠遇害"),
        character("军士杀死了杨国忠","mawei","杨国忠","official","到马嵬后遇害","转回河北的常山"),
        look("转回河北的常山",[114.36,37.1,1.35],"北面回到常山，颜真卿的祭文记下守城人家中的损失。"),
        pin("常山失守后","changshan","yan","常山失守 · 颜家父子死难"),
        focus("颜真卿为颜季明写下祭文","changshan","letter","《祭姪文稿》· 记常山遇难的家人","758年颜真卿追祭颜季明。图标被记下的常山，未指写作地点。","ink"),
      ],sources:[aftermath,warnings,manuscript],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("yangzhou",east,[117.78,32.5,1.44]),
      when:"回拨至742年 · 扬州",area:"长江 · 扬州",
      heading:"离开战线，回到扬州那次出海邀约",
      opening:"地图回到战前。扬州是下一篇的起点。",
      sites:["yangzhou"],
      relatedStories:[link("emotion-fl-jianzhen","鉴真准备东渡"),{id:"city-changshan",label:"常山怎样起兵守城"}],
      spoken:[
        say("把时间拨回七百四十二年，战乱还没开始。镜头沿长江来到扬州，两位从日本来的僧人在这里见到鉴真，请他渡海。下一篇，就从这次见面讲起。","memory"),
        say("鉴真答应了。等他的，是一次又一次的出海。","resolution"),
      ],
      actions:[
        pin("沿长江来到扬州","yangzhou","tang","扬州 · 鉴真受邀东渡"),
        focus("请他渡海","yangzhou","boat","扬州 · 荣睿和普照请鉴真东渡","日本僧人来到扬州大明寺，希望鉴真赴日传戒。","ink"),
      ],sources:[jianzhen,oldMap],
    },
  ],{eraLabel:"唐 · 开元与天宝",shortLabels:true});
}
