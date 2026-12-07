export const zongZeId = "emotion-hero-zong-ze";
export const zongZeTitle = "宗泽守开封";

const biography = ["《宋史》卷三六〇 · 宗泽传","https://zh.wikisource.org/zh-hans/宋史/卷360#宗澤"];
const gao = ["《宋史》卷二四 · 高宗纪，商丘即位与移驻扬州","https://zh.wikisource.org/zh-hans/宋史/卷024"];
const wang = ["《宋史》卷三六八 · 王彦传，西山民兵与汴京留守司","https://zh.wikisource.org/zh-hans/宋史/卷368#王彥"];
const papers = ["《宗忠简集》· 守东京、奏请返京及后世题文","https://zh.wikisource.org/zh-hans/宗忠簡集_(四庫全書本)/全覽"];
const decisions = ["《建炎以来系年要录》卷十四 · 宗泽论山寨民兵与还京","https://zh.wikisource.org/zh-hans/建炎以來繫年要錄/卷014"];
const succession = ["《建炎以来系年要录》卷十六 · 宗泽卒、置副留守","https://zh.wikisource.org/zh-hans/建炎以來繫年要錄_(四庫全書本)/卷016"];
const du = ["《宋史》卷四七五 · 杜充传","https://zh.wikisource.org/zh-hans/宋史/卷475"];
const retreat = ["《建炎以来系年要录》卷二十六 · 守军离京、居民随军出城","https://www.shidianguji.com/book/CADAL01034167/chapter/1l47xns7b3ndz"];
const lostCity = ["《三朝北盟会编》卷一三七 · 建炎四年东京失守","https://www.shidianguji.com/book/NGJ892411999024317105440/chapter/1lwtunun183d6"];
const memory = ["《历史地理研究》· 宗泽葬镇江、享堂与奏议传刻","https://www.lsdlyj.com.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=51325#page=9"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  kaifeng:place("东京 · 开封",114.34,34.80),
  shangqiu:place("应天府 · 今商丘",115.65,34.39),
  yangzhou:place("扬州 · 长江北岸",119.42,32.39),
  linan:place("临安 · 今杭州",120.16,30.25),
  zhenjiang:place("镇江 · 京岘山",119.49,32.20),
  jiankang:place("建康 · 今南京",118.78,32.06),
  cizhou:place("磁州 · 今河北磁县一带",114.38,36.37),
  gongcheng:place("共城西山 · 今辉县一带",113.80,35.54),
  hedong:place("河东 · 今山西中南部参照",111.95,36.31),
  huazhou:place("滑州 · 今河南滑县一带",114.55,35.59),
  zhengzhou:place("郑州",113.64,34.76),
  sishui:place("汜水 · 今荥阳西部",113.20,34.83),
  riverSouth:place("黄河南岸 · 方位示意",114.21,34.90),
  riverNorth:place("黄河北岸 · 方位示意",114.14,35.24),
  oldRiver:place("宋时黄河 · 河道示意",114.25,35.13),
  market:place("开封城内 · 街市示意",114.36,34.792),
  northWall:place("城外守点 · 示意",114.318,34.821),
  southernStop:place("离京南下 · 终点未详",115.00,33.73),
}};
const wide = [108.0,28.3,124.5,39.6];
const district = [110.8,32.7,119.7,38.1];
const city = [114.23,34.735,114.45,34.885];
const cityView = [114.35,34.795,1.18];
const citiesView = [116.55,33.56,1.45];
const northView = [114.39,35.13,1.52];
const river = [[113.25,35.0],[113.66,35.06],[114.10,35.08],[114.38,35.19],[114.59,35.42],[115.03,35.69]];

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (id,label,description,source=biography) =>
  ({place:id,label,title:scene.places[id].name,description,source});
const person = (name,role,summary,storyId) => ({name,role,summary,storyId});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:4100,...timing,...visual,
});
const yellowRiver = (timing={}) => ({type:"river-feature",place:"oldRiver",coordinates:river,schematic:true,...timing});

