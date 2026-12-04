window.HISTORY_GUIDED.push({
  sources: {
    ghShanghaiHouseholdLedgers: ["上海市政府社会局《上海市工人生活程度》原刊扫描，第3—5、15—19、80—81页", "https://upload.wikimedia.org/wikipedia/commons/9/9d/SSID-12478947_%E4%B8%8A%E6%B5%B7%E5%B8%82%E5%B7%A5%E4%BA%BA%E7%94%9F%E6%B4%BB%E7%A8%8B%E5%BA%A6_%E6%BC%A2%E8%8B%B1%E5%B0%8D%E7%85%A7.pdf#page=1"],
    ghShanghaiWagesStudy: ["上海社会科学院经济研究所｜张忠民关于近代上海工资与生活的研究", "https://ie.sass.org.cn/0011/0630/c2046a70102/page.psp"]
  },
  cards: [
    {
      id: "guided-household",
      gapId: "gap-household-care-gender-and-life-course",
      era: "republic",
      topic: "家庭生活",
      title: "上海工人家庭的一年账",
      period: "1929年4月—1930年3月",
      lead: "从一年的收支账看工人家庭怎样凑齐生活费。",
      summary: "上海市社会局的305户调查记下了食品开支、家庭成员的工资，以及借贷怎样填补日常用度。",
      steps: [
        {
          label: "调查怎样做",
          title: "305户怎样进入调查",
          brief: "最初接洽500户，正式统计保留了记满一整年的305户。",
          detail: "社会局在上海五个区域选户，事先考虑职业、家庭人数和工资。调查员上门记下每日收支。前三个月的试记账未纳入正式统计，此后也有家庭因回乡等原因中止记录。最后有305户记满12个月。",
          sources: ["ghShanghaiHouseholdLedgers", "ghShanghaiWagesStudy"]
        },
        {
          label: "家庭花在哪里",
          title: "食物超过生活费的一半",
          brief: "这批家庭全年户均食品开支241.54元，是账上最大的一项。",
          share: { label: "食品", rest: "其他开支", percent: 53.2 },
          detail: "样本每户全年平均正式收入416.51元，生活支出454.38元，两项相差37.87元。食物开支占最大一项，其余分作房租、衣着、燃料和杂项。各项金额沿用当年的币值，借款另有记录。",
          sources: ["ghShanghaiHouseholdLedgers"]
        },
        {
          label: "一家怎样维持生计",
          title: "工资之外还有进账",
          brief: "报告记下妻子的工资，也另列包饭、分租房间和借款。",
          detail: "妻子的工资占样本家庭正式收入的12.6％。账簿还记录了收伙食费供人吃饭、将租房的一部分转租等进账。有的家庭用借款或典当周转，这些款项和还款单独归类。谁做饭、谁带孩子，仍要靠其他材料追查。",
          sources: ["ghShanghaiHouseholdLedgers"]
        }
      ],
      limits: "调查以工厂工人家庭为主，均数来自能记满全年的样本。账簿没有记录家务用时，也难追查借款多年后的偿还情况。",
      links: [
        { label: "从棉纺厂看城市劳动", href: "#chapter/expansion-republic-cotton-workers" },
        { label: "家庭规模缩小与人口老龄化", href: "#chapter/expansion-modern-households-and-ageing" }
      ]
    }
  ]
});
