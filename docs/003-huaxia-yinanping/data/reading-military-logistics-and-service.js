window.HISTORY_READING.push({
  sources: {
    wrMilShang: ["史书记载｜《史记·商君列传》军功爵与役使规定", "https://zh.wikisource.org/wiki/史記/卷068"],
    wrMilHanClothing: ["出土簿籍｜中研院史语所《昌邑国田卒衣用簿》", "https://museum.sinica.edu.tw/collection/20/item/1016/"],
    wrMilTangArmy: ["史书记载｜《新唐书·兵志》府兵、长从宿卫与边军", "https://zh.wikisource.org/wiki/新唐書/卷050"],
    wrMilTangRelief: ["诏书原文｜唐肃宗《改元上元赦文》阵亡者与从军人家口", "https://zh.wikisource.org/zh/改元上元赦文"],
    wrMilSongRecruit: ["史书记载｜《宋史·兵志》天圣元年招刺与家属口粮", "https://zh.wikisource.org/wiki/宋史/卷193"],
    wrMilMingRegistry: ["官书原文｜《大明会典》卷一百三十七军籍、军丁与补役", "https://www.shidianguji.com/zh/book/CADAL02088024/chapter/1lddggvku2n7k"],
    wrMilQiRecruit: ["史书记载｜《明史·戚继光传》义乌募兵", "https://zh.wikisource.org/zh-hant/明史/卷212#戚繼光"],
    wrMilMingField: ["史书记载｜《明史·食货志》屯田及军粮", "https://zh.wikisource.org/wiki/明史/卷77"],
    wrMilQingBanners: ["史书记载｜《清史稿·兵志》八旗驻防与支给", "https://zh.wikisource.org/wiki/清史稿/卷130"],
    wrMilQingGreen: ["史书记载｜《清史稿·兵志》绿营编制", "https://zh.wikisource.org/wiki/清史稿/卷131"],
    wrMilQingYong: ["史书记载｜《清史稿·兵志》湘军、淮军与各省留防", "https://zh.wikisource.org/wiki/清史稿/卷132"],
    wrMilRepublicConscription: ["征集档案｜档案管理局《兵役征集》民国役政文件", "https://art.archives.gov.tw/tw/art/1821.html"],
    wrMilHanHorse: ["史书记载｜《汉书·景帝纪》边郡设苑养马", "https://zh.wikisource.org/wiki/漢書/卷005"],
    wrMilTangHorse: ["官书原文｜《唐六典》卷十七太仆寺、群牧诸监", "https://zh.wikisource.org/wiki/唐六典/卷17"],
    wrMilSongTea: ["史书记载｜《宋史·食货志》四川买茶与秦凤、熙河博马", "https://zh.wikisource.org/wiki/宋史/卷184"],
    wrMilMingTea: ["史书记载｜《明史·食货志》茶课与茶马", "https://zh.wikisource.org/wiki/明史/卷80"],
    wrMilSongArms: ["史书记载｜《宋史·兵志》军器事务与治办供给", "https://zh.wikisource.org/wiki/宋史/卷197"],
    wrMilYuanMingArm: ["器物研究｜中国国家博物馆《现存最早有纪年的火炮》", "https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_33241.shtml"],
    wrMilMingReceipt: ["奏报原文｜《明熹宗实录》林宗载奏定辽粮带运及分项验收", "https://www.shidianguji.com/book/LS0026/chapter/1k6tp6ockvxnq"],
    wrMilQingLighters: ["外交档案｜韩国国史编纂委员会藏领事报告中的屯浦征船", "https://db.history.go.kr/joseon/level.do?levelId=jh_001_0020_0210"],
    wrMilQingWounded: ["书信辑译｜威海地方史资料《芝罘救治伤兵》", "https://www.weihai.gov.cn/art/2009/2/9/art_58903_1733173.html"]
  },
  gaps: [],
  comparisons: [
    {
      id: "read-military-service-and-soldier-status", theme: "governance", eras: ["spring-warring", "qin-han", "sui-tang", "song-liao-jin", "ming", "qing", "republic"],
      title: "当兵由谁征募，家里靠什么维持？",
      question: "从军功爵、轮番宿卫到常驻军和近代征兵，谁上名册、谁给衣粮，哪些义务继续留在家里？",
      stages: [
        {
          period: "战国秦至两汉 · 军功与戍役", title: "秦以军功授爵，汉边卒领衣也要入册",
          text: "《史记》记商鞅以战功授爵，奖惩与国家征调并行。汉代居延《昌邑国田卒衣用簿》逐人登记衣物，能看到戍边之后谁在领取补给。军功规则和边卒支领分属两类史料。",
          href: "#story/shang-yang-reforms", sources: ["wrMilShang", "wrMilHanClothing"]
        },
        {
          period: "唐代 · 府兵与常驻募兵", title: "轮番宿卫之外，边区长期用兵需要另一类兵源",
          text: "唐前期折冲府军士按番宿卫，后来京师募长从宿卫，边区逐渐更多用常驻兵。760年肃宗诏在地官赈给从军者家口，能见朝廷将家属救济交给地方办理。",
          href: "#chapter/research-tang-court-and-military-towns", sources: ["wrMilTangArmy", "wrMilTangRelief"]
        },
        {
          period: "北宋 · 招募、刺字与家属口粮", title: "军籍写在册上，也可能标在身上",
          text: "1023年，北宋诏令若干路招募送营，给部分新兵刺字并给家属口粮。募兵提供一种领粮的途径，刺字也让军人身份更易被识别。给付标准和执行要分别查。",
          href: "#chapter/research-northern-song-liao-xixia", sources: ["wrMilSongRecruit"]
        },
        {
          period: "明代 · 卫所、军屯与补伍", title: "军籍多随户承继，空缺还须追补",
          text: "卫所按军籍管理军士，出现缺伍，仍要依册补役。军屯部分供给本卫。屯田不足时还须另筹粮。戚继光等也另有募兵，世袭军户和应募者的服役条件可以并存。",
          href: "#story/ming-qi-jiguang", sources: ["wrMilMingRegistry", "wrMilMingField", "wrMilQiRecruit"]
        },
        {
          period: "清代 · 旗营、绿营与勇营", title: "驻防、生计和军饷的来源分出几路",
          text: "八旗和绿营各有驻地、名额、饷粮。清中后期，湘军、淮军以另外的招募办法扩编，靠军饷维持常年作战。并存的营制说明同一时期从军者待遇和服役去留仍会不同。",
          href: "#era/qing", sources: ["wrMilQingBanners", "wrMilQingGreen", "wrMilQingYong"]
        },
        {
          period: "民国 · 战时征兵", title: "征集制度落到县里，要有人核名册",
          text: "民国兵役法及相关办法将征集纳入年龄、户籍、检查和编送程序。战争扩大后，地方办理征集和补员。一户是否有适龄人、是否符合缓免条件与实际执行，都要靠县级材料查明。",
          href: "#era/republic", sources: ["wrMilRepublicConscription"]
        }
      ],
      takeaway: "把兵源、在营给付和养家分开比较。国家能下令征兵，也需要持续给粮、填补缺伍和照应留乡的人。",
      limits: "秦汉户籍、边塞簿籍、宋诏、明清官书与近代征集档案各有地区和制度范围。单项口粮记录不足以估计所有军户的收入或家庭负担。"
    },
    {
      id: "read-horses-firearms-and-war-supply", theme: "governance", eras: ["qin-han", "sui-tang", "song-liao-jin", "ming", "late-qing"],
      title: "打仗时，怎样把战马、粮食和救护送到前线？",
      question: "战事延续要有人养马、验收和安置伤员。各时期在哪处交接最容易遇到难题？",
      stages: [
        {
          period: "汉唐 · 牧苑与马监", title: "有马匹编额，还要有牧地、饲料与经手人",
          text: "汉景帝曾在边郡设置苑马。唐《六典》把太仆寺和牧监职责分开记载，管理养马还要按官署清点。编额和官名可查，前线实际能领多少须另查调拨记录。",
          href: "#culture/culture-xuanquan-route", sources: ["wrMilHanHorse", "wrMilTangHorse"]
        },
        {
          period: "宋明 · 茶马与互市", title: "前线需马，互市也连着产茶人和边商",
          text: "北宋熙宁时从四川收购、转运茶叶，在秦凤、熙河一带易马。明代西北也以茶马制度取得部分所需马匹。茶户、运夫和经办官署各有负担，能否按预定数量换马还受市场和边境关系影响。",
          href: "#chapter/research-northern-song-liao-xixia", sources: ["wrMilSongTea", "wrMilMingTea"]
        },
        {
          period: "宋元明 · 火器带来的新增供给", title: "城防添了军器，就添了制造、运输和保管的账",
          text: "宋以后火药兵器进入军器记录，元明存世火器中见铸造纪年和管理标记。军械种类变化，使城防和战场要增加制造、运送与保管资源。存世器物能辨管理痕迹，难反推某城实际储量。",
          href: "#story/ming-qi-jiguang", sources: ["wrMilSongArms", "wrMilYuanMingArm"]
        },
        {
          period: "1626年 · 辽粮带运", title: "同船两种粮，要按粮单分开验收",
          text: "林宗载奏准京粮与辽粮同船时分别登记，淮安验单，天津卸辽粮并确认收讫，再继续运京粮。奏疏说明如何减少混卸、短收，前线收到多少还得找回单。",
          href: "#chapter/research-liaodong-grain-and-frontier", sources: ["wrMilMingReceipt"]
        },
        {
          period: "1894—1895年 · 甲午战事与伤兵", title: "出发靠接运，受伤后还要有接收的人和地方",
          text: "1894年牙山清兵上岸，领事报告记屯浦等地民船被征用。1895年威海卫失守后，芝罘有组织接治撤来的清兵。军粮兵员的去程与伤员、家属获得救护和抚恤各有经手人，账册未必能接齐。",
          href: "#chapter/research-jiawu-korea-and-convoys", sources: ["wrMilQingLighters", "wrMilQingWounded"]
        }
      ],
      takeaway: "后勤可沿养护、运输、交割、善后逐段追。制度能说明谁负责，收讫证明和伤病名册才更接近真正到达前线的物资与服务。",
      limits: "职官书、实录、器物及救护书信记录的层次不同。芝罘材料确认救护个案，不能得出清军伤兵的通行待遇、人数或家属实际收到的抚恤。"
    }
  ]
});
