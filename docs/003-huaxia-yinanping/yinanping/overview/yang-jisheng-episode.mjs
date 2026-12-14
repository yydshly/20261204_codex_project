import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const yangJishengId="emotion-v4-yang-jisheng";
export const yangJishengTitle="杨继盛的奏疏与遗嘱";

const bio=["《明史》卷二〇九 · 杨继盛传","https://zh.wikisource.org/wiki/明史/卷209#楊繼盛"];
const works=["四库本《杨忠愍集》· 奏疏、年谱、临刑诗与提要","https://zh.wikisource.org/wiki/楊忠愍集"];
const will=["《杨椒山先生集》卷三 · 遗嘱与张氏《愿代夫死疏》","https://www.shidianguji.com/zh/book/HY2428/chapter/1kp9zm20rbsix"];
const account=["王世贞《行状》及同书所附徐阶墓志、旌忠祠碑记","https://www.shidianguji.com/book/HY2428/chapter/1llxl41dlh2jn"];
const mongol=["故宫博物院 · 俺答汗","https://www.dpm.org.cn/lemmas/243967.html"];
const border=["《密云县志》· 1550年古北口、密云战事","https://www.bjmy.gov.cn/stmy/zjmy/szzz/202307/P020231219413292408428.pdf#page=557"];
const oldPlace=["香港中文大学 ·《读史方舆纪要》狄道地望","https://humanum.arts.cuhk.edu.hk/Lexis/lexi-mf/chinaPlaces.php?pid=060801000"];
const home=["中国雄安官网 · 容城杨氏","https://www.xiongan.gov.cn/20250114/3875ca98dd194448bdaeb1e89b4c8f57/c.html"];
const shrine=["北京市文物局 · 杨椒山祠保护范围","https://wwj.beijing.gov.cn/bjww/wwjzzcslm/1737418/1738088/1742741/548249/index.html"];
const memorial=["北京市文物局 · 达智桥旧居与清代建祠","https://wwj.beijing.gov.cn/bjww/362760/362770/622991/index.html"];
const museum=["河北省文物局 · 河北博物院藏杨继盛《谏草卷》","https://wenwu.hebei.gov.cn/doc/003/002/439/00300243948_b8067238.pdf#page=3"];
const gui=["《明史》卷二八七 · 归有光传","https://zh.wikisource.org/wiki/明史/卷287#歸有光"];
const qi=["《明史》卷二一二 · 戚继光传","https://zh.wikisource.org/wiki/明史/卷212#戚繼光"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({
  ...place(name,coords,source,description,labelSide),precision,
});
const places={
  kunshan:loc("昆山 · 上一篇",[120.96,31.38],gui,"归有光的家乡。向北转到京师为叙事换场。","right"),
  beijing:loc("北京 · 嘉靖年间的京师",[116.397,39.922],bio,"朝廷与日后审案所在。图标京师，奏疏流转与庭审为示意。","right"),
  rongcheng:loc("容城 · 今河北容城",[115.861,39.048],home,"杨继盛籍贯。图指今县城附近。","left"),
  tumer:loc("蒙古土默特部 · 长城以北",[111.35,41.78],mongol,"俺答所领一部。只示京师以北的相对方位，点位不表示汗庭或疆界。","right","region"),
  mingSide:loc("明 · 边镇以内",[112.65,39.19],bio,"表示明朝边镇与京师所处的一侧。","right","region"),
  datong:loc("大同 · 北边重镇",[113.30,40.08],bio,"大同与宣府一带是明廷北部防线和马市讨论涉及的地方。","left"),
  xuanfu:loc("宣府 · 今河北宣化",[115.05,40.61],border,"京师西北的边镇，图取今日宣化一带。","above"),
  gubeikou:loc("古北口 · 京师东北的关口",[117.156,40.690],border,"1550年俺答军在此打开边口，南下经密云。","right","site"),
  miyun:loc("密云 · 今北京密云一带",[116.843,40.379],border,"古北口至京师途中经过的密云。地图按大致方向描绘。","right"),
  lintao:loc("狄道 · 今甘肃临洮",[103.86,35.38],oldPlace,"杨继盛被贬为狄道县典史。精确宅址与行程未详。","left"),
  zhucheng:loc("诸城 · 今山东诸城",[119.410,35.99],bio,"仇鸾败后，杨继盛转为诸城知县。","right"),
  nanjing:loc("南京 · 短暂任职",[118.796,32.055],bio,"杨继盛回京前曾调任南京户部主事。","right"),
  westMarket:loc("西市 · 史书所记",[116.398,39.917],bio,"《明史》称在京师西市处决。地图仅标京师一带，不指认为某个现代街口。","left","region"),
  baoding:loc("保定 · 旌忠祠",[115.48,38.86],account,"官方在保定立祠，图标保定旧城区一带。","left","region"),
  shrine:loc("达智桥胡同 · 杨椒山祠",[116.369,39.897],shrine,"清代在旧居立祠，北京市文物局公示保护范围。图示胡同一带。","right","region"),
  shijiazhuang:loc("石家庄 · 河北博物院",[114.523,38.042],museum,"河北博物院藏《明杨继盛谏草卷》。","left","site"),
  taizhou:loc("浙江台州 · 下一篇",[121.14,28.86],qi,"兼顾下篇战事的区域方位。","right","region"),
};
const base={map:"ming-beijing",mapLayout:"yang-jisheng",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-beijing-defense.svg",cellSize:96,columns:3,
    roles:["official","commander","emperor"],caption:"按身份绘制的人物示意"},
};
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:yangJishengId+"-"+id,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
});
const coast=[110.7,26.7,124.0,42.0];
const region=[101.4,29.2,120.5,42.0];
const frontier=lens("frontier",[109.6,38.35,118.9,43.05],[114.58,40.8,1],"古北口、密云与京师的相对位置",[114.02,40.8,.90]);
const city=lens("capital",[115.82,39.49,116.97,40.33],[116.38,39.92,1],"嘉靖年间的北京 · 城内地点按区域示意",[116.38,39.91,.88]);
const pin=(cue,place,label,owner="yj-ming")=>({type:"city-control",cue,place,label,owner});
const stage=(cue,state,place="beijing")=>({type:"yang-jisheng-visual",cue,state,place,locate:false});
const run=(cue,path,direction,tone,traveler="party",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4100,
});
const northNote="底色为1420年疆域年例 · 本幕地名与事件按嘉靖年间";
const capitalNote="京师城区定位 · 文书和人物的位置关系为示意";

