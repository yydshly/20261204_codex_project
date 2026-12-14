import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const westernCampaignId="guard-mq-western-campaign";
export const westernCampaignTitle="西征的粮和饷怎样筹运";

const qing=["《清史稿》卷四一二 · 左宗棠传","https://zh.wikisource.org/zh-hans/清史稿/卷412"];
const campaign=["《清史纪事本末》卷五十七 · 北疆、南疆战事及伊犁交涉","https://zh.wikisource.org/zh-hans/清史紀事本末/卷五十七"];
const grain=["《新疆图志》卷九十三 · 左宗棠筹划新疆军务奏折","https://www.shidianguji.com/book/CADAL02085164/chapter/1lawyzytchwro"];
const grainRoutes=["《左文襄公年谱》卷七 · 肃州和关外粮局、归化包头北运","https://www.shidianguji.com/book/CADAL02021503/chapter/1l6sir8oeunfs"];
const relay=["左宗棠《北路粮运情形，并委副都统喜胜督办归包局务片》","https://www.shidianguji.com/mid-page/7626126763047125001"];
const accounts=["《清代外债史资料》所辑奏折 · 雇车驮、口粮及现银","https://upload.wikimedia.org/wikipedia/commons/3/3f/SSID-10859292_%E6%B8%85%E4%BB%A3%E5%A4%96%E5%82%B5%E5%8F%B2%E8%B3%87%E6%96%99_1853-1911_%E4%B8%8A.pdf#page=112"];
const silver=["刘增合《左宗棠西征筹饷与清廷战时财政调控》","https://lsx.jnu.edu.cn/_upload/article/files/21/78/755da03b44ddbc6f27223f6bd3a4/a0149ff9-6051-439c-99be-5ca6292ba87e.pdf"];
const finance=["刘增合《“舆论干政”·〈申报〉与同光之际的西征新疆举债》","https://lsx.jnu.edu.cn/_upload/article/files/21/78/755da03b44ddbc6f27223f6bd3a4/dffe267d-bd53-41f2-bcc1-269803ddcbb9.pdf"];
const atlas=["中国测绘学会 · 清军收复新疆","https://www.csgpc.org/detail/6478.html"];
const advance=["《新疆图志》卷九十五 · 张曜与徐占彪各路进兵的奏折","https://www.shidianguji.com/zh/book/CADAL02085164/chapter/1lawz06wqyg4r"];
const province=["中国人民大学清史研究所 · 新疆设省与善后局的研究","https://iqh.ruc.edu.cn/old/qdzwgxyj/zwgx_zwgxsda/zwda/a1c00c63d25a4440866c6882388dce85.htm"];
const handover=["《新疆图志》卷九十八 · 改订伊犁条约后的交收筹办","https://www.shidianguji.com/book/CADAL02085164/chapter/1lawz0j2xwch6"];
const famine=["MIT Visualizing Cultures · 1878年《河南奇荒铁泪图》与募赈","https://visualizingcultures.mit.edu/tears_from_iron/famine_in_china/index.htm"];
const suzhouRelief=["《申报》所载苏州桃花坞谢氏收捐 · 研究综述","https://qgxb.zzuli.edu.cn/zzqgyxyxb/article/app/id/b822794b-675b-4ddc-90fa-198a3e29c2c6/reference"];

