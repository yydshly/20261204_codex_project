window.HISTORY_VALUE.push({
  sources: {
    vshYin: ['《史记·殷本纪》 · 成汤', 'https://zh.wikisource.org/wiki/史記/卷003#成湯'],
    vshMeng: ['《孟子·梁惠王上》 · 引《汤誓》', 'https://zh.wikisource.org/wiki/孟子/梁惠王上'],
    vshMandateDebate: ['《孟子·梁惠王下》 · 齐宣王问汤放桀与武王伐纣', 'https://zh.wikisource.org/wiki/孟子/梁惠王下'],
    vshOath: ['《尚书全解》 · 《汤誓》及篇序', 'https://www.shidianguji.com/book/SK0173/chapter/1m1n17c5by8ti'],
    vshLyu: ['《吕氏春秋·顺民》 · 桑林祷雨', 'https://www.shidianguji.com/book/SBCK088/chapter/1j7136twouolv_63'],
    vshDate: ['全国哲学社会科学工作办公室 · 袁广阔论商代前期与考古分期', 'https://www.nopss.gov.cn/n1/2023/0327/c219544-32651861.html'],
    vshMuseum: ['河南博物院 · 郑州商城的城垣、制陶与制骨遗存', 'https://www.chnmus.net/sitesources/hnsbwy/page_pc/dzjp/mzyp/smwty/list1.html'],
    vshNewDig: ['郑州市文物局 · 郑州商城早商手工业与城市水网新发现', 'https://wwj.zhengzhou.gov.cn/wwyw/10025942.jhtml'],
    vshCapital: ['郑州市文物局 · 张国硕谈郑州商城的亳都、隞都诸说', 'https://wwj.zhengzhou.gov.cn/mtgz/10200585.jhtml']
  },
  founderGroup: '商',
  founders: [
    {
      id: 'shang-tang',
      era: 'xia-shang-zhou',
      name: '商汤',
      period: '商初 · 约公元前1600年（推估）',
      role: '传世文献所记的商朝开创者',
      summary: '后世文献记商汤伐桀建商，早商城址则让我们看到居民生活和工匠生产的痕迹。',
      sections: [
        {
          label: '做了什么',
          text: '西汉《史记》记载，商汤让伊尹参与国政，起兵时率领诸侯，击败夏桀后即位。断代研究把商代开端推定在公元前1600年前后。现有材料还无法确定商汤起兵或即位的具体年份。',
          sources: ['vshYin', 'vshDate']
        },
        {
          label: '普通人的变化',
          text: '郑州商城里有房址和水井。城西铭功路一带的陶窑旁，还发现了制陶工具和烧坏变形的废品。考古人员也在二里岗期遗存中发现带有剥片加工痕迹的骨料。工匠的身份和生活待遇仍待了解。',
          sources: ['vshMuseum', 'vshNewDig']
        },
        {
          label: '留下什么',
          text: '商汤伐桀成了后世讨论君主失去统治资格的先例。齐宣王问孟子，汤放桀和武王伐纣算不算臣杀君。孟子把残害百姓的君主视作失去君主资格的人。我们能由此追到战国人怎样使用商汤的故事来论证政治主张。',
          sources: ['vshMandateDebate']
        }
      ],
      evidence: [
        {
          kind: '传说怎么讲',
          text: '战国末《吕氏春秋·顺民》说，商汤灭夏后遇大旱，剪发并到桑林以身祷雨。篇章用这个故事说明君主为百姓担责、由此赢得民心。书里的旱灾年数与降雨情节仍缺商初材料印证。',
          sources: ['vshLyu']
        },
        {
          kind: '史书与古籍',
          text: '战国《孟子》已引过《汤誓》的句子。传世《汤誓》篇序说汤与桀战于鸣条，西汉《史记》写桀败后奔往鸣条。几种文本留下了后世讲述这场更替的线索，战事年份和鸣条的具体位置仍待实证。',
          sources: ['vshMeng', 'vshOath', 'vshYin']
        },
        {
          kind: '器物与考古证据',
          text: '郑州商城以早商二里岗期遗存为主，发掘还能辨出更早和更晚的遗迹。考古可以为城址和作坊分期。对照传世地名，学界提出过亳都、隞都等解释，仍需材料确认具体归属。',
          sources: ['vshMuseum', 'vshCapital']
        }
      ],
      links: [
        { label: '郑州商城的夯土城垣', href: '#story/zhengzhou-walled-city' },
        { label: '商代早期的城址与作坊', href: '#chapter/early-shang-network' }
      ]
    }
  ]
});
