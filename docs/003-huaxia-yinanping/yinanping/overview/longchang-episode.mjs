import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const longchangId="emotion-fl-wang-yangming";
export const longchangTitle="王阳明在龙场";

const bio=["《明史》卷一九五 · 王守仁传","https://zh.wikisource.org/wiki/明史/卷195#王守仁"];
const dai=["《明史》卷一八八 · 戴铣传","https://www.shidianguji.com/book/LS0024/chapter/LS0024_763"];
const yearbook=["钱德洪等编《王文成全书》卷三十二 · 年谱","https://zh.wikisource.org/wiki/王文成全書_(四庫全書本)/卷32"];
const hut=["王守仁《何陋轩记》· 《明文海》本","https://www.shidianguji.com/zh/book/SK3310/chapter/1l9hk2gsvvp6b"];
const burial=["王守仁《瘗旅文》","https://zh.wikisource.org/wiki/瘞旅文"];
const road=["周纪焕、周心逸《王阳明在“南宗圣地”衢州行迹考》·《人文中国学报》","https://ejournals.lib.hkbu.edu.hk/index.php/sinohumanitas/article/view/2057"];
const yuanRiver=["沅陵县融媒体中心《龙兴讲寺与虎溪书院》· 红网","https://hn.rednet.cn/content/646741/61/12901365.html"];
const routeBook=["贵州大学出版社《王阳明行踪遗迹》","https://press.gzu.edu.cn/2022/0414/c1504a168503/page.htm"];
const post=["北京大学国家发展研究院 · 明代贵州驿站地理位置信息","https://nsd.pku.edu.cn/docs/2025-12/cfc458f8f33842f3954a8610a5993316.pdf#page=5"];
const later=["段江波《“悟”：一种中国传统道德哲学运思方式》· 引王守仁《朱子晚年定论》序","https://xbzs.ecnu.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=11486#page=5"];
const academy=["李半知《龙冈书院的历史过往》· 贵州大学中国文化书院","https://acc.gzu.edu.cn/2021/0310/c5685a147523/page.htm"];
const relic=["国务院第六批全国重点文物保护单位 · 阳明洞和阳明祠","https://zwgk.mct.gov.cn/zfxxgkml/qt/202012/t20201206_918486.html"];
const guiyouguang=["《明史》卷二八七 · 归有光传","https://zh.wikisource.org/wiki/明史/卷287#歸有光"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],precision,
});
const places={
  beijing:loc("北京 · 正德初年的京师",[116.394,39.924],bio,"王守仁在此任兵部主事并上疏救人。"),
  nanjing:loc("南京 · 戴铣任职与王华任职地",[118.796,32.055],bio,"南京科道戴铣等人被捕。年谱又记王守仁到南京看望父亲王华。","left"),
  hangzhou:loc("钱塘 · 今杭州",[120.16,30.25],road,"年谱记下赴谪过程中途经的钱塘。诗文考订将入黔前一段路线也从此向西标示。","right"),
  quzhou:loc("衢州 · 今浙江衢州城区一带",[118.87,28.94],road,"据年谱、诗作与地方志考订，有经过衢州府、常山等地的节点。","above"),
  guangxin:loc("广信府 · 今江西上饶",[117.964,28.45],road,"赴谪诗记广信元夕。图指府治所在的今日上饶一带。","below"),
  pingxiang:loc("萍乡 · 今江西萍乡",[113.85,27.63],road,"赴谪诗所涉的江西西部地名。","below"),
  liling:loc("醴陵 · 今湖南醴陵",[113.50,27.65],routeBook,"赴谪途中诗题所见地名，在湘赣交界以西。","above"),
  changsha:loc("长沙 · 今湖南长沙",[112.94,28.23],routeBook,"已知的湘江一带行旅节点。图取今城，不指定落脚处。","above"),
  dongting:loc("洞庭湖 · 入沅水前",[112.77,29.01],yuanRiver,"从湘江入洞庭、继而溯沅水。点标湖区，航线仅示意。","above","region"),
  yuanRiver:loc("沅水流域 · 湘西方向",[110.39,28.45],yuanRiver,"以今沅陵一带作参照，不能据此复原入黔时逐日走法。","below","region"),
  longchang:loc("龙场驿 · 今贵阳修文县",[106.592,26.843],post,"按明代驿站地理资料标在今修文。初居地点和驿站建筑范围未详。","right","region"),
  guiyang:loc("贵州城 · 今贵阳城区",[106.71,26.58],academy,"便于看清修文与今贵阳的位置，王守仁后来亦在贵阳讲学。","below"),
  cave:loc("阳明洞与龙冈山 · 今修文",[106.603,26.845],academy,"国保所在一带；图标山上旧址附近，不指认何陋轩初构的地基。","right","region"),
  luling:loc("庐陵 · 今江西吉安",[114.99,27.11],bio,"离开龙场后，王守仁曾任庐陵知县。以今吉安城区作方位参照。","below","region"),
  kunshan:loc("昆山 · 下一篇的旧屋",[120.96,31.38],guiyouguang,"地图从贵州回到江南，以归有光家乡衔接下一篇。","right"),
};
const base={
  map:"ming-beijing",mapLayout:"longchang",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-longchang.svg",cellSize:96,columns:3,
    roles:["scholar","court","villager"],caption:"按身份绘制的示意，非人物真容"},
};
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:longchangId+"-"+id,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
});
const country=[101,23,125.1,43.8];
const westward=[104.5,24.5,122.2,32.1];
const field=[106.14,26.39,107.00,27.18];
const local=lens("post",field,[106.56,26.82,1],"修文龙场在今贵阳西北",[106.55,26.86,.9]);
const pin=(cue,place,label,owner="lc-home")=>({type:"city-control",cue,place,owner,label});
const stage=(cue,state,place="longchang",locate=false)=>({type:"longchang-visual",cue,place,state,locate});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});
const travel=(cue,path,direction,tone,until)=>({
  ...arrow(cue,path,direction,tone,"party",until),compact:true,priorityLabel:true,travelMs:5500,
});

