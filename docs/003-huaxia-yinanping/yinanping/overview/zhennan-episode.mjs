import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const zhennanId="guard-mq-zhennan";
export const zhennanTitle="冯子材守镇南关";

const memoir=["《清史稿》卷四五九 · 冯子材、王孝祺、苏元春等传","https://zh.wikisource.org/zh-hans/清史稿/卷459"];
const dispatch=["《张文襄公奏议》卷十 · 保关克谅及撤军奏报","https://www.shidianguji.com/book/CADAL02083573/chapter/1lawru73bvx2g"];
const wall=["中国国家博物馆 · 清军扼守广西镇南关布防图","https://www.chnmuseum.cn/zp/zpml/gmww/202104/t20210402_249505.shtml"];
const print=["中国国家博物馆 · 中法战争中冯子材部镇南关大捷图","https://www.chnmuseum.cn/zp/zpml/gmww/202112/t20211214_253197.shtml"];
const research=["台北故宫《院藏〈关前劲军大胜图〉考释》· 关楼受毁与关前隘选址","https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=3327#page=3"];
const hue=["1884年第二次《顺化条约》译文","https://zh.wikisource.org/wiki/第二次顺化条约"];
const relations=["中国社会科学网 · 藩属体系视阈下的清代中越关系","https://cssn.cn/lsx/slcz/202305/t20230506_5627133.shtml"];
const archiveFrance=["法国国防历史档案目录 · 1885年谅山撤退","https://www.servicehistorique.sga.defense.gouv.fr/sites/default/files/ir_pdf/ir-1100451.pdf#page=56"];
const treaty=["1885年《中法会订越南条约十款》原文","https://zh.wikisource.org/wiki/中法會訂越南條約十款"];
const borderStudy=["陈维新 · 中法战争结束后中越边界划定研究","https://www.lsdlyj.com.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=48986"];
const logistics=["李秉衡中法战争及战后赈济研究 · 中国人民大学清史研究所","https://iqh.ruc.edu.cn/old/zgzhslt/ztyj_zh/mq/22e914116f17421aa54db53b83b86923.htm"];
const archive=["广西档案馆 · 镇南关两次更名与1951年读者来信","https://www.gxdag.org.cn/show/338/18238"];
const placebook=["《广西风物志》凭祥条 · 北海市图书馆藏电子资料","https://www.bhlib.cn/upload/files/2025/4/17/12.%E5%87%AD%E7%A5%A5%E5%B8%82.pdf#page=8"];
const reliefSource=["现代山势参照 · Mapzen Terrain Tiles（NASA SRTM）","https://registry.opendata.aws/terrain-tiles/"];
const gateguide=["文化和旅游部 · 广西凭祥友谊关","https://zhuanti.mct.gov.cn/guangxi_detail/354.html"];
const map1887=["美国国会图书馆藏 · 1887年《广西边关形势略图》","https://commons.wikimedia.org/wiki/File:Guangxi_bian_guan_xing_shi_l%C3%BCe_tu_LOC_gm71005015.jpg"];
const next=["《清史稿》卷四六〇 · 左宝贵传","https://zh.wikisource.org/zh-hans/清史稿/卷460"];

