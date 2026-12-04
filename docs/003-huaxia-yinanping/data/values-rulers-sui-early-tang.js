window.HISTORY_VALUE.push({
  sources: {
    vsstWen: ["《隋书·高祖纪》上卷", "https://zh.wikisource.org/wiki/隋書/卷01"],
    vsstWenLater: ["《隋书·高祖纪》下卷", "https://zh.wikisource.org/wiki/隋書/卷02"],
    vsstSuiFood: ["《隋书·食货志》户籍、义仓与隋代徭赋", "https://zh.wikisource.org/wiki/隋書/卷24"],
    vsstYang: ["《隋书·炀帝纪》上卷 · 营建东都与开渠", "https://zh.wikisource.org/wiki/隋書/卷03"],
    vsstYangLater: ["《隋书·炀帝纪》下卷 · 征辽与地方起兵", "https://zh.wikisource.org/wiki/隋書/卷04"],
    vsstYou: ["《隋书·恭帝纪》杨侑即位和逊位诏", "https://zh.wikisource.org/wiki/隋書/卷05"],
    vsstWar: ["《隋书》卷八十五 · 宇文化及、王世充列传", "https://zh.wikisource.org/wiki/隋書/卷85"],
    vsst618A: ["《资治通鉴》卷一八五 · 江都、长安和洛阳", "https://zh.wikisource.org/wiki/資治通鑑/卷185"],
    vsst618B: ["《资治通鉴》卷一八六 · 宇文化及杀杨浩", "https://zh.wikisource.org/wiki/資治通鑑/卷186"],
    vsst619: ["《资治通鉴》卷一八七 · 王世充取代皇泰政权", "https://zh.wikisource.org/wiki/資治通鑑/卷187"],
    vsstGaozu: ["《旧唐书·高祖本纪》建唐、平洛阳与武德铸币", "https://zh.wikisource.org/wiki/舊唐書/卷1"],
    vsstOldMoney: ["《旧唐书·食货志》武德钱制", "https://zh.wikisource.org/wiki/舊唐書/卷48"],
    vsstNewMoney: ["《新唐书·食货志》隋末唐初的钱币", "https://zh.wikisource.org/wiki/新唐書/卷054"],
    vsstTaizong: ["《旧唐书·太宗本纪》上卷", "https://zh.wikisource.org/wiki/舊唐書/卷2"],
    vsstTaizongLater: ["《旧唐书·太宗本纪》下卷 · 覆奏与征辽", "https://zh.wikisource.org/wiki/舊唐書/卷3"],
    vsstZhenguan: ["《贞观政要》卷八《刑法》张蕴古案", "https://zh.wikisource.org/wiki/貞觀政要_(四庫全書本)/卷08"],
    vsstTangLaw: ["《旧唐书·刑法志》贞观修律与永徽律疏", "https://zh.wikisource.org/wiki/舊唐書/卷50"],
    vsstGaozong: ["《旧唐书·高宗本纪》上卷", "https://zh.wikisource.org/wiki/舊唐書/卷4"],
    vsstGaozongLater: ["《旧唐书·高宗本纪》下卷", "https://zh.wikisource.org/wiki/舊唐書/卷5"],
    vsstAndong: ["《旧唐书·地理志》安东都护府及迁治", "https://www.shidianguji.com/zh/book/SK0723/chapter/1mjbv1ler944y"],
    vsstWu: ["《旧唐书·则天皇后本纪》立后与参与政事", "https://zh.wikisource.org/wiki/舊唐書/卷6"]
  },
  rulers: [
    {
      id: "sui-wen", era: "sui-tang", dynasty: "sui", order: 10,
      name: "隋文帝杨坚", period: "581—604年在位",
      role: "建立隋朝，统一南北后整顿地方赋役与储粮",
      summary: "从取代北周到平陈，杨坚把更大范围的人口、赋役和粮仓纳入朝廷的管理。",
      sections: [
        {label: "做了什么", text: "581年杨坚代北周建隋。589年，晋王杨广、杨素和韩擒虎等分路平陈。杨坚命州县大索貌阅、核查户口，接受长孙平建议，让各地乡社平时储粟麦，灾年用来赈济。", sources: ["vsstWen", "vsstWenLater", "vsstSuiFood"]},
        {label: "为什么这样做", text: "官府要依据户口办理征收，核查可以发现隐漏和年龄申报不实。关中遇旱，在京师仓储和外地调粮之外，长孙平建议按乡社备粮，给歉收时的就近赈济留下来源。", sources: ["vsstSuiFood"]},
        {label: "影响与限制", text: "核查后，部分原先漏登的人口进入官册，也可能由此承担赋役。平陈后隋廷曾给江南减免，同时当地仍发生起兵。实纳粮和免役情形须按地区与年份分别查看。", sources: ["vsstSuiFood", "vsstWenLater"]}
      ],
      links: [{label: "读隋朝怎样接管南北郡县", href: "#chapter/research-sui-reunification"}]
    },
    {
      id: "sui-yang", era: "sui-tang", dynasty: "sui", order: 20,
      name: "隋炀帝杨广", period: "604—618年在位",
      role: "在位期间主持营建东都、联通运河并多次征高句丽",
      summary: "东都与运渠重组了转运路线，集中征发工役和战事又给地方添上粮运与人力负担。",
      sections: [
        {label: "做了什么", text: "605年，杨广命杨素、杨达、宇文恺营建东都，征发河南诸郡男女开通济渠。其后朝廷开永济渠接向涿郡，并从612年起多次征高句丽，广调兵员与转运人力。", sources: ["vsstYang", "vsstYangLater", "vsstSuiFood"]},
        {label: "为什么这样做", text: "营东都的诏书以关河阻隔、地方情形难以上达为理由。通济渠的走向让黄河和淮河可以接通，配合洛阳一带的仓储调运。征高句丽诏另以边境冲突为出兵理由。", sources: ["vsstYang", "vsstYangLater", "vsstSuiFood"]},
        {label: "影响与限制", text: "运渠能用来运粮，东都役夫及沿途递送木料的州县却承担了劳役。《隋书》称施工仓促且有人员死伤。多线调兵输粮与各地起事相互叠加，各郡遭受的损失有别。", sources: ["vsstSuiFood", "vsstYangLater"]}
      ],
      links: [{label: "看水路怎样连到洛阳与江淮", href: "#story/sui-grand-canal"}]
    },
    {
      id: "sui-you", era: "sui-tang", dynasty: "sui", order: 30,
      name: "隋恭帝杨侑", period: "617—618年在长安在位",
      role: "隋炀帝之孙，李渊入关后拥立的长安皇帝",
      summary: "义宁诏书继续以隋皇帝的名义颁行，军国机务和任官赏罚则归李渊主持的相府。",
      sections: [
        {label: "做了什么", text: "李渊进入大兴城后，拥立原留守京师的代王杨侑，改元义宁，并在名义上尊远在江都的杨广为太上皇。新帝即位时颁大赦，李渊进封唐王，出任大丞相。", sources: ["vsstYou", "vsstGaozu"]},
        {label: "为什么这样做", text: "即位诏称杨侑年幼且原君远行，把拥立写成辅佐隋室的行动。同一时期另一道诏把任官、赏罚及军国事务交给相府。史料能看到李渊如何取得授权，杨侑本人的想法仍难确定。", sources: ["vsstYou", "vsstGaozu"]},
        {label: "影响与限制", text: "大赦列明适用日期和例外，触及长安政权能管辖的司法事务。江都与洛阳仍有各自掌权的人。618年，杨侑在长安逊位，官员按诏改事唐朝，他被封为酅国公。", sources: ["vsstYou", "vsst618A", "vsstGaozu"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《隋书》保留杨侑即位、把军国事务交给相府和逊位的诏辞，可追查名号与权力如何转移。易代诏辞同时承担为交接立理由的作用。", sources: ["vsstYou"]}]
    },
    {
      id: "sui-hao", era: "sui-tang", dynasty: "sui", order: 40,
      name: "杨浩", period: "618年在江都被拥立，随军北移",
      role: "原为秦王，宇文化及杀杨广后扶立的隋宗室",
      summary: "宇文化及以皇后名义立杨浩，出兵和筹粮由宇文一方控制，杨浩随军北移。",
      sections: [
        {label: "做了什么", text: "618年，宇文化及在江都杀杨广，以皇后名义立秦王杨浩为帝。杨浩居别宫，后由卫士看守，官吏来取他签画的敕令。百官不再朝见，军政由宇文化及等人决定。", sources: ["vsstWar", "vsstYou", "vsst618A"]},
        {label: "为什么这样做", text: "杨浩是隋文帝之孙，政变者拥立宗室后仍能以隋的名义颁敕、授官。宇文化及夺取指挥权后率军北返。沿途由军中处理粮运与战事，杨浩很少能影响这些决定。", sources: ["vsstWar", "vsstYou", "vsst618A"]},
        {label: "影响与限制", text: "宇文化及部到彭城遇到水路不通，征夺当地车牛，士兵则背负军械走远路。其军之后在黎阳一带受阻、缺粮，部众陆续离散。到魏县，宇文化及毒杀杨浩，自称许帝。", sources: ["vsst618A", "vsst618B", "vsstWar"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《隋书》记杨浩获准在敕书上画押，《资治通鉴》又写卫士看守、官吏往取签画的经过。史料能落实他的名义职权，实际用兵和粮运须归到宇文化及一方。", sources: ["vsst618A", "vsstWar"]}]
    },
    {
      id: "sui-tong", era: "sui-tang", dynasty: "sui", order: 50,
      name: "皇泰主杨侗", period: "618—619年在洛阳在位",
      role: "洛阳官员拥立的隋皇帝，与唐和其他割据势力并存",
      summary: "洛阳朝廷授官争取李密协防，守军指挥权的争夺最终让王世充取代杨侗。",
      sections: [
        {label: "做了什么", text: "杨广死后，元文都、卢楚与王世充等在洛阳立越王杨侗，改元皇泰。杨侗接受元文都、卢楚的建议，授李密太尉和尚书令。李密接受任命，派兵抵御宇文化及。", sources: ["vsst618A", "vsstWar"]},
        {label: "为什么这样做", text: "宇文化及率军北进，洛阳兵力面对新威胁，招抚李密有助于抵挡其军。王世充以本部将士此前与李密交战、亲属死伤为由，反对让原来的对手取得主导权。", sources: ["vsst618A", "vsstWar"]},
        {label: "影响与限制", text: "李密部将徐世勣在黎阳守粮仓，阻住宇文化及。洛阳内部随后发生兵变，王世充杀元文都和卢楚，接管宫城守卫，后来打败李密。619年他逼杨侗退位，在洛阳建郑。", sources: ["vsstWar", "vsst618A", "vsst619"]}
      ]
    },
    {
      id: "tang-gaozu", era: "sui-tang", dynasty: "tang-early", order: 60,
      name: "唐高祖李渊", period: "618—626年在位",
      role: "由唐王受禅建唐，继续征讨割据并制定武德钱制",
      summary: "李渊在长安建立唐朝，军队和官员继续接管各地，武德年间又推出新的标准铜钱。",
      sections: [
        {label: "做了什么", text: "618年李渊在长安称帝建唐。621年，秦王李世民部击败窦建德、受降王世充。同年朝廷废五铢钱，行开元通宝，制定铜钱轻重尺寸，在洛州、并州等处置钱监。", sources: ["vsstGaozu", "vsstOldMoney", "vsstNewMoney"]},
        {label: "为什么这样做", text: "《新唐书·食货志》记隋末私铸盛行，钱币越铸越轻。规定统一的形制和重量，让官府和交易者有可检验的标准。钱监分置数州，可从多处组织铸造。", sources: ["vsstOldMoney", "vsstNewMoney"]},
        {label: "影响与限制", text: "新钱在武德年间已进入流通，后来私铸仍屡有出现，官颁尺寸难以保证市面每枚钱都一致。洛阳平定后，窦建德旧部刘黑闼再次起兵，战后接管还需继续调兵与设官。", sources: ["vsstOldMoney", "vsstNewMoney", "vsstGaozu"]}
      ],
      links: [{label: "读唐初朝廷与外地行政", href: "#chapter/research-early-high-tang"}]
    },
    {
      id: "tang-taizong", era: "sui-tang", dynasty: "tang-early", order: 70,
      name: "唐太宗李世民", period: "626—649年在位",
      role: "经玄武门之变后继位，在位期间与法司修订律令",
      summary: "贞观修律调整若干刑罚，还给死刑的决定增加了官员反复奏请的程序。",
      sections: [
        {label: "做了什么", text: "626年，李世民经玄武门之变取得继承地位，随后即位。贞观年间，他命房玄龄等与法司增损律令。朝廷还规定死刑先行覆奏，京师与各州所需奏请次数有别。", sources: ["vsstTaizong", "vsstTaizongLater", "vsstTangLaw"]},
        {label: "为什么这样做", text: "《贞观政要》讲太宗盛怒之下处死大理丞张蕴古，事后觉得量刑过重。他要求有关官员再三奏报，给作出和执行死刑决定之间留下复查机会。这是文本用来解释覆奏的一个案例。", sources: ["vsstZhenguan", "vsstTangLaw"]},
        {label: "影响与限制", text: "对面临死刑的人，多次奏报留下重新核查的机会，判决仍由朝廷裁断。645年唐军征高句丽，太宗最终从安市城一带撤军，边地征兵、运输与补给的负担仍在。", sources: ["vsstTaizongLater", "vsstTangLaw"]}
      ],
      links: [{label: "看贞观年间怎样议政", href: "#story/tang-zhenguan"}]
    },
    {
      id: "tang-gaozong", era: "sui-tang", dynasty: "tang-early", order: 80,
      name: "唐高宗李治", period: "649—683年在位",
      role: "任命群臣修撰律疏，武皇后后来深度参与朝政",
      summary: "永徽律疏给审案者提供条文解释，武皇后也在高宗后期参与诸司奏报的裁决。",
      sections: [
        {label: "做了什么", text: "高宗初年召解律官解释律文，长孙无忌、李勣等参撰的三十卷《律疏》于653年颁行。655年他废王皇后，立武氏为皇后。后来武皇后参与处理尚书诸司等的奏报。", sources: ["vsstGaozong", "vsstTangLaw", "vsstWu"]},
        {label: "为什么这样做", text: "诏书指出律学缺少统一释义，明法考试也没有共同依据，命中书、门下审核解释。《旧唐书》又把武皇后后来参与批阅奏报与高宗常患风疾相连。", sources: ["vsstTangLaw", "vsstWu"]},
        {label: "影响与限制", text: "《刑法志》说审案官获得可援引的解释，各州案件的实际结果仍需地方材料核对。李勣等攻破平壤后，唐在当地设安东都护府，任用当地首领为州县官，后来又迁治。", sources: ["vsstTangLaw", "vsstGaozongLater", "vsstAndong"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《刑法志》分写永徽三年下诏征集律文解释和四年十月进书、颁行。通行的《唐律疏议》对应这个编纂传统，具体解释由多名官员共同撰定。", sources: ["vsstTangLaw"]}]
    }
  ]
});
