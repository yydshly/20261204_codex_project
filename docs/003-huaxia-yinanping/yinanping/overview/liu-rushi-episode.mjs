import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const liuRushiId="emotion-v4-liu-rushi";
export const liuRushiTitle="柳如是 · 诗稿与家难";

const works=["《柳如是集》·《湖上草》《东山酬和集》及顾苓《河东君传》","https://zh.wikisource.org/wiki/柳如是集"];
const meeting=["陈寅恪《柳如是别传》第四章 · 半野堂赠答","https://www.aisixiang.com/data/97898.html"];
const dynasty=["《清史稿》卷四八四 · 钱谦益传","https://zh.wikisource.org/zh-hans/清史稿/卷484#钱谦益"];
const nanming=["《续明纪事本末》· 清军入江宁与诸臣迎降","https://taiyi.me/book/index?id=2360578934828781846"];
const chen=["陈寅恪《柳如是别传》第五章 · 南京失守与黄毓祺案","https://www.aisixiang.com/data/97902.html"];
const rumor=["《蘼芜纪闻》引笔记中的水冷说 · 旧刊影印","https://upload.wikimedia.org/wikipedia/commons/6/60/SSID-11335430_蘼蕪紀聞.pdf#page=15"];
const audit=["苏州图书馆研究者卿朝晖 · 水冷说的版本和地点辨析","https://finance.sina.com.cn/jjxw/2025-05-29/doc-ineyfqpt8087848.shtml"];
const caseStudy=["中央研究院《中国文哲研究集刊》第55期 · 黄毓祺案","https://www.litphil.sinica.edu.tw/bulletin/55/55-83-135.pdf#page=1"];
const letter=["陈寅恪《柳如是别传》第五章 · 瞿式耜奏疏所录钱谦益书信","https://www.aisixiang.com/data/97904.html"];
const support=["陈寅恪《柳如是别传》第五章 · 姚志倬与《投笔集》诗注","https://www.aisixiang.com/data/97905.html"];
const yao=["《新亚论丛》· 姚志卓卒年考","https://newasiajournal.org/journal/12/140.pdf#page=1"];
const garden=["苏州市方志馆 · 白茆红豆山庄与钱柳","https://dfzb.suzhou.gov.cn/dfzb/szdq/202301/c8ee017046d14882bc3cc064156b4353.shtml"];
const booklist=["苏州古籍保护网 · 清抄本《绛云楼书目》","https://www.szlib.com/AncientProtection/Home/Details/1105"];
const campaign=["《舟山市志》· 张煌言与1659年长江之役","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/1-2jzzh-2/舟山市志(1989—2005)下卷2.pdf#page=506"];
const family=["陈寅恪《柳如是别传》附《钱氏家难》· 赵管所作《揭》","https://www.xuoda.com/mj/c/cyk/lrs2/300.htm"];
const familyStudy=["王汎森 · 从《柳如是别传》复核家产与索银","https://www.aisixiang.com/data/163773.html"];
const servant=["识典古籍 · 严熊《严白云诗集》记张雍与芙蓉庄","https://www.shidianguji.com/mid-page/7530387630984118310"];
const tomb=["常熟市人民政府 · 钱谦益、柳如是墓","https://www.changshu.gov.cn/zgcs/c100290/202311/857a402f5263405d810bb497f01a1493.shtml"];
const zhang=["杭州文物地图 · 张煌言墓与杭州遇害","https://wbdl.hzwbzx.cn/house?id=71"];

