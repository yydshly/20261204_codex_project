import {callout,character as who,episode,focus,link,original,place as namedPlace,point,say} from "./pre-qin-episode-tools.mjs";
import {westernJinCharacterArt} from "./character-art.mjs";

export const yuGunId = "emotion-ed-northern-forts";
export const yuGunTitle = "庾衮带着乡亲上禹山";

const record = (volume,title,section) => ["《晋书》卷"+volume+" · "+title,"https://zh.wikisource.org/wiki/晉書/卷"+volume+(section?"#"+section:"")];
const yu = record("088","庾衮传","庾袞");
const founders = record("003","武帝纪");
const hui = record("004","惠帝纪");
const princes = record("059","八王列传");
const geography = record("014","地理志 · 河南郡、颍川郡");
const liu = record("062","刘琨传");
const mirror = ["《资治通鉴》卷八十四 · 张泓由崿阪关进据阳翟","https://zh.wikisource.org/wiki/資治通鑑/卷084"];
const yuxian = ["禹州市人民政府 · 建置沿革","https://www.yuzhou.gov.cn/yzgk/002002/20150208/f716dc2b-9262-4f91-a83d-2254e86fbf90.html"];
const mountain = ["许昌市人民政府 · 今方岗镇大禹山位置","https://www.xuchang.gov.cn/zjxc/005010/20181213/61cfb959-2015-47e9-9d98-88e9b3198ee5.html"];
const historicalMountain = ["《十六国疆域志》· 河南郡阳翟条","https://www.shidianguji.com/book/CADAL01022612/chapter/1ljtjztbs4ly2"];
const linxian = ["《林县志》· 隆虑山、大头山","https://www.shidianguji.com/book/HY4374/chapter/1krwuim22v0uh"];
const atlas = ["《中国疆域变迁》· 西晋统一","../geography/#chapter/western-jin"];
const place = (name,...details)=>({...namedPlace(name,...details),mapName:name.split(" · ",1)[0]});

const places = {
  luoyang:place("洛阳 · 西晋都城",[112.645,34.722],founders,"今洛阳汉魏故城一带。265年司马炎在此代魏，后来晋室在此争权。","left"),
  jianye:place("建业 · 今南京一带",[118.80,32.05],founders,"孙吴都城。280年，孙皓在建业降晋。","right"),
  chengdu:place("成都 · 巴蜀",[104.071,30.66],atlas,"西晋建国时，先前归魏的巴蜀也归晋。","left"),
  xuchang:place("许昌 · 颍川一带",[113.856,34.045],geography,"西晋颍川郡辖许昌、颍阴、鄢陵等县。以今许昌一带帮助辨认颍川，图不补画精确郡界。","right"),
  ye:place("邺 · 今临漳附近",[114.63,36.27],mirror,"成都王是封号。他起兵响应司马冏时在邺，并非从蜀地发兵。","left"),
  yangdi:place("阳翟 · 今禹州城区一带",[113.489,34.141],yuxian,"西晋仍名阳翟县，隶司州河南郡。汉代这里曾是颍川郡治。","right"),
  yushan:place("禹山 · 今禹州西南约位",[113.316,34.106],historicalMountain,"《晋书》把庾衮故事系在阳翟一带。参照当地大禹山标方岗镇西南区域，寨址和上山道路未详。","left"),
  linlv:place("林虑 · 今河南林州西一带",[113.79,36.07],linxian,"林虑山也写作隆虑山，在今河南林州一带。庾衮由阳翟迁来的路线未详。","right"),
  datou:place("大头山 · 林虑山中约位",[113.66,36.10],linxian,"《林县志》又名殿子山。以林州西部山地标方位，农田、坠崖处与石碑位置未定。","left"),
  jinyang:place("晋阳 · 今太原晋源一带",[112.45,37.71],liu,"并州治所。307年刘琨到晋阳重整守备，属于下一篇的人和事。","right"),
};

