window.disasterCoverageReview = {
  "branchCount": 59,
  "singleCases": [
    "geological/natural-gas",
    "environmental/air-quality",
    "environmental/invasive-species",
    "environmental/algal-blooms",
    "environmental/ozone-layer",
    "chemical/oil-coast",
    "chemical/food-adulteration",
    "chemical/legacy-exposure",
    "chemical/everyday-toxics",
    "biological/pest-outbreaks",
    "biological/vectors",
    "biological/shared-surveillance",
    "biological/drug-resistance",
    "societal/crowd",
    "societal/missing-persons",
    "societal/mental-health",
    "extraterrestrial/space-weather",
    "extraterrestrial/orbital-debris",
    "extraterrestrial/satellite-continuity",
    "extraterrestrial/uv-ozone"
  ],
  "recentComparisons": [
    "environmental/ozone-layer",
    "chemical/waste-streams",
    "biological/drug-resistance",
    "societal/rehab-disability"
  ]
};

window.disasterOverview = [
  {
    id: "hydromet",
    title: "水文与气象",
    scope: "洪旱、风暴潮、极端冷暖、强对流、积雪与冰湖。",
    topics: ["flood","drought","storm","tsunami","heat","cold","severe-convection"],
    branches: [
      { id: "river-city", title: "流域洪水与城市暴雨", cases: ["jianghuai-flood","yangtze-flood","room-for-river","zhengzhou-rainstorm","qing-kaifeng-flood-recovery-1841","huzi-yellow-river-breach","han-guandong-displaced-relief-119bce","han-tunshi-river-debate","jin-fu-middle-canal-1677","chengdu-funan-jinjiang-restoration","mulan-river-flood-governance-1999","beihai-tuancheng-rainwater-system","ganzhou-city-wall-drainage","kinderdijk-polder-drainage","song-shanghu-six-towers-1048","yuan-jialu-yellow-river-1351","qing-zhengzhou-shibao-1887","kasukabe-underground-discharge-2006","kissimmee-channelization-1962","kissimmee-river-restoration-1999","kaifeng-walled-city-rebuild-1642","tokyo-kanda-underground-storage-1997","dongting-polder-retreat-1999","jialu-river-flood-rebuild-2021","zhengzhou-drainage-retrofit-2022","dulongjiang-road-flood-recovery-2020","zhashui-danning-bridge-collapse-2024","sangyuanwei-polder-1102","sangyuanwei-haizhou-retreat-1612","sangyuanwei-taiping-pump-2021","lankao-yellow-river-work-relief-1933","poyang-single-retreat-polders-2020","zhuozhou-flood-farm-recovery-2023"], gap: "已经看到桑园围旧基再溃、鄱阳湖单退圩分洪和涿州复耕。还缺同一片区在相近雨量、河位下的进水深度、退水时长和家庭损失对照。", needsFollowup: true },
      { id: "drought-supply", title: "干旱、限水与粮食供给", cases: ["zhili-drought","sahel-drought-early-warning","cape-town-day-zero","yangtze-drought","han-nanyang-water-allocation","han-qingzhou-drought-epidemic-2","song-yuezhou-relief-1075","west-lake-su-shi-dredging-1090","red-flag-canal-1960","dongjiang-hong-kong-water-1963","dujiangyan-irrigation-modernization","ningxia-yellow-river-irrigation-2021","pont-du-gard-aqueduct","huoquan-water-rights-1045","valencia-water-tribunal","xiushan-jufeng-weir-1767","yamada-weir-asakura-irrigation","inca-andes-food-buffer-1450","india-pakistan-pre-monsoon-heat-2022"], gap: "还缺同一地区多轮旱灾下的用水配额、农户收入和地下水恢复记录。" },
      { id: "coastal", title: "气旋、风暴潮与海岸淹水", cases: ["north-sea-flood","bhola-cyclone","katrina-flood","haiyan-typhoon","beira-resilience","yanguan-fish-scale-seawall-1720","qiantang-shangsi-seawall","venice-lagoon-river-diversions-1560","galveston-hurricane","swatow-typhoon-1922","venice-acqua-granda-1966","venice-mose"], gap: "沿海地区反复进水后的保险退出、住房降值和搬迁仍需追踪。" },
      { id: "temperature", title: "热浪、寒潮及冰雪", cases: ["chicago-heat-equity","europe-heatwave","quebec-ontario-ice-storm-1998","china-ice-storm","texas-winter-lifelines","mongolia-dzud","china-spring-transport-ice-storm-2024","sichuan-heat-power-shortage-2022","sichuan-summer-power-response-2024","dulongjiang-gaoligong-tunnel-2014","qing-northern-heat-1743","tambora-year-without-summer-1815","pacific-northwest-heat-dome-2021","india-pakistan-pre-monsoon-heat-2022"], gap: "已有魁北克冰暴及中国2008年、2024年冰灾的抢修与保通记录；同地停运、停电时长和困难家庭负担仍需按统一范围对比。" },
      { id: "convection", title: "龙卷风、雷电与冰雹", cases: ["sydney-hailstorm-1999","joplin-tornado-warning","india-lightning-warning-2019","funing-tornado-2016","baiyin-convective-race-disaster-2021"], gap: "已有救援、住房交付和赛事调查。仍缺预警到村户、赛道的实际送达时间，以及加固和停赛规则在下一次强对流中的验证。" },
      { id: "ice-floods", title: "冰湖溃决、融雪与凌汛", cases: ["tsho-rolpa-glacial-lake","gyirong-rasuwa-glacial-flood","hongze-zhouqiao-ice-dike-1824","qing-kaifeng-flood-recovery-1841"], gap: "已有喜马拉雅冰湖的降水位工程及跨境洪水记录。融雪洪水和河道冰塞仍需各自的连续观测。" },
      { id: "visibility", title: "雾、烟与交通能见度", cases: ["london-great-smog","tenerife-aviation-safety","eyjafjallajokull-aviation-ash-2010","canada-wildfire-smoke-2023"], gap: "已有火山灰停航架次、跨境烟羽和城市颗粒物实测。仍缺同等危险水平下限行执行、个人暴露和事故走势的长期对照。", needsFollowup: true },
      { id: "ancient-hydraulic", title: "古代聚落调水、工程失效与退弃", cases: ["liangzhu-waterworks-3100-bce","dujiangyan","angkor-water-network-14th-century","shouxian-anfengtang-600-bce","shucheng-qimen-irrigation-200-bce","lishui-tongji-weir-505","zhengguo-headworks-jinghui-1932","sangyuanwei-polder-1102","sangyuanwei-haizhou-retreat-1612","inca-andes-food-buffer-1450","venice-lagoon-river-diversions-1560"], gap: "桑园围志可对读改线和再次溃决。多数遗址仍缺古代洪深、损失、修缮频率及居民迁居记录。", needsFollowup: true, introduced: true },
      { id: "saltwater-intake", title: "河口咸潮、原水和应急补淡", cases: ["pearl-river-salinity-2004","ningbo-tuoshan-weir-833","mulan-weir-1083"], gap: "古堰挡咸、农田用水与跨省水库压咸已有可对照节点。还需长期土壤盐分记录、干旱同期跨区分水和海外河口供水实绩。", introduced: true }
    ]
  },
  {
    id: "geological",
    title: "地质",
    scope: "地震海啸、火山、滑坡、沉降塌陷及自然气体释放。",
    topics: ["quake","volcano","landslide","avalanche","subsidence"],
    branches: [
      { id: "earthquakes", title: "地震、建造标准与避险", cases: ["huazhou-earthquake","san-francisco-earthquake-1906","great-kanto-earthquake","chi-chi-earthquake","wenchuan-earthquake","kangxi-jingji-earthquake-relief-1679","china-earthquake-early-warning-2024","beichuan-school-reopening-2008","lushan-hospital-earthquake-recovery-2013","tancheng-earthquake-1668","songming-earthquake-1833","nobi-earthquake-investigation-1891","messina-earthquake-tsunami-1908","ancash-huascaran-avalanche-1970"], gap: "芦山医院已有同震条件下新旧建筑的震害对照。仍需同址多次事件中核对校舍、住屋加固和人员避险的长期效果。" },
      { id: "volcanoes", title: "火山、次生泥流与长期禁入", cases: ["asama-eruption-1783","ruiz-volcano","pinatubo-volcano","vesuvius-pliny-rescue-79","tambora-year-without-summer-1815","krakatau-volcanic-tsunami-1883","mount-st-helens-eruption-1980","eyjafjallajokull-aviation-ash-2010","hunga-tonga-volcano-cable-2022"], gap: "已有喷发后冷夏赈济、火山泥沙管理、空域复航和光缆恢复记录。近火山村镇的饮水、耕作和多年收益损失仍缺同口径追踪。" },
      { id: "tsunamis", title: "地震与非地震海啸", cases: ["lisbon-earthquake","valdivia-tsunami","indian-ocean-tsunami","tohoku-earthquake","anak-krakatau-tsunami-2018","hirota-tsunami-farming-recovery-2011","krakatau-volcanic-tsunami-1883","messina-earthquake-tsunami-1908","hunga-tonga-volcano-cable-2022"], gap: "仍需核对近岸事件中，从发现危险到居民撤离实际用了多久。" },
      { id: "slopes", title: "滑坡、泥石流与雪崩区划", cases: ["swiss-avalanche-zoning","vajont-disaster","chengkun-mountain-railway-1970","hong-kong-slope-safety-1972","yigong-landslide-tongmai-2000","hong-kong-po-shan-drainage-2009","zhouqu-debris-flow","motuo-galongla-road-2013","shenzhen-landslide","chengkun-expansion-line-2022","dulongjiang-road-flood-recovery-2020","dulongjiang-exam-road-reopening-2026","ancash-huascaran-avalanche-1970","mount-st-helens-eruption-1980"], gap: "已能对读秘鲁瓦斯卡兰同一山体两次岩冰崩塌，以及美国火山泥沙治理。仍缺改址后实测暴露、复发率与多年养护记录。" },
      { id: "subsidence", title: "地面沉降与地下塌陷", cases: ["shanghai-land-subsidence","bayou-corne-sinkhole","gele-mountain-rail-tunnel-groundwater-2001"], gap: "歌乐山有施工堵水后的短期地下水位记录，另有多隧道相关塌陷调查。还需不同泉井、塌陷点、房屋损失和补偿的连续数据。" },
      { id: "natural-gas", title: "自然气体释放与长期监测", cases: ["nyos-lake-gas-1986","us-radon-action-plan-2010"], gap: "火山湖的治理实绩已有观测。室内氡和废弃矿区逸出气体需要不同的暴露证据与防护记录。" }
    ]
  },
  {
    id: "environmental",
    title: "环境",
    scope: "沙尘、山火、生态退化、冻土消融与慢性滨海变化。",
    topics: ["dust"],
    related: ["china-forest-fire-plan","beira-resilience"],
    branches: [
      { id: "dust-land", title: "沙尘、风蚀与土地退化", cases: ["dust-bowl","three-north-shelterbelt","qilian-ecological-restoration"], gap: "仍需追踪不同树草配置的存活率、耗水量，以及对土地利用的长期影响。" },
      { id: "wildfires", title: "山火、烟霾与复燃风险", cases: ["daxinganling-fire","australia-bushfires","china-forest-fire-plan","canada-wildfire-smoke-2023","maui-lahaina-wildfire-2023","los-angeles-winter-wildfires-2025"], gap: "已有跨境烟霾、分区返入和分阶段清理。还缺个人长期烟尘暴露、住户持续返居和整改后的疏散与消防供水表现。", needsFollowup: true },
      { id: "air-quality", title: "慢性空气污染与监管", cases: ["london-great-smog","beijing-clean-air-2013"], gap: "不同城市的工业颗粒物、光化学烟雾和多年健康结果仍待补证。" },
      { id: "water-ecosystems", title: "河湖萎缩、绿洲与水生态", cases: ["heihe-ejina-water-allocation","shiyang-minqin-qingtu","shule-river-ecological-restoration","west-lake-water-renewal-1986","chengdu-funan-jinjiang-restoration","jinci-spring-restoration-1994","kissimmee-channelization-1962","kissimmee-river-restoration-1999","seoul-cheonggyecheon-restoration-2003","taihu-yangtze-transfer-trial-2002"], gap: "已有部分河流复通、溶氧与鱼类监测。仍缺枯水年份的连续水位、地下水、物种变化和地方生计对照。" },
      { id: "coast-permafrost", title: "岸线退缩、海平面与冻土消融", cases: ["qinghai-tibet-railway-permafrost-2006","dutch-sand-motor","saint-louis-coastal-relocation-2018","newtok-mertarvik-relocation","g111-daxinganling-permafrost-road-2019"], gap: "仍需区分侵蚀、洪水、冻土和海平面的作用，并追踪适应工程之后的残余风险。" },
      { id: "invasive-species", title: "外来物种与水域生态", cases: ["great-lakes-ballast-water-2006","yellow-river-spartina-control-2020"], gap: "已有阻止新输入的执行记录。已定殖物种的长期防治和生态功能恢复仍待补。" },
      { id: "algal-blooms", title: "富营养化、藻华与水域利用", cases: ["toledo-lake-erie-algal-bloom","taihu-wuxi-water-crisis-2007","taihu-pollution-zero-hour-1998","taihu-yangtze-transfer-trial-2002"], gap: "太湖已有排放治理、调水和复供节点。仍缺不同湖湾、近海和极端年份的营养盐、藻华与渔业恢复对照。" },
      { id: "ozone-layer", title: "臭氧层损耗与跨国化学品替代", cases: ["montreal-ozone-protocol-1987","halley-ozone-observation-1985","ozone-cfc11-monitoring-2018"], gap: "已有南极地面和卫星观测，也有管控多年后的异常排放复测。还缺不同纬度的地面紫外线与居民实际暴露的同期对照。", needsFollowup: true },
      { id: "habitat-recovery", title: "湿地退化、栖息地与物种恢复", cases: ["heihe-ejina-water-allocation","yellow-river-spartina-control-2020"], gap: "水面、植被与底栖生物恢复各有指标。仍需鸟类繁殖和迁徙种群、底泥与食物网的多年数据。", introduced: true }
    ]
  },
  {
    id: "chemical",
    title: "化学",
    scope: "化学品事故、油污、长期毒物暴露与食品掺假。",
    branches: [
      { id: "industrial-release", title: "突发泄漏与跨境通报", cases: ["bhopal-gas-disaster","rhine-sandoz-spill-1986","tianjin-port-safety"], gap: "需继续核对事故通报的速度、流域下游防护以及暴露人员的长期随访。" },
      { id: "water-toxics", title: "饮水、沉积物与慢性中毒", cases: ["minamata-disease","flint-water-crisis","lanzhou-benzene-water-2014"], gap: "污染源受控、检测转好、健康损害和赔偿结案应分别追踪。" },
      { id: "oil-coast", title: "漏油、生态恢复与赔偿", cases: ["deepwater-horizon","penglai-offshore-oil-spill-2011"], gap: "赔付、生态修复投入及部分复产有记录。渔业收入、底栖生物及沿岸生态是否长期恢复仍需复测。", needsFollowup: true },
      { id: "food-adulteration", title: "食品掺假与供应链监管", cases: ["china-melamine-milk-2008","tianshui-kindergarten-lead-2025"], gap: "已有短期筛查、住院与出院、检测和问责材料。还缺儿童长期健康结果与整改后重复事件及监管执行数据。", needsFollowup: true },
      { id: "legacy-exposure", title: "遗留污染地块与多代暴露", cases: ["love-canal-legacy-remediation","guiyu-ewaste-remediation-2012"], gap: "迁居、监测和污染改善已经记录。原居民与下一代的暴露、健康差异、实际补偿仍缺同口径追踪。", needsFollowup: true },
      { id: "everyday-toxics", title: "燃料与日用材料的长期暴露", cases: ["us-leaded-gasoline-phaseout-1973","china-leaded-gasoline-phaseout-1998"], gap: "还需把住宅涂料、石棉建材和消费品的暴露、监管、替代与健康跟踪接入这条线。" },
      { id: "waste-streams", title: "危险废物流转与拆解社区", cases: ["guiyu-ewaste-remediation-2012","china-solid-waste-import-reform-2017","basel-plastic-waste-returns-2021"], gap: "已有拆解地污染监测、口岸进口量和实际退运记录。退运后的最终处置、接收地长期暴露及非正规从业者转岗仍待追踪。", needsFollowup: true, introduced: true }
    ]
  },
  {
    id: "biological",
    title: "生物与公共卫生",
    scope: "人群传染病、动物疫病、作物病虫害及食源性疾病。",
    topics: ["pest","animal-health","crop-disease"],
    branches: [
      { id: "animal-epidemics", title: "动物疫病与畜牧业复产", cases: ["uk-foot-and-mouth-2001","global-rinderpest-eradication-2011"], gap: "无疫和根除有核验记录。养殖户补栏、债务、收入和乡村企业复业的实际结果仍薄。", needsFollowup: true },
      { id: "crop-diseases", title: "作物病虫害、种植结构与救济", cases: ["irish-potato-famine-1845","us-corn-leaf-blight-1970","china-fall-armyworm-response-2019"], gap: "已补中国迁飞虫害的监测和见虫、受害口径。还需连续年份的产量、种源、处置成本和农户生计记录。" },
      { id: "human-epidemics", title: "人群疫情、报告和城市卫生", cases: ["london-cholera-water","sars-public-health","manchurian-plague-public-health-1910","song-yuezhou-relief-1075","ragusa-quarantine-1377","black-death-mediterranean-1347","influenza-pandemic-1918","covid-global-pandemic-2020"], gap: "可对读中世纪城镇条例、1918年各城市措施时点与近现代疫情报告。实际执行、持续就医和干预独立效果仍需分别核查。" },
      { id: "pest-outbreaks", title: "虫害、粮价与农业生产", cases: ["tang-locusts","xu-pi-locust-harvest-1265","song-locust-grain-exchange-1215","east-africa-desert-locust-2020"], gap: "古代有捕蝗、抢收与再发记录，现代东非有跨境行动和田间处置面积。实际农户损失与模型估算的减损仍须分别核查。", needsFollowup: true },
      { id: "food-water", title: "食源性疾病与安全供水", cases: ["london-cholera-water","us-foodborne-surveillance-1993","shanghai-yangshupu-waterworks-1883","china-drinking-water-standard-1985","china-rural-water-safety-2005","lanzhou-benzene-water-2014","wuxi-xicheng-second-water-source-2008"], gap: "仍需比较食源性疾病从发现到处置所用时间，以及灾后临时水源长期如何监测。" },
      { id: "vectors", title: "媒介性疾病与灾后卫生", cases: ["pakistan-flood-malaria-recovery","china-schistosomiasis-control-1950s","china-malaria-elimination-2010"], gap: "仍需对照不同灾区的报告完整度、流动医疗覆盖和发病变化，以及灾后服务中断多久。" },
      { id: "shared-surveillance", title: "人畜共患风险与跨部门监测", cases: ["new-york-west-nile-surveillance","china-schistosomiasis-control-1950s"], gap: "已有对照监测的提前量，仍需追踪从信号到行动的时间、实际避免的病例和基层生计结果。" },
      { id: "drug-resistance", title: "抗微生物药物耐药与长期监管", cases: ["denmark-antimicrobial-stewardship-1995","china-hospital-antibiotic-stewardship-2011","china-livestock-growth-antibiotic-restriction-2017"], gap: "已有医疗用药和两国养殖监测。还缺按同一口径追踪社区耐药感染负担，分别观察医疗、养殖和环境环节。", needsFollowup: true },
      { id: "immunization", title: "常态免疫、覆盖缺口与全球认证", cases: ["smallpox-eradication-campaign-1967","global-rinderpest-eradication-2011","covid-global-pandemic-2020"], gap: "继续补低覆盖地区的接种可及性、服务中断和恢复，比较不同地区从控制走向消除的过程。" }
    ]
  },
  {
    id: "technological",
    title: "技术与基础设施",
    scope: "工程、产业、交通、建筑，以及电水医讯等服务连锁失灵。",
    topics: ["industrial","transport","workplace","utilities","lifeline-cascade"],
    related: ["notre-dame-fire-restoration","chernobyl-accident"],
    excluded: ["xuanquan-han-post-records"],
    branches: [
      { id: "lifelines", title: "供电、供水、通信与医疗连锁失灵", cases: ["quebec-geomagnetic-storm","quebec-ontario-ice-storm-1998","north-america-blackout-2003","china-ice-storm","maria-puerto-rico-lifelines","texas-winter-lifelines","china-spring-transport-ice-storm-2024","zhengzhou-rainstorm-lifelines","sichuan-heat-power-shortage-2022","sichuan-summer-power-response-2024","yigong-landslide-tongmai-2000","dulongjiang-road-flood-recovery-2020","dulongjiang-flood-power-recovery-2025","wenchuan-maternal-care-recovery-2009","lushan-hospital-earthquake-recovery-2013","baoding-health-school-recovery-2024","covid-global-pandemic-2020","hunga-tonga-volcano-cable-2022","maui-lahaina-wildfire-2023","los-angeles-winter-wildfires-2025"], gap: "已补同一地点从复电到接诊的时间、基层机构恢复服务和妇幼服务利用率。还缺居家医疗用电者、偏远转诊及服务量复常的逐日记录。" },
      { id: "engineering", title: "桥坝、建筑与工程事故", cases: ["great-fire-of-london","johnstown-dam-failure","banqiao-failure","minneapolis-i35w-bridge","grenfell-tower","guangzhou-pearl-river-tunnel-fire-2017","dejiang-karst-tunnel-2021","zhashui-danning-bridge-collapse-2024"], gap: "已有突水处治测压、桥梁垮塌调查和临时保通。仍需核对巡检发现、维修拨款、实地整改到全面复通之间的时间差。" },
      { id: "transport", title: "水陆空交通与规则执行", cases: ["lingqu-canal-214-bce","jianmen-shudao-post-road-699","ming-jia-canal-1604","jin-fu-middle-canal-1677","jingzhang-badaling-railway-1909","titanic-solas","kangzang-road-opening-1954","tenerife-aviation-safety","yongwen-rail-safety","qinling-xihan-tunnel-operations-2026","eyjafjallajokull-aviation-ash-2010"], gap: "巡查、训练和整改有实施记录。还缺同一地区改革前后的检查到位率、事故和险情走势。", needsFollowup: true },
      { id: "terrain-corridors", title: "山地通行、长隧道与线路安全", cases: ["hanzhong-shimen-tunnel-63","jianmen-shudao-post-road-699","tay-rail-bridge-rebuilding","jingzhang-badaling-railway-1909","kangzang-road-opening-1954","chengkun-mountain-railway-1970","yigong-landslide-tongmai-2000","erlangshan-road-tunnel-2001","qinghai-tibet-railway-permafrost-2006","qinling-zhongnanshan-tunnel-2007","motuo-galongla-road-2013","tongmai-road-realignment-2016","guangzhou-pearl-river-tunnel-fire-2017","hzmb-bridge-tunnel-2018","zhengzhou-rainstorm","chengkun-expansion-line-2022","tianshan-shengli-tunnel-2025","qinling-xihan-tunnel-operations-2026","dulongjiang-gaoligong-tunnel-2014","dulongjiang-road-flood-recovery-2020","dejiang-karst-tunnel-2021","zhashui-danning-bridge-collapse-2024","g111-daxinganling-permafrost-road-2019","dulongjiang-flood-power-recovery-2025","dulongjiang-exam-road-reopening-2026","gele-mountain-rail-tunnel-groundwater-2001"], gap: "独龙江有分段复通、复电与送考记录，歌乐山有施工至堵水后的水位曲线，柞水有绕行和单幅保通记录。还缺备用道实际车流、村户就医和补给、施工影响区泉井与多年事故率。", needsFollowup: true, introduced: true },
      { id: "industry", title: "职业风险、工伤与生产中断", cases: ["farmington-mine-safety","thailand-flood-supply-chain","rana-plaza-worker-safety"], gap: "工伤赔付、非正式雇员和停业后转岗的长期结果需要更多资料。" },
      { id: "nuclear", title: "核事故、长期监测与撤离", cases: ["chernobyl-accident","tohoku-earthquake","fukushima-return-livelihoods"], gap: "需分开对照环境复测、长期限制、工作人员健康和原居民迁居经历。" },
      { id: "essential-logistics", title: "食品、药品与燃料供应", cases: ["katrina-relief-supply-2005","maria-medicine-supply-2017","mashiki-school-meals-recovery-2016"], gap: "益城町有校餐从简餐到热餐的日期和份数。还缺灾后药品、燃料从到仓至到户、到病区的时间与库存跟踪。", needsFollowup: true },
      { id: "digital-dependencies", title: "数字服务停摆与紧急呼叫", cases: ["galaxy-iv-service-outage-1998","optus-emergency-calls-2023"], gap: "有恢复时间和问责记录。新规则生效后，下一次故障中紧急呼叫、支付或挂号实际可用性仍缺连续对照。", needsFollowup: true },
      { id: "urban-fire-safety", title: "城市消防、火场响应与建筑防火", cases: ["song-hangzhou-fire-watch","great-fire-of-london","grenfell-tower","edo-meireki-fire-1657"], gap: "临安有值守调度记录，后世有重建和监管实施记录。仍需防火改造后的火损、人员撤离和楼宇整改长期复核。", needsFollowup: true, introduced: true }
    ]
  },
  {
    id: "societal",
    title: "社会性风险",
    scope: "饥荒、拥挤、流离失所，以及安置、返乡与生计恢复。",
    topics: ["social","livelihood-recovery"],
    related: ["mostar-bridge-reconstruction","japan-individual-evacuation"],
    branches: [
      { id: "return-housing", title: "临时安置、住房与返乡", cases: ["valmeyer-relocation","aceh-tsunami-livelihood-recovery","morakot-recovery","christchurch-red-zone-recovery","fukushima-return-livelihoods","saint-louis-coastal-relocation-2018","newtok-mertarvik-relocation","dongting-polder-retreat-1999","wenchuan-beichuan-household-recovery-survey-2014","poyang-polder-household-compensation-2024","baoding-health-school-recovery-2024","ancash-huascaran-avalanche-1970","funing-tornado-2016","maui-lahaina-wildfire-2023"], gap: "汶川与北川已有入户回溯，鄱阳湖有早期搬迁后返迁记录。仍需按长期常住、临时探访、租户和无产权者分别追踪。" },
      { id: "livelihoods", title: "就业、复耕与长期生计", cases: ["aceh-tsunami-livelihood-recovery","wenchuan-livelihood-recovery","fukushima-return-livelihoods","saint-louis-coastal-relocation-2018","dongting-tuanzhou","han-guandong-displaced-relief-119bce","song-tangzhou-irrigation-recovery","vesuvius-pliny-rescue-79","lankao-yellow-river-work-relief-1933","poyang-single-retreat-polders-2020","hirota-tsunami-farming-recovery-2011","wenchuan-beichuan-household-recovery-survey-2014","zhuozhou-flood-farm-recovery-2023"], gap: "已有工赈实际招工、农业设施迁建、地块重组、首期款到账和秋播记录。工资持续多久、跨季收入及家庭债务仍缺跟踪。" },
      { id: "food-access", title: "饥荒、粮价与社会救济", cases: ["han-granaries","song-famine","irish-potato-famine-1845","north-china-famine","henan-famine-1942","sahel-drought-early-warning","zhu-xi-community-granary-1168","han-guandong-displaced-relief-119bce","han-qingzhou-drought-epidemic-2","song-yuezhou-relief-1075","song-locust-grain-exchange-1215","inca-andes-food-buffer-1450","qing-northern-heat-1743","tambora-year-without-summer-1815","east-africa-desert-locust-2020","india-pakistan-pre-monsoon-heat-2022"], gap: "继续追踪谁能买到粮、谁有资格领粮以及粮价和救济之后的死亡变化。" },
      { id: "humanitarian", title: "战乱、跨境流离与接收", cases: ["huayuankou-flood","hungary-refugee-resettlement-1956","nansen-disaster-displacement"], gap: "仍缺流离者长期身份、家庭团聚和东道社区服务结果的历史资料。" },
      { id: "crowd", title: "人群拥挤与公共空间", cases: ["shanghai-bund-crowd-disaster","hillsborough-crowd-safety-1989"], gap: "有大客流监测和场馆改造。仍需对照同等活动负荷下的拥挤程度、疏散时间和重复事故。", needsFollowup: true },
      { id: "school-care", title: "复学、照护与社区生活", cases: ["newtok-mertarvik-relocation","pakistan-floods","fukushima-return-livelihoods","dulongjiang-exam-road-reopening-2026","beichuan-school-reopening-2008","wenchuan-maternal-care-recovery-2009","mashiki-school-meals-recovery-2016","baoding-health-school-recovery-2024","swatow-typhoon-1922"], gap: "已有北川师生实际复课、益城町持续供餐、涿州开学和偏远妇幼入户的记录。还缺持续出勤、掉队、特需照护和慢病服务跟踪。", needsFollowup: true },
      { id: "recovery-access", title: "赔付、保险与救助可及性", cases: ["chicago-heat-equity","japan-individual-evacuation","haihe-detention-2023","beryl-disaster-insurance","poyang-polder-household-compensation-2024","zhuozhou-flood-farm-recovery-2023"], gap: "涿州有首期到户日期和农业险赔付记录，鄱阳湖已明确损失核定办法。家庭实际覆盖率、补偿与损失差额、租户获助和未参保者仍需查。", needsFollowup: true },
      { id: "missing-persons", title: "查找失踪者、身份确认与家属支持", cases: ["thailand-tsunami-victim-identification","new-york-disaster-identification-2001"], gap: "继续对照长期失踪个案、证件补办、跨境亲属联系，以及家属后续获得的支持。" },
      { id: "income-shocks", title: "大规模失业、收入中断与兜底保障", cases: ["us-unemployment-insurance-1935","china-rural-minimum-income-2007"], gap: "需要继续核对临时工、家庭照护者与非正规劳动者是否能领到、何时到账，以及能维持多久。" },
      { id: "mental-health", title: "灾后心理健康与社区支持", cases: ["canterbury-mana-ake-2018","wenchuan-community-rehabilitation-2008"], gap: "学校支持和症状随访已有记录。需更好地区分服务效果、自然恢复与再次受灾，尤其缺成人和迁居者跟踪。", needsFollowup: true },
      { id: "local-granaries", title: "社区储粮、借粮与还粮", cases: ["han-granaries","song-famine","zhu-xi-community-granary-1168"], gap: "社仓留粮和偿还已有实数。覆盖贫户的比例、数次荒年后借户负担和社区差异仍需互证。", introduced: true },
      { id: "rehab-disability", title: "伤后康复、残障与持续照护", cases: ["wenchuan-community-rehabilitation-2008","haiti-earthquake-rehabilitation-2010"], gap: "已有伤员身体功能、假肢配置、疼痛和就业随访。辅具修换、社区无障碍和长期照护的费用及中断情况仍待核。", needsFollowup: true, introduced: true }
    ]
  },
  {
    id: "extraterrestrial",
    title: "地外风险",
    scope: "空间天气、近地天体、轨道碎片与卫星服务。",
    topics: ["space"],
    branches: [
      { id: "space-weather", title: "地磁暴与地面设施", cases: ["quebec-geomagnetic-storm","carrington-telegraph-storm-1859","gannon-space-weather-2024"], gap: "电报史、电网失灵及现代卫星导航受扰可以串读，早期材料仍待补。" },
      { id: "near-earth", title: "近地天体、空爆与地面影响", cases: ["chelyabinsk-airburst","dart-planetary-defense-2022"], gap: "已有监测机构和偏转试验实测。跨地区预警传递、公众防护和真实威胁下的治理效果仍待检验。", needsFollowup: true },
      { id: "orbital-debris", title: "轨道碎片、跟踪与避碰", cases: ["iridium-cosmos-space-debris-2009","esa-aeolus-orbit-risk-2019"], gap: "仍需追踪跨机构预警覆盖、新碎片减量和卫星退役处置的实绩。" },
      { id: "satellite-continuity", title: "卫星服务中断与地面替代", cases: ["galaxy-iv-service-outage-1998","galileo-navigation-outage-2019"], gap: "已有寻呼和视频通信备用通道的实绩。定位、授时中断以及地面替代如何维持公共服务仍待补证。" },
      { id: "historical-observation", title: "历史天象记录与现代风险辨识", cases: ["song-guest-star-record-1054","tunguska-airburst-evidence-1908","carrington-telegraph-storm-1859"], gap: "古籍目击、地面破坏和现代推断采用不同证据。其他地区的口述史和实物比对仍待加强。" },
      { id: "uv-ozone", title: "太阳紫外线暴露与地面防护", cases: ["montreal-ozone-protocol-1987","melbourne-sunsmart-1988"], gap: "这个案例追踪大气保护。仍需补地区紫外线观测、防晒行动和人群健康长期记录。" }
    ]
  }
];
