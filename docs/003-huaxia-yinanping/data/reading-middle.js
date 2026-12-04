window.HISTORY_READING.push({
  sources: {
    fShanghaiStocks: ["《申报》1929年5月19日｜上海社会局查市内米价、到货与库存","https://zh.wikisource.org/wiki/申報/1929/05/19"],
    fShanghaiRice: ["上海市社会局《上海市工人生活费指数》表二｜1929年5月零售米价","https://upload.wikimedia.org/wikipedia/commons/7/72/SSID-13128121_%E4%B8%8A%E6%B5%B7%E5%B8%82%E5%B7%A5%E4%BA%BA%E7%94%9F%E6%B4%BB%E8%B2%BB%E6%8C%87%E6%95%B8_%E6%BC%A2%E8%8B%B1%E5%B0%8D%E7%85%A7.pdf#page=50"],
    fDanxinClaim: ["新竹市文化局｜《淡新档案》22513案占界图、契与案卷研究","https://tcmb.culture.tw/zh-tw/detail?id=2253152&indexCode=Culture_Object"],
    fCanalWorkers: ["《华中师范大学学报》｜清代漕运的水手、脚夫和其他沿河从业者","https://journal.ccnu.edu.cn/sk/CN/abstract/abstract6097.shtml"],
    fShanghaiMonthlyIncome: ["罗志如《统计表中之上海》｜第157表，1929年分业工人逐月实收入（印刷第77页）","https://upload.wikimedia.org/wikipedia/commons/c/cd/SSID-13930166_%E6%B5%B7%E4%B8%8A%E4%B9%8B%E4%B8%AD%E8%A1%A8%E8%A8%88%E7%B5%B1.pdf#page=94"],
    fNanbuLand: ["杨凯喆｜南部县光绪十九年越界争树案，附事票图及堂谕、结状转录","https://www.thepaper.cn/newsDetail_forward_32926092"],
    fDanxinJudgment: ["李维修《竹堑文献》78期｜淡新档案22513-53号，光绪十九年终判","https://mx.nthu.edu.tw/~weishou.lee/article/78-137156-%E7%AB%B9%E5%A1%B9%E6%B5%B7%E6%BF%B1%E5%8F%B2%E6%96%99%E6%8B%BE%E9%9B%B6%E2%94%80%E2%94%80%E5%BE%9E%E3%80%8C%E7%82%AE%E5%8F%B0%E8%85%B3%E5%BA%84%E3%80%8D%E5%88%B0%E5%8D%81%E5%A1%8A%E8%97%94.pdf#page=8"],
    fQingLandCode: ["同治十年《大清律例·户律·田宅》｜盗卖、冒认及侵占田宅","https://lsc.chineselegalculture.org/eC/DQLL_GY_1871/2.3.2.100"],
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
      missing: "已对上1929年5月同地米价、仓存与棉纺样本实收入。已查到二号粳米的绝对零售价。《申报》所列具体米种的成交价、实际发粮、受助户及其收支凭据仍需另查。",
      materials: "选一个城镇和邻近供粮县，联查粮价奏报、米行日账、赈仓收发册与雇工工资账。按粮种、成色、单位和银钱比价换算，同时保留官价、成交价及票证定量各自的原义。",
      links: [
        { label: "1929年上海，米价和存粮为什么要一起看", href: "#reading/read-shanghai-rice-stocks-and-wages" },
        {label: "唐德宗初年的旱蝗、缺粮与赈济", href: "#environment/environment-tang-dezong-famine"},
        {label: "饭桌背后的粮油供应证与粮票", href: "#culture/culture-modern-grain-stamps"}
      ]
    },
    {
      id: "gap-law-in-practice-by-locality",
      title: "同一条法令到各地怎样办理",
      covered: "秦代章节已把睡虎地简中的律令和范式同里耶县廷的实际收发、记账放在一起读。唐代高昌绢练借贷案还留下县署问讯的片段，让一宗商业纠纷进入史料。",
      missing: "已对上同在1893年结案的新竹、四川南部地界纠纷。两地案卷能比较查证和定案，尚不能确认引用同一条律例，折价支付或结案后实际履行也需续档验证。",
      materials: "并列同期两县的法条、判牍、契约与执行回报，尽量补齐申告、查问、复核和执行。按案件性质、地方管辖和当事人的身份、语言整理，另记文书残缺和无法识读处。",
      links: [
        { label: "1893年两场地界纠纷，县衙怎样定案", href: "#reading/read-qing-land-cases-nanbu-danxin" },
        {label: "秦｜郡县如何接管旧国", href: "#chapter/research-qin-empire"},
        {label: "吐鲁番牒稿中的绢借贷", href: "#culture/culture-turpan-merchant-case"}
      ]
    },
    {
      id: "gap-transport-work-and-skill-transfer",
      title: "交通技术怎样学会，运输工作怎样改变",
      covered: "泉州后渚沉船的舱位和木牌可辨认部分船员与货主的活动。京张铁路的测量器和工地照片记录了另一种现场，能看见测绘、铺轨及桥隧施工所用的条件。",
      missing: "已补开封扩城农闲征工、清代纤夫与浅夫的分工以及海运替代后劳力需求的问题。仍待船户、雇工或学徒的个体名册和改业前后收入。",
      materials: "追查港口的船员名册、船工雇约和铁路的工段日记、工资册、工伤与培训登记，给参与者标注工种和活动地点。再用前后的船次、货运与招工记录检验生计变化，按港口与铁路各自条件解读。",
      links: [
        { label: "改运道以后，谁还靠河吃饭", href: "#reading/read-canal-route-workers-and-change" },
        {label: "泉州后渚船货能说明什么", href: "#perspective/evidence-quanzhou-cargo-and-port-work"},
        {label: "京张铁路的测量仪与工程照片", href: "#culture/culture-late-qing-jingzhang-instruments"}
      ]
    }
  ],
  comparisons: [
    {
      "id": "read-shanghai-rice-stocks-and-wages",
      "eras": [
        "republic"
      ],
      "title": "1929年上海，米价和存粮为什么要一起看",
      "question": "五月的米价上涨时，市里查了哪些仓？工人实际买得起多少米，还得找什么账？",
      "stages": [
        {
          "period": "1929年5月 · 上海",
          "title": "市社会局查市内库存与到货",
          "text": "五月十四日，按洋栈、本栈、米厂、米行等统计，社会局报告约有二十四万石米。部分进口米已安排转运。《申报》也记几个品种每石约涨一元六七角。社会局另一份月表记录，同月二号粳米零售价每石10.761元。",
          "href": "#reading/guided-household",
          "sources": [
            "fShanghaiStocks",
            "fShanghaiRice"
          ]
        },
        {
          "period": "1929年5月 · 上海棉纺业",
          "title": "当月男工、女工、童工实收入不一样",
          "text": "《统计表中之上海》第157表五月列，棉纺业样本工人月均实收入为男工14.89元、女工12.32元、童工8.72元。把这列和同月米价、仓存并读，才能具体追问某种米变贵时，每类工人和家庭怎样应对。",
          "href": "#reading/guided-household",
          "sources": [
            "fShanghaiMonthlyIncome",
            "fShanghaiRice"
          ]
        }
      ],
      "takeaway": "市内存粮、粮店零售价和家庭收入分属不同账目。存粮中预定转运的部分也应另列。",
      "limits": "米价涨幅只对应报告所列品种，存米数涉及不同米栈及部分待转运货。收入为行业样本月均值，还需当事家庭实际购买的米种、价格和家庭支出，才能判断一户买到多少。"
    },
    {
      "id": "read-qing-land-cases-nanbu-danxin",
      "eras": [
        "late-qing"
      ],
      "title": "1893年两场地界纠纷，县衙怎样定案",
      "question": "同在光绪十九年，两地县衙怎样查田界、辨证据，最后怎样让争端停下来？",
      "stages": [
        {
          "period": "1871年刊行本 · 《大清律例》",
          "title": "先查律文怎样规定侵占田宅",
          "text": "田宅条把盗卖、冒认和侵占等列为处理对象。此处用来识别清代成文法的基本分类，下列两个案件的现存材料未明载就同一律条定案。",
          "href": "#reading/read-how-lawsuits-worked",
          "sources": [
            "fQingLandCode"
          ]
        },
        {
          "period": "1893年 · 四川南部县",
          "title": "踏勘古沟后，令相邻佃户各管原业",
          "text": "李庚成与任仕才等为一条沟的界线及沟边柏树互告。工书汪清溪实地查勘。九月十八日县衙令各管原业、勿再混争，把分县所受案件移销，双方后来具结。现有记录没有另划新界。",
          "href": "#era/late-qing",
          "sources": [
            "fNanbuLand"
          ]
        },
        {
          "period": "1884—1893年 · 台湾新竹县",
          "title": "查契踏勘后，向原主折价取业",
          "text": "淡新档案22513号保存谢妈愿控告彭氏等占界的经办过程。早期曾依据地形拟分界，又有折价调解。光绪十九年县衙认定原荒埔归谢姓，考虑其他当事人已投入垦作，判由其折价取得相应田业。",
          "href": "#era/late-qing",
          "sources": [
            "fDanxinClaim",
            "fDanxinJudgment"
          ]
        }
      ],
      "takeaway": "两个县都查地形和权利关系。南部案要求佃户各管旧业，新竹案同时处理荒埔原权与后来开垦的投入，留下不同的裁处。",
      "limits": "两个地方同年结案，但一件涉及同一地主下的相邻佃户，另一件涉及旧权与开垦投入。无法据此认定两案适用同一条文或折价已交付。"
    },
    {
      "id": "read-canal-route-workers-and-change",
      "eras": [
        "five-dynasties",
        "qing",
        "late-qing"
      ],
      "title": "改运道以后，谁还靠河吃饭",
      "question": "开河、行船、维护和转运换人负责时，哪些技能与生计被改变？",
      "stages": [
        {
          "period": "955—958年 · 后周开封",
          "title": "按农闲分段施工，仓场与住地并划",
          "text": "柴荣下令扩城利用农闲，又修通通往淮南的水路。材料可查官府怎样排工时，以及民居怎样进入划界后的城市空间。",
          "href": "#story/later-zhou-kaifeng-waterways",
          "sources": [
            "cZhouCapital",
            "cZhouCanalStudy"
          ]
        },
        {
          "period": "清代 · 京杭运河",
          "title": "水手、纤夫、脚夫和浅夫分别吃哪一段饭",
          "text": "随船从业者依赖漕运与附载货物，纤夫拉船，脚夫装卸，浅夫维持浅段通行。河道改线或停运，变化先落在各自靠的这一段。",
          "href": "#environment/environment-qing-yellow-canal-grain",
          "sources": [
            "fCanalWorkers"
          ]
        },
        {
          "period": "19世纪 · 海运渐常",
          "title": "朝廷漕粮逐步改走海路",
          "text": "河道受阻后，清廷逐渐以海运承担常例。漕粮路改变并不能推出原运工全体失业，个别码头、船帮及工人的改业需要不同账目证明。",
          "href": "#environment/environment-qing-yellow-canal-grain",
          "sources": [
            "eQingCanalRecord",
            "fCanalWorkers"
          ]
        }
      ],
      "takeaway": "比较运输技术时，把工程施工、船上营运、装卸和经常维护分成几项，才能找到受影响的人。",
      "limits": "已见岗位分工，个人怎样学艺、转岗、换港和收入怎么变仍待实名材料。"
    },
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
