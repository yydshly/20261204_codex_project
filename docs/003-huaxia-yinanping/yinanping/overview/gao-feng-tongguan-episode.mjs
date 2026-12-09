import {tangCommandersArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const gaoFengId = "emotion-v4-gao-feng-tongguan";
export const gaoFengTitle = "高仙芝与封常清 · 退到潼关之后";

const gaoSource = ["《旧唐书》卷一百四 · 高仙芝传","https://zh.wikisource.org/wiki/舊唐書/卷104#高仙芝"];
const fengSource = ["《旧唐书》卷一百四 · 封常清传及遗表","https://www.shidianguji.com/book/LS0016/chapter/LS0016_332"];
const geSource = ["《旧唐书》卷一百四 · 哥舒翰传","https://zh.wikisource.org/wiki/舊唐書/卷104#哥舒翰"];
const reports = ["《资治通鉴》卷二百一十七 · 洛阳失守、退陕及潼关易帅","https://zh.wikisource.org/wiki/資治通鑑/卷217"];
const fall = ["《资治通鉴》卷二百一十八 · 潼关失守、玄宗西行","https://zh.wikisource.org/wiki/資治通鑑/卷218"];
const passHistory = ["《潼关县志》· 黄河与唐代关城遗址","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/sxdelpdf/dwns_16202/201701/P020240923630779831283.pdf#page=47"];
const sile = ["国家民委 · 龟兹与唐安西都护府","https://www.neac.gov.cn/seac/xwzx/202606/1191664.shtml"];
const beitingSite = ["国家民委 · 吉木萨尔北庭故城","https://www.neac.gov.cn/seac/c103391/202211/1159634.shtml"];
const sishuiSite = ["《能仁学报》· 唐代汜水县与虎牢故城地望","https://www.ny.edu.hk/web/pdf/outcome/08.pdf#page=13"];
const bridgeStudy = ["《中州学刊》· 河阳三城与孟津渡地望","https://www.zzxk1979.cn/Uploads/PdfFile/2025-05-06/681968c481633.pdf#page=4"];
const memorial = ["《全唐文》卷三三〇 · 封常清《遗表》","https://zh.wikisource.org/wiki/遺表_(封常清)"];
const maweiSite = ["《兴平县志》· 马嵬镇与唐马嵬驿","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xys_16200/201405/P020240923610153985830.pdf#page=97"];
const atlas = ["中国疆域变迁 · 盛唐与河西诸镇","../geography/index.html#chapter/late-tang-contraction"];

const around = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  tongguan:around("潼关 · 长安的东面门户",[110.269,34.606],passHistory,"以唐代关城所在区域示意。北边是黄河，南边山地挡住去路。","left"),
  yellow:around("黄河 · 现代水系参照",[110.255,34.72],passHistory,"黄河在历史关城以北，图中的河道为现今定位参照。","right"),
  changan:around("长安 · 唐朝京师",[108.94,34.26],gaoSource,"叛乱发生时高仙芝已在京任职。东征出发地亦在这里。","left"),
  huaqing:around("华清宫 · 今西安临潼",[109.21,34.36],fengSource,"天宝十四载十一月，封常清在这里谒见唐玄宗，主动请赴洛阳。","right"),
  qiuci:around("龟兹 · 安西治所，今新疆库车",[82.96,41.72],sile,"安西都护府治所。高仙芝和封常清在安西长期共事。","left"),
  beiting:around("北庭 · 今天山北麓吉木萨尔",[89.18,44.09],beitingSite,"封常清一度代理北庭都护。图点为北庭故城。","right"),
  dunhuang:around("沙州 · 今甘肃敦煌",[94.66,40.14],atlas,"河西走廊西端的方向参照，不作两人确曾停留的标记。"),
  liangzhou:around("凉州 · 河西治所，今甘肃武威",[102.64,37.93],atlas,"河西节度使治所。和沙州一起帮助辨认西域、长安相隔的位置。","right"),
  fanyang:around("范阳 · 今北京西南一带",[116.35,39.89],reports,"安禄山从所领军镇发兵。图点用唐幽州城区域定位。","right"),
  lingchang:around("灵昌 · 今河南滑县一带",[114.53,35.57],reports,"《资治通鉴》记叛军由这里越过黄河，唐代河道取区域约位。","left"),
  heyang:around("河阳桥 · 孟津古渡一带",[112.66,34.89],bridgeStudy,"河阳三城在孟州之南，约示河桥位置。与叛军从灵昌渡河是两处。","left"),
  chenliu:around("陈留 · 今河南开封东南",[114.53,34.57],reports,"安禄山过黄河后，陈留降。","right"),
  sishui:around("汜水 · 今河南荥阳汜水镇一带",[113.18,34.83],sishuiSite,"古虎牢近旁。唐汜水县治有迁移，这里只标交战所在的区域。","right"),
  luoyang:around("洛阳 · 唐东都",[112.48,34.63],fengSource,"封常清曾在东都募兵。城中几次抵抗失败后，叛军占领洛阳。","left"),
  shanzhou:around("陕郡 · 今河南三门峡老陕州一带",[111.178,34.795],gaoSource,"唐军屯陕郡，封常清在此与高仙芝会合。不是今天的陕西省。","right"),
  weinan:around("渭南 · 长安与潼关之间",[109.50,34.50],reports,"史书记封常清曾想进京，到渭南时接到召回军中的命令。","left"),
  lingbao:around("灵宝 · 西原一带",[110.76,34.57],geSource,"哥舒翰出关后交战区域，史书所称灵宝西原取今灵宝以西约位。","right"),
  mawei:around("马嵬 · 今陕西兴平以西一带",[108.370,34.316],maweiSite,"玄宗离京西行的一个驿站，篇末为下篇定位。","left"),
};

