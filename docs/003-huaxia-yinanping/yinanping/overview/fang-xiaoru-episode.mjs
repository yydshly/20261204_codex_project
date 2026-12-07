import {fangTerritories} from "./fang-territories.mjs";

export const fangXiaoruId = "emotion-hero-fang-xiaoru";
export const fangTitle = "方孝孺 · 从元明易代到南京易主";

const taizu = ["《明史》卷一 · 太祖本纪，取集庆、鄱阳湖与平江","https://zh.wikisource.org/wiki/明史/卷1"];
const founding = ["《明史》卷二 · 太祖本纪，建明和北伐","https://zh.wikisource.org/wiki/明史/卷2"];
const jianwen = ["《明史》卷四 · 惠帝本纪，削藩、金川门与宫火","https://zh.wikisource.org/wiki/明史/卷4"];
const yongle = ["《明史》卷五 · 成祖本纪，北平起兵至南京","https://zh.wikisource.org/wiki/明史/卷5"];
const relocation = ["《明史》卷七 · 成祖本纪，营建与迁都北京","https://zh.wikisource.org/wiki/明史/卷7"];
const cotton = ["上海市文化和旅游局 · 黄道婆纪念馆与乌泥泾","https://whlyj.sh.gov.cn/wbzx/20201016/40c018d32d55490190647d3a5f3e7d67.html"];
const memorial = ["《明史》卷一四一 · 方孝孺、齐泰等传","https://zh.wikisource.org/zh-hans/明史_(四庫全書本)/卷141"];
const biography = ["《明史·方孝孺传》","https://www.shidianguji.com/book/LS0024/chapter/LS0024_311"];
const record = ["《明太宗实录》卷九下 · 金川门、方孝孺被执","https://upload.wikimedia.org/wikipedia/commons/c/ca/SSID-12276668_%E6%98%8E%E5%AF%A6%E9%8C%84_9_%E6%98%8E%E5%A4%AA%E5%AE%97%E5%AF%A6%E9%8C%84_%E5%8D%B7%E4%B8%80%E8%87%B3%E4%B9%9D%E4%B8%8B_%E5%8D%B7%E5%8D%81%E4%B8%8A%E8%87%B3%E4%BA%8C%E5%8D%81%E4%B8%8A.pdf#page=184"];
const later = ["谷应泰《明史纪事本末》卷十八 · 壬午殉难","https://www.shidianguji.com/zh/book/SK0792/chapter/1m10koqa65jiy"];
const debate = ["杨永康 · 方孝孺拒草诏叙事的演变（《明史研究论丛》第23辑）","https://www.aisixiang.com/data/184313.html"];
const tenSources = ["《高岱及其〈鸿猷录〉研究》·《野记》与十族说的文献脉络","https://tdr.lib.ntu.edu.tw/retrieve/f90450fe-96d8-41e1-bff5-44d8f0e473d2/ntu-112-2.pdf#page=89"];
const tomb = ["南京市文旅局 · 市级文物保护单位名录，方孝孺墓","https://wlj.nanjing.gov.cn/zwgk/wwbhml/202501/P020251127642608100392.pdf#page=2"];
const collection = ["《逊志斋集》目录 · 四部丛刊本","https://www.shidianguji.com/book/SBCK264/chapter/SBCK264_3"];
const outlines = ["Cliopatria v0.2.1 · 早明与北元年区间","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  wuni:place("乌泥泾 · 今上海华泾一带",121.462,31.128),
  haozhou:place("濠州 · 今安徽凤阳临淮关一带",117.57,32.88),
  hezhou:place("",118.35,31.72),
  jiqing:place("集庆 · 后改应天，今南京",118.79,32.055),
  wuhu:place("",118.37,31.37),
  anqing:place("",117.05,30.54),
  hukou:place("",116.22,29.74),
  poyang:place("鄱阳湖 · 交战水域示意",116.26,29.06),
  pingjiang:place("平江 · 今苏州",120.62,31.31),
  dadu:place("大都 · 元都，今北京",116.39,39.91),
  shangdu:place("上都 · 今内蒙古正蓝旗一带",116.18,42.36),
  nanjing:place("南京 · 明初应天府",118.795,32.053),
  bianliang:place("开封 · 周王封地",114.35,34.80),
  kaifeng:place("开封 · 河南",114.35,34.80),
  jingzhou:place("荆州 · 湘王封地",112.19,30.35),
  qingzhou:place("青州 · 齐王封地",118.48,36.68),
  datong:place("大同 · 代王封地",113.30,40.08),
  yunnan:place("云南 · 岷王曾就藩",102.71,25.05),
  beiping:place("北平 · 燕王驻地，今北京",116.39,39.91),
  zhending:place("真定 · 今河北正定",114.57,38.15),
  baigou:place("白沟河 · 今河北雄县一带",116.08,39.06),
  dezhou:place("德州",116.30,37.45),
  jinan:place("济南",117.02,36.67),
  dongchang:place("东昌 · 今山东聊城",115.98,36.45),
  guantao:place("馆陶 · 渡黄河节点示意",115.27,36.53),
  xuzhou:place("徐州",117.18,34.26),
  lingbi:place("灵璧 · 今安徽灵璧一带",117.55,33.54),
  sizhou:place("泗州 · 淮河一带",118.46,33.035),
  xuyi:place("",118.53,33.00),
  yangzhou:place("扬州",119.42,32.40),
  guazhou:place("瓜洲 · 长江北岸",119.39,32.24),
  zhenjiang:place("镇江 · 长江南岸",119.44,32.20),
  yangtze:place("长江（今河道）",119.16,32.18),
  longtan:place("龙潭 · 今南京栖霞",119.06,32.19),
  jinchuan:place("金川门 · 南京旧城北侧约位",118.777,32.103),
  palace:place("明故宫一带 · 今南京",118.820,32.043),
  jubo:place("聚宝门 · 今南京中华门",118.778,32.008),
  tomb:place("方孝孺墓 · 南京雨花台",118.785,31.997),
  ninghai:place("宁海 · 今浙江宁海",121.43,29.29),
  hanzhong:place("汉中 · 方孝孺曾任教授",107.03,33.07),
  beijing:place("北京 · 1421年朱棣迁都",116.40,39.91),
  oldYuan:place("",107.1,39.9),
  earlyMing:place("",109.0,30.9),
  laterMing:place("",110.0,30.5),
  northYuan:place("",112.4,46.7),
}};

