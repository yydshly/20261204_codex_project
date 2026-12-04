(() => {
  const events = new Map(window.ConflictAtlas.events.map(event => [event.id, event]));
  const dynasties = {
    "西周": "muye western-zhou-fall", "春秋": "chengpu wu-yue-war", "战国": "qin-unification",
    "秦": "qin-collapse", "秦汉之际": "chu-han-contention",
    "西汉": "han-xiongnu-early seven-states-rebellion han-xiongnu-wudi han-nanyue western-regions-protectorate",
    "新汉之际": "xin-han-civil-war", "东汉": "eastern-han-northern-xiongnu yellow-turbans-han-crisis guandu red-cliffs",
    "三国至西晋": "western-jin-unification", "西晋": "eight-princes yongjia-western-jin-fall", "东晋": "fei-river",
    "北魏": "northern-wei-unification six-garrisons-wei-division", "南梁": "hou-jing-rebellion", "北周": "northern-zhou-conquers-qi",
    "隋": "sui-chen sui-goguryeo", "隋唐之际": "tang-unification",
    "唐": "tang-eastern-turk tang-korean-peninsula tang-tubo-anxi an-shi hexilongyou-guiyi huang-chao",
    "后晋": "yan-yun", "北宋": "song-unification song-liao-chanyuan song-xia-qingli jingkang-song-jin",
    "南宋": "song-jin song-yuan", "蒙古汗国": "mongol-xia-jin", "元": "yuan-overseas-wars",
    "元明之际": "ming-founding-war", "明": "jingnan-war tumu-beijing ming-coastal-wokou imjin-war late-ming-liaodong",
    "明清之际": "ming-qing-transition", "明郑": "zheng-dutch-taiwan",
    "清": "three-feudatories penghu-qing-zheng albazin-nerchinsk galdan-khalkha qing-dzungar-tarim qing-burmese-war gurkha-tibet-war white-lotus-rebellion first-opium-war taiping-civil-war second-opium-war nian-rebellion shaanxi-gansu-war xinjiang-ili sino-french-war first-sino-japanese-war boxer-intervention british-tibet-expedition-1904",
    "清末民初": "xinhai-revolution",
    "中华民国": "beiyang-clique-wars northern-expedition first-kuomintang-communist-war chinese-eastern-railway-1929 central-plains-war-1930 manchuria-invasion sino-japanese-war-1937 chinese-civil-war-1946 battle-of-shanghai-1937 taierzhuang-xuzhou-1938 battle-of-wuhan-1938 liaoshen-campaign-1948 huaihai-campaign-1948 pingjin-campaign-1948 yangtze-crossing-campaign-1949",
    "中华人民共和国": "korean-war taiwan-strait-crises sino-indian-war-1962 sino-soviet-border-1969 sino-vietnamese-war-1979"
  };
  for (const [name, ids] of Object.entries(dynasties)) {
    for (const id of ids.split(" ")) events.get(id).dynasty = name;
  }
  const followUps = [
    ["first-sino-japanese-war", "russo-japanese-war-manchuria"],
    ["sino-vietnamese-war-1979", "laoshan-vi-xuyen", "sino-vietnam-land-boundary"]
  ];
  for (const ids of followUps) {
    for (const id of ids) events.get(id).related = ids.filter(other => other !== id);
  }

  const phase = (date, summary, label) => ({ date, summary, label });
  const state = (status, holder) => ({ status, holder });
  const point = (name, lon, lat, before, after, during) => ({ name, lon, lat, before, after, during });
  const held = holder => state("held", holder);
  const captured = holder => state("captured", holder);
  const occupied = holder => state("occupied", holder);
  const restored = holder => state("restored", holder);
  const ceded = holder => state("ceded", holder);
  const boundary = holder => state("boundary", holder);
  const contested = holder => state("contested", holder);
  const compare = (id, before, after, sites, note, { during, sources } = {}) => {
    events.get(id).control = { before, during, after, sites, note, sources };
  };

  compare("qin-unification",
    phase("约前260年", "秦、赵、魏、齐各有政治中心。", "兼并前"),
    phase("前221年", "秦兼并六国后，三座旧国都先后进入秦的管辖。"), [
      point("咸阳", 108.78, 34.42, held("秦国都城"), held("秦帝国都城")),
      point("邯郸", 114.48, 36.59, held("赵国都城"), captured("前228年秦取邯郸")),
      point("大梁", 114.35, 34.80, held("魏国都城"), captured("前225年秦取大梁")),
      point("临淄", 118.34, 36.85, held("齐国都城"), captured("前221年齐降秦"))
    ], "取旧都作相对位置参照。不同地方并入秦的时间先后有别。地方范围见疆域年图。");

  compare("han-nanyue",
    phase("前112年战前", "岭南与红河三角洲部分地区，由南越政权以不同方式控制。"),
    phase("前111年及其后", "南越覆亡，汉廷在相关地带设置南海、苍梧、交趾等郡。"), [
      point("番禺", 113.26, 23.13, held("南越都城"), captured("汉取南越都城，置南海郡")),
      point("苍梧一带", 111.32, 23.49, held("南越苍梧王所在区域"), captured("进入汉苍梧郡的行政范围")),
      point("交趾一带", 105.86, 21.03, held("南越统治范围南部"), captured("汉在红河流域设置交趾郡"))
    ], "郡名用今地近似定位。行政设置与各地实际统治深度仍需逐地考察。");

  compare("sui-chen",
    phase("588年冬以前", "陈以建康为都，隋已控制广陵所在的长江北岸。"),
    phase("589年", "建康失守。陈原有的下游长江南岸政治与交通枢纽由隋接管。"), [
      point("建康", 118.79, 32.06, held("陈都"), captured("隋军入城，陈朝终结")),
      point("京口", 119.45, 32.20, held("陈，长江南岸"), captured("隋接管长江南岸交通据点")),
      point("广陵", 119.42, 32.39, held("隋，长江北岸"), held("隋继续管辖"))
    ], "点位对应今日城市附近。两岸的行政范围可在同篇疆域年图查看。");

  compare("an-shi",
    phase("755年起兵前", "范阳、洛阳、长安均在唐廷的军政体系内。"),
    phase("763年叛乱结束", "唐廷取回两京，河北降将仍掌握不少地方军政权。"), [
      point("范阳一带", 116.28, 39.89, held("唐范阳节度使辖地"), held("名义归唐，由原燕将掌有地方军政权"), captured("安禄山据此起兵")),
      point("洛阳", 112.45, 34.62, held("唐东都"), restored("唐于762年再次收复"), occupied("安史政权占领并建立政权中心")),
      point("长安", 108.94, 34.26, held("唐都"), restored("唐于757年收复"), occupied("756年陷于安史军"))
    ], "战中图取756年。吐蕃763年入长安是另一次短期占领。河北的战后实际控制与州镇名义隶属有别。", {
      during: phase("756年两京失守后", "叛军先入洛阳，次年攻入长安。")
    });

  compare("song-jin",
    phase("1140年交战阶段", "开封已在金控制下，川陕及淮河一线的控制与割地条件尚在争议中。", "议和前"),
    phase("1141年议和至1142年落实", "东段以淮水中流为界。西段涉及大散关与州县交割。", "议和后"), [
      point("开封", 114.35, 34.80, held("金控制开封"), held("归金管辖")),
      point("临安", 120.17, 30.22, held("南宋朝廷驻地"), held("南宋继续管辖")),
      point("淮水中游", 117.36, 32.94, contested("宋金反复争夺江淮地带"), boundary("东段议定以淮水中流为界")),
      point("大散关", 106.96, 34.26, contested("川陕争夺及议界涉及的关口"), boundary("西段议界参照。周围州县另有交割"))
    ], "河流和关口是条文所涉的地理参照点。中间地段及各州县需结合逐段记录辨认。");

  compare("song-yuan",
    phase("1235年前后", "襄阳与临安仍属南宋，蒙古已据原金朝大部分核心区域。"),
    phase("1279年", "元先后控制襄阳、临安。崖山战后南宋余部覆亡。"), [
      point("襄阳", 112.15, 32.01, held("南宋北部据点"), captured("1273年襄樊转入元的控制")),
      point("临安", 120.17, 30.22, held("南宋朝廷驻地"), captured("1276年降元")),
      point("崖山沿岸", 113.10, 22.27, held("南宋辖境的沿海地区"), captured("南宋行朝覆亡，沿岸为元所控制"))
    ], "崖山用今新会近海作区域参照，海战水域与岸上县域各有范围。");

  compare("ming-qing-transition",
    phase("1644年春", "北京仍由明廷控制。山海关为明朝驻守的关口。"),
    phase("1662年永历政权覆亡后", "清廷已在北京建都，并于1659年取昆明。南明永历政权于1662年终结。"), [
      point("北京", 116.40, 39.91, held("明朝都城"), captured("1644年清接管并迁都"), captured("大顺军进入北京")),
      point("山海关", 119.75, 39.99, held("明军驻守"), captured("清军入关后归清控制"), held("吴三桂仍在此驻守")),
      point("昆明", 102.71, 25.04, held("明朝云南府"), captured("清军取昆明"), held("明末地方势力仍在，随后另有多次易手"))
    ], "战中图取大顺入北京后、清军入关以前。昆明后来经历大西、南明等阶段，见事件经过。", {
      during: phase("1644年大顺进入北京后", "大顺一度控制北京，其在京统治结束后清朝接管。")
    });

  compare("penghu-qing-zheng",
    phase("1683年战前", "郑氏政权控制澎湖及台湾西南政治中心。"),
    phase("1684年清设台湾府", "郑氏降清后，澎湖、台湾府城进入清的地方行政体系。"), [
      point("澎湖", 119.57, 23.57, held("郑氏控制"), captured("清控制澎湖")),
      point("台湾府城", 120.20, 22.99, held("郑氏政治中心，今台南"), captured("清置台湾府，府治在今台南"))
    ], "两点代表岛屿与区域。清廷初期行政深入程度在台湾各地有差别。");

  compare("albazin-nerchinsk",
    phase("1685年围城以前", "俄方在雅克萨设据点。清俄尚未签署界约。"),
    phase("1689年议定及随后撤离", "俄方按约撤出雅克萨并拆除据点。条约以部分河流、山岭议定边界，另有待议地段。"), [
      point("雅克萨", 124.09, 53.38, held("俄方在此设防并驻人"), state("withdrawn", "俄方依约拆城撤离。地段纳入约定的清方一侧")),
      point("尼布楚", 116.59, 51.98, held("俄方据点"), held("俄方据点，条约在附近签订"))
    ], "两点是战场和议约地点。《尼布楚条约》列举额尔古纳河、格尔必齐河等界线，尼布楚城是签约地点。", {
      sources: [["《尼布楚条约》汉文界碑释文", "https://zh.wikisource.org/zh-hans/尼布楚條約_(漢文界碑)"]]
    });

  compare("first-opium-war",
    phase("1840年战前", "香港岛、定海与鼓浪屿均由清朝管辖。"),
    phase("1846年定海交还后", "香港岛按1842年条约割让。定海、鼓浪屿在临时驻守结束后由清恢复管辖。"), [
      point("香港岛", 114.17, 22.26, held("清属新安县一带"), ceded("1842年《南京条约》第三款割让英国"), occupied("英军1841年开始占据")),
      point("定海", 122.10, 30.02, held("清定海县，舟山"), restored("1846年英军撤出，清恢复管辖"), occupied("英军第二次攻占后暂驻，条约第十二款规定撤军条件")),
      point("鼓浪屿", 118.07, 24.45, held("清，厦门附近"), restored("英军按约撤离，清恢复管辖"), occupied("英军暂驻，条约第十二款规定撤军条件"))
    ], "割让与临时驻守分别见条约第三、十二款。港口开放通商另有规定。", {
      during: phase("1842年签约前", "英军已占香港岛，并在定海与鼓浪屿等地点驻守。"),
      sources: [["东京大学东洋文化研究所资料库 · 《南京条约》英文本", "https://worldjpn.net/documents/texts/pw/18420829.T1E.html"]]
    });

  compare("second-opium-war",
    phase("1858年瑷珲签约前", "清朝的东北边地跨越黑龙江两岸，涉及乌苏里江以东海岸。", "订约前"),
    phase("1860年中俄《北京条约》后", "黑龙江北岸的安排获确认，乌苏里江以东沿海划归俄国。", "订约后"), [
      point("瑷珲", 127.50, 49.98, held("清，黑龙江右岸军政据点"), held("右岸该地仍属清")),
      point("黑龙江北岸海兰泡一带", 127.53, 50.26, contested("在旧约划定的清方一侧，俄方已在黑龙江北岸设据点"), ceded("北岸大片土地划归俄国。居民与留地例外另见条约")),
      point("乌苏里江口", 134.99, 48.45, held("清东北边地的水路参照"), boundary("黑龙江与乌苏里江交会，1860年界约的地理参照")),
      point("海参崴所在海湾", 131.88, 43.12, held("清朝原有的乌苏里江以东沿海"), ceded("乌苏里江以东地带划归俄国"))
    ], "本图聚焦东北条约。1858年文本先规定乌苏里江以东由双方共管，清廷当时未批准。1860年另有明确安排。江东居民及留地安排须查条文。", {
      sources: [
        ["东京大学东洋文化研究所资料库 · 《瑷珲条约》文本", "https://worldjpn.net/documents/texts/pw/18580516.T1C.html"],
        ["Ivan Sablin 著作导论 · 俄方在黑龙江沿岸建立据点", "https://api.pageplace.de/preview/DT0400.9780429848247_A37418047/preview-9780429848247_A37418047.pdf#page=19"]
      ]
    });

  compare("xinjiang-ili",
    phase("1871年俄军进入伊犁前", "伊犁、喀什等地已在1860年代的战乱中脱离清廷实际控制。", "俄占前"),
    phase("1881年条约至1882年交收", "清恢复伊犁大部分地区管辖。霍尔果斯河等进入改订条文。伊犁西部部分地段留归俄国。", "交收后"), [
      point("伊犁城一带", 81.32, 43.92, held("当地伊犁政权控制，原清伊犁将军辖区"), restored("交还清方"), occupied("1871年起俄军占领伊犁")),
      point("喀什噶尔", 75.99, 39.47, held("阿古柏政权控制"), restored("清在1877年恢复控制"), held("阿古柏政权活动中心")),
      point("霍尔果斯河一带", 80.42, 44.17, contested("旧定界及驻守状况受战乱影响"), boundary("《伊犁条约》第七条以此河部分河段作为新界线"), occupied("俄占伊犁期间，实际控制与旧界约有差异"))
    ], "霍尔果斯标记提示条约所涉地带，界线须按第七条及相应勘界材料查对。伊犁城定位取今伊宁附近。", {
      during: phase("1871年俄军占伊犁后", "俄方在伊犁建立占领管治，喀什仍处于阿古柏势力之下。"),
      sources: [["东京大学东洋文化研究所资料库 · 《伊犁条约》", "https://worldjpn.net/documents/texts/pw/18810224.T1C.html"]]
    });

  compare("first-sino-japanese-war",
    phase("1894年开战前", "台湾、澎湖、辽东均由清管辖。"),
    phase("1895年还辽协定后", "台湾、澎湖按《马关条约》割让日本。辽东随后依还辽协定归还清朝。"), [
      point("台湾（台南）", 120.20, 22.99, held("清台湾省辖地"), ceded("《马关条约》割让，日方经战事陆续接管")),
      point("澎湖（马公）", 119.57, 23.57, held("清管辖"), ceded("早在签约前已被日军占领，随后按约割让")),
      point("旅顺", 121.25, 38.80, held("清辽东军港"), restored("曾被日军攻占，划入割让范围后按还辽协定归清"))
    ], "台湾、澎湖与辽东的三处标记分别代表不同条约结果。辽东其后发生的租借另见日俄战争条目。", {
      sources: [["《辽南条约》及议定专条文本", "https://zh.wikisource.org/zh-hans/遼南條約"]]
    });

  compare("chinese-civil-war-1946",
    phase("1946年全面内战起始阶段", "国民政府在南京办公，并控制北平、徐州等主要城市。", "战争初期"),
    phase("1949年末", "北平、徐州、南京均由中共领导的力量相继接管。中华民国政府机构迁台。"), [
      point("北平 / 北京", 116.40, 39.91, held("国民政府控制北平"), captured("1949年和平接管后成为中华人民共和国首都")),
      point("徐州", 117.19, 34.26, held("国民政府控制的交通枢纽"), captured("1948年末解放军接管")),
      point("南京", 118.80, 32.06, held("国民政府驻地"), captured("1949年4月解放军接管")),
      point("台北", 121.52, 25.04, held("中华民国政府已接收台湾，台北为地方行政中心"), held("实际管辖延续，迁台的政府机构在此办公"))
    ], "四点说明城市控制与实际行政中心的变化。海峡两岸分治格局另见疆域年图。", {
      sources: [["1949年外交照会 · 中华民国政府机构迁台", "https://history.state.gov/historicaldocuments/frus1949v08/d852"]]
    });

  compare("liaoshen-campaign-1948",
    phase("1948年9月", "国民党军仍据锦州、长春、沈阳，东北的多数地带已发生控制变化。"),
    phase("1948年11月初", "三个城市均由解放军控制。"), [
      point("锦州", 121.13, 41.12, held("国民党军控制"), captured("10月15日由解放军攻占")),
      point("长春", 125.32, 43.89, held("国民党军据城，外有围困"), captured("10月中下旬在守军起义、投降后由解放军接管")),
      point("沈阳", 123.43, 41.81, held("国民党军东北指挥中心"), captured("11月2日由解放军接管"))
    ], "点位标示城市接管，不同于战役前的各县控制区或城市周围战线。");

  compare("huaihai-campaign-1948",
    phase("1948年11月战役开始前", "国民党军仍据徐州和宿县。"),
    phase("1949年1月战役结束", "宿县、徐州已先后易手。"), [
      point("宿县", 116.97, 33.65, held("国民党军控制县城，今安徽宿州"), captured("1948年11月16日解放军攻占")),
      point("徐州", 117.19, 34.27, held("国民党军徐州剿总驻地"), captured("国民党军撤出后，12月1日解放军进入"))
    ], "代表两个城市接管时点。碾庄、双堆集、陈官庄各片战场见地理定位。", {
      sources: [
        ["《中国共产党大事记》· 1948年11月", "https://cpc.people.com.cn/GB/64162/64164/4416006.html"],
        ["江苏党史网 · 江苏解放概况", "https://www.jsdsw.org.cn/web/detail/detail.html?id=1779"]
      ]
    });

  compare("pingjin-campaign-1948",
    phase("1948年11月战役开始前", "傅作义所部国民党军城防分布在平津和张家口等地。"),
    phase("1949年1月31日", "三个城市均由解放军控制。北平通过协议交接。"), [
      point("张家口", 114.89, 40.81, held("国民党军控制"), captured("1948年12月下旬由解放军攻占")),
      point("天津", 117.20, 39.12, held("国民党军控制"), captured("1949年1月15日由解放军攻占")),
      point("北平", 116.40, 39.91, held("国民党军控制"), captured("达成和平协议后，1月31日由解放军接管"))
    ], "同为城市易手，天津经战事攻占，北平经协议移交。地图保留两者的区别。");

  compare("yangtze-crossing-campaign-1949",
    phase("1949年4月渡江前", "南京、杭州与上海均由国民政府方面控制。"),
    phase("1949年6月初", "南京、杭州、上海分别于4至5月先后易手。"), [
      point("南京", 118.80, 32.05, held("国民政府旧都与长江防区"), captured("4月23日由解放军接管")),
      point("杭州", 120.16, 30.25, held("国民政府方面控制"), captured("5月初由解放军接管")),
      point("上海", 121.47, 31.23, held("国民政府方面控制"), captured("5月下旬由解放军接管"))
    ], "三座城市的接管在不同日子完成。点位供对照长江下游与东南沿海的格局。");

  compare("sino-vietnamese-war-1979",
    phase("1979年2月开战前", "越南管辖本图所示城市。陆地边界的部分段落存在争议。"),
    phase("1979年3月撤军后", "中方撤出标记城市，越方恢复当地实际管辖。"), [
      point("谅山", 106.76, 21.85, held("越南管辖"), restored("中方撤离，恢复越方管辖"), occupied("中国军队占据市区")),
      point("老街", 103.96, 22.50, held("越南管辖"), restored("中方撤离，恢复越方管辖"), occupied("中国军队一度控制城镇")),
      point("高平", 106.26, 22.67, held("越南管辖"), restored("中方撤离，恢复越方管辖"), occupied("中国军队一度控制城镇"))
    ], "战时图汇总各处一度被占的阶段，日期并不完全相同。后来的边境冲突及定界另有各自的时间线。", {
      during: phase("1979年2—3月战事阶段", "中方一度控制多处边境城市及周边区域。")
    });
})();
