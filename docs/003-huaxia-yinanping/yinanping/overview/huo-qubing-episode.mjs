import {arrow,callout,episode,focus,link,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const huoQubingId = "guard-ancient-huo-qu-bing";
export const huoQubingTitle = "霍去病与河西 · 仗打完以后，谁换了家";

const campaign = ["《史记·卫将军骠骑列传》","https://zh.wikisource.org/wiki/史記/卷111#霍去病"];
const frontier = ["《史记·匈奴列传》","https://zh.wikisource.org/wiki/史記/卷110"];
const annals = ["《汉书·武帝纪》","https://zh.wikisource.org/wiki/漢書/卷006"];
const geography = ["《汉书·地理志下》","https://www.shidianguji.com/book/CADAL01027368/chapter/1mium655b3yg6"];
const westernRegions = ["《汉书·西域传》","https://zh.wikisource.org/wiki/漢書/卷096上"];
const shandan = ["甘肃省地方史志办公室 ·《山丹县志》","https://gsdfszw.org.cn/gsxz/zys_272/sdx/201708/P020171013363531861650.pdf#page=9"];
const routeStudy = ["杨富学 · 霍去病征祁连山路线与月氏故地考辨","https://www.shupl.edu.cn/xbbjb/2022/0801/c2266a110587/page.htm"];
const mountains = ["中国社会科学院 · 西汉祁连山地望之争","https://www.cass.cn/xueshuchengguo/xscg_lsyjy/202109/t20210908_5358005.shtml"];
const counties = ["中央研究院历史语言研究所 · 汉代河西四郡的建置年代与开拓过程的推测","https://www11.ihp.sinica.edu.tw/storage/w2_file/4019ZaKWdZe.pdf#page=6"];
const slip = ["甘肃简牍博物馆 · 甘肃简牍里的河西四郡","https://gansu.gscn.com.cn/system/2022/09/30/012832429.shtml"];
const post = ["清华大学出土文献研究与保护中心 ·《悬泉汉简（肆）》","https://www.ctwx.tsinghua.edu.cn/info/1011/3184.htm"];
const stone = ["陕西省地方志办公室 ·《茂陵与霍去病墓石雕》","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201706/P020240925327773844412.pdf#page=103"];
const liGuang = ["《史记·李将军列传》","https://zh.wikisource.org/wiki/史記/卷109#李廣"];

const place = (name,...detail) => ({...storyPlace(name,...detail),mapName:name.split(" · ",1)[0]});
const places = {
  hetao:place("河套 · 上一篇的河南地",[108.75,39.32],frontier,"上篇讲的河套在东面。河西后续少了一些戍役，河套及其南方有关东贫民迁入。"),
  changan:place("长安 · 西汉都城",[108.88,34.34],annals,"汉廷派兵、接收战报与安排归附者的政治中心。"),
  westHexi:place("河西中西部 · 绿洲与牧地",[99.62,39.22],mountains,"以河西走廊中西段示意，出发营地未详。","left"),
  xiutu:{...place("休屠王 · 今武威一带",[102.64,37.93],geography,"匈奴西部首领之一。《汉书》记后来的武威郡是休屠王故地。标记指故地的大致方位，王庭和被杀地点未详。"),mapName:"休屠王 · 今武威"},
  hunye:{...place("浑邪王 · 今张掖一带",[100.46,38.93],geography,"匈奴西部首领之一。《汉书》写作昆邪王，记后来的张掖郡是他的故地。标记指故地的大致方位，王庭未详。","left"),mapName:"浑邪王 · 今张掖"},
  longxi:place("陇西 · 今甘肃中部一带",[104.63,35.01],campaign,"《史记》记春季出陇西。图点取郡域，出发营地未详。"),
  yanzhi:place("焉支山 · 今山丹东南一带",[101.51,38.49],shandan,"以山丹县志所载的焉支山说落在山域。通过此山的具体走法未详。","left"),
  beidi:place("北地郡 · 今甘肃东部一带",[107.09,36.44],routeStudy,"夏季两路出北地；全程不定。今地取北地郡大致方位。"),
  qilian:place("今祁连山 · 河西说",[99.55,38.25],mountains,"现代祁连山用作一说的地理参照，画的是山域，不是古战场。"),
  tianshan:place("东天山 · 另一种地望",[93.56,43.52],mountains,"另一种解释把史书中的祁连置于东天山附近。图点示山域，不定终点。","left"),
  river:place("黄河沿线 · 会合处未详",[105.06,37.48],campaign,"传记只记李息正筑河上城以及霍去病渡河。图点说明黄河方位，未指定当年的会合地点与渡口。"),
  frontierColonies:place("边地属国 · 河套方向",[108.91,39.58],campaign,"《史记》说降众分徙到边地五郡旧塞之外、黄河以南。此标仅示区域，非某一归附队伍的房舍。"),
  eastland:place("关东 · 中原方向",[112.71,34.70],frontier,"用中原方向辨别后来迁徙的起点；史书没有逐户交代原籍。"),
  wuwei:place("武威 · 今武威一带",[102.64,37.93],counties,"按后来形成的四郡格局落图，年代有异说。"),
  zhangye:place("张掖 · 今张掖一带",[100.46,38.93],counties,"四郡的地理次序，和建郡先后是两个问题。"),
  jiuquan:place("酒泉 · 今酒泉一带",[98.51,39.74],westernRegions,"《西域传》将酒泉写在前面。它与其他郡具体设立、分出的时间有不同考证。"),
  dunhuang:place("敦煌 · 今敦煌一带",[94.66,40.14],slip,"按后来形成的四郡格局定位，木简所见是河西邮驿经营的实物材料。","left"),
  xuanquan:{...place("悬泉置 · 敦煌以东",[95.329,40.265],post,"坐标来自《悬泉汉简》所载遗址经纬度；此处出土了记载邮驿交通的汉代木简。"),precision:"site"},
  maoling:place("茂陵 · 霍去病墓一带",[108.583,34.340],stone,"图点指陪葬墓群一带。《史记》记墓冢仿祁连山，现留有成组石刻。"),
  dingxiang:place("定襄 · 今内蒙古和林格尔一带",[111.95,40.37],liGuang,"前119年卫青从定襄出兵，李广在其麾下。这是下一篇的行程起点方位。"),
  desert:place("漠北方向 · 大漠以北",[106.85,45.86],liGuang,"只标漠北之役的大致区域，不定位李广迷路或身亡的地点。","left"),
};

const wide = [90.4,29.9,117.1,48.2];
const corridor = [91.4,33.0,111.6,44.9];
const middle = [96.9,33.0,112.5,42.9];
const camera = (id,bounds,start) => ({id:huoQubingId+"-"+id,bounds,start});
const mapLayout = "hexi-orientation";
const backdrop = {map:"hexi-before",mapLayout};
const earlierMap = "汉初疆域参照 · 西汉与匈奴";
const laterMap = "前50年疆域参照 · 河西归汉后的格局";
const leadersGuide = "休屠王　河西东段，今武威一带\n浑邪王　再往西，今张掖一带";
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const tag = (cue,site,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,site,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,direction,tone,traveler,travelMs=3300) =>
  ({...arrow(cue,path,direction,tone,traveler),compact:true,travelMs});
const bearing = (cue,path,direction,tone="planned") =>
  ({type:"bearing",cue,paths:[path],direction,approximate:true,compact:true,arrow:true,tone});
const line = (cue,path,tone="geography") =>
  ({type:"route",cue,paths:[path],compact:true,tone,arrow:false,travelMs:0});
const river = cue => ({
  type:"river-feature",cue,river:"Huang",bounds:[102.9,35.5,106.5,39.5],place:"river",tone:"river",
});
const settle = [
  {name:"降众",event:"分置边地属国",symbol:"resident"},
  {name:"迁户",event:"部分关东贫民西迁",symbol:"house"},
  {name:"戍卒",event:"三郡减戍卒一半",symbol:"soldier"},
];
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});