const sites={
  hongkong:place("香港 · 接华工篇",[114.169,22.285],gateguide,"与上篇珠江口位置一致，沿海的灰线是本篇导览转场。","right"),
  qinzhou:place("钦州 · 萃军募集地",[108.619,21.957],wall,"以钦州老城一带标冯子材曾募军，未细绘营地。","right"),
  longzhou:place("龙州 · 广西转运、筹防一站",[106.86,22.347],dispatch,"以龙州县城与左江沿岸一带标后方机构。","above"),
  pingxiang:place("凭祥 · 镇南关关内一侧",[106.752,22.097],dispatch,"以凭祥城一带示驻军与关口之间的方位。","right"),
  zhennan:place("镇南关 · 今广西凭祥友谊关",[106.717,21.974],gateguide,"沿用华工篇末关口坐标，表示现存关楼所在区域。","below"),
  qianai:place("关前隘 · 关楼北面山间古战场",[106.737,22.006],placebook,"以卡凤一带、关楼北面山谷作约位。当年的长墙、营地边线均未复原。","above"),
  dongdang:place("文渊一带 · 今同登附近",[106.694,21.947],dispatch,"用今同登一带作越北地望，州治与军队驻地不细定。","left"),
  langson:place("谅山 · 越南北部",[106.761,21.853],archiveFrance,"以谅山市区一带标各方记载所称谅山。","right"),
  bacninh:place("北宁 · 河内东北的越北城镇",[106.079,21.180],research,"取今市区标越南北宁，不定位黄廷经等人的粮道。","below"),
  hanoi:place("河内 · 红河流域",[105.852,21.035],relations,"以河内城标越北的一处中心。","left"),
  thuanhoa:place("顺化 · 越南阮朝都城",[107.581,16.467],hue,"以今顺化城标法越签约处所在城市。","below"),
  vietnamLabel:place("越南 · 阮朝",[105.27,19.13],hue,"越南位置提示，法军控制随战争发展变化。","left"),
  guangxiLabel:place("清朝 · 广西",[107.59,23.45],wall,"表示广西与越北相望，面域不代替历史边界。","above"),
  tianjin:place("天津 · 中法签约地",[117.198,39.124],treaty,"取天津旧城一带，标1885年签约所在城市。","right"),
  fengtian:place("奉天 · 今沈阳",[123.441,41.804],next,"用奉天城标1894年左宝贵原驻东北。","above"),
  yalu:place("鸭绿江 · 辽东与朝鲜之间",[124.389,40.126],next,"以江下游示赴朝鲜方向，渡点由下一篇另讲。","left"),
  pyongyang:place("平壤 · 下一篇所在",[125.755,39.029],next,"取平壤旧城大致位置，故事接到下一篇。","below"),
};

