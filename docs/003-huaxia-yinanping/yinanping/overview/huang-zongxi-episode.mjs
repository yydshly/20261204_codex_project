import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const huangZongxiId="emotion-v4-huang-zongxi";
export const huangZongxiTitle="黄宗羲 · 一卷旧稿怎样写完";

const book=["黄宗羲《明夷待访录》· 题辞、原君、原法、学校","https://zh.wikisource.org/wiki/明夷待訪錄"];
const bio=["《清史稿》卷四八〇 · 黄宗羲传","https://zh.wikisource.org/wiki/清史稿/卷480#黃宗羲"];
const resistance=["国立政治大学论文库 · 黄宗羲的生平与时代背景","https://ah.lib.nccu.edu.tw/bitstream/140.119/33604/5/53020105.pdf#page=25"];
const classic=["《尚书纂传》卷二十二 · 洪范","https://zh.wikisource.org/wiki/尚書纂傳_(四庫全書本)/卷22"];
const yi=["《周易》· 明夷","https://zh.wikisource.org/wiki/周易/明夷"];
const gu=["识典古籍 · 《明夷待访录》卷首顾宁人书","https://www.shidianguji.com/book/CADAL02091844/chapter/1mlyih17l1r1v"];
const editions=["黄灵庚《黄宗羲〈留书〉版本考》· 郑氏父子校订","https://m.thepaper.cn/newsDetail_forward_28771072"];
const banpu=["宁波晚报 · 半浦二老阁与郑氏藏书","https://daily.cnnb.com.cn/nbwb/html/2023-10/28/content_1378782.htm"];
const cadal=["大学数字图书馆国际合作计划 · 《海山仙馆丛书》所收道光本","https://cadal.edu.cn/cardpage/bookCardPage?source=hj&ssno=01020696"];
const xiang=["俞国林 · 《湘报》售书广告与梁启超的回忆","https://m.thepaper.cn/newsDetail_forward_9519442"];
const ruzang=["北京大学《儒藏》编纂与研究中心 · 《明夷待访录》整理本","https://ruzang.pku.edu.cn/info/1053/1985.htm"];
const site=["温岭市地方志编纂室 · 余姚黄宗羲文化园及父子墓","https://tzsz.zjtz.gov.cn/art/2025/7/3/art_1229142710_58906645.html"];
const nextSource=["常熟市人民政府 · 钱谦益、柳如是墓","https://www.changshu.gov.cn/zgcs/c100290/202311/857a402f5263405d810bb497f01a1493.shtml"];

const sites={
  anping:place("安平 · 接郑成功篇",[120.16,23.001],site,"由上一篇的热兰遮堡转看浙东。这是叙事转场。","left"),
  nanjing:place("南京 · 南明弘光朝所在",[118.8,32.05],bio,"1645年清军入南京；浙东随后拥立鲁王监国。","left"),
  yuyao:place("余姚 · 黄宗羲故乡",[121.18,30.034],bio,"余姚为作者籍贯和归乡范围。题辞中的旧居、雨窗未定位。","right"),
  qiantang:place("钱塘江下游一带",[120.54,30.28],bio,"江上防线只标河段约位，不标精确渡口。","left"),
  shaoxing:place("绍兴 · 鲁王监国",[120.58,30.01],resistance,"浙东诸军拥立鲁王朱以海监国。","left"),
  siming:place("四明山 · 部众退入",[121.13,29.71],bio,"《清史稿》记黄宗羲在四明山结寨，曾在杖锡寺驻兵；图标山地一带。","left"),
  coast:place("浙东外海 · 鲁王辗转处",[122.24,29.93],bio,"海上行止多次变化，取浙东外海作方向参照。","right"),
  jimen:place("蓟门 · 今北京一带",[116.4,39.90],gu,"顾炎武信中说过蓟门时遇黄宗羲门人。这里只标大致区域。","right"),
  banpu:place("慈溪半浦 · 二老阁",[121.426,29.943],banpu,"旧属慈溪，今宁波江北区慈城镇。图点是村落约位。","right"),
  guangzhou:place("广州府番禺 · 道光刻本",[113.26,23.13],cadal,"馆藏著录为番禺潘氏。用广州区域标刊刻者所在地。","left"),
  changsha:place("长沙 · 《湘报》售书",[112.94,28.23],xiang,"《湘报》光绪二十四年载售书广告。图标长沙范围。","right"),
  changshu:place("常熟 · 接柳如是篇",[120.74,31.65],nextSource,"常熟关联钱谦益与柳如是的生活和墓地。","left"),
};

