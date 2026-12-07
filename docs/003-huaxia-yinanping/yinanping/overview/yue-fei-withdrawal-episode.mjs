export const yueWithdrawalId = "return-yue-fei-withdrawal";

const yue = ["《宋史》卷三六五 · 岳飞传","https://zh.wikisource.org/zh-hans/宋史/卷365#岳飞"];
const court = ["《宋史》卷二九 · 高宗纪，绍兴九至十一年","https://zh.wikisource.org/zh-hans/宋史/卷029"];
const retreat = ["《建炎以来系年要录》卷一三七 · 班师与诸州复失","https://www.shidianguji.com/book/CADAL01058521/chapter/1ljw7z6pfzd3e"];
const battles = ["国立故宫博物院《高宗前期宋金战史（下）》","https://www.npm.gov.tw/UserFiles/File/zh-tw/publicinfo/A60000000E-I4Z-004.pdf#page=5"];
const frontier = ["《历史地理研究》· 宋金淮河、陕西界段","https://www.lsdlyj.com.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=53769#page=9"];
const memorial = ["杭州西湖风景名胜区岳庙管理处 · 岳飞墓与栖霞岭","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3174/site/attach/0/6b3b0b714b884edca52b04ae047686f1.pdf#page=1"];
const record = ["《宋宰辅编年录》卷十六 · 赐死、复官与改葬","https://zh.wikisource.org/zh-hans/宋宰輔編年錄_(四庫全書本)/卷16"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  jin:place("",116.92,35.56),
  song:place("",115.0,29.62),
  kaifeng:place("东京开封",114.34,34.80),
  zhenjiang:place("镇江 · 京岘山",119.49,32.20),
  linan:place("临安 · 今杭州",120.16,30.25),
  ezhou:place("鄂州 · 今武昌",114.31,30.54),
  caizhou:place("蔡州 · 今汝南",114.36,33.01),
  riverSouth:place("黄河南侧 · 示意",113.68,34.82),
  riverNorth:place("黄河北侧 · 示意",113.60,35.76),
  luzhou:place("庐州 · 今安徽合肥",117.27,31.86),
  yancheng:place("郾城 · 今河南漯河",114.02,33.57),
  yingchang:place("颍昌 · 今河南许昌",113.85,34.03),
  hanshui:place("汉水一带 · 奏请安置区域",112.14,32.04),
  roadside:place("撤军沿途 · 拦路地点未详",114.39,33.46),
  huai:place("淮河 · 东段界河",117.35,32.95),
  dasanguan:place("大散关 · 今陕西宝鸡西南",106.94,34.25),
  guangnan:place("广南 · 流徙范围示意",111.0,23.65),
  tomb:place("杭州 · 栖霞岭",120.14,30.252),
}};
const east = [108.5,26.7,124.3,39.0];
const plain = [109.8,28.8,118.5,37.35];
const regional = [114.75,32.45,1.61];
const frontView = [114.67,33.23,1.96];
const riverView = [113.68,31.35,1.27];
const theater = [116.4,32.9,1.18];
const boundaries = [103.3,26.6,123.4,39.7];
const wholeFrontier = [114.0,30.45,1.02];
const judgment = [106.5,20.9,124.6,35.5];
const contextMap = {labelsOnly:true,references:[
  {place:"jin",name:"金",shape:{year:1139,id:"Great Jin"},color:"#943d3a"},
  {place:"song",name:"南宋",shape:{year:1139,id:"Southern Song"},color:"#946332"},
]};

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (id,label,description,source=yue) =>
  ({place:id,label,title:scene.places[id].name,description,source});
const person = (name,role,summary,storyId) => ({name,role,summary,storyId});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:4300,...timing,...visual,
});