const base={map:"northwest",segment:1,mapLayout:"zhennan",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-zhenjiang.svg",cellSize:96,columns:4,
    roles:["writer","officer","daughter","villager"],caption:"人物按身份绘制示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:zhennanId+"-"+id,bounds,start,compactStart}});
const coast=lens("coast",[101.0,14.2,119.1,27.6],[110.24,21.48,.98],[110.53,21.82,.92]);
const northVietnam=lens("vietnam",[103.8,19.4,109.5,24.0],[106.55,21.87,1],[106.69,22.0,.91]);
const rear=lens("rear",[105.15,20.58,109.83,23.33],[107.61,21.97,.98],[107.59,22.15,.9]);
const pass={
  ...lens("pass",[106.57,21.75,107.0,22.18],[106.77,21.977,.98],[106.77,21.98,.87]),
  localRelief:{file:"assets/tour/sources/zhennan-relief.webp",bounds:[106.43,21.6,107.1,22.32]},
};
const nearby=lens("nearby",[105.4,20.35,108.27,23.0],[106.61,21.71,1],[106.74,21.8,.91]);
const tianjinLink=lens("tianjin",[98.2,17.3,124.5,43.9],[112.2,29.99,1],[112.6,30.57,.9]);
const northLink=lens("north-link",[101.6,18.35,134.0,46.1],[117.3,32.3,.98],[116.94,32.8,.89]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const panel=(cue,state,place="zhennan",material)=>({type:"zhennan-visual",cue,state,place,locate:false,
  panelHeight:material?165:state==="passTerrain"?165:151,...(material&&{material})});
const clear=cue=>({type:"zhennan-visual",cue,state:"close"});
const route=(cue,path,direction,tone,traveler="party",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3900,travelerCount:1,
});
const portrait=(cue,place,name,detail,until,slot)=>({...character(cue,place,name,"officer",detail,until),slot});

export function zhennanEpisode(){
  return episode(sites,[
    {
      ...base,...coast,phase:"opening",when:"1883—1885年 · 从珠江口转到广西边境",area:"香港 / 广西凭祥 / 越南顺化",
      heading:"从海港转到陆关，先看战事怎么到了广西门口",
      caption:"底图取015的1885年例 · 灰线示导览方向",
      opening:"镇南关在广西凭祥南边。越南在关外，顺化更靠南。",
      sites:["hongkong","zhennan","guangxiLabel","thuanhoa","vietnamLabel"],
      spoken:[
        say("上一站从香港出海。现在沿着华南往西，去广西凭祥南边的镇南关，也就是今天的友谊关。从这里往南，就到了越南北部。再往南，顺化是越南阮朝的都城。","context"),
        say("法国要控制越南，一八八三年以后迫使阮朝签下《顺化条约》。清廷仍派兵驻在越南北部，想维持原来的宗藩关系。法国军队与清军就在越南境内交战。"),
      ],
      actions:[
        pin(null,"hongkong","香港 · 接华工篇"),
        route("沿着华南往西",["hongkong","zhennan"],"镜头向西 · 珠江口 → 镇南关","zhennan-shift","direction","顺化是越南"),
        pin("广西凭祥南边","guangxiLabel","清朝 · 广西","qing"),
        pin("镇南关","zhennan","镇南关","qing"),
        pin("越南北部","vietnamLabel","越南 · 阮朝","vietnam"),
        pin("顺化是越南","thuanhoa","顺化 · 阮朝都城","vietnam"),
        panel("迫使阮朝签下","hue","thuanhoa"),
      ],sources:[gateguide,hue,relations],
    },
    {
      ...base,...northVietnam,phase:"action",when:"1884—1885年2月 · 法军占据谅山",area:"河内 / 北宁 / 谅山 / 文渊 / 镇南关",
      heading:"谅山一失，旧关楼前面只隔着一段山路",
      caption:"按史料记载的地点连线 · 法军逐日控制范围未复原",
      sites:["hanoi","bacninh","langson","dongdang","zhennan","longzhou"],
      spoken:[
        say("把越南北部放大。以河内往东北看，先是北宁，再往北是谅山。一八八五年二月，法军占了谅山，清军后退，接着关外的文渊一带也失守。"),
        say("法军一度进入镇南关，毁了关楼，随后退出。离关不远的龙州也慌起来。研究引用的当时材料记，商民纷纷搬走，难民和溃散的士卒沿江而下。"),
      ],
      actions:[
        pin(null,"hanoi","河内 · 越北"),
        pin("先是北宁","bacninh","北宁 · 法军已控制","france"),
        route("再往北是谅山",["bacninh","langson"],"越北向北 · 北宁至谅山","zhennan-french","column","法军一度"),
        pin("法军占了谅山","langson","谅山 · 2月失守","france"),
        pin("文渊一带也失守","dongdang","文渊 · 今同登一带","france"),
        route("法军一度进入",["dongdang","zhennan"],"文渊 → 镇南关 · 2月","zhennan-french","column","随后退出"),
        pin("毁了关楼","zhennan","旧关楼 · 遭毁","guard"),
        pin("龙州也慌起来","longzhou","龙州 · 后方受到波及","qing"),
        panel("商民纷纷搬走","evacuation","longzhou"),
      ],sources:[dispatch,research,logistics,archiveFrance],
    },
    {
      ...base,...rear,phase:"action",when:"1885年初 · 从钦州到龙州、镇南关",area:"钦州 / 龙州 / 凭祥 / 镇南关",
      heading:"冯子材重新领兵，龙州要给各部接上粮饷",
      caption:"陆路只表示所据州城的来向 · 旧营未细定",
      sites:["qinzhou","longzhou","pingxiang","zhennan"],
      spoken:[
        say("冯子材做过广西提督，原已离任。战事吃紧时，他快七十岁了，又被请出来，在钦州募集萃军。萃军是他这支队伍的名字。已经从谅山退下来的士卒，要和新调来的部队接上。"),
        say("从钦州转到龙州，李秉衡经办后方营务，给不同队伍接济粮饷。冯子材带部到关口。《清史稿》写他发饷时亲自盯着，发现少发就追究经手的人。"),
      ],
      actions:[
        pin(null,"qinzhou","钦州 · 募兵"),
        portrait("冯子材做过","qinzhou","冯子材","前广西提督","从钦州转到"),
        panel("在钦州募集萃军","recruit","qinzhou"),
        clear("从钦州转到"),
        route("从钦州转到龙州",["qinzhou","longzhou"],"向西 · 钦州至龙州","zhennan-qing","column","冯子材带部"),
        pin("转到龙州","longzhou","龙州 · 后方转运","qing"),
        portrait("李秉衡经办","longzhou","李秉衡","筹粮饷","冯子材带部"),
        panel("给不同队伍接济粮饷","supplies","longzhou"),
        clear("冯子材带部"),
        route("冯子材带部到关口",["longzhou","pingxiang","zhennan"],"龙州 → 凭祥 → 镇南关 · 调防方向","zhennan-qing","column"),
        pin("冯子材带部到关口","zhennan","镇南关 · 各部汇集","qing"),
        portrait("冯子材带部","zhennan","冯子材","带萃军守关"),
        panel("发饷时亲自盯着","pay","zhennan"),
      ],sources:[memoir,dispatch,wall,logistics],
    },
    {
      ...base,...pass,phase:"action",when:"1885年3月 · 镇南关关楼北面的关前隘",area:"关楼 / 关前隘 / 凭祥",
      heading:"旧关楼已毁，主要战场在它北面的两岭之间",
      caption:"关前隘约位 · 山势据现代高程，长墙示意",
      sites:["pingxiang","zhennan","qianai","dongdang"],
      spoken:[
        say("先分清两个名字。镇南关是旧关楼所在。再往北一些、已经进到关内，是两道山岭夹着的关前隘。冯子材选了这段山谷，带人修长墙，把原来可以通过的谷地拦住。"),
        say("萃军守新筑的长墙。王孝祺带勤军接应，苏元春、陈嘉、蒋宗汉等也各带自己的队伍。奏报把修墙和各部接应一起写下，守关靠的是这些人能赶到一起。"),
      ],
      actions:[
        pin(null,"zhennan","旧关楼 · 镇南关","guard"),
        pin("再往北一些","qianai","关前隘 · 主战场约位","qing"),
        panel("两道山岭夹着","passTerrain","qianai"),
        portrait("冯子材选了","qianai","冯子材","萃军","王孝祺带"),
        portrait("王孝祺带勤军","qianai","王孝祺","勤军接应","苏元春、陈嘉"),
        portrait("苏元春、陈嘉","pingxiang","苏元春","率部增援"),
        panel("各带自己的队伍","coordination","qianai"),
      ],sources:[wall,dispatch,research,placebook,reliefSource],
    },
    {
      ...base,...pass,phase:"action",when:"1885年3月23—24日 · 关前隘交战",area:"文渊 / 镇南关 / 关前隘",
      heading:"两天交战后，法军从关前隘退下去",
      caption:"山势据现代高程 · 来退路线为方向示意",
      sites:["dongdang","zhennan","qianai","langson"],
      spoken:[
        say("三月二十三日，法军从关外向关前隘打来。次日再战，冯子材亲自上阵，各部也接连增援。《清史稿》记，关外还有游勇和客民助战，书里没有逐一留下姓名。"),
        say("两天交战之后，法国军队退回关外，关前隘守住了。清方奏报也写到有不少士卒受伤，后来另奏请奖恤。两边记录的伤亡数字相差很大，没法从一份战报定下人数。","resolution"),
      ],
      actions:[
        pin(null,"dongdang","文渊 · 关外","france"),
        pin(null,"zhennan","旧关楼"),
        route("从关外向关前隘打来",["dongdang","zhennan","qianai"],"3月23日 · 法军由关外向北","zhennan-french","column","法国军队退回"),
        pin("从关外向关前隘打来","qianai","关前隘 · 主战场约位","qing"),
        pin("次日再战","qianai","关前隘 · 3月24日交战","guard"),
        portrait("冯子材亲自上阵","qianai","冯子材","所部守隘","还有游勇和客民"),
        panel("还有游勇和客民","assist","qianai"),
        clear("法国军队退回"),
        route("法国军队退回关外",["qianai","dongdang","langson"],"法军向南退至谅山一带","zhennan-french","column"),
        pin("关前隘守住了","qianai","关前隘 · 守军仍在","qing"),
        panel("后来另奏请奖恤","loss","qianai"),
      ],sources:[dispatch,memoir,wall,archiveFrance,reliefSource],
    },
    {
      ...base,...nearby,phase:"resolution",when:"1885年3月底 · 追至谅山与越北协助",area:"关前隘 / 文渊 / 谅山 / 北宁方向",
      heading:"清军再进越北，送粮和带路的人进了奏报",
      caption:"颜色标地点在此时的变化 · 未复原提供粮食的村落",
      sites:["qianai","zhennan","dongdang","langson","bacninh"],
      spoken:[
        say("清军随后出关，重新进入文渊。月底，法军撤离谅山，清军又进入城里。先前打过的几处地名，这时重新出现在行军和战报里。"),
        say("越南当地也有人出面相助。张之洞的奏报写，越方北宁官员黄廷经组织当地人，有人帮运粮米，有人带路。留下来的主要是清方记录，几个村来了谁、各家后来怎样，不能从这份奏报推出来。"),
      ],
      actions:[
        pin(null,"qianai","关前隘 · 已守住","qing"),
        pin(null,"langson","谅山 · 法军原占","france"),
        route("清军随后出关",["qianai","zhennan","dongdang","langson"],"向南出关 · 文渊至谅山","zhennan-qing","column"),
        pin("重新进入文渊","dongdang","文渊 · 清军重新进入","qing"),
        pin("清军又进入城里","langson","谅山 · 清军重新进入","qing"),
        pin("越方北宁官员黄廷经","bacninh","北宁 · 越方协助者","vietnam"),
        portrait("越方北宁官员黄廷经","bacninh","黄廷经","越方官员"),
        panel("有人帮运粮米","supplyLocals","bacninh"),
      ],sources:[memoir,dispatch,archiveFrance,print],
    },
    {
      ...base,...nearby,phase:"aftermath",when:"1885年春 · 罢兵与撤回关内",area:"谅山 / 镇南关 / 龙州",
      heading:"停战令下来，关外有人请清军留下",
      caption:"撤军线为回关方向 · 不还原百姓逐户去向",
      sites:["langson","dongdang","zhennan","longzhou"],
      spoken:[
        say("前线正想继续打，清廷却下令停战。冯子材向上请战，没能改变命令，部队撤回关内，往龙州一带收拢。"),
        say("据两广总督的奏报，有越南人沿路挽留，也有人跟进了关。撤军后，越方官绅阮文庭等又来到龙州，担心受到报复，请清军再出。这一回军队没有留下，跟来的那些人怎样安顿，材料没讲全。","memory"),
      ],
      actions:[
        pin(null,"langson","谅山 · 撤兵前"),
        panel("清廷却下令停战","ceasefire","langson"),
        clear("部队撤回关内"),
        route("部队撤回关内",["langson","dongdang","zhennan","longzhou"],"由越北向北 · 撤回关内","zhennan-withdraw","column"),
        pin("往龙州一带","longzhou","龙州 · 清军收拢","qing"),
        panel("有人跟进了关","follow","zhennan"),
        portrait("越方官绅阮文庭","longzhou","阮文庭","来龙州陈请"),
        panel("担心受到报复","request","longzhou"),
      ],sources:[dispatch,memoir],
    },
    {
      ...base,...tianjinLink,phase:"aftermath",when:"1885年6月9日后 · 天津议约与边界勘定",area:"天津 / 广西边境 / 越南北部",
      heading:"关口守住了，六月条约又改变了边境怎么管",
      caption:"底图为1885年例 · 后续界线以历史文书讲解",
      sites:["tianjin","zhennan","longzhou","langson"],
      spoken:[
        say("六月九日，中法在天津签新约。条约认可法国与越南所订的约章，清廷不再往越南北部派兵，并约定双方派人到边界勘定，有些出入边境的人要办凭证。"),
        say("这几件事要分开看。三月打退了攻关的部队，六月之后，越南仍处在法国的保护之下。边界怎么量、商人和居民怎么过关，要按后续的条款来办。"),
      ],
      actions:[
        pin(null,"zhennan","镇南关 · 已守住","qing"),
        pin("在天津签新约","tianjin","天津 · 1885年6月9日"),
        route("在天津签新约",["zhennan","tianjin"],"由边关看向天津 · 导览转场","zhennan-shift","direction","双方派人到边界"),
        panel("条约认可法国","treaty","tianjin"),
        panel("双方派人到边界勘定","delimit","zhennan"),
        panel("商人和居民怎么过关","crossings","zhennan"),
      ],sources:[treaty,borderStudy,relations],
    },
    {
      ...base,...nearby,phase:"aftermath",when:"战后至1965年 · 修关与改名",area:"龙州 / 凭祥友谊关",
      heading:"战后的舆图画出了关，后来有人为它写来一封信",
      caption:"1887年《广西边关形势略图》为古舆图 · 关名按档案",
      sites:["longzhou","zhennan"],
      spoken:[
        say("战后，苏元春继续办广西边防，关楼也重修过。现在这张《广西边关形势略图》画于一八八七年，从山水和关口的画法，看得出当时人怎样认识龙州与这一带。","memory"),
        say("一九五一年，有读者写信建议改关名，说两边的百姓一直有来往，应把友好的意思留下。档案记下，镇南关先改叫睦南关，后来定名友谊关。"),
      ],
      actions:[
        pin(null,"longzhou","龙州 · 战后筹防","qing"),
        portrait("苏元春继续办","longzhou","苏元春","战后办边防","现在这张"),
        pin("关楼也重修过","zhennan","镇南关 · 重修","qing"),
        panel("《广西边关形势略图》","oldMap","zhennan","zhennan-1887-map"),
        panel("有读者写信建议改关名","nameLetter","zhennan"),
        panel("先改叫睦南关","names","zhennan"),
        pin("后来定名友谊关","zhennan","友谊关 · 今日关名","reference"),
      ],sources:[memoir,archive,placebook,map1887],
    },
    {
      ...base,...northLink,phase:"aftermath",when:"接下来看1894年 · 从广西转到辽东与朝鲜",area:"友谊关 / 奉天 / 鸭绿江 / 平壤",
      heading:"沿时间线往后九年，再看北边的一座城",
      caption:"灰线为导览转场，东北一段标下一篇的大致方向",
      sites:["zhennan","fengtian","yalu","pyongyang"],
      spoken:[
        say("镇南关留下了旧图、奏报和新的关名。送粮、带路，还有离开村子的人，让这件事不只剩下一个战报里的胜负。","memory"),
        say("下一篇，把时间推到一八九四年。从广西转向东北的奉天，也就是今天的沈阳。那时左宝贵带兵渡过鸭绿江，走向朝鲜的平壤。","transition"),
      ],
      actions:[
        pin(null,"zhennan","友谊关 · 本篇收束"),
        route("从广西转向东北",["zhennan","fengtian"],"由西南转到东北 · 看下一篇","zhennan-shift","direction","左宝贵带兵"),
        pin("东北的奉天","fengtian","奉天（今沈阳）","qing"),
        route("左宝贵带兵渡过鸭绿江",["fengtian","yalu","pyongyang"],"奉天 → 鸭绿江 → 平壤 · 接下一篇","zhennan-qing","direction"),
        pin("渡过鸭绿江","yalu","鸭绿江"),
        pin("朝鲜的平壤","pyongyang","平壤 · 下一篇"),
      ],relatedStories:[link("emotion-exp-zuo-baogui","左宝贵守平壤玄武门")],sources:[archive,map1887,next],
    },
  ],{eraLabel:"晚清 · 中法战争与广西边境",shortLabels:true});
}
