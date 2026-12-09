import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const baziId = "emotion-ed-bazi-army";
export const baziTitle = "八字军 · 从共城西山到顺昌";

const su = ["苏轼《前赤壁赋》","https://zh.wikisource.org/zh-hans/前赤壁賦"];
const wang = ["《宋史》卷三六八 · 王彦传","https://zh.wikisource.org/zh-hans/宋史/卷368#王彦"];
const gao = ["《宋史》卷二四 · 高宗纪，商丘即位与移驻扬州","https://zh.wikisource.org/zh-hans/宋史/卷024"];
const conduct = ["《三朝北盟会编》卷一九八 · 续觱《王彦行状》","https://zh.wikisource.org/zh-hans/三朝北盟会编/卷198"];
const annals = ["《建炎以来系年要录》卷十五 · 王彦与宗泽","https://zh.wikisource.org/zh-hans/建炎以来系年要录/卷015"];
const hills = ["《读史方舆纪要》卷四十九 · 辉县与共城西山","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷四十九#輝縣"];
const liu = ["《宋史》卷三六六 · 刘锜传，入顺昌与军民守城","https://zh.wikisource.org/zh-hans/宋史/卷366#刘锜"];
const integration = ["梁伟基《宋高宗时期三衙的重建与发展》 · 香港中文大学","https://www.cuhk.edu.hk/ics/journal/articles/v49p333.pdf#page=15"];
const voyage = ["《中兴战功录》· 刘锜在颍上舍舟趋顺昌","https://zh.wikisource.org/zh-hans/中興戰功錄#劉錡順昌府（屬京北路）"];
const waterways = ["中国世界文化遗产监测预警总平台 · 宋代江淮运河","https://www.wochmoc.org.cn/contents/29/681.html"];
const huaiyuan = ["怀远县政府 · 涡河入淮处","https://www.ahhy.gov.cn/zjhy/jzyg/index.html"];
const shunchang = ["安徽师范大学历史学院 · 阜阳刘公祠与顺昌旧城","https://history.ahnu.edu.cn/info/1125/6747.htm"];
const li = ["李清照《金石录后序》","https://zh.wikisource.org/zh-hans/金石錄後序_(李清照)"];

const loc = (name,coords,source,description,labelSide) =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0]});
const places = {
  huangzhou:loc("黄州 · 上一站",[114.874,30.449],su,"上一篇的写作地。本篇由此拉远，转到四十多年后的开封。","left"),
  kaifeng:loc("东京开封 · 北宋旧都",[114.34,34.80],gao,"靖康时失守。金军北撤后，南宋在此设留守司，宗泽曾在这里守城。","left"),
  shangqiu:loc("应天府 · 今商丘",[115.65,34.39],gao,"1127年赵构在这里即位，后来又移驻扬州。","right"),
  southBank:loc("黄河南岸 · 渡河方位",[114.13,34.91],wang,"史载向北渡黄河，没有交代这一段确切渡口。点位只用于解释方位。","left"),
  oldRiver:loc("宋时黄河 · 河道示意",[114.66,35.48],hills,"黄河多次改道。线形沿用本项目宗泽篇的宋时走向示意。","right"),
  xinxiang:loc("新乡 · 今河南新乡一带",[113.864,35.302],wang,"宋军一度收复卫州新乡县，之后遭金军围迫。点位为县城一带，营垒确址未详。","right"),
  gongcheng:loc("共城西山 · 今河南辉县西北一带",[113.747,35.521],hills,"王彦退守的太行山区。《读史方舆纪要》将西山联系到苏门山，图标区域约位。","left"),
  hedong:loc("河东 · 今山西中南部参照",[112.30,36.65],annals,"两河之一。这里标大致方位，无法定位来附者各自的寨址和行军路。","left"),
  hebei:loc("河北诸州 · 今冀南豫北参照",[114.62,36.68],annals,"宋代河北诸州包括今冀南、豫北等地。标记为方向参照。","right"),
  huazhou:loc("滑州 · 今河南滑县一带",[114.55,35.59],conduct,"《行状》记张伟等人在滑州一带留戍。点位取州治一带，沿河驻点未详。","right"),
  yangzhou:loc("扬州 · 赵构驻地",[119.42,32.39],conduct,"王彦只带少量亲兵赴扬州，向宰相陈说北进之议。","right"),
  shaozhou:loc("邵州 · 今湖南邵阳",[111.46,27.24],conduct,"王彦离军后任知邵州，1139年卒于邵州。","left"),
  linan:loc("临安 · 今杭州",[120.16,30.25],liu,"1140年，刘锜带军士、眷属和行装从这里启程。","right"),
  canalBend:loc("江南运河 · 水道示意",[120.51,30.88],waterways,"江南水道的折线参照，非史书记载的停靠点。","right"),
  changjiangLink:loc("长江 · 水道示意",[119.43,32.24],waterways,"沿长江和淮扬运河相接的方位示意。","right"),
  huaiLink:loc("淮河 · 水道示意",[118.50,33.02],waterways,"由江淮运河转到淮河的方向参照。","right"),
  wokou:loc("涡口 · 涡河入淮一带",[117.21,32.97],liu,"《刘锜传》记所部行至涡口。点位是今安徽怀远一带的入淮方位参照。","right"),
  yingshang:loc("颍上 · 今安徽颍上县一带",[116.26,32.654],voyage,"《中兴战功录》说刘锜和将佐在颍上舍舟，先走陆路到顺昌。下船处未详。","left"),
  shunchang:loc("顺昌 · 今安徽阜阳",[115.81,32.895],shunchang,"顺昌府治所在地。点位示城址一带。陈规在此任知府。","left"),
  ying:loc("颍河 · 顺昌城外参照",[116.067,32.812],liu,"史书记颍河在顺昌城外。地图以现代河道示意方向。","right"),
  qingzhou:loc("青州 · 今山东青州",[118.48,36.685],li,"战事逼近时李清照曾携带部分收藏南行，青州旧藏后来毁于兵火。","right"),
};