const context={replaceTerritories:true,territories:{},labelsOnly:true,references:[
  {place:"qing",coords:[119.40,31.27],name:"清 · 已进入江南",pointOnly:true,tone:"qing",color:"#35695d"},
  {place:"lu",coords:[120.50,29.47],name:"南明 · 鲁王监国",pointOnly:true,tone:"guard",color:"#934731"},
]};
const base={map:"qing-south",segment:1,physical_map:true,initialTerritories:[],contextMap:context,
  mapLayout:"huang-zongxi",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:huangZongxiId+"-"+id,bounds,start,compactStart}});
const coast=lens("coast",[114.5,21.75,125.4,33.82],[120.8,27.05,1],[120.2,27.45,.92]);
const zhejiang=lens("zhejiang",[119.20,28.89,122.97,30.99],[121.06,29.96,1.04],[121.04,30.03,.9]);
const home={...lens("home",[120.50,29.42,121.99,30.63],[121.17,30.04,1],[121.18,30.15,.9]),historicalCoast:true};
const readers=lens("readers",[106.4,20.9,126.4,42.46],[117.6,33.5,1],[117.8,33.9,.90]);
const returnNorth=lens("return",[118.63,28.64,123.03,32.48],[120.62,30.32,1],[120.60,30.45,.9]);
const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const power=(cue,...places)=>({type:"territory-context",cue,places});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const route=(cue,path,direction,tone="retreat",traveler="party",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3000});
const card=(cue,state,site="yuyao")=>({type:"huang-zongxi-visual",cue,state,place:site,locate:false,panelHeight:142});
const setting="清初江南 · 用城点和江段示局势，行路为走向示意";
const reading="余姚用于定位 · 题辞中的故居和雨窗确址未详";

