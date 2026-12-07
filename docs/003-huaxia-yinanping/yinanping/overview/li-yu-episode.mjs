export const liYuId = "emotion-sent-li-yu";

const reign = ["《宋史》卷四百七十八 · 南唐李氏","https://zh.wikisource.org/wiki/宋史/卷478#南唐李氏"];
const annals = ["陆游《南唐书》卷三 · 后主本纪","https://zh.wikisource.org/zh-hans/陸氏南唐書/卷03"];
const campaign = ["《宋史》卷二百五十八 · 曹彬传","https://zh.wikisource.org/wiki/宋史/卷258#曹彬"];
const verse = ["李煜《虞美人》传本","https://zh.wikisource.org/wiki/虞美人_(李煜)"];
const wankouGeography = ["《读史方舆纪要》· 安庆府皖口地望","https://m.guwendao.net/guwen/bookv_ec142e9c24e2.aspx"];
const debate = ["方震华《悲剧故事的形成──李煜之死与相关传说》","https://toaj.stpi.niar.org.tw/index/journal/volume/article/4b1141f993cfc56f0193fd2423dd0df0"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  songTerritory:place("",117.36,32.96),
  tangTerritory:place("",118.26,31.48),
  wuyueTerritory:place("",120.03,31.08),
  bianjing:place("汴京 · 今开封",114.35,34.80),
  jinling:place("金陵 · 今南京",118.80,32.04),
  yangzhou:place("扬州 · 长江北岸",119.42,32.40),
  hangzhou:place("杭州 · 吴越都城",120.16,30.25),
  jiangling:place("江陵 · 今荆州",112.22,30.34),
  yueyangReach:place("",113.09,29.48),
  wuhanReach:place("",114.31,30.57),
  huangshiReach:place("",115.07,30.24),
  chizhou:place("池州",117.49,30.65),
  caishi:place("采石矶 · 今马鞍山",118.45,31.66),
  crossing:place("",118.38,31.69),
  changzhou:place("常州",119.97,31.78),
  runzhou:place("润州 · 今镇江",119.45,32.20),
  hongzhou:place("洪州 · 今南昌",115.89,28.68),
  hukou:place("",116.22,29.75),
  wankou:place("皖口 · 今安庆一带",116.96,30.47),
  wall:place("",118.77,31.99),
  outside:place("",118.71,31.95),
  grain:place("",118.72,32.02),
  exam:place("",118.86,32.06),
  palace:place("",118.76,32.07),
  mangshan:place("北邙 · 洛阳以北",112.53,34.78),
  taiyuan:place("太原 · 北汉都城",112.48,37.72),
  youzhou:place("幽州 · 今北京一带",116.40,39.90),
  yunzhou:place("云州 · 今大同一带",113.30,40.08),
}};

