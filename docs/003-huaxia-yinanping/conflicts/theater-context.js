(() => {
  const atlas = window.ConflictAtlas;
  const events = new Map(atlas.events.map(event => [event.id, event]));
  atlas.chains = [
    { id: "all", label: "全部战事", start: -Infinity, end: Infinity, featured: "song-jin" },
    { id: "song", label: "宋辽夏金", start: 925, end: 1234, featured: "song-liao-chanyuan" },
    { id: "ming-qing", label: "明清交替", start: 1618, end: 1684, featured: "ming-qing-transition" },
    { id: "resistance", label: "抗战", start: 1931, end: 1945, featured: "sino-japanese-war-1937" }
  ];

  const cliopatria = ["Cliopatria v0.2.1 轮廓数据", "https://zenodo.org/records/23128623"];
  const shaoxing = ["《建炎以来系年要录》卷一四二 · 绍兴誓书", "https://www.congta.com/shu/c/097bf2d404e1"];
  const naturalEarth = ["Natural Earth · 现代水系", "https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/"];
  const tanggu = ["1933年《塘沽停战协定》第一至四条", "https://history.state.gov/historicaldocuments/frus1931-41v01/d92"];
  const ichigo = ["美国陆军军事史中心 · 1944年4月日军控制概图", "https://history.army.mil/portals/143/Images/Publications/catalog/72-38.pdf#page=17"];
  const surrender = ["美国国家档案馆 · 日本签署投降书", "https://www.archives.gov/milestone-documents/surrender-of-japan"];
  const palette = {
    song: "#2e7061", frontier: "#976020", jin: "#754b80", ming: "#a45238", qing: "#356174",
    republic: "#356b74", occupation: "#b74d37", agreement: "#285181"
  };
  const area = (year, id, label, color) => ({ year, id, label, color: palette[color] });
  const northSong = year => area(year, "Northern Song", "北宋重建范围", "song");
  const liao = year => area(year, "Liao Dynasty", "辽重建范围", "frontier");
  const xia = (year, label = "西夏重建范围") => area(year, "Western Xia", label, "jin");
  const ming = year => area(year, "Ming Dynasty", "明重建范围", "ming");
  const qing = year => area(year, "Qing Dynasty", "清重建范围", "qing");
  const laterJin = (year, label) => area(year, "Later Jin Dynasty", label, "qing");
  const republic = year => area(year, "Republic of China", "国民政府方面重建范围", "republic");
  const japan = year => area(year, "Empire of Japan", "日本帝国及占领区重建范围", "occupation");
  const areaLayer = (title, areas, note, sources = []) => ({ title, areas, note, sources: [cliopatria, ...sources] });
  const phase = (date, summary, label) => ({ date, summary, label });
  const state = (status, holder) => ({ status, holder });
  const site = (name, lon, lat, before, during, after) => ({ name, lon, lat, before, during, after });
  const held = holder => state("held", holder);
  const occupied = holder => state("occupied", holder);
  const restored = holder => state("restored", holder);

  function addLayer(id, side, layer) {
    const phaseData = events.get(id)?.control?.[side];
    if (phaseData) phaseData.layers = layer;
  }

  events.get("song-liao-chanyuan").control = {
    before: phase("979年宋取太原后", "北宋结束北汉政权，燕京仍为辽南京。", "对峙早期"),
    during: phase("1004年澶州交锋", "辽军深入河北，宋辽在澶州前线对峙。"),
    after: phase("1005年盟约落实", "双方维持当时的边界格局，辽军随后北撤。"),
    sites: [
      site("辽南京（燕京）", 116.34, 39.88, held("辽南京"), held("辽"), held("仍属辽")),
      site("澶州", 115.04, 35.75, held("北宋河北南端军事节点"), held("辽军抵近，宋军守城"), held("仍属北宋，辽军北撤")),
      site("开封", 114.35, 34.80, held("北宋都城"), held("北宋朝廷据地"), held("仍为北宋都城"))
    ],
    bounds: [108, 33, 122, 45],
    note: "燕云归属与澶州是否失守是两件事。盟约要求双方守界，前线撤退没有使澶州易手。澶州按今濮阳一带定位。"
  };
  addLayer("song-liao-chanyuan", "before", areaLayer("979年 · 宋辽区域轮廓", [northSong(979), liao(979)], "当年切片用于看燕山与中原的相对范围。"));
  addLayer("song-liao-chanyuan", "after", areaLayer("1005年 · 宋辽区域轮廓", [northSong(1005), liao(1005)], "源图覆盖990至1039年，宜与澶州交涉和撤军的点位记录对读。"));
  addLayer("yongxi-northern-expedition", "before", areaLayer("986年前后 · 宋辽区域轮廓", [northSong(986), liao(986)], "北宋与辽的原图均覆盖980至989年。临时进入云、应等州的情况见战中点位。"));

  events.get("song-xia-qingli").control = {
    before: phase("1037年", "北宋据陕北诸州，党项政权已控制兴庆及河西多处。"),
    during: phase("1040—1042年边战", "延州、好水川和定川寨等地方交战，攻守回合见各战役。"),
    after: phase("1044年庆历和议", "交战暂息，主要州府管辖格局延续。"),
    bounds: [100, 32.2, 113, 42],
    sites: [
      site("兴庆府", 106.27, 38.47, held("李元昊治所一带"), held("西夏都城"), held("继续为西夏所辖")),
      site("延州", 109.49, 36.59, held("北宋延州"), held("西夏军来攻，延州城继续由宋军控制"), held("继续属北宋")),
      site("渭州", 107.06, 35.54, held("北宋渭州"), held("宋方泾原战区治所"), held("继续属北宋"))
    ],
    note: "州府轮廓适合看两方管辖大势。和议与寨堡、山口互相争夺按不同尺度读取。好水川与定川寨另有对照。"
  };
  addLayer("song-xia-qingli", "before", areaLayer("1037年 · 党项建国前后所据区域", [northSong(1037), xia(1037, "党项政权范围（源库归为西夏）"), liao(1037)], "元昊1038年称帝。用1037年切片观察此前已经形成的控制格局。"));
  addLayer("song-xia-qingli", "after", areaLayer("1044年 · 庆历和议前后的大势", [northSong(1044), xia(1044), liao(1044)], "各色面的源图横跨若干年。具体寨堡易手与军队撤离参见分战役资料。"));
  addLayer("yuanfeng-western-xia-wars", "after", areaLayer("1082年 · 宋夏边境的区域轮廓", [northSong(1082), xia(1082)], "源图采用长期政治范围。短期军队推进和灵州、永乐城的战况依照图下地点记录读。"));
  addLayer("song-jin", "after", areaLayer("1142年 · 和议后的宋金区域轮廓", [area(1142, "Southern Song", "南宋重建范围", "song"), area(1142, "Great Jin", "金重建范围", "jin"), xia(1142)], "源图是概化轮廓。淮水实地参照与西界条文另见绍兴划界条目。", [shaoxing]));

  const huaiPaths = window.GEO_BASE.rivers.filter(river => river.name === "Huai").map(river =>
    river.path.filter(([lon]) => lon >= 115.41 && lon <= 116.522)
  ).filter(path => path.length > 1);
  events.get("shaoxing-border-demarcation").control.during.date = "1141年 · 绍兴十一年十一月";
  addLayer("shaoxing-border-demarcation", "after", {
    title: "1141—1142年 · 绍兴誓书淮水条款",
    lines: [{ label: "淮水中流参照 · 今淮滨至颍河入淮口附近", color: palette.agreement, paths: huaiPaths }],
    note: "按誓书记载的淮水中流取一段今河道作定位。下游改道及川陕西界另有考证。西段界点和交割见表格及1142年文书。",
    sources: [shaoxing, ["《建炎以来系年要录》卷一四六 · 西界交割", "https://zh.wikisource.org/wiki/建炎以來繫年要錄/卷146"], naturalEarth]
  });

  addLayer("dalinghe-siege", "before", areaLayer("1630年 · 辽西交战前的区域轮廓", [ming(1630), laterJin(1630, "后金重建范围")], "用邻近年份看辽西与盛京的相对位置。筑城、突围与守军结局见阶段点位。"));

  const transition = events.get("ming-qing-transition").control;
  transition.bounds = [98, 22, 126, 44];
  transition.during = phase("1645年春 · 弘光政权失守前", "清已在北京建都，弘光政权仍以南京为中心。四川同时有大西等地方势力。");
  transition.sites[0].during = state("captured", "清已入北京。大顺在1644年春曾先入京，后撤离");
  transition.sites[1].during = state("captured", "清入关后已据有山海关");
  transition.sites[2].during = held("明方地方军政力量仍在，随后发生进一步重组");
  transition.sites.push(site("南京", 118.8, 32.05, held("明朝南京"), held("弘光政权治所，六月易手"), state("captured", "1645年清军入南京，1662年仍属清")));
  transition.note = "战中图取1645年春。北京在甲申年先后由明、大顺、清控制。各图仅显示选定政权，四川大西及各地战线须结合分条阅读。";
  addLayer("ming-qing-transition", "before", areaLayer("1643年 · 明与关外清", [ming(1643), laterJin(1643, "关外清重建范围")], "用甲申剧变前一年比较两方范围。源库继续使用后金条目名。辽西的宁远此时尚有明军，独立条目保留其实际撤军日期。"));
  addLayer("ming-qing-transition", "during", areaLayer("1645年春 · 北京与南京两个统治中心", [qing(1645), area(1645, "Southern Ming", "南明早期重建范围", "ming")], "源轮廓覆盖1645至1647年，图中取其与南京失守前相符的阶段阅读。边缘的控制深浅及大西另据文献。"));
  addLayer("ming-qing-transition", "after", areaLayer("1662年 · 清与郑氏据地", [qing(1662), area(1662, "Southern Ming", "郑氏据地（源库南明条目）", "ming")], "永历政权在1662年结束，郑氏继续经营台湾。清郑在澎湖、台湾的进一步交接发生于1683至1684年。"));

  const tangguLine = [[115.974,40.456],[116.231,40.221],[116.525,40.153],[116.655,40.129],[116.661,39.908],[117.004,39.764],[117.31,39.72],[117.500,39.630],[117.763,39.462],[117.813,39.321]];
  addLayer("great-wall-tanggu-1933", "before", areaLayer("1931年 · 热河失守以前的区域参照", [republic(1931), japan(1931)], "源图取1931年。1932年伪满洲国成立后至1933年热河失守前的战区实况见地点记录。"));
  addLayer("great-wall-tanggu-1933", "after", {
    title: "1933年5月31日 · 塘沽协定撤军限制",
    areas: [republic(1933), japan(1933)],
    lines: [{ label: "中方撤军限制线 · 条文地名连线", color: palette.agreement, paths: [tangguLine], waypoints: true }],
    note: "蓝线按延庆、昌平、高丽营、顺义、通州、香河、宝坻、林亭口、宁河旧城、芦台的顺序，用今地定位。中方军队退到线以西、以南。日军约退至长城线，两线间由中国警察维持治安。色面另取1933年区域重建。",
    sources: [tanggu, cliopatria, ["中国国家博物馆研究 · 撤军与治安安排", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36325.shtml"], ["GeoNames · 林亭口、宁河旧城、芦台地名", "https://www.geonames.org/search.html?country=&q=tianjin"]]
  });
  events.get("great-wall-tanggu-1933").control.bounds = [115.25, 38.8, 120, 41.5];

  const resistance = events.get("sino-japanese-war-1937");
  resistance.control = {
    before: phase("1936年 · 全面战争爆发前", "华北、华东、中南各节点仍为中国方面所控制。日本通过伪满洲国控制东北。"),
    during: phase("1944年夏秋 · 桂柳失陷前", "平津、南京、武汉等地已被日军占领，湖南战事使日占范围向南推进。"),
    after: phase("1945年受降及1946年接收后", "日本投降，原占领区的接收进度各异。东北历经苏军进入和战后接收，局势与关内不同。"),
    bounds: [99, 21, 129, 43],
    sites: [
      site("沈阳", 123.43, 41.81, occupied("日本控制下的伪满洲国辖地"), occupied("仍在伪满洲国辖地"), restored("1945年苏军入城，1946年国民政府接管")),
      site("北平", 116.40, 39.91, held("中国方面管辖"), occupied("1937年7月底失守"), restored("1945年中国方面在平津接收、受降")),
      site("南京", 118.80, 32.06, held("国民政府所在地"), occupied("1937年12月失守"), restored("1945年9月举行中国战区受降仪式，随后接收")),
      site("武汉", 114.30, 30.58, held("中国方面管辖"), occupied("1938年10月武汉三镇先后失守"), restored("1945年受降接收")),
      site("长沙", 112.98, 28.20, held("中国方面管辖"), occupied("1944年6月失守"), restored("1945年湖南地区受降接收")),
      site("桂林", 110.29, 25.28, held("中国方面管辖"), held("1944年11月才失守"), restored("1945年7月日军撤出后恢复中国方面控制"))
    ],
    note: "色面供比较区域大势。日军占领的城镇、铁路据点与敌后根据地有交错。1944年切片在本图只读到桂柳失陷前，1946年色面之外的战后接收点仍可查表。"
  };
  addLayer("sino-japanese-war-1937", "before", areaLayer("1936年 · 全面战争前的控制格局", [republic(1936), japan(1936)], "日方色面在东北含由日方控制的伪满洲国，控制依据与台湾等殖民统治区有别。"));
  addLayer("sino-japanese-war-1937", "during", areaLayer("1944年 · 日军占领区的区域重建", [republic(1944), japan(1944)], "取与夏秋主要城市状态相符的阶段。色面以外仍有据点和敌后活动，11月桂柳占领请看豫湘桂条目。"));
  addLayer("sino-japanese-war-1937", "after", areaLayer("1946年 · 主要受降接收后的区域重建", [republic(1946)], "地图只显示源库的国民政府范围。日本已投降，未着色地区需分读苏军撤出、地方接收和随后内战。", [surrender]));
  addLayer("lugou-beiping-tianjin-1937", "before", areaLayer("1936年 · 平津战事前的区域参照", [republic(1936), japan(1936)], "平津在1937年7月失守。日军既有驻军及据点另见正文。"));
  addLayer("lugou-beiping-tianjin-1937", "after", areaLayer("1938年 · 平津失守后的区域参照", [republic(1938), japan(1938)], "取下一年源图看占领已扩展的范围。天津一带的易手与港口驻军见点位，细小控制区可能落在色面边缘。"));
  addLayer("ichigo-henan-guangxi-1944", "before", areaLayer("1943年 · 1944年攻势前的年图参照", [republic(1943), japan(1943)], "用上一年取样观察战区大势，1944年4月控制线可对照《China Defensive》原图。", [ichigo]));
  addLayer("yunnan-burma-counteroffensive-1944", "during", {
    title: "1944年8月 · 密支那攻克后的档案原图",
    note: "所附原件为战时敌我态势图。当前图采用正文可定位的节点，按据点核对收复日期。",
    sources: [["中国第二历史档案馆 · 密支那攻克后敌我态势图", "https://www.saac.gov.cn/zt/2014-09/15/content_67022.htm"]]
  });
  addLayer("yunnan-burma-counteroffensive-1944", "after", {
    title: "1943—1945年 · 滇西缅北战事原图",
    note: "要图记录战事经过。缅甸地点获解除日方占领后，中国部队其后分批撤回，行政安排按正文分读。",
    sources: [["中国第二历史档案馆 · 滇西缅北之战经过要图", "https://www.saac.gov.cn/zt/2014-09/15/content_67040.htm"]]
  });

  const links = [
    ["song-liao-chanyuan", "song-xia-qingli", "song-jin"],
    ["song-jin", "shaoxing-border-demarcation", "caishi-longxing-peace", "kaixi-northern-expedition"],
    ["late-ming-liaodong", "ming-qing-transition"],
    ["ming-qing-transition", "zheng-dutch-taiwan", "penghu-qing-zheng"],
    ["manchuria-invasion", "sino-japanese-war-1937"],
    ["sino-japanese-war-1937", "great-wall-tanggu-1933", "ichigo-henan-guangxi-1944"]
  ];
  for (const ids of links) {
    for (const id of ids) {
      const event = events.get(id);
      if (event) event.related = [...new Set([...(event.related || []), ...ids.filter(other => other !== id && events.has(other))])];
    }
  }
})();
