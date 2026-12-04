// 登记年份与单位按所引材料保留。null 表示这个引文没有提供可采用的同口径户数。
window.transitionCensuses = [
  { year: 2, name: '西汉元始二年', households: 12233062, people: 59594978, note: '取《汉书》卷末总数，郡国逐项汇算结果会有出入。', source: { label: '《汉书·地理志下》', href: 'https://www.guoxuehuicui.com/dianji/hanshu/2431.html' } },
  { year: 57, name: '东汉中元二年', households: 4270634, people: 21007820, note: '采用《通志》所引中元二年记录。', source: { label: '《通志·食货略》', href: 'https://zh.wikisource.org/zh-hant/通志_(四庫全書本)/卷061' } },
  { year: 157, name: '东汉永寿三年', households: 10677960, people: 56486856, note: '采用《通志》所引永寿三年记录。', source: { label: '《通志·食货略》', href: 'https://zh.wikisource.org/zh-hant/通志_(四庫全書本)/卷061' } },
  { year: 280, name: '西晋太康元年', households: 2459804, people: 16163863, note: '取太康平吴后编户合计。史籍间有末位异文。', source: { label: '《通志·食货略》', href: 'https://zh.wikisource.org/zh-hant/通志_(四庫全書本)/卷061' } },
  { year: 464, name: '刘宋大明八年', households: 906870, people: 4685501, note: '仅刘宋辖区，不能与统一王朝总数直接相减。', source: { label: '《通志·食货略》', href: 'https://zh.wikisource.org/zh-hant/通志_(四庫全書本)/卷061' } },
  { year: 609, name: '隋大业时期', households: 8907546, people: 46019956, note: '《隋书》记大业时期汇总；图中以约609年定位。', source: { label: '《隋书·地理志上》', href: 'https://www.shidianguji.com/zh/book/LS0013/chapter/LS0013_78' } },
  { year: 754, name: '唐天宝十三载', households: 9069154, people: 52880488, note: '采用《通鉴》所载户部奏报，其他记载有出入。', source: { label: '《资治通鉴》卷二百一十七', href: 'https://zh.wikisource.org/zh-hant/資治通鑑/卷217' } },
  { year: 820, name: '唐元和十五年', households: 2305440, people: 15760000, note: '有九十七州未上户账；不能由差额推算死亡。', source: { label: '中国信息报《中国古代的人口统计》转录户部计账', href: 'https://www.stats.gov.cn/zs/tjwh/tjkw/tjqk/zgxxb/202511/P020251124335950522165.pdf#page=1' } },
  { year: 1110, name: '北宋大观四年', households: null, people: 46734784, note: '在籍人口，据所引《宋史·地理志》。', source: { label: '中国信息报《中国古代的人口统计》转引《宋史》', href: 'https://www.stats.gov.cn/zs/tjwh/tjkw/tjqk/zgxxb/202511/P020251124335950522165.pdf#page=1' } },
  { year: 1290, name: '元至元二十七年', households: 13196206, people: 58834711, note: '取《元史》南北合计；其中特别说明山泽溪洞之民不在列。', source: { label: '《元史·地理志一》', href: 'https://www.shidianguji.com/zh/mid-page/7555996203872813106' } },
  { year: 1602, name: '明万历三十年', households: 13241000, people: 56355700, note: '田赋及官方户口汇总，登记尺度不同于此前。', source: { label: '中国信息报《中国古代的人口统计》所引万历统计', href: 'https://www.stats.gov.cn/zs/tjwh/tjkw/tjqk/zgxxb/202511/P020251124335950522165.pdf#page=1' } },
  { year: 1912, name: '民国元年', households: null, people: 419640279, note: '内政部增补修正数字，原调查范围不全。', source: { label: '中国信息报《中国古代的人口统计》引《内政年鉴》', href: 'https://www.stats.gov.cn/zs/tjwh/tjkw/tjqk/zgxxb/202511/P020251124335950522165.pdf#page=1' } },
];

