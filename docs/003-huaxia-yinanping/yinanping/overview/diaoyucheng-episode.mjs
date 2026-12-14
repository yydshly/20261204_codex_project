export const diaoyuId = "emotion-exp-diaoyucheng";
export const diaoyuTitle = "钓鱼城 · 从坚守到开城";

const found = ["《元史》卷一 · 太祖本纪，建蒙古国、取中都与攻西夏","https://zh.wikisource.org/zh-hans/元史/卷001"];
const conquest = ["《元史》卷二 · 太宗纪，取汴京、灭金和攻宋","https://zh.wikisource.org/zh-hans/元史/卷002"];
const meng = ["《宋史》卷四一二 · 孟珙传，宋蒙合攻蔡州","https://zh.wikisource.org/zh-hans/宋史/卷412#孟珙"];
const north = ["顾宏义《“端平入洛”再审视》· 宋蒙对河南的争夺","https://www.thepaper.cn/newsDetail_forward_31764784"];
const yu = ["《宋史》卷四一六 · 余玠传，迁合州、筑山城、屯田","https://zh.wikisource.org/zh-hans/宋史/卷416#余玠"];
const excavation = ["重庆市文化遗产研究院 · 钓鱼城考古发现与州治迁回","https://www.cqkaogu.cn/web/article/1420137974014377984/web/content_1420137974014377984.html"];
const khan = ["《元史》卷三 · 宪宗本纪，入蜀、围合州与蒙哥去世","https://zh.wikisource.org/zh-hans/元史/卷003"];
const jang = ["《宋史》卷四五一 · 张珏传，守合州、护耕与重庆失守","https://www.shidianguji.com/book/NGJ8924119990125431003/chapter/1lq398pm7t2cz"];
const dispute = ["中国文化研究院 · 蒙哥染病说与攻城受伤说","https://chiculture.org.hk/sc/china-five-thousand-years/3984"];
const succession = ["《元史》卷四 · 世祖本纪，鄂州撤兵与忽必烈即位","https://zh.wikisource.org/zh-hans/元史/卷004"];
const linan = ["《元史》卷九 · 世祖本纪，临安归附","https://zh.wikisource.org/zh-hans/元史/卷009"];
const end = ["《元史》卷十 · 至元十五、十六年，重庆、合州、崖山","https://zh.wikisource.org/zh-hans/元史/卷010"];
const li = ["《元史》卷一六三 · 李德辉传，送书、受降与安民","https://zh.wikisource.org/zh-hans/元史/卷163#李德辉"];
const inquiry = ["中央研究院历史语言研究所 · 王立与合州获得保全考","https://www11.ihp.sinica.edu.tw/storage/w2_file/4194LqWgNYb.pdf#page=7"];
const memory = ["重庆市地方志办公室 · 钓鱼城遗址与守城记忆","https://dfz.cq.gov.cn/zqlswh/fjms_417821/202411/t20241126_13833431.html"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  mongol:place("",108.2,45.7),
  jin:place("",115.25,38.25),
  formerJin:place("",115.25,38.25),
  xia:place("",105.45,38.65),
  formerXia:place("",105.45,38.65),
  song:place("",112.90,28.0),
  dali:place("",100.2,25.65),
  steppe:place("蒙古草原 · 区域参照",108.8,46.7),
  huai:place("淮河 · 宋金东段界线",117.35,32.95),
  zhongdu:place("金中都 · 今北京",116.35,39.87),
  xingqing:place("西夏兴庆府 · 今银川",106.23,38.49),
  bian:place("汴京 · 今开封",114.34,34.80),
  luo:place("洛阳",112.45,34.62),
  sanfeng:place("三峰山 · 今禹州一带",113.40,34.12),
  southward:place("南退方向 · 停驻点未详",114.18,32.60),
  southernApproach:place("宋军北上 · 来向示意",116.7,33.35),
  caizhou:place("蔡州 · 今河南汝南",114.36,33.01),
  xiangyang:place("襄阳 · 汉水门户",112.14,32.05),
  garrison:place("荆襄宋军 · 发兵方向",112.84,31.30),
  bao:place("宝鸡 · 大散关一带",107.12,34.34),
  hanzhong:place("兴元 · 今陕西汉中",107.03,33.07),
  lizhou:place("利州 · 今四川广元",105.84,32.43),
  jianmen:place("剑门 · 今四川剑阁",105.57,32.20),
  kuzhuh:place("苦竹隘 · 剑阁一带",105.47,32.16),
  dahuo:place("大获城 · 今阆中一带",105.99,31.60),
  qingju:place("青居城 · 今南充南部",106.08,30.65),
  chengdu:place("成都",104.07,30.67),
  oldTown:place("合州旧城 · 今合川城区一带",106.26,29.98),
  diaoyu:place("钓鱼城 · 今重庆合川",106.310,29.990),
  riverCamp:place("城外蒙军 · 方位示意",106.334,30.014),
  outside:place("合州城外 · 护耕区域示意",106.25,30.04),
  crossing:place("李德辉过江 · 渡口未详",106.271,29.957),
  chongqing:place("重庆 · 嘉陵江入长江",106.573,29.560),
  ezhou:place("鄂州 · 今武汉武昌",114.31,30.54),
  northReturn:place("向北退兵 · 走向示意",109.80,36.10),
  dadu:place("大都 · 今北京",116.39,39.91),
  linan:place("临安 · 今杭州",120.16,30.25),
  yashan:place("崖山 · 今广东江门",113.08,22.25),
}};

