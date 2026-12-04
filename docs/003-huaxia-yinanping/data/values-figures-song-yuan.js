window.HISTORY_VALUE.push({
  sources: {
    vfsyWang: ["《宋史》卷三二七《王安石传》","https://zh.wikisource.org/wiki/宋史/卷327#王安石"],
    vfsySu: ["苏轼《前赤壁赋》原文","https://zh.wikisource.org/wiki/前赤壁賦"],
    vfsyShen: ["《梦溪笔谈》卷十八《技艺》","https://www.shidianguji.com/zh/book/SK1847/chapter/1l9npe9mw69z4"],
    vfsyHuang: ["陶宗仪《南村辍耕录》卷二十四｜黄道婆与松江棉织","https://zh.wikisource.org/wiki/輟耕錄/卷24"],
  },
  figures: [
    {
      id: "wang-anshi",
      era: "song-liao-jin",
      name: "王安石",
      period: "北宋神宗熙宁年间",
      role: "主持整顿财政与差役",
      summary: "他与宋神宗希望增加财政能力并改变旧役，在各地推行新法。乡里怎样清册、借款和交免役钱，决定新法的实际负担。",
      sections: [
        { label: "做了什么", text: "新法含青苗、免役等。青苗用公家储备或钱本在青黄不接时放贷，免役法把一些职役改为官府雇人，以收取役钱筹款。", sources: ["vfsyWang","midWang"] },
        { label: "普通人的变化", text: "原先出役者可能改出钱。此前不直接服某些役的部分住户也可能交助役钱。能否按时领到贷款、是否被催借，各地执行可有差别。", sources: ["vfsyWang","midWang"] },
        { label: "留下什么", text: "围绕新法的奏议保留减役、筹财政与地方执行的多种判断。后世讨论这些变动时，可以看到制度设计和州县考课之间为何会产生摩擦。", sources: ["vfsyWang","midWang"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《宋史》传记保留主要制度及官员争论。地方役钱簿和家庭凭据才适合比较谁实际多缴、少缴。", sources: ["vfsyWang","midWang"] },
      ],
      links: [
        { label: "读王安石新法怎样走到县里", href: "#story/wang-anshi-reforms" },
        { label: "看免役法改动哪些负担", href: "#reading/guided-five-song-tax-service" },
      ]
    },
    {
      id: "su-shi",
      era: "song-liao-jin",
      name: "苏轼",
      period: "1037—1101年",
      role: "地方施政、贬居和写作",
      summary: "苏轼在地方任官和遭贬期间留下奏议、诗文与生活记录，能从官署和一个家庭两处进入宋代。",
      sections: [
        { label: "做了什么", text: "他曾任杭州等地官职，乌台诗案后被贬黄州。任官时处理地方事务，黄州生活受贬谪安排限制，仍与亲友交游和写作。", sources: ["midSuShi"] },
        { label: "普通人的变化", text: "黄州作品把舟行、月夜和交游写进个人处境。不同身份的人能否乘船、耕作或在当地找到住处，需要由地方材料补足。", sources: ["midSuShi","vfsySu"] },
        { label: "留下什么", text: "《前赤壁赋》借古战场记忆写当时游历，后世传写使黄州经验不断被阅读。所游地点和三国战场的地理要分开考证。", sources: ["vfsySu","midSuShi"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《宋史》交代仕宦与贬谪，《前赤壁赋》保留当事人选择怎样写月夜和旧事。文学场景须结合地望资料来读。", sources: ["midSuShi","vfsySu"] },
      ],
      links: [
        { label: "看贬居黄州时期的写作", href: "#story/su-shi-huangzhou-writing" },
      ]
    },
    {
      id: "shen-kuo",
      era: "song-liao-jin",
      name: "沈括",
      period: "北宋十一世纪",
      role: "把官场经验和手艺观察记入笔记",
      summary: "他曾参与政务、边事与观测，又把自己所见及问来的技术写成笔记，后世得以追查毕昇等人的操作。",
      sections: [
        { label: "做了什么", text: "《梦溪笔谈》保存测量、天文、器物和技术记录，也有作者任官时的见闻。记录往往从特定一次观察或一个操作问题出发。", sources: ["vfsyShen"] },
        { label: "普通人的变化", text: "他记毕昇制泥字、排字、拆版等环节，使未在官史具名的技艺者进入文献。按字检取和备字耗费多少工、工场能印多少册，需另找作坊记录。", sources: ["vfsyShen","midBiSheng"] },
        { label: "留下什么", text: "笔记保存他对器物和技术的解释，也保留意见和疑问。把操作记述放到实际印本、版本与工艺材料旁，可以检验哪一环能复原。", sources: ["vfsyShen","midBiSheng"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《梦溪笔谈》的活字条能看到工序与个别相关人员，书中说法本身不能确定各地当时采用了多少活字。", sources: ["vfsyShen","midBiSheng"] },
      ],
      links: [
        { label: "看毕昇怎样用泥字排版", href: "#story/bi-sheng-movable-type" },
      ]
    },
    {
      id: "huang-daopo",
      era: "yuan",
      name: "黄道婆",
      period: "元初松江与崖州",
      role: "传播并改良棉纺织技艺",
      summary: "传世笔记记她从崖州到松江，把加工棉纤维、织布和配色等做法教给当地人。",
      sections: [
        { label: "做了什么", text: "陶宗仪记她教捍、弹、纺、织的工具和办法，以及错纱配色、综线挈花。记录中的多个工序使织造改进看得到具体环节。", sources: ["vfsyHuang"] },
        { label: "普通人的变化", text: "乡里可把棉纤维加工、纺线和织被褥等工序连起来，家庭劳动和市场交换因而更紧密。每家织多少、售价和男女分工仍缺同地点账目。", sources: ["vfsyHuang"] },
        { label: "留下什么", text: "地方纪念和后世纺织史沿用她的名号，也帮助注意技术跨地传播需要学习者和原有工匠。她在崖州跟谁学和工具从何处演化，材料有限。", sources: ["vfsyHuang"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《南村辍耕录》是晚元对早期传播的追述。关于其出生年代、旅行细节和工具归属，后来的写法需与原文分开。", sources: ["vfsyHuang"] },
      ],
      links: [
        { label: "看元代普通人和市场", href: "#era/yuan" },
        { label: "看另一种元代手工业如何进港", href: "#chapter/expansion-yuan-quanzhou-kilns-harbor" },
      ]
    },
  ],
});
