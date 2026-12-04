window.HISTORY_VALUE.push({
  sources: {
    vfstYuwen: ["《隋书》卷六十八《宇文恺传》","https://zh.wikisource.org/wiki/隋書/卷68#宇文愷"],
    vfstWei: ["《旧唐书》卷七十一《魏徵传》｜谏议和治国奏疏","https://zh.wikisource.org/wiki/舊唐書/卷71#魏徵"],
    vfstXuanzang: ["玄奘口述、辩机辑录《大唐西域记》","https://zh.wikisource.org/wiki/大唐西域記"],
    vfstYan: ["国立故宫博物院｜颜真卿《祭侄文稿》原件","https://digitalarchive.npm.gov.tw/Collection/Detail?dep=P&id=3"],
  },
  figures: [
    {
      id: "yuwen-kai",
      era: "sui-tang",
      name: "宇文恺",
      period: "隋代开皇、大业年间",
      role: "主持都城规划与营建",
      summary: "隋要为新的朝廷和城市人口安排宫城、里坊和道路，宇文恺参与大兴城与东都两次营建。",
      sections: [
        { label: "做了什么", text: "隋建立后，宇文恺参与规划大兴城。隋炀帝营建东都时，他又参与相地、布置和工程组织。新都要容纳宫室、官署，也要规划坊、市与道路。", sources: ["vfstYuwen","rmSui"] },
        { label: "普通人的变化", text: "都城营建要征集和转运木料、石材，筹措工匠和役夫。坊市一旦划定，居民日常生活和交易也有了空间规则。实际负担还要看各工段的工役册。", sources: ["vfstYuwen","rmSuiTang"] },
        { label: "留下什么", text: "唐沿用大兴城的基础经营长安。工程制度、遗址和后续改建可以并读，个人传记详于名官贡献，普通工匠在其中很少具名。", sources: ["vfstYuwen","rmSuiTang"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《隋书》记录受命、营造和提出设计的人。遗址分期能帮助核查布局，但后代改建部分不能都算作宇文恺原作。", sources: ["vfstYuwen","rmSuiTang"] },
      ],
      links: [
        { label: "读隋朝造都与核户", href: "#chapter/research-sui-reunification" },
      ]
    },
    {
      id: "wei-zheng",
      era: "sui-tang",
      name: "魏徵",
      period: "唐太宗贞观年间",
      role: "参与朝廷议政与进谏",
      summary: "从太子李建成旧臣转入唐太宗朝，魏徵通过奏疏和问对讨论用人、节用、征役和如何接受批评。",
      sections: [
        { label: "做了什么", text: "玄武门之变后，魏徵被唐太宗起用。他以隋末失政为戒，反复提到修德、节用和避免君主隔绝信息。奏议是就具体决策或用人提出。", sources: ["vfstWei"] },
        { label: "普通人的变化", text: "节制宫室营建和出行，会影响民户可能承担的征役和运输。魏徵的话有时被采纳，有时只留下争论，减了哪些工、免了哪些人要另查执行。", sources: ["vfstWei","rmSuiTang"] },
        { label: "留下什么", text: "传世奏议保存了唐朝官员如何当面反驳与陈述利害的例子。它们也成为后世讲述君臣关系的一部分，仍要分别看太宗、其他官员和地方执行者的作用。", sources: ["vfstWei"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "传文保存相关奏议，也有编修者对君臣的评价。谏议提出的办法和皇帝是否签发是两个核对环节。", sources: ["vfstWei"] },
      ],
      links: [
        { label: "读贞观朝廷如何运作", href: "#chapter/research-early-high-tang" },
      ]
    },
    {
      id: "xuanzang",
      era: "sui-tang",
      name: "玄奘",
      period: "约600—664年",
      role: "行旅、记地理与译经",
      summary: "在中亚、南亚取得佛教典籍后，玄奘回长安组织译场，把旅途见闻也整理成书。",
      sections: [
        { label: "做了什么", text: "他从长安经中亚到印度求学、访寺并搜集佛典，回唐后以译经为主要工作。唐廷也需要了解沿途各国地理与风俗，见闻整理为《大唐西域记》。", sources: ["vfstXuanzang","rmOldTang"] },
        { label: "普通人的变化", text: "从出行到译经牵涉向导、供食、讲读、抄写和校对。卷中有不少地方生产、城市和宗教场所的观察，作者更熟悉的是自己经过的地点与交往的人。", sources: ["vfstXuanzang"] },
        { label: "留下什么", text: "重要译本和地理记述进入东亚读书与宗教传统。许多现代地点的对应有赖遗址、碑文与文本互证。", sources: ["vfstXuanzang"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《大唐西域记》应分辨亲历所见、当地转述与宗教叙事。记述的行程顺序为辨认地名提供依据。", sources: ["vfstXuanzang"] },
      ],
      links: [
        { label: "看唐代交通与跨区域往来", href: "#chapter/research-early-high-tang" },
      ]
    },
    {
      id: "yang-yan",
      era: "sui-tang",
      name: "杨炎",
      period: "唐德宗初年",
      role: "提出两税法",
      summary: "军费上升、旧户籍失实和各地多头征收相互牵动，杨炎提出依现居户与财产重算税额。",
      sections: [
        { label: "做了什么", text: "杨炎奏请把多项征收并入两税，在现居地编纳户，按户等和田额分担。唐德宗于建中元年采纳。朝廷先定支出，再决定各地征收总额。", sources: ["stYangYan","stTwoTaxEdict"] },
        { label: "普通人的变化", text: "寄居家庭也可能纳入当地税册，通常夏秋交纳。税钱若折绢，布帛价格下跌可能要求交更多绢。陆贽的例子显示纳税额的名义数与实际负担当分开。", sources: ["stTwoTaxEdict","stLuZhi"] },
        { label: "留下什么", text: "两税法把原先倚重丁籍的征法调整为更倚重资产和土地。旧籍、补收与附加征敛仍要由各地核查，账上写的是州县能承诺的安排。", sources: ["stYangYan","stLuZhi"] },
      ],
      evidence: [
        { kind: "史书与古籍", text: "《旧唐书》保留改革理由，《唐会要》保存制度条目。陆贽后来的奏议提供批评，逐户支付情况要另核。", sources: ["stYangYan","stTwoTaxEdict","stLuZhi"] },
      ],
      links: [
        { label: "从领田、交粮布读到两税法", href: "#reading/guided-sui-tang-fields-tax" },
      ]
    },
    {
      id: "yan-zhenqing",
      era: "sui-tang",
      name: "颜真卿",
      period: "709—785年",
      role: "地方抗乱与书写罹难亲属",
      summary: "他的地方军政行动与《祭侄文稿》可以并读，既看到朝廷战争，也看到一个家庭的丧失。",
      sections: [
        { label: "做了什么", text: "安史之乱中颜真卿在平原参与地方抵抗，与常山颜杲卿等人的行动同时发生。起兵后州县官员要重组地方协作，朝廷援军并不会立刻到达。", sources: ["rmOldTang","vfstYan"] },
        { label: "普通人的变化", text: "758年写祭文时，他回顾侄儿颜季明与颜杲卿的遭遇。文稿保存了死者姓名、亲缘和当事人的悲痛。军民其他家庭的损失仍须寻找不同材料。", sources: ["vfstYan"] },
        { label: "留下什么", text: "今天可读的墨稿保存涂改和书写痕迹，可同史书互证，也能看写作者怎样表达一件和自己直接相关的战事。", sources: ["vfstYan","rmOldTang"] },
      ],
      evidence: [
        { kind: "器物与考古证据", text: "《祭侄文稿》保留署名、年月及祭文内容。它记录家人所知的遭遇，对更广的战场范围须结合史传与地方文献。", sources: ["vfstYan"] },
      ],
      links: [
        { label: "看安史之乱为何挡不住", href: "#chapter/research-an-lushan-outbreak" },
      ]
    },
  ],
});
