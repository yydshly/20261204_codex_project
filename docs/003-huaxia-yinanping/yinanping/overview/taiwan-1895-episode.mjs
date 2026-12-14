import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const taiwan1895Id="emotion-ed-taiwan-1895";
export const taiwan1895Title="吴汤兴与徐骧：台湾乡勇的退守";

const treaty=["中研院台湾史研究所 · 《马关条约》与台湾交割","https://archives.ith.sinica.edu.tw/collections_con.php?no=166"];
const handover=["国立台湾博物馆 · 台湾授受条约文书草本","https://collections.culture.tw/ntm_collectionsweb/Collection?GID=MQM4MSMCMD"];
const campaign=["中研院台湾史研究所 · 乙未之役档案：武力进击","https://archives.ith.sinica.edu.tw/collections_con.php?no=167"];
const coast=["国立台湾历史博物馆 · 古地图中的登陆、基隆与台北","https://taiwanoverseas.nmth.gov.tw/archives/2edb6fa5-9974-4d87-9af0-980385388b8a"];
const republic=["国史馆台湾文献馆 · 台湾民主国公告","https://www.th.gov.tw/Epaper_Content/236/5356/"];
const hakka=["客家委员会 · 乙未战事中的地方乡勇","https://www.hakka.gov.tw/chhakka/app/data/view?id=308&module=fiveCommemoration&serno=74edf568-2d72-4036-a353-e8f22b10e68b"];
const chronicle=["连横《台湾通史》卷三十六 · 吴、徐、姜、林列传","https://zh.wikisource.org/wiki/臺灣通史/卷36#吳、徐、姜、林列傳"];
const hsinchu=["台湾文化资产网 · 新竹火车站沿革中的新竹入城日期","https://tcmb.culture.tw/zh-tw/detail?id=19980623000001&indexCode=BOCH_CountryCulture_11"];
const temple=["客家文化资产数位网 · 铜锣天后宫","https://hch.hakka.gov.tw/reportdetail.asp?ArID=1267&MenuID=1&SubID=3&pageNums=1"];
const supplies=["客家文化资产数位网 · 西山与西山尾之役","https://hch.hakka.gov.tw/reportdetail.asp?ArID=1515&MenuID=6&SubID=24&pageNums=1"];
const bagua=["彰化县政府 · 乙未保台和平纪念公园","https://tourism.chcg.gov.tw/AttractionsContent.aspx?chk=4b8098ec-afe5-41e2-a13a-556d753118a3&id=139&l=TW"];
const baguaCollection=["国立台湾历史博物馆 · 八卦山战事藏品及说明","https://collections.nmth.gov.tw/CollectionContent.aspx?a=132&rno=2019.015.0125"];
const xuMemorial=["苗栗县政府 · 徐骧生平与曾文溪说","https://www.miaoli.gov.tw/News_Content2.aspx?n=285&s=744405"];
const xuAccounts=["苗栗地方文史资料 · 徐骧、南线战事与各书记载","https://webws.miaoli.gov.tw/Download.ashx?n=5b6Q6amk54OI5aOr6IiH5LmZ5pyq5oiw5b256ZmE54WnLTE257SaLnBkZg%3D%3D&u=LzAwMS9VcGxvYWQvNDU1L3JlbGZpbGUvMTA0NzUvODQzNzE2LzUyN2FlMzhjLTlmNmItNDk0My1hYmJiLWNhZmNmNjcyNjRiYy5wZGY%3D#page=28"];
const memorial=["彰化县政府 · 八卦山公祭与吴汤兴后人","https://www.chcg.gov.tw/ch2/print_all.aspx?bull_id=279150"];
const poem=["丘逢甲《春愁》·《岭云海日楼诗钞》","https://zh.wikisource.org/wiki/春愁_(丘逢甲)"];
const archive=["台湾大学图书馆 · 雾峰林家文物与栎社诗稿","https://www.lib.ntu.edu.tw/node/404"];
const next=["江苏省档案馆 · 大生纱厂创办初期档案","https://dajs.gov.cn/art/2021/10/8/art_123_9651.html"];

