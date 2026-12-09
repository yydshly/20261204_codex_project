export const fanEstateId = "emotion-middle-fan-estate";

const rules = ["《范文正公集》所附《建立义庄规矩》· 初定章程与治平元年奏状","https://www.shidianguji.com/book/SBCK192/chapter/SBCK192_585"];
const essay = ["钱公辅《义田记》· 置田、分米与掌管","https://www.shidianguji.com/book/SBCK192/chapter/SBCK192_603"];
const record = ["《宋史》卷三一四 · 范仲淹、范纯仁传","https://zh.wikisource.org/wiki/宋史/卷314"];
const dreamBrook = ["镇江日报 · 镇江梦溪园与《梦溪笔谈》","https://www.zgjssw.gov.cn/shixianchuanzhen/zhenjiang/202308/t20230830_8066358.shtml"];
const local = ["苏州市地方志工作办公室 · 范庄前与义庄旧址","https://dfzb.suzhou.gov.cn/dfzb/jxgs/202606/d4f3a29db1354311876e3ed1c32a0552.shtml"];
const gazetteer = ["苏州市方志馆 · 苏州义庄及范氏遗存","https://dfzb.suzhou.gov.cn/dfzb/szdq/202405/4dedac83796e451ca21c8d631c8e712e.shtml"];
const stele = ["范氏义庄申严规式记 · 范之柔立石与义庄修复","https://www.shidianguji.com/book/SBCK192/chapter/SBCK192_605"];
const later = ["《范文正公集》所附续定规矩 · 范之柔奏状","https://www.shidianguji.com/book/SBCK192/chapter/1ku04ak1voe17"];
const canal = ["中国水利水电出版社水利知识服务 · 中国古代运河","https://www.shuizhishi.cn/c/2020-04-09/524100.shtml"];
const xiangyi = ["复旦大学中国历史地理信息系统 · 襄邑县","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_82164"];
const temple = ["苏州市园林和绿化管理局 · 天平山及范氏石刻","https://ylj.suzhou.gov.cn/szsylj/ylwh/201908/94b2b4a313bb49748f47e4a9d83a2854.shtml"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  song:place("",115.47,35.56),
  chanzhou:place("澶州 · 今濮阳一带",115.044,35.709),
  kaifeng:place("东京开封",114.35,34.80),
  suixian:place("襄邑 · 今睢县一带",115.07,34.45),
  songzhou:place("宋州 · 今商丘一带",115.65,34.39),
  sizhou:place("泗州 · 汴水入淮处",118.04,32.92),
  huaian:place("楚州 · 今淮安一带",119.15,33.51),
  yangzhou:place("扬州",119.42,32.39),
  jingkou:place("京口 · 今镇江",119.45,32.20),
  changzhou:place("常州",119.97,31.78),
  suzhou:place("苏州",120.62,31.30),
  field:place("苏州近郭义田 · 示意",120.49,31.37),
  estate:place("义庄 · 范庄前一带",120.616,31.311),
  homes:place("诸房领米 · 示意",120.72,31.29),
  nearby:place("乡邻及外亲 · 示意",120.73,31.37),
  tianping:place("天平山 · 白云寺一带",120.51,31.28),
}};

const region = [111.8,28.6,123.7,38.3];
const jiangnan = [118.0,29.7,122.2,33.5];
const cityBounds = [120.34,31.10,120.88,31.52];
const fromNorth = [116.53,34.25,1.44];
const city = [120.648,31.313,1.38];
const fromCapital = [117.12,33.11,1.45];
const polity = {
  labelsOnly:true,replaceTerritories:true,references:[
    {place:"song",name:"北宋",shape:{year:1100,id:"Northern Song"},color:"#526d5a"},
  ],
};

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const clear = timing => ({type:"focus-clear",...timing});
const guide = (place,label,description,source=rules) =>
  ({place,label,title:scene.places[place].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:3800,...timing,...visual,
});
const chain = (rows,active,timing={}) => ({type:"person-chain",place:"estate",rows,active,...timing});

