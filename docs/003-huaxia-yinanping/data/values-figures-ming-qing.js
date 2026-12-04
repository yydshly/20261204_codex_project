window.HISTORY_VALUE.push({
  sources: {
    vfmqZheng: ["福州市人民政府｜长乐《天妃灵应之记》实物和纪年","https://www.fuzhou.gov.cn/zgfzzt/zjrc/mdfc/lswh/201405/t20140516_129397.htm"],
    vfmqXu: ["《明史》卷二五一《徐光启传》","https://zh.wikisource.org/wiki/明史/卷251#徐光啟"],
    vfmqEuclid: ["故宫博物院｜清宫所藏《几何原本》精写本及译者","https://www.dpm.org.cn/ancient/mingqing/142246.html"],
    vfmqPorcelain: ["《故宫学刊》｜引唐英奉诏呈《陶冶图说》奏折","https://www.dpm.org.cn/ceramics/talk/254672.html"],
    vfmqLin: ["《清史稿》卷三六九《林则徐传》","https://zh.wikisource.org/wiki/清史稿/卷369"],
  },
  figures: [
    {
      id: "zheng-he",
      era: "ming",
      name: "郑和",
      period: "十五世纪初明朝永乐、宣德时期",
      role: "主持多次赴印度洋的官船航行",
      summary: "他和其他领队奉诏承担外交与航海任务。要让大船队反复出海，须有翻译、船工、补给和停泊安排。",
      sections: [
        { label: "做了什么", text: "奉命率官船出使，船队经多处东南亚、印度洋港口。长乐碑把第七次下西洋前的祈报、前几次航程和部分到访地写下来。", sources: ["lateVoyageTeam","vfmqZheng"] },
        { label: "普通人的变化", text: "从造船、候风到沿途交易和交涉，船员、译者和港口办事人员做不同工作。碑记保存出航活动和主持人，船工日常报酬还要查其他簿册。", sources: ["lateVoyageTeam","vfmqZheng"] },
        { label: "留下什么", text: "各地碑刻与记录让航路可以从不同语言辨认。朝廷外交的船队暂时停航后，港口居民和商人仍有各自的贸易路线。", sources: ["lateVoyageTeam","lateVoyages"] },
      ],
      evidence: [
        { kind: "器物与考古证据", text: "长乐《天妃灵应之记》有宣德年间立碑纪年和航海叙事。碑反映主持者的记述与祭祀语境，不能用来穷尽每航次获利或人员损失。", sources: ["vfmqZheng"] },
      ],
      links: [
        { label: "看郑和船队及随行分工", href: "#story/ming-zheng-he" },
        { label: "看明代海上贸易和规则", href: "#chapter/research-ming-maritime-trade" },
      ]
    },
    {
      id: "zhang-juzheng",
      era: "ming",
      name: "张居正",
      period: "明万历初年",
      role: "以考成、清丈与赋役调整整顿政务",
      summary: "万历初主政时要求按期限查办公务，并推动清丈。政策能否在县里减繁、如何折银，仍要看各地原有负担。",
      sections: [
        { label: "做了什么", text: "通过考成法要求核实公文期限和处理结果，推动官员清丈、整顿赋役。明代折银改革在各地陆续出现，中央推进与地方纳税办法不完全同一。", sources: ["lateZhang","mhRegisterRules","mhMingService"] },
        { label: "普通人的变化", text: "缴税时可能须卖粮换银，也有地方仍交本色粮。里甲、粮长、州县和城镇兑换者都有可能影响百姓最终付多少。", sources: ["mhCixi","mhTributeGrain"] },
        { label: "留下什么", text: "考成和清丈材料显示朝廷怎样把治理目标落实到地方数目与期限。张居正死后受到清算，部分做法和地方记录的延续要按地点与税目另查。", sources: ["lateZhang","mhRegisterRules"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《明史》食货志可核清丈、黄册与税役安排；地方赋役项目需与朝廷概括分开读。", sources: ["mhRegisterRules","mhMingService","mhCixi"] },
      ],
      links: [
        { label: "看张居正与明代收税", href: "#story/ming-zhang-juzheng" },
        { label: "看一条鞭法下怎么交粮银", href: "#reading/guided-ming-registers-whip-tax" },
      ]
    },
    {
      id: "xu-guangqi",
      era: "ming",
      name: "徐光启",
      period: "1562—1633年",
      role: "译算学、考农政与参与历局",
      summary: "他把不同来源的数学和农业知识写进可学习的文本，也用技术讨论农事、历法和国家事务。",
      sections: [
        { label: "做了什么", text: "与利玛窦合作翻译《几何原本》前六卷，后来主持或参与历法工作，并整理农事、水利等经验。著作靠口述、校订和刊刻才传到读者。", sources: ["vfmqXu","vfmqEuclid"] },
        { label: "普通人的变化", text: "《农政全书》汇集耕作、水利和救荒知识。能当作可查技术的手册，某地农户有没有读到并改变种植办法，还需见地方推广与种植记载。", sources: ["vfmqXu"] },
        { label: "留下什么", text: "《几何原本》汉译所用部分术语长期流传。《农政全书》在他去世后整理、进呈与刊刻，编录者和后来印本也参与了知识传播。", sources: ["vfmqXu","vfmqEuclid"] },
      ],
      evidence: [
        { kind: "器物与考古证据", text: "故宫所藏内府精写本反映后来收藏和抄传。判断最初版本和翻译流程，须读明刊本及译者序文。", sources: ["vfmqEuclid","vfmqXu"] },
      ],
      links: [
        { label: "看晚明工坊与知识怎样传播", href: "#chapter/expansion-ming-workshops-and-craft-knowledge" },
      ]
    },
    {
      id: "tang-ying",
      era: "qing",
      name: "唐英",
      period: "清代雍正、乾隆时期",
      role: "监督御窑并记录制瓷工序",
      summary: "督陶官既要同官署交代质量与数量，又要跟窑场工人把实际工序衔接起来。",
      sections: [
        { label: "做了什么", text: "唐英任与景德镇窑务有关官职，督造御器。乾隆年间奉旨为《陶冶图》作说明，把成套制瓷程序解释给朝廷。", sources: ["lateTangYing","vfmqPorcelain"] },
        { label: "普通人的变化", text: "从采料、制坯、画样、配釉到烧成，各工位有不同工具。文字和图像能看分工，不足以自动读出每一工位的工作时间和所得。", sources: ["vfmqPorcelain","lateTangYing"] },
        { label: "留下什么", text: "图说使制瓷知识可以用图样和文字复核，宫廷存器则能辨认实际造出的部分器物。民窑和御窑的工作条件仍应对照。", sources: ["vfmqPorcelain","latePorcelain"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "唐英奏折保留编写缘由，《陶冶图说》给出工序。图文有宫廷选编视角，地方生产和工资还需其他档案。", sources: ["vfmqPorcelain"] },
      ],
      links: [
        { label: "看唐英和景德镇御窑", href: "#story/qing-tang-ying" },
      ]
    },
    {
      id: "lin-zexu",
      era: "late-qing",
      name: "林则徐",
      period: "1785—1850年，重点1838—1840年",
      role: "执行广东禁烟并经手对外交涉",
      summary: "他奉道光命赴广东严查鸦片。理解虎门销烟还要看广州口岸、英国决策和随后战争各自的行动。",
      sections: [
        { label: "做了什么", text: "在广东要求商人交出鸦片并组织销毁，对人员与货物流动加强管制，同时面对英国商务监督及洋商的反应。", sources: ["vfmqLin","lateTreatyNanjing"] },
        { label: "普通人的变化", text: "查缴影响口岸商人和经手的通事、差役、码头工。战争扩大后，沿海居民的动员与迁逃另要地方材料。单看销烟数字无法估计所有家庭的负担。", sources: ["vfmqLin","bgBritishDebate"] },
        { label: "留下什么", text: "清方禁烟史料与英国议会争论、战争后的条约并读，可以解释为何一个口岸的禁烟最后走到军事施压和赔款条款。", sources: ["vfmqLin","bgBritishDebate","bgTreaty1842"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《清史稿》以清廷官员仕宦为线，英国议会发言记录对英方决策的辩论。官员报告、议会辩论和条款各有用途。", sources: ["vfmqLin","bgBritishDebate","bgTreaty1842"] },
      ],
      links: [
        { label: "看虎门销烟与第一次鸦片战争", href: "#story/late-first-opium-war" },
      ]
    },
  ],
});