const wide = [95,24,126,50.5];
const northPlain = [100,28.1,122,44.4];
const west = [100,27.2,119,38.6];
const sichuan = [103.3,28.6,109.7,33.8];
const city = [106.21,29.91,106.39,30.08];
const south = [103.2,19.9,124,34.5];
const westView = [107.33,31.0,1.18];
const cityView = [106.305,29.975,1.15];
const gateView = [106.65,29.68,2.36];

const polity = (place,name,id,color) => ({place,name,shape:{year:1206,id},color});
const changeMap = {replaceTerritories:true,territories:{},references:[
  polity("mongol","蒙古","Mongol Empire","#59758c"),
  polity("jin","金","Great Jin","#985448"),
  polity("formerJin","原金地归蒙古","Great Jin","#59758c"),
  polity("xia","西夏","Western Xia","#8b7753"),
  polity("formerXia","原西夏地归蒙古","Western Xia","#59758c"),
  polity("song","南宋","Southern Song","#b28646"),
  polity("dali","大理","Kingdom of Dali","#467268"),
]};
const faded = ["mongol","formerJin","formerXia","song","dali"];
const terrain = {replaceTerritories:true,references:[]};

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (id,label,description,source=khan) =>
  ({place:id,label,title:scene.places[id].name,description,source});
const person = (name,role,summary,storyId) => ({name,role,summary,storyId});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:4400,...timing,...visual,
});
const territory = (places,caption,timing) => ({type:"territory-context",places,caption,...timing});
const fort = caption => ({type:"stronghold",place:"diaoyu",layout:"mountain",commander:true,caption});
const fortState = (state,caption,timing) => ({type:"stronghold-state",place:"diaoyu",state,caption,...timing});

const bian = guide("bian","汴京","今天的开封。宋金和议后归金，金朝后来定都于此。蒙古军围城后，汴京于1233年易手。",conquest);
const cai = guide("caizhou","蔡州","今河南汝南。金哀宗辗转至此。1234年蒙古军与孟珙所部宋军合攻，金亡。",meng);
const cheng = guide("chengdu","成都","在四川盆地西部。宋蒙战争扩大后，成都一带屡经兵火。",conquest);
const old = guide("oldTown","合州旧城","今合川城区一带。战时州治迁上钓鱼山，入元后州治又迁回旧城一带。",excavation);
const fish = guide("diaoyu","钓鱼城","今重庆合川钓鱼山。山顶城墙结合绝壁，山脚有沿江防御与码头。城中发现官署、池和井。",excavation);
const yuqing = guide("qingju","青居城","今南充南部，顺庆府曾将治所迁来。和钓鱼城同在嘉陵江沿线。",yu);
const cq = guide("chongqing","重庆","嘉陵江在这里汇入长江。宋末张珏守城；1278年重庆失守，钓鱼城失去重要支援。",jang);
const hang = guide("linan","临安","今杭州。1276年临安降元，南宋余部仍在东南沿海抵抗。",linan);

function frame({phase,heading,when,area,lead,spoken,map="mongol-rise",bounds=sichuan,view=westView,
  caption="四川山川参照 · 标注随战事变化",mapPlaces=[fish,cq],physical_map=false,
  contextMap=physical_map?terrain:undefined,...visual}) {
  return {phase,scene,map,heading,orientation:{when,area,eraLabel:"南宋与蒙古"},
    spoken,caption,physical_map,contextMap,mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:diaoyuId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",
    inlinePlayback:true,narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual};
}

