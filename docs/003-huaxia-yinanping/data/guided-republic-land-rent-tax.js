window.HISTORY_GUIDED.push({
  sources: {
    dLandCertificates: ["1950年内务部《关于填发土地房产所有证的指示》","https://zh.wikisource.org/zh/内务部关于填发土地房产所有证的指示"],
    dPlanGrain: ["政务院《关于实行粮食的计划收购和计划供应的命令》","https://zh.wikisource.org/zh-hans/政务院关于实行粮食的计划收购和计划供应的命令"],
    dQinanGrain: ["《秦安县志》｜1953—1957年统购统销在县乡的经办","https://gsdfszw.org.cn/gsxz/tss_270/qax/201708/P020231010440868573587.pdf#page=20"],
    dGrainFlows: ["《社会》｜大跃进时期地区档案中的粮食流转","https://www.society.shu.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=6436#page=4"],
    dHouseholdRules: ["1958年《中华人民共和国户口登记条例》｜世卫组织法律文件资料库存本","https://platform.who.int/docs/default-source/mca-documents/policy-documents/law/CHN-CC-55-01-LAW-1958-chn-Regulations-on-Household-Registration.pdf#page=1"],
    dCommuneRules: ["1962年《农村人民公社工作条例修正草案》｜生产队、工分与分配","https://zh.wikisource.org/zh-hant/农村人民公社工作条例修正草案"],
    dHezhengShares: ["《和政县志》｜生产队工分与口粮分配","https://www.gsdfszw.org.cn/gsxz/lxhzzzz_278/hzx/201708/P020170821555131457214.pdf#page=199"],
    dFarmContracts: ["1982年《全国农村工作会议纪要》｜各种生产责任制","https://www.ruralchina.cn/zgxcyjpt/zc/zyyhwj/474292.shtml"],
    dEndAgriTax: ["全国人大常委会公报｜废止《中华人民共和国农业税条例》的决定","https://upload.wikimedia.org/wikipedia/commons/b/b1/%E4%B8%AD%E5%8D%8E%E4%BA%BA%E6%B0%91%E5%85%B1%E5%92%8C%E5%9B%BD%E5%85%A8%E5%9B%BD%E4%BA%BA%E6%B0%91%E4%BB%A3%E8%A1%A8%E5%A4%A7%E4%BC%9A%E5%B8%B8%E5%8A%A1%E5%A7%94%E5%91%98%E4%BC%9A%E5%85%AC%E6%8A%A52006%E5%B9%B4%E7%AC%AC1%E5%8F%B7.pdf#page=26"],
    dHouseholdReform: ["国务院《关于进一步推进户籍制度改革的意见》｜国发〔2014〕25号","https://cpc.people.com.cn/n/2014/0730/c64387-25370735.html"],
    rltLanxi: ["赵栀怡《太平天国战后浙江产权制度与赋税制度的重建》｜表2对读兰溪鱼鳞图册与1946年案卷", "https://qsyj.ruc.edu.cn/EN/article/downloadArticleFile.do?attachType=PDF&id=2913#page=11"],
    rltHuizhou: ["张明《清至民国时期皖南官田、学田和义田地权的双层分化考察》｜第三节录歙县契书及陈报争议", "https://www.qinghistory.cn/c/428/428815.shtml"],
    rltReceipt: ["无锡博物院藏｜江南抗日民主政府田赋票簿图版", "https://www.wxmuseum.cn/Collection/Details/6a5212ca-8f42-405f-a8c8-cea33a6f3e7a"],
    rltTransferRules: ["兰溪实验县政府1935年《清查地粮纪要》｜上册过户通知及三联票式影印", "https://upload.wikimedia.org/wikipedia/commons/9/9b/NTUL-9900006963F01_%E8%98%AD%E8%B0%BF%E5%AF%A6%E9%A9%97%E7%B8%A3%E6%B8%85%E6%9F%A5%E5%9C%B0%E7%B3%A7%E7%B4%80%E8%A6%81.pdf#page=125"],
    rltTaihu: ["方志龙《近代东太湖的围垦与治理》｜引《松陵文牍》与吴江区档案馆承垦呈文", "https://www.lsdlyj.com.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=48991#page=7"]
  },
  cards: [
    {
      "id": "guided-modern-land-reform-grain",
      "era": "modern",
      "gapId": "gap-late-qing-grain-bills",
      "follows": "guided-republic-land-rent-tax",
      "topic": "分田、农业税与粮食统购",
      "layout": "flow",
      "title": "分田之后，一户粮怎样入账",
      "period": "1950—1957年前后",
      "lead": "从一户领土地证，到按农业税和计划收购两套办法交粮。",
      "summary": "土改以户发证。粮食统购开始后，农业税与有价收购各有账目，缺粮户也可能进入计划供应。",
      "notice": "全国法令与甘肃秦安个案并读。不同地方土改、收购和合作化的时间有差别。",
      "steps": [
        {
          "label": "清地与发证",
          "title": "乡村清册按户记地",
          "brief": "土改完成后，人民政府给土地所有者发证，乡村留清册。",
          "role": "村乡、县级发证机构与各类户",
          "evidenceLabel": "看1950年发证指示",
          "detail": "核清分得的和原有的土地房屋，可采用自报、公议、重点抽丈，按户填证。旧契在新制度下缴销。部分被划为地主的家庭失去原有的大部分地产，分配给他们的地房仍可登记。",
          "sources": [
            "dLandCertificates",
            "dQinanGrain"
          ]
        },
        {
          "label": "交税与交售",
          "title": "先扣农业税，再核计划购粮",
          "brief": "公粮是税，统购是按牌价向国家售粮。",
          "role": "农户、乡村经办人与收购点",
          "evidenceLabel": "看统购命令与秦安县志",
          "detail": "1953年起国家推行计划收购和计划供应。秦安曾以户核算口粮、种子、饲料和公粮，按余粮分配收购任务。被确定为余粮户的农家到收购点交售，缺粮农户依规定购买供应粮。",
          "sources": [
            "dPlanGrain",
            "dQinanGrain"
          ]
        },
        {
          "label": "核对",
          "title": "县乡查评产、计购和入库",
          "brief": "县乡村核定任务与登记入库，账目误差会影响家庭可用口粮。",
          "role": "县乡收购委员会、粮食部门和农户",
          "evidenceLabel": "看县志与地区粮食研究",
          "detail": "秦安地方志有县、区、乡分配以及村内评议的记述。评定产量关系一户被列作余粮户还是缺粮户，产量估计与实际收成之间可能出现偏差。地区粮食档案还能看见征购与地方调度之间的关系。",
          "sources": [
            "dQinanGrain",
            "dGrainFlows"
          ]
        }
      ],
      "limits": "民国兰溪材料有田赋与租佃的凭证。到这一段需要分别核对发证、农业税、向国家有价交售和缺粮配售，各地档案所能连接到具体家庭的程度不同。",
      "links": [
        {
          "label": "回看民国田赋和租额",
          "href": "#reading/guided-republic-land-rent-tax"
        },
        {
          "label": "接着读公社里的户口、工分和口粮",
          "href": "#reading/guided-modern-household-commune"
        }
      ]
    },
    {
      "id": "guided-modern-household-commune",
      "era": "modern",
      "gapId": "gap-late-qing-grain-bills",
      "follows": "guided-modern-land-reform-grain",
      "topic": "户口登记、工分与口粮",
      "layout": "flow",
      "title": "一户的户口簿和生产队工分账",
      "period": "1958年起，兼读1962年调整",
      "lead": "同一户在户口簿上记住址与家口，在生产队账上记劳动和分配。",
      "summary": "公安系统主管户口登记，集体组织生产并核算粮食与收入。两条账各由不同的人经办。",
      "notice": "1958年公社化初期与1962年以生产队核算的制度不同，工分和口粮采取地方个案对读。",
      "steps": [
        {
          "label": "申报户口",
          "title": "迁出与迁入分别办理",
          "brief": "1958年条例由公安机关主管，乡镇或派出所办理登记。",
          "role": "户主、家庭成员、乡镇登记机关或派出所",
          "evidenceLabel": "看户口条例第三、十条",
          "detail": "户口以户为单位，出生、死亡、迁移等按规定申报。由农村迁往城市，通常须持城市劳动部门录用、学校录取或迁入地准许等证明办理迁出。户口手续会影响跨地区安排生活。",
          "sources": [
            "dHouseholdRules"
          ]
        },
        {
          "label": "生产与交粮",
          "title": "交售和税费进入集体核算",
          "brief": "在以生产队为基本核算单位的安排下，队里先算公粮、交售和留粮。",
          "role": "生产队干部、社员与国家粮食部门",
          "evidenceLabel": "看条例草案及粮食流转研究",
          "detail": "合作化再到公社后，农户主要以社员身份参加生产。1962年调整后，由生产队核算收益。上缴项目、国家收购与集体储备按不同办法入账。早期公共食堂与后来按队分配也应分别看。",
          "sources": [
            "dCommuneRules",
            "dGrainFlows",
            "dHezhengShares"
          ]
        },
        {
          "label": "工分与口粮",
          "title": "出勤记工，按办法分粮",
          "brief": "和政县一些时期把人口基本口粮同按工分分粮结合。",
          "role": "评工记分人员、生产队会计与社员",
          "evidenceLabel": "看生产队分配和和政县个案",
          "detail": "条例要求工分账定期公开。和政县志记调整后，有地方按户的人口安排一部分基本口粮，余下按劳动工分分配。家庭劳动力少、需养人口多时，两部分比例会直接左右能分到多少。",
          "sources": [
            "dCommuneRules",
            "dHezhengShares"
          ]
        }
      ],
      "limits": "上一阶段秦安的收购账里还能看见余粮户直接交售。生产队核算下要分开看户口、集体交粮和各户实际分配，不能用一个县的分配比例推算全国。",
      "links": [
        {
          "label": "大跃进中的指标、征购与饥荒",
          "href": "#story/modern-great-leap"
        },
        {
          "label": "继续读承包到户与农业税取消",
          "href": "#reading/guided-modern-contract-tax-end"
        }
      ]
    },
    {
      "id": "guided-modern-contract-tax-end",
      "era": "modern",
      "gapId": "gap-late-qing-grain-bills",
      "follows": "guided-modern-household-commune",
      "topic": "家庭承包、农业税与户籍改革",
      "layout": "flow",
      "title": "从家庭承包到取消农业税",
      "period": "1970年代末—2010年代",
      "lead": "生产责任回到家庭，农业税又在多年后退出。户籍另按居住与迁移制度登记。",
      "summary": "先认清承包所记的地，再区分合同、税款与粮食销售，最后看农业税退出后怎样理解户口。",
      "steps": [
        {
          "label": "承包登记",
          "title": "明确由哪户承担耕作责任",
          "brief": "集体内不同生产责任制并行，许多地方逐步采用包产或包干到户。",
          "role": "承包户、生产队或基层集体组织",
          "evidenceLabel": "看1982年会议纪要",
          "detail": "包产到户侧重把产量责任分给家庭，包干到户还把上交和剩余收益的安排结合起来。家庭可以组织自己的劳动。承包过程中要分清集体土地所有权与家庭生产经营责任。",
          "sources": [
            "dFarmContracts"
          ]
        },
        {
          "label": "交什么",
          "title": "合同责任、农业税与售粮分开核算",
          "brief": "承包后家庭仍可能承担农业税等缴纳义务。全国农业税条例自2006年1月1日废止。",
          "role": "耕作家庭、集体组织、征收机关",
          "evidenceLabel": "看人大常委会决定",
          "detail": "承包把生产决策与收益更多交给家庭，财政缴纳经历农村税费改革才发生变化。人大常委会决定废止的是农业税条例。地块和承包关系仍要核对，卖粮所得另作经营收入。",
          "sources": [
            "dFarmContracts",
            "dEndAgriTax"
          ]
        },
        {
          "label": "户口与迁移",
          "title": "户籍一体登记，落户由地方办",
          "brief": "2014年国务院意见要求统一登记为居民户口，分城市规模安排落户条件。",
          "role": "居民、公安机关和地方公共服务部门",
          "evidenceLabel": "看2014年户籍改革意见",
          "detail": "住址和迁移等仍凭相应材料登记。落户与上学、就业、社保安排有关，意见也要求维护农业转移人口的相关农村权益。读地账、税账和户口时，分别看由哪个机构核查。",
          "sources": [
            "dHouseholdReform"
          ]
        }
      ],
      "limits": "从集体工分转向家庭承包，有些地方先试点再推广。税费取消和落户条件变化又是不同改革阶段，家庭取得服务和继续承包的实际结果仍要看地方记录。",
      "links": [
        {
          "label": "小岗村与农村改革",
          "href": "#story/modern-rural-reform"
        },
        {
          "label": "家庭规模与人口老龄化",
          "href": "#chapter/expansion-modern-households-and-ageing"
        }
      ]
    },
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
