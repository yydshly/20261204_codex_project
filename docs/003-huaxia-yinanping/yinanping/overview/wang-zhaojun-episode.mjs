import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const wangZhaojunId = "emotion-fl-wang-zhaojun";
export const wangZhaojunTitle = "王昭君 · 她出过塞，也曾上书求归";

const han = ["《汉书·匈奴传下》","https://zh.wikisource.org/wiki/漢書/卷094下"];
const records = ["《汉书·元帝纪》","https://zh.wikisource.org/wiki/漢書/卷009"];
const later = ["《后汉书·南匈奴列传》 · 日本国立公文书馆藏本影印","https://upload.wikimedia.org/wikipedia/commons/6/61/NAJDA-279-0077_後漢書29.pdf#page=32"];
const mirror = ["《资治通鉴》卷二十九 · 竟宁元年","https://zh.wikisource.org/wiki/資治通鑑/卷029#竟寧元年（戊子，公元前三三年）"];
const study = ["《由史传到舞台 · 昭君故事叙事的多层次覆载》","https://chinese.nccu.edu.tw/upload/35/doc/3447/由史傳到舞臺─昭君故事敘事的多層次覆載.pdf#page=4"];
const anecdote = ["《西京杂记》卷二 · 宫人画像","https://www.shidianguji.com/book/JINANLIB03338/chapter/1lwyr9rkvf3t5"];
const poem = ["杜甫《咏怀古迹五首》其三","https://zh.wikisource.org/wiki/詠懷古跡五首#三"];
const heritage = ["国务院 · 第六批全国重点文物保护单位名单","https://zwgk.mct.gov.cn/zfxxgkml/qt/202012/t20201206_918486.html"];
const museum = ["光明日报 · 青冢与昭君博物院采访","https://epaper.neamco.com/gmrb/html/2015-08/31/nw.D110000gmrb_20150831_2-05.htm?div=-1"];
const xingshan = ["湖北省文化和旅游厅 · 王昭君传说","https://wlt.hubei.gov.cn/hbsfwzwhycw/bhcc/fydt/ycs/202005/t20200525_2295615.shtml"];
const wuyuan = ["内蒙古党史方志网 · 西汉五原郡地望","https://nmgqq.com.cn/quqinggailan/jianzhiyange/bts/2021-06-08/22008.html"];
const yunzhong = ["《嘉庆重修一统志》卷一百五十八至一百六十 · 云中故城","https://zh.wikisource.org/zh-hant/嘉慶重修一統志_(四部叢刊本)/卷一百五十八至一百六十"];
const shanggu = ["《怀来县志》 · 上谷沿革","https://www.shidianguji.com/book/HY0381/chapter/1k3sxhcbe19gm"];
const mang = ["《汉书·王莽传上》","https://zh.wikisource.org/wiki/漢書/卷099上"];
const dongHan = ["《后汉书·光武帝纪上》","https://zh.wikisource.org/wiki/後漢書/卷1上"];
const liShan = ["《后汉书·独行列传》 · 李善","https://zh.wikisource.org/wiki/後漢書/卷81#李善"];

