import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const taizhouId="guard-mq-taizhou";
export const taizhouTitle="戚继光与台州 · 从义乌到新河";

const history=["《明史》卷二一二 · 戚继光传","https://zh.wikisource.org/wiki/明史/卷212#戚繼光"];
const yearbook=["戚祚国等编《戚少保年谱耆编》卷二","https://www.shidianguji.com/zh/book/CADAL02084638/chapter/1lb0mkdhtr4eh"];
const gazette=["台州地方志 · 明代台州烽堠与抗倭考述","https://tzsz.zjtz.gov.cn/art/2013/6/25/art_1229142720_54040644.html"];
const coastStudy=["郑琦《台州海门卫及其所城调查研究》","https://journal.tzc.edu.cn/202405.pdf#page=45"];
const people=["台州地方志 · 谭纶、戚继光、张元勋传略","https://tzsz.zjtz.gov.cn/art/2019/2/26/art_1229206684_54284979.html"];
const recruit=["山东地情档案 · 戚继光选兵","https://shandong-chorography.org/database/a/section/86/article/39/"];
const record=["《无锡文博》刊载明代戚继光表功碑与义乌兵研究","https://www.wxmuseum.cn/StaticFile/pdfviewer/PDF/201403.pdf#page=41"];
const organize=["戚继光《纪效新书》卷一 · 选兵、编队与器械","https://www.shidianguji.com/zh/book/NGJ892411999026990158521/chapter/1lvmy0jvyt8ve"];
const drill=["戚继光《纪效新书》卷二 · 队形、号令与相互接应","https://www.shidianguji.com/zh/book/NA05877/chapter/1kcu4j00ua0pn"];
const campaign=["山东地情档案 · 台州大捷","https://shandong-chorography.org/database/zzmj/section/5/article/11/"];
const shrine=["台州地方志 · 椒江戚继光纪念馆","https://tzsz.zjtz.gov.cn/art/2019/5/9/art_1229207895_54437687.html"];
const stone=["台州地方志 · 临海桃渚古城","https://tzsz.zjtz.gov.cn/art/2019/2/26/art_1229206683_54284856.html"];
const next=["《明史》卷二二三 · 潘季驯传","https://zh.wikisource.org/zh-hans/明史/卷223"];

const loc=(name,coords,source,description,labelSide="right",precision="region")=>({
  ...place(name,coords,source,description,labelSide),precision,
});
const places={
  beijing:loc("北京 · 上一篇",[116.397,39.922],history,"上一故事的京师，此处是叙事转场。","left","city"),
  zhejiang:loc("浙江沿海 · 明代倭患重地",[121.94,29.28],coastStudy,"只标浙江外海方向。海上武装成分复杂，图点不指认单一来源或航路。","right"),
  zheMing:loc("明 · 浙江",[119.9,30.18],people,"标注明代浙江的大致区域。","left"),
  ningbo:loc("宁波 · 浙东府城",[121.55,29.87],people,"戚继光早年在浙江分守宁波、绍兴、台州。","right","city"),
  taizhou:loc("台州府城 · 今临海老城",[121.128,28.849],people,"明代台州府治在临海。现代台州市的行政区域比这个城大得多。","left","city"),
  haimen:loc("海门卫 · 今椒江口",[121.448,28.687],coastStudy,"椒江入海附近的防守据点。图标旧卫城一带。","right"),
  tao:loc("桃渚所城 · 今临海桃渚古城",[121.536,28.829],stone,"旧防城范围。明代当地曾多次面临海上袭扰。","right","site"),
  xinhe:loc("新河所城 · 今温岭新河镇",[121.447,28.462],coastStudy,"图取今日新河镇区，所城及城上各处行动只作示意。","below"),
  yiwu:loc("义乌 · 浙江内陆",[120.080,29.307],recruit,"1559年募兵的区域。义乌、金华在台州西北，图不指认具体招募或训练场。","left","city"),
  jinhua:loc("金华府 · 义乌所属",[119.65,29.10],history,"《明史》合称金华、义乌为招募新兵的地方。","left","city"),
  ninghai:loc("宁海 · 北路告急",[121.43,29.29],campaign,"明军分路应对海边的进犯，戚继光主力所在的宁海方向。","above","city"),
  eastSea:loc("台州近海 · 来船方向",[121.82,28.67],yearbook,"来船的方向起点只放在近海，不由图线推断某一港口。","right"),
  huangyan:loc("黄岩 · 乘船援新河",[121.26,28.65],yearbook,"年谱记唐尧臣率所遣部兵从黄岩乘舟，经海门赴援。","left","city"),
  wentai:loc("温岭新塘一带 · 追击方向",[121.38,28.39],yearbook,"年谱称追至温岭，围于新塘。点标温岭区域，未据古籍核定当日地点的现代坐标。","left"),
  huajie:loc("花街 · 台州府城东郊约位",[121.170,28.855],gazette,"多种记载均称花街在府城东面，里数不同。只标东郊大致方位。","right"),
  qitou:loc("健跳、圻头一带 · 台州东偏北",[121.575,29.050],campaign,"这一线的海上武装另向府城活动，图按健跳一带标示。","right"),
  xianju:loc("仙居方向 · 台州府城以西",[120.57,28.86],history,"《明史》所记仙居一路，落点用于表示西向。","left"),
  xinghua:loc("福建兴化 · 今莆田城区一带",[119.007,25.430],history,"1562年戚军在兴化附近作战，天明居民以牛酒慰劳。此点在福建。","left"),
  museum:loc("戚继光纪念馆 · 今椒江东山",[121.448,28.682],shrine,"戚继光路100号，图取东山西南麓纪念馆一带。","right","site"),
  peixian:loc("沛县 · 下一篇的治河区域",[116.94,34.71],next,"从海防切到黄河与运河，以沛县一带衔接潘季驯篇。","left","city"),
};

