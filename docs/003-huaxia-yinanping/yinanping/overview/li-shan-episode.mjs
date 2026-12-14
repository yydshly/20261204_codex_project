import {callout,episode,focus,link,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";
import {hutou} from "./ma-yuan-episode.mjs";

export const liShanId = "emotion-early-li-shan-care";
export const liShanTitle = "李善与李续 · 抱着孩子离开淯阳";

const biography = ["《后汉书》卷八十一·李善传","https://zh.wikisource.org/wiki/後漢書/卷81#李善"];
const dongguan = ["《东观汉记》卷十七·李善","https://www.shidianguji.com/zh/book/NA02026/chapter/1m53bl1snhlwz"];
const yuyangGeo = ["《大元大一统志》卷三六五·淯阳故城","https://www.shidianguji.com/zh/book/CADAL02000032/chapter/1llu3l88ece1f"];
const xiaqiuGeo = ["复旦历史地理信息系统·瑕丘县","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_45269"];
const rinanGeo = ["钱宗范《秦汉时期岭南历史地理若干问题的探讨》","https://iqh.ruc.edu.cn/old/zglsdlyj/lsdl_lzjj/xqzmddlyj/c5b565afd9744df0b86f0168a37a8c93.htm"];
const hejianGeo = ["《后汉书集解·续汉志第二十》河间国","https://zh.wikisource.org/zh-hans/後漢書集解/續漢志第二十"];
const maYuan = ["《后汉书》卷二十四·马援列传","https://zh.wikisource.org/wiki/後漢書/卷24"];
const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
const places = {
  luoyang:place("洛阳 · 东汉都城",[112.63,34.72],biography,"东汉京师。史传记李善后来从京师赴任。","above"),
  yuyang:place("淯阳 · 今河南南阳一带",[112.529,32.99],yuyangGeo,"标古县所在区域。李家旧宅与李元墓的具体位置未详。","left"),
  xiaqiu:place("瑕丘 · 今山东济宁兖州",[116.833,35.572],xiaqiuGeo,"坐标指瑕丘县治附近，史传只说两人藏在瑕丘境内。","above"),
  rinan:place("日南郡 · 今越南中部一带",[107.18,16.75],rinanGeo,"此点指郡的大致所在，赴任全程未详。","right"),
  hejian:place("河间国 · 今河北中部一带",[116.13,38.2],hejianGeo,"标任职所在区域，史传未详李续赴任时间。","right"),
  hutou,
};

const backdrop = {map:"eastern-han-founded",mapLayout:"li-shan-care"};
const plain = "37年疆域作参照";
const origin = [108.2,29.2,119.65,39.4];
const central = [105.9,27.9,123.1,42.8];
const south = [99.0,13.8,121.3,39.6];
const camera = (id,bounds,start) => ({id:liShanId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,path,direction,tone,traveler,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,
  approximate:true,arrow:true,compact:true,travelMs:3700,
});
const clear = cue => ({type:"focus-clear",cue});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const sign = (cue,place,symbol,label,until) => ({type:"evidence",cue,place,symbol,label,until,pin:"below"});
const household = [
  {name:"李善",event:"原是李元家的家奴",symbol:"resident"},
  {name:"李续",event:"出生才数十天",symbol:"swaddle"},
];
const care = [
  {name:"李续",event:"让孩子睡在干处",symbol:"swaddle"},
  {name:"李善",event:"自己睡在潮湿处",symbol:"water"},
];
const records = [
  {name:"乡里",event:"知道并传说其事",symbol:"house"},
  {name:"县令",event:"上书举荐李善",symbol:"letter"},
  {name:"史书",event:"留下两人的姓名",symbol:"book"},
];

export function liShanEpisode() {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("origin",origin,[113.15,34.7,1]),
      heading:"洛阳往南，淯阳有个刚出生的孩子",
      when:"东汉建武年间（25—56年）· 事发年份未详",area:"洛阳 → 南阳郡淯阳",
      caption:plain+" · 淯阳标古县所在一带",sites:["luoyang","yuyang"],
      opening:"接昭君篇，由新都洛阳往南看。淯阳是两人原来的家乡。",
      spoken:[
        say("上一段，我们把地图从西汉长安移到了东汉洛阳。现在从洛阳往南，看南阳郡的淯阳，也就是今天河南南阳一带。李善是淯阳人，史书记他原是同县李元家里的家奴。","context"),
        say("那是汉光武帝的建武年间。一场疫病使李元家接连有人死去，剩下一个出生才数十天的孩子，叫李续。除了孩子，家里还留下不少财产。"),
        say("《后汉书》说，家中有人商量杀掉李续，好分掉财产。同为家奴的李善没有办法制止他们。他要怎么护住这个孩子？","question"),
      ],
      actions:[
        point("东汉洛阳","luoyang"),
        view("从洛阳往南","洛阳在北。向南到南阳郡淯阳，落点标古县所在区域。",[113,33.55,1.07]),
        point("南阳郡的淯阳","yuyang"),
        chain("原是同县李元家里的家奴","yuyang",household,0),
        chain("出生才数十天的孩子","yuyang",household,1),
        focus("有人商量杀掉李续","yuyang","swaddle","李续 · 出生才数十天","史传将图谋与遗下的家产相连","blocked"),
      ],
      sources:[biography,dongguan,yuyangGeo],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("flight",origin,[113,33.55,1.04]),
      heading:"他带着李续，向东北躲进瑕丘",
      when:"建武年间 · 抱幼儿离开",area:"淯阳 → 山阳瑕丘",
      caption:"虚线只示淯阳到瑕丘的方向",sites:["yuyang","xiaqiu"],
      opening:"看抱孩子的人从南阳淯阳朝东北行进。史书只留下出发与藏身的区域。",
      spoken:[
        say("李善趁人没察觉，抱着李续离开了淯阳。把地图顺着他的去向往东北移，两人最后躲进了山阳瑕丘县境内。瑕丘故城，在今天山东济宁的兖州一带。","context"),
        say("两部史书都只写他们藏在瑕丘境内。途经哪些地方，后来住在哪一家，书里都没有说。眼前躲过了危险，接下来，李善得一天天把孩子养大。","resolution"),
      ],
      actions:[
        point("离开了淯阳","yuyang"),
        route("抱着李续离开了淯阳",["yuyang","xiaqiu"],"李善携李续 · 向东北","envoy","carry-child"),
        view("顺着他的去向往东北移","淯阳在西南，瑕丘在东北。抱婴人沿虚线移动。",[114.9,34.58,1.06]),
        point("躲进了山阳瑕丘县境内","xiaqiu"),
        view("瑕丘故城","瑕丘故城靠近今山东济宁兖州。具体藏身处未详。",[116.3,35.3,1.14]),
        focus("两部史书都只写","xiaqiu","carry-child","李善和李续 · 藏在瑕丘境内","用县治指示区域。宅址和沿途经停点未详。","memory"),
      ],
      sources:[biography,dongguan,xiaqiuGeo,yuyangGeo],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("care",[112.6,32.5,120.5,39.4],[116.25,35.5,1.06]),
      heading:"在瑕丘，他把干处留给孩子",
      when:"瑕丘藏身期间 · 李续逐渐长大",area:"山阳瑕丘一带",
      caption:"示意照顾孩子的记载 · 藏身处未详",sites:["xiaqiu"],
      opening:"镜头留在瑕丘，依次演示《后汉书》记载的照护细节。",
      spoken:[
        say("在瑕丘，李善亲自照顾李续。《后汉书》用四个字记这件事，叫推燥居湿。意思是，他把干的地方让给孩子，自己睡在潮湿的地方。","context"),
        say("史传还说，孩子虽在襁褓里，遇到要办的事，他仍会先跪下来向孩子禀报，才去做。乡里人知道他的做法，受到感动。书里记下了这件事在乡里的反响，没交代哪户人家具体帮过他们。","resolution"),
      ],
      actions:[
        point("在瑕丘","xiaqiu"),
        focus("李善亲自照顾李续","xiaqiu","carry-child","李善 · 亲自照顾李续","整幅图只定位到瑕丘境内","memory"),
        clear("他把干的地方让给孩子"),
        chain("他把干的地方让给孩子","xiaqiu",care,0),
        chain("自己睡在潮湿的地方","xiaqiu",care,1),
        sign("先跪下来向孩子禀报","xiaqiu","swaddle","办事前先向孩子禀报","乡里人知道"),
        callout("没交代哪户人家","史书记乡里受到感动，未记帮助者姓名和经过。"),
      ],
      sources:[biography,dongguan,xiaqiuGeo],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("return",origin,[116.15,35.55,1.07]),
      heading:"李续十岁，两个人才回到淯阳",
      when:"李续十岁 · 两人返乡",area:"山阳瑕丘 → 南阳淯阳",
      caption:"虚线只示瑕丘回淯阳的方向",sites:["xiaqiu","yuyang"],
      opening:"同样两处地方，这次从东北往西南。路上是一起返乡的一大一小。",
      spoken:[
        say("李续十岁的时候，李善和他一起回到淯阳。这回，我们沿着地图往西南看。出门时还要人抱的孩子，已经长大到可以和李善一起回家。","context"),
        say("史书说，两人回乡后整治旧日家业，把当初的图谋告给当地官吏。官府抓获并处死了涉案的奴婢。两部记载都没交代审案经过。"),
        say("他们回到了原来的家乡。至于这一路是谁陪过他们，或李续回到旧家是什么心情，书里没有留下他们自己的话。","resolution"),
      ],
      actions:[
        point("李续十岁的时候","xiaqiu"),
        route("一起回到淯阳",["xiaqiu","yuyang"],"两人返乡 · 向西南","withdraw","guardian-child"),
        view("沿着地图往西南看","从瑕丘向西南回到淯阳。虚线只示方向。",[114.5,34.05,1.07]),
        point("一起回到淯阳","yuyang"),
        view("回乡后整治旧日家业","视线落回淯阳，旧家地址未详。",[113.1,33.25,1.12]),
        focus("回乡后整治旧日家业","yuyang","house","李续十岁 · 返乡整治旧业","史传记返乡之后向本地官吏告发","memory"),
        callout("都没交代审案经过","史传记官府处置，未留下案卷和审理细节。"),
      ],
      sources:[biography,dongguan,yuyangGeo,xiaqiuGeo],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("recommendation",central,[116.05,35.1,1.09]),
      heading:"钟离意把李善做过的事写进奏书",
      when:"东汉光武帝时 · 瑕丘令举荐",area:"瑕丘 → 洛阳 · 奏书入朝",
      caption:"虚线表示上书的传递方向",sites:["xiaqiu","luoyang"],
      opening:"从瑕丘到洛阳，这一次移动的是钟离意的奏书。",
      spoken:[
        say("记下李善的人里，有瑕丘的县令钟离意。钟离是复姓，意是他的名。他把李善带走并养大李续的事情写成奏书，向朝廷举荐李善。","context"),
        say("奏书指向洛阳的朝廷。《后汉书》说，光武帝下诏，让李善和李续都做太子舍人，也就是太子身边的属官。史书没写他们各自怎样到京城，所以图上只画奏书的去向。","resolution"),
      ],
      actions:[
        point("瑕丘的县令钟离意","xiaqiu"),
        focus("瑕丘的县令钟离意","xiaqiu","official","钟离意 · 瑕丘县令","把李善救孤、抚养李续的事上报","ink"),
        clear("写成奏书"),
        route("写成奏书",["xiaqiu","luoyang"],"钟离意的奏书 · 送往洛阳","dispatch","letter"),
        view("奏书指向洛阳的朝廷","瑕丘在东，东汉都城洛阳在西。线上移动的是奏书。",[114.7,35.25,1.05]),
        point("奏书指向洛阳的朝廷","luoyang"),
        focus("都做太子舍人","luoyang","official","李善、李续 · 同任太子舍人","光武帝下诏，任为太子身边的属官","memory"),
      ],
      sources:[biography,dongguan,xiaqiuGeo],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("grave",south,[111.95,32.45,1.08]),
      heading:"李善再经过故乡，停下祭扫李元",
      when:"汉明帝在位时 · 李善赴任日南",area:"洛阳 → 淯阳 → 日南一带",
      caption:"赴任途中经过淯阳 · 日南标区域",sites:["luoyang","yuyang","rinan"],
      opening:"李善由洛阳赴任，经淯阳停下，最后任职于南方的日南郡。",
      spoken:[
        say("到了汉明帝时，李善因能处理繁重的政务，后来做了日南太守。日南是东汉的一个郡，在今天越南中部一带。他从洛阳赴任，途中经过淯阳。","context"),
        say("离李元的坟还有一里，他便脱下朝服，拿起锄头除草。到墓前，他哭得很伤心，亲自备好祭品，几天后才离开。书里留下了这次祭扫，墓在哪里已经无从确指。"),
        say("后来李善到了日南任上。朝廷又改任他为九江太守。他还没到任，就在途中病逝了。","resolution"),
      ],
      actions:[
        point("日南是东汉的一个郡","rinan","luoyang"),
        view("今天越南中部一带","先从洛阳向南看日南的大致所在，再回到史书特意记下的淯阳一站。",[110.5,27.75,1]),
        route("途中经过淯阳",["luoyang","yuyang"],"赴任途中 · 向南经过淯阳","envoy","resident","离李元的坟"),
        point("途中经过淯阳","yuyang"),
        view("途中经过淯阳","镜头落回淯阳。此处标古县区域，墓址未详。",[112.55,32.9,1.14]),
        focus("拿起锄头除草","yuyang","ding","李善 · 在旧主李元墓前祭扫","史书明确写了除草、祭扫，未留下可定位的墓址","memory"),
        clear("后来李善到了日南任上"),
        view("后来李善到了日南任上","向南看日南郡，圆点只指范围。九江赴任途中病逝，卒地未详。",[108.3,22.5,1.07]),
        focus("后来李善到了日南任上","rinan","official","李善 · 到日南任太守","后来改任九江太守，未到任便在途中病逝","ink"),
      ],
      sources:[biography,yuyangGeo,rinanGeo],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("handoff",[103.0,24.4,123.1,43.8],[114.65,37.4,1.08]),
      heading:"李续后来做了河间相，故事由史书留下",
      when:"李续后来 · 再拨回公元49年",area:"河间国 → 武陵壶头 · 切换故事地点",
      caption:"河间标任职区域 · 末尾切至下篇所在",sites:["hejian","xiaqiu","hutou"],
      opening:"从河间和瑕丘收起李善这条线，再沿时间线回到东汉初年的武陵。",
      spoken:[
        say("当年那个被抱走的孩子也做了官。《后汉书》只用一句记他的后来，说李续官至河间相，替朝廷管理河间王国的政务。河间在今天河北中部一带。","context"),
        say("瑕丘的乡里记住了李善的做法，县令曾把事情写进奏书。今天还能在《东观汉记》的辑文和范晔《后汉书》的《独行列传》里读到他们。两个人先后做官，史书特意记住的，还有李善把干处留给孩子。","memory"),
        say("现在把时间拨回公元四十九年，再往南看武陵壶头。地图先标沅陵的传统地望。下一篇，一位叫马援的老将到了那里。他没能回京，回到洛阳的是怎样的消息？","question"),
      ],
      actions:[
        point("李续官至河间相","hejian"),
        focus("李续官至河间相","hejian","official","李续 · 后任河间相","任职始末和个人感受在本传中未详","ink"),
        clear("瑕丘的乡里"),
        point("瑕丘的乡里","xiaqiu"),
        chain("瑕丘的乡里","xiaqiu",records,0),
        chain("县令曾把事情写进奏书","xiaqiu",records,1),
        chain("今天还能在","xiaqiu",records,2),
        {type:"person-chain-clear",cue:"把时间拨回公元四十九年"},
        clear("把时间拨回公元四十九年"),
        view("再往南看武陵壶头","叙事回到公元49年。镜头向南转到武陵壶头的传统地望。",[110.8,29.9,1.1]),
        point("武陵壶头","hutou"),
        focus("一位叫马援的老将","hutou","person","下一篇 · 马援在武陵壶头","时间回到公元49年。这是下一篇的故事地点。","memory"),
      ],
      relatedStories:[link("emotion-exp-ma-yuan","马援 · 身后没能立刻归葬")],
      sources:[biography,dongguan,hejianGeo,maYuan],
    },
  ],{eraLabel:"东汉",shortLabels:true});
}
