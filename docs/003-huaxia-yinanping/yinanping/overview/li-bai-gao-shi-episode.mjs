import {tangPoetArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const liangSongPoetsId = "emotion-sent-libai-gaoshi";
export const liangSongPoetsTitle = "李白、高适与杜甫 · 梁宋一别";

const oldTour = ["杜甫《遣怀》《昔游》 · 《全唐诗》卷二百二十二", "https://zh.wikisource.org/zh-hans/全唐詩/卷222"];
const dates = ["杨承祖《杜诗用事后人误为史实例》 · 李杜见面及梁宋游系年", "https://www11.ihp.sinica.edu.tw/storage/w2_file/3519QpxNqNt.pdf#page=12"];
const terrace = ["河南省情网 · 古吹台与梁宋旧游", "https://ytsc.rootinhenan.gov.cn/sitesources/ytsc/page_pc/hnly/fjms/articlebdf1a645875d4ed7a002407a5132dec0.html"];
const farewell = ["李白《鲁郡东石门送杜二甫》 · 《全唐诗》卷一百七十六", "https://zh.wikisource.org/zh-hans/全唐詩/卷176#鲁郡东石门送杜二甫"];
const gao = ["《旧唐书》卷一百一十一 · 高适传", "https://zh.wikisource.org/zh-hans/舊唐書/卷111#高适"];
const li = ["《旧唐书》卷一百九十下 · 李白传", "https://zh.wikisource.org/zh-hans/舊唐書/卷190下#李白"];
const du = ["《新唐书》卷二百一 · 杜甫传", "https://zh.wikisource.org/wiki/新唐書/卷201#杜甫"];
const north = ["杜甫《北征》及题注 · 凤翔与鄜州", "https://zh.wikisource.org/wiki/北征"];
const fengxianPoem = ["杜甫《自京赴奉先县咏怀五百字》 · 家人在奉先", "https://zh.wikisource.org/wiki/自京赴奉先縣詠懷五百字"];
const refugees = ["杜甫《彭衙行》 · 记家人避乱及孙宰相助", "https://zh.wikisource.org/wiki/彭衙行"];
const duStudy = ["孙微《杜甫〈北征〉补笺》 · 逃赴凤翔、左拾遗与房琯案", "https://ccj.pku.edu.cn/Article/DownLoad?id=271012071&type=ArticleFile#page=3"];
const prince = ["《旧唐书》卷一百七 · 永王璘自江陵东下", "https://zh.wikisource.org/zh-hans/舊唐書/卷107#永王璘"];
const rebellion = ["《资治通鉴》卷二百一十七 · 范阳举兵、攻陷洛阳", "https://zh.wikisource.org/wiki/資治通鑑/卷217"];
const war = ["《资治通鉴》卷二百一十八 · 潼关失守与灵武即位", "https://zh.wikisource.org/wiki/資治通鑑_(四庫全書本)/卷218"];
const plea = ["李白《为宋中丞自荐表》 · 庐山、永王与彭泽", "https://zh.wikisource.org/zh-hans/為宋中丞自薦表"];
const yelangStudy = ["郭勉愈《新时期李白生平研究综述》 · 夜郎行程的不同推定", "https://www.aisixiang.com/data/92617.html"];
const westPoem = ["高适《人日寄杜二拾遗》", "https://zh.wikisource.org/wiki/人日寄杜二拾遺"];
const westStudy = ["《西华大学学报》 · 高适与杜甫在蜀地的交往", "https://aj.xhu.edu.cn/xhdxxbzskb/cn/article/pdf/preview/10.12189/j.issn.1672-8505.2020.03.003.pdf#page=2"];
const preface = ["李阳冰《唐李翰林草堂集序》 · 当涂受托编集", "https://zh.wikisource.org/zh/唐李翰林草堂集序"];
const film = ["央广网 · 《长安三万里》主创谈高适视角", "https://news.cnr.cn/bwdj/20230810/t20230810_526373654.shtml"];
const atlas = ["中国疆域变迁 · 天宝十四载前的疆域", "../geography/index.html#chapter/late-tang-contraction"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ")[0]});
const places = {
  nara:loc("奈良 · 唐招提寺",[135.784,34.677],atlas,"前篇的终点。开场箭头表示地图回看方向，不是三位诗人的行程。","left"),
  changan:loc("长安 · 今西安一带",[108.94,34.26],li,"李白离开翰林后东游。杜甫后来到京求仕，756年困在叛军占据的长安。","left"),
  luoyang:loc("洛阳 · 唐东都",[112.49,34.64],dates,"通行年谱把李白与杜甫早年相会放在东都一带，会面确址不详。","left"),
  bian:loc("汴州 · 今河南开封",[114.35,34.80],terrace,"梁宋旧游中的‘梁’常指汴州一带。图点为区域参照。","left"),
  song:loc("宋州 · 今河南商丘",[115.65,34.40],oldTour,"唐宋州治所在商丘睢阳一带。杜诗中的‘宋中’可据此辨方位。","right"),
  chuitai:loc("吹台 · 今开封传统指认地",[114.37,34.78],terrace,"杜甫《遣怀》写登吹台。今开封古吹台作寻迹点，不标众人当年站立的确址。","left"),
  shanfu:loc("单父 · 今山东单县一带",[116.08,34.79],oldTour,"杜甫《昔游》另记与高、李登单父台。图点标县域，具体日期与各地先后未详。","right"),
  lu:loc("鲁郡 · 今山东兖州、曲阜一带",[116.99,35.65],farewell,"李白题诗记鲁郡东石门送杜甫。以鲁郡区域定位，不复原送别地与来路。","right"),
  fengqiu:loc("封丘 · 今河南封丘一带",[114.42,35.04],gao,"高适曾任汴州封丘尉。县治作约位，离任后所走道路没有完整记录。","right"),
  liangzhou:loc("凉州 · 今甘肃武威",[102.64,37.93],gao,"凉州是河西节度使治所，用来定位河西。高适见哥舒翰的具体地点未详。","left"),
  fanyang:loc("范阳 · 今北京西南部",[116.35,39.89],rebellion,"755年安禄山在范阳起兵，沿河北南下。","right"),
  tongguan:loc("潼关 · 关中东口",[110.29,34.58],war,"756年潼关失守。高适曾随哥舒翰守关。","right"),
  lingwu:loc("灵武 · 今宁夏灵武一带",[106.33,38.10],war,"756年李亨在灵武即位，是为唐肃宗。图上不以此为杜甫实际到达点。","left"),
  liangdang:loc("河池郡 · 今甘肃徽县一带",[106.09,33.77],gao,"高适传记他经骆谷赴玄宗行在，在河池郡谒见玄宗。郡治区域约示。","left"),
  luogu:loc("骆谷 · 秦岭骆谷道约位",[108.14,33.98],gao,"传记记潼关失守后高适经骆谷西行。此点说明秦岭通道，不复原古道路。","right"),
  jiangling:loc("江陵 · 今湖北荆州一带",[112.19,30.35],prince,"永王李璘领军到江陵，后不听归蜀之命，领舟师顺流向东。","left"),
  bendDongting:loc("洞庭湖口 · 长江水道示意点",[113.12,29.48],prince,"只用于描出长江的大致走向。"),
  bendJiangxia:loc("江夏一带 · 长江水道示意点",[114.28,30.56],prince,"只用于描出长江的大致走向。"),
  bendHuangshi:loc("江东一带 · 长江水道示意点",[115.04,30.22],prince,"只用于描出长江的大致走向。"),
  yangzhou:loc("扬州 · 今江苏扬州",[119.42,32.40],gao,"高适受唐肃宗任命为扬州大都督府长史、淮南节度使。图点表示职任，不标实际会战地点。","right"),
  anzhou:loc("安州 · 今湖北安陆一带",[113.68,31.26],gao,"高适传记他与来瑱会于安州。准备渡江时，永王一方已败，没有画高适与李白交锋。","right"),
  xunyang:loc("浔阳 · 今江西九江",[116.00,29.71],li,"李白在永王案中曾系浔阳，获释、再入狱及流放的具体时序记载有歧异。","right"),
  lushan:loc("庐山 · 今江西九江南部",[115.99,29.56],plea,"安史乱起后，李白在庐山一带避乱，被招入永王幕府；与永王接触的确址不明。","left"),
  pengze:loc("彭泽 · 今江西彭泽一带",[116.55,29.89],plea,"李白所写自荐表提到中途离开永王，退到彭泽。图点为地望，不作路线证明。","right"),
  yelang:loc("夜郎 · 黔北地望约示",[107.27,28.54],yelangStudy,"唐代夜郎县的相关地望及李白是否实至存在争议。这里只标判决的去向。","left"),
  fengxian:loc("奉先 · 今陕西蒲城一带",[109.59,34.955],fengxianPoem,"杜甫诗写他曾从京城到奉先看家人。图标县域。","right"),
  fuzhou:loc("鄜州 · 今陕西富县一带",[109.38,35.99],north,"杜甫将家人安置在鄜州，诗作记战中归探家人的境况。图点以今富县定位。","right"),
  fengxiang:loc("凤翔 · 今陕西宝鸡凤翔",[107.39,34.52],duStudy,"757年杜甫自长安逃出，在肃宗驻跸的凤翔任左拾遗。旧、新唐书及诗、告身的记述有差异。","left"),
  chengdu:loc("成都 · 浣花溪草堂一带",[104.029,30.661],westStudy,"杜甫入蜀后住在成都西郊。高适后来在蜀地任职，有诗寄草堂。","right"),
  shuzhou:loc("蜀州 · 今四川崇州一带",[103.67,30.63],westStudy,"高适后来在蜀州等地任职。标地望便于对读他与杜甫的唱和。","left"),
  dangtu:loc("当涂 · 今安徽马鞍山当涂",[118.49,31.56],preface,"李阳冰任当涂令。李白客居病重时托付遗稿，图标县域。","right"),
};

const tang = {id:"tang",name:"唐",color:"#865138"};
const yan = {id:"yan",name:"燕 · 已占城池",color:"#964632"};
const yong = {id:"yong",name:"永王所部 · 唐宗室",color:"#714577"};
const poets = [
  {id:"li",name:"李白",color:"#1f6c70"},{id:"du",name:"杜甫",color:"#355582"},{id:"gao",name:"高适",color:"#925329"},
];
const broad = [100.6,26.1,124.8,42.7];
const liangSong = [108.3,30.8,121.65,39.45];
const yangtze = [104.9,25.8,122.5,35.3];
const guanzhong = [104.2,29.4,114.4,39.45];
const shu = [101.8,29.0,108.0,34.9];
const baseContext = {
  replaceTerritories:true,territories:{},principal:"tang",region:[102,26.9,121.4,40],
  locatorOverview:"梁宋 · 关中 · 河西 · 长江",
  references:[{place:"tang",name:"唐",coords:[111.1,31.45],shape:{id:"Tang Dynasty",year:754},color:"#ae7853"}],
};
const frame = {
  map:"tang-before-rebellion",mapLayout:"li-bai-gao-shi",physical_map:true,
  contextMap:baseContext,initialTerritories:["tang"],factions:[tang],
  characterArt:tangPoetArt,prioritizeCityLabels:true,
  caption:"754年唐疆域概形 · 事件年份见本幕",
};
const warFrame = {...frame,
  contextMap:{...baseContext,references:[{...baseContext.references[0],color:"#a89773"}]},
  factions:[tang,yan],caption:"战前疆域作参照 · 战时控制按城池标示",
};
const camera = (id,bounds,start) => ({id:liangSongPoetsId+"-"+id,bounds,start});
const pin = (cue,place,owner,label) => ({type:"city-control",cue,place,owner,label});
const move = (cue,path,label,tone,traveler,options={}) =>
  ({...arrow(cue,path,label,tone,traveler,options.until),compact:true,priorityLabel:true,travelMs:options.duration ?? 3400,
    ...(traveler==="boat" && {travelerCount:1,water:true}),
    ...(options.directionOnly && {type:"bearing"})});
const look = (cue,view,guidance) => ({...callout(cue,guidance),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const item = (name,symbol,role) => ({name,symbol,role});
const clear = cue => ({type:"focus-clear",cue});
const poet = (cue,place,name,role,detail,until) => ({...character(cue,place,name,role,detail,until),slot:role});

export function liangSongPoetsEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("from-nara",[104.6,26.45,141.2,40.55],[124.5,34.3,1.0]),
      when:"约744年前后 · 唐玄宗天宝初",area:"奈良 → 洛阳 · 汴州 · 宋州",
      heading:"从奈良向西，回到三位诗人会面的梁宋",
      opening:"镜头从鉴真停留的奈良回到中原，箭头只表示转场方向。",
      sites:["nara","luoyang","bian","song"],factions:[tang,{id:"japan",name:"日本 · 奈良",color:"#355b6c"}],
      contextMap:{...baseContext,references:[...baseContext.references,
        {place:"japan",name:"日本",coords:[133.35,35.5],shape:{id:"Nara Japan",year:754,neighbor:true},color:"#6998a0"}]},
      initialTerritories:["tang","japan"],
      spoken:[
        say("从鉴真晚年所在的奈良向西看。这次只是把镜头拉回中原，时间拨回唐玄宗天宝初年，安史之乱还没有开始。","context"),
        say("沿着黄河中下游认三座城。往西是东都洛阳，往东到汴州，今天的开封，再往东是宋州，今天的商丘。梁宋就是汴州、宋州及周边一带，这时都在唐朝。"),
        say("高适曾经在梁宋住过。李白离开长安后东游，杜甫也在这一带走访。后来想知道他们怎么走到一起，要听杜甫亲自留下的诗。","resolution"),
      ],
      actions:[
        pin("晚年所在的奈良","nara","japan","奈良 · 上篇末站"),
        move("只是把镜头拉回中原",["nara","bian"],"向西 · 镜头回中原","geography",null,{directionOnly:true,until:"沿着黄河中下游"}),
        look("沿着黄河中下游",[115.12,34.82,1.59],"把奈良留在上篇，开始辨洛阳、汴州和宋州。"),
        pin("东都洛阳","luoyang","tang","洛阳 · 唐东都"),
        pin("往东到汴州","bian","tang","汴州 · 今开封"),
        pin("再往东是宋州","song","tang","宋州 · 今商丘"),
      ],sources:[atlas,dates,oldTour,gao,li],
    },
    {
      ...frame,phase:"context",regionalCamera:camera("friends",liangSong,[114.31,35.02,1.23]),
      when:"约744年前后 · 梁宋旧游",area:"洛阳 · 吹台 · 宋州 · 单父",
      heading:"杜甫诗里，一起喝酒、登高的是高适和李白",
      opening:"先标洛阳和梁宋。吹台与单父是诗里辨得到的地方，游览先后留白。",
      sites:["luoyang","chuitai","song","shanfu"],quote,
      spoken:[
        say("天宝初年，李白曾在长安供奉翰林，后来离开朝廷。通常的年谱把他与杜甫的相见放在洛阳一带。高适过去长期客居梁宋，这也成了三人同游的地方。","context"),
        say("杜甫多年后写《遣怀》，还记得同游、论交和登吹台。他写道。"),
        say(quote.text,"quote"),
        say("他在《昔游》里又记三人登单父台，单父在今天山东单县一带。有的年谱系在七百四十四年，有的主张还要晚一年。两首诗给了地点，没给那趟路的清单。","resolution"),
      ],
      actions:[
        pin("相见放在洛阳一带","luoyang","tang","洛阳 · 相见按年谱约示"),
        poet("相见放在洛阳一带","luoyang","李白","li-bai","离京东游","高适过去长期客居梁宋"),
        poet("相见放在洛阳一带","luoyang","杜甫","du-fu","由杜诗记旧游","高适过去长期客居梁宋"),
        poet("高适过去长期客居梁宋","song","高适","gao-shi","客居梁宋","他写道"),
        pin("和登吹台","chuitai","tang","吹台 · 杜甫诗中旧游"),
        original(quote,"他在《昔游》里又记"),
        pin("三人登单父台","shanfu","tang","单父 · 今山东单县"),
        callout("没给那趟路的清单","地点见于杜诗，游览次序、古台确址和具体年份保留疑问。"),
      ],sources:[oldTour,dates,terrace,gao,preface],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("different-roads",broad,[110.72,35.2,1.03]),
      when:"天宝中期 · 齐鲁送别，三人各自赴远方",area:"鲁郡 · 江淮 · 长安 · 封丘 · 河西",
      heading:"同游之后，李白继续往东南，杜甫去长安，高适到了河西",
      opening:"三色箭头分别跟着三人，连接有记录的去向。",
      sites:["lu","lushan","changan","fengqiu","liangzhou"],factions:[tang,...poets],
      spoken:[
        say("后来，李白在鲁郡东石门送别杜甫。题里有鲁郡，诗里有泗水，那是在今天兖州、曲阜一带。李白后来仍四处游历，乱起后到过长江边的庐山。","context"),
        say("杜甫后来到了长安求仕，留下好多年的京城生活。高适走的是另一路。宋州刺史张九皋举荐他，他做过封丘尉，又辞去职务，往西北到了河西，做哥舒翰的幕僚。"),
        say("地图只连这些相隔数年的去向。多年后，战事又让三条路改了方向。","resolution"),
      ],
      actions:[
        pin("鲁郡东石门送别杜甫","lu","li","鲁郡 · 李白送杜甫"),
        poet("鲁郡东石门送别杜甫","lu","李白","li-bai","写诗送别杜甫","乱起后到过"),
        move("乱起后到过长江边的庐山",["lu","lushan"],"向南 · 李白后来到庐山","poet-li",null,{directionOnly:true}),
        pin("长江边的庐山","lushan","li","庐山 · 李白后来避乱"),
        move("杜甫后来到了长安求仕",["lu","changan"],"向西 · 杜甫去长安","poet-du","party"),
        pin("杜甫后来到了长安求仕","changan","du","长安 · 杜甫求仕"),
        poet("杜甫后来到了长安求仕","changan","杜甫","du-fu","多年在长安","宋州刺史"),
        pin("他做过封丘尉","fengqiu","gao","封丘 · 高适任县尉"),
        move("往西北到了河西",["fengqiu","liangzhou"],"向西北 · 高适入河西","poet-gao","rider"),
        pin("做哥舒翰的幕僚","liangzhou","gao","河西 · 哥舒翰的幕府"),
        poet("做哥舒翰的幕僚","liangzhou","高适","gao-shi","到河西掌书记"),
      ],sources:[farewell,dates,gao,du,plea],
    },
    {
      ...warFrame,phase:"action",regionalCamera:camera("three-powers",broad,[112.31,35.46,1.0]),
      when:"755—756年 · 洛阳、长安失守，永王镇江陵",area:"范阳 · 洛阳 · 长安 · 灵武 · 江陵",
      heading:"叛军打进两京，同属唐朝的人也有了分歧",
      opening:"朱色标安禄山的燕，紫色标唐宗室永王所部，只标有记载的城池。",
      sites:["fanyang","luoyang","tongguan","changan","lingwu","jiangling"],factions:[tang,yan,yong],
      spoken:[
        say("七百五十五年冬，安禄山从范阳南下。洛阳失守，他在那里称帝，国号燕。随后潼关失守，叛军进了长安。玄宗离开京师，往蜀地去。","context"),
        say("太子李亨来到灵武，在那里即位，是为唐肃宗。玄宗曾命另一个儿子永王李璘领兵、镇守江陵。到这个时候，北面是唐廷和燕军交战，南面的江陵，又有永王自己的军队。"),
        say("肃宗命永王回蜀，永王没有服从，领兵沿长江向东。李白和高适，就在这场宗室内的冲突里走上了不同的路。","resolution"),
      ],
      actions:[
        pin("从范阳南下","fanyang","yan","范阳 · 安禄山发兵"),
        move("从范阳南下",["fanyang","luoyang"],"向南 · 叛军趋东都","army","column",{until:"随后潼关失守"}),
        pin("国号燕","luoyang","yan","洛阳失守 · 安禄山称帝"),
        pin("随后潼关失守","tongguan","yan","潼关失守 · 关中门户打开"),
        move("叛军进了长安",["tongguan","changan"],"向西 · 叛军入长安","army","column"),
        pin("叛军进了长安","changan","yan","长安 · 叛军占据"),
        pin("太子李亨来到灵武","lingwu","tang","灵武 · 李亨即位"),
        pin("镇守江陵","jiangling","yong","江陵 · 永王领兵"),
        callout("永王没有服从","江陵所部仍出自唐廷原有任命。永王抗命东下，是另一层冲突。"),
      ],sources:[rebellion,war,prince,gao,atlas],
    },
    {
      ...warFrame,phase:"action",regionalCamera:camera("gao-appeal",broad,[107.8,34.30,1.30]),
      when:"756—757年 · 高适随军、反对分镇",area:"潼关 · 骆谷 · 河池郡 · 安州 · 淮南",
      heading:"高适从潼关败军中脱身，后来奉命往淮南去",
      opening:"先看高适守潼关和谒见玄宗，再看他向肃宗议兵及实际到达的安州。",
      sites:["tongguan","luogu","liangdang","anzhou","yangzhou"],factions:[tang,poets[2],yong],
      spoken:[
        say("高适先跟随哥舒翰守潼关。关破以后，他经骆谷去追玄宗，在河池郡见了皇帝。这是今天甘肃徽县一带。他讲了官军管理失当，以及士卒在关前吃不饱。","context"),
        say("玄宗安排诸王各自领兵时，他进谏反对。后来肃宗任他为淮南节度使，派他和来瑱会兵。史书写他在安州准备渡江时，永王已经败了。"),
        say("扬州是他所受任命的治所。史书没写他与李白在两军阵前见面。","resolution"),
      ],
      actions:[
        pin("跟随哥舒翰守潼关","tongguan","gao","潼关 · 高适从军守关"),
        poet("跟随哥舒翰守潼关","tongguan","高适","gao-shi","佐哥舒翰守关","在河池郡见了皇帝"),
        move("经骆谷去追玄宗",["tongguan","luogu","liangdang"],"向西南 · 高适经骆谷","poet-gao","rider"),
        pin("在河池郡见了皇帝","liangdang","tang","河池郡 · 高适见玄宗"),
        poet("在河池郡见了皇帝","liangdang","高适","gao-shi","陈说潼关败因","后来肃宗任他"),
        look("后来肃宗任他",[114.45,32.55,1.10],"从关中转到安州与淮南，区别会兵与授官。"),
        pin("派他和来瑱会兵","anzhou","gao","安州 · 会兵待渡"),
        pin("扬州是他所受任命","yangzhou","gao","扬州 · 淮南任命所系"),
      ],sources:[gao,war,prince],
    },
    {
      ...warFrame,phase:"action",regionalCamera:camera("li-on-the-yangtze",yangtze,[113.84,30.04,1.11]),
      when:"756—757年 · 李白入永王幕，败后获罪",area:"江陵 · 庐山 · 浔阳 · 彭泽 · 黔北",
      heading:"李白在庐山避乱，却被卷进永王案",
      opening:"紫线表示永王的舟师，青色标李白相关地，夜郎只画判决去向。",
      sites:["jiangling","lushan","xunyang","pengze","yelang"],factions:[tang,yong,poets[0]],
      storyStrip:{kind:"record",title:"传记和李白的文书分别怎么说",topFirst:true,steps:[
        item("入永王幕","book","史书记任职"),item("中途离开","letter","李白自述"),item("长流夜郎","tablet","是否到达有争议"),
      ]},
      spoken:[
        say("那时李白在庐山一带避乱。永王的船队从江陵顺江东下，史传写李白被召入幕。他有《永王东巡歌》传下来，自己的另一份文书则说，他是被迫随行，之后退到彭泽。两种材料留下的说法要分开看。","context"),
        say("永王败后，李白受牵连，在浔阳被拘，又被判长流夜郎。夜郎是被判流放的去向，他究竟走到了哪里、在什么地方得到赦书，历来有不同考证。"),
        say("能确认的是，他后来遇赦，晚年仍回到长江下游。现存传记没记高适当面拒绝营救的场面。","resolution"),
      ],
      actions:[
        pin("在庐山一带避乱","lushan","li","庐山 · 李白避乱"),
        poet("在庐山一带避乱","lushan","李白","li-bai","乱中客居庐山","之后退到彭泽"),
        pin("永王的船队从江陵","jiangling","yong","江陵 · 永王舟师出发"),
        move("从江陵顺江东下",["jiangling","bendDongting","bendJiangxia","bendHuangshi","xunyang"],"向东 · 永王舟师沿江", "poet-yong","boat",{until:"永王败后"}),
        strip("史传写李白被召入幕",0,"史传记李白入幕，传世诗中也有《永王东巡歌》。"),
        pin("之后退到彭泽","pengze","li","彭泽 · 李白文书自述"),
        strip("之后退到彭泽",1,"李白在《为宋中丞自荐表》中自述受迫，随后离开。"),
        pin("在浔阳被拘","xunyang","li","浔阳 · 李白曾被拘"),
        move("被判长流夜郎",["xunyang","yelang"],"向西南 · 判流去向","poet-li",null,{directionOnly:true}),
        pin("夜郎是被判流放的去向","yelang","li","夜郎 · 判决去向约位"),
        strip("历来有不同考证",2,"史书记流夜郎后遇赦。是否抵达夜郎、遇赦地点有不同说法。"),
      ],sources:[li,prince,plea,yelangStudy,["李白《永王东巡歌》", "https://zh.wikisource.org/wiki/永王東巡歌"]],
    },
    {
      ...warFrame,phase:"action",regionalCamera:camera("du-and-family",guanzhong,[108.28,35.24,1.16]),
      when:"756—757年 · 杜甫安家、被拘、赴凤翔",area:"奉先 · 鄜州 · 长安 · 凤翔",
      heading:"杜甫安置家人，自己又逃出长安去见肃宗",
      opening:"虚线区分安顿家人、被带到长安与后来西逃凤翔的不同阶段。",
      sites:["fengxian","fuzhou","changan","fengxiang"],factions:[tang,yan,poets[1]],
      spoken:[
        say("再看杜甫。战事逼近时，他带家人从奉先一带往北避乱，安置在鄜州，《彭衙行》记得路上故人孙宰腾出住处，还给孩子们吃的。","context"),
        say("杜甫随后要去投奔肃宗，途中落到叛军手里，被带到长安。翌年，他逃出被占的长安，从西面去凤翔，终于见到肃宗，被任为左拾遗，也就是可以向皇帝规谏的官。"),
        say("房琯被罢相时，他上疏为房琯说话，惹来追问。后来他获准由凤翔回鄜州看家人。这一趟北归，写在《北征》里。","resolution"),
      ],
      actions:[
        pin("从奉先一带往北避乱","fengxian","du","奉先 · 杜甫先前的家"),
        move("从奉先一带往北避乱",["fengxian","fuzhou"],"向北 · 杜甫一家避乱","poet-du","family",{until:"途中落到叛军手里"}),
        pin("安置在鄜州","fuzhou","du","鄜州 · 家人安顿地"),
        focus("故人孙宰腾出住处","fuzhou","house","《彭衙行》里留下的孙宰","诗记给家人腾住处与吃的。图标鄜州区域，不画户址。","ink"),
        clear("途中落到叛军手里"),
        move("被带到长安",["fuzhou","changan"],"被带到长安 · 被俘地未详","custody",null,{directionOnly:true,until:"他逃出被占的长安"}),
        pin("被带到长安","changan","yan","长安 · 杜甫困在城中"),
        move("从西面去凤翔",["changan","fengxiang"],"向西 · 逃往凤翔","poet-du","party",{until:"由凤翔回鄜州"}),
        pin("终于见到肃宗","fengxiang","du","凤翔 · 杜甫任左拾遗"),
        poet("被任为左拾遗","fengxiang","杜甫","du-fu","赴凤翔 · 批评朝政","由凤翔回鄜州"),
        move("由凤翔回鄜州",["fengxiang","fuzhou"],"向东北 · 获准归省","poet-du","party"),
        pin("这一趟北归","fuzhou","du","鄜州 · 回去探望家人"),
      ],sources:[du,duStudy,north,refugees,fengxianPoem,war],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("letters",shu,[104.14,30.95,1.0]),
      eraLabel:"唐 · 上元至大历",
      when:"760年代 · 蜀地还有诗寄来",area:"蜀州 · 成都草堂",
      heading:"高适和杜甫后来在蜀地，仍有诗往来",
      opening:"两个点都在成都平原。地图连的是诗的来往方向。",
      sites:["shuzhou","chengdu"],factions:[poets[1],poets[2]],
      spoken:[
        say("后来高适到蜀地任职，杜甫也带家人入蜀，在成都浣花溪边住下来。高适写过一封题为《人日寄杜二拾遗》的诗，寄到草堂，说起故人想家。","memory"),
        say("若干年后，杜甫又读到这首诗，写诗追答。能看见的是两人确有过问候。那时跟他们一起登过吹台的李白，晚年在长江下游的当涂。","resolution"),
      ],
      actions:[
        pin("高适到蜀地任职","shuzhou","gao","蜀州 · 高适任职"),
        pin("在成都浣花溪边","chengdu","du","成都 · 杜甫草堂"),
        poet("高适写过一封","shuzhou","高适","gao-shi","写诗寄草堂","若干年后"),
        move("寄到草堂",["shuzhou","chengdu"],"向东 · 题诗寄草堂","poet-gao","letter"),
        poet("杜甫又读到这首诗","chengdu","杜甫","du-fu","多年后追答旧诗"),
      ],sources:[gao,du,westPoem,westStudy,preface],
    },
    {
      ...frame,phase:"aftermath",map:"today",contextMap:undefined,initialTerritories:undefined,
      regionalCamera:camera("manuscripts",[112.4,29.1,122.04,36.48],[117.10,32.05,1.02]),
      when:"762年及以后 · 当涂旧稿与后世回望",area:"当涂 · 梁宋旧地",
      heading:"李白留下诗稿，杜甫记下他们曾经怎样相聚",
      opening:"今天在当涂寻李白，在开封寻吹台。故事经过依诗和史传，电影作另一个入口。",
      sites:["dangtu","chuitai"],factions:undefined,
      caption:"今图寻迹 · 古台、住处按区域定位",
      relatedStories:[link("city-changshan","常山与睢阳怎样守城"),link("emotion-exp-du-fu","杜甫从长安到成都草堂")],
      spoken:[
        say("七百六十二年，李白在当涂病重。县令李阳冰在文集序里说，李白把没整理完的文稿交给了他，自己从别人手中搜求散落的作品。","memory"),
        say("杜甫晚年仍在诗里追想梁宋那次同游。今天的《长安三万里》用高适回忆来讲这段往事，那些重逢与对话是电影的组织。诗和史书给我们的是确实写下来的相聚、别离和去向。"),
        say("下一篇把时间拨回叛军刚从范阳南下的时候。沿着河北往南，看常山怎样起兵，睢阳又为什么要守。","resolution"),
      ],
      actions:[
        pin("李白在当涂病重","dangtu","li","当涂 · 晚年病重"),
        poet("李白在当涂病重","dangtu","李白","li-bai","晚年托付诗稿","县令李阳冰"),
        poet("县令李阳冰在文集序里说","dangtu","李阳冰","editor","受托整理诗稿","杜甫晚年"),
        focus("交给了他","dangtu","book","《唐李翰林草堂集序》","李阳冰自己记病中受稿，也记中原战乱以后诗作多已散失。","ink"),
        clear("杜甫晚年"),
        pin("追想梁宋那次同游","chuitai","tang","开封吹台 · 旧游记忆"),
        callout("那些重逢与对话","《长安三万里》从高适的回忆切入。片中的对话属于电影演绎。"),
      ],sources:[preface,oldTour,film,terrace],
    },
  ],{eraLabel:"唐 · 天宝至至德",shortLabels:true});
}
