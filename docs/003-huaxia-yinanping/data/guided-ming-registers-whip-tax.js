window.HISTORY_GUIDED.push({
  sources: {
    mhRegisterRules: ["《明史·食货志一》｜赋役黄册、鱼鳞图册与万历清丈", "https://zh.wikisource.org/wiki/明史/卷77"],
    mhYellowRegister: ["徽州税文化博物馆｜祁门黄福祥、黄天仁户黄册底籍", "https://www.chinatax.gov.cn/chinatax/c103143/c5251301/content.html"],
    mhFishRegister: ["徽州税文化博物馆｜万历九年鱼鳞清册图版", "https://www.chinatax.gov.cn/chinatax/c103143/c5251302/content.html"],
    mhGrainDelivery: ["《大明会典》｜粮长、里长、甲首催粮与仓库收讫勘合", "https://www.shidianguji.com/mid-page/7557850955724537865"],
    mhMingService: ["《明史·食货志二》｜里甲差役、匠役与一条鞭法", "https://zh.wikisource.org/wiki/明史/卷78"],
    mhGarrison: ["《明史·兵志一》｜卫所军籍、屯种与守卫", "https://zh.wikisource.org/wiki/明史/卷90"],
    mhMilitaryReplacement: ["《大明会典》卷一百三十七｜军士缺伍时核验、补役", "https://www.shidianguji.com/zh/book/CADAL02088024/chapter/1lddggvku2n7k"],
    mhArmyHousehold: ["蒋宏达《明代后期里甲分化与军户分户》｜录如皋黄册蒋垒条", "https://sghexport.shobserver.com/html/toutiao/2023/08/01/1087575.html"],
    mhArtisans: ["《大明会典》卷一百八十九｜轮班匠与班匠征银", "https://www.shidianguji.com/zh/book/CADAL02088024/chapter/1lddgk9it0xsf"],
    mhShanxi: ["《明神宗实录》卷二百｜万历十六年山西行一条鞭", "https://www.shidianguji.com/book/LS0026/chapter/1k6q5eele9zxh"],
    mhCixi: ["《天启慈溪县志》卷三｜民户民田按亩科银、科米", "https://www.shidianguji.com/book/NGJ89241199901870225050/chapter/1lmwbq08yl267"],
    mhTributeGrain: ["《明神宗实录》卷一百二十八｜万历十年漕粮本色与改折规定", "https://www.shidianguji.com/book/LS0026/chapter/1k6q5d3wb0wmr"]
  },
  cards: [
    {
      id: "guided-ming-registers-whip-tax",
      era: "ming",
      gapId: "gap-law-in-practice-by-locality",
      topic: "黄册与粮银",
      follows: "guided-yuan-household-tax-service",
      layout: "flow",
      title: "从黄册到纳粮服役",
      period: "明朝 · 从洪武编册到万历并征",
      lead: "沿着一户人、一块田和一笔税粮，看明代怎样查户、查田、派役。",
      summary: "明朝沿用民、军、匠等役籍。官府按户登记人口和赋役，再按一块块田登记面积与业主。",
      notice: "从明初条文和各地册籍，可以看到编册、征收和折银办法怎样随时间、地方而变。",
      steps: [
        {
          label: "按户造黄册",
          title: "一家几口、有哪些产业",
          brief: "住户申报人口、田产和税粮的增减，里甲汇报，县里核对。洪武十四年定编黄册，按例十年一造。",
          role: "申报增减的各户、汇报的里甲与核对册籍的州县",
          evidenceLabel: "看祁门黄册底籍与四柱记账",
          detail: "万历年间徽州祁门黄福祥、黄天仁户的黄册底籍，保存了几次编册形成的记录。账分旧管、新收、开除、实在四栏，能对照上次有多少、增加或减少多少和这次剩多少。按规定，报户部的那一份用黄纸作封面，地方另存副本。",
          sources: ["mhRegisterRules", "mhYellowRegister"]
        },
        {
          label: "按田绘图册",
          title: "每块田有号，四边有界",
          brief: "丈量后逐块编号，写面积、地名、四边边界和业主。田块画在册上，像一片片鱼鳞。",
          role: "丈量、登记田块的人员与申报田产的业户",
          evidenceLabel: "看万历九年鱼鳞清册图版",
          detail: "《明史》记1387年朝廷派人分赴州县丈量田地、编田字号。1581年鱼鳞清册实物可见田块的四至、土名、面积和业主。田地典卖时，官府还须更新册籍，以免原业主卖了田还要交税。",
          sources: ["mhRegisterRules", "mhFishRegister"]
        },
        {
          label: "里甲催粮派役",
          title: "照册轮值，按额催粮",
          brief: "各户按册备粮，轮到当值的户要催粮、办差。设粮长的地方，由粮长核点粮数、督办送仓。",
          role: "轮值里长、甲首、粮长、纳粮户与仓吏",
          evidenceLabel: "看里甲轮值和粮到仓后的凭据",
          detail: "明初规定一百一十户编一里，十个丁粮较多的户轮做里长，其余户分十甲，十年轮一周。轮值户要催办钱粮、承办地方差事。《大明会典》记粮长督里长、里长督甲首、甲首催各户备粮。粮到仓后，仓吏在勘合上记已收数量并盖印。",
          sources: ["mhRegisterRules", "mhGrainDelivery", "mhMingService"]
        }
      ],
      comparisons: [
        {
          title: "军户和匠户，各服什么役",
          items: [
            {
              label: "军户 · 到卫所服军役",
              brief: "军籍由家户承续，出丁赴指定卫所守卫、操练，部分军士还种屯田。",
              detail: "正军缺伍时，先查在营军丁和家属能否补役，必要时再查原籍。1572年如皋黄册把从叔父户分出的军户蒋垒排作次年甲首，卫所军役的记录仍记在叔父户下。一户也可能同时牵涉军役和里甲差事。",
              evidenceLabel: "看军士补役与如皋军户分户",
              sources: ["mhGarrison", "mhMilitaryReplacement", "mhArmyHousehold"]
            },
            {
              label: "匠户 · 住坐或轮班做工",
              brief: "住坐匠在指定工场按期上工，轮班匠到期赴官作坊。后来轮班役已有交银的办法。",
              detail: "《明史》记住坐匠按月上工，轮班则按工种和路程等排班。成化二十一年（1485），朝廷准愿意交银的轮班匠以银代班。嘉靖四十一年（1562）又定轮班匠由各地征银汇解。班匠银早于万历的一条鞭法推广。",
              evidenceLabel: "看住坐、轮班和班匠银条文",
              sources: ["mhMingService", "mhArtisans"]
            }
          ]
        },
        {
          title: "一条鞭法，为什么改、改了交什么",
          items: [
            {
              label: "为什么改 · 归并分散的赋役",
              brief: "旧税役名目多、分头催收，轮役户还可能垫付。改革让州县归并核算，部分差事改由官府收银雇人。",
              detail: "嘉靖、隆庆年间已有地方试行。《明史》把张居正推动清丈后的1581年记为推广节点。1588年，山西获准把税粮、马草酌定为银额，分期征收，既简化名目，也防止经办的人把税额暗摊给别户。各地归并和分摊的办法有差别。",
              evidenceLabel: "看一条鞭法条文及地方试行",
              sources: ["mhMingService", "mhRegisterRules", "mhShanxi"]
            },
            {
              label: "怎么交 · 本色粮和折色银",
              brief: "按本色征的田赋仍交米麦，例如部分漕粮。按折色征的田赋和不少役费，按当地定额交银。",
              detail: "《天启慈溪县志》在民户民田项下，同时列每亩应缴的米和银。1582年朝廷议次年漕粮，按灾情把不同比例的漕粮折银，丰收米贱、愿交本色的地方仍可运粮。对种粮人家来说，交银的部分还得另外备银。",
              evidenceLabel: "看慈溪按亩征米银和漕粮折银诏令",
              sources: ["mhCixi", "mhTributeGrain"]
            }
          ]
        }
      ],
      limits: "黄册底籍和鱼鳞清册记录的是登记，征收条文规定的是应缴和应役。要知道某户当年实际交了多少粮银、出了几次工，还要找当地实征册、收据和役簿。",
      links: [
        { label: "明初怎样重建户籍和地方治理", href: "#chapter/research-ming-state-and-registers" },
        { label: "御器厂、民窑与手工业知识", href: "#chapter/expansion-ming-workshops-and-craft-knowledge" },
        { label: "张居正改革与一条鞭法", href: "#story/ming-zhang-juzheng" }
      ]
    }
  ]
});
