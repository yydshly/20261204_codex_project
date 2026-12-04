window.HISTORY_RESEARCH.push({
  sources: {
    exYuanSea: ["《元史》卷九十三《食货志·海运》｜试运、更换线路与脚价","https://zh.wikisource.org/zh/元史_(四庫全書本)/卷093"],
    exYuanPost: ["《元史》卷一〇一《兵志·站赤》｜牌面、给马与站户","https://zh.wikisource.org/zh-hans/元史/卷101"],
    exYuanPort: ["联合国教科文组织｜泉州宋元贸易遗产的生产、运输和管理设施","https://whc.unesco.org/en/list/1561"],
    exYuanKiln: ["泉州市申报资料｜德化尾林—内坂窑与屈斗宫窑","https://quanzhou.gov.cn/gastronomy/en/about/unesco-heritage/202412/t20241228_3124007.htm"],
  },
  chapters: [
    {
      id: "expansion-yuan-grain-shipping-dadu", era: "yuan", before: "yuan-grand-canal",
      title: "大都等着的粮，怎样从江南送到", period: "1282年试运及其后",
      lead: "从一批船抵达直沽，到船户按石领取脚价，元廷用多段运输为大都供粮。",
      phases: [
        { date: "定都北方", title: "宫城、官署和驻军不断需要粮食", text: "大都需要接续江南税粮。早期内河线路经过转船、逆水和陆路接驳，河道条件会改变一船粮抵达的日期。", sources: ["midDadu","exYuanSea"] },
        { date: "1282年试运", title: "沿海试运能装下大量粮，抵达仍受风候限制", text: "《元史》记巴延提出海道可行，罗璧、朱清与张瑄办第一批试运，次年始抵直沽。试运说明海船能运，第一次能否按时到还要看风和停泊。", sources: ["exYuanSea"] },
        { date: "13世纪末到14世纪初", title: "设专官接运，脚价按路线再算", text: "海粮抵岸后需要接运。史书以河西务的接运机构为例，还记运费按石计发，并因船从福建、浙东远来装粮等调整。船中收支和工钱要看船账。", sources: ["exYuanSea","rmCanal"] },
      ],
      people: [
        { name: "巴延与罗璧、朱清、张瑄", text: "前者提议用海道，后几人参与组织船只和初期运输。《元史》也提到后来朝廷继续调整管理机构。", sources: ["exYuanSea"] },
      ],
      society: { text: "漕粮调运牵涉缴粮的农户、承运船户、装卸人员和接收官署。脚价是核定船运经费的线索，一个人的收入还要定到船、工种和雇工期。", sources: ["exYuanSea"] },
      evidence: { text: "食货志财计从政府立场叙述，规定脚价、汇报到粮与实际发钱应逐样核对。河运和海运都影响北方供粮。", sources: ["exYuanSea","rmCanal"] }
    },
    {
      id: "expansion-yuan-post-horse-register", era: "yuan", before: "yuan-grand-canal",
      title: "驿站要接使者，谁备马、谁记账", period: "13—14世纪",
      lead: "元廷把站赤布置在多种地方。使用者先出示牌面，沿途供给又落到持站籍的家庭。",
      phases: [
        { date: "设驿以后", title: "各地驿站供给的东西不全一样", text: "北方陆路以马等接续，水网地区另有船只。站赤条按区域列站，记马、驴、车或船，能对照道路和水域条件。", sources: ["exYuanPost"] },
        { date: "持牌出行", title: "经办者核对凭据后才给马", text: "《元史》记无合格牌面而给马时可追责。牌面让驿官有核验依据，也反映滥用传递资源是官府要处理的问题。", sources: ["exYuanPost"] },
        { date: "常年承应", title: "一些站户还要为站仓供米", text: "史书留下站仓和站户纳米的规定。供马、供应草粮和各户在驿站的其他差役需按站和年份查，未必每站都照同一数执行。", sources: ["exYuanPost","yhPostStations"] },
      ],
      people: [
        { name: "站户与驿官", text: "站户承担当地规定的供应，驿官核牌、交接并经手簿记。行旅能够换马，依赖另有人备饲和维护。", sources: ["exYuanPost"] },
      ],
      society: { text: "一张出差许可能够跨地兑现，是因为驿站有人、马和粮。线路上的居民兼顾本家生活与站务，额外征用对他们的影响要追地方清册。", sources: ["exYuanPost","yhPostStations"] },
      evidence: { text: "兵志保存管理制度。识别某户出了几匹马或有没有获得补助，需要户计簿、供应登记和报销凭据。", sources: ["exYuanPost"] }
    },
    {
      id: "expansion-yuan-quanzhou-kilns-harbor", era: "yuan", before: "yuan-blue-white-porcelain",
      title: "从德化窑到泉州港，一批瓷器经过谁", period: "宋元延续至14世纪",
      lead: "把德化窑址、城内市舶司遗址和沿河码头连在一起，就能追港口为什么需要腹地。",
      phases: [
        { date: "在山地烧瓷", title: "德化多处窑场保存了生产痕迹", text: "尾林—内坂和屈斗宫等窑址留有不同的烧制设施、作坊与产品材料。先查器物在哪里生产，才能接后续运输。", sources: ["exYuanKiln"] },
        { date: "河海换运", title: "港口还要靠腹地与内河供货", text: "泉州的遗产地有城内管理设施、桥梁码头和腹地窑址。它们分布在陆路与水道之间，可以用来解释货物进城、出港的条件。", sources: ["exYuanPort"] },
        { date: "进港、转卖与出海", title: "市舶司留下一部分港口管理的证据", text: "市舶司遗址可标出当时官署在港城的位置。装船后运到哪里，需要货物出土地点、标记、沉船和港口资料，不能只按一件瓷器的纹样判断。", sources: ["exYuanPort","exYuanKiln"] },
      ],
      people: [
        { name: "窑工、运货者与市舶机构", text: "窑工在腹地成批制作器物。商运和沿途搬运把它们送向港口，市舶机构留下部分贸易管理线索。", sources: ["exYuanPort","exYuanKiln"] },
      ],
      society: { text: "港口经济也影响城外村落。窑业扩大，燃料、包装和运货都要有人经手，具体报酬与市场价格还缺连续地方材料。", sources: ["exYuanKiln","exYuanPort"] },
      evidence: { text: "同属宋元贸易网络的遗址年代并不完全相同。空间关系说明贸易条件，若要把一批器物的生产与装船相接，需要同批货物的标记、样品和船只记录。", sources: ["exYuanPort","exYuanKiln"] }
    },
  ],
});
