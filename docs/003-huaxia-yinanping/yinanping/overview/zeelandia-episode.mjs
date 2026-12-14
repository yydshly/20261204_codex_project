import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const zeelandiaId="guard-mq-zeelandia";
export const zeelandiaTitle="郑成功渡海 · 从鹿耳门到热兰遮城";

const qing=["《清史稿》卷二二四 · 郑成功传","https://zh.wikisource.org/zh-hans/清史稿/卷224"];
const campaign=["杨英《从征实录》（维基文库题《先王实录》）· 永历十五、十六年","https://zh.wikisource.org/zh-hans/先王實錄"];
const museum=["中国国家博物馆 · 杨英《从征实录》藏本","https://www.chnmuseum.cn/zp/zpml/gjwxbt/202203/t20220301_254069.shtml"];
const historicAtlas=["中央研究院台湾历史文化地图 · 郑成功登台路线","https://thcts.sinica.edu.tw/themes/rb05.php"];
const chartSource=["识典古籍 · 杨英《从征实录》","https://www.shidianguji.com/zh/book/CADAL02082014/chapter/1lann76laof16"];
const landing=["台湾文献馆 · 许智顺考证鹿耳门港与禾寮港","https://www.th.gov.tw/News_Content/128/4309/"];
const atlasReport=["《台江国家公园计划》· 台江内海与郑成功登台航道","https://ws.moi.gov.tw/Download.ashx?icon=.pdf&n=MjAxMzExMTgxNjE0MzMxODE3OS5wZGY%3D&u=LzAwMS9VcGxvYWQvT2xkRmlsZV9USk5QL0ZpbGVVcGxvYWRMaXN0LzIwMTMxMTE4MTYxNDMzMTgxNzkucGRm#page=88"];
const dutch=["台湾数位典藏计划 · 安平追想1661：攻城、援军与议和","https://digitalarchives.tw/Theme/Zeelandia/history02.html"];
const company=["台湾学术期刊平台 · 荷兰东印度公司在台湾周边的水文调查","https://toaj.stpi.niar.org.tw/index/journal/volume/article/4b1141f98824826e018832dd53e307da"];
const north=["国立台湾图书馆 · 荷兰东印度公司在鸡笼的统治与贸易","https://www.ntl.edu.tw/wSite/public/Attachment/61231543154.pdf#page=1"];
const villages=["《原住民族文献》· 荷方记录中的新港与邻近村社","https://ihc.cip.gov.tw/EJournal/EJournalCat/677"];
const villageSites=["台南市文化资产管理处 · 四社今地","https://tmach-culture.tainan.gov.tw/warehouse/B4E77290-CCD8-4870-B25D-BB52E5302A56/F268749C-2F8E-4FD7-A3DA-C9EF11E1C819.pdf#page=1"];
const settlement=["林逸帆《明郑时期台南市街与汉人移垦计划》","https://www.ntl.edu.tw/public/Attachment/45171652738.pdf#page=1"];
const landUse=["洪丽完 ·《台湾史研究》十八卷第四期，郑氏开垦与原住民猎场","https://www.ith.sinica.edu.tw/quarterly_download.php?filename=13252167892.pdf&name=01+%E6%B4%AA%E9%BA%97%E5%AE%8C_final.pdf#page=9"];
const outwork=["台南市文化资产管理处 · 乌特勒支堡与围城最后阶段","https://tmach-culture.tainan.gov.tw/page.asp?mainid=C03EB240-2C66-4E43-B388-2DD2F3CADE46"];
const treaty=["台湾博物馆藏 · 热兰遮堡开堡条约荷文照片与译文","https://collections.culture.tw/ntm_collectionsweb/Collection?GID=MCM6MIM7M2"];
const terms=["《郑荷之战荷兰降书》· 1662年条款","https://zh.wikisource.org/zh-hant/鄭荷之戰荷蘭降書"];
const walls=["国家文化记忆库 · 热兰遮堡遗构","https://tcmb.culture.tw/zh-tw/detail?id=20230901000001&indexCode=BOCH_CountryCulture_11"];
const huang=["黄宗羲《明夷待访录》题识","https://zh.wikisource.org/wiki/明夷待訪錄"];