const region = (place,name,coords,year,id,color) => ({place,name,coords,shape:{year,id},color,idleLabel:name});
const oldRealms = [
  region("northSong","北宋旧域",[112.7,32.3],1100,"Northern Song","#64766a"),
  region("jin","金",[117.8,41],1126,"Great Jin","#965139"),
];
const realms = [
  region("jin","金 · 北方",[116.3,39],1139,"Great Jin","#945333"),
  region("song","南宋 · 江南",[117.8,28.7],1139,"Southern Song","#426a5c"),
  region("xia","西夏",[105.1,38.2],1100,"Western Xia","#857445"),
];
const wide = [105,25.2,124,42.2];
const local = [112.65,34.45,115.25,36.12];
const rallies = [110.9,34.55,116,37.25];
const south = [109.2,25.8,122.3,35.7];
const chang = [114.15,31.55,118.1,35.25];
const last = [110.9,30.7,121.3,38.4];
const base = {
  map:"linan",mapLayout:"bazi-army",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/song-bazi-army.svg",cellSize:96,columns:3,
    roles:["wang-yan","zhang-suo","zong-ze","liu-qi","chen-gui","xu-qing"],caption:"南宋人物身份示意"},
};
const camera = (id,bounds,start,locatorOverview,references=realms) => ({
  regionalCamera:{id:baziId+"-"+id,bounds,start},
  contextMap:{labelsOnly:true,references,locatorOverview},
});
const river = cue => ({type:"river-feature",cue,place:"oldRiver",tone:"river",schematic:true,
  coordinates:[[113.25,35.0],[113.66,35.06],[114.10,35.08],[114.38,35.19],[114.59,35.42],[115.03,35.69]],
});
const pin = (cue,place,label,owner="song") => ({type:"city-control",cue,place,owner,label});
const person = (cue,place,name,role,detail,slot="commander",until) =>
  ({...character(cue,place,name,role,detail,until),slot});
const move = (cue,path,direction,tone="envoy",traveler="column",until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4400});
const turn = (cue,view,guidance) => ({...callout(cue,guidance),view});
const clear = cue => ({type:"focus-clear",cue});
const camp = (cue,site,caption) => ({type:"stronghold",cue,place:site,layout:"walled-city",commander:true,caption});
const state = (cue,place,state,caption) => ({type:"stronghold-state",cue,place,state,caption});
const strip = (kind,title,steps) => ({
  kind,title,minWidth:210,topFirst:true,steps:steps.map(([name,symbol])=>({name,symbol})),
});
const step = (cue,step,note) => ({type:"story-strip",cue,step,note});
const nextStory="li-qingzhao-jinshi";