const westJin = {id:"jin",name:"西晋"};
const frame = {
  map:"western-jin",mapLayout:"yushan-refuge",prioritizeCityLabels:true,eraLabel:"西晋",
  factions:[westJin],
  characterArt:westernJinCharacterArt,
};
const united = [97.8,23.1,126.2,42.4];
const plains = [111.3,32.7,115.9,37.0];
const approach = [111.8,33.2,115.5,36.0];
const slope = [112.88,33.76,114.08,34.52];
const linRoute = [112.0,33.15,115.72,37.52];
const mountainArea = [110.6,34.35,116.7,39.5];
const go = (key,bounds,start)=>({id:yuGunId+"-"+key,bounds,start});
const control = (cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const journey = (cue,path,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs:5000,until,
  approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const pan = (cue,view,guidance)=>({...callout(cue,guidance),view});
const camp = (cue,caption)=>({type:"stronghold",layout:"hill-refuge",place:"yushan",cue,caption});
const campState = (cue,state,caption)=>({type:"stronghold-state",place:"yushan",cue,state,caption});
const chart = (cue,layout,step)=>({type:"palace-sequence",layout,step,compact:true,place:"yushan",cue,diagram:charts[layout]});

const charts = {
  agreement:{
    title:"禹山乡约 · 同姓、异姓一起守",
    rows:[
      ["乡亲议事","合守老人和孩子","person"],
      ["众人推举庾衮","由他带头主事","official"],
      ["约定不侵扰邻里","保别家的房屋树木","tablet"],
    ],
  },
  care:{
    title:"禹山生计 · 劳作和物资",
    rows:[
      ["各按所能","分派劳作","shield"],
      ["互通有无","接济缺乏的人家","grain"],
      ["先前拾橡实","按长幼让平路","stalk"],
      ["外甥郭秀","衣食常先给他","person"],
    ],
  },
};

export function yuGunEpisode(quote) {
  return episode(places,[
    {
      ...frame,map:"western-jin-founded",segment:1,next_map:"western-jin",nextSegment:1,
      cutCue:"孙皓在建业投降",regionalCamera:go("united",united,[111.95,32.3,1]),
      phase:"opening",eraLabel:"魏晋之际",when:"265—280年 · 从晋吴并立到统一",area:"洛阳 · 巴蜀 · 建业",
      heading:"姜维身后，从洛阳看西晋怎样统一",
      caption:"265年例 · 西晋、孙吴并立",afterCaption:"283年例 · 280年晋灭吴后的格局",
      factions:[westJin,{id:"wu",name:"孙吴"}],sites:["luoyang","chengdu","jianye"],
      opening:"西晋先承接魏与巴蜀。往东看，建业仍是孙吴的都城。",
      spoken:[
        say("上一回，姜维死在成都。两年后，二百六十五年，司马炎在洛阳取代曹魏，建立西晋。图上北方和巴蜀同属晋，长江下游的建业仍是孙吴的都城。","context"),
        say("十五年后，晋军分路攻吴，也有从长江上游顺流而下的水军。二百八十年，孙皓在建业投降。北方、巴蜀和长江下游于是都归到西晋。"),
        say("统一之后，洛阳仍是朝廷所在。二十来年后，争夺这个朝廷的军队，就打到了洛阳东南的阳翟。那里的乡亲，为什么要往山上走？","question"),
      ],
      actions:[
        control("司马炎在洛阳取代曹魏","luoyang","jin","洛阳 · 西晋建立"),
        who("司马炎在洛阳取代曹魏","luoyang","司马炎","emperor","洛阳建晋","孙皓在建业投降"),
        control("北方和巴蜀同属晋","chengdu","jin","成都 · 巴蜀归晋"),
        control("建业仍是孙吴的都城","jianye","wu","建业 · 孙吴"),
        {type:"faction-focus",cue:"建业仍是孙吴的都城",parties:["jin","wu"]},
        control("孙皓在建业投降","jianye","jin","280年 · 建业归晋"),
        who("孙皓在建业投降","jianye","孙皓","emperor","吴主降晋","洛阳东南的阳翟"),
        {type:"faction-focus",cue:"孙皓在建业投降",parties:["jin"]},
        callout("北方、巴蜀和长江下游","疆域转为一色，显示280年以后南北重新统一。"),
        {...point("洛阳东南的阳翟","yangdi"),symbol:"label"},
      ],
      sources:[founders,atlas,yuxian],
    },
    {
      ...frame,phase:"action",regionalCamera:go("princes",plains,[113.62,35.03,1.06]),
      when:"290—301年 · 西晋宗室争权",area:"洛阳 · 许昌 · 邺",
      heading:"皇宫里的争权，怎么变成诸王带兵打仗",
      caption:"283年疆域例 · 标各方驻地，不划新国界",sites:["luoyang","xuchang","ye"],
      opening:"司马炎死后，能在地方带兵的宗室诸王，也卷进洛阳的争权。",
      spoken:[
        say("二百九十年，司马炎去世，儿子司马衷继位，这就是晋惠帝。一些宗室王手里本来就有军队。洛阳的皇后和大臣争权时，楚王司马玮被调来带兵。此后，诸王也为谁掌朝廷相互攻打。","context"),
        say("三百零一年，赵王司马伦在洛阳夺了帝位。齐王司马冏从许昌一带起兵讨他，镇守邺城的成都王司马颖也举兵响应。成都王是封号，他这时带兵的地方在北方的邺。"),
        say("这些人都在争西晋朝廷，后世把这段宗室内战称为八王之乱。赵王派将领张泓去迎战齐王，军队就进入今天禹州所在的阳翟。","resolution"),
      ],
      actions:[
        control("儿子司马衷继位","luoyang","jin","洛阳 · 晋惠帝"),
        who("儿子司马衷继位","luoyang","司马衷","emperor","晋惠帝继位"),
        callout("宗室王手里本来就有军队","宗室诸王是同一家族成员，有人握有地方兵权。"),
        control("赵王司马伦在洛阳夺了帝位","luoyang","mutiny","洛阳 · 赵王夺位"),
        who("赵王司马伦在洛阳夺了帝位","luoyang","司马伦","prince","赵王夺位","赵王派将领张泓"),
        control("从许昌一带起兵","xuchang","jin","许昌 · 齐王起兵"),
        who("齐王司马冏从许昌一带起兵","xuchang","司马冏","prince","齐王起兵","赵王派将领张泓"),
        control("镇守邺城的成都王","ye","jin","邺 · 成都王起兵"),
        who("镇守邺城的成都王","ye","司马颖","prince","从邺举兵响应","赵王派将领张泓"),
        callout("成都王是封号","司马颖的封号是成都王，此时领兵在北方的邺。"),
        journey("赵王派将领张泓",["luoyang","yangdi"],"张泓部 · 东南进军","custody","column"),
        control("进入今天禹州所在的阳翟","yangdi","mutiny","阳翟 · 张泓进据"),
        who("进入今天禹州所在的阳翟","yangdi","张泓","officer","赵王部将"),
      ],
      sources:[hui,princes,mirror],
    },
    {
      ...frame,phase:"action",regionalCamera:go("ascent",approach,[113.54,34.33,1.04]),
      when:"约301年 · 阳翟受掠，乡人避兵",area:"颍川一带 · 阳翟向西南入禹山",
      heading:"阳翟被劫，庾衮带同姓和异姓乡亲上山",
      caption:"今地作参照 · 禹山约位 · 上山路线示意",sites:["xuchang","yangdi","yushan"],
      opening:"古颍川看今许昌一带。阳翟在它西北，禹山按禹州西南一带约标。",
      spoken:[
        say("先在图上认两个名字。颍川郡在今天许昌一带。许昌往西北是阳翟，也就是今天的禹州。阳翟在汉代当过颍川郡治，西晋时已经划给河南郡。","context"),
        say("张泓的军队进到阳翟。《晋书》写他们在当地四处劫掠。庾衮是颍川乡里的人，平日自己种地，乡人早就推举过他。这一次，他带的是本族和其他姓氏的邻居。"),
        say("从阳翟这一带往西南，去看禹山。那里能借山势避开兵乱。今天的地图用禹州西南的大禹山一带来帮助定位。哪几家先动身，走过哪条山路，史书没有记。","resolution"),
      ],
      actions:[
        control("颍川郡在今天许昌一带","xuchang","jin","颍川 · 今许昌一带"),
        control("许昌往西北是阳翟","yangdi","jin","阳翟 · 今禹州"),
        control("张泓的军队进到阳翟","yangdi","mutiny","阳翟 · 兵至劫掠"),
        who("张泓的军队进到阳翟","yangdi","张泓","officer","率军到阳翟"),
        callout("本族和其他姓氏的邻居","同姓与异姓乡人一起跟着庾衮走。"),
        who("本族和其他姓氏的邻居","yangdi","庾衮","villager","同乡相约避兵","从阳翟这一带往西南"),
        pan("从阳翟这一带往西南",[113.42,34.18,2.58],"从阳翟往西南看禹山。虚线只说明上山方向。"),
        journey("从阳翟这一带往西南",["yangdi","yushan"],"乡亲 · 往西南上禹山","civilian","family"),
        control("那里能借山势避开兵乱","yushan","civilian","禹山 · 避乱约位"),
        who("那里能借山势避开兵乱","yushan","庾衮","villager","带乡亲上山"),
      ],
      sources:[yu,mirror,geography,yuxian,mountain,historicalMountain],
    },
    {
      ...frame,phase:"action",regionalCamera:go("agreement",slope,[113.47,34.15,1.12]),
      when:"约301年 · 乡人推举庾衮",area:"禹山 · 从各家避兵到共同立约",
      heading:"山上挤着好几姓人家，谁说了算",
      caption:"乡里议事依《晋书》记载 · 人物图标为示意",sites:["yushan","yangdi"],
      opening:"上山后众人要一起守住老人和孩子，先推举一个主事的人。",
      spoken:[
        say("上了山，各户原本多是过日子的农家，不知道怎样应付来兵。庾衮把人叫来商量。《晋书》记了他开头的一句话。","context"),
        say(quote.text,"quote"),
        say("这句话说，大家既然一起到了险地，为的是护住父母长辈，让妻儿平安。众人推举庾衮主事。庾衮答应带头，也请大家先约好哪些事不能做。"),
        say("他说，不能仗着有险地就欺负别家，不能趁乱拆人房屋，也不能砍别人栽的树。哪几户人上了山、每家有几口，史书没有留名册。它留下的是这些人商议出的规矩。","resolution"),
      ],
      actions:[
        control("上了山","yushan","civilian","禹山 · 乡人议事"),
        chart("把人叫来商量","agreement",0),
        original(quote,"这句话说"),
        who("让妻儿平安","yushan","乡里孩子","child","随家人避兵"),
        chart("众人推举庾衮主事","agreement",1),
        who("众人推举庾衮主事","yushan","庾衮","villager","受推举主事"),
        chart("不能仗着有险地","agreement",2),
        callout("不能趁乱拆人房屋","同守禹山的人先约定，不侵邻里、不拆别人房屋、不砍别人所植树木。"),
      ],
      sources:[yu,historicalMountain],
    },
    {
      ...frame,phase:"action",regionalCamera:go("works",slope,[113.40,34.15,1.16]),
      when:"约301年 · 修寨、分工与接济",area:"禹山上的寨与各户人家",
      heading:"堵小路、修寨墙，还要让缺东西的人家有着落",
      caption:"寨垒为示意图 · 墙形、方位和人数均未详",sites:["yushan"],
      opening:"有力的人做力所能及的事，有余的人接济缺乏的人家。",
      spoken:[
        say("说好以后，乡亲就动手了。他们堵住小路，修起寨墙，架上栅栏，整备守寨用的器具。寨子怎么筑、劳作怎么分，都有人照量。不同村里各推自己信得过的人，庾衮领着他们做。","context"),
        say("有人能出力，有人出不了同样的力，就各按所能分担。哪家有余、哪家一时缺东西，彼此接济。这样老人和孩子才能同家人一起住下。《晋书》没有细记寨里每天怎么给每家分口粮。"),
        say("先前有一年闹饥荒，庾衮曾和乡亲上山捡橡实。他们按长幼排次，把好走的地段让给别人，庾衮自己走险处。那是立寨以前的事。"),
        say("史书还记了他先前照顾孩子的一件事。失去父亲的外甥郭秀，和他的子侄一起生活。遇到吃的、穿的，庾衮常先给郭秀。这是他家里先前的事，书里没有说郭秀那一次也上了禹山。","memory"),
      ],
      actions:[
        control("乡亲就动手了","yushan","civilian","禹山 · 乡亲结寨"),
        camp("堵住小路","堵小路 · 准备修寨"),
        campState("修起寨墙","wall","修寨墙 · 借山地护住村民"),
        campState("架上栅栏","fence","加栅栏 · 逐步围成寨子"),
        campState("不同村里各推","share","墙后是各家 · 各村推人主事"),
        {type:"stronghold-clear",cue:"各按所能分担",place:"yushan"},
        chart("各按所能分担","care",0),
        chart("彼此接济","care",1),
        who("彼此接济","yushan","禹山乡亲","elder","各家互相接济","先前有一年闹饥荒"),
        callout("没有细记寨里每天怎么给每家分口粮","史书写共同分工、相互接济。每户分到多少口粮，没有记下。"),
        chart("按长幼排次","care",2),
        callout("按长幼排次","这是立寨前的一次饥荒。入山捡橡实时，众人分长幼，庾衮把平路让给别人。"),
        chart("失去父亲的外甥郭秀","care",3),
        callout("照顾孩子的一件事","郭秀是庾衮的外甥。照顾衣食是先前的家事。"),
      ],
      sources:[yu,["《阜阳师范学院学报》· 淮北坞壁与地方生产","https://ygx.sxu.edu.cn/db/%E6%9C%9F%E5%88%8A/fysfxyxb-shkxb/fysf2004/0401pdf/040126.pdf#page=3"]],
    },
    {
      ...frame,phase:"action",regionalCamera:go("held",slope,[113.40,34.12,1.07]),
      when:"约301年 · 禹山三次退敌",area:"禹山 · 寨墙内外",
      heading:"外面的人来挑衅，庾衮让守寨人先别放箭",
      caption:"三次退去见本传 · 来路、人数未详",sites:["yushan"],
      opening:"画面随旁白表现守寨人准备、列队和来人退去。",
      spoken:[
        say("山外的人真的来了。庾衮让守寨的人排好队，弓弦拉开，却先不要放箭。对面叫阵，守寨的人站定没有追出去，还回了对方的话。","context"),
        say("《晋书》说，对方见守寨的人有秩序，最后退走了，像这样前后三次。史书没写来的是哪支队伍，也没把他们的来路记下来。图上只在寨外表现来人退去。"),
        say("这几次，山上守住了。可城里的乱事还没有完。后来齐王掌了朝政，庾衮觉得动乱还会再来，带妻子离开了这里。先前跟他上禹山的人后来各去了哪里，传里没有接着写。","resolution"),
      ],
      actions:[
        control("山外的人真的来了","yushan","civilian","禹山 · 守寨"),
        camp("山外的人真的来了","来者到了寨外 · 方向未详"),
        campState("山外的人真的来了","approach","寨外来人 · 数量为示意"),
        campState("先不要放箭","hold","守寨人列队 · 引弓未发"),
        who("庾衮让守寨的人排好队","yushan","庾衮","villager","组织乡亲守寨","带妻子离开了这里"),
        campState("最后退走了","retreat","来人退走 · 《晋书》记前后三次"),
        callout("像这样前后三次","《晋书》只记三次都退走。来者身份、人数和山道未详。"),
        {type:"stronghold-clear",cue:"带妻子离开了这里",place:"yushan"},
        callout("后来各去了哪里","庾衮离开禹山后的去向有记载。同去的乡亲未逐户记。"),
      ],
      sources:[yu,hui,mirror],
    },
    {
      ...frame,phase:"action",regionalCamera:go("linlv",linRoute,[113.78,34.91,1.02]),
      when:"禹山之后 · 林虑与大头山",area:"禹山往北 · 林虑 · 大头山",
      heading:"搬到林虑以后，第二次上山是当地父老提出来的",
      caption:"前后两地隔时相继 · 北迁路线示意",sites:["yushan","linlv","datou"],
      opening:"第一回庾衮带乡亲上禹山。这一回，是林虑父老选了大头山。",
      spoken:[
        say("这一次，跟庾衮往北的是妻子。沿图从禹山到林虑，就到了今天河南林州西边的山地。他把新邻居像旧乡一样对待。过了一年，当地人愿意亲近他，称他庾贤。","context"),
        say("后来，石勒的军队来攻林虑。《晋书》记，先开口建议上山的是当地父老。他们说大头山很险，可以一起依托。于是大家登上大头山，又在山下种粮。"),
        say("粮食还没熟时，就用山里的树实等充饥。第一回他们要一起守山，这一回还要在山下耕作，等收成。庾衮最后一次下山，也正是庄稼快要收的时候。","resolution"),
      ],
      actions:[
        control("跟庾衮往北的是妻子","yushan","civilian","禹山 · 离开旧乡"),
        journey("从禹山到林虑",["yushan","linlv"],"庾衮与妻子 · 往北迁居","civilian","family","后来，石勒的军队"),
        control("河南林州西边的山地","linlv","civilian","林虑 · 今林州西"),
        who("河南林州西边的山地","linlv","庾衮","villager","与妻迁居林虑"),
        pan("先开口建议上山",[113.78,36.07,1.81],"这回是林虑当地父老商议去大头山。"),
        who("先开口建议上山","linlv","林虑父老","elder","提议去大头山","大家登上大头山"),
        journey("大家登上大头山",["linlv","datou"],"林虑乡亲 · 往大头山避兵","civilian","family"),
        control("大家登上大头山","datou","civilian","大头山 · 又一处避难地"),
        who("大家登上大头山","datou","林虑乡亲","elder","一起进山避兵"),
        {type:"field-plot",cue:"又在山下种粮",place:"datou"},
        {type:"field-state",cue:"又在山下种粮",place:"datou",state:"plowing"},
        {type:"field-state",cue:"庄稼快要收",place:"datou",state:"growing"},
        callout("山里的树实等充饥","山下耕种，收成没到，先靠山中的食物接续。"),
      ],
      sources:[yu,linxian,hui],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("remembrance",mountainArea,[113.83,36.26,1.40]),
      when:"西晋末年 · 庾衮与同保者",area:"大头山 · 同守的人与留下的碑记",
      heading:"留下来的碑，记得住庾衮，也能记住一起守山的人吗",
      caption:"大头山按区域标示 · 碑址及避难各户去向未详",sites:["datou","linlv","jinyang"],
      opening:"同守的人来哭庾衮。门人为他立碑。史书对各户只有片段。",
      spoken:[
        say("庄稼将收，庾衮叫一个儿子同他下山。走在半路，他忽然眩晕，坠崖去世。《晋书》写，一起住在山上的人赶来哭他，门人后来为他立了碑。图上只标大头山一带。","context"),
        say("传里还交代了一位家人的去向。庾衮的儿子庾蔑，后来渡江南下，在东晋初年做官。大头山上共保的其他乡亲，家家后来如何，书里没有逐一写。"),
        say("从禹山到大头山，留下记录的，有父老的提议、各家的劳作，也有一场未等到收获的下山。接下来，把时间拨回三百零七年，往北去晋阳，看看刘琨面对的是怎样一座城。","memory"),
      ],
      actions:[
        control("庄稼将收","datou","civilian","大头山 · 庾衮下山"),
        who("庾衮叫一个儿子同他下山","datou","庾衮","villager","同儿子下山","坠崖去世"),
        callout("坠崖去世","《晋书》记他快收获时下山，途中眩晕坠崖。图不标坠崖点。"),
        focus("门人后来为他立了碑","datou","tablet","山中共守者来哭，门人立碑","碑的位置、碑文和乡亲名单没有确认","memory"),
        callout("后来渡江南下","儿子庾蔑后来南渡，哪年、从何渡江，传中未详。"),
        pan("往北去晋阳",[113.42,37.06,.78],"下一篇 · 回到307年，从林虑往北看并州晋阳。"),
        control("往北去晋阳","jinyang","jin","晋阳 · 刘琨到任"),
      ],
      nextTheme:link("emotion-hero-liu-kun","刘琨与晋阳"),
      sources:[yu,linxian,liu],
    },
  ],{shortLabels:true});
}
