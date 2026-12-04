window.HISTORY_VALUE.push({
  sources: {
    vfShangYangPhases: ["杜正胜 · 从爵制论商鞅变法所形成的社会", "https://www11.ihp.sinica.edu.tw/storage/w2_file/3482uVJiNWF.pdf#page=1"],
    vfShangYangMeasure: ["上海博物馆 · 商鞅方升、铭文与拓片", "https://www.shanghaimuseum.net/mu/show/202411/4335e32d-3cce-4602-955b-17ed7e0b9e59/"],
    vfShangYangQinLaw: ["湖北省文化和旅游厅 · 云梦睡虎地出土法律文献", "https://wlt.hubei.gov.cn/bmdt/xydt/202203/t20220325_4055542.shtml"],
    vfShangYangLiye: ["湖南省文物考古研究院 · 里耶秦简（贰）", "https://www.hnkgs.com/front/toReadNews.do?id=2906"],
  },
  figures: [
    {
      id: "shang-yang",
      era: "spring-warring",
      name: "商鞅",
      period: "战国中期 · 秦孝公时",
      role: "在秦国推行耕战、编户和地方改制",
      summary: "商鞅在秦孝公支持下分阶段推行改革，以军功授爵、编组民户，继而整顿田地、县和度量衡。新法扩大了秦国调配人力物资的能力，也加重了分户、告发等方面的压力。",
      sections: [
        {
          label: "做了什么",
          text: "第一轮侧重奖励耕织、按军功授爵，并把住户编成什伍，相互监督。第二轮随迁都咸阳展开，合并一些乡邑为县，设置县令等官员，调整田界和赋税，并推行度量衡标准。两轮改革的细项陆续实施。",
          sources: ["shijiShangjun", "reQin", "vfShangYangPhases", "vfShangYangMeasure"],
        },
        {
          label: "普通人的变化",
          text: "据《史记》，有两名以上男子却不分立门户的家庭要加倍缴赋，分家成了关乎税负的决定。编入同一什伍的邻户还要相互监督，有人触犯相关禁令，隐瞒或不告发的邻户也可能受罚。",
          sources: ["shijiShangjun", "vfShangYangPhases"],
        },
        {
          label: "留下什么",
          text: "秦帝国继续推行郡县和统一量制。里耶档案显示，迁陵县要登记户口、管理钱粮、征调劳役。标准量器让收支有了可核对的尺度，县廷的簿册也让征收和征调能具体落实到地方与各户。",
          sources: ["vfShangYangMeasure", "vfShangYangLiye"],
        },
      ],
      evidence: [
        {
          kind: "传说怎么讲",
          text: "西汉写成的《史记》讲商鞅奖赏搬木者，借此取信于民。它也讲太子犯禁，因太子有储君身份，刑罚落到教导他的师与傅身上。这些叙述保存了后世理解新法的方式，事情经过仍需别的材料互证。",
          sources: ["shijiShangjun", "reQin"],
        },
        {
          kind: "史书与古籍",
          text: "《商君列传》和《秦本纪》都载有耕战与迁都后的设县改制，却将合并后县数分别写为三十一和四十一。两篇可以互读以把握改革的先后与方向，具体的颁行时间和地方范围仍需考证。",
          sources: ["shijiShangjun", "reQin", "vfShangYangPhases"],
        },
        {
          kind: "器物与考古证据",
          text: "商鞅方升原铭记大良造鞅定一升容量，器身后来加刻秦始皇统一度量衡的诏书。云梦睡虎地秦简保存的律文抄本晚于商鞅，能用来考察后来秦律，变法初期各地如何执行仍需另找材料。",
          sources: ["vfShangYangMeasure", "vfShangYangQinLaw"],
        },
      ],
      links: [
        { label: "看战国各国怎样调整地方治理", href: "#chapter/warring-states-administration" },
        { label: "看方升上相隔百余年的两组铭文", href: "#culture/culture-shangyang-capacity" },
        { label: "看秦统一前后迁陵县如何运转", href: "#chapter/research-qin-empire" },
      ],
    },
  ],
});
