import {arrow,callout,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const yuJieId="emotion-fl-yu-jie";
export const yuJieTitle="余玠与川蜀山城 · 把合州搬上山";

const song=["《宋史》卷四一六 · 余玠传","https://zh.wikisource.org/zh-hans/宋史/卷416#余玠"];
const campaign=["《宋史纪事本末》卷九十三 · 蒙古连兵","https://zh.wikisource.org/wiki/宋史紀事本末/卷93"];
const defense=["《宋史纪事本末》卷九十四 · 余玠守蜀","https://zh.wikisource.org/wiki/宋史紀事本末/卷94"];
const ran=["《遵义府志》卷三十三 · 冉琎、冉璞","https://www.shidianguji.com/book/CADAL02086370/chapter/1lb44ynfhhxcf"];
const archive=["重庆市档案馆 · 钓鱼城山水、迁治与加筑","https://jda.cq.gov.cn/web/article/1464346378626883584/web/content_1464346378626883584.html"];
const archaeology=["重庆考古 · 钓鱼城的城墙、码头和范家堰遗址","https://www.cqkaogu.cn/web/article/1420137974014377984/web/content_1420137974014377984.html"];
const sichuan=["四川省地方志工作办公室 · 川渝抗蒙山城地望","https://www.scdfz.org.cn/Upload/main/ContentManage/Article/File/202106161701273190.pdf#page=86"];
const qingjuGazetteer=["南充市地方志办公室《南充市情》· 青居与顺庆府","https://www.scdfz.org.cn/upload/main/contentmanage/article/file/201701202147580264.pdf#page=196"];
const atlas=["《中国疆域变迁》· 蒙古兴起及旧政权地望","../geography/#chapter/yuan-unification"];
const khan=["《元史》卷三 · 蒙哥围合州","https://zh.wikisource.org/zh-hans/元史/卷003"];

const loc=(name,coords,source,description,labelSide,precision="city")=>({
  ...place(name,coords,source,description,labelSide),precision,mapName:name.split(" · ",1)[0],
});
const places={
  cq:loc("重庆府 · 今重庆旧城",[106.573,29.560],song,"余玠兼知重庆府，招贤馆依史传取帅府一带的城市约位。","right"),
  oldTown:loc("合州旧城 · 今合川城区",[106.26,29.98],archaeology,"合州旧治取今合川城区一带。迁徙连线示意往东登山。","left","region"),
  fort:loc("钓鱼城 · 合川钓鱼山",[106.310,29.990],archaeology,"取现有钓鱼城遗址的项目坐标。州治、军队和居民分期迁筑，微观设施不作位置复原。","right","site"),
  hanzhong:loc("兴元 · 今陕西汉中",[107.03,33.07],campaign,"1236年蒙古军入兴元，再攻入四川。地图只显示一个方向。","right"),
  chengdu:loc("成都府 · 今四川成都",[104.07,30.67],campaign,"1236年遭蒙古军攻陷，用于说明川蜀出兵和入侵的方向。","left"),
  bozhou:loc("播州 · 今贵州遵义一带",[106.93,27.73],ran,"冉琎、冉璞兄弟的来处，取遵义区域约位。","right","region"),
  qingju:loc("青居城 · 今南充高坪",[106.08,30.65],qingjuGazetteer,"南充城南青居镇、嘉陵江边的青居山，顺庆府曾迁到这里。","right","region"),
  dahuo:loc("大获城 · 今四川苍溪东部",[106.11,31.74],sichuan,"苍溪县大获山一带。点位只指苍溪东部的大致区域。","right","region"),
  kuzhu:loc("苦竹寨 · 今四川剑阁一带",[105.47,32.16],sichuan,"以既有剑阁附近坐标标示苦竹寨遗址所属区域。","left","region"),
  linan:loc("临安 · 今浙江杭州",[120.16,30.25],defense,"南宋朝廷所在。诏令图示只指发出的一方。","right"),
  mongol:place("",[109,42],atlas,"示蒙古的北方位置。"),
  formerJin:place("",[115.25,37.45],atlas,"以金旧地表示易手。"),
  formerXia:place("",[105.1,38.5],atlas,"以西夏旧地表示易手。"),
  song:place("",[112,27.7],atlas,"南宋范围示意。"),
  dali:place("",[100.2,25.65],atlas,"大理国位置参照。"),
};

const regional=[101.8,26.0,111.7,35.4], chongqing=[104.2,26.9,109.4,32.4];
const city=[106.18,29.89,106.42,30.12], wide=[97.4,22.6,125.2,47.1];
const lands=["mongol","formerJin","formerXia","song","dali"];
const polity=(place,name,id,color)=>({place,name,shape:{year:1206,id},color});
const afterJin={replaceTerritories:true,references:[
  polity("mongol","蒙古","Mongol Empire","#59758c"),
  polity("formerJin","金旧地归蒙古","Great Jin","#59758c"),
  polity("formerXia","西夏旧地","Western Xia","#59758c"),
  polity("song","南宋","Southern Song","#b28646"),
  polity("dali","大理","Kingdom of Dali","#467268"),
]};
const base={map:"mongol-rise",mapLayout:"yu-jie",physical_map:true,prioritizeCityLabels:true};
const camera=(name,bounds,start,locatorOverview)=>({
  regionalCamera:{id:yuJieId+"-"+name,bounds,start},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
});
const pin=(cue,place,label,owner="song")=>({type:"city-control",cue,place,owner,label});
const visual=(cue,place,state)=>({type:"yu-jie-visual",cue,place,state});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});
const proclamation={text:"集众思，广忠益，诸葛孔明所以用蜀也。",by:"《宋史·余玠传》所载招贤令"};

