window.HISTORY_GUIDED.push({
  sources: {
    yhCensus: ["《元史·地理志》序｜北方先抄籍，后来登记江南", "https://zh.wikisource.org/zh-hant/元史/卷058#〖序〗"],
    yhHouseholdLaw: ["《元典章·户部三》｜江南抄户、发户帖和杨继生役籍案", "https://www.shidianguji.com/zh/book/CADAL02052896/chapter/1l1ths27l2ptg"],
    yhPaperRegister: ["国家社科基金研究成果｜湖州路户籍纸背文书", "https://www.nopss.gov.cn/n1/2021/0804/c373410-32181006.html"],
    yhWangRegister: ["衣若兰《台大历史学报》｜王万四户籍释文（PDF 第22–23页）", "https://ejournal.press.ntu.edu.tw/index.php?act=Article%2Fpdf%2F9179#page=22"],
    yhTaxGrain: ["《元史·食货志·税粮》｜内郡丁地税、江南两税与田粮减免", "https://zh.wikisource.org/wiki/元史/卷093#稅糧"],
    yhHouseLevies: ["《元史·食货志·科差》｜丝料、包银与差役次序", "https://zh.wikisource.org/wiki/元史/卷093#科差"],
    yhGeneralService: ["《元史·成宗纪》大德七年｜军、站、匠户与民户分担公差", "https://zh.wikisource.org/wiki/元史/卷021#大德七年"],
    yhLocalService: ["《元典章》卷二十六《编排里正主首例》｜江西吉州按税粮册核役（PDF 第34页）", "https://upload.wikimedia.org/wikipedia/commons/9/9c/NLC892-411999022575-66673_%E5%A4%A7%E5%85%83%E8%81%96%E6%94%BF%E5%9C%8B%E6%9C%9D%E5%85%B8%E7%AB%A0_%E7%AC%AC11%E5%86%8A.pdf#page=34"],
    yhArmy: ["《元史·兵志》｜汉军有独户出丁，也有数户合应", "https://zh.wikisource.org/wiki/元史/卷098"],
    yhMilitarySupport: ["洪金富《史语所集刊》｜引《元典章》李全贴助案（全文第15页）", "https://www1.ihp.sinica.edu.tw/Publications/Bulletin/1069/Article/1303"],
    yhArtisanLaw: ["《元典章》至元八年条画｜工匠入局、在外造作与交纳（PDF 第83页）", "https://upload.wikimedia.org/wikipedia/commons/8/8c/SSID-11568458_%E6%B2%88%E5%88%BB%E5%85%83%E5%85%B8%E7%AB%A0_%E9%99%84%E9%99%B3%E6%B0%8F%E6%A0%A1%E8%A3%9C%E6%A0%A1%E4%BE%8B_%E7%AC%AC6%E5%86%8A.pdf#page=83"],
    yhPostStations: ["《元史·兵志·站赤》｜各地驿站的马牛、船只与饮食供应", "https://zh.wikisource.org/wiki/元史/卷101#站赤"],
    yhShenRegister: ["吴舒岚｜湖州户籍中的沈万伍站马贴户（PDF 第10页）", "https://ming.cnhis.ncnu.edu.tw/wp-content/uploads/2022/12/ming39_03Wu_full.pdf#page=10"]
  },
  cards: [
    {
      id: "guided-yuan-household-tax-service",
      era: "yuan",
      gapId: "gap-law-in-practice-by-locality",
      topic: "户计与税役",
      follows: "guided-five-song-tax-service",
      layout: "flow",
      title: "元代户册怎样定税役",
      period: "元朝 · 从抄户到纳粮服役",
      lead: "看元代怎样给一家人登记户计，南北又按什么征粮派役。",
      summary: "接着宋代的田税和差役往下看。到元代，一家编入哪类户籍、住在哪一地，都影响要纳的税和要做的差事。",
      notice: "北方和江南分批立册。以下是四类户计的条文和地方记录，减免随时间、地区而异。",
      steps: [
        {
          label: "登记家口",
          title: "报家口和产业，领户帖",
          brief: "北方在1230年代先查。灭宋后，1289年诏令江南查户，由州县向各户发有官印的户帖。",
          role: "申报家口和产业的住户、造籍发帖的地方官吏",
          evidenceLabel: "看江南抄户诏和王万四一家",
          detail: "诏令让船居浮户和山林人户也到所属官府登记。《元史》记户口汇数时说，山泽溪洞之民未计入。湖州安吉漆匠王万四家登记了六口，男女都记名和年龄。六十九岁的王万四列为不成丁，簿上还记着两间瓦屋和一头黄牛。",
          sources: ["yhCensus", "yhHouseholdLaw", "yhPaperRegister", "yhWangRegister"]
        },
        {
          label: "核定户计",
          title: "一户属哪类，官府查旧册",
          brief: "户计是户籍里的类别，民、军、匠、站各有对应的役务。遇到身份争议，官府会查旧册定籍。",
          role: "有定籍争议的家庭、提交材料的地方官与查册的户部",
          evidenceLabel: "看杨继生按军籍还是民籍服役",
          detail: "江西临江路的杨继生幼时过继到民户杨四五家，生父后来入军。地方请定他应服军役还是民役。户部到存档处查1290年抄户册，找到他已列在杨家的民籍下，最终按民户差派。",
          sources: ["yhHouseholdLaw"]
        },
        {
          label: "按籍征派",
          title: "税粮和差役各有条目",
          brief: "官府按地方税法、田额或丁口收粮，再按户计派差。有些军、匠、站户还要和民户一起担公差。",
          role: "纳税服役的各户、核额派差的州县官吏",
          evidenceLabel: "看吉州按税粮册派役与公差例外",
          detail: "1303年诏令多数军、站、匠等户与民户同担和雇、和买及杂役，也就是官府派工、购料等差事。边远出征军人和两都之间的站户有例外。同年江西吉州按现征税粮册核派里正、主首，税粮一石以下的贫户免此役。",
          sources: ["yhTaxGrain", "yhGeneralService", "yhLocalService"]
        }
      ],
      comparisons: [
        {
          title: "四种户计，各出什么",
          items: [
            {
              label: "民户 · 纳粮、担地方差",
              brief: "按当地税法纳粮，按户力和丁口担地方差。北方一些民户另纳丝料、包银。",
              detail: "世祖时有条文按先富强、后贫弱，同等家产先多丁、后少丁来派夫役。吉州核派里正、主首的例子还允许亲自当差或雇人代役，贫户是否在派役范围要看该地规定。",
              evidenceLabel: "看民户科差和地方派役",
              sources: ["yhHouseLevies", "yhLocalService"]
            },
            {
              label: "军户 · 出兵或贴助",
              brief: "正军户出人当兵，贴户补贴钱物。有田的军户按当时规定核田粮和减免。",
              detail: "汉军有独户出一人，也有数户合应一役。档案里，贴军户李全曾给正军田大织造布绸。1264年有诏，军户四顷田以内免税，超出部分仍征。",
              evidenceLabel: "看军户出丁、贴助与田税",
              sources: ["yhArmy", "yhMilitarySupport", "yhTaxGrain"]
            },
            {
              label: "匠户 · 造作、交工品",
              brief: "有的入官办工场做工，有的按例交成品或钱物。内郡有田的工匠按田核税。",
              detail: "1271年条画列出在籍工匠进官局造作、部分没有官局的匠户在外做活等办法。交料、交成品和纳钱物各有条目。有些工匠可减免一般差役，田粮另按适用税法处理。",
              evidenceLabel: "看匠户入局、交物和核田",
              sources: ["yhArtisanLaw", "yhTaxGrain"]
            },
            {
              label: "站户 · 给驿站供马牛和船",
              brief: "陆驿备马牛，水驿备船。有的站户还要供应过驿使者的饮食，田粮减免另有规定。",
              detail: "1281年，湖州德清沈万伍从南宋时的民户编为杭州的站马贴户，仍住原保，承担马户差。不同地方可由数户合备一匹马。给站户的田粮和杂役减免也随条目调整。",
              evidenceLabel: "看沈万伍的役籍和驿站供应",
              sources: ["yhShenRegister", "yhPostStations", "yhTaxGrain"]
            }
          ]
        },
        {
          title: "北方和江南按什么收税",
          items: [
            {
              label: "北方内郡 · 核丁或核田",
              brief: "早期税粮可按成丁数或田地核算，通常取额高的一项。另有丝料、包银等按户征收。",
              detail: "1236年的内郡办法列按丁、按地两套粮额，也规定工匠验地、官吏商贾验丁。后来异地种田等情况另定。丝料收丝等物，包银以银额计，有折纳绢帛、纸钞的条目，不同户也分全额、减额等。",
              evidenceLabel: "看内郡丁地税与丝料、包银",
              sources: ["yhTaxGrain", "yhHouseLevies"]
            },
            {
              label: "江南 · 延续夏秋两税",
              brief: "江南承接宋代的夏秋税。秋税主要纳粮，夏税有布帛、丝绵或折钞，地方做法有别。",
              detail: "平宋初，多数江南地区一度只收秋税。1296年定夏税办法，可交布绢丝绵等物，各路折价不同。湖广一度改按户征门摊，后来又调整。《元史》还记，官田不科夏税，承佃的人按例向官府交租。",
              evidenceLabel: "看江南夏秋税和湖广变动",
              sources: ["yhTaxGrain"]
            }
          ]
        }
      ],
      limits: "湖州户籍记家口和役籍，诏令记征派规则。要核对某户一年实交多少粮钱、出了几次差，还要找当地的收纳簿和役册。",
      links: [
        { label: "元朝怎样在各地设行省", href: "#chapter/research-yuan-governance" },
        { label: "元朝怎样把南粮送进大都", href: "#story/yuan-grand-canal" },
        { label: "元代至元宝钞", href: "#story/yuan-paper-money" }
      ]
    }
  ]
});