export function baziEpisode(quote) {
  return episode(places,[
    {
      ...base,...camera("turn-of-era",wide,[115.2,32.9,1.08],"黄州往北 · 开封与商丘",[...oldRealms,...realms.slice(1)]),
      initialTerritories:["northSong","jin","xia"],map:"kaifeng",next_map:"linan",cutCue:"赵构在应天府即位",cutAfter:20600,
      phase:"opening",when:"1082 → 1127年 · 北宋到南宋",area:"黄州 / 开封 / 商丘",
      heading:"黄州篇在长江边收尾，四十多年后北方变了",
      opening:"从黄州拉远看开封和商丘。两幅疆域分别作为北宋旧域和南宋初立的参考。",
      caption:"1100年例 · 北宋旧域参照",
      afterCaption:"建炎初年 · 江南色块示南宋逐步稳住的地区",
      sites:["huangzhou","kaifeng","shangqiu"],
      spoken:[
        say("上篇在长江边的黄州，苏轼写下《赤壁赋》。把地图拉远，向北看开封。四十多年后，灭了辽的金军攻进这座北宋都城。徽宗和钦宗被带往北方。","context"),
        say("一一二七年，赵构在应天府即位，也就是开封东南的商丘。南宋从这里建立。北方许多州县还在交战。这次，我们跟着一支奉命渡黄河的队伍，看他们打散以后怎么又聚起来。","resolution"),
      ],
      actions:[
        pin(null,"huangzhou","黄州 · 上一站","memory"),
        turn("向北看开封",[114.7,34.78,1.26],"向北辨认北宋旧都"),
        pin("金军攻进","kaifeng","开封 · 靖康时失守","jin"),
        pin("赵构在应天府即位","shangqiu","应天府 · 南宋初立"),
        turn("开封东南的商丘",[115.05,34.61,1.25],"从开封向东南看商丘"),
        {type:"territory-context",cue:"南宋从这里建立",places:["jin","song","xia"],highlight:["song"]},
      ],sources:[su,gao,wang],
    },
    {
      ...base,...camera("across-yellow-river",local,[114.03,35.24,1.17],"南岸、新乡与共城西山"),
      phase:"action",physical_map:true,when:"1127年 · 建炎元年",area:"黄河以南 → 新乡 → 共城西山",
      heading:"打回新乡没多久，队伍就在围攻中散了",
      opening:"用不同色线区分北渡和退往山里。渡口、营垒和具体道路都未详。",
      caption:"虚线示进退方向 · 渡口、军营未定；历史河道为示意",
      sites:["southBank","xinxiang","gongcheng"],
      spoken:[
        say("张所是南宋负责河北招抚的官员。王彦原是军官，开封遭攻时回到京师请战。张所选他领兵，同行的将领有张翼、白安民和岳飞。","context"),
        say("按《宋史》记载，这支队伍有七千人，从黄河南岸渡到北岸，一度收复新乡。今天的新乡还在河南。这里说渡到河北，是指渡到黄河的北边。","action"),
        say("金军随后反扑，包围宋军的营垒。王彦带人冲出，各部散去。地图沿新乡往西北，退到今天辉县一带的共城西山。王彦在那里收拢失散的士卒。","resolution"),
      ],
      actions:[
        river(null),
        pin(null,"southBank","黄河南岸 · 方位示意"),
        focus("张所选他领兵","southBank","tablet","张所派王彦渡河","张翼、白安民、岳飞等受其节制"),
        person("张所选他领兵","southBank","王彦","wang-yan","奉派率军渡河","commander","收复新乡"),
        clear("从黄河南岸"),
        move("从黄河南岸",["southBank","xinxiang"],"向北渡黄河 · 进至新乡"),
        turn("渡到北岸",[114.02,35.12,1.24],"先跨宋时黄河，再看新乡县"),
        pin("收复新乡","xinxiang","新乡 · 宋军一度收复"),
        focus("包围宋军的营垒","xinxiang","shield","新乡一带 · 宋军被围","金军反扑，战营确址未详"),
        pin("各部散去","xinxiang","新乡一带 · 宋军突围后撤","jin"),
        clear("往西北"),
        move("往西北",["xinxiang","gongcheng"],"向西北 · 退入共城西山","retreat","soldier"),
        turn("往西北",[113.83,35.39,1.31],"从新乡向西北 · 退往太行山地"),
        pin("辉县一带","gongcheng","共城西山 · 今辉县一带","memory"),
        person("收拢失散的士卒","gongcheng","王彦","wang-yan","收拢失散士卒"),
      ],sources:[wang,conduct,hills],
    },
    {
      ...base,...camera("pledge",local,[113.87,35.48,1.44],"太行山东麓 · 共城西山"),
      phase:"action",physical_map:true,when:"1127年起 · 共城西山",area:"共城西山 · 八字军得名",
      heading:"王彦夜夜换地方睡，士卒立了八字誓",
      opening:"用名签说明集体誓文的来历。史书未留每个士卒的姓名。",
      caption:"《宋史·王彦传》所录誓文 · 营寨约位",
      sites:["gongcheng"],
      quote,
      storyStrip:strip("bazi-pledge","山中留下的人",[
        ["收拢散卒","soldier"],["八字誓文","tablet"],["同甘共苦","grain"],
      ]),
      spoken:[
        say("进了西山以后，金军悬赏搜捕王彦。《宋史》说，他怕出变故，晚上常换地方睡。跟着他的士卒发现了，相约把八个字刺在脸上，表明愿意留下。","context"),
        say(quote.text,"quote"),
        say("这支队伍就有了八字军的称呼。传里说王彦也照应士卒，和他们同甘共苦。后来金军派兵袭扰运粮路，守在山里还得想办法把粮送进来。","resolution"),
      ],
      actions:[
        pin(null,"gongcheng","共城西山 · 营寨约位"),
        person("悬赏搜捕王彦","gongcheng","王彦","wang-yan","退守西山","commander","跟着他的士卒"),
        step("进了西山以后",0,"退入西山后收拢失散士卒"),
        step(quote.text,1,"《宋史》把八字记在王彦部众名下"),
        {...original(quote,"这支队伍就有了"),place:"gongcheng"},
        step("同甘共苦",2,"王彦照应士卒，守军仍受粮路所困"),
        focus("袭扰运粮路","gongcheng","grain","运粮路受阻","营寨守得住，补给仍不能断"),
      ],sources:[wang,annals,conduct],
    },
    {
      ...base,...camera("local-rallies",rallies,[113.45,36.05,1.17],"河东、河北诸州与共城"),
      phase:"action",physical_map:true,when:"1127—1128年 · 两河乡兵来附",area:"河东 / 河北诸州 → 共城西山",
      heading:"来的并非只有散兵，还有守着乡里的乡兵",
      opening:"从河东、河北诸州示意汇集方向。人名有记载，各队寨址和行军线未详。",
      caption:"汇集示意 · 地区点代表来向，未标各寨确址",
      sites:["hedong","hebei","gongcheng"],
      spoken:[
        say("当时史书说的两河，是河东和河北。河东大致在今天的山西一带，河北诸州还包括今天的豫北。那里的百姓有的自己组织人手，自保守乡。","context"),
        say("《宋史》留下几个乡兵领头人的名字，傅选、孟德、刘泽、焦文通。他们各带人来和王彦会合，散在各处的队伍也能互通消息了。","action"),
        say("史书有不同的兵数记载。可以确定的是，已经有人在黄河另一边要和他们一起行动。那个人叫宗泽，当时在开封管城防。","resolution"),
      ],
      actions:[
        river(null),
        pin("河东大致","hedong","河东 · 今山西一带","memory"),
        pin("河北诸州还包括","hebei","河北诸州 · 冀南豫北","memory"),
        pin("乡兵领头人","gongcheng","共城西山 · 乡兵来附"),
        move("各带人来",["hedong","gongcheng"],"河东来向 · 只示汇集","envoy","resident"),
        move("各带人来",["hebei","gongcheng"],"河北来向 · 只示汇集","envoy","resident"),
        turn("各带人来",[113.63,36.0,1.19],"两处是来向 · 乡兵具体寨址未详"),
        focus("傅选、孟德","gongcheng","resident","傅选、孟德、刘泽、焦文通","史书留下四位乡兵首领的名字"),
      ],sources:[wang,conduct,annals],
    },
    {
      ...base,...camera("give-to-zong",wide,[115.4,34.33,1.35],"共城西山、开封与扬州"),
      phase:"action",when:"1128年 · 汴京留守司与扬州",area:"共城西山 → 开封 → 扬州",
      heading:"到了开封，守城的人留下，王彦继续走",
      opening:"第一条线是部众到开封，第二条只代表王彦和随行亲兵赴扬州。",
      caption:"部伍交接与各自去向 · 过河与行程为走向示意",
      sites:["gongcheng","kaifeng","huazhou","yangzhou"],
      spoken:[
        say("宗泽请王彦到开封商议。王彦把部队带过黄河，留给开封留守司管领。按王彦的《行状》，其中一部交给统制官张伟，留在滑州一带照应黄河防线。","context"),
        say("王彦只带少量亲兵去扬州。地图上朝东南走的这条线，跟着的是他。在扬州，他向宰相陈说两河民兵还在等宋军北上。朝廷正派人议和，没采纳他的建议。","action"),
        say("王彦后来又得到任用，转去川陕等地。留过开封的部众也几次改隶，有一部分后来到了另一位将领手下。","resolution"),
      ],
      actions:[
        river(null),
        pin(null,"gongcheng","共城西山 · 起点"),
        move("把部队带过黄河",["gongcheng","kaifeng"],"越黄河南下 · 部众到开封","envoy","garrison"),
        pin(null,"kaifeng","开封 · 留守司"),
        person("留给开封留守司","kaifeng","宗泽","zong-ze","接收王彦部众","city","王彦只带少量亲兵"),
        pin("留在滑州一带","huazhou","滑州 · 张伟等留戍"),
        focus("统制官张伟","huazhou","shield","张伟接管一部","《行状》记留戍滑州沿河一带"),
        clear("王彦只带少量亲兵"),
        move("王彦只带少量亲兵",["kaifeng","yangzhou"],"向东南 · 少量亲兵随王彦","dispatch","escort"),
        turn("朝东南走的这条线",[117.2,33.52,1.28],"一部分人留京，王彦赴扬州"),
        pin("去扬州","yangzhou","扬州 · 朝廷驻地"),
        person("去扬州","yangzhou","王彦","wang-yan","陈说北进之议"),
      ],sources:[wang,conduct,annals],
    },
    {
      ...base,...camera("reassigned",south,[116.68,30.7,1.16],"邵州、临安和顺昌的分合"),
      map:"linan-stabilized",phase:"action",when:"1137—1140年 · 改隶与再出发",area:"邵州 / 临安 → 涡口 → 颍上、顺昌",
      heading:"王彦离军后，旧部进入刘锜的队伍",
      opening:"先分开王彦本人的去向和旧部的改隶，再画1140年刘锜所部实有记载的行程节点。",
      caption:"1139年例参照 · 水路按江淮来向示意",
      sites:["shaozhou","linan","wokou","yingshang","shunchang"],
      spoken:[
        say("一一三七年，王彦旧部并入朝廷的马军司，由刘锜领军。队伍里也有别的部队。王彦另去湖南邵州任职，一一三九年在那里去世。","context"),
        say("下一年，刘锜奉命赴东京。这支队伍从临安出发，军士带着老小和行装，沿江淮水路北上，经过涡口。他们往北走的时候，金军再次南下。","action"),
        say("《中兴战功录》说，他到颍上后离船，先走陆路赶到顺昌，也就是今天安徽阜阳。接着传来消息，开封再次被金军占领。去旧都的路走不成，后面的辎重和军属还在途中。","resolution"),
      ],
      actions:[
        pin("湖南邵州","shaozhou","邵州 · 王彦最后的任所","memory"),
        person("湖南邵州","shaozhou","王彦","wang-yan","改任知邵州","commander","下一年"),
        turn("湖南邵州",[111.95,27.95,1.27],"此处只标王彦本人的去向"),
        turn("从临安出发",[118,31.65,1.31],"回到刘锜一军 · 沿江淮水路北上"),
        pin("从临安出发","linan","临安 · 刘锜所部出发"),
        person("从临安出发","linan","刘锜","liu-qi","带军士及眷属北上"),
        {...move("沿江淮水路北上",["linan","canalBend","changjiangLink","huaiLink","wokou","yingshang"],"向北与西北 · 江淮水路示意","envoy","boat"),water:true,travelMs:7600},
        pin("经过涡口","wokou","涡口 · 涡河入淮一带"),
        pin("到颍上后离船","yingshang","颍上 · 舍舟处一带"),
        move("先走陆路",["yingshang","shunchang"],"向西北 · 先走陆路到顺昌","envoy","party"),
        pin("赶到顺昌","shunchang","顺昌 · 今安徽阜阳"),
        turn("赶到顺昌",[116.57,32.9,1.29],"刘锜先到顺昌 · 后方军属仍在路上"),
        pin("开封再次被金军占领","kaifeng","开封 · 金军再占","jin"),
      ],sources:[wang,conduct,integration,liu,shunchang,huaiyuan,voyage,waterways],
    },
    {
      ...base,...camera("families",chang,[115.86,32.94,1.19],"顺昌府城与颍河"),
      map:"linan-stabilized",phase:"action",physical_map:true,when:"1140年 · 绍兴十年",area:"顺昌 · 入城与守城",
      heading:"城里有粮，军士的父母妻儿也到了",
      opening:"按史书展示陈规备粮、许清主张留下和军民守城。居民的损失放在同一幕交代。",
      caption:"顺昌府城为区域标记 · 守城示意",
      sites:["shunchang"],
      spoken:[
        say("顺昌知府陈规告诉刘锜，城里存着粮。刘锜派人催后面的队伍，到了夜里，军士的家属和辎重也赶进城。","context"),
        say("部将许清支持守城。他说，撤走容易，可军士舍不下父母妻儿，带着他们走也难躲过追兵。刘锜和陈规决定留下。史书记军中妇人磨刀，军队也募本地人打探消息。","action"),
        say("修防时还征用了民户的门板，城外民居被烧。史书没有留下这些人家的逐户去向。金军围过来，后来退走，顺昌守住了。","resolution"),
      ],
      actions:[
        {type:"river-feature",place:"ying",river:"Ying",bounds:[114.15,32.49,116.54,34.3],tone:"river"},
        pin(null,"shunchang","顺昌 · 今安徽阜阳"),
        person("知府陈规","shunchang","陈规","chen-gui","顺昌知府","official","夜里"),
        step("城里存着粮",0,"陈规说城中有存粮，可以共守"),
        focus("家属和辎重也赶进城","shunchang","carry-child","士卒的家属赶到","老小和行装进城，队伍不再分在路上"),
        clear("部将许清"),
        person("部将许清","shunchang","许清","xu-qing","主张留下守城","officer","刘锜和陈规"),
        person("刘锜和陈规","shunchang","刘锜","liu-qi","决定留守","commander","修防时"),
        focus("军中妇人磨刀","shunchang","resident","家属与本地百姓也被卷入","妇人磨刀，军队募本地人打探消息"),
        focus("城外民居被烧","shunchang","house","居民为守城付出的代价","民户门板被征用，城外民居被焚"),
        clear("金军围过来"),
        camp("金军围过来","shunchang","金军围顺昌 · 府城示意"),
        state("金军围过来","shunchang","siege","金军围顺昌 · 府城示意"),
        state("后来退走","shunchang","hold","金军退走 · 顺昌守住"),
        pin("顺昌守住了","shunchang","顺昌 · 守住"),
      ],sources:[liu,shunchang,integration],
    },
    {
      ...base,...camera("memory",last,[116.16,33.24,1.24],"顺昌与青州 · 两种去向"),
      map:"linan-stabilized",phase:"aftermath",when:"1140年战后 → 回望1127年前后",area:"顺昌 / 青州",
      heading:"山里聚起来的人，有一部分又守在一起",
      opening:"以顺昌今地收尾，再把时间拨回李清照从青州带书南下的时候。",
      caption:"顺昌今址 · 青州为下一篇回看位置",
      sites:["shunchang","qingzhou"],
      spoken:[
        say("从共城西山到顺昌，十多年里部队几经改编。能接得上的，是王彦的一部分旧部随刘锜守了这座城。最早跟他上山的人，后来各去了哪里，不能逐一认出来。","context"),
        say("今天的安徽阜阳还有刘公祠，纪念刘锜、陈规等守城的人。再把时间拨回开封失守前后，往山东青州看。也有人得离开旧居，李清照夫妇先要决定哪些书和器物能带走。","memory"),
      ],
      actions:[
        pin(null,"shunchang","顺昌 · 八字军旧部参战"),
        focus("还有刘公祠","shunchang","stele","阜阳刘公祠","纪念刘锜、陈规等守城者"),
        clear("往山东青州看"),
        pin("往山东青州看","qingzhou","青州 · 李清照夫妇旧居","memory"),
        turn("往山东青州看",[117.2,35.64,1.3],"回看1127年前后 · 到山东青州"),
      ],sources:[wang,integration,shunchang,li],
      relatedStories:[link(nextStory,"李清照与金石书画"),link("emotion-hero-zong-ze","宗泽守开封")],
    },
  ],{eraLabel:"北宋灭亡 · 南宋初年",shortLabels:true});
}
