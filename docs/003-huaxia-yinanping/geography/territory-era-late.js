(() => {
  const source = (title, url) => ({title, url});
  const polity = (id, name, color, note, shortName) => ({id, name, color, note, shortName});
  const place = (name, lon, lat, owner, note) => ({name, lon, lat, owner, note});
  const snapshot = (year, label, polities, places, description) => ({year, label, polities, places, description});
  const point = (coordinates, label, owner) => ({coordinates, label, owner});

  const gazetteer = source("故宫博物院 · 嘉庆朝《大清一统志》抄本", "https://www.dpm.org.cn/ancient/mingqing/149153.html");
  const qingAtlas = source("北京大学课程 · 谭其骧《中国历史地图集》清全图（1820年）", "https://courses.edx.org/asset-v1%3APekingX%2B02132750x%2B2015T3%2Btype%40asset%2Bblock/12-1.pdf#page=11");
  const qingSystems = source("国家民委 · 1820年清的疆域与多元治理", "https://www.neac.gov.cn/seac/c103391/202311/1168823.shtml");
  const iliStudy = source("孔乾鹏 · 清朝为何选择伊犁为治理中心", "https://iqh.ruc.edu.cn/old/qdbjmzyj/bj_ztyj/xbbj/e4e7d6283ec349a4b8fbb909690bfb77.htm");
  const steppe = source("周伟洲 · 清代驻藏大臣巡边制度考", "https://www.cssn.cn/mzx/xksy_lswh/202208/t20220803_5447840.shtml");
  const nativeOffices = source("故宫博物院 · 改土归流", "https://www.dpm.org.cn/lemmas/241788.html");
  const taiwanPrefecture = source("中央研究院台湾史研究所 · 清代台湾行政区划沿革", "https://thcts.sinica.edu.tw/themes/rc03-1.php");
  const cliopatria = source("Bennett 等 · Cliopatria 历史控制范围及绘制方法", "https://doi.org/10.1038/s41597-025-04516-9");
  const newRepublic = source("全国政协 · 建立民国、清帝退位与《临时约法》", "https://www.cppcc.gov.cn/zxww/xinhai100/jlmg/index.shtml");
  const outerMongolia = source("美国国务院历史档案 · 1911—1912年的外蒙古政权", "https://history.state.gov/historicaldocuments/frus1945Berlinv02/d1215");
  const mongoliaRecognition = source("美国国务院历史档案 · 1946年国民政府承认外蒙古独立", "https://history.state.gov/historicaldocuments/frus1946v10/d961");
  const mongoliaRelations = source("中国外交部 · 中蒙关系回顾", "https://www.mfa.gov.cn/gjhdq_676201/gj_676203/yz_676205/1206_676740/1206x2_676760/201811/t20181104_7987956.shtml");
  const officialChina = source("中国外交部 · 中国全图，含横版与竖版原图", "https://www.mfa.gov.cn/web/ziliao_674904/zgdt/202607/t20260722_11989560.shtml");
  const mapUnits = source("Natural Earth · 1∶1000万陆地行政制图单元，按实际控制概化", "https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-details/");
  const unSeat = source("联合国大会 · 第2758（XXVI）号决议原文", "https://digitallibrary.un.org/record/192054/?ln=zh_CN");
  const mongoliaBoundary = source("外交部条约库 · 1962年中蒙边界条约", "https://treaty.mfa.gov.cn/tykfiles/20180718/1531876993007.pdf");
  const chinaSea = source("《中华人民共和国领海及毗连区法》第二条", "https://www.mee.gov.cn/ywgz/fgbz/fl/202303/t20230314_1019569.shtml");
  const seaLaw = source("联合国海洋法公约 · 第2、3、56、57条", "https://www.un.org/depts/los/convention_agreements/texts/unclos/UNCLOS-TOC.htm");
  const seaFeatures = source("中国科学院地理科学与资源研究所 · 南海诸岛地形", "https://www.igsnrr.cas.cn/cbkx/kpyd/zgdl/cnh/202009/t20200910_5692436.html");
  const southernShoal = source("中国地方志工作办公室 · 曾母暗沙坐标与地貌", "https://zhongguodiqing.cn/zgzz/201904/t20190428_4871408.shtml");
  const gulfTreaty = source("中越北部湾划界协定 · 第二至五条，界点坐标及其含义", "https://www.mfa.gov.cn/web/wjb_673085/zzjg_673183/bjhysws_674671/bhgjty/hyhjsbty/202303/P020230320586210738711.pdf");
  const gulfEffective = source("中国外交部 · 中越北部湾划界协定，2004年互换批准书", "https://www.mfa.gov.cn/web/ziliao_674904/tytj_674911/tyfg_674913/200407/t20040730_7949479.shtml");
  const diaoyu = source("中国外交部 · 钓鱼岛及其附属岛屿的领海基线声明", "https://www.mfa.gov.cn/web/wjb_673085/zzjg_673183/bjhysws_674671/bhsmgb/201209/t20120910_320427.shtml");
  const straitArchives = source("美国国务院历史档案 · 1949年行政机关迁台", "https://history.state.gov/historicaldocuments/frus1949v08/d852");
  const hongKongLaw = source("香港特别行政区基本法 · 序言", "https://www.basiclaw.gov.hk/sc/basiclaw/preamble.html");
  const macaoLaw = source("澳门特别行政区公报 · 实施澳门基本法的决定", "https://bo.dsaj.gov.mo/i/1999/01/aviso05_cn.asp");

  const qing = polity("Qing Dynasty", "清朝疆域", "#74977b", "内地州县、蒙古盟旗、边地军府和西藏地方制度同在一个王朝体系中。", "清");
  const tibetQing = polity("Tibet", "西藏地方（清朝体系）", "#9e9c76", "清廷已派驻藏大臣，达赖喇嘛及地方机构在藏地继续管理政教事务。", "西藏地方");
  const joseon = { ...polity("Joseon", "朝鲜王朝", "#a0a6ae", "与清廷有朝贡关系，自有王室和地方官制。", "朝鲜"), contextOnly:true };
  const edo = { ...polity("Tokugawa Shogunate", "日本（江户幕府）", "#b5a397", "与清朝为相邻而各自治理的政权。", "江户幕府"), contextOnly:true };
  const republic1912 = polity("Republic of China", "中华民国政府管辖范围", "#7a9bac", "清帝退位，中华民国成立；各地的实际管辖与《临时约法》中的领土表述有差别。", "中华民国");
  const mongolia1912 = polity("Great Mongol State", "外蒙古地方政权", "#ae9a71", "库伦方面于1911年自立，1912年获得俄国支持；民国政府当时没有承认其独立。", "外蒙古地方");
  const tibet1912 = polity("Tibet", "西藏地方政府", "#9e9c76", "清亡后西藏局势重组，中央与地方的关系及边界仍处于交涉中。", "西藏地方");
  const japan1912 = polity("Empire of Japan", "日本帝国及实际管辖区", "#baa195", "日本已依据《马关条约》取得台湾、澎湖，当时仍实行殖民统治。", "日本");
  const prc1955 = polity("People's Republic of China", "中华人民共和国政府管辖范围", "#748f79", "中华人民共和国于1949年在北京成立，中华人民共和国中央人民政府管辖大陆。", "中华人民共和国");
  const roc1955 = polity("Republic of China", "中华民国政府实际管辖区", "#7e9caf", "中华民国政府于1949年迁台，此后实际管辖台湾、澎湖、金门、马祖等地。", "台澎等地");
  const mainland = polity("CHN", "大陆、海南等实际管辖区", "#748f79", "色块取 Natural Earth 对实际行政或控制的陆地概化，官方版图见本章出处。", "中国大陆");
  const hk = { ...polity("HKG", "香港特别行政区", "#438773", "1997年7月1日，中国对香港恢复行使主权，香港特别行政区成立。"), hideFullLabel: true };
  const macao = { ...polity("MAC", "澳门特别行政区", "#438773", "1999年12月20日，中国对澳门恢复行使主权，澳门特别行政区成立。"), hideFullLabel: true };
  const taiwan = polity("TWN", "台湾、澎湖及部分近岸岛屿", "#7e9caf", "按台北方面的实际行政图层着色；中国政府在官方全图中将台湾列为中国领土。", "台湾、澎湖");
  const paracels = { ...polity("PFA", "西沙部分岛屿", "#748f79", "这些岛屿目前由中华人民共和国控制，越南和台湾方面也提出主张。"), hideLabel:true };
  const spratlys = { ...polity("PGA", "南沙部分岛礁", "#a4a8a4", "只标数据库记录的部分岛礁。该群岛涉及多方主张、驻守及海域争议。"), hideLabel:true };

  const qingBeijing = place("北京", 116.39, 39.91, "清朝都城", "京师统辖内地省、府、州、县，并通过理藩院与驻防体系联络边地。");
  const lhasaQing = place("拉萨", 91.13, 29.65, "西藏地方（清朝体系）", "驻藏大臣与达赖喇嘛等处理政务；1793年后的制度进一步规定了驻藏大臣职责。");
  const kashgarQing = place("喀什噶尔", 75.99, 39.47, "清朝治理下的南疆", "驻防官员与当地伯克共同承担绿洲军政和民政。");
  const urgaQing = place("乌里雅苏台", 96.84, 47.74, "清朝蒙古军政驻地", "将军驻地；喀尔喀蒙古保留盟旗组织，军务和边务由清廷派员统辖。");
  const iliQing = place("惠远城", 80.75, 44.00, "清朝伊犁将军驻地", "伊犁将军于1762年设置，原惠远城次年兴建，是天山南北的军政中心。");
  const qiqiharQing = place("齐齐哈尔", 123.95, 47.33, "清朝黑龙江将军驻地", "东北大部设将军辖区，军府体系与内地省制并行。");
  const kunmingQing = place("昆明", 102.71, 25.04, "清朝云南省", "西南多地通过改土归流增设流官，一些地区仍保留土司。");
  const taiwanQing = place("台湾府", 120.20, 22.99, "清朝福建省下属府", "府治在今台南，府县治理主要沿岛西扩展，山地有原住民族各自的社会与生活空间。");
  const sakhalinQing = place("库页岛", 142.82, 50.10, "清代东北边疆记载", "清代曾通过贡赏等方式联系岛上部族；地图色块没有完整画出此类边地关系。");

  const nowBeijing = place("北京", 116.39, 39.91, "中华人民共和国首都", "1949年10月1日，中华人民共和国中央人民政府在北京宣告成立。");
  const nowTaipei = place("台北", 121.52, 25.04, "台北方面实际行政中心", "1949年中华民国政府机构迁至台北。海峡两岸的实际行政延续分治。");
  const kinmen = place("金门", 118.32, 24.44, "台北方面实际管辖", "靠近福建厦门，地图上以地点补足小岛在全图缩放中的辨识度。");
  const matsu = place("马祖", 119.94, 26.16, "台北方面实际管辖", "位于福建闽江口外，地图上以地点补足小岛在全图缩放中的辨识度。");
  const nowHongKong = place("香港", 114.17, 22.28, "中华人民共和国香港特别行政区", hk.note);
  const nowMacao = place("澳门", 113.55, 22.20, "中华人民共和国澳门特别行政区", macao.note);
  const island = (name, lon, lat, owner, note) => ({
    ...place(name, lon, lat, owner, note), group:"沿海岛礁（地理定位）", color:"#345f77"
  });

  // Article II lists ITRF96 angular coordinates. At the atlas scale they are
  // drawn as WGS84 lon/lat, with the legal distinction at point 9 retained.
  const gulfDms = [
    [[108,6,4.3],[21,28,12.5]], [[108,6,1.6],[21,28,1.7]],
    [[108,5,57.7],[21,27,50.1]], [[108,5,51.5],[21,27,39.5]],
    [[108,5,39.9],[21,27,28.2]], [[108,5,38.8],[21,27,23.1]],
    [[108,5,43.7],[21,27,8.2]], [[108,8,5],[21,16,32]],
    [[108,12,31],[21,12,35]], [[108,22,45],[20,24,5]],
    [[107,55,47],[19,57,33]], [[107,31,40],[19,39,33]],
    [[107,21,0],[19,25,26]], [[107,12,43],[19,25,26]],
    [[107,11,23],[19,16,4]], [[107,9,34],[19,12,55]],
    [[107,9,34],[18,42,52]], [[107,34,0],[18,13,49]],
    [[107,37,34],[18,7,8]], [[107,39,9],[18,4,13]],
    [[107,58,0],[17,47,0]]
  ];
  const gulf = gulfDms.map(pair => pair.map(([d,m,s]) => d + m / 60 + s / 3600));
  const agreedSea = [
    {coordinates:gulf.slice(0, 9), label:"北部湾领海分界（界点1—9）", kind:"territorialSea", note:"2000年协定签署，2004年生效。"},
    {coordinates:gulf.slice(8), label:"北部湾专属经济区与大陆架分界（界点9—21）", compactLabel:"北部湾海洋权益分界", kind:"maritimeRights", note:"这是双方约定的海洋权利分界。"}
  ];

  window.TERRITORY_LATE_ERAS = {
    "high-qing-frontiers": {
      chapter: {
        id:"high-qing-frontiers", era:"盛清", date:"约1759—1820年", shortTitle:"盛清多民族疆域定型",
        title:"从省府州县到盟旗与军府，清廷怎样治理广阔疆域",
        bounds:[72,16,145,57], overviewBounds:[66,14,148,59], defaultOverview:true,
        lead:"从北京沿地图分别看向乌里雅苏台、伊犁、拉萨、昆明和台湾府。全图呈现同一王朝的广阔统治范围，点开驻地可见各地制度。",
        maps:[
          snapshot("1759", "1759年 · 天山南北纳入清廷治理", [qing, tibetQing], [
            qingBeijing, urgaQing, place("伊犁河谷", 81.30, 43.92, "新纳入的西北边地", "准噶尔汗国覆亡后，清廷开始重建驻防与屯田。"),
            kashgarQing, lhasaQing, taiwanQing
          ], "清廷已在蒙古实行盟旗制度、在卫藏派驻大臣；1759年结束天山以南主要战事，随后设置伊犁将军。源数据单列西藏地方层。"),
          snapshot("1820", "1820年 · 嘉庆时期清朝全局", [qing, joseon, edo], [
            qingBeijing, urgaQing, iliQing, qiqiharQing, lhasaQing, kunmingQing, taiwanQing, sakhalinQing
          ], "《嘉庆重修一统志》以1820年为断限。中原和西南各省、蒙古盟旗、天山南北军府、青藏高原诸地及福建台湾府，已纳入清朝各有分工的治理体系。")
        ],
        cause:"从东北入关、经营蒙古和青藏高原，到平定准噶尔及天山以南的战事，清廷逐步建立一套差异化的治理安排。内地主要实行省、府、州、县制；蒙古有盟旗，东北和新疆设置将军辖区，卫藏由驻藏大臣与地方机构共同处理事务。",
        effect:"伊犁驻防城、屯田和驿站使西北军政能持续运作，南疆绿洲多由伯克承担地方事务。西南改土归流后，各地仍有不同的土司与流官安排。台湾府隶福建，府县覆盖与岛内原住民族社群的分布各有延续。",
        aside:{label:"用一部地志横看各地", text:"嘉庆《大清一统志》分列皇舆全图、各省和蒙古各藩，并记录府州县、城池、户口田赋等。与现代地图上的行政区名称逐一对读，有助于理解制度如何承接与变化。", href:qingAtlas.url, linkTitle:"打开1820年清全图"},
        limits:"1759年和1820年的色块为历史重建。前图单列西藏地方层，后图把藏地并入清的轮廓，两幅图都需结合驻藏制度阅读。库页岛关系、台湾山地和西北部族活动的细节超出年图精度。朝鲜、日本为对照的邻国。",
        sources:[gazetteer, qingAtlas, qingSystems, iliStudy, steppe, nativeOffices, taiwanPrefecture, cliopatria],
        related:{title:"康雍乾怎样治理疆域和财政", href:"../index.html#chapter/research-qing-governing-frontiers"}
      },
      story:{
        act:5, changeSummary:"天山南北纳入清廷，清朝疆域在嘉庆时期的地志中完整呈现。",
        causeTags:["边地驻防", "多元治理"], causeBrief:"清廷按各地情形并用省县、盟旗和军府。",
        chinaShift:"多种制度共同治理的广阔疆域，为近现代中国的形成奠定基础。"
      },
      event:{layer:null, changes:[{from:0, to:1,
        note:"清廷以省县、盟旗、军府和驻藏大臣治理不同地区。点开驻地，可见这些制度如何在同一王朝内并行。",
        sources:[gazetteer, qingSystems, iliStudy, steppe]
      }]}
    },
    "modern-sovereign-china": {
      chapter: {
        id:"modern-sovereign-china", era:"近现代", date:"1912年至今", shortTitle:"从王朝疆域到现代主权中国",
        title:"从地方建置与藩部，到现代陆海边界",
        bounds:[72,3,137,55], overviewBounds:[66,2,143,58], defaultOverview:true,
        lead:"用同一视野对读1912年、1955年和当代。陆地图层显示实际行政或控制，沿海标记供定位，北部湾线则有双方协定坐标可查。",
        maps:[
          snapshot("1912", "1912年 · 民国建立与管辖重组", [republic1912, mongolia1912, tibet1912, japan1912], [
            place("南京", 118.80, 32.05, "中华民国临时政府", "1912年1月，孙中山在此就任临时大总统。"),
            place("北京", 116.39, 39.91, "中华民国政府", "清帝于2月退位；袁世凯3月在北京就任临时大总统。"),
            place("库伦", 106.92, 47.92, "外蒙古地方政权驻地", "库伦方面1911年自立，次年获得俄国支持。蒙古人民共和国1924年才成立。"),
            place("拉萨", 91.13, 29.65, "西藏地方政府驻地", "清亡之际地方政局重组，后续仍有中央与地方及对外交涉。"),
            place("台北", 121.52, 25.04, "日本殖民统治下的台湾", "1895年《马关条约》割让台湾、澎湖，1912年仍为日本所管辖。")
          ], "清帝退位和《临时约法》确立共和政体；民国提出对原清疆域的继承，而外蒙古、西藏等地的实际政局各有变化，台澎仍由日本管辖。"),
          snapshot("1955", "1955年 · 新中国成立后的两岸格局", [prc1955, roc1955], [
            nowBeijing, nowTaipei, kinmen, matsu,
            place("乌兰巴托", 106.92, 47.92, "蒙古人民共和国首都，原名库伦", "1946年国民政府承认蒙古独立，1949年中华人民共和国与蒙古人民共和国建立外交关系。"),
            place("香港", 114.17, 22.28, "英国管治", "1997年交接之前，香港由英国管治。"),
            place("澳门", 113.55, 22.20, "葡萄牙管治", "1999年交接之前，澳门由葡萄牙管治。")
          ], "中华人民共和国成立后管辖大陆，中华民国政府迁台。香港、澳门仍分别由英国和葡萄牙管治。1955年是两岸实际行政格局的观察点。"),
          snapshot("contemporary", "当代 · 陆海全图", [mainland, hk, macao, taiwan, paracels, spratlys], [
            nowBeijing, nowTaipei, nowHongKong, nowMacao,
            place("中蒙界 · 二连浩特", 111.98, 43.65, "1962年中蒙边界条约", "两国于1962年签订边界条约，随后进行实地勘界。此点用于定位二连浩特一带。"),
            { ...island("钓鱼岛", 123.48, 25.74, "东海争议岛屿", "中国和台湾方面主张主权，目前由日本实际控制。"), labelSide: "north" },
            island("东沙", 116.73, 20.70, "南海东沙群岛", "点位取东沙岛，目前由台北方面实际管辖。"),
            island("西沙", 112.34, 16.83, "南海西沙群岛", "点位取永兴岛，目前由中华人民共和国实际管辖。"),
            island("中沙", 114.35, 15.85, "南海中沙群岛", "点位取中沙大环礁所在海域，环礁位于海面以下。"),
            island("南沙", 114.36, 10.38, "南海南沙群岛", "点位取太平岛，只作群岛定位；各岛礁的实际控制与主张有别。"),
            island("曾母暗沙", 112.2814, 3.9722, "南海水下暗沙", "标记取曾母礁丘所在位置，地貌为没入水下的珊瑚礁。")
          ], "大陆、海南、港澳与台澎可在同一画幅观察。沿海代表性岛礁以点定位，北部湾按条约显示两类分界；中国官方陆海全图另见本章出处。")
        ],
        cause:"1912年清帝退位使王朝制度终止。1949年中华人民共和国成立，1971年联合国大会通过第2758号决议，中华人民共和国政府的代表取得中国在联合国的席位。其后中国对香港、澳门恢复行使主权，并通过陆地边界条约和海洋划界协定与邻国确定许多界线。",
        effect:"边地治理逐渐有了分工明确的行政建置和条约界线。蒙古与中国的现代边界由1962年的边界条约划定。港澳实行特别行政区制度，海峡两岸仍由不同政府实际行政。海上事项须分别看领海主权、专属经济区及大陆架权利。",
        aside:{label:"陆海版图与海上分界", text:"中国官方横版、竖版全图可对照大陆、台湾、港澳与南海诸岛的版图表达。互动图中北部湾的两类界线均取自中越协定的21个界点；南海其他争议海域仅标岛礁位置。", href:officialChina.url, linkTitle:"查看中国外交部发布的完整陆海全图"},
        limits:"1912、1955年用概化的历史控制范围，当代陆地图层采用 Natural Earth 5.1.1 的实际行政或控制口径。岛礁点只供定位。领土主张、国际承认和海洋权益分别参照官方版图、外交文件及条约，小岛和政权变动过渡期须看大比例尺资料。",
        sources:[newRepublic, outerMongolia, mongoliaRecognition, mongoliaRelations, straitArchives, unSeat, mongoliaBoundary, officialChina, mapUnits, chinaSea, seaLaw, seaFeatures, southernShoal, diaoyu, gulfTreaty, gulfEffective, hongKongLaw, macaoLaw, cliopatria],
        related:{title:"联合国大会表决中国代表权", href:"../index.html#story/modern-un-representation"}
      },
      story:{
        act:6, changeSummary:"清帝退位后，陆地管辖和海洋划界逐步转入现代国家制度。",
        causeTags:["共和建国", "条约划界"], causeBrief:"政体更替、国际交往与勘界塑造今日格局。",
        chinaShift:"今天的中国在国际法框架下行使主权，并依条约管理划定的陆海边界。"
      },
      event:{layer:null, changes:[
        {from:0, to:1, moves:[{from:[118.80,32.05], to:[121.52,25.04], label:"国民政府战后驻南京，1949年辗转迁至台北"}],
          points:[point([116.39,39.91], "1949年中华人民共和国中央人民政府成立", "中华人民共和国")],
          note:"中华人民共和国于1949年在北京成立。同年中华民国政府迁至台北。箭头连接国民政府战后驻地和迁移终点。",
          sources:[straitArchives]
        },
        {from:1, to:2, lines:agreedSea,
          note:"北部湾界线来自中越协定。港澳先后回归；其法定行政范围与海洋权益分别见章内文件。",
          sources:[gulfTreaty, gulfEffective, hongKongLaw, macaoLaw]
        },
        {from:0, to:2, lines:agreedSea,
          note:"同图对照共和初年的管辖与当代。北部湾的领海、专属经济区及大陆架界线按条约分别标示。",
          sources:[newRepublic, officialChina, gulfTreaty, gulfEffective]
        }
      ]}
    }
  };
})();
