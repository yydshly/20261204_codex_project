# 历史疆域图层来源

## 战国至秦的疆域矢量图

约前 250 年的底图取自 Ian Remsen 绘制的战国图，依据崔瑞德与鲁惟一主编的《剑桥中国秦汉史》第 39 页。秦朝图也是 Ian Remsen 的作品，依据李峰《早期中国》第 247 页。两幅原作均以 CC0 1.0 发布。秦图概括公元前 221 至前 206 年的帝国范围。本章选取统一六国并向岭南设郡以后的约前 210 年作为对读时点。[战国原图及版本记录](https://commons.wikimedia.org/wiki/File:Warring_States_c._250_BC.svg) · [《剑桥中国秦汉史》](https://doi.org/10.1017/CHOL9780521243278) · [秦朝原图及版本记录](https://commons.wikimedia.org/wiki/File:Qin_dynasty_territory.svg) · [李峰《早期中国》](https://doi.org/10.1017/CBO9781139034395) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

原图使用阿尔伯斯等积圆锥投影，中央经线为东经 110°，原点纬度为北纬 30°，两条标准纬线为北纬 25° 和 37°。我们用 Natural Earth 1∶1000 万陆地数据复原图面坐标与经纬度的对应关系。台湾、海南海岸共取 911 个样点，配准后的均方根距离约为 0.71 千米。另用朝鲜半岛与日本九州等地的 1579 个海岸样点检验，均方根距离约为 0.77 千米。两项数字衡量海岸位置的配准误差。政权分界的精度受原书制图比例尺限制，原图约两个图面单位的线宽已相当于约 5 千米。[Natural Earth 陆地数据](https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-land/)

生成程序保留原图各国色面的铺叠次序、湖泊孔洞及可见岛屿，并将曲线反投影为 WGS84 经纬度，按 0.001° 容差简化。逐点检验中，咸阳、邯郸、大梁、新郑、临淄、蓟、陈分别落在秦、赵、魏、韩、齐、燕、楚，统一后的秦图包含以上七处以及迁陵和番禺。大梁接近魏韩交界，位置取今开封旧城西北一带，图上圆点表示古城所在地区。[大梁城与开封旧城的位置](https://www.kfdsw.com/index/detail/id/254.html) · [转换程序与原始文件校验值](tools/build_qin_shapes.py) · [离线经纬度图层](territory-qin-shapes.js)

导览中的前 221 年合绘表示并六国的主体。算法先合并约前 250 年的七国轮廓，再与约前 210 年的秦图求交。保留七国旧界用于对照。岭南扩展另用约前 210 年例。前 221 年图是过程示意，边缘精度随原图与两个取样年代而变。[《史记》秦分郡的年代](https://www.shidianguji.com/mid-page/7429091964122923035)

## 语音导览的位置参照

### 分镜 ID 的兼容约定

`territory-guide-data.js` 中已发布的分镜 `id` 是对外接口。003 的地图导览按 `linan`、`huai`、`yuan-linan` 等 ID 调用图层。可新增分镜，已有 ID 须保留。确需变更名称时，保留旧 ID 作为别名，确保旧调用仍解析到对应的分镜、语音与地图。

分享年图使用 `#chapter/章ID/年图标识`。同一年有两个时点时各有稳定标识，例如 `923-april` 和 `923-end`。导览链接 `#guide/段落ID/镜头序号` 使用从 1 开始的编号，更新既有段落时应保留已可分享镜头的顺序。

宋金章的前情用 1005 年图解释澶渊之盟。雄州是宋境交割点，以史料的城点归属为准。1038 年西夏建国用 1040 年图回看兴庆府与河西走廊，当地政权范围和周边层使用同一取样。979 年末前景和周边都使用 980 年例。923 年内易手用城点表达，周边层也排除源库不能区分月内先后的后梁与河东晋色块。[《契丹国志》澶渊誓书](https://zh.wikisource.org/wiki/契丹國志/卷二十) · [《宋史》河北路](https://zh.wikisource.org/wiki/宋史/卷086) · [故宫博物院 · 西夏](https://www.dpm.org.cn/lemmas/244478.html)

嵌入页面按分镜取单张地图。语音开头使用较早的图时，可用 `embedYear` 保留嵌入页面原用的章节年图。`yuan-linan` 在 015 依次播放 1272 年和 1300 年图，在 003 使用 1300 年图。

- 殷墟小窗依据遗址资料表现洹河南岸的宫殿宗庙区与北岸的王陵区。河线用于读图定位，经过概化。关中标记表示秦岭北侧、渭河沿线的平原方位。渭河、汾河和额尔古纳河采用站内 Natural Earth 的现代河线。[联合国教科文组织 · 殷墟记录](https://whc.unesco.org/en/list/1114) · [殷墟报告](https://whc.unesco.org/document/217627#page=3) · [西安自然地理](https://www.xa.gov.cn/sq/csgk/zrdl/1.html)
- 智氏是晋国卿族，智伯亦作知伯。晋阳围攻、韩魏转与赵氏结盟以及三家分地，在导览中配合旧晋轮廓说明。[《史记》赵世家](https://www.shidianguji.com/mid-page/7496617050690551818)
- 燕云交割用 923、960 年例定位幽州、云州两个支点。北京在大顺、清之间易手，以及南京从弘光政权转入清，使用带归属的城点，底色保留前情。尼布楚议界以 1700 年例和额尔古纳河定位，图上未重绘完整历史界线。[《旧五代史》晋书高祖纪](https://www.shidianguji.com/book/SK0726/chapter/1m1esqvoyhmwi) · [《尼布楚条约》汉文界碑](https://zh.wikisource.org/zh-hans/尼布楚條約_(漢文界碑))
- 1700 年主图中准噶尔汗国采用既有 Cliopatria 范围和图签，以伊犁河谷定位。俄国图签放在贝加尔湖以北的同年周边色块内。主图上的额尔古纳界段取 Natural Earth 同名河道，作为 1689 年约定界河的定位参照。年图颜色表达概化的控制范围，乌第河与外兴安岭之间的待议地段须结合条约阅读。[故宫博物院 · 康熙朝与喀尔喀](https://www.dpm.org.cn/court/lineage/226256.html) · [故宫博物院 · 中俄尼布楚条约](https://www.dpm.org.cn/lemmas/241561.html)
- 周边政权有同年色块可依时，图签在对应色块内排布。王廷、地方活动区和有明确史料的地点以点位图签表达。蒙元时期的 Cliopatria 年图把对高丽的控制和从属关系纳入蒙元轮廓，开京的点位另标仍持续存在的高丽王廷。明代蓝山以今越南清化遗址定位黎利起兵。[韩国国史编纂委员会 · 高丽史](https://contents.history.go.kr/resources/common/pdf/A%20History%20of%20Korea%20The%20Understanding%20Korea%20Series.pdf#page=60) · [越南国家历史博物馆 · 蓝山遗址](https://baotanglichsuquocgia.vn/en/Articles/3181/8393/historical-vestiges-of-lam-kinh-thanh-hoa.html)

## 战国与秦的中文参考图

- [约公元前 260 年战国七雄图](warring-states-260.jpg)由 Philg88 绘制，Iflwlou 修订。本地图志收录原始 JPEG，保留原图中文字、图例与比例尺。[图片来源及版本记录](https://commons.wikimedia.org/wiki/File:ZH-战国七雄地图.jpg) · [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/)
- [公元前 210 年秦帝国图](qin-210.jpg)由 Yeu Ninje 绘制。本地图志收录原始 JPEG，地图上的郡名用于阅读统一后的行政布局。[图片来源及版本记录](https://commons.wikimedia.org/wiki/File:Qin_empire_210_BCE_TC.jpg) · [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/)

这两张中文图供补充阅读，作者、比例尺和取景范围各异。约前 260 年的图比主地图的战国时点早约十年，还以灰白色单列洛阳一带的周地。

## 历代政权矢量数据

从西汉起，历代政权的主要矢量疆域轮廓取自 **Cliopatria v0.2.1**，由 Seshat Global History Databank 发布。数据作者为 James S. Bennett 等。中国疆域图志按年份和政权从原始经纬度多边形中提取了本页图层。[固定版本及原始数据](https://github.com/Seshat-Global-History-Databank/cliopatria/tree/v0.2.1) · [论文，Scientific Data 12, 247 (2025)](https://doi.org/10.1038/s41597-025-04516-9)

原始数据与本页改编图层使用 Creative Commons Attribution 4.0 International 许可，可在保留署名、来源、许可证和修改说明的条件下再使用。[项目授权说明](https://github.com/Seshat-Global-History-Databank/cliopatria/blob/v0.2.1/LICENSE.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

## 怎样读一幅时点图

- 「周边格局」将当前画幅内有同期资料的政权、殖民管辖和军事占领范围以淡色显示。历史范围来自 Cliopatria v0.2.1 的同期政权分项，避免重复叠绘综合外包络。当代参考采用 Natural Earth 5.1.1 陆地实际行政制图单元。背景范围以 0.15° 容差简化，斜体标注定位主要势力。仅有活动方位记载的区域使用点标，缺少可绘范围的区域保留地形底图。[Cliopatria 的数据与许可](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) · [Natural Earth 制图单元](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-details/) · [生成程序](tools/build_territory_neighbors.py)
- 1936、1944 年的战时图可用周边图层对照日本本土与日治朝鲜，图中的大陆、海南日占区与日治台澎另有独立图例。战后半岛标注说明盟军受降分区。[朝鲜总督府官报](https://nl.go.kr/EN/contents/EN35300000000.do) · [盟军第一号命令](https://history.state.gov/historicaldocuments/frus1945v06/d801)

- 一个政权在源库中可能有多行记录。每行有生效起止年；例如 1300 年的元取自独立的 Yuan Dynasty 记录，同年另外有察合台汗国的记录。
- 主色突出与章节直接相关的控制范围，淡色显示同年资料可定位的周边范围。管辖强弱、朝贡、军事据点和所主张的范围需要结合章节文字解读。
- **东北划界分镜**以 1855 年与 1870 年的控制面差异作参照。1858 年帧用 Natural Earth 5.0.0 黑龙江下游中心线辅助区分北侧划归与东侧暂共管的示意面。1860 年帧直接取 1860 年底图，只高亮东侧原共管区。末帧才用 1870 年底图合看两约结果。西北同时期的战事另计。海参崴一带只在东侧，新瑷珲城在黑龙江右岸。生成时按站内河道修正贯穿新城附近的概化折线，分区闭合线从变化区以外绕行。[新瑷珲城资料](https://www.ljjgdj.gov.cn/system/202311/123609.html) · [两区生成程序](tools/build_amur_treaty.py)。条约、河道和特殊管辖安排分别核对。[《瑷珲条约》](https://www.russiancenter.pku.edu.cn/yjcg/kywj/50110russiancenter257900.html) · [《中俄北京条约》](https://www.dpm.org.cn/lemmas/241744.html) · [Natural Earth 河流](https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/) · [生成程序](tools/build_amur_treaty.py)
- **管辖范围复核**。台湾首尾对读只高亮 1894、1900、1946 三个年图共同覆盖的台湾本岛，澎湖另以马公定位。1936 至 1944 年的占领变化斜纹限于站内占领面。1950 年初与 5 月接管海南的画面分别取样。1955 年及其后的台北侧色面剔除过时的海南、舟山等岛面，并用 Natural Earth 的台湾地理单元补充澎湖。周边占领地按所在地与年代另标，例如[盟军占领日本](https://history.state.gov/milestones/1945-1952/japan-reconstruction)。
- **伊犁占领分镜**对照 1860、1871 年的俄方轮廓，将新增范围与清代旧外缘及伊犁河谷取样区相交。赭色斜纹表示占领年例，红纹表示较早西北外缘的退缩。1870 年例若只能可靠定位阿古柏势力的据点，使用喀什噶尔点标。[国家民委历史资料](https://www.neac.gov.cn/seac/ztzl/xbz/lsyg.shtml) · [生成程序](tools/build_northwest_treaty.py)
- 古代和近代轮廓采用大陆尺度概化。19 世纪海兰泡和黑河的距离、台湾海峡一些小岛的尺度，都比这套图的可靠分辨率更小。条约和行政变更的日期与原始文书请见各章引用。
- 清代的一些年份，源库给清朝和西藏地方各自提供轮廓。这样的分层记录不包含清廷与西藏地方之间的完整制度关系。

## 本页做过的处理

使用源库的 POLITY 类型记录。选取方式是目标年份位于记录的起始年和结束年之间，两个端点均包含在内。程序修复无效几何，同名记录取并集，按保留拓扑的方式在 0.018 度容差内简化经纬度路径，并将坐标保留四位小数。政权增加中文图签，标签锚点取最大面内的一点。取样没有按各章叙事自行绘制疆界。

[923年五代图志](index.html#chapter/five-dynasties-923)对读四月与旧历岁末。原库将后梁和河东晋的轮廓记在922—925年同一时间段，魏州等地的归属与923年纪事有出入。中原依据《资治通鉴》卷二七二标出城镇易手，周边底色沿用该时段可用的前蜀、吴、吴越、契丹等轮廓。

原始压缩文件名为 `cliopatria.geojson.zip`，SHA-256 为 `e10a4e429fca708788ff9e7572a95fce801fae55852d217cffabc1c59cd4eed4`。生成程序在 [tools/build_territories.py](tools/build_territories.py)，输出为 [territory-shapes.js](territory-shapes.js)。

## 易手区域、界线和政治中心

高亮面积来自所选前后矢量的相交或差集。河西、西域、晚清东北和台湾海峡按事件区域取景，图示范围可随数据概化略有偏移。港澳面沿用用于对读的当代陆地轮廓，按各次交接的日期赋色。923 年中原的易手用史料明确记载的城邑表示。界线叠层以历代条约或和议指明的河段、关口作参考。弧线箭头连接前后两处中心，途中经过的地点见章内正文。各章「本章史料与地图读法」可查看对应出处。

面积处理使用 [tools/build_territory_changes.py](tools/build_territory_changes.py)，输出为 [territory-changes.js](territory-changes.js)。年代、关键点和界线依据在 [territory-events.js](territory-events.js)。

## 地理参照图层

- **400 毫米线**来自 [CHELSA bio12，1981—2010 年](https://www.chelsa-climate.org/datasets/chelsa_bioclim)的现代年平均降水（CC0）。按原栅格坐标在东亚取样，在 WGS84 经纬度中提取 400 毫米等值线，显示较长的开放线段。它提供现代农牧过渡的气候背景。生成程序为 [tools/build_rain_contours.py](tools/build_rain_contours.py)。
- **秦岭—淮河与大运河**以山脉主要走向、Natural Earth 现代淮河河道、历代运河遗址与城市节点表示。运河虚线连接节点，详细分段可见[隋唐运河](water.html#chapter/sui-canal)、[元代运河](water.html#chapter/yuan-canal)及[世界遗产点位档案](https://whc.unesco.org/en/list/1443/maps/)。
- **关隘和山脉**使用代表性经纬度位置，按章显示与当地治理、交通有关的标记。山脉点只作方位参照。

## 盛清全景与现代陆海全图

- **1759、1820、1912 和 2000 年的历史轮廓**仍取自 Cliopatria v0.2.1，作者 James S. Bennett 等，CC BY 4.0。按年份筛选 POLITY 记录，同名政权取并集，按 0.018° 容差保拓扑简化，并增加中文图签和驻地标记。1759 年单列西藏地方层，1820 年源图把西藏并入清的轮廓；两种图式均需结合清廷派驻大臣与地方治理制度理解。1820 年的库页岛和台湾山地等处以地名、史料和历史参考图补充。1912 年的年例展示历史重建的实际政治范围。1955 年沿用两岸分治章的轮廓，2000 年轮廓用于港澳回归的全景播放背景。港澳各年份的交接色块仍使用 Natural Earth 陆地轮廓。[Cliopatria 原始数据](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) · [故宫博物院《嘉庆重修一统志》抄本](https://www.dpm.org.cn/ancient/mingqing/149153.html) · [北京大学课程所列1820年清全图](https://courses.edx.org/asset-v1%3APekingX%2B02132750x%2B2015T3%2Btype%40asset%2Bblock/12-1.pdf#page=11)
- **当代色块**取自 Natural Earth 5.1.1 的 1∶1000 万 Admin 0 Map Units（公有领域）。选取 CHN、HKG、MAC、TWN、PFA、PGA 制图单元，采用该库对陆地实际行政或控制的概化表达。台湾、澎湖与大陆两套实际行政以不同颜色表示。与各方主权主张、国际承认及正式海域划界对照时，以各自文件为据；中国官方的完整陆海版图设有原图链接。岛礁点用于地理定位，部分岛礁过小，海岸线并未逐一展示。[Natural Earth 图层及其口径](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-details/) · [Natural Earth 许可](https://www.naturalearthdata.com/about/terms-of-use/) · [中国外交部当代中国全图](https://www.mfa.gov.cn/web/ziliao_674904/zgdt/202607/t20260722_11989560.shtml)
- **北部湾海上界线**取自 2000 年签订、2004 年生效的中越划界协定。把第二条的 21 个界点从度分秒换算为十进制度，第 1—9 点为领海界线，第 9—21 点为专属经济区和大陆架界线，分别绘制。原协定坐标系为 ITRF96，本图在东亚比例尺下用 WGS84 经纬度示意，海上大地线及精确位置以条约及附图为准。其它海域的主张与划界另查正式资料。[中越北部湾划界协定第二至五条](https://www.mfa.gov.cn/web/wjb_673085/zzjg_673183/bjhysws_674671/bhgjty/hyhjsbty/202303/P020230320586210738711.pdf) · [《联合国海洋法公约》](https://www.un.org/depts/los/convention_agreements/texts/unclos/UNCLOS-TOC.htm)

用 [生成脚本](tools/build_late_territories.py) 复现 [晚期章节的离线经纬度图层](territory-era-late-shapes.js)。源文件是上文的 `cliopatria.geojson.zip`，以及 [ne_10m_admin_0_map_units.zip](https://naciscdn.org/naturalearth/10m/cultural/ne_10m_admin_0_map_units.zip)（SHA-256 为 `45bebe2aaf8bf42b9daf4428594925bcb11eabd32fe9dc6e0acf681438053eb5`）。

## 先秦、南北朝和中晚唐的新增时点

- **荆州与汉中**采用《三国志》所载郡县归属及各方据点定位。215年场景区分孙刘协议涉及的郡，219年夏场景先切换汉中，年末场景再切换江陵和公安。虚边色块是控制核心的示意范围，荆州战场争夺用斜纹表示。[《三国志·先主传》](https://zh.wikisource.org/zh-hans/三國志/卷32) · [《吴主传》](https://zh.wikisource.org/zh-hans/三國志/卷47)
- **576、577年及1645年**取 Cliopatria v0.2.1 年例。北周灭齐后的旧线只取北齐轮廓。1645年图用来定位北京与南京两处政治中心，解释弘光政权覆亡前后的过渡。[《周书·武帝纪》](https://zh.wikisource.org/wiki/周書/卷06) · [故宫博物院·南明政权兴亡](https://www.dpm.org.cn/court/event/159928.html)
- **1936、1944和1946年**取 Cliopatria 年例。1936年和1944年源图把日本本土、殖民地、日伪控制区及占领区合绘。1944年斜纹由1936与1944年日本条目做差集，再与1936年源库所绘中国方面的范围相交。1946年例以源库所绘国民政府范围作受降接收之后的参照。[Cliopatria v0.2.1](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) · [站内抗战控制图](../conflicts/index.html#event/sino-japanese-war-1937) · [日本投降书](https://www.archives.gov/milestone-documents/surrender-of-japan)

- **商周与春秋**用约前 1200 年、约前 950 年和约前 550 年标示三个时期。殷墟、周原、琉璃河与曲阜等采用遗址所在地区的经纬度。江汉点表示楚的活动重心。平王东迁箭头连接丰镐和洛邑。柔边色块以这些点位标示王畿、封国核心或有考古证据的文化联系地区，大小和方向为制图示意，无法据此量算疆域。不同活动范围之间留白。[联合国教科文组织殷墟档案](https://whc.unesco.org/en/list/1114/) · [北京大学琉璃河遗址记录](https://archaeology.pku.edu.cn/info/1030/3485.htm) · [中国社会科学院关于西周封国的考古资料](https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552670.shtml) · [中国社会科学院关于周原的发掘报道](https://www.cssn.cn/skgz/bwyc/202412/t20241229_5828208.shtml)
- **语音导览的夏商开篇**以遗址点呈现二里头文化和商代前期，随后接入约前 1200 年的殷墟图。二里头采用约前 1750 至前 1530 年的考古分期，作为理解夏代都邑的线索。郑州商城与盘龙城分别给中原和江汉的遗址定位。两张早期图的点位表达已发掘或调查的遗址位置，文化联系与政权管辖范围须分别阅读。[二里头分期与考古成果](https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552670.shtml) · [中国考古博物馆二里头展区](https://www.cssn.cn/kgxc/kgxc_xccz/202410/t20241006_5789368.shtml) · [郑州商城遗址资料](https://wwj.zhengzhou.gov.cn/country/3176001.jhtml) · [盘龙城遗址资料](https://wlj.wuhan.gov.cn/zfxxgk/fdzdgknr/jgjj/zsdw/202008/t20200827_1437236.shtml)
- **语音导览的三处分段对照**使用 Cliopatria v0.2.1 的约前 460、约前 400 年图观察旧晋与三晋，使用约前 112、约前 110 年图观察汉与南越，使用 1910、1912 年图比较清末与民国初年的政治管辖。旧晋虚线使用前图轮廓。岭南斜纹取前图南越与后图西汉多边形的交集，表达年图中可连续对照的范围。新田、晋阳、番禺、合浦和武昌用于定位，合浦点采用今地标明所在区域。1912 年的法条与年图重建的控制范围须分别阅读。新增矢量由 `tools/build_guide_transition_shapes.py` 提取，仍沿用 0.018° 保拓扑简化。[Cliopatria v0.2.1](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) · [《史记·晋世家》](https://zh.wikisource.org/wiki/史記/卷039) · [《资治通鉴》卷一](https://zh.wikisource.org/wiki/資治通鑑/卷001) · [南越王博物院专题陈列](https://www.nywmuseum.org.cn/Exhibition/BDetails/jbcl?nid=7695&sid=ztjl) · [辛亥革命博物院年表](https://1911museum.cn/list_30.html) · [中国国家博物馆《清帝退位》号外](https://www.chnmuseum.cn/zp/zpml/gmww/202208/t20220805_256891.shtml)
- **辽金宋语音导览**再加入 Cliopatria v0.2.1 的 1115、1126 和 1139 年例。1115 年例保留辽、北宋等周边色块，女真起兵和初建之金通过松花江与会宁点位标示。灭辽后采用 1126 年例，斜纹为 1115 年辽与 1126 年金轮廓的交集。靖康与宋廷南渡用城镇定位，北部沿用 1126 年例作参照。1139 年的斜纹为 1126 年北宋与 1139 年金轮廓的交集。斜纹解释两个样本之间的管辖变化，细分日期用旁白和地点说明。1142 年单独展示绍兴和议界线。[Cliopatria v0.2.1](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) · [《金史》太祖本纪](https://zh.wikisource.org/zh-hans/金史/卷2) · [《金史》太宗本纪](https://zh.wikisource.org/zh-hans/金史/卷3) · [《宋史》高宗本纪](https://zh.wikisource.org/zh-hans/宋史/卷024) · [《宋史》绍兴八年至十一年](https://zh.wikisource.org/zh-hans/宋史/卷029)
- **燕京换手**用同一城镇点先后标注 1122 年金攻取辽南京、1123 年交割给北宋及北宋置燕山府。底色采用 1115 年北宋年例作为交割前参照，具体换手以点位和段落日期为准。[《三朝北盟会编》卷十一](https://zh.wikisource.org/zh/三朝北盟會編/卷011) · [《皇宋通鉴长编纪事本末》燕山交割](https://zh.wikisource.org/zh/皇宋通鑑長編紀事本末/卷143) · [北京市文物局，北京文博](https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10872042/2020101016390547075.pdf#page=30)
- **开国与统一节点**补编前 203、前 202、22、37、265、283、617、623、628、1206、1272、1619、1636 年例。轮廓取自 Cliopatria v0.2.1，沿用 0.018° 保拓扑简化。265 年对照西晋、孙吴，283 年显示灭吴后的统一结果。618 年建唐用长安定位，623 年与 628 年分别观察后续分合。1272 年例合绘多个蒙古政治体，南宋仍单独着色。1636 年源库归入后金序列，本站按改国号后的时点标识为清。辛亥与民国建立复用 1910、1912 年例。赤壁按长江中游相关江段定位。[Cliopatria v0.2.1](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) · [《晋书》武帝纪](https://zh.wikisource.org/zh-hans/晉書/卷003) · [《旧唐书》高祖本纪](https://zh.wikisource.org/zh-hans/舊唐書/卷1) · [《清史稿》太宗本纪](https://zh.wikisource.org/zh-hans/清史稿/卷3)
- **南宋归元的主图**采用 1272 年例的南宋与 1300 年例的元多边形取交集，绘成绿斜纹。前图用橙色标南宋，用淡紫灰虚线标蒙古诸政权的合绘范围。后图的实色显示元朝，旧界只对照南宋，西侧各汗国按同期资料作周边参照。襄阳、临安与崖山用于定位 1273、1276、1279 年的变化。斜纹是年图重叠范围，不能逐县读取当年交接进度。[Cliopatria v0.2.1](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) · [故宫博物院《元史》本纪](https://www.dpm.org.cn/ancient/nation/159665.html) · [英国皇家军械博物馆 · 蒙古帝国的分立](https://royalarmouries.org/objects-and-stories/stories/the-mongols/fall-of-an-empire)
- **主图补足的其他衔接**在秦与西汉两章通过番禺串起秦南海郡、南越都城与汉南海郡，南越斜纹沿用前 112 与前 110 年图的对读层。前 250 年例仍用原战国底图，地名说明补出三晋与田氏代齐。隋章的 576、577 年例取 Cliopatria，以两年图交集标示北齐归北周，陈归隋另取 587 与 600 年图对读。当代图以二连浩特为中蒙边界落点，现代轮廓仍用 Natural Earth，边界条约见原文。[《史记·六国年表》](https://zh.wikisource.org/zh-hans/史記/卷015) · [南越王博物院](https://www.nywmuseum.org.cn/Exhibition/BDetails/jbcl?nid=7695&sid=ztjl) · [南北朝纪年](https://ygx.sxu.edu.cn/portals/12nbc) · [外交部 · 1962 年中蒙边界条约](https://treaty.mfa.gov.cn/web/detail1.jsp?objid=1531876992995)
- **310 年及 318 年**采用 Cliopatria v0.2.1 的年例多边形（CC BY 4.0）。该库使用同一晋朝时序，本页按建康建政将 318 年标为东晋。**约 450 年**取 Zunkir 据 David A. Graff《Medieval Chinese Warfare, 300–900》第 77 页及 Victor Cunrui Xiong《Historical Dictionary of Medieval China》地图 4 所绘线条。原作以 Kanguole 的等距圆柱底图为参照。程序按原图公布四至（东经 99.5°—125.7°、北纬 18°—42.5°）和对应图幅换算经纬度，延伸端点到海上以闭合轮廓，再与站内 Natural Earth 大陆岸线相交。西端按原图四至截断，仅绘大陆。南北都城及 439 年攻取姑臧另以地点标注。约 450 年重绘层遵循原作的 CC BY-SA 4.0 许可。[Zunkir 原作与许可](https://commons.wikimedia.org/wiki/File:Tuoba-Wei_et_Liu-Song.svg) · [Kanguole 底图与四至](https://commons.wikimedia.org/wiki/File:Eastern_China_blank_relief_map.svg) · [《资治通鉴》卷一二三](https://zh.wikisource.org/wiki/資治通鑑/卷123) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/)
- **754、800、905 年**采用 Cliopatria v0.2.1 的年例多边形（CC BY 4.0）。高亮取 754 年唐与 800 年吐蕃色块相交的范围，扣除 800 年仍属唐的部分，并限制于河西和陇右西段附近。905 年唐轮廓表示王朝末年大势。汴州、太原、成都、扬州等地的军府用地点标出，以呈现实际军政重心。源库缺少归义军年例，沙州恢复另以地点提示。[敦煌研究院莫高窟第 156 窟档案](https://www.dha.ac.cn/info/1425/3631.htm) · [《资治通鉴》卷二六四](https://zh.wikisource.org/wiki/資治通鑑/卷264)

生成程序为 [tools/build_early_territories.py](tools/build_early_territories.py)，输出 [新增早期章节的离线经纬度图层](territory-era-early-shapes.js)。所用文件是上述 `cliopatria.geojson.zip` 和 Zunkir 原图 `Tuoba-Wei_et_Liu-Song.svg`（SHA-256 为 `11eaf7996e5c4790ea761f9b351475c77f39eeded0a787051a26b1f75af1ac7d`）。

## 统一空间参照与核心线条

- **现代中国边界参照线**采用上文 Natural Earth 5.1.1 的 1∶1000 万制图单元。将 CHN、HKG、MAC、TWN、PFA、PGA 的陆地面相并，保留外环与离岸岛屿，按 0.022° 或更小容差做拓扑简化。淡色虚线在每章为同一组经纬度，主要用于比较陆地位置、尺度和外缘，海上划界及正式边界表达见相应文件与官方全图。[Natural Earth 数据](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-details/) · [外交部中国地图](https://www.mfa.gov.cn/web/ziliao_674904/zgdt/202607/t20260722_11989560.shtml) · [生成程序](tools/build_modern_reference.py)
- **核心疆界**优先强调该年选取的主要政权轮廓。蜀汉北缘、盛唐西域南缘、明初北缘等题签截取已有年图中的一段原始顶点，便于定位该时期变化。固阳秦长城显示阴山固阳一带的遗存走向。玉门关汉长城取已公布的南支线端点。山海关明长城以关城与老龙头定位入海段。长城属于防御设施，政区疆线及边地管辖须另读相应时点。[固阳县档案局](https://www.guyang.gov.cn/mlgy/lsyg/202508/t20250807_90007.html) · [玉门关南支线起讫坐标](https://www.dhymg.com/en/sys-nd/703.html) · [河北省文物局山海关长城档案](https://wenwu.hebei.gov.cn/system/2024/05/30/030291598.shtml)
- **历史河界和协定海界**沿用有出处的河段与坐标。隋陈、宋金及晚清东北用现代水道定位历史记载中的部分河段，宋金西段另以大散关点示意。北部湾以协定的 21 个界点分别绘领海及海洋权益分界。923 年中原仍按有文献可查的城镇表示易手。[局部线条与年代](territory-visuals.js)

## 完整全图与新增年例

### 从战时占领到两岸分治

- 大陆及海南的日占色块取 Cliopatria 1936、1944 年例里的日本控制范围，与 Natural Earth 的地理轮廓相交。日本本土与朝鲜等周边区域另用灰色，台澎用单独色块。斜纹表示两期年例中大陆一侧的占领扩展。这里用年例读空间变化，军事据点和敌后根据地的具体范围要比对同日战区资料。[Cliopatria 数据发布](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1) · [地图生成程序](tools/build_guide_transition_shapes.py)
- 1945 年图用浅色虚边保留旧日占区和国民政府控制区，台澎单列。沿讲解逐步增加受降点，圆点颜色区分受降方。1946 年图用年例做参照，东北小窗横向对照沈阳、哈尔滨和旅顺的接管与驻军，海峡小窗前后对照台澎换色。西沙永兴岛、南沙太平岛以派舰行动和驻守点示意。[盟军第一号命令](https://history.state.gov/historicaldocuments/frus1945v06/d801) · [南京受降档案](https://www.saac.gov.cn/zt/2014-08/26/content_63967.htm) · [台北受降档案](https://art.archives.gov.tw/tw/art/1752.html) · [西沙、南沙接收记录](https://www.fmprc.gov.cn/web/gjhdq_676201/gj_676203/yz_676205/1206_676452/1207_676464/201607/t20160713_9290945.shtml)
- 1946 年例色面未覆盖沈阳、哈尔滨、旅顺三城，按有据可查的接管和驻军城点阅读。1948 年 11 月至 1949 年 10 月的分镜也以带日期的城点为主。10 月 1 日画面把较早年图降为虚边前情，武汉、长沙、福州另标当年 5 至 8 月的事件日期。[1946年东北地图资料](https://zrzyt.xinjiang.gov.cn/xjgtzy/fypx/202109/4c52f4dcfcf04e92ac303381ea9d8e1d.shtml) · [长沙接管档案](https://zrzyt.hunan.gov.cn/zrzyt/jdbnhnzdsj/202104/t20210409_16463732.html) · [福州沿革](https://www.fuzhou.gov.cn/zgfzzt/zjrc/qhyg/202509/t20250925_5083026.htm)
- 十二月迁台一幕用 1950 年初取样解释跨年格局，西南诸城以同期资料为准。同一底形上的海南色块另按 1950 年 5 月的接管结果更新。旅顺标记对应 1955 年基地设施交接，台澎与金门、马祖的实际管辖在海峡小窗查看。讲解栏和顶栏的「本图依据」「地图出处」均可打开当前分镜资料，再回到原播放位置。[迁台外交照会](https://history.state.gov/historicaldocuments/frus1949v08/d852) · [西南城市接管记载](https://mzj.sh.gov.cn/lnb-wsws/20230928/3e38b116b72948dd84b6aaa68c9e97eb.html) · [旅顺移交公报](https://treaty.mfa.gov.cn/tykfiles/20180718/1531876375864.pdf#page=2)

### 各章取景

- **默认取景**以东经 63°—150°、北纬 2°—63°为统一范围。移动端和宽屏按同一地理范围等比适配，短的一侧留出边缘间距。南边覆盖到曾母暗沙以南，北边包含现有元代年图的北缘。局部按钮采用各章原有取景。港澳小窗采用 Natural Earth 的陆地和两地制图单元，1996、1998 年用 Cliopatria 对应 1992—1999 年的大陆时段背景，2000 年用该年的源图背景。引线接到珠江口中心，港澳色块按交接日期赋色。[Natural Earth 数据](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-details/) · [Cliopatria 发布记录](https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1)
- **北宋统一**的前图取 Cliopatria 960 年例，显示后周所承的范围与北汉、南方诸国并立。原库 979 年仍含部分当年以前的政权轮廓，年末格局采用首个已合并的 980 年源图。晋阳和江陵按史料地点定位，年图边缘可能略有偏移。斜纹取统一前后相关政权的轮廓交叠，宋辽接合线为年图局部摘段。燕云主要州仍在辽手，由《辽史》和 979 年幽州之战的记载对照。[《辽史》地理志](https://zh.wikisource.org/wiki/遼史/卷37) · [《续资治通鉴长编》卷二十](https://zh.wikisource.org/wiki/續資治通鑑長編_(四庫全書本)/卷020) · [生成程序](tools/build_northern_song_territories.py)
- **晚清西北勘界**以前图 1860 年例显示当时的管辖重建，并以 1820 年例标示更早的旧外缘。后图展示 1881 年条约结果，采用伊犁 1882 年交还、后续勘界之后的 1885 年例。红纹是旧清外缘与 1885 年俄方范围相交后扣除同年清范围所得的区域，限于西北。青纹取 1881 年俄占区、1885 年清范围及伊犁河谷的交集，再扣除同年俄方范围。两类纹理表示年图上的地理差异，具体界桩和面积参见条约与会勘图件。[1864 年《勘分西北界约记》](https://zh.wikisource.org/wiki/塔城界約) · [1881 年《中俄改订条约》](https://worldjpn.net/documents/texts/pw/18810224.T1C.html) · [《故宫博物院院刊》所载分界图](https://www.dpm.org.cn/Uploads/File/2020/04/27/u5ea6a5a4b1b3c.pdf#page=10) · [生成程序](tools/build_northwest_treaty.py)
