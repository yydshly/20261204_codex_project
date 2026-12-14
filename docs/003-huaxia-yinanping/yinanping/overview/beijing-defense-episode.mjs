import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {yuQianTerritories} from "./yu-qian-territories.mjs";

export const beijingDefenseId="guard-middle-yu-qian-beijing";
export const beijingDefenseTitle="土木堡败后 · 北京怎么守下来";

const yu=["《明史》卷一七〇 · 于谦传","https://zh.wikisource.org/wiki/明史/卷170#于謙"];
const ying=["《明史》卷十 · 英宗前纪","https://zh.wikisource.org/wiki/明史/卷10"];
const jing=["《明史》卷十一 · 景帝纪","https://zh.wikisource.org/wiki/明史/卷11"];
const wang=["《明史》· 王竑传","https://www.shidianguji.com/book/LS0024/chapter/LS0024_666"];
const city=["北京市人大常委会 · 明北京城垣与九门","https://www.bjrd.gov.cn/fwhd/bjrdzz/2025n/d2q/bjsq02/202503/t20250318_4037622.html"];
const post=["朱利峰《长城文化带上的驿传系统》· 土木驿与宣府","https://www.bjskpj.cn/xsdwmsj-kpjz/150-2016-01-29-04-25-40/2016-01-29-04-26-26/20254-2024-11-28-03-41-36"];
const border=["董耀会《明长城宣府镇和土木之变》","https://paper.people.com.cn/rmzk/html/2024-08/26/content_26077479.htm"];
const outer=["《建筑遗产》· 嘉靖外城原规划考","https://www.jgcm.ac.cn/jah/cn/article/pdf/preview/10.12329/20969368.2024.02007.pdf#page=6"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({
  ...place(name,coords,source,description,labelSide),mapName:name.split(" · ")[0],precision,
});
const places={
  nanjing:loc("南京 · 明初国都",[118.796,32.055],yu,"方孝孺篇所讲的地方。1449年朝中又有人提议往南京撤。","right"),
  beijing:loc("北京 · 1421年升为京师",[116.394,39.924],city,"1449年英宗被俘后，北京还在明朝手中。"),
  juyong:loc("居庸关 · 北京西北",[116.071,40.290],post,"由京师通宣府的一道关口。1450年使臣在此迎候归来的英宗。","above","site"),
  xuanfu:loc("宣府 · 今张家口宣化",[115.05,40.61],border,"和大同一样，是京师西北方向的边防重镇。","above"),
  datong:loc("大同 · 今山西大同",[113.30,40.08],ying,"英宗亲征抵达大同，随后东撤。","left"),
  tumu:loc("土木堡 · 今河北怀来土木镇",[115.60,40.385],post,"图标土木堡一带。出征明军归途遭围，英宗被俘。","below","region"),
  zijing:loc("紫荆关 · 今河北易县西北",[115.17,39.43],jing,"十月也先进攻北京经过的关隘。孙祥战死。","left","site"),
  liangxiang:loc("良乡 · 今北京房山一带",[116.14,39.73],yu,"《明史》记也先挟上皇由良乡西去。","below","region"),
  tongzhou:loc("通州 · 京师东面的存粮地",[116.655,39.91],yu,"于谦请官军前往支取通州积粮。标通州旧城一带。","right"),
  henan:loc("河南 · 调兵方向",[114.35,34.80],yu,"史书列河南军为援军来源之一。图示区域，不逐营复原。","left","region"),
  shandong:loc("山东 · 调兵方向",[117.01,36.66],yu,"调入的军队包括山东备倭军。图示区域，不逐营复原。","right","region"),
  suburb:loc("京城外 · 附郭住户",[116.337,39.921],yu,"入城迁置只按城内外关系演示，不指定每户住处和入城门。","left","region"),
  desheng:loc("德胜门 · 城北",[116.380,39.949],city,"明内城北门，石亨、范广等曾在这一带迎敌。","above","site"),
  xizhi:loc("西直门 · 城西",[116.355,39.940],city,"明内城西面，孙镗等曾在这一带迎敌。","left","site"),
  zhangyi:loc("旧彰义门一带 · 旧城西南约位",[116.330,39.889],outer,"史书写到彰义门和土城附近居民。图按旧地望标区域，与后来建成的广安门分开。","below","region"),
  nanpalace:loc("南宫 · 宫城东南一带",[116.4025,39.9084],jing,"英宗归京后居南宫。图按宫城东南部分标大致位置。","right","region"),
  ming1449:loc("明 · 1440年代范围示意",[108.9,34.8],border,"复用本项目已标注的历史疆域年例。"),
  oirat1449:loc("瓦剌 · 1440年代范围示意",[106.0,47.4],border,"瓦剌是蒙古诸部中的一支。疆域为年代样本。"),
  joseon:loc("朝鲜 · 年例参照",[126.8,37.4],jing,"图中作为东北侧政权参照。"),
};
const refs=[
  {place:"ming1449",name:"明",idleLabel:"明",color:"#b5694d"},
  {place:"oirat1449",name:"瓦剌",idleLabel:"瓦剌",color:"#81759a"},
  {place:"joseon",name:"朝鲜",idleLabel:"朝鲜",color:"#728c84"},
];
const early=["ming1449","oirat1449","joseon"];
const base={
  map:"ming-beijing",mapLayout:"beijing-defense",physical_map:true,prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-beijing-defense.svg",cellSize:96,columns:3,
    roles:["official","commander","emperor"],caption:"依身份绘制的人物示意"},
};
const lens=(id,bounds,start,locatorOverview,compactStart)=>({
  regionalCamera:{id:beijingDefenseId+"-"+id,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},
});
const frontier=[111.7,38.0,118.3,42.3], around=[114.7,38.95,116.94,40.38];
const capital=[116.279,39.856,116.488,39.987];
const close=lens("city",capital,[116.387,39.921,.96],"北京明内城 · 九门地望",[116.38,39.925,.93]);
const pin=(cue,place,label,owner="bj-ming")=>({type:"city-control",cue,place,owner,label});
const stage=(cue,state,place="beijing",locate=false)=>({type:"beijing-defense-visual",cue,place,state,locate});
const steer=(cue,view,guidance)=>({...callout(cue,guidance),view});
const path=(cue,sites,direction,tone,traveler,until)=>({
  ...arrow(cue,sites,direction,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4300,
});

export function beijingDefenseEpisode() {
  return episode(places,[
    {
      ...base,...lens("entry",[89,24,133,55],[113.76,39.14,.99],"明朝京师与北方瓦剌",[115.1,40.21,.94]),
      contextMap:{replaceTerritories:true,territories:yuQianTerritories,principal:"ming1449",references:refs,locatorOverview:"明朝京师与北方瓦剌"},
      initialTerritories:early,
      phase:"opening",when:"1421年迁都以后 · 1449年边警",area:"南京 / 北京 / 宣府 / 大同",
      heading:"国都从长江边迁到北方，边上的消息离北京很近",
      opening:"从方孝孺篇的南京看回北京，认清京师和北方重镇的关系。",
      caption:"明、瓦剌与朝鲜 · 1440年代疆域样本",
      sites:["nanjing","beijing","xuanfu","datong"],
      spoken:[
        say("方孝孺那一篇停在南京。后来朱棣把国都迁到北京。地图跟着北移，过了京城再向西北看，宣府和大同是明朝的边防重镇。","context"),
        say("再往北、西北，是瓦剌。它是蒙古诸部中的一支，也先这时领着势力很强的一部。1449年，边报告急，明英宗朱祁镇决定亲自领兵出关。","action"),
      ],
      actions:[
        pin(null,"nanjing","南京 · 上一篇","bj-past"),
        pin("迁到北京","beijing","北京 · 明朝京师"),
        path("把国都迁到北京",["nanjing","beijing"],"南京 → 北京 · 迁都方向","dispatch","letter","宣府和大同"),
        pin("宣府和大同","xuanfu","宣府 · 今宣化"),
        pin("宣府和大同","datong","大同 · 边防重镇"),
        {type:"orientation",cue:"是瓦剌",places:["oirat1449"]},
        stage("边报告急","frontier","beijing"),
      ],
      sources:[ying,yu,city,border],
    },
    {
      ...base,...lens("tumu",frontier,[115.09,40.30,1],"京师、宣府和大同之间",[115.15,40.32,.96]),
      phase:"action",when:"1449年 · 正统十四年秋",area:"北京 / 居庸关 / 宣府 / 大同 / 土木堡",
      heading:"出关的队伍折回，没能回到北京",
      opening:"出征、回撤与被俘是三件先后发生的事。土木堡就在回京途中。",
      caption:"按史书记载的节点标出方向 · 不复原古路",
      sites:["beijing","juyong","xuanfu","datong","tumu"],
      spoken:[
        say("英宗的队伍从北京向西，经居庸关、宣府到大同。兵部尚书邝埜先前劝过英宗不要亲征，仍随军出发。兵部侍郎于谦留在北京。","context"),
        say("明军从大同折回，在今河北怀来的土木堡被围。邝埜等人战死，许多士卒也没能回去。英宗被俘。败报传进京城，少掉的是京营里一大批能马上出战的人。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 出发地"),
        pin("经居庸关","juyong","居庸关 · 出关"),
        pin("宣府到大同","xuanfu","宣府 · 今宣化"),
        pin("宣府到大同","datong","大同 · 到达"),
        path("从北京向西",["beijing","juyong","xuanfu","datong"],"出征向西 · 北京到大同","march","garrison","从大同折回"),
        character("于谦留在北京","beijing","于谦","official","留在京师治兵部","从大同折回"),
        pin("从大同折回","tumu","土木堡 · 怀来一带"),
        path("从大同折回",["datong","xuanfu","tumu"],"折回向东 · 大同到土木堡","survivors","garrison","英宗被俘"),
        pin("土木堡被围","tumu","土木堡 · 回师被围","bj-crisis"),
        stage("邝埜等人战死","tumuLoss","tumu",true),
        character("英宗被俘","tumu","朱祁镇","emperor","明英宗 · 土木堡被俘"),
        path("败报传进京城",["tumu","juyong","beijing"],"败讯往东 · 传到京师","dispatch","letter"),
      ],
      sources:[ying,yu,post],
    },
    {
      ...base,...lens("decision",[109,29,123.2,42],[117.0,36.5,1],"北京、南京与南来援兵",[116.97,36.73,.94]),
      phase:"action",when:"农历八月至九月 · 留守与立景帝",area:"京师 / 南京 / 河南 / 山东",
      heading:"有人请南迁，于谦要留下来守",
      opening:"地图把朝臣提出的南迁方向和实际调兵方向分开。",
      caption:"南迁仅为提议 · 河南、山东以区域示意",
      sites:["beijing","nanjing","henan","shandong"],
      spoken:[
        say("得知英宗被俘，朝中有人主张南迁南京。于谦反对。他提起宋朝的南渡，担心一撤，北方就更难保住。英宗的弟弟朱祁钰先代管朝政，后来即位，是明景帝。","context"),
        say("守京得先把人调齐。于谦接掌兵部，请河南、山东等处的军队赶来，又要招募民兵，修整武器和甲胄。城里等的不只是命令，还有实实在在能赶来的人。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 明廷留守"),
        pin("南迁南京","nanjing","南京 · 南迁提议","bj-past"),
        path("南迁南京",["beijing","nanjing"],"朝议 · 拟向南迁","memory",false,"于谦反对"),
        stage("于谦反对","stay"),
        character("后来即位","beijing","朱祁钰","emperor","明景帝 · 在京主持朝政","守京得先"),
        pin("请河南、山东","henan","河南 · 援兵来源"),
        pin("请河南、山东","shandong","山东 · 援兵来源"),
        path("军队赶来",["henan","beijing"],"河南方向 · 调兵入京","march","garrison"),
        path("军队赶来",["shandong","beijing"],"山东方向 · 调兵入京","march","garrison"),
        stage("又要招募民兵","mobilize"),
      ],
      sources:[yu,jing],
    },
    {
      ...base,...lens("grain",[116.15,39.725,116.87,40.138],[116.50,39.92,1],"城东通州粮仓与京师",[116.48,39.96,.89]),
      phase:"action",when:"1449年 · 城还没开打",area:"北京内城 / 附郭 / 城东通州",
      heading:"从通州把粮运进来，也让城外住户进来",
      opening:"城东来的是军粮，邻近城墙进来的是居民。两种移动用不同颜色标示。",
      caption:"运粮按东西方位示意 · 居民入城不指定城门",
      sites:["beijing","tongzhou","suburb"],
      spoken:[
        say("北京东面的通州仓里存着粮。于谦担心留在城外被夺，提出让官军到通州去领，把多出来的粮算作运送的报酬。地图上这条线朝西，粮要送进京城。","context"),
        say("还有住在城墙附近的人。于谦请人把这些住户迁进城里，免得军队一动，他们还留在城外。进了哪扇门，后来各家住在哪里，传里没有逐户记。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 城内"),
        pin("通州仓里存着粮","tongzhou","通州 · 城东粮仓"),
        stage("通州仓里存着粮","store","tongzhou",true),
        path("官军到通州去领",["tongzhou","beijing"],"向西进京 · 通州粮食","supply","supply"),
        stage("算作运送的报酬","pay"),
        pin("城墙附近的人","suburb","附郭住户 · 城外示意","bj-people"),
        path("住户迁进城里",["suburb","beijing"],"附郭居民 · 入城避兵","civilian","refugees"),
        stage("住户迁进城里","families"),
      ],
      sources:[yu,jing,city],
    },
    {
      ...base,...lens("pass",around,[115.96,39.72,1],"紫荆关到北京 · 西南通道",[115.88,39.80,.9]),
      phase:"action",when:"农历十月 · 紫荆关失守",area:"紫荆关 / 北京",
      heading:"这次不是从土木堡来，瓦剌由北京西南逼近",
      opening:"城外来军从西南关口进入京畿，京城诸将已分守九门。",
      caption:"紫荆关至京城 · 进军方向示意",
      sites:["zijing","beijing"],
      spoken:[
        say("到了农历十月，也先带着被俘的英宗再次逼近北京。这次走的是北京西南面的紫荆关，在今天河北易县西北。关口被攻破，守将孙祥战死，瓦剌军继续往京城去。","context"),
        say("朝廷已让各路将领分守京城九门。于谦和石亨、范广等到了北面的德胜门一带。接下来只看这座城，哪边是城墙，哪边还有住户。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 明军分守"),
        pin("紫荆关","zijing","紫荆关 · 北京西南"),
        pin("关口被攻破","zijing","紫荆关 · 孙祥战死","bj-crisis"),
        stage("孙祥战死","passFalls","zijing",true),
        path("继续往京城去",["zijing","beijing"],"由西南逼近 · 瓦剌军","army","rider"),
        stage("分守京城九门","nine"),
      ],
      sources:[jing,yu,border,city],
    },
    {
      ...base,...close,
      phase:"action",when:"1449年 · 城北、城西与城西南",area:"德胜门 / 西直门 / 旧彰义门一带",
      heading:"德胜门有人守，城西南的住户也出了力",
      opening:"先认九座城门。北面的德胜门、西面的西直门和内城西南的旧彰义门一带依次标出。",
      caption:"九门与土城方位示意 · 旧彰义门非后建广安门",
      sites:["desheng","xizhi","zhangyi"],
      spoken:[
        say("先看北面的德胜门。石亨和范广带兵迎敌。到了西面的西直门，孙镗等人接着抵挡。来军又到了城西南旧彰义门一带，副总兵武兴在阵乱中战死。","context"),
        say("《明史》记载，瓦剌兵追到土城，附近居民爬上屋顶呼喊，投砖石帮忙。王竑和毛福寿等带的援兵赶到，来军这才退开。屋顶上那些人的名字和后来的日子，史书都没写。","action"),
      ],
      actions:[
        {type:"landmark-outline",coordinates:[[116.355,39.946],[116.434,39.950],[116.434,39.900],[116.355,39.900]]},
        stage(null,"nine"),
        pin("北面的德胜门","desheng","德胜门 · 北面"),
        stage("北面的德胜门","northGate","desheng"),
        character("石亨和范广","desheng","范广","commander","德胜门迎敌","西面的西直门"),
        pin("西面的西直门","xizhi","西直门 · 西面"),
        stage("西面的西直门","westGate","xizhi"),
        pin("旧彰义门一带","zhangyi","旧彰义门 · 西南一带","bj-people"),
        stage("副总兵武兴","oldGate","zhangyi"),
        stage("附近居民爬上屋顶","roof","zhangyi"),
        stage("援兵赶到","relief","zhangyi"),
        character("王竑和毛福寿","zhangyi","王竑","official","与毛福寿等援至","屋顶上那些人"),
        stage("屋顶上那些人","unknown","zhangyi"),
      ],
      sources:[yu,jing,wang,city,outer],
    },
    {
      ...base,...lens("withdraw",around,[115.97,39.79,1],"瓦剌退路与京师",[115.92,39.82,.95]),
      phase:"resolution",when:"1449年 · 城下相持结束",area:"京师 / 良乡 / 紫荆关 / 西直门",
      heading:"也先撤走，京城还要安抚逃难的人",
      opening:"往西的是撤出的瓦剌军，京城传出去的是守住城的消息。",
      caption:"撤军取史书记载节点 · 城外祭奠按西直门一带标示",
      sites:["beijing","liangxiang","zijing","xizhi"],
      spoken:[
        say("城下相持数日，也先见攻不下来，又听说各地援兵将至，带着英宗经良乡往西，出了紫荆关。北京守了下来，英宗这一年还没回来。","resolution"),
        say("附近仍有人惊惧南逃。兵部侍郎吴宁建议把胜讯传出去，让沿途军民知道京师还有人在守。年末，朝廷在西直门外祭奠阵亡官军。","resolution"),
      ],
      actions:[
        pin(null,"beijing","北京 · 仍由明军据守"),
        pin("经良乡往西","liangxiang","良乡 · 撤军经过"),
        pin("出了紫荆关","zijing","紫荆关 · 瓦剌出关"),
        path("经良乡往西",["beijing","liangxiang","zijing"],"向西退走 · 英宗仍被扣留","army","rider","附近仍有人"),
        pin("北京守了下来","beijing","北京 · 守住京师"),
        stage("仍有人惊惧南逃","escape"),
        stage("把胜讯传出去","bulletin"),
        pin("西直门外","xizhi","西直门外 · 祭阵亡者","bj-past"),
        stage("祭奠阵亡官军","memorial","xizhi",true),
      ],
      sources:[yu,jing],
    },
    {
      ...base,...lens("return",[115.84,39.74,116.62,40.50],[116.20,40.02,.98],"居庸关与入京方向",[116.21,40.08,.92]),
      phase:"aftermath",when:"1450年 · 迎回上皇",area:"居庸关 / 北京 / 南宫",
      heading:"一年后有人回到北京，兄弟俩住进不同的宫院",
      opening:"标出迎回英宗的居庸关和归京后的南宫。俘虏陆续获赎的具体归乡路线未详。",
      caption:"1450年 · 迎归节点示意",
      sites:["juyong","beijing","nanpalace"],
      spoken:[
        say("次年，朝廷派使者到瓦剌，杨善等迎回了英宗。明朝还在居庸关安排了迎候。入京后英宗住进南宫，仍称太上皇，景泰帝继续主政。","context"),
        say("回来的还有一些被掳走的人。《明史》记载，此后瓦剌使者来朝，常带着从前掳走的人。于谦请朝廷出物赎回他们，先后有数百人回来。各家怎样团聚，史书没有留下细目。","memory"),
        say("同一座北京城里，住着两位曾经在位的皇帝。几年以后，有人连夜到了南宫门前。接下来去看夺门之变。","memory"),
      ],
      actions:[
        pin("居庸关安排了迎候","juyong","居庸关 · 迎候上皇"),
        pin("入京后英宗","beijing","北京 · 上皇返京"),
        path("入京后英宗",["juyong","beijing"],"返京方向 · 居庸关向东南","return","party","回来的还有"),
        stage("住进南宫","twoCourts","nanpalace",true),
        stage("朝廷出物赎回","redeemed"),
        stage("有人连夜到了南宫","next","nanpalace",true),
      ],
      relatedStories:[link("emotion-treachery-duomen","于谦与夺门之变")],
      sources:[yu,jing],
    },
  ],{eraLabel:"明 · 京师与北边",shortLabels:true});
}