export function yangJishengEpisode(quote) {
  return episode(places,[
    {
      ...base,physical_map:false,
      regionalCamera:{id:yangJishengId+"-handoff",bounds:coast,start:[119.7,34.05,1],compactStart:[118.9,34.5,.92]},
      phase:"opening",when:"明嘉靖年间 · 从昆山到京师",area:"昆山 / 河北容城 / 北京",
      heading:"从昆山的家事，转到嘉靖朝的京师",
      opening:"镜头向北。先看容城和北京，再看北边的战事怎样进入兵部的案头。",
      caption:northNote,sites:["kunshan","rongcheng","beijing"],
      spoken:[
        say("上一回，归有光把家人的话写在昆山的旧书斋里。还是嘉靖年间，这回把地图往北移。京城西南有个容城，今天属河北。杨继盛就出身在那里，号椒山。","context"),
        say("史书说，他小时候放牛，经过村塾听见孩子读书，才托哥哥向父亲求得读书的机会。后来他中了进士，调到北京兵部任职。京师的北边，这时正有一场边患。","action"),
      ],
      actions:[
        pin(null,"kunshan","昆山 · 上一篇","yj-memory"),
        {...callout("把地图往北移","沿地图北看 · 江南转到京师"),view:[116.9,37.1,1.06]},
        pin("京城西南","beijing","北京 · 明朝京师"),
        pin("有个容城","rongcheng","容城 · 杨继盛家乡"),
        character("杨继盛就出身","rongcheng","杨继盛","official","字仲芳 · 号椒山","调到北京"),
        stage("经过村塾","childhood","rongcheng"),
        character("调到北京","beijing","杨继盛","official","兵部员外郎"),
      ],
      sources:[bio,gui,home],
    },
    {
      ...base,...frontier,
      contextMap:{...frontier.contextMap,labelsOnly:true,references:[
        {place:"tumer",name:"蒙古土默特部",idleLabel:"蒙古土默特部",pointOnly:true},
        {place:"mingSide",name:"明 · 边镇以内",idleLabel:"明 · 边镇以内",pointOnly:true},
      ]},
      phase:"action",when:"1550年秋到次年 · 庚戌之变与马市",area:"长城北部 / 古北口 / 密云 / 宣府 / 大同 / 京师",
      heading:"俺答军到了北京城外，朝廷要不要开马市",
      opening:"先看古北口和京师的关系，再向西找宣府、大同。进军方向与议开的市场用两种颜色区分。",
      caption:"只标双方方位与边镇 · 进兵虚线示意走向",
      sites:["tumer","gubeikou","miyun","beijing","xuanfu","datong"],
      spoken:[
        say("1550年，长城以北，蒙古土默特部首领俺答率兵南来。部队攻入古北口，经密云逼近北京，在京城外劫掠。这就是史书说的庚戌之变。","context"),
        say("仇鸾当时是嘉靖倚重的将领。他主张在边镇开马市，通过交易缓和冲突。看京师西北的宣府和大同，就是开市的地方。杨继盛反对，他担心通了市就放松防守，边军和百姓还会受害。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 城外受扰"),
        {type:"orientation",cue:"蒙古土默特部",places:["tumer"]},
        pin("攻入古北口","gubeikou","古北口 · 明边关","yj-north"),
        pin("经密云","miyun","密云 · 入关后","yj-north"),
        {...run("攻入古北口",["gubeikou","miyun","beijing"],"向西南逼近京城 · 俺答军","enemy","rider","仇鸾当时"),travelerCount:2},
        stage("在京城外劫掠","suburbs"),
        character("仇鸾当时","beijing","仇鸾","commander","嘉靖倚重的边将","杨继盛反对"),
        stage("开马市","market","xuanfu"),
        pin("宣府和大同","xuanfu","宣府 · 开市"),
        pin("宣府和大同","datong","大同 · 开市"),
        stage("放松防守","defense","datong"),
      ],
      sources:[bio,mongol,border,works],
    },
    {
      ...base,...lens("demotion",region,[110.6,36.7,1],"由北京西向甘肃，再看回任所",[110.5,36.7,.9]),
      phase:"action",when:"嘉靖三十年至三十一年 · 被贬又起用",area:"北京 / 狄道 / 诸城 / 南京",
      heading:"上疏之后，他从京师被贬到狄道",
      opening:"西去的虚线表示贬所方向，回任按职位先后点亮。两条线都按已知节点画。",
      caption:"按已知任职地标方向 · 任所之间的实际道路未详",sites:["beijing","lintao","zhucheng","nanjing"],
      spoken:[
        say("这份反对开马市的奏疏，把他送进了诏狱。朝廷把他贬为狄道县典史，一个县里的小官。从京师向西，狄道就在今天甘肃临洮。史书记，当地孩子有人想读书，他请老师来教，还卖了自己的马，置田资助学生。","context"),
        say("后来仇鸾的罪事败露，杨继盛获起用。先到山东诸城做知县，又调南京，后来回到北京兵部，管武官选任。此时内阁领头的大臣，也就是首辅，是严嵩。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 原任"),
        pin("狄道县典史","lintao","狄道 · 今甘肃临洮","yj-local"),
        run("从京师向西",["beijing","lintao"],"向西 · 贬往狄道的方向","dispatch","party","当地孩子"),
        stage("当地孩子","school","lintao"),
        stage("卖了自己的马","soldHorse","lintao"),
        pin("山东诸城","zhucheng","诸城 · 起用为知县","yj-local"),
        run("山东诸城",["lintao","zhucheng"],"向东 · 起用到诸城","return","party","又调南京"),
        pin("又调南京","nanjing","南京 · 调任户部","yj-local"),
        run("又调南京",["zhucheng","nanjing"],"南下 · 调任南京","return","party","回到北京"),
        run("回到北京",["nanjing","beijing"],"向北 · 回任北京兵部","return"),
        character("首辅，是严嵩","beijing","严嵩","official","内阁首辅"),
      ],
      sources:[bio,oldPlace,account],
    },
    {
      ...base,...city,
      phase:"action",when:"1553年 · 嘉靖三十二年",area:"京师 / 兵部 / 朝廷",
      heading:"再写一份奏疏，他要皇帝细查严嵩",
      opening:"从兵部的奏疏看三件事，再看奏疏末尾请皇帝向谁核实。",
      caption:capitalNote,sites:["beijing"],
      spoken:[
        say("1553年，杨继盛上疏弹劾严嵩，列了十条罪状、五种结党手法。他指控严嵩的子孙冒领战功，还指控有些将官花钱买到官职，再从士卒身上克扣；地方官送礼升迁，又回过头向百姓多收。","context"),
        say("他还说，经手奏疏的官员先把文书送严嵩看，使皇帝难以听见别人的话。他请求嘉靖帝查问内阁大臣，也可叫来皇子裕王、景王核问。奏疏到了御前，严嵩就抓住了这一句。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 奏疏呈到京师"),
        character("杨继盛上疏","beijing","杨继盛","official","兵部武选司员外郎","十条罪状"),
        stage("十条罪状","charges"),
        stage("冒领战功","merit"),
        stage("从士卒身上克扣","soldiers"),
        stage("向百姓多收","civilians"),
        stage("先把文书送严嵩看","paperPath"),
        character("他请求嘉靖帝","beijing","嘉靖帝","emperor","明世宗 · 朱厚熜","皇子裕王"),
        stage("皇子裕王、景王","princes"),
      ],
      sources:[works,bio],
    },
    {
      ...base,...city,
      phase:"action",when:"1553—1555年 · 京师狱中",area:"京师 / 诏狱 / 刑部",
      heading:"从请求查问，转成了刑部要审的罪名",
      opening:"文书从弹劾转为定罪。原疏请求查问二王，案件随后转到是否假传王令。",
      caption:capitalNote,sites:["beijing"],
      spoken:[
        say("嘉靖追问他为什么提到两位皇子。按《明史》的说法，严嵩从旁加重了皇帝的疑怒。杨继盛被关进诏狱，受杖一百，接着交给刑部定罪。","context"),
        say("刑部侍郎王学益想以假传亲王命令来定他死罪。郎中史朝宾不同意，反被调离。案子最后还是判了死刑，但当时没有立即执行。杨继盛从1553年关到了1555年。","resolution"),
      ],
      actions:[
        pin(null,"beijing","北京 · 诏狱与刑部按城区示意"),
        stage("为什么提到两位皇子","inquiry"),
        stage("被关进诏狱","prison"),
        character("王学益想以","beijing","王学益","official","刑部侍郎","郎中史朝宾"),
        stage("假传亲王命令","sentence"),
        character("郎中史朝宾","beijing","史朝宾","official","刑部郎中 · 有异议","案子最后"),
        stage("史朝宾不同意","objection"),
        stage("从1553年关到了1555年","wait"),
      ],
      sources:[bio,account],
    },
    {
      ...base,...city,
      phase:"action",when:"1555年秋 · 张氏上书",area:"京师 / 家中 / 宫门",
      heading:"张氏在狱外供给饭食，最后还想递进去一份疏",
      opening:"把最后一次处决名单、张氏送给狱中的日用和她到宫门递疏分开看。",
      caption:"京师只标城区 · 张氏所述供给场面为示意",sites:["beijing"],
      spoken:[
        say("1555年秋，朝廷复核死刑。张经、李天宠是另一桩案子里的官员。《明史》记载，严嵩把杨继盛的名字附在二人后面报上去，也获准处决。","context"),
        say("妻子张氏在自己的奏疏里说，这几年家里贫困，她靠纺线、做鞋，供给狱中丈夫的饭食。她到宫门前递疏，求朝廷再看一遍案子；若一定要杀，就让自己代他赴死。《明史》记，严嵩压下了这份奏疏。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 张氏上书"),
        stage("朝廷复核死刑","review"),
        stage("名字附在二人后面","addName"),
        stage("她靠纺线、做鞋","support"),
        stage("到宫门前递疏","plea"),
        stage("压下了这份奏疏","blocked"),
      ],
      sources:[bio,will],
    },
    {
      ...base,...city,
      phase:"resolution",when:"1555年 · 嘉靖三十四年",area:"京师 / 狱中 / 西市",
      heading:"奏疏没送进去，遗嘱留给了孩子",
      opening:"给朝廷的抗辩与给子女的话分开。临刑诗采用文集所收的一首。",
      caption:"西市据史书只标北京城区 · 临刑诗据《杨忠愍集》",sites:["beijing","westMarket"],quote,
      spoken:[
        say("临刑前，杨继盛给两个儿子写下遗嘱。比如嘱咐他们，姐姐若过得穷，就要照顾她；遇上亲友有难，能帮多少就帮多少。王世贞还记下，他把自写的年谱交给长子杨应尾。","context"),
        say("这一年，杨继盛被处死。《明史》写的是京师西市，地图只标北京城区。临刑诗有不止一种传本，文集所存的一首，最后留下这两句。","resolution"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"beijing","北京 · 狱中遗嘱"),
        stage("给两个儿子写下遗嘱","will"),
        stage("姐姐若过得穷","care"),
        stage("交给长子杨应尾","yearbook"),
        pin("京师西市","westMarket","西市 · 史书记名，图标城区","yj-loss"),
        stage("被处死","execution","westMarket"),
        {...stage(quote.text,"poem","westMarket"),cueKind:"quote",text:quote.text},
      ],
      sources:[will,works,account,bio],
    },
    {
      ...base,map:"today",...lens("aftermath",[112.9,27,123.0,41.4],[116.45,37.35,1],"从北京、保定和石家庄转向浙江",[116.1,37.35,.96]),
      phase:"aftermath",eraLabel:"隆庆初年 · 今日寻迹",when:"1567年以后 · 追赠、立祠与留书",area:"北京 / 保定 / 石家庄 / 浙江台州",
      heading:"人已经回不来，儿子还带着年谱奔走",
      opening:"过去的朝廷追赠，落地的地方祠，以及今天可查的馆藏，分别标在地图上。",
      caption:"今日点位标文保范围或馆藏 · 转向台州是下一篇",sites:["shrine","baoding","shijiazhuang","taizhou"],
      spoken:[
        say("处决七年后，严嵩罢官。隆庆初年，穆宗朝追赠杨继盛，谥号忠愍。王世贞记载，长子杨应尾带着父亲的年谱来请他写行状，后来徐阶又为杨继盛写了墓志。","context"),
        say("保定有人请求为他立祠，后来有了旌忠祠。北京达智桥胡同的旧居，清代也改为杨椒山祠。今天，石家庄的河北博物院还藏着杨继盛的谏草。接下来把地图沿海向南，去看同在嘉靖年间的浙江台州。","memory"),
      ],
      actions:[
        pin(null,"beijing","北京 · 隆庆初年追赠"),
        stage("七年后，严嵩罢官","removed"),
        stage("谥号忠愍","honored"),
        stage("带着父亲的年谱","son"),
        pin("保定有人请求","baoding","保定 · 旌忠祠","yj-memory"),
        stage("有了旌忠祠","baoding","baoding"),
        pin("达智桥胡同","shrine","达智桥 · 杨椒山祠","yj-memory"),
        pin("河北博物院","shijiazhuang","石家庄 · 河北博物院","yj-memory"),
        stage("藏着杨继盛的谏草","collection","shijiazhuang"),
        {...callout("沿海向南","向南看浙江海岸 · 接台州篇"),view:[119.6,31.1,1.06]},
        pin("浙江台州","taizhou","台州 · 下一篇","yj-memory"),
      ],
      relatedStories:[link("guard-mq-taizhou","戚继光与台州")],
      sources:[bio,account,shrine,memorial,museum,qi],
    },
  ],{eraLabel:"明 · 嘉靖年间",shortLabels:true});
}
