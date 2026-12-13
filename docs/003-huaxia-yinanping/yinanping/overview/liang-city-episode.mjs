import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {walls,cityLayers} from "./beijing-city-map.mjs";

export const liangCityId="emotion-v4-liang-city-wall";
export const liangCityTitle="梁思成与北京城墙";

const archive=["清华大学艺术博物馆 · 梁陈建议书及城墙存废手稿","https://www.artmuseum.tsinghua.edu.cn/xsyj/gk/202203/W020221013788916283164.pdf#page=74"];
const life=["清华大学 · 梁思成生平与清华建筑系","https://www.tsinghua.edu.cn/info/1925/75833.htm"];
const biography=["清华大学 · 梁思成的北京足迹","https://www.tsinghua.edu.cn/info/1182/91175.htm"];
const parkPlan=["清华校友总会 · 《关于北京城墙存废问题的讨论》与环城公园设想","https://www.tsinghua.org.cn/info/1952/17050.htm"];
const maps=["中央研究院人社中心 GIS 专题中心 · 1947年《北平市城郊地图》","https://gis.sinica.edu.tw/showwmts/index.php?l=Beijing_50K_1947&s=beijing"];
const streetMap=["中央研究院人社中心 GIS 专题中心 · 《北京市城区主要街道图》","https://gis.sinica.edu.tw/showwmts/index.php?l=Beijing_A1949&s=beijing"];
const cityForm=["北京中轴线遗产保护 · 明清北京的城廓格局","https://bjaxiscloud.com.cn/mobile/culture/city/index.html"];
const gates=["北京市文物局 · 明英宗与北京的城垣建设","https://wwj.beijing.gov.cn/bjww/wwjzzcslm/1737418/1738090/wwgs/623144/index.html"];
const westPlan=["《瞭望》· 三里河至公主坟一带的行政中心选址","https://www.xinhuanet.com/politics/2017-05/18/c_1120992519.htm"];
const planLocation=["澎湃市政厅 · 梁陈方案的位置与方案研究","https://www.thepaper.cn/newsDetail_forward_1329271"];
const planningHistory=["李浩 · 《北京城市规划（1949—1960年）》及方案沿革","https://paper.people.com.cn/zgcsb/pad/content/202511/03/content_30112875.html"];
const roads=["《城市交通》· 北京早期路网规划与行政中心选址","https://www.chinautc.com/upload/accessorychinautc/20235/2023531152279218596.pdf#page=3"];
const demolition=["北京市文物局 · 北京明清城墙、城楼修缮与拆除纪实","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10853221/2020082409102444613.pdf#page=95"];
const outerRemoval=["李浩、王飞 · 北京内外城城墙的拆除过程及原因（上）","https://www.chinautc.com/upload/accessorychinautc/20262/2026212161122843161.pdf#page=10"];
const innerRemoval=["李浩、王飞 · 北京内外城城墙的拆除过程及原因（下）","https://www.chinautc.com/upload/accessorychinautc/20264/20264151448207092451.pdf#page=3"];
const ruins=["北京市文物局 · 明北京城城墙遗存","https://wwj.beijing.gov.cn/bjww/362771/362779/dqpqgzdwwbhdw/523514/index.html"];
const westPark=["北京市西城区 · 明北京城城墙遗存（西便门段）","https://www.bjxch.gov.cn/xcfw/whfw/xxxq/pnidpv954542.html"];
const eastPark=["北京市园林绿化局 · 北京明城墙遗址公园","https://yllhj.beijing.gov.cn/ztxx/lhysh/st/202104/t20210423_2366889.shtml"];
const desheng=["北京市文物局 · 德胜门箭楼","https://wwj.beijing.gov.cn/bjww/362771/362779/dlpqgzdwwbhdw/523418/index.html"];
const axis=["《北京中轴线保护管理规划》· 正阳门遗存、永定门复建","https://tamgw.beijing.gov.cn/zhengwugongkai/zcwj/202401/P020240105428128232400.pdf#page=27"];
const modernGates=["OpenStreetMap / Mapcarta · 东南角楼与残墙现代定位","https://mapcarta.com/W488647832"];
const peninsulaMap=["重庆市退役军人事务局 · 平康前线391高地相关记载","https://tyjrswj.cq.gov.cn/martyrs_memorial/ylfc_2022/ylsj_2022/202003/t20200324_6029149_wap.html"];
const museum=["中国国家博物馆 · 邱少云棉军衣残片","https://www.chnmuseum.cn/sp/gbzp/xhsww/202109/t20210906_251159.shtml"];

