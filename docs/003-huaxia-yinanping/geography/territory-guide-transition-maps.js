(() => {
  const place = (name, lon, lat, owner, note) => ({ name, lon, lat, owner, note });
  const polity = (id, name, color) => ({ id, name, color });
  const map = (year, label, polities, places, description, coreIds) =>
    ({ year: String(year), label, polities, places, description, coreIds });

  const jin = polity("Jin", "晋", "#397566");
  const qin = polity("Qin", "秦", "#396d69");
  const chu = polity("Chu", "楚", "#ae6240");
  const qi = polity("Qi", "齐", "#3d7195");
  const yan = polity("Yan", "燕", "#546e42");
  const zhao = polity("Zhao", "赵", "#8760a0");
  const wei = polity("Wei", "魏", "#7b692a");
  const hanState = polity("Han", "韩", "#a94662");
  const xintian = place("新田", 111.33, 35.61, "晋都故地", "春秋后期晋都，位于今山西侯马一带。分晋题材用这一地点对照前后政权的分布。");
  const jinyang = place("晋阳", 112.43, 37.72, "赵氏据点", "今太原南郊一带。晋阳之役后，赵、韩、魏瓜分智氏之地。");

  const beforeJin = map(-460, "约前460年 · 春秋晚期的晋", [jin, qin, chu, qi, yan], [xintian, jinyang],
    "晋在黄河中游仍是一个诸侯国，新田和晋阳分别定位晋公室与赵氏在汾河流域的据点。", ["Jin"]);

  const han = polity("Han Dynasty", "西汉", "#b65a35");
  const nanyue = polity("Nanyue", "南越", "#287660");
  const xiongnu = polity("Xiongnu", "匈奴", "#665598");
  const panyu = place("番禺", 113.26, 23.13, "南越都城", "今广州。南越国宫署遗址与南越王墓可以帮助确认番禺的都城地位。");
  const nanling = place("南岭中段", 112.62, 25.38, "地理参照", "湘粤之间多山，秦汉时期山间通道和河流把岭南与北方相接。点位用于辨认山地大致方位。");
  const hepu = place("合浦一带", 109.20, 21.67, "汉代合浦郡所辖地区", "以今合浦所在地区定位。地图的点位不指认汉初合浦郡的具体郡治。");
  const beforeNanyue = map(-112, "约前112年 · 西汉与南越", [han, nanyue, xiongnu], [panyu, nanling],
    "番禺是南越都城。南越与北面的西汉在这幅并入前的图上分别着色。", ["Nanyue"]);

  const liao = polity("Liao Dynasty", "辽", "#6856a0");
  const northernSong = polity("Northern Song", "北宋", "#11786d");
  const southernSong = polity("Southern Song", "南宋", "#be761b");
  const greatJin = polity("Great Jin", "金", "#9a403e");
  const songNeighbors = [polity("Western Xia", "西夏", "#346c9e"), polity("Kingdom of Dali", "大理", "#5c7842")];
  const huining = place("会宁", 126.97, 45.52, "女真与金的兴起", "今哈尔滨阿城一带，点位标明金的兴起和上京所在地区。");
  const yanjing = place("燕京", 116.36, 39.88, "辽南京", "燕云南缘的重镇，位于燕山与河北平原之间。");
  const kaifeng = place("开封", 114.34, 34.8, "北宋都城", "北宋的政治中心，至靖康之变陷落。");
  const chanzhou = place("澶州", 115.03, 35.77, "宋辽议和地点", "今河南濮阳一带。1004年辽军抵达，次年初双方订盟。");
  const xiongzhou = place("雄州", 116.10, 38.98, "北宋边城 · 岁币交割地点", "今河北雄县一带，按宋境城点标示。年图经过概化，色块边缘不用于判断此城归属。");
  const xingqing = place("兴庆府", 106.23, 38.49, "西夏都城", "今宁夏银川。1038年李元昊称帝，国号大夏。");
  const cly = { title:"Cliopatria v0.2.1 · 年图数据", url:"https://doi.org/10.1038/s41597-025-04516-9" };
  const covenant = { title:"《契丹国志》卷二十 · 澶渊誓书", url:"https://zh.wikisource.org/wiki/契丹國志/卷二十" };
  const xiongzhouRecord = { title:"《宋史》卷八十六 · 河北路雄州", url:"https://zh.wikisource.org/wiki/宋史/卷086" };
  const xiaFounding = { title:"故宫博物院 · 西夏", url:"https://www.dpm.org.cn/lemmas/244478.html" };
  const earlySongMap = (year, label, tangut, places, description) => ({
    ...map(year, label, [northernSong, liao, tangut, songNeighbors[1]], places, description,
      [northernSong.id, liao.id, tangut.id]),
    useContextShapes: true
  });
  const taiyuan = place("太原", 112.55, 37.87, "1126年失守", "北宋山西重镇，陷落后西路金军继续南下。");
  const shangqiu = place("商丘", 115.65, 34.39, "南宋初立", "宋高宗赵构于1127年在应天府即位。");
  const yangzhou = place("扬州", 119.42, 32.39, "宋廷停驻点", "宋高宗即位后曾驻扬州，后来继续渡江南下。");
  const linan = place("临安", 120.16, 30.25, "南宋朝廷驻地", "今杭州，1138年后成为朝廷常驻地。");
  const earlyJinCore = {
    name: "初建金 · 会宁", color: greatJin.color, anchor: [128.55,46.9],
    coordinates: [[125.4,45.15],[125.8,46.45],[127.4,47.15],[129.05,46.55],[128.7,45.45],[127.05,44.95]],
    note: "以会宁附近概示女真建金的核心方位。其余色块沿用辽宋年例。"
  };
  const southernBase = {
    name: "南宋 · 江南立足区", color: southernSong.color, anchor: [117.9,28.55],
    coordinates: [[112.6,27.9],[113.6,29.65],[116.15,30.75],[118.45,30.8],[120.35,30.15],[120.05,28.15],[118.3,26.1],[115.1,26.7]],
    note: "概示宋廷后来逐渐稳住的江南核心，停驻点标出1127—1129年迁移过程。"
  };
  const reference = (item, shapeYear, label) => ({
    ...item, name: label, shapeYear, guideReference: true,
    note: label+"的年例轮廓，用于定位变化以前的各方范围。"
  });
  const liaoSong = map(1115, "1115年 · 会宁建金（地点示意）", [liao, northernSong, ...songNeighbors],
    [huining, yanjing, kaifeng], "初建金以会宁周边核心区示意，其余色块沿用1115年例。", ["Liao Dynasty", "Northern Song"]);
  const northAfterLiao = map(1126, "1126年例 · 辽亡后的金与北宋", [greatJin, northernSong, ...songNeighbors],
    [{ ...yanjing, owner: "年图所示已在金境" }, kaifeng], "用1126年例表示灭辽后的北方格局。斜纹为前后年图的重叠范围。", ["Great Jin", "Northern Song"]);
  const earlyJinBackground = [greatJin, ...songNeighbors].map(p => ({ ...p, shapeYear: 1126 }));
  const songRetreat = map(1139, "1139年例 · 金据北方，南宋驻临安", [greatJin, southernSong, ...songNeighbors],
    [{ ...kaifeng, owner: "金境" }, yangzhou, linan], "年例概示南北管辖，用于对照开封与临安及北方易手。", ["Great Jin", "Southern Song"]);

  const qing = polity("Qing Dynasty", "清", "#2b7861");
  const japan = polity("Empire of Japan", "日本帝国", "#ae6c30");
  const russia = polity("Russian Empire", "俄罗斯帝国", "#875682");
  const beijing = place("北京", 116.39, 39.91, "清朝都城", "清朝皇帝与中央官署所在地，1912年清帝在北京退位。");
  const wuchang = place("武昌", 114.31, 30.54, "次年辛亥起义地点", "位于长江中游。1911年武昌起义，随后多个省份相继宣布独立。");
  const taipei = place("台北", 121.52, 25.04, "台湾 · 日本殖民管治", "台湾和澎湖在1895年割让给日本，1910年仍由日本管治。");

  window.TERRITORY_GUIDE_TRANSITION_MAPS = {
    ...window.TERRITORY_AMUR_GUIDE_MAPS,
    ...window.TERRITORY_NORTHWEST_GUIDE_MAPS,
    "chanyuan-1005": {
      map: earlySongMap(1005, "1005年 · 澶渊之盟", { ...songNeighbors[0], name:"党项李氏辖区" },
        [kaifeng, yanjing, chanzhou, xiongzhou],
        "主图和周边采用1005年概化年图。澶州标议和所在。雄州按史料标为宋境交割点，城点归属以史料为准。"),
      hud: { centre:"北宋 · 开封 / 辽 · 南京", trend:"澶渊订盟", tone:"treaty", extent:"幽州仍由辽控制 · 北宋在雄州交送银、绢" },
      sources: [covenant, xiongzhouRecord, cly]
    },
    "xia-founded-1038": {
      map: { ...earlySongMap(1038, "1038年 · 西夏建立（1040年例）", songNeighbors[0], [kaifeng, yanjing, xingqing],
        "用建国两年后的1040年例回看兴庆府与河西走廊。前景与周边采用同一年例。"), contextYear:"1040" },
      hud: { centre:"北宋 · 开封 / 辽 · 南京 / 西夏 · 兴庆", trend:"宋辽夏并立", tone:"split", extent:"西夏以兴庆为都，向西连通河西走廊" },
      sources: [xiaFounding, cly]
    },
    "jin-before": {
      map: beforeJin,
      hud: { centre: "晋 · 新田", trend: "诸侯国与卿族", extent: "同一晋国之内，公室与卿族各有政治重地。" }
    },
    "jin-after": {
      map: map(-400, "约前400年 · 三家受封后的战国格局", [zhao, wei, hanState, qin, chu, qi, yan], [xintian, jinyang],
        "赵、魏、韩主势力范围分列。旧晋边界用前图的概化轮廓作为对照。", ["Zhao", "Wei", "Han"]),
      previousMap: beforeJin,
      showFullPrevious: true,
      hud: { centre: "旧晋范围内的韩、赵、魏", trend: "晋地分立", tone: "split", extent: "看三晋各自的色块，再向西辨认秦国。" }
    },
    "nanyue-before": {
      map: beforeNanyue,
      hud: { centre: "南越 · 番禺 / 西汉 · 长安", trend: "南岭两侧分治", tone: "split", extent: "番禺位于珠江下游，汉廷的都城在关中。" }
    },
    "nanyue-commanderies": {
      map: map(-110, "约前110年 · 岭南进入西汉郡县体系", [han, xiongnu], [
        { ...panyu, owner: "西汉南海郡治", note: "番禺由南越都城转为西汉南海郡治。" }, hepu
      ], "并入后，岭南多地实行汉代郡县治理。斜纹对照南越与并入后西汉年图的重叠区域。", ["Han Dynasty"]),
      previousMap: beforeNanyue,
      decoration: { areas: window.TERRITORY_GUIDE_NANYUE_AREAS },
      hud: { centre: "西汉 · 南海郡与合浦郡", trend: "岭南设郡", tone: "expansion", extent: "沿珠江口、北部湾看沿海郡县的分布。" }
    },
    "jin-founded": {
      map: { ...liaoSong, label: "1115年 · 辽宋与女真建金", controlZones: [earlyJinCore] },
      hud: { centre: "女真 · 会宁一带", trend: "东北兴起", extent: "对照辽、北宋和初建金的东北核心。" }
    },
    "song-jin-alliance": {
      map: { ...liaoSong, label: "约1120年 · 海上之盟（1115年例参照）", controlZones: [earlyJinCore] },
      hud: { centre: "北宋 · 开封 / 辽 · 燕京", trend: "宋金约攻辽", extent: "从开封向北看，燕京仍在辽境。" }
    },
    "yanjing-handover": {
      map: map(1115, "1122—1123年 · 燕京换手（浅色为辽旧域）",
        [reference(liao, 1115, "辽旧域 · 1115"), northernSong, ...songNeighbors], [kaifeng],
        "浅色辽旧域和北宋底色取1115年例。城镇点呈现燕京短期易手。", ["Northern Song"]),
      hud: { centre: "燕京 · 辽 → 金 → 北宋", trend: "燕云易手", tone: "split", extent: "以辽旧域与北宋原有范围说明燕京所在，再看城镇换手。" }
    },
    "jin-replaces-liao": {
      map: northAfterLiao,
      previousMap: { ...liaoSong, coreIds: ["Liao Dynasty"] },
      decoration: { areas: window.TERRITORY_GUIDE_SONG_JIN_AREAS.liao },
      hud: { centre: "金 · 东北与燕山 / 北宋 · 开封", trend: "北邻易手", tone: "expansion", extent: "斜纹对照辽、金两张年图相叠的范围。" }
    },
    "jingkang-events": {
      map: { ...map("1127-events", "1126—1127年 · 靖康战事（浅色为北宋旧域）",
        [reference(northernSong, 1126, "北宋旧域 · 1126"), ...earlyJinBackground],
        [taiyuan, { ...kaifeng, owner: "北宋旧都 · 1127年失守" }], "保留金与失守前的北宋轮廓，顺太原与开封点位辨认战局。", ["Great Jin"]), contextYear: "1126" },
      hud: { centre: "太原 → 开封", trend: "北宋覆亡", tone: "retreat", extent: "以北宋旧域说明金军从北方进入中原。" }
    },
    "song-south-route": {
      map: { ...map("1127-southern-route", "1127—1129年 · 宋廷南渡与江南立足", earlyJinBackground,
        [{ ...kaifeng, owner: "北宋旧都" }, shangqiu, yangzhou], "北方为1126年金的参考轮廓，虚边色块示意南宋后来稳定的江南核心。", ["Great Jin"]),
        contextYear: "1126", controlZones: [southernBase] },
      hud: { centre: "南宋 · 商丘 → 扬州", trend: "宋廷南渡", tone: "retreat", extent: "从北方参考色块经停驻点读到江南立足区。" }
    },
    "linan-stabilized": {
      map: songRetreat,
      previousMap: { ...northAfterLiao, coreIds: ["Northern Song"] },
      decoration: { areas: window.TERRITORY_GUIDE_SONG_JIN_AREAS.song },
      hud: { centre: "南宋 · 临安 / 开封已在金境", trend: "南北分治", tone: "split", extent: "斜纹对照本年金境与原先北宋的重叠范围。" }
    },
    "qing-ending": {
      map: map(1910, "1910年 · 清帝退位前的年例版图", [qing, japan, russia], [beijing, wuchang, taipei],
        "清末年例范围用于和1912年的管辖重组对照。1911年武昌起义用点位定位。", ["Qing Dynasty"]),
      hud: { centre: "清朝 · 北京", trend: "晚清政体", extent: "台湾、澎湖已由日本管治。武昌用来定位次年起义。" }
    }
  };
})();