const sites={
  suzhou:place("肃州 · 今甘肃酒泉",[98.494,39.732],grainRoutes,"与左公柳篇末是同一处。以旧州城一带标粮台与驻地。","below"),
  jiayuguan:place("嘉峪关 · 河西西端关城",[98.217,39.803],grainRoutes,"地图示出关的大方向，关城到州城的间距随缩放显示。","above"),
  lanzhou:place("兰州 · 陕甘总督原驻地",[103.834,36.061],grain,"作筹办陕甘军务节点，未定位具体机构宅址。","left"),
  beijing:place("北京 · 清廷与户部",[116.397,39.920],silver,"标京城，表示命令与核拨。","left"),
  jiangsu:place("东南各省与海关 · 协饷来源",[118.790,32.043],silver,"以南京一带代表东南协拨方向。非全部来源，拨解渠道多次调整。","left"),
  shanghai:place("上海 · 采运局所在城市",[121.485,31.237],finance,"胡光墉在上海经办借款。地图取旧城和港区一带。","right"),
  anxi:place("安西 · 今瓜州一带",[95.782,40.521],relay,"取今瓜州一带标存粮和转运，未细定原仓址。","below"),
  hami:place("哈密 · 关外粮局",[93.515,42.822],grain,"与总览端点对齐，以今哈密城区标转运；旧仓址不细定。","below"),
  barkol:place("巴里坤 · 关外粮局",[93.012,43.603],grain,"北路采粮与关外军粮的接续点。","above"),
  guihua:place("归化 · 今呼和浩特",[111.660,40.807],relay,"以今呼和浩特旧城一带标北路采运总局。","right"),
  baotou:place("包头 · 北路采运分局",[110.032,40.579],relay,"以今包头东河区一带标旧城。","below"),
  ningxia:place("宁夏 · 同期采运地",[106.264,38.469],relay,"以宁夏府城一带作粮源方位参照，另有采运，不将其定作各队必经之地。","below"),
  gucheng:place("古城 · 今奇台一带",[89.59,44.02],relay,"今奇台县域，示古城粮局去向。卸运站点未细定。","above"),
  gumudi:place("古牧地 · 今乌鲁木齐米东一带",[87.661,43.964],campaign,"以古牧地一带标1876年战事。","above"),
  dihua:place("迪化 · 今乌鲁木齐",[87.616,43.817],atlas,"以城市一带标迪化，不和古牧地合为同一地名。","below"),
  manas:place("玛纳斯 · 天山北麓",[86.213,44.303],qing,"以今玛纳斯县城一带标南城，战事范围不精确复原。","left"),
  daban:place("达坂城 · 天山东段通道",[88.310,43.362],campaign,"取城镇一带标进兵及史载释俘。","left"),
  mulei:place("木垒 · 徐占彪南下方向",[90.29,43.836],advance,"木垒河一带。以今木垒标出天山北侧，具体山沟不细绘。","above"),
  shanshan:place("辟展 · 今鄯善",[90.218,42.868],advance,"以今鄯善一带标东路抵达吐鲁番前的节点。","below"),
  turpan:place("吐鲁番 · 天山东南",[89.182,42.948],atlas,"以今吐鲁番市区标1877年各军进至吐鲁番一带。","above"),
  toqsun:place("托克逊 · 吐鲁番以西",[88.654,42.794],qing,"用县城示达坂城以南与吐鲁番以西的通道。","below"),
  yanqi:place("喀喇沙尔 · 今焉耆附近",[86.571,42.058],campaign,"入南疆后西进的一处地望，军队具体渡口未绘。","above"),
  kuche:place("库车 · 塔里木盆地北缘",[82.957,41.717],campaign,"以今库车城区标地望。","above"),
  aksu:place("阿克苏 · 南疆西进节点",[80.261,41.169],campaign,"以今阿克苏城区标地望。","below"),
  kashgar:place("喀什噶尔 · 今喀什",[75.989,39.470],campaign,"以喀什城区标西进的一个节点，简化战事过程。","left"),
  ili:place("伊犁 · 河谷与接收地",[81.327,43.916],handover,"以伊宁一带标伊犁河谷。具体新旧界线见015同一分镜。","above"),
  huocheng:place("霍尔果斯河 · 新界参照",[80.38,44.19],handover,"点表示地理方位，勘界轮廓取015的1885年例。","left"),
  henan:place("河南 · 1878年灾区之一",[113.52,34.73],famine,"以中原位置标受灾区域，旱灾波及多省。","above"),
  taohuawu:place("苏州桃花坞 · 刊印募赈图册",[120.618,31.323],suzhouRelief,"与下一篇事件地一致，按桃花坞一带约位。","right"),
};

const base={map:"qing",segment:0,mapLayout:"western-campaign",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-zhenjiang.svg",cellSize:96,columns:4,
    roles:["writer","officer","daughter","villager"],caption:"人物为身份示意"}};
