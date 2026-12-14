import {arrow,callout,episode,focus,link,original,place,point,say} from "./pre-qin-episode-tools.mjs";
import {sevenKingdomPlaces} from "./chao-cuo-episode.mjs?v=zhou-yafu";

export const zhouYafuId = "emotion-exp-zhou-yafu";
export const zhouYafuTitle = "周亚夫 · 从细柳营门到廷尉狱";

const zhou = ["《史记·绛侯周勃世家》","https://zh.wikisource.org/wiki/史記/卷057"];
const han = ["《汉书·张陈王周传》","https://zh.wikisource.org/wiki/漢書/卷040"];
const wen = ["《汉书·文帝纪》","https://zh.wikisource.org/wiki/漢書/卷004"];
const jing = ["《史记·孝景本纪》","https://zh.wikisource.org/wiki/史記/卷011"];
const wu = ["《史记·吴王濞列传》","https://zh.wikisource.org/wiki/史記/卷106"];
const liang = ["《史记·梁孝王世家》","https://zh.wikisource.org/wiki/史記/卷058"];
const yong = ["程大昌《雍录》卷七 · 细柳营辨址","https://www.shidianguji.com/book/HY6751/chapter/1kultp8y3naj0"];
const school = ["国家中小学智慧教育平台 · 八年级《周亚夫军细柳》","https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets_document/4f64356a-8df7-4579-9400-e32c9a7f6718.pkg/pdf.pdf#page=150"];
const yunzhongHistory = ["《肃州新志校注》 · 云中郡地望","https://www.gsdfszw.org.cn/gsjz/jqjz/201905/P020190528353476754502.pdf#page=32"];
const {changan,luoyang,xingyang,changyi,suiyang,sikou,jiaodong} = sevenKingdomPlaces;

const places = {
  changan,luoyang,xingyang,changyi,suiyang,sikou,
  jiaodong:{...jiaodong,name:"胶东 · 刘彻原封地",description:"刘彻在立为太子前受封胶东王。用古即墨所在区域定位。"},
  shangjun:place("上郡 · 今陕北一带",[109.52,38.00],wen,"《汉书》记匈奴进入上郡。点位指区域，不标具体战场。","left"),
  yunzhong:place("云中郡 · 今内蒙古托克托一带",[111.28,40.38],yunzhongHistory,"用郡治一带辨认北部边郡，入边路线不详。"),
  bashang:place("霸上 · 今西安东部",[109.09,34.25],school,"灞水西岸高地一带，刘礼驻军。营址未精确复原。"),
  lantian:place("蓝田 · 今陕西蓝田一带",[109.32,34.14],han,"《汉书》记周亚夫采纳赵涉建议走蓝田，具体道路未详。"),
  wuguan:place("武关 · 丹江沿线方向",[110.66,33.60],han,"史书明确记出武关，汉代关址有不同说法，图点只指丹江沿线的方向。"),
  xiaomian:place("殽、黾一带 · 今豫西崤山及渑池周边",[111.73,34.76],han,"《汉书》记原来设伏的是殽、黾之间，未记伏兵的精确位置。","left"),
  jimen:place("棘门 · 今咸阳东北一带",[108.79,34.43],school,"渭河北的驻军方向，徐厉驻军。古营门坐标未详。"),
  xiliu:place("细柳 · 今咸阳西南一带",[108.62,34.33],yong,"本图采用咸阳西南、今渭河北岸的地望，古书有异说，不落实到营门。","left"),
  wei:place("渭河 · 现代河道参照",[108.78,34.30],school,"沿今渭河辨认长安、咸阳和三个营地的相对方向。"),
  court:place("汉长安城 · 宫廷方位",[108.89,34.33],jing,"宫中议事、召见的具体位置未详，以汉长安城一带定位。"),
  prison:place("廷尉狱 · 汉长安城一带",[108.89,34.31],zhou,"史书写交廷尉治案。狱址、收押路线未复原。","left"),
};

