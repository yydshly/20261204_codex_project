import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const linZexuId="emotion-exp-lin-zexu";
export const linZexuTitle="林则徐 · 从虎门到伊犁";

const history=["《清史稿》卷三六九 · 林则徐、邓廷桢传","https://zh.wikisource.org/zh-hans/清史稿/卷369"];
const stone=["中国国家博物馆 · 虎门一号销烟池出土铺地石","https://www.chnmuseum.cn/zp/zpml/gmww/202104/t20210402_249493.shtml"];
const memorial=["中国国家博物馆 · 林则徐、邓廷桢、怡良合奏虎门销烟完竣折","https://www.chnmuseum.cn/portals/0/web/zt/fuxing/picture_atc_19.html"];
const process=["中国第一历史档案馆 · 虎门销烟完竣折所记工序","https://www.thepaper.cn/newsDetail_forward_18749311"];
const delivery=["广东文史网 · 林则徐在虎门督办缴烟","https://www.gdwsw.gov.cn/rwcq/content/post_25879.html"];
const exile=["伊犁州政府 · 纪念林则徐遣戍新疆180周年","https://www.xjyl.gov.cn/xjylz/c116238/202212/ce392d0740d44a2cb146966017abca60.shtml"];
const memoir=["刘翠溶《清代新疆的屯田》· 据《荷戈纪程》对读西行路线","https://idv.sinica.edu.tw/ectjliu/劉翠溶學術著作/W10-環境史2pdf/2011清代新疆屯田.pdf#page=29"];
const qitaiRoute=["刘翠溶《清代新疆的屯田》附录 · 《荷戈纪程》所记木垒河、奇台县等站","https://idv.sinica.edu.tw/ectjliu/劉翠溶學術著作/W10-環境史2pdf/2011清代新疆屯田.pdf#page=37"];
const letter=["中国科学院过程工程研究所转载林念轩文 · 林则徐纪念馆藏第六十一号家书","https://ipe.cas.cn/dzqk/2022/201601_146989/mtsm/202205/t20220524_6452960.html"];
const oldTown=["伊犁州政府 · 惠远古城及伊犁将军府","https://www.xjyl.gov.cn/xjylz/c112876/200911/2c107ff1d42f4348939aeb6d1c9de9e1.shtml"];
const end=["闽侯县人民政府 · 林则徐复起及卒于普宁","https://www.minhou.gov.cn/xjwz/mlmh/rwls/gjmr/201706/t20170619_949982.htm"];
const hailu=["澳门文化局 · 林则徐和魏源如何使用《海录》","https://www.icm.gov.mo/rc/viewer/10039/686"];