const front={map:"northwest-occupied",segment:1};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:westernCampaignId+"-"+id,bounds,start,compactStart}});
const opening=lens("opening",[95.2,32.7,109.3,42.8],[102.3,37.25,1],[102.8,37.5,.93]);
const funding=lens("funding",[92.7,24.35,125.7,44.6],[109.9,35.15,1],[110.3,36.2,.88]);
const transfer=lens("transfer",[87.15,34.15,115.3,47.25],[101.1,40.47,1],[101.5,41,.91]);
const frontier=lens("frontier",[84.9,40.3,96.3,46.35],[90.3,43.58,1],[90.65,43.86,.90]);
const passes=lens("passes",[85.67,40.6,94.8,45.35],[90.25,43.1,.99],[90.30,43.23,.92]);
const dabancheng=lens("daban",[85.3,42.05,90.12,45.15],[87.91,43.45,1],[87.78,43.67,.91]);
const southern=lens("southern",[73.3,36.75,92.6,45.45],[82.9,40.85,1],[83,41.6,.89]);
const treaty=lens("treaty",[76.8,37.65,100.2,49.1],[88.15,43.45,1],[88.25,43.86,.91]);
const returnEast=lens("return-east",[92,26,124.9,43.8],[108.65,34.61,1],[109.25,35.1,.90]);
const mapNote="清代底色取1820年例 · 线条为节点间的方向示意";
const frontNote="伊犁底色取1871年例 · 城点随1876—1877年战事换色";
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place="suzhou")=>({type:"western-campaign-visual",cue,state,place,locate:false,panelHeight:153});
const close=cue=>({type:"western-campaign-visual",cue,state:"close"});
const route=(cue,path,direction,tone,traveler="party",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:4200,travelerCount:1,
});
const portrait=(cue,place,name,role,detail,until,slot)=>({...character(cue,place,name,role,detail,until),slot});

