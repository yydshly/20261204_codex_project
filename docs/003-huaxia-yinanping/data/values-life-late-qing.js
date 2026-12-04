window.HISTORY_VALUE.push({
  sources: {
    vlqLijin: ["《清史稿·雷以諴传》｜江北厘捐与商旅交费","https://zh.wikisource.org/wiki/清史稿/卷422"],
    vlqShanghai: ["《上海通志》｜土布、棉纱与进口洋纱（PDF第225页）","https://www.shanghai.gov.cn/shanghai/newshanghai/上海通志.pdf#page=225"],
    vlqCotton: ["杨敬敏｜据海关数据与地方视察记研究棉纱贸易","https://yangtze.silkroadinfo.org.cn/2021/2/20210225132816168中国近代棉纱海外贸易网络和结构的时空演进.pdf#page=3"],
  },
  lives: [
    {
      id: "late-qing",
      summary: "同一时期，内地农户拿着田单交粮，通商口岸的商人和工人则在应付新货源、运输和生意规则。",
      ordered: true,
      sections: [
        { label: "乡里先核田单", text: "晚清吴江柳兆薰日记能对照田单、缴纳和取串票几个环节。现金、缴米和随收费用按地方项目变化。柳家是有较多田产的业户，佃户承担多少仍要对照租契。", sources: ["lqWujiangDiary","lqJiangsuReturn"] },
        { label: "过关卡另算货税", text: "《清史稿》记太平天国战争期间，雷以諴在江北为筹军饷向行商和坐商征厘捐。商货经过哪道局卡、按何价计算，会改变运销成本。同一税名下，地方税率和加征口径可能不同。", sources: ["vlqLijin"] },
        { label: "买纱，也还在家织布", text: "上海输入的机制洋纱与洋布是两种货物。洋布和土布竞争，买到商品纱的人家也可继续用手工织机。南通后来有大生纱厂，机器纺纱与乡间织布共存，家庭副业的收入变化仍要查地方工价。", sources: ["vlqShanghai","vlqCotton","xlDasheng"] },
        { label: "上学、寄信与坐火车", text: "1907年的女学章程留下学堂允许怎样招生和安排课程的材料；此前海关邮政已试发大龙邮票，1909年京张铁路通车。入学、寄信和乘车各有地点、费用和手续，地方能否用上要看校册、邮路与车站。", sources: ["lateQingNewPolicies","lateRail","clDragonStamp","clGirlsSchool"] },
      ],
      links: [
        { label: "看吴江一户怎样缴粮", href: "#reading/guided-late-qing-grain-receipts" },
        { label: "看晚清如何开港", href: "#chapter/research-late-qing-treaty-ports" },
        { label: "看京张铁路工程", href: "#story/late-jingzhang" },
      ],
    },
  ],
});
