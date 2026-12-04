window.MONEY_DIAGRAM_RECENT = {
  "era-5": {
    title: "从称银、凭票到用纸钞结账",
    lead: "柜台把银算成价，票号和银行把款送到异地。纸钞主导结账后，新旧钱也要按规定收兑。",
    lanes: [
      {
        id: "silver-by-count",
        title: "市场结账",
        tokens: [
          { label: "银两", kind: "silver", shape: "sycee-tael" },
          { label: "铜钱", kind: "copper", shape: "coin-string" },
          { label: "民国银元", kind: "silver", shape: "silver-dollar", exhibit: "silver-dollar-reform" }
        ],
        use: "大额称银，零碎买卖花铜钱",
        cause: "各地银两的衡制与成色有差异",
        change: "机铸银元，1933 年改用银元记账",
        result: "收钱可数银元，旧账按规定折算",
        comparison: {
          china: "1890 年广东钱局投放机铸银元及小面额银币，银两和银元曾并用。1933 年上海钱庄把旧银两票折算后，在票背面写明银元数。",
          world: "大英博物馆把 1882 年日本一圆银币、1889 年墨西哥八里亚尔和广东银元并列。墨西哥银币给东亚机铸银币提供了参照，各地实际按什么价收取仍需查账簿。"
        },
        refs: ["qing-silver-cash", "east-asian-silver-coins", "guangdong-silver-dollar", "silver-dollar-reform", "#silver-by-count"]
      },
      {
        id: "pay-at-a-distance",
        title: "异地兑付与银行收款",
        tokens: [
          { label: "票号汇票", kind: "paper", shape: "draft", exhibit: "rishengchang" },
          { label: "钱庄庄票", kind: "paper", shape: "shop-note", exhibit: "shanghai-zhuangpiao" },
          { label: "银行支票", kind: "paper", shape: "bank-cheque", exhibit: "us-check-clearing" }
        ],
        use: "货在一地卖出，钱要在另一地收到",
        cause: "现银沉重，长途押运也有风险",
        change: "分号凭票兑银，银行受理支票托收",
        result: "收款人可在当地领银或等银行入账",
        comparison: {
          china: "19 世纪 20 年代，日昇昌让客商先交银、再到异地分号凭票领银。1916 年《申报》还记载上海商户可凭庄票当日或到期取款。",
          world: "1916 年 7 月，美联储扩大跨辖区支票托收。美国商户收到外地支票，可交自己的会员银行，由储备银行办理符合条件的托收。"
        },
        refs: ["rishengchang", "shanghai-zhuangpiao", "us-check-clearing", "#banking", "#payment-flow"]
      },
      {
        id: "cash-and-convertibility",
        title: "金银与纸钞的关系改变",
        tokens: [
          { label: "兑换用金条", kind: "gold", shape: "gold-bar" },
          { label: "银本位币", kind: "silver", shape: "standard-silver" },
          { label: "法币纸钞", kind: "paper", shape: "fabi-note", exhibit: "fabi" },
          { label: "早期人民币", kind: "paper", shape: "early-rmb", exhibit: "first-renminbi" }
        ],
        use: "金银按制度计价、兑换或付款",
        cause: "大萧条冲击多国。中国白银外流，英国兑金承压",
        change: "英国暂停官价售金，中国推行法币",
        result: "按指定票面结账，旧币按规则兑换",
        comparison: {
          china: "1935 年法定银本位币按面值换法币，其他银类按纯银含量折换。1949 年上海居民通过指定银行和钱庄交回金圆券，首个比价为 10 万换 1 元人民币。",
          world: "英国 1931 年暂停英格兰银行按官价售金的义务，英镑纸钞继续流通。1948 年德国西部居民交 60 帝国马克，在粮票发放点先领 40 新马克。"
        },
        refs: ["great-depression", "gold-standard", "sterling-leaves-gold", "us-gold-exchange", "fabi", "gold-yuan", "first-renminbi", "shanghai-rmb-adoption", "west-german-dm"]
      }
    ]
  },
  "era-6": {
    title: "从手里的现金，到屏幕里的付款",
    lead: "战后国际兑金安排退出后，日常现金照样流通。银行存款可以直接划转。付款到了屏幕上，先分清背后是存款、数字人民币，还是可转移的链上资产。",
    lanes: [
      {
        id: "cash-keeps-changing",
        title: "现金换版与找零",
        tokens: [
          { label: "人民币纸钞", kind: "paper", shape: "rmb", exhibit: "fifth-renminbi" },
          { label: "美国一美元银券", kind: "paper", shape: "silver-certificate", exhibit: "us-silver-certificates" },
          { label: "美国含银硬币", kind: "silver", shape: "us-silver" },
          { label: "铜镍包层硬币", kind: "silver", shape: "clad-quarter", exhibit: "us-clad-coins" }
        ],
        use: "柜台交钞票，按面额找零钱",
        cause: "中国旧币面额过大，美国银料紧张",
        change: "人民币按比价换新，美国改硬币材料",
        result: "标价换算或照旧，现金仍可当面交付",
        comparison: {
          china: "1955 年一万旧元折一新元，旧币、存款、标价按规则换算。2019 年版人民币又更新纸钞防伪特征。",
          world: "美国 1965 年新制的 10、25 美分硬币去掉白银，半美元银含量降到 40%。同面额新旧币一度并用。"
        },
        refs: ["renminbi-redenomination", "#renminbi-series", "renminbi-2019", "us-clad-coins", "us-silver-certificates", "#cash-and-digital"]
      },
      {
        id: "account-to-account",
        title: "存款走出银行柜台",
        tokens: [
          { label: "工资账户", kind: "account", shape: "payroll-ledger" },
          { label: "银行卡", kind: "account", shape: "chip-card", exhibit: "great-wall-card" },
          { label: "手机支付", kind: "account", shape: "qr-phone" }
        ],
        use: "工资记入账户，需要时到柜台取现",
        cause: "取现受营业时间限制，跨行收付不便",
        change: "提款机、刷卡与手机接入银行账户",
        result: "可刷卡买东西，收款人可查账户到账",
        comparison: {
          china: "1986 年中国银行在北京试发长城信用卡，可在签约商店付款。2002 年银联成立，推动银行卡跨行联网。",
          world: "英国 1967 年启用提款机，自助取现最初凭专用纸券。巴西 2020 年推出 Pix，周末也能在机构之间即时转账。"
        },
        refs: ["icbc-payroll", "great-wall-card", "unionpay", "qr-payments", "uk-early-atm", "pix", "#payment-flow"]
      },
      {
        id: "central-bank-wallets",
        title: "法定货币进入专用钱包",
        tokens: [
          { label: "数字人民币", kind: "account", shape: "renminbi-wallet" },
          { label: "巴哈马沙元", kind: "account", shape: "sand-dollar" }
        ],
        use: "居民用现金或账户余额进行零售付款",
        cause: "手机付款普及，现金使用场景改变",
        change: "各地试点用数字钱包收付款",
        result: "钱包可付款，中国部分实名钱包后来可计息",
        comparison: {
          china: "2020 年深圳罗湖抽签发 5 万个数字人民币红包，每个 200 元。2026 年 1 月 1 日起，银行类运营机构的实名钱包余额开始按活期存款计息。",
          world: "2020 年 10 月，巴哈马央行将沙元从先行试点推广到全国。居民通过参与机构的钱包持有和支付数字形式的巴哈马元。"
        },
        refs: ["digital-yuan-pilot", "digital-yuan-interest", "sand-dollar", "indian-digital-rupee", "#digital-money", ["https://www.gov.cn/xinwen/2021-07/16/5625569/files/e944faf39ea34d46a256c2095fefeaab.pdf#page=3", "人民银行 · 数字人民币研发背景"], ["https://www.icbc.com.cn/page/1179734355628498944.html", "工商银行 · 实名钱包计息公告"]]
      },
      {
        id: "digital-assets",
        title: "链上资产怎样转移",
        tokens: [
          { label: "比特币密钥载体", kind: "asset", shape: "bitcoin-token", exhibit: "bitcoin" },
          { label: "USDC 稳定币", kind: "asset", shape: "usdc" }
        ],
        use: "持有人可向另一地址转移链上资产",
        cause: "网络转账需要阻止同一笔资产重复花",
        change: "比特币让网络验账，USDC 加入兑付承诺",
        result: "转移可查，能否兑回看发行与兑付条件",
        comparison: {
          china: "2013 年五部门文件将比特币称为特定虚拟商品。2026 年八部门通知明确，比特币、泰达币等不得作为货币在中国内地市场流通。",
          world: "2009 年比特币网络上线，公开账本记录资产转移。2018 年 USDC 发行方以储备支持美元兑付，符合约定的用户方可赎回。"
        },
        refs: ["bitcoin-proposal", "bitcoin", "usdc-stablecoin", "usdc-depeg", "#crypto-origins", ["https://www.csrc.gov.cn/csrc/c100028/c7614318/content.shtml", "八部门 · 2026 年虚拟货币相关通知"]]
      }
    ]
  }
};
