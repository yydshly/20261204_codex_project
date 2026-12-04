window.HISTORY_GUIDED.push({
  sources: {
    gaMedSilk: ["北京中医药大学博物馆｜马王堆汉墓帛书医籍","https://bowuguan.bucm.edu.cn/kpzl/ysmt/32862.htm"],
    gaMedSong: ["《古今事文类聚》新集卷三十六｜太医局、熟药所和地方药局","https://zh.wikisource.org/zh-hans/古今事文類聚_(四庫全書本)/新集卷36"],
    gaMedReport: ["《1911年奉天国际鼠疫会议报告》原件书目及影像入口","https://ndlsearch.ndl.go.jp/books/R100000002-I000006470602"],
    gaMedFrus: ["1911年清外务部奉天会议纪要同期英译","https://history.state.gov/historicaldocuments/frus1911/d50"],
  },
  cards: [
    {
      id: "guided-medicine-disease",
      eras: ["qin-han","song-liao-jin","late-qing","modern"],
      gapId: "gap-medicine-disease-and-population",
      topic: "疾病与诊疗",
      layout: "flow",
      title: "疾病怎么流行，居民如何获得诊疗",
      period: "从汉代医书到乡村医疗记录",
      lead: "先问留下的是医方、病例、病亡还是就诊，再比较谁能得到服务。",
      summary: "药方、药局、防疫报告和门诊簿，分别告诉我们居民看病的哪一步。",
      steps: [
        {
          label: "读医书",
          title: "汉墓医方保存了当时的分类和知识",
          brief: "马王堆帛书《五十二病方》把不同病症和相应医方写在一起。",
          role: "医书抄写者、墓葬与后世研究者",
          evidenceLabel: "看马王堆简帛医书的著录",
          detail: "这类材料能说明当时有人怎样辨认病症、整理医方。藏在西汉贵族墓中的医书很难反映普通家庭遇到哪些病、能否请医。古病名与现代诊断也要分别核对。",
          sources: ["gaMedSilk"]
        },
        {
          label: "看哪里买药",
          title: "宋代官药局把制药和售药组织起来",
          brief: "宋代史料留下京师设熟药所、扩设药局的记载。",
          role: "制药人员、药局经办人与购药家庭",
          evidenceLabel: "看宋代药局所见的职掌",
          detail: "类书汇录熟药所和和剂、惠民等机构的沿革及设置。要看患者是否方便购得药品，还要核药价、库存、地点及实际发售记录。",
          sources: ["gaMedSong"]
        },
        {
          label: "查病例与病亡",
          title: "清末防疫报告可以跨地核对",
          brief: "1911年奉天会议记录了防疫调查和各方讨论。",
          role: "地方居民、报告疫情者与防疫人员",
          evidenceLabel: "看奉天会议报告与同期照会",
          detail: "会议报告和照会覆盖多个行政区，各地统计方法可能不同。确诊、病亡、未被登记的居民需要区分，比例应配同地点、同日期范围的人口。",
          sources: ["gaMedReport","gaMedFrus"]
        },
        {
          label: "看家门口",
          title: "地方档案记了村医和合作医疗的办法",
          brief: "湖南等地留下村医培训和合作医疗的记载。",
          role: "村医、患者家属、基层卫生站",
          evidenceLabel: "看湖南的档案材料",
          detail: "档案能看到村医怎样参加基层服务。要判断居民实际看成病没有，还需看门诊登记、转诊、费用与服务点距离。",
          sources: ["xlHunanHealth","xlVillageWomenHealth"]
        },
      ],
      limits: "这些材料跨越多个时代和地区，适合学会读医疗证据。比较真实发病率与就诊率，需要同地、同口径的连续记录。",
      links: [
        { label: "看明代医案里的求医过程", href: "#chapter/tan-yunxian-medical-cases" },
        { label: "看乡村医疗如何组织", href: "#chapter/expansion-modern-rural-health-networks" },
      ]
    }
  ]
});
