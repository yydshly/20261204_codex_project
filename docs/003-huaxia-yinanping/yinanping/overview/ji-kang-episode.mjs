export const jiKangId = "emotion-v4-ji-kang";

const luMeng = ["《三国志》卷五十四 · 吕蒙传","https://zh.wikisource.org/zh-hant/三國志/卷54"];
const wei = ["《三国志》卷四 · 三少帝纪","https://zh.wikisource.org/zh-hant/三國志/卷04"];
const caoShuang = ["《三国志》卷九 · 曹爽传","https://zh.wikisource.org/zh-hant/三國志/卷09"];
const ji = ["《三国志》卷二十一 · 嵇康附传及裴注","https://zh.wikisource.org/zh-hant/三國志/卷21"];
const jin = ["《晋书》卷四十九 · 嵇康、向秀传","https://zh.wikisource.org/zh-hant/晉書/卷049"];
const sima = ["《晋书》卷二 · 司马师、司马昭本纪","https://zh.wikisource.org/zh-hant/晉書/卷002"];
const succession = ["《晋书》卷三 · 武帝纪","https://zh.wikisource.org/zh-hant/晉書/卷003"];
const memory = ["向秀《思旧赋》","https://zh.wikisource.org/zh-hant/思舊賦"];
const chronology = ["《资治通鉴》卷七十八 · 魏纪十","https://zh.wikisource.org/zh-hant/資治通鑑/卷078"];
const ancientCity = ["国家发展改革委 · 汉魏洛阳故城遗址","https://www.ndrc.gov.cn/xwdt/ztzl/dyhgjwhgy/202209/t20220921_1335876.html"];
const ancientCounty = ["复旦大学历史地理研究中心 · 山阳县","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_82502"];
const territoryGuide = ["《中国疆域变迁》· 三国鼎立","../geography/#chapter/three-kingdoms"];

const scene = {places:{
  jiangling:{name:"江陵 · 今湖北荆州",coords:[112.23,30.33],labelSide:"left"},
  fancheng:{name:"樊城 · 今湖北襄阳",coords:[112.14,32.05],labelSide:"left"},
  xunyang:{name:"寻阳一带",coords:[115.85,29.83],precision:"region"},
  middleRiver:{coords:[113.88,29.88]},
  upperRiver:{coords:[113.12,29.39]},
  luoyang:{name:"洛阳 · 曹魏都城",coords:[112.645,34.722]},
  chengdu:{name:"成都 · 蜀汉都城",coords:[104.07,30.66],labelSide:"left"},
  jianye:{name:"建业 · 孙吴都城",coords:[118.78,32.08],labelSide:"left"},
  wei:{name:"曹魏",coords:[112.25,38.15]},
  shu:{name:"蜀汉",coords:[103.8,28.6],labelSide:"left"},
  wu:{name:"孙吴",coords:[115.75,26.5]},
  shanyang:{name:"山阳 · 今焦作一带",coords:[113.43,35.22],labelSide:"left",precision:"region"},
  river:{name:"黄河 · 渡口未详",coords:[112.88,34.92],labelSide:"left",precision:"region"},
  eastMarket:{name:"洛阳东市 · 城区示意",coords:[112.645,34.722],precision:"region"},
}};
const bounds = [98,22,124,42];
const riverReach = [113.65,29.95,1.70];
const wide = [113.05,31.8,.81];
const court = [112.94,34.32,4.15];
const shanyang = [113.27,34.65,5.2];
const twoPlaces = [113.18,34.54,4.35];

