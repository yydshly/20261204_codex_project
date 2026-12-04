window.HISTORY_GUIDED.push({
  sources: {
  },
  cards: [
    {
      id: "guided-modern-distribution",
      eras: ["republic","modern"],
      gapId: "gap-distribution-and-policy-outcomes",
      topic: "政策的家庭账",
      layout: "flow",
      title: "近现代政策的收益与代价落到谁身上",
      period: "民国兰溪地粮、义务教育和进城务工",
      lead: "先查政策写给谁，再查谁实缴、实领或实际用上。",
      summary: "同样说减负或扩大服务，需要把规则、缴费凭据和住户处境一起看。",
      steps: [
        {
          label: "找纳税人",
          title: "兰溪税册中的人和实际交款人要对照",
          brief: "过户通知让税册能换名，田租和田赋却记录在不同账上。",
          role: "地权人、佃户、负责更新册籍的经办者",
          evidenceLabel: "看兰溪地号和过户票式",
          detail: "兰溪1935年的清查材料保存三联过户票式。把地主、承租户和向官府缴纳的人分别列出，还要用当期收据、契约说明实际负担和改变。",
          sources: ["rltTransferRules","rltLanxi"]
        },
        {
          label: "看谁用上",
          title: "免学杂费后，随迁子女能否就近入学还需另查",
          brief: "城乡政策扩展后，入学、通勤和照护成本各有变化。",
          role: "本地家庭、随迁儿童、学校和地方教育部门",
          evidenceLabel: "看义务教育免学杂费文件与随迁子女材料",
          detail: "免学杂费文件说明资格与项目，随迁子女能否就近进学校还要查招生、学位与当地办学条件。把免掉的费用和家庭仍需承担的支出分开。",
          sources: ["xlSchoolFees","xlSchoolMobility"]
        },
        {
          label: "拆开看均值",
          title: "按地区、行业和居住分组",
          brief: "农民工监测调查列流向、行业、收入与部分居住指标。",
          role: "本地农民工、外出务工者、跨省或省内流动家庭",
          evidenceLabel: "看统计局调查的分组与口径",
          detail: "2024年调查可按统计口径比较就业行业与居民居住情况。收入均值不能直接扣出房租、通勤与照护支出，判断单项政策影响还需同地前后可比的样本。",
          sources: ["vmdMobility"]
        },
      ],
      limits: "政策适用、实际使用和生活结果各要一种记录。若同期开工、迁居或物价变化，也要纳入比较。",
      links: [
        { label: "追民国同一块田怎样纳粮", href: "#reading/guided-republic-land-rent-tax" },
        { label: "看义务教育扩大与地方差异", href: "#chapter/expansion-modern-compulsory-education" },
        { label: "看北川重建中不同住户处境", href: "#perspective/perspective-modern-beichuan-rebuilding" },
      ]
    }
  ]
});
