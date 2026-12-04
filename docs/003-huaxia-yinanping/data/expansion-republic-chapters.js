window.HISTORY_RESEARCH.push({
  sources: {
    exRepDingSurvey: ["李景汉1933年《定县社会概况调查》下册｜原版影像","https://commons.wikimedia.org/wiki/File:CADAL11101993_定縣社會概況調查·下冊.djvu"],
    exRepDingMethod: ["《社会学研究》｜据定县调查原书与工作报告还原调查实施","https://shxyj.ajcass.com/Admin/UploadFile/20130926008/2015-08-14/Issue/euhxm34a.pdf"],
    exRepMigration: ["宜昌市档案馆｜工厂、器材与人员的转运","https://daj.yichang.gov.cn/content-62300-974895-1.html"],
    exRepMinsheng: ["重庆市档案馆｜民生公司与宜昌转运档案","https://jda.cq.gov.cn/web/article/web/content_1463121864266047488.html"],
    exRepDaily: ["近代《大公报》各地版次与原版数据库说明","https://www.cepiec.com.cn/info/81.cshtml"],
  },
  chapters: [
    {
      id: "expansion-republic-ding-county-survey", era: "republic", before: "republic-mukden",
      title: "定县调查怎样把农户生活写进统计表", period: "1920年代末—1930年代",
      lead: "定县的乡村教育试验留下成套调查，也留下了看懂民国田赋、读写和住户工作的另一种材料。",
      phases: [
        { date: "调查开始", title: "先绘村庄和拟调查项目", text: "平教会人员希望摸清村落生活和教育条件。李景汉主持的工作先分区调查，再以不同范围记录人口、教育和家庭生计。", sources: ["exRepDingMethod"] },
        { date: "1930年前后", title: "入村数字要分清全县汇总与个别村户", text: "村与户是不同统计单位。调查人员把能查清的项目分别登记，采用哪一年的样本、是否包括暂离乡的人，需要按原书表注来读。", sources: ["exRepDingSurvey","exRepDingMethod"] },
        { date: "1933年起", title: "调查结果整理出版，赋税另有专题调查", text: "《定县社会概况调查》付印。此后县政调查与教育试验并行，另有赋税等主题材料。把总表和分项册并看，才能估计哪一类家庭的负担。", sources: ["exRepDingSurvey","exRepDingMethod"] },
      ],
      people: [
        { name: "李景汉与平教会调查员", text: "李景汉主持并整理调查。访问工作依靠本地熟悉人户的协助以及调查员的训练，得到的答案也受材料与信任程度影响。", sources: ["exRepDingMethod"] },
      ],
      society: { text: "同村农户可能同时从事耕作、短工与家内手艺。社会调查把这些活动分别登记，让识字、职业、家计与赋税可以相互核对。", sources: ["exRepDingSurvey"] },
      evidence: { text: "有量表才能比较，不过实验县的人员和经费异于许多地区。统计表不等于每个家庭的连续账本，也不能代表民国所有村落。", sources: ["exRepDingMethod","exRepDingSurvey"] }
    },
    {
      id: "expansion-republic-wartime-relocation", era: "republic", before: "republic-southwest-university",
      title: "工厂和学校迁走后，怎样在后方重新开工上课", period: "1937—1945年",
      lead: "重点看工厂设备、船员、教师和学生怎样把撤离接到重建。",
      phases: [
        { date: "1937年以后", title: "厂机和熟练工要一起走", text: "随着战场向内地推进，金陵兵工厂、武昌制呢厂等单位的人员和设备经宜昌转运。只有设备抵达，还要安置能操作和维修的人员。", sources: ["exRepMigration"] },
        { date: "1938年", title: "宜昌组织分段转运", text: "枯水期将近，几家航运公司调船。峡江各段的水位与船舶条件不同，要换船、转装并在上游另找卸货和停留的地方。", sources: ["exRepMinsheng","exRepMigration"] },
        { date: "1938年以后", title: "到了昆明，学生靠兼课和投稿维持衣食", text: "西南联大接续开课。亲历者回忆当家教、兼课和投稿，物价上涨又抬高开支。师生的住宿、教室和伙食要和课程一起落实。", sources: ["lateSouthwest","vrpStudent"] },
      ],
      people: [
        { name: "卢作孚与民生公司船员", text: "组织运输需要协调船队，也须依赖沿途驾船、装卸和引航劳动。档案馆材料保留了公司和部分从业者的线索。", sources: ["exRepMinsheng"] },
        { name: "联大的师生", text: "迁校之后要安排纸笔、教室和生活经费。一个学生的兼课经历能帮助理解这种日常安排。", sources: ["lateSouthwest","vrpStudent"] },
      ],
      society: { text: "运输先后影响谁能早到后方，后方住房、工资与食物价格则影响能否留下。教师、技工和家属到达的日期与处境要分别核查。", sources: ["exRepMigration","vrpStudent"] },
      evidence: { text: "运输汇总表可以说明某段转运规模，不同起讫日期的统计不可相加。记录一名学生的回忆也不能替代更广泛的家庭档案。", sources: ["exRepMinsheng","vrpStudent"] }
    },
    {
      id: "expansion-republic-newspapers-and-radio", era: "republic", before: "republic-victory-and-civil-war",
      title: "战时新闻怎样从报馆到读者和听众", period: "1930年代至1940年代",
      lead: "报纸的城市版次与电台的战时播音，可以对读不同地方怎样收到消息。",
      phases: [
        { date: "开印前", title: "同一个报名在不同城市出版", text: "《大公报》保存天津、上海、汉口、重庆等不同版次。对照同日版面，可以分辨当地广告、招工和新闻哪些跟着城市变动。", sources: ["exRepDaily"] },
        { date: "城市广播", title: "消息也靠电台、收音机和播音员", text: "上海广播史料记商营电台和新闻播报，战时还播出募捐、抗战消息与歌曲。谁有机器、谁能集体听，需要听众和销售记录。", sources: ["vrpWireless"] },
        { date: "战时迁移及以后", title: "版面与发布地亦随战局改变", text: "一些报馆在另一城市继续出版，报纸的版名、出版起讫和馆藏缺期各有差别。把报纸内容与所在城市同一日期的社会记录对读，才知道它报道的是哪一处。", sources: ["exRepDaily","xlPressArchive"] },
      ],
      people: [
        { name: "编辑、排印人员和读报者", text: "报刊公开发行经过采访、编辑和印刷，也依赖报贩与传阅者。各种角色在影像和报馆名录中可见程度不同。", sources: ["exRepDaily","xlPressArchive"] },
      ],
      society: { text: "报摊购买、多人传阅和公共听广播进入了城市生活。乡村的获得机会还要看交通、识字率、供电和接收器等条件。", sources: ["vrpWireless","exRepDaily"] },
      evidence: { text: "现存版面可查刊出的内容，报告谁听到、如何回应则需要收听统计、个人日记、书信或地方回忆。", sources: ["exRepDaily","vrpWireless"] }
    },
  ],
});