export function huangZongxiEpisode(quote){
  return episode(sites,[
    {
      ...base,...coast,phase:"opening",when:"1644—1645年 · 明清易代",area:"安平 / 南京 / 余姚",
      heading:"从海上的安平，回到浙东余姚",caption:setting,
      opening:"先从安平沿海岸向北找余姚，再把时间拨回南京失守前后。",
      sites:["anping","nanjing","yuyao"],
      spoken:[
        say("上一站在安平，看郑成功怎样从海上拿下一座城。这一站只移动地图，沿海岸往北，去浙江余姚。看一个也曾参加抗清的人，后来怎么把想说的话写成书。","context"),
        say("黄宗羲是余姚人。父亲黄尊素做过监察官，因弹劾魏忠贤死在狱中。黄宗羲年轻时曾进京替父申冤。明朝丢了北京以后，南明朝廷一度设在南京。到一六四五年，清军进了南京，他回到家乡。"),
      ],
      actions:[
        power(null),
        mark(null,"anping","安平 · 接郑成功篇"),
        orient("沿海岸往北","转场向北 ↑ 从安平看浙江 · 不是人物行程",[120.47,27.93,1.06]),
        mark("去浙江余姚","yuyao","余姚 · 黄宗羲故乡"),
        character("黄宗羲是余姚人","yuyao","黄宗羲","official","余姚人，曾入京为父申冤"),
        card("父亲黄尊素","father"),
        card("明朝丢了北京以后","court","nanjing"),
        mark("南明朝廷一度设在南京","nanjing","南京 · 南明弘光朝","guard"),
        power("清军进了南京","qing"),
        mark("清军进了南京","nanjing","南京 · 清军进城","qing"),
      ],sources:[bio,resistance],
    },
    {
      ...base,...zhejiang,phase:"action",when:"1645—1646年及其后 · 浙东与海上",area:"绍兴 / 钱塘江 / 四明山",
      heading:"钱塘江防线崩溃，部众退入四明山",caption:setting,
      opening:"绍兴在江南，四明山在余姚以南。分开看江上防守、退入山里和鲁王出海。",
      sites:["shaoxing","qiantang","yuyao","siming","coast"],
      spoken:[
        say("孙嘉绩、熊汝霖等人在绍兴拥立鲁王朱以海监国，意思是由这位明朝宗室主持政事。钱塘江是他们防清军南下的屏障。黄宗羲召集乡里子弟，号世忠营，加入浙东的抗清队伍。"),
        say("第二年，江上的防线崩溃。鲁王去了海上，黄宗羲带余部退入四明山，结寨驻守。《清史稿》说，他让部下善待山民，但有人不听。山民怕被牵连，烧了营寨，部将茅翰、汪涵死在那里。"),
        say("黄宗羲后来又到海上追随鲁王。抗清队伍相继失势，他回到余姚侍奉母亲，著书、讲学。慢慢有读书人来向他请教。","resolution"),
      ],
      actions:[
        power(null,"qing"),
        mark("在绍兴拥立","shaoxing","绍兴 · 鲁王监国","guard"),
        character("鲁王朱以海监国","shaoxing","朱以海","official","明宗室，在绍兴主持政事","钱塘江是"),
        power("在绍兴拥立","qing","lu"),
        mark("钱塘江是","qiantang","钱塘江 · 江上防线","guard"),
        mark("召集乡里子弟","yuyao","余姚 · 世忠营集结","guard"),
        card("号世忠营","camp"),
        power("江上的防线崩溃","qing"),
        mark("江上的防线崩溃","qiantang","钱塘江 · 防线崩溃","qing"),
        route("鲁王去了海上",["shaoxing","coast"],"向东 → 鲁王转往海上","retreat","boat","黄宗羲带余部"),
        mark("鲁王去了海上","coast","浙东外海 · 鲁王辗转","guard"),
        route("带余部退入四明山",["yuyao","siming"],"向南 ↓ 余姚一带退入四明山","retreat","party","山民怕被牵连"),
        mark("退入四明山","siming","四明山 · 余部入山","guard"),
        card("山民怕被牵连","mountain","siming"),
        mark("回到余姚侍奉母亲","yuyao","余姚 · 返乡著述","reference"),
        card("有读书人来向他请教","teaching"),
      ],sources:[bio,resistance],
    },
    {
      ...base,...home,phase:"action",when:"1660年代初 · 火后重见旧稿",area:"余姚 · 故居范围",
      heading:"火后整理残书，那一卷还在船舱",caption:reading,
      opening:"屏幕上的书页和船舱按题辞示意，蓝水与故居之间的行程未定位。",
      sites:["yuyao"],
      spoken:[
        say("题辞里，黄宗羲回忆：有一年夏天，他列出治国的办法，才写了几篇便遇上火灾，停了笔。后来他从文中叫作蓝水的地方回到故居，整理剩下的书。"),
        say("这才发现，那一卷没有丢，原来还在运送行李的船舱底。儿子知道稿子没写完，就请他写下去。题辞只写儿子某某，没有留下姓名。船在哪里停过，故居是哪一间，文字也没说。"),
      ],
      actions:[
        power(null),
        mark(null,"yuyao","余姚 · 归乡范围"),
        card("列出治国的办法","draft"),
        card("遇上火灾","fire"),
        card("整理剩下的书","baggage"),
        card("原来还在运送行李的船舱底","hull"),
        character("儿子知道稿子没写完","yuyao","题辞中的儿子","resident","黄宗羲未写出劝他完稿的是哪位儿子","题辞只写"),
        card("就请他写下去","son"),
      ],sources:[book,ruzang],
    },
    {
      ...base,...home,phase:"action",when:"1663年 · 癸卯题辞",area:"余姚 · 雨窗续稿",
      heading:"他重新提笔，等将来有人肯来问",caption:reading,
      opening:"由旧稿转到癸卯题辞。书名的意思从作者引用的典故讲起。",
      sites:["yuyao"],
      spoken:[
        say("题辞署癸卯，也就是一六六三年。黄宗羲写到，农历十月有雨，他重新在窗前提笔。他借古书里的一个故事说明为什么还要写：商朝亡后，周武王去向箕子请教怎样治理天下。"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("书名里的明夷出自《周易》，有光明被遮住的意思。黄宗羲年纪大了，仍希望将来有人肯问、肯听，这就是书名里待访的意思。眼下用不上，也可以把这些意见留下。"),
      ],
      actions:[
        power(null),
        mark(null,"yuyao","余姚 · 作者故乡"),
        character("黄宗羲写到","yuyao","黄宗羲","official","癸卯十月，在题辞里回忆续稿","周武王去向箕子"),
        card("农历十月有雨","rain"),
        card("周武王去向箕子","classic"),
        ...(quote?[{type:"float",voice:true,cueKind:"quote",cue:quote.text,until:"书名里的明夷"}]:[]),
        card("有光明被遮住的意思","mingyi"),
        card("书名里待访的意思","book"),
      ],sources:[book,classic,yi,ruzang],
    },
    {
      ...base,...home,phase:"action",when:"读《原君》《原法》",area:"余姚 · 书中问题",
      heading:"君主为天下办什么，法又在护着谁",caption:"书页是讲解排版 · 篇名取自原书",
      opening:"翻到《原君》和《原法》，跟着旁白看箭头怎样改变指向。",
      sites:["yuyao"],
      spoken:[
        say("翻开《原君》。黄宗羲问，一国有办不成的公共事务，有解除不了的祸害，设立君主原是为了什么？他回答，君主该替天下办这些事。到了后世，却往往成了天下人为君主一家辛劳。"),
        say("再读《原法》。他把两种立法摆在一起：一种顾着天下人怎么过日子，一种先想着怎样保住一家人的权位。他批评后面这一种。纸上的问题很直白：这条法出来，先护着的是谁？"),
      ],
      actions:[
        power(null),
        mark(null,"yuyao","余姚 · 作者故乡"),
        card("翻开《原君》","ruler"),
        card("成了天下人为君主一家辛劳","private"),
        card("再读《原法》","law"),
      ],sources:[book,ruzang],
    },
    {
      ...base,...home,phase:"action",when:"读《学校》",area:"余姚 · 书中问题",
      heading:"天子说是，学校还能不能说不是",caption:"学校画面是原书设想 · 无对应的历史办学事件",
      opening:"看《学校》从教育士人讲到公议政事，再看这些主张的范围。",
      sites:["yuyao"],
      spoken:[
        say("还有一篇叫《学校》。黄宗羲说，学校除了教书育人，还应当有地方议论政事。连天子说的对不对，也该有人公开议论。他设想地方官来学校听意见，有了过失，可以在这里被指出。"),
        say("书里还议宰相、选官、田地和赋税，多半是想改变当时朝廷办事的规矩。黄宗羲仍在讨论怎样约束有君主的朝廷。后来的人怎样借这本书说自己的事，要到晚清再看。"),
      ],
      actions:[
        power(null),
        mark(null,"yuyao","余姚 · 作者故乡"),
        card("还有一篇叫《学校》","school"),
        card("连天子说的对不对","discuss"),
        card("书里还议宰相","contents"),
      ],sources:[book,ruzang],
    },
    {
      ...base,...readers,phase:"aftermath",when:"清初 · 门人与传本",area:"余姚 / 蓟门 / 半浦",
      heading:"一个门人把书拿出来，顾炎武在北方读到了",caption:"只标有记录的读书与传本地点 · 不连成单一运书路线",
      opening:"从余姚把图拉远，找顾炎武信里写的蓟门，再看稿本后来由谁续存。",
      sites:["yuyao","jimen","banpu"],
      spoken:[
        say("书写完后，有人拿到了传本。顾炎武在信里说，他经过蓟门时见到黄宗羲的一位门人。那人把《待访录》拿出来，他读了又读，还写信给黄宗羲，拿自己的《日知录》和书里的主张对读。","memory"),
        say("黄宗羲去世后，往回看浙东。郑性把黄氏遗书收进半浦的二老阁，半浦在今天宁波江北区。他和儿子郑大节校订过《明夷待访录》，留下了二老阁刻本。传本要走得远，先得有人肯收、肯校。"),
      ],
      actions:[
        power(null),
        mark(null,"yuyao","余姚 · 作者故乡"),
        orient("他经过蓟门时","往北 ↑ 找顾炎武信里的蓟门",[117.78,34.80,1]),
        mark("他经过蓟门时","jimen","蓟门 · 今北京一带"),
        character("顾炎武在信里说","jimen","顾炎武","official","《日知录》作者，由黄宗羲门人得见此书","黄宗羲去世后"),
        card("他读了又读","reader","jimen"),
        orient("往回看浙东","转向东南 ↘ 找今宁波江北区的半浦",[120.60,31.25,1.65]),
        mark("半浦的二老阁","banpu","半浦 · 二老阁"),
        card("他和儿子郑大节","editors","banpu"),
      ],sources:[gu,editions,banpu,ruzang],
    },
    {
      ...base,...readers,phase:"aftermath",when:"1849年、1898年 · 道光刻本与晚清书市",area:"广州番禺 / 长沙",
      heading:"番禺有了刻本，长沙报上登出售书消息",caption:"广州与长沙是两个版本传播节点 · 不连作一条运书路线",
      opening:"先指广东的实际著录，再北转长沙的《湘报》广告。",
      sites:["guangzhou","changsha"],
      spoken:[
        say("往南看广东。有书目著录，一八四九年，番禺潘氏把它收入《海山仙馆丛书》，留下刻本。再往北看长沙，一八九八年的《湘报》上，也登了新刻《明夷待访录》的售书消息。"),
        say("梁启超后来回忆，在长沙时务学堂教书的时候，他跟同事常谈这本书。晚清有人从里头读出限制君权的意思，再拿它讨论民权；梁启超回忆里的印数说法不一。能查到的那张广告，连每部多少钱都写了。","memory"),
      ],
      actions:[
        power(null),
        orient("往南看广东","向南 ↓ 先找广州番禺",[115.6,28.8,1]),
        mark("番禺潘氏","guangzhou","番禺 · 1849年潘氏刻本"),
        card("收入《海山仙馆丛书》","reprint","guangzhou"),
        mark("再往北看长沙","changsha","长沙 · 1898年《湘报》"),
        card("售书消息","newspaper","changsha"),
        character("梁启超后来回忆","changsha","梁启超","official","在长沙时务学堂任教时与同事谈这本书","晚清有人"),
        card("连每部多少钱都写了","price","changsha"),
      ],sources:[cadal,xiang,ruzang],
    },
    {
      ...base,...returnNorth,contextMap:null,map:"today",segment:0,phase:"aftermath",when:"今日寻迹 · 余姚与常熟",area:"余姚 / 常熟",
      heading:"从余姚的故乡，转到江南另一户人家",caption:"文化园用于寻迹 · 向北过杭州湾接常熟",
      opening:"回到余姚纪念地。随后沿时间回到清初，把视线转向常熟。",
      sites:["yuyao","changshu"],
      relatedStories:[link("emotion-v4-liu-rushi","柳如是 · 钱谦益死后")],
      spoken:[
        say("今天在余姚，可以走到黄宗羲文化园、访父子墓，也可以在整理本里读他的书。当初那一卷是儿子请父亲写完的。清初的门人、后来的刻书人和晚清读者，又一站一站把它递给了别人。","memory"),
        say("从余姚往北，跨过杭州湾看常熟。下一篇把时间拨回清初，去看柳如是。改朝换代以后，她要面对的，也是怎样把一家人的日子接下去。","transition"),
      ],
      actions:[
        mark(null,"yuyao","余姚 · 文化园与父子墓寻迹"),
        card("在整理本里读他的书","today"),
        orient("跨过杭州湾看常熟","向北 ↑ 余姚转看常熟 · 导览转场",[120.70,31.05,1.02]),
        mark("跨过杭州湾看常熟","changshu","常熟 · 下一篇"),
        focus("去看柳如是","changshu","book","下一篇 · 柳如是","明清之际，回到常熟的钱柳一家"),
      ],sources:[site,ruzang,nextSource],
    },
  ],{eraLabel:"清初",shortLabels:true});
}