const bian = guide("kaifeng","开封","北宋旧都。1139年宋曾接收河南等地，1140年金军南下后，开封又在金军手中。",court);
const hang = guide("linan","临安","今杭州。宋高宗在这里处理前线奏报、发令调兵，后与金议和。",court);
const base = guide("ezhou","鄂州","州治在今武汉武昌。这里是岳飞所部的驻地，《要录》记班师时诸将回武昌。",retreat);
const yan = guide("yancheng","郾城","今漯河一带。1140年七月，岳飞亲领的部队在这里迎战金军。");
const ying = guide("yingchang","颍昌","今许昌一带。在郾城北面。郾城作战之后，宋将王贵、岳云等在这里迎战。",battles);
const han = guide("hanshui","汉水一带","图用襄阳辨认汉水沿线。岳飞奏请用汉水六郡闲田安置迁民，各户最终落脚处未详。");
const ruo = guide("roadside","拦路百姓","传记记有百姓拦马哭诉，但未记具体地点。图标只表示撤军途中。");
const crossing = guide("huai","淮河","绍兴和议以淮水中流为东段界线。临安在河以南，开封在河以北。",court);
const pass = guide("dasanguan","大散关","今宝鸡西南。1142年川陕一侧的界段交涉中，大散关一带成为西端界标。",frontier);
const restraints = [
  {name:"1141年春",event:"淮西应援"},
  {name:"入朝",event:"调任枢密副使"},
  {name:"秋后",event:"去职，随后下狱"},
];
const soldiers = person("王贵、岳云","颍昌守御的宋军将领","郾城先迎敌，颍昌随后交战。王贵与岳飞之子岳云率部应战。");
const civilians = person("送过粮的居民","曾以粮草接应宋军","撤军时，有人拦路说明顾虑，愿迁的人随后南下。传记未逐户记名。");

function frame({phase,heading,when,area,lead,spoken,map="linan-stabilized",bounds=east,view=regional,
  caption="1139年例作底图 · 1140年战线另标",mapPlaces=[bian,hang],...visual}) {
  return {phase,scene,map,heading,orientation:{when,area,eraLabel:"南宋与金"},spoken,caption,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:yueWithdrawalId,bounds,start:view},
    contextMap,initialTerritories:["jin","song"],
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",
    inlinePlayback:true,narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual};
}

