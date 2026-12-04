window.MONEY_LANDSCAPE_MODERN = {
  "era-6": {
    insight: "现金和银行存款长期并用。卡片、网银和手机扩展了付款方式，工资、购物和汇款可以在账户间完成。手机屏幕上的余额要看是谁记账、谁负责兑付，才能分清它是哪种钱。",
    rows: [
      {
        form: "现金 · 纸钞与硬币",
        examples: "历套人民币、英镑纸钞与聚合物钞、美国含银与铜镍硬币",
        use: "当面交钱，按面额计价和找零。线上系统不可用时，还可在受理场所付现。",
        tradeoff: "交付时无须账户联网，使用仍取决于能否取到现金、辨认真伪和备好零钱。",
        refs: ["#renminbi-series", "uk-paper-note-withdrawal", "us-clad-coins", "#cash-and-digital"]
      },
      {
        form: "银行账户里的存款",
        examples: "工资账户、个人活期账户",
        use: "工资可直接入账。持有人可以取现，也可让银行把存款划给收款人。",
        tradeoff: "开户银行负责记账和兑付。跨行付款还需两家银行通过相应系统划款和结算。",
        refs: ["#banking-life", "#bank-money", "deposit-insurance"]
      },
      {
        form: "银行卡、转账与手机钱包",
        examples: "银联银行卡、网银、第三方支付、印度 UPI、巴西 Pix",
        use: "刷借记卡、转账或扫码可以划转账户里的钱。用支付钱包时，资金可能从绑定账户或平台记下的余额划出。",
        tradeoff: "付款地点和时间更灵活，仍需商家受理、机构核验和结算。到账异常时，退回办法依交易和渠道而定。",
        refs: ["#card-payments", "netsunion-clearing", "india-upi", "pix", ["#payment-return", "转账退回流程"]]
      },
      {
        form: "消费信用 · 信用卡与分期",
        examples: "美国循环信用卡、Discover 信用卡",
        use: "从发卡方提供的信用额度支付商家，持卡人收到对账单后按约还款。",
        tradeoff: "购物和还款可以分开，额度、利息和费用依所用产品的约定。",
        refs: ["revolving-credit", "discover-card", "#card-payments"]
      },
      {
        form: "购买和配给凭证 · 历史用法",
        examples: "中国粮票、英国食品配给凭证",
        use: "凭证确认能买的品类、资格和数量，购买时另按规定用钱付款。",
        tradeoff: "有现金仍需满足配给规则。取消配给后，过去凭证所管的购买资格随制度调整。",
        refs: ["grain-ration-coupons", "uk-rationing-ends", "#purchasing-power"]
      },
      {
        form: "数字人民币与各地央行数字货币",
        examples: "数字人民币、巴哈马沙元、印度数字卢比试点",
        use: "在适用范围内用钱包向商家付款或转给他人。2026 年起，中国银行类运营机构的实名钱包余额可以计息。",
        tradeoff: "各地的推出范围与兑付关系不同。中国的银行类运营机构把客户余额计为本行负债，央行端的机构结算余额仍属央行负债。",
        refs: ["digital-yuan-pilot", "digital-yuan-interest", "sand-dollar", "indian-digital-rupee", "#digital-money"]
      },
      {
        form: "稳定币 · 链上代币",
        examples: "以一美元为目标价格的 USDC",
        use: "通过链上账本转移代币。符合发行方条款的用户可申请兑回美元。",
        tradeoff: "能否按目标价格转手受储备、兑付条件和市场影响。USDC 在 2023 年曾跌破 0.90 美元。",
        refs: ["usdc-stablecoin", "usdc-depeg", "#crypto-origins"]
      },
      {
        form: "加密资产 · 比特币等",
        examples: "比特币、以太坊的原生资产",
        use: "可在网络中转给另一地址。收款人愿意接受时，也可用来支付。",
        tradeoff: "网络可以核验授权和转移，市场价格仍会变化。比特币没有按固定价格为持有人兑换的发行方。",
        refs: ["bitcoin", "ethereum-launch", "#crypto-origins"]
      },
      {
        form: "黄金 · 官方储备与历史兑换",
        examples: "布雷顿森林体系下的美元黄金兑换",
        use: "特定时期，外国官方持有者可以按官价把美元兑为黄金。日常购物沿用各自的货币。",
        tradeoff: "官方兑金承诺曾联结多国汇率。1971 年美国停止了这项官方兑换。",
        refs: ["bretton-woods", "gold-window"]
      }
    ],
    changes: [
      {
        date: "1950 年代",
        change: "统一人民币计价并改小面额数字",
        effect: "东北从 1951 年开始收兑地方券。1955 年按一万旧元折一新元，现金、存款和标价随之换算。购买定量粮食还要带供应凭证。",
        refs: ["northeast-currency-exchange", "renminbi-redenomination", "grain-ration-coupons", "#renminbi-series"]
      },
      {
        date: "1965 年",
        change: "美国换用少银或无银的小额硬币",
        effect: "10、25 美分的新币去掉白银，50 美分降到四成银。面额照旧，新旧币暂时并用，投币设备可以继续收两种。",
        refs: ["us-clad-coins"]
      },
      {
        date: "1971 年",
        change: "美国关闭官方黄金兑换窗口",
        effect: "改变的是外国官方持有美元的兑换安排。人们仍以各自的货币标价和付账。",
        refs: ["bretton-woods", "gold-window"]
      },
      {
        date: "1980 年代—2000 年代初",
        change: "工资入账，提款机和商户终端接上银行",
        effect: "居民可按需取现，也可在受理商户用卡。跨行联网逐步扩大银行卡的使用范围。",
        refs: ["icbc-payroll", "zhuhai-atm", "great-wall-card", "unionpay", "#card-payments"]
      },
      {
        date: "2003—2020 年",
        change: "平台担保收款、网上跨行和手机即时支付陆续出现",
        effect: "网购可等验货再放款给卖家。分摊餐费或小额汇款可从屏幕发起，收款人通过自己的账户查收。",
        refs: ["alipay-escrow", "ibps-launch", "india-upi", "pix", "#payment-flow"]
      },
      {
        date: "2008—2023 年",
        change: "出现由网络核验的加密资产与挂钩法币的代币",
        effect: "比特币把核验放到网络中，USDC 用储备支持美元兑付。持有人既要看记录是否有效，也要看能按什么价格转手或兑回。",
        refs: ["bitcoin-proposal", "bitcoin", "usdc-stablecoin", "usdc-depeg", "#crypto-origins"]
      },
      {
        date: "2020 年以来",
        change: "法定货币走进专用数字钱包，现金服务仍有明确安排",
        effect: "深圳市民试用数字人民币，巴哈马面向全国推广沙元。中国与挪威随后明确适用场所的现金受理或找零要求。",
        refs: ["digital-yuan-pilot", "sand-dollar", "norway-cash-payments", "china-cash-services", "#cash-and-digital"]
      }
    ]
  }
};
