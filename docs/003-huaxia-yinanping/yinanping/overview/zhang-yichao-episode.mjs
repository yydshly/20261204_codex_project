import {tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const zhangYichaoId = "emotion-horizon-zhang-yichao";
export const zhangYichaoTitle = "张议潮与归义军 · 先把消息送出去";

const annals = ["《资治通鉴》卷二四九 · 天德军奏报与沙州建归义军","https://zh.wikisource.org/wiki/資治通鑑/卷249"];
const newTang = ["《新唐书》卷二一六下 · 沙州易手、凉州及入朝","https://www.hanyuguoxue.com/book/xintangshu/216-2"];
const hexiRecord = ["《金塔简史》 · 沙瓜易手、十一州图籍及凉州","https://www.gsdfszw.org.cn/gsdqzl/jqs_102/201905/P020190516397275970534.pdf#page=143"];
const communities = ["《敦煌文书所记丝绸之路的新篇章》 · 安景旻、阎英达等沙州人","https://www.cssn.cn/dkzgxp/zgxp_zgshkx/2021nd8q/202208/t20220822_5479841.shtml"];
const tiandeStudy = ["《巴彦淖尔日报》 · 乌梁素海东岸唐墓和天德军城地望","https://www.bynesrmtzx.cn/content/202410/31/c359776.html"];
const guazhouStudy = ["《甘肃史志》 · 唐代瓜州晋昌城及锁阳城遗址","https://www.gsdfszw.org.cn/gssz_64/gssz2016/201703/P020170328364837140845.pdf#page=79"];
const government = ["《兰州市志》 · 唐代河陇建置变动与控制范围辨析","https://www.gsdfszw.org.cn/gssz_58/dyl_69/lzs_224/dyjjzqhz/201707/P020170705359528515080.pdf#page=101"];
const monk = ["《大中五年敦煌高僧悟真的奉使入奏及其对长安佛寺的巡礼》","https://www.shanxifojiao.com.cn/?a=index&aid=533&c=View&m=home"];
const mural = ["敦煌研究院 · 莫高窟第156窟、南北壁出行图","https://www.dha.ac.cn/info/1425/3631.htm"];
const inscription = ["《敦煌学》第三十四期 · 第156窟两幅出行图榜题","https://nhuwebfile.nhu.edu.tw/UploadedFiles/2023/4/2bf08566-6c86-458f-8096-95d321886468.pdf#page=10"];
const successor = ["敦煌研究院 · 莫高窟第94窟的张议谭、张淮深题记","https://www.dha.ac.cn/info/1425/3623.htm"];
const cave17 = ["敦煌研究院 · 莫高窟第17窟与洪辩影堂","https://www.dha.ac.cn/info/1425/3608.htm"];
const families = ["《玉海》卷一七〇 · 河陇老幼在延喜门见唐宣宗","https://www.shidianguji.com/book/SK1978/chapter/1l96ld4so22b6"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  liuzhou:loc("柳州 · 上一篇的结尾",[109.41,24.32],["柳州博物馆 · 柳侯祠","https://www.lzbwg.org.cn/home/index/dynamicdetail.html?id=34"],"从岭南转场到河西，无两地之间的故事行程。","left"),
  shazhou:loc("沙州 · 今甘肃敦煌一带",[94.66,40.14],hexiRecord,"河西走廊西端的绿洲州城。此处取敦煌地望，旧城不作精确复原。","left"),
  guazhou:loc("瓜州 · 唐晋昌城，今锁阳城一带",[96.21,40.25],guazhouStudy,"取锁阳城遗址方面的地望，区别于现代瓜州县城。","right"),
  suzhou:loc("肃州 · 今甘肃酒泉",[98.49,39.73],hexiRecord,"河西走廊的州城之一，列入十一州图籍。","left"),
  ganzhou:loc("甘州 · 今甘肃张掖",[100.45,38.93],hexiRecord,"图籍所列州城之一，位于走廊中部。","right"),
  liangzhou:loc("凉州 · 今甘肃武威",[102.64,37.93],newTang,"归义军于861年取得。与851年呈献的十一州分开显示。","right"),
  lanzhou:loc("兰州 · 今甘肃兰州一带",[103.83,36.06],government,"列入图籍。州名在图籍上，不等于长安或沙州当时已稳定管辖。","right"),
  tiande:loc("天德军 · 河套乌梁素海一带",[108.83,40.90],tiandeStudy,"参考唐天德军迁治及遗址研究标区域约位。史书在此记信使到达和防御使报信。","right"),
  changan:loc("长安 · 唐都，今陕西西安",[108.94,34.26],annals,"唐宣宗收到沙州来报与图籍的地方。","right"),
  yizhou:loc("伊州 · 今新疆哈密一带",[93.51,42.82],hexiRecord,"列入851年图籍。这里按唐伊州地望标点。","right"),
  xizhou:loc("西州 · 今新疆吐鲁番高昌一带",[89.53,42.85],newTang,"列入851年图籍。史书又载866年北庭回鹘取得西州，可见控制随时间变化。","left"),
  shanzhou:loc("鄯州 · 今青海海东乐都一带",[102.40,36.49],hexiRecord,"列入851年图籍。点位按唐鄯州地望标示。","left"),
  hezhou:loc("河州 · 今甘肃临夏一带",[103.21,35.60],newTang,"列入851年图籍。州城归属及地方势力此后仍有变化。","left"),
  minzhou:loc("岷州 · 今甘肃岷县一带",[104.04,34.44],hexiRecord,"列入851年图籍。点位按唐岷州地望标示。","left"),
  kuozhou:loc("廓州 · 今青海化隆一带",[102.22,36.09],hexiRecord,"列入851年图籍。点位只标化隆一带。","left"),
  mogao:loc("莫高窟 · 敦煌城东南",[94.803,40.042],mural,"第156窟南、北壁的两幅出行图与第17窟洪辩影堂均位于此。","right"),
  hehuang:loc("河陇 · 河湟、陇右一带",[104.2,36.12],families,"下一篇由849年从河陇到长安的老幼讲起，只示大致区域。","left"),
};

const west = [88.0,34.1,106.8,45.0];
const corridor = [91.7,34.0,112.8,43.9];
const court = [92.2,31.3,113.8,44.6];
const register = [87.0,32.7,111.9,44.8];
const caves = [93.90,39.70,95.47,40.62];
const fromSouth = [91.0,21.5,119.0,44.3];
const reference = {
  replaceTerritories:true,territories:{},principal:"tang",region:corridor,locatorOverview:"河西走廊 · 河套 · 关中",
  references:[
    {place:"tang",name:"唐",coords:[109.0,35.2],shape:{id:"Tang Dynasty",year:800},color:"#b9a077"},
    {place:"tibet",name:"吐蕃",coords:[96.55,35.25],shape:{id:"Tibetan Empire",year:800},color:"#8475a2"},
    {place:"uyghur",name:"回鹘",coords:[101.2,46.6],shape:{id:"Uyghur Khaganate",year:800},color:"#748b9a"},
  ],
};
const factions = [
  {id:"tibet",name:"吐蕃",color:"#645280"},{id:"guiyi",name:"沙州、归义军",color:"#2b6658"},
  {id:"tang",name:"唐廷、军镇",color:"#925037"},
];
const base = {
  map:"tang-retreat",mapLayout:"guiyi-crossing",physical_map:true,caseContext:"河西重新通报长安",
  characterArt:tangCharacterArt,prioritizeCityLabels:true,contextMap:reference,initialTerritories:["tang","tibet","uyghur"],
  factions,caption:"800年例 · 此后州城易手随旁白标出",
};
const later = {...base,
  contextMap:{...reference,references:[{...reference.references[0],color:"#ad997b"}]},initialTerritories:["tang"],
  caption:"唐本部以800年例参照 · 河西按州城标示",
};
const camera = (part,bounds,start) => ({id:zhangYichaoId+"-"+part,bounds,start});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:name});
const travel = (cue,path,label,tone,traveler,until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4400});
const look = (cue,view,tip) => ({...callout(cue,tip),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const step = (name,symbol) => ({name,symbol});
const names = (cue,ids) => ids.map(id=>pin(cue,id,"register",places[id].mapName));
const next = "emotion-fl-hehuang-elders";
const quote = {text:"河西节度使检校司空兼御史大夫张议潮统军",by:"莫高窟第156窟《张议潮统军出行图》榜题节录"};

export function zhangYichaoEpisode() {
  return episode(places,[
    {
      ...base,phase:"opening",regionalCamera:camera("from-lingnan",fromSouth,[105.4,34.5,1.03]),
      when:"八世纪后期至九世纪中叶 · 从柳州到河西",area:"长安 · 凉州 · 河西走廊 · 沙州",
      heading:"从长安往西，为什么到沙州的路不再由唐军守着",
      opening:"地图先回到安史之乱后的年例，认河西的位置，再看八四八年沙州发生的变化。",
      sites:["changan","liangzhou","ganzhou","shazhou"],
      spoken:[
        say("上篇留在柳州。这一篇把地图往西北拉，回到讲过的河西走廊。从唐都长安往西，经过凉州、甘州，就到走廊西端的沙州，也就是今天甘肃敦煌一带。","context"),
        say("再认一认底图。安史之乱后，吐蕃先后占据走廊里的多处军镇，沙州也被吐蕃接管。北边的大色块是旧年例里的回鹘汗国。到了九世纪中叶，回鹘汗国已经瓦解，吐蕃内部也在争战，沙州人等到了起事的机会。","context"),
      ],
      actions:[
        pin(null,"liuzhou","tang","柳州 · 上一篇"),
        pin("从唐都长安往西","changan","tang","长安 · 唐都"),
        look("从唐都长安往西",[103.2,38.1,1.25],"由长安朝西北看祁连山北侧的走廊。"),
        pin("经过凉州","liangzhou","tibet","凉州"),
        pin("甘州","ganzhou","tibet","甘州"),
        pin("走廊西端的沙州","shazhou","tibet","沙州 · 今敦煌"),
        travel("走廊西端的沙州",["changan","liangzhou","ganzhou","shazhou"],"向西北 · 旧河西通道","mawei-south",null,"再认一认底图"),
        {type:"territory-context",cue:"吐蕃内部也在争战",places:["tang","tibet"]},
      ],sources:[newTang,annals,hexiRecord],
    },
    {
      ...base,phase:"action",initialTerritories:["tang","tibet"],regionalCamera:camera("shazhou-rises",west,[95.2,40.18,1.47]),
      when:"848年 · 沙州起事",area:"沙州 → 瓜州",
      heading:"起事从沙州城门开始，周围有谁响应",
      opening:"看沙州由吐蕃守将转到当地人手里，再看瓜州。旧底色提供起事前的背景。",
      caption:"古城按地望标示 · 易手只标到具体州城",
      sites:["shazhou","guazhou"],
      spoken:[
        say("八四八年，沙州人张议潮联络了当地人。敦煌文书记下了粟特人安景旻，也有地方部落的领头人阎英达。僧人洪辩也曾相助。大伙的出身不同，这一次一起做了一件事。","context"),
        say("《新唐书》记，众人在沙州城门外起事，吐蕃守将离开，张议潮接管州城。后来他们又取得东面的瓜州。瓜州拿下来，沙州多了一个向东的据点，但往长安去，还隔着好几座州城。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","tibet","沙州 · 吐蕃守将"),
        person("沙州人张议潮","shazhou","张议潮","general","沙州起事","安景旻"),
        person("粟特人安景旻","shazhou","安景旻","official","联合起事","阎英达"),
        person("领头人阎英达","shazhou","阎英达","soldier","部落使","僧人洪辩"),
        focus("僧人洪辩","shazhou","book","洪辩 · 敦煌僧人","曾参与协助，莫高窟第17窟曾为其影堂。"),
        {type:"focus-clear",cue:"《新唐书》记"},
        pin("张议潮接管州城","shazhou","guiyi","沙州 · 当地人接管"),
        person("张议潮接管州城","shazhou","张议潮","general","接管沙州"),
        travel("取得东面的瓜州",["shazhou","guazhou"],"向东 · 沙州到瓜州","envoy","column"),
        pin("取得东面的瓜州","guazhou","guiyi","瓜州 · 今锁阳城一带"),
      ],sources:[newTang,communities,hexiRecord,cave17,guazhouStudy],
    },
    {
      ...later,phase:"action",regionalCamera:camera("to-tiande",corridor,[104.35,38.4,.88]),
      when:"851年初 · 天德军接到沙州来使",area:"沙州 ↗ 天德军 ↓ 长安",
      heading:"从沙州往东北，朝廷先从天德军得到消息",
      opening:"青色虚线示沙州来使的走向，赭色虚线示天德军转报长安。",
      caption:"来使与奏报分开 · 岔路、驿程未详",
      sites:["shazhou","liangzhou","tiande","changan"],
      spoken:[
        say("向东直走，要经过仍在吐蕃手里的凉州。沙州派出去报信的人，从东北方向绕到了天德军。它是唐朝在黄河河套一带的边镇，约在今天内蒙古乌梁素海附近。","context"),
        say("八五一年初，天德军向长安上报，说沙州的使者到了。《新唐书》还记了上报的防御使，叫李丕。唐宣宗得到消息，先授张议潮为沙州防御使。使者走过的细路和每个人的结局，现有记录说不全。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","沙州 · 派人报信"),
        pin("仍在吐蕃手里的凉州","liangzhou","tibet","凉州 · 仍由吐蕃控制"),
        travel("从东北方向绕到",["shazhou","tiande"],"向东北 · 来使绕到天德军","envoy","rider"),
        pin("约在今天内蒙古","tiande","tang","天德军 · 河套约位"),
        travel("天德军向长安上报",["tiande","changan"],"向南 · 奏报入长安","mawei-south","letter"),
        pin("向长安上报","changan","tang","长安 · 收到奏报"),
        person("叫李丕","tiande","李丕","official","天德军防御使","唐宣宗得到消息"),
        focus("先授张议潮","changan","tablet","先授沙州防御使","归义军正式设立在同年稍后。"),
      ],sources:[annals,newTang,tiandeStudy,monk],
    },
    {
      ...later,phase:"action",regionalCamera:camera("monk-at-court",court,[103.2,37.2,1.07]),
      when:"851年 · 敦煌僧人入长安",area:"沙州 → 长安",
      heading:"史书之外，敦煌写本还留下了入京僧人悟真",
      opening:"用赴京箭头标悟真的两处落点。此处单列佛寺往来，未把他画进第一批来使。",
      caption:"赴京方向 · 不复原僧人所走道路",
      sites:["shazhou","changan"],
      spoken:[
        say("到长安的，还有敦煌僧人悟真。他和前一幕提到的洪辩有关。敦煌写本保存了悟真的任命文书和入京唱和的诗。研究者据此把他这一次入京，跟年初天德军上报的那一批分开看。","context"),
        say("到了长安，悟真去了京城的佛寺，与僧人互赠诗作。军镇奏报里的沙州，是一个等回信的州城。到了这些诗里，是一个已经能派人和京城来往的地方。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","沙州 · 悟真的来处"),
        travel("还有敦煌僧人悟真",["shazhou","changan"],"向东南 · 悟真赴长安","envoy","party"),
        pin("到了长安，悟真去了","changan","tang","长安 · 悟真访寺"),
        person("到了长安，悟真去了","changan","悟真","messenger","敦煌僧人 · 访寺"),
        focus("与僧人互赠诗作","changan","book","敦煌僧人与京僧唱和","敦煌写本留下悟真在长安的诗文交往。"),
      ],sources:[monk,cave17,annals],
    },
    {
      ...later,phase:"action",factions:[...factions,{id:"register",name:"图籍所列州",color:"#755c31"}],
      regionalCamera:camera("eleven-prefectures",register,[100.6,38.6,1.04]),
      when:"851年 · 使者呈献十一州图籍",area:"西域 · 河西 · 河湟 · 长安",
      heading:"十一州写进了图籍，凉州为什么没有出现",
      opening:"按三组标出图籍中的州名。点表示州治地望，不用同一个色块圈出十一州。",
      caption:"赭金点为图籍州名 · 不等同于实控",
      sites:["xizhou","yizhou","shazhou","guazhou","suzhou","ganzhou","shanzhou","kuozhou","hezhou","lanzhou","minzhou","liangzhou"],
      storyStrip:{kind:"record",title:"图籍列了哪些州",topFirst:true,minWidth:400,
        steps:[step("西域二州","tablet"),step("河西四州","pass"),step("河湟等五州","book")]},
      spoken:[
        say("同一年，张议潮的兄长张议潭到长安，献上十一州的图籍，就是地图和户籍。《资治通鉴》把这对兄弟写作张义潮、张义泽。敦煌题记里，兄长另写作张议谭。","context"),
        say("把图籍摊开看。西边有西州、伊州。走廊里有沙州、瓜州、肃州、甘州。再往东和往南，看鄯州、廓州、河州、兰州和岷州。奏报里有这些州名，各地的实际归属和控制仍有变化。凉州还没在这份图籍里。","resolution"),
      ],
      actions:[
        travel("张议潭到长安",["shazhou","changan"],"向东南 · 图籍送往长安","mawei-south","letter","把图籍摊开看"),
        pin("张议潭到长安","changan","tang","长安 · 收十一州图籍"),
        person("兄长张议潭","changan","张议潭","official","张议潮之兄 · 献图籍","把图籍摊开看"),
        strip("西边有西州",0,"西州、伊州。"),
        ...names("西边有西州",["xizhou","yizhou"]),
        strip("走廊里有沙州",1,"沙、瓜、肃、甘四州。"),
        ...names("走廊里有沙州",["shazhou","guazhou","suzhou","ganzhou"]),
        look("看鄯州、廓州",[101.3,36.4,1.04],"沿河西往东南看，鄯、廓、河、兰、岷五州集中在河湟、陇右一带。"),
        strip("看鄯州、廓州",2,"鄯、廓、河、兰、岷五州。"),
        ...names("看鄯州、廓州",["shanzhou","kuozhou","hezhou","lanzhou","minzhou"]),
        pin("凉州还没在","liangzhou","tibet","凉州 · 不在十一州图籍"),
      ],sources:[annals,successor,hexiRecord,government,communities],
    },
    {
      ...later,phase:"action",regionalCamera:camera("guiyi-and-liangzhou",corridor,[100.65,38.15,1.08]),
      when:"851年设归义军 · 861年取得凉州",area:"沙州 · 甘州 · 凉州",
      heading:"归义军设在沙州，凉州十年后才易手",
      opening:"先标节度使驻地，随后切换凉州。图示城池归属，不比附精确疆界。",
      caption:"城池按年代改变归属 · 进军细路未详",
      sites:["shazhou","ganzhou","liangzhou","changan"],
      spoken:[
        say("八五一年，唐宣宗在沙州设归义军，任命张议潮为节度使。节度使统领当地的军队，也管辖区的事务。送图籍到长安之后，驻守和治理仍要靠沙州这支人马。","context"),
        say("凉州是往走廊东口去的一站，在今天武威。那里的吐蕃守军还在。又过十年，到八六一年，归义军才取得凉州。把这一步放回去看，才知道从沙州到凉州，两地易手并不在同一年。","resolution"),
      ],
      actions:[
        pin(null,"changan","tang","长安 · 唐廷"),
        pin("在沙州设归义军","shazhou","guiyi","沙州 · 归义军驻地"),
        person("任命张议潮为节度使","shazhou","张议潮","general","归义军节度使"),
        pin("那里的吐蕃守军还在","liangzhou","tibet","凉州 · 仍由吐蕃控制"),
        travel("归义军才取得凉州",["shazhou","liangzhou"],"向东南 · 归义军推进方向","envoy","column"),
        pin("归义军才取得凉州","liangzhou","guiyi","凉州 · 861年归义军取得"),
      ],sources:[annals,newTang,hexiRecord],
    },
    {
      ...later,phase:"action",regionalCamera:camera("handover",court,[102.35,37.35,1.07]),
      when:"867—872年 · 张议潮留长安，张淮深接手",area:"沙州 → 长安",
      heading:"张议潮后来也去了长安，张淮深留在沙州",
      opening:"东方是张议潮去后的长安，西边的沙州仍由地方主持。看叔侄两人的标识各留在哪里。",
      caption:"从沙州赴长安 · 虚线只标去向",
      sites:["shazhou","changan"],
      spoken:[
        say("八六七年，张议潮本人从沙州入朝，在长安任职。为什么必须由他自己进京、入朝对他意味着什么，现有解释不完全相同。有的研究把这看作唐廷留他在京、约束地方军镇的办法。","context"),
        say("留在沙州接管归义军事务的是他的侄子张淮深。八七二年，张议潮死在长安。沙州没有随他停下来，张淮深还在当地管事。当地人后来把这段经历留进了石窟。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","沙州 · 归义军"),
        travel("本人从沙州入朝",["shazhou","changan"],"向东南 · 张议潮入朝","envoy","party"),
        pin("在长安任职","changan","tang","长安 · 张议潮留京"),
        person("在长安任职","changan","张议潮","general","入朝后留在京城"),
        pin("接管归义军事务","shazhou","guiyi","沙州 · 张淮深接管"),
        person("侄子张淮深","shazhou","张淮深","official","接掌地方军政"),
        pin("死在长安","changan","tang","长安 · 张议潮去世"),
      ],sources:[newTang,hexiRecord,successor],
    },
    {
      ...later,phase:"aftermath",regionalCamera:camera("mural",caves,[94.79,40.08,1.1]),
      when:"晚唐 · 莫高窟第156窟",area:"沙州 · 莫高窟",
      heading:"洞窟的两面墙，画着张议潮和宋氏出行",
      opening:"旁白读到榜题时，可以点开壁画局部，看南壁队列和文字。",
      caption:"敦煌莫高窟 · 沙州城东南",
      sites:["shazhou","mogao"],
      quote,
      spoken:[
        say("回到敦煌，向城东南找到莫高窟。第一百五十六窟的南壁，画着张议潮的队伍，有骑马的、执仪仗的，也有乐手。画旁的榜题，把张议潮的官衔和名字写了下来。","memory"),
        say(quote.text,"quote"),
        say("在对面的北壁，还有宋氏的出行队列。这是敦煌人留给后世的纪功画，画的是他们选择记住的出行。哪条路是使者当年走过的，仍要从史书和敦煌写本去找。","memory"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","敦煌 · 沙州所在"),
        pin("找到莫高窟","mogao","guiyi","莫高窟 · 第156窟"),
        {...focus("南壁，画着张议潮","mogao","book","南壁 · 张议潮统军出行","点开局部，看到骑马的人和仪仗。"),beat:"zhang-mural"},
        original(quote,"在对面的北壁"),
        focus("在对面的北壁","mogao","book","北壁 · 宋氏出行","与张议潮出行图相对，留下地方的家族记忆。"),
      ],sources:[mural,inscription,successor],
    },
    {
      ...later,phase:"aftermath",regionalCamera:camera("back-to-the-families",court,[101.0,37.8,1.03]),
      when:"接下篇 · 拨回849年的长安",area:"沙州 · 河陇 · 长安",
      heading:"长安接到沙州图籍之前，还有河陇的老幼来到城里",
      opening:"先把时间拨回849年，再将视线由沙州移到河陇与长安之间。",
      sites:["shazhou","hehuang","changan"],
      spoken:[
        say("这次最先传到长安的是一份奏报，后来才有图籍和正式任命。把年份拨回八四九年，在沙州的图籍送到长安之前，另有一批人已经从河陇来到唐都。","memory"),
        say("他们里头有老人，也有孩子。下一篇，把地图留在河陇和长安之间，看看唐宣宗在哪里见了他们，史书又留下了他们什么话。","memory"),
      ],
      actions:[
        pin(null,"shazhou","guiyi","沙州 · 851年图籍入京"),
        pin("从河陇来到唐都","hehuang","tang","河陇 · 老幼来处"),
        pin("从河陇来到唐都","changan","tang","长安 · 849年"),
        look("地图留在河陇和长安之间",[105.0,36.0,1.2],"下一篇提前两年，讲另一批来自边地的人。"),
      ],
      relatedStories:[link(next,"河陇老幼来到长安")],sources:[annals,families],
    },
  ],{eraLabel:"唐 · 大中至咸通",shortLabels:true});
}