export function yueWithdrawalEpisode() {
  return [
    frame({
      phase:"opening",heading:"宗泽去世十多年后，宋军又打到开封以南",
      when:"1128 → 1139 → 1140年",area:"镇江 · 临安 · 开封 · 鄂州",
      view:[119.10,30.98,1.38],mapPlaces:[bian,hang,base],
      lead:"从宗泽安葬的镇江拉远，先看南宋和金的地盘，再找岳飞出兵的鄂州。",
      spoken:[
        line("刚才在镇江送别宗泽。他生前想打过黄河。岳飞年轻时曾在他手下带兵。十多年后，岳飞又把部队带到开封以南。","context"),
        line("看南北两边。高宗的朝廷驻在临安，也就是今天的杭州。一千一百三十九年，宋金一度讲和，宋曾接收河南、陕西的一些地方。"),
        line("第二年，金将完颜宗弼，也叫兀术，发兵夺回这些地方，开封再归金。南宋各路军队迎战。岳飞所部从鄂州这边北上，鄂州州城就在今天武汉的武昌。"),
      ],
      actions:[
        light(["zhenjiang"]),
        light(["kaifeng"],at("开封以南",8200)),
        light(["linan"],at("朝廷驻在临安",12400)),
        steer("临安在南，开封在北。用1139年例认识两边，战线随战争移动。",theater,at("看南北两边",10300)),
        focus("kaifeng","kaifeng-handover","tablet","1139年 · 开封一度交还宋","金将河南、陕西部分州地交还宋，次年再起战事",at("宋曾接收河南、陕西的一些地方",20600)),
        route(["kaifeng","yancheng"],"army","金军向南 · 战线推进方向",at("发兵夺回这些地方",27100),{traveler:"column",travelMs:5000}),
        focus("kaifeng","kaifeng-gold","fort","开封 · 1140年再归金","1139年的交割未能维持",at("开封再归金",30100)),
        light(["ezhou"],at("从鄂州这边北上",33900)),
        focus("ezhou","ezhou-base","fort","鄂州 · 岳飞驻军地","今武昌，位于长江中游",at("从鄂州这边北上",33900)),
        steer("从开封往西南看，长江中游的鄂州是岳飞所部的驻地。",regional,at("从鄂州这边北上",33900)),
      ],
      people:[person("岳飞","早年在宗泽手下带兵","1140年统领驻鄂州的军队北上作战。"),person("完颜宗弼（兀术）","金军主将","1140年发兵夺回一度交给宋的地方。")],
      sources:[yue,court,battles],
    }),
    frame({
      phase:"action",heading:"郾城、颍昌，是两场接着打的仗",
      when:"1140年 · 夏秋",area:"鄂州 · 郾城 · 颍昌",
      bounds:plain,view:regional,mapPlaces:[base,yan,ying],
      caption:"宋军北进 · 主要节点示意",
      lead:"看清两处战场。郾城是岳飞所驻，颍昌还要往北走。",
      spoken:[
        line("从鄂州出发，岳飞把部将派往河南各处，自己带兵到郾城。金军来攻，岳飞所部在郾城把他们挡了回去。"),
        line("再往北就是颍昌，今天的许昌。金军又打到颍昌。王贵守在那里，岳飞的儿子岳云也领兵来援。宋军守住了城。"),
        line("前线还有别的人。梁兴渡过黄河，联络北边的地方武装。岳飞上奏，请求趁这个机会再往北打。开封并没有在这轮战事中回到宋军手里。"),
      ],
      actions:[
        light(["ezhou"]),
        route(["ezhou","yancheng"],"march","宋军北进 · 鄂州到郾城",at("自己带兵到郾城",5500),{traveler:"column",travelMs:5100}),
        steer("先看郾城，再往北找颍昌；都在开封以南。",frontView,at("自己带兵到郾城",5500)),
        light(["yancheng"],at("自己带兵到郾城",5500)),
        focus("yancheng","yancheng-battle","fort","郾城 · 岳飞所部迎战","七月，金军来攻郾城",at("在郾城把他们挡了回去",9900)),
        light(["yingchang"],at("再往北就是颍昌",12300)),
        route(["yancheng","yingchang"],"march","岳云往北支援颍昌",at("岳云也领兵来援",21100),{traveler:"garrison"}),
        focus("yingchang","yingchang-battle","fort","颍昌 · 王贵、岳云等迎战","颍昌在郾城北面，今许昌",at("王贵守在那里",17300)),
        route(["riverSouth","riverNorth"],"envoy","梁兴北渡 · 渡口未详",at("梁兴渡过黄河",25400),
          {traveler:"garrison",until:"开封并没有",untilAt:33500}),
        steer("梁兴渡黄河，联络北边的地方武装。图只示北渡方向。",[114.65,34.63,1.84],at("梁兴渡过黄河",25400)),
        light(["kaifeng"],at("开封并没有",33500)),
        focus("kaifeng","kaifeng-stays-jin","fort","开封 · 仍在金军手中","北进的奏请没有变成收复开封",at("开封并没有",33500)),
      ],
      people:[soldiers,person("梁兴","联络北方地方武装的将领","奉岳飞命渡黄河，与北边的地方武装配合。")],
      sources:[yue,battles,retreat],
    }),
    frame({
      phase:"action",heading:"前线想继续打，临安的命令到了",
      when:"1140年 · 前线接到班师令",area:"临安 · 郾城 · 颍昌",
      bounds:east,view:theater,mapPlaces:[hang,yan,ying],
      caption:"诏令传达方向示意 · 朝廷不许深入",
      lead:"从临安指回前线。先看其他军队的调动，再看岳飞接到什么命令。",
      spoken:[
        line("岳飞希望接着向北推进，朝廷却不许深入。《宋史》记，宰相秦桧先请召回张俊、杨沂中等人，再以岳飞一军不能久留为由，请朝廷命他班师。"),
        line("班师就是把出征的军队撤回。朝廷的命令从临安传到前线。各路军队已经有的先撤，岳飞率部放弃继续北进。"),
        line("撤军以后，颍昌等地重新被金军占据。对给宋军送过粮的人来说，军队往南一走，麻烦还留在原地。"),
      ],
      actions:[
        light(["linan","yancheng","yingchang"]),
        focus("linan","court-limits","official","临安 · 朝廷限制深入","本传记秦桧请召回各军，继而令岳飞班师",at("朝廷却不许深入",3800)),
        route(["linan","yancheng"],"dispatch","从临安传来班师令",at("命令从临安传到前线",20200),{traveler:"letter",travelMs:4900}),
        steer("朝廷令岳飞班师。前线退出后，颍昌等地重新归金军。",regional,at("岳飞率部放弃继续北进",27700)),
        focus("yingchang","yingchang-retaken","fort","颍昌 · 撤军后重归金军","《要录》记金军随即追击，并收复多州",at("颍昌等地重新被金军占据",29500)),
      ],
      people:[person("宋高宗","南宋皇帝","朝廷发诏调兵，限制向北深入，并令班师。"),person("秦桧","南宋宰相","《宋史》记其先请召回其他部队，再请令岳飞班师。")],
      sources:[retreat,yue,court,battles],
    }),
    frame({
      phase:"action",heading:"拦路的人，是先前送过粮的人",
      when:"1140年 · 撤军途中",area:"郾城以南 · 拦路地点未详",
      bounds:plain,view:frontView,mapPlaces:[yan,ruo],
      caption:"拦路地不详 · 位置只示撤军途中",
      lead:"先看粮车迎向宋军，再看撤军时拦马的是谁。",
      spoken:[
        line("《宋史》记，军队南撤时，有百姓拦住岳飞的马。他们说，自己给宋军送来粮草，金军知道这件事。宋军要是走了，留下的人怕遭到追究。"),
        line("岳飞拿出诏书给他们看。传记里记下他的话，说他不能自己决定留下。这些人拦路，是想知道军队走后，一家人还能往哪里去。"),
      ],
      actions:[
        light(["roadside"],at("有百姓拦住岳飞的马",2600),{symbol:"resident"}),
        focus("roadside","civilians-fed","grain","百姓先前送过军粮","《宋史》记录了这群人的自述",at("给宋军送来粮草",6800)),
        route(["roadside","yancheng"],"supply","此前送粮 · 只示军民往来",at("给宋军送来粮草",6800),{traveler:"grain",travelMs:3900,until:"留下的人怕遭到追究",untilAt:11800}),
        focus("roadside","fear-of-reprisal","resident","拦路哭诉 · 担心被追究","百姓曾送粮，现在得考虑家人去向",at("留下的人怕遭到追究",12400)),
        focus("roadside","show-the-order","letter","岳飞当众出示撤军诏书","军队的去留由朝廷决定",at("拿出诏书给他们看",15700)),
      ],
      people:[civilians],
      sources:[yue],
    }),
    frame({
      phase:"action",heading:"等五天，再分清军队和百姓的去向",
      when:"1140年 · 郾城班师以后",area:"郾城 · 蔡州 · 武昌 · 汉水",
      bounds:plain,view:frontView,mapPlaces:[yan,base,han],
      caption:"两条线示去向 · 拨田为奏请，非逐户落点",
      lead:"灰蓝线是宋军向南退回武昌。青绿线显示部分百姓南迁，以及奏请安置的大致范围。",
      spoken:[
        line("岳飞留下五天，等愿意迁走的人。后来有人跟着队伍往南。《要录》记，军队退到蔡州，岳飞安排诸将回武昌。"),
        line("南迁的家庭还要找地过日子。岳飞上奏，请把汉水一带六郡的闲田拿来安置他们。看地图，汉水在武昌的西北面，襄阳就在汉水边。"),
        line("史书把请求写了下来。迁走了多少户，每一家后来住到哪里，是否分到了田，这段记载都没有交代。"),
      ],
      actions:[
        light(["yancheng","roadside"]),
        focus("roadside","wait-five-days","resident","等候五天","让愿迁的人有时间离开",at("留下五天",500)),
        focus("roadside","migrants-depart","resident","随军向南","一部分给宋军送过粮的居民离开原乡",at("跟着队伍往南",4300)),
        route(["yancheng","caizhou","ezhou"],"planned","宋军向南回武昌",at("军队退到蔡州",7200),{traveler:"garrison",travelMs:5850}),
        light(["caizhou","ezhou"],at("军队退到蔡州",7200)),
        steer("顺灰蓝线看撤军：从郾城经蔡州向南，诸将回武昌。",riverView,at("军队退到蔡州",7200)),
        {type:"focus-clear",...at("军队退到蔡州",7200)},
        route(["roadside","hanshui"],"supply","迁民 · 奏请安置",at("请把汉水一带六郡的闲田",16800),{traveler:"refugees",travelMs:5500}),
        steer("青绿线转向汉水流域。岳飞奏请拨田，史书没有记各户分到哪里。",riverView,at("请把汉水一带六郡的闲田",16800)),
        light(["hanshui"],at("请把汉水一带六郡的闲田",16800)),
        focus("hanshui","han-allotment","house","汉水流域 · 奏请拨田","襄阳作为地理参照，具体村落、户数未详",at("看地图，汉水在武昌的西北面",22000)),
      ],
      people:[civilians],
      sources:[yue,retreat],
    }),
    frame({
      phase:"aftermath",heading:"第二年还在打，前线的将领却被调回了临安",
      when:"1141年 · 春至秋",area:"淮河两岸 · 临安",
      bounds:east,view:theater,mapPlaces:[hang,base],
      caption:"淮西应援 · 斜线示方向",
      lead:"班师后，次年淮西仍要应援。镜头随调令回到临安。",
      spoken:[
        line("撤军以后，战事没有马上结束。一千一百四十一年春，金军又打到淮西。高宗再次命岳飞出兵应援。"),
        line("到了四月，几位大将入朝，岳飞改任枢密副使，进了中央管军务的机构，不再直接统领原来的部队。"),
        line("入秋后，岳飞去职。部将张宪被指谋反，岳飞和儿子岳云随后下狱。这时，宋金还在谈议和的条件。"),
      ],
      actions:[
        light(["ezhou"]),
        route(["ezhou","luzhou"],"march","赴淮西应援 · 向东北",at("高宗再次命岳飞出兵应援",8330),
          {traveler:"column",until:"到了四月",untilAt:11800,travelMs:3400}),
        focus("luzhou","huai-west-aid","fort","庐州 · 淮西战事仍在继续","今合肥；1141年春岳飞再次受命应援",at("高宗再次命岳飞出兵应援",8330)),
        light(["linan"],at("几位大将入朝",12700)),
        steer("春天还有战事；四月以后，岳飞从领兵作战改任中央军职。",[118.7,30.7,1.64],at("几位大将入朝",12700)),
        {type:"person-chain",place:"linan",rows:restraints,active:1,...at("岳飞改任枢密副使",14300)},
        {type:"person-chain",place:"linan",rows:restraints,active:2,...at("岳飞去职",22100)},
        focus("linan","yue-accusation","tablet","临安 · 岳飞、岳云下狱","张宪案牵连岳飞父子；其间宋金仍在议和",at("岳飞和儿子岳云随后下狱",26500)),
      ],
      people:[person("张宪","岳飞旧部","因被指谋反入狱，案情牵连岳飞父子。","emotion-treachery-qin-hui")],
      sources:[court,yue,record],
    }),
    frame({
      phase:"aftermath",heading:"绍兴和议之后，南北界线落在哪里？",
      when:"1141—1142年 · 绍兴和议与划界",area:"淮河 · 大散关 · 临安",
      bounds:boundaries,view:wholeFrontier,mapPlaces:[crossing,pass,bian,hang],
      contextMap:undefined,initialTerritories:undefined,
      next_map:"huai",cutCue:"这一年冬天，宋金议和谈定",cutAfter:350,
      caption:"宋金议和 · 看界线怎样划",
      afterCaption:"1142年例 · 淮河东段与大散关",
      lead:"跟着界线从淮河看到西边的大散关。辨认开封、临安落在界线哪一侧。",
      spoken:[
        line("这一年冬天，宋金议和谈定，史称绍兴和议。东段以淮河中流为界，西边到大散关一带。川陕一侧的具体界段，次年继续划定。"),
        line("现在再看开封和临安。开封留在金一侧，临安仍是南宋的朝廷所在。南宋向金称臣，每年还要交银和绢。"),
      ],
      actions:[
        light(["huai"],at("东段以淮河中流为界",6000)),
        focus("huai","huai-east-boundary","tablet","东段 · 淮河中流","开封在北，临安在南",at("东段以淮河中流为界",6000)),
        light(["dasanguan"],at("大散关一带",10100)),
        focus("dasanguan","western-frontier","fort","西段 · 大散关一带","次年仍继续交涉川陕具体界段",at("大散关一带",10100)),
        steer("沿界向西看。东段是淮河，西到今陕西宝鸡西南的大散关一带。",[112.0,31.6,1.10],at("大散关一带",10100)),
        light(["kaifeng","linan"],at("开封留在金一侧",19200)),
        steer("回看东段。开封在金一侧，临安仍是南宋朝廷所在。",wholeFrontier,at("开封留在金一侧",19200)),
      ],
      sources:[court,frontier],
    }),
    frame({
      phase:"aftermath",heading:"在临安被赐死的人，与书里没留下名字的人",
      when:"1142年初 → 1162年 · 临安",area:"临安 · 广南 · 杭州栖霞岭",
      contextMap:undefined,initialTerritories:undefined,
      map:"huai",bounds:judgment,view:[118.15,27.4,1.47],mapPlaces:[hang,
        guide("guangnan","广南","高宗本纪记岳飞家属被迁往广南。图示地区方位，不指向具体落脚地。",court),
        guide("tomb","栖霞岭","今杭州岳王庙一带。孝宗即位后追复岳飞原官，命以礼改葬。",memorial)],
      caption:"1142年初 · 广南只标地区方位",
      lead:"落到临安听结局，再看二十年后人们到哪里纪念岳飞。",
      memory:"1162年宋孝宗追复岳飞原官、以礼改葬。杭州栖霞岭留下岳飞墓。南迁居民，只见史书里的安置奏请。",
      spoken:[
        line("绍兴十一年岁末，换成公历已是一千一百四十二年一月。岳飞在临安被赐死。岳云和张宪同日被处死，岳飞家属被迁往广南。","resolution"),
        line("二十年后，宋孝宗恢复岳飞的原有官职，下令按礼改葬。杭州栖霞岭后来成为人们纪念岳飞的地方。","memory"),
        line("沿着刚才的路再回看。军队从郾城撤走，有些百姓跟了上去。我们能在杭州找到岳飞的墓。至于随军南迁的百姓，那一份安置请求之后，他们各家怎么重新过日子，史书没有接着写。"),
      ],
      actions:[
        light(["linan"]),
        focus("linan","yue-death","tablet","临安 · 岳飞被赐死","岳云、张宪同日被处死",at("在临安被赐死",7100)),
        route(["linan","guangnan"],"planned","岳飞家属徙往广南 · 只示方向",at("家属被迁往广南",13800),{traveler:"party",travelMs:4900}),
        light(["guangnan"],at("家属被迁往广南",13800)),
        steer("从临安向西南看广南。史书记录迁徙范围，图不标某户落脚点。",[115.1,25.70,1.26],at("家属被迁往广南",13800)),
        steer("回到杭州。宋孝宗追复岳飞原官，杭州栖霞岭留下岳飞墓。",[119.9,28.63,2.05],at("杭州栖霞岭",22900)),
        light(["tomb"],at("杭州栖霞岭",22900)),
        focus("tomb","hangzhou-memory","tablet","杭州栖霞岭 · 岳飞墓","1162年追复原官，后以礼改葬",at("杭州栖霞岭",22900)),
        steer("最后回望汉水一带。史书只记奏请拨闲田，未交代每家住在哪里。",[115.8,29.54,1.33],at("那一份安置请求之后",35100)),
        light(["hanshui"],at("那一份安置请求之后",35100)),
        focus("hanshui","migrant-memory","house","汉水一带 · 无名迁民","能知道其去向，只到上奏请拨田这一步",at("那一份安置请求之后",35100)),
      ],
      people:[person("岳云、张宪","岳飞之子与部将","和岳飞同日遇害。"),civilians],
      sources:[court,record,yue,memorial],
    }),
  ];
}
