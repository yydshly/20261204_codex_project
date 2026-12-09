import {tangCharacterArt,tangMaweiArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const hehuangEldersId = "emotion-fl-hehuang-elders";
export const hehuangEldersTitle = "河陇老幼来到长安 · 延喜门前换衣冠";

const annals = ["《资治通鉴》卷二四八 · 大中三年三州七关、朝见及诏令","https://zh.wikisource.org/wiki/資治通鑑/卷248"];
const shazhouAccount = ["《新唐书》卷二一六下 · 吐蕃治下沙州的祭祖记载","https://zh.wikisource.org/wiki/新唐書/卷216下"];
const bai = ["白居易《缚戎人》 · 新乐府及李如暹自注","https://zh.wikisource.org/wiki/縛戎人"];
const passes = ["《通鉴地理通释》卷十四 · 三州七关及州治沿革","https://zh.wikisource.org/zh-hans/通鑑地理通釋_(四庫全書本)/卷14"];
const qinGazetteer = ["《天水市志》 · 849年秦州复归、州治移成纪","https://gsdfszw.org.cn/gssz_58/del_70/tss_242/202011/P020201102569719775461.pdf#page=60"];
const yuanGazetteer = ["《镇原县志》 · 唐原州治所迁回平高","https://www.gsdfszw.org.cn/gsxz/qys_275/zyx/201708/P020170814644075866199.pdf#page=9"];
const wei = ["《新唐书》卷三十七 · 安乐改威州、鸣沙与温池","https://zh.wikisource.org/zh/新唐書/卷037#威州"];
const gate = ["宋敏求《长安志》卷七 · 皇城延喜门","https://zh.wikisource.org/zh-hans/長安志_(四庫全書本)/卷07"];
const gateNow = ["西安科普网《西安城墙历史演变（中）》 · 延喜门今地约位","https://www.xakpw.com/single/23968"];
const policy = ["吴宗国《回光返照的唐宣宗朝》 · 三州七关与守边政策","https://m.thepaper.cn/newsDetail_forward_28207982"];
const officialRecord = ["《旧唐书》卷十八下 · 唐宣宗本纪","https://zh.wikisource.org/wiki/舊唐書/卷18下"];
const zhang = ["《资治通鉴》卷二四九 · 沙州进奏与归义军","https://zh.wikisource.org/wiki/資治通鑑/卷249"];
const five = ["《新五代史》卷一 · 朱温与唐廷迁洛","https://zh.wikisource.org/wiki/新五代史/卷01"];
const old = ["《旧五代史》卷六十三 · 张全义在洛阳招集流散居民","https://zh.wikisource.org/wiki/舊五代史/卷63"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  shazhou:loc("沙州 · 今甘肃敦煌",[94.66,40.14],shazhouAccount,"《新唐书》写沙州居民在岁时祭父祖，衣冠记载属于这一处。","left"),
  liangzhou:loc("凉州 · 今甘肃武威",[102.64,37.93],passes,"在河西走廊东段，用于辨认沙州与河陇之间的距离。","left"),
  hehuang:loc("河湟 · 黄河、湟水一带",[102.45,36.40],passes,"区域提示。长安的来人按史文统称河陇老幼，个人来处没有逐一写明。","left"),
  longyou:loc("陇右 · 陇山以西一带",[104.80,35.46],passes,"区域提示。图线起点不指向某个家庭或驿站。","left"),
  qinzhou:loc("秦州 · 今甘肃天水、秦安一带",[105.61,34.86],qinGazetteer,"秦州在天水一带，唐复归后将州治迁往成纪。地图取秦安区域约位。","left"),
  yuanzhou:loc("原州 · 平高，今宁夏固原一带",[106.26,36.02],yuanGazetteer,"归唐后州治迁回平高，图点取今固原原州区一带。","right"),
  anle:loc("安乐州 · 鸣沙一带，后改威州",[105.80,37.45],wei,"按宁夏中宁及鸣沙一带定位。史籍又有长乐州的写法，唐历八月改称威州。","left"),
  sixpasses:loc("原州六关 · 六盘山周边约位",[105.98,35.76],passes,"指史文所列石门、驿藏、木峡、制胜、六盘、石峡六关。图点只标一带。","left"),
  xiaoguan:loc("萧关 · 六盘山一带约位",[106.36,35.72],passes,"旧关的具体地望有不同说法，此点用于和康季荣所接收的六关区分。","right"),
  fengxiang:loc("凤翔 · 今陕西宝鸡凤翔区",[107.398,34.52],annals,"唐凤翔节度使李玭在849年接收秦州。","right"),
  changan:loc("长安 · 唐都，今陕西西安",[108.94,34.26],gate,"长安区域定位。下一个近景标延喜门，二者属于同一城。","right"),
  yanxi:loc("延喜门 · 唐皇城东面偏北",[108.958,34.271],gateNow,"《长安志》记为皇城东侧北门，后世推定在今新城大院东北一带，点位仅作约示。","right"),
  jiangnan:loc("吴越 · 诗中被送往的江南",[119.35,30.78],bai,"《缚戎人》写主人公和俘人被发往吴越，具体终点未在诗中交代。","right"),
  luoyang:loc("洛阳 · 唐东都，今河南洛阳",[112.48,34.63],five,"904年唐廷迁来，下一篇再看唐亡后的洛阳。","right"),
};

const corridor = [91.8,31.6,113.8,43.9];
const long = [101.8,32.9,111.25,39.10];
const gates = [104.5,34.0,108.62,38.12];
const city = [108.87,34.20,109.07,34.35];
const poetry = [99.0,27.0,124.0,39.8];
const east = [104.75,32.45,117.0,37.70];
const ref = {
  replaceTerritories:true,territories:{},principal:"tang",region:long,
  locatorOverview:"河湟 · 陇右 · 长安",
  references:[
    {place:"tang",name:"唐",coords:[109.5,34.8],shape:{id:"Tang Dynasty",year:800},color:"#b9a17c"},
    {place:"tibet",name:"吐蕃",coords:[99.65,35.1],shape:{id:"Tibetan Empire",year:800},color:"#8a7ca3"},
  ],
};
const groups = [
  {id:"tibet",name:"吐蕃旧管",color:"#665383"},{id:"tang",name:"唐廷与接收州关",color:"#326558"},
  {id:"people",name:"河陇居民",color:"#96492e"},
];
const base = {
  map:"tang-retreat",mapLayout:"hehuang-elders",physical_map:true,caseContext:"河陇重新通往长安",
  characterArt:tangCharacterArt,prioritizeCityLabels:true,contextMap:ref,initialTerritories:["tang","tibet"],
  factions:groups,caption:"800年例 · 849年变化按州关标示",
};
const later = {...base,contextMap:{...ref,references:[ref.references[0]]},initialTerritories:["tang"]};
const close = {...base,contextMap:{...ref,references:[],region:city,locatorOverview:"长安 · 唐皇城东侧"},initialTerritories:[]};
const camera = (part,bounds,start) => ({id:hehuangEldersId+"-"+part,bounds,start});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:name});
const travel = (cue,path,label,tone,traveler,until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4100});
const look = (cue,view,tip) => ({...callout(cue,tip),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const step = (name,symbol) => ({name,symbol});
const next = "emotion-middle-luoyang-return";
const quote = {text:"一落蕃中四十载，遣著皮裘系毛带。",by:"白居易《缚戎人》"};

export function hehuangEldersEpisode() {
  return episode(places,[
    {
      ...base,phase:"opening",regionalCamera:camera("back-to-849",corridor,[102.75,37.35,1.04]),
      when:"849年 · 唐宣宗大中三年",area:"沙州 · 河湟 · 陇右 · 长安",
      heading:"先从沙州向东看，来到长安的人从哪里出发",
      opening:"从上一篇的沙州回望东南。河湟和陇右只标大致区域，暂不画入京路线。",
      sites:["shazhou","liangzhou","hehuang","longyou","changan"],
      spoken:[
        say("上篇里，沙州把十一州图籍送到长安。把时间拨回两年，到八四九年。早一批走到长安的人，史书称他们是河陇老幼，也就是有老人、有孩子的河陇来人。","context"),
        say("在地图上，沙州是西端的敦煌。顺走廊往东，经过凉州。再向东南看，黄河与湟水一带是河湟，陇山以西一带常称陇右。安史之乱后，两处都有州城被吐蕃占据。这一次史书把来人的家乡合写成河陇，各家的来处没有逐一写下。","resolution"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 唐朝都城"),
        pin("沙州是西端的敦煌","shazhou","context","沙州 · 上一篇"),
        pin("经过凉州","liangzhou","tibet","凉州 · 今武威"),
        pin("黄河与湟水一带","hehuang","tibet","河湟 · 黄河、湟水"),
        look("陇山以西一带",[105.8,36.5,1.18],"把视线移到河湟、陇右与关中之间。"),
        pin("陇山以西一带","longyou","tibet","陇右 · 陇山以西"),
      ],sources:[annals,passes,zhang],
    },
    {
      ...base,phase:"action",regionalCamera:camera("clothes-at-home",corridor,[96.1,39.9,2.15]),
      when:"849年之前 · 沙州旧事",area:"沙州 · 今敦煌",
      heading:"《新唐书》说，沙州有些旧衣在祭祖时才穿",
      opening:"这件事标在吐蕃治下的沙州。一年里保留的家礼，与长安门楼前的朝见分开看。",
      caption:"按《新唐书》标沙州 · 无家户和具体住处记录",
      sites:["shazhou"],
      storyStrip:{kind:"record",title:"衣冠在什么场合穿",topFirst:true,
        steps:[step("平日着当地衣服","garment"),step("岁时祭告父祖","house"),step("用过再收起","chest")]},
      spoken:[
        say("在去长安之前，先看一件和衣服有关的旧事。《新唐书》写的是吐蕃治下的沙州。平日里人们穿当地的衣服。到了岁时祭祖，才取出中原样式的衣冠。","context"),
        say("史书说，穿上旧衣祭过父祖，哭过，再把衣服收起来。它没有告诉我们哪些人家这样做。留下来的是这样一个动作，一件平日收着的旧衣，在祭祖的时候重新穿上。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","tibet","沙州 · 吐蕃治下"),
        strip("平日里人们穿",0,"史书所记的平日起居。"),
        strip("到了岁时祭祖",1,"按传记记载，祭父祖时取出旧衣。"),
        strip("再把衣服收起来",2,"祭过后藏起来，未记哪家所藏。"),
      ],sources:[shazhouAccount,passes],
    },
    {
      ...base,phase:"action",regionalCamera:camera("bais-poem",poetry,[110.2,33.65,1.04]),
      when:"白居易《缚戎人》 · 诗和诗人的自注",area:"凉、原旧地 · 长安 → 江南",
      heading:"白居易笔下，想回旧乡的人最后被送往江南",
      opening:"从诗中辨认来处和去向。具体村落、路程和江南安置地没有确证。",
      caption:"诗歌叙事 · 虚线只示诗中的去向",
      sites:["liangzhou","yuanzhou","changan","jiangnan"],
      quote,
      spoken:[
        say("白居易的《缚戎人》也写到一件衣服。诗中的人说，他的故乡在凉州、原州一带，在吐蕃境内住了很久。诗人附了一段自注，记下一个名叫李如暹的人，说元日可以穿唐人的衣冠。","context"),
        say(quote.text,"quote"),
        say("在诗里，那个人想逃回故乡，却被唐军当作俘虏，最后跟着人从长安被送往江南。他没能见到旧乡，也把在吐蕃那边的妻儿留在了身后。这首诗写的是这样一场落空。它没有交代李如暹本人此后的下落。","resolution"),
      ],
      actions:[
        pin("凉州、原州一带","liangzhou","tibet","凉州 · 诗中的旧乡一带"),
        pin("凉州、原州一带","yuanzhou","tibet","原州 · 诗中的旧乡一带"),
        focus("名叫李如暹","yuanzhou","book","李如暹 · 白居易自注提及","元日可穿旧衣的说法见自注。此点标旧乡一带。"),
        original(quote,"在诗里"),
        {type:"focus-clear",cue:"在诗里"},
        pin("从长安被送往江南","changan","tang","长安 · 诗中发遣的一站"),
        travel("从长安被送往江南",["changan","jiangnan"],"向东南 · 诗中发往吴越","mawei-south","party"),
        pin("从长安被送往江南","jiangnan","tang","江南吴越 · 诗中去向"),
      ],sources:[bai,shazhouAccount,passes],
    },
    {
      ...base,phase:"action",regionalCamera:camera("three-and-seven",gates,[106.83,35.71,.85]),
      when:"849年唐历二月至七月 · 三州七关改归唐",area:"安乐州 · 原州 · 秦州 · 六盘山诸关",
      heading:"吐蕃内部交战，唐廷接收三州和七处关口",
      opening:"由北到南辨认三州。六关合标在原州一带，另标萧关约位。读到接收时，看色点转换。",
      caption:"六关标一带，萧关约位 · 不画新边界",
      sites:["anle","yuanzhou","qinzhou","sixpasses","xiaoguan","fengxiang"],
      spoken:[
        say("回到八四九年。吐蕃的两支军队互相攻打。唐历二月，《资治通鉴》记秦州、原州、安乐州和七道关口归唐。唐廷派人宣告朝命，又令沿边军镇出兵接应。","context"),
        say("看三处州城。最北边的安乐州，在今宁夏中宁一带，后来改叫威州。往南是原州，治所在今固原一带。再往南到秦州，在今甘肃天水、秦安一带。","context"),
        say("唐历六月，泾原节度使康季荣接收原州和六关。六关的名字是石门、驿藏、木峡、制胜、六盘、石峡。七月，邠宁的张君绪接收萧关，凤翔的李玭接收秦州。几个关口的确址还不能一一断定。","resolution"),
      ],
      actions:[
        pin("秦州、原州、安乐州","qinzhou","tibet","秦州"),
        pin("秦州、原州、安乐州","yuanzhou","tibet","原州"),
        pin("秦州、原州、安乐州","anle","tibet","安乐州"),
        pin("安乐州和七道关口","sixpasses","tibet","原州六关 · 约位"),
        pin("安乐州和七道关口","xiaoguan","tibet","萧关 · 约位"),
        pin("后来改叫威州","anle","tang","安乐州 · 后改威州"),
        pin("接收原州和六关","yuanzhou","tang","原州 · 康季荣接收"),
        pin("接收原州和六关","sixpasses","tang","六关 · 原州一带"),
        person("康季荣接收","yuanzhou","康季荣","general","泾原节度使","七月，邠宁"),
        pin("张君绪接收萧关","xiaoguan","tang","萧关 · 张君绪接收"),
        pin("凤翔的李玭","fengxiang","tang","凤翔 · 李玭辖镇"),
        travel("接收秦州",["fengxiang","qinzhou"],"向西北 · 凤翔接收秦州","envoy","column"),
        pin("接收秦州","qinzhou","tang","秦州 · 李玭接收"),
      ],sources:[annals,passes,qinGazetteer,yuanGazetteer,wei,policy],
    },
    {
      ...later,phase:"action",regionalCamera:camera("to-the-capital",long,[107.3,35.5,1.07]),
      when:"849年唐历八月 · 河陇老幼入京",area:"河陇地区 → 长安",
      heading:"史书说有千余人到了长安，沿途怎么走却没写",
      opening:"从河陇的大致方位向东南标一条箭头。线两端表示来向与到达地。",
      caption:"河陇来向示意 · 未知出发点和驿程",
      sites:["longyou","yuanzhou","qinzhou","changan"],
      spoken:[
        say("到了唐历八月，河陇有一批老人和孩子来到长安。《资治通鉴》把他们记作千余人。地图只从河陇向东南标到关中。他们各从哪一个村子来、途中经过哪些关口，书中没有交代。","context"),
        say("这一年，从陇山到长安，已经有一批州城和关口换了归属。来人走到长安，进了唐朝首都。我们把地图再推近，看看唐宣宗在哪里见他们。","resolution"),
      ],
      actions:[
        pin(null,"longyou","people","河陇 · 来人所属地区"),
        pin(null,"yuanzhou","tang","原州"),
        pin(null,"qinzhou","tang","秦州"),
        travel("来到长安",["longyou","changan"],"向东南 · 河陇老幼入京","mawei-south","party"),
        pin("来到长安","changan","tang","长安 · 老幼到达"),
        focus("把他们记作千余人","changan","person","《资治通鉴》记千余人","人物标识为群体示意，未见一家家列名。"),
      ],sources:[annals,passes,gate,policy],
    },
    {
      ...close,phase:"action",characterArt:tangMaweiArt,regionalCamera:camera("yanxi-gate",city,[108.957,34.268,1.40]),
      when:"849年唐历八月 · 延喜门前",area:"长安 · 唐皇城东侧",
      heading:"唐宣宗登上门楼，楼下的来人换了衣冠",
      opening:"延喜门是皇城东侧偏北的一道门。图标取今新城大院东北一带。",
      caption:"门楼以历史地望定位 · 人物为示意",
      sites:["yanxi"],
      storyStrip:{kind:"record",title:"延喜门前的顺序",topFirst:true,
        steps:[step("唐宣宗登楼","fort"),step("河陇来人换衣","garment"),step("围观者呼万岁","person")]},
      spoken:[
        say("延喜门在唐长安皇城的东侧偏北。唐宣宗登上门楼见来人。《资治通鉴》说，楼下的人欢呼跳跃，脱下当时所穿的衣服，换上唐人的冠和衣带。围观的人喊万岁。","context"),
        say("沙州的旧衣，是家里祭祖时穿的。此刻的衣冠，却是在长安门楼前公开换上的。能知道他们身上这一个动作，已经是史书留下的少数细节。进城以后，他们各去哪里，史书没有逐一留下名字，也没有交代各家后来怎样。","resolution"),
      ],
      actions:[
        pin("延喜门在唐长安","yanxi","tang","延喜门 · 皇城东侧约位"),
        strip("唐宣宗登上门楼",0,"宣宗在延喜门楼接见。"),
        person("唐宣宗登上门楼","yanxi","唐宣宗","emperor","登门楼接见","楼下的人欢呼"),
        person("楼下的人欢呼","yanxi","河陇来人","elder","来朝老幼 · 示意"),
        strip("换上唐人的冠和衣带",1,"《通鉴》记「解胡服，袭冠带」。"),
        strip("围观的人喊万岁",2,"史书同时记下围观者的反应。"),
      ],sources:[annals,gate,gateNow,shazhouAccount],
    },
    {
      ...later,phase:"action",regionalCamera:camera("fields-and-families",gates,[106.72,35.84,1.01]),
      when:"849年 · 朝廷为复垦和戍守下诏",area:"原州、秦州与新收关口",
      heading:"城换了归属，能不能种地、轮换、寄信，要靠新的安排",
      opening:"按旁白依次看开田、守军和过关。图上的信封与车辆展示政令所说的情形。",
      caption:"按诏令示意 · 未知各家是否领到",
      sites:["qinzhou","yuanzhou","sixpasses","fengxiang"],
      storyStrip:{kind:"record",title:"接收州关以后怎么安排",topFirst:true,
        steps:[step("垦田五年免租税","stalk"),step("守卒两年轮换","shield"),step("商旅、家信过关","letter")]},
      spoken:[
        say("同一段史书还抄下了一道诏令。招募百姓开垦，五年内免征新垦地的租税。愿在驻地屯田的将吏，可由官府发给牛和种粮。京城一些本来应判流放的人，也被发往这些地方。","context"),
        say("守三州七关的士卒，加倍发衣粮，两年换一批。路上仍要建堡和栅，但过路的商旅要买卖，戍卒的子弟要捎家信，关镇不得刁难。这几条写在诏令里，百姓实际安顿得怎样，没有逐户记录。","resolution"),
      ],
      actions:[
        pin(null,"qinzhou","tang","秦州 · 复垦所涉"),
        pin(null,"yuanzhou","tang","原州 · 守军所驻"),
        pin(null,"sixpasses","tang","原州诸关"),
        strip("五年内免征",0,"新垦田免五年租税，屯田发牛、种粮。"),
        strip("两年换一批",1,"守卒倍给衣粮，两年一换。"),
        travel("过路的商旅要买卖",["qinzhou","fengxiang"],"过关 · 商旅可通行","mawei-south","cart"),
        travel("戍卒的子弟要捎家信",["sixpasses","fengxiang"],"过关 · 捎带家信","envoy","letter"),
        strip("关镇不得刁难",2,"商旅与捎家信的人不得被留难。"),
      ],sources:[annals,officialRecord,policy,passes],
    },
    {
      ...later,phase:"aftermath",regionalCamera:camera("two-appearances",corridor,[103.15,37.1,1.04]),
      when:"849年与851年 · 长安接到的两件事",area:"河陇、沙州 → 长安",
      heading:"来的是河陇老幼，后来才是沙州使者和图籍",
      opening:"从两个地点各画一条入京线。两条线表示不同年份和来处，行程均未详。",
      caption:"849年河陇老幼 · 851年沙州图籍",
      sites:["shazhou","longyou","changan"],
      spoken:[
        say("从长安看，有两次往来。八四九年，河陇的老人和孩子来到延喜门。八五一年，沙州的使者把图籍送来，唐廷在沙州设归义军。两次的来处、时间和所做的事，史书分开记了。","resolution"),
        say("一边是州城、关口和成册的户籍。一边是要重新种下的庄稼，和守关的人盼着家里捎来的信。人们各自的后半生没有写下来，能追到的是这些事当时开始怎样安排。","memory"),
      ],
      actions:[
        pin(null,"changan","tang","长安"),
        pin("河陇的老人和孩子","longyou","people","河陇 · 849年来人"),
        travel("河陇的老人和孩子",["longyou","changan"],"849年 · 河陇老幼","mawei-south","party"),
        pin("沙州的使者把图籍","shazhou","tang","沙州 · 851年献图籍"),
        travel("沙州的使者把图籍",["shazhou","changan"],"851年 · 沙州图籍","envoy","letter"),
      ],sources:[annals,zhang,officialRecord],
    },
    {
      ...later,map:"tang-luoyang",phase:"aftermath",contextMap:{...ref,region:east,locatorOverview:"关中 · 洛阳 · 中原",
        references:[{...ref.references[0],shape:{id:"Tang Dynasty",year:905}}]},
      regionalCamera:camera("luoyang-next",east,[111.06,34.92,1.12]),
      when:"904—907年及其后 · 接到五代洛阳",area:"长安 → 洛阳",
      heading:"半个多世纪后，朝廷也走上了向东的路",
      opening:"把地图接到905年例，长安和洛阳之间只标迁都方向。",
      caption:"905年例 · 唐廷东迁方向",
      sites:["changan","luoyang"],
      spoken:[
        say("距离延喜门的那次见面，又过了半个多世纪。九〇四年，朱温迫使唐昭宗把朝廷从长安迁到洛阳。三年后，唐朝结束，中原进入五代。","memory"),
        say("地图沿着向东的箭头，停在洛阳。走到下一篇，再看一座城在战乱后空下来，原来住在这里的人漂散各处，又是谁叫他们回来修屋、种地。","memory"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 唐都旧址"),
        travel("从长安迁到洛阳",["changan","luoyang"],"向东 · 904年唐廷迁洛","envoy","party"),
        pin("从长安迁到洛阳","luoyang","tang","洛阳 · 唐末迁都"),
        look("停在洛阳",[112.0,34.83,1.25],"下一篇在洛阳讲战后招集离散的居民。"),
      ],
      relatedStories:[link(next,"五代洛阳招归人")],sources:[five,old,annals],
    },
  ],{eraLabel:"唐 · 大中",shortLabels:true});
}