const sites={
  macao:place("澳门 · 接谢清高篇",[113.549,22.199],delivery,"从珠江口西侧往北看。澳门是前篇地点。","left"),
  guangzhou:place("广州 · 清代省城",[113.264,23.129],stone,"以广州旧城定位，未指定各次会商处所。","above"),
  factories:place("广州西关 · 商馆旧址一带",[113.249,23.112],stone,"十三行商馆群的所在区域，未标出具体被围房屋。","left"),
  humen:place("虎门 · 镇口销烟池一带",[113.67,22.83],stone,"销烟池在今东莞虎门镇口一带，使用与谢清高篇衔接的近似坐标。","right"),
  shoal:place("龙穴岛一带 · 初定收缴处",[113.66,22.72],delivery,"珠江口龙穴岛只作地望参照，河口岛岸后来已有变化。","left"),
  shajiao:place("沙角 · 改在此交烟",[113.65,22.76],delivery,"以今沙角炮台一带定位，交接水面未详。","right"),
  estuary:place("珠江口 · 渔船出海方向",[113.76,22.45],history,"地图只标粤民经河口出海的大方向，不代表某艘渔船的航线。","below"),
  beijing:place("北京 · 清廷所在",[116.40,39.91],history,"以清京师所在区域定位。","right"),
  coast:place("广东外海 · 英军北上方向",[114.7,22.02],history,"从广东外海起笔，所绘为北上大致走向。","right"),
  strait:place("福建外海 · 走向参照",[119.4,24.1],history,"辅助绘制沿海走向，未给军舰安排一个确切航点。"),
  eastSea:place("浙江外海 · 走向参照",[122.5,28.5],history,"辅助绘制沿海走向，非确定航点。"),
  dinghai:place("定海 · 舟山",[122.11,30.02],history,"标舟山定海城区一带。第一次鸦片战争初期英军攻陷定海。","right"),
  seaEast:place("黄海 · 走向参照",[123.40,33.65],history,"辅助绘制沿海走向，非确定航点。"),
  shandongSea:place("山东半岛以东 · 走向参照",[123.20,37.94],history,"辅助绘制绕山东半岛的海上走向。"),
  bohai:place("渤海 · 走向参照",[120.49,38.73],history,"辅助绘制进渤海后的大致走向。"),
  dagu:place("大沽口 · 天津入海口",[117.73,38.98],history,"标天津口外的地望，未定位递信的舰船。","below"),
  zhenhai:place("镇海 · 宁波甬江口",[121.72,29.95],exile,"林则徐协防与接到遣戍令的一站，别于长江边的镇江。","right"),
  zhenjiang:place("京口 · 今镇江",[119.45,32.21],exile,"以镇江旧城标会见魏源的地点范围，未指定交稿所在建筑。","left"),
  huaian:place("淮扬之间 · 西行途中",[119.07,33.51],exile,"镇海至开封赴戍路中的淮扬范围，按大致方向过渡。"),
  kaifeng:place("河南祥符 · 今开封一带",[114.34,34.80],exile,"以开封旧城定位。决口与工段仅作城北方向参照。","right"),
  xian:place("西安 · 告别家人",[108.94,34.26],exile,"西安城为1842年再启程起点，未定位送行处。","above"),
  lanzhou:place("兰州 · 黄河河谷",[103.83,36.06],memoir,"据《荷戈纪程》选取代表性路站。","left"),
  jiayu:place("嘉峪关 · 河西西口",[98.22,39.80],memoir,"标嘉峪关一带。","right"),
  hami:place("哈密 · 进入天山以东",[93.51,42.82],memoir,"标哈密旧城一带，作为进入新疆后的代表性路站。","right"),
  qitai:place("奇台旧县城 · 今老奇台一带",[89.896,43.807],qitaiRoute,"《荷戈纪程》所记的奇台县治在今老奇台一带。此时县治尚未迁到今奇台镇。","below"),
  dihua:place("迪化 · 今乌鲁木齐",[87.62,43.82],memoir,"标迪化一带，转向天山北侧往西。","above"),
  huiyuan:place("惠远老城一带 · 伊犁河谷",[80.84,43.97],oldTown,"地图指霍城惠远老城所在区域。新城是后来重建，图点不指今日展示建筑。","left"),
  aksu:place("阿克苏一带 · 南疆勘地",[80.263,41.183],letter,"家书写于赴阿克苏履勘途中，玉子满回庄不单独定点。","above"),
  fuzhou:place("福州 · 林则徐纪念馆",[119.300,26.083],letter,"以福州旧城及三坊七巷附近为馆藏寻迹参照。","right"),
  puning:place("普宁 · 潮州府旧境",[116.17,23.30],end,"林则徐于赴广西途中病逝于普宁，按区域定位。","right"),
};

const base={map:"qing",segment:0,mapLayout:"lin-zexu",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-lin-zexu.svg",cellSize:96,columns:5,
    roles:["commissioner","official","naval","british","family"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:linZexuId+"-"+id,bounds,start,compactStart}});
