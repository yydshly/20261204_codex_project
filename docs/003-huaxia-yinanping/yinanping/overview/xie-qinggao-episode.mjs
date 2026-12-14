import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const xieQinggaoId="emotion-qing-xie-hailu";
export const xieQinggaoTitle="谢清高与《海录》";

const preface=["杨炳南《海录序》 · 海难、通译与嘉庆庚辰澳门相遇","https://zh.wikisource.org/zh-hans/海錄/序"];
const book=["《海录》上卷 · 万山至越南海路及咭囒丹所载商船分工","https://zh.wikisource.org/zh-hans/海錄/上卷"];
const edition=["识典古籍 · 咸丰辛亥《海山仙馆丛书》本《海录》","https://www.shidianguji.com/zh/book/CADAL01020765/chapter/1kzuuy7ak50za"];
const archives=["澳门文化局《文化杂志》 · 刘迎胜《谢清高与居澳葡人》","https://www.icm.gov.mo/rc/viewer/10039/686"];
const names=["崔彦《〈海录〉所记婆罗洲语言研究》 · 书中西南海的旧译与今地","https://jier.um.edu.my/index.php/joss/article/download/11254/7672#page=2"];
const islands=["珠海市住房和城乡建设局 · 珠江口外万山列岛的地望","https://zjj.zhuhai.gov.cn/zjj/xwdt/gzdt/content/post_3734893.html"];
const suzhou=["苏州图书馆 · 沧浪亭《浮生六记》版本展","https://www.szlib.com/AncientProtection/Home/Details/1238"];
const humentown=["中国国家博物馆 · 虎门一号销烟池出土铺地石","https://www.chnmuseum.cn/zp/zpml/gmww/202104/t20210402_249493.shtml"];

const places={
  suzhou:place("苏州沧浪亭 · 接陈芸篇",[120.627,31.297],suzhou,"转场从陈芸篇末的版本展到澳门，是导览视线的移动。","right"),
  jiaying:place("嘉应州 · 今广东梅州一带",[116.12,24.30],archives,"李兆洛序记他是嘉应州金盘堡人。地图标今梅州一带，未定位故居。","right"),
  macao:place("澳门半岛 · 通译与口述处",[113.549,22.199],preface,"杨炳南序记三人在澳门相见。图点指澳门半岛，谈话地点未详。","left"),
  estuary:place("珠江口 · 广州通往南海",[113.72,22.49],islands,"标示珠江口开阔水域，与澳门、万山群岛对读。","above"),
  wanshan:place("万山群岛 · 书中的出海参照",[113.72,21.94],islands,"以大万山岛一带代表群岛。书中没有逐一标出停泊处。","right"),
  qizhou:place("海南东北外海 · 书称七洲洋",[111.74,19.98],book,"以海南岛东北外海作方位参考，只画《海录》的走向。","right"),
  lingshui:place("陵水外海 · 海南东南",[110.45,18.27],book,"标书中自海南岛东侧南下的方向，连线不代表实测航迹。","right"),
  vietnamCoast:place("越南中部沿海 · 书过会安、顺化一带",[108.51,16.10],book,"标海岸外的大致终点，不指定靠泊、遇难或救起地点。","left"),
  hue:place("顺化 · 越南中部",[107.59,16.46],book,"《海录》万山条以会安、顺化一带作越南沿岸的参照。","left"),
  hoian:place("会安 · 越南中部沿海",[108.33,15.88],book,"标会安旧城附近。大致走向在外海止步。","right"),
  vietnam:place("越南 · 海路区域参照",[105.0,19.0],book,"只标政权的大致区域。","left"),
  siam:place("暹罗 · 泰国中部一带",[100.55,13.76],book,"书中暹罗以今泰国中部作大致方位参照。","left"),
  kelantan:place("咭囒丹 · 今吉兰丹方向",[102.24,6.04],names,"按今马来半岛东岸吉兰丹一带定位，故事段落只标条目地望。","right"),
  humen:place("虎门 · 下一篇",[113.67,22.83],humentown,"按东莞虎门销烟池旧址附近定位。林则徐的禁烟发生在1839年。","right"),
};

