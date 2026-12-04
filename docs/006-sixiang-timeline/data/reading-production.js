window.SIXIANG_READING_PATHS = window.SIXIANG_READING_PATHS || [];
window.SIXIANG_READING_PATHS.push({
  id: "production",
  title: "生产知识与分工",
  intro: "把田间经验写进农书，给灌溉工具画出结构，再用工序、账目和对照试验检验生产。沿这条线看不同社会怎样使手艺可以传授，怎样核实一项改进的收益和代价。",
  stages: [
    {
      id: "qimin-agriculture", year: 540, date: "6世纪 · 北朝与拜占庭埃及",
      title: "贾思勰把判断播种时机的经验写进农书",
      change: "《齐民要术》卷一〈种谷第三〉提出“顺天时，量地利”，分别列出良薄田用种量、春播与夏播深浅以及雨后怎样把握下种时机。前代著述、农谚和具体做法被编在同一篇里，读者可以据土壤与天气选择做法。",
      case: {
        title: "9世纪末，日本藏书调查登记《齐民要术》十卷",
        body: "藤原佐世编《日本国见在书目录》，把这部书列在农家类。到明代，徐光启又在《农政全书》〈树艺〉引用其中选瓜种等段落。可据藏书与引文分别追查知识的到达和再利用。",
        sources: [
          { label: "日本国立公文书馆 · 藤原佐世《日本国见在书目录》", url: "https://www.digital.archives.go.jp/file/1233068.html" },
          { label: "渡部武 · 核对藤原书目农家条与后续流传", url: "https://agri-history.ihns.ac.cn/books/QMYS%20in%20JP.htm" }
        ]
      },
      comparison: {
        relation: "同期独立对照",
        title: "566年 · 埃及阿皮翁家族庄园的纸草账",
        body: "管事西奥多罗斯用金计数，留下灌溉工程、造船和制油方面的记录。把庄园的实际收支和北朝农书的操作条目并读，可辨认谁编写材料、供谁使用和各自最关心哪些农事。",
        sources: [{ label: "牛津大学 · 纸草卷 P.Oxy. LV 3804 影像与说明", url: "https://oxyrhynchus.site.ox.ac.uk/millennium-documents" }]
      },
      limit: "藏书登记说明文本进入日本书目。农书中的建议和庄园账本分别提供规范与记录，田间怎样具体执行还须找工料、租佃或收成材料。",
      today: "写一份可交给别人使用的经验说明，把适用条件与操作步骤一起列出。",
      sources: [{ label: "贾思勰《齐民要术》卷一〈种谷第三〉", url: "https://www.shidianguji.com/book/SK1407/chapter/1lauklyyysqoz" }],
      links: [{ label: "接读刘徽怎样解释算法并进入唐代教学", href: "#topics?essay=china-arithmetic-in-practice" }]
    },
    {
      id: "wang-zhen-tools", year: 1313, date: "13世纪末至1313年 · 元代与英格兰",
      title: "王祯给农具画结构，也写明谁能造、谁来用",
      change: "在记农时和作物之外，王祯把耕作工具、材料和使用条件收入《农器图谱》。〈翻车〉说明踏动龙骨板怎样把水送上岸，还记下木匠制造、岸高时多车接力及数家合力的条件。",
      case: {
        title: "旌德试印县志，1313年《农书》雕版刊印",
        body: "王祯在书末自述在任内试用木活字印县志，记下刻字、分韵、检字和排版的办法。中国国家博物馆的《农书》介绍记录试印百部县志及后来的《农书》雕版刊行。两次印制可供比较，篇末的技术记录与全书实际印法各有出处。",
        sources: [
          { label: "王祯《农书》卷二十二〈造活字印书法〉与试印自述", url: "https://zh.wikisource.org/zh-hans/王禎農書/卷二十二" },
          { label: "中国国家博物馆 · 王祯《农书》馆藏与刊刻说明", url: "https://www.chnmuseum.cn/zp/zpml/gjwxbt/202203/t20220301_254053.shtml" }
        ]
      },
      comparison: {
        relation: "同期独立对照",
        title: "约13世纪末 · 英格兰庄园管理手册与租册",
        body: "大英图书馆藏沃尔特·亨利的庄园管理手册。伊普斯威奇圣三一修院留下的另一份租册按承租人和应交租节期登记，注明部分人从事织布或木工等职业。把手册和租册分别查读，再对比王祯怎样记工具和协作。",
        sources: [
          { label: "大英图书馆 · Add MS 6159，第222v至227叶手册目录", url: "https://searcharchives.bl.uk/catalog/032-002029062" },
          { label: "剑桥大学图书馆 · 伊普斯威奇租册影像及馆藏说明", url: "https://specialcollections-blog.lib.cam.ac.uk/?p=16647" }
        ]
      },
      limit: "作者记述的印数是一次试用记录。要比较不同印法的费用，需要逐次工时、材料和销路记录。",
      today: "读一张技术图，给每项工作补上负责者与所需工具，找出图本身省略的协作成本。",
      sources: [{ label: "王祯《农书·农器图谱》〈翻车〉原文与插图", url: "https://www.shidianguji.com/zh/book/SK1411/chapter/1m1llr3owvoyi" }],
      links: [{ label: "回到宋代，读青苗钱怎样进入农家经营", href: "#timeline?node=song-new-policies" }]
    },
    {
      id: "song-yingxing-workshops", year: 1637, date: "1637至1771年 · 晚明工艺与重刊",
      title: "宋应星把瓷器背后的材料、工序和手艺写出来",
      change: "图谱可以让读者辨认单件工具。宋应星又沿着原料到成品的次序写工艺。《天工开物》〈陶埏·白瓷〉写景德镇怎样从婺源、祁门一带取得原料，再经澄泥、制坯、修坯、施釉和入窑。同一器坯经许多人的手，工序相接需要人、材料和地点的协调。",
      case: {
        title: "景德镇怎样接续制瓷工序",
        body: "〈白瓷〉写制瓷原料先以小舟运到镇，再按不同器形选择模印或轮制。1743年，主持御窑的唐英另以《陶冶图说》记录造泥、画坯、装窑等步骤。两套材料能用来比较工艺记述的范围及制瓷者碰到的实际问题。",
        sources: [
          { label: "宋应星《天工开物》〈陶埏·白瓷〉", url: "https://zh.wikisource.org/wiki/天工開物/白瓷" },
          { label: "故宫博物院 · 唐英任职材料与《陶冶图说》呈览折", url: "https://www.dpm.org.cn/ceramics/talk/254672.html" }
        ]
      },
      comparison: {
        relation: "有记载的传播",
        title: "1771年 · 日本大阪菅生堂重刻《天工开物》",
        body: "对照1637年宋应星自刻本与日本重刻本，能顺着同一部书追到不同出版者。再查明末墨西哥仿制中国青花的器物，可观察技术书的流通和消费品样式的传播各自需要什么证据。",
        sources: [{ label: "国家典籍博物馆 · 1637年自刻本与1771年大阪刊本", url: "https://www.nlc.cn/nmcb/gonggao/20210628_202456.shtml" }]
      },
      limit: "书中提及一坯经过七十二手，是作者对繁复工序的描述。岗位数、用工人数和生产率各需要相应记录。刊本可以核实出版传播和文本复用。",
      today: "从成品往前倒查材料、工具和交接记录，分清可读的操作规程与做得出的熟练手艺。",
      sources: [{ label: "《天工开物》〈自序〉与十八篇目录", url: "https://zh.wikisource.org/wiki/天工開物" }],
      links: [{ label: "看中国青花样式怎样经马尼拉进入墨西哥", href: "#exchange?exchange=manila-silver-ceramics" }]
    },
    {
      id: "xu-guangqi-agriculture", year: 1639, date: "1639至17世纪末 · 明代农书与日本地方经验",
      title: "徐光启把不同时代和地区的农法放到同一页",
      change: "《农政全书》卷二十七〈树艺·蓏部〉并列《齐民要术》的选种、畦作方法和王祯对冬瓜耐藏性的记录。同一作物有多种种法时，可以追查来源并依据地势、季节和用途选择。",
      case: {
        title: "旧农书成为编书材料，编书者留下责任分工",
        body: "崇祯十二年刊本的卷首题明徐光启纂辑、张国维鉴定、松江知府方岳贡同鉴。卷中还能核读早期文献的具体引文。编纂稿怎样汇集材料，以及怎样在徐光启去世后进入刊刻，都留下了可以分开核查的记录。",
        sources: [
          { label: "《农政全书》卷二十七题署与原文", url: "https://www.shidianguji.com/zh/book/HY1559/chapter/1knxgxkh32rs7" },
          { label: "中国科学院自然科学史研究所 · 《农政全书》成书经过", url: "https://agri-history.ihns.ac.cn/books/treatise%20records/nongzhenquanshu.htm" }
        ]
      },
      comparison: {
        relation: "有记载的传播",
        title: "日本宫崎安贞把所读农书和地方调查写成《农业全书》",
        body: "他在筑前从事农作，到各地参看农法，并把《农政全书》的内容和自己的调查编进《农业全书》。江户东京博物馆藏1697年刊本。福冈市博物馆还记载他在当地自费开垦新田，可区分读书写作与实际开垦两类行动。",
        sources: [
          { label: "江户东京博物馆 · 1697年《农业全书》〈农事总论〉馆藏", url: "https://museumcollection.tokyo/works/7043982/" },
          { label: "福冈市博物馆 · 筑前农书、宫崎安贞与地方开垦", url: "https://museum.city.fukuoka.jp/archives/leaflet/066/index.html" }
        ]
      },
      limit: "题署和引文明示谁编辑、收了哪些材料，刊本也显示成果何时可读。农户应用的范围和收益仍需田间或地方经济档案。",
      today: "移用外地经验时，列出原做法、当地改动、判断理由和实际结果。",
      sources: [{ label: "徐光启《农政全书》卷二十七〈树艺·蓏部〉", url: "https://www.shidianguji.com/zh/book/HY1559/chapter/1knxgxkh32rs7" }],
      links: [{ label: "看徐光启怎样与利玛窦合译《几何原本》", href: "#timeline?node=late-ming-geometry" }]
    },
    {
      id: "smith-production", year: 1776, date: "1743至1790年代 · 景德镇与英国",
      title: "斯密把分工、市场与工人的处境连在一起",
      change: "早期作坊已按手艺分工。斯密在《国富论》第一卷借制针举例，提出熟练、节省转换时间和使用器械能增加产量，并追问市场有多大才能养得起更多专工。第五卷还讨论长期重复单一操作对劳动者判断能力的影响，提出公共教育的责任。",
      case: {
        title: "英国索霍作坊怎样和外部铸造厂分工",
        body: "博尔顿与瓦特合伙初期靠外部铸造企业供应许多大部件，索霍承担部分专用零件和装配工作。1790年代合伙人另建铸造厂，更多工序收入厂内。约从1797年起，订单簿给每台机器分配编号，便于把图纸、零件和客户对上。",
        sources: [{ label: "伯明翰档案馆 · 博尔顿与瓦特生产、装配档案 MS 3147/4", url: "https://calmview.birmingham.gov.uk/CalmView/Record.aspx?id=MS+3147%2F4&src=CalmView.Catalog" }]
      },
      comparison: {
        relation: "同期独立对照",
        title: "1743年 · 唐英怎样分项呈报景德镇制瓷",
        body: "《陶冶图说》按采石制泥、制坯、画坯、装烧等工序组织文字。将这份御窑呈报与英国企业档案并看，先找工序在哪些场所完成，再追委托方、质量检验和销路。",
        sources: [
          { label: "朱琰《陶说》卷一所收唐英《陶冶图说》", url: "https://zh.wikisource.org/zh-hans/陶說/卷一" },
          { label: "故宫博物院 · 唐英呈览折与清代御窑资料", url: "https://www.dpm.org.cn/ceramics/talk/254672.html" }
        ]
      },
      limit: "制针数字见于作者报告的例子。衡量一项制度是否提高生产率，需要同口径的产量、用工时间和设备记录。评价对劳动者的影响还需查看报酬、培训和安全。",
      today: "给一项流程改动同时记总工时、返工数和各岗位可独立处理的问题。",
      sources: [{ label: "亚当·斯密《国富论》第一卷第1、3章及第五卷第1章", url: "https://www.gutenberg.org/files/3300/3300-h/3300-h.htm" }],
      links: [{ label: "接读亚当·斯密的制针实例和工场档案", href: "#topics?region=world&people=1&essay=scholar-adam-smith" }]
    },
    {
      id: "industrial-factory-work", year: 1899, date: "1899—1919年 · 南通纺织工厂与美国工厂管理",
      title: "工序进了机器工厂，谁来安排工作节奏",
      change: "斯密用针厂说明专业分工。到机器工业兴起，厂方还要协调设备、物料、工人和资本，维持连续生产。张謇的大生纱厂以工厂和公司方式组织棉纺，泰勒另以定额和工序测量讨论厂内管理。两地的材料可以把生产规模、岗位安排和管理权的变化分开看。",
      case: {
        title: "南通大生纱厂从筹资、开车到公司化",
        body: "南通档案留有大生纱厂筹办与集股、1899年开车和1907年召开首次股东会议的文件。遗存的1914年资生机器制造厂仿英制织机还留下另一个变化，制造和修配设备也开始成为可观察的本地工业环节。",
        sources: [
          { label: "江苏省档案馆 · 大生纱厂创办初期档案及开车、股东会议", url: "https://www.dajs.gov.cn/art/2021/10/8/art_123_9651.html" },
          { label: "中国机械工程数字博物馆 · 南通大生纱厂设备与1914年织机遗存", url: "https://museum.cmes.org/machinery/mechanism/detail/76639a4310314829b5b2bd158ad0dbf1" }
        ]
      },
      comparison: {
        relation: "同期独立对照",
        title: "1911—1914年 · 美国用工序研究和移动装配组织生产",
        body: "泰勒1911年文字把计划、标准与工序测量交给管理者，提出怎样统一操作。福特高地公园工厂1914年的照片则显示移动底盘怎样连续经过不同装配岗位。理论文本、车间照片和大生档案各自保留了不同的工作关系，可分别查谁定标准、谁受节奏约束。",
        sources: [
          { label: "泰勒《科学管理原理》1911年原著，第1、2章", url: "https://www.gutenberg.org/cache/epub/6435/pg6435-images.html" },
          { label: "亨利·福特博物馆 · 1914年高地公园底盘装配线照片", url: "https://www.thehenryford.org/collections/explore/artifact/156612" }
        ]
      },
      limit: "筹资、开车和设备遗存能证实相应组织和技术实际存在。判断效率、工资或工人负担怎样改变，需要逐期的产量、岗位、工时和报酬记录。",
      today: "复核一次工作标准化时，分头询问制定标准的人和现场执行者，再并排记下每班产量、返工、停机和劳动者可自行调整的时间。",
      sources: [{ label: "南通市档案馆 · 《大生纱厂创办初期档案》所收经营和管理资料", url: "https://www.dajs.gov.cn/art/2026/1/5/art_40_45301.html" }],
      links: [
        { label: "接读晚清怎样从外部经验学习办厂", href: "#timeline?node=modern-learning" },
        { label: "接读马克思对劳动与工业社会的追问", href: "#topics?essay=world-hegel-marx" }
      ]
    },
    {
      id: "farm-comparisons", year: 1998, date: "1998至2008年 · 中国云南与肯尼亚田间研究",
      title: "农业知识怎样经农户试验接受检验",
      change: "农书常按地力与时节调整做法。现代团队在农户地块上保留可比较的分组，分别记产量和病害。写成办法、试出效果、跨地区采用，各需要不同的记录。",
      case: {
        title: "云南在多个乡镇试验水稻品种搭配",
        body: "农户、研究者和农技人员在1998年的5个乡镇、1999年的10个乡镇开展试验。与单种地块相比，搭配种植时易感品种产量高89%，稻瘟病严重度低94%。研究报告具体比较的是哪类品种，以及病害指标怎样变化。",
        sources: [{ label: "朱有勇等 · 2000年杂志原文，Nature 406卷，第718至722页", url: "https://doi.org/10.1038/35021046" }]
      },
      comparison: {
        relation: "同期独立对照",
        title: "2003至2006年 · 肯尼亚西部的玉米农户田间对照",
        body: "研究者从14个区已采用伴作办法的农户中抽样，在同一农户的两块地比较伴作和单种。论文记录伴作地块的玉米虫害与寄生杂草较少，玉米产量较高。对读时可追问抽样覆盖了哪些农户，以及这些结果离开原地块还能复现多少。",
        sources: [{ label: "Khan等 · 肯尼亚西部农户地块研究，Field Crops Research 第106卷，第224至233页", url: "https://doi.org/10.1016/j.fcr.2007.12.002" }]
      },
      limit: "结果对应试验中的品种、地块和年份。扩到别地时需复核天气、作物、劳动投入和费用。",
      today: "核对所谓省工或增产的办法时，先找对照条件，再看总耗时、各类产品收益和结果是否重复。",
      sources: [{ label: "美国国立医学图书馆 · 云南水稻研究原论文摘要", url: "https://pubmed.ncbi.nlm.nih.gov/10963595/" }],
      links: [{ label: "对读现代农业制度怎样改变家庭生产安排", href: "#timeline?node=modern-reform" }]
    }
  ]
});