const sites={
  ningbo:place("宁波 · 上一篇回看点",[121.55,29.87],qing,"承接张煌言故里，镜头拉回郑成功南京败退后。","right"),
  nanjing:place("江宁 · 今南京",[118.8,32.05],qing,"1659年郑成功军进攻江宁失败，沿江退出。","left"),
  estuary:place("长江口 · 败退出江方向",[121.62,31.42],qing,"只作退出长江的方位提示，不标具体港口。","right"),
  xiamen:place("厦门 · 郑军海上据地",[118.08,24.46],qing,"南京败退后郑成功返回经营金厦一带。","left"),
  liaoluo:place("金门料罗湾 · 船队出发",[118.43,24.406],historicAtlas,"从料罗起航，图标湾区约位。","right"),
  penghu:place("澎湖 · 中途停泊群岛",[119.55,23.56],atlasReport,"取群岛主要海域作提示，不指挥船所在的精确泊位。","left"),
  dongji:place("东吉屿一带 · 一次遇风折返",[119.67,23.255],atlasReport,"国家公园报告把柑桔屿括注为东吉屿。只标一带。","left"),
  keelung:place("鸡笼 · 今基隆",[121.76,25.15],north,"荷兰东印度公司在北台湾设据点。以港区作参照。","right"),
  tamsui:place("淡水 · 北部据点",[121.43,25.17],north,"荷兰东印度公司在淡水有据点。只标河口区域。","left"),
  luermen:place("古鹿耳门 · 台江入口约位",[120.121,23.059],landing,"随古水道图和考证，取今台南土城以西一带。现代鹿耳门溪口与古入口应分开。","left"),
  taijiang:place("古台江内海 · 旧航道约位",[120.163,23.032],atlasReport,"沙洲和内海有今昔变化。这一点只为表示水道走向。","right"),
  heliao:place("禾寮港 · 今台南旧城北侧约位",[120.208,23.005],landing,"港址考证包括今台南转运站周边、鸭母寮一带。","right"),
  chihkan:place("赤崁 · 普罗民遮堡",[120.202,22.997],dutch,"在原台江内侧。今赤崁楼一带。","right"),
  anping:place("大员 · 热兰遮城（今安平）",[120.16,23.001],walls,"荷兰东印度公司在台湾的主要城堡。位置取安平古堡所在区域。","left"),
  outwork:place("乌特勒支堡旧址一带",[120.158,22.995],outwork,"热兰遮城旁的外围高地、炮垒一带。只标方位。","left"),
  xingang:place("新港社 · 今新市一带",[120.294,23.078],villageSites,"西拉雅村社。近代行政区用于地理参照。","right"),
  jiali:place("萧垄社 · 今佳里一带",[120.178,23.165],villageSites,"西拉雅村社。台南文资资料给出今佳里区。","left"),
  shanhua:place("目加溜湾社 · 今善化一带",[120.300,23.133],villageSites,"西拉雅村社。台南文资资料给出今善化区。","right"),
  madou:place("麻豆社 · 今麻豆一带",[120.248,23.187],villageSites,"西拉雅村社。只用今地约位。","right"),
  yuyao:place("余姚 · 黄宗羲故乡一带",[121.18,30.034],huang,"用于承接《明夷待访录》一篇，并非题识所记的写作地点。","left"),
};

