window.HISTORY_GUIDED.push({
  sources: {
    fsReturnHome: ["《五代会要》卷二十五·逃户｜955年后周返乡复业敕", "https://zh.wikisource.org/zh-hant/五代會要/卷二十五#逃戶"],
    fsZhouGroups: ["《五代会要》卷二十五·团貌｜百户成团与耆长核田", "https://zh.wikisource.org/zh-hant/五代會要/卷二十五#團貌"],
    fsZhouRegisters: ["《旧五代史·食货志》｜后周检定民租、使臣复报户数", "https://zh.wikisource.org/wiki/舊五代史/卷146"],
    fsWuyueRegisters: ["《续资治通鉴长编》卷十九｜吴越向宋交接图籍和库钥", "https://zh.wikisource.org/zh-hans/續資治通鑑長編/卷019"],
    fsFiveTaxTerms: ["《五代会要》卷二十五·租税｜后唐按各地农时议定税期", "https://zh.wikisource.org/zh-hant/五代會要/卷二十五#租稅"],
    fsSongTax: ["《宋史·食货志》赋税｜州县制税籍、夏秋输税", "https://zh.wikisource.org/zh-hant/宋史/卷174"],
    fsQingyang: ["《建炎以来系年要录》卷一六五｜黄子游比较青阳与邻县旧税额", "https://zh.wikisource.org/zh-hant/建炎以來繫年要錄/卷165"],
    fsService: ["《宋史·食货志》役法上｜差役、开封府试行募役与地方争议", "https://zh.wikisource.org/zh-hans/宋史/卷177"],
    fsHouseholdCategories: ["施添福研究｜引《宋会要辑稿》和宋人笔记说明主户、客户", "https://ir.lib.nycu.edu.tw/bitstream/11536/123225/1/1.pdf#page=12"],
    fsGuestSalt: ["石介《徂徕集·录微者言》｜东南无田客户及干食盐钱", "https://zh.wikisource.org/zh/徂徠集_(四庫全書本)/卷08"],
    fsGuestTaxShift: ["《宋史·刘师道传》｜川陕部分豪户把租调负担转给旁户", "https://zh.wikisource.org/wiki/宋史/卷304#劉師道"],
    fsBaojia: ["《宋史·兵志》保甲｜京畿定保丁时的主户和客户", "https://zh.wikisource.org/wiki/宋史/卷192#保甲"],
    fsReformRollout: ["《续资治通鉴长编》卷二二七｜1071年颁行募役法", "https://www.diancangwang.cn/lishizhuanji/ae780eba438c/c5a5b8e9256d.html"],
    fsLocalServiceFees: ["黄敏捷《文史哲》｜各地征收役钱的起征线和算法", "https://www.lhp.sdu.edu.cn/info/1127/2309.htm"]
  },
  cards: [
    {
      id: "guided-five-song-tax-service",
      eras: ["five-dynasties", "song-liao-jin"],
      gapId: "gap-wartime-households",
      topic: "田税与差役",
      follows: "guided-sui-tang-fields-tax",
      layout: "flow",
      title: "从查户田到纳税服役",
      period: "五代十国至宋 · 从后周复业到熙宁募役",
      lead: "从战后返乡、重查户田，到宋代按户纳税和出钱雇役。",
      summary: "晚唐定下的夏秋两税延续下来。战后要重查人和田，宋代还要按户分派地方差役。",
      notice: "后周诏令、南方州县记载与宋代役法来自不同地点和年代。",
      steps: [
        {
          label: "复业查户",
          title: "回村时，旧田可能已有人种",
          brief: "后周准他户承佃逃户的田并纳税，原户回来按期限取回部分田。后来官府分赴各州查户田。",
          role: "返乡复业的人、接手耕种的承佃户与查户官员",
          evidenceLabel: "看返乡还田、后周查户和吴越交籍",
          detail: "955年正月诏令规定，原户三年内返乡，被承佃的田还一半，超过三年但在五年内还三分之一。958年后周令乡村约百户为一团，选三大户为耆长，核调田亩增减。次年使臣汇报查到的户数。978年吴越归宋，钱惟治把兵民图籍和库仓钥匙交给宋官范旻。",
          sources: ["fsReturnHome", "fsZhouGroups", "fsZhouRegisters", "fsWuyueRegisters"]
        },
        {
          label: "核田收税",
          title: "县造税簿，州复核后收税",
          brief: "五代沿用夏秋两税，有地方按农时定税期。宋代县里把田亩、应交税物等写进税籍，送州核对。",
          role: "报田、交税的户，与造簿、复核的州县官吏",
          evidenceLabel: "看五代均税、宋代税籍和南唐旧额",
          detail: "958年后周派艾颖等三十四人重核田租，《均田图》用来调匀田税。宋代夏秋税有粮、帛或钱，税物依地方和项目而异。南宋黄子游报告，青阳县上等田每亩纳三斗，远高于邻县。他追查到这项税额沿用了南唐时的旧额。",
          sources: ["fsFiveTaxTerms", "fsZhouRegisters", "fsSongTax", "fsQingyang"]
        },
        {
          label: "按户差役",
          title: "户等还决定谁接哪种差事",
          brief: "州县按家产定户等，再分派差役。里正、户长可催税，衙前要管仓库、押运官物。",
          role: "按等轮差的乡户、经办公务的役人",
          evidenceLabel: "看州县旧差役的分工",
          detail: "宋代把乡村应役户按家产划等，按等第分轻重。衙前要看管官物或押运，有时还要赔补短少。户长、乡书手负责催办赋税，耆长、弓手和壮丁负责追捕盗贼等事务。一个称呼所指的具体差事会随地区、时期调整。",
          sources: ["fsService"]
        }
      ],
      comparisons: [
        {
          title: "主户和客户，各向谁交什么",
          items: [
            {
              label: "乡村主户 · 有自家田产",
              brief: "按自家田产向官府交夏秋两税。编入应役户的，还会按户等轮差。",
              detail: "乡村主户也叫税户。小户可能自耕，大户可以把地租出去。常规田赋根据田产记入官簿，征收有粮、帛、钱等。轮差看的还有户等和当地役例，家产较多的户往往先承担仓库、押运等重役。",
              evidenceLabel: "看有产户的田税和轮差",
              sources: ["fsHouseholdCategories", "fsSongTax", "fsService"]
            },
            {
              label: "乡村客户 · 多无自家田产",
              brief: "佃种时向田主交租。常规职役主要由主户轮差，客户也可能另担地方税或保甲。",
              detail: "北宋石介曾记东南无地客户向官府缴干食盐钱。川陕也有豪户把官府税役负担转给佃客的记载。熙宁初京畿按保甲法编户，主户、客户有两丁以上，都要选一人为保丁，承担巡警等事务。",
              evidenceLabel: "看客户缴盐钱和当保丁的例子",
              sources: ["fsHouseholdCategories", "fsGuestSalt", "fsGuestTaxShift", "fsBaojia"]
            }
          ]
        },
        {
          title: "王安石推行免役法后，谁出钱",
          items: [
            {
              label: "为什么改 · 重役会拖累生计",
              brief: "衙前等重役耗时，还可能赔钱。王安石推动改用役钱，由官府付工钱、招人办差。",
              detail: "官员吴充指出，有人为避重役不敢多耕，或把一家分开登记。宋神宗与王安石推动募役，也让部分从前免役的有产户分担役费。开封府界先试，熙宁四年（1071）颁法推及各路。耆长、壮丁等部分轻役仍可轮差。",
              evidenceLabel: "看改法的理由和试行经过",
              sources: ["fsService", "fsReformRollout"]
            },
            {
              label: "怎么分摊 · 免役钱与助役钱",
              brief: "原应役户按户等交免役钱。部分原免役的官户、女户、寺观和城镇户交助役钱。各地免缴门槛有别。",
              detail: "开封方案中乡户四、五等免交，列入征收的官户、女户、寺观和未成丁户等减半。是否摊到贫户或租居客户，要看当地征收范围。法定宽剩钱上限是雇役费用的两成，用于应付灾年欠缴。东明县有民户申诉户等被抬高，朝廷要求复核。",
              evidenceLabel: "看开封试行、加收上限和东明申诉",
              sources: ["fsService", "fsLocalServiceFees"]
            }
          ]
        }
      ],
      limits: "夏秋田税、付给田主的佃租和免役法的役钱各有账目。史书写的是若干地方的条文与案例，要知道某户实缴多少，还要查本县的税簿、役簿或租契。",
      links: [
        { label: "五代十国的并立与交接", href: "#chapter/research-five-dynasties-ten-kingdoms" },
        { label: "北宋新法与地方治理", href: "#chapter/research-northern-song-liao-xixia" },
        { label: "南宋与金的战后财政", href: "#chapter/research-southern-song-jin" },
        { label: "后周怎样疏浚汴口通粮船", href: "#environment/environment-later-zhou-bian-huai" }
      ]
    }
  ]
});
