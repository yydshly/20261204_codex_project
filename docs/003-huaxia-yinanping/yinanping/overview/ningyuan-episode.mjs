import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {yuanTombCoords} from "./she-guardian-episode.mjs";
import {ningyuanShore} from "./ningyuan-shore.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const ningyuanId="guard-mq-ningyuan";
export const ningyuanTitle="宁远与觉华岛 · 城守住了，岛没等到援军";

const shantang=["苏州市地方志办公室 · 山塘青山桥、五人墓","https://dfzb.suzhou.gov.cn/dfzb/szdq/202012/69ab70b5cd3b49adb61973b4329d63ed.shtml"];
const ming=["《明史》卷二五九 · 袁崇焕、金启倧与宁远守军","https://zh.wikisource.org/zh-hans/明史/卷259"];
const manchu=["《满洲实录》卷八 · 天命十一年正月攻宁远","https://sillok.history.go.kr/mc/id/qsilok_001_0080_0020_0010_0010"];
const islandBattle=["《清史研究》· 觉华岛之役（引明、金双方记录）","https://qsyj.ruc.edu.cn/EN/article/downloadArticleFile.do?attachType=PDF&id=1392"];
const oldTown=["辽宁省文化和旅游厅 · 兴城古城和城墙","https://whly.ln.gov.cn/whly/wlzt/lnww/zdwwbhdw/3319551CD2874AB88A55B327EB73BAA2/"];
const islandToday=["辽宁省文化和旅游厅 · 觉华岛现存遗迹","https://www.ln.gov.cn/web/sqgk/whly/ajjq/hld/2025101515350354147/index.shtml"];
const islandsList=["民政部等 ·《我国部分海域海岛标准名称》503号","https://www.gov.cn/xinwen/2018-06/08/5297114/files/c598d7ab3259486b846cb4f0777ce44c.pdf#page=18"];
const archive=["台北故宫博物院 · 院藏清代有關袁崇煥後裔文獻資料述介","https://www.npm.edu.tw/NewChineseArtDownload.ashx?bid=4095"];
const tomb=["北京市文物局 · 袁崇焕墓和祠","https://wwj.beijing.gov.cn/bjww/362771/362779/dlpqgzdwwbhdw/523490/index.html"];

const loc=(name,coords,source,description,labelSide="right",precision="region")=>({...place(name,coords,source,description,labelSide),precision});
const places={
  suzhou:loc("苏州山塘 · 上一篇",[120.581,31.331],shantang,"从上一段的苏州北望北京和辽西。线仅指阅读转场。"),
  beijing:loc("北京 · 明朝京师",[116.398,39.916],ming,"袁崇焕后来入援京师，最终在北京被处死。","left","city"),
  shanhai:loc("山海关",[119.756,40.013],ming,"明军连接河北与辽西的关口，城址约位。","left"),
  ningyuan:loc("宁远 · 今辽宁兴城古城",[120.7075,40.6208],oldTown,"明代宁远卫城旧址。图点取兴城古城一带。","left","site"),
  juehua:loc("觉华岛 · 又名菊花岛",[120.796667,40.498333],islandsList,"民政部等公布的觉华岛经纬度。标岛屿位置，无特定仓址、登岸点或遇难处。","right"),
  shore:loc("觉华岛对岸 · 陆海分界示意",[120.775,40.557],islandBattle,"仅用于画由岸向岛的方向；史料中的实际行进线路没有复原。","left"),
  qiantun:loc("前屯 · 今绥中前卫一带",[120.025,40.190],ming,"前屯卫驻点取今前卫镇一带。","left"),
  jinzhou:loc("锦州",[121.134,41.116],ming,"明军曾恢复驻守，高第撤守具，后来又整顿锦州城防。","left","city"),
  daling:loc("大凌河一带",[121.562,41.172],ming,"用于表示撤出前沿防线的大致方位。","above"),
  youtun:loc("右屯卫 · 今右卫镇一带",[121.774,41.028],ming,"明军北线的一处重要据点。","below"),
  liao:loc("辽河 · 渡河一带",[122.22,41.31],manchu,"标辽河及渡河大致方向，渡口约位。","right"),
  liaoyang:loc("辽阳",[123.181,41.265],ming,"广宁失守前，辽阳已入后金。地图取旧城一带。","right","city"),
  shenyang:loc("沈阳 · 后金都城",[123.454,41.795],manchu,"努尔哈赤已迁都沈阳，进军线只画《满洲实录》有记载的主要方位。","right","city"),
  jizhou:loc("蓟州 · 今天津蓟州",[117.408,40.047],ming,"袁崇焕带兵入援京师时抵达蓟州。","left","city"),
  donghuashi:loc("东花市 · 袁崇焕墓和祠",yuanTombCoords,tomb,"东花市斜街52号。是后世纪念地点。","right","site"),
  ming1626:loc("明",[114.4,36.5],atlas,"1626年例。辽西单城状态单独标识。","left"),
  jin1626:loc("后金",[124.9,43.0],atlas,"1626年例，后金在明东北。","right"),
  joseon1622:loc("朝鲜",[127.9,38.15],atlas,"取1622年例作相邻政权方位参考。","right"),
};
const initialTerritories=["ming1626","jin1626","joseon1622"];
const region={initialTerritories,contextMap:{
  replaceTerritories:true,territories:lateMingTerritories,principal:"ming1626",
  references:initialTerritories.map((key,index)=>({
    place:key,name:places[key].name,idleLabel:places[key].name,color:["#b5694d","#866984","#6b8b83"][index],
  })),
}};
const base={map:"qing-before",mapLayout:"ningyuan",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物按身份绘制 · 场面与人数示意"},
};
const camera=(key,bounds,start,compactStart)=>({regionalCamera:{id:ningyuanId+"-"+key,bounds,start,compactStart}});
const close=(key,bounds,start,compactStart,locatorOverview,fullMapContext=region)=>({...camera(key,bounds,start,compactStart),physical_map:true,
  contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext,
});
const east=camera("north-of-shanhaiguan",[110.5,29.6,129.3,44.3],[120.10,37.26,.98],[119.90,36.88,.90]);
const corridor=camera("liaoxi",[118.90,39.48,124.17,42.39],[121.61,41.12,.98],[121.56,41.07,.89]);
const coast={...close("city-and-offshore",[120.42,40.30,121.10,40.85],[120.75,40.612,1.12],[120.75,40.61,.93],
  "辽宁兴城古城与觉华岛 · 今地参照"),waterDetail:ningyuanShore,
  mapAttribution:["Natural Earth 岸线",ningyuanShore.source[1]]};
