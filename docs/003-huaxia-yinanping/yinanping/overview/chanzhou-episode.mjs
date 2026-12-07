export const chanzhouId = "guard-medieval-chanzhou";

const chronicle = ["李焘《续资治通鉴长编》卷五十八 · 景德元年","https://zh.wikisource.org/zh-hans/續資治通鑑長編/卷058"];
const ministers = ["《宋史》卷二八一 · 寇准、毕士安传","https://zh.wikisource.org/wiki/宋史/卷281"];
const wang = ["《宋史》卷二七九 · 王继忠传","https://zh.wikisource.org/wiki/宋史/卷279#王繼忠"];
const cao = ["《宋史》卷二九〇 · 曹利用传","https://zh.wikisource.org/wiki/宋史/卷290#曹利用"];
const gao = ["《宋史》卷二八九 · 高琼传","https://zh.wikisource.org/zh-hans/宋史/卷289#高琼"];
const yang = ["《宋史》卷二七二 · 杨延昭传","https://zh.wikisource.org/wiki/宋史/卷272#子_延昭"];
const treaty = ["《中州学刊》· 宋辽和议及双方誓书","https://zzxk1979.cn/Uploads/PdfFile/2024-03-01/65e14e2f0cf60.pdf#page=130"];
const puyang = ["濮阳市人民政府 · 澶州历史沿革","https://www.puyang.gov.cn/channel/list/18.html"];
const stele = ["濮阳文明网 · 濮阳县新华街回銮碑","https://py.wenming.cn/gmcjy/202304/t20230414_8047746.html"];
const chenqiaoTown = ["封丘县人民政府 · 陈桥驿","https://www.fengqiu.gov.cn/mlfq/tpfq/1074690.html"];
const archaeology = ["《河南濮阳古澶州城的考古发现与保护利用的几点认识》","https://m.fx361.com/news/2022/0109/13490502.html"];
const damingSite = ["河北省文物考古研究院 · 大名府故城","https://www.hbswwkg.com/2022-03/14/content_8742436.html"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  song:place("",114.3,36.77),
  liao:place("",116.6,40.40),
  yanmen:place("雁门 · 杨业守边一带",112.85,39.18),
  youzhou:place("幽州 · 今北京一带",116.37,39.89),
  xiong:place("雄州 · 今河北雄县",116.10,38.98),
  baoding:place("保州 · 今保定",115.47,38.88),
  ding:place("定州",114.99,38.52),
  wangdu:place("望都 · 今河北望都一带",115.15,38.70),
  ying:place("瀛州 · 今河北河间",116.10,38.44),
  ji:place("冀州 · 今衡水冀州",115.58,37.55),
  bei:place("贝州 · 今河北清河一带",115.62,37.03),
  daming:place("天雄军 · 大名故城一带",115.20,36.34),
  deqing:place("德清军 · 今河南清丰一带",115.10,35.90),
  chan:place("澶州 · 今河南濮阳一带",115.044,35.709),
  bian:place("开封 · 北宋都城",114.35,34.80),
  changyuan:place("长垣一带",114.67,35.20),
  chenqiao:place("陈桥一带",114.49,34.92),
  jinling:place("金陵 · 今南京",118.78,32.05),
  chengdu:place("成都",104.07,30.67),
  south:place("澶州南城 · 约位",115.043,35.682),
  ferry:place("",115.045,35.701),
  north:place("澶州北城 · 约位",115.048,35.725),
  ancientRiver:place("宋时黄河 · 示意",114.982,35.712),
  liaoCamp:place("辽营 · 只标所在方向",115.18,35.84),
  gate:place("",115.065,35.738),
  report:place("",115.117,35.764),
  hometowns:place("临河、观城一带",115.37,35.92),
  jiangnan:place("苏州",120.62,31.30),
}};

const broad = [102,29.5,122.8,43.0];
const corridor = [111.5,33.7,119.2,41.6];
const crossing = [114.81,35.52,115.32,36.0];
const talks = [114.53,35.36,115.72,36.7];
const overview = [114.55,37.82,1.9];
const northbound = [115.27,37.48,1.85];
const frontier = [115.28,37.48,1.45];
const approach = [114.75,35.45,2.85];
const twoCities = [115.04,35.695,2.25];