const places={
  beijing:place("北京旧城",[116.4,39.91],archive,"首都规划争论涉及老城和西郊。全国图标事件城市。","left"),
  peninsula:place("朝鲜半岛 · 上一篇战场区域",[127.31,38.315],peninsulaMap,"上一回两处战场中的391高地战区约位。转场线表示导览视线。","right"),
  museum:place("中国国家博物馆",[116.402,39.906],museum,"接续上一回的棉军衣残片馆藏。这里是今日参照点。","right"),
  innerCity:place("内城",[116.393,39.931],cityForm,"这片区域在旧城北部。","right"),
  outerCity:place("外城",[116.391,39.885],cityForm,"旧城南部，北侧接内城南墙。","right"),
  palace:place("故宫 · 紫禁城",walls.palaceCenter,cityForm,"宫城位于内城之内。地图保留它作为中轴线的方位参照。","right"),
  qianmen:place("正阳门 · 前门",walls.qianmen,axis,"内城南面中门。城楼和箭楼留存，原有瓮城已在民国时拆除。","left"),
  yongding:place("永定门",walls.yongding,axis,"外城南面中门。今天看到的城楼为原址复建。","right"),
  xizhi:place("西直门旧址",walls.xizhi,gates,"位于内城西墙北部，用于辨认西墙和地铁沿线。","left"),
  dongzhi:place("东直门旧址",walls.dongzhi,gates,"位于内城东墙北部，用于辨认东墙和地铁沿线。","right"),
  desheng:place("德胜门",walls.desheng,desheng,"位于内城北墙西部，今天留存的是箭楼。","left"),
  fucheng:place("阜成门旧址",walls.fucheng,gates,"位于内城西墙。标记指城门一带。","left"),
  guangan:place("广安门旧址",walls.guangan,outerRemoval,"位于外城西墙，标记指城门一带。","left"),
  guangqu:place("广渠门旧址",walls.guangqu,outerRemoval,"位于外城东墙，标记指城门一带。","right"),
  yuetan:place("月坛",[116.3523,39.9153],planLocation,"梁陈方案选址在月坛以西、公主坟以东。","right"),
  gongzhufen:place("公主坟",[116.3064,39.9074],planLocation,"按公主坟今地定位，位于提议的行政中心西侧。","left"),
  west:place("三里河 · 建议选址",[116.3325,39.9136],westPlan,"淡色虚线只标西郊的选址关系。提案没有相当于现在地籍图的实施红线。","left"),
  tiananmen:place("天安门",[116.3913,39.9087],axis,"用于辨认旧城内行政中心的大致方向。","right"),
  xuanwu:place("宣武门旧址",walls.xuanwu,innerRemoval,"内城南墙上的城门。此处用于辨认地铁早期工程沿线。","left"),
  eastWall:place("东便门段 · 明城墙遗址公园",walls.eastPark,eastPark,"自崇文门以东到内城东南角楼，另有短段北折。","right"),
  eastTower:place("内城东南角楼",walls.eastTower,ruins,"这座角楼在内城东南转角。地图上的亮线为附近现存城墙约线。","right"),
  westWall:place("西便门段 · 内城西墙南端",walls.westPark,westPark,"残垣在西便门桥区，属内城西垣南段，与旧西便门建筑为不同文物对象。","left"),
};
const lens=(name,bounds,start,compactStart)=>({regionalCamera:{id:"liang-city-"+name,bounds,start,compactStart}});
const distant=lens("handoff",[102,28,135,49],[121.15,39.8,.92],[121.3,43.4,.81]);
const local=lens("old-city",[116.277,39.844,116.466,39.970],[116.374,39.910,.88],[116.371,39.952,.66]);
const base={
  map:"today",segment:0,eraLabel:"当代 · 北京",mapLayout:"liang-city",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-liang-city.svg",cellSize:96,columns:2,roles:["liang","chen"],
    caption:"人物是角色示意。位置标出两人参与讨论的城市和提案的相对方位。"},
};
const plan=(...parts)=>({cityPlan:parts.map(([part,hidden])=>({...cityLayers[part],part,hidden}))});
const setPlan=(cue,parts)=>({type:"city-plan-state",cue,parts});
const panel=(cue,state,place)=>({type:"liang-city-visual",cue,state,place,locate:false,panelHeight:161});
const pin=(cue,place,label,owner="liang-city-gate")=>({type:"city-control",cue,place,label,owner});
const person=(cue,place,name,role,detail,until)=>({
  ...character(cue,place,name,role,detail,until),compact:true,cardWidth:140,
});
const handoff={...arrow("从半岛往西",["peninsula","beijing"],"导览视线 · 向西回北京","liang-city-direction","direction"),compact:true,priorityLabel:true,directionOverall:true};

