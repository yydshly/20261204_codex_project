(() => {
  const id = "northern-song-unification";
  const source = (title, url) => ({title, url});
  const place = (name, lon, lat, owner, note) => ({name, lon, lat, owner, note});
  const polity = (id, name, color, note) => ({id, name, color, note});
  const geometry = window.TERRITORY_NORTHERN_SONG_GEOMETRY;
  const cliopatria = source("Bennett 等 · Cliopatria v0.2.1 年图数据与说明", "https://doi.org/10.1038/s41597-025-04516-9");
  const museum = source("中国国家博物馆 · 辽宋夏金元时期展览", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail7.html");
  const founding = source("《宋史》卷一 · 陈桥兵变与宋朝建立", "https://zh.wikisource.org/wiki/宋史/卷001");
  const campaigns = source("《续资治通鉴长编》卷二十 · 平北汉、攻幽州", "https://zh.wikisource.org/wiki/續資治通鑑長編_(四庫全書本)/卷020");
  const historyAtlas = source("历史地图资料 · 后周与北汉 959 年前后形势", "https://zn.igadc.cn/map/m0505/");
  const jinyangSite = source("山西晋阳古城二号建筑基址研究 · 晋阳城址", "https://www.jgcm.ac.cn/jah/cn/article/pdf/preview/10.12329/20969368.2024.01010.pdf");
  const tribute = source("《续资治通鉴长编》卷十九 · 吴越与清源军纳土", "https://zh.wikisource.org/wiki/續資治通鑑長編/卷019");
  const yanYun = source("《辽史》地理志 · 燕云交割与辽南京", "https://zh.wikisource.org/zh-hant/遼史/卷37");
  const canal = source("《宋史》食货志 · 早期北宋漕运与汴京供给", "https://zh.wikisource.org/zh-hans/宋史/卷175");

  const northernSong = polity("Northern Song", "北宋", "#11786d", "承后周的开封朝廷先后收并荆湖、四川、江南与岭南等地，979年再灭北汉。燕云地区多数州仍由辽掌握。");
  const liao = polity("Liao Dynasty", "辽", "#6856a0", "石敬瑭在936年借契丹援助建后晋，约割燕云诸州。辽据幽州为南京，979年在高梁河击败宋军。");
  const northernHan = polity("Northern Han", "北汉", "#98634c", "北汉以太原盆地为核心，依托辽援与后周、北宋分庭，979年刘继元降宋。");
  const dali = polity("Kingdom of Dali", "大理", "#5c7842", "大理国以今云南西部为政治中心，与宋初收并的诸政权处在不同地域体系中。");
  const beijing = place("辽南京",116.35,39.87,"辽 · 幽州南京",
    "辽在936年订约后陆续接管幽、云等州，随后升幽州为南京。979年守住南京，宋军败退。");
  const datong = place("云州",113.30,40.08,"辽 · 燕云西部据点", "云州在今大同一带，与幽州分别构成燕云西部与东部的主要据点。");
  const kaifengBefore = place("开封",114.35,34.80,"后周都城", "960年陈桥兵变后，宋沿用后周都城和原有的部分官军、州镇及漕运。");
  const kaifeng = place("开封",114.35,34.80,"北宋都城", "开封仍是政治中心。江淮粮赋沿淮水、汴河等水道北运，供养京师与军队。");
  const taiyuanBefore = place("太原（晋阳）",112.48,37.72,"北汉都城", "北汉以今晋源古晋阳为都，倚辽援抗拒后周与宋。点位据古城区定位，色块是概化年图。");
  const taiyuan = place("太原（晋阳）",112.48,37.72,"北宋", "979年五月北汉刘继元降宋。这里标原晋阳的方位，城址与重建后的太原城有别。");

  const before = {
    year:"960", label:"960年 · 后周末年与诸国并立",
    polities:[polity("Later Zhou", "后周", "#829275", kaifengBefore.note),
      polity("Later Shu", "后蜀", "#7561a5", "后蜀都成都，经营四川盆地，965年孟昶向宋投降。"),
      polity("Jingnan", "荆南", "#a98846", "荆南亦称南平，以江陵为中心，963年归宋。"),
      polity("Southern Tang", "南唐", "#8b5965", "南唐治金陵，后周已夺其淮南；975年宋军进金陵，李煜降宋。"),
      polity("Wuyue", "吴越", "#558b86", "吴越以杭州为政治中心，978年钱俶献出州县。"),
      polity("Southern Han", "南汉", "#5c7f9a", "南汉治今广州一带，971年刘鋹降宋。"), northernHan, liao, dali],
    places:[kaifengBefore,taiyuanBefore,beijing,datong,
      place("江陵",112.24,30.34,"荆南都城", "今荆州古城一带，荆南据江陵联络长江中游。"),
      place("金陵",118.80,32.04,"南唐都城", "在今南京。975年李煜出降后，宋在此设升州。"),
      place("杭州",120.16,30.25,"吴越都城", "吴越以杭州为都，江南水网、海岸和港口支撑当地经营。")],
    description:"960年初，后周控制中原与淮南，北汉仍守太原，南方还有后蜀、荆南、南唐、南汉、吴越等。宋在开封取代后周，最初接续其主要辖区。辽已经接管幽、云等燕云重镇。"
  };
  const after = {
    year:"979", contextYear:"980", label:"979年末 · 北宋并北汉，辽仍据燕云多数州",
    spreadPlaceLabels:true,
    polities:[northernSong,liao,dali],
    places:[kaifeng,taiyuan,{ ...beijing, labelSide:"east" },datong,
      { ...place("金陵（升州）",118.80,32.04,"北宋", "南唐迁延至975年降宋，金陵及长江下游诸州县并入宋朝行政体系。"), detailOnly:true, labelSide:"north" },
      place("杭州",120.16,30.25,"北宋", "978年吴越纳土。此后两浙与江南各路成为北宋重要财赋来源。"),
      { ...place("高梁河一带",116.34,39.94,"辽南京城外方位", "979年宋军围辽南京，后在高梁河作战失利。点是今北京西北城区的方位提示。"), detailOnly:true, labelSide:"north" }],
    description:"宋先后收并荆湖、后蜀、南汉、南唐，再接受吴越、清源军纳土。979年五月北汉降宋，宋军随后进攻辽南京，在高梁河失利。幽、云等地未随中原与江南归入宋。色块采用980年年图回看979年末格局。"
  };

  const context = {
    hud:{centre:"北宋 · 开封 / 辽 · 南京（幽州）",trend:"并北汉 · 燕云未复",tone:"unification",extent:"东临海 · 南及岭南 · 西接川陕 · 北邻辽、党项"},
    views:{0:{centre:"后周 · 开封 / 北汉 · 太原",trend:"五代十国并立",tone:"split",extent:"东有吴越 · 南有南唐、南汉 · 西有后蜀 · 北有北汉、辽"}},
    neighbors:[
      {name:"辽",lon:119.38,lat:44.03,note:"契丹辽朝都上京临潢府，幽州南京、云州等燕云据点控制平原与北方山口的多条通道。"},
      {name:"党项（定难军）",lon:108.84,lat:37.99,note:"党项李氏以夏州等地为基础，虽受朝廷册命，仍保有地方军政力量。西夏国号建立在后来的1038年。"},
      {name:"北汉",lon:112.48,lat:37.72,note:"刘氏据太原，与辽结援。北汉是979年最后归并北宋的十国政权。",to:0},
      {name:"大理",lon:100.16,lat:25.69,note:"937年建立的大理与宋并存，保有云南高原上的政治中心。"},
      {name:"高丽",lon:126.55,lat:37.97,note:"高丽以开京为都。979年宋派使通报北征，之后宋辽竞争也影响高丽的外交处境。"},
      {name:"归义军",lon:94.66,lat:40.14,note:"沙州归义军以敦煌为中心，维持河西西端绿洲的地方军政网络。"}
    ],
    tags:["辽", "党项", "北汉"],
    change:"宋在开封接续后周，陆续并入四川、江南和岭南，并于979年取太原灭北汉。幽州、云州等燕云重镇仍由辽控制。",
    causes:"石敬瑭早在936年借契丹兵力建后晋，承诺割让燕云。宋灭北汉后进攻辽南京，在高梁河失利，北面要道仍受辽控制，西北定难军也有地方力量。",
    shift:"中原与南方结束五代十国分立。江淮粮赋更多经漕运供给开封，南方经济分量上升，北宋政治与军事中心仍在北方。",
    sources:[founding,campaigns,yanYun,canal]
  };

  window.TERRITORY_PHASE5_SONG = {
    chapter:{
      id, act:4, era:"五代末至北宋", date:"960—979年", shortTitle:"北宋统一与燕云未复", title:"从开封走向南北归并，燕云多数州仍在辽",
      bounds:[98,18,130,47], maps:[before,after],
      lead:"960年赵匡胤在开封取代后周。在这个都城以北，太原由北汉据守，幽州与云州等重镇已由辽管辖。向南看，江陵、金陵、杭州、广州仍各有政权，四川也有后蜀。到979年末，宋接合了中原与南方主要政权的辖地，燕云仍未收复。",
      cause:"宋继承后周经营的开封朝廷与部分军队，先取荆湖，再并后蜀、南汉和南唐，978年接受吴越与清源军纳土。北汉在辽支持下久守太原，979年刘继元降宋。宋太宗接着向北围攻辽南京，辽军解围并在高梁河击败宋军。燕云诸州在936年后晋借兵时约割，辽随后接管，后周曾取回关南若干州、关，幽、云等重镇一直留在辽手。",
      effect:"南方诸地逐步与开封共享行政和财政体系。江、淮所征粮赋利用淮水与汴河等漕路供给京师和边防，开封作为北方都城因此仰赖南部经济区。宋辽仍隔北方山口和平原对峙，西北党项李氏也保有定难军一带的军政力量；后世宋金局面还须结合女真兴起、辽亡与靖康之变理解。",
      aside:{label:"为什么燕云仍是北边难题",text:"辽南京位于今北京，云州位于今大同。两地分别靠近通往华北平原和河东的要道。宋在河东取胜后未能攻下辽南京，军队仍需在北边长期驻守。南方粮运与北方防守，由此在同一财政体系中紧密相连。",
        href:"water.html#chapter/sui-canal",linkTitle:"沿大运河看南北物资转运"},
      limits:"左图采用 Cliopatria v0.2.1 的960年切片。该库979年切片仍收录统一之前的部分政权，右图取相邻980年切片表现979年末。太原、江陵为据史料标注的城址，位置与概化色块可有偏差。北缘短线摘自源几何，只提示宋辽年图轮廓；燕云诸州的确切沿革须参看史书和历史地图。",
      sources:[founding,campaigns,tribute,yanYun,canal,historyAtlas,jinyangSite,cliopatria,museum],
      related:{title:"陈桥兵变与北宋建立",href:"../index.html#story/chenqiao-song-founding"}
    },
    context,
    visuals:{corePolities:[["Later Zhou","Northern Han","Later Shu","Jingnan","Southern Tang","Wuyue","Southern Han","Liao Dynasty"],["Northern Song","Liao Dynasty"]],
      notes:["宋立国前，后周与北汉及南方诸国仍并立。", "979年末格局取980年源图，燕云重镇仍归辽。"],
      frontiers:[{coordinates:geometry.frontier,label:"宋辽北缘 · 冀中年图段",note:"摘出源年图中冀中附近两政权相接的一段。幽州、云州仍在辽的主要统治范围内。",from:1,to:1,sources:[cliopatria,yanYun]}],
      sources:[cliopatria,historyAtlas]},
    event:{layer:null,changes:[{from:0,to:1,
      points:[{coordinates:[112.48,37.72],label:"太原（晋阳） · 979年北汉降宋",owner:"北宋"},
        {coordinates:[116.34,39.94],label:"高梁河一带 · 宋军失利",owner:"辽南京城外方位",detailOnly:true}],
      note:"并入宋的区域沿江南和岭南展开，太原是北汉终点。高梁河一带标示宋军攻辽失利的方位；燕云多数州仍归辽。",
      sources:[campaigns,tribute,yanYun]}]},
    areas:{"0-1":geometry.gain}
  };
})();