export function longchangEpisode(quote) {
  return episode(places,[
    {
      ...base,physical_map:false,
      regionalCamera:{id:longchangId+"-court",bounds:country,start:[115.08,36.7,.97],compactStart:[115.2,36.7,.90]},
      phase:"opening",when:"1457年之后 · 明武宗正德初年",area:"北京 / 南京 / 贵州龙场",
      heading:"同一座北京，五十年后又有人因上疏获罪",
      opening:"从夺门之变留在京师，将年份推到明武宗朱厚照刚登基的正德初年。",
      caption:"明代底图取1420年例 · 故事在正德初年",
      sites:["beijing","nanjing","longchang"],
      spoken:[
        say("上一回在北京，英宗复位后，于谦被处死。时间往后推约五十年。明朝的国都仍在北京，皇帝已是明武宗朱厚照，年号正德。","context"),
        say("王守仁是浙江余姚人，也就是后来常说的王阳明。他在京师做兵部主事。宦官刘瑾掌权时，南京的戴铣等言官上书，请朝廷留下刘健、谢迁两位大臣，又弹劾宦官高凤。他们被抓。王守仁上疏请求放人，也被打了四十杖，贬到贵州龙场当驿丞。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 明朝京师"),
        stage("年号正德","era","beijing"),
        character("也就是后来常说","beijing","王守仁","scholar","兵部主事 · 号阳明","宦官刘瑾"),
        character("宦官刘瑾掌权","beijing","刘瑾","court","明武宗朝掌权宦官","王守仁上疏"),
        pin("南京的戴铣","nanjing","南京 · 戴铣等任职","lc-past"),
        stage("请朝廷留下","officials","nanjing"),
        stage("他们被抓","detained","nanjing"),
        stage("王守仁上疏","appeal","beijing"),
        stage("四十杖","sentence","beijing"),
        pin("贵州龙场","longchang","龙场 · 贵州谪所","lc-dest"),
      ],
      sources:[bio,dai,yearbook],
    },
    {
      ...base,...lens("south",country,[117.55,34.88,1],"由北京向江南 · 赴谪暂留",[117.2,35.54,.92]),
      phase:"action",when:"1507年 · 离京南下",area:"北京 / 钱塘 / 南京",
      heading:"离京后先到江南，去龙场还有很远",
      opening:"前半程只标文献提到的几个地方。临水遇险在年谱里有记，地图不复原具体海路。",
      caption:"北京至江南为南下方向 · 年谱所记绕行细节另叙",
      sites:["beijing","hangzhou","nanjing"],
      spoken:[
        say("他没能立刻到任。第二年离开北京，先向南到钱塘，也就是今天的杭州。年谱记载，他在江南有一段曲折的行程，又去南京看望在那里任职的父亲王华。","context"),
        say("年谱说他一度借商船离开钱塘。靠岸的确切地点和水上走法难以落实。我们把地图停在钱塘，从他再次启程去贵州的那段路接着看。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 离京"),
        pin("先向南到钱塘","hangzhou","钱塘 · 今杭州"),
        travel("离开北京",["beijing","hangzhou"],"离京南下 · 到钱塘的方向","dispatch","又去南京"),
        pin("又去南京","nanjing","南京 · 探望父亲王华","lc-past"),
        stage("父亲王华","father","nanjing"),
        stage("借商船离开","detour","hangzhou"),
        stage("从他再次启程","west","hangzhou"),
      ],
      sources:[yearbook,road,routeBook,bio],
    },
    {
      ...base,...lens("west",westward,[114.47,28.51,1.04],"浙西、赣西、湖南到贵州",[114.38,28.72,.9]),
      phase:"action",when:"1508年 · 由钱塘启程赴龙场",area:"钱塘 / 衢州 / 广信 / 湘赣交界 / 龙场",
      heading:"从杭州往西，经江西、湖南才走进贵州",
      opening:"虚线串起有记载的地点。从东往西，一段一段走到龙场。",
      caption:"据赴谪诗与研究标节点，虚线只示方向",
      sites:["hangzhou","quzhou","guangxin","pingxiang","liling","changsha","longchang"],
      spoken:[
        say("从钱塘往西，先到浙江的衢州，再到江西广信，就是今天的上饶。他到广信时是元宵节，留下了写这次停留的诗。继续向西，过萍乡，到湖南醴陵。","context"),
        say("再看湘江边的长沙。后来从湖南向西入黔，经过湘西的沅水一带。1508年春天，他抵达龙场，在今天贵阳西北的修文。那里是一处山间驿站。驿丞是管驿站的小官。","action"),
      ],
      actions:[
        pin(null,"hangzhou","钱塘 · 再启程"),
        pin("浙江的衢州","quzhou","衢州 · 浙江西部"),
        travel("浙江的衢州",["hangzhou","quzhou"],"向西 · 钱塘至衢州","dispatch","江西广信"),
        pin("江西广信","guangxin","广信府 · 今上饶"),
        travel("江西广信",["quzhou","guangxin"],"向西 · 衢州入江西","dispatch","继续向西"),
        stage("元宵节","poem","guangxin"),
        pin("过萍乡","pingxiang","萍乡 · 江西西部"),
        pin("湖南醴陵","liling","醴陵 · 入湖南"),
        travel("过萍乡",["guangxin","pingxiang","liling"],"向西 · 广信经萍乡入湖南","dispatch","湘江边的长沙"),
        pin("湘江边的长沙","changsha","长沙 · 湘江边"),
        travel("湘江边的长沙",["liling","changsha"],"向西北 · 醴陵往长沙","dispatch","向西入黔"),
        pin("向西入黔","dongting","洞庭湖 · 湘江入湖","lc-past"),
        pin("沅水一带","yuanRiver","沅水一带 · 湘西方向","lc-past"),
        pin("抵达龙场","longchang","龙场 · 今贵州修文","lc-dest"),
        travel("向西入黔",["changsha","dongting","yuanRiver","longchang"],"向西 · 由湖南入贵州","return"),
        stage("管驿站的小官","job","longchang"),
      ],
      sources:[road,routeBook,yuanRiver,yearbook,post],
    },
    {
      ...base,...local,
      phase:"action",when:"约1508年 · 初到龙场",area:"龙场驿 / 贵阳",
      heading:"最初没有地方安身，随从又病倒了",
      opening:"把地图推近修文一带。山洞和照料随从用场面示意，具体位置和日期不详。",
      caption:"龙场为今修文一带 · 初居和照料位置未详",
      sites:["longchang","guiyang"],
      spoken:[
        say("龙场在今天贵阳的西北。王守仁自己写，刚到时没有房屋可住，先在荆棘丛里找地方栖身。后来挪到东边山峰的石洞，又阴又湿。","context"),
        say("学生编的年谱还记了一件事。跟他来的人都病倒了。他自己劈柴、取水，煮粥喂他们。还唱家乡的曲子，说几句玩笑话，想让他们心里好受一点。年谱没有逐一留下这些病人的姓名。","action"),
      ],
      actions:[
        pin(null,"guiyang","今贵阳 · 方位参照","lc-past"),
        pin(null,"longchang","龙场 · 今修文","lc-dest"),
        stage("荆棘丛里","bush"),
        stage("山峰的石洞","caveHome"),
        character("学生编的年谱","longchang","王守仁","scholar","龙场驿丞","跟他来的人"),
        stage("跟他来的人都病倒","companions"),
        stage("劈柴、取水","water"),
        stage("煮粥喂他们","porridge"),
        stage("唱家乡的曲子","song"),
      ],
      sources:[hut,yearbook,bio],
    },
    {
      ...base,...local,
      phase:"action",when:"龙场谪居时 · 《何陋轩记》",area:"龙场 / 何陋轩",
      heading:"老人和孩子常来看他，乡里人给他盖了屋",
      opening:"看王守仁自己记下的来访、伐木和落成。何陋轩是这里的人一起帮他搭起来的。",
      caption:"王守仁《何陋轩记》· 房屋与人物为示意",
      sites:["longchang"],
      quote,
      spoken:[
        say("地方上的老人和孩子常来看他。这是王守仁在《何陋轩记》里自己写的。","context"),
        say(quote.text,"quote"),
        say("住处欠妥，乡里人一起伐木，给他盖了一间屋。他在屋边种竹子和花草，也在这里和渐渐聚来的学生讲书。屋子取名何陋轩，借的是孔子说的何陋之有。","action"),
      ],
      actions:[
        pin(null,"longchang","龙场 · 来访与讲学","lc-dest"),
        stage("老人和孩子常来看","visitors"),
        {...stage(quote.text,"localWords"),cueKind:"quote",text:quote.text},
        stage("一起伐木","build"),
        stage("种竹子和花草","newHut"),
        stage("学生讲书","students"),
        stage("屋子取名何陋轩","name"),
      ],
      sources:[hut,academy],
    },
    {
      ...base,...local,
      phase:"resolution",when:"谪居期间 · 三种文字的记录",area:"龙场 / 王阳明的自述",
      heading:"后来所谓悟道，他究竟想通了什么",
      opening:"把学生的回忆、王阳明自己的回顾与他后来的讲学分开看。",
      caption:"年谱追记与王守仁后来自述 · 不是同一种记录",
      sites:["longchang"],
      spoken:[
        say("在龙场，他也在想，古书说的格物致知，究竟该从哪里学起。学生编的年谱写他有一晚忽然想通了。所谓龙场悟道，就从这个记述传开。","context"),
        say("简单说，他认为人要学会辨是非、改自己的念头和行为，可以从自己的心做起。他后来回想这段经历，说当时若有所悟，此后又花了两年左右反复体会，拿经书来印证。后来讲得更明白的致良知，也是在往后的岁月里提出的。","resolution"),
      ],
      actions:[
        pin(null,"longchang","龙场 · 求学与省思","lc-dest"),
        stage("格物致知","question"),
        stage("有一晚忽然想通了","night"),
        stage("从自己的心做起","practice"),
        stage("当时若有所悟","recollection"),
        stage("拿经书来印证","reading"),
        stage("往后的岁月","laterStudy"),
      ],
      sources:[yearbook,later,hut],
    },
    {
      ...base,...local,
      phase:"resolution",when:"1509年 · 正德四年秋",area:"龙场驿 / 蜈蚣坡（确址未核定）",
      heading:"他还记下了三个没有走到任所的人",
      opening:"跟着《瘗旅文》读行旅的经过。坡下与埋葬地保留文中的地名，地图不指认具体位置。",
      caption:"王守仁《瘗旅文》· 行旅身份可读，姓名未详",
      sites:["longchang"],
      spoken:[
        say("再看他自己写下的一件事。正德四年秋天，一名小官带着儿子和仆人经过龙场，借住在当地人家。后来消息传回来，三个人在路上相继死去。","context"),
        say("王守仁不知道他们的名字，也不知道他们的家乡。他带了两个童子，去掩埋这三个过路人，还写下《瘗旅文》来祭告。我们今天知道多少，主要靠他留下的这篇文章。","resolution"),
      ],
      actions:[
        pin(null,"longchang","龙场 · 过驿行旅","lc-dest"),
        stage("带着儿子和仆人","travelers"),
        stage("三个人在路上","lostPeople"),
        stage("带了两个童子","burial"),
        stage("写下《瘗旅文》","burialText"),
      ],
      sources:[burial,hut],
    },
    {
      ...base,map:"today",...lens("visit",[104.4,25,123.2,33.4],[108.3,27.22,1],"从今修文到江南 · 旧址与下一篇",[109.0,27.92,.91]),
      phase:"aftermath",eraLabel:"今日寻迹 · 贵州修文",when:"从谪居到后来的书院、碑刻",area:"贵州修文 / 阳明洞 / 昆山",
      heading:"住过的地方，后来有人接着修，也有人接着讲",
      opening:"今天标阳明洞和龙冈书院旧址一带，再沿长江方向进入江南。",
      caption:"修文旧址与后来重建分开标注 · 返江南为叙事转场",
      sites:["cave","luling","kunshan"],
      spoken:[
        say("后来，王守仁离开龙场，到江西庐陵当知县。龙冈山上的讲学处数度毁坏，明代有人重建，清代又有人修祠，把他的诗文刻上墙。今天在贵州修文，可以去看阳明洞和龙冈书院旧址一带。","memory"),
        say("这一篇从一间乡亲搭起来的小屋收尾。接下来把地图转回江南，去昆山看另一间旧屋。归有光在那里写下了他记得的家人。","memory"),
      ],
      actions:[
        pin(null,"cave","修文 · 龙冈山旧址","lc-dest"),
        pin("到江西庐陵","luling","庐陵 · 今江西吉安","lc-past"),
        stage("到江西庐陵","luling","luling"),
        stage("明代有人重建","rebuild","cave",true),
        stage("把他的诗文刻上墙","carving","cave",true),
        pin("可以去看阳明洞","cave","阳明洞 · 龙冈山一带","lc-dest"),
        stage("可以去看阳明洞","relic","cave",true),
        steer("地图转回江南",[115.25,29.83,1.03],"镜头回到江南 · 昆山"),
        pin("去昆山","kunshan","昆山 · 下一篇","lc-past"),
        stage("另一间旧屋","next","kunshan"),
      ],
      relatedStories:[link("emotion-v4-gui-youguang","归有光与《项脊轩志》")],
      sources:[bio,academy,relic,guiyouguang],
    },
  ],{eraLabel:"明 · 正德年间",shortLabels:true});
}
