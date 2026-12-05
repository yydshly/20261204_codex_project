(() => {
  window.TERRITORY_ACTS = [
    {id: 1, name: "核心成型与大一统", short: "先秦至秦汉", compact: "先秦秦汉"},
    {id: 2, name: "分裂、南渡与再统一", short: "南北分合", compact: "南北"},
    {id: 3, name: "盛唐经营与五代更迭", short: "盛唐与五代", compact: "唐五代"},
    {id: 4, name: "重心南移与农牧统合", short: "宋元明变局", compact: "宋元明"},
    {id: 5, name: "多民族版图奠基", short: "清代疆域", compact: "明清"},
    {id: 6, name: "近代划界与现代主权", short: "近现代疆界", compact: "近现代"}
  ];

  window.TERRITORY_ERAS = [
    { chapter: "erlitou-origins", name: "夏商周", summary: "都邑、王畿与诸侯" },
    { chapter: "qin-unification", name: "秦汉", summary: "郡县一统，拓河西" },
    { chapter: "three-kingdoms", name: "三国至隋", summary: "南北分合，隋再统一" },
    { chapter: "tang-founding", name: "唐与五代", summary: "经营西域，唐末收缩" },
    { chapter: "northern-song-unification", name: "宋元明", summary: "宋金对峙，元统南北" },
    { chapter: "qing-founding", name: "清代", summary: "入关与边疆整合" },
    { chapter: "amur-frontier", name: "近现代", summary: "陆海边界逐步划定" },
  ];

  const cards = {
    "qin-unification": {
      act: 1,
      changeSummary: "六国旧地归秦，疆域再越南岭。",
      causeTags: ["征战", "郡县"],
      causeBrief: "秦先灭六国，后在岭南置郡。",
      chinaShift: "原属诸侯的城邑开始接受咸阳的政令。"
    },
    "han-hexi": {
      act: 1,
      changeSummary: "汉的郡县沿祁连山北麓伸至敦煌。",
      causeTags: ["征战", "屯田"],
      causeBrief: "汉军取河西后，陆续设郡、屯田。",
      chinaShift: "绿洲间的邮驿开始为西行使团换马供粮。"
    },
    "three-kingdoms": {
      act: 2,
      changeSummary: "北方、巴蜀和江南分属魏、蜀、吴。",
      causeTags: ["地方割据", "征战"],
      causeBrief: "赤壁之战阻住曹军东下，刘备继而据蜀。",
      chinaShift: "汉中成为蜀汉守四川、通关中的门户。"
    },
    "sui-reunion": {
      act: 2,
      changeSummary: "建康易手，长江下游两岸同归隋廷。",
      causeTags: ["征战", "政权更替"],
      causeBrief: "北方先合并，隋军随后渡江灭陈。",
      chinaShift: "隋廷可从江淮征粮，调往北方。"
    },
    "tang-west": {
      act: 3,
      changeSummary: "唐在高昌置西州，在天山以南设镇。",
      causeTags: ["征战", "边地驻防"],
      causeBrief: "唐取高昌，又与吐蕃反复争夺四镇。",
      chinaShift: "高昌归入州县，更远的绿洲靠驻军维系。"
    },
    "five-dynasties-923": {
      act: 3,
      closeReading: true,
      changeSummary: "大梁、洛阳易手，江南与四川诸国仍在。",
      causeTags: ["军镇", "征战"],
      causeBrief: "后唐以郓州为据点，趁梁军主力在外攻入大梁。",
      chinaShift: "后唐定都洛阳，南方诸国仍自行征粮。"
    },
    "song-jin": {
      act: 4,
      changeSummary: "金据中原，宋金东段以淮河分界。",
      causeTags: ["征战", "议和"],
      causeBrief: "金破开封，南宋重建朝廷，双方议和划界。",
      chinaShift: "朝廷驻临安，官员和工匠相继南迁。"
    },
    "yuan-unification": {
      act: 4,
      changeSummary: "大都、临安和大理归入元朝统治。",
      causeTags: ["征战", "政权更替"],
      causeBrief: "蒙古先后灭夏、金、取大理，元继而灭宋。",
      chinaShift: "江南粮赋通过海路、运河北供大都。"
    },
    "yuan-ming": {
      act: 4,
      changeSummary: "明接掌中原，长城以北仍有蒙古诸部。",
      causeTags: ["征战", "政权更替"],
      causeBrief: "明军自江南北上，元廷撤离大都。",
      chinaShift: "大都先改北平，后成为明朝的北京。"
    },
    "ming-qing": {
      act: 5,
      changeSummary: "北京、江南与郑氏在台湾的辖地先后归清。",
      causeTags: ["征战", "设府"],
      causeBrief: "清军入关后南下，数十年后郑氏降清。",
      chinaShift: "清设台湾府，隶属福建，府治在今台南。"
    },
    "qing-northwest": {
      act: 5,
      changeSummary: "清廷将天山南北纳入伊犁将军辖区。",
      causeTags: ["征战", "边地驻防"],
      causeBrief: "准噶尔汗国覆亡，清军随后击败大小和卓。",
      chinaShift: "伊犁成为军政中心，战乱重创准噶尔社会。"
    },
    "amur-frontier": {
      act: 6,
      changeSummary: "黑龙江以北、乌苏里江以东大片土地划归俄国。",
      causeTags: ["武力胁迫", "条约划界"],
      causeBrief: "俄国迫使清廷先后签订两项条约。",
      chinaShift: "沿江的聚落从此分处界河两岸。"
    },
    "taiwan-penghu": {
      act: 6,
      changeSummary: "台澎被割让给日本，战后由国民政府接收。",
      causeTags: ["战争", "条约割让"],
      causeBrief: "清朝甲午战败，五十年后日本投降。",
      chinaShift: "日本在台澎的殖民统治于1945年结束。"
    },
    "strait-government": {
      act: 6,
      changeSummary: "大陆与台湾形成两岸分治格局。",
      causeTags: ["内战", "政府迁移"],
      causeBrief: "中华人民共和国成立，中华民国政府迁台。",
      chinaShift: "金门、马祖临近福建，由台北管辖。"
    },
    "hong-kong-macao": {
      act: 6,
      changeSummary: "中国先后对香港、澳门恢复行使主权。",
      causeTags: ["外交谈判", "制度安排"],
      causeBrief: "中英、中葡分别商定交接日期。",
      chinaShift: "珠江口两岸各设特别行政区，分别实施基本法。"
    }
  };

  for (const chapter of window.TERRITORY_CHAPTERS) {
    Object.assign(chapter, cards[chapter.id]);
  }

  const eras = { ...window.TERRITORY_EARLY_ERAS, ...window.TERRITORY_LATE_ERAS };
  Object.assign(window.TERRITORY_CHANGE_AREAS, window.TERRITORY_EARLY_CHANGES, window.TERRITORY_LATE_CHANGES);
  const additions = [
    ["erlitou-origins", "qin-unification"],
    ["pre-qin-foundations", "qin-unification"],
    ["yongjia-southern-northern", "sui-reunion"],
    ["late-tang-contraction", "five-dynasties-923"],
    ["high-qing-frontiers", "amur-frontier"],
    ["modern-sovereign-china", null]
  ];
  const chapters = window.TERRITORY_CHAPTERS;
  for (const [id, following] of additions) {
    const {chapter, story, event} = eras[id];
    const index = following ? chapters.findIndex(chapter => chapter.id === following) : chapters.length;
    chapters.splice(index, 0, { ...chapter, ...story });
    if (event) window.TERRITORY_EVENTS[id] = event;
  }
})();
