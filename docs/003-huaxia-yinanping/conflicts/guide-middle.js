window.ConflictAtlas.guides.push(...[
  {
    id: 'sui-tang',
    title: '从南北统一到地方军镇掌权',
    overview: '隋重新统合南北，唐接过统一后的州县和交通网络，也接过了与周边政权往来的难题。边疆驻军使朝廷能够远距离调兵，却也让将领掌握地方军政。安史之乱迫使唐廷依靠这些地方力量自救，此后朝廷与军镇的关系逐渐改变。',
    transition: '晚唐以来掌兵的军镇在五代继续争夺中原，契丹也介入了这场竞争。燕云归辽后，下一代统一中原的北宋面对的是一个已经改变的北方格局。',
    stories: [
      {
        id: 'sui-unity-and-fall', kind: 'main', scope: 'mixed', date: '588—628年',
        title: '隋渡江统一，远征却遇到了难题',
        summary: '杨坚承接北周在北方的统治，调兵渡江攻下建康，南北重新归于同一朝廷。隋后来反复远征高句丽，漫长补给线和对手的抵抗拖住了军队。征发与国内动荡相互加剧，隋末群雄并起，李渊从太原进入关中，唐陆续接收各地。',
        geography: '长江一度是划分南北政权的屏障。到了辽东，军队必须远离原有粮运网络，攻下一城也难以长期维持占领。',
        events: ['sui-chen', 'sui-goguryeo', 'tang-unification'],
        people: ['tang-taizong'], pairs: []
      },
      {
        id: 'tang-border-alliances', kind: 'main', scope: 'polity', date: '626—692年',
        title: '唐的边疆随着盟友与通道而改变',
        summary: '唐初在北方先与东突厥议和，后来借汗国内部分化取得军事优势。东北的结果又不同，唐与新罗联手灭百济、高句丽，随后因旧地归属转为交战。西北的唐与吐蕃也反复争夺青海和安西据点，各方进退随战场和盟友而变。',
        geography: '草原的部众归属、辽东与半岛的城池、安西的绿洲和道路，各自决定了军队在哪里能得到补给和长期驻留。',
        events: ['tang-eastern-turk', 'tang-korean-peninsula', 'tang-tubo-anxi', 'tang-songzhou-638'],
        followups: ['tang-qinghai-and-gaochang', 'tang-silla-alliance-and-break'],
        people: ['tang-taizong', 'li-jing-tang', 'songtsen-gampo'], pairs: ['taizong-and-songtsen']
      },
      {
        id: 'tang-qinghai-and-gaochang', kind: 'closeup', scope: 'polity', date: '634—640年',
        title: '同在西北得胜，唐为何在青海扶立新王、在高昌派官置州',
        summary: '李靖出征吐谷浑后，伏允败亡，唐廷扶立吐谷浑王族继承当地政权。几年后侯君集出征高昌，高昌国王出降，唐在其旧地设置西州、庭州等州县。青海的册封与吐鲁番的置州，带来不同的驻地和治理安排。',
        geography: '吐谷浑经营青海湖周边，鄯州一带临近河湟通道。高昌城在吐鲁番盆地，西州、庭州所处的天山南北通道关系到商旅和向西用兵。',
        events: ['tang-tuyuhun-war', 'tang-gaochang-war'], people: ['tang-taizong', 'li-jing-tang'], pairs: [],
        detail: {
          stages: [
            {date: '634—635年', title: '伏允败亡后，吐谷浑王族仍主持当地事务', text: '边境冲突后，唐太宗命李靖率军出战。伏允失去支持、逃亡后身死。唐承认慕容顺，后来又支持诺曷钵继位。青海湖周边仍由吐谷浑王族治理，唐廷借册封和援助改变双方关系。'},
            {date: '639—640年', title: '高昌开城，唐廷将驻军与州县设在当地', text: '高昌与唐及周围势力的关系恶化后，唐遣侯君集出兵。麴文泰去世，继任的麴智盛开城归降。唐廷在高昌旧地设置西州，在北面设庭州，并在此阶段建立安西都护府。此后安西治所还随西域局势调整。'},
          ],
          sources: [['《资治通鉴》卷一九四· 吐谷浑之战与继立', 'https://zh.wikisource.org/wiki/資治通鑑/卷194'], ['《资治通鉴》卷一九五· 高昌开城及战后设州', 'https://zh.wikisource.org/wiki/資治通鑑/卷195'], ['《旧唐书》卷一九八· 高昌、吐谷浑两传', 'https://zh.wikisource.org/wiki/舊唐書_(四庫全書本)/卷198']],
          links: [['青海湖与鄯州的控制对照', '#event/tang-tuyuhun-war/compare'], ['高昌旧城、西州与庭州的变化', '#event/tang-gaochang-war/compare']],
        },
      },
      {
        id: 'tang-silla-alliance-and-break', kind: 'closeup', scope: 'polity', date: '660—677年',
        title: '一起攻下百济和高句丽后，唐与新罗为什么又开战',
        summary: '新罗武烈王金春秋向唐求援，双方合攻百济。百济旧部迎扶余丰回国，倭国出兵助其复国。唐与新罗稳住百济战局，又在668年合攻高句丽。两国覆亡后，唐高宗留军设官，新罗文武王金法敏接纳高句丽旧部并进取百济故地。联盟转为战争，旧都、驻军和地方官的归属随之改变。',
        geography: '泗沘在今扶余，是百济旧都。熊津在今公州，是争夺中的驻军据点。平壤是唐安东都护府最初的治所，676年开始向辽东迁移。可沿城池观察控制变化，双方实际势力范围须结合各地的史料判断。',
        events: ['tang-korean-peninsula'], people: [], pairs: [],
        detail: {
          stages: [
            { date: '660—663年', title: '百济都城失守，旧部仍从海上求援', text: '苏定方率唐军渡海，新罗军由陆路进攻，660年攻下百济都城泗沘。百济旧部鬼室福信拥立从倭国回来的扶余丰，围攻唐军驻地，倭国也发兵助战。唐将刘仁愿、刘仁轨留守，新罗参与解围和运粮。663年，刘仁轨等率唐军在白江口击败倭国援军，百济复国行动失去主要的海上支援。' },
            { date: '665—670年', title: '盟友还在并肩作战，已经各自安排旧地', text: '唐授百济旧太子扶余隆熊津都督，继续驻军。665年，唐使刘仁愿促成扶余隆与新罗文武王在熊津会盟。高句丽在泉盖苏文死后发生内争，其长子泉男生降唐。668年，李勣所率唐军与新罗军合攻高句丽，平壤失守，唐在城中设安东都护府。670年，新罗接纳高句丽旧部安胜，安置于金马渚（今益山一带），并封他为高句丽王。' },
            { date: '671—677年', title: '新罗在百济故地设州，唐的官署北迁', text: '671年，唐将薛仁贵与新罗文武王往来书信，各自陈述对联盟约定与旧地的主张。《三国史记》同年记新罗在泗沘一带设所夫里州，任命当地长官，并记676年两军在伎伐浦交战。唐于676年把安东都护府从平壤迁到辽东郡故城，677年再迁新城。熊津都督府也在这一时期迁至辽东建安故城。唐继续经营辽东，新罗把百济故地多处纳入本国州县。' },
          ],
          sources: [
            ['《旧唐书》卷八十四〈刘仁轨传〉｜百济战事与唐军驻守', 'https://zh.wikisource.org/wiki/舊唐書/卷84#劉仁軌'],
            ['《旧唐书》卷一九九上〈高丽传〉｜高句丽内争与平壤失守', 'https://zh.wikisource.org/wiki/舊唐書/卷199上'],
            ['《三国史记》卷六〈新罗本纪〉｜熊津会盟与平壤之战', 'https://zh.wikisource.org/wiki/三國史記/卷06'],
            ['《三国史记》卷七〈新罗本纪〉｜安胜、往来书信及所夫里州', 'https://zh.wikisource.org/wiki/三國史記/卷07'],
            ['《旧唐书》卷三十九〈地理志〉｜安东都护府迁治', 'https://zh.wikisource.org/wiki/舊唐書/卷39#安東都護府'],
            ['高丹丹《熊津都督府始末》｜熊津建置、迁治及唐罗争端', 'https://ccj.pku.edu.cn/article/info?id=312603733'],
          ],
          links: [
            ['泗沘、熊津与平壤的驻地和迁治对照', '#event/tang-korean-peninsula/compare'],
            ['《华夏兴衰更替》｜唐与新罗先合攻，战后争夺半岛州县', '../transitions/index.html#tang-gaozong-korean-frontier']
          ],
        },
      },
      {
        id: 'talas-and-the-western-oases', kind: 'closeup', scope: 'external', date: '750—751年',
        title: '高仙芝败于怛罗斯，安西的驻军后来怎样',
        summary: '唐将高仙芝先攻中亚的石国，引起当地诸势力重新选择盟友。阿拔斯王朝的军队随后与唐军交战，葛逻禄部众在战中倒向唐的对手。唐军战败撤走，安西其他驻地继续运作。几年后唐朝内乱、河陇交通受阻，西域的后续变化在另一条时间线上展开。',
        geography: '石国约在今天塔什干绿洲一带。怛罗斯河谷约在今哈萨克斯坦塔拉兹周边。唐安西的龟兹治所位于两地以东，和怛罗斯战场相距甚远。',
        events: ['talas-battle'], people: [], pairs: [], followups: ['an-shi-and-frontier'],
        detail: {
          stages: [
            {date: '750年', title: '攻石国把一场地方危机扩成多方争斗', text: '高仙芝出兵取得石国，国王被送往唐廷。石国王子转而寻求援助，中亚各地对唐、阿拔斯方面的关系随之变化。'},
            {date: '751年', title: '败军退回，龟兹等驻地仍在唐军手中', text: '双方在怛罗斯一带交战。《资治通鉴》记葛逻禄部众在交战时反唐，唐军败退。兵力、损失等数字需要对读。安西都护府及其驻地继续存在，唐在河西连遭冲击后的困难另有经过。'},
          ],
          sources: [['《旧唐书》卷一零四〈高仙芝传〉· 石国与怛罗斯前后', 'https://zh.wikisource.org/wiki/舊唐書/卷104'], ['《资治通鉴》卷二一六· 石国、葛逻禄及唐军败退', 'https://zh.wikisource.org/wiki/資治通鑑/卷216']],
          links: [['定位怛罗斯、石国与龟兹', '#event/talas-battle']],
        },
      },
      {
        id: 'an-shi-and-frontier', kind: 'main', scope: 'mixed', date: '755—763年及其后',
        title: '唐收回两京，地方军权却留了下来',
        summary: '安禄山凭借手中的边镇军队起兵，洛阳、长安相继失守。唐廷依靠地方军队、江淮财赋和回纥援军收复两京，战后仍让部分降将掌握地方兵权。西北兵力在战乱中内调，吐蕃也趁势控制了河陇多处。',
        geography: '范阳与两京之间牵动北方的兵力，江淮的粮税维持唐廷。西北守军回援后，河西走廊的交通据点也随之易手。',
        events: ['an-shi', 'hexilongyou-guiyi'],
        followups: ['shazhou-guiyi-reconnects'],
        people: ['an-lushan', 'yan-zhenqing', 'guo-ziyi'], pairs: ['an-lushan-tang-resistance'],
        detail: {
          stages: [
            {date: '755—756年', title: '范阳军队南下，洛阳与长安相继失守', text: '安禄山在范阳起兵，沿河北通道南下，进占洛阳。唐军据潼关阻挡，后来奉诏出关交战失利，长安随之陷落。玄宗入蜀，肃宗在灵武即位，朝廷靠尚能调动的地方军队重新组织力量。'},
            {date: '757年', title: '睢阳在江淮北面坚守，围城最终断粮', text: '张巡、许远守睢阳，牵制了从河南南下的叛军。江淮财赋继续支撑唐廷，水陆运道的存续关系到持久作战。城内长期缺粮，军民付出沉重代价，外援未能及时解围，睢阳最终失守。'},
            {date: '757—763年', title: '回纥助战收复两京，河北降将仍掌地方兵力', text: '郭子仪等与回纥援军收复长安、洛阳。叛乱此后仍延续数年，史朝义败亡后，唐廷让田承嗣、李宝臣等降将继续统辖部分河北军镇。两京重新由唐廷掌握，地方兵权和财赋仍须通过军镇调度。'},
            {date: '战乱中及其后', title: '西北守军入援，河陇多座城州陆续易手', text: '唐廷从河西、陇右等地调兵东援，吐蕃利用守备削弱逐步扩展。763年吐蕃还曾入长安，短期驻留后退出。河陇多地的长期易手另有各自时间，沙州与归义军的故事接着说明河西后来怎样重新联络唐廷。'}
          ],
          sources: [['《资治通鉴》卷二一七·范阳起兵', 'https://zh.wikisource.org/wiki/資治通鑑/卷217'], ['《资治通鉴》卷二二〇·睢阳、回纥援军与收复两京', 'https://zh.wikisource.org/wiki/資治通鑑/卷220'], ['《资治通鉴》卷二二二·降将任命与吐蕃进入长安', 'https://zh.wikisource.org/wiki/資治通鑑/卷222'], ['敦煌研究院·第156窟与河西守军东调后局势', 'https://www.dha.ac.cn/info/1425/3631.htm']],
          links: [['洛阳、长安等要地控制对照', '#event/an-shi/compare'], ['沙州与归义军的后续故事', '#story/shazhou-guiyi-reconnects']]
        }
      },
      {
        id: 'jingyuan-and-fengtian', kind: 'closeup', scope: 'civil', date: '783—784年',
        title: '援军途经长安，唐德宗为何反被赶出京城',
        summary: '唐德宗想收回地方节度使的权力，各地战事却让中央更依赖外镇调来的军队。赴援的泾原军经过长安时因犒赏不足兵变，转而拥立朱泚，德宗只得避往奉天。勤王将领李怀光解围后又与朝廷决裂，德宗再走梁州。李晟等最终收复长安，河北若干藩镇则经过赦免恢复与朝廷的名义关系，继续掌握地方兵权。',
        geography: '奉天在长安西北，梁州在秦岭以南。德宗先在关中依靠县城和援军保住朝廷，再退到汉中，直到唐军夺回长安。',
        events: ['jingyuan-mutiny'], people: ['yan-zhenqing'], pairs: [],
        detail: {
          stages: [
            { date: '783年', title: '赴援路上发生兵变', text: '朝廷遣颜真卿赴许州劝谕李希烈，李希烈把他扣下。后来赴援襄城的泾原军经过长安，士卒不满犒赏而哗变。京城守兵无力阻挡，德宗出走，变兵转头迎朱泚主持局势。' },
            { date: '783年', title: '城里先等到一封军报', text: '朱泚围困奉天，守军缺粮，来援的部队一时进不了城。《资治通鉴》记李怀光部将张韶冒险把消息带到城下，守兵用绳把他拉上城墙。军报让困守的人知道援兵正在赶来，随后李怀光率军解围。' },
            { date: '784年', title: '收复长安仍要同外镇交涉', text: '陆贽为德宗起草大赦诏，列出连年征调给民户带来的负担，并赦免一批起兵的藩镇。李怀光与朝廷失和后，德宗又退到梁州。李晟等夺回长安，朝廷得以重返京师，地方兵权仍由多方掌握。' },
          ],
          sources: [
            ['《资治通鉴》卷二二八 · 泾原兵变', 'https://zh.wikisource.org/zh-hans/資治通鑑/卷228'],
            ['《资治通鉴》卷二二九 · 奉天围城', 'https://zh.wikisource.org/zh-hans/資治通鑑/卷229'],
            ['陆贽《奉天改元大赦制》', 'https://zh.wikisource.org/zh-hant/奉天改元大赦制'],
            ['《资治通鉴》卷二三一 · 李晟收复长安', 'https://zh.wikisource.org/zh-hans/資治通鑑/卷231'],
          ],
          links: [['《华夏意难平》· 奉天城内的守军和居民', '../yinanping/index.html#record-guard-medieval-fengtian']],
        },
      },
      {
        id: 'shazhou-guiyi-reconnects', kind: 'followup', scope: 'polity', date: '848—851年',
        title: '沙州换了守军以后，张议潮怎样把消息送回长安',
        summary: '安史之乱使唐朝从西北抽回部分守军。此后吐蕃逐步控制河西多处，沙州在地方政局变化中由吐蕃管辖。9世纪中叶吐蕃内部发生分裂，张议潮在沙州发起行动，又派人向唐廷奏报。851年唐朝设置归义军，任命张议潮为节度使。朝廷的任命恢复了政治联系，当地城池与道路则由归义军继续经营。',
        geography: '沙州即今敦煌，居河西走廊西端。往来长安须经过多处州城和关隘。能把消息送到朝廷，与能长期维持沿途交通是两件须分别核对的事。',
        events: ['hexilongyou-guiyi'], people: ['zhang-yichao'], pairs: [],
        detail: {
          stages: [
            {date: '848年', title: '张议潮先在沙州改变地方防务', text: '河西各州较早已陆续转入吐蕃控制。吐蕃内部出现争斗后，张议潮在沙州组织当地力量，改变城内的驻军状态。这个转折先发生在沙州，附近州城的易手有各自的时点。'},
            {date: '851年', title: '使者把州图送入长安，唐廷给了任命', text: '史书记载张议潮遣人赴朝奏报，并呈送州图。唐廷设置归义军，任命他为节度使。任命写下了双方的官职和名分，驻军、运输和地方政务仍要由河西当地力量维持。'},
            {date: '归义军时期', title: '第156窟的壁画怎样纪念张议潮', text: '莫高窟第156窟保留张议潮统军出行图。画中仪仗和出行队列表现当时地方军政人物的地位，也留下归义军怎样记述自己的线索。沿线每座州城的控制变化，还须同标明地点和时间的文字材料核对。'}
          ],
          sources: [
            ['《旧唐书》卷一九六下〈吐蕃传下〉', 'https://zh.wikisource.org/wiki/舊唐書/卷196下'],
            ['敦煌研究院｜莫高窟第156窟', 'https://www.dha.ac.cn/info/1425/3631.htm']
          ],
          links: [['《中国疆域变迁》｜唐与西北诸政权', '../geography/index.html#chapter/tang-west']]
        }
      },
      {
        id: 'late-tang-and-yan-yun', kind: 'main', scope: 'mixed', date: '875—947年',
        title: '晚唐军镇争位，契丹进入中原政治',
        summary: '黄巢起事冲击唐廷，平乱和后续战争又让地方军镇积累兵员与地盘。唐亡后，中原数次改朝，周边政权也能左右胜负。石敬瑭借契丹支持建立后晋，以燕云地区为代价。后晋灭亡后，契丹虽撤离开封，燕云多数地区仍归辽。',
        geography: '燕云的城镇和山口连着长城内外。地区归属一变，中原政权和北方政权接触的地带也随之改变。',
        events: ['huang-chao', 'yan-yun'], people: [], pairs: [],
        followups: ['liao-balhae-and-dongdan', 'later-jin-and-kaifeng-after-khitan', 'later-zhou-huainan-settlement']
      },
      {
        id: 'liao-balhae-and-dongdan', kind: 'closeup', scope: 'polity', date: '925—928年',
        title: '契丹攻下渤海旧都后，为什么还设东丹国',
        summary: '耶律阿保机取得渤海的西部据点扶余城，随后进抵忽汗城。渤海王降后，契丹设东丹国，令耶律倍主政，并在后续调整中迁徙部分当地居民。攻下都城和改组地方政务发生在不同阶段。',
        geography: '扶余城通常定位在今吉林农安一带，忽汗城对应今黑龙江宁安渤海上京遗址。东丹后续迁徙指向辽东的东平郡，应与出兵和夺都的方向分读。',
        events: ['liao-conquest-of-balhae'], people: [], pairs: [],
        detail: {
          stages: [
            {date: '925年底—926年', title: '扶余城易手，渤海旧都随即失去屏障', text: '契丹从渤海西面进攻，先取得扶余城，再围忽汗城。渤海王大諲譔投降后，原有国王和军政中心由契丹接手。各州府的控制并未都在同一天改变。'},
            {date: '926—928年', title: '东丹延用部分旧官，随后又有迁民', text: '契丹在渤海故地设东丹，令耶律倍主事。“天福城”是《辽史》所记忽汗城改名。928年前后，东丹部分人口被迁往辽东，旧地和移入地区的治理各自变化。'},
          ],
          sources: [['《辽史》卷二〈太祖纪下〉· 取扶余和忽汗、设东丹', 'https://zh.wikisource.org/wiki/遼史/卷2'], ['《辽史》卷三〈太宗纪上〉· 东丹迁民与统治调整', 'https://zh.wikisource.org/wiki/遼史/卷3']],
          links: [['渤海扶余城及忽汗城的易手对照', '#event/liao-conquest-of-balhae/compare']],
        },
      },
      {
        id: 'later-jin-and-kaifeng-after-khitan', kind: 'closeup', scope: 'polity', date: '944—951年',
        title: '后晋怎样抵抗契丹，契丹撤出开封后又是谁掌权',
        summary: '石敬瑭之后，后晋与契丹从此前的依附关系走向交战。后晋在白团卫村、阳城等处仍能抵抗，后来其北线主力降辽。契丹进入开封又北撤，后汉刘知远从河东入主中原。数年后郭威起兵，开封再换统治者。',
        geography: '澶州、阳城各在北军南下与后晋守军调度的通道上。开封易手时，中原各镇仍有各自兵力，后来河东和邺都的军队又能影响都城。',
        events: ['yan-yun','guo-wei-later-zhou'], people: [], pairs: [], followups: ['later-zhou-reclaims-the-passes'],
        detail: {
          stages: [
            {date: '944—945年', title: '交战初年，后晋仍能在北面击退契丹军', text: '石重贵与契丹关系破裂后，契丹军南下，后晋集中军队到澶州等地抵御。次年，双方又在阳城白团卫村一带交战，契丹军一度退去。'},
            {date: '946—947年', title: '从北线主力投降到都城短期被占', text: '后晋主力在中渡桥一带被围，杜重威领军投降，契丹遂进开封。耶律德光北撤途中去世。刘知远从河东南下，以开封为中心建立后汉的统治。燕云多数地区仍由契丹控制。'},
            {date: '950—951年', title: '后汉军政危机再起，郭威从邺都起兵', text: '后汉朝廷与掌兵大臣冲突，正在北面领兵的郭威转而南下进入开封，之后建立后周。契丹撤离后留下的是短暂的中原新政权，守边和军权问题仍持续。'},
          ],
          sources: [['《资治通鉴》卷二八四· 后晋与契丹战于澶州、阳城', 'https://zh.wikisource.org/wiki/資治通鑑/卷284'], ['《资治通鉴》卷二八五· 杜重威降与后晋覆亡', 'https://zh.wikisource.org/wiki/資治通鑑/卷285'], ['《资治通鉴》卷二八六· 契丹入开封、北撤及刘知远进京', 'https://zh.wikisource.org/wiki/資治通鑑/卷286'], ['《资治通鉴》卷二八九· 郭威入开封', 'https://zh.wikisource.org/wiki/資治通鑑/卷289']],
          links: [['定位后晋时期燕云与开封的易手', '#event/yan-yun'], ['开封与邺都的后汉、后周易代对照', '#event/guo-wei-later-zhou/compare']],
        },
      },
      {
        id: 'later-zhou-huainan-settlement', kind: 'main', scope: 'polity', date: '955—958年',
        title: '柴荣三征淮南，李璟交出江北州县',
        summary: '后周一度攻取扬州，又撤兵回攻寿州。南唐援军战败，周军缴获船只和粮械。等到周军再推进至长江北岸，李璟派陈觉议和，以交出江北州县换取停战。',
        geography: '从淮河边的寿州、滁州和扬州看起，再顺江北看楚州、庐州。958年和议约定以长江为界，金陵仍由南唐控制。',
        events: ['later-zhou-southern-tang-war', 'guo-wei-later-zhou'], people: ['chai-rong', 'li-jing'], pairs: ['chai-rong-li-jing-huainan'],
        followups: ['early-song-southern-sequence'],
        detail: {
          stages: [
            { date: '955年底—956年', title: '后周一度取得扬州，又撤向寿州', text: '周军发兵攻南唐，柴荣随后亲征，南唐守将刘仁赡在寿州坚持。周军一度占扬州，但南唐反攻，地方居民也因周军掳掠结寨自保。向训封存府库，移交扬州当地官吏后撤军，与滁州撤出的周军集中围攻寿州。' },
            { date: '957年', title: '援军兵败，寿州转由后周驻守', text: '柴荣击破南唐在紫金山一带的援军，夺得船只和粮械。刘仁赡病重，监军周廷构等以他的名义上表献城。寿州失守以后，后周得以再向楚州及长江北岸推进。' },
            { date: '958年', title: '陈觉请和，江北十四州由后周控制', text: '后周攻克楚州，重驻扬州，并疏通水道，把淮河的战舰开进长江。庐、舒、蕲、黄四州列入献地文书，舒州另有周军攻城记载。后周合计取得的十四州、六十县也包括早先攻取之地。柴荣令沿江各路军队罢归，待庐、蕲、黄三处的南唐将士及家属撤离，再由后周接城。' },
          ],
          sources: [
            ['《资治通鉴》卷二百九十三｜扬州撤军、紫金山之战与寿州受降', 'https://zh.wikisource.org/wiki/資治通鑑/卷293'],
            ['《资治通鉴》卷二百九十四｜献地、江界与撤军交城安排', 'https://zh.wikisource.org/wiki/資治通鑑/卷294'],
            ['复旦大学中国历史地理研究所｜泰州沿革与958年静海军建置', 'https://tgaz.fudan.edu.cn/tgaz/placename/hvd_33381'],
          ],
          links: [
            ['寿州、扬州与江北和议的三阶段对照', '#event/later-zhou-southern-tang-war/compare'],
            ['《华夏兴衰更替》· 柴荣接收江北以后怎样恢复水运', '../transitions/index.html#chai-rong-huai-river']
          ],
        }
      },
      {
        id: 'later-zhou-reclaims-the-passes', kind: 'closeup', scope: 'polity', date: '959年',
        title: '柴荣取了瀛莫和两处关城，为什么没有进幽州',
        summary: '淮南战事结束后，后周沿河北水陆通道北进。瀛、莫二州和若干关城转归后周，瓦桥、益津随后置雄州、霸州。柴荣因病回师，幽州仍由契丹掌握。次年北宋接手的是已经局部变动的边防。',
        geography: '瀛州约在今河北河间，莫州故城约在今任丘北部。瓦桥关是后来雄州的治地，益津关接近今霸州。选择水道和关城，关系到中原军队能否把所得城州守住。',
        events: ['later-zhou-northern-campaign'], people: [], pairs: [], followups: ['song-liao-from-war-to-treaty'],
        detail: {
          stages: [
            {date: '959年春夏', title: '从沧州整修通路，关城与州城先后归降', text: '柴荣亲征，韩通率先整治从沧州入境的水道。周军水陆并进，益津关、瓦桥关与瀛、莫二州相继归周。淤口关在《新五代史》相关记载中亦属本役所取，取得时日有待核对。'},
            {date: '959年夏', title: '幽州失去部分南面据点，后周仍未进城', text: '柴荣患病回师，周设置雄州、霸州来管辖新得的关城和相关地区。幽州仍由契丹治理，战场所得诸点随后成为北宋防守和向北推进的出发条件。'},
          ],
          sources: [['《资治通鉴》卷二九四· 显德六年北征及置雄、霸州', 'https://zh.wikisource.org/wiki/資治通鑑/卷294'], ['识典古籍所收〈世宗北伐次第〉· 北征通路与两关易手', 'https://www.shidianguji.com/zh/mid-page/7439098633489973299']],
          links: [['瀛、莫二州及关城的控制对照', '#event/later-zhou-northern-campaign/compare']],
        },
      },
    ]
  },
  {
    id: 'song-era',
    title: '多个政权并立，边界随战争与和议改变',
    overview: '宋、辽、西夏、金是先后并立的历史政权，各有政治中心和治理范围。北宋整合中原后，仍要与北方和西北的邻国交战、谈判。金兴起后改变了旧有联盟，宋廷南迁。蒙古扩大控制时，各方的关系与边界再次重组。',
    transition: '元结束南北并立以后，地方武装仍能在财政困难与起事中崛起。元末争夺长江中下游和北方都城的战争，把历史带入明朝。',
    stories: [
      {
        id: 'song-liao-from-war-to-treaty', kind: 'main', scope: 'polity', date: '960—1005年',
        title: '北宋统一中原，宋辽以和议稳定边界',
        summary: '北宋陆续兼并五代十国时期遗留的主要割据势力，随后试图夺取仍由辽控制的燕云，几次进军均遇挫。辽南下到澶州时，战场上的压力让双方回到谈判桌。澶渊之盟维持了各自管辖的大势，给两国带来了较长的和平期。',
        geography: '燕云与华北平原相接，拥有城池、关口和交通节点。澶州在黄河附近，辽军抵近这一带使北宋朝廷面临直接压力。',
        events: ['song-unification', 'yongxi-northern-expedition', 'song-liao-chanyuan'],
        followups: ['early-song-southern-sequence'],
        people: ['song-taizu', 'yang-ye', 'pan-mei', 'xiao-chuo'], pairs: ['yang-ye-pan-mei']
      },
      {
        id: 'early-song-southern-sequence', kind: 'closeup', scope: 'polity', date: '963—979年',
        title: '从江陵到金陵，北宋怎样收束十国割据',
        summary: '赵匡胤接过后周的中原和江北州县后，先取荆湖和后蜀，再攻岭南与南唐。吴越从协助宋军转向交出州县，泉漳也纳土。赵光义最后攻下太原，但进军幽州失败，宋与辽还会继续争夺北境。',
        geography: '先看江陵、朗州与成都，再看广州、采石与金陵，最后看泉漳、杭州和太原。幽州及燕云多数州县仍由辽控制。',
        events: ['song-unification'], people: ['song-taizu'], pairs: [],
        detail: {
          stages: [
            { date: '963—965年', title: '借道江陵，逐步取得长江中上游', text: '湖南的周保权因张文表起兵向宋求援。宋军借道荆南，高继冲在江陵归降。张文表已死，宋军继续攻下岳州、朗州，接管湖南。965年，后蜀孟昶在成都归降，宋取得长江上游的又一处重地。' },
            { date: '971—975年', title: '广州易手，金陵失去最后的援兵', text: '潘美攻下广州，南汉刘鋹降宋。974年起曹彬率军沿江推进，吴越出兵攻常州。南唐李煜遣徐铉等请求缓兵，朱令赟所率援军又在皖口被击败。开宝八年冬，曹彬攻克金陵，南唐朝廷覆亡。' },
            { date: '978—979年', title: '泉漳与吴越纳土，太原经过战事才归宋', text: '978年，陈洪进交出漳、泉二州，钱俶随后献出吴越所辖州县、户籍与兵员。979年赵光义进攻北汉，刘继元在太原降宋。宋军随即进攻幽州，高梁河兵败后撤，幽州仍在辽境。' },
          ],
          sources: [
            ['《宋史》卷一｜荆南与湖南易手', 'https://zh.wikisource.org/wiki/宋史/卷001'],
            ['《宋史》卷二｜孟昶与刘鋹降宋', 'https://zh.wikisource.org/wiki/宋史/卷002'],
            ['《宋史》卷三｜曹彬攻南唐、吴越助宋和李煜议和', 'https://zh.wikisource.org/wiki/宋史/卷003'],
            ['《宋史》卷四｜泉漳与吴越纳土、宋平北汉和兵败高梁河', 'https://zh.wikisource.org/wiki/宋史/卷004'],
            ['顾宏义｜宋太祖“先南后北”一统方略（华东师范大学）', 'https://www.ecnu.edu.cn/info/1095/60673.htm'],
          ],
          links: [
            ['从早期南下到太原、幽州的治所对照', '#event/song-unification/compare'],
            ['《华夏兴衰更替》· 李煜与钱俶怎样应对北宋扩张', '../transitions/index.html#li-yu-jinling-wuyue']
          ],
        }
      },
      {
        id: "liao-goryeo-and-gaegyeong", kind: 'closeup', scope: 'external', date: "993—1019年，后续至1020年代",
        title: "议和之后为何再战，高丽都城怎样遭殃",
        summary: "993年，徐熙谈判后高丽开始经营江东六州。1010—1011年，辽军再来并进入开京。龟州胜负改变了双方预期，使节和都城防御随后逐步重建。",
        geography: "辽东与开京之间隔着鸭绿江及高丽西北州城。河流、关城和补给路线影响进军和撤退，也决定哪些地方先遭波及。",
        events: ["liao-goryeo-wars-993-1019"], people: [], pairs: [],
        detail: {
          stages: [
            { date: "993年", title: "徐熙反对轻弃粮仓和西北土地", text: "辽方以旧地和高丽与宋的往来施压。徐熙把女真活动与道路难通带进谈判。辽军退去，高丽遣使入见辽廷，随后在鸭绿江东筑城设州。" },
            { date: "1010—1011年", title: "辽军越江，沿途逃散，开京起火", text: "辽圣宗以康兆政变为由亲征。安北守臣弃城，居民散走。显宗南避，辽军入开京。《高丽史》记民屋与宫庙遭焚，《辽史》也记焚城、撤军和俘人。" },
            { date: "1012—1017年", title: "六州仍有争议，运输和驻守成了负担", text: "辽要求显宗亲来、索还六州，交涉未成。辽方一度架桥、筑城，多次进兵。沿线州城与粮运持续承担压力，民户的具体差派少见。" },
            { date: "1018—1019年", title: "姜邯赞调兵保京，龟州击退辽军", text: "萧排押再次出兵。高丽调兵防守都城，随后在龟州重创撤退的辽军。两方史书叙次与数字不尽相同。" },
            { date: "1020年代", title: "恢复使节往来，外城逐步完工", text: "1022年前后辽与高丽重建定期使节往来。高丽开战前后已议筑外城，显宗晚年完工。征调工役是可见的重建成本，民房逐户恢复的过程还难还原。" },
          ],
          sources: [
            ["传世史书｜《高丽史·徐熙传》：粮仓、谈判与江东六州","https://db.history.go.kr/KOREA/item/compareViewer.do?levelId=kr_094r_0010_0010_0040"],
            ["传世史书｜《辽史·高丽传》：亲朝要求、六州争议、战后使节","https://zh.wikisource.org/wiki/遼史/卷115#高麗"],
            ["传世史书｜《辽史·圣宗纪》：圣宗亲征及辽方记事","https://zh.wikisource.org/wiki/遼史/卷15"],
            ["传世史书｜《高丽史·显宗世家》：安北都护府守臣走、居民散","https://db.history.go.kr/id/kr_004r_0030_0100_0020"],
            ["传世史书｜《高丽史·显宗世家》：辽军入开京，太庙、宫阙与民屋遭焚","https://db.history.go.kr/goryeo/itemLevelKrList.do?parentId=kr_004_0040_0010&types=o"],
            ["传世史书｜《高丽史·显宗世家》：龟州交战","https://db.history.go.kr/id/kr_004r_0120_0020_0010"],
            ["城郭史料汇编｜《高丽古都征》卷一：开京外城与征调工役","https://db.history.go.kr/goryeo/krDtlList.do?levelId=gk_001_0010_0010_0360"],
            ["史料选读｜韩国国史编纂委员会：1022年前后的辽丽使节制度","https://contents.history.go.kr/front/hm/view.do?levelId=hm_048_0090"],
          ],
          links: [["回到《华夏纪事》这一节点", "../index.html#story/song-liao-goryeo-wars"]]
        }
      },
      {
        id: 'song-xia-frontier', kind: 'main', scope: 'polity', date: '约1028—1082年',
        title: '西夏据有河西，西北攻守转向长期对峙',
        summary: '党项势力扩大到河西，元昊建立西夏。宋军试图遏制西夏，在延州、好水川等战场先后受挫。庆历和议一度缓和边境局势，后来双方又围绕堡寨和城镇反复攻守。战线上的暂时进退与边地的长期归属时常不同。',
        geography: '河西把中原与西域相连。陕北、宁夏一带的山地、河谷与寨堡左右出入路线，驻守和运粮都是长期负担。',
        events: ['tangut-conquest-of-hexi', 'song-xia-qingli', 'haoshuichuan-dingchuan', 'yuanfeng-western-xia-wars'],
        people: ['li-yuanhao', 'fan-zhongyan'], pairs: ['fan-zhongyan-li-yuanhao']
      },
      {
        id: "song-dai-viet-border-and-yongzhou", kind: 'closeup', scope: 'external', date: "1075—1077年",
        title: "从边市停易到邕州失守，北宋南疆为何打起来",
        summary: "钦、廉、邕先后失守。邕州外援未能到达，守城与居民的饮水、口粮一起成了难题。",
        geography: "钦州、廉州在今北部湾沿岸，邕州在今南宁一带，是广西内陆水陆交通所系。战事由沿海州县延至内陆，宋军后来进入大越境内，居民受影响的地区随之扩大。",
        events: ["song-dai-viet-xining-war"], people: [], pairs: [],
        detail: {
          stages: [
            { date: "1075年", title: "争议由边市、军备升级成战争", text: "大越史书记禁互市与宋方备兵，并据此解释李朝出兵；苏缄曾从宋方提出缓和边情的建议。" },
            { date: "1075—1076年", title: "钦廉先陷，邕州粮水渐绝", text: "李常杰等攻取钦、廉，邕州随后被围。宋方记援军受挫，城中断粮缺水，患病者增多，城破后多人遇害。大越史也记俘掠三州人口。" },
            { date: "1076—1077年", title: "宋军南下，两方都未能以战事定边", text: "郭逵、赵卨率宋军反攻。大越在如月江一带抵御，宋军后来撤回。宋军动员时，广西转运司已因征夫太多申请轮番差派并给钱米。" },
            { date: "1076年", title: "三州善后，宋廷决定蠲免受损田赋", text: "《宋史》记宋廷要求抚恤、掩埋战亡者，并免征遭践踏土地的田赋。随后命地方查核军民损失，再议赈恤，实际多少户免缴仍要查州县账册。" },
            { date: "1081—1084年", title: "被掳的人与边地归属分别交涉", text: "大越史书记1081年有一批被掳军民归宋，1084年使臣黎文盛到永平寨议界。遣返记录只及所报批次，无法逐户确认谁能返家。" },
          ],
          sources: [
            ["《宋史》卷四四六《苏缄传》｜边市建议、援军与围城","https://zh.wikisource.org/wiki/宋史/卷446#蘇緘"],
            ["《大越史记全书》本纪卷三｜李朝记出兵、围城和后续战事","https://deltoi.com/zh/ngo-si-lien/dai-viet-su-ky-toan-thu/chapter-8"],
            ["《续资治通鉴长编》卷二七三｜征夫轮番与给钱米","https://ctext.org/wiki.pl?chapter=263257&if=en"],
            ["《宋史》卷四八八《交趾传》｜反攻与战后交涉","https://zh.wikisource.org/wiki/宋史/卷488#交趾"],
            ["《宋史》卷十五《神宗纪》｜战后恤死、核损与免征受损田赋","https://zh.wikisource.org/wiki/宋史/卷015#熙寧九年"],
          ],
          links: [["回到《华夏纪事》这一节点","../index.html#story/song-dai-viet-yongzhou"]]
        }
      },
      {
        id: 'song-jin-south-and-border', kind: 'main', scope: 'polity', date: '1120—1146年',
        title: '宋金由盟变敌，南宋重新站稳脚跟',
        summary: '北宋曾与金联合攻辽，辽亡后，金转而攻宋，开封失守。南宋重建朝廷，守住川陕部分关隘，并在荆襄、江淮组织抵抗和反攻。双方最终通过绍兴和议划界，唐、邓、商、秦等州县随后的交割仍需逐处落实。',
        geography: '南宋依托长江流域维持朝廷，守住通往四川和江汉的关口与城镇。和议东段沿淮水，西段须按关隘和州县分别处理。',
        events: ['jingkang-song-jin', 'song-jin', 'chuan-shaan-song-jin', 'shaoxing-border-demarcation'],
        people: ['song-gaozong', 'han-shizhong', 'yue-fei', 'wanyan-zongbi'], pairs: ['yue-fei-wanyan-zongbi', 'yue-fei-qin-hui'],
        detail: {
          stages: [
            { date: '1134年', title: '岳飞收复唐、邓，襄阳得了北面的屏障', text: '岳飞部沿襄汉方向收复六郡，唐州、邓州也重新由宋方掌握。唐、邓据在襄阳北面，守住它们能为汉水沿线的江防争取空间，也意味着要长期驻兵供饷。' },
            { date: '1141—1142年', title: '议和写入誓书，还须有人走到边地交割', text: '宋金和议安排唐、邓归金，次年已有宋官办理京西割地的记载。西面由郑刚中分画陕西地界，商、秦划出部分给金，天水县等地暂留南宋。大散关成为界据，州治和旧辖县的归属须分开查。' },
            { date: '1146年', title: '留下的丰阳后来又交给了金', text: '丰阳县在1142年保留于宋，四年后与乾祐县一并割归金。交割的年份可见《宋史·高宗纪》，乾祐旧县治的确址还有待考证。纸上的安排要经过交接，地方的归属也可能再次调整。' },
          ],
          sources: [
            ['《宋史》卷三六五 · 岳飞收复襄汉六郡', 'https://zh.wikisource.org/zh-hans/宋史/卷365'],
            ['李心传《建炎以来系年要录》卷一四五 · 京西割地', 'https://zh.wikisource.org/wiki/建炎以來繫年要錄/卷145'],
            ['《宋史》卷三十 · 陕西分画及丰阳、乾祐补割', 'https://zh.wikisource.org/zh-hans/宋史/卷030'],
          ],
          links: [
            ['《华夏兴衰更替》· 宋金划界与军权调整', '../transitions/index.html#yue-fei-shaoxing-pact'],
          ],
        },
      },
      {
        id: 'song-jin-renewed-wars', kind: 'main', scope: 'polity', date: '1161—1208年',
        title: '绍兴和议以后，宋金为什么又打又谈',
        summary: '金军再度南下，在采石未能渡江。南宋随即发起隆兴北伐，兵败符离后重开谈判。辛弃疾在这轮冲突中由金境南归，四十多年后又在京口回看北伐。开禧年间，南宋再次出兵，江淮受金军反攻，川陕又发生吴曦之变。平乱和双方交涉后，嘉定和议大体恢复旧界。',
        geography: '沿淮的城镇和川陕的关隘往往同时吃紧。即使一方能在局部推进，也要有足够的人力和粮运守住所得。',
        events: ['caishi-longxing-peace', 'kaixi-northern-expedition'],
        people: ['xin-qiji'], pairs: []
      },
      {
        id: 'mongol-yuan-and-southern-song', date: '1209—1279年',
        title: '蒙古逐步取代并立政权，襄樊失守改变南宋战局',
        summary: '蒙古先后灭西夏、金，得以在河西与华北长期部署军队。南宋曾参加最后的攻金战事，金亡后宋蒙很快争夺旧地。南宋抵抗延续数十年，襄樊失守使长江中游的防御处境恶化，元军随后东下，临安失守，南宋最终覆亡。',
        geography: '襄阳、樊城扼守汉水，两城一失，长江中游和下游的联系成了元军推进的通道。此前的四川山城防守仍拖住了另一方向的进军。',
        events: ['mongol-xia-jin', 'diaoyu-ezhou-campaign', 'xiangyang-fancheng', 'song-yuan'],
        people: ['kublai', 'wen-tianxiang'], pairs: [], kind: 'main', scope: 'polity',
        detail: {
          stages: [
            {date: '1209—1235年', title: '西夏、金相继覆亡，宋蒙战线在淮汉和四川展开', text: '蒙古多年攻西夏，1227年西夏覆亡。1234年宋军与蒙古军合围蔡州，金亡。南宋随即尝试进据旧都地区，在粮运不足和蒙军反击下退回。随后两方在淮河、荆襄和四川多处交战。'},
            {date: '1258—1259年', title: '钓鱼城、鄂州撑到蒙古军撤退', text: '蒙哥亲率一军入四川，合州钓鱼城守将王坚依托此前经营的山城防守。忽必烈在另一线围鄂州。蒙哥于钓鱼山战事期间去世，记载对死因有异。蒙古诸军受继承局势影响调整部署，忽必烈自鄂州北返。两处城址仍由南宋控制。'},
            {date: '1267—1273年', title: '襄樊被围近六年，两座城先后易手', text: '元军在襄阳和樊城外围设堡，持续拦截汉水援兵与粮船。南宋曾从水路送入援军，补给仍难持续。1273年樊城被攻破，援绝的襄阳随后由守将吕文焕献城。元军此后得以沿汉水进入长江中游。'},
            {date: '1274—1279年', title: '临安受降以后，行朝仍在东南沿海抵抗', text: '伯颜率军东下，1276年临安降元。南宋军臣拥幼主转至福建、广东，张世杰等率水军在崖山继续抵抗。1279年张弘范等围攻崖山，南宋行朝战败覆亡。临安开城和最后一支行朝退出历史，相隔三年。'},
          ],
          sources: [
            ['《元史》卷三〈宪宗本纪〉· 蒙哥入蜀与合州战事', 'https://zh.wikisource.org/wiki/元史/卷003'],
            ['《元史》卷四〈世祖本纪〉· 忽必烈围鄂州与北返', 'https://zh.wikisource.org/wiki/元史/卷004'],
            ['《元史》卷一百五十六〈张弘范传〉· 襄樊与崖山', 'https://zh.wikisource.org/wiki/元史/卷156'],
            ['《宋史》卷四十七〈瀛国公、二王本纪〉· 临安降元至崖山', 'https://zh.wikisource.org/wiki/宋史/卷047'],
          ],
          links: [
            ['钓鱼城与鄂州的战前、被围和解围', '#event/diaoyu-ezhou-campaign/compare'],
            ['襄樊两城的围攻及易手', '#event/xiangyang-fancheng/compare'],
            ['定位临安与崖山', '#event/song-yuan'],
          ],
        },
      },
      {
        id: 'yuan-overseas-and-dai-viet', kind: 'main', scope: 'external', date: '1274—1288年',
        title: '元军渡海到了九州，为何没有站住脚',
        summary: '南宋尚未覆亡时，忽必烈已经遣军经高丽渡海攻日本。第一次远征撤退后，镰仓幕府组织九州武士在博多湾筑起石垒。元军再来时，日方守备和暴风都使舰队难以维持进军。南面的大越陈朝后来也拒绝屈服，元军一度进至升龙，却在地方抵抗与补给困难中撤出。两处政权都维持了自己的统治。',
        geography: '博多湾沿岸的防垒留有遗址，连接着日本一侧的守备与海上运输。元军在大越则要维持跨境运粮和水路运输，进入都城以后仍须保持补给。',
        events: ['yuan-overseas-wars'], people: ['kublai'], pairs: [],
      }
    ]
  },
  {
    id: 'ming-qing-era',
    title: '从陆海防线到改朝换代后的重新治理',
    overview: '明建立后同时面对北方边镇和东南沿海的防务，战争与边贸、海贸往往相互牵动。晚明辽东失利与关内起事叠加，清入关后仍须逐地争夺。清先后经历三藩内战、台湾交接和西北扩张。拉萨与川西的战事则各自改变了驻防和地方管辖的安排。',
    transition: '清前中期的重组主要发生在陆地边疆和近海。十九世纪的海上战争使港口、航路和国际条约成为看懂局势变化的重要线索。',
    stories: [
      {
        id: 'founding-ming-and-jingnan', kind: 'main', scope: 'civil', date: '1351—1368年、1399—1402年',
        title: '明从长江取大都，燕王又从北平夺南京',
        summary: '朱元璋以应天为根基，先在鄱阳湖和苏州等地击败长江流域的对手，随后建明、北伐夺取元大都。明初朝廷削藩，燕王朱棣从北平起兵，与建文朝廷交战，最终攻入南京夺位，后来又将都城迁往北京。南北两次进军先后改变了政权和都城的归属。',
        geography: '应天即今南京，可从江面联络长江中下游各地。北平靠近北方驻军，燕王在那里积累的军政力量支撑了南下。',
        events: ['ming-founding-war', 'jingnan-war'], people: ['zhu-yuanzhang'], pairs: []
      },
      {
        id: 'defend-beijing-and-border-trade', kind: 'main', scope: 'external', date: '1449—1457年、1550—1571年',
        title: '从土木堡败局到边境互市，北京靠什么守住',
        summary: '明英宗在土木堡被瓦剌俘获，明廷立新君，并由于谦等组织守城。瓦剌撤退，北京保住。英宗后来复位，于谦却被处死。百年后，俺答率部逼近北京，未能破城。双方后来议定封贡互市，恢复部分边境贸易。两次北京告急之间，北边的交战方和明廷的应对都已改变。',
        geography: '北方关镇连接草原与华北，北京离边镇不远。边市也是连接两地的节点，牧业与农耕地区的物资可以由此交换。',
        events: ['tumu-beijing', 'altan-raid-and-peace'],
        people: ['yu-qian', 'ming-yingzong', 'xu-youzhen'], pairs: ['yu-qian-yingzong'],
        detail: {
          stages: [
            {date: '1449年', title: '土木堡失军，明廷另立皇帝守北京', text: '瓦剌也先来攻，英宗亲征，回师途中明军在土木堡遭重创，英宗被俘。明廷立郕王朱祁钰为帝，于谦等调集军队守北京。瓦剌逼近京城后未能夺城，随后退去。留住朝廷与守住都城，使京畿仍能集中粮饷和兵力。'},
            {date: '1450—1457年', title: '英宗归来后复位，守城功臣被定罪', text: '英宗获释回京后居南宫。景泰帝病重时，石亨、徐有贞等发动夺门之变，英宗复位。于谦、王文随即被捕，以谋立外藩等罪名被处死。此案与皇位和大臣任免有关，可以和1449年的守城决策分开读。'},
            {date: '1550年', title: '俺答军抵近北京，京郊村镇先承受战乱', text: '此时来攻的是蒙古土默特部俺答。守边和通贡、开市的交涉久未解决，俺答军入古北口，逼至京城附近。北京未被攻取，京郊遭到掠夺。边墙、关口、京军与地方供给各有作用，战后沿边攻守仍反复发生。'},
            {date: '1570—1571年', title: '从纳降交涉转到封贡互市', text: '俺答之孙把汉那吉投明，王崇古、方逢时借机与俺答谈判。明廷次年封俺答为顺义王，开放指定口岸交易。经常性的边市缓和了部分冲突，两方各守其管辖区域，沿线驻防继续维持。'}
          ],
          sources: [['故宫博物院·土木之变', 'https://www.dpm.org.cn/lemmas/243962.html'], ['《明史》卷一七三〈于谦传〉', 'https://zh.wikisource.org/wiki/明史/卷173'], ['《明史》卷三二七〈鞑靼〉', 'https://zh.wikisource.org/wiki/明史/卷327'], ['《明史》卷二二二〈王崇古传〉', 'https://zh.wikisource.org/wiki/明史/卷222']],
          links: [['土木堡与北京的地理定位', '#event/tumu-beijing'], ['庚戌之变与边市地点对照', '#event/altan-raid-and-peace/compare']]
        }
      },
      {
        id: 'ming-coast-and-korea', date: '1555—1567年',
        title: '从台州到平海卫，戚继光如何把抗倭变成常备海防',
        summary: '嘉靖年间，东南沿海遭多支从事武装贩运和劫掠的团伙袭击，来人既有日本人，也有中国沿海人员。戚继光在义乌募兵，先在台州交战，再与俞大猷、刘显等收复福建据点。沿海局势趋稳后，明廷在福建月港有条件地准许民间海外贸易。',
        geography: '义乌在内陆，是募兵和整训的来源地。台州和兴化则要守河口、港湾和城镇。福建平海卫是沿海据点，月港在九龙江入海通道上。',
        events: ['ming-coastal-wokou'], people: ['qi-jiguang'], pairs: [], followups: ['imjin-war-and-withdrawal'], kind: 'main', scope: 'mixed',
        detail: {
          stages: [
            {date: '1550年代', title: '市舶需求和武装劫掠交织，地方重新募兵', text: '长期存在的跨海贸易需求为走私提供生意，部分团伙兼营劫掠。胡宗宪以招抚及作战争取分化海上势力。戚继光在浙江从义乌招募兵员，组织长期操练，使新募的人能在不同州县协同作战。'},
            {date: '1561—1563年', title: '台州数战以后，战事转到福建', text: '1561年戚继光部在台州多处迎敌，守住主要城镇。福建兴化府城随后一度失陷，倭寇聚于平海卫。1563年，戚继光、俞大猷、刘显合兵攻取平海卫，地方守备得以恢复。'},
            {date: '1564—1567年', title: '沿海逐步恢复，月港开设公开交易渠道', text: '明军继续清剿福建及周邻沿海据点，大规模袭扰逐渐减弱。1567年，福建月港准许部分海外交易，商人可持许可出海。战事善后与贸易管理先后推进，沿海居民也重新获得一条合法经营的途径。'},
          ],
          sources: [
            ['《明史》卷二百一十二〈戚继光、俞大猷传〉· 募兵、台州战事与平海卫', 'https://zh.wikisource.org/wiki/明史/卷212'],
            ['福建省地方志编纂委员会《闽台关系志》· 月港与海澄洋市', 'https://data.fjdsfzw.org.cn/upload/Annals/2011/闽台关系志/epub/ops/109.htm'],
          ],
          links: [['浙江、福建沿海的据点对照', '#event/ming-coastal-wokou/compare']],
        },
      },
      {
        id: 'imjin-war-and-withdrawal', date: '1592—1598年', kind: 'main', scope: 'external',
        title: '万历援朝从平壤打到露梁，日军为何最终撤回海上',
        summary: '丰臣秀吉的军队从釜山登陆，朝鲜的汉城和平壤接连失守。朝鲜王廷北迁并向明求援，朝鲜水军、地方义兵与明军逐段撑住抵抗。两次入侵之间的谈判无法解决撤军与战后安排。第二次战争中日军退守沿海据点，秀吉死后撤离半岛。',
        geography: '釜山是对马海峡朝鲜一侧的登陆与退运节点。平壤沿大同江，明军越过鸭绿江后从北向南增援。朝鲜南岸水道牵动海上补给和撤军。',
        events: ['imjin-war'], people: ['toyotomi-hideyoshi', 'yi-sun-sin'], pairs: ['hideyoshi-and-yi-sun-sin'],
        detail: {
          stages: [
            {date: '1592年', title: '从釜山登陆后，日军连续夺取都城和北方据点', text: '日本军由釜山北进，取得汉城和平壤，朝鲜宣祖退至义州并向明求援。朝鲜地方义兵继续抵抗，李舜臣所部水军在南岸作战，给日本军的海运和海上扩张施加压力。'},
            {date: '1593—1596年', title: '平壤收复，但撤军谈判陷入僵局', text: '李如松率明军增援，明、朝鲜军队收复平壤。明军在碧蹄馆遇挫，日军随后退出汉城，仍占据南岸多处据点。各方对封贡、停战和撤军的安排不同，交涉延续数年后破裂。'},
            {date: '1597—1598年', title: '第二次入侵结束在南部港湾和露梁水道', text: '日军再次进攻，最终退守南岸。朝鲜水军在遭受重创后由李舜臣重新组织，明军与朝鲜陆军和水军继续投入作战。秀吉去世后日方下令撤回，撤军期间双方在露梁交战，李舜臣阵亡。朝鲜王朝收回日方撤出的港湾与城镇。'},
          ],
          sources: [
            ['《宣祖实录》卷三十五· 收复平壤后呈明廷的奏本', 'https://sillok.history.go.kr/popup/print.do?gubun=chn&id=kna_12602010_006'],
            ['《明史》卷三百二十〈朝鲜传〉· 两次出兵、议和和撤军', 'https://zh.wikisource.org/wiki/明史/卷320'],
            ['《宣祖实录》卷一百〇九· 露梁之战后所记李舜臣阵亡', 'https://sillok.history.go.kr/id/kna_13202008_002'],
            ['联合国教科文组织国际纪录遗产中心· 李舜臣《乱中日记》', 'https://www.unescoicdh.org/home/sub.php?code1=00000003&code2=00000032&listCnt=10&menukey=272&mod=view&no=63730&search=4'],
          ],
          links: [['汉城、平壤与朝鲜南岸各阶段控制', '#event/imjin-war/compare']],
        },
      },
      {
        id: 'liaodong-from-sarhu-to-songjin', date: '1618—1642年', kind: 'main', scope: 'polity',
        title: '从萨尔浒到松锦，明军在辽东还守住了哪些城',
        summary: '后金先取抚顺，再在萨尔浒击败明朝多路援军，继而占有沈阳、辽阳。明军退守辽西，在宁远、锦州保住防线。清军围锦州后，洪承畴率援军前往，败退松山，锦州与松山相继失守。到1642年，宁远和山海关仍由明军驻守。',
        geography: '抚顺和辽阳在辽河东侧，宁远、锦州经辽西走廊通向山海关。萨尔浒的大范围野战、宁锦凭城守御、松锦围城与断援，发生在不同阶段。',
        events: ['late-ming-liaodong', 'ningyuan-ningjin', 'dalinghe-siege', 'songjin-campaign'],
        people: ['yuan-chonghuan', 'huang-taiji'], pairs: ['yuan-chonghuan-ming-qing'], followups: ['liaodong-to-southern-ming'],
        detail: {
          stages: [
            {date: '1618—1621年', title: '萨尔浒援军失利，沈阳、辽阳随后易手', text: '努尔哈赤攻抚顺后，杨镐统筹明军和朝鲜援军分路出兵。各路难以相互接应，后金在萨尔浒一带先后击破来军。双方继续交战，1621年沈阳、辽阳易手，明防线向辽河西侧收缩。'},
            {date: '1626—1631年', title: '宁远、锦州两次守住，大凌河却因援困失守', text: '袁崇焕在宁远凭城抵御努尔哈赤，次年皇太极所部攻锦州、宁远未能接管两城。1631年后金围住仍在修筑的大凌河城，救援难以抵达。守将祖大寿被迫出降，此后又回到锦州。辽西走廊由此一面守城，一面不断补筑和运粮。'},
            {date: '1640—1642年', title: '松锦救援失败，辽西外线失守', text: '清军围锦州，洪承畴率援军到松山一带。粮道受威胁、撤退失序，援军溃败，洪承畴退守松山。1642年清军攻取松山，锦州守将祖大寿再降。宁远与山海关仍归明，清军正式入关属于两年后的甲申战局。'},
          ],
          sources: [
            ['故宫博物院· 萨尔浒之战与双方兵力调度', 'https://www.dpm.org.cn/lemmas/241392.html'],
            ['《明史》卷二百五十九〈袁崇焕传〉· 宁远、宁锦守御', 'https://zh.wikisource.org/wiki/明史/卷259'],
            ['《清史稿》卷二百三十四〈祖大寿传〉· 大凌河和锦州', 'https://zh.wikisource.org/wiki/清史稿/卷234'],
            ['《清史稿》卷二百三十七〈洪承畴传〉· 松山败退与失守', 'https://zh.wikisource.org/wiki/清史稿/卷237'],
          ],
          links: [
            ['宁远、锦州的战前战中战后', '#event/ningyuan-ningjin/compare'],
            ['大凌河围城及易手', '#event/dalinghe-siege/compare'],
            ['松山、锦州、塔山和宁远的控制', '#event/songjin-campaign/compare'],
          ],
        },
      },
      {
        id: 'liaodong-to-southern-ming', kind: 'main', scope: 'mixed', date: '1644—1662年',
        title: '山海关之后，还有江南和西南的多年争夺',
        summary: '明在辽东连续失利，李自成的大顺军又从关内攻入北京。清军联合吴三桂在山海关击败大顺后入京，南方仍有南明政权与地方军队抵抗。四川大西余部南移，李定国等与永历朝廷联合，一度反攻桂林、衡州。清继续争夺江南、四川和滇黔，直到永历政权结束。',
        geography: '北京易手打开了通往中原的道路。江南、川黔滇各有自己的运输线和军事中心，各地的归属在之后的战争中逐渐形成。',
        events: ['ming-qing-transition', 'daxi-sichuan', 'yongli-guilin-hengzhou', 'yongli-yunnan-burma'],
        people: ['chongzhen', 'li-dingguo'], pairs: []
      },
      {
        id: 'zheng-and-qing-across-strait', kind: 'main', scope: 'mixed', date: '1661—1684年',
        title: '从郑成功渡海到清军攻下澎湖',
        summary: '郑成功从东南沿海渡海，夺取荷兰东印度公司在台湾西南的据点，郑氏有了新的统治中心。清平三藩后进军澎湖，郑氏降清，清廷随后在台湾设置府县。两次易手都发生在海上交通线上，先后结束的是荷兰东印度公司在台湾的统治和郑氏政权。',
        geography: '台湾西南的港湾支撑了海上贸易和驻军。澎湖位于台湾海峡，攻守的变化直接影响往来船只和台湾的防务。',
        events: ['zheng-dutch-taiwan', 'penghu-qing-zheng'], people: ['zheng-chenggong'], pairs: []
      },
      {
        id: 'kangxi-three-feudatories-war', kind: 'main', scope: 'civil', date: '1673—1681年',
        title: '入关时的旧盟友，为什么在撤藩时反目',
        summary: '在郑氏经营台湾的同一时期，清初凭战功镇守地方的藩王已各有部队。尚可喜请退后，康熙议定撤藩，吴三桂在云南起兵，耿精忠和尚之信先后加入。三地未能长期协同，清廷边打边争取归降，最终攻下昆明，结束三藩各掌军政的局面，随后得以集中水师和财力处理海峡战事。',
        geography: '云南、福建、广东三个藩镇相隔甚远。战线从西南延伸到湖广和东南沿海，联军能否保持联系、各地能否持续筹粮调兵，左右了战局。',
        events: ['three-feudatories'], people: ['kangxi'], pairs: [],
        detail: {
          stages: [
            { date: '1673年', title: '广东的一封请退奏疏牵动三处藩镇', text: '尚可喜上疏请求回辽东安置旧部与家属。按《平定三逆方略》的记载，清廷决定撤藩时，要安排原有军户和家属迁移，也要重新分配地方兵权。吴三桂不愿交出所辖人马，从云南起兵。' },
            { date: '1674—1678年', title: '几路响应者陆续分开', text: '耿精忠在福建起兵，郑经渡海介入沿海战局。清廷一面守住湖广等处，一面争取福建、广东的藩镇归降。到吴三桂在衡州称帝时，耿、尚已经降清，吴周能够调用的地方力量缩小。' },
            { date: '1681年及其后', title: '昆明失守，接着要处理战后治理', text: '吴三桂死后由吴世璠继承，清军攻入昆明，三藩战争结束。国博所藏的善后诏谕记录清廷如何宣布平乱与处置战后事务。诏谕写的是朝廷的安排，各地怎样执行仍需看地方记录。' },
          ],
          sources: [
            ['《平定三逆方略》卷一 · 尚可喜请退与撤藩', 'https://zh.wikisource.org/zh-hant/平定三逆方畧_(四庫全書本)/卷01'],
            ['《平定三逆方略》· 清廷官修战事记录', 'https://zh.wikisource.org/zh-hans/平定三逆方略'],
            ['中国国家博物馆 · 康熙平定三藩善后诏谕', 'https://www.chnmuseum.cn/zp/zpml/201812/t20181218_24762.shtml'],
          ],
          links: [['《华夏兴衰更替》· 旧盟友掌兵自重，清廷与三藩决裂', '../transitions/index.html#kangxi-three-feudatories']],
        },
      },
      {
        id: 'qing-northeast-and-northwest', kind: 'main', scope: 'external', date: '1685—1759年',
        title: '从黑龙江议界到天山南北重组',
        summary: '清与俄军在雅克萨交战，随后签订尼布楚条约，约定俄方撤出雅克萨，划定东北的部分界线，并留有待议地域。清与准噶尔的争夺则延续多年，到乾隆时准噶尔汗国覆亡，清随后重组天山南北的军政管辖。东北的条约安排和西北的实际接管，分别改变了边地秩序。',
        geography: '黑龙江流域的据点沿水路分布，划界还要借助山岭与支流。天山南北依靠山口、盆地与绿洲保持往来，行政建置也沿着这些交通节点展开。',
        events: ['albazin-nerchinsk', 'galdan-khalkha', 'qing-dzungar-tarim'], people: ['kangxi'], pairs: []
      },
      {
        id: 'lhasa-qing-entry-and-local-government', kind: 'closeup', scope: 'mixed', date: '1717—1728年',
        title: '准噶尔退出拉萨以后，谁来掌理地方事务',
        summary: '清与准噶尔在西北相持时，准噶尔军又进入拉萨，杀死和硕特首领拉藏汗。清朝第一次进军失利。1720年，清军从青海、四川两路前进，康济鼐等藏地势力策应，准噶尔军撤出拉萨。清军留驻，格桑嘉措入拉萨坐床，地方噶伦参与治理。雍正初年驻防有过撤减，后来地方再起内争，清廷才逐步建立常驻大臣制度。',
        geography: '青海是北路的出发地之一，四川一路经打箭炉、昌都通向拉萨。现有地点图以拉萨对照实际易手，塔尔寺交代格桑嘉措赴藏前的活动，设官与驻防变化须按事发年分别核对。',
        events: ['dzungar-lhasa-qing-1720'], people: ['kangxi'], pairs: [],
        followups: ['gurkha-tibet-border-settlement'],
        detail: {
          stages: [
            { date: '1717—1718年', title: '拉藏汗失去拉萨，清军首次赴援受挫', text: '准噶尔方面由大策凌敦多布率军攻入拉萨，拉藏汗被杀，和硕特原有的地方政权瓦解。清廷随后遣额伦特等赴援，部队在路上遭到阻击。拉萨暂由准噶尔军及其支持的地方政权控制。' },
            { date: '1720年', title: '两路清军进抵拉萨，当地也有人出兵策应', text: '延信自青海前进，噶尔弼率部由四川一线入藏，康济鼐等藏地首领策应。准噶尔军撤离拉萨。清廷护送格桑嘉措入城坐床，留兵驻防。地方政务由新安排下的噶伦等分担。' },
            { date: '1723—1728年', title: '驻兵撤减后，又有常驻大臣', text: '《清史稿》记雍正元年撤驻藏防兵，另在察木多设防。1727年噶伦康济鼐遇害，颇罗鼐在内争中取胜。清廷派马喇、僧格驻藏，逐渐重整驻防和议事安排。研究多以1727年为驻藏大臣正式设置之年。' },
          ],
          sources: [
            ['《清史稿》卷五二五 · 两次出兵、拉萨易手与雍正朝设置驻藏大臣', 'https://zh.wikisource.org/wiki/清史稿/卷525'],
            ['《嘉庆四川通志》卷首 · 所录康熙五十九年两路进藏谕令', 'https://www.shidianguji.com/zh/book/7482039257507299347/chapter/1lgzbkdb5v8y2'],
            ['周伟洲《清代驻藏大臣巡边制度考》· 正式设职与初期职权', 'https://www.cssn.cn/mzx/xksy_lswh/202208/t20220803_5447840.shtml'],
          ],
          links: [['《中国疆域变迁》· 续看后来清与准噶尔的西北格局', '../geography/index.html#chapter/qing-northwest']],
        },
      },
      {
        id: 'jinchuan-two-wars-and-local-rule', kind: 'main', scope: 'polity', date: '1747—1749年、1771—1776年',
        title: '第一次受降保留了土司，为什么后来两金川都改了治理',
        summary: '天山南北的局势仍在变化时，清廷已在川西处理土司之间的争地。大金川土司莎罗奔凭险支撑数年，经岳钟琪转达降意，傅恒受降后仍许其掌管旧地。二十余年后，清廷再次出兵，先后夺取美诺、勒乌围和噶拉依等据点。1776年索诺木投降，两金川世袭土司被撤，清廷设官、驻兵和置屯。部分邻近土司仍然承袭旧职。',
        geography: '大、小金川位于大渡河上游，各有河谷、聚落和山地碉寨。山道既限制粮运，也影响清军何时能进占官寨。地图仅标两处土司核心区域，按首次受降后和二次战事结束后的管辖对照。',
        events: ['qing-jinchuan-wars'], people: [], pairs: [],
        followups: ['jinchuan-after-war-garrisons'],
        detail: {
          stages: [
            { date: '1747—1749年', title: '莎罗奔向旧识岳钟琪议降', text: '大金川同小金川及周边土司争地，清廷调军介入。清军进入河谷后，在官寨前久攻受阻。莎罗奔曾随岳钟琪出征，后来托人向他议降，傅恒接受并保留莎罗奔的土司职。两地世袭管辖维持。' },
            { date: '1771—1775年', title: '美诺先失后复，阿桂再转向大金川', text: '周边争端未息，清军先攻小金川。美诺一度被清军攻下，1773年木果木清营失守后局势反转，小金川再度易手。阿桂接掌军务后重新取得美诺，再集中兵力压向大金川的官寨。沿途居民承担了长期征运，战事也使村寨居民伤亡。' },
            { date: '1776年及其后', title: '索诺木出降，两处河谷改设官治', text: '索诺木在噶拉依出降后，两金川旧有世袭管辖终结。清廷在大金川设阿尔古治所、小金川设美诺厅，陆续安排屯田和驻军。周边若干土司仍获清廷册授。官修《方略》可查调兵和屯防，居民经历还须结合地方材料。' },
          ],
          sources: [
            ['《钦定平定金川方略》卷二十六 · 第一次战事结束后的撤兵与土司任命', 'https://www.shidianguji.com/book/SK0783/chapter/1l8ycip33e88j'],
            ['阿坝州地方志办公室《大事专述》· 两次议降及改土归流', 'https://dfzb.abazhou.gov.cn/abzdfsbgs/c104057/201904/36dbd6a0c17d44d3aebe508f8142f577.shtml'],
            ['故宫博物院藏《平定两金川方略》· 两金川战事与战后屯防', 'https://www.dpm.org.cn/ancient/hall/163982.html'],
            ['何石军、蔡杨、高明 · 第二次金川之役与川西粮运', 'https://ccj.pku.edu.cn/article/info?id=254562343'],
          ],
          links: [['《华夏意难平》· 大小金川中，谁把军粮一站一站背上山', '../yinanping/index.html#record-civilian-late-jinchuan-porters']],
        },
      },
      {
        id: 'qing-burma-frontier-truce', kind: 'main', scope: 'external', date: '1765—1769年',
        title: '清军多次越过滇缅边地，为什么最后在老官屯停兵',
        summary: '清与缅甸贡榜王朝围绕边地土司的归属和控制交战。清军从滇西数次出境，明瑞一军深入后退兵失利。傅恒、阿桂再领兵到老官屯，久围而未能取得长期据点。清、缅前线人员议停，清军撤出，边地归属仍须交涉。',
        geography: '腾越联系云南腹地，木邦和八莫附近的山路、河道是向缅甸腹地进退的通道。沿途土司掌握部分人力与供给，跨境运输和军中疫病限制了长期驻留。',
        events: ['qing-burmese-war'], people: [], pairs: [],
        detail: {
          stages: [
            {date: '1765—1767年', title: '边地土司争端扩大为两方交战', text: '贡榜军进入边地，云南地方官调军抵御。两方征调各自能控制的人和物，在多个地方交战，朝廷开始增派将领。'},
            {date: '1767—1768年', title: '明瑞推进后难以维持交通和给养', text: '清军分路出境。明瑞所部深入，几路部队未能按原来的安排会合，返程又遇阻击。明瑞伤重身亡，清朝改派傅恒经略。'},
            {date: '1769年', title: '前线议和以后，清军撤回滇西', text: '清廷官书留下老官屯围攻和军中患病的奏报。前线两方议定罢兵，清军撤围回师。双方的核心管辖延续。边地土司和贸易关系此后还要继续处理。'}
          ],
          sources: [
            ['《清史稿》卷五二八〈缅甸〉', 'https://zh.wikisource.org/zh-hans/清史稿/卷528'],
            ['《皇朝文献通考》所录老官屯议和与撤围奏报', 'https://www.shidianguji.com/book/SK1151/chapter/1leqtm7qse437'],
            ['广南县政府·广南土司参与远征与班师', 'https://www.yngn.gov.cn/gnxrmzf/gnls/pc/content/content_1856249297064243200.html']
          ],
          links: [['腾越、木邦和老官屯的战事地点', '#event/qing-burmese-war']]
        }
      },
      {
        id: 'jinchuan-after-war-garrisons', kind: 'followup', scope: 'polity', date: '1776—1779年',
        title: '战后留兵耕种，种子和耕牛从哪里来',
        summary: '金川战事结束后，章谷的粮站改设营屯，留兵驻守。阿桂等奏议在河谷安置部分居民，准备给种和耕具，缓征租粮。到秋天，附近买到的荞麦种不敷使用，官员又从茂州、保县调种。1779年，清廷把两厅归并为懋功直隶厅，重新核定屯防兵额。',
        geography: '章谷是打箭炉南路进入金川的旧粮站，设屯后仍在明正土司辖境内。噶拉依在大金川，底木达在小金川，调来的籽种沿山路分别送到两边。',
        events: ['qing-jinchuan-wars'], people: [], pairs: [],
        detail: {
          stages: [
            { date: '1776年', title: '章谷的战时粮站留下来办屯务', text: '清廷在大金川设阿尔古厅，在小金川设美诺厅。原为南路运粮的章谷开始驻军、设粮务官。阿桂等奏议由武官负责屯防，另派文官办耕种和收粮。旧粮站因此成了战后办事的地方。' },
            { date: '1776年春秋', title: '河谷要安置人，也要运来播种用的粮', text: '部分降附居民被清廷分拨至周边土司辖地。对留屯者，阿桂等奏请给籽种和耕牛农具，先免租赋，三年后纳粮。秋季官员奏报，就近采办的荞麦种不够，已从茂州、保县调拨到噶拉依和底木达，耕牛也从外地购运。' },
            { date: '1779年及其后', title: '两厅归并，马尔邦的粮务官也撤了', text: '阿尔古厅并入美诺厅，改称懋功直隶厅。马尔邦的粮务并入噶拉依，合为崇化屯，朝廷也重新核定屯防兵额。方志留下了官署调整的经过。今人走到马尔邦，还能从当地留下的石碉和传说读到旧土司寨的记忆。' },
          ],
          sources: [
            ['《嘉庆四川通志·舆地志》｜两厅归并与五屯沿革', 'https://www.shidianguji.com/book/7482039257507299347/chapter/1lgzbmcz95i5i'],
            ['《满汉大臣列传》卷十〈阿桂传〉｜降附居民的屯种与租粮奏议', 'https://www.shidianguji.com/book/CADAL02026450/chapter/1lmbzwwphc00q'],
            ['《平定两金川方略》卷一百三十三｜屯防、屯种和收粮的分工', 'https://www.shidianguji.com/book/HY2731/chapter/1krbupfmf3k7j'],
            ['《平定两金川方略》卷一百三十六｜筹运籽种和耕牛', 'https://www.shidianguji.com/book/SK0785/chapter/1kfixr0sx3leu'],
            ['曾现江《回族与清代金川地域社会的重构和发展》｜居民迁置及屯田', 'https://yangtze.silkroadinfo.org.cn/2018/7/31/20180731134038.pdf#page=2'],
            ['故宫博物院藏《平定两金川方略》｜1779年议定屯防兵额', 'https://www.dpm.org.cn/ancient/hall/163982.html'],
            ['阿坝州地方志办公室《金川县地名与传说历史故事》｜马尔邦石碉', 'https://dfzb.abazhou.gov.cn/abzdfsbgs/c104050/201904/d2bc461469c34085b904a1337d6e7c43.shtml'],
          ],
          links: [['《华夏意难平》· 回看战时川西粮站与运粮人', '../yinanping/index.html#record-civilian-late-jinchuan-porters']],
        },
      },
      {
        id: 'gurkha-tibet-border-settlement', kind: 'main', scope: 'external', date: '1788—1792年',
        title: '廓尔喀两次入藏，议和后山口两边怎样退兵',
        summary: '廓尔喀与西藏方面因贸易、款项和边地处置发生争执。第一次出兵后双方暂时议和，争议没有解决，1791年后藏再次遭到进攻。福康安、海兰察会同藏地方面反攻，战事越过喜马拉雅山口。其后双方撤出互占地点，吉隆、聂拉木等恢复后藏管辖。',
        geography: '吉隆、聂拉木等山口连接后藏与尼泊尔。扎什伦布寺在日喀则，是第二次入藏时遭掠的地点。越过山口的进军范围和撤军以后的地方管辖各有时点。',
        events: ['gurkha-tibet-war'], people: [], pairs: [],
        detail: {
          stages: [
            {date: '1788—1789年', title: '首次交战暂时停下，款项争议延续', text: '廓尔喀军进入后藏。参与交涉的巴忠等推动议和，前线一度缓和。第一次约定如何履行，在随后交涉中仍有争议。'},
            {date: '1791年', title: '战事再起，扎什伦布寺遭到抢掠', text: '廓尔喀再次出兵，夺取若干后藏据点并攻到日喀则附近。清廷随后调遣福康安、海兰察等带兵支援。'},
            {date: '1792年', title: '清军跨山反攻，议和后各自退出', text: '清军收复吉隆等地后越过热索桥。按《清史稿》，廓尔喀请和后，清军撤出其在河桥以西取得的地点，吉隆、聂拉木、宗喀等归还后藏。清廷随后调整驻藏军政安排。'}
          ],
          sources: [
            ['《清史稿》卷五二九〈廓尔喀〉· 两次入藏、议和及撤兵地点', 'https://zh.wikisource.org/zh-hans/清史稿/卷529'],
            ['国立故宫博物院南部院区《远方的战争》· 清宫战图和文献', 'https://south.npm.gov.tw/ckfinder/userfiles/files/%E9%81%A0%E6%96%B9%E7%9A%84%E6%88%B0%E7%88%AD%E5%B1%95%E8%A6%BD%E6%89%8B%E5%86%8A.pdf#page=9']
          ],
          links: [['日喀则、吉隆与加德满都的位置', '#event/gurkha-tibet-war']]
        }
      }
    ]
  }
]);