const base={map:"ming-beijing",mapLayout:"taizhou-defense",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-beijing-defense.svg",cellSize:96,columns:3,
    roles:["official","commander","emperor"],caption:"按身份绘制的人物示意"},
};
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:taizhouId+"-"+id,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
});
const broad=lens("handoff",[112.3,25.1,125.0,42.4],[118.7,35,1],"从北京沿海向南，到浙东台州",[118.6,35.1,.86]);
const zhe=lens("zhe",[118.8,27.7,122.4,30.8],[120.83,29.25,1],"浙江内陆义乌与东边台州",[120.75,29.32,.93]);
const shore=lens("shore",[120.44,28.13,122.03,29.73],[121.24,28.91,1],"从宁海沿海岸看到海门和新河",[121.23,28.91,.91]);
const xinhe=lens("xinhe",[120.94,28.18,121.91,29.02],[121.48,28.52,1],"黄岩、海门与新河所城",[121.45,28.58,.89]);
const town=lens("town",[120.48,28.30,121.85,29.42],[121.07,28.9,1],"台州府城、城东花街与西侧山地",[121.13,28.9,.89]);
const pin=(cue,place,label,owner="tz-ming")=>({type:"city-control",cue,place,owner,label});
const show=(cue,state,place="taizhou")=>({type:"taizhou-visual",cue,state,place,locate:false});
const move=(cue,path,direction,tone,traveler,until,extra={})=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4800,...extra,
});
const coastalNote="沿海防守节点据史料 · 虚线表示方向";
const troopNote="编队和器械按《纪效新书》作示意";