window.transitionFrameworks = [
  {
    name: '历史周期率',
    text: '1945年黄炎培访问延安时，向毛泽东提出统治者和组织往往先能动员众人，安定后又把财力与人力消耗在层层维持既得位置上。毛泽东的回应着眼于让民众监督政府。这一解释的长处在于能追问，掌事者何时还能收到坏消息，谁有办法纠正错误。它也有边界。统治者可以在危机中重新组织，衰退的起点没有统一的时钟。唐平淮西让朝廷一时恢复任命权，明廷在北京失去皇帝时也能组织防守；这类转折要用当时可调的人、粮、军令来解释。',
    nodes: ['yuanhe-huaixi-recovery', 'yu-qian-beijing-defense', 'chongqing-talks-civil-war'],
    sources: [{ label: '黄炎培《延安归来》引文与谈话经过', href: 'https://cpc.people.com.cn/n1/2023/0203/c443712-32617040.html' }],
  },
  {
    name: '黄宗羲定律',
    text: '黄宗羲注意到，将若干征收归并之后，后世仍可能另加新的名目。秦晖以「黄宗羲定律」概括这种倾向。周雪光把它和地方奉命办事、正式经费不足及中枢难以查核支出相联。反复加税能否成立，应对账册、实收负担与物价分别核对，并看谁增加了地税、谁少交了丁银。唐两税、明清丈和清摊丁入亩牵涉的对象、币种与用途不同；有的居民在并税后短期受益，战事或欠费才使附加另起。用一条定律解释每处变化，会压平这些时间和人群差异。',
    nodes: ['tang-two-tax-adjustment', 'zhang-juzheng-fiscal-registers', 'yongzheng-land-tax'],
    sources: [
      { label: '秦晖《关于“黄宗羲定律”的一些思考》', href: 'https://www.aisixiang.com/data/112194.html' },
      { label: '周雪光《从“黄宗羲定律”到帝国的逻辑》', href: 'https://shwd.nju.edu.cn/80/8f/c15067a295055/page.htm' },
    ],
  },
  {
    name: '气候与政权更替',
    text: '旱涝、寒冷和疫病会打乱收成、迁调和补兵。树轮、灾年记录与账册可以相互校对，考察旱年是否同粮价、流民和军费压力一起出现。Brook把元明多个气候低谷放在同一长时段比较；明末多地的粮食冲击也能和气候重建对读。解释上的难处在于气候代用资料与政权的征收范围未必对齐，灾年记载也受地方记录数量影响。修河是否及时、仓储是否充足，决定同样的冲击怎样转化为后果。元末治河与明亡可与清早期用仓赈济的材料对比。',
    nodes: ['jia-lu-river-red-turbans', 'late-ming-crisis', 'qing-grand-council-and-population'],
    sources: [
      { label: 'Timothy Brook《九个低谷：元明气候史》', href: 'https://www.cambridge.org/core/journals/journal-of-chinese-history/article/nine-sloughs-profiling-the-climate-history-of-the-yuan-and-ming-dynasties-12601644/DA1645CAA478E868C91AB3BBEB8BC58F' },
      { label: '001 天灾与治理·1743年赈灾调粮', href: '../../001-disaster-governance-timeline/index.html#event/zhili-drought' },
    ],
  },
  {
    name: '财政与军事压力',
    text: '军队需要按时得到实物和报酬，钱账增长时还要问所得能买多少粮马、仓储能否送到前线。Twitchett以两税及中央、地方的分配说明唐在乱后怎样换取合作，管汉晖、钱盛从回赎和战费解释宋代纸币何时失稳。批评者要问战争压力究竟来自防御还是扩张，也要检验同一种财政制度在不同地区的实收。辽宋以低于大规模战争的边费维持和局，清廷在内战中却因就地筹饷更依赖督抚。相似压力可以推动谈判、货币改革或权力下放。',
    nodes: ['tang-two-tax-adjustment', 'southern-song-huizi-inflation', 'taiping-tianjing'],
    sources: [
      { label: 'Denis Twitchett《晚唐的地方自主与中央财政》', href: 'https://www11.ihp.sinica.edu.tw/storage/w2_file/1713tnEeaGm.pdf#page=1' },
      { label: '管汉晖、钱盛《宋代纸币的运行机制》', href: 'https://ccj.pku.edu.cn/Article/info?aid=184493744' },
    ],
  },
];
