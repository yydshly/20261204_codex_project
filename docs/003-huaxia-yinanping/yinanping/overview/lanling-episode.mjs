import {mulanCharacterArt,westernJinCharacterArt} from "./character-art.mjs";
import {qiZhouCourts} from "./qi-zhou-courts.mjs";
import {callout,character,episode,focus,original,place as namedPlace,say} from "./pre-qin-episode-tools.mjs";

export const lanlingId = "emotion-exp-gao-changgong";
export const lanlingTitle = "兰陵王 · 金墉城上的人认出了他";

const bio = ["《北史》卷五十二 · 高长恭解围、宫廷问话与赐死","https://zh.wikisource.org/wiki/北史/卷052#文襄子"];
const qiBio = ["《北齐书》卷十一 · 兰陵武王传，现本由《北史》补入","https://zh.wikisource.org/wiki/北齊書/卷11#蘭陵武王"];
const battle = ["《资治通鉴》卷一百六十九 · 564年洛阳与邙山之战","https://zh.wikisource.org/wiki/資治通鑑/卷169"];
const dingyang = ["《资治通鉴》卷一百七十 · 571年定阳之役","https://zh.wikisource.org/wiki/資治通鑑/卷170"];
const court = ["《资治通鉴》卷一百七十一 · 573年江淮战况与高长恭之死","https://zh.wikisource.org/wiki/資治通鑑/卷171"];
const theater = ["《旧唐书》卷二十九 · 音乐志所载《大面》","https://zh.wikisource.org/wiki/舊唐書/卷29"];
const stage = ["日本艺术文化振兴会 · 舞乐《陵王》","https://www2.ntj.jac.go.jp/dglib/contents/learn/edc22/sakuhin/bugaku/s11.html"];
const mask = ["东京国立博物馆 · 镰仓时代《陵王》舞乐面","https://emuseum.nich.go.jp/detail?content_base_id=101316&content_part_id=46&content_pict_id=0&langId=ja"];
const geo = ["中国社会科学网 · 钱国祥：汉魏洛阳城考古与金墉城","https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552600.shtml"];
const conserved = ["《洛阳市汉魏故城保护条例》 · 金墉城位于翟泉村东北","https://zh.wikisource.org/wiki/洛阳市汉魏故城保护条例"];
const ruinsMap = ["© OpenStreetMap 贡献者 · 金墉城遗址轮廓，ODbL","https://www.openstreetmap.org/way/1198845652"];
const archaeology = ["宿白：《北魏洛阳城和北邙陵墓》","https://doi.org/10.13619/j.cnki.cn11-1532/k.1978.07.005"];
const yeRuins = ["河北省文物考古研究院 · 邺城遗址","https://www.hbswwkg.com/2021-04/16/content_8466360.html"];
const jinSite = ["晋城市人民政府 · 晋阳古城考古与遗址保护","https://www.jcgov.gov.cn/dtxx/sxyw/202211/t20221126_1706303.shtml"];
const dingSite = ["《通鉴地理通释》卷十四 · 定阳与后来的吉乡","https://ctext.org/wiki.pl?chapter=917183&if=en&remap=gb"];
const stele = ["北京市文物局馆刊 · 磁县刘庄兰陵忠武王碑","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10853233/2020082409135937451.pdf#page=56"];
const atlas = ["Bennett 等 · Cliopatria v0.2.1，取564年及573年年例，CC BY 4.0","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];

const place = (name,...args) => ({...namedPlace(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  ye:place("邺城 · 今河北临漳西南",[114.570,36.329],yeRuins,"北齐都城。后段借邺城定位发诏的朝廷。高长恭与高纬对话、奉诏身死的具体地点未载。","right"),
  changan:place("长安 · 北周都城",[108.94,34.26],geo,"取今西安西北的汉长安城一带。北周的中枢在关中。","left"),
  jiankang:place("建康 · 南陈都城",[118.79,32.04],atlas,"今南京一带。564年南陈仍在长江下游。","right"),
  jinyang:place("晋阳 · 今太原晋源",[112.45,37.71],jinSite,"北齐在今山西太原一带的重镇。段韶自此南下救洛阳。","right"),
  tongguan:place("潼关一带 · 关中东口",[110.25,34.55],battle,"按今陕豫交界一带定位。古关址、驻营位置和行军细部均未定位。","left"),
  luoyang:place("洛阳故城 · 今洛阳城区以东",[112.627,34.719],geo,"图示汉魏故城内城代表点。洛阳以北是邙山，以南为伊洛水系。","right"),
  mang:place("邙山 · 洛阳北侧山地",[112.586,34.803],archaeology,"史籍亦写芒山。坐标标山地一带，不对应具体营地或交战位置。","left"),
  jinyong:{...place("金墉城 · 洛阳内城西北角",[112.615,34.745],conserved,"位于今洛阳翟泉村东北。坐标参照公开遗址地图；高长恭停在城下何处、弩手从哪一门下来，史书未载。","right"),precision:"site"},
  yellow:place("黄河 · 今河道参照",[112.70,34.93],archaeology,"用今天的黄河辅助辨南北。段韶渡河的细部地点未定。","left"),
  ding:place("定阳 · 今山西吉县一带",[110.68,36.10],dingSite,"北周、北齐在汾水一带交兵时争夺的定阳。古城与会战点未精确落位。","left"),
  huai:place("淮南 · 南陈北攻方向",[117.03,32.63],court,"573年吴明彻率军伐齐。用淮河以南作方向提示，不标为高长恭出战之地。","left"),
  tomb:place("兰陵王墓 · 河北磁县刘庄村东",[114.386,36.330],stele,"磁县北朝墓群中的寻迹点，沿用故事库区域坐标。墓前有兰陵忠武王碑。","left"),
  westOfMang:{coords:[112.45,34.79],precision:"region"},
};

const qi = {id:"northern-qi",name:"北齐",color:"#73472f"};
const zhou = {id:"northern-zhou",name:"北周",color:"#3e517b"};
const chen = {id:"chen",name:"南陈",color:"#235b55"};
const wide = [103.2,27.1,124,42.8];
const northernFront = [107.5,32.25,118.6,39.85];
const luoyangArea = [112.34,34.54,112.94,35.02];
const jinyongOutline = [
  [112.61446,34.7494],[112.61392,34.74552],[112.61362,34.74346],[112.61359,34.7432],
  [112.61316,34.74233],[112.61276,34.73986],[112.61462,34.7397],[112.61519,34.73972],
  [112.61585,34.74312],[112.61572,34.74314],[112.61594,34.74533],[112.61642,34.74529],[112.61689,34.74916],
];
const courts = {
  replaceTerritories:true,territories:qiZhouCourts,
  references:[
    {place:"northernZhou",name:"北周",coords:[106.6,34.3],color:"#59769d"},
    {place:"northernQi",name:"北齐",coords:[115.3,37.5],color:"#ad7b53"},
    {place:"laterQi",name:"北齐",coords:[115.3,37.5],color:"#ad7b53"},
    {place:"chen",name:"南陈",coords:[116.9,29.3],color:"#54857b"},
  ],
  region:[95,20,125.6,44.3],locatorOverview:"北齐、北周与南陈",
};
const earlyTerritories = ["northernQi","northernZhou","chen"];
const lateTerritories = ["laterQi","northernZhou","chen"];
const frame = {
  map:"northern-zhou-qi",segment:0,mapLayout:"lanling",physical_map:true,
  prioritizeCityLabels:true,characterArt:westernJinCharacterArt,
  contextMap:courts,initialTerritories:earlyTerritories,
  eraLabel:"北齐 · 北周 · 南陈",factions:[qi,zhou,chen],
  caption:"564年疆域概形 · 战况按当幕标记",
};
const local = {
  ...frame,contextMap:{...courts,territories:{},references:[]},fullMapContext:{contextMap:courts},
  caption:"故城与山地定位 · 进军路线为方向示意",
};
const camera = (id,bounds,start) => ({id:lanlingId+"-"+id,bounds,start});
const city = (cue,location,owner,label) => ({type:"city-control",cue,place:location,owner,label});
const view = (cue,to,guidance) => ({...callout(cue,guidance),view:to});
const bearing = (cue,path,direction,tone,traveler,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,
  travelMs:3500,approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const feature = (cue,place,name,bounds) => ({type:"river-feature",cue,place,river:name,bounds,tone:"river"});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const item = (name,symbol,role) => ({name,symbol,role});
const clear = cue => ({type:"focus-clear",cue});
const ring = (cue,place,until) => ({type:"route",cue,paths:[],rings:[place],radius:36,tone:"march",until});

export function lanlingEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("rewind-to-564",wide,[113.4,35.93,1]),
      when:"564年 · 长安、邺城之间的洛阳",area:"长安 · 邺城 · 建康 · 洛阳",
      heading:"回到五百六十四年，洛阳在两国相争的西线",
      sites:["changan","ye","jiankang","luoyang","tongguan"],
      opening:"先认三座都城，再看从关中往东进入洛阳的方向。",
      spoken:[
        say("上一回，北周攻入邺城。现在把时间拨回五百六十四年。邺还是北齐的都城，长安由北周做都城，南陈则在长江下游的建康。","context"),
        say("看两国之间的洛阳。北魏曾在这里定都，这时它是北齐的西部重镇。从关中出潼关，沿黄河以南向东，就能到洛阳。再往东便是北齐据守的中原。"),
        say("这里也接着向北过黄河的通道。北周把洛阳当作东进的目标，北齐也得保住这座城。接到救援命令的，就有北齐宗室兰陵王高长恭，还有上一回的斛律光。","resolution"),
      ],
      actions:[
        city("邺还是北齐的都城","ye","northern-qi","邺城 · 北齐都城"),
        city("长安由北周做都城","changan","northern-zhou","长安 · 北周都城"),
        city("南陈则在长江下游","jiankang","chen","建康 · 南陈都城"),
        city("看两国之间的洛阳","luoyang","northern-qi","洛阳 · 北齐西部重镇"),
        view("从关中出潼关",[112.38,35.17,1.48],"从关中出潼关向东，是洛阳与中原。洛阳以北可经河阳一带过黄河。"),
        city("从关中出潼关","tongguan","northern-zhou","潼关一带 · 关中东口"),
        bearing("沿黄河以南向东",["changan","tongguan","luoyang"],"关中 → 洛阳 · 向东","planned",undefined,"这里也接着向北"),
        feature("这里也接着向北","yellow","Huang",[110.25,34.51,113.65,35.64]),
        character("兰陵王高长恭","luoyang","高长恭","prince","兰陵王 · 北齐宗室"),
      ],
      sources:[battle,bio,geo,atlas],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("three-armies",northernFront,[112.3,35.75,1]),
      when:"564年冬 · 洛阳被围，北齐驰援",area:"潼关 · 晋阳 · 洛阳 · 邙山",
      heading:"北周从西边围城，北齐又从晋阳调来援军",
      sites:["tongguan","jinyang","luoyang","mang","yellow"],
      opening:"北周由西向东，段韶从晋阳南下。虚线只连史书能核对的地点。",
      spoken:[
        say("五百六十四年冬，北周执政的宇文护依与突厥的约定出兵攻齐。部队到了潼关，他让尉迟迥领前军向东围洛阳。另一路周军驻在城北的邙山。洛阳被攻了约一个月，仍然守着。","context"),
        say("北齐先让高长恭和斛律光救洛阳。周军势大，两人一时没有推进。齐帝高湛再从晋阳调段韶南下。《通鉴》记段韶出发后五日渡过黄河。"),
        say("几路援军接上以后，段韶率左军，高长恭领中军，斛律光带右军。接下来把镜头推到邙山南边，看他们要去救哪座城。","resolution"),
      ],
      actions:[
        city("部队到了潼关","tongguan","northern-zhou","潼关 · 周军东出"),
        bearing("尉迟迥领前军向东围洛阳",["tongguan","luoyang"],"周军 · 东进围洛阳","march","column","从晋阳调段韶南下"),
        character("尉迟迥领前军向东围洛阳","luoyang","尉迟迥","officer","北周前军 · 围洛阳","从晋阳调段韶南下"),
        city("驻在城北的邙山","mang","northern-zhou","邙山 · 周军驻扎一带"),
        ring("洛阳被攻了约一个月","luoyang","从晋阳调段韶南下"),
        city("从晋阳调段韶南下","jinyang","northern-qi","晋阳 · 向南发援军"),
        bearing("从晋阳调段韶南下",["jinyang","mang"],"段韶 · 自晋阳南援","supply","rider","几路援军接上以后"),
        character("从晋阳调段韶南下","jinyang","段韶","officer","北齐 · 自晋阳赴援","几路援军接上以后"),
        feature("五日渡过黄河","yellow","Huang",[110.66,34.60,113.9,35.8]),
        focus("段韶率左军","mang","soldier","齐军三路合兵","左军段韶，中军高长恭，右军斛律光。","ink"),
        view("把镜头推到邙山南边",[112.70,35.05,1.65],"邙山在洛阳北面，金墉城在故城内城西北角。"),
      ],
      sources:[battle,qiBio,jinSite,geo,atlas],
    },
    {
      ...local,phase:"action",regionalCamera:camera("ridge-and-fort",luoyangArea,[112.64,34.74,1.03]),
      when:"564年 · 邙山战场与金墉城",area:"邙山 · 金墉城 · 汉魏洛阳故城",
      heading:"一边是邙山，一边是城墙上的弩手",
      sites:["mang","jinyong","luoyang"],
      opening:"沿北侧山地往南看。金墉城在汉魏洛阳内城西北角。",
      storyStrip:{kind:"record",title:"守军怎样辨认援军",topFirst:true,steps:[
        item("骑兵到城下","rider","围中难辨"),
        item("脱盔露脸","helmet","守军认出"),
        item("弩手下城","fort","出城接应"),
      ]},
      spoken:[
        say("城北是邙山，靠南一点是汉魏洛阳的故城。金墉城就贴在内城的西北角。邙山一带，段韶带兵接战，北周军败退。","context"),
        say("高长恭领五百骑穿过周军，到金墉城下，身边还被围着。守在城上的人一时认不出来。他脱下头盔，让城头的人看见脸。"),
        say("认出来以后，守军派弩手下城接应。史书留下了脱盔和出援，没有写明他到城墙的哪一处，也没有留下弩手的姓名。","resolution"),
      ],
      actions:[
        city("城北是邙山","mang","northern-zhou","邙山 · 交战范围"),
        city("汉魏洛阳的故城","luoyang","northern-qi","汉魏洛阳内城"),
        city("金墉城就贴在内城的西北角","jinyong","northern-qi","金墉城 · 内城西北角"),
        {type:"landmark-outline",cue:"金墉城就贴在内城的西北角",coordinates:jinyongOutline},
        character("段韶带兵接战","mang","段韶","officer","北齐援军 · 在邙山接战","高长恭领五百骑"),
        bearing("北周军败退",["mang","westOfMang"],"周军 · 退出邙山一带","custody","column","高长恭领五百骑"),
        bearing("高长恭领五百骑",["mang","jinyong"],"五百骑 · 向金墉城","supply","rider","他脱下头盔"),
        character("高长恭领五百骑","jinyong","高长恭","prince","五百骑抵城","守军派弩手下城接应"),
        city("到金墉城下","jinyong","northern-qi","金墉城 · 援军抵达"),
        strip("守在城上的人一时认不出来",0,"城头一时辨不清来的是谁。"),
        view("他脱下头盔",[112.626,34.763,1.6],"棕线取今金墉城遗址轮廓。辨认和出援的确切地点未载。"),
        strip("他脱下头盔",1,"《北齐书》记他脱下头盔，露出面容。"),
        strip("守军派弩手下城接应",2,"城中弩手出来接应，姓名没有留下。"),
        city("守军派弩手下城接应","jinyong","northern-qi","金墉城 · 守军出援"),
      ],
      sources:[battle,bio,geo,conserved,archaeology,ruinsMap],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("siege-lifts",northernFront,[111.78,35.15,1.16]),
      when:"564年 · 解围与撤兵",area:"洛阳 · 邙山 · 关中",
      heading:"洛阳的围解了，周军连夜撤走",
      sites:["luoyang","mang","tongguan"],
      opening:"从城下拉回西线，分清周军退路与洛阳的归属。",
      spoken:[
        say("城下的周军撤围，营幕和军械留在邙山到谷水一带。斛律光带右军也在交战。入夜后，北周将领达奚武劝宇文宪带部队撤回，免得把剩下的士卒困在这里。","context"),
        say("洛阳留在北齐手里。齐帝随后到洛阳，给三位援军将领加官，高长恭升为尚书令。传记还记着一件军中小事，他收到好吃的瓜果，即使只有几个，也拿来同将士分。","resolution"),
      ],
      actions:[
        city("城下的周军撤围","luoyang","northern-qi","洛阳 · 解围后仍属北齐"),
        character("斛律光带右军","mang","斛律光","officer","北齐右军","北周将领达奚武"),
        character("北周将领达奚武","mang","达奚武","elder","劝余军连夜撤回","洛阳留在北齐手里"),
        bearing("宇文宪带部队撤回",["mang","tongguan"],"周军 · 夜里向西退","custody","column","齐帝随后到洛阳"),
        city("齐帝随后到洛阳","luoyang","northern-qi","洛阳 · 战后高湛到访"),
        character("齐帝随后到洛阳","luoyang","高湛","emperor","北齐武成帝 · 战后来洛阳","高长恭升为尚书令"),
        character("高长恭升为尚书令","luoyang","高长恭","prince","战后任尚书令"),
        callout("也拿来同将士分","这是本传所记的平日军中小事，发生地点未详。"),
      ],
      sources:[battle,bio,qiBio,atlas],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("court-and-dingyang",northernFront,[113.09,36.36,1.13]),
      when:"565年后—571年 · 宫廷猜疑与定阳",area:"邺城 · 定阳",
      heading:"同一场胜仗，在朝廷里听起来变了样",
      sites:["ye","ding"],
      opening:"用邺城定位北齐朝廷。史传未记高纬问话的具体地点。",
      spoken:[
        say("五百六十五年，高湛把皇位传给高纬。后来高纬问高长恭，邙山打仗时，为什么冲得那么深。他的回答，传记是这样写的。","context"),
        say(quote.text,"quote"),
        say("意思是，把这当成自己家的事，一时顾不上多想。史传说，高纬听他把国家的事叫作家事，起了猜忌。"),
        say("五百七十一年，还是在北齐西线。高长恭跟段韶攻定阳，段韶病了，由他接手。亲信尉相愿见他在敛财，问他是不是怕战功招忌，有意败坏名声。他承认了。尉相愿劝他称病退出，他没能退下来。","resolution"),
      ],
      actions:[
        city("高湛把皇位传给高纬","ye","northern-qi","邺城 · 北齐朝廷"),
        character("后来高纬问高长恭","ye","高纬","emperor","北齐后主 · 问及邙山","五百七十一年"),
        original(quote,"意思是"),
        focus("高纬听他把国家的事叫作家事","ye","tablet","「家事」引来猜忌","传记把这句答话与高纬的猜忌相连。","ink"),
        clear("五百七十一年"),
        view("五百七十一年",[111.69,36.13,1.4],"从邺城回到西线定阳。其间仍有军务，高长恭接过段韶的人马。"),
        city("高长恭跟段韶攻定阳","ding","northern-qi","定阳一带 · 齐周争夺"),
        character("由他接手","ding","高长恭","prince","接过段韶所部","亲信尉相愿"),
        character("亲信尉相愿","ding","尉相愿","villager","劝称病退居"),
      ],
      sources:[bio,qiBio,battle,dingyang,dingSite],
    },
    {
      ...frame,initialTerritories:lateTerritories,phase:"action",
      regionalCamera:camera("death-573",wide,[115.05,34.55,1.18]),
      when:"573年 · 淮南战事与赐死",area:"淮河 · 邺城",
      heading:"边境又在打仗，他已没有机会去当面说话",
      caption:"573年疆域概形 · 赐死地点史传未详",
      sites:["huai","jiankang","ye"],
      opening:"先看南陈由江南北攻，再回北齐朝廷。",
      spoken:[
        say("五百七十三年，轮到南陈向北齐的江淮地带进兵。按传记的说法，高长恭怕再次被派去领兵，患了病也不肯医治。","context"),
        say("这一年，北齐后主高纬派徐之范赐死。妻子郑氏劝他去求见皇帝，当面说清楚。他回答，已经没有见到皇帝的路。史书记下了这段问答，也记他临终烧掉自己持有的债券。"),
        say("高长恭死后，朝廷追赠太尉。赐死缘由，传记从他的战功和高纬的猜忌讲起。具体罪名与赐死地点，现存记载没有交代清楚。","resolution"),
      ],
      actions:[
        bearing("南陈向北齐的江淮地带进兵",["jiankang","huai"],"陈军 · 北向江淮","march","column","北齐后主高纬派徐之范"),
        focus("南陈向北齐的江淮地带进兵","huai","wave","江淮又起战事","陈军北伐，图上只标进兵方向。","ink"),
        clear("北齐后主高纬派徐之范"),
        view("北齐后主高纬派徐之范",[114.63,36.22,1.35],"地图转回邺城的北齐朝廷。赐死地点未详，城点只标诏命来自何处。"),
        city("北齐后主高纬派徐之范","ye","northern-qi","邺城 · 北齐朝廷下令"),
        character("北齐后主高纬派徐之范","ye","高纬","emperor","遣徐之范赐死","妻子郑氏劝他"),
        {...character("妻子郑氏劝他","ye","郑氏","weaver","妻子 · 劝他求见","临终烧掉自己持有的债券"),art:mulanCharacterArt},
        focus("临终烧掉自己持有的债券","ye","letter","债券烧掉了","见《北齐书》本传，图示置于诏命一侧。","ink"),
        clear("朝廷追赠太尉"),
        city("朝廷追赠太尉","ye","northern-qi","北齐朝廷 · 追赠太尉"),
      ],
      sources:[bio,qiBio,court,atlas],
    },
    {
      ...frame,phase:"aftermath",initialTerritories:lateTerritories,
      regionalCamera:camera("from-the-fort-to-the-stage",northernFront,[113.69,35.63,1.06]),
      when:"战后歌谣 · 唐代乐舞 · 今日遗址",area:"金墉城 · 河北磁县",
      heading:"城头见过的是他的脸，舞台后来戴上了面具",
      caption:"史传、乐舞记载与今日遗址分开展示",
      sites:["jinyong","tomb"],
      opening:"从金墉城的脱盔记载，接到乐舞的面具和磁县的墓碑。",
      storyStrip:{kind:"record",title:"一场仗留下三种记忆",steps:[
        item("城头见脸","helmet","史传"),
        item("将士歌咏","music","入阵曲"),
        item("戴面具舞","mask","后世乐舞"),
      ]},
      spoken:[
        say("回到金墉城。《北史》记，高长恭脱下头盔，让守军认出他。它还记载，战后军中有人歌咏这场胜仗，称作《兰陵王入阵曲》。","memory"),
        say("后来《旧唐书》的音乐志记了一种歌舞戏，叫《大面》，讲兰陵王貌美，戴假面对敌。日本舞乐《陵王》也用面具。这些是乐舞和演出留下的记载。金墉城当日是否戴过面具，战事记载没有说。","memory"),
        say("今天去洛阳，还能循着故城找到金墉城遗址。到河北磁县，兰陵王墓旁留下了兰陵忠武王碑。一个地点记着守军出援，一个地点留下了他的名字。","resolution"),
      ],
      actions:[
        city("回到金墉城","jinyong","northern-qi","金墉城 · 解围旧地"),
        strip("高长恭脱下头盔",0,"《北史》说城上人认出他，派弩手出援。"),
        strip("战后军中有人歌咏",1,"《北史》记武士歌咏，称《兰陵王入阵曲》。"),
        strip("叫《大面》",2,"《旧唐书》记假面，日本舞乐《陵王》也用面。"),
        {type:"territory-context",cue:"今天去洛阳",places:[],caption:"今日遗址 · 金墉城与磁县兰陵王墓"},
        {type:"faction-focus",cue:"今天去洛阳",parties:[]},
        view("到河北磁县",[114.10,35.88,1.41],"从洛阳往东北看磁县。两处寻迹地点独立标记。"),
        city("兰陵王墓旁","tomb","northern-qi","磁县 · 兰陵王墓与碑"),
      ],
      sources:[bio,theater,stage,mask,conserved,stele],
    },
  ],{shortLabels:true});
}