const contextMap = {
  replaceTerritories:true,region:[111.3,33.7,114.3,36],locatorOverview:"洛阳与山阳",
  caption:"疆域用250年例 · 事发时间见本幕",
  territories:{},principal:"wei",
  references:[
    {place:"wei",name:"曹魏",idleLabel:"曹魏",shape:{id:"Cao Wei",year:250},color:"#ad7956",tone:"wu"},
    {place:"shu",name:"蜀汉",idleLabel:"蜀汉",shape:{id:"Shu Han",year:250},color:"#7b825e",tone:"court"},
    {place:"wu",name:"孙吴",idleLabel:"孙吴",shape:{id:"Eastern Wu",year:250},color:"#668475",tone:"yue"},
  ],
};
const guide = [
  {label:"江陵",title:"江陵 · 荆州的沿江据点",description:"建安二十四年，关羽北攻樊城，吕蒙溯江进入南郡，江陵转入孙权一方。箭头只指进兵方向。",source:luMeng},
  {label:"洛阳",title:"洛阳 · 曹魏都城和东市所在区域",description:"以汉魏洛阳故城标示都城。嵇康案与东市行刑都落在都城范围，具体牢狱和行刑位置未定位。",source:ancientCity},
  {label:"山阳",title:"河内山阳 · 今河南焦作一带",description:"《思旧赋》说向秀经过山阳旧居。以历史县治帮助辨认区域，旧宅和渡口没有定位。",source:ancientCounty},
  {label:"两份记载",title:"《思旧赋》与《晋书》",description:"向秀写到嵇康临刑前索琴，还写自己听见邻人吹笛。《晋书》记录曲名和太学生请命，属于后出的史传记载。",source:memory},
];
const say = (text,kind="narration") => ({text,kind});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const tab = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={},symbol) => ({type:"light",places,symbol,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const hint = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const clear = timing => ({type:"focus-clear",...timing});
const route = (path,tone,traveler,timing,options={}) => ({
  type:"route",paths:[path],tone,traveler,approximate:true,compact:true,arrow:true,travelMs:3600,...timing,...options,
});
const person = (name,role,summary) => ({name,role,summary});

const caseSteps = [
  {name:"吕巽",event:"告弟弟吕安不孝"},
  {name:"吕安",event:"请友人嵇康作证"},
  {name:"嵇康",event:"说明原委，同遭收押"},
];
const courtSteps = [
  {name:"吕安案",event:"二人已被关押"},
  {name:"钟会",event:"向司马昭进言"},
  {name:"司马昭",event:"听从进言，二人被杀"},
];
const chain = (rows,active,timing) => ({type:"person-chain",place:"luoyang",rows,active,...timing});

function frame({phase,heading,when,where,lead,spoken,view=twoPlaces,eraLabel="曹魏",...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel},spoken,scene,contextMap,
    map:"three-kingdoms",physical_map:true,roomForEraRail:true,showStoryMarkers:false,
    shortSubtitles:true,speechPacing:"continuous",
    regionalCamera:{id:jiKangId,bounds,start:view},
    mapGuide:{opening:lead,places:guide},caption:contextMap.caption,initialTerritories:["wei","shu","wu"],
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*227+430,1000),
    ...visual,
  };
}