const sites={
  yuyao:place("余姚 · 接黄宗羲篇",[121.18,30.034],garden,"此处只作为从余姚到常熟的导览转场。","right"),
  hangzhou:place("杭州西湖 · 《湖上草》所咏",[120.15,30.25],works,"词诗所见活动地；柳如是的出生地存异说。","left"),
  changshu:place("常熟 · 钱家与半野堂一带",[120.74,31.65],meeting,"半野堂在常熟城内，以县城约位。","left"),
  songjiang:place("松江 · 成婚所记茸城",[121.23,31.00],meeting,"茸城是松江的旧称，取旧城区域。婚舟停泊处未定位。","right"),
  yangzhou:place("扬州 · 清军渡江前所克",[119.42,32.39],nanming,"以扬州城与长江辨认来势，不绘清军精确渡口。","right"),
  nanjing:place("南京 · 南明弘光朝都城",[118.8,32.05],nanming,"南京失守、钱谦益迎降及后来被讯处。池水与狱署的确址均未定位。","left"),
  beijing:place("北京 · 钱谦益北上任职",[116.40,39.91],dynasty,"只表示赴任方向，未复原北上驿路。","right"),
  shanghu:place("尚湖 · 后出笔记所写的地方",[120.686,31.641],audit,"位于常熟。点位用于核对笔记的地理说法。","left"),
  jiangyin:place("江阴 · 黄毓祺故里",[120.28,31.91],caseStudy,"黄毓祺为江阴人。图点为籍贯参照。","right"),
  guilin:place("桂林 · 瞿式耜收到信",[110.29,25.27],letter,"瞿式耜奏疏记胡科到桂林公署。图点为桂林旧城区域。","left"),
  baimao:place("白茆芙蓉庄 · 红豆山庄",[120.879,31.609],garden,"今常熟古里镇芙蓉村红豆山庄区域，取公园范围约位。","right"),
  chongming:place("崇明一带 · 长江口",[121.40,31.63],yao,"只标当时战事所涉区域，古今岸线与岛沙不同。","right"),
  zhenjiang:place("镇江 · 长江南岸",[119.43,32.20],campaign,"1659年郑成功舟师经过并攻取镇江。","right"),
  tombs:place("虞山烧香浜 · 钱柳两墓",[120.709,31.662],tomb,"附近是同列省级文保的两座墓，用合并标记提示。","left"),
};

const context={replaceTerritories:true,territories:{},labelsOnly:true,references:[
  {place:"qing",coords:[118.97,33.05],name:"清军 · 长江北岸",pointOnly:true,tone:"qing",color:"#32685d"},
  {place:"hongguang",coords:[119.24,31.30],name:"南明 · 弘光朝",pointOnly:true,tone:"guard",color:"#934731"},
]};
const base={map:"qing-south",segment:1,physical_map:true,initialTerritories:[],contextMap:context,
  mapLayout:"liu-rushi",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liu-rushi.svg",cellSize:96,columns:4,
    roles:["poet","scholar","official","daughter"],caption:"身份示意剪影"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:liuRushiId+"-"+id,bounds,start,compactStart}});
const jiangnan=lens("jiangnan",[117.93,29.13,122.83,33.14],[120.65,30.92,1],[120.69,31.14,.92]);
const home={...lens("home",[120.39,31.32,121.12,31.98],[120.73,31.64,1],[120.76,31.73,.91]),historicalCoast:true};
const lower=lens("lower",[117.05,29.69,123.0,34.13],[120.14,31.82,1],[120.18,32.03,.92]);
const north=lens("north",[112.1,29.13,123.75,42.1],[119.12,32.64,1.75],[119.08,32.85,1.65]);
const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const power=(cue,...places)=>({type:"territory-context",cue,places});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const route=(cue,path,direction,tone="planned",traveler="party",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3250});
const card=(cue,state,site="changshu")=>({type:"liu-rushi-visual",cue,state,place:site,locate:false,panelHeight:146});
const locality="古城、旧居和江口均以今地约位 · 路线只示方向";
const quit="北上只示方向 · 南京池址未详";

