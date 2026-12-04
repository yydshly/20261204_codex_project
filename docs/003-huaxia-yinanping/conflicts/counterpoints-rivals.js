(() => {
  const atlas = window.ConflictAtlas;
  const shiji = ['《史记》卷一一〇〈匈奴列传〉', 'https://zh.wikisource.org/wiki/史記/卷110'];
  const hanshu = ['《汉书》卷九四上〈匈奴传〉', 'https://zh.wikisource.org/wiki/漢書/卷094上'];
  const tang = ['《旧唐书》卷一九六上〈吐蕃传〉', 'https://zh.wikisource.org/zh-hans/舊唐書/卷196上'];
  const potala = ['西藏自治区文化和旅游厅｜布达拉宫的壁画与传承', 'https://wlt.xizang.gov.cn/ztzl_69/tuanjie/202206/t20220610_302323.html'];
  const goyozei = ['京都国立博物馆藏｜后阳成天皇致丰臣秀吉的书信', 'https://emuseum.nich.go.jp/detail?content_base_id=101050&content_part_id=1&content_pict_id=0&langId=en&webView=0'];
  const investiture = ['大阪历史博物馆藏｜明朝册封丰臣秀吉的文书', 'https://dom.ocm.osaka/treasure/sp/5/'];
  const diary = ['联合国教科文组织《世界记忆名录》｜李舜臣《乱中日记》', 'https://www.unesco.org/en/memory-world/nanjung-ilgi-war-diary-admiral-yi-sun-sin'];
  const surrender = ['国家档案局｜南京受降备忘录、降书与影像', 'https://www.saac.gov.cn/zt/2014-08/26/content_63967_2.htm'];
  const huainan = ['《资治通鉴》卷二九四｜陈觉议和、献地和交城文书', 'https://zh.wikisource.org/wiki/資治通鑑/卷294'];
  const nantang = ['陆游《南唐书》卷二〈元宗本纪〉', 'https://www.shidianguji.com/zh/book/SK0957/chapter/1la05031g2m2b'];
  const northwest = ['故宫博物院｜左宗棠收复新疆始末', 'https://www.dpm.org.cn/explode/others/209979.html'];
  const kashgar = ['英国图书馆印度事务部档案｜喀什噶尔通商协定及驻员交涉', 'https://qdl.qa/en/archive/81055/vdc_100057497980.0x00005b'];
  const burma = ['中国第二历史档案馆｜1942年中国远征军入缅作战文电', 'https://www.saac.gov.cn/zt/2014-09/15/content_66944_4.htm'];
  const taierzhuang = ['中国第二历史档案馆｜台儿庄电报和战斗详报', 'https://www.saac.gov.cn/zt/2014-09/03/content_65286_2.htm'];

  atlas.events.push({
    id: 'tang-songzhou-638', era: 'middle', dynasty: '唐', title: '松州交战与唐蕃和亲', start: 638, end: 641, date: '638—641年', type: 'polity', region: '西南',
    summary: '吐蕃赞普松赞干布兵至松州。唐廷遣将增援，吐蕃随后撤军，再遣使求婚。唐廷于641年送文成公主入吐蕃。',
    sides: ['唐', '吐蕃'], people: [['唐太宗', '先派兵援松州，后接受和亲'], ['松赞干布', '吐蕃赞普，派兵与遣使交替进行']],
    outcome: '吐蕃退出松州战场，唐方继续管辖州城。双方此后通过使节和婚姻维持联系。',
    causes: ['吐蕃与唐争取同青藏高原东缘诸政权交往，吐谷浑是其中的枢纽。', '唐将侯君集等奉命前往松州，吐蕃撤军后仍希望通过使节与唐廷建立关系。'],
    territory: {kind:'并无直接变更', before:'松州是唐朝州城，位于今四川松潘一带。', after:'吐蕃撤军，两方建立婚姻关系，松州继续由唐管辖。'},
    significance: '早期唐蕃关系在边地交战、撤军与朝廷交涉之间转换。松州攻守与后来河西、安西争夺处在不同阶段。',
    places: [{name:'松州',lon:103.60,lat:32.64,note:'约今四川松潘，唐蕃交锋的州城一带'}, {name:'逻些',lon:91.13,lat:29.66,note:'约今拉萨，吐蕃政治中心'}],
    stages: [['638年','松州交战与撤军','吐蕃进至松州，唐廷遣军应对，吐蕃随后撤出。'], ['641年','唐蕃和亲','松赞干布遣禄东赞迎接文成公主，双方结成婚姻关系。']],
    sources: [tang,potala], limits:'战场位置按古州治范围示意，文成公主的入藏行程另有材料。'
  });

  atlas.people.push(
    {
      id:'chai-rong', name:'后周世宗柴荣', period:'sui-tang', roles:['ruler','military'], context:'五代 · 后周第二位皇帝',
      title:'柴荣为什么反复进军淮南，停兵后又如何接收江北',
      story:'柴荣在高平打退北汉后整顿军队，随后数征淮南。寿州久攻方下，周军接着推进到长江北岸。南唐使者陈觉请求以江北州地换取停战，柴荣接受，并约定南唐官兵与家属先撤，再由后周接城。959年，他把主要用兵方向转到河北。',
      legacy:'后周接手的江北州县后来由宋承继。寿州、楚州与扬州的进退提供了观察宋初南下所继承地理格局的线索。',
      note:'显德五年记录的十四州包括此前攻取的州和议和献地。', events:['later-zhou-southern-tang-war','later-zhou-northern-campaign'],
      sources:[['《资治通鉴》卷二九三·柴荣亲征淮南与寿州受降', 'https://zh.wikisource.org/wiki/資治通鑑/卷293'], huainan]
    },
    {
      id:'li-jing', name:'南唐中主李璟', period:'sui-tang', roles:['ruler'], context:'十国 · 南唐第二位君主',
      title:'李璟失去淮南后，为什么还保得住江南朝廷',
      story:'李璟继承南唐时，淮河至长江之间仍有多个州治。后周进军后，南唐靠寿州等地拖住周军，并调兵增援。援军失利、周军抵江以后，李璟遣陈觉议和，献出江北余地，去帝号称国主，仍在江南维持自己的官署与军队。',
      legacy:'李璟和李煜常以南唐二主并称。李璟在文学记忆中的身份，与《南唐书》所记他在战事、议和和移都中的决定可以合读。',
      note:'958年文书规定的疆界与各州实际易手各有记载，不能都归在同一次交割。', events:['later-zhou-southern-tang-war'], sources:[nantang,huainan]
    },
    {
      id:'yaqub-beg', name:'阿古柏', period:'late-qing', roles:['ruler','military'], context:'晚清 · 来自浩罕，在喀什噶尔建立政权',
      title:'阿古柏怎样扩展控制，又如何利用通商建立外部联系',
      story:'新疆多地起事后，阿古柏自浩罕进入喀什噶尔，排除原有竞争者，逐步向南疆其他绿洲和吐鲁番等地扩展。他与英属印度方面交涉通商、驻员，试图维持外部联系。清军进取北疆和吐鲁番一线时，他在1877年去世，其部属随即分争。',
      legacy:'清方战事记载与英国档案留下两种视角。英方的通商与驻员交涉说明如何接触这个政权，各绿洲的地方管辖须逐处核对。',
      note:'不同史料对其死因叙述不一，此处依据可确定的死亡年份和随后局势。', events:['xinjiang-ili'], sources:[northwest,kashgar]
    },
    {
      id:'modu-chanyu', name:'冒顿单于', period:'qin-han', roles:['ruler','military'], context:'秦汉之际 · 匈奴单于',
      title:'草原诸部重新集结后，冒顿怎样与汉朝交战和议',
      story:'秦汉交替时，冒顿掌握匈奴诸部的指挥权，并向东胡、月氏等方向扩张。汉初韩王信降匈奴，刘邦率兵北上，在平城附近的白登被围。解围以后，汉廷听取刘敬建议，转而用和亲和物资交往求得一段缓和。冒顿在世时双方仍有摩擦。',
      legacy:'白登之围成为汉匈早期关系最常见的故事。司马迁、班固把这段交锋编入匈奴传记，今天可与两书中的汉帝本纪合读。',
      note:'早期匈奴方面的文字传世很少，白登细节主要由汉代史籍叙述。', events:['han-xiongnu-early'], sources:[shiji,hanshu]
    },
    {
      id:'songtsen-gampo', name:'松赞干布', period:'sui-tang', roles:['ruler'], context:'唐初 · 吐蕃赞普',
      title:'从松州撤军以后，松赞干布为什么还向唐廷派人',
      story:'唐初吐蕃兴起，松赞干布派使者到长安，随后在吐谷浑和松州一带以军事行动施压。唐廷组织援军，吐蕃撤出松州，继续遣使求婚。641年，吐蕃大臣禄东赞迎文成公主入藏。松赞干布去世后，唐与吐蕃又因高原东缘和西域的控制发生争夺。',
      legacy:'布达拉宫的文成公主入藏题材壁画保留了后世理解这段关系的方式。官方史传与后世壁画可并读。',
      note:'史传有不同译写，《旧唐书》称其为弃宗弄赞。', events:['tang-songzhou-638'], sources:[tang,potala]
    },
    {
      id:'toyotomi-hideyoshi', name:'丰臣秀吉', period:'ming-qing-era', roles:['ruler'], context:'日本安土桃山时期 · 发动侵朝战争的执政者',
      title:'丰臣秀吉在日本掌权后，为何把战争推向朝鲜',
      story:'丰臣秀吉控制日本主要诸侯后，要求朝鲜接受其对外扩张安排，并于1592年下令出兵。日军攻入朝鲜都城，明廷遣军援朝，朝鲜水军和地方抵抗继续维系后方。谈判期间，明廷用册封处理交涉，秀吉一方仍有其他要求。和议破裂后他再度发兵，1598年病逝，日军随后撤离半岛。',
      legacy:'京都国立博物馆收藏后阳成天皇就出兵所写的书信。大阪历史博物馆保存了明廷册封秀吉的文书，两件实物记录了出兵和交涉的不同环节。',
      note:'关于出兵目标和议和条件，应把日方书信与明廷册封文书、朝鲜记录对读。', events:['imjin-war'], sources:[goyozei,investiture]
    },
    {
      id:'yi-sun-sin', name:'李舜臣', period:'ming-qing-era', roles:['military'], context:'朝鲜王朝 · 水军统帅',
      title:'朝鲜多地失守后，李舜臣怎样把海上的抵抗延续下来',
      story:'1592年日军入侵，朝鲜陆上接连失地。李舜臣率朝鲜水军在南岸多处交战，保护沿岸通道并威胁日军运输。1597年复任水军统帅后，他继续率部迎敌。1598年，明朝与朝鲜水师在露梁与日军交战，李舜臣在战斗中阵亡。其生前日记也记录了粮饷、人事和士兵生活。',
      legacy:'李舜臣的《乱中日记》原稿列入联合国教科文组织《世界记忆名录》。日记把后世的名将形象和战争中每天要处理的事务联系起来。',
      note:'《乱中日记》反映日记作者能接触到的战情，合读明朝与日本的材料才能看到更大范围。', events:['imjin-war'], sources:[diary,investiture]
    },
    {
      id:'he-yingqin', name:'何应钦', period:'resistance-and-civil', roles:['military'], context:'全面抗战与战后 · 中国陆军总司令',
      title:'南京受降以前，中国陆军总部已在交涉什么',
      story:'日本宣布投降后，何应钦代表中国战区最高统帅部安排受降。中国陆军总部先向冈村宁次送交备忘录，规定停战、部队留驻与受降准备。9月9日，何应钦在南京代表中国战区受降。各地随后依各自安排受降、缴械和接管。',
      legacy:'中国第二历史档案馆保留了备忘录、降书照片与受降会场影像，今天仍可对照受降前工作与仪式现场。',
      note:'人物篇聚焦1945年中国战区受降，具体地方接管见相关事件。', events:['china-theater-surrender-1945'], sources:[surrender]
    },
    {
      id:'okamura-yasuji', name:'冈村宁次', period:'resistance-and-civil', roles:['military'], context:'日军中国派遣军总司令 · 中国战区日方降书签署人',
      title:'从统率侵华日军到签署中国战区的降书',
      story:'日本投降时，冈村宁次任日军中国派遣军总司令。日方授权他向中国战区最高统帅投降。他收到中国陆军总部关于停止作战和集中受降的备忘录，随后在南京签署降书。所属各地日军的缴械、移交和遣返仍需一地一地落实。',
      legacy:'南京签字的照片和电影资料保存至今。中文档案中亦可见“冈村宁茨”等不同写法。',
      note:'此处采用派遣军职务和受降文件所载身份，地方受降范围另有分区命令。', events:['china-theater-surrender-1945'], sources:[surrender]
    }
  );

  atlas.relationships.push(
    {
      id:'chai-rong-li-jing-huainan', period:'sui-tang', kind:'negotiation', people:['chai-rong','li-jing'],
      title:'柴荣推进到江边以后，李璟用哪些条件结束战争',
      story:'柴荣需要控制淮河州城，再把水军与粮运接到长江。李璟需要拖住南下的周军，维持江北屏障。寿州陷落、周军抵江后，李璟从增援转向交涉。议和规定以长江为界，部分州县须等南唐官兵与家属撤离才交城。南唐维持江南政务，后周接下新的州县。',
      legacy:'两方史书记载的交涉对象和地名可以对照，攻下的州城与经文书交接的州县各有处置。', sources:[huainan,nantang]
    },
    {
      id:'zuo-zongtang-yaqub-beg', period:'late-qing', kind:'field', people:['zuo-zongtang','yaqub-beg'],
      title:'左宗棠靠哪条通道推进，阿古柏又依靠哪些联系',
      story:'左宗棠所部从陕甘、河西筹运人员和物资，先恢复北疆要点再转入南疆。阿古柏依靠喀什噶尔等绿洲征收与调兵，另外与英属印度等方面交涉。两边用来维持军队的路线各不相同。清军南进后，阿古柏政权瓦解，俄占伊犁仍须另行交涉。',
      legacy:'清方记载可看粮运与军政进程，英方档案可核通商交涉及其实际局限。', sources:[northwest,kashgar]
    },
    {
      id:'li-zongren-dai-anlan-fronts', period:'resistance-and-civil', kind:'field', people:['li-zongren','dai-anlan'],
      title:'从徐州到缅甸，李宗仁与戴安澜分别争取什么时间',
      story:'1938年李宗仁指挥第五战区在台儿庄一带作战，为徐州以北防线争取主动。1942年戴安澜率第二〇〇师在同古迎战，掩护缅甸战局中的部队集结与调整。两人分属不同时点和战区。徐州会战关系国内铁路枢纽，入缅远征牵动盟军协作与入华运输。',
      legacy:'把两处战场的战报并读，可以看出持续运输、后续接应对正面防御与跨境协作分别有什么分量。', sources:[taierzhuang,burma]
    },
    {
      id:'liu-bang-and-modu', period:'qin-han', kind:'field', people:['liu-bang','modu-chanyu'],
      title:'刘邦与冒顿为何在白登交锋后转向和亲',
      story:'刘邦北进起于韩王信降匈奴，汉廷试图稳住代地。冒顿已经能动员多部。短时间内，汉方朝廷能号令的资源与远方战地实际能用的兵粮有落差。白登脱围后，汉廷用和亲调整与匈奴的关系，匈奴单于也接受了这一阶段的交往。',
      legacy:'白登之围与后来和亲经常在史书中连写，成为理解汉初恢复国力和北边压力的参照。', sources:[shiji,hanshu]
    },
    {
      id:'taizong-and-songtsen', period:'sui-tang', kind:'negotiation', people:['tang-taizong','songtsen-gampo'],
      title:'唐太宗与松赞干布怎样从争夺松州走到和亲',
      story:'对松赞干布而言，吐谷浑和松州位在吐蕃走向高原东缘的方向。唐廷要维持州城的防务，先遣军增援。吐蕃撤兵以后，两边重新通过使节交涉，文成公主入藏。由战事到和亲的转换，取决于双方都能继续同对方谈边地和交往。',
      legacy:'史传留下交战过程，布达拉宫壁画则把文成公主入藏留在后世的公共记忆中。', sources:[tang,potala]
    },
    {
      id:'hideyoshi-and-yi-sun-sin', period:'ming-qing-era', kind:'field', people:['toyotomi-hideyoshi','yi-sun-sin'],
      title:'丰臣秀吉筹划跨海出兵，李舜臣守住了哪条联系',
      story:'丰臣秀吉在日本发出出兵命令，日军必须用船从日本调兵和运输物资。朝鲜水军依靠南部沿岸持续抵抗，李舜臣在日记里留下军情、口粮和人员的忧虑。两人的处境处在同一场战争的两端。明军援朝、陆上战局和议和也分别改变了战争走向。',
      legacy:'日本馆藏的书信和明廷册封文书，可以与今天列入《世界记忆名录》的《乱中日记》对读。', sources:[goyozei,investiture,diary]
    },
    {
      id:'he-and-okamura-surrender', period:'resistance-and-civil', kind:'negotiation', people:['he-yingqin','okamura-yasuji'],
      title:'何应钦受降，冈村宁次签字，命令怎样传到各地',
      story:'日本宣布投降后，中国陆军总部用备忘录布置停战与受降，冈村宁次作为日方授权代表处理其所辖部队的服从和移交。南京仪式确定中国战区总受降，各战区的缴械、撤出和行政接收另有手续。两人的档案把宣告投降与地方管辖变化连接起来。',
      legacy:'9月9日的会场影像保留了正式仪式。备忘录和各地接收记录提供仪式前后的证据。', sources:[surrender]
    }
  );
})();