const wide = [103.1,24.1,126.3,49.1];
const east = [109.9,25.5,124.8,42.3];
const river = [113.36,29.9,122,36.8];
const capital = [117.94,31.71,119.86,32.50];
const basin = [119.09,32.12,1.32];
const city = [118.79,32.055,2.60];
const plain = {replaceTerritories:true,references:[]};
const contextMap = {
  replaceTerritories:true,territories:fangTerritories,principal:"laterMing",
  references:[
    {place:"oldYuan",name:"元",idleLabel:"元",color:"#88779f",shape:{year:1300,id:"Yuan Dynasty"}},
    {place:"northYuan",name:"北元",idleLabel:"北元",color:"#88779f"},
    {place:"earlyMing",name:"明",idleLabel:"明",color:"#b5694d"},
    {place:"laterMing",name:"明",idleLabel:"明",color:"#b5694d"},
  ],
};
const early = ["earlyMing","northYuan"];
const reign = ["laterMing","northYuan"];
const oldYuan = ["oldYuan"];
const baseNote = "1385—1401年样本 · 燕军与朝廷同属明朝";

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,stagger:300,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (id,label,description,source) => ({place:id,label,title:scene.places[id].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const route = (path,tone,direction,timing={},options={}) => ({
  type:"route",paths:[path],tone,direction,directionOverall:true,approximate:true,arrow:true,compact:true,
  travelMs:4600,...timing,...options,
});
const retire = (until,untilAt) => ({until,untilAt});
const territory = (places,caption,timing={}) => ({type:"territory-context",places,highlight:places,caption,...timing});
const clear = timing => ({type:"focus-clear",...timing});

const ying = guide("nanjing","南京","朱元璋取集庆后改应天府，在此开国。建文年间都城仍在应天，今称南京。",founding);
const yan = guide("beiping","北平","元的大都在1368年被明军接管，改称北平。朱棣就藩后驻此，在1399年起兵。",yongle);
const gate = guide("jinchuan","金川门","1402年，谷王朱橞和李景隆等开门纳燕军。南京旧城北侧点位为约位。",yongle);
const crossing = guide("guazhou","瓜洲","《明史》记朱棣自江北瓜洲渡长江，随后占领镇江。沿今地表示渡江的大方向。",yongle);
const huizhou = guide("ninghai","宁海","浙江宁海是方孝孺的故乡。他后来在汉中任教授，被召到南京给建文帝讲书。",biography);
const yuandi = person("元顺帝","元末在大都的皇帝","朱元璋建明后，明军进逼大都，他率后妃、太子等向北撤到上都。");
const hongwu = person("朱元璋","明太祖","元末起兵，从应天经营江南。1368年在应天称帝，国号大明。");
const young = person("朱允炆","朱元璋之孙，建文帝","父亲朱标早逝。祖父去世后继位，接受齐泰、黄子澄等人的意见削藩。");
const prince = person("朱棣","朱元璋第四子，燕王","就藩北平，1399年起兵。1402年进入南京，随后称帝，后来迁都北京。");
const fang = person("方孝孺","宁海人，建文朝翰林","师从宋濂，曾在汉中教书。给建文帝讲书、议政，战时起草讨燕诏令。");

function frame({phase,heading,when,area,lead,spoken,map="ming-beijing",bounds=east,view=[116.56,35.1,1.12],
  caption=baseNote,mapPlaces=[yan,ying],context=contextMap,initial=reign,...visual}) {
  return {phase,scene,map,heading,orientation:{when,area,eraLabel:map==="dadu"?"元末明初":"明初"},
    spoken,caption,contextMap:context,initialTerritories:initial,physical_map:true,mapGuide:{opening:lead,places:mapPlaces},
    regionalCamera:{id:fangXiaoruId,bounds,start:view},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(item=>item.kind!=="quote").map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual};
}

export function fangXiaoruEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"从乌泥泾往西，元末的长江下游变了",
      when:"1351—1367年 · 元末各路起兵",area:"松江乌泥泾 · 濠州 · 应天 · 鄱阳湖 · 平江",
      map:"dadu",initial:oldYuan,bounds:[111.1,26.3,124.7,36.1],view:[118.6,29.15,1.16],
      caption:"1300年旧图参照 · 元末控制变化以城点示意",
      mapPlaces:[guide("wuni","乌泥泾","黄道婆返乡的乌泥泾约在今上海华泾。这里只用今地回看江南的方位。",cotton),
        guide("jiqing","集庆／应天","1356年朱元璋攻取集庆，改称应天府。",taizu),
        guide("poyang","鄱阳湖","1363年朱元璋与陈友谅交战的大致水域。",taizu)],
      lead:"从长江入海处逆流往西。先看朱元璋怎样在南京站住脚，再看上下游的两个对手。",
      spoken:[
        line("上一回，我们停在乌泥泾。迁祠的记载已经到了元末。沿长江往西看，北面仍是元廷，江淮却有多路起兵，江南也逐渐分在不同势力手里。","context"),
        line("朱元璋先在濠州参加郭子兴的队伍。后来带兵过江，一三五六年占了集庆，把它改称应天。应天就在今天南京，他以后就在这里站住脚。"),
        line("应天上游，陈友谅是强敌。一三六三年，两军在鄱阳湖打了一仗，陈友谅战死。应天东边，张士诚守平江，也就是今天苏州。又过四年，朱元璋的军队攻下平江。"),
      ],
      actions:[
        light(["wuni"]),
        focus("wuni","wuni-to-yuan","loom","从乌泥泾接到元末","沿长江向西找集庆，也就是后来的应天"),
        light(["haozhou"],at("在濠州参加郭子兴",14500)),
        route(["haozhou","hezhou","jiqing"],"march","从濠州一带过江取集庆",at("带兵过江",18600),{traveler:"garrison",...retire("应天上游",28500)}),
        focus("jiqing","jiqing-taken","fort","1356年 · 集庆改应天","朱元璋在长江下游取得据点",at("一三五六年占了集庆",19400),"army"),
        light(["poyang"],at("陈友谅是强敌",31500)),
        route(["jiqing","wuhu","anqing","hukou","poyang"],"army","应天向西 · 鄱阳湖交战",at("两军在鄱阳湖",34800),{traveler:"boat",water:true,...retire("应天东边",40000)}),
        focus("poyang","poyang-fought","boat","1363年 · 鄱阳湖","陈友谅战死，朱元璋取得上游优势",at("两军在鄱阳湖",34800),"army"),
        light(["pingjiang"],at("张士诚守平江",40700)),
        route(["jiqing","pingjiang"],"march","应天向东 · 进取平江",at("朱元璋的军队攻下平江",47500),{traveler:"garrison",travelMs:2450}),
        focus("pingjiang","pingjiang-falls","fort","1367年 · 平江被攻下","张士诚据地在应天东面",at("朱元璋的军队攻下平江",47500),"army"),
      ],
      people:[hongwu,person("陈友谅","据长江中游的对手","与朱元璋军交战，1363年死于鄱阳湖之战。"),
        person("张士诚","据平江一带的对手","平江在今苏州，1367年被朱元璋军攻下。")],
      sources:[cotton,taizu,founding,outlines],
    }),
    frame({
      phase:"action",heading:"应天立明，同一年明军进入元大都",
      when:"1367—1368年 · 建明与元廷北撤",area:"南京 · 山东 · 河南 · 大都 · 上都",
      map:"dadu",next_map:"ming-beijing",cutCue:"徐达随后进入大都",cutAfter:30600,
      afterCaption:"1375—1384年样本 · 北元与明的后续形势",
      initial:oldYuan,bounds:wide,view:[115.30,36.0,.98],
      caption:"1300年旧图参照 · 北伐按节点示意",mapPlaces:[ying,yan,
        guide("shangdu","上都","1368年元顺帝退出大都，向北到了上都。点取今内蒙古正蓝旗上都遗址一带。",founding)],
      lead:"先看南京什么时候成为明朝都城，再看明军、元廷在同一张地图上分别往哪边走。",
      spoken:[
        line("扫清江南两个主要对手以后，朱元璋让徐达、常遇春带兵北伐。明军先取山东，再进河南。就在北伐还在进行时，一三六八年，朱元璋在应天称帝，国号大明。"),
        line("这一年，明军继续北上，逼近大都。元顺帝带着后妃和太子北撤，退到上都。徐达随后进入大都。这座城换了政权，又改叫北平。"),
        line("北方草原上仍有向北退去的蒙古政权，后世常称北元。图上换成几年后的疆域样本。南面的应天是明朝的京城，北平仍是面对北方的重镇。"),
      ],
      actions:[
        light(["nanjing","dadu"]),
        route(["nanjing","xuzhou","jinan"],"march","徐达、常遇春先取山东",at("带兵北伐",4500),{traveler:"garrison",...retire("继续北上",16300)}),
        route(["jinan","kaifeng"],"march","再向西进河南",at("再进河南",9150),{traveler:"garrison",travelMs:2800,...retire("继续北上",16300)}),
        light(["kaifeng"],at("再进河南",9150)),
        focus("nanjing","ming-founded","official","1368年 · 朱元璋在应天建立明朝","明军北伐仍在进行",at("朱元璋在应天称帝",13700),"army"),
        route(["kaifeng","dadu"],"march","明军继续北上，逼近大都",at("继续北上",16300),{traveler:"garrison"}),
        route(["dadu","shangdu"],"retreat","元廷退出大都，北撤上都",at("元顺帝带着后妃和太子北撤",26700),{traveler:"party"}),
        light(["shangdu"],at("退到上都",28900),{symbol:"label"}),
        territory(early,"1375—1384年样本 · 明与北元的大势",at("徐达随后进入大都",30600)),
        focus("beiping","dadu-changes","fort","1368年 · 明军进入大都","元廷北撤，城后来改称北平",at("徐达随后进入大都",30600),"army"),
        steer("同一座大都改名北平。南京是明朝都城，草原上仍有北元。",[115.3,36.8,.99],at("北方草原上仍有",36400)),
      ],
      people:[hongwu,yuandi,person("徐达、常遇春","明军北伐将领","朱元璋遣二人领兵，徐达在1368年率军进入大都。")],
      sources:[taizu,founding,outlines],
    }),
    frame({
      phase:"action",heading:"孙子继位，为什么先收叔父们的权力？",
      when:"1398—1399年 · 建文帝削藩",area:"南京朝廷 · 开封等王府 · 北平燕王府",
      bounds:[100.3,26.5,124.4,45.7],view:[113.6,33.0,1.11],
      caption:"王府用地点定位 · 封藩仍属明朝",
      mapPlaces:[ying,yan,guide("bianliang","开封","周王的封地。建文帝即位后，周王先被废为庶人，随后其他几位藩王也被削。",jianwen)],
      lead:"先找南京的新皇帝，再把镜头放到北平的叔父。削藩指收回受封诸王的权力。",
      spoken:[
        line("朱元璋让儿子们分驻各地作藩王，有些掌握护卫兵。燕王朱棣在北平，多次带兵在北方作战。后来太子朱标先去世，朱元璋立朱标的儿子为皇太孙。"),
        line("一三九八年，朱元璋去世，孙子朱允炆在南京继位，也就是建文帝。他和齐泰、黄子澄等人担心，手握军队的叔父不受中央节制，于是逐步收回诸王权力，这叫削藩。"),
        line("开封的周王先被废。接着代王、湘王、齐王、岷王陆续被处分。北平也派新官去监视燕王。一三九九年，朱棣在北平起兵，声称要替朝廷除去齐泰、黄子澄等人，把出兵叫做靖难。"),
      ],
      actions:[
        light(["beiping","nanjing"]),
        focus("beiping","prince-defends-north","soldier","燕王朱棣 · 受封驻北平","朱元璋之子，多次领兵在北方作战",at("燕王朱棣在北平",6250)),
        focus("nanjing","imperial-grandson","official","1398年 · 朱允炆继位","朱元璋之孙，太子朱标之子",at("孙子朱允炆在南京继位",16700)),
        focus("nanjing","plan-to-curb-princes","letter","南京朝廷 · 削减藩王权力","齐泰、黄子澄等参与谋议，重点是诸王掌兵",at("这叫削藩",28900)),
        light(["bianliang"],at("开封的周王先被废",30400)),
        focus("bianliang","zhou-prince-first","tablet","开封周王 · 先被废","代、湘、齐、岷四王随后陆续被处分",at("开封的周王先被废",30400)),
        light(["datong","jingzhou","qingzhou","yunnan"],at("代王、湘王、齐王、岷王",33300),{symbol:"label",stagger:520}),
        steer("地图往北移。被削的藩王和南京仍在明朝版图里，北平将成为燕军的出发点。",[115.6,36.45,1.10],at("北平也派新官",38300)),
        focus("beiping","yan-rebels","soldier","1399年 · 朱棣在北平起兵","靖难是燕王采用的名号，战事发生在明朝内部",at("朱棣在北平起兵",43400),"army"),
      ],
      people:[young,prince,person("齐泰、黄子澄","建文帝的大臣","参与削藩谋议，朱棣起兵时将他们列为打击对象。")],
      sources:[jianwen,yongle,memorial],
    }),
    frame({
      phase:"action",heading:"北平保住了，燕军在山东也吃过败仗",
      when:"建文元年至二年冬 · 北平、白沟河与济南",area:"北平 · 河北 · 山东",
      bounds:[111.7,34.2,122.6,42.5],view:[116.2,36.7,1.15],
      caption:"战事按史书节点推进 · 河北山东诸战不同时",
      mapPlaces:[yan,guide("baigou","白沟河","1400年，燕军与李景隆所领朝廷军交战。范围取今雄县以北一带约位。",yongle),
        guide("jinan","济南","铁铉、盛庸等守济南。燕军未能攻下，随后撤兵。",jianwen)],
      lead:"分辨两种路线。燕军从北平出发，南京派出的军队向北来攻，战局曾多次反复。",
      spoken:[
        line("南京先派耿炳文北上，在真定一带与朱棣交战。朝廷换李景隆领兵以后，他一度围住北平。燕王的儿子朱高炽留守，朱棣赶回来击退了李景隆。"),
        line("一四零零年，两军又在白沟河开战。李景隆兵败，燕军转向山东，取了德州，又围住济南。参政铁铉和守将盛庸等人守住了城，朱棣没打下来，带兵撤退。"),
        line("同年冬天，朝廷军在东昌打败燕军，燕将张玉战死。北平到南京的路没有马上打通。两边仍在争夺，直到后来燕军改变进兵方向。"),
      ],
      actions:[
        light(["beiping","zhending"],{}, {symbol:"label"}),
        route(["zhending","beiping"],"march","朝廷军北上，围北平",at("他一度围住北平",8000),{traveler:"garrison",...retire("击退了李景隆",14700)}),
        focus("beiping","beiping-held","fort","北平 · 朱高炽留守","朱棣还师，朝廷军撤去",at("朱高炽留守",10900)),
        light(["baigou","dezhou","jinan"],at("两军又在白沟河",17200)),
        route(["beiping","baigou","dezhou","jinan"],"army","燕军经白沟河转向德州、济南",at("李景隆兵败",21500),{traveler:"garrison",...retire("带兵撤退",31300)}),
        focus("jinan","jinan-resists","fort","济南 · 铁铉、盛庸守住城","燕军围城未克，随后撤去",at("铁铉和守将盛庸",26200)),
        route(["jinan","dezhou"],"retreat","燕军从济南撤围",at("带兵撤退",31300),{traveler:"garrison",...retire("朝廷军在东昌",35300)}),
        light(["dongchang"],at("朝廷军在东昌",35300)),
        focus("dongchang","dongchang-reversal","soldier","建文二年冬 · 朝廷军在东昌取胜","燕将张玉战死",at("朝廷军在东昌",35300)),
      ],
      people:[prince,person("李景隆","建文朝领兵北伐的将领","接替耿炳文，曾围北平，在白沟河战败。后来又出现在金川门开门一幕。"),
        person("铁铉、盛庸","济南守御的官员和将领","率城中军民守济南，燕军退去。")],
      sources:[jianwen,yongle,memorial],
    }),
    frame({
      phase:"action",heading:"燕军转向江淮，走到南京对岸",
      when:"1402年前半 · 渡黄河、取灵璧、趋扬州",area:"北平 · 灵璧 · 泗州 · 扬州",
      bounds:east,view:[116.35,34.0,1.01],
      caption:"连线只标行军大方向 · 不表示整片地区同时易手",
      mapPlaces:[yan,guide("lingbi","灵璧","1402年朱棣军在灵璧击败何福、平安等建文朝军队。点位只示今县一带。",yongle),crossing],
      lead:"用三个落点看燕军南下。先渡黄河，再到灵璧，最后沿淮河往扬州。",
      spoken:[
        line("到了战事的最后一年，朱棣的军队不再把重心放在攻济南。他们从北平一路往南，经过馆陶一带渡过当时的黄河，向徐州、淮河方向推进。"),
        line("朝廷的兵还在拦。双方在徐州以南反复交战。灵璧一带，燕军打败何福、平安等人的军队，朝廷的重要兵力被打散。朝廷还在南京，后来却接连丢了江北的据点。"),
        line("燕军下泗州、越过淮河，经盱眙趋向扬州。朱棣判断，靠近长江比继续攻坚更能牵动京城。到扬州以后，燕军到了南京附近的长江北岸。"),
      ],
      actions:[
        light(["beiping"]),
        route(["beiping","guantao","xuzhou"],"army","北平向南 · 过旧黄河到徐州一带",at("从北平一路往南",5450),
          {traveler:"garrison",travelMs:7100,...retire("燕军下泗州",30800)}),
        light(["guantao","xuzhou"],at("经过馆陶一带",8350),{symbol:"label"}),
        route(["xuzhou","lingbi"],"army","燕军继续向南，转入灵璧",at("灵璧一带",18300),{traveler:"garrison",...retire("燕军下泗州",30800)}),
        focus("lingbi","lingbi-defeat","fort","1402年 · 朝廷军在灵璧失利","何福、平安等率领的部队受到重创",at("燕军打败何福、平安",19800),"army"),
        clear(at("燕军下泗州",30800)),
        steer("由灵璧移向淮河。注意这里的箭头逐渐转向东南。",[118.1,32.1,1.21],at("燕军下泗州",30800)),
        light(["sizhou","yangzhou"],at("燕军下泗州",30800),{symbol:"label"}),
        route(["lingbi","sizhou","xuyi","yangzhou","guazhou"],"army","经泗州、盱眙向扬州",at("经盱眙趋向扬州",33100),{traveler:"garrison",travelMs:5300}),
        focus("guazhou","arrive-at-yangtze","water","燕军 · 到长江北岸","隔江是镇江，南京在上游",at("南京附近的长江北岸",43800),"army"),
      ],
      people:[prince,person("何福、平安","朝廷军将领","率军在徐州、灵璧一带抵挡燕军，未能守住南下通道。")],
      sources:[jianwen,yongle,biography],
    }),
    frame({
      phase:"action",heading:"渡江、开门、宫里起火，南京易主",
      when:"1402年 · 建文四年六月",area:"瓜洲 · 镇江 · 南京金川门",
      bounds:[117.75,31.65,120.17,32.55],view:basin,context:plain,initial:[],
      caption:"长江取今地 · 城门与宫城标示约位",mapPlaces:[crossing,gate,ying],
      lead:"从江北瓜洲跟到镇江，再沿长江南岸向西找南京的金川门。",
      spoken:[
        line("燕军要由北岸渡长江。江防将领陈瑄带着水军转投朱棣。燕军从瓜洲过江，取得镇江，沿南岸往西，到龙潭，已经靠近南京。"),
        line("城里有人劝建文帝离开。方孝孺请他守城等援兵。燕军到了金川门，守门的谷王和李景隆等开门迎入。李景隆就是此前领兵攻过北平的人。"),
        line("宫中起火，建文帝从此下落不明。朱棣一方的官书说他死在火中，后来还有出逃的说法。能确认的是，南京已经换了主，朱棣随后即位。"),
      ],
      actions:[
        light(["guazhou","zhenjiang","nanjing"],{}, {symbol:"label"}),
        {type:"river-feature",place:"yangtze",river:"Yangtze",bounds:[118.69,31.94,119.58,32.31],tone:"river"},
        focus("guazhou","chen-changes-side","boat","江防水军 · 陈瑄转投朱棣","转折发生在燕军渡江之前",at("陈瑄带着水军转投",5400)),
        clear(at("燕军从瓜洲过江",8300)),
        route(["guazhou","zhenjiang"],"army","由瓜洲渡江",at("燕军从瓜洲过江",8300),{traveler:"boat",water:true,travelMs:3400,...retire("沿南岸往西",12500)}),
        focus("zhenjiang","zhenjiang-falls","fort","燕军抵达长江南岸 · 镇江","自镇江往西，经龙潭到南京",at("取得镇江",11300),"army"),
        light(["longtan"],at("到龙潭",14300)),
        route(["zhenjiang","longtan","jinchuan"],"army","沿江南岸向西逼近南京",at("沿南岸往西",12500),{traveler:"garrison"}),
        steer("保持长江在图上，向西看南京城北的金川门。",[118.88,32.085,1.68],at("燕军到了金川门",24800)),
        light(["jinchuan"],at("燕军到了金川门",24800)),
        focus("jinchuan","gate-opens","fort","金川门打开 · 燕兵入南京","谷王朱橞与李景隆等开门",at("谷王和李景隆等开门迎入",26900),"army"),
        light(["palace"],at("宫中起火",34800)),
        focus("palace","palace-fire","official","宫中起火 · 建文帝下落不明","自焚和出逃均有记载，结局难以确认",at("建文帝从此下落不明",36100)),
        focus("palace","zhu-di-enthroned","official","南京 · 朱棣即位","京城并未立即迁到北平",at("朱棣随后即位",48600),"army"),
      ],
      people:[young,prince,person("陈瑄","掌江防水军的明将","渡江前率水军转投朱棣。"),
        person("谷王朱橞、李景隆","守金川门的人","朱棣兵到南京时，二人等开门迎入。")],
      sources:[jianwen,yongle,record,biography],
    }),
    frame({
      phase:"action",heading:"南京易主时，方孝孺已经替建文帝写过讨燕诏书",
      when:"由1402年回看方孝孺的出身与任职",area:"浙江宁海 · 陕西汉中 · 南京",
      bounds:[103.8,25.5,124.2,36.1],view:[116.0,30.1,1.05],
      caption:"任职节点示意 · 虚线只表示人物来路",mapPlaces:[huizhou,
        guide("hanzhong","汉中","洪武年间，方孝孺被任为汉中府教授，向诸生讲学。",biography),ying],
      lead:"先去浙江宁海认人，再看他怎样从汉中教书走到南京朝廷，最后为什么会被视为敌手。",
      spoken:[
        line("金川门打开的时候，谁还站在建文帝一边？方孝孺是浙江宁海人，拜宋濂为师。朱元璋在位时，让他在汉中任教授。这里的教授是主管地方官学的人，也给学生讲书。"),
        line("建文帝继位，把他召到南京，在翰林院讲书，也常问他政事。燕王起兵后，方孝孺为朝廷起草讨伐燕王的诏令。双方打仗时，他还参与过怎么调兵、怎样求援的讨论。"),
        line("到了燕军渡江，他仍主张坚守南京。城一换主，方孝孺很快被抓。朱棣把齐泰、黄子澄和方孝孺列入应当追捕处置的建文大臣。"),
      ],
      actions:[
        light(["ninghai"],at("方孝孺是浙江宁海人",6000)),
        focus("ninghai","fang-born","person","浙江宁海 · 方孝孺的故乡","曾师从宋濂",at("方孝孺是浙江宁海人",6000)),
        light(["hanzhong"],at("在汉中任教授",11600)),
        focus("hanzhong","fang-teaches","book","汉中府 · 方孝孺教书","明代的府学教授负责地方官学",at("在汉中任教授",11600)),
        route(["hanzhong","nanjing"],"dispatch","从汉中教书到南京入翰林",at("把他召到南京",18500),{traveler:"person"}),
        focus("nanjing","fang-edicts","pen","方孝孺 · 为建文朝草拟讨燕诏令","讲书、议政，战时参与军政讨论",at("起草讨伐燕王的诏令",27000)),
        focus("nanjing","fang-arrested","custody","南京易主 · 方孝孺被收押","燕王一方将他列入追捕名单",at("方孝孺很快被抓",41100),"army"),
      ],
      people:[fang,young],
      sources:[biography,record,yongle],
    }),
    frame({
      phase:"action",heading:"方孝孺被处死，殿上那支笔是怎样被写进史书的？",
      when:"1402年 · 处死与后出的拒草诏故事",area:"南京 · 被押与受刑",
      bounds:capital,view:city,context:plain,initial:[],caption:"受刑地点按南京旧城示意 · 引语标明传本",
      mapPlaces:[ying,guide("palace","旧宫城一带","方孝孺被执、被处死有史籍记载。拒草诏经过与对话来自后出的记述，画面不定位具体殿室。",debate)],
      lead:"先看记载共有的结果，再看「拒草诏」的情节是什么时候写出来的。",
      spoken:[
        line("朱棣入城以后，方孝孺被关押。建文四年农历六月，齐泰、黄子澄和方孝孺被处死。永乐一方的官修记录把他们列作有罪之臣。方孝孺曾为建文朝讨燕，又站在原来的朝廷一边，这是他遭处置的背景。"),
        line("半个多世纪后，李贤的《天顺日录》已经有一种记法。朱棣要他写即位诏，也就是宣布新皇帝即位的文书，他拒绝。后来《明史》方孝孺传收了拒草诏的说法，记下一句。"),
        line(quote.text,"quote"),
        line("早期官书和后出的文字立场不同。研究者也质疑过，拒草诏的场面本身是否实有其事。可以坐实的是他在南京被处死。递笔、扔笔和殿上的整段问答，都应当随记载来读。"),
      ],
      actions:[
        light(["nanjing"]),
        focus("nanjing","fang-executed","tablet","1402年 · 方孝孺、齐泰、黄子澄被杀","早期官修记录把三人列为建文用事之臣",at("齐泰、黄子澄和方孝孺被处死",5500),"army"),
        focus("palace","recounted-edict","pen","《天顺日录》· 后出著作记拒草诏","当时的官书没有这一幕，地点只示旧宫城",at("李贤的《天顺日录》",20400)),
        {type:"float",voice:true,...at(quote.text,35200),...retire("早期官书和后出的文字",39100)},
        focus("palace","account-contested","book","拒草诏的细节有争议","《明史》采入后出叙述，整段对白无法当场核实",at("场面本身是否实有其事",45700)),
      ],
      people:[fang,prince],
      sources:[record,jianwen,memorial,biography,debate],
    }),
    frame({
      phase:"action",heading:"「诛十族」怎么来的？三类记载分开看",
      when:"1402年方氏遭难 · 明代中后期至清初记述",area:"南京 · 方氏亲友所受牵连",
      bounds:capital,view:city,context:plain,initial:[],caption:"数字是书中口径 · 不作遇害总数",
      mapPlaces:[guide("nanjing","史传","《明史》有方孝友等遇害者记载，并有部分家属、谪戍者后来获释的记录。",memorial),
        guide("nanjing","十族说","明中期已有十族的说法，清初谷应泰写得更详细。诛杀与抄家名册不是同一口径。",later)],
      lead:"亲友和门人确有遇害。十族分类、当堂对白和传闻数字，要回到各自的书里看。",
      spoken:[
        line("方孝孺被杀以后，受牵连的还有家里人、亲友和弟子。《明史》记同被处死的有弟弟方孝友，门人中有郑公智、林嘉猷等。史传写到多种死难，也记有人被谪戍，没有列出所谓十族的完整名单。"),
        line("十族的说法，可以追到明代中期祝允明的《野记》等私家记述。清初谷应泰写《明史纪事本末》，把朋友和门生算作一族，还讲了当面反问的故事。这些细节离事发已有很多年。"),
        line("书里数字也要分开。谷应泰写八百七十三人坐死。宋端仪转录旧监簿，八百四十七人说的是抄没登记的人口。两种数不能合成一张遇难名册。亲友被杀有记载，整整十族、一共杀了多少人，史料不足以定下来。"),
      ],
      actions:[
        light(["nanjing"]),
        focus("nanjing","kin-and-pupils","person","史传所见 · 亲友与门人确有遇害","方孝友、郑公智、林嘉猷等有姓名可查",at("同被处死的有弟弟方孝友",10700)),
        focus("nanjing","later-ten-clans","book","后出说法 · 把朋友和门生合列为一族","明中期私记已有十族说，《明史纪事本末》再加详述",at("可以追到明代中期",21500)),
        focus("nanjing","claimed-death-count","tablet","《明史纪事本末》· 873人","谷应泰所记为坐死人数，属后出记载",at("谷应泰写八百七十三人坐死",43100)),
        focus("nanjing","registered-count","book","《立斋闲录》所引监簿 · 847人","数字记的是抄没所录人口",at("八百四十七人说的是抄没登记",47400)),
        focus("nanjing","totals-unsettled","tablet","多人遇害有记载 · 总数与十族范围未定","被登记、被充军与被处死须逐项分开",at("史料不足以定下来",56100)),
      ],
      people:[person("方孝友","方孝孺之弟","《明史》记他与兄长同时被处死。"),
        person("郑公智、林嘉猷","方孝孺的门人","建文朝曾任职，《明史》把二人列在受牵连者之中。")],
      sources:[memorial,later,debate,tenSources],
    }),
    frame({
      phase:"aftermath",heading:"有人收葬，有人抄书，后来南京为他立祠",
      when:"1402年以后 · 南京纪念与文集流传",area:"聚宝门外 · 雨花台 · 南京至北京",
      bounds:wide,view:[118.58,31.3,1.85],context:plain,initial:[],
      caption:"南京旧城和雨花台为今地定位",mapPlaces:[guide("jubo","聚宝门","今南京中华门。《明史》记门人廖镛、廖铭在聚宝门外葬其遗骸。",biography),
        guide("tomb","方孝孺墓","南京文物名录标在雨花台烈士陵园内。",tomb)],
      lead:"先向南京城南找聚宝门和雨花台，再把镜头拉回北京，接到下一篇。",
      memory:"《明史》记廖镛、廖铭收葬，王稌暗中抄录方孝孺的文章。今南京雨花台留有方孝孺墓，《逊志斋集》仍传。",
      spoken:[
        line("方孝孺死后，《明史》记下两位门人，廖镛和廖铭。他们收了遗骸，在聚宝门外安葬。今南京雨花台一带，仍有列入文物名录的方孝孺墓。","resolution"),
        line("永乐年间，收藏他的文章会获罪。门人王稌偷偷抄录，留下《侯城集》。今天还有《逊志斋集》可读。后来明仁宗宽免曾入官的部分家属，万历年间南京表忠祠又把他列入祭祀。","memory"),
        line("把时间拨回朱棣在位时，地图从南京沿路往北。一四二一年，朱棣把明朝都城迁到北京。下一站仍在明朝，轮到北京城外起了战事。我们再看于谦为什么不肯放弃这座城。"),
      ],
      actions:[
        light(["jubo"]),
        focus("jubo","liao-recovers","person","聚宝门外 · 廖镛、廖铭安葬老师","据《明史》本传，门人收葬遗骸",at("廖镛和廖铭",4500)),
        light(["tomb"],at("今南京雨花台一带",12000)),
        focus("tomb","visited-tomb","stele","南京雨花台 · 方孝孺墓","现列入南京市文物保护名录",at("今南京雨花台一带",12000)),
        focus("nanjing","wang-preserves-writing","book","门人王稌 · 暗中抄录《侯城集》","今天仍能读到《逊志斋集》",at("门人王稌偷偷抄录",23100)),
        focus("nanjing","later-state-memory","stele","万历年间 · 南京表忠祠","为建文旧臣建祠，方孝孺入祀",at("万历年间南京表忠祠",34900)),
        clear(at("地图从南京沿路往北",39100)),
        steer("旧都仍在江边。镜头拉向北面，定位1421年的新都北京。",[117.1,37.9,.90],at("地图从南京沿路往北",39100)),
        route(["nanjing","beijing"],"dispatch","1421年 · 自南京迁都北京",at("把明朝都城迁到北京",45200),{travelMs:3000}),
        light(["beijing"],at("把明朝都城迁到北京",45200)),
        steer("停在明朝的新都北京。",[116.92,40.30,1.08],at("我们再看于谦",52100)),
        focus("beijing","next-yu-qian","fort","下一站 · 明朝北京","接到于谦与北京保卫战",at("我们再看于谦",52100)),
      ],
      people:[person("廖镛、廖铭","方孝孺门人","《明史》记两人收葬方孝孺遗骸。"),
        person("王稌","方孝孺门人","方孝孺文字被禁时，暗中抄成《侯城集》。")],
      relatedStories:[{id:"emotion-treachery-duomen",label:"接读于谦"}],
      sources:[biography,collection,tomb,relocation],
    }),
  ];
}
