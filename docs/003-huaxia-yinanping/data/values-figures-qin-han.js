window.HISTORY_VALUE.push({
  sources: {
    vfqhZhang: ["《汉书》卷六十一《张骞李广利传》","https://zh.wikisource.org/wiki/漢書/卷061"],
    vfqhWen: ["司马迁《报任安书》传本","https://zh.wikisource.org/wiki/報任安書"],
    vfqhHeng: ["《后汉书》卷五十九《张衡传》","https://zh.wikisource.org/wiki/後漢書/卷59#張衡"],
    vfqhYanTie: ["桓宽《盐铁论》｜贤良文学与桑弘羊等廷议","https://zh.wikisource.org/wiki/鹽鐵論"],
  },
  figures: [
    {
      id: "zhang-qian",
      era: "qin-han",
      name: "张骞",
      period: "西汉武帝时",
      role: "出使西域并带回地理与人群信息",
      summary: "张骞本负联络大月氏的任务。联盟未成，行旅带回的道路、物产和政治信息却改变了汉廷随后出使的条件。",
      sections: [
        { label: "做了什么", text: "从陇西出发后，他一度被匈奴扣留，后来到达大宛、大夏和大月氏活动地区。回到汉廷时报告当地政权关系、交通和物产。", sources: ["vfqhZhang"] },
        { label: "普通人的变化", text: "出使需要随从、向导、食物和沿路同意通行。此后悬泉置的文书让人看到，交通扩大还要靠驿站经办、服务与报销。", sources: ["vfqhZhang","pmXuanquanWork","pmXuanquanCosts"] },
        { label: "留下什么", text: "《汉书》称他之后更多使团往来。道路长期形成于当地商旅、驿站和多方交往，记录一名使节的整段行程不能确定所有路线的开通年代。", sources: ["vfqhZhang"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "汉书列传保存派遣任务和路线，叙事以汉使能接触的地方为主。悬泉汉简属于后来的具体公务档案。", sources: ["vfqhZhang","pmXuanquanCosts"] },
      ],
      links: [
        { label: "读张骞的出使经过", href: "#story/zhang-qian-west" },
        { label: "看悬泉置怎样接待使团", href: "#perspective/perspective-han-xuanquan-diplomacy" },
      ]
    },
    {
      id: "sima-qian",
      era: "qin-han",
      name: "司马迁",
      period: "西汉武帝时",
      role: "把旧闻、档案与行旅见闻编成《史记》",
      summary: "他在太史职位和家庭传学基础上组织史料，也留下了写书期间本人遭遇的叙述。",
      sections: [
        { label: "做了什么", text: "在《太史公自序》中记录父辈的托付、本人行旅和著书编排；汉朝以前和汉朝的事被安排在本纪、表、书、世家和列传中。", sources: ["gaSelShiji"] },
        { label: "普通人的变化", text: "商人、受刑者等也会进入列传，可补只读朝廷奏报时看不到的人群。哪些口述被采纳、普通人是否说过原话，还需要其他记录核实。", sources: ["gaSelShiji","midShiji"] },
        { label: "留下什么", text: "《史记》的结构让人同时追年代、制度与个人经历。书中材料因时地而异，用出土文书与同一历史的异文对读能看出哪些细节尚不稳定。", sources: ["gaSelShiji","midShiji"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《报任安书》可看当事人对李陵事件与著史动机的自述，写给特定收信人。书信的传本和《史记》篇章可互看。", sources: ["vfqhWen","gaSelShiji"] },
      ],
      links: [
        { label: "看司马迁写史", href: "#story/sima-qian-shiji" },
        { label: "看不同史料怎样留下", href: "#reading/guided-archives-selection" },
      ]
    },
    {
      id: "sang-hongyang",
      era: "qin-han",
      name: "桑弘羊",
      period: "西汉武帝至昭帝时",
      role: "参与盐铁、均输与平准财政",
      summary: "汉廷远地用兵和供给增加，他参与用盐铁经营和官运调节物资与财政。",
      sections: [
        { label: "做了什么", text: "在武帝时以财计受用，参与盐铁官营以及均输、平准。均输涉及跨地调拨，平准涉及调剂市场和官府所掌物资。", sources: ["vqhFinance","vfqhYanTie"] },
        { label: "普通人的变化", text: "盐铁销售与官运改变生产者、商贩和购买者遇见的经营规则。昭帝时的议论留下对价格和铁器质量的抱怨，可见政策争议，不可逐地当作已核实收支。", sources: ["vfqhYanTie"] },
        { label: "留下什么", text: "财政政策与民间交易之间的张力被整理进《盐铁论》。后世论官营和市场可以回查这些理由和反对意见的不同出发点。", sources: ["vfqhYanTie","vqhFinance"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《平准书》和《盐铁论》一偏财政运行、一偏辩论。后者由桓宽整理，难逐句还原当日发言。", sources: ["vqhFinance","vfqhYanTie"] },
      ],
      links: [
        { label: "读汉武帝时期的财政与边疆", href: "#chapter/research-western-han" },
      ]
    },
    {
      id: "zhang-heng",
      era: "qin-han",
      name: "张衡",
      period: "东汉安帝至顺帝时",
      role: "在太史机构做观测、写赋与制作仪器",
      summary: "他把天文观测与器械研究带进朝廷职务，正史留下浑天仪和候风地动仪的文字记载。",
      sections: [
        { label: "做了什么", text: "张衡任太史令，研究浑天并著《灵宪》，又制作候风地动仪。既有官府观测和历法需求，也有对灾异应如何记录的讨论。", sources: ["vfqhHeng"] },
        { label: "普通人的变化", text: "地震发生在远处时，朝廷往往要等地方递报。传记记录一次仪器指示方向、随后等到报告的故事。这可以追问通报机制，仪器原件和各次表现没有保存。", sources: ["vfqhHeng"] },
        { label: "留下什么", text: "《二京赋》和技术记载分别让人看城市消费、观测与时间记录。现代根据文献做的仪器模型属于研究复原。", sources: ["vfqhHeng"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《后汉书》保存仪器外形和作用描述，未给出可复核的完整构造与实验数据。复原方案各有推定。", sources: ["vfqhHeng"] },
      ],
      links: [
        { label: "读东汉政治与社会", href: "#chapter/research-eastern-han" },
      ]
    },
  ],
});
