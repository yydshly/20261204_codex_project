window.HISTORY_VALUE.push({
  founderGroup: "夏",
  sources: {
    vfxShiji: ["司马迁《史记》卷二《夏本纪》", "https://zh.wikisource.org/wiki/史記/卷002"],
    vfxYuGong: ["《尚书·禹贡》原文", "https://zh.wikisource.org/wiki/尚書/禹貢"],
    vfxGan: ["《尚书·甘誓》原文", "https://zh.wikisource.org/wiki/尚書/甘誓"],
    vfxMeng: ["《孟子·万章上》第六章", "https://zh.wikisource.org/wiki/孟子/萬章上#6"],
    vfxHanFei: ["《韩非子·外储说右下》燕王让位与启、益故事", "https://zh.wikisource.org/zh-hant/韓非子/14"],
    vfxTianWen: ["《楚辞·天问》原文", "https://zh.wikisource.org/wiki/天問"],
    vfxShanYu: ["《山海经·海内经》鲧禹条", "https://zh.wikisource.org/wiki/山海經/海內經"],
    vfxShanQi: ["《山海经》四库全书本卷十六《大荒西经》夏后开条", "https://zh.wikisource.org/zh-hant/山海經_(四庫全書本)/卷16"],
    vfxHanGeo: ["班固《汉书》卷二十八《地理志》序", "https://zh.wikisource.org/wiki/漢書/卷028#序"],
    vfxDatedTexts: ["《尚书·禹贡》的早期书写研究", "https://www.wacs.org.cn/att/site17/20240327/1711518607930.pdf#page=1"],
    vfxVessel: ["裘锡圭《赣公盉铭文考释》", "https://moodle3.ntnu.edu.tw/pluginfile.php/1686693/mod_resource/content/1/%5B%E4%B8%AD%E5%9B%BD%E5%87%BA%E5%9C%9F%E5%8F%A4%E6%96%87%E7%8C%AE%E5%8D%81%E8%AE%B2%5D.%E8%A3%98%E9%94%A1%E5%9C%AD.%E6%89%AB%E6%8F%8F%E7%89%88.pdf#page=53"],
    vfxProvenance: ["山东地情档案《泰安历史文化遗迹志》遂公盨来源及铭文", "https://shandong-chorography.org/database/b9/section/13/article/303/"],
    vfxField: ["许宏、赵海涛《二里头遗址2003～2004年田野考古新收获》", "https://www.xianqin.org/xr_html/articles/qydt/83.html"],
    vfxErlitou: ["赵海涛、许宏《新探索与新收获：近十年二里头遗址田野考古概述》", "https://g-city.sass.org.cn/_upload/article/files/cc/c5/72d813e44179aeb3e95b079e8b99/780584fc-fa8c-4fd1-a102-5fb013e6feb0.pdf#page=1"]
  },
  founders: [
    {
      id: "yu",
      era: "xia-shang-zhou",
      name: "禹",
      period: "夏初 · 传世记载，无法确切纪年",
      role: "治水故事的主角，传世史书所记的夏后氏建立者",
      summary: "禹的故事把疏导洪水、恢复定居和取得王位连在一起，西周铭文已记下治水母题。",
      sections: [
        {
          label: "做了什么",
          text: "《史记》写禹接续父亲鲧的治水事业，疏通河道，会同益、稷筹措食物。舜去世后，诸侯转向禹，他即位建号夏后氏。禹的这段故事用治水和安民解释得位，启的故事接着讨论王位如何交给下一代。",
          sources: ["vfxShiji"]
        },
        {
          label: "普通人的变化",
          text: "《禹贡》写兖州居民从高丘回到平地，恢复养蚕，当地以漆、丝和丝织物为贡。文本把恢复定居、地方生产和按物产设贡放在一起，保留了古人对灾后秩序的想象。夏初各户是否依此纳贡，缺少可查账册。",
          sources: ["vfxYuGong"]
        },
        {
          label: "留下什么",
          text: "东汉《汉书·地理志》以《禹贡》的九州开篇，再叙述周代地理和秦汉郡县。禹的传说由此进入后世的地理书写，成为讨论山川、区域和贡赋的参照。相同地名的范围仍要按具体时代核查。",
          sources: ["vfxHanGeo", "vfxDatedTexts"]
        }
      ],
      evidence: [
        {
          kind: "传说怎么讲",
          text: "《山海经·海内经》写鲧窃取天帝的神土堵洪水，鲧死后生禹，禹受命平治水土。战国《天问》还追问禹怎样结识涂山女子，留下治水故事之外的婚姻传说。",
          sources: ["vfxShanYu", "vfxTianWen"]
        },
        {
          kind: "史书与古籍",
          text: "《尚书·禹贡》依九州叙述土壤、贡物和水路，成篇时间有争议。西汉《史记·夏本纪》把治水、舜推举禹和诸侯归附连成建国故事，文章写于所述时代很久以后。",
          sources: ["vfxYuGong", "vfxDatedTexts", "vfxShiji"]
        },
        {
          kind: "器物与考古证据",
          text: "西周中期后段的遂公盨铭文已讲述禹平治水土。器物由保利艺术博物馆在海外文物市场发现，缺少可核对的出土地点和地层。它能说明西周已有此说，禹活动的年代和地点仍待证实。",
          sources: ["vfxVessel", "vfxProvenance"]
        }
      ],
      links: [
        { label: "读鲧与大禹治水", href: "#story/yu-flood" },
        { label: "读二里头与文献中的夏", href: "#chapter/xia-erlitou-evidence" }
      ]
    },
    {
      id: "qi",
      era: "xia-shang-zhou",
      name: "启",
      period: "夏初 · 传世记载，无法确切纪年",
      role: "传世史书所记禹之子，成为王位交接争论的中心",
      summary: "启是传世记载中禹的继位者。益主动让位和启攻益夺位是两条不同的传承。",
      sections: [
        {
          label: "做了什么",
          text: "《夏本纪》说禹把天下授给益，益在禹死后退避，诸侯转而拥护启，启继位。益在故事中是禹所举的继承人，启是最终取得王位的儿子。《韩非子》另有启与支持者攻益的一说。",
          sources: ["vfxShiji", "vfxHanFei"]
        },
        {
          label: "普通人的变化",
          text: "《夏本纪》写有扈氏不服启，启在甘出兵。《甘誓》写车左、车右和驾车者各有职责，并列出军令的赏罚。文本留下了战车上的分工，士卒来自哪里、普通家庭怎样承担军役，仍无当时记录。",
          sources: ["vfxShiji", "vfxGan"]
        },
        {
          label: "留下什么",
          text: "《夏本纪》接着写启死后儿子太康即位，太康失国，其弟中康后来即位。这个王族世系包含父子与兄弟间的传承。《孟子》也把夏、商、周并举来谈继承，启由此成为讨论王位世袭的例子。",
          sources: ["vfxShiji", "vfxMeng"]
        }
      ],
      evidence: [
        {
          kind: "传说怎么讲",
          text: "《天问》提到启代益为君，也把他同《九辩》《九歌》联系起来。《山海经·大荒西经》称他为夏后开，写他乘龙并从天上得乐，保存了启作为神话人物的另一种讲法。",
          sources: ["vfxTianWen", "vfxShanQi"]
        },
        {
          kind: "史书与古籍",
          text: "战国《孟子·万章上》说益退避，朝见和诉讼者都转向启。西汉《史记·夏本纪》也写益退让。战国《韩非子·外储说右下》借燕国让位讨论权力，书中讲的是启的支持者攻打益。",
          sources: ["vfxMeng", "vfxShiji", "vfxHanFei"]
        },
        {
          kind: "器物与考古证据",
          text: "河南偃师二里头文化约为公元前1750至前1530年。发掘发现宫殿基址、铸铜与绿松石作坊，显示都邑规划和专业分工。遗址各期与文献夏朝的具体对应仍待核实，未见能指认启的同时代文字。",
          sources: ["vfxField", "vfxErlitou"]
        }
      ],
      links: [
        { label: "读启继位的传世故事", href: "#story/xia-qi-succession" },
        { label: "看二里头的道路和作坊", href: "#story/erlitou-palaces" }
      ]
    }
  ]
});
