const regions = {
  global: "跨地区证据",
  china: "中国",
  "east-asia": "东亚其他地区",
  "central-asia": "中亚",
  "southeast-asia": "东南亚",
  "south-asia": "南亚",
  "west-asia": "西亚",
  europe: "欧洲",
  africa: "非洲",
  americas: "美洲",
  oceania: "大洋洲",
};

const groups = {
  court: "宫廷与官员",
  labor: "劳动与职业",
  daily: "市井与日常",
  fashion: "都市时装",
  ceremony: "礼仪与节庆",
  community: "地方与族群",
  youth: "青年与街头",
  childhood: "儿童与成长",
  unknown: "身份未详",
};

const statuses = {
  ordinary: { label: "普通人与劳动者", description: "看农人、匠人、摊贩与工人怎样为天气、预算和动作选择衣服。", image: "rain-cape" },
  affluent: { label: "富裕阶层与上层", description: "看面料、定制、闲暇与体面的消费怎样拉开衣着差异。", image: "french-gown" },
  official: { label: "官员与制度身份", description: "看官阶、制服与职责，怎样通过补子、章纹和制式被辨认。", image: "ming-badge" },
  royal: { label: "君主与皇室", description: "看宫廷如何通过礼仪场合、服色和纹样展示权力与秩序。", image: "qing-robe" },
  unknown: { label: "阶层未详或多元", description: "身份证据有限，或同一件衣服由多个阶层采用。" },
};

const eras = [
  { id: "origins", name: "衣着从何开始", date: "起点未定—距今约5万年", start: -300000, end: -50001, intro: "人类何时开始经常穿衣，目前没有确定的日期。身体上的衣着很难保存，皮毛加工骨器、动物骨骼和衣虱研究能各自提供有限的线索。", society: "气候、活动、迁徙和皮毛加工能力会影响不同人群如何使用覆盖物。当地条件不同，穿着的需要和做法也会不同。", exhibit: "abri-du-maras-cord" },
  { id: "sewing", name: "披裹、缝合与植物纤维", date: "距今约5万年—公元前5000年以前", start: -50000, end: -5001, intro: "细绳、骨针与带孔骨面提示人们可以捻线和缝合皮革。植物纤维编鞋与韧皮布还留下了直接可以观察的实物证据。", society: "披裹、缝合和纤维编织在多地、多个时代并存。气候、原料、生计与技巧各自改变了保护身体的方法。", exhibit: "canyars-leather-punch" },
  { id: "early", name: "聚落纺织与早期城市", date: "约公元前5000—前1601年", start: -5000, end: -1601, intro: "河姆渡的纺轮、塔尔汗的亚麻衣和安第斯海岸的染色棉织，分别留下捻线、裁缝和用色的证据。奥茨的皮衣也说明，织物与皮料可以长期并用。", society: "聚落的家庭与作坊承担制衣劳动。乌尔的搬运短裙、宴饮长裙与王室珠饰，把劳动、社交和礼仪的衣装区别保存下来。", exhibit: "areni-one-piece-shoe" },
  { id: "bronze-courts", name: "青铜时代与列国衣冠", date: "公元前1600—前222年", start: -1600, end: -222, intro: "从底比斯亚麻裹衣到殷墟织物印痕和战国楚地锦袍，衣着可由遗物和人像相互核对。窄袖、宽带、袍缘和鞋履分别服务于活动和礼仪。", society: "农人和工匠的穿戴常靠图像推测，贵族墓里的衣物则保留较多细节。读商周衣冠，需要同时看参与劳动的人和支配工艺与原料的人。", exhibit: "egypt-field" },
  { id: "early-empires", name: "早期帝国与日常穿着", date: "公元前221年—公元399年", start: -221, end: 399, intro: "秦俑保存交领襦、裤履和冠带，汉代织机模型可与轻薄丝衣并读。罗马托加、安第斯披衣和河西劳作画像也展示了不同地区的穿着。", society: "都城、宫廷与作坊需要管理制衣和着装。朝服与祭服显示礼仪秩序，短衣和束腰给田里、井架和织机旁的劳动留出空间。", exhibit: "han-dancer" },
  { id: "exchange", name: "骑乘、迁徙与丝路", date: "400—999年", start: 400, end: 999, intro: "丝绸、短外衣、长裤与靴子随着骑乘、贸易和迁徙流动。衣物到了新的地方，往往被重新搭配。", society: "唐代人物俑可把女性骑乘、驭马劳动和跨地域衣样放在一起读。服饰的用途、身份和传播路径各有线索。", exhibit: "tang-groom" },
  { id: "city", name: "市场、工坊与地方服饰", date: "1000—1399年", start: 1000, end: 1399, intro: "看街道、船只和作坊里的人，也看宫廷与墓葬中保存的衣物。城市图像和成套出土服装，让衣着研究延伸到更完整的生活场景。", society: "同一画面中的行人、摊主与船工既有可比较的穿法，画家的取景也决定了哪些人能进入我们的视线。", exhibit: "song-market" },
  { id: "court-trade", name: "服章、工艺与权力", date: "1400—1643年", start: 1400, end: 1643, intro: "官服补子、印加束衣和晚明袍服用纹章、图案与用料表明身份。同期欧洲的合身上衣和宫廷裙撑，把裁片、扣件与内在支撑带入比较。", society: "礼服的轮廓会让身份更容易被识别。谁能订制、受赐或公开穿着，也取决于工艺和礼仪安排。", exhibit: "ming-badge" },
  { id: "court-global", name: "宫廷礼制与全球贸易", date: "1644—1799年", start: 1644, end: 1799, intro: "清代宫廷通过色彩、纹样和场合区分礼服。同一时代，跨海流动的丝绸在欧洲进入另一套裁剪和社交习惯。", society: "看皇室、官员、富裕顾客和工匠时，可以分别追踪服制、购买能力、地方审美与生产渠道。", exhibit: "qing-robe" },
  { id: "working", name: "劳动、机器与近代城市", date: "1800—1919年", start: 1800, end: 1919, intro: "动力织机、合成染料和缝纫机分别改变布的供给、颜色和成衣缝制。羊毛三件套和铆钉工装，则为不同的身体活动安排衣形。", society: "用实物和照片对照同一时期的裁缝、工人、商人和消费者。价格、职业和具体场合都会改变穿衣选择。", exhibit: "rail-workers" },
  { id: "modern", name: "都市时装与战时生产", date: "1920—1948年", start: 1920, end: 1948, intro: "学校、街道、商店、电影与工厂，将人们带入不同的公共空间。女学生、都市消费者和工厂女工在这些场合面对不同的穿衣要求。", society: "以同一时代的成衣、商业图像和工厂档案并读，看个人选择、学校规范与生产安全如何同时改变女装。", exhibit: "qipao" },
  { id: "mass", name: "制服、成衣与大众文化", date: "1949—1979年", start: 1949, end: 1979, intro: "尼龙长袜、的确良、牛仔裤和白T恤改变了日常衣橱。制服和工装也随职业、气候和成衣供给发生变化。", society: "并读1960年代上海和1970年代初美国，看学校、公共岗位、消费与配给如何影响不同人的穿着。", exhibit: "kansas-feedsack-dress" },
  { id: "today", name: "全球流行与传统新生", date: "1980—2025年", start: 1980, end: 2025, intro: "户外面料进入通勤，部分办公室接受便装，跨国成衣与二手衣市场改变了人们怎么买衣、穿衣和处理旧衣。", society: "地方织造也在当代生活中延续。把穿用场合、生产劳动、修补与回收连起来看，可以追踪一件衣服有多少种去向。", exhibit: "li-textile-heritage" },
];

const met = (id, name) => ["大都会艺术博物馆 · " + name, "https://www.metmuseum.org/art/collection/search/" + id];
const silk = (path, name) => ["中国丝绸博物馆 · " + name, "https://www.chinasilkmuseum.com/" + path];
const photo = (id, alt, credit = "大都会艺术博物馆 · 公共领域") => ({ id, alt, credit });

const coreEntries = [
  {
    id: "tarkhan", year: -3482, date: "约公元前3482—前3102年", region: "africa", place: "埃及 · 塔尔汗",
    groups: ["unknown"], wearer: "穿着者身份未详", evidence: "考古实物",
    title: "塔尔汗亚麻衣", summary: "V 领、褶袖和穿用痕迹，让人看到早期织物怎样被裁成衣服。",
    detail: "放射性碳测年给出了这件亚麻衣的年代范围。衣料保留褶裥，肘部和腋下有穿用留下的痕迹，下摆已佚。馆方根据尺寸推测可能适合青少年或身材纤细的女性。",
    context: "出土位置与衣服尺寸为判断提供线索。衣长、穿着者职业和日常使用场合仍不确定。",
    sources: [
      ["伦敦大学学院皮特里博物馆 · 塔尔汗亚麻衣测年", "https://www.ucl.ac.uk/news/2016/feb/ucl-petrie-museums-tarkhan-dress-worlds-oldest-woven-garment"],
      ["伦敦大学学院皮特里博物馆 · 塔尔汗亚麻衣藏品", "https://www.ucl.ac.uk/engage/museums-collections/petrie-museum-egyptian-and-sudanese-archaeology/top-objects-petrie-museum/tarkhan-dress"],
    ],
  },
  {
    id: "egypt-field", year: -1300, date: "约公元前1300—前1224年", region: "africa", place: "埃及 · 底比斯",
    groups: ["labor", "ceremony"], wearer: "墓室壁画中的劳作者", evidence: "墓室壁画临摹",
    title: "田间劳作怎样被画进墓室", summary: "犁地和收割的场景保留了古埃及人对劳作着装的想象。",
    detail: "底比斯墓室壁画表现墓主人夫妇在来世田野中劳作。画中衣服与人物姿态、农具出现在一起，为观察这一场景中的着装提供了依据。",
    context: "馆藏图像为 1922 年的临摹，日期标的是原壁画。来世场景反映丧葬观念，田间工作者的日常穿着还需其他证据补充。",
    image: photo("egypt-field", "古埃及墓室壁画临摹中的犁地与收割场景"),
    sources: [met(548354, "田野劳作场景")],
  },
  {
    id: "han-dancer", year: -200, date: "公元前2世纪", region: "china", place: "中国 · 西汉",
    groups: ["labor"], wearer: "表演者", evidence: "墓葬陶俑",
    title: "西汉舞者的长袖", summary: "一袖向后甩、一袖垂下，衣袖跟着步伐成为舞姿的一部分。",
    detail: "彩绘陶舞俑屈膝、提踵，表现出长袖随舞者身体位移的瞬间。大都会艺术博物馆将这种姿态与汉代文学对舞袖的描述并读。",
    context: "陶俑为墓葬用品，能帮助理解表演形象。衣服的实际面料和普通人的穿着需要另找实物核对。",
    image: photo("han-dancer", "屈膝的西汉彩绘陶舞俑，一边长袖向后抛起"),
    sources: [met(42178, "彩绘陶舞俑")],
  },
  {
    id: "mawangdui-gauze", year: -168, date: "公元前2世纪", region: "china", place: "中国 · 西汉长沙",
    groups: ["court"], wearer: "以辛追墓为例的上层女性", evidence: "考古实物",
    title: "马王堆出土的素纱襌衣", summary: "辛追墓直裾素纱襌衣重约49克，单层丝纱保留了交领、宽袖与直裾形制。",
    detail: "长沙马王堆一号汉墓出土两件素纱襌衣。一件直裾、约49克，另一件曲裾、约48克。与舞俑保留的衣袖动作相对照，这件成衣提供了观察丝纱、剪裁和缝合的直接证据。",
    context: "墓葬能说明西汉上层女性所拥有的衣物。衣服在生前的叠穿次序和使用场合仍有不同解释。",
    sources: [
      ["湖南省博物馆 · 直裾素纱襌衣藏品记录（存档）", "https://web.archive.org/web/20190608173906/http://61.187.53.122/collection.aspx?id=1311&lang=zh-CN"],
      ["湖南省人民政府 · 马王堆出土素纱襌衣展示", "https://enghunan.gov.cn/hneng/News/Localnews/202406/t20240619_33328833.html"],
      ["服装数字复原研究 · 直裾素纱襌衣形制", "https://www.mdpi.com/2071-1050/14/14/8713"],
    ],
  },
  {
    id: "linen-tunic", year: 500, date: "5—9世纪", region: "africa", place: "埃及",
    groups: ["daily", "childhood"], wearer: "儿童", evidence: "馆藏实物",
    title: "从肩头系合的儿童短袍", summary: "亚麻与羊毛做成的短袍从左肩系合，保留了儿童服装的裁剪细节。",
    detail: "馆藏将这件小尺码衣物定为儿童短袍。衣身采用平纹组织，系合位置在左肩。儿童服装能把观察范围从成人礼衣扩展到另一类身体尺度。",
    context: "馆藏给出的时间范围较宽。本条按代表年份归入“骑乘、迁徙与丝路”，具体穿着者和使用场合均无记录。",
    image: photo("linen-tunic", "左肩开合的埃及儿童短袍"),
    sources: [met(443530, "儿童短袍")],
  },
  {
    id: "tang-rider", year: 600, date: "7世纪", region: "china", place: "中国 · 唐代新疆",
    groups: ["daily"], wearer: "骑马仕女", evidence: "墓葬泥俑",
    title: "骑马仕女怎样穿衣", summary: "彩绘骑马俑留下女性骑乘装束，也可从中看到中亚与当地时尚的往来。",
    detail: "馆方推测骑马俑来自新疆阿斯塔那。服装和骑乘姿态被一同塑造出来。大都会艺术博物馆把这类造型放在跨地区人口与衣着交流中理解。",
    context: "出土地为馆方推定。墓葬形象提供一类穿着样式，具体穿着频率仍无法从单件推知。",
    image: photo("tang-rider", "衣物与坐骑保留彩绘的唐代骑马仕女俑"),
    sources: [met(42124, "彩绘泥塑骑马仕女俑")],
  },
  {
    id: "tang-groom", year: 675, date: "7世纪末—8世纪上半叶", region: "china", place: "中国 · 唐代",
    groups: ["labor"], wearer: "中亚马夫", evidence: "墓葬陶俑",
    title: "马夫的短外衣与长靴", summary: "三彩马夫俑穿宽翻领短外衣、长裤和及膝靴。裤脚收入靴筒。",
    detail: "馆方把这位马夫辨认为中亚人，并指出短外衣、长裤入靴的穿法可追溯到西亚。将这件陶俑与骑马仕女俑并读，可以观察相近的活动怎样对应不同身份下的着装。",
    context: "这是墓葬陶俑。它记录了当时可辨识的一种马夫形象，衣料和具体工作地点仍待其他证据说明。",
    image: photo("tang-groom", "身穿宽翻领上衣与及膝靴的三彩陶马夫俑"),
    sources: [met(42383, "三彩陶马夫俑"), silk("zz/info_17.aspx?itemid=28162", "胡汉之间：唐代丝绸服饰展")],
  },
  {
    id: "yi-armor", year: 900, date: "约900—1400年", region: "china", place: "中国 · 云南或四川",
    groups: ["labor", "community"], wearer: "彝族或诺苏护具使用者", evidence: "馆藏实物",
    title: "漆皮做成的护甲", summary: "胸甲构件保留了漆皮材料，可观察衣着承担防护功能时的做法。",
    detail: "馆方将这件漆皮胸甲构件归为彝族或诺苏，并将地域范围标为云南或四川。在绸布长袍之外，皮革与髹漆展现了防护装备的另一条材料路径。",
    context: "地域、社群归属和年代采用馆方口径。单块构件提供的证据限于材料、形制及其防护用途。",
    image: photo("yi-armor", "彝族或诺苏漆皮胸甲构件"),
    sources: [met(26633, "漆皮胸甲构件")],
  },
  {
    id: "tiraz", year: 939, date: "939—940年", region: "africa", place: "埃及 · 达米埃塔",
    groups: ["unknown"], wearer: "织物穿着者未详", evidence: "馆藏实物",
    title: "织物上留下产地与名字", summary: "题铭织物以亚麻和丝织成，文字记下产地、日期及哈里发名字。",
    detail: "这类带题铭的织品常被称为 tiraz。名字和产地能帮助追踪织物制作与权力的联系。馆方也将这类题铭纺织品放进授予荣誉服饰的制度中研究。",
    context: "织物残片保留题铭，原本如何缝在衣服上、由谁穿着仍不确定。",
    sources: [met(448298, "题铭织物残片"), ["大都会艺术博物馆 · 早期伊斯兰题铭织物", "https://www.metmuseum.org/it/essays/tiraz-inscribed-textiles-from-the-early-islamic-period"]],
  },
  {
    id: "song-market", year: 1100, date: "12世纪初", region: "china", place: "中国 · 北宋汴京",
    groups: ["daily", "labor"], wearer: "船工、商贩与行人", evidence: "风俗画",
    title: "从虹桥看市井的穿着", summary: "摊贩、船工和路人出现在同一幅画里，可以对照衣摆、袖口和帽式。",
    detail: "张择端《清明上河图》的虹桥附近挤满摊贩和行人，船上人物正忙着过桥。同一张风俗画让读者可以把人物衣着与劳动姿态、街道和船只放在一起看。",
    context: "画家的构图和表现手法影响了人物形象。可用它观察北宋市井的服饰线索，面料和颜色仍需其他材料核对。",
    image: photo("song-market", "张择端《清明上河图》虹桥原作局部", "故宫博物院藏 · 原作局部 · 公共领域"),
    sources: [["故宫博物院 · 清明上河图卷", "https://www.dpm.org.cn/collection/paint/228226.html"], ["维基共享资源 · 原作局部与图像权利", "https://commons.wikimedia.org/wiki/File:Along_the_River_During_the_Qingming_Festival_(detail_of_original).jpg"]],
  },
  {
    id: "bocksten", year: 1350, date: "约1350—1370年", region: "europe", place: "瑞典 · 哈兰",
    groups: ["daily", "unknown"], wearer: "职业未详的成年男性", evidence: "考古实物",
    title: "沼泽保存下来的羊毛男装", summary: "一套羊毛衣保留了及膝外衣、腿衣和尖形兜帽。",
    detail: "哈兰博物馆展示了博克斯滕遗骸旁保存的一套服装。织造密实的羊毛可以保暖，兜帽、外衣与腿衣等部件共同覆盖身体。",
    context: "整套保存使研究者有机会了解单件遗物难以提供的穿着组合。穿着者的职业和社会地位仍有推测空间。",
    sources: [["哈兰博物馆 · 博克斯滕男子的衣着", "https://www.museumhalland.se/en/the-bocksten-man/the-bocksten-mans-outfit/"]],
  },
  {
    id: "inca-tunic", year: 1400, date: "约1400—1535年", region: "americas", place: "安第斯 · 印加",
    groups: ["court", "labor"], wearer: "军队与获赠精织服装者", evidence: "馆藏实物与早期记载",
    title: "印加束衣的棋格纹", summary: "黑白棋格和红色 V 纹使束衣远看也易辨认。精织衣物也能用于赏赐。",
    detail: "这件男式束衣用骆驼科动物纤维织成。馆方援引 1532 年的记述，其中提到印加军队部分人员穿着棋格服饰。精织衣物也用来奖赏服务者或作为赠礼。",
    context: "实物和历史记述可以相互参照。这件衣服的具体所有者和使用场合没有记录。",
    image: photo("inca-tunic", "印加束衣的黑白棋格及红色 V 形图案"),
    sources: [met(751901, "棋格纹束衣")],
  },
  {
    id: "ming-badge", year: 1400, date: "15世纪", region: "china", place: "中国 · 明代",
    groups: ["court"], wearer: "高阶武职官员", evidence: "馆藏实物",
    title: "用补子识别武官身份", summary: "狮纹方补缀在官服胸背。在当时，狮纹可以表示较高武职官阶。",
    detail: "方形补子让服装成为可以当场辨认的官阶标记。馆方认为这一件狮纹缂丝适用于高阶武职，它与文官使用的禽鸟纹样构成可比较的服饰制度。",
    context: "明代补服制度在不同时期有变化，判断品级需要结合年代与制度文本。",
    image: photo("ming-badge", "带狮纹的明代缂丝方形官服补子"),
    sources: [met(42116, "狮纹补子")],
  },
  {
    id: "deccan-jama", year: 1600, date: "17世纪", region: "south-asia", place: "南亚 · 德干（推定）",
    groups: ["court"], wearer: "莫卧儿宫廷男性", evidence: "馆藏实物与肖像",
    title: "莫卧儿宫廷的贾马长袍", summary: "彩绘贴金棉袍的袖子很长，宫廷肖像提供了系结与束腰的穿法线索。",
    detail: "这件贾马长袍采用彩绘贴金的棉布制作。馆方从莫卧儿宫廷肖像追溯右侧系结、束腰及将长袖拢在手臂上的方式。",
    context: "制作地归属为馆方推定。肖像有助于理解宫廷穿法，其中的面料与装饰也会随等级和场合改变。",
    image: photo("deccan-jama", "带长袖和彩绘花卉图案的南亚棉质长袍"),
    sources: [met(448247, "绘花贴金长袍")],
  },
  {
    id: "qing-robe", year: 1750, date: "18世纪下半叶", region: "china", place: "中国 · 清代",
    groups: ["court", "ceremony"], wearer: "皇室宫廷成员", evidence: "馆藏实物",
    title: "清代吉服袍的身份纹样", summary: "五爪龙、海水山崖和明黄服色，在特定宫廷礼仪中承载身份信息。",
    detail: "吉服袍用于节庆、宴会等场合。馆藏这件以丝缎为地，用丝线与金属线刺绣，明黄色和纹章对应清代宫廷对服色与纹样的规定。馆方推测它可能为乾隆帝制作。",
    context: "这件实物记录宫廷礼仪中的一种着装，穿着者归属为馆方推测。",
    image: photo("qing-robe", "明黄色清代吉服袍，上有金线龙纹与下摆海水纹"),
    sources: [met(69066, "清代吉服袍")],
  },
  {
    id: "french-gown", year: 1770, date: "约1770年", region: "europe", place: "法国",
    groups: ["court", "ceremony"], wearer: "上层女性", evidence: "馆藏实物",
    title: "中国丝绸裁成法式礼服", summary: "18世纪初的中国外销丝绸，在法国被制成收紧上身、横向撑开的礼服。",
    detail: "这件法式礼服用中国制的丝绸缝成，织物比成衣早数十年。收身的胸衣与宽裙撑塑造了当时上层正式场合的轮廓，背部还从肩头落下衣褶。",
    context: "馆方分别标注了织物与成衣的年代，这两个时间点展示了面料流通和地方剪裁之间的关系。",
    image: photo("french-gown", "使用中国外销丝绸缝成的法式礼服"),
    sources: [met(82495, "法式礼服")],
  },
  {
    id: "rain-cape", year: 1805, date: "约1800年 · 版画出版于1805年", region: "china", place: "中国 · 清代",
    groups: ["labor", "daily"], wearer: "户外劳作者与行路者", evidence: "历史版画与馆藏实物",
    title: "蓑衣与斗笠挡雨", summary: "草编蓑衣让雨水顺植物纤维外流，宽檐斗笠保护面部和肩颈。",
    detail: "随英国使团访华的威廉·亚历山大留下雨天穿戴的图像。加拿大纺织博物馆收藏的蓑衣也保留植物纤维编结的结构，可与版画中的穿着方式对照。",
    context: "版画经过外来画家的观察和编辑。实物能佐证材料与用途，具体地区的款式和用料仍有差异。",
    image: photo("rain-cape", "清代雨天出行者身穿蓑衣、头戴斗笠的历史版画", "William Alexander · 1805年版画 · 公共领域"),
    sources: [["加拿大纺织博物馆 · 蓑衣", "https://textilemuseum.ca/collection/rain-cape-t89-0180/"], ["维基共享资源 · 雨天装束版画", "https://commons.wikimedia.org/wiki/File:A_GROUP_OF_CHINESE,_habited_for_Rainy_Weather.jpg"]],
  },
  {
    id: "kente", year: 1825, date: "19世纪", region: "africa", place: "加纳 · 库马西",
    groups: ["ceremony", "community"], wearer: "阿散蒂男性", evidence: "馆藏实物",
    title: "一条条窄布拼成肯特披布", summary: "阿散蒂织工将窄幅织条缝成大块披布，图案还有各自的名称。",
    detail: "这件男式肯特披布由棉与丝织成，多道窄幅织条并排拼接成整幅。馆方指出，肯特图案可以按经线花纹、人物或动植物命名，服装也会承载身份与场合信息。",
    context: "这一件归属于阿散蒂社群的 19 世纪实例。肯特一词涵盖的织造传统和使用环境仍有地区差异。",
    image: photo("kente", "由彩色窄幅织条并排拼接的阿散蒂肯特披布"),
    sources: [met(85576, "阿散蒂男式肯特披布")],
  },
  {
    id: "town-firefighter", year: 1850, date: "19世纪中叶", region: "east-asia", place: "日本 · 江户或明治时期",
    groups: ["labor"], wearer: "町人消防员", evidence: "馆藏实物",
    title: "町人消防员的双面夹棉外套", summary: "靛蓝厚棉布应对救火工作，翻到内侧则能看到传说题材的绘饰。",
    detail: "城市消防队的这类衣服可以内外两面穿着。馆藏这件一侧为靛蓝，另一侧描绘素戋呜尊传说，把劳作需要和消防队员的城市社群形象放在同一件衣服上。",
    context: "这件外套记录一类町人消防服。同期武士消防员另有不同材质与标记的馆藏实例。",
    image: photo("firefighter", "展示于人台的町人消防套装，外套敞开可见内侧图案"),
    sources: [met(82175, "町人消防外套")],
  },
  {
    id: "samurai-firefighter", year: 1850, date: "19世纪", region: "east-asia", place: "日本",
    groups: ["labor"], wearer: "武士消防员", evidence: "馆藏实物",
    title: "武士消防员的丝织服具", summary: "同为救火职务，武士消防员的馆藏套组使用丝织物，并带有家纹。",
    detail: "馆方将这套服具定为武士消防员使用。它的面料和身份标记可以和町人消防员的靛蓝厚棉外套对照，帮助理解江户社会中职务与身份怎样同时塑造着装。",
    context: "两件藏品分别提供不同社会身份的实物实例，材质差异也受具体活动场合影响。",
    image: photo("samurai-firefighter", "带有家纹的武士消防员丝织套组"),
    sources: [met(53915, "武士消防员服具")],
  },
  {
    id: "sashiko", year: 1870, date: "19世纪后半叶", region: "east-asia", place: "日本 · 明治时期",
    groups: ["labor", "daily"], wearer: "农人等日常穿用者", evidence: "馆藏实物",
    title: "针脚给劳动衣物补强", summary: "刺子绗缝可把布片缝牢、增强保暖，也能在靛蓝布面形成图案。",
    detail: "馆方指出，农人用连续的平针加固纺织品、拼接再利用的布片。这件棉外套的七宝连纹与波浪边说明，结实的针脚也承担装饰。",
    context: "刺子描述针法。各地具体布料、图案与使用者需要分开考察。",
    image: photo("sashiko", "有重复绗缝图案的日本靛蓝棉外套"),
    sources: [met(50805, "刺子绗缝外套")],
  },
  {
    id: "rail-workers", year: 1909, date: "1905—1909年 · 1909年刊行", region: "china", place: "中国 · 京张铁路",
    groups: ["labor"], wearer: "铁路工程人员与工人", evidence: "历史照片",
    title: "京张铁路现场的两组人", summary: "镜头左侧是工程人员，右侧是铁路工人。同一现场可对照衣长、帽式和袖口。",
    detail: "通生照相馆拍摄的《验道专车》收录于京张铁路开通纪念相册。档案辨明两组人员的位置，使衣着细节可以和具体工作身份放在一起观察。",
    context: "这是一张建成纪念合影。衣物能说明当日着装，实际各工种长期穿用的衣服还需更多档案。",
    image: photo("rail-workers", "京张铁路验道专车前合影，左侧为工程人员，右侧为铁路工人", "通生照相馆 · 中国国家图书馆藏 · 世界数字图书馆"),
    sources: [["美国国会图书馆 · 验道专车", "https://www.loc.gov/item/2021668856/"]],
  },
  {
    id: "student-dress", year: 1920, date: "1920年代", region: "china", place: "中国 · 城市",
    groups: ["daily", "youth", "fashion"], wearer: "女学生与城市女性", evidence: "馆藏实物与展览研究",
    title: "从短袄和黑纱裙看文明新装", summary: "女学生常穿短袄配黑裙。到了1920年代，倒大袖短袄在更多女性之间流行。",
    detail: "中国丝绸博物馆收藏一套倒大袖短袄与黑纱裙。两件式搭配可以和稍后走红的旗袍对读，理解城市女性怎样从并存的样式中选择。",
    context: "“文明新装”是历史语境中的称呼。馆藏展示这一搭配形式，个体穿着仍受学校、职业和家庭环境影响。",
    sources: [silk("gskt/info_319.aspx?itemid=27802", "倒大袖短袄和黑纱裙"), silk("zz/info_17.aspx?itemid=26319", "更衣记：1920年代至2010年代的中国时装")],
  },
  {
    id: "qipao", year: 1930, date: "1930年代", region: "china", place: "中国 · 上海等都市",
    groups: ["fashion"], wearer: "都市女性", evidence: "馆藏实物与展览研究",
    title: "旗袍成为都市时装", summary: "样式和剪裁持续变化，旗袍进入上海等城市的时尚生活。",
    detail: "中国丝绸博物馆的近现代时装展梳理了旗袍在都市形成并成熟的过程。馆藏 1930 年代丝质旗袍可用来观察当时一类材料、衣身与开合方式。",
    context: "不同场合和收入条件会影响旗袍的款式与普及。所配图片为罗德岛设计学院博物馆的同代旗袍实例。",
    image: photo("qipao", "1930年代黑色丝纱旗袍实物", "罗德岛设计学院博物馆 · CC0"),
    sources: [silk("zz/info_17.aspx?itemid=28117", "旗袍展"), met(88093, "1930年代丝质旗袍"), ["维基共享资源 · 旗袍照片与图像权利", "https://commons.wikimedia.org/wiki/File:1930s_qipao_dress,_China._Black_silk_gauze_dyed_with_ju-liang_root_and_tannin-rich_mud.jpg"]],
  },
  {
    id: "aircraft-worker", year: 1943, date: "1943年2月", region: "americas", place: "美国 · 纳什维尔",
    groups: ["labor"], wearer: "航空工厂女工", evidence: "历史照片",
    title: "飞机工厂女工怎样穿衣", summary: "战时生产照片记录了女性的工作装与动作，可以把衣着放回生产线现场理解。",
    detail: "照片中的两名女铆工在纳什维尔的航空工厂工作。两人身穿袖口卷起的上衣和长裤，左侧工人用发网收住头发。衣服与动作放在一起看，能辨认部分生产场景中的实用要求。",
    context: "照片来自战时公共摄影项目，记录的是一处工厂和一次拍摄。各工种和各厂的制服要求可能不同。",
    image: photo("aircraft-worker", "纳什维尔航空工厂的女性工人与生产现场", "美国国会图书馆 · 无已知出版限制"),
    sources: [["美国国会图书馆 · 纳什维尔航空工厂档案照片", "https://www.loc.gov/pictures/item/2017697109/"]],
  },
  {
    id: "weddings", year: 1950, date: "1950—1970年代", region: "china", place: "中国",
    groups: ["ceremony", "daily"], wearer: "婚礼新人", evidence: "博物馆专题展",
    title: "工作服和军装进入婚礼", summary: "中山装、工作服、衬衣和军装曾出现在婚礼照片与留存实物中。",
    detail: "中国丝绸博物馆以照片和服装梳理 1949 至 1978 年的婚服变化。部分新人把日常生活、工作或集体身份中的服装带入婚礼，婚礼用衣也因地区与阶段而异。",
    context: "展览呈现此时期的若干婚服样式。样式的流行程度会随时间、地区、条件和家庭选择变化。",
    sources: [silk("yz/info_18.aspx?itemid=31542", "一生一裳：中国嫁衣的流金岁月")],
  },
  {
    id: "lagos-workwear", year: 1960, date: "1960—1970年代", region: "africa", place: "尼日利亚 · 拉各斯",
    groups: ["labor", "fashion"], wearer: "都市职业女性", evidence: "设计史研究",
    title: "拉各斯设计师改造裹裙与头巾", summary: "拉链式裹裙和预先系好的头巾，让工作女性更快穿戴当地款式。",
    detail: "设计师 Shade Thomas-Fahm 于 1960 年开店，使用当地面料，将裹裙 ìró 做成带拉链的款式，也制作预先系好的 gèlè 头巾。裁剪细节回应职业女性日常的时间需要。",
    context: "这是一位拉各斯设计师及其顾客的案例，可用来观察独立后城市时装的具体实践。",
    sources: [["维多利亚与阿尔伯特博物馆 · Shade Thomas-Fahm", "https://www.vam.ac.uk/articles/nigerias-first-fashion-designer-shade-thomas-fahm"]],
  },
  {
    id: "punk", year: 1976, date: "1976—1980年", region: "europe", place: "英国",
    groups: ["youth", "fashion"], wearer: "朋克青年与消费者", evidence: "馆藏实物",
    title: "军裤和工作马甲元素进入朋克服装", summary: "西太后与麦克拉伦把军裤结构、黑色工作织物和束带组合成新造型。",
    detail: "大都会艺术博物馆藏品记录了 Vivienne Westwood 与 Malcolm McLaren 的组合设计。军裤和铁路工作人员马甲所用的元素，被带进了与青年音乐及街头文化有关的穿着。",
    context: "设计师藏品提供具有明确作者的服饰例证。朋克穿着也包含改造旧衣等其他实践。",
    sources: [met(98568, "Vivienne Westwood 与 Malcolm McLaren 的服装")],
  },
  {
    id: "red-skirt", year: 1984, date: "1980年代", region: "china", place: "中国 · 城市",
    groups: ["fashion", "daily"], wearer: "城市女性与时装消费者", evidence: "电影海报与博物馆研究",
    title: "城市流行走上银幕", summary: "喇叭裤、蝙蝠衫等元素开始进入本土时装，红裙也成为银幕上可讨论的选择。",
    detail: "中国丝绸博物馆在改革开放时尚回顾展中使用《街上流行红裙子》的 1984 年海报，并展出同时期服装。银幕与服装实物可以并读，观察新样式如何传播。",
    context: "电影是传播时尚的线索。不同城市与地区的购买条件和穿着选择仍需结合地方资料。",
    sources: [silk("yz/info_18.aspx?itemid=27223", "大国风尚：改革开放40年时尚回顾展"), silk("zz/info_17.aspx?itemid=26319", "更衣记：中国时装艺术展")],
  },
  {
    id: "hip-hop", year: 2006, date: "2006年", region: "americas", place: "美国 · 纽约哈莱姆",
    groups: ["youth", "fashion"], wearer: "嘻哈表演者", evidence: "馆藏实物",
    title: "哈莱姆的嘻哈舞台夹克", summary: "Dapper Dan 为说唱歌手 Rakim 制作宽大的连帽皮夹克。",
    detail: "这件棕色皮夹克有纹理镶条与尼龙衬里。史密森尼档案记载，Rakim 穿这套服装出席了 2006 年 VH1 Hip Hop Honors 活动。",
    context: "这是一件为特定表演者制作的藏品。嘻哈风格在地区、音乐社群和不同年代均有变化。",
    sources: [
      ["史密森尼国家非裔美国历史与文化博物馆 · Rakim 的夹克", "https://nmaahc.si.edu/object/nmaahc_2016.10.2.2"],
      ["史密森尼国家非裔美国历史与文化博物馆 · Rakim 的套装", "https://collections.si.edu/search/detail/edanmdm%3Anmaahc_2016.10.2?print=yes"],
    ],
  },
  {
    id: "miao-embroidery", year: 2014, date: "2014年 · 展示记录", region: "china", place: "中国 · 贵州",
    groups: ["community", "labor"], wearer: "苗族刺绣传承人与地方社群", evidence: "传承人展示与田野资料",
    title: "刺绣辨识地方社群", summary: "贵州苗族刺绣展示把衣饰纹样、技法以及具体传承人联系起来。",
    detail: "史密森尼民俗节介绍来自贵州的苗族刺绣实践。衣饰的图案、做法与社群身份有关，同样被称为苗族刺绣的作品还可以按地方与师承细读。",
    context: "2014 年为公共展示的记录时间。图案的流传、用法和身份含义应回到具体传承人与地方理解。",
    sources: [["史密森尼民俗节 · 苗族刺绣", "https://festival.si.edu/2014/china/from-the-land/miao-embroidery/smithsonian"]],
  },
  {
    id: "hanfu", year: 2024, date: "2024年4月", region: "china", place: "中国 · 杭州",
    groups: ["youth", "ceremony"], wearer: "汉服爱好者、设计者与参与者", evidence: "博物馆活动记录",
    title: "汉服节上的复原与新设计", summary: "博物馆汉服节把古代服饰研究、爱好者穿着和当代设计放在同一活动中。",
    detail: "中国丝绸博物馆举办的汉服节设有关于历史礼服、考古与汉服运动的讲座，也安排展示交流。参与者把馆藏和历史研究带进当代活动，形成不同的复原与设计实践。",
    context: "活动记录可以说明 2024 年的传承实践。具体衣样要按复原依据、改造方式以及使用场合逐件理解。",
    sources: [silk("cs/info_164.aspx?itemid=31350", "国丝汉服节·古韵今风")],
  },
  {
    id: "kente-heritage", year: 2024, date: "2024年 · 名录记录", region: "africa", place: "加纳",
    groups: ["ceremony", "community", "labor"], wearer: "肯特织工与使用者", evidence: "非遗名录",
    title: "今天仍在织造、选用的肯特", summary: "年龄、地位与性别都可能影响肯特颜色和图案的选择，织造技艺在社群中传承。",
    detail: "联合国教科文组织记载，加纳肯特以窄幅织带拼接而成，出现在仪式与社会活动中。织工和使用者仍会依据场合与身份选择颜色和图案。",
    context: "名录记录肯特作为活态技艺的现状，可与库马西的 19 世纪连缀披布对照。",
    sources: [["联合国教科文组织 · 肯特织造技艺", "https://ich.unesco.org/en/RL/craftsmanship-of-traditional-woven-textile-kente-02130"]],
  },
];

const comparisons = [
  { label: "唐代的骑马与劳作", ids: ["tang-rider", "tang-groom"], title: "骑马仕女与马夫", note: "两件唐俑都和马有关。仕女俑留下女性骑乘形象，马夫俑展示宽翻领、长裤与及膝靴的组合。先辨人物身份与动作，再追问服装来自哪里、适应什么活动。" },
  { label: "18世纪的礼服", ids: ["qing-robe", "french-gown"], title: "同一时代的两种丝质礼服", note: "清代吉服用服色和纹样辨识宫廷身份。法国上层礼服用胸衣与裙撑塑造轮廓，衣面却采用中国外销丝绸。沿着织物与裁剪两条线，可以看到贸易和地方礼仪怎样共同影响服装。" },
  { label: "19世纪的消防员", ids: ["town-firefighter", "samurai-firefighter"], title: "同为消防员，身份怎样穿在身上？", note: "町人消防员的外套以厚棉布承受工作环境，内侧还留有装饰。武士消防员的馆藏套组使用丝织物与家纹。两件实物让职业功能和身份识别都有了可比较的细节。" },
  { label: "20世纪的女性着装", ids: ["qipao", "aircraft-worker"], title: "都市时装和工厂工作装", note: "1930年代的上海旗袍和1940年代的纳什维尔工厂照片相隔十余年，分别留下城市时装与生产线服装的证据。可从衣身、头发收束和身体动作看不同场景提出了什么要求。" },
  { label: "社群与工艺传承", ids: ["miao-embroidery", "kente-heritage"], title: "贵州刺绣与加纳肯特", note: "一地在衣饰上刺绣，一地用窄幅织条拼接。两例都需要回到具体社群、传承人和穿用场合，才能读懂图案与身份怎样发生联系。" },
];

const references = [
  { title: "《钱的来路》", text: "沿共同年代组织跨地区节点，阶段导读串起各地案例。", href: "../money-timeline/index.html", owner: "本地子项目", local: true },
  { title: "《自行车的来路》", text: "年代、主题与关键词可联用，每个节点拥有独立入口。", href: "../bicycle-timeline/index.html", owner: "本地子项目", local: true },
  { title: "《天灾与治理》", text: "各期用章节图引入，从主题出发串读多个时期的记录。", href: "../disaster-governance-timeline/index.html", owner: "本地子项目", local: true },
  { title: "Fashion History Timeline", text: "由年代总览进入服装与图像细读，也可通过术语索引查找。", href: "https://fashionhistory.fitnyc.edu/welcome-what-is-the-fashion-history-timeline/", owner: "纽约时装技术学院（FIT）" },
  { title: "《锦程：中国丝绸与丝绸之路》", text: "按时期追踪丝绸、服饰与东西交流，结合织物、袍服和服装样品。", href: "https://chinasilkmuseum.com/zz/info_17.aspx?itemid=26320", owner: "中国丝绸博物馆" },
  { title: "About Time: Fashion and Duration", text: "成对展出服装，借轮廓、面料、图案与技术建立对照。", href: "https://www.metmuseum.org/exhibitions/listings/2020/about-time", owner: "大都会艺术博物馆" },
  { title: "Kimono: Kyoto to Catwalk", text: "跨时代展示和服如何随社会环境和穿着者改变。", href: "https://www.vam.ac.uk/exhibitions/kimono-kyoto-to-catwalk", owner: "维多利亚与阿尔伯特博物馆" },
];

;
const prehistoryEntries = [
  {
    id: "before-habitual-clothing", year: -300000, date: "衣着起点未定年", region: "global", place: "全球 · 人类衣着起源",
    groups: ["daily", "unknown"], status: ["unknown"], wearer: "常态穿衣出现前的早期人群",
    evidence: "证据缺口与研究综述", title: "在常态穿衣以前",
    summary: "第一件衣服没有留下可识别的遗存。早期人群在不同气候、季节与活动中，可能有裸身和临时遮护等不同选择。",
    detail: "皮毛、树皮和植物纤维在多数环境中容易腐朽。研究会比较衣虱的演化、加工工具、材料残留和少数保存完好的成衣。早期智人化石提供人群曾经生活的时间与地点，衣着需要另外的证据。",
    observe: "先辨认图中有依据的环境与活动，再把人物未展示的衣物、发式和具体装束视为未知。寻找能进入下一条记录的可检验线索。",
    social: "临时防护与习惯性的穿戴可以并存。衣物何时成为日常要求，要在环境、技术与社群惯例中分别讨论。",
    context: "这是序章，时间线中的位置用于阅读顺序。考古尚无法确定一个全球统一的裸身时期，也无法给第一件衣服定年。",
    sources: [
      ["Toups 等 · 关于早期衣着起点的遗传研究与证据限制", "https://pubmed.ncbi.nlm.nih.gov/20823373/"],
      ["Gilligan 等 · 旧石器时代缝针与衣着证据综述", "https://doi.org/10.1126/sciadv.adp2887"],
      ["Hublin 等 · 杰贝尔伊尔胡德早期智人化石", "https://www.nature.com/articles/nature22336"]
    ],
  },
  {
    id: "clothing-lice-inference", year: -170000, date: "距今约17万年 · 模型中位估计", region: "africa", place: "非洲 · 研究推断",
    groups: ["daily", "unknown"], status: ["unknown"], wearer: "可能经常穿用遮护物的早期智人",
    evidence: "衣虱与头虱的遗传推断", title: "衣虱留下的常态穿衣线索",
    summary: "一项遗传研究用衣虱和头虱的分化时间推测，较持续的穿衣行为可能在非洲已存在。",
    detail: "研究者比较寄生在头发和衣物中的虱群，并建立群体遗传模型。论文给出约17万年前的中位估计和约8.3万年前的峰值估计，两者是同一概率分布的不同统计量。",
    observe: "先区分模型曲线上的峰值、中位数与不确定范围。年代推断针对反复使用衣物所形成的生存环境。",
    social: "反复穿用能让衣物成为生活习惯，进而带来制作、储存与维护的需要。遗传模型使这种行为有了可以与考古材料并读的时间线索。",
    context: "标注的两个数值不是统计置信区间，也无法推出第一件衣服的日期、形状、面料或当时人群的普及程度。",
    sources: [["Toups 等 · 衣虱分化研究与概率分布", "https://academic.oup.com/mbe/article/28/1/29/984822"]],
  },
  {
    id: "morocco-hide-tools", year: -120000, date: "距今约12万—9万年", region: "africa", place: "摩洛哥大西洋沿岸 · 孔特雷邦迪耶洞穴",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "处理兽皮的中石器时代人群",
    evidence: "出土骨器、动物骨骼及切痕", title: "从骨刮具追踪兽皮披护",
    summary: "磨整过的骨器与部分食肉动物骨骼上的剥皮痕迹，为处理毛皮和制革提供线索。",
    detail: "研究者把洞穴内的匙形骨器与已知处理皮毛的同类工具对照，也分析了动物遗骨上的切痕。部分切痕的位置符合剥取皮毛的动作。皮毛可以用来遮风、保暖，也可用作垫褥等物。",
    observe: "看骨器磨圆的工作边怎样接触皮面。图中的皮裹、绑法与尺寸属于示意，已出土的证据主要是工具和切痕。",
    social: "将兽皮制成可携带的材料需要选料、剥取和加工。类似的披护若重复使用，也让保养和修补成为群体生活的一部分。",
    context: "洞穴没有保存完整服装。皮毛处理支持衣着已存在的推测，具体是哪种衣物、由谁穿用仍无遗存确认。",
    sources: [["Hallett 等 · 摩洛哥洞穴骨器与皮革加工研究", "https://escholarship.org/uc/item/5dk7m3fd"]],
  },
  {
    id: "blombos-shell-beads", year: -75000, date: "距今约7.5万年", region: "africa", place: "南非南岸 · 布隆博斯洞穴",
    groups: ["ceremony", "community"], status: ["unknown"], wearer: "可能使用穿孔贝珠作个人装饰的中石器时代人群",
    evidence: "穿孔贝壳与微痕分析", title: "身体装饰留下穿孔贝珠",
    summary: "小贝壳上的孔口和磨损模式支持它们曾被串连。装饰为研究披挂与穿戴提供了另一条早期线索。",
    detail: "考古人员在布隆博斯洞穴的中石器时代地层发现穿孔的小型海贝。后续研究把孔边磨损、实验串连和贝壳在遗址中的集中分布放在一起比较，提出有些贝壳曾属于同一串装饰。",
    observe: "先看穿孔的位置，再看长时间接触产生的磨损。孔口和磨痕比想象中的系带形状更有鉴别力。",
    social: "串连和可见的装饰为衣着附加了审美及社交表达的可能。装饰能被旁人识别，但其具体象征含义尚不能从贝壳倒推出。",
    context: "贝珠曾被穿引的判断来自实物和实验。原串线已佚，戴在颈部、缀在衣服上或附在其他物件上都要分别检验。",
    sources: [
      ["Henshilwood 等 · 南非中石器时代贝珠", "https://doi.org/10.1126/science.1095905"],
      ["Vanhaeren 等 · 孔边磨痕与贝珠的串连方式", "https://www.sciencedirect.com/science/article/pii/S004724841300033X"]
    ],
  },
  {
    id: "abri-du-maras-cord", year: -52000, date: "距今约5.2万—4.1万年 · 所在层位", region: "europe", place: "法国东南部 · 阿布里迪马拉遗址",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "当地尼安德特人制作者",
    evidence: "附在石片上的三股纤维绳残段", title: "三股内树皮纤维捻成细绳",
    summary: "石片上残留的小绳段说明，当地人已能把多股植物纤维组织成一条可用的绳。",
    detail: "显微观察识别出三股绳结构。研究团队认为材质为内树皮纤维，可能来自针叶树。每股纤维先按一个方向捻合，再用相反方向加捻，帮助绳体保持稳定。",
    observe: "先找每股纤维的扭转，再比较合股后的方向。把一小段可确认的细绳与用途未明的缝线区分开。",
    social: "捻线把易散的植物纤维变成可绑扎、修补和编结的材料。工艺本身可以用于衣物，也可用于携带物件与工具。",
    context: "这是纤维加工的直接证据。残段没有保存原用途，也不能据此还原一件完整的衣服。",
    image: photo("abri-du-maras-cord", "论文图3，显微照片呈现三股纤维绳残段，示意图标出纤维和绳股的捻向", "Hardy 等 · 2020年原论文图3 · CC BY 4.0"),
    sources: [["Hardy 等 · 图3：绳段的显微照片和示意图", "https://www.nature.com/articles/s41598-020-61839-w/figures/3"], ["Scientific Reports · 尼安德特人的纤维技术", "https://doi.org/10.1038/s41598-020-61839-w"], ["图版许可 · CC BY 4.0", "https://creativecommons.org/licenses/by/4.0/"]],
  },
  {
    id: "siberia-eyed-needles", year: -40000, date: "距今约4万年起 · 校正年代", region: "central-asia", place: "南西伯利亚 · 阿尔泰及北方参照遗址",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "旧石器时代北方人群的缝制者和穿用者",
    evidence: "带眼骨针、针筒与骨锥", title: "带眼骨针让线随针穿过材料",
    summary: "针尖穿入材料，针眼携线。骨针把某些原本分开的穿孔和引线动作合在一起，也适合较细密的缝合。",
    detail: "一项综述把西伯利亚早期带眼针的考古记录追溯到约4万校正距今年。约3.3万校正距今年的北极圈内亚纳河遗址还保存许多针和针残件，以及针筒与骨锥。各器型可以服务不同的材料厚度和工作方式。",
    observe: "看针尖、细长针身和末端针孔的关系。缝线把不同皮片接起来，衣物的袖长、领型和层数则要单独验证。",
    social: "合体或叠穿的衣物有助于人在寒冷中活动。针也能缝装饰和其他软质器物，衣着因此可能承担更多精细工艺与表达功能。",
    context: "丹尼索瓦洞年代与具体制作者归属仍在讨论。这条采用综述中的保守区域年代，衣物的剪裁为基于条件的推测。",
    sources: [
      ["Gilligan 等 · 早期有眼针的区域年代与环境", "https://doi.org/10.1126/sciadv.adp2887"],
      ["皮图尔科 · 亚纳河遗址发掘与物质文化", "https://www.old.archeo.ru/izdaniya-1/rossiiskii-arheologicheskii-ezhegodnik/vypuski-ezhegodnika/texts/rossiiskii-arheologicheskii-ezhegodnik-2012-no2.-annotacii"]
    ],
  },
  {
    id: "canyars-leather-punch", year: -39600, date: "距今约3.96万年 · 遗址年代", region: "europe", place: "西班牙加泰罗尼亚 · 卡尼亚尔斯",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "处理皮革的旧石器时代晚期人群",
    evidence: "骨垫板上的孔痕、微痕与复制实验", title: "先打孔，再把厚皮缝起来",
    summary: "一块骨片上有成排孔痕。实验显示，把皮革垫在骨片上再打孔，会留下相似的形状。",
    detail: "研究者比较骨面的孔列、凹痕和不同工具在实验中的表现，认为骨片可能曾作为给皮革打孔的垫板。皮片预先打孔后可以再穿线，这样即使没有带眼针，也能接合较厚的材料。",
    observe: "在研究图版中看骨片上一列较规则的孔，再看周围分散的痕迹。通过实验记录分别理解皮片、垫板和打孔工具的位置。",
    social: "预先设定针孔和缝线间距，使常用皮制品能够整形或修补。修补可能和新制同样重要，因为已处理好的皮料费时且需要照料。",
    context: "实物给出了加工方法的线索。研究者提出缝合皮革乃至合体衣物的解释，使用场合及衣用皮片没有保存下来。",
    image: photo("canyars-leather-punch", "同一件卡尼亚尔斯骨垫板实物的四个面，骨片上排列着细小孔痕", "Doyon 等 · 2023年原论文图2 · CC BY-NC 4.0"),
    sources: [["Doyon 等 · 图2：骨垫板实物的四个面", "https://pmc.ncbi.nlm.nih.gov/articles/PMC10096582/figure/F2/"], ["Science Advances · 卡尼亚尔斯皮革打孔垫板研究", "https://doi.org/10.1126/sciadv.adg0834"], ["图版许可 · CC BY-NC 4.0", "https://creativecommons.org/licenses/by-nc/4.0/"]],
  },
  {
    id: "xiao-gushan-needles", year: -33000, date: "距今约3.3万—2.1万年 · 研究估计", region: "china", place: "中国辽宁海城 · 小孤山",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "小孤山旧石器时代晚期遗址的制作者",
    evidence: "出土骨针及博物馆复制品", title: "小孤山的骨针开出了细小针眼",
    summary: "出土骨针留下针尖与穿线孔，可从形制观察东北地区的细致缝合技术。",
    detail: "中国国家博物馆记载，小孤山出土三件保存较好的骨针。其中一件的针眼先将针头磨薄，再从两侧穿出。晚更新世东亚带眼针还见于水洞沟和周口店山顶洞等遗址，时间估计随层位与测年方法而异。",
    observe: "看针孔位于哪一端，针头薄到什么程度，并比较针身与针尖之间的衔接。注意馆方展品是复制品。",
    social: "一根轻小的缝具可以经常携带。一旦有针、线和合适的材料，缝合用于衣物，也可能用于皮囊等便携器具。",
    context: "展示范围采用2024年综述的校正年代，史密森尼使用约3万至2.3万年的口径。骨针没有保留下当时成衣的材料、纹样或分工。",
    sources: [
      ["中国国家博物馆 · 小孤山骨针复制品与制作说明", "https://en.chnmuseum.cn/collections_577/collection_highlights_608/archaeological_discoveries_609/202109/t20210927_251592.html"],
      ["史密森尼人类起源项目 · 骨针和象牙针", "https://humanorigins.si.edu/evidence/behavior/making-clothing/bone-and-ivory-needles"],
      ["Gilligan 等 · 小孤山、水洞沟与山顶洞年代汇编", "https://doi.org/10.1126/sciadv.adp2887"]
    ],
  },
  {
    id: "dzudzuana-plant-fibres", year: -30000, date: "距今约3万年的层位", region: "west-asia", place: "格鲁吉亚西部 · 祖祖阿纳洞穴",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "使用植物纤维的旧石器时代晚期人群",
    evidence: "沉积样本中的植物纤维与显微鉴定", title: "高加索洞穴里的微小植物纤维",
    summary: "洞穴样本发现捻束和带色的细小纤维。研究者讨论其可能被制成线绳和用于缝合。",
    detail: "原研究把部分纤维鉴定为野生亚麻，并报告了捻合和带色的纤维。随后有论文质疑现有显微特征能否把亚麻与其他韧皮纤维可靠区分。原团队对此作了回应。",
    observe: "分别看单股、捻束和纤维颜色。资料可用于理解材料处理，色彩如何产生及如何使用需要独立验证。",
    social: "柔软的植物纤维扩大了绑定、编结、手缝和制袋的选择。相似的细线可能在不同劳动和穿戴场景中重复出现。",
    context: "公开材料以微小纤维为主。纤维种属有争议，当前证据尚不足以复原亚麻衣或古代染料配方。",
    sources: [
      ["Kvavadze 等 · 洞穴纤维的原始研究", "https://pubmed.ncbi.nlm.nih.gov/19745144/"],
      ["Bergfjord 等 · 对纤维种属鉴定的讨论", "https://pubmed.ncbi.nlm.nih.gov/20576873/"],
      ["Kvavadze 等 · 作者回应", "https://doi.org/10.1126/science.1187161"]
    ],
  },
  {
    id: "sunghir-beaded-clothing", year: -33500, date: "距今约3.4万—3.1万年 · 校正年代", region: "europe", place: "今俄罗斯弗拉基米尔 · 孙吉尔遗址",
    groups: ["daily", "ceremony"], status: ["unknown"], wearer: "孙吉尔一号墓的成年男子",
    evidence: "墓葬中成列的珠饰、狐犬齿与放射性碳测年", title: "珠列勾勒出衣帽可能的边缘",
    summary: "墓中成列的象牙小珠围着头、肩肘、手腕、膝和踝。软质衣料已经消失，留下的佩饰仍能提示身体各处可能怎样被装点。",
    detail: "一号成人墓约有三千枚猛犸象牙珠，额前另有穿孔的狐犬齿。发掘者据珠列推测部分珠子曾缝在衣物上。多条珠列也可能来自独立佩饰，解释要结合摆放位置。",
    observe: "比较头部和关节附近的珠列，看它们能否与帽缘、袖口、裤腿或鞋口对应。可以读到装饰的位置，衣料和缝线结构还需要直接证据。",
    social: "大量制作、穿孔和固定小珠需要时间。不同墓葬的佩饰组合反映社群对装饰与仪式的投入，穿用频率和具体社会地位仍难确定。",
    context: "不同样品处理与测年的结果有差异，这里给出代表范围。成年人墓中的饰品不用于判断该人是首领或贵族。",
    sources: [
      ["Trinkaus 与 Buzhilova · 孙吉尔墓葬与珠饰分布", "https://doi.org/10.15184/aqy.2017.223"],
      ["Nalawade-Chavan 等 · 孙吉尔的人骨测年", "https://doi.org/10.1371/journal.pone.0076896"],
    ],
  },
  {
    id: "cougar-mountain-stitched-hide", year: -12200, date: "距今约1.26万—1.19万年 · 校正年代", region: "americas", place: "北美俄勒冈 · 库格山洞穴",
    groups: ["daily", "labor"], status: ["unknown"], wearer: "北部大盆地的早期皮革加工者",
    evidence: "带缝线的皮片、纤维鉴定与直接测年", title: "两块鹿皮和一段植物纤维混捻线",
    summary: "两片经过处理的皮革仍由线相连。和骨器上的孔痕相比，这次保留下来的是缝合本身。",
    detail: "对标本 CMC21-1 的观察表明，针脚穿过两片去毛的北美马鹿皮边缘。纤维鉴定辨认出缝线中有动物毛与单子叶植物纤维，两种材料被捻在一起使用。",
    observe: "跟着研究图四的缝线看，两片皮怎样由各自的边缘接到一起。纹路与针脚在实物上可辨，整件用具的轮廓已经缺失。",
    social: "同一个社群可以把处理皮料和捻纤维的技能用在不同物品上。拼接让人能改变材料的尺寸和形状，也提供了修补的方法。",
    context: "该年代合并展示皮片与线的校正年代范围。残片可能属于衣物、软鞋、袋具或可以携带的遮蔽物，暂不能判定原用途。",
    sources: [["Rosencrance 等 · 北部大盆地软质工艺遗存，图四与表一", "https://doi.org/10.1126/sciadv.aec2916"]],
  },
  {
    id: "fort-rock-sandals", year: -10200, date: "距今约1.02万—9300年 · 校正年代", region: "americas", place: "北美俄勒冈 · 福特罗克洞穴与邻近遗址",
    groups: ["daily", "labor"], status: ["unknown"], wearer: "北部大盆地早期原住民社群",
    evidence: "保存的植物纤维凉鞋与直接测年", title: "树皮织成能穿在脚上的鞋",
    summary: "俄勒冈干燥洞穴保存了植物纤维编成的鞋。鞋本身经测年，能作为早期足部穿戴的直接证据。",
    detail: "所谓福特罗克式的鞋通常用蒿属植物皮纤维编结。平底以多股纤维为骨架，趾端覆盖向上收拢，保留了把材料固定在脚上的办法。俄勒冈大学博物馆以一批鞋的直接测年界定年代。",
    observe: "从平底找到纵向骨架，再沿侧边看编结如何连到包趾部分。鞋底和固定结构各解决一种问题。",
    social: "材料取得、编鞋和更换鞋底关系到移动与活动。足部遮护的办法可因脚下环境改变，在材料恰当的地方也可以用植物纤维。",
    context: "这里采用俄勒冈大学博物馆展页的代表年代。鞋是本地有明确遗存的样式，衣服和完整穿着组合仍需要其他证据。",
    sources: [["俄勒冈大学自然与文化史博物馆 · 大盆地古代凉鞋", "https://natural-history.uoregon.edu/collections-galleries/great-basin-sandals"]],
  },
  {
    id: "catalhoyuk-oak-bast", year: -6700, date: "约公元前6700—前6500年 · 代表阶段", region: "west-asia", place: "今土耳其南部 · 恰塔霍裕克",
    groups: ["daily", "labor"], status: ["unknown"], wearer: "恰塔霍裕克新石器时代聚落的织作者",
    evidence: "出土经纬织物、绳索及显微鉴定", title: "从当地树木取来可织的纤维",
    summary: "恰塔霍裕克的织物残片保存了经纬结构。微观研究将部分材料鉴定为本地栎树的韧皮纤维。",
    detail: "遗址的织物与绳索过去有时被归为亚麻。重新对比显微结构后，研究者辨认出栎树韧皮，另有研究提出榆、杨柳科等当地树木也可能用来制纤维。布从捻纤维走到了组织经纬的一步。",
    observe: "看一根根线以何种方式交织。在同一张示意图中，将取纤材料、捻好的纱线和已经交织的布面对应起来。",
    social: "定居环境让居民能够持续选择和加工身边的树木。穿戴材料不单取决于驯化的作物和动物，也来自他们能反复取得的本地资源。",
    context: "研究保留有织物和绳索结构。织机的具体形制和每块布是否穿在身上，需要查看各件出土背景。",
    sources: [
      ["Rast-Eicher 等 · 恰塔霍裕克纤维的显微研究", "https://www.cambridge.org/core/journals/antiquity/article/use-of-local-fibres-for-textiles-at-neolithic-catalhoyuk/294D8367B55E0A752ACC1825035840FC"],
      ["Ryan 等 · 其他本地韧皮纤维与织物阶段", "https://doi.org/10.1016/j.jasrep.2023.103940"]
    ],
  },
  {
    id: "prehistoric-china-jiahu", year: -6550, date: "距今约8500年 · 墓葬年代", region: "china", place: "中国河南舞阳 · 贾湖",
    groups: ["labor", "ceremony"], status: ["unknown"], wearer: "贾湖墓葬相关人群，穿用身份未详",
    evidence: "墓土样本中的丝素蛋白肽段", title: "贾湖墓土里发现丝蛋白线索",
    summary: "研究者在河南早期新石器时代墓土中识别出与丝素蛋白相符的肽段，提供了丝材料的早期分子线索。",
    detail: "研究团队从贾湖墓葬土样提取蛋白质，并使用质谱寻找丝素蛋白特征肽。考古遗存还包括可用于手工操作的工具，文章据此讨论丝可能的加工背景。",
    observe: "这一条记录的关键证据是实验数据。先看什么样本提供了分子线索，再看它能否与可直接辨认的丝线、绢片和经纬结构对应。",
    social: "把墓土中的分子线索与更晚的钱山漾丝织残片并读，可以分辨何时开始知道材料、何时能够看到织物工艺。",
    context: "土样肽段没有保存丝织结构或成衣。丝的取得方式、是否用于衣服及是否形成稳定生产都需要独立证据。",
    sources: [["Gong 等 · 贾湖墓葬的丝素蛋白研究", "https://doi.org/10.1371/journal.pone.0168042"]],
  },
  {
    id: "la-marmotta-textiles", year: -5700, date: "约公元前5700—前5150年 · 聚落年代", region: "europe", place: "意大利拉齐奥 · 布拉恰诺湖畔",
    groups: ["daily", "labor"], status: ["unknown"], wearer: "拉马尔莫塔湖滨聚落的制作者和使用者",
    evidence: "水下出土的织物、捻绳和篮编材料", title: "湖滨聚落保存纺织与篮编工具链",
    summary: "湖底富水沉积保留了日常的织物、绳束和编篮，能联系纤维加工和聚落手工业。",
    detail: "拉马尔莫塔的水下发掘保留了多类植物材料与工艺制品。研究者用织纹、编结方式和发现位置分别识别布片、篮编和绳线，看到多种工艺怎样共享材料与操作。",
    observe: "对照纤维在织物中的两路交织、篮编中较粗的条材，以及绳中有方向的捻线。三种结构分别承担合适的任务。",
    social: "手工制布与网、篮、绳等生活用品共享材料和技能。观察它们在早期聚落如何并存，有助理解家户劳作、生产分配和日常需求。",
    context: "这里给出聚落年代范围，个别物件须按自身层位核对。富水沉积提高有机物保存率，也影响我们了解同期不同地区的细致程度。",
    sources: [
      ["Mineo 等 · 拉马尔莫塔纺织、篮编与绳索原始研究", "https://www.cambridge.org/core/journals/antiquity/article/textiles-basketry-and-cordage-from-the-early-neolithic-settlement-of-la-marmotta-lazio/FE8D1CA463494756036E38CBE925B61F"],
      ["Gibaja 等 · 湖滨聚落测年与富水保存", "https://doi.org/10.1371/journal.pone.0299765"]
    ],
  },
  {
    id: "areni-one-piece-shoe", year: -3500, date: "公元前3627—前3377年 · 校正年代", region: "west-asia", place: "亚美尼亚南部 · 阿雷尼一号洞穴",
    groups: ["daily", "labor"], status: ["unknown"], wearer: "南高加索铜石并用时代的穿用者",
    evidence: "皮鞋实物、磨痕和碳十四测年", title: "一整片皮料勒拢成鞋",
    summary: "皮料从鞋底向上包住脚，靠边缘开孔穿绳束起。它与俄勒冈的植物编鞋、奥茨的分层鞋用不同结构解决足部防护。",
    detail: "出土的是一只右脚鞋，原研究认为可能用一整片处理过的牛皮制成。鞋内保留干草，鞋底也有此前受力的磨痕。",
    observe: "沿皮鞋边缘从前掌看到脚后跟，注意原来平展的一块皮怎样随线绳收口，鞋底和鞋面怎样连成一体。",
    social: "鞋可按照脚形调整，皮料、开孔和收绳都影响耐用程度。用单片皮料或把鞋底、面料分层组装，是不同的材料选择。",
    context: "目前以单只鞋判断结构。鞋内干草可能用于保形或其他用途，原穿用者的年龄、性别和社会身份未知。",
    image: photo("areni-one-piece-shoe", "论文图1，左侧为阿雷尼皮鞋实物，右侧依次为遗址地图和发掘地点", "Pinhasi 等 · 2010年原论文图1 · CC BY 2.5"),
    sources: [["Pinhasi 等 · 图1：皮鞋实物与发掘地点", "https://doi.org/10.1371/journal.pone.0010984.g001"], ["PLOS ONE · 阿雷尼一号洞穴皮鞋发掘及测年", "https://doi.org/10.1371/journal.pone.0010984"], ["图版许可 · CC BY 2.5", "https://creativecommons.org/licenses/by/2.5/"]],
  },
];

;
const chinaEarlyEntries = [
  {
    id: "hemudu-spinning", year: -5000, date: "约公元前5000年起", region: "china", place: "中国 · 浙江余姚",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "河姆渡聚落中的制衣者与使用者",
    evidence: "出土工具与考古研究", title: "从骨针到纺轮",
    summary: "骨针可以缝缀材料，纺轮帮助将纤维捻成较稳定的线。两类工具留下了成衣出现前的生产线索。",
    detail: "河姆渡文化遗址发现骨针与纺织工具。针、线与纺轮分属不同工序：先取得可捻的纤维，再把线组织成织物或用于缝缀。中国国家博物馆也将骨针、陶纺轮和有编织痕迹的陶器并列展示。",
    observe: "比较骨针的针尖与针眼、纺轮中心的穿轴孔。工具形制能提示手部动作和生产步骤。",
    social: "聚落里可反复使用的纺织工具，说明日常衣物有一套劳动过程。纤维处理、捻线和缝补需要持续投入时间，成衣费用不能只按布料计算。",
    context: "约公元前5000年为河姆渡文化早段的年代口径。工具提示能力和工序，单凭一件纺轮无法确认使用者性别、所纺纤维或成衣剪裁。",
    sources: [silk("gskt/info_319.aspx?itemid=27785", "女红千年：女性视角下的纺织技艺"), ["中国国家博物馆 · 古代中国：远古时期", "https://m.chnmuseum.cn/portals/0/web/zt/gudai/detail1.html"]],
  },
  {
    id: "qianshanyang-silk", year: -2400, date: "约公元前2400—前2200年", region: "china", place: "中国 · 浙江湖州",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "钱山漾遗址的织作者与使用者，身份未详",
    evidence: "出土织物与展览研究", title: "钱山漾的绢片、丝带和丝线",
    summary: "晚期新石器时代的钱山漾遗址保存了绢片、丝带和丝线，直接留下长江下游早期制丝的材料证据。",
    detail: "发掘同时发现纺织工具与丝麻织物。2005年第三次发掘还见长度约七厘米的成团丝线。中国丝绸博物馆以绢片、丝带与丝线说明养蚕、缫丝和织绸已经进入这一地区的生产活动。",
    observe: "把丝线、窄幅带与交织成片的绢分开看，能辨认从加工纤维到织造的不同层次。",
    social: "织造产生可供交换、装饰和穿用的材料。早期材料如何取得及分配，和衣服的阶层差异有关，仍需更多出土地点与器物共存关系来判断。",
    context: "所引证据为纺织材料和工具，完整衣服及其使用者未保存下来。年代依中国丝绸博物馆展示口径换算。",
    sources: [silk("yz/info_18.aspx?itemid=25787", "丝路之绸：起源、传播与交流"), silk("jz/info_15.aspx?itemid=5376", "钱山漾遗址的丝织物")],
  },
  {
    id: "shang-fuhao-jade", year: -1200, date: "商代晚期", region: "china", place: "中国 · 河南安阳殷墟",
    groups: ["court", "ceremony"], status: ["royal"], wearer: "商王室墓葬中的凤冠玉人形象",
    evidence: "妇好墓出土玉雕与织物印痕", title: "妇好墓的凤冠形象和丝织物",
    summary: "凤冠玉人与青铜礼器上的丝织印痕，共同记录王室墓葬里衣饰、纹样和礼仪的关联。",
    detail: "殷墟妇好墓出土数件戴高凤冠的玉人。国博将冠、蹲踞造型和足下可插嵌的榫连接起来，认为其可能是礼拜所用的神像。此外，同墓青铜器上有丝织物印痕，偶方彝上可见带回纹的绮。",
    observe: "分开看玉人身上的雕刻与礼器表面保留的经纬结构。前者显示形象，后者能帮助检验商代织造技术。",
    social: "丝织物可以穿在身上，也可以包裹礼器。王室墓葬把精细织造、凤鸟形象和礼仪并置，说明纺织品的价值还来自祭祀和丧葬等用法。",
    context: "馆方对玉人的神像身份作了推测。玉雕形象不能直接当作妇好本人的像，铜器上的丝织印痕也未必来自衣服。",
    sources: [["中国国家博物馆 · 凤冠玉人", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202104/t20210416_249763.shtml"], silk("gskt/info_319.aspx?itemid=28471", "商代和三星堆青铜器上的织物印痕")],
  },
  {
    id: "zhou-guo-hemp-trousers", year: -780, date: "西周晚期—春秋初年", region: "china", place: "中国 · 河南三门峡虢国墓地",
    groups: ["court", "ceremony"], status: ["royal", "affluent"], wearer: "虢国君墓葬中与上层穿着相关的实物",
    evidence: "出土麻裤与纤维、染料检测", title: "虢国君墓出土的红色麻裤",
    summary: "西周末至春秋初的虢国君墓保存两件套穿的合裆麻裤，红色与赤铁矿染料有关。",
    detail: "三门峡虢国墓地 M2009 的椁外发现相对完整的两件套穿麻裤。中国丝绸博物馆将实物与精细麻织物、丝麻配合使用的文献并读，讨论古代服装材料和矿物染色。",
    observe: "辨认两腿之间缝合而成的裆部，注意两件裤子的叠套结构以及红色残留。这里的麻布也是考察染色与成衣形制的材料。",
    social: "麻可织得粗硬，也可纺织得精细。亲眼看到上层墓葬的染色麻裤，会促使读者把材料种类、工艺规格和穿用场合分开判断。",
    context: "麻裤出土在椁外，并无直接证据表明墓主曾穿它参加哪项仪式。年代依该墓发掘与服饰研究的合议范围。",
    sources: [silk("gskt/info_319.aspx?itemid=27767", "丹漆纱与素麻：虢国君墓出土麻裤与石染研究")],
  },
  {
    id: "warring-field-pattern", year: -400, date: "东周 · 战国时期", region: "china", place: "中国 · 中原与北方",
    groups: ["community", "daily"], status: ["unknown"], wearer: "战国玉人表现的可能较低地位者",
    evidence: "出土玉人比较研究", title: "方格纹玉人留下的跨地区衣样",
    summary: "研究者从玉人刻出的方格纹衣着比较中山及其他地区，发现相近纹样可搭配不同的衣式。",
    detail: "中国国家博物馆馆刊梳理多个地点出土的战国玉人。这类俗称“水田”纹的服饰有共享的方格纹样，衣着的结构、花纹布局和款式则有地方差别。研究者推测部分形象的社会地位较低。",
    observe: "先找构成方格的刻线，再看它怎样沿着衣身或边缘分布。相似图案与不同剪裁可以同时出现。",
    social: "服饰样式可跨过政治与地域边界。研究者提出华夏和北方人群长期交往的解释，服装归属更适合由多地实物和图像共同推断。",
    context: "玉人刻纹不能直接认定面料、拼接方式或人物族属。社会地位为研究论文的判断，个人身份不详。",
    sources: [["中国国家博物馆馆刊 · 战国“水田”纹服饰探讨", "https://www.chnmuseum.cn/yj/xscg/xslw/202012/t20201216_248533.shtml"]],
  },
  {
    id: "chu-mashan-embroidered-silk", year: -350, date: "战国时期", region: "china", place: "中国 · 湖北江陵（楚）",
    groups: ["ceremony"], status: ["affluent"], wearer: "以马山一号楚墓为例的上层墓主",
    evidence: "考古服装与工艺复原研究", title: "楚地贵族以罗为地，绣龙凤虎",
    summary: "马山一号楚墓出土绣罗单衣。纹样由刺绣加在疏透的罗织物上，能看出织、染、绣及裁缝的共同作用。",
    detail: "荆州江陵马山一号楚墓保留龙凤虎纹绣罗单衣和多件织绣服饰。中国丝绸博物馆、湖北省博物馆和荆州博物馆以出土成衣考察面料、染色、刺绣与形制。",
    observe: "可从疏透绣地、动物纹样和边缘结构分别观察：罗决定视感，绣线构成纹样，接缝保存了成衣形制。",
    social: "在疏透织地上控制绣线张力需要熟练工艺。上层墓葬的织绣成衣能让人看到高规格消费怎样调动多道工序。",
    context: "这里的地位判断来自墓葬和随葬材料。战国各地的织造传统与不同人群能够取得的织物，需要分地点核对。",
    sources: [silk("uploadfiles/2023/05/20230530102956153.pdf#page=43", "马山楚墓出土龙凤虎纹绣罗单衣的工艺研究"), ["故宫博物院 · 出土绣衣与楚绣工艺研究", "https://www.dpm.org.cn/Uploads/File/pdf/4b/d2/81/4bd2814ecad844d1972e9c4318d0360a.pdf#page=1"]],
  },
  {
    id: "qin-armor-ranks", year: -221, date: "公元前3世纪末 · 秦", region: "china", place: "中国 · 陕西临潼",
    groups: ["labor", "court"], status: ["ordinary", "official"], wearer: "弩兵与不同等级的军吏",
    evidence: "秦陵陶俑与彩绘残留", title: "秦军跪射手与军吏怎样辨认",
    summary: "同一陵园内，跪射俑的发髻、战袍和铠甲服务于兵种形象，军吏俑则另有冠与甲片的组合。",
    detail: "跪射武士俑右膝着地，战袍之外披甲，发髻偏右，塑像还保存鞋底细节。高级军吏俑戴鹖冠，双重长襦外披鱼鳞甲。部分中级军吏俑则戴双版长冠。",
    observe: "先看人物姿态，再比较头部的发髻或冠、躯干甲片的排列与足部。部分陶俑仍保留彩绘，今天的陶土底色不能代替原来的服色。",
    social: "秦陵陶俑用冠服与动作让军阵中的兵种和职级可辨。营造真实、严整的随葬军队，也是秦王朝展现组织能力的方式。",
    context: "这里比较陵园造像呈现的角色与等级。不同军种的实际装备与着装频率仍需考古或文字材料互证。",
    sources: [["秦始皇帝陵博物院 · 秦跪射俑", "https://www.bmy.com.cn/collection/"], ["秦始皇帝陵博物院 · 秦高级军吏俑", "https://www.bmy.com.cn/impor_collections/439.html"], ["秦始皇帝陵博物院 · 秦中级军吏俑", "https://www.bmy.com.cn/impor_collections/441.html"]],
  },
  {
    id: "qin-stable-attendant", year: -220, date: "公元前3世纪末 · 秦", region: "china", place: "中国 · 陕西临潼",
    groups: ["labor"], status: ["ordinary"], wearer: "造像所表现的马厩管理或饲养人员",
    evidence: "秦陵陶俑", title: "圉人的交领长襦",
    summary: "秦陵跽坐俑身穿交领右衽长襦，馆方推测其表现管理马厩或饲养动物的人。",
    detail: "陶俑脑后发髻呈圆形，两手置于膝上，腿部跽坐。相比弩兵和军吏的披甲造像，这件劳动者造像让人可以单独观察长襦领片交叠与衣身的联系。",
    observe: "把注意力放在交叠领口、连到膝部的衣料线条以及头部装束上，同秦陵军吏的冠和甲作对照。",
    social: "从陪葬形象看，维持马匹和动物供给的劳动也进入了帝陵描绘的秩序。服装帮助描绘这些工作角色，阶层与服务场所须各自辨认。",
    context: "圉人为馆方依姿态和出土情境作的角色判断，服装纤维、生产方式与穿用者个人身份未保存。",
    sources: [["秦始皇帝陵博物院 · 秦跽坐俑", "https://bmy.com.cn/impor_collections/427.html"]],
  },
  {
    id: "han-court-caps", year: 59, date: "公元59年起 · 东汉朝服与大祭", region: "china", place: "中国 · 东汉洛阳",
    groups: ["court", "ceremony"], status: ["official", "royal"], wearer: "东汉文官与参加天地、明堂祭礼的皇帝",
    evidence: "《后汉书》明帝纪、舆服志与同代画像石", title: "文官的进贤冠与皇帝的祭礼冕服",
    summary: "进贤冠上的梁与官员印绶可以标识职秩。明堂大祭另有冕旒、衣裳章纹、佩玉和赤舄的组合。",
    detail: "《舆服志》把进贤冠列为文儒和相应身份可戴的冠，以梁数分等。祭祀天地、明堂另用冕服。永平二年议制后，所记天子礼服包括玄上纁下、十二章、垂白玉珠的冕和红色礼履。",
    observe: "先比较官冠和冕的轮廓，再辨认织绶、章纹与佩玉的位置。放大复原图可看见文官的深色常朝服和大祭的上下分衣。",
    social: "同一个人在不同礼仪场合可能换冠改服。制度要求有资格的人用相应组合，让同场者辨认职分和仪式秩序。",
    context: "文献主要记录规范。画像石能帮助理解冠形与姿态，无法确认每位图中人的具体官阶。复原图的珠串画法、绣纹排布与鞋底属于示意。",
    sources: [
      ["《后汉书·舆服志下》 · 冕冠、进贤冠与印绶", "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B7120"],
      ["日本国立历史民俗博物馆 · 山东沂南北寨汉墓画像石拓本", "https://khirin.rekihaku.ac.jp/en/pid/nmjh_collection/A-617.html"],
    ],
  },
  {
    id: "han-bashu-labor-clothes", year: 110, date: "公元25—220年 · 东汉", region: "china", place: "中国 · 巴蜀",
    groups: ["daily", "labor"], status: ["ordinary"], wearer: "从事刈谷和井盐生产的劳动者",
    evidence: "东汉收获与制盐画像砖", title: "短衣如何适应割谷和井架劳作",
    summary: "东汉巴蜀画像砖把田间收获与井盐生产的动作刻下来。衣长和腰间束法可以与弯腰、提桶、扶架等动作并读。",
    detail: "收获图有俯身刈谷、举镰以及手提食具的人物。制盐图有在井架上操作辘轳和吊桶的人，另外有人照料炉灶和运送物资。同样是劳动，田间与作坊需要不同的活动空间。",
    observe: "比较图像中手臂、膝和衣缘的位置。复原用短衣、系带和不同足部穿戴表现动作空间，具体纤维和鞋的材质在画像砖上难以确认。",
    social: "收获需要田间协作，制盐涉及取卤、引卤、熬煮和运输。衣服的长度、袖口和绑束会影响人如何在田地与井架上安全有效地活动。",
    context: "画像砖是墓葬中的图像，反映当时可辨认的生产活动。图像的构图和大小限制了对衣料、配色、帽鞋和个人生活的判断。",
    sources: [
      ["四川大学博物馆 · 汉代弋射画像砖", "https://sum.scu.edu.cn/info/1150/2166.htm"],
      ["四川博物院 · 东汉制盐画像砖拓片", "https://artsandculture.google.com/asset/rubbing-of-the-brick-relief-of-salt-making/jQEBF_TPHlUX8A?hl=zh-cn"],
    ],
  },
  {
    id: "han-farm-mother", year: 100, date: "公元1世纪—3世纪初", region: "china", place: "中国 · 东汉时期",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "墓葬模型中的畜养劳动者",
    evidence: "绿釉陶模型", title: "羊圈模型里的劳动与照护",
    summary: "东汉明器中，一位女子一手照管羊群，一手抱着婴儿。衣服保存在一个劳作和育儿同时发生的场景里。",
    detail: "这件绿釉陶明器把带顶棚的羊圈、羊群和人物做在同一件模型内。抱婴者的位置与手势能帮助理解她的活动。模型所描绘的农庄劳动，与贵族墓葬保留的轻纱成衣是不同种类的证据。",
    observe: "从围栏寻找抱婴者。衣形须结合她的肢体与周围环境读，绿釉是陶器表面，不能用来复原衣服的颜色。",
    social: "东汉明器把庄园的生产和家庭生活带进死后世界的想象，农事与照护因此进入了可见的图像。购买成套陶明器的人和形象所代表的劳动者属于两个不同的身份问题。",
    context: "馆方把这件模型放在东汉明器的背景中。小型陶塑可用于理解场景与形态，无法精确鉴定面料、尺寸和领襟做法。",
    image: photo("han-farm-mother", "绿釉陶羊圈模型上抱着婴儿并照料羊群的女子"),
    sources: [met(44322, "东汉绿釉陶羊圈与人物")],
  },
  {
    id: "northern-wei-attendant", year: 500, date: "约6世纪初 · 北魏", region: "china", place: "中国 · 洛阳时期风格",
    groups: ["labor", "court"], status: ["ordinary"], wearer: "墓葬造像中的宫廷男侍",
    evidence: "彩绘陶俑", title: "北魏宫廷男侍的覆身长衣",
    summary: "宫廷侍从的彩绘陶像保留了人物身形与衣褶，能观察北魏墓葬艺术如何表现宫廷服务者。",
    detail: "男侍陶俑在白色底层上还残留彩绘。馆方指出，拉长的身形和稚气的面貌接近6世纪初洛阳的作品，反映北魏统治者吸收中原审美。现存姿态和衣线让人看到宫廷服务角色在墓葬中的理想形象。",
    observe: "看覆盖身体的衣身轮廓、垂落的衣褶及彩绘底层，再和唐代木俑的高腰比例比较。",
    social: "北朝衣着从迁徙、地方审美和朝廷文化的接触中形成。宫廷服务者的形象也参与表达掌权者认可的仪态与审美。",
    context: "宫廷男侍为馆方对墓俑角色的判断。着装的具体纤维、实用用途及其在不同地区的流行程度尚不确定。",
    sources: [met(73803, "北魏彩绘宫廷男侍陶俑")],
  },
  {
    id: "tang-court-attendant", year: 690, date: "7世纪末—8世纪初", region: "china", place: "中国 · 唐代",
    groups: ["labor", "court"], status: ["ordinary"], wearer: "宫廷或贵族家庭侍女形象",
    evidence: "彩绘木制随葬俑", title: "唐代侍女木俑的高腰衣与短上衣",
    summary: "裙腰抬高，外搭短而贴身的上衣，头部还有高髻。贵族墓葬也把时兴的轮廓赋予随侍者。",
    detail: "大都会艺术博物馆认为这件彩绘木俑可能保存自丝绸之路较干燥地区。研究指出，浅领长袖裙袍外覆较贴身的短上衣，衣身还留有红绿等色料痕迹。",
    observe: "沿肩、胸与裙腰辨认叠穿层次，再看裙下垂的轮廓。与同期马夫的裤靴、短翻领相比，两件俑表现不同活动与身份。",
    social: "高门墓葬中的侍女造像身着时兴衣饰，说明盛装形象也被用来表现一座家宅的体面。侍女角色本身与墓主的食衣条件须分开理解。",
    context: "考古地点为馆方推测，木俑所显示的搭配为随葬工匠表现的宫廷风尚。",
    image: photo("tang-court-attendant", "高髻、高腰长衣外搭短上衣的唐代彩绘侍女木俑"),
    sources: [met(39770, "唐彩绘侍女木俑"), ["大都会艺术博物馆 · 新藏品研究", "https://resources.metmuseum.org/resources/metpublications/pdf/Recent_Acquisitions_A_Selection_1997_1998_The_Metropolitan_Museum_of_Art_Bulletin_v_56_no2_Fall_1998.pdf#page=73"]],
  },
  {
    id: "liao-goose-brocade-robe", year: 970, date: "约10世纪 · 辽初", region: "china", place: "中国 · 内蒙古代钦塔拉",
    groups: ["court", "community"], status: ["official", "affluent"], wearer: "辽代贵族墓中的赐服使用者",
    evidence: "出土织锦袍与馆方保护研究", title: "辽墓锦袍沿用唐代赐服纹样",
    summary: "出土绸衣中有雁衔绶带锦袍。它保留中晚唐高官赐服纹样在辽代贵族衣着中的踪迹。",
    detail: "代钦塔拉墓群 M3 清理出多包保存较好的丝绸服饰，其中最具代表性的是雁衔绶带锦袍。中国丝绸博物馆将袍上的装饰同唐代中晚期高规格赐服联系起来，并依出土材料复原袍形。",
    observe: "区分袍的形制和织物上的雁衔绶带图案。纹样有跨政权沿用的历史，具体穿法还受所在地礼俗和日常活动影响。",
    social: "贵重服装可以被政治权力颁赐。纹样随制度、工匠和织物传播，成为辽代贵族在草原与中原传统之间选择装束的一条线索。",
    context: "这一条以一组墓葬和馆方对赐服传统的归纳为依据。辽境存在多种服饰系统，断代与适用范围须结合墓葬和史籍分别判断。",
    sources: [silk("kyjd/info_30.aspx?itemid=5498", "代钦塔拉丝织品的保护与意义"), silk("yz/info_18.aspx?itemid=26689", "雁衔绶带锦袍复原与展览"), ["全国哲学社会科学工作办公室 · 辽朝服饰的考古学观察", "https://www.nopss.gov.cn/n1/2024/0125/c458484-40166604.html"]],
  },
  {
    id: "song-empress-cao", year: 1050, date: "11世纪 · 北宋", region: "china", place: "中国 · 北宋宫廷",
    groups: ["court", "ceremony"], status: ["royal", "ordinary"], wearer: "画中皇后（馆方推定为曹后）与两名侍女",
    evidence: "绢本宫廷画像", title: "同一幅画里的皇后与侍女",
    summary: "皇后居中戴花钗冠、穿褘衣，侍女也穿得讲究，装束仍通过冠、袍饰与位置划出礼序。",
    detail: "台北故宫博物院所藏《宋仁宗后坐像》中央人物以礼服及冠饰为主要视觉焦点，两侧侍女簪花侍立。图无作者署款。馆方根据人物身份与宫廷历史推定像主为曹皇后。",
    observe: "比对中央女子头顶的高冠、身侧两人的簪花发式，以及衣边与图案的繁简。三人同处画中，可在相同画法下观察身份标记。",
    social: "皇后身边的服务者也属于宫廷礼仪的一部分。宫廷身份区别常表现在若干特定部位和穿着权限上，两者都可以使用精心制作的衣物。",
    context: "宫廷画像通常为礼仪与纪念而作。画面能说明皇后与侍女的仪式化形象，个人日常穿戴须由别的证据补充。",
    image: photo("song-empress-cao", "《宋仁宗后坐像》中央皇后戴花冠端坐，两侧侍女簪花侍立", "台北故宫博物院藏 · 维基共享资源 · 公共领域"),
    sources: [["台北故宫博物院 · 宋仁宗后坐像", "https://digitalarchive.npm.gov.tw/Collection/Detail?dep=P&id=1866"], ["台北故宫博物院 · 宋代后像的九龙花钗冠考释", "https://theme.npm.edu.tw/Academic/ResearchDownload.ashx?bid=10026&eid=0#page=25"], ["维基共享资源 · 图像及权利说明", "https://commons.wikimedia.org/wiki/File:Empress_of_Renzong_of_Song.jpg"]],
  },
  {
    id: "song-spinners", year: 1080, date: "北宋（馆藏断代）", region: "china", place: "中国 · 宋代乡村题材",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "操纺车的妇女、老妇与儿童",
    evidence: "传为王居正所作的风俗画", title: "一边纺线，一边照料孩子",
    summary: "《纺车图》把乡村妇女、纺车与孩童画在一处，为劳动者穿衣和衣料生产同时提供线索。",
    detail: "传为王居正所绘的《纺车图》中，一名妇女怀抱婴孩，另一名老妇参与线团和纺车的处理。故宫藏品说明将画中人物理解为生活贫苦的乡村劳动者。",
    observe: "看袖摆与手部相接的位置、坐姿下衣摆怎样落到膝旁。近处的纺车、线团、儿童帮助判断衣服穿用的情境。",
    social: "家庭手工业需要照护和生产在日常空间里同时进行。研究衣着也要看制作者，日用衣料的生产常有画史中不易留下姓名的妇女参与。",
    context: "原画无作者款印，作者为传统归属。画家用淡设色和线描表现乡间生活，外衣结构和纤维应以实物进一步核对。",
    image: photo("song-spinners", "《纺车图》中两名妇女在纺车两侧劳作，身旁有婴儿与孩童", "故宫博物院藏 · 维基共享资源 · 公共领域"),
    sources: [["故宫博物院 · 王居正纺车图卷", "https://www.dpm.org.cn/collection/paint/228708.html"], ["故宫名画记 · 纺车图的作者与收藏记录", "https://minghuaji.dpm.org.cn/article/detail?id=21155&paintId=5f6895a548884d4e889ed9b791bc3bd7"], ["维基共享资源 · 图像及权利说明", "https://commons.wikimedia.org/wiki/File:Wang_Juzheng%27s_Spinning_Wheel.jpg"]],
  },
  {
    id: "jin-swan-hunt", year: 1175, date: "12—13世纪 · 金", region: "china", place: "中国 · 金代北方",
    groups: ["court", "community"], status: ["royal", "official"], wearer: "与金代上层春秋猎礼相关的织物使用者",
    evidence: "馆藏织锦与制度研究", title: "把猎鹅图织进金代绢面",
    summary: "绿色织物上反复出现鹰与水禽。丝线与镀金薄条编织出的狩猎题材，关联北方王朝的季节仪礼。",
    detail: "这件猎鹅纹织金绢以丝线和扁平的镀金皮质条织出圆形纹样。博物馆研究将图案与辽、金上层组织的猎礼及其随行官员的服饰联系起来。",
    observe: "识别重复图样中扑向水禽的猛禽，再看闪亮纹线怎样和底布的颜色区分开。",
    social: "季节猎礼可兼有统治者巡视、习武和仪式的意义。用相应纹样标示参与活动，把生产昂贵织物的技术和草原生活传统连在一起。",
    context: "此物为织锦残片。猎礼服饰和人物身份来自比较材料与制度研究，残片本身没有留下原穿衣者姓名。",
    image: photo("jin-swan-hunt", "金代绿地织金绢上的重复鹰猎水禽纹样"),
    sources: [met(39741, "金绿地猎鹅纹织金绢"), ["大都会艺术博物馆 · 猎纹与服章的研究", "https://resources.metmuseum.org/resources/metpublications/pdf/The_Giraffe_as_the_Mythical_Qilin_in_Chinese_Art_The_Metropolitan_Museum_Journal_v_43_2008.pdf#page=3"]],
  },
  {
    id: "song-peddler-children", year: 1212, date: "1212年 · 南宋", region: "china", place: "中国 · 南宋乡间题材",
    groups: ["labor", "daily", "youth", "childhood"], status: ["ordinary"], wearer: "流动货郎与乡间儿童",
    evidence: "李嵩署年的绢本册页", title: "流动货郎与乡间孩童穿什么",
    summary: "《婴戏货郎图》把短衣儿童、行商和货篮画在同一场景。年龄、劳作与场合影响不同人物的衣着。",
    detail: "画院画家李嵩描写一位货郎放下装满杂物的担子，走向正与一条蛇周旋的孩童。衣帽、肢体与货物共同辨识画中人。与他的另一件《货郎图》对读，可以看到货担向城镇和乡村提供零散日用品。",
    observe: "看货郎的手臂、衣摆和扎束，再比较孩童衣服的长度、身体姿态。货郎离开担子的瞬间是区分衣着和载物装具的关键。",
    social: "流动零售让小商品抵达没有固定商铺的村巷。宫廷画家保存了乡间服饰细节，也按绘画主题选择人物姿态与情节。",
    context: "这条使用克利夫兰馆藏 1212 年册页，另附故宫博物院所藏 1211 年同题长卷，画面须分别识读。",
    image: photo("song-peddler-children", "李嵩《婴戏货郎图》中的货郎、乡间儿童、货篮与蛇", "克利夫兰艺术博物馆 · CC0"),
    sources: [["克利夫兰艺术博物馆 · 婴戏货郎图", "https://www.clevelandart.org/art/1963.582"], ["故宫博物院 · 李嵩货郎图卷", "https://www.dpm.org.cn/collection/paint/228205.html"], ["维基共享资源 · 图像及权利说明", "https://commons.wikimedia.org/wiki/File:Li_Song_-_The_Knickknack_Peddler_-_1963.582_-_Cleveland_Museum_of_Art.tiff"]],
  },
  {
    id: "song-zhao-ensemble", year: 1216, date: "南宋 · 13世纪初", region: "china", place: "中国 · 浙江黄岩",
    groups: ["court", "ceremony", "daily"], status: ["royal", "affluent"], wearer: "南宋下居地方的宗室男性赵伯澐",
    evidence: "原位出土的殓衣与修复记录", title: "宗室成员的衣、裤、袜、鞋和靴",
    summary: "赵伯澐墓保留成套丝绸衣物及部分原位叠穿层次。它让宋代上层男装的搭配可以从考古中追查。",
    detail: "中国丝绸博物馆从黄岩赵伯澐墓的遗存提取成套尸身服饰信息。墓中有衣、裤、袜、鞋、靴与饰品，也测得绢、罗、纱、绫、絁等多种织物。整理者据原位衣层研究宗室殓服和公服。",
    observe: "单件夹衫只显示裁缝方式，成套衣裤、鞋与袜提供身体各部位配合的证据。注意透孔罗和紧密绫等织物依衣层与用途搭配。",
    social: "地方宗室既生活在江南地方社会，又按身份使用一定规格的衣饰。墓室中保存的衣层，让亲缘地位与礼仪要求可见于具体材料和穿戴次序。",
    context: "原位组合属于殓葬。它能帮助理解礼仪穿法，日常穿几层、在哪些时候穿，还需结合其他衣物和文献。",
    sources: [silk("gskt/info_319.aspx?itemid=27809", "南宋赵伯澐墓出土服饰的应急保护"), silk("zz/info_96.aspx?itemid=28026", "赵伯澐墓出土丝绸服饰修复")],
  },
  {
    id: "song-huang-gold-gauze", year: 1243, date: "13世纪中叶 · 南宋", region: "china", place: "中国 · 福建福州",
    groups: ["court", "ceremony", "fashion"], status: ["affluent"], wearer: "宗室姻亲、命妇黄昇",
    evidence: "出土丝罗单衣与墓志", title: "黄昇衣橱里的罗衫与印金花边",
    summary: "紫褐色罗单衣沿衣边印金彩绘。宗室姻亲墓葬保留了用料、装饰与衣橱数量上的差别。",
    detail: "黄昇墓随葬物以丝织品与服饰为多，保存了单衣、背子与礼仪所用霞帔等。馆方以紫褐色罗印金彩绘花边单衣说明一件轻薄衣物如何兼用装饰技法。",
    observe: "先看主体罗织物，再看衣边金彩和绘花。可从边缘装饰辨认轮廓，留意花边与衣身采用不同的视觉与工艺处理。",
    social: "中国丝绸博物馆援引《宋史·舆服志》的民间用金限制。黄昇的命妇身份与考古所见的用金、佩饰相互印证，提供了直接讨论财力和制度如何相交的材料。",
    context: "墓葬样本偏向有条件置备厚葬的人。它有助于了解一个有姓名的上层女性，乡镇与城市普通人穿衣仍需图像和别的实物证据。",
    sources: [silk("jz/info_15.aspx?itemid=27859", "黄昇墓出土紫褐色罗印金彩绘花边单衣")],
  },
  {
    id: "yuan-bianxian-robe", year: 1300, date: "13—14世纪 · 元", region: "china", place: "中国 · 元代北方",
    groups: ["court", "labor", "community"], status: ["ordinary", "affluent", "royal"], wearer: "使用辫线袍式样的侍从、仪卫与上层骑乘者",
    evidence: "服装残片、成衣与展览研究", title: "束紧腰部的元代辫线袍",
    summary: "窄袖、束腰和宽下摆共同适应骑乘。相近形制可因织料与场合不同而在仪卫和贵族间出现。",
    detail: "中国丝绸博物馆称辫线袍为元代北方较流行的男子服饰，特征包括腰部束紧与宽大下摆。不同时期的辫线衣可见于仪卫和其他身份，织金锦材质还可用于高规格礼服。",
    observe: "衣身先收紧，再在腰下展开。并读辫线袍、织金锦与宫廷宴服时，分别记录剪裁、材料和使用场景。",
    social: "一种适合身体活动的袍形可以传出原先的身份范围。同一衣形由低位侍从与上层使用时，金线、缀饰和场合同样决定人们如何识别衣服。",
    context: "资料涉及不同实例及文献。特定织造技术、穿用者与具体年月要按个体服饰核对，不能由一种衣形反推所有人的身份。",
    sources: [silk("zggd/info_21.aspx?itemid=1848", "辫线袍残件"), silk("gwgk/info_4.aspx?itemid=26483", "从魏晋到清的织造与服饰"), ["大都会艺术博物馆 · 忽必烈的世界", "https://www.metmuseum.org/exhibitions/listings/2010/khubilai-khan"]],
  },
  {
    id: "ming-bird-peddler", year: 1500, date: "15世纪末—16世纪初", region: "china", place: "中国 · 明代高门庭院题材",
    groups: ["daily", "youth", "labor"], status: ["affluent", "ordinary"], wearer: "贵族庭院中的男童与扮货郎的侍从",
    evidence: "绢本风俗画", title: "贵族庭院的男孩和扮货郎的侍从",
    summary: "明代《鸟贩图》复用了宋代货郎题材，将乡间交易换成高门庭院的游戏与消费。",
    detail: "博物馆把画中的鸟贩理解为衣着讲究、扮作货郎的家中侍从。六名男童围着鸟笼、鸟架和装蟋蟀的器具，颜色鲜明、边饰明显的衣着同昂贵玩物互相呼应。",
    observe: "比较两幅货郎题材中的孩童服装。明代图的男孩有更明显的色块与层叠边缘，货架精巧，货郎的衣服也较考究。",
    social: "富裕家庭可以把交易情景搬进庭院当作游戏。同一人物题材从乡间流动零售改成贵族消费幻想，提示绘画服饰同时表达审美、财富和对社会的想象。",
    context: "这是画院风格的理想化作品。侍从身份为馆方解释，同一题材的不同版本需依据各自的画面判断。",
    image: photo("ming-bird-peddler", "明代《鸟贩图》中着鲜色衣装的贵族男童围看扮货郎的侍从"),
    sources: [met(39810, "明代鸟贩图"), ["大都会艺术博物馆 · 鸟贩图与宋代货郎图题材比较", "https://resources.metmuseum.org/resources/metpublications/pdf/Recent_Acquisitions_A_Selection_1997_1998_The_Metropolitan_Museum_of_Art_Bulletin_v_56_no2_Fall_1998.pdf#page=75"]],
  },
  {
    id: "ming-yizhai", year: 1561, date: "1561年或1621年", region: "china", place: "中国 · 明代",
    groups: ["ceremony", "daily"], status: ["ordinary"], wearer: "祝寿像中的一对年长夫妇，官职未确证",
    evidence: "成对画像与馆藏研究", title: "地方家庭怎样穿出官服的体面",
    summary: "阮祖德画中的夫妇穿深蓝长袍，衣式与官员服装相似。祝寿肖像提供观察模仿与身份的例子。",
    detail: "丈夫画像款识写明抑斋八十五岁，干支折算可能为 1561 或 1621 年。馆方研究认为夫妇的袍服近似官员闲居所用的忠静服，妻像还画有鹤纹。两人的确切官阶未获证实。",
    observe: "注意男像挺直坐姿、带垂长末的腰带与深蓝外衣。妻像和官员补服可据研究链接继续比较。画像的石青颜料不能直接用来辨认实衣染料。",
    social: "寿像既记念家人，也能把体面和吉祥画进家庭历史。明后期有人采用类似官服的式样，衣上的标记须放回具体制度和场合解读。",
    context: "肖像能证明画家如何表现着装。夫妇的经济条件、礼服是否长期拥有，或身份是否曾改变，需要其他档案核实。",
    image: photo("ming-yizhai", "阮祖德所绘抑斋寿像，画中男子身穿深蓝长袍与垂带"),
    sources: [met(36081, "抑斋曾叔祖八十五龄寿像"), ["大都会艺术博物馆 · 两幅明代祝寿像的石青与服饰研究", "https://www.metmuseum.org/it/met-publications/ngan-metropolitan-museum-journal-v-53-2018"]],
  },
  {
    id: "ming-daoist-robe", year: 1590, date: "16世纪末—17世纪初", region: "china", place: "中国",
    groups: ["labor", "ceremony"], status: ["unknown"], wearer: "主持仪式的道教法师",
    evidence: "丝缎刺绣仪礼实物", title: "道教绛衣把神祇排在身上",
    summary: "背面中心绣玉皇、上方置三清，衣襟两侧各有龙虎。神祇方位与科仪服装的正背相关。",
    detail: "馆藏绛衣在丝缎上用绣线与金属线密绣神像、云气和飞鹤。研究者推测，衣服前后神祇的配置可与道教宫观空间和方位对应。",
    observe: "看袍背中心大像与上部日月之间的形象配置。再按馆藏记录找衣襟两侧分别如何安放龙、虎。",
    social: "着衣在仪式中可以把宗教知识变成空间秩序。仪礼服装所显示的是法师在具体仪式中的职责与权威，地方社会中另有服装展示家庭财富或官职。",
    context: "馆方以16世纪末至17世纪初断代，所属王朝标签列作明或清。衣背与宫观布局的关系属研究推测，制作者与使用者姓名未见记录。",
    image: photo("ming-daoist-robe", "道教绛衣背面密集的神祇、日月、云与鹤"),
    sources: [met(69856, "绣道教神祇绛衣")],
  },
  {
    id: "ming-empress-crown", year: 1620, date: "16世纪末—17世纪初 · 万历时期", region: "china", place: "中国 · 北京明定陵",
    groups: ["court", "ceremony"], status: ["royal"], wearer: "明神宗孝端皇后",
    evidence: "定陵出土凤冠与冠服制度", title: "孝端皇后的九龙九凤冠",
    summary: "以漆竹作胎、丝帛包裹，承托金龙、点翠金凤与宝石珠滴。皇后的大典礼帽可从实物核对。",
    detail: "定陵出土的孝端皇后九龙九凤冠使用花丝、点翠、穿系和镶嵌等工艺。据中国国家博物馆，冠用于皇后册封、谒庙、朝会等礼仪。出土冠饰亦不同于明初《大明会典》的部分规定。",
    observe: "辨认冠的重叠结构：下层漆竹帽胎承重，上部龙凤和珠宝向外展开，两侧博鬓设珠串。佩戴时可见体量、形态与工艺的集中。",
    social: "宫廷专用的冠服使礼仪身份在公共典礼中清晰可见。大批珍珠、宝石和多道专门工艺集中在一件礼冠上，实物与法典的差异还显示制度执行会变化。",
    context: "这件凤冠见于孝端皇后棺旁随葬箱。此处使用制度作为场景线索，无法用殓藏位置确定她曾在哪场典礼戴过这一顶。",
    sources: [["中国国家博物馆 · 孝端皇后九龙九凤冠", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/t20211126_252409.shtml"], ["中国国家博物馆 · 冠服制度与实物细读", "https://www.chnmuseum.cn/zx/gbxw/202603/t20260306_278223.shtml"]],
  },
  {
    id: "qing-stage-costume", year: 1715, date: "18世纪初 · 清", region: "china", place: "中国",
    groups: ["labor", "ceremony"], status: ["unknown"], wearer: "戏曲中扮演武将的演员",
    evidence: "舞台服装实物", title: "白色箭衣怎样让观众认出年轻武将",
    summary: "金属线织出的云龙纹装饰白色箭衣。在戏曲语境里，白色常对应年轻武将角色。",
    detail: "馆方按舞台用途把这件丝织衣归为中国戏曲武角服装。轻便形制便于表演，白地及云龙纹可向观众传递舞台角色。馆方依龙纹风格将制作时间推到 18 世纪初。",
    observe: "看白色地、龙形云纹、袖与衣摆的轮廓，再同皇室吉服袍的色地、材质和图案分布比较。",
    social: "演员可以将军中或宫廷符号转化为舞台辨识手段。观众是在角色语境中辨认年龄与人物身份，表里穿用的礼制与日常衣料仍各有线索。",
    context: "武将是戏剧角色。服装未留下具体剧目、演员和演出地点。",
    image: photo("qing-stage-costume", "清代戏曲武角穿的白妆花缎云龙纹箭衣"),
    sources: [met(65641, "清白妆花缎云龙纹箭衣")],
  },
  {
    id: "qing-woman-state-robe", year: 1740, date: "18世纪 · 清", region: "china", place: "中国 · 清代宫廷",
    groups: ["court", "ceremony"], status: ["royal"], wearer: "皇太子妃嫔等级的宫廷女性",
    evidence: "朝袍实物与服色研究", title: "杏黄女朝袍与宫廷等级",
    summary: "领下 L 形接缝和附领留下女朝袍的装配方式。保存较好的内侧杏黄色对应较高的宫廷位序。",
    detail: "馆方认为女朝袍领至腋下的 L 形连接结构很可能用于与长款无袖外服搭配。这件袍尚有附领，袖缘与袍身保留丝线和金属线刺绣。内侧原色比外表清晰。",
    observe: "先找领下的转折接缝，再分辨外表褪色与内侧保留的橘黄。颜色的判断可以通过织料保存较好的部位校正。",
    social: "清宫正规礼服的服色与衣形受身份及场合约束。女朝袍的制度和保存情况可以同皇帝吉服横比，理解皇室内部也有不同穿着规定。",
    context: "馆方按服色推到皇太子及其妃嫔的规定等级，未确认特定穿着者姓名。礼服不等同于日常穿用组合。",
    image: photo("qing-woman-state-robe", "杏黄色女朝袍上可见附领、窄袖及金线纹样"),
    sources: [met(69063, "清代女朝袍")],
  },
  {
    id: "qing-suzhou-tour", year: 1770, date: "1770年绘成，记1751年巡幸", region: "china", place: "中国 · 清代苏州",
    groups: ["labor", "daily", "court", "ceremony"], status: ["ordinary", "official", "royal"], wearer: "画中苏州居民、舟上人员、官员与帝王仪仗",
    evidence: "徐扬等人绘制的长卷", title: "乾隆南巡画中的居民、舟工和仪仗",
    summary: "一幅城景同时画入桥头居民、商铺、运河船只与皇帝仪仗。不同角色可在同一画卷中对读。",
    detail: "徐扬奉命描绘乾隆首次南巡，第六卷记录沿大运河进入苏州的场景。画家细画市街、店铺、寺庙与不同群体，也突出皇帝一行的仪仗秩序。",
    observe: "沿运河找船上工作的人，再看桥面与街巷的围观者，以及队列内服色和头饰较相近的人。建议在馆藏原图逐段放大分辨。",
    social: "皇权进入商业城市时通过队形、服色、旗帜和仪仗集中展示。城市居民与劳动者仍以各自的场景进入画面，构成礼仪之外的服装信息。",
    context: "绘制时间比所记事件晚近二十年。长卷是为宫廷制作的纪念图像，画家取舍及构图影响了所见。",
    image: photo("qing-suzhou-tour", "徐扬《乾隆南巡图》第六卷中的苏州运河、桥岸与人群局部"),
    sources: [met(41493, "乾隆南巡图第六卷·大运河至苏州")],
  },
];

;
const chinaModernEntries = [
  {
    id: "shanghai-school-uniform-reform", year: 1995, date: "1988年起逐步推行 · 1990年代校友回忆",
    region: "china", place: "中国 · 上海",
    groups: ["daily", "fashion", "childhood"], status: ["unknown"], wearer: "上海的中学生",
    evidence: "1980年原报照片、1988年报道与1990年代校友的保存衣物",
    title: "上海校服从逐步推行到分出运动装和正装",
    summary: "1980年大同中学的照片能看到学生穿各式日常衣物。1988年上海提出逐步推行校服。1990年代校友记得学校发过运动校服和正装校服。",
    detail: "据《解放日报》对当年学生的采访，大同中学一种正装校服使用藏青色西装外套，男生配长裤，女生配及膝的鸡心领裙。采访对象仍保存着衣服。",
    observe: "将1980年照片里松量各异的外套与校友描述的正装搭配并读。观察同一学校怎样用衣色、裙裤和用途安排不同的穿衣规则。",
    social: "学校着装可用来识别学生身份。运动装与正装回应课外活动和较正式的公共场合，裙裤安排也反映了当时学校的性别区分。",
    context: "1990年代穿法取大同中学校友回忆，衣样及推行进度因学校而异。这里的年代使用校友年级及政策开始时间。",
    sources: [["解放日报 · 上海校服沿革及大同中学档案", "https://export.shobserver.com/baijiahao/html/289565.html"]],
  },
  {
    id: "qing-court-state", year: 1810, date: "19世纪", region: "china", place: "中国 · 清代",
    groups: ["court", "ceremony"], status: ["official", "royal"], wearer: "宗室或有资格穿朝袍的官员", evidence: "馆藏实物与冠服制度",
    title: "石青朝袍如何标示品级", summary: "深色缎面、四爪龙与马蹄袖同时出现。大都会据此将穿用范围判断为宗室与一定品级的官员。",
    observe: "先看伸向手背的弧形马蹄袖，再看衣身龙纹和深色底。比起单认一枚龙纹，服色、形制和穿用资格合看更可靠。",
    detail: "朝袍用于重大典礼。窄袖与马蹄袖让人看到满洲骑猎服装的形制怎样进入朝服。乾隆时代标准化了朝服制度，加入对不同场合、不同身份的颜色及装饰规定。",
    social: "一场典礼需要在队列中识别宗室、文官和武官的身份，服饰为此提供可见的等级信息。离开礼仪场景，同一官员可以改穿便服。",
    context: "馆方根据服色和纹样推定适用身份范围，尚无穿着者姓名。",
    image: photo("qing-court-state", "深蓝地绣四爪龙纹并带马蹄袖的清代朝袍"),
    sources: [met(68295, "石青朝袍"), ["故宫博物院 · 清代宫廷服饰制度及文化内涵", "https://www.dpm.org.cn/learing_detail/262015.html"]],
  },
  {
    id: "qing-bridal-jacket", year: 1850, date: "19世纪", region: "china", place: "中国 · 清代",
    groups: ["ceremony", "court"], status: ["affluent"], wearer: "清代高阶官员家庭的新娘", evidence: "馆藏婚礼服",
    title: "高阶官员婚礼中的红色龙纹褂", summary: "绣金龙的红色侧襟短褂与褶裙、无袖外搭组成三件套。馆方从纹样判断新郎为高阶官员。",
    observe: "看红色宽袖、前胸盘绕的金龙和下缘水山纹，再顺侧襟找到扣合方向。",
    detail: "克利夫兰艺术博物馆保存的一套婚服使用丝与金属线。龙纹和宇宙纹样常见于朝服，在这套嫁衣上以喜庆的红色呈现。",
    social: "婚礼也是家庭公开表达身份的场合。宫廷礼服的视觉元素可以进入婚礼服，具体穿用规则仍需按场合核对。",
    context: "馆方认为该套嫁衣不适用清代朝服等级条文。新娘本人姓名未见著录。",
    image: photo("qing-bridal-jacket", "红地金线绣龙纹、宽袖侧襟的清代婚礼褂", "克利夫兰艺术博物馆 · CC0"),
    sources: [["克利夫兰艺术博物馆 · 红色龙纹婚礼褂", "https://www.clevelandart.org/art/2005.135.1"]],
  },
  {
    id: "canton-boatwomen", year: 1869, date: "1869年", region: "china", place: "中国 · 广州",
    groups: ["labor", "daily", "community"], status: ["ordinary"], wearer: "以船为居所和生计依托的两名女性", evidence: "有题记的湿版玻璃底片",
    title: "广州船户女性的深色粗布衣", summary: "两人都穿深色粗织衣。年轻者梳编辫发式，年长者发式相对简朴。",
    observe: "这张立体照片左右重复同一场景。看深色衣料、宽松肩部和不同发式，再与同年同城的夹丝衣合影比较。",
    detail: "摄影者约翰·汤姆逊拍下两名船户女性。威康馆藏说明指出，广州部分劳动家庭以船只居住和谋生，这两人的亲属关系未能确定。",
    social: "船户衣着须结合水上居住、运输和劳动理解。相同城乡区域里，面料质地、首饰与发饰可能随职业、家庭条件及拍摄场合改变。",
    context: "照片属于摄影者按题材选择的合影。影像只保留可见层次，衣料定性采用威康馆方描述。",
    image: photo("canton-boatwomen", "约翰·汤姆逊拍摄的两名穿深色粗布衣的广州船户女性", "John Thomson 摄 · Wellcome Collection · CC BY 4.0（缩放）"),
    sources: [["威康收藏馆 · 广州船户女性", "https://wellcomecollection.org/works/jjyd82ey"], ["图像原文件与许可", "https://commons.wikimedia.org/wiki/File:Boatwomen_Canton,_China._Wellcome_L0056661.jpg"]],
  },
  {
    id: "canton-merchants", year: 1869, date: "1869年", region: "china", place: "中国 · 广州",
    groups: ["daily", "fashion"], status: ["affluent"], wearer: "富裕商人及同框的年轻男子", evidence: "有题记的湿版玻璃底片",
    title: "三位广州商人的皮衣与丝衣", summary: "坐在前排的两人分别穿皮外套、带皮袖口的丝衣，站在后排的年轻人衣着更为简朴。",
    observe: "同时看座次和袖口。一件毛皮覆盖整身外衣，另一件集中在袖缘；同一组人也有穿着朴素者。",
    detail: "威康收藏馆以口岸商人与买办群体解释这张照片，指出毛皮在19世纪的消费环境里体现了购买力。购买昂贵面料与取得官员礼服穿用资格是两回事。",
    social: "通商口岸为商业职业带来积累财富的机会。衣料能让经济实力在公开肖像中被看见，人物的职位、年龄与家庭地位仍需其他材料判断。",
    context: "馆藏把这组人物定为商人。拍摄年代、人物衣着与身份以现行馆藏说明为准。",
    image: photo("canton-merchants", "1869年广州三名商人合影，前排衣服可见毛皮和丝料", "John Thomson 摄 · Wellcome Collection · CC BY 4.0（缩放）"),
    sources: [["威康收藏馆 · 三名广州商人", "https://wellcomecollection.org/works/zzkeg75d"], ["图像原文件与许可", "https://commons.wikimedia.org/wiki/File:Three_Chinese_merchants_by_John_Thomson_Wellcome_L0056527.jpg"]],
  },
  {
    id: "canton-official-mufti", year: 1869, date: "1869年", region: "china", place: "中国 · 广州",
    groups: ["court", "daily"], status: ["official"], wearer: "便服中的广州官员", evidence: "有题记的历史照片",
    title: "官员也会穿便服", summary: "威康藏品照片题签明确写着一位官员身着便服。与正式朝袍并读，可看出在朝身份与私人着装的区别。",
    observe: "看人物便服与画像姿态，再和朝袍的马蹄袖、龙纹和冠服组合比较。人物身份的依据在照片题签。",
    detail: "同一摄影者在同一年拍摄过广州商人、船户女性和官员。这组档案使读者有机会控制时间、地点和摄影媒介三个条件，从题签、面料与场景去读身份。",
    social: "官职在礼仪场所通过制度化的服章显示，在便服肖像中仍可通过衣料、仪态或陈设展现社会位置。场合是读懂衣服的重要变量。",
    context: "摄影题签支持其官员身份并指出是便衣，目前无姓名与具体官阶。",
    image: photo("canton-official-mufti", "1869年约翰·汤姆逊拍摄的广州官员便服肖像", "John Thomson 摄 · Wellcome Collection · 公共领域"),
    sources: [["威康收藏馆 · 广州官员便服像", "https://wellcomecollection.org/works/wx27vw2b"]],
  },
  {
    id: "canton-quilted-silk", year: 1869, date: "1869年", region: "china", place: "中国 · 广州",
    groups: ["daily", "fashion"], status: ["unknown"], wearer: "两位穿相同夹丝衣的广州年轻女子", evidence: "有题记的湿版玻璃底片",
    title: "同年同城的夹丝衣和花饰", summary: "两位年轻女性穿同式夹丝衣，梳妆后站在廊前，头发插有花饰。",
    observe: "并读同年的船户女性照片，可以看到拍照装束中的织料、发饰与布景差异。现存照片是黑白的。",
    detail: "威康的馆藏记录标明两人穿着绗缝夹丝衣，其中一人手持花。摄影者称她们为广州女士，选择了共同穿戴和布景，留下同城另一种女装。",
    social: "讲究的装束显示拍照时可以调动的面料与装饰。家庭经济、女性的社会交往以及摄影者选择的场景都会影响画面。",
    context: "馆藏未确认两人的具体身份或财富等级。她们适合与船户女作衣料、拍摄场合的对照。",
    image: photo("canton-quilted-silk", "两位广州年轻女子穿同式夹丝衣、佩戴头花的合影", "John Thomson 摄 · Wellcome Collection · CC BY 4.0（缩放）"),
    sources: [["威康收藏馆 · 两位广州年轻女子", "https://wellcomecollection.org/works/xh2k7fcc"], ["图像原文件与许可", "https://commons.wikimedia.org/wiki/File:Canton_ladies_by_John_Thomson_Wellcome_L0056425.jpg"]],
  },
  {
    id: "qing-lotus-shoe", year: 1880, date: "19世纪至20世纪初", region: "china", place: "中国 · 清末",
    groups: ["daily", "ceremony"], status: ["unknown"], wearer: "一类缠足女鞋的使用者", evidence: "馆藏实物",
    title: "一只小鞋里的身体规范", summary: "丝、麻、皮和金属线组成的小鞋保留了为缠足设计的尺幅与装饰。",
    observe: "这只鞋的长向标注为12.7厘米。画面上可分辨鞋尖、鞋底和绣面，适合与20世纪初约24.8厘米的全尺婚鞋对照。",
    detail: "大都会藏品能够直接说明鞋型差异。馆方另藏一双20世纪初全尺寸婚鞋，指出晚清一部分城市居民开始放弃缠足，1912年又出现禁令。",
    social: "脚的尺寸曾被写入性别审美和家庭习惯，也会影响行动。不同社群、地域和家庭的实践有差别，从鞋型可追踪常规的变化。",
    context: "小鞋与全尺婚鞋的原主人均未具名，不能据两件实物推算法令实施速度或普及程度。",
    image: photo("qing-lotus-shoe", "19至20世纪间的丝面缠足女鞋"),
    sources: [met(69981, "缠足女鞋"), met(69853, "20世纪初婚礼绣鞋")],
  },
  {
    id: "guangxu-ritual-wardrobe", year: 1896, date: "1896年 · 光绪二十二年", region: "china", place: "中国 · 北京清宫",
    groups: ["court", "ceremony"], status: ["royal"], wearer: "光绪皇帝", evidence: "清宫穿戴档与故宫专题研究",
    title: "皇帝的明黄朝袍穿在何时", summary: "光绪二十二年的档案显示，明黄朝服记录中祭祀占多数，另见元旦和万寿节。",
    observe: "读穿戴表时，把每条服色与活动同时看。祭天、祭日、祭月和祭地另有不同的颜色规定。",
    detail: "据故宫刊文统计，光绪二十二年明黄色朝服共记录十二次，十次为祭祀，另见元旦和万寿圣节。典制区分蓝、红、月白、明黄等不同礼仪服色，宫廷衣装随礼仪主题而换。",
    social: "皇帝在国家典礼中通过服色、配饰和仪程履行不同角色。档案让人比较同一人的多场合穿衣方式，并把衣服放回政治与祭祀生活。",
    context: "次数为故宫作者核算的一年档案口径。档案能看到某些时刻的穿衣实践，未记录的衣着不在统计之内。",
    sources: [["故宫博物院院刊 · 清代帝后明黄色朝袍与穿戴档", "https://www.dpm.org.cn/Uploads/pdf/4214/T00028_00.pdf"], ["故宫博物院 · 清代皇帝的夏装", "https://www.dpm.org.cn/explode/others/257850.html"]],
  },
  {
    id: "shanghai-embroidery-school", year: 1900, date: "1900年拍摄", region: "china", place: "中国 · 上海南门",
    groups: ["labor", "daily", "youth"], status: ["ordinary"], wearer: "教会女校学生与刺绣学习者", evidence: "历史立体照片",
    title: "上海女校的刺绣课堂", summary: "1900年照片记录上海南门教会女校学生练习刺绣，把衣服的制作者带回服饰史。",
    observe: "比较学生穿着、手部动作与聚集在绣架旁的空间，家庭针线技能在课堂上有了集体教学的形式。",
    detail: "美国国会图书馆收藏詹姆斯·里卡尔顿访问中国时记录的女校影像。课堂的学生、衣着和刺绣同时入镜，与只拍成衣的档案形成互补。",
    social: "女校把针线与其他课程纳入教育。手工技艺在这类学校兼有实用教育、劳动训练与性别期望等意义，具体课程可再查看校史。",
    context: "原英文商业照片题名带有宣传立场。材料可确认地点、学生与刺绣活动，不能用来推知所有学生的家庭收入。",
    image: photo("shanghai-embroidery-school", "1900年上海南门教会女校学生在室内学习刺绣的立体照片", "James Ricalton 摄 · 美国国会图书馆 · 无已知出版限制"),
    sources: [["美国国会图书馆 · 上海南门教会女校学生刺绣", "https://www.loc.gov/item/2019634510/"]],
  },
  {
    id: "cixi-diplomatic-dress", year: 1903, date: "1903—1905年", region: "china", place: "中国 · 北京颐和园",
    groups: ["court", "ceremony"], status: ["royal"], wearer: "慈禧皇太后与来访外交使节夫人", evidence: "玻璃底片与馆方研究",
    title: "慈禧怎样用礼服出现在外交照片中", summary: "太后衣裳绣寿字、菊花，华丽头饰与四周访客衣装形成对比。合影本身也是外交形象的一部分。",
    observe: "看中央坐姿、夸张头饰和胸前绣纹，再看两侧访客衣服的轮廓及与太后牵手的手势。",
    detail: "摄影者裕勋龄在颐和园乐寿堂拍摄这组合影。史密森尼研究指出，风格化寿字和菊花寓意长寿，部分肖像还作为宫廷的外交赠礼。",
    social: "衣服、坐次、手势与摄影共同塑造国家形象。储存在档案中的照片同时记录了晚清宫廷开始将新媒介用于传播。",
    context: "这是安排好的外交合影。此处图片为原照片局部，完整底片记录见出处。",
    image: photo("cixi-diplomatic-dress", "晚清慈禧皇太后盛装与使节夫人合影的黑白照片局部", "裕勋龄摄 · 史密森尼国家亚洲艺术博物馆藏 · 公共领域 · 局部"),
    sources: [["史密森尼国家亚洲艺术博物馆 · 慈禧与外国使节夫人档案", "https://sova.si.edu/components/fsa.a.13/ref7"], ["史密森尼国家亚洲艺术博物馆 · 合影解读", "https://asia.si.edu/education/educator-resources/teaching-china-with-the-smithsonian/explore-by-object/the-empress-dowager-cixi-with-foreign-envoys-wives/"], ["图像局部与权利", "https://commons.wikimedia.org/wiki/File:Sarah_Pike_Conger.PNG"]],
  },
  {
    id: "chongqing-garment-pupils", year: 1919, date: "1919年3月档案收件", region: "china", place: "中国 · 重庆",
    groups: ["labor", "youth", "daily"], status: ["ordinary"], wearer: "重庆教会女校学生", evidence: "红十字会历史照片",
    title: "重庆女学生为红十字会缝制衣物", summary: "学校的针线课与跨国救济在同一张照片里相遇。学生自己穿的衣服也进入了档案。",
    observe: "看坐在工作物旁的学生、衣袖长短和取布动作。原片可放大对照女学生的衣服与她们正在制作的东西。",
    detail: "美国国会图书馆保存的红十字会玻璃底片，题注注明她们为美国红十字会制作衣物。档案记录的1919年3月11日是照片收件日。",
    social: "服装也经由学校、慈善组织和志愿劳动进入分配网络。学生参与制衣，使妇女教育、工作分工与救济活动在地方社会交会。",
    context: "图像来源于慈善组织的传播材料，原照片的拍摄日与具体成品去向未明。",
    image: photo("chongqing-garment-pupils", "重庆教会女校的学生为美国红十字会制作衣物", "美国红十字会照片 · 美国国会图书馆 · 无已知出版限制"),
    sources: [["美国国会图书馆 · 重庆女校缝制救济衣物", "https://www.loc.gov/item/2017669207/"]],
  },
  {
    id: "republic-male-gown", year: 1929, date: "1929年法规与1930年代实物", region: "china", place: "中国 · 民国时期",
    groups: ["court", "ceremony", "fashion"], status: ["unknown"], wearer: "采用长袍马褂礼服组合的男子", evidence: "服制条文与馆藏实物",
    title: "长袍、礼服条例与都市男装", summary: "1929年《服制条例》采用长袍马褂作为一种国民礼服，馆藏1930年代暗花长袍展示了瘦长剪裁。",
    observe: "看暗花绸在灯下出现的几何纹、窄一些的袖和瘦长衣身。馆藏单件长袍与蓝长袍配黑马褂的条文可分别对照。",
    detail: "中国丝绸博物馆收藏的几何纹暗花绸男长袍是1930年代实物。馆方用该件与旧式宽松直身袍对比，并指出中山装和西装同时存在，男性可按场合选择。",
    social: "共和时代也需要规定正式着装。衣柜里可以并存本地袍服、西式套装和中山装，各自进入典礼、工作和社交环境。",
    context: "1930年代藏品无可辨穿着者，不宜据面料断定其具体职业、收入或穿用场合。",
    sources: [silk("gskt/info_319.aspx?itemid=28358", "几何纹暗花绸长袍")],
  },
  {
    id: "shanghai-textile-industries", year: 1930, date: "1920—1930年代", region: "china", place: "中国 · 上海",
    groups: ["labor", "daily"], status: ["ordinary", "affluent"], wearer: "棉纺厂工友、商人和购买布匹的家庭", evidence: "棉纺企业档案与地方志",
    title: "棉布从工厂进到家庭", summary: "棉纺企业档案同时留下工友名册、购棉、配纱、生产和销售记录，可以追溯日用布料的供应链。",
    observe: "一块布的花色和质地之外，还可查看原棉来源、工厂的产销记录、品牌商标和成衣流通路径。",
    detail: "上海市档案馆编目保存了申新和丽新等纺织企业的购棉、棉纱议价、销量与职工名册。上海通志还记录机器织布局与后来大批纺织企业的发展；成衣消费依靠这套工业生产和供销体系。",
    social: "衣料生产的扩大使工业工人、金融机构、厂商、零售商和消费者产生关联。机器生产、家庭自织和成衣购买在不同家庭与地方曾同时存在。",
    context: "企业资料提供生产与职位信息，单靠名册无法确定一位工友日常穿哪身衣服。",
    sources: [["上海市档案馆 · 馆藏民国时期上海纺织企业档案指南", "https://www.shda.gov.cn/daly/gczn/202509/t20250919_74642.html"], ["上海市人民政府 · 上海通志纺织工业", "https://www.shanghai.gov.cn/shanghai/newshanghai/%E4%B8%8A%E6%B5%B7%E9%80%9A%E5%BF%97.pdf#page=164"]],
  },
  {
    id: "lace-qipao-fashion", year: 1935, date: "1930—1940年代", region: "china", place: "中国 · 上海等城市",
    groups: ["fashion"], status: ["affluent"], wearer: "引领或仿效流行的都市女性", evidence: "馆藏实物与博物馆研究",
    title: "蕾丝旗袍、社交场合与名人效应", summary: "黑色通体蕾丝旗袍轻薄透孔，穿用时通常要另配衬裙。影星和政界名人的样式经媒体传播。",
    observe: "对比只在边襟用蕾丝和通体用蕾丝两种做法。图案开孔使里层颜色也参与整体造型。",
    detail: "中国丝绸博物馆收藏1930至1940年代黑地涡纹蕾丝旗袍，并用宋美龄、影星蝴蝶等名人说明衣饰如何通过照片和崇拜者传播。馆藏另有能够确认名人穿用的旗袍。",
    social: "都市时尚也关乎取得面料、找到裁缝和参与社交的机会。报刊与银幕能让某些穿法广为人知，仿制和实际消费仍受家庭预算及场合影响。",
    context: "此件馆藏未署穿着者姓名。相关名人实例说明同类衣式的传播，避免把馆藏这件直接归到某一位名下。",
    sources: [silk("info_151.aspx?itemid=28041", "黑地涡纹蕾丝旗袍"), silk("yz/info_18.aspx?itemid=25734", "华装风姿：中国百年旗袍展")],
  },
  {
    id: "red-army-cloth-cap", year: 1936, date: "1936年", region: "china", place: "中国 · 陕北",
    groups: ["labor", "court"], status: ["ordinary", "official"], wearer: "军队成员、部队领导者及来访记者", evidence: "具名馆藏军帽与照片记述",
    title: "灰布军装和出现在照片里的八角帽", summary: "灰色棉布军装与八角帽连接着战地穿着、组织身份以及新闻传播。",
    observe: "八角帽帽身由分片构成。看材质和轮廓，再读它如何经过赠用、借戴和拍照进入公众视野。",
    detail: "中国国家博物馆藏1936年的红军八角帽，据馆方记录曾由埃德加·斯诺接受作为采访装备。陕北拍摄时毛泽东临时借戴这顶帽，后来肖像广为出版。",
    social: "同类制服在组织内部用于识别归属。经新闻照片传播，具体帽子又可成为更广泛的政治图像，物件的传播史值得和军装日用史分开追踪。",
    context: "这是一件有特定传递历史的军帽，无法由此概括战地布料供应和所有部队的军装。",
    sources: [["中国国家博物馆 · 长征馆藏文物展中的红军八角帽", "https://www.chnmuseum.cn/portals/0/web/zt/20160922longmarch/"]],
  },
  {
    id: "peng-zhongshan-suit", year: 1953, date: "1953—1965年间穿用", region: "china", place: "中国",
    groups: ["court", "daily", "labor"], status: ["official"], wearer: "党政军领导者彭德怀", evidence: "具名馆藏实物",
    title: "彭德怀的中山装与职务军衣", summary: "国家博物馆分别收藏彭德怀穿过的中山装上衣与军上衣，可比较政治着装和军职制服。",
    observe: "先看中山装上衣的领、门襟和四个对称袋位，再到同馆藏目录查阅相近时期的军上衣。",
    detail: "彭德怀穿过的中山装馆藏有具体穿用年代。中国丝绸博物馆的长期时装展同时记录中山装、青年装与军装的流行，富有象征意义的样式也可以出现在其他社会成员身上。",
    social: "身份有时通过军衔、制式或穿用场景分辨，也可以经由许多人都能穿的常见剪裁表达某种政治风格。两种识别方式能在同一时期并存。",
    context: "单件馆藏不能说明具体在哪一次活动中穿用。官职穿着和民间仿用各自需要相应证据。",
    sources: [["中国国家博物馆 · 彭德怀穿过的中山装上衣", "https://www.chnmuseum.cn/zp/zpml/gshww/202104/t20210412_249679.shtml"], ["中国国家博物馆 · 国史文物中的军上衣和中山装", "https://m.chnmuseum.cn/zp/zpml/gzhww/index_14.html"], silk("yg/info_13.aspx?itemid=30806", "更衣记：中国时装艺术展")],
  },
  {
    id: "cloth-ration-coupons", year: 1954, date: "1954—1983年", region: "china", place: "中国 · 以山东、上海为例",
    groups: ["daily", "labor"], status: ["ordinary"], wearer: "凭票购买定量棉布及相关用品的居民", evidence: "供销制度与地方档案",
    title: "居民凭布票购布", summary: "计划供应时期，棉布及部分织物按规定定量、凭票购买。定量与收票品类随时间、地点变化。",
    observe: "从档案里的计量单位与商品类别读消费约束。棉布、袜子、汗衫等是否收票需要按当时条目判断。",
    detail: "山东商业档案记载1954年起实施居民定量供应，并有不同时期品类调整。上海通志记录1983年停止收布票后纺织品恢复敞开供应。有购买力的居民在部分时期仍可选择非限额材料。",
    social: "收入、票证额度与商品可得性共同影响家庭制衣。布料有了按季节和家庭成员排序的分配问题，也使成衣延用、修补和家庭互助变得重要。",
    context: "地方档案各有适用地域。全国各年定量和品类应据当地的公告、票证与商店记录逐一核对。",
    sources: [["山东地情档案 · 对居民定量供应", "https://shandong-chorography.org/database/a/section/48/article/108/"], ["上海市人民政府 · 上海通志商业", "https://www.shanghai.gov.cn/shanghai/newshanghai/%E4%B8%8A%E6%B5%B7%E9%80%9A%E5%BF%97.pdf#page=207"]],
  },
  {
    id: "huang-baomei-spinning", year: 1958, date: "1958年电影", region: "china", place: "中国 · 上海国棉十七厂",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "挡车工黄宝妹等纺织女工", evidence: "具名劳动者及本人参演影片",
    title: "纺纱女工怎样进入银幕", summary: "影片《黄宝妹》由挡车女工黄宝妹本人出演，对照工厂服饰、生产设备与劳动者在公共叙事中的形象。",
    observe: "看片段时，把开机、巡视和处理纱线的场面与合影区分，分别看作业时的衣袖、头发和服装活动余量。",
    detail: "黄宝妹在上海国棉十七厂从事纺纱挡车工作，1953年获纺织工业部劳动模范。1958年的同名影片从其工作事迹改编，邀请本人出演，把棉衣生产的劳动者放到观众面前。",
    social: "纺织女工既是布料生产环节的技术人员，也是劳动模范宣传的主角。电影如何呈现体力、技能与厂服，会影响观众对于产业工人的理解。",
    context: "剧情片以真实人物为基础，镜头经过组织和剪辑。单一影片无法代表各地棉纺厂的制服规定。",
    sources: [["海口市人民政府相关纪实 · 全国纺织劳模黄宝妹", "https://www.ycqfw.gov.cn/html/2021/xzgs_0726/19624.html"]],
  },
  {
    id: "reform-wedding-wardrobe", year: 1990, date: "1980—1990年代", region: "china", place: "中国 · 城乡婚礼",
    groups: ["ceremony", "daily", "fashion"], status: ["ordinary"], wearer: "在不同预算和礼俗下置办婚服的城乡新人", evidence: "专题展实物、婚照与口述资料",
    title: "白纱、红套装与同一场婚礼的换装", summary: "市场中可选婚服逐步增加。博物馆记录改革开放后白纱和中西式搭配的传播，也关注1990年代部分乡村对红套装的喜爱。",
    observe: "对比照片中白纱、合身红套装和带传统纹样的礼服。有的新人会为拍照、仪式和宴席准备几套衣服。",
    detail: "中国丝绸博物馆通过实物和婚礼照片梳理婚服变化。白纱婚礼影像、红色套装、旗袍等样式进入不同地区，在一些场合可以并存或依顺序更换。",
    social: "婚嫁着装连接长辈期待、新人选择、地方礼俗、婚纱摄影和零售供应。城市与乡村并非一个相同的时间表，家庭预算和商店可获得的样式都会起作用。",
    context: "展件体现部分地区和家庭选择，何时采用某一衣式仍需对照地方材料。",
    sources: [silk("yz/info_18.aspx?itemid=31542", "一生一裳：中国嫁衣的流金岁月")],
  },
  {
    id: "china-fashion-industry-chic", year: 1993, date: "1993年", region: "china", place: "中国 · 北京",
    groups: ["fashion", "labor"], status: ["unknown"], wearer: "设计师、企业从业者与成衣市场消费者", evidence: "展览档案、获奖服装与期刊",
    title: "中国时装形成设计、品牌和传播链条", summary: "1993年服装服饰博览会汇聚设计师、企业、教育界和媒体，留下成衣市场扩张的一处节点。",
    observe: "在展览原件中区分设计竞赛作品、零售成衣和杂志造型，观察不同产品想服务哪类穿着者。",
    detail: "中国丝绸博物馆用设计大赛作品、行业档案与时装刊物梳理三十年历程，把1993年的博览会与行业交流视为有代表性的转折。设计工作获得更明确的市场与传播渠道。",
    social: "品牌让价格、设计、消费场合和群体认同更加可见。秀场上的实验作品通过媒体扩散，有些元素会进入批量成衣，有些会继续服务特殊场合。",
    context: "博览会侧重行业活动，讨论日常着装仍需结合城市与乡村零售、家庭消费等档案。",
    sources: [silk("yz/info_18.aspx?itemid=30907", "衣启万象：中国服装设计30年")],
  },
  {
    id: "apec-song-brocade", year: 2014, date: "2014年11月10日", region: "china", place: "中国 · 北京",
    groups: ["court", "ceremony", "fashion"], status: ["official"], wearer: "亚太经合组织会议的各方领导人", evidence: "具名设计实物与博物馆策展",
    title: "用宋锦元素制作现代外交礼服", summary: "APEC会议礼服采用新式宋锦，结合立领、对襟、盘扣与海水江崖元素。",
    observe: "顺着衣领、门襟和扣合看整体剪裁，再找下缘、衣面与暗纹里的传统纹样。",
    detail: "中国丝绸博物馆的改革开放时尚回顾展以曾凤飞设计的新中装为例，分别解释面料、经典衣襟和纹样的选用。新式衣服为一次特定外交活动设计。",
    social: "传统纹样在近代服饰中还可以成为外交礼仪与设计产业的资源。由多方成员穿同类衣服，表达的是活动礼遇及共同行动。",
    context: "合影拍于领导人欢迎活动。该式样可与清代冠服对照，观察部分视觉元素如何在不同礼仪制度里使用。",
    image: photo("apec-song-brocade", "北京APEC欢迎活动上身穿中式礼服的领导人与来宾合影", "Kremlin.ru · CC BY 4.0（缩放）"),
    sources: [silk("yz/info_18.aspx?itemid=27223", "大国风尚：曾凤飞《新中装》"), ["亚太经合组织 · 北京会议欢迎仪式档案", "https://www.apec.org/press/photos/2014/20141111_aelm_welcome"], ["图像原文件与许可", "https://commons.wikimedia.org/wiki/File:APEC_Summit_China_2014.jpg"]],
  },
  {
    id: "china-sportswear-daily", year: 2019, date: "1990年代—2020年代", region: "china", place: "中国",
    groups: ["fashion", "daily", "youth", "labor"], status: ["ordinary"], wearer: "运动员、普通健身者及穿运动装通勤休闲的人", evidence: "运动服装展览、期刊和专题研究",
    title: "运动服走出竞技场", summary: "博物馆研究用乒乓球和其他赛事衣装追踪专业服与大众运动休闲装之间的变化。",
    observe: "分别看竞赛服的号码、会徽区域和活动余量，再看日常款减少赛事识别元素后的搭配。",
    detail: "中国丝绸博物馆的运动时尚论坛从杂志、实物与赛事设计案例梳理演变。比赛服要满足体育识别、体感和规则，日常穿着者可以选择其中实用的面料或轮廓。",
    social: "运动、工作与休闲边界变化，使轻便、易洗和允许身体活动的衣服在更多场合通用。赛事和运动品牌也为消费者提供社群认同。",
    context: "条目年份覆盖多项展出和回顾案例。不同运动项目、性别和工作环境各有穿着需求。",
    sources: [silk("xshy/info_155.aspx?itemid=31508", "动感风华：中国运动时尚展与研究论坛")],
  },
  {
    id: "li-textile-heritage", year: 2024, date: "2009年与2024年名录记录", region: "china", place: "中国 · 海南",
    groups: ["community", "labor", "ceremony"], status: ["ordinary"], wearer: "海南黎族织造者、传习者及社区使用者", evidence: "非遗名录、申报档案及社区说明",
    title: "海南黎锦如何记录共同记忆", summary: "用棉、麻等纤维纺、染、织、绣，做成衣服和日用品。纹样承载地方记忆，技法在社区中传授。",
    observe: "看织纹如何在交错经纬中形成，再和双面刺绣的两面图案对照。辨认图样时也应关注地方与传习者。",
    detail: "黎族纺染织绣技艺2009年列入急需保护名录，2024年转入人类非物质文化遗产代表作名录。联合国教科文组织记录当地纺织曾多由女性代际传承，后来更多男性及学校参与。",
    social: "织工的技艺为家庭提供收入，又把社区故事、信仰和生活经验保存在服饰上。穿用、传习与市场需求会持续改变同一工艺的使用场景。",
    context: "2009和2024年记录的是保护事件。照片拍摄于2016年，展示织造动作。某件衣物的支系与纹样意义可由申报档案和地方社区资料进一步确认。",
    image: photo("li-textile-heritage", "海南黎族织工坐在织机前操作线轴和织线", "Zhou Guanhuai 摄 · 2016年 · CC BY-SA 4.0（原图局部，已缩放）"),
    sources: [["联合国教科文组织 · 黎族传统纺染织绣技艺名录与申报文件", "https://ich.unesco.org/en/RL/traditional-li-textile-techniques-spinning-dyeing-weaving-and-embroidering-02153"], ["图像原文件与许可", "https://commons.wikimedia.org/wiki/File:Traditional_weaveing_of_the_Li_Ethnic_Group.jpg"]],
  },
];

;
const chinaSupplementEntries = [
  {
    id: "keriya-hide-boots", year: -1890, date: "约公元前1890—前1740年", region: "china", place: "中国 · 新疆克里雅河北方墓地",
    groups: ["daily", "ceremony"], status: ["unknown"], wearer: "北方墓地 M3 墓主，发掘者初步判断为女性",
    evidence: "原位出土衣物与考古发掘报告", title: "羊毛披布、毡帽和毛皮底短靴",
    summary: "同一座墓中保存了毛织披布、毡帽和皮靴残片，留下不同材料怎样覆盖身体的线索。",
    detail: "新疆文物考古研究所与法国考古团队在北方墓地 M3 记录到毛织披布、系于腰间的带穗带子和毡帽。足部残片显示有踝部皮靴，靴底的毛朝外。研究团队也在相距六百多公里的小河墓地材料中找到相似的鞋靴。",
    observe: "分开看肩背的毛织物、头部的毡和脚部的皮革。它们的保暖、遮蔽与耐磨需求各有侧重。",
    social: "一套穿戴可以用到纺线、织布、擀毡和皮革处理等不同工序。两处墓地的相似形制给考古人员提供了比较区域工艺传统的线索。",
    context: "日期取自 M3 的校正碳十四测年。披布的位置记录的是下葬时的包裹方式，日常怎样系挂仍需其他证据。墓主的社会地位与日常衣色未明确。",
    sources: [["《考古纺织评论》 · 中法考古队的北方墓地纺织品报告", "https://tidsskrift.dk/atr/article/view/167173"], ["北方墓地 M3 服饰与靴的发掘记录", "https://tidsskrift.dk/atr/article/download/167173/208172#page=5"]],
  },
  {
    id: "yanghai-wool-trousers", year: -1300, date: "约公元前13—前10世纪", region: "china", place: "中国 · 新疆吐鲁番洋海墓地",
    groups: ["daily", "labor"], status: ["unknown"], wearer: "洋海墓地出土羊毛裤的穿用者，研究者将其同骑乘活动联系",
    evidence: "墓葬成衣、碳十四测年与结构复原", title: "腿衣之间加一块宽裆",
    summary: "两条独立织成的裤腿和一块宽裆缝成羊毛裤，能帮助人理解裤形与骑乘动作的关系。",
    detail: "洋海 M21、M157 出土的裤片分别用于覆盖两腿并连接裤裆。研究者发现布片在织造时已做成相应尺寸，缝线和布片用纱相近，制造需预先协调。两墓还随葬马具和兵器。",
    observe: "在复原时留意连接两腿的宽裆。它给跨坐留出余量，较直的裤腿仍能覆盖足踝。颜色和纹样应按具体实物辨认。",
    social: "长途移动与骑马给衣服的活动量提出要求，织工也要让成品与特定穿用者的身量相配。裤装结构由身体动作和制造工艺共同形成。",
    context: "骑乘用途是根据裤形和随葬物提出的解释。现存早期实例能够定位到洋海墓地，裤装最初出现的地点和时间仍有讨论空间。",
    sources: [["《第四纪国际》 · 洋海羊毛裤的测年、版型与骑乘假说", "https://www.sciencedirect.com/science/article/pii/S1040618214002808"], ["《亚洲考古研究》 · 洋海一套骑乘者服装的织造结构", "https://www.sciencedirect.com/science/article/abs/pii/S2352226721000908"]],
  },
  {
    id: "laoguanshan-pattern-loom", year: -157, date: "约公元前157—前88年", region: "china", place: "中国 · 成都老官山",
    groups: ["labor"], status: ["ordinary"], wearer: "随葬木俑表现的纺织工匠",
    evidence: "提花织机模型、彩绘木俑与工艺实验", title: "一箱织机模型和十五个工匠木俑",
    summary: "西汉老官山二号墓出土了织机、纺织工具和工匠的缩小模型，锦袍背后的生产者也进入了考古记录。",
    detail: "四架竹木提花织机模型保留了运动部件，部分还留有彩色丝线。十五个木俑胸前写有名字，发掘者认为它们表现织工或与织造相关的人。中国丝绸博物馆据结构复原了能够操作的织机。",
    observe: "看看纺织工作如何在人物和模型之间分配，再从织机部件、丝线与染料残留理解纹样的形成。工匠服色要以木俑可见彩绘为依据。",
    social: "精细织物的产量和纹样依赖设备、操作技能和工序之间的配合。墓葬集中呈现这一组织造角色，使生产史能与上层墓葬中的服装消费并读。",
    context: "模型以随葬为目的。木俑身份是考古解释，墓主的具体职业和这组模型是否依照一间实际作坊制作均待更多证据。",
    sources: [silk("ngcxg/info_11.aspx?itemid=28182", "成都老官山汉墓出土提花织机的复原研究"), ["《古物》 · 老官山织机模型与木俑的考古报告", "https://www.cambridge.org/core/journals/antiquity/article/earliest-evidence-of-pattern-looms-han-dynasty-tomb-models-from-chengdu-china/50DDD53B5889E6FF4C88FD75F0271C33"]],
  },
  {
    id: "tang-astana-footwear", year: 750, date: "唐代，公元7—9世纪", region: "china", place: "中国 · 新疆吐鲁番阿斯塔那与相关历史文献",
    groups: ["daily"], status: ["ordinary", "unknown"], wearer: "草履穿用者与新疆出土锦履的未知穿用者",
    evidence: "出土鞋履与故宫博物院服饰研究", title: "脚下的蒲草与织锦",
    summary: "细编蒲草鞋见于暑天日用，吐鲁番墓葬又保存了翘起云头的彩色锦履，两种做法所需材料不同。",
    detail: "故宫博物院研究列举了唐代蒲草履与麻编鞋，也记录阿斯塔那三八一号墓的云头锦履。后者使用多种锦料，履首高翘并向内卷，棕草填在云头内，织锦上的变体宝相花位于鞋面中心。",
    observe: "从鞋面、鞋底和鞋头分别读材料。编草依靠纤维交错形成鞋身，云头锦履则通过面锦与内部填料维持翘头形状。",
    social: "用料、使用季节和穿衣场合都可能改变鞋子的做法。鞋履的材料差异能提示获取织物与手工服务的条件，仍需结合墓葬或文字才能判断一个具体穿用者的身份。",
    context: "草履的用途来自馆方综合研究，锦履是阿斯塔那个体墓的实物。两种材料不构成同一地点不同阶层的直接统计。",
    sources: [["故宫博物院 · 中国古代足服，唐代锦履与草履", "https://www.dpm.org.cn/Uploads/File/2019/08/27/u5d6508831e8e3.pdf#page=7"]],
  },
  {
    id: "huang-daopo-cotton", year: 1296, date: "约1295—1297年，元元贞年间", region: "china", place: "中国 · 上海乌泥泾与海南",
    groups: ["labor", "daily", "community"], status: ["ordinary"], wearer: "海南黎族织工、乌泥泾棉纺织者及家庭成员",
    evidence: "地方志与纺织史研究", title: "棉纺经验随黄道婆传到乌泥泾",
    summary: "工具和配色织花方法随棉纺织者流动，影响江南农家怎样生产和取得日用棉布。",
    detail: "《上海通志》将黄道婆在乌泥泾传播棉纺技术的活动系于元贞年间，记载她改良当地工具、传授配色和提花。中国丝绸博物馆把这段记载与海南黎族的棉纺织知识并读。",
    observe: "把材料、技术和服装分开看。棉纤维先经过加工纺成纱，多色纱线和操作方法决定织物花纹，衣形则由后续裁制决定。",
    social: "衣料的日常可得性来自劳动和交流。村镇女性、家庭作坊与区域贸易相互联系，技术在迁居和学习的过程中传播。",
    context: "传承路线据地方历史记述整理。衣样、产量和当时的普及程度不能由单一人物故事推定，现存对工艺源头的叙述也有不同侧重。",
    sources: [["《上海通志》 · 元代乌泥泾的棉纺织业与黄道婆", "https://www.shanghai.gov.cn/shanghai/newshanghai/%E4%B8%8A%E6%B5%B7%E9%80%9A%E5%BF%97.pdf#page=27"], ["中国丝绸博物馆 · 棉纺织与海上交流", "https://chinasilkmuseum.com/jz/info_15.aspx?itemid=27754"]],
  },
  {
    id: "wanli-twelve-emblems", year: 1620, date: "16世纪末至17世纪初，万历时期", region: "china", place: "中国 · 北京明定陵",
    groups: ["court", "ceremony"], status: ["royal"], wearer: "明神宗万历皇帝",
    evidence: "定陵出土袍服及故宫馆刊研究", title: "万历袍上的十二章和多色缂织",
    summary: "定陵出土缂丝衮服把十二章、团龙和吉祥纹织在同一件衣裳连属的袍上。",
    detail: "故宫博物院研究指出，万历帝定陵出土五件衮服，其中两件为缂丝。宫黄色地上的多色丝、金线和孔雀羽线来自复杂的配色与断纬织造，衣上还能分辨特定的章纹和团龙。",
    observe: "先辨团龙与日月等章纹在衣身的位置，再看局部色块边界。缂织的纹样在织造时成形，与在现成布面上加绣的效果有所区别。",
    social: "帝王袍需要专业织造组织、特定材料和大量技术劳动，其纹样也参与表达皇帝在礼制中的身份。官员的禽兽补子来自另一套身份标记。",
    context: "定陵袍服与《大明会典》记载的上衣下裳式衮冕在形制上有差别。这里以出土袍服为依据，具体用于何种典礼仍有讨论。",
    sources: [["故宫博物院 · 明定陵出土丝织品纹样初探", "https://www.dpm.org.cn/embroiders/talk/251784.html"], ["《故宫博物院院刊》 · 明代皇帝服饰上的华虫考释", "https://img.dpm.org.cn/Uploads/File/2023/03/21/u641912908beeb.pdf#page=6"]],
  },
  {
    id: "qing-platform-shoe", year: 1890, date: "1875—1908年，清光绪时期", region: "china", place: "中国 · 清宫",
    groups: ["court", "ceremony", "daily"], status: ["royal"], wearer: "晚清宫廷后妃服饰系统中的穿用者",
    evidence: "故宫博物院馆藏实物", title: "花盆底鞋怎样抬高足下轮廓",
    summary: "光绪时期的缎面夹鞋绣竹蝶纹，鞋下另装高底。宫中鞋底还有元宝底等形制。",
    detail: "故宫博物院藏雪灰色缎绣竹蝶纹嵌珠花盆底夹鞋。馆方将花盆底又称为马蹄底，说明后妃足服中有多种中部垫高或加底的形制。",
    observe: "从侧面比较鞋身与高底的位置，抬高的部分在足下。再观察缎面、刺绣与珠饰怎样构成可见的鞋面。",
    social: "同一时期，不同宫廷着装、族群习惯和身体规范塑造了不同的鞋。可以把它与缠足小鞋分别读材料、尺寸与结构，理解两种足服各适用于什么身体尺度。",
    context: "断代来自馆藏。它是一种晚清宫廷样式，具体穿用者与使用场合未在藏品页指明。",
    sources: [["故宫博物院 · 雪灰色缎绣竹蝶纹嵌珠花盆底夹鞋", "https://intl.dpm.org.cn/Textiles/32393.html"]],
  },
  {
    id: "yuhang-rural-cotton", year: 1958, date: "20世纪上半叶至1950年代末，地方回顾", region: "china", place: "中国 · 浙江余杭乡村",
    groups: ["daily", "labor"], status: ["ordinary", "affluent"], wearer: "余杭农村家庭，含经济条件有差异的穿用者",
    evidence: "地方民俗调查与历史回顾", title: "一家人的衣橱从土布到工厂内衣",
    summary: "地方资料记下春秋夹袄、夏天单衫和冬衣，还留下厂产棉毛衫裤进入农村的时间线。",
    detail: "余杭地方民俗资料记载，家庭手纺手织的棉土布常见黑、蓝色。部分村镇百姓春秋外穿夹袄夹裤，里层多用棉土布，有经济条件的家庭还会选羊皮或绒。1950年代末，毛线与厂产棉毛衫裤等开始从城镇进入农村。",
    observe: "留意叠穿的层次和衣料差异。同为夹袄夹裤，面布和夹里可用不同材料，厂产针织内衣又为贴身层提供了另一种选择。",
    social: "穿衣方式随着季节、家计和城乡商品交换改变。工厂成衣向乡村流动，家庭开始在手工织物和购买所得的衣衫之间重新搭配。",
    context: "变化来自余杭地区的后期民俗回顾，反映不同家庭和村镇经历的过程。时间以资料记录的变化节点排序。",
    sources: [["《余杭历史文化研究丛书·民间风俗》 · 日常服饰与衣料变化", "https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3095/site/attach/0/9bd8c3d2837f47c8d77661c1ad0c877.pdf#page=68"]],
  },
  {
    id: "tianmen-blue-resist", year: 1988, date: "20世纪80年代末以前的生产，地方回顾", region: "china", place: "中国 · 湖北天门",
    groups: ["daily", "labor", "community"], status: ["ordinary"], wearer: "使用蓝印花布围裙与日常用品的地方家庭",
    evidence: "地方工艺项目记录与馆方印染研究", title: "围裙上的蓝地白花怎样出现",
    summary: "天门工匠以当地棉布印出蓝白图案，花布可做围裙，也可做门帘、包袱布和被套。",
    detail: "天门地方项目记录把围裙列在手工蓝印花布的用途之中，并记载当地这类生产在20世纪80年代末一度停止。中国丝绸博物馆用南通实例展示同类型糊防染工艺，即用刻版把防染糊印到布面，让未覆盖部分染成蓝色。",
    observe: "看蓝、白区域的图案轮廓，再留意围裙需要系结和承受摩擦的位置。花布产品的用途会影响图案在布上的布局和裁法。",
    social: "蓝印花布在穿戴、包裹与家居中复用，印染工坊与家庭生活紧密相接。市场和机器布供应的变化影响手工花布怎样生产、销售和使用。",
    context: "围裙来自天门地方项目记述，防染步骤以中国丝绸博物馆的南通案例说明。两地配方和操作细节仍须各自核实。",
    sources: [["天门市人民政府 · 天门蓝印花布的用途与生产回顾", "https://www.tianmen.gov.cn/zjtm/rwls/whyc/201606/t20160616_1931634.shtml"], ["中国丝绸博物馆 · 南通灰缬蓝印工艺", "https://www.chinasilkmuseum.com/yg/info_13.aspx?itemid=27615"]],
  },
  {
    id: "dong-homespun-gift", year: 1989, date: "20世纪80年代以后，民族志回顾", region: "china", place: "中国 · 侗族社区",
    groups: ["daily", "community", "ceremony"], status: ["ordinary"], wearer: "使用侗布及机织细布的家庭",
    evidence: "民族志与地方习俗整理", title: "手织侗布怎样从常用衣料成为礼物",
    summary: "布料来源发生改变时，手织侗布仍以馈赠亲友等方式进入社区生活。",
    detail: "国家民委发布的习俗资料记载，许多侗族家庭曾自纺、自织、自染衣料，20世纪80年代以后机织细布进入日常，而手织侗布在亲友往来中仍常用作礼物。各地的衣式和节庆穿用方法有差别。",
    observe: "区分服装的剪裁与布的来历。观察自家织造和购入机织布各用于什么场合，同一个家庭也能同时使用两种布。",
    social: "商品布让家庭购买日常衣料更方便，手织布也因为需要时间和技艺而成为表达关系的物品。衣料的社会用途会随制造方式而改变。",
    context: "资料概括的是一个长期趋势，各个村寨转用机织布的时间、程度和馈赠习俗需要单独查证。",
    sources: [["国家民族事务委员会 · 侗族风俗习惯", "https://www.neac.gov.cn/seac/ztzl/dz/fsxg.shtml"]],
  },
  {
    id: "heje-fishskin-coat", year: 2009, date: "2009年传承记录与现代馆藏", region: "china", place: "中国 · 黑龙江同江及周边河流",
    groups: ["community", "labor", "ceremony"], status: ["ordinary"], wearer: "赫哲族渔业家庭与传承人尤文凤",
    evidence: "中国丝绸博物馆馆藏及传承人访谈", title: "从河流资源到鱼皮衣",
    summary: "熟制过的鱼皮能够拼成长衣、帽和鞋，也可切成细线用来缝合。",
    detail: "中国丝绸博物馆所藏赫哲族鱼皮衣身长过膝，腰略收，裙摆外展。馆方介绍熟制、拼色与鱼皮线的使用。2009年公开记录中，赫哲族传承人尤文凤还展示了当时制作的一件鱼皮服及穿戴方式。",
    observe: "看鱼皮接缝和花纹怎样连成大片衣料，接着找领缘、袖头和下摆的装饰。",
    social: "鱼皮制衣依赖河流渔业、制皮技能和家庭传授。随着日常面料来源变化，服饰的展示、委托制作和教学又为手艺保留新的用途。",
    context: "现代馆藏及尤文凤展示服用于传承与展览。历史上不同河段和不同季节还使用兽皮或布，现代作品也各有做法。",
    sources: [silk("cs/info_164.aspx?itemid=28462", "赫哲族鱼皮服饰"), ["国家民族事务委员会 · 赫哲族服饰的地域差异", "https://www.neac.gov.cn/seac/ztzl/hzz/fsxg.shtml"], ["中国非遗数字博物馆 · 尤文凤的制衣记录", "https://www.ihchina.cn/character_detail/8821.html"]],
  },
  {
    id: "orochon-hide-coat", year: 2021, date: "2021年馆藏解读与传统服饰记录", region: "china", place: "中国 · 大小兴安岭鄂伦春族社区",
    groups: ["community", "labor", "daily"], status: ["ordinary"], wearer: "鄂伦春族传统服饰的男女穿用者、猎装与皮衣制作者",
    evidence: "民族服饰博物馆馆藏与非物质文化遗产记录", title: "开衩皮袍和半高皮靴适应林地生活",
    summary: "传统鄂伦春皮袍在长度、开衩和镶边上因活动与人群而异，也与布制夏衣并用。",
    detail: "资料记载，部分男式皮袍为了骑乘在衣摆开衩，猎装也有短袍。裤套、半高靴和皮手套覆盖身体较易受冷的部位。女式皮袍的开衩和装饰配置与男式不同，布料传入后夏季还使用布长衫。",
    observe: "看外衣下摆是否为跨步、骑马留出活动量，辨别靴筒和鞋底。再比较不同人群对领口、袖口和衣边的装饰安排。",
    social: "兴安岭的季节、劳动和本地材料共同影响装束。随着生产生活改变，传统皮衣也进入博物馆、公共活动和传承教学。",
    context: "条目时间取馆藏解读发表年份。资料回顾了历史衣着，现代展品和公开活动中的穿戴代表具体记录时点。",
    sources: [["北京服装学院民族服饰博物馆 · 鄂伦春族狍皮服饰", "https://www.bift.edu.cn/xwgg/bfxw/92235.htm"], ["国家民族事务委员会 · 鄂伦春族传统服饰", "https://www.neac.gov.cn/seac/ztzl/elcz/fsxg.shtml"], ["中国非遗数字博物馆 · 鄂伦春族狍皮制作技艺", "https://www.ihchina.cn/project_details/14507/"]],
  },
  {
    id: "ming-civil-badge", year: 1550, date: "16世纪", region: "china", place: "中国 · 明代",
    groups: ["court", "ceremony"], status: ["official"], wearer: "明代文官",
    evidence: "馆藏缂丝服章与人物画像", title: "从衣上的双鸟辨认文官服章",
    summary: "明代文官常以禽鸟标示官品。馆藏一件原为方形的缂丝双孔雀纹补，按当时制度对应三品文官。",
    detail: "缂丝使用丝线与金属线织造。这件原为方形的补子后来被裁成圆形。馆方还用同时期人物画像说明，画像上的双鹤对应另一类文官品级，穿衣人的真实身份仍须结合其他档案。",
    observe: "先看官服前方的方形纹章所在位置，再区分禽鸟与武官服章上的走兽。要判断品级，需核对具体鸟种和年代。",
    social: "在有服章制度的场合，衣物能向在场者公开官员的身份。工匠的生产技法让这些标志可见，也使官服成为需要技术和材料投入的衣物。",
    context: "缂丝补子与人物像各是单件证据。复原图只示意方形禽鸟纹章的穿用位置，图中服色、禽鸟细纹、帽式搭配与人物身份为示意。",
    sources: [met(44079, "双孔雀纹补"), met(48939, "带双鹤补子的明代人物像")],
  },
];

;
const worldEntries = [
  {
    id: "otzi-clothes", year: -3300, date: "约公元前3300—前3100年", region: "europe", place: "阿尔卑斯山 · 奥茨塔尔",
    groups: ["daily", "unknown"], status: ["unknown"], wearer: "冰人奥茨，社会身份未详", evidence: "冰川遗存与复原实验",
    title: "皮袍、绑腿与填草的鞋", summary: "不同兽皮和植物材料组合成多层穿戴，帮助身体应对山地的低温与潮湿。",
    detail: "南蒂罗尔考古博物馆根据遗存与复原实验，说明其外衣用不同深浅的皮条缝成，以兽筋连接。鞋内有树皮纤维网，能固定作为保温填料的干草，外部再覆兽皮。",
    observe: "注意不同材料分别出现在哪里。皮革做外层，植物纤维既能成网，也能作为保温填料。",
    social: "这套衣着呈现了获取、加工和修补材料的能力，也说明在织物之外，兽皮仍可组成完整的着装系统。塔尔汗的亚麻衣代表大致同时期的另一条材料路线。",
    context: "此人的确切身份及整套服装是否为平日常服，馆方均保留疑问。",
    sources: [["南蒂罗尔考古博物馆 · 奥茨的衣着", "https://www.iceman.it/en/oetzi/clothing"], ["南蒂罗尔考古博物馆 · 鞋与皮袍的复原", "https://www.iceman.it/en/news/new-reconstruction-of-the-iceman-s-shoes-and-coat_440"]],
  },
  {
    id: "pharaoh-hatshepsut", year: -1473, date: "约公元前1473—前1458年", region: "africa", place: "埃及 · 底比斯戴尔拜赫里",
    groups: ["court", "ceremony"], status: ["royal"], wearer: "法老哈特谢普苏特", evidence: "神庙雕像与王号铭文",
    title: "女法老的头巾、长裙与王号", summary: "贴身长裙、宽领项饰与头巾构成女性统治者形象，铭文和王座使她的权力可被辨认。",
    detail: "哈特谢普苏特在这尊坐像里穿贴身长裙，戴 khat 头巾、宽领项饰、腕镯和踝镯。馆方指出，她在其他神庙雕像上也可以穿传统男性法老的腰裙、头巾和假胡须。",
    observe: "比对头巾、贴身长裙与腰裙三角前片。查看脚下象征敌人的九弓，以及王座边用阴性语尾写成的王号。",
    social: "同一统治者可以借不同形象表达性别和王权。与底比斯墓室中的田野场景并置，可看到雕像与壁画分别怎样塑造王室礼仪和劳作形象。",
    context: "神庙雕像服务于礼仪和政治表达。宫中日常穿着还需借助衣物、记载和其他图像考察。",
    image: photo("pharaoh-hatshepsut", "哈特谢普苏特坐像的头巾、长裙及宽领项饰"),
    sources: [met(547761, "戴 khat 头巾的哈特谢普苏特"), met(544446, "着男性法老服饰的哈特谢普苏特")],
  },
  {
    id: "roman-toga", year: 25, date: "公元1世纪", region: "europe", place: "古罗马",
    groups: ["court", "ceremony"], status: ["unknown"], wearer: "处理公共事务的罗马男性公民", evidence: "大理石雕像与制度史",
    title: "圆边羊毛布披成广场上的托加", summary: "长幅圆边羊毛布披在短袍之外，在罗马广场成为男性公民的可见标记。",
    detail: "雕像表现办理公事时所穿的托加，足旁存放卷轴的圆筒指向公共事务。馆方指出，托加一度逐渐少穿，奥古斯都又使它成为公民出入广场时必须穿的服装。",
    observe: "先辨内层有袖短袍和外层垂坠的羊毛披布，再看卷轴筒。雕像的用途也会影响服装选择。",
    social: "罗马公民身份可以靠公开场合的着装来表达。公民资格与财富或官职属于不同维度，此像没有留下可确认的财产或任官信息。",
    context: "雕像反映理想化的公共服装。头与臂原来另雕组装，具体身份不明。",
    image: photo("roman-toga", "古罗马身披托加的男性雕像和足边卷轴筒"),
    sources: [met(247105, "穿托加的男子")],
  },
  {
    id: "kharga-tunic", year: 510, date: "4—7世纪", region: "africa", place: "拜占庭埃及 · 哈里杰绿洲",
    groups: ["daily"], status: ["unknown"], wearer: "普通形制短袍的穿着者，身份未详", evidence: "亚麻织衣实物",
    title: "没有外加华丽纹饰的亚麻短袍", summary: "素色亚麻衣利用按形织成的方式形成袍身和袖，保存了普通短袍的基本构造。",
    detail: "藏品是一件罗马式短袍，采用本色亚麻平纹组织。拜占庭各阶层均穿过类似的 T 形基本衣型，衣物可用亚麻或羊毛制成，长度、袖子和装饰则可以变化。",
    observe: "看平展后袖与袍身组成的形状，以及同色织带。跟宫廷镶嵌画对照，可以辨认基本衣型之外加上的披衣、边饰和首饰。",
    social: "T 形衣型可以为不同阶层共享。身份差异常由面料、织造复杂度、装饰和使用场合体现。",
    context: "年代横跨两个分期，代表年份置于拜占庭时期。藏品主人和当时衣物的交易价格未详。",
    image: photo("kharga-tunic", "哈里杰绿洲出土的本色亚麻短袍"),
    sources: [met(475116, "拜占庭埃及亚麻短袍"), ["大都会艺术博物馆 · 拜占庭时尚", "https://www.metmuseum.org/exhibitions/listings/2012/byzantium-and-islam/blog/topical-essays/posts/fashion"]],
  },
  {
    id: "justinian-mosaic", year: 547, date: "约547年", region: "europe", place: "拜占庭帝国 · 拉文纳",
    groups: ["court", "ceremony"], status: ["royal", "official"], wearer: "查士丁尼一世及其官员、教士和卫队", evidence: "圣维塔莱教堂马赛克",
    title: "皇帝、教士和卫队各有礼服", summary: "皇帝的紫色披衣与宝石冠在队列中居中，周围官员和教士的衣饰不尽相同。",
    detail: "圣维塔莱教堂的镶嵌画把皇帝及其随从置于同一画面。查士丁尼的紫色披衣、冠冕和披衣正面的织绣饰片，在左右不同人物中突出君主身份。",
    observe: "从中心向两侧看。注意披衣色块、饰片和首饰，再对照各人物手持物，区分宗教职务与宫廷角色。",
    social: "衣料、颜色与位置协同塑造政治等级。宫廷图像呈现的是朝廷希望人们看见的秩序，远离皇帝的身份也有多种区分。",
    context: "马赛克是公共宗教空间中的仪式形象。对于具体丝织技法，馆方采用推断口径。",
    image: photo("justinian-mosaic", "圣维塔莱教堂镶嵌画中紫衣的查士丁尼与随从", "摄影 Carole Raddato · CC BY-SA 2.0 · 缩放并转为 WebP"),
    sources: [
      ["大都会艺术博物馆 · 圣维塔莱镶嵌画中的衣着", "https://www.metmuseum.org/exhibitions/listings/2012/byzantium-and-islam/blog/topical-essays/posts/san-vitale"],
      ["维基共享资源 · 摄影来源", "https://commons.wikimedia.org/wiki/File:The_mosaic_of_Emperor_Justinian_and_his_retinue.jpg"],
      ["知识共享 · CC BY-SA 2.0 许可", "https://creativecommons.org/licenses/by-sa/2.0/"],
    ],
  },
  {
    id: "caucasus-kaftan", year: 700, date: "约7—9世纪", region: "west-asia", place: "高加索 · 阿兰文化",
    groups: ["daily", "community", "unknown"], status: ["unknown"], wearer: "可能用于骑乘的长袍，主人未详", evidence: "亚麻、丝与毛皮残衣",
    title: "骑乘长袍的下摆开衩与丝边", summary: "背后双开衩让长袍更适合骑乘，袍边拼接带圆环和花纹的丝料。",
    detail: "袍身为平纹亚麻，裁成数片再拼合。边缘有狭长丝织饰条，内侧有毛皮残留。馆方研究指出，圆环内的植物和动物纹样在伊朗及中亚丝织品中较为常见。",
    observe: "顺着前襟和后部两道开衩看饰边如何连接。贵重的花纹织物集中在外露边缘，和主体亚麻形成对照。",
    social: "服装可以把不同来源的材料组合起来。骑乘功能与装饰消费共存，沿线流通的织物能改变一家作坊或一个人的穿衣选择。",
    context: "只凭精细衣料无法确认穿着者阶层，地理分类以馆方所列高加索地区为准。",
    image: photo("caucasus-kaftan", "阿兰长袍可见亚麻袍身、深色丝边与宽下摆"),
    sources: [met(327518, "阿兰骑乘长袍"), ["大都会艺术博物馆学刊 · 冠服结构与来源研究", "https://resources.metmuseum.org/resources/metpublications/pdf/Mans_Caftan_Leggings_from_Caucasus_8_to_10_C_Genealogy_The_Metropolitan_Museum_Journal_v_36_2001.pdf"]],
  },
  {
    id: "dutch-milkmaid", year: 1660, date: "约1660年", region: "europe", place: "荷兰 · 代尔夫特画派",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "室内料理食物的女佣", evidence: "维米尔风俗画",
    title: "厨房女佣戴头巾、系围裙劳动", summary: "白头巾收住头发，蓝围裙系在裙外，卷起衣袖露出倒奶的前臂。",
    detail: "《倒牛奶的女佣》把一项日常劳动放在画面中央。人物低头倒奶，餐具、面包和服装搭配的关系比单独观察上衣更容易辨认。",
    observe: "观察白头巾、黄上衣、露出的前臂和裙外蓝围裙。用同一画家的《持天平的女人》比较，两幅作品对头部覆盖物和袖口使用了不同的造型线索。",
    social: "围裙和收束衣袖便于操作，也在风俗画里帮助观者辨识家庭佣工。代尔夫特富裕室内同样依赖劳作，画作却能分别把劳动与体面的家庭形象放在中心。",
    context: "画中呈现特定室内劳动场景。女佣的工资、织物成本和着装规定各需其他材料核对。",
    image: photo("dutch-milkmaid", "维米尔画中戴白头巾、围蓝围裙的女佣", "荷兰国立博物馆 · 公共领域"),
    sources: [["荷兰国立博物馆 ·《倒牛奶的女佣》", "https://id.rijksmuseum.nl/200108369"], ["维基共享资源 · 画作图像", "https://commons.wikimedia.org/wiki/File:Johannes_Vermeer_-_Het_melkmeisje_-_Google_Art_Project.jpg"]],
  },
  {
    id: "dutch-balance", year: 1664, date: "约1664年", region: "europe", place: "荷兰 · 代尔夫特画派",
    groups: ["daily", "fashion"], status: ["affluent"], wearer: "风俗画中的富裕室内女性", evidence: "维米尔风俗画",
    title: "丝绒、毛边与富裕家庭的室内形象", summary: "女子穿蓝丝绒、白毛边的上衣，桌上放着珠宝，让人看到同画家笔下不同的女性衣着。",
    detail: "维米尔描绘一名持天平站在桌旁的女子。美国国家美术馆说明其上衣为蓝色丝绒并带白色毛边，桌面上有珠宝和珍珠。画面也与后墙题材形成道德寓意。",
    observe: "同样有头部覆盖，围裙却换成丝绒、毛边与丰厚裙褶。注意此处的身份判断来自衣料、珠宝和室内陈设的共同线索。",
    social: "城镇财富可以借昂贵面料及室内物品变得可见。与厨房女佣并读时，衣料和活动场景共同提供了各自身份的线索。",
    context: "这是艺术作品，人物姓名和真实财产不明，归类描述的是画面呈现的社会环境。",
    image: photo("dutch-balance", "维米尔《持天平的女人》中的蓝色丝绒与白毛边上衣", "美国国家美术馆 · 公共领域"),
    sources: [["美国国家美术馆 ·《持天平的女人》", "https://www.nga.gov/artworks/1236-woman-holding-balance"], ["美国国家美术馆 · 画作与场景研究", "https://www.nga.gov/research/publications/online-editions/dutch-paintings-seventeenth-century-woman-holding-balance-c"]],
  },
  {
    id: "ottoman-kaftan", year: 1675, date: "17世纪下半叶—18世纪初", region: "west-asia", place: "奥斯曼帝国 · 今土耳其",
    groups: ["court", "ceremony"], status: ["official"], wearer: "此类袍服可能赠予廷臣及显贵", evidence: "残存宫廷丝袍与馆方研究",
    title: "奥斯曼廷臣可能获赠的金纹长袍", summary: "大块金色棕榈叶、锯齿边长叶与康乃馨铺满袍背，贵重织料也用于赠礼。",
    detail: "残存长袍的背片几乎用尽当时织机的有效幅宽。金属缠线和丝底织出大花纹。馆方将这一类长袍放在奥斯曼宫廷赠予廷臣和显贵的传统中理解。",
    observe: "看背片的大型纹样怎样沿宽布展开，识别曲线长叶和小花。衣服用于何种身份，还要结合赠袍的档案与馆方研究。",
    social: "宫廷赠衣把织造技术、礼物流通与等级关系连在一起。工坊产出的服装具有经济价值，也成为统治机构建立和展示人际关系的物件。",
    context: "馆藏没有确认原穿着者，也未证明该袍实际经过赐赠。",
    image: photo("ottoman-kaftan", "奥斯曼金属线丝袍残片上的金色叶纹"),
    sources: [met(454043, "奥斯曼金纹长袍"), ["大都会艺术博物馆 · 奥斯曼丝绸", "https://www.metmuseum.org/ja/essays/silks-from-ottoman-turkey"]],
  },
  {
    id: "edo-merchant-kosode", year: 1680, date: "17世纪末", region: "east-asia", place: "日本 · 江户时代",
    groups: ["daily", "fashion"], status: ["affluent"], wearer: "富裕町人兴起时的女性时尚", evidence: "丝质小袖与馆方研究",
    title: "江户富裕町人兴起时的大樱花小袖", summary: "硕大的樱花与折线篱笆构成不对称图案，多种工艺合在一件上。",
    detail: "馆方认为这件小袖反映元禄前后的审美，与当时富裕商人阶层的兴起有关。纹样使用扎染、其他防染和刺绣，金属线与丝缎使表面产生不同光泽。",
    observe: "先找背面的巨大樱花，再沿折线篱笆观察纹样如何跨越衣身，比较染色的边缘与绣线的立体感。",
    social: "财富可以买到复杂的织染工艺，并能推动城市流行。富商与武家可以分享部分文学或植物纹样，穿戴材料仍受财力、身份许可和私人趣味影响。",
    context: "馆方指出此袍体现富裕商人兴起时期的趣味，单件原主人并未确证。",
    image: photo("edo-merchant-kosode", "江户小袖上大片樱花和几何枝篱纹"),
    sources: [met(53610, "樱花与桧篱纹小袖"), ["大都会艺术博物馆 · 馆藏精品中的元禄小袖", "https://resources.metmuseum.org/resources/metpublications/pdf/Masterpieces_of_the_Metropolitan_Museum_of_Art_2006.pdf#page=198"]],
  },
  {
    id: "coromandel-petticoat", year: 1755, date: "18世纪第三季度", region: "south-asia", place: "印度科罗曼德尔海岸 · 荷兰市场",
    groups: ["daily", "fashion"], status: ["unknown"], wearer: "荷兰市场的女装消费者，个人身份未详", evidence: "出口棉布裙片",
    title: "印度印花棉布进入荷兰女装", summary: "为出口市场准备的裙片，把印度染匠的防染技术与欧洲衣柜连在一起。",
    detail: "馆方记录这块棉布由印度科罗曼德尔海岸生产，使用防染剂和媒染剂绘出染色区域，并面向荷兰市场。不同颜色可以通过分别控制染料附着来获得。",
    observe: "看腰部和裙摆处纹样的密度与方向。织物上的图案布局可以适应成衣形状。",
    social: "棉布常用于亚洲贸易中的易货，也成为荷兰消费者的商品。馆方指出，这些色彩鲜艳而耐久的棉布相对价廉，显示海运商品如何改变穿衣材料的选择。",
    context: "裙片的使用地点与目标市场可以追踪，原穿着者、社会地位及最终穿着场景未详。",
    image: photo("coromandel-petticoat", "出口荷兰的印度科罗曼德尔印花棉布裙片"),
    sources: [met(229993, "荷兰市场的印花棉布裙片"), ["大都会艺术博物馆 · 全球纺织贸易展", "https://www.metmuseum.org/exhibitions/listings/2013/interwoven-globe"]],
  },
  {
    id: "french-kitchen-maid", year: 1738, date: "1738年", region: "europe", place: "法国",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "厨房女佣", evidence: "夏尔丹风俗画",
    title: "包头帽、围巾与红裙走进厨房", summary: "夏尔丹描绘正在处理菜蔬的女佣，短外衣、头巾和长裙与她的动作同时出现。",
    detail: "画中年轻女性坐在木椅上用刀处理食材，红色长裙上显出褶皱。美国国家美术馆视觉说明辨认出外衣、白色包头帽和颈巾。",
    observe: "沿视线看头巾与颈巾，再看弯臂和裙面。与稍后的法式礼服对比，厨房工作与社交礼服凸显的身体部位和活动需求不同。",
    social: "厨房工作者也能身穿显眼的红裙。判断服装的社会地位，需要结合面料、剪裁和场景。",
    context: "颜料表现并非所画织物的成分检测。画中也没有可确认的个人穿衣账目。",
    image: photo("french-kitchen-maid", "夏尔丹画中穿红裙、戴白色包头帽的厨房女佣", "美国国家美术馆 · 公共领域"),
    sources: [["美国国家美术馆 ·《厨房女佣》", "https://www.nga.gov/artworks/41650-kitchen-maid"]],
  },
  {
    id: "edo-samurai-kosode", year: 1750, date: "18世纪下半叶", region: "east-asia", place: "日本 · 江户时代",
    groups: ["court", "ceremony", "fashion"], status: ["affluent"], wearer: "适合统治阶层武家女性的装束", evidence: "丝质小袖与服饰制度研究",
    title: "武家女性的小袖绣入橘树与吉语", summary: "模版染色、丝线和金线把橘树与吉语组合在衣面，材料的使用也受身份约束。",
    detail: "大都会艺术博物馆将此小袖视为适合统治阶层武家女性的服装。橘树枝条从衣摆伸至衣袖，吉语暗示幸福与长寿。庶民也可穿类似图案，当时对部分丝和金的使用有限制。",
    observe: "看橘树如何连过裁片，以及细金线怎样突出局部。对读富裕町人趣味的小袖，分辨流行纹样与财富、制度允许的材料。",
    social: "武家和富裕町人之间存在时尚交流，服饰规制仍可划出等级界线。文学典故与婚嫁吉兆沿着织染、阅读和礼仪流传。",
    context: "成衣年代与推测用途来自馆方研究，具体拥有者和使用场合留待查证。",
    image: photo("edo-samurai-kosode", "武家女性小袖上的橘树、金线与吉语"),
    sources: [met(65008, "橘树与吉语纹小袖"), ["大都会艺术博物馆 · 小袖的穿用研究", "https://resources.metmuseum.org/resources/metpublications/pdf/Recent_Acquisitions_A_Selection_2002_2003_The_Metropolitan_Museum_of_Art_Bulletin_v_61_no_2_Fall_2003.pdf#page=64"]],
  },
  {
    id: "victoria-wedding", year: 1840, date: "1840年", region: "europe", place: "英国 · 伦敦",
    groups: ["court", "ceremony", "fashion"], status: ["royal"], wearer: "英国女王维多利亚", evidence: "王室婚服、图像与博物馆研究",
    title: "维多利亚婚纱上的英国丝缎和蕾丝", summary: "女王选用白色丝缎和霍尼顿蕾丝，王室婚礼也成了本国制造工艺的展示场合。",
    detail: "维多利亚在婚礼中穿白色丝绸礼服，以手工蕾丝配饰，冠饰采用橙花。维多利亚与阿尔伯特博物馆把这些细节放在婚服时尚、报刊图像传播与英国蕾丝工艺中理解。",
    observe: "同时看裙形、蕾丝边缘和花饰。高品质布料及手工装饰，在同年代的不同家庭需要不同成本。",
    social: "王室着装能为本地制造争取关注，也能经出版物影响仿效。白色婚服先于这场婚礼出现，其传播还与家庭预算、礼仪和市场有关。",
    context: "1840年对应这场王室婚礼。婚服色彩与材质的普及有地域和阶层差异。",
    sources: [["维多利亚与阿尔伯特博物馆 · 维多利亚女王的白婚纱", "https://www.vam.ac.uk/blog/here-come-brides/queen-victoria-and-the-white-wedding-dress"], ["维多利亚与阿尔伯特博物馆 · 王室服饰与英国工艺", "https://www.vam.ac.uk/articles/the-victoria-connection"]],
  },
  {
    id: "maori-kaitaka", year: 1850, date: "19世纪中叶", region: "oceania", place: "新西兰 / 奥特亚罗瓦 · 毛利织造",
    groups: ["community", "ceremony"], status: ["affluent"], wearer: "高地位毛利男性与女酋长所穿的披肩类型", evidence: "披肩实物与织造知识",
    title: "高地位毛利人的细纤维披肩", summary: "本地新西兰麻中取出的细韧纤维织成柔亮披肩，几何纹把边缘与大面积素底区分开。",
    detail: "织工通过精细处理获得称为 muka 的纤维，再用成对缠织技法使大型衣面显得柔顺平整。此类披肩具有较高地位，边缘图案和主体质感都需精细工艺。",
    observe: "素面可以同样耗时。先辨织面纤维光泽，再看 tāniko 织边如何形成几何纹。",
    social: "服装地位来自原料选择、知识传承和制作劳动。毛利披肩包含不同用途，传统雨披用悬垂的植物材料导雨，可与此种高地位披肩对读。",
    context: "这是保存良好的高地位披肩，实际穿着者未详。其他披肩形制还需按用途和材料分别研究。",
    image: photo("maori-kaitaka", "毛利披肩的浅色素面及深色几何纹边缘"),
    sources: [met(839896, "毛利 Kaitaka Aronui 披肩"), ["新西兰国家博物馆 · 毛利雨披", "https://blog.tepapa.govt.nz/2012/06/21/korero-kakahu-rain-capes/"]],
  },
  {
    id: "palestinian-thob", year: 1860, date: "约1860—1870年代", region: "west-asia", place: "巴勒斯坦",
    groups: ["community", "ceremony", "daily"], status: ["unknown"], wearer: "巴勒斯坦刺绣长衣的女性使用者", evidence: "刺绣长衣与馆方口述研究",
    title: "在长衣上绣出地方记忆", summary: "亚麻长衣上的丝线和玻璃珠装饰，可以与地方纹样、家中传授和穿用场合一起读。",
    detail: "这件 thob 使用亚麻底布、丝线和玻璃珠。大都会艺术博物馆的刺绣专题进一步讨论巴勒斯坦各地的构图布局、实践者及刺绣随迁徙延续的方式。",
    observe: "从胸前绣片看色线与底布的构图关系，再留意袖和裙身的装饰是否相同。",
    social: "衣饰上的纹样能够保留家庭学习和地方记忆，也会随交易、迁徙和穿用者的选择而变化。",
    context: "馆藏着衣者姓名和经济地位未详。理解纹样还要参考制作地点与穿用者的口述。",
    sources: [met(86247, "巴勒斯坦 Thob 长衣"), ["大都会艺术博物馆 · 巴勒斯坦刺绣专题", "https://www.metmuseum.org/pt/perspectives/tatreez-in-time"]],
  },
  {
    id: "joseon-official-badge", year: 1871, date: "19世纪晚期 · 1871年纹样规范", region: "east-asia", place: "朝鲜王朝",
    groups: ["court", "ceremony"], status: ["official"], wearer: "朝鲜王朝文官", evidence: "官服胸背饰与制度记录",
    title: "文官服上的鹤纹胸背", summary: "胸背章把鸟兽图案放在官服前后，1871年规范以鹤标示文官、以虎标示武官。",
    detail: "朝鲜王朝在15世纪中期采用官员品阶标记，最初适用部分官员，后来扩展。大都会艺术博物馆陈列的晚期实例中，有单鹤、双鹤与草木的不同组合。",
    observe: "先辨鹤的数量和周围云、山、海波，再查当时的制度。可和明代缂丝狮纹补子比较图案与官职如何对应。",
    social: "穿戴规范让官僚等级在典礼中可见，图案也保有长寿与吉祥等寓意。不同王朝及年代的服章规则有变动。",
    context: "1871年是馆方提到的规范年份，单件实物定于19世纪晚期。",
    sources: [met(50674, "朝鲜王朝文官鹤纹胸背")],
  },
  {
    id: "riveted-work-trousers", year: 1875, date: "1875—1896年 · 专利授予于1873年", region: "americas", place: "美国 · 旧金山",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "矿工、牧工等劳动消费者", evidence: "工装实物与专利史",
    title: "把铆钉钉在裤子容易破的地方", summary: "厚棉布和铜铆钉保护口袋等受力点，最早成衣也有棕色款。",
    detail: "史密森尼所藏这一款裤子由棕色厚棉帆布制成，带纽扣门襟、铜铆钉和腰部标签。1860至70年代的工作裤容易在受力点开裂，裁缝雅各布·戴维斯在相关位置应用铆钉，与利维·斯特劳斯共同取得专利。",
    observe: "先看口袋角的金属件，再看棕色平纹布。熟悉的口袋加固方式比常见的靛蓝色更能解释这个工装案例。",
    social: "工装把劳动者提出的耐用需求变成可复制的商品结构。后来牛仔服进入跨职业与年龄的日常衣橱，同一种结构可以获得新的文化身份。",
    context: "款式店售，有矿工和牧工等目标使用者，馆藏本件个人穿用史未详。",
    sources: [["史密森尼美国国家历史博物馆 · 铆钉工装裤", "https://www.si.edu/collections/snapshot/levi-strauss-jeans"], ["史密森尼美国国家历史博物馆 · 棕色棉帆布工装裤档案", "https://www.americanhistory.si.edu/pt/collections/object/nmah_371609"]],
  },
  {
    id: "nyc-shirtwaist-strike", year: 1909, date: "1909年", region: "americas", place: "美国 · 纽约",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "参与罢工的上衣制衣女工", evidence: "新闻照片与工会档案",
    title: "时装的制作者出现在街头", summary: "1909年的罢工照片让制作女式衬衫上衣的工人走到镜头中央。",
    detail: "美国国会图书馆留存一张题为纽约衬衫上衣女工罢工的照片。当时价格较易负担的成衣背后，有裁剪、缝纫、整烫等分工。相关工会记录可继续查读工人组织劳动条件诉求的历史。",
    observe: "留意合影中帽子、领口和室外外衣的差异。观察衣服作为街头装束的用途，与做衣车间内的工作衣相区分。",
    social: "穿衣史也包括谁生产成衣、谁决定工价和工时。工人既可能是流行服饰的生产者，也是城市日常时装的穿着者。",
    context: "照片标题来自旧题签，馆方未独立核实所有人物。衣服对应拍照时场景。",
    image: photo("nyc-shirtwaist-strike", "1909年纽约成衣业女工罢工合影", "美国国会图书馆 Bain 摄影档案 · 无已知出版限制"),
    sources: [["美国国会图书馆 · 衬衫上衣女工合影", "https://www.loc.gov/item/2007682973/"], ["美国国会图书馆 · 国际女装工人工会历史", "https://guides.loc.gov/this-month-in-business-history/june/international-ladies-garment-workers-union"]],
  },
  {
    id: "british-clothing-ration", year: 1941, date: "1941—1949年 · 英国衣物配给", region: "europe", place: "英国",
    groups: ["daily", "labor", "fashion"], status: ["ordinary"], wearer: "战时平民消费者与修补旧衣的家庭", evidence: "配给制度、存世服装和宣传档案",
    title: "配给券、标准成衣与旧衣修补", summary: "英国平民购买服装需要配给券，成衣标准与修补宣传共同改变了衣柜。",
    detail: "英国在1941年开始服装配给。Utility Clothing 计划以受控质量布料和成衣标准协调生产、成本与平民消费。1942年的修补宣传鼓励家中改衣、补衣、重用已有织料。",
    observe: "看政策允许的成衣细部，配给券、Utility 品牌标识与修补记录能够和衣身放在一起辨认。",
    social: "工业能力转入战时生产时，普通人的购买需要同时考虑价格和额度。衣物维持与修补中的家庭劳动，也成为资源分配的一部分。",
    context: "英国配给延续至战后，具体规定因年代和服装类别而异。",
    image: photo("british-clothing-ration", "1943年英国宣传照中坐在屋顶墙上的模特身穿波点实用连衣裙", "英国新闻部摄影 · 帝国战争博物馆 D14784 · 1943年"),
    sources: [["帝国战争博物馆 · 战时配给与服装展", "https://www.iwm.org.uk/sites/default/files/press-release/Fashion%20on%20the%20Ration%20release%20FINAL.pdf"], ["帝国战争博物馆 · 二战展厅释文", "https://www.iwm.org.uk/sites/default/files/files/2023-10/second_world_war_galleries_large_print.pdf"], ["图像出处与授权信息", "https://commons.wikimedia.org/wiki/File:How_a_British_Woman_Dresses_in_Wartime-_Utility_Clothing_in_Britain,_1943_D14784.jpg"]],
  },
  {
    id: "dior-bar-suit", year: 1947, date: "1947年春夏", region: "europe", place: "法国 · 巴黎",
    groups: ["fashion"], status: ["affluent"], wearer: "高定时装客户", evidence: "高定套装实物与馆方研究",
    title: "战后巴黎把裙量重新做大", summary: "迪奥 Bar 套装用收腰上衣、突出的胯部线条和大摆裙构成鲜明轮廓。",
    detail: "1947年巴黎系列中的 Bar 套装搭配紧收上衣和宽摆长裙。馆方将它放在设计师战后首个系列形成的视觉变化中理解。上身浅色、下身深色，尤其显出腰臀处的转换。",
    observe: "比较肩线、腰线和裙摆宽度。裙装各部位如何分配布料，可以从轮廓和褶量看出来。",
    social: "巴黎高级定制展示的战后消费想象，与英国当时仍在实行的衣物配给形成反差。同一时期，不同市场和消费能力可以产生相反的服装轮廓。",
    context: "这是特定成衣高定作品，时装传播与当地普通人实际更换衣橱有各自过程。",
    sources: [met(81460, "迪奥 Bar 套装"), ["维多利亚与阿尔伯特博物馆 · Bar 套装的裁剪与结构", "https://www.vam.ac.uk/articles/fashion-unpicked-bar-suit-dior"]],
  },
  {
    id: "kansas-feedsack-dress", year: 1959, date: "1959年", region: "americas", place: "美国 · 堪萨斯州考德威尔",
    groups: ["daily", "labor"], status: ["ordinary"], wearer: "农家自制衣物的女性及家人", evidence: "成衣实物与明确制作者",
    title: "把饲料袋改成农家连衣裙", summary: "堪萨斯的多萝西·奥弗罗尔把印花饲料袋改作连衣裙，让家庭用品进入衣柜。",
    detail: "史密森尼藏品档案记录了缝制者姓名、制作地点和1959年的制作年份，用料包括印花平纹棉布。博物馆指出，不少农家女性同样将饲料袋、面粉袋改为衣物、窗帘或被面。",
    observe: "注意衣服上印花的重复，以及旧材料如何经过裁剪组成衣片。实用品的花纹可以促使人选择特定袋布留用。",
    social: "家庭缝纫能降低开支，也赋予农家女性调整款式与花色的自主空间。这个例子晚于经济大萧条，显示一项家庭节用习惯的持续。",
    context: "这件衣服为1959年的棉布袋缝纫比赛制作，后来由制作者捐入馆藏。家庭的材料选择还有地区差异。",
    image: photo("kansas-feedsack-dress", "1959年由印花饲料袋改制的连衣裙", "Jaclyn Nash 摄 · 史密森尼美国国家历史博物馆 · CC0"),
    sources: [["史密森尼美国国家历史博物馆 · 饲料袋连衣裙", "https://www.si.edu/object/feedsack-dress%3Anmah_1105750"], ["图像出处与授权信息", "https://commons.wikimedia.org/wiki/File:Feedsack_dress_by_Mrs._Dorothy_Overall_(NMAH-JN2020-00082-000001).jpg"]],
  },
  {
    id: "indonesian-batik", year: 2009, date: "2009年 · 非遗名录记录", region: "southeast-asia", place: "印度尼西亚",
    groups: ["daily", "ceremony", "community", "labor"], status: ["ordinary"], wearer: "各地蜡染制作者及日用与礼仪穿戴者", evidence: "活态非遗记录",
    title: "蜡染从婴儿背带进入日常与礼仪", summary: "棉或丝上的蜡染能走进日常穿衣，也能随出生、婚礼和死亡等场合改变图案与用法。",
    detail: "联合国教科文组织记录了在蜡染布上绘蜡遮盖、多次染色、再去蜡的实践。部分纹样伴随重大人生仪式，也有日用蜡染服装和不同工坊的创造。",
    observe: "先识别多次染色形成的轮廓与层次，再看同一布料被做成衣服、背带或披布时图案落在什么位置。",
    social: "一项织染技艺可以共享于市场与礼俗。家庭、工坊及不同地区的传承者决定何种图案对应何种人和场合。",
    context: "2009年是列入名录的日期，技艺与穿法远早于这一年。地区和家族图样需要分别追查。",
    image: photo("indonesian-batik", "印度尼西亚蜡染制作者用铜嘴蜡笔在布面描画", "Ahmad Salman／AusAID · CC BY 2.0（缩放）"),
    sources: [["联合国教科文组织 · 印度尼西亚蜡染", "https://ich.unesco.org/en/RL/indonesian-batik-00170"], ["图像出处与授权信息", "https://commons.wikimedia.org/wiki/File:Using_canting_to_create_batik_(10684550014).jpg"]],
  },
  {
    id: "australian-burqini", year: 2011, date: "2011年 · 馆藏这套泳装的制作记录", region: "oceania", place: "澳大利亚 · 悉尼",
    groups: ["community", "daily", "labor"], status: ["ordinary"], wearer: "希望在公共场合游泳及参加救生培训的女性", evidence: "有作者的泳装实物与馆方记录",
    title: "兼顾身体覆盖与水中活动的泳装", summary: "Aheda Zanetti 为希望覆盖头部和身体的游泳者设计泳装，此后又有海滩救生制服版本。",
    detail: "澳洲 Powerhouse 收藏的2011年版本采用聚酯纤维。设计回应部分穆斯林女性在公共水域活动时的着装需求。澳大利亚国家海事博物馆另藏相似设计的救生制服款。",
    observe: "观察头部、上衣与裤装怎样配合。关注运动材料、活动空间和覆盖范围三个因素。",
    social: "公共运动场所的穿衣规范会影响谁参与。泳装设计可以协调家庭活动、救生社团制服、文化习惯与实际游泳需求。",
    context: "2011年是这件藏品的制作记录。采用此款泳装是部分使用者的选择，穆斯林女性的穿着方式和喜好多样。",
    sources: [["澳洲动力博物馆 · Zanetti 设计款", "https://collection.powerhouse.com.au/object/435448"], ["澳大利亚国家海事博物馆 · 海滩救生制服款", "https://artsandculture.google.com/asset/surf-life-saving-burqini-uniform-ahiida-swimwear-and-sports-apparel/ogGFpe-rqnXVdw"]],
  },
  {
    id: "rana-plaza-garment-workers", year: 2013, date: "2013年4月24日", region: "south-asia", place: "孟加拉国 · 萨瓦尔",
    groups: ["labor"], status: ["ordinary"], wearer: "跨国成衣供应网络中的制衣工人", evidence: "国际劳工组织档案与行业回顾",
    title: "从衣领商标追到孟加拉国成衣工厂", summary: "拉纳广场坍塌使全球成衣购买与生产端工作条件的联系更受关注。",
    detail: "拉纳广场倒塌时，楼内有多家成衣工厂。此事之后出现国际劳工组织支持的补偿安排，以及多方推动的工厂安全检查和行业政策。资料也记录了工人参与和社会保护所面对的问题。",
    observe: "阅读一件成衣的产地标签，只能得到供应链的一项信息。要理解衣服如何制成，还要能追到工厂、订单与劳动记录。",
    social: "成衣价格、交货时间和消费者选择与工厂组织相连。追衣的历史可以从购买者延伸到制衣者、监管责任和职业安全。",
    context: "这一节点聚焦成衣的生产社会关系，档案未记录某一种固定工人的着装。",
    sources: [["国际劳工组织 · 拉纳广场事故十年回顾", "https://webapps.ilo.org/infostories/en-GB/Stories/Country-Focus/rana-plaza.html"], ["国际劳工组织 · 孟加拉国成衣业大事记", "https://www.ilo.org/resource/chronology-recent-events-bangladesh-ready-made-garment-rmg-sector"]],
  },
];

;
const worldSupplementEntries = [
  {
    id: "heian-layered-robes", year: 1050, date: "11—12世纪 · 平安时代复原", region: "east-asia", place: "日本 · 平安京宫廷",
    groups: ["court", "ceremony"], status: ["official", "affluent"], wearer: "获准穿禁色的高位女房", evidence: "装束文献与博物馆复原",
    title: "平安女房的唐衣裳", summary: "短唐衣之外有后曳的裳，内层衣袖和领缘露出层叠的颜色。",
    detail: "日本风俗博物馆按平安中后期高位女房的正式场合复原装束。唐衣、裳、表着、打衣、数层袿和下面的单、袴共同构成一套礼服。",
    observe: "看上身短衣和向后铺开的裳，再从袖边与领缘分辨叠穿。层数和配色随时代、身份及场合变化。",
    social: "同时在宫内服务的女性有不同等级。能否穿受限制的颜色、在何种仪式加入外层衣物，都和她们在宫廷中的位置有关。",
    context: "「十二单」是后来常用的称呼。馆方展示的是特定礼仪复原，宫廷日常和街市穿衣可以与之对照。",
    sources: [["日本风俗博物馆 · 公家女房晴装的复原与部件", "https://www.iz2.or.jp/fukushoku/f_disp.php?page_no=30"], ["日本风俗博物馆 · 贵族装束与襲色目", "https://www.iz2.or.jp/kizoku/shozoku3.html"]],
  },
  {
    id: "tellem-fiber-skirt", year: 1150, date: "12世纪", region: "africa", place: "马里 · 邦贾加拉悬崖",
    groups: ["community", "unknown"], status: ["unknown"], wearer: "馆方推测为特勒姆女性，具体阶层未详", evidence: "洞穴保存的植物纤维服饰残片",
    title: "编篮、结网的手艺也可以做衣裙", summary: "这件残片用辫编与绞编形成三层结构，可能曾用纤维绳系在腰胯。",
    detail: "大都会艺术博物馆把残片归于特勒姆文化。馆方研究推测其纤维绳来自猴面包树内皮，可与附近洞穴墓葬所见的其他纤维遗存一并观察。",
    observe: "先找编结相连的三层和边缘纤维，再看哪些结构像篮筐、网与绳。残片无法完整说明全套穿搭。",
    social: "当地织作者可以把处理树皮的经验同时用于篮网与衣服。洞穴保藏使这种技术留下实证，湿热环境中的同类衣料通常更难幸存。",
    context: "穿着位置和性别来自馆方对这类衣物的判断。个人身份、搭配和在世用途仍未确定。",
    sources: [met(317901, "特勒姆纤维服饰残片"), ["特勒姆洞穴考古团队 · 纺织物田野报告", "https://www.persee.fr/doc/jafr_0399-0346_1980_num_50_1_1992"]],
  },
  {
    id: "angkor-bayon-market", year: 1200, date: "12世纪末—13世纪初", region: "southeast-asia", place: "柬埔寨 · 吴哥通王城",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "巴戎寺浮雕中的摊贩、河上劳动者与备餐者", evidence: "寺院长廊石刻",
    title: "巴戎寺浮雕中的鱼摊与围裹布", summary: "市场、船只、鱼串和穿着一起被刻入长廊，让人能从劳动动作辨认腰身附近的布料。",
    detail: "柬埔寨吴哥遗产管理机构把浮雕部分场面辨认为市集与备餐。若干人物腰部有绕裹的布样轮廓，画面可以用来观察人在搬运、备餐和交易时怎样活动。",
    observe: "从摊位或鱼串确认人物动作，辨认腰间布边和褶线。石刻留下的是轮廓，同一图里人物身份还需参考整个场景。",
    social: "王城寺院里保存了众多居民的生活细节。把这些图与宫廷仪礼对照，可以看见劳动者的穿着也参与构成城市历史。",
    context: "石刻难以确认原有颜色、纤维及每人的穿法。后世同地区的围裹布可以提供比较线索。",
    sources: [["吴哥遗产管理机构 · 巴戎寺与浮雕场景", "https://apsaraauthority.gov.kh/2021/08/05/bayon/"], ["联合国教科文组织 · 高棉格纹布在吴哥浮雕及当代的用途", "https://www.unesco.org/en/articles/unesco-congratulates-cambodia-kramas-inscription"]],
  },
  {
    id: "mongol-nasij-riding-robe", year: 1275, date: "13世纪晚期—14世纪", region: "central-asia", place: "中亚 · 蒙古帝国时期",
    groups: ["court", "ceremony"], status: ["affluent"], wearer: "蒙古上层男性，馆藏个体身份未详", evidence: "完整织金袍与馆方工艺研究",
    title: "骑乘剪裁与织金礼袍相遇", summary: "交搭大襟、长袖、丝绳束腰与宽袍摆有利于骑乘，织金丝料则显示拥有者的地位。",
    detail: "多哈伊斯兰艺术博物馆指出，这件金线袍保留了蒙古男子外袍的主要结构。袍摆较宽，腰侧有以丝绳加强的部位，高规格丝金织物也出现在宫廷宴服和馈赠中。",
    observe: "看膝下宽摆和腰背一带如何配合，再找丝料表面金线形成的纹样。剪裁用途与衣料地位可以分别辨认。",
    social: "草原骑乘需要适合活动的结构，帝国范围内织工和技术流动又让这种结构遇到奢华面料。做法随织作地、穿者和礼仪需求而改变。",
    context: "这件袍的生产地按馆方归为中亚。上层使用是对衣料和样式的判断，具体主人、宴会或使用地点未详。",
    sources: [["多哈伊斯兰艺术博物馆 · 中亚蒙古织金袍馆藏档案", "https://islamicart.museumwnf.org/database_item.php?id=object%3BEPM%3Bqt%3BMus21%3B6%3Ben"], ["大都会艺术博物馆 · 忽必烈时代的织金和质孙宴服", "https://www.metmuseum.org/exhibitions/listings/2010/khubilai-khan"]],
  },
  {
    id: "kamakura-market-pilgrims", year: 1299, date: "1299年绘制 · 场景记述1284年", region: "east-asia", place: "日本 · 镰仓时代京都",
    groups: ["daily", "ceremony"], status: ["ordinary", "unknown"], wearer: "行脚僧、京都集市中的居民与听众", evidence: "绘于绢上的《一遍上人绘传》第七卷",
    title: "僧侣走进京都集市", summary: "手卷把行脚僧、围观者与市场放在一起。衣摆、头部覆盖和人物的行止可在同幅画中对照。",
    detail: "东京国立博物馆收藏的这一卷画着一遍上人在京都四条道场和市场等地的活动，也包括到近江关寺。现存卷绘成于1299年，距其叙述的活动约十五年。",
    observe: "放大同一段里僧人、来往居民与停留听众的身影，对照头部与外衣垂落的位置，也要看建筑和人物尺度。",
    social: "宗教传播发生在道路、寺院和集市这样的公共空间。手卷保留了宫廷服饰资料较少记录的在场者，也让人看到画家怎样用衣着区分人物。",
    context: "手卷是带宗教目的的人物传记，形体多较小。图中的纤维种类和个人财产状况未必能确定。",
    sources: [["东京国立博物馆 · 《一遍上人绘传》第七卷原卷与释文", "https://emuseum.nich.go.jp/detail?content_base_id=100156&content_part_id=0&langId=en"]],
  },
  {
    id: "chimu-tunic", year: 1460, date: "约1460—1540年", region: "americas", place: "秘鲁北海岸 · 奇穆文化",
    groups: ["court", "ceremony", "community"], status: ["affluent", "unknown"], wearer: "精绘束衣的男性穿者，具体身份未详", evidence: "棉与骆驼科动物毛纤维成衣",
    title: "把新月冠与身份织到衣服上", summary: "两幅织物缝出宽肩束衣，红、黄、白的线覆盖棕色棉底，底边还有连鸟纹和双层流苏。",
    detail: "奇穆男子常在腰布外穿宽束衣。该件在中线拼合两幅料并留出领口，衣面重复织出戴新月冠和耳饰的人物。同形贵金属冠也见于北海岸重要人物墓葬。",
    observe: "寻找左右片图案密度和排布的差异。领口留空、鸟纹下缘与双层流苏也能帮助理解衣服怎样成形。",
    social: "衣面可以表现耳饰和冠形表达的威望。馆方从两片织物不同的图案处理提出可能有不止一位织工参与，也显出衣料背后的分工。",
    context: "上层图像和复杂织工支持按高规格衣着观察。个人身份、穿着场合和合作方式仍未确知。",
    sources: [met(318634, "新月冠人物束衣"), ["大都会艺术博物馆 · 安第斯束衣展览", "https://www.metmuseum.org/exhibitions/listings/2011/the-andean-tunic-400-bce1800-ce"]],
  },
  {
    id: "mamluk-qaitbay-coat", year: 1468, date: "约1468—1496年", region: "africa", place: "埃及 · 马穆鲁克王朝（馆方推定）",
    groups: ["court", "labor"], status: ["royal"], wearer: "马穆鲁克苏丹盖特贝", evidence: "留有冠名与头衔的胸甲衣实物",
    title: "苏丹的甲衣也能辨认身份", summary: "错金钢片与相连的金属环构成一件上衣，甲片上的文字写明了主人的名字与头衔。",
    detail: "大都会艺术博物馆藏甲衣由金属环与多块钢片连结。钢片饰金色植物纹与星形纹，题铭与盖特贝在位年代互证，使这件衣服的原所有者能够确认。",
    observe: "注意织网状结构和覆片的位置。把可辨的铭文与图案视为衣服的装饰层，避免仅凭精美程度猜测人物地位。",
    social: "宫廷工坊可以把防护衣物做成可辨认身份的随身器物。这件衣物据馆方推测后来进入奥斯曼军械库，衣物的收藏路径也留下了政权更替的痕迹。",
    context: "存世的是一件甲衣，具体在哪次活动穿用及与之配套的整身服装仍不确定。",
    sources: [met(702966, "盖特贝苏丹的环片甲衣与实物铭文")],
  },
  {
    id: "shah-jahan-court", year: 1628, date: "1627—1628年 · 画像正面", region: "south-asia", place: "印度 · 莫卧儿宫廷",
    groups: ["court", "ceremony", "fashion"], status: ["royal"], wearer: "即位初期的莫卧儿皇帝沙贾汗", evidence: "宫廷画家奇塔尔曼所绘肖像",
    title: "沙贾汗的轻袍、织金腰带与珠宝", summary: "轻薄长袍与宽腰带承托一整套首饰，画作把织工与珠宝匠的技艺汇入一位穿着者的形象。",
    detail: "这幅露台画像绘于即位不久，身上的细纹袍和织金腰带与手中的镶宝石吊坠相呼应。早些时候他与儿子同画时，也曾穿白色双襟袍、束腰带、戴带羽饰的头巾。",
    observe: "把袍身、腰带和头巾分开看，再对照同期上层男子的系襟方式。昂贵材料与身份标记常集中在腰部、头部和首饰上。",
    social: "宫廷肖像通过织物、珠宝与宽阔的空间强调政治地位。此图也记录皇室消费所依赖的织工、宝石匠和其他专门手艺。",
    context: "画作安排了光环和天使等象征符号。服装细节可和现存贾玛袍互证，人物姿态与场面仍属宫廷构图。",
    sources: [met(451270, "奇塔尔曼所绘露台上的沙贾汗"), met(451283, "沙贾汗与儿子达拉·希科画像"), ["大都会艺术博物馆 · 宫廷肖像中的织金腰带", "https://resources.metmuseum.org/resources/metpublications/pdf/Islamic_Art_The_Metropolitan_Museum_of_Art_Bulletin_v_36_no_2_Fall_1978.pdf#page=47"]],
  },
  {
    id: "bukhara-ikat-robe", year: 1850, date: "1850—1875年", region: "central-asia", place: "乌兹别克斯坦 · 布哈拉",
    groups: ["fashion", "community"], status: ["affluent"], wearer: "富裕女性，馆藏个体身份未详", evidence: "丝绒经扎染袍实物与工艺记录",
    title: "把价格和工序织进布哈拉女袍", summary: "细腰、张开的裙摆配上醒目的石榴、枝花和羊角抽象纹，颜色带着经线扎染特有的软边。",
    detail: "这件女袍是高价的丝绒扎染款。工匠先对部分经线做防染，再排线织出有绒的衣料，成衣的 V 形领、腰身和微张下摆又改变纹样在身体上的走向。",
    observe: "从齿状的染色轮廓找预染经线，再看纹样越过衣片接缝时的位置。光线下的绒面有立体的明暗。",
    social: "中亚不同性别都可穿丝绒扎染袍，但高耗时的丝绒形式价格与声望较高。衣着差异来自加工工序与购买力，也受当地审美影响。",
    context: "馆藏记录给出生产地、大致年代和衣型。主人姓名、衣橱中的位置及确切用途仍未知。",
    sources: [["克利夫兰艺术博物馆 · 布哈拉女袍与扎染结构", "https://www.clevelandart.org/art/2009.267"]],
  },
  {
    id: "bamako-studio-suit", year: 1958, date: "1958年拍摄 · 1997年冲印", region: "africa", place: "马里 · 巴马科（当时属法属苏丹）",
    groups: ["fashion", "daily"], status: ["unknown"], wearer: "前往摄影棚留影的年轻男子，职业和经济情况未详", evidence: "塞杜·凯塔的摄影作品",
    title: "巴马科照相馆里的白色西服", summary: "年轻人将白色西服与花、胸袋手绢、手表和戒指搭配起来，借摄影呈现都市形象。",
    detail: "纽约现代艺术博物馆的释文指出，凯塔在巴马科用自然光拍摄肖像。画面中的胸袋手绢用笔固定，左手在胸前持花，右手露出戒指。",
    observe: "留意服装与手上、胸口的物品如何一道构成姿态，再把这一张照片与同一摄影师记录的本地层搭女衣和西服并置。",
    social: "独立前夕的都市居民通过摄影安排留影时的衣着与姿态。一套西服可以传达体面、受教育的形象，摄影棚也让顾客参与设计这些信息。",
    context: "这是留影时的着装，职业、衣物归属、颜色之外的布料细节及日常穿用习惯仍未得到完整记录。",
    sources: [["纽约现代艺术博物馆 · 1958年巴马科肖像释文", "https://www.moma.org/audio/5070"], ["纽约现代艺术博物馆 · 1956—1957年另一件巴马科人物肖像", "https://www.moma.org/collection/works/50564"]],
  },
  {
    id: "futuna-siapo", year: 1960, date: "1960年代 · 馆方推定", region: "oceania", place: "瓦利斯和富图纳群岛 · 富图纳",
    groups: ["community", "daily", "labor"], status: ["unknown"], wearer: "采用树皮布腰衣、腰带或裙装的岛民，个人身份未详", evidence: "树皮布藏品与地方工艺说明",
    title: "把树皮薄片拼成裙、腰带与大幅布", summary: "树皮薄片经层合或拼接成为布面，图案板可以把纹样转到不同尺寸与形制上。",
    detail: "新西兰国立博物馆记录，富图纳的 siapo 既包含较大的布张，也包含制作腰衣、裙和腰带的门类。称作 salatasi 的腰衣由层叠树皮布制成，可有白底细黑网格纹。",
    observe: "对照布片接合与装饰的位置。馆藏的大幅布特意画了船、海中动物和园圃，地方腰衣的网格纹另见馆方的类型说明。",
    social: "布面先由制作人处理成多种规格，随后可按用途成为服装或其他物品。群岛间使用相近的图案板技术，各地名称和穿用习惯也各自发展。",
    context: "这一件大幅 siapo 并非已识别的腰衣。它的年代来自对比其他馆藏，腰衣形制来自独立的馆方工艺说明。",
    sources: [["新西兰国立博物馆 · 富图纳树皮布及衣着用法", "https://collections.tepapa.govt.nz/object/1086286"]],
  },
  {
    id: "aklan-pina-weaving", year: 2023, date: "2023年 · 非遗名录记录", region: "southeast-asia", place: "菲律宾 · 阿克兰",
    groups: ["labor", "community", "ceremony"], status: ["ordinary", "unknown"], wearer: "阿克兰农户、织工和正式场合穿着者", evidence: "非遗申报档案与制作记录",
    title: "从菠萝叶抽丝到正式服装", summary: "由农户收叶，手工取出纤维，再上机织成布。成品可用于婚礼或其他正式场合的衣物。",
    detail: "piña 编织使用 pinya Bisaya 品种的叶纤维，工匠以当地衡量方式称线后手织。知识常在家庭中传递，社区也与公共机构合作举办教学。",
    observe: "看采叶、刮取、整理纤维与上机织造各环节。轻薄衣料的外观同时受纤维细度和手工劳动影响。",
    social: "不同家庭成员参与种植、预处理或织布，使正式礼服背后有一条家庭协作与地方生计的链条。纺织技艺也成为阿克兰人的身份标记。",
    context: "2023年是列入名录的时间。当地技艺早于登记，穿着方式需结合具体服装和活动。",
    sources: [["联合国教科文组织 · 阿克兰菠萝叶纤维手织技艺", "https://ich.unesco.org/en/RL/aklan-pina-handloom-weaving-01564"]],
  },
  {
    id: "cambodia-krama", year: 2024, date: "2024年 · 非遗名录记录", region: "southeast-asia", place: "柬埔寨",
    groups: ["daily", "labor", "community", "ceremony"], status: ["ordinary", "unknown"], wearer: "多种职业与年龄的居民、家庭织工及仪式参与者", evidence: "非遗档案与活态穿着记录",
    title: "一幅高棉方格布，几种穿法", summary: "长方形格纹布既能围头、束腰、围在身下，也能做襁护用的吊床或仪式布。",
    detail: "联合国教科文组织记录，krama 用棉或丝在手工织机上织成。格子可使用不同配色，家庭、专业生产者和组织的培训均参与延续这一传统。",
    observe: "同一块布的用途随打结位置、围绕方向与活动变化。可以比较劳动时的头巾、下装和节庆中的披挂。",
    social: "可适应多种任务的布把服饰、照护和仪式连在一起。传统由许多妇女织做并传授，种棉、收集染料与修理织机也需要其他社区成员参与。",
    context: "名录记载的是当代仍在使用的传统。和巴戎寺浮雕对照时，古代图像能提示围裹方法，格色、纤维和现代用途仍需分别证明。",
    sources: [["联合国教科文组织 · 高棉 krama 织物及文化实践", "https://ich.unesco.org/en/RL/cultural-practices-and-expressions-linked-to-krama-a-traditional-woven-textile-in-cambodia-02115"]],
  },
];

;
const andesEntries = [
  {
    id: "huaca-prieta-indigo", year: -4200, date: "约距今6200—6000年 · 相关层位", region: "americas", place: "秘鲁北海岸 · 瓦卡普列塔（Huaca Prieta）",
    groups: ["labor", "community"], status: ["unknown"], wearer: "前陶器时代的海岸居民，织物使用者未详", evidence: "棉织片、编织结构与色素检测",
    title: "秘鲁北海岸的棉布已经带有靛蓝条纹",
    summary: "浅褐本色棉与染蓝棉线形成条纹。实验室在部分蓝线里检出靛蓝色素。",
    detail: "相关层位的棉布以两股纬线交绞包住经线，浅褐色、蓝色和加捻了鲜白植物纤维的线错开排列。带色旧布片后来沉积在遗址的营建材料中，研究人员能通过显微观察和色谱分别辨认编法和染料。",
    observe: "在研究图版上沿条纹找蓝线，再横向看纬线如何相互交绞。这种编法和后来的平纹、缂织有不同结构。",
    social: "海岸棉料既给制作绳和网提供纤维，也能编织成精心配色的布。织物进入营建堆积，也留下了材料在生活中流转的痕迹。",
    context: "约6200—6000年前是依据邻近层位而得的区间。现存布片可说明制布和用色，原物究竟是身体覆盖物还是其他用品仍待确认。",
    sources: [["Splitstoser 等 · 瓦卡普列塔棉织物与靛蓝的原始检测", "https://doi.org/10.1126/sciadv.1501623"]],
  },
  {
    id: "paracas-bird-tunic", year: -200, date: "约公元前300年—公元200年 · 馆藏估计", region: "americas", place: "秘鲁南海岸 · 帕拉卡斯（Paracas）",
    groups: ["ceremony", "community"], status: ["affluent", "unknown"], wearer: "高规格束衣的穿用者，具体身份未详", evidence: "完整骆驼科纤维束衣与同类墓葬织物",
    title: "帕拉卡斯束衣上的双头鸟与流苏",
    summary: "红、橙色双头鸟在深底布上重复排列。肩边与下缘另带长流苏，穿在身上会随动作摆动。",
    detail: "克利夫兰艺术博物馆藏束衣以羊驼毛纤维平织，再用刺绣和换经变化布面。织物中央留领口，肩边、衣身和下缘利用不同密度和方向排列纹样。",
    observe: "先看中央纵向领口，再追踪两侧和下缘的流苏。重复鸟纹、底布和收边由不同工序形成。",
    social: "纺细线、染色和密集刺绣耗费许多工时。精细织物可以集中在礼仪和高规格墓葬中，也因此比普通人的日常穿着更容易留存。",
    context: "馆方依据风格与同类材料断代。具体穿者、配套鞋帽及双头鸟的逐项含义未详。",
    sources: [["克利夫兰艺术博物馆 · 帕拉卡斯双头鸟束衣 1946.227", "https://www.clevelandart.org/art/1946.227"], ["大都会艺术博物馆 · 安第斯束衣展图录", "https://www.metmuseum.org/exhibitions/listings/2011/the-andean-tunic-400-bce1800-ce/photo-gallery"]],
  },
  {
    id: "nasca-paracas-mantle", year: 150, date: "约公元100—300年 · 馆藏估计", region: "americas", place: "秘鲁南海岸 · 帕拉卡斯出土，纳斯卡工艺",
    groups: ["ceremony", "labor", "community"], status: ["unknown"], wearer: "披衣可能用于礼仪或包裹，原穿用者未详", evidence: "棉与骆驼科纤维披衣及线圈技法",
    title: "在帕拉卡斯出土的披衣保留了纳斯卡手艺",
    summary: "布面周围有九十个色彩鲜明的小人物和生灵。它们的线圈结构帮助博物馆重新理解织物产地。",
    detail: "布鲁克林博物馆的披衣长期以《帕拉卡斯织物》闻名。边缘人物采用典型早期纳斯卡式交叉套环技法，以花形针脚连到素面中央布。发掘地、技法和衣物各部分的年代可分别考察。",
    observe: "对照中央布、连接用的花形针脚和边缘立体人物。披覆时最容易从外观看见的部分，常是留给费工饰边的位置。",
    social: "墓葬中的衣物也记录了邻近地区之间的工艺交流。织物的出土地、制作传统与使用社群可能各有一段历史。",
    context: "中央布可能早于饰边。作品的纳斯卡归属来自馆方对工艺的重新判断，无法据此确认墓主的个人身份。",
    sources: [["布鲁克林博物馆 · 纳斯卡披衣馆藏图 38.121", "https://commons.wikimedia.org/wiki/File:Nasca._Mantle_(%22The_Paracas_Textile%22),_overall.jpg"], ["布鲁克林博物馆 · 安第斯纺织史展览", "https://opencollection.brooklynmuseum.org/exhibitions/643"]],
  },
  {
    id: "wari-tiwanaku-hats", year: 750, date: "7—9世纪 · 代表性的四角帽与束衣", region: "americas", place: "安第斯中南部高地 · 瓦里和蒂瓦纳库",
    groups: ["court", "ceremony", "community"], status: ["affluent", "unknown"], wearer: "两个高地政治中心的精织帽与束衣穿者",
    evidence: "四角编帽、无袖精织束衣与考古比较",
    title: "瓦里和蒂瓦纳库怎样用四角帽区分穿着者",
    summary: "帽冠的四个尖角、帽身织法和图案都可辨认。相邻地区的好几种帽式体现了共享形态与各地技法。",
    detail: "蒂瓦纳库藏例使用染色骆驼科纤维。方形帽冠上有四尖，几何纹嵌在编结结构中。瓦里也制作四角帽，另有把两片精织布从中线缝合、留出领口的及膝束衣。",
    observe: "比较帽角高度、边缘结构和结环质地，再看瓦里束衣两片织料如何缝合。帽与衣可分别展示个人身份和工艺来源。",
    social: "头饰在远处仍能看见。馆方把精织四角帽和高位男性联系起来，同时提醒两个政治中心的接触方式仍难从衣物单独还原。",
    context: "同一基本帽形有多种纹样和技法。这里并读两地藏例，具体帽衣搭配、归属和穿用场合要按实物核对。",
    sources: [met(316980, "蒂瓦纳库四角帽"), met(675980, "瓦里精织束衣"), ["大都会艺术博物馆 · 安第斯四角帽的馆藏研究", "https://www.metmuseum.org/zh/met-publications/andean-four-cornered-hats-ancient-volumes"]],
  },
  {
    id: "inca-highland-everyday", year: 1500, date: "约1500—1530年代初 · 图像为约1615年追录", region: "americas", place: "安第斯高地 · 印加时期",
    groups: ["daily", "labor", "community"], status: ["ordinary"], wearer: "从事耕作的高地家庭成员", evidence: "瓜曼·波马农事图、当时鞋履实物与服饰研究",
    title: "高地日常衣靠束衣、披布和有带凉鞋适应农事",
    summary: "男性常用不束腰的直身无袖束衣。矩形披布能随气候和场合加减，鞋底用皮带固定在脚上。",
    detail: "瓜曼·波马记述开土的农事图呈现安第斯高地男女劳作。可把图中男性的衣长和腿部活动余量，与服饰研究中的及膝无袖束衣 unku、腰布、矩形披布及皮质凉鞋一同观察。",
    observe: "先从领口和侧边开口看束衣怎么套穿，再看裸露小腿和有系带的鞋底。主要区别常体现在毛线粗细、染色和装饰的工时。",
    social: "衣服取决于家庭能取得和加工的材料，也要能应付耕作、高地昼夜温差和步行。帝国范围很广，海岸棉纺社区和高地牧养家庭可以使用不同的纱料与鞋履。",
    context: "作者在西班牙统治时期回顾安第斯农时。图中的劳动衣和存世凉鞋提供结构参照，无法确定每位人物的织料与衣色。",
    sources: [["瓜曼·波马 · 《新编年史与善政》第1153页农事原图", "https://commons.wikimedia.org/wiki/File:Guam%C3%A1n_Poma_1615_1153_agosto.png"], ["史密森尼国家美洲印第安人博物馆 · 推定印加皮凉鞋", "https://americanindian.si.edu/collections-search/object/NMAI_203683"], ["Christine D. Beaule · 安第斯高地殖民前后原住民服饰研究", "https://doi.org/10.4067/S0718-10432018005001301"]],
  },
  {
    id: "inca-aclla-textiles", year: 1510, date: "约16世纪初的制度 · 图像为约1615年追录", region: "americas", place: "印加帝国 · 受选女性的居所（acllawasi）",
    groups: ["labor", "court", "ceremony"], status: ["official"], wearer: "受印加制度组织、从事纺线和织作的女性（aclla）", evidence: "瓜曼·波马手稿、肩针实物与建筑史研究",
    title: "受选女性纺织的精布供应宫廷与仪礼",
    summary: "图像中受选女性披散长发，穿长裹衣和织带，用金属针固定肩披。一些人手里还拿着纺锤。",
    detail: "《新编年史与善政》第298页画出她们在年长女性监督下纺线。服装可分为到踝长裹衣 anaku、腰间宽织带 chumpi 与肩披 lliklla。可借当地实物肩针理解矩形织物如何包裹和固定。",
    observe: "找肩披在胸前的针扣，再看宽织带如何固定腰部。纺锤表示图中的操作属于纺线，成布另有织造工序。",
    social: "国家通过这种制度征集和训练女性劳动力。部分精织品进入王室、祭祀和赠礼。家庭织作者及其他专业织工也参与了帝国的纺织生产。",
    context: "画家在殖民时期回述印加制度，并借用天主教称呼描述这些女性。现存图能显示衣物轮廓、工具和活动，难以还原实际的色彩及鞋履。",
    sources: [["丹麦皇家图书馆 · 瓜曼·波马手稿第298页", "https://permalink.kb.dk/permalink/2006/manus/253/eng/298/"], met(309229, "安第斯肩针 tupu"), ["《ABE Journal》· 受选女性居所与原住民图像原始研究", "https://doi.org/10.4000/16dnd"]],
  },
  {
    id: "inca-royal-toqapu", year: 1520, date: "约1450—1540年 · 实物断代", region: "americas", place: "安第斯 · 印加帝国",
    groups: ["court", "ceremony"], status: ["royal", "affluent"], wearer: "获准使用特定纹样的高等级穿者，满幅纹样衣或与君主有关", evidence: "存世细织束衣与安第斯编年史",
    title: "一件满幅彩格束衣展示印加的权力",
    summary: "小几何分格（t’oqapu）铺满正反两面。无染棉经线与彩色骆驼科细毛纬线形成密实衣面。",
    detail: "敦巴顿橡树园藏衣由长方布对折，两侧缝合并留臂孔，织布时预留中间领口。馆方记录每厘米有98至108根细纬线，高等级彩格一般集中在领口或腰部，这件格纹则遍布全衣。",
    observe: "看相邻小方格里的纹样如何变化，再和棋格侍从束衣的大色块比较。远看读取身份，近看才能读清手工细节。",
    social: "织造这种衣服需要调集纤维、染料、纺工与织工。精布也用来向同盟者和地方首领取得效忠或回馈服务，衣料的分配本身就是权力的一部分。",
    context: "博物馆认为这件有可能由印加君主穿用，原主人仍无法确认。个别方格所代表的意义也未充分厘清。",
    sources: [["敦巴顿橡树园 · 满幅 t’oqapu 束衣 PC.B.518", "https://museum.doaks.org/objects-1/info/23071"], ["丹麦皇家图书馆 · 瓜曼·波马手稿君主图第86页", "https://permalink.kb.dk/permalink/2006/manus/253/eng/86/"], ["大都会艺术博物馆 · 印加束衣的生产、储藏与分配", "https://www.metmuseum.org/exhibitions/listings/2011/the-andean-tunic-400-bce1800-ce"]],
  },
  {
    id: "andes-colonial-lion-tunic", year: 1680, date: "约17世纪 · 馆方推定", region: "americas", place: "秘鲁或玻利维亚 · 西班牙殖民时期",
    groups: ["court", "ceremony", "community"], status: ["affluent"], wearer: "在礼仪场合继续穿印加式束衣的原住民上层",
    evidence: "殖民期印加式束衣、纹样与缝口实物",
    title: "欧洲纹章进入印加式束衣",
    summary: "衣襟附近加进欧洲纹章狮，背上有双头鹰，印加小方格和红肩片也继续出现。",
    detail: "大都会艺术博物馆所展束衣以骆驼科毛与棉织成。下摆两侧接缝留出开口，能配合长裤一同穿。衣料上有多处长期使用的磨痕。",
    observe: "在领口下找纹章狮，再看衣身方格和下摆开缝。从装饰和版型两处都能看到穿法怎样适应新环境。",
    social: "部分印加贵族后裔在殖民礼仪中以这类衣服表达地位与家族来历。到了18世纪80年代，殖民当局禁止了此类带有印加政治寓意的仪式服装。",
    context: "17世纪为馆方推定。这一案例反映部分上层男性的礼服变化，其他社群的服饰选择也受地方传统和殖民政策影响。",
    sources: [["大都会艺术博物馆 · 纹章动物与方格束衣展陈档案", "https://www.metmuseum.org/exhibitions/listings/2011/the-andean-tunic-400-bce1800-ce/photo-gallery"], ["大都会艺术博物馆 · 安第斯束衣展的殖民期说明", "https://www.metmuseum.org/exhibitions/listings/2011/the-andean-tunic-400-bce1800-ce"]],
  },
  {
    id: "taquile-textile-tradition", year: 2008, date: "现代传承 · 2008年列入代表作名录", region: "americas", place: "秘鲁 · 的的喀喀湖塔基莱岛",
    groups: ["daily", "labor", "ceremony", "community"], status: ["ordinary"], wearer: "塔基莱岛的纺织者与日常穿用者", evidence: "社群纺织传统与 UNESCO 登记影像",
    title: "塔基莱岛把季节与农事织进腰带",
    summary: "塔基莱岛居民织戴宽大的历法腰带，也戴针织护耳帽 chullo。两件物品兼有日常用途和社区记忆。",
    detail: "社区同时实践针织和四桩地织机织造。宽腰带的布局呈现农业和仪式的年度循环，针织帽的护耳可覆盖湖岛活动中最容易受风的部位。",
    observe: "从名录影像里区分护耳帽的针圈与腰带上的机织纹样，再看它们分别在头部和腰间怎样固定。",
    social: "工艺通过制作、穿戴和教学延续。旅游带来销售与收入，也改变了部分生产的材料和节奏，新纹样和传统工具可以并存。",
    context: "这里记录现行地方实践和非遗入选时间。它提供观察传承的案例，不能用于直接推定历史印加人所穿的护耳帽。",
    sources: [["联合国教科文组织 · 塔基莱岛及其纺织艺术", "https://ich.unesco.org/en/RL/taquile-and-its-textile-art-00166"], ["联合国教科文组织 · 塔基莱岛纺织知识传承项目", "https://www.unesco.emb-japan.go.jp/htm/d_ich_taquile.htm"]],
  },
];

;
const earlyStateEntries = [
  {
    id: "liangzhu-jade-comb", year: -3000, date: "约公元前3300—前2300年 · 良渚文化", region: "china", place: "中国 · 浙江反山、海盐周家浜",
    groups: ["ceremony", "community"], status: ["affluent"], wearer: "部分良渚高等级墓葬的墓主",
    evidence: "墓中出土位置、穿孔玉梳背与保留梳齿的象牙梳", title: "良渚玉梳背与佩戴者的身份",
    summary: "一些玉冠状器出土于墓主头侧。周家浜出土的一件器物保留了象牙梳齿，帮助研究者判断玉件怎样固定在头部。",
    detail: "反山高等级墓葬的玉冠状器有精细刻纹或透雕。国博所藏的一件玉器下端有薄榫和一对小孔。周家浜的素面玉梳背仍同带齿的象牙梳相连，说明至少一部分这样的玉器曾用作梳子的背部。",
    observe: "先找玉件下缘的榫和穿孔，再看同类器物上保留的梳齿。这些细节能解释为什么一块沉重的玉饰可以插在头发上。",
    social: "头部装饰可以让身份在集会和礼仪中容易辨认。玉冠状器集中见于随葬丰富的墓葬，也说明获取玉料和精细加工的机会存在差别。",
    context: "玉件较易保存，头发、纤维底托和成衣往往已经消失。具体发式、梳插角度和参加仪式的衣着仍有多种可能。",
    sources: [
      ["中国国家博物馆 · 玉冠状器及周家浜玉背象牙梳", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202104/t20210415_249737.shtml"],
      ["良渚博物院 · 反山17号墓的玉冠状器", "https://www.lzmuseum.cn/DuiWaiZhanLan/2025464852463.html"],
      ["联合国教科文组织世界遗产中心 · 良渚古城遗址的年代与墓葬", "https://whc.unesco.org/en/list/1592/"],
    ],
  },
  {
    id: "ur-labor-and-banquet", year: -2550, date: "约公元前2550—前2400年", region: "west-asia", place: "美索不达米亚 · 乌尔（今伊拉克南部）",
    groups: ["labor", "ceremony"], status: ["ordinary", "affluent"], wearer: "乌尔镶嵌画上的负载者、侍者和赴宴者",
    evidence: "乌尔王室墓地出土的镶嵌画与宴饮图滚印", title: "乌尔的围裙如何区分工作和宴饮",
    summary: "镶嵌画把运送牲畜、物品的人和举杯赴宴的人画在上下几层。裙边、裙长、座位和动作提供了比较的线索。",
    detail: "俗称《乌尔军旗》的器物用途未定。其和平面下部有人负载货物、带领牲畜，上部是举杯宴饮的男子和表演者。附近出土的宴饮题材滚印还能补看女子的长穗衣边与脑后的发髻。",
    observe: "比较负载者的短围裙、宴饮男子层叠的裙缘，以及女侍者的长穗。图中同样有人头脚少饰，身份还要结合他们在场景中的位置和活动来判断。",
    social: "物资搬运、酒食供应和宴席表演都支撑城市里的庆典。画面把提供物资的人与坐席享用的人置于不同层次，让衣着与劳动、主客关系一起被看见。",
    context: "属于王室墓葬的图像可能强调秩序和权威。裙边纹理可以提示厚度或饰边做法，色彩、羊毛加工方法和每个人的财产状况仍不明确。",
    sources: [
      ["大英博物馆 · 《乌尔军旗》馆藏记录", "https://www.britishmuseum.org/collection/object/W_1928-1010-3"],
      ["大英博物馆 · 和平面全图与馆方观察说明", "https://www.britishmuseum.org/sites/default/files/2019-09/Visit_Mesopotamia_KS2b.pdf#page=14"],
      ["宾夕法尼亚大学博物馆 · 乌尔普阿比墓出土宴饮滚印", "https://collections.penn.museum/collections/object/47880"],
    ],
  },
  {
    id: "ur-puabi-adornment", year: -2500, date: "约公元前2600—前2450年 · 头饰藏品断代", region: "west-asia", place: "美索不达米亚 · 乌尔王室墓地PG 800",
    groups: ["court", "ceremony"], status: ["royal"], wearer: "印章保留其姓名与王室称号的普阿比",
    evidence: "墓中头饰、首饰、身体周围的串珠与署名印章", title: "普阿比从发间戴到腰际的珠宝",
    summary: "金叶、青金石、红玉髓和七花金梳组成多层头饰。金珠和不同颜色的石珠也排列在颈肩和上身。",
    detail: "发掘记录与馆藏保存了额带、多层头冠、金梳、新月形耳环、项圈等。馆方依据出土位置复原从肩部到腰际的串珠。印章记名并保留其王室头衔，因此普阿比的身份有独立依据。",
    observe: "从额带向上看不同叶片的层次，再沿新月耳环、颈圈及肩腰串珠向下看。清楚可见的金属工艺与石珠形状，比底衣纹样更容易核实。",
    social: "高等级穿戴汇集金工、制珠、织作及材料交换。能把这些技艺和材料集中在一人身上，也是乌尔王室调动资源的可见表现。",
    context: "墓葬穿戴只能直接说明入葬时的装束。底衣和鞋没有完整保留，颜色、裁剪及生前使用场合仍需区分。",
    sources: [
      ["宾夕法尼亚大学博物馆 · 普阿比头饰、墓葬与称号", "https://collections.penn.museum/collections/highlights/neareast/puabi.php"],
      ["宾夕法尼亚大学博物馆 · 普阿比的金、青金石与红玉髓额带", "https://collections.penn.museum/collections/object/306553"],
      ["宾夕法尼亚大学博物馆 · 普阿比的七花金梳", "https://collections.penn.museum/collections/object/6667"],
    ],
  },
  {
    id: "shimao-bone-needle-workshop", year: -2050, date: "约公元前2300—前1800年 · 石峁聚落时段", region: "china", place: "中国 · 陕西神木石峁皇城台",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "石峁遗址的制针工匠及使用针具的人群",
    evidence: "共存的骨料、针坯、成品及制骨废料", title: "石峁缝针已经有专门作坊生产",
    summary: "皇城台发掘出成批骨针成品和半成品。大量针具集中出现，让制衣之前的工具生产也能被看到。",
    detail: "皇城台东护墙北段上部的堆积出土了一万六千余件不同加工阶段的骨针和针坯，骨料以羊骨为主。研究者比较切割、磨制、钻孔的痕迹，推测坡上的堆积来自台顶的制作活动。",
    observe: "按骨料、针坯、磨出的针身和钻好孔的针来读考古图版。用一根针缝皮或织物之前，已有一套制作工具的劳动。",
    social: "大量针具的集中生产可能使缝制和修补者更容易获得针，也说明工具制作可以成为专门工艺。生产与城市中心相邻，工作安排与制品分配仍是研究议题。",
    context: "年代采用石峁聚落的总体范围。骨针可用于多类软质器物，作坊遗存无法单独确定衣料、成衣样式或消费者身份。",
    sources: [
      ["Wang 等 · 石峁皇城台制针作坊研究", "https://doi.org/10.1016/j.jaa.2024.101611"],
      ["石峁皇城台制针作坊研究 · 作者上传全文与图版", "https://www.researchgate.net/publication/383633366_Craft_Specialization_in_the_Highland_Longshan_Society_Perspective_from_the_Bone_Needle_Workshop_on_the_Central_Mound_at_the_Shimao_Site_Shaanxi_China"],
      ["Han 等 · 石峁城址年代与社会结构研究", "https://doi.org/10.1038/s41586-025-09799-x"],
    ],
  },
  {
    id: "erlitou-turquoise-textile", year: -1700, date: "约公元前1900—前1600年 · 二里头文化研究口径", region: "china", place: "中国 · 河南偃师二里头",
    groups: ["ceremony", "labor"], status: ["affluent"], wearer: "二里头文化高等级墓葬相关人群",
    evidence: "铜牌饰环钮、埋藏位置和部分牌饰表面的织物痕迹", title: "二里头嵌绿松石牌饰上的织物痕迹",
    summary: "考古出土的铜牌饰结合铸铜、绿松石镶嵌与有机材料。部分器物贴着布留下纹理，具体佩戴位置仍在讨论。",
    detail: "数件带环钮的牌饰来自随葬丰富的墓葬。有研究结合墓中位置和朝向，提出牌饰可能绑在腕部。另有研究记录84M11牌饰背面及周边的纺织痕迹，并讨论织物作为镶嵌工序的一部分、器物包裹或与衣着相接的可能性。",
    observe: "看两侧环钮、细碎石片拼成的纹样和侧边所留的纱线压纹。物件落在胸前时，手腕也可能放在这一位置。",
    social: "用贵重材料制作的身体饰件，能把治铜、治玉和纺织多种工艺联系起来。出土状况能帮助研究哪些人有机会使用这种工艺高度集中的器物。",
    context: "织物可能是丝，其用途和牌饰佩戴位置仍需分件研究。这里保存的是器物与纺织物接触的线索，衣服轮廓和具体穿法没有得到确认。",
    sources: [
      ["黄翠梅 · 二里头镶松石铜牌饰的佩戴位置研究", "https://www.npm.edu.tw/NewChineseArtDownload.ashx?bid=3867#page=14"],
      ["Qin · 84M11铜牌饰织物痕迹与镶嵌工艺", "https://isac.w3.kanazawa-u.ac.jp/publication/doc/19_4.pdf#page=10"],
      ["中国国家博物馆 · 青铜器与文明交流论坛绿松石工艺摘要", "https://www.chnmuseum.cn/yj/kydt/202207/t20220704_256605.shtml"],
    ],
  },
  {
    id: "western-zhou-layered-jade", year: -1000, date: "约公元前10世纪起 · 西周早期偏晚至中期例证", region: "china", place: "中国 · 宝鸡、曲沃等西周区域墓地",
    groups: ["ceremony", "court"], status: ["affluent"], wearer: "拥有多璜佩的西周墓主",
    evidence: "玉璜、珠管、成串出土组合与墓葬记录", title: "西周贵族把多片玉璜穿成胸前佩饰",
    summary: "两片或更多弧形玉璜可与小珠、管饰连成一组。从颈部垂到胸腹的排列让衣饰在身体前侧更醒目。",
    detail: "良渚博物院举出曲沃曲村6214号西周早期墓的二璜佩、宝鸡茹家庄2号西周中期墓的五璜佩。玉璜与珠管的尺寸、前后顺序及出土位置，给串联法和佩戴位置提供线索。随后一些晚期诸侯国墓葬中，出土了佩件数量更多的例子。",
    observe: "从上到下看玉璜弧度的变化，再看两侧珠管怎样连接。长串佩饰随走动摆动，也会影响身体姿态和人们观察衣着的方式。",
    social: "玉料、切磨技术和耗时的串联工艺集中在上层墓葬。组合形式也因地区和时代而变，佩戴者如何通过它显示身份要结合各自的礼仪环境。",
    context: "个别墓完整保留佩件排列，已朽纺织带、日常衣式和完整冠鞋搭配仍难确认。佩件数量也不能脱离墓葬背景直接换算成等级。",
    sources: [
      ["良渚博物院 · 西周组玉佩与早、中期墓地实例", "https://www.lzmuseum.cn/LiangBoXinWen/2022643897649.html"],
      ["河南博物院 · 西周玉璜组佩的类型、地域与年代", "https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/mzyp/qyhxp/list1.html"],
    ],
  },
];

;
const chinaBridgeEntries = [
  {
    id: "weijin-hexi-mulberry", year: 350, date: "公元3—4世纪 · 魏晋十六国", region: "china", place: "中国 · 甘肃河西走廊",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "嘉峪关新城墓砖画所见的采桑劳动者",
    evidence: "新城与高台彩绘画像砖、博物馆对照研究", title: "采桑女子束腰收裤脚",
    summary: "嘉峪关画像砖上的采桑人穿着各异。新城五号墓一位提篮女子的交领束腰衣下，可见收口的裤脚。",
    detail: "新城五号墓前室北壁的一幅单人采桑图画出高髻、交领衣、束腰和裤脚，女子一手提筐，一手牵引桑枝。六号墓另一幅采桑图中的成人穿圆领束腰短衣，露足。高台出土砖画还绘有蚕茧、丝束和彩帛，衔接从采桑到用料的工序。",
    observe: "先比两幅作品的领口、衣摆与脚部。袖部和下摆有多少活动量，会影响提筐和抬臂的动作。看画里露出什么，再判断全身复原能具体到哪一步。",
    social: "采桑是养蚕前端的季节性劳动。与成匹丝帛的墓画并看，可以把衣料的财富意义与庄园里的日常劳作联系起来。",
    context: "砖画保存衣形、动作与发式线索，具体纤维、织法和未画清的鞋履仍属推测。几幅图出自不同墓室，人物族属与收入不能单凭衣式判断。",
    sources: [
      ["甘肃省博物馆曾俊一 · 新城五号、六号墓画像砖释读", "https://gs.ifeng.com/c/8vEHSLDCiMy"],
      ["成都博物馆 · 高台采桑图和采帛机丝束图实物", "https://www.cdmuseum.com/xinwen/202201/2616.html"],
      ["中国国家博物馆 · 河西画像砖与生活场景", "https://www.chnmuseum.cn/portals/0/web/zt/202105thzs/"],
    ],
  },
  {
    id: "sui-lijingxun-necklace", year: 608, date: "公元608年 · 隋大业四年", region: "china", place: "中国 · 陕西西安梁家庄",
    groups: ["court", "ceremony"], status: ["affluent"], wearer: "在宫中长大的隋代贵族女童李静训",
    evidence: "纪年墓志与出土金项链、手镯、珠花", title: "隋代贵族女童的金珠与宝石佩饰",
    summary: "李静训墓的项链由金环焊成的链珠与珍珠、彩色宝石组合。它让人从领口的佩饰读到贵族家庭可以取得的材料和工艺。",
    detail: "这条项链以二十八颗镶珍珠的金球成链，中央与左右分别安排红、蓝宝石饰件，底端再垂一枚心形金饰。墓中同出金手镯与珠花，可以观察颈部、腕部和头部怎样分配饰物。",
    observe: "比较链珠沿颈部的重复节奏与胸前下垂的重心。国博将部分宝石与域外交流联系起来，首饰各组件的工艺和材料需要分别判断。",
    social: "李静训由外祖母杨丽华抚养。高规格葬具与佩饰让人看见宫廷亲缘、工匠制作和长距离物料流通怎样汇到一件用品上。",
    context: "608年为墓葬纪年。物件能说明随葬佩饰的结构与用料，穿用频率、搭配何种衣领和具体场合仍缺直接记录。",
    sources: [
      ["中国国家博物馆 · 嵌珍珠宝石金项链", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202008/t20200824_247220.shtml"],
      ["中国国家博物馆 · 李静训墓出土物与域外交流研究", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_33157.shtml"],
    ],
  },
  {
    id: "late-tang-dunhuang-processions", year: 865, date: "9世纪后半 · 晚唐", region: "china", place: "中国 · 敦煌莫高窟第156窟",
    groups: ["labor", "court", "ceremony"], status: ["ordinary", "official", "affluent"], wearer: "出行壁画中的轿夫、女官、命妇与随从",
    evidence: "莫高窟原壁画、题记和敦煌研究院解读", title: "同一队伍里的毡靴、花冠与大袖衣",
    summary: "宋国夫人出行图把负重轿夫、引马女官和骑马命妇画在一条队伍里。毡帽毡靴与花冠、大袖形成鲜明对照。",
    detail: "敦煌研究院辨出抬轿者的红色缺胯长衫和毡帽、毡靴。女官戴花冠并执辔，宋氏身穿青色大袖交领衣、上束长裙，也戴花冠。其身后有部分采用男装轮廓的骑马女随从。对壁还绘有河西归义军节度使张议潮统军出行。",
    observe: "比较抬轿者弓腰和跨步时的衣摆、命妇在马背上的袖幅，再看帽冠如何呼应服装。壁画用色记录的是画师的表现，不能据此鉴定织物成分。",
    social: "出行仪仗把体力劳动、侍从职责和命妇地位组织进同一个公开场合。地方节度使家族借洞窟图像展示功绩和礼仪，服装参与呈现行列中的角色。",
    context: "属供养人经营的纪念性图像。研究院指出宋氏衣褶与头饰等部位见后人重描，鞋靴材质和颜色须按具体形象与释读分别对待。",
    sources: [
      ["敦煌研究院 · 莫高窟第156窟及两幅出行图", "https://www.dha.ac.cn/info/1425/3631.htm"],
      ["故宫博物院 · 宋国夫人出行图与唐代命妇仪仗研究", "https://www.dpm.org.cn/Uploads/File/2019/01/07/u5c330c0b16d0e.pdf#page=6"],
    ],
  },
  {
    id: "five-dynasties-quyang-musicians", year: 920, date: "10世纪初 · 五代", region: "china", place: "中国 · 河北曲阳王处直墓",
    groups: ["labor", "ceremony", "court"], status: ["ordinary"], wearer: "贵族墓葬浮雕中的散乐领队、乐手与侍女",
    evidence: "河北博物院藏彩绘石浮雕", title: "戴幞头领乐的女子与着长裙的侍女",
    summary: "散乐浮雕中的领队女子戴幞头，着男装。并列的奉侍浮雕让人看到下垂长裙怎样配合捧托、侍奉等姿势。",
    detail: "王处直墓后室的散乐图刻出一支乐队，右侧领队戴幞头，近旁两位舞者在表演。奉侍图的人物分队而立，数位侍女长裙及地，分别携扇、执壶或托盏。原物以石雕表现衣褶，部分位置保留彩绘。",
    observe: "顺着冠巾形状认出乐队领头人物，再比较裙摆、臂部动作和手中用具。浮雕中的衣褶有助于辨认轮廓，彩绘无法直接鉴定原衣纤维。",
    social: "同一贵族环境中，领乐、舞蹈和奉侍有不同的穿戴选择。表演服装也可以调动性别惯例，使观者更容易从队形与衣着辨出角色。",
    context: "墓葬图像保存晚唐以来的部分衣装传统，同时受到墓主家族理想生活的筛选。图中人物是否对应真实乐手、鞋材与布料细节仍未知。",
    sources: [
      ["中国国家博物馆与河北博物院 · 彩绘浮雕散乐图和奉侍图", "https://www.chnmuseum.cn/portals/0/web/zt/202407hshtg/"],
      ["中国国家博物馆 · 王处直墓的雕刻与墓室位置", "https://www.chnmuseum.cn/zp/zpml/csp/202008/t20200825_247287.shtml"],
    ],
  },
  {
    id: "liao-chen-princess-boots", year: 1018, date: "公元1018年 · 辽开泰七年墓葬", region: "china", place: "中国 · 内蒙古通辽奈曼旗",
    groups: ["court", "ceremony", "community"], status: ["royal"], wearer: "辽代陈国公主与驸马的殓葬装束",
    evidence: "纪年墓志、出土冠靴与银丝网络衣", title: "鎏金银靴怎样配入辽代葬服",
    summary: "陈国公主与驸马的衣冠组合中，面部覆金，身部用银丝网络，脚部配金花银靴。金银工匠用金属实现衣冠的不同形状。",
    detail: "通辽奈曼旗陈国公主与驸马合葬墓留下金面具、银丝网络、带饰及靴。银靴可辨靿、面与底，表面錾纹并施金色装饰。配合出土位置，可以分辨头、身、腰、足各用品怎样构成入殓装束。",
    observe: "由脚尖向上看靴面、靿和纹样的分区，再与其他出土织物的柔性衣摆比较。金属保留下来的形状与实际行走用鞋的需求要分别理解。",
    social: "丧葬仪式使用的金银材料和专门工艺记录了契丹贵族的礼仪资源。与辽代出土织锦袍并读，可以分辨正装与葬服两类证据各能回答的问题。",
    context: "1018年是入葬年。银靴作为墓中衣冠组件判断，公主生前靴履的日常材料与搭配应另用证据。",
    sources: [
      ["内蒙古自治区文物考古研究所 · 陈国公主墓的发掘记录与合葬图", "https://inews.nmgnews.com.cn/system/2016/08/25/012112070.shtml"],
      ["内蒙古自治区文物考古研究所、哲里木蒙博物馆 · 《辽陈国公主墓》发掘报告书目", "https://books.google.com/books/about/%E8%BE%BD%E9%99%88%E5%9B%BD%E5%85%AC%E4%B8%BB%E5%A2%93.html?id=3WCvAAAAIAAJ"],
      ["内蒙古博物院郑承燕 · 墓葬服饰、银靴与展陈释读", "https://www.chinanews.com/cul/2026/10-23/10719895.shtml"],
    ],
  },
  {
    id: "yuan-silk-reeling-manual", year: 1313, date: "14世纪初 · 元代《农书》", region: "china", place: "中国 · 王祯记录的南北纺织工艺",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "王祯记录的缫丝者与供给丝织用料的劳动者",
    evidence: "《王祯农书》缫车图谱与国家图书馆古籍影像", title: "南缫车和北缫车把蚕茧变成衣料",
    summary: "同一部《农书》绘下南、北两种缫车，按结构介绍取丝的工具。成衣的手感和产量，都与织布前的工序相连。",
    detail: "《农书·农器图谱》并记缫车、织机等用具。国家图书馆展示的南、北缫车图可以比较卷轴与支架。缫丝要从蚕茧抽丝并收卷成束，排在缫丝之后的织造才把丝线交织成布。",
    observe: "认识图里的卷轴、支架和丝路，再与宋元丝衣上可见的经纬、密度和光泽对应。图谱重点是工具，穿衣姿态和裁剪要另看成衣或人物图。",
    social: "农学著作把不同地区的经验放在一起，便于技术整理和传播。丝织消费同时依赖养蚕、缫丝、织造和后续裁缝，各工序背后都有劳动者。",
    context: "这里按元人撰作年代入线，国家图书馆书目另列清代刻本。古籍图谱记录编者所见的形式，未给出每种工具覆盖哪些村镇或使用者怎样穿衣。",
    sources: [
      ["中国国家图书馆 · 宋元纺织史与《王祯农书》南北缫车图", "https://memory.nlc.cn/topic/resource/136"],
      ["中国国家图书馆 · 《王祯农书》馆藏传本著录", "https://memory.nlc.cn/topic/resource/130"],
    ],
  },
];

;
const worldBridgeEntries = [
  {
    id: "ajanta-attendant-dress", year: 525, date: "约5世纪中叶—6世纪中叶 · 代表性壁画", region: "south-asia", place: "印度马哈拉施特拉 · 阿旃陀第1、17窟",
    groups: ["labor", "daily", "ceremony"], status: ["ordinary"], wearer: "佛教故事场景中的端花侍从、沐浴侍者和摊贩",
    evidence: "石窟壁画、摹本与服饰图像研究", title: "阿旃陀壁画里的侍者怎样穿衣",
    summary: "端花侍从穿深褐条纹上衣，沐浴场景的侍者围红条纹短衣、包头巾。市场人物又出现短下衣和系腰的布片。",
    detail: "阿旃陀第1窟中的观音菩萨图绘有托花盘的侍从，另一个沐浴场景里的侍者在短围腰衣上加薄披布。第17窟的须大拿太子本生故事中，可见腰间固定叠裹布和斟油的摊贩。上衣在一些服务场合经过缝制，下身则可只围一段布。",
    observe: "先对应人物手中的花盘、油勺和服装，再看条纹、包头、腰部固定和下摆留出的动作空间。",
    social: "服装帮助看画的人辨认持物、随侍和市井交易等角色。即便都是服务性工作，呈礼和体力活动也可用不同衣式来表现。",
    context: "年代采用印度考古局对这一批主要壁画的概括，单幅的断代仍有不同解释。画面让衣式和穿法可辨，具体面料、鞋履与真实穿衣的普及程度未定。",
    sources: [
      ["印度考古局 · 阿旃陀石窟与代表性壁画断代", "https://asi.nic.in/pages/WorldHeritageAjantaCaves"],
      ["英迪拉·甘地国家艺术中心数字档案 · 第17窟壁画摹本", "https://ignca.gov.in/Asi_data/49964.pdf#page=60"],
      ["英迪拉·甘地国家艺术中心数字档案 · 阿旃陀侍从和市民穿戴图像研究", "https://ignca.gov.in/Asi_data/7697.pdf#page=69"],
    ],
  },
  {
    id: "borobudur-wrap-and-gift", year: 835, date: "8—9世纪 · 婆罗浮屠建造期", region: "southeast-asia", place: "印度尼西亚 · 中爪哇婆罗浮屠",
    groups: ["daily", "labor", "ceremony"], status: ["ordinary", "affluent"], wearer: "浮雕中穿短围衣的劳动者，以及向僧侣等递送布匹的施者",
    evidence: "石刻浮雕、被覆基座的旧照片与图像研究", title: "在中爪哇，布能围在身上，也能作为布施",
    summary: "浮雕让人从腰带、短围衣和并拢的布褶看穿法。基座的布施场景则保留了双手送衣或送布的动作。",
    detail: "研究者从中爪哇的寺庙浮雕辨认出腰系短围衣，可见于不同职业和活动中的人。婆罗浮屠隐蔽基座关于行为与果报的浮雕，还表现了衣布作为赠物的场景，施者和受者的身份组合并不单一。",
    observe: "比较贴腰围裹的布缘和人物手中折起的布。观察递出物品的手势、站坐位置以及身上其他饰件，再考虑图像里的身份关系。",
    social: "一块布能够充当方便活动的贴身衣，也能由家庭、个人或贵族赠送给僧侣等人。宗教故事把布的社会价值放进日常物资交换的语境。",
    context: "石刻表现布片轮廓与身体动作，纤维、染色和每个人的财力难以确定。寺庙叙事使用当时熟悉的形象，人物的真实姓名和穿衣频率没有记录。",
    sources: [
      ["联合国教科文组织世界遗产中心 · 婆罗浮屠建筑群与浮雕", "https://whc.unesco.org/en/list/592/"],
      ["Jiří Jákl · 早期中爪哇浮雕中的腰间围衣", "https://revue-archipel.fr/pdfnumeros/ARCHIPEL91%282016%29.pdf#page=190"],
      ["印尼《Walennae》考古期刊 · 婆罗浮屠基座布施图像研究", "https://doi.org/10.24832/wln.v20i1.530"],
    ],
  },
  {
    id: "zion-yucca-sandal", year: 900, date: "约700—1100年 · 普韦布洛一至二期", region: "americas", place: "北美西南 · 今美国犹他州锡安地区",
    groups: ["labor", "daily", "community"], status: ["unknown"], wearer: "祖先普韦布洛社群的制鞋者与穿用者",
    evidence: "出土编鞋、纤维鉴定与遗址年代", title: "丝兰纤维怎样编成耐走的尖头鞋",
    summary: "丝兰叶纤维先捻成绳线，再交织成尖头鞋。标本让人看清鞋的外形、捻线方向和编织纹理。",
    detail: "锡安国家公园所藏编号ZION 2382是一只相对完整的鞋。馆方辨认出Z向捻绳和平纹编织，横向织线在鞋面上更显眼。与附近同出的遗物一起判断，年代约为公元700至1100年。",
    observe: "看尖头的外缘怎样收拢，比较鞋面上细密的横线和绳股拧转的纹路。外形和编法可对应实物，上衣及其他配戴需另寻证据。",
    social: "从丝兰取纤维、制绳再编鞋需要时间和手艺。合宜的鞋底在有仙人掌和荆刺的路面上保护脚掌，适合采集、探访和其他往来。",
    context: "约定年代来自器物风格和出土伴随物。只有一只鞋，鞋带系法、原穿用者和走过的路线未定。",
    sources: [
      ["美国国家公园管理局 · 锡安馆藏丝兰尖头编鞋 ZION 2382", "https://www.nps.gov/zion/learn/historyculture/artifacts.htm"],
      ["史密森尼美国印第安人博物馆 · 西南地区其他丝兰编鞋残片", "https://americanindian.si.edu/collections-search/object/NMAI_277911"],
    ],
  },
  {
    id: "york-needlebound-sock", year: 950, date: "约930—975年 · 出土层位", region: "europe", place: "英国约克 · 铜门街（Coppergate）",
    groups: ["daily", "labor"], status: ["unknown"], wearer: "英格兰与斯堪的纳维亚文化交会时期约克的穿用者",
    evidence: "出土羊毛袜、针法和染料鉴定", title: "鞋里的羊毛袜曾经被补过",
    summary: "袜子用带眼的单针把短段毛线一道道套结。脚踝边保留茜草染出的红色窄边，脚部有补缀迹象。",
    detail: "约克考古机构的铜门街发掘在住宅后部找到一只羊毛袜。单针套结把线穿过先前的线圈，制成连环的网状结构。馆方记录袜身其余部位未检出染料。红边可能是收口，也可能是更长袜筒的一段。",
    observe: "看细密的交连线圈如何延伸到袜口，再找局部针迹改变处。若外面穿低帮皮鞋，袜口颜色便可能露在鞋沿上方。",
    social: "羊毛袜能隔开脚掌和皮鞋。磨损后的补缀延长了小件衣物的使用时间，针法也提供了观察约克与北海地区人员、器物和工艺往来的线索。",
    context: "袜子可以对应出土年代，穿过它的人、原来配的鞋和头戴何物未留存。近似工艺见于斯堪的纳维亚，单靠针法无法确定在哪里制作。",
    sources: [
      ["约克考古机构 · 羊毛袜馆藏记录 1309", "https://www.collections.yorkarchaeologicaltrust.co.uk/s/collections/item/124898"],
      ["约克考古机构 · 铜门街羊毛袜的补缀与红袜口", "https://www.collections.yorkarchaeologicaltrust.co.uk/files/original/129064/GB2837-PUB-IND-012-Celebrating-Jorvik_web.pdf#page=32"],
      ["约克考古机构 · 铜门街出土纺织品技术报告", "https://www.collections.yorkarchaeologicaltrust.co.uk/files/original/74494/GB2837-PUB-AY-17-05_Textiles-Cordage-and-Raw-fibre-from-16-22-Coppergate_Penelope-Walton.pdf#page=140"],
    ],
  },
  {
    id: "igbo-ukwu-bast-cloth", year: 1100, date: "1027—1180年 · 被测织片的校正年代", region: "africa", place: "尼日利亚东南部 · 伊博乌库",
    groups: ["labor", "community", "ceremony"], status: ["unknown"], wearer: "加工纤维和使用织物的伊博乌库社群，穿衣身份未详",
    evidence: "织物碎片、电子显微图与加速器质谱测年", title: "把榕树内皮和拉菲棕榈叶织成布",
    summary: "显微图显示，工匠会把榕属植物的韧皮纤维捻合，也会将拉菲棕榈的叶纤维平铺织入。部分布片与铜器同存。",
    detail: "大英博物馆所藏两段残片都能辨出不同植物纤维的痕迹。内树皮纤维先分成束、捻成可织的线，部分棕榈叶纤维保留平扁形态。一段织物直接测年落在11至12世纪，研究者认为可能接近器物最后一次包裹或覆盖的时期。",
    observe: "在原报告的显微图里辨认圆束状的捻线和平展叶纤维，再比较织片上较紧密和较疏松的部位。",
    social: "织工可以因地选择树木和棕榈等原料。把布拿来包裹珍重的器物也需要制作、取用和保存的工序，说明织物的社会用途超出穿戴本身。",
    context: "保留的是与器物共存的织片，日常衣物的长度、裁剪、鞋帽和包裹前是否穿用仍无法确定。被测纤维的年代也不能直接套给同出的所有铜器。",
    sources: [
      ["McIntosh 与 Cartwright · 伊博乌库织物测年与纤维鉴定，图5、8—10", "https://doi.org/10.1007/s10437-022-09502-9"],
      ["大英博物馆研究资料库 · 伊博乌库新一轮发掘", "https://britishmuseum.iro.bl.uk/entities/publication/740f59b3-3ff0-4adb-ac5b-7665789f99b4"],
    ],
  },
  {
    id: "kaitorete-maori-fibres", year: 1420, date: "15世纪初 · 遗址碳十四年代", region: "oceania", place: "奥特亚罗瓦／新西兰南岛 · 坎特伯雷卡伊托雷特沙嘴",
    groups: ["labor", "daily", "community"], status: ["unknown"], wearer: "卡伊托雷特沙嘴毛利聚落中的编织者，具体穿用人群未详",
    evidence: "出土炭化纤维残片、织作结构与碳十四测年", title: "一段炭化细编物留下毛利披衣的线索",
    summary: "曾经起火的庇护所保存了一批编物。一段织得细密的残片可能来自披衣、围腰衣或肩披。",
    detail: "遗址出土物可见单对纬线绞编，即毛利语 whatu aho pātahi。两根横线轮换绞绕纵向纤维，组成密度不一的织面。部分残片上还保留附着在底布上的条状纤维，做法可与后来披衣上的垂饰对读。",
    observe: "看纤维如何绕过下一根纵线、相邻横排隔多远，以及另加的条束从哪里固定。相似的手工动作可用于软衣片和较硬的生活用具。",
    social: "在沿海聚落，熟悉植物纤维的人把准备材料的经验用到席、袋和可能的衣片上。早期细绞编的保存也让后代织作者能从实物追踪南岛社群的技术。",
    context: "这里的年代主要对应遗址。炭化残片显示工艺和密度，服装原样、具体纤维种属和佩戴者未能逐件确定。",
    sources: [
      ["Jacomb 等 · 卡伊托雷特15世纪毛利织物原始报告", "https://www.jstor.org/stable/20707228"],
      ["Ngāi Tahu · 发掘参与者和织作者对出土编物的说明", "https://ngaitahu.iwi.nz/assets/Documents/TeKaraka64.pdf#page=34"],
      ["新西兰国家博物馆 Te Papa · 毛利 whatu 绞编的结构示意", "https://collections.tepapa.govt.nz/topic/3630"],
    ],
  },
  {
    id: "qilakitsoq-layered-skins", year: 1475, date: "约1475年 · 墓葬与皮料测年", region: "americas", place: "格陵兰西北部 · 乌马纳克附近基拉基措克（Qilakitsoq）",
    groups: ["daily", "community", "ceremony", "childhood"], status: ["unknown"], wearer: "西北格陵兰因纽特社群的女性与儿童",
    evidence: "成套皮衣、软靴、下葬位置与碳十四测年", title: "内外皮衣、袜与软靴怎样一起穿",
    summary: "冷干环境保存了皮制带兜帽上衣、裤、皮袜和软靴。穿用位置和皮料让寒地衣物的层次可辨。",
    detail: "发掘者在两座墓里记录了外层、内层和少数中间层上衣，以及成组的皮裤、软靴（kamiks）和袜。鉴定发现竖琴海豹、环斑海豹、驯鹿和鸟类皮料。成衣和随葬附加皮料的位置可以分别核对。",
    observe: "从靠身内衣看到外套，再找裤缘、袜筒和皮靴如何重叠。以缝合部位、毛面和皮革面辨认分层，避免把其中一件衣物当成全套。",
    social: "获得并加工不同动物皮料、细心缝合和保养全套装束，是应对当地气候和移动需求的生活技术。墓中另放皮衣和护符，则见于当地葬仪与对死后路途的想象。",
    context: "墓里主要保存女性和儿童的服装，皮料与衣物搭配可追溯到个体。其他季节、男性服式和格陵兰各地的穿法仍需各自核对。",
    sources: [
      ["格陵兰国家博物馆 · 基拉基措克衣物与葬俗", "https://en.nka.gl/museum/exhibitions/new-people-the-thule-culture/qilakitsormiut/"],
      ["Claus Andreasen · 基拉基措克考古原报告，表3", "https://tidsskrift.dk/meddrgroenland_man_soc/article/download/146585/189804/321882#page=10"],
      ["Gerda Møller · 基拉基措克衣物测绘与皮料研究", "https://doi.org/10.7146/mog-ms.v12.146586"],
    ],
  },
];

;
const modernBridgeEntries = [
  {
    id: "bygrave-cycling-skirt", year: 1896, date: "1895—1896年 · 英美专利", region: "europe", place: "英国 · 伦敦布里克斯顿",
    groups: ["daily", "fashion"], status: ["unknown"], wearer: "骑自行车出行的女性",
    evidence: "女式骑车裙专利原图与说明书", title: "用抽绳提起骑车裙的裙摆",
    summary: "伦敦裁缝艾丽斯·路易莎·拜格雷夫设计了能调节裙长的骑车裙。骑行时收起前后裙摆，下车后可以重新放长。",
    detail: "专利图把普通裙和膝下裤画在同一套搭配里。裙摆前后的提绳沿布面引到腰间，由夹件固定。裙子可以保持传统站立轮廓，也能腾出腿部活动空间。专利未限定面料，同期骑车裙可见较结实的毛织物。",
    observe: "将图二和图三并排看，留意鞋、裤腿和裙边怎样随抽绳的位置露出或盖住。主要改变集中在裙摆，鞋帽不属于专利设计。",
    social: "自行车为一些女性提供了独立出行的手段。能升降的裙摆让骑车者在踏车和下车后采用不同的轮廓，也把穿衣规范和身体活动的关系变成了具体的裁缝问题。",
    context: "1895年为专利记载的英国授权年，1896年为美国授权年。专利是一种设计证据，无法据此估计销量、消费者阶层或普及率。",
    sources: [
      ["美国专利原始扫描 · 拜格雷夫女式骑车裙 US555428A", "https://patents.google.com/patent/US555428A/en"],
      ["史密森尼美国国家历史博物馆 · 骑车裙、广告与照片", "https://americanhistory.si.edu/explore/exhibitions/object-project/online/bicycles/sport-corset"],
    ],
  },
  {
    id: "chichibu-meisen-kimono", year: 1935, date: "20世纪第二个四分之一 · 藏品断代", region: "east-asia", place: "日本 · 埼玉县秩父",
    groups: ["daily", "fashion"], status: ["unknown"], wearer: "购买日常和服的都市女性",
    evidence: "秩父銘仙和服实物与传统织染工艺", title: "大众和服织出醒目的大格纹",
    summary: "一件秩父銘仙和服用蓝、白、红、赭和粉等色织出三角与矩形。熟悉的交叠衣式可以采用当时流行的抽象设计。",
    detail: "大都会艺术博物馆将此件标为絣染丝织物。銘仙（meisen）产业有利用价格适中的丝线织衣料的传统。维多利亚与艾尔伯特博物馆记录了邻近织造城镇以型纸把防染糊印上纱线的工序。",
    observe: "先看衣身一整块块色面，再沿接缝看不同布片怎样组成长袖和直身衣。穿着时前片交叠、腰部用带收束，平置的馆藏只保留和服本件。",
    social: "20世纪上半叶，较便于生产的图案丝织物让一部分城市中产女性可以买到颜色鲜明的时装和服。素料与几何花色也可以经由同一套服装裁剪走入成衣消费。",
    context: "这件藏品断代较宽，1935年用于排序。馆方并未鉴定本件生产用的全部机具，无法确认哪位消费者穿过或配了哪种腰带和鞋。",
    sources: [
      ["大都会艺术博物馆 · 多色格纹秩父銘仙和服 2018.563", "https://www.metmuseum.org/art/collection/search/648218"],
      ["维多利亚与艾尔伯特博物馆 · 日本銘仙织染工艺田野记录", "https://www.vam.ac.uk/blog/news/japanese-meisen-dyeing"],
    ],
  },
  {
    id: "daqing-quilted-oilfield-jacket", year: 1962, date: "20世纪60年代初 · 馆藏使用年代", region: "china", place: "中国 · 黑龙江大庆油田",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "大庆油田钻井工人，实物为王进喜所用",
    evidence: "棉工服、铝制安全帽与油田历史照片", title: "井场工人穿竖绗棉服、戴铝盔",
    summary: "大庆钻井工人王进喜使用过蓝色斜纹面的棉工服。密集的竖绗把外布、棉絮与衬布固定在一起。",
    detail: "铁人王进喜纪念馆保留棉工服上衣，馆员记录外用蓝色斜纹布、里用白布，上衣有数十道竖向绗线。馆中另有王进喜在井上工作用的铝制安全帽，档案照片还可见寒冷天气里的皮帽和厚棉衣。",
    observe: "近看纵线怎样穿过衣面的多层材料。再比较棉服的厚实轮廓和硬质帽壳，分别对应保暖、耐磨和头部防护。",
    social: "东北野外钻井常遇到寒冷和高强度作业。工装的用料、缝法和防护件由工作环境决定，留有泥迹并多次使用的实物也帮助理解产业早期的装备与劳动记忆。",
    context: "档案中的棉服、铝盔和皮帽来自不同实物或照片。具体哪一天、哪个工序怎样整套搭配仍须另查现场记录。",
    sources: [
      ["铁人王进喜纪念馆 · 馆员讲解与棉工服实物影像", "https://www.xinhuanet.com/20260721/74816346bc2f46cdb119b0168d9802a4/c.html"],
      ["中国石油 · 大庆油田历史陈列馆档案照片", "https://www.cnpc.com.cn/syzs/dzqk/202401/ac24096dbe724a8b9c487ef16ab53bfd/files/46726ded9a824f38b8752dffc1584fc8.pdf#page=22"],
      ["共产党员网 · 纪念馆所藏王进喜的铝盔", "https://www.12371.cn/2021/05/17/ARTI1621216413128270.shtml"],
    ],
  },
  {
    id: "jogbra-athletic-support", year: 1977, date: "1977年 · 原型与初创记录", region: "americas", place: "美国 · 佛蒙特州",
    groups: ["daily", "fashion"], status: ["unknown"], wearer: "跑步者与参加体育运动的女性",
    evidence: "早期运动内衣实物、原型回忆和经营档案", title: "为跑步动作做一件专用内衣",
    summary: "1977年，跑步者和服装设计者合作制作了 Jogbra 原型。早期产品用宽弹力带与贴合结构提供跑动时需要的支撑。",
    detail: "史密森尼收藏的资料记录了丽莎·林达尔、波莉·帕尔默·史密斯与欣达·施赖伯的设计过程。初期试样借用已有的运动护具，量产款将弹性边带和织物本体结合，有些版本在正面把标签缝成可放钥匙的小袋。",
    observe: "对照早期实物的肩带、下缘弹性宽带和正面的标签袋。设计重点在运动时的贴合与收纳，而开合结构和纤维配方随型号而变。",
    social: "慢跑流行与女性体育参与扩大，让原来没有合适商品的穿用者成为设计的发起者。跑步内衣随之从个体的缝改尝试进入成衣市场。",
    context: "1977年标注设计起点。馆藏具体成衣与企业文档有各自的日期，这里并读原型、量产和使用条件。",
    sources: [
      ["史密森尼美国国家历史博物馆 · JogBra 量产衣物", "https://avpreservation.si.edu/object/nmah_1461431"],
      ["史密森尼档案中心 · Jogbra 企业与设计档案 NMAH.AC.1315", "https://sirismm.si.edu/EADpdfs/NMAH.AC.1315.pdf"],
    ],
  },
  {
    id: "sars-era-protective-clothing", year: 2003, date: "2003年 · 研发与调配档案", region: "china", place: "中国 · 上海与香港",
    groups: ["labor"], status: ["ordinary"], wearer: "2003年抗击非典期间的医护及相关工作人员",
    evidence: "东华大学防护纺织品研制档案与香港物资记录", title: "连体服进入医护工作现场",
    summary: "2003年的工作防护开始更受社会关注。档案分别记录连体防护服、隔离袍和配用的面罩、口罩等装备。",
    detail: "东华大学当年记录了两类材料，一类以机织布结合层压膜，制成衣裤相连的款式；一类使用复合非织造布制作一次性成衣。香港公开的物资数据另列隔离袍、口罩、面罩，反映供给体系中的分类。",
    observe: "比较连体衣裤与外罩袍的覆盖轮廓。衣物及面部防护件各有形态，档案资料中的款式只代表相应研发或调配场合。",
    social: "危机让服装设计、材料研制、医院岗位和物资调度发生联系。成衣是否能及时生产与到达使用单位，和新衣形制一样影响当时工作。",
    context: "同一时期的研发样服、应急装备和医院采购品可能来自不同厂商、面料与规范。每件实物的型号、来源和使用记录需分别核对。",
    sources: [
      ["东华大学 · 2003年防护纺织品研制项目档案", "https://news.dhu.edu.cn/2003/1209/c523a112862/pagem.htm"],
      ["香港特区政府 · 2003年防护装备物资记录", "https://www.info.gov.hk/gia/general/200307/09/0709184.htm"],
    ],
  },
  {
    id: "tangail-saree-heritage", year: 2025, date: "2025年 · 非遗名录记录", region: "south-asia", place: "孟加拉国 · 坦盖尔",
    groups: ["community", "ceremony", "labor"], status: ["unknown"], wearer: "坦盖尔纺织家庭与日常或庆典围披纱丽的人",
    evidence: "联合国教科文组织名录决定与申报纪录片", title: "坦盖尔手织纱丽以整幅纹布塑造穿法",
    summary: "一幅手织布可以在腰间围拢、折褶，再将装饰明显的一端披上肩。坦盖尔的织造家庭以棉、丝或黄麻制作纱丽。",
    detail: "名录记录巴萨克与乔拉两个社区的纺织传统。纱丽的细密织地、带状边缘与地方纹样来自织造设计。申报纪录片还有备纱、染色、上浆、织造和完成整幅布的片段。",
    observe: "观看片中穿戴时边带和布端分别落在哪里。布摊平时看似重复的色线，会随褶皱与披覆重新分配到身体各处。",
    social: "纱丽参与婚礼、节日与聚会，也为织造家庭提供收入。准备纱线、上浆、织造及收尾可以由家庭成员分工完成，节庆穿着因此也能看到日常生产的延续。",
    context: "2025年为坦盖尔传统纱丽织造列入联合国教科文组织代表作名录的年份。记录所见穿法、家庭分工与用料可依场合和织造者变化。",
    sources: [
      ["联合国教科文组织 · 坦盖尔传统纱丽织造名录", "https://ich.unesco.org/en/RL/traditional-saree-weaving-art-of-tangail-02322"],
      ["联合国教科文组织 · 第20届委员会第7.b.5项决定", "https://ich.unesco.org/en/Decisions/20.COM/7.b.5"],
      ["孟加拉国国家博物馆 · 坦盖尔纱丽织造申报纪录片", "https://www.youtube.com/watch?v=0B-B9x5HzhI"],
    ],
  },
];

;
const cottonTradeEntries = [
  {
    id: "arkwright-water-frame", year: 1775, date: "约1775年 · 纺纱机馆藏断代", region: "europe", place: "英国 · 德比郡克罗姆福德",
    groups: ["labor"], status: ["ordinary"], wearer: "制衣上游的棉纺工人",
    evidence: "存世水力棉纺机", title: "四锭水力纺机能同时纺出多根棉纱",
    summary: "用滚筒牵伸棉纤维，再由纱锭加捻。水力让多个纱锭同时工作，改变了织布所需棉纱的供给。",
    detail: "科学博物馆集团保存了阿克莱特约1775年制作的一台四锭水力纺纱机。流水驱动机械，滚筒把棉条牵得更细，旋转的纱锭把纤维捻成纱。馆方认为，这可能是现存最早一批曾投入生产的同类机器。",
    observe: "顺着棉条经过的滚筒找到下方纱锭。这个节点制出经纬所需的纱，后面的兰开夏织机负责将纱织成布。",
    social: "纺纱从手工操作扩展到也能在有集中动力的厂房中分工生产。棉布大批量供给还需要机织、印染、运输和制衣配合。",
    context: "本件机器是早期机械纺纱的代表。样册和存世衣服各有出处，无法追到它当年所产的某一根纱。",
    sources: [["英国科学博物馆集团 · 阿克莱特四锭水力纺机", "https://collection.sciencemuseumgroup.org.uk/objects/co8411373"]],
  },
  {
    id: "britain-printed-muslin", year: 1840, date: "约1830年 · 馆藏断代1830—1850年", region: "europe", place: "英国 · 棉布织造与印花",
    groups: ["daily", "fashion"], status: ["unknown"], wearer: "原穿用者身份未详",
    evidence: "存世棉纱裙及织物鉴别", title: "英国印花棉裙沿用印度纹样",
    summary: "这条棉纱裙的条纹来自织造，枝叶和花卉来自印花。两种工序合在一块布上，留下英国厂家学习印度花布的痕迹。",
    detail: "织造时改变经纱疏密，让细棉布上出现深浅相间的条带。馆方认为花纹可能同时用了滚筒印花与木版印花。面料在英国织成并印花，枝蔓花卉取法英国顾客从进口印度布上已经熟悉的样式。",
    observe: "看织出的条纹与横跨条纹的印花怎样排列，再找布面的磨损和污痕，理解馆方为何判断衣裙曾被反复穿用。",
    social: "英国厂家用新设备成批生产类似花布，商人先前带来的印度棉布也改变了顾客的审美需求。一件存世裙子的磨耗，让人看到这些商贸和技术变化如何进入穿衣生活。",
    context: "馆藏说明提供制作年代与可能的印花手段。制裙者、穿用者的阶层、原配鞋帽和衣料的原棉产地未确认。",
    sources: [["英国科学博物馆集团 · 条纹印花棉纱裙 L2018-46", "https://collection.sciencemuseumgroup.org.uk/objects/co8615523/self-striped-printed-muslin-dress"]],
  },
  {
    id: "manchester-export-swatches", year: 1842, date: "1839—1845年 · 样本簿记录", region: "global", place: "英国曼彻斯特的商贸网络 · 墨西哥、巴西",
    groups: ["labor", "daily", "fashion"], status: ["unknown"], wearer: "外销纺织品的制作者、经销者与购买者，具体穿用者未详",
    evidence: "布样簿、书信节录与同代商号档案", title: "布样和书信把海外买家的需求带回英国",
    summary: "一册布样夹着涉及墨西哥与巴西纺织贸易的书信记载。小块样片可以传递布料的花色、组织和手感。",
    detail: "这册样本簿记有曼彻斯特的 Robert Turner Jr & Co 等商号，编者未确定。另存的兰沃西兄弟商号档案显示，驻里约热内卢等地的代理会寄来畅销布样，也会报告颜色、花纹与质量要求，帮英国商人选货或调整生产。",
    observe: "分开读这册布样簿和兰沃西兄弟商号的其他档案。先辨认布样与书信怎样配合，再看不同地点的买家如何左右布料选择。",
    social: "远端买家的选择可以沿着商贸网络传回织布、染色和印花环节。档案还记录兰沃西兄弟商号从巴西买入由受奴役者被迫种植的原棉。工业化供给的扩大也牵涉种植园的强迫劳动。",
    context: "兰沃西商号档案用来说明同代贸易如何运作。样本簿原编者、各布样原料产地和最终成衣去向未定。",
    sources: [["英国科学博物馆集团 · 书信及纺织品样本簿 YMS0227", "https://collection.sciencemuseumgroup.org.uk/documents/aa110064822/letter-and-textile-sample-book"], ["英国科学与工业博物馆 · 兰沃西兄弟商贸档案研究", "https://blog.scienceandindustrymuseum.org.uk/langworthy-brothers/"]],
  },
  {
    id: "lancashire-powerloom", year: 1880, date: "约1880年 · 存世织机制造年代", region: "europe", place: "英格兰兰开夏 · 达文制造、利镇工厂使用",
    groups: ["labor"], status: ["ordinary"], wearer: "使用机器织布的工人",
    evidence: "存世动力织机与博物馆生产史记录", title: "动力织机改变织布的速度与劳动",
    summary: "工厂用织机按固定规格成批织布。馆方记录，织工的收入同时取决于织出的布量和质量。",
    detail: "这台兰开夏织机约1880年由达文的 J. & R. Shorrock 制造，曾在利镇彭宁顿厂使用。织工仍要照料经线、处理纱线断裂并检查布面，车间多台机器同开时还要在噪音中沟通。",
    observe: "追踪经线从放出、交开到形成布面的过程，留意梭子引入纬线的位置。再看铆钉工装所用的耐磨布和易受力部位。",
    social: "染整、裁制和销售把布送进衣橱。耐磨工作裤与轻薄的印花裙对布料各有要求。机织扩大供给，车间一侧还要面对工时、噪音和以布匹数量、质量计酬的劳动条件。",
    context: "约1880年是此织机的制造年代，兰开夏已有更早的同类机型。展出的衣裙、工装裤与织机用来比较穿着需求和布料供给，各件之间的供货关系没有证据。",
    sources: [["英国科学博物馆集团 · 兰开夏织机 Y1971.78", "https://collection.sciencemuseumgroup.org.uk/objects/co8404973/lancashire-loom-loom"]],
  },
];

;
const historicalGapEntries = [
  {
    id: "greek-chiton-peplos", year: -445, date: "约公元前450—前440年 · 墓碑断代", region: "europe", place: "古希腊",
    groups: ["daily", "childhood", "ceremony"], status: ["unknown"], wearer: "古希腊男女，墓碑上为女孩",
    evidence: "大理石墓碑、陶俑与博物馆研究", title: "古希腊衣袍如何用布幅、别针与衣带塑形",
    summary: "佩普洛斯袍（peplos）可将布的上缘外折，在肩上固定。希顿（chiton）也利用矩形布幅，可以沿肩部多点扣合并在腰间束带。",
    detail: "大都会艺术博物馆收藏的女孩墓碑保留佩普洛斯袍侧边自然敞开的样子。此类袍常用羊毛布，顶端外折形成一层垂片。希顿常以较轻的亚麻织成，肩头可用扣件固定，布边也有接缝。借腰带改变衣长和垂量，外面还可披一幅称为希玛纯（himation）的披衣。",
    observe: "先看肩部固定处与翻折的上缘，再看腰带会在哪里聚拢衣褶。女孩墓碑上没有束腰，衣料沿身体向下垂落。",
    social: "布幅、织物质量、染色和饰带都可改变同一种基本袍式的外观。男女都可穿希顿，男子图像里常见较短的式样，便于腿部活动。可以与罗马托加、南亚卷裹织物比较用布和固定的方法。",
    context: "墓碑表现的是纪念性的穿衣形象。石雕能够说明衣褶与敞口，纤维、原色和流行范围须和其他史料合看。",
    image: photo("greek-chiton-peplos", "古希腊大理石墓碑上的女孩抱着鸽子，未束带的佩普洛斯从肩头垂下，侧面敞开", "大都会艺术博物馆 · 27.45 · 公共领域"),
    sources: [
      met(252890, "古希腊女孩大理石墓碑 27.45"),
      ["雅典国家考古博物馆 · 佩普洛斯、希顿与陶俑 NAM 3959", "https://www.namuseum.gr/en/monthly_artefact/goddess-or-nymph-clad-in-peplos-immortal-and-never-aging-thanatos-kai-giraos-hesiod-theogony-1-305/"],
      ["大都会艺术博物馆 · 古希腊服饰类型与穿法", "https://www.metmuseum.org/en/essays/ancient-greek-dress"],
    ],
  },
  {
    id: "southern-northern-dynasties-dress", year: 528, date: "5—6世纪 · 南朝砖画与528年北魏墓葬", region: "china", place: "中国 · 南京西善桥、北魏元邵墓",
    groups: ["court", "daily", "ceremony"], status: ["affluent", "official"], wearer: "南朝墓画借魏晋高士表达身份，北魏陶俑表现侍从",
    evidence: "西善桥南朝画像砖、元邵墓侍从陶俑", title: "高士的宽袍与北魏侍从的袴褶",
    summary: "南朝墓中的竹林七贤有长袍、宽袖和垂带。北魏墓中侍从的短衣、裤装、右衽与小冠展示了不同服式如何组合。",
    detail: "西善桥墓以模印砖拼出席地而坐的高士。看阮籍的长袍、山涛挽起的袖子和阮咸的垂带，可以理解后世如何描绘魏晋风度。中国国家博物馆所藏元邵墓陶俑戴束发小冠，上身右衽，下配裤装。袴褶原有便于活动的短衣与裤，进入中原后也可做成宽袖、宽裤的官吏常服。",
    observe: "先比较袖口、衣长和腰间系束，再比较人物的姿势与角色。席地的高士与侍立的人采用不同衣样，冠帽也有区别。",
    social: "宽袍垂带在南朝墓室里表达高士形象。北魏后期的冠服变化同时吸收了中原的冠式与衣襟，以及适应骑乘、劳作等活动的裤装。袴褶也可能进入日常公务。",
    context: "砖画制作晚于图中多位魏晋人物，陶俑随葬表现侍从。两件遗物适合比较造型与场合，南北各地的实际穿用还要依具体遗物辨别。",
    sources: [
      ["南京博物院 · 西善桥竹林七贤与荣启期砖画", "https://www.njmuseum.com/en/collectionDetails?id=465"],
      ["中国国家博物馆 · 北魏元邵墓侍从陶俑与袴褶服", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/t20211111_252106.shtml"],
    ],
  },
  {
    id: "renaissance-tailored-doublet", year: 1580, date: "约1580年 · 另参约1620年的上衣实物研究", region: "europe", place: "西欧 · 合身男式上衣",
    groups: ["fashion", "daily"], status: ["affluent"], wearer: "上层男子，包括进行击剑训练的人",
    evidence: "大都会馆藏上衣与服装三维复原论文", title: "合身男式上衣的裁片、衬垫与纽扣",
    summary: "到16世纪后期，裁缝可用分片、填垫和密排扣件让上衣贴合身体，并做出前腰凸出的轮廓。",
    detail: "约1580年的上衣（馆藏名 Jerkin）用皮革、丝、麻和棉制作，胸背和袖子有填衬，前腰向外凸出。按约1620年V&A馆藏上衣所做的实物研究，裁缝还可将数十片衣料与内衬缝成一件衣，在前襟用成排的手缝扣眼和纽扣控制闭合。",
    observe: "沿前襟看扣件如何逐点固定，再找腰线、袖子的弧度与衬垫造成的体积。把剪裁出来的形状和填衬后来增加的体积分开看。",
    social: "复杂裁剪依赖熟练裁缝、版样和量身试穿。带绣纹的上衣还可兼顾体面和身体活动，馆方推测约1580年的这件适用于绅士的击剑练习。",
    context: "两件上衣各有用途和年代。此类合体剪裁在欧洲经历数百年的演变，复杂裁片也与其他地区多种成衣方法长期并存。",
    image: photo("renaissance-tailored-doublet", "约1580年的西欧男式短上衣，躯干与袖部可见成排填衬缝线，腰部呈立体轮廓", "大都会艺术博物馆 · 29.158.175 · 公共领域"),
    sources: [
      met(23241, "约1580年西欧夹衬上衣 29.158.175"),
      ["卡尔玛库尔基、皮特曼 · V&A藏约1620年男式上衣的裁片与三维复原", "https://doi.org/10.1080/00404969.2024.2374924"],
    ],
  },
  {
    id: "elizabethan-farthingale-ruff", year: 1592, date: "约1592年 · 《迪奇利肖像》断代", region: "europe", place: "英国 · 伊丽莎白一世宫廷",
    groups: ["court", "fashion", "ceremony"], status: ["royal"], wearer: "伊丽莎白一世及宫廷正式肖像中的穿着者",
    evidence: "女王肖像、版画与博物馆对结构的研究", title: "宫廷裙撑和拉夫领如何扩大礼服轮廓",
    summary: "女王肖像中，裙撑从腰胯处托开裙面，褶叠的拉夫领围住颈部，衬垫让肩臂显得宽阔。",
    detail: "《迪奇利肖像》的浅色珠饰礼裙有宽阔裙面、窄腰、膨出的袖子和蕾丝领。同期图像及王室服饰资料可帮助识别法式裙撑、紧身上身与拉夫领。内穿的结构支撑外层布料，使腰胯和肩颈有不同的轮廓。",
    observe: "从脖子周围的一圈褶领看到胸腰，然后找裙面从胯部向外撑开的起点。与同时期定陵的宽袍或晚明寿像并读，比较不同宫廷怎样安排布面与身体的关系。",
    social: "宫廷礼服把珍珠、金线、蕾丝和裁缝工艺组合成可见的排场。女王正式肖像也用衣裙占据的空间与姿势表达权威。",
    context: "画家对身体比例和礼服细节有取舍。画中看不到裙撑的用料、支架层数与束衣内部，实际穿法须参考同代其他资料。",
    sources: [
      ["英国国家肖像馆 · 伊丽莎白一世《迪奇利肖像》 NPG 2561", "https://www.npg.org.uk/collections/search/portrait/mw02079/Queen-Elizabeth-I-The-Ditchley-portrait"],
      ["福尔杰莎士比亚图书馆 · 伊丽莎白一世衣橱与法式裙撑版画", "https://folgerpedia.folger.edu/Elizabeth_I:_Then_and_Now_exhibition_material#Elizabeth.27s_Wardrobe"],
      ["莎拉·本达尔《Fashion Theory》 · 法式裙撑的结构重建", "https://doi.org/10.1080/1362704X.2019.1603862"],
    ],
  },
  {
    id: "early-qing-gendered-dress", year: 1672, date: "1645年政令 · 1672年墓葬", region: "china", place: "中国 · 顺治朝与江西九江",
    groups: ["court", "daily", "ceremony"], status: ["affluent", "official", "unknown"], wearer: "清初文武军民及仍使用前朝衣物的命妇",
    evidence: "顺治朝《清实录》、万黄氏墓所出衣裙及织款", title: "清初易服与汉族女装的延续",
    summary: "清初剃发易服重塑了男子的发式和冠服。康熙年间下葬的万黄氏仍有明代衣裙随葬，给观察女装延续留下了实物。",
    detail: "顺治二年（1645）《清实录》记载了剃发与改换衣冠的政令。男子在正式场合依身份改用新式冠服，日常也可见袍、褂等搭配。九江万黄氏墓志题1672年，墓中却有女单衣和罗裙，并出带明代官营织造款识的头巾。中国丝绸博物馆据此将随葬服饰判为明末遗存。",
    observe: "把命妇衣、裙分件穿用的结构拿来与清初袍服对读。再区分衣物制作时间、可能使用的时间与墓葬年代。",
    social: "发式与冠服牵涉政权对身份秩序的要求。家庭、丧葬和女性生活中也可能延续旧有衣物或款式。清代女性衣着因族群、身份、场合和地方不同，还会继续变化。",
    context: "“男从女不从”是后世常用的概括。读史时应分别核查政令适用对象、地方实践、衣物断代与随葬背景。万黄氏是命妇，墓中服饰只反映一个有具体出土环境的案例。",
    sources: [
      ["《清实录》卷十七 · 顺治二年六月", "https://zh.wikisource.org/zh-hans/清實錄/世祖章皇帝實錄/卷十七"],
      ["中国丝绸博物馆 · 万黄氏墓女单衣、罗裙和明代织款", "https://www.chinasilkmuseum.com/gskt/info_319.aspx?itemid=27787"],
      ["故宫博物院 · 王翚等《康熙南巡图》卷", "https://www.dpm.org.cn/collection/paint/228301.html"],
    ],
  },
  {
    id: "nineteenth-century-mens-suit", year: 1810, date: "约1805—1815年 · 三件套馆藏断代", region: "europe", place: "英美服装传统 · 此套产地为英国或美国",
    groups: ["fashion", "ceremony"], status: ["unknown"], wearer: "男式礼服的穿用者，原主未详",
    evidence: "同料黑羊毛三件套、格拉斯哥博物馆男装藏品", title: "素色羊毛怎样成为正式男装的选择",
    summary: "一套早期19世纪男装用未饰绣的黑羊毛呢制成外套、背心和及膝裤，以剪裁、垫衬和合身效果表现正式感。",
    detail: "殖民地威廉斯堡博物馆所藏三件套保留包布扣、贴体袖、裁片与胸肩填垫。到19世纪前半叶，日常男装也更多用贴腿长裤或直筒裤，及膝裤仍可用于一些宫廷礼仪。与18世纪刺绣丝绸礼服同看，可以追踪面料、外套与裤型怎样分阶段变化。",
    observe: "先看黑羊毛表面和同色的包布纽扣，再找胸肩内的垫衬与袖子的弧形。对比及膝裤的束扣和稍后伸到脚踝的裤腿。",
    social: "部分欧洲及跨大西洋城市的正式男装把身份表达更多放在好面料、量体裁剪和整洁穿戴上。所谓“男性大放弃”是对这一长期改变的历史概括，彩色背心与宫廷礼服仍有各自的场合。",
    context: "三件成套的搭配在17世纪已有先例。这件具有黑羊毛的早期藏品同时保留了旧式膝裤，能展示过渡中的一种选择。",
    sources: [
      ["殖民地威廉斯堡博物馆 · 1805—1815年黑羊毛三件套 2016-79,A-C", "https://emuseum.colonialwilliamsburg.org/objects/100776/suit"],
      ["格拉斯哥博物馆 · 1800—1850年欧洲男装藏品", "https://collections.glasgowmuseums.com/mwebcgi/mweb?request=record%3Bid%3D534120%3Btype%3D801"],
      ["荷兰国立博物馆 · 三件套与17世纪服装传统", "https://id.rijksmuseum.nl/200106749"],
    ],
  },
  {
    id: "singer-lockstitch-machine", year: 1851, date: "1851年专利 · 1870年代家用推广", region: "americas", place: "美国 · 波士顿与家用缝纫机市场",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "在工场制衣或在家缝补的劳动者",
    evidence: "1851年专利模型、早期重型机器与家庭机型广告", title: "缝纫机怎样从制衣工场进入家庭",
    summary: "胜家早期重型机器用直针与梭子做出锁式线迹。商业机型适于工场反复缝制，后来的家用机和宣传材料也展示了家庭市场。",
    detail: "史密森尼所藏1851年专利模型表现了垂直缝针与往复梭结构，上下两股缝线互锁。部分早期商用机附脚踏装置，操作者可用双手导布。19世纪70年代家庭机型的宣传册体现了机器从工场扩展到住家制衣与修补。",
    observe: "找直针、梭道、进布位置与动力部件。动力织机把纱织成布，缝纫机则把裁好的布片连到一起。",
    social: "机器加快了重复缝边的工作，可把缝纫纳入批量成衣生产。家庭也可用它自行裁衣或延长衣物寿命，劳动者仍须负责量体、裁片、导布和处理线头。",
    context: "胜家是锁式线迹走向商业化的实例之一，机器缝纫的成形还有多位发明者和企业参与。早期商用机与稍后的家用机价格、体量和用途有差异。",
    image: photo("singer-lockstitch-machine", "1851年胜家缝纫机专利模型，铸铁机体架在木台上，可辨机针、线轴与后方齿轮", "Harold Dorwin 摄 · 史密森尼美国国家历史博物馆 TE.T06054 · CC0 1.0"),
    sources: [
      ["史密森尼美国国家历史博物馆 · 胜家1851年专利模型 TE.T06054", "https://americanhistory.si.edu/collections/object/nmah_1071133"],
      ["维基共享资源 · 胜家专利模型原图与 CC0 许可", "https://commons.wikimedia.org/wiki/File:Singer_Sewing_Machine_Patent_Model,_No._8,294,_1851.jpg"],
      ["英国科学博物馆集团 · 1851年设计的早期胜家商业用机 1892-135/1", "https://collection.sciencemuseumgroup.org.uk/objects/co8635979/"],
      ["史密森尼美国国家历史博物馆 · 约1878年胜家家用缝纫机宣传册", "https://americanhistory.si.edu/collections/object/nmah_322532"],
    ],
  },
  {
    id: "perkin-mauveine", year: 1856, date: "1856年专利 · 1862—1863年成衣", region: "europe", place: "英国 · 染化工业与服装市场",
    groups: ["fashion", "labor", "daily"], status: ["unknown"], wearer: "购买染料或染色衣物的商家及消费者，裙衣原主未详",
    evidence: "珀金档案和苯胺紫染色的丝裙、上衣", title: "苯胺紫怎样把新颜色带进衣料市场",
    summary: "1856年珀金取得苯胺紫染料专利。科学博物馆集团保存了用这种染料染过的丝裙和上衣，可见实验室配方如何成为穿得出的颜色。",
    detail: "珀金研究煤焦油工业所产的苯胺，发现生成的紫色可用来染丝，并组织生产与销售。馆藏丝裙及上衣制作于1862—1863年，说明合成染料进入了当时的成衣和面料供应。",
    observe: "留意图中紫色集中在丝织物上，再区分染样、布料和成衣。纤维吸收染料的能力、织物光泽和长期褪色都会影响今日所见。",
    social: "合成染料产业扩大了颜色选择。随着更多染料工艺能批量生产、成本下降，鲜明的颜色有机会进入更广的消费市场。早期丝织成衣同时保留了原有的面料成本和时尚门槛。",
    context: "这套衣服能说明苯胺紫实际用于染衣，购买者的收入、销量及不同地区何时普及，需要当地商品档案追查。",
    sources: [
      ["英国科学博物馆集团 · 1862—1863年苯胺紫丝裙和上衣", "https://collection.sciencemuseumgroup.org.uk/objects/co67835/silk-skirt-and-blouse-dyed-with-perkins-mauve-aniline-dye"],
      ["英国科学与工业博物馆 · 珀金实验记录、专利与染色样本", "https://blog.scienceandindustrymuseum.org.uk/worlds-first-synthetic-dye/"],
    ],
  },
  {
    id: "gandhi-khadi", year: 1921, date: "1921年倡议 · 1928年纺织图像", region: "south-asia", place: "印度 · 泰米尔纳德邦、萨巴尔马蒂等地",
    groups: ["labor", "daily", "community"], status: ["ordinary", "unknown"], wearer: "甘地、独立运动参与者和手工纺织社群",
    evidence: "印度官方档案、1928年版画与传统织布记录", title: "卡迪布怎样成为印度独立运动的穿着",
    summary: "甘地倡导以手纺纱、手织布穿在身上，并抵制外来机织布。穿一件卡迪布衣服可以让个人穿用与村落劳动、政治选择相连。",
    detail: "在这一运动中，卡迪布（khadi）常指以纺车手纺棉纱再手织成的布。1921年甘地在马杜赖改用简朴的卡迪布围裹下装。印度国立现代艺术馆所藏1928年版画描绘其在萨巴尔马蒂使用纺车，1931年伦敦圆桌会议资料又记下他穿围裹布、披巾和凉鞋的装束。",
    observe: "依次辨认纺车、棉纱、成幅织布和穿好的围裹下装。把衣服的简单外观同棉布背后的纺织劳动联系起来。",
    social: "公开纺纱和穿手织布让抵制进口与支持本地生产成为日常可见的行动。参与者把民族独立诉求和对乡村生计的关切穿在身上。",
    context: "甘地的穿法和版画是一种有年代的政治形象。卡迪布可以裁成不同衣物，运动中的穿用者也有地区、性别与职业上的差别。",
    sources: [
      ["印度政府新闻信息局 · 马杜赖1921年穿衣选择及卡迪布运动", "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1661264&lang=2&reg=48"],
      ["印度国立现代艺术馆 · 穆库尔·戴1928年甘地纺纱版画（藏品1479）及1931年穿衣记录", "https://ngmaindia.gov.in/pdf/Art-Journal-and-BAPU.pdf#page=14"],
      ["英国维多利亚与阿尔伯特博物馆 · 手纺纱与手织卡迪布", "https://www.youtube.com/watch?v=9OHbJQ90hfY"],
    ],
  },
];

;
const modernGapEntries = [
  {
    id: "nylon-stockings-postwar", year: 1958, date: "1955—1962年 · 长袜藏品断代", region: "americas", place: "美国 · 加利福尼亚州洛杉矶",
    groups: ["daily", "fashion"], status: ["unknown"], wearer: "购买战后合成纤维成衣的消费者",
    evidence: "史密森尼尼龙长袜、大都会艺术博物馆尼龙睡衣与纺织企业档案", title: "从薄长袜到睡衣，尼龙进入衣橱",
    summary: "一双浅褐色薄长袜标明全尼龙。袜身针织得轻薄，袜口和趾部却采用更牢实的组织。",
    detail: "史密森尼馆藏长袜有双层罗纹袜口、顺腿收形的细密袜身和加厚袜趾。大都会艺术博物馆另藏1955年的尼龙印花睡衣。美国哈格利博物馆留存的杜邦资料还记录，涤纶成衣在战后以少皱、易清洗等特性进入市场。",
    observe: "沿同一双长袜从袜口看到袜趾，比较组织密度和透光感。印花睡衣则让人看到合成纤维也可做成宽松、色彩鲜明的衣面。",
    social: "化学工业为成衣业提供了不同于蚕丝、棉和毛的新原料。抗皱和易照料成为厂商的卖点，也反映了家庭洗衣、晾晒与熨烫所需的劳动。",
    context: "长袜和睡衣为美国馆藏个案。尼龙是聚酰胺，涤纶是聚酯，两者的吸湿、耐磨和抗皱表现还取决于纱线、织法与整理。",
    sources: [
      ["史密森尼美国国家历史博物馆 · 全尼龙长袜 2003.0248.001", "https://americanhistory.si.edu/collections/object/nmah_1216109"],
      ["大都会艺术博物馆 · 西尔维娅·佩德勒尼龙睡衣", "https://www.metmuseum.org/art/collection/search/158856"],
      ["哈格利博物馆与图书馆 · 战后涤纶成衣及生产照片档案", "https://www.hagley.org/research/news/hagley-vault/week-marks-milestone-history-textiles"],
    ],
  },
  {
    id: "shanghai-military-ceremony-1963", year: 1963, date: "1963年5月5日 · 授旗现场", region: "china", place: "中国 · 上海市人民委员会大礼堂",
    groups: ["labor", "ceremony"], status: ["official"], wearer: "参加命名授旗仪式的军官与官兵",
    evidence: "命名大会新闻照片、同期报道与授衔史料", title: "公开授旗场合的制式军装",
    summary: "命名大会照片记录了授旗者与受旗队列的服装。相近外形的军服通过帽式、领肩和佩用标志显出角色差异。",
    detail: "《人民日报》同期报道列出了大会的参加者和授旗者。中国军网转载了许世友授旗的照片。1955年首次授衔档案可帮助理解此前启用的军衔标志制度。",
    observe: "从上衣领部和肩部看军服的结构，再比较画面中人物承担的职责。黑白照片可辨轮廓，对标志小纹样与面料颜色的判断较有限。",
    social: "军装把军队职务带入面向各界代表的正式仪式。并读同期校园和工业劳动照片，可以看到公共礼仪与日常活动对着装提出的不同要求。",
    context: "照片和报道锁定仪式背景。全身对照里的人物为同代类型复原，衣色、鞋履和军衔细节需另证。",
    sources: [
      ["中国军网 · 1963年上海命名大会授旗照片", "https://photo.81.cn/tsjs/2014-05/28/content_5921388_11.htm"],
      ["《人民日报》1963年5月8日第1版 · 命名大会原报道转存", "https://cn.govopendata.com/renminribao/1963/05/08/1/"],
      ["上海科技党建 · 1955年首次实行军衔制史料", "https://www.shkjdw.gov.cn/c/2014-07-08/493248.shtml"],
    ],
  },
  {
    id: "shanghai-campus-labor-1964", year: 1964, date: "1964年 · 校史照片", region: "china", place: "中国 · 上海海运学院",
    groups: ["labor", "daily"], status: ["unknown"], wearer: "参与校园建设的学生",
    evidence: "上海海运学院学生建设游泳池的校史照片及题签", title: "学生参加校园建设时怎样穿衣",
    summary: "1964年，学生参加学校第一个游泳池的建设。档案把校园衣着放回需要动手劳动的现场。",
    detail: "上海海事大学保存了校史影像，题签指明参与者是当时上海海运学院相关专业的学生。校史照片为校园建设提供具体时地，全身对照用宽松裤腿和可挽起的袖口表现活动需要。",
    observe: "把照片中的人物姿势与衣袖、裤腿看在一起。再将复原的卷袖衬衣同同代军服和工装比较，分辨衣服为动作留出空间的办法。",
    social: "学生的校园生活也包括建设公共设施。劳动场合的动作和耐用需求，使普通衣服同时承担上课之外的用途。",
    context: "校史资料确定集体活动，纤维成分、常用鞋式、个人姓名与是否统一穿着仍需另外核对。复原的衣色和鞋履是示意。",
    sources: [
      ["上海海事大学校史照片 · 1964年学生建设第一个游泳池", "https://scm.shmtu.edu.cn/photo/2022/0627/c10549a176092/page.htm"],
    ],
  },
  {
    id: "jeans-tee-youth", year: 1970, date: "1970年 · 馆藏牛仔裤购入时间", region: "americas", place: "美国 · 新泽西州",
    groups: ["daily", "fashion", "youth", "childhood"], status: ["ordinary"], wearer: "买下并改穿这条牛仔裤的七年级学生",
    evidence: "捐赠者保存的牛仔裤、同捐衣物与穿用回忆", title: "牛仔裤和白T恤成为青少年的日常搭配",
    summary: "一名学生买下打折牛仔裤后，随着身体长高加长裤脚，并在磨损处缝上彩色布补丁。她把裤子和白色T恤、球鞋或凉鞋搭配。",
    detail: "史密森尼保存了这条经穿用者多次改动的 Wrangler 牛仔裤。蓝牛仔布保留相近工装的结实质感，修缮和改裤脚又留下了个人选择。美国时装技术学院博物馆的牛仔展也记录了战后青年文化和1970年代后期欧洲品牌推动的风格变化。",
    observe: "沿裤脚找拼接增量，再看彩色布补丁盖住磨损或形成装饰的位置。与早期铆钉工装裤并读，可比较出厂时的加固和穿用后的改动。",
    social: "牛仔裤离开单一劳动场景，在战后青年市场、银幕和音乐文化中取得新意义。原属贴身穿着类型的T恤，与工装出身的牛仔裤组合后，也成为展现个人趣味的便装。",
    context: "1970年是这位捐赠者购买裤子的年份。搭配取自个人回忆和同时捐出的衣物，不能据此估计不同国家或学校的普及程度。",
    sources: [
      ["史密森尼美国国家历史博物馆 · 1970年购入并改穿的牛仔裤 CS.306097.001", "https://www.si.edu/object/trousers%3Anmah_360593"],
      ["美国时装技术学院博物馆 · Denim: Fashion’s Frontier 展览研究", "https://www.fitnyc.edu/museum/exhibitions/denim.php"],
    ],
  },
  {
    id: "diqueliang-polyester", year: 1976, date: "1960—1970年代 · 1976年上海石化一期投产", region: "china", place: "中国 · 上海金山、浙江玉环等地",
    groups: ["daily", "fashion"], status: ["ordinary"], wearer: "购布做衣或购买成衣的城市与乡村家庭",
    evidence: "化纤工程档案、县志销售记录和布票制度文件", title: "布票年代，挺括的“的确良”多了一种选择",
    summary: "涤纶及含涤纶的混纺织物被用于衬衫等日常衣物。化纤布进入商店时，不同地方和不同货品的收票办法各有变化。",
    detail: "“的确良”常指涤纶织物或涤棉混纺布。看成衣时，平服的领面、袖口和门襟能呈现这类料子的挺括感。上海石化一期工程1976年投产，装置中包括涤纶生产。玉环县志另记，1962年化纤布初上市时按棉布收票，后来减到三折收票。",
    observe: "把厚实的棉布、较平整的涤棉衬衫和布票一起读。购衣选择也取决于票额、价格、售卖品种及穿着时的体感。",
    social: "合成纤维生产增加了衣料供给。易打理、外观挺整的款式与人们对新式日常衣服的期待有关。1983年商业部通告把棉花增产和化纤工业发展并列为市场纺织品供给更充裕的背景。",
    context: "玉环三折收票记录针对当地化纤布，不能套用到所有称作“的确良”的产品。1980年国务院文件还明确涉及按票供应的棉纱、棉布、混纺品及部分化纤布。",
    sources: [
      ["上海石化 · 一期工程投产与涤纶装置记录", "https://spc.sinopec.com/spc/about/ffzlc/2026/6/I1521115529123725312.shtml"],
      ["《玉环县志》 · 化纤布销售与收票记载", "https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web3202/site/attach/0/65e471a245504a34b23679341a0d434b.pdf#page=357"],
      ["北京市人民政府转发 · 国发〔1980〕170号统购统销政策文件", "https://www.beijing.gov.cn/zhengce/zfwj/zfwj/szfwj/201905/t20190523_70330.html"],
      ["《国务院公报》 · 商业部关于棉布、絮棉敞开供应的通告", "https://www.gov.cn/gongbao/shuju/1983/gwyb198324.pdf#page=27"],
    ],
  },
  {
    id: "waterproof-breathable-city", year: 1980, date: "约1980年 · 早期实物；延伸至当代", region: "americas", place: "美国 · 户外装备与都市服装设计",
    groups: ["daily", "fashion"], status: ["unknown"], wearer: "户外运动者与采用机能外衣的都市通勤者",
    evidence: "现代艺术博物馆防雨外套实物、极地装备馆藏与技术档案", title: "防水透气外壳从户外进入城市穿搭",
    summary: "约1980年的防雨外套已经用到薄膜与尼龙的复合材料。相似的外壳结构后来也用于街头外衣和日常通勤。",
    detail: "纽约现代艺术博物馆收藏 Banana Equipment 的 Gore-Tex 外套，材料记录为膨体聚四氟乙烯薄膜复合尼龙。防雨面料让外壳尽量阻隔液态水，同时允许一定水汽逸出。剑桥极地博物馆另藏1989—1990年南极考察所用的同类材料外套。",
    observe: "看外层的覆盖范围，以及衣领、帽口、门襟和接缝如何影响遮风遮雨。比较寒地考察用的保温外套和都市常见轻外壳，区分防护层与保温层的任务。",
    social: "专业户外服装的技术与外观可以进入日常市场。骑行、步行通勤者也可能需要挡风防雨，外套的轮廓、口袋和搭配又形成都市服装风格。",
    context: "约1980年取现代艺术博物馆馆藏日期，进入城市的实例见品牌档案。这类实例不等于各地的普及率。防水透气效果随具体膜材、缝合结构与使用条件变化。",
    sources: [
      ["纽约现代艺术博物馆 · Banana Equipment Gore-Tex 外套 78.2018", "https://www.moma.org/collection/works/275418"],
      ["剑桥大学极地博物馆 · 南极考察外套 Y: 91/1/1/11", "https://www.spri.cam.ac.uk/museum/resources/teacherpackclothingobjectsfromantarctica.pdf#page=4"],
      ["GORE-TEX 品牌技术档案 · 户外装备与城市应用", "https://www.gore-tex.com/en_uk/about/50-years"],
    ],
  },
  {
    id: "shanghai-television-worker-1982", year: 1982, date: "1982年 · 照片拍摄年代", region: "china", place: "中国 · 上海电视机厂",
    groups: ["labor", "daily"], status: ["ordinary"], wearer: "上班途中及厂区活动的电视机厂职工",
    evidence: "安德烈亚·耶莫洛拍摄的工厂通勤与食堂照片", title: "电视机厂职工的上班穿着",
    summary: "照片组从去工厂上班与在食堂用餐两个场景记录职工的日常。同一类便于动作的外衣可以出现在车间以外的厂区生活。",
    detail: "摄影师安德烈亚·耶莫洛于1982年在上海拍摄电视机厂职工。全身对照用翻领短外套、直筒长裤和低帮平底鞋表现一类通勤装。将厂区不同场合的照片并读，可更清楚地看到职工日常衣着中较稳定的轮廓。",
    observe: "先看上衣开合、衣长和裤脚。区分在上班路上可看见的衣服与实际操作机器时可能需要的专用装备。",
    social: "工作单位的生活也包括进出厂门、在厂内吃饭和同事交往。这些场景让工装风的朴素短衣与街市购买的成衣在同一城市里并存。",
    context: "照片提供场景和人物群体线索，纤维配方、统一着装规定和具体鞋面鞋底需另证。全身图未指定照片中的个人。",
    sources: [
      ["布里奇曼图片档案 · 上海电视机厂职工上班照片 ANJ11852059", "https://www.bridgemanimages.com/en/jemolo/workers-going-to-work-at-the-television-factory-shanghai-china-1982-photo/photograph/asset/11852059"],
      ["布里奇曼图片档案 · 同厂食堂的职工照片 ANJ11852024", "https://www.bridgemanimages.com/en-US/jemolo/canteen-for-workers-in-the-television-factory-shanghai-china-1982-photo/photograph/asset/11852024"],
    ],
  },
  {
    id: "business-casual-workwear", year: 1995, date: "1995年起 · 2017年企业公告及2022年研究", region: "east-asia", place: "日本 · 东京企业案例；另参远程办公研究",
    groups: ["labor", "daily", "fashion"], status: ["unknown"], wearer: "可以根据行业、岗位和场合调整着装的办公人员",
    evidence: "企业着装规则、东京政府职场指南与远程办公实验", title: "从西装领带到可以混搭的办公衣着",
    summary: "东京一家商社1995年设置周五便装日，2017年又明确鼓励把牛仔衣物纳入较得体的休闲穿搭。办公室穿衣规则随行业和场合而变。",
    detail: "伊藤忠商事公告记录了从少戴领带到鼓励更多休闲搭配的过程。东京都职业指南也指出，在资讯技术与设计行业，T恤和牛仔裤可作为日常工作服。2022年一项远程办公实验比较了工作服、家居服和正式上装配休闲下装三种组合。",
    observe: "从外套、领口和裤子拆开看。一套衣服可以保留衬衫的正式感，也能搭棉质休闲裤或牛仔裤。视频办公实验还把镜头内外的衣物分别作为比较对象。",
    social: "衣着是否合适，由客户接待、工作内容、办公室文化和雇主规则共同决定。远程会议增加了居家与办公场合交叠的机会，着装规范也随具体任务调整。",
    context: "1995年是企业个案的起点。指南和实验覆盖各自的行业或参与者，不能将时间顺序读作所有岗位的统一着装方向。",
    sources: [
      ["伊藤忠商事 · 1995年周五便装规则与2017年调整记录", "https://www.itochu.co.jp/en/news/press/2017/1194365_1672.html"],
      ["东京都 · 就业指南中的工作着装说明", "https://www.tdh.metro.tokyo.lg.jp/english/faq/working/style.html"],
      ["纽约州立大学研究档案 · 远程工作者衣着随机实验 DOI:10.5465/amd.2021.0081", "https://researchconnect.suny.edu/en/publications/enclothed-harmony-or-enclothed-dissonance-the-effect-of-attire-on/"],
    ],
  },
  {
    id: "kantamanto-used-clothing", year: 2024, date: "2024年 · 市场调查与回收项目记录", region: "africa", place: "加纳 · 阿克拉坎塔曼托市场",
    groups: ["labor", "daily", "fashion"], status: ["ordinary"], wearer: "购买二手服装的人、经营者与修衣工",
    evidence: "联合国环境规划署市场访谈与当地废纺收集项目档案", title: "二手衣开包后，进入衣橱或成为废纺",
    summary: "跨国运来的旧衣在市场开包、分拣。不少衣物在清洗、修补或改做之后重新出售，无法利用的部分需要另外收运和处置。",
    detail: "联合国环境规划署2024年与市场相关人员讨论二手衣供应链的实地调查。当地的 The Or Foundation 同年记录了废纺收集项目，从市场集中收运一部分无法再用的旧衣，送至指定堆置场。衣物能否再穿，取决于布面、磨损程度、缝口和改做的成本。",
    observe: "跟着一件衣服看开包分拣、修补重售和作为废纺移走的不同去向。标签可提供成分线索，衣服实际还能穿多久需要看布面和各处接缝。",
    social: "旧衣提供较可负担的穿衣选择，也给本地零售、洗涤和裁缝创造工作。快消费提高了废纺处置的压力。与拉纳广场制衣条目并读，可以看到不同地点分别承担生产与废弃处置的成本。",
    context: "这是加纳一处市场的调查和项目。拉纳广场与本市场用于比较成衣生命周期的不同环节，个别衣包与具体制衣工厂的关系需要追溯记录。",
    sources: [
      ["联合国环境规划署 · 二手纺织品贸易项目及2024年坎塔曼托田野调研", "https://www.unep.org/en/circularity-and-used-textile-trade-project"],
      ["The Or Foundation · 坎塔曼托废纺收集项目启动记录", "https://theor.org/newsroom/epr-fund-update-celebrating-launch-kanta-keepers-waste-collection-program"],
    ],
  },
];

;
const us1970Sources = {
  jeans: ["史密森尼美国国家历史博物馆 · 1970年购入的牛仔裤 CS.306097.001", "https://www.si.edu/object/trousers%3Anmah_360593"],
  postalRules: ["美国邮政署历史部门 · 邮递员制服沿革及1973年照片", "https://about.usps.com/who/profile/history/pdf/letter-carrier-uniform-overview.pdf#page=5"],
  postalPhoto: ["美国邮政署 · 1973年邮递员档案照片", "https://uspsblog.com/the-power-of-postal-uniforms/"],
  airline: ["旧金山机场博物馆 · 1972年布兰尼夫制服 2016.166.012–.013", "https://www.sfomuseum.org/exhibitions/flight-patterns-airline-uniforms/gallery"],
  airlineDress: ["北得克萨斯大学纺织服装藏集 · 1972年布兰尼夫针织裙衣", "https://texashistory.unt.edu/ark:/67531/metadc1637337/"],
  halstonMet: ["大都会艺术博物馆 · 1972年霍尔斯顿衬衫裙 1993.351a, b", "https://www.metmuseum.org/art/collection/search/80821"],
  halstonFit: ["美国时装技术学院博物馆 · 衬衫裙实物 82.193.4 与剪裁研究", "https://exhibitions.fitnyc.edu/blog-ysl-halston/menswear-halston-ultrasuede/"],
  halstonSmithsonian: ["史密森尼美国国家历史博物馆 · 霍尔斯顿第704号衬衫裙", "https://americanhistory.si.edu/collections/object/nmah_360823"],
};

const us1970Wardrobe = {
  id: "us-1970s",
  label: "美国1970年代初 · 学生、邮递员、空乘与时装消费者",
  period: "1970—1973年",
  place: "美国多地",
  basis: "购穿回忆、制式档案和馆藏实物 · 同国近年",
  note: "1970年购入的补丁牛仔裤、1973年获准采用的邮递短裤，以及1972年的航空制服和设计师衬衫裙放在一起，能看到耐穿、气候、岗位辨识与消费偏好怎样影响同代着装。四人的衣物来源和场合各异，站姿与搭配细节据史料范围补足。",
  figures: [
    {
      role: "ordinary", roleLabel: "青少年日常", title: "穿补丁牛仔裤的新泽西学生", entry: "jeans-tee-youth",
      datePlace: "1970年购入 · 美国新泽西州", occasion: "校园年龄阶段的日常穿着",
      material: "耐磨的牛仔布留下反复穿用的痕迹。她用彩色布块补住部分磨损，也保留了自己选择的装饰。",
      wearing: "按捐赠者回忆，用白T恤配牛仔裤。裤脚加长是为适应继续长高，原裤保存了改动的位置。",
      headFeet: "捐赠记录提到球鞋配袜或穿凉鞋。画中采用球鞋一类样式，鞋色、发型和鞋带补作时代示意。",
      evidence: "捐赠者于1970年就读七年级时在折扣中买到这条裤子，并向馆方讲述她的搭配。人物容貌与具体衣鞋配色为复原选择。",
      sources: [us1970Sources.jeans],
    },
    {
      role: "official", roleLabel: "公共岗位 · 制式工装", title: "改穿夏季短裤的邮递员", entry: "us-postal-shorts-1973",
      datePlace: "1973年 · 美国邮政署", occasion: "夏日沿街投递",
      material: "用耐日常穿用的素面织物表现蓝色衬衫与蓝灰色短裤。原照片不提供纤维鉴定或配比。",
      wearing: "短袖衬衫收入及膝短裤，露出及膝黑袜。袖章帮助居民识别邮递员，短裤适合热天的户外步行。",
      headFeet: "档案照片可见深色有檐帽，帽前编号是制度身份线索。1972年底起可选择是否佩帽，深色低鞋的皮料、系合与鞋底为复原补足。",
      evidence: "美国邮政署记录1973年男子夏季短裤配及膝黑袜的许可，并留有当年影像。短裤色调、饰边和徽章小图样用近似方式表现。",
      sources: [us1970Sources.postalRules, us1970Sources.postalPhoto],
    },
    {
      role: "ordinary", roleLabel: "服务职业 · 品牌制服", title: "穿蓝色裤装组合的布兰尼夫空乘", entry: "braniff-blue-pant-1972",
      datePlace: "1972年 · 美国布兰尼夫国际航空", occasion: "执飞期间的客舱服务",
      material: "轻薄Qiana尼龙构成蓝色衣裙。绿、蓝等色的几何纹沿衣面分布，裁出的宽裤能保留流动感。",
      wearing: "短袖高领裙衣搭宽腿裤。航空公司让几种裙长、裤式和同色附件能互相搭配，既让乘客认出职员，也给岗位着装添了变化。",
      headFeet: "同系列配套浅口跟鞋有博物馆说明。复原采用同色鞋并露出发型，单人配饰和鞋跟高度按馆藏组合示意。",
      evidence: "机场博物馆展出了1972年蓝色裤装系列实物，另有相近成衣馆藏记录。头发、鞋码和具体航班场合为复原选择。",
      sources: [us1970Sources.airline, us1970Sources.airlineDress],
    },
    {
      role: "affluent", roleLabel: "设计师成衣消费", title: "穿合成仿麂皮衬衫裙的消费者", entry: "halston-ultrasuede-1972",
      datePlace: "1972年 · 美国霍尔斯顿设计", occasion: "日间出门与社交穿搭",
      material: "浅棕色Ultrasuede合成仿麂皮有细绒质感，也可机洗。柔软的色面让领、袖与裙摆的线条更容易辨认。",
      wearing: "尖领、袖口和前排扣借用衬衫结构，下摆略向外张，以同料腰带收束。配件可以随日间社交场合更换。",
      headFeet: "露出发型与中性浅口跟鞋作为1970年代搭配示意。鞋跟的高度、鞋面和发型未与馆藏裙衣一同确认。",
      evidence: "三家博物馆保有这类成衣，能核对布面、开合和同料腰带。此处表示设计师成衣所面向的消费场合，人物财力和具体生活经历未见记录。",
      sources: [us1970Sources.halstonMet, us1970Sources.halstonFit, us1970Sources.halstonSmithsonian],
    },
  ],
};

const us1970Entries = [
  {
    id: "braniff-blue-pant-1972", year: 1972, date: "1972年 · 制服系列", region: "americas", place: "美国 · 布兰尼夫国际航空",
    groups: ["labor", "fashion"], status: ["ordinary"], wearer: "布兰尼夫国际航空客舱乘务员",
    evidence: "航空公司制服实物与机场博物馆策展研究", title: "尼龙裙衣和宽腿裤组成航空制服",
    summary: "布兰尼夫国际航空采用亮蓝色组合制服。短袖裙衣、宽腿裤和配件可以随成套方案搭配。",
    detail: "埃米利奥·普奇为扩大的波音727机队设计了1972年蓝色裤装系列。实物保留短袖、高领或方领等方案，裙衣用轻质Qiana尼龙。机场博物馆记录了带纹样边缘的裙式衣与短裤或宽腿裤的组合，还包括配色浅口跟鞋和可双面穿用的外套。",
    observe: "比较上身的纯色区和裙边图样，再看宽裤怎样从裙衣下伸出。多层结构改变了同组制服的轮廓。",
    social: "航空公司利用设计师成衣和醒目的颜色建立品牌辨识。客舱制服也体现了当时服务工作、旅客观感和时尚传播之间的联系。",
    context: "此处取1972年系列中的一套组合。其他年份、航线和岗位的衣物另有款式，穿用者逐项如何搭配须以现场记录为准。",
    sources: [us1970Sources.airline, us1970Sources.airlineDress],
  },
  {
    id: "halston-ultrasuede-1972", year: 1972, date: "1972年秋 · 成衣推出", region: "americas", place: "美国 · 霍尔斯顿成衣设计",
    groups: ["fashion", "daily"], status: ["unknown"], wearer: "购买设计师日装的消费者",
    evidence: "具名设计师成衣实物与馆方剪裁记录", title: "仿麂皮做成可机洗的衬衫裙",
    summary: "美国设计师霍尔斯顿用Ultrasuede合成仿麂皮制作日间连衣裙，以衬衫结构和同料腰带重新组合外轮廓。",
    detail: "这款衬衫裙于1972年秋推出。美国时装技术学院博物馆记录了利落的尖领、带双扣的长袖袖口、胸前以下的排扣和略向外张的裙摆。史密森尼藏同款米色成衣，前身开合并带同料系带。",
    observe: "找衬衫式的领、门襟和袖口，再看腰带怎样改变裙身的宽松程度。同一件衣物能随腰线和配件改变穿着效果。",
    social: "合成仿麂皮和可机洗特性进入设计师日装，让新材料同时具备照料方便与时装消费的意义。与同年代牛仔裤修补记录并读，也能看到不同消费者对衣物的投入和利用方式。",
    context: "馆藏能核对材料和剪裁。购买者预算、出门场合、鞋帽和配饰组合仍须逐件另证。",
    sources: [us1970Sources.halstonMet, us1970Sources.halstonFit, us1970Sources.halstonSmithsonian],
  },
  {
    id: "us-postal-shorts-1973", year: 1973, date: "1973年4月起 · 夏季制服规则", region: "americas", place: "美国 · 美国邮政署",
    groups: ["labor", "daily"], status: ["ordinary", "official"], wearer: "在户外投递的邮递员",
    evidence: "制服条例沿革与1973年邮递员原照片", title: "夏天的邮递制服允许穿及膝短裤",
    summary: "1973年美国邮政署允许男性邮递员夏天穿及膝短裤和及膝黑袜，之后女邮递员也有自己的短裤与长袜组合。",
    detail: "制度规定，男性于4月获准选择及膝短裤配黑色及膝袜。三个月后，女性可选择短裤配深蓝及膝袜。1972年底起，符合制服辨识要求的职员可选择是否佩帽。当时的蓝衬衫采用新邮政署鹰形徽章。",
    observe: "把帽章、袖章、裤腿和长袜拆开比较。制服更换了下装长度，其他标识仍帮助居民辨认公共服务岗位。",
    social: "沿街派送需要在高温环境下长时间走动。制度逐步放宽衣服的覆盖范围，同时保留能辨认职员的约定。",
    context: "许可与档案照片分别说明可穿的组合与当年一次穿着实例。照片中成衣的具体纤维配比和鞋履型号仍待查。",
    sources: [us1970Sources.postalRules, us1970Sources.postalPhoto],
  },
];

;
const songPeddlerChildrenSource = ["克利夫兰艺术博物馆 · 李嵩《婴戏货郎图》", "https://www.clevelandart.org/art/1963.582"];
const songGardenChildrenSource = ["台北故宫博物院 · 传苏汉臣《秋庭戏婴图》及馆方衣饰释读", "https://digitalarchive.npm.gov.tw/Collection/Detail/34?dep=P"];
const songPrinceDressSource = ["《宋史》卷151《舆服三》 · 皇太子冠服", "https://zh.wikisource.org/wiki/宋史/卷151"];
const songPrinceInvestitureSource = ["《宋史》卷039《宁宗本纪》 · 嘉定二年册礼", "https://zh.wikisource.org/zh/宋史/卷039#嘉定二年"];
const songPrinceYouthSource = ["南宋李心传《建炎以来朝野杂记》 · 宁宗皇太子", "https://upload.wikimedia.org/wikipedia/commons/4/42/NCL-9900009179_%E5%BB%BA%E7%82%8E%E4%BB%A5%E4%BE%86%E6%9C%9D%E9%87%8E%E9%9B%9C%E8%A8%98_%E5%9B%9B%E5%8D%81%E5%8D%B7%2C%E6%A0%A1%E5%8B%98%E8%A8%98%E4%BA%94%E5%8D%B7_v.2.pdf#page=152"];

const songChildrenWardrobe = {
  id: "song-children",
  shortLabel: "宋代",
  label: "宋代儿童 · 乡间、庭院与宫廷",
  period: "12世纪院画至1212年",
  place: "南宋乡间题材、庭园与临安宫廷",
  basis: "两种儿童生活画面 · 一份冠服制度",
  note: "两幅画与册礼文献相隔数十年。从左到右对读乡间活动、富足庭院的姊弟游戏和少年皇太子受册。庭园姊弟的生活场景可见其所享用的衣饰与器物，二人的家世无定论。皇太子一身按礼制描绘，适合和儿童便服比较穿用场合。",
  figures: [
    {
      role: "ordinary", roleLabel: "乡间儿童", title: "遇见货郎的孩子",
      datePlace: "1212年 · 南宋乡间题材",
      occasion: "在户外走动和玩耍",
      entry: "song-peddler-children",
      material: "短衣用无明显花纹的浅褐色粗布表现。画上能辨认衣形和系束，确切布种和色泽无实物可查。",
      wearing: "交叠的短衣束在腰间，下搭松裤、收拢脚口。短衣摆和宽松下装让孩子跑跳、蹲起时更容易活动。",
      headFeet: "简束头发。图中的深色低口布鞋补足全身展示，画中多个孩子的足部细节各异。",
      evidence: "李嵩署年册页描绘货郎靠近几个孩子的情节。复原综合孩童轮廓，补了布的粗细、衣色、系束细节和鞋。家世、年龄与日常衣橱未详。",
      sources: [songPeddlerChildrenSource],
    },
    {
      role: "affluent", roleLabel: "富足庭院的女童形象", title: "在秋庭游戏的姐姐",
      datePlace: "12世纪院体画 · 秋日庭院",
      occasion: "与弟弟在庭院拨玩枣磨",
      entry: "song-autumn-garden-children",
      material: "浅花纹白衫配白色暗花裤，领口、袖口带红褐缘。纤维与花纹工艺据绘画无法检定，复原取细织物质感。",
      wearing: "交领长袖衫搭宽松长裤。衫裤有活动余量，边饰和花样也显示家庭游戏时可以穿得整齐精致。",
      headFeet: "双鬟搭青、红发带及玉钗和珠饰，参照馆方释读。米色低口布履的鞋帮和用料为推测。",
      evidence: "传苏汉臣《秋庭戏婴图》描绘一对姊弟专心游戏。庭园、玩具、衣饰提示物质条件较好。站姿、足部和衣料纹样细部为复原，具体家族未详。",
      sources: [songGardenChildrenSource],
    },
    {
      role: "affluent", roleLabel: "富足庭院的幼童形象", title: "穿对襟罩衫的弟弟",
      datePlace: "12世纪院体画 · 秋日庭院",
      occasion: "与姐姐在庭院拨玩枣磨",
      entry: "song-autumn-garden-children",
      material: "红地金色纹样罩衫配白色印花裤。金色仅据画面呈色，原衣是否用真实金线或怎样施纹未明。",
      wearing: "罩衫两襟在身前相对，下搭白花宽裤。与姐姐的交领衫并看，同一院落里的衣襟、配色和花纹也会变化。",
      headFeet: "前额留一撮头发，取馆方所称的儿童发式。暗红布鞋的鞋面、鞋底与颜色为复原补配。",
      evidence: "历史绘画可辨发式、罩衫配色和花裤；衣料、鞋履与孩子的年龄、真实身份无法从画上确认。",
      sources: [songGardenChildrenSource],
    },
    {
      role: "royal", roleLabel: "皇室少年 · 册立礼", title: "受册的少年皇太子",
      datePlace: "1209年 · 临安宫廷",
      occasion: "嘉定二年皇太子册礼",
      entry: "song-crown-prince-investiture",
      material: "按礼制取红花金条纱衣、红纱裳及蔽膝，内加白花罗中单。织纹、压褶和衣料光泽为复原示意。",
      wearing: "朱明衣配革带、佩绶，形成分层衣摆；此服用于受册等正式礼仪。少年在礼仪中随身份穿戴规定服章。",
      headFeet: "按远游冠制度表现青罗冠面、冠梁和红丝系带，足下为罗袜和黑舄。文献规定十八梁，图中冠梁、配件和鞋底形状均作示意。",
      evidence: "《宋史》记录1209年册礼及冠服通制。李心传记赵询此前移居东宫时仍是十余岁的少年。全身是据礼制推复，容貌、个别礼服实物与现场细节未见证据。",
      sources: [songPrinceDressSource, songPrinceInvestitureSource, songPrinceYouthSource],
    },
  ],
};

const songChildrenEntries = [
  {
    id: "song-autumn-garden-children", year: 1160, date: "12世纪 · 苏汉臣活跃时期", region: "china", place: "中国 · 宋代秋日庭院题材",
    groups: ["childhood", "daily"], status: ["affluent"], wearer: "绘画中的庭院姊弟",
    evidence: "传苏汉臣《秋庭戏婴图》与博物院释读", title: "庭院姊弟的交领衫、对襟衫与花裤",
    summary: "衣襟、花裤和发饰让同一幅画里的两名儿童容易分辨。院中陈设、玩具和精致衣着共同呈现了相对富足的生活环境。",
    detail: "姐姐穿有红褐色缘的浅花白衫和暗花白裤，头梳双鬟。弟弟穿红地金纹对襟罩衫和浅色花裤，额前留一撮头发。厚薄、纤维、施纹工艺需要实物佐证。",
    observe: "沿姐姐交叠的领缘看向袖口，再找弟弟左右相对的前襟。两人的花裤和头发扎法也各有细节。",
    social: "画家让姊弟穿着纹样丰富、适合活动的衣服在庭院玩耍。照料儿童发式、置办衣饰和准备玩具都需要家庭投入。",
    context: "馆藏将画归于十二世纪院画家苏汉臣。家庭条件是结合画面环境作的判断，居处、姓名、绝对年龄和身份无独立记录。",
    sources: [songGardenChildrenSource],
  },
  {
    id: "song-crown-prince-investiture", year: 1209, date: "1209年 · 嘉定二年", region: "china", place: "中国 · 南宋临安宫廷",
    groups: ["childhood", "court", "ceremony"], status: ["royal"], wearer: "南宋宁宗朝受册的少年皇太子赵询",
    evidence: "纪年史料与冠服制度", title: "少年皇太子受册怎样穿戴",
    summary: "《宋史》记下赵询的册礼，又列有皇太子受册等场合所用的朱明衣、远游冠、罗袜和黑舄。",
    detail: "冠服规定包括红花金条纱衣、红裳、蔽膝与白罗中单，腰间有革带和佩绶。远游冠的梁、冠面、系带与花饰列有专门记述。赵询在册礼前已出居东宫，史料记当时仍十余岁。",
    observe: "看红衣、红裳与白色中层怎样叠加，再对读远游冠与黑舄的条文。帽、衣、腰佩和鞋组合在一起才形成正式礼装。",
    social: "受册通过当众授予名位，把皇室少年纳入继承的礼仪秩序。衣色和冠式也使他的礼仪角色能够被识别。",
    context: "受册年份与冠服通制分别有文字记载。用于全身图的冠形细节、衣料呈色、身体尺寸及站姿属于推复，日常穿戴需另找证据。",
    sources: [songPrinceDressSource, songPrinceInvestitureSource, songPrinceYouthSource],
  },
];

;
const dutchChildrenSources = {
  rural: ["荷兰国立博物馆 · 奥斯塔德《乡民在室内》", "https://id.rijksmuseum.nl/200107822"],
  city: ["美国国家美术馆 · 德·霍赫《院中的妇女与孩子》", "https://www.nga.gov/research/publications/online-editions/dutch-paintings-seventeenth-century-woman-and-child-courtyard"],
  naval: ["荷兰国立博物馆 · 《米歇尔·德·鲁伊特及家人》", "https://www.rijksmuseum.nl/nl/collectie/object/Michiel-Adriaenszoon-de-Ruyter-en-zijn-familie--1e03386afaa0c0b21fcf35a6d44fc93b"],
  orange: ["荷兰国立博物馆 · 汉内曼《奥兰治亲王威廉三世童年像》", "https://www.rijksmuseum.nl/en/collection/object/Portrait-of-Willem-III-1650-1702-Prince-of-Orange-as-a-Child--58c115b43d87f3a305756e41f994df11"],
};

const dutchChildrenWardrobe = {
  id: "dutch-children-1650s",
  shortLabel: "17世纪中叶荷兰",
  label: "17世纪中叶荷兰 · 乡民、城里孩子、将门与王家",
  period: "约1654—1662年",
  place: "荷兰共和国 · 代尔夫特等地",
  basis: "同地区近八年 · 风俗画与具名肖像",
  note: "左边两位来自日常风俗画，右边两位来自正式肖像。对照围裙、衣裙、鞋帽和饰带时，还要考虑年龄与场合。年轻男孩当时也会穿裙式衣服，奥兰治亲王的肖像就曾因此被误认成女孩。",
  figures: [
    {
      role: "ordinary", roleLabel: "乡民家庭", title: "客店里的乡民女孩", entry: "dutch-rural-child",
      datePlace: "约1656年 · 荷兰共和国", occasion: "在乡民客店场景里靠近母亲",
      material: "复原以暗红褐色、表面有织纹的厚布表现裙式衣服，围身小布表现为素布。原画不能鉴定具体纤维。",
      wearing: "用素裙式衣服和轻便的围身布表现客店日常。画中的女孩伸向母亲手里的杯子，复原改为站姿，便于跟其他孩子比较衣长。",
      headFeet: "浅色小软帽和朴素低鞋用于补足日常形象。帽边尺寸、袜和鞋的样式以及实际鞋料仍未确定。",
      evidence: "荷兰国立博物馆依据画中的穿着与身体姿势判断这群人是乡民。场景是画家安排的风俗画，孩子本人、家庭财力和衣料不能由此确认。全身站姿和鞋帽是复原选择。",
      sources: [dutchChildrenSources.rural],
    },
    {
      role: "unknown", roleLabel: "城市孩子 · 家世未详", title: "跟着女佣穿过院子的孩子", entry: "delft-courtyard-child",
      datePlace: "1658—1660年 · 荷兰代尔夫特", occasion: "在院中提着鸟笼，随女佣走动",
      material: "原画能看到棕色衣裙配白色围裙和宽白领。复原用素织物的质感补足，具体纤维和颜料无法由画面判断。",
      wearing: "围裙系在长衣裙外，白领铺在肩颈间。和同组右侧肖像相比，围裙让日常走动时容易弄脏的裙面多一层保护。",
      headFeet: "原画可见盖住浅色头发的白帽。复原所穿袜与深色低鞋是示意，足部细节需另证。",
      evidence: "美国国家美术馆对原画的说明可核对白帽、宽领、棕色衣裙和围裙。孩子同女佣穿过院子，画面没有给出孩子的家世；复原省去鸟笼并补足站姿、布料和足部。",
      sources: [dutchChildrenSources.city],
    },
    {
      role: "affluent", roleLabel: "海军将领家庭", title: "副海军上将家的安娜", entry: "dutch-naval-family-child",
      datePlace: "1662年 · 荷兰共和国", occasion: "以七岁左右的年纪进入父亲的家庭肖像",
      material: "用带轻微光泽的浅色衣料、细白领缘与袖缘表现合影装束的工整。丝质、衬里和纤维配比为复原推测。",
      wearing: "以贴合的上身和有分量的长裙呈现正式肖像中的衣着。画中安娜与兄妹同在，儿童被安排进展示家族关系和地位的全家像。",
      headFeet: "以整理过的头发和低帮深色鞋完成站立展示。原画脚部很小，鞋扣、鞋底、袜与发饰应视为示意。",
      evidence: "博物馆辨认画面小女孩为当时的荷兰副海军上将德·鲁伊特之女安娜（1655年生）。贵重感可据肖像观察，实际衣料价值和一般生活里怎么穿仍不清楚。",
      sources: [dutchChildrenSources.naval],
    },
    {
      role: "royal", roleLabel: "奥兰治家族", title: "幼年的奥兰治亲王威廉三世", entry: "william-iii-child-dress",
      datePlace: "1654年 · 荷兰共和国", occasion: "约四岁时为家族绘制正式全身像",
      material: "原画显示浅金色连身衣裙与蓝色斜带。复原采用有光泽的细织物，纤维、金色饰边的组织和珠饰用料不能从画面检验。",
      wearing: "及踝长裙式衣服外斜配蓝带，和成人式贴合上衣及短裤的组合有所区别。当时不少男孩约六岁前也穿裙式衣服，亲王的年龄和家族礼仪共同影响了肖像装束。",
      headFeet: "黑色平帽、鸵鸟羽和珠饰帽带有馆方记录。裙下深色小鞋为复原示意，鞋底和皮料不详。",
      evidence: "汉内曼的具名全身像保留了衣裙、蓝带与头饰，可据它看出奥兰治家族如何安排儿童肖像。馆方认为此画可能是家族送给亲王监护人兼亲属的礼物。具体足部、织物和自然站姿为复原补足。",
      sources: [dutchChildrenSources.orange],
    },
  ],
};

const dutchChildrenEntries = [
  {
    id: "william-iii-child-dress", year: 1654, date: "1654年 · 童年肖像", region: "europe", place: "荷兰共和国 · 奥兰治家族",
    groups: ["childhood", "court", "ceremony"], status: ["royal"], wearer: "奥兰治亲王威廉三世，当时约四岁",
    evidence: "具名站立全身肖像", title: "穿裙式礼衣的奥兰治亲王",
    summary: "亲王的长裙和斜跨蓝带与羽饰黑帽同穿。裙式衣服当时也属于低龄男孩的穿着，不能单凭长裙判断性别。",
    detail: "画家阿德里安·汉内曼于1654年描绘幼年威廉三世。馆方记录他的黑色平帽上有珠饰帽带和鸵鸟羽，也指出男孩到约六岁仍穿裙式服装的时代惯例，旧目录一度认错了画中人物。",
    observe: "比较衣裙的长度、斜带位置和帽饰。衣服哪些细节显示家族身份，哪些反映穿着者还处在幼年，可以结合另外三幅同时期画作理解。",
    social: "给幼儿绘制正式全身像，是家族维系亲缘与政治关系的方式。馆方推测此画为奥兰治家族赠亲属兼监护人布兰登堡选侯而绘。",
    context: "具名肖像提供服装轮廓与仪式性搭配。面料具体成分、穿着频率和非正式场合的衣着还需其他证据。",
    sources: [dutchChildrenSources.orange],
  },
  {
    id: "dutch-rural-child", year: 1656, date: "约1656年 · 风俗画", region: "europe", place: "荷兰共和国 · 乡民客店题材",
    groups: ["childhood", "daily"], status: ["ordinary"], wearer: "风俗画中与母亲同处客店的乡民女孩",
    evidence: "画中人物的动作、服装与馆方释读", title: "客店一角的乡民幼女",
    summary: "奥斯塔德在客店一角画出向母亲手中杯子伸手的孩子，让普通女孩的衣裙出现在日常照料的场景里。",
    detail: "荷兰国立博物馆将画中人辨认为乡民，依据包括衣着、举止和人物姿势。身量较小的孩子处在成年人围坐的室内空间，能与这一时期的湖边或街道娱乐画、家庭肖像并读。",
    observe: "看孩子怎样依偎在母亲身边，留意遮挡衣长与足部的地方。全身复原据此主要提取穿着关系与朴素轮廓。",
    social: "普通儿童往往从风俗画的家务和照料细节进入记录。画家的取景和买画者的审美，都影响人们今天看到的乡民形象。",
    context: "原作属于这一地区乡民题材。个别人物的姓名、实际衣料和鞋式仍需另证。",
    sources: [dutchChildrenSources.rural],
  },
  {
    id: "delft-courtyard-child", year: 1659, date: "1658—1660年 · 风俗画", region: "europe", place: "荷兰 · 代尔夫特",
    groups: ["childhood", "daily"], status: ["unknown"], wearer: "随女佣穿过市民住家院落的儿童",
    evidence: "风俗画原作及馆方细读", title: "穿白围裙、戴白软帽的代尔夫特孩子",
    summary: "棕色长衣、宽白领、白帽和白围裙，把一身城市儿童衣着保留在日常院落的画面里。",
    detail: "德·霍赫将孩子和提水罐、篮子的女佣并置。馆方确认孩子手里拿着鸟笼，院子近处有取水的装置。长衣外罩容易取下的围裙，勾勒出儿童穿着如何与日常活动相配。",
    observe: "先看衣裙和围裙怎样叠穿，再和正式肖像里的白领比较。白帽、围裙和领口的外形在画中更容易核对，鞋袜和面料成分仍需另证。",
    social: "院落既是住家的活动空间，也是佣工和孩子会相遇的地方。衣服记录了场合和身体活动，孩子确切属于什么家庭仍需独立材料。",
    context: "出版物将场景定位在代尔夫特城市题材。画中衣色清楚，颜料与染料不是同一种证据。",
    sources: [dutchChildrenSources.city],
  },
  {
    id: "dutch-naval-family-child", year: 1662, date: "1662年 · 有署年的家庭肖像", region: "europe", place: "荷兰共和国 · 德·鲁伊特家族",
    groups: ["childhood", "ceremony"], status: ["affluent"], wearer: "荷兰副海军上将德·鲁伊特的幼女安娜",
    evidence: "具名家庭肖像和馆方人物辨认", title: "海军将领的幼女怎样出现在全家像里",
    summary: "画家让七岁左右的安娜与家人在同画中出现。儿童衣着也成为表现家族人际关系和社会地位的一部分。",
    detail: "朱里安·雅各布松1662年的画作留有签名和日期。画面前景左为姐姐玛格丽塔，右为安娜，两人与小侄儿一起玩。儿童的身量、衣裙落褶和穿戴与周围成年亲属同框可见。",
    observe: "从画面中看儿童衣料和成年服饰的比例与装饰差别。复原选择安娜，站姿和服装细部用来帮助比较。",
    social: "德·鲁伊特在画作完成时已经是荷兰副海军上将。正式全家像把亲属关系、儿童生活和父亲的职责放在一处，并可与风俗画里的孩子对照。",
    context: "女儿的身份有馆方辨认。绘画不能直接认定鞋扣结构、面料成分、价格和一家人平时怎样穿。",
    sources: [dutchChildrenSources.naval],
  },
];

;
const qingAdolescentSource = ["威康收藏馆 · 约翰·汤姆逊《广州船户女孩》，底片684", "https://wellcomecollection.org/works/f3v7daqc"];
const qingAffluentChildSource = ["威康收藏馆 · 约翰·汤姆逊《广州女孩》，底片683", "https://wellcomecollection.org/works/vuytx8as"];
const qingOfficialChildSource = ["威康收藏馆 · 约翰·汤姆逊《官员与男孩》，底片648", "https://wellcomecollection.org/works/un85qfsm"];
const qingTigerRobeSource = ["故宫博物院 · 同治幼年夏便服原件", "https://www.dpm.org.cn/collection/embroider/231380.html"];
const qingTigerClothesSource = ["故宫博物院 · 虎头帽、虎纹套裤与虎头鞋图版", "https://www.dpm.org.cn/Uploads/File/2022/01/10/u61dbe028aecce.pdf#page=21"];
const qingBoatBabySource = ["威康收藏馆 · 约翰·汤姆逊《广州船妇与婴孩》，底片685", "https://wellcomecollection.org/works/b54u34x8"];

const qingChildrenWardrobe = {
  id: "qing-childhood-1860s",
  label: "晚清 · 广州船上、家庭照与清宫中的孩子",
  shortLabel: "19世纪中叶晚清",
  period: "19世纪60年代前后",
  place: "广州、北京",
  basis: "广州同年摄影与同代清宫童装实物",
  note: "左三位依据约翰·汤姆逊拍摄于1869年的广州照片，右侧以清宫存世童装表现幼年同治。船上生活、家庭留影与宫廷夏居各有穿衣需要。四位孩子的年龄也不同，衣长、鞋和装饰要结合年龄与场合一起看。",
  figures: [
    {
      role: "ordinary", roleLabel: "船户家庭", title: "广州船户的少女", entry: "qing-boat-family-child",
      datePlace: "1869年 · 广东广州", occasion: "船户生活中的留影",
      material: "照片上衣面呈深色。复原用靛灰粗布表现朴素衣面，纤维、织法与染色未定。",
      wearing: "参考宽袖深色上衣的轮廓，配宽松长裤。分开的上衣和裤便于抬手、跨步，在水上起居时也方便整理衣摆。",
      headFeet: "图中将头发简单束拢，配低帮布鞋。原照中的锥顶大帽戴在身旁较年长的女子头上。",
      evidence: "底片684题为广州船户女孩。馆方辨认出年长女子身旁的少女。图中独立站姿、上衣侧襟、裤脚与鞋履补足了原照看不清的全身细节。",
      sources: [qingAdolescentSource, ["纽约现代艺术博物馆 · 《船户女孩》1873年印本", "https://www.moma.org/collection/works/92520"]],
    },
    {
      role: "affluent", roleLabel: "家境较富裕（据照片推定）", title: "盛装留影的广州女孩", entry: "qing-guangzhou-girl-portrait",
      datePlace: "1869年 · 广东广州", occasion: "坐于雕花椅中留影",
      material: "原照可看衣面层次与装饰。复原用暗梅色、带柔和光泽的织料，颜色和丝质外观是推测。",
      wearing: "把照片中的宽袖上衣改作站姿观看，下配浅色宽裤。家庭留影会特意整理衣袖和发饰，表现父母愿意为孩子投入的装束。",
      headFeet: "以原照可见的发饰为据，浅色小花与装饰排列作示意。低帮布鞋的鞋面和鞋底为复原补足。",
      evidence: "馆方根据女孩的头饰与衣着推测家境较好。其姓名、家业和具体财富未定。照片是坐像，全身图中的裤长、配色与鞋也需推测。",
      sources: [qingAffluentChildSource],
    },
    {
      role: "official", roleLabel: "官员家庭", title: "与长辈同框的广州男孩", entry: "qing-mandarin-family-boy",
      datePlace: "1869年 · 广东广州", occasion: "扶椅与长辈一起留影",
      material: "影像中的长衣色调较深。图以深蓝灰外衣和较浅袖缘表现层次，原料与准确颜色未定。",
      wearing: "长衣下摆近踝，下配裤装。合影中的便装衬托正式留影的场合，孩子身上未加用来标官阶的补子。",
      headFeet: "额前发式与脑后发辫参考同代男孩穿戴，发辫长度、鞋底和鞋料以复原示意。",
      evidence: "底片题注指明官员与儿子，馆方描述男孩扶椅站立。可凭照片讨论肖像安排和长衣轮廓。男孩的姓名、官员品级、家庭经济情况和衣料未获确认。",
      sources: [qingOfficialChildSource],
    },
    {
      role: "royal", roleLabel: "皇室儿童 · 幼年同治", title: "穿虎纹夏便服的小皇帝", entry: "qing-tongzhi-tiger-robe",
      datePlace: "同治幼年 · 北京清宫", occasion: "夏季日常便服",
      material: "杏黄色菊蝶纹实地纱织面上绘虎皮纹。纱孔帮助透气，条纹是画在织物上的。",
      wearing: "圆领直身小袍，大襟向右合拢，袖端平直，两侧开裾。宫中同类套裤以带系腰。缝制尺度和较轻的料子照顾孩子的身形和暑热。",
      headFeet: "取同朝杏黄虎头式棉帽、黄缎黑滚边虎头小鞋作合配。画面把寓意护幼的虎头工艺放到孩子头脚两端。",
      evidence: "小袍确为同治幼年所穿夏便服。帽、鞋和裤参照故宫同朝童装分别复原，一次穿用是否合配及确切年龄未定，人物外貌为示意。",
      sources: [qingTigerRobeSource, qingTigerClothesSource],
    },
  ],
};

const qingChildrenEntries = [
  {
    id: "qing-tongzhi-tiger-robe", year: 1862, date: "19世纪60年代初前后 · 同治幼年", region: "china", place: "中国 · 北京清宫",
    groups: ["childhood", "youth", "daily"], status: ["royal"], wearer: "幼年同治皇帝",
    evidence: "清宫旧藏童袍、童帽、童鞋及套裤", title: "幼年同治穿过绘虎皮纹的小单袍",
    summary: "杏黄色夏衣上的虎皮纹画在精细的实地纱上。轻省的圆领小袍与虎头童帽、童鞋，一起提供儿童穿衣的形制线索。",
    detail: "故宫博物院藏同治幼年便袍长57厘米。大襟右衽、平袖、两侧开裾。织物上的菊蝶暗纹由纱织组织形成，绘虎条纹是另一道加工。",
    observe: "先看袍身和袖端，再比较衣面较平的描绘和帽鞋上凸出的虎耳、虎脸刺绣。",
    social: "宫廷制衣者用透气纱料、较小的裁剪和护幼虎纹满足儿童的日常需要。虎纹在民间也有流传，精细纱织和绣鞋反映宫中能调动的工艺资源。",
    context: "夏便服有本人穿用依据。帽鞋套裤为同治朝清宫同类物，成套穿戴和确切穿用年份未获确认。条目用同治初年的代表年份排列。",
    sources: [qingTigerRobeSource, qingTigerClothesSource],
  },
  {
    id: "qing-boat-family-child", year: 1869, date: "1869年 · 底片日期", region: "china", place: "中国 · 广东广州",
    groups: ["childhood", "youth", "daily", "labor"], status: ["ordinary"], wearer: "广州船户中的少女与婴孩",
    evidence: "同一摄影师的两张原底片与初版图注", title: "船户孩子的宽衣与照护用布兜",
    summary: "约翰·汤姆逊镜头中的少女穿深色宽衣。另一张照片中，船妇背着婴孩，布兜把孩子和照护者连在一起。",
    detail: "底片684拍到锥帽女子身旁的少女，可观察少女衣身和袖子的宽度。底片685记录一位年长船妇把婴孩背在身后。摄影师在当年图册中把照护和船上劳动联系起来。",
    observe: "比较两图中起作用的布。较宽松的衣身服务于较大孩子的活动，布兜让婴孩靠在照护者身上。",
    social: "对住在船上的家庭，营业、出行、起居和照看孩子可以发生在同一空间。服装和背负用布也需要适应照护与家庭劳动的重叠。",
    context: "由照片看得见外衣轮廓与背负方式，无法认出深色衣料的纤维和颜色。全身图采用年龄较大的孩子，补足了裤鞋及独立站姿。",
    sources: [qingAdolescentSource, qingBoatBabySource, ["英国图书馆 · 《广州船妇与孩子》及摄影师原图注", "https://searcharchives.bl.uk/catalog/040-003228229"]],
  },
  {
    id: "qing-guangzhou-girl-portrait", year: 1869, date: "1869年 · 底片日期", region: "china", place: "中国 · 广东广州",
    groups: ["childhood", "youth", "daily"], status: ["affluent"], wearer: "广州女孩，家境较富裕为馆方推断",
    evidence: "约翰·汤姆逊的湿版玻璃负片", title: "一位广州女孩的衣服和头饰",
    summary: "孩童坐在雕花木椅上，照片显出整理过的头饰、宽袖与服装层次。馆方据衣饰推测孩子的家庭较富裕。",
    detail: "照片日期为1869年。镜头正对女孩，宽面的椅座与人物坐姿会改变布料落褶。细节较丰富的头饰适合与同年船户照比较。",
    observe: "从发饰、袖缘看家庭如何为留影整理衣着。坐像中的裤脚与衣摆关系要结合椅子位置判断。",
    social: "儿童着装常由家庭准备。布料、配饰和特意安排的肖像共同说明家庭怎样呈现孩子的体面，无法单凭这些辨认家业与财产。",
    context: "身份取馆方推定。原照为黑白，站姿、衣色、鞋履和准确纤维都是复原补足的细节。",
    sources: [qingAffluentChildSource],
  },
  {
    id: "qing-mandarin-family-boy", year: 1869, date: "1869年 · 底片日期", region: "china", place: "中国 · 广东广州",
    groups: ["childhood", "youth", "daily"], status: ["official"], wearer: "原底片题注所称官员之子",
    evidence: "约翰·汤姆逊的原底片与题注", title: "官员和孩子怎样穿便装留影",
    summary: "深色长衣的男孩扶着长辈的座椅。照片可见官员家庭中的儿童形象，题注提供家属身份线索。",
    detail: "原底片把两人称作官员和儿子。构图中长辈居中坐着，孩子站在一侧，桌几放在另一侧。摄影、衣着与位置一同表现家庭关系。",
    observe: "看男孩长衣的比例和脚下低帮鞋，再核对题注与画面中是否可辨的身份标记。",
    social: "家庭肖像中的站位可以传达长幼。孩子用带有成人样式的便装留影，家属的身份来自照片题注。",
    context: "原照未提供孩子本人官阶、具体姓名或衣料成分。复原的颜色、鞋料与独立姿势属于示意。",
    sources: [qingOfficialChildSource],
  },
];

;
const childrenEntries = [
  {
    id: "egypt-clavi-child-tunic", year: 550, date: "4—7世纪 · 馆藏断代", region: "africa", place: "埃及 · 哈里杰绿洲",
    groups: ["childhood", "daily"], status: ["unknown"], wearer: "原穿着者未详的儿童",
    evidence: "存世亚麻与羊毛童袍", title: "无袖童袍上的两道紫色织带",
    summary: "宽身、横向领口和从肩垂下的紫色纹带，延续晚期罗马衣样。馆方推测它可能叠在有袖衣外。",
    detail: "本色亚麻平纹布上织入紫色羊毛长带，边侧敞开并有流苏。衣物约长50厘米，使用羊毛的地方与亚麻作底的地方可以分辨。",
    observe: "由肩部沿两道长织带看到下缘，留意侧边开口。这些结构让穿衣时有从上方套入和在里面加衣的空间。",
    social: "绿洲里的儿童也能穿到采用当时常见衣样的衣物。装饰需要额外工序，织带本身不足以确定家境。",
    context: "实物保留袍的构造。内搭长袖是馆方提出的穿法之一，鞋履、年龄和个人身份未定。",
    sources: [met(475107, "哈里杰绿洲无袖童袍")],
  },
  {
    id: "egypt-child-wool-hood", year: 700, date: "600—900年 · 大都会馆藏断代", region: "africa", place: "埃及 · 产地归属",
    groups: ["childhood", "daily"], status: ["unknown"], wearer: "原穿着者未详的儿童",
    evidence: "存世带兜帽羊毛童袍", title: "带兜帽的厚羊毛童袍",
    summary: "绿色羊毛袍上有紫色条纹、袖带与下摆流苏。另织的帽子缀在袍上，便于在尘土、冷热变化中护住头部。",
    detail: "衣身用绿色平纹羊毛，双色经纬布上带有细长人形和蔓草纹样。帽子另织，帽侧留红褐色流苏。馆方指出，这类厚羊毛袍通常套在较轻薄的衣物外。",
    observe: "看帽缘和衣摆的流苏，比较袖口的两道织带。颜色和纹样来自织造工艺，也分布在容易看见的部位。",
    social: "儿童外衣的厚度、帽子和里层共同应对活动环境。留存的童衣体现了织工能为孩子安排尺码、厚度与饰边。",
    context: "埃及为馆方归属意见。馆藏断代较宽，无法从衣物判定原穿用者的家庭阶层或典型年龄。",
    sources: [met(448173, "绿色羊毛兜帽童袍"), ["大都会艺术博物馆 · 家庭与儿童专题", "https://www.metmuseum.org/exhibitions/listings/2012/byzantium-and-islam/blog/topical-essays/posts/family-and-children"]],
  },
];

;
const wearingDiagrams = {
  "otzi-clothes": {
    title: "奥茨的分层鞋怎么穿",
    subtitle: "鞋面和内网都缝到底部。干草塞在网层里，用来留住暖空气。",
    parts: [
      ["鹿皮鞋面", "覆盖外侧，用植物纤维绳束紧鞋口。", "leather"],
      ["椴树韧皮网", "网层固定填料，和鞋面一起连到皮底。", "mesh"],
      ["干草填料", "填在网内做保温层。湿透后可能需要更换。", "grass"],
      ["皮底", "皮面承受地面摩擦，内面的毛朝脚。", "sole"],
    ],
    note: "结构示意。山羊皮护腿从上面接到鞋上，裤脚下端的环可系在鞋上。复原实验显示，这种鞋能保暖，挡水能力有限。",
    sources: [["南蒂罗尔考古博物馆 · 奥茨的穿戴", "https://www.iceman.it/en/oetzi/clothing"]],
  },
  "yanghai-wool-trousers": {
    title: "洋海羊毛裤怎样留出宽裆",
    subtitle: "把腿片和裆片摊开看。三片各自织成，合在一起才形成整条裤子。",
    visual: "yanghai",
    parts: [
      ["两片腿布", "两块近长方形毛织物各包一条腿，从腰沿一直延伸到脚踝。"],
      ["阶梯形裆片", "把边缘呈阶梯状的十字形织片缝在两腿之间，连接两侧腿布。"],
      ["跨坐的余量", "加宽两腿之间的区域，使髋部外展时裤布更有活动余量。"],
    ],
    note: "据洋海 M21 墓羊毛裤研究绘成。图按功能简化，裆片跨过胯下，合缝图只展示前侧示意。骑乘用途是由裤型与随葬马具合读提出的解释。",
    sources: [
      ["Beck 等 · 洋海裤片与骑乘假说", "https://doi.org/10.1016/j.quaint.2014.04.056"],
      ["Wagner 等 · 洋海 M21 裤片图与缝合顺序（图5、6）", "https://www.dainst.blog/bridging-eurasia/wp-content/uploads/sites/2/2020/06/ACEA7_Wagner_Hallgren_Elkina_%D0%A2arasov.pdf#page=24"],
    ],
  },
  "mawangdui-gauze": {
    title: "马王堆襌衣的交领、直裾与曲裾",
    subtitle: "两件襌衣的领襟交叠方向相同。顺着红线看，差别出现在腰以下的外襟。",
    visual: "mawangdui",
    parts: [
      ["交领右衽", "穿着者的左襟盖过右襟，往自己的右侧掩合。从正面看，红线斜向画面左侧。"],
      ["直裾", "外襟在腰以下较直地垂落。马王堆直裾素纱襌衣约重49克。"],
      ["曲裾", "加长的外襟下缘顺身体继续绕向侧后。曲裾素纱襌衣约重48克。"],
    ],
    note: "轮廓便于比较前襟走向。衣料松量、固定点和曲襟具体绕法可随衣物而异。马王堆实物提供了衣料与裁剪证据，生前叠穿顺序仍有不同解释。",
    sources: [
      ["湖南博物院藏品经湖南省政府网站展示 · 马王堆曲裾及直裾襌衣", "https://enghunan.gov.cn/hneng/News/Localnews/202406/t20240619_33328833.html"],
      ["Liu 等 · 直裾素纱襌衣的形制与数字复原", "https://doi.org/10.3390/su14148713"],
    ],
  },
  "song-zhao-ensemble": {
    title: "赵伯澐入殓时的八层衣裤",
    subtitle: "按揭展方向从外向内读。色块表示层数和位置，衣色和尺寸仅作示意。",
    layers: 8,
    parts: [
      ["上身 · 八件衣", "最外层是圆领素罗大袖公服。里面已记录圆领罗夹衫、交领絁夹衫、对襟绫袄、交领绢面单衣等。"],
      ["下身 · 八条裤", "其中有夹裤、锦裤与单裤。不同织物和厚度为身体提供多层覆盖。"],
      ["足部 · 一双编织鞋、一双绢袜", "原位揭展记录中，足部着绢袜与编织鞋。墓中另出靴等衣饰。"],
    ],
    note: "这是浙江黄岩赵伯澐墓记录的宗室入殓穿戴。由它可理解公服、内层衣物和足衣的搭配。日常如何选择相同衣类，仍需结合其他证据。",
    sources: [
      ["中国丝绸博物馆 · 黄岩南宋赵伯澐墓出土服饰展", "https://www.chinasilkmuseum.com/cs/info_164.aspx?itemid=4819"],
      ["中国丝绸博物馆 · 衣裤与鞋袜的保护修复记录", "https://www.chinasilkmuseum.com/jsfw/info_212.aspx?itemid=28026"],
    ],
  },
  "french-gown": {
    title: "法式礼服怎样收上身、撑裙侧",
    subtitle: "把同一套支撑结构从正面和侧面看。两侧裙撑打开裙宽，胸衣在里面给上身定形。",
    visual: "panniers",
    parts: [
      ["有骨条的胸衣", "胸衣穿在礼袍里，把上身整理出较挺直的轮廓。18世纪存世胸衣可见缝在布层间的鲸须骨条。"],
      ["向左右延伸的裙撑", "正面看，罩在裙撑上的外裙向两侧扩展，横向空间尤其醒目。"],
      ["从侧面看裙宽", "一些正式裙撑前后较浅，侧面收窄。袍背另有从肩部下垂的褶，仍会增加后背的布量。"],
    ],
    note: "依据约1770年法式礼服与同时期胸衣、裙撑绘制。宽度和支撑线为结构示意。具体裙撑大小因年代与礼仪场合而异。",
    sources: [
      ["大都会艺术博物馆 · 法式礼服 1999.41a, b", "https://www.metmuseum.org/art/collection/search/82495"],
      ["大都会艺术博物馆 · 法国胸衣 C.I.50.8.2", "https://www.metmuseum.org/art/collection/search/82434"],
      ["大都会艺术博物馆 · 宫廷礼服的正侧轮廓与裙撑", "https://www.metmuseum.org/art/collection/search/82426"],
    ],
  },
  "tangail-saree-heritage": {
    title: "纱丽怎样由整幅布形成衣裙",
    subtitle: "从平铺的织边看起。整布依次围过腰间、折褶、上肩，纹样也跟着移动。",
    visual: "sari",
    parts: [
      ["认出布边和布端", "顺长边辨出织边，再找装饰较集中的布端 pallu。两处通常都参与穿好后的视觉安排。"],
      ["围腰并收住前褶", "先把起端固定在腰间，绕身后把布折成一束纵褶，再掖进前腰。"],
      ["把饰纹布端披上肩", "让余布斜过前身，将 pallu 搭过穿者左肩。布端和长边纹样便出现在上身。"],
    ],
    note: "图用常见的尼维式围披说明布料走向。坦盖尔纺织传统的记录关注织造与用布，当地穿着也可按场合和个人习惯变化。",
    sources: [
      ["孟加拉国国家博物馆 · 坦盖尔纱丽织造申报录像", "https://ich.unesco.org/en/video/81543"],
      ["联合国教科文组织 · 坦盖尔纱丽织造传统", "https://ich.unesco.org/en/Decisions/20.COM/7.b.5"],
      ["The Sari Series · 西孟加拉的尼维式围披示范", "https://thesariseries.com/how-to-drape-films/no-83-nivi-drape/"],
    ],
  },
};

const chapterDiagramIds = {
  early: ["otzi-clothes"],
  "bronze-courts": ["yanghai-wool-trousers"],
  "early-empires": ["mawangdui-gauze"],
  city: ["song-zhao-ensemble"],
  "court-global": ["french-gown"],
  today: ["tangail-saree-heritage"],
};

const cottonTrail = [
  ["coromandel-petticoat", "印度外销印花棉布"],
  ["arkwright-water-frame", "克罗姆福德水力纺纱机"],
  ["britain-printed-muslin", "英国棉纱连衣裙"],
  ["manchester-export-swatches", "曼彻斯特跨洋订货样册"],
  ["singer-lockstitch-machine", "工场与家庭的缝纫机"],
  ["riveted-work-trousers", "美国铆钉工装裤"],
  ["lancashire-powerloom", "兰开夏动力织机"],
  ["gandhi-khadi", "印度卡迪布与手纺运动"],
];

;
const gauzeOutline = "M64 24 45 29 12 36 14 69 45 68 56 62 47 147 Q86 155 125 147 L116 62 127 68 158 69 160 36 127 29 108 24 Q86 39 64 24Z";
const sariOutline = "M73 13 V28 L52 35 Q45 39 42 54 L38 68 56 74 61 62 Q66 83 62 97 L54 149 Q87 155 120 149 L111 97 Q107 83 112 62 L117 74 135 68 131 54 Q128 39 121 35 L100 28 V13";

const structureVisuals = {
  yanghai: [
    {
      label: "分开的三片织物",
      description: "两块长方形腿片之间是一块边缘呈阶梯状的十字形裆片。",
      shapes: `
        <path class="structure-fabric" d="M14 19 52 19 52 142 14 142Z M120 19 158 19 158 142 120 142Z"/>
        <path class="structure-focus-fill" d="M78 43 H94 V55 H102 V67 H110 V84 H102 V96 H94 V109 H78 V96 H70 V84 H62 V67 H70 V55 H78Z"/>
        <path class="structure-weave" d="M20 25 H46 M20 32 H46 M20 128 H46 M20 135 H46 M126 25 H152 M126 32 H152 M126 128 H152 M126 135 H152"/>
        <text x="33" y="83">腿片</text>
        <text x="86" y="80">裆片</text>
        <text x="139" y="83">腿片</text>`,
    },
    {
      label: "合缝后从前面看",
      description: "两腿布在腰部连合，裆片接在腿片内侧。双向箭头标出跨坐需要的活动余量。",
      shapes: `
        <path class="structure-fabric" d="M40 25 Q86 31 132 25 L138 143 100 143 96 80 Q86 84 76 80 L72 143 34 143Z"/>
        <path class="structure-focus-fill" d="M81 42 H91 V50 H99 V57 H106 V74 H100 V82 L96 89 96 80 Q86 84 76 80 L76 89 72 82 V74 H66 V57 H73 V50 H81Z"/>
        <path class="structure-dash" d="M86 29 V42 M76 89 72 143 M96 89 100 143"/>
        <path class="structure-weave" d="M39 132 H72 M101 132 H135"/>
        <path class="structure-accent" d="M66 65 H106 M70 61 66 65 70 69 M102 61 106 65 102 69"/>
        <text x="86" y="103">裆部余量</text>`,
    },
  ],
  mawangdui: [
    {
      label: "直裾 · 下襟向下",
      description: "从正面看，外襟从画面右侧肩部向左侧腰间掩合，腰以下衣襟接近直线。",
      shapes: `
        <path class="structure-fabric" d="${gauzeOutline}"/>
        <path class="structure-dash" d="M64 24 Q79 46 95 57 M53 70 H119"/>
        <path class="structure-accent" d="M108 24 Q93 52 61 68 L57 141 M53 135 57 141 62 136"/>
        <path class="structure-weave" d="M17 41 19 64 M155 41 153 64 M91 89 Q91 123 95 143 M112 90 117 143"/>
        <text x="98" y="106">向下</text>`,
    },
    {
      label: "曲裾 · 下襟绕向侧后",
      description: "交领和合襟方向相同。加长的下襟沿身体绕到侧后，虚线标记绕到视线之外的一段。",
      shapes: `
        <path class="structure-fabric" d="${gauzeOutline}"/>
        <path class="structure-dash" d="M64 24 Q79 46 95 57 M53 70 H119"/>
        <path class="structure-accent" d="M108 24 Q93 52 61 68 C55 85 58 105 49 123 M54 118 49 123 49 116"/>
        <path class="structure-accent structure-dashed" d="M49 123 Q43 118 43 104 43 94 49 87"/>
        <path class="structure-weave" d="M17 41 19 64 M155 41 153 64 M91 89 Q91 123 95 143 M112 90 117 143"/>
        <text x="94" y="111">绕向侧后</text>`,
    },
  ],
  panniers: [
    {
      label: "正面 · 裙撑向两侧撑开",
      description: "胸衣使上身收窄，裙撑在臀部两侧扩大礼裙横向宽度。",
      shapes: `
        <path class="structure-silhouette" d="M74 13 V21 L58 26 50 52 59 55 66 41 72 70 Q42 73 17 96 L12 145 Q86 155 160 145 L155 96 Q130 73 100 70 L106 41 113 55 122 52 114 26 98 21 V13"/>
        <path class="structure-support" d="M65 34 Q86 47 107 34 L100 66 86 77 72 66Z"/>
        <path class="structure-weave" d="M70 39 76 66 M78 42 82 70 M86 44 V73 M94 42 90 70 M102 39 96 66"/>
        <path class="structure-accent" d="M72 74 Q39 75 21 97 Q86 109 151 97 Q133 75 100 74 M17 116 Q86 129 155 116 M15 132 Q86 143 157 132"/>
        <path class="structure-dash" d="M73 77 67 143 M99 77 105 143"/>
        <text x="86" y="58">胸衣</text>`,
    },
    {
      label: "侧面 · 前后较浅",
      description: "在相同尺度下，裙撑前后宽度小于左右宽度。袍背的肩褶仍能往后垂落。",
      shapes: `
        <path class="structure-silhouette" d="M77 13 78 21 Q64 30 67 40 L72 66 Q61 79 59 98 L57 145 Q86 153 120 145 L113 97 Q109 76 98 68 L96 43 101 52 108 51 100 27 89 20 90 13"/>
        <path class="structure-support" d="M67 33 Q82 37 95 30 L98 64 85 76 72 66Z"/>
        <path class="structure-weave" d="M73 36 77 66 M80 36 83 71 M87 35 89 69 M93 34 94 65"/>
        <path class="structure-accent" d="M74 74 Q65 84 62 97 Q88 106 113 97 Q109 83 98 74 M60 117 Q89 129 117 117 M59 132 Q89 142 118 132"/>
        <path class="structure-dash" d="M95 23 Q108 56 105 77 Q112 108 118 144"/>
        <text x="86" y="58">胸衣</text>`,
    },
  ],
  sari: [
    {
      label: "整幅布 · 先辨织边",
      description: "一整块长条布的两侧长边上有织边，装饰集中的一端叫 pallu。",
      shapes: `
        <rect class="structure-fabric" x="12" y="48" width="148" height="55"/>
        <rect class="structure-support" x="117" y="48" width="43" height="55"/>
        <path class="structure-accent" d="M12 53 H160 M12 98 H160"/>
        <path class="structure-weave" d="M17 60 H155 M17 91 H155 M122 63 V88 M155 63 V88 M128 76 134 68 141 76 134 84Z M143 76 147 71 151 76 147 81Z"/>
        <path class="structure-dash" d="M51 47 V32 M137 104 V119"/>
        <text x="51" y="27">长织边</text>
        <text x="137" y="133">饰纹布端</text>`,
    },
    {
      label: "围腰 · 捏出前褶",
      description: "织布先绕腰，固定于腰间。前腰处的纵褶一束束垂下。",
      shapes: `
        <path class="structure-silhouette" d="${sariOutline}"/>
        <path class="structure-weave" d="M57 74 Q87 80 116 74"/>
        <path class="structure-fabric" d="M62 89 Q87 95 112 89 L120 149 Q86 156 54 149Z"/>
        <path class="structure-accent" d="M112 89 Q87 95 62 89 M55 144 Q86 151 119 144 M78 93 74 146 M83 94 82 147 M88 94 89 147 M93 94 96 147"/>
        <path class="structure-accent" d="M57 93 C26 83 31 110 58 109 M53 105 58 109 52 113"/>
        <path class="structure-dash" d="M93 98 Q114 95 142 100"/>
        <text x="144" y="115">前褶</text>`,
    },
    {
      label: "上肩 · 显露饰纹布端",
      description: "其余布料斜过前身，饰纹布端覆在穿衣者左肩，即图中右侧。",
      shapes: `
        <path class="structure-silhouette" d="${sariOutline}"/>
        <path class="structure-weave" d="M57 74 Q87 80 116 74"/>
        <path class="structure-fabric" d="M62 89 Q87 95 112 89 L120 149 Q86 156 54 149Z"/>
        <path class="structure-accent" d="M55 144 Q86 151 119 144 M78 93 74 146 M83 94 82 147 M88 94 89 147 M93 94 96 147"/>
        <path class="structure-support" d="M60 87 Q81 68 103 29 L119 34 Q101 73 69 99Z"/>
        <path class="structure-accent" d="M63 89 Q87 67 105 32 M68 96 Q99 70 116 36"/>
        <path class="structure-dash" d="M105 30 Q127 25 129 54"/>
        <text x="139" y="20">左肩</text>`,
    },
  ],
};

function renderStructureVisual(key) {
  const panels = structureVisuals[key];
  return `<div class="structure-diagram${panels.length === 3 ? " structure-diagram-three" : ""}">
    ${panels.map(({ label, description, shapes }) => `
      <div class="structure-panel">
        <p>${escapeHtml(label)}</p>
        <svg role="img" aria-label="${escapeHtml(description)}" viewBox="0 0 172 161" xmlns="http://www.w3.org/2000/svg">
          ${shapes}
        </svg>
      </div>`).join("")}
    </div>`;
}

;
const coreReadingNotes = {
  tarkhan: ["unknown", "看 V 形领口、袖口褶裥和腋下使用痕迹。下摆缺失，原衣长未定。", "衣物上留下的穿用痕迹，能把早期纺织工艺与真实身体活动联系起来。"],
  "egypt-field": ["ordinary", "工序不同，人物衣长和动作也不同。画面表现的是墓主人夫妇的来世劳作。", "把农业放入墓室图像，反映耕作在来世秩序里的位置。图像中的劳作身份与墓主人在世身份要分别理解。"],
  "han-dancer": ["unknown", "看屈膝、提踵与一收一放的两袖，衣袖本身就在构成舞姿。", "观赏性的表演需要放大肢体动作，衣服的功能包含让动作能被席间观众看见。"],
  "mawangdui-gauze": ["affluent", "注意单层丝纱、交领和宽袖，以及直裾和曲裾的区别。", "细密轻薄的丝纱把原料、织造能力和精细消费联在一起。贵族墓葬保存丰富，容易让后人高估类似衣物在街市上的可见度。"],
  "linen-tunic": ["unknown", "从左肩的开合位置入手，比较尺寸、衣身和袖子的比例。", "存下来的儿童衣可以补充以成人或宫廷服装为主的资料，显示不同身体尺度各有裁剪办法。"],
  "tang-rider": ["affluent", "把服饰、胡风装束和骑乘姿态放在一起观察。馆方推测俑来自新疆阿斯塔那。", "俑所呈现的仕女形象有骑乘条件，反映特定生活空间。骑马活动把衣样与身体能如何行动联系起来。"],
  "tang-groom": ["ordinary", "宽翻领短上衣、长裤和及膝靴三处都值得看，裤脚束在靴筒内。", "一件唐代墓俑能够辨认出中亚驭马者的衣样，显示跨区域往来既涉及贵族消费，也涉及掌握技能的劳动者。"],
  "yi-armor": ["unknown", "看皮革表面和边缘留下的甲片结构。", "保护身体是衣着的一项功能。滇川地区的护具工艺提醒我们，同期穿戴还因地理、技术与活动而异。"],
  tiraz: ["unknown", "看丝线与亚麻的配合，以及题铭在织物上的位置。", "织物上写入日期、地名和统治者名字，让衣料也能进入行政、荣誉赠赐和生产追踪。"],
  "song-market": ["ordinary", "顺着虹桥看船工、摊贩与行人，比较衣摆、帽式与手臂动作。", "同一街市中的差别往往与具体活动有关。货品运输、买卖和步行在同幅画中留下了几组可互相校正的衣着线索。"],
  bocksten: ["unknown", "分开看及膝外衣、单独覆盖腿部的衣物和带尖顶的兜帽。", "劳动、出行和天气都依赖层搭。考古留出的成套衣服比一块料更适合重建穿着次序。"],
  "inca-tunic": ["official", "找红色 V 形纹与黑白棋格轮廓，观察色块如何形成远距离识别。", "精纺衣与军事编队、奖赏和赠礼相关，纺织工艺由此参与维持政治关系。"],
  "ming-badge": ["official", "观察补子的方形边界、狮纹和适合缀在胸背的位置。", "一块可辨识的纹章把官员的制度身份带入公开场合。制服让他人能快速读出职责和等级。"],
  "deccan-jama": ["affluent", "看细花、贴金痕迹、长袖和系结所在的前襟。", "这件装饰丰富的棉袍提示，纤维种类无法单独决定价值。染绘技法、金饰与宫廷礼仪都会改变同类衣料的社会含义。"],
  "qing-robe": ["royal", "细看明黄色衣地、正面龙纹、海水山崖与腕部收窄的袖子。", "清代不同礼仪与家族身份对应不同服色和纹样。馆方推测这件可能为乾隆帝制作，适合和官员胸背上的补子比较。"],
  "french-gown": ["affluent", "看肩背垂褶、胸衣收紧处和裙撑形成的横向空间。", "外销丝绸经过跨海贸易进入法国，再由裁缝按当地上层社交习惯塑形。同一件织物进入了新的身份表达。"],
  "rain-cape": ["ordinary", "观察斗笠的宽边和蓑衣层叠、朝下的纤维。", "户外劳动者看重排雨、便于活动和本地材料。蓑衣的形制可以与同一王朝的宫廷衣并读，两种穿着服务于不同环境。"],
  kente: ["affluent", "沿经纹寻找一条条窄织带之间的接缝。", "肯特可作为彰显威望的披衣，图案还拥有自己的名称。它的意义来自织造者与穿用社群，也会随流通与使用场合改变。"],
  "town-firefighter": ["ordinary", "棉外套敞开时能看到内侧绘饰，留意外侧厚布与内侧图案。", "町人消防队承担城市救火，外套兼顾工作需求与队员群体的辨识。"],
  "samurai-firefighter": ["official", "看丝织套组与衣物上的家纹，再和町人棉外套比较。", "类似职务落到不同城市组织和社会阶层时，服料与标识仍会不同。具体套装也可能对应不同仪式或工作场合。"],
  sashiko: ["ordinary", "看靛蓝布面上密集的平针、几何纹和边缘波纹。", "修补与加固延长布料的可穿时间。重复的针迹同时让实用衣物有了自己的装饰。"],
  "rail-workers": ["ordinary", "先按档案确认左侧工程人员、右侧铁路工人，再比较上衣、帽子和衣长。", "现代工程把不同技能和组织角色带到同一工地。纪念合影记录了同场穿衣的差别，平日工作衣还需别的照片补充。"],
  "student-dress": ["unknown", "看短袄和黑裙两件如何搭配，尤其是倒大袖的袖口宽度。", "学校让一类剪裁在公共场合获得识别度。女学生装与同时流传的都市样式存在联系，衣样也因家庭与学校而异。"],
  qipao: ["unknown", "看立领、衣身和侧边开合，结合材质理解适合什么场合。", "上海等都市的商业、裁缝和媒体参与了样式传播。富裕顾客的定制旗袍和其他消费者的选择需要具体材料分别说明。"],
  "aircraft-worker": ["ordinary", "留意两名工人的裤装、卷袖和左侧工人的发网。", "战时女性进入生产岗位，服装要适应工具、动作与安全。这类穿法可和同一时代的商业女装区分场景阅读。"],
  weddings: ["unknown", "在展览记录中找出军装、上衣和工作服，各自怎么被用于婚礼。", "婚礼用什么衣服，也反映当时可获得的衣物和对集体身份的认可。日常工作衣可以在仪式中获得新意义。"],
  "lagos-workwear": ["unknown", "理解传统裹裙改成拉链式、头巾提前系好的两个改变。", "进入城市工作环境后，穿用者有了更明确的时间约束。设计师以本地织物改造衣样，显示传统和职业生活能够共同改变服装。"],
  punk: ["unknown", "在馆藏上辨认军裤结构、工作马甲面料和束带。", "创作者把军服与工作服的可辨认细节带入青年音乐和街头文化，制服元素在新场景中取得了另一种含义。"],
  "red-skirt": ["unknown", "把电影海报中的颜色选择与展出实物的款式放在一起读。", "电影、时装展和市场会共同影响人们对新衣样的想象。个人能否穿到某种服装仍与地方市场、收入和职业有关。"],
  "hip-hop": ["unknown", "看夹克的宽松体量、兜帽、皮革镶条与尼龙里料。", "音乐现场、哈莱姆的定制设计与表演者形象一起推动了街头风格传播。这个档案能把衣服还原到一个人和一次活动。"],
  "miao-embroidery": ["unknown", "比较图案落在衣物的位置和针法，并追问每件由哪位传承人制作。", "刺绣的身份信息与地方知识相连。社会互动和传承场合，是理解纹样含义的重要证据。"],
  hanfu: ["unknown", "同一活动中区分研究复原、设计改造和日常穿搭。", "博物馆、爱好者和设计者各自参与传统的当代使用。参与者的着装选择展示了传统在新社交场合中如何延续。"],
  "kente-heritage": ["unknown", "先识别窄织带拼接，再比较颜色、图案和用途。", "肯特持续作为活态实践。不同年龄、性别和地位的人可能对图案有不同选择，读取时需要联系礼仪和社群。"],
};

const expandedComparisons = [
  {
    id: "canton-1869",
    label: "1869年广州",
    ids: ["canton-boatwomen", "canton-merchants", "canton-official-mufti"],
    title: "1869年广州的船户、商人与官员",
    note: "三组图像均来自约翰·汤姆逊在广州的摄影。先看船上劳动的长衣，再看商人的皮毛与丝衣，最后看一名便服官员。财富让人可以买到不同衣料，制度身份则要结合场合解读。",
    scope: "同一城市、同一摄影者",
  },
  {
    id: "royal-work",
    label: "清朝礼服与劳作",
    ids: ["qing-robe", "qing-woman-state-robe", "rain-cape"],
    title: "皇室男袍、皇室女朝袍和民间蓑衣",
    note: "把18世纪宫廷礼服和约1800年民间防雨装并看。精织丝缎和服色规范用于显明仪式身份，植物纤维和宽檐斗笠回应户外的雨水。三种衣服的差别分别涉及礼仪、性别与劳动场景。",
    scope: "同一王朝，证据年代相近",
  },
  {
    id: "silk-han",
    label: "两汉的丝衣与劳作",
    ids: ["mawangdui-gauze", "han-dancer", "han-farm-mother"],
    title: "贵族丝衣、舞者长袖、农家人物",
    note: "马王堆是成衣证据，例子可以用来观察材料与剪裁。舞俑和农家人物俑保存的是形象，适合观察衣着随身体活动怎样变化。三者的年代与性质有差别，读图时要区分。",
    scope: "两汉，实物与人物形象互证",
  },
  {
    id: "early-footwear",
    label: "编鞋与皮靴",
    ids: ["fort-rock-sandals", "keriya-hide-boots"],
    title: "植物纤维平底鞋与毛衣皮靴",
    note: "两地材料、气候和年代都不同。俄勒冈凉鞋可观察编结鞋底与前片，克里雅墓葬留下与毛织品、毡帽一起保存的皮靴。完整材料能帮助理解具体鞋履如何穿用。",
    scope: "两地跨期对读，均有鞋履实物",
  },
  {
    id: "song-wardrobe",
    label: "宋代织工、富家与宫廷",
    ids: ["song-spinners", "song-huang-gold-gauze", "song-empress-cao"],
    title: "从纺线的人，到穿纱衣和礼服的人",
    note: "《纺车图》让人看到劳动过程与穿着，黄昇墓的服装保留了富贵家庭的织物工艺，宫廷画像则以冠服和装饰表达正式身份。三者性质与年代有差异，一起观看可以把生产、消费和礼仪联系起来。",
    scope: "宋代，人物画、墓葬实物与宫廷画像",
  },
  {
    id: "dutch-household",
    label: "荷兰女佣与富裕家庭",
    ids: ["dutch-milkmaid", "dutch-balance"],
    title: "维米尔笔下：厨房劳作与富裕家庭",
    note: "两幅画出自同一画家、年代接近。一幅把围裙、头巾和倒奶的动作放进厨房，另一幅以皮毛镶边的外衣、珠宝和天平表现家庭生活。服装线索也受画家对人物场景的安排影响。",
    scope: "17世纪中叶，同一画家笔下的两个室内场景",
  },
  {
    id: "workers-1909",
    label: "1909年的中美工人",
    ids: ["rail-workers", "nyc-shirtwaist-strike"],
    title: "铁路工人与制衣女工怎样进入镜头",
    note: "一张是京张铁路建成纪念合影，另一张记录纽约成衣行业罢工者。读衣着之前，先辨认工程角色、性别与拍摄场合。裤装、帽子和当时的女装既透露活动需求，也受到公开形象的影响。",
    scope: "同年，不同职业和拍摄目的",
  },
  {
    id: "clothes-ration-couture",
    label: "战时配给与战后高定",
    ids: ["british-clothing-ration", "dior-bar-suit"],
    title: "从战时买衣配给，到战后高级定制",
    note: "英国衣物配给显示战时资源如何经票证分配。1947年巴黎的高级定制服用收腰和宽裙重新定义一种时装轮廓。英国的消费规则与法国高定的材料选择来自不同市场，适合比较衣着可以占用多少面料、谁有机会穿到。",
    scope: "20世纪40年代，不同国家与消费条件",
  },
  {
    id: "court-stage",
    label: "宫廷和戏台的龙纹",
    ids: ["qing-robe", "qing-stage-costume"],
    title: "同见龙纹，皇室吉服与戏衣各有什么用途",
    note: "吉服在宫廷仪式里规定了色彩和纹样的使用。戏衣用夸张服色和形制，让观众辨认台上的人物。相似的图像可以承担礼制与表演两种作用。",
    scope: "清代，按使用场合对照",
  },
  {
    id: "drape-fastening",
    label: "整幅布怎样上身",
    ids: ["greek-chiton-peplos", "roman-toga", "tangail-saree-heritage"],
    title: "从肩扣、垂褶到围腰和披肩",
    note: "古希腊袍可以在肩上扣住、腰间系束，罗马托加以宽大的垂褶表达公民身份。纱丽的布边、前褶和披肩又有自己的围裹路径。三地的剪裁、礼仪和穿用者都要分别读。",
    scope: "地中海与南亚 · 跨时代穿法对照",
  },
  {
    id: "late-16th-court-silhouettes",
    label: "16世纪末的宫廷衣形",
    ids: ["elizabethan-farthingale-ruff", "wanli-twelve-emblems"],
    title: "伊丽莎白一世的礼裙与定陵袍服",
    note: "女王肖像可见突出的裙面和褶领，定陵袍服留下展开的衣幅、接缝与章纹。把两件衣装放在一起看，可以比较内在支撑、外衣剪裁与宫廷秩序如何塑造正式形象。",
    scope: "相近年代 · 英国肖像与中国出土服饰",
  },
  {
    id: "denim-work-to-youth",
    label: "从铆钉工装到全球牛仔",
    ids: ["riveted-work-trousers", "jeans-tee-youth"],
    title: "从工装上的铆钉，到学生自行延长的裤脚",
    note: "旧金山工装用铆钉保护容易受力的地方。近一个世纪后一位学生给自己的牛仔裤加长裤脚、缝上补丁，再搭白T恤。两件馆藏能辨认材料的延续和穿着者主动改变衣服的办法。",
    scope: "19—20世纪 · 两件美国馆藏，两种穿用场合",
  },
  {
    id: "ration-cotton-polyester",
    label: "布票棉布与的确良",
    ids: ["cloth-ration-coupons", "diqueliang-polyester"],
    title: "买衣服需要什么票，化纤带来了哪些选择",
    note: "布票记录家庭如何取得配额，涤纶生产与地方商业档案记录新面料进入市场。选衣还受价格、挺括程度和体感影响，收票办法需按地方、年份与产品分别查阅。",
    scope: "中国 · 配给规定、生产档案与地方商业记录",
  },
];

const societyTracks = [
  { name: "材料与身体", title: "从披盖到缝合与合体穿着", text: "从加工皮毛的骨器、可辨针脚的缝皮和植物纤维鞋，读到有褶袖的成衣。各地会把能取得的材料用于防护与活动。孙吉尔的珠饰还记录了衣着如何装点身体。", ids: ["morocco-hide-tools", "siberia-eyed-needles", "sunghir-beaded-clothing", "cougar-mountain-stitched-hide", "fort-rock-sandals", "catalhoyuk-oak-bast", "tarkhan", "yanghai-wool-trousers"] },
  { name: "礼制与权力", title: "谁能穿什么，谁看得懂", text: "在宫廷、军队和官署，冠、印绶、图纹和制式能帮助识别身份。观察袍服、冠式与正式肖像，也要辨认朝代变化、性别和具体场合带来的不同要求。", ids: ["han-court-caps", "southern-northern-dynasties-dress", "inca-tunic", "ming-badge", "elizabethan-farthingale-ruff", "early-qing-gendered-dress", "qing-robe", "canton-official-mufti"] },
  { name: "劳动与气候", title: "衣服怎样让身体动起来", text: "骑马、过桥、织布、救火和装配需要不同的衣长、袖口和材料。比较一件衣服怎样收住袖子、保护身体、方便维修，会看到普通生活如何推动穿衣变化。", ids: ["tang-groom", "song-spinners", "rain-cape", "sashiko", "aircraft-worker", "us-postal-shorts-1973", "waterproof-breathable-city"] },
  { name: "财富与贸易", title: "布如何从工坊走进不同人的衣橱", text: "市场和跨海贸易扩大了衣料的流通。价格、染织工艺与掌握裁缝服务的机会，影响一件衣料最后被谁使用、做成什么样子。", ids: ["greek-chiton-peplos", "mawangdui-gauze", "renaissance-tailored-doublet", "deccan-jama", "coromandel-petticoat", "french-gown", "nineteenth-century-mens-suit", "perkin-mauveine", "canton-merchants"] },
  { name: "性别与公共生活", title: "从学校、街道、工厂到职场", text: "活动场所、职业选择和性别规范都会改变衣物。学生装、都市女装、工装和办公室着装规则可以相互参照，分辨礼仪与实用需求在不同地点怎样发生作用。", ids: ["tang-rider", "student-dress", "qipao", "aircraft-worker", "lagos-workwear", "braniff-blue-pant-1972", "business-casual-workwear"] },
  { name: "社群与传承", title: "衣着如何让人读出地方和社群", text: "针法、织带和纹样可以帮助辨认社区来源。它们也会通过贸易、迁徙和展示被跨地区使用。理解具体作品时，传承人、制作地与使用场合是可靠的起点。", ids: ["yi-armor", "kente", "miao-embroidery", "hanfu", "kente-heritage"] },
  { name: "安第斯纺织", title: "从海岸棉织到高地束衣与礼服", text: "沿秘鲁海岸与安第斯高地的时间线，看棉、染料和骆驼科纤维分别怎样被使用。安第斯不同政体用衣帽识别身份，也通过分配织物表达权力。殖民时期和今日的织作者继续调整纹样与社会用途。", ids: ["huaca-prieta-indigo", "paracas-bird-tunic", "nasca-paracas-mantle", "wari-tiwanaku-hats", "chimu-tunic", "inca-aclla-textiles", "inca-royal-toqapu", "andes-colonial-lion-tunic", "taquile-textile-tradition"] },
  { name: "媒体与青年", title: "从制服改造到舞台造型", text: "衣着经过街头改造、电影或音乐现场，会进入新的社会关系。能够查出制作人、活动地点和穿着者的作品，更容易看清风格如何传播。", ids: ["punk", "red-skirt", "hip-hop", "hanfu"] },
  { name: "制衣与制度", title: "从缝制、票证到全球二手市场", text: "沿着缝纫机、手纺运动、购买配给和跨国劳动，看看衣物怎样形成供给。拉纳广场与坎塔曼托分别留下生产与旧衣流通的记录，可接起来理解衣物从做成到再售经历哪些人和环节。", ids: ["singer-lockstitch-machine", "nyc-shirtwaist-strike", "gandhi-khadi", "shanghai-textile-industries", "british-clothing-ration", "cloth-ration-coupons", "diqueliang-polyester", "rana-plaza-garment-workers", "kantamanto-used-clothing"] },
];

const chapterHighlights = {
  origins: ["before-habitual-clothing", "clothing-lice-inference", "morocco-hide-tools", "abri-du-maras-cord"],
  sewing: ["siberia-eyed-needles", "canyars-leather-punch", "sunghir-beaded-clothing", "fort-rock-sandals", "catalhoyuk-oak-bast"],
  early: ["hemudu-spinning", "areni-one-piece-shoe", "tarkhan", "otzi-clothes", "ur-labor-and-banquet"],
  "bronze-courts": ["egypt-field", "shang-fuhao-jade", "zhou-guo-hemp-trousers", "greek-chiton-peplos", "chu-mashan-embroidered-silk"],
  "early-empires": ["qin-stable-attendant", "mawangdui-gauze", "roman-toga", "weijin-hexi-mulberry"],
  exchange: ["ajanta-attendant-dress", "linen-tunic", "southern-northern-dynasties-dress", "egypt-child-wool-hood", "tang-groom", "borobudur-wrap-and-gift", "five-dynasties-quyang-musicians"],
  city: ["liao-chen-princess-boots", "song-market", "igbo-ukwu-bast-cloth", "song-autumn-garden-children", "song-crown-prince-investiture", "song-peddler-children", "song-zhao-ensemble", "angkor-bayon-market"],
  "court-trade": ["inca-tunic", "qilakitsoq-layered-skins", "ming-civil-badge", "renaissance-tailored-doublet", "elizabethan-farthingale-ruff", "shah-jahan-court"],
  "court-global": ["william-iii-child-dress", "dutch-rural-child", "dutch-milkmaid", "early-qing-gendered-dress", "andes-colonial-lion-tunic", "coromandel-petticoat", "qing-robe", "qing-suzhou-tour", "arkwright-water-frame"],
  working: ["nineteenth-century-mens-suit", "kente", "britain-printed-muslin", "manchester-export-swatches", "singer-lockstitch-machine", "perkin-mauveine", "qing-tongzhi-tiger-robe", "qing-boat-family-child", "canton-boatwomen", "riveted-work-trousers", "lancashire-powerloom", "bygrave-cycling-skirt"],
  modern: ["shanghai-textile-industries", "gandhi-khadi", "qipao", "chichibu-meisen-kimono", "aircraft-worker"],
  mass: ["kansas-feedsack-dress", "nylon-stockings-postwar", "daqing-quilted-oilfield-jacket", "lagos-workwear", "jeans-tee-youth", "braniff-blue-pant-1972", "halston-ultrasuede-1972", "diqueliang-polyester", "jogbra-athletic-support"],
  today: ["waterproof-breathable-city", "red-skirt", "shanghai-school-uniform-reform", "business-casual-workwear", "sars-era-protective-clothing", "li-textile-heritage", "kantamanto-used-clothing", "tangail-saree-heritage"],
};

const keyEntryIds = new Set([
  ...Object.values(chapterHighlights).flat(),
  ...childrenEntries.map(({ id }) => id),
  ...songChildrenEntries.map(({ id }) => id),
  ...dutchChildrenEntries.map(({ id }) => id),
  ...qingChildrenEntries.map(({ id }) => id),
  "before-habitual-clothing", "clothing-lice-inference", "morocco-hide-tools", "siberia-eyed-needles", "xiao-gushan-needles", "dzudzuana-plant-fibres", "fort-rock-sandals", "catalhoyuk-oak-bast", "la-marmotta-textiles", "prehistoric-china-jiahu",
  "sunghir-beaded-clothing", "cougar-mountain-stitched-hide", "areni-one-piece-shoe", "otzi-clothes", "ur-labor-and-banquet", "ur-puabi-adornment", "liangzhu-jade-comb", "qianshanyang-silk", "shimao-bone-needle-workshop", "erlitou-turquoise-textile",
  "tarkhan", "egypt-field", "han-dancer", "mawangdui-gauze", "han-farm-mother",
  "shang-fuhao-jade", "chu-mashan-embroidered-silk", "han-bashu-labor-clothes", "han-court-caps",
  "tang-rider", "tang-groom", "tang-court-attendant", "linen-tunic",
  "song-market", "song-spinners", "bocksten", "jin-swan-hunt",
  "inca-tunic", "ming-badge", "deccan-jama",
  "huaca-prieta-indigo", "paracas-bird-tunic", "wari-tiwanaku-hats", "inca-aclla-textiles", "inca-royal-toqapu", "taquile-textile-tradition",
  "qing-robe", "qing-woman-state-robe", "french-gown",
  "rain-cape", "canton-boatwomen", "canton-merchants", "canton-official-mufti", "rail-workers", "town-firefighter", "sashiko",
  "student-dress", "qipao", "aircraft-worker",
  "weddings", "lagos-workwear", "punk",
  "red-skirt", "hip-hop", "miao-embroidery", "hanfu", "kente-heritage",
  "hemudu-spinning", "zhou-guo-hemp-trousers", "qin-stable-attendant", "pharaoh-hatshepsut", "song-empress-cao",
  "dutch-milkmaid", "dutch-balance", "cixi-diplomatic-dress", "republic-male-gown", "cloth-ration-coupons", "rana-plaza-garment-workers",
]);

const homeHighlights = [
  { era: "sewing", group: "prehistoric-wear", figure: 0, date: "距今约3.96万年", label: "皮片接缝" },
  { era: "bronze-courts", group: "shang-yinxu", figure: 3, date: "晚商", label: "王室衣冠" },
  { era: "working", group: "asante-kumasi-1817", figure: 0, date: "1817年", label: "库马西街市" },
  { era: "modern", group: "shanghai-1930s", figure: 1, date: "1930年代", label: "上海校服" },
];

const entries = [
  ...prehistoryEntries,
  ...coreEntries.map((entry) => {
    const [status, observe, social] = coreReadingNotes[entry.id];
    return { ...entry, status: [status], observe, social };
  }),
  ...chinaEarlyEntries,
  ...chinaModernEntries,
  ...chinaSupplementEntries,
  ...worldEntries,
  ...worldSupplementEntries,
  ...earlyStateEntries,
  ...andesEntries,
  ...chinaBridgeEntries,
  ...worldBridgeEntries,
  ...modernBridgeEntries,
  ...cottonTradeEntries,
  ...childrenEntries,
  ...songChildrenEntries,
  ...dutchChildrenEntries,
  ...qingChildrenEntries,
  ...historicalGapEntries,
  ...modernGapEntries,
  ...us1970Entries,
];

;
const materialLabels = {
  silk: "丝绸",
  cotton: "棉布",
  bast: "麻与韧皮",
  wool: "羊毛与其他动物毛",
  hide: "皮毛",
  synthetic: "化学纤维",
  "metal-gems": "金属/珠玉",
};

const garmentLabels = {
  robes: "袍与长衣",
  tops: "短衣与上装",
  trousers: "裤装",
  skirts: "裙装与围布",
  footwear: "鞋履与袜",
  headwear: "头饰与冠帽",
  "underwear-protection": "内衣与护具",
};

// Reviewed tags take precedence when the entry's focus cannot be inferred from its headline.
// An empty dimension suppresses terms attributed only to a source medium or incidental comparison.
const taxonomyOverrides = {
  "braniff-blue-pant-1972": { materials: ["synthetic"], garments: ["robes", "trousers", "footwear"] },
  "halston-ultrasuede-1972": { materials: ["synthetic"], garments: ["skirts"] },
  "us-postal-shorts-1973": { garments: ["tops", "trousers", "footwear", "headwear"] },
  "abri-du-maras-cord": { materials: ["bast"] },
  "dzudzuana-plant-fibres": { materials: ["bast"] },
  "catalhoyuk-oak-bast": { materials: ["bast"] },
  "cougar-mountain-stitched-hide": { materials: ["hide"] },
  "sunghir-beaded-clothing": { materials: ["metal-gems"], garments: ["headwear"] },
  "egypt-field": { garments: ["skirts"] },
  "han-dancer": { garments: ["robes"] },
  "mawangdui-gauze": { materials: ["silk"], garments: ["robes"] },
  "linen-tunic": { materials: ["bast", "wool"], garments: ["robes"] },
  "tang-rider": { garments: ["tops", "trousers", "headwear"] },
  "tang-groom": { garments: ["tops", "trousers", "footwear"] },
  tiraz: { materials: ["silk", "bast"] },
  "song-market": { garments: ["robes", "tops", "headwear"] },
  bocksten: { materials: ["wool"], garments: ["tops", "trousers", "headwear"] },
  "inca-tunic": { materials: ["wool"], garments: ["robes"] },
  "ming-badge": { materials: ["silk"], garments: ["robes"] },
  "deccan-jama": { materials: ["cotton"], garments: ["robes"] },
  "qing-robe": { materials: ["silk"], garments: ["robes"] },
  "french-gown": { materials: ["silk"], garments: ["skirts", "underwear-protection"] },
  "rain-cape": { garments: ["tops", "headwear"] },
  kente: { materials: ["silk", "cotton"], garments: ["skirts"] },
  "kente-heritage": { garments: ["skirts"] },
  "town-firefighter": { materials: ["cotton"], garments: ["tops"] },
  "samurai-firefighter": { garments: ["tops", "trousers", "headwear"] },
  sashiko: { materials: ["cotton"], garments: ["tops"] },
  "rail-workers": { garments: ["robes", "tops", "headwear"] },
  "student-dress": { garments: ["tops", "skirts"] },
  qipao: { garments: ["robes"] },
  "aircraft-worker": { garments: ["tops", "trousers", "headwear"] },
  weddings: { garments: ["tops", "trousers"] },
  "red-skirt": { garments: ["skirts"] },
  "hip-hop": { materials: ["hide", "synthetic"], garments: ["tops", "headwear"] },
  "shang-fuhao-jade": { materials: ["silk"], garments: ["robes", "headwear"] },
  "warring-field-pattern": { materials: [], garments: ["robes"] },
  "chu-mashan-embroidered-silk": { materials: ["silk"], garments: ["robes", "footwear"] },
  "qin-armor-ranks": { garments: ["underwear-protection", "headwear", "footwear"] },
  "qin-stable-attendant": { garments: ["tops", "trousers", "footwear"] },
  "han-court-caps": { materials: ["silk"], garments: ["robes", "headwear"] },
  "han-bashu-labor-clothes": { garments: ["tops", "trousers", "headwear"] },
  "han-farm-mother": { garments: ["robes"] },
  "tang-court-attendant": { garments: ["tops", "skirts"] },
  "liao-goose-brocade-robe": { materials: ["silk"], garments: ["robes"] },
  "song-empress-cao": { materials: [], garments: ["robes", "headwear"] },
  "song-spinners": { garments: ["tops", "skirts"] },
  "song-peddler-children": { materials: [], garments: ["tops", "trousers", "headwear"] },
  "song-zhao-ensemble": { materials: ["silk"], garments: ["robes", "trousers", "footwear", "underwear-protection"] },
  "song-huang-gold-gauze": { materials: ["silk", "metal-gems"], garments: ["tops"] },
  "yuan-bianxian-robe": { materials: ["silk"], garments: ["robes"] },
  "ming-yizhai": { garments: ["robes", "headwear"] },
  "ming-daoist-robe": { materials: ["silk"], garments: ["robes"] },
  "ming-empress-crown": { materials: ["metal-gems"], garments: ["headwear"] },
  "qing-stage-costume": { garments: ["robes"] },
  "qing-woman-state-robe": { materials: ["silk"], garments: ["robes"] },
  "qing-suzhou-tour": { garments: ["robes", "tops", "trousers", "footwear", "headwear"] },
  "shanghai-school-uniform-reform": { garments: ["tops", "trousers", "skirts"] },
  "qing-court-state": { materials: ["silk"], garments: ["robes"] },
  "qing-bridal-jacket": { materials: ["silk"], garments: ["tops"] },
  "canton-boatwomen": { garments: ["robes", "trousers"] },
  "canton-merchants": { garments: ["robes", "headwear", "footwear"] },
  "canton-official-mufti": { garments: ["robes", "headwear"] },
  "canton-quilted-silk": { materials: ["silk"], garments: ["tops", "headwear"] },
  "guangxu-ritual-wardrobe": { materials: ["silk"], garments: ["robes", "footwear", "headwear"] },
  "cixi-diplomatic-dress": { materials: ["silk", "metal-gems"], garments: ["robes", "headwear"] },
  "republic-male-gown": { garments: ["robes", "tops", "headwear"] },
  "lace-qipao-fashion": { garments: ["robes"] },
  "red-army-cloth-cap": { materials: ["cotton"], garments: ["tops", "headwear"] },
  "peng-zhongshan-suit": { garments: ["tops"] },
  "cloth-ration-coupons": { materials: ["cotton"] },
  "huang-baomei-spinning": { materials: ["cotton"], garments: ["tops"] },
  "reform-wedding-wardrobe": { garments: ["skirts", "tops"] },
  "apec-song-brocade": { materials: ["silk"], garments: ["tops"] },
  "china-sportswear-daily": { garments: ["tops", "trousers", "footwear"] },
  "li-textile-heritage": { materials: ["cotton", "bast"], garments: ["skirts"] },
  "keriya-hide-boots": { materials: ["wool", "hide"], garments: ["skirts", "headwear", "footwear"] },
  "yanghai-wool-trousers": { materials: ["wool"], garments: ["trousers"] },
  "laoguanshan-pattern-loom": { materials: ["silk"] },
  "tang-astana-footwear": { materials: ["silk", "bast"], garments: ["footwear"] },
  "wanli-twelve-emblems": { materials: ["silk"], garments: ["robes"] },
  "qing-lotus-shoe": { materials: ["silk", "bast", "hide", "metal-gems"], garments: ["footwear"] },
  "qing-platform-shoe": { materials: ["silk", "metal-gems"], garments: ["footwear"] },
  "yuhang-rural-cotton": { materials: ["cotton"], garments: ["underwear-protection"] },
  "tianmen-blue-resist": { materials: ["cotton"], garments: ["skirts"] },
  "dong-homespun-gift": { materials: ["cotton"] },
  "heje-fishskin-coat": { materials: ["hide"], garments: ["robes"] },
  "ming-civil-badge": { materials: ["silk"], garments: ["robes"] },
  "otzi-clothes": { materials: ["hide", "bast"], garments: ["robes", "trousers", "footwear", "headwear"] },
  "pharaoh-hatshepsut": { garments: ["skirts", "headwear"] },
  "roman-toga": { materials: ["wool"], garments: ["skirts"] },
  "justinian-mosaic": { garments: ["robes", "headwear"] },
  "caucasus-kaftan": { materials: ["silk", "bast", "hide"], garments: ["robes"] },
  "dutch-balance": { materials: ["silk", "hide"], garments: ["tops", "headwear"] },
  "french-kitchen-maid": { garments: ["skirts", "headwear"] },
  "ottoman-kaftan": { materials: ["silk", "metal-gems"], garments: ["robes"] },
  "edo-merchant-kosode": { garments: ["robes"] },
  "edo-samurai-kosode": { garments: ["robes"] },
  "victoria-wedding": { materials: ["silk"], garments: ["skirts", "headwear"] },
  "maori-kaitaka": { garments: ["skirts"] },
  "palestinian-thob": { garments: ["robes"] },
  "joseon-official-badge": { materials: ["silk"], garments: ["robes"] },
  "riveted-work-trousers": { materials: ["cotton", "metal-gems"], garments: ["trousers"] },
  "nyc-shirtwaist-strike": { garments: ["tops"] },
  "british-clothing-ration": { garments: ["skirts"] },
  "dior-bar-suit": { materials: ["silk", "wool"], garments: ["tops", "skirts", "underwear-protection"] },
  "kansas-feedsack-dress": { materials: ["cotton"], garments: ["skirts"] },
  "indonesian-batik": { materials: ["cotton", "silk"] },
  "australian-burqini": { materials: ["synthetic"], garments: ["tops", "trousers", "headwear"] },
  "heian-layered-robes": { materials: ["silk"], garments: ["robes", "skirts"] },
  "tellem-fiber-skirt": { materials: ["bast"], garments: ["skirts"] },
  "mongol-nasij-riding-robe": { materials: ["silk", "metal-gems"], garments: ["robes"] },
  "kamakura-market-pilgrims": { materials: [], garments: ["robes", "footwear", "headwear"] },
  "chimu-tunic": { materials: ["cotton", "wool"], garments: ["robes"] },
  "mamluk-qaitbay-coat": { materials: ["metal-gems"], garments: ["underwear-protection"] },
  "shah-jahan-court": { materials: ["metal-gems"], garments: ["robes", "headwear"] },
  "bamako-studio-suit": { garments: ["tops", "trousers"] },
  "futuna-siapo": { materials: ["bast"], garments: ["skirts"] },
  "aklan-pina-weaving": { materials: [] },
  "cambodia-krama": { materials: ["silk", "cotton"], garments: ["skirts", "headwear"] },
  "ur-puabi-adornment": { materials: ["metal-gems"], garments: ["headwear"] },
  "paracas-bird-tunic": { materials: ["wool"], garments: ["robes"] },
  "nasca-paracas-mantle": { materials: ["cotton", "wool"], garments: ["skirts"] },
  "wari-tiwanaku-hats": { materials: ["wool"], garments: ["robes", "headwear"] },
  "inca-highland-everyday": { garments: ["robes", "skirts", "footwear"] },
  "inca-aclla-textiles": { materials: ["metal-gems"], garments: ["skirts"] },
  "inca-royal-toqapu": { materials: ["cotton", "wool"], garments: ["robes"] },
  "andes-colonial-lion-tunic": { materials: ["cotton", "wool"], garments: ["robes"] },
  "taquile-textile-tradition": { garments: ["headwear"] },
  "weijin-hexi-mulberry": { garments: ["tops", "trousers", "headwear"] },
  "sui-lijingxun-necklace": { materials: ["metal-gems"], garments: ["headwear"] },
  "liao-chen-princess-boots": { materials: ["metal-gems"], garments: ["footwear", "headwear"] },
  "yuan-silk-reeling-manual": { materials: ["silk"] },
  "ajanta-attendant-dress": { garments: ["skirts", "headwear"] },
  "borobudur-wrap-and-gift": { garments: ["skirts"] },
  "igbo-ukwu-bast-cloth": { materials: ["bast"] },
  "qilakitsoq-layered-skins": { materials: ["hide"], garments: ["tops", "trousers", "footwear", "headwear"] },
  "chichibu-meisen-kimono": { materials: ["silk"], garments: ["robes"] },
  "daqing-quilted-oilfield-jacket": { materials: ["cotton", "metal-gems"], garments: ["tops", "headwear", "underwear-protection"] },
  "jogbra-athletic-support": { garments: ["underwear-protection"] },
  "sars-era-protective-clothing": { garments: ["robes", "underwear-protection"] },
  "tangail-saree-heritage": { materials: ["cotton", "silk", "bast"], garments: ["skirts"] },
  "manchester-export-swatches": { materials: ["cotton"] },
  "lancashire-powerloom": { materials: ["cotton"] },
  "song-autumn-garden-children": { garments: ["tops", "trousers", "headwear"] },
  "song-crown-prince-investiture": { materials: ["silk"], garments: ["robes", "skirts", "footwear", "headwear"] },
  "william-iii-child-dress": { garments: ["skirts", "headwear"] },
  "dutch-rural-child": { garments: ["skirts"] },
  "delft-courtyard-child": { garments: ["skirts", "headwear"] },
  "dutch-naval-family-child": { garments: ["skirts"] },
  "qing-tongzhi-tiger-robe": { materials: ["silk"], garments: ["robes", "trousers", "footwear", "headwear"] },
  "qing-boat-family-child": { garments: ["tops"] },
  "qing-guangzhou-girl-portrait": { garments: ["tops", "headwear"] },
  "qing-mandarin-family-boy": { garments: ["robes"] },
  "greek-chiton-peplos": { materials: ["bast", "wool"], garments: ["robes", "skirts"] },
  "southern-northern-dynasties-dress": { materials: [], garments: ["robes", "tops", "trousers", "headwear"] },
  "renaissance-tailored-doublet": { materials: ["hide", "silk", "bast", "cotton"], garments: ["tops"] },
  "elizabethan-farthingale-ruff": { materials: ["silk", "metal-gems"], garments: ["skirts", "underwear-protection"] },
  "early-qing-gendered-dress": { materials: ["silk"], garments: ["robes", "tops", "skirts"] },
  "nineteenth-century-mens-suit": { materials: ["wool"], garments: ["tops", "trousers"] },
  "singer-lockstitch-machine": { materials: [], garments: [] },
  "perkin-mauveine": { materials: ["silk"], garments: ["tops", "skirts"] },
  "gandhi-khadi": { materials: ["cotton"], garments: ["skirts"] },
  "nylon-stockings-postwar": { materials: ["synthetic"], garments: ["robes", "footwear"] },
  "shanghai-campus-labor-1964": { garments: ["tops", "trousers"] },
  "shanghai-military-ceremony-1963": { garments: ["tops", "trousers", "headwear"] },
  "jeans-tee-youth": { materials: ["cotton"], garments: ["tops", "trousers", "footwear"] },
  "diqueliang-polyester": { materials: ["cotton", "synthetic"], garments: ["tops"] },
  "waterproof-breathable-city": { materials: ["synthetic"], garments: ["tops", "underwear-protection"] },
  "shanghai-television-worker-1982": { garments: ["tops", "trousers"] },
  "business-casual-workwear": { garments: ["tops", "trousers"] },
};

const materialTerms = {
  silk: /蚕丝|真丝|丝蛋白|丝素|丝绸|丝织|丝[衣缎袍纱罗锦绒线带边]|[夹细]丝衣|缂丝|绢(?!本|画)/,
  cotton: /棉[布纱织纺质絮线花服袍裙衫料裤制袜衣与及、]|涤棉|全棉/,
  bast: /亚麻|苎麻|大麻纤维|黄麻|麻[裤编布织衣纤鞋绳线]|韧皮|内[树]?皮纤维|树皮布/,
  wool: /羊毛|羊绒|毛呢|驼毛|骆驼科(?:动物)?(?:毛)?纤维/,
  hide: /兽皮|鹿皮|羊皮|牛皮|海豹皮|鱼皮衣|毛皮|皮[制鞋袍衣靴料革片]|皮毛|厚皮/,
  synthetic: /尼龙|锦纶|涤纶|涤棉|聚酯|腈纶|氨纶|聚酰胺|聚四氟乙烯|黏胶|人造丝|化学纤维|合成纤维|化纤/,
  "metal-gems": /金属|珠宝|珠饰|珠花|贝珠|宝石|玉[梳璜佩雕片]|绿松石牌饰|金[线箔丝珠链项]|银[丝线靴质钉]|铆钉|铝制|铝盔|鎏金|织金/,
};

const garmentTerms = {
  robes: /[长短童锦小丝皮内外礼]袍|袍[式褂服]|束衣|长衣|长衫|旗袍|朝袍|朝服|小袖|和服|冕服|箭衣|吉服袍|贾马/,
  tops: /短[衣衫袄上]|上[衣装]|[外工]套|夹克|短襦|长襦|罗衫|罩衫|夹袄|中山装|大褂|衬[衣衫]|T恤|马甲/,
  trousers: /裤|腿衣|宽裆/,
  skirts: /裙|纱丽|托加|围[布裹]|披布/,
  footwear: /鞋|靴|袜|凉履|锦履|麻履|木屐|黑舄/,
  headwear: /头[巾饰盔]|冠帽|凤冠|发饰|发巾|箬笠|斗笠|冕服|兜帽|[帽冠]式|[布小毡冠]帽|羽冠|花冠|八角帽|软帽|军帽|童帽|冠靴|幞头/,
  "underwear-protection": /内[衣衫裤]|护[甲具膝腕腿臂]|胸甲|甲衣|锁子甲|胸衣|裙撑|面罩|防护服|安全帽|铝盔/,
};

function classifyAttire(entry) {
  const override = taxonomyOverrides[entry.id];
  const subject = `${entry.title} ${entry.evidence}`;
  return {
    materials: override?.materials ?? Object.keys(materialTerms).filter((key) => materialTerms[key].test(subject)),
    garments: override?.garments ?? Object.keys(garmentTerms).filter((key) => garmentTerms[key].test(subject)),
  };
}

;
const glossary = {
  "襌衣": {
    meaning: "只用一层布、没有夹里或絮料的衣服。",
    scope: "中国古代 · 马王堆西汉墓有丝纱实例",
    ids: ["mawangdui-gauze"],
  },
  "直裾": {
    meaning: "前襟下段沿较直的路线垂下，不继续绕至身后。",
    scope: "中国古代 · 马王堆西汉衣物",
    ids: ["mawangdui-gauze"],
  },
  "曲裾": {
    meaning: "前襟下段延长，沿身体侧面向身后围绕。",
    scope: "中国古代 · 马王堆西汉衣物",
    ids: ["mawangdui-gauze"],
  },
  "交领右衽": {
    meaning: "两片衣襟在胸前相交，左襟盖住右襟，并在右侧收束。",
    scope: "中国古代多见 · 秦俑与汉代成衣",
    ids: ["qin-stable-attendant", "mawangdui-gauze"],
  },
  "缂丝": {
    meaning: "在连续经线上分区织入彩色纬线，像用一小段一小段的线拼出图案。",
    scope: "中国丝织工艺 · 明代服章与袍服",
    ids: ["wanli-twelve-emblems", "ming-badge"],
  },
  "丝罗": {
    meaning: "经线彼此绞绕后留下小孔的丝织物，有多种织法。",
    scope: "中国古代丝织物 · 宋代墓葬留有实物",
    ids: ["song-huang-gold-gauze", "song-zhao-ensemble"],
    aliases: ["白花罗", "素罗"],
  },
  "素纱": {
    meaning: "不加花纹装饰的轻薄纱织物。",
    scope: "中国古代 · 西汉马王堆丝纱衣",
    ids: ["mawangdui-gauze"],
  },
  "绫": {
    meaning: "一种丝织物，斜向排列的交织点可形成斜纹或花样。",
    scope: "中国古代丝织物 · 南宋墓中有实物",
    ids: ["song-zhao-ensemble"],
  },
  "补子": {
    meaning: "缝在官服胸口或背面的纹章，明清常用禽鸟或走兽区分官阶。",
    scope: "中国 · 明清冠服制度",
    ids: ["ming-badge", "ming-civil-badge"],
  },
  "马蹄袖": {
    meaning: "窄袖末端伸出一片弧形袖端，可盖向手背，形似马蹄。",
    scope: "中国 · 清代满洲服装与宫廷袍服",
    ids: ["qing-court-state", "qing-robe"],
  },
  "缺胯长衫": {
    meaning: "衣身下部在胯侧开衩的长上衣，抬腿跨步时更便利。",
    scope: "中国 · 唐代壁画中的劳作者和骑乘人物",
    ids: ["late-tang-dunhuang-processions"],
  },
  "幞头": {
    meaning: "由包头巾发展出的首服，可有软脚或硬脚等不同形制。",
    scope: "中国 · 隋唐以后，五代和宋代有图像",
    ids: ["five-dynasties-quyang-musicians", "song-zhao-ensemble"],
  },
  "花盆底": {
    meaning: "装在鞋底中段的高底，从侧面看像花盆。",
    scope: "中国 · 清代宫廷及部分满洲女性足服",
    ids: ["qing-platform-shoe"],
  },
  "袴褶": {
    meaning: "上穿短衣、下穿裤的套装，可用于出行、军务或日常公务。",
    scope: "中国 · 汉末已有，北朝陶俑可见多种穿法",
    ids: ["southern-northern-dynasties-dress"],
    aliases: ["裤褶"],
  },
  "托加": {
    meaning: "古罗马围披在短袍外的大幅弧边布，在公共场合可显示公民身份。",
    scope: "古罗马 · 广场与公开仪式",
    ids: ["roman-toga"],
  },
  "贾马": {
    meaning: "南亚的长袍，上身向侧面交叠系结，下摆较宽，常可束带。",
    scope: "南亚 · 莫卧儿及德干的服饰史料",
    ids: ["deccan-jama", "shah-jahan-court"],
  },
  "小袖": {
    meaning: "以较小的袖口得名的日本衣式，江户时期形成多样的面料与纹样。",
    scope: "日本 · 江户时期的女性和男性均有穿用",
    ids: ["edo-merchant-kosode", "edo-samurai-kosode"],
  },
  "刺子": {
    meaning: "用一行行平针固定、加厚或修补布层，针脚也可构成图案。",
    scope: "日本 · 劳动外衣与日用织物",
    ids: ["sashiko"],
  },
  "的确良": {
    meaning: "涤纶织物或涤棉混纺布的常用称呼，常被用来做衬衫。",
    scope: "中国 · 20世纪中后期的市场与日常衣着",
    ids: ["diqueliang-polyester"],
  },
  tiraz: {
    meaning: "伊斯兰历史上的题铭织物，也可指生产这类织物的作坊。",
    scope: "早期伊斯兰时期 · 10世纪埃及残片",
    ids: ["tiraz"],
  },
  toqapu: {
    meaning: "安第斯精织品上成组排列的小方格纹，格内常织几何图案。",
    scope: "安第斯 · 印加时期及部分殖民时期织物",
    ids: ["inca-royal-toqapu", "andes-colonial-lion-tunic"],
    aliases: ["t’oqapu", "t'oqapu"],
  },
  "肯特": {
    meaning: "先织窄幅彩条，再把窄条拼成大幅披布的加纳纺织传统。",
    scope: "西非加纳 · 历史织物与现代传承",
    ids: ["kente", "kente-heritage"],
    aliases: ["kente"],
  },
  krama: {
    meaning: "常见格纹的高棉手织布，可用作头巾、围布或包裹物。",
    scope: "柬埔寨 · 历史图像与当代非遗",
    ids: ["cambodia-krama"],
  },
  whatu: {
    meaning: "用横向纤维绞绕纵向纤维而成布的毛利技术，可制作披衣。",
    scope: "奥特亚罗瓦／新西兰 · 毛利纺织",
    ids: ["kaitorete-maori-fibres"],
  },
  chullo: {
    meaning: "带护耳片的安第斯针织帽，护耳可遮住两侧受风部位。",
    scope: "安第斯 · 秘鲁塔基莱岛现代实例",
    ids: ["taquile-textile-tradition"],
  },
  "裙撑": {
    meaning: "穿在裙里的支架，把裙布从腰胯向外撑开，轮廓随式样变化。",
    scope: "欧洲上层服饰 · 16世纪及18世纪有不同形制",
    ids: ["elizabethan-farthingale-ruff", "french-gown"],
  },
  "拉夫领": {
    meaning: "用浆挺布料或蕾丝排成一圈圈褶的领饰，围在颈部。",
    scope: "欧洲 · 16世纪末至17世纪初的正式穿着",
    ids: ["elizabethan-farthingale-ruff"],
  },
  "卡迪布": {
    meaning: "以手纺纱再手织成的布，印度独立运动中常用手纺棉纱。",
    scope: "南亚 · 印度20世纪的手工生产和政治行动",
    ids: ["gandhi-khadi"],
    aliases: ["khadi"],
  },
  "希顿": {
    meaning: "古希腊常见的矩形布袍，肩部可用别针或扣件固定，腰间可系带。",
    scope: "古希腊 · 男性和女性皆有穿用",
    ids: ["greek-chiton-peplos"],
    aliases: ["chiton"],
  },
  "佩普洛斯袍": {
    meaning: "把布的上缘向外翻折，在肩头固定后垂下的古希腊袍衣。",
    scope: "古希腊 · 女子与女神的雕塑常见",
    ids: ["greek-chiton-peplos"],
    aliases: ["peplos"],
  },
};

;
const scene = (sheet, panel, alt, note, type = "AI 人物复原") => ({ sheet, panel, alt, note, type });

const reconstructions = {
  "before-habitual-clothing": scene("origins", 0, "假想的古代河岸和湿地上的脚印", "用足迹引出衣物难保存的问题。即使留下赤足脚印，也无法判断身体其他部位的穿戴。", "AI 环境示意"),
  "morocco-hide-tools": scene("origins", 1, "北非海岸的成人用骨器处理兽皮，身上披裹简单的皮毛", "加工动作参考摩洛哥洞穴的骨制工具与动物骨上痕迹，披裹方式、服层和颜色为推测。"),
  "siberia-eyed-needles": scene("origins", 2, "穿着层叠皮毛的人举起带孔骨针并展示缝线", "骨针的针眼来自考古工具所示结构，皮毛衣的裁片、针脚和层搭为可能的示意。"),
  "catalhoyuk-oak-bast": scene("origins", 3, "安纳托利亚聚落中一位身着粗韧皮织料的成人制作纤维物", "依据遗址中的植物韧皮织物残片。布面粗细、衣形、穿法和制作姿势均属推测。"),
  "hemudu-spinning": scene("china-classical", 0, "河姆渡环境中一名成人坐在木平台上用纺轮加捻纤维", "纺轮与木构环境参照遗址。纤维种类、成衣剪裁和实际穿着组合未定。"),
  "mawangdui-gauze": scene("china-classical", 1, "两位西汉女性的着装对照，左侧是轻薄丝纱外衣，右侧是短袖的朴素劳动衣装", "贵族着装以马王堆直裾素纱襌衣为依据。内外层搭法、颜色及右侧日常劳动形象为综合示意。"),
  "tang-groom": scene("china-classical", 2, "唐代马夫穿短外衣和及膝长靴牵马，旁边的女性骑在马上", "参考唐代马夫俑的翻领、长裤和靴子，并合并骑马仕女材料设置同场人物。"),
  "song-market": scene("china-classical", 3, "宋代桥边市集的船工、摊贩和长袍行人", "参考《清明上河图》中市井人物的衣长、袖口和活动。配色、站位及具体身份为综合示意。"),
  "song-empress-cao": scene("rank-and-craft", 0, "宋代宫廷女性和两名侍女，以不同冠饰和衣缘区分身份", "参考《宋仁宗后坐像》的高冠、袍服及侍女组合。衣纹、颜色和户外站姿为复原示意。"),
  "ming-civil-badge": scene("rank-and-craft", 1, "明代文官身穿圆领袍并佩胸前方形禽鸟服章，旁边有穿短衣的工匠", "根据明代文官补服资料表现衣上章纹位置。图中禽鸟细纹不用于判断官品。"),
  "qing-robe": scene("rank-and-craft", 2, "清代皇室男性身穿明黄色龙纹吉服袍，露出深色袖口", "依据馆藏吉服袍上的明黄色、袖口和龙纹整体布局。人物身份、冠帽、佩饰与完整穿戴组合均为示意。"),
  "canton-boatwomen": scene("rank-and-craft", 3, "广州船户女性身穿宽松深色长衣站在木船旁", "根据威康收藏馆照片观察衣长、袖形和发式，原为黑白照片，颜色与河岸情境为推测。"),
  "canton-merchants": scene("recent", 0, "一名广州商人穿丝质长衣，袖缘带毛皮", "毛皮袖缘、丝衣层次依据约翰·汤姆逊广州照片及馆藏说明。人物和环境为示意。"),
  "canton-official-mufti": scene("across-work", 0, "广州官员穿便服坐于木屋中", "以历史照片题签和外衣轮廓为依据表现便服，颜色与环境为推测。"),
  qipao: scene("recent", 1, "上海女学生与穿丝质旗袍的都市女性并排站在石库门旁", "综合1930年代旗袍实物和当时女学生的短上衣、裙装资料。两人在同一地点相遇为示意。"),
  "huang-baomei-spinning": scene("recent", 2, "20世纪50年代棉纺工人身着棉布外衣在车间停留", "参考1950年代棉纺场景。人物为虚构示意，衣色和车间服装要求因厂而异。"),
  "li-textile-heritage": scene("recent", 3, "海南黎锦的织造者与学习者坐在工作台旁", "参考黎族纺染织绣技艺及使用场景。人物着装与织造动作是综合情境，不对应具体支系。"),
  "kharga-tunic": scene("world", 0, "埃及哈里杰绿洲情境中穿浅色长袖织物袍的成人", "参考出土短袍的面料与裁剪，人物、衣长搭配和场景为情境示意。"),
  "dutch-milkmaid": scene("world", 1, "17世纪荷兰厨房劳作者穿黄色上衣、蓝围裙和浅色头巾", "参考维米尔画中可见的衣色、围裙和头巾。室内环境和人物动作重新构成。"),
  "town-firefighter": scene("world", 2, "江户町人消防员身穿深靛蓝夹棉外套，领口露出里侧装饰", "据馆藏可双面穿的外套表现夹棉与靛蓝色。图样与搭配为示意。"),
  "aircraft-worker": scene("world", 3, "20世纪40年代美国飞机厂工人以头巾束住头发、身穿裤装", "根据战时航空厂档案演示束发、裤装和活动需求。衣色、具体款式和人物均为示意。"),
  "yanghai-wool-trousers": scene("additional", 0, "古代吐鲁番盆地骑乘者身穿织纹可见的羊毛裤，站在马旁", "羊毛裤和宽裆参照洋海遗址实物，外衣、鞋帽、人物与鞍具为推测。"),
  "angkor-bayon-market": scene("additional", 1, "吴哥市场中的成人穿简朴裹布围坐在鱼摊旁", "据巴戎寺浮雕表现市场活动与裹布。面料颜色、上衣和陈设为推测。"),
  "chimu-tunic": scene("additional", 2, "秘鲁北岸的成人穿宽身无袖织纹束衣", "依据馆藏奇穆束衣的宽身、重复图案和边饰。复原纹样以及整套穿戴为示意。"),
  "heje-fishskin-coat": scene("additional", 3, "赫哲传统制衣者展示鱼皮片拼缝的外衣", "鱼皮的拼缝参考博物馆记录。服饰颜色、边饰以及人物和场地为综合示意。"),
  "fort-rock-sandals": scene("footwear-and-status", 0, "行走者脚穿植物纤维编结的平底鞋，前端有覆盖脚趾的编织片", "鞋底和前片参照福特罗克型鞋实物。系带路线、搭配衣物及行走场景为示意。"),
  "french-gown": scene("footwear-and-status", 1, "约1770年法国上层女性身穿带背褶和裙撑的丝质礼服", "参照馆藏礼服的宽裙、肩背褶与中国出口丝绸。花纹、裙撑幅度与具体搭配为示意。"),
  "qing-woman-state-robe": scene("footwear-and-status", 2, "清代宫廷女性身穿杏黄调朝袍及深色外层礼服", "依据馆藏女朝袍的配色与领袖结构。外层搭配、衣纹和首饰并无佩戴者记录。"),
  "dutch-balance": scene("footwear-and-status", 3, "17世纪荷兰富裕家庭女性身穿毛皮镶边的深蓝外套", "依维米尔画中可见的深蓝外套、浅色毛皮镶边与头巾复原。姿势和室内陈设为示意。"),
  "keriya-hide-boots": scene("making-and-daily", 0, "塔里木盆地青铜时代女性穿多层毛织披裹、毡帽和短皮靴", "参考克里雅北方墓地的毡帽、披裹与皮靴。条纹颜色、头发与搭配方式为推测。"),
  "laoguanshan-pattern-loom": scene("making-and-daily", 1, "西汉作坊场景中穿束腰短衣的织工操作木制织机", "依据成都老官山出土的织机模型及织工俑。织机细部、工作姿势和衣色为推测。"),
  "red-skirt": scene("making-and-daily", 3, "两名1980年代都市女性分别穿红色半裙和喇叭长裤走过街巷", "结合电影海报与博物馆展出的衣样。人物、街道及两套款式的搭配为示意。"),
  "riveted-work-trousers": scene("across-work", 1, "19世纪加州劳动者身穿蓝色高腰工装长裤", "以早期铆钉加固工装裤的实物和专利为依据。上衣、吊带、裤脚和工作场景为示意。"),
  "china-sportswear-daily": scene("across-work", 2, "两名现代城市居民身穿运动外套、运动裤和运动鞋步行", "参考专业运动装进入日常休闲后的穿着类型，图中颜色、鞋款和人物是一般情境示意。"),
  "rain-cape": scene("across-work", 3, "雨中户外劳动者披长蓑衣、戴编织斗笠，手提篮筐", "参考清代雨天穿戴图像与蓑衣实物。披穿形式、鞋和具体环境为示意。"),
  "weijin-hexi-mulberry": {
    file: "reconstruction-weijin-hexi-mulberry", width: 1536, height: 1024, type: "AI 全身复原",
    alt: "魏晋河西的采桑女梳高髻、穿交领窄袖束腰短衣和收口裤，手提篮并持短钩",
    note: "高髻、窄袖、束腰和裤腿轮廓参考嘉峪关新城五号墓采桑图。图中的粗织质感、颜色、布鞋和田地环境为推测。",
  },
  "qilakitsoq-layered-skins": {
    file: "reconstruction-qilakitsoq-layered-skins", width: 1024, height: 1536, type: "AI 全身复原",
    alt: "约1475年格陵兰因纽特女性穿兜帽皮衣、层叠皮裤和海豹皮软靴站在海岸",
    note: "依据齐拉基措克出土的兜帽外衣、皮裤和软靴呈现叠穿。内层在图中仅露出衣缘，配色、靴筒高度、面貌与环境为复原选择。",
  },
  "jeans-tee-youth": {
    file: "wardrobe-us-1970s", width: 1536, height: 1024, type: "AI 全身对照",
    alt: "1970年代初美国学生、邮递员、空乘和穿衬衫裙的消费者并排站立",
    note: "学生的牛仔裤与白T恤搭配依据馆藏及捐赠者回忆。其他三位来自近年的制服档案和成衣馆藏，鞋履与人物外貌按各自证据范围补足。",
  },
};

const reconstructedChapters = {
  origins: "before-habitual-clothing",
  sewing: "siberia-eyed-needles",
  early: "hemudu-spinning",
  "bronze-courts": "yanghai-wool-trousers",
  "early-empires": "weijin-hexi-mulberry",
  exchange: "tang-groom",
  city: "song-market",
  "court-trade": "ming-civil-badge",
  "court-global": "qing-robe",
  working: "canton-boatwomen",
  modern: "qipao",
  mass: "huang-baomei-spinning",
  today: "li-textile-heritage",
};

const openingScenes = [
  { entry: "before-habitual-clothing", title: "衣着的起点", text: "看不见远古衣物时，关于早期不穿衣或偶尔披裹的情况，不能确定一个全球共同年代。" },
  { entry: "morocco-hide-tools", title: "皮毛与披裹", text: "骨器和骨上剥皮痕迹支持加工皮毛。围、披或系在身体上的具体办法仍只能推测。" },
  { entry: "siberia-eyed-needles", title: "穿孔与缝合", text: "骨针可以带线通过材料，缝出接缝和合身的部位。早期也有人用其他工具打孔接合。" },
  { entry: "fort-rock-sandals", title: "编结与鞋履", text: "俄勒冈留存的编结凉鞋，有可直接观察的织底和前片。衣鞋保护身体的做法各有材料路径。" },
  { entry: "catalhoyuk-oak-bast", title: "植物纤维织物", text: "保存的织物能看到纤维的交错。各地也继续使用兽皮、树皮和其他覆盖材料。" },
  { entry: "hemudu-spinning", title: "纺线与聚落生产", text: "河姆渡纺轮提示纤维生产已有工具。之后可以从成衣实物进一步观察裁剪与穿法。" },
];

const personReconstruction = {
  ordinary: "canton-boatwomen", affluent: "canton-merchants", official: "ming-civil-badge", royal: "qing-robe",
};

;
const chinaWardrobes = [
  {
    id: "song-jiangnan",
    label: "13世纪前半叶南宋",
    period: "1212—1243年",
    place: "中国 · 南宋江南、福州与宫廷",
    basis: "同期跨地 · 图像及出土实物",
    note: "货郎取自1212年画作，官袍与罗衣分别来自1216年、1243年的墓葬，皇帝据宋宁宗坐像。并排展示的是劳作、家居和视朝等不同场合的穿法，富裕与官职、宗室关系也可能重叠。",
    figures: [
      {
        role: "ordinary",
        title: "乡间流动货郎",
        datePlace: "1212年画作 · 南宋乡间题材",
        occasion: "挑担走村售货",
        material: "以素色布表现劳作衣，画上无法辨出纤维和具体染料。",
        wearing: "短外衣便于迈步，腰部收束，下身留出活动余量。货郎身上的杂物也可能是商品或随身工具。",
        headFeet: "画上可见深色头巾与脚踝处扎束。鞋面与系法按简朴便鞋示意。",
        evidence: "李嵩1212年册页描绘一位离开货担的行商。复原改为站姿，衣色、布质与鞋底是推测。",
        entry: "song-peddler-children",
        sources: [["克利夫兰艺术博物馆 · 李嵩《婴戏货郎图》", "https://www.clevelandart.org/art/1963.582"]],
      },
      {
        role: "affluent",
        title: "福州贵族家庭女子",
        datePlace: "1243年墓葬 · 福州",
        occasion: "富贵家庭女子衣装，以出土单衣为证",
        material: "黄昇墓出土轻薄紫褐罗单衣，衣襟印金彩绘。纱质外衫与内层长裙呈现不同的垂坠感。",
        wearing: "在完整内衣外加罩衫，边缘细窄的金彩图案用来强调衣襟，一眼可与厚实的劳动衣区分。",
        headFeet: "墓中有发髻、鎏金银钗和角篦。复原以简洁的钗饰与丝质便履示意全身搭配。",
        evidence: "黄昇既出身官宦家庭，也是宗室姻亲。单衣有实物，衣裙、发饰和鞋在画面中的组合为示意。",
        entry: "song-huang-gold-gauze",
        sources: [["中国丝绸博物馆 · 黄昇墓出土紫褐色罗印金彩绘花边单衣", "https://www.chinasilkmuseum.com/jz/info_15.aspx?itemid=27859"]],
      },
      {
        role: "official",
        title: "着公服的文林郎",
        datePlace: "1216年墓葬 · 浙江黄岩",
        occasion: "出土殓衣中的正式公服组合",
        material: "赵伯澐墓出土圆领素罗大袖衫。墓葬纺织品已经变色，绿色按正八品服色和策展团队解释呈现。",
        wearing: "圆领大袖长袍束带，下摆接横襕。木笏、袍服与冠带共同标记公务礼仪中的穿着。",
        headFeet: "黑色展脚幞头按宋代公服形制示意。墓葬另有编织鞋和绢袜，全身图中的鞋色和袍靴组合为复原。",
        evidence: "1216年墓葬保存袍服与叠穿层次。颜色依据官阶与同墓物件推定，表面质感、站姿与穿用环境为示意。",
        entry: "song-zhao-ensemble",
        sources: [
          ["中国丝绸博物馆 · 赵伯澐墓丝绸服饰保护修复", "https://www.chinasilkmuseum.com/jsfw/info_212.aspx?itemid=28026"],
          ["台北故宫博物院 · 南薰殿画像中的衣裳服制", "https://www.npm.edu.tw/NewChineseArtDownload.ashx?bid=4237#page=6"],
          ["中国丝绸博物馆策展团队释读 · 赵伯澐公服原色", "https://tidenews.com.cn/news.html?id=3407443"],
        ],
      },
      {
        role: "royal",
        title: "着朱袍的宋宁宗",
        datePlace: "宋宁宗朝（1194—1224年） · 南宋宫廷",
        occasion: "以正式御容表现君主身份",
        material: "按帝王坐像复原朱色大袖袍，衣料取丝织物的垂度。画像本身为绢本。",
        wearing: "圆领长袍束带，袍身以鲜明的朱色和宽袖形成整体轮廓。它属于帝王画像记录的一种服式。",
        headFeet: "馆方标注幞头、朱袍和皂纹靴，可与官员幞头和素色公服对看。",
        evidence: "坐像能确认服色、冠帽与画中的靴。站立后的衣褶和靴的材质细节为推演。",
        sources: [
          ["台北故宫博物院 · 宋宁宗坐像", "https://digitalarchive.npm.gov.tw/Collection/Detail/1871?dep=P"],
          ["台北故宫博物院 · 南薰殿画像中的衣裳服制", "https://www.npm.edu.tw/NewChineseArtDownload.ashx?bid=4237#page=6"],
        ],
      },
    ],
  },
  {
    id: "ming-wanli",
    label: "晚明万历前后",
    period: "约1560年代—1620年",
    place: "中国 · 江南与北京",
    basis: "同一时代 · 江南日常与北京礼仪",
    note: "船上的劳作装、富家寿像、文官服章和皇帝袍冠来自不同场合。以晚明相近年代并排看，短衣和长袍涉及活动与礼仪，织金、锦缎、佩带与帽翅又能显示财富和身份。",
    figures: [
      {
        role: "ordinary",
        title: "江南船上劳作者",
        datePlace: "1588年画册 · 记述明代江南河道",
        occasion: "船上劳动",
        material: "以哑光粗纹布示意水上劳作衣。图册未提供可辨识的精确织物。",
        wearing: "交领短衣、束腰和利于迈步的裤装构成行动轮廓，袖口和衣摆比礼袍收敛。",
        headFeet: "素头巾与平底布鞋用于表现便装。渔船、粮船和市镇中的穿法可以不同。",
        evidence: "1588年绘成的《徐显卿宦迹图》记述早年江南船难和船上军夫。以画中劳作身形为线索，站姿、面料、帽鞋均为示意。",
        sources: [
          ["故宫博物院 · 《徐显卿宦迹图》图像研究", "https://img.dpm.org.cn/Uploads/pdf/4797/T00042_00.pdf#page=1"],
          ["台北故宫博物院 · 王世贞与运河旅程画册", "https://theme.npm.edu.tw/exh111/wangshizhen/ch/page-6.html"],
        ],
      },
      {
        role: "affluent",
        title: "晚明富家寿像中的女子",
        datePlace: "1561年或1620年 · 明代（馆方断代）",
        occasion: "富家寿像",
        material: "抑斋夫人画像用深蓝织锦、白内层和金扣表现华贵。金珠耳饰与点翠发饰增强层次。",
        wearing: "同一件长外衣也能服务于家族身份的展示。画中的鹤纹和腰带与家族品秩相关，图示侧重衣料和叠穿。",
        headFeet: "用点翠金饰表现画像中的头部细节，裙袍下露出的软底鞋为站姿补入。",
        evidence: "馆方将画定在1561年或1620年。它保留寿像中可见的衣饰，鞋型、人物站姿与配色深浅均为示意。",
        sources: [["大都会艺术博物馆 · 阮祖德《抑斋曾叔祖夫人像》", "https://www.metmuseum.org/art/collection/search/36082"]],
      },
      {
        role: "official",
        title: "仪事中的明代翰林文官",
        datePlace: "1588年官员图册 · 明代官署",
        occasion: "仪事与公开公务",
        material: "圆领袍外观按图册中的红色公务场合示意，方形禽鸟纹章借鉴明代补服实物。",
        wearing: "长袍束带，胸前方补置于明显位置。禽鸟可标识文职，但具体鸟种、官品和场合要一起解读。",
        headFeet: "黑乌纱帽的横向帽翅与皇帝冠的向上折角并看。深色靴按同代品官装束示意。",
        evidence: "1588年官员图册显示不同公务中的衣着。复原选择圆领长袍与禽鸟方补，纹样不据此判定一个固定官品。",
        entry: "ming-civil-badge",
        sources: [
          ["故宫博物院 · 徐显卿宦迹图中的经筵进讲", "https://www.dpm.org.cn/Uploads/File/2020/02/18/u5e4bb9aef1b3a.pdf#page=14"],
          ["大都会艺术博物馆 · 明代双孔雀纹服章", "https://www.metmuseum.org/art/collection/search/44079"],
        ],
      },
      {
        role: "royal",
        title: "定陵袍服参照下的万历皇帝",
        datePlace: "万历时期 · 北京定陵",
        occasion: "袍冠据出土物，具体穿用场合待考",
        material: "黄缂丝十二章袍以多色丝线和金线织出团龙及礼制纹样，近看重点在织物和章纹位置。",
        wearing: "以袍式、束带和足部展示帝王装束的全身轮廓。首饰和袍纹的组合依定陵实物与宫廷图像综合示意。",
        headFeet: "乌纱翼善冠有向上折角，皮靴借鉴帝王常服制度。冠、袍与靴并排是复原搭配。",
        evidence: "黄缂丝袍和乌纱翼善冠有定陵实物。出土袍与制度记载的衮冕形制有区别，具体使用场合仍有讨论。",
        entry: "wanli-twelve-emblems",
        sources: [
          ["首都博物馆 · 定陵黄缂丝十二章衮服及乌纱翼善冠", "https://www.museum.bj.cn/zlxx/content/2011-08/11/content_31600.htm"],
          ["故宫博物院 · 明代皇帝冠服与定陵实物研究", "https://www.dpm.org.cn/Uploads/File/pdf/7e/9d/29/7e9d2966b483b7070957f17f849a0fa0.pdf"],
        ],
      },
    ],
  },
];

;
const europeAsiaWardrobes = [
  {
    id: "france-1770s",
    label: "法国1770年代",
    period: "约1770—1779年",
    place: "法国 · 巴黎、王室与军队",
    basis: "同一年代的版画、服饰实物和王室肖像",
    note: "裁缝为顾客试衣时也可能穿天鹅绒或丝袜。富裕女装的轮廓、军官的团属颜色和国王的加冕披风，分别来自时装、职务与礼仪。",
    figures: [
      {
        role: "ordinary",
        title: "巴黎裁缝",
        datePlace: "1778年版画 · 巴黎",
        occasion: "裁缝为顾客试衣",
        material: "榛褐外衣的黑色领边和膝裤用天鹅绒，樱红背心是针织衣，袜子为灰色丝织。",
        wearing: "外衣敞开，露出针织背心、褶饰领巾和袖口。膝裤在长袜上方结束。",
        headFeet: "室内未戴帽，脚穿方扣鞋。",
        evidence: "依据1778年《法国服饰图集》手工上色版画的图像与文字，呈现一名服务时装客户的店铺裁缝。",
        sources: [["荷兰国立博物馆 · 1778年裁缝试衣版画", "https://id.rijksmuseum.nl/200518718"]],
      },
      {
        role: "affluent",
        title: "穿定制礼服的上层女性",
        datePlace: "约1770年 · 法国（馆藏实物断代）",
        occasion: "上层社交",
        material: "服料是18世纪前期的中国外销丝绸，晚些时候在法国裁制成衣。",
        wearing: "胸衣收紧上身，两侧裙撑放宽轮廓，背褶自肩部垂下，肘袖口有两层饰边。",
        headFeet: "盘发和织物面低跟鞋参照同代装束，鞋尖在裙缘前略露。",
        evidence: "约1770年法式礼服实物提供面料与结构证据，头发、当日配鞋和穿着者无法从实物辨认。",
        entry: "french-gown",
        sources: [
          ["大都会艺术博物馆 · 法式礼服", "https://www.metmuseum.org/art/collection/search/82495"],
          ["大都会艺术博物馆 · 法国宫廷服饰的裙撑和配鞋", "https://www.metmuseum.org/perspectives/costume-institute-visitors-to-versailles"],
        ],
      },
      {
        role: "official",
        title: "图赖讷步兵团军官",
        datePlace: "1779年服制 · 法国图赖讷步兵团",
        occasion: "军官制式装",
        material: "浅色羊毛制服点缀玫瑰色袖口与银质纽扣，衣里用亚麻。",
        wearing: "长外套内搭背心和膝裤，袖口颜色、纽扣及肩部的肩章系带提供团属和职务线索。",
        headFeet: "黑色折角帽与扣式皮鞋，腿部搭配参照1779年同团着装图。",
        evidence: "外套是按1779年制度制作的馆藏实物。配帽、鞋和腿部穿搭借同团士兵图补足，军官个人搭配未详。",
        sources: [
          ["提康德罗加堡博物馆 · 图赖讷团军官外套", "https://fortticonderoga.org/experience/museum-exhibitions/revolutionary-anthology/power-of-place/yorktown-pop/"],
          ["法国国家图书馆 · 1779年法军制服图册目录", "https://catalogue.bnf.fr/ark:/12148/cb35810727m"],
          ["1779年法军制服原图 · 图赖讷团", "https://lossoldaditosdeplomo.com/wp-content/uploads/2023/09/Uniformes-de-las-tropas-francesas.pdf#page=39"],
        ],
      },
      {
        role: "royal",
        title: "路易十六的加冕礼服",
        datePlace: "1776年御像 · 法国王室",
        occasion: "加冕礼服与正式画像",
        material: "宝蓝色披风有金色百合纹，翻出带黑斑的白色貂皮，内层可见白色丝织衣和蕾丝。",
        wearing: "长披风、礼服、长袜和勋饰共同构成正式王家形象。肖像中王冠放在一旁。",
        headFeet: "头戴扑粉的白色假发，白色长袜下露浅色扣鞋，鞋跟带红色。",
        evidence: "参照1776年正式肖像所传的站立全身版本。衣着反映加冕仪式和官方肖像的呈现方式。",
        sources: [
          ["卢浮宫 · 路易十六全身王家礼服肖像", "https://collections.louvre.fr/ark:/53355/cl010061038"],
          ["凡尔赛宫 · 男装与路易十六的加冕鞋袜", "https://artsandculture.google.com/story/DQWR2Lm-GHocKg?hl=en-GB"],
        ],
      },
    ],
  },
  {
    id: "late-edo",
    label: "江户后期",
    period: "19世纪上半叶—1860年代",
    place: "日本 · 江户、京都及越前藩",
    basis: "同代异地，市街职业与宫廷场合",
    note: "町人消防、商家夏衣、幕府高官礼装和京都即位礼各有穿衣场合。孝明天皇在京都举行即位礼，松平春嶽的身份来自幕府任职与藩主地位。",
    figures: [
      {
        role: "ordinary",
        title: "江户町人消防员",
        datePlace: "19世纪中叶 · 江户或明治初期（馆方归类）",
        occasion: "城市消防队着装",
        material: "靛染厚棉布多层绗缝，外表素净，反面有故事彩绘。",
        wearing: "短外套可翻面，里面穿短上衣、下搭裤子。衣料质地粗厚，开口能带出少量里侧纹饰。",
        headFeet: "馆方记载同质地头巾和袜也用于这套衣着，复原补搭草鞋。",
        evidence: "参考19世纪中叶存世的棉夹外套、内衣和裤子。馆方将藏品时代定为江户或明治，鞋与实际头足穿搭为示意。",
        entry: "town-firefighter",
        sources: [["大都会艺术博物馆 · 消防夹棉外套与配件", "https://www.metmuseum.org/art/collection/search/82175"]],
      },
      {
        role: "affluent",
        title: "富裕商家的未婚女性",
        datePlace: "19世纪上半叶至中叶 · 日本（馆藏振袖断代）",
        occasion: "富裕商家未婚女性的正式衣着",
        material: "淡黄轻薄苎麻经友禅防染，衣面有雪、竹和梅花。",
        wearing: "把长袖单衣交叠后以宽带系紧。垂袖显出振袖轮廓，夏天穿着轻便透气，冬景纹样借季节反差带来凉意。",
        headFeet: "以同时期样式补盘发、分趾足袋和朴素木屐。",
        evidence: "维多利亚国立美术馆以富裕町人审美解释19世纪上半叶至中叶的苎麻振袖。具体衣主及一同穿用的鞋、发饰未详。",
        sources: [
          ["维多利亚国立美术馆 · 雪景苎麻振袖", "https://www.ngv.vic.gov.au/explore/collection/work/154709/"],
          ["维多利亚国立美术馆 · 藏品年代及解说", "https://www.ngv.vic.gov.au/labels/kimono-artwork-labels-didactics/"],
        ],
      },
      {
        role: "official",
        title: "幕府高阶官员的束带",
        datePlace: "1860年代 · 越前松平家与幕府",
        occasion: "官员履行高规格礼仪",
        material: "黑色位袍见于越前松平家藏品。石饰带、袴和履为束带的组成部分。",
        wearing: "圆领宽袖袍外束石带，下面配袴。朝廷的礼服制度也用于幕府特定仪式，有位阶的役人和大名可据身份穿用。",
        headFeet: "戴礼冠，配深色礼履。冠、袴与鞋及其颜色依礼装类型补足。",
        evidence: "参考越前松平家传黑袍和礼服规制。该家族的松平春嶽1862年任幕府政事总裁职，图像代表服制与身份，具体人、日和穿戴组合未定。",
        sources: [
          ["福井市立乡土历史博物馆 · 江户礼仪服装与松平家黑袍", "https://www.history.museum.city.fukui.fukui.jp/tenji/kaisetsusheets/122.pdf#page=1"],
          ["日本国立国会图书馆 · 松平春嶽任职档案", "https://ndlsearch.ndl.go.jp/rnavi/kensei/matsudairashunngaku1"],
        ],
      },
      {
        role: "royal",
        title: "孝明天皇即位礼",
        datePlace: "19世纪中叶 · 京都宫廷",
        occasion: "天皇即位礼",
        material: "赤色大袖与裳上有十二章纹样。银、彩珠和水晶组成从腰间垂下的双玉佩。",
        wearing: "上穿大袖、下着裳，两边各垂一串玉佩。宫廷使用此种唐式冕服举行即位礼，1847年的孝明天皇即位礼是最后一例。",
        headFeet: "彩珠冕冠与朱漆木胎礼履，鞋内配红地锦袜。",
        evidence: "服式依据宫内厅的礼服形制档案及传世物，冠形另参考后来的档案摹图。人物面容、完整纹样布局和布料落褶属于复原。",
        sources: [
          ["日本宫内厅 · 礼服形制及1847年沿用记录", "https://shoryobu.kunaicho.go.jp/Gallery/f6f38af747704712851e00b400bed18e"],
          ["皇居三之丸尚藏馆 · 孝明天皇玉佩、礼鞋和锦袜", "https://shozokan.nich.go.jp/wp-content/uploads/2026/03/22kyuteishozokunobi_fullpage.pdf#page=47"],
          ["日本文化遗产数据库 · 孝明天皇御料冕冠图", "https://online.bunka.go.jp/db/heritages/detail/576559"],
        ],
      },
    ],
  },
];

;
const globalWardrobes = [
  {
    id: "thebes-18th",
    label: "新王国底比斯",
    period: "约前1479—前1425年",
    place: "埃及 · 底比斯",
    basis: "同城邻期 · 墓室图像与神庙雕像",
    note: "侍者、宾客和维齐尔均依同一墓室的图像。法老参考哈特谢普苏特神庙坐像。墓室图、神庙像和出土鞋履各有不同用途，复原中的站姿、织物手感和足部搭配须分别看待。",
    figures: [
      {
        role: "ordinary",
        title: "宴席侍者",
        datePlace: "约公元前1479—前1425年 · 底比斯雷赫米拉墓",
        occasion: "为宴席宾客侍奉",
        material: "浅色素布，参照同地纺织传统表现为亚麻质感。",
        wearing: "朴素长衣，适合持器服务，衣面没有宾客的宽领珠饰。",
        headFeet: "深色长发与简单额饰参照画中侍者，脚下用同地植物纤维凉鞋作为穿法示意。",
        evidence: "底比斯维齐尔雷赫米拉墓中，侍者被画成年纪较小的女孩。由成人演示这类长衣，亚麻与鞋型是复原取样。",
        sources: [
          ["大都会艺术博物馆 · 宴席女性与侍者", "https://www.metmuseum.org/art/collection/search/557623"],
          ["大都会艺术博物馆 · 同地植物纤维凉鞋", "https://www.metmuseum.org/art/collection/search/545130"],
        ],
      },
      {
        role: "affluent",
        title: "宴席女宾",
        datePlace: "约公元前1479—前1425年 · 底比斯雷赫米拉墓",
        occasion: "在宴席作客",
        material: "浅色细布和多色宽领饰，细布质感按亚麻示意。",
        wearing: "画中女宾披浅色长衣，颈肩的宽领饰在宴席场合特别醒目。",
        headFeet: "长深色发式与宽领饰见画面，平底皮凉鞋按同地实物示意。",
        evidence: "墓室临摹保存两名女宾的装饰和宴席角色。女宾各自的身份、财产与鞋履无独立记录。",
        sources: [
          ["大都会艺术博物馆 · 雷赫米拉墓宴席图", "https://www.metmuseum.org/art/collection/search/557623"],
          ["大都会艺术博物馆 · 同地皮凉鞋", "https://www.metmuseum.org/art/collection/search/545129"],
        ],
      },
      {
        role: "official",
        title: "维齐尔雷赫米拉",
        datePlace: "约公元前1479—前1425年 · 底比斯雷赫米拉墓",
        occasion: "作为维齐尔参与正式仪式",
        material: "画像中的白色衣料与编饰深色假发。",
        wearing: "礼仪长衣，参考他在供桌前的形象表现出较规整的白衣轮廓。",
        headFeet: "戴深色纹理假发。皮凉鞋取同城近年代实物样式，作为足部复原。",
        evidence: "墓室壁画临摹能辨认其官职、礼仪场合和白衣。完整站姿、布料厚薄与这次礼仪的鞋履仍靠推测。",
        sources: [
          ["大都会艺术博物馆 · 雷赫米拉与母亲接受供奉", "https://www.metmuseum.org/art/collection/search/544657"],
          ["大都会艺术博物馆 · 雷赫米拉墓专题释文", "https://www.metmuseum.org/de/-/media/files/about-the-met/curatorial-departments/egyptian/facsimiles/2013_rekhmire_web.pdf?sc_lang=en#page=18"],
          ["大都会艺术博物馆 · 同地皮凉鞋", "https://www.metmuseum.org/art/collection/search/545129"],
        ],
      },
      {
        role: "royal",
        title: "法老哈特谢普苏特",
        datePlace: "约公元前1473—前1458年 · 底比斯戴尔拜赫里",
        occasion: "神庙雕像中的王室礼仪形象",
        material: "贴身长裙按浅色细亚麻表现，搭配宽领、腕镯和踝镯。",
        wearing: "取女法老以长裙形象接受供奉的坐像复原，首饰表现王室礼仪。",
        headFeet: "戴 khat 王室头巾，足部依坐像表现；踝镯的宽轮廓也是区别线索。",
        evidence: "神庙雕像明确保留长裙、头巾和首饰的形制。织物颜色、材质与由坐改立后的衣褶属推测。",
        entry: "pharaoh-hatshepsut",
        sources: [
          ["大都会艺术博物馆 · 戴 khat 头巾的哈特谢普苏特", "https://www.metmuseum.org/art/collection/search/547761"],
        ],
      },
    ],
  },
  {
    id: "mughal-early-17th",
    label: "17世纪初的莫卧儿南亚",
    period: "约1590—1630年代",
    place: "南亚 · 莫卧儿宫廷及相关地区",
    basis: "同一历史阶段 · 工地细密画、服装实物与宫廷肖像",
    note: "工匠参照较早绘成的《阿克巴纪事》场景，富裕穿着者借17世纪、馆方推定产于德干的实物。后两位有具名宫廷肖像。看披裹、右侧系襟和束腰怎样区分活动及场合，也留意四个案例的资料来自不同地点。",
    figures: [
      {
        role: "ordinary",
        title: "建造工地劳动者",
        datePlace: "1590年代画作 · 《阿克巴纪事》营建题材",
        occasion: "工地营建",
        material: "朴素粗织布，画面材料以素色棉布质感示意。",
        wearing: "浅色布在腰部围束、便于抬石和劳作，上身搭一层简单裹布。",
        headFeet: "小头巾只用单色裹束，赤脚为劳作画面的一种表现。",
        evidence: "1590年代《阿克巴纪事》画中可辨认工地劳动者与督工。小幅画不足以核实纤维品种、每人的足部装备与跨地区穿法。",
        sources: [
          ["维多利亚与阿尔伯特博物馆 · 法塔赫布尔工人图", "https://www.vam.ac.uk/shop/prints/animals/workmen-building-the-city-of-fathpur-2009BX3710.html"],
          ["弗吉尼亚美术馆 · 阿格拉堡工地画展览图录", "https://vmfa-museum-production-storage.s3.amazonaws.com/f03c12b3-3a66-4112-a8f2-baefdbf6eddd/MughalsLargePrintGuide.pdf#page=18"],
          ["《阿克巴纪事》画中劳工着装研究", "https://dergipark.org.tr/en/download/article-file/2842909#page=12"],
        ],
      },
      {
        role: "affluent",
        title: "穿绘花长袍的上层男子",
        datePlace: "17世纪 · 德干（产地推定）",
        occasion: "用绘花棉袍表现上层正式衣着",
        material: "彩绘、贴金的棉布。由染绘和表面装饰突出织物成本与工艺。",
        wearing: "贾马长袍右侧系结、袍摆散开，特长衣袖在前臂聚拢，内搭窄腿裤。",
        headFeet: "以同期画像补出简单头巾与便鞋。袍服实物只提供身体部分的证据。",
        evidence: "实物定为17世纪，产地推定在德干，穿着者姓名和官职均未确认。上层男子是穿用情境的复原。",
        entry: "deccan-jama",
        sources: [
          ["大都会艺术博物馆 · 彩绘贴金棉质贾马袍", "https://www.metmuseum.org/art/collection/search/448247"],
          ["同期头巾与鞋型研究", "https://dergipark.org.tr/en/download/article-file/2842909#page=13"],
        ],
      },
      {
        role: "official",
        title: "统兵官员穆扎法尔汗",
        datePlace: "约1630年肖像 · 莫卧儿宫廷文化圈",
        occasion: "具名武官的正式留像",
        material: "肖像中有细纹袍与腰带，具体纤维不能由画面确证。",
        wearing: "长贾马袍外束宽腰带，衣摆下露窄裤。统军身份可由另一份宫廷编年画核实。",
        headFeet: "肖像可见裹头巾、短身翘头式鞋。鞋面材质及袍和裤的颜色深浅经复原处理。",
        evidence: "约1630年的具名肖像提供礼服线索。画中穿着所表现的是这位官员的场合形象。",
        sources: [
          ["大都会艺术博物馆 · 具名的穆扎法尔汗肖像", "https://www.metmuseum.org/art/collection/search/451294"],
          ["英国皇家收藏 · 宫廷编年图与统军身份", "https://www.rct.uk/collection/publications/eastern-encounters/the-decapitation-of-khan-jahan-lodi-3-february-1631"],
        ],
      },
      {
        role: "royal",
        title: "莫卧儿皇帝沙贾汗",
        datePlace: "1627—1628年肖像 · 莫卧儿宫廷",
        occasion: "即位初期的宫廷肖像",
        material: "轻薄花纹袍、织金腰带、珠串与宝石。",
        wearing: "浅粉色长袍遮至腿部，紧脚内裤露在袍下。宽腰带与多层珠饰集中显露在腰和胸前。",
        headFeet: "深色头巾上有宝石饰件，足部依这幅露台画像以赤足呈现。",
        evidence: "1627—1628年画像来自即位初期。细密画描绘的光环与天使属于宫廷象征，复原取其具体衣装。",
        entry: "shah-jahan-court",
        sources: [
          ["大都会艺术博物馆 · 1627—1628年沙贾汗露台肖像", "https://www.metmuseum.org/art/collection/search/451270"],
          ["大都会艺术博物馆 · 莫卧儿宫廷图像研究", "https://www.metmuseum.org/-/media/files/learn/for%20educators/publications%20for%20educators/islamic%20teacher%20resource/unit5.pdf#page=48"],
        ],
      },
    ],
  },
];

;
const shanghaiWardrobe = {
  id: "shanghai-1930s",
  label: "1930年代上海",
  period: "约1930—1937年",
  place: "中国 · 上海",
  basis: "同城同年代 · 通勤、校园、消费与执勤",
  note: "同在1930年代上海，指定布料制作的旗袍可以是校服，选料和剪裁更讲究的旗袍也可以是都市时装。工厂女工的通勤衣与公共租界华警的制服说明，职业和机构同样影响穿衣。四位人物的站姿与部分搭配为示意。",
  figures: [
    {
      role: "ordinary", roleLabel: "工厂劳动", title: "上班途中的工厂女工", entry: "shanghai-textile-industries",
      datePlace: "1933年所刊照片 · 上海",
      occasion: "搭车去工厂上班",
      material: "浅色素布上衣有可见的褶皱和使用痕迹。图中以普通棉纺织物示意，照片很难辨认精确纤维。",
      wearing: "宽松、有活动余量的日常短衣配长裤。这里表现上班路上的穿着，进车间后的防护与服装规定还要按厂、按工种查证。",
      headFeet: "低束发参照通勤照片。纺织女工的访谈记录中可见布鞋和长裤，图中的鞋面与裤型为同期衣式示意。",
      evidence: "史沫特莱1933年出版物收录同乘一车去上班的上海工厂女工；图中参照照片的浅色上衣和朴素发式补足站立全身。",
      sources: [
        ["亨廷顿图书馆 · 史沫特莱《Chinese Destinies》1933年本", "https://www.huntington.org/collections/lib-654359"],
        ["1933年通勤女工原照复印 · 史沫特莱原书第266页附图", "https://cnm2606.yilu.org/files/readings/s07/hershatter-regulatory-regimes.pdf#page=24"],
        ["上海市档案馆 · 民国时期上海纺织企业档案指南", "https://www.shda.gov.cn/daly/gczn/202509/t20250919_74642.html"],
        ["虚拟上海 · 1930年代上海纺纱车间的女工", "https://www.virtualshanghai.net/Photos/Images?ID=645"],
        ["韩起澜《Sisters and Strangers》 · 女工访谈，第138—139页", "https://books.google.com/books/about/Sisters_and_Strangers.html?id=fI5hQgAACAAJ"],
      ],
    },
    {
      role: "student", roleLabel: "学校生活", title: "穿旗袍校服的务本女中学生",
      datePlace: "1934届学生口述 · 上海务本女中",
      occasion: "穿学校指定布料做的校服",
      material: "1934届毕业生回忆，旗袍使用学校指定的布料。哑光、素色的视觉表现用于和都市花绸对照，纤维和具体衣色为示意。",
      wearing: "全身是素面立领旗袍。合度的长度和宽松度表现朴素的校园衣式，不同女校、季节的规定可以不同。",
      headFeet: "短发、浅袜与低跟圆口鞋为同期学生搭配的示意。口述提供校服类型，未逐项记下鞋袜。",
      evidence: "依据1934届务本女中毕业生徐修梅关于指定布料旗袍校服的口述。人物按成年学生呈现，襟扣、袖长、颜色和鞋袜为视觉推测。",
      sources: [
        ["陕西师范大学 · 民国上海女子教育口述史（徐修梅访谈）", "https://wsc.snnu.edu.cn/info/1018/1223.htm"],
        ["哥伦比亚大学馆藏扫描 · 1933年《玲珑》第102期上海女校毕业照片", "https://archive.org/details/linglong_1933_102"],
      ],
    },
    {
      role: "affluent", roleLabel: "都市时装消费", title: "穿花丝绸旗袍的消费者", entry: "qipao",
      datePlace: "1930年代 · 上海都市（同期馆藏成衣参照）",
      occasion: "定制与穿用都市旗袍",
      material: "采用有花纹、表面可见细密纹理的丝织物。材料花色和成本都可随消费能力、裁缝与场合不同。",
      wearing: "立领和斜襟扣合，省道及剪裁使衣身随身体下垂。衣长与侧开衩高度在1930年代也有变化。",
      headFeet: "波浪短发及低跟皮鞋表现同代都市搭配，具体鞋袜和发型为示意。",
      evidence: "依据馆藏1930年代丝质旗袍和博物馆关于上海旗袍的策展研究，重新组合花色、头发和鞋。图中人物未署名。",
      sources: [silk("yz/info_18.aspx?itemid=25734", "华装风姿：中国百年旗袍展"), met(88093, "1930年代丝质旗袍")],
    },
    {
      role: "official", roleLabel: "公共执勤", title: "公共租界工部局华警",
      datePlace: "1934年 · 上海公共租界成都路警务所",
      occasion: "警员穿制服留影",
      material: "制服布以厚实的深色织物表现，照片中的具体纤维和色值未确定。",
      wearing: "扣合的制式上衣、腰带和配套长裤构成执勤装。纽扣和衣领的编号标记帮助识别机构与岗位。",
      headFeet: "大檐帽参照同机构影像，图中低帮系带鞋为示意。1929年警长训练照可见高筒靴，可用于对照不同制服场合。",
      evidence: "1934年成都路警务所留有华警个人像及同代合影。画面用于比较制式装和校园、通勤、时装，具体领章与穿着季节以原档案为准。",
      sources: [
        ["布里斯托大学 · 1934年成都路警务所华籍警员", "https://hpcbristol.net/visual/St-s008"],
        ["布里斯托大学 · 上海公共租界工部局巡捕合影", "https://hpcbristol.net/visual/pe01-099"],
        ["布里斯托大学 · 1929年华警警长训练所全身照", "https://hpcbristol.net/visual/Bi-s058"],
      ],
    },
  ],
};

;
const tangWardrobe = {
  id: "tang-court-city",
  label: "唐代 · 马背与宫廷",
  period: "7世纪末至8世纪上半叶前后",
  place: "中国 · 乾陵陪葬墓与同代陶俑",
  basis: "近同时期 · 唐墓壁画与陶俑对照",
  note: "马夫与骑马仕女表现骑乘相关的衣着，礼宾官员和侍女取自乾陵两座陪葬墓的壁画。官服与宫廷衣装各有使用场合。陶俑和壁画出自不同地点，身份依据来自各馆的释读。",
  figures: [
    {
      role: "ordinary",
      title: "在唐代墓俑中出现的中亚马夫",
      entry: "tang-groom",
      datePlace: "7世纪末至8世纪上半叶 · 唐代（馆藏墓俑断代）",
      occasion: "驭马与照料马匹",
      material: "以朴素的织物和相对结实的靴面表现户外劳动着装。三彩俑的釉面与实衣的用料、染色属于不同证据。",
      wearing: "宽翻领短外衣束腰，长裤收进及膝靴筒，便于接近马匹、行走和整理鞍辔。大都会馆方将这套式样与西亚联系起来。",
      headFeet: "低圆顶软帽贴头，帽缘在颈侧下垂。及膝靴参照俑身结构，软帽的纤维和靴面的材质依形制示意。",
      evidence: "依据7世纪末至8世纪上半叶三彩马夫俑上的衣领、头帽、裤装和靴筒。站姿和衣料配色是复原选择。",
      sources: [
        ["大都会艺术博物馆 · 唐三彩马夫俑", "https://www.metmuseum.org/art/collection/search/42383"],
        ["中国丝绸博物馆 · 胡汉之间：唐代丝绸与丝路服饰", "https://www.chinasilkmuseum.com/zz/info_17.aspx?itemid=28162"],
      ],
    },
    {
      role: "affluent",
      title: "戴帷帽出行的骑马仕女",
      entry: "tang-rider",
      datePlace: "7世纪 · 唐代（乾陵陪葬墓与同代陶俑参照）",
      occasion: "骑马出行",
      material: "彩绘骑马俑可见红衣与彩色围巾。用较轻的织物表现围巾和帽帷的垂坠，原衣纤维与颜色的精细程度未能确定。",
      wearing: "红色窄袖短衣搭较宽长裤。短衣和裤装见于骑行图像，帷帽与围巾提供出行时的遮护。",
      headFeet: "黑色宽檐帷帽下组合垂到颈边的布帛。深色尖头骑靴参考同代其他骑马俑，细节为复原搭配。",
      evidence: "主要参考河南博物院的窄袖短衣、宽裤与帷帽，并用大都会博物馆相近年代陶俑作对照。上层出行情境是馆方释读，这些陶俑未确认具体人物。",
      sources: [
        ["河南博物院 · 彩绘戴帷帽骑马女俑", "https://www.chnmus.net/ch/collection/appraise/details.html?id=512157604994293381"],
        ["大都会艺术博物馆 · 唐三彩陶仕女骑马俑", "https://www.metmuseum.org/art/collection/search/42379"],
        ["深圳博物馆 · 敷彩骑马女陶俑", "https://www.shenzhenmuseum.com/worksDetail?id=1789588704617320448"],
      ],
    },
    {
      role: "official",
      title: "穿朝服的唐代礼宾官员",
      datePlace: "8世纪初 · 陕西乾陵章怀太子墓",
      occasion: "接待来宾与使者",
      material: "壁画中的红袍、白裙和腰绶各有清晰的轮廓与色彩。用细织料表现礼服垂度，原衣织造无法从壁画直接判断。",
      wearing: "宽袖红袍下露出白裙，腰间系绶带，手持笏板。袍、裙、带和笏共同表明这是礼仪穿着。",
      headFeet: "头戴笼冠，足蹬朝天履。鞋尖翘起，鞋面色与鞋底厚度按图像作复原。",
      evidence: "章怀太子墓东壁《客使图》中的唐朝官员提供全身依据。陕西历史博物馆将三人释为鸿胪寺官员，学界对具体职官还有其他辨识。",
      sources: [
        ["陕西历史博物馆 · 章怀太子墓《客使图》", "https://www.sxhm.com/collections/detail/468.html"],
        ["宁夏文物考古研究所 · 章怀太子墓《客使图》补考", "https://www.nxkg.org.cn/silukaogu/786.html"],
      ],
    },
    {
      role: "court",
      roleLabel: "宫廷侍女",
      title: "《宫女图》里的宫廷侍女",
      entry: "tang-court-attendant",
      datePlace: "8世纪初 · 陕西乾陵永泰公主墓",
      occasion: "侍奉与随行",
      material: "以轻薄织物表现肩披的帔帛，长裙有较多垂褶。画面可见数种裙色，纤维、密度和配色组合属于复原选择。",
      wearing: "窄袖短襦配曳地长裙，帔帛松搭肩上。襦裙和披帛与骑马者的宽裤、长靴形成不同的活动轮廓。",
      headFeet: "高髻与双螺髻等形象来自壁画。长裙脚下露出如意云头履的翘尖，鞋身其余部分作示意。",
      evidence: "永泰公主墓壁画描写的是宫廷侍奉者，图中分辨出领队和随行宫女。全身图参考其中一类装束，站姿和单人的裙色为复原选择。",
      sources: [
        ["陕西历史博物馆 · 永泰公主墓《宫女图》", "https://www.sxhm.com/collections/detail/510.html"],
        ["陕西历史博物馆 · 《宫女图》的短襦、帔帛与云头履", "https://www.sxhm.com/info/industry/detail/14049.html"],
        ["中国国家博物馆 · 永泰公主墓石椁仕女线刻", "https://www.chnmuseum.cn/zp/zpml/gjwxbt/201912/t20191210_179244.shtml"],
      ],
    },
  ],
};

;
const overseasWardrobe = {
  id: "asante-kumasi-1817",
  label: "1817年阿散蒂库马西",
  period: "1817年",
  place: "西非 · 阿散蒂王国库马西（今加纳）",
  basis: "同城同年 · 街市图、接见记述与库马西织物",
  note: "英国使节鲍迪奇在1817年到访库马西，1819年出版街市图和接见记述。街贩取自街市图，其余三位取自宫廷接见。显贵也可能掌有职务，四个站姿用来对照日常劳动、财富、职务和王权在穿着上的表现。",
  figures: [
    {
      role: "ordinary",
      title: "阿杜姆街女商贩",
      datePlace: "1817年见闻 · 西非库马西",
      occasion: "在阿杜姆街摆摊交易",
      material: "素色棉布参考使团1817年在库马西收集的本地织物与在织棉布。",
      wearing: "以朴素的裹布表现临街交易的穿着，垂量与布褶按站姿补出。",
      headFeet: "简单发式和赤足是复原取样。街市图中的人物较小，无法确认她的发式和鞋履。",
      evidence: "《阿杜姆街一角》画出一名坐在垫上、持称金秤的女性，面前陈列陶烟斗。同图还有织工和织机。她在图中的穿衣细节有限，织物的种类参考同地所采实物。",
      sources: [
        ["美国自然历史博物馆 · 《阿杜姆街一角》图版", "https://digitalcollections.amnh.org/archive/Part-of-Adoom-Street--No--9-2URM1T9XS5L9.html"],
        ["British Art Studies · 1817年库马西街市、织机与织物研究", "https://britishartstudies.ac.uk/issues/28/adinkra-from-kumase-to-the-british-museum/"],
      ],
    },
    {
      role: "affluent",
      title: "接见中的富裕地方显贵",
      datePlace: "1817年见闻 · 西非库马西",
      occasion: "地方显贵参加接见",
      material: "大幅条织披布。接见记述记载昂贵织物使用了从进口丝织物拆出的彩色丝线。",
      wearing: "布在身上披裹，布端覆过一肩。彩色条纹取十九世纪库马西丝棉肯特布为参照。",
      headFeet: "细丝带绕额，搭有色皮凉鞋。接见记述在这群人中提到绿色、红色与白色皮凉鞋。",
      evidence: "鲍迪奇的接见记述第35至36页描述地方显贵及其随员的大幅披布、丝额带与鞋履。馆藏条织物说明当地工艺，图中组织、配色和组合取样自相近传统。",
      entry: "kente",
      sources: [
        ["加纳大学藏本 · 鲍迪奇接见记述第35至36页", "https://ugspace.ug.edu.gh/server/api/core/bitstreams/a33a5f6e-4d2e-4aab-823d-fc9ce025f9cd/content#page=44"],
        ["大都会艺术博物馆 · 十九世纪库马西丝棉肯特布", "https://www.metmuseum.org/art/collection/search/85576"],
      ],
    },
    {
      role: "official",
      title: "宫廷发言人",
      datePlace: "1817年见闻 · 西非库马西宫廷",
      occasion: "在王身边承担发言职责",
      material: "条织披布参考同场衣装。饰金木杖是发言人可辨认的职务标志。",
      wearing: "披布绕身，手持直立权杖。宫廷发言人代传王命，也参与劝谏和交涉。",
      headFeet: "发式和皮凉鞋参照同场其他人物补出，具体鞋饰与服色没有逐人记录。",
      evidence: "接见记述第38页写到国王身边的四名发言人佩有饰金手杖，能据此确认职务标志。杖头造型取简化示意，衣料图案由同城织物补足。",
      sources: [
        ["加纳大学藏本 · 鲍迪奇接见记述第38页", "https://ugspace.ug.edu.gh/server/api/core/bitstreams/a33a5f6e-4d2e-4aab-823d-fc9ce025f9cd/content#page=47"],
        ["大都会艺术博物馆 · 阿散蒂宫廷金饰与发言人权杖", "https://www.metmuseum.org/essays/gold-in-asante-courtly-arts"],
      ],
    },
    {
      role: "royal",
      title: "奥塞·邦苏王",
      datePlace: "1817年见闻 · 西非库马西宫廷",
      occasion: "国王出席接见",
      material: "深绿丝披布，配珠额带、金项饰和脚踝金饰。",
      wearing: "深绿长幅披布围裹全身。大幅布与金饰在正式接见中共同呈现王权。",
      headFeet: "珠带环绕双鬓，额上以白色颜料画尖形冠纹。柔软白皮凉鞋的脚背带配金银饰件。",
      evidence: "接见记述第38至39页逐项描述国王的披布、额饰和凉鞋。国王当时坐着，图中的站姿和相应衣褶用于同尺度对照。",
      sources: [
        ["加纳大学藏本 · 鲍迪奇记述国王第38至39页", "https://ugspace.ug.edu.gh/server/api/core/bitstreams/a33a5f6e-4d2e-4aab-823d-fc9ce025f9cd/content#page=47"],
        ["大英博物馆 · 1817年使团与奥塞·邦苏王", "https://www.britishmuseum.org/sites/default/files/2024-01/Asante_regalia_to_be_displayed_in_Ghana_for_first_time_in_150_years.pdf#page=2"],
      ],
    },
  ],
};

;
const andesWardrobes = [
  {
    id: "inca-cusco-early-16th",
    label: "16世纪初 · 印加高地",
    period: "约1500—1530年代初",
    place: "安第斯 · 库斯科与帝国高地",
    basis: "近同时期 · 安第斯编年史、征服初期记述与存世衣物",
    note: "同样是套穿的无袖束衣，高地耕作者、帝国队列侍从和君主的织料、纹样以及取得衣物的途径都有区别。受选纺织者的衣裙则展示了肩针固定矩形织物的办法，也把制作衣物的劳动纳入对照。四种身份来自不同场景，部分轮廓参考约1615年的安第斯手稿追述。",
    figures: [
      {
        role: "ordinary", roleLabel: "高地农事", title: "穿粗织束衣的高地耕作者", entry: "inca-highland-everyday",
        datePlace: "约16世纪初 · 印加高地（约1615年图像追录）",
        occasion: "高地日常耕作",
        material: "用近本色的粗纺骆驼科纤维表现便于维护的日常织物。家庭能取得哪些毛线和染料，会影响这类衣物的厚度与配色。",
        wearing: "不束腰的直身无袖束衣（unku）套在腰布外，外加一方可随天气取下的披布。及膝衣摆留下翻土、行走所需的腿部活动余量。",
        headFeet: "素织头带用来约束头发，头带形状按同期织物做法示意。露趾凉鞋以皮底与窄带固定足部，带子布局参照实物和同类鞋履。",
        evidence: "瓜曼·波马约1615年的开土图留下了农事和衣着轮廓。皮带凉鞋另有存物依据。所画站姿、披布搭法、颜色和鞋带细部是复原选择。",
        sources: [
          ["瓜曼·波马 · 《新编年史与善政》第1153页开土图", "https://commons.wikimedia.org/wiki/File:Guam%C3%A1n_Poma_1615_1153_agosto.png"],
          ["史密森尼国家美洲印第安人博物馆 · 推定印加皮凉鞋", "https://americanindian.si.edu/collections-search/object/NMAI_203683"],
          ["Christine D. Beaule · 安第斯高地殖民前后原住民服饰研究", "https://doi.org/10.4067/S0718-10432018005001301"],
        ],
      },
      {
        role: "court", roleLabel: "受选纺织者", title: "拿纺锤的受选女性（aclla）", entry: "inca-aclla-textiles",
        datePlace: "约16世纪初 · 印加受选女性居所（约1615年图像追录）",
        occasion: "受组织的纺线劳动",
        material: "裹衣与肩披用致密织物表现。帝国组织一些受选女性纺织供宫廷、礼仪等使用的精布，她们身上的确切纤维和染色未详。",
        wearing: "到踝的长裹衣（anaku）靠肩部和腰带收拢。肩披（lliklla）在胸前以圆头金属针相联，织带（chumpi）固定腰身。",
        headFeet: "长发披下，参考手稿纺线段落。平底皮凉鞋借用安第斯高地同类鞋履作全身搭配示意。",
        evidence: "瓜曼·波马手稿第298页描绘受选女性及其监督者，图中服装可对照肩针实物。此处呈现一位成年纺织者，站姿、色彩和鞋履为复原选择。",
        sources: [
          ["丹麦皇家图书馆 · 约1615年手稿第298页", "https://permalink.kb.dk/permalink/2006/manus/253/eng/298/"],
          ["《ABE Journal》· 受选女性居所与原住民图像原始研究", "https://doi.org/10.4000/16dnd"],
          met(309229, "安第斯服装肩针 tupu"),
        ],
      },
      {
        role: "official", roleLabel: "帝国队列", title: "卡哈马卡会见队列的印加侍从", entry: "inca-tunic",
        datePlace: "1532年 · 卡哈马卡（近同期馆藏束衣参照）",
        occasion: "随王进入会见队列",
        material: "用高规格骆驼科纤维精织成大块黑白棋格，肩部有红色 V 纹和刺绣边。醒目的纹样让列队人员相隔一段距离也能辨认。",
        wearing: "直筒的无袖束衣从头套入，不束腰，穿在腰布外。国家控制部分精织束衣的生产与分配，可用作服役奖励或政治赠礼。",
        headFeet: "朴素头带和皮底系带凉鞋参考安第斯同类用物。1532年记述提供队列的棋格衣线索，未逐项描述帽鞋。",
        evidence: "西班牙征服者随员赫雷斯记载，1532年阿塔瓦尔帕进入卡哈马卡广场时，走在队伍前面清理道路的一队人穿着棋格服。图按大都会艺术博物馆的存世束衣补足黑白配色、红色领肩和收边。",
        sources: [
          met(751901, "黑白棋格束衣 2017.674 与1532年服装记述"),
          ["赫雷斯《征服秘鲁实录》· 段落071022", "https://intiyana.org/bibliodig/files/original/f589ccf5180f687325f7ab56f0b2b958e1f63187.pdf"],
          ["史密森尼国家美洲印第安人博物馆 · 推定印加皮凉鞋", "https://americanindian.si.edu/collections-search/object/NMAI_203683"],
        ],
      },
      {
        role: "royal", roleLabel: "君主礼装", title: "佩红流苏的印加君主礼装", entry: "inca-royal-toqapu",
        datePlace: "15世纪中叶至16世纪前期 · 安第斯（馆藏束衣断代）",
        occasion: "君主礼仪与政治会见",
        material: "依据满幅彩格束衣，使用棉经与染色骆驼科细毛纬线的细密效果。小格彩纹体现选料、染色、精细织造所需的工时和穿用权限。",
        wearing: "矩形布对折，两侧缝合并留出臂孔，形成及膝的无袖衣。满幅小格纹（t’oqapu）铺在主要看面上，高等级穿者的常见用法也包括集中装点领口或腰部。",
        headFeet: "贴额的织带垂红流苏（mascaypacha），配圆盘耳饰。低平带状凉鞋参考手稿轮廓和同类鞋履，鞋带配色为复原选择。",
        evidence: "衣形和配色参考敦巴顿橡树园的满幅格纹束衣，馆方认为可能由君主穿用。冠饰和耳饰参考瓜曼·波马的君主图。图中容貌与搭配为综合复原。",
        sources: [
          ["敦巴顿橡树园 · 满幅 t’oqapu 束衣 PC.B.518", "https://museum.doaks.org/objects-1/info/23071"],
          ["丹麦皇家图书馆 · 瓜曼·波马手稿第86页君主图", "https://permalink.kb.dk/permalink/2006/manus/253/eng/86/"],
          ["Christine D. Beaule · 安第斯服饰研究与君主流苏", "https://doi.org/10.4067/S0718-10432018005001301"],
        ],
      },
    ],
  },
];

;
const prehistoricWardrobe = {
  id: "prehistoric-wear",
  label: "史前 · 缝合、叠穿与鞋履",
  period: "距今约3.96万年—公元前3300年前后",
  place: "伊比利亚、西伯利亚、北美与阿尔卑斯",
  basis: "跨时期 · 从工具痕迹到可辨认的衣物",
  note: "四个案例来自不同地区，按大致年代排列。骨器可说明加工动作，编鞋可说明足部结构，奥茨才保留了可拼接检视的多件衣物。不同环境一直可以并用皮料、植物纤维与多层组合，这组对照呈现的是证据变化和穿着的用途。",
  figures: [
    {
      role: "unknown", roleLabel: "皮革加工示意", title: "把预先打孔的皮片接起来",
      datePlace: "距今约3.96万年 · 伊比利亚卡尼亚尔斯", entry: "canyars-leather-punch",
      occasion: "把预打孔的皮料连接起来",
      material: "用哑光皮片模拟将软质材料裁大或裁小，再沿边接合。依据是骨垫板上的孔列与复制实验，皮料本身未留存。",
      wearing: "图中用及膝衣和绑带示意。可沿侧面的针脚看规则孔距如何帮助接边和修补，实际衣摆、袖口及束腰办法未知。",
      headFeet: "自然发式与皮革裹足用来补齐人物全身，帽鞋未见直接证据。",
      evidence: "骨垫板上的孔痕与实验中隔着皮革打孔留下的痕迹相近。缝合皮革有工艺依据，完整衣式、性别和社会身份均为场景选择。",
      sources: [["Doyon 等 · 卡尼亚尔斯打孔垫板原始研究", "https://doi.org/10.1126/sciadv.adg0834"]],
    },
    {
      role: "unknown", roleLabel: "寒地穿着示意", title: "用分层皮毛护住身体和脚",
      datePlace: "距今约3.3万年 · 亚纳河流域", entry: "siberia-eyed-needles",
      occasion: "寒冷环境下活动",
      material: "以毛面外层和较薄皮革内层表示遮风、保温的不同需求。遗址的带眼针、骨锥和针筒提供了细致缝制的线索。",
      wearing: "假设采用覆盖肩、臂、腿并留有活动余量的分层组合。寒地移动和重复修补是理解这套搭配的出发点。",
      headFeet: "合头的软兜帽、绑扎式软靴是防风保暖的形制示意，亚纳河遗址未保存对应的成衣和鞋帽。",
      evidence: "针、针残件和工具表明居民可进行多类针线工作。层数、颜色及露出的针脚属复原设定，也无法从工具确定制作者的身份。",
      sources: [["Gilligan 等 · 旧石器时代带眼针，含亚纳河资料", "https://doi.org/10.1126/sciadv.adp2887"]],
    },
    {
      role: "unknown", roleLabel: "编鞋实物", title: "福特罗克的植物纤维编鞋",
      datePlace: "距今约1.02万—9300年 · 北美俄勒冈", entry: "fort-rock-sandals",
      occasion: "穿纤维编鞋行走",
      material: "鞋以蒿属树皮纤维为代表。粗纤维作纵向骨架，横向绞编固定鞋底，前端用较细纤维包住脚趾。身上的皮料为示意。",
      wearing: "从粗编鞋底到细编趾盖，保护足底时仍可活动脚趾。衣身只示意覆盖身体和束扎，未发现与这双鞋配套的衣物。",
      headFeet: "鞋后侧的圈套穿过细绳，围踝收紧。馆藏编鞋有磨损和泥土痕迹，可看出鞋履经常参与出行。发式为示意。",
      evidence: "俄勒冈大学博物馆公布了鞋的实物、结构线图和直接年代。图里鞋底的磨损、鞋面色泽和人物服装按整体展示补足。",
      sources: [
        ["俄勒冈大学自然与文化史博物馆 · 大盆地古代编鞋", "https://natural-history.uoregon.edu/collections-galleries/great-basin-sandals"],
        ["俄勒冈大学自然与文化史博物馆 · 鞋底、趾盖和围踝绳的线图", "https://natural-history.uoregon.edu/collections-galleries/great-basin-sandals/sandals-drawings"],
      ],
    },
    {
      role: "unknown", roleLabel: "成套衣物遗存", title: "奥茨的皮袍、护腿和分层鞋",
      datePlace: "约公元前3300—前3100年 · 阿尔卑斯山", entry: "otzi-clothes",
      occasion: "高山行走与保暖",
      material: "外袍由浅深相间的羊皮和山羊皮拼缝，毛面朝外。外袍及护腿可见使用和补缝的痕迹，说明修补是延长衣物使用期的一部分。",
      wearing: "两条独立的山羊皮护腿，上部系到腰带，下缘用环连鞋。腰间另有羊皮兜裆。外袍的系合方法为推测，原袖未留存。",
      headFeet: "有颏带的熊皮帽。依馆方复原，鞋有皮面、低矮鞋底，里面的韧皮系网用来兜住隔热的干草。图中只能看到外面。",
      evidence: "奥茨身边的服装残片经过复原研究整理。皮袍的具体闭合、色泽、图中站姿为复原选择，生前职业与身份仍无定论。",
      sources: [
        ["南蒂罗尔考古博物馆 · 奥茨衣着与修补", "https://www.iceman.it/en/oetzi/clothing"],
        ["南蒂罗尔考古博物馆 · 奥茨的鞋和皮袍复原", "https://www.iceman.it/en/news/new-reconstruction-of-the-iceman-s-shoes-and-coat_440"],
      ],
    },
  ],
};

const wovenClothWardrobe = {
  id: "early-woven-cloth",
  label: "早期织物 · 从纺线到成衣",
  period: "约公元前6700—前2200年",
  place: "安纳托利亚、中国长江下游与埃及",
  basis: "跨地区 · 工具、织物残片与成衣结构",
  note: "同一张图依次呈现韧皮织物、河姆渡的纺线工具、埃及的亚麻衣和钱山漾的绢片。它们各自说明从取纤、纺线、织片到裁缝的不同环节。塔尔汗衣的上半部有实物形制，其余多以披裹和持布展示材料。",
  figures: [
    {
      role: "unknown", roleLabel: "经纬织物", title: "恰塔霍裕克的树皮纤维布",
      datePlace: "约公元前6700—前6500年 · 安纳托利亚", entry: "catalhoyuk-oak-bast",
      occasion: "在聚落加工韧皮纤维",
      material: "部分出土织物的韧皮纤维经显微辨认来自当地栎树。图中用纤维本色的经纬织纹表现这种布的质感。",
      wearing: "整块布披裹、用细绳固定是展示柔软布幅的示意。地方树木也能供给纺织原料，制布与绳索制作共享取纤、捻线等工序。",
      headFeet: "未给人物加帽饰或鞋，原样式没有足够的证据。",
      evidence: "原研究辨认的是埋藏中留下的织物与绳索。布幅尺寸、裹法、配色和使用者身份均未确定。",
      sources: [["Rast-Eicher 等 · 恰塔霍裕克的本地纤维与早期织布", "https://www.cambridge.org/core/journals/antiquity/article/use-of-local-fibres-for-textiles-at-neolithic-catalhoyuk/294D8367B55E0A752ACC1825035840FC"]],
    },
    {
      role: "unknown", roleLabel: "纺线工具", title: "河姆渡居民用纺轮捻线",
      datePlace: "约公元前5000年起 · 浙江余姚", entry: "hemudu-spinning",
      occasion: "使用纺轮捻线",
      material: "图中以没有明显光泽的朴素布料示意。遗址的纺轮和骨针提示纤维加工与缝合，单件工具无法鉴定所用纤维。",
      wearing: "画中简易披裹、束系的穿法用于展示手部纺线动作。纺轮让纺锤转动得更稳定，捻好的线可以接着织布、编结或用于缝补。",
      headFeet: "束发和露足为劳动场景的示意，原穿戴组合及季节未定。",
      evidence: "河姆渡考古陈列可并读纺轮、骨针和陶器编织痕。人物性别、衣长及裁剪属于复原选择。",
      sources: [
        ["中国国家博物馆 · 古代中国远古时期与纺织工具", "https://m.chnmuseum.cn/portals/0/web/zt/gudai/detail1.html"],
        silk("gskt/info_319.aspx?itemid=27785", "女红千年：女性视角下的纺织技艺"),
      ],
    },
    {
      role: "unknown", roleLabel: "测年成衣", title: "塔尔汗亚麻衣的 V 领和褶袖",
      datePlace: "公元前3482—前3102年 · 埃及塔尔汗", entry: "tarkhan",
      occasion: "穿用经裁剪与缝合的衣服（场合未定）",
      material: "三片带浅灰条纹的手织亚麻布组合，布面保留褶痕。纤维材料和成衣年代可由实物和测年检视。",
      wearing: "复原保留了 V 形领口和胸、袖的褶。与整幅布直接披裹相比，接缝和折褶能改变活动余量及穿上身后的轮廓。原下摆长度未存。",
      headFeet: "简单束发与露足为示意。这件衣物没有一同留下可用于配对的鞋帽。",
      evidence: "塔尔汗墓地的亚麻衣在成堆织物中发现，保存下来的部分提供上半身证据。图中的裙长、穿用者外貌和身份来自复原设定。",
      sources: [
        ["伦敦大学学院皮特里博物馆 · 塔尔汗亚麻衣", "https://www.ucl.ac.uk/engage/museums-collections/petrie-museum-egyptian-and-sudanese-archaeology/top-objects-petrie-museum/tarkhan-dress"],
        ["伦敦大学学院 · 碳十四测年与服装结构", "https://www.ucl.ac.uk/news/2016/feb/ucl-petrie-museums-tarkhan-dress-worlds-oldest-woven-garment"],
      ],
    },
    {
      role: "unknown", roleLabel: "绢片与窄带", title: "钱山漾的平纹绢和斜编丝带",
      datePlace: "约公元前2400—前2200年 · 浙江湖州", entry: "qianshanyang-silk",
      occasion: "把制丝、织绢与编带放在一起观察",
      material: "遗址有平纹绢片、丝带、丝线，也有麻类织物。人物手中并置细薄绢片与窄丝带，衣身用较粗织料示意。",
      wearing: "用持布展示出土品类。细致的取丝、并线和织造是观察聚落工艺的着眼点，这些布料怎样分配、缝衣或作饰带仍要看具体出土证据。",
      headFeet: "束发、露足和围裹都用来补足全身形象。尚无法从出土织片确定当时的鞋帽。",
      evidence: "实物能辨认经纬组织与人字形丝带，衣式和穿用者身份没有留存。展示中的色彩与布片尺寸属示意。",
      sources: [silk("yz/info_18.aspx?itemid=25787", "钱山漾一期的丝麻织物与年代"), silk("jz/info_15.aspx?itemid=5376", "钱山漾遗址的丝织物")],
    },
  ],
};

;
const sumerWardrobe = {
  id: "ur-early-dynastic",
  label: "早王朝乌尔",
  period: "约公元前2600—前2400年",
  place: "美索不达米亚 · 乌尔（今伊拉克南部）",
  basis: "同城邻期 · 镶嵌画、宴饮滚印与王室墓葬",
  note: "乌尔王室墓地的镶嵌画把负载者与赴宴者放在上下两层。普阿比墓出土的滚印补充了女侍者的长穗衣饰，墓里还保留普阿比本人的首饰。四人并列可看出劳动、侍奉、赴宴和王室入葬装束的区别，织物颜色与部分足部细节属于复原。",
  figures: [
    {
      role: "ordinary", roleLabel: "物资搬运", title: "携带货物的负载者", entry: "ur-labor-and-banquet",
      datePlace: "约公元前2550—前2400年 · 乌尔",
      occasion: "运送货物",
      material: "以未染色的粗毛织物表现短围裙。镶嵌画提供裙子形状和边饰，实际纤维粗细、颜色未确定。",
      wearing: "单块布在腰间围束，短裙下露出腿，上身不另披衣。裙摆较短，抬运时更便于迈步。图中的布包是货物的示意。",
      headFeet: "参考和平面负载者近似剃短的发式和露足形象。图面尺寸有限，站姿与发式细节为示意。",
      evidence: "依据《乌尔军旗》和平面下层运送牲畜和货物的人物。画面可辨认其活动，个人的财产、从属关系和日常穿衣仍未确定。",
      sources: [
        ["大英博物馆 · 《乌尔军旗》", "https://www.britishmuseum.org/collection/object/W_1928-1010-3"],
        ["大英博物馆 · 和平面全图与搬运人物", "https://www.britishmuseum.org/sites/default/files/2019-09/Visit_Mesopotamia_KS2b.pdf#page=14"],
      ],
    },
    {
      role: "ordinary", roleLabel: "宴席服务", title: "递杯的宴席女侍者", entry: "ur-labor-and-banquet",
      datePlace: "约公元前2550—前2400年 · 乌尔",
      occasion: "在宴席递杯侍奉",
      material: "用平整的素色织物表现长衣，边缘留一道可见的长穗。滚印呈现纹理，具体纤维和底色仍未知。",
      wearing: "衣料在一侧肩上搭住并沿身体垂下。女侍者的长衣与从事搬运的男子短围裙属于不同活动中的衣式。",
      headFeet: "后颈的低髻取自宴饮滚印。未能确认原型的足部细节，图中按同代造像表现露足。",
      evidence: "普阿比墓的一件滚印有女宾、女侍和演奏者。馆方能辨出裙装的长穗、发髻与递送酒食的动作。单肩穿法参考同代尼普尔造像，作乌尔小幅图像的视觉补充。",
      sources: [
        ["宾夕法尼亚大学博物馆 · 普阿比墓宴饮滚印", "https://collections.penn.museum/collections/object/47880"],
        ["大都会艺术博物馆 · 尼普尔同代单肩长衣造像", "https://www.metmuseum.org/art/collection/search/329080"],
      ],
    },
    {
      role: "affluent", roleLabel: "宴席宾客", title: "穿厚缘围裙的赴宴男子", entry: "ur-labor-and-banquet",
      datePlace: "约公元前2550—前2400年 · 乌尔",
      occasion: "赴宴",
      material: "借浅色羊毛的厚绒质感表现裙面的层叠纹理。同类苏美尔造像也见簇绒或穗边，但具体是皮毛还是毛织处理，单靠镶嵌画无法判断。",
      wearing: "围裙从腰部落到小腿，宽松而有重垂的裙缘。图中的酒杯标示宴席身份，原图赴宴者为坐姿。",
      headFeet: "头部没有可辨冠饰，脚按图像表现露足。复原人像的身高、从坐姿改为站姿后的裙长为示意。",
      evidence: "参照《乌尔军旗》和平面的上层人物。根据坐席、举杯与较厚的裙缘呈现宴饮装束，具体名号、职务或财富无从核实。",
      sources: [
        ["大英博物馆 · 《乌尔军旗》和平面出土记录与释读", "https://www.britishmuseum.org/collection/object/W_1928-1010-3"],
        ["大英博物馆 · 和平面全图", "https://www.britishmuseum.org/sites/default/files/2019-09/Visit_Mesopotamia_KS2b.pdf#page=14"],
        ["大都会艺术博物馆 · 苏美尔早王朝雕像中的簇绒与穗边", "https://www.metmuseum.org/essays/early-dynastic-sculpture-2900-2350-b-c"],
      ],
    },
    {
      role: "royal", roleLabel: "王室墓葬", title: "佩戴多层金叶与串珠的普阿比", entry: "ur-puabi-adornment",
      datePlace: "约公元前2600—前2450年 · 乌尔王室墓地 PG 800",
      occasion: "出土于普阿比的葬仪组合",
      material: "头饰和身体首饰有出土的金片、青金石、红玉髓等材料。浅色底衣以同代织物质感示意，原料和颜色未定。",
      wearing: "从紧贴颈部的项圈向下，肩部到腰际排列多股珠串。用及踝的单肩长衣承托饰件是复原选择。",
      headFeet: "出土头饰包含叠层金叶、彩珠额带、七花金梳和大新月形金耳环。复原图简化了金叶和花梳，组件数量以馆藏为准。底衣衣摆与露足为示意。",
      evidence: "依据乌尔王室墓地PG 800的出土位置与普阿比的具名印章。馆方将其头衔释为王后，是否以自己的名义统治仍有讨论。图据墓葬穿戴呈现，生前何时使用各件首饰无法确定。",
      sources: [
        ["宾夕法尼亚大学博物馆 · 普阿比头饰与王室墓葬", "https://collections.penn.museum/collections/highlights/neareast/puabi.php"],
        ["宾夕法尼亚大学博物馆 · 普阿比的七花金梳", "https://collections.penn.museum/collections/object/6667"],
        ["宾夕法尼亚大学博物馆 · 普阿比穿戴复原解说", "https://collections.penn.museum/collections/videos/video/1084"],
      ],
    },
  ],
};

;
const shangWardrobe = {
  id: "shang-yinxu",
  label: "晚商 · 安阳殷墟",
  period: "约公元前13—前11世纪",
  place: "河南安阳 · 殷墟商都",
  basis: "同城晚商 · 甲骨、铸铜作坊、玉石人像与织物印痕",
  note: "从协田劳作、作坊制范，看到武职上层和王室的正式衣着。甲骨和作坊证明了活动，玉石雕像保留部分衣冠轮廓，青铜器上的丝织印痕显示精细织造。四人是依据同城相近时期的遗存合成的站立形象，农人和工匠的完整穿戴推测较多。",
  figures: [
    {
      role: "ordinary", roleLabel: "普通人 · 协田", title: "参加集体耕作的农人",
      datePlace: "晚商 · 安阳殷墟",
      occasion: "集体耕作",
      material: "选用无染色感的粗织植物纤维，借麻葛的表面质感表现劳动用布。卜骨只记录耕作，衣料品种、织物密度和颜色为示意。",
      wearing: "短上衣在胸前交叠，腰下围到膝下，窄袖和短下摆留出弯腰、抬臂和迈步的空间。形制取自同代人像的上衣下裳语汇，配作耕衣属于推测。",
      headFeet: "简束头发和露足用来表现田间情境。卜骨没有记下这群人的发式或鞋履，不能根据露足判断其社会地位。",
      evidence: "《王大令众人曰协田》刻辞见商王组织集体耕作。图中仅借此确定活动场合，参与者的具体身份、服色、穿戴均未在刻辞中确定。",
      sources: [
        ["中国国家博物馆 · “王大令众人曰协田”刻辞卜骨", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202107/t20210728_250885.shtml"],
        ["上海博物馆 · 殷墟妇好墓跽坐人形玉佩的窄袖形制", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992"],
        ["首都博物馆 · 殷墟妇好墓展对晚商衣料的说明", "https://capitalmuseum.org.cn/exhibition/195433359fe24960be82c5fad40cd43d"],
      ],
    },
    {
      role: "ordinary", roleLabel: "工匠 · 铸铜制范", title: "孝民屯作坊的制范工匠",
      datePlace: "晚商 · 殷墟孝民屯",
      occasion: "铸铜作坊制范",
      material: "深褐粗织布和手上干泥表现整理陶范的工作。殷墟发现铸铜作坊与陶范，工匠衣料的纤维、颜色和厚度没有直接证据。",
      wearing: "短衣窄袖、裹裳束腰，以免操作时拖碰。手持小块陶范，提示从制模、刻纹到组合外范的环节。礼器与兵器生产涉及多道技术工序，专门作坊和王都的供给联系紧密。",
      headFeet: "头发以低束带收拢，闭趾平底软履采用朴素轮廓。鞋底、帽式和袖长用来说明劳动功能，孝民屯暂缺可据此复原的一整套工匠穿戴。",
      evidence: "考古辨认出孝民屯成规模的铸铜遗迹，附近部分墓葬可能与手工业人群有关。画面表现处理陶范的环节，尚无法核实具体工种的专属穿戴。",
      sources: [
        ["中国社会科学网 · 发掘研究所见殷墟作坊与都邑空间", "https://www.cssn.cn/lsx/lsx_kgx/202210/t20221024_5552691.shtml"],
        ["中国社会科学网 · 孝民屯发掘报告与手工业人群", "https://www.cssn.cn/kgxc/kgxc_kghs/202207/t20220728_5430926.shtml"],
        ["上海博物馆 · 晚商玉佩上的窄袖衣", "https://www.shanghaimuseum.net/mu/frontend/pg/article/id/CI00010992"],
      ],
    },
    {
      role: "official", roleLabel: "官员 · 武职上层", title: "着带纹长袍的王朝武职人物",
      datePlace: "晚商 · 殷墟花园庄与西北冈",
      occasion: "王朝武职的正式场合",
      material: "用较平密的深色织物表现长袍。石人上的阴刻能辨认衣边纹样，却没有留下纤维、颜色或织绣工艺。",
      wearing: "左襟压右襟，胸腹间束宽带，袖口、衣襟和下摆留连续几何边纹。长袍与纹带展示正式场合可辨的装饰投入，现有证据无法把这种样式对应到具体官阶。",
      headFeet: "原石人缺肩部以上，图中束发和闭趾软履属于全身复原选择，鞋料与鞋底形状未定。",
      evidence: "武职角色参照殷墟花园庄东地亚长墓出土的铭文铜钺等材料。袍式取自西北冈1004与1217号墓残片拼合的跪坐石人，两项证据来源不同，图中的站姿和穿用者是综合复原。",
      sources: [
        ["河南博物院 · 花园庄54号墓出土铭文“亚长”铜钺", "https://www.chnmus.net/ch/collection/appraise/details.html?id=512153397841720215"],
        ["中研院史语所 · 殷墟西北冈右衽束带残石人", "https://museum.sinica.edu.tw/collection/7/item/206/"],
      ],
    },
    {
      role: "royal", roleLabel: "王室 · 正式衣着", title: "以妇好墓玉人为参照的王室女性",
      entry: "shang-fuhao-jade",
      datePlace: "晚商 · 殷墟妇好墓",
      occasion: "王室正式着装示意",
      material: "用深赭色丝织物质感表现精细衣料。妇好墓铜器上有回纹绮等织物印痕，能确认织造技艺。图中丝料用于外袍、纹样的位置和颜色均为复原选择。",
      wearing: "微高交领、窄长袖的及踝衣袍用宽带收束，腹前悬长条饰。宽带、垂饰和纹边增加了衣着在正式场合中的可辨性。甲骨与墓葬也显示妇好参与祭祀，图中并未指定某项典礼的礼服。",
      headFeet: "盘绕发辫和额前横卷冠饰来自腰佩宽柄器玉人的轮廓。低帮布履、冠头材料和具体配色为推测。",
      evidence: "衣冠参考妇好墓编号 M5:371 的跪坐圆雕玉人。出土地点能确定，玉人原来表现的具体人物仍有不同解释。画面把跪坐改为站姿，以便看清衣摆和鞋履，面貌为复原形象。",
      sources: [
        ["故宫博物院 · 《夏商出土古玉鉴考》妇好墓 M5:371（图二十九）", "https://www.dpm.org.cn/Uploads/File/2020/02/16/u5e490960e0d37.pdf#page=28"],
        ["中国丝绸博物馆 · 殷墟妇好墓青铜礼器上的丝织印痕", "https://www.chinasilkmuseum.com/gskt/info_319.aspx?itemid=28471"],
        ["中国国家博物馆 · 妇好在王室中的角色与祭祀", "https://www.chnmuseum.cn/zl/zlhg/201812/t20181220_32176.shtml"],
      ],
    },
  ],
};

;
const zhouWardrobe = {
  id: "zhou-chu",
  label: "东周 · 战国楚地",
  period: "约公元前4世纪中后期至前3世纪初",
  place: "楚国 · 江汉地区",
  basis: "近同时期 · 楚墓漆绘与织物、楚简与信节、楚都作坊",
  note: "公元前323年的鄂君启节、约前316年的包山楚简提供身份线索。包山漆画记录出行和迎宾，马山楚墓保留衣袍、鞋履，纪南城铸锡作坊记录专业劳动。把四种人并排，可以看出短衣和窄袖如何方便走动，长袍、冠和织锦如何参与礼仪。色彩、搭配与个人外貌依证据范围作示意。",
  figures: [
    {
      role: "ordinary", roleLabel: "普通人 · 出行随从", title: "短衣束带的步行随从",
      datePlace: "约公元前316年 · 湖北荆门包山",
      occasion: "贵族乘车出行时随行",
      material: "素麻布用来表现较朴素的日常衣料。楚地织物与麻鞋有出土实例，漆画无法鉴定随从身上衣物的纤维和底色。",
      wearing: "参考包山漆奁上随车步行者的窄短衣式，复原成及膝短衣，交襟束腰。较窄的袖口和较短的衣摆便于赶路、疾行和随车照应。",
      headFeet: "低头巾束发和腿部收束是复原搭配。深色低帮麻布履借鉴马山所出麻面、草衬与麻线底的鞋，原画人物的鞋结构难以辨认。",
      evidence: "湖北省博物馆所藏包山二号墓漆奁绘有贵族车马和随行人物。随从身份从图像场合辨认，个人财产、法律身份、衣料与鞋帽仍待考证。",
      sources: [
        ["湖北省博物馆馆藏 · 包山二号墓彩绘漆奁", "https://artsandculture.google.com/asset/colored-lacquer-case-of-no-2-baoshan-tomb-in-jingmen-hubei-province-unknown/_AG2xkRIeEbSPQ?hl=zh-cn"],
        ["湖北省博物馆 · 马山一号楚墓麻鞋及保暖衣物", "https://m-www.hbww.org.cn/p/10414.html"],
      ],
    },
    {
      role: "ordinary", roleLabel: "工匠 · 铸锡", title: "楚都纪南城的铸锡工匠",
      datePlace: "战国时期 · 楚都纪南城陈家台",
      occasion: "铸锡作坊操作",
      material: "以无纹的粗织布表现作坊穿着。纪南城的锡锭、铸炉可以证实冶铸劳动，工匠衣物材质和配色依同域衣物作推测。",
      wearing: "短衣用布带压住交叠的衣襟并收住腕部，留出弯身和两手操作的余量。楚都的专门作坊表明冶铸已经形成一定规模，也需要持续的原料供给。",
      headFeet: "小头巾、收束的腿衣和低帮布履都用于示意便于操作的搭配。这些细节没有作坊出土的工匠服装佐证。",
      evidence: "纪南城西南部陈家台发掘过战国铸锡炉和锡锭。服装轮廓借鉴楚墓图中活动人物的短衣，工具、衣着剪裁和个人形象为复原选择。",
      sources: [
        ["湖北省文物考古研究院 · 陈家台铸锡炉与早期锡业", "https://hbsbwg.cjyun.org/yjy_bydt/p/11008.html"],
        ["湖北省文物考古研究院 · 纪南城锡锭与原料检测", "https://m-www.hbww.org.cn/kgcz/p/12207.html"],
        ["湖北省博物馆馆藏 · 包山漆奁中的出行人物", "https://artsandculture.google.com/asset/colored-lacquer-case-of-no-2-baoshan-tomb-in-jingmen-hubei-province-unknown/_AG2xkRIeEbSPQ?hl=zh-cn"],
      ],
    },
    {
      role: "official", roleLabel: "官员 · 左尹", title: "楚国左尹邵佗的迎宾场合",
      datePlace: "约公元前316年 · 包山楚简及漆奁",
      occasion: "官员迎接来客",
      material: "用细织物和窄幅异色衣缘表现正式长袍。楚墓有织绣实物，邵佗在迎宾时所穿袍料、底色及领缘仍属推测。",
      wearing: "以交领长袍、腰带和较宽的袖口表现楚地迎宾图中的正式衣式。礼仪场合的冠袍和动作都用于呈现宾主关系，楚简记录的司法职责则提供官员的制度身份。",
      headFeet: "束冠系缨参照同墓漆画人物，深色布履用同域鞋形示意。具体冠高、鞋形和楚官左尹所用的等级标志均未确定。",
      evidence: "包山楚简帮助确定墓主为左尹邵佗，随葬司法文书显示其职责。漆奁虽出自同墓，图中人物未署名，不能确认其中哪位是邵佗。",
      sources: [
        ["《江汉考古》 · 包山二号墓主与纪年", "https://www.hbww.org.cn/xlkd/p/7218.html"],
        ["湖北省文物考古研究院 · 包山楚简中的司法文书", "https://www.hbww.org.cn/yjy_mtbd/p/8892.html"],
        ["湖北省博物馆馆藏 · 包山漆奁车马与迎宾图像", "https://artsandculture.google.com/asset/colored-lacquer-case-of-no-2-baoshan-tomb-in-jingmen-hubei-province-unknown/_AG2xkRIeEbSPQ?hl=zh-cn"],
      ],
    },
    {
      role: "royal", roleLabel: "王室 · 受封王子", title: "楚王子鄂君启的正式衣冠", entry: "chu-mashan-embroidered-silk",
      datePlace: "公元前323年 · 鄂君启节所载身份",
      occasion: "王子以贵族身份参加正式活动",
      material: "采用丝织长袍和纹饰较细的衣缘。马山锦面袍实物用经锦、绢和花绦，能体现将不同织物裁配在同一件衣服上的工序。",
      wearing: "右掩的交领长袍、宽袖和腰带取自楚地近时材料。繁复衣缘显示不同织造与缝纫工序的投入。错金铜节铭文则能看到身份在出行中怎样带来通行待遇。",
      headFeet: "较高的冠与细缨借鉴楚地贵族出行图。低帮布履用于补足全身。冠和鞋的材料、颜色及形式没有鄂君启本人的出土衣物可核。",
      evidence: "国博将鄂君启释为楚怀王之子。公元前323年的铜节记录其封君身份和运输特许。服装参照近同时期楚墓织物及漆画，外貌、红褐袍色和饰纹为复原选择。",
      sources: [
        ["中国国家博物馆 · 鄂君启错金青铜节与封君身份", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202110/t20211026_251851.shtml"],
        ["湖北省博物馆 · 马山小菱形纹锦面绵袍", "https://www.hbww.org.cn/xwdt/p/11338.html"],
        ["湖北省博物馆馆藏 · 包山漆奁的出行衣冠", "https://artsandculture.google.com/asset/colored-lacquer-case-of-no-2-baoshan-tomb-in-jingmen-hubei-province-unknown/_AG2xkRIeEbSPQ?hl=zh-cn"],
      ],
    },
  ],
};

;
const qinWardrobe = {
  id: "qin-guanzhong",
  label: "秦 · 关中",
  period: "公元前3世纪末 · 秦统一前后",
  place: "陕西关中 · 秦始皇帝陵及周边",
  basis: "同一时期 · 秦陵陶俑、制陶证据与传世礼制记载",
  note: "圉人与文吏的衣着以秦陵陶俑为依据。制陶研究能辨认陶工怎样分工，画中工服仍须参照同代人像。秦廷礼服的深色有文献依据，成套形制需要推测。并排可看同样的交领衣怎样与厩苑劳作、作坊生产、书写职责和朝廷礼仪搭配。",
  figures: [
    {
      role: "ordinary", roleLabel: "厩苑劳动者", title: "照料苑马的圉人", entry: "qin-stable-attendant",
      datePlace: "公元前3世纪末 · 陕西临潼秦陵马厩坑",
      occasion: "照料苑马",
      material: "用土褐粗布表现管理与照料苑马时的朴素衣着。陶俑刻出了衣缘和叠合关系，原衣纤维、厚度和色彩仍待确定。",
      wearing: "交领右衽的长襦约及膝，腰间束带，把宽度收在身侧。站立复原用长裤承接襦下轮廓，便于表现圉人起身、走动时的穿着。",
      headFeet: "脑后的圆髻参照跽坐俑。浅帮方头素履参照同期秦俑，本件跽坐俑的鞋帮高度与鞋底结构未定。",
      evidence: "秦陵马厩坑同时发现真马遗存、跽坐俑以及刻有厩名的容器。馆方据此把人物释作厩苑里的养马者。站姿、裤鞋、粗布和配色为复原选样，图中的衣着只能代表一种基层劳动场合。",
      sources: [
        ["秦始皇帝陵博物院 · 秦跽坐俑", "https://bmy.com.cn/impor_collections/427.html"],
        ["中国国家博物馆 · 跽坐陶俑与厩名证据", "https://www.chnmuseum.cn/zp/zpml/kgfjp/202110/t20211027_251879.shtml"],
        ["秦始皇帝陵博物院 · 同期秦俑的方口浅履", "https://bmy.com.cn/pitofficial.html"],
      ],
    },
    {
      role: "ordinary", roleLabel: "陶作工匠", title: "制作秦陵陶件的工匠",
      datePlace: "公元前3世纪末 · 临潼秦陵及周边",
      occasion: "制作陵园的陶质器件",
      material: "图中用暗赭或灰褐色粗织物，表现可反复使用的工作衣。衣料、磨损与沾上的泥尘为场景示意，考古材料主要是陶件及其原料。",
      wearing: "束带、较短的交领衣、收口的袖和长裤都便于提料、和泥和操作。衣式由同代秦俑形制类比，手中小泥样用来交代工种。陶土成分研究提出，部分原料可能集中处理，再分给专业作坊。",
      headFeet: "简单束发、低帮素履补齐全身。它们借用同时期的人像轮廓，尚无法辨认陶作岗位的具体鞋帽。",
      evidence: "秦始皇帝陵博物院等团队比较陵园陶俑、砖和其他陶质遗存的原料与工艺，为本地制作和作坊分工提供了证据。工匠衣着的颜色、长度及配套鞋履是类比复原。",
      sources: [
        ["秦始皇帝陵博物院与伦敦大学学院 · 秦陵制陶技术和生产组织", "https://doi.org/10.15184/aqy.2017.126"],
        ["同一研究团队 · 秦俑原料供应及作坊的地球化学证据", "https://doi.org/10.1111/arcm.12613"],
        ["故宫博物院 · 秦陶武士俑的交领衣、革带与裤履", "https://www.dpm.org.cn/collection/sculpture/234236.html"],
      ],
    },
    {
      role: "official", roleLabel: "陵园文吏", title: "革带上挂着书写用具的袖手文吏",
      datePlace: "公元前3世纪末 · 临潼秦陵 K0006",
      occasion: "陵园文书工作",
      material: "陶俑保留长襦、革带与腰间附属物的造型。复原以暗赭衣面和深色里层表现层次，未据此断定原衣是丝织或麻织物。",
      wearing: "交领右衽长襦及膝，腰束革带，下着长裤。右腰挂小削刀和砥石，可联系简牍文字的刮削修改和工具维护。手放在袖内，取自出土站俑的姿态。",
      headFeet: "颌下系带固定长冠，浅履齐头方口。坑中俑有单版、双版等冠形，图中着色和冠材为推测，冠形也不足以判定确切官职。",
      evidence: "秦陵 K0006 的袖手俑七号、八号可从馆藏记载核对冠带、腰间工具和鞋形。学者把这组俑释为文吏，人物具体官职、管辖事务和原衣颜色尚无定论。",
      sources: [
        ["秦始皇帝陵博物院 · K0006 七号袖手俑", "https://bmy.com.cn/impor_collections/2674.html"],
        ["秦始皇帝陵博物院 · K0006 八号袖手俑", "https://bmy.com.cn/impor_collections/2675.html"],
        ["秦始皇帝陵博物院 · 文官俑坑总览", "https://bmy.com.cn/pitofficial.html"],
      ],
    },
    {
      role: "royal", roleLabel: "秦廷礼仪", title: "秦皇室尚黑礼装的复原示意",
      datePlace: "秦统一前后 · 关中秦廷",
      occasion: "秦廷礼仪，如郊祀",
      material: "以近墨色的细织料呈现深色礼服。文献支持秦廷在礼仪用色上尚黑，图中采用细丝的垂感、光泽和衣缘细部都属于复原选择。",
      wearing: "深色右衽长衣束带，袖略宽，衣长近踝。这个轮廓参考同时期衣式。深色也见于旌旗和符节的记载，说明秦廷用颜色表达礼仪秩序与王朝身份。",
      headFeet: "素黑束髻冠和方口浅履是同时期形制类比。皇室礼装实际使用的冠形、鞋料和搭配仍未确定。",
      evidence: "《史记·秦始皇本纪》记述秦统一后衣服等器用尚黑，《后汉书·舆服志》追述秦郊祀用深色服装。画中面容与一整套礼装均为示意，史料能够支持的是礼仪用色。",
      sources: [
        ["《史记·秦始皇本纪》· 秦统一后尚黑", "https://ctext.org/shiji/qin-shi-huang-ben-ji/zhs"],
        ["《后汉书·舆服志》· 秦郊祀服色的追述", "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B7120"],
        ["秦始皇帝陵博物院 · 秦人冠、衣和履的同期造像参照", "https://bmy.com.cn/pitofficial.html"],
      ],
    },
  ],
};

;
const hanWardrobe = {
  id: "han-eastern",
  label: "东汉 · 劳作、仕宦与祭礼",
  period: "公元25—220年 · 大祭冠服以59年起为例",
  place: "巴蜀、齐鲁与洛阳礼制",
  basis: "同一王朝 · 画像砖、画像石与冠服记载",
  note: "农人和制盐工参考巴蜀画像砖，文官参考齐鲁画像与冠服记载，皇帝一栏展示明帝以后天地、明堂大祭所用的礼服。把他们并排，可以比较短衣便于劳动、冠与绶标识职秩、冕服的章纹与佩玉服务祭礼的不同用途。",
  figures: [
    {
      role: "ordinary", roleLabel: "普通农人", title: "收获画像中的刈谷农人", entry: "han-bashu-labor-clothes",
      datePlace: "东汉 · 四川大邑收获画像砖",
      occasion: "田间收割穗谷",
      material: "粗纹素布用来表现日常劳动衣的质地。画像砖可辨人物轮廓，图中灰褐色、布料粗细及具体纤维均为推测。",
      wearing: "交叠上衣以窄带拢住，衣摆收在膝上，下身露出小腿。短袖口、较短衣摆能留出弯腰割谷和跨步的余量。上衣的搭扣和裤长为复原选择。",
      headFeet: "图中束发，不另加高冠，露足用来示意田间劳作。画面尺度有限，发式和是否穿鞋以示意处理。",
      evidence: "四川出土的东汉弋射收获画像砖下部刻出割谷和提食具的人物。形象可说明劳动分工与衣长，原砖无法确定其姓名、收入和原衣的颜色。",
      sources: [
        ["四川大学博物馆 · 汉代弋射画像砖", "https://sum.scu.edu.cn/info/1150/2166.htm"],
        ["四川博物院 · 大邑出土收获戈射画像砖", "https://artsandculture.google.com/asset/brick-relief-of-harvest-and-bird-hunting-unknown/rQHzgAFcs8W4Sg?hl=zh-cn"],
      ],
    },
    {
      role: "ordinary", roleLabel: "制盐工匠", title: "在井架上提卤的制盐工", entry: "han-bashu-labor-clothes",
      datePlace: "东汉 · 四川制盐画像砖",
      occasion: "井架上提取卤水",
      material: "以无明显光泽的深褐布表现穿用与磨损，布料具体纤维与染色无直接证据。盐业图能辨工序与姿势，衣面只留下大致形状。",
      wearing: "上衣在腰间束起，前臂和小腿留出活动余量，方便扶架、提卤和移动。图中以短衣、及小腿的下装和提桶代表井架上的工序。具体剪裁和站姿为复原选择。",
      headFeet: "简窄的布头带和编织草履为示意，两侧扎绳表现鞋底如何系在脚上。原图未清楚呈现足部的材质和固定方式。",
      evidence: "四川博物院的东汉制盐画像砖刻有井架、辘轳、吊桶、引卤竹笕、灶釜和分工劳作的人物。复原借其中汲卤者代表技术工种，手中小桶为画面比例调整。",
      sources: [
        ["四川博物院 · 东汉制盐画像砖拓片", "https://artsandculture.google.com/asset/rubbing-of-the-brick-relief-of-salt-making/jQEBF_TPHlUX8A?hl=zh-cn"],
        ["成都博物馆 · 汉代画像砖中的制盐与劳作", "https://www.cdmuseum.com/xinwen/202011/1769.html"],
      ],
    },
    {
      role: "official", roleLabel: "文官朝服", title: "戴进贤冠的东汉文官", entry: "han-court-caps",
      datePlace: "东汉 · 冠服记载与山东沂南画像石",
      occasion: "文官履职的正式场合",
      material: "深色细织物表现文官单衣的平整垂坠，领袖露出有深色缘边的内衣。具体色差、织物成分及鞋面属示意。",
      wearing: "宽袖长袍遮至踝上，衣襟交叠，以腰带整束。图中以笏和垂下的窄印绶说明公务、礼节与秩次。印绶依官职分等，图中不指定个人官阶。",
      headFeet: "头戴黑色进贤冠，冠体前高后低，冠下配帻。制度以梁数区分穿着资格。低帮深色履与冠的尺寸、帽带细节为复原。",
      evidence: "《后汉书·舆服志》记进贤冠及官员朝服的规定。山东沂南北寨画像石拓本可与长衣、持物和戴冠的图像互相参照，所示文官是类型复原。",
      sources: [
        ["《后汉书·舆服志下》 · 进贤冠、帻、朝服及印绶", "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B7120"],
        ["日本国立历史民俗博物馆 · 沂南北寨汉画像石墓拓本", "https://khirin.rekihaku.ac.jp/en/pid/nmjh_collection/A-617.html"],
        ["中国国家博物馆 · 中国古代服饰文化展", "https://www.chnmuseum.cn/zl/ztcl/202102/t20210205_248954.shtml"],
      ],
    },
    {
      role: "royal", roleLabel: "皇帝大祭", title: "东汉皇帝的明堂祭礼冕服", entry: "han-court-caps",
      datePlace: "公元59年起 · 洛阳明堂祭礼",
      occasion: "皇帝主持明堂祭礼",
      material: "深玄色上衣与赤黄色下裳按舆服记载组合。皇帝礼衣用刺绣表示章纹，丝料光泽、纹样位置和可见数量为视觉复原。",
      wearing: "上衣与下裳分开穿，腰间系带挂玉佩，衣、裳有不同章纹。祭天地、明堂时，章纹等差和冕旒一同显示参与者的礼仪位置。",
      headFeet: "冕板前圆后方，垂玉珠。文献记有白玉十二旒和大祭赤舄，图以短白珠帘和低帮朱红礼履表现。珠串数量、冠板的具体角度和履底细节以史料为准。",
      evidence: "《后汉书·明帝纪》与《舆服志》记录永平二年（公元59年）明堂礼和冕服制作。此像复原的是礼制中的穿戴类型，确切纹样布局与皇帝面容未知。",
      sources: [
        ["《后汉书·舆服志下》 · 明堂冕服、章纹、佩玉与赤舄", "https://zh.wikisource.org/wiki/%E5%BE%8C%E6%BC%A2%E6%9B%B8/%E5%8D%B7120"],
        ["《后汉书·明帝纪》 · 永平二年明堂祭礼", "https://zh.wikisource.org/zh/%E5%BE%8C%E6%BC%A2%E6%9B%B8_%28%E5%9B%9B%E5%BA%AB%E5%85%A8%E6%9B%B8%E6%9C%AC%29/%E5%8D%B7002"],
      ],
    },
  ],
};

;
const qingSuzhouWardrobe = {
  id: "qing-suzhou-1751",
  label: "乾隆朝 · 苏州河岸与清宫",
  period: "1751年巡幸 · 1770年成画 · 乾隆朝冠服",
  place: "苏州、北京",
  basis: "同一朝代 · 城市图像与馆藏实物",
  note: "前两位取材于徐扬所绘苏州河岸。第三位以十八世纪补子和清代品官服制说明正式身份，第四位据乾隆朝宫廷实物。放在一张图中，便于看见劳动、街市生活和冠服制度各自怎样影响穿着。",
  figures: [
    {
      role: "ordinary", title: "苏州河岸舟工", entry: "qing-suzhou-tour",
      datePlace: "1751年巡幸题材 · 苏州河岸", occasion: "上下船与临水劳作",
      material: "深浅不同的素面织物，复原用灰褐粗布表现耐用质感。画面未提供纤维鉴别。",
      wearing: "及臀的短衣搭松裤，裤脚收至小腿。短衣摆方便弯腰，上下船时裤脚也较易整理。",
      headFeet: "用简洁头巾束发，图中赤足是临水劳动的情境推测。",
      evidence: "画卷是1770年完成的巡幸纪事画。取河岸小人物的衣长和活动作参考，领襟、束发、卷裤与赤足的具体搭配均为推测。",
      sources: [["大都会艺术博物馆 · 徐扬《乾隆南巡图》第六卷", "https://www.metmuseum.org/art/collection/search/41493"]],
    },
    {
      role: "ordinary", roleLabel: "市民与店铺经营者", title: "苏州临街店铺人物", entry: "qing-suzhou-tour",
      datePlace: "1751年巡幸题材 · 苏州沿河街市", occasion: "在店铺与街道间活动",
      material: "较平整的蓝色素面衣料。绘画能提供色块和外轮廓，织料、染料与身家无法凭画面确认。",
      wearing: "右侧收襟长衣，衣摆落在脚踝以上，下面搭深色长裤。整理过的长衣用于呈现街巷中的日常体面。",
      headFeet: "便帽与薄底布鞋按同代日常搭配补足，画中细部不清。",
      evidence: "参考店铺周围人物的长衣、冠帽和站姿。具体职业、财富和衣料为开放判断。",
      sources: [["大都会艺术博物馆 · 徐扬《乾隆南巡图》第六卷", "https://www.metmuseum.org/art/collection/search/41493"]],
    },
    {
      role: "official", title: "着补服的清代文官", entry: "qing-robe",
      datePlace: "18世纪至19世纪初的补子 · 清代", occasion: "按品秩着冠服的正式场合",
      material: "深色织物衬托刺绣补子。白鹇纹以馆藏五品文官补子为参照。",
      wearing: "在内袍外穿对襟补服，补子置于胸前。熟悉制度的人能从鸟纹识别文官品秩。",
      headFeet: "有红缨的冠帽与黑色靴按同代正式组合示意，冠顶、靴底细节未精确复原。",
      evidence: "白鹇补子的用途与时代有馆藏依据。以文官制度说明穿法，未把图中人物指认为苏州某位官员。",
      sources: [["大都会艺术博物馆 · 五品文官白鹇补子", "https://www.metmuseum.org/art/collection/search/68943"], ["故宫博物院 · 清代宫廷服饰制度", "https://www.dpm.org.cn/learing_detail/262015.html"]],
    },
    {
      role: "royal", title: "乾隆朝皇帝吉服", entry: "qing-robe",
      datePlace: "乾隆朝 · 北京清宫馆藏", occasion: "按礼制选用吉服的场合",
      material: "明黄色缎地，黄丝绣龙，配云纹、红蝠和石青色领缘。",
      wearing: "用圆领右衽、马蹄袖与开裾表现吉服的裁剪。服色和纹样便于识别君主的礼仪身份。",
      headFeet: "有朱纬与珠顶的夏吉服冠取自馆藏冠式，黑色靴作示意。",
      evidence: "龙袍与夏冠分别据馆藏资料，画面把它们并置以说明式样。袖端弧度与开裾可对照原件，图中的落褶、色泽和穿戴组合为复原选择。",
      sources: [["故宫博物院 · 明黄色缎绣彩云黄龙夹龙袍", "https://www.dpm.org.cn/collection/embroider/231330.html"], ["故宫博物院 · 清代吉服冠", "https://www.dpm.org.cn/explode/others/257850.html"]],
    },
  ],
};

const shanghai1960Wardrobe = {
  id: "shanghai-1960s",
  label: "1960年代上海 · 棉纺、校园、结婚与军队",
  period: "1960年代前半期",
  place: "上海",
  basis: "同城近年 · 影像与公开活动记录",
  note: "把女工、学生、新娘和军官放在一起读。几件日常上衣轮廓接近，袖口、面料、鞋履和细小的制度标志随工作、校园活动、婚礼或公开履职改变。",
  figures: [
    {
      role: "ordinary", roleLabel: "工厂劳动", title: "国棉厂女工", entry: "huang-baomei-spinning",
      datePlace: "1960年代初 · 上海国棉六厂", occasion: "在厂内活动",
      material: "蓝灰色棉布质感，衣表平整，有工作时形成的磨痕。颜色和织物成分为复原选择。",
      wearing: "便于扣合的短外衣搭直筒裤。整齐收拢袖口、整理头发，有助于在工场活动。",
      headFeet: "头发简单拢起，脚穿低口平底布鞋。照片不足以判定发型和鞋底的所有细节。",
      evidence: "上海市档案馆所藏国棉六厂女工照片提供群体和年代线索，衣着也参考邻近年代的上海棉纺影像。此图未复原固定厂服或特定人物。",
      sources: [["上海市档案馆藏 · 国棉六厂工人照片档案选载", "https://www.sohu.com/a/344640644_391464"]],
    },
    {
      role: "student", title: "参加校园劳动的学生", entry: "shanghai-campus-labor-1964",
      datePlace: "1964年 · 上海海运学院", occasion: "参与学校公共设施建设",
      material: "素面衬衣和深色耐磨裤，以普通棉质衣料的外观复原。",
      wearing: "劳动时卷袖，宽松直腿裤便于抬腿和弯腰。用身体活动理解学生在校园中的穿衣。",
      headFeet: "短发未戴帽，复原用薄底帆布鞋。确切鞋式、鞋底与颜色为推测。",
      evidence: "校档案有1964年学生建校内游泳池的影像。人物取这一群体中的穿着类型，卷袖、颜色与鞋履是可行搭配。",
      sources: [["上海海事大学 · 学生建设学校第一个游泳池", "https://scm.shmtu.edu.cn/photo/2022/0627/c10549a176092/page.htm"]],
    },
    {
      role: "ordinary", roleLabel: "婚礼仪式", title: "上海新娘", entry: "weddings",
      datePlace: "1964年2月 · 上海郊区婚礼题材", occasion: "举行简式婚礼",
      material: "用低饱和小格纹的棉布质感表现当时可获得的日常衣料。图案和色彩为推测。",
      wearing: "有翻领和前排扣的短外衣搭深色裤。日常衣式整理好也可进入家庭礼仪。",
      headFeet: "把头发整齐盘束，搭简便低口鞋。鞋式为复原补足。",
      evidence: "参考《解放日报》1964年上海婚礼原底片及婚服展相关材料。人物是情境复原，衣料、鞋履与格纹不应归给原照片中的个人。",
      sources: [["解放日报 · 所藏上海婚礼影像（1964年）", "https://export.shobserver.com/baijiahao/html/946235.html"], ["中国丝绸博物馆 · 百年婚服展", "https://www.chinasilkmuseum.com/yz/info_18.aspx?itemid=31542"]],
    },
    {
      role: "official", roleLabel: "军队与制度身份", title: "公开履职的陆军军官", entry: "shanghai-military-ceremony-1963",
      datePlace: "1963年5月 · 上海市人民委员会大礼堂", occasion: "命名授旗大会",
      material: "结实、平整的橄榄色布料。面料成分与准确色调无法从黑白档案确认。",
      wearing: "有外贴袋的军服和配套长裤，肩部标志帮助分辨制度身份，图中未精确还原军衔。",
      headFeet: "有檐帽与黑色低帮鞋用于示意当时正式着装。帽徽细纹、帽带和鞋底细节为推测。",
      evidence: "同场照片确定了军官公开履职的背景，1955年授衔史料提供此前军服制度背景。图中为匿名类型，未精确复原某位军官的穿着。",
      sources: [["中国军网 · 1963年上海命名大会资料照片", "https://photo.81.cn/tsjs/2014-05/28/content_5921388_11.htm"], ["上海科技党建 · 1955年授衔档案", "https://www.shkjdw.gov.cn/c/2014-07-08/493248.shtml"]],
    },
  ],
};

const shanghaiReformWardrobe = {
  id: "shanghai-reform-wardrobe",
  label: "1980年代上海 · 工装、上学、买衣与照相",
  period: "1980年—1980年代后期",
  place: "上海",
  basis: "同城近年 · 工厂、学校与消费档案",
  note: "以档案较集中的上海1980年代呈现变化。工厂和校园里仍常见便于活动的短上衣与长裤。街市和照相馆又给成衣款式、颜色、借衣和礼仪着装创造了新场合。从第二位人物可继续读1990年代的校服。",
  figures: [
    {
      role: "ordinary", roleLabel: "工厂劳动", title: "电视机厂通勤工人", entry: "shanghai-television-worker-1982",
      datePlace: "1982年 · 上海电视机厂", occasion: "上班路上",
      material: "以蓝灰耐用棉布质感呈现。确切纤维、织法和褪色程度为推测。",
      wearing: "有翻领、袋口和排扣的工装风短衣，下配宽松直筒裤。上下班和进入工作场所可以沿用相近轮廓。",
      headFeet: "短发，低口平底鞋。鞋面、鞋底和色彩细节为推测。",
      evidence: "依据安德烈亚·耶莫洛1982年拍摄的上海电视机厂工人上班照片，复原一类通勤装，不能由此判定全厂制服要求。",
      sources: [["Bridgeman Images · 1982年上海电视机厂工人上班照片", "https://www.bridgemanimages.com/en/jemolo/workers-going-to-work-at-the-television-factory-shanghai-china-1982-photo/photograph/asset/11852059"]],
    },
    {
      role: "student", title: "平日上学的高中生", entry: "shanghai-school-uniform-reform",
      datePlace: "1980年 · 上海大同中学", occasion: "日常到校与课间活动",
      material: "短上衣与长裤用暗色素面衣料，斜背朴素布包。具体纤维和衣色为复原补足。",
      wearing: "宽松短外衣配直腿裤，书包放在身体侧面。衣着能看出当时混合使用常服、学生装的空间。",
      headFeet: "整理头发，低口平底鞋。鞋式与人物性别搭配供比较，未指定照片中的个人。",
      evidence: "报纸档案刊有1980年上海大同中学照片，并记录1988年后校服试行、90年代回忆。书包、鞋和衣色细节为推测。",
      sources: [["上观新闻 · 上海校服沿革、1980年校园照片", "https://export.shobserver.com/baijiahao/html/289565.html"]],
    },
    {
      role: "ordinary", roleLabel: "都市消费者", title: "逛服装市场的市民", entry: "red-skirt",
      datePlace: "1980年代后期 · 上海华亭路一带", occasion: "逛街与购买衣物",
      material: "浅色上衣与颜色鲜明、垂感较强的裙料。色彩取同时代时装材料的示意，具体纤维未定。",
      wearing: "衬衫束入过膝裙，搭细腰带和小包。买衣处与流行图像增多，为通勤和逛街提供新的搭配。",
      headFeet: "蓬松短发，低跟鞋。年代造型供比较，鞋和提包都是情境复原。",
      evidence: "服装市场档案支持城市消费场景。红裙参考同代展品和流行文化，在照片里没有指定同一件实物或同一位顾客。",
      sources: [["上海市文化和旅游局 · 上海市档案馆的华亭路档案影像", "https://www.meet-in-shanghai.net/en/news/city-archives-exhibits-hundreds-of-rare-documents-486767/"], ["中国丝绸博物馆 · 大国风尚", "https://www.chinasilkmuseum.com/yz/info_18.aspx?itemid=27223"]],
    },
    {
      role: "ordinary", roleLabel: "婚礼仪式", title: "照相馆里的新娘", entry: "reform-wedding-wardrobe",
      datePlace: "1980年秋 · 上海淮海路", occasion: "借用照相馆衣服拍结婚照",
      material: "浅色长裙与轻薄头纱。材质、白色深浅和裙边工艺为复原选择。",
      wearing: "用较合身的上身和长裙摆表示西式婚纱。照相馆提供衣服让顾客能为拍照临时换装。",
      headFeet: "搭短头纱和浅色低跟鞋。具体纱长和鞋式未从口述档案中确认。",
      evidence: "上海口述报道记下一对新人借东方照相馆婚纱和西服拍照的经历。此图呈现这一场合的穿衣类型，剪裁、头纱与鞋履为推测。",
      sources: [["上海热线 · 1980年东方照相馆婚照口述", "https://news.online.sh.cn/news/gb/content/2016-02/28/content_7734402.htm"], ["中国丝绸博物馆 · 百年婚服展", "https://www.chinasilkmuseum.com/yz/info_18.aspx?itemid=31542"]],
    },
  ],
};

;
const childrenWardrobes = [
  {
    id: "egypt-child-tunics",
    label: "埃及儿童 · 童袍的系结与叠穿",
    shortLabel: "4—9世纪埃及",
    period: "4—9世纪 · 各件馆藏断代",
    place: "埃及",
    basis: "同一地区相近阶段 · 三件存世童衣",
    note: "比较左肩系结的平纹袍、可叠穿的紫色织带袍，以及有帽子的厚羊毛袍。三件衣物断代有重叠，孩子的面貌、鞋履与家庭身份没有随衣物留下。图中的全身穿搭用于观察裁剪、加衣和防护。",
    figures: [
      {
        role: "unknown", roleLabel: "出土童衣 · 身份未详", title: "穿左肩系结短袍的孩子", entry: "linen-tunic",
        datePlace: "5—9世纪 · 埃及", occasion: "日常套穿示意",
        material: "馆方记录亚麻和羊毛平纹织物，袍身的沙色反映实物现在的外观。",
        wearing: "小圆领接左肩开口，用绳系合。肩上可以打开，便于套过头部。",
        headFeet: "短发与平底皮凉鞋用来补齐穿用情境，原衣没有对应帽鞋可核。",
        evidence: "藏品实物保留短袖、系绳和衣长比例。图中在儿童身上的长度、鞋履、发式与具体年龄为推测。",
        sources: [met(443530, "左肩系合的埃及儿童短袍")],
      },
      {
        role: "unknown", roleLabel: "出土童衣 · 身份未详", title: "穿双织带外袍的孩子", entry: "egypt-clavi-child-tunic",
        datePlace: "4—7世纪 · 埃及哈里杰绿洲", occasion: "无袖袍叠穿示意",
        material: "本色亚麻地上有两条深紫色羊毛织带，衣身侧缘留有流苏。",
        wearing: "宽身和横向领口取自实物。按馆方解释，图中在无袖袍里加长袖内衣，侧边仍可随手臂活动。",
        headFeet: "蓬松短发与朴素皮鞋为复原选择。领部、袖子与内层一同观察更容易看懂两件如何交叠。",
        evidence: "实物能确定外衣纹带、纤维与敞开的侧边。内搭长度、颜色、身形和鞋帽为推测。",
        sources: [met(475107, "哈里杰绿洲无袖童袍")],
      },
      {
        role: "unknown", roleLabel: "出土童衣 · 身份未详", title: "穿绿羊毛兜帽袍的孩子", entry: "egypt-child-wool-hood",
        datePlace: "600—900年 · 埃及（馆方归属）", occasion: "户外隔风沙和冷热的叠穿示意",
        material: "绿色平纹羊毛为衣地，加紫色及本色织带，衣摆和帽缘缀流苏。",
        wearing: "厚羊毛衣套在较轻的内衣外。加上兜帽，出门时可以同时护住躯干和头部。",
        headFeet: "兜帽来自童袍实物。深色低帮皮鞋和露出内层的长度属于情境复原。",
        evidence: "帽子另织并缝在衣上，衣色和袖带有实物依据。图里的鞋子、穿用年龄和户外场合为示意。",
        sources: [met(448173, "绿色羊毛兜帽童袍")],
      },
    ],
  },
  songChildrenWardrobe,
  dutchChildrenWardrobe,
  qingChildrenWardrobe,
];

;
const qingWardrobe = {
  id: "qing-1869",
  label: "晚清 · 广州与清宫",
  period: "约1869年及其前后",
  place: "广州、北京",
  basis: "同年广州档案 · 同代宫廷服制",
  note: "前三位都据约翰·汤姆逊1869年广州照片。第四位据清宫朝服制度与同代朝袍复原，地点与场合不同。便服官员的衣着说明，官职在私人场合未必通过补子或顶戴显示。",
  figures: [
    {
      role: "ordinary", title: "广州船户女性", entry: "canton-boatwomen",
      datePlace: "1869年 · 广州",
      occasion: "船上居住与劳动，原图为摄影留影",
      material: "深色素面织物，照片可见粗细和磨耗差别。染色与确切纤维未能从照片辨认。",
      wearing: "宽松长衣搭便于活动的长裤，袖口留有活动余量，适应临水起居与劳作。",
      headFeet: "盘发、银色耳饰参照照片。图中低口平底布鞋为同代式样示意。",
      evidence: "照片保留上身形态、发式和耳饰。裤长、布鞋与原衣颜色为复原补足。",
      sources: [["威康收藏馆 · 广州船户女性", "https://wellcomecollection.org/works/jjyd82ey"]],
    },
    {
      role: "affluent", title: "广州商人", entry: "canton-merchants",
      datePlace: "1869年 · 广州",
      occasion: "商人合影，衣饰表现体面",
      material: "丝质长衣表面有光泽，毛皮集中在袖口。购买力从面料和工艺投入上可见。",
      wearing: "较长的丝衣叠穿，袖缘露出毛皮，适合突出肖像里的体面感。",
      headFeet: "参照合影中的便帽、深色鞋面和浅色鞋底。配色结合黑白图像作示意。",
      evidence: "形象综合自合影中的商人。皮毛用量与款式在同一张照片里也有区别。",
      sources: [["威康收藏馆 · 广州三名商人", "https://wellcomecollection.org/works/zzkeg75d"]],
    },
    {
      role: "official", title: "穿便服的广州官员", entry: "canton-official-mufti",
      datePlace: "1869年 · 广州",
      occasion: "身着便服留影",
      material: "素面长衣为主。影像不足以确定它的纤维、染料或价格。",
      wearing: "长衣立领、层叠，衣身不使用当朝正式服章。便服和冠服依穿用场合转换。",
      headFeet: "据影像取简朴便帽。鞋履是同代男装搭配示意，可与帝王礼靴对照。",
      evidence: "照片题签支持官员身份与便服场合。站立姿态、鞋履和颜色为复原。",
      sources: [["威康收藏馆 · 广州官员便服像", "https://wellcomecollection.org/works/wx27vw2b"]],
    },
    {
      role: "royal", title: "晚清皇帝朝服", entry: "guangxu-ritual-wardrobe",
      datePlace: "19世纪下半叶 · 北京清宫（同代实物与服制参照）",
      occasion: "正式朝仪",
      material: "礼服以丝织物为主，明黄和龙纹常用于君主的特定盛典。",
      wearing: "短窄袖伸至马蹄袖端，袍身腰下有褶并配朝珠等礼仪附件。",
      headFeet: "朝冠、青黑色方头朝靴是宫廷穿戴组合。冠顶的装饰细部为示意。",
      evidence: "依据清代服制、宫廷靴履研究与十九世纪存世朝袍综合呈现。具体帝王肖像、仪式和季节未指定。",
      sources: [["故宫博物院 · 清代宫廷服饰制度", "https://www.dpm.org.cn/learing_detail/262015.html"], ["大都会艺术博物馆 · 十九世纪下半叶朝袍", "https://www.metmuseum.org/art/collection/search/69062"], ["故宫博物院 · 清代宫廷靴履研究", "https://www.dpm.org.cn/Uploads/File/2018/06/04/u5b14d24e8a1fe.pdf#page=2"]],
    },
  ],
};

const wardrobeComparisons = [
  shangWardrobe, zhouWardrobe, qinWardrobe, hanWardrobe,
  ...andesWardrobes, prehistoricWardrobe, wovenClothWardrobe, sumerWardrobe,
  shanghaiWardrobe, tangWardrobe, overseasWardrobe, qingWardrobe,
  ...chinaWardrobes, ...europeAsiaWardrobes, ...globalWardrobes,
  qingSuzhouWardrobe, shanghai1960Wardrobe, shanghaiReformWardrobe,
  ...childrenWardrobes,
  us1970Wardrobe,
];

const wardrobesByChapter = {
  sewing: ["prehistoric-wear"],
  early: ["early-woven-cloth", "ur-early-dynastic"],
  "bronze-courts": ["thebes-18th", "shang-yinxu", "zhou-chu"],
  "early-empires": ["qin-guanzhong", "han-eastern"],
  exchange: ["egypt-child-tunics", "tang-court-city"],
  city: ["song-children", "song-jiangnan"],
  "court-trade": ["inca-cusco-early-16th", "ming-wanli", "mughal-early-17th"],
  "court-global": ["dutch-children-1650s", "qing-suzhou-1751", "france-1770s"],
  working: ["late-edo", "asante-kumasi-1817", "qing-childhood-1860s", "qing-1869"],
  modern: ["shanghai-1930s"],
  mass: ["shanghai-1960s", "us-1970s"],
  today: ["shanghai-reform-wardrobe"],
};

// Wider crops keep broad skirts, hat wings, and court mantles inside the close-up.
const wardrobeCropBounds = {
  "han-eastern": [[.020, .234], [.250, .473], [.491, .706], [.721, .992]],
  "prehistoric-wear": [[.016, .239], [.238, .494], [.518, .727], [.730, .988]],
  "ur-early-dynastic": [[.02, .259], [.265, .480], [.496, .729], [.758, .985]],
  "egypt-child-tunics": [[.076, .307], [.375, .625], [.684, .951]],
  "song-jiangnan": [[.04, .23], [.258, .452], [.495, .697], [.74, .978]],
  "song-children": [[.020, .218], [.238, .443], [.463, .685], [.703, .975]],
  "ming-wanli": [[.038, .225], [.253, .459], [.486, .716], [.74, .985]],
  "dutch-children-1650s": [[.052, .252], [.269, .474], [.478, .723], [.732, .949]],
  "france-1770s": [[.005, .200], [.190, .495], [.497, .699], [.692, 1]],
  "qing-suzhou-1751": [[.036, .242], [.267, .468], [.486, .727], [.743, .973]],
  "qing-childhood-1860s": [[.010, .276], [.278, .531], [.543, .757], [.779, .992]],
  "late-edo": [[.024, .241], [.245, .449], [.452, .721], [.721, .995]],
  "asante-kumasi-1817": [[.018, .254], [.250, .497], [.501, .747], [.75, .995]],
  "shanghai-reform-wardrobe": [[.043, .259], [.271, .481], [.503, .695], [.730, .976]],
  "shanghai-1960s": [[.05, .27], [.29, .49], [.51, .714], [.737, .952]],
  "us-1970s": [[.060, .225], [.260, .485], [.528, .717], [.766, .952]],
};

function wardrobeImagePath(group) {
  return `assets/wardrobe-${group.id}.webp`;
}

function wardrobeCropStyle(group, position) {
  const count = group.figures.length;
  const [start, end] = wardrobeCropBounds[group.id]?.[position] ?? [position / count, (position + 1) / count];
  const width = end - start;
  return `--wardrobe-aspect:${1.5 * width};--wardrobe-width:${100 / width}%;--wardrobe-left:${-100 * start / width}%`;
}

;
const timeline = document.querySelector("#timeline-results");
const eraLinks = document.querySelector("#era-links");
const eraNav = eraLinks.closest(".era-nav");
const form = document.querySelector("#filters");
const regionFilter = document.querySelector("#region-filter");
const statusFilter = document.querySelector("#status-filter");
const groupFilter = document.querySelector("#group-filter");
const materialFilter = document.querySelector("#material-filter");
const garmentFilter = document.querySelector("#garment-filter");
const search = document.querySelector("#search");
const keyFilter = document.querySelector("#key-filter");
const imageFilter = document.querySelector("#image-filter");
const expandedReading = document.querySelector("#expanded-reading");
const resultCount = document.querySelector("#result-count");
const childhoodStages = document.querySelector("#childhood-stages");
const resetFilters = document.querySelector("#reset-filters");
const timelineViews = document.querySelector("#timeline-view");
const comparisonSwitch = document.querySelector("#comparison-switch");
const comparisonContent = document.querySelector("#comparison-content");
const societySwitch = document.querySelector("#society-switch");
const societyContent = document.querySelector("#society-content");
const dialog = document.querySelector("#entry-dialog");
const dialogContent = document.querySelector("#entry-content");
const wardrobeDialog = document.querySelector("#wardrobe-dialog");
const byId = new Map(entries.map((entry) => [entry.id, entry]));
const entryTaxonomy = new Map(entries.map((entry) => [entry.id, classifyAttire(entry)]));
const wardrobeById = new Map(wardrobeComparisons.map((group) => [group.id, group]));
const childhoodVisuals = new Map(childrenWardrobes.map((group) => [
  group.figures[0].entry,
  {
    file: `wardrobe-${group.id}`, width: 1536, height: 1024, type: "AI 儿童全身对照",
    alt: group.figures.map(({ title }) => title).join("、"),
    note: group.note,
  },
]));
const orderedEntries = [...entries].sort((a, b) => a.year - b.year);
const entryOrder = new Map(orderedEntries.map(({ id }, index) => [id, index]));
const expandedEras = new Set();
const readingPairs = [...expandedComparisons, ...comparisons];
const glossaryForms = new Map(Object.entries(glossary).flatMap(([term, details]) =>
  [term, ...(details.aliases ?? [])].map((form) => [form.toLowerCase(), term])
));
const glossaryPattern = new RegExp([...glossaryForms.keys()].sort((a, b) => b.length - a.length).map((form) => {
  const literal = form.replace(/[.*+?^$(){}|[\]\\]/g, "\\$&");
  return /^[a-z]/.test(form) ? `(?<![a-z0-9])${literal}(?![a-z0-9])` : literal;
}).join("|"), "giu");
const sourcesLink = (href) => /^https:/.test(href) ? ' target="_blank" rel="noopener"' : "";
let entryTrigger = null;
let entryReturnFocus = null;
let comparisonIndex = 0;
let societyIndex = 0;
let timelineView = "guide";
let mediaMode = "reconstruction";
let visibleEntries = [];
let eraObserver;
let timelineSearch = "";
let currentEntry;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

function options(choices) {
  return Object.entries(choices).map(([key, text]) => `<option value="${key}">${text}</option>`).join("");
}

regionFilter.insertAdjacentHTML("beforeend", options({ china: regions.china, overseas: "海外各地区", ...Object.fromEntries(Object.entries(regions).filter(([key]) => key !== "china")) }));
groupFilter.insertAdjacentHTML("beforeend", options(groups));
materialFilter.insertAdjacentHTML("beforeend", options(materialLabels));
garmentFilter.insertAdjacentHTML("beforeend", options(garmentLabels));
statusFilter.insertAdjacentHTML("beforeend", options(Object.fromEntries(
  Object.entries(statuses).map(([key, status]) => [key, status.label])
)));
document.querySelector("#era-count").textContent = eras.length + " 个时期";

function entryImage(entry, className) {
  if (!entry.image) return "";
  return `<img class="${className}" src="assets/${entry.image.id}.webp" alt="${escapeHtml(entry.image.alt)}" loading="lazy">`;
}

function sceneImage(visual, className) {
  if (visual.file) {
    return `<img class="${className} scene-photo" src="assets/${visual.file}.webp" alt="${escapeHtml(visual.alt)}" width="${visual.width}" height="${visual.height}" loading="lazy">`;
  }
  const { sheet, panel, alt } = visual;
  const x = panel % 2;
  const y = Math.floor(panel / 2);
  return `<div class="scene-frame ${className}" style="--panel-x:${x};--panel-y:${y}">
    <img src="assets/reconstruction-${sheet}.webp" alt="${escapeHtml(alt)}" loading="lazy">
  </div>`;
}

function visualForEntry(entry) {
  return reconstructions[entry.id] ?? childhoodVisuals.get(entry.id);
}

function preferredScene(entry) {
  return mediaMode === "reconstruction" ? visualForEntry(entry) : null;
}

function imageForMode(entry, className) {
  const visual = preferredScene(entry);
  return visual ? sceneImage(visual, className) : entryImage(entry, className);
}

function sceneCaption(visual) {
  return `<span class="reproduction-label">${visual.type}</span><span>${visual.note}</span>`;
}

function renderHeroTimeline() {
  document.querySelector("#hero-timeline").innerHTML = homeHighlights.map(({ era, group, figure, date, label }) => {
    const wardrobe = wardrobeById.get(group);
    return `<li><a href="#${era}" data-era-jump>
      <span class="hero-portrait"><span class="wardrobe-single-image" style="${wardrobeCropStyle(wardrobe, figure)}">
        <img src="${wardrobeImagePath(wardrobe)}" alt="" width="1536" height="1024">
      </span></span>
      <span class="hero-stop-date">${escapeHtml(date)}</span>
      <strong>${escapeHtml(label)}</strong>
    </a></li>`;
  }).join("");
}

function renderOriginScenes() {
  document.querySelector("#origin-scenes").innerHTML = openingScenes.map(({entry: id, title, text}) => {
    const entry = byId.get(id);
    const visual = reconstructions[id];
    return `<article class="origin-card">
      <a class="origin-image-link entry-link" href="#entry/${id}"${mediaMode === "archive" ? " hidden" : ""} aria-label="${title}的图像和依据">
        ${sceneImage(visual, "origin-photo")}
      </a>
      <div class="origin-copy"><p class="entry-date">${entry.date}</p><h3><a class="entry-link" href="#entry/${id}">${title} ↗</a></h3>
        <p>${text}</p>${mediaMode === "reconstruction" ? `<p class="origin-label">${visual.type}</p>` : ""}
      </div>
    </article>`;
  }).join("");
}

function statusTags(entry) {
  return entry.status.map((key) => `<span class="status-tag ${key}">${statuses[key].label}</span>`).join("");
}

function entryReading(entry) {
  return `
    <p>${entry.detail}</p>
    <dl class="reading-notes">
      <div><dt>看哪几个细节</dt><dd>${entry.observe}</dd></div>
      <div><dt>衣着与社会</dt><dd>${entry.social}</dd></div>
      <div><dt>证据范围</dt><dd>${entry.context}</dd></div>
    </dl>`;
}

function entryCard(entry, inLane) {
  const image = imageForMode(entry, "entry-thumb");
  const visual = preferredScene(entry);
  const label = visual?.type ?? (entry.image ? "原始史料图" : "");
  return `
    <article class="entry-card${image ? " has-image" : ""}">
      ${image ? `<a class="entry-link thumbnail-link" href="#entry/${entry.id}" tabindex="-1" aria-hidden="true">${image}<span class="thumbnail-label${visual ? "" : " archive-label"}">${label}</span></a>` : ""}
      <div class="entry-copy">
        <p class="entry-date">${inLane ? `${entry.date} <span>·</span> ` : ""}${entry.place} <span>·</span> ${entry.evidence}</p>
        <h${inLane ? 5 : 4} class="entry-card-title"><a href="#entry/${entry.id}" class="entry-link">${entry.title}</a></h${inLane ? 5 : 4}>
        <p class="entry-summary">${entry.summary}</p>
        <div class="entry-identity">${statusTags(entry)}<p class="entry-wearer">${entry.wearer}</p></div>
        <details class="entry-reading"${expandedReading.checked ? " open" : ""}>
          <summary>细读衣着与社会</summary>
          <div>${entryReading(entry)}<ul class="reading-sources">${entry.sources.map((source) => `<li>${sourceAnchor(source)}</li>`).join("")}</ul></div>
        </details>
      </div>
    </article>`;
}

function lane(label, side, cases) {
  return `
    <section class="lane ${side}" aria-label="${label}">
      <h4><span class="lane-dot"></span>${label}</h4>
      ${cases.length ? cases.map((entry) => entryCard(entry, true)).join("") : '<p class="empty-lane">这一时期暂无符合筛选条件的条目。</p>'}
    </section>`;
}

function matchesFilter(entry) {
  const region = regionFilter.value;
  if (region === "overseas" && entry.region === "china") return false;
  if (region && region !== "overseas" && entry.region !== region) return false;
  if (statusFilter.value && !entry.status.includes(statusFilter.value)) return false;
  if (groupFilter.value && !entry.groups.includes(groupFilter.value)) return false;
  const { materials, garments } = entryTaxonomy.get(entry.id);
  if (materialFilter.value && !materials.includes(materialFilter.value)) return false;
  if (garmentFilter.value && !garments.includes(garmentFilter.value)) return false;
  if (keyFilter.checked && !keyEntryIds.has(entry.id)) return false;
  if (imageFilter.checked && !(preferredScene(entry) || entry.image)) return false;
  const query = search.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const searchable = [
    entry.date, entry.place, regions[entry.region], entry.wearer, entry.evidence,
    entry.title, entry.summary, entry.detail, entry.context, entry.observe, entry.social,
    ...entry.status.map((key) => statuses[key].label),
    ...entry.groups.map((group) => groups[group]), ...entry.sources.map(([label]) => label),
  ].join(" ").toLowerCase();
  return query.every((term) => searchable.includes(term));
}

function chapterGuide(era) {
  const exhibit = byId.get(mediaMode === "reconstruction" ? reconstructedChapters[era.id] : era.exhibit);
  const visual = preferredScene(exhibit);
  const photo = imageForMode(exhibit, "chapter-photo");
  return `
    <div class="chapter-guide${photo ? "" : " chapter-text-only"}">
      <div class="chapter-copy">
        <p class="chapter-date">${era.date}</p>
        <h3 id="${era.id}-title">${era.name}</h3>
        <p>${era.intro}</p>
        <p class="chapter-context">${era.society}</p>
        ${era.id === "origins" ? '<a class="chapter-more" href="#origins-walk">看史前穿衣的六组线索 ↓</a>' : ""}
        ${chapterDiagramLinks(era.id)}
      </div>
      ${photo ? `<figure class="chapter-exhibit">
        <a class="entry-link" href="#entry/${exhibit.id}">
          ${photo}
          <span class="chapter-caption"><strong>${exhibit.title} ↗</strong>
          ${visual ? sceneCaption(visual) : exhibit.image ? `<span>${exhibit.image.credit}</span>` : ""}</span>
        </a>
      </figure>` : ""}
    </div>`;
}

function chapterDiagramLinks(chapterId) {
  return (chapterDiagramIds[chapterId] ?? []).map((id) =>
    `<a class="entry-link chapter-more" href="#entry/${id}">${escapeHtml(wearingDiagrams[id].title)} ↗</a>`
  ).join("");
}

function cottonTradeLinks(chapterId) {
  if (chapterId === "court-global") {
    return `<a class="chapter-more" href="#cotton-trade">追踪印花棉如何进入机器时代 ↓</a>`;
  }
  if (chapterId !== "working") return "";
  return `<aside class="cotton-trade" id="cotton-trade" aria-labelledby="cotton-trade-title">
    <h4 id="cotton-trade-title">棉布怎样走进不同人的衣橱</h4>
    <p>从印度外销印花、英国机织、跨洋订货和成衣制作，读到印度人怎样以手纺布表达政治选择。</p>
    <p>沿时间排列的各站来自不同地点和馆藏。单件棉布的工厂、商路和穿着者，以各条目能够查实的记录为准。</p>
    <ol>${cottonTrail.map(([id, label]) => {
      const entry = byId.get(id);
      return `<li><a class="entry-link" href="#entry/${id}"><span>${entry.date}</span><strong>${label} ↗</strong></a></li>`;
    }).join("")}</ol>
  </aside>`;
}

function chapterWardrobes(era) {
  const groups = wardrobesByChapter[era.id];
  if (!groups) return "";
  return `<div class="chapter-gallery">
    <h4>全身着装对照 <span class="reproduction-label">AI 复原</span></h4>
    <div class="chapter-wardrobe-list">
      ${groups.map((id) => {
        const group = wardrobeById.get(id);
        return `<button type="button" class="chapter-wardrobe-trigger" data-wardrobe-inline="${id}" aria-expanded="false" aria-controls="${era.id}-wardrobe">
          ${mediaMode === "reconstruction" ? `<img src="${wardrobeImagePath(group)}" alt="" width="1536" height="1024" loading="lazy">` : ""}
          <span class="chapter-wardrobe-label"><span><strong>${escapeHtml(group.label)}</strong><small>${escapeHtml(group.period)}</small></span><span class="chapter-wardrobe-mark" aria-hidden="true">+</span></span>
        </button>`;
      }).join("")}
    </div>
    <div class="chapter-wardrobe-inline" id="${era.id}-wardrobe" hidden></div>
  </div>`;
}

function chronologicalCases(cases) {
  return `<ol class="chronology">${cases.map((entry) => `
    <li><p class="chrono-date"><span>${entry.date}</span><small>${regions[entry.region]}</small></p>${entryCard(entry, false)}</li>`).join("")}</ol>`;
}

function featuredCases(era, cases) {
  const featured = cases.filter((entry) => chapterHighlights[era.id].includes(entry.id));
  return featured.length ? featured : cases.slice(0, 3);
}

function setActiveEra(id) {
  const current = eraLinks.querySelector("[aria-current]");
  const next = [...eraLinks.querySelectorAll("a")].find((link) => link.hash === `#${id}`);
  if (current === next) return;
  current?.removeAttribute("aria-current");
  if (!next) return;
  next.setAttribute("aria-current", "location");
  if (eraNav.scrollHeight <= eraNav.clientHeight) return;
  const container = eraNav.getBoundingClientRect();
  const item = next.getBoundingClientRect();
  const distance = item.top < container.top ? item.top - container.top : Math.max(0, item.bottom - container.bottom);
  if (distance) eraNav.scrollBy({ top: distance, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

function bindEraObserver() {
  eraObserver?.disconnect();
  const sections = [...timeline.querySelectorAll(".era")];
  const readingLine = Math.round(innerHeight * .2);
  eraObserver = new IntersectionObserver(() => {
    const active = sections.find((section) => section.getBoundingClientRect().bottom > readingLine);
    setActiveEra(active?.id);
  }, { rootMargin: `-${readingLine}px 0px -${Math.max(0, innerHeight - readingLine - 2)}px 0px` });
  for (const section of sections) eraObserver.observe(section);
}

function chapterCases(era, showGuide) {
  if (timelineView === "parallel") {
    const china = era.cases.filter((entry) => entry.region === "china");
    const world = era.cases.filter((entry) => entry.region !== "china");
    return `<div class="lanes">
      ${regionFilter.value && regionFilter.value !== "china" ? "" : lane("中国", "china", china)}
      ${regionFilter.value === "china" ? "" : lane("其他地区", "world", world)}
    </div>`;
  }
  if (!showGuide) return chronologicalCases(era.cases);
  const featured = featuredCases(era, era.cases);
  const expanded = expandedEras.has(era.id);
  return `${cottonTradeLinks(era.id)}<div class="chapter-entry-controls"><h4>着装节点</h4>
    ${featured.length < era.cases.length ? `<button class="text-button" type="button" data-era-expanded="${era.id}" aria-expanded="${expanded}" aria-controls="${era.id}-entries">${expanded ? "收起到阶段要点" : `展开全部 ${era.cases.length} 条`}</button>` : ""}
    </div><div id="${era.id}-entries">${chronologicalCases(expanded ? era.cases : featured)}</div>`;
}

function renderTimeline() {
  syncTimelineUrl();
  visibleEntries = orderedEntries.filter(matchesFilter);
  const filtered = Object.values(filterFields).some((field) => field.value)
    || keyFilter.checked || imageFilter.checked || Boolean(search.value.trim());
  const showGuide = timelineView === "guide" && !filtered;
  childhoodStages.hidden = !showGuide;
  resetFilters.hidden = !filtered;
  resultCount.textContent = filtered
    ? `显示 ${visibleEntries.length} / ${entries.length} 条`
    : `${eras.length} 个时期 · ${visibleEntries.length} 条着装记录`;

  const periods = eras.map((era) => ({
    ...era,
    cases: visibleEntries.filter(({ year }) => year >= era.start && year <= era.end),
  }));
  eraLinks.innerHTML = periods.map((era) => {
    const label = `<span>${era.name}</span><small>${era.date}</small>`;
    return era.cases.length
      ? `<a class="era-link" href="#${era.id}">${label}</a>`
      : `<span class="era-link is-inactive">${label}</span>`;
  }).join("");
  timeline.innerHTML = periods.filter((era) => era.cases.length).map((era) => `
    <section class="era" id="${era.id}" aria-labelledby="${era.id}-title">
      ${chapterGuide(era)}
      ${showGuide ? chapterWardrobes(era) : ""}
      ${chapterCases(era, showGuide)}
    </section>`).join("");
  if (!visibleEntries.length) {
    timeline.innerHTML = '<div class="no-results"><h3>没有找到匹配的条目</h3><p>可以缩短关键词，或清除地区和人群筛选。</p><button class="text-button" type="button" data-clear>清除筛选</button></div>';
  }
  bindEraObserver();
}

function renderComparison() {
  const pair = readingPairs[comparisonIndex];
  comparisonSwitch.querySelectorAll("button").forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === comparisonIndex));
  });
  comparisonContent.innerHTML = `
    <div class="comparison-panel" aria-labelledby="pair-title">
      <div class="pair-intro"><div>${pair.scope ? `<p class="pair-scope">${pair.scope}</p>` : ""}<h3 id="pair-title">${pair.title}</h3></div><p>${pair.note}</p></div>
      <div class="pair-grid${pair.ids.length === 3 ? " three-cases" : ""}">${pair.ids.map((id) => {
        const entry = byId.get(id);
        const visual = preferredScene(entry);
        const image = imageForMode(entry, "pair-photo");
        return `
          <article class="pair-card">
            ${image ? `<figure class="pair-image">${image}<figcaption>${visual ? sceneCaption(visual) : entry.image.credit}</figcaption></figure>` : ""}
            <div class="pair-copy">
              <p class="entry-date">${entry.place} · ${entry.date}</p>
              <div class="entry-identity">${statusTags(entry)}</div>
              <h4>${entry.wearer}</h4><p>${entry.title}</p>
              <dl class="pair-notes"><div><dt>看图或读物</dt><dd>${entry.observe}</dd></div><div><dt>社会背景</dt><dd>${entry.social}</dd></div></dl>
              <a class="entry-link text-link" href="#entry/${entry.id}">查看史料与完整条目 <span aria-hidden="true">↗</span></a>
            </div>
          </article>`;
      }).join("")}</div>
    </div>`;
}

function renderSociety() {
  const track = societyTracks[societyIndex];
  societySwitch.querySelectorAll("button").forEach((button, index) => {
    button.setAttribute("aria-pressed", String(index === societyIndex));
  });
  societyContent.innerHTML = `
    <article class="society-panel">
      <div class="society-intro"><h3>${track.title}</h3><p>${track.text}</p></div>
      <ol class="track-list">${track.ids.map((id) => {
        const entry = byId.get(id);
        return `<li><p class="entry-date">${entry.date} · ${entry.place}</p>
          <h4><a class="entry-link" href="#entry/${entry.id}">${entry.title} ↗</a></h4><p>${entry.social}</p></li>`;
      }).join("")}</ol>
    </article>`;
}

function renderPeople() {
  document.querySelector("#people-grid").innerHTML = Object.entries(statuses).filter(([, value]) => value.image).map(([key, status]) => {
    const total = entries.filter((entry) => entry.status.includes(key)).length;
    return `<button type="button" class="person-card ${key}" data-person="${key}">
      <span class="person-visual" aria-hidden="true">${mediaMode === "reconstruction"
        ? sceneImage(reconstructions[personReconstruction[key]], "person-scene")
        : `<img src="assets/${status.image}.webp" alt="" loading="lazy">`}</span>
      <div><span class="person-name">${status.label}</span><span class="person-intro">${status.description}</span><span class="person-total">${total} 条记录 <span aria-hidden="true">↗</span></span></div>
    </button>`;
  }).join("");
}

function renderReferences() {
  document.querySelector("#references").innerHTML = references.filter(({ local }) => !local || location.protocol === "file:").map(({ title, text, href, owner }) => `
    <article class="reference"><p>${owner}</p><h3><a href="${href}"${sourcesLink(href)}>${title} <span aria-hidden="true">↗</span></a></h3><p>${text}</p></article>`
  ).join("");
  document.querySelector("#source-list").innerHTML = orderedEntries.map((entry) => `
    <li><a class="entry-link" href="#entry/${entry.id}">${entry.title}</a><span>${entry.sources.map(sourceAnchor).join("")}</span></li>`
  ).join("");
  document.querySelector("#glossary-list").innerHTML = Object.entries(glossary).map(([term, details]) => `
    <div><dt>${escapeHtml(term)}</dt><dd>${glossaryDefinition(details)}</dd></div>
  `).join("");
}

function glossaryDefinition({ meaning, scope, ids }, currentId) {
  return `<span class="glossary-meaning">${escapeHtml(meaning)}</span><span class="glossary-scope">${escapeHtml(scope)}</span>
    ${ids.filter((id) => id !== currentId).map((id) =>
      `<a class="entry-link glossary-related" href="#entry/${id}">${escapeHtml(byId.get(id).title)} ↗</a>`
    ).join("")}`;
}

function markGlossaryTerms(entry) {
  const walker = document.createTreeWalker(dialogContent, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest("a, button, summary, svg, .detail-alternate, [aria-hidden]")
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    },
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  const seen = new Set();
  for (const node of nodes) {
    const fragment = document.createDocumentFragment();
    let cursor = 0;
    for (const match of node.data.matchAll(glossaryPattern)) {
      const term = glossaryForms.get(match[0].toLowerCase());
      if (seen.has(term)) continue;
      seen.add(term);
      const id = `term-definition-${seen.size}`;
      const template = document.createElement("template");
      template.innerHTML = `<button type="button" class="glossary-term" aria-expanded="false" aria-controls="${id}">${escapeHtml(match[0])}</button><span class="glossary-definition" id="${id}" hidden>${glossaryDefinition(glossary[term], entry.id)}</span>`;
      fragment.append(node.data.slice(cursor, match.index), template.content);
      cursor = match.index + match[0].length;
    }
    if (cursor) {
      fragment.append(node.data.slice(cursor));
      node.replaceWith(fragment);
    }
  }
}

function sourceAnchor([label, href]) {
  return `<a class="source-link" href="${escapeHtml(href)}"${sourcesLink(href)}>${escapeHtml(label)} <span aria-hidden="true">↗</span></a>`;
}

function wearingDiagram(diagram) {
  if (!diagram) return "";
  let diagramVisual;
  if (diagram.visual) {
    diagramVisual = renderStructureVisual(diagram.visual);
  } else if (diagram.layers) {
    diagramVisual = `<div class="silk-layers" aria-hidden="true"><span>外</span>${Array.from({length: diagram.layers}, (_, i) => `<b>${i + 1}</b>`).join("")}<span>内</span></div>`;
  } else {
    diagramVisual = `<div class="shoe-section" role="img" aria-label="横截面示意：鹿皮鞋面包在外，内侧椴树韧皮网固定干草，脚下是一层皮底。">
        <div class="shoe-section-slice" aria-hidden="true">
          <span class="shoe-leather"></span><span class="shoe-mesh"></span>
          <span class="shoe-grass"></span><span class="shoe-foot">脚</span><span class="shoe-sole"></span>
        </div>
      </div>`;
  }
  return `<figure class="wearing-diagram">
    <figcaption><h3>${escapeHtml(diagram.title)}</h3><p>${escapeHtml(diagram.subtitle)}</p></figcaption>
    ${diagramVisual}
    <ol class="wearing-parts${diagram.layers ? " wearing-silk" : ""}">
      ${diagram.parts.map(([title, detail, texture]) => `<li>
        ${texture ? `<span class="shoe-swatch shoe-${texture}" aria-hidden="true"></span>` : ""}
        <strong>${escapeHtml(title)}</strong><span>${escapeHtml(detail)}</span>
      </li>`).join("")}
    </ol>
    <p class="wearing-note">${escapeHtml(diagram.note)}</p>
    <ul>${diagram.sources.map((source) => `<li>${sourceAnchor(source)}</li>`).join("")}</ul>
  </figure>`;
}

function showEntry(entry) {
  const refocusTitle = dialogContent.contains(document.activeElement);
  currentEntry = entry;
  const visual = visualForEntry(entry);
  const wardrobes = wardrobeComparisons.filter((group) => group.figures.some((person) => person.entry === entry.id));
  const hasArchive = Boolean(entry.image);
  const showScene = visual && mediaMode === "reconstruction";
  const archiveFigure = hasArchive ? `<figure class="detail-image">${entryImage(entry, "detail-photo")}<figcaption><span class="archive-label">原始史料图</span> ${entry.image.credit}</figcaption></figure>` : "";
  const sceneFigure = visual ? `<figure class="detail-image">${sceneImage(visual, "detail-photo")}<figcaption>${sceneCaption(visual)}</figcaption></figure>` : "";
  dialogContent.innerHTML = `
    <article class="entry-detail">
      <p class="entry-date">${entry.date} · ${entry.place}</p>
      <h2 id="entry-title" tabindex="-1">${entry.title}</h2>
      <dl class="entry-attributes"><div><dt>穿着人群</dt><dd>${entry.wearer}</dd></div><div><dt>证据类型</dt><dd>${entry.evidence}</dd></div><div><dt>社会身份</dt><dd>${statusTags(entry)}</dd></div></dl>
      ${showScene ? sceneFigure : archiveFigure}
      ${showScene && hasArchive ? `<details class="detail-alternate"><summary>查看原始史料图</summary>${archiveFigure}</details>` : ""}
      ${mediaMode === "archive" && visual ? `<details class="detail-alternate"><summary>查看人物复原图</summary>${sceneFigure}</details>` : ""}
      ${wardrobes.map((wardrobe) => `<p><a class="text-link" href="#comparisons" data-wardrobe-target="${escapeHtml(wardrobe.id)}">看全身对照 · ${escapeHtml(wardrobe.label)} ↘</a></p>`).join("")}
      ${wearingDiagram(wearingDiagrams[entry.id])}
      ${entryReading(entry)}
      <h3>出处</h3>
      <ul>${entry.sources.map((source) => `<li>${sourceAnchor(source)}</li>`).join("")}</ul>
    </article>`;
  markGlossaryTerms(entry);
  if (!dialog.open) dialog.showModal();
  const neighbors = entryNeighbors(entry);
  updateDialogSteps(dialog, neighbors.previous, neighbors.next,
    neighbors.index < 0 ? "" : `${neighbors.index + 1} / ${visibleEntries.length}`);
  if (refocusTitle) dialogContent.querySelector("#entry-title").focus({ preventScroll: true });
  dialog.scrollTop = 0;
}

function entryNeighbors(entry) {
  const index = visibleEntries.indexOf(entry);
  if (index >= 0) return { index, previous: visibleEntries[index - 1], next: visibleEntries[index + 1] };
  const rank = entryOrder.get(entry.id);
  const nextIndex = visibleEntries.findIndex((candidate) => entryOrder.get(candidate.id) > rank);
  return {
    index,
    previous: visibleEntries[(nextIndex < 0 ? visibleEntries.length : nextIndex) - 1],
    next: visibleEntries[nextIndex],
  };
}

function updateDialogSteps(target, previous, next, label) {
  const back = target.querySelector('[data-step="-1"]');
  const forward = target.querySelector('[data-step="1"]');
  const position = target.querySelector(".dialog-position");
  const focused = document.activeElement;
  back.disabled = !previous;
  forward.disabled = !next;
  position.textContent = label;
  if ((focused === back && back.disabled) || (focused === forward && forward.disabled)) {
    (next ? forward : previous ? back : target.querySelector(".icon-button")).focus();
  }
}

function bindDialogSteps(target, change) {
  target.querySelector(".dialog-nav").addEventListener("click", (event) => {
    const button = event.target.closest("[data-step]");
    if (button) change(Number(button.dataset.step));
  });
  target.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
      || event.target.closest("input, textarea, select, [contenteditable]")) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      change(event.key === "ArrowLeft" ? -1 : 1);
    }
  });
}

bindDialogSteps(dialog, (direction) => {
  const { previous, next } = entryNeighbors(currentEntry);
  const entry = direction === -1 ? previous : next;
  if (!entry) return;
  history.replaceState(history.state, "", `#entry/${entry.id}`);
  showEntry(entry);
});

function readHash() {
  if (location.hash.startsWith("#entry/")) {
    const entry = byId.get(location.hash.slice(7));
    if (entry) {
      showEntry(entry);
      return;
    }
  }
  if (dialog.open) dialog.close();
  const id = location.hash.slice(1);
  if (eras.some((era) => era.id === id)) setActiveEra(id);
}

function focusSearch() {
  form.scrollIntoView({ block: "center" });
  search.focus({ preventScroll: true });
}

function resetTimelineFilters(status = "") {
  for (const field of Object.values(filterFields)) field.value = "";
  statusFilter.value = status;
  search.value = "";
  keyFilter.checked = false;
  imageFilter.checked = false;
  renderTimeline();
}

const filterFields = {
  region: regionFilter,
  status: statusFilter,
  group: groupFilter,
  material: materialFilter,
  garment: garmentFilter,
};

function syncTimelineUrl() {
  const url = new URL(location.href);
  const values = {
    ...Object.fromEntries(Object.entries(filterFields).map(([key, field]) => [key, field.value])),
    q: search.value,
    view: timelineView === "guide" ? "" : timelineView,
    media: mediaMode === "reconstruction" ? "" : mediaMode,
    key: keyFilter.checked ? "1" : "",
    img: imageFilter.checked ? "1" : "",
  };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.search !== location.search) history.replaceState(history.state, "", url);
  timelineSearch = location.search;
}

function restoreTimelineUrl() {
  const params = new URLSearchParams(location.search);
  for (const [key, field] of Object.entries(filterFields)) {
    field.value = params.get(key) ?? "";
    if (field.selectedIndex < 0) field.selectedIndex = 0;
  }
  search.value = params.get("q") ?? "";
  keyFilter.checked = params.get("key") === "1";
  imageFilter.checked = params.get("img") === "1";
  const view = params.get("view");
  timelineView = ["chronology", "parallel"].includes(view) ? view : "guide";
  mediaMode = params.get("media") === "archive" ? "archive" : "reconstruction";
  updateViewButtons();
  updateMediaButtons();
}

form.addEventListener("submit", (event) => event.preventDefault());
form.addEventListener("input", renderTimeline);
form.addEventListener("reset", (event) => {
  event.preventDefault();
  resetTimelineFilters();
  if (document.activeElement === document.body || document.activeElement === resetFilters) search.focus();
});
timeline.addEventListener("click", (event) => {
  if (event.target.closest("[data-clear]")) form.reset();
  const button = event.target.closest("[data-era-expanded]");
  if (!button) return;
  const era = eras.find((period) => period.id === button.dataset.eraExpanded);
  const cases = orderedEntries.filter(({ year }) => year >= era.start && year <= era.end);
  const expanded = !expandedEras.has(era.id);
  if (expanded) expandedEras.add(era.id);
  else expandedEras.delete(era.id);
  button.setAttribute("aria-expanded", String(expanded));
  button.textContent = expanded ? "收起到阶段要点" : `展开全部 ${cases.length} 条`;
  document.getElementById(`${era.id}-entries`).innerHTML = chronologicalCases(expanded ? cases : featuredCases(era, cases));
});
document.querySelector(".hero").addEventListener("click", (event) => {
  const link = event.target.closest("[data-era-jump]");
  if (link && !document.getElementById(link.hash.slice(1))) resetTimelineFilters();
});
document.querySelector("#people-grid").addEventListener("click", (event) => {
  const button = event.target.closest("[data-person]");
  if (!button) return;
  resetTimelineFilters(button.dataset.person);
  location.hash = "#timeline";
  document.querySelector("#timeline").scrollIntoView();
  statusFilter.focus({ preventScroll: true });
});
timelineViews.addEventListener("click", (event) => {
  const button = event.target.closest("[data-view]");
  if (!button) return;
  timelineView = button.dataset.view;
  updateViewButtons();
  renderTimeline();
});

function updateViewButtons() {
  for (const control of timelineViews.querySelectorAll("[data-view]")) {
    control.setAttribute("aria-pressed", String(control.dataset.view === timelineView));
  }
}

function updateMediaButtons() {
  const archival = mediaMode === "archive";
  for (const control of document.querySelectorAll("[data-media]")) control.setAttribute("aria-pressed", String(control.dataset.media === mediaMode));
  document.querySelector(".hero-reconstruction").hidden = archival;
  document.querySelector(".hero-exhibits").hidden = !archival;
  document.querySelector("#media-note").textContent = archival
    ? "当前显示馆藏实物、画作与档案照片。未配图的条目仍可查看出处。"
    : "优先显示 AI 人物复原，也会展示有出处的原始史料图。";
}

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-media]");
  if (!button || button.dataset.media === mediaMode) return;
  mediaMode = button.dataset.media;
  updateMediaButtons();
  renderOriginScenes();
  renderTimeline();
  renderComparison();
  renderPeople();
});
expandedReading.addEventListener("change", () => {
  for (const detail of timeline.querySelectorAll(".entry-reading")) detail.open = expandedReading.checked;
});
document.querySelector(".search-link").addEventListener("click", focusSearch);
document.addEventListener("keydown", (event) => {
  const editing = event.target instanceof Element && event.target.closest("input, textarea, select, [contenteditable]");
  if (event.key === "/" && !editing && !document.querySelector("dialog[open]") && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    focusSearch();
  }
});
comparisonSwitch.innerHTML = readingPairs.map((pair, index) =>
  `<button type="button" data-pair="${index}" aria-pressed="false">${pair.label}</button>`
).join("");
comparisonSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-pair]");
  if (!button) return;
  comparisonIndex = Number(button.dataset.pair);
  renderComparison();
});
childhoodStages.innerHTML = `<strong>儿童着装</strong>${eras.flatMap((era) =>
  childrenWardrobes.filter((group) => wardrobesByChapter[era.id]?.includes(group.id)).map((group) =>
    `<a href="#${era.id}" data-childhood-stage="${group.id}">${escapeHtml(group.shortLabel)} <span aria-hidden="true">↘</span></a>`
  )
).join("")}`;
childhoodStages.addEventListener("click", (event) => {
  const link = event.target.closest("[data-childhood-stage]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const trigger = timeline.querySelector(`[data-wardrobe-inline="${link.dataset.childhoodStage}"]`);
  if (trigger?.getAttribute("aria-expanded") === "false") trigger.click();
});
societySwitch.innerHTML = societyTracks.map((track, index) =>
  `<button type="button" data-track="${index}" aria-pressed="false">${track.name}</button>`
).join("");
societySwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-track]");
  if (!button) return;
  societyIndex = Number(button.dataset.track);
  renderSociety();
});
document.addEventListener("click", (event) => {
  const link = event.target.closest(".entry-link");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const fromWardrobeDialog = wardrobeDialog.open && wardrobeDialog.contains(link);
  if (fromWardrobeDialog) wardrobeDialog.close();
  if (dialog.open) {
    history.replaceState(history.state, "", link.hash);
  } else {
    const thumbnailTitle = link.classList.contains("thumbnail-link")
      ? link.closest("article").querySelector(".entry-card-title a")
      : null;
    entryTrigger = fromWardrobeDialog ? document.activeElement : thumbnailTitle ?? link;
    history.pushState({ entryFromPage: true }, "", link.hash);
  }
  readHash();
});
document.querySelector("#close-entry").addEventListener("click", () => dialog.close());
dialogContent.addEventListener("click", (event) => {
  const term = event.target.closest(".glossary-term");
  if (!term) return;
  const expanded = term.getAttribute("aria-expanded") === "true";
  term.setAttribute("aria-expanded", String(!expanded));
  document.getElementById(term.getAttribute("aria-controls")).hidden = expanded;
});
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  }
});
dialog.addEventListener("close", () => {
  const trigger = entryTrigger;
  entryTrigger = null;
  if (location.hash.startsWith("#entry/")) {
    if (history.state?.entryFromPage) {
      entryReturnFocus = trigger;
      history.back();
      return;
    }
    history.replaceState(null, "", "#timeline");
    document.querySelector("#timeline").scrollIntoView();
    document.querySelector("#timeline-title").focus({ preventScroll: true });
  }
  if (trigger?.isConnected) requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
});
window.addEventListener("hashchange", () => {
  readHash();
  const trigger = entryReturnFocus;
  entryReturnFocus = null;
  if (!dialog.open && trigger?.isConnected) requestAnimationFrame(() => trigger.focus({ preventScroll: true }));
});
window.addEventListener("resize", bindEraObserver);
window.addEventListener("popstate", () => {
  if (location.search === timelineSearch) return;
  restoreTimelineUrl();
  renderTimeline();
  renderOriginScenes();
  renderComparison();
  renderPeople();
  readHash();
});

restoreTimelineUrl();
renderHeroTimeline();
renderTimeline();
renderOriginScenes();
renderComparison();
renderPeople();
renderSociety();
renderReferences();
readHash();

;
const wardrobeSwitch = document.querySelector("#wardrobe-switch");
const wardrobeContent = document.querySelector("#wardrobe-content");
const wardrobeDialogContent = document.querySelector("#wardrobe-dialog-content");
const wardrobeRoles = { ordinary: "普通人与劳动者", student: "学校生活", affluent: "富裕阶层与上层", official: "官员与制度身份", court: "宫廷人物", royal: "君主与皇室", unknown: "身份未详" };
const orderedWardrobes = eras.flatMap((era) => (wardrobesByChapter[era.id] ?? []).map((id) => wardrobeById.get(id)));
let selectedWardrobe = 0;
let activeWardrobeFigure;

function wardrobeDetails(person) {
  return `<dl class="wardrobe-details">
    <div><dt>衣料</dt><dd>${escapeHtml(person.material)}</dd></div>
    <div><dt>穿法</dt><dd>${escapeHtml(person.wearing)}</dd></div>
    <div><dt>鞋帽</dt><dd>${escapeHtml(person.headFeet)}</dd></div>
  </dl>`;
}

function wardrobeEvidence(person) {
  return `<details class="wardrobe-evidence">
    <summary>史料依据与推测范围</summary>
    <p>${escapeHtml(person.evidence)}</p>
    <ul>${person.sources.map((source) => `<li>${sourceAnchor(source)}</li>`).join("")}</ul>
    ${person.entry ? `<a class="entry-link text-link" href="#entry/${person.entry}">查看关联时间线条目 ↗</a>` : ""}
  </details>`;
}

function wardrobePanel(group, headingId, inline = false) {
  const heading = inline ? "h5" : "h3";
  const figureHeading = inline ? "h6" : "h4";
  return `
    <article class="wardrobe-panel" aria-labelledby="${headingId}" data-wardrobe-group="${group.id}" style="--wardrobe-columns:${group.figures.length}">
      <header class="wardrobe-intro">
        <div><p class="pair-scope">${escapeHtml(group.basis)}</p><${heading} id="${headingId}" tabindex="-1">${escapeHtml(group.label)}</${heading}>
          <p class="wardrobe-date">${escapeHtml(group.period)} · ${escapeHtml(group.place)}</p></div>
        <p>${escapeHtml(group.note)}</p>
      </header>
      <figure class="wardrobe-plate">
        <img src="${wardrobeImagePath(group)}" width="1536" height="1024" alt="${escapeHtml(group.label + "的全身复原，从左至右：" + group.figures.map(({title}) => title).join("、"))}" loading="lazy">
        <div class="wardrobe-hotspots">
          ${group.figures.map((person, position) => `<button type="button" data-figure="${position}" aria-label="放大：${escapeHtml(person.title)}"><span class="wardrobe-zoom" aria-hidden="true">＋</span></button>`).join("")}
        </div>
        <figcaption><span class="reproduction-label">AI 全身复原</span><span>从左到右对应下方身份。点按人物可以单独放大全身及鞋帽。</span></figcaption>
      </figure>
      <ol class="wardrobe-roles">
        ${group.figures.map((person, position) => `<li>
          <span class="status-tag ${person.role}">${escapeHtml(person.roleLabel ?? wardrobeRoles[person.role])}</span>
          <${figureHeading}><button type="button" data-figure="${position}">${escapeHtml(person.title)} <span aria-hidden="true">↗</span></button>
            <span class="wardrobe-figure-date">${escapeHtml(person.datePlace)}</span>
            <span class="wardrobe-figure-occasion">${escapeHtml(person.occasion)}</span></${figureHeading}>
          ${wardrobeDetails(person)}
          ${wardrobeEvidence(person)}
        </li>`).join("")}
      </ol>
    </article>`;
}

function renderWardrobe() {
  for (const button of wardrobeSwitch.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(Number(button.dataset.wardrobe) === selectedWardrobe));
  }
  wardrobeContent.innerHTML = wardrobePanel(orderedWardrobes[selectedWardrobe], "wardrobe-title");
}

function showWardrobeFigure(group, position) {
  const refocusTitle = wardrobeDialogContent.contains(document.activeElement);
  activeWardrobeFigure = { group, position };
  const person = group.figures[position];
  const { datePlace, occasion } = person;
  wardrobeDialogContent.innerHTML = `
    <article class="wardrobe-zoom-detail">
      <div class="wardrobe-single-image" style="${wardrobeCropStyle(group, position)}">
        <img src="${wardrobeImagePath(group)}" alt="${escapeHtml(person.title + "的全身复原")}">
      </div>
      <div class="wardrobe-zoom-copy">
        <p class="entry-date">${escapeHtml(datePlace)}</p>
        <h2 id="wardrobe-dialog-title" tabindex="-1">${escapeHtml(person.title)}</h2>
        <p class="reproduction-label">AI 全身复原</p>
        <p class="wardrobe-figure-occasion">${escapeHtml(occasion)}</p>
        ${wardrobeDetails(person)}
        ${wardrobeEvidence(person)}
      </div>
    </article>`;
  if (!wardrobeDialog.open) wardrobeDialog.showModal();
  updateDialogSteps(wardrobeDialog, position > 0, position + 1 < group.figures.length, `${position + 1} / ${group.figures.length}`);
  if (refocusTitle) wardrobeDialogContent.querySelector("#wardrobe-dialog-title").focus({ preventScroll: true });
  wardrobeDialog.scrollTop = 0;
}

bindDialogSteps(wardrobeDialog, (direction) => {
  const { group, position } = activeWardrobeFigure;
  const next = position + direction;
  if (group.figures[next]) showWardrobeFigure(group, next);
});

wardrobeSwitch.innerHTML = orderedWardrobes.map((group, index) => `
  <button type="button" data-wardrobe="${index}" aria-pressed="false">${escapeHtml(group.label)}</button>`
).join("");

wardrobeSwitch.addEventListener("click", (event) => {
  const button = event.target.closest("[data-wardrobe]");
  if (!button) return;
  selectedWardrobe = Number(button.dataset.wardrobe);
  renderWardrobe();
});

document.addEventListener("click", (event) => {
  const link = event.target.closest("[data-wardrobe-target]");
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const index = orderedWardrobes.findIndex((group) => group.id === link.dataset.wardrobeTarget);
  if (index === -1) return;
  selectedWardrobe = index;
  renderWardrobe();

  if (!dialog.contains(link)) return;
  event.preventDefault();
  // Leave the entry route before closing so its close handler keeps this navigation.
  history.replaceState(null, "", "#comparisons");
  entryTrigger = null;
  entryReturnFocus = null;
  dialog.close();
  if (wardrobeDialog.open) wardrobeDialog.close();
  document.querySelector("#comparisons").scrollIntoView();
  document.querySelector("#wardrobe-title").focus({ preventScroll: true });
});

timeline.addEventListener("click", (event) => {
  const trigger = event.target.closest("[data-wardrobe-inline]");
  if (!trigger) return;
  const gallery = trigger.closest(".chapter-gallery");
  const detail = gallery.querySelector(".chapter-wardrobe-inline");
  const expanded = trigger.getAttribute("aria-expanded") === "false";
  for (const button of gallery.querySelectorAll("[data-wardrobe-inline]")) {
    button.setAttribute("aria-expanded", String(button === trigger && expanded));
  }
  detail.hidden = !expanded;
  if (expanded) {
    detail.innerHTML = wardrobePanel(wardrobeById.get(trigger.dataset.wardrobeInline), `${detail.id}-title`, true);
  } else {
    detail.replaceChildren();
  }
});

document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-figure]");
  const panel = button?.closest("[data-wardrobe-group]");
  if (panel) showWardrobeFigure(wardrobeById.get(panel.dataset.wardrobeGroup), Number(button.dataset.figure));
});

document.querySelector("#close-wardrobe").addEventListener("click", () => wardrobeDialog.close());
wardrobeDialog.addEventListener("click", (event) => {
  if (event.target !== wardrobeDialog) return;
  const bounds = wardrobeDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) wardrobeDialog.close();
});
renderWardrobe();
