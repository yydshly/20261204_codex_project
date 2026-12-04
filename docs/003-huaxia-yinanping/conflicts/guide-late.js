window.ConflictAtlas.guides.push(
  {
    id: "late-qing",
    title: "外来压力与内部重组交织",
    overview: "列强从海口、沿江城市和边疆施加压力，清廷的通商制度和边界随条约改变。与此同步，长江流域的大规模内战让地方军队和督抚掌握更多资源。清末的改革与革命又改变了中央和地方的力量关系。",
    transition: "武昌起义后，清廷与革命方面从战场转入南北议和。谁接手中央、怎样整合各地军政成为下一段的主线。",
    stories: [
      {
        id: "treaty-ports-and-northeast", kind: 'main', scope: 'external',
        date: "1839—1860年",
        title: "从通商口岸到东北界河",
        summary: "清廷查禁鸦片后，英国发动战争，将战场推进长江下游，迫使清廷签约开放口岸、割让香港岛。英法在第二次战争中攻入北京，俄国也借机从另一条外交线上取得东北边地。沿海与陆上边疆由此经历了不同的变化。",
        geography: "长江口与下游城市连接江南财赋区，英军沿江推进扩大了施压范围。东北界河的变化则与俄方在黑龙江一带的推进和交涉相连。",
        events: ["first-opium-war", "zhoushan-opium-war", "second-opium-war"],
        people: ["lin-zexu", "qishan"],
        pairs: ["lin-qishan-opium"],
        detail: {
          stages: [
            {date: '1839—1841年', title: '虎门销烟后，英军把战事推到浙江沿海', text: '林则徐在广东收缴鸦片，于虎门销毁。英国派出远征军，1840年占领定海。1841年初英军一度交还定海，并进占香港岛，双方就交涉条件仍存分歧。清廷和伦敦均未批准当时交涉所得的《穿鼻草约》，英军同年再占定海。'},
            {date: '1842—1846年', title: '长江下游失去屏障，清廷以条约开放五口', text: '英军沿江攻取镇江，抵达南京附近，盐漕和江南财赋受到直接威胁。《南京条约》规定广州、厦门、福州、宁波、上海五口通商，香港岛割让给英国。定海仍由英军暂驻，后续交涉完成后于1846年交还。'},
            {date: '1858—1860年', title: '英法进京，黑龙江和乌苏里江一线另有交涉', text: '1858年俄方在瑷珲与清方签约，黑龙江左岸划归俄国，乌苏里江至海之间暂列共管，部分居民另有管辖条款。1860年英法联军进占北京，清廷同英法分别订立北京条约，又与俄方订立《中俄北京条约》，把乌苏里江以东划归俄国。战场的进退与条约界线有各自的地点和时点。'}
          ],
          sources: [['故宫博物院·《南京条约》签订', 'https://www.dpm.org.cn/court/event/157696.html'], ['《南京条约》第2、3、12条·五口、香港岛与撤军', 'https://zh.wikisource.org/zh-hans/南京条约'], ['英国外交部·1846年舟山撤退条约目录', 'https://treaties.fcdo.gov.uk/awweb/pdfopener?did=64138&md=1#page=3'], ['《中外旧约章汇编》第一册·瑷珲城和约、北京续增条约', 'https://zh.wikisource.org/zh/中外舊約章彙編/第一冊']],
          links: [['定海两次易手和撤军对照', '#event/zhoushan-opium-war/compare'], ['东北界河的疆域年图', '#event/second-opium-war/territory'], ['晚清港口与边地逐年对照', '#study/late-qing-ports']]
        }
      },
      {
        id: "taiping-yangtze", kind: 'main', scope: 'civil',
        date: "1851—1864年",
        title: "太平天国怎样改写清廷的用兵方式",
        summary: "与第二次鸦片战争交叠的这些年，清廷还要应付一场由广西扩至长江的内战。太平军攻入南京并定都天京，清廷越来越依靠湘军、淮军等地方军队。安庆失守使天京失去上游屏障，清军最终攻下天京。战争重创长江流域的人口和经济，也让地方督抚掌握更多军事和筹饷资源。",
        geography: "安庆位于天京上游。谁控制这段长江，谁就能影响沿江的兵员、物资和城市联络，江防也会跟着重组。",
        events: ["taiping-civil-war", "anqing-siege"],
        people: [],
        pairs: []
      },
      {
        id: "xinjiang-and-ili", kind: 'main', scope: 'mixed',
        date: "1864—1884年",
        title: "从新疆西征到伊犁交涉",
        summary: "新疆多地起事后，阿古柏自浩罕进入喀什噶尔，随后扩大控制。俄军另行占领伊犁。左宗棠督办西征，清军恢复天山南北多地的管辖。曾纪泽赴俄重订条约，伊犁大部随后交还，清廷又在新疆建省。战场上的恢复、外交上的交割和战后的行政安排各有自己的进程。",
        geography: "河西走廊连接清军的补给地与新疆，伊犁地处天山以北、靠近俄国势力范围，成为需要另行谈判的地区。",
        events: ["xinjiang-ili"],
        people: ["zuo-zongtang", "yaqub-beg"],
        pairs: ["zuo-zongtang-yaqub-beg"],
        detail: {
          stages: [
            {date: '1864—1871年', title: '新疆局势分裂，喀什噶尔和伊犁出现两条战线', text: '新疆多地起事后，阿古柏从浩罕来到喀什噶尔，逐渐取得南疆多地并向东扩展。1871年，俄军另行进入伊犁并驻占。伊犁和阿古柏控制的地区由不同力量统治，后来处理方式也不同。'},
            {date: '1876—1878年', title: '清军先取北路，再推进天山以南', text: '左宗棠依托陕甘和河西筹饷转运，刘锦棠等进取乌鲁木齐及周边，再攻吐鲁番、达坂城等地，进入南疆。阿古柏1877年去世后，其部下分争，清军继续取得喀什噶尔等地。伊犁此时仍由俄军占据。'},
            {date: '1879—1884年', title: '崇厚签约未获批准，伊犁另订交接安排', text: '崇厚在里瓦几亚议定的条款在清廷受到反对，未获批准。曾纪泽重启谈判，1881年改订条约，俄方保留伊犁西部部分地区，伊犁大部随后经交接归还。1884年清廷设新疆省。重新驻军、条约划界和建设省级官署是三个不同过程。'}
          ],
          sources: [['故宫博物院·左宗棠收复新疆始末', 'https://www.dpm.org.cn/explode/others/209979.html'], ['故宫博物院·晚清收复伊犁始末', 'https://www.dpm.org.cn/Uploads/File/2020/04/27/u5ea6a5a4b1b3c.pdf'], ['《清史纪事本末》卷五十七·清廷交涉纪事', 'https://zh.wikisource.org/zh-hans/清史紀事本末/卷五十七'], ['1881年《伊犁条约》·归还、留界及居民条款', 'https://zh.wikisource.org/zh-hans/伊犁條約']],
          links: [['伊犁、迪化及南疆据点对照', '#event/xinjiang-ili/compare'], ['左宗棠与阿古柏的对读', '#pair/zuo-zongtang-yaqub-beg']]
        }
      },
      {
        id: "mudan-ryukyu-and-paiwan", kind: 'closeup', scope: 'external', date: "1871年海难，1874年出兵",
        title: "从琉球船难到牡丹社受攻，三方怎样被卷入",
        summary: "琉球宫古岛民遇海难后在台湾南部遇害。三年后，日本以此为由出兵，首当其冲的是当地排湾族部落。",
        geography: "船难发生在恒春半岛东侧海岸附近，日军则从半岛西侧沿海登陆。高士佛社和牡丹社位于半岛内侧，各部落有各自的活动范围和决策。",
        events: ["mudan-expedition-1874"], people: [], pairs: [],
        detail: {
          stages: [
            { date: "1871年", title: "琉球船难，漂民在台湾南部遇害", text: "宫古岛船只遇风漂抵台湾南部，登陆者中有人遇害，也有人获救返回。后来交涉围绕遇害者身份和谁负有管辖责任展开。" },
            { date: "1874年", title: "明治政府出兵，两社居民被卷入", text: "日本派军登陆，主要攻向高士佛社和牡丹社。地方材料记录屋舍遭焚、部分人避入山林。各部落的遭遇与决定并不相同。" },
            { date: "1874年10月及其后", title: "清日签约，日军撤离", text: "清廷一面派沈葆桢筹防，一面与日本交涉。双方签约后日军撤走，清廷次年在当地推进设县。部落经历不能只从清日约文回推。" },
          ],
          sources: [
            ["国家文化记忆库｜日本政府公告及1874年对清约文","https://tcmb.culture.tw/zh-tw/detail?id=11000060211&indexCode=MOCCOLLECTIONS"],
            ["中央研究院台湾史研究所档案馆｜1874年日军进攻牡丹社","https://archives.ith.sinica.edu.tw/collections_con.php?no=84"],
            ["文化部文化资产局｜石门古战场与部落遭遇","https://nchdb.boch.gov.tw/assets/overview/historicSite/20230928000001"],
            ["国立故宫博物院档案研究｜沈葆桢筹防与清廷施政","https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=4470#page=9"],
          ],
          links: [["回到《华夏纪事》这一节点","../index.html#story/late-mudan-expedition"]]
        }
      },
      {
        id: "from-vietnam-to-korea", kind: 'main', scope: 'external',
        date: "1884—1895年",
        title: "朝鲜与越南局势改变清廷的周边关系",
        summary: "法国在越南扩张，引发清法交战。清军在镇南关获胜，清廷随后通过条约接受法国在越南的地位。十年后，朝鲜局势又把清日推入战争。黄海海战、旅顺失守和威海卫失守相继发生，北洋舰队在威海卫覆没。清廷割让台湾、澎湖，清末改革的压力进一步增大。",
        geography: "越南北部战事穿过广西边关，台湾北部则面临海上占领。甲午战事联系朝鲜、辽东和山东，海上运兵与港口存失都影响战局。",
        events: ["sino-french-war", "zhennanguan-sino-french", "sino-french-taiwan", "first-sino-japanese-war", "weihai-yellow-sea"],
        people: ["feng-zicai", "liu-yongfu", "deng-shichang", "li-hongzhang", "ito-hirobumi"],
        pairs: ["deng-li-ito-shimonoseki"],
        followups: ['keelung-penghu-french-withdrawal', 'first-sino-japanese-war-story']
      },
      {
        id: 'keelung-penghu-french-withdrawal', kind: 'closeup', scope: 'external',
        date: '1884—1885年',
        title: '基隆失守、淡水守住，法军后来怎样撤出澎湖',
        summary: '法国为迫使清廷在越南问题上让步，把战事推到台湾海峡。法军占住基隆港区要点，登陆滬尾（今淡水）时被孙开华所部击退，次年又占领澎湖妈宫。法军先解除海上封锁，随后从基隆和澎湖撤走，两地恢复清朝管辖。十年后，澎湖再次被占，这一次领土交割写入了《马关条约》。',
        geography: '基隆是台湾北部的港口，滬尾（今淡水）扼淡水河入海口，沿河可通台北。澎湖位于台湾海峡中，妈宫（今马公）可供舰队停泊和补给。',
        events: ['sino-french-taiwan'],
        people: ['li-hongzhang'],
        pairs: [],
        followups: ['taiwan-cession-and-resistance'],
        detail: {
          stages: [
            {date: '1884年10月—1885年3月', title: '基隆与妈宫有法军驻守，滬尾仍由清军防守', text: '1884年10月，法军占领基隆港区要点。督办台湾军务的刘铭传调兵增援滬尾，孙开华等击退法军登陆，守住通往台北的河口。法舰随后封锁台湾对外航运。1885年3月，远东舰队司令孤拔率军拿下澎湖妈宫等据点，取得舰队补给所需的港湾。'},
            {date: '1885年4—7月', title: '先解封，再从基隆和澎湖撤军', text: '4月停战后，法军解除对台湾的封锁，基隆与澎湖仍有法军驻守。6月，李鸿章与法国公使巴德诺等在天津签订《中法会订越南条约十款》，清廷接受法国在越南的条约安排。第九款要求法方签字后立即下令撤离基隆、停止海上搜查，并在一个月内撤尽在台澎的军队。法军6月下旬撤离基隆，到7月下旬才撤尽驻澎湖的军队，两地先后恢复清朝管辖。'},
            {date: '1895年4月', title: '马关议和把台澎列入割让范围', text: '十年后，清日议和时日军已占领澎湖。《马关条约》第二款约定将台湾及附属岛屿、澎湖列岛割让给日本。此后还有签署交接文据、本岛各地抵抗与日军接管等阶段。'}
          ],
          sources: [
            ['基隆战地与法国远征军档案｜国立台湾历史博物馆','https://taiwanoverseas.nmth.gov.tw/sino-french-war/'],
            ['滬尾古战场与孙开华所部防守｜国家文化记忆库','https://tcmb.culture.tw/zh-tw/detail?id=20130130000001&indexCode=BOCH_CountryCulture_12'],
            ['澎湖战事与4月解除海上封锁｜《海军学术双月刊》','https://www.mnd.gov.tw/File/22117#page=17'],
            ['1885年《中法会订越南条约十款》第九款原文','https://zh.wikisource.org/zh-hans/%E4%B8%AD%E6%B3%95%E5%92%8C%E7%BA%A6'],
            ['基隆与澎湖撤军纪年｜文化部典藏网·法国军人墓碑拓本','https://collections.culture.tw/Object?RNO=MTk1ODAwMTAwMjA%3D&SYSUID=107'],
            ['1895年《马关条约》签署本｜日本亚洲历史资料中心','https://www.jacar.go.jp/english/exhibition/jacarbl-fsjwar-e/main/18950417/index.html']
          ],
          links: [
            ['1884—1885年基隆、滬尾与澎湖控制对照','#event/sino-french-taiwan/compare'],
            ['1895年台澎交割与各地接管对照','#event/taiwan-yiwei-handover-1895/compare']
          ]
        }
      },
      {
        id: 'first-sino-japanese-war-story', date: '1894—1895年', kind: 'main', scope: 'external',
        title: '从平壤到威海卫，甲午战局怎样跨过黄海',
        summary: '清日两国因朝鲜局势出兵。清军撤离平壤后，日军越过鸭绿江，又从海上登陆辽东和山东。旅顺失守，北洋舰队最终困在威海卫。马关议和写下割让与赔款，辽东、台澎和威海卫随后经历了各自不同的安排。',
        geography: '朝鲜西岸、鸭绿江口、旅顺和威海卫围绕黄海北部。舰队要保护海运，也依赖港内维修、防御炮台和岸上守军。',
        events: ['first-sino-japanese-war', 'weihai-yellow-sea', 'taiwan-yiwei-handover-1895'],
        people: ['deng-shichang', 'li-hongzhang', 'ito-hirobumi'], pairs: ['deng-li-ito-shimonoseki'],
        followups: ['taiwan-cession-and-resistance'],
        detail: {
          stages: [
            { date: '1894年夏秋', title: '平壤失守，黄海战斗接着发生', text: '朝鲜东学农民起事后，清日都向朝鲜派兵。7月丰岛附近爆发海上战事。9月平壤失守，清军退向鸭绿江。黄海海战使北洋舰队损失多艘舰艇，邓世昌与致远舰官兵多有殉难。幸存舰艇随后退往港内整修。' },
            { date: '1894年秋—1895年2月', title: '旅顺先失，威海卫又失去岸上屏障', text: '日军攻越鸭绿江，并从海上登陆辽东，11月取得旅顺。次年日军登陆山东半岛，占取威海卫沿岸炮台，港内北洋舰队失去岸防支援。丁汝昌死后，基地和舰船陆续交出。' },
            { date: '1895年春及其后', title: '议和把三种地方安排写进了文书', text: '《马关条约》规定割让辽东、台湾及附属岛屿和澎湖，并以威海卫作为担保驻军地。俄、德、法三国干涉后，清日另约退还辽东。威海卫担保驻军结束与台澎交割又有各自的日期。' }
          ],
          sources: [
            ['日本亚洲历史资料中心｜平壤、黄海、鸭绿江与旅顺战事档案', 'https://www.jacar.go.jp/english/exhibition/jacarbl-fsjwar-e/about/p003.html'],
            ['日本亚洲历史资料中心｜威海卫战报与辽东归还条约签署本', 'https://www.jacar.go.jp/english/exhibition/jacarbl-fsjwar-e/about/p004.html'],
            ['日本亚洲历史资料中心｜《马关条约》签署本影像', 'https://www.jacar.go.jp/english/exhibition/jacarbl-fsjwar-e/main/18950417/index.html']
          ],
          links: [['旅顺与威海卫的控制变化', '#event/weihai-yellow-sea/compare'], ['台澎割让、辽东退还对照', '#event/first-sino-japanese-war/compare']]
        }
      },
      {
        id: 'taiwan-cession-and-resistance', kind: 'closeup', scope: 'external',
        date: '1895年3—11月',
        title: '台澎在海上办了交割，为什么几个月后日军才进入台南',
        summary: '甲午议和时，日军已经占领澎湖。《马关条约》约定割让台澎，李经方和桦山资纪随后在基隆外海签署交接文据。唐景崧等官绅组织台湾民主国，台北失守后，刘永福与地方武装继续抵抗。日军8月底取得彰化，10月进入台南府城。把文据和各地的进城记录对读，就能看出一份条约怎样通过不同阶段改变地方控制。',
        geography: '澎湖位于台湾海峡，日军可先从海上占领。台湾本岛从基隆、台北到台南，西部城镇与港口成为日军推进、地方抵抗和接管的节点。',
        events: ['taiwan-yiwei-handover-1895'],
        people: ['li-hongzhang', 'ito-hirobumi', 'liu-yongfu'],
        pairs: [],
        followups: ['taiwan-after-cession-local-government'],
        detail: {
          stages: [
            {date:'1895年3—4月', title:'日军先占澎湖，议和时再把割让写入条约', text:'3月下旬日军取得妈宫等据点。李鸿章、伊藤博文等随后签订《马关条约》，第二款约定割让台湾及附属岛屿与澎湖列岛，第五款要求派员办理交接。军队已占澎湖，条约涉及台湾本岛的范围更大。'},
            {date:'1895年5—6月', title:'外海签了文据，台北还要另行接管', text:'原巡抚唐景崧等组织台湾民主国，力图争取外援并抵抗日军。日军5月底登陆，李经方、桦山资纪6月2日在基隆外海签署交接文据。唐景崧随后离台，日军进入台北并设立总督府，战事继续向中南部发展。'},
            {date:'1895年8—11月', title:'彰化先失，台南士绅出城交涉', text:'地方义军和清军旧部在彰化八卦山迎战，日军取得彰化后继续南下。刘永福离台后，台南士绅与牧师巴克礼出城交涉，日军10月21日进入台南。11月18日的平定报告记的是日方判断，各地处境还需看地方记录。'}
          ],
          sources: [
            ['《马关条约》第二、五款原文｜北京大学','https://www.russiancenter.pku.edu.cn/yjcg/kywj/50110russiancenter257913.html'],
            ['1895年台澎授受文书草本｜国立台湾博物馆藏','https://collections.culture.tw/ntm_collectionsweb/Collection?GID=MQM4MSMCMD'],
            ['日军入台南与地方士绅交涉｜中研院台湾史研究所档案馆','https://archives.ith.sinica.edu.tw/collections_con.php?no=167'],
            ['民团与八卦山对峙图｜中研院台湾史研究所档案馆','https://archives.ith.sinica.edu.tw/collections_con.php?no=169'],
            ['进台与11月平定电报｜日本亚洲历史资料中心','https://www.jacar.go.jp/english/exhibition/jacarbl-fsjwar-e/about/p005.html'],
            ['澎湖地方沿革·1895年3月军事占领｜澎湖县政府','https://www.penghu.gov.tw/ch/home.jsp?id=10174']
          ],
          links: [
            ['《华夏兴衰更替》｜交割后怎样接手税关和地方机关','../transitions/index.html#handover-qing-to-japanese-rule-in-taiwan'],
            ['《华夏意难平》｜战后十四庄怎样重建新埔义民庙','../yinanping/index.html#record-civilian-late-yiwei-rebuild']
          ]
        }
      },
      {
        id: 'taiwan-after-cession-local-government', kind: 'followup', scope: 'polity',
        date: '1895年11月—1905年',
        title: '台南交接之后，地方治安和户口由谁来管',
        summary: '日军进入台南后，总督府接手地方行政，开始向原有的地方办事人员打听物价、治安和土地情况。云林绅商与殖民官员商议联庄自卫，后来总督府以条例将保甲纳入警察管理，并规定住户的连带责任。到1905年，总督府派人逐户调查人口，还须发布汉文告示回应征兵、加税的传言。官署接收以后，新的地方管辖通过报告、警察和户口登记逐步进入居民日常。',
        geography: '台南民政支部与安平办事处留下沿海旧府城和港区的行政记录，云林联庄则体现几个村落怎样共同处理治安。各地办事机构、保甲和户口调查须按各自的记录范围阅读。',
        events: ['taiwan-yiwei-handover-1895'],
        people: [],
        pairs: [],
        detail: {
          stages: [
            { date: '1895年11月及其后', title: '新官署找谁打听街市和田地', text: '台南民政支部开办后，请熟悉地方事务的总理、地保等人担任事务委员，按月报告治安、物价、卫生等情况。下属安平办事处也请本地人士协助查访土地与税收。接管城镇后的调查和政务仍需地方人员经手。' },
            { date: '1896—1898年', title: '从联庄自卫到警察管理下的保甲', text: '日军在斗六等地焚毁民宅后，内务部长古庄嘉门到当地处理善后，与林逢青等绅商商议联庄自卫。1898年，总督府公布《保甲条例》及施行规则，将住户编入保、甲，辅助警察处理治安。条例规定连带责任，同保或同甲住户可能因他人的行为受罚。' },
            { date: '1905年8—10月', title: '逐户调查前，总督府先发汉文告示', text: '面对调查是为征兵或新增赋税的传言，儿玉源太郎以汉文谕告解释总督府的调查目的，并宣布将派员逐户调查。10月展开的调查留下汇总表。谕告记录的是当局如何回应传言，表中的人数须结合当时的统计范围和分类来读。' }
          ],
          sources: [
            ['许佩贤《清代到日治时期高雄地区学田的历史变迁》第113页｜中研院书目', 'https://www.ith.sinica.edu.tw/publish-data_classification_look.php?ckAD=2&ckY=1&fC=139&fS=590&fY=49&id=23238&l=c&page=1&ps=20&sn=1'],
            ['洪秋芬《日据初期台湾的保甲制度》｜云林联庄与保甲制度', 'https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_846.pdf#page=10'],
            ['台湾文献馆藏｜1898年《保甲条例》及施行规则原件', 'https://tcmb.culture.tw/zh-tw/detail?id=00000249034&indexCode=CultureMemory_FC'],
            ['国立台湾历史博物馆藏｜1905年第一次临时户口调查汉文谕告', 'https://tcmb.culture.tw/zh-tw/detail?id=11000125659&indexCode=MOCCOLLECTIONS'],
            ['国家图书馆｜《临时台湾户口调查集计原表（全岛之部）》', 'https://tm.ncl.edu.tw/article?u=010_002_0000455489']
          ],
          links: [
            ['《中国疆域变迁》｜1894、1900、1946年台湾与澎湖管辖对照', '../geography/index.html#chapter/taiwan-penghu']
          ]
        }
      },
      {
        id: "reform-to-boxer-settlement", kind: 'main', scope: 'mixed',
        date: "1898—1901年",
        title: "从变法遇阻到京津战事，清廷怎样应对内外压力",
        summary: "甲午战败后，光绪帝下诏变法，慈禧重新训政，变法多项措施停办。其后，华北义和团运动扩大，清廷内部对如何处置拳民和应对列强意见不一。八国联军攻入北京，清廷出走西安。李鸿章等出面议和，赔款、驻兵等条件写入《辛丑条约》。清廷也在这场危机中开始筹办新政。",
        geography: "改革争论集中在京城，而战事沿大沽、天津到北京展开。战后驻兵条款也涉及这条通往海口的交通线。",
        events: ["boxer-intervention"],
        people: ["guangxu", "cixi", "li-hongzhang"],
        pairs: ["guangxu-cixi-reform"],
        detail: {
          stages: [
            { date: '1898年', title: '变法诏令开始推行，宫廷政变使多项措施停办', text: '光绪帝六月颁布《明定国是诏》，推动学堂、考试与官制改革。许多措施须靠原官僚系统执行，也触动了朝廷的权力分配。九月慈禧重新训政，光绪被幽禁，六名维新人士被处死，多项诏令先后撤回，京师大学堂得以保留。' },
            { date: '1899—1900年6月', title: '拳民向京津集中，大沽成为海上入口的争夺点', text: '山东、直隶的教案和拳民活动扩大，传教人员、教民和普通居民均卷入冲突。清廷官员对镇压或利用拳民意见分歧。1900年6月，列强舰队攻取大沽炮台，清廷随后下诏对外宣战，京津战事扩大。' },
            { date: '1900年夏秋', title: '天津、北京陆续失守，东南督抚另行交涉', text: '联军七月占天津、八月进入北京，慈禧与光绪离京，后来抵达西安。刘坤一、张之洞等要求外军勿进入长江流域和江浙内地，承诺保护辖区内各国人员与财产。各国领事的答复有条件，东南互保的执行还取决于各地军政机关。' },
            { date: '1901年及其后', title: '赔款与京津驻兵写入议定书，天津另行交还', text: '奕劻、李鸿章代表清廷签署《辛丑条约》。第六款规定赔款本金四亿五千万海关两，第七至九款涉及使馆区、大沽炮台拆除及北京至海口间可驻防的据点。天津城的实际交还是1902年另行交涉的结果。' }
          ],
          sources: [
            ['1898年《明定国是诏》原文', 'https://zh.wikisource.org/wiki/明定國是詔'],
            ['故宫博物院·戊戌变法及政变', 'https://www.dpm.org.cn/lemmas/241774.html'],
            ['美国外交档案｜刘坤一、张之洞关于长江流域事务的电文', 'https://history.state.gov/historicaldocuments/frus1900/d294'],
            ['美国外交档案｜驻沪领事关于互保承诺的答复', 'https://history.state.gov/historicaldocuments/frus1900/d251'],
            ['美国国会图书馆｜1901年议定书影印与条款', 'https://www.loc.gov/item/24027344/']
          ],
          links: [['对照京津占领、驻兵与长江交涉', '#event/boxer-intervention/compare']]
        }
      },
      {
        id: "amur-1900-expulsion-and-displacement", kind: 'closeup', scope: 'external', date: "1900年，另及1902年交收谈判",
        title: "黑龙江两岸的居民被逐以后去了哪里",
        summary: "1900年，俄方在海兰泡驱逐华人，造成大量平民遇害。江东六十四屯居民也遭驱逐，避难延续到了渡江之后。",
        geography: "海兰泡在黑龙江北岸。江东六十四屯是附近东岸的一带村屯，两地的管理处境不同。瑷珲在对岸一带，是县志记录接渡及后续迁移的视角。",
        events: ["amur-expulsion-and-flight-1900"], people: [], pairs: [],
        detail: {
          stages: [
            { date: "1900年", title: "驱逐、杀害与渡江", text: "海兰泡华人被强行驱逐，大量平民遇害。江东六十四屯居民也遭逐离。县志另记渡船不敷时调商船接送，涉及两地的记载须分别看。" },
            { date: "战事扩展后", title: "部分难户再逃，靠零活糊口", text: "《瑷珲县志》回述，瑷珲一带有难户往省城，有人到铁路做工，有人靠缝纫维生。一些人随后被招回瑷珲一带租屋或安插。" },
            { date: "1902年", title: "约定分期撤军交收", text: "中俄签订交收东三省条约，约定分期撤军。条约可以查交收承诺，屯民有没有回原居地、田宅怎样处置还需找各屯记录。" },
          ],
          sources: [
            ["《瑷珲县志》卷八、九辑录｜迁难、谋生与调船接渡","https://www.krzzjn.com/uploadfile/2020/0914/20200914093815946.pdf#page=114"],
            ["索罗金娜｜据俄方调查档案研究海兰泡驱逐","https://www.sensushistoriae.epigram.eu/english/index.php/sensus/article/view/17"],
            ["《交收东三省条约》｜1902年同期外交译件","https://history.state.gov/historicaldocuments/frus1902/d231"],
          ],
          links: [["回到《华夏纪事》这一节点","../index.html#story/late-amur-1900-expulsion"]]
        }
      },
      {
        id: 'jiangzi-and-lhasa-tibet', date: '1903—1908年', kind: 'main', scope: 'external',
        title: '江孜宗山失守后，英军怎样从拉萨和春丕谷撤出',
        summary: '英印远征军由锡金方向进入西藏，西藏军民在江孜宗山等地抵抗。英军进入拉萨，迫使西藏地方官员签约。清廷随后与英国重订条约，拉萨撤军与春丕谷结束暂占分成了两个阶段。',
        geography: '春丕谷（今亚东一带）位于越过山口后的通道上。江孜宗山控制河谷内的城镇和道路，继续北行可抵拉萨。江孜既是战场，也被写入战后通商条款。',
        events: ['british-tibet-expedition-1904'], people: [], pairs: [],
        detail: {
          stages: [
            { date: '1903—1904年春夏', title: '从边地交涉转为远征，江孜挡在拉萨之前', text: '英印当局以通商、边务交涉为名派兵越境。1904年，远征军沿亚东方向进入江孜，西藏军民利用宗山等据点组织防御。英军增援后占领宗山，随后向拉萨推进。' },
            { date: '1904年8—9月', title: '拉萨签约，驻留春丕谷作为担保', text: '英军进入拉萨前，十三世达赖喇嘛已经离开。9月，荣赫鹏与西藏地方官员签约，驻藏大臣有泰未在条约上签字。条约重申亚东通商并增开江孜、噶大克，规定赔款，以英方继续占据春丕谷作担保。远征军其后撤离拉萨。' },
            { date: '1906—1908年', title: '中英另订条约，春丕谷结束暂占', text: '1906年清廷与英国续订条约，约定英国不兼并藏境、不干涉西藏行政，并保留若干通商安排。英方在处理赔款和通商条件后，于1908年撤出春丕谷。撤兵之后，条约规定的通商安排仍然存在。' }
          ],
          sources: [
            ['西藏自治区外事办公室｜江孜抵抗与英军增援', 'https://wsb.xizang.gov.cn/xzjx/xgzl/201711/t20171122_100912.html'],
            ['1904年《拉萨条约》与英方批准声明原文', 'https://en.wikisource.org/wiki/Convention_Between_Great_Britain_and_Thibet'],
            ['英国外交部条约档案｜1906年中英续订条约及所附1904年文本', 'https://treaties.fcdo.gov.uk/data/Library2/pdf/1906-TS0009.pdf'],
            ['英国图书馆印度事务部档案｜远征撤离、通商和春丕谷撤军卷目', 'https://searcharchives.bl.uk/catalog/040-001117140'],
            ['英方亲历者荣赫鹏回述｜1907年交涉与春丕谷撤离', 'https://www.gutenberg.org/files/48996/48996-h/48996-h.htm']
          ],
          links: [['江孜、拉萨与春丕谷驻军对照', '#event/british-tibet-expedition-1904/compare']]
        }
      },
      {
        id: "russo-japanese-war-and-railway", kind: 'main', scope: 'external',
        date: "1904—1905年及战后撤军",
        title: "俄军退出旅顺以后，港口和铁路交到了谁手里",
        summary: "日俄为争夺朝鲜和中国东北的利益而交战。清廷宣布局外中立，辽东仍成为主要战场。日军攻取旅顺，又在奉天会战后占据当地。议和时，日俄约定分期撤出东北多数战区，俄国的旅顺、大连租借权和长春至旅顺铁路权益则转给日本。清政府另与日本签约认可转让。奉天的暂时军占与旅大租借权的转移，留下了不同的战后结果。",
        geography: "旅顺扼守辽东半岛南端，大连港可接铁路北行，经奉天通往长春。谁经营这条铁路、谁管治租借港区、谁从战区撤军，要分别看条款和实际控制。",
        events: ["russo-japanese-war-manchuria"],
        people: ["yuan-shikai"],
        pairs: [],
        detail: {
          stages: [
            { date: "1904年", title: "清廷宣布中立，战火仍到了辽东", text: "开战时，俄军已把租借的旅顺作为舰队驻地，并可由铁路联系东北腹地。日本从海上进攻。清廷决定不作为交战国参加，港口、城镇和铁路附近却仍成为两军争夺之地。" },
            { date: "1905年初", title: "旅顺守军投降，俄军又从奉天退走", text: "日军经长期围攻取得旅顺，参与围攻的部队随后也被调到奉天作战。俄军失去两处据点，日本却仍要承担长期战争的开支。两国随后接受美国调停，转入议和。" },
            { date: "1905年底及其后", title: "前线撤军，港区与铁路另作安排", text: "朴次茅斯和约要求日俄在十八个月内撤出辽东租借地以外的东北军队。袁世凯是随后中日订约的清方代表之一。奉天在撤军范围内。旅大由日本接续租借管治，铁路权益也有指定路段。" }
          ],
          sources: [
            ["日本亚洲历史资料中心｜旅顺围攻部队与奉天会战", "https://www.jacar.go.jp/english/exhibition/glossary_en/term4/0010-0060-0130.html"],
            ["美国外交档案｜《朴次茅斯和约》第三、五、六条及撤军附款", "https://history.state.gov/historicaldocuments/frus1905/d915"],
            ["《会议东三省事宜正约》原文", "https://zh.wikisource.org/zh-hant/會議東三省事宜正約"]
          ]
        }
      }

    ]
  },
  {
    id: "early-republic",
    title: "清帝退位以后，谁能整合各地军队",
    overview: "武昌起义和南北议和改变了中央政权，各省仍拥有自己的军队和财源。护国战争、北洋军阀之间的战事与国民革命军北伐相继改变中枢格局。济南战事和东北易帜显示了外部压力与国内整合如何同时发生。",
    transition: "东北易帜后，东北军仍须同时处理边防和关内政治。中东路的交战与随后的中原大战把这两种压力连在一起。",
    stories: [
      {
        id: "republic-and-northern-expedition", kind: 'main', scope: 'civil',
        date: "1911—1928年",
        title: "共和建立后，谁能整合各地军队",
        summary: "武昌起义带动多省脱离清廷，南北议和促成清帝退位。孙中山和袁世凯曾在共和交接上合作，随后因政权安排和权力争夺走向对抗。各地军政力量仍有自己的部队和财源，北洋各系反复交战。广州出发的北伐改变了中央政权格局，东北易帜扩大了南京政府得到的承认。",
        geography: "武昌、南京、广州和北京先后成为政治支点。跨地区整合既靠铁路与水路贯通，也靠各省军事集团作出选择。",
        events: ["xinhai-revolution", "second-revolution-1913", "beiyang-clique-wars", "northern-expedition", "first-kuomintang-communist-war", "national-protection-war"],
        people: ["sun-yat-sen", "yuan-shikai"],
        pairs: ["sun-yuan-republic"],
        detail: {
          stages: [
            {date: '1911—1912年', title: '武昌起义改变各省选择，南北通过谈判过渡', text: '湖北新军在武昌起义，多个省区宣布脱离清廷。革命方面在南京成立临时政府，清廷则重新起用掌握北洋军的袁世凯。南北议和后清帝退位，孙中山辞去临时大总统，袁世凯在北京就职。中央更替依赖军权与谈判同步推进。'},
            {date: '1913—1916年', title: '二次革命失败，云南护国起兵又迫使袁撤帝制', text: '宋教仁遇刺及国会、军政权力争端加剧，部分南方力量起兵讨袁，被北洋军击败。袁世凯后来试图恢复帝制，蔡锷、唐继尧、李烈钧等发动护国战争。多地反对和军事压力迫使袁取消帝制，他同年去世。'},
            {date: '1916—1924年', title: '北洋内部重新分合，北京多次换主', text: '袁死后，皖、直、奉等集团各有军队、财政和地方据点。直皖战争和两次直奉战争使北京政权多次重组，1924年又发生北京政变。铁路沿线的部队调运与各省督军的结盟变化，往往先于中央的任命。'},
            {date: '1926—1928年', title: '广州北伐北上，东北以易帜承认南京', text: '国民革命军从广州出师，沿粤汉铁路与长江推进。1927年国共合作破裂，宁汉对立一度影响北伐。1928年北伐军进入北京，张学良年底宣布东北易帜。南京得到更广泛的承认，地方军队仍保有不同程度的独立调度权。'}
          ],
          sources: [['1912年《退位诏书》原文', 'https://zh.wikisource.org/zh-hant/退位詔書'], ['国家档案局·云南护国首义档案', 'https://www.saac.gov.cn/mowcn/cn/c100508/202103/0a3cd08e1c1d402ebd5d56fa274eeae3.shtml'], ['美国外交档案·1924年北京政变电报', 'https://history.state.gov/historicaldocuments/frus1924v01/d348'], ['美国外交档案·1928年北京政局与北伐', 'https://history.state.gov/historicaldocuments/frus1928v02/d100']],
          links: [['护国战争各地响应', '#event/national-protection-war/compare'], ['北伐与东北易帜档案', '#event/northern-expedition'], ['北伐途经济南的局部故事', '#story/jinan-northern-expedition-and-withdrawal']]
        }
      },
      {
        id: "jinan-northern-expedition-and-withdrawal", kind: 'closeup', scope: 'external', date: "1928—1929年",
        title: "北伐经过济南，日军为何进驻又怎样撤出",
        summary: "从日方以护侨为由出兵，到交涉人员遇害、居民逃难，再到逐段撤军。同期救济记录与中日换文可分别核对。",
        geography: "济南旧城西侧是近代商埠和铁路车站。胶济铁路连接青岛，既是日军调动的通道，也是撤军时要交接的交通线。",
        events: ["jinan-incident-and-withdrawal"], people: [], pairs: [],
        detail: {
          stages: [
            { date: "1928年4月至5月初", title: "北伐进抵济南，日本以护侨为由派兵", text: "国民革命军向山东推进，日本政府发布出兵声明，经青岛向济南和胶济沿线调兵。济南商埠已有日本侨民、商店和机构。" },
            { date: "1928年5月3日", title: "商埠交火，蔡公时等人遇害", text: "双方交火的最初经过在中日叙述中有分歧。日军杀害蔡公时及多名交涉署人员，民国政府随后留下调查和抚恤档案。" },
            { date: "1928年5月", title: "日军占城，收容所接纳商埠居民", text: "北伐主力绕行，日军炮击后于11日占领济南。济南慈善团体报告记商埠出入受限、买粮困难，救济人员引居民到收容处并设法接济食物和饮水。" },
            { date: "1929年3月28日", title: "中日签署撤兵与调查换文", text: "王正廷和芳泽谦吉签署文件，约定日军两个月内撤离山东。双方还约定组成共同委员会调查损害，确定损失需要另走程序。" },
            { date: "1929年4—5月", title: "分段接防，家属和商户另行核损", text: "中方陆续接收济南和胶济沿线。被难家属组织复查死伤与财产损失，调查表也逐项记载商号损失。个别住户和小商贩能否复业仍难确认。" },
          ],
          sources: [
            ["外交档案｜美国驻日使馆转录日本出兵山东声明","https://history.state.gov/historicaldocuments/frus1928v02/d88"],
            ["同期外交报告｜美国驻华公使汇报冲突及中日说法","https://history.state.gov/historicaldocuments/frus1928v02/d98"],
            ["中方外交档案目录｜《济案换文》及蔡公时抚恤案","https://aa.archives.gov.tw/ELK/SearchDetailed?SystemID=MDAwMDE3MTc5Mg%3D%3D"],
            ["同期救济报告影印｜《济南惨案》所收收容与粮水接济记录","https://upload.wikimedia.org/wikipedia/commons/d/da/NLC416-08jh012431-22291_%E6%BF%9F%E5%8D%97%E6%85%98%E6%A1%88.pdf#page=86"],
            ["同期调查表影印｜《济南惨案》商号损失调查","https://upload.wikimedia.org/wikipedia/commons/d/da/NLC416-08jh012431-22291_%E6%BF%9F%E5%8D%97%E6%85%98%E6%A1%88.pdf#page=164"],
            ["中日换文原件录文｜1929年3月28日《济南事件解决文件》","https://worldjpn.net/documents/texts/pw/19290328.D1J.html"],
            ["同期外交报告｜1929年撤兵与山东接防交涉","https://history.state.gov/historicaldocuments/frus1929v02/d66"],
            ["地方志｜《济南市情资料库》：1929年接防、撤军与民间调查","https://shandong-chorography.org/database/b1/section/1/article/81/"],
          ],
          links: [["回到《华夏纪事》这一节点", "../index.html#story/republic-jinan-incident-1928"]]
        }
      }
    ]
  },
  {
    id: "resistance-and-civil",
    title: "从抗战前夕到全面抗战，再到战后重组",
    overview: "日本先占领东北，后来把战线推到华北、长江流域和沿海。中国的抵抗分布在正面战场、敌后根据地和连接外部援助的西南通道。日本投降后，各地陆续受降、接收和撤军，国共谈判也与武装竞争并行，随后转入全面内战。",
    transition: "内战形成海峡两岸分治。随后，朝鲜战争和冷战同盟把半岛、近岸岛屿与邻国边界相连，使东亚多处对峙的后续发展互相牵动。",
    stories: [
      {
        id: 'northeast-railway-prelude', date: '1929—1930年', kind: 'main', scope: 'mixed',
        title: '北伐后，东北军为何先守边界又入关',
        summary: '东北当局接手中东铁路管理机构，引发中苏交战。苏军在边境占得优势，东北方面接受恢复共管。次年中原大战，张学良决定入关支持南京。铁路经营、东北边防与关内的军政整合由此交到同一批决策者手里。',
        geography: '中东铁路经满洲里、哈尔滨到绥芬河，两端接近苏联边境。山海关连接东北与华北，入关后的军政布置牵动了北平。',
        events: ['chinese-eastern-railway-1929', 'central-plains-war-1930'],
        people: ['chiang-kai-shek', 'li-zongren'], pairs: [],
        followups: ['from-manchuria-to-beiping'],
        detail: {
          stages: [
            { date: '1929年7月', title: '争执先出在哈尔滨的铁路管理', text: '中东铁路依据1924年协议由中苏共同管理。东北当局接收铁路管理机关并撤换部分苏方人员后，苏联宣布断交。经营权争端很快牵动了边防。' },
            { date: '1929年秋冬', title: '边境失利，伯力议定书恢复共管', text: '苏军在黑龙江、松花江方向和中东路西段取得优势。12月，东北当局代表在伯力达成议定书，安排撤军、放归在押人员，并恢复铁路的原有管理安排。' },
            { date: '1930年', title: '中原交战又把东北军拉进关内', text: '军队编遣和权力分配引发中原大战。张学良支持南京，派东北军入关后力量对比发生变化，反蒋联盟瓦解。此后的东北防务仍受兵力调配和对日关系牵动。' }
          ],
          sources: [
            ['美国外交档案｜1929年中东路交涉和边境战况同期电报', 'https://history.state.gov/historicaldocuments/frus1929v02/papers'],
            ['美国外交档案｜《伯力议定书》同期英译', 'https://history.state.gov/historicaldocuments/frus1929v02/d397'],
            ['美国外交档案｜1930年9月中国政局和东北军入关', 'https://history.state.gov/historicaldocuments/frus1930v02/d25']
          ],
          links: [['中东路铁路管理与边境交涉地点', '#event/chinese-eastern-railway-1929'], ['中原大战交通要地', '#event/central-plains-war-1930']]
        }
      },
      {
        id: "from-manchuria-to-beiping", kind: 'main', scope: 'external',
        date: "1931—1937年",
        title: "从东北沦陷到平津失守",
        summary: "九一八事变后，日本扩张占领，扶植伪满洲国。中国军民继续抵抗，战火延伸到热河、长城与华北。塘沽停战重新安排了长城内外的驻军与治安。卢沟桥事变后，争夺很快扩大至平津和其他战区，全面抗战由此展开。",
        geography: "东北铁路把资源产地和军事据点连在一起。长城关口与平津枢纽把东北、华北平原和沿海港口接在同一战区。",
        events: ["manchuria-invasion", "great-wall-tanggu-1933", "lugou-beiping-tianjin-1937", "shanghai-truce-1932"],
        people: ["zhao-yiman", "yang-jingyu"],
        pairs: [],
        followups: ['resistance-multiple-fronts']
      },
      {
        id: 'resistance-multiple-fronts', date: '1937年8—12月', kind: 'main', scope: 'external',
        title: '从淞沪到南京，守军与平民怎样面对城市失守',
        summary: '中日战事在上海扩大，日军获得海空支援和增援，中国军队在11月撤出上海。随后南京失守，侵华日军实施大规模暴行。南京安全区内的中外人员组织避难与救济，留下能够追查各地遭遇的档案。',
        geography: '上海守军面对沿江和沿海登陆，南京下关则是渡江撤离的要地。南京国际安全区设在城西北一带，金陵女子文理学院接纳了许多妇女和儿童。',
        events: ['battle-of-shanghai-1937', 'nanjing-defense-1937', 'sino-japanese-war-1937'],
        people: ['chiang-kai-shek'], pairs: [],
        followups: ['taierzhuang-to-wuhan', 'burma-road-and-home-front'],
        detail: {
          stages: [
            { date: '1937年8—11月', title: '上海连续三个月是正面战场', text: '中国军队投入上海市区和郊外防守。日军获得海上增援，陆续在长江口附近和杭州湾登陆。战线被从两面拉长，中国守军最终撤离上海；照片和市政记录也保留了居民区遭轰炸及难民迁移的经过。' },
            { date: '1937年11—12月', title: '日军推进到南京，军队与居民都要找出路', text: '国民政府宣布迁都重庆，若干机关和军事指挥力量先转经武汉。南京守军在城郊和城墙一线挡住日军一时，随后奉命撤退。渡江受阻与城防崩溃同时发生，日军于12月13日占领南京。' },
            { date: '1937年12月以后', title: '安全区设收容所，也记录日军暴行', text: '南京安全区国际委员会组织难民收容与交涉。金陵女子文理学院的程瑞芳与同事接待难民。她的日记记下日军暴行侵入收容场所、避难者面临的风险，以及救助人员如何处理具体求援。' }
          ],
          sources: [
            ['中国第二历史档案馆｜淞沪会战战报、电文、照片', 'https://www.saac.gov.cn/zt/2014-08/25/content_63840.htm'],
            ['国家档案局｜南京大屠杀同期档案与司法调查', 'https://www.saac.gov.cn/daj/njdts/zt_njdtx.shtml'],
            ['中国第二历史档案馆｜《程瑞芳日记》原件影像', 'https://www.saac.gov.cn/daj/njdtxdsj3/zt_njdtx_lmtt.shtml']
          ],
          links: [['淞沪会战地点', '#event/battle-of-shanghai-1937'], ['南京失守及战后受降对照', '#event/nanjing-defense-1937/compare']]
        }
      },
      {
        id: 'taierzhuang-to-wuhan', date: '1938年春秋', kind: 'main', scope: 'external',
        title: '台儿庄打退日军后，战事怎样推到武汉',
        summary: '第五战区在台儿庄取得胜利，日军增兵后仍占领徐州。战场又转向长江中游，武汉的守军在多条线路抵抗并为西迁争取时间。三镇失守后，中国的军政与工业活动在内地继续。',
        geography: '徐州处于津浦、陇海铁路交会处，台儿庄可观察徐州以北的战线。武汉是长江中游的水陆枢纽，日军沿江和大别山方向推进。',
        events: ['taierzhuang-xuzhou-1938', 'battle-of-wuhan-1938', 'guangzhou-occupation-1938'],
        people: ['li-zongren', 'zhang-zizhong', 'chiang-kai-shek', 'dai-anlan'], pairs: ['li-zongren-dai-anlan-fronts'],
        followups: ['north-china-enemy-lines'],
        detail: {
          stages: [
            { date: '1938年3—4月', title: '鲁南数路协同，台儿庄扛住正面压力', text: '日军进攻滕县、临沂和台儿庄。第五战区司令长官李宗仁统筹多路部队，孙连仲所部在台儿庄持续抵抗，张自忠所部参与临沂作战。日军在台儿庄一线退却。' },
            { date: '1938年5月', title: '徐州又遭逼近，守军撤出枢纽', text: '日军增兵并从多个方向进逼徐州。中国军队撤离以保全主力，日军于5月占城。台儿庄的退敌与徐州的失守记录了同一会战在两个阶段的不同结果。' },
            { date: '1938年6—10月', title: '武汉外围多路作战，城内同时西迁', text: '日军沿江和大别山方向进攻，中方在万家岭等地取得局部战果。武汉三镇在10月下旬先后失守。战前与作战期间，人员、机关和工厂设备已陆续向西南等地转移，抗战由此获得继续动员的条件。' }
          ],
          sources: [
            ['中国第二历史档案馆｜台儿庄电报与战斗详报', 'https://www.saac.gov.cn/zt/2014-09/03/content_65286_2.htm'],
            ['中国第二历史档案馆｜武汉会战电报与军令', 'https://www.saac.gov.cn/zt/2014-09/03/content_65304_2.htm'],
            ['国史馆｜《革命文献》徐州会战材料', 'https://tcmb.culture.tw/zh-tw/detail?id=002-020300-00010-028&indexCode=drnh']
          ],
          links: [['台儿庄、滕县与徐州战地位置', '#event/taierzhuang-xuzhou-1938'], ['武汉与下游战地位置', '#event/battle-of-wuhan-1938']]
        }
      },
      {
        id: 'burma-road-and-home-front', date: '1938—1945年', kind: 'closeup', scope: 'external',
        title: '滇缅公路开通后，谁在维持后方运输和教学',
        summary: '沿海受阻后，海外物资经缅甸和滇缅公路转运昆明，南侨机工与筑路、养路人员一起维持运输。同一时期，部分工厂的机器经宜昌转运重庆，长沙临时大学迁到昆明继续办学。公路、铁路和川江航运分别承载战时进口、设备内迁和人员迁移。',
        geography: '海外物资可由仰光经铁路到腊戍，再经畹町、大理抵昆明。联大部分师生另走海防、滇越铁路或湘黔陆路。部分内迁工厂走宜昌、万县、重庆的川江水路。',
        events: ['burma-expedition-1942', 'yunnan-burma-counteroffensive-1944'], people: [], pairs: [],
        followups: ['burma-and-ichigo-fronts'],
        detail: {
          stages: [
            {date: '1938年', title: '西南改接海外物资，学校向昆明迁移', text: '滇缅公路抢修通车，货运由缅甸铁路转接中国西南公路。北大、清华、南开组建的长沙临时大学也向昆明搬迁，有师生经滇越铁路入滇，有人经湘西、贵州步行。校舍与实验设备要重新安排，学校先依靠借用场所恢复教学。'},
            {date: '1938年秋', title: '宜昌码头积压机器设备，船队分段转运', text: '武汉失守前后，去往四川的人员和工业设备大量滞留宜昌。卢作孚调集民生公司等船队，按货物轻重分段抢运，部分重型设备直接送到重庆。枯水期与航段通行条件决定了什么先运、哪些器材到了中途还要另换船。'},
            {date: '1939—1942年', title: '驾驶、修车与养路成为持续需要的工作', text: '南侨总会响应招募，熟悉汽车驾驶、维修的华侨分批到西南。档案里保留报名册、训练管理公文、装运登记和伤亡抚恤记录。车辆零件、道路损坏、人员伤病与交接运输都可能造成延误。'},
            {date: '1942—1945年', title: '旧公路中断后，运输依靠新通道逐步恢复', text: '日军占领缅甸多处交通节点，旧滇缅陆路中断。对华运输仍有空运等渠道，运能和货源受到条件限制。滇西缅北反攻打开陆上连接后，1945年车队通过雷多公路与原滇缅公路相接路段入华。'}
          ],
          sources: [['国家档案局·云南省档案馆南侨机工档案名录和申报文书', 'https://www.saac.gov.cn/mowcn/cn/c100513/202104/77d37779d7534cdd8e7f2ff73bf05ed9/files/882996d668c84e30a8c56bf79e1849ee.pdf#page=3'], ['国家档案局·滇缅公路运输管理档案入藏', 'https://www.saac.gov.cn/daj/c100259/202510/842fee5bf8ee46909b945dcfcdae9e8f.shtml'], ['重庆市档案馆·民生公司与宜昌工业设备转运', 'https://jda.cq.gov.cn/web/article/web/content_1463121864266047488.html'], ['南开大学档案馆·抗战时期的南开记忆', 'https://archives.nankai.edu.cn/info/1060/1863.htm'], ['云南师范大学西南联大博物馆·长沙临大西迁路线', 'https://bwg.ynnu.edu.cn/info/1029/1164.htm'], ['中国第二历史档案馆·滇西缅北之战经过要图', 'https://www.saac.gov.cn/zt/2014-09/15/content_67040.htm']],
          links: [['缅甸战况与交通节点', '#event/burma-expedition-1942/compare'], ['滇西与缅北反攻的控制对照', '#event/yunnan-burma-counteroffensive-1944/compare']]
        }
      },
      {
        id: 'north-china-enemy-lines', date: '1940—1945年', kind: 'main', scope: 'external',
        title: '铁路在日军手里，华北根据地怎样坚持下来',
        summary: '日军占有华北许多城市和铁路据点，八路军在交通线之间经营根据地。1940年百团大战短时打击铁路与据点，随后日军的反攻和“扫荡”把压力推向乡村。根据地能否维持，也取决于居民能否安全转移、供应能否继续。',
        geography: '正太铁路从石家庄通向太原。娘子关、井陉等铁路或矿业据点同附近山区和乡村贴得很近，战时控制常在很小的范围内变化。',
        events: ['hundred-regiments-1940', 'xinkou-taiyuan-1937'],
        people: ['peng-dehuai'], pairs: [],
        followups: ['burma-and-ichigo-fronts'],
        detail: {
          stages: [
            { date: '1940年战役展开前', title: '铁路线、县城和村庄分别由不同力量掌握', text: '日军依靠交通线和占领据点调兵。八路军与地方抗日力量在据点之外组织政权、群众工作和补给，阜平与涞源县城在不同年份的记录呈现出不同处境。' },
            { date: '1940年8—12月', title: '百团大战使一部分铁路短时中断', text: '八路军总部和多个军区组织对正太铁路等交通线的战事，部分车站或煤矿受到袭击，运输一度中断。战后石家庄等大据点仍由日军控制，部分小据点很快再次易手。' },
            { date: '1941—1945年', title: '反“扫荡”进入县乡，守住人和供给成为难题', text: '日军扩大据点封锁并进入根据地。1942年的档案记录晋察冀、太行等地的反“扫荡”部署；同年冀中档案也记录了基层组织在封锁下转移、分散活动的安排。读这些文电时可与县志记录对照，查各村实际经历。' }
          ],
          sources: [
            ['国家档案局｜百团大战军令、战报及战后总结目录', 'https://www.saac.gov.cn/mowcn/cn/6sbs/202512/60232b63bd124606ad3933b079ef7aa2.shtml'],
            ['中央档案馆｜1942年5月18日关于晋察冀反“扫荡”的电报', 'https://www.saac.gov.cn/zt/2015-05/18/content_96925_3.htm'],
            ['国家档案局｜冀中区委和冀中军区1942年工作指示', 'https://www.saac.gov.cn/daj/yaow/202508/c7c04529318f4bc896ad6ba1da6e6251.shtml']
          ],
          links: [['正太路与石家庄控制对照', '#event/hundred-regiments-1940/compare'], ['阜平等地的分年记录', '#study/resistance-handover']]
        }
      },
      {
        id: 'burma-and-ichigo-fronts', date: '1943—1945年', kind: 'main', scope: 'external',
        title: '缅北陆路重新打开时，华中铁路为什么接连失守',
        summary: '中国驻印军、滇西远征军与盟军从两个方向反攻。密支那、松山、腾冲等据点的易手使西南国际陆路得以恢复。同期日军在豫湘桂发动攻势，洛阳、衡阳、桂林和柳州相继失守。两条战线同时发展，改变了不同方向的运输与空军部署。',
        geography: '怒江、高黎贡山与缅北山地分隔两支反攻部队。豫湘桂战区则沿铁路和机场铺开，衡阳连接粤汉和湘桂铁路。',
        events: ['burma-expedition-1942', 'yunnan-burma-counteroffensive-1944', 'ichigo-henan-guangxi-1944', 'changsha-hengyang-campaigns'],
        people: ['dai-anlan', 'chiang-kai-shek', 'li-zongren'], pairs: ['chongqing-nanjing-wartime', 'li-zongren-dai-anlan-fronts'],
        followups: ['ichigo-inland-offensive', 'surrender-and-handover'],
        detail: {
          stages: [
            { date: '1943年秋及其前情', title: '旧滇缅通路被切断，反攻从缅北启动', text: '1942年日军推进切断滇缅公路，原来参与沿线运输的南侨机工和大量物资转运人员面临新的处境。中国驻印军于1943年秋进入缅北，在盟军支援下推进，意在夺取交通据点并为恢复陆路创造条件。' },
            { date: '1944年', title: '滇西缅北的推进与豫湘桂的失守并行', text: '中国远征军越过怒江，进攻松山、腾冲。缅北中美部队夺取密支那机场，经过持续战斗再取得城区。同年日军集中兵力打通华中到华南的陆上通路，并夺取桂柳等地的机场。衡阳守军坚持数周后失守。' },
            { date: '1945年初至夏', title: '西南恢复公路运输，桂柳又先后接回', text: '缅北和滇西的推进接通了雷多公路与原滇缅公路，车队能够重新从陆路入华。广西反攻中，日军先从柳州撤出，桂林也在日本投降前恢复中国方面管辖。' }
          ],
          sources: [
            ['中国第二历史档案馆｜缅北滇西反攻的战报、松山文电', 'https://www.saac.gov.cn/zt/2014-09/15/content_67042.htm'],
            ['中国第二历史档案馆｜第十军衡阳战斗要报', 'https://www.saac.gov.cn/zt/2014-09/15/content_67064_16.htm'],
            ['云南省档案馆｜南侨机工档案文献目录与范围', 'https://www.saac.gov.cn/mowcn/cn/c100513/202104/77d37779d7534cdd8e7f2ff73bf05ed9/files/882996d668c84e30a8c56bf79e1849ee.pdf#page=3'],
            ['桂林市档案馆｜桂林沦陷和接收档案', 'https://www.saac.gov.cn/daj/c100242/201407/06f9191da8a54368a59550a5c7fa39b2.shtml']
          ],
          links: [['密支那、腾冲、龙陵与腊戍对照', '#event/yunnan-burma-counteroffensive-1944/compare'], ['洛阳、衡阳、桂林与柳州对照', '#event/ichigo-henan-guangxi-1944/compare']]
        }
      },
      {
        id: "ichigo-inland-offensive", kind: 'closeup', scope: 'external',
        date: "1944年，桂柳于1945年夏恢复管辖",
        title: "从洛阳到桂柳，日军为什么一路盯着铁路与机场",
        summary: "滇西缅北反攻展开的同一年，日军发动豫湘桂攻势，试图打通华北至华南的陆路并削弱中美空军的前沿机场。洛阳、长沙、衡阳相继失守。方先觉率第十军在衡阳抵抗数周，援军未能解围，日军此后继续南下占领桂林、柳州。到1945年夏，中国军队反攻，柳州、桂林在日本投降前先后恢复管辖。",
        geography: "衡阳是粤汉、湘桂铁路的交会点。铁路干线和机场所在城市能够接连失守，周围的乡村、山地和敌后活动范围仍须分处观察。",
        events: ["ichigo-henan-guangxi-1944", "changsha-hengyang-campaigns", "yunnan-burma-counteroffensive-1944"],
        people: [],
        pairs: []
      },
      {
        id: "surrender-and-handover", kind: 'main', scope: 'external',
        date: "1945—1946年",
        title: "战争结束后，谁来接收城市和铁路",
        summary: "日本宣布接受投降条件后，日方代表先到芷江交出兵力配置图，何应钦随后在南京接受中国战区降书。各地还要分别派人接收港口、车站和行政机构，日军再按区缴械和遣返。东北的日军依盟军安排向苏军投降，苏军在1946年春分批退出，当地城市和铁路又成为国共双方争取接管的对象。",
        geography: "铁路、港口和大城市决定部队及行政人员何时能抵达。东北与关内的受降安排不同，军政接收也各有进度。",
        events: ["china-theater-surrender-1945", "chinese-civil-war-1946"],
        people: ["chiang-kai-shek", "he-yingqin", "okamura-yasuji"],
        pairs: ['he-and-okamura-surrender'],
        followups: ["city-and-countryside-handover", "nanjing-postwar-claims"],
        detail: {
          stages: [
            { date: "1945年8月", title: "今井武夫带着日军配置图到芷江", text: "日本宣布投降后，日方代表今井武夫抵达芷江，交出在华日军的兵力配置图，并在备忘录上签字。中方需要先弄清日军驻在哪里，并安排由谁前往各地受降和接收。" },
            { date: "1945年9—10月", title: "南京签了降书，地方仍需逐区交接", text: "何应钦在南京接受降书。广州、北京、台北等地随后分别办理受降与接收。受降文书、军队实际缴械和接手地方机构的时间各有不同，仍有驻军等待集中和遣返。" },
            { date: "1946年春", title: "苏军分批撤出，东北城市再度易手", text: "东北日军按盟军安排向苏军投降。苏军撤离时，各地军政接收的进展不同。国共双方争取尽快进入城市、掌握铁路，这场接收竞争随后进入更大规模的军事冲突。" }
          ],
          sources: [
            ["国家档案局｜芷江洽降照片和备忘录", "https://www.saac.gov.cn/zt/2014-08/25/content_63820_14.htm"],
            ["国家档案局｜南京受降文书与影像", "https://www.saac.gov.cn/zt/2014-08/26/content_63967.htm"],
            ["美国外交档案｜1946年东北撤军与各地控制动态", "https://history.state.gov/historicaldocuments/frus1946v09/d497"]
          ],
          links: [
            ["《华夏兴衰更替》｜南京签了降书，各地却由不同的人接收", "../transitions/index.html#handover-japanese-surrender-regional-handover"],
            ["《华夏意难平》｜战后谈判、内战与政权更替", "../yinanping/index.html#record-research-republic-postwar-transition"]
          ]
        }
      },
      {
        id: "city-and-countryside-handover", kind: 'followup', scope: 'external',
        date: "1945年8月—1946年夏",
        title: "日本投降后，为什么城里和乡下接手不同步",
        summary: "张金铭接手济南市政府时，日军还在城里。临沂的日军先撤了，原伪军仍守旧城，八路军后来才进城。苏北的新四军早已在盐城外围活动，接管县城还得同守军交涉。战前各方在城乡掌握不同的据点和机构，战后还要逐处接手城防、铁路和地方政务。",
        geography: "济南卡在津浦、胶济两条铁路的交会处，保定是平汉铁路的站城。临沂、盐城周围的沂蒙、盐阜乡村已有根据地组织，城门内外的军政变化各有进度。",
        events: ["china-theater-surrender-1945"],
        people: [],
        pairs: [],
        followups: ["nanjing-postwar-claims"],
        detail: {
          stages: [
            { date: "1945年8—12月", title: "济南先交市政，临沂先走日军", text: "山东省政府委任的张金铭在日军庇护下入济南，8月22日接手伪市政府。档案另记12月27日李延年接受山东日军代表投降。临沂的日军8月中旬撤往枣庄，原伪军继续守城。八路军9月11日控制旧城，县政府当月在城内重建。" },
            { date: "1945年9—11月", title: "到了盐城，劝降信先过城门", text: "新四军4月已攻下附近的阜宁县城。日本宣布投降后，赵云祥部仍守盐城。黄克诚9月致函劝降，11月赵部宣布起义，盐阜工作组随后进城接管地方治安队和档案。城外已有力量可供调动，城里要等守军交防才拿得到这些机构。" },
            { date: "1945年9月—1946年6月", title: "部队进城后，省政府才迁来", text: "保定城和铁路据点在战时由日军驻守，谢伟思1945年春的报告已记下保定附近乡村的中共方面活动。9月国民政府第十一战区司令部进驻，城内设行政督察专员公署。1946年6月河北省政府才迁入。观察报告所记路线以外的村庄归属仍须逐地核对。" }
          ],
          sources: [
            ["《济南市志》｜1945年8月22日接管市政府", "https://shandong-chorography.org/database/b1/section/13/article/33/"],
            ["中国第二历史档案馆｜山东地区受降档案", "https://www.saac.gov.cn/zt/2014-09/03/content_65312.htm"],
            ["《临沭县志》｜临沂日军撤离与旧城易手", "https://shandong-chorography.org/database/cga/section/1/article/12/"],
            ["《临沂地区志》｜县政府在临沂县城重建", "https://shandong-chorography.org/database/bg/section/1/article/35/"],
            ["中央党史和文献研究院｜1945年4月阜宁战役", "https://cpc.people.com.cn/n1/2024/0101/c443712-40150436.html"],
            ["盐城市史志办｜黄克诚劝降函、起义通电与城内接管", "https://szw.yancheng.gov.cn/art/2015/4/27/art_529_551394.html"],
            ["美国外交档案｜谢伟思关于华北华中乡村的观察报告", "https://history.state.gov/historicaldocuments/frus1945v07/d203"],
            ["保定市人民政府｜战后进驻与河北省政府迁入", "https://www.baoding.gov.cn/bdgklist-70-37.html"]
          ],
          links: [
            ["看1945年济南市政接管与日军受降", "#study/resistance-handover/1945/0/tsinan-city"],
            ["看1945年盐城守军与地方机关交接", "#study/resistance-handover/1945/0/yancheng-old-county"],
            ["对照保定1945年进驻与1946年迁入省政府", "#study/resistance-handover/1945/1946/baoding-rail-city"]
          ]
        }
      },
      {
        id: "nanjing-postwar-claims", kind: 'followup', scope: 'external',
        date: "1945年9月—1946年11月",
        title: "南京接收后，居民怎样把战时损失写进案卷",
        summary: "南京受降后，当地居民陆续写呈文追查亲人遇害和住宅被占等事。杨张氏在1945年9月呈报三个儿子遇害，黄辉凤在11月要求追究下关住宅被强占一事。市政府的接收和损失调查机构留下查勘记录。1946年，南京市临时参议会又组织专门调查，把证人、地点和经过逐项填表。接管南京以后，地方机关开始具体办理这些由战争留下的诉求。",
        geography: "长江边的下关商埠街与南京城内四条巷各留下房屋被占的报告。两份档案涉及具体住址，分年地图用南京城区点位对照日军占领时期的市政控制与战后的受降、接管记录。",
        events: ["china-theater-surrender-1945"],
        people: [],
        pairs: [],
        detail: {
          stages: [
            { date: "1945年9月", title: "杨张氏把亲人遇害的经过写成呈文", text: "9月25日，杨张氏报告三名儿子遇害，写下两人被日军从难民区带走、后来听说死于南门城外的经过。她把自己能叙述的线索交给战后受理呈文的机关。档案保存的是她当时提出的陈述。" },
            { date: "1945年10—11月", title: "房屋被占后，黄辉凤向地方机关提出追究", text: "10月的报告记下四条巷129号被占一事。11月，黄辉凤呈报下关商埠街的三层房屋曾被日方人员强占设为慰安所，要求依法追究。南京市档案馆保存呈文和调查报告，房屋最后如何处置仍需查后续案卷。" },
            { date: "1946年6—11月", title: "临时参议会组织调查，卷宗移送司法机关", text: "南京市临时参议会决定设置专门委员会，调查南京大屠杀相关罪行。现存调查表记录证人、地点和经过。调查人员查访个案，审查后的材料移送司法机关，并供战犯军事法庭检方使用。各户的财产请求还需看相关的处理记录。" }
          ],
          sources: [
            ["南京市档案馆｜杨张氏等三件市民呈文", "https://www.saac.gov.cn/zt/2014-12/11/content_77580.htm"],
            ["南京市档案馆｜四条巷129号房屋被占的报告", "https://www.saac.gov.cn/waf/2015-08/19/content_112486.htm"],
            ["南京市档案馆｜黄辉凤呈文及调查报告", "https://www.saac.gov.cn/waf/2015-08/19/content_112487.htm"],
            ["南京市档案馆｜1946年南京市临时参议会调查表", "https://www.saac.gov.cn/daj/njdtxdlj4/zt_njdtx_lmtt.shtml"],
            ["国家档案局｜调查委员会成立、调查与卷宗移送", "https://www.saac.gov.cn/daj/c100322/201512/e5e25930f35943cea47c27a6eda30dbb.shtml"]
          ],
          links: [
            ["对照南京城区1940年占领与1945年受降、受理呈文", "#study/resistance-handover/1940/1945/nanjing-urban"],
            ["对照1945年市民呈文与1946年组织调查", "#study/resistance-handover/1945/1946/nanjing-urban"]
          ]
        }
      },
      {
        id: "truce-collapse-and-dabie", kind: 'closeup', scope: 'civil',
        date: "1946—1948年夏",
        title: "东北争夺还在调停，内战怎么又打到大别山",
        summary: "1946年初国共曾达成停战安排，东北仍在为接收城市和铁路交战。马歇尔在六月斡旋取得东北短暂停战，整军、交通恢复和地方控制的分歧未解决。六月下旬，国民党军进攻中原解放区，战事扩大为全面内战。1947年，国民党军重点进攻陕北和山东。刘伯承、邓小平率部渡黄河，随后进入大别山，把战事带进国民政府控制区域，也迫使对方重新分配兵力。",
        geography: "东北铁路便于集中和运输部队。大别山位于鄂豫皖之间，邻近长江中游与河南南部。进入山区后能否补给和长时间驻留，决定这次进军能否改变中原战局。",
        events: ["chinese-civil-war-1946"],
        people: ["chiang-kai-shek"],
        pairs: [],
        detail: {
          stages: [
            { date: "1946年6月", title: "东北短暂停火，中原战事扩大", text: "马歇尔分别同蒋介石、周恩来交涉，促成双方命令在东北暂停攻势十五天。整编军队、恢复交通和落实停战仍待商定。六月下旬，国民党军围攻中原解放区，李先念等率部突围，各地战事随之扩大。" },
            { date: "1947年春夏", title: "陕北和山东受压，一支主力转进中原", text: "国民党军把进攻重点转向陕北和山东。中共中央和中央军委决定把一部分战事引向国民政府控制区，刘伯承、邓小平率晋冀鲁豫野战军主力先渡黄河，继而南下进入大别山。" },
            { date: "1947年秋及其后", title: "进入大别山之后，还要设法留下来", text: "《大别山创建基本命令》记下了部队进入山区后建立根据地的安排。到山里只是第一步，接下来还要在国民党军反攻压力下解决粮食、人员和地方组织问题。其他部队在豫西等方向的行动也牵动了中原战局。" }
          ],
          sources: [
            ["美国外交档案｜马歇尔记录东北十五日停战交涉", "https://history.state.gov/historicaldocuments/frus1946v09/d518"],
            ["甘肃省档案馆｜《中国档案报》梳理中原突围文电", "https://www.cngsda.net/dhsz/46058.jhtml"],
            ["中央党史和文献研究院｜转战陕北期间一封电报", "https://www.dswxyjy.org.cn/n1/2019/0621/c423733-31173691.html"],
            ["人民网｜解放军档案馆藏《大别山创建基本命令》影像及说明", "https://dangshi.people.com.cn/n/2013/0705/c85037-22091363.html"]
          ],
          links: [
            ["《华夏兴衰更替》｜重庆协商遇阻，军政竞争转入全面内战", "../transitions/index.html#chongqing-talks-civil-war"],
            ["《华夏兴衰更替》｜金圆券改革下的军费和城市供给", "../transitions/index.html#gold-yuan-war-finance"]
          ]
        }
      },
      {
        id: "civil-war-turning-points", kind: 'main', scope: 'civil',
        date: "1948—1949年",
        title: "东北、徐州与长江怎样连成内战转折",
        summary: "全面内战爆发后，争夺逐步扩大。1948年秋，辽沈战役使解放军取得东北主要城市和交通线。接下来的淮海战役使国民党军失去南线主要野战力量，防务退向长江。与淮海战役交叠的平津战役中，傅作义方面与解放军谈判，北平随后和平接管。渡江战役后南京易手，中华人民共和国在北京成立，国民政府迁往台湾。",
        geography: "东北既是工业与铁路基地，也是支援华北的空间。徐州连接中原和江淮，随后渡江使长江南北的控制重新组合。",
        events: ["liaoshen-campaign-1948", "huaihai-campaign-1948", "pingjin-campaign-1948", "yangtze-crossing-campaign-1949"],
        people: ["fu-zuoyi"],
        pairs: [],
        detail: {
          stages: [
            {date: '1948年9—11月', title: '辽沈战役使东北主要城市换属', text: '东北野战军攻取锦州，国民党军东北部队与关内的陆路联系受阻。长春守军随后分批起义、投降，沈阳于十一月易手。围城中的长春出现严重的饥饿与流离。铁路、城市和工业基地随控制变化，东北部队随后可转用于华北。'},
            {date: '1948年11月—1949年1月', title: '淮海战役打到徐州与淮河之间', text: '华东、中原两支野战力量在徐州周边展开战事，国民党军数支兵团先后被围歼，徐州失守。大量民工沿道路与河渠运粮、运送伤员和物资。国民政府能够调往长江北岸的主要野战力量由此大幅减少。'},
            {date: '1948年11月—1949年1月', title: '天津经战事易手，北平由谈判接管', text: '东北野战军入关后，与华北部队共同切断平津守军向西与向海上的退路。天津在攻城后易手。傅作义方面与解放军达成协议，北平守军依约出城并接受改编，解放军再进城接管。城防、军队归属与地方机关接收各有手续。'},
            {date: '1949年4—12月', title: '跨过长江以后，中央政权的地理格局再次改变', text: '和谈未能达成协议后，解放军渡过长江，南京于四月下旬易手。各地市政、公用设施与行政机关陆续接收。十月中华人民共和国在北京成立，中华民国政府同年年底迁台，形成隔海分治局面。'}
          ],
          sources: [['《近代史研究所集刊》·长春战役档案研究', 'https://toaj.stpi.niar.org.tw/index/journal/volume/article/4b1141f98ca700b2018ca91c5d600034'], ['档案管理局·徐蚌会战档案导读', 'https://art.archives.gov.tw/tw/art/2004.html'], ['江苏省档案馆·淮海、渡江战役支前原始档案', 'https://www.dajs.gov.cn/attach/0/73df62aec5664c068b590caf9873176f.pdf#page=1'], ['北京市档案馆·北平和平解放档案展', 'https://www.xinhuanet.com/politics/2019-02/01/c_1124072419.htm'], ['中国国家博物馆·渡江木帆船与南京接管文物', 'https://www.chnmuseum.cn/portals/0/web/zt/fuxing/special_atc_3.html']],
          links: [['辽沈战役的东北交通据点', '#event/liaoshen-campaign-1948/compare'], ['淮海战役的徐州战区对照', '#event/huaihai-campaign-1948/compare'], ['平津战役与北平接管对照', '#event/pingjin-campaign-1948/compare'], ['渡江与南京易手对照', '#event/yangtze-crossing-campaign-1949/compare']]
        }
      }
    ]
  },
  {
    id: "modern-borders",
    title: "边界争端如何从交战走向谈判",
    overview: "朝鲜半岛、台湾海峡、南海岛礁和邻国陆地边界相继成为对峙空间。冷战结盟、历史界线和实际驻守在各地以不同方式交织。有的冲突以停战告一段落，有的又经历数年交火和谈判，最后才走到条约与联合勘界。",
    transition: "沿这几条战线回看，战场上的推进或撤离只是管辖变化的一环。停战如何执行、双方如何确定界线、边境居民怎样恢复往来，都有自己的时间表。",
    stories: [
      {
        id: "korea-armistice-line", kind: 'main', scope: 'external',
        date: "1950—1953年",
        title: "朝鲜战争怎样留下军事分界线",
        summary: "朝鲜人民军南下，联合国军介入反攻并向北推进。中国人民志愿军入朝参战，战线再度移动。经过反复交战与谈判，各方签订停战协定，确立军事分界线与非军事区，朝鲜半岛的南北分治持续下来。",
        geography: "战线北移时，战事逼近鸭绿江。停战后，军事分界线按当时战线划定，大体位于三八线附近。",
        events: ["korean-war"],
        people: ["peng-dehuai"],
        pairs: [],
        detail: {
          stages: [
            { date: '1950年夏秋', title: '战线先南下，再从仁川转向北部', text: '朝鲜人民军6月南下，一度逼近釜山。9月联合国军在仁川登陆，随后向北推进，一部分部队抵近中朝边境。中国在接到朝鲜方面求援后派志愿军渡过鸭绿江，战争的参与方和规模随之改变。' },
            { date: '1950年冬—1951年夏', title: '平壤与汉城经历易手，战线转为相持', text: '中国人民志愿军和朝鲜人民军反击，联合国军退出平壤。汉城于1951年1月由中朝军队取得，3月再由联合国军与韩军控制。战线随后在三八线附近相持。7月开城启动停战谈判，后来转到板门店。' },
            { date: '1951—1953年', title: '谈了两年，最终按协定附图停火', text: '双方边打边谈，就军事分界、战俘遣返和监督安排反复磋商。1953年7月签署停战协定，双方各从军事分界线后撤两公里。韩国没有以签署方身份在协定上签字。分界线及非军事区以协定附图为准。' }
          ],
          sources: [
            ['中国外交部｜中国人民志愿军入朝与停战交涉回顾', 'https://www.fmprc.gov.cn/web/ziliao_674904/wjs_674919/2159_674923/200011/t20001107_7950018.shtml'],
            ['美国陆军军事史中心｜朝鲜战争各阶段战史', 'https://history.army.mil/Research/Reference-Topics/Army-Campaigns/Brief-Summaries/Korean-War/'],
            ['美国国家档案馆｜1953年《朝鲜停战协定》原件与全文', 'https://www.archives.gov/milestone-documents/armistice-agreement-restoration-south-korean-state'],
            ['美国国家档案馆｜协定附图等档案卷目', 'https://www.archives.gov/research/guide-fed-records/groups/333.html']
          ],
          links: [['平壤、汉城与板门店战前战后对照', '#event/korean-war/compare']]
        }
      },
      {
        id: "strait-island-crises", kind: 'main', scope: 'civil',
        date: "1954—1955年、1958年",
        title: "近岸岛屿为什么成为台海对峙的焦点",
        summary: "内战后，大陆与台湾在近岸岛屿继续对峙。大陆方面攻取一江山岛，大陈岛上的军民随后撤离。金门炮战又把本地驻防和补给问题同美国介入、两岸安全联系起来，海峡附近各个岛屿的处境由此分化。",
        geography: "金门邻近福建沿岸，与大陈群岛的位置不同。距离大陆、补给所需经过的海面以及外部支援都会影响驻守。",
        events: ["taiwan-strait-crises"],
        people: [],
        pairs: []
      },
      {
        id: "india-and-soviet-border-disputes", kind: 'main', scope: 'external',
        date: "1962年、1969年",
        title: "山地和界河怎样成为争端现场",
        summary: "中印围绕边界解释、巡逻和前沿据点的分歧升级，交战扩展到边界东西两段，中国随后宣布停火。中苏关系恶化时，乌苏里江岛屿也成为武装冲突地点。两场冲突之后，前线管理和外交谈判分别继续。",
        geography: "中印边界的高山与通道限制往来和驻守。乌苏里江的河道、岛屿和旧约解释，则直接影响双方如何认定界线。",
        events: ["sino-indian-war-1962", "sino-soviet-border-1969"],
        people: [],
        pairs: [],
        detail: {
          stages: [
            { date: '1962年10—11月', title: '中印交战同时牵动边界东西两段', text: '东段在达旺等地交战，西段战事集中于阿克赛钦一带。中国军队在主要交战地段取得优势后宣布停火，随后撤出东段一部分战时占领区，继续控制阿克赛钦。双方关于边界的主张与停火后的前沿状态仍有差别。' },
            { date: '1969年3月', title: '珍宝岛争端在界河上发展为交火', text: '中苏对乌苏里江河段的旧约解释、岛屿归属和边防巡逻存在分歧，珍宝岛附近发生武装冲突。双方对最初交火经过及损失各有记载。' },
            { date: '1969年秋及以后', title: '先重启边界谈判，再落实条约', text: '周恩来与柯西金9月在北京会面，10月双方恢复边界谈判。中苏1991年缔结国界东段协定，沿江地段另经勘界和界标程序落实。1969年的交火、当年的谈判与以后定界各有时间。' }
          ],
          sources: [
            ['美国外交档案｜1962年中印边境战争同期情况报告', 'https://history.state.gov/historicaldocuments/frus1961-63v19/d190'],
            ['美国外交档案｜1962年中国停火声明传达', 'https://history.state.gov/historicaldocuments/frus1961-63v19/d208'],
            ['美国外交档案｜周恩来回顾1969年中苏接触', 'https://history.state.gov/historicaldocuments/frus1969-76v17/d197'],
            ['中国外交部｜1991年中苏国界东段协定原文', 'https://www.mfa.gov.cn/web/wjb_673085/zzjg_673183/bjhysws_674671/bhgjty/ldbjty/202303/P020230320538669617544.pdf']
          ],
          links: [['看达旺与阿克赛钦的战区位置', '#event/sino-indian-war-1962'], ['看珍宝岛地点和中苏交涉', '#event/sino-soviet-border-1969']]
        }
      },
      {
        id: 'paracel-naval-clash-1974', date: '1974年1月', kind: 'main', scope: 'external',
        title: '1974年西沙海战后，永乐群岛哪些岛屿易手',
        summary: '中华人民共和国与当时的越南共和国分别在西沙的部分岛屿驻有人员。1974年1月，双方在西沙西南部的永乐群岛海域交战。战后中华人民共和国控制整个西沙群岛，双方关于主权的表述有分歧。',
        geography: '西沙由东北侧的宣德群岛和西南侧的永乐群岛等岛礁组成。永兴岛和珊瑚岛分处两个岛群，能帮助辨认战前驻守与战后控制。',
        events: ['paracel-naval-clash-1974'], people: [], pairs: [],
        detail: {
          stages: [
            { date: '1974年交战前', title: '先看两个岛群各有哪些驻点', text: '中国方面早已在永兴岛等地驻守，越南共和国曾在永乐群岛部分岛屿设据点，珊瑚岛是其中之一。各方关于岛群主权的声明范围与当时的驻守情况分别有据。' },
            { date: '1974年1月19—20日', title: '海上交战后，永乐群岛多处易手', text: '中越舰艇在永乐群岛周边交战，越南共和国舰艇随后撤离，中国方面控制珊瑚岛等原由对方驻守的地点。战斗经过和交火责任的一些细节在各方材料中仍有差异。' },
            { date: '1974年战后', title: '群岛的实际驻守格局由此改变', text: '中国方面继续驻守宣德群岛，并扩大到永乐群岛原有的南越驻点，从而控制整个西沙群岛。点位图记录1974年的驻守变化，主权立场和海域主张可另查外交文件。' }
          ],
          sources: [
            ['党史资料｜1974年1月19—20日西沙海战', 'https://www.forestry.gov.cn/c/www/dszl/657298.jhtml'],
            ['中国驻美国使馆｜中方对1974年西沙战事的陈述', 'https://us.china-embassy.gov.cn/eng/sgxw/201406/t20140611_4409467.htm'],
            ['美国解密情报档案｜西沙两个岛群的战前驻守与战后控制', 'https://www.cia.gov/readingroom/docs/CIA-RDP85T00875R000600040012-5.pdf#page=11']
          ],
          links: [['永兴岛、珊瑚岛与甘泉岛战前战后对照', '#event/paracel-naval-clash-1974/compare']]
        }
      },
      {
        id: "vietnam-border-to-demarcation", kind: 'main', scope: 'external',
        date: "1979—2009年",
        title: "中越边境从撤军到联合勘界",
        summary: "地区关系恶化和边界争议交织，中越爆发边境战争。中国军队撤回后，老山与渭川一带仍反复交战。两国关系缓和后重启谈判，签署陆地边界条约，再由双方共同核定界线、设立界标并落实管理。",
        geography: "战时争夺集中在部分山地和高地。勘界涉及山脊、界河和居民活动地带，要把双方认可的界线落实到具体地物。",
        events: ["sino-vietnamese-war-1979", "laoshan-vi-xuyen", "sino-vietnam-land-boundary"],
        people: ["tang-jiaxuan"],
        pairs: [],
        detail: {
          stages: [
            { date: '1979年2—3月', title: '部队退出越北，边境对峙仍在', text: '中国军队进入越南北部，谅山、老街、高平等地发生战斗。中方在3月撤回。边界纠纷持续，双方此后还在老山、渭川等地交战。' },
            { date: '1990年代—1999年', title: '恢复外交往来后重新谈陆地边界', text: '两国关系正常化后恢复边界磋商。1999年在河内签署陆地边界条约，认可双方商定的边界走向与处理办法，随后组织联合勘界。' },
            { date: '2008—2009年', title: '现场立碑，签署附图和管理文件', text: '双方处理包括北仑河口、德天（板约）瀑布附近在内的地段，于2008年底就剩余事项达成一致。2009年签署勘界议定书和管理文件，附图、界标坐标等用于日后管理，相关文件于2010年生效。' }
          ],
          sources: [
            ['美国外交档案｜1979年3月撤军记录', 'https://history.state.gov/historicaldocuments/frus1977-80v22/d48'],
            ['中国外交部｜1999年中越陆地边界条约原件', 'https://www.mfa.gov.cn/wjb_673085/zzjg_673183/bjhysws_674671/bhgjty/ldbjty/202303/P020230320394630739842.pdf'],
            ['中越边界谈判团长2008年共同声明', 'https://www.mfa.gov.cn/wjb_673085/zzjg_673183/bjhysws_674671/xgxw_674673/200904/t20090402_7671206.shtml'],
            ['中国外交部｜2009年勘界文件及管理协定签署', 'https://www.mfa.gov.cn/web/wjb_673085/zzjg_673183/bjhysws_674671/xgxw_674673/200911/t20091119_7671224.shtml']
          ],
          links: [['德天（板约）瀑布、友谊关与北仑河口勘界', '#event/sino-vietnam-land-boundary/compare']]
        }
      }
    ]
  }
);
