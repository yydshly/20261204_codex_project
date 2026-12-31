(() => {
  const point = (name, lon, lat, owner, note) => ({ name, lon, lat, owner, note });
  const polity = (id, name, color, extra) => ({ id, name, color, ...extra });
  const map = (year, label, polities, places, description) => ({
    year: String(year), label, polities, places, description, coreIds: polities.slice(0, 2).map(item => item.id)
  });
  const history = (title, id, type = "story") => ({ title, href: "../index.html#" + type + "/" + id });
  const source = (title, page) => ({ title, url: "https://zh.wikisource.org/zh-hans/" + page });
  const clio = { title: "Cliopatria v0.2.1 · 年例疆域数据", url: "https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1" };
  const chapters = window.TERRITORY_CHAPTERS;
  const find = id => chapters.find(chapter => chapter.id === id);
  const westHan = polity("Han Dynasty", "西汉", "#b65a35");
  const eastHan = polity("Han Dynasty", "东汉", "#b65a35");
  const luoyang = point("洛阳", 112.62, 34.73, "政治中心", "东汉与西晋均以洛阳为都。");
  const changan = point("长安", 108.88, 34.34, "关中政治中心", "从关中看西汉与唐朝各自建立后的统治重心。");
  const jin = polity("Western Jin", "西晋", "#216e86");
  const wu = polity("Eastern Wu", "孙吴", "#37734b");
  const tang = polity("Tang Dynasty", "唐", "#ac6641");
  const sui = polity("Sui Dynasty", "隋", "#366a89");
  const taiyuan = point("晋阳", 112.48, 37.73, "李渊起兵地", "617年，李渊从晋阳起兵，随后进入关中。");
  const mongol = polity("Mongol Empire", "大蒙古国", "#705399");
  const mongolReference = { ...mongol, name: "蒙古诸政权合绘参照", shortName: "蒙古诸政权合绘",
    color: "#867c95", guideReference: true, note: "1272年源图用一个轮廓合绘蒙古诸政权。大都与中亚各汗国在分立中，合绘范围只供同期方位参照。" };
  const song = polity("Southern Song", "南宋", "#be761b");
  const liaodong = point("盛京", 123.45, 41.8, "清初政治中心", "皇太极于1636年在盛京称帝，改国号大清。");

  find("three-kingdoms").shortTitle = "三国鼎立";
  find("three-kingdoms").maps[1].label = "250年 · 三国鼎立（魏、蜀、吴）";
  find("strait-government").shortTitle = "新中国成立与两岸分治";
  for (const snapshot of find("five-dynasties-923").maps) {
    snapshot.polities.find(polity => polity.id === "Liao Dynasty").name = "契丹（辽）";
  }
  find("qing-northwest").maps[0].polities.find(polity => polity.id === "Dzungar Khanate").compactLabel = "准噶尔";

  function add(before, record) {
    const { people, change, causes, shift, tags, hud, ...chapter } = record;
    chapters.splice(chapters.indexOf(find(before)), 0, {
      ...chapter, changeSummary: change, causeTags: tags, causeBrief: causes, chinaShift: shift,
      sources: [...chapter.sources, clio]
    });
    window.TERRITORY_CONTEXT[chapter.id] = { people, change, causes, shift, tags, hud, neighbors: record.neighbors };
  }

  add("han-hexi", {
    id: "western-han-founding", act: 1, era: "秦楚汉", date: "前206—前202年", shortTitle: "楚汉相争与西汉建立",
    title: "从楚汉分立到西汉建立", bounds: [96, 22, 128, 42],
    maps: [
      map(-203, "前203年 · 楚汉相争", [polity("Han", "刘邦 · 汉", "#b65a35"), polity("Western Chu", "项羽 · 西楚", "#537497")],
        [point("彭城", 117.19, 34.27, "西楚政治中心"), point("荥阳", 113.44, 34.80, "楚汉相持地区")],
        "秦亡后多方争衡，图中只高亮楚汉两方。荥阳一带是争夺中原的重要通道。"),
      map(-202, "前202年 · 汉建立", [westHan, polity("Nanyue", "南越", "#287660"), polity("Xiongnu", "匈奴", "#665598")],
        [changan, point("定陶一带", 115.57, 35.08, "刘邦即帝位地区")],
        "汉军击败项羽后，刘邦即帝位，政权重心最终落在关中。诸侯王与郡县仍并行，南越另自成国。")
    ],
    people: [{ name: "刘邦", role: "灭楚建汉" }, { name: "项羽", role: "主西楚，与汉相争" }],
    neighbors: [
      { name: "古朝鲜", lon: 125.75, lat: 39.14, note: "此处定位辽东以东及朝鲜半岛北部一带的古朝鲜。" },
      { name: "匈奴", lon: 109.4, lat: 43.2, note: "北部草原上的匈奴在汉初形成重要的外部力量。" }
    ],
    tags: ["楚汉相争", "关中", "郡国并行"], change: "秦亡后，楚汉等势力争夺旧疆。前202年刘邦击败项羽建立汉，长安后来成为政治中心。",
    causes: "关中能供给汉军，荥阳与中原交通则决定楚汉能否维持东西联系。南越、匈奴仍在汉廷直接管辖之外。",
    shift: "汉承接秦的郡县框架，同时封建诸侯王，新的统一政权逐步调整内外边界。",
    lead: "先看楚汉各据一方，再对照前202年的汉和南越。", cause: "秦亡后项羽分封诸侯，刘邦由汉中进入关中，再与项羽争夺中原。",
    effect: "郡县与诸侯国并存。各地并入的是同一个王朝框架，地方治理方式仍有差别。",
    aside: { label: "定都与供给", text: "洛阳靠近中原战场，长安则依托关中粮源和关塞。建国与最终定都应分别看。" },
    limits: "年例概示楚汉势力与建国后的王朝范围。前203年的着色集中在楚汉两方，不能读成当时仅有两个政权。",
    hud: { centre: "刘邦 · 汉／项羽 · 西楚", trend: "楚汉分合", extent: "关中与中原连成一体，岭南仍有南越。" },
    sources: [source("《史记》高祖本纪","史記/卷008"), source("《史记》项羽本纪","史記/卷007")],
    related: history("秦汉大一统","qin-han","era")
  });

  add("three-kingdoms", {
    id: "eastern-han-restoration", act: 1, era: "新末至东汉", date: "9—36年", shortTitle: "刘秀重建东汉",
    title: "从新末群雄到东汉再统一", bounds: [98, 20, 126, 43],
    maps: [
      map(22, "22年 · 新末格局", [polity("Xin Dynasty", "新", "#8c7470")], [changan], "王莽以关中为中心，新末的各地起事陆续扩大。"),
      map(37, "37年 · 东汉完成统一以后", [eastHan], [luoyang, point("成都", 104.07, 30.66, "公孙述旧据地")],
        "刘秀以洛阳为都，陆续解决多股地方势力。36年攻取成都，次年年图用来观察统一后的范围。")
    ],
    people: [{ name: "王莽", role: "代汉建新" }, { name: "刘秀", role: "在洛阳重建汉廷" }],
    tags: ["新末大乱", "洛阳", "再统一"], change: "王莽代汉后各地再起战乱。刘秀25年建立东汉，定都洛阳，36年平定割据巴蜀的公孙述。",
    causes: "河北和中原提供军政基础。洛阳能联络黄河、江淮和关中，逐步扩展到西北和巴蜀。",
    shift: "统一的州郡网络重建，中央的政治地理重心由长安移向洛阳。",
    lead: "对照新末的长安与东汉的洛阳，观察重新统一为何伴随都城东移。",
    cause: "新朝末年起事与割据交错。刘秀逐步控制河北与中原，随后平陇右、入四川。",
    effect: "许多战乱中各自为政的地区重新接入东汉的郡县治理。",
    aside: { label: "称帝与统一", text: "25年是建立政权的起点。到36年成都易手，统一才完成。" },
    limits: "前图采用22年新朝年例，后图采用37年东汉年例。没有逐一绘制其间短期地方政权。",
    hud: { centre: "东汉 · 洛阳", trend: "重新统一", extent: "东起中原，向陇右、巴蜀重建管辖。" },
    sources: [source("《后汉书》光武帝纪","後漢書/卷1上")],
    related: history("两汉的行政与边地","qin-han","era")
  });

  add("yongjia-southern-northern", {
    id: "western-jin-unification", act: 2, era: "三国末至西晋", date: "263—280年", shortTitle: "司马炎建晋与统一",
    title: "魏、蜀、吴先后结束，西晋短暂统一", bounds: [95, 20, 126, 43],
    maps: [
      find("three-kingdoms").maps[1],
      map(265, "265年 · 西晋与孙吴", [jin, wu], [luoyang, point("建业", 118.8, 32.05, "孙吴都城")],
        "263年魏灭蜀，265年司马炎代魏建晋，西晋承接北方与巴蜀。孙吴仍据长江中下游。"),
      map(283, "283年 · 西晋灭吴后的年例", [jin], [luoyang, point("建业故地", 118.8, 32.05, "280年孙吴投降地点")],
        "280年西晋灭吴。283年是源数据中孙吴色块消失后的年例，用于展示统一结果。")
    ],
    people: [{ name: "司马炎", role: "代魏建晋，灭吴统一" }],
    tags: ["魏灭蜀", "晋代魏", "晋灭吴"], change: "263年魏灭蜀，265年司马炎代魏建晋。280年晋灭吴，原先的三个统治区再次合为一个。",
    causes: "晋先取得巴蜀与长江上游，可沿江与北方多路兵马相接。建业易手后，南北政治版图合并。",
    shift: "洛阳再次成为统一政权的都城，之后的内乱与永嘉南渡很快打断这一局面。",
    lead: "同一视野对照250年三国、265年晋吴及灭吴后的年例。",
    cause: "魏先灭蜀。司马炎建立西晋后，晋朝承接北方与巴蜀的版图，最后进至建业。",
    effect: "长江由晋、吴之间的政治分隔转为王朝内部的交通干线。西晋的统一随后被内战与北方政局变化打断。",
    aside: { label: "年例的滞后", text: "280年发生灭吴。源数据中的吴轮廓到282年才结束，因此采用283年例作为灭吴后的对照。" },
    limits: "年例之间的跳转代表阶段性的管辖变化，战事只用城市标示。",
    hud: { centre: "西晋 · 洛阳", trend: "短暂统一", extent: "由北方和巴蜀向长江下游合并。" },
    sources: [source("《晋书》武帝纪","晉書/卷003")],
    related: history("三国两晋南北朝","three-jin-north-south","era")
  });

  add("tang-west", {
    id: "tang-founding", act: 3, era: "隋末唐初", date: "617—628年", shortTitle: "李渊建唐与隋末统一",
    title: "从晋阳起兵到唐初重建全国统治", bounds: [95, 19, 130, 45],
    maps: [
      map(617, "617年 · 隋末年例", [sui], [taiyuan, changan], "李渊从晋阳入关。源图画出隋的年例范围，地方起事以地点说明。"),
      map(623, "623年 · 建唐后仍有地方割据", [tang, { ...sui, name: "隋余势" }], [changan, point("江南", 120.12, 30.22, "地方割据仍未尽平")],
        "画出建唐后数年的年例。长安已经是唐朝的中枢，余下割据仍须继续整合。"),
      map(628, "628年 · 唐初整合后的年例", [tang], [changan, point("梁师都旧据地", 109.0, 38.0, "唐初最后一批割据据点")],
        "随着梁师都势力结束，隋末持续多年的主要割据基本平定。")
    ],
    people: [{ name: "李渊", role: "晋阳起兵，在长安建唐" }, { name: "李世民", role: "参与平定割据，继位后巩固疆域" }],
    tags: ["晋阳起兵", "关中", "割据再整合"], change: "李渊617年从晋阳入关，618年在长安建唐。主要割据至628年相继结束。",
    causes: "晋阳提供兵员，关中提供粮运和行政基础。长安立国后，仍需整合河北、江南和北部边地。",
    shift: "唐先重建内地的管辖，才有向西经营高昌和安西的条件。",
    lead: "在晋阳、长安与江南之间读唐初建国。下一章再看西域经营。",
    cause: "隋末多地起兵。李渊集团以关中为核心，李世民等先后参与平定多个地方势力。",
    effect: "内地行政重新联通，唐才更有条件投入经营边地。",
    aside: { label: "建国之后", text: "618年是唐朝建立的年份。图中的623年和628年用于观察后续统合。" },
    limits: "617年隋例与623年唐例之间未逐路绘制起兵与进军过程。在位更替、战事与版图年例分别标注。",
    hud: { centre: "唐 · 长安", trend: "唐初再合", extent: "自关中向华北与南方整合。" },
    sources: [source("《旧唐书》高祖本纪","舊唐書/卷1"), source("《旧唐书》太宗本纪","舊唐書/卷2")],
    related: history("唐太宗与贞观政治","tang-zhenguan")
  });

  add("yuan-unification", {
    id: "mongol-to-yuan", act: 4, era: "蒙古兴起与元建立", date: "1206—1271年", shortTitle: "蒙古兴起与忽必烈建元",
    title: "从统一草原到忽必烈建元", bounds: [62, 18, 133, 61],
    maps: [
      map(1206, "1206年 · 大蒙古国与南方诸政权", [mongol, polity("Great Jin", "金", "#9a403e"), song,
        polity("Western Xia", "西夏", "#346c9e"), polity("Kingdom of Dali", "大理", "#5c7842")],
        [point("斡难河流域", 111.5, 49.0, "蒙古兴起地区"), point("中都", 116.36, 39.88, "金朝都城")],
        "铁木真统一草原诸部。金、西夏、南宋和大理仍各据一方。斡难河点位只取流域参照。"),
      { ...map(1272, "1272年 · 大都与南宋并立", [
        mongolReference, song
      ], [point("大都", 116.39, 39.91, "忽必烈的政治中心"), point("襄阳", 112.15, 32.01, "南宋扼守汉水的城防"),
        point("临安", 120.16, 30.25, "南宋都城")],
        "橙色为仍由南宋统治的区域。紫灰虚边为蒙古诸政权合绘参照。忽必烈于1271年定国号大元。"),
        coreIds: ["Southern Song"] }
    ],
    people: [{ name: "铁木真", role: "统一蒙古诸部，建立大蒙古国" }, { name: "忽必烈", role: "定国号大元" }],
    neighbors: [
      { name: "高丽", lon: 126.56, lat: 37.97, note: "高丽以开京为都。蒙古南下改变了双方的政治关系。", keepNearAnchor: true, to: 0 },
      { ...window.TERRITORY_CONTEXT["yuan-unification"].neighbors.find(nearby => nearby.name === "高丽王廷 · 开京"), from: 1, to: 1 },
      { name: "日本（镰仓幕府）", lon: 139.55, lat: 35.32, note: "日本列岛由镰仓幕府主导武家政务，在元与高丽以东。" },
      { name: "大越（陈朝）", lon: 105.83, lat: 21.03, from: 1, note: "陈朝以升龙为中心，在岭南和云南以南。" }
    ],
    tags: ["草原整合", "金夏大理易手", "建元"], change: "1206年草原诸部归于铁木真。此后蒙古先后灭西夏与金、取大理，1271年忽必烈建元时南宋仍在。",
    causes: "草原整合后，蒙古向中原与西南扩张，忽必烈后来以大都为政治中心。1272年图的紫灰虚边合绘蒙古诸政权，大都点位标出元廷。",
    shift: "草原、中原和西南先发生整合。建国号之后，长江下游才最终并入元朝。",
    lead: "先看1206年草原与多个政权相邻，再看1271年定国号后的南北对峙。",
    cause: "蒙古对西夏、金、大理的征服发生在不同阶段。忽必烈建元后继续进攻南宋。",
    effect: "疆域扩展、建国号与南北统一有不同时间点。蒙古诸汗国亦逐渐形成各自的政治中心。",
    aside: { label: "色块的口径", text: "1272年例将元与其他蒙古诸汗国合绘。用它观察南宋仍在及蒙古势力分布，汗国关系须另查。" },
    limits: "斡难河点位标明流域方位。1272年例沿用 Cliopatria 广义蒙古轮廓，不把该范围一概认作元廷直辖。",
    hud: { centre: "忽必烈 · 大都一带／南宋 · 临安", trend: "元宋并立", extent: "北方先整合，南宋仍据江南。" },
    sources: [source("《元史》太祖本纪","元史/卷001"), source("《元史》世祖本纪","元史/卷007")],
    related: history("忽必烈定国号与元朝统一","kublai-dadu-xanadu")
  });
  const yuan = find("yuan-unification");
  yuan.maps.splice(1, 0, find("mongol-to-yuan").maps[1]);
  yuan.comparisonStart = 1;
  yuan.maps[2].label = "1300年 · 南宋旧境已归元";

  add("ming-qing", {
    id: "qing-founding", act: 5, era: "后金至清", date: "1616—1636年", shortTitle: "努尔哈赤建后金与皇太极建清",
    title: "清在入关以前就已建立", bounds: [101, 28, 136, 51],
    maps: [
      map(1619, "1619年例 · 后金与明", [polity("Later Jin Dynasty", "后金", "#3f687e"), polity("Ming Dynasty", "明", "#ad4b41")],
        [point("赫图阿拉", 124.83, 41.70, "后金兴起地区"), point("沈阳", 123.45, 41.8, "明军仍驻守"),
          point("辽阳", 123.18, 41.27, "明朝辽东重镇，1621年易手")],
        "努尔哈赤1616年建立后金。1619年例用于对照明与后金在东北的格局。"),
      find("ming-qing").maps[0],
      map(1636, "1636年 · 盛京建清，明仍在关内", [polity("Later Jin Dynasty", "清（原后金）", "#2b7861"), polity("Ming Dynasty", "明", "#ad4b41")],
        [liaodong, point("山海关", 119.76, 40.01, "关内外通道"), point("北京", 116.39, 39.91, "明朝都城")],
        "皇太极改国号为大清时，东北与关内还未纳入同一朝廷。")
    ],
    people: [{ name: "努尔哈赤", role: "建立后金" }, { name: "皇太极", role: "在盛京称帝，改国号大清" }],
    tags: ["辽东", "盛京", "国号更替"], change: "努尔哈赤1616年建后金，皇太极1636年在盛京称帝改国号大清，明仍在北京。",
    causes: "后金由建州势力发展为东北政权，控制辽东部分重镇。山海关一带仍连接两个分属不同政权的空间。",
    shift: "清的建立早于1644年入关，改国号与统治中心进入北京是两次不同转折。",
    lead: "先找赫图阿拉和盛京，再向西南找山海关与明朝的北京。",
    cause: "后金在东北整合军政力量。皇太极改国号时，清已形成关外政治中心。",
    effect: "1636年清与明仍在不同范围内治理。八年后才发生清军入关与北京易手。",
    aside: { label: "沿用轮廓", text: "原始库把1636年归入后金序列，这里按当年国号标注为清。" },
    limits: "1619年例用于追溯后金早期格局。1636年只按当时易名区分，未套用1644年以后的清朝范围。",
    hud: { centre: "清 · 盛京／明 · 北京", trend: "关内外并立", extent: "在东北建国，尚未进入北京。" },
    sources: [source("《清史稿》太祖本纪","清史稿/卷1"), source("《清史稿》太宗本纪","清史稿/卷3")],
    related: history("明清易代中的北京与扬州","qing-transition")
  });

  const redCliffsInset = { bounds: [101.5,27,116.3,33.7], anchor: [113.88,29.88], label: "巴蜀与长江中游", guide: true };
  const northChina = {
    name: "曹操 · 北方", color: "#3e6a94", anchor: [114.4,37.4],
    coordinates: [[110.2,34.3],[112.1,36.9],[114.9,39.0],[117.2,39.4],[119.9,37.9],[119,35.6],[117,33.9],[114.2,32.8],[112,33.2]],
    note: "显示曹操控制的北方核心区。208年刘琮投降后，曹军控制到荆州北部一线；北方色块只标中原、河北大致方位。"
  };
  const jiangdong = {
    name: "孙权 · 江东", color: "#ad5a32", anchor: [119.2,28.7],
    coordinates: [[115.3,28.8],[116.7,30.5],[118.4,31.9],[120.5,31.3],[121.4,29.8],[120.4,28],[117.7,27.5]],
    note: "以长江下游南岸和江东诸郡定位孙权的立足地。"
  };
  const yizhou = {
    name: "刘璋 · 益州", color: "#866c49", anchor: [104.7,30.9],
    coordinates: [[102.75,30.2],[103.5,31.65],[105.3,32.25],[106.7,31.4],[107.6,30.35],[106.7,29.2],[104.6,28.75],[103.2,29.1]],
    note: "以四川盆地定位益州核心区。赤壁时成都仍由刘璋统治，汉中另有张鲁。"
  };
  const liuBeiYizhou = { ...yizhou, name: "刘备 · 益州", color: "#377562",
    note: "214年刘备取代刘璋领益州，图中显示成都及四川盆地核心。" };
  const jingzhou = {
    name: "荆州争夺地带", color: "#775b82", anchor: [110.9,29.55], disputed:true,
    coordinates: [[110.4,29.6],[110.8,31.05],[111.65,32.35],[113,31.85],[114.7,30.9],[114.7,29.9],[113.9,29],[112.4,28.85]],
    note: "标出襄阳、江陵、赤壁所在的联系带。刘琮降曹后，刘备在夏口附近与孙权结盟；战后相关郡县仍反复易手。"
  };
  const redPlaces = [
    { ...point("赤壁江段", 113.88, 29.88, "赤壁之战所在地区"), detailOnly: true },
    point("襄阳", 112.14, 32.05, "曹军进入荆州北部的要地"),
    { ...point("夏口一带", 114.31, 30.59, "刘备一度驻留"), detailOnly: true }
  ];
  const hanzhong = {
    name: "曹操 · 汉中", color: northChina.color, anchor: [107.03,33.07],
    coordinates: [[105.88,32.8],[106.6,33.28],[107.52,33.35],[108.12,32.96],[107.42,32.69],[106.6,32.62]],
    note: "以汉中盆地定位其核心范围。215年曹操取张鲁所据汉中，219年刘备攻取。"
  };
  const jingCounties = [
    point("南郡 · 江陵", 112.23, 30.33, "215年归刘备，219年孙权取得江陵等据点"),
    point("武陵一带", 111.70, 29.04, "215年议和后归刘备"),
    { ...point("零陵一带", 111.62, 26.23, "215年议和后归刘备"), detailOnly: true },
    point("江夏一带", 114.31, 30.59, "215年协议中江夏等郡归孙权，点位概示郡域"),
    point("长沙一带", 112.98, 28.20, "215年议和后归孙权"),
    { ...point("桂阳一带", 113.03, 25.77, "215年议和后归孙权"), detailOnly: true }
  ];
  const jingzhouWest = { name: "刘备 · 荆州西部据点", color: liuBeiYizhou.color, anchor: [111.35,29.28],
    coordinates: [[110.53,29.31],[111.2,30.68],[112.56,30.68],[112.66,29.55],[111.69,28.62]],
    note: "标出南郡、武陵方向的地理核心，以郡名说明215年后归属。" };
  const jingzhouEast = { name: "孙权 · 荆州东部据点", color: jiangdong.color, anchor: [113.75,28.0],
    coordinates: [[112.77,28.24],[113.78,30.52],[114.79,30.34],[114.52,29.47],[113.31,27.76]],
    note: "标出江夏、长沙附近的地理核心，以郡名说明215年后归属。" };
  const jingzhouTaken = { ...jingzhouWest, name: "孙权 · 江陵一带", color: jiangdong.color,
    note: "219年孙权夺取江陵、公安等原由关羽方面控制的据点，示意区域以江陵一带定位。" };
  const jingAt = (year, label, west, north, places, description) => ({
    map: { ...map(year,label,[],places,description), contextExclude:["Han Dynasty","Cao Cao","Eastern Wu"], controlZones:[northChina,jiangdong,liuBeiYizhou,north,west,jingzhouEast] },
    hud: { centre:"汉中、荆州决定巴蜀与江东的接壤", trend:"州郡易手", extent:description }
  });
  const northZhou = polity("Northern Zhou","北周","#596d94");
  const northQi = polity("Northern Qi","北齐","#916240");
  const chen = polity("Chen Dynasty","陈","#37725e");
  const ye = point("邺",114.62,36.33,"北齐都城","577年北周取邺，北齐灭亡。点位按今临漳邺城遗址附近定位。");
  const jiankang = point("建康",118.8,32.05,"陈朝都城");
  const northSplit = map(576,"576年 · 北周、北齐与陈",[northZhou,northQi,chen],[changan,ye,jiankang],
    "北周在西，北齐在东，陈以建康为都，仍在南方。");
  const northUnited = map(577,"577年 · 北周灭齐后的格局",[northZhou,chen],[changan,{...ye,owner:"北周 · 北齐旧都"},jiankang],
    "北齐并入北周，南方的陈仍在。旧线只对照北齐轮廓。");
  const suiReunion = find("sui-reunion");
  suiReunion.maps.unshift(northSplit, { ...northUnited, previousPolities: ["Northern Qi"] });
  suiReunion.demoSequence = true;
  window.TERRITORY_CHANGE_AREAS["han-hexi"]["0-1"].push(...window.TERRITORY_GUIDE_NANYUE_AREAS);
  const [qinStates,qinLingnan] = find("qin-unification").maps;
  const qinUnited = map(-221,"前221年 · 六国并入秦的主体范围（合绘示意）",
    qinLingnan.polities,[point("咸阳",108.71,34.35,"秦都")],
    "将前250年七国年图与前210年秦图的重叠范围合绘，表示六国并入的主体。岭南另见后图。");
  const [fiveBefore] = find("five-dynasties-923").maps;
  const [songBefore] = window.TERRITORY_PHASE5_SONG.chapter.maps;
  const qingBefore = { ...find("qing-founding").maps[2],label:"1636年例 · 明在关内，清在辽东" };
  const nanming = map(1645,"1645年例 · 弘光政权失守前的格局",
    [polity("Qing Dynasty","清","#387563"),polity("Southern Ming","南明早期","#a14b47")],
    [point("北京",116.39,39.91,"清在北京建都"),point("南京",118.8,32.05,"弘光政权治所")],
    "用1645年例说明清与弘光政权并立，另一步以南京城点表现易手。");
  const cityTransfer = (year,label,from,city,owner,color,note) => ({
    ...from,year,label,contextYear:from.contextYear ?? from.year,coreIds:[],places:[
      { ...city, name: city.name+" · "+owner, owner, color, note }
    ],
    polities:from.polities.map(item => ({ ...item, name:item.name+"（前情）", shapeYear:from.year, guideReference:true })),
    description:"彩色城点表示事件发生后的归属，淡色轮廓仅作为前情参照。"
  });
  const beijingPoint = point("北京",116.39,39.91);
  const nanjingPoint = point("南京",118.8,32.05);

  Object.assign(window.TERRITORY_GUIDE_TRANSITION_MAPS, {
    "hexi-tang-before": { map:find("late-tang-contraction").maps[0],
      hud:{centre:"长安 · 陇右 · 河西",trend:"边军调动前",extent:"沿祁连山北侧向西，河西军镇接通中原与西域。"} },
    "five-923-before": { map:fiveBefore,
      hud:{centre:"中原、四川与江南诸政权",trend:"唐亡后分立",extent:"中原先后换朝，四川和江南仍有各自的政治中心。"} },
    "qin-seven-states": { map:qinStates, hud:{centre:"秦与东方六国",trend:"七国并立",extent:"关中是秦向东方扩张的起点。"} },
    "qin-after-six": { map:{ ...qinUnited, contextExclude:["Qin","Qi"] }, previousMap:qinStates, showFullPrevious:true,
      hud:{centre:"秦 · 咸阳",trend:"六国并入",tone:"unification",extent:"同色示意并六国主体，淡线保留七国旧界。"} },
    "qin-after-lingnan": { map:qinLingnan, previousMap:qinUnited,
      hud:{centre:"岭南 · 南海与桂林",trend:"越岭设郡",tone:"expansion",extent:"以南岭为参照，比较六国统一与岭南扩展。"} },
    "yanyun-before-song": {
      map:{ ...fiveBefore, year:"923-yanyun", label:"923年例 · 燕云交割前的位置参照",
        polities:fiveBefore.polities.map(item => ({ ...item, shapeYear:"923" })),places:[],
        description:"按两座州城定位所说的燕云诸州。前情底色采用923年例。" },
      hud:{centre:"幽州与云州",trend:"交割前参照",extent:"两处重镇联系华北与北部山地，图上未划十六州合界。"}
    },
    "yanyun-after-transfer": {
      map:{ ...songBefore, label:"960年例 · 幽州与云州已在契丹辖下" },
      hud:{centre:"幽州与云州 · 契丹",trend:"燕云换手",tone:"split",extent:"两处重镇从中原政权北缘转入契丹辖下。"}
    },
    "red-cliffs-events": {
      inset: redCliffsInset,
      map: { ...map("208-events", "208年 · 赤壁前后各方势力示意", [], redPlaces,
        "色块示意各方核心与争夺地带。赤壁具体战场位置有不同说法。"),
        contextExclude: ["Han Dynasty","Cao Cao","Eastern Wu"],
        controlZones: [northChina, jiangdong, yizhou, jingzhou] },
      hud: { centre: "曹操 · 北方／孙权 · 江东／刘璋 · 益州", trend: "东汉末年", extent: "曹军进入荆州北部，孙刘联军在长江中游拒曹。" }
    },
    "liu-bei-yizhou": {
      inset: { ...redCliffsInset, label: "成都与荆州", anchor: [104.07,30.66] },
      map: { ...map("214-yizhou", "214年 · 益州核心易手示意", [],
        [point("成都", 104.07, 30.66, "刘璋出降，刘备取得成都")],
        "建安十九年刘璋出降。四川盆地示意易手核心，荆州带提示仍有争夺。"),
        contextExclude: ["Han Dynasty","Cao Cao","Eastern Wu"],
        controlZones: [northChina, jiangdong, liuBeiYizhou, jingzhou] },
      hud: { centre: "刘备 · 成都", trend: "益州易手", extent: "刘备有了西部立足地，荆州归属仍反复变化。" }
    },
    "jingzhou-215": jingAt("215-jingzhou","215年 · 孙刘重分荆州诸郡",jingzhouWest,hanzhong,jingCounties,
      "荆州部分郡县重新分属孙刘，汉中转入曹操控制。虚边示意部分核心。"),
    "hanzhong-219": jingAt("219-hanzhong","219年夏 · 刘备取得汉中",jingzhouWest,
      {...hanzhong,name:"刘备 · 汉中",color:liuBeiYizhou.color},[point("南郑一带",107.03,33.07,"219年刘备取得汉中"),...jingCounties],
      "先看当年夏季汉中易手，荆州的下一次重组在同年稍后。"),
    "jingzhou-219": jingAt("219-jingzhou","219年末 · 江陵、公安易手",jingzhouTaken,
      {...hanzhong,name:"刘备 · 汉中",color:liuBeiYizhou.color},
      [point("江陵",112.23,30.33,"孙权取得关羽在荆州的主要据点之一"),point("公安",112.23,30.06,"219年转入孙权控制"),point("南郑一带",107.03,33.07,"刘备控制下的汉中")],
      "刘备仍据巴蜀与汉中，孙权取得江陵、公安等原由刘备一方控制的据点。"),
    "sui-before-crossing": { map:suiReunion.maps[2], hud:{centre:"隋 · 长安 / 陈 · 建康",trend:"隔江对峙",extent:"587年例 · 隋在北，陈据江南"} },
    "north-split-576": { map:northSplit, hud:{centre:"长安 · 北周／邺 · 北齐／建康 · 陈",trend:"三方并立",extent:"北方东西分立，陈在长江下游。"} },
    "north-united-577": { map:northUnited, previousMap:{...northSplit,coreIds:["Northern Qi"]},showFullPrevious:true,
      hud:{centre:"北周 · 长安／陈 · 建康",trend:"北方先统一",extent:"北齐并入北周，南方陈仍在。"} },
    "nanjing-1645": { map:nanming,
      hud:{centre:"清 · 北京／南明弘光 · 南京",trend:"南北并立",extent:"清在北京，南明弘光政权仍在南京。"} },
    "nanjing-1645-captured": {
      map:cityTransfer("1645-nanjing","1645年 · 南京转入清（城点）",nanming,nanjingPoint,"清","#286653","清军取得南京，弘光政权覆亡。"),
      hud:{centre:"南京 · 清",trend:"南京易手",extent:"城点标明归属变化，底色保留失守以前的格局参照。"}
    },
    "nerchinsk-1689": {
      map:{ ...find("ming-qing").maps[1],label:"1700年例 · 尼布楚议界地点参照",places:[
        point("尼布楚",116.58,51.98,"今涅尔琴斯克","1689年清俄议约地点。")
      ],description:"1700年例作为方位参照。河流短线帮助定位，未重绘完整条约边界。" },
      hud:{centre:"清 · 俄国（尼布楚议界）",trend:"条约定界",tone:"treaty",extent:"对照议约地点和额尔古纳河。部分东段仍待再议。"} },
    "yuan-before-south": { map: find("mongol-to-yuan").maps[1], hud: { centre: "元宋 · 对峙", trend: "长江通道", extent: "从襄阳看沿江南下的方向。" } },
    "qing-before-entry": {
      map:qingBefore,
      hud: { centre: "明 · 北京／清 · 盛京", trend: "入关前参照", extent: "山海关连接仍分属不同政权的东北与华北。" }
    },
    "beijing-1644-shun": {
      map:cityTransfer("1644-shun","1644年 · 李自成入北京（城点）",qingBefore,beijingPoint,"大顺","#a76923","李自成率大顺军进入北京。"),
      hud:{centre:"北京 · 大顺",trend:"北京第一次易手",extent:"城点换色，底色仅用于认出入关以前的格局。"}
    },
    "beijing-1644-qing": {
      map:cityTransfer("1644-qing","1644年 · 清军进入北京（城点）",qingBefore,beijingPoint,"清","#286653","清军从山海关入关，随后进入北京。"),
      hud:{centre:"北京 · 清",trend:"北京第二次易手",extent:"看北京城点再次换色；江南仍需另看。"}
    }
  });

  const taiwan = find("taiwan-penghu");
  taiwan.defaultYear = 1;
  taiwan.playbackYear = 1;
  add("strait-government", {
    id: "republic-founding", act: 6, era: "清末民初", date: "1911—1912年", shortTitle: "辛亥革命与民国建立",
    title: "从清末管辖到共和国成立", bounds: [72, 15, 139, 54],
    maps: [window.TERRITORY_GUIDE_TRANSITION_MAPS["qing-ending"].map, find("modern-sovereign-china").maps[0]],
    people: [{ name: "孙中山", role: "在南京就任临时大总统" }, { name: "袁世凯", role: "参与南北议和，在北京接任" }],
    tags: ["武昌起义", "南北议和", "政体更替"], change: "武昌起义后多省宣布独立。1912年南京成立临时政府，随后清帝退位，袁世凯在北京就任。",
    causes: "地方响应迫使清廷面对新的政治力量。南北议和推动政体转为共和，各地实际管辖仍有差别。",
    shift: "对照南京、北京和边地，区分政府建立、法理表述与各地当时的实际治理。",
    lead: "先看退位以前的北京，再沿长江找到武昌与南京。",
    cause: "武昌起义与各省响应改变政局。孙中山就任、清帝退位、袁世凯接任分别发生在不同城市。",
    effect: "1912年建立共和国。领土继承的表述与地图所示各地实际管辖需分别阅读。",
    aside: { label: "同一张地图上的不同变化", text: "都城或中央政府迁转、法理上的主张与实际管辖有各自的时间线。" },
    limits: "用1910年和1912年年例对照，不逐月表示各地的独立、谈判与管辖过渡。",
    hud: { centre: "南京临时政府 → 北京", trend: "政体更替", extent: "对照内地各中心与当时的边地管辖。" },
    sources: [{ title: "中国国家博物馆 · 孙中山与临时政府文献", url: "https://www.chnmuseum.cn/Portals/0/web/zt/20161108sun-yat-sen/index.html" }],
    related: history("共和国成立后试行约法","republic-attempt")
  });

  window.TERRITORY_CHAPTER_HIGHLIGHTS = {
    "pre-qin-foundations": [{ name: "周平王", role: "王室东迁洛邑" }],
    "qin-unification": [{ name: "嬴政", role: "秦并六国，推行郡县" }],
    "han-hexi": [{ name: "刘彻", role: "汉武帝，推动经略河西与岭南" }, { name: "霍去病", role: "攻取河西据点" }],
    "three-kingdoms": [{ name: "曹丕", role: "220年建魏" }, { name: "刘备", role: "221年在成都称帝" }, { name: "孙权", role: "229年称帝，迁都建业" }],
    "yongjia-southern-northern": [{ name: "司马睿", role: "在建康建立东晋" }, { name: "拓跋焘", role: "北魏统一北方" }],
    "sui-reunion": [{ name: "杨坚", role: "建隋，继而灭陈" }],
    "tang-west": [{ name: "李世民", role: "平高昌、设西州" }, { name: "武则天", role: "恢复安西四镇" }],
    "late-tang-contraction": [{ name: "安禄山", role: "起兵，引发唐的边军内调" }],
    "five-dynasties-923": [{ name: "李存勖", role: "灭后梁，建后唐" }],
    "northern-song-unification": [{ name: "赵匡胤", role: "960年建立北宋" }, { name: "赵光义", role: "灭北汉，攻辽受挫" }],
    "song-jin": [{ name: "完颜阿骨打", role: "建立金" }, { name: "赵构", role: "重建宋廷，政治中心南迁" }],
    "yuan-unification": [{ name: "忽必烈", role: "灭宋后完成南北统一" }],
    "yuan-ming": [{ name: "朱元璋", role: "在南京建明" }, { name: "朱棣", role: "迁都北京" }],
    "ming-qing": [{ name: "多尔衮", role: "率清军入关" }, { name: "顺治帝", role: "清廷入主北京" }],
    "qing-northwest": [{ name: "乾隆帝", role: "清廷扩展至天山南北" }],
    "high-qing-frontiers": [{ name: "乾隆帝", role: "拓展西北军政体系" }, { name: "嘉庆帝", role: "1820年版图年例对应在位时期" }],
    "amur-frontier": [{ name: "奕䜣", role: "参与1860年中俄划界交涉" }],
    "late-qing-northwest": [{ name: "曾纪泽", role: "重议伊犁交还与西北界线" }],
    "taiwan-penghu": [{ name: "李鸿章", role: "清廷全权代表签订《马关条约》" }],
    "strait-government": [{ name: "毛泽东", role: "在北京宣布中华人民共和国中央人民政府成立" }, { name: "蒋介石", role: "迁台后恢复行使总统职权" }],
    "hong-kong-macao": [{ name: "邓小平", role: "提出以一国两制解决港澳问题" }]
  };

  window.TERRITORY_TICK_LABELS = {
    "pre-qin-foundations": "商周", "western-han-founding": "西汉", "three-kingdoms": "三国",
    "sui-reunion": "隋", "tang-founding": "唐", "northern-song-unification": "北宋",
    "mongol-to-yuan": "建元", "yuan-ming": "明", "qing-founding": "清", "qing-northwest": "西北",
    "amur-frontier": "东北", "republic-founding": "民国", "wartime-occupation": "抗战", "strait-government": "1949",
    "modern-sovereign-china": "当代"
  };
})();
