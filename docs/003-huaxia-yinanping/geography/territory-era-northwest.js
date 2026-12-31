(() => {
  const source = (title, url) => ({ title, url });
  const tarbagatai = source("《勘分西北界约记》原文 · 1864 年塔城签订", "https://zh.wikisource.org/wiki/塔城界约");
  const iliTreaty = source("《中俄改订条约》第一、五、七至九条 · 东京大学及政策研究大学院大学数据库", "https://worldjpn.net/documents/texts/pw/18810224.T1C.html");
  const iliMap = source("《故宫博物院院刊》 · 附《新疆收回伊犁八城中俄分界图》", "https://www.dpm.org.cn/Uploads/File/2020/04/27/u5ea6a5a4b1b3c.pdf#page=10");
  const fieldSurvey = source("《光绪条约》卷七 · 界牌与后续会勘记载", "https://www.shidianguji.com/book/CADAL02026507/chapter/1lmlotd63ec6h");
  const settlements = source("王荣煜 · 民国时期新疆霍尔果斯设县研究", "https://www.lsdlyj.com.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=54456");
  const cliopatria = source("Cliopatria v0.2.1 · 年图原始数据与许可", "https://github.com/Seshat-Global-History-Databank/cliopatria/tree/v0.2.1");
  const sources = [tarbagatai, iliTreaty, iliMap, fieldSurvey, settlements, cliopatria];

  const qing = { id: "Qing Dynasty", name: "清朝", shortName: "清", color: "#43866a" };
  const russia = { id: "Russian Empire", name: "俄罗斯帝国", shortName: "俄国", color: "#895e87" };
  const kokand = { id: "Khanate of Kokand", name: "浩罕汗国", shortName: "浩罕", color: "#a07a4f" };
  const place = (name, lon, lat, note, owner) => ({ name, lon, lat, note, owner });
  const balkhash = place("巴尔喀什湖", 75.41, 46.56, "湖东、湖东南与伊犁河下游一带，是对照清代西北外缘变化的重要地理参照。");
  const zaysan = place("斋桑湖", 83.86, 48.02, "1864年议定的湖东界线，在1881年条约第八条中列为须再次会勘的地段。");
  const tacheng = place("塔城", 82.99, 46.75, "旧称塔尔巴哈台。1864年清俄代表在这里签署《勘分西北界约记》。", "清朝");
  const ili = place("宁远城（伊宁）", 81.33, 43.92, "伊犁河谷的军政和屯垦重镇。俄军1871年占领伊犁，清方在新约议定后的1882年接收。", "清朝");
  const korgas = place("霍尔果斯河", 80.42, 44.22, "1881年条约第七条以该河至伊犁河汇口等处定西界，清俄随后分段勘界并设立界牌。", "界河位置参照");
  const kashgar = place("喀什噶尔", 75.99, 39.47, "1881年条约第九条另议勘查喀什噶尔西界，图上的线为年图概化。", "清朝");
  const kazakhs = { name: "哈萨克诸部 · 牧地", lon: 76.8, lat: 46.0, site: true, note: "草原部众在巴尔喀什湖周边及更东地带往来。驻牧、迁徙与国籍安排在不同时段的条约中另有规定。" };
  const { oldEdge, iliEdge, lossRings, occupiedRings, returnRings } = window.TERRITORY_NORTHWEST_EVIDENCE;
  const aqqubSource = source("国家民委 · 新疆各地的起事、阿古柏势力与俄军占领伊犁", "https://www.neac.gov.cn/seac/ztzl/xbz/lsyg.shtml");
  const oldLoss = {kind:"loss",label:"巴尔喀什湖东南与斋桑湖一带 · 外缘内缩",rings:lossRings,
    note:"对照1820年清朝旧外缘与1885年俄方轮廓，概示西北界约涉及的退缩方向。"};
  const heldIli = {kind:"occupation",label:"1871年 · 俄军占领伊犁河谷",rings:occupiedRings,
    note:"由1871年例较1860年例在伊犁河谷增加的俄方范围取样。斜纹概示军事占领范围。"};

  window.TERRITORY_PHASE5_NORTHWEST = {
    chapter: {
      id: "late-qing-northwest", act: 6, era: "晚清", date: "1864—1882年", shortTitle: "晚清西北勘界",
      title: "从巴尔喀什湖东南到霍尔果斯河，清俄如何定下西北新界",
      bounds: [68.5, 36.8, 92, 53.8],
      lead: "从巴尔喀什湖看向伊犁河上游，再找到塔城和斋桑湖。1864年塔城界约改变了西北外缘。俄军后来占领伊犁，1881年新约定下交还安排，并把河谷西段留给俄方。和前一章的东北合看，可以从山河和条文两条线索追踪晚清疆域的收缩。",
      maps: [
        { year: "1860", label: "1860年 · 塔城界约以前", polities: [qing, russia, kokand],
          places: [balkhash, zaysan, tacheng, ili, kashgar],
          description: "塔城界约签订前，西北边地有卡伦、牧地和多方势力。清代旧外缘伸向巴尔喀什湖东南，1860年的色块则显示清、俄、浩罕在当年重建的实际控制格局。" },
        { year: "1881", contextYear: "1885", label: "1885年例 · 1881年约定交还伊犁后的格局", polities: [qing, russia],
          places: [balkhash, ...[zaysan, tacheng, ili, korgas, kashgar].map(location => ({ ...location, detailOnly: true }))],
          description: "《中俄改订条约》订定交还伊犁主要地区，清方于1882年接收。霍尔果斯河以西等地留归俄国，斋桑湖以东、喀什噶尔西侧等地还须分段会勘。此图采用1885年例显示接收和勘界后的总体格局。" }
      ],
      cause: "1860年《中俄北京条约》规定了西段勘界的原则。1864年，双方在塔城签约，沿山岭、大河和常驻卡伦议定西北界线。1871年俄军乘新疆战乱占领伊犁。清军平定新疆后，清廷重新交涉，曾纪泽于1881年签订《中俄改订条约》。条文规定交还伊犁主要地区，由两国官员办理接收，并留西部一带给俄国。",
      effect: "从西北旧外缘退到新的条约边界后，原有牧地和往来路径转入不同管辖。1881年条约给愿意迁居俄国的伊犁居民一年期限，并规定两国另派官员划界。清廷于1882年接收伊犁，随后设界牌，1884年新疆建省。与东北划界对读，可以见到近代国界如何通过多次谈判、接收与分段勘验逐步成形。",
      aside: { label: "把图上的线与原件对照", text: "先找原图中的河谷和关卡，再看《中俄改订条约》第七至九条如何分别写霍尔果斯河、斋桑湖以东及喀什噶尔西侧。档案也记录了后续分段会勘和界牌设置。", href: iliMap.url, linkTitle: "看院刊所载伊犁分界图" },
      limits: "第一幅色块取 Cliopatria 的1860年重建，另用1820年例勾出旧外缘，便于区分较早边地范围与当时实际控制。第二幅以同一数据集的1885年例呈现1881年条约、1882年交还及后续勘界的结果。红纹是较早外缘与后期俄方范围的叠合差异，青纹定位俄军占领后复归清方的伊犁河谷。两种纹样和界线都经过地图概化，条约界桩和历史面积以专门界图核对。",
      sources,
      related: { title: "清廷早期怎样经营疆域", href: "../index.html#chapter/research-qing-governing-frontiers" }
    },
    context: {
      hud: { centre: "清廷 · 北京 / 伊犁将军驻地", trend: "─ 勘界与交还", tone: "treaty", extent: "东至天山北麓 · 南接帕米尔 · 西接霍尔果斯 · 北临阿尔泰" },
      views: { 0: { centre: "清廷 · 北京 / 伊犁军府", trend: "◇ 西北旧外缘", tone: "split", extent: "东至天山北麓 · 南接葱岭 · 西望巴尔喀什 · 北及斋桑湖" } },
      neighbors: [
        { ...kazakhs, to: 0 },
        { ...kazakhs, from: 1, detailOnly: true },
        { name: "浩罕汗国", lon: 71.1, lat: 40.58, to: 0, note: "十九世纪中叶控制费尔干纳和中亚部分地区，在天山以西与俄国争夺据点。" },
        { name: "俄属费尔干纳", lon: 71.54, lat: 40.47, from: 1, rangeIds: ["Russian Empire"], note: "俄国吞并浩罕后设立费尔干纳省。1881年条约要求另勘该省与喀什噶尔西侧的交界。" },
        { name: "阿富汗", lon: 70.2, lat: 35.93, note: "葱岭以南的阿富汗及其周边山地也处于十九世纪中亚列强竞争之中。瓦罕一带后续另有勘界经过。" }
      ],
      tags: ["俄罗斯帝国", "浩罕汗国", "哈萨克诸部"],
      change: "1864年塔城界约使清朝西北外缘内缩。1881年清俄新约议定交还伊犁主要地区，霍尔果斯河以西等地仍归俄方。",
      causes: "俄国在中亚逐步扩张，乘新疆战乱于1871年占领伊犁。清军平定新疆后，曾纪泽重新交涉，争回伊犁河谷东部。",
      shift: "与东北失地合看，旧王朝的边地逐渐转为条约界线。伊犁复归清方，新疆建省，西北轮廓更接近今天。",
      sources: [tarbagatai, iliTreaty, iliMap]
    },
    visuals: {
      corePolities: [["Qing Dynasty", "Russian Empire"], ["Qing Dynasty", "Russian Empire"]],
      notes: ["旧外缘取1820年例，1860年色块表示管辖重建。", "1882年接收伊犁，色块采用1885年勘界后年图。"],
      frontiers: [
        { from: 0, to: 0, coordinates: oldEdge, label: "巴尔喀什湖东南 · 旧外缘", color: "#817258", note: "取1820年清朝重建轮廓中靠近巴尔喀什湖的一段，提供1864年划界前的较早空间参照。", sources: [cliopatria, tarbagatai] },
        { from: 1, to: 1, coordinates: iliEdge, label: "伊犁新界 · 霍尔果斯河段", fullLabel: "伊犁新界", color: "#834633", note: "条约第七条以霍尔果斯河等地划定伊犁西界。线取1885年图在河附近的概化段，具体界址可核对历史界图。", sources: [iliTreaty, iliMap, cliopatria] }
      ],
      sources: [cliopatria, iliMap]
    },
    event: { layer: null, changes: [{ from: 0, to: 1,
      points: [
        { label: "1864年 · 塔城签约", coordinates: [82.99, 46.75], note: "清俄代表签订《勘分西北界约记》。", detailOnly: true },
        { label: "1882年 · 伊犁正式接收", coordinates: [81.33, 43.92], note: "1881年条约规定交还，清方次年接收伊犁主要地区。", kind: "gain", detailOnly: true },
        { label: "霍尔果斯河 · 伊犁西界", coordinates: [80.42, 44.22], note: "条约第七条记载了这段界河。", detailOnly: true }
      ],
      note: "旧外缘逐步内缩，伊犁河谷东部则在占领后复归清方。1881年议约之后，各地另行接收、会勘并设界牌。", sources: [tarbagatai, iliTreaty, fieldSurvey]
    }] },
    areas: { "0-1": [
      oldLoss,
      { kind: "gain", label: "伊犁河谷东部 · 占领后交还", rings: returnRings, note: "取1881年俄方占领轮廓与1885年清朝轮廓在伊犁河谷的叠合。交还在1881年订定，由清方于1882年接收。" }
    ] }
  };

  const [beforeIli] = window.TERRITORY_PHASE5_NORTHWEST.chapter.maps;
  const occupationMap = {
    year:"1871",label:"1871年 · 俄军占领伊犁河谷",polities:[qing,russia,kokand],coreIds:[qing.id,russia.id],
    places:[balkhash,{...ili,owner:"俄军占领 · 1871年"}, {...kashgar,owner:"阿古柏势力",note:"喀什噶尔是阿古柏势力据点之一，整个势力范围须结合专门地图。"}],
    description:"赭色斜纹据1871年例概示俄军在伊犁河谷的占领。喀什噶尔点位标出同期阿古柏势力。"
  };
  window.TERRITORY_NORTHWEST_GUIDE_MAPS = {
    "northwest-1864": {
      map:{...beforeIli,contextYear:beforeIli.year,label:"1864年 · 塔城界约与西北外缘",
        description:"底图取1860年例，红纹用较早旧外缘与后期年图对照概示退缩方向。"},
      decoration:{areas:[oldLoss]},
      hud:{centre:"清 · 北京 / 俄国 · 圣彼得堡",trend:"塔城议界",tone:"treaty",extent:"向巴尔喀什湖东南对照旧外缘。"},
      sources:[tarbagatai,cliopatria]
    },
    "northwest-1871": {
      map:occupationMap,decoration:{areas:[heldIli]},
      hud:{centre:"伊犁河谷 · 宁远城",trend:"俄军占领",tone:"retreat",extent:"伊犁河谷进入俄军占领，西北条约外缘另见前一帧。"},
      sources:[aqqubSource,iliTreaty,cliopatria]
    },
    "northwest-1871-compare": {
      map:{...occupationMap,label:"1871年对照 · 西北划界与伊犁占领",
        description:"红纹概示西北外缘内缩，赭纹概示随后被俄军占领的伊犁河谷。"},
      decoration:{areas:[oldLoss,heldIli]},
      hud:{centre:"西北外缘 / 伊犁河谷",trend:"划界与占领",tone:"treaty",extent:"红纹看西北外缘，赭纹看伊犁河谷。"},
      sources:[tarbagatai,aqqubSource,iliTreaty,cliopatria]
    }
  };
})();
