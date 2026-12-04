window.HISTORY_READING.push({
  sources: {
    rmReadingZhouCanal: ["《资治通鉴》卷二百九十四《后周纪五》显德五年", "https://zh.wikisource.org/wiki/資治通鑑/卷294#顯德五年（戊午，公元958年）"],
    rmReadingSongCanal: ["《宋史》卷九十三《河渠志三》汴河", "https://zh.wikisource.org/zh-hans/宋史_(四庫全書本)/卷093"],
    rmReadingQingTrial: ["倪玉平《道光六年漕粮海运的几个问题》", "https://qsyj.ruc.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=1659"],
    rmReadingQingArchives: ["故宫博物院｜清代漕粮档案与河海运输实例", "https://www.dpm.org.cn/Uploads/pdf/1918/T00096_00.pdf"],
    rmReadingVoucherRules: ["1955年粮食部《市镇粮食定量供应凭证印制使用暂行办法》", "https://policy.mofcom.gov.cn/claw/clawContent.shtml?id=37591"],
    rmReadingTaizhouGrain: ["台州市志｜粮油购销、票证与仓储运输", "https://tzsz.zjtz.gov.cn/art/2019/1/24/art_1229206661_54280468.html"]
  },
  gaps: [
    {
      id: "gap-grain-prices-and-public-finance",
      title: "从官府调粮到一户人家买得起粮",
      covered: "唐德宗旱蝗专题记录了关中粮价上涨、赈粮调向长安和楚州分拨。清代漕运已有河海运输成本的讨论，近现代粮票条目也能查到定量与购粮凭证。",
      missing: "站内缺少能在同一地点、同一月份比对的粮价、工价、仓存和实际发粮量。灾前灾后官府开支怎样变化、商粮何时到市，以及工钱能换多少口粮，仍难放在一起判断。",
      materials: "选一个城镇和邻近供粮县，联查粮价奏报、米行日账、赈仓收发册与雇工工资账。按粮种、成色、单位和银钱比价换算，同时保留官价、成交价及票证定量各自的原义。",
      links: [
        {label: "唐德宗初年的旱蝗、缺粮与赈济", href: "#environment/environment-tang-dezong-famine"},
        {label: "饭桌背后的粮油供应证与粮票", href: "#culture/culture-modern-grain-stamps"}
      ]
    },
    {
      id: "gap-law-in-practice-by-locality",
      title: "同一条法令到各地怎样办理",
      covered: "秦代章节已把睡虎地简中的律令和范式同里耶县廷的实际收发、记账放在一起读。唐代高昌绢练借贷案还留下县署问讯的片段，让一宗商业纠纷进入史料。",
      missing: "站内尚缺同一时期、同类纠纷在两个地方的办案记录。现有材料可以分别看见县廷怎么发文和个案怎么问讯，尚难判断谁能申告、官署如何认定证据、裁决是否执行以及路费由谁承担。",
      materials: "并列同期两县的法条、判牍、契约与执行回报，尽量补齐申告、查问、复核和执行。按案件性质、地方管辖和当事人的身份、语言整理，另记文书残缺和无法识读处。",
      links: [
        {label: "秦｜郡县如何接管旧国", href: "#chapter/research-qin-empire"},
        {label: "吐鲁番牒稿中的绢借贷", href: "#culture/culture-turpan-merchant-case"}
      ]
    },
    {
      id: "gap-transport-work-and-skill-transfer",
      title: "交通技术怎样学会，运输工作怎样改变",
      covered: "泉州后渚沉船的舱位和木牌可辨认部分船员与货主的活动。京张铁路的测量器和工地照片记录了另一种现场，能看见测绘、铺轨及桥隧施工所用的条件。",
      missing: "这两处材料呈现工程或作业的一部分。站内还缺学徒和熟练工的来源、怎样分工和换岗，以及一条路线启用之后，邻近水路、山路上原有运工和经营者如何继续谋生的记录。",
      materials: "追查港口的船员名册、船工雇约和铁路的工段日记、工资册、工伤与培训登记，给参与者标注工种和活动地点。再用前后的船次、货运与招工记录检验生计变化，按港口与铁路各自条件解读。",
      links: [
        {label: "泉州后渚船货能说明什么", href: "#perspective/evidence-quanzhou-cargo-and-port-work"},
        {label: "京张铁路的测量仪与工程照片", href: "#culture/culture-late-qing-jingzhang-instruments"}
      ]
    }
  ],
  comparisons: [
    {
      id: "read-grain-routes-and-supply",
      title: "一批粮怎样从产地到城里",
      question: "从大梁通漕、江南漕粮试走海路，到市镇居民凭证购粮，哪一段最难接上，谁要为此承担劳力、费用或等待？",
      stages: [
        {
          period: "五代后周至北宋初 · 958年及其后",
          title: "汴口引水，先让船能通淮",
          text: "958年，后周疏浚汴口，引黄河水接通淮河。同年楚州附近另行开浚以绕越旧堰。《宋史》所见的北宋汴渠已长期为开封转运江淮粮食。河口还会随河势改变，沿线须修堤、开渠并调集人力。开航与维持常年运粮是先后可查的两件事。",
          href: "#environment/environment-later-zhou-bian-huai",
          sources: ["rmReadingZhouCanal", "rmReadingSongCanal"]
        },
        {
          period: "清道光朝 · 1824—1826年",
          title: "漕粮改走海路，转运费用也跟着移位",
          text: "清江浦一带决口妨碍河漕后，1826年江苏部分漕粮试由海船北运，到天津还要接卸和转送。试运绕开了受阻的河段，支出也移到雇船、接卸和押运等环节。档案研究将官员的估算并列，显示费用结论取决于各自列入哪些转运项目。",
          href: "#chapter/expansion-qing-canal-floods-and-grain",
          sources: ["rmReadingQingTrial", "rmReadingQingArchives"]
        },
        {
          period: "中华人民共和国 · 1955年及其后",
          title: "到了供应点，还要看凭证和可购额度",
          text: "1955年的粮食供应凭证办法规定，市镇非农业人口可持居民粮食供应证到指定粮店购粮。跨省购买可用全国通用粮票，地方粮票另有适用范围。台州同年建立分户清册，也有本地增发的票种。规章、清册和实物能分别说明谁有购买资格、在哪里使用与账面核定多少。",
          href: "#culture/culture-modern-grain-stamps",
          sources: ["rmReadingVoucherRules", "rmReadingTaizhouGrain"]
        }
      ],
      takeaway: "三段资料分别照见航道、交接和购买资格。水路开通之后仍需常年维护，换一条路会改变装卸地点和付费对象，粮到了城里还要经过供应点。顺着这些环节读，才看得出哪项安排解决了哪一段问题，哪一段成本还落在船工、官府或购粮人身上。",
      limits: "后周至宋初的通航记录、清代漕运档案和现代城镇购粮凭证属于不同统计层面。三段可以比较各环节的约束，缺少同口径的运输量、费用和家庭消费数据，无法排出成效高低，也不足以建立三套制度间的承继关系。"
    }
  ]
});