export function huoQubingEpisode() {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("orientation",wide,[105.67,39.03,1.05]),
      heading:"从河套往西，进入一条山与荒漠间的路",
      when:"公元前121年 · 汉武帝元狩二年",area:"河套 → 祁连山北侧 → 河西走廊",sites:["hetao","changan","xiutu","hunye"],
      opening:"沿祁连山北侧向西看河西，先认识归匈奴单于统领的两位首领。",
      caption:earlierMap,
      spoken:[
        say("卫青篇讲到河套设郡。再往西南，就到祁连山北面。山地和荒漠之间，绿洲一段接着一段，从这里可以往更西方走。这条路叫河西走廊。","context"),
        say("甘父和张骞出发时，匈奴已经控制着河西的重要地段。匈奴的最高首领叫单于。河西有两位受他统领的王，各自带着部众在这里生活、放牧。"),
        say("先看河西东段。今天武威一带，是休屠王的故地。再往西，今天张掖一带，是浑邪王的故地。这两处只标大致方位，史书没有留下他们驻地的确切位置。"),
        say("这一次领兵的人叫霍去病。他是卫青姐姐的儿子，年轻时曾随卫青出塞，因军功封为冠军侯。前一百二十一年，武帝派他带兵往河西。","question"),
      ],
      actions:[
        point("卫青篇讲到河套设郡","hetao"),
        view("再往西南","河套在东，河西在西南。沿绿洲继续向西，就是从中原通往西域的走廊。",[102.7,38.8,1.01]),
        line("绿洲一段接着一段",["wuwei","zhangye","jiuquan","dunhuang"]),
        callout("匈奴的最高首领叫单于","匈奴单于统领河西两部"),
        view("先看河西东段","沿祁连山北侧，从河西东段向西认两处故地。",[104.3,38.57,1.13]),
        point("是休屠王的故地","xiutu"),
        callout("是休屠王的故地","休屠王　河西东段，今武威一带"),
        point("是浑邪王的故地","hunye"),
        callout("是浑邪王的故地",leadersGuide),
        point("这一次领兵的人叫霍去病","changan"),
        view("这一次领兵的人叫霍去病","从河西回看西汉都城长安。汉武帝派霍去病向西出兵。",[105.75,36.9,1.07]),
      ],
      sources:[campaign,frontier,geography,slip],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("spring",middle,[103.1,37.0,1.05]),
      heading:"春天从陇西出发，史书点到焉支山",
      when:"前121年春 · 第一次河西出兵",area:"陇西 → 焉支山一带",sites:["longxi","yanzhi","xiutu","hunye"],
      opening:"春季　霍去病的骑兵从陇西出发",
      caption:"汉初疆域参照 · 行军方向示意",
      spoken:[
        say("春天，霍去病带一万骑兵从陇西出发。陇西在今甘肃中部一带。军队向西北走，到了史书点到的焉支山，今天可以在山丹东南认出这片山地。","context"),
        say("《史记》所载战报说，汉军接连作战了六天，俘获浑邪王的儿子等人，还缴得休屠王祭天的金人。祭祀用的器物也成了战利品。"),
        say("战报留下人名、地名和缴获。牧户怎样避开兵马、被俘的人后来去了哪里，书上没有逐一交代。到夏天，边地又接到出兵的命令。","resolution"),
      ],
      actions:[
        point("从陇西出发","longxi"),
        callout("从陇西出发","霍去病的骑兵　陇西出发，向西北走"),
        route("向西北走",["longxi","yanzhi"],"春季 · 自陇西向西北","army","rider",3700),
        view("向西北走","霍去病的骑兵　陇西 → 焉支山一带",[102.63,37.33,1.04]),
        point("焉支山","yanzhi"),
        tag("接连作战了六天","yanzhi","pass","焉支山一带 · 史书记地名","连线交代大方向，逐站行进与战场未详","ink","春季进兵","到焉支山一带"),
        point("俘获浑邪王的儿子","hunye"),
        callout("俘获浑邪王的儿子","浑邪王的儿子被俘。地图标的是故地，具体被俘处未详。"),
        point("休屠王祭天的金人","xiutu"),
        tag("休屠王祭天的金人","xiutu","chest","休屠王祭天的金人被缴获","地图标的是故地，具体缴获处与器物形制未详","memory","祭祀器物","战报所载"),
        callout("休屠王祭天的金人","浑邪王之子被俘，休屠王的祭天金人被缴获。两处地图标记均为故地。"),
        {type:"focus-clear",cue:"牧户怎样避开兵马"},
      ],
      sources:[campaign,annals,shandan,geography],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("summer",[88.8,29.9,115.1,48.2],[102.1,39.1,1.01]),
      heading:"夏天从北地分路，公孙敖没能会合",
      when:"前121年夏 · 第二次河西出兵",area:"北地郡 → 河西、东天山两种祁连地望",sites:["beidi","qilian","tianshan"],
      opening:"先标北地，再分别点出现今祁连山与东天山。文献中的居延保留地名，不落唯一站点。",
      caption:"汉初疆域参照 · 居延、祁连地望有异说",
      spoken:[
        say("夏天，霍去病和公孙敖同从北地郡出发，分两路走。公孙敖没能按期会合，后来获准赎罪，降为平民。霍去病继续向西。","context"),
        say("司马迁记军队经过居延、小月氏，打到祁连山。这些古地名怎么对应到今天，有不同研究。有人指河西南侧的今祁连山，也有人指得更西，认为到了东天山。"),
        say("地图把两种山域都标出来。军队经过的居延也有异说。我们能确认文献记下的地名顺序，还不能用这几笔画出每一段路。","resolution"),
      ],
      actions:[
        point("同从北地郡出发","beidi"),
        callout("分两路走","霍去病、公孙敖　同从北地郡出发，分两路走"),
        tag("没能按期会合","beidi","rider","公孙敖 · 没能会合","北地郡出发，途中行迹未详","ink","公孙敖","未能会合"),
        bearing("继续向西",["beidi","westHexi"],"夏季进兵 · 自北地向西","army"),
        view("继续向西","霍去病所部　由北地向西。居延、小月氏为史书所记地名。",[101.0,39.3,1]),
        {type:"focus-clear",cue:"这些古地名怎么对应到今天"},
        view("这些古地名怎么对应到今天","史书里的祁连山有两种地望。地图先拉开，再分别定位。",[99.2,40.4,1]),
        point("今祁连山","qilian"),
        tag("今祁连山","qilian","pass","祁连山地望 · 今祁连山说","有研究将居延等节点联系到河西及周边","geography","河西说","今祁连山"),
        point("认为到了东天山","tianshan"),
        tag("认为到了东天山","tianshan","pass","祁连山地望 · 东天山说","这也是史地研究中提出的一种解释","geography","东天山说","另一路地望"),
        {type:"focus-clear",cue:"两种山域都标出来"},
        callout("两种山域都标出来","东天山在西北，今祁连山在河西南侧。两个点标地望，夏季虚线只示西行。"),
      ],
      sources:[campaign,frontier,routeStudy,mountains],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("surrender",[94.9,31.6,112.6,43.4],[103.2,37.8,1.03]),
      heading:"秋天有人来降，有人想走",
      when:"前121年秋 · 渡黄河接应",area:"河西 → 黄河沿线 · 具体渡口未详",sites:["hunye","xiutu","river"],
      opening:"两王在河西商议归汉，消息先送到黄河沿线。",
      caption:"汉初疆域参照 · 渡口、会合处未详",
      spoken:[
        say("两次战事后，匈奴单于追究西部的败战，要召两人治罪。张掖一带的浑邪王和武威一带的休屠王，就商议一起归汉。","context"),
        say("《史记》接着记，浑邪王杀了休屠王，带上休屠王的部众一同归汉。使者先到边地报信，正在河边筑城的李息把消息送给了朝廷。"),
        say("武帝担心是诈降，让霍去病涉过黄河接应。浑邪王的部众见到汉军，有些人想走。《史记》记其中一批人被杀，也记汉廷诏书提到以军粮接济来降的人。"),
        say("浑邪王到了长安，汉武帝封他为侯。《汉书》记来降四万余人，《史记》还写到当时号称十万。部众后来被分开安置。","resolution"),
      ],
      actions:[
        point("张掖一带的浑邪王","hunye"),
        point("武威一带的休屠王","xiutu"),
        callout("商议一起归汉","浑邪王（张掖一带）与休屠王（武威一带）　商议归汉"),
        tag("浑邪王杀了休屠王","xiutu","resident","休屠王被杀","图上只标休屠王故地，被杀地点未详","blocked","休屠王","被浑邪王杀死"),
        callout("浑邪王杀了休屠王","休屠王　被浑邪王杀死，地点未详"),
        {type:"focus-clear",cue:"带上休屠王的部众"},
        callout("带上休屠王的部众","休屠王　被浑邪王杀死，地点未详\n浑邪王　带着两部人归汉"),
        bearing("使者先到边地报信",["westHexi","river"],"使者向边地 · 地点未详","dispatch"),
        callout("使者先到边地报信","浑邪王的使者　河西 → 黄河沿线，先去报信"),
        river("正在河边筑城的李息"),
        point("把消息送给了朝廷","changan"),
        route("把消息送给了朝廷",["river","changan"],"李息转报 · 黄河沿线至朝廷","dispatch","letter",2800),
        callout("把消息送给了朝廷","李息收讯　黄河沿线 → 长安朝廷"),
        view("让霍去病涉过黄河接应","霍去病受命　前往黄河沿线接应。具体渡口未详。",[104.2,36.8,1.05]),
        tag("正在河边筑城的李息","river","letter","黄河沿线 · 李息向朝廷转报","李息其时在黄河边筑城，史书未定城址","ink","李息转报","汉廷派人接应"),
        tag("有些人想走","river","resident","接应途中 · 有人想离开","《史记》记试图走脱者中有人被杀","blocked","有人想走","史书有死伤记录"),
        callout("以军粮接济来降的人","所录诏书也记用军粮供给来降的人，后续分开安置。"),
        route("浑邪王到了长安",["river","changan"],"浑邪王 · 由黄河沿线赴长安","envoy","rider",2400),
        tag("汉武帝封他为侯","changan","official","浑邪王归汉后受封为侯","《史记》记封侯，部众另行安置","ink","浑邪王","到长安后受封"),
        callout("汉武帝封他为侯","浑邪王赴长安受封。随行部众随后分开安置。"),
        tag("四万余人","river","book","归降人数 · 《汉书》记四万余","《史记》另记当时号称十万","memory","四万余人","当时号称十万"),
      ],
      sources:[campaign,frontier,annals,geography],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("settlement",[95.6,30.4,116.5,45.2],[105.9,37.6,1.02]),
      next_map:"hexi",cutCue:"汉朝逐步接手这条走廊",afterCaption:laterMap,
      heading:"有人迁居，三处边郡也削减了戍卒",
      when:"受降以后 · 部众安置与边郡减戍",area:"河西 → 边郡属国 · 关东迁户方向",sites:["westHexi","frontierColonies","eastland","hetao"],
      opening:"先看河西的管辖怎样变化，再跟两群人各自往哪儿去。",
      caption:earlierMap,
      spoken:[
        say("气候、地势没变，河西的管辖变了。汉朝逐步接手这条走廊。浑邪王带来的人，被分到边地五郡的旧塞之外，仍在黄河以南。《史记》说设为属国，按原来的习俗安排他们生活。","context"),
        say("同时，有关东的贫民被迁往河套及其南边。看图上两支箭头，一支讲原在河西的归附人群，一支讲从内地迁来的人。具体哪家住在哪里，史书没有留下一张名册。"),
        say("《汉书》还记，后来陇西、北地、上郡的戍卒减了一半。说到远征的士卒，就不能只记功劳。《史记》另记，宫中给霍去病的粮肉有剩余，却有兵饿着。书上未说这是哪一次行军。","memory"),
      ],
      actions:[
        point("河西的管辖变了","westHexi"),
        callout("汉朝逐步接手这条走廊","河西后来纳入汉朝。底图切到前50年的格局，显示多年经营后的范围。"),
        route("被分到边地五郡",["westHexi","frontierColonies"],"归附部众 · 分置边地属国","envoy","family",3300),
        view("被分到边地五郡","浑邪王所率部众　河西 → 边地属国。图示安置方向，落户点未详。",[105.18,38.15,1.01]),
        point("仍在黄河以南","frontierColonies"),
        chain("按原来的习俗","frontierColonies",settle,0),
        point("有关东的贫民被迁往河套","eastland","hetao"),
        route("有关东的贫民被迁往河套",["eastland","hetao"],"关东贫民 · 向河套及其南面","dispatch","resident",3300),
        view("有关东的贫民被迁往河套","浑邪王所率部众　河西 → 边地属国\n关东迁户　中原方向 → 河套及其南边",[106.8,37.5,1]),
        chain("有关东的贫民被迁往河套","frontierColonies",settle,1),
        chain("戍卒减了一半","frontierColonies",settle,2),
        callout("宫中给霍去病的粮肉有剩余","史传另记军粮分配，未指定行军地点与年份。"),
        tag("却有兵饿着","frontierColonies","bowl","史书记载 · 有士卒挨饿","这一段是司马迁对带兵的补记，发生地点未详","memory","士卒的口粮","具体战事未详"),
      ],
      sources:[campaign,frontier,annals,westernRegions],
    },
    {
      map:"hexi",mapLayout,phase:"aftermath",regionalCamera:camera("commandery",corridor,[99.5,38.77,1.06]),
      heading:"走廊上的四个郡，后来怎样连起来",
      when:"前121年之后 · 河西四郡陆续形成",area:"东：武威 → 张掖 → 酒泉 → 敦煌：西",sites:["wuwei","zhangye","jiuquan","dunhuang","xuanquan"],
      opening:"从东往西按地理顺序亮起四郡，最后用悬泉置的一枚木简看驿路。",
      caption:laterMap,
      spoken:[
        say("现在把地图换到后来的年例。朝廷在河西修塞、迁入居民，郡县陆续建起来。《汉书》本纪和地理志对设郡的记法不同，具体哪一年、哪一个先设，学者还有不同说法。","context"),
        say("先认它们的位置。从东到西是武威、张掖、酒泉、敦煌。沿途有驿站，能接待奉命出行的人，也得有人照料传车、食宿和文书。"),
        say("敦煌以东的悬泉置出土过一枚木简，上面同时记着四郡的名字。持这类凭信的人，沿路可以请驿站备车和安排住宿。霍去病带兵走过的河西，后来成了有人常年往来的路。","memory"),
      ],
      actions:[
        callout("从东到西是武威","沿河西向西看　武威 → 张掖 → 酒泉 → 敦煌"),
        point("从东到西是武威","wuwei"),
        point("张掖","zhangye"),
        point("酒泉","jiuquan"),
        point("敦煌","dunhuang"),
        line("沿途有驿站",["wuwei","zhangye","jiuquan","dunhuang"]),
        view("敦煌以东的悬泉置","镜头往西看敦煌东面的悬泉置。它是出土通行凭信的驿站遗址。",[96.4,39.92,1.13]),
        point("悬泉置出土过一枚木简","xuanquan"),
        tag("悬泉置出土过一枚木简","xuanquan","letter","悬泉置 · 一枚登记四郡的木简","传信列四郡，供沿途备车、接待","memory","驿站木简","四郡都写在上面"),
      ],
      sources:[westernRegions,annals,geography,counties,slip,post],
    },
    {
      phase:"aftermath",map:"today",mapLayout,regionalCamera:camera("memory",wide,[106.5,35.48,1.12]),
      heading:"茂陵石刻留下将军，漠北还有一支队伍",
      when:"前117年 · 霍去病去世｜篇末回看前119年",area:"长安与茂陵 → 定襄 → 漠北方向",sites:["changan","maoling","dingxiang","desert"],
      opening:"从茂陵的石刻回看霍去病身后，再拨回前119年，走向李广那支军队。",
      caption:"茂陵按遗址区定位 · 漠北只标大致方位",
      spoken:[
        say("前一百一十七年，霍去病去世。史书记，武帝让穿黑甲的队伍从长安排到茂陵，墓冢作成祁连山的样子。今天茂陵还保留着墓前石刻，其中一件被称为《马踏匈奴》。","memory"),
        say("茂陵留下将领的纪念。河西的木简和史书里的迁徙记载，让人还能看见战后需要重新安家、戍守和管驿站的人。他们走的是同一带山水，留下了各自不同的痕迹。","resolution"),
        say("下一篇把时间拨回前一百一十九年，漠北大战那一回。霍去病有自己的军队，卫青也领一支从定襄出塞，李广就在卫青部中。这一次往大漠北面看，跟着李广，走他最后一段路。","question"),
      ],
      actions:[
        point("从长安排到茂陵","changan","maoling"),
        route("从长安排到茂陵",["changan","maoling"],"长安至茂陵 · 送葬队伍所经方向","dispatch","column",2900),
        tag("保留着墓前石刻","maoling","stele","茂陵 · 霍去病墓与石刻","墓冢仿祁连山，石刻保存至今","memory","茂陵石刻","将军的纪念"),
        view("漠北大战那一回","把视线从关中移向定襄和大漠北部，进入李广最后一次出塞的故事。",[108.02,41.09,1.13]),
        point("从定襄出塞","dingxiang"),
        bearing("往大漠北面看",["dingxiang","desert"],"从定襄转向漠北 · 下一篇","planned"),
        tag("走他最后一段路","desert","pass","漠北 · 下一篇看李广","图点只交代在大漠之北","geography","接李广篇","前119年漠北之役"),
      ],
      relatedStories:[link("emotion-hero-li-guang","李广 · 最后一次出塞")],
      sources:[campaign,annals,liGuang,stone],
    },
  ],{eraLabel:"西汉 · 武帝",shortLabels:true});
}
