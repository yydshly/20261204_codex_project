window.MONEY_DIAGRAM_EARLY = {
  origins: {
    title: "铸币以前，怎样计价、交货和核对？",
    lead: "谷物可以发放，海贝可以计数，金银可以称量。泥板和铭文把这些数量留下来，方便事后核对。",
    lanes: [
      {
        id: "grain-rations",
        title: "发放实物，留下记录",
        tokens: [
          { label: "配给谷物", kind: "grain", shape: "grain-rations" },
          { label: "配给泥板", kind: "clay", shape: "uruk-tablet", exhibit: "uruk-ration-tablet", catalog: true },
        ],
        use: "给工匠等人发放口粮，记下配给数量",
        cause: "分批发放容易漏发，领过多少要有凭据",
        change: "用泥板记下数量，出入可以回查",
        result: "领取者有数可核，欠发的粮食仍须补给",
        comparison: {
          china: "约前13世纪起，商晚期青铜器铭文记录过赏赐海贝，受赐数量以「朋」计。",
          world: "约前3500—前3100年，乌鲁克泥板记录配给。与商晚期年代接近的埃及工匠曾因谷物欠发停工，前12世纪的纸草卷记录了补发。",
        },
        refs: ["cowrie-land", "uruk-ration-tablet", "egypt-grain-wages"],
      },
      {
        id: "price-and-delivery",
        title: "写下价款，交付货物",
        tokens: [
          { label: "海贝／朋", kind: "shell", shape: "cowrie-pair", exhibit: "cowrie-land" },
          { label: "大麦", kind: "grain", shape: "barley-stalks" },
          { label: "交付的玉璋", kind: "jade", shape: "jade-blade" },
        ],
        use: "以「朋」或大麦容量写出物品价值",
        cause: "土地和交付的物品不同，需要约定怎样作价",
        change: "把约定的价款与实际交付写进记录",
        result: "买地可交玉璋，玉璋的价值则写成八十朋",
        comparison: {
          china: "西周中期裘卫盉铭文记载以玉璋等物换田，其中玉璋作价八十朋。",
          world: "约前2400—前2200年，两河一份购地记录用大麦容量记价款。前1295—前1186年的埃及陶片记录了床的交易，大英博物馆将价款释为12至25德本。",
        },
        refs: [
          "cowrie-land",
          "barley-land",
          ["https://www.britishmuseum.org/sites/default/files/2022-10/Hieroglyphs_unlocking_ancient_Egypt_large_print_guide_The_British_Museum_2.pdf#page=142", "大英博物馆 · 埃及买床的陶片（EA5644）"],
        ],
      },
      {
        id: "silver-contract",
        title: "按重量借银，按借约还款",
        tokens: [
          { label: "称量白银", kind: "silver", shape: "rough-silver" },
          { label: "称量黄金", kind: "gold", shape: "weighed-gold" },
          { label: "借约泥板", kind: "clay", shape: "loan-tablet", exhibit: "kanesh-silver-loan", catalog: true },
        ],
        use: "金银按重量算，借银时约好还款日期",
        cause: "借出和归还不在同一天，需要保留约定",
        change: "把银重和期限写在泥板上，由见证人封印",
        result: "还款时可以核对日期和应还的银重",
        comparison: {
          china: "西周中期裘卫盉把土地交易和作价刻进铜器，也留下经手和见证的线索。",
          world: "约前20—前19世纪，卡内什借约泥板写明六米那银（约三公斤），下次收获时先偿还三分之一，泥封上留有见证人的印记。",
        },
        refs: ["kanesh-silver-loan", "amarna-weighed-metal", "cowrie-land"],
      },
    ],
  },
  "era-1": {
    title: "金银能过秤，铸币能按枚数",
    lead: "称重金、铜钱和银币可以同时存在。收钱时要辨认币式，也要看当地承认哪些钱、怎样确定它值多少。",
    lanes: [
      {
        id: "weighed-and-marked",
        title: "金块看重量，铸币也认印记",
        tokens: [
          { label: "楚国郢爰金版", kind: "gold", shape: "ying-yuan", exhibit: "chu-weighed-gold", catalog: true },
          { label: "吕底亚金银合金币", kind: "gold", shape: "electrum", exhibit: "lydian-electrum" },
        ],
        use: "金版可切开称重，通行的定重币可以数枚",
        cause: "金块大小各异，收付时要确定交了多少",
        change: "楚金版带钤印，吕底亚钱币也打上图记",
        result: "见到当地通行的定重币，结账可以按枚数",
        comparison: {
          china: "战国楚国留有打着「郢爰」等字样的金版，实物上的切割痕迹可见其分割使用。",
          world: "约前7世纪末，在小亚细亚的吕底亚和伊奥尼亚出现早期金银合金币。币上的印记与规定重量为辨认提供线索。",
        },
        refs: ["chu-weighed-gold", "lydian-electrum"],
      },
      {
        id: "counted-copper",
        title: "通行的铜钱，用枚数结账",
        tokens: [
          { label: "刀币与布币", kind: "copper", shape: "knife-and-spade", exhibits: ["warring-knife", "spade-knife"] },
          { label: "秦半两", kind: "copper", shape: "banliang", exhibit: "qin-banliang" },
          { label: "西汉五铢", kind: "copper", shape: "wuzhu", exhibit: "han-wuzhu" },
          { label: "罗马阿斯铜币", kind: "copper", shape: "roman-as" },
        ],
        use: "认出钱的形制，按枚计数并按当地比价结算",
        cause: "各地的钱形状与重量不同，跨地收钱麻烦",
        change: "秦推广半两，汉把五铢的铸造权收归中央",
        result: "买卖可以按通行的币式结算，仍会验重量",
        comparison: {
          china: "前221年秦统一后推广半两。前113年，汉武帝收回郡国铸钱权，由上林三官铸五铢。",
          world: "约前211年，罗马早期银质第纳里乌斯上的「X」表示一枚折十枚阿斯铜币。",
        },
        refs: ["spade-knife", "guanzhuang-mint", "qin-banliang", "han-wuzhu", "roman-denarius"],
      },
      {
        id: "verify-silver",
        title: "收银币，先认材质与币式",
        tokens: [
          { label: "楚国银空首布", kind: "silver", shape: "silver-spade" },
          { label: "雅典银币", kind: "silver", shape: "athens-owl" },
        ],
        use: "辨认银钱的外形和印记，再检查用料",
        cause: "有些钱外观像银币，里面却夹有铜或铅",
        change: "雅典设公共验币员，负责鉴别造假与币式",
        result: "商家可依公开验币的结果收取合格银币",
        comparison: {
          china: "河南博物院藏楚式银空首布重134.1克，馆方判断至迟为春秋中期。它的形状和铜布币有联系，流通规模尚缺记录。",
          world: "前375—前374年，雅典以法律规定公共验币，商家须接受验币员认可的银币。",
        },
        refs: [
          "athens-coin-test",
          ["https://www.chnmus.net/ch/collection/appraise/details.html?id=512154333937541200", "河南博物院 · 银空首布"],
        ],
      },
    ],
  },
  "era-2": {
    title: "市面用铜钱，征税和远行另有办法",
    lead: "同一时期，市面上可以用铜钱、铁钱，官款场合可以用银或金，跑远路的商人也可以靠凭据异地取钱。",
    lanes: [
      {
        id: "market-cash",
        title: "市面收钱，认样也认比价",
        tokens: [
          { label: "开元通宝", kind: "copper", shape: "kaiyuan", exhibit: "kaiyuan", catalog: true },
          { label: "南朝梁铁钱", kind: "iron", shape: "liang-iron" },
          { label: "日本和同开珎", kind: "copper", shape: "wado", exhibit: "wado-kaichin" },
        ],
        use: "零钱按枚或按串计，铁钱也有成串使用的记录",
        cause: "不同钱的材质和形制各异，兑价也会不同",
        change: "隋朝关卡照样验钱，唐朝设场兑换劣钱",
        result: "百姓可到指定场地换钱，实际比价还要看当地",
        comparison: {
          china: "583年隋朝在关卡发放样钱，752年唐朝在长安设场换劣钱。一些百姓没能及时换到钱，处置随后放宽。",
          world: "708年日本仿唐币铸和同开珎。760年发行万年通宝，官定一枚折十枚旧钱，两种钱实际仍有并用。",
        },
        refs: [
          "sui-sample",
          "kaiyuan",
          "tang-market-exchange",
          "wado-kaichin",
          "japan-mannen-tsuho",
          ["https://zh.wikisource.org/zh-hant/隋書_(四庫全書本)/卷24", "《隋书·食货志》所记南朝梁铁钱"],
        ],
      },
      {
        id: "large-amounts",
        title: "税银要能追查，金币可以发军饷",
        tokens: [
          { label: "唐庸调银饼", kind: "silver", shape: "tax-silver-disc", exhibit: "tang-tax-silver", catalog: true },
          { label: "索利都斯金币", kind: "gold", shape: "solidus", exhibit: "roman-solidus" },
          { label: "可折纳的税绢", kind: "textile", shape: "folded-silk" },
        ],
        use: "唐代地方折银解税，拜占庭可用金币发军饷",
        cause: "成批实物要走远路，交接官款也需要核对",
        change: "税银刻来源和经手人，金币按规定重量铸造",
        result: "官款可按重量查验，日常小额买卖仍可用铜钱",
        comparison: {
          china: "731年洊安县的庸调银饼刻有「拾两」及经手信息，现藏陕西历史博物馆。它记录了地方折银解送税款的做法。",
          world: "4世纪初索利都斯金币开始铸造。后来的拜占庭可用金币向军人发饷，普通市场也使用铜币。",
        },
        refs: [
          "tang-tax-silver",
          "roman-solidus",
          ["https://lsa.umich.edu/kelsey/exhibitions/special-exhibitions/past/big-object-spotlights/big-object-spotlight-3/coins.html", "密歇根大学凯尔西考古博物馆 · 拜占庭军饷与日用钱币"],
        ],
      },
      {
        id: "travel-remittance",
        title: "走远路，可以分两地交钱和收钱",
        tokens: [
          { label: "交存的铜钱", kind: "copper", shape: "coin-string" },
          { label: "飞钱凭据", kind: "paper", shape: "flying-money" },
          { label: "哥特兰出土银币", kind: "silver", shape: "gotland-cut" },
        ],
        use: "走远路做生意，需要在目的地付货款",
        cause: "成串铜钱沉重，带上路也要承担丢失风险",
        change: "唐代飞钱在一地交钱，借凭据在异地取钱",
        result: "商人可少背现钱，到约定的兑付地点领取",
        comparison: {
          china: "8—9世纪，唐代商人可将钱交给进奏院等机构，再凭约定在异地领钱。",
          world: "9世纪哥特兰窖藏已有外来的迪尔汗银币。北欧还把银切成小块，便于按重量收付。",
        },
        refs: [
          "flying-money",
          ["https://vikingar.historiska.se/objects.php?e=&l=en&showcase=60479fe5-6817-470f-b941-ffcf45aff182", "瑞典国家历史博物馆 · 哥特兰窖藏"],
          ["https://onlinelibrary.wiley.com/doi/full/10.1111/arcm.12709", "Archaeometry · 维京时代银料考古研究"],
        ],
      },
    ],
  },
};
