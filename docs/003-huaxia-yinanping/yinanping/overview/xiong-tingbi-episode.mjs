import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const xiongTingbiId="emotion-v4-xiong-tingbi";
export const xiongTingbiTitle="熊廷弼 · 身后近四年，才准归葬";

const ming=["《明史》卷二五九 · 熊廷弼、王化贞附传","https://zh.wikisource.org/wiki/明史/卷259"];
const plans=["《明熹宗实录》卷十二 · 熊廷弼与王化贞各陈守策","https://www.shidianguji.com/book/LS0026/chapter/1k6tp3febzpr9"];
const verdict=["《明熹宗实录》卷二十一 · 广宁失守会审","https://www.shidianguji.com/book/LS0026/chapter/1k6tp3yj2g2sl"];
const geography=["《大明一统志》卷二十五 · 辽东都指挥使司各卫","https://zh.wikisource.org/zh-hans/明一統志_(四庫全書本)/卷25"];
const rivers=["盘山县人民政府 · 辽河入海旧河道与三岔河","https://www.panshan.gov.cn/2022_04/06_15/content-371887.html"];
const cemetery=["《江夏县志》卷十五 · 纸坊驿熊廷弼墓","https://www.shidianguji.com/book/NLG312001077281/chapter/1llrw2e06dhke"];
const park=["武汉市江夏区人民政府 · 熊廷弼公园","https://www.jiangxia.gov.cn/mljx_22450/jxmp/rwjg/202407/t20240724_2433047.shtml"];
const court=["《明史》卷三〇五 · 魏忠贤传","https://zh.wikisource.org/wiki/明史/卷305#魏忠賢"];
const zuo=["《明史》卷二四四 · 左光斗传","https://zh.wikisource.org/wiki/明史/卷244#左光斗"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({...place(name,coords,source,description,labelSide),precision});
const places={
  beijing:loc("京师 · 今北京",[116.398,39.916],ming,"追究广宁失守、天启五年处刑与崇祯年间请求归葬的朝廷所在地。","left"),
  shanhaiguan:loc("山海关 · 今秦皇岛山海关",[119.756,40.013],geography,"由辽西退回关内的门户。"),
  shenyang:loc("沈阳 · 1621年失守",[123.454,41.795],ming,"旧城一带。沈阳、辽阳失守发生在广宁之前。"),
  liaoyang:loc("辽阳 · 1621年失守",[123.182,41.274],ming,"明辽东一处军政重镇，城点取今辽阳旧城。"),
  guangning:loc("广宁 · 今辽宁北镇旧城",[121.791,41.596],geography,"明代广宁卫城。此篇的广宁在辽西，即今辽宁北镇。","left"),
  youtun:loc("右屯 · 今辽宁凌海右卫一带",[121.528,41.111],geography,"广宁右屯卫。熊廷弼部驻扎所涉地，取今右卫镇附近。","right","region"),
  liaohe:loc("辽河下游 · 古今河道有变",[122.34,41.03],rivers,"以辽河旧下游一带标防河方向。今河道历经整治和改道；不指认六座营寨位置。","right","region"),
  dalinghe:loc("大凌河下游一带 · 会合点约位",[121.40,41.18],ming,"《明史》称两人在大凌河相遇，未说明哪一处渡口。","left","region"),
  qiantun:loc("前屯 · 今绥中前卫一带",[120.025,40.19],geography,"袁崇焕后来到前屯安置失业辽人。居民的逐户去处未详。","right","region"),
  jiangxia:loc("江夏纸坊一带 · 旧志所记归葬地",[114.321,30.352],cemetery,"《江夏县志》载墓在纸坊驿。只标纸坊一带，不把公园点当作原墓坐标。","left","region"),
  park:loc("熊廷弼公园 · 今武汉江夏青龙路",[114.317,30.336],park,"据江夏区政府所载纸坊城南青龙水库旁定位，标公园区域。","right","region"),
  tongcheng:loc("桐城 · 左光斗家乡",[116.951,31.036],zuo,"旧城一带，标左光斗被捕前的故乡。","right"),
  ming1626:loc("明",[115.8,37.1],atlas,"1626年例，供辽东战事前后辨认明朝方位。","left","region"),
  jin1626:loc("后金",[125.0,43.0],atlas,"1626年例；单个城点的易手仍按对应历史年份展示。","right","region"),
  joseon1622:loc("朝鲜",[127.4,38.6],atlas,"1622年例，置于鸭绿江以东作为区位参照。","right","region"),
};

const frontier={
  initialTerritories:["ming1626","jin1626","joseon1622"],
  contextMap:{replaceTerritories:true,territories:lateMingTerritories,principal:"ming1626",
    references:[{place:"ming1626",name:"明",idleLabel:"明",color:"#b5694d"},
      {place:"jin1626",name:"后金",idleLabel:"后金",color:"#866984"},
      {place:"joseon1622",name:"朝鲜",idleLabel:"朝鲜",color:"#6b8b83"}]},
};
const base={map:"qing-before",mapLayout:"xiong-tingbi",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"按身份绘制的示意人物"}};
const camera=(key,bounds,start,compactStart)=>({regionalCamera:{id:xiongTingbiId+"-"+key,bounds,start,compactStart}});
const lens=(key,bounds,start,compactStart,locatorOverview,fullMapContext=frontier)=>({
  ...camera(key,bounds,start,compactStart),physical_map:true,
  contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext,
});
const wide=camera("entry",[112.7,36.5,130.2,46.2],[122.08,41.63,1.01],[122.44,42.15,.9]);
const middle=lens("appointments",[119.0,39.3,124.2,43.03],[121.87,41.66,1.02],[122.08,41.95,.90],"山海关、辽河西侧的广宁与右屯");
const near=lens("guangning",[120.97,40.73,123.60,42.62],[122.0,41.87,1.00],[122.10,42.00,.96],"辽河下游以西 · 广宁和右屯");
const retreat=lens("refugees",[118.65,39.25,123.06,42.36],[120.91,40.87,.98],[120.77,40.96,.91],"由辽西沿海一侧退向山海关");
const capital=lens("beijing",[115.27,39.13,117.46,40.97],[116.47,40.26,1.04],[116.55,40.41,.92],"北京旧城 · 审讯处与刑场不指认");
const home=lens("jiangxia",[113.85,30.00,114.79,30.77],[114.38,30.50,1.01],[114.40,30.55,.92],"江夏纸坊 · 归葬范围和公园分开说明",null);
const between=lens("court-to-hubei",[109.35,28.2,122.05,42.1],[115.04,35.82,.93],[115.34,36.90,.88],"从北京往南看江夏纸坊",null);
const finalView=lens("next",[108.4,28.4,125.7,43.8],[116.55,35.9,.92],[116.9,35.95,.91],"由江夏转向桐城，将时间拨回天启年间");

