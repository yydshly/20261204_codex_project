window.TECH_INDUSTRIAL = [
  {
    id: "spinning-jenny",
    year: 1764,
    date: "约 1764 年",
    era: "industrial",
    track: "machines",
    kind: "product",
    title: "珍妮纺纱机",
    place: "英国·兰开夏",
    summary: "手摇机器让一名纺纱工同时操作多个纱锭。",
    detail: "织机需要的棉纱增长，单锭纺纱成了供给瓶颈。哈格里夫斯（James Hargreaves）的多锭方案先以人力提高产量，后续纺纱设备才逐步采用水力和其他机械动力。科学博物馆收藏的是后制复原件，日期指设计约成时。",
    links: [
      { label: "英国科学博物馆群·哈格里夫斯与纺纱机", url: "https://collection.sciencemuseumgroup.org.uk/people/cp3185/james-hargreaves" }
    ]
  },
  {
    id: "watt-condenser",
    year: 1769,
    date: "1765–1769 年",
    era: "industrial",
    track: "energy",
    kind: "exploration",
    title: "瓦特的分离式冷凝器",
    place: "英国·苏格兰",
    summary: "把蒸汽冷凝移出主气缸，减少气缸反复升温的燃料消耗。",
    detail: "早期蒸汽机需要在气缸内冷凝蒸汽，气缸随之降温，下一循环又要把它加热。瓦特在 1765 年前后试做模型，于 1769 年取得相关专利，随后再把实验方案发展为工业机器。较低的耗煤量让蒸汽动力能在更多场合承担持续作业。",
    links: [
      { label: "英国科学博物馆·瓦特的冷凝器模型、专利与生产", url: "https://blog.sciencemuseum.org.uk/james-watt-and-the-separate-condenser/" }
    ],
    related: ["ford-assembly-line", "pearl-street-station", "maudslay-lathe", "otto-four-stroke"],
    keywords: ["瓦特", "蒸汽机", "分离式冷凝器", "James Watt", "separate condenser"]
  },
  {
    id: "jenner-vaccination", year: 1796, date: "1796 年 5 月试验", era: "industrial", track: "health", kind: "exploration",
    title: "詹纳验证牛痘接种对天花的保护", place: "英国",
    summary: "一项早期接种试验把关于牛痘保护作用的地方经验推进到公开记录。",
    detail: "各地早已采用过人痘接种。詹纳从英国乡间的经验出发研究牛痘与保护作用，并在后来发表结果。由零星观察走向普遍接种仍需要稳定供应与公共卫生组织。",
    links: [{ label: "世界卫生组织·天花接种史", url: "https://www.who.int/news-room/spotlight/history-of-vaccination/history-of-smallpox-vaccination" }],
    related: ["smallpox-eradication"],
  },
  {
    id: "voltaic-pile",
    year: 1800,
    date: "1800 年",
    era: "industrial",
    track: "energy",
    kind: "breakthrough",
    title: "伏打电堆",
    place: "意大利·科莫／英国皇家学会",
    summary: "交替堆叠金属片与湿隔层，得到可在闭合回路中持续供电的电源。",
    detail: "伏打（Alessandro Volta）把新装置写信告知英国皇家学会。早先常用的静电装置适合瞬时放电，电堆让研究者可以更持续地向回路供电，推动了电化学与电磁实验。",
    links: [
      { label: "史密森学会图书馆·伏打 1800 年电堆论文", url: "https://www.sil.si.edu/ondisplay/heraldsofscience/heralds_books.cfm?category=electricity+and+magnetism" },
      { label: "Alessandro Volta 专题馆·电堆与皇家学会书信", url: "https://alessandrovolta.it/en/tool/the-column-battery/" }
    ],
    related: ["faraday-induction", "morse-telegraph"]
  },
  {
    id: "maudslay-lathe",
    year: 1800,
    date: "约 1800 年制成的馆藏车床",
    era: "industrial",
    track: "machines",
    kind: "product",
    title: "莫兹利精密车床重复切削螺纹",
    place: "英国·伦敦",
    summary: "用丝杠和滑座约束刀具进给，可以按相同螺距重复切削金属螺纹。",
    detail: "莫兹利的手摇车床以齿轮连接主轴与丝杠，使工件转动和刀具纵向进给保持确定的比例。滑座承托刀具，刻度盘帮助控制切削深度。能够反复加工尺寸接近的零件，有利于机器装配、维修和机床本身的制造。",
    links: [
      { label: "英国科学博物馆群·莫兹利原制螺纹切削车床", url: "https://collection.sciencemuseumgroup.org.uk/objects/co46284/henry-maudslays-original-screw-cutting-lathe-c-1800" }
    ],
    related: ["watt-condenser", "ford-assembly-line"],
    keywords: ["精密车床", "金属切削机床", "丝杠", "螺纹", "互换性", "Maudslay", "screw-cutting lathe", "machine tool"]
  },
  {
    id: "jacquard-loom",
    year: 1804,
    date: "1804 年",
    era: "industrial",
    track: "machines",
    kind: "product",
    title: "雅卡尔提花装置",
    place: "法国·里昂",
    summary: "用一串穿孔卡决定织机每一步提起哪些经线。",
    detail: "卡片的孔与无孔使复杂图案可以重复织造，也可以通过更换卡片切换图案。雅卡尔（Joseph Marie Jacquard）在前人的提花装置基础上做成商业化方案。巴贝奇后来采用了类似的穿孔卡思路来描述计算步骤。",
    links: [
      { label: "英国科学博物馆群·雅卡尔织机模型与穿孔卡", url: "https://collection.sciencemuseumgroup.org.uk/objects/co44888/model-of-a-jacquard-loom-with-shuttle-and-components-model-jacquard-loom" }
    ],
    related: ["spinning-jenny", "babbage-analytical-engine"],
    keywords: ["雅卡尔", "提花机", "穿孔卡", "Jacquard loom", "punch card"]
  },
  {
    id: "stockton-darlington-railway",
    year: 1825,
    date: "1825 年 9 月 27 日开通",
    era: "industrial",
    track: "machines",
    kind: "adoption",
    title: "斯托克顿—达灵顿铁路开通",
    place: "英国·英格兰东北部",
    summary: "一条为降低运煤成本而建的公共铁路，用蒸汽机车牵引了载客的开通列车。",
    detail: "当时的公共铁路须允许人们付费使用，车站和支线把煤矿接到城镇和码头。开通列车由后来名为 Locomotion No. 1 的机车牵引，不过最初几年的日常客运仍主要由承包商经营马拉客车，稀少的蒸汽机车优先拉重货。开通日显示了技术可能，日常运营还需稳定的车辆供应与客运组织。",
    links: [
      { label: "英国国家铁路博物馆·机车与开通日记录", url: "https://blog.railwaymuseum.org.uk/shildon-the-cradle-of-the-railways-and-locomotion-no-1/" },
      { label: "英格兰历史遗产局·早期客运与线路档案", url: "https://historicengland.org.uk/whats-new/research/a-brief-overview-of-the-stockton-and-darlington-railway/" }
    ],
    related: ["watt-condenser", "tokaido-shinkansen"]
  },
  {
    id: "faraday-induction",
    year: 1831,
    date: "1831 年 8 月",
    era: "industrial",
    track: "energy",
    kind: "breakthrough",
    title: "法拉第的电磁感应实验",
    place: "英国·伦敦",
    summary: "铁环上的两组线圈表明，变化的磁场可以在另一回路中产生电流。",
    detail: "法拉第（Michael Faraday）接通或断开一组线圈的电流时，另一组线圈出现瞬时感应。这个实验把磁与电的关系变成了可重复观测的过程，发电机和变压器后来都用到了电磁感应。",
    links: [
      { label: "英国皇家研究院·法拉第原始感应环", url: "https://www.rigb.org/explore-science/explore/collection/michael-faradays-ring-coil-apparatus" }
    ],
    related: ["voltaic-pile", "pearl-street-station"],
    keywords: ["法拉第", "电磁感应", "Faraday", "electromagnetic induction"]
  },
  {
    id: "babbage-analytical-engine",
    year: 1834,
    date: "1834–1843 年",
    era: "industrial",
    track: "chips",
    kind: "exploration",
    title: "分析机与洛夫莱斯的程序说明",
    place: "英国·伦敦",
    summary: "巴贝奇设计用穿孔卡控制的通用机械计算机，洛夫莱斯阐述了它可以执行的算法。",
    detail: "巴贝奇在 1834 年构想分析机，逐步把数值存储与运算机构分开，并设计程序控制。1843 年，洛夫莱斯在译注中描述了计算伯努利数的步骤，还探讨了机器处理符号的可能性。完整分析机在当时未建成，留下的图稿和部件体现的是一种计算设计。",
    links: [
      { label: "计算机历史博物馆·分析机设计历程", url: "https://www.computerhistory.org/babbage/history/" },
      { label: "牛津科学史博物馆·巴贝奇与洛夫莱斯原始图稿", url: "https://hsm.ox.ac.uk/node/2750441" }
    ],
    related: ["jacquard-loom", "eniac", "manchester-baby"],
    keywords: ["分析机", "巴贝奇", "洛夫莱斯", "Ada Lovelace", "Analytical Engine"]
  },
  {
    id: "daguerreotype-1839",
    year: 1839,
    date: "1839 年 8 月 19 日公开工艺",
    era: "industrial",
    track: "information",
    kind: "breakthrough",
    title: "达盖尔银版摄影法公开",
    place: "法国巴黎",
    summary: "经过镜头形成的影像可以固定在镀银铜板上，人物和场景由此有了一种可供留存的影像记录。",
    detail: "银版直接形成一幅正像，每块板通常对应一张原件。公开后，银版相馆逐渐出现，摄影可用于制作肖像和记录地点。画面从物理载体变成可由电子设备读取、复制和传输的数据，还需要图像传感器和编码。",
    links: [
      { label: "法国国家图书馆·阿拉戈 1839 年银版摄影报告原件目录", url: "https://catalogue.bnf.fr/ark:/12148/cb300243833" },
      { label: "法国文化部·1839 年工艺公开经过及银版实物", url: "https://histoiredesarts.culture.gouv.fr/Fiches-reperes/Photographie" }
    ],
    related: ["ccd-imaging-1969", "kodak-digital-prototype-1975", "jpeg-t81-1992"],
    keywords: ["银版摄影", "达盖尔照相术", "达盖尔摄影法", "早期照相机", "Daguerre", "daguerreotype", "silvered copper plate"]
  },
  {
    id: "morse-telegraph",
    year: 1844,
    date: "1844 年 5 月",
    era: "industrial",
    track: "networks",
    kind: "product",
    title: "莫尔斯电报线路",
    place: "美国·华盛顿至巴尔的摩",
    summary: "一条示范线路用可编码的电脉冲把文字信号传到另一座城市。",
    detail: "莫尔斯（Samuel Morse）用长短信号传递字符，收报端把讯号留下供人解读。华盛顿至巴尔的摩的演示把信号编码与贯通两地的线路结合起来。电报随后扩展成跨城网络，也催生了更适用于不同语言的代码。",
    links: [
      { label: "美国国会图书馆·1844 年电报纸带", url: "https://www.loc.gov/item/mcc00054/" },
      { label: "美国国家公园管理局·电报网络与代码", url: "https://www.nps.gov/articles/000/the-transcontinental-telegraph.htm" }
    ],
    related: ["voltaic-pile", "bell-telephone", "marconi-wireless"],
    keywords: ["莫尔斯电码", "摩斯电码", "有线电报", "Morse code", "telegraph"]
  },
  {
    id: "singer-sewing-machine", year: 1851, date: "1851 年获专利／1850 年代分期销售", era: "industrial", track: "machines", kind: "product",
    title: "胜家缝纫机与分期购置进入家庭", place: "美国",
    summary: "缝纫机加快了重复缝制，分期销售为部分家庭和小作坊降低了购机时的付款门槛。",
    detail: "艾萨克·辛格在 1851 年取得一项缝纫机改进专利。早期机器价格相对家庭收入较高，合伙人爱德华·克拉克后来采用租购式分期，让购买者可以分次支付。机器提速与获得机器是两件事，家庭和小作坊的使用仍取决于能否负担机价、维修和材料。",
    links: [
      { label: "美国专利 US8294A·辛格 1851 年缝纫机改进专利", url: "https://patents.google.com/patent/US8294A/en" },
      { label: "史密森学会《美国国家博物馆公报》·家庭机型与租购史", url: "https://repository.si.edu/server/api/core/bitstreams/d35563d5-b1a4-4655-8c20-13abafd8419d/content#page=47" }
    ],
    related: ["spinning-jenny", "jacquard-loom"]
  },
  {
    id: "bessemer-steel",
    year: 1856,
    date: "1856 年",
    era: "industrial",
    track: "materials",
    kind: "breakthrough",
    title: "贝塞麦转炉炼钢",
    place: "英国／瑞典",
    summary: "向熔融生铁鼓风加快脱碳，使钢能够以更大批量生产。",
    detail: "贝塞麦（Henry Bessemer）在 1856 年公开其方法，早期工艺受原料成分限制。瑞典工程师约兰·约兰松（Göran Fredrik Göransson）在 1858 年将改进的工艺用于实际规模的炼钢。廉价批量钢随后为铁路、机械与大型结构提供材料。",
    links: [
      { label: "英国科学博物馆·贝塞麦的批量炼钢工艺", url: "https://blog.sciencemuseum.org.uk/onward-ever-sir-henry-bessemer-frs-19-1-1813-15-3-1898/" },
      { label: "英国科学博物馆群·1865 年试产转炉藏品", url: "https://collection.sciencemuseumgroup.org.uk/objects/co19568" },
      { label: "瑞典钢铁工业协会·约兰松的工业化实践", url: "https://www.jernkontoret.se/sv/stalindustrin/stalindustrins-historia/" }
    ],
    related: ["hall-heroult-1886"],
    keywords: ["贝塞麦", "贝色麦", "转炉炼钢", "Bessemer process"]
  },
  {
    id: "bell-telephone",
    year: 1876,
    date: "1876 年 3 月",
    era: "industrial",
    track: "networks",
    kind: "exploration",
    title: "贝尔的电话实验",
    place: "美国·波士顿",
    summary: "电话通过变化的电信号传送可辨识的语音。",
    detail: "贝尔（Alexander Graham Bell）在 3 月取得相关美国专利，并于 3 月 10 日记录一次成功的通话实验。电报传递由人预先编码的字符，语音电话传递随声音变化的信号。短距离实验到商业服务之间，还需要改善话机、线路和接线网络。",
    links: [
      { label: "美国国会图书馆·贝尔实验笔记与专利档案", url: "https://www.loc.gov/collections/alexander-graham-bell-papers/articles-and-essays/telephone-and-multiple-telegraph/" }
    ],
    related: ["morse-telegraph", "marconi-wireless", "bakelite-1907"],
    keywords: ["贝尔", "有线电话", "telephone", "Alexander Graham Bell"]
  },
  {
    id: "otto-four-stroke",
    year: 1876,
    date: "1876 年 3 月样机试运转／1877 年德国专利获准",
    era: "industrial",
    track: "energy",
    kind: "exploration",
    title: "奥托四冲程内燃机完成试运转",
    place: "德国·科隆道依茨",
    summary: "在汽缸内完成进气、压缩、燃烧做功和排气，让燃气直接推动活塞。",
    detail: "这台样机使用燃气，在点火前压缩混合气，使活塞按四个行程完成一轮工作。与蒸汽动力使用锅炉加热工质的办法相比，燃料在内燃机的工作汽缸里释放能量。后续面向道路车辆的发动机还需要在燃料供给、点火、重量和传动上继续改进。",
    links: [
      { label: "辛斯海姆技术博物馆·奥托样机试运转与德国专利档案", url: "https://www.sinsheim.technik-museum.de/en/community/museum-stories/nicolaus-august-otto-and-the-four-stroke-engine/" },
      { label: "道依茨公司档案·1876 年四冲程发动机", url: "https://www.deutz.com/en/news/press-releases/news-detail/125th-anniversary-of-the-death-of-nicolaus-august-otto/" }
    ],
    related: ["watt-condenser", "ford-assembly-line", "fiat-147-ethanol", "electric-cars-2025"],
    keywords: ["奥托循环", "四冲程", "内燃机", "发动机", "煤气机", "Otto cycle", "four-stroke engine", "internal combustion"]
  },
  {
    id: "pearl-street-station",
    year: 1882,
    date: "1882 年 9 月",
    era: "industrial",
    track: "energy",
    kind: "adoption",
    title: "珍珠街供电站投入运行",
    place: "美国·纽约",
    summary: "集中发电和地下线路组成了为一片街区供电的直流系统。",
    detail: "爱迪生团队把发电、配电与用户照明连成一套可经营的系统。直流供电站的早期覆盖面有限，交流配电和变压器随后缓解了较远距离输配电的瓶颈。电力供应走向城市基础设施，机器与照明可以接入同一类公共服务。",
    links: [
      { label: "IEEE·珍珠街供电站及电力分配网络历史", url: "https://doi.org/10.1109/MPE.2024.3464568" }
    ],
    related: ["watt-condenser", "faraday-induction"]
  },
  {
    id: "hall-heroult-1886",
    year: 1886,
    date: "1886 年取得实验结果并申请专利",
    era: "industrial",
    track: "materials",
    kind: "breakthrough",
    title: "霍尔—埃鲁法把铝冶炼推向工业生产",
    place: "美国俄亥俄州、法国",
    summary: "霍尔和埃鲁分别发展出相近的电解制铝工艺，为规模生产轻质金属提供了路径。",
    detail: "1886 年，埃鲁取得法国专利，霍尔在美国提出申请。后来建成的生产设施提高了铝的供应量。钢和铝在强度、重量、成本与供电条件上有不同取舍，铝及铝合金后来用于飞机结构和电子设备外壳。",
    links: [
      { label: "美国化学学会·两地专利时间线和铝的工业化", url: "https://www.acs.org/education/whatischemistry/landmarks/aluminumprocess.html" },
      { label: "美国专利档案·霍尔铝冶炼专利 US400665A", url: "https://patents.google.com/patent/US400665A/en" }
    ],
    related: ["bessemer-steel", "comet-jet-service", "macbook-air-2008"],
    keywords: ["霍尔-埃鲁法", "霍尔-埃鲁工艺", "电解铝", "氧化铝", "轻金属", "Hall-Héroult", "Hall-Heroult", "aluminium", "aluminum smelting"]
  },
  {
    id: "marconi-wireless",
    year: 1895,
    date: "约 1894–1895 年",
    era: "industrial",
    track: "networks",
    kind: "exploration",
    title: "马可尼试验无线电报",
    place: "意大利·博洛尼亚附近",
    summary: "试验把无线电波从实验室现象变成可传递电报信号的手段。",
    detail: "马可尼（Guglielmo Marconi）在里吉（Augusto Righi）的指导下研究赫兹波，再改善发射与接收的距离。后续系统让船舶能够在缺少有线连接的位置发送电报。早期方案传递的是报码信号，广播语音还需要其他电子器件与系统。",
    links: [
      { label: "牛津科学史博物馆·马可尼档案与无线电试验", url: "https://www.mhs.ox.ac.uk/marconi/collection/history.html" }
    ],
    related: ["morse-telegraph", "fleming-valve", "regency-tr1"],
    keywords: ["马可尼", "无线电报", "Marconi", "wireless telegraph"]
  },
  {
    id: "niagara-ac-grid",
    year: 1896,
    date: "1896 年向水牛城送电",
    era: "industrial",
    track: "energy",
    kind: "adoption",
    title: "尼亚加拉水电站用交流电向水牛城送电",
    place: "美国·纽约州",
    summary: "发电机、变压器和输电线组成系统，把较远处的水力变成城市可用的电力。",
    detail: "变压器让交流电能先升压输送，再从远处降压分配给用户。相较于珍珠街供电站给周边街区送直流电，尼亚加拉送电工程展示了把电源选在城市以外的可行性。变压、线路和用户端的用电设备都要能配合。",
    links: [
      { label: "美国国家公园管理局·水力发电与远距离输电史", url: "https://www.nps.gov/articles/5-the-origins-of-hydroelectric-power.htm" },
      { label: "IEEE·电气工程史中的交、直流供电与尼亚加拉", url: "https://www.ewh.ieee.org/r8/germany/ias-pels/m_erlangen/IEEEHistory.pdf#page=6" }
    ],
    related: ["faraday-induction", "pearl-street-station", "calder-hall-1956"],
    keywords: ["交流电", "水力发电", "尼亚加拉", "Niagara", "AC power"]
  },
  {
    id: "wright-powered-flight-1903",
    year: 1903,
    date: "1903 年 12 月 17 日动力试飞",
    era: "electronic",
    track: "machines",
    kind: "exploration",
    title: "莱特兄弟驾驶 Wright Flyer 完成动力试飞",
    place: "美国北卡罗来纳州基尔代维尔山",
    summary: "在滑翔试验基础上把发动机、螺旋桨和操纵结构合在同一架飞机上，验证了短程动力飞行。",
    detail: "莱特兄弟在基蒂霍克附近完成四次试飞。奥维尔驾驶的首次飞行持续 12 秒，飞行约 37 米。短程试飞验证了动力与操纵能在一架飞机上协同工作。定期客运后来还需要更可靠的发动机、更长航程和机场运行保障。",
    links: [
      { label: "史密森国家航空航天博物馆·Wright Flyer 原机与试飞记录", url: "https://airandspace.si.edu/collection-objects/1903-wrightflyer/nasm_A19610048000" },
      { label: "美国国家公园管理局·首次飞行落地点与数据", url: "https://www.nps.gov/places/000/first-flight-landing.htm" }
    ],
    related: ["comet-jet-service"],
    keywords: ["莱特兄弟", "飞行者一号", "动力飞行", "早期飞机", "莱特飞行器", "Wright Brothers", "Wright Flyer", "Kitty Hawk"]
  },
  {
    id: "fleming-valve",
    year: 1904,
    date: "1904–1907 年",
    era: "electronic",
    track: "chips",
    kind: "breakthrough",
    title: "从真空二极管到三极管",
    place: "英国／美国",
    summary: "电子管先用于检波，加入控制栅极后又提供了放大电信号的办法。",
    detail: "弗莱明（John Ambrose Fleming）1904 年把双电极热电子管用于无线电信号检波，使电流主要沿一个方向流过。德福雷斯特（Lee de Forest）随后试制 Audion 三极管，栅极可控制电流，后来成为放大与电子开关的基础之一。真空管需要加热，体积和耗电在大规模电路中成为明显制约。",
    links: [
      { label: "英国科学博物馆群·1904 年弗莱明二极管", url: "https://collection.sciencemuseumgroup.org.uk/objects/co8362001" },
      { label: "史密森学会·德福雷斯特 Audion 实验管", url: "https://americanhistory.si.edu/collections/object/nmah_1289117" }
    ],
    related: ["marconi-wireless", "eniac", "point-contact-transistor"]
  },
  {
    id: "bakelite-1907",
    year: 1907,
    date: "1907 年实验记录／1909 年公开报告",
    era: "electronic",
    track: "materials",
    kind: "breakthrough",
    title: "电木为电器提供可模压的绝缘材料",
    place: "美国纽约州扬克斯",
    summary: "贝克兰试制电木。电木常被列为第一种全合成塑料。它可模压成重复的形状，适合批量制造电器部件。",
    detail: "实验记录与公开报告之间相隔两年。电木固化后形状稳定，早期工业用途包括电工绝缘件，随后也用于电话机及收音机的外壳。材料容易做出相同形状的零件，但韧性和配色受到限制。",
    links: [
      { label: "美国化学学会·1907 年实验记录及早期电器用途", url: "https://www.acs.org/education/whatischemistry/landmarks/bakelite.html" },
      { label: "英国科学博物馆馆藏·电木外壳收音机", url: "https://collection.sciencemuseumgroup.org.uk/objects/co8645941/ekco-ad36-radio-receiver-in-phenolic-plastic-case-1935" }
    ],
    related: ["bell-telephone", "radiola-iii-1924"],
    keywords: ["贝克兰", "酚醛树脂", "热固性塑料", "合成塑料", "绝缘材料", "胶木", "Bakelite", "Baekeland", "phenolic resin"]
  },
  {
    id: "ford-assembly-line",
    year: 1913,
    date: "1913 年",
    era: "electronic",
    track: "machines",
    kind: "adoption",
    title: "福特的移动装配线",
    place: "美国·密歇根州海兰帕克",
    summary: "把可互换零件、岗位分工和连续移动的工件组合成规模化装配流程。",
    detail: "福特把移动装配用于 T 型车生产，零件和半成品沿生产线依次到达固定工位。规模化降低单位制造成本，固定节拍也改变了工人的工作方式。生产效率来自整套工厂组织和工艺的配合。",
    links: [
      { label: "亨利·福特博物馆·移动装配线及历史照片", url: "https://www.thehenryford.org/collections/explore/sets/detail/henry-ford-assembly-line" },
      { label: "美国机械工程师学会·福特 T 型车与制造工艺", url: "https://www.asme.org/about-asme/engineering-history/landmarks/233-model-t" }
    ],
    related: ["maudslay-lathe", "otto-four-stroke"],
    keywords: ["福特", "流水线", "装配线", "量产", "moving assembly line", "Ford"]
  },
  {
    id: "baird-mechanical-television",
    year: 1926,
    date: "1926 年 1 月",
    era: "electronic",
    track: "information",
    kind: "exploration",
    title: "贝尔德的机械电视",
    place: "英国·伦敦",
    summary: "机械扫描把连续画面转成可传输的信号，再在接收端重组图像。",
    detail: "贝尔德（John Logie Baird）用早期接收机向皇家研究院成员展示活动影像。低扫描线数的机械系统足以验证远程画面可行，提高分辨率和改进画面稳定性却很困难。后来英国广播在比较机械与电子扫描方案后采用电子方案。",
    links: [
      { label: "英国科学博物馆群·1926 年演示接收机藏品", url: "https://collection.sciencemuseumgroup.org.uk/objects/co34789/experimental-television-receiver-used-by-jl-baird-in-demonstration-made-1925-1926" },
      { label: "英国国家科学与媒体博物馆·电视广播时间线", url: "https://blog.scienceandmediamuseum.org.uk/history-of-british-television-timeline/" }
    ],
    related: ["marconi-wireless", "fleming-valve", "bbc-electronic-television"]
  },
  {
    id: "ge-monitor-top", year: 1927, date: "1927 年上市", era: "electronic", track: "machines", kind: "product",
    title: "GE Monitor Top 家用电冰箱上市", place: "美国",
    summary: "电冰箱把较稳定的低温储存带入厨房，家庭逐渐可以靠机器保存食物。",
    detail: "此前许多家庭依靠需要补充冰块的冰柜。GE 推出将压缩机放在柜顶的 Monitor Top，制冷由内置机器承担。稳定保冷延长了家庭储存熟食和易腐食品的时间，但采用速度还取决于有没有家用电、售价能否负担，以及能否取得贷款。",
    links: [
      { label: "史密森学会·从家庭冰柜到电冰箱的历史", url: "https://www.americanhistory.si.edu/explore/stories/keeping-your-food-cool-ice-harvesting-electric-refrigeration" },
      { label: "奥尔巴尼历史与艺术学院·Monitor Top 器物、早期广告与价格", url: "https://www.albanyinstitute.org/online-exhibition/50-objects/section/ge-monitor-top-refrigerator" }
    ],
    related: ["pearl-street-station", "niagara-ac-grid"]
  },
  {
    id: "bbc-electronic-television", year: 1937, date: "1936 年交替播出／1937 年 2 月选定制式", era: "electronic", track: "information", kind: "adoption",
    title: "BBC 试播两套电视制式后采用电子方案", place: "英国·伦敦亚历山德拉宫",
    summary: "贝尔德 240 线系统与马可尼—EMI 405 线电子系统交替播出，随后伦敦电视服务统一到 405 线制式。",
    detail: "1936 年 11 月正式开播后，两套制式轮流运行，让制作方能够在播出中比较。1937 年 2 月 5 日，英国邮政大臣宣布接受采用统一制式的建议，BBC 年鉴记载 2 月 8 日起按新制式播出。这里记录的是伦敦电视服务的选择，各地后来还采用过其他电视标准。",
    links: [
      { label: "BBC 1937 年鉴·交替播出与统一制式记录", url: "https://worldradiohistory.com/UK/BBC/BBC-Annual/BBC-Year-Book-1937.pdf#page=145" },
      { label: "亚历山德拉宫档案·两个演播室与 405 线电子制式", url: "https://www.alexandrapalace.com/our-history/bbc-at-the-palace/" },
    ],
    related: ["baird-mechanical-television", "fleming-valve"],
  },
  {
    id: "penicillin-manufacture", year: 1944, date: "1944 年规模生产", era: "electronic", track: "health", kind: "adoption",
    title: "青霉素从实验室走到规模生产", place: "英国、美国",
    summary: "医学研究、制造工艺和跨机构协作，让原本稀缺的青霉素可以扩大供应。",
    detail: "弗莱明在 1928 年观察到抑菌现象，十多年后牛津团队推进了疗效研究。战争时期，研究人员和企业解决了产量、纯度和设施等问题。1944 年的供应规模标志着从研究结果到可大量交付的药物迈了一步。",
    links: [{ label: "美国化学会·青霉素规模生产史", url: "https://www.acs.org/education/whatischemistry/landmarks/penicillin.html" }],
  },
  {
    id: "eniac",
    year: 1946,
    date: "1946 年 2 月",
    era: "electronic",
    track: "chips",
    kind: "breakthrough",
    title: "ENIAC 公开亮相",
    place: "美国·费城",
    summary: "大量真空管组成可为多种数值问题重新配置的电子数字计算机。",
    detail: "ENIAC 以电子开关代替大量机械运动，显著提高算术速度。最初换任务要重设开关和接线，编程和调试需要专门人员。后来把指令和数据一起存入电子存储器的实验，进一步降低了更换程序的成本。",
    links: [
      { label: "宾夕法尼亚大学·ENIAC 公开日期、设计与编程员", url: "https://penntoday.upenn.edu/news/worlds-first-general-purpose-computer-turns-75" }
    ],
    related: ["fleming-valve", "babbage-analytical-engine", "manchester-baby"],
    keywords: ["ENIAC", "真空管计算机", "电子数字计算机", "programming by wiring"]
  },
  {
    id: "point-contact-transistor",
    year: 1947,
    date: "1947 年 12 月",
    era: "electronic",
    track: "chips",
    kind: "breakthrough",
    title: "点接触晶体管",
    place: "美国·新泽西州贝尔实验室",
    summary: "在锗上制成固态放大器，为电子开关摆脱真空管提供了路径。",
    detail: "巴丁（John Bardeen）和布拉顿（Walter Brattain）用两个距离很近的触点在锗上验证放大。点接触器件不易可靠制造，早期晶体管还沿着结型等其他结构发展。法国的马塔雷与韦尔克也在 1948 年独立做出类似器件。",
    links: [
      { label: "计算机历史博物馆·贝尔实验室点接触晶体管", url: "https://www.computerhistory.org/siliconengine/invention-of-the-point-contact-transistor/" },
      { label: "计算机历史博物馆·美欧两地的晶体管节点", url: "https://www.computerhistory.org/siliconengine/timeline/" }
    ],
    related: ["fleming-valve", "regency-tr1", "kilby-integrated-circuit"],
    keywords: ["贝尔实验室", "点接触晶体管", "半导体", "point-contact transistor", "Bell Labs"]
  },
  {
    id: "manchester-baby",
    year: 1948,
    date: "1948 年 6 月",
    era: "electronic",
    track: "chips",
    kind: "exploration",
    title: "曼彻斯特 Baby 运行存储程序",
    place: "英国·曼彻斯特",
    summary: "把指令放进电子存储器的试验机成功运行了首段程序。",
    detail: "曼彻斯特大学把试验机用于验证电子存储性能，也证明程序可以通过改写存储内容来更换。设备能做的计算很有限，却验证了日后通用计算机的一项核心组织方式。",
    links: [
      { label: "曼彻斯特大学计算机史档案·Baby 首次运行", url: "https://www.curation.cs.manchester.ac.uk/digital60/www.digital60.org/birth/index.html" }
    ],
    related: ["eniac", "intel-4004", "ibm-pc", "fortran-1957"],
    keywords: ["曼彻斯特婴儿机", "存储程序", "Manchester Baby", "SSEM", "stored-program computer"]
  },
  {
    id: "comet-jet-service",
    year: 1952,
    date: "1952 年 5 月 2 日投入航线",
    era: "electronic",
    track: "machines",
    kind: "product",
    title: "彗星客机开通商业喷气客运",
    place: "英国／非洲航线",
    summary: "英国海外航空公司把喷气动力用于定期民航客运。",
    detail: "喷气发动机使航班可以用更快的巡航速度载客。1954 年两起失事后的残骸调查和试验把问题追到增压客舱的结构疲劳。定期载客带来反复增压和卸压，从试飞成功到稳定商业运营，还需要验证结构如何承受长期循环。",
    links: [
      { label: "英国皇家空军博物馆·彗星客机投入运营记录", url: "https://www.rafmuseum.org.uk/our-collection/supporting-research/archive-exhibitions/comet-enters-service/" },
      { label: "英国皇家航空研究院·彗星客机事故原报告（FAA 存档）", url: "https://www.faa.gov/sites/faa.gov/files/2022-10/G-ALYP_Report_0.pdf" }
    ],
    related: ["tokaido-shinkansen", "hall-heroult-1886", "wright-powered-flight-1903"]
  },
  {
    id: "bell-silicon-solar-cell", year: 1954, date: "1954 年 4 月 25 日演示", era: "electronic", track: "energy", kind: "breakthrough",
    title: "贝尔实验室演示实用硅太阳能电池", place: "美国·新泽西州",
    summary: "硅光伏器件把阳光直接转换为电能，将光伏推进到能给小型设备供电的阶段。",
    detail: "贝尔实验室的研究人员在此前硅光电研究的基础上制成了实用器件。初期成本较高，较适合体积和维护条件严格的用途。公开演示和后来大规模装机有不同的历史时间。",
    links: [
      { label: "史密森学会·实验太阳能电池组件馆藏", url: "https://www.si.edu/object/nmah_1347671" },
      { label: "美国物理学会·1954 年演示记录", url: "https://www.aps.org/apsnews/2009/04/bell-labs-silicon-solar-cell" },
    ],
    related: ["calder-hall-1956"]
  },
  {
    id: "regency-tr1",
    year: 1954,
    date: "1954 年",
    era: "electronic",
    track: "chips",
    kind: "product",
    title: "Regency TR-1 晶体管收音机",
    place: "美国",
    summary: "把晶体管做成可以随身携带的消费电子产品。",
    detail: "TR-1 以晶体管替代需要加热的真空管，缩小了收音机和电源的体积。首代产品的售价与收听性能仍有限制，但收音机已经可以带到室外，这把固态技术的价值转化成了普通人能感受到的使用变化。",
    links: [
      { label: "史密森学会·Regency TR-1 实物藏品", url: "https://www.americanhistory.si.edu/collections/object/nmah_713528?form=FUNPYRYGFFP" },
      { label: "计算机历史博物馆·早期晶体管消费品", url: "https://www.computerhistory.org/siliconengine/transistorized-consumer-products-appear/" }
    ],
    related: ["point-contact-transistor", "marconi-wireless"]
  },
  {
    id: "ideal-x-container-shipping", year: 1956, date: "1956 年 4 月商业航次／1968 年 ISO 规范", era: "electronic", track: "machines", kind: "adoption",
    title: "Ideal X 用整箱换装改写商业海运", place: "美国·纽瓦克港至休斯敦港",
    summary: "港口可把预先装好的整箱从卡车换到船上，减少在码头逐件搬运。",
    detail: "1956 年的航次把金属箱和配套卡车运输组织成一项商业服务。这条航线所用的是与当时自家运输体系相配的箱体。1968 年 ISO 的货运集装箱尺寸与额定能力规范属于后续标准化，使不同运营者有了共同规格。港口、船舶、公路与铁路还需要能处理这些箱体的设备和场地。",
    links: [
      { label: "休斯敦港·Ideal X 商业航次和早期箱体规格", url: "https://porthouston.com/ideal-x/" },
      { label: "国际标准化组织·ISO/R 668:1968 标准条目", url: "https://www.iso.org/standard/983.html" },
      { label: "ISO/R 668:1968 标准原文影印·集装箱规格", url: "https://cdn.standards.iteh.ai/samples/983/06fafd8a30a34faf8f40af82e5c368f1/ISO-R-668-1968.pdf" }
    ],
    related: ["uluburun-shipwreck", "stockton-darlington-railway"]
  },
  {
    id: "dartmouth-ai",
    year: 1956,
    date: "1955 年提案／1956 年夏",
    era: "electronic",
    track: "ai",
    kind: "exploration",
    title: "达特茅斯人工智能研究计划",
    place: "美国·新罕布什尔州汉诺威",
    summary: "研究者用“人工智能”为一组机器推理、学习和语言问题命名。",
    detail: "麦卡锡、明斯基、罗切斯特和香农在 1955 年提交提案，研究活动于 1956 年夏举行。提案同时讨论语言、抽象、神经网络和自我改进等方向。它把原先彼此分散的问题放到一个研究议程中，此后多种方法并行发展。",
    links: [
      { label: "约翰·麦卡锡档案·1955 年达特茅斯方案原文", url: "https://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html" },
      { label: "达特茅斯学院·研究活动历史", url: "https://admissions.dartmouth.edu/follow/3d-magazine/dartmouth-and-dawn-ai" }
    ],
    related: ["rosenblatt-perceptron", "eliza", "deep-blue"]
  },
  {
    id: "calder-hall-1956",
    year: 1956,
    date: "1956 年 8 月并网／10 月 17 日正式启用",
    era: "electronic",
    track: "energy",
    kind: "adoption",
    title: "考尔德霍尔核电站接入英国公共电网",
    place: "英国坎布里亚郡塞拉菲尔德",
    summary: "考尔德霍尔是早期商用核电站之一，电力接入公共电网后供用户使用。",
    detail: "电网让新增电源能够经过既有输配电体系服务用户。考尔德霍尔先并网，随后正式启用。与同时期探索直接将阳光转成电能的硅太阳能电池相比，这是一种在大型电站集中供电的路线。",
    links: [
      { label: "英国政府·考尔德霍尔正式启用和运行档案", url: "https://www.gov.uk/government/case-studies/calder-hall-decommissioning-the-worlds-first-commercial-nuclear-power-station" },
      { label: "塞拉菲尔德运营方档案·1956 年并网记录", url: "https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/625719/sellafield-magazine-issue-4.pdf#page=50" }
    ],
    related: ["niagara-ac-grid", "bell-silicon-solar-cell"],
    keywords: ["考尔德霍尔", "卡尔德霍尔", "商用核电站", "民用核电", "并网", "Calder Hall", "Sellafield", "commercial nuclear power"]
  },
  {
    id: "sputnik-1",
    year: 1957,
    date: "1957 年 10 月",
    era: "electronic",
    track: "machines",
    kind: "breakthrough",
    title: "斯普特尼克 1 号进入轨道",
    place: "苏联·今哈萨克斯坦",
    summary: "首颗人造地球卫星验证了把设备送入轨道并从地面接收其信号的能力。",
    detail: "苏联将一个带无线电发射机的小型球形卫星送入近地轨道。地面可以监听它发出的信号并跟踪经过时间。此后进入轨道逐渐成为通信、观测和导航基础设施的共同前提。",
    links: [
      { label: "NASA·斯普特尼克 1 号入轨与地面信号", url: "https://www.nasa.gov/history/65-years-ago-sputnik-ushers-in-the-space-age/" }
    ]
  },
  {
    id: "fortran-1957",
    year: 1957,
    date: "1957 年商业发布",
    era: "electronic",
    track: "chips",
    kind: "product",
    title: "Fortran 用公式和控制语句表达计算",
    place: "美国·IBM",
    summary: "研究人员可以按接近数学记号的形式写程序，由编译器将其翻译为机器指令。",
    detail: "约翰·巴克斯带领团队为 IBM 704 开发 Fortran 和配套编译器。程序员可以用公式、循环和条件表达求解步骤，编译器负责生成并优化机器指令。此后不同计算机有了各自的编译器，复用程序逐渐可行，实际移植仍要考虑语言版本和机器差异。",
    links: [
      { label: "IBM 历史档案·Fortran 编译器与 1957 年商业发布", url: "https://www.ibm.com/history/fortran" },
      { label: "计算机历史博物馆软件保存项目·IBM 704 Fortran 文档与程序", url: "https://softwarepreservation.computerhistory.org/FORTRAN/index.html" }
    ],
    related: ["manchester-baby", "unix-time-sharing"],
    keywords: ["FORTRAN", "Fortran I", "福传", "公式翻译", "Formula Translation", "高级语言", "编译器", "IBM 704", "John Backus"]
  },
  {
    id: "rosenblatt-perceptron",
    year: 1958,
    date: "1958 年",
    era: "electronic",
    track: "ai",
    kind: "exploration",
    title: "罗森布拉特的感知机",
    place: "美国·康奈尔航空实验室",
    summary: "尝试用样例修正分类器的连接权重，让机器从训练数据中获得模式识别能力。",
    detail: "罗森布拉特（Frank Rosenblatt）的论文描述了可调整权重的学习模型，他也在这一时期用软硬件实验演示模式识别。单层感知机对给定输入特征只能做线性判别，复杂分类需要改变特征表示或增加可学习的层。它体现了一条从样例学习的研发路径。",
    links: [
      { label: "康奈尔大学·感知机研究与硬件演示", url: "https://psychology.cornell.edu/news/professors-perceptron-paved-way-ai-60-years-too-soon" },
      { label: "罗森布拉特 1958 年原始论文扫描件", url: "https://training.incf.org/sites/default/files/2023-05/Rosenblatt%20-%20The%20perceptron.pdf#page=1" }
    ],
    related: ["dartmouth-ai", "eliza"]
  },
  {
    id: "kilby-integrated-circuit",
    year: 1958,
    date: "1958–1960 年",
    era: "electronic",
    track: "chips",
    kind: "breakthrough",
    title: "集成电路从原型进入平面制造",
    place: "美国·得克萨斯州／加利福尼亚州",
    summary: "把多个器件做在同一半导体上，再解决片上连线和批量制造。",
    detail: "基尔比（Jack Kilby）在 1958 年用同一锗片上的元件和细金线做出可工作的振荡电路。随后，霍尔尼的硅平面工艺与诺伊斯的片上互连方案为 1960 年的平面集成电路提供制造路径。互连和制造的改进使同一片上可以可靠地集成越来越多元件。",
    links: [
      { label: "计算机历史博物馆·基尔比的实物原型", url: "https://www.computerhistory.org/revolution/digital-logic/12/276/1413" },
      { label: "计算机历史博物馆·首批平面集成电路", url: "https://www.computerhistory.org/siliconengine/first-planar-integrated-circuit-is-fabricated/" }
    ],
    related: ["point-contact-transistor", "mos-transistor", "intel-4004"],
    keywords: ["基尔比", "诺伊斯", "集成电路", "微芯片", "Jack Kilby", "Robert Noyce", "integrated circuit", "IC"]
  },
  {
    id: "mos-transistor",
    year: 1960,
    date: "1960 年演示",
    era: "electronic",
    track: "chips",
    kind: "breakthrough",
    title: "MOS 场效应晶体管演示",
    place: "美国·贝尔实验室",
    summary: "用绝缘层隔开的栅极电场控制硅沟道，建立高密度集成的一条路线。",
    detail: "阿塔拉（Mohamed Atalla）与姜大元（Dawon Kahng）借硅表面氧化层实现工作的 MOS 器件，并在 1960 年公开演示。早期产品化受工艺可靠性限制。继续改进后，以 MOS 器件构成的 CMOS 工艺成为数字芯片广泛采用的技术。",
    links: [
      { label: "计算机历史博物馆·MOS 器件早期演示及发展", url: "https://computerhistory.org/blog/13-sextillion-counting-the-long-winding-road-to-the-most-frequently-manufactured-human-artifact-in-history/" },
      { label: "计算机历史博物馆·首款商业 MOS 集成电路", url: "https://www.computerhistory.org/siliconengine/first-commercial-mos-ic-introduced/" }
    ],
    related: ["point-contact-transistor", "kilby-integrated-circuit", "intel-4004"],
    keywords: ["MOSFET", "场效应晶体管", "金属氧化物半导体", "MOS transistor"]
  },
  {
    id: "unimate-gm", year: 1961, date: "1961 年上线使用", era: "electronic", track: "machines", kind: "adoption",
    title: "Unimate 工业机器人接手铸造工位", place: "美国·新泽西州通用汽车工厂",
    summary: "工厂把高温压铸机的重复卸件任务交给可编程机械臂。",
    detail: "通用汽车在 1961 年把一台 Unimate 装到生产线上，让它从压铸机取出部件。固定工位、重复动作和明确的交接点使机器可以接手这种危险或单调的工作。当时的设备围绕特定动作和工位配置，换任务还要重新安排程序及现场设施。",
    links: [
      { label: "亨利·福特博物馆·通用汽车 1961 年使用的 Unimate 馆藏", url: "https://www.thehenryford.org/collections/explore/artifact/183434" },
      { label: "计算机历史博物馆·1961 年 Unimate 上线记录", url: "https://www.computerhistory.org/timeline/1961/" }
    ],
    related: ["ford-assembly-line", "waymo-one-2020"]
  },
  {
    id: "ibm-system-360",
    year: 1964,
    date: "1964 年 4 月 7 日发布",
    era: "electronic",
    track: "chips",
    kind: "product",
    title: "IBM System/360 让不同型号共享体系结构",
    place: "美国",
    summary: "一系列性能不同的大型机采用兼容的体系结构，扩大了程序和外设的复用范围。",
    detail: "组织以往升级机器时，往往也得重写程序或更换外设。System/360 以共用的指令与输入输出约定设计产品系列，用户可以按业务量选择机器并逐步升级。1964 年是系列对外公布的时间，首批商业客户在 1965 年陆续收到设备。",
    links: [
      { label: "IBM 档案·System/360 的发布与兼容设计", url: "https://www.ibm.com/history/system-360" },
      { label: "IBM·System/360 首批型号及交付时间", url: "https://public.dhe.ibm.com/s390/zos/racf/pdf/VSC_2024_History_of_IBM_System_360.pdf#page=30" }
    ],
    related: ["eniac", "unix-time-sharing", "ibm-pc", "codd-relational-model-1970"],
    keywords: ["System/360", "IBM S/360", "大型机", "软件兼容", "mainframe"]
  },
  {
    id: "tokaido-shinkansen",
    year: 1964,
    date: "1964 年",
    era: "electronic",
    track: "machines",
    kind: "adoption",
    title: "东海道新干线通车",
    place: "日本·东京至大阪",
    summary: "面向高速行车的新线路将列车、轨道、供电和信号系统一起投入运营。",
    detail: "东海道新干线经过东京、名古屋与大阪等都会区。线路开通初期把东京至大阪的列车运行时间缩短到约四小时，后续缩至约三小时十分钟。它展示了高速铁路作为整套运输系统长期运行的可能。",
    links: [
      { label: "JR 东海·东海道新干线开通及初期运行时间", url: "https://company.jr-central.co.jp/company/business-history/" },
      { label: "JR 东海·东海道新干线线路与服务", url: "https://global.jr-central.co.jp/en/company/about_shinkansen/" }
    ],
    related: ["bessemer-steel", "stockton-darlington-railway"]
  },
  {
    id: "eliza",
    year: 1966,
    date: "1966 年论文",
    era: "electronic",
    track: "ai",
    kind: "exploration",
    title: "ELIZA 文本对话程序",
    place: "美国·麻省理工学院",
    summary: "依靠关键词、分解规则和句式模板，程序可以用文本接续人类的输入。",
    detail: "魏泽鲍姆（Joseph Weizenbaum）把对话脚本和处理程序分开，最著名的脚本模仿一种带有反问和复述的咨询对话。可处理的输入和回应方式由脚本的匹配规则和模板决定。这个试验展示了有限的语言处理也能产生表面连贯的对话。",
    links: [
      { label: "魏泽鲍姆·ELIZA 原始论文（马里兰大学巴尔的摩县分校存档）", url: "https://courses.cs.umbc.edu/undergraduate/CMSC331/resources/papers/eliza.january1966.html" }
    ],
    related: ["dartmouth-ai", "rosenblatt-perceptron"]
  },
  {
    id: "green-revolution-wheat", year: 1966, date: "1965 年试种／1966—1967 年扩大推广", era: "electronic", track: "materials", kind: "adoption",
    title: "半矮秆高产小麦在印度和巴基斯坦扩大种植", place: "墨西哥、印度、巴基斯坦",
    summary: "育种与配套灌溉、投入品和农业服务结合，推动南亚部分地区增加小麦产量。",
    detail: "墨西哥育成的半矮秆小麦经印度和巴基斯坦科研人员试种后扩大推广。这些品种在有灌溉和肥料条件的地块更容易实现增产。印度旁遮普的扩散记录显示，大农户先采用，随后小农户和租地农户也开始采用。能否取得种子、供水、信贷和投入品，影响谁可以先从高产品种获益。",
    links: [
      { label: "诺贝尔奖档案·博洛格演讲中的 1965 年田间试验与印巴推广", url: "https://www.nobelprize.org/prizes/peace/1970/borlaug/lecture/" },
      { label: "国际玉米小麦改良中心·斯瓦米纳坦与印度的育种和推广", url: "https://www.cimmyt.org/news/farewell-to-the-father-of-the-green-revolution-in-india-m-s-swaminathan/" },
      { label: "世界银行《2008 年世界发展报告》·旁遮普的采用条件与先后顺序", url: "https://documents1.worldbank.org/curated/en/948041468152100530/pdf/108870REPLACEMENT0WDR01982.pdf#page=82" }
    ],
    related: ["southwest-asian-cereals", "dujiangyan-irrigation"]
  },
  {
    id: "unix-time-sharing",
    year: 1969,
    date: "1969 年原型",
    era: "electronic",
    track: "chips",
    kind: "exploration",
    title: "贝尔实验室开始开发 Unix 分时系统",
    place: "美国·贝尔实验室",
    summary: "从一台小型机上的实验起步，逐步发展出服务多用户的交互式操作系统。",
    detail: "肯·汤普森和丹尼斯·里奇等人在 PDP-7 上做出早期系统，后来迁移到 PDP-11。用户可使用终端与系统交互，在文件和命令工具之间组织工作。1974 年论文介绍的是已经发展多年的系统，后续的可移植性研究又让它能适配不同机器。",
    links: [
      { label: "丹尼斯·里奇·《Unix 分时系统的演变》", url: "https://www.nokia.com/bell-labs/about/dennis-m-ritchie/hist.pdf" },
      { label: "汤普森、里奇·《Unix 分时系统》论文早期版本的期刊重刊", url: "https://cm-bell-labs.github.io/who/dmr/cacm.html" }
    ],
    related: ["ibm-system-360", "xerox-alto", "fortran-1957", "linux-kernel-1991"],
    keywords: ["UNIX", "尤尼克斯", "分时系统", "命令行", "time-sharing", "Bell Labs"]
  },
  {
    id: "arpanet",
    year: 1969,
    date: "1969 年 10 月",
    era: "electronic",
    track: "networks",
    kind: "exploration",
    title: "ARPANET 首次主机通信",
    place: "美国·加州大学洛杉矶分校至斯坦福研究所",
    summary: "研究网络用分组交换在相距遥远的两台电脑间传递数据。",
    detail: "UCLA 和 SRI 在 10 月 29 日试连。操作员试图传送 LOGIN，系统中途出错，只送达前两个字母 LO。首次实验验证了两端能够联网，后来仍需共同协议才能把不同的分组网络互联起来。",
    links: [
      { label: "UCLA·参与者保存的 ARPANET 首条消息日志", url: "https://www.lk.cs.ucla.edu/internet_first_words.html" },
      { label: "互联网协会·早期网络与协议历史", url: "https://www.internetsociety.org/internet/history-internet/brief-history-internet/" }
    ],
    related: ["tcp-ip-transition", "world-wide-web", "china-internet", "public-key-cryptography"],
    keywords: ["ARPANET", "阿帕网", "阿帕网络", "分组交换", "packet switching"]
  },
  {
    id: "codd-relational-model-1970",
    year: 1970,
    date: "1970 年 6 月发表论文",
    era: "electronic",
    track: "chips",
    kind: "breakthrough",
    title: "科德提出关系型数据模型",
    place: "美国加州圣何塞·IBM 研究实验室",
    summary: "用表来组织记录及其关系，让程序可以描述查询所需的数据，由数据库管理实际存储。",
    detail: "早期应用往往必须了解数据的内部组织和访问路径。科德的设计把数据如何关联与机器如何保存它分开，后来由 System R 等软件验证，查询语言和数据库产品也逐步形成。此节点记录模型论文的发表。",
    links: [
      { label: "IBM 研究档案·科德 1970 年论文与摘要", url: "https://research.ibm.com/publications/a-relational-model-of-data-for-large-shared-data-banks" },
      { label: "IBM 数据库档案·System R、SQL 与后续产品", url: "https://www.ibm.com/history/relational-database" }
    ],
    related: ["ibm-ramac-1956", "ibm-system-360", "aws-cloud-2006"],
    keywords: ["关系型数据库", "关系数据库", "数据模型", "科德", "数据库管理系统", "RDBMS", "relational model", "relational database", "Edgar F. Codd", "SQL", "System R"]
  },
  {
    id: "first-clinical-ct", year: 1971, date: "1971 年首次用于临床", era: "digital", track: "health", kind: "adoption",
    title: "EMI 脑部 CT 扫描仪进入医院", place: "英国·伦敦温布尔登",
    summary: "计算机把多角度的 X 射线测量重建成断层图，使医生能从分层影像观察脑组织。",
    detail: "EMI 脑扫描仪于 1971 年在温布尔登的专科医院投入临床。扫描系统把不同方向的测量送入计算机，形成分层影像供医生分析。首台系统针对脑部，落地依赖医院的成像设备、计算设备和专业人员。",
    links: [
      { label: "英国科学博物馆群·首台临床 EMI 脑扫描仪馆藏", url: "https://collection.sciencemuseumgroup.org.uk/objects/co134790" },
      { label: "Hounsfield·CT 系统原论文书目及 DOI（1973）", url: "https://pubmed.ncbi.nlm.nih.gov/4757352/" }
    ],
    related: ["manchester-baby", "bell-silicon-solar-cell"]
  },
  {
    id: "intel-4004",
    year: 1971,
    date: "1971 年 11 月",
    era: "digital",
    track: "chips",
    kind: "product",
    title: "Intel 4004 微处理器",
    place: "美国／日本",
    summary: "商业芯片把可编程中央处理器整合到单片硅上。",
    detail: "英特尔为日本计算器厂商 Busicom 开发一组芯片，其中 4004 集中承担中央处理功能。它仍需要配套存储和输入输出芯片，但同一 CPU 可通过程序适应不同设备，降低了反复设计专用逻辑的成本。",
    links: [
      { label: "英特尔档案·Intel 4004 与 Busicom 合作", url: "https://www.intel.com/content/www/us/en/history/virtual-vault/articles/the-intel-4004.html" }
    ],
    related: ["mos-transistor", "apple-ii", "ibm-pc", "geforce-256"],
    keywords: ["4004", "英特尔", "微处理器", "CPU", "Intel 4004", "microprocessor"]
  },
  {
    id: "xerox-alto",
    year: 1973,
    date: "1973 年",
    era: "digital",
    track: "chips",
    kind: "exploration",
    title: "Xerox Alto 图形工作站",
    place: "美国·施乐帕洛阿尔托研究中心",
    summary: "一台研究计算机把鼠标、位图显示和局域网结合起来。",
    detail: "Alto 让使用者在屏幕上直接编辑图文，并通过实验性的以太网共享资源。研制和部署主要面向研究人员，原型的成本与市场条件限制了普及。随后进入市场的图形计算机沿用了其中许多交互与联网思路。",
    links: [
      { label: "计算机历史博物馆·Xerox Alto 技术与源代码档案", url: "https://computerhistory.org/blog/xerox-alto-source-code/" }
    ],
    related: ["apple-ii", "ibm-pc", "world-wide-web"],
    keywords: ["Alto", "施乐", "图形用户界面", "GUI", "Xerox PARC"]
  },
  {
    id: "india-site-satellite-education",
    year: 1975,
    date: "1975–1976 年试验",
    era: "digital",
    track: "networks",
    kind: "exploration",
    title: "印度用卫星向乡村试播教育电视",
    place: "印度·六个邦",
    summary: "SITE 项目使用美国 ATS-6 卫星，把教育节目送到约 2,400 个村庄。",
    detail: "项目需要在印度制作节目、搭建地面接收设施，并安排学校教学与成人教育的不同播出时段。为期约一年的实验让团队看到从天上送信号到村庄真正观看节目需要哪些环节。它既检验了传输，也检验了面向不同受众组织服务的办法。",
    links: [
      { label: "印度空间研究组织·SITE 项目与试播覆盖", url: "https://www.isro.gov.in/ISRO_EN/genesis.html" },
      { label: "NASA 技术报告库·ATS-6 教育电视试验计划", url: "https://ntrs.nasa.gov/citations/19760034939" }
    ],
    related: ["sputnik-1", "beidou-3-2020"]
  },
  {
    id: "public-key-cryptography",
    year: 1976,
    date: "1976 年 11 月论文／1977 年 4 月 RSA 技术报告",
    era: "digital",
    track: "networks",
    kind: "breakthrough",
    title: "公钥密码学提出网络密钥协商与数字签名方法",
    place: "美国·斯坦福大学与麻省理工学院",
    summary: "公开信息和私密密钥分别使用，可以在网络上建立加密连接，也可以核验数字签名。",
    detail: "迪菲与赫尔曼在 1976 年论文中讨论了如何在公开通信信道上协商密钥。里维斯特、沙米尔与阿德尔曼在 1977 年技术报告中给出一种公钥加密和数字签名方案，后来称为 RSA。这些方法为 HTTPS 和在线交易所需的安全通信提供了基础，实际系统还需要认证、协议和密钥管理共同配合。",
    links: [
      { label: "MIT 课程档案·迪菲与赫尔曼 1976 年原论文", url: "https://web.mit.edu/6.857/OldStuff/Fall03/ref/diffie76new.pdf" },
      { label: "MIT 图书馆·1977 年 RSA 技术报告 TM-082", url: "https://hdl.handle.net/1721.1/148910" }
    ],
    related: ["arpanet", "tcp-ip-transition", "aws-cloud-2006", "mpesa-2007", "upi-2016", "wechat-2011"],
    keywords: ["公钥密码", "非对称加密", "数字签名", "密钥协商", "公钥基础设施", "Diffie-Hellman", "RSA", "HTTPS", "TLS", "PKI", "public-key cryptography", "digital signature"]
  },
  {
    id: "apple-ii",
    year: 1977,
    date: "1977 年",
    era: "digital",
    track: "chips",
    kind: "product",
    title: "Apple II 个人电脑",
    place: "美国·加利福尼亚州",
    summary: "整机交付和彩色显示把微型电脑带入家庭、商店和学校。",
    detail: "Apple II 交付时包括机箱、键盘、主板及电源，接上电视可以显示彩色画面。从单板和套件发展到即用整机，降低了用户入门所需的装配知识。学校配备与持续供应的软件又扩大了其日常用途。",
    links: [
      { label: "计算机历史博物馆·Apple II 个人电脑展项", url: "https://www.computerhistory.org/revolution/personal-computers/17/300" },
      { label: "计算机历史博物馆·Apple II 1977 年原始产品册", url: "https://www.computerhistory.org/brochures/doc-43729572aadaf/" }
    ],
    related: ["intel-4004", "xerox-alto", "ibm-pc"],
    keywords: ["Apple II", "Apple 2", "苹果二号", "个人电脑", "personal computer"]
  },
  {
    id: "fiat-147-ethanol",
    year: 1979,
    date: "1979 年",
    era: "digital",
    track: "energy",
    kind: "product",
    title: "巴西量产乙醇版 Fiat 147",
    place: "巴西·米纳斯吉拉斯州",
    summary: "发动机和供油系统适配甘蔗乙醇，使替代燃料进入量产乘用车。",
    detail: "巴西的 Proálcool 计划推动本地工程机构与车企改善乙醇发动机和燃料供应。Fiat 147 的乙醇版把替代燃料从研发项目带入量产市场。推广仍取决于燃料生产、加注网络和车辆价格。",
    links: [
      { label: "Stellantis 档案·Fiat 147 乙醇量产与研发", url: "https://www.media.stellantis.com/br-en/fiat/press/fiat-celebrates-40-years-of-the-world-s-first-series-produced-ethanol-car" },
      { label: "巴西矿业与能源部·乙醇技术和燃料供应历史", url: "https://www.gov.br/mme/pt-br/assuntos/secretarias/petroleo-gas-natural-e-biocombustiveis/publicacoes-1/sistema-nacional-de-estoques-de-combustiveis-sinec/relatorio-final-gtp-sinec-2018.pdf#page=39" }
    ],
    related: ["ford-assembly-line", "otto-four-stroke"]
  },
  {
    id: "xcon-expert-system",
    year: 1980,
    date: "1980 年投入使用",
    era: "digital",
    track: "ai",
    kind: "adoption",
    title: "XCON 专家系统接手电脑订单配置",
    place: "美国·数字设备公司／卡内基梅隆大学",
    summary: "规则程序根据设备订单选择可搭配的电脑部件，把专家知识用到实际业务中。",
    detail: "大型计算机的订单要协调机柜、板卡和外设等多种部件。数字设备公司把配置知识写成条件规则，由程序组合并校验订单所需设备。这个方案适用于边界明确的配置工作，后续新增产品和例外情况仍依赖人员维护规则。",
    links: [
      { label: "约翰·麦克德莫特·R1 配置器原论文", url: "https://www.sciencedirect.com/science/article/pii/0004370282900212" },
      { label: "巴尚、麦克德莫特·XCON 投用后四年的实务报告", url: "https://onlinelibrary.wiley.com/doi/abs/10.1609/aimag.v5i3.445" }
    ],
    related: ["eliza", "backpropagation-1986", "lenet-5"]
  },
  {
    id: "smallpox-eradication", year: 1980, date: "1980 年 5 月 8 日宣布", era: "digital", track: "health", kind: "adoption",
    title: "世界卫生大会宣布全球根除天花", place: "全球",
    summary: "疫苗供应、接种服务和疫情监测协同推进，最终由世界卫生大会宣布根除。",
    detail: "近两个世纪以前的接种经验提供了技术起点。全球项目还要持续发现病例、协调各地行动，并核实最后一批传播链已停止。1980 年是正式决议的日期。",
    links: [
      { label: "世界卫生大会 WHA33.3 决议", url: "https://www.who.int/publications/i/item/WHA33-3" },
      { label: "世界卫生组织·天花接种史", url: "https://www.who.int/news-room/spotlight/history-of-vaccination/history-of-smallpox-vaccination" },
    ],
    related: ["jenner-vaccination"],
  },
  {
    id: "ibm-pc",
    year: 1981,
    date: "1981 年 8 月",
    era: "digital",
    track: "chips",
    kind: "product",
    title: "IBM PC 5150",
    place: "美国",
    summary: "通用部件及公开的硬件资料使兼容设备与软件形成生态。",
    detail: "IBM 用现成部件快速推出面向个人和企业的电脑。其他公司能够生产兼容机和外设，面向这套架构的软件也有了更大的潜在市场。瓶颈由造出单台小型计算机转向建立能够持续供给硬件与应用的平台。",
    links: [
      { label: "IBM 历史档案·PC 5150 与兼容机市场", url: "https://www.ibm.com/history/personal-computer" }
    ],
    related: ["intel-4004", "apple-ii", "xerox-alto"],
    keywords: ["IBM PC", "IBM 5150", "个人电脑", "兼容机", "personal computer"]
  },
  {
    id: "sony-cdp-101",
    year: 1982,
    date: "1982 年 10 月",
    era: "digital",
    track: "chips",
    kind: "product",
    title: "Sony CDP-101 光盘播放器",
    place: "日本／荷兰",
    summary: "索尼与飞利浦共同制定数字音频光盘格式，播放器和唱片由此进入零售市场。",
    detail: "双方结合数字音频和光学读盘技术，协调唱片与播放器的格式。索尼 10 月在日本推出 CDP-101，消费者可以用光盘购买、换碟和重复播放数字内容。兼容标准把设备与内容市场接起来，降低了同类产品相互不能播放的风险。",
    links: [
      { label: "索尼公司史·数字音频标准与 CDP-101", url: "https://www.sony.com/en/SonyInfo/CorporateInfo/History/SonyHistory/2-07.html" },
      { label: "美国国会图书馆·索尼与飞利浦 1981 年原始发布资料", url: "https://tile.loc.gov/storage-services/master/mbrs/recording_preservation/manuals/Sony%20Compact%20Disc%20Press%20Kit%20%281981%29.pdf#page=46" }
    ]
  },
  {
    id: "tcp-ip-transition",
    year: 1983,
    date: "1983 年 1 月",
    era: "digital",
    track: "networks",
    kind: "adoption",
    title: "ARPANET 切换 TCP/IP",
    place: "美国及 ARPANET 相连机构",
    summary: "协调切换公共协议，让使用不同设备和内部实现的网络可以互联。",
    detail: "1981 年的 RFC 801 写明迁移步骤与期限，1983 年 1 月的集中切换把原有 NCP 主机通信迁至 TCP/IP。统一的网络层和传输约定为多个独立网络互通提供基础。如果把 ARPANET 看作一张研究网，TCP/IP 解决的是多张网如何协作的问题。",
    links: [
      { label: "RFC 801·原始协议迁移计划", url: "https://www.rfc-editor.org/rfc/rfc801.html" },
      { label: "互联网协会·参与者记录的 TCP/IP 迁移", url: "https://www.internetsociety.org/internet/history-internet/brief-history-internet/" }
    ],
    related: ["arpanet", "world-wide-web", "china-internet", "public-key-cryptography"],
    keywords: ["TCP/IP", "TCP IP", "互联网协议", "Internet Protocol", "IP", "ARPANET"]
  },
  {
    id: "backpropagation-1986",
    year: 1986,
    date: "1986 年 10 月 9 日发表",
    era: "digital",
    track: "ai",
    kind: "breakthrough",
    title: "多层网络的反向传播训练受到关注",
    place: "美国·加州大学圣迭戈分校／卡内基梅隆大学",
    summary: "研究通过实验展示如何用输出误差调整网络多层的参数，让隐藏层学到与任务相关的表示。",
    detail: "鲁梅尔哈特、辛顿和威廉斯展示了误差怎样反馈到中间各层，使网络可以从例子里学到内部表示。这篇论文帮助多层网络的训练方法得到更广传播。其演示规模有限，后来用于文档识别和图像识别还需要适合任务的网络结构、训练数据和算力。",
    links: [
      { label: "《自然》·Learning representations by back-propagating errors", url: "https://doi.org/10.1038/323533a0" },
      { label: "辛顿个人学术档案·反向传播相关论文", url: "https://www.cs.toronto.edu/~hinton/backprop.html" }
    ],
    related: ["rosenblatt-perceptron", "lenet-5", "alexnet-2012"]
  },
  {
    id: "tsmc-foundry", year: 1987, date: "1987 年 2 月 21 日成立", era: "digital", track: "chips", kind: "adoption",
    title: "台积电发展专营晶圆代工模式", place: "中国台湾·新竹",
    summary: "芯片设计团队可以把制造交给专门工厂，半导体产业的分工随之加深。",
    detail: "台积电成立时选择以客户设计的制造服务为业务。对于专注设计的公司，取得制造能力有了另一条路。代工厂则要集中投入厂房、制程和长期良率改进。",
    links: [{ label: "台积电 2014 年报·公司沿革与代工业务", url: "https://investor.tsmc.com/static/annualReports/2014/english/e_2_1.html" }],
    related: ["kilby-integrated-circuit", "euv-chips-2019"],
  },
  {
    id: "wang-xuan-laser-typesetting",
    year: 1987,
    date: "1987 年 5 月 22 日整版出报",
    era: "digital",
    track: "information",
    kind: "adoption",
    title: "《经济日报》采用华光汉字激光照排",
    place: "中国·北京",
    summary: "《经济日报》用计算机屏幕组版并整版激光输出，数字字形进入日常出报流程。",
    detail: "王选团队用压缩与快速还原技术处理大量不同字形，缓解了汉字排版对存储和输出设备的压力。华光Ⅲ型系统可以处理整版日报，但错漏、进纸和扫描稳定性曾影响出报。报社与研制团队继续在真实生产中排查故障，后续才稳定运行。",
    links: [
      { label: "《北京大学学报》·王选团队研制与出报记录", url: "https://xbna.pku.edu.cn/fileup/0479-8023/HTML/2022-4-782.html" },
      { label: "北京大学王选计算机研究所·华光Ⅲ型资料", url: "https://www.icst.pku.edu.cn/xwgg/xwdt/2023/1201844icst1370228.htm" }
    ],
    related: ["bi-sheng-movable-type", "gutenberg-bible"]
  },
  {
    id: "tat-8-optical-cable",
    year: 1988,
    date: "1988 年 12 月 14 日开通",
    era: "digital",
    track: "networks",
    kind: "adoption",
    title: "TAT-8 跨大西洋光缆投入服务",
    place: "北大西洋·北美至欧洲",
    summary: "光纤和海底中继设备组成跨洋通信线路，扩大了北美与欧洲之间的通信容量。",
    detail: "AT&T、英国电信和法国电信牵头建设这条线路。工程把光纤、连接和中继设备放进能承受海底环境的系统，处理了信号在长距离传输中的衰减。光缆让跨洋通信拥有新的物理载体，后来的互联网服务可以从持续扩容的海底光缆网络受益。",
    links: [
      { label: "IEEE 工程里程碑·TAT-8 建设与投运记录", url: "https://ethw.org/Milestones:Trans-Atlantic_Telephone_Fiber-Optic_Submarine_Cable_(TAT-8),_1988" },
      { label: "AT&T 档案·海底通信线路研发影像", url: "https://www.youtube.com/watch?v=QVRL4UcT1sQ" }
    ],
    related: ["morse-telegraph", "tcp-ip-transition", "world-wide-web"]
  },
  {
    id: "world-wide-web",
    year: 1989,
    date: "1989 年提案／1990 年原型／1993 年开放",
    era: "digital",
    track: "networks",
    kind: "breakthrough",
    title: "万维网从提案到开放",
    place: "CERN·瑞士日内瓦近郊",
    summary: "在互联网之上用 URL、HTTP 和 HTML 链接不同电脑上的文档。",
    detail: "伯纳斯-李（Tim Berners-Lee）1989 年写下首份提案，1990 年与罗伯特·卡约共同推进方案，首个服务器、浏览器兼编辑器当年运行。1993 年 CERN 将 Web 软件置于公有领域，使各地团队可以直接使用、复制、修改与推广。通过这些阶段，实验室的信息共享方案发展成公共发布系统。",
    links: [
      { label: "CERN·万维网提案、原型与开放时间线", url: "https://home.web.cern.ch/world-wide-web-35/" },
      { label: "CERN·Web 软件许可档案", url: "https://home.cern/science/computing/the-birth-of-the-web/licensing-web/" }
    ],
    related: ["arpanet", "tcp-ip-transition", "mosaic-browser", "china-internet"],
    keywords: ["WWW", "万维网", "Web", "CERN", "蒂姆·伯纳斯-李", "Tim Berners-Lee", "HTTP", "HTML"]
  },
  {
    id: "commercial-lithium-ion", year: 1991, date: "1991 年商用", era: "digital", track: "energy", kind: "product",
    title: "锂离子充电电池进入消费电子", place: "日本",
    summary: "重量较轻、可反复充电的商品电池，给随身电子设备提供了新的供电选择。",
    detail: "多组研究逐步改变电极材料和电池结构，解决早期方案在循环使用和安全性上的限制。1991 年日本开始制造并销售商用锂离子电池，便携摄像机、手机和笔记本电脑随后受益。电动车扩大使用时，还需要成组控制与充电设施。",
    links: [{ label: "吉野彰诺贝尔讲演·研发、商用与后续用途", url: "https://www.nobelprize.org/uploads/2019/10/yoshino-lecture.pdf" }],
    related: ["voltaic-pile", "electric-cars-2025"],
    keywords: ["锂离子电池", "锂电池", "吉野彰", "Li-ion", "lithium-ion battery"]
  },
  {
    id: "linux-kernel-1991",
    year: 1991,
    date: "1991 年 8 月公布项目／约 9 月公开 0.01 源码",
    era: "digital",
    track: "chips",
    kind: "product",
    title: "Linux 内核公开源代码并发展为协作项目",
    place: "芬兰·赫尔辛基，随后向网络社区开放",
    summary: "托瓦兹公开类 Unix 内核的早期代码，邀请其他使用者反馈，逐步扩大网络协作。",
    detail: "最初的 Linux 面向 386/486 个人电脑，与编译器、命令行等软件共同组成可用系统。早期许可限制过收费分发，0.12 发布说明记录了转向 GNU 通用公共许可证的安排。以公开代码为基础的协作后来形成长期维护的内核，成为服务器和部分机器学习软件的运行环境。",
    links: [
      { label: "卡内基梅隆大学档案·托瓦兹整理的 1991 年原帖与早期发布记录", url: "https://www.cs.cmu.edu/~awb/linux.history.html" },
      { label: "Linux 官方内核档案·0.12 发布说明与许可变更", url: "https://www.kernel.org/pub/linux/kernel/Historic/old-versions/RELNOTES-0.12" }
    ],
    related: ["unix-time-sharing", "pytorch-2018", "llama-cpp-2023", "llama2-2023", "deepseek-r1-2025", "kubernetes-2014"],
    keywords: ["Linux", "Linux kernel", "Linux 0.01", "GNU/Linux", "GNU GPL", "开源协作", "托瓦兹", "Linus Torvalds", "操作系统"]
  },
  {
    id: "mosaic-browser",
    year: 1993,
    date: "1993 年",
    era: "digital",
    track: "networks",
    kind: "product",
    title: "NCSA Mosaic 图形浏览器",
    place: "美国·伊利诺伊大学",
    summary: "易用的图形界面和文中图片帮助万维网触及更广的使用人群。",
    detail: "Mosaic 把图文呈现在同一页面中，并将链接导航放进普通用户更易操作的界面。浏览器具备跨平台版本，网站开发者也逐渐可以以类似方式触及多种电脑的用户。它体现了公共网络依赖协议和用户工具共同成熟。",
    links: [
      { label: "NCSA·Mosaic 项目与同期界面档案", url: "https://www.ncsa.illinois.edu/research/project-highlights/ncsa-mosaic/" }
    ],
    related: ["world-wide-web", "xerox-alto"]
  },
  {
    id: "nichia-blue-led", year: 1993, date: "1993 年蓝光器件商用／1996 年白光器件", era: "digital", track: "chips", kind: "product",
    title: "高亮度蓝光 LED 补齐显示与照明的关键器件", place: "日本",
    summary: "高亮度蓝光器件为全彩显示和高效白光照明提供了可批量取得的光源。",
    detail: "高效蓝光器件的研究解决了既有红光、绿光 LED 难以覆盖的颜色。日亚化学在 1993 年开始生产销售高亮度蓝光 LED，1996 年又将蓝光器件与荧光体组合作为白光器件。器件供应使照明厂和显示设备厂能开发新产品，进入家庭还需要灯具和供应渠道。",
    links: [
      { label: "日亚化学·蓝光 LED 商用与白光器件的厂史记录", url: "https://www.nichia.co.jp/en/about_nichia/history.html" },
      { label: "瑞典皇家科学院·2014 年诺贝尔物理学奖技术背景", url: "https://www.nobelprize.org/uploads/2018/06/advanced-physicsprize2014.pdf" }
    ],
    related: ["kilby-integrated-circuit", "bbc-electronic-television"]
  },
  {
    id: "china-internet",
    year: 1994,
    date: "1994 年 4 月",
    era: "digital",
    track: "networks",
    kind: "adoption",
    title: "中国全功能接入国际互联网",
    place: "中国·北京",
    summary: "中国的科研网络通过 64K 国际专线获得全功能互联网接入。",
    detail: "NCFC 项目于 4 月 20 日经国际专线建立全功能连接，科研机构此后可以使用完整的互联网协议与服务。中国此前已有国际电子邮件等连接尝试。接入方式的变化使本地科研网络更完整地参与全球网络。",
    links: [
      { label: "中国科学院·全功能互联网接入项目史", url: "https://english.cas.cn/Special_Reports/CAS_75th_anniversary/National_Economic_Development/202410/t20241016_691879.shtml" },
      { label: "中国教育和科研计算机网·中国互联网接入时间线", url: "https://www.cernet.edu.cn/english/cernet/introduction/200603/t20060323_4285.shtml" }
    ],
    related: ["tcp-ip-transition", "world-wide-web"]
  },
  {
    id: "deep-blue",
    year: 1997,
    date: "1997 年 5 月",
    era: "digital",
    track: "ai",
    kind: "exploration",
    title: "Deep Blue 赢得国际象棋重赛",
    place: "美国·纽约",
    summary: "IBM 专用计算机以并行局面搜索和估值击败国际象棋世界冠军。",
    detail: "Deep Blue 在 1996 年的六局对抗中落败，改进后于 1997 年赢得重赛。系统结合专用硬件、搜索算法和国际象棋知识评估候选着法。算法的表现建立在规则清楚、目标明确的棋类环境中。",
    links: [
      { label: "IBM 历史档案·Deep Blue 两次对弈与计算系统", url: "https://www.ibm.com/history/deep-blue" }
    ],
    related: ["dartmouth-ai", "rosenblatt-perceptron", "geforce-256"]
  },
  {
    id: "google-pagerank", year: 1998, date: "1998 年发表原型论文", era: "digital", track: "information", kind: "breakthrough",
    title: "Google 搜索原型用网页链接辅助排序", place: "美国·斯坦福大学",
    summary: "网页抓取、建立索引与链接排序相结合，让用户更容易在大量网页中找到相关信息。",
    detail: "布林与佩奇描述的 Google 原型把网页文本与超链接结构一起用于检索。已有搜索引擎也会抓取网页，关键变化是把网页之间的连接作为排序依据之一。用户可以在公共网页中以查询替代逐页寻找，结果仍受抓取范围和排序标准影响。",
    links: [
      { label: "Brin 与 Page·1998 年网页搜索系统原论文（杜克大学存档）", url: "https://courses.cs.duke.edu/common/compsci092/papers/google/pagerank.pdf" },
      { label: "美国国家科学基金会·最初的 Google 搜索研究档案", url: "https://www.nsf.gov/impacts/google" }
    ],
    related: ["world-wide-web", "mosaic-browser", "rag-2020"]
  },
  {
    id: "lenet-5",
    year: 1998,
    date: "1998 年 11 月论文",
    era: "digital",
    track: "ai",
    kind: "adoption",
    title: "LeNet-5 论文记录了商用支票识别",
    place: "美国、加拿大",
    summary: "卷积网络用于辨认手写数字，成为银行支票识别系统的一部分。",
    detail: "论文比较了多种识别方法，也描述了如何把字符识别与版面定位、切分和金额判断接起来。作者记录，这套系统自 1996 年起已在美国多家银行使用。低置信的结果可以拒识，说明商用流程还需要为识别失败保留处理途径。",
    links: [
      { label: "LeCun 等·1998 年论文与商用部署记录（普林斯顿大学课程存档）", url: "https://princetonuniversity.github.io/NEU-PSY-502/_static/pdf/Class%204/LeCunn1998.pdf" },
      { label: "Yann LeCun·卷积网络及 LeNet-5 演示", url: "https://yann.lecun.com/" }
    ],
    related: ["backpropagation-1986", "xcon-expert-system", "alexnet-2012"]
  },
  {
    id: "geforce-256",
    year: 1999,
    date: "1999 年",
    era: "digital",
    track: "chips",
    kind: "product",
    title: "GeForce 256 图形处理器",
    place: "美国·加利福尼亚州",
    summary: "把三维图形变换、光照和渲染集中在面向个人电脑的专用芯片上。",
    detail: "英伟达（NVIDIA）以 GPU 命名这个面向图形市场的产品。实时图形需要对大量顶点和像素做重复运算，专用芯片可以把部分工作从 CPU 移走。可编程 GPU 和通用计算工具后来把这种并行能力扩展至科学计算和机器学习。",
    links: [
      { label: "英伟达 1999 年公司时间线·GeForce 256", url: "https://www.nvidia.com/content/timeline/time_99.html" },
      { label: "英伟达·GeForce 早期图形硬件发展", url: "https://www.nvidia.com/en-us/geforce/news/nvidia-geforce-ultimatecountdown/" }
    ],
    related: ["intel-4004", "ibm-pc", "deep-blue"]
  },
  {
    id: "gps-civil-accuracy", year: 2000, date: "2000 年 5 月取消选择可用性", era: "digital", track: "networks", kind: "adoption",
    title: "美国停止人为降低 GPS 民用定位精度", place: "美国决策，全球民用接收端",
    summary: "普通民用接收机所用的公开信号精度改善，商业和个人定位应用获得更好的基础。",
    detail: "GPS 在此前已经提供民用定位，但公开信号曾受到人为精度限制。美国政府在 2000 年停止使用这一限制，让已有民用接收设备也能受益。由更精准的信号走到道路导航和物流应用，还需接收终端、数字地图与软件。",
    links: [
      { label: "美国白宫档案·2000 年停止降低民用 GPS 精度的公告", url: "https://clintonwhitehouse5.archives.gov/textonly/WH/EOP/OSTP/html/0053_2.html" },
      { label: "GPS.gov 档案·结束选择可用性后的民用受益", url: "https://archive.gps.gov/systems/gps/modernization/sa/benefits/" }
    ],
    related: ["harrison-h1", "beidou-3-2020"]
  },
  {
    id: "foma-3g",
    year: 2001,
    date: "2001 年 10 月",
    era: "digital",
    track: "networks",
    kind: "adoption",
    title: "日本 FOMA 3G 商用",
    place: "日本",
    summary: "商业移动网络用 W-CDMA 为手机提供更快的数据连接。",
    detail: "NTT DoCoMo 在试运行后推出 FOMA，终端可承载视频通话等需要更多数据的服务。早期设备和覆盖范围限制了普及。商用 3G 提升了移动数据能力，为随后在手机上广泛使用网络应用提供基础条件。",
    links: [
      { label: "NTT DoCoMo·FOMA 商用日期及扩张数据", url: "https://www.docomo.ne.jp/english/info/media_center/pr/2005/000643.html" },
      { label: "国际电信联盟·各地 3G 商用部署历史", url: "https://www.itu.int/itunews/issue/2003/06/thirdgeneration.html" }
    ],
    related: ["marconi-wireless", "world-wide-web"]
  }
];
