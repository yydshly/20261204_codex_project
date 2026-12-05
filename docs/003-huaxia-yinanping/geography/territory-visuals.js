(() => {
  const source = (title, url) => ({ title, url });
  const yin = source("联合国教科文组织 · 殷墟与晚商王都", "https://whc.unesco.org/en/list/1114/");
  const zhou = source("中国社会科学院 · 周原的先周与西周遗存", "https://www.cssn.cn/skgz/bwyc/202412/t20241229_5828208.shtml");
  const subutun = source("山东大学东方考古研究中心 · 苏埠屯商代遗存", "https://www.history.sdu.edu.cn/__local/0/4F/DA/E63C286A8E29ACCFCF834395A0D_9F2B7C54_1AE239.pdf?e=.pdf#page=76");
  const feudal = source("中国社会科学院 · 封国城址与墓地考古", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552670.shtml");
  const capitals = source("中国社会科学院 · 中国古代都城的考古与规划", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552720.shtml");
  const qinWall = source("固阳县档案局 · 固阳段秦长城的走向", "https://www.guyang.gov.cn/mlgy/lsyg/202508/t20250807_90007.html");
  const hanWall = source("甘肃省敦煌玉门关阳关旅游区 · 玉门关南支线长城两端坐标", "https://www.dhymg.com/en/sys-nd/703.html");
  const shanhai = source("河北省文物局 · 山海关与老龙头的位置", "https://wenwu.hebei.gov.cn/system/2024/05/30/030291598.shtml");
  const yangtze = source("中国国家博物馆 · 隋朝的统一", "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail6.html");
  const datedOutlines = source("Cliopatria v0.2.1 · 历史政权年图", "https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1");
  const weiSong = source("约450年北魏与刘宋 · Zunkir 据 Graff 与 Xiong 绘制", "https://commons.wikimedia.org/wiki/File:Tuoba-Wei_et_Liu-Song.svg");
  const estuaryLand = source("Natural Earth · 珠江口陆地制图单元", "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-details/");

  // These are cartographic envelopes centred on attested sites. Their radii and
  // rotation control legibility, rather than estimate ancient surveyed borders.
  const zone = (name, lon, lat, halfWidth, halfHeight, tilt, color, note, kind = "influence") => {
    const coordinates = Array.from({ length: 36 }, (_, index) => {
      const theta = index * Math.PI / 18;
      const x = Math.cos(theta) * halfWidth;
      const y = Math.sin(theta) * halfHeight;
      return [lon + x * Math.cos(tilt) - y * Math.sin(tilt), lat + x * Math.sin(tilt) + y * Math.cos(tilt)];
    });
    return { name, coordinates, color, note, kind };
  };
  const bronze = "#ae5832";
  const green = "#267f6b";
  const blue = "#4d679e";
  const violet = "#82619b";
  const ochre = "#9d732d";
  const earlyZones = {
    0: [
      zone("殷墟 · 晚商王都核心", 114.31, 36.12, 1.42, .91, .15, bronze, "以洹河两岸的晚商王都和王陵为锚点，柔边面积用于定位王畿核心。", "core"),
      zone("周原 · 先周活动区", 107.65, 34.45, .83, .47, .03, green, "关中西部发现先周的大型建筑遗存。示意区以周原为中心。"),
      zone("苏埠屯 · 商文化遗存", 118.56, 36.82, .79, .51, .06, violet, "鲁北大墓及青铜器反映商文化联系，苏埠屯的具体政治归属仍有讨论。")
    ],
    1: [
      zone("丰镐 · 西周王室核心", 108.74, 34.23, 1.22, .53, .06, green, "以丰镐定位渭河流域的王室中心。", "core"),
      zone("洛邑 · 西周王室东部支点", 112.50, 34.68, .93, .56, .1, green, "以洛邑定位王室向东经营的支点。", "core"),
      zone("燕 · 琉璃河分封支点", 116.04, 39.60, .73, .58, .1, blue, "以琉璃河燕都和燕侯墓铭文标示西周北方封授。"),
      zone("晋 · 汾河下游分封支点", 111.48, 35.73, .61, .66, -.22, violet, "以曲村一带考古遗址定位晋侯所在地区。"),
      zone("鲁 · 曲阜分封支点", 116.99, 35.61, .75, .54, .1, ochre, "曲阜故城标出鲁国活动的重心。"),
      zone("曾 · 叶家山分封支点", 113.33, 31.71, .71, .59, -.15, blue, "叶家山曾侯墓印证汉水以东的西周封国。")
    ],
    2: [
      { ...zone("周 · 洛邑王畿核心", 112.50, 34.68, .87, .58, .18, green, "周室东迁后的洛邑是王都，王室直接支配的范围难以用一条精确疆线概括。", "core"), fullLabel: "周" },
      { ...zone("晋 · 汾水诸侯核心", 111.33, 35.75, .90, 1.25, -.08, blue, "以新田所在的汾河谷地布局示意。", "core"), fullLabel: "晋" },
      { ...zone("齐 · 临淄诸侯核心", 118.32, 36.86, 1.27, .81, .07, bronze, "齐故城给出临淄位置。柔边范围提供鲁北平原的尺度感。", "core"), fullLabel: "齐" },
      { ...zone("鲁 · 曲阜活动区", 116.99, 35.61, .67, .53, .1, ochre, "以曲阜定位鲁国都邑活动。"), detailOnly: true },
      { ...zone("楚 · 江汉诸侯核心", 112.22, 30.61, 1.46, 1.09, -.21, violet, "江汉平原是春秋楚的重要政治活动区。这里标地区尺度，保留郢都定位争议。", "core"), fullLabel: "楚" }
    ]
  };

  const allPolities = (...corePolities) => ({ corePolities });
  const frontier = (coordinates, label, note, sources, from, to = from) => ({ coordinates, label, note, sources, from, to });
  function contour(index, year, id, near, label, note, citation = datedOutlines, targetSpan = 1.4) {
    // Retain the actual vertices of one short arc around this geographic anchor.
    // This is a labeled excerpt of the dated reconstruction, not a new border.
    const feature = window.TERRITORY_SHAPES[year].find(item => item.id === id);
    const longitudeScale = Math.cos(near[1] * Math.PI / 180);
    const distance = (a, b) => Math.hypot((a[0] - b[0]) * longitudeScale, a[1] - b[1]);
    let nearest;
    for (const ring of feature.rings) {
      if (ring.length < 12) continue;
      for (let vertex = 0; vertex < ring.length - 1; vertex++) {
        const gap = distance(ring[vertex], near);
        if (!nearest || gap < nearest.gap) nearest = { ring, vertex, gap };
      }
    }
    if (!nearest) return [];
    const { ring, vertex } = nearest;
    const edge = direction => {
      const points = [];
      const length = ring.length - 1;
      let cursor = vertex, span = 0;
      while (span < targetSpan && points.length < Math.floor(length / 3)) {
        const next = (length + cursor + direction) % length;
        span += distance(ring[cursor], ring[next]);
        points.push(ring[next]);
        cursor = next;
      }
      return points;
    };
    return [frontier([...edge(-1).reverse(), ring[vertex], ...edge(1)], label, note, [citation], index)];
  }
  const shareLine = (chapter, line, label) => ({ ...line, label, ...chapter });
  const events = window.TERRITORY_EVENTS;
  const riverSegments = (id, from, to) => {
    const event = events[id].changes.find(item => item.lines?.length);
    return event.lines.map(line => ({ ...line, from, to, note: line.note || event.note, sources: event.sources }));
  };
  const qinStates = ["Qin", "Chu", "Zhao", "Wei", "Han", "Qi", "Yan"];
  const songBefore = ["Northern Song", "Liao Dynasty"];
  const songAfter = ["Southern Song", "Great Jin"];
  const longWall = frontier(
    [[109.65, 41.14], [110.21, 41.12], [110.58, 41.16]], "秦长城防线 · 固阳段",
    "沿色尔腾山北侧的固阳秦长城。以文保点为中段锚点概示遗存方向，军事设施与实土疆界各有含义。", [qinWall], 1
  );
  const yumenWall = frontier(
    [[93.843056, 40.372667], [93.863139, 40.350306]], "汉长城防线 · 玉门关",
    "两端取玉门关南支线长城已公布的坐标。短线连接端点以定位防御设施，墙体曲折不逐段绘制。", [hanWall], 1
  );
  const shanhaiWall = frontier(
    [[119.783333, 39.966667], [119.76, 40.01]], "明长城防线 · 山海关",
    "用老龙头和山海关城定位明长城入海区段。短线连接两处地标以示防御方向。", [shanhai], 0
  );
  const nerchinskTreaty = source("故宫博物院 · 中俄尼布楚条约", "https://www.dpm.org.cn/lemmas/241561.html");
  const argunRiver = window.GEO_BASE.rivers.find(river => river.name === "Argun’").path;
  const nerchinskArgun = { ...frontier(argunRiver, "1689年 · 额尔古纳界段",
    "以额尔古纳河今河道定位《尼布楚条约》涉及的一段界河。完整条约界线和东段待议范围须读条约原文。", [nerchinskTreaty], 1),
    year: "1689年", compactLabel: "额尔古纳河", labelSide: "east" };
  const suiRiver = riverSegments("sui-reunion", 2, 3)[0];
  const modernSea = window.TERRITORY_LATE_ERAS["modern-sovereign-china"].event.changes.find(event => event.from === 1 && event.to === 2);

  window.TERRITORY_VISUALS = {
    "pre-qin-foundations": { ...allPolities([], [], []), zones: earlyZones, notes: [
      "柔边色块据遗址示意晚商王都和地方活动区。",
      "以王都及封国遗址示意西周分封网络。",
      "洛邑是王室所在，晋、齐、鲁、楚各有核心地区。"
    ], sources: [yin, zhou, subutun, feudal, capitals] },
    "qin-unification": { ...allPolities(qinStates, ["Qin Dynasty"]), frontiers: [longWall], sources: [qinWall],
      notes: ["晋分出韩、赵、魏；田氏接掌齐国，齐国号沿用。"] },
    "han-hexi": { ...allPolities(["Han Dynasty", "Nanyue"], ["Han Dynasty"]), frontiers: [yumenWall], sources: [hanWall],
      notes: ["秦亡后赵佗据岭南建南越，定都番禺。", "两处斜纹分别标出河西拓展、南越并入汉朝。"] },
    "three-kingdoms": { ...allPolities(["Han Dynasty"], ["Cao Wei", "Shu Han", "Eastern Wu"]), frontiers: contour(
      1, 250, "Shu Han", [107.0, 33.7], "蜀汉北缘 · 三国年图", "节取250年蜀汉在汉中附近的概化轮廓。山间要塞与交通路线的实际归属另见逐年史料。"
    ) },
    "yongjia-southern-northern": { ...allPolities(["Western Jin", "Former Zhao"], ["Western Jin", "Former Zhao"], ["Northern Wei", "Liu Song Dynasty"]), frontiers: contour(
      2, 450, "Liu Song Dynasty", [115.4, 34.5], "魏宋相持 · 刘宋北缘", "从约450年刘宋北部年图提取一段。此后南北交战，州镇的归属继续变化。", weiSong
    ) },
    "sui-reunion": { ...allPolities(["Northern Zhou", "Northern Qi", "Chen Dynasty"], ["Northern Zhou", "Chen Dynasty"],
      ["Sui Dynasty", "Chen Dynasty"], ["Sui Dynasty"]), frontiers: [
      shareLine({ from: 2, to: 2, note: "隋陈沿长江下游对峙。近建康一段用现代河道定位，流路与洲渚曾有变化。", sources: [yangtze] }, suiRiver, "隋陈对峙 · 长江建康段"),
      shareLine({ from: 3, to: 3, note: "隋灭陈后，旧分界所在河段成为同一政权内的交通通道。", sources: [yangtze] }, suiRiver, "隋陈旧界参考 · 长江建康段")
    ], notes: ["东魏、西魏先后由北齐、北周接替；南方已入陈。", "斜纹为北齐旧境归北周，陈仍在南方。",
      "杨坚代北周建隋，陈仍以建康为都。", "589年灭陈后，斜纹所示的陈旧境归隋。"], sources: [yangtze] },
    "tang-west": { ...allPolities(["Sui Dynasty"], ["Tang Dynasty", "Tibetan Empire"]), frontiers: contour(
      1, 750, "Tang Dynasty", [86.0, 41.5], "唐 · 西域南缘年图", "节取750年年图中塔里木盆地以南的概化轮廓。唐在西域并用州县、驻军和地方首领，实际治理强度各处不同。"
    ) },
    "late-tang-contraction": { ...allPolities(["Tang Dynasty", "Tibetan Empire"], ["Tang Dynasty", "Tibetan Empire"], ["Tang Dynasty"]), frontiers: [
      ...contour(1, 800, "Tibetan Empire", [99.7, 38.4], "吐蕃扩展 · 河西年图", "节取800年吐蕃在河西附近的轮廓，和敦煌、北庭等节点相对照。"),
      ...contour(2, 905, "Tang Dynasty", [112.7, 39.0], "名义唐廷范围 · 年图", "节取905年北缘。汴州、太原、成都和扬州等军府已有很强的自主性。")
    ] },
    "five-dynasties-923": allPolities([], []),
    "song-jin": { ...allPolities(songBefore, songAfter), frontiers: riverSegments("song-jin", 1, 1).map(line => ({ ...line, label: "绍兴和议 · 淮河界线参考" })) },
    "mongol-to-yuan": { notes: ["蒙古兴于草原，金、西夏、南宋与大理各据一方。", "紫灰虚边合绘蒙古诸政权，橙色为尚存的南宋。"] },
    "yuan-unification": { ...allPolities(songAfter.concat("Western Xia", "Kingdom of Dali"), ["Southern Song"], ["Yuan Dynasty"]),
      notes: ["南宋、金、西夏与大理仍各据一方。", "橙色为南宋，紫灰虚线合绘蒙古诸政权。",
        "绿斜纹为南宋旧境；半岛紫色含从属关系，高丽王廷仍在。"] },
    "yuan-ming": { ...allPolities(["Yuan Dynasty"], ["Ming Dynasty", "Northern Yuan"]), frontiers: contour(
      1, 1420, "Ming Dynasty", [112.4, 41.6], "明北缘 · 明初年图", "节取1420年明朝北缘概化轮廓，显示朝廷与草原之间的地理关系。明代长城分期建设。"
    ), notes: ["半岛紫色含从属关系，开京标出仍在的高丽王廷。"] },
    "ming-qing": { ...allPolities(["Ming Dynasty", "Later Jin Dynasty"], ["Qing Dynasty"]),
      frontiers: [shanhaiWall, nerchinskArgun], sources: [shanhai, nerchinskTreaty],
      notes: [null, "准噶尔仍据伊犁，1689年清俄议定额尔古纳河等界段。"] },
    "qing-northwest": { ...allPolities(["Qing Dynasty", "Dzungar Khanate"], ["Qing Dynasty"]), frontiers: contour(
      1, 1790, "Qing Dynasty", [79.5, 43.5], "清 · 天山以北年图边缘", "从1790年局部西缘轮廓看伊犁北侧的大势。附近各地的实际驻防和往来需结合章内史料。"
    ) },
    "high-qing-frontiers": { ...allPolities(["Qing Dynasty", "Tibet"], ["Qing Dynasty"]), frontiers: contour(
      1, 1820, "Qing Dynasty", [106.45, 50.25], "清朝北缘 · 恰克图方向", "节取1820年清朝北缘概化轮廓，以恰克图一带定位。详细走向和界标应结合当时界约与地图。"
    ) },
    "amur-frontier": { ...allPolities(["Qing Dynasty", "Russian Empire"], ["Qing Dynasty", "Russian Empire"]), frontiers: riverSegments("amur-frontier", 1, 1).map((line, index) => ({
      ...line, label: index === 0 ? "中俄界线 · 黑龙江段" : "中俄界线 · 乌苏里江段",
      compactLabel: index === 0 ? "黑龙江界线" : "乌苏里江界线", mobileDetailOnly: index !== 0
    })) },
    "taiwan-penghu": { ...allPolities(["Qing Dynasty"], ["Empire of Japan"], ["Republic of China"]), frontiers: [
      ...contour(1, 1900, "Empire of Japan", [121.3, 23.5], "台澎割让 · 台湾岛轮廓", "从1900年图截取台湾岛的示意岸线。《马关条约》另外列明附属岛屿及澎湖列岛。"),
      ...contour(2, 1946, "Republic of China", [121.3, 23.5], "台澎接收 · 台湾岛轮廓", "从1946年图截取台湾岛的示意岸线。受降、接收与地方行政改设可查章内史料。")
    ] },
    "strait-government": { ...allPolities(["Republic of China", "Communist Party of China"], ["Republic of China", "Communist Party of China"], ["People's Republic of China", "Republic of China"]), frontiers: contour(
      2, 1955, "People's Republic of China", [118.4, 24.55], "两岸分治 · 福建沿岸", "线只强调年图中的福建陆地外缘。金门、马祖的实际管辖用小岛点位和史料标示。"
    ) },
    "hong-kong-macao": { ...allPolities(["HKG", "MAC"], ["HKG", "MAC"], ["HKG", "MAC"]), frontiers: contour(
      2, "estuary", "HKG", [114.16, 22.55], "香港特区 · 陆地边缘", "沿用现代陆地轮廓的短段定位香港。海上范围及交接时的填海状态另见正式资料。", estuaryLand, .055
    ).map(line => ({ ...line, fullLabel: "" })) },
    "modern-sovereign-china": { ...allPolities(["Republic of China"], ["People's Republic of China", "Republic of China"], ["CHN", "TWN"]),
      notes: ["1912年图中的库伦，已于1911年宣布自立。", "蒙古于1946年获国民政府承认，1949年与中华人民共和国建交。",
        "中国与蒙古于1962年签订边界条约。海上以北部湾划界为例。"],
      frontiers: modernSea.lines.map(line => ({ ...line, from: 2, to: 2, sources: modernSea.sources })) }
  };
})();
