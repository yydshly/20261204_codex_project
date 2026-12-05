(() => {
  const source = (title, url) => ({ title, url });
  const deep = (title, id) => ({ title, href: "../index.html#chapter/" + id });
  const at = (name, lon, lat, owner, note, color) => ({ name, lon, lat, owner, note, ...(color && { color, group: owner || "考古遗址" }) });
  const point = (place, label) => ({ coordinates: [place.lon, place.lat], label, owner: place.owner });
  const move = (from, to, label) => ({ from: [from.lon, from.lat], to: [to.lon, to.lat], label });
  const polity = (id, name, color, note) => ({ id, name, color, note });
  const snapshot = (year, label, polities, places, description) => ({ year: String(year), label, polities, places, description });
  const bronze = "#a16043", green = "#4b8271", violet = "#8c72a1", blue = "#5a809d";

  const yinSource = source("联合国教科文组织 · 殷墟与晚商王都", "https://whc.unesco.org/en/list/1114/");
  const liGui = source("中国国家博物馆 · 利簋与武王克商", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202108/t20210802_250931.shtml");
  const yanSite = source("北京大学考古文博学院 · 琉璃河燕都", "https://archaeology.pku.edu.cn/info/1030/3485.htm");
  const zhouSites = source("中国社会科学院 · 周原的先周与西周遗存", "https://www.cssn.cn/skgz/bwyc/202412/t20241229_5828208.shtml");
  const regionalSites = source("中国社会科学院 · 西周封国与诸侯都邑考古", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552670.shtml");
  const heZun = source("洛阳地方文史 · 何尊铭文与营建洛邑", "https://ytsc.rootinhenan.gov.cn/sitesources/ytsc/page_pc/hnly/fjms/articleee2204e0f3b54c9c8292c383dff9b919.html");
  const shiJiZhou = source("《史记·周本纪》 · 平王东迁与诸侯争强", "https://zh.wikisource.org/wiki/史記/卷004");
  const ancientCapitals = source("中国社会科学院 · 春秋诸侯都城遗址", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552720.shtml");
  const lateShangRegions = source("山东大学东方考古研究中心 · 苏埠屯商代遗存与归属讨论", "https://www.history.sdu.edu.cn/__local/0/4F/DA/E63C286A8E29ACCFCF834395A0D_9F2B7C54_1AE239.pdf?e=.pdf#page=76");

  const yin = at("殷墟", 114.31, 36.12, "晚商王都", "王都遗址位于洹河两岸，甲骨卜辞记录了商王室与地方方国的往来。", bronze);
  const zhouyuan = at("周原", 107.65, 34.45, "先周活动区", "遗址发现先周大型建筑，也保留西周宫城和聚落。", green);
  const subutun = at("苏埠屯", 118.56, 36.82, null, "鲁北出土晚商青铜器和大墓，地区族属及其与商王室的具体关系尚有不同解释。", violet);
  const fenghao = at("丰镐", 108.74, 34.23, "西周王室", "西周在渭河流域的王都，丰、镐分居沣水两岸。", green);
  const luoyi = at("洛邑", 112.50, 34.68, "西周王室", "西周在东部营建的重镇，何尊铭文提供了成周营建的早期记录。", green);
  const yan = at("燕 · 琉璃河", 116.04, 39.60, "燕国", "西周燕侯墓所出的克盉和克罍记录王命克到燕为侯。", blue);
  const jinAncient = at("晋 · 曲村", 111.48, 35.73, "晋国", "曲沃、翼城一带的晋侯墓地为西周晋国在汾河下游的活动提供了考古证据。", blue);
  const lu = at("鲁 · 曲阜", 116.99, 35.61, "鲁国", "曲阜鲁国故城一带是鲁国政治中心，城址各部分的营造年代有差别。", blue);
  const zeng = at("曾 · 叶家山", 113.33, 31.71, "曾国", "今随州出土西周早期曾侯墓，显示汉水以东也有周代封国。", blue);
  const easternZhou = { ...luoyi, owner: "东周王室", note: "周平王东迁后，王室以洛邑为中心，对诸侯的号令渐弱。" };
  const xintian = at("晋 · 新田", 111.33, 35.61, "晋国", "春秋中后期的晋都新田，今山西侯马一带。", blue);
  const linzi = at("齐 · 临淄", 118.32, 36.86, "齐国", "齐国在山东北部的政治中心，临淄保有齐故城遗址。", bronze);
  const chu = at("楚 · 江汉", 112.22, 30.61, "楚国", "江汉平原是楚政治活动的重心之一。点位用来给区域定位。", violet);

  const erlitou = at("二里头遗址", 112.69, 34.70, "二里头文化", "洛阳盆地的早期大型都邑，发掘有宫殿基址、道路和作坊。夏代都邑的解释需要与考古遗址的实际分布分别阅读。", bronze);
  const zhengzhou = at("郑州商城", 113.68, 34.75, "商代前期遗址", "郑州管城一带的早商都城遗址，发现城垣、宫殿建筑及手工业遗存。", bronze);
  const panlongcheng = at("盘龙城", 114.27, 30.69, "商代前期遗址", "长江中游重要的早商遗址，出土青铜器与中原二里岗文化关系密切。", bronze);

  window.TERRITORY_GUIDE_SITE_MAPS = {
    erlitou: {
      map: snapshot("erlitou", "约前1750—前1530年 · 二里头遗址", [], [erlitou], "洛阳盆地的二里头遗址保有宫殿基址、道路和铸铜作坊。"),
      hud: { centre: "洛阳盆地 · 二里头遗址", trend: "夏代考古线索", extent: "图上定位遗址。夏的统治疆界仍难由考古点位确定。" }
    },
    "early-shang": {
      map: snapshot("early-shang", "商代前期 · 郑州商城、盘龙城", [], [zhengzhou, panlongcheng], "图上标出中原与长江中游的两处商代前期城址。"),
      hud: { centre: "郑州商城 / 盘龙城", trend: "商代前期城址", extent: "以城址和出土器物辨识中原与江汉的往来。" }
    }
  };

  const earlyJin = source("《晋书·怀帝纪、愍帝纪》 · 洛阳、长安失守", "https://zh.wikisource.org/wiki/晉書/卷005");
  const jiangzuo = source("《晋书·元帝纪》 · 司马睿镇建邺与即位", "https://zh.wikisource.org/wiki/晉書/卷006");
  const weiGuzang = source("《资治通鉴》卷一二三 · 439年北魏攻取姑臧", "https://zh.wikisource.org/wiki/資治通鑑/卷123");
  const migration = source("中国人民大学 · 东晋侨民、侨置与故地", "https://iqh.ruc.edu.cn/old/zglsdlyj/lsdl_lzjj/xqzmddlyj/125c07d6c0424d1d892678f228753624.htm");
  const jinMuseum = source("中国国家博物馆 · 北人南迁与南方经济发展", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail5.html");
  const cliopatria = source("Cliopatria v0.2.1 · 年例疆域重建", "https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1");
  const weiReference = source("约450年北魏与刘宋 · Zunkir 据 Graff 与 Xiong 绘制，CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Tuoba-Wei_et_Liu-Song.svg");
  const westernJin = polity("Western Jin", "西晋", bronze, "地图展示永嘉乱前西晋残存的州郡范围。");
  const easternJin = polity("Western Jin", "东晋", bronze, "晋室南渡后在建康重建。源库以晋朝为同一时序记录，此处按都城与年例标为东晋。");
  const hanZhao = polity("Former Zhao", "汉赵", blue, "刘氏在北方建汉，318年刘曜即位并据关中，次年改国号赵。");
  const chengHan = polity("Cheng Han", "成汉", violet, "李氏据四川盆地，以成都为都。");
  const northernWei = polity("Northern Wei", "北魏", blue, "拓跋鲜卑建立北魏，平城是这一时期的都城。");
  const liuSong = polity("Liu Song Dynasty", "刘宋", green, "刘裕420年代晋建宋，承接了建康的政治中心。");
  const luoyangJin = at("洛阳", 112.62, 34.73, "西晋", "311年汉军攻陷洛阳，晋怀帝被俘。");
  const jinChangan = at("长安", 108.92, 34.27, "西晋", "洛阳失陷后，晋愍帝于313年在长安即位，316年出降。");
  const jiankang = at("建康", 118.80, 32.06, "东晋", "司马睿于建康延续晋室，318年称帝。");
  const chengdu = at("成都", 104.07, 30.67, "成汉", "李氏在成都建立政权，后世统称成汉。");
  const pingcheng = at("平城", 113.30, 40.08, "北魏", "北魏自398年以平城为都，约今大同。");
  const guzang = at("姑臧", 102.64, 37.93, "北魏", "439年北魏攻下北凉都城，今甘肃武威一带。");
  const songJiankang = { ...jiankang, owner: "刘宋", note: "刘裕420年代晋建宋，刘宋朝廷继续设在建康。" };

  const battle = source("《资治通鉴》卷二一七 · 范阳起兵", "https://zh.wikisource.org/wiki/資治通鑑/卷217");
  const tongguan = source("《资治通鉴》卷二一八 · 潼关与长安失守", "https://zh.wikisource.org/wiki/資治通鑑/卷218");
  const afterWar = source("《资治通鉴》卷二二二 · 平乱后任命降将", "https://zh.wikisource.org/wiki/資治通鑑/卷222");
  const cave = source("敦煌研究院 · 河西兵力东调与莫高窟第156窟", "https://www.dha.ac.cn/info/1425/3631.htm");
  const beiting = source("《云冈研究》 · 唐代北庭与贞元年间的争夺", "https://ygx.sxu.edu.cn/db/%E6%9C%9F%E5%88%8A/20230419/24563_%E5%94%90%E4%BB%A3%E5%8C%97%E5%BA%AD%E5%9C%B0%E5%8C%BA%E7%9A%84%E4%BD%9B%E6%95%99%E5%AF%BA%E9%99%A2%E5%92%8C%E7%9F%B3%E7%AA%9F.pdf#page=5");
  const lateCourt = source("《资治通鉴》卷二六四 · 唐昭宗被迫迁洛", "https://zh.wikisource.org/wiki/資治通鑑/卷264");
  const tangEnds = source("《资治通鉴》卷二六六 · 朱温代唐与诸镇", "https://zh.wikisource.org/wiki/資治通鑑/卷266");
  const tang = polity("Tang Dynasty", "唐", bronze, "西缘可对照河西走廊与天山绿洲的位置。");
  const lateTang = { ...tang, note: "色块概括唐末内地格局。朝廷约束各镇的能力要结合点位和史料判断。" };
  const tibet = polity("Tibetan Empire", "吐蕃", blue, "安史乱后，吐蕃取得河西与西域的一些要地，阻断唐廷与西部守军的陆路联系。");
  const nanzhao = polity("Nanzhao", "南诏", green, "南诏以洱海地区为核心，曾分别与唐和吐蕃结盟。");
  const balhae = polity("Balhae", "渤海", "#809668", "东北同期的渤海政权。");
  const uyghur = polity("Uyghur Khaganate", "回鹘汗国", violet, "漠北回鹘汗国，唐在平乱中借回纥援军收复两京。");
  const changan = at("长安", 108.94, 34.26, "唐", "天宝年间的唐都，756年失守，次年由唐军收复。");
  const tangLuoyang = at("洛阳", 112.51, 34.65, "唐", "唐的东都，安史乱中数次易手。");
  const fanyang = at("范阳", 116.36, 39.89, "唐 · 范阳节度", "安禄山在755年自范阳起兵，今北京城区西南一带。", bronze);
  const dunhuang = at("沙州", 94.66, 40.14, "唐", "沙州治敦煌，是河西进入西域的补给节点。");
  const tibetanShazhou = { ...dunhuang, owner: "吐蕃", note: "八世纪后期敦煌失守，陷落年份有不同说法。" };
  const kuqa = at("龟兹", 82.95, 41.72, "唐 · 安西都护", "龟兹是唐代安西诸镇的核心驻地，今库车。");
  const northCourt = at("北庭", 89.21, 44.07, "吐蕃曾攻取", "790年吐蕃攻陷北庭，唐军曾一度夺回。图示区域轮廓概括天山北麓的争夺。");
  const lateCapital = { ...tangLuoyang, note: "904年朱温逼迫唐昭宗迁都洛阳，随后控制朝廷。" };
  const bian = at("汴州", 114.35, 34.80, "朱温 · 宣武军", "朱温凭宣武军扩张，907年代唐建后梁。", violet);
  const taiyuan = at("太原", 112.47, 37.72, "李克用 · 河东军", "以太原为中心的河东势力继续与朱温对峙。", violet);
  const xichuan = { ...chengdu, owner: "王建 · 西川军", note: "王建据西川，以成都为中心，907年另建前蜀。", color: violet };
  const guangling = at("扬州", 119.42, 32.40, "杨氏 · 淮南军", "杨行密所据淮南军以扬州为治所，政权延续至五代。", violet);
  const lateShazhou = { ...dunhuang, owner: "归义军", note: "848年张议潮在沙州起兵，851年唐任其为归义军节度使。", color: green };

  window.TERRITORY_EARLY_ERAS = {
    "erlitou-origins": {
      chapter: {
        id: "erlitou-origins", era: "夏代线索与早商", date: "约前1750年起", shortTitle: "二里头与早商城址",
        title: "从伊洛流域的二里头，到中原与江汉的早商城址",
        bounds: [104, 25, 122, 41], defaultYear: 0,
        lead: "先在伊水、洛水之间找到二里头，再向东看郑州商城、向南看长江中游的盘龙城。用三处遗址理解早期都邑如何形成联系。",
        maps: [
          { ...window.TERRITORY_GUIDE_SITE_MAPS.erlitou.map, shortYear: "二里头" },
          { ...window.TERRITORY_GUIDE_SITE_MAPS["early-shang"].map, shortYear: "早商" }
        ],
        cause: "伊洛河谷和中原平原提供农耕、交通和人口集聚条件。二里头的宫殿、道路与铸铜作坊，和后来郑州商城、盘龙城的城址与器物，为研究早期都邑网络提供了不同阶段的证据。",
        effect: "都邑能够聚集工匠、调配资源，并与远处的城址发生联系。这些可定位的遗存，为理解晚商王都及其与各地的往来提供了起点。",
        aside: { label: "遗址与疆界", text: "城址、墓葬和器物的分布可以说明活动与交流的位置。判定王朝归属和控制范围，需要结合考古分期、同时期文字和其他证据。" },
        limits: "地图标注已发掘的遗址及其位置。二里头与夏的对应及夏的统治边界仍有研究分歧，早商遗址也只以点位标出。",
        sources: [
          source("中国社会科学院 · 二里头遗址发现六十年的回顾", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552678.shtml"),
          source("中国社会科学院 · 二里头遗址与夏文化探索", "https://www.cssn.cn/skgz/202209/t20220916_5512907.shtml")
        ],
        related: deep("夏商与西周", "xia-shang-zhou")
      },
      story: {
        act: 1, changeSummary: "从伊洛河间的二里头，向东看到郑州商城，向南看到盘龙城，中原与江汉出现可定位的早期都邑联系。",
        causeTags: ["伊洛河谷", "青铜作坊", "江汉通道"], causeBrief: "河谷支撑农业和交通。城址与出土青铜器提供了考察聚落组织及区域往来的线索。",
        chinaShift: "先认识都邑及其联系，才看得懂此后商周怎样以王都和地方据点组织更广的空间。"
      }
    },
    "pre-qin-foundations": {
      chapter: {
        id: "pre-qin-foundations", era: "商周与春秋", date: "约前1200—前550年", shortTitle: "商周都邑与诸侯",
        title: "从黄河都邑到周的封国", bounds: [103.5, 28, 122, 42],
        lead: "先看洹河边的晚商王都，再看周王室怎样由渭河流域向东经营。到了春秋，洛邑仍是王室所在，晋、齐、楚已拥有各自的政治中心。",
        maps: [
          snapshot(-1200, "约前1200年 · 晚商与地方遗存", [], [yin, zhouyuan, subutun],
            "殷墟是晚商王都。向西可见周原的先周遗存，向东可见苏埠屯大墓。遗址分布说明不同地方已有政治活动和联系。"),
          snapshot(-950, "约前950年 · 西周王室与封国", [], [fenghao, luoyi, yan, jinAncient, lu, zeng],
            "丰镐和洛邑标出王室的西、东支点。燕、晋、鲁、曾是有考古材料可查的封国例子。"),
          snapshot(-550, "约前550年 · 周室东迁后的诸侯", [], [easternZhou, xintian, linzi, lu, chu].map(place => ({ ...place, detailOnly: true })),
            "洛邑保留周王室。晋在汾河流域经营新田，齐据临淄，楚在江汉一带发展，诸侯以会盟和战争争夺影响。")
        ],
        cause: "商朝中心位于黄河中下游，王室与地方势力通过征伐、礼仪和往来维系关系。周克商后，王室经营丰镐、洛邑，并把宗亲、功臣和人众安置到封国。周平王东迁后，诸侯取得更多调兵与会盟的主动权。",
        effect: "琉璃河燕侯墓中的克盉、克罍记录了封授。都邑周围的居民分别由当地诸侯和贵族组织。到秦兼并六国后，原本各自行事的国都与地方城邑被编入由中央任命官员的郡县。",
        aside: { label: "看黄河与支流", text: "丰镐接渭河，洛邑处伊洛河流域，晋都靠近汾河。沿河谷与平原分布的都邑，提供耕地和往来通道。燕、鲁和曾也各自依托当地地形与水源。" },
        limits: "三图用代表性年份组织考古点位。点位有都邑、墓地和地区参照三种，留白不代表无人或无人统治。箭头连接政治中心，只表示东迁方向。",
        sources: [yinSource, lateShangRegions, zhouSites, liGui, heZun, yanSite, regionalSites, ancientCapitals, shiJiZhou],
        related: deep("西周的封授、都邑与王权", "western-zhou-grants-and-rituals")
      },
      story: {
        act: 1, changeSummary: "王都由殷墟转到周的关中、洛邑，封国向外展开。",
        causeTags: ["分封", "东迁"], causeBrief: "周克商后封授诸侯，王室东迁后诸侯渐强。",
        chinaShift: "河谷里的都邑和封国，成为战国竞争的起点。"
      },
      event: {
        layer: "rivers",
        changes: [
          { from: 0, to: 1, points: [point(yan, "周初燕国有册封铭文可证"), point(zeng, "叶家山出土西周早期曾侯墓")],
            note: "用两处有考古材料支持的封国观察周的分封。", sources: [yanSite, regionalSites] },
          { from: 1, to: 2, moves: [{ ...move(fenghao, easternZhou, "周平王东迁"), fullLabel: "" }],
            note: "传统纪年以前770年为平王东迁的标志。箭头表示王室重心从关中移到洛邑。", sources: [shiJiZhou, heZun] },
          { from: 0, to: 2, points: [{ ...point(linzi, "齐国中心在临淄"), detailOnly: true }, { ...point(xintian, "晋国迁都新田"), detailOnly: true }],
            moves: [{ ...move(fenghao, easternZhou, "周平王东迁"), fullLabel: "" }],
            note: "从晚商到春秋，周王室先在关中兴起，再东迁洛邑。春秋诸侯已各有都邑。", sources: [shiJiZhou, ancientCapitals] }
        ]
      }
    },
    "yongjia-southern-northern": {
      chapter: {
        id: "yongjia-southern-northern", era: "两晋、十六国至南北朝", date: "311—439年", shortTitle: "永嘉南渡与南北朝",
        title: "从洛阳失守到建康、平城分治", bounds: [96, 21, 128, 44],
        lead: "280年西晋灭吴，南北短暂统一。311年洛阳失陷，永嘉南渡由此展开。316年长安失守，晋室在江南重建朝廷。439年北魏取北凉时，建康已是刘宋首都。",
        maps: [
          snapshot(310, "310年 · 280年西晋灭吴，311年永嘉南渡前夕", [westernJin, hanZhao, chengHan],
            [luoyangJin, jinChangan, chengdu],
            "洛阳仍是西晋都城。刘氏在北方建立汉政权，李氏在成都另立政权，统一格局已被打破。"),
          snapshot(318, "318年 · 东晋立足建康", [easternJin, hanZhao, chengHan],
            [jiankang, { ...luoyangJin, owner: "汉赵", note: "洛阳已不再是晋室首都。" }, { ...jinChangan, owner: "汉赵", note: "刘曜在西晋覆亡后据长安，是汉赵的关中重心。" }, chengdu],
            "司马睿在建康称帝。北方刘氏控制范围扩大，四川仍为成汉。汉赵次年改国号为赵。"),
          snapshot(450, "约450年 · 北魏与刘宋并立", [northernWei, liuSong], [pingcheng, songJiankang, guzang],
            "439年北魏取姑臧，十六国时期结束。北魏以平城为都，刘宋以建康为都，两朝的争夺仍延续。")
        ],
        cause: "西晋宗王争权削弱了朝廷。刘渊建汉，刘聪遣军攻陷洛阳，晋廷继而失去长安。司马睿在江左依靠北来士族和本地大族重建朝廷。此后北方多次争夺、合并，拓跋建立的北魏在439年攻灭河西北凉。",
        effect: "有人经淮南和长江下游南迁，也有人留在北方或迁往其他地区。东晋为部分流寓人口侨置州郡，后来多次按实际住地整理户籍。持续的人口流入与当地耕作、水运一起推动江南开发，建康也连续成为南朝的政治中心。",
        aside: { label: "南渡与水路", text: "淮河、汉水和长江给流民提供不同路线。建康背靠江南，并可用沿江水运联络地方。洛阳至建康的弧线用来标出朝廷重心变化。" },
        limits: "310、318年的概化轮廓按 Cliopatria 年例。从318年到439年间北方多次分合，不能将两图差异当作一次改朝。约450年的图形按历史地图复原，西缘止于原图取景，具体易手地点以史料点位为准。",
        sources: [earlyJin, jiangzuo, weiGuzang, migration, jinMuseum, cliopatria, weiReference],
        related: deep("东晋与十六国的迁徙和重组", "research-eastern-jin-and-sixteen")
      },
      story: {
        act: 2, changeSummary: "晋室由洛阳转到建康，北魏后来合并北方。",
        causeTags: ["战乱", "迁徙"], causeBrief: "洛阳、长安先后失守，晋室与部分北人渡江。",
        chinaShift: "江南加快开发，建康成为南朝的政治中心。"
      },
      event: {
        layer: "rivers",
        changes: [
          { from: 0, to: 1, moves: [move(luoyangJin, jiankang, "晋室转到建康")],
            note: "311年洛阳失陷，316年长安失守。司马睿318年在建康称帝。", sources: [earlyJin, jiangzuo] },
          { from: 1, to: 2, points: [point(guzang, "439年北魏攻取姑臧"), point(pingcheng, "平城，北魏都城")],
            note: "439年北魏攻灭北凉，北方归于北魏，江南由建康的刘宋统治。", sources: [weiGuzang, jinMuseum] },
          { from: 0, to: 2, moves: [move(luoyangJin, jiankang, "晋室转到建康")],
            points: [point(guzang, "439年北魏攻取姑臧")],
            note: "晋室南渡与北魏统一北方相隔百余年。用两处政治中心观察分治如何形成。", sources: [earlyJin, weiGuzang] }
        ]
      }
    },
    "late-tang-contraction": {
      chapter: {
        id: "late-tang-contraction", era: "中晚唐", date: "755—907年", shortTitle: "安史之乱与晚唐收缩", playbackYear: 1,
        title: "河西与西域失联，唐廷受制于军镇", bounds: [70, 24, 130, 51],
        lead: "对照安史乱前后的敦煌和龟兹，再回看内地。河西和西域的管辖变化与河北藩镇坐大，都从朝廷平乱时的兵粮调度开始。",
        maps: [
          snapshot(754, "754年 · 安史之乱前", [tang, tibet, nanzhao, balhae, uyghur],
            [changan, fanyang, dunhuang, kuqa], "河西仍由唐维持，沙州敦煌位于西行通道上。范阳是安禄山兼领三镇的重心之一。"),
          snapshot(800, "800年 · 河西易手、河北军镇并立", [lateTang, tibet, nanzhao, balhae, uyghur],
            [tibetanShazhou, northCourt,
              { ...fanyang, owner: "唐 · 卢龙军", note: "唐仍授予节度名号，卢龙军镇自行掌控相当一部分兵权。" }, changan],
            "吐蕃夺取河西和西域多处据点。安西、北庭与中原补给受阻，河北军镇仍名义奉唐而各握兵权。"),
          snapshot(905, "905年 · 迁都洛阳，诸镇各据要地", [lateTang, balhae], [lateCapital, bian, taiyuan, xichuan, guangling, lateShazhou],
            "唐廷已被迫迁入洛阳，汴州、太原、成都、扬州分别成为各军镇的支点。敦煌由归义军驻守，西部管辖格局已与盛唐不同。")
        ],
        cause: "755年安禄山在范阳起兵，唐廷调河西、陇右和西域部分兵力东援。吐蕃趁边防空虚逐段夺取走廊和绿洲。唐廷平乱后仍依靠地方军队，一些降将留任节度使。904年朱温迫唐廷迁洛，907年代唐。",
        effect: "敦煌居民先进入吐蕃统治，后在848年随张议潮起兵，851年归义军得到唐廷任命。内地的地方将领则握有兵员和粮源，汴州、太原、成都等军府后来成为五代十国政权的支点。",
        aside: { label: "补给与漕运", text: "河西之间的绿洲支撑前线驻军。失去这条走廊，唐廷很难继续补给安西、北庭。同一时期，江淮漕粮对维持内地军政更为重要。", href: "water.html#chapter/sui-canal", linkTitle: "接读江淮与隋唐运河" },
        limits: "754至800年斜纹取唐、吐蕃轮廓相交并扣除仍属唐的部分，仅标河西与陇右西段。905年唐的底色概括内地，军镇实际控制以有出处的治所定位。沙州失守年代见史料异说。",
        sources: [battle, tongguan, afterWar, cave, beiting, lateCourt, tangEnds, cliopatria],
        related: deep("中晚唐的漕粮、税法和地方力量", "research-middle-late-tang")
      },
      story: {
        act: 3, changeSummary: "唐失河西与西域要地，河北军镇坐大。",
        causeTags: ["边军东调", "藩镇"], causeBrief: "平乱抽调西军，吐蕃夺取多处补给节点。",
        chinaShift: "地方军府握兵粮，五代多国由此形成。"
      },
      event: {
        layer: "rivers",
        changes: [
          { from: 0, to: 1, points: [point(tibetanShazhou, "八世纪后期沙州被吐蕃攻取"), point(northCourt, "790年北庭被吐蕃攻陷")],
            note: "河西通道被切断，安西与北庭的联系和管辖随各镇失守陆续瓦解。", sources: [cave, beiting] },
          { from: 1, to: 2, moves: [move(changan, lateCapital, "904年唐廷迁往洛阳")], points: [point(bian, "朱温以汴州为基地"), point(lateShazhou, "851年唐廷设归义军")],
            note: "西部部分州郡由归义军经营，内地的唐廷被朱温逼迁洛阳。", sources: [cave, lateCourt] },
          { from: 0, to: 2, moves: [move(changan, lateCapital, "904年唐廷迁往洛阳")], points: [point(lateShazhou, "沙州先入吐蕃，后由归义军驻守"), point(bian, "朱温以汴州为基地")],
            note: "斜纹标出754至800年间西部易手的部分，905年沙州已设归义军。弧线标出904年的迁都。", sources: [cave, lateCourt] }
        ]
      }
    }
  };
})();
