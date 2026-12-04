window.HISTORY_GUIDED.push({
  sources: {
    qhQingTax: ["《清史稿·食货二》｜编审、税册与地丁征收", "https://zh.wikisource.org/wiki/清史稿/卷121"],
    qhWujiang: ["《乾隆吴江县志》卷五｜编丁、门牌与逐户查核", "https://www.shidianguji.com/book/HY4682/chapter/1ksikg7s15yq2"],
    qhHouseholdReports: ["《乾隆朝上谕档》影印｜乾隆三十七年停止五年编审", "https://upload.wikimedia.org/wikipedia/commons/1/1c/SSID-10004970_%E4%B9%BE%E9%9A%86%E6%9C%9D%E4%B8%8A%E8%AB%AD%E6%AA%94_%E4%B9%BE%E9%9A%86%E4%B8%89%E4%B8%83%E5%B9%B4%E8%87%B3%E5%9B%9B%E5%8D%81%E5%B9%B4.pdf#page=119"],
    qhYunheHousehold: ["单丽、曹树基《从石仓土地执照看花户内涵的衍变与本质》｜录1751年云和县门牌", "https://www.mokecn.com/culture/info_16690.html"],
    qhLandBook: ["常州市档案馆馆藏｜武进县怀北乡《清厘田粮鱼鳞丘册》", "https://dag.changzhou.gov.cn/html/daj/2016/JCQQKMNE_0125/15280.html"],
    qhLandTransfer: ["栾成显《明清徽州土地佥业考释》｜录雍正年间休宁收税票", "https://www.aisixiang.com/data/121846.html"],
    qhReceipts: ["上海博物馆刊《介绍几份清代农业税单》｜应征通知与上、下忙执照图版", "https://www.shanghaimuseum.net/resource/museum_files/resource_files/20150521/b4d46165-dbee-49f4-83b1-e7639018f6be.pdf#page=35"],
    qhKangxi: ["《清圣祖实录》卷二百四十八｜康熙五十一年二月定丁议谕", "https://zh.wikisource.org/wiki/清實錄/聖祖仁皇帝實錄/卷248"],
    qhYongzheng: ["《清世宗实录》卷十一｜雍正元年议准直隶摊丁", "https://www.shidianguji.com/zh/book/LS0027/chapter/1kens54i0uux5"],
    qhPolicy: ["《皇朝文献通考·户口考》｜五十年丁册、直隶议行与各省摊征", "https://www.shidianguji.com/zh/book/SK1151/chapter/1leqt96xo3cwq"],
    qhGuangdong: ["《雍正广东通志》卷七｜康熙五十五年丁银配入地亩", "https://www.shidianguji.com/zh/book/SK1016/chapter/1loxrwd0krjm2"],
    qhTenants: ["《崿嘉志稿》卷三｜罗仰锜请禁田主向佃户加派", "https://www.shidianguji.com/book/NLG312001086488/chapter/1libbbyogj85l"],
    qhGrainRule: ["《钦定大清会典则例》卷四十一｜乾隆十八年各省实米漕额", "https://www.shidianguji.com/book/SK1149/chapter/1kg9qu5pu5cek"],
    qhGrainRegions: ["《清史稿·食货三》｜有漕州县、本色和河南改折", "https://zh.wikisource.org/wiki/清史稿/卷122#漕運"]
  },
  cards: [
    {
      id: "guided-qing-land-poll-tax",
      era: "qing",
      gapId: "gap-law-in-practice-by-locality",
      topic: "户田与地丁",
      follows: "guided-ming-registers-whip-tax",
      layout: "flow",
      title: "从登记户田到缴纳地丁",
      period: "清朝 · 从清初编审到地丁合征",
      lead: "从明代的粮银并收接着看，清代一户人怎样登记、按什么缴税。",
      summary: "清初沿用明代不少征粮征银的办法，田赋随地，丁银有按丁征的，也有随地派的。康熙先固定丁额，雍正再推动旧丁银随田赋征收。",
      steps: [
        {
          label: "登记户口",
          title: "报人丁，保甲记住户",
          brief: "清初定期编审应税人丁。后来保甲门牌逐户记男女口数、同住者和出入变动，供官府查核。",
          role: "各住户、牌头和州县",
          evidenceLabel: "看王元兴的门牌和户口规定",
          detail: "吴江县志记各家领纸牌挂门口。1751年浙江云和县给王元兴立门牌，记他26岁、务农，还有一项写着他的自有田在利玉户下缴粮。1772年朝廷停办五年一次的人丁编审，民数仍按年报。",
          sources: ["qhQingTax", "qhWujiang", "qhYunheHousehold", "qhHouseholdReports"]
        },
        {
          label: "登记田地",
          title: "田有字号，税随业主",
          brief: "官府用地册核对田的面积、边界和业主。买卖过户时，还要把这块田的应纳税额转给买家。",
          role: "买卖田地的业户、地方经办人和州县",
          evidenceLabel: "看武进鱼鳞册和休宁过户税票",
          detail: "同治年间武进鱼鳞丘册把田、山、塘分号，列出四至、面积与业主。雍正年间休宁税票留有过户步骤。契书经官府验税盖印，买主凭票把田登到名下，再把应纳钱粮转进实征册，这一步称推收过割。",
          sources: ["qhLandBook", "qhLandTransfer"]
        },
        {
          label: "按单交粮银",
          title: "先看应交多少，再领收据",
          brief: "易知由单列应交的粮银。粮户按期到指定处交粮或银，收讫后领串票等凭据。",
          role: "纳税的粮户和州县经收人员",
          evidenceLabel: "看上海县应征单和完税执照",
          detail: "清初粮户按田赋项目交实粮或折银，按当地丁则缴旧丁银。后来地丁合征，粮户仍要分清应纳银与本色粮。存世上海县道光年间的易知由单写应纳数，上、下忙执照则记实际缴纳，可对照通知与收据的不同用处。",
          sources: ["qhQingTax", "qhReceipts"]
        }
      ],
      comparisons: [
        {
          title: "康熙定丁额，雍正改征法",
          items: [
            {
              label: "1712 · 新增人丁不加赋",
              brief: "以1711年的丁册定旧额。新增人丁照样另册登记，官府继续征原定丁银。",
              detail: "康熙说，地方官怕加征，常把新增人丁少报。人口增加，田亩却没有相应增加，他也认为国库支用足够。朝廷以康熙五十年（1711）征粮丁册定额，新增另册申报。户部后来还规定，原有丁额缺人时可用新增丁等抵补。",
              evidenceLabel: "看康熙上谕和定额办法",
              sources: ["qhKangxi", "qhPolicy", "qhQingTax"]
            },
            {
              label: "1723起 · 旧丁银摊进田赋",
              brief: "雍正准直隶把旧丁银随田赋征收，多地陆续推行。摊多少，按地方定的办法算。",
              detail: "广东在康熙五十五年（1716）已有相关成例。雍正元年（1723）准直隶巡抚李维钧所请，把原来落在无地穷丁身上的丁银转到田赋。福建、山东等地接着推行，有的按原地赋额摊，有的按亩摊。奉天等地当时仍分征。",
              evidenceLabel: "看广东先例和直隶、各省摊法",
              sources: ["qhYongzheng", "qhGuangdong", "qhPolicy", "qhQingTax"]
            }
          ]
        },
        {
          title: "摊丁实行后，一家人交什么",
          items: [
            {
              label: "有应税田地 · 随地纳地丁",
              brief: "按名下应税田地交原有田赋和摊入的丁银。有本色粮额的地，仍须交粮。",
              detail: "原来既有田又属应税人丁的住户，按两项账交纳。合征后由册上的业户随田赋交摊入的丁银。各人负担怎么变，要看原先负担几个丁额、名下有哪些田和当地按什么摊。",
              evidenceLabel: "看地丁合征与各地摊额",
              sources: ["qhPolicy", "qhQingTax"]
            },
            {
              label: "无应税田地 · 租田仍有地租",
              brief: "在实行摊丁的地方，无地户免缴这项地丁。租地种的人仍要按约给田主交租。",
              detail: "云南崿嘉地方文书记，佃户种水田交谷租，种旱地交银租。有些田主还把田上费用摊给佃户，甚至让佃户代出部分税银。地方官罗仰锜上报请禁。这份文书留下了佃户可能实际承担的费用。",
              evidenceLabel: "看地方文书怎样记佃租和转摊",
              sources: ["qhTenants", "qhPolicy"]
            }
          ]
        },
        {
          title: "哪些地方仍交实粮",
          items: [
            {
              label: "有漕州县 · 仍收本色米",
              brief: "江苏、浙江、江西等地的有漕州县仍有本色漕粮。这里的本色就是按额交实粮。",
              detail: "乾隆十八年（1753）的正兑漕额中，江苏、安徽、浙江、江西、湖北、湖南、山东、河南都列有实米。漕粮北运供应京师等地。这是各省汇总的定额，有漕的州县、项目以及各年本折比例还要分别查。",
              evidenceLabel: "看乾隆年间八省实米漕额",
              sources: ["qhGrainRule", "qhGrainRegions"]
            },
            {
              label: "同一省里 · 也有本折之别",
              brief: "雍正时，河南有些州县仍交本色粮。路远难运的南阳、汝宁等地，有些州县折银。",
              detail: "雍正六年（1728），河南一些离交粮码头稍远的州县仍按本色征。南阳、汝宁等处部分州县因路远运难，按额折银，运粮额度转由内黄、滑县等地协办。地丁已归并，漕粮还可以因水路、运输和灾情改变交法。",
              evidenceLabel: "看河南怎样分本色和折银",
              sources: ["qhGrainRegions"]
            }
          ]
        }
      ],
      limits: "这里用各地民户的材料说明常见做法。税额、由单记应缴数，串票和收粮簿可核实缴数。判断佃户实际承担多少，还要看租契和地方加派。",
      links: [
        { label: "读丁银逐步摊进田亩的故事", href: "#story/qing-land-tax" },
        { label: "黄河决口后，漕粮怎样北运", href: "#chapter/expansion-qing-canal-floods-and-grain" }
      ]
    }
  ]
});