const capital = [108.42,34.04,109.30,34.59];
const north = [105.6,32.9,114.2,41.8];
const detour = [107.54,32.45,114.1,36.03];
const east = [110.65,31.25,121.0,37.3];
const courtReach = [106.5,30.8,122.0,38.5];
const camera = (id,bounds,start) => ({id:zhouYafuId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const tag = (cue,id,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,id,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,direction,tone,traveler,travelMs,until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,travelMs});
const actor = (cue,place,symbol,until) => ({type:"actor",place,symbol,cue,until});
const river = cue => ({type:"river-feature",river:"Wei",bounds:[108.38,34.13,109.32,34.60],place:"wei",tone:"river",cue});
const hanMap = {map:"western-han-founded",segment:0,mapLayout:"kingdom-revolt"};
const frontMap = {contextMap:{replaceTerritories:false,territories:{},references:[
  {place:"liang",name:"梁 · 守睢阳",idleLabel:"梁",coords:[115.24,34.15],span:[1.55,1.22],color:"#527b71",tone:"yue",approximate:true},
  {place:"chu",name:"楚",idleLabel:"楚",coords:[117.24,34.56],span:[1.48,1.1],color:"#b36546",tone:"wu",approximate:true},
  {place:"wu",name:"吴",idleLabel:"吴",coords:[119.05,32.04],span:[2.3,1.3],color:"#b36546",tone:"wu",approximate:true},
]}};
const trials = [
  {name:"儿子",event:"买官府甲盾作葬器"},
  {name:"受雇人",event:"未得工钱，告发私买"},
  {name:"周亚夫",event:"被交廷尉审讯"},
];

export function zhouYafuEpisode(quote) {
  return episode(places,[
    {
      phase:"opening",...hanMap,regionalCamera:camera("frontier",north,[109.92,37.13,1.01]),
      heading:"回到文帝朝，为什么京城周围也要驻军",
      when:"前158年 · 汉文帝后元六年",area:"上郡 · 云中 · 关中长安",sites:["shangjun","yunzhong","changan"],
      opening:"从七国之乱往前拨几年。看上郡、云中和长安的距离，再进关中看三营。",
      caption:"汉初疆域作底 · 边郡地标只标方位",
      spoken:[
        say("晁错篇最后，梁孝王还记得，围城时周亚夫没有发兵来救。就在几年前，汉文帝却因为这位将军不肯轻易开营门，格外看重他。","context"),
        say("周亚夫是开国将领周勃的儿子，原任河内郡的长官。前一百五十八年，匈奴进入上郡和云中。一个在今天的陕北，一个在黄河大弯的北边。"),
        say("汉军在北边驻防，文帝也在长安周围布下三处军营。刘礼守东边的霸上，徐厉驻渭河以北的棘门，周亚夫驻西边的细柳。接下来看看文帝怎么进这三道营门。","question"),
      ],
      actions:[
        point("汉文帝","changan"),
        point("匈奴进入上郡和云中","shangjun","yunzhong"),
        tag("匈奴进入上郡和云中","shangjun","soldier","北边两郡 · 匈奴进入汉境","标出上郡、云中方位，未复原军队行路","army","上郡、云中","北部边郡告警"),
        view("文帝也在长安周围","北边是受侵的边郡，图中往南看关中。三营是保卫长安的部署。",[109.06,35.33,1.45]),
        {type:"focus-clear",cue:"文帝也在长安周围"},
        point("刘礼守东边的霸上","bashang"),
        point("徐厉驻渭河以北的棘门","jimen"),
        point("周亚夫驻西边的细柳","xiliu"),
        tag("周亚夫驻西边的细柳","xiliu","fort","细柳 · 周亚夫驻军","关中三营之一，约在咸阳西南","geography","细柳","周亚夫守长安西"),
      ],
      sources:[wen,zhou,han,school,yunzhongHistory],
    },
    {
      phase:"action",...hanMap,physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[]},
      regionalCamera:camera("gates",capital,[108.84,34.32,1.10]),
      heading:"皇帝到了，细柳的营门为什么没开",
      when:"前158年 · 汉文帝亲自劳军",area:"霸上 → 棘门 → 细柳",sites:["bashang","jimen","xiliu","wei"],
      opening:"三道营门按史书先后标在地图上。渭河用今河道定位，车队走过的具体道路没有记载。",
      caption:"军营地望取约位 · 虚线表示劳军先后",
      spoken:[
        say("汉文帝亲自到军营慰劳士卒。到了霸上、棘门，车马都能直接进去。可到了细柳，先到的前导进不去，文帝的车驾到了，还是进不去。","context"),
        say("守门军官说，要听将军的命令。文帝便派使者持节传诏。周亚夫这才下令开门。士卒又提醒，营里不能快跑。文帝勒住缰绳，让车马缓缓进去。"),
        say("披甲的周亚夫按军礼相见。出营后，文帝对身边的人说。"),
        say(quote.text,"quote"),
        say("司马迁记，文帝临终前还告诫太子，遇到紧急的事，可以让周亚夫领兵。后来太子当了景帝，吴楚起兵，这话很快就用上了。","resolution"),
      ],
      actions:[
        river("汉文帝亲自到军营"),
        point("到了霸上","bashang"),
        point("到了霸上、棘门","jimen"),
        route("到了霸上",["bashang","jimen"],"劳军先后 · 霸上至棘门","envoy","cart",2300,"可到了细柳"),
        route("可到了细柳",["jimen","xiliu"],"车驾向西 · 到细柳营前","envoy","cart",2750,"守门军官说"),
        point("可到了细柳","xiliu"),
        view("可到了细柳","推近渭河北岸的细柳一带。营门和进营动作用示意绘制。",[108.64,34.34,1.40]),
        tag("文帝的车驾到了","xiliu","fort","细柳 · 车驾被挡在营外","守门军官依将令不开门","blocked","营门不开","天子也要等"),
        tag("派使者持节传诏","xiliu","staff","细柳 · 使者持节传诏","持节表明奉天子之命","memory","持节传诏","奉诏开门"),
        {type:"focus-clear",cue:"士卒又提醒"},
        {type:"local-passage",place:"xiliu",cue:"文帝勒住缰绳",until:"出营后",labels:["营门","营内"],symbol:"cart",duration:2450},
        tag("披甲的周亚夫","xiliu","soldier","营内 · 周亚夫以军礼相见","汉文帝缓行入营","geography","按辔徐行","营里不得驰马"),
        {...original(quote,"司马迁记"),beat:null},
        {...focus("可以让周亚夫领兵","xiliu","official","文帝托付 · 有急时可任周亚夫","景帝朝再度任他领兵","ink"),beat:null},
      ],
      sources:[zhou,han,yong,school],
    },
    {
      phase:"action",...hanMap,regionalCamera:camera("detour",detour,[110.48,34.34,1.03]),
      heading:"出关时，有个人拦住周亚夫的车",
      when:"前154年 · 景帝命周亚夫领兵",area:"霸上 → 蓝田 → 武关 → 洛阳",sites:["bashang","lantian","wuguan","xiaomian","luoyang"],
      opening:"辨认关中到洛阳的南、北两路。南线表示史书记下的转折点，北边只标可能设伏的区域。",
      caption:"《汉书》所载走向 · 武关与伏兵位置取约位",
      spoken:[
        say("吴楚起兵以后，景帝任周亚夫为太尉，领兵向东。《汉书》记，他行到霸上，一个叫赵涉的人拦车求见。","context"),
        say("赵涉说，吴王很可能已经在原来向东的险道上设伏，何不转到南边走蓝田，出武关，再到洛阳？周亚夫听了他的建议，改走南路。"),
        say("等到了洛阳，周亚夫再派人到原路搜查。书上说，果然找到了吴国的伏兵。赵涉也被请去做护军。","resolution"),
      ],
      actions:[
        point("他行到霸上","bashang"),
        tag("赵涉的人拦车","bashang","person","霸上 · 赵涉拦车进言","史书从这一刻写到赵涉","memory","赵涉","请周亚夫改走南路"),
        point("险道上设伏","xiaomian"),
        route("险道上设伏",["bashang","xiaomian","luoyang"],"北面的险道 · 赵涉提醒有伏","planned",null,2300),
        route("改走南路",["bashang","lantian","wuguan","luoyang"],"改道往南 · 蓝田、武关至洛阳","army","column",5400),
        point("走蓝田","lantian","wuguan"),
        point("等到了洛阳","luoyang"),
        view("等到了洛阳","镜头从武关方向移往洛阳。两条线比较方向，不复原每一段古道。",[111.63,34.29,1.13]),
        tag("找到了吴国的伏兵","xiaomian","soldier","豫西一带 · 至洛阳后查到伏兵","伏兵的精确地点未详","blocked","原路有伏兵","《汉书》所记"),
        tag("被请去做护军","luoyang","official","洛阳 · 周亚夫请赵涉任护军","拦车的人后来成了军中一员","ink","赵涉入军","受任护军"),
      ],
      sources:[han,zhou],
    },
    {
      phase:"action",...hanMap,...frontMap,regionalCamera:camera("siege",east,[115.97,34.54,1.05]),
      heading:"同一道将令，回到七国之乱成了争议",
      when:"前154年 · 吴楚攻梁",area:"荥阳 → 昌邑南 · 梁都睢阳 · 泗口",sites:["xingyang","changyi","suiyang","sikou"],
      opening:"重回晁错篇走过的地图。这次沿两条线看同一场战事，梁人在守，周亚夫在等。",
      caption:"梁地守城与汉军绕行分开 · 补给线仅示方向",
      spoken:[
        say("出了洛阳，周亚夫到荥阳会军。此时吴楚正在攻梁，睢阳城里等着援兵。晁错篇我们跟着诏书走，这一次，看周亚夫把军队带去了哪里。","context"),
        say("他从荥阳往东北，到昌邑南边扎营。梁王派使者一再求救，景帝也命他援梁。周亚夫没有出兵去救，他让主力守住营垒，派轻骑去断吴楚的粮道。"),
        say("看淮水和古泗水交会的方向。吴楚的后方给不上粮，终于退走，周亚夫这才出兵追击。前后约三个月，吴楚主力被打败。"),
        say("但在睢阳，围城是梁兵实打实扛下来的。史书点得出韩安国和张羽这些将领，普通士卒各自的名字，大多没有写下来。战后梁孝王和周亚夫从此不和。","resolution"),
      ],
      actions:[
        route("到荥阳会军",["luoyang","xingyang"],"周亚夫东进 · 荥阳会军","army","column",2250),
        point("到荥阳会军","xingyang"),
        point("睢阳城里等着援兵","suiyang"),
        tag("睢阳城里等着援兵","suiyang","fort","睢阳 · 梁军守城等援","吴楚正在攻梁","geography","梁国守城","等朝廷援兵"),
        route("从荥阳往东北",["xingyang","changyi"],"汉军不直援梁 · 转向昌邑","army","column",4000),
        point("到昌邑南边扎营","changyi"),
        tag("景帝也命他援梁","changyi","letter","昌邑南 · 有诏书催援","周亚夫仍让主力据营","blocked","诏令催援","周亚夫仍不出营"),
        route("派轻骑去断吴楚的粮道",["changyi","sikou"],"轻骑向东南 · 去截粮","army","rider",5150),
        point("古泗水交会","sikou"),
        view("古泗水交会","看昌邑到古泗水入淮的方向，再看西边还在守的睢阳。",[117.05,34.03,1.03]),
        {type:"break",cue:"后方给不上粮",paths:[["sikou","suiyang"]],tone:"cut",fragment:true,direction:"吴楚补给中断",compact:true},
        tag("周亚夫这才出兵追击","changyi","soldier","昌邑南 · 吴楚退后，汉军出营","史书未记追击全程","army","汉军出营","吴楚撤退后追击"),
        view("但在睢阳","镜头回到梁都。断粮成功，依旧要有人在城里撑住围攻。",[115.60,34.54,1.29]),
        tag("韩安国和张羽","suiyang","soldier","睢阳 · 梁方将士挡住吴楚","将领姓名见《梁孝王世家》，守军名册无载","memory","谁扛住围城","韩安国、张羽与梁兵"),
      ],
      sources:[zhou,wu,liang,changyi.source,sikou.source],
    },
    {
      phase:"action",...hanMap,regionalCamera:camera("court",courtReach,[110.31,34.30,1.27]),
      heading:"做了丞相，为什么还常常顶住景帝",
      when:"七国之乱以后 · 景帝朝",area:"长安 · 梁都睢阳 · 胶东",sites:["changan","suiyang","jiaodong"],
      opening:"从梁地回到长安。梁王进朝、太子废立和封侯是不同的事，分开看。",
      caption:"长安为朝廷位置 · 梁、胶东用封地方位表示",
      spoken:[
        say("平乱之后，周亚夫做了丞相。景帝起初很看重他。但《史记》说，梁孝王每次入朝，还会在窦太后面前说起周亚夫的不是。","context"),
        say("景帝废太子刘荣，周亚夫坚持反对，没能改掉这一决定。后来立为太子的是原来的胶东王刘彻，就是后来的汉武帝。"),
        say("又有几位匈奴首领来降，景帝想封侯，鼓励后来人。周亚夫却说，给背离旧主的人封侯，以后还怎么要求臣下守节？景帝还是封了。后来周亚夫以病免相。","resolution"),
      ],
      actions:[
        point("周亚夫做了丞相","changan"),
        route("梁孝王每次入朝",["suiyang","changan"],"梁王赴朝 · 从睢阳向西","envoy","cart",4400),
        tag("窦太后面前","changan","official","长安 · 梁孝王向窦太后说起旧事","守梁旧怨延续到朝廷","memory","梁王入朝","旧怨未散"),
        tag("废太子刘荣","changan","tablet","长安 · 景帝废太子刘荣","周亚夫力争，决定仍然执行","blocked","太子废立","周亚夫反对"),
        point("原来的胶东王刘彻","jiaodong"),
        view("原来的胶东王刘彻","看今山东半岛一带，那里是刘彻的原封地。太子的废立发生在长安。",[115.07,35.01,1.02]),
        view("景帝想封侯","从东边拉回长安。朝廷要不要给降者封侯，两人各有判断。",[109.60,34.34,1.22]),
        tag("周亚夫以病免相","changan","official","长安 · 周亚夫免相","景帝不采纳其封侯意见","loss","离开相位","廷议再次分歧"),
      ],
      sources:[zhou,han,jing],
    },
    {
      phase:"action",...hanMap,physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[]},
      regionalCamera:camera("charge",capital,[108.90,34.33,1.13]),
      heading:"从一双筷子，到五百套甲盾的告发",
      when:"景帝晚年 · 免相后的周亚夫",area:"汉长安城 · 宫廷与官府",sites:["court","prison"],
      opening:"两件事先后发生。一件是宫中赐食，一件是儿子购买葬器被告发。",
      caption:"汉长安城区域 · 宫门、器物交易地点不作复原",
      spoken:[
        say("免相以后，景帝召周亚夫吃饭。面前是一大块没切开的肉，又没摆筷子。他就向侍者要。史书写，景帝看他离开，说这样的人不能辅佐幼主。","context"),
        say("后来，周亚夫的儿子给父亲置办葬具，买了官府工官做的甲和盾。史书上记有五百套。承办这事的人辛苦劳作，没拿到工钱，便告发了私买官器的事。"),
        say("原本告的是儿子，牵连到周亚夫本人。景帝把他交给廷尉，也就是朝廷负责审理案件的官员。","resolution"),
      ],
      actions:[
        point("景帝召周亚夫吃饭","court"),
        tag("他就向侍者要","court","bowl","宫中 · 赐食时周亚夫向侍者要筷子","史书未交待不摆筷子的动机","memory","宫中赐食","周亚夫向侍者要筷"),
        actor("官府工官做的甲和盾","court","shield","原本告的是儿子"),
        {type:"focus-clear",cue:"买了官府工官做的甲和盾"},
        {type:"person-chain",place:"court",rows:trials,active:0,cue:"买了官府工官做的甲和盾"},
        {type:"person-chain",place:"court",rows:trials,active:1,cue:"没拿到工钱"},
        {type:"person-chain",place:"court",rows:trials,active:2,cue:"牵连到周亚夫本人"},
        point("景帝把他交给廷尉","prison"),
      ],
      sources:[zhou,han],
    },
    {
      phase:"aftermath",...hanMap,physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[]},
      regionalCamera:camera("prison",capital,[108.87,34.31,1.12]),
      heading:"将军进了狱门，这次由谁发问",
      when:"约前143年 · 周亚夫死于狱中",area:"长安 · 廷尉狱",sites:["prison","changan"],
      opening:"停在长安一带。只复述史书记载的审问和结局，不绘制押送路径。",
      caption:"狱址未详 · 不复原审讯现场",
      spoken:[
        say("官吏来抓周亚夫时，他一度想自尽，妻子把他拦住了。两部史书都写到她出手，却没有留下她的姓名。","context"),
        say("审问的人问他是不是要反。周亚夫说，买的是葬器。官吏却反问，即使不在地上反，难道是想在地下反？这种问法和答话，是史书留下来的。"),
        say("周亚夫在狱里五天不吃东西，最后死在狱中，原来的侯国也撤了。细柳营外，文帝愿意勒住马，等一个将军的命令。这一次，等着他的是廷尉发问。","resolution"),
      ],
      actions:[
        point("官吏来抓周亚夫","prison"),
        tag("妻子把他拦住了","changan","person","周亚夫妻子 · 拦住丈夫自尽","史书记下这一举动，姓名未载","memory","妻子拦住","两部史书均有记载"),
        tag("买的是葬器","prison","shield","廷尉问案 · 周亚夫说买的是葬器","传记记官吏以谋反发问，案卷未存可核","blocked","廷尉问案","官器、葬具与谋反指控"),
        tag("最后死在狱中","prison","custody","廷尉狱 · 五日不食之后死去","据《史记》《汉书》，侯国随后撤除","loss","死于狱中","原侯国撤除"),
      ],
      sources:[zhou,han,school],
    },
    {
      phase:"aftermath",map:"today",physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[]},
      regionalCamera:camera("memory",capital,[108.76,34.33,1.04]),
      heading:"我们记得营门，也可以回看狱门",
      when:"南宋至今 · 史书、地望与课文",area:"今日咸阳 · 汉长安城一带",sites:["xiliu","prison","wei"],
      opening:"回到今天的关中，按地望找细柳，按《史记》读完他的前后两段经历。",
      caption:"今日地理参照 · 细柳营精确位置未定",
      spoken:[
        say("南宋人程大昌读到细柳，用渭河和咸阳的方位考辨军营在哪里。今天的语文课本，也从《史记》里选了文帝劳军的这一段。","memory"),
        say("同一篇《史记》还写了睢阳等援的梁军、后来入狱的周亚夫，以及拦住他的妻子。读完这篇，再回到细柳，就知道课本里的那道营门，只是他一生中的一幕。","resolution"),
      ],
      actions:[
        river("渭河和咸阳"),
        point("考辨军营在哪里","xiliu"),
        tag("语文课本","xiliu","book","细柳 · 语文教材沿用《史记》节选","咸阳西南是常见地望","memory","后人读细柳","《周亚夫军细柳》"),
        point("后来入狱的周亚夫","prison"),
        tag("拦住他的妻子","prison","book","同一篇《史记》 · 还写了问案","从三营、睢阳回看长安","ink","回看长安","营门与狱门"),
      ],
      relatedStories:[link("civilian-han-ganfu","甘父 · 张骞使团里的同行人")],
      sources:[zhou,yong,school],
    },
  ],{eraLabel:"西汉 · 文帝至景帝",shortLabels:true});
}
