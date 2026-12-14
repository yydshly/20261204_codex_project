import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {panTerritories} from "./pan-territories.mjs";

export const zhangJuzhengId="emotion-horizon-zhang-juzheng";
export const zhangJuzhengTitle="张居正 · 朝廷的账与江陵的家";

const life=["《明史》卷二一三 · 张居正传","https://zh.wikisource.org/wiki/明史/卷213#張居正"];
const audit=["张居正《请稽查章奏随事考成以修实政疏》","https://zh.wikisource.org/zh-hans/請稽查章奏隨事考成以修實政疏"];
const finance=["《明史》卷七八 · 食货志，赋役","https://zh.wikisource.org/wiki/明史/卷78"];
const treasury=["《大明会典》卷三十 · 户部太仓库","https://ctext.org/wiki.pl?chapter=960561&if=gb&remap=gb"];
const taxStudy=["《文史哲》2013年第1期 · 万历清丈与各地赋役改革","https://www.lhp.sdu.edu.cn/__local/F/4C/6B/A5373E48790310B2C206E7C6567_9B424BBC_E42278.pdf#page=85"];
const confiscation=["《中国文化研究所学报》第53期 · 张居正抄家案考证","https://www.cuhk.edu.hk/ics/journal/articles/v53p109.pdf"];
const record=["《明神宗实录》卷一四七 · 万历十二年朝议","https://www.shidianguji.com/book/LS0026/chapter/1k6q5dg6njkzt"];
const hai=["《明史》卷二二六 · 海瑞传","https://zh.wikisource.org/wiki/明史/卷226#海瑞"];
const house=["荆州古城旅游区 · 张居正故居陈列","https://www.jzgcly.com/"];
const next=["《明神宗实录》卷三六一 · 孙隆、曹时聘奏苏州事件","https://www.shidianguji.com/mid-page/7395681291925979162"];

