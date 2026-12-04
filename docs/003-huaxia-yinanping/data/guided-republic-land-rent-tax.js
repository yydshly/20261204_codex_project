window.HISTORY_GUIDED.push({
  sources: {
    rltLanxi: ["赵栀怡《太平天国战后浙江产权制度与赋税制度的重建》｜表2对读兰溪鱼鳞图册与1946年案卷", "https://qsyj.ruc.edu.cn/EN/article/downloadArticleFile.do?attachType=PDF&id=2913#page=11"],
    rltHuizhou: ["张明《清至民国时期皖南官田、学田和义田地权的双层分化考察》｜第三节录歙县契书及陈报争议", "https://www.qinghistory.cn/c/428/428815.shtml"],
    rltReceipt: ["无锡博物院藏｜江南抗日民主政府田赋票簿图版", "https://www.wxmuseum.cn/Collection/Details/6a5212ca-8f42-405f-a8c8-cea33a6f3e7a"],
    rltTransferRules: ["兰溪实验县政府1935年《清查地粮纪要》｜上册过户通知及三联票式影印", "https://upload.wikimedia.org/wikipedia/commons/9/9b/NTUL-9900006963F01_%E8%98%AD%E8%B0%BF%E5%AF%A6%E9%A9%97%E7%B8%A3%E6%B8%85%E6%9F%A5%E5%9C%B0%E7%B3%A7%E7%B4%80%E8%A6%81.pdf#page=125"],
    rltTaihu: ["方志龙《近代东太湖的围垦与治理》｜引《松陵文牍》与吴江区档案馆承垦呈文", "https://www.lsdlyj.com.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=48991#page=7"]
  },
  cards: [
    {
      id: "guided-republic-land-rent-tax",
      era: "republic",
      gapId: "gap-late-qing-grain-bills",
      topic: "民国田租与田赋",
      follows: "guided-late-qing-grain-receipts",
      layout: "flow",
      title: "民国一块田，谁交租、谁交税",
      period: "民国 · 从旧地册到租契和田赋票",
      lead: "顺着一块田查地号、收租和纳税，再看谁实际交了粮或钱。",
      summary: "租地的人按契交地租，田赋由地方征收。追一块田时，要分别看谁耕种、谁收租、税记在哪个户头。",
      notice: "兰溪用同一地号把晚清地册接到民国案卷。歙县的契约、无锡的票簿另作对照。",
      steps: [
        {
          label: "查地号和粮户",
          title: "先找田，再看谁记在税册上",
          brief: "从地号找原登记的粮户。碰上买卖或分家，再找过户和争议文书，确认后来由谁管田。",
          role: "管业户、受让人和核册人员",
          evidenceLabel: "看兰溪中夜字125号的两份记录",
          detail: "兰溪中夜字125号田，旧鱼鳞图册上的承粮户是叶章伦。1946年案卷里，叶金和一系保有田面权，也就是耕种这一侧的权利。收租的一方已换成叶增奕户。把同一地号对上，才看得出旧税户名和后来收租的人各是谁。",
          sources: ["rltLanxi"]
        },
        {
          label: "按租契交租",
          title: "种田的人按约给谁交租",
          brief: "佃户照租契交粮或交钱。收租的权利若转手，还要看契约约定由谁接收。",
          role: "耕作的佃户、田主和接管收租者",
          evidenceLabel: "看歙县捐田契怎样分开租和税",
          detail: "1916年歙县黄口村毕孙氏捐田给公济善局。契书列出的年租额为55石，由善局接管收租。契上另写原税户名下的田税应转入公济户，由该户办纳。55石是约定的租额，实收数要用账簿和收条核对。",
          sources: ["rltHuizhou"]
        },
        {
          label: "照单纳赋核票",
          title: "应当交多少，实际交了多少",
          brief: "按田赋通知备钱或粮，到指定地点交纳。核账时看票上的户名、年度、税目和数额。",
          role: "纳赋户、代交人和收纳人员",
          evidenceLabel: "看无锡田赋票簿的三联",
          detail: "1941年江南抗日民主政府在无锡后鸿区使用的票簿，同一号有通知单、收据联和存根。第00202号通知单记四分四厘田，第一期应纳法币六角二分。这一页能查应纳额和折算，实际付钱的人与日期还要另核。",
          sources: ["rltReceipt"]
        }
      ],
      comparisons: [
        {
          title: "两种情况，还要翻哪一笔账",
          items: [
            {
              label: "换了业主 · 再查税册有没有改",
              brief: "谁在册上、谁负责出钱可能已有变化。把旧户名和过户材料放在一起查。",
              detail: "兰溪实验县政府1935年刊行的《清查地粮纪要》记，准予过户后换发土地管业证，过户通知的三联分别留底、交税契处、交田赋征收处改册。1937年歙县争议中，善局称收租纳赋已二十余年，这是当事人的陈述，还需要逐年凭证核实。",
              evidenceLabel: "看过户条文和善局怎样陈述",
              sources: ["rltTransferRules", "rltHuizhou", "rltLanxi"]
            },
            {
              label: "新垦滩地 · 先看交的是哪种租",
              brief: "东太湖有人先向官府交承垦租，再申请把滩地列为纳赋田。县里也要顾到泄水。",
              detail: "吴江浪打穿几处圩田按晚清办法原该在1908年缴完三年官租再升科，也就是把田列进征税册。到1914年仍有人欠官租，并请求换发田单、按亩纳粮。吴江县知事以阻碍湖水宣泄为由请停补荡粮，获得批准。",
              evidenceLabel: "看晚清到民初的东太湖承垦争议",
              sources: ["rltTaihu"]
            }
          ]
        }
      ],
      limits: "同一地号可以把田册和案卷对起来。要知道实际谁付了几笔，还需同年的纳粮收据、收租账或代交记录。这里并读几个地方各自留下的材料，各地的地权和征收办法随时间而变。",
      links: [
        { label: "定县调查怎样记录乡村日常", href: "#culture/culture-republic-dingxian" },
        { label: "读民国上海工人家庭的一年账", href: "#reading/guided-household" },
        { label: "回看民国初年的制度变化", href: "#moment/republic-attempt" }
      ]
    }
  ]
});
