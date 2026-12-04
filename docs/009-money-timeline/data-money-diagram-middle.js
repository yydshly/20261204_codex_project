window.MONEY_DIAGRAM_MIDDLE = {
  "era-3": {
    title: "市集用现钱，跨城可以用一张纸",
    lead: "铜钱、铁钱、贵金属与纸券并用。拿到一张纸，先看它能否直接付款、哪一家认账。",
    lanes: [
      {
        id: "market-metal",
        title: "在市集收钱",
        tokens: [
          { label: "铜钱", kind: "copper", shape: "song-cash" },
          { label: "四川铁钱", kind: "iron", shape: "sichuan-iron" },
          { label: "交子与会子", kind: "paper", shape: "song-notes", exhibit: "song-huizi" }
        ],
        use: "四川用铁钱，临安并用铜钱和会子。",
        cause: "铁钱难搬，有些私交子铺又兑不出现钱。",
        change: "成都设交子务，发行能兑换铁钱的官交子。",
        result: "进货可以少带铁钱，需要现钱时凭券去兑。",
        comparison: {
          china: "1024 年成都开始发行官交子。1160—1161 年，临安城内外可把官会子与铜钱一同使用。",
          world: "12 世纪中期以后，中国铜钱大量流入日本。到 13 世纪，日本一些地区已有铜钱纳税的记录。"
        },
        refs: ["jiaozi", "song-huizi", "jin-jiaochao", ["https://www.imes.boj.or.jp/cm/english/history/content/", "日本央行货币博物馆 · 渡来钱与纳税"]]
      },
      {
        id: "precious-metal",
        title: "付一笔大款",
        tokens: [
          { label: "银便士", kind: "silver", shape: "silver-penny" },
          { label: "税银铤", kind: "silver", shape: "waisted-silver" },
          { label: "弗罗林金币", kind: "gold", shape: "florin", exhibit: "florin" }
        ],
        use: "银币用来付小款，银铤汇集大额税银。",
        cause: "大笔货款要搬运和清点许多枚小银币。",
        change: "1252 年佛罗伦萨铸出金弗罗林，方便付大款。",
        result: "付大账能少带钱币，日常买卖仍需小面额。",
        comparison: {
          china: "南宋一件出门税银铤重二十五两，记录的是税款折银上解。商户最初交的可以是铜钱。",
          world: "14 世纪佛罗伦萨的弗罗林用于大额收付。德意志联邦银行藏品说明以一枚约合普通工匠一个月工资来描述其购买力。"
        },
        refs: ["florin", ["https://www.chinatax.gov.cn/chinatax/c103142/c5251272/content.html", "国家税务总局 · 南宋出门税银铤"], ["https://www.bundesbank.de/en/bundesbank/numismatics/selected-objects/sign-of-the-lily-616530", "德意志联邦银行 · 弗罗林与工匠工资"], ["https://www.royalmintmuseum.org.uk/journal/curators-corner/halfpenny-and-farthing/", "英国皇家铸币博物馆 · 小额银币"]]
      },
      {
        id: "paper-and-bill",
        title: "让一张纸跨城",
        tokens: [
          { label: "元代中统钞", kind: "paper", shape: "yuan-note" },
          { label: "大明宝钞", kind: "paper", shape: "ming-note", exhibit: "ming-note" },
          { label: "商人汇票", kind: "paper", shape: "merchant-bill", exhibit: "bruges-bill" }
        ],
        use: "面额纸钞可付货款，汇票写明一笔异地付款。",
        cause: "跨城搬钱费力，异地商家还要确认收什么。",
        change: "元朝推行跨地区纸钞，欧洲商号凭汇票承兑。",
        result: "认可的纸钞可以买货，汇票到期由指定商号付款。",
        comparison: {
          china: "1260 年中统钞用于跨地区收付和纳税。1375 年印造的大明宝钞上，一贯券画有十串钱，后来实际买到的东西少于票面所示。",
          world: "1294 年大不里士奉命用纸钞，市集交易一度停顿。1399 年布鲁日签发的另一类纸券是商人汇票，次年在巴塞罗那按约划账。"
        },
        refs: ["zhongtong-note", "ming-note", "ilkhanate-paper-money", "bruges-bill"]
      }
    ]
  },
  "era-4": {
    title: "小额数铜钱，大额换银或划账",
    lead: "白银穿过海洋，也走进税收。市场零钱、跨海货款与银行账簿，各有自己的用钱办法。",
    lanes: [
      {
        id: "cash-and-change",
        title: "大额与找零分开",
        tokens: [
          { label: "清代制钱", kind: "brass", shape: "qing-cash" },
          { label: "白银按两称", kind: "silver", shape: "sycee", exhibit: "qing-silver-cash" },
          { label: "江户小判金币", kind: "gold", shape: "koban", exhibit: "edo-koban" }
        ],
        use: "清前期大额常按银两算，零买零卖用铜钱。",
        cause: "手上拿银、小店收铜，每次小买卖都要折算。",
        change: "上海一些店铺兼营银钱兑换，钱庄逐渐发展。",
        result: "去市场前可先换零钱，交银税仍要备银。",
        comparison: {
          china: "1581 年后，明代许多赋役折银。清前期大额用银与小额用铜并行，乾隆年间上海已有店铺兼做银钱兑换。",
          world: "18 世纪江户幕府公定一两金折六十匁银或四千文铜钱。柜台实际换多少，还要看当地行情。"
        },
        refs: ["single-whip", "qing-silver-cash", "shanghai-qianzhuang", ["https://www.imes.boj.or.jp/cm/english/FAQs/FAQcurrency/", "日本央行货币博物馆 · 江户金、银、铜比价"]]
      },
      {
        id: "ocean-silver",
        title: "跨洋买货",
        tokens: [
          { label: "墨西哥八里亚尔", kind: "silver", shape: "eight-reales", exhibit: "manila-silver" },
          { label: "称量银锭", kind: "silver", shape: "merchant-silver" }
        ],
        use: "马尼拉商人用美洲白银买中国丝绸与瓷器。",
        cause: "银币送到另一地，收款人要确认重量和成色。",
        change: "在中国，一些洋银盖验银戳，也可熔铸成锭。",
        result: "洋银能用于远途买货，到了本地还要按当地办法验收。",
        comparison: {
          china: "16 世纪下半叶起，日本和美洲白银流入中国沿海。明代一些地方收零碎税银后，会汇铸成锭交送国库。",
          world: "墨西哥至马尼拉的大帆船航线提供跨太平洋结算通道。图示银币铸于 1739 年，用来辨认八里亚尔的币式。"
        },
        refs: ["silver-inflow", "manila-silver", "#silver-by-count", ["https://www.chnmuseum.cn/zp/zpml/201812/t20181218_26214.shtml", "中国国家博物馆 · 明代金花银锭"], ["https://www.britishmuseum.org/sites/default/files/2021-05/Money_Gallery_LPG_2020_Room_68.pdf#page=73", "大英博物馆 · 外来银币的验收与熔铸"]]
      },
      {
        id: "bank-ledger-and-notes",
        title: "金属留在库里",
        tokens: [
          { label: "瑞典大铜板", kind: "copper", shape: "swedish-plate", exhibit: "swedish-plate" },
          { label: "可兑银行钞", kind: "paper", shape: "bank-note", exhibit: "swedish-notes" },
          { label: "银行账簿", kind: "account", shape: "open-ledger" }
        ],
        use: "买卖原先要搬运金属币，结账时还要逐种折算。",
        cause: "瑞典高面额铜币重，阿姆斯特丹的外来币种多。",
        change: "瑞典银行发可兑纸钞，阿姆斯特丹银行按账划款。",
        result: "可以带纸钞或让银行划款，集中兑钞时还要有硬币。",
        comparison: {
          china: "清前期大额结账常用称量银，市集交易多用铜。上海钱庄的兑换记录能看到顾客在两种实物钱间切换。",
          world: "1609 年阿姆斯特丹汇兑银行让商人用余额结清货款。1661 年瑞典银行发钞后，持票人的集中兑现暴露了银行准备不足。"
        },
        refs: ["qing-silver-cash", "shanghai-qianzhuang", "bank-of-amsterdam", "swedish-notes", "swedish-estates-bank"]
      }
    ]
  }
};
