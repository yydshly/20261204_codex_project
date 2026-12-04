window.HISTORY_GUIDED.push({
  sources: {
    lqWujiangDiary: ["范金民《晚清江南地主完纳赋税钱粮实态》｜录柳兆薰日记与吴江县志", "https://www.aisixiang.com/data/175360.html"],
    lqDiaryCatalog: ["南京大学历史学院｜苏州博物馆所藏《柳兆薰日记》稿本著录", "https://history.nju.edu.cn/82/c9/c31481a557769/page.htm"],
    lqWuxiReceipt: ["扬州中国大运河博物馆藏｜1847年无锡曹增礼漕米版串图版", "https://www.jcrb.com/fy/202608/t20260824_997548.html"],
    lqJinkuiReceipt: ["无锡博物院藏｜1861年金匮米文然下忙钱粮执照及释文", "https://www.wxmuseum.cn/News/Details/5dfbebc8-030e-4dc5-bb8b-9aaea4f8a487"],
    lqRemission: ["《吴江县续志》蠲免条｜历年钱粮减免", "https://www.shidianguji.com/book/NLG312001066128/chapter/1l815ymcy97hq"],
    lqJiangsuReturn: ["1904年《申报》刊江苏钱粮漕米奏报｜本色、折色和随收费用", "https://zh.wikisource.org/zh-hans/申报/1904/11/19"]
  },
  cards: [
    {
      id: "guided-late-qing-grain-receipts",
      era: "late-qing",
      gapId: "gap-late-qing-grain-bills",
      topic: "晚清田粮与串票",
      follows: "guided-qing-land-poll-tax",
      layout: "flow",
      title: "晚清一户人怎样交田粮",
      period: "晚清 · 从吴江田单到完税凭据",
      lead: "跟着吴江柳家的账，看看应缴多少、交米还是钱、怎样证明交过。",
      summary: "清朝的地丁和漕粮接着征。晚清吴江战事过后，县里重查田册、恢复征收。柳兆薰的日记留下了从核田单到对串票的经过。",
      notice: "柳家是有大量田产的业户。它的日记能说明一户怎样办粮，附近县的存票可以对照票式和计量单位。",
      steps: [
        {
          label: "查应缴额",
          title: "账上的田归哪一户",
          brief: "先把田单和粮户名下的地对上，再看县里当年的应征数、折价和减免。",
          role: "田主、经管田账的人和粮局书吏",
          evidenceLabel: "看柳家如何重核田单",
          detail: "1865年，柳兆薰整理田单到吴江县城核换。第一次交649张，先领回225张新单。发现亲属分得的土地误列到自己名下，又请粮局更正。同年县告示写明，折纳漕粮每石收制钱4500文，还列了减额和灾免。",
          sources: ["lqWujiangDiary", "lqDiaryCatalog"]
        },
        {
          label: "按办法交粮银",
          title: "本色交米，折色交银钱",
          brief: "粮户按当年办法到指定处交纳。吴江战后设乡镇分局，一户也会到几个局分次完纳。",
          role: "完粮的业户和地方粮局",
          evidenceLabel: "看同一户怎样从交米改成交钱",
          detail: "咸丰九年，柳家一批实交毛米340石，账上销正米179石。《吴江县续志》记，1866年官府定由业户亲自完纳、当场发串。到1869年，吴江新漕全额折收，柳家在芦墟、北舍分局多次交钱。",
          sources: ["lqWujiangDiary"]
        },
        {
          label: "对账领串票",
          title: "凭票查哪一笔已经交过",
          brief: "照户名、税目和实收数核账。分次交的要逐笔对，串票可作这一笔的完纳凭据。",
          role: "经手缴纳的业户和发串、销账的经收人",
          evidenceLabel: "看柳家核串与附近县的实物",
          detail: "1866年农历三月，柳家到局查对户名和差错，再点验截齐的串票后结账。1847年无锡曹增礼的漕米版串有馆藏图版。另有1861年太平天国政权在金匮发给米文然的下忙执照，票上记明减免、实收银数和投柜手续。",
          sources: ["lqWujiangDiary", "lqWuxiReceipt", "lqJinkuiReceipt"]
        }
      ],
      comparisons: [
        {
          title: "改了征法，实际负担怎样看",
          items: [
            {
              label: "减免 · 看哪一笔核到了本户",
              brief: "战后减额和灾年减免有各自的范围，要用地册、当年告示和收据对读。",
              detail: "同治四年吴江告示把旧额恩减和灾免分别开列。县志也分年记蠲免、缓征。要追查一家的减免，需要查该户的田是否在核准范围内，以及当年实收时减了哪一笔。",
              evidenceLabel: "看吴江减额与灾免的记录",
              sources: ["lqWujiangDiary", "lqRemission"]
            },
            {
              label: "折色 · 折价和费用也会变",
              brief: "交多少钱，要一起看当年的米粮折价、银钱换算和另收费用。",
              detail: "1876年柳兆薰记完粮当天银元折制钱价下跌，一次支出因此多了1630文。1904年公刊的江苏奏报又把交本色米、交折色钱和公费、脚费分别列出。这些记录让人能查到一笔税之外还有哪些支付。",
              evidenceLabel: "看一次汇价变化与江苏公刊奏报",
              sources: ["lqWujiangDiary", "lqJiangsuReturn"]
            }
          ]
        }
      ],
      limits: "县告示和田粮册可以查应缴数，日记和串票可以追实际缴纳。柳家的几笔账是吴江县大业户的个案。同一地的小户或佃户是否同样负担，还需找对应的实征、完税和租佃材料。",
      links: [
        {label: "读江南战事的历史背景", href: "#story/late-taiping"},
        {label: "黄河改道怎样影响漕运", href: "#environment/environment-tongwaxiang-yellow-river"},
        {label: "跨时期对读粮路和供给", href: "#reading/read-grain-routes-and-supply"}
      ]
    }
  ]
});