export function jiKangEpisode(quote,{chronological=true}={}) {
  const transition = chronological ? "先把时间拨回诸葛亮去世的二百三十四年。地图从洛阳转向成都和汉中，看看蜀汉怎么又守了近三十年。" :
    "下一篇，时间再往后走。西晋末年，中原又乱起来了，祖逖带着乡亲往南走。";
  return [
    frame({
      phase:"opening",heading:"先看江陵怎样易手，再把地图拉到魏、蜀、吴",
      when:"219—229年 · 从汉末到三国",where:"江陵 · 成都 · 洛阳 · 建业",eraLabel:"汉末至三国",
      view:riverReach,map:"jingzhou-hanzhong",segment:2,contextMap:null,physical_map:false,inlinePlayback:true,
      caption:"219年 · 江陵从刘备一方转入孙权控制",
      next_map:"three-kingdoms",cutCue:"接着把地图拉远",cutAfter:17644,
      afterCaption:"250年例 · 魏、蜀、吴三方并立",
      lead:"先找长江中游的江陵，再看三国的都城。",
      stageBeats:[tab("jiangling","江陵易手","孙权控制南郡"),tab("three","三国鼎立","洛阳、成都、建业")],
      spoken:[
        say("时间从东汉边塞走到汉末。地图先停在长江中游的江陵。这里是关羽北攻樊城时的后方。","context"),
        say("二百一十九年，孙权派吕蒙从下游沿江向西进兵。守将麋芳投降，江陵就转入孙权手中。","context"),
        say("接着把地图拉远。二百二十年，曹丕取代汉朝，建立魏，定都洛阳。二百二十一年，刘备在成都称帝，史称蜀汉。","context"),
        say("二百二十九年，孙权称帝，同年迁都建业。这里用成形后的三国地图，先认三个都城。接下来，留在北边的洛阳。","context"),
      ],
      actions:[
        light(["jiangling"]),
        focus("jiangling","jiangling","fort","江陵 · 长江中游","关羽北攻樊城时的后方",at("地图先停在长江中游",2580,2460)),
        light(["fancheng"],at("关羽北攻樊城",5880,5760)),
        clear(at("孙权派吕蒙",10077,1580)),
        route(["xunyang","middleRiver","upperRiver","jiangling"],"envoy","boat",at("孙权派吕蒙",10077,1580),{beat:"jiangling",direction:"沿江西进 · 江陵",until:"接着把地图拉远",untilAt:17644}),
        focus("jiangling","jiangling","fort","江陵易手 · 转入孙权控制","麋芳投降，吕蒙进入江陵",at("江陵就转入孙权手中",15037,6540),"envoy"),
        clear(at("接着把地图拉远",17644)),
        hint("拉远看三国，依次找三个都城。",{beat:"three",...at("接着把地图拉远",17644)},wide),
        light(["luoyang"],at("建立魏，定都洛阳",22304,4660)),
        focus("luoyang","three","fort","魏 · 都城洛阳","220年，曹丕代汉建魏",at("建立魏，定都洛阳",22304,4660)),
        light(["chengdu"],at("刘备在成都称帝",25864,8220)),
        focus("chengdu","three","fort","蜀汉 · 都城成都","221年，刘备在成都称帝",at("刘备在成都称帝",25864,8220)),
        light(["jianye"],at("同年迁都建业",31901,2780)),
        focus("jianye","three","fort","吴 · 都城建业","229年，孙权称帝后迁都",{...at("同年迁都建业",31901,2780),placement:"below"},"envoy"),
      ],
      relatedStories:[{id:"guard-early-jiangling",label:"江陵易手 · 士卒怎样打听家人"}],
      sources:[luMeng,territoryGuide],
    }),
    frame({
      phase:"action",heading:"国号还是魏，洛阳掌权的人已经变了",
      when:"249年起 · 魏末司马氏接连掌权",where:"汉魏洛阳故城一带",view:court,
      caption:"洛阳的权力变化 · 都城位置不变",
      lead:"在洛阳辨认皇帝和掌权者。",
      stageBeats:[tab("coup","249年","司马懿夺权"),tab("succession","255年","司马昭继掌军政"),tab("court","曹奂在位","司马昭主政")],
      spoken:[
        say("洛阳一直是曹魏的都城。二百四十九年，魏帝曹芳和曹爽出城祭拜高平陵。司马懿趁机控制洛阳，后来诛杀曹爽。","context"),
        say("司马懿死后，他的儿子司马师掌权。二百五十五年，司马师死，他的弟弟司马昭接掌军政。","context"),
        say("嵇康出事时，魏帝是曹奂。坐在皇位上的仍是曹家的人，作主的是大将军司马昭。嵇康和朋友们的故事，就发生在这段时间。","context"),
      ],
      actions:[
        light(["luoyang"]),
        focus("luoyang","coup","official","249年 · 司马懿控制洛阳","趁魏帝曹芳和曹爽出城发动政变",at("司马懿趁机控制洛阳",6740,6620),"army"),
        focus("luoyang","succession","official","司马懿之后 · 司马师掌权","父子先后主政",at("儿子司马师掌权",12247,1740),"army"),
        focus("luoyang","succession","official","255年 · 司马昭接掌军政","司马昭是司马师的弟弟",at("司马昭接掌军政",17487,6980),"army"),
        focus("luoyang","court","official","魏帝曹奂 · 大将军司马昭","曹奂是皇帝，司马昭主导朝政",at("魏帝是曹奂",20976,1380),"geography"),
      ],
      sources:[caoShuang,wei,sima,ji],
    }),
    frame({
      phase:"action",heading:"从洛阳移到山阳，嵇康在这里打铁，也在这里交朋友",
      when:"曹魏晚年 · 吕安案发生之前",where:"洛阳 ↔ 河内山阳",view:twoPlaces,
      caption:"山阳 · 以古县治一带辨认方位",
      lead:"从洛阳移到朋友们往来的山阳。",
      stageBeats:[tab("ji","嵇康是谁","写文章，会弹琴"),tab("forge","嵇康与向秀","在山阳一起打铁"),tab("friends","吕安与向秀","在山阳灌园")],
      spoken:[
        say("嵇康，字叔夜，和曹魏宗室有婚姻关系，曾做过中散大夫。他写文章，也擅长弹琴。"),
        say("现在从洛阳往东北看，黄河北边有个山阳县，在今天河南焦作一带。嵇康曾住在这里，和向秀一起打铁，补贴日用。"),
        say("向秀也和吕安一起在山阳给菜园浇水。吕安是嵇康往来的朋友。向秀后来写，他们三个住得很近。"),
      ],
      actions:[
        light(["luoyang"]),
        focus("luoyang","ji","book","嵇康 · 字叔夜","曾任中散大夫，也写文章、弹琴",at("嵇康，字叔夜",120)),
        light(["shanyang"],at("黄河北边有个山阳县",11308,2240),"region"),
        hint("山阳在今焦作一带，旧居未定位。",at("黄河北边有个山阳县",11308,2240),shanyang),
        {type:"bearing",paths:[["luoyang","shanyang"]],direction:"向东北看山阳",approximate:true,arrow:true,...at("黄河北边有个山阳县",11308,2240)},
        focus("shanyang","forge","hammer","嵇康、向秀 · 一起打铁","《晋书》记二人以此补贴日用",at("和向秀一起打铁",17568,8500),"envoy"),
        focus("shanyang","friends","water","吕安、向秀 · 山阳灌园","两位朋友也常在山阳往来",at("在山阳给菜园浇水",22319,1480),"envoy"),
      ],
      people:[
        person("嵇康","曹魏文人，字叔夜","曾任中散大夫。史传留下他写文章、弹琴和在山阳与向秀打铁的记载。"),
        person("向秀","嵇康、吕安的朋友","《晋书》记他帮嵇康打铁，也同吕安在山阳灌园。"),
        person("吕安","嵇康、向秀的朋友","与两人往来密切。《思旧赋》序说三人住得近。"),
      ],
      sources:[ji,jin,memory,ancientCounty],
    }),
    frame({
      phase:"action",heading:"吕巽告弟弟不孝，替吕安作证的嵇康也被关押",
      when:"魏景元年间 · 吕安案",where:"洛阳 · 案件牵涉朝廷",view:court,
      caption:"案情据史传 · 收押地点未详",
      lead:"依次看告状、作证和收押。",
      stageBeats:[tab("accuse","吕巽告状","指控吕安不孝"),tab("call","吕安请人作证","请到朋友嵇康"),tab("witness","嵇康作证","随后也被收押")],
      spoken:[
        say("吕安的哥哥叫吕巽。《三国志》的裴松之注引《魏氏春秋》说，吕巽侵害了吕安的妻子徐氏，后来反过来告弟弟不孝。"),
        say("吕安因此被收押。他请嵇康替自己作证。嵇康说明了他知道的原委，结果自己也被关押。"),
        say("《晋书》记下了兄长告状、两位朋友一起入狱。徐氏自己的话和她后来的遭遇，这几份记载都没有留下。"),
      ],
      actions:[
        light(["luoyang"]),
        chain(caseSteps,0,{beat:"accuse",...at("反过来告弟弟不孝",7380,7260)}),
        chain(caseSteps,1,{beat:"call",...at("他请嵇康替自己作证",10721,1460)}),
        chain(caseSteps,2,{beat:"witness",...at("结果自己也被关押",14721,5460)}),
        hint("徐氏也在案中，当事人的陈述未存。",at("徐氏自己的话",21171,4460)),
      ],
      people:[
        person("吕巽","吕安的兄长","《三国志》裴注引《魏氏春秋》说他先侵害徐氏，后来诬告弟弟不孝。"),
        person("徐氏","吕安的妻子","裴注引用的旧书记下她受到的侵害。现有记载没有留下她的陈述和后来的遭遇。"),
        person("吕安","被兄长控告的人","被收押后请嵇康作证。后来和嵇康同遭处死。"),
      ],
      sources:[jin,ji],
    }),
    frame({
      phase:"action",heading:"钟会把案子说成朝廷的事，司马昭听从了他",
      when:"魏景元年间 · 案件扩大",where:"洛阳 · 曹魏朝廷",view:court,
      caption:"进言与处置 · 据《三国志》裴注和《晋书》",
      lead:"从二人被收押，看到钟会进言。",
      stageBeats:[tab("custody","吕安和嵇康","已被关押"),tab("petition","钟会进言","借案主张除掉二人"),tab("sentence","司马昭听从","两人都被处死")],
      spoken:[
        say("案子到了这里，吕安和嵇康都已被关押。此时，有个在朝中受司马昭信任的人出面，他叫钟会。"),
        say("《晋书》说，钟会指责两人的言论坏了礼法和规矩，劝司马昭借这件案子把他们除掉。这样的指控，已经超出了吕家那场争执。"),
        say("司马昭听从了钟会。结局落到两个人身上，吕安和嵇康都被处死。","resolution"),
      ],
      actions:[
        light(["luoyang"]),
        chain(courtSteps,0,{beat:"custody",...at("都已被关押",2480,2360)}),
        chain(courtSteps,1,{beat:"petition",...at("钟会指责两人的言论",9798,1060)}),
        chain(courtSteps,2,{beat:"sentence",...at("司马昭听从了钟会",19029)}),
      ],
      people:[
        person("钟会","受司马昭信任的曹魏官员","借吕安案进言，主张除掉吕安和嵇康。原本案牍未见留存。"),
        person("司马昭","曹魏末年实际主持军政的人","史传记他听从钟会的建议，吕安和嵇康均被杀。"),
      ],
      sources:[ji,jin,sima],
    }),
    frame({
      phase:"action",heading:"洛阳东市，史书记下嵇康临刑弹琴",
      when:"约263年 · 魏景元年间，具体年份有异说",where:"汉魏洛阳故城 · 东市所涉区域",view:court,
      caption:"东市按洛阳故城区域标示",
      lead:"东市在都城，行刑处未定位。",
      stageBeats:[tab("market","洛阳东市","太学生请命未准"),tab("qin","临刑取琴","向秀也写到此事"),tab("score","《广陵散》","曲名见后出史传")],
      spoken:[
        say("《晋书》把行刑地点写作洛阳东市。太学生请求让嵇康做他们的老师，没有获准。"),
        say("向秀的《思旧赋》序也记下，嵇康临刑前看了看日影，要来琴弹奏。《晋书》记下的曲名是《广陵散》，还记了他的一句感叹。"),
        say(quote.text,"quote"),
        say("今天还能见到同名琴谱。那天刑场上具体怎么弹，仅凭这些记载已经难以还原。","memory"),
      ],
      actions:[
        light(["eastMarket"],{},"region"),
        focus("eastMarket","market","fort","东市 · 洛阳行刑所涉区域","太学生请以他为师，未获准",at("洛阳东市",2220,2100),"army"),
        {type:"shade",opacity:.22,...at("嵇康临刑前看了看日影",9938,2600)},
        focus("eastMarket","qin","music","嵇康 · 临刑取琴","向秀写到索琴，史传记为《广陵散》",at("要来琴弹奏",12118,4780),"geography"),
        {type:"float",text:"「"+quote.text+"」",attribution:quote.by,cueKind:"quote",beat:"score",
          fallback:19099,until:"今天还能见到同名琴谱",untilAt:21637},
        hint("现存琴谱与行刑当日的演奏无法直接对照。",at("今天还能见到同名琴谱",21637)),
      ],
      sources:[jin,ji,memory,chronology],
    }),
    frame({
      phase:"action",heading:"向秀又经过山阳，邻人的笛声让他想起两位朋友",
      when:"嵇康、吕安死后 · 向秀经过旧居",where:"黄河一带 → 山阳旧居所在区域",view:twoPlaces,
      caption:"按赋中所记标山阳，渡口未详",
      lead:"到黄河北边，看向秀经过的山阳。",
      stageBeats:[tab("cross","渡过黄河","经过山阳旧居"),tab("flute","邻人吹笛","想起往日相聚"),tab("written","写进《思旧赋》","同时记下两位朋友")],
      spoken:[
        say("后来，向秀向西行。《思旧赋》写他渡过黄河，经过山阳旧居。图上只标山阳所在的区域和渡河方向。","memory"),
        say("他写，那时日头快落了，天气寒冷，听见邻人吹笛，便想起从前几个人相聚的日子。","memory"),
        say("向秀把这段经过写成《思旧赋》。他在赋的开头提到嵇康和吕安，写他们曾住得很近，后来两人都因案被杀。","memory"),
      ],
      actions:[
        light(["river"],at("渡过黄河",3240,3120),"water"),
        hint("向秀记了渡河和经过山阳，渡口未详。",{beat:"cross",...at("经过山阳旧居",4200,4080)},shanyang),
        light(["shanyang"],at("经过山阳旧居",4200,4080),"region"),
        focus("shanyang","flute","flute","向秀 · 旧屋旁听到笛声","日暮，邻人的笛声唤起旧事",at("听见邻人吹笛",12368,3140),"envoy"),
        focus("shanyang","written","book","《思旧赋》· 向秀写给故人","赋序同时记着嵇康和吕安",at("写成《思旧赋》",18101,1240),"message"),
      ],
      people:[person("向秀","经过山阳旧居的人","自己写下渡河、日暮和邻人吹笛。不仅记嵇康，也在赋序中写下吕安。")],
      sources:[memory,jin,ancientCounty],
    }),
    frame({
      phase:"aftermath",heading:"洛阳换了政权，山阳旧事留在向秀的文字里",
      when:"265年 · 司马炎代魏建晋",where:"洛阳 · 山阳",view:twoPlaces,eraLabel:"魏晋之际",
      map:"three-kingdoms",physical_map:false,contextMap:null,
      caption:"250年例 · 曹魏洛阳",
      next_map:"western-jin-founded",cutCue:"司马炎取代曹魏",cutAfter:4140,cutOffset:4020,
      afterCaption:"司马炎代魏 · 西晋建立",
      lead:"再认一次洛阳和山阳。",
      stageBeats:[tab("jin","265年","司马炎代魏建晋"),tab("memory","向秀的文字","保存两个朋友的名字"),tab("next","下一篇",chronological?"诸葛亮身后的蜀汉":"西晋末年的南渡")],
      spoken:[
        say("二百六十五年，司马昭去世。他的儿子司马炎取代曹魏，在洛阳建立西晋。国号从魏换成了晋。","resolution"),
        say("再往黄河北边看，向秀留下了山阳的旧屋和两位朋友的名字。《晋书》保存了他的《思旧赋》。","memory"),
        say(transition,"memory"),
      ],
      actions:[
        light(["luoyang"]),
        focus("luoyang","jin","fort","265年 · 司马炎代魏建晋","改了国号，都城仍在洛阳",at("司马炎取代曹魏",4140,4020)),
        light(["shanyang"],at("再往黄河北边看",10527),"region"),
        focus("shanyang","memory","book","山阳 · 《思旧赋》记下的旧地","向秀记嵇康，也记吕安",at("向秀留下了山阳的旧屋",11807,1280),"message"),
        hint(chronological?"下一篇，从洛阳回看成都和汉中。":"下一篇，祖逖带乡亲南下。",
          {beat:"next",...at(chronological?"先把时间拨回":"下一篇，时间再往后走",17619)},wide),
      ],
      nextTheme:chronological ? {id:"expansion-shu-han-successors",label:"接着看诸葛亮身后的蜀汉"} :
        {id:"emotion-ed-northern-forts",label:"接着看祖逖南渡"},
      sources:[succession,memory,jin],
    }),
  ].map((shot,originalOrder)=>({...shot,originalOrder}));
}