const context={replaceTerritories:true,territories:{},labelsOnly:true,references:[
  {place:"qingCoast",coords:[116.37,25.90],name:"清 · 福建内陆",pointOnly:true,tone:"qing",color:"#35695d"},
  {place:"zhengPorts",coords:[117.87,24.17],name:"郑军 · 金厦",pointOnly:true,tone:"guard",color:"#934731"},
  {place:"companySouth",coords:[120.32,22.82],name:"荷兰公司 · 大员",pointOnly:true,tone:"dutch",color:"#456385"},
  {place:"companyNorth",coords:[121.96,25.25],name:"荷兰公司 · 北部据点",pointOnly:true,tone:"dutch",color:"#456385"},
  {place:"nativeVillages",coords:[120.71,23.57],name:"各原住民社群",pointOnly:true,tone:"resident",color:"#596d46"},
  {place:"zhengTainan",coords:[120.34,22.83],name:"郑军 · 台南一带",pointOnly:true,tone:"guard",color:"#934731"},
]};
const base={map:"qing-south",segment:1,physical_map:true,initialTerritories:[],contextMap:context,
  mapLayout:"zeelandia",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:zeelandiaId+"-"+id,bounds,start,compactStart}});
const coast=lens("coast",[115.35,22.14,124.83,33.95],[119.5,28.44,1.00],[119.72,28.64,.90]);
const strait=lens("strait",[116.95,21.45,123.13,26.42],[119.85,23.95,1.00],[119.91,24.13,.92]);
const water={...lens("taijiang",[119.91,22.85,120.46,23.28],[120.133,23.039,1.07],[120.14,23.058,1.0]),historicalCoast:true};
const field={...lens("villages",[120.048,22.914,120.434,23.271],[120.225,23.131,1.01],[120.230,23.151,.91]),historicalCoast:true};
const camp={...lens("anping",[120.078,22.937,120.260,23.070],[120.164,23.006,1.02],[120.166,23.025,.97]),historicalCoast:true};

