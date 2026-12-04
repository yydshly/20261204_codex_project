window.HISTORY_VALUE.push({
  sources: {
    vrsnTaizu: ["《宋史》卷2 · 收整兵权与通判办州务","https://zh.wikisource.org/wiki/宋史/卷002"],
    vrsnTaizuEnd: ["《宋史》卷3 · 收取南方州县","https://zh.wikisource.org/wiki/宋史/卷003"],
    vrsnOfficials: ["《宋史》卷167 · 通判职掌","https://zh.wikisource.org/wiki/宋史/卷167"],
    vrsnTaizong: ["《宋史》卷4 · 吴越纳土、灭北汉与北伐","https://zh.wikisource.org/wiki/宋史/卷004"],
    vrsnZhenzong: ["《宋史》卷7 · 真宗亲赴澶州","https://zh.wikisource.org/wiki/宋史/卷007"],
    vrsnTreaty: ["《续资治通鉴长编》卷五十八 · 澶渊誓书","https://zh.wikisource.org/wiki/續資治通鑑長編/卷058"],
    vrsnSeal: ["《宋史》卷8 · 修礼与封禅","https://zh.wikisource.org/wiki/宋史/卷008"],
    vrsnRen: ["《宋史》卷10 · 庆历政务与宋夏交涉","https://zh.wikisource.org/wiki/宋史/卷010"],
    vrsnFan: ["《宋史》卷314 · 范仲淹传","https://zh.wikisource.org/wiki/宋史/卷314"],
    vrsnYing: ["《宋史》卷13 · 濮议与英宗朝政务","https://zh.wikisource.org/wiki/宋史/卷013"],
    vrsnSima: ["《宋史》卷336 · 司马光与通鉴书局","https://zh.wikisource.org/wiki/宋史/卷336"],
    vrsnShen: ["《宋史》卷14 · 熙宁设三司条例司","https://zh.wikisource.org/wiki/宋史/卷014"],
    vrsnWang: ["《宋史》卷327 · 王安石传","https://zh.wikisource.org/wiki/宋史/卷327"],
    vrsnFood: ["《宋史》卷177 · 食货志·役法","https://zh.wikisource.org/wiki/宋史/卷177"],
    vrsnZheEarly: ["《宋史》卷17 · 元祐更张","https://zh.wikisource.org/wiki/宋史/卷017"],
    vrsnZhe: ["《宋史》卷18 · 绍圣政务","https://zh.wikisource.org/wiki/宋史/卷018"],
    vrsnZhang: ["《宋史》卷471 · 章惇传","https://zh.wikisource.org/wiki/宋史/卷471"],
    vrsnCai: ["《宋史》卷472 · 蔡京传","https://zh.wikisource.org/wiki/宋史/卷472"],
    vrsnHuiEarly: ["《宋史》卷20 · 徽宗朝官学与政务","https://zh.wikisource.org/wiki/宋史/卷020"],
    vrsnHui: ["《宋史》卷22 · 燕事、金兵与内禅","https://zh.wikisource.org/wiki/宋史/卷022"],
    vrsnQin: ["《宋史》卷23 · 靖康守城与朝局","https://zh.wikisource.org/wiki/宋史/卷023"],
    vrsnLi: ["《宋史》卷358 · 李纲传","https://zh.wikisource.org/wiki/宋史/卷358"],
    vrsnGao: ["《宋史》卷24 · 高宗即位","https://zh.wikisource.org/wiki/宋史/卷024"]
  },
  rulerGroups: {"northern-song": "北宋"},
  rulers: [
    {
      id: "song-north-taizu", era: "song-liao-jin", dynasty: "northern-song", order: 10,
      name: "宋太祖赵匡胤", period: "960—976年在位",
      role: "由后周禁军将领成为宋朝开国皇帝",
      summary: "接收后周官署之后，赵匡胤逐步把军镇兵权和州县收入转入朝廷掌握，也先后接管南方多地。",
      sections: [
        {label: "做了什么", text: "陈桥兵变后受后周禅位。宋廷设州通判参与州务，调动宿将改变其禁军任职，并先后平荆湖、后蜀、南汉、南唐。", sources: ["vrsnTaizu","vrsnTaizuEnd"]},
        {label: "为什么这样做", text: "五代有多次禁军拥立和地方节度使抗命。朝廷既需要禁军出战，也要让州县政务和钱粮脱离少数军镇独掌，通判可参与签署并报告地方事务。", sources: ["vrsnTaizu","vrsnOfficials"]},
        {label: "影响与限制", text: "原有州县可改事新朝并继续理税，官员任命和调兵更集中。北汉及辽控制的燕云诸州仍在北方，太祖时未完成这一带的统一。", sources: ["vrsnTaizuEnd","vrsnTaizong"]}
      ],
      evidence: [{kind: "史书与古籍", text: "乾德年间已见通判参与州府公事的制度安排。通判与知州分工有《职官志》可查，后世关于饮酒时一句话收尽兵权的讲法不能代替制度记录。", sources: ["vrsnTaizu","vrsnOfficials"]}],
      links: [{label: "读陈桥兵变怎样接收后周", href: "#story/chenqiao-song-founding"}]
    },
    {
      id: "song-north-taizong", era: "song-liao-jin", dynasty: "northern-song", order: 20,
      name: "宋太宗赵光义", period: "976—997年在位",
      role: "接收吴越、灭北汉，扩大朝廷取士",
      summary: "太宗收束五代以来的割据格局，试取辽境燕云则连续受挫。",
      sections: [
        {label: "做了什么", text: "978年接受吴越钱俶纳土，979年亲征灭北汉，继而进攻辽的南京幽州。朝廷在太平兴国初扩大进士和诸科录取。", sources: ["vrsnTaizong"]},
        {label: "为什么这样做", text: "北汉处在河东，向北能得到辽军支援。处置北汉后，太宗试图借军势夺取幽州，改变北方边界。增加录取则直接扩大州县和中央的官员来源。", sources: ["vrsnTaizong"]},
        {label: "影响与限制", text: "吴越和河东纳入宋的官署体系。攻幽州和986年再度北伐皆失利，宋要在未取得燕云的情况下长期维持北边守备。", sources: ["vrsnTaizong"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《太宗纪》载钱俶纳土、刘继元降与宋军至幽州，也逐年列科举授官，能对照这两条政策线。", sources: ["vrsnTaizong"]}],
      links: [{label: "看宋、辽、西夏怎样相处", href: "#chapter/research-northern-song-liao-xixia"}]
    },
    {
      id: "song-north-zhenzong", era: "song-liao-jin", dynasty: "northern-song", order: 30,
      name: "宋真宗赵恒", period: "997—1022年在位",
      role: "以澶渊之盟确定宋辽边境安排",
      summary: "真宗赴澶州时，前线应战与派使议和并行。条约把长期守边的一部分负担变成了固定给付。",
      sections: [
        {label: "做了什么", text: "1004年辽军深入河北。真宗赴澶州督战，遣曹利用与辽议和，以银、绢岁给换取停战；朝廷后来另办泰山封禅。", sources: ["vrsnZhenzong","vrsnTreaty"]},
        {label: "为什么这样做", text: "辽军已接近黄河，战事有进一步南下的风险。朝廷既要让河北守军得到支撑，也希望用交涉结束大战。封禅是战后朝廷展示皇权的礼仪，时间和用途须分别看。", sources: ["vrsnTreaty","vrsnSeal"]},
        {label: "影响与限制", text: "盟约约束边境行为并规定岁给，此后宋辽之间较长时间未再发生同等规模的战争。宋夏边务仍在，北方兵费与岁给仍需要财政承担。", sources: ["vrsnTreaty","vrsnRen"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《续资治通鉴长编》景德元年部分收录誓书，列宋每年交银十万两、绢二十万匹，并有不得扰掠边户等边境约定。", sources: ["vrsnTreaty"]}],
      links: [{label: "读澶渊之盟的条件", href: "#story/chanyuan-treaty"}]
    },
    {
      id: "song-north-renzong", era: "song-liao-jin", dynasty: "northern-song", order: 40,
      name: "宋仁宗赵祯", period: "1022—1063年在位",
      role: "在宋夏战事与地方吏治压力下推动庆历新政",
      summary: "仁宗任用范仲淹等人处理边防和吏治。庆历和议延续下来，新政中多项主张实施较短。",
      sections: [
        {label: "做了什么", text: "初年刘太后临朝。1043年，仁宗任用范仲淹、富弼等参政。范仲淹上十条，涉及考核官员、限制荫补、选任地方长官等。同一阶段朝廷与西夏谈判。", sources: ["vrsnRen","vrsnFan"]},
        {label: "为什么这样做", text: "西夏战事抬高守边成本，范仲淹把州县官员选任和任期表现看作兵粮、徭役能否办好的前提。朝廷也需要为反复交战寻找可以维持的边境安排。", sources: ["vrsnRen","vrsnFan"]},
        {label: "影响与限制", text: "庆历和议推动边境恢复往来。人事改革牵涉官员升迁和子弟补官，反对声起，范仲淹等先后离开中央，多项改革未能持续。", sources: ["vrsnRen","vrsnFan"]}
      ],
      evidence: [{kind: "史书与古籍", text: "范仲淹传保留《答手诏条陈十事》的内容提要及朝廷处分，可区分改革者主张和发布、持续实行的尺度。", sources: ["vrsnFan"]}],
      links: [{label: "看宋夏战争与议和", href: "#chapter/research-northern-song-liao-xixia"}]
    },
    {
      id: "song-north-yingzong", era: "song-liao-jin", dynasty: "northern-song", order: 50,
      name: "宋英宗赵曙", period: "1063—1067年在位",
      role: "以宗室身份继位，处理濮议并支持编修通史",
      summary: "濮议让宋廷必须给宗室之子继承大统后怎样称本生父母定出礼仪，同时朝廷设局编修通史。",
      sections: [
        {label: "做了什么", text: "即位初因病由曹太后听政。亲政后，有关其本生父濮安懿王应受何种尊称的争论持续。英宗也命司马光续编《通志》，设局给书。", sources: ["vrsnYing","vrsnSima"]},
        {label: "为什么这样做", text: "他承继仁宗皇位，又是濮王之子，尊称兼涉家礼和皇位继承。设局编史则使司马光得以把前代兴衰资料按年代编排，供朝廷阅览。", sources: ["vrsnYing","vrsnSima"]},
        {label: "影响与限制", text: "濮议有诏作出处置，礼制分歧仍影响朝臣进退。通史跨朝编修，到神宗时才完成《资治通鉴》，可见官修安排能延续超过一朝。", sources: ["vrsnYing","vrsnSima"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《英宗纪》和《司马光传》分别记濮王礼议、设置书局与后来书成，可核对短朝在制度和史学上的不同后续。", sources: ["vrsnYing","vrsnSima"]}],
      links: [{label: "了解北宋朝廷与地方", href: "#chapter/research-northern-song-liao-xixia"}]
    },
    {
      id: "song-north-shenzong", era: "song-liao-jin", dynasty: "northern-song", order: 60,
      name: "宋神宗赵顼", period: "1067—1085年在位",
      role: "支持熙宁变法并推进西北边防改革",
      summary: "神宗让朝廷能介入乡村借贷、雇役与征收，也用新的人力与财政办法支撑边防。",
      sections: [
        {label: "做了什么", text: "任王安石参知政事，立制置三司条例司议行新法，陆续推青苗、募役、方田等法。同时用王韶经略熙河。", sources: ["vrsnShen","vrsnWang"]},
        {label: "为什么这样做", text: "政策要应对地方借贷、差役分派不均以及朝廷用度和边防。募役法以役钱雇人承担原需轮当的一些差役；方田核地期望调整田赋分摊。", sources: ["vrsnWang","vrsnFood"]},
        {label: "影响与限制", text: "有些乡户由亲身轮役转为出钱，一部分原来免役的户也须按规定出助役钱。地方执行有强借、催征等争议，具体负担仍受户等和地区影响；不少新法随后又改。", sources: ["vrsnWang","vrsnFood","vrsnZhe"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《食货志·役法》区分免役钱、助役钱，并记录条例与后续争论，可沿着不同户等看交钱对象。", sources: ["vrsnFood"]}],
      links: [{label: "看主户、客户与免役钱", href: "#reading/guided-five-song-tax-service"}, {label: "读王安石变法", href: "#story/wang-anshi-reforms"}]
    },
    {
      id: "song-north-zhezong", era: "song-liao-jin", dynasty: "northern-song", order: 70,
      name: "宋哲宗赵煦", period: "1085—1100年在位",
      role: "亲政后恢复部分新法并继续用兵西北",
      summary: "哲宗朝前后两段的政策不同。同一州县可能要在元祐、绍圣间反复调整任官、役法和边防。",
      sections: [
        {label: "做了什么", text: "初年宣仁高太后听政，用司马光等更张神宗朝政。高太后去世后，哲宗亲政，任用章惇，恢复多项熙宁、元丰政策，并继续经略西北。", sources: ["vrsnZheEarly","vrsnZhe","vrsnZhang"]},
        {label: "为什么这样做", text: "亲政后以绍述先帝政策作为施政方向。役法、旧法争议与任用哪批大臣相互关联，西夏边界及新得州地也影响中枢决策。", sources: ["vrsnZhe","vrsnZhang"]},
        {label: "影响与限制", text: "役法和任官方向相继变化，州县需重新执行。西北扩展带来新的守备需要，政策翻转加剧党争，并延续到徽宗朝。", sources: ["vrsnZhe","vrsnZhang","vrsnFood"]}
      ],
      evidence: [{kind: "史书与古籍", text: "对读两卷《哲宗纪》，可把高太后临朝时的人员与法令变化，同绍圣年间的措施按年月分开。", sources: ["vrsnZheEarly","vrsnZhe"]}],
      links: [{label: "看差役变更与普通人", href: "#reading/guided-five-song-tax-service"}]
    },
    {
      id: "song-north-huizong", era: "song-liao-jin", dynasty: "northern-song", order: 80,
      name: "宋徽宗赵佶", period: "1100—1126年初在位",
      role: "让蔡京主持政务，扶持官学并联金取燕",
      summary: "从官学到征办、北方联盟，徽宗朝把朝廷动作推得很远；取燕未能换来稳定的新边界。",
      sections: [
        {label: "做了什么", text: "起用蔡京，推崇宁兴学，立元祐党籍。后遣使与金约攻辽，目标包含收取燕地；金军南下时，徽宗传位给赵桓。", sources: ["vrsnCai","vrsnHuiEarly","vrsnHui"]},
        {label: "为什么这样做", text: "宋廷长期希望改变燕云一带的控制权。辽受金进攻，徽宗朝选择借新兴金的军力达成目标；蔡京所办官学和党籍也为朝廷甄选人材、约束异议提供手段。", sources: ["vrsnCai","vrsnHuiEarly","vrsnHui"]},
        {label: "影响与限制", text: "官学和宫廷文化留下文教成果；征办与党禁也牵动地方和士人。宋军取燕遇挫，金辽力量转换以后，双方围绕燕地、降人及约定继续争执。", sources: ["vrsnCai","vrsnHui"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《徽宗纪》把交涉、军队推进和内禅记在各年月下，可比较中央约定和前线实际进展。宣和七年传位按公历落在1126年初。", sources: ["vrsnHui"]}],
      links: [{label: "看靖康之变如何开始", href: "#story/jin-jingkang-and-southern-song"}]
    },
    {
      id: "song-north-qinzong", era: "song-liao-jin", dynasty: "northern-song", order: 90,
      name: "宋钦宗赵桓", period: "1126—1127年在位",
      role: "承位后指挥守城并在多次议和中应对金军",
      summary: "钦宗继位时金兵已南下，守开封、调各路兵和筹集议和所需财物同时压到朝廷。",
      sections: [
        {label: "做了什么", text: "初围时曾任李纲主持守御，同时遣使议和，朝廷随后继续处理三镇交割和赔付。金军第二次围城，开封失守，钦宗和徽宗都被俘。", sources: ["vrsnQin","vrsnLi"]},
        {label: "为什么这样做", text: "各军到达、听令与配合需要时间，京城军粮和财物处置则迫在眉睫。朝臣对割地能否止战以及该怎样调军各有主张，守城人事也有变动。", sources: ["vrsnQin","vrsnLi"]},
        {label: "影响与限制", text: "第一轮议和使金兵退去，未能解决主权和安全争执。次轮失守使原有中枢瓦解，赵构随后在应天府即位，再重建南方朝廷。", sources: ["vrsnQin","vrsnGao"]}
      ],
      evidence: [{kind: "史书与古籍", text: "《钦宗纪》和《李纲传》可对照两次围城间的任官、谈判与防务顺序，金兵为何能再进要结合双方军政。", sources: ["vrsnQin","vrsnLi"]}],
      links: [{label: "读开封陷落与南宋建立", href: "#story/jin-jingkang-and-southern-song"}]
    }
  ]
});