const polities = {labelsOnly:true,replaceTerritories:true,references:[
  {place:"song",name:"北宋",shape:{year:979,id:"Northern Song"},color:"#526d5a"},
  {place:"liao",name:"辽",shape:{year:979,id:"Liao Dynasty"},color:"#56778d"},
]};
const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const light = (places,timing={},visual={}) => ({type:"light",places,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const guide = (place,label,description,source=chronicle) =>
  ({place,label,title:scene.places[place].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const notice = (guidance,timing) => ({type:"guidance",guidance,...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:4100,...timing,...visual,
});
const ring = (place,timing={}) => ({type:"route",rings:[place],tone:"army",...timing});
const sign = (place,symbol,label,timing,until,untilAt) =>
  ({type:"evidence",place,symbol,label,...timing,until,untilAt});

const major = [
  guide("chan","澶州","今河南濮阳一带。宋代有南、北两城，夹黄河而筑。",puyang),
  guide("daming","天雄军","治所在今河北大名县大街镇一带。1004年，曹利用曾在这里暂缓出使。",damingSite),
  guide("xiong","雄州","治所在今河北雄县。和议约定银绢在雄州交割。",treaty),
];
const court = [
  guide("bian","开封","当时的北宋都城，真宗从这里北上。"),
  guide("changyuan","长垣","据《长编》，车驾北行时经过长垣县，图中标其区域。"),
  major[0],
];
const banks = [
  guide("south","澶州南城","南城驿舍一度作为行宫。图上两城及渡河位置只示意相对方位。",archaeology),
  guide("north","澶州北城","真宗渡河后登北城门楼。旧城楼和浮桥不点定。",gao),
  guide("ancientRiver","宋时黄河","图中蓝色短线只示两城之间有河，底图所绘现代河道用于识方位。",archaeology),
];
const dispatches = [
  ...banks.slice(1,2), major[1],
  guide("liaoCamp","辽营方向","用来区分南、北两边的使者往来。史书未记沿途每段道路，图中不点定营垒。"),
];
const crossingRiver = {
  type:"river-feature",place:"ancientRiver",schematic:true,
  coordinates:[[114.969,35.710],[115.004,35.699],[115.046,35.701],[115.080,35.708],[115.112,35.700]],
};

function frame({phase,heading,when,area,lead,spoken,view=overview,places=major,bounds=corridor,
  map="yanyun",caption="宋辽方位按州城标识 · 行军路线示意",...visual}) {
  return {
    phase,scene,map,heading,orientation:{when,area,eraLabel:"北宋·辽"},spoken,caption,
    physical_map:true,contextMap:polities,
    regionalCamera:{id:chanzhouId,bounds,start:view},
    mapGuide:{opening:lead,places},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual,
  };
}

export function chanzhouEpisode() {
  return [
    frame({
      phase:"opening",heading:"从杨业守的雁门，转到黄河边的澶州",
      when:"986—1004年 · 宋辽北部边地",area:"雁门 · 幽州 · 澶州",
      lead:"从雁门向东南找澶州。再看辽军从北而来，离开封还有多远。",
      spoken:[
        line("上一段，杨业没能从陈家谷回来。燕云仍在辽手。杨业的儿子杨延昭后来继续在宋辽边地领兵，两边的交锋一直没有停。","context"),
        line("现在从雁门向东南看，找到澶州，就是今天河南濮阳一带。它有两座城，分在当时黄河的两岸。再往西南，就是宋的都城开封。"),
        line("一千零四年，辽的萧太后和辽圣宗率军进入河北。辽军如果到了澶州北面，宋廷就得回答一个问题：皇帝要往南避，还是北上到黄河边？"),
      ],
      actions:[
        light(["yanmen","youzhou"]),
        focus("yanmen","yang-handoff","soldier","雁门 · 杨业曾在此守边","父亲战死后，杨延昭仍在宋辽边地领兵"),
        steer("向东南移到澶州。开封在澶州西南。",[114.43,36.45,2.12],at("从雁门向东南看",12500)),
        light(["chan","bian"],at("找到澶州",14200)),
        focus("chan","two-banks","fort","澶州 · 宋代南北两城夹河","旧渡口位于今濮阳旧城一带",at("分在当时黄河的两岸",19600)),
        focus("bian","capital","official","开封 · 北宋都城","辽军南下，军报送到这里",at("宋的都城开封",22800)),
        steer("拉远看河北。接着沿辽军南下的方向走。",northbound,at("率军进入河北",28100)),
        focus("youzhou","liao-yanyun","fort","辽 · 在燕云一侧调兵","萧太后与辽圣宗率军进入河北",at("辽的萧太后",26500)),
      ],
      people:[person("杨延昭","宋朝边将","杨业之子，当时仍名延朗，后来改名延昭。澶州之战时仍在边地领兵。"),
        person("萧绰","辽皇太后","与辽圣宗一同领兵南下。")],
      sources:[yang,chronicle,ministers,puyang],
    }),
    frame({
      phase:"action",heading:"瀛州没有失守，辽军仍向南到了澶州",
      when:"1004年秋冬 · 辽军由河北向南",area:"定州 · 瀛州 · 天雄军 · 德清军 · 澶州",
      view:northbound,places:[guide("ying","瀛州","今河间一带，李延渥率军民守住城。"),...major.slice(0,2)],
      lead:"定州、瀛州是宋境州城。沿朱线看辽军攻城、绕行和继续南下。",
      spoken:[
        line("辽军先逼近定州一带，后来向东攻瀛州。瀛州在今天河北河间。知州李延渥率本州士兵和城中壮丁守城，邻近也有宋军来援。辽军攻了十多天，没有攻下。"),
        line("辽军继续向南。宋军在天雄军，也就是今天大名一带布防。澶州以北的德清军城小、守兵少，宋廷预令有警时，军民可南撤澶州。"),
        line("辽军后来攻下德清军，进到澶州北面，宋将李继隆等已在城北布防。史书有军民可以撤走的命令，各家走没走成，记得很少。"),
      ],
      actions:[
        light(["ding","ying","daming","deqing","chan"],{},{tone:"envoy"}),
        route(["ding","ying"],"army","辽军向东攻瀛州",at("后来向东攻瀛州",3600),{traveler:"garrison"}),
        ring("ying",at("率本州士兵和城中壮丁守城",7200)),
        focus("ying","ying-holds","fort","宋境瀛州 · 李延渥与军民守城","辽军攻十余日，未克",at("辽军攻了十多天",12800)),
        steer("瀛州未失。顺河北平原再向南看天雄军和澶州。",frontier,at("辽军继续向南",16700)),
        route(["ying","ji","bei","daming","deqing","chan"],"army","辽军继续南下",at("辽军继续向南",16700),{traveler:"garrison",travelMs:6800}),
        focus("daming","daming-defense","fort","天雄军 · 宋军设防","治所在今大名故城一带",at("今天大名一带布防",19700)),
        route(["deqing","chan"],"planned","有警可南撤 · 宋廷命令",at("军民可南撤澶州",26900),
          {until:"辽军后来攻下德清军",untilAt:29100}),
        focus("deqing","deqing-falls","fort","德清军失守","辽军从这里继续抵近澶州",at("辽军后来攻下德清军",29100),"blocked"),
        ring("chan",at("进到澶州北面",32400)),
        focus("chan","lichilong","soldier","澶州北面 · 宋军布防","李继隆等在辽军到来时抵御",at("李继隆等已在城北布防",34700)),
      ],
      people:[person("李延渥","宋朝瀛州知州","率城中士兵和壮丁抵御围攻，辽军未能攻下瀛州。"),
        person("李继隆","宋军将领","辽军抵近澶州时率部在北面抵御。")],
      sources:[chronicle,ministers,damingSite],
    }),
    frame({
      phase:"action",heading:"开封有南避之议，寇准为什么劝北上？",
      when:"1004年 · 开封议事与车驾北行",area:"开封 · 长垣 · 澶州",
      bounds:broad,view:[113.0,34.77,1.35],places:court,
      caption:"南避箭头只示提议，真宗实际向北",
      lead:"先分清两种避兵提议，再跟车驾沿开封到澶州的方向向北。",
      spoken:[
        line("消息传到开封。王钦若是朝臣，提议往江南的金陵避兵。陈尧叟建议去西边的成都。这两条路都没有走。"),
        line("宰相寇准和毕士安主张真宗到澶州。按寇准的看法，宋军在前线等着朝廷，皇帝若往远处退，沿途州城和守军会先乱。到前线坐镇，援军也能向一处聚。"),
        line("真宗决定北上。车驾出了开封，经过长垣，往澶州南城去。就在这时，另一条消息也在宋辽之间来回走。"),
      ],
      actions:[
        light(["bian"]),
        route(["bian","jinling"],"planned","提议 · 往金陵避兵",at("王钦若是朝臣",3000),
          {until:"宰相寇准和毕士安",untilAt:12300}),
        route(["bian","chengdu"],"planned","提议 · 往成都避兵",at("陈尧叟建议",6800),
          {until:"宰相寇准和毕士安",untilAt:12300}),
        focus("bian","imperial-debate","official","寇准、毕士安 · 主张北上","让边地守军知道朝廷会来",at("主张真宗到澶州",14500)),
        steer("蓝色车驾路线向北，从开封经长垣到澶州南城。",approach,at("真宗决定北上",23600)),
        light(["changyuan","chan"],at("车驾出了开封",25500)),
        route(["bian","changyuan","chan"],"dispatch","真宗北上澶州",at("车驾出了开封",25500),{traveler:"party",travelMs:5400}),
        focus("chan","south-arrival","fort","车驾北上 · 先到澶州南城","到北城还要过宋时的黄河",at("往澶州南城去",30200)),
      ],
      people:[person("寇准","北宋宰相","与毕士安同主真宗亲至澶州。到南城后，又力请渡河北上以安军心。"),
        person("毕士安","北宋宰相","主张真宗北上、也赞成接谈辽方的议和意向。"),
        person("王钦若、陈尧叟","北宋朝臣","《宋史》分记二人提出去金陵和成都避兵的建议。")],
      sources:[ministers,chronicle],
    }),
    frame({
      phase:"action",heading:"王继忠没有回来，信却先到了宋廷",
      when:"1003年被俘，1004年战中传话",area:"望都 · 宋辽军营 · 天雄军",
      view:[115.30,37.55,1.75],places:[guide("wangdu","望都","1003年望都一带交战，王继忠兵败被辽俘。",wang),...major],
      lead:"传话开始于真宗到澶州之前。蓝绿虚线表示信使往来。",
      spoken:[
        line("叫王继忠的这位宋将，前一年在河北望都一带作战，被辽军俘虏。真宗原以为他已经战死。"),
        line("这一年辽军南下时，辽方让王继忠写奏章，把愿意谈和的话送给宋廷。王继忠后来又托宋将石普转达。真宗回手诏，答应派人去谈。"),
        line("曹利用受命出使，却在天雄军被暂时留住，当地守将怕辽方失信。王继忠又来催信，宋将石普派一位澶州人张皓递奏，后来张皓还奉命去催曹利用动身。"),
      ],
      actions:[
        light(["wangdu","daming","chan","bian"]),
        focus("wangdu","wang-captured","soldier","1003年 · 王继忠兵败被俘","宋廷起初以为他已经战死"),
        light(["bei"],at("王继忠后来又托宋将石普转达",13100)),
        route(["bei","bian"],"envoy","经宋军转给宋廷",at("王继忠后来又托宋将石普转达",13100),
          {traveler:"letter",until:"曹利用受命出使",untilAt:23200}),
        focus("bian","imperial-reply","letter","王继忠转奏 · 真宗手诏回应","双方愿派人接谈，战事仍在继续",at("真宗回手诏",17700)),
        route(["bian","daming"],"dispatch","曹利用第一次出使",at("曹利用受命出使",23000),{traveler:"rider"}),
        steer("先停在天雄军。曹利用到这里曾被暂留。",[115.22,36.87,2.9],at("在天雄军被暂时留住",24700)),
        focus("daming","held-at-daming","official","曹利用被暂留天雄军","当地守将疑辽方不诚",at("在天雄军被暂时留住",24700),"blocked"),
        light(["bei"],at("派一位澶州人张皓递奏",31200)),
        route(["bei","changyuan"],"envoy","张皓转呈途中行营 · 方向示意",at("派一位澶州人张皓递奏",31200),
          {traveler:"letter",travelMs:3000}),
        route(["changyuan","daming"],"dispatch","张皓再赴天雄军传命",at("奉命去催曹利用动身",37100),
          {traveler:"rider",travelMs:3500}),
      ],
      people:[person("王继忠","原北宋将领","望都之战被辽俘，辽军南下时为双方递奏和传话。"),
        person("曹利用","宋朝出使官员","初次出使途中在天雄军被留，后继续出使并参与谈判。"),
        person("张皓","澶州人、宋军传令者","先奉石普命递奏，史书记他又奉宋命赴天雄军催曹利用出使。")],
      sources:[wang,chronicle,ministers],
    }),
    frame({
      phase:"action",heading:"车驾到了南城，高琼推动渡河",
      when:"1004年冬 · 真宗渡河登北城",area:"澶州南城 · 宋时黄河 · 澶州北城",
      bounds:crossing,view:twoCities,places:banks,
      caption:"南北城和旧河段均为示意 · 浮桥位置未定",
      lead:"蓝线示当时黄河夹在两城之间，车驾由南城向北过浮桥。",
      spoken:[
        line("现在推近澶州两城。北城一带已经打过仗。《长编》记辽将萧挞凛在城北受伤后死去，真宗当时还没到。议和的消息早已在传。"),
        line("真宗到了南城，有人请就停在那里。寇准说，隔着河，北城的军民不知道皇帝会不会来，心里会更不安。将领高琼也请走到北城。"),
        line("高琼催卫士把车辇推过浮桥。真宗渡河，登上北城门楼。史书说，城上的军士望见皇帝的仪仗，呼声传得很远。"),
      ],
      actions:[
        crossingRiver,
        light(["south","north"]),
        focus("north","battle-before-crossing","soldier","北城 · 真宗抵达前已经交战","《长编》把萧挞凛之死记在车驾到澶州之前",at("辽将萧挞凛在城北",6400),"blocked"),
        focus("south","south-city","official","真宗先驻南城","有人建议留在南城",at("真宗到了南城",14100)),
        focus("south","gao-asks","person","寇准、高琼请渡河","北城有人守寨，也有人等车驾",at("将领高琼也请",22400)),
        route(["south","ferry","north"],"dispatch","车驾自南城渡河北上",at("把车辇推过浮桥",26500),{traveler:"cart",travelMs:4600}),
        focus("north","north-city","fort","真宗登北城门楼","《宋史》《长编》均记军中欢呼",at("登上北城门楼",30000)),
      ],
      people:[person("高琼","北宋殿前都指挥使","支持寇准的渡河主张，并指挥卫士把车辇送过浮桥。"),
        person("萧挞凛","辽军将领","宋方史书多称挞览。《长编》记他在真宗抵达澶州前中伤身亡。")],
      sources:[chronicle,ministers,gao,archaeology],
    }),
    frame({
      phase:"action",heading:"关南地不给，谈判转到银绢",
      when:"景德元年十二月 · 澶州行宫与辽营",area:"澶州行宫 · 辽营方向 · 雄州",
      view:[115.12,35.78,8.2],places:[...dispatches,major[2]],
      caption:"双方往来按方向示意 · 辽营不点定",
      lead:"用双向虚线区分辽使递国书与宋使带着答复北去。",
      spoken:[
        line("辽使韩杞来到澶州，递上国书，再提归还关南。关南是后周时已收复的一带州地，雄州就在那一带。辽方要地，北宋不同意。"),
        line("真宗让曹利用带着答复再往辽营。地不给，银和绢可以谈。寇准临行前给曹利用定了数额的上限。"),
        line("曹利用在辽营谈到具体条件。王继忠也在那里见了他，转达辽方愿意以兄事宋的意思。曹利用和另一位辽使姚柬之再回澶州，条件基本谈妥。"),
      ],
      actions:[
        light(["north","south","liaoCamp"]),
        route(["liaoCamp","north","south"],"envoy","韩杞持国书到澶州",at("辽使韩杞来到澶州",500),
          {traveler:"letter",until:"真宗让曹利用带着答复",untilAt:14500}),
        steer("拉远，澶州在南，关南所涉的雄州在北。",[115.62,37.11,1.83],at("再提归还关南",3200)),
        light(["chan","xiong"],at("再提归还关南",3200)),
        focus("xiong","guannan","letter","辽方再索关南地","雄州是其中一个可定位的州城",at("雄州就在那一带",7000)),
        steer("回到澶州和辽营的往来方向。",[115.12,35.78,8.2],at("真宗让曹利用带着答复",14500)),
        route(["south","north","liaoCamp"],"dispatch","曹利用北往辽营",at("真宗让曹利用带着答复",14500),
          {traveler:"rider",until:"曹利用和另一位辽使",untilAt:31200}),
        focus("south","no-land","official","宋廷 · 地不给，银绢可议","寇准另向曹利用交代数额上限",at("地不给，银和绢可以谈",17800)),
        focus("liaoCamp","wang-talks","person","王继忠在辽营又见曹利用","转达辽方愿按兄弟之国来往",at("王继忠也在那里见了他",26300)),
        route(["liaoCamp","north","south"],"envoy","曹利用、姚柬之回澶州",at("曹利用和另一位辽使",31200),{traveler:"party"}),
        focus("south","terms-ready","tablet","使者再到澶州 · 条件谈定","下一步由两国使节交换誓书",at("条件基本谈妥",36500)),
      ],
      people:[person("韩杞","辽国使者","持国书入澶州行宫，再提出关南地要求。"),
        person("姚柬之","辽国使者","与曹利用一道到澶州，随后同宋使李继昌赴辽。部分宋史文献写作姚东之。"),
        person("曹利用","宋国议和使者","奉宋命拒绝割地，赴辽营商定岁币。")],
      sources:[chronicle,cao,treaty],
    }),
    frame({
      phase:"aftermath",heading:"交换誓书以后，军队怎么撤，银绢在哪交？",
      when:"1004年冬至1005年初 · 澶渊之盟",area:"澶州 · 河北 · 雄州",
      view:[115.48,37.17,1.75],
      lead:"先看澶州交换誓书，再沿辽军北撤的方向，找到每年交割的雄州。",
      spoken:[
        line("按谈定的条件，宋每年给辽白银十万两、绢二十万匹。双方按兄弟之国来往，沿边各守原来的疆界。银绢运到雄州交割。","resolution"),
        line("宋使李继昌带誓书同姚柬之赴辽，辽方又派丁振持誓书回宋。换成今天的公历，是一千零五年初，这份约定后来叫澶渊之盟。"),
        line("辽军往北撤，宋廷下令不要阻截归师。图上北边的州地并没有因为这份和约换成另一种颜色。"),
      ],
      actions:[
        light(["chan","xiong","daming"]),
        focus("chan","tribute-terms","tablet","岁给 · 白银十万两、绢二十万匹","关南没有割让，宋辽沿边各守原界"),
        focus("xiong","hand-over","chest","雄州 · 年度银绢交割处","誓书记三司派人运抵雄州",at("银绢运到雄州交割",10600)),
        steer("誓书送往辽营。丁振再南下，到陈桥一带见宋真宗。",[114.91,35.48,3.4],at("宋使李继昌带誓书",12100)),
        light(["liaoCamp","chenqiao"],at("宋使李继昌带誓书",12100)),
        route(["chan","liaoCamp"],"dispatch","李继昌持宋誓书赴辽",at("宋使李继昌带誓书",12100),
          {traveler:"letter",until:"辽方又派丁振",untilAt:16400}),
        route(["liaoCamp","chenqiao"],"envoy","丁振持辽誓书到陈桥",at("辽方又派丁振",16400),{traveler:"letter"}),
        focus("chan","covenant","tablet","交换誓书 · 澶渊之盟","景德元年十二月，换算公历为1005年初",at("一千零五年初",21200)),
        steer("拉远看辽军返北。宋廷下令不阻截归师。",[115.48,37.17,1.75],at("辽军往北撤",26800)),
        route(["chan","daming","bei","ying","liao"],"survivors","辽军向北撤出 · 方向示意",at("辽军往北撤",26800),
          {traveler:"garrison",travelMs:5300}),
        notice("双方仍守原有疆界。北撤线示辽军退回北方的大致方向。",at("没有因为这份和约",30600)),
      ],
      sources:[chronicle,treaty,ministers,chenqiaoTown],
    }),
    frame({
      phase:"aftermath",heading:"有居民逃回来，也还有人在等家人",
      when:"议和前后 · 逃归、放还与安抚",area:"澶州 · 临河观城一带 · 贝州与天雄军",
      bounds:talks,view:[115.15,36.01,1.42],
      places:[major[0],guide("hometowns","临河、观城","《长编》记这里的石兴等人由辽营逃回，未载逐人归路。"),major[1]],
      caption:"记下的是逃归、传令与安抚，路线取大致方向",
      lead:"拉回到辽军北撤前后，看看被掠、逃难和留在家的居民。",
      spoken:[
        line("议和还没定的时候，有几个居民已经从辽营逃了出来。史书留下一个名字，石兴。他和同伴原是临河、观城一带的居民，从营里脱身后让宋方知道了寨中的情形。","resolution"),
        line("辽军北撤后，一些骑兵还在乡里掳掠，贝州和天雄军的居民曾躲进城里。宋廷派澶州驿铺的小校华斌往辽营送信，请王继忠催辽方放还被掠的老幼。"),
        line("史书写了送信和放人的命令。哪一家等回了谁，哪一家一直没等到，这卷书没有逐户记下。"),
      ],
      actions:[
        light(["chan","hometowns","liaoCamp","daming"]),
        route(["liaoCamp","hometowns"],"supply","石兴等人从辽营逃归",at("从辽营逃了出来",1500),{traveler:"refugees",travelMs:3800}),
        focus("hometowns","shi-xing","resident","石兴 · 被掳后从辽营逃归","何承矩的奏报保留了他的名字",at("留下一个名字，石兴",4050)),
        focus("daming","still-unsafe","house","撤军之后，仍有人避进城","贝州、天雄军报告乡里仍有骚扰",at("居民曾躲进城里",21300),"blocked"),
        route(["chan","liaoCamp"],"dispatch","华斌送信，请放回被掠老幼",at("小校华斌往辽营送信",26600),{traveler:"letter",travelMs:4600}),
        focus("liaoCamp","hua-bin","letter","华斌 · 从澶州带去手诏","请王继忠催辽方放回被掠居民",at("催辽方放还被掠的老幼",30700)),
      ],
      people:[person("石兴","临河、观城一带的居民","与数人从辽营逃归，地方官把他们所说的营中情形报告朝廷。"),
        person("华斌","澶州驿铺小校","奉命乘驿带手诏赴辽营，请王继忠转达放回被掠老幼的要求。")],
      sources:[chronicle,ministers],
    }),
    frame({
      phase:"aftermath",heading:"牛马、边市和返乡的人",
      when:"1005年以后 · 边地恢复来往",area:"雄州 · 澶州 · 开封与江南",
      bounds:[109,29,123,41],view:[115.35,37.26,1.74],
      lead:"从雄州看边市，再回到濮阳和开封，接向下一段城镇生活。",
      spoken:[
        line("河北有些地方战后缺耕牛。宋廷免去商人运来出售的耕牛的税。毕士安又安排边地归还越界得来的牛马，恢复交易，招流亡的人回来。","resolution"),
        line("对边民来说，这些事关系到能不能回到村里、用什么耕田。王继忠自己后来也曾托使者请求回宋，宋真宗以盟约为由没有答应。"),
        line("今天濮阳县新华街还立着回銮碑，讲的就是这段旧事。地图从澶州退回开封，再向江南看。下一段讲开封与苏州，看看有人怎样办义庄，给过不下去的人留下一处可以领米的地方。","memory"),
      ],
      actions:[
        light(["xiong","chan","bian"]),
        focus("chan","ox-tax","ox","河北缺耕牛 · 贩卖耕牛免税","《长编》所记的灾后措施",at("免去商人运来出售的耕牛的税",5150)),
        focus("xiong","border-markets","coin","边地 · 归还牛马，恢复交易","招回流亡者，史书没有每户的去向",at("归还越界得来的牛马",10000)),
        focus("xiong","wang-remains","letter","王继忠托使者请归","宋真宗以誓书已约定为由没有答应",at("王继忠自己后来",22000)),
        focus("chan","remembered","stele","濮阳旧城 · 回銮碑","现位于濮阳县新华街，图标取旧城区域",at("新华街还立着回銮碑",30000)),
        steer("从黄河转到开封，再从开封往江南看。",[117.0,33.97,1.65],at("地图从澶州退回开封",32900)),
        light(["jiangnan"],at("再向江南看",36700)),
        focus("jiangnan","next-estate","grain","下一个主题 · 从开封到苏州","范氏义庄用田产收益扶助族人",at("有人怎样办义庄",42000)),
      ],
      people:[person("毕士安","主管战后边地恢复的宰相","更换边将，又令归还牛马、开放边市、招流亡者。"),
        person("王继忠","留在辽地的传信人","后来托赴辽的宋使请求回归，未获宋廷同意。")],
      nextTheme:{id:"emotion-ed-bi-sheng",label:"接看开封与苏州"},
      sources:[chronicle,ministers,wang,stele],
    }),
  ];
}