const reach = [108.5,26.7,124.5,37.9];
const north = [108.5,27,124.5,43];
const overview = [116.55,33.22,2.8];
const delta = [118.76,31.94,6.6];
const city = [118.8,32.04,8.1];
const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (place,label,description,source=annals) => ({place,label,title:scene.places[place].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const hint = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const move = (path,traveler,tone,direction,timing,options={}) =>
  ({type:"route",paths:[path],traveler,tone,direction,arrow:true,compact:true,
    approximate:true,travelMs:4400,...timing,...options});
const evidence = (place,symbol,label,timing,until,untilAt) =>
  ({type:"evidence",place,symbol,label,...timing,until,untilAt});

const openingPolities = {labelsOnly:true,principal:"tangTerritory",references:[
  {place:"songTerritory",name:"北宋",shape:{year:960,id:"Later Zhou"},color:"#526d5a"},
  {place:"tangTerritory",name:"南唐",shape:{year:960,id:"Southern Tang"},color:"#865d66"},
  {place:"wuyueTerritory",name:"吴越",shape:{year:960,id:"Wuyue"},color:"#43747b"},
]};

const capitals = [
  guide("jinling","金陵","今南京。南唐国都，位于长江南岸。"),
  guide("bianjing","汴京","今开封。赵匡胤建立北宋后定都于此。"),
  guide("hangzhou","杭州","吴越都城。钱氏政权与南唐相邻。"),
];
const river = [
  guide("jiangling","江陵","今荆州。宋军从这里沿长江向东进发。"),
  guide("caishi","采石矶","今马鞍山长江岸边。宋军在这里架浮桥。",campaign),
  guide("jinling","金陵","今南京。南唐国都，位于长江南岸。"),
];
const ring = (timing={}) => ({type:"route",rings:["jinling"],tone:"army",...timing});

function frame({heading,when,area,lead,spoken,view=overview,places=capitals,bounds=reach,
  map="song-before",physical_map=true,caption="古地约位 · 路线示意",...visual}) {
  return {
    scene,map,heading,orientation:{when,area,eraLabel:"五代十国·南唐"},spoken,physical_map,caption,
    regionalCamera:{id:liYuId,bounds,start:view},
    mapGuide:{opening:lead,places},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(item=>item.kind!=="quote").map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),
    ...visual,
  };
}

export function liYuEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"李煜接手时，长江两岸归谁？",
      when:"958—961年 · 从后周到北宋",area:"长江 · 金陵 · 汴京",
      physical_map:false,contextMap:openingPolities,caption:"960年例 · 北宋承后周辖地，南方诸国尚在",
      lead:"先认长江。扬州在江北，南唐都城金陵在江南。",
      spoken:[
        line("上一段从洛阳走到了金陵。金陵就是今天的南京，在长江南岸。要知道李煜接手的是怎样一个国家，先看城北这条江。","context"),
        line("九百五十八年，李煜的父亲把江北的州交给后周，约定以长江为界。北宋取代后周以后，扬州在北宋一边，向南过江就是南唐。"),
        line("往东南看，杭州是吴越的都城。吴越和南唐是两个各有朝廷的邻国。九百六十一年，李煜在金陵继位，后来人称他南唐后主。"),
      ],
      actions:[
        light(["jinling","yangzhou"]),
        focus("jinling","capital","fort","金陵 · 南唐都城","今南京，位于长江南岸",at("今天的南京",1350)),
        hint("扬州在长江北岸，隔江向西南是金陵。",[118.67,32.38,4.1],at("约定以长江为界",13200)),
        focus("yangzhou","river-border","direction","扬州 · 长江以北","958年归后周，北宋承接后周辖地",at("扬州在北宋一边",15800)),
        light(["bianjing","hangzhou"],at("往东南看",21300)),
        hint("拉远一点，开封在北，杭州在东南。",overview,at("往东南看",21300)),
        focus("hangzhou","wuyue","fort","吴越 · 杭州","钱氏经营的政权，与南唐相邻",at("杭州是吴越",21900)),
        focus("jinling","succession","official","961年 · 李煜在金陵继位","南唐最后一位国主",at("李煜在金陵继位",30400)),
      ],
      people:[person("李煜","南唐国主","李璟第六子，原名李从嘉，961年在金陵继位。")],
      sources:[reign,annals],
    }),
    frame({
      phase:"action",heading:"从迎接宋使，到称病不去汴京",
      when:"961—974年 · 奉贡与召见",area:"汴京 · 金陵",
      lead:"看两座都城之间的往来。先有贡使，后来有宋廷的召命。",
      spoken:[
        line("李煜继位后继续向北宋进贡。宋使来到金陵，南唐会拆下宫殿屋脊上的装饰，等使者走了再装回去。后来那装饰就一直拆着。"),
        line("北宋灭了南汉，李煜又把称号从唐国主改成江南国主。九百七十四年，宋太祖赵匡胤召他去汴京，他以有病为由没去。"),
        line("北宋开始发兵，南唐在金陵修城积粮。接下来把图移到长江上游。曹彬的船，从那里顺流下来。"),
      ],
      actions:[
        light(["bianjing","jinling"]),
        move(["jinling","bianjing"],"rider","dispatch","南唐遣使北上奉贡",at("继续向北宋进贡",2000),{until:"宋使来到金陵",untilAt:5400}),
        evidence("palace","fort","宫殿撤去屋脊饰物",at("屋脊上的装饰",6700),"北宋灭了南汉",13200),
        focus("jinling","title","tablet","改称江南国主","南唐主动降低礼制与名号",at("改成江南国主",15500)),
        move(["bianjing","jinling"],"letter","army","宋廷下诏召李煜入朝",at("召他去汴京",19500),{until:"北宋开始发兵",untilAt:24800}),
        focus("jinling","declines","official","974年 · 李煜称病不赴召","南唐还在金陵修城聚粮",at("有病为由没去",22300),"blocked"),
        hint("沿长江向西，下一幕从江陵看宋军出发。",[115.65,32.05,2.75],at("移到长江上游",29600)),
        light(["jiangling"],at("移到长江上游",29600)),
      ],
      sources:[reign,annals,campaign],
    }),
    frame({
      phase:"action",heading:"曹彬顺江东下，采石浮桥接通两岸",
      when:"974—975年 · 长江上两路用兵",area:"江陵 · 池州 · 采石 · 金陵",
      places:river,view:[115.22,30.95,1.7],
      lead:"先跟朱线顺长江向东，看到采石再拉近渡口。",
      spoken:[
        line("曹彬从江陵发船。江陵是今天的荆州。宋军沿长江向东，先攻下池州，接着到采石矶，离金陵已经不远。"),
        line("宋军用船架起浮桥，从采石渡过长江。先提出架桥办法的人叫樊若水，原来是南唐人，后来投了宋。"),
        line("看向金陵的东面。杭州的吴越也向南唐出兵，先攻常州，后来同宋军围润州，又与宋军合围金陵。"),
      ],
      actions:[
        light(["jiangling"]),
        light(["chizhou"],at("先攻下池州",8300)),
        light(["caishi","jinling"],at("接着到采石矶",10400)),
        focus("jiangling","jiangling-departure","boat","江陵 · 曹彬发船处","今荆州，往东顺长江",at("曹彬从江陵发船",350)),
        move(["jiangling","yueyangReach","wuhanReach","huangshiReach","hukou","wankou","chizhou","caishi"],"boat","army","宋军沿长江向东",at("沿长江向东",5500),{travelMs:5900,until:"用船架起浮桥",untilAt:14100}),
        hint("船队一路向东。镜头移到池州和采石。",[117.35,31.18,3.3],at("接着到采石矶",10400)),
        focus("chizhou","chizhou","fort","池州 · 宋军攻取的州城","在采石上游",at("先攻下池州",8300),"army"),
        hint("采石矶在金陵西南。放大江面看浮桥。",[118.5,31.74,7.3],at("用船架起浮桥",14100)),
        move(["crossing","caishi"],"garrison","dispatch","采石浮桥 · 渡江位置示意",at("用船架起浮桥",14100),{travelMs:2700,until:"看向金陵的东面",untilAt:25000}),
        focus("caishi","bridge","boat","采石矶 · 宋军架浮桥","架桥计出樊若水，跨江位置约示",at("从采石渡过长江",16400)),
        hint("镜头移到金陵以东。吴越军来自杭州。",[119.55,31.46,4.6],at("看向金陵的东面",25500)),
        light(["hangzhou","changzhou","runzhou"],at("杭州的吴越",26600)),
        move(["hangzhou","changzhou","runzhou","jinling"],"garrison","army","吴越军向常州、润州推进",at("先攻常州",28700),{travelMs:4900}),
        ring(at("合围金陵",34800)),
      ],
      people:[person("曹彬","北宋主帅","领兵由荆南沿长江东进，架桥渡江后进抵金陵。"),
        person("樊若水","献策的南唐人","投宋后提出架浮桥渡江的办法，史书记载宋军在采石实施。"),
        person("钱俶","吴越国王","北宋攻南唐时，吴越军由东面出兵，参与金陵合围。")],
      sources:[campaign,reign,annals],
    }),
    frame({
      phase:"action",heading:"援军被截，两次求缓兵也没能退敌",
      when:"975年 · 皖口截援与两次求缓兵",area:"洪州 · 皖口 · 金陵 · 汴京",
      view:[117.22,31.10,3.1],
      places:[guide("wankou","皖口","今安庆一带。此处按区域标出，南唐水军在这里受阻。",wankouGeography),...capitals.slice(0,2)],
      lead:"沿长江看援军往东，再转向金陵往北派出的使者。",
      spoken:[
        line("围城之后，南唐还有一支水军从上游来救。领兵的是洪州节度使朱令赟，洪州就在今天的南昌。他想毁掉采石浮桥。"),
        line("船队到皖口，也就是今天安庆一带，就被宋军击败。援军没有到采石，更没能到金陵。"),
        line("城里的李煜另外派徐铉和周惟简北上。两人去汴京请宋廷暂且退兵，给江南留一条路。他们两度上书，宋军没有撤。"),
      ],
      actions:[
        light(["hongzhou","wankou","caishi","jinling"]),
        ring(),
        move(["hongzhou","hukou","wankou"],"boat","supply","朱令赟顺流援金陵",at("一支水军从上游来救",1000),{travelMs:5200,until:"另外派徐铉",untilAt:24100}),
        focus("wankou","relief-cut","fort","皖口 · 援军被截","朱令赟的船队没有到达采石",at("就被宋军击败",16500),"blocked"),
        hint("由金陵向北到汴京。绿线在皖口停止，虚线另示出使。",[116.32,33.36,3.55],at("另外派徐铉",24100)),
        light(["bianjing"],at("两人去汴京",26700)),
        move(["jinling","bianjing"],"rider","dispatch","徐铉与周惟简北上求缓兵",at("两人去汴京",27000)),
        focus("bianjing","embassy","letter","两次上表，请求缓兵","请求未获准，围城仍在继续",at("他们两度上书",32900)),
      ],
      people:[person("朱令赟","南唐洪州节度使","率水军顺江驰援，意在破坏采石浮桥，船队在皖口被宋军击败。"),
        person("徐铉","南唐臣僚","围城中奉命北上求缓兵。入宋后为李煜撰墓志。"),
        person("周惟简","南唐文馆侍读","与徐铉同赴宋廷请求罢兵。")],
      sources:[annals,reign,campaign,wankouGeography],
    }),
    frame({
      phase:"action",heading:"围城里的两件事：缺粮与放榜",
      when:"975年 · 金陵被围",area:"金陵城内外 · 区域示意",
      view:city,places:[capitals[0]],caption:"城内标识用于讲解 · 街巷和考场地点未定",
      lead:"视线从城外移到城里。宋军切断出入，榜却照常放了。",
      spoken:[
        line("现在把图拉回金陵。城被围久了，外出打柴的路断了，米价越涨越高。《南唐书》记下城里缺粮，有人病倒，有人饿死。"),
        line("这时李煜还让官员伍乔在城里放进士榜。陆游记下了一个中选者的名字，孙确。放榜这件事，就发生在一座断粮的城里。"),
        line("考中的人有姓名，缺粮的居民大多没有。城外的宋军还在，金陵就要易手了。","resolution"),
      ],
      actions:[
        light(["jinling"]),
        ring(),
        {type:"break",paths:[["wall","outside"]],fragment:true,tone:"blocked",...at("外出打柴的路断了",4950)},
        focus("wall","siege","fort","金陵被围 · 出城路断","《宋史》记城中樵采路绝",at("外出打柴的路断了",4950),"blocked"),
        focus("grain","shortage","grain","米价上涨，城里缺粮","居民衣食遭遇见《南唐书》",at("米价越涨越高",7800),"blocked"),
        focus("exam","exam","tablet","围城中 · 伍乔仍放进士榜","陆游记下孙确等中选者",at("在城里放进士榜",15700)),
        evidence("grain","resident","史书很少记下缺粮居民的姓名",at("缺粮的居民大多没有",24100)),
      ],
      people:[person("伍乔","南唐户部员外郎","据陆游《南唐书》，在围城中奉李煜之命放榜。"),
        person("孙确","金陵围城中及第者","陆游记下他的姓名。此处材料没有交代城破后他的去向。")],
      sources:[annals,campaign],
    }),
    frame({
      phase:"aftermath",heading:"金陵开门，李煜和家人北去",
      when:"975年冬至976年初 · 南唐亡",area:"金陵 · 汴京",
      view:delta,
      lead:"先留在金陵看出降，再沿虚线向北，到李煜后来的居所。",
      spoken:[
        line("开宝八年冬，宋军攻入金陵。李煜带着臣僚向曹彬投降，南唐到此结束。","resolution"),
        line("《宋史》说，城破前曹彬要求诸将约束军队，不可妄杀。城里的居民留在家乡，接下来要和北宋的官府打交道。"),
        line("李煜和家人北去。次年初，他们到了汴京。李煜被封为违命侯，他的妻子周氏也在汴京受封。"),
      ],
      actions:[
        light(["jinling"]),
        {...ring(),until:"城里的居民留在家乡",untilAt:14200},
        focus("jinling","surrender","fort","975年冬 · 李煜出降","宋军入金陵，南唐结束",at("向曹彬投降",6200),"blocked"),
        focus("wall","discipline","official","曹彬约束诸将","《宋史》记破城前约定不得妄杀",at("要求诸将约束军队",11000)),
        evidence("grain","resident","居民仍在金陵，官府换了",at("城里的居民留在家乡",14900),"李煜和家人北去",19700),
        hint("从长江南岸的金陵向北，回到北宋的都城汴京。",overview,at("李煜和家人北去",19700)),
        light(["bianjing"],at("李煜和家人北去",19700)),
        move(["jinling","bianjing"],"party","dispatch","李煜与家人北去汴京",at("李煜和家人北去",19700),{travelMs:4600}),
        focus("bianjing","court","official","976年初 · 到达汴京","李煜被封违命侯，与原国都分离",at("被封为违命侯",25000)),
      ],
      sources:[annals,reign,campaign],
    }),
    frame({
      phase:"aftermath",heading:"故国在词里，江南人又怎样记他？",
      when:"978年及以后 · 后主词与江南旧闻",area:"汴京 · 金陵 · 洛阳北邙",
      lead:"汴京是李煜去世的地方。金陵是故国，洛阳北邙是史书记的葬地。",
      spoken:[
        line("李煜住在汴京，原来的金陵只能回望。他在《虞美人》里留下一句。","memory"),
        line(quote.text,"quote"),
        line("九百七十八年，李煜在汴京去世。曾去求缓兵的徐铉后来写了他的墓志，记他得病而亡。词招来赐毒的故事，见于更晚的笔记。"),
        line("陆游追记，消息传到江南，有父老在巷子里哭。也有人后来借这首词记住故国。李煜没能回金陵，史书载他葬在洛阳北邙。","memory"),
      ],
      actions:[
        light(["bianjing","jinling"]),
        focus("bianjing","remembered-capital","book","汴京 · 李煜晚年","《虞美人》里的故国指向金陵"),
        {type:"float",text:"「"+quote.text+"」",attribution:quote.by,cueKind:"quote",fallback:8100,until:"九百七十八年",untilAt:13800},
        focus("bianjing","epitaph","stele","978年 · 李煜在汴京去世","徐铉墓志记得病，赐毒说来自后出的笔记",at("徐铉后来写了他的墓志",17700)),
        move(["bianjing","jinling"],"direction","dispatch","死讯传向江南",at("消息传到江南",26000),{travelMs:3000,until:"史书载他葬",untilAt:33100}),
        focus("jinling","mourners","resident","江南 · 父老巷哭","陆游《南唐书》的后世追记",at("有父老在巷子里哭",27900)),
        light(["mangshan"],at("葬在洛阳北邙",34100)),
        focus("mangshan","burial","stele","洛阳北邙 · 葬地所涉区域","史书所记。地图不点定陵墓遗址",at("葬在洛阳北邙",34100)),
      ],
      people:[person("徐铉","《李煜墓志铭》作者","围城时求缓兵，南唐亡后入宋，后来用墓志记下李煜的生平和死因。")],
      sources:[annals,reign,verse,debate],
    }),
    frame({
      phase:"aftermath",heading:"从江南回到北方，燕云仍在辽手",
      when:"978—979年 · 下一段宋辽金元",area:"金陵 · 太原 · 幽州与云州",
      map:"yanyun",segment:0,physical_map:false,bounds:north,view:[115.05,36.6,2.35],
      orientation:{when:"978—979年 · 下一段宋辽金元",area:"金陵 · 太原 · 幽州与云州",eraLabel:"北宋·辽"},
      caption:"979年例 · 南方诸国大部已归宋",
      places:[capitals[1],guide("taiyuan","太原","979年北宋灭北汉，接收太原。"),guide("youzhou","幽州","今北京一带，燕云要地，当时仍在辽境。")],
      lead:"从金陵拉远。沿开封向北看太原，再向东北看燕云。",
      spoken:[
        line("再把图拉远。九百七十八年，杭州的吴越也把所辖州县交给北宋。九百七十九年，北宋又攻下太原，北汉灭亡。","resolution"),
        line("可再往北，幽州和云州，也就是今天北京和大同一带，仍归辽管。下一段从太原往那边看，先讲曾在北汉领兵的杨业。","memory"),
      ],
      nextTheme:{id:"guard-medieval-yang-ye",label:"接看宋辽边地与杨业"},
      actions:[
        light(["jinling","hangzhou","bianjing"]),
        focus("hangzhou","wuyue-joins","official","978年 · 吴越州县归宋","钱氏政权交出辖地",at("州县交给北宋",4900)),
        light(["taiyuan"],at("北宋又攻下太原",9800)),
        focus("taiyuan","northern-han","fort","979年 · 北宋灭北汉","太原从北汉转入北宋",at("北汉灭亡",10800)),
        hint("向北看。幽州和云州分处太行山以东和以西。",[114.85,38.65,3.2],at("可再往北",12300)),
        light(["youzhou","yunzhou"],at("幽州和云州",14400)),
        focus("youzhou","yanyun","fort","幽州、云州 · 燕云要地","北宋灭北汉后仍由辽控制",at("仍归辽管",18700)),
      ],
      sources:[reign,["《宋史》卷四 · 太宗本纪","https://zh.wikisource.org/wiki/宋史/卷004"]],
    }),
  ];
}
