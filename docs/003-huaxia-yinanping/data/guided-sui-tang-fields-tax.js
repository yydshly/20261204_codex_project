window.HISTORY_GUIDED.push({
  sources: {
    stSuiRegisters: ["《隋书·食货志》｜开皇年间查户、定户等与赋役", "https://zh.wikisource.org/wiki/隋書/卷24#食貨"],
    stTangRegisters: ["《唐会要·籍帐》｜手实、计帐和三年造籍", "https://zh.wikisource.org/wiki/唐會要/卷085#籍帳"],
    stTurfanRegister: ["东京国立博物馆｜716年吐鲁番户籍图版", "https://emuseum.nich.go.jp/detail?content_base_id=100830&content_part_id=2&content_pict_id=0&langId=zh&webView=0"],
    stWangRegister: ["池田温《中国古代籍帐集录》｜高宁乡籍录文（书页175–183）", "https://eprints.lib.hokudai.ac.jp/repo/huscap/all/33364/"],
    stLandProcedure: ["《唐律疏议》卷十三｜给授田、课农桑违法条引田令", "https://www.shidianguji.com/book/NGJ8921040206105/chapter/1luld8gdh0bok"],
    stTangTaxRules: ["《旧唐书·食货志》｜武德七年田制与租庸调", "https://zh.wikisource.org/wiki/舊唐書/卷48"],
    stReceivedLand: ["杨际平《中国社会科学》｜吐鲁番、敦煌文书记载的应受田与已受田", "https://cssn.cn/lsx/lsx_zgs/202210/t20221024_5552505.shtml"],
    stYaoCloth: ["中国丝绸博物馆研究人员释读｜姚君才庸调布图版", "https://tidenews.com.cn/news.html?id=3536901"],
    stTaxOrders: ["《唐律疏议·户婚》差科赋役条｜凭公文按数输纳", "https://zh.wikisource.org/wiki/唐律疏議/卷第十三#173_差科賦役違法"],
    stYangYan: ["《旧唐书·杨炎传》｜旧籍失实与安史之乱后的财政", "https://zh.wikisource.org/wiki/舊唐書/卷118#楊炎"],
    stTwoTaxEdict: ["《唐会要·租税上》｜建中元年两税条目", "https://zh.wikisource.org/zh-hant/唐會要/卷083#租稅上"],
    stLuZhi: ["陆贽《均节赋税恤百姓六条》第二条｜同额税钱能折多少绢", "https://zh.wikisource.org/wiki/均節賦稅恤百姓六條#其二請兩稅以布帛為額不計錢數"]
  },
  cards: [
    {
      id: "guided-sui-tang-fields-tax",
      era: "sui-tang",
      gapId: "gap-law-in-practice-by-locality",
      topic: "领田与纳税",
      follows: "guided-jin-migration-rents",
      layout: "flow",
      title: "隋唐百姓怎样领田纳税",
      period: "开皇查户至唐德宗两税法",
      lead: "看州县怎样查户、给田、征粮布，再看780年后缴税的办法如何改变。",
      summary: "从吐鲁番的户籍和一端有字的布，看州县怎样把人、田和赋役记到账上。",
      notice: "流程结合隋唐条文与不同人家的地方文书。实际领田和缴纳要以各地记录为准。",
      steps: [
        {
          label: "登记户籍",
          title: "县里核人，也记一户的变动",
          brief: "隋代州县验看人貌、核对年龄。唐代县里核查各户申报，每年做统计，三年造一次户籍。",
          role: "申报家中人口的住户、县里造籍与州里复核的官吏",
          evidenceLabel: "看开皇查户和唐代王孝顺户籍",
          detail: "隋开皇年间，官府验看人口以防虚报年龄，高颎又统一定户等的簿册格式。唐代州县凭各户申报的手实与计帐编籍。716年吐鲁番高宁乡籍里，父亲去世后，十一岁的王孝顺接过户主登记。簿上列有母亲和弟弟，也把这户标为当时的“不课户”。",
          sources: ["stSuiRegisters", "stTangRegisters", "stTurfanRegister", "stWangRegister"]
        },
        {
          label: "核定领田",
          title: "田簿分开写应受与已受",
          brief: "唐令规定里正核田造簿，县令组织退田和授田。口分田按规定归还，永业田可传给承户者。",
          role: "申报田地的住户、核对田簿的里正与主持授田的县令",
          evidenceLabel: "看田令怎样规定授田和退田",
          detail: "隋初承用北齐的永业、露田办法。唐初合资格男丁和中男的基本田额为百亩，二十亩为世业田，其余是口分田。地少处另有减额。田令要求里正从十月起核簿。640年吐鲁番的一份申报记有一户应受八十亩，当时只登记已受一亩半。已受田也可包括原有田地。",
          sources: ["stSuiRegisters", "stLandProcedure", "stTangTaxRules", "stReceivedLand"]
        },
        {
          label: "纳粮布与服役",
          title: "交粮、交布、出工各有名目",
          brief: "唐初按应课男丁计征。租交粮，调随地方交绢或布。正役常额二十天，未服正役时按日折纳叫庸。",
          role: "出粮布的家庭、应役男丁与收纳赋役的州县吏",
          evidenceLabel: "看租庸调条文和姚君才的布",
          detail: "隋开皇年间也征粟和地方织物，曾减役为每年二十日。唐初条文列每丁每年租粟二石、未服正役按日折三尺，另有灾免。常规征收须发公文，百姓依数缴纳。706年一端庸调布上写着婺州兰溪县姚君才的姓名和乡里，这端布后来出土于吐鲁番。",
          sources: ["stSuiRegisters", "stTangTaxRules", "stTaxOrders", "stYaoCloth"]
        }
      ],
      comparison: {
        title: "780年改两税法，账怎样重算",
        items: [
          {
            label: "改前 · 为什么旧办法难收",
            brief: "有人迁走，田地换了主人，旧籍仍在。安史之乱后军费和转运开支增加，各地又叠加新旧征收项目。",
            detail: "《杨炎传》记载，战前已有旧丁籍跟不上人口和田产变化的问题。战后流散、军粮转运和多头征收使问题加重。唐德宗采纳杨炎建议，先估州县和朝廷的支出，再定应收额度，把租、庸、调等征收并入两税。原有丁额仍须申报。",
            evidenceLabel: "看杨炎怎样解释旧制难收",
            sources: ["stYangYan", "stTwoTaxEdict"]
          },
          {
            label: "改后 · 在哪儿交、交什么",
            brief: "按现居地列税册，按户等与田地分担，夏秋各交一次。田税可征粮，按钱计的税也能折交布帛。",
            detail: "建中条目把寄居户也纳入税册，按家产定户等钱额，粮额按779年原有的青苗税田额核定。常限夏税六月、秋税十一月纳毕。陆贽后来举例，同是一万钱的税额，起初约折三匹绢，后来约要六匹。绢价跌了，折纳的绢就可能更多。",
            evidenceLabel: "看夏秋缴税期限与折绢实例",
            sources: ["stTwoTaxEdict", "stYangYan", "stLuZhi"]
          }
        ]
      },
      limits: "户籍记一时的身份和课役状态，庸调布留下一次缴纳的痕迹。陆贽的折绢数字来自奏议，要核对一户改法前后的实际负担，还需要当地连续的税账。",
      links: [
        { label: "隋朝统一后怎样重组户口", href: "#chapter/research-sui-reunification" },
        { label: "从初唐到盛唐的制度变化", href: "#chapter/research-early-high-tang" },
        { label: "安史之乱后的财政与地方", href: "#chapter/research-middle-late-tang" },
        { label: "德宗初年旱蝗与赈粮", href: "#environment/environment-tang-dezong-famine" }
      ]
    }
  ]
});