const bian = guide("kaifeng","开封","北宋称东京。靖康失守后，金军撤走，南宋曾在这里重设留守司。",gao);
const yang = guide("yangzhou","扬州","在长江北岸。高宗1127年自商丘到扬州，宗泽在任期间宋廷驻此。",gao);
const ci = guide("cizhou","磁州","今河北磁县附近。宗泽曾在这里修城、募兵；当时河北诸州还包括今豫北。");
const gong = guide("gongcheng","共城西山","今河南辉县一带。王彦以此联络河北山寨民兵，后来渡黄河往汴京。",wang);
const huazhou = guide("huazhou","滑州","约在今河南滑县一带，为宋时近黄河的州城。图上的黄河只示古河道大致走向。");
const cityWork = [
  {name:"治城",event:"严办盗掠，稳住居民"},
  {name:"守城",event:"分守城墙，城外设寨"},
  {name:"街市",event:"奏疏称物价渐稳"},
];
const successors = [
  {name:"军民所请",event:"宗颖续任留守"},
  {name:"朝廷任命",event:"杜充出任留守"},
  {name:"实际交接",event:"宗颖任判官，后离任"},
];

function frame({phase,heading,when,area,lead,spoken,map="linan",bounds=wide,view=citiesView,
  caption="建炎初年 · 来往路线示意",mapPlaces=[bian,yang],...visual}) {
  return {
    phase,scene,map,heading,orientation:{when,area,eraLabel:"南宋与金"},spoken,caption,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:zongZeId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual,
  };
}