const delta=lens("delta",[112.05,21.28,115.52,24.12],[113.66,22.73,1.05],[113.70,22.98,.97]);
const pools=lens("pools",[113.09,22.36,114.25,23.19],[113.65,22.83,1.04],[113.67,22.91,.94]);
const coast=lens("coast",[110.1,20.0,129.1,42.6],[119.9,31.6,1],[119.8,32.4,.91]);
const river=lens("river",[106.1,27.8,124.45,38.9],[115.4,33.1,1],[115.5,34.3,.94]);
const family=lens("family",[106.9,32.65,110.9,36.0],[108.91,34.32,1.0],[108.95,34.61,.94]);
const west=lens("west",[77.1,31.0,112.3,48.3],[95.0,40.8,1],[95.4,41.5,.89]);
const yili=lens("yili",[77.3,38.2,111.8,46.8],[94.1,42.4,.97],[94.2,42.84,.91]);
const epilogue=lens("end",[106.8,20.4,124.6,35.5],[116.3,27.85,1],[116.7,28.85,.92]);
const mark=(cue,site,label,owner="qing")=>({type:"city-control",cue,place:site,label,owner});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const panel=(cue,state,site="humen")=>({type:"lin-zexu-visual",cue,state,place:site,locate:false,panelHeight:156});
const route=(cue,path,direction,tone,traveler,travelMs,until)=>({...arrow(cue,path,direction,tone,traveler,until),
  travelMs,travelerCount:1,compact:true,priorityLabel:true,directionOverall:true});