const tang = {id:"tang",name:"唐",color:"#325e68"};
const rebels = {id:"rebels",name:"安禄山叛军",color:"#984934"};
const yan = {id:"rebels",name:"燕军 · 安禄山所部",color:"#984934"};
const tibet = {id:"tibet",name:"吐蕃",color:"#756381"};
const west = [78.0,27.7,116.65,47.15];
const northeast = [107.4,31.6,120.25,42.3];
const corridor = [107.55,32.75,115.45,36.30];
const pass = [108.77,33.69,112.14,35.49];
const court = [108.38,33.60,111.05,35.10];
const ctx = {
  replaceTerritories:true,territories:{},principal:"tang",region:[106.3,32.6,117.0,39.1],
  locatorOverview:"长安 · 潼关 · 洛阳 · 范阳",
  references:[{place:"tang",name:"唐",coords:[108.6,33.35],shape:{id:"Tang Dynasty",year:754},color:"#b69b78"}],
};
const frame = {
  map:"tang-before-rebellion",mapLayout:"tongguan-command",physical_map:true,contextMap:ctx,
  initialTerritories:["tang"],factions:[tang,rebels],characterArt:tangCommandersArt,prioritizeCityLabels:true,
  caption:"754年唐疆域 · 城池标控制变化",
};
const westFrame = {...frame,caption:"754年唐与吐蕃 · 边镇方位参照",initialTerritories:["tang","tibet"],factions:[tang,tibet],
  contextMap:{...ctx,region:[81,31.3,112.1,45.4],locatorOverview:"安西 · 北庭 · 河西 · 长安",
    references:[{...ctx.references[0],coords:[104.5,39.7]},
      {place:"tibet",name:"吐蕃",coords:[92.8,32.0],shape:{id:"Tibetan Empire",year:754},color:"#98869e"}]},
};
const camera = (id,bounds,start) => ({id:gaoFengId+"-"+id,bounds,start});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:name});
const travel = (cue,path,label,tone="tang-move",traveler="party",until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:3800});
const branch = (cue,path,label,until) => ({...travel(cue,path,label,"geography",null,until),type:"bearing"});
const look = (cue,view,guidance) => ({...callout(cue,guidance),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const item = (name,symbol,role) => ({name,symbol,role});

export function gaoFengEpisode(quote) {
  return episode(places,[
    {
      ...westFrame,phase:"opening",regionalCamera:camera("western-posts",west,[98.2,38.0,1.02]),
      when:"天宝年间 · 西域的两位唐将",area:"关中 · 河西走廊 · 龟兹 · 北庭",
      heading:"潼关的两位将领，早年都在西域任职",
      opening:"先从潼关向西认河西、安西和北庭。沙州和凉州用来辨走廊的位置。",
      sites:["tongguan","liangzhou","dunhuang","qiuci","beiting"],
      spoken:[
        say("草堂篇末到了潼关。要讲后来守这道关的两个人，先把地图向西拉。沿着凉州和沙州经过河西走廊，再往西就到了西域。","context"),
        say("龟兹在今天新疆库车，是唐朝安西都护府的治所。高仙芝出身高丽人家，少年时随父到了安西，后来在这里带兵。"),
        say("封常清是蒲州人，外祖父曾被流放到安西。他也在安西长大，先给高仙芝当随从。一次打完仗，他写捷报，连扎营和取水都交代得清楚。高仙芝后来把他提拔进幕府。","resolution"),
      ],
      actions:[
        pin("到了潼关","tongguan","tang","潼关 · 先从这里回望"),
        branch("把地图向西拉",["tongguan","liangzhou","dunhuang","qiuci"],"向西 · 沿河西辨认边镇","龟兹在今天"),
        pin("沿着凉州","liangzhou","tang","凉州 · 今武威"),
        pin("和沙州","dunhuang","tang","沙州 · 今敦煌"),
        pin("龟兹在今天新疆库车","qiuci","tang","龟兹 · 安西治所"),
        look("是唐朝安西都护府的治所",[92.0,39.45,1.24],"龟兹在天山南麓。后面讲到的北庭，在天山北麓。"),
        person("高仙芝出身","qiuci","高仙芝","gao","随父赴安西","封常清是蒲州人"),
        person("先给高仙芝当随从","qiuci","封常清","feng","从随从起步"),
        focus("他写捷报","qiuci","letter","安西 · 封常清写捷报","史传记下他怎样写驻军与水源。","ink"),
      ],sources:[gaoSource,fengSource,sile,atlas],
    },
    {
      ...westFrame,phase:"context",regionalCamera:camera("eastward",west,[95.45,39.40,1.05]),
      when:"天宝十载后至755年 · 任职不同，先后来到关中",area:"龟兹 · 北庭 · 河西 · 长安 · 华清宫",
      heading:"一个调到京城，一个从北庭任上入朝",
      opening:"用两条方向线区分先后。河西军镇是方向参照，途经驿站没有逐一画出。",
      sites:["qiuci","beiting","changan","huaqing"],
      spoken:[
        say("后来，高仙芝原本受命去河西。朝廷又留下原来的河西节度使安思顺，把高仙芝改任羽林大将军。他到京城领禁军，也就是负责京师宿卫的军队。","context"),
        say("封常清后来接掌安西，又代理一段北庭都护。北庭就在天山北麓，今天吉木萨尔一带。天宝十四载，他入朝，在长安东面的华清宫见到玄宗。"),
        say("他们从西面先后来到关中。此时从东北传来军报：安禄山已经从范阳起兵。","resolution"),
      ],
      actions:[
        pin("原本受命去河西","liangzhou","tang","河西 · 调任发生变更"),
        branch("把高仙芝改任羽林大将军",["qiuci","dunhuang","liangzhou","changan"],"向东 · 高仙芝入京任职","封常清后来接掌安西"),
        pin("他到京城领禁军","changan","tang","长安 · 高仙芝任羽林大将军"),
        person("他到京城领禁军","changan","高仙芝","gao","京师宿卫","封常清后来接掌安西"),
        pin("又代理一段北庭都护","beiting","tang","北庭 · 封常清曾代理"),
        person("又代理一段北庭都护","beiting","封常清","feng","代理北庭都护","他入朝"),
        branch("他入朝",["beiting","dunhuang","liangzhou","huaqing"],"向东 · 封常清入朝"),
        pin("华清宫见到玄宗","huaqing","tang","华清宫 · 封常清见玄宗"),
        look("从西面先后来到关中",[104.0,36.8,1.15],"线路只交代西域至关中的方向。两人并非结伴回京。"),
      ],sources:[gaoSource,fengSource,beitingSite,reports,atlas],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("southern-advance",northeast,[114.36,36.9,1.02]),
      when:"755年冬 · 范阳发兵，洛阳急募",area:"范阳 · 灵昌 · 陈留 · 洛阳",
      heading:"范阳的军队已经南下，洛阳的兵是临时募的",
      opening:"红线从范阳往南到灵昌和陈留。白底标签标出唐军募兵和备守的位置。",
      sites:["fanyang","lingchang","chenliu","luoyang","heyang","sishui"],
      spoken:[
        say("安禄山从范阳南下。到河南滑县一带的灵昌，叛军渡过黄河，随后拿下陈留。再向西，就是东都洛阳。","context"),
        say("封常清在华清宫请求先到洛阳，开府库募兵。玄宗准了。他赶到洛阳，短短十天左右募到许多人。《旧唐书》说，他们里头有在城里出力做工、做买卖的人，仓促间来不及操练。"),
        say("封常清还下令砍断河阳桥，做固守的准备。敌军却从东面的陈留向洛阳逼近。","resolution"),
      ],
      actions:[
        pin("从范阳南下","fanyang","rebels","范阳 · 安禄山起兵"),
        person("从范阳南下","fanyang","安禄山","an","自范阳举兵","到河南滑县"),
        travel("从范阳南下",["fanyang","lingchang","chenliu"],"向南 · 叛军渡黄河","army","column","再向西"),
        pin("灵昌，叛军渡过黄河","lingchang","rebels","灵昌 · 渡黄河处约示"),
        pin("拿下陈留","chenliu","rebels","陈留 · 叛军进城"),
        pin("东都洛阳","luoyang","tang","洛阳 · 东都"),
        look("封常清在华清宫请求先到洛阳",[113.95,35.03,1.32],"洛阳临时募集的士卒，马上就要迎战已经南下的边军。"),
        person("封常清在华清宫请求先到洛阳","luoyang","封常清","feng","赴洛阳募兵"),
        focus("做买卖的人","luoyang","person","洛阳 · 新募士卒","《旧唐书》记有受雇劳动、来自市井的人。","ink"),
        pin("下令砍断河阳桥","heyang","tang","河阳桥 · 封常清断桥"),
        focus("下令砍断河阳桥","heyang","bridge","河阳断桥 · 洛阳北面的渡口","叛军走的是东面灵昌渡河一线，再由陈留向西。","ink"),
        {type:"focus-clear",cue:"敌军却从东面的陈留"},
        travel("敌军却从东面的陈留",["chenliu","sishui"],"向西 · 陈留至汜水一带","army","column"),
      ],sources:[reports,fengSource,bridgeStudy],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("luoyang-lost",corridor,[112.67,34.80,1.1]),
      when:"天宝十四载十二月 · 汜水败，洛阳失守",area:"汜水 · 洛阳 · 陕郡",
      heading:"封常清退进洛阳继续作战，城失后才带余部往西",
      opening:"先看汜水和洛阳城，再沿蓝线看封常清余部撤到陕郡。",
      sites:["sishui","luoyang","shanzhou"],
      spoken:[
        say("先在洛阳以东的汜水一带交手。封常清新募的队伍挡不住叛军的骑兵，只得往西退进洛阳。城里又打了几次，始终扳不回来。","context"),
        say("洛阳守不住了。留守李憕和御史中丞卢奕，以及判官蒋清，都留在城里，被叛军杀害。史书还记着洛阳有百姓和官吏遭到杀掠，许多人的名字没有留下。"),
        say("封常清带还能走的士卒出了洛阳，继续往西，到了陕郡，会合先一步屯在那里的高仙芝。陕郡是今天河南三门峡一带。","resolution"),
      ],
      actions:[
        pin("汜水一带交手","sishui","tang","汜水 · 洛阳以东"),
        travel("往西退进洛阳",["sishui","luoyang"],"向西 · 封常清退入洛阳","tang-move","column","洛阳守不住了"),
        pin("城里又打了几次","luoyang","tang","洛阳 · 唐军仍在城内抵抗"),
        pin("洛阳守不住了","luoyang","rebels","洛阳失守 · 安禄山所部"),
        focus("留守李憕","luoyang","fort","洛阳 · 留在城里的人","李憕、卢奕、蒋清均见史载。","ink"),
        {type:"focus-clear",cue:"封常清带还能走的士卒"},
        travel("封常清带还能走的士卒",["luoyang","shanzhou"],"向西 · 封常清退至陕郡","tang-move","column"),
        pin("到了陕郡","shanzhou","tang","陕郡 · 今三门峡一带"),
        person("会合先一步屯在那里的高仙芝","shanzhou","高仙芝","gao","在陕郡接应"),
      ],sources:[fengSource,reports,sishuiSite,gaoSource],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("withdraw-to-pass",corridor,[110.95,34.80,1.20]),
      when:"约756年初 · 陕郡会合，西退潼关",area:"长安 · 潼关 · 陕郡 · 洛阳",
      heading:"退了陕郡，还能守住潼关这道门",
      opening:"先回看高仙芝从长安出发，再沿另一支箭头看两军从陕郡退回关口。",
      sites:["changan","shanzhou","tongguan","yellow"],
      spoken:[
        say("高仙芝原先带兵从长安向东出发，在陕郡驻扎。封常清把洛阳连败的实情告诉他，又说潼关还没有重兵。如果叛军抢先入关，长安就难守了。","context"),
        say("高仙芝采纳了这个意见，带兵从陕郡往西退。路上叛军骑兵追来，有士卒慌得丢下甲胄。到了潼关，高仙芝赶着修整守具，调兵把住关口。"),
        say("看地图。潼关北面是黄河，南面是山，去长安的路挤在中间。叛军骑兵追到这里，见已有防备，没能马上打进来。","resolution"),
      ],
      actions:[
        pin("高仙芝原先带兵从长安","changan","tang","长安 · 高仙芝出兵"),
        travel("从长安向东出发",["changan","tongguan","shanzhou"],"向东 · 高仙芝出兵屯陕郡","tang-move","column","带兵从陕郡往西退"),
        pin("在陕郡驻扎","shanzhou","tang","陕郡 · 两路会合"),
        person("封常清把洛阳连败","shanzhou","封常清","feng","建议先守潼关","到了潼关"),
        travel("带兵从陕郡往西退",["shanzhou","tongguan"],"向西 · 两军退守潼关","tang-retreat","column"),
        pin("到了潼关","tongguan","tang","潼关 · 唐军整备"),
        person("高仙芝赶着修整守具","tongguan","高仙芝","gao","修守具 · 布防"),
        look("看地图",[110.33,34.70,2.23],"两军绕不过去的是关口。北边黄河，南边山地。"),
        {type:"river-feature",cue:"潼关北面是黄河",place:"yellow",river:"Huang",
          bounds:[110.22,34.632,110.45,35.13],tone:"river"},
        focus("去长安的路挤在中间","tongguan","pass","河与山之间，就是潼关","按唐关城地望示意，蓝线为现代河道。","ink"),
        callout("没能马上打进来","这一次兵退而关守住。入夏后的失守是另一场战事。"),
      ],sources:[gaoSource,fengSource,reports,passHistory],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("two-accounts",court,[109.45,34.52,1.06]),
      when:"天宝十四载十二月 · 长安收到监军奏报",area:"潼关 · 渭南 · 长安",
      heading:"关上想说明兵情，朝廷先按监军的奏报下令",
      opening:"分开看封常清的陈情、监军边令诚的奏报、玄宗发回的诏令。",
      sites:["tongguan","weinan","changan"],
      storyStrip:{kind:"record",title:"从潼关到长安的几道文书",topFirst:true,
        steps:[item("封常清陈情","letter","feng"),item("边令诚奏报","book","bian"),item("玄宗下敕","tablet")]},
      spoken:[
        say("封常清兵败后，三次派人上表，想让皇帝知道敌军并不好打。自己又想入京陈说。走到渭南，收到削掉官爵的命令，只得折回高仙芝军中。","context"),
        say("边令诚是朝廷派来监军的宦官。他向玄宗报告，指封常清动摇军心，高仙芝弃地退兵，还说高仙芝扣了士兵的粮和赏赐。粮赐一条，是边令诚的指控。"),
        say("玄宗听后大怒，派边令诚带敕令去潼关，要在军中处死这两个人。","resolution"),
      ],
      actions:[
        pin("三次派人上表","tongguan","tang","潼关 · 封常清陈情"),
        strip("三次派人上表",0,"史书记封常清三次遣使陈说敌势。"),
        branch("三次派人上表",["tongguan","changan"],"向西 · 败况上表","走到渭南"),
        pin("走到渭南","weinan","tang","渭南 · 奉敕折回"),
        travel("只得折回高仙芝军中",["weinan","tongguan"],"向东 · 奉敕折返","tang-retreat","rider","边令诚是朝廷派来"),
        pin("他向玄宗报告","changan","tang","长安 · 监军奏报"),
        strip("他向玄宗报告",1,"动摇军心、弃地和扣粮是奏报中的三项说法。"),
        person("边令诚是朝廷派来","changan","边令诚","bian","朝廷监军","玄宗听后大怒"),
        strip("玄宗听后大怒",2,"朝廷下令在潼关军中行刑。"),
        person("玄宗听后大怒","changan","唐玄宗","emperor","下令在军中行刑","带敕令去潼关"),
        travel("带敕令去潼关",["changan","tongguan"],"向东 · 敕令送往潼关","dispatch","letter"),
      ],sources:[reports,fengSource,gaoSource],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("last-memorial",pass,[110.31,34.65,1.32]),
      when:"天宝十四载十二月 · 约公元756年初",area:"潼关 · 驿站确址未详",
      heading:"封常清托付遗表，高仙芝说退兵可以问罪",
      opening:"留在潼关这一处，依次看遗表、高仙芝答辩、士卒申冤。",
      caption:"潼关古城区域 · 行刑的驿站确址未详",
      sites:["tongguan"],quote,
      spoken:[
        say("边令诚到潼关，先向封常清宣读敕令。封常清临死前，把自己的遗表交给他，请他带给玄宗。表里留下了这样一句话。","context"),
        say(quote.text,"quote"),
        say("随后轮到高仙芝。他认下从陕郡退兵，愿意为此担责，却说克扣粮赐是诬告。《旧唐书》和《资治通鉴》都写在场士卒喊冤。高仙芝也被处死。我们只能从史传读到这一声，不能凭它把粮册上的事判个明白。","resolution"),
      ],
      actions:[
        pin("边令诚到潼关","tongguan","tang","潼关 · 两将同日受刑"),
        person("先向封常清宣读敕令","tongguan","封常清","feng","托付遗表","表里留下了"),
        focus("把自己的遗表交给他","tongguan","letter","封常清的遗表","递给监军，仍请玄宗重看这支敌军。","ink"),
        {type:"focus-clear",cue:"表里留下了"},
        original(quote,"随后轮到高仙芝"),
        person("随后轮到高仙芝","tongguan","高仙芝","gao","承认退兵 · 否认扣粮","在场士卒喊冤"),
        focus("在场士卒喊冤","tongguan","person","士卒喊冤","史传所记军士反应，粮赐账册未见于所引文献。","ink"),
      ],sources:[memorial,fengSource,gaoSource,reports,passHistory],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("new-command",pass,[110.32,34.68,1.16]),
      when:"756年 · 李承光暂领，哥舒翰续守，随后出关",area:"潼关 · 灵宝 · 陕郡",
      heading:"李承光先领旧部，哥舒翰继续守潼关",
      opening:"先看关内的接替。到夏天才出现从潼关向灵宝的出关箭头。",
      sites:["tongguan","lingbao","shanzhou"],factions:[tang,yan],
      spoken:[
        say("两将死后，关上的兵并没有散尽。《资治通鉴》记将军李承光先暂领他们。随后玄宗任命哥舒翰守潼关，西北赶来的军队和高仙芝的旧部一起守关。","memory"),
        say("到夏天，哥舒翰建议据险继续守，朝廷催他出战。他从潼关向东，在灵宝一带遇上安禄山的部将崔乾祐，官军溃败，许多士卒死伤或走散。哥舒翰被部下火拔归仁交给叛军，潼关也失守了。","resolution"),
      ],
      actions:[
        pin("关上的兵并没有散尽","tongguan","tang","潼关 · 唐军仍守"),
        person("李承光先暂领他们","tongguan","李承光","li","暂时统领旧部","玄宗任命哥舒翰"),
        person("玄宗任命哥舒翰","tongguan","哥舒翰","geshu","与各部续守","他从潼关向东"),
        focus("和高仙芝的旧部一起守关","tongguan","fort","高仙芝旧部仍在关上","与河西、陇右、朔方等新到的兵合守。","ink"),
        {type:"focus-clear",cue:"朝廷催他出战"},
        travel("他从潼关向东",["tongguan","lingbao"],"向东 · 哥舒翰出关至灵宝","tang-move","column","官军溃败"),
        pin("在灵宝一带遇上","lingbao","rebels","灵宝西原一带 · 官军败"),
        person("安禄山的部将崔乾祐","lingbao","崔乾祐","cui","在灵宝一带迎战","火拔归仁"),
        person("火拔归仁交给叛军","tongguan","火拔归仁","huoba","将哥舒翰交给叛军","潼关也失守了"),
        pin("潼关也失守了","tongguan","rebels","潼关失守 · 关中东门打开"),
      ],sources:[reports,geSource,fall,passHistory],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("to-mawei",[106.6,32.57,113.03,36.35],[109.64,34.37,1.1]),factions:[tang,yan],
      when:"756年夏 · 潼关既失，玄宗离开长安",area:"潼关 · 长安 · 马嵬",
      heading:"守关的人换了，关失之后，皇帝也要往西走",
      opening:"最后从破关后的长安沿西行方向走到马嵬，接下一篇。",
      sites:["tongguan","changan","mawei"],
      relatedStories:[link("emotion-v4-mawei","玄宗西行至马嵬")],
      spoken:[
        say("潼关一失，长安已经无法安守。玄宗带朝臣和随行军士出城西走，叛军随后进入长安。封常清的遗表后来收入《旧唐书》，把他自己看到的兵情留了下来。","memory"),
        say("沿着玄宗西行的路，下一站是马嵬。到了那里，随行军士会停下来，向皇帝提出自己的要求。","resolution"),
      ],
      actions:[
        pin("潼关一失","tongguan","rebels","潼关 · 已失守"),
        pin("玄宗带朝臣和随行军士","changan","tang","长安 · 玄宗离京"),
        travel("出城西走",["changan","mawei"],"向西 · 玄宗离京至马嵬","tang-retreat","party"),
        pin("叛军随后进入长安","changan","rebels","长安 · 叛军进入"),
        pin("下一站是马嵬","mawei","tang","马嵬 · 下篇地点"),
      ],sources:[fall,fengSource,maweiSite],
    },
  ],{eraLabel:"唐 · 天宝与至德之交",shortLabels:true});
}
