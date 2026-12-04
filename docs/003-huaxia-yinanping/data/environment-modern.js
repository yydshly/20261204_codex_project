window.HISTORY_ENVIRONMENT.push({
  sources: {
    hOurBeijing: ["北京市生态环境局｜2024年空气质量发布会与2013年对照", "https://sthjj.beijing.gov.cn/bjhrb/index/xxgk69/zfxxgk43/fdzdgknr2/ywdt28/xwfb/543502462/index.html"],
    hOurAirUnep: ["联合国环境规划署｜北京二十年大气污染治理回顾", "https://wedocs.unep.org/items/3e70d8e5-a90a-4b64-a7d2-bf49fcd6222a"],
    hOurAirModel: ["Cheng 等｜北京2013—2017年减排与气象影响的分解研究", "https://acp.copernicus.org/articles/19/6125/2019/"],
    hOurHeating: ["Barrington-Leigh 等｜北京农村家庭冬季取暖调查与室内测量", "https://barrington-leigh.net/publications/Barrington-Leigh-et-al-NatureEnergy2019r.pdf#page=1"],
    hOurLoessProject: ["世界银行｜黄土高原小流域治理一期完工评估", "https://documents1.worldbank.org/curated/en/820471468769214283/pdf/257011CN1Loess1d0Rehab0Project01ICR.pdf#page=6"],
    hOurSediment: ["Wang 等｜六十年黄河泥沙观测与归因研究", "https://doi.org/10.1038/ngeo2602"],
    hOurLoessWater: ["Feng 等｜黄土高原植被恢复与水资源承载研究", "https://doi.org/10.1038/nclimate3092"],
    hOurTaihuCrisis: ["Qin 等｜2007年太湖饮用水危机的观测与成因分析", "https://pubmed.ncbi.nlm.nih.gov/19915899/"],
    hOurTaihuPlan: ["国家发展改革委｜2008年太湖流域水环境综合治理总体方案", "https://www.ndrc.gov.cn/fggz/hjyzy/hjybh/200804/t20080403_1161808.html"],
    hOurTaihuMonitor: ["《湖泊科学》｜太湖2007年之后水质与蓝藻水华的长期监测", "https://jlakes.alljournals.cn/hpkx/article/pdf/20200502#page=1"],
    hOurTaihuPhosphorus: ["《湖泊科学》｜2007—2020年太湖总磷污染负荷收支", "https://jlakes.alljournals.cn/hpkxen/article/abstract/20230509"]
  },
  records: [
    {
      id: "environment-beijing-air",
      era: "modern",
      title: "北京减排以后，城市空气和乡村取暖怎样变",
      date: "2013—2024年",
      startYear: 2013,
      place: "北京及周边区域",
      themes: ["土地利用与污染"],
      condition: {text: "2013年，北京监测到的细颗粒物（PM₂.₅）年均浓度为89.5微克/立方米。燃煤、机动车和工业活动都可产生颗粒物或促成其形成的气体。周边输送与气象条件也影响污染在某一天怎样积累，同样的排放量可对应不同的实测浓度。",sources: ["hOurBeijing", "hOurAirModel"]},
      impact: {text: "地面站测的是室外空气，居民在家里还会接触取暖和炊事排放。对北京部分村庄的入户调查显示，改用清洁取暖后，高、中收入样本地区的室内空气和取暖体验改善。低收入样本地区仍有家庭继续用煤，改善程度较小，部分生活感受变差。",sources: ["hOurHeating"]},
      response: {text: "2013—2017年的措施涉及锅炉治理、居民燃料替换、工业和机动车减排、扬尘控制。对参与试点的部分村庄，取暖改造还涉及设备和用电补贴。由此可区分承担设备更新的企业、落实措施的地方，以及每年仍要付取暖费的家庭。",sources: ["hOurAirUnep", "hOurAirModel", "hOurHeating"]},
      legacy: {text: "官方监测显示，2024年细颗粒物年均浓度降至30.5微克/立方米。模型对2013—2017年这一较短时段的分解认为，减排贡献占主导，有利气象也有作用。城市年度监测与家庭调查合读，可以看到浓度变化和取暖负担分别怎样变动。",sources: ["hOurBeijing", "hOurAirModel", "hOurHeating"]},
      limits: "全市年度均值无法代表街区或个人暴露。减排贡献来自特定时段的模型，不能直接套到2017年后的每一年。家庭调查取自部分地区，结果不能用来概括全部住户。",
      gaps: [
        "补同一批城乡家庭多年的电费、补贴、室温和室内颗粒物测量，区分补贴期内外的取暖负担。",
        "补区域输送与本地污染的长序列，比较细颗粒物、臭氧和不同职业人群的暴露变化。"
      ]
    },
    {
      id: "environment-loess-soil-water",
      era: "modern",
      title: "黄土高原怎样减泥沙，恢复植被又用了多少水",
      date: "20世纪70年代至21世纪初",
      startYear: 1970,
      place: "黄河中游黄土高原及支流小流域",
      themes: ["气候与生态", "洪水与水利", "土地利用与污染"],
      condition: {text: "黄土高原在黄河中游分布广，坡地和沟壑的土壤在降雨径流中容易被冲走。一部分泥沙在沟谷重新沉积，一部分进入河道。长期水文观测能比较河道过水量和输沙量，项目区调查则帮助看清哪些坡地耕种、哪些沟道最需要治理。",sources: ["hOurSediment", "hOurLoessProject"]},
      impact: {text: "对坡耕农户，表土冲失会改变耕种条件，工程也会重新安排田块和放牧地。流域下游关心的则是进入河道的泥沙。项目完工评估记录了试点农户修梯田后部分劳动成本下降、转做非农工作或养殖的机会，也保留了农业大环境同时变化的背景。",sources: ["hOurLoessProject", "hOurSediment"]},
      response: {text: "小流域项目把坡面与沟道一并处理。较适宜耕作的地块修梯田，陡坡布置树、灌木或草，沟里建坝拦沙，项目还配套培训并对部分坡地限制放牧。几种措施发生在不同位置，分别改变坡面侵蚀、泥沙下行和村民利用土地的方式。",sources: ["hOurLoessProject"]},
      legacy: {text: "黄河水文资料研究认为，早期输沙减少主要与梯田、淤地坝等工程有关，随后大规模植被恢复也有贡献。另一项研究发现，新增植被在提高生产力的同时提高了蒸散耗水，提示减沙、土壤水分和下游可用水需要一起衡量。",sources: ["hOurSediment", "hOurLoessWater"]},
      limits: "小流域评估、黄河输沙和植被耗水研究的空间尺度不同。径流还受降雨和取用水影响。流域平均变化不能直接说明每个村的收入、井水或植被状况。",
      gaps: [
        "补南北不同降水带的对照小流域，长期比较自然恢复、种草与种乔木的存活率、深层土壤水和径流。",
        "补放牧家庭、坡耕家庭和受益梯田农户的分组资料，核对用地变化、劳动投入与收入来源。"
      ]
    },
    {
      id: "environment-taihu-drinking-water",
      era: "modern",
      title: "太湖蓝藻怎样影响无锡供水，治理为何要走出湖面",
      date: "2007—2020年",
      startYear: 2007,
      place: "无锡北太湖取水区与太湖流域",
      themes: ["气候与生态", "土地利用与污染"],
      condition: {text: "太湖浅、受风影响明显。流域输入的氮磷可促进藻类增长，水温和风场则影响水华发生时间及聚集位置。2007年5月下旬，北太湖的无锡取水区遇到大规模蓝藻水华。研究把富营养化、气象及水体调度条件放在同一过程分析。",sources: ["hOurTaihuCrisis", "hOurTaihuMonitor"]},
      impact: {text: "这次事件使无锡部分居民使用的自来水出现明显异味。居民关心能否用水，供水单位要面对取水口原水变化和短时处理压力。危机把湖里的藻和城市管网连在一起，也使水源地位置、供水来源和处理能力成为风险大小的一部分。",sources: ["hOurTaihuCrisis"]},
      response: {text: "国务院2008年审议通过流域治理总体方案。治理范围包括工厂排口、城镇污水、农业径流带出的污染，以及湖内沉积物与生态修复。水源保护要跨越行政边界，上游减污、入湖河道监测与城市供水保障分别需要落实。",sources: ["hOurTaihuPlan"]},
      legacy: {text: "监测显示，治理初期氮磷浓度下降，但水质后来有波动，蓝藻水华也曾反弹。对2007—2020年总磷负荷的研究把入湖河流识别为主要来源。只记录湖面蓝藻面积，容易遗漏入湖负荷、湖内循环与气象变化各自的作用。",sources: ["hOurTaihuMonitor", "hOurTaihuPhosphorus"]},
      limits: "供水异味、藻毒素、营养盐浓度和水华面积是不同指标。湖面总体变化不能直接换算成居民摄入量，也不能单靠先后顺序判断哪一种治理措施贡献了多少。",
      gaps: [
        "补2007年不同供水片区的原水和出厂水记录，以及备用取水和居民临时用水资料。",
        "补主要入湖支流连续监测与用地资料，追查农业、城镇和工业减排在丰水年与枯水年的差别。"
      ]

    }
  ]
});
