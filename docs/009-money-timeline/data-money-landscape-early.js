window.MONEY_LANDSCAPE_EARLY = {
  origins: {
    insight: "铸币以前，同一笔往来可以用一种东西估价、用另一种东西交付，再用泥板或铭文留底。下面是不同地方留下的证据。",
    rows: [
      { form: "谷物", examples: "两河流域的大麦 · 古埃及的口粮", use: "两河流域有用大麦容量给田地记价的记录。埃及工匠实际领到的是谷物。", tradeoff: "粮食既可作价，也能直接供家庭吃用。口粮拖欠时，账上有数仍要等实物交付。", refs: ["barley-land", "egypt-grain-wages"] },
      { form: "其他实物", examples: "羊毛、油、玉璋等", use: "两河一笔购地记录列入羊毛和油。西周裘卫盉记下交玉璋换土地。", tradeoff: "双方能用手头物品成交，交易记录还要说清付的是哪种实物、按什么单位估价。", refs: ["barley-land", "cowrie-land"] },
      { form: "海贝与「朋」", examples: "商周赏赐与西周交易铭文", use: "用「朋」记录赐贝数量，也在裘卫盉中给玉璋估价为八十朋。", tradeoff: "有了可共同理解的计价单位。二里头和青海的墓葬贝壳只能确认海贝已经到当地。", refs: ["cowrie-land", "erlitou-cowries", "majiayao-cowries"] },
      { form: "称量黄金、白银", examples: "埃及金银锭及金属环 · 卡内什白银", use: "用重量衡量金属价值。卡内什的借约把欠款写为六米那银，约合三公斤。", tradeoff: "形状不一的金属可以按同一重量单位计算。实际结算要过秤，债务也可以留待以后还。", refs: ["amarna-weighed-metal", "kanesh-silver-loan"] },
      { form: "记账工具与借约", examples: "西亚泥筹、乌鲁克泥板、卡内什借约", use: "泥板记录分过多少口粮、借了多少银以及偿还期限。有见证人印记的封套可帮助核验。", tradeoff: "当事人能在几个月后核对款项。早期泥筹的计数用途来自考古解释，付款用途缺直接证据。", refs: ["near-eastern-clay-tokens", "uruk-ration-tablet", "kanesh-silver-loan"] }
    ],
    changes: [
      { date: "约公元前 7500 年起", change: "用可数的记号记录物资", effect: "泥筹研究提供一种早期计数解释，帮助理解人们怎样把物资数量单独记下来。", refs: ["near-eastern-clay-tokens"] },
      { date: "约公元前 3500—前 2200 年", change: "把分配和价格写下来", effect: "配给可按泥板核对，土地价款可以用大麦容量写进记录。", refs: ["uruk-ration-tablet", "barley-land"] },
      { date: "约公元前 20—前 19 世纪", change: "把借银与还银分开", effect: "卡内什借款人能在收获时先还一部分，交易留下期限和见证。", refs: ["kanesh-silver-loan"] },
      { date: "商晚期至西周", change: "用「朋」表达价值", effect: "赏赐实物和交易估价都可编号计数，玉璋换田的铭文也保留了计价单位。", refs: ["cowrie-land"] }
    ]
  },
  "era-1": {
    insight: "铸币让人能按枚计数。楚国金版仍靠称量，罗马银币把它与铜币的比值写在币面，秦汉铜钱则逐步统一了币式与铸造权。",
    rows: [
      { form: "称量黄金", examples: "战国楚国「郢爰」金版", use: "带有方印的金版可按所需金额切割，以天平称量后收付。", tradeoff: "贵重款项可按重量分割交付。要称重，出土金版也有被切成小块的。", refs: ["chu-weighed-gold", ["https://www.chnmus.net/ch/collection/appraise/details.html?id=512158219039586693", "河南博物院 · 金版的切割与称量"]] },
      { form: "金银合金币与金币", examples: "吕底亚、伊奥尼亚 · 罗马共和国", use: "小亚细亚在规格相近的金银合金上打印。罗马公元前 3 世纪末也铸过用阿斯计价的金币。", tradeoff: "印记与计值记号使收款方有据可查。具体面额和适用范围仍要按币种与年代辨认。", refs: ["lydian-electrum", ["https://www.bundesbank.de/resource/blob/607732/99668609e0d13564c8ec9920f63c40fd/472B63F073F071307366337C94F8C870/ancient-gold-coins-data.pdf#page=108", "德意志联邦银行 · 罗马共和国金币"]] },
      { form: "白银铸币", examples: "古印度冲印币 · 雅典银币 · 罗马第纳里乌斯", use: "按币式和面额结算。罗马早期第纳里乌斯一枚相当于十枚阿斯铜币。", tradeoff: "一枚银币可代表多枚铜币。雅典需要公家验币员检查银质与图记，夹铜、夹铅的假币会被作废。", refs: ["indian-punch-mark", "athens-coin-test", "roman-denarius"] },
      { form: "楚国银布币", examples: "河南扶沟出土的银质铲形币", use: "实物保留了和铜布币有关的铸造形制，显示当时也有人以银制币。", tradeoff: "可确认有银质币式，出土实物单独不足以说明它在普通买卖中的使用频率。", refs: [["https://www.chnmus.net/ch/collection/appraise/details.html?id=512154333937541200", "河南博物院 · 银空首布实物"]] },
      { form: "铜钱", examples: "战国刀、布币 · 秦半两 · 汉五铢 · 罗马阿斯", use: "在本地市场按币式收付。半两、五铢把重量标准写进钱文。罗马阿斯还是银币标价的换算单位。", tradeoff: "便于按枚付款。跨地区要认识当地币式，实物重量也可能达不到钱文标示的标准。", refs: ["guanzhuang-mint", "spade-knife", "qin-banliang", "han-wuzhu", "roman-denarius"] }
    ],
    changes: [
      { date: "约公元前 640—前 550 年", change: "陶范让铸币可以成批成形", effect: "官庄遗址的实物显示，作坊可以反复铸出规格相近的铜布币。", refs: ["guanzhuang-mint"] },
      { date: "公元前 375—前 374 年", change: "雅典设公家验币员", effect: "商贩能把拿不准的银币交给验币员，验过的银币有规则保障其被接受。", refs: ["athens-coin-test"] },
      { date: "公元前 221 年 · 约前 211 年", change: "秦推广统一币式，罗马明确金属币比值", effect: "秦的收款人逐渐有了共同币式。罗马收款人能按早期银币上的 X 换算铜币。", refs: ["qin-banliang", "roman-denarius"] },
      { date: "公元前 118—前 113 年", change: "发行五铢并收回地方铸造权", effect: "汉朝把规定重量和实际生产机构都纳入统一安排。", refs: ["han-wuzhu"] }
    ]
  }
};