export function taizhouEpisode() {
  return episode(places,[
    {
      ...base,...broad,
      contextMap:{...broad.contextMap,labelsOnly:true,references:[
        {place:"zheMing",name:"明 · 浙江",idleLabel:"明 · 浙江",pointOnly:true},
      ]},
      phase:"opening",when:"明嘉靖年间 · 从京师转到浙东",area:"北京 / 宁波 / 台州府城",
      heading:"北边的奏疏读完，沿海边向南看看台州",
      opening:"从北京沿海向南。分辨明代台州府城与椒江入海口，故事里的海防据点都围绕它们。",
      caption:"北京到浙江为地图转场 · 台州府城在今临海",sites:["beijing","ningbo","taizhou"],
      spoken:[
        say("上一回，杨继盛在嘉靖朝的北京上疏，北方的边患进了奏折。现在沿海岸向南，到浙江。宁波再往南是台州。明代台州的府城在今天的临海，离海边还有一段距离。","context"),
        say("那几十年，史书把从海上来劫掠的武装叫作倭寇。里面既有日本人，也有参与劫掠的中国人。船一靠岸，受害的往往先是海边村镇。抢完村落，他们还会顺着道路往内陆城镇去。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 上一篇","tz-muted"),
        {...callout("沿海岸向南","向南 · 视线从京师转到浙江"),view:[119.78,31.61,1.05]},
        pin("宁波再往南","ningbo","宁波 · 浙东"),
        pin("今天的临海","taizhou","台州府城 · 今临海"),
        pin("从海上来劫掠","zhejiang","浙江近海 · 来船方向","tz-raid"),
        show("也有参与劫掠的中国人","pirates","zhejiang"),
        show("受害的往往先是海边村镇","shoreHomes","taizhou"),
      ],
      sources:[history,coastStudy,people],
    },
    {
      ...base,...shore,
      phase:"action",when:"嘉靖后期 · 台州海防",area:"海门卫 / 桃渚 / 新河 / 台州府城",
      heading:"海门、桃渚和新河，是府城前面的防线",
      opening:"海门在入海口，桃渚靠海，新河在南。三处卫所的任务，与内陆府城的安危连在一起。",
      caption:"卫所据点按旧址一带标示 · 河道用现代底图作参照",sites:["taizhou","haimen","tao","xinhe"],
      spoken:[
        say("先认几个地方。海门卫在椒江口，管着进出江口的防线。往东有桃渚所城，往南是新河所城，在今天温岭的新河镇。卫和所是明朝沿海驻军的机构，平时有人守城、望海和报信。","context"),
        say("海边的防守时常吃紧。戚继光从山东调到浙江，早先有过援军走不通、赶不上的时候。他发现原来的卫所兵少经战阵。台州知府谭纶已经在当地招过乡兵，戚继光也请准再募新兵。","action"),
      ],
      actions:[
        pin(null,"taizhou","台州府城 · 今临海"),
        pin("海门卫在椒江口","haimen","海门卫 · 控椒江口"),
        pin("往东有桃渚","tao","桃渚 · 海边所城"),
        pin("往南是新河","xinhe","新河 · 今温岭新河"),
        show("守城、望海和报信","outposts","haimen"),
        character("戚继光从山东","haimen","戚继光","commander","由山东调任浙江","他发现"),
        show("卫所兵少经战阵","oldTroops","haimen"),
        character("台州知府谭纶","taizhou","谭纶","official","台州知府 · 曾募乡兵","戚继光也请准"),
      ],
      sources:[history,coastStudy,people],
    },
    {
      ...base,...zhe,
      phase:"action",when:"1559年 · 嘉靖三十八年",area:"金华府 / 义乌",
      heading:"到义乌去，请种田和采矿的人来当兵",
      opening:"从台州往西北看义乌。招募的是当地人，图上从村落聚到县城表示应募。",
      caption:"义乌招募按县域定位 · 聚集动画表示应募",sites:["taizhou","yiwu","jinhua"],
      spoken:[
        say("1559年，戚继光去金华府的义乌募兵。义乌在台州西北，远离海岸。他看中的是当地敢任事的乡民，不少是种田的农户和采矿的工人。义乌知县赵大河帮着招募，本地人陈大成也带了人来应募。","context"),
        say("来的人很多，最后选出数千人，各家史料记的人数有出入。愿意当兵，只是第一步。戚继光要把从各乡来的新兵编进同一支队伍，让他们听得懂同一套号令，也知道站在身边的人该做什么。","action"),
      ],
      actions:[
        pin(null,"taizhou","台州 · 海防方向"),
        pin("金华府的义乌","jinhua","金华府 · 浙中","tz-muted"),
        pin("金华府的义乌","yiwu","义乌 · 募兵"),
        show("农户和采矿的工人","villages","yiwu"),
        character("义乌知县赵大河","yiwu","赵大河","official","知县 · 协助募兵","本地人陈大成"),
        character("本地人陈大成","yiwu","陈大成","commander","义乌人 · 带乡众应募","来的人很多"),
        show("带了人来应募","gather","yiwu"),
        show("最后选出数千人","numbers","yiwu"),
        show("编进同一支队伍","roll","yiwu"),
      ],
      sources:[history,recruit,record],
    },
    {
      ...base,...zhe,
      phase:"action",when:"从应募到成队 ·《纪效新书》",area:"义乌募兵 / 浙东水网",
      heading:"让每个人知道，身边那个人在做什么",
      opening:"画面跟着旁白切换身份、编队、号令和器械。图里每个小人代表一种职责。",
      caption:troopNote,sites:["yiwu","haimen"],
      spoken:[
        say("新兵按队编起来，有人领队，有人执盾，也有人负责长兵器。沿海河港和湿地多，队伍得练在有限的地方一起走、一起停。书里记下了用旗鼓传令的办法。平日反复练过，才知道听见号令时和同伴怎样配合。","context"),
        say("人们常说的鸳鸯阵，讲的是不同职责怎样接上。盾牌负责遮护，狼筅是一种带枝杈的长兵器，长枪和短兵器也各有分工。只看一个人的武艺，解释不了这支队伍怎么打仗。这批乡民，就是后来戚家军的骨干。","action"),
      ],
      actions:[
        pin(null,"yiwu","义乌 · 新兵来处"),
        show("按队编起来","teams","yiwu"),
        pin("沿海河港和湿地","haimen","海门卫 · 沿海部署"),
        show("沿海河港和湿地","wetlands","haimen"),
        show("用旗鼓传令","signals","yiwu"),
        show("常说的鸳鸯阵","together","yiwu"),
        show("盾牌负责遮护","shields","yiwu"),
        show("是一种带枝杈","branches","yiwu"),
        show("各有分工","cooperate","yiwu"),
        show("戚家军的骨干","ready","yiwu"),
      ],
      sources:[history,organize,drill],
    },
    {
      ...base,...shore,
      phase:"action",when:"1561年春夏 · 台州多处告急",area:"宁海 / 海门 / 桃渚 / 新河",
      heading:"戚继光往宁海去，海门还要留兵应援",
      opening:"蓝线看明军去往宁海，朱色虚线看海上来船逼近哪几个地方。",
      caption:coastalNote,sites:["ninghai","tao","haimen","xinhe"],
      spoken:[
        say("1561年，宁海一带有人遭劫。戚继光带主力往北赶，在海门留下兵力，预备支援别处。沿海的来船却分头行动。桃渚那边有人上岸，新河那边也起了警，城近处已经有人遭到抢掠。","context"),
        say("看地图，新河在海门以南，戚继光主力这时却在宁海方向。几处相距不近。新河能不能守住，要看留下的人怎么应付，也要看外面能不能及时送人来。","action"),
      ],
      actions:[
        pin(null,"haimen","海门卫 · 驻军策应"),
        pin("宁海一带","ninghai","宁海 · 北路告急"),
        move("主力往北赶",["haimen","ninghai"],"向北 · 戚继光赴宁海","dispatch","column","沿海的来船"),
        show("在海门留下兵力","reserve","haimen"),
        pin("桃渚那边","tao","桃渚 · 来船分路","tz-raid"),
        move("桃渚那边",["eastSea","tao"],"海上来船 · 逼近桃渚","enemy","boat","新河那边"),
        pin("新河那边","xinhe","新河 · 所城告急","tz-raid"),
        move("新河那边",["eastSea","xinhe"],"向西南 · 另一股逼近新河","enemy","boat"),
        show("城近处已经有人","raid","xinhe"),
        show("新河能不能守住","wait","xinhe"),
      ],
      sources:[history,yearbook,campaign],
    },
    {
      ...base,...xinhe,
      phase:"action",when:"1561年 · 新河守城与驰援",area:"新河所城 / 黄岩 / 海门",
      heading:"城上是守卒和妇女，城外终于有援军来",
      opening:"先看片刻之间谁站上城墙，再看两路援军和乡兵、运粮的人怎样接上。",
      caption:"王氏与妇女据戚氏年谱 · 援军地点按史书节点标示",sites:["xinhe","huangyan","haimen","wentai"],
      spoken:[
        say("戚继光儿子编的年谱记载，母亲王氏当时在新河。城里守备单薄，她让留下的守卒和妇女穿上军装，站上城头。城外的人远远看着，疑心城里已有准备，一时没敢逼近。台州地方志还记载，来犯者后来攻城，没有打下来。","context"),
        say("戚继光派楼楠、胡守仁赶去。唐尧臣率部，从黄岩乘船经海门来援。附近的县也派乡兵接应，主簿丁满运军粮。新河解围后，年谱还记到追击温岭新塘一带的伤亡，姜金等三名军士没能回来。","action"),
      ],
      actions:[
        pin(null,"xinhe","新河 · 所城军民"),
        pin("母亲王氏当时在新河","xinhe","新河 · 王氏组织守城"),
        show("母亲王氏当时在新河","wang","xinhe"),
        show("守卒和妇女穿上军装","wall","xinhe"),
        show("没敢逼近","watch","xinhe"),
        show("没有打下来","held","xinhe"),
        show("楼楠、胡守仁赶去","reinforce","xinhe"),
        character("唐尧臣率部","huangyan","唐尧臣","official","督兵来援 · 黄岩出发","从黄岩乘船"),
        pin("从黄岩乘船","huangyan","黄岩 · 水路来援"),
        pin("经海门来援","haimen","海门 · 援军节点"),
        move("从黄岩乘船",["huangyan","haimen","xinhe"],"黄岩经海门 → 新河 · 援军方向","dispatch","boat","附近的县"),
        pin("经海门来援","xinhe","新河 · 援军抵达"),
        show("乡兵接应","helpers","xinhe"),
        show("主簿丁满运军粮","provisions","xinhe"),
        pin("温岭新塘一带","wentai","温岭 · 新塘地望未定","tz-muted"),
        show("姜金等三名军士","loss","wentai"),
      ],
      sources:[yearbook,gazette,campaign],
    },
    {
      ...base,...town,
      phase:"resolution",when:"1561年 · 台州府城与花街",area:"宁海方向 / 桃渚 / 台州府城 / 花街",
      heading:"府城墙还在修，戚家军和来犯者都赶到了花街",
      opening:"标出两支队伍往府城赶的方向。最后看花街的位置和被掳居民如何获救。",
      caption:"花街在府城东郊，确址未定 · 路线表示总体走向",sites:["ninghai","tao","taizhou","huajie"],
      spoken:[
        say("另一边，桃渚方向的来犯者向西奔台州府城。城墙有些地方还没修完，据年谱，城里人担心再不走就来不及了。戚继光闻讯，带兵从宁海方向赶回府城。士卒到城下还没吃饭，知府发了粮，正要做饭，又接到来犯者已到城东花街的消息。","context"),
        say("戚家军在花街迎战。台州地方志记，这一仗救下了被掳的男女。参加作战的队伍里，就有在义乌应募的陈大成。史料能告诉我们有人获救，他们各自怎样回到家里，留下来的记录就少了。","resolution"),
      ],
      actions:[
        pin(null,"taizhou","台州府城 · 今临海"),
        pin("桃渚方向","tao","桃渚 · 来犯方向","tz-raid"),
        move("向西奔台州府城",["tao","huajie"],"向西 · 逼近台州府城","enemy","party","戚继光闻讯"),
        show("城墙有些地方还没修完","repair","taizhou"),
        show("城里人担心","families","taizhou"),
        pin("从宁海方向","ninghai","宁海方向 · 戚军折返"),
        move("从宁海方向赶回",["ninghai","taizhou"],"向南折返 · 戚军赶回府城","dispatch","column","戚家军在花街迎战"),
        show("知府发了粮","meal"),
        pin("城东花街","huajie","花街 · 府城东郊","tz-raid"),
        move("在花街迎战",["taizhou","huajie"],"出府城向东 · 花街迎战","dispatch","column"),
        show("救下了被掳的男女","rescue","huajie"),
        character("义乌应募的陈大成","huajie","陈大成","commander","从义乌应募，见于花街战事"),
      ],
      sources:[history,yearbook,gazette,record],
    },
    {
      ...base,...lens("south",[117.5,24.6,122.4,30.2],[120.03,27.6,1],"台州到福建兴化",[120.0,27.65,.91]),
      phase:"resolution",when:"1561年之后 · 台州暂解，部队转战福建",area:"台州 / 仙居方向 / 福建兴化",
      heading:"新河和府城没有失守，军队又被调往福建",
      opening:"先看台州这一轮战事如何收束，再跟着下一年的调令转到福建。",
      caption:"以史书所记战区标方向 · 福建兴化与台州各为一处",sites:["taizhou","qitou","xianju","xinghua"],
      spoken:[
        say("花街之后，健跳、圻头一带的另一支武装也向台州活动，戚继光又在仙居方向出兵截击。《明史》把这一轮台州作战记为九战皆捷。新河和府城守住了。台州地方志还记到，白水洋打完后，有百姓出城慰劳回来的军士。","context"),
        say("到1562年，福建告急，戚继光又领兵南下。史书记在兴化附近打完仗，天亮时居民才知道军队到了，带着牛酒来慰劳。这件事发生在福建兴化，也让人从另一地的记载里看到，百姓和这些从乡里来的兵后来还有怎样的交会。","resolution"),
      ],
      actions:[
        pin(null,"taizhou","台州 · 府城守住"),
        pin("健跳、圻头","qitou","健跳、圻头 · 又有一路","tz-raid"),
        pin("仙居方向","xianju","仙居方向 · 台州西侧"),
        move("在仙居方向出兵",["taizhou","xianju"],"向西 · 仙居一线出击","dispatch","column","《明史》"),
        show("九战皆捷","nine"),
        show("有百姓出城慰劳","returns","taizhou"),
        pin("福建告急","xinghua","兴化 · 今福建莆田"),
        move("领兵南下",["taizhou","xinghua"],"向南 · 由浙入闽的方向","dispatch","column","带着牛酒"),
        show("带着牛酒","food","xinghua"),
      ],
      sources:[history,people,gazette],
    },
    {
      ...base,map:"today",...lens("memory",[115.5,27.2,123.0,36.1],[120.84,31.0,1],"从浙东遗址移到黄河、运河一带",[120.33,31.25,.90]),
      phase:"aftermath",eraLabel:"今日寻迹 · 浙江台州",when:"从台州的记忆，转向下一篇",area:"临海桃渚 / 温岭新河 / 椒江 / 沛县",
      heading:"今日还能见到的，是城墙、碑与海门的祠",
      opening:"回到今天的浙江。先点出看得见的地方，再沿地图向北转到黄河和运河一带。",
      caption:"今地按文物、纪念馆或镇区定位 · 沛县为下一篇",sites:["tao","xinhe","museum","peixian"],
      spoken:[
        say("今天回到台州，临海的桃渚还留着古城，地方志也录下新河记战事的碑名。海门人很早就为戚继光立祠，椒江的纪念馆设有台州抗倭史迹陈列。","memory"),
        say("下一篇仍在嘉靖年间。视线从台州的海口向北，到沛县一带的黄河和运河。我们接着讲潘季驯怎样接手治河。","memory"),
      ],
      actions:[
        pin("桃渚还留着古城","tao","桃渚古城 · 今天可寻"),
        show("桃渚还留着古城","oldTown","tao"),
        pin("新河记战事的碑名","xinhe","新河 · 志书记碑","tz-muted"),
        show("新河记战事的碑名","inscription","xinhe"),
        pin("椒江的纪念馆","museum","椒江 · 戚继光纪念馆"),
        show("椒江的纪念馆","museum","museum"),
        {...callout("从台州的海口向北","镜头向北 · 从海防接到治河"),view:[118.65,33.04,1.08]},
        pin("到沛县一带","peixian","沛县 · 下一篇","tz-muted"),
      ],
      relatedStories:[link("emotion-fl-pan-jixun","潘季驯治河")],sources:[stone,people,shrine,next],
    },
  ],{eraLabel:"明 · 嘉靖后期",shortLabels:true});
}