export function yuJieEpisode() {
  return episode(places,[
    {
      ...base,...camera("front",wide,[110.5,33.9,1.15],"看蜀口与长江上游"),
      contextMap:{...afterJin,locatorOverview:"蒙古、南宋与川蜀"},initialTerritories:lands,
      phase:"opening",when:"1236—1243年 · 蒙古进兵与余玠入蜀",area:"兴元 / 成都 / 重庆 / 合州",
      heading:"为什么守四川，要从长江上游讲起",
      opening:"旧疆域轮廓用来说明原金、西夏地在蒙古一方。入蜀箭头只标方向。",
      caption:"1234年后格局示意 · 借1206年旧疆域轮廓",
      sites:["oldTown","hanzhong","chengdu","cq"],
      spoken:[
        say("接着《示儿》篇末看合州。陆游去世后，蒙古灭了金，南宋北面换成了蒙古。","context"),
        say("一二三六年，蒙古军经兴元向南攻入四川，成都失守，许多州县的人失散。","action"),
        say("一二四三年，余玠兼任重庆知府，负责四川军政。各路将领原先各听自己的号令，他得重新把人聚起来。","resolution"),
      ],
      actions:[
        pin(null,"oldTown","合州 · 今重庆合川"),
        visual("蒙古灭了金","oldTown","afterJin"),
        pin("经兴元","hanzhong","兴元 · 今汉中","mongol"),
        steer("经兴元",[106.75,32.1,1.64],"从兴元往西南 · 看四川盆地"),
        {...arrow("攻入四川",["hanzhong","chengdu"],"入蜀走向示意","march","column","一二四三年"),compact:true,priorityLabel:true},
        pin("成都失守","chengdu","成都 · 1236年失守","fallen"),
        visual("成都失守","chengdu","lostChengdu"),
        pin("重庆知府","cq","重庆府 · 余玠"),
        steer("重庆知府",[107.07,30.35,1.52],"转到东南 · 重庆府"),
        visual("负责四川军政","cq","governor"),
      ],
      sources:[campaign,song,defense,atlas],
    },
    {
      ...base,...camera("invite",chongqing,[106.55,29.36,1.07],"重庆府 / 播州"),
      phase:"action",when:"1243年起 · 重庆府招贤",area:"重庆府 / 播州",
      heading:"余玠听谁说守四川的办法",
      evidenceLabel:"《宋史》所载 · 招贤与献策",
      opening:"标出冉氏兄弟的来处和进见处，行路只标方向。",
      caption:"重庆府 · 播州来向示意",
      sites:["cq","bozhou","oldTown"],
      quote:proclamation,
      spoken:[
        say("余玠在重庆帅府旁设招贤馆，愿意听熟悉地方的人出主意。","context"),
        say(proclamation.text,"quote"),
        say("播州，就是今遵义一带。当地的冉琎、冉璞兄弟来见余玠。","action"),
        say("《宋史》记他们曾用白土在地上画山河，最后提出把合州治所搬上钓鱼山。","resolution"),
      ],
      actions:[
        pin(null,"cq","重庆府 · 招贤馆所在城"),
        visual("设招贤馆","cq","openHall"),
        visual("集众思","cq","proclamation"),
        pin("播州","bozhou","播州 · 今遵义一带","ran"),
        {...arrow("兄弟来见",["bozhou","cq"],"北来重庆 · 方向示意","dispatch","party","用白土"),compact:true},
        visual("冉琎、冉璞","bozhou","ranBrothers"),
        visual("用白土","cq","chalkMap"),
        pin("合州治所","oldTown","合州 · 拟迁州治"),
        visual("搬上钓鱼山","oldTown","suggestHill"),
      ],
      sources:[song,ran,defense],
    },
    {
      ...base,...camera("move",city,[106.282,29.988,1.07],"嘉陵江、涪江、渠江 · 钓鱼山"),
      phase:"action",when:"1243年起 · 合州迁治",area:"旧州城 / 钓鱼山",
      heading:"为什么要离开旧城，搬到钓鱼山上",
      opening:"山水小图说明相对位置。实地底图标旧城和钓鱼山。",
      caption:"钓鱼山三面临江 · 设施与迁移方向示意",
      sites:["oldTown","fort"],
      spoken:[
        say("合州旧城在今天合川城区一带。往东看，是钓鱼山。","context"),
        say("嘉陵江、涪江和渠江在这一带汇流。钓鱼山三面临江，可以让守军借峭壁和江水守城。","action"),
        say("山上原有营建，余玠让冉氏兄弟负责迁城。合州的州治和驻军搬上山，百姓也在那里安顿。","resolution"),
      ],
      actions:[
        pin(null,"oldTown","合州旧城 · 今合川城区"),
        pin("是钓鱼山","fort","东面 · 钓鱼山"),
        visual("是钓鱼山","fort","hillEast"),
        visual("在这一带汇流","fort","threeRivers"),
        visual("借峭壁和江水","fort","terrain"),
        {...arrow("合州的州治",["oldTown","fort"],"旧城 → 钓鱼山 · 方向示意","civilian","refugees"),compact:true,priorityLabel:true,travelMs:3300},
        visual("合州的州治","fort","moveOnHill"),
      ],
      sources:[song,archive,archaeology],
    },
    {
      ...base,...camera("line",regional,[105.87,31.65,1.28],"川北到合州 · 山城分布"),
      phase:"action",when:"1240年代起 · 川蜀山城陆续营建",area:"剑阁 / 苍溪 / 南充 / 合州",
      heading:"沿嘉陵江一带看，山上还有别的城",
      opening:"选四处说明山城分布。各地修筑、移治的时间并不相同。",
      caption:"山城选点 · 不同年份陆续营建",
      sites:["kuzhu","dahuo","qingju","fort"],
      spoken:[
        say("拉远看川北。在今天剑阁一带，有苦竹寨。苍溪还有大获城。","context"),
        say("顺着嘉陵江一带往南，到南充青居山。顺庆府的治所也迁到了山上。","action"),
        say("再往南是钓鱼城。这些山城分布在山口与江边，有些也是州府继续办公的地方。","resolution"),
      ],
      actions:[
        pin("有苦竹寨","kuzhu","苦竹寨 · 剑阁一带","fort"),
        visual("有苦竹寨","kuzhu","northernPass"),
        pin("大获城","dahuo","大获城 · 苍溪东部","fort"),
        visual("大获城","dahuo","dahuo"),
        pin("到南充青居山","qingju","青居城 · 南充高坪","fort"),
        steer("到南充青居山",[106.2,30.8,1.19],"向南看嘉陵江沿线 · 青居、钓鱼"),
        visual("顺庆府的治所","qingju","qingju"),
        pin("再往南是钓鱼城","fort","钓鱼城 · 合州","fort"),
        visual("也是州府","fort","mountainNetwork"),
      ],
      sources:[song,defense,sichuan,qingjuGazetteer],
    },
    {
      ...base,...camera("daily",city,[106.299,29.984,1.16],"钓鱼山 · 遗址与军民"),
      phase:"action",when:"余玠治蜀期间 · 军民安顿",area:"川蜀山城 / 钓鱼城范家堰",
      heading:"城里的人怎么继续吃饭、生活和办事",
      opening:"田、仓、市按史传画成示意。遗存与制度分开讲。",
      caption:"制度示意 · 合州遗存",
      sites:["fort"],
      spoken:[
        say("住进山城以后，守军要有粮，搬来的百姓也要过日子。史书记余玠组织屯田、储粮。","context"),
        say("他还减轻百姓服役的负担，少征商税，让买卖容易做下去。","action"),
        say("今天在钓鱼城的范家堰，考古找到了衙署遗存。城里有人办公，也有人耕种、筑城，史书很少留下这些人的姓名。","resolution"),
      ],
      actions:[
        pin(null,"fort","钓鱼城 · 合州军民"),
        visual("组织屯田","fort","field"),
        visual("储粮","fort","storeGrain"),
        visual("少征商税","fort","market"),
        visual("范家堰","fort","yamen"),
        visual("很少留下","fort","unnamed"),
      ],
      sources:[song,defense,archaeology],
    },
    {
      ...base,...camera("recall",wide,[111.7,30.4,1.06],"重庆与临安 · 召还"),
      phase:"resolution",when:"1253年 · 余玠被召还",area:"重庆府 / 临安",
      heading:"朝廷召他回去，山城还要有人守",
      evidenceLabel:"余玠突然去世的细节有传闻",
      opening:"箭头只表示召令的方向。《宋史》记余玠得知召令后突然去世。",
      caption:"1253年 · 召令方向示意",
      sites:["cq","linan","fort"],
      spoken:[
        say("余玠与地方军将姚世安起了冲突。姚世安求丞相谢方叔相助，事情闹到了朝廷。","context"),
        say("一二五三年，临安下令召回余玠。他得知召令后突然去世，确切死因没有定论。","resolution"),
        say("《宋史》记，蜀人听到死讯很悲痛。朝廷另派余晦接掌四川军务。","memory"),
      ],
      actions:[
        pin(null,"cq","重庆府 · 余玠"),
        visual("姚世安起了冲突","cq","conflict"),
        pin("临安下令","linan","临安 · 南宋朝廷","court"),
        {...arrow("临安下令",["linan","cq"],"临安召令 · 向西","dispatch","cargo","突然去世"),compact:true,priorityLabel:true},
        visual("临安下令","linan","recall1253"),
        visual("突然去世","cq","causeUnknown"),
        visual("另派余晦","cq","yuHui"),
      ],
      sources:[song,defense],
    },
    {
      ...base,...camera("handoff",chongqing,[106.51,30.2,1.23],"合州 · 钓鱼城"),
      phase:"aftermath",when:"1259年前后 · 钓鱼城继守",area:"重庆 / 合州钓鱼城",
      heading:"把山城交给后来守城的人",
      opening:"回到钓鱼城，认清接续守城的人。",
      caption:"回到合州 · 下一篇讲围城",
      sites:["cq","fort"],
      spoken:[
        say("钓鱼城留下了。王坚等继任守将继续加筑，原来的山城还得有人守。","memory"),
        say("一二五九年，蒙哥来围合州。下一篇，我们就看这座搬上山的城，怎样迎来那场围城。","resolution"),
      ],
      actions:[
        pin(null,"fort","合州 · 钓鱼城","fort"),
        visual("王坚等继任守将","fort","wangJian"),
        visual("蒙哥来围合州","fort","nextSiege"),
      ],
      sources:[archive,archaeology,khan],
      relatedStories:[link("emotion-exp-diaoyucheng","钓鱼城围城与开城")],
    },
  ],{eraLabel:"南宋与蒙古 · 川蜀",shortLabels:true});
}