export function diaoyuEpisode(quote,{afterYuJie=false}={}) {
  return [
    frame({
      phase:"opening",heading:"从宋金界线向北看，草原上出现了新的力量",
      when:"1142 → 1206 → 1215年",area:"淮河 · 蒙古草原 · 金中都",
      map:"huai",next_map:"mongol-rise",cutCue:"一千二百零六年",cutAfter:10300,
      bounds:wide,view:[114.3,32.2,1.32],mapPlaces:[guide("huai","淮河","绍兴和议东段以淮河中流划界。"),bian],
      caption:"1142年例 · 淮河北金、南宋",afterCaption:"1206年例 · 草原与周边诸国",
      lead:afterYuJie?"从合州拉远，回到宋金划界的淮河，再往北看蒙古兴起。":
        "先认岳飞篇末的淮河，再顺地图往北找蒙古草原和金中都。",
      spoken:[
        line(afterYuJie?"余玠篇里，合州已经搬上了钓鱼山。蒙哥为什么会来围城？把地图拉远，先回到宋金隔淮河对峙时。金在淮河北面，南宋在南面。":
          "岳飞篇结束时，我们看到了宋金和议的界线。淮河以北有金，江南是南宋。再过几十年，金的北面出现了一个更强的对手。","context"),
        line("一千二百零六年，铁木真统一蒙古诸部，建立大蒙古国。他就是成吉思汗。往草原南边看，有金和西夏，南宋还在更南边。"),
        line("蒙古军从北面攻金，一千二百一十五年拿下金中都，也就是今天北京一带。金朝的朝廷已往南迁到汴京，就是岳飞篇里的开封。"),
      ],
      actions:[
        light(["huai"]),
        steer("从淮河往北，先找蒙古草原，再看金、西夏和南宋。",[110.4,39.2,1.08],at("一千二百零六年",10200)),
        light(["steppe"],at("铁木真统一蒙古诸部",11400)),
        focus("steppe","mongol-foundation","tablet","1206年 · 大蒙古国建立","由蒙古草原兴起，金在南面",at("建立大蒙古国",14500)),
        route(["steppe","zhongdu"],"army","蒙古南攻 · 北面来向",at("蒙古军从北面攻金",22300),{traveler:"column"}),
        light(["zhongdu"],at("拿下金中都",25700)),
        focus("zhongdu","zhongdu-fell","fort","1215年 · 金中都失守","金廷已先南迁汴京；中都约在今北京",at("拿下金中都",25700)),
        route(["zhongdu","bian"],"planned","此前金迁都汴京",at("已往南迁到汴京",32000),{traveler:"party",travelMs:3500}),
        light(["bian"],at("已往南迁到汴京",32000)),
      ],
      sources:[found,conquest],
    }),
    frame({
      phase:"action",heading:"从三峰山到蔡州，金失去了最后的立足地",
      when:"1227—1234年",area:"西夏 · 三峰山 · 汴京 · 蔡州",
      bounds:northPlain,view:[112.10,35.27,1.10],mapPlaces:[bian,cai],
      physical_map:true,contextMap:changeMap,initialTerritories:["mongol","jin","xia","song","dali"],
      caption:"1206年范围参照 · 着色只示旧地易手",
      lead:"先看西夏原来的位置。金廷最后从汴京退到河南南部。",
      spoken:[
        line("一千二百二十七年，蒙古灭西夏。北面和西面都在变化。几年后，金军在今河南禹州一带的三峰山败下阵来。汴京随后也失守了。"),
        line("金哀宗辗转退到蔡州，也就是今天河南的汝南。南宋派孟珙带兵、运粮，同蒙古军合围蔡州。两军从不同方向打进城。"),
        line("一千二百三十四年，蔡州城破，金哀宗自尽，金朝灭亡。南宋北边原来是金，从此直接面对蒙古。"),
      ],
      actions:[
        territory(["mongol","jin","formerXia","song","dali"],"1206年范围参照 · 1227年西夏亡",at("蒙古灭西夏",2200)),
        focus("xingqing","xia-fell","fort","1227年 · 西夏亡","兴庆府在今银川，原西夏位于金的西北",at("蒙古灭西夏",2200)),
        light(["sanfeng","bian"],at("三峰山败下阵来",9800)),
        focus("sanfeng","jin-sanfeng","fort","三峰山 · 金军遭重创","1232年，今河南禹州一带",at("三峰山败下阵来",9800)),
        steer("从开封往南看蔡州。金哀宗经其他州府辗转到此，连线只示去向。",[114.6,33.0,1.75],at("金哀宗辗转退到蔡州",14800)),
        route(["bian","caizhou"],"planned","金廷终退蔡州",at("金哀宗辗转退到蔡州",14800),{traveler:"party"}),
        light(["caizhou"],at("金哀宗辗转退到蔡州",14800)),
        route(["garrison","caizhou"],"march","孟珙率宋军北上",at("南宋派孟珙带兵、运粮",21300),{traveler:"garrison"}),
        light(["caizhou"],at("同蒙古军合围蔡州",24700),{tone:"army"}),
        {type:"route",paths:[],rings:["caizhou"],...at("同蒙古军合围蔡州",24700)},
        territory(faded,"原金地易手 · 色块沿用旧年例，不作精确新边界",at("金朝灭亡",30200)),
        focus("caizhou","jin-ended","fort","1234年 · 蔡州陷落，金亡","灭金之后，南宋与蒙古直接面对",at("金朝灭亡",30200)),
      ],
      people:[person("孟珙","南宋将领","率兵并供粮，与蒙古方面会师围蔡州。")],
      sources:[conquest,meng,north],
    }),
    frame({
      phase:"action",heading:"蔡州还是盟军，为什么转眼就打起来了？",
      when:"1234—1236年",area:"汴洛 · 汉中 · 成都",
      bounds:west,view:[113.5,33.3,1.35],mapPlaces:[bian,cheng],
      physical_map:true,contextMap:changeMap,initialTerritories:faded,
      caption:"原金地易手示意 · 当时宋蒙边界未定",
      lead:"一条线向北争汴洛，一条线从川北入蜀。别把两个方向混在一起。",
      spoken:[
        line("金一亡，原来隔在中间的政权没了。南宋朝廷想收回北宋旧都，借黄河和关隘守住河南；蒙古军也要控制原来的金地。金亡后河南该归谁，文献里有不同说法。"),
        line("南宋军队一度进入汴京、洛阳，补给跟不上，遇到蒙古军反击，很快撤出。原来合力攻打蔡州的两方，从争夺河南转入大规模交战。"),
        line("一千二百三十五年起，蒙古分路攻宋。看西边，兵锋从汉中和川北进入四川，成都也在其后战事中失守。南宋得在山里另找守住地方的办法。"),
      ],
      actions:[
        light(["bian","caizhou"]),
        route(["southernApproach","bian","luo"],"march","南宋北上争汴洛",at("进入汴京、洛阳",18400),
          {traveler:"garrison",until:"很快撤出",untilAt:24400}),
        focus("luo","song-sanying","fort","1234年 · 宋军一度入洛","粮运接不上，遇蒙古军反击后退兵",at("进入汴京、洛阳",18400)),
        route(["luo","southward"],"planned","宋军撤出河南 · 南向",at("很快撤出",24700),{traveler:"garrison"}),
        light(["hanzhong","lizhou"],at("一千二百三十五年起",30100)),
        steer("向西移到汉中、川北和成都。蒙古军从北向四川推进。",[108.0,31.1,1.47],at("兵锋从汉中和川北进入四川",33900)),
        route(["hanzhong","lizhou","chengdu"],"army","蒙古入蜀 · 从北向南",at("兵锋从汉中和川北进入四川",33900),{traveler:"column"}),
        light(["chengdu"],at("成都也在其后战事中失守",36900)),
        focus("chengdu","sichuan-attack","fort","成都 · 战事进入四川盆地","平地州县受冲击，守御转向多座山城",at("成都也在其后战事中失守",36900)),
      ],
      sources:[north,conquest,yu],
    }),
    frame({
      phase:"action",heading:"把州城搬到山上，兵和百姓才有地方留下来",
      when:"1240年代 · 修城与迁州治",area:"嘉陵江 · 合州旧城 · 钓鱼山",
      view:[107.0,30.15,1.43],mapPlaces:[old,fish,yuqing,cq],physical_map:true,
      caption:"标主要山城 · 迁城只示两处位置",
      lead:"沿嘉陵江找合州。州城一搬，守兵、居民和办事的官署都要在山上重新落脚。",
      spoken:[
        line("蒙古军进过四川，平地上的州、县屡遭兵火。南宋派余玠来主持四川防务。来自播州的冉氏兄弟提出，把合州州治迁到钓鱼山。"),
        line("那里此前已有营建。余玠采用这个建议，继续修城，屯兵积粮。看嘉陵江沿线：北面有青居、大获，南面是重庆。各处山城既是守军据点，也是地方办事的地方。"),
        line("再把合州放大。高处利用绝壁和城墙拦人，墙往下接到江边，方便守水路。考古还发现了衙署、池和井。搬来的人得能取水、过日子，城才有可能长久守下去。"),
      ],
      actions:[
        light(["chongqing","oldTown"]),
        focus("chongqing","yu-jie","official","重庆 · 余玠主持川蜀防务","他采用冉氏兄弟的迁城建议",at("南宋派余玠",5700)),
        route(["oldTown","diaoyu"],"supply","合州州治迁上钓鱼山",at("把合州州治迁到钓鱼山",11500),{traveler:"refugees",travelMs:4000}),
        light(["diaoyu"],at("把合州州治迁到钓鱼山",11500)),
        focus("diaoyu","citizens-come","house","合州 · 州治与军民迁上山","先有营建，余玠任内推进迁城和布防",at("把合州州治迁到钓鱼山",11500)),
        light(["qingju","dahuo"],at("北面有青居、大获",21900)),
        steer("顺嘉陵江认山城。青居、大获在合州以北，重庆在南面。",[106.87,30.66,1.18],at("北面有青居、大获",21900)),
        steer("回到钓鱼山。绝壁、山顶城墙与江边的防御相连。",[106.55,29.82,3.4],at("再把合州放大",30100)),
        focus("diaoyu","walls-and-water","water","钓鱼山 · 山墙、江岸与池井","山城遗址还能辨认城垣、码头与城内水源",at("考古还发现了衙署、池和井",38500)),
      ],
      people:[person("余玠","南宋四川制置使","主持川蜀防务，在多座山城布军，也安排州县在山上继续办事。","emotion-fl-yu-jie"),
        person("冉氏兄弟","播州人","熟悉地方地形，建议把合州州治迁上钓鱼山。","emotion-fl-yu-jie")],
      sources:[yu,excavation],
    }),
    frame({
      phase:"action",heading:"蒙哥从北面进山，周边据点一处处易手",
      when:"1258—1259年初",area:"大散关 · 汉中 · 剑门 · 合州",
      bounds:[102.8,28,112.9,36.5],view:[107.75,32.18,1.29],mapPlaces:[guide("jianmen","剑门","《元史》记蒙哥驻剑门，派兵攻苦竹隘。"),yuqing,fish],
      physical_map:true,caption:"进军连主要节点 · 路线为示意",
      lead:"从大散关顺着嘉陵江方向往南看。先点出易手的据点，再看钓鱼城。",
      spoken:[
        line("一千二百五十八年，蒙古大汗蒙哥亲自攻宋。他从陇州入大散关，到了汉中，再从川北推向嘉陵江沿线。"),
        line("苦竹隘被攻破，大获城的守将杨大渊投降，青居城随后也易手。合州的钓鱼城还在宋军手里。"),
        line("蒙哥派晋国宝来劝降。守将王坚拒绝，继续和张珏等人守城。到了第二年，蒙古军渡过嘉陵江一带的浅滩，蒙哥来到城下督战。"),
      ],
      actions:[
        light(["bao","hanzhong"]),
        route(["bao","hanzhong","lizhou","jianmen"],"army","蒙哥从川北入蜀",at("他从陇州入大散关",5800),{traveler:"column",travelMs:4900}),
        light(["jianmen"],at("从川北推向嘉陵江",9900)),
        focus("kuzhuh","kuzhu-fell","fort","苦竹隘 · 被攻破","剑门一带，蒙古军进入川北的要隘",at("苦竹隘被攻破",11100),"army"),
        route(["jianmen","dahuo","qingju","diaoyu"],"army","沿嘉陵江向合州",at("大获城的守将杨大渊投降",12600),
          {traveler:"column",travelMs:5200}),
        light(["dahuo","qingju"],at("青居城随后也易手",16200),{tone:"army"}),
        steer("大获、青居先后易手，往南继续看仍由宋军守着的钓鱼城。",[106.9,30.72,1.8],at("青居城随后也易手",16200)),
        light(["diaoyu"],at("钓鱼城还在宋军手里",18100)),
        focus("diaoyu","wang-jians-choice","official","王坚、张珏 · 继续守合州","此前周边要隘已有被破或归降",at("守将王坚拒绝",23000)),
        steer("到钓鱼城下。招降没有打开城门，蒙古军开始围攻。",[106.53,29.96,3.6],at("蒙哥来到城下督战",31800)),
      ],
      people:[person("王坚","南宋合州守将","与张珏协力守钓鱼城，拒绝蒙古军招降。"),
        person("张珏","钓鱼山出身的宋军将领","与王坚协力守城，后来也曾主守合州。")],
      sources:[khan,jang],
    }),
    frame({
      phase:"action",heading:"外城险些被打开，王坚带守军迎上去",
      when:"1259年 · 围城",area:"钓鱼山 · 外城 · 嘉陵江",
      bounds:city,view:cityView,physical_map:true,mapPlaces:[fish],
      caption:"城防与围圈为示意 · 具体阵列未详",
      lead:"这一幕只看城门内外。蒙古军打到外城，守军仍在山上。",
      spoken:[
        line("蒙古军先后攻过一字城、镇西门等处。所谓一字城，是从山腰往江边延伸的防线。城外打了几个月，主城始终没有被攻下。"),
        line("《元史》记，农历六月，有蒙古军乘夜登上外城的营寨，寨主和寨中守兵被杀。王坚带兵来接战。天亮下雨，攀城的梯子折了，后队没能接上。"),
        line("张珏也在城里和王坚一起守。史书记了将领，也记了那座营寨有人战死，守寨的士卒大多没有留下姓名。"),
      ],
      actions:[
        fort("钓鱼城 · 宋军守城"),
        fortState("siege","蒙军攻城 · 城门紧闭",at("蒙古军先后攻过",0)),
        focus("riverCamp","outer-night-attack","fort","外城营寨 · 蒙军乘夜攀登","《元史》记寨主与营寨守兵战死；图不复原确址",at("乘夜登上外城的营寨",15300),"army"),
        {type:"focus-clear",...at("王坚带兵来接战",21000)},
        fortState("hold","王坚率守军接战",at("王坚带兵来接战",21000)),
        steer("拦住后队的是黎明的雨和折断的梯子。主城仍在守军手中。",cityView,at("攀城的梯子折了",25600)),
        fortState("hold","张珏与守军仍在城中",at("张珏也在城里",29500)),
      ],
      people:[person("守寨士卒","钓鱼城外城守军","蒙古方面的史书记下这场夜袭中的伤亡，未列出大多数守兵的姓名。")],
      sources:[khan,jang,excavation],
    }),
    frame({
      phase:"aftermath",heading:"蒙哥死于围城期间，解围之后还得有人守",
      when:"1259年以后 · 解围与重建",area:"钓鱼城 · 鄂州",
      bounds:[103,27.6,121,42.0],view:[107.76,29.9,1.44],mapPlaces:[fish,guide("ezhou","鄂州","今武昌。忽必烈1259年另一路攻至鄂州，获悉汗位形势后北返。",succession)],
      physical_map:true,caption:"1259年战事与随后去向 · 不画死因",
      lead:"蒙哥的死因有异说；1259年的围城解除后，合州军民还要恢复生计。",
      spoken:[
        line("农历六月，《元史》记蒙哥身体不适；七月，他死在钓鱼山。另一类记载说他攻城受伤，也有记载说染病。确切死因仍有争议。"),
        line("钓鱼城那一年没有失守，蒙古军后来撤去。看东边的鄂州。另一支围城军的主帅忽必烈也撤兵北返，接着与阿里不哥争夺汗位。"),
        line("合州有人继续接手。张珏在城外派兵护着居民耕种，在城里也开地种粮。军民种出来的粮填回了仓。后来双方继续打，钓鱼城依然要守。"),
      ],
      actions:[
        light(["diaoyu","riverCamp"]),
        focus("riverCamp","mongke-died","tablet","1259年 · 蒙哥死于钓鱼山","《元史》仅记先不适；染病、攻城受伤均有说法",at("他死在钓鱼山",5300),"historical"),
        {type:"note",text:"死因有异说 · 地图只标蒙哥死于围城期间",...at("确切死因仍有争议",12700)},
        route(["diaoyu","lizhou"],"planned","蒙军解围 · 北撤方向",at("蒙古军后来撤去",16700),{traveler:"column",travelMs:4400}),
        light(["ezhou"],at("看东边的鄂州",19300)),
        steer("向东找鄂州。忽必烈从另一处战场北返，蒙古内部随后争夺汗位。",[112.6,30.2,1.3],at("看东边的鄂州",19300)),
        route(["ezhou","northReturn"],"planned","忽必烈自鄂州北返",at("忽必烈也撤兵北返",22900),{traveler:"column"}),
        steer("回看合州。解围之后，张珏还要保护居民种粮和重整防务。",[107.35,29.75,1.7],at("张珏在城外派兵护着居民耕种",31300)),
        focus("diaoyu","protect-farming","grain","张珏 · 城外护耕、城内垦田","山城仍需要田地、存粮和接手的守军",at("张珏在城外派兵护着居民耕种",31300)),
        light(["outside"],at("派兵护着居民耕种",32000),{symbol:"region",tone:"envoy"}),
        route(["diaoyu","outside"],"envoy","守军出城护耕",at("派兵护着居民耕种",32000),{traveler:"garrison",travelMs:4100}),
      ],
      people:[person("张珏","继任的合州守将","王坚调离后，曾由马千接守，后来张珏接任。他安排城外护耕和城内垦田。")],
      sources:[khan,dispute,succession,jang],
    }),
    frame({
      phase:"aftermath",heading:"重庆也失守后，钓鱼城还有谁能来接应？",
      when:"1271 → 1278年",area:"大都 · 襄阳 · 临安 · 重庆 · 合州",
      map:"yuan-established",bounds:[101.5,23.0,125,42.4],view:[116.0,32.1,1.03],mapPlaces:[hang,cq,fish],
      caption:"1272年例作参照 · 后续失守逐点标注",
      lead:"先看东边元军打开长江的门户，再回到西边：重庆一失，合州变成孤城。",
      spoken:[
        line("一千二百七十一年，忽必烈定国号为元。元在北边，南宋仍据江南。过了两年，元军攻下襄阳、樊城，打开了汉水通往长江的门户。三年后，临安降元，宋廷余部继续往沿海退。"),
        line("四川这边，张珏后来调到重庆主持防务，合州由王立守。又过两年，元军攻下重庆。钓鱼城失去近处最重要的接应。"),
        line("蒙哥来时，王坚还有一个仍在抵抗的南宋。如今王立守着城，近处已没有能来接应的军队。他还担心，开了城门，曾与元军作战的人会被追究。"),
      ],
      actions:[
        light(["dadu"]),
        focus("dadu","yuan-proclaimed","tablet","1271年 · 忽必烈建元","此处底图取1272年例，南宋仍在南方",at("忽必烈定国号为元",3000)),
        light(["xiangyang"],at("元军攻下襄阳、樊城",9500),{tone:"army"}),
        steer("从大都向南移至襄阳，汉水在鄂州一带汇入长江。",[113.18,30.7,1.22],at("元军攻下襄阳、樊城",9500)),
        focus("xiangyang","xiangyang-fell","fort","1273年 · 襄阳、樊城失守","汉水通往长江的门户落入元军手中",at("元军攻下襄阳、樊城",2300),"army"),
        route(["xiangyang","ezhou","linan"],"army","元军顺长江向东",at("三年后，临安降元",9600),{traveler:"column",travelMs:4400}),
        light(["linan"],at("三年后，临安降元",9600),{tone:"army"}),
        steer("从汉水到长江下游，临安降元。西边的重庆、合州还在抵抗。",[115.85,29.12,1.23],at("三年后，临安降元",9600)),
        light(["chongqing","diaoyu"],at("张珏后来调到重庆",14300)),
        steer("回到四川。张珏调守重庆；王立留下守合州。",[107.33,28.4,1.84],at("张珏后来调到重庆",14300)),
        route(["chongqing","diaoyu"],"cut","重庆失守 · 合州失援",at("元军攻下重庆",21000),{arrow:false}),
        focus("chongqing","chongqing-fell","fort","1278年 · 重庆失守","张珏所守的城陷落，钓鱼城失去近处接应",at("元军攻下重庆",21000),"army"),
        focus("diaoyu","isolated-diaoyu","fort","王立 · 钓鱼城已孤立","《元史》记他担忧旧怨牵连守城军民",at("如今王立守着城",27900)),
      ],
      people:[person("王立","南宋末任合州守将","此前在张珏麾下作战。重庆失守后，王立留守的合州成了孤城。")],
      sources:[linan,end,jang,li],
    }),
    frame({
      phase:"aftermath",heading:"从送信到开门，王立最担心的是城里人",
      when:"1279年 · 正月开城",area:"成都 · 嘉陵江 · 钓鱼城",
      map:"yuan-established",bounds:[103.3,29.1,108.4,31.5],view:[105.32,29.96,1.08],physical_map:true,
      caption:"送信、过江示意 · 渡口未详",mapPlaces:[guide("chengdu","成都","李德辉在成都方面收到合州送来的书信，随后到合州受降。",li),fish],
      lead:"使者先从成都送信，李德辉随后亲自过江。招降和正式开城是两件事。",
      spoken:[
        line("《元史》记，合州派来查探的李兴等人，在成都被抓。元方官员李德辉放他们回去，托他们把劝降的书带回城里。"),
        line("王立担心元军追究旧怨，又等不到援兵，于是回信接洽。元军内部也有人不信王立真要开城。李德辉坚持接手，明说自己怕有人借机屠城。"),
        line(quote.text,"quote"),
        line("意思是，他要保住这一城人。李德辉坐船过江，到城下见王立。合州在这一年正月开城。"),
      ],
      actions:[
        light(["chengdu","diaoyu"]),
        route(["chengdu","diaoyu"],"dispatch","获释者带回劝降书",at("托他们把劝降的书带回城里",9200),
          {traveler:"letter",until:"于是回信接洽",untilAt:17100}),
        focus("chengdu","li-xing-sent-back","letter","成都 · 李兴等人获释","李德辉托他们持书回合州",at("李德辉放他们回去",6900)),
        route(["diaoyu","chengdu"],"envoy","王立派人回书",at("于是回信接洽",17100),
          {traveler:"letter",until:"李德辉坐船过江",untilAt:33900}),
        focus("diaoyu","wang-li-negotiates","letter","王立 · 回书接洽","合州已无外援，又担心旧怨引来报复",at("于是回信接洽",17100)),
        steer("先让使者把信送出去。城门到双方接洽后才打开。",gateView,at("李德辉坚持接手",21900)),
        {type:"focus-clear",...at("李德辉坐船过江",33900)},
        {...fort("王立 · 城门仍闭"),...at("李德辉坐船过江",33900)},
        fortState("hold","王立 · 城门仍闭",at("李德辉坐船过江",33900)),
        fortState("relief","1279年 · 合州开城",at("合州在这一年正月开城",38000)),
        {type:"float",voice:true,...at(quote.text,26000),until:"李德辉坐船过江",untilAt:33900},
        route(["crossing","diaoyu"],"envoy","李德辉乘船赴城下",at("李德辉坐船过江",33900),
          {traveler:"boat",travelMs:3500,until:"合州在这一年正月开城",untilAt:38000}),
        steer("1279年正月，李德辉在城下受降，随后安顿城中居民。",gateView,at("合州在这一年正月开城",38000)),
      ],
      people:[person("李兴等人","合州派出的侦察者","在成都被俘，获释回城，还带回李德辉的劝降信。"),
        person("李德辉","元方官员","不同意借旧怨报复合州，亲自乘船过江受降。")],
      sources:[li,end,inquiry],
    }),
    frame({
      phase:"aftermath",heading:"城门打开了，军民接下来怎样生活？",
      when:afterYuJie?"1279年开城 · 回看1273年襄樊失守":"1279年以后 · 从合州回望崖山",
      area:afterYuJie?"合州旧城 · 钓鱼城 · 襄樊":"合州旧城 · 钓鱼城 · 广东崖山",
      map:"yuan-established",bounds:south,view:[107.15,27.9,2.12],mapPlaces:[fish,old],physical_map:true,
      caption:"州治迁回旧城 · 各家去向未详",
      lead:afterYuJie?"合州留下城墙、官署和人们的记忆。篇末回拨到襄樊失守。":"合州留下城墙、官署和人们的记忆。篇末把地图向东南移到崖山。",
      memory:"《元史》记李德辉安集其民，合州人给他画像纪念。王立后来仍任合州安抚使。城墙、池井和官署遗址仍在，军民个人姓名和去向少有记载。",
      spoken:[
        line("开城以后，《元史》说李德辉安顿居民，重新安排官吏。王立仍曾在合州任职。史书记的是一城人的保全，没有逐个写下守兵和居民后来住在哪里。","resolution"),
        line("《元史》还记合州人画下李德辉的像来纪念他。州治后来迁回旧城一带。今天上钓鱼山，仍能见到当年守城留下的城墙、池井和衙署遗址。","memory"),
        line(afterYuJie ? "合州开城时，临安已经降元三年了。下一篇把时间拨回一二七三年，从襄樊失守讲到临安降元。" :
          "合州开城时，南宋余部还在海上。把目光向东南移，广东崖山在海口。就在合州开城后的次月，那里发生了南宋的最后一场战事。"),
      ],
      actions:[
        light(["diaoyu"]),
        focus("diaoyu","people-after-surrender","house","合州 · 居民获安置","史书记下安集其民，个人去向不详",at("李德辉安顿居民",3900)),
        focus("diaoyu","memory-portrait","tablet","合州人图像纪念李德辉","见《元史·李德辉传》，属于当地人的记忆",at("合州人画下李德辉的像",16000)),
        route(["diaoyu","oldTown"],"supply","州治迁回旧城",at("州治后来迁回旧城一带",21000),{traveler:"party",travelMs:3600}),
        light(["oldTown"],at("州治后来迁回旧城一带",21000)),
        focus("diaoyu","memory-ruins","fort","钓鱼山 · 城垣、池井与衙署","考古区分山上州城、官署与防御遗存",at("仍能见到当年守城留下的城墙",27000)),
        ...(afterYuJie ? [
          light(["linan"],at("临安已经降元",33300)),
          steer("把年份往前拨 · 从襄樊沿汉水往下看",[112.45,31.5,1.24],at("下一篇把时间拨回",37100)),
          focus("xiangyang","bayan-handoff","fort","1273年 · 襄樊失守","下一篇从汉水讲到临安",at("从襄樊失守",40000)),
        ] : [
          light(["yashan"],at("广东崖山在海口",37000)),
          steer("从川东拉远，顺地图往东南看海口。下一篇看崖山。",[113.75,22.05,1.23],at("把目光向东南移",35200)),
          focus("yashan","yashan-handoff","boat","下一篇 · 广东崖山","合州开城后的次月，宋军最后在这里作战",at("广东崖山在海口",37000)),
        ]),
      ],
      relatedStories:[afterYuJie ? {id:"guard-yuan-linan",label:"接读伯颜渡江到临安"} : {id:"guard-medieval-yashan",label:"接读崖山"}],
      sources:[li,inquiry,excavation,memory,afterYuJie ? linan : end],
    }),
  ];
}
