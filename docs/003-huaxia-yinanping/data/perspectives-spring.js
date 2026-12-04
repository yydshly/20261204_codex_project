window.HISTORY_PERSPECTIVES.push({
  sources: {
    psShiji: ["南京博物院数字古籍｜《史记·河渠书》", "https://www.njmuseum.com/files/wshl/rbbook/gb/25/shiji/sj029.html"],
    psShijiGuan: ["识典古籍｜《史记·河渠书》用「溉浸」的数字转写", "https://www.shidianguji.com/book/SK0698/chapter/1l9z5xx43vxuz"],
    psAssessment: ["国际古迹遗址理事会｜都江堰世界遗产评估报告", "https://whc.unesco.org/uploads/nominations/1001.pdf#page=177"],
    psHydraulics: ["美国土木工程师学会《Journal of Hydraulic Engineering》｜都江堰的水工原理与养护实践", "https://doi.org/10.1061/(ASCE)HY.1943-7900.0000675"],
    psInscription: ["新沂市人民检察院资料页｜东汉李冰石像铭文", "https://xzxy.jsjc.gov.cn/wenhua/202512/t20251212_1152251.shtml"],
    psIrrigation: ["中日合作水权研究报告｜都江堰官堰与民堰管理", "https://openjicareport.jica.go.jp/pdf/11836848_03.pdf#page=184"],
    psArchive: ["重庆市档案馆｜1950年都江堰抢修快邮代电", "https://jda.cq.gov.cn/web/article/1464361204072914944/web/content_1464361204072914944.html"],
    psPeople: ["四川省人大｜四川要事辑录中的都江堰渠系改造", "https://www.scspc.gov.cn/gq70_hh70n/201909/168063.html"],
    psHeritage: ["联合国教科文组织｜青城山和都江堰水利工程", "https://whc.unesco.org/en/list/1001/"]
  },
  cases: [
    {
      id: "perspective-dujiangyan",
      era: "spring-warring",
      title: "都江堰的第一道渠，怎样成为几代人的灌溉系统",
      date: "战国晚期始建，历代续修",
      summary: "秦国在蜀地开渠引水是起点。沿着田间支渠、修堰档案和纪念李冰的石像往下读，可以看到工程的收益、养护的负担和治水这一文化记忆怎样在后世发生变化。",
      voices: [
        {role: "依靠支渠种田的农户", angle: "生活",
          text: "西汉《史记》把水路通航和灌田都记在李冰治水的成果中。后世一些支渠由地方和用水农户参与养护、分摊费用。对农户而言，能把水引到田里和能否年年修好末端渠系，是两件都要解决的事。",
          sources: ["psShiji", "psIrrigation"]},
        {role: "分水、清淤与维护堰体的堰工", angle: "技艺",
          text: "从现存系统看，分流、泄洪排沙和限制进水相互配合。渠道会淤积，堤堰需要修整，工程能长期运作有赖于一代代堰工在枯水期持续维护。可观察的水工原理和现有构筑物的具体年代需要分别核对。",
          sources: ["psHydraulics", "psHeritage"]},
        {role: "筹措经费和协调农时的地方管理者", angle: "社会",
          text: "1950年的抢修请示把晚修与来年春耕的关系写进电文。档案保留了拨款和组织督修的过程，让人看到一次供水能否按期恢复还取决于财政、人员与跨地协调。",
          sources: ["psArchive"]},
        {role: "为李冰立像的东汉治水官员", angle: "人文",
          text: "东汉石像的铭文保留李冰姓名、造像年月和治水官署的人名，还把立像同护水愿望联系起来。它记录了后世对这位治水者的纪念，以及这种记忆怎样进入官署活动。",
          sources: ["psInscription"]}
      ],
      effects: [
        {date: "西汉", title: "航运与灌田进入史家叙述",
          text: "司马迁把蜀地新开水道列入《河渠书》，并记录通航和灌田的收益。该记录距离开工已有时间间隔，足以说明这些用途进入西汉叙述，缺少逐年作物收成和最初工程规模。",
          sources: ["psShiji"]},
        {date: "168年", title: "治水功绩被刻成可辨认的地方纪念",
          text: "建宁元年的李冰石像为早期纪念提供了带纪年的实物。像上官署与造像者的名字也让后人看见，汉代的纪念活动处在当时水利管理的制度环境下。",
          sources: ["psInscription"]},
        {date: "唐宋时期", title: "支渠扩大，分水和养护需要协调",
          text: "遗产评估把唐代的水利增建、宋代的分支扩大和有组织的养护列为后续变化。灌溉所依赖的已经是一套不断扩展的渠网与管理安排。",
          sources: ["psAssessment"]},
        {date: "1950年及其后", title: "维持老灌区，同时开辟新灌区",
          text: "1950年先抢修以应对春耕，后续渠系改造又调用大量劳力，改变灌溉覆盖。后来的服务范围来自工程增建、支渠调整和维护投入。",
          sources: ["psArchive", "psPeople"]},
        {date: "2000年", title: "运行中的水利系统进入世界遗产名录",
          text: "都江堰与青城山共同列入世界遗产。灌溉、防洪作为实际功能持续存在，保护范围和治理还要照顾工程历史及其周围环境。",
          sources: ["psHeritage"]}
      ],
      boundary: "战国开渠和后世扩建之间有长期的工程、制度与人口变化。现有资料很难为初建时期的每一段工程定年，也无法精确分摊后世农业增长在水利、劳力、耕作技术和市场之间各自的作用。",
      gaps: [
        {angle: "生活", text: "仍缺渠首与渠尾农户的对照。可从明清水簿、分水争讼和口述档案补出枯水期哪些田先得水、哪些家庭承担更多维修费。"},
        {angle: "技艺", text: "仍缺战国施工者的报酬、工期和劳役构成。可留意有明确地层的早期堰体和工具痕迹，后世工程档案只能补写后代的实际做法。"},
        {angle: "影响", text: "扩渠前后的作物结构、洪旱风险和用水分配还缺同口径比较，需要田赋册、灾情记录和近代灌区统计相互核对。"}
      ]
    }
  ]
});