const pin=(cue,place,label,owner="xt-ming")=>({type:"city-control",cue,place,label,owner});
const stage=(cue,state,place,extra={})=>({type:"xiong-tingbi-visual",cue,state,place,locate:false,...extra});
const pan=(cue,guidance,view)=>({...callout(cue,guidance),view});
const way=(cue,nodes,direction,tone,traveler,until)=>({
  ...arrow(cue,nodes,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:4300,
});

export function xiongTingbiEpisode(quote){
  return episode(places,[
    {
      ...base,...wide,...frontier,
      phase:"opening",when:"1621年 · 沈阳、辽阳相继失守",area:"北京 / 山海关 / 辽东与辽西",
      heading:"从京师往东北，明朝还能守在哪里",
      opening:"接周顺昌篇末，先从朝中案子拨回前几年的辽东战事。",
      caption:"明、后金取1626年例 · 1621年城点按史书记载标识",sites:["beijing","shanhaiguan","shenyang","liaoyang","guangning"],
      spoken:[
        say("上一回从周顺昌案转向东北。先从明朝京师北京找到山海关。出了关，沿渤海北面一路向东北，能看到沈阳和辽阳。天启元年，也就是一六二一年，这两座城先后被努尔哈赤的后金攻下。","context"),
        say("越过辽河往西，广宁还在明军手里，就是今天辽宁北镇的旧城。辽阳失守的消息传来，许多人担心辽河以西也守不住。已经离任的熊廷弼，被朝廷重新起用。","context"),
      ],
      actions:[
        pin(null,"beijing","北京 · 明朝京师"),
        pin("找到山海关","shanhaiguan","山海关 · 向东北出关"),
        pan("沿渤海北面","沿渤海北岸向东北 · 先看沈阳、辽阳",[123.5,41.93,1.10]),
        pin("沈阳和辽阳","shenyang","沈阳 · 明军原驻处"),
        pin("沈阳和辽阳","liaoyang","辽阳 · 明军原驻处"),
        pin("先后被努尔哈赤","shenyang","沈阳 · 1621年易手","xt-jin"),
        {...pin("先后被努尔哈赤","liaoyang","辽阳 · 随后易手","xt-jin"),delay:420},
        pin("广宁还在明军手里","guangning","广宁 · 今辽宁北镇"),
        pan("今天辽宁北镇","从辽阳向西找广宁 · 旧城在北镇",[121.89,41.95,1.08]),
        stage("被朝廷重新起用","recall","guangning"),
      ],
      sources:[ming,geography,atlas],
    },
    {
      ...base,...middle,
      phase:"action",when:"1621年 · 再任辽东经略",area:"山海关 / 广宁 / 右屯",
      heading:"两个官员都管辽东，能调动的兵却不同",
      opening:"把调兵权和当时驻处放在一起看。",
      caption:"右屯用今凌海右卫一带约位 · 两人最初驻处和后续变化分开",sites:["shanhaiguan","guangning","youtun"],
      spoken:[
        say("熊廷弼是湖广江夏人，先前就在辽东带过兵。重新任命时，他是经略，名义上统筹辽东战守，朝廷要他扼住山海关。后来他出关驻在右屯，那里在广宁以南。","context"),
        say("广宁的巡抚是王化贞。他在辽阳失守后收拢败兵、招募当地人，一时稳住了广宁。大批守军和粮饷实际上由巡抚经手，两个人都能向朝廷上疏，谁能让各地军队执行同一道命令，却迟迟没有理顺。","action"),
      ],
      actions:[
        character(null,"shanhaiguan","熊廷弼","general","江夏人 · 再任辽东经略","巡抚是王化贞"),
        pin("扼住山海关","shanhaiguan","山海关 · 关门防务"),
        pin("出关驻在右屯","youtun","右屯 · 熊廷弼驻地"),
        stage("重新任命时","authority","shanhaiguan"),
        pin("广宁的巡抚","guangning","广宁 · 王化贞驻地"),
        stage("广宁的巡抚","close","guangning"),
        pan("广宁的巡抚","从右屯向北看广宁 · 王化贞驻地",[121.94,42.03,1.08]),
        character("巡抚是王化贞","guangning","王化贞","official","巡抚 · 广宁兵粮由他部署"),
        stage("收拢败兵、招募当地人","rally","guangning"),
        stage("由巡抚经手","split","guangning"),
      ],
      sources:[ming,plans,geography],
    },
    {
      ...base,...near,
      phase:"action",when:"1621年 · 两份守策",area:"广宁 / 右屯 / 辽河下游",
      heading:"沿河分兵，还是把大队留在广宁",
      opening:"把两份奏疏画在同一张示意图。河道只用来说明两种部署的相对位置。",
      caption:"图解不对应实际营址 · 主地图显示现代水系",sites:["guangning","liaohe","youtun"],
      spoken:[
        say("王化贞早先奏报，他沿河分设了六营，还在一些要道驻兵。他后来相信能从西边得到援军，也相信河东有人接应，因此几次议渡河进攻。","context"),
        say("熊廷弼认为，沿一条河把大队排散，一座营一败，后面几座也可能跟着乱。他主张河边留巡兵、设烽火哨，把大队集中在广宁附近，让营寨彼此照应。外援和水师没备齐，就先守住城。","action"),
      ],
      actions:[
        pin(null,"guangning","广宁 · 河西重镇"),
        pin("沿河分设了六营","liaohe","辽河下游 · 今河道有变","xt-river"),
        stage("沿河分设了六营","riverCamps","liaohe",{locate:true}),
        stage("几次议渡河进攻","crossingProposal","liaohe",{locate:true}),
        stage("一座营一败","fragile","liaohe",{locate:true}),
        stage("河边留巡兵、设烽火哨","scouts","liaohe"),
        stage("把大队集中在广宁附近","concentrate","guangning",{locate:true}),
      ],
      sources:[plans,ming,rivers],
    },
    {
      ...base,...near,
      phase:"action",when:"1622年正月 · 西平堡遭围",area:"辽河以西 / 广宁军所援方向",
      heading:"西平堡盼援，赶来的援军先散了",
      opening:"西平堡只在关系图里出现。地图讲清广宁出兵方向和西线崩溃的顺序。",
      caption:"西平堡、平阳桥的具体战斗位置不在图上指认",sites:["guangning","liaohe"],
      spoken:[
        say("天启二年正月，后金军逼近西平堡。副总兵罗一贯和参将黑云鹤守在那里。王化贞派孙得功等出广宁，熊廷弼也催刘渠所部赴援。两路要救的是同一座堡。","context"),
        say("赴援的军队在平阳桥遇敌。《明史》记孙得功等先逃，援军散了，刘渠和祁秉忠后来战死。西平堡没有等到援军，罗一贯和黑云鹤也没能活着回来。","action"),
      ],
      actions:[
        pin(null,"guangning","广宁 · 明军出援"),
        stage("后金军逼近西平堡","fort","liaohe"),
        stage("两路要救的是同一座堡","converge","guangning"),
        stage("孙得功等先逃","failedRelief","liaohe"),
        stage("西平堡没有等到援军","fortLost","liaohe"),
      ],
      sources:[ming,verdict],
    },
    {
      ...base,...near,
      phase:"action",when:"1622年正月 · 广宁易手",area:"广宁旧城 / 大凌河下游",
      heading:"城里先听见敌军已到，撤走以后城才丢",
      opening:"用先后两步区分传言与后金真正入城。",
      caption:"标广宁旧城 · 兵将及居民的具体站位未详",sites:["guangning","dalinghe"],
      spoken:[
        say("孙得功此前已经暗降后金。他传出敌军已经到了城下的消息，那时后金军还停在沙岭。《明史》记城里人四处奔逃，管地方事务的高邦佐拦不住。","action"),
        say("参将江朝栋赶去，把还在官署里的王化贞扶上马。两名仆人步行跟着。王化贞离城以后，孙得功等才迎后金军进广宁。高邦佐没有出关，史传记他自尽。","action"),
      ],
      actions:[
        pin(null,"guangning","广宁 · 城还在明军手里"),
        character("孙得功此前","guangning","孙得功","general","援军将领 · 已暗降后金","高邦佐拦不住"),
        stage("敌军已经到了城下的消息","rumor","guangning",{locate:true}),
        character("高邦佐拦不住","guangning","高邦佐","official","参政 · 劝不住奔逃的人","参将江朝栋"),
        stage("把还在官署里的王化贞扶上马","depart","guangning"),
        way("两名仆人步行跟着",["guangning","dalinghe"],"离开广宁 · 向大凌河一带","retreat","party","孙得功等才迎"),
        pin("孙得功等才迎","guangning","广宁 · 1622年失守","xt-jin"),
        stage("后金军进广宁","occupation","guangning",{locate:true}),
      ],
      sources:[ming,verdict],
    },
    {
      ...base,...retreat,
      phase:"action",when:"1622年 · 大凌河会合与退关",area:"大凌河 / 山海关 / 前屯",
      heading:"大凌河边会合，军队留下护百姓退关",
      opening:"地图先走退关方向，再回看明军后来如何安置一部分辽人。",
      caption:"会合点与行程均为区位示意 · 百姓去向无逐户记录",sites:["dalinghe","shanhaiguan","qiantun"],
      spoken:[
        say("王化贞逃到大凌河，遇上了熊廷弼。《明史》说，熊廷弼把自己所领的五千人交给王化贞断后，自己和韩初命一道护着逃难的人入山海关。这里能画出的，是从大凌河沿辽西向西南退关的方向。","action"),
        say("这一退，有人离开家乡，没了原来的生计。后来袁崇焕受命到关外的前屯，安置失去生计的辽人。留下的是这一项差遣，史书没有记下每一家落脚在哪儿。","memory"),
      ],
      actions:[
        pin(null,"dalinghe","大凌河下游 · 两人会合约位","xt-river"),
        stage("自己所领的五千人","rearGuard","dalinghe"),
        stage("护着逃难的人","close","dalinghe"),
        pin("入山海关","shanhaiguan","山海关 · 退入关内"),
        way("护着逃难的人",["dalinghe","shanhaiguan"],"军民向西南退 · 大凌河 → 山海关","retreat","refugees","后来袁崇焕"),
        stage("从大凌河沿辽西","inward","shanhaiguan"),
        pin("关外的前屯","qiantun","前屯 · 后续安置点","xt-memory"),
        character("安置失去生计的辽人","qiantun","袁崇焕","official","受命在前屯安置辽人"),
        stage("安置失去生计的辽人","resettled","qiantun",{locate:true}),
      ],
      sources:[ming,geography,verdict],
      relatedStories:[link("civilian-late-liaodong-refugees","辽沈失守后，其他人渡海求生")],
    },
    {
      ...base,...capital,
      phase:"resolution",when:"1622年审议 / 1625年处刑",area:"京师 / 边镇",
      heading:"同判死罪，先被处死的是熊廷弼",
      opening:"从广宁退败案转到后来魏忠贤党羽怎样利用案子。",
      caption:"九边是明朝北边诸军镇的统称 · 逐站和路线不详",sites:["beijing"],
      spoken:[
        say("广宁失守以后，朝廷在京师会审。天启二年，两人都被判死罪。《实录》所载的指责包括撤退和没有合力守边。几年以后，魏忠贤一党又用所谓收过熊廷弼贿赂的说法，追究杨涟等人。","resolution"),
        say("一六二五年，熊廷弼先被处死。朝廷下令把他的头颅送到北边军镇示众，也就是史书说的传首九边。史传没有逐站列出经过的城。王化贞到崇祯五年，也就是一六三二年，才被处死。","resolution"),
      ],
      actions:[
        pin(null,"beijing","北京 · 会审与处刑","xt-custody"),
        stage("两人都被判死罪","jointVerdict","beijing"),
        stage("追究杨涟等人","linkedCases","beijing"),
        stage("熊廷弼先被处死","frontierEdict","beijing"),
        stage("王化贞到崇祯五年","differentYears","beijing"),
      ],
      sources:[verdict,ming,court],
    },
    {
      ...base,...between,
      phase:"aftermath",when:"1625年后 · 追缴牵连家属",area:"北京 / 江夏",
      heading:"身后还在追缴，熊兆珪没等到归葬",
      opening:"把京师的追缴和江夏家属的遭遇放在两个位置。",
      caption:"线表示追缴命令所及 · 不表示已知的送信路线",sites:["beijing","jiangxia"],
      spoken:[
        say("熊廷弼死后，追缴所谓赃款的命令到了江夏。家产用尽，连亲族也受牵连。《明史》记县令向他的长子熊兆珪索取贵重物，没拿到便要打他。熊兆珪自尽，母亲为此喊冤。县令还责打了家里的两名婢女。","memory"),
      ],
      actions:[
        pin(null,"beijing","北京 · 追缴命令","xt-custody"),
        way("命令到了江夏",["beijing","jiangxia"],"追缴下到江夏 · 两地示意","planned","letter"),
        pin("命令到了江夏","jiangxia","江夏 · 熊家所在","xt-memory"),
        stage("家产用尽","collection","jiangxia",{locate:true}),
        character("他的长子熊兆珪","jiangxia","熊兆珪","resident","熊廷弼长子 · 追缴中自尽","母亲为此喊冤"),
        stage("母亲为此喊冤","kin","jiangxia",{locate:true}),
      ],
      sources:[ming,court,cemetery],
    },
    {
      ...base,...between,
      phase:"aftermath",when:"1628—1629年 · 停止追缴与准予归葬",area:"北京 / 江夏纸坊",
      heading:"到崇祯二年，朝廷才准许归葬",
      opening:"分开停止追缴、替熊廷弼申冤、家属获准归葬三个步骤。",
      caption:"文书按史传示意 · 归葬路途和承办人细节未详",sites:["beijing","jiangxia"],
      quote,
      spoken:[
        say("崇祯元年，一六二八年，朝廷下诏停止追缴。那年秋天，工部官员徐尔一提出申冤，当时没有获准。又过一年，熊家再递疏请求归葬，大臣韩爌等支持，称战败的责任和身后准不准收葬，可以分开处理。疏里说，","memory"),
        say(quote.text,"quote"),
        say("崇祯二年，朝廷下诏，准许熊家把遗骸带回乡里合葬。这离熊廷弼被处死已经近四年。旧《江夏县志》把墓记在纸坊驿一带。","memory"),
      ],
      actions:[
        pin(null,"beijing","北京 · 崇祯朝议"),
        stage("下诏停止追缴","stopCollection","beijing"),
        character("工部官员徐尔一","beijing","徐尔一","official","崇祯元年秋 · 上疏申冤","大臣韩爌"),
        stage("当时没有获准","appealDenied","beijing"),
        character("大臣韩爌等支持","beijing","韩爌等","official","内阁大臣 · 建议准归葬"),
        stage(quote.text,"original","beijing",{cueKind:"quote",text:quote.text}),
        stage("准许熊家把遗骸","permission","beijing"),
        way("带回乡里合葬",["beijing","jiangxia"],"准归葬 · 由京师向南看江夏","planned","direction"),
        pin("纸坊驿一带","jiangxia","江夏纸坊 · 旧志所记","xt-memory"),
      ],
      sources:[ming,cemetery],
    },
    {
      ...base,...home,map:"today",
      phase:"aftermath",when:"今天 · 武汉市江夏区纸坊",area:"江夏纸坊 / 青龙路",
      heading:"从县志里的纸坊驿，到今天的熊廷弼公园",
      opening:"现代公园用独立标记，归葬地仍以旧志的纸坊驿一带作区域定位。",
      caption:"现址是现代纪念地 · 纸坊驿墓地按县志区域约位",sites:["jiangxia","park"],
      spoken:[
        say("今天在武汉江夏，纸坊城南青龙水库旁有一座用熊廷弼命名的公园，有熊公祠和雕塑。公园是今天的寻迹点，旧志说的纸坊驿是归葬记载。辽西路上还有许多没留下姓名的人，史书让我们知道他们曾被护送入关，没法一一知道他们后来住在哪儿。","memory"),
      ],
      actions:[
        pin(null,"jiangxia","旧志 · 纸坊驿一带","xt-memory"),
        pin("有一座用熊廷弼命名的公园","park","今址 · 熊廷弼公园","xt-visit"),
        stage("有熊公祠和雕塑","present","park",{locate:true}),
      ],
      sources:[park,cemetery,ming],
    },
    {
      ...base,...finalView,
      phase:"aftermath",when:"回到天启年间 · 下一篇",area:"江夏 / 桐城 / 京城",
      heading:"同在天启年间，从江夏转到桐城",
      opening:"沿长江向东再认桐城，再接左光斗、史可法和前来送别的乡人。",
      caption:"仅指观看方向 · 无行军线",sites:["jiangxia","tongcheng","beijing"],
      spoken:[
        say("再把时间拨回天启年间。从江夏沿长江向东，抬眼看江北的桐城。下一篇要讲左光斗。那一年，他也被押往京师。来送他的父老和想去看他的学生，后来分别做了什么，我们从桐城接着看。","memory"),
      ],
      actions:[
        pin(null,"jiangxia","江夏 · 熊廷弼旧乡"),
        pan("抬眼看江北的桐城","沿江向东 · 从江夏转到桐城",[116.4,33.53,1.10]),
        pin("江北的桐城","tongcheng","桐城 · 左光斗家乡"),
        pin("被押往京师","beijing","北京 · 下一篇"),
      ],
      relatedStories:[link("emotion-v4-zuo-shi","左光斗与史可法")],
      sources:[ming,zuo],
    },
  ],{shortLabels:true,eraLabel:"明 · 万历末至崇祯"});
}