export function liuRushiEpisode(quote){
  const fire=quote?.text ?? "庚寅冬，绛云楼不戒于火。";
  return episode(sites,[
    {
      ...base,...jiangnan,phase:"opening",when:"1630年代末 · 江南",area:"余姚 / 杭州西湖 / 常熟",
      heading:"到常熟以前，柳如是已经有自己的诗集",caption:"江南活动地取诗题可核之处 · 不标出生地",
      opening:"接余姚的著书故事。先看她写过的西湖，再向北去常熟。",
      sites:["yuyao","hangzhou","changshu"],
      spoken:[
        say("黄宗羲篇末，我们从余姚向北看常熟。这回把时间拨回明朝末年，先往西看一眼杭州。柳如是写过雨中游断桥，也把跟江南朋友往来的诗、信留了下来。","context"),
        say("她早年在江南歌伎行中生活，写诗、填词，也懂书法。诗集《湖上草》题着柳隐如是。当时也有人称她河东君，听见这三个字，说的也是她。带着这些诗再向北，就到了她去访钱谦益的常熟。"),
      ],
      actions:[
        power(null),
        mark(null,"yuyao","余姚 · 接黄宗羲篇"),
        orient("先往西看一眼杭州","向西 ← 余姚转看西湖 · 导览转场",[120.35,30.45,1.02]),
        mark("雨中游断桥","hangzhou","杭州西湖 · 断桥一带"),
        card("雨中游断桥","bridge","hangzhou"),
        character("她早年在江南","hangzhou","柳如是","poet","诗人、词人，也以河东君署名","带着这些诗再向北"),
        card("《湖上草》题着柳隐如是","signature","hangzhou"),
        orient("带着这些诗再向北","向北 ↑ 西湖转看常熟 · 导览转场",[120.55,31.22,1.04]),
        mark("她去访钱谦益的常熟","changshu","常熟 · 下一站"),
      ],sources:[works,meeting,tomb],
    },
    {
      ...base,...jiangnan,phase:"action",when:"1640年冬—1641年夏",area:"常熟半野堂 / 松江",
      heading:"她把诗带到半野堂，他用同一组韵脚作答",caption:locality,
      opening:"从赠诗和答诗认两位作者，再向东南找婚事见于记载的松江。",
      sites:["changshu","songjiang"],
      spoken:[
        say("一六四〇年冬，柳如是乘小船到常熟，去半野堂拜访钱谦益。钱谦益是常熟人，中过进士，在江南以文章闻名。柳如是赠诗，开头写，声名真似汉扶风。钱谦益用相同的韵脚回了一首，后来收进《东山酬和集》。"),
        say("现存的诗题能够对上这次拜访；陈寅恪还从诗文考出，两人在这以前已有接洽。下一年夏天，他们在松江成婚，旧记说婚事在船上举行。后来两人在常熟唱和，也一起读书、校书。"),
      ],
      actions:[
        power(null),
        mark(null,"changshu","常熟 · 半野堂一带"),
        character("柳如是乘小船到常熟","changshu","柳如是","poet","1640年冬到半野堂访友并赠诗","钱谦益是常熟人"),
        card("乘小船到常熟","visit"),
        character("钱谦益是常熟人","changshu","钱谦益","scholar","明万历进士，常熟文人","现存的诗题"),
        card("柳如是赠诗","gift"),
        card("用相同的韵脚","reply"),
        mark("他们在松江成婚","songjiang","松江 · 茸城成婚"),
        orient("他们在松江成婚","东南 ↘ 从常熟看松江 · 婚舟确址未详",[121.12,31.13,1.06]),
        card("婚事在船上举行","marriage","songjiang"),
      ],sources:[works,meeting,tomb],
    },
    {
      ...base,...north,phase:"action",when:"1645年 · 弘光朝覆亡",area:"扬州 / 南京 / 北京",
      heading:"清军渡江以后，钱谦益北上，柳如是留在南京",caption:quit,
      opening:"先沿长江认扬州和南京，再看两个人分别去了哪里。",
      sites:["yangzhou","nanjing","beijing"],
      spoken:[
        say("北京失守后，南明福王朱由崧在南京即位，年号弘光。钱谦益在南京做礼部尚书，柳如是也在这里。一六四五年，清军在多铎指挥下攻克扬州，渡过长江，来到南京。弘光朝很快垮了。"),
        say("钱谦益和其他明朝官员迎降，后来到北京做了清朝的礼部侍郎。顾苓的传记记载，柳如是没有随他北上，仍留在南京。钱谦益任职不久便辞官回来。"),
      ],
      actions:[
        power(null,"hongguang"),
        mark(null,"nanjing","南京 · 南明弘光朝","guard"),
        mark("在南京即位","nanjing","南京 · 福王即位","guard"),
        orient("攻克扬州","先看扬州，再沿长江向南京",[119.18,32.60,1.92]),
        power("清军在多铎指挥下","hongguang","qing"),
        mark("攻克扬州","yangzhou","扬州 · 清军攻下","qing"),
        route("渡过长江",["yangzhou","nanjing"],"西南 ↙ 渡江进南京 · 方向示意","advance","column","弘光朝很快"),
        mark("弘光朝很快垮了","nanjing","南京 · 弘光朝覆亡","qing"),
        power("弘光朝很快垮了","qing"),
        card("其他明朝官员迎降","surrender","nanjing"),
        route("到北京做了",["nanjing","beijing"],"北上 ↑ 钱谦益赴任 · 方向示意","planned","party","柳如是没有随他北上"),
        orient("到北京做了","向北 ↑ 看钱谦益赴任，再回南京看柳如是",[117.95,36.14,1.02]),
        mark("到北京做了","beijing","北京 · 钱谦益赴任","qing"),
        character("柳如是没有随他北上","nanjing","柳如是","poet","顾苓记她仍留在南京","钱谦益任职不久"),
        orient("仍留在南京","向南 ↓ 视线回到南京，柳如是留在这里",[118.94,32.60,1.66]),
        card("仍留在南京","separate","nanjing"),
      ],sources:[dynasty,nanming,chen,tomb],
    },
    {
      ...base,...lower,phase:"action",when:"回看1645年 · 两种记载",area:"南京 / 常熟尚湖",
      heading:"传记里的南京，与笔记里的尚湖",caption:"顾苓记事 / 后出笔记 · 具体池址不详",
      opening:"把相隔的两处同时标在地图上，分开读近时传记与后出的“水太凉”故事。",
      sites:["nanjing","shanghu"],
      spoken:[
        say("顾苓是钱谦益的门人。他写的《河东君传》说，南京失守时，柳如是劝钱谦益以死守节。钱谦益不肯；她一度想投水，被人拦住。顾苓交代自己从谁那里听说此事，传记里没有水太凉这句话。"),
        say("再看后来流传的《扫轨闲谈》。这篇笔记把地点放在常熟尚湖，说钱谦益伸手试水，嫌冷没跳。陈寅恪指出，那时二人都在南京，尚湖却在常熟。我们把这句放在传闻一边；早期传记说的池子到底在哪儿，也没有确址。"),
      ],
      actions:[
        power(null),
        mark(null,"nanjing","南京 · 传记所记处"),
        card("他写的《河东君传》","biography","nanjing"),
        mark("常熟尚湖","shanghu","常熟尚湖 · 笔记所写处"),
        card("把地点放在常熟尚湖","anecdote","shanghu"),
        card("那时二人都在南京","compare","nanjing"),
      ],sources:[chen,rumor,audit],
    },
    {
      ...base,...lower,phase:"action",when:"1640年代后期 · 黄毓祺案",area:"江阴 / 常熟 / 南京",
      heading:"钱谦益遭逮讯，柳如是带病跟去",caption:"案发年月的记载有出入 · 赴南京只标方向",
      opening:"江阴是黄毓祺的故里，南京是钱谦益受审处。随后翻到他自己的诗序。",
      sites:["jiangyin","changshu","nanjing"],
      spoken:[
        say("辞去清朝官职后，钱谦益又卷入黄毓祺案。黄毓祺是江阴人，起兵反清。清方后来追究钱谦益和他有无联系，把钱谦益带到南京讯问。官书记的被捕时间与钱自己的记载有出入。"),
        say("钱谦益在《和东坡西台诗韵》序里说，柳如是当时病得卧床，仍起身跟去，表示愿上书替他承担罪责。钱谦益后来获释归里。诗序给了我们柳如是跟去的证据；营救过程里交过什么钱，这一篇没有写。"),
      ],
      actions:[
        power(null),
        mark(null,"changshu","常熟 · 钱谦益归里"),
        mark("黄毓祺是江阴人","jiangyin","江阴 · 黄毓祺故里"),
        character("黄毓祺是江阴人","jiangyin","黄毓祺","official","江阴人，起兵抗清","把钱谦益带到南京"),
        route("把钱谦益带到南京",["changshu","nanjing"],"西北 ↖ 钱谦益赴南京受讯","custody","party","官书记的被捕时间"),
        mark("带到南京讯问","nanjing","南京 · 钱谦益受讯","qing"),
        card("官书记的被捕时间","arrest","nanjing"),
        character("仍起身跟去","nanjing","柳如是","poet","钱谦益自记：她带病随行，愿上书","钱谦益后来获释"),
        card("仍起身跟去","witness","nanjing"),
        route("获释归里",["nanjing","changshu"],"东南 ↘ 南京回常熟","planned","party"),
      ],sources:[dynasty,chen,caseStudy],
    },
    {
      ...base,...lens("letter",[107.2,22.45,123.0,33.60],[116.1,28.33,1],[115.8,28.8,.91]),
      phase:"action",when:"1649年 · 一封信到了桂林",area:"江南 / 广西桂林",
      heading:"钱谦益写信议抗清，胡科把信送到桂林",caption:"图示江南与桂林的方位 · 行路细节未详",
      opening:"从常熟把地图拉到桂林，看信去了哪里、送到谁手里。",
      sites:["changshu","guilin"],
      spoken:[
        say("一六四九年，钱谦益写信给自己的门生瞿式耜。瞿式耜正在广西桂林，为南明永历朝守城。他在奏疏里记下，家仆胡科来探亲，带来了老师的手信。"),
        say("钱谦益把局势比作下棋，在信里分轻重缓急，提出几种用兵办法。瞿式耜把信里的意思奏报给永历帝。我们知道是谁把信交到了桂林，胡科一路经过什么地方，奏疏没有写。"),
      ],
      actions:[
        power(null),
        mark(null,"changshu","常熟 · 钱谦益故乡"),
        orient("正在广西桂林","西南 ↙ 从江南看广西桂林",[114.44,27.90,1.01]),
        mark("正在广西桂林","guilin","桂林 · 南明守城","guard"),
        character("瞿式耜正在广西桂林","guilin","瞿式耜","official","钱谦益门生，南明永历朝留守桂林","家仆胡科"),
        card("家仆胡科","courier","guilin"),
        card("把局势比作下棋","strategy","guilin"),
      ],sources:[letter,garden],
    },
    {
      ...base,...lens("river-mouth",[120.26,31.04,122.03,32.24],[120.96,31.66,1.02],[120.96,31.75,.92]),historicalCoast:true,phase:"action",when:"1650年代 · 白茆与长江口",area:"常熟城 / 白茆芙蓉庄 / 崇明一带",
      heading:"书楼失火以后，柳如是还出资助募",caption:"藏书和出资取传记、诗注 · 交接线路未详",
      opening:"先看常熟城的绛云楼，再往城东看白茆。随后拉开地图看长江口的崇明。",
      sites:["changshu","baimao","chongming"],
      spoken:[
        say("一六五〇年，常熟城里的绛云楼失火，钱家的许多藏书毁了。顾苓把这件事记进《河东君传》。"),
        ...(quote?[say(fire,"quote")]:[]),
        say("后来两人移居城东白茆的芙蓉庄，就是红豆山庄。钱谦益的《投笔集》诗注说，抗清将领姚志卓筹募一支队伍时，柳如是曾拿出财物资助。诗里提到饰物，注里记的是她出资。"),
        say("姚志卓后来在攻崇明的战事中死去。崇明在长江入海处。柳如是把财物在哪里交给他，诗注没有说。地图只标白茆和崇明，不连成一条运送路线。"),
      ],
      actions:[
        power(null),
        mark(null,"changshu","常熟城 · 绛云楼一带"),
        card("绛云楼失火","fire"),
        ...(quote?[{type:"float",voice:true,cueKind:"quote",cue:fire,until:"后来两人移居"}]:[]),
        mark("城东白茆的芙蓉庄","baimao","白茆 · 芙蓉庄"),
        card("就是红豆山庄","villa","baimao"),
        character("柳如是曾拿出财物资助","baimao","柳如是","poet","钱谦益诗注记她出资助募","姚志卓后来"),
        card("柳如是曾拿出财物资助","funds","baimao"),
        orient("崇明在长江入海处","向东 → 白茆往长江口找崇明",[121.27,31.66,1.06]),
        mark("攻崇明的战事","chongming","崇明一带 · 姚志卓所战"),
        card("攻崇明的战事中死去","yao","chongming"),
      ],sources:[works,booklist,garden,support,yao],
    },
    {
      ...base,...lower,phase:"action",when:"1659年 · 长江之役",area:"长江口 / 镇江 / 南京 / 白茆",
      heading:"战事进了长江，又写进《投笔集》",caption:"舟师进退与诗里的愿望分开显示",
      opening:"辨认已经讲过的长江之役，读钱谦益如何用诗写两人关心的战局。",
      sites:["chongming","zhenjiang","nanjing","baimao"],
      spoken:[
        say("把白茆放回长江地图。一六五九年，郑成功和张煌言的船队进入长江，拿下镇江，兵临南京，最后未能攻下。钱谦益后来用杜甫《秋兴》的韵写这一时期的战事，收入《投笔集》。"),
        say("他在诗里还写，柳如是也挂念海上局势，消息来了，两人一起谈。诗和诗注能告诉我们钱柳在关注什么、资助过谁；有些联络做到了哪一步，不能从一句诗推出来。"),
      ],
      actions:[
        power(null),
        mark(null,"baimao","白茆 · 红豆山庄"),
        route("船队进入长江",["chongming","zhenjiang","nanjing"],"向西 ← 自江口入长江，趋南京","advance","boat","最后未能攻下"),
        mark("拿下镇江","zhenjiang","镇江 · 舟师攻取","guard"),
        mark("兵临南京","nanjing","南京 · 清军仍守","qing"),
        card("最后未能攻下","campaign","nanjing"),
        card("收入《投笔集》","collection","baimao"),
        card("也挂念海上局势","poems","baimao"),
      ],sources:[campaign,support,garden],
    },
    {
      ...base,...home,phase:"aftermath",when:"1664年 · 钱氏家难",area:"常熟 / 白茆芙蓉庄",
      heading:"钱谦益死后，索银的人找上了柳如是和女婿",caption:"遗嘱与申诉取自《钱氏家难》所录文书",
      opening:"用亲属关系图交代哪几个人被卷入，再看申诉里具体写了什么。",
      sites:["changshu","baimao"],
      spoken:[
        say("一六六四年，钱谦益在常熟去世。柳如是和女儿、女婿赵管还在治丧。按赵管事后写的申诉，钱曾、钱谦光等人上门逼索钱财，有人逼问管家张国贤的妻儿，要他们说出银子放在哪儿。"),
        say("赵管说，来人还要他传话，让柳如是拿出三千两银子，不然就威胁把夫妻俩赶出去。柳如是留下遗嘱，在这场逼迫中自尽。女儿和赵管事后各写下申诉，把母亲遭遇的事留在纸上。","resolution"),
      ],
      actions:[
        power(null),
        mark(null,"changshu","常熟 · 钱氏家难"),
        mark("女婿赵管","baimao","芙蓉庄 · 赵管夫妇其后所居"),
        card("女儿、女婿赵管","family"),
        character("女婿赵管","baimao","赵管","official","柳如是的女婿，留下申诉","钱曾、钱谦光等人"),
        character("钱曾、钱谦光等人","changshu","钱曾","scholar","赵管的申诉指认参与逼索的族人","逼问管家张国贤"),
        card("逼问管家张国贤","servants"),
        card("三千两银子","demand"),
        card("柳如是留下遗嘱","will"),
        card("事后各写下申诉","petition"),
        character("事后各写下申诉","changshu","柳如是的女儿","daughter","家难后写下《孝女揭》"),
      ],sources:[family,familyStudy,tomb],
    },
    {
      ...base,...home,phase:"aftermath",when:"家难之后 · 重访芙蓉庄",area:"白茆芙蓉庄",
      heading:"庄园已分出去一半，老仆张雍还在门口",caption:"严熊的诗和题序提供后访记录",
      opening:"由赵管夫妇的申诉转到严熊的来访。庄园的分割用简图说明。",
      sites:["baimao"],
      spoken:[
        say("后来，钱谦益的旧门人严熊到芙蓉庄找赵管。他没见到赵管，却写下庄园已经割了一半给别人。老仆张雍还住在门口，和他相认。"),
        say("张雍告诉严熊，庄里的红豆树又开过花。严熊离开时，老仆拿几粒红豆送他。女儿、女婿后来完整的经历，这些材料没有留下；能看到的是，钱家原来的庄园已经分了，旧人还记着它。","memory"),
      ],
      actions:[
        power(null),
        mark(null,"baimao","白茆 · 严熊访问芙蓉庄"),
        card("庄园已经割了一半","divided","baimao"),
        character("老仆张雍还住在门口","baimao","张雍","official","严熊来访时尚居芙蓉庄门首","严熊离开时"),
        card("红豆树又开过花","bean","baimao"),
      ],sources:[servant,garden,family],
    },
    {
      ...base,...jiangnan,contextMap:null,map:"today",segment:0,phase:"aftermath",when:"今日寻迹 · 常熟虞山与杭州",area:"虞山 / 杭州",
      heading:"从河东君的墓碑，回到她写过的诗",caption:"墓地为今日寻迹 · 杭州接张煌言篇",
      opening:"先在常熟辨认两墓与书名，再回杭州接下一篇。",
      sites:["tombs","hangzhou"],
      relatedStories:[link("emotion-v4-zhang-huangyan","张煌言 · 杭州遇害")],
      spoken:[
        say("今天到常熟虞山，可在烧香浜找到分别安葬的两座墓。柳如是那一座，碑上写着河东君之墓。墓碑留下了名字，《湖上草》和《东山酬和集》留下了她看过什么、怎么回诗，也留下她来往过的人。","memory"),
        say("把地图拉回杭州。还是一六六四年，曾和郑成功同入长江的张煌言被押到这里。下一篇，看看他为何解散旧部，最后又留下了哪几首诗。","transition"),
      ],
      actions:[
        mark(null,"tombs","虞山烧香浜 · 钱柳两墓"),
        card("碑上写着河东君之墓","tomb","tombs"),
        card("《湖上草》和《东山酬和集》","survive","tombs"),
        orient("把地图拉回杭州","向南 ↓ 从常熟转看杭州 · 接张煌言",[120.44,30.80,1.04]),
        mark("张煌言被押到这里","hangzhou","杭州 · 下一篇张煌言"),
        focus("最后又留下了哪几首诗","hangzhou","book","下一篇 · 张煌言","从长江旧事回到杭州"),
      ],sources:[works,tomb,zhang],
    },
  ],{eraLabel:"明末清初",shortLabels:true});
}