const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
const places = {
  changan:place("长安 · 今西安西北",[108.88,34.34],records,"西汉都城。呼韩邪来朝、汉元帝赐婚在这里发生。图不指定宫室或奏章递达的位置。","left"),
  north:place("匈奴所在方向 · 塞外区域",[107.65,44.05],han,"只示呼韩邪所在的北面。史书没有逐段记载昭君出塞的路，也未说明她住过的具体地点。","left"),
  wuyuan:place("五原郡 · 河套北部一带",[109.03,40.73],wuyuan,"西汉边郡之一。底图标郡域方位，《汉书》记元帝曾命此郡和云中转运粮食。","left"),
  yunzhong:place("云中郡 · 今托克托一带",[111.20,40.29],yunzhong,"河套东侧的西汉边郡。《汉书》记其参与给呼韩邪部众调粮。"),
  hometown:place("南郡故乡方向 · 今湖北兴山一带",[110.75,31.27],xingshan,"《后汉书》记昭君为南郡人，今湖北兴山有昭君故里传统。点位作地域参照，入宫所走道路未详。"),
  shanggu:place("上谷郡 · 今河北怀来一带",[115.63,40.39],shanggu,"呼韩邪所提守塞范围的东端。这个郡域参照与昭君经过哪个关口无关。","left"),
  dunhuang:place("敦煌 · 河西走廊西端",[94.66,40.14],han,"呼韩邪所提守塞范围的西端。此处用于定位边防议题。"),
  grave:place("呼和浩特青冢 · 今日纪念地",[111.690,40.714],heritage,"沿用故事库坐标，指大黑河畔昭君墓、博物院一带。国家公布文物保护名称为王昭君墓，墓主身份有待考证。"),
  luoyang:place("洛阳 · 东汉都城",[112.62,34.73],dongHan,"公元25年刘秀在河北即位，同年入洛阳并定都。"),
  yuyang:place("南阳淯阳 · 今河南南阳一带",[112.529,32.99],liShan,"下篇李善和李续的故乡方向，采用现有导览的区域位置，史传未标具体宅址。"),
};

const backdrop = {map:"hexi",mapLayout:"zhaojun-border"};
const border = [91.5,27.0,121.6,51.2];
const northSouth = [101.7,26.3,119.2,48.35];
const families = [102.0,27.25,118.7,47.3];
const capital = [103.5,28.5,119.3,43.8];
const camera = (id,bounds,start) => ({id:wangZhaojunId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,path,direction,tone,traveler,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,
  approximate:true,arrow:true,compact:true,travelMs:4100,
});
const clear = cue => ({type:"focus-clear",cue});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const sign = (cue,place,symbol,label,until) => ({type:"evidence",cue,place,symbol,label,until,pin:"below"});

const courtSources = [
  {name:"汉书",event:"记呼韩邪来朝与赐婚",symbol:"book"},
  {name:"后汉书",event:"另载昭君自请前往",symbol:"book"},
];
const family = [
  {name:"儿子",event:"伊屠智牙师",symbol:"person"},
  {name:"长女",event:"云 · 须卜居次",symbol:"resident"},
  {name:"幼女",event:"文献称当于居次",symbol:"resident"},
];
const versions = [
  {name:"史书",event:"出塞后留在匈奴",symbol:"book"},
  {name:"笔记",event:"加入宫女画像故事",symbol:"pen"},
  {name:"杂剧",event:"另写途中投江",symbol:"music"},
];