export function linZexuEpisode(){
  return episode(sites,[
    {
      ...base,...delta,phase:"opening",when:"1838—1839年 · 道光年间",area:"澳门 / 虎门 / 广州",
      heading:"从澳门向北，分清虎门和广州",
      caption:"清代疆域取1820年例 · 广州在虎门上游",
      opening:"把广州、珠江口和虎门放在同一张图上，再交代钦差是谁。",
      sites:["macao","estuary","humen","guangzhou"],
      spoken:[
        say("上篇看过谢清高居住的澳门。沿珠江口往北，先到水道收窄的虎门。再溯江而上，才到清代的广州省城。商船从海上去广州时，要经过河口这一带。","context"),
        say("道光年间，走私进来的鸦片在内地流通。朝中有人主张放宽禁令，也有人主张严禁。林则徐当时是湖广总督，主张严禁，担心鸦片继续流入会耗掉白银，也损害兵民。道光帝命他做钦差，赴广东查办。一八三九年春他到达广州。"),
      ],
      actions:[
        mark(null,"macao","澳门 · 接谢清高篇","reference"),
        orient("沿珠江口往北","北 ↑ 澳门在河口西侧 · 虎门在上游",[113.68,22.74,1.13]),
        mark("水道收窄的虎门","humen","虎门 · 珠江口要隘"),
        mark("清代的广州省城","guangzhou","广州 · 虎门上游"),
        panel("也有人主张严禁","policy","guangzhou"),
        character("林则徐当时是湖广总督","guangzhou","林则徐","commissioner","湖广总督，随后奉命赴广东","一八三九年春"),
        panel("命他做钦差","commission","guangzhou"),
      ],sources:[history,stone,delivery],
    },
    {
      ...base,...delta,phase:"action",when:"1839年春 · 交烟与验收",area:"广州商馆 / 龙穴岛 / 沙角",
      heading:"交烟的决定在商馆，验收在河口",
      caption:"交烟地点按文献标区域 · 小船转运为示意",
      opening:"将商馆里的交涉和河口上的收缴分开讲。",
      sites:["factories","guangzhou","shoal","shajiao","humen"],
      spoken:[
        say("在广州，林则徐同两广总督邓廷桢、广东水师提督关天培一道办禁烟。他要求外商交出鸦片。英国驻华商务监督义律起初抵制，清方停止贸易、封锁商馆，撤走为洋商做事的中国雇员。义律随后同意收集英商的鸦片来交。"),
        say("真正交烟的地方在珠江口。清方起初在龙穴岛一带验收，那里风浪大，又改到沙角。存烟的大船难以靠岸，要靠小船接运。广州在北，沙角在虎门水道一带，日后公开销毁是在虎门镇口的海滩。"),
      ],
      actions:[
        mark(null,"guangzhou","广州 · 禁烟交涉"),
        character("两广总督邓廷桢","guangzhou","邓廷桢","official","两广总督，参与禁烟","广东水师提督关天培"),
        character("广东水师提督关天培","humen","关天培","naval","广东水师提督，负责海防与缴烟","英国驻华商务监督"),
        mark("英国驻华商务监督","factories","广州商馆一带"),
        character("英国驻华商务监督义律","factories","义律","british","英驻华商务监督，随后组织交烟","真正交烟"),
        panel("封锁商馆","factories","factories"),
        panel("同意收集英商的鸦片","surrender","factories"),
        panel("真正交烟的地方","close","humen"),
        mark("在龙穴岛一带验收","shoal","龙穴岛一带 · 初定收缴处"),
        mark("又改到沙角","shajiao","沙角 · 后改收缴处"),
        panel("要靠小船接运","lighters","shajiao"),
        mark("虎门镇口的海滩","humen","虎门镇口 · 销烟池"),
      ],sources:[stone,delivery,history],
    },
    {
      ...base,...pools,phase:"action",when:"1839年6月3日 · 虎门开始公开销烟",area:"东莞虎门镇口 / 销烟池",
      heading:"销烟在石池里，退潮时才放水",
      caption:"池图按奏折和遗址示意 · 工人姓名未载",
      opening:"沿池边搬运、入池浸化、退潮放水三个环节看实际工序。",
      sites:["humen","shajiao"],
      spoken:[
        say("一八三九年六月三日，虎门开始公开销烟。海滩边有两个石池，工人搬来缴获的烟土。按销烟完竣奏折记的办法，先把烟土切碎投进石池，用盐卤浸泡，再加石灰把烟土浸化。等海水退潮，才让池里的残渣随水排出。"),
        say("负责搬运、下池料、看水的人，奏折没有逐个留下姓名。销烟完成后，林则徐同邓廷桢、广东巡抚怡良把实际销毁的数目呈报北京。这份完竣折今天还在。国博也藏有一块从一号销烟池出土的铺地石。"),
      ],
      actions:[
        mark(null,"humen","虎门镇口 · 两座销烟池"),
        panel("虎门开始公开销烟","pools"),
        panel("烟土切碎投进石池","brine"),
        panel("再加石灰","lime"),
        panel("等海水退潮","drain"),
        panel("没有逐个留下姓名","workers"),
        panel("把实际销毁的数目呈报北京","memorial"),
        panel("一号销烟池出土","stone"),
      ],sources:[stone,memorial,process],
    },
    {
      ...base,...delta,phase:"action",when:"1839—1840年 · 禁烟与粤民生计",area:"广州 / 虎门 / 珠江口",
      heading:"禁的是鸦片，打鱼的人怎么办",
      caption:"禁渔船建议及林则徐答复据《清史稿》",
      opening:"回到整片河口，辨认烟船和以海为生的渔船。",
      sites:["guangzhou","humen","estuary","macao"],
      spoken:[
        say("销烟后，沿海冲突没有停。有人建议停掉各国通商，连渔船也不准出洋。林则徐反对把禁令推到所有渔船身上。他上疏说，广东许多百姓靠海吃饭，这样的禁法无法长久。"),
        say("地图上刚才是烟土怎样运进来，现在是渔民怎样从河口出去。两条线走的是同一片水域，做的却是两种事。一八四零年，英国派兵来华，兵舰沿海岸往北。交涉和战事都不再只围着珠江口。"),
      ],
      actions:[
        mark(null,"guangzhou","广州 · 奏议所涉省城"),mark(null,"humen","虎门 · 出海水道"),
        panel("连渔船也不准出洋","ban"),
        panel("广东许多百姓靠海吃饭","fishers"),
        panel("现在是渔民怎样从河口出去","close"),
        route("现在是渔民怎样从河口出去",["humen","estuary"],"南 ↓ 渔船出海方向 · 示意","planned","boat",4700,"英国派兵来华"),
        mark("从河口出去","estuary","珠江口 · 南向出海","reference"),
        panel("英国派兵来华","war"),
      ],sources:[history,stone,exile],
    },
    {
      ...base,...coast,phase:"action",when:"1840—1841年 · 英军北上与官员撤换",area:"广东外海 / 舟山定海 / 天津大沽口 / 镇海",
      heading:"英军北上，清廷换走林则徐",
      caption:"英舰以虚线标走向 · 城池标失守节点",
      opening:"先追英军的海上动向，再看朝廷如何调换官员。",
      sites:["coast","dinghai","dagu","beijing","zhenhai"],
      spoken:[
        say("一八四零年，英舰从广东外海北上，在浙江攻下舟山定海。再往北，义律到了天津，在大沽口一带向直隶总督琦善递交诉求，把矛头指向广东禁烟。林则徐请朝廷治自己的罪，也请戴罪到浙江协防。"),
        say("道光帝先命琦善接替林则徐，后来革去林则徐的官职。次年，他又得令到浙江镇海协防。正在镇海办防务，新的命令来了：革去保留的卿衔，发往新疆伊犁效力。这时他还没有到西安。"),
      ],
      actions:[
        mark(null,"coast","广东外海 · 北上的起向","reference"),
        route("英舰从广东外海北上",["coast","strait","eastSea","dinghai"],"北 ↑ 英舰沿海到浙江 · 大致方向","army","boat",8300),
        mark("攻下舟山定海","dinghai","定海 · 1840年失守","army"),
        route("再往北",["dinghai","seaEast","shandongSea","bohai","dagu"],"北 ↑ 定海到天津外海 · 大致方向","army","boat",7200),
        mark("大沽口一带","dagu","大沽口 · 天津外港","army"),
        character("直隶总督琦善","dagu","琦善","official","直隶总督，后来赴粤接任","林则徐请朝廷"),
        mark("道光帝先命","beijing","北京 · 清廷下令"),
        panel("琦善接替林则徐","replace","beijing"),
        mark("浙江镇海协防","zhenhai","镇海 · 今宁波甬江口"),
        character("正在镇海办防务","zhenhai","林则徐","commissioner","此时在镇海协防","发往新疆伊犁"),
        panel("发往新疆伊犁效力","order","zhenhai"),
      ],sources:[history,exile],
    },
    {
      ...base,...river,phase:"action",when:"1841—1842年 · 镇江至开封再到西安",area:"宁波镇海 / 镇江 / 开封 / 西安",
      heading:"京口交书稿，开封先治河",
      caption:"示意途经地之间的方向 · 镇海和镇江是两处",
      opening:"沿赴戍前半程标出会见魏源与折赴河工的两次停留。",
      sites:["zhenhai","zhenjiang","kaifeng","xian"],
      spoken:[
        say("一八四一年，林则徐离开宁波镇海。到长江边的京口，就是今天的镇江，他见到魏源，把在广东主持编译的《四洲志》等资料交给魏源。此前谢清高讲的《海录》，后来魏源写书时也用到了。"),
        say("西去途中，黄河在开封一带决口，城和周边县份受灾。朝廷改命林则徐先去襄办堵口，也就是协助办理决口工程。到次年工程收尾，又下令他继续去伊犁。他向西到了西安，因为病，在那里停了一阵。"),
      ],
      actions:[
        mark(null,"zhenhai","镇海 · 宁波甬江口"),
        route("离开宁波镇海",["zhenhai","zhenjiang"],"西北 ↖ 宁波镇海到长江镇江 · 途经地示意","planned","boat",5500,"西去途中"),
        mark("到长江边的京口","zhenjiang","京口 · 今镇江"),
        character("见到魏源","zhenjiang","魏源","official","在京口接下海外地理资料","西去途中"),
        panel("《四洲志》等资料交给魏源","manuscript","zhenjiang"),
        panel("西去途中","close","zhenjiang"),
        route("黄河在开封一带决口",["zhenjiang","huaian","kaifeng"],"往西北 ↖ 转赴开封河工 · 走向示意","planned","party",7500),
        mark("开封一带决口","kaifeng","开封 · 祥符河工"),
        panel("协助办理决口工程","breach","kaifeng"),
        panel("他向西到了西安","close","kaifeng"),
        route("他向西到了西安",["kaifeng","xian"],"西 ← 开封到西安 · 走向示意","planned","party",4900),
        mark("到了西安","xian","西安 · 因病停留"),
      ],sources:[exile,history,hailu],
    },
    {
      ...base,...family,phase:"action",when:"1842年8月11日 · 离开西安",area:"西安 / 向西北出关",
      heading:"两个儿子跟他出关，两首诗留给家人",
      caption:"离陕日期见《荷戈纪程》相关考证 · 原声取赴戍诗",
      opening:"在西安分清随行的人与留下的人，再读赴戍诗里写给家人的话。",
      sites:["xian"],
      spoken:[
        say("一八四二年八月十一日，林则徐病稍好转，从西安重新上路。三儿子林聪彝和四儿子林拱枢随他出关。长子林汝舟在翰林院任职，不能擅自出关。林则徐把分别时的话写成两首诗，题目里就说，是给家人看的。"),
        say("他先写自己任事已久，精神疲倦。后面是许多人还记得的两句。"),
        say("苟利国家生死以，岂因祸福避趋之。","quote"),
        say("诗的末尾又说到妻子郑淑卿，写的是夫妻说笑、谈故事的家常话。接下来沿《荷戈纪程》记的路，看父子三人往哪儿走。"),
      ],
      actions:[
        mark(null,"xian","西安 · 赴戍再出发"),
        character("从西安重新上路","xian","林则徐","commissioner","病稍愈，带两子赴戍","三儿子林聪彝"),
        panel("三儿子林聪彝","family","xian"),
        panel("长子林汝舟","eldest","xian"),
        panel("写成两首诗","poems","xian"),
        panel("苟利国家生死以","quote","xian"),
        character("妻子郑淑卿","xian","郑淑卿","family","林则徐妻子，诗末写到的家人","接下来沿"),
        panel("妻子郑淑卿","wife","xian"),
        orient("父子三人往哪儿走","西北 ↖ 从西安出发 · 赴伊犁"),
      ],sources:[exile,letter,memoir],
    },
    {
      ...base,...west,phase:"action",when:"1842年8—12月 · 自西安赴伊犁",area:"兰州 / 嘉峪关 / 哈密 / 迪化 / 惠远",
      heading:"过嘉峪关，沿记下来的驿路到伊犁",
      caption:"虚线连接《荷戈纪程》所涉代表性路站 · 中途小站从略",
      opening:"沿河西与天山接力标出路站，最后辨认惠远老城。",
      sites:["xian","lanzhou","jiayu","hami","qitai","dihua","huiyuan"],
      spoken:[
        say("父子从西安往西，经兰州，沿河西走廊西行，出了嘉峪关，到了哈密。往后他们走一条叫小南路的驿路，翻过天山东段，经过奇台旧县城，再往西到迪化，也就是现在的乌鲁木齐。"),
        say("再从迪化沿天山北面往西，到伊犁河谷。一八四二年十二月十日，林则徐抵达惠远城，也就是伊犁将军驻地。当时那座是惠远老城。他一路把所到地方写在日记里，这就是后来所见的《荷戈纪程》。"),
      ],
      actions:[
        mark(null,"xian","西安"),
        route("从西安往西",["xian","lanzhou","jiayu","hami"],"西北 ↖ 西安经河西到哈密 · 路站示意","planned","party",14600),
        mark("经兰州","lanzhou","兰州 · 黄河河谷"),
        mark("出了嘉峪关","jiayu","嘉峪关 · 河西西端"),
        mark("到了哈密","hami","哈密"),
        route("小南路的驿路",["hami","qitai","dihua"],"西北 ↖ 小南路经奇台至迪化 · 路站示意","planned","party",7700),
        mark("经过奇台旧县城","qitai","奇台旧县城 · 今老奇台"),
        mark("再往西到迪化","dihua","迪化 · 今乌鲁木齐"),
        route("沿天山北面往西",["dihua","huiyuan"],"西 ← 迪化到伊犁河谷 · 路站示意","planned","party",8900),
        mark("抵达惠远城","huiyuan","惠远老城 · 伊犁将军驻地"),
        panel("后来所见的《荷戈纪程》","diary","huiyuan"),
      ],sources:[exile,memoir,qitaiRoute,oldTown],
    },
    {
      ...base,...yili,phase:"aftermath",when:"1844—1845年 · 伊犁屯垦与南疆家书",area:"伊犁 / 阿克苏一带 / 西安",
      heading:"在新疆勘地，也在家书上批改文章",
      caption:"家书写于阿克苏途中 · 玉子满回庄不另定点",
      opening:"把伊犁河谷的差事与从南疆寄到西安的家书放在一张图上。",
      sites:["huiyuan","aksu","xian"],
      spoken:[
        say("到了伊犁，林则徐后来跟随将军布彦泰办屯垦，察看荒地水源。朝廷又让他去南疆勘地，量田、调查水利。四儿子林拱枢已经先回西安，和母亲郑淑卿一起留在那里。","resolution"),
        say("一八四五年春，林则徐走在赴阿克苏勘地的路上，夜里写信给西安家人。他看过拱枢寄来的文章，觉得有进步，也发现其中有些字是请人代写的。他让儿子自己誊写，拿着文章向先生问明白。这封信今天还在福州的林则徐纪念馆。","memory"),
      ],
      actions:[
        mark(null,"huiyuan","惠远 · 伊犁"),
        character("将军布彦泰","huiyuan","布彦泰","official","伊犁将军，奏请林则徐参与屯垦","朝廷又让他"),
        panel("察看荒地水源","irrigation","huiyuan"),
        mark("和母亲郑淑卿一起留在那里","xian","西安 · 家人留居处"),
        mark("赴阿克苏勘地的路上","aksu","阿克苏一带 · 家书写于途中"),
        panel("夜里写信给西安家人","close","aksu"),
        route("夜里写信给西安家人",["aksu","xian"],"东 → 南疆寄往西安 · 信件去向示意","planned","letter",5900),
        panel("他让儿子自己誊写","letter","aksu"),
      ],sources:[history,exile,letter],
    },
    {
      ...base,...epilogue,phase:"aftermath",when:"1845—1850年 · 复起与身后",area:"福州 / 普宁 / 虎门",
      heading:"家书留了下来，地图回到战时的虎门",
      caption:"后人捐出家书 · 下一篇回看1841年的虎门",
      opening:"收束林则徐的下落，再把视线转回关天培所守的珠江口。",
      sites:["puning","fuzhou","humen"],
      relatedStories:[link("emotion-hero-guan-chen","关天培与陈化成守海口")],
      spoken:[
        say("一八四五年，朝廷召林则徐回京候用，此后又让他任职。到一八五零年，他受命往广西，途中在广东普宁病逝。朝廷赐谥文忠。后来林家的后人把那封新疆家书捐给纪念馆，今天还可以从手稿看他写给孩子的话。","memory"),
        say("下一篇，把时间拨回一八四一年，地图再看广东虎门。前面在销烟时见过的水师提督关天培，此时还守在珠江口。再顺海岸北上，长江口的吴淞，也有人和将士守在那里。","transition"),
      ],
      actions:[
        panel("朝廷召林则徐回京候用","recall","puning"),
        mark("在广东普宁病逝","puning","普宁 · 1850年病逝"),
        mark("捐给纪念馆","fuzhou","福州 · 林则徐纪念馆"),
        panel("林家的后人","collection","fuzhou"),
        panel("地图再看广东虎门","close","fuzhou"),
        orient("地图再看广东虎门","西南 ↙ 从福州回看1841年的虎门 · 导览转场",[114.21,23.0,1.12]),
        mark("地图再看广东虎门","humen","虎门 · 关天培所守海口"),
        focus("还守在珠江口","humen","book","下一篇 · 关天培与陈化成","珠江口和长江口的两处防线"),
      ],sources:[history,end,letter,delivery],
    },
  ],{eraLabel:"清道光年间",shortLabels:true});
}
