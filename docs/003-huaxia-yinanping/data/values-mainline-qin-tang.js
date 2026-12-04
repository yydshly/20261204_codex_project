window.HISTORY_VALUE.push({
  rulerGroups: {
    sui: "隋朝",
    "tang-early": "唐前期与武周",
    "tang-middle": "唐中期",
    "tang-late": "唐后期",
  },
  threads: [
    {
      id: "qin-han",
      question: "秦亡以后，汉为什么还要沿用秦的县乡？",
      steps: [
        { label: "当时局势", brief: "王朝更替，县务还得办", text: "秦统一后用郡县接管原六国地区，里耶留有迁陵县处理日常事务的文书。秦亡和楚汉战争又让人口离散。刘邦取得天下后，面前的难题是怎样让县重新有人办事，让居民回家复业。", sources: ["vfQinAnnals", "rmLiye", "vfHanGaoDown"] },
        { label: "谁来选择", brief: "秦推郡县，汉让郡国并行", text: "《史记》记秦始皇采纳李斯的意见，以郡县治理新占地。秦末萧何收存秦律令图书。刘邦保留县乡体系，又要安置盟友和宗室，选择让中央直辖郡和诸侯王国并行。", sources: ["vfQinAnnals", "vfHanGaoDown", "vqhXiaoHe", "vqhHanKings"] },
        { label: "怎样执行", brief: "乡造各册，县廷凭册核收", text: "秦的户版记人，粮券记乡和县仓交接。汉初律文要求户籍、田地和田租簿分开上呈县廷，并用印封存。长沙国临湘县的租簿还扣出免租田再计应纳额，能看到王国辖县也在运用这套办法。", sources: ["qhHouseholdBoard", "qhGrainPair", "qhHanRegisters", "qhHanTaxLedger"] },
        { label: "影响与代价", brief: "县乡能办事，封国须制衡", text: "有了名册，可以查人、查田，也能安排减免和征调。王国保有地方资源，景帝削藩后发生七国之乱，武帝又调整分封办法。汉继承了县乡治理的办法，中央与王国的边界则多次改变。", sources: ["qhHanTaxLedger", "vqhHanJing", "vqhHanKings", "vqhZhuFu"] },
      ],
      angles: [
        { label: "官场", text: "看景帝和晁错为何推动削藩，以及朝廷怎样收回部分王国权力。", href: "#ruler/han-jing-di" },
        { label: "战事", text: "刘邦怎么靠盟友作战、靠关中输粮，解释了战后为何还要安置诸侯。", href: "#story/chu-han-struggle" },
        { label: "经济", text: "到武帝时，边防长期用钱，盐铁、铸币和运输都进入筹费安排。", href: "#ruler/han-wudi" },
        { label: "农业与民生", text: "用户版、田租简和徭役条文对照一家人如何入籍、纳租和出工。", href: "#life/qin-han" },
      ],
      links: [
        { label: "秦始皇为何选郡县", href: "#ruler/qin-shihuang" },
        { label: "刘邦怎样恢复县务", href: "#ruler/han-gaozu" },
        { label: "汉文帝为何减免田租", href: "#ruler/han-wen-di" },
      ],
      bridge: { label: "接着读三国两晋南北朝", text: "当战乱让户口随人迁移，原籍和居住地又怎样重新对上？", href: "#thread/three-jin-north-south" },
    },
    {
      id: "sui-tang",
      question: "百姓迁了家，唐德宗为什么要重做税册？",
      steps: [
        { label: "当时局势", brief: "旧籍跟不上迁居和换田", text: "按旧籍征收，已经越来越难找到记录上的人和田。安史之乱又带来流散、军粮转运和额外征收。县里一面要筹钱粮，一面碰到人已迁走、财产已易手的情形。", sources: ["stYangYan", "rmTongguan", "stTwoTaxEdict"] },
        { label: "谁来选择", brief: "德宗采纳杨炎的两税法", text: "宰相杨炎建议先核州县及中央的支出，再重新安排税额，把多项征收归入两税。唐德宗于780年批准。改革要让账上的征收对象贴近实际居住人口，同时要满足朝廷和各地的开支。", sources: ["stYangYan", "stTwoTaxEdict"] },
        { label: "怎样执行", brief: "按现居编户，夏秋两纳", text: "寄居户也在实际居住地入税册。地方按户等分摊部分钱额，田税另有田额依据。夏秋分别缴纳，钱额还能依法折纳布帛。县里要核实财产、田亩与缴纳品类，才能落实政令。", sources: ["stTwoTaxEdict", "stYangYan", "stLuZhi"] },
        { label: "影响与代价", brief: "能按现居征，仍要看折价", text: "按现居造册可以把迁居后的户重新列进账里。陆贽后来指出，同样的钱额，在绢价下跌后可能要交更多匹绢。改法解决了一部分登记和征收问题，实际负担还受户等、折价与地方执行影响。", sources: ["stTwoTaxEdict", "stLuZhi"] },
      ],
      angles: [
        { label: "官场", text: "看杨炎提出怎样重算税，陆贽后来为什么又指出折绢问题。", href: "#reading/guided-sui-tang-fields-tax" },
        { label: "战事", text: "玄宗为什么让边将兼三镇，潼关守住数月后又为什么催出战。", href: "#chapter/research-an-lushan-outbreak" },
        { label: "经济", text: "军费、漕粮与财政相连，战后还要重新组织粮往哪里运。", href: "#chapter/research-middle-late-tang" },
        { label: "农业与灾害", text: "田税依赖收成，德宗朝旱蝗怎样给粮价、赈济和农户再加一层压力。", href: "#environment/environment-tang-dezong-famine" },
      ],
      links: [
        { label: "隋朝统一后怎样查户", href: "#chapter/research-sui-reunification" },
        { label: "唐太宗为何要求死刑再复奏", href: "#ruler/tang-taizong" },
        { label: "看西州官吏怎样查一个改道案", href: "#chapter/research-tang-passport-case" },
        { label: "安史之乱时兵与粮从哪里来", href: "#perspective/perspective-tang-war-grain-and-frontier" },
        { label: "战后为何留用降将，收权又为何反复", href: "#chapter/research-tang-court-and-military-towns" },
        { label: "横着比秦、唐、民国的地方办事", href: "#reading/read-local-officials-in-records" },
      ],
      bridge: { label: "接着读五代十国", text: "政权更换、人口离散之后，县里又要重新认人、认地，先让谁回乡复业？", href: "#thread/five-dynasties" },
    },
  ],
});