const power=(cue,...places)=>({type:"territory-context",cue,places});
const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const sea=(cue,points,direction,tone,until,traveler="boat")=>({...arrow(cue,points,direction,tone,traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3850});
const card=(cue,state,site)=>({type:"zeelandia-visual",cue,state,place:site,locate:false,panelHeight:146});
const evidence="以城、港、村社标示各方据点 · 范围随旁白变化";
const ancientSea="淡虚线为现代轮廓 · 棕色船线标旧水道方向，旧港为约位";

export function zeelandiaEpisode(){
  return episode(sites,[
    {
      ...base,...coast,phase:"opening",when:"1659—1661年 · 长江败退后",area:"宁波 / 南京 / 金门、厦门",
      heading:"南京没有打下，船队退回金门、厦门",caption:evidence,
      opening:"从上一站宁波带回南京，再沿这支船队的撤回方向南下。",
      sites:["ningbo","nanjing","estuary","xiamen","liaoluo"],
      spoken:[
        say("上一站在宁波回望张煌言。把时间拨回一六五九年，郑成功的船队没能打下南京，只得退出长江，沿海退回金门、厦门。看地图，船队回到福建近海的岛上。","context"),
        say("金门和厦门能泊船、修船，但养着大批兵和家眷，粮食也是个问题。他需要一处能长期驻军、安置家属的基地。曾在荷兰东印度公司任通译的何斌，向他提供台湾的地图和港道消息。郑成功决定渡海。"),
      ],
      actions:[
        power(null,"qingCoast"),
        mark(null,"ningbo","宁波 · 接上一站"),
        mark("郑成功的船队没能打下南京","nanjing","南京 · 清军守住","qing"),
        sea("只得退出长江",["nanjing","estuary"],"向东 → 郑军退出长江","retreat","沿海退回金门"),
        mark("只得退出长江","estuary","长江口 · 出江方向"),
        orient("沿海退回金门","从南京向东南看出江，再把视线向南落到福建近海",[119.10,26.58,1.06]),
        power("金门和厦门能泊船","qingCoast","zhengPorts"),
        mark("沿海退回金门","xiamen","厦门 · 郑军据地","guard"),
        mark("沿海退回金门","liaoluo","金门 · 郑军据地","guard"),
        character("金门和厦门能泊船","xiamen","郑成功","general","从南京败退后在金厦筹粮、备船","曾在荷兰东印度公司"),
        card("一处能长期驻军","base","xiamen"),
        character("任通译的何斌","xiamen","何斌","official","曾为荷兰东印度公司做通译","郑成功决定渡海"),
        card("提供台湾的地图","chart","xiamen"),
      ],sources:[qing,dutch,campaign,chartSource,landing],
    },
    {
      ...base,...strait,phase:"action",when:"1661年 · 渡海之前",area:"金厦 / 大员、赤崁 / 淡水、鸡笼",
      heading:"台湾岛上，有公司城堡，也有各地村社",caption:evidence,
      opening:"先认荷兰东印度公司在哪里设堡，再看周边的村社与居民。",
      sites:["liaoluo","anping","chihkan","tamsui","keelung","xingang"],
      spoken:[
        say("海峡东边，大员是荷兰东印度公司在台湾的贸易要地，就在今天台南安平。公司在外侧沙洲上建热兰遮城，在内海对岸的赤崁还建了一座普罗民遮堡。更北边，淡水和鸡笼也有公司的据点。"),
        say("城堡之外，岛上还有许多原住民村社。台南一带有西拉雅人的新港社、麻豆社等，也有在赤崁街市做买卖、在附近种田的汉人。荷兰公司同不同村社的关系各不一样，图上只标有据可查的地点。"),
      ],
      actions:[
        power(null,"qingCoast","zhengPorts"),
        mark(null,"liaoluo","金门 · 海峡西侧","guard"),
        power("大员是荷兰东印度公司","zhengPorts","companySouth"),
        mark("台南安平","anping","大员 · 热兰遮城","dutch"),
        mark("普罗民遮堡","chihkan","赤崁 · 普罗民遮堡","dutch"),
        power("更北边","zhengPorts","companySouth","companyNorth"),
        mark("淡水和鸡笼","tamsui","淡水 · 公司据点","dutch"),
        mark("淡水和鸡笼","keelung","鸡笼 · 公司据点","dutch"),
        power("原住民村社","companySouth","companyNorth","nativeVillages"),
        mark("新港社、麻豆社","xingang","新港社 · 西拉雅","resident"),
        card("在赤崁街市做买卖","residents","chihkan"),
      ],sources:[company,north,villages,villageSites,settlement,walls],
    },
    {
      ...base,...strait,phase:"action",when:"1661年4月 · 横渡台湾海峡",area:"金门料罗 → 澎湖 → 鹿耳门",
      heading:"从料罗起航，澎湖停了又走",caption:"渡海线按文献标节点 · 折返与再出发分别画出",
      opening:"跟船队从料罗到澎湖。遇风的折返与渡过台湾海峡分开。",
      sites:["liaoluo","penghu","dongji","luermen"],
      spoken:[
        say("一六六一年四月，郑成功让儿子郑经留守金门、厦门，自己率船队从金门料罗湾出发。船向东南到澎湖，先在那里停泊。"),
        say("再出海时，船队到东吉屿一带遇风，只得折返澎湖。隔了几天重新起航，继续向东南，才到达台湾西南岸外的鹿耳门。"),
      ],
      actions:[
        power(null,"zhengPorts","companySouth"),
        mark(null,"liaoluo","料罗湾 · 船队出发","guard"),
        character("让儿子郑经留守","liaoluo","郑经","official","奉命留守金门和厦门","自己率船队"),
        sea("自己率船队",["liaoluo","penghu"],"东南 ↘ 料罗至澎湖","planned","再出海时"),
        mark("船向东南到澎湖","penghu","澎湖 · 中途停泊"),
        card("先在那里停泊","harbor","penghu"),
        sea("到东吉屿一带遇风",["penghu","dongji"],"东南 ↘ 东吉屿一带遇风","planned","只得折返"),
        mark("到东吉屿一带遇风","dongji","东吉屿一带 · 遇风"),
        sea("只得折返澎湖",["dongji","penghu"],"西北 ↖ 遇风折返澎湖","retreat","重新起航"),
        card("只得折返澎湖","wind","dongji"),
        sea("重新起航",["penghu","luermen"],"东南 ↘ 澎湖至鹿耳门","planned"),
        mark("才到达台湾西南岸外的鹿耳门","luermen","鹿耳门 · 古入口约位","guard"),
      ],sources:[campaign,treaty,historicAtlas,atlasReport],
    },
    {
      ...base,...water,phase:"action",when:"1661年4月底 · 进入台江",area:"古鹿耳门 → 台江内海 → 禾寮港",
      heading:"借涨潮穿过浅水道，再到禾寮港上岸",caption:ancientSea,
      opening:"图上同时认出外海、沙洲和内海。现在地图上有些陆地，当年还是水域。",
      sites:["luermen","taijiang","heliao","chihkan","anping"],
      spoken:[
        say("鹿耳门是沙洲之间的一条浅水道，通向古台江内海。地图上现在连成一片的地方，当年不少还是水面。热兰遮城在大员沙洲，大船从鹿耳门进内海，可以绕开城堡正对的入口。"),
        say("四月底，船队等到涨潮，穿过浅水道。按荷方日记和郑方记录合看，鹿耳门附近先有登陆踏勘，当晚大队又到禾寮港上岸扎营。禾寮港在今天台南旧城北侧一带。接下来攻的是内侧的赤崁。"),
      ],
      actions:[
        power(null),
        mark(null,"luermen","鹿耳门 · 古入口约位"),
        mark("通向古台江内海","taijiang","古台江内海 · 航向约位"),
        card("沙洲之间的一条浅水道","bay","luermen"),
        mark("热兰遮城在大员沙洲","anping","大员 · 热兰遮城","dutch"),
        card("船队等到涨潮","tide","luermen"),
        sea("穿过浅水道",["luermen","taijiang"],"入内海 → 古鹿耳门水道","planned","当晚大队"),
        sea("当晚大队又到禾寮港",["taijiang","heliao"],"向东南 ↘ 从内海到禾寮港","planned","接下来攻的是"),
        mark("禾寮港上岸扎营","heliao","禾寮港 · 大队上岸约位","guard"),
        card("禾寮港上岸扎营","landing","heliao"),
        mark("内侧的赤崁","chihkan","赤崁 · 下一步进攻","dutch"),
      ],sources:[campaign,historicAtlas,landing,atlasReport,outwork],
    },
    {
      ...base,...water,phase:"action",when:"1661年5月 · 两座城堡",area:"禾寮港 / 赤崁 / 大员",
      heading:"赤崁先降，对岸的热兰遮城仍在抵抗",caption:ancientSea,
      opening:"区分隔着古内海的两座城堡，先看哪一座易手。",
      sites:["heliao","chihkan","anping"],
      spoken:[
        say("禾寮港上岸后，郑军先逼近赤崁的普罗民遮堡。杨英记，这座堡与外援隔开，城里又缺水，守方先降。图上换色的是赤崁，外侧沙洲的热兰遮城还在荷军手里。"),
        say("荷兰大员长官揆一指挥守城。一些原来住在大员市镇的荷方居民已撤进堡里。最初的攻势没有拿下这座堡，郑军改为长期围困。城里的人要等援船，城外的人也要想办法找粮。"),
      ],
      actions:[
        power(null,"companySouth"),
        mark(null,"heliao","禾寮港 · 郑军登陆","guard"),
        mark(null,"anping","大员 · 热兰遮城","dutch"),
        mark("先逼近赤崁","chihkan","赤崁 · 荷军守堡","dutch"),
        sea("先逼近赤崁",["heliao","chihkan"],"向南 ↓ 禾寮港至赤崁","planned","守方先降","party"),
        mark("守方先降","chihkan","赤崁 · 普罗民遮堡先降","guard"),
        card("图上换色的是赤崁","twoForts","chihkan"),
        character("荷兰大员长官揆一","anping","揆一","official","公司在台湾的大员长官","一些原来住在大员"),
        card("荷方居民已撤进堡里","shelter","anping"),
        card("郑军改为长期围困","siege","anping"),
      ],sources:[campaign,dutch,treaty,outwork],
    },
    {
      ...base,...field,phase:"action",when:"1661年 · 围城中的乡村与粮食",area:"赤崁 / 新港 / 善化 / 麻豆 / 佳里",
      heading:"围城还在继续，军队已经向村社找粮",caption:"村社以今地约位 · 接触、买粮、开垦分别标示",
      opening:"地图往内陆移。逐一找到附近的四个村社，分开看当地人的应对。",
      sites:["chihkan","xingang","shanhua","madou","jiali"],
      spoken:[
        say("从赤崁往内陆看。新港在今天的新市一带，目加溜湾在善化一带。往北还有麻豆和佳里的萧垄。荷方的记录说，新港人起初抵触郑军，后来长老与附近几社的人去见郑成功，表示服从。各村的处境并不一样。"),
        say("围得越久，郑军粮食越紧。随军管粮饷的杨英记，他被派去和何斌清查各乡已经存下的粮，后来还到几处村社买粮。郑成功又派士卒分驻开垦，希望一边守营，一边把军粮种出来。"),
      ],
      actions:[
        power(null),
        mark(null,"chihkan","赤崁 · 郑军在城内","guard"),
        mark("新港在今天的新市","xingang","新港 · 今新市","resident"),
        mark("目加溜湾在善化","shanhua","目加溜湾 · 今善化","resident"),
        mark("往北还有麻豆","madou","麻豆社","resident"),
        mark("佳里的萧垄","jiali","萧垄 · 今佳里","resident"),
        card("后来长老与附近几社的人","elders","xingang"),
        character("随军管粮饷的杨英","chihkan","杨英","official","郑军户官，记查粮和买粮","后来还到几处村社"),
        card("后来还到几处村社买粮","grain","chihkan"),
        card("派士卒分驻开垦","plots","chihkan"),
      ],sources:[campaign,museum,villages,villageSites,settlement],
    },
    {
      ...base,...camp,phase:"action",when:"1661年下半年—1662年初 · 热兰遮城",area:"大员海口 / 热兰遮城 / 乌特勒支堡",
      heading:"援军到过，最后失去了城外高地",caption:"两堡位置按旧址约位 · 不复原炮位",
      opening:"先看荷方补给一度到港，再推近主堡附近的外围炮垒。",
      sites:["anping","outwork"],
      spoken:[
        say("城里并非一直等不到船。荷兰东印度公司从巴达维亚派来的援军，曾在一六六一年下半年把粮食和军火运到大员。援军试着反击，没能解围，后来还载走了一部分平民。"),
        say("到了一六六二年一月，城外的乌特勒支堡被郑军炮火打得难以维持，荷军撤出。外围高地一丢，热兰遮城就更难守。大员评议的人决定派使者议和。"),
      ],
      actions:[
        power(null),
        mark(null,"anping","热兰遮城 · 仍由荷方据守","dutch"),
        card("把粮食和军火运到大员","relief","anping"),
        card("没能解围","reliefFails","anping"),
        mark("城外的乌特勒支堡","outwork","城外高地 · 乌特勒支堡","dutch"),
        card("炮火打得难以维持","outwork","outwork"),
        mark("荷军撤出","outwork","乌特勒支堡 · 荷军撤出","guard"),
        card("决定派使者议和","negotiation","anping"),
      ],sources:[dutch,outwork,treaty],
    },
    {
      ...base,...camp,phase:"aftermath",when:"1662年2月 · 议约与撤离",area:"大员 · 热兰遮城至港口",
      heading:"交堡之后，条约还得安排人怎么离开",caption:"条款图为排版摘述 · 撤离终点在海图外",
      opening:"城堡换色时，同步交代守军、眷属和候船者的安排。",
      sites:["anping"],
      spoken:[
        say("一六六二年二月一日，荷方同郑成功议定条约。揆一交出热兰遮城，公司的堡垒和军用物资依约移交。留下来的守军和民眷则可以带走获准的私人物品，登船撤离。","resolution"),
        say("约里还写了谁要放回去，包括被俘的公司人员、妇女、儿童，以及被奴役的人。等待开船的人可以买到食物，由郑方安排小船搬运人员和财物。后来荷方人员乘船往巴达维亚，也就是今天的雅加达。","memory"),
      ],
      actions:[
        power(null),
        mark(null,"anping","热兰遮城 · 荷方议和","dutch"),
        card("议定条约","treaty","anping"),
        mark("揆一交出热兰遮城","anping","热兰遮城 · 郑军接收","guard"),
        card("依约移交","handover","anping"),
        card("包括被俘的公司人员","peopleLeave","anping"),
        card("安排小船搬运","supplies","anping"),
        card("往巴达维亚","departure","anping"),
      ],sources:[treaty,terms,outwork,dutch],
    },
    {
      ...base,...field,phase:"aftermath",when:"1661年设府至1662年交堡后",area:"赤崁承天府 / 安平 / 台南平原",
      heading:"地有新规矩，人还得接着过日子",caption:"接管与开垦分年发生 · 已知据点用标签标示",
      opening:"回看赤崁先设府、安平后交城。田地的规定与后来影响分开解释。",
      sites:["chihkan","anping","xingang","madou"],
      spoken:[
        say("其实还在围城时，郑成功已在赤崁设承天府，下设天兴、万年两县。开城后，郑军接手安平。原先由公司收租的一些田地转为官田，另有士卒屯垦。"),
        say("杨英留下的规条说，已经有人耕种的田不能随便圈走。但后来的研究也看到，扩垦碰到了村社过去用来打猎的土地。城堡交接之后，附近居民还要面对耕地、租税和生活范围的变化。一六六二年，郑成功病逝，后来由郑经接续。","memory"),
      ],
      actions:[
        power(null,"nativeVillages"),
        mark(null,"chihkan","赤崁 · 郑军","guard"),
        mark("已在赤崁设承天府","chihkan","赤崁 · 承天府","guard"),
        card("下设天兴、万年两县","county","chihkan"),
        power("郑军接手安平","nativeVillages","zhengTainan"),
        mark("郑军接手安平","anping","安平 · 郑军接收","guard"),
        card("一些田地转为官田","land","chihkan"),
        card("不能随便圈走","rule","chihkan"),
        card("过去用来打猎的土地","hunting","xingang"),
        character("后来由郑经接续","anping","郑经","official","郑成功死后接续郑氏政权"),
      ],sources:[campaign,settlement,landUse,qing,terms],
    },
    {
      ...base,...coast,contextMap:null,map:"today",segment:0,phase:"aftermath",when:"今日寻迹 · 台南与余姚",area:"安平 / 赤崁 / 余姚",
      heading:"安平留着墙，条约留着候船的人",caption:"今日地图用于寻迹 · 从台南向北接余姚",
      opening:"在台南辨认两座堡的今址，再从海上转去下一篇的余姚。",
      sites:["anping","chihkan","yuyao"],
      relatedStories:[link("emotion-v4-huang-zongxi","黄宗羲与《明夷待访录》")],
      spoken:[
        say("今天能在安平看到热兰遮堡的旧墙，在赤崁楼一带找普罗民遮堡的遗址。开城条约的荷文翻拍，也保存在博物馆。旧墙让人知道当年守的是哪里，条约留下的是还有谁在等船、谁负责给他们食物。","memory"),
        say("把地图从台南往北拉，回到浙江余姚。战事里留下的不只有城和条约。下一篇看黄宗羲怎样找出一份以为烧掉的稿子，又把它写完。","transition"),
      ],
      actions:[
        mark("在安平看到","anping","安平古堡 · 热兰遮堡遗构"),
        mark("在赤崁楼一带","chihkan","赤崁楼一带 · 普罗民遮遗存"),
        card("荷文翻拍","relic","anping"),
        orient("往北拉","退到东南沿海全景，向北找到浙江余姚",[120.74,27.90,1.01]),
        mark("回到浙江余姚","yuyao","余姚 · 接黄宗羲"),
        focus("黄宗羲怎样找出","yuyao","book","下一篇 · 黄宗羲","《明夷待访录》与火后找回的稿子"),
      ],sources:[walls,treaty,outwork,huang],
    },
  ],{eraLabel:"清初与明郑",shortLabels:true});
}