const places={
  dadong:place("大东沟外海 · 接黄海海战",[124.011,39.746],treaty,"沿用邓世昌篇末，灰线表示镜头转场。","left"),
  changhua:place("彰化 · 接上一站",[120.558,24.078],bagua,"沿用邓世昌篇末的彰化定位。","left"),
  shimonoseki:place("马关 · 今下关",[130.942,33.958],treaty,"条约于春帆楼签署。","right"),
  taiwan:place("台湾岛",[121.06,23.62],treaty,"条约所涉台湾本岛与附属岛屿。","right"),
  penghu:place("澎湖群岛",[119.565,23.56],treaty,"条约另列的澎湖群岛，以澎湖中部定位。","left"),
  lushun:place("旅顺口 · 近卫师团从此南下",[121.255,38.794],campaign,"以旅顺口表示离开辽东的方向。","left"),
  seaNorth:place("台湾东北外海 · 航向示意",[122.48,27.25],campaign,"仅供转向，未指明船队所经航线。","right"),
  landing:place("澳底湾 · 三貂角一带",[121.918,25.016],campaign,"今新北贡寮三貂角附近，图示登陆区域。","right"),
  ruifang:place("瑞芳 · 北进经过一带",[121.805,25.108],coast,"澳底至基隆陆路按已知地点示意。","below"),
  keelung:place("基隆 · 港口",[121.742,25.133],coast,"基隆城港一带，6月3日易手。","above"),
  handover:place("基隆外海 · 办理交割",[121.86,25.219],handover,"6月2日在基隆外海办理交接，具体船位未详。","above"),
  taipei:place("台北 · 6月7日日军进入",[121.513,25.045],coast,"以清末台北府城一带定位。","left"),
  longtan:place("桃园龙潭 · 胡嘉猷部活动区",[121.217,24.864],hakka,"图示龙潭一带的地方抵抗。","right"),
  hukou:place("大湖口一带 · 新竹北面",[121.050,24.901],chronicle,"《台湾通史》提到大湖口，取今老湖口一带作地望参照。","above"),
  hsinchu:place("新竹 · 6月22日城池易手",[120.970,24.805],hsinchu,"标旧城一带；周边继续抵抗。","left"),
  beipu:place("北埔 · 姜绍祖募乡勇",[121.057,24.700],hakka,"今新竹县北埔一带。","right"),
  toufen:place("头份 · 徐骧家乡",[120.908,24.688],xuMemorial,"今苗栗县头份一带。","left"),
  tongluo:place("铜锣湾 · 吴汤兴募人",[120.787,24.486],temple,"今苗栗铜锣，天后宫留有当地记忆。","left"),
  xishan:place("西山尾 · 乡勇退守",[120.794,24.552],supplies,"后龙溪畔西山尾取区域约位。","above"),
  gongguan:place("公馆 · 赖襄臣来助",[120.824,24.500],supplies,"以公馆地区定位，村民赴西山尾的确切走法未详。","right"),
  stonewall:place("石围墙 · 陈捷顺来助",[120.824,24.464],supplies,"取公馆石墙一带为区域参照。","below"),
  dadu:place("大肚溪 · 彰化以北",[120.562,24.131],baguaCollection,"示意日军从大肚溪北侧向彰化推进。","right"),
  bagua:place("彰化八卦山 · 吴汤兴战死一带",[120.554,24.075],bagua,"用八卦山一带定位，战死地点不细标到哪一处。","left"),
  yunlin:place("云林 · 南线抵抗区域",[120.466,23.745],xuAccounts,"徐部继续南下及作战的区域提示，不连成精确路线。","above"),
  dounan:place("他里雾 · 今斗南",[120.482,23.678],chronicle,"《台湾通史》所述徐骧最后交战地点。","right"),
  zengwen:place("曾文溪 · 另一种记载",[120.229,23.158],xuMemorial,"曾文溪流域约位，不指具体渡口或战死点。","left"),
  budai:place("布袋 · 第四旅团登陆",[120.165,23.380],campaign,"以今嘉义布袋港定位登陆区域。","left"),
  fangliao:place("枋寮 · 第二师团登陆",[120.590,22.360],campaign,"以今屏东枋寮海岸定位登陆区域。","right"),
  tainan:place("台南府城 · 10月21日易手",[120.202,22.996],campaign,"以旧府城一带标识日军进城。","left"),
  guangdong:place("广东 · 丘逢甲离台后的去向",[116.087,24.426],poem,"地图只表示渡海后在广东一侧，诗作写于何处不定点。","left"),
  wufeng:place("雾峰 · 林家留下的诗稿",[120.696,24.064],archive,"以今台中雾峰林家所在地定位档案来源。","right"),
  nantong:place("通州 · 今江苏南通",[120.857,32.016],next,"标筹办大生纱厂所涉南通地区。","right"),
};
const art={src:"assets/tour/portraits/qing-yiwei.svg",cellSize:96,columns:4,
  roles:["wu","xu","xiangyong","local"],caption:"人物为角色示意"};