export function zongZeEpisode(quote) {
  const lastWords = quote.text;
  return [
    frame({
      phase:"opening",heading:"把时间拨回去，谁守朝廷离开的开封？",
      when:"1127年 · 建炎初年",area:"开封 · 河北诸州 · 扬州",
      map:"linan-stabilized",next_map:"linan",cutCue:"把年份拨回一千一百二十七年",cutAfter:5100,
      view:[118.31,30.64,1.40],mapPlaces:[bian,ci,yang],
      caption:"先见临安 · 再回到1127年",
      afterCaption:"1127年 · 建炎初年",
      lead:"从临安回望江北，辨认开封、黄河以北的州县和扬州。",
      spoken:[
        line("上一段讲到南宋最后在临安站住。现在把年份拨回一千一百二十七年，开封刚经历靖康之变。徽、钦二帝北去，金军撤出城，开封又有宋朝官员回来守。","context"),
        line("向北过黄河，河北还有各自据守的州县和山寨，金军仍能过河来攻。向东南看，高宗在商丘即位后，朝廷移驻长江北岸的扬州。"),
        line("宗泽守在开封，与扬州的朝廷隔着一段路。他要保住旧都，也想让皇帝回来，和北面的军民接上。"),
      ],
      actions:[
        light(["linan"]),
        steer("回到1127年。开封仍需防守，朝廷随后移驻扬州。",[115.75,34.14,1.48],at("把年份拨回一千一百二十七年",5100)),
        yellowRiver(at("向北过黄河",15700)),
        light(["kaifeng"],at("开封刚经历靖康之变",6100)),
        focus("kaifeng","old-capital","fort","东京开封 · 留守继续治城","宗泽后来主持城防，城北仍有金军活动",at("开封又有宋朝官员回来守",11500)),
        light(["cizhou"],at("河北还有各自据守",17100)),
        focus("cizhou","hebei-contested","fort","河北诸州 · 并非一条稳定边界","还有地方州县、山寨抗拒金军",at("河北还有各自据守",17100)),
        route(["shangqiu","yangzhou"],"envoy","宋廷 · 从商丘移驻扬州",at("朝廷移驻长江北岸的扬州",24700),{traveler:"party",travelMs:5100}),
        light(["yangzhou"],at("朝廷移驻长江北岸的扬州",24700)),
        steer("朝廷在扬州，宗泽守开封，河北的抗金人马还在黄河以北。",citiesView,at("朝廷移驻长江北岸的扬州",24700)),
        focus("yangzhou","court-yangzhou","official","扬州 · 南宋朝廷驻地","在长江北岸，位于开封东南",at("朝廷移驻长江北岸的扬州",24700)),
      ],
      sources:[gao,biography,decisions],
    }),
    frame({
      phase:"action",heading:"宗泽以前守过哪里，为什么来开封？",
      when:"1126—1127年 · 从磁州到出任留守",area:"磁州 · 开封",
      bounds:district,view:northView,mapPlaces:[ci,bian],
      caption:"只示任所 · 中间任命从略",
      lead:"先认磁州。看他到一座被兵火冲散人口的城里，先做什么。",
      spoken:[
        line("宗泽是婺州义乌人，考中过进士，做过地方官。靖康时，他受命管磁州，就是今天河北磁县一带。那里的居民逃散，官仓也空了。"),
        line("《宋史》说，他到磁州后修城墙、挖城壕、招义勇。康王赵构再去金营，经过磁州，宗泽劝他别去，赵构折回相州。"),
        line("高宗即位后，开封缺个管城的人。李纲向朝廷推荐宗泽。他后来兼开封尹和京城留守，既管城里事务，也负责守住旧都。"),
      ],
      actions:[
        light(["cizhou"]),
        focus("cizhou","ci-governor","official","磁州 · 宗泽受命守城","原是地方官，辖区居民因战乱逃散",at("他受命管磁州",5800)),
        focus("cizhou","repair-ci","fort","磁州 · 修城、浚壕、募义勇","先修复城防，再聚集当地守城人手",at("修城墙、挖城壕、招义勇",13800)),
        light(["kaifeng"],at("开封缺个管城的人",24300)),
        steer("从磁州向南看东京。李纲荐宗泽出任开封的地方官和留守。",[114.80,34.75,1.58],at("李纲向朝廷推荐宗泽",25700)),
        focus("kaifeng","appointed","official","东京开封 · 宗泽出任留守","既掌城内政事，也管守军",at("兼开封尹和京城留守",28200)),
      ],
      people:[person("宗泽","义乌人、进士、开封留守","早年任地方官。金军来攻时任磁州守臣，后经李纲举荐管理开封。"),
        person("李纲","南宋执政大臣","认为宗泽能绥复旧都，向高宗举荐。")],
      sources:[biography,gao],
    }),
    frame({
      phase:"action",heading:"先让街上能买卖，再让城外有守军",
      when:"1127年 · 宗泽到开封后",area:"开封旧城 · 四壁与街市",
      bounds:city,view:cityView,mapPlaces:[bian,
        guide("market","街市","宗泽给朝廷的奏章说开封街市、物价渐近往常。图中位置只示城内。"),
        guide("northWall","城外守点","《宋史》记城外设二十四处坚壁。点位只代表其中的防务安排。")],
      caption:"街市、守点只示城内外关系",
      lead:"把开封放大。城墙关系到守军，街市关系到还在城里的居民。",
      spoken:[
        line("宗泽到开封，城墙上供守兵用的楼橹多已毁坏，军队和居民混住，劫掠的人也在城里。传记说，他按军法严办盗掠。"),
        line("随后给城墙四面分别安排统领，调配招来的人，又在城外按地势立起二十四处营垒。图上只取一个守点示意，具体营址没有在这段史料里列出来。"),
        line("守城的人需要粮，居民也要能生活。宗泽在奏疏里说，开封的街市和物价渐渐接近往常。这是他上报给朝廷的情形，留下来的居民自己怎么记，材料很少。"),
      ],
      actions:[
        light(["kaifeng","market"]),
        {type:"person-chain",place:"northWall",rows:cityWork,active:0,...at("他按军法严办盗掠",9600)},
        light(["northWall"],at("给城墙四面分别安排统领",12700),{symbol:"fort"}),
        {type:"person-chain",place:"northWall",rows:cityWork,active:1,...at("给城墙四面分别安排统领",12700)},
        route(["kaifeng","northWall"],"envoy","调配城内外防守",at("在城外按地势立起",15800),{traveler:"garrison",travelMs:4300}),
        {type:"person-chain",place:"northWall",rows:cityWork,active:2,...at("开封的街市和物价渐渐接近往常",26500)},
        steer("按宗泽上报，街市逐渐恢复。图中的街市只是示意。",cityView,at("开封的街市和物价渐渐接近往常",26500)),
      ],
      sources:[biography,papers],
    }),
    frame({
      phase:"action",heading:"王善来听调度，王彦从河北带兵渡河",
      when:"1127—1128年 · 招集各路人马",area:"河东 · 河北共城 · 开封",
      bounds:district,view:northView,mapPlaces:[bian,gong,guide("hedong","河东","今山西中南部为方位参照。王善来自河东，传记未交代营地确址。")],
      caption:"王善营地未详 · 王彦渡河示方向",
      lead:"分清两拨人。王善是带队来投，王彦是从黄河以北来会。",
      spoken:[
        line("王善是河东一支人马的领头人，原想进据开封。《宋史》说，宗泽独自骑马到他营中劝说。王善答应听调度。史书没有写清营地在哪。"),
        line("另一边，今河南辉县一带，王彦退到共城西山。傅选、孟德等人带着地方民兵来投他。他让人和两河山寨联系，又同开封的宗泽约期。"),
        line("宗泽召王彦议事。王彦领兵向南渡过黄河，到开封后把所部交给留守司，自己后来去朝廷陈说北进。带着部曲来的人，来历和去向并不都一样。"),
      ],
      actions:[
        yellowRiver(),
        light(["kaifeng","hedong"]),
        focus("hedong","wang-shan","resident","河东 · 王善来自这一带","宗泽单骑来劝，王善愿听调度；营地未详",at("王善是河东一支人马的领头人",500)),
        light(["gongcheng"],at("王彦退到共城西山",15700)),
        focus("gongcheng","wang-yan","fort","共城西山 · 王彦和地方民兵","傅选、孟德等带着乡兵加入",at("王彦退到共城西山",15700)),
        route(["gongcheng","kaifeng"],"dispatch","河北山寨 · 约期联络开封",at("又同开封的宗泽约期",22000),{traveler:"letter",travelMs:3200}),
        route(["gongcheng","riverNorth","riverSouth","kaifeng"],"envoy","王彦带兵南渡 · 到汴京会合",at("王彦领兵向南渡过黄河",26600),
          {traveler:"garrison",travelMs:6200}),
        focus("kaifeng","wang-yan-arrives","official","开封 · 部曲交留守司","王彦本人后来赴朝廷陈说北进",at("把所部交给留守司",31600)),
      ],
      people:[person("王善","来自河东的地方武装领头人","被宗泽招纳。传记没交代其营地确址。"),
        person("王彦","在共城西山组织抵抗的宋将","联络乡兵，过河与宗泽会面，留下部曲。","emotion-ed-bazi-army")],
      sources:[biography,wang,decisions],
    }),
    frame({
      phase:"action",heading:"守的不只城墙，还有黄河边的接应",
      when:"1127—1128年 · 黄河两岸防务",area:"开封 · 滑州 · 郑州 · 汜水",
      bounds:district,view:[114.48,34.94,2.0],mapPlaces:[bian,huazhou,
        guide("sishui","汜水","在今荥阳西部。《宋史·宗泽传》记宗泽曾给岳飞人马去应敌。")],
      caption:"黄河古道与守军走向示意",
      lead:"看开封往东北的滑州和往西的郑州。一条黄河，既要设防，也关系援军怎样来。",
      spoken:[
        line("金军再过黄河时，有将领主张先拆桥。宗泽想保住过河的通路，让援军还能来。他派刘衍往滑州、刘达往郑州，分别接应城外的防线。"),
        line("《宋史》还记，岳飞犯军法待罚，宗泽给他一支人马去守御汜水，让他立功抵罪。汜水在开封往西。这时的岳飞还是听留守调度的将领。"),
        line("开封、沿河寨和河北的人马可以互相照应。宗泽觉得既然还能守、还能接应，朝廷就该回到开封把这几处连起来。"),
      ],
      actions:[
        yellowRiver(),
        light(["kaifeng","huazhou","zhengzhou"]),
        focus("oldRiver","bridge","water","黄河 · 保住过河通路","宗泽希望留着桥梁，等待援军会集",at("宗泽想保住过河的通路",4200)),
        route(["kaifeng","huazhou"],"envoy","刘衍 · 向东北去滑州",at("他派刘衍往滑州",7900),{traveler:"garrison",travelMs:4400}),
        route(["kaifeng","zhengzhou"],"supply","刘达 · 向西去郑州",at("刘达往郑州",9400),{traveler:"garrison",travelMs:4400}),
        light(["sishui"],at("去守御汜水",17100)),
        route(["kaifeng","sishui"],"envoy","岳飞 · 向西赴汜水",at("去守御汜水",17100),{traveler:"rider",travelMs:4100}),
        focus("sishui","yue-at-sishui","soldier","汜水 · 岳飞奉命应敌","宗泽给岳飞人马，让他立功抵罪",at("去守御汜水",17100)),
      ],
      people:[person("刘衍、刘达","从开封支援邻近州城的将领","按《宋史·宗泽传》，刘衍赴滑州，刘达赴郑州。"),
        person("岳飞","随宗泽留守司作战的将领","《宗泽传》记他待罚时获准带兵赴汜水立功。","return-yue-fei-withdrawal")],
      sources:[biography,papers],
    }),
    frame({
      phase:"action",heading:"二十多次奏请，回京的车驾始终没来",
      when:"1127—1128年 · 宗颖送奏与返京之议",area:"开封 · 扬州",
      view:[116.67,33.64,1.56],mapPlaces:[bian,yang],caption:"奏书送达方向 · 车驾没有成行",
      lead:"先看奏书怎样从开封到扬州，再看回京的诏书有没有变成行动。",
      spoken:[
        line("宗泽请高宗回京，想让军民知道朝廷还以这里为根基，也想联结河东、河北的民兵，再谋北进、迎回二帝。他让儿子宗颖亲自去宋廷的驻地递奏。"),
        line("《宋史》记他前后二十多次请高宗还京。黄潜善、汪伯彦等主张往南驻守，多次压下他的意见。扬州靠长江，朝廷与守在开封的宗泽，各有自己要防的地方。"),
        line("后来高宗下过择日还京的诏。诏书到了，皇帝的车驾在宗泽活着时仍没回开封。"),
      ],
      actions:[
        light(["kaifeng","yangzhou"]),
        focus("kaifeng","reason-to-return","official","从开封上奏 · 请朝廷回京","宗泽要联结河北军民，盼北进迎回二帝"),
        route(["kaifeng","yangzhou"],"dispatch","宗颖递奏 · 开封到扬州",at("儿子宗颖亲自去宋廷",11800),{traveler:"letter",travelMs:5900}),
        focus("yangzhou","memorial","letter","扬州 · 屡收到还京奏请","《宋史》记前后二十多奏，黄潜善等多次压下",at("前后二十多次请高宗还京",16700)),
        route(["yangzhou","kaifeng"],"dispatch","下诏择日还京",at("高宗下过择日还京的诏",29900),{traveler:"letter",travelMs:4200}),
        focus("kaifeng","notice-without-return","tablet","接到诏书 · 未等到车驾","宗泽在世时，高宗并未回到开封",at("仍没回开封",34200)),
      ],
      people:[person("宗颖","宗泽之子、留守幕僚","奉宗泽之命赴行在上奏。之后留在开封任判官。"),
        person("黄潜善、汪伯彦","南宋执政大臣","主张朝廷南移。宗泽的返京奏疏多次受到阻拦。")],
      sources:[biography,papers,decisions,gao],
    }),
    frame({
      phase:"aftermath",heading:"“过河”，说的还是北面那条路",
      when:"1128年 · 宗泽病逝于开封",area:"开封 · 黄河两岸",
      bounds:district,view:[114.55,34.90,1.82],mapPlaces:[bian,huazhou],
      caption:"北伐计划未成 · 箭头只示方向",
      lead:"留在开封，回看这句话和他原来的渡河北进打算。",
      spoken:[
        line("一千一百二十八年，宗泽背上生了毒疮，病势加重。将领们来看病，他嘱咐大家继续抗敌。《宋史》记，次日风雨天昏，他没有交代家事，只连喊三声。","resolution"),
        line([lastWords,lastWords,lastWords].join("。")+"。","quote"),
        line("把他的奏疏和这句话放在一起，想过的是城北的黄河，想接应的是河那边的军民。宗泽死在开封，传记记下城里人的哭声，还有他最后一份劝皇帝回京的奏表。","memory"),
      ],
      actions:[
        yellowRiver(),
        light(["kaifeng"]),
        focus("kaifeng","sickbed","official","1128年 · 宗泽病重","将领到开封看望，宗泽嘱咐继续抗敌"),
        {type:"shade",opacity:.16,cueKind:"quote",fallback:13000},
        {type:"float",voice:true,cueKind:"quote",fallback:13000,until:"把他的奏疏和这句话放在一起",untilAt:17500},
        {type:"bearing",paths:[["kaifeng","riverSouth","riverNorth"]],tone:"geography",arrow:true,compact:true,
          direction:"渡河北进 · 宗泽的打算",...at("想过的是城北的黄河",17500)},
        focus("kaifeng","mourning","resident","开封 · 军民哭悼","遗表仍劝高宗回京",at("传记记下城里人的哭声",23800)),
      ],
      sources:[biography,papers,succession],
    }),
    frame({
      phase:"aftermath",heading:"杜充接守，宗颖最后离开",
      when:"1128年以后 · 开封留守交接",area:"开封留守司 · 城下各路人马",
      bounds:district,view:[114.74,34.94,1.70],mapPlaces:[bian],
      caption:"城下部众分散 · 去向未详",
      lead:"同一个留守司，军民请的是宗颖，朝廷任命的是杜充。",
      spoken:[
        line("宗泽去世后，有军民请让他的儿子宗颖接任。朝廷已经任命杜充接守，宗颖只留下来做判官，协理留守司的事务。","resolution"),
        line("《宋史》说，杜充的办法与宗泽不同。宗颖几次劝说都没被采纳，后来请回家服丧。原先聚在城下的人里，有人散去，史书还说有人又出去劫掠。"),
        line("这段史书记的是接守和人马分散。留在城中各家的情形，过了一年，又有一条跟随守军离开的记录。","memory"),
      ],
      actions:[
        light(["kaifeng"]),
        {type:"person-chain",place:"kaifeng",rows:successors,active:0},
        {type:"person-chain",place:"kaifeng",rows:successors,active:1,...at("朝廷已经任命杜充接守",5900)},
        steer("杜充接任东京留守。宗颖留下做判官，协理事务。",[114.74,34.94,1.70],at("宗颖只留下来做判官",8800)),
        {type:"person-chain",place:"kaifeng",rows:successors,active:2,...at("后来请回家服丧",16800)},
        focus("kaifeng","garrison-disbands","resident","城下原来集结的人 · 有人散去","《宋史》没有逐一记下离去者的去向",at("有人散去",21500)),
      ],
      people:[person("杜充","接任的东京留守","宗泽死后由朝廷任命，后来带原部南下。"),
        person("宗颖","留守判官","当地军民曾请他继任。多次进言未被采纳后，他离任归家服丧。")],
      sources:[biography,succession,retreat],
    }),
    frame({
      phase:"aftermath",heading:"有人跟着守军走，走了几天才吃到粮",
      when:"1129—1130年及其后 · 军民离散与记录留存",area:"开封 · 南下人群 · 镇江",
      view:[115.44,34.44,1.62],
      mapPlaces:[bian,guide("jiankang","建康","今南京。《宋史·杜充传》记杜充离开东京，带兵到建康。",du),
        guide("zhenjiang","镇江","宗泽葬于镇江京岘山，后来建享堂、传刻奏议。",memory)],
      caption:"随军居民路线只示南下 · 各户终点未详",
      lead:"从开封往南，分别跟杜充的守军、随军出城的军民，最后去镇江看留下的记录。",
      spoken:[
        line("一千一百二十九年，杜充离开开封，带兵去了建康。副留守郭仲荀也领着余兵离城。《建炎以来系年要录》说，不少开封人跟着郭仲荀走，出城几天才吃到谷食。","resolution"),
        line("上官悟接着代理留守。城里缺粮，一千一百三十年，开封又失守。跟着军队走掉的人后来何处安家，没走的人又怎样熬过来，史书无法逐户交代。"),
        line("把地图移到镇江。宗泽葬在那里，后来有人修享堂、刊传奏疏。从他留下的奏书里，还能读到那些守城、接应和等人回来的人。","memory"),
      ],
      actions:[
        light(["kaifeng"]),
        route(["kaifeng","jiankang"],"envoy","杜充离开开封 · 南下建康",at("带兵去了建康",3800),{traveler:"garrison",travelMs:5200}),
        steer("杜充去建康，郭仲荀后来也带余部离城。",[116.86,32.96,1.43],at("带兵去了建康",3800)),
        route(["kaifeng","southernStop"],"supply","郭仲荀余兵与部分开封居民离城",at("不少开封人跟着郭仲荀走",11600),
          {traveler:"refugees",travelMs:5500}),
        steer("回看开封城外，居民随军而走。只标离城方向。",[115.47,34.06,1.58],at("不少开封人跟着郭仲荀走",11600)),
        focus("kaifeng","food-after-leaving","bowl","部分开封居民随军离城","《要录》记他们离城数日才吃到谷食",at("出城几天才吃到谷食",14200)),
        focus("kaifeng","shangguan","fort","开封 · 上官悟代理留守","余兵离城后，留守司仍在，城里缺粮",at("上官悟接着代理留守",17000),"blocked"),
        focus("kaifeng","kaifeng-lost-again","fort","1130年 · 开封再失守","留城与离城者的结局，史书未逐户交代",at("一千一百三十年，开封又失守",19400),"army"),
        steer("镇江京岘山是宗泽葬处。后人建享堂，也把奏书留了下来。",[118.88,32.06,1.63],at("把地图移到镇江",28100)),
        light(["zhenjiang"],at("把地图移到镇江",28100)),
        focus("zhenjiang","zhenjiang-memory","stele","镇江 · 墓与享堂，奏议流传","守城发生在开封，镇江是后人纪念的地方",at("宗泽葬在那里",29600)),
      ],
      people:[person("郭仲荀","留守司副留守","带余兵出开封。不少居民在他所部离城时跟着一起走。"),
        person("上官悟","代理东京留守","在杜充与郭仲荀离开后接手，城中兵粮渐乏，开封后来失守。")],
      relatedStories:[{id:"emotion-ed-bazi-army",label:"接读王彦与八字军"}],
      nextTheme:{id:"emotion-ed-bazi-army",label:"接看南渡以后北望"},
      sources:[biography,retreat,lostCity,memory,du],
    }),
  ];
}
