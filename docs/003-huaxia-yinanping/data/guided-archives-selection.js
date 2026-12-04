window.HISTORY_GUIDED.push({
  sources: {
    gaSelShiji: ["《史记》卷一三〇《太史公自序》","https://zh.wikisource.org/wiki/史記/卷130"],
  },
  cards: [
    {
      id: "guided-archives-selection",
      eras: ["xia-shang-zhou","qin-han","sui-tang"],
      gapId: "gap-archives-legend-and-selection",
      topic: "史料怎样留下",
      layout: "flow",
      title: "故事和史料是怎样留下来的",
      period: "商代甲骨、西汉史书与敦煌文献",
      lead: "先问谁写、为什么写，再问材料经历了什么才留到今天。",
      summary: "同一段历史会留下不同的声音。甲骨保存了占卜，县牍保留了公务，《史记》则把多个年代的旧闻编入一部书。",
      steps: [
        {
          label: "辨认记录",
          title: "甲骨记的是谁关心的事",
          brief: "刻辞留下商王室问雨、收成和祭祀的记录。",
          role: "占卜者、刻辞者与王室",
          evidenceLabel: "看殷墟甲骨所存内容",
          detail: "龟甲与兽骨耐于保存，刻辞反映王室要问什么。一次问收成的占卜可以追到某个时间，却不一定同时留下实收粮数和农户说法。",
          sources: ["reOracle"]
        },
        {
          label: "核对编排",
          title: "县牍与《史记》写给不同读者",
          brief: "里耶县牍为办事留下回执。《史记》按本纪、表、书与世家、列传编排材料。",
          role: "县吏、经办人、史书编纂者",
          evidenceLabel: "看县廷档案与《太史公自序》",
          detail: "秦县档案可以看一件文书经过谁手里；《太史公自序》说明编书的体例，并叙述司马迁怎样接续前人事业。先分清经办时的笔录和后来选择、组织过的叙述。",
          sources: ["rmLiye","gaSelShiji"]
        },
        {
          label: "追保存处",
          title: "敦煌一卷经书留下施印者",
          brief: "868 年《金刚经》卷末写了署名及为双亲施印的意图。",
          role: "施印者、印工、保存者",
          evidenceLabel: "看藏经洞经卷原件",
          detail: "敦煌藏经洞保存了宗教与社会文书。带刊记的《金刚经》可读印行年代及发愿，藏经洞如何积累材料、卷子后来怎样流传又是另一个问题。",
          sources: ["cmDiamond","midMogao"]
        },
      ],
      limits: "把写作、抄印和保存时间分栏。留下名号只说明他在这份材料里可见，其他参与者往往未署名。",
      links: [
        { label: "读上古传说怎样进入文献", href: "#chapter/myth-transmission-and-writing" },
        { label: "看秦县廷木牍", href: "#culture/culture-liye-county-files" },
        { label: "看有刊记的《金刚经》", href: "#culture/culture-dunhuang-diamond-print" },
      ]
    }
  ]
});