const loc=(name,coords,source,description,labelSide="right",precision="region")=>({
  ...place(name,coords,source,description,labelSide),precision,
});
const places={
  beijing:loc("京师 · 今北京",[116.398,39.916],life,"宫中、内阁、六部均以京师城区定位，具体递文地点从略。","right","city"),
  jiangling:loc("江陵 · 今荆州古城一带",[112.192,30.352],life,"明代江陵县治与荆州府治同城一带，图标古城区域。","left","city"),
  suzhou:loc("苏州府 · 今苏州旧城",[120.619,31.303],life,"张居正请裁的织造涉及苏、松；也由此衔接下一篇。","left","city"),
  songjiang:loc("松江府 · 今上海松江一带",[121.222,31.007],life,"当时为南直隶松江府。苏、松并称指两个府。","right","city"),
  fuzhou:loc("福州府 · 今福州",[119.300,26.079],taxStudy,"万历七年福州府丈量官民田土，是地方清丈的一处例子。","right","city"),
  shanxi:loc("山西 · 以太原一带标位",[112.55,37.86],taxStudy,"省域示意。张居正死后，山西仍在清丈基础上推行条鞭。","left"),
  nanjing:loc("南京 · 冯保谪居地",[118.796,32.052],life,"《明史》记冯保被贬谪到南京。详细居处未标。","left","city"),
  xiangyang:loc("襄阳 · 明代府城区域",[112.14,32.04],life,"张居正返京途中有过襄阳的记载。点取旧襄阳城。","right","city"),
  nanyang:loc("南阳 · 明代府城区域",[112.54,32.99],life,"张居正返京途中有过南阳的记载。只标履历节点。","right","city"),
  residence:loc("张居正故居陈列 · 荆州古城东门内",[112.209,30.352],house,"取东门内陈列区约位。现有陈列建筑经过恢复建设，不据此指认查抄所到院落。","left"),
  ming1564:loc("明",[109.8,33.3],life,"1564—1578年的明疆域历史地理样本，用于辨认大范围。","left"),
  ming1588:loc("明",[109.8,33.3],life,"1588—1594年样本，用于辨认万历时期大范围，不指认查抄年代的某处边界。","left"),
};
const ming=(year="ming1564")=>({
  contextMap:{replaceTerritories:true,territories:panTerritories,principal:year,references:[
    {place:year,name:"明",idleLabel:"明",color:"#b5694d"},
  ]},initialTerritories:[year],
});
const base={map:"ming-beijing",mapLayout:"zhang-juzheng",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-beijing-defense.svg",cellSize:96,columns:3,
    roles:["official","commander","emperor"],caption:"按身份绘制的人物示意"},
};
const lens=(name,bounds,start,compactStart,locatorOverview)=>({
  regionalCamera:{id:zhangJuzhengId+"-"+name,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext:ming(),
});
const north=lens("court",[108.8,33.4,122.0,43.5],[116.1,40.35,1.06],[115.9,40.65,.92],"北京与各地 · 政令从京师下达");
const central=lens("jiangling",[106.5,27.5,120.7,42.3],[114.1,34.5,1],[114.25,35.5,.90],"北京与荆州，沿湖北向北到河南");
const local=lens("local",[111.44,29.68,113.29,31.18],[112.21,30.43,1.02],[112.22,30.54,.92],"江陵 · 今荆州古城一带");
const pin=(cue,place,label,owner="zj-ming")=>({type:"city-control",cue,place,label,owner});
const stage=(cue,state,place="beijing")=>({type:"zhang-juzheng-visual",cue,state,place,locate:false});
const route=(cue,nodes,direction,traveler="party",until)=>({
  ...arrow(cue,nodes,direction,"planned",traveler,until),compact:true,priorityLabel:true,travelMs:5000,
});
const courtNote="京师与地方按旧地标示 · 公文与人物的位置为示意";

export function zhangJuzhengEpisode(quote) {
  return episode(places,[
    {
      ...base,physical_map:false,...central,...ming(),
      phase:"opening",when:"1572年 · 隆庆末、万历初",area:"北京 / 湖北江陵",
      heading:"从海瑞的奏疏，看到万历初年的内阁",
      opening:"京师在北，张居正的家乡江陵在南。先认清新君、首辅和宫中管事的人。",
      caption:"明疆域采用1564—1578年历史地理样本 · 京师与江陵",sites:["beijing","jiangling"],
      spoken:[
        say("上一回，海瑞在嘉靖末年写奏疏，后来在隆庆朝获释。现在把时间推到一五七二年，仍看北京。隆庆皇帝去世，年少的朱翊钧继位，后来用万历这个年号。","context"),
        say("把地图往南看，长江边的江陵，是张居正的家乡。他早已进京做官，曾给隆庆皇帝讲读。新君继位后，高拱离开内阁，张居正成了居首的大学士，叫首辅。宫里有李太后和掌司礼监的冯保，朝政多交给张居正主持。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 明朝京师"),
        stage("隆庆皇帝去世","succession"),
        character("年少的朱翊钧","beijing","朱翊钧","emperor","万历皇帝 · 年少继位","把地图往南看"),
        {...callout("把地图往南看","镜头向南 · 江陵是张居正的家乡"),view:[112.85,31.82,1.12]},
        pin("长江边的江陵","jiangling","江陵 · 今荆州古城"),
        stage("是张居正的家乡","origin","jiangling"),
        {...callout("新君继位后","镜头回到京师 · 从讲官到首辅"),view:[116.0,38.2,1.14]},
        character("成了居首的大学士","beijing","张居正","official","江陵人 · 明代内阁首辅","宫里有李太后"),
        stage("高拱离开内阁","cabinet"),
        stage("掌司礼监的冯保","authority"),
      ],
      sources:[life,hai],
    },
    {
      ...base,...north,
      phase:"action",when:"1573年 · 万历元年",area:"京师内阁 / 六科 / 各部院与地方",
      heading:"考成法，要追问命令发下去以后怎样了",
      opening:"用三份册子演示立期限、核办结和查迟报。",
      caption:"按考成疏所载次序示意 · 账册为讲解排版",sites:["beijing"],
      spoken:[
        say("张居正说，朝廷下了命令，还要知道底下有没有办。一五七三年，他上疏提出考成。各部院给交办的事定期限，把什么事、该什么时候办完写进册子。地方官办了要回报，完一件，册上销一件。","context"),
        say("一份册在办事的部院，一份交负责稽查的六科，还有一份交内阁备查。地方拖延，部里要查；部里瞒报，由六科查；六科也有漏报，内阁可以追问。这就是考成。它把地方官办事的期限和结果，纳入了朝廷的考核。","action"),
      ],
      actions:[
        pin(null,"beijing","京师 · 内阁发文"),
        stage("有没有办","dispatch"),
        stage("写进册子","deadline"),
        stage("册上销一件","checkoff"),
        stage("一份册在办事的部院","registers"),
        stage("内阁可以追问","review"),
      ],
      sources:[audit,life],
    },
    {
      ...base,...lens("accounts",[112.3,28.9,123.6,42],[117.49,35.35,1.02],[117.40,35.51,.93],
        "京师的太仓银库与江南苏州、松江"),
      phase:"action",when:"万历初年 · 宫用与地方供应",area:"北京太仓银库 / 苏州府 / 松江府",
      heading:"库里进多少，宫里又要用多少",
      opening:"先看京师银库的账，再顺图找到供织造的苏州、松江。",
      caption:"太仓银库属朝廷户部 · 织造线路标两地与京师的关系",sites:["beijing","suzhou","songjiang"],quote,
      spoken:[
        say("考核之外，还有一笔钱。宫里常从户部管的太仓银库取银。张居正把户部呈上的数目给皇帝看，说一年收入赶不上开销，请皇帝把账册放在座旁，按收入多少来花。","context"),
        say("再往南找苏州府和松江府，这两地要为宫廷织造。张居正当面争取，宫廷要求的苏松织造最终减去大半。他借着看到灾情奏报，劝皇帝裁省宫中费用。史书记下了他请裁的这一句。","action"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"beijing","京师 · 户部太仓银库"),
        stage("太仓银库取银","treasury"),
        stage("一年收入赶不上开销","balance"),
        stage("把账册放在座旁","desk"),
        {...callout("再往南找","镜头往南 · 放近苏州府和松江府"),view:[119.75,32.35,1.22]},
        pin("苏州府和松江府","suzhou","苏州府 · 织造"),
        pin("苏州府和松江府","songjiang","松江府 · 织造"),
        stage("要为宫廷织造","weave","suzhou"),
        stage("苏松织造最终减去大半","reduce","suzhou"),
        {...stage(quote.text,"quote"),cueKind:"quote",text:quote.text},
      ],
      sources:[life,treasury],
    },
    {
      ...base,...lens("land",[106.2,22.6,123.2,42.5],[115.56,33.35,.94],[115.33,33.33,.88],
        "以福建福州与山西为例，看地方办法的先后"),
      phase:"action",when:"万历前中期 · 清丈土地与折银",area:"京师 / 福州 / 山西",
      heading:"量清一块田，再看税和差役怎么收",
      opening:"清丈解决册子上有多少地。一条鞭讲的是怎么把税和差役合起来收。",
      caption:"地图标地方实例 · 图内田块、尺和账簿为示意",sites:["beijing","fuzhou","shanxi"],
      spoken:[
        say("朝廷还催地方把田量清楚，重新登册。图上到福建福州。当地在万历七年丈量官田和民田。这叫清丈。土地瞒在册外，官府就少了一部分征收依据。有实力的人拖着不缴，朝廷也命地方追查。《明史》记赋税较能按时交来，国库渐渐充实。","context"),
        say("一条鞭法讲的又是怎么收。把多项税和差役合在一起算，不少项目改收银子。这办法在一些地方早有尝试，万历初年推开，各处做法和时间也不完全一样。张居正死后，北边的山西还有地方在继续推行。","action"),
      ],
      actions:[
        pin(null,"beijing","京师 · 催查登记"),
        {...callout("图上到福建福州","镜头沿东南方向到福建 · 福州府"),view:[118.25,28.3,1.10]},
        pin("到福建福州","fuzhou","福州府 · 清丈实例"),
        route("到福建福州",["beijing","fuzhou"],"京师 → 福州 · 政令下达示意","letter","一条鞭法"),
        stage("丈量官田和民田","survey","fuzhou"),
        stage("土地瞒在册外","unlisted","fuzhou"),
        stage("命地方追查","arrears","fuzhou"),
        stage("国库渐渐充实","receipts","fuzhou"),
        stage("把多项税和差役合在一起算","merge","fuzhou"),
        stage("不少项目改收银子","silver","fuzhou"),
        {...callout("北边的山西","镜头向北 · 比较山西后来推行的时间"),view:[114.4,35.4,.88]},
        pin("北边的山西","shanxi","山西 · 此后仍推行","zj-memory"),
        stage("还有地方在继续推行","continues","shanxi"),
      ],
      sources:[finance,life,taxStudy],
    },
    {
      ...base,...central,
      phase:"action",when:"1577—1578年 · 父丧与夺情",area:"北京 / 江陵 / 襄阳、南阳",
      heading:"父亲去世，朝廷为什么还让他留在任上",
      opening:"先在京师看朝廷的决定和反对者，再沿江陵、襄阳、南阳看返京。",
      caption:"襄阳、南阳见本传 · 线路只示返京的大方向",sites:["beijing","jiangling","xiangyang","nanyang"],
      spoken:[
        say("一五七七年，张居正的父亲去世。按礼，官员要离任守丧。朝廷让他继续当首辅，这叫夺情。他穿素服入阁办事。吴中行、赵用贤等人上疏反对，挨了廷杖，就是在宫廷中受杖责，也被贬斥。","context"),
        say("第二年，朝廷准他回江陵安葬父亲，并定下返朝的时限。《明史》记，他回京时经过襄阳和南阳。有人在江陵治丧，有人还在等京师的公事处理。这次父丧，也让他和反对的大臣之间留下了更深的分歧。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 内阁"),
        stage("按礼，官员要离任守丧","mourning"),
        stage("这叫夺情","stay"),
        stage("吴中行、赵用贤等人上疏反对","dissent"),
        stage("挨了廷杖","penalty"),
        pin("回江陵安葬父亲","jiangling","江陵 · 返乡葬父","zj-memory"),
        {...callout("回江陵安葬父亲","从京师向南看江陵"),view:[112.93,31.90,1.17]},
        pin("经过襄阳","xiangyang","襄阳 · 返京途中"),
        pin("和南阳","nanyang","南阳 · 返京途中"),
        route("经过襄阳",["jiangling","xiangyang","nanyang","beijing"],"由江陵北返 · 方向示意"),
        stage("回京时经过襄阳","return","jiangling"),
      ],
      sources:[life,audit],
    },
    {
      ...base,...central,
      phase:"action",when:"1582—1584年 · 从身后褒赠到追夺",area:"北京 / 南京 / 江陵",
      heading:"朝廷曾以师礼相待，后来翻查他的旧事",
      opening:"比较张居正病逝后的褒赠、冯保被贬与江陵抄家的命令。",
      caption:courtNote,sites:["beijing","nanjing","jiangling"],
      spoken:[
        say("一五八二年，张居正在北京病逝。皇帝从前在赐给他的文书上称他先生，死后起初还给了文忠的谥号。不久，宫里的冯保获罪，被贬到南京，家财也被没收。新的言官开始追论张居正在任时的事。","context"),
        say("有人告发张家收过辽王府的财物。这个辽王府在荆州，和东北的辽东是两回事。朝廷追夺张居正的官爵和谥号。一五八四年，万历帝派内侍张诚、刑部侍郎丘橓等人南下，到江陵清查张家。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 张居正病逝"),
        stage("文忠的谥号","honor"),
        character("冯保获罪","beijing","冯保","official","掌司礼监 · 后被贬南京","被贬到南京"),
        pin("被贬到南京","nanjing","南京 · 冯保谪居","zj-case"),
        route("被贬到南京",["beijing","nanjing"],"南下南京 · 冯保谪居方向","party","有人告发"),
        stage("家财也被没收","fengbao","nanjing"),
        pin("辽王府在荆州","jiangling","荆州 · 辽王府所在","zj-case"),
        stage("有人告发","report"),
        stage("追夺张居正的官爵和谥号","stripped"),
        stage("派内侍张诚、刑部侍郎丘橓","order"),
        route("南下，到江陵",["beijing","jiangling"],"京师 → 江陵 · 奉命查抄"),
      ],
      sources:[life,record,confiscation],
    },
    {
      ...base,...local,
      phase:"resolution",when:"1584年 · 江陵查抄",area:"荆州古城一带 / 张氏家门",
      heading:"钦差还在路上，张家的门已经封了",
      opening:"把地方官封门、奉命清查、家属受讯分开讲。院落与人数图形均为示意。",
      caption:"江陵取古城区域 · 不指认原宅院落 · 数字出自史书",sites:["jiangling"],
      spoken:[
        say("《明史》说，京城来的人还没到，荆州地方官先登记张家人口，把宅门封住。有家人躲在空屋里。等到门再打开，书里记有十余人饿死。那些人多没有留下姓名。","context"),
        say("张居正的长子张敬修，被严刑追问藏银的去向，后来自尽。《明史》说他在逼讯下供出了巨额藏银和牵连的人。供出的数目，与实际查到的财物，是两份不同的记录。","resolution"),
      ],
      actions:[
        pin(null,"jiangling","江陵 · 张家被查","zj-case"),
        stage("先登记张家人口","registerHouse","jiangling"),
        stage("把宅门封住","sealed","jiangling"),
        stage("有十余人饿死","deaths","jiangling"),
        character("长子张敬修","jiangling","张敬修","official","张居正长子 · 曾任礼部主事","《明史》说他"),
        stage("被严刑追问","interrogation","jiangling"),
        stage("后来自尽","son","jiangling"),
        stage("两份不同的记录","different","jiangling"),
      ],
      sources:[life,confiscation,record],
    },
    {
      ...base,...central,
      phase:"resolution",when:"万历十二年之后 · 求缓、发戍与复官",area:"京师 / 江陵",
      heading:"又有人上疏，问这家人还能怎么活",
      opening:"从江陵回看京师。留给老母的田宅、家人的发戍与后来的复官各是不同处置。",
      caption:"去戍地的路线未详 · 复官为朝廷后续决定",sites:["jiangling","beijing"],
      spoken:[
        say("查抄的消息回到北京。申时行和几位大臣上疏，请求放缓。连前面讲治河的潘季驯，也为这家人说话。最终朝廷留一处空宅和十顷田，供张居正的老母生活。弟弟张居易、儿子张嗣修仍被发往远地戍守。","context"),
        say("到了明熹宗朝，朝廷后来恢复张居正的原官，准予葬祭。但失去性命的家人已经回不来了。官衔可以写回文书里，当年封门后发生的事也留在同一篇传里。","resolution"),
      ],
      actions:[
        pin(null,"jiangling","江陵 · 查抄之后","zj-case"),
        pin("消息回到北京","beijing","京师 · 大臣上疏"),
        route("消息回到北京",["jiangling","beijing"],"查抄消息北上 · 回到京师","letter","最终朝廷"),
        stage("申时行和几位大臣","petition"),
        character("潘季驯，也为这家人","beijing","潘季驯","official","时任刑部尚书 · 上疏求缓","最终朝廷"),
        stage("留一处空宅和十顷田","allowance","jiangling"),
        stage("仍被发往远地戍守","exile","jiangling"),
        stage("恢复张居正的原官","restored"),
      ],
      sources:[life,confiscation],
    },
    {
      ...base,map:"today",...lens("memory",[108.7,27.4,123.4,35.8],[116.2,31.64,1.04],[116.1,31.70,.91],
        "荆州古城与苏州 · 当前地名"),fullMapContext:null,
      phase:"aftermath",eraLabel:"今日寻迹",when:"今日 · 江陵的记忆和苏州的下一篇",area:"荆州古城 / 苏州",
      heading:"江陵留下这段家事，苏州还有机户的故事",
      opening:"看荆州古城的纪念陈列，再沿长江方向向东，接到下一篇。",
      caption:"现代点位为纪念陈列区域 · 东移是篇间转场",sites:["residence","suzhou"],
      spoken:[
        say("今天在荆州古城东门内，可以找到以张居正生平为主题的陈列。账册和奏疏留得下改革的办法，史书里也留着江陵家属那一面的记载。两条线都是他身后的一部分。","memory"),
        say("下一篇沿长江方向往东，来到苏州。时间再向后推到万历后期。那时有织造、做工的人，也有人来收税。一次加派和征收，怎么让苏州的机房关了门？","memory"),
      ],
      actions:[
        pin("荆州古城东门内","residence","荆州古城 · 故居陈列","zj-memory"),
        stage("以张居正生平为主题","memory","residence"),
        stage("账册和奏疏留得下","aftermath","residence"),
        {...callout("沿长江方向往东","镜头向东 · 从荆州转到苏州"),view:[119.7,31.48,1.08]},
        pin("来到苏州","suzhou","苏州 · 下一篇"),
      ],
      relatedStories:[link("emotion-folk-ge-cheng","苏州机房关了门")],
      sources:[life,house,next],
    },
  ],{eraLabel:"明 · 万历年间",shortLabels:true});
}