export function wangZhaojunEpisode(quote) {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("approach",border,[106.4,38,1]),
      heading:"呼韩邪为何又从塞外来到长安",
      when:"前33年求亲 · 此前汉匈已多年往来",area:"北方匈奴 → 西汉长安",
      caption:"用前50年疆域作参照 · 来朝路线未详",sites:["north","wuyuan","yunzhong","changan"],
      opening:"接陈汤篇，从长安看北面：先有匈奴内部争位和边郡调粮，后来才有此次联姻。",
      spoken:[
        say("陈汤和甘延寿的战报送到长安以后，北方也有人请求再来见汉元帝。他叫呼韩邪，是匈奴的单于，也就是首领。地图用前五十年的疆域帮助认方向。","context"),
        say("早些年，呼韩邪和郅支争位。呼韩邪的部众缺粮，汉朝就叫边地的五原郡和云中郡调粮接济。这两个郡在黄河河套北部和东侧。后来呼韩邪回到北方，郅支则已远走康居。"),
        say("郅支死后，前三十三年，呼韩邪又从塞外来到长安，提出和汉朝结亲。这一回，朝廷选中的宫人，就是王昭君。","question"),
      ],
      actions:[
        point("战报送到长安以后","changan"),
        view("北方也有人","从关中的长安向北看。着色的北部区域用来辨认匈奴的大致所在。",[108.9,40.2,1.03]),
        focus("他叫呼韩邪","north","official","呼韩邪 · 匈奴首领","这一地标只示匈奴所在的北方","envoy"),
        clear("呼韩邪的部众缺粮"),
        point("五原郡和云中郡","wuyuan","yunzhong"),
        callout("调粮接济","五原在河套北部，云中在东侧。朝廷在和亲以前已经从边郡调粮。"),
        route("从塞外来到长安",["north","changan"],"呼韩邪来朝 · 自北向南","envoy","rider"),
        view("从塞外来到长安","从北方草原向南看长安。虚线只表示来朝方向。",[108.9,37.5,1.03]),
        focus("提出和汉朝结亲","changan","letter","前33年 · 呼韩邪在长安求亲","双方的来往早在这桩婚姻以前就已开始","ink"),
      ],
      sources:[han,records,mirror,wuyuan,yunzhong],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("palace",northSouth,[110.0,33.0,1.04]),
      heading:"从南郡进汉宫，她为什么请行",
      when:"西汉元帝时 · 先入宫，后请行",area:"南郡一带 → 西汉长安",
      caption:"兴山是故里传统所系 · 入宫道路未详",sites:["hometown","changan"],
      opening:"从南郡故乡方向再看长安，对读《汉书》的赐婚记录和《后汉书》的请行记述。",
      spoken:[
        say("王昭君是南郡人。南郡在长江中游，今天的湖北兴山一带有她的故里传统。她在汉元帝时被选入宫，从南方到了西汉都城长安。","context"),
        say("《汉书》把她记作后宫的王嫱，字昭君，写她被元帝许配给呼韩邪。写得较晚的《后汉书》还有一段：她入宫几年，没有得到召见，便向管宫人的官员请求出塞。"),
        say("《后汉书》还提到一共选了五名宫女，只为昭君留下这段请行经过。从这里知道，她原是宫人，进宫和出塞都经过朝廷决定。","resolution"),
      ],
      actions:[
        point("王昭君是南郡人","hometown"),
        focus("湖北兴山一带","hometown","house","南郡 · 长江中游","今湖北兴山一带有昭君故里传统","geography"),
        clear("被选入宫"),
        route("从南方到了西汉都城长安",["hometown","changan"],"由南方到长安 · 方向示意","planned",null),
        view("到了西汉都城长安","沿地图从南郡转向西北的长安。两地之间所走道路未详。",[109.4,32.6,1.08]),
        point("到了西汉都城长安","changan"),
        chain("《汉书》把她记作","changan",courtSources,0),
        chain("写得较晚的《后汉书》","changan",courtSources,1),
        callout("一共选了五名宫女","《后汉书》提到五名宫女。这段请行经过只写了昭君。"),
      ],
      sources:[records,han,later,study,xingshan],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("departure",border,[108.8,38.0,1]),
      heading:"昭君向北出塞，边关的士卒还在",
      when:"前33年 · 和亲与守塞之议",area:"长安 → 匈奴；上谷往西到敦煌",
      caption:"北行只示方向 · 关口和住处未详",sites:["changan","north","shanggu","dunhuang"],
      opening:"跟着昭君向北，再辨认呼韩邪建议代守的两端。边关范围和她的出塞方向分别显示。",
      spoken:[
        say("前三十三年，昭君离开长安，向北去了匈奴。两部史书都没把沿途关口和住处写下来，所以地图只给一个往北的方向。到了匈奴，她获称宁胡阏氏。阏氏是匈奴单于妻子的称号。","context"),
        say("同一年，呼韩邪提出，由他的部众守护边塞，从东面的上谷一直往西到敦煌，这样汉朝的守塞士卒就可以休息。图上看，这一段边防沿北方延伸，涉及许多郡县。"),
        say("熟悉边务的官员侯应反对撤防，说守塞还有多种用途，也要防备边境再起冲突。元帝同意保留防备。和亲让两方又多了一层亲缘，边关的人仍然有要守的岗位。","resolution"),
      ],
      actions:[
        point("昭君离开长安","changan"),
        route("向北去了匈奴",["changan","north"],"昭君出塞 · 向北","envoy","resident","同一年，呼韩邪提出"),
        view("向北去了匈奴","从西汉长安往北到匈奴方向。沿途关口和昭君住处未详。",[109.2,39.55,1.07]),
        focus("她获称宁胡阏氏","north","resident","王昭君 · 称宁胡阏氏","阏氏是匈奴单于妻子的称号","memory"),
        clear("同一年，呼韩邪提出"),
        view("从东面的上谷","拉开北面地图。上谷、敦煌是建议守塞范围的东西两端。",[104.95,40.05,1]),
        point("从东面的上谷","shanggu"),
        point("一直往西到敦煌","dunhuang"),
        callout("一直往西到敦煌","上谷在东，敦煌在西。两地用来说明边防议题的范围。"),
        focus("官员侯应反对撤防","changan","official","侯应 · 熟悉边务的官员","建议沿边保留巡守和警戒","ink"),
        callout("元帝同意保留防备","朝廷决定保留边塞防备，守塞士卒没有因和亲被全部撤下。"),
      ],
      sources:[han,records,mirror,shanggu],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("petition",families,[109.7,39.5,1.06]),
      heading:"呼韩邪死后，她上书想回去",
      when:"前31年起 · 呼韩邪去世、成帝在位",area:"匈奴 → 长安 · 求归奏书",
      caption:"动画示传递方向 · 奏书原文未见",sites:["north","changan","hometown"],
      opening:"把向北出塞的人，与后来向南传递的求归奏书分开看。",
      spoken:[
        say("前三十一年，呼韩邪去世。新的单于是他与另一位阏氏所生的儿子，也就是复株累单于。昭君面前又多了一件她不能独自决定的事。","context"),
        say("《后汉书》说，她从匈奴向汉廷上书，请求回到汉地。要回去的是人，图上往南走的只有一封奏书。这封奏书的全文没有留在这段记载里。"),
        say("收到请求的是继位的汉成帝。他命昭君依从匈奴当时的婚俗。昭君留了下来，嫁给新任单于。从这里往后，两部史书还记得她的子女。","resolution"),
      ],
      actions:[
        focus("呼韩邪去世","north","official","前31年 · 呼韩邪去世","匈奴首领更替","ink"),
        focus("也就是复株累单于","north","person","继位的是复株累单于","呼韩邪与另一位阏氏的儿子","envoy"),
        clear("向汉廷上书"),
        route("向汉廷上书",["north","changan"],"求归奏书 · 向南送汉廷","dispatch","letter","他命昭君依从"),
        point("向汉廷上书","changan","north"),
        view("向汉廷上书","奏书从北方向南送抵长安。画面只示传递方向。",[108.85,35.45,1]),
        callout("请求回到汉地","史书写她请求归汉。求归的全文、传递所经之地未详。"),
        sign("收到请求的是继位的汉成帝","changan","letter","汉成帝 · 收到求归请求","昭君留了下来"),
        focus("他命昭君依从","changan","official","汉成帝命她依匈奴婚俗","此时汉元帝已去世，回应者是汉成帝","blocked"),
        view("昭君留了下来","视线回到北方。地图没有画昭君本人南归的路线。",[110.1,41.25,1.06]),
        focus("嫁给新任单于","north","resident","王昭君 · 留在匈奴，再嫁新单于","上书求归及成帝的答复见《后汉书》","memory"),
      ],
      sources:[han,later,study],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("children",families,[110.15,41,1.03]),
      heading:"她留在塞外，女儿云后来到了长安",
      when:"和亲以后 · 从昭君到她的子女",area:"匈奴所在区域 → 汉廷长安",
      caption:"人物关系据史书 · 女儿入汉只示方向",sites:["north","changan"],
      opening:"用人物卡认出史书记名的子女。向南移动的是后来入汉的长女云。",
      spoken:[
        say("《汉书》记下昭君和呼韩邪有一名儿子，叫伊屠智牙师，后来在单于一家争位时遇害。《后汉书》说她与呼韩邪生了两个儿子，记载的数目有出入。","context"),
        say("她再嫁以后，《汉书》记了两个女儿。长女叫云，称须卜居次。幼女在书里称当于居次，能读到的个人经历很少。"),
        say("又过了许多年，到了汉平帝年幼、王莽掌权的时候，长女云被派到长安侍奉太皇太后。《汉书》记了这个女儿入汉，昭君自己晚年的经过和去世时间则没有说清。","resolution"),
      ],
      actions:[
        chain("一名儿子","north",family,0),
        callout("记载的数目有出入","《汉书》记一子及姓名，《后汉书》记二子。人物卡列可核实的称谓。"),
        chain("长女叫云","north",family,1),
        chain("幼女在书里","north",family,2),
        clear("长女云被派到长安"),
        route("长女云被派到长安",["north","changan"],"长女云入汉 · 自北向南","envoy","resident"),
        view("长女云被派到长安","镜头随长女云向南到长安。和她母亲的去向分开看。",[109.3,37.6,1.05]),
        point("长女云被派到长安","changan"),
        callout("侍奉太皇太后","长女云后来入汉侍奉太皇太后。昭君晚年事迹和卒年未详。"),
      ],
      sources:[han,later],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("versions",capital,[109.0,34.0,1.12]),
      heading:"画工和投江，各是哪一本写的",
      when:"史书、笔记、元杂剧 · 依次对读",area:"长安参照 · 戏曲地点不落图",
      caption:"史书、笔记和杂剧分列",sites:["changan"],
      opening:"把画像和投江留在各自的作品里。历史地图只保持阅读这些故事的地理背景。",
      spoken:[
        say("说到昭君，许多人还记得画工毛延寿。这个故事见于笔记《西京杂记》。笔记说有宫人为画像贿赂画工，昭君没有行贿，因而不得见皇帝。毛延寿是这篇笔记所列的画工之一。","context"),
        say("元代马致远写杂剧《汉宫秋》，又改了结局，写昭君走到戏里的黑江便投水而死。史书留下的，是她在匈奴的再嫁和子女。戏里的黑江不放到出塞路线上。","resolution"),
      ],
      actions:[
        point("说到昭君","changan"),
        chain("说到昭君","changan",versions,0),
        chain("这个故事见于笔记","changan",versions,1),
        callout("昭君没有行贿","《西京杂记》这样叙述画像的来由。笔记传闻。"),
        chain("元代马致远写杂剧","changan",versions,2),
        callout("写昭君走到戏里的黑江","《汉宫秋》第三折。黑江和投江均按杂剧情节呈现。"),
        chain("史书留下的","changan",versions,0),
      ],
      sources:[han,later,anecdote,study],
    },
    {
      ...backdrop,map:"today",phase:"aftermath",regionalCamera:camera("heritage",[103.2,28.0,118.5,46.0],[111.2,37.2,1.06]),
      heading:"今天怎样在青冢和故乡记住她",
      when:"唐诗里的青冢 → 今天的寻迹地点",area:"呼和浩特青冢 · 湖北兴山",
      caption:"今日地图 · 青冢是纪念地，墓主待考",sites:["grave","hometown"],
      opening:"沿现代地图看两个纪念地点，听杜甫写离乡，也分清遗址、地方传说和生活地点。",
      spoken:[
        say("说到青冢，许多人想起杜甫的两句诗。诗里从汉宫写到北方，把留下来的坟冢和迟迟没有回乡的人连在一起。","memory"),
        say(quote.text,"quote"),
        say("今天到呼和浩特城南，大黑河畔留有一座称为青冢的封土堆，旁边是昭君博物院。这里被列入全国重点文物保护单位，墓主身份还有待确认。"),
        say("往南看到湖北兴山，这里也有一代代人讲昭君故乡的故事。从长江边到北方，在这两处地方，人们分别记住她从哪里来，又为什么始终没有回去。","resolution"),
      ],
      actions:[
        original(quote,"今天到呼和浩特城南"),
        point("今天到呼和浩特城南","grave"),
        view("今天到呼和浩特城南","看呼和浩特城南、大黑河畔的青冢和博物院。此处是今天的纪念地。",[111.35,39.0,1.07]),
        focus("旁边是昭君博物院","grave","stele","呼和浩特 · 青冢与昭君博物院","标今天纪念地。墓主身份有待确认","memory"),
        clear("往南看到湖北兴山"),
        point("往南看到湖北兴山","hometown"),
        view("往南看到湖北兴山","沿现代地图转到长江中游。兴山的地方传说与昭君故乡相连。",[110.65,33.45,1.08]),
        focus("昭君故乡的故事","hometown","house","湖北兴山 · 昭君故里传统","湖北省非遗资料记当地流传的王昭君故事","memory"),
      ],
      sources:[poem,heritage,museum,xingshan],
    },
    {
      map:"xin-breakup",mapLayout:"zhaojun-border",phase:"aftermath",eraLabel:"新朝至东汉",regionalCamera:camera("next",capital,[110.2,35.6,1]),
      next_map:"eastern-han-founded",nextSegment:0,cutCue:"刘秀建立东汉",afterCaption:"37年疆域作参照 · 都城在25年已定",
      heading:"从西汉长安，走到东汉洛阳以南",
      when:"公元9年 → 公元25年 · 接下篇李善",area:"长安 → 洛阳 → 南阳淯阳",
      caption:"新末年例作参照 · 王莽在公元9年建新",sites:["changan","luoyang","yuyang"],
      opening:"从现代纪念地回到时间线，辨认西汉结束、东汉起步后的都城和下篇发生地。",
      spoken:[
        say("青冢留在今天的地图上。沿着时间线回看，公元九年，王莽在长安代汉建立新朝。到公元二十五年，刘秀建立东汉，同年定都洛阳。现在把地图从关中移到洛阳，认清新的都城。","memory"),
        say("从洛阳往南看，是南阳的淯阳一带。下一篇就在东汉建武年间。李善发现李家惟一活下来的孩子有危险，抱着婴儿离开了家。","question"),
      ],
      actions:[
        point("王莽在长安代汉","changan"),
        focus("王莽在长安代汉","changan","official","公元9年 · 王莽建立新朝","底图用新末年例示意。长安仍是政治中心。","ink"),
        clear("刘秀建立东汉"),
        point("同年定都洛阳","luoyang"),
        view("从关中移到洛阳","从长安向东移动到洛阳。刘秀建东汉后在这里定都。",[112.45,34.1,1.06]),
        focus("同年定都洛阳","luoyang","fort","洛阳 · 东汉都城","公元25年定都。底图取37年形势作参照。","ink"),
        point("是南阳的淯阳一带","yuyang"),
        view("从洛阳往南看","向南找到南阳淯阳一带，下篇从李善抱着孩子离开说起。",[112.75,32.55,1.07]),
        focus("是南阳的淯阳一带","yuyang","house","南阳淯阳 · 李善和李续的故乡","用区域位置指方向，未标李家的宅址","memory"),
      ],
      relatedStories:[link("emotion-early-li-shan-care","李善 · 抱着李续离开家")],
      sources:[mang,dongHan,liShan],
    },
  ],{eraLabel:"西汉",shortLabels:true});
}
