window.MONEY_LANDSCAPE_LATE = {
  "era-4": {
    insight: "16—18 世纪，白银、金币、铜钱和纸票在不同地方同时使用。清代有人用白银缴税、用铜钱买零碎货物。阿姆斯特丹的商人还能把银行账上的余额转给对方。人们要判断的是手里的钱能付哪笔账，以及换成另一种钱要付出多少。",
    rows: [
      {
        form: "按重量计价的白银",
        examples: "明代金花银锭，清前期按银两计价，江户时期按匁称银。",
        use: "明清一些赋税和大额款项用银。地方官府收上零碎税银，可汇铸成锭上解。",
        tradeoff: "支付时要看重量和成色。日常小额买卖还常要先换成铜钱。",
        refs: ["single-whip", "qing-silver-cash", ["https://www.chnmuseum.cn/zp/zpml/201812/t20181218_26214.shtml", "中国国家博物馆 · 金花银锭"], ["https://www.imes.boj.or.jp/cm/english/FAQs/FAQcurrency/", "日本央行货币博物馆 · 江户货币单位"]]
      },
      {
        form: "银币",
        examples: "16 世纪印度银卢比，墨西哥八里亚尔银币，17 世纪末英格兰银币。",
        use: "印度银卢比便于按定重币结算。美洲白银经马尼拉换取中国丝瓷，有些银币进入中国后还会留下验银戳记。",
        tradeoff: "跨地支付仍看当地接收标准。旧银币被削边后，钱币重量也可能不足。",
        refs: ["silver-rupiya", "manila-silver", "english-great-recoinage", "#silver-by-count"]
      },
      {
        form: "金币",
        examples: "17—18 世纪日本江户的小判金币，一枚小判的面值是一两。",
        use: "江户主要用金货单位给大额交易记价。18 世纪公定的一两金可折六十匁银或四千文铜钱。",
        tradeoff: "金、银、铜的实际兑换依市场行情，官定比价只能说明规定。",
        refs: [["https://www.imes.boj.or.jp/cm/english/FAQs/FAQcurrency/", "日本央行货币博物馆 · 小判与金银铜比价"], ["https://www.imes.boj.or.jp/cm/collection/tenjizuroku/mod/book/pageindices/index42.html", "日本央行货币博物馆 · 江户与大阪的计价单位"]]
      },
      {
        form: "铜钱与铜币",
        examples: "清前期的制钱，江户时期按文计的铜钱，17 世纪瑞典铜币。",
        use: "清代小额买卖用铜钱，有人到钱庄把银两换成零钱。",
        tradeoff: "大笔付铜钱要清点和搬运。清廷改铸重钱后，新钱不到位的地方仍需留用旧小钱。",
        refs: ["qing-silver-cash", "shanghai-qianzhuang", "kangxi-cash-exchange", "swedish-notes"]
      },
      {
        form: "地方小额纸券",
        examples: "日本伊势山田约 1600 年出现的山田羽书。",
        use: "商人可用有白银支撑的小额纸券补找零，后来逐步发展成当地纸币。",
        tradeoff: "这一例能核对地方用法。外地是否收取，要看具体券种和流通范围。",
        refs: [["https://www.imes.boj.or.jp/research/papers/english/96-E-25.pdf#page=7", "日本央行金融研究所 · 山田羽书与找零"]]
      },
      {
        form: "银行可兑纸钞",
        examples: "1661 年瑞典斯德哥尔摩银行纸钞，1697 年英格兰银行现存早期票据。",
        use: "瑞典持票人凭钞兑硬币。英格兰银行藏有一张承诺付 22 英镑的票据，上面留有分两次支取的记号。",
        tradeoff: "纸钞携带轻便，能否兑付取决于发钞行的准备和规则。瑞典发钞行曾无力应付集中兑现。",
        refs: ["swedish-notes", "swedish-estates-bank", ["https://www.bankofengland.co.uk/museum/online-collections/blog/our-earliest-bank-of-england-note", "英格兰银行 · 1697 年票据及支取记录"]]
      },
      {
        form: "银行账簿余额",
        examples: "1609 年设立的阿姆斯特丹汇兑银行。",
        use: "商人在银行存入金银币，付货款时由银行在买卖双方账户间划账。",
        tradeoff: "钱币可留在库里，付款要双方能通过该行结算，银行账簿也要能核对。",
        refs: ["bank-of-amsterdam", ["https://www.amsterdam.nl/stadsarchief/stukken/handel/omwisselen/", "阿姆斯特丹市档案馆 · 汇兑银行"]]
      }
    ],
    changes: [
      { date: "16 世纪下半叶", change: "白银进入更多跨海贸易和国内缴税场景。", effect: "商人在马尼拉以美洲白银买中国货物。1581 年明朝推行一条鞭法后，许多农户有了把收成换成税银的需要。", refs: ["silver-inflow", "manila-silver", "single-whip"] },
      { date: "1609 年", change: "阿姆斯特丹把各地铸币收进汇兑银行。", effect: "商人先存币，再用银行余额划账，大额结账时不用再点数搬运整批铸币。", refs: ["bank-of-amsterdam"] },
      { date: "1661—1697 年", change: "银行纸票把一部分金属付款改为凭纸兑付。", effect: "储户携带纸票更方便。瑞典一次集中兑还暴露了准备不足，1668 年议会另设新银行。", refs: ["swedish-notes", "swedish-estates-bank", ["https://www.bankofengland.co.uk/museum/online-collections/blog/our-earliest-bank-of-england-note", "英格兰银行 · 早期纸票"]] },
      { date: "1696—1712 年", change: "英格兰与清朝都重铸旧钱。", effect: "英格兰居民交旧银币后凭记录领新币。清朝湖南等地新铜钱供应不足，报告缺口后才安排调运，旧小钱继续用了一段时间。", refs: ["english-great-recoinage", "kangxi-cash-exchange", "#exchange-qing-england"] }
    ]
  },
  "era-5": {
    insight: "19 世纪到 20 世纪中叶，现金、凭票收款和账上付款并存。银元让部分买卖可以按枚结算。票号让收款人到异地领银，银行和邮局又提供了记在账上的余额。换到法币或战时地方券时，人们仍要弄清楚哪种钱能付账、去哪兑、会不会失效。",
    rows: [
      {
        form: "金币、金条与黄金兑现",
        examples: "19 世纪后期英美等地的金本位。英国 1925 年恢复的制度以整条金条为兑现对象。",
        use: "金本位规定本币和黄金的比价。各国法定含金量可用作汇率基准。",
        tradeoff: "兑现有制度门槛。英国当时法定购买的一整条金条约含 400 金衡盎司纯金，1931 年暂停按官价出售。",
        refs: ["gold-standard", "sterling-leaves-gold", "us-gold-exchange"]
      },
      {
        form: "银锭与银两计价",
        examples: "19 世纪中国的钱庄、票号和地方市场。",
        use: "拿银锭付大额款，或把银交票号为异地领款备付。银两也用来写账和订契约。",
        tradeoff: "银锭的成色、当地衡制和银钱比价都会影响结账。1933 年改用银元时，已有银两账也须换算。",
        refs: ["rishengchang", "silver-dollar-reform", "#silver-by-count"]
      },
      {
        form: "机铸银元与小面额银币",
        examples: "1882 年日本一圆银币，1889 年墨西哥八里亚尔银币，1890 年广东银元。",
        use: "统一的形制和标重让商家可以按枚报价。广东银元和小面额银币分担大小不同的付款。",
        tradeoff: "发行单位和接收范围各异。币面铭文与藏品测量有各自用途，实际是否按枚收付需要当地账簿佐证。",
        refs: ["east-asian-silver-coins", "guangdong-silver-dollar", "#silver-by-count"]
      },
      {
        form: "铜钱与铜质辅币",
        examples: "中国晚清继续用制钱，广东 1900 年仿造港澳铜仙的铜元写着「每百枚换一圆」。",
        use: "制钱用于小额买卖，广东铜元用于分担银元以下的小额收付。",
        tradeoff: "一些铜元按银元标价，另一些按制钱标价。币面记值要结合当地行情才能看实际兑换。",
        refs: ["guangdong-mint", ["https://www.chnmuseum.cn/zp/zpml/hb/202106/t20210610_250323.shtml", "中国国家博物馆 · 广东光绪元宝铜元"]]
      },
      {
        form: "官钞与银行发行的纸钞",
        examples: "1853 年清户部官票和大清宝钞，1897 年中国通商银行的银两票和银元票，1935 年指定银行的法币。",
        use: "咸丰票钞用于发饷和按章搭交官款。通商银行纸票有发钞行的兑现承诺。1935 年法币用于公私收付。",
        tradeoff: "官票按银两、宝钞按制钱计。纸钞能否兑现、哪里收取、能否缴款，各有当时的规则。",
        refs: ["xianfeng-paper-notes", "imperial-bank-china", "fabi", "#paper-small-change"]
      },
      {
        form: "战时地方钞票",
        examples: "1941 年陕甘宁边币，1942—1945 年菲律宾地方应急钞。",
        use: "边区用边币计价付账。菲律宾一些地方用省或市镇委员会发行的应急钞购买物资和付款。",
        tradeoff: "跨地区要再确认接受范围。菲律宾战后须登记、交存、审查，收兑办法因发行批次而异。",
        refs: ["shaan-gan-ning-border-currency", "philippine-guerrilla-notes", "#wartime-currency"]
      },
      {
        form: "汇票、庄票和支票",
        examples: "19 世纪 20 年代日昇昌汇票，1916 年上海庄票和美国银行支票。",
        use: "客商可在异地凭汇票领银。近代商户也可凭庄票兑款，或把合格支票交银行托收。",
        tradeoff: "兑款端要验票。票据取得款项的时间、地点和经办人，随票种及规则而变。",
        refs: ["rishengchang", "shanghai-zhuangpiao", "us-check-clearing", "#banking", "#payment-flow"]
      },
      {
        form: "银行与邮政账户余额",
        examples: "1911 年美国邮政储蓄，1919 年济南邮局存簿储金。",
        use: "济南初存一元可开户，后来还能用零钱积攒储金邮票。美国储户可积攒十美分邮票，凑一美元再存入。",
        tradeoff: "余额依存簿和机构账目核对，存取受网点、开户门槛和当时的存款保障约束。",
        refs: ["postal-savings-jinan", "us-postal-savings", "us-deposit-insurance"]
      }
    ],
    changes: [
      { date: "19 世纪 20 年代—1916 年", change: "异地付款逐步有了凭票兑付和银行托收。", effect: "平遥票号分号验票兑银，上海商户可凭庄票按约支款。美国合格银行支票可由联储跨区托收。", refs: ["rishengchang", "shanghai-zhuangpiao", "us-check-clearing"] },
      { date: "1853—1862 年", change: "物资和金属钱吃紧时，清廷和美国各用纸钞补位。", effect: "清廷把部分饷银改用按银两或制钱计的票钞。美国首期纸零钱有 5、10、25 和 50 美分四种，直接补进小额付款。", refs: ["xianfeng-paper-notes", "us-fractional-currency", "#paper-small-change"] },
      { date: "1890—1933 年", change: "广东投放机铸银元，之后全国推行废两改元。", effect: "过去按银两写的合同、旧票和账款要折成银元。上海旧票按规定折算后，在背面注明银元数。", refs: ["guangdong-silver-dollar", "silver-dollar-reform", "#silver-by-count"] },
      { date: "1931—1935 年", change: "部分国家和地区改写纸钞与贵金属的关系。", effect: "英国停止按官价出售金条。中国把指定银行钞票定为法币，持有法定银本位币的人可到指定机构按面值兑换。", refs: ["sterling-leaves-gold", "us-gold-exchange", "fabi"] },
      { date: "1941—1949 年", change: "地方先发行战时用钞，战后各地陆续整理币种。", effect: "菲律宾持有合格地方钞的人按规定交存登记。中国人民银行 1948 年发出第一套人民币，各地依不同规则陆续收兑原有货币。", refs: ["shaan-gan-ning-border-currency", "philippine-guerrilla-notes", "first-renminbi", "shanghai-rmb-adoption", "#wartime-currency"] }
    ]
  }
};