const base={map:"taiwan-before",segment:0,mapLayout:"taiwan-1895",prioritizeCityLabels:true,characterArt:art};
const war={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"taiwan-1895-"+id,bounds,start,compactStart}});
const east=lens("east",[113.8,20.25,134,42.35],[122.65,31.65,1],[122.4,31.05,.9]);
const north=lens("north",[120.96,24.53,122.21,25.46],[121.57,25.11,1],[121.59,25.06,.89]);
const west=lens("west",[120.38,24.24,121.6,25.26],[121.05,24.81,1],[121.08,24.77,.88]);
const central=lens("central",[120.48,24.22,121.21,24.92],[120.86,24.56,1],[120.86,24.53,.9]);
const battle=lens("battle",[120.24,23.60,121.03,24.71],[120.62,24.16,1],[120.64,24.08,.89]);
const south=lens("south",[119.61,22.11,121.05,24.3],[120.40,23.22,1],[120.4,23.18,.91]);
const accounts=lens("accounts",[119.61,22.35,121.05,24.5],[120.4,23.48,1],[120.4,23.71,.91]);
const strait=lens("strait",[114.9,21,123.5,26.5],[119.5,23.8,1],[119.5,23.6,.87]);
const closing=lens("closing",[116.1,22.1,124.55,33.75],[120.3,27.7,1],[120.4,27.5,.87]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const travel=(cue,path,direction,tone,until,traveler="column")=>({
  ...arrow(cue,path,direction,tone,traveler,until),water:traveler==="boat",compact:true,priorityLabel:true,
  directionOverall:true,travelMs:3850,travelerCount:1,
});
const card=(cue,state,place,material)=>({type:"taiwan-1895-visual",cue,state,place,locate:false,panelHeight:157,
  ...(material&&{material}),
});

export function taiwan1895Episode(quote){
  return episode(places,[
    {
      ...base,...east,phase:"opening",when:"1894年秋—1895年4月 · 从黄海到台湾海峡",area:"黄海 / 马关 / 台湾与澎湖",
      heading:"黄海一战之后，条约把台湾和澎湖划了出去",
      caption:"1894年例底图 · 灰线为导览转场 · 标出条约涉及的岛屿",
      opening:"北边是上一站的黄海，南边是台湾和澎湖。跟着海岸线往南看。",
      sites:["dadong","shimonoseki","taiwan","penghu"],
      spoken:[
        say("邓世昌留在了黄海。往南看，台湾岛在福建外海，澎湖群岛就在两岸之间。甲午战败之后，台湾和澎湖的归属写进了和约。","context"),
        say("一八九五年四月十七日，清廷和日本在马关签约。条约规定，台湾及其附属岛屿和澎湖割让给日本。条约签了，各地还没有交到日军手里。"),
      ],
      actions:[
        pin(null,"dadong","黄海 · 大东沟"),
        travel("往南看",["dadong","changhua"],"沿海向南 · 黄海转到台湾","taiwan-shift","甲午战败之后","direction"),
        pin("台湾岛在福建外海","taiwan","台湾岛","qing"),
        pin("澎湖群岛","penghu","澎湖群岛","qing"),
        pin("在马关签约","shimonoseki","日本马关 · 4月17日签约"),
        card("条约规定","treaty","taiwan"),
      ],sources:[treaty,handover],
    },
    {
      ...war,...east,phase:"action",when:"1895年5月25—29日 · 交割前",area:"台北 / 旅顺 / 澳底湾",
      heading:"台北官绅试图自保，近卫师团从旅顺驶来",
      caption:"城镇按当幕叙述标示 · 海路为航向示意",
      opening:"五月二十五日看台北，五月二十九日跟船到台湾东北角。",
      sites:["taipei","lushun","landing"],
      spoken:[
        say("五月二十五日，台湾的官绅在台北成立台湾民主国，推唐景崧主持。他们想挡住接收，各地也开始招人筹饷。"),
        say("与此同时，日军近卫师团由旅顺南下。五月二十九日，船队在台湾东北角的澳底湾一带登陆。地图这条海线只交代船队从哪里来。"),
      ],
      actions:[
        pin("在台北成立","taipei","台北 · 台湾民主国成立","local"),
        character("推唐景崧主持","taipei","唐景崧","local","主持台湾民主国","由旅顺南下"),
        pin("由旅顺南下","lushun","旅顺 · 近卫师团启程","japan"),
        travel("由旅顺南下",["lushun","seaNorth","landing"],"海路南下 · 旅顺 → 澳底湾","taiwan-japan",null,"boat"),
        pin("澳底湾一带登陆","landing","澳底湾 · 5月29日登陆","japan"),
      ],sources:[republic,hakka,campaign],
    },
    {
      ...war,...north,phase:"action",when:"1895年5月底—6月7日 · 台湾北部",area:"澳底湾 / 瑞芳 / 基隆 / 台北",
      heading:"海上办理交割，陆上的队伍已向基隆和台北推进",
      caption:"基隆外海交割为区域定位 · 沿线只示已知地点及推进方向",
      opening:"从东北海岸到港口，再沿基隆河一带走向台北。",
      sites:["landing","keelung","handover","taipei"],
      spoken:[
        say("从澳底上岸后，日军经瑞芳向基隆推进。六月二日，清方代表李经方和日方代表桦山资纪在基隆外海办理交割。此时陆地上仍在打仗。"),
        say("六月三日，基隆易手。唐景崧在六月初离台，六月七日，日军进入台北。此后他们还要南下，台北以南的乡勇还在抵抗。"),
      ],
      actions:[
        pin(null,"landing","澳底湾 · 登陆处","japan"),
        pin("经瑞芳","ruifang","瑞芳 · 推进经过"),
        travel("向基隆推进",["landing","ruifang","keelung"],"沿台湾东北部 · 澳底湾 → 基隆","taiwan-japan","六月二日"),
        pin("在基隆外海办理交割","handover","基隆外海 · 6月2日交割"),
        card("在基隆外海办理交割","handover","handover"),
        pin("基隆易手","keelung","基隆 · 6月3日易手","japan"),
        travel("日军进入台北",["keelung","taipei"],"西南向 · 基隆 → 台北","taiwan-japan"),
        pin("日军进入台北","taipei","台北 · 6月7日易手","japan"),
      ],sources:[treaty,handover,coast,campaign,hakka],
    },
    {
      ...war,...west,phase:"action",when:"1895年6—7月 · 桃园、新竹与苗栗",area:"铜锣湾 / 头份 / 北埔 / 新竹",
      heading:"北部易手后，铜锣湾和头份的乡勇还在打",
      caption:"人物以家乡或已知战区定位 · 募兵点与交战点分开",
      opening:"先认识从乡里出发的人，再看桃园到新竹一线。",
      sites:["tongluo","toufen","beipu","longtan","hukou","hsinchu"],
      spoken:[
        say("吴汤兴是苗栗铜锣湾的秀才。丘逢甲举荐他领乡勇，他借着乡里的人脉招集人手。徐骧也是秀才，家在头份。他在本乡召人，所部有一支叫田赋军。两人都想拦住向南来的日军。"),
        say("姜绍祖在北埔募人，桃园龙潭还有胡嘉猷。这些队伍有各自的乡里和带队人。六月二十二日，日军进新竹城。吴汤兴、徐骧等仍在新竹一带与日军交战，姜绍祖在随后战事中遇难。"),
      ],
      actions:[
        pin("苗栗铜锣湾","tongluo","铜锣湾 · 吴汤兴募人","local"),
        character("吴汤兴是","tongluo","吴汤兴","wu","铜锣湾生员 · 招集乡勇","两人都想"),
        pin("家在头份","toufen","头份 · 徐骧募人","local"),
        character("徐骧也是秀才","toufen","徐骧","xu","头份生员 · 所部有田赋军","两人都想"),
        card("两人都想拦住","recruit","hsinchu"),
        pin("在北埔募人","beipu","北埔 · 姜绍祖募人","local"),
        character("姜绍祖在北埔","beipu","姜绍祖","xiangyong","北埔乡勇带队人","六月二十二日"),
        pin("桃园龙潭还有","longtan","龙潭 · 胡嘉猷乡勇","local"),
        character("还有胡嘉猷","longtan","胡嘉猷","xiangyong","带队在桃园龙潭抵抗","六月二十二日"),
        travel("六月二十二日",["hukou","hsinchu"],"沿桃竹一带南推 · 新竹城易手","taiwan-japan","吴汤兴、徐骧等"),
        pin("日军进新竹城","hsinchu","新竹城 · 6月22日易手","japan"),
        card("姜绍祖在随后战事中遇难","jiang","hsinchu"),
      ],sources:[hakka,chronicle,hsinchu,temple,xuMemorial],
    },
    {
      ...war,...central,phase:"action",when:"1895年8月 · 苗栗后龙溪一带",area:"头份 / 西山尾 / 公馆 / 石围墙",
      heading:"乡勇退到西山尾，附近乡民把水粮送来",
      caption:"撤退、水粮两种线分开 · 西山尾取后龙溪畔区域约位",
      opening:"战线推过头份，接下来留下记录的是两批送来水粮的人。",
      sites:["toufen","xishan","gongguan","stonewall"],
      spoken:[
        say("八月，头份一带阵地失守。吴汤兴和徐骧等带着乡勇往南撤，到苗栗后龙溪边的西山尾会合。队伍守在这里，也需要有人从附近送吃的和水。"),
        say("公馆的赖襄臣、石围墙的陈捷顺等人带了水粮来。记载留下了他们的名字，没有逐人记谁送了多少。西山尾后来也没有守住，队伍再向南退。"),
      ],
      actions:[
        pin("头份一带阵地失守","toufen","头份一带 · 阵地失守","japan"),
        travel("带着乡勇往南撤",["toufen","xishan"],"乡勇向南退 · 头份 → 西山尾","taiwan-local","公馆的赖襄臣","party"),
        pin("西山尾会合","xishan","西山尾 · 后龙溪畔会合","local"),
        {...character("西山尾会合","xishan","吴汤兴","wu","与乡勇在西山尾会合","公馆的赖襄臣"),slot:"wu"},
        {...character("西山尾会合","xishan","徐骧","xu","与乡勇在西山尾会合","公馆的赖襄臣"),slot:"xu"},
        pin("公馆的赖襄臣","gongguan","公馆 · 赖襄臣","supply"),
        character("公馆的赖襄臣","gongguan","赖襄臣","local","和附近乡民带水粮来","记载留下了"),
        pin("石围墙的陈捷顺","stonewall","石围墙 · 陈捷顺","supply"),
        character("石围墙的陈捷顺","stonewall","陈捷顺","local","和附近乡民带水粮来","记载留下了"),
        travel("带了水粮来",["gongguan","xishan"],"送水粮 · 公馆 → 西山尾","taiwan-supply",null,"party"),
        travel("带了水粮来",["stonewall","xishan"],"送水粮 · 石围墙 → 西山尾","taiwan-supply",null,"party"),
        card("记载留下了","supplies","xishan"),
        pin("西山尾后来也没有守住","xishan","西山尾 · 乡勇再向南退","reference"),
      ],sources:[supplies,hakka,chronicle],
    },
    {
      ...war,...battle,phase:"resolution",when:"1895年8月27—28日 · 彰化与八卦山",area:"大肚溪 / 彰化八卦山 / 云林",
      heading:"吴汤兴留在彰化，徐骧随队继续南下",
      caption:"渡溪画方向 · 战死位置只标八卦山一带",
      opening:"八卦山在彰化城东。北面来路越过大肚溪，南面通往云林。",
      sites:["dadu","bagua","yunlin"],
      spoken:[
        say("八月底，日军越过大肚溪，逼近彰化。八卦山紧邻彰化城东侧。吴汤兴和各路乡勇守在这一带，日军夺下八卦山后进入彰化。吴汤兴在这场战斗中战死。","resolution"),
        say("乡勇有人伤亡，有人跟着队伍往南撤。记下名字的只是其中一部分。徐骧还在，他带人继续往云林一带作战。两人的经历到这里分开。"),
      ],
      actions:[
        pin("越过大肚溪","dadu","大肚溪 · 彰化北面","japan"),
        travel("越过大肚溪",["dadu","bagua"],"日军渡大肚溪 · 逼近彰化","taiwan-japan","吴汤兴和各路"),
        pin("彰化城东侧","bagua","彰化城东 · 八卦山","local"),
        character("吴汤兴和各路","bagua","吴汤兴","wu","在彰化一带抵抗","日军夺下"),
        pin("日军夺下八卦山","bagua","八卦山 · 8月28日失守","japan"),
        card("吴汤兴在这场战斗中战死","bagua","bagua"),
        travel("往云林一带作战",["bagua","yunlin"],"乡勇向南 · 彰化至云林一带","taiwan-local",null,"party"),
        pin("往云林一带作战","yunlin","云林 · 徐部南线活动区域","local"),
        character("他带人继续","yunlin","徐骧","xu","继续与乡勇在南线作战"),
      ],sources:[bagua,baguaCollection,hakka,chronicle,xuAccounts],
    },
    {
      ...war,...accounts,phase:"aftermath",when:"1895年秋 · 云林与曾文溪",area:"云林 / 他里雾 / 曾文溪",
      heading:"徐骧没有回乡，最后在哪里遇难有不同说法",
      caption:"两处各标一说 · 无从确定最后一段行走路线",
      opening:"看见的两个标记代表两种记载，不表示同一个人先后经过两处。",
      sites:["yunlin","dounan","zengwen"],
      spoken:[
        say("退到南边的乡勇仍靠乡间供给。《台湾通史》记载，有村民蒸饭送给队伍。它也写到徐骧退到他里雾，也就是今天的斗南，在那里中弹遇难。"),
        say("另一种地方记载说，他后来在曾文溪一带遇难。两种说法指向不同地方。能确定的是，徐骧在南线作战中没有回来。随他南下的乡勇，史料也没有留下每个人的去向。","memory"),
      ],
      actions:[
        pin(null,"yunlin","云林 · 徐部活动区域","local"),
        card("有村民蒸饭","rice","yunlin"),
        pin("今天的斗南","dounan","他里雾 · 通史所记","disputed"),
        card("在那里中弹遇难","dounan","dounan"),
        pin("在曾文溪一带遇难","zengwen","曾文溪 · 地方另说","disputed"),
        card("两种说法指向不同地方","accounts","zengwen"),
      ],sources:[chronicle,xuMemorial,xuAccounts],
    },
    {
      ...war,...south,phase:"aftermath",when:"1895年10月 · 台南府城",area:"布袋 / 枋寮 / 府城",
      heading:"十月日军三路会合，府城居民也要作出选择",
      caption:"登陆、北路与入城分别标示 · 进军画法为路线示意",
      opening:"府城在西南岸，北有布袋，南有枋寮。十月多了两支从海上来的队伍。",
      sites:["yunlin","budai","fangliao","tainan"],
      spoken:[
        say("到了十月，北来的日军继续往南，另外两支部队从布袋、枋寮登陆，向台南会合。有的乡勇继续打，也有人撤散。"),
        say("十月二十日夜里，台南士绅代表和牧师巴克礼出城与日军交涉。次日清晨，日军进了台南。地方的抵抗还有后续，岛上各地并不是同一天停战。","memory"),
      ],
      actions:[
        pin(null,"tainan","台南府城"),
        travel("北来的日军继续往南",["yunlin","tainan"],"北路南下 · 进逼台南","taiwan-japan","向台南会合"),
        pin("从布袋","budai","布袋 · 日军登陆","japan"),
        pin("枋寮登陆","fangliao","枋寮 · 日军登陆","japan"),
        travel("向台南会合",["budai","tainan"],"布袋南下 · 指向台南","taiwan-japan",null),
        travel("向台南会合",["fangliao","tainan"],"枋寮北上 · 指向台南","taiwan-japan",null),
        character("牧师巴克礼","tainan","巴克礼","local","与士绅代表出城交涉","次日清晨"),
        card("出城与日军交涉","tainan","tainan"),
        pin("日军进了台南","tainan","台南府城 · 10月21日易手","japan"),
      ],sources:[campaign,hakka,chronicle],
    },
    {
      ...base,...strait,map:"taiwan",phase:"aftermath",when:"1896年以后 · 海峡两岸的记忆",area:"广东 / 彰化八卦山 / 雾峰",
      heading:"战事之后，隔海写诗的人和留下纪念的人",
      caption:"1900年例底图表示战后格局 · 不还原1895年每日占领范围",
      opening:"从战线回到海峡两岸，沿着《春愁》、诗稿和公祭追寻留下的记忆。",
      sites:["guangdong","bagua","wufeng"],
      quote,
      spoken:[
        say("后来有人隔海写诗。曾经招集乡勇的丘逢甲已经到了广东。次年春天，他在《春愁》里又写到割台的那一天。","memory"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("这两句是诗人写下的感受。岛上的诗人也把作品留在稿本里。雾峰林家的栎社诗稿后来进了图书馆。八卦山建起纪念设施，吴汤兴的曾孙也来这里参加过公祭。","memory"),
      ],
      actions:[
        pin("已经到了广东","guangdong","广东 · 丘逢甲离台后的去向"),
        character("丘逢甲已经","guangdong","丘逢甲","local","离台后写下《春愁》","次年春天"),
        card("次年春天","poem","guangdong"),
        ...(quote?[original(quote,"这两句是")]:[]),
        pin("雾峰林家的栎社诗稿","wufeng","雾峰 · 栎社诗稿"),
        card("后来进了图书馆","archive","wufeng"),
        pin("八卦山建起纪念设施","bagua","彰化 · 八卦山纪念地"),
        card("参加过公祭","memorial","bagua","taiwan-baguashan-museum"),
      ],sources:[poem,archive,memorial,bagua],
    },
    {
      ...base,...closing,phase:"aftermath",when:"回到1895年 · 从台湾转到长江口",area:"彰化 / 台湾海峡 / 江苏南通",
      heading:"在彰化留下名字，沿海向北走到南通",
      caption:"灰线表示下一站的导览方向 · 回到1895年",
      opening:"从彰化把地图拉远。下一站在长江入海口北边。",
      sites:["bagua","nantong"],
      spoken:[
        say("回看这一路，从铜锣和头份募人，到西山尾的水粮，再到彰化和南线。吴汤兴、徐骧没有回乡，跟着他们的人，许多没留下姓名。留下记录的，还有来送水粮的乡民。","memory"),
        say("现在回到一八九五年，沿海往北。那一年，长江口北侧的通州，今天的南通，有人在筹办一座纱厂。下一篇去看张謇想用纱厂做什么。","transition"),
      ],
      actions:[
        pin(null,"bagua","彰化 · 接乙未战事"),
        travel("沿海往北",["bagua","nantong"],"沿海北移 · 台湾 → 南通","taiwan-shift",null,"direction"),
        pin("今天的南通","nantong","通州 · 接张謇篇"),
      ],relatedStories:[link("emotion-sent-zhang-jian","张謇想用开厂挣来的钱")],sources:[supplies,memorial,next],
    },
  ],{eraLabel:"晚清 · 1895年台湾战事",shortLabels:true});
}
