window.HISTORY_GUIDED.push({
  sources: {
    gaBodTeeth: ["《Science Advances》｜许家窑幼年个体牙齿生长研究","https://pmc.ncbi.nlm.nih.gov/articles/PMC6357757/"],
    gaBodDiet: ["《PNAS》｜田园洞人的碳、氮、硫同位素分析","https://pmc.ncbi.nlm.nih.gov/articles/PMC2706269/"],
    gaBodChildren: ["《人类学学报》｜河南双槐树遗址儿童骨骼古病理研究","https://www.anthropol.ac.cn/EN/10.16359/j.1000-3193/AAS.2023.0026"],
    gaBodTrauma: ["Trinkaus｜伊拉克沙尼达尔尼安德特人创伤与愈合的比较研究","https://onlinelibrary.wiley.com/doi/10.1002/ajpa.1330570108/abstract"],
  },
  cards: [
    {
      id: "guided-early-bodies",
      eras: ["paleolithic","neolithic"],
      gapId: "gap-early-bodies-and-life-timescales",
      topic: "身体留下的时间",
      layout: "flow",
      title: "早期人群怎样长大、劳作与衰老",
      period: "许家窑、田园洞与新石器时代遗址",
      lead: "一颗牙、一段骨骼和一处创伤各能追到多长的经历？",
      summary: "从牙齿读生长，从人骨成分看长期取食，再把损伤与愈合放回年龄和环境。",
      steps: [
        {
          label: "看成长",
          title: "牙齿里保存了生长节律",
          brief: "许家窑一名幼年个体的牙齿保存了生长线。",
          role: "幼年个体、研究牙齿的考古人员",
          evidenceLabel: "看许家窑原始研究",
          detail: "研究者使用同步辐射成像辨认牙齿内部的生长线，并据此估计该个体的死亡年龄约六岁半。只有一个个体，不能推出当时儿童的平均寿命或生长速度。",
          sources: ["gaBodTeeth"]
        },
        {
          label: "看吃什么",
          title: "田园洞人骨保留较长期的饮食线索",
          brief: "碳、氮、硫同位素支持这一名个体的蛋白质部分来自淡水食物。",
          role: "田园洞个体与本地动物样本",
          evidenceLabel: "看人骨与对照样品",
          detail: "研究比较田园洞人骨及当地动物资料，认为淡水鱼可能是重要蛋白来源。同位素反映一定时期并受对照基线影响，无法报出某一顿饭或全群体食谱。",
          sources: ["gaBodDiet"]
        },
        {
          label: "看损伤",
          title: "读儿童骨骼，也把年龄和样本分开",
          brief: "双槐树部分儿童遗骨留下牙釉质异常、龋病与创伤等可观察指标。",
          role: "两个区域出土的儿童样本",
          evidenceLabel: "看双槐树样本研究",
          detail: "痕迹可能与疾病、营养压力或受伤相关，具体成因须结合多个指标。关节变化和创伤愈合可用来提问成年活动和照护，单个痕迹通常无法确定职业或谁照顾了伤者。",
          sources: ["gaBodChildren","gaBodTrauma"]
        },
      ],
      limits: "埋葬与发掘都会改变谁进入样本。衰老和群体照护尤其缺少同一聚落按年龄分组的连续材料。",
      links: [
        { label: "看更新世适应与田园洞材料", href: "#chapter/pleistocene-adaptations" },
        { label: "从器物、残留到人骨读饮食", href: "#reading/read-food-from-sherds-to-bones" },
      ]
    }
  ]
});
