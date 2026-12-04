window.ConflictAtlas.guides.push(...[
  {
    id: 'origins',
    title: '从周王号令诸邦，到秦兼并列国',
    overview: '周人夺取商的政治中心，随后靠分封和地方合作维持统治。王室东迁以后，晋楚在中原争夺诸侯的支持，吴越也从江南进入会盟与战争。进入战国，长期占领和治理新土地成为竞争的一部分，秦最终把六国旧地纳入同一个王朝。',
    transition: '秦继承了列国竞争形成的郡县与征发体系。接下来要看的，是统一以后谁来统治这些土地，以及新政权怎样维持它们之间的联系。',
    stories: [
      {
        id: 'zhou-settles-east', kind: 'main', scope: 'civil',
        date: '约前1046年至前770年',
        title: '周夺得商都以后，东方怎样安定下来',
        summary: '周武王在牧野取胜后，殷遗民仍有原来的首领和政治联系。武王去世，周室内部的矛盾与东方反抗合在一起。周廷平乱后重新分封，才逐步建立东方统治。后来关中发生新的危机，王室东迁，周的政治重心也随之转移。',
        geography: '周的统治中心原在关中，商的故地在黄河中下游一带。周要维持东西联系，需要在东方建立能长期驻守和治理的据点。',
        events: ['muye', 'three-guards-rebellion', 'western-zhou-fall'],
        people: ['zhou-gong'],
        pairs: [],
        detail: {
          stages: [
            {date: '约前1046年', title: '利簋留下克商与受赏的记载', text: '利簋的铭文记下武王征商和作器者受赏。周由此取得商的政治中心，东方仍有原来的聚落和首领。铭文所记的干支可同传世文献参照，换算成年份还须结合其他纪年材料。'},
            {date: '周武王去世后', title: '周公必须同时处理宗室分裂和东方反抗', text: '新王年少，周公辅政。按《史记》记载，武庚与管叔、蔡叔等起事。周廷平定反抗后，重新安排殷遗民及诸侯的管辖，使东方据点能继续听从王室。'},
            {date: '成王时期', title: '何尊留下经营成周的线索', text: '何尊铭文记周王在成周的活动，并追述武王克商后想从这里治理民众的愿望。周人经营洛邑，给来往关中与东方的人和物资增加了一个落脚地。铭文中的“中国”要放回西周的政治地理阅读。'}
          ],
          sources: [
            ['中国国家博物馆｜利簋', 'https://www.chnmuseum.cn/Portals/0/web/zt/100n/guobao_content-5.html?id=27'],
            ['《史记》卷三十三〈鲁周公世家〉', 'https://zh.wikisource.org/zh-hans/史記/卷033'],
            ['宝鸡市文物局｜何尊', 'https://wwj.baoji.gov.cn/zzzb/wbwy/202505/t20250512_1147496.html']
          ],
          links: [['《华夏纪事》｜周人营建成周与何尊铭文', '../index.html#story/zhou-he-zun']]
        }
      },
      {
        id: 'western-zhou-xianyun-in-bronze', kind: 'closeup', scope: 'external', date: '约前850—前800年（西周晚期）',
        title: '青铜鼎上的一次告急，怎样留下西周与猃狁交战的记录',
        summary: '多友鼎记猃狁来攻，周王令武公遣多友出战，战后又记给多友的奖赏。兮甲盘所传铭文记兮甲随王与猃狁交战，另有往后经管成周及淮夷事务的命令。两件器铭让这段边防史有了当事时代的文字。',
        geography: '多友鼎出土在今西安长安区，属于关中西周遗存。铭文列有作战地名，学界对“京师”等地名仍有不同定位。地图可定位出土地和周王活动区，交战路线和疆界继续待考。',
        events: ['western-zhou-xianyun'], people: [], pairs: [],
        detail: {
          stages: [
            {date: '西周晚期', title: '从告急到出兵，器主记下自己承担的事', text: '多友鼎铭把猃狁进攻、王命下达和多友率部应战连在一起。器主记录多处交锋和战功，并记得到奖赏。每个战地与今天地名的对应需要另外考证。'},
            {date: '一般系于周宣王时期', title: '一篇盘铭又把兵事与经管东部的命令写在一起', text: '兮甲盘传世铭文记王与猃狁交战，兮甲随行获赏，随后被命经管成周一带及与淮夷有关的事项。铭文让人看到周廷同时经营不同方向，各项职掌仍要按文字分别解读。'},
          ],
          sources: [
            ['陕西历史博物馆· 多友鼎实物与铭文', 'https://www.sxhm.com/collections/detail/446.html'],
            ['《故宫博物院院刊》· 兮甲盘铭文与周、猃狁关系', 'https://www.dpm.org.cn/Uploads/pdf/1566/T00077_00.pdf'],
            ['《西周金文地名集证》· 多友鼎所称“京师”地望', 'https://www.nopss.gov.cn/n1/2024/0509/c373410-40232168.html'],
          ],
          links: [['定位多友鼎出土地和周都邑遗存', '#event/western-zhou-xianyun']],
        },
      },
      {
        id: "xing-wei-crossing-and-rebuild", kind: 'closeup', scope: 'external', date: "前661—前658年",
        title: "邢、卫受攻后，诸侯怎样接应逃难的人",
        summary: "卫人夜渡黄河，先在曹落脚。邢、卫随后在诸侯协助下另筑城邑。",
        geography: "邢、卫处于黄河下游及其以北一带。卫军战败后，过河和获得友邦接应关系到遗民去处。史书依次记曹、夷仪、楚丘，暂住点与后来筑城的地点需要分别看。",
        events: ["di-xing-wei-and-relief"], people: [], pairs: [],
        detail: {
          stages: [
            { date: "前661年", title: "齐接受管仲建议，先援邢", text: "管仲把救邢说成诸侯应该共担的危难。齐出兵后，邢后来仍再次受到攻击。" },
            { date: "前660年", title: "卫军败，遗民夜渡", text: "宋桓公到河边接应，卫的残存居民夜间渡河，暂居曹。齐出兵戍曹，并送去牲畜与门材。" },
            { date: "前659—前658年", title: "两处另筑城邑", text: "齐、宋、曹协助邢迁到夷仪并备器具。次年，诸侯筑楚丘以恢复卫国。" },
          ],
          sources: [
            ["《左传·闵公》｜管仲劝援、卫人夜渡与戍曹","https://zh.wikisource.org/wiki/春秋左氏傳/閔公"],
            ["《左传·僖公》元年、二年｜邢迁夷仪与筑楚丘","https://zh.wikisource.org/wiki/春秋左氏傳/僖公"],
          ],
          links: [["回到《华夏纪事》这一节点","../index.html#story/spring-xing-wei-relief"]]
        }
      },
      {
        id: 'jin-at-chengpu', kind: 'main', scope: 'polity',
        date: '前632年',
        title: '晋在城濮解了宋国之围，为什么还要会盟',
        summary: '楚军围宋，晋文公与齐、秦等国协调援宋，在城濮击败子玉所率楚军。解围后，晋主持践土会盟，把战场上的支持化为诸侯承认的政治地位。楚仍保有南方的核心区域，之后继续与晋竞争。',
        geography: '晋自汾河流域进入中原，宋地位于诸国交通要道。一场会战能解围，各国的盟约则决定晋能在多大范围内维持影响。',
        events: ['chengpu'],
        people: [],
        pairs: []
      },
      {
        id: 'wu-yue-rivalry', kind: 'main', scope: 'polity',
        date: '前494—前473年',
        title: '夫差北上争盟，勾践怎样反败为胜',
        summary: '吴王夫差打败越国后接受勾践求和，打算把力量转向北方。伍子胥担心近邻越国恢复后会反攻，夫差仍选择赴黄池争盟。勾践利用议和后的时间重建越国力量，趁吴军北上进攻本土，后来攻下姑苏。吴国灭亡，太湖流域的控制随之改变。',
        geography: '吴据太湖下游，越以会稽一带为根基，两国相邻。吴军从江南远赴中原时，越国可以顺势向吴都所在区域施压。',
        events: ['wu-yue-war'],
        people: ['fu-chai', 'gou-jian', 'wu-zixu'],
        pairs: ['wu-yue-choices']
      },
      {
        id: 'jin-breaks-apart', kind: 'main', scope: 'civil',
        date: '约前455—前453年，前403年受封',
        title: '晋阳解围以后，晋国何以走向三家分立',
        summary: '昔日同在晋国公室之下的卿族，已经分别掌握土地和军队。知氏联韩、魏围攻赵氏的晋阳，韩、魏担心赵亡后自己也会受制，转而与赵联合。三家瓜分知氏领地，数十年后又得到周王承认为诸侯。战场上更换盟友与后来受封，先后改变了晋国的权力归属和列国格局。',
        geography: '晋阳是赵氏经营的据点，赵氏能在那里坚持，才有时间让韩、魏重新选择阵营。卿族已能依靠各自所据的城邑掌兵和治理。',
        events: ['jinyang-jin-clans'],
        people: [],
        pairs: []
      },
      {
        id: 'qin-expands-and-unifies', kind: 'main', scope: 'polity',
        date: '前316—前221年',
        title: '秦先取得巴蜀，再把六国纳入郡县',
        summary: '巴蜀内部的争斗给了秦介入的机会，秦兼并盆地后逐渐建立地方治理。楚国以外交应对秦的压力，楚怀王赴秦会面后被扣留。随后秦赵在长平争夺上党，赵国遭到重创。几十年后，秦先后灭掉六国，把原本各自发号施令的诸侯国改为统一王朝的郡县。',
        geography: '关中是秦的根基。取得四川盆地增加了人口、农地，也让秦掌握长江上游的据点，在与楚国的竞争中多了支撑。',
        events: ['qin-conquers-ba-shu', 'qin-unification'],
        people: ['qu-yuan', 'lian-po', 'qin-shihuang', 'li-si'],
        pairs: []
      },
      {
        id: 'zhao-and-qin-northern-frontier', kind: 'closeup', scope: 'external', date: '前307—前215年，兼及秦朝后续设防',
        title: '赵武灵王改服练骑，蒙恬北上后为何还要设县',
        summary: '赵武灵王在北部与林胡、楼烦等力量相邻，推动胡服骑射，后来经营云中、雁门、代地。李牧在代、雁门守边，既要抵御匈奴来攻，也要让边地生产能够维持。秦统一以后，蒙恬夺取黄河河套南侧地区，秦廷建置县郡、迁人和加强驻防，北疆治理继续变化。',
        geography: '代地与雁门连接山地、河谷和草原，云中在今内蒙古中部一带。秦史所说“河南地”在河套南侧一带，与今天河南省是不同的地理概念。',
        events: ['zhao-northern-frontier', 'qin-ordos-meng-tian'], people: ['qin-shihuang'], pairs: [],
        detail: {
          stages: [
            {date: '前307年起', title: '赵武灵王先在朝廷争取支持，再扩大北部经营', text: '《史记·赵世家》把改服、练骑与赵国守边和扩展联系在一起。赵军数年间进入北部多个地区，赵廷在云中、雁门、代一线安排郡地与驻防。各郡当地的置治时间仍需分别核对。'},
            {date: '战国末期', title: '李牧在代、雁门守边，换将一度改变局势', text: '李牧维持边地守备与牧作，遭催战而被撤换。新将出战失利后，他重掌边防，随后在反击中取得胜利。《史记》记他后来调往抗秦，北边经验进入了列国最后的较量。'},
            {date: '前215年起', title: '蒙恬北攻以后，秦朝接着设官、迁人', text: '秦统一后，蒙恬率军越过原来的北缘，取得河套南侧部分地区。秦朝随即在黄河一带设县、迁徙居民，增修和利用既有防御工事。出兵所得的地点和持续征税、驻守的范围，需要分别查证。'},
          ],
          sources: [
            ['《史记》卷四十三〈赵世家〉· 胡服骑射、对北方诸部用兵', 'https://zh.wikisource.org/wiki/史記/卷043'],
            ['《史记》卷八十一〈李牧传〉· 代地与雁门守边', 'https://zh.wikisource.org/wiki/史記/卷081'],
            ['《史记》卷八十八〈蒙恬列传〉· 北逐与河南地', 'https://zh.wikisource.org/wiki/史記/卷088'],
          ],
          links: [['秦军北上前后：河套和秦辖据点的变化', '#event/qin-ordos-meng-tian/compare']],
        },
      },
      {
        id: 'yan-qi-fall-and-recovery', kind: 'closeup', scope: 'polity', date: '前284—前279年',
        title: '临淄失守后，齐国靠哪两座城打了回来',
        summary: '秦向关东扩张的同时，东方各国也在彼此制衡。燕率多国军队攻齐，乐毅在燕军进占临淄后继续攻取齐地。即墨保住守军，莒保住齐王室一支。燕昭王死后，燕惠王换将。田单从即墨发起反击，齐襄王最后回到临淄。齐一时恢复了主要城邑，但此前的力量已被这场战争消耗。',
        geography: '临淄处在齐的统治中心，即墨在胶东，莒在齐地东南。都城易手后，三处城邑的控制状态分开变化。',
        events: ['yan-qi-leyi-tian-dan'], people: ['le-yi', 'tian-dan'], pairs: ['leyi-tian-dan-qi'],
        detail: {
          stages: [
            {date: '前284年', title: '乐毅先借多国兵力打济西，再率燕军进临淄', text: '齐此前灭宋，引起其他诸侯反制。各国合兵取得济西的胜利，后来深入齐地并长期驻军的主要是燕军。诸侯为何参战、哪一方实际接管城邑，要分两步看。'},
            {date: '前284年以后', title: '即墨有人守，莒还有人能继承王位', text: '临淄失守后，即墨推田单守城，莒拥立齐湣王之子。两座城市保住了齐方的军队和政治号召力。燕军占领许多地方后，仍须继续围攻并维持各地驻兵。'},
            {date: '前279年前后', title: '燕国内部换将，齐军抓住反攻机会', text: '燕惠王继位后改派骑劫，乐毅离燕赴赵。田单乘机反击，齐襄王得以还都。《史记》的火牛故事写的是即墨突围的一场战斗。各地收复还要靠齐军和地方力量继续推进。'}
          ],
          sources: [
            ['《史记》卷八十〈乐毅列传〉', 'https://zh.wikisource.org/wiki/史記/卷080'],
            ['《史记》卷八十二〈田单列传〉', 'https://zh.wikisource.org/wiki/史記/卷082']
          ]
        }
      }
    ]
  },
  {
    id: 'qin-han',
    title: '帝国怎样站住脚，又怎样经营边疆',
    overview: '秦亡和新朝覆亡后，先后有两场重建汉廷的战争。刘邦靠关中赢得楚汉之争，刘秀从河北起兵，转以洛阳为中心。两汉还要长期经营北方、西域与岭南，在不同地方采用和亲、用兵、设置都护或郡县等办法。',
    transition: '东汉的边地驻军需要朝廷不断调人、筹粮，地方豪族也掌握着人手和财源。到了东汉末年，洛阳失去对各地军队的约束，汉朝州郡相继成为不同势力的立足之处。',
    stories: [
      {
        id: 'qin-falls-han-rises', kind: 'main', scope: 'civil',
        date: '前210—前202年，前154年七国起兵',
        title: '反秦同盟散了，刘邦怎样重新建立王朝',
        summary: '秦始皇死后，秦廷争夺权力，各地相继起事。刘邦入关后接受秦王投降，项羽重新分封，各方很快再次开战。刘邦夺得关中，韩信等将领在北方改变战局，最终击败项羽。西汉初年中央郡县与诸侯王国并存，后来吴、楚等国起兵失败，王国权力进一步收缩。',
        geography: '关中为刘邦提供了粮食和人力。荥阳、成皋一带联通关中和东方诸地，成为楚汉长期相持的地带。',
        events: ['qin-collapse', 'chu-han-contention', 'seven-states-rebellion'],
        people: ['zhao-gao', 'liu-bang', 'xiang-yu', 'han-xin'],
        pairs: ['qin-succession', 'chu-han-allies-rivals']
      },
      {
        id: 'han-hexicorridor', kind: 'main', scope: 'external',
        date: '前200—前60年',
        title: '从白登到河西，汉匈角力怎样改变西域通道',
        summary: '西汉初立时，冒顿已经整合相当规模的草原力量。刘邦在白登被围，脱身后，汉以和亲、守边来维持局面。到汉武帝时期，战争改变了河套与河西的控制。走廊打开以后，汉又借屯田、驻地和外交逐步加强与西域诸国的联系。',
        geography: '草原与农耕区在河套一带相接。河西的绿洲连成长廊，控制这些节点，关系到使者和补给能否继续通往西域。',
        events: ['han-xiongnu-early', 'han-xiongnu-wudi', 'western-regions-protectorate'],
        people: ['han-wudi', 'wei-qing', 'huo-qubing', 'zhang-qian', 'liu-bang', 'modu-chanyu'],
        pairs: ['liu-bang-and-modu'],
        detail: {
          stages: [
            {date: '前200年及其后', title: '白登解围后，汉初转向和亲', text: '韩王信降匈奴后，刘邦北进，在平城附近的白登被冒顿所部围困。脱围后，汉廷采纳刘敬的和亲建议，以婚姻和定期馈赠维持关系。北边冲突仍时有发生，汉廷一面议和，一面维持边郡守备。'},
            {date: '前127—前121年', title: '从河套推进到河西，改变西行道路两侧的控制', text: '卫青等将匈奴部众逐出河南地，汉在河套南侧经营朔方。霍去病随后两次进军河西。同年浑邪王率部降汉，汉在走廊获得更多可驻守的节点。张骞第一次出使早于河西之战，后来汉使走这条路有了较稳定的接续条件。'},
            {date: '前2世纪末', title: '四郡和驿置分阶段建立', text: '武威、张掖、酒泉、敦煌陆续设郡，具体设年在史料中有不同口径。长城、屯戍和沿路驿置服务于守边、运粮和迎送使者。敦煌悬泉置出土的费用簿保存了接待使团的开支，可用来理解官道怎样日常运转。'},
            {date: '前60年前后', title: '河西纳入郡县以后，汉在西域另设都护', text: '匈奴日逐王降汉，郑吉迎降并兼护南北交通线，汉朝设置西域都护，治乌垒。河西由汉朝郡县经营，西域诸国仍有各自的君长。都护的驻地和协调范围见《汉书》，各地受到的约束随局势变化。'}
          ],
          sources: [['《史记》卷一一〇〈匈奴列传〉', 'https://zh.wikisource.org/wiki/史記/卷110'], ['《史记》卷一一一〈卫将军骠骑列传〉', 'https://zh.wikisource.org/wiki/史記/卷111'], ['《汉书》卷七十〈郑吉传〉', 'https://zh.wikisource.org/wiki/漢書/卷070'], ['敦煌研究院·长罗侯过悬泉置费用簿', 'https://www.dha.ac.cn/info/1266/2721.htm']],
          links: [['白登与汉匈和亲档案', '#event/han-xiongnu-early'], ['汉武帝时期河套与河西的疆域年图', '#event/han-xiongnu-wudi/territory'], ['西域都护的设立与驻地', '#event/western-regions-protectorate']]
        }
      },
      {
        id: 'han-border-commanderies', kind: 'main', scope: 'external',
        date: '前112年至公元43年',
        title: '从岭南到辽东以东，设郡之后还发生了什么',
        summary: '南越朝廷因是否接受汉廷进一步控制而分裂，汉军随后攻下番禺，在岭南等地设郡。辽东以东，汉与卫氏朝鲜也因通使和边地纠纷开战，随后设郡。到了东汉，交趾的征氏起事使当地郡县一度失去控制。战后的统治仍取决于地方力量。',
        geography: '岭南的山岭、江河与海岸影响朝廷进入各地的方式。辽东以东的郡治也依托具体城邑，行政影响随距离而变化。',
        events: ['han-nanyue', 'han-wiman-joseon', 'trung-sisters-revolt'],
        people: ['han-wudi'],
        pairs: []
      },
      {
        id: 'xin-falls-eastern-han-rises', kind: 'main', scope: 'civil',
        date: '公元9—36年',
        title: '长安失守后，刘秀为什么从河北走向洛阳',
        summary: '王莽的新朝在改制反复和灾荒中受到各地反抗。新军在昆阳失利，反莽军进入长安，王莽被杀。更始帝并未稳住局势。受命赴河北的刘秀借当地官员、豪族和部众壮大，25年称帝，接收洛阳作为都城。赤眉投降之后，东汉又解决陇右和巴蜀的对手，直到36年成都归入东汉。',
        geography: '长安仍是关中的要地，刘秀的早期支持却集中在河北。洛阳可连接河北、中原与关中，也使东汉能继续向陇右和巴蜀调兵。',
        events: ['xin-han-civil-war'],
        people: [],
        pairs: [],
        detail: {
          stages: [
            { date: '9—23年', title: '新军在昆阳受挫，长安也未守住', text: '王莽多次更换货币，存世的货布、货泉可与《汉书》对照。政策变动又遇上灾荒，绿林和赤眉从不同地区起事。23年新军在昆阳败北，更始一方随后攻进长安。王莽已死，各地武装还在争谁能建立新朝廷。' },
            { date: '23—25年', title: '受命去河北的人另立朝廷', text: '刘秀奉更始命去河北，遇到王郎据邯郸称帝。冯异、邓禹等人与当地归附者提供兵员和粮食，刘秀才逐步站住脚。他在鄗地即位时，洛阳仍须争取。当年守将朱鲔归降，东汉朝廷随后进驻洛阳。' },
            { date: '27—36年', title: '赤眉降了，成都还有一个政权', text: '赤眉在关中难以久驻，在宜阳向刘秀投降。公孙述仍以成都为中心控制巴蜀，东汉等到陇右战事收束才集中兵力进蜀。36年成都失守后，洛阳的政令才重新跨到长江上游。' }
          ],
          sources: [
            ['中国国家博物馆藏王莽钱币', 'https://www.chnmuseum.cn/zp/zpml/hb/202008/t20200824_247119.shtml'],
            ['《汉书·王莽传》下', 'https://zh.wikisource.org/wiki/漢書/卷099下'],
            ['《后汉书·光武帝纪》上', 'https://zh.wikisource.org/wiki/後漢書/卷1上'],
            ['《后汉书·隗嚣公孙述列传》', 'https://zh.wikisource.org/wiki/後漢書/卷13']
          ],
          links: [
            ['《华夏兴衰更替》｜刘秀重建汉廷与东汉立国', '../transitions/index.html#guangwu-luoyang'],
            ['《华夏纪事》｜东汉重建与州郡崛起', '../index.html#chapter/research-eastern-han']
          ]
        }
      },
      {
        id: 'ban-chao-western-outposts', kind: 'main', scope: 'external',
        date: '73—107年',
        title: '班超为何在疏勒留下，东汉后来又为何撤出',
        summary: '班超随军出塞后奉命出使。西域各国有自己的盟友和对手，他曾奉诏东归，又因当地人挽留返回疏勒。91年东汉重新设置西域都护，班超驻龟兹。多年以后，他和妹妹班昭先后上书请归。继任后当地再生战事，107年东汉撤回当时的都护及部分屯田人员。',
        geography: '疏勒在塔里木盆地西缘，龟兹在北道，分驻两地有助于联络各国。内地援助仍要经过河西和漫长的绿洲通道。',
        events: ['eastern-han-northern-xiongnu'],
        people: [],
        pairs: [],
        detail: {
          stages: [
            { date: '73—76年', title: '班超离开疏勒后又掉头回去', text: '班超原随窦固出兵，随后奉命与西域诸国往来。都护陈睦被杀后，朝廷召班超回去。《后汉书》记于阗人挽留他，疏勒也担心失去支持。他最终返回疏勒，此后所能调度的力量仍依赖各国的选择。' },
            { date: '89—91年', title: '都护和长史分驻两地', text: '东汉同南匈奴等部众打击北匈奴。西域方面，班超凭地方合作和军事压力让龟兹等国接受汉廷安排。朝廷任他为都护，驻龟兹它乾城，徐幹驻疏勒。诸国仍有自己的首领，朝廷必须维持联络与供给。' },
            { date: '100—107年', title: '班昭上书，请朝廷召还兄长', text: '班超年老，写下“但愿生入玉门关”。班昭也上书，既想再见兄长，也担心他突然病倒无人接手。任尚接任后，西域再起冲突，东汉以地远难援为由撤回都护。先前的驻地此时已很难照旧维持。' }
          ],
          sources: [
            ['《后汉书·窦融列传》附窦固、窦宪', 'https://zh.wikisource.org/wiki/後漢書/卷23'],
            ['《后汉书·班超传》及班昭奏疏', 'https://zh.wikisource.org/wiki/後漢書/卷47'],
            ['《后汉书·西域传》', 'https://zh.wikisource.org/wiki/後漢書/卷88']
          ],
          links: [
            ['《华夏意难平》｜班超请归，班昭也向皇帝上书', '../yinanping/index.html#record-garrison-ban-chao-return'],
            ['《华夏兴衰更替》｜东汉重建西域联系', '../transitions/index.html#ban-chao-western-regions']
          ]
        }
      },
      {
        id: "yongchu-border-households", kind: 'closeup', scope: 'polity', date: "107—118年，后续至129年",
        title: "战事截断陇道，东汉边民怎样被迁走",
        summary: "征发、截道和败仗拖住东汉西北军费。朝廷保留凉州，却迁移部分边郡治所和住户。战事缓和后，返回旧县与恢复粮运用了更久。",
        geography: "陇右通向河西，三辅为关中腹地。地图点位显示区域，四郡的迁治地点与住户实际去向应分别查。",
        events: ["eastern-han-yongchu-frontier"], people: [], pairs: [],
        detail: {
          stages: [
            { date: "107—108年", title: "征发引起逃散，西行通信受阻", text: "部分归附羌人在赴西域途中逃散，遭追截和毁屋，随后数支力量结盟。关中通往陇右的道路受阻，西域都护又遭围攻。汉廷撤回都护，数次用兵也未能迅速恢复运输。" },
            { date: "110—111年", title: "朝廷没有弃州，四郡仍迁治", text: "虞诩以关中安全反对邓骘撤出凉州之议。次年，陇西治移襄武，安定移美阳，北地移池阳，上郡移衙。金城此前亦曾移治，西河一带也卷入战事，西河郡迁离石则是顺帝时的另一次迁治。" },
            { date: "内迁途中", title: "拆屋毁田，接收地还要筹粮", text: "《西羌传》记不愿离土的居民被毁去禾稼和屋舍，赶路时又遇旱蝗饥荒，有人死亡或沦为仆妾。接收地的住房和口粮如何分担，现存传文没有逐户账目。" },
            { date: "114—118年", title: "招抚与再战并行", text: "庞参曾招抚号多等，河西道一度打通。另一些部众继续作战。117—118年，零昌、狼莫相继被杀，联盟随之瓦解，其他边地的冲突此后仍有反复。" },
            { date: "124—129年", title: "先后还治、修驿与备粮", text: "陇西124年还治狄道。129年顺帝恢复安定、北地、上郡，遣官督促迁民回旧县，安排修城、整驿、复渠和屯田。诏令能说明复建项目，各家能否找回田宅仍不清楚。" },
          ],
          sources: [
            ["传世史书｜《后汉书·西羌传》：征发、四郡迁治、逃散与回迁","https://zh.wikisource.org/wiki/後漢書/卷87"],
            ["传世史书｜《后汉书·安帝纪》：战事、灾荒与朝廷诏令","https://zh.wikisource.org/wiki/後漢書/卷5#安帝"],
            ["传世史书｜《后汉书·虞诩传》：弃凉州之议与武都招还","https://zh.wikisource.org/wiki/後漢書/卷58#虞詡"],
            ["后出编年史｜《资治通鉴》卷五十：元初后期的战事与边郡还治","https://zh.wikisource.org/wiki/資治通鑑/卷050"],
            ["出土简牍｜中研院史语所藏居延汉简：边地屯戍、邮传与文书","https://wcd-ihp.ascdc.sinica.edu.tw/woodslip/index.php"],
            ["传世史书｜《后汉书·顺帝纪》：西河迁离石发生在永和年间","https://zh.wikisource.org/wiki/後漢書/卷6#順帝"],
          ],
          links: [["回到《华夏纪事》这一节点", "../index.html#story/qin-han-yongchu-relocation"]]
        }
      },
    ]
  },
  {
    id: 'division',
    title: '北方、江南与巴蜀怎样分合',
    overview: '东汉末年，军政权力转向地方，北方、江南和巴蜀形成各自的中心。西晋一度结束三国并立，宗室内战又使统一瓦解。此后，南北政权各自经历重组，直到北方再度归一，隋才有条件越过长江。',
    transition: '隋灭陈重建南北统一，接手了原先分属不同政权的土地和人口。隋唐的故事由此转向南北怎样相连，以及新王朝怎样同周边政权交往和交战。',
    stories: [
      {
        id: 'red-cliffs-and-jingzhou', kind: 'main', scope: 'polity',
        date: '184—208年',
        title: '曹军南下，孙刘为何在赤壁联手',
        summary: '黄巾起事和宫廷危机过后，朝廷越来越难约束地方军队。曹操在官渡打败袁绍，逐步取得北方优势，又南下接收荆州。刘备需要立足，孙权要保住江东，于是双方联合。诸葛亮参与联络，周瑜统军迎战，联军在赤壁挫败了南下的曹军。',
        geography: '荆州连接长江上下游，又有北接中原的通道。曹军从荆州逼近江东，江上的胜负决定孙、刘能否继续在南方立足。',
        events: ['yellow-turbans-han-crisis', 'guandu', 'red-cliffs'],
        people: ['cao-cao', 'sun-quan', 'liu-bei', 'zhou-yu', 'zhuge-liang'],
        pairs: ['red-cliffs-onstage']
      },
      {
        id: 'jingzhou-and-yiling', kind: 'closeup', scope: 'polity',
        date: '219—222年及其后',
        title: '赤壁之后，昔日盟友为什么又争起荆州',
        summary: '刘备和孙权先后扩张，都需要掌握长江中游。关羽北攻襄樊时，孙权一方由吕蒙等夺取江陵，关羽兵败身亡。刘备随后东征，却在夷陵败于陆逊，退到永安。蜀吴重开谈判，后来恢复结盟，共同牵制曹魏。',
        geography: '江陵衔接蜀地的上游和孙权的下游。控制这里关系到两家的防御与通行，也是联手抗曹之后仍难化解的分歧。',
        events: ['yiling-wu-shu'],
        people: ['guan-yu', 'lu-meng', 'sun-quan', 'liu-bei'],
        pairs: ['jingzhou-alliance-break', 'liu-bei-sun-quan-yiling'],
        detail: {
          stages: [
            { date: '219年', title: '关羽向北用兵，江陵却先易手', text: '关羽领兵攻襄樊时，孙权的部队由吕蒙等率领进入荆州。江陵守将麋芳交城。关羽从北边回撤时，已经失去原来的后方，后来被孙权一方俘杀。从此，孙权控制了江陵等长江中游据点。' },
            { date: '222年', title: '陆逊等到蜀军疲惫才接战', text: '吴将有人主张趁刘备刚来就迎击，陆逊见对方依山据险，决定先守。蜀军沿峡江推进，多处扎营，久攻未能打开局面。吴军转入反击后，刘备从夷陵退到永安。陆逊劝孙权暂缓追击，此时曹魏也准备向吴用兵。' },
            { date: '222年末及其后', title: '两家恢复往来，江陵仍在吴手里', text: '孙权遣使到白帝城求和，刘备也派人回访。刘备去世后，蜀汉又遣使维持与吴的关系。双方要继续应付曹魏，也都需要后方有喘息时间。重新来往并未使荆州回到战前的分布。' }
          ],
          sources: [
            ['《三国志·先主传》', 'https://zh.wikisource.org/wiki/三國志/卷32'],
            ['《三国志·吴主传》', 'https://zh.wikisource.org/wiki/三國志/卷47'],
            ['《三国志·吕蒙传》', 'https://zh.wikisource.org/wiki/三國志/卷54#呂蒙'],
            ['《三国志·陆逊传》', 'https://zh.wikisource.org/wiki/三國志/卷58']
          ],
          links: [
            ['《华夏兴衰更替》｜曹魏代汉，三方由割据走向立国', '../transitions/index.html#three-states-foundations'],
            ['《华夏纪事》｜魏蜀吴鼎立靠什么维系', '../index.html#chapter/research-three-kingdoms']
          ]
        }
      },
      {
        id: 'western-jin-unification-and-fall', kind: 'main', scope: 'mixed',
        date: '263—317年',
        title: '西晋刚完成统一，为什么很快失去北方',
        summary: '曹魏攻下成都，继起的西晋借北方和巴蜀的资源吞并东吴。统一之后，拥有军队的宗室诸王围绕朝廷发起内战。中央力量被消耗，北方又出现新的政权。洛阳和长安先后失守，晋室在建康立足，人口也在战乱中向江南迁移。',
        geography: '长江上游的巴蜀易手，改变了东吴面对的局势。西晋失去北方两座政治中心后，建康成为南迁政权与人口的新落脚点。',
        events: ['western-jin-unification', 'eight-princes', 'yongjia-western-jin-fall'],
        people: [],
        pairs: [],
        followups: ['eastern-jin-refugees-and-registers']
      },
      {
        id: 'eastern-jin-refugees-and-registers', kind: 'followup', scope: 'polity',
        date: '317—364年',
        title: '渡过长江的人，为什么在江南遇见了家乡的地名',
        summary: '洛阳、长安失守后，司马睿在建康立足。王导邀顾荣、贺循等江东人士参与政务，也有北来官员和居民在长江沿岸落脚。琅邪移民渡江后，朝廷以怀德县等建置管理迁来的人，后来又从江乘县划地设南琅邪郡和临沂县。人到了江南，旧籍贯仍有作用。随着借名设立的郡县越来越多，朝廷又要清查户口，厘清人住在哪里、由谁管理。',
        geography: '这里的南琅邪和临沂设在江南江乘一带，沿用北方地名。渡江路线、实际住处和登记归属分别要从渡口、地方史和户籍记载核对。',
        events: ['yongjia-western-jin-fall'],
        people: [],
        pairs: [],
        detail: {
          stages: [
            {date: '317—318年', title: '晋廷南渡以后，王导争取江东人一同办事', text: '司马睿先在江东出镇，西晋两京相继失守后，在建康称晋王并即帝位。王导早先已帮助他延揽顾荣、贺循等江东人士。南来官员带来旧朝的政务经验，新朝还要依靠江东地方的人力和物资。'},
            {date: '320年、335年', title: '先设怀德县，再从江乘划出土地', text: '《宋书·州郡志》追记，随司马睿渡江的琅邪人后来由怀德县等建置安置。咸康元年，朝廷在江乘划地设南琅邪郡，又分江乘地设置临沂县。从郡名可以认出迁来者的故乡，从划地记载才知道当地实际的辖区。'},
            {date: '364年', title: '庚戌年查户，朝廷要弄清人到底归谁管', text: '《晋书》记东晋朝廷在兴宁二年清查人户，史称庚戌制。北来居民按旧籍归属，有些地方的侨置机构也长期存在。清查让朝廷可以重新确认各地人户。每户的租役怎样改变，仍须查相应地区的记载。'}
          ],
          sources: [
            ['《晋书》卷六〈元帝纪〉', 'https://zh.wikisource.org/wiki/晉書/卷006'],
            ['《晋书》卷六十五〈王导传〉', 'https://zh.wikisource.org/wiki/晉書/卷065'],
            ['《宋书》卷三十五〈州郡志〉南琅邪太守条', 'https://zh.wikisource.org/wiki/宋書/卷35'],
            ['《晋书》卷八〈哀帝纪〉兴宁二年', 'https://zh.wikisource.org/wiki/晉書/卷008']
          ],
          links: [
            ['《华夏兴衰更替》｜两京失守以后，司马睿在江左接晋统', '../transitions/index.html#handover-western-to-eastern-jin'],
            ['《华夏纪事》｜东晋与十六国怎样维持各自的地方秩序', '../index.html#chapter/research-eastern-jin-and-sixteen']
          ]
        }
      },
      {
        id: 'huan-wen-and-luoyang', kind: 'main', scope: 'polity', date: '354—369年',
        title: '桓温一度收复洛阳，东晋为什么没能守住',
        summary: '桓温三次北伐。西攻前秦时补给难继，长安未下。东进洛阳时，他击退围城的姚襄，周成随后献城。东晋维持数年后再失洛阳，桓温更晚一次攻前燕，在枋头附近转为败退。',
        geography: '洛阳扼中原交通，长安是关中中心。枋头在黄河北面，桓温第三次出兵原赖水路维持运输，河道和粮运会直接影响撤兵。',
        events: ['huan-wen-northern-expeditions'], people: [], pairs: [], followups: ['liu-yu-from-guanggu-to-changan'],
        detail: {
          stages: [
            {date: '354年', title: '桓温入关中而未取长安', text: '桓温率东晋军进攻前秦，军至灞上，仍无法一直从当地取得粮食。前秦保住长安，晋军最后退回。'},
            {date: '356—365年', title: '洛阳易手，东晋只有数年站稳城中', text: '后赵瓦解后的洛阳由周成据守，姚襄围城。桓温击败姚襄，周成出降，东晋接管洛阳。365年前燕取得洛阳，驻留与控制随之再变。'},
            {date: '369年', title: '未进邺城，反从枋头一路退回', text: '桓温再次北伐，军至枋头。前燕部署慕容垂等阻击，前秦也参与支援，晋军受粮运所困，撤退时又遭追击。东晋此次未能取得新的长期据点。'},
          ],
          sources: [['《晋书》卷九十八〈桓温传〉· 三次北征', 'https://zh.wikisource.org/wiki/晉書/卷098'], ['《资治通鉴》卷一百· 东晋收复洛阳', 'https://zh.wikisource.org/wiki/資治通鑑/卷100'], ['《资治通鉴》卷一百零一· 前燕夺取洛阳', 'https://zh.wikisource.org/wiki/資治通鑑/卷101'], ['《资治通鉴》卷一百零二· 枋头战事', 'https://zh.wikisource.org/wiki/資治通鑑/卷102']],
          links: [['356年洛阳易手的地点对照', '#event/huan-wen-northern-expeditions/compare']],
        },
      },
      {
        id: 'south-north-reunification', kind: 'main', scope: 'polity',
        date: '383—589年',
        title: '南北各自重组，隋怎样结束政权并立',
        summary: '前秦试图南下，在淝水战败后迅速瓦解。北魏后来整合北方，又因军镇起事与内部争斗而分裂。江南也经历侯景之乱和梁陈更替。北周吞并北齐后，隋接手这个更稳固的北方，再渡长江灭陈，结束南北政权并立。',
        geography: '淮河与长江是南北交锋反复经过的地带。北方重新合并后，北朝军政资源得以汇集，沿江各处的力量对比也随之改变。',
        events: ['fei-river', 'northern-wei-unification', 'six-garrisons-wei-division', 'hou-jing-rebellion', 'northern-zhou-conquers-qi', 'sui-chen'],
        people: ['xie-an', 'fu-jian'],
        pairs: ['fei-river-decisions']
      },
      {
        id: 'liu-yu-from-guanggu-to-changan', kind: 'closeup', scope: 'polity', date: '409—418年',
        title: '刘裕两次北伐，为什么青州保住了、长安却再易手',
        summary: '刘裕先取南燕都城广固，几年后再取后秦的洛阳、长安。回到南方主持朝政时，他留下年轻的儿子刘义真镇守关中。将领失和、主力陆续撤离，赫连勃勃所部进占长安。青州的接管与关中的一度占驻留下不同结果。',
        geography: '广固近今山东青州，洛阳和长安分别在中原和关中。刘裕北返或南撤的兵粮与留守安排，关系到东晋南方政权能维持哪些北部据点。',
        events: ['liu-yu-northern-expeditions'], people: [], pairs: [],
        detail: {
          stages: [
            {date: '409—410年', title: '广固被围后，南燕覆亡', text: '刘裕北伐南燕，越大岘后在临朐迎战，继而围攻广固。410年南燕都城广固陷落，慕容超被俘。青州随后列入东晋的军政安排。'},
            {date: '416—417年', title: '沿黄河和关中通道进军，两座旧都易手', text: '淝水以后，北方各政权之间的关系仍在变化。后秦内部因姚兴去世而失和，刘裕分兵进取洛阳，再夺长安。后秦政权结束，东晋在关中留下军队。'},
            {date: '418年', title: '主力南返后，胡夏取得长安', text: '刘裕南返，留镇将领发生内部冲突。东晋撤出关中的行动遭赫连勃勃所部截击，长安转归胡夏。西行取得的最大成果只维持了很短时间。'},
          ],
          sources: [['《宋书》卷一〈武帝纪上〉· 征南燕、后秦', 'https://zh.wikisource.org/wiki/宋書/卷1'], ['《资治通鉴》卷一百一十八· 长安易手与胡夏进取', 'https://zh.wikisource.org/wiki/資治通鑑/卷118']],
          links: [['广固、洛阳、长安的前后对照', '#event/liu-yu-northern-expeditions/compare']],
        },
      },
      {
        id: 'northern-wei-rouran-and-six-garrisons', kind: 'closeup', scope: 'mixed', date: '429—535年',
        title: '守草原的六镇，为什么后来冲击了北魏朝廷',
        summary: '北魏以平城为都时，北边常与柔然交战，军镇负责防护北部通道。迁都洛阳后，边镇仍须防守，镇民却更难入仕、安家，饥荒和征发又加重生计压力。破六韩拔陵等起事后，柔然首领阿那瓌一度助魏出兵。镇民外迁、河北再起兵争，最终与朝廷内斗合成分裂。',
        geography: '北部军镇沿草原与农耕区交接地带分布，平城在今山西大同。沃野镇址仍有不同考订。迁都后洛阳远离军镇，部分镇户在动乱中被迁往河北。',
        events: ['northern-wei-unification', 'six-garrisons-wei-division'], people: [], pairs: [],
        detail: {
          stages: [
            {date: '429年及其后', title: '北魏一面北击柔然，一面靠军镇维持平城附近防线', text: '北魏太武帝出塞进攻柔然，柔然部众散徙，魏军随后还师。平城附近的军镇维系草原与华北边缘的驻防。双方随后仍有冲突和接触，柔然政权继续存在。'},
            {date: '迁洛后至525年', title: '迁都改变了镇民处境，军镇动乱又引入柔然', text: '北魏迁都洛阳后，北边军镇仍承担防务。广阳王元深在奏议中追述镇户地位下降和任官受限。六镇起事后，柔然阿那瓌应北魏请求出兵，破六韩拔陵所部被击败，一些镇民转入河北。'},
            {date: '528—535年', title: '边地动员延续到河北和关中，北魏最终分裂', text: '军镇起事被压制后，以镇民和地方武装为基础的各支力量继续争斗。尔朱荣卷入中央权争，后来高欢、宇文泰分别掌握东部与关中的资源，东魏在邺立足，西魏以长安为都。'},
          ],
          sources: [['《魏书》卷四上〈世祖纪〉· 429年北击柔然', 'https://zh.wikisource.org/wiki/魏書/卷4上'], ['《魏书》卷一百零三· 柔然与北魏的攻守、交涉', 'https://zh.wikisource.org/wiki/魏書/卷103'], ['《资治通鉴》卷一百五十· 元深论镇户地位与六镇变局', 'https://ctext.org/wiki.pl?chapter=67612&if=gb']],
          links: [['定位沃野镇、洛阳与邺', '#event/six-garrisons-wei-division']],
        },
      }
    ]
  }
]);
