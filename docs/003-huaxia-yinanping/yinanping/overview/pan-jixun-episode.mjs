import {panTerritories} from "./pan-territories.mjs";

export const panJixunId = "emotion-fl-pan-jixun";
export const panJixunTitle = "潘季驯治河 · 一条河，两岸人";

const life = ["《明史》卷二二三 · 潘季驯传","https://www.shidianguji.com/zh/book/LS0024/chapter/LS0024_1126"];
const rivers = ["《明史》卷八三 · 河渠二，明代漕河","https://zh.wikisource.org/wiki/明史/卷83"];
const newCanal = ["《明史》卷八五 · 沛县决口和南阳新河","https://zh.wikisource.org/zh-hans/明史/卷85"];
const court = ["《明穆宗实录》· 朱衡条议新河闸夫与堤夫","https://www.shidianguji.com/mid-page/7592001557727526963"];
const geography = ["《读史方舆纪要》卷一二六 · 黄淮运及崔镇","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷一百二十六"];
const papers = ["潘季驯《河防一览》卷一 · 敕谕和图说","https://www.shidianguji.com/zh/book/NGJ89241199902173069092/chapter/1lvhxmhmuf2fn"];
const museum = ["中国国家博物馆藏《河防一览图》卷","https://www.chnmuseum.cn/zp/zpml/201812/t20181218_25436.shtml"];
const review = ["《四库全书总目》卷十四 · 《河防一览》提要","https://upload.wikimedia.org/wikipedia/commons/4/46/NLC511-027032013020028-15154_%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E7%B8%BD%E7%9B%AE%E6%8F%90%E8%A6%81_%E7%AC%AC14%E5%8D%B7.pdf#page=74"];
const book = ["书格 · 《河防一览》明万历刊本书影","https://www.shuge.org/view/he_fang_yi_lan/"];
const lakeHistory = ["《湖泊科学》· 历史时期洪泽湖的形成与水位变化","https://jlakes.alljournals.cn/hpkx/article/pdf/19990308#page=2"];
const estuary = ["中国水利水电出版社 · 清口水利变迁","https://www.shuizhishi.cn/c/2020-04-09/522010.shtml"];
const qingkouSites = ["《淮阴区地名志》· 清口枢纽遗产范围","https://zx.huaian.gov.cn/book/dfml.pdf#page=102"];
const citySite = ["复旦大学中国历史地理信息系统 · 泗州地望","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_43404"];
const archaeology = ["新华日报 · 大运河考古十年，明清闸址与运道","https://www.zgjssw.gov.cn/yaowen/202407/t20240701_8350933.shtml"];
const sluices = ["淮安政协文史 · 潘季驯改运口、移通济闸","https://zx.huaian.gov.cn/col/14069_277241/art/17197632/1720506198867MbqEesJg.html"];
const memorial = ["《明史》卷二二六 · 海瑞传","https://zh.wikisource.org/wiki/明史/卷226"];
const endSource = ["复旦大学出土文献与古文字研究中心 · 《五人墓碑记》本事与文本","https://www.fdgwz.org.cn/Web/Show/4459"];
const atlas = ["Cliopatria v0.2.1 · 1564—1578、1588—1594年明疆域样本","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  beijing:place("北京",116.40,39.92),
  jining:place("济宁",116.59,35.41),
  nanyang:place("南阳镇 · 今山东微山",116.68,35.09),
  peixian:place("沛县 · 明代旧城一带",116.95,34.72),
  feiyun:place("飞云桥一带 · 约位",116.86,34.75),
  zhaoyang:place("昭阳湖一带",116.91,34.84),
  xiazhen:place("夏镇 · 今微山县城一带",117.12,34.81),
  liucheng:place("留城 · 沛县东南约位",117.07,34.57),
  guoting:place("",116.70,35.02),
  chacheng:place("",117.31,34.39),
  xuzhou:place("徐州",117.18,34.27),
  fengxian:place("",116.5,34.72),
  upstream:place("黄河旧道 · 自商丘方向来",115.79,34.44),
  pizhou:place("明邳州 · 今睢宁古邳一带",117.94,34.11),
  suining:place("睢宁一带",117.96,33.89),
  suqian:place("宿迁",118.28,33.96),
  cuizhen:place("崔镇口 · 今泗阳西北一带",118.56,33.82),
  taoyuan:place("明桃源县一带 · 今泗阳",118.71,33.72),
  northSpill:place("",118.68,34.16),
  qingkou:place("清口 · 今淮安马头镇一带",118.97,33.63),
  huaiAn:place("淮安府城 · 今淮安区",119.16,33.50),
  canalMouth:place("运口一带 · 示意",119.035,33.605),
  downstream:place("黄淮会流",119.22,33.68),
  lianshui:place("",119.28,33.81),
  yunti:place("云梯关 · 旧入海口方向",119.65,34.11),
  oldSea:place("",119.85,34.20),
  upperHuai:place("",117.36,33.06),
  huaishang:place("淮河 · 自西边来",118.25,32.98),
  sizhou:place("明泗州 · 今盱眙对岸",118.468,33.023),
  zuling:place("明祖陵",118.472,33.089),
  lakeCentre:place("洪泽一带湖荡 · 明代约位",118.61,33.27),
  lakeOutlet:place("",118.81,33.54),
  dyke:place("高家堰 · 今洪泽湖东堤一带",118.84,33.36),
  dykeSouth:place("",118.76,33.17),
  dykeMiddle:place("",118.80,33.30),
  dykeNorth:place("",118.92,33.51),
  baoying:place("宝应",119.31,33.23),
  gaoyou:place("高邮",119.45,32.79),
  yangzhou:place("扬州",119.42,32.40),
  guazhou:place("",119.39,32.23),
  suzhou:place("苏州",120.62,31.30),
  wucheng:place("乌程 · 今浙江湖州一带",120.10,30.88),
  ming1564:place("",111.0,29.6),
  ming1588:place("",111.0,29.6),
}};