export function liangCityEpisode(){
  return episode(places,[
    {
      ...base,...distant,phase:"opening",when:"1949—1950年 · 北京成为新中国首都",area:"朝鲜半岛 / 华北 / 北京",
      heading:"从半岛往西，回到新中国成立初期的北京",
      opening:"转场线表示从上一回战场返回北京的看图方向。镜头随后回到1949—1950年。",sites:["peninsula","beijing","museum"],
      spoken:[
        say("上一回从朝鲜战场回到北京，国博里还留着邱少云的棉军衣残片。现在把时间拨回一九四九年，从半岛往西，看华北的北京。","context"),
        say("北京成了新中国的首都。中央机关需要办公用地，城市也要添住房、改善交通。眼前这座城，许多街巷和城墙还是明清留下的格局。"),
      ],
      actions:[
        pin(null,"peninsula","朝鲜半岛 · 上一回","liang-city-reference"),
        handoff,pin("华北的北京","beijing","北京 · 华北"),
        {type:"guidance",cue:"华北的北京",view:[116.4,39.91,1.09],compactView:[119.3,42.5,.95],guidance:"从半岛沿导览方向向西，定位北京。"},
        panel("北京成了新中国的首都","capital","beijing"),
      ],sources:[museum,peninsulaMap,roads,cityForm],
    },
    {
      ...base,...local,...plan(["inner",true],["outer",true],["axis",true],["palace",true]),
      phase:"opening",when:"1950年前后 · 明清城垣沿线",area:"内城 / 外城 / 中轴线",
      heading:"老城像一个凸字，顺着城墙认城门",caption:"旧墙廓简图 · 北在上",
      opening:"城垣按历史图与今地校对后简化。看的是旧墙走向，包括当时已有缺损的部分。",sites:["palace","qianmen","yongding","xizhi","dongzhi","desheng"],
      spoken:[
        say("图上北边这圈是内城，南边接着外城，合起来像个凸字。沿中轴线向南，从故宫走到内城南面的正阳门，再到外城南端的永定门。","context"),
        say("西直门在内城西墙上，东直门在东墙上，北墙上还有德胜门。那时已有一些门楼和围墙缺了，地图画的是原来城墙的大致走向。"),
      ],
      actions:[
        setPlan("这圈是内城",{inner:"solid"}),
        { ...pin("这圈是内城","innerCity","内城","liang-city-gate"),symbol:"label" },
        setPlan("南边接着外城",{outer:"solid"}),
        { ...pin("南边接着外城","outerCity","外城","liang-city-gate"),symbol:"label" },
        panel("合起来像个凸字","layout","qianmen"),
        setPlan("沿中轴线向南",{axis:"axis",palace:"solid"}),
        pin("从故宫","palace","故宫"),pin("正阳门","qianmen","正阳门 · 前门"),
        pin("永定门","yongding","永定门"),
        pin("西直门在内城西墙","xizhi","西直门"),
        pin("东直门在东墙","dongzhi","东直门"),
        pin("北墙上还有德胜门","desheng","德胜门"),
        panel("西直门在内城西墙","gates","xizhi"),
      ],sources:[maps,streetMap,cityForm,gates,axis,innerRemoval],
    },
    {
      ...base,...local,...plan(["inner"],["outer"],["axis"],["westProposal",true]),
      phase:"action",when:"1950年2月 · 城西行政中心提案",area:"公主坟 / 三里河 / 月坛 / 老城",
      heading:"梁思成和陈占祥把新的办公区画在城西",caption:"1950年 · 城西选址示意",
      opening:"城西圈注仅说明公主坟以东、月坛以西的方位与三里河一带的关系。",sites:["west","gongzhufen","yuetan","tiananmen"],
      spoken:[
        say("梁思成研究中国古建筑，也是清华建筑系的创办者。陈占祥是城市规划师。两人都参加了首都规划，一九五零年二月，一起交了一份建议书。"),
        say("看城西。地图上公主坟在西，月坛在它东边。两人建议在中间的三里河一带集中安排中央机关，给新建筑留地，也让老城少拆房，尽可能保住原有的街巷和格局。"),
      ],
      actions:[
        pin(null,"beijing","北京老城","liang-city-reference"),
        person("梁思成研究","beijing","梁思成","liang","建筑学者","陈占祥是"),
        person("陈占祥是","beijing","陈占祥","chen","城市规划师","看城西"),
        panel("一起交了一份建议书","proposal","beijing"),
        pin("公主坟在西","gongzhufen","公主坟","liang-city-west"),
        pin("月坛在它东边","yuetan","月坛","liang-city-west"),
        pin("三里河一带","west","三里河 · 方案选址","liang-city-west"),
        setPlan("集中安排中央机关",{westProposal:"proposal"}),
        panel("集中安排中央机关","west","west"),
      ],sources:[archive,life,biography,westPlan,planLocation,maps],
    },
    {
      ...base,...local,...plan(["inner"],["outer"],["axis"],["walk",true]),
      phase:"action",when:"1950年 · 城墙存废讨论",area:"老城墙 / 护城河",
      heading:"城门要通车，城墙还能拿来做什么",
      opening:"公园和墙顶步道是梁思成提出的公共空间设想，剖面只画位置关系。",sites:["xizhi","qianmen","fucheng"],
      spoken:[
        say("城门洞窄，车和人都要过。梁思成另写文章讨论城墙的存废。他设想，在需要通行的地方开口，在留下的城墙上种花、放长椅，让市民登墙歇脚。"),
        say("再把墙外的护城河和两岸绿地一起整修，连成环城公园。这是他对城墙用途的设想。城西的行政中心则是两人的那份选址建议。"),
      ],
      actions:[
        pin(null,"xizhi","西直门"),panel("城门洞窄","opening","xizhi"),
        person("梁思成另写","xizhi","梁思成","liang","谈城墙存废","在留下的城墙上"),
        setPlan("在留下的城墙上",{walk:"park"}),
        panel("种花、放长椅","walk","xizhi"),
        panel("连成环城公园","park","xizhi"),
      ],sources:[biography,parkPlan,demolition],
    },
    {
      ...base,...local,...plan(["inner"],["outer"],["axis"],["westProposal",true],["center",true]),
      phase:"resolution",when:"1950—1953年 · 行政中心仍以旧城为核心",area:"三里河 / 天安门 / 长安街",
      heading:"西郊建议留在纸上，建设重心仍在旧城",caption:"选址方向对照 · 城西与旧城",
      opening:"城西虚线标提议，城内色带显示天安门、长安街一带的建设方向。两者均非施工范围。",sites:["west","tiananmen","qianmen"],
      spoken:[
        say("还有另一种意见。来协助规划的苏联专家建议利用旧城，在天安门和长安街一带组织行政中心。到一九五三年的总体规划讨论，这个中心依然设在旧城。"),
        say("陈占祥后来仍参与规划，同黄世华主持过一份方案，想多保留老城的方格街道。梁陈一九五零年的城西选址，最终没有照原案实行。","resolution"),
      ],
      actions:[
        setPlan(null,{westProposal:"proposal"}),
        pin(null,"west","三里河 · 提议","liang-city-west"),
        pin("天安门和长安街","tiananmen","天安门 · 长安街","liang-city-center"),
        setPlan("天安门和长安街",{center:"center"}),
        panel("天安门和长安街","comparison","tiananmen"),
        person("陈占祥后来","tiananmen","陈占祥","chen","继续参与规划","梁陈一九五零年"),
        setPlan("没有照原案实行",{westProposal:"trace"}),
        panel("没有照原案实行","result","west"),
      ],sources:[archive,roads,planningHistory],
    },
    {
      ...base,...local,...plan(["inner"],["outer"],["axis"],["gaps",true]),
      phase:"action",when:"1950年代 · 从开豁口到拆外城墙",area:"西直门 / 永定门 / 广安门 / 广渠门",
      heading:"先有一处处通车的豁口，南边的外城墙后来大多拆掉",
      opening:"开口位置只举例，虚线表示外城旧墙廓。各段的拆除时间不相同。",sites:["xizhi","yongding","guangan","guangqu"],
      spoken:[
        say("拆墙分了好些年。五十年代前期，为疏通交通，西直门、永定门等处先在墙上开豁口。路从新开的位置穿过去，有些门楼起初还在。"),
        say("到五十年代末，南边的外城城墙基本被拆去。看广安门到永定门，再到广渠门，地图上用虚线留下外城原来的样子。"),
      ],
      actions:[
        pin("西直门、永定门","xizhi","西直门"),pin("西直门、永定门","yongding","永定门"),
        setPlan("先在墙上开豁口",{gaps:"gap"}),
        panel("先在墙上开豁口","breaches","xizhi"),
        setPlan("外城城墙基本被拆去",{outer:"lost",gaps:"hidden"}),
        pin("看广安门","guangan","广安门旧址","liang-city-removed"),
        pin("再到广渠门","guangqu","广渠门旧址","liang-city-removed"),
        panel("外城城墙基本被拆去","outer","yongding"),
      ],sources:[demolition,outerRemoval,innerRemoval,maps,streetMap],
    },
    {
      ...base,...local,...plan(["inner"],["outer"],["axis"],["southWork",true],["ringWork",true]),
      phase:"action",when:"1965—1970年 · 内城墙与地铁施工",area:"宣武门 / 前门 / 西直门 / 东直门",
      heading:"沿内城修地铁，墙的轮廓又少了一圈",caption:"旧墙廓 · 蓝线示意地铁施工走向",
      opening:"蓝线概括早期施工沿用的方位，按研究所列地名绘制。现行地铁线路以实际运营图为准。",sites:["xuanwu","qianmen","xizhi","dongzhi"],
      spoken:[
        say("一九六五年，北京地铁一期动工。线路沿内城南边走，经过宣武门、前门一线，南墙许多地段在施工时拆掉。"),
        say("后来为修地铁二期，东墙、北墙和西墙沿线也大多拆去。再看东直门、西直门，过去城门所在的位置，在地名里还能认出来。"),
      ],
      actions:[
        setPlan(null,{outer:"lost"}),
        pin(null,"xuanwu","宣武门旧址","liang-city-removed"),pin(null,"qianmen","正阳门 · 前门"),
        setPlan("线路沿内城南边走",{southWork:"work"}),
        panel("线路沿内城南边走","south-work","xuanwu"),
        setPlan("东墙、北墙和西墙",{inner:"lost",ringWork:"work"}),
        pin("再看东直门","dongzhi","东直门旧址","liang-city-removed"),
        pin("再看东直门","xizhi","西直门旧址","liang-city-removed"),
        panel("东墙、北墙和西墙","ring-work","dongzhi"),
      ],sources:[innerRemoval,ruins,streetMap],
    },
    {
      ...base,...local,...plan(["inner"],["outer"],["axis"],["survivors",true]),
      phase:"aftermath",eraLabel:"今日寻迹",when:"今天 · 残墙、箭楼与复建城楼",area:"东便门 / 西便门 / 正阳门 / 德胜门 / 永定门",
      heading:"今天沿着旧轮廓，哪里还能看见城墙",caption:"虚线为旧墙廓 · 绿线为残墙约线",
      opening:"虚线为旧城墙，实线强调现存墙体的大致走向。永定门标复建，德胜门标原箭楼。",sites:["eastWall","eastTower","westWall","qianmen","desheng","yongding"],
      spoken:[
        say("现在认两段留下的墙。东边从崇文门以东走到东南角楼，是明城墙遗址公园。西边在西便门桥附近，内城西墙南端还剩约二百米。","memory"),
        say("正阳门还留着城楼和箭楼，德胜门留下的是箭楼。再往南，今天见到的永定门城楼是后来在原址复建的。从残墙、城门到复建的城楼，走到现场就能分清。"),
      ],
      actions:[
        setPlan(null,{inner:"lost",outer:"lost"}),
        setPlan("认两段留下的墙",{survivors:"surviving"}),
        pin("明城墙遗址公园","eastWall","东便门段 · 残墙","liang-city-standing"),
        pin("东南角楼","eastTower","内城东南角楼","liang-city-standing"),
        panel("明城墙遗址公园","east","eastWall"),
        pin("西便门桥附近","westWall","西便门段 · 残墙","liang-city-standing"),
        panel("还剩约二百米","west-remnant","westWall"),
        pin("正阳门还留着","qianmen","正阳门 · 城楼、箭楼","liang-city-standing"),
        pin("德胜门留下","desheng","德胜门 · 箭楼","liang-city-standing"),
        panel("德胜门留下","standing","desheng"),
        pin("永定门城楼","yongding","永定门 · 复建","liang-city-rebuilt"),
        panel("在原址复建","rebuilt","yongding"),
      ],sources:[ruins,westPark,eastPark,desheng,axis,modernGates],
    },
    {
      ...base,...local,...plan(["inner"],["outer"],["axis"],["survivors"]),
      phase:"aftermath",eraLabel:"今日寻迹",when:"今天 · 城墙遗址与规划档案",area:"北京老城 / 明城墙遗址公园",
      heading:"城墙剩下的几段，图纸上未实行的办法",
      opening:"清华大学艺术博物馆曾展出建议稿与梁思成的手迹。遗址与图纸可以对照阅读。",sites:["eastWall","westWall","qianmen"],
      spoken:[
        say("规划建议书和讨论城墙的手稿，后来在清华大学艺术博物馆展出。先看看纸上给城墙留出的地方，再去东便门，沿今天留下的那段砖墙走一走。","memory"),
        say("把地图从城墙慢慢拉远。下一篇转回一九五二年的朝鲜半岛，去看上甘岭的坑道里，卫生员怎样照看伤员。","transition"),
      ],
      actions:[
        setPlan(null,{inner:"lost",outer:"lost",survivors:"surviving"}),
        pin(null,"eastWall","东便门段 · 残墙","liang-city-standing"),
        pin(null,"westWall","西便门段 · 残墙","liang-city-standing"),
        panel("规划建议书和讨论城墙的手稿","archive","qianmen"),
        panel("沿今天留下的那段砖墙","today","eastWall"),
        {type:"guidance",cue:"把地图从城墙",view:[116.374,39.91,.81],compactView:[116.371,39.948,.62],guidance:"收回北京老城全景。下一篇转向朝鲜半岛。"},
        panel("下一篇转回","next","eastWall"),
      ],sources:[archive,eastPark,ruins],
      relatedStories:[link("guard-modern-shangganling","上甘岭的坑道卫生员")],
    },
  ],{eraLabel:"当代 · 北京",shortLabels:true});
}
