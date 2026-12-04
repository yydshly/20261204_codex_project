window.governanceMapEarly = [
  {
    year: -206,
    title: "从项羽分封到刘邦重入关中",
    bounds: [102, 24, 120, 38.5],
    scope: "秦亡后，诸王先赴封地，汉军又从汉中返回关中。图上同时保留分封据点和同年易手地点。",
    areas: [
      { name: "西楚 · 彭城", center: [117.2, 34.2], span: [3.5, 2.6], note: "覆盖彭城周边的楚军腹地示意。项羽所得九郡见《史记》，各郡边缘随战事变化。" },
      { name: "汉 · 巴蜀与汉中", center: [105.5, 31.8], span: [6, 3.7], note: "示意成都平原与汉中盆地之间的汉初后方。" },
      { name: "三秦 · 分封时", center: [108.7, 35.5], span: [4.9, 3.6], note: "三王在关中和上郡各有治所，图上标明，并未把三地视作一国。" },
      { name: "齐 · 田荣", center: [118.1, 36.8], span: [2.6, 1.5], note: "田荣反对项羽分割齐地，一度兼并三齐。图示齐地腹部。" }
    ],
    markers: [
      { id: "pengcheng", kind: "seat", name: "彭城 · 西楚", coordinates: [117.18, 34.26], polity: "项羽", date: "春", text: "项羽自立西楚霸王，都彭城。他把故秦地区交给受封诸王，必须靠诸王守住各关与郡县。" },
      { id: "nanzheng", kind: "seat", name: "南郑 · 汉", coordinates: [107.03, 33.07], polity: "刘邦", date: "春夏", text: "汉王都南郑，所部多从关东而来。韩信劝刘邦趁将士仍思归时出兵，先取关中。" },
      { id: "feiqiu", kind: "seat", name: "废丘 · 雍", coordinates: [108.49, 34.29], polity: "章邯", date: "春至岁末", text: "章邯以秦降将身份受封。汉取关中多地后，他仍据废丘。城到前205年才陷落。" },
      { id: "yueyang", kind: "seat", name: "栎阳 · 塞", coordinates: [109.22, 34.55], polity: "司马欣", date: "春", text: "栎阳是塞王治所，位于三秦中的关中东部。汉王东略后，司马欣一度降汉。" },
      { id: "gaonu", kind: "seat", name: "高奴 · 翟", coordinates: [109.48, 36.59], polity: "董翳", date: "春", text: "董翳都高奴，掌上郡一带。点位按今延安附近示意。汉军向北略上郡后，董翳一度降汉。" },
      { id: "chen", kind: "politics", name: "郴 · 义帝迁处", coordinates: [113.01, 25.8], polity: "楚义帝熊心", date: "分封后", text: "项羽命义帝迁往郴县。义帝保有尊号，却失去了在旧楚军中的指挥和任官支点。" },
      { id: "qi", kind: "front", name: "临淄 · 齐地反楚", coordinates: [118.35, 36.82], polity: "田荣与西楚", date: "同年", text: "田荣反对项羽在齐地的分封，自立并出兵改变齐、赵局面。项羽随后北向齐地，不能集中力量西顾。" },
      { id: "chencang", kind: "occupation", name: "陈仓 · 汉返关中", coordinates: [107.24, 34.37], polity: "汉与雍", date: "农历八月", text: "史载刘邦从故道返回，在陈仓击败章邯。箭线连接汉中与陈仓两端，古道细部存在考证分歧。", via: [[107.03, 33.07]] },
      { id: "xianyang", kind: "politics", name: "咸阳 · 旧秦图籍", coordinates: [108.8, 34.4], polity: "秦旧官署与汉", date: "承接入关旧事", text: "刘邦最初入关时，萧何先收集秦官府保存的律令与图籍。汉重新控制关中后，这类材料可用于识地、查户和办理征发。" },
      { id: "shu", kind: "economy", name: "成都 · 巴蜀后方", coordinates: [104.07, 30.67], polity: "汉", date: "同年", text: "巴蜀、汉中是分封时汉王可调用的后方。进入关中后，萧何留守转饷的记载说明汉又获得了新的征粮与补兵基础。" }
    ],
    events: [
      { date: "春", title: "诸王按分封就国", text: "项羽居彭城，让三名秦将各守关中和上郡一部。刘邦到南郑后首先要稳定部众和地方供给。", markers: ["pengcheng", "nanzheng", "feiqiu", "yueyang", "gaonu"] },
      { date: "分封后", title: "迁义帝，齐地反楚", text: "项羽掌握封王与迁徙的决定权。田荣反对项羽分割齐地，项羽后来转兵向北，楚军的注意力被分开。", markers: ["pengcheng", "chen", "qi"] },
      { date: "农历八月", title: "刘邦由故道攻入关中", text: "汉军在陈仓击败章邯，继而进至咸阳。章邯退守废丘，城市易手与彻底接管分属不同阶段。", markers: ["nanzheng", "chencang", "xianyang", "feiqiu"] },
      { date: "此后", title: "从据城走到征收和转漕", text: "有了关中县邑和秦旧图籍，汉可把巴蜀、汉中与关中新取得的人力粮源接起来。前205年彭城败后，关中补兵供粮使刘邦得以继续作战。", markers: ["xianyang", "shu", "yueyang"] }
    ],
    sources: [
      { label: "《史记》卷八·高祖本纪，分封与还定三秦", href: "https://zh.wikisource.org/wiki/史記/卷008" },
      { label: "《史记》卷十六·秦楚之际月表", href: "https://zh.wikisource.org/wiki/史記/卷016" },
      { label: "《史记》卷五十三·萧相国世家，图籍和转漕", href: "https://zh.wikisource.org/wiki/史記/卷053" }
    ]
  },
  {
    year: 263,
    title: "剑阁未破，成都先降",
    bounds: [101.5, 25.5, 122, 38],
    scope: "魏以多路进军，蜀汉在冬季归降，吴军同年曾向淮南等处出击。永安随后发生的争夺另标相对时间。",
    areas: [
      { name: "曹魏 · 河南与关中", center: [111.6, 35.2], span: [8.5, 3], note: "魏的中枢和西线集结区示意，魏还管辖华北诸州。" },
      { name: "蜀汉 · 归降前的成都平原", center: [104.2, 30.9], span: [3.5, 3.4], note: "蜀汉腹地。剑阁守军、成都朝廷与永安守将投降或受命的时间并不一致。" },
      { name: "孙吴 · 长江下游", center: [118.9, 31.6], span: [4.4, 3], note: "建业和江东供给范围示意。吴还有荆州方向的镇戍。" }
    ],
    markers: [
      { id: "luoyang", kind: "politics", name: "洛阳 · 魏廷", coordinates: [112.46, 34.62], polity: "曹奂、司马昭", date: "秋", text: "司马昭调动钟会、邓艾和诸葛绪，曹魏朝廷发令。洛阳中枢能沿关中、陇右的州郡网络集中军队。" },
      { id: "jianye", kind: "seat", name: "建业 · 吴", coordinates: [118.78, 32.04], polity: "孙休", date: "同年", text: "孙休在建业发令，一面守吴的江防，一面令诸军分赴淮南、汉水和南郡策应。" },
      { id: "shouchun", kind: "front", name: "寿春 · 吴军趋向", coordinates: [116.79, 32.57], polity: "曹魏守地、吴军策应", date: "农历十月", text: "孙休命丁奉向寿春推进，意在牵制魏军、减轻蜀地压力。蜀汉归降后，吴军撤回。" },
      { id: "hanzhong", kind: "occupation", name: "汉中 · 钟会入关", coordinates: [107.03, 33.07], polity: "魏军与蜀军", date: "秋", text: "钟会由秦岭数道进入汉中。部分蜀军退守汉、乐诸城，主力另在剑阁挡住钟会，控制状况须按据点看。", via: [[108.1, 34.2]] },
      { id: "jiange", kind: "front", name: "剑阁 · 姜维守军", coordinates: [105.57, 32.22], polity: "蜀汉与魏", date: "秋冬", text: "姜维合兵在剑阁据险。钟会久攻无进，因运输距离过长曾考虑撤军。成都受降前这里仍在蜀军手中。" },
      { id: "mianzhu", kind: "occupation", name: "绵竹 · 魏军突破", coordinates: [104.2, 31.34], polity: "邓艾与诸葛瞻", date: "冬", text: "邓艾取阴平险道，到江油后南下击败诸葛瞻。箭线依史载节点示意。绵竹标在今德阳一带附近，古城位置为近似。", via: [[104.39, 32.94], [104.7, 32.01]] },
      { id: "chengdu", kind: "occupation", name: "成都 · 刘禅出降", coordinates: [104.07, 30.66], polity: "蜀汉 → 曹魏", date: "冬", text: "城北防线突破后，刘禅接受谯周劝降，交出印绶，成都政权终结。邓艾随后暂任留用部分蜀地官员。" },
      { id: "ledger", kind: "economy", name: "成都 · 府库和降籍", coordinates: [104.07, 30.66], polity: "蜀汉旧府库交魏", date: "冬", text: "蜀汉尚书郎李虎送交士民簿。裴注引《蜀记》记有户口、军吏及米等府库存量，反映接收规模，无法照此推得年税。" },
      { id: "nanjun", kind: "economy", name: "南郡 · 吴的上游补给", coordinates: [112.19, 30.36], polity: "孙吴", date: "农历十月", text: "吴派留平赴南郡与施绩商议出军。中游镇戍可沿江组织舟师与供给，离成都却还隔着三峡和蜀的东部关防。" },
      { id: "yongan", kind: "front", name: "永安 · 三峡关口", coordinates: [109.5, 31.05], polity: "罗宪与孙吴", date: "蜀亡后至次年", text: "成都降后，罗宪在永安守城，应付吴军西进。上游门户仍需另行接收和防守，无法由成都的一纸降表完成。" }
    ],
    events: [
      { date: "秋", title: "魏军取汉中，姜维守剑阁", text: "魏分兵使蜀汉难以顾全北线。姜维在剑阁挡住钟会，迫使魏军另找进入成都平原的道路。", markers: ["luoyang", "hanzhong", "jiange"] },
      { date: "农历十月", title: "孙休从东线与江上策应", text: "丁奉向寿春，留平赴南郡。吴的调兵有本国沿江和沿淮防区作为支点，来不及改变成都失守的进程。", markers: ["jianye", "shouchun", "nanjun"] },
      { date: "农历十至十一月", title: "邓艾越险，刘禅交印与降籍", text: "绵竹战败让成都须在守城、外走与归降之间选择。刘禅出降后，魏军凭蜀的户籍、府库和留用官员接手行政。", markers: ["mianzhu", "chengdu", "ledger"] },
      { date: "此后至264年", title: "永安仍须守住吴军来路", text: "罗宪在旧蜀关口拒吴。归降前是蜀抵御东线压力的地方，归降后转成魏、吴争夺进入长江上游的门户。", markers: ["yongan", "nanjun"] }
    ],
    sources: [
      { label: "《三国志》卷二十八·邓艾、钟会传", href: "https://zh.wikisource.org/wiki/三國志/卷28" },
      { label: "《三国志》卷三十三·刘禅传及《蜀记》注", href: "https://zh.wikisource.org/wiki/三國志/卷33" },
      { label: "《三国志》卷四十八·孙休传", href: "https://zh.wikisource.org/wiki/三國志/卷48" },
      { label: "《晋书》卷五十七·罗宪传", href: "https://zh.wikisource.org/wiki/晉書/卷057" }
    ]
  },
  {
    year: 550,
    title: "邺城更朝，江陵另调兵粮",
    bounds: [104.5, 26, 121.5, 39],
    scope: "北方画出东魏转北齐与西魏的中心。南梁仍有同一朝号，建康、江陵、湘州、襄阳的实际归属和指挥各有变化。",
    areas: [
      { name: "东魏 → 北齐 · 邺与晋阳", center: [113.8, 37.05], span: [5.5, 3.8], note: "高氏借军府与都城接替东魏，圈示其两个核心。" },
      { name: "西魏 · 关中", center: [108.7, 34.35], span: [4.4, 2.6], note: "长安朝廷与宇文泰的关中征调中心示意。" },
      { name: "南梁 · 建康", center: [118.8, 32.1], span: [2.6, 1.8], note: "梁廷在侯景控制下的下游中枢，沿江守军的听命关系不一。" },
      { name: "南梁 · 江陵", center: [112.25, 30.36], span: [2.8, 2], note: "萧绎立足荆州的中游核心。550年他仍以梁宗室身份发令。" }
    ],
    markers: [
      { id: "jinyang", kind: "seat", name: "晋阳 · 高氏军府", coordinates: [112.45, 37.73], polity: "东魏 → 北齐", date: "年初", text: "高洋在东魏时已接手晋阳军府，以此调兵。去邺受禅前先能确保军中支持。" },
      { id: "ye", kind: "politics", name: "邺 · 北齐受禅", coordinates: [114.43, 36.31], polity: "元善见 → 高洋", date: "农历五月", text: "高洋至邺接受东魏禅位，改元天保。转朝时仍依赖原有官署。他后来命群臣参议东魏留下的麟趾格。" },
      { id: "changan", kind: "seat", name: "长安 · 西魏", coordinates: [108.94, 34.25], polity: "元宝炬、宇文泰", date: "同年", text: "皇帝在长安，宇文泰握有关陇兵和地方官任用。东魏改朝后，西魏与北齐仍然并立。" },
      { id: "guanzhong", kind: "economy", name: "关中 · 租调与军需", coordinates: [108.26, 34.29], polity: "西魏", date: "沿用苏绰章法", text: "苏绰早先以农桑、户籍与计帐约束地方官，并提出征派随地方所出和民户负担能力办理。点示关中征发区，史料未给出550年各地实收账册。" },
      { id: "tongguan", kind: "front", name: "潼关 · 关中东口", coordinates: [110.31, 34.54], polity: "西魏对北齐方向", date: "同年", text: "潼关及黄河渡口关系到关陇与关东军队往来。这个标记指长期对峙中的通道，550年当地无新易手标记。" },
      { id: "jiankang", kind: "seat", name: "建康 · 侯景控朝", coordinates: [118.8, 32.04], polity: "梁简文帝与侯景", date: "城陷次年", text: "建康在549年落入侯景，550年简文帝仍在梁帝位。宫门和兵马既由侯景把持，朝廷对上游宗室的号令随之受限。" },
      { id: "jiangling", kind: "seat", name: "江陵 · 萧绎", coordinates: [112.18, 30.35], polity: "南梁湘东王", date: "同年", text: "萧绎从江陵发令，凭荆州和长江航道调兵。梁廷失去统一指挥后，他还要处理宗室之间的争夺。" },
      { id: "xiangyang", kind: "front", name: "襄阳 · 萧詧依西魏", coordinates: [112.14, 32.04], polity: "萧詧与西魏", date: "549年求援、550年夏获册", text: "萧詧以襄阳为据点，向西魏求援。550年宇文泰派兵击败萧绎所遣的柳仲礼，并册萧詧为梁王。萧詧在襄阳设百官，西魏由此能介入梁室的争端。" },
      { id: "xiangzhou", kind: "occupation", name: "湘州 · 萧绎军取长沙", coordinates: [112.97, 28.2], polity: "梁宗室萧誉 → 萧绎", date: "农历四至五月间", text: "萧绎命王僧辩围攻萧誉，最终取得湘州。《资治通鉴》记克长沙在四月，《梁书》本纪记在五月。上游增获州城与人力，集中兵力讨侯景则要等宗室内战平息。", via: [[112.18, 30.35]] }
    ],
    events: [
      { date: "年初", title: "高洋先在晋阳掌兵", text: "东魏还在，高洋已经能够从晋阳统合高氏所依赖的军队。元善见手里的帝号与军府是两套权力。", markers: ["jinyang", "ye"] },
      { date: "农历四至五月间", title: "萧绎从江陵攻取湘州", text: "建康仍受侯景控制，江陵却能调王僧辩夺湘州。梁宗室虽可凭上游州郡积聚力量，同宗之间先发生了内战。", markers: ["jiankang", "jiangling", "xiangzhou"] },
      { date: "农历五月", title: "邺城改用北齐朝号", text: "高洋在邺受禅，沿用部分东魏机构和治理办法。元宝炬与宇文泰仍依关中州县筹军需，维持与北齐的对峙。", markers: ["ye", "changan", "guanzhong", "tongguan"] },
      { date: "农历六月", title: "西魏册封萧詧为梁王", text: "萧詧上一年已求援。襄阳沟通南北，西魏扶植萧詧与江陵抗衡，后来又直接向江陵进兵。", markers: ["xiangyang", "changan", "jiangling"] }
    ],
    sources: [
      { label: "《北齐书》卷四·高洋受禅与诏令", href: "https://zh.wikisource.org/wiki/北齊書/卷4" },
      { label: "《周书》卷二十三·苏绰与赋役章法", href: "https://zh.wikisource.org/wiki/周書/卷23" },
      { label: "《周书》卷四十八·萧詧受册", href: "https://zh.wikisource.org/wiki/周書/卷48" },
      { label: "《梁书》卷五·萧绎和诸州战事", href: "https://zh.wikisource.org/wiki/梁書/卷05" },
      { label: "《资治通鉴》卷一百六十三·550年前后南北局势", href: "https://zh.wikisource.org/wiki/資治通鑑/卷163" }
    ]
  },
  {
    year: 619,
    title: "隋亡之后，长安、洛阳与河北各自筹粮",
    bounds: [104.5, 25, 120, 41],
    scope: "同年选画唐、郑、夏、梁，以及曾据聊城的许和北方刘武周。黎阳与太原都须按事件顺序读归属。",
    areas: [
      { name: "唐 · 关中", center: [108.8, 34.3], span: [4.4, 2.7], note: "李渊以长安和关中为核心，另有各地归附据点。" },
      { name: "洛阳隋廷 → 郑 · 河南", center: [112.6, 34.6], span: [3.2, 2.4], note: "洛阳及其邻近的河南据点。隋朝旧官署在当年转入郑。" },
      { name: "夏 · 河北", center: [115.4, 37.8], span: [4, 4.2], note: "窦建德以河北州县集结部队，由此南进。" },
      { name: "梁 · 长江中游", center: [112.2, 30.28], span: [4.6, 3.4], note: "萧铣据荆州。远至岭南的归附关系与各镇可调用兵力并不一致。" },
      { name: "刘武周 · 河东北部", center: [113.25, 39.4], span: [3.2, 2.6], note: "以马邑及周边兵力为底，靠突厥援助南攻。圈示原有据点，太原单列易手标记。" }
    ],
    markers: [
      { id: "changan", kind: "seat", name: "长安 · 唐", coordinates: [108.94, 34.25], polity: "李渊", date: "同年", text: "唐廷凭长安的官署、州县户口与关中军队立足。各地州县来归时，李渊常授地方主将原地官职继续经办。" },
      { id: "luoyang", kind: "politics", name: "洛阳 · 隋廷转郑", coordinates: [112.48, 34.63], polity: "杨侗 → 王世充", date: "农历四月", text: "王世充借已控制的宫卫与旧军迫杨侗禅位。郑可用隋东都旧官署发令，所管州县仍要靠军队逐一维持。" },
      { id: "leshou", kind: "seat", name: "乐寿 · 夏的旧据点", coordinates: [116.12, 38.19], polity: "窦建德", date: "同年", text: "河北乐寿一带是窦建德的旧据点。夏能借地方州县招兵筹粮，为攻聊城和南下提供后方。" },
      { id: "mingzhou", kind: "seat", name: "洺州 · 夏迁都", coordinates: [114.73, 36.7], polity: "窦建德", date: "同年秋冬", text: "窦建德夺洺州后迁都于此，夏的军政中枢由北面的乐寿移向河北南部，也更接近黎阳。" },
      { id: "liaocheng", kind: "occupation", name: "聊城 · 夏灭许", coordinates: [115.99, 36.46], polity: "宇文化及 → 窦建德", date: "春", text: "窦建德攻下宇文化及据守的聊城，处死宇文化及。夏由此收取部众，也承接了一批隋官和被裹挟北上的人员。" },
      { id: "liyang", kind: "economy", name: "黎阳 · 仓与渡口", coordinates: [114.55, 35.68], polity: "徐世勣所部 → 唐 → 夏", date: "农历闰二月至岁末", text: "黎阳在隋时就是储粮节点，徐世勣以李密旧部之地归唐后继续留守。入冬时窦建德攻破黎阳，唐暂时失去这处东部支点。" },
      { id: "mayi", kind: "seat", name: "马邑 · 刘武周", coordinates: [112.43, 39.33], polity: "刘武周与突厥", date: "同年", text: "刘武周以马邑为据，得到突厥支持，遣宋金刚南下。唐在北面的压力直接影响关中安全。" },
      { id: "taiyuan", kind: "occupation", name: "晋阳 · 刘武周入据", coordinates: [112.45, 37.72], polity: "唐 → 刘武周", date: "秋", text: "齐王李元吉离开晋阳，刘武周进入唐朝原来的起兵重镇。唐须从关中抽兵迎击，失地到620年才陆续收复。" },
      { id: "bobi", kind: "front", name: "柏壁 · 唐军相持", coordinates: [111.15, 35.55], polity: "李世民与宋金刚", date: "农历十一月", text: "李世民由龙门渡河，屯兵于柏壁，与宋金刚对峙。点位按今新绛县西南一带近似标注。", via: [[110.59, 35.65]] },
      { id: "jiangling", kind: "seat", name: "江陵 · 萧梁", coordinates: [112.18, 30.34], polity: "萧铣", date: "同年", text: "萧铣在江陵设官，以萧梁后裔身份吸引旧隋州县归附。长江舟师有助于守城，但各地受封将领仍各掌部队与供给。" }
    ],
    events: [
      { date: "春", title: "窦建德攻灭聊城的许", text: "宇文化及从江都北上后困在聊城。窦建德接收兵员与官吏，夏在河北的军政力量随之增长。", markers: ["leshou", "liaocheng"] },
      { date: "农历四月", title: "洛阳的隋朝官署换主", text: "王世充在已有军队和宫卫的基础上称帝建郑。长安的唐与江陵的萧梁也沿用一部分旧隋地方官署，各自发令征调。", markers: ["luoyang", "changan", "jiangling"] },
      { date: "秋", title: "刘武周占据晋阳", text: "刘武周借北方援力突破河东。李元吉放弃唐朝原来的起兵重镇，长安须调本来可以用于东线的兵力。", markers: ["mayi", "taiyuan", "changan"] },
      { date: "秋冬 · 河北", title: "唐失黎阳，夏迁都洺州", text: "徐世勣早先归唐时带进黎阳这个供给节点。窦建德入冬时攻破黎阳，并迁都洺州。徐世勣因父被留在夏，次年正月才脱身回唐。", markers: ["changan", "liyang", "leshou", "mingzhou"] },
      { date: "农历十一月", title: "李世民渡河，在柏壁稳住战线", text: "唐军从龙门过河，与宋金刚相持。次年收复河东后，唐才又能调兵转向河南。", markers: ["taiyuan", "bobi", "changan"] }
    ],
    sources: [
      { label: "《旧唐书》卷一·唐高祖纪", href: "https://zh.wikisource.org/wiki/舊唐書/卷1" },
      { label: "《旧唐书》卷五十四·窦建德、王世充", href: "https://zh.wikisource.org/wiki/舊唐書/卷54" },
      { label: "《旧唐书》卷五十五·刘武周", href: "https://zh.wikisource.org/wiki/舊唐書/卷55" },
      { label: "《旧唐书》卷五十六·萧铣", href: "https://zh.wikisource.org/wiki/舊唐書/卷56" },
      { label: "《资治通鉴》卷一百八十七·武德二年春至秋", href: "https://zh.wikisource.org/wiki/資治通鑑/卷187" },
      { label: "《资治通鉴》卷一百八十八·柏壁相持与后续", href: "https://zh.wikisource.org/wiki/資治通鑑/卷188" }
    ]
  }
];