const capital=camera("capital",[115.4,38.95,122.55,42.05],[118.33,40.61,.95],[118.37,40.67,.9]);
const today=close("beijing-memorial",[116.18,39.73,116.62,40.05],[116.39,39.945,1.06],[116.39,39.945,.93],
  "北京旧城与东花市 · 寻迹点",null);
const regionNote="明、后金取1626年例 · 朝鲜取1622年例 · 单城另标";
const coastNote="现代岸线 · 城、岛分别标示 · 行进线只示方向";
const mark=(cue,place,label,owner="ny-ming")=>({type:"city-control",cue,place,label,owner});
const pan=(cue,guidance,view)=>({...callout(cue,guidance),view});
const visual=(cue,state,place)=>({type:"ningyuan-visual",state,place,cue,locate:false});
const route=(cue,nodes,description,tone,traveler,until)=>({
  ...arrow(cue,nodes,description,tone,traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:4300,
});
const local=(cue,place,name,role,detail,until)=>character(cue,place,name,role,detail,until);

export function ningyuanEpisode(){
  return episode(places,[
    {
      ...base,...east,...region,phase:"opening",when:"1626年 · 明与后金",area:"苏州 / 北京 / 山海关 / 辽西",
      heading:"从苏州北望，宁远是哪一道关外屏障",
      opening:"沿着山海关外的海岸往东北看，先认宁远，再认近海的觉华岛。",
      caption:regionNote,sites:["suzhou","beijing","shanhai","ningyuan","juehua"],
      spoken:[
        say("上一回在苏州山塘，我们读了五人的碑记。同是天启六年，北边也有消息传到京师。先找北京，再向东看山海关。出了关，沿辽西海边往东北，才到宁远。宁远的东南面，海里还有一座觉华岛。","context"),
        say("辽阳和沈阳已在后金手里。后金迁都沈阳，和明朝隔着辽西走廊对峙。守宁远的人叫袁崇焕。他原来做过知县，广宁失守后，他到关外察看防务，也受过差遣，安置退到前屯的辽东人。","context"),
      ],
      actions:[
        mark(null,"suzhou","苏州 · 山塘五人墓","ny-memory"),
        mark("先找北京","beijing","北京 · 明朝京师"),
        mark("向东看山海关","shanhai","山海关 · 明军把守的关口"),
        pan("出了关，沿辽西海边","从山海关向东北看宁远，再看东南面的岛",[120.59,40.02,1.62]),
        route("沿辽西海边往东北",["shanhai","qiantun","ningyuan"],"山海关 → 宁远 · 向东北认路","planned","direction","辽阳和沈阳"),
        mark("才到宁远","ningyuan","宁远 · 今兴城古城"),
        mark("一座觉华岛","juehua","觉华岛 · 宁远东南近海","ny-island"),
        mark("辽阳和沈阳","liaoyang","辽阳 · 后金所据","ny-jin"),
        mark("后金迁都沈阳","shenyang","沈阳 · 后金都城","ny-jin"),
        local("他原来做过知县","ningyuan","袁崇焕","official","从知县转到兵部，后来经办宁远、前屯防务"),
        mark("安置退到前屯","qiantun","前屯 · 安置辽人的地方"),
      ],
      sources:[shantang,ming,manchu,atlas,oldTown,islandsList],
    },
    {
      ...base,...corridor,...region,phase:"action",when:"1623—1625年 · 先修城，再议撤军",area:"山海关 / 宁远 / 锦州 / 右屯卫",
      heading:"前面的几座城撤了，袁崇焕留下来",
      opening:"看城点如何变化。北边是后金，明军撤收守具时，宁远仍有守军。",
      caption:regionNote,sites:["shanhai","ningyuan","jinzhou","daling","youtun"],
      spoken:[
        say("孙承宗主张把防线放在山海关外，派袁崇焕和满桂守宁远。祖大寿等人按新的规制修城，城墙修成以后，商旅往来，有离乡的人在这里安顿。","action"),
        say("后来高第接管辽东军务，下令撤走锦州、右屯和大凌河等处的守具，把屯兵收回关内。金启倧管钱粮和城工。他上书反对，说好不容易安顿下来的百姓又要流离。史书也记下撤收时有人死在途中。袁崇焕坚持留守宁远。","action"),
      ],
      actions:[
        mark(null,"shanhai","山海关"),
        mark("把防线放在山海关外","ningyuan","宁远 · 关外设防"),
        local("袁崇焕和满桂守宁远","ningyuan","满桂","general","明军总兵，和袁崇焕一同守宁远","后来高第接管"),
        visual("按新的规制修城","wall","ningyuan"),
        visual("有离乡的人","settle","ningyuan"),
        {type:"ningyuan-visual",state:"close",cue:"撤走锦州"},
        pan("撤走锦州","锦州、右屯卫和大凌河一带先撤，宁远尚有守军",[121.42,41.29,1.07]),
        mark("撤走锦州","jinzhou","锦州 · 撤守具","ny-withdrawn"),
        mark("右屯和大凌河","youtun","右屯卫 · 撤守具","ny-withdrawn"),
        mark("大凌河等处","daling","大凌河 · 撤守具","ny-withdrawn"),
        route("把屯兵收回关内",["jinzhou","qiantun","shanhai"],"屯兵向西南撤 · 往关内","retreat","column","金启倧管钱粮"),
        visual("他上书反对","warning","ningyuan"),
        local("金启倧管钱粮","ningyuan","金启倧","official","通判。核对钱粮、督办城工，处理军民争讼","袁崇焕坚持留守"),
        visual("袁崇焕坚持留守","stay","ningyuan"),
      ],
      sources:[ming,atlas,oldTown],
    },
    {
      ...base,...corridor,...region,phase:"action",when:"1626年初 · 后金西进",area:"辽河 / 锦州 / 宁远 / 山海关",
      heading:"后金军往西过辽河，宁远闭城准备",
      opening:"用箭头看行进方向，再跟着城外撤收和城里备粮的讲解推近。",
      caption:regionNote,sites:["shenyang","liao","jinzhou","ningyuan","shanhai"],
      spoken:[
        say("一六二六年初，后金的努尔哈赤领兵，向西渡过辽河，再沿着辽西的走廊，到宁远城外。袁崇焕和满桂把将士召到一起，决定守城。","action"),
        say("守军把守城用具搬进城，烧掉城外民居，不让来军取用。对住在城外的人，这是失去家屋。哪家迁到了哪里，史书没有逐户留下记载。金启倧在城里给守卒备饭。","action"),
      ],
      actions:[
        mark(null,"ningyuan","宁远 · 明军守城"),
        mark("向西渡过辽河","liao","辽河 · 后金军往西渡","ny-jin"),
        local("后金的努尔哈赤领兵","shenyang","努尔哈赤","general","后金大汗，亲率军队进攻宁远","袁崇焕和满桂"),
        route("向西渡过辽河",["shenyang","liao","jinzhou","ningyuan"],"后金军往西渡辽河，再向西南到宁远","army","column","把将士召到一起"),
        pan("到宁远城外","后金军到了宁远，视线从辽西收进卫城",[120.89,40.71,1.18]),
        visual("决定守城","stay","ningyuan"),
        visual("烧掉城外民居","homes","ningyuan"),
        visual("给守卒备饭","rations","ningyuan"),
        local("在城里给守卒备饭","ningyuan","金启倧","official","备守城士卒的饭食"),
      ],
      sources:[ming,manchu,oldTown,atlas],
    },
    {
      ...base,...coast,phase:"action",when:"1626年 · 宁远攻守",area:"宁远旧城",
      heading:"城守住了，管粮的人没能活下来",
      opening:"盯住宁远城点。这里有将领，也有被史书记下名字的士卒和管粮人。",
      caption:"城防为示意 · 火炮和守城位置未逐一落图",sites:["ningyuan"],
      spoken:[
        say("后金军向城墙进攻。史书记下一名福建士卒，罗立。袁崇焕让他用西洋大炮向城外来军开火。后金第二天再攻，还是没能拿下宁远。","action"),
        say("替守城士卒备饭的金启倧却在发炮时死了，具体经过史书没有明说。朝廷后来追赠他官职。罗立的名字留在这次守城记载里，之后去了哪里，这段史传没有交代。","memory"),
      ],
      actions:[
        mark(null,"ningyuan","宁远 · 明军守城"),
        visual("向城墙进攻","siege","ningyuan"),
        local("福建士卒，罗立","ningyuan","罗立","army","《明史》记其奉命发炮，后事未载","替守城士卒备饭"),
        visual("用西洋大炮","gun","ningyuan"),
        mark("没能拿下宁远","ningyuan","宁远 · 后金未克"),
        local("备饭的金启倧","ningyuan","金启倧","official","史传记因发炮身亡，后来获追赠"),
        visual("朝廷后来追赠","jinLegacy","ningyuan"),
        visual("罗立的名字","luoRecord","ningyuan"),
      ],
      sources:[ming,manchu,oldTown,ningyuanShore.source],
    },
    {
      ...base,...coast,phase:"action",when:"1626年 · 宁远解围后",area:"宁远 / 辽西岸边 / 觉华岛",
      heading:"岛上屯着粮，海水却冻住了",
      opening:"把城与岛放在一幅近图里。岛点据公布坐标，冰上行进线仅表方向。",
      caption:coastNote,sites:["ningyuan","juehua"],
      spoken:[
        say("离开城墙这头，顺着海岸看向东南。觉华岛平时有驻军，也有居民，岛上屯着给关外明军用的粮食。宁远解围后，后金分兵去打这座岛。","action"),
        say("当时海面封冻。明军曾凿冰自保，有奏报说冰开了又冻上。后金军踏冰到了岛上。宁远守军已经疲惫，还在修补守城后的工事，没能出兵相救。","action"),
      ],
      actions:[
        mark(null,"ningyuan","宁远 · 已解围"),
        pan("顺着海岸看向东南","海在宁远的东南，城和岛隔着水",[120.749,40.576,1.18]),
        mark("觉华岛平时","juehua","觉华岛 · 有驻军、居民和军粮","ny-island"),
        visual("岛上屯着","store","juehua"),
        visual("当时海面封冻","ice","juehua"),
        route("后金军踏冰到了岛上",["shore","juehua"],"由岸向岛 · 冰上方向示意","army","column","没能出兵相救"),
        mark("后金军踏冰","juehua","觉华岛 · 后金军登岛","ny-jin"),
        visual("没能出兵相救","noAid","juehua"),
      ],
      sources:[ming,islandBattle,islandsList,islandToday,oldTown,ningyuanShore.source],
    },
    {
      ...base,...coast,phase:"aftermath",when:"1626年 · 城与岛的两份战报",area:"宁远 / 觉华岛",
      heading:"同在一个海湾，一边报捷，一边失援",
      opening:"保留两处地名与不同城点颜色。伤亡数字有异载，图示不代填总数。",
      caption:coastNote,sites:["ningyuan","juehua"],
      spoken:[
        say("觉华岛失守，参将金冠和许多军民遇难，存粮也被焚毁。不同史料记下的死伤人数并不一致，岛上普通人又多没留下姓名。朝廷奖励宁远守将，也因失援撤掉了经略高第和总兵杨麒的官职。","memory"),
        say("几个月后，明军又在岛上驻扎水师。留下的船重新编入防务。往后还能看到岛上运粮、停船的记录，那些从战乱里活下来的岛民各自如何安顿，现有记载没有说清。","memory"),
      ],
      actions:[
        mark(null,"ningyuan","宁远 · 守住"),
        mark(null,"juehua","觉华岛 · 失守","ny-jin"),
        local("参将金冠","juehua","金冠","general","在觉华岛遇难，史传也记当地许多军民死难","朝廷奖励宁远守将"),
        visual("许多军民遇难","loss","juehua"),
        visual("朝廷奖励宁远守将","dispatches","ningyuan"),
        mark("又在岛上驻扎水师","juehua","觉华岛 · 数月后再驻水师","ny-island"),
        visual("又在岛上驻扎水师","boats","juehua"),
      ],
      sources:[ming,islandBattle,islandToday,islandsList,ningyuanShore.source],
    },
    {
      ...base,...capital,...region,phase:"aftermath",when:"1627—1630年 · 宁锦、回援与袁崇焕案",area:"宁远 / 锦州 / 蓟州 / 北京",
      heading:"又过几年，袁崇焕从辽西赶去救京师",
      opening:"宁锦再战和袁案发生在宁远之战后。两次进军与问罪分开看。",
      caption:regionNote,sites:["jinzhou","ningyuan","shanhai","jizhou","beijing"],
      spoken:[
        say("次年，后金再次进攻宁远、锦州，明军两处都守住了。到一六二九年，皇太极领兵从另外的关口越过长城，向北京逼近。袁崇焕从辽西西行，经蓟州赶去救京师。","context"),
        say("崇祯随后将袁崇焕下狱。一六三零年，袁崇焕被处死，家属流放。清修《明史》记有后金放出消息的反间说。同一传里也记了朝廷追问他私自议和、处死毛文龙的事。单凭一条传闻，讲不尽这件案子。","resolution"),
      ],
      actions:[
        mark(null,"ningyuan","宁远 · 明军驻守"),
        mark("再次进攻宁远、锦州","jinzhou","锦州 · 1627年守住"),
        visual("明军两处都守住了","secondDefense","ningyuan"),
        {type:"ningyuan-visual",state:"close",cue:"到一六二九年"},
        mark("经蓟州","jizhou","蓟州 · 袁崇焕行军有载"),
        mark("向北京逼近","beijing","北京 · 1629年受兵"),
        route("袁崇焕从辽西西行",["ningyuan","shanhai","jizhou","beijing"],"明军往西回援 · 主要方向","march","column","崇祯随后"),
        pan("崇祯随后","镜头停在京师，分清回援和被治罪",[116.83,40.10,1.12]),
        mark("袁崇焕被处死","beijing","北京 · 袁崇焕被处死","ny-withdrawn"),
        visual("《明史》记有后金","case","beijing"),
      ],
      sources:[ming,archive,oldTown,atlas],
    },
    {
      ...base,...today,map:"today",phase:"aftermath",when:"1630年以后 · 北京东花市",area:"北京 / 东花市",
      heading:"从战报走到东花市，接着看留下的墓和碑",
      opening:"以今天的东花市定位墓祠。谁最先收殓，留到下一篇按家族传述来讲。",
      caption:"现代地点 · 东花市斜街52号",sites:["beijing","donghuashi"],
      relatedStories:[link("emotion-folk-she-guardian","佘家守墓")],
      spoken:[
        say("宁远城墙今天还在辽宁兴城，觉华岛也还有明代古营城遗迹。把地图转到北京东花市，这里留下了袁崇焕的墓和祠。","memory"),
        say("墓前的石碑是在清代立的。碑能看见，最初是谁安葬他，则还有一段佘家代代讲下来的往事。顺着这座小院，下一篇看守墓的人。","memory"),
      ],
      actions:[
        mark("北京东花市","donghuashi","东花市 · 袁崇焕墓和祠","ny-memory"),
        pan("这里留下了袁崇焕的墓和祠","从京师旧城转到东花市，下一篇从墓院讲起",[116.408,39.929,1.21]),
        visual("墓前的石碑","memorial","donghuashi"),
      ],
      sources:[oldTown,islandToday,tomb],
    },
  ],{eraLabel:"晚明",shortLabels:true});
}