const places = [
  guide("kaifeng","开封","北宋称东京。汴河从这里向东南接江淮水路。",canal),
  guide("suzhou","苏州","位于长江以南、太湖以东，苏州近郭的义田为范氏义庄供给收入。",local),
  guide("estate","范氏义庄","范庄前的现存旧址位于苏州古城，图标取所在街巷一带。",local),
];
const localPlaces = [
  guide("field","义田","范纯仁奏称义田在苏州吴县、长洲县。图中田块只示意收入来源。"),
  places[2],
  guide("homes","领米各房","以房为单位按计入簿内的人口核领。图中位置用于讲解记账和发放。"),
];
const flow = [
  {name:"义田",event:"佃耕后缴租米"},
  {name:"义庄",event:"收租米、记庄簿"},
  {name:"各房",event:"按人口数核领"},
];
const allowances = [
  {name:"常额",event:"满五岁计入人口"},
  {name:"婢仆",event:"各房另有米额"},
  {name:"出仕",event:"按去任、留家区分"},
];
const shortage = [
  {name:"口粮",event:"先按月发米"},
  {name:"丧葬",event:"储粮有余先支"},
  {name:"其余",event:"再婚嫁、后冬衣"},
];

function frame({phase,heading,when,area,lead,spoken,view=fromNorth,bounds=region,
  mapPlaces=places,caption="地名取区域 · 水路只示走向",...visual}) {
  return {
    phase,scene,map:"kaifeng",heading,orientation:{when,area,eraLabel:"北宋"},spoken,caption,
    physical_map:true,contextMap:polity,
    regionalCamera:{id:fanEstateId,bounds,start:view},
    mapGuide:{opening:lead,places:mapPlaces},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),
    ...visual,
  };
}