const corridor = [114.2,30.8,121.9,36.1];
const northern = [116.39,34.12,117.68,35.47];
const lakes = [118.17,32.83,119.56,34.03];
const huaiBasin = [117.94,32.97,120.0,34.27];
const floods = [117.74,32.18,119.93,34.42];
const plain = {replaceTerritories:true,references:[]};
const fullContext = {
  replaceTerritories:true,territories:panTerritories,principal:"ming1564",
  references:[
    {place:"ming1564",name:"明",idleLabel:"明",color:"#b5694d"},
    {place:"ming1588",name:"明",idleLabel:"明",color:"#b5694d"},
  ],
};
const yellow = ["upstream","xuzhou","pizhou","suqian","cuizhen","taoyuan","qingkou"];
const huai = ["huaishang","sizhou","lakeCentre","lakeOutlet","qingkou"];
const lower = ["qingkou","downstream","lianshui","yunti","oldSea"];
const canalNorth = ["qingkou","taoyuan","cuizhen","suqian","pizhou","xuzhou","chacheng","liucheng","zhaoyang","guoting","nanyang","jining"];
const canalSouth = ["guazhou","yangzhou","gaoyou","baoying","huaiAn","canalMouth","qingkou"];
const words = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const until = (cue,untilAt) => ({until:cue,untilAt});
const label = (places,timing={},style={}) => ({type:"light",places,stagger:280,symbol:"label",...timing,...style});
const pin = (place,label,timing={}) => ({type:"city-control",place,label,owner:"pan-place",...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (place,label,description,source) => ({place,label,title:scene.places[place].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const clear = timing => ({type:"focus-clear",...timing});
const route = (paths,tone,direction,timing={},options={}) => ({
  type:"route",paths,tone,direction,approximate:true,arrow:true,compact:true,directionOverall:true,
  travelMs:4350,...timing,...options,
});
const flow = (path,tone,direction,timing,options) => route([path],tone,direction,timing,options);
const contextNotes = "赭黄是明代黄河旧线，蓝色是淮水，青绿是漕路。历史河道取大致走向。";

const pan = person("潘季驯","浙江乌程人，明朝河官","进士出身，曾在九江、广东任职。自1565年起四次奉命治河。");
const zhu = person("朱衡","主持南阳新河的工部尚书","沿着盛应期先前勘过的路线开新河，并奏议调配闸夫与堤夫。");
const workers = person("河工与闸夫","修堤与管闸的人","实录保留了调拨堤夫和闸夫的方案。个体姓名与经历多未记录。");
const boatmen = person("漕船船户与随船人","在黄、淮之间运粮的人","能否过闸、何时能行船都受水势影响。第二次治河后有漕船在新水流中沉没。");
const qing = guide("qingkou","清口","古黄河与淮水在今淮安马头一带会合，漕船也在这一区域转入借河的航道。",qingkouSites);
const dykeGuide = guide("dyke","高家堰","洪泽湖东侧。1578年后加筑旧堰，目的是收住淮水并使它经清口出流。",lakeHistory);
const peixianGuide = guide("peixian","沛县","1565年沛县决口，徐沛段漕路淤阻。《明史》记飞云桥为北支来水经过之处。",rivers);
const sizhouGuide = guide("sizhou","泗州","今盱眙对岸的古州城。1592年《明史》记城中进水，城址位置取历史地理资料。",citySite);
const xiazhenGuide = guide("xiazhen","夏镇","今山东微山县城一带。新河经过附近，1589年史书记当地遭水，房田被毁。",life);
const cuizhenGuide = guide("cuizhen","崔镇","今泗阳西北区域。黄河决口与封堵均见史籍，具体决口仅约位。",geography);

const diagram = (place,state,timing) => ({type:"river-works",place,state,...timing});
function frame({phase,heading,when,area,lead,spoken,bounds=corridor,view=[118.4,33.55,1.03],
  caption="历史水路示意 · 河流按有据的节点连线",mapPlaces=[qing],late=false,...visual}) {
  return {
    phase,scene,map:"ming-beijing",mapLayout:"pan-jixun",heading,orientation:{when,area,eraLabel:"明 · 黄淮运"},
    spoken,caption,physical_map:true,contextMap:plain,initialTerritories:[],
    fullMapContext:{contextMap:fullContext,initialTerritories:[late?"ming1588":"ming1564"]},
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:panJixunId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,
    speechPacing:"even",inlinePlayback:true,prioritizeCityLabels:true,
    narration:spoken.filter(item=>item.kind!=="quote").map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual,
  };
}

export function panJixunEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"一船粮往北，为什么要借黄河的河道？",
      when:"嘉靖后期 · 1565年治河之前",area:"徐州 · 沛县 · 淮安清口 · 江北漕路",
      bounds:corridor,view:[117.90,33.78,.82],caption:"赭黄 明代黄河 / 蓝 淮水 / 青绿 漕路",
      lead:contextNotes,mapPlaces:[peixianGuide,qing,
        guide("xuzhou","徐州","明代徐州往东至清口的一段，漕船要借古黄河及其所占的泗水河道。",rivers)],
      spoken:[
        words("上一回从戚继光驻守的台州海岸向北，走到徐州北面的沛县。这里离海远，却怕一条大河决口。先跟一船粮走。它从江南北上，经扬州、淮安，到清口转入黄河，逆水去徐州，再往北到济宁。","context"),
        words("找赭黄色的线。那时的黄河向东南，经徐州到清口，从那里借淮河下游流向大海。蓝线是从西边来的淮水，两股水在清口汇合。这里的黄河走向，和今天地图上的黄河不一样。","context"),
        words("明朝把粮食这样运到北方，叫漕运。清口到徐州，有一段水道是粮船和黄河共用的。泥沙堆浅了，船就过不去。要是河堤再冲开，水还会漫进农田和人家。回到沛县，看看潘季驯第一次接到的差事。"),
      ],
      actions:[
        pin("peixian","沛县"),
        pin("xuzhou","徐州"),
        pin("qingkou","清口"),
        pin("yangzhou","扬州"),
        pin("huaiAn","淮安府",at("先跟一船粮走",6200)),
        pin("jining","济宁",at("再往北到济宁",13200)),
        flow([...canalSouth,...canalNorth.slice(1)],"pan-canal","漕粮由南往北",at("从江南北上",8200),{traveler:"boat",travelMs:11000}),
        focus("qingkou","grain-passage","boat","清口 · 粮船转入借河航道","向西北逆水去徐州，再往北到济宁",at("到清口转入黄河",11300)),
        flow([...yellow,...lower.slice(1)],"pan-yellow","明代黄河向东南",at("那时的黄河向东南",17300),{traveler:"direction"}),
        flow(["upperHuai",...huai],"pan-huai","淮水自西来",at("蓝线是从西边来的淮水",27400),{traveler:"direction"}),
        {...focus("qingkou","three-waters","water","清口 · 黄河、淮河和漕路相遇","黄、淮合流入海，北上漕船借河行驶",at("两股水在清口汇合",29500)),
          placement:"above"},
        clear(at("叫漕运",31900)),
        diagram("qingkou","shared",at("有一段水道是粮船和黄河共用的",34500)),
        diagram("qingkou","silt",at("泥沙堆浅了",39000)),
        diagram("qingkou","flood",at("水还会漫进农田和人家",43800)),
        steer("镜头沿古漕路向西北，回到徐州北面的沛县。",[117.4,34.45,1.08],at("回到沛县",49500)),
      ],
      people:[boatmen],sources:[rivers,geography,estuary,qingkouSites,atlas],
    }),
    frame({
      phase:"action",heading:"第一次治河，沛县决口后新开一段漕渠",
      when:"1565—1567年 · 徐沛决口与南阳新河",area:"沛县 · 南阳镇 · 夏镇 · 留城",
      bounds:northern,view:[116.97,34.82,1.04],caption:"旧漕道与南阳新河 · 位置按明代节点示意",
      lead:"灰虚线是原来的漕道，青绿是绕到昭阳湖东的一段新渠。",
      mapPlaces:[peixianGuide,xiazhenGuide,guide("nanyang","南阳镇","新河从北端南阳镇，经夏镇向南接留城以下旧河。",newCanal)],
      spoken:[
        words("潘季驯是浙江乌程人，做过地方官。一五六五年，黄河在沛县一带决口。北支的水经过飞云桥，漕道被淤住。朝廷让他第一次总理河道，和工部尚书朱衡一起想办法。"),
        words("要在原处清掉泥沙，还是挖一段新渠？两人起初意见不一样。工程最后按朱衡的办法，接着盛应期勘过的旧线，从南阳镇经夏镇开到留城，在下游接回徐州方向的旧水道。"),
        words("挖渠还要筑堤。施工期间，沛县又决口，马家桥新筑的堤被冲坏。后来工程做完，这一段漕船能走新的水路。接下来的巡堤、看闸，仍要有人守着。"),
      ],
      actions:[
        pin("peixian","沛县"),
        pin("nanyang","南阳镇"),
        pin("xiazhen","夏镇"),
        pin("liucheng","留城"),
        flow(["nanyang","guoting","zhaoyang","liucheng","chacheng"],"pan-old","旧漕道",{}, {steady:true,arrow:false}),
        flow(["fengxian","feiyun","zhaoyang"],"pan-flood","决口水涌向漕道",at("北支的水经过飞云桥",9200),
          {traveler:"direction",rings:["feiyun"],...until("从南阳镇",27500)}),
        focus("feiyun","feiyun-break","water","1565年 · 沛县决口","部分来水经飞云桥入漕道",at("黄河在沛县一带决口",7250),"army"),
        clear(at("从南阳镇",27500)),
        flow(["nanyang","xiazhen","liucheng"],"pan-canal","南阳新河 · 由北至南",at("从南阳镇",27500),{traveler:"direction"}),
        diagram("xiazhen","newChannel",at("经夏镇开到留城",28900)),
        diagram("xiazhen","clear",at("沛县又决口",38400)),
        focus("peixian","majiaqiao-damaged","hammer","新堤遇上第二次决口","史书记马家桥新筑的堤被冲坏",at("马家桥新筑的堤被冲坏",40500),"army"),
        flow(["chacheng","liucheng","xiazhen","nanyang"],"pan-canal","粮船由新渠北行",at("漕船能走新的水路",44900),
          {traveler:"boat"}),
        clear(at("漕船能走新的水路",44900)),
        diagram("xiazhen","newTraffic",at("漕船能走新的水路",44900)),
      ],
      people:[pan,zhu,person("盛应期","嘉靖初年勘议新渠的河官","早于朱衡、潘季驯，曾着手在昭阳湖东另开漕渠，工程当时中途停止。"),workers],
      sources:[life,newCanal,rivers,court],
    }),
    frame({
      phase:"action",heading:"第二次治河，决口堵上了，船却在急流里沉了",
      when:"1570—1571年 · 邳州、睢宁决口",area:"徐州下游 · 邳州 · 睢宁",
      bounds:[117.0,33.49,118.73,34.47],view:[117.95,34.02,1.07],caption:"邳州取明代州治区域 · 沉船位置未详",
      lead:"邳州和睢宁在徐州下游。看堤口封上以后，官府怎样把粮船导入新的水流。",
      mapPlaces:[guide("pizhou","明邳州","治所在今睢宁古邳一带。《明史》将第二次差事和邳州、睢宁决口相连。",life)],
      spoken:[
        words("第一次治河以后，潘季驯因为服丧离开。一五七零年，徐州往东南，邳州、睢宁一带又决了口。朝廷把他召回来，叫他封堵决口，第二年报称完工。"),
        words("然而粮船接着出了事。《明史》记载，运船被赶进新形成的水流，不少船只沉没。奉命查河的雒遵据此弹劾，潘季驯被免职。史书留下了事故和问责，船上人的姓名、去向没有逐一记下。","resolution"),
      ],
      actions:[
        label(["xuzhou","pizhou","suining"]),
        flow(["xuzhou","pizhou","suqian"],"pan-yellow","黄河借泗水东下",{}, {steady:true}),
        flow(["pizhou","suining"],"pan-flood","邳、睢一带决口",at("邳州、睢宁一带又决了口",8400),{rings:["pizhou"],
          ...until("叫他封堵决口",11400)}),
        focus("pizhou","second-closure","hammer","1570—1571年 · 堵决口","潘季驯第二次召回治河",at("叫他封堵决口",11400)),
        flow(["suqian","pizhou","xuzhou"],"pan-canal","运船驶入新水流",at("运船被赶进",21500),
          {traveler:"boat",...until("不少船只沉没",24200)}),
        focus("pizhou","boats-lost","boat","漕船沉没 · 河官遭弹劾","图点标邳睢河段，史书未指明沉船地点",at("不少船只沉没",24200),"army"),
        focus("pizhou","pan-dismissed","tablet","雒遵弹劾 · 潘季驯免职","完工之后，行船仍有险情",at("潘季驯被免职",29500)),
      ],
      people:[pan,boatmen,person("雒遵","奉命查河的给事中","因漕船驶入急流沉没，上奏弹劾潘季驯。")],
      sources:[life,rivers,geography],
    }),
    frame({
      phase:"action",heading:"崔镇的黄水向北，高家堰的淮水向南",
      when:"1577—1578年 · 第三次受命之前",area:"桃源崔镇 · 清口 · 淮安、高邮、宝应和扬州",
      bounds:floods,view:[118.98,33.28,1.02],caption:"分流方向示意 · 受灾地点按记载举例",
      lead:"看两道箭头分开。黄河在崔镇向北决，淮河在高家堰一带向南漫。",
      mapPlaces:[cuizhenGuide,qing,dykeGuide],
      spoken:[
        words("再往东到今泗阳一带，旧名桃源。到了一五七七年前后，崔镇决口，黄水向北走，清口淤塞。南侧高家堰湖堤受损，淮水又向南泛出。淮安、扬州、高邮、宝应之间，大片田地和居民区被淹。"),
        words("朝廷里有人主张再开一条黄河故道，有人主张堵决口，把河水重新收回常走的河槽。张居正忧心这场水患。一五七八年，潘季驯第三次受命，来到清口一带。"),
      ],
      actions:[
        label(["cuizhen","qingkou","dyke"]),
        flow(yellow.slice(3),"pan-yellow",null,{}, {steady:true,arrow:false}),
        flow(["lakeCentre","lakeOutlet","qingkou"],"pan-huai",null,{}, {steady:true,arrow:false}),
        flow(["cuizhen","northSpill"],"pan-flood","崔镇决口 · 黄水向北",at("黄水向北走",9200),{traveler:"direction",rings:["cuizhen"]}),
        focus("qingkou","silting-meeting","water","清口开始淤塞","黄河决口，通航的河段受阻",at("清口淤塞",11400),"army"),
        flow(["dyke","baoying","gaoyou","yangzhou"],"pan-huai","淮水向南泛出",at("淮水又向南泛出",14900),{traveler:"direction"}),
        label(["huaiAn","baoying","gaoyou","yangzhou"],at("淮安、扬州、高邮、宝应",17700),{stagger:490}),
        focus("baoying","floodplain","house","淮扬一带 · 农田和居民区受淹","方向线概括水势，图点示受灾地",at("大片田地和居民区被淹",20500),"army"),
        focus("qingkou","third-appointment","official","1578年 · 潘季驯第三次治河","复故道与固现河的意见分歧仍在",at("潘季驯第三次受命",35500)),
      ],
      people:[pan,person("张居正","参与河工议决的内阁大臣","《明史》记他忧虑淮扬水患，潘季驯获用也有他的支持。")],
      sources:[life,geography,papers],
    }),
    frame({
      phase:"action",heading:"水里有沙，为什么要修两道不同的堤？",
      when:"1578年起 · 束水攻沙",area:"徐州以下黄河旧道 · 崔镇至清口",
      bounds:huaiBasin,view:[118.91,33.77,1.06],caption:"堤防图为剖面示意 · 不代表工程尺度",
      lead:"先看封堵崔镇，再看小图里的近堤、远堤和中间留给洪水的地带。",
      mapPlaces:[cuizhenGuide,qing],
      spoken:[
        words("潘季驯先主张把崔镇的决口堵上。看图里的泥沙。水分散以后，流得慢的地方，沙容易沉下来。把水收回主河槽，水流集中，较急的水能带走更多沙。这就叫束水攻沙。"),
        words("贴近河槽的堤，叫缕堤，帮助把水收在主槽。离河远一些的叫遥堤，中间给涨水留下回旋的地带。洪水超过近堤时，远堤负责拦挡外溢。堤要修，也要天天有人巡守。"),
      ],
      actions:[
        pin("cuizhen","崔镇 · 约位"),
        pin("qingkou","清口"),
        flow(["cuizhen","northSpill"],"pan-flood","原决口向北分水",{}, {steady:true,arrow:false,...until("崔镇的决口堵上",3100)}),
        flow(["suqian","cuizhen","taoyuan","qingkou","downstream"],"pan-yellow","收回主槽 · 向东走",at("把水收回主河槽",10000),
          {traveler:"direction"}),
        focus("cuizhen","plug-breach","hammer","封堵崔镇决口","把黄水收回通向清口的河道",at("崔镇的决口堵上",3100)),
        clear(at("看图里的泥沙",4450)),
        diagram("taoyuan","spread",at("看图里的泥沙",4450)),
        diagram("taoyuan","scour",at("把水收回主河槽",10000)),
        diagram("taoyuan","near",at("贴近河槽的堤",17400)),
        diagram("taoyuan","far",at("离河远一些",22600)),
        diagram("taoyuan","high",at("洪水超过近堤时",29100)),
      ],
      people:[pan,workers],sources:[life,papers,museum,review],
    }),
    frame({
      phase:"action",heading:"把淮水蓄在高家堰内，再从清口冲沙",
      when:"1578—1579年 · 高家堰与清口",area:"洪泽一带湖荡 · 高家堰 · 清口 · 旧入海方向",
      bounds:[118.13,32.88,119.94,34.31],view:[119.08,33.61,1.07],caption:"高家堰按遗址走向示意 · 不勾画明代湖岸",
      lead:"高家堰拦的是淮水。水往北到清口，再与黄河向东合流。",
      mapPlaces:[dykeGuide,qing,guide("huaiAn","淮安府城","清口入黄后朝东流，漕河另由运口连向淮安府城一带。",estuary)],
      spoken:[
        words("黄河之外，还要看西边来的淮水。潘季驯加筑高家堰，拦住往东外溢的淮水，让水在洪泽一带蓄起来，再从清口出来。淮水含沙较少，合入黄河以后，要借水势把黄河的沙往下推。"),
        words("图上蓝线向北到清口，会合后两股水一同往东，向旧海口流走。潘季驯还改过运河的入口，让入口朝向淮水，避开黄水直冲。漕船从南边来，过闸后转向西北。到一五七九年冬，两河工程告成，漕路一度顺畅。"),
        words("要开关闸门、巡查堤岸，还要有人填土、运料。潘季驯的书卷首留着朝廷的敕令，要求把用了多少人夫和物料记下。文书能查到规矩，做工的人多半没有留下姓名。"),
      ],
      actions:[
        pin("dyke","高家堰"),
        pin("qingkou","清口"),
        pin("huaiAn","淮安府"),
        flow(["dykeSouth","dykeMiddle","dyke","dykeNorth"],"pan-dyke",null,at("加筑高家堰",5310),{arrow:false}),
        focus("dyke","raise-dyke","hammer","高家堰 · 加筑旧堤","拦住淮水往东散开，留下可出清口的来水",at("加筑高家堰",5310)),
        clear(at("让水在洪泽一带蓄起来",10800)),
        diagram("dyke","storage",at("让水在洪泽一带蓄起来",10800)),
        label(["lakeCentre"],at("让水在洪泽一带蓄起来",10800)),
        flow(huai.slice(2),"pan-huai","蓄淮水 · 经清口出流",at("再从清口出来",13100),{traveler:"direction"}),
        diagram("qingkou","flush",at("合入黄河以后",16200)),
        flow(lower,"pan-yellow","黄淮会流向旧海口",at("一同往东",22700),{traveler:"direction"}),
        label(["yunti"],at("旧海口流走",25200)),
        diagram("canalMouth","gate",at("让入口朝向淮水",27500)),
        pin("canalMouth","运口 · 示意",at("让入口朝向淮水",27500)),
        flow(["baoying","huaiAn","canalMouth","qingkou","taoyuan"],"pan-canal","漕船从运口转向西北",at("漕船从南边来",31000),
          {traveler:"boat",...until("要开关闸门",38300)}),
        diagram("qingkou","open",at("两河工程告成",35800)),
        diagram("canalMouth","clear",at("要开关闸门",38300)),
        focus("canalMouth","workers-at-gate","pass","开闸、巡堤与搬运物料","敕令要求登记人夫、物料的耗用",at("要开关闸门",38300)),
      ],
      people:[pan,workers,boatmen],sources:[life,papers,museum,estuary,lakeHistory,sluices],
    }),
    frame({
      phase:"action",heading:"再次受命，夏镇和泗州仍有人家进水",
      when:"1588—1592年 · 第四次奉命治河",area:"夏镇 · 洪泽一带 · 泗州与祖陵",
      bounds:[115.96,32.61,119.83,35.49],view:[117.9,34.08,1.01],late:true,
      caption:"夏镇与泗州是不同年份的水患 · 图上线条是方向示意",
      lead:"先停在夏镇，再向东南落到古泗州，分开看两处不同的水患。",
      mapPlaces:[xiazhenGuide,sizhouGuide,dykeGuide],
      spoken:[
        words("张居正去世以后，潘季驯因替他年老的母亲求宽免，又遭弹劾，离了官。一五八八年，经人推荐，他又被起用，这是第四次。"),
        words("第二年，黄水冲进夏镇，毁了田地和房屋，史书说有不少居民溺死。潘季驯重新筑堤封堵。再过三年，泗州也发大水。城里进水，连明朝祖陵所在的那片地方也受到威胁。"),
        words("蓄水冲沙有一个前提，清口得出得去水。遇上黄水顶住、来水太多，湖边和上游的低处还是容易受淹。有人建议另找分水的路，潘季驯和其他河官意见没有统一。他病重求退，后来离任。","resolution"),
      ],
      actions:[
        label(["xiazhen","sizhou","zuling"]),
        focus("xiazhen","pan-back","official","1588年 · 潘季驯再度治河","朝廷第四次任命"),
        flow(["fengxian","zhaoyang","xiazhen"],"pan-flood","1589年 · 黄水冲入夏镇",at("黄水冲进夏镇",13400),
          {traveler:"direction",rings:["xiazhen"],...until("泗州也发大水",23300)}),
        focus("xiazhen","houses-lost","house","夏镇 · 田地、房屋受损","居民有溺亡，记载未留下完整名单",at("毁了田地和房屋",15400),"army"),
        steer("夏镇在北。现在向东南看淮河岸边、盱眙对面的泗州。",[118.52,33.29,1.13],at("泗州也发大水",23300)),
        focus("sizhou","sizhou-inundation","house","1592年 · 泗州城内进水","上游居民和明祖陵面临水患",at("城里进水",24800),"army"),
        flow(["lakeCentre","lakeOutlet","qingkou"],"pan-huai","湖水本应经清口外泄",at("清口得出得去水",33300),{traveler:"direction"}),
        clear(at("遇上黄水顶住",36000)),
        diagram("qingkou","backwater",at("遇上黄水顶住",36000)),
      ],
      people:[pan,person("夏镇与泗州住户","先后受灾的居民","两次水灾分属1589、1592年。《明史》记夏镇田庐被毁、泗州城内积水。")],
      sources:[life,lakeHistory,citySite,papers],
    }),
    frame({
      phase:"aftermath",heading:"一页河防图，告诉后来的人水从哪里来",
      when:"约1590年编书 · 1677年靳辅接手以后",area:"泗州、祖陵 · 清口 · 高家堰",
      bounds:lakes,view:[118.77,33.37,1.02],late:true,caption:"以明代河道回看 · 古图与地望分别展示",
      lead:"先看潘季驯书里留下的河道和泗州一带，再看后来的河官怎样改动清口。",
      mapPlaces:[sizhouGuide,qing,dykeGuide],
      memory:"潘季驯把河道、工程与巡守办法编作《河防一览》。后任沿用也改造，古图与清口实物保留着工程的层次。",
      spoken:[
        words("潘季驯把多年用过的奏议、险工和巡守办法汇成《河防一览》。古图还能看到泗州和明祖陵，同在淮河边。这本书也留下了失败之后怎么再修的线索。","memory"),
        words("到了清初，靳辅来治同一带水，仍然筑高家堰，也另外开引河、改闸坝。后来清口出土的闸址和旧运道，能看见明、清两代不同的工程。四库馆臣谈到这本书时说。","memory"),
        words(quote.text,"quote"),
      ],
      actions:[
        label(["sizhou","zuling","qingkou","dyke"]),
        focus("sizhou","pan-river-book","book","《河防一览》· 泗州与祖陵古图","古图用来读地名与水路，地图定位另有坐标",at("古图还能看到泗州",8000)),
        focus("dyke","jin-fu-continues","hammer","1677年起 · 靳辅重修高家堰","沿用蓄清刷黄，也另开引河和调整闸坝",at("靳辅来治同一带水",18400)),
        focus("qingkou","survey-remains","stele","清口 · 还能辨认旧运道与闸址","考古见到明、清不同时期的工程",at("清口出土的闸址",26200)),
        {type:"float",voice:true,...at(quote.text,36500)},
      ],
      people:[pan,person("靳辅","清初河道总督","沿用部分明代办法，重筑高家堰，开引河，调整清口和运口设施。")],
      sources:[papers,book,museum,review,estuary,archaeology],
    }),
    frame({
      phase:"aftermath",heading:"河道会改，书里还找得到当年怎么修",
      when:"今日寻迹 · 清口旧址",area:"淮安马头镇 · 清口 · 京师与苏州方向",
      bounds:[114.9,30.2,122.4,41.1],view:[118.95,33.60,3.2],late:true,
      caption:"清口按今地定位 · 遗址分属不同年代",
      lead:"回到淮安马头镇，辨认古河道和闸坝遗址。",
      mapPlaces:[qing],
      relatedStories:[{id:"emotion-exp-hai-rui",label:"同一时期 · 海瑞上疏"},{id:"civilian-ming-suzhou-five",label:"延伸阅读 · 苏州五人"}],
      spoken:[
        words("在今天的淮安马头一带，清口附近还保留着古河道和闸坝遗址。修完一处，后来还会遇到新的水情。书和遗址记下各代怎样接手，也提醒人们记住承受水害的那些住户。","memory"),
        words("从清口沿旧漕路往北，是嘉靖皇帝所在的北京。同一时期，还有一个地方官海瑞，把一封奏疏递到了朝廷。沿漕路往南，则能到苏州，后来那里的市民也有一段故事。"),
      ],
      actions:[
        label(["qingkou","huaiAn"]),
        focus("qingkou","qingkou-today","stele","淮安马头 · 清口枢纽遗址","在遗迹里辨认历次工程",at("淮安马头一带",1200)),
        clear(at("从清口沿旧漕路往北",17500)),
        steer("从清口顺水路辨认南北 · 北上京师，南到苏州。",[118.68,35.64,.96],at("从清口沿旧漕路往北",17500)),
        pin("beijing","北京 · 京师",at("嘉靖皇帝所在的北京",20400)),
        pin("suzhou","苏州",at("则能到苏州",26200)),
      ],
      sources:[qingkouSites,archaeology,memorial,endSource],
    }),
  ];
}
