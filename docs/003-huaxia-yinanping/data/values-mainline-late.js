window.HISTORY_VALUE.push({
  sources: {
    mlLateWomenTeachers: ["华东师大《教育科学版》｜清末女子学堂教师与地方立案材料", "https://xbjk.ecnu.edu.cn/CN/html/20100110.htm"],
    mlLateXiaogang: ["中国国家博物馆｜安徽省凤阳县小岗生产队包干到户合同书", "https://www.chnmuseum.cn/zp/zpml/gshww/202209/t20220907_257298.shtml"],
    mlLateRuralMinutes: ["1982年《全国农村工作会议纪要》｜乡村研究数据库", "https://www.ruralchina.cn/zgxcyjpt/zc/zyyhwj/474292.shtml"],
    mlLateXiaogangTerms: ["北京市文物局｜小岗包干到户契约的图版与释读", "https://wwj.beijing.gov.cn/bjww/362760/362767/bwgxh/spzl/326039637/index.html"],
  },
  threads: [
    {
      id: "qing",
      question: "清廷为何把丁银摊进田赋，谁实际承担这笔钱？",
      steps: [
        { label: "当时局势", brief: "人丁增加，丁额难核", text: "州县要查报应税人丁并征收丁银。康熙认为有地方官怕新增人丁引来加征而少报，且人口和耕地增长不相称。朝廷面对的是丁银怎样稳定征收的问题。", sources: ["qhKangxi", "qhPolicy"] },
        { label: "谁来选择", brief: "康熙定额，雍正准摊", text: "康熙以旧丁册定总额，新增人丁另册登记。广东已有将丁银配入地亩的成例。雍正准直隶巡抚李维钧所请，将旧丁银转随田赋征收，其他地区随后陆续调整。", sources: ["qhKangxi", "qhGuangdong", "qhYongzheng", "qhPolicy"] },
        { label: "怎样执行", brief: "州县按地核定丁银", text: "实行摊丁的地方，由册上纳田赋者一并缴纳摊入的丁银。有的地区按原地赋额摊，有的按亩摊。有本色漕粮额的州县，还要按当地规定交实粮。", sources: ["qhPolicy", "qhQingTax", "qhGrainRule"] },
        { label: "影响与代价", brief: "税随田走，租约有别", text: "在合征地方，无地者不再直接承担这笔地丁。租种者能减掉多少负担，还取决于租约。云南崿嘉地方官曾上报，部分田主把田上费用摊给佃户。", sources: ["qhPolicy", "qhTenants"] },
      ],
      angles: [
        { label: "官场", text: "从康熙查丁到雍正准直隶改征，朝廷、督抚和州县分担不同事务。", href: "#chapter/research-qing-governing-frontiers" },
        { label: "农业", text: "看住户门牌、鱼鳞册和税单怎样分别记录人、田和实际缴款。", href: "#reading/guided-qing-land-poll-tax" },
        { label: "经济", text: "有实米漕额的地方还要收运粮食，河道出问题时就得另筹运法。", href: "#chapter/expansion-qing-canal-floods-and-grain" },
      ],
      links: [
        { label: "读地丁合征的故事", href: "#story/qing-land-tax" },
        { label: "从船主、运丁和粮户看漕运", href: "#perspective/perspective-qing-grain-ships" },
      ],
      bridge: { label: "接着看晚清怎样办学", text: "地丁账显示诏令要靠州县执行。晚清女学也要经过地方立案、筹款和聘师，条文才会变成一间教室。", href: "#thread/late-qing" },
    },
    {
      id: "late-qing",
      question: "女子学堂怎样从民间办学进入清廷的学制？",
      steps: [
        { label: "当时局势", brief: "民间先办，学制未收", text: "晚清已有教会和民间发起的女校。清廷1904年的章程仍把女童教育主要置于家庭。早办起来的学校已经要面对筹款、找教师和说服家长的问题。", sources: ["mlLateWomenTeachers"] },
        { label: "谁来选择", brief: "学部立章，地方办学", text: "1907年学部公布女子小学堂和女子师范学堂章程，准女子按新学制入学，并规定女学堂聘女教员。地方学务官审核立案，办学者则要寻找合适人选。", sources: ["mlLateWomenTeachers"] },
        { label: "怎样执行", brief: "办女师，也查聘人", text: "京师开办女子师范学堂，以培养女教师。浙江学务官审理海宁振坤女校的呈文时，则要求先核实教习与办事人员是否都是女性，再决定是否准予立案。", sources: ["plNormalSchoolSite", "mlLateWomenTeachers"] },
        { label: "影响与代价", brief: "有求学路，女师难聘", text: "师范教育为部分女学生提供了进入教职的机会。刚开办时，女师毕业生少，办学者有时还得请受过传统教育的女性或外籍女教习。有学校也要有师资和经费。", sources: ["mlLateWomenTeachers", "plWomenHigherNormal"] },
      ],
      angles: [
        { label: "官场", text: "新政让学堂进入选才制度，科举停办后，读书人通往官职的路发生变化。", href: "#story/late-end-examinations" },
        { label: "生活", text: "同读女学生、筹办者和教员的材料，看入学、受训与就业分别需要什么。", href: "#perspective/perspective-late-qing-womens-teacher-training" },
        { label: "经济", text: "跨海家庭也在安排收入和开支，侨批同时留下汇款、家信和兑付记录。", href: "#culture/culture-late-qing-remittance-letters" },
      ],
      links: [
        { label: "读女子小学堂章程与课程", href: "#culture/culture-late-qing-girls-school-rules" },
        { label: "看清末政制改革怎样走到辛亥", href: "#chapter/research-late-qing-constitutional-change" },
      ],
      bridge: { label: "接着查民国地方档案", text: "从学校立案转到一块田的过户，继续看地方官员拿什么材料作核查，百姓又面对哪些规则。", href: "#thread/republic" },
    },
    {
      id: "republic",
      question: "民国兰溪的一块田，耕作、收租与纳赋归谁？",
      steps: [
        { label: "当时局势", brief: "同块田地，多种权利", text: "兰溪一块田可能同时有经营耕地的一方、持有收租权的一方，以及旧册所记的粮户。土地权利转手后，县里要凭地号查谁管业、谁应承担田赋。", sources: ["rltLanxi", "rltTransferRules"] },
        { label: "谁来选择", brief: "县定过户，权利人申报", text: "兰溪实验县政府把土地权利变动的办理办法编入1935年《清查地粮纪要》。土地交易当事人须办过户，征税的经办机构则要知道该在什么户头记账。", sources: ["rltTransferRules"] },
        { label: "怎样执行", brief: "分送三联，交税处改册", text: "过户获准后换发管业证。通知一联留底，一联送税契处，一联送田赋征收处改册。这样，手里的产权凭证与征税机关所据的账册就有机会对上。", sources: ["rltTransferRules"] },
        { label: "影响与代价", brief: "找到收租人，再查实缴", text: "中夜字125号田的旧粮户是叶章伦。1946年案卷中，叶金和一系持有田面权，叶增奕收租。分清权利及税册名义后，还要查税票和收租账，才知道谁实际交了粮和钱。", sources: ["rltLanxi"] },
      ],
      angles: [
        { label: "农业", text: "把兰溪地册同歙县契约与无锡票簿并读，辨清租约金额、应缴税额和实缴。", href: "#reading/guided-republic-land-rent-tax" },
        { label: "经济", text: "上海工人家庭的收支调查另有一套账，可追工资、食品开支和借款周转。", href: "#reading/guided-household" },
        { label: "战事", text: "抗战中的征收、迁徙和生计更多变，各地经历还要放回当时的占领与战局。", href: "#chapter/research-republic-invasion-and-society" },
      ],
      links: [
        { label: "回读晚清农户如何保留缴粮凭据", href: "#reading/guided-late-qing-grain-receipts" },
        { label: "看定县调查怎样记录乡村生活", href: "#culture/culture-republic-dingxian" },
      ],
      bridge: { label: "接着看集体土地怎样承包", text: "从旧田册里的耕作和收租，转到集体土地上的承包安排，追问一家人怎样分担上交、安排劳动并取得收成。", href: "#thread/modern" },
    },
    {
      id: "modern",
      question: "农村的包干到户怎样从地方试验走入政策？",
      steps: [
        { label: "当时局势", brief: "遇上旱灾，秋种吃紧", text: "1978年安徽旱灾，小岗生产队秋种困难。当时生产队通常组织集体生产、计工分。队干部与农户要考虑怎么安排劳动，也得顾及全年交粮任务。", sources: ["mlLateXiaogang", "lateRural"] },
        { label: "谁来选择", brief: "小岗农户和队干部签约", text: "小岗生产队的农户代表秘密签约把田分给各户耕作，写下完成上交和公粮的保证，还约定发生风险时照料队干部的孩子。四川等地也在探索不同的办法。", sources: ["mlLateXiaogang", "mlLateXiaogangTerms", "lateRural"] },
        { label: "怎样执行", brief: "多种办法逐步获认可", text: "各地既有到组、到户的办法，也有按工或按产量计酬。1982年《全国农村工作会议纪要》把这些办法列为集体经济的责任制，允许保留符合当地意愿的做法。", sources: ["mlLateRuralMinutes"] },
        { label: "影响与代价", brief: "家庭自行经营，自负盈亏", text: "按包干到户的办法，家庭可自行安排劳动，完成上交后按约留用收成，也承担经营盈亏。国博记小岗次年产粮逾十三万斤。比较其他村庄，还须对照天气、价格和投入。", sources: ["mlLateXiaogang", "mlLateRuralMinutes"] },
      ],
      angles: [
        { label: "农业", text: "看看手印之外写了什么，分田、上交和相互照料都放进了同一份约定。", href: "#story/modern-rural-reform" },
        { label: "经济", text: "乡镇企业与沿海新岗位怎样改变出门工作的选择，仍要分地方考察。", href: "#chapter/research-reform-and-urbanization" },
        { label: "生活", text: "从合作医疗到新农合，可再看村集体和农户怎样分担就医的费用。", href: "#chapter/expansion-modern-rural-health-networks" },
      ],
      links: [
        { label: "看深圳经济特区怎样开始试办", href: "#story/modern-shenzhen-sez" },
        { label: "用普查区分居住地和户籍地", href: "#chapter/research-current-century-institutions-and-science" },
      ],
    },
  ],
});
