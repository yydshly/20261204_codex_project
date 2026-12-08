window.makePreQinMap = (svg, onSelect, placeCallout) => {
  const ns = "http://www.w3.org/2000/svg";
  const { chapters, topics, regions, states } = window.PRE_QIN;
  const basemap = window.GEO_BASE;
  const selectedLabels = {
    "zhou-xuan":"宝鸡虢川司", guiling:"桂陵地望", yique:"洛阳伊阙", "chu-shouchun":"楚都寿春",
    dadianzi:"敖汉大甸子", haimenkou:"剑川海门口", xiaoheishigou:"宁城小黑石沟", shizhaishan:"晋宁石寨山",
    "guan-zhong":"齐都临淄", "guo-conquest":"虢国墓地", huangchi:"黄池参照",
    "qin-stone-drums":"陈仓石鼓发现区", chuci:"汨罗参照", "fan-ju":"秦都咸阳",
    yuanmou: "元谋", nihewan: "小长梁", lantian: "公王岭", zhoukoudian: "周口店", dingcun: "丁村", "upper-cave": "山顶洞",
    lingjing: "灵井", xianrendong: "仙人洞", xinglongwa: "兴隆洼", majiayao: "马家窑",
    shangshan: "上山", jiahu: "贾湖", peiligang: "裴李岗", hemudu: "河姆渡", banpo: "半坡",
    shuanghuaishu: "双槐树", guchengzhai: "古城寨", huanbei: "洹北商城", "qi-founding": "临淄参照",
    "qiuwei-land": "周原", "zichan-law": "郑都新郑", "jinyang-battle": "晋阳",
    dawenkou: "大汶口", niuheliang: "牛河梁", liangzhu: "良渚古城", lingjiatan: "凌家滩",
    dadiwan: "大地湾", daxi: "巫山大溪", qujialing: "屈家岭", qijia: "齐家坪",
    jingtoushan: "井头山", tanshishan: "昙石山", shixia: "石峡", "zhou-east-campaign": "殷商故地",
    "yihou-gui": "丹徒烟墩山", "wei-reforms": "安邑", hexifort: "黄河西岸",
    "qin-retakes-hexi": "河西", "hangu-coalition": "秦函谷关", "qin-chu-alignment": "楚郢",
    "xiao-battle": "崤山", "wuqi-chu": "楚郢", zhuangzi: "宋蒙地望", mengzi: "大梁",
    baoshan: "包山", mashan: "马山", xunzi: "兰陵", hanfei: "咸阳",
    yingang: "东江银岗", "jieyang-zhongxia": "揭阳中厦", guogailing: "右江锅盖岭",
    "zhao-yunzhong": "云中", "yan-liaoxi": "辽西", "qin-yiqu": "陇东义渠", aluchaideng: "阿鲁柴登",
    "zhou-zhao-south": "汉水一带", "yue-after-wu": "会稽", "ba-local-society": "涪陵小田溪", "handan-relief": "邯郸",
    longshan: "城子崖", shijiahe: "石家河", taosi: "陶寺", shimao: "石峁", yu: "治水传说", baodun: "宝墩",
    erlitou: "二里头", "bronze-erlitou": "二里头铸铜", yanshi: "偃师商城", zhengzhou: "郑州商城",
    panlong: "盘龙城", shells: "郑州商城海贝", wucheng: "吴城", yinxu: "殷墟", oracle: "殷墟甲骨", fuhao: "妇好墓",
    sanxingdui: "三星堆", jinsha: "金沙", dayangzhou: "大洋洲", "zhouyuan-shang": "周原", muye: "牧野", chengzhou: "成周",
    yan: "琉璃河", lu: "曲阜", "jin-west": "晋侯墓地", "bronze-zhou": "周原铭文", gonghe: "丰镐",
    "western-end": "关中", "east-move": "洛邑", "chu-west": "万福垴", yejiashan: "叶家山", "zhou-zheng": "繻葛", "qi-hegemon": "葵丘", chengpu: "城濮", "qin-yong": "雍城", "qin-mu": "雍城",
    "chu-zhuang": "邲", "tax-lu": "鲁国初税亩", "song-peace": "宋国弭兵", confucius: "曲阜", "wu-chu": "楚都郢",
    "wu-yue": "吴地", "jin-split": "三家分晋", zeng: "曾侯乙墓", iron: "辉县", mozi: "鲁宋之间",
    "tian-qi": "临淄", "han-zheng": "新郑", "yan-xiadu": "燕下都", "zhao-clothing": "邯郸", zhongshan: "中山",
    "shang-yang": "栎阳", xianyang: "咸阳", maling: "马陵", money: "中原货币", bashu: "巴蜀",
    guodian: "郭店", jixia: "稷下学宫", ejun: "鄂", qingchuan: "青川", "yan-qi": "临淄", ying: "郢", changping: "长平", dujiangyan: "都江堰",
    "zhou-end": "洛阳", zhengguo: "郑国渠", "fall-han": "新郑", "fall-zhao": "邯郸", "fall-wei": "大梁",
    "fall-chu": "寿春", "fall-yan": "辽东", "fall-qi": "临淄"
  };
  const riverNames = new Set(["Huang", "Yangtze", "Chang Jiang", "Jinsha", "Han", "Wei", "Fen", "Huai", "Liao", "Min",
    "Xi", "Xun", "Hongshui", "You", "Yu", "Dong", "Rong"]);
  const rivers = basemap?.rivers.filter(({name,rank}) => riverNames.has(name) || rank <= 3) ?? [];
  const geoLabels = [
    ["黄河", 105.4, 36.8], ["黄河", 116.44, 36.1], ["长江", 115.25, 29.35],
    ["渭河", 109.16, 33.97], ["汉水", 110.58, 32.5], ["淮河", 117.83, 32.85],
    ["渤海", 120.25, 39.05, true], ["黄海", 123.53, 35.05, true], ["东海", 123.05, 27.85, true],
    ["西江", 111.47, 23.29], ["南海", 115.25, 21.75, true]
  ];
  const modernShapes = window.TERRITORY_MODERN_REFERENCE ?? [];
  const modernPath = modernShapes.map(({coordinates,closed}) => path(coordinates, ([lon,lat]) => [lon,-lat],4) + (closed ? "Z" : "")).join("");
  const modernCities = [["北京",116.41,39.9],["西安",108.94,34.34],["郑州",113.62,34.75],
    ["成都",104.07,30.66],["武汉",114.30,30.60],["南京",118.79,32.06],["杭州",120.16,30.27]];
  const historicalColors = {Qin:"#9d503b","Qin Dynasty":"#9d503b",Jin:"#68588f",Zhao:"#4c7489",
    Yan:"#79658b",Chu:"#aa7637",Han:"#a08943",Qi:"#397867",Wei:"#5f7850"};
  const polityIds = {秦:"Qin",晋:"Jin",赵:"Zhao",燕:"Yan",楚:"Chu",韩:"Han",齐:"Qi",魏:"Wei"};
  const polityAreas = new Set([...Object.keys(polityIds),"吴","越","鲁","郑","巴","蜀","齐地","晚商王畿","西周王畿","殷商故地"]);
  const changedPolityLabels = {Han:"韩地并入秦",Zhao:"赵都易手",Wei:"魏地并入秦",Chu:"楚地并入秦",Yan:"燕、代并入秦",Qi:"齐地并入秦"};
  const highlightedAreas = {
    "zhou-xuan":["西周王畿"], guiling:["齐","魏","赵"], yique:["秦","韩","魏"], "chu-shouchun":["楚"],
    dadianzi:["老哈河聚落"], haimenkou:["剑湖水滨聚落"],
    xiaoheishigou:["老哈河青铜遗存"], shizhaishan:["滇池周边墓葬","星云湖周边墓葬"],
    "guan-zhong":["齐"], "guo-conquest":["晋"], "qin-stone-drums":["秦"], chuci:["楚"], "fan-ju":["秦","韩","魏"],
    shuanghuaishu:["伊洛与中原"], guchengzhai:["伊洛与中原"], huanbei:["洹河流域"],
    "qi-founding":["齐地"], "qiuwei-land":["西周王畿"], "zichan-law":["郑"], "jinyang-battle":["晋","韩","赵","魏"],
    yuanmou:["滇中元谋"], lantian:["渭水与伊洛"], nihewan:["太行与燕山南缘"],
    zhoukoudian:["太行与燕山南缘"], "upper-cave":["太行与燕山南缘"], dingcun:["汾河谷地"],
    lingjing:["渭水与伊洛"], xianrendong:["赣东北"], shangshan:["长江下游稻作"], hemudu:["长江下游稻作"],
    jingtoushan:["长江下游稻作"], jiahu:["淮河上游"], peiligang:["淮河上游"], banpo:["黄河流域粟黍"],
    xinglongwa:["辽西聚落"], dawenkou:["海岱地区"], niuheliang:["辽西礼仪"], shimao:["黄土高原石城"],
    liangzhu:["太湖流域"], qujialing:["江汉平原"], shijiahe:["江汉平原"], longshan:["海岱地区"],
    tanshishan:["闽江口"], shixia:["北江流域"], baodun:["成都平原"],
    erlitou:["伊洛与郑洛"], "bronze-erlitou":["伊洛与郑洛"], yanshi:["伊洛与郑洛"],
    zhengzhou:["伊洛与郑洛"], shells:["伊洛与郑洛"], panlong:["江汉节点"], wucheng:["赣江流域"],
    yinxu:["晚商王畿"], oracle:["晚商王畿"], fuhao:["晚商王畿"], jinsha:["成都平原"],
    sanxingdui:["成都平原"], dayangzhou:["赣江流域"],
    muye:["西周王畿","晚商王畿"], "zhou-east-campaign":["西周王畿","殷商故地"], chengzhou:["西周王畿"],
    yan:["燕"], lu:["鲁"], "jin-west":["晋"], yejiashan:["汉水与江汉"], "chu-west":["汉水与江汉"],
    "zhou-zhao-south":["西周王畿","汉水与江汉"], "bronze-zhou":["西周王畿"], "western-end":["西周王畿"],
    "east-move":["秦","晋"], "qin-yong":["秦"], "qin-mu":["秦"], "qi-hegemon":["齐"],
    chengpu:["晋","楚"], "xiao-battle":["秦","晋"], "chu-zhuang":["晋","楚"],
    "song-peace":["晋","楚"], "wu-chu":["吴","楚"], "wu-yue":["越"],
    "wei-reforms":["魏"], "jin-split":["晋","韩","赵","魏"], "tian-qi":["齐"],
    "han-zheng":["韩"], "wuqi-chu":["楚"], "shang-yang":["秦"], xianyang:["秦"],
    maling:["齐","魏"], jixia:["齐"], "yue-after-wu":["越","楚"], "yan-xiadu":["燕"],
    "qin-retakes-hexi":["秦","魏"], ejun:["楚"], "hangu-coalition":["秦"], bashu:["秦","巴","蜀"],
    "qin-chu-alignment":["秦","楚"], "zhao-clothing":["赵"], "zhao-yunzhong":["赵"],
    "yan-liaoxi":["燕"], "yan-qi":["燕","齐"], ying:["秦","楚"], "qin-yiqu":["秦"],
    yingang:["东江"], "jieyang-zhongxia":["粤东榕江"], guogailing:["右江"],
    changping:["秦","赵"], "handan-relief":["赵","魏","楚"], dujiangyan:["秦"],
    "fall-han":["韩"], "fall-zhao":["赵"], "fall-wei":["魏"], "fall-chu":["楚"], "fall-yan":["燕"], "fall-qi":["齐"]
  };
  const lingnanAreas = [["东江",114.2,23.14,.7,.48,"#528474"],["粤东榕江",116.37,23.55,.67,.45,"#446e8b"],
    ["右江",106.98,23.67,.91,.53,"#896347"]];
  const dianAreas = [["滇池周边墓葬",102.64,24.77,.29,.17,"#457d74"],
    ["星云湖周边墓葬",102.8,24.38,.23,.15,"#836987"]];
  const dianSites = [
    {id:"shizhaishan",label:"滇池 · 石寨山",point:[102.64,24.77],side:-1,frame:1},
    {id:"lijiashan",label:"星云湖 · 李家山",point:[102.8,24.38],side:1,frame:0}
  ];
  const fallDates = {Han:-230,Zhao:-228,Wei:-225,Chu:-223,Yan:-222,Qi:-221};
  const routeStops = {
    panlong:["郑州商城","","盘龙城"], muye:["丰镐","","牧野"],
    chengzhou:["丰镐","","洛邑"], "east-move":["丰镐","","洛邑"],
    "zhou-zhao-south":["成周","南阳","汉水"], "wu-chu":["吴地","淮水参照","汉水参照","郢"],
    "wu-yue":["越地","","吴都"], "yue-after-wu":["会稽","太湖","淮泗"],
    "hangu-coalition":["咸阳","","函谷关"], "zhao-yunzhong":["邯郸","代地","云中"],
    "qin-yiqu":["咸阳","","陇东"], "xiao-battle":["雍城","","","崤山","郑地"],
    mengzi:["大梁","临淄"], xunzi:["临淄","兰陵"], hanfei:["新郑","咸阳"],
    ejun:["江陵","","鄂州"], xianyang:["栎阳","","咸阳"], bashu:["咸阳","秦岭","成都平原"],
    ying:["咸阳","","郢"], changping:["咸阳","","长平"], "handan-relief":["长平","","邯郸"],
    dujiangyan:["岷江山口","","成都平原"], zhengguo:["泾河引水","","关中农田"],
    "fall-han":["咸阳","","新郑"], "fall-zhao":["咸阳","","邯郸"], "fall-wei":["咸阳","","大梁"],
    "fall-chu":["咸阳","","寿春"], "fall-yan":["蓟","","辽东"], "fall-qi":["蓟","","临淄"]
  };
  const history = Object.fromEntries([-460,-400,-250,-221].map(year => [
    year, (window.TERRITORY_SHAPES?.[year] ?? []).map(({id,label,anchor,rings}) => ({
      id,label,anchor,outline:rings.map(ring => path(ring,([lon,lat]) => [lon,-lat],4)+"Z").join("")
    }))
  ]));
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const locatorFrame = document.querySelector("#locator");
  const locator = document.querySelector("#locator-map");
  const locatorLabel = document.querySelector("#locator-label");
  const locatorLatScale = 1.79, locatorLonScale = locatorLatScale*.83;
  const mini = buildLocator();
  const water = window.makePreQinHistoryWater(add,path);
  const legend = document.querySelector("#region-legend");
  const areaKey = document.querySelector("#area-key");
  const eraRail = document.querySelector("#map-era");
  const subtitle = document.querySelector("#map-subtitle");
  const evidenceCard = document.querySelector("#map-callout");
  const byId = new Map(window.PRE_QIN.events.map(item => [item.id,item]));
  const tour = new Map(window.PRE_QIN_TOUR.map(item => [item.id,item]));
  let current, filtered = [], showRegions = true, showModern = true, cue, zoom = 1, center, projection, gesture;
  let sceneKey, animation, comparison = [], timePeers = null, historicalLabels = [], showEvidenceRoute = true;
  let elapsed = 0, sceneLength = 0, preview = false;
  let evidenceFrame = 0;
  let mapScale = null, waterDetail, waterMotion, locatorMotion, waterProgress;
  let routeTrace, locatorRouteTrace, regionTransition, located, revealGroups = [];
  let directionMain = [], directionMini = [], directionPlaces = [], directionProgress = [];
  let activeBeat;
  let overlayBounds = [];
  let keySignature;
  const definitions = add(svg, "defs");
  const arrow = add(definitions, "marker", { id:"route-tip", viewBox:"0 0 12 12", refX:10, refY:6, markerWidth:6, markerHeight:6, orient:"auto-start-reverse" });
  add(arrow, "path", { d:"M1 1 11 6 1 11 4 6Z", fill:"#8d422c" });
  const terrain = add(svg, "image", { class:"terrain", href:"../003-huaxia-yinanping/geography/terrain-east.webp", preserveAspectRatio:"none" });
  const geology = add(svg, "g", { "aria-hidden":"true" });
  const areas = add(svg, "g", { "aria-hidden":"true" });
  const modern = add(svg, "g", { "aria-hidden":"true" });
  const waterLayer = add(svg,"g",{class:"history-water-layer","aria-hidden":"true","pointer-events":"none"});
  const locationGuide = add(svg,"g",{"aria-hidden":"true","pointer-events":"none"});
  const connections = add(svg, "g", { "aria-hidden":"true" });
  const markers = add(svg, "g");

  function add(parent, type, attributes = {}, content) {
    const el = document.createElementNS(ns, type);
    for (const [key,value] of Object.entries(attributes)) el.setAttribute(key, value);
    if (content !== undefined) el.textContent = content;
    parent.append(el);
    return el;
  }

  function path(points, xy, digits = 1) {
    return points.map((p,i) => `${i ? "L" : "M"}${xy(p).map(n => n.toFixed(digits)).join(",")}`).join("");
  }

  function locatorXY([lon,lat]) {
    return [76+(lon-104)*locatorLonScale,46-(lat-31)*locatorLatScale];
  }

  function buildLocator() {
    const boundary = modernShapes.map(({coordinates,closed}) => path(coordinates,locatorXY)+(closed?"Z":"")).join("");
    const [x,y] = locatorXY([-20,80]);
    add(locator,"image",{href:"../003-huaxia-yinanping/geography/territory-asia.webp",x,y,width:200*locatorLonScale,height:85*locatorLatScale,
      preserveAspectRatio:"none"});
    add(locator,"path",{class:"locator-outline",d:boundary});
    return {
      outlines:add(locator,"g",{class:"locator-territories"}),
      waters:add(locator,"g",{class:"locator-waters"}),
      directions:add(locator,"g",{class:"locator-directions"}),
      viewport:add(locator,"rect",{class:"locator-viewport",rx:2}),
      point:add(locator,"g",{class:"locator-point"})
    };
  }

  const isOverview = () => mapScale === "full" || (mapScale === null && !timePeers && cue !== undefined);
  const visibleRoute = () => !timePeers && current?.route &&
    (cue === undefined || cue === (current.route.cue ?? 1) && showEvidenceRoute) ? current.route : null;

  function updateLocatorScene() {
    mini.point.replaceChildren();
    const [cx,cy] = locatorXY(current.point);
    const transfer = current.id === "wu-yue" && wuTransferred() && showRegions && !timePeers;
    add(mini.point,"circle",{cx,cy,r:6,class:`locator-halo${transfer ? " is-transferred" : ""}`});
    add(mini.point,"circle",{cx,cy,r:3,class:`locator-core${transfer ? " is-transferred" : ""}`});
    if (waterDetail?.point && !timePeers) {
      const [x,y] = locatorXY(waterDetail.point);
      add(mini.point,"circle",{cx:x,cy:y,r:1.8,class:"locator-water-focus"});
    }
    locatorMotion = water.draw(mini.waters,locatorXY,waterDetail,{background:true,inset:true});
    mini.directions.replaceChildren();
    const route = visibleRoute();
    directionMini = route?.speech ? drawDirection(mini.directions,locatorXY,route,true) : [];
    locatorRouteTrace = route && !route.speech ? drawLocatorRoute(route) : undefined;
    drawLocatorAreas();
  }

  function drawLocatorAreas() {
    mini.outlines.replaceChildren();
    if (!showRegions || timePeers) return;
    const year = snapshot();
    if (year && history[year]?.length) {
      const [x,y] = locatorXY([0,0]);
      const layer = add(mini.outlines,"g",{transform:`matrix(${locatorLonScale},0,0,${locatorLatScale},${x},${y})`});
      const effectiveYear = current.year-(cue === undefined || cue === 2 ? 0 : 1);
      for (const shape of history[year]) {
        const retired = year === -250 && effectiveYear >= (fallDates[shape.id] ?? Infinity);
        add(layer,"path",{class:"locator-territory",d:shape.outline,
          fill:historicalColors[retired ? "Qin" : shape.id]});
      }
      return;
    }
    const {features} = activityScene();
    for (const feature of features) {
      drawActivityEllipse(mini.outlines,feature,locatorXY,locatorLonScale,locatorLatScale,true);
    }
    if (current.id === "shizhaishan") {
      dianSites.forEach(({id,point,side,frame},index) => {
        const [x,y] = locatorXY(point);
        const cx = x+side*4.2, cy = y+side*3.3+6;
        const hot = cue === 1 && frame === evidenceFrame;
        const ink = dianAreas[index][5];
        const group = add(mini.outlines,"g",{class:`locator-basin${hot ? " is-focused" : ""}`,"data-basin":id});
        add(group,"path",{d:`M${x} ${y}L${cx} ${cy}`,stroke:ink});
        add(group,"circle",{cx,cy,r:hot ? 2.4 : 1.7,fill:ink});
      });
    }
  }

  function drawLocatorRoute(route) {
    const d = path(route.points,locatorXY);
    add(mini.directions,"path",{class:"locator-route",d});
    if (cue !== 1) return undefined;
    const trace = add(mini.directions,"path",{class:"locator-route-trace",d,pathLength:1});
    const cursor = add(mini.directions,"circle",{class:"locator-route-cursor",r:1.25});
    return {trace,cursor,length:trace.getTotalLength()};
  }

  function updateLocatorView() {
    const full = projection.full;
    const [w,s,e,n] = full ? chapters[current.chapter].bounds : projection.bounds;
    const [left,top] = locatorXY([Math.max(72,w),Math.min(54,n)]);
    const [right,bottom] = locatorXY([Math.min(136,e),Math.max(8,s)]);
    mini.viewport.setAttribute("x",left);
    mini.viewport.setAttribute("y",top);
    mini.viewport.setAttribute("width",right-left);
    mini.viewport.setAttribute("height",bottom-top);
    mini.viewport.classList.toggle("is-local",!full);
    locatorLabel.textContent = full ? "全图 · 看局部" : "全图 · 返回";
    locatorFrame.setAttribute("aria-label",`全图小地图 · ${current.title} · ${full ? "切换到局部" : "返回全图"}`);
  }

  function geoTransform() {
    const {xy,sx,sy} = projection;
    const [x,y] = xy([0,0]);
    return `matrix(${sx},0,0,${sy},${x},${y})`;
  }

  function overlayCovers(x,y,width) {
    return overlayBounds.some(box => x < box.right && x+width > box.left &&
      y-15 < box.bottom && y+4 > box.top);
  }

  function drawModern() {
    modern.replaceChildren();
    if (!showModern) return;
    const {xy,width,height} = projection;
    const outline = add(modern,"g",{transform:geoTransform()});
    add(outline,"path",{class:"modern-halo",d:modernPath});
    add(outline,"path",{class:"modern-border",d:modernPath});
    if (width < 510 && zoom < 1.5) return;
    const visibleMarkers = timePeers ? [current,...timePeers] :
      cue === undefined ? filtered : [current,...comparison];
    const plotted = visibleMarkers.map(item => xy(item.point));
    for (const [name,lon,lat] of modernCities) {
      const [x,y] = xy([lon,lat]);
      if (x < 72 || y < 40 || x > width-77 || y > height-58 ||
          overlayCovers(x,y,46) ||
          plotted.some(([px,py]) => Math.abs(px-x)<49 && Math.abs(py-y)<17) ||
          historicalLabels.some(([px,py,half]) => x+42 >= px-half && x <= px+half && Math.abs(py-(y-4))<16)) continue;
      add(modern,"circle",{cx:x,cy:y,r:2.2,class:"modern-city"});
      add(modern,"text",{class:"modern-name",x:x+5,y:y-4}, "今"+name);
    }
  }

  function snapshot() {
    if (current.id === "jin-split") return cue === 2 || cue === undefined ? -400 : -460;
    if (current.id === "jinyang-battle") return cue === 2 ? -400 : -460;
    if (current.id === "fall-qi" && (cue === 2 || cue === undefined)) return -221;
    if (current.chapter !== 7) return null;
    if (current.year >= -260) return -250;
    if (current.year >= -414 && current.year <= -390 && current.id !== "tian-qi") return -400;
    if (current.year <= -452 && current.id !== "wu-yue") return -460;
    return null;
  }

  function drawSnapshot(year,peerLabels) {
    const outlines = add(areas,"g",{transform:geoTransform()});
    const {xy} = projection;
    const effectiveYear = current.year - (cue === undefined || cue === 2 ? 0 : 1);
    const key = [], labels = [];
    for (const shape of history[year]) {
      const retired = year === -250 && effectiveYear >= (fallDates[shape.id] ?? Infinity);
      const originalColor = historicalColors[shape.id];
      const color = retired ? historicalColors.Qin : originalColor;
      const hot = isHighlighted(shape.id);
      const change = cue === 2 && retired && fallDates[shape.id] === current.year;
      if (!retired) key.push([shape.label,color,hot]);
      add(outlines,"path",{class:`historical-area${hot?" is-focused":""}`,d:shape.outline,"data-polity":shape.id,
        fill:color,stroke:color,"fill-opacity":hot ? .48 : retired ? .34 : .27,"stroke-opacity":retired ? .60 : .90});
      if (change) {
        regionTransition = add(outlines,"path",{class:"historical-area territory-before",d:shape.outline,
          fill:originalColor,stroke:originalColor,"fill-opacity":.48,"stroke-opacity":.9});
      }
      if (!retired || change) {
        const name = change ? changedPolityLabels[shape.id] : shape.id === "Qin Dynasty" ? "秦朝" : shape.label;
        labels.push({name,point:shape.anchor,color,focused:hot,change});
        if (change) key.push([name,color,true]);
      }
    }
    if ((current.id === "jin-split" || current.id === "jinyang-battle") && cue === 2) {
      regionTransition = add(areas,"g",{class:"territory-before",transform:geoTransform()});
      for (const shape of history[-460].filter(shape => shape.id === "Jin")) {
        add(regionTransition,"path",{class:"historical-area is-focused",d:shape.outline,fill:historicalColors.Jin,
          stroke:historicalColors.Jin,"fill-opacity":.57,"stroke-opacity":1});
      }
    }
    if (year === -221) {
      const old = add(areas,"g",{transform:geoTransform()});
      for (const shape of history[-250]) add(old,"path",{class:"old-border",d:shape.outline});
      const qi = history[-250].find(shape => shape.id === "Qi");
      if (qi) {
        const before = add(areas,"g",{transform:geoTransform()});
        regionTransition = add(before,"path",{class:"historical-area territory-before",d:qi.outline,
          fill:historicalColors.Qi,stroke:historicalColors.Qi,"fill-opacity":.64,"stroke-opacity":1});
        if (cue === 2) {
          labels.push({name:changedPolityLabels.Qi,point:qi.anchor,color:historicalColors.Qin,change:true});
          key.push([changedPolityLabels.Qi,historicalColors.Qin,true]);
        }
      }
    }
    if (effectiveYear >= -228 && effectiveYear < -222 && !comparison.some(peer => peer.title === "代地参照")) {
      const [x,y] = xy([114.68,39.83]);
      add(areas,"circle",{cx:x,cy:y,r:6,class:"dai-mark"});
      labels.push({name:"代",point:[114.68,39.83],color:"#2e636b",focused:true,activity:true});
    }
    drawPolityBadges(labels,peerLabels);
    showAreaKey(key);
    legend.parentElement.dataset.layer = "territory";
    legend.textContent = year === -221 ? "前 221 年统一主体示意" : `约前 ${-year} 年疆域复原`;
  }

  function showAreaKey(items) {
    const signature = JSON.stringify(items);
    if (signature === keySignature) return;
    keySignature = signature;
    areaKey.hidden = !items.length;
    areaKey.replaceChildren(...items.map(([name,color,hot]) => {
      const label = document.createElement("li");
      label.style.setProperty("--area-color",color);
      label.classList.toggle("is-focused",hot);
      label.textContent = name;
      return label;
    }));
  }

  function isHighlighted(name) {
    const id = polityIds[name] ?? name;
    return (highlightedAreas[current.id] ?? []).some(area => name === area || id === polityIds[area]) &&
      (cue !== 2 || !fallDates[id] || current.year < fallDates[id]);
  }

  function roomForRegionName(x,y,name) {
    const {xy,width,height} = projection;
    const [activeX,activeY] = xy(current.point);
    const coversMarker = Math.abs(x-activeX) < name.length*7+16 && activeY > y-26 && activeY < y+18;
    const active = eraRail.querySelector("[aria-current]");
    const activeTop = eraRail.offsetTop+(active?.offsetTop ?? 0);
    const nearDate = y+5 > activeTop && y-15 < activeTop+(active?.offsetHeight ?? 0);
    const end = width < 560 && !nearDate ? width-24 : eraRail.offsetLeft+10;
    return !coversMarker && !overlayCovers(x-name.length*7,y,name.length*14) &&
      x > 50 && x+name.length*8 < width-24 && y > 26 && y < height-28 &&
      (y > eraRail.offsetTop+eraRail.offsetHeight+10 || x+name.length*8 < end);
  }

  function drawPolityBadges(items,peerLabels) {
    if (!items.length) return;
    const {xy,width,height} = projection;
    const [ax,ay] = xy(current.point);
    const locatorBounds = positionLocator(width,height);
    const blocked = [
      [ax-21,ay-21,ax+21,ay+21],
      ...overlayBounds.map(({left,top,right,bottom}) => [left,top,right,bottom]),
      ...peerLabels.flatMap(({x,y,bounds}) => [bounds,[x-12,y-12,x+12,y+12]]),
      ...historicalLabels.map(([x,y,half]) => [x-half,y-15,x+half,y+4])
    ];
    if (locatorBounds) blocked.push(locatorBounds);
    const weight = item => item.change ? 2 : item.focused ? 1 : 0;
    const offsets = [[0,-10],[0,-31],[0,19],[-36,-9],[36,-9],[-32,-33],[32,-33],[-36,19],[36,19],[0,-54],[0,41]];
    for (const {name,point,color,focused,change,activity} of items.sort((a,b) => weight(b)-weight(a))) {
      const [x,y] = xy(point);
      if (x < 6 || x > width-12 || y < 18 || y > height-20) continue;
      const badgeWidth = [...name].reduce((size,char) => size+(char === " " || char === "·" ? 5 : 12),21);
      const reach = badgeWidth/2+26;
      const positions = [...offsets,[-reach,0],[reach,0],[-reach,-29],[reach,-29]];
      const placement = positions.find(([dx,dy]) => {
        const l = x+dx-badgeWidth/2, r = l+badgeWidth, t = y+dy-10, b = t+20;
        return l >= 54 && r <= width-26 && t >= 23 && b <= height-30 &&
          !blocked.some(([left,top,right,bottom]) => l-4 < right && r+4 > left && t-3 < bottom && b+3 > top);
      });
      if (!placement) continue;
      const [dx,dy] = placement;
      const cx = x+dx, cy = y+dy;
      const l = cx-badgeWidth/2, t = cy-10, r = l+badgeWidth, b = t+20;
      const group = add(areas,"g",{class:`polity-badge${activity ? " is-activity" : ""}${focused ? " is-focused" : ""}${change ? " is-change" : ""}`,
        "data-polity-label":name,style:`--polity-ink:${color}`});
      if (Math.abs(dx) > 12 || Math.abs(dy) > 16) {
        const endX = Math.max(l,Math.min(r,x)), endY = Math.max(t,Math.min(b,y));
        add(group,"path",{class:"polity-badge-leader",d:`M${x} ${y}L${endX} ${endY}`});
      }
      add(group,"rect",{class:"polity-badge-plate",x:l,y:t,width:badgeWidth,height:20,rx:activity ? 7 : 3});
      add(group,"circle",{class:"polity-badge-dot",cx:l+8,cy,r:2.7});
      add(group,"text",{class:"polity-badge-text",x:l+14,y:cy+4},name);
      historicalLabels.push([cx,cy+4,badgeWidth/2+2]);
      blocked.push([l,t,r,b]);
    }
  }

  function drawGeography(peerLabels) {
    const { xy, width, height, sx, sy, bounds,full } = projection;
    const [left,top] = xy(full ? [-20,80] : [89,47]);
    terrain.setAttribute("href",`../003-huaxia-yinanping/geography/${full ? "territory-asia" : "terrain-east"}.webp`);
    terrain.setAttribute("x", left);
    terrain.setAttribute("y", top);
    terrain.setAttribute("width", (full ? 200 : 44)*sx);
    terrain.setAttribute("height", (full ? 85 : 30)*sy);
    geology.replaceChildren();
    const [west,south,east,north] = bounds;
    const step = zoom > 2.1 ? 2 : 5;
    for (let lon = Math.ceil(west/step)*step; lon < east; lon += step) {
      const [x] = xy([lon,0]);
      add(geology,"path",{class:"geo-grid",d:`M${x} 0v${height}`});
      if (x > 66 && x < width-60) add(geology,"text",{class:"grid-name",x:x+3,y:15},`${lon}°E`);
    }
    for (let lat = Math.ceil(south/step)*step; lat < north; lat += step) {
      const [,y] = xy([0,lat]);
      add(geology,"path",{class:"geo-grid",d:`M0 ${y}h${width}`});
      if (y > 70 && y < height-30) add(geology,"text",{class:"grid-name",x:8,y:y-4},`${lat}°N`);
    }
    for (const river of rivers) {
      if (!river.path.some(([lon,lat]) => lon >= west-1 && lon <= east+1 && lat >= south-1 && lat <= north+1)) continue;
      add(geology,"path",{ class:"geo-river",d:path(river.path,xy),"stroke-width":river.rank <= 5 ? 1.6 : 1 });
    }
    for (const [name, lon, lat, sea] of geoLabels) {
      const [x,y] = xy([lon,lat]);
      if (x > 35 && y > 28 && x < width-57 && y < height-30) {
        const overlapsPeer = peerLabels.some(({bounds:[left,top,right,bottom]}) =>
          x-3 < right && x+name.length*16 > left && y-15 < bottom && y+4 > top);
        if (overlapsPeer || overlayCovers(x,y,name.length*16)) continue;
        add(geology,"text",{class:`geo-name${sea ? " is-sea" : ""}`,x,y},name);
      }
    }
    const km = [25,50,100,200,300,500,1000].reduce((best,n) => (n*sy/111.2 < 85 ? n : best),25);
    const scale = document.querySelector("#map-scale");
    scale.replaceChildren(document.createTextNode(`${km} km`));
    const bar = document.createElement("i");
    bar.style.width = `${km*sy/111.2}px`;
    scale.append(bar);
  }

  const wuTransferred = () => activeBeat === "wu-transferred" || cue === 2;

  function activityScene() {
    const phase = current.chapter;
    let features = regions[phase] ?? [];
    let label = phase === 0 ? "发现地区示意" : "历史活动区示意";
    if (current.id === "xiaoheishigou") {
      return {features:[["老哈河青铜遗存",118.94,41.47,.57,.42,"#7a667d"]],label:"老哈河遗存分布示意"};
    }
    if (current.id === "shizhaishan") {
      return {features:dianAreas.map((area,index) => [...area,cue === 1 && dianSites[index].frame === evidenceFrame]),
        label:"滇文化遗址分布示意"};
    }
    if (["yingang","jieyang-zhongxia","guogailing"].includes(current.id)) {
      return {features:lingnanAreas,label:"岭南遗址分布示意"};
    }
    if (phase === 7) {
      label = "列国活动区示意";
      features = states.flatMap(([name,rx,ry,color,end,centers]) => {
        const centerAtDate = centers.findLast(([since]) => since <= current.year);
        if (!centerAtDate || (end !== null && current.year >= end)) return [];
        const [,lon,lat] = centerAtDate;
        return [[name,lon,lat,rx,ry,color]];
      });
      if (current.id === "wu-yue") {
        const transferred = wuTransferred();
        const changes = [
          ["越 · 会稽",120.58,30.03,1.18,.58,"#776b8d",true],
          transferred ? ["旧吴都 · 越接管",120.60,31.32,1.06,.56,"#776b8d",true]
            : ["吴 · 旧都一带",120.60,31.32,1.06,.56,"#428392",true]
        ];
        features = [...features,...changes];
        label = transferred ? "吴越活动区示意 · 越接管旧吴都" : "吴越活动区示意 · 吴都易手前";
      }
      if (current.id === "yue-after-wu") features.push(["越",120.58,30.03,1.4,1.05,"#776b8d"]);
      if (current.year < -316) features.push(["蜀",104.06,30.66,1.3,.93,"#66846c"],["巴",106.57,29.56,1.3,.93,"#707d69"]);
    }
    if (current.id === "muye" || current.id === "zhou-east-campaign") {
      const [name,...bounds] = regions[4][0];
      features = [...features,[current.id === "muye" ? name : "殷商故地",...bounds]];
    }
    return {features,label};
  }

  function drawActivityEllipse(layer,[name,lon,lat,rx,ry,color,focused],xy,sx,sy,inset = false) {
    const [cx,cy] = xy([lon,lat]);
    const hot = focused ?? isHighlighted(name);
    const css = inset ? "locator-activity" : "region-ellipse";
    add(layer,"ellipse",{class:`${css}${hot ? " is-focused" : ""}`,"data-region":name,cx,cy,
      rx:Math.max(inset ? .85 : 0,rx*sx),ry:Math.max(inset ? .7 : 0,ry*sy),fill:color,stroke:color,
      "fill-opacity":inset ? hot ? .64 : .35 : hot ? .39 : .23,"stroke-opacity":hot ? 1 : .86});
    return hot;
  }

  function drawAreas(peerLabels) {
    areas.replaceChildren();
    historicalLabels = [];
    regionTransition = undefined;
    if (!showRegions || timePeers) {
      showAreaKey([]);
      return;
    }
    const year = snapshot();
    if (year && history[year].length) {
      drawSnapshot(year,peerLabels);
      return;
    }
    const {xy,sx,sy} = projection;
    const {features,label} = activityScene();
    legend.parentElement.dataset.layer = "activity";
    legend.textContent = label;
    const key = [], badges = [];
    for (const feature of features) {
      const [name,lon,lat,,ry,color] = feature;
      const [cx,cy] = xy([lon,lat]);
      const hot = drawActivityEllipse(areas,feature,xy,sx,sy);
      key.push([name,color,hot]);
      if (polityAreas.has(name) || (current.id === "wu-yue" && feature[6])) {
        const badgeName = name === "旧吴都 · 越接管" ? "越 · 旧吴都" : name === "吴 · 旧都一带" ? "吴 · 旧都" : name;
        const change = name === "旧吴都 · 越接管";
        badges.push({name:badgeName,point:[lon,lat],color,focused:hot,change,activity:true});
        continue;
      }
      const x = cx, y = cy - Math.min(ry*sy*.67,24);
      if (current.id !== "shizhaishan" && roomForRegionName(x,y,name)) {
        add(areas,"text",{class:`region-name${hot?" region-name-focus":""}`,x,y,"text-anchor":"middle",fill:color},name);
        historicalLabels.push([x,y,name.length*6]);
      }
    }
    drawPolityBadges(badges,peerLabels);
    showAreaKey(key);
    if (current.id === "shizhaishan") drawDianSites();
  }

  function drawDianSites() {
    const {xy,width,height} = projection;
    dianSites.forEach(({id,label,point,side,frame},index) => {
      const [x,y] = xy(point);
      if (x < 8 || x > width-8 || y < 8 || y > height-8) return;
      const half = label.length*6;
      const tx = Math.min(width-half-16,Math.max(half+50,x+side*(half+24)));
      let ty = Math.max(20,Math.min(height-24,y+(side < 0 ? -25 : 30)));
      for (const box of overlayBounds) {
        if (tx-half-4 < box.right && tx+half+4 > box.left && ty-16 < box.bottom && ty+7 > box.top) {
          ty = Math.max(20,box.top-9);
        }
      }
      const end = tx+(x < tx ? -half-4 : half+4);
      const active = cue === 1 && frame === evidenceFrame;
      const group = add(areas,"g",{class:`basin-site${active ? " is-speaking" : ""}`,"data-basin":id,
        style:`--basin-color:${dianAreas[index][5]}`});
      add(group,"path",{class:"basin-leader",d:`M${x} ${y}L${end} ${ty-4}`});
      add(group,"circle",{class:"basin-origin",cx:x,cy:y,r:active ? 4.5 : 3});
      add(group,"text",{class:"basin-label",x:tx,y:ty,"text-anchor":"middle"},label);
      historicalLabels.push([tx,ty,half]);
    });
  }

  function comparisonLabels() {
    if (timePeers || (current.id === "shizhaishan" && showRegions)) return [];
    const route = visibleRoute();
    const direction = route?.waypoints ? route.waypoints.flatMap((title,order) => {
      const point = route.points[order];
      return point.every((value,i) => value === current.point[i]) ? [] : [{title,point,order}];
    }) : [];
    const peers = comparison.filter(peer => !direction.some(waypoint =>
      Math.hypot(peer.point[0]-waypoint.point[0],peer.point[1]-waypoint.point[1]) < .06));
    peers.push(...direction);
    const {xy,width,height} = projection;
    const active = xy(current.point);
    const labels = [];
    const offsets = [[0,0],[31,-12],[-31,-12],[0,-32],[31,12],[-31,12],[0,32]];
    for (const peer of peers) {
      const [originX,originY] = xy(peer.point);
      if (originX < 8 || originX > width-8 || originY < 8 || originY > height-8) continue;
      const offset = offsets.find(([dx,dy]) => {
        const x = originX+dx, y = originY+dy;
        return x > 12 && x < width-12 && y > 22 && y < height-19 &&
          Math.hypot(x-active[0],y-active[1]) >= 26 &&
          labels.every(marker => Math.hypot(x-marker.x,y-marker.y) >= 26);
      });
      if (!offset) continue;
      const x = originX+offset[0], y = originY+offset[1];
      const label = selectedLabels[peer.id] ?? peer.title;
      const labelWidth = label.length*13;
      const alignEnd = x+13+labelWidth > width-28 || (x>width*.61 && x-labelWidth>38);
      const preferredY = y < active[1]+12 ? y-11 : y+4;
      const candidates = [preferredY,y+18,y-26,y+34].flatMap(labelY =>
        [alignEnd,!alignEnd].map(end => {
          const left = Math.max(8,Math.min(width-labelWidth-8,end ? x-13-labelWidth : x+13));
          return {left,labelY,bounds:[left-3,labelY-15,left+labelWidth+3,labelY+4]};
        })
      );
      const placement = candidates.find(({bounds:[l,t,r,b]}) => t >= 8 && b <= height-12 &&
        !overlayCovers(l,b-4,r-l) &&
        !labels.some(({bounds:[a,c,d,e]}) => l<d && r>a && t<e && b>c)) ?? candidates[0];
      labels.push({peer,x,y,originX,originY,label,...placement});
    }
    return labels;
  }

  function drawRoute(peerLabels) {
    connections.replaceChildren();
    routeTrace = undefined;
    directionMain = [];
    directionPlaces = [];
    revealGroups = [];
    if (timePeers) return;
    const {xy,width,height} = projection;
    const route = visibleRoute();
    if (route?.speech) {
      directionMain = drawDirection(connections,xy,route);
    } else if (route) {
      const {points,label} = route;
      const d = path(points,xy);
      const water = ["dujiangyan","zhengguo"].includes(current.id);
      const group = add(connections,"g",{class:water ? "river-route" : "land-route"});
      add(group,"path",{class:"route",d,...(cue === undefined ? {"marker-end":"url(#route-tip)"} : {})});
      if (cue === 1) {
        const trace = add(group,"path",{class:"route-motion",d,pathLength:1});
        const cursor = add(group,"circle",{class:"route-cursor",r:5});
        const length = trace.getTotalLength();
        routeTrace = {trace,cursor,length};
        for (const {x,y,name,bounds} of routeWaypoints()) {
          add(group,"circle",{class:"route-stop",cx:x,cy:y,r:4});
          add(group,"text",{class:"route-name route-stop-name",x,y:bounds[3]-3,"text-anchor":"middle"},name);
        }
      }
      const [x,y] = xy(points[1]);
      if (x >= 54 && x < width-72 && y > 38 && y < height-30) {
        add(group,"text",{class:"route-name",x,y:y+19,"text-anchor":"middle"},label);
      }
    }
    for (const {peer,x,y,originX,originY,label,left,labelY} of peerLabels) {
      const waypoint = peer.order !== undefined;
      const group = add(connections,"g",{class:waypoint ? "compare-feature direction-waypoint" : "compare-feature"});
      const rescue = current.id === "handan-relief";
      if (!waypoint || route.keepLinks) {
        add(group,"path",{class:`compare-link${rescue?" rescue-link":""}`,d:path(rescue?[peer.point,current.point]:[current.point,peer.point],xy),
          ...(rescue ? {"marker-end":"url(#route-tip)"} : {})});
      }
      if (x !== originX || y !== originY) {
        add(group,"line",{class:"compare-leader",x1:originX,y1:originY,x2:x,y2:y});
        add(group,"circle",{class:"compare-origin",cx:originX,cy:originY,r:2.5});
      }
      add(group,"circle",{class:"compare-halo",cx:x,cy:y,r:waypoint ? 8 : 12});
      add(group,"circle",{class:"compare-point",cx:x,cy:y,r:waypoint ? 4 : 6});
      add(group,"text",{class:"route-name compare-name",x:left,y:labelY},label);
      if (waypoint) directionPlaces.push({group,order:peer.order});
      else revealGroups.push(group);
    }
  }

  function drawDirection(layer,xy,route,inset = false) {
    const group = add(layer,"g",{class:inset ? "direction-route is-inset" : "direction-route"});
    return route.points.slice(1).map((point,index) => {
      const [x,y] = xy(route.points[index]), [endX,endY] = xy(point);
      const isReturn = index === route.returnLeg;
      const bend = inset ? 5 : 18;
      const d = isReturn ? `M${x} ${y}Q${(x+endX)/2-bend} ${(y+endY)/2} ${endX} ${endY}`
        : `M${x} ${y}L${endX} ${endY}`;
      const leg = add(group,"g",{class:isReturn ? "direction-return" : "direction-leg"});
      add(leg,"path",{class:"direction-guide",d});
      const trace = add(leg,"path",{class:"direction-trace",d,pathLength:1});
      const head = add(leg,"path",{class:"direction-head",d:inset ? "M0 0L-4 -2V2Z" : "M0 0L-8 -4V4Z"});
      return {trace,head,length:trace.getTotalLength()};
    });
  }

  function routeWaypoints() {
    const {xy,width,height} = projection;
    return (routeStops[current.id] ?? []).flatMap((name,index) => {
      if (!name) return [];
      const [x,y] = xy(current.route.points[index]);
      const half = name.length*6+4;
      const stop = {x,y,name,bounds:[x-half,y-24,x+half,y-7]};
      return x-half > 48 && x+half < width-25 && y > 29 && y < height-31 ? [stop] : [];
    });
  }

  function drawLocationGuide() {
    locationGuide.replaceChildren();
    located = undefined;
    if (cue !== 0 || timePeers) return;
    const [cx,cy] = projection.xy(current.point);
    add(locationGuide,"circle",{class:"location-outline",cx,cy,r:25});
    add(locationGuide,"path",{class:"location-reticle",d:`M${cx-35} ${cy}h5M${cx+30} ${cy}h5M${cx} ${cy-35}v5M${cx} ${cy+30}v5`});
    located = add(locationGuide,"circle",{class:"location-sweep",cx,cy,r:25});
  }

  function paintPlayback() {
    const still = preview || reducedMotion.matches;
    const fraction = (offset,duration) => still ? 1 : Math.max(0,Math.min(1,(elapsed-offset)/duration));
    const activeWater = waterDetail && !timePeers && cue === waterDetail.cue;
    const progress = activeWater && (waterProgress ?? fraction(0,Math.max(1,sceneLength)));
    const animated = activeWater && progress !== false && progress >= 0;
    const key = animated ? `${current.id}/${activeBeat ?? ""}` : null;
    const flows = animated ? waterDetail.flows : [];
    if (waterMotion) waterMotion(key,flows,progress || 0);
    if (locatorMotion) locatorMotion(key,flows,progress || 0);
    for (const {trace,cursor,length} of [routeTrace,locatorRouteTrace].filter(Boolean)) {
      const progress = fraction(.15,Math.min(8,Math.max(1.9,sceneLength*.52)));
      trace.style.strokeDasharray = progress+" 1";
      cursor.style.opacity = progress > 0 && progress < 1 ? "1" : "0";
      if (progress > 0 && progress < 1) {
        const point = trace.getPointAtLength(length*progress);
        cursor.setAttribute("cx",point.x);
        cursor.setAttribute("cy",point.y);
      }
    }
    const directionFraction = index => still || cue === undefined ? 1 : directionProgress[index] ?? 0;
    for (const legs of [directionMain,directionMini]) {
      legs.forEach(({trace,head,length},index) => {
        const progress = directionFraction(index);
        trace.style.strokeDasharray = progress+" 1";
        head.style.visibility = progress > 0 ? "visible" : "hidden";
        if (progress === 0) return;
        const at = Math.max(.01,progress*length);
        const point = trace.getPointAtLength(at);
        const before = trace.getPointAtLength(Math.max(0,at-3));
        const angle = Math.atan2(point.y-before.y,point.x-before.x)*180/Math.PI;
        head.setAttribute("transform",`translate(${point.x} ${point.y}) rotate(${angle})`);
      });
    }
    for (const {group,order} of directionPlaces) {
      group.style.opacity = String(order === 0 ? 1 : .55+.45*directionFraction(order-1));
    }
    const initialOpacity = cue === 1 ? .6 : .18;
    revealGroups.forEach((group,index) => {
      group.style.opacity = String(initialOpacity+(1-initialOpacity)*fraction(.18+index*Math.min(1.25,sceneLength*.10),.48));
    });
    if (regionTransition) regionTransition.style.opacity = String(1-fraction(.32,Math.min(3,sceneLength*.32+.5)));
    if (located) {
      const progress = fraction(0,1.45);
      located.setAttribute("r",18+33*progress);
      located.style.opacity = String(.86*(1-progress));
    }
  }

  function symbol(group, shape) {
    if (shape === "circle") add(group,"circle",{class:"symbol",r:5.3});
    if (shape === "diamond") add(group,"path",{class:"symbol",d:"M0 -7 6 0 0 7 -6 0Z"});
    if (shape === "square") add(group,"rect",{class:"symbol",x:-5,y:-5,width:10,height:10,rx:1});
    if (shape === "cross") add(group,"path",{class:"symbol",d:"M-6 -2h4v-4h4v4h4v4H2v4h-4V2h-4Z"});
    if (shape === "triangle") add(group,"path",{class:"symbol",d:"M0 -6 6 5H-6Z"});
    if (shape === "wave") add(group,"path",{class:"symbol",d:"M-6 -1Q-3 -5 0 -1T6 -1V3Q3 7 0 3T-6 3Z"});
  }

  function drawMarkers(peerLabels = comparisonLabels()) {
    const { xy,width,height } = projection;
    const focus = document.activeElement?.dataset.eventId;
    markers.replaceChildren();
    const [ax,ay] = xy(current.point);
    const anchor = cue === 1 && !timePeers ? tour.get(current.id)?.scene.evidenceAnchors?.[evidenceFrame] : null;
    const [hintX,hintY] = anchor ? xy(anchor.point) : [ax,ay];
    const locatorBounds = positionLocator(width,height);
    const reserved = historicalLabels.map(([x,y,half]) => [x-half-5,y-17,x+half+5,y+5]);
    const comparisonBounds = peerLabels.flatMap(({x,y,bounds}) => [bounds,[x-10,y-10,x+10,y+10]]);
    if (!timePeers && cue === 1 && showEvidenceRoute && current.route) {
      const [x,y] = xy(current.route.points[1]);
      const half = current.route.label.length*6+5;
      reserved.push([x-half,y+6,x+half,y+24],...routeWaypoints().map(waypoint => waypoint.bounds));
    }
    const callout = placeCallout({id:current.id,x:hintX,y:hintY,width,height,reserved,comparisonBounds});
    const occupied = locatorBounds ? [locatorBounds] : [];
    const wuScene = current.id === "wu-yue" && showRegions && !timePeers;
    const transfer = wuScene && wuTransferred();
    const wuName = transfer ? "旧吴都易手" : "吴都";
    const activeName = wuScene ? (width < 560 ? wuName : `苏州 · ${wuName}`) : selectedLabels[current.id] ?? current.title;
    const activeWidth = activeName.length*14+19;
    const besideLocator = locatorBounds && ay > locatorBounds[1]-12 && ax > locatorBounds[0]-24 && ax < locatorBounds[2]+24;
    let labelX = ax + activeWidth + 20 < width-40 && !besideLocator ? 17 : -activeWidth-17;
    let labelY = besideLocator ? -42 : ay > 55 ? -31 : 13;
    const basinNames = current.id === "shizhaishan" && showRegions && !timePeers;
    let showActiveName = !basinNames && (!callout || (projection.docked && !(current.route && !current.route.speech && showEvidenceRoute)));
    if (callout) {
      occupied.push(callout);
      const [left,top,right,bottom] = callout;
      const x = Math.max(left,Math.min(hintX,right)), y = Math.max(top,Math.min(hintY,bottom));
      if (hintX >= 0 && hintX <= width && hintY >= 0 && hintY <= height) {
        add(markers,"path",{class:"map-callout-line",d:`M${hintX} ${hintY}L${x} ${y}`});
        if (anchor) add(markers,"circle",{class:"location-outline evidence-location",cx:hintX,cy:hintY,r:12});
      }
    }
    if (wuScene) {
      const blocked = [...occupied,...reserved,...comparisonBounds];
      const positions = [[labelX,labelY],[16,-35],[-activeWidth-16,-35],[-activeWidth/2,-65],[-activeWidth/2,-89],[-activeWidth-14,15]];
      const clear = positions.find(([dx,dy]) => {
        const x = ax+dx, y = ay+dy;
        return x > 48 && x+activeWidth < width-16 && y > 15 && y+24 < height-30 &&
          !overlayCovers(x,y+15,activeWidth) &&
          !blocked.some(([l,t,r,b]) => x < r && x+activeWidth > l && y < b && y+24 > t);
      });
      showActiveName = Boolean(clear);
      if (clear) [labelX,labelY] = clear;
    }
    if (showActiveName) {
      occupied.push([ax+labelX-3,ay+labelY-4,ax+labelX+activeWidth+3,ay+labelY+27]);
    }
    if (waterDetail) {
      const controls = [[0,0,65,232],[width-47,0,width,Math.min(240,height/2)]];
      const note = water.mark(markers,projection,current,waterDetail,[...occupied,...reserved,...comparisonBounds,...controls,
        ...overlayBounds.map(({left,top,right,bottom}) => [left,top,right,bottom])]);
      if (note) occupied.push(note);
    }
    const points = [];
    const shifts = [[0,0],[-24,-15],[24,-15],[-24,15],[24,15],[0,-32],[0,32],[-37,0],[37,0]];
    for (const e of timePeers ?? (cue === undefined ? filtered : [])) {
      const [x,y] = xy(e.point);
      if (e.id === current.id || x < 12 || y < 12 || x > width-12 || y > height-12) continue;
      const [dx,dy] = shifts.find(([px,py]) => {
        const nx = x+px, ny = y+py;
        return nx >= 12 && ny >= 12 && nx <= width-12 && ny <= height-12 &&
          Math.hypot(nx-ax,ny-ay) >= 27 &&
          !points.some(p => Math.hypot(nx-p.x,ny-p.y) < 19);
      }) ?? shifts[0];
      points.push({ e,x:x+dx,y:y+dy,originX:x,originY:y });
    }
    for (const {e,x,y,originX,originY} of points) {
      if (originX !== x || originY !== y) add(markers,"line",{x1:originX,y1:originY,x2:x,y2:y,stroke:"#516357","stroke-width":.7});
      drawMarker(e,x,y,false);
      const name = selectedLabels[e.id] ?? e.title;
      const labelWidth = name.length*13+6;
      const start = x+labelWidth+13 < width-35 ? x+12 : x-labelWidth-8;
      const candidates = [[start,y+4],[start,y+18]];
      if (timePeers) {
        const other = start > x ? x-labelWidth-8 : x+12;
        candidates.push([other,y+4],[other,y+18],[start,y-12]);
      }
      const candidate = candidates.find(([l,b]) => l >= 30 && b >= 25 && b < height-33 &&
        !occupied.some(([l0,t0,r0,b0]) => l < r0 && l+labelWidth > l0 && b-13 < b0 && b+2 > t0) &&
        !points.some(p => p.e.id !== e.id && p.x > l-4 && p.x < l+labelWidth+3 && p.y > b-15 && p.y < b+3));
      if (candidate) {
        const [l,b] = candidate;
        add(markers,"text",{class:"marker-name",x:l,y:b},name);
        occupied.push([l,b-13,l+labelWidth,b+2]);
      }
    }
    if (ax > -10 && ay > -10 && ax < width+10 && ay < height+10) {
      const active = drawMarker(current,ax,ay,true);
      active.classList.toggle("is-transferred",transfer);
      if (showActiveName) {
        const color = transfer ? "#5c496d" : wuScene ? "#386452" : "#633b2b";
        add(active,"rect",{x:labelX,y:labelY,width:activeWidth,height:24,rx:4,fill:color,"pointer-events":"none"});
        add(active,"text",{class:"selected-name",x:labelX+9,y:labelY+16.5},activeName);
      }
    }
    if (focus) [...markers.children].find(el => el.dataset.eventId === focus)?.focus({preventScroll:true});
  }

  function positionLocator(width,height) {
    const w = locatorFrame.offsetWidth, h = locatorFrame.offsetHeight;
    if (!w || !h) return null;
    const style = getComputedStyle(locatorFrame);
    const inset = Number.parseFloat(style.getPropertyValue("--locator-inset"));
    const bottom = height-Number.parseFloat(style.bottom);
    const y = bottom-h;
    return [width-w-inset,y,width-inset,bottom];
  }

  function drawMarker(event,x,y,active) {
    const {name,color,symbol:shape} = topics[event.topic];
    const group = add(markers,"g",{class:`marker${active ? " marker-active" : ""}`,role:"button",tabindex:"0",
      transform:`translate(${x} ${y})`,style:`--topic-color:${color}`, "data-event-id":event.id,
      "aria-label":`${event.title} · ${event.displayDate} · ${name}`, "aria-pressed":String(active)});
    if (timePeers && !active) group.classList.add("time-peer");
    add(group,"title",{},`${event.title} · ${event.displayDate}`);
    add(group,"circle",{r:15,fill:"transparent"});
    if (active) add(group,"circle",{class:"marker-ring",r:16});
    add(group,"circle",{class:"marker-outline",r:active ? 10 : 8});
    symbol(group,shape);
    return group;
  }

  function chapterFit(width,height) {
    const [w,s,e,n] = chapters[current.chapter].bounds;
    const inset = width < 560 ? 32 : 65;
    return Math.min((width-inset*2)/((e-w)*.83),(height-35)/(n-s));
  }

  function mapViewport() {
    const mapBox = svg.getBoundingClientRect();
    const {width,height} = mapBox;
    const bounds = element => {
      if (!element || element.hidden) return null;
      const box = element.getBoundingClientRect();
      return {left:box.left-mapBox.left,right:box.right-mapBox.left,
        top:box.top-mapBox.top,bottom:box.bottom-mapBox.top};
    };
    const caption = bounds(subtitle);
    const docked = evidenceCard.classList.contains("is-docked");
    const dock = docked ? bounds(evidenceCard) : null;
    const fitHeight = dock || (caption && width <= 620)
      ? Math.max(125,Math.min(dock?.top ?? height,caption?.top ?? height)-9) : height;
    return {width,height,fitHeight,caption,dock,docked,era:bounds(eraRail.querySelector("[aria-current]"))};
  }

  function getProjection(view = mapViewport()) {
    const {width,height,fitHeight,docked} = view;
    const cos = .83;
    if (isOverview()) {
      const [cx,cy] = [104,35.5];
      const sy = Math.min((width-28)/(64*cos),(fitHeight-23)/37);
      const sx = sy*cos, originY = fitHeight/2+6;
      return {width,height,sx,sy,docked,full:true,
        xy:([lon,lat]) => [width/2+(lon-cx)*sx,originY-(lat-cy)*sy],center:[cx,cy],
        bounds:[cx-width/(2*sx),cy-(height-originY)/sy,cx+width/(2*sx),cy+originY/sy]};
    }
    const sy = Math.max(chapterFit(width,fitHeight)*zoom,width/(44*cos),fitHeight/30);
    const sx = sy*cos;
    const originY = fitHeight/2;
    const dx = width/(2*sx), dy = originY/sy;
    const cx = Math.max(89+dx,Math.min(133-dx,center[0]));
    const cy = Math.max(17+dy,Math.min(47-dy,center[1]));
    return { width,height,sx,sy,docked,xy:([lon,lat]) => [width/2+(lon-cx)*sx,originY-(lat-cy)*sy],
      center:[cx,cy], bounds:[cx-dx,cy-(height-originY)/sy,cx+dx,cy+dy] };
  }

  function redraw() {
    if (!current || svg.clientWidth < 100) return;
    const view = mapViewport();
    projection = getProjection(view);
    overlayBounds = [view.caption,view.dock,view.era].filter(Boolean);
    svg.setAttribute("viewBox",`0 0 ${projection.width} ${projection.height}`);
    svg.dataset.view = projection.full ? "full" : "local";
    updateLocatorView();
    const peerLabels = comparisonLabels();
    drawGeography(peerLabels);
    drawAreas(peerLabels);
    drawModern();
    waterMotion = water.draw(waterLayer,projection.xy,waterDetail,{background:projection.full});
    drawLocationGuide();
    drawRoute(peerLabels);
    drawMarkers(peerLabels);
    paintPlayback();
  }

  function resetCamera() {
    const [w,s,e,n] = chapters[current.chapter].bounds;
    center = [(w+e)/2,(s+n)/2];
    zoom = 1;
    keepEventInView();
  }

  function keepEventInView() {
    const {xy,width,height} = getProjection();
    const [x,y] = xy(current.point);
    if (x < 32 || y < 30 || x > width-35 || y > height-36) center = [...current.point];
  }

  function stopCamera() {
    cancelAnimationFrame(animation);
    animation = undefined;
  }

  function followCue(immediate = false) {
    if (isOverview()) {
      stopCamera();
      redraw();
      return;
    }
    const [left,bottom,right,top] = chapters[current.chapter].bounds;
    const background = [(left+right)/2,(bottom+top)/2];
    const route = visibleRoute();
    const routePoints = route && cue !== undefined ? route.points : [];
    const waterPoint = !timePeers && waterDetail?.near;
    const points = [current.point,...(timePeers ?? comparison).map(peer => peer.point),
      ...(timePeers ? [] : routePoints),...(waterPoint ? [waterPoint] : [])];
    const longs = points.map(point => point[0]), lats = points.map(point => point[1]);
    const w = Math.min(...longs), e = Math.max(...longs), s = Math.min(...lats), n = Math.max(...lats);
    const [x,y] = [(w+e)/2,(s+n)/2];
    const focusPeers = comparison.length && tour.get(current.id)?.scene.focusPeers;
    const overview = cue === 2 && !routePoints.length && (!comparison.length || !focusPeers && snapshot() !== null);
    const nearby = cue === 2 && comparison.length && e-w < 1.2 && n-s < 1.2 &&
      Math.max(e-w,n-s) > .12;
    let destination = overview ? background : nearby ? [x,y] : [x*.85+background[0]*.15,y*.85+background[1]*.15];
    let targetZoom = overview ? 1 : nearby ? Math.min(4.6,(right-left)/(e-w+2),(top-bottom)/(n-s+1.8)) :
      Math.min(cue === 0 ? 1.38 : 1.58,(right-left)/(e-w+4),(top-bottom)/(n-s+3.5));
    const {width,height,fitHeight} = mapViewport();
    if (timePeers || focusPeers || (fitHeight < height && points.length > 1)) {
      const verticalInset = fitHeight < height ? 78 : 94;
      const fit = Math.min((width-88)/(Math.max(2,e-w)*.83),(fitHeight-verticalInset)/Math.max(1.5,n-s));
      destination = [x,y];
      targetZoom = Math.max(.5, Math.min(4.25,fit/chapterFit(width,fitHeight)));
    } else if (fitHeight < height) {
      destination = [x,y];
    }
    stopCamera();
    if (immediate || !projection || reducedMotion.matches) {
      center = destination;
      zoom = targetZoom;
      redraw();
      return;
    }
    const origin = projection.center, originalZoom = zoom, start = performance.now();
    const advance = now => {
      const progress = Math.min(1,(now-start)/620);
      const tween = 1-(1-progress)**3;
      center = origin.map((value,i) => value+(destination[i]-value)*tween);
      zoom = originalZoom+(targetZoom-originalZoom)*tween;
      redraw();
      if (progress < 1) animation = requestAnimationFrame(advance);
    };
    animation = requestAnimationFrame(advance);
  }

  function clampCenter() {
    center = [Math.max(91,Math.min(131,center[0])),Math.max(19,Math.min(45,center[1]))];
  }

  const selectMarker = (target) => {
    const marker = target.closest(".marker");
    if (marker) onSelect(marker.dataset.eventId);
  };
  svg.addEventListener("click", event => selectMarker(event.target));
  svg.addEventListener("keydown", event => {
    if (!event.target.closest(".marker") || !["Enter"," "].includes(event.key)) return;
    event.preventDefault();
    selectMarker(event.target);
  });
  svg.addEventListener("pointerdown", event => {
    if (!projection || projection.full || event.button !== 0 || event.target.closest(".marker")) return;
    stopCamera();
    gesture = { x:event.clientX, y:event.clientY, center:projection.center, sx:projection.sx, sy:projection.sy };
    svg.setPointerCapture(event.pointerId);
  });
  svg.addEventListener("pointermove", event => {
    if (!gesture) return;
    const dx = event.clientX-gesture.x, dy = event.clientY-gesture.y;
    if (Math.hypot(dx,dy) < 4) return;
    center = [gesture.center[0] - dx/gesture.sx,gesture.center[1] + dy/gesture.sy];
    clampCenter();
    svg.classList.add("is-dragging");
    redraw();
  });
  svg.addEventListener("lostpointercapture", () => {
    gesture = undefined;
    svg.classList.remove("is-dragging");
  });
  locatorFrame.addEventListener("click", () => {
    mapScale = isOverview() ? "local" : "full";
    followCue(true);
  });
  const resizeObserver = new ResizeObserver(redraw);
  resizeObserver.observe(svg);
  resizeObserver.observe(subtitle);

  return {
    setPlayback(seconds,length,showAll,{riverProgress,routeProgress = [],beat} = {}) {
      elapsed = seconds;
      sceneLength = length;
      preview = showAll;
      waterProgress = riverProgress;
      directionProgress = routeProgress;
      if (beat !== activeBeat) {
        activeBeat = beat;
        const previous = waterDetail;
        waterDetail = water.context(current,beat);
        if (waterDetail !== previous) water.summary(waterDetail,cue,timePeers);
        updateLocatorScene();
        if (waterDetail !== previous && !timePeers) followCue();
        else redraw();
        return;
      }
      paintPlayback();
    },
    refreshCallout(frameIndex) {
      const frameChanged = frameIndex !== evidenceFrame;
      evidenceFrame = frameIndex;
      if (!current || !projection) return;
      if (frameChanged && current.id === "shizhaishan") drawLocatorAreas();
      if (projection.docked !== evidenceCard.classList.contains("is-docked")) followCue();
      else redraw();
    },
    show(event, items, withRegions, withModern, nextCue, nextTimePeers, frameIndex) {
      const changeChapter = sceneKey !== event.chapter;
      const changeEvent = current?.id !== event.id;
      const changeCue = cue !== nextCue;
      const changeRegions = showRegions !== withRegions;
      const changeTime = timePeers !== nextTimePeers && (!timePeers || !nextTimePeers ||
        timePeers.length !== nextTimePeers.length || timePeers.some((peer,index) => peer !== nextTimePeers[index]));
      current = event;
      filtered = items;
      showRegions = withRegions;
      showModern = withModern;
      cue = nextCue;
      timePeers = nextTimePeers;
      if (changeEvent || changeCue) activeBeat = undefined;
      const changeFrame = evidenceFrame !== frameIndex;
      evidenceFrame = frameIndex;
      const scene = tour.get(current.id)?.scene;
      showEvidenceRoute = scene?.showEvidenceRoute !== false;
      const scenePeers = (cue === 1 ? scene?.evidencePeers : cue === 2 ? scene?.peers : null) ?? [];
      const scenePlaces = (cue === 1 ? scene?.evidencePlaces : cue === 2 ? scene?.places : null) ?? [];
      comparison = [...scenePeers.map(id => byId.get(id)),...scenePlaces];
      if (!comparison.length && cue === 2 && !timePeers && !snapshot()) {
        const nearby = (window.PRE_QIN_PLACES.get(event.id)?.ids ?? []).map(id => byId.get(id));
        comparison = nearby.filter(peer => peer !== event && Math.hypot(peer.point[0]-event.point[0],peer.point[1]-event.point[1])>.4)
          .sort((a,b) => Math.abs(a.year-event.year)-Math.abs(b.year-event.year)).slice(0,2);
      }
      const route = visibleRoute();
      const comparesPlaces = !timePeers && comparison.length > 0 && (!route?.speech || route.keepLinks);
      document.querySelector("#compare-legend").hidden = !comparesPlaces;
      document.querySelector("#time-legend").hidden = !timePeers;
      document.querySelector("#route-legend").hidden = !route && !comparesPlaces;
      document.querySelector("#route-label").textContent = route?.speech ? route.label : "历史方向或联系";
      document.querySelector("#modern-legend").hidden = !showModern;
      legend.parentElement.hidden = !showRegions || Boolean(timePeers);
      sceneKey = current.chapter;
      if (changeEvent || changeCue || changeTime || !locatorMotion) {
        waterDetail = water.context(event,activeBeat);
        water.summary(waterDetail,cue,timePeers);
      }
      if (changeEvent || changeCue || changeTime || changeRegions || !locatorMotion) updateLocatorScene();
      else if (changeFrame && current.id === "shizhaishan") drawLocatorAreas();
      if (!center || (changeChapter && cue === undefined)) resetCamera();
      if ((changeCue || changeEvent || changeTime) && (cue !== undefined || timePeers)) {
        elapsed = 0;
        waterProgress = undefined;
        directionProgress = [];
        followCue();
        return;
      }
      if ((changeCue || changeTime) && cue === undefined) {
        stopCamera();
        resetCamera();
      }
      if (changeEvent && !changeChapter && cue === undefined) keepEventInView();
      redraw();
    },
    zoom(factor) {
      if (!current) return;
      if (isOverview()) {
        mapScale = "local";
        followCue(true);
      }
      stopCamera();
      zoom = Math.max(.75,Math.min(4.25,zoom*factor));
      redraw();
    },
    locate() {
      if (!current) return;
      mapScale = "local";
      stopCamera();
      center = [...current.point];
      redraw();
    },
    reset() {
      if (!current) return;
      mapScale = "full";
      followCue(true);
    },
    startGuide() {
      mapScale = null;
    }
  };
};