const base={map:"qing",segment:0,mapLayout:"xie-qinggao",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-xie-qinggao.svg",cellSize:96,columns:3,
    roles:["sailor","scholar","visitor"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:xieQinggaoId+"-"+id,bounds,start,compactStart}});
const coast=lens("coast",[108.5,19.2,125.2,34.5],[117.0,25.85,.97],[117.35,26.6,.92]);
const delta=lens("delta",[111.55,20.30,117.6,25.55],[114.07,22.86,1.05],[114.25,23.36,.91]);
const voyages=lens("voyages",[97.6,11.9,118.5,25.2],[109.4,18.62,1.02],[109.45,19.32,.94]);
const peninsula=lens("peninsula",[95.3,2.9,112.7,20.3],[104.55,10.25,.99],[104.35,11.4,.94]);
const local=lens("local",[112.32,21.26,115.18,23.53],[113.67,22.22,1.01],[113.68,22.54,.94]);
const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const panel=(cue,state,site="macao")=>({type:"xie-hailu-visual",cue,state,place:site,locate:false,panelHeight:148});

export function xieQinggaoEpisode(){
  return episode(places,[
    {
      ...base,...coast,phase:"opening",when:"乾隆至嘉庆 · 从苏州转到珠江口",area:"苏州 / 广东嘉应州 / 澳门",
      heading:"从苏州的书页，转到澳门的一位水手",
      caption:"乾嘉格局取1820年例 · 转场不代表人物行程",
      opening:"先看江南和广东海岸的方位，再把澳门、珠江口和嘉应州分清。",
      sites:["suzhou","macao","estuary","jiaying"],
      spoken:[
        say("上篇在苏州读沈复的书。这次把地图沿海岸拉向西南，来到清代广东的珠江口。澳门在河口西侧。再往广东内陆的东北方向看，今天的梅州一带，当时叫嘉应州。","context"),
        say("嘉应有个水手，叫谢清高。青年时他随商船出海，后来双眼失明，在澳门过日子。一份序文让我们知道他怎么讲海上的事，几份官府公文又留下了他在岸上的生计。先从杨炳南记下的一场海难说起。"),
      ],
      actions:[
        mark(null,"suzhou","苏州 · 接陈芸篇"),
        orient("沿海岸拉向西南","西南 ↙ 从苏州转到澳门 · 导览转场",[115.6,24.49,1.08]),
        mark("清代广东的珠江口","estuary","珠江口"),
        mark("澳门在河口西侧","macao","澳门 · 河口西侧","qing"),
        mark("当时叫嘉应州","jiaying","嘉应州 · 今梅州","qing"),
        character("叫谢清高","jiaying","谢清高","sailor","嘉应人，早年随商船出海","一份序文"),
        panel("一份序文","sources"),
      ],sources:[preface,archives,islands,suzhou],
    },
    {
      ...base,...delta,phase:"action",when:"乾隆年间 · 早年随商船出海",area:"广东海岸 / 南海方向",
      heading:"海上遇险，有人把他救到另一条船上",
      caption:"海难及搭救经过据杨炳南序 · 地点、船名和施救者未详",
      opening:"地图只标广东沿海和南海方向。换船的经过在示意画上讲。",
      sites:["jiaying","macao","estuary","wanshan"],
      spoken:[
        say("杨炳南说，年轻的谢清高跟着商人往南海去。船遇风翻了，一条外洋商船上的人救起他，他便跟那条船做买卖。序文没有写沉船的位置，也没有留下救他的人和船的名字。"),
        say("他此后随船来往各处。按杨炳南的说法，他在外多年，学各地的说话，记沿岸的岛屿、关口和物产。书序把这段经历记作十四年，但没有逐年列出航程。要看他熟悉怎样的海路，可以翻到《海录》的开头。"),
      ],
      actions:[
        mark(null,"jiaying","嘉应州 · 水手的家乡","qing"),mark(null,"macao","澳门 · 珠江口西侧"),
        orient("跟着商人往南海去","南 ↓ 广东沿海通向南海 · 海难处未详",[114.04,22.29,1.06]),
        panel("船遇风翻了","storm","wanshan"),
        panel("救起他","rescue","wanshan"),
        panel("没有留下救他的人","unknown","wanshan"),
        panel("学各地的说话","voyages","wanshan"),
        panel("十四年","fourteen","wanshan"),
      ],sources:[preface,edition,archives],
    },
    {
      ...base,...voyages,phase:"action",when:"《海录》上卷 · 读万山条",area:"珠江口 / 海南东侧 / 越南中部沿海",
      heading:"从万山往西南，水手怎么认方向",
      caption:"虚线据万山条示意走向 · 无法还原谢清高的单次航迹",
      opening:"先说明岛群两面怎么避风，随后沿书里的南洋出海走向标出岸边。",
      sites:["macao","wanshan","qizhou","lingshui","hue","hoian"],
      spoken:[
        say("《海录》从珠江口外的万山写起。岛群能遮风。书上说，西南风急时，船到东面的港湾避风。东北风急时，就躲到西面的港湾。船靠哪边，要看风是从哪边吹来的。"),
        say("出了万山，书上说往西南过七洲洋，再沿海南岛东侧经过陵水外海。借东北风，船可到越南中部，远望会安和顺化一带。这条虚线跟的是书里描述的走向。谢清高哪一年走过哪一段，书没有一笔笔记下来。"),
      ],
      actions:[
        mark(null,"macao","澳门","qing"),
        mark("从珠江口外的万山","wanshan","万山群岛 · 珠江口外","qing"),
        panel("西南风急时","southwest","wanshan"),
        panel("东北风急时","northeast","wanshan"),
        panel("出了万山","close","wanshan"),
        {...arrow("出了万山",["wanshan","qizhou","lingshui","vietnamCoast"],"西南 ↙ 万山至越南沿岸 · 书载走向示意","planned","boat"),
          travelMs:9600,travelerCount:1,compact:true,priorityLabel:true,directionOverall:true},
        mark("过七洲洋","qizhou","七洲洋 · 海南东北外海"),
        mark("经过陵水外海","lingshui","陵水外海 · 海南东南"),
        mark("会安和顺化","hoian","会安"),mark("会安和顺化","hue","顺化"),
        panel("书没有一笔笔记下来","chart","vietnamCoast"),
      ],sources:[book,edition,islands],
    },
    {
      ...base,...peninsula,phase:"action",when:"《海录》上卷 · 读咭囒丹条",area:"越南 / 暹罗 / 马来半岛东岸",
      heading:"谁看罗盘，谁掌舵，谁在舱口收货",
      caption:"图示三种岗位 · 姓名与配员未载",
      opening:"先看咭囒丹在马来半岛的位置，再在同一艘示意商船上对照三项船上工作。",
      sites:["vietnam","siam","kelantan"],
      spoken:[
        say("再沿书页往下翻。越南以西是暹罗，约当今天泰国一带。再向南是马来半岛。书上用三个近音字，记下了马来半岛东岸的吉兰丹。谢清高在这条下面讲，商船是怎么分工的。"),
        say("伙长看罗盘，给船指方向。太工掌舵，让船按这个方向走。清丁守在舱口，记货物何时装上去、何时卸下来。船主出钱租船、买货，海上事由水手办。书页留下了这些活的名字，那些人自己的名字没有写下来。"),
      ],
      actions:[
        mark(null,"vietnam","越南 · 地望参照"),
        mark("越南以西是暹罗","siam","暹罗 · 今泰国一带"),
        mark("东岸的吉兰丹","kelantan","咭囒丹 · 吉兰丹"),
        panel("商船是怎么分工的","deck","kelantan"),
        panel("伙长看罗盘","compass","kelantan"),
        panel("太工掌舵","rudder","kelantan"),
        panel("清丁守在舱口","cargo","kelantan"),
        panel("那些人自己的名字","crew","kelantan"),
      ],sources:[book,edition,names],
    },
    {
      ...base,...local,phase:"action",when:"晚年在澳门 · 据序文与官府公文",area:"澳门半岛 / 珠江口西侧",
      heading:"回到岸上，他靠什么维持生活",
      caption:"通译见序文 · 铺屋与房租纠纷见清代公文",
      opening:"把镜头拉回澳门。用并排的两条记载看岸上的生计。",
      sites:["macao","estuary"],
      spoken:[
        say("再回到澳门。谢清高后来失明，不能继续出海。杨炳南的序说，他在这里替人通译，也就是在说不同语言的人之间传话。"),
        say("官府公文还留下另一条线索。谢清高在澳门租过一间铺屋，摆卖杂货。嘉庆年间，他和葡萄牙商人有借款、房租纠纷。双方的公文留下他怎样讨还借款，也留下清朝香山县怎样交涉。今天仍不知道，他最后有没有拿回本金。"),
      ],
      actions:[
        mark(null,"estuary","珠江口"),mark("再回到澳门","macao","澳门 · 岸上营生","qing"),
        character("谢清高后来失明","macao","谢清高","sailor","旅居澳门，失明后不再操舟","官府公文"),
        panel("替人通译","interpreter"),
        panel("摆卖杂货","store"),
        panel("借款、房租纠纷","debt"),
        panel("有没有拿回本金","uncertain"),
      ],sources:[preface,archives],
    },
    {
      ...base,...local,phase:"action",when:"1820年春 · 嘉庆二十五年",area:"澳门半岛 / 谈话确址未详",
      heading:"谢清高开口，杨炳南把海路记成了书",
      caption:"相遇和笔录经过见杨炳南序 · 音译为书中用字",
      opening:"三位同乡在澳门相遇。把口述者、见证者和执笔人分开，再看地名怎么写下。",
      sites:["macao","estuary"],
      spoken:[
        say("一八二零年春，嘉应同乡杨炳南和李秋田到澳门，遇见谢清高。三人谈起海上的事。谢清高想把平生的阅历传下去，请杨炳南记下来。于是谢清高讲，杨炳南把所谈的事一条条写下，题作《海录》。"),
        say("碰到没法直接写成汉字的外地名字，杨炳南就找读音相近的字。刚才说的吉兰丹，在书里就这样留了下来。我们今天读到纸上的字，也还能看见两个不同的角色，一个说自己的见闻，一个负责听和写。"),
      ],
      actions:[
        mark(null,"macao","澳门 · 1820年春","qing"),
        panel("杨炳南和李秋田","meeting"),
        character("和李秋田到澳门","macao","李秋田","visitor","嘉应同乡，与杨炳南同游澳门","遇见谢清高"),
        character("遇见谢清高","macao","谢清高","sailor","口述者，想把海上阅历留下","题作《海录》"),
        panel("请杨炳南记下来","dictation"),
        character("一条条写下","macao","杨炳南","scholar","执笔者，按条记录并题作《海录》","两个不同的角色"),
        panel("题作《海录》","book"),
        panel("读音相近的字","pronunciation"),
      ],sources:[preface,edition,archives],
    },
    {
      ...base,...local,phase:"aftermath",when:"1821年以后 · 从《海录》接到虎门",area:"澳门 / 珠江口 / 虎门",
      heading:"水手离开了，他讲过的海路还在书里",
      caption:"刊本、档案与序文各有能说明的范围",
      opening:"从谢清高身后读到刊本与使用者，再沿珠江口北上认虎门。",
      sites:["macao","estuary","humen"],
      relatedStories:[link("emotion-exp-lin-zexu","林则徐到虎门")],
      spoken:[
        say("据后来的序文，谢清高在一八二一年去世。《海录》留下了刻本。今天还能看到一八五一年海山仙馆丛书本上的序和目录。书里有亲历的见闻，也有转述的消息。哪一处是他亲自到过的，还要看原文有没有交代。","resolution"),
        say("后来魏源编《海国图志》，用到过《海录》。林则徐也读过这本书。","memory"),
        say("下一篇还在这片水域，沿珠江口往北看东莞虎门。那时已经是一八三九年，林则徐到虎门主持销烟。","transition"),
      ],
      actions:[
        mark(null,"macao","澳门 · 《海录》口述处","qing"),
        panel("一八二一年去世","death"),
        panel("一八五一年海山仙馆","edition"),
        panel("也有转述的消息","distinction"),
        panel("魏源编《海国图志》","readers"),
        orient("沿珠江口往北","北 ↑ 珠江口上游 · 接东莞虎门",[113.66,22.55,1.0]),
        mark("东莞虎门","humen","虎门 · 珠江口北侧","qing"),
        focus("一八三九年","humen","book","下一篇 · 林则徐","1839年 · 虎门销烟"),
      ],sources:[edition,archives,humentown],
    },
  ],{eraLabel:"乾隆至道光初",shortLabels:true});
}
