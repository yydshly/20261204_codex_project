window.HISTORY_GUIDED.push({
  sources: {
    gaLngTurfan: ["中国社会科学院｜吐鲁番粟特文契约及相关释读","https://www.cass.cn/xueshuchengguo/wenzhexuebulishixuebu/201408/t20140813_1289263.shtml"],
    gaLngGlossary: ["香港中文大学中国文化研究所学报｜据口岸早期英语读本研究广州商贸交流","https://www.cuhk.edu.hk/ics/journal/articles/v80p031.pdf#page=4"],
  },
  cards: [
    {
      id: "guided-cross-language",
      eras: ["sui-tang","yuan","late-qing"],
      gapId: "gap-cross-language-networks",
      topic: "翻译如何发生",
      layout: "flow",
      title: "跨语言交流怎样进入普通人的生活",
      period: "吐鲁番书契、居庸关刻石与广州商贸读本",
      lead: "从写契约、刻多种文字，到商人用小册子认外语，追翻译发生的场合。",
      summary: "一张契约要有人能写，一面刻石需要识读和刻工，谈买卖还要学交易用语。",
      steps: [
        {
          label: "写契",
          title: "吐鲁番契约写下跨语言交易",
          brief: "639年高昌的粟特文契约保存了中亚货币与被买卖者的记录。",
          role: "书手、交易人、见证者与被买卖的女子",
          evidenceLabel: "看粟特文契约的释读",
          detail: "契约本身用粟特文，记人名、交易与见证，可以同当地汉文文书并读。它能说明文书如何成立，更难知道签立时每个人讲了何种口语、被买卖者怎样表达自己。",
          sources: ["gaLngTurfan"]
        },
        {
          label: "刻石",
          title: "居庸关六体刻文需要多种写样",
          brief: "过街塔台座的券洞容纳多种文字与雕刻。",
          role: "识字校译者、书写者、刻工和关道路人",
          evidenceLabel: "看六体石刻与道路",
          detail: "1345年纪年石刻保留了随经文刻写的不同文字。石面告诉我们题刻的内容、布局和可见性，读者是否懂其中一种或多种文字还难判断。",
          sources: ["pmArchScripts","pmArchRoad"]
        },
        {
          label: "开口谈价",
          title: "广州商贸读本给口语作注",
          brief: "早期商贸英语小册子用汉字记录读音，帮助对照买卖用语。",
          role: "沿海商人、书坊与学习外语的人",
          evidenceLabel: "看广州商贸英语刊本",
          detail: "一些十九世纪广州及香港刊本按贸易交往需求列词并注音，把外语发音变成可再用的文字材料。真实对话是否照页念、妇女和小贩如何学，仍需家书、日记或对话记录。",
          sources: ["gaLngGlossary"]
        },
      ],
      limits: "契约所用文字、译本和使用者母语是三类问题。先辨受众和实际场合，再跨材料比较。",
      links: [
        { label: "查吐鲁番牒稿里的借贷争讼", href: "#culture/culture-turpan-merchant-case" },
        { label: "读居庸关六体石刻", href: "#perspective/perspective-yuan-juyongguan-six-scripts" },
      ]
    }
  ]
});