export function fanEstateEpisode({afterBiSheng=false}={}) {
  const opening = afterBiSheng ? {
    heading:"从润州到苏州，看看范家的义田",
    when:"北宋 · 东京与江南",area:"润州 · 开封 · 苏州",
    lead:"接上毕昇篇的润州，然后从北宋京城开封沿汴河、淮河和江南运河辨认苏州。",
    start:"上一段在润州，沈括把毕昇做活字的办法记进了书里。接下来要去苏州。先把视线移回开封，再沿着连起京城与江南的水路，去看范仲淹怎样把田里收的米长期送给需要接济的人。",
    startPlace:"jingkou",cue:"先把视线移回开封",
    focus:focus("jingkou","bi-sheng-handoff","book","润州 · 今镇江","上一站，沈括在这里著述"),
    guidance:"先看西北的开封，再沿水路往东南",
    sources:[dreamBrook,canal,local,rules],
  } : {
    heading:"从澶州回开封，再沿运河到苏州",
    when:"澶渊之盟以后 · 北宋东京与江南",area:"澶州 · 开封 · 淮河 · 苏州",
    lead:"先找黄河边的开封，再顺汴河、淮河、江南运河看苏州。",
    start:"上一段讲澶州罢兵。那时有边民逃回宋境，也有人等着回家。镜头从澶州向西南移到开封，看看北宋还有一处地方，怎么把米长期送到需要的人手里。",
    startPlace:"chanzhou",cue:"从澶州向西南移到开封",
    focus:focus("chanzhou","chanzhou-handoff","fort","澶州 · 前一篇的宋辽边地","罢兵后，安抚和返乡仍要继续"),
    guidance:"向西南看开封。蓝线接着沿运河向江南。",
    sources:[canal,local,rules],
  };
  return [
    frame({
      phase:"opening",heading:opening.heading,when:opening.when,area:opening.area,lead:opening.lead,
      spoken:[
        line(opening.start,"context"),
        line("开封是北宋的都城，叫东京。沿汴河向东南，从泗州一带进淮河，再走淮扬水路，到扬州附近渡过长江。"),
        line("顺江南运河再往东南，太湖东面就是苏州。范仲淹的义庄就办在这里，用的是苏州本地的田租。"),
      ],
      actions:[
        light([opening.startPlace,"kaifeng"]),
        opening.focus,
        steer(opening.guidance,fromCapital,at(opening.cue,6200)),
        focus("kaifeng","capital","fort","东京 · 今开封","汴河由此向江淮，沟通北宋都城与南方",at("开封是北宋的都城",15500)),
        light(["sizhou","huaian","yangzhou"],at("沿汴河向东南",19500)),
        route(["kaifeng","suixian","songzhou","sizhou","huaian","yangzhou"],"envoy","汴河接淮河，再向扬州",at("沿汴河向东南",19500),
          {traveler:"boat",water:true,travelMs:5900}),
        light(["jingkou","changzhou","suzhou"],at("顺江南运河",28000)),
        route(["yangzhou","jingkou","changzhou","suzhou"],"envoy","过长江，沿江南运河到苏州",at("顺江南运河",28000),
          {traveler:"boat",water:true,travelMs:4400}),
        focus("suzhou","suzhou","house","苏州 · 太湖东面的城","这座义庄从本地义田取得租米",at("就是苏州",31400)),
      ],
      sources:opening.sources,
    }),
    frame({
      phase:"action",heading:"范仲淹为什么把积下的钱换成田？",
      when:"1049—1050年 · 买田与定规",area:"苏州 · 吴县、长洲县",
      bounds:jiangnan,view:[119.88,31.55,1.64],mapPlaces:localPlaces,
      caption:"田在吴、长两县 · 点位示意",
      lead:"从苏州城看到近郊。先认清义田，再看立下的庄规。",
      spoken:[
        line("范仲淹的家族在苏州。《宋史》写他幼年丧父，求学时粮食不够，曾靠粥度日。后来他做了朝廷的参知政事，也就是辅佐皇帝处理政务的副相。"),
        line("钱公辅说，范仲淹做大官以前就想帮族里缺衣少粮的人，当时力有不逮。后来有了俸禄积蓄，才在苏州城近郊买下约千亩田，留给族中各房。"),
        line("苏州地方志记置田在一千零四十九年前后。次年，他把按口领米、冬衣和婚丧等办法写进规矩。田有租，庄有章，每年可以接着供给。"),
      ],
      actions:[
        light(["suzhou","estate"]),
        focus("suzhou","who","official","范仲淹 · 苏州吴县人","曾任参知政事，《宋史》记他少时求学清贫"),
        steer("把视线放到苏州近郊。义田分布在吴、长两县。",[120.53,31.32,2.38],at("在苏州城近郊买下",16500)),
        light(["field"],at("在苏州城近郊买下",16500),{symbol:"region",tone:"envoy"}),
        focus("field","purchase","stalk","近郊置义田 · 约千亩","钱公辅记千亩，范纯仁奏称十余顷",at("买下约千亩田",19200)),
        focus("estate","establish","book","1050年 · 初定义庄规矩","口粮、冬衣、婚嫁和丧葬均有章程",at("写进规矩",34400)),
      ],
      people:[person("范仲淹","北宋官员、范氏义庄创办者","籍属苏州吴县。买田充作义田，令族中各房依章分享田租。"),
        person("钱公辅","北宋《义田记》作者","记范仲淹显达以前已有助族之志，所得俸赐后来帮助他实现这一想法。")],
      sources:[record,essay,rules,local],
    }),
    frame({
      phase:"action",heading:"田租怎样变成各房的口粮？",
      when:"1050年起 · 按年收租、按月领粮",area:"苏州近郊义田 · 义庄 · 各房",
      bounds:cityBounds,view:city,mapPlaces:localPlaces,
      caption:"田、庄、各房点位示意",
      lead:"从田地沿米袋图标看收入，再看账簿怎样把口粮发到各房。",
      spoken:[
        line("先看城郊的田。耕种这些田的佃户交租，庄里收到的是租米。这些米先作为义庄的收入入账，既用来给粮，也把应存的部分留作储粮。"),
        line("要发多少，按各房的人口算。《义庄规矩》定每口每天一升白米。若发糙米，临时按规矩加折。一升是宋代量米的单位。"),
        line("领米以每房为单位。到月底，各房拿自己的领米历子去核领，掌管人也另有一册簿，写着各房该领多少。谁家添人减人，得及时上簿。"),
      ],
      actions:[
        {type:"field-plot",place:"field"},
        light(["field","estate","homes"],{},{tone:"envoy"}),
        chain(flow,0),
        route(["field","estate"],"supply","田租以米交到义庄",at("佃户交租",3800),
          {traveler:"grain",travelMs:4100}),
        chain(flow,1,at("作为义庄的收入入账",9200)),
        steer("租米入庄簿。庄里一边留储粮，一边按册定各房米额。",city,at("作为义庄的收入入账",9200)),
        {type:"evidence",place:"estate",symbol:"grain",label:"每口日米一升 · 白米",...at("每口每天一升白米",14500),
          until:"领米以每房为单位",untilAt:24300},
        chain(flow,2,at("到月底，各房拿自己",26900)),
        route(["estate","homes"],"supply","月底 · 各房按册领米",at("各房拿自己的领米历子",27400),
          {traveler:"grain",travelMs:5000}),
        steer("一份领米历子在各房，一份底簿在掌管人手里。",city,at("掌管人也另有一册簿",31500)),
      ],
      sources:[rules,essay],
    }),
    frame({
      phase:"action",heading:"谁能按例领米？",
      when:"北宋初定规矩 · 户房与人口名册",area:"苏州 · 范氏义庄",
      bounds:cityBounds,view:city,mapPlaces:localPlaces,
      caption:"按皇祐二年庄规",
      lead:"先看范氏各房的口粮常额，再看婢仆和出仕子弟的单列规定。",
      spoken:[
        line("常例先看范氏各房。初订规矩写明，男女满五岁计入人数。各房按簿上的人数合领，冬衣还有按年龄分给的办法。"),
        line("婢仆也被写进规矩。每房可代领一口米，有条件的年长女使另有给米条文。这些条款写下了当时同一户里不同人的份额。"),
        line("出仕的人也有条件。钱公辅记，离家去做官便停给，在家等候任命还能按例领。婚丧各有条目，口粮仍是最经常发的。"),
      ],
      actions:[
        light(["estate","homes"]),
        chain(allowances,0,at("常例先看范氏各房",300)),
        route(["estate","homes"],"supply","各房按册合领",at("各房按簿上的人数合领",5800),
          {traveler:"grain",travelMs:3600}),
        steer("男女满五岁计入常额。冬衣按年龄分给。",city,at("男女满五岁计入人数",3200)),
        chain(allowances,1,at("每房可代领一口米",13100)),
        steer("婢仆有另列的米额，年长女使适用专项条件。",city,at("有条件的年长女使",16600)),
        chain(allowances,2,at("出仕的人也有条件",22700)),
        steer("在家待任按例领取，赴任后的给付依具体条文办理。",city,at("钱公辅记",24100)),
      ],
      people:[person("苏州范氏各房","按庄规领取口粮的家户","各房持历子按月核领。初订规矩记有各类受助人的条件，钱公辅没有逐户写下姓名。")],
      sources:[rules,essay],
    }),
    frame({
      phase:"action",heading:"碰到歉收，先留哪一份？",
      when:"北宋初定规矩 · 丰年留粮，荒年有缓急",area:"苏州 · 义庄储粮与各房",
      bounds:cityBounds,view:city,mapPlaces:localPlaces,
      caption:"按初订庄规 · 储粮无确数",
      lead:"先看丰年的储粮，再沿顺序看灾年保住哪一份。",
      spoken:[
        line("义庄也怕田里减产。庄规说，丰年先留够两年的口粮。米存久了怕坏，可以等秋收以后卖出陈粮，换回新米接着储。"),
        line("真遇到凶年，先按月发口粮。超过两年口粮储备的部分若还有余，先给丧葬，再给婚嫁，最后才给冬衣。"),
        line("如果同时有好几房来请领，余粮又少，可以由各房商量，各给一部分。若仍不够，就按事情的缓急先后发。"),
      ],
      actions:[
        light(["field","estate","homes"],{},{tone:"envoy"}),
        focus("estate","stock","grain","丰年 · 留够两年口粮","若储米将陈，可待秋成后置换新米"),
        route(["field","estate"],"supply","丰年留粮入庄",at("丰年先留够",2600),{traveler:"grain"}),
        clear(at("真遇到凶年",11200)),
        chain(shortage,0,at("先按月发口粮",12100)),
        route(["estate","homes"],"supply","凶年照发各房口粮",at("先按月发口粮",12100),{traveler:"grain"}),
        chain(shortage,1,at("先给丧葬",17200)),
        chain(shortage,2,at("再给婚嫁",19000)),
        steer("余粮少时由各房商量份额，仍不足再按庄规排先后。",city,at("各房商量，各给一部分",24200)),
      ],
      sources:[rules,essay,gazetteer],
    }),
    frame({
      phase:"action",heading:"乡邻遇急难，也有一条求助的路",
      when:"北宋初定规矩 · 族外急难与合议",area:"苏州近郭 · 义庄",
      bounds:cityBounds,view:city,mapPlaces:[...localPlaces.slice(1),
        guide("nearby","急难求助","庄规允许乡邻、外姻亲戚在急难或饥年经诸房核实后，酌情受助。")],
      caption:"急难求助 · 过程示意",
      lead:"看出两条不同的领米路。各房常额看名簿，急难求助看诸房核实。",
      spoken:[
        line("平日按月领的米，主要供范氏各房。不过庄规也写到乡邻和外姓亲戚。家里突然陷入急难，或遇到饥年过不下去，可以求助。"),
        line("怎么给？各房要一起查实，再从义田米里看情况支援。图上这条虚线，画的是他们向义庄求助的方向。"),
        line("现在留下来的是这条规矩，没有每户的发放账。哪些人来求过助、最后拿到多少米，史料记得很少。"),
      ],
      actions:[
        light(["estate","homes"],{},{tone:"envoy"}),
        route(["estate","homes"],"supply","各房 · 按簿领用",at("主要供范氏各房",2500),{traveler:"grain"}),
        light(["nearby"],at("写到乡邻和外姓亲戚",5300),{tone:"envoy",symbol:"region"}),
        focus("nearby","neighbours","resident","乡邻、外亲 · 急难可求助","贫窘急难或饥年无法度日，可请诸房酌济",at("家里突然陷入急难",7300)),
        route(["nearby","estate"],"planned","急难求助 · 各房合议查实",at("各房要一起查实",12800),{traveler:"direction"}),
        focus("estate","verification","tablet","诸房查实以后 · 酌情支援","田租米里可以拨出一部分济急",at("从义田米里看情况支援",16400)),
        steer("庄规给了求助的办法，逐户受助情况少有记录。",city,at("没有每户的发放账",21000)),
      ],
      sources:[rules,essay],
    }),
    frame({
      phase:"aftermath",heading:"范纯仁把义庄的争议带到朝廷",
      when:"1052年以后 · 治平元年奏准官府受理",area:"襄邑 · 东京开封 · 苏州义庄",
      bounds:region,view:fromCapital,
      mapPlaces:[...places.slice(0,2),guide("suixian","襄邑","北宋属开封府，治所约在今河南睢县。范纯仁从此任上奏事。",xiangyi)],
      caption:"奏状与札付 · 方向示意",
      lead:"从苏州移回开封府。看范纯仁如何请朝廷给苏州官府一个受理依据。",
      spoken:[
        line("范仲淹去世后，范纯仁、范纯礼等家人续订规矩。平时由各房共同推举一名族中子弟管账和发放。可有人不守庄规，掌管人和各房也有处理不了的事。","resolution"),
        line("一千零六十四年，范纯仁正在开封府的襄邑县做官。襄邑是今天河南睢县一带。他上奏说，有些子弟不守规矩，州县原来缺少受理的依据。"),
        line("范纯仁请朝廷允许苏州官府受理这些争议。朝廷同意，发文让苏州照办。往后收租、留粮、查簿还是义庄里的人做，真有违约纠纷，可以到官府申理。"),
      ],
      actions:[
        light(["kaifeng","suixian","estate"]),
        focus("estate","successors","book","范纯仁、范纯礼 · 续订规矩","族中按规矩选人管理收支",at("范纯仁、范纯礼等家人续订",1800)),
        steer("开封府辖襄邑县。从苏州到开封，先看奏状入京。",[114.94,34.71,3.3],at("开封府的襄邑县做官",15500)),
        focus("suixian","fan-chunren","official","1064年 · 范纯仁在襄邑任上","上奏说明，族中遇到不守规矩的情形",at("襄邑是今天河南睢县",18100)),
        route(["suixian","kaifeng"],"dispatch","范纯仁上奏",at("他上奏说",21000),{traveler:"letter",travelMs:2900}),
        steer("从开封看朝廷发文到苏州。义庄的日常仍归族内掌管。",fromCapital,at("朝廷同意，发文让苏州照办",29300)),
        route(["kaifeng","estate"],"dispatch","朝廷札付苏州按请受理",at("朝廷同意，发文让苏州照办",29300),
          {traveler:"letter",travelMs:5200}),
        focus("estate","official-recognition","tablet","苏州官府 · 有了受理依据","朝廷准许处理诸房违反义庄规矩的纠纷",at("可以到官府申理",37400)),
      ],
      people:[person("范纯仁","范仲淹次子、后继维护义庄者","治平元年在襄邑任上奏请苏州官府受理违约争议，获准。"),
        person("范纯礼","范仲淹三子、参与续订庄规者","苏州地方志记他与范纯仁续增规条，使义庄接续运转。")],
      sources:[rules,record,local,xiangyi],
    }),
    frame({
      phase:"aftermath",heading:"庄舍毁过，后来又有人把规矩刻到石上",
      when:"北宋初规之后 · 南宋修庄与今日寻迹",area:"苏州范庄前 · 天平山白云寺",
      bounds:region,view:[120.46,31.34,9.2],
      mapPlaces:[places[2],guide("tianping","天平山","范氏文集中记有将历次庄规刻石置于天平山白云寺祠旁的安排。",temple)],
      caption:"义庄旧址与天平山",
      lead:"城里的范庄前留下义庄旧址，向西到天平山看族人如何留存庄规。",
      spoken:[
        line("到了南宋，范之柔上奏说，战乱毁了庄屋，部分义田还在。他与兄长范良器等人着手修复义庄，补定规矩。有家可住、有米可发，这些事还得有人一项项接起来。","resolution"),
        line("范氏后人还把初订和续订的规矩编在一起，刻成石碑。文集记载放在天平山白云寺祠堂旁的安排。今天苏州范庄前也留着义庄旧址。","memory"),
        line("从范庄前再回望开封，日子困难的人并不只在宗族里。有人能按庄规领到粮，也有人得让朝廷先看见他们的处境。开封的郑侠，后来就把城外的流民画到了纸上。","memory"),
      ],
      actions:[
        light(["suzhou","estate","tianping"],{},{tone:"envoy"}),
        focus("estate","rebuild","house","南宋 · 范之柔、范良器修复义庄","庄宅经兵火，家族后人修屋、补规约",at("与兄长范良器等人着手修复",7300)),
        route(["estate","tianping"],"dispatch","义庄规矩刻石留传",at("刻成石碑",20300),
          {traveler:"direction",travelMs:3300}),
        focus("tianping","carved-rules","stele","天平山 · 白云寺祠堂旁","《范文正公集》记载刻规立石的安排",at("天平山白云寺祠堂旁",23600)),
        focus("estate","present-estate","house","今日范庄前 · 义庄旧址","仍可在苏州古城找到其所在街巷",at("范庄前也留着义庄旧址",27200)),
        steer("苏州义庄之外，另一篇回到开封，看郑侠记下的流民。",fromCapital,at("从范庄前再回望开封",31200)),
        light(["kaifeng"],at("开封的郑侠",38000),{tone:"envoy"}),
        focus("kaifeng","zheng-link","book","开封 · 郑侠与《流民图》","苏州义庄之外，另一段史事留下了城外流民的处境",at("开封的郑侠",38000)),
      ],
      people:[person("范之柔、范良器","南宋范氏后辈","考订规约并修复旧庄，范之柔又奏请地方官继续按前例受理违约争议。")],
      relatedStories:[{id:"emotion-middle-zheng-refugees",label:"接读郑侠与《流民图》"}],
      sources:[rules,later,stele,local,temple,["《宋史》卷三二一 · 郑侠传","https://zh.wikisource.org/zh-hans/宋史/卷321#郑侠"]],
    }),
  ];
}