export function westernCampaignEpisode(){
  return episode(sites,[
    {
      ...base,...opening,phase:"opening",when:"1876年 · 由驿路接到肃州粮台",area:"兰州 / 肃州 / 嘉峪关",
      heading:"上一站看了道旁的树，这一站看送粮的人",
      caption:mapNote,
      opening:"从肃州朝西找嘉峪关，认清粮台和出关的方向。",
      sites:["lanzhou","suzhou","jiayuguan","hami"],
      spoken:[
        say("上一站走到河西的肃州，也就是今天的甘肃酒泉。西征开始时，左宗棠从兰州到这里驻扎。肃州设了粮台，掌管收进多少粮、仓里存多少，又要向西交给谁。","context"),
        say("部队接着往嘉峪关外走，等在前头的还有哈密和天山北麓。越往西，路越难走。粮和军饷，都得先接起来。"),
      ],
      actions:[
        pin(null,"suzhou","肃州 · 上篇终点","qing"),
        route("从兰州到这里驻扎",["lanzhou","suzhou"],"由兰州到肃州 · 驻地变更","western-army","party"),
        pin("肃州设了粮台","suzhou","肃州 · 西征粮台","qing"),
        portrait("肃州设了粮台","suzhou","左宗棠","officer","陕甘总督 · 督办新疆军务"),
        card("仓里存多少","depot","suzhou"),
        close("往嘉峪关外走"),
        pin("往嘉峪关外走","jiayuguan","嘉峪关 · 通向关外"),
      ],sources:[qing,grain,grainRoutes],
    },
    {
      ...base,...funding,phase:"action",when:"1875—1876年 · 先筹军饷",area:"北京 / 东南省关 / 上海 / 兰州",
      heading:"协拨迟了，上海还得另筹一笔钱",
      caption:"蓝线示款项与文书流向 · 省关并非都走一条路线",
      sites:["beijing","jiangsu","shanghai","lanzhou","suzhou"],
      spoken:[
        say("清廷让各省和海关拨款支援前线，这笔钱叫协饷。有的款已经拨定，银子却没有按时解到。左宗棠向朝廷催拨，也让时任上海采运局道员的胡光墉向洋商洽借。"),
        say("借钱能暂时接上开支，往后还得从拨款中偿还本息。银钱到了手，才有钱买粮、雇车、付给经办的人。奏折中，运夫的食粮和需用的现银，是分项列的。"),
      ],
      actions:[
        pin(null,"suzhou","肃州 · 军粮与军饷汇接","qing"),
        pin("清廷让各省和海关","beijing","北京 · 户部拨款","qing"),
        pin("各省和海关拨款","jiangsu","东南省关 · 协饷方向"),
        route("银子却没有按时解到",["jiangsu","lanzhou"],"各省协饷 · 部分迟解","western-silver",null,"也让时任"),
        pin("上海采运局","shanghai","上海 · 议借商款"),
        portrait("胡光墉","shanghai","胡光墉","writer","亦称胡雪岩 · 经办筹借"),
        route("暂时接上开支",["shanghai","lanzhou","suzhou"],"商借款 · 转解西北方向","western-silver","chest"),
        card("偿还本息","finance","lanzhou"),
        card("运夫的食粮","expenses","suzhou"),
      ],sources:[silver,finance,grain,accounts],
    },
    {
      ...base,...transfer,phase:"action",when:"1876年 · 南北两条运粮路",area:"肃州、安西 / 归化、包头 / 巴里坤",
      heading:"河西一路，归化和包头还有一路",
      caption:"赭线为河西运粮 · 蓝绿线为北路 · 宁夏另有粮源",
      sites:["suzhou","anxi","hami","guihua","baotou","ningxia","barkol"],
      spoken:[
        say("从河西看，肃州、安西都有存粮，可以经哈密、巴里坤向西转运。再把视线抬到北边，清军在归化设采运总局，在包头设分局。归化就是今天的呼和浩特。"),
        say("北路粮从归化、包头一带向西运，宁夏也有粮食接济。左宗棠的奏报把陈瑞芝、萧兆元列作试办采运的人。两条路都得找得到车马和运夫，粮才能按时入仓。"),
      ],
      actions:[
        pin(null,"suzhou","肃州 · 存粮","qing"),
        route("安西都有存粮",["suzhou","anxi","hami","barkol"],"河西转运 · 肃州 → 哈密 → 巴里坤","willow-grain","camel"),
        pin("安西都有存粮","anxi","安西 · 今瓜州一带","qing"),
        pin("经哈密、巴里坤","hami","哈密 · 关外粮局","qing"),
        pin("归化设采运总局","guihua","归化 · 今呼和浩特","qing"),
        pin("包头设分局","baotou","包头 · 采运分局","qing"),
        route("归化、包头一带向西运",["guihua","baotou","barkol"],"北路西运 · 归化、包头 → 巴里坤","western-north","camel"),
        pin("宁夏也有粮食接济","ningxia","宁夏 · 另有粮源"),
        pin("宁夏也有粮食接济","barkol","巴里坤 · 转运粮局","qing"),
        card("陈瑞芝、萧兆元","handlers","guihua"),
      ],sources:[relay,grain,grainRoutes],
    },
    {
      ...base,...frontier,phase:"action",when:"1876年 · 哈密存粮转往古城",area:"哈密 / 巴里坤 / 古城（今奇台）",
      heading:"这段路太长，装卸要重复四回",
      caption:"箭头标转运方向 · 四回是奏报记载的次数",
      sites:["hami","barkol","gucheng"],
      spoken:[
        say("过了哈密，再往天山北边找古城，就是今奇台一带。路上有车坏了，牲畜也会倒毙。刘锦棠拿出军中能用的骡驼和车辆，去运哈密的存粮。"),
        say("奏报说，这批粮是备给该军四五十天用的。运的人把长路分短，装运和卸粮各有四回。记下这些次数的纸上，许多搬粮人的名字和实际领了多少钱，都没有留下。"),
      ],
      actions:[
        pin(null,"hami","哈密 · 存粮出发","qing"),
        pin("今奇台一带","gucheng","古城 · 今奇台一带","qing"),
        card("路上有车坏了","delay","hami"),
        close("拿出军中能用的骡驼"),
        portrait("刘锦棠拿出","hami","刘锦棠","officer","清军将领 · 调本部车驮助运","奏报说"),
        route("去运哈密的存粮",["hami","barkol","gucheng"],"哈密往西北 · 送粮到古城","willow-grain","camel"),
        card("四五十天用的","ration","gucheng"),
        card("装运和卸粮各有四回","relay","gucheng"),
      ],sources:[relay,grain,grainRoutes],
    },
    {
      ...base,...front,...frontier,phase:"action",when:"1876年 · 天山北麓",area:"古城 / 古牧地 / 迪化 / 玛纳斯",
      heading:"有了后路，再向西打开北疆通道",
      caption:frontNote,
      sites:["gucheng","gumudi","dihua","manas"],
      spoken:[
        say("粮接到天山北麓，前线的大队才有补给。刘锦棠会合金顺所部，向西攻古牧地。古牧地在今天乌鲁木齐米东一带，离当时的迪化很近。"),
        say("清军攻下古牧地，随即进了迪化。再向西打到玛纳斯南城。入冬后，部队先停下来整顿、筹粮，准备再越天山去南边。"),
      ],
      actions:[
        pin(null,"gucheng","古城 · 前段粮局","qing"),
        pin(null,"gumudi","古牧地 · 尚未夺取","guard"),
        pin(null,"dihua","迪化 · 今乌鲁木齐","guard"),
        portrait("刘锦棠会合","gucheng","刘锦棠","officer","率军西进","清军攻下","liu"),
        portrait("金顺所部","gucheng","金顺","officer","帮办新疆军务 · 与刘军进攻","清军攻下","jin"),
        route("向西攻古牧地",["gucheng","gumudi","dihua"],"北麓西进 · 古牧地 → 迪化","western-army","column"),
        pin("清军攻下古牧地","gumudi","古牧地 · 清军攻取","qing"),
        pin("随即进了迪化","dihua","迪化 · 清军进入","qing"),
        route("再向西打到",["dihua","manas"],"再向西 · 迪化 → 玛纳斯","western-army","column"),
        pin("玛纳斯南城","manas","玛纳斯南城 · 清军攻取","qing"),
        card("入冬后","winter","dihua"),
      ],sources:[qing,campaign,atlas,relay],
    },
    {
      ...base,...front,...passes,phase:"action",when:"1877年春 · 越天山及两路合进",area:"迪化 / 达坂城 / 哈密 / 吐鲁番",
      heading:"北面过山口，东面沿哈密往西",
      caption:frontNote,
      sites:["dihua","daban","toqsun","turpan","shanshan","hami","barkol","mulei"],
      spoken:[
        say("第二年春，刘锦棠从迪化南下，先取达坂城，再进托克逊。这是由天山北面进吐鲁番一带的通道。"),
        say("东边的张曜和徐占彪，也分别从哈密、巴里坤开进。他们会合后西向吐鲁番。几路进兵，军粮和车驮也得沿各自的后路接上。"),
      ],
      actions:[
        pin(null,"dihua","迪化 · 北路出发","qing"),
        pin(null,"hami","哈密 · 东路出发","qing"),
        pin("先取达坂城","daban","达坂城 · 军队攻取","qing"),
        route("从迪化南下",["dihua","daban","toqsun"],"过山口南下 · 迪化 → 达坂城 → 托克逊","western-army","column"),
        pin("再进托克逊","toqsun","托克逊 · 清军进入","qing"),
        portrait("东边的张曜","hami","张曜","officer","由哈密出发","他们会合后"),
        portrait("徐占彪","barkol","徐占彪","officer","由巴里坤出发","他们会合后"),
        pin("巴里坤开进","barkol","巴里坤 · 另一路出发","qing"),
        route("分别从哈密",["hami","shanshan","turpan"],"张曜所部向西 · 哈密 → 吐鲁番","western-army","column"),
        route("他们会合后西向吐鲁番",["barkol","mulei","shanshan","turpan"],"徐占彪所部 · 向吐鲁番会合","western-north","column"),
        pin("他们会合后西向吐鲁番","turpan","吐鲁番 · 数路进兵","qing"),
      ],sources:[campaign,qing,atlas,advance],
    },
    {
      ...base,...front,...dabancheng,phase:"action",when:"1876—1877年 · 玛纳斯南城与达坂城",area:"达坂城 / 玛纳斯南城",
      heading:"军令写了禁掠，还得看城里发生了什么",
      caption:"据《清史稿》与《清史纪事本末》 · 对读各地记载",
      sites:["daban","manas"],
      spoken:[
        say("清军南下前，左宗棠给部下下令，不准掠夺和杀害百姓。《清史稿》还记，达坂城被攻下以后，当地一批被俘的人获释，可以回去。"),
        say("把时间往回拨一年，天山北面的玛纳斯南城被攻破。另有史书记载，清军杀了被俘的首领等人。两处的人遇到的事不同，战后各家的日子，史书很少逐户交代。"),
      ],
      actions:[
        pin(null,"daban","达坂城 · 清军攻取","qing"),
        card("不准掠夺和杀害百姓","order","daban"),
        card("当地一批被俘的人获释","released","daban"),
        pin("当地一批被俘的人获释","daban","达坂城 · 史载释放俘虏","qing"),
        pin("玛纳斯南城被攻破","manas","玛纳斯南城 · 俘后有杀戮","qing"),
        card("清军杀了被俘的首领","households","manas"),
      ],sources:[qing,campaign],
    },
    {
      ...base,...front,...southern,phase:"resolution",when:"1877年秋至1878年初 · 南疆战事",area:"焉耆一带 / 库车 / 阿克苏 / 喀什 / 伊犁",
      heading:"一路向西到了喀什，伊犁还没接收",
      caption:frontNote,
      sites:["toqsun","yanqi","kuche","aksu","kashgar","ili"],
      spoken:[
        say("阿古柏死后，清军向南疆西部推进。后来的史书先后记到库车、阿克苏、喀什噶尔。地图沿塔里木盆地北缘向西走，把这几个地方串在一起。"),
        say("到一八七八年初，清廷基本恢复了对新疆大部的管辖。再抬头看西北的伊犁，那里仍由俄军占据，要另走一条交涉的路。","resolution"),
      ],
      actions:[
        pin(null,"toqsun","托克逊 · 南下后的节点","qing"),
        pin(null,"kashgar","喀什噶尔 · 阿古柏原据地","guard"),
        route("向南疆西部推进",["toqsun","yanqi","kuche","aksu","kashgar"],"向西 · 库车 → 阿克苏 → 喀什","western-army","column"),
        pin("记到库车","kuche","库车 · 南疆战事","qing"),
        pin("阿克苏、喀什噶尔","aksu","阿克苏 · 南疆战事","qing"),
        pin("基本恢复了对新疆大部","kashgar","喀什噶尔 · 清军进入","qing"),
        pin("仍由俄军占据","ili","伊犁 · 仍由俄军占据","russia"),
      ],sources:[qing,campaign,atlas],
    },
    {
      ...base,...front,...treaty,next_map:"northwest",nextSegment:1,cutCue:"接收伊犁主要地区",
      phase:"aftermath",when:"1880—1884年 · 伊犁交涉与建省",area:"哈密 / 伊犁 / 霍尔果斯河 / 迪化",
      heading:"军队在哈密，伊犁在谈判桌上",
      caption:"伊犁占据以1871年例示意 · 交接后切换到勘界年例",
      afterCaption:"1885年例 · 伊犁接收及后续勘界后的格局",
      sites:["suzhou","hami","ili","huocheng","dihua"],
      spoken:[
        say("一八八零年，左宗棠从肃州出关到哈密，准备应对伊犁局势。史书里的携棺出关，就在这个时候。这时，前面讲到的北疆、南疆战事已经过去。"),
        say("一八八一年，曾纪泽同俄国改订条约。次年，清方接收伊犁主要地区，河谷西面一些土地仍归俄方。一八八四年新疆建省，由刘锦棠任首任巡抚。","memory"),
      ],
      actions:[
        pin(null,"ili","伊犁 · 接收前由俄军占据","russia"),
        route("从肃州出关到哈密",["suzhou","anxi","hami"],"1880 · 肃州出关 → 哈密","western-army","party"),
        pin("出关到哈密","hami","哈密 · 左宗棠抵达","qing"),
        card("携棺出关","coffin","hami"),
        card("曾纪泽同俄国改订条约","treaty","ili"),
        pin("接收伊犁主要地区","ili","伊犁 · 1882年接收","qing"),
        pin("河谷西面一些土地","huocheng","霍尔果斯河 · 界线参照"),
        card("一八八四年新疆建省","province","dihua"),
        portrait("刘锦棠任首任巡抚","dihua","刘锦棠","officer","新疆建省 · 首任巡抚"),
      ],sources:[qing,campaign,handover,province,atlas],
    },
    {
      ...base,...returnEast,phase:"aftermath",when:"回到1878年 · 由军粮转到赈粮",area:"河西肃州 / 河南灾区 / 苏州桃花坞",
      heading:"同样在找粮，有一批人先要活过荒年",
      caption:"地图向东转到赈灾篇 · 军粮和赈粮分开讲",
      sites:["suzhou","henan","taohuawu"],
      spoken:[
        say("奏报留下了运粮怎么接上、哪些开支要用现银。很多运夫的姓名没有写进战报，但账上的车驮和口粮，让我们还能看到他们做的事。","memory"),
        say("下一篇，把时间拨回一八七八年，地图往东到河南灾区和苏州桃花坞。那时人们也在为粮奔走。这一回是有人把灾民的处境刻成一册图，向外募捐。","transition"),
      ],
      actions:[
        pin(null,"suzhou","肃州 · 西征运粮后方","qing"),
        card("账上的车驮和口粮","records","suzhou"),
        close("地图往东"),
        route("地图往东",["suzhou","henan","taohuawu"],"往东看 · 西征篇 → 赈灾篇","western-silver",null),
        pin("河南灾区","henan","河南 · 灾区之一"),
        pin("苏州桃花坞","taohuawu","苏州桃花坞 · 募赈图册"),
      ],relatedStories:[link("emotion-late-qing-iron-tears","《铁泪图》怎样传出灾情")],sources:[relay,accounts,famine,suzhouRelief],
    },
  ],{eraLabel:"晚清 · 西征筹运与西北边疆",shortLabels:true});
}
