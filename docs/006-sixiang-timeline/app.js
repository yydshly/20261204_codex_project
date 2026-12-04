(() => {
  "use strict";

  const entries = [...window.SIXIANG_DATA].sort((a, b) => a.start - b.start || a.end - b.end);
  const themes = window.SIXIANG_THEMES;
  const periods = [
    { key: "origins", label: "史前至西周", range: "约前5000—前771年", from: -Infinity,
      focus: "从半坡的陶窑、良渚的水坝，到二里头作坊的围墙，遗址让我们看见分工和权力。商周的卜辞、铭文又让人读到统治者怎样解释祭祀和服从。至于被征调者如何看待这些事，需要另寻证据。" },
    { key: "classics", label: "春秋至两汉", range: "前770—公元220年", from: -770,
      focus: "列国争论从德礼、兼爱、无为到赏罚。进入帝国，同一部经书又可以由不同经师解释。读伏生、董仲舒、刘歆、王充和郑玄，可以追问一种读法怎样获得教授、议政和取士的资格。" },
    { key: "medieval", label: "魏晋至隋唐五代", range: "220—960年", from: 220,
      focus: "何晏、王弼与嵇康争论圣人有无情感、礼法怎样安顿人的生活，郭象另问万物怎样成其自身。佛教在华又要经过校经、译场、讲学和宗派建制，才能看见僧肇、智顗、玄奘与韩愈各自回应的是什么。" },
    { key: "later", label: "宋元明清", range: "960—约1800年", from: 960,
      focus: "先看北宋官贷，再读朱熹、陆九渊和王阳明怎样检验学问。明清易代后，黄宗羲在学校议政上寻找出路，顾炎武、王夫之从地方权限和历史后果立论，戴震则追问掌权者为什么容易把自己的意见当作道理。" },
    { key: "transform", label: "晚清与民国", range: "约1800—1949年", from: 1800,
      focus: "魏源重估该学哪些知识，严复译进化论，变法者与革命者争论怎样改变制度。五四前后，胡适与李大钊又争论调查具体问题和用共同理论组织行动的关系。女权、新文化、科学与人生观、乡村建设各有实践的场所。" },
    { key: "today", label: "1949年至今", range: "1949年—当代", from: 1949,
      focus: "从建设、批评和经济体制之争，读到华语思想家怎样重新解释传统。改革开放后，检验结果还要问：增长惠及谁，居民能查到哪些环境信息，骑手能否对派单、计时规则提出异议？" }
  ];
  const chapters = {
    origins: ["共同生活怎样成为王权要解释的事", "聚落的协作、王室的强制、周人的天命，是三种性质不同的线索。到西周，铭文已经让人读到一条可以反问统治者的理由：如果在位者失德，他的统治还凭什么成立？"],
    classics: ["诸子争论怎样做人，也争论怎样治国", "德礼、兼爱、无为、赏罚给出了彼此竞争的尺度。帝国建立以后，争论并未结束。盐铁收入该如何用、女子为何要读书、灾异能否警告君主，让不同答案重新面对制度和日常生活。"],
    medieval: ["注书、译经与礼仪之争", "注释一部古书可以改变人们理解万物的方式，翻译一个词也需要重审整套论证。唐代迎佛骨之争又把问题带到朝廷：个人相信什么，与君主应当公开尊崇什么，是不同层次的决定。"],
    later: ["道理怎样经过读书、行事和公议的检验", "借贷救荒要面对地方如何执行，知行之辩要面对人能否真的照料父母。到了徐光启、黄宗羲、戴震，读者还能分别从证明能否复核、权力能否被批评、当事人的感受能否被听见来检验一个主张。"],
    transform: ["从自强求知到重建共同生活", "译书、立宪与革命改变了提问的场所。知识来自哪里、谁算有发言权的国民、农民和女性凭什么改变自己的处境，都可以对照不同当事人的主张与行动来读。"],
    today: ["制度的承诺怎样由当事人检验", "讨论社会主义建设和改革，需要区分公开主张、实际执行和事后反思。到了就业、环境与算法决策，读者可以拿具体资料继续追问：衡量谁的处境，用什么尺度，受到影响的人怎样要求复核？"]
  };
  const readings = window.SIXIANG_READINGS;
  const cases = [...window.SIXIANG_CASES].sort((a, b) => Number(a.date.match(/\d{4}/)[0]) - Number(b.date.match(/\d{4}/)[0]));
  const lineages = new Map((window.SIXIANG_LINEAGES || []).map(line => [line.id, line]));
  const traditionalLineages = new Set(["confucian-line", "buddhist-line", "daoist-line"]);
  const lineageStages = new Map([...lineages.values()].flatMap(line => line.stages.map(stage => [stage.id, { line, stage }])));
  const concepts = window.SIXIANG_CONCEPTS || [];
  const conceptGroups = [...new Set(concepts.map(item => item.group))];
  const conceptIndex = new Map(concepts.map(item => [item.id, [item.term, item.group, item.tradition, item.era, item.brief,
    item.problem, item.misuse, ...item.links.map(link => link.label)].join(" ").toLocaleLowerCase()]));
  const lineageConnections = [
    { stages: ["daoist-wei-jin-paths", "confucian-wei-tang"], text: "同一位王弼注过《老子》和《周易》。读他的老学，再看唐人怎样把他的《易》注收入官修《周易正义》。" },
    { stages: ["xuanzang-yogacara", "confucian-modern-reconstruction"], text: "从玄奘译编的《成唯识论》，读到熊十力受唯识训练以后，怎样借《周易》重新解释体与用。" },
    { stages: ["modern-humanistic-buddhism", "confucian-modern-reconstruction"], text: "太虚读过熊十力的《新唯识论》，在书评中追溯他怎样从欧阳竟无学习《成唯识论》，再转向自己的解释。" }
  ];
  const titles = { timeline: "思想时间线", threads: "思想脉络", topics: "中外思想专题", exchange: "交流与传播", books: "书与原典", practice: "现实参照", sources: "史料索引" };
  const $ = (s) => document.querySelector(s);
  const results = $("#results");
  const query = $("#query");
  const topic = $("#topic");
  const reading = $("#reading");
  const mainNav = [...document.querySelectorAll(".top-nav a[data-view]")];
  const lookup = new Map(entries.map(entry => [entry.id, entry]));
  const periodOf = entry => periods.reduce((period, next) => next.from <= entry.start ? next : period, periods[0]);
  const exchangeChannels = {
    people: ["人物往来", "跟着出使者、僧侣、商人、教师或学生走，看看谁为他们引路，谁在抵达之后提出新问题。"],
    books: ["书籍与翻译", "把底本、译本和再版放在一起，追踪术语和用途怎样随新的读者改变。"],
    trade: ["贸易与物产", "从遗址、货签、船货和交易规则出发，查明物品流动是否伴随工艺、组织或生活方式的改变。"],
    institutions: ["机构与规则", "查看寺院、学校、官府和国际组织如何选择、资助、限制或实行外来的做法。"]
  };
  const exchanges = [...(window.SIXIANG_EXCHANGES || [])].sort((a, b) => a.year - b.year);
  const exchangeById = new Map(exchanges.map(item => [item.id, item]));
  const exchangePeriod = item => periodOf({ start: item.year });
  const exchangePeriods = new Set(exchanges.map(item => exchangePeriod(item).key));
  const exchangeIndex = new Map(exchanges.map(item => [item.id, [item.title, item.date, item.route, item.question, item.context,
    item.transfer, item.change, item.outcome, item.limit, item.today, ...item.channels.map(key => exchangeChannels[key][0]),
    ...item.sources.map(source => source.label)].join(" ").toLocaleLowerCase()]));
  const exchangeComparisons = window.SIXIANG_EXCHANGE_COMPARISONS || [];
  const supplements = [...(window.SIXIANG_SUPPLEMENTS || [])].sort((a, b) => a.year - b.year);
  const bookGuides = new Map((window.SIXIANG_BOOK_GUIDES || []).map(guide => [guide.period, guide]));
  const bookResources = window.SIXIANG_BOOK_RESOURCES || [];
  const readingPaths = new Map((window.SIXIANG_READING_PATHS || []).map(path => [path.id, path]));
  const pathStageSources = stage => [...stage.sources, ...stage.case.sources, ...stage.comparison.sources];
  const pathStageIndex = new Map([...readingPaths.values()].flatMap(path => path.stages.map(stage => [stage, [
    path.title, stage.title, stage.date, stage.change, ...(stage.keywords || []), stage.case.title, stage.case.body, stage.comparison.title,
    stage.comparison.body, stage.limit, stage.today, ...pathStageSources(stage).map(source => source.label)
  ].join(" ").toLocaleLowerCase()])));
  const readingBacklinks = new Map();
  for (const path of readingPaths.values()) {
    for (const stage of path.stages) {
      for (const link of stage.links) {
        const params = new URLSearchParams(link.href.split("?")[1]);
        for (const key of ["node", "study", "essay", "case", "stage", "exchange"]) {
          const id = params.get(key);
          if (id) {
            const destinations = readingBacklinks.get(id) || [];
            destinations.push({ path, stage });
            readingBacklinks.set(id, destinations);
          }
        }
      }
    }
  }
  const guideIndex = new Map([...bookGuides.values()].map(guide => [guide.period, [
    guide.title, guide.focus, ...guide.keywords, ...guide.steps.flatMap(step => [step.title, step.body, ...step.sources.map(source => source.label)])
  ].join(" ").toLocaleLowerCase()]));
  const essays = new Map(supplements.map(item => [item.id, item]));
  const essayPeriod = item => periodOf({ start: item.year });
  const essayRegions = { china: "中国", world: "海外" };
  const essayHeading = item => item.scholar && !item.title.includes(item.scholar) ? item.scholar + " · " + item.title : item.title;
  const overseasTracks = {
    "ancient-order": ["古代王权与宗教秩序", "从两河与埃及的王权和神意，读到波斯的王室铭文与犹太律法。可沿这些材料比较正当性怎样被写下，以及个人与共同体要承担哪些义务。"],
    "south-asia": ["南亚的修行、知识与平等", "从吠陀祭礼、奥义书与佛教论证，读到冈格沙怎样讨论证据，莫卧儿宫廷怎样记录差异，再到安贝德卡尔把反种姓组织为现代公共问题。"],
    "europe-knowledge": ["希腊与欧美的知识方法", "从古希腊对自然的解释和辩论，读到近代怀疑、因果与理性批判，再到演化、时空、科学纠错和信息理论。从不同时期的原典及实验中追问什么证据能改变判断。"],
    "europe-politics": ["欧美的政教、权利与制度", "从政教秩序与启蒙，读到斯密的分工、哈耶克的价格讨论，再读阿伦特的公共行动、福柯的规训和当代权利争论。分别查个人、市场与制度怎样改变彼此的活动。"],
    "islamic": ["伊斯兰世界的信仰与学术", "从阿拔斯时期的神学辩论与代数，读到哲学家怎样解释经文、比鲁尼怎样理解印度社会、伊本·赫勒敦怎样检验历史，最后看奥斯曼的印刷与知识传播。"],
    "east-asia": ["东南亚佛教与日本思想", "从东南亚的佛教制度，读到日本学者重释儒学与国学、福泽谕吉编写新教材，以及京都学派回应欧洲哲学。沿旅行、译书和学校记录追查交流。"],
    "global-justice": ["殖民、平等与共同资源", "从非洲与美洲的奴役辩论读到独立、泛非主义和反歧视调查，再看污染风险、灌溉和原住民土地权。谁能留下证据、制定规则、决定资源怎么用？"]
  };
  const essayConnections = [
    ["mesopotamian-creation-flood", "achaemenid-kingship", "居鲁士攻取巴比伦后以当地的铭文语言为新王权立论。可从两河神话里的神与王，接读新统治者如何借重当地神庙的传统。"],
    ["vedic-ritual-cosmos", "upanishadic-self-release", "奥义书在吠陀文献内部重新解释祭礼。把对祭品、宇宙与人的对应关系读到自我、死亡与解脱，就能看见问题怎样转入人的认识。"],
    ["upanishadic-self-release", "jainism-nonviolence", "两者都追问如何摆脱轮回。可接着看耆那行者怎样把这一问题落实到日常戒行和对其他生命的责任。"],
    ["indian-madhyamaka-pramana", "shankara-advaita-vedanta", "印度佛教把认识如何成立发展为专门论证，商羯罗则要求辨析经验世界的认识与有关梵的知识。可用两篇对读论证的范围。"],
    ["indian-madhyamaka-pramana", "huayan-fazang", "印度佛教的缘起论经译介进入东亚。可接读法藏怎样从汉译《华严经》另立问题，讨论事物怎样可以同时互相依待。"],
    ["shankara-advaita-vedanta", "world-ambedkar-anti-caste", "古典解脱理论与现代反种姓论争相隔多个世纪。跨期读可以追问安贝德卡尔为何把改变现实中的身份等级列为急务。"],
    ["greek-nature-to-socrates", "world-aquinas-scholasticism", "古希腊哲学提出哪些事物可以通过推理解释。经拉丁译介，亚里士多德著作后来成为欧洲大学讨论自然与信仰关系的材料。"],
    ["stoics-and-skeptics", "augustine-cities-church", "奥古斯丁在《上帝之城》中讨论斯多亚派。这一转折可以从共同的问题读起：个人的德行、政治成败与最终幸福有什么关系。"],
    ["world-aquinas-scholasticism", "world-avicenna-ghazali-averroes", "亚里士多德著作在阿拉伯语与拉丁语阅读中进入不同论争。可按各方如何处理信仰、知识与解释资格来对读。"],
    ["world-renaissance-reformation", "world-scientific-revolution", "先看校勘、翻译与印本怎样让读者核对一部经典，再看观测与可重复论证怎样挑战自然知识中的权威。"],
    ["world-hegel-marx", "china-marxism-new-democracy", "从马克思怎样改写德国哲学的问题读到中文译介，再查马克思主义在中国农村、抗战与政治组织条件下怎样被转用。"],
    ["world-suffrage-labor", "world-contemporary-feminist-care", "争取选举权和劳动保护之后，家庭里谁承担照料仍然影响公共参与。可继续读从公民资格扩展到照护和经济依赖的过程。"],
    ["world-contemporary-feminist-care", "china-marriage-care-work", "两条线都可以追问日常照料怎样进入公共证据。对读照护伦理中的评价条件和时间日志实际记录的活动。"],
    ["early-islamic-theology-philosophy", "world-avicenna-ghazali-averroes", "早期神学论争和希腊著作的阿拉伯语译介形成了不同论证工具。读下去可以看到三位作者怎样重新划定哲学证明与经文解释的范围。"],
    ["early-islamic-theology-philosophy", "tang-jingjiao-translation", "唐代景教碑记录了西亚基督宗教在华传译，同期东方教会也在阿拔斯宫廷解释其教义。可对读同一传统在两种政治环境中如何陈述自己。"],
    ["southeast-asian-buddhist-kingship", "tang-esoteric-ritual", "义净经东南亚海路往返，与唐代译场材料相接。再读唐密如何经青龙寺传入日本，可以比较两条有旅行和学习记录的佛学交流路径。"],
    ["world-tokugawa-kokugaku", "world-kyoto-school", "国学重查古典文字，京都学派则使用近代大学哲学重新讨论经验。接读可看日本思想家在两个时期怎样重选解释传统的方法。"],
    ["world-valladolid-colonialism", "world-latin-american-republics", "殖民辩论先问征服者有何权力；独立运动又把问题转向共和国由谁组成，哪些人能实际取得公民资格。"],
    ["world-latin-american-republics", "world-latin-american-liberation", "共和国有了法律地位以后，谁能解释贫困和排斥仍然有争议。可从独立时期的公民问题接读后来教育和哲学中当事人的知识。"],
    ["world-pan-africanism", "world-post-independence-africa", "泛非运动把自决组织成跨国诉求。独立取得主权以后，恩克鲁玛等人继续追问贸易、财政和国际组织怎样影响实际的自主。"],
    ["world-latin-american-liberation", "world-indigenous-land-autonomy", "从要求让被排斥的人解释自己的处境，接读原住民社群怎样用参与、协商和土地权把主体地位写进法律。"],
    ["world-critical-public-sphere", "china-rural-community-autonomy", "把公共讨论的条件和村民组织的记录放在一起，核对谁有权提出议题、能在哪一步申诉、意见如何影响预算或规约。"],
    ["china-arithmetic-in-practice", "world-scholar-al-khwarizmi", "从刘徽的算术注和唐代算学课程，接读巴格达的代数写法与后来的拉丁译本。并读可比较算法如何被解释、教授和带到新语言。"],
    ["world-scholar-al-khwarizmi", "world-scholar-al-biruni", "一边用面积图让计算步骤可复核，一边在不同语言间核对历法与年代。接读可追问数学工具怎样进入对一个社会的研究。"],
    ["world-scholar-al-biruni", "world-scholar-ibn-khaldun", "比鲁尼先核对异地知识如何表述，伊本·赫勒敦再问史书所报的人口和军队规模是否与社会条件相合。两种做法可以先后用于查同一条记载。"],
    ["indian-madhyamaka-pramana", "world-scholar-gangesa", "从印度佛教对认识凭据的讨论，接读新正理学如何处理推论和反例。分别圈出两套论证允许怎样推翻一个判断。"],
    ["world-scholar-al-biruni", "world-scholar-abul-fazl", "读外来学者如何记录印度的历法和信仰，再读莫卧儿宫廷如何登记行政区、岁入和各群体的知识。两部书服务的读者和目的各有侧重。"],
    ["world-valladolid-colonialism", "world-scholar-ahmad-baba", "一篇追问征服者取得支配权的依据，一篇检视跨撒哈拉奴隶贸易如何认定可以奴役谁。并读可辨认不同论证各保护了哪些人。"],
    ["world-scholar-ahmad-baba", "world-scholar-zera-yacob", "从西非学者用法律传统限制奴役理由，接读埃塞俄比亚思想文本如何用推理检验宗教习俗。比较各自认为哪些权威可以被质疑。"],
    ["world-renaissance-reformation", "world-scholar-muteferrika", "印刷为不同地区增加了查阅和复用文本的办法。对读欧洲宗教争论中的印本与奥斯曼印刷所获准刊印的词典、地理书。"],
    ["scholar-adam-smith", "world-hegel-marx", "先读斯密以工序解释分工为何增产，再读马克思怎样利用工厂法和工作日材料追问增产怎样分配、劳动由谁控制。"],
    ["scholar-john-snow", "china-rural-cooperative-health", "斯诺追查疾病沿何种暴露途径传播，农村合作医疗的地方档案则记录服务如何办到村里。用两组材料区分找病因和组织防治所需的证据。"],
    ["world-tokugawa-kokugaku", "scholar-fukuzawa-yukichi", "从德川时期学者重释古典，接读明治时期福泽怎样写新式教材。比较谁能获得教育、哪类知识被列为重要。"],
    ["scholar-fukuzawa-yukichi", "china-late-qing-school-implementation", "由福泽的教材、学校和报刊，接到清末章程如何参照日本逐步增设学科的做法，再查河南长葛的校数和科目记录。两国材料各能说明制度落地的哪一环？"],
    ["scholar-du-bois", "world-pan-africanism", "从费城逐户调查怎样呈现工作与住房差距，接读杜波依斯等人的跨国组织怎样把种族不平等写进公开诉求。"],
    ["scholar-adam-smith", "scholar-keynes", "斯密用市场范围解释分工的扩展，凯恩斯追问投资和需求为何可能不足以维持充分就业。把两篇放在一起，可对照生产能力怎样提高，以及现有能力能否找到需求。"],
    ["scholar-jane-jacobs", "world-critical-public-sphere", "从街区居民争论公路规划的实际过程，接读公共领域理论。可用档案检查谁参加了讨论，意见在什么时候进入决定。"],
    ["scholar-rachel-carson", "china-environmental-transition-costs", "先看卡森怎样把生态风险带进公开听证，再看污染监测和治理记录如何使某项成本可以被追问。分别标出谁收集数据、谁作决定。"],
    ["scholar-elinor-ostrom", "china-rural-community-autonomy", "把尼泊尔灌区的分水、维护与纠纷记录，同中国村级自治的议事材料对读。比较一项共同规则怎样由使用者制定、修订和执行。"],
    ["world-descartes-method", "world-hume-causation", "从笛卡尔为判断寻找可靠开端，接读休谟如何检查经验中的重复为什么会形成期待。两篇都追问把握从何而来，采用的检验方法不同。"],
    ["world-hume-causation", "world-kant-critique", "康德在1783年《未来形而上学导论》序中回应休谟。可对读因果必然性的问题，以及康德怎样把它转到经验判断何以可能。"],
    ["world-kant-critique", "world-popper-kuhn-science", "跨期对读可追问认识的条件如何显露出来。康德讨论经验如何可能，波普尔与库恩分别考察经验反驳和研究共同体变动。"],
    ["china-sunzi-strategy", "world-game-theory", "跨期比较两类文本怎样说明人会根据掌握的信息和对他人选择的预期改变决定。可用资源分配或公共服务的例子讨论代价。"],
    ["china-shenkuo-mengxi", "world-scientific-revolution", "从沈括记录仪器与所见现象，接读欧洲科学革命中怎样把观察、实验和数学说明写到可复核。两个时期各有材料与检验条件。"],
    ["world-darwin-evolution", "china-textual-criticism-and-excavation", "跨期读两种重建过去的办法。达尔文用形态、遗存与分布相互校验，考古工作者用遗址位置与物证校验文献叙述。两者分别面对无法直接目击的变化。"],
    ["world-turing-shannon-info", "china-arithmetic-in-practice", "刘徽讨论算法的步骤与理由，图灵追问哪些任务能由通用规则完成，香农另问消息怎样传递。沿同一问题比较程序、可计算性和通信各需什么证据。"],
    ["world-nietzsche-values", "world-freud-unconscious", "从尼采追问评价的来源，到弗洛伊德追问行动者能在多大程度上辨认动机。分别检查社会历史证据与个体叙述能支撑哪一种解释。"],
    ["world-hayek-spontaneous-order", "china-reform-liberal-new-left", "把价格如何传递分散信息，同中国改革后关于市场和权利的争论并读。分别核对信息怎样形成，以及哪些人的成本能够进入价格与公共讨论。"],
    ["world-arendt-public-action", "world-foucault-knowledge-power", "阿伦特追问谁能在公共场所发言与行动，福柯追问谁的陈述能被机构记录并用于决定。可查意见进入两类程序的具体条件。"],
    ["china-qianjia-evidential-learning", "china-textual-criticism-and-excavation", "从清代校勘怎样核对字句和版本，接读民国疑古论争与殷墟田野记录。分别说清两类证据可以修正关于古代的哪一层叙述。"]
  ];
  const essaySources = item => [...item.sources, ...item.case.sources, ...item.comparison.sources, ...(item.work?.sources || [])];
  const essayIndex = new Map(supplements.map(item => [item.id, [item.title, item.date, item.inherited, item.changed, item.reason,
    item.impact, item.limit, item.today, item.case.title, item.case.body, item.comparison.title, item.comparison.body,
    item.scholar, item.question, item.work?.title, item.work?.body,
    ...essaySources(item).map(source => source.label)].join(" ").toLocaleLowerCase()]));
  const studies = new Map((window.SIXIANG_STUDIES || []).map(study => [study.id, study]));
  const studyPeriod = study => periodOf(lookup.get(study.anchor));
  const studyIndex = new Map([...studies.values()].map(s => [s.id, [
    s.title, s.intro, s.date, ...s.topics, ...s.keywords, ...s.sources.map(source => source.label),
    ...s.steps.flatMap(step => [step.date, step.title, step.claim, step.reading, step.impact]),
    s.comparison.title, s.comparison.body, s.today.problem, ...s.today.method, s.today.boundary
  ].join(" ").toLocaleLowerCase()]));
  const textIndex = new Map(entries.map(e => [
    e.id, [e.date, periodOf(e).label, e.title, e.question, e.chinaTitle, e.worldTitle, e.chinaLead, e.worldLead,
      e.china, e.world, e.comparison, e.legacy, ...e.topics, ...(e.keywords || []), ...e.sources.map(s => s.label),
      readings[e.id].change, readings[e.id].limit, readings[e.id].use,
      ...readings[e.id].steps.flatMap(s => [s.when, s.claim])].join(" ").toLocaleLowerCase()
  ]));
  const caseIndex = new Map(cases.map(c => [c.id, [c.title, c.date, c.question, c.action, c.boundary,
    ...c.facts.map(f => f.text), ...c.links.flatMap(l => [l.why, lookup.get(l.node).title]),
    ...c.sources.map(s => s.label)].join(" ").toLocaleLowerCase()]));
  const escape = value => String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = name => '<svg aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  const defaults = { view: "timeline", period: "", topic: "", q: "", node: "", case: "", study: "", lineage: "", path: "", stage: "", region: "", track: "", essay: "", people: "", channel: "", exchange: "", concepts: "" };
  let state = { ...defaults };
  let visibleEntries = entries;
  let visibleStudies = [];
  let observedSections = [];
  let queuedScroll = false;

  function readRoute() {
    const route = location.hash.slice(1);
    const index = route.indexOf("?");
    const view = index < 0 ? route : route.slice(0, index);
    const search = index < 0 ? "" : route.slice(index + 1);
    const params = new URLSearchParams(search);
    const next = { ...defaults, view: Object.hasOwn(titles, view) ? view : "timeline", q: params.get("q") || "" };
    next.period = periods.find(p => p.key === params.get("period"))?.key || "";
    next.topic = themes.find(t => t.name === params.get("topic"))?.name || "";
    next.node = next.view === "timeline" && lookup.has(params.get("node")) ? params.get("node") : "";
    next.study = next.view === "timeline" && studies.has(params.get("study")) ? params.get("study") : "";
    if (next.study) next.node = "";
    next.case = next.view === "practice" && cases.some(c => c.id === params.get("case")) ? params.get("case") : "";
    const line = next.view === "threads" && lineages.get(params.get("lineage"));
    if (line) {
      next.lineage = line.id;
      next.stage = line.stages.find(stage => stage.id === params.get("stage"))?.id || "";
      if (params.get("stage") === "practice") next.stage = "practice";
      next.period = "";
      next.topic = "";
    }
    if (next.view === "threads" && !line && params.get("concepts") === "1") next.concepts = "1";
    if (next.view === "topics") {
      const item = essays.get(params.get("essay"));
      const region = params.get("region");
      const track = params.get("track");
      next.topic = "";
      if (Object.hasOwn(overseasTracks, track)) {
        next.track = track;
        next.region = "world";
      } else if (Object.hasOwn(essayRegions, region)) next.region = region;
      if (params.get("people") === "1") {
        next.people = "1";
        next.region = "world";
      }
      if (item && (!next.region || item.side === next.region) && (!next.track || item.track === next.track)
        && (!next.people || item.scholar)) {
        next.essay = item.id;
        next.period = essayPeriod(item).key;
      }
    }
    if (next.view === "books") {
      next.topic = "";
      const path = readingPaths.get(params.get("path"));
      if (path) {
        next.path = path.id;
        next.stage = path.stages.find(stage => stage.id === params.get("stage"))?.id || "";
        next.period = "";
      }
    }
    if (next.view === "exchange") {
      const channel = params.get("channel");
      const item = exchangeById.get(params.get("exchange"));
      next.topic = "";
      next.channel = Object.hasOwn(exchangeChannels, channel) ? channel : "";
      if (item && (!next.channel || item.channels.includes(next.channel))) {
        next.exchange = item.id;
        next.period = exchangePeriod(item).key;
      }
    }
    return next;
  }

  function hash(next) {
    const params = new URLSearchParams();
    for (const key of Object.keys(defaults)) if (key !== "view" && next[key]) params.set(key, next[key]);
    return "#" + next.view + (params.size ? "?" + params : "");
  }

  function persist(next, replace = false) {
    const nextHash = hash(next);
    if (nextHash !== location.hash) history[replace ? "replaceState" : "pushState"](null, "", nextHash);
    state = next;
  }

  function showReading() {
    reading.scrollIntoView();
    reading.focus({ preventScroll: true });
  }

  function option(value, label) {
    return '<option value="' + escape(value) + '">' + escape(label) + '</option>';
  }

  function lineageRoute(line, stage = "", q = "") {
    return hash({ ...defaults, view: "threads", lineage: line.id, stage, q });
  }

  function readingPathRoute(path, stage = "", q = "") {
    return hash({ ...defaults, view: "books", path: path.id, stage, q });
  }

  function readingPathLink(path, stage, label = stage.title, q = "") {
    return '<a data-entry href="' + escape(readingPathRoute(path, stage.id, q)) + '">' + escape(label) + '</a>';
  }

  function linkedReadingPaths(id) {
    const matches = readingBacklinks.get(id);
    if (!matches) return "";
    return '<nav class="lineage-cross" aria-label="按问题接读"><h5>按年代接读同一个问题</h5><ul class="field-links">'
      + matches.map(({ path, stage }) => '<li>' + readingPathLink(path, stage, path.title + " · " + stage.title) + '</li>').join("")
      + '</ul></nav>';
  }

  function essayRoute(item, route = {}) {
    return hash({ ...defaults, view: "topics", region: item.side, period: essayPeriod(item).key, essay: item.id, ...route });
  }

  function essayScope() {
    return { region: state.region, track: state.track, q: state.q, people: state.people };
  }

  function essayNavigation(groups) {
    const periodLinks = groups.map(({ period, list }) => {
      const target = hash({ ...state, period: period.key, essay: "" });
      return '<a class="period" data-chapter="' + period.key + '" href="' + escape(target) + '"><span class="period-name">'
        + period.label + '</span><span class="period-count">' + list.length + '</span><span class="period-date">' + period.range + '</span></a>';
    });
    $("#periods").innerHTML = periodLinks.join("");
    $("#jump").innerHTML = option("", "选择时期或专题") + groups.map(({ period, list }) => '<optgroup label="' + period.label + '">'
      + option(hash({ ...state, period: period.key, essay: "" }), period.label + " · 专题目录")
      + list.map(item => option(essayRoute(item, essayScope()), item.date + " · " + essayHeading(item))).join("")
      + '</optgroup>').join("");
  }

  function exchangeRoute(item, scoped = false) {
    return hash({ ...defaults, view: "exchange", period: exchangePeriod(item).key, exchange: item.id,
      channel: scoped ? state.channel : "", q: scoped ? state.q : "" });
  }

  function navigation(items, fieldCases, line, stages, essayGroups, readingPeriods, exchangeGroups, readingPath) {
    document.body.dataset.view = state.view;
    document.body.toggleAttribute("data-lineage", Boolean(line));
    mainNav.forEach(link => {
      if (link.dataset.view === state.view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const timeline = state.view === "timeline";
    const practical = state.view === "practice";
    const essaysView = state.view === "topics";
    const booksView = state.view === "books";
    const exchangeView = state.view === "exchange";
    $("#side-title").textContent = line ? line.label + "的年代目录" : readingPath ? readingPath.path.title + "的年代目录"
      : practical ? "案例目录" : timeline || essaysView || booksView || exchangeView ? "年代目录" : "按年代筛选";
    $("#jump-label").textContent = line ? "跳到传承阶段" : practical ? "跳到现实案例" : readingPath ? "跳到专题阶段" : booksView ? "跳到时期导读"
      : exchangeView ? "跳到时期或交流案例" : essaysView ? "跳到时期或专题" : "跳到年代、专题或节点";
    const jump = $("#jump");
    jump.parentElement.hidden = !timeline && !practical && !line && !essaysView && !booksView && !exchangeView;
    if (exchangeView) {
      const groups = exchangeGroups.map(({ period, list }) => ({ period, list, route: hash({ ...state, period: period.key, exchange: "" }) }));
      $("#periods").innerHTML = groups.map(({ period, route, list }) => '<a class="period" data-chapter="' + period.key + '" href="' + escape(route)
        + '"><span class="period-name">' + period.label + '</span><span class="period-count">' + list.length + '</span>'
        + '<span class="period-date">' + period.range + '</span></a>').join("");
      jump.innerHTML = option("", "选择时期或交流案例") + groups.map(({ period, route, list }) => '<optgroup label="' + period.label + '">'
        + option(route, period.label + " · 案例目录") + list.map(item => option(exchangeRoute(item, true), item.title)).join("") + '</optgroup>').join("");
      return;
    }
    if (booksView) {
      if (readingPath) {
        const stops = readingPath.stages.map(stage => ({ stage, route: readingPathRoute(readingPath.path, stage.id, state.q) }));
        $("#periods").innerHTML = stops.map(({ stage, route }) => '<a class="period" data-chapter="' + escape(stage.id) + '" href="'
          + escape(route) + '"><span class="period-name">' + escape(stage.title) + '</span><span class="period-date">'
          + escape(stage.date) + '</span></a>').join("");
        jump.innerHTML = option("", "选择专题阶段") + stops.map(({ stage, route }) => option(route, stage.date + " · " + stage.title)).join("");
        return;
      }
      const links = readingPeriods.map(p => ({ p, route: hash({ ...state, period: p.key }) }));
      $("#periods").innerHTML = links.map(({ p, route }) => '<a class="period" data-chapter="' + p.key + '" href="' + escape(route)
        + '"><span class="period-name">' + p.label + '</span><span class="period-date">' + p.range + '</span></a>').join("");
      jump.innerHTML = option("", "选择时期") + links.map(({ p, route }) => option(route, p.label)).join("");
      return;
    }
    if (essaysView) {
      essayNavigation(essayGroups);
      return;
    }
    if (line) {
      const stops = [...stages];
      if (practiceMatches(line)) stops.push({ id: "practice", date: "", title: "今天的现实案例" });
      $("#periods").innerHTML = stops.map(s => '<a class="period" data-chapter="' + escape(s.id) + '" href="'
        + escape(lineageRoute(line, s.id, state.q)) + '"><span class="period-name">' + escape(s.title)
        + '</span>' + (s.date ? '<span class="period-date">' + escape(s.date) + '</span>' : '') + '</a>').join("");
      jump.innerHTML = option("", "选择传承阶段") + stops.map(s =>
        option(lineageRoute(line, s.id, state.q), s.date ? s.date + " · " + s.title : s.title)).join("");
      return;
    }
    const groups = timeline ? periods : [{ key: "", label: "全部年代", range: "" }, ...periods];
    if (practical) {
      $("#periods").innerHTML = fieldCases.map(c => {
        const target = hash({ ...state, case: c.id });
        return '<a class="period" data-chapter="' + c.id + '" href="' + escape(target) + '"><span class="period-name">' + escape(c.title) + '</span><span class="period-date">' + escape(c.date) + '</span></a>';
      }).join("");
      jump.innerHTML = option("", "选择案例") + fieldCases.map(c => option(hash({ ...state, case: c.id }), c.date + " · " + c.title)).join("");
      return;
    }
    let options = option("", "选择年代、专题或节点");
    $("#periods").innerHTML = groups.map(p => {
      const group = (timeline ? items : entries).filter(e => !p.key || periodOf(e).key === p.key);
      if (timeline && !group.length) return "";
      const target = hash({ ...state, period: p.key, node: "", study: "" });
      let subtopics = "";
      if (timeline) {
        options += '<optgroup label="' + p.label + '">' + option(target, p.label + " · 本章导读") +
          group.map(e => option(hash({ ...state, period: p.key, node: e.id, study: "" }), e.date + " · " + e.title) +
            visibleStudies.filter(s => s.anchor === e.id).map(s => option(studyRoute(s), "专题 · " + s.title)).join("")).join("") +
          '</optgroup>';
        subtopics = visibleStudies.filter(s => studyPeriod(s).key === p.key).map(s =>
          '<li><a href="' + escape(studyRoute(s)) + '">' + escape(s.title) + '</a></li>').join("");
      }
      const selected = state.period === p.key ? 'aria-current="true"' : "";
      const link = '<a class="period" data-period="' + p.key + '" data-chapter="' + p.key + '" href="' + escape(target) + '" ' + selected + '><span class="period-name">' + p.label + '</span><span class="period-count">' + group.length + '</span>' + (p.range ? '<span class="period-date">' + p.range + '</span>' : '') + '</a>';
      return subtopics ? '<div>' + link + '<ul class="period-studies">' + subtopics + '</ul></div>' : link;
    }).join("");
    jump.innerHTML = options;
  }

  function textMatches(value, keyword = state.q) {
    return keyword.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean).every(term => value.includes(term));
  }

  function essayMatches(item) {
    return !state.topic && (!state.region || item.side === state.region) && (!state.track || item.track === state.track)
      && (!state.people || item.scholar)
      && (state.view !== "sources" || !state.period || essayPeriod(item).key === state.period)
      && textMatches(essayIndex.get(item.id));
  }

  function bookMatches(period) {
    return guideIndex.has(period.key) && textMatches(guideIndex.get(period.key));
  }

  function exchangeMatches(item) {
    return !state.topic && (!state.channel || item.channels.includes(state.channel))
      && (state.view !== "sources" || !state.period || exchangePeriod(item).key === state.period)
      && textMatches(exchangeIndex.get(item.id));
  }

  function matches(entry) {
    return (state.view === "timeline" || !state.period || periodOf(entry).key === state.period)
      && (!state.topic || entry.topics.includes(state.topic))
      && textMatches(textIndex.get(entry.id));
  }

  function caseMatches(c) {
    const topicMatches = !state.topic || c.links.some(l => lookup.get(l.node).topics.includes(state.topic));
    return topicMatches && textMatches(caseIndex.get(c.id));
  }

  function studyMatches(study) {
    return (state.view === "timeline" || !state.period || studyPeriod(study).key === state.period)
      && (!state.topic || study.topics.includes(state.topic)) && textMatches(studyIndex.get(study.id));
  }

  function stageMatches(line, stage) {
    return (state.view === "timeline" || !state.period || periodOf({ start: stage.year }).key === state.period)
      && (!state.topic || lookup.get(stage.anchor)?.topics.includes(state.topic) || studies.get(stage.study)?.topics.includes(state.topic))
      && textMatches([line.label, line.title, stage.date, stage.title, stage.inherited, stage.changed, stage.reason,
        stage.impact, stage.limit, stage.today, stage.world.title, stage.world.body, ...stage.sources.map(s => s.label),
        ...stage.world.sources.map(s => s.label)].join(" ").toLocaleLowerCase());
  }

  function practiceMatches(line) {
    const p = line.practice;
    return (state.view === "timeline" || !state.period || state.period === "today") && !state.topic && textMatches([line.label, p.title, p.body,
      ...p.method, p.limit, ...p.sources.map(s => s.label)].join(" ").toLocaleLowerCase());
  }

  function external(source, className = "") {
    return '<a class="' + className + '" target="_blank" rel="noopener noreferrer" href="' + escape(source.url) + '">' + escape(source.label) + icon("out") + '</a>';
  }

  function sourceList(sources) {
    return '<ol class="source-links">' + sources.map(s => '<li>' + external(s) + '</li>').join("") + '</ol>';
  }

  function chapterLocation() {
    if (!observedSections.length) return;
    const mobile = matchMedia("(max-width: 760px)").matches;
    const boundary = (mobile ? $(".sidebar") : $(".masthead")).getBoundingClientRect().bottom + 35;
    const current = observedSections.filter(el => el.getBoundingClientRect().top <= boundary).at(-1) || observedSections[0];
    for (const link of document.querySelectorAll("#periods [data-chapter]")) {
      if (link.dataset.chapter === current.dataset.chapter) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
    if (state.lineage) {
      $("#jump").value = lineageRoute(lineages.get(state.lineage), current.dataset.chapter, state.q);
      return;
    }
    if (state.view === "topics") {
      const essay = essays.get(state.essay);
      $("#jump").value = hash({ ...state, period: current.dataset.chapter, essay: essay && essayPeriod(essay).key === current.dataset.chapter ? essay.id : "" });
      return;
    }
    if (state.view === "books") {
      const path = readingPaths.get(state.path);
      $("#jump").value = path ? readingPathRoute(path, current.dataset.chapter, state.q) : hash({ ...state, period: current.dataset.chapter });
      return;
    }
    if (state.view === "exchange") {
      const item = exchangeById.get(state.exchange);
      $("#jump").value = hash({ ...state, period: current.dataset.chapter,
        exchange: item && exchangePeriod(item).key === current.dataset.chapter ? item.id : "" });
      return;
    }
    // While a node is open the picker keeps its title until the reader reaches a different chapter.
    const chosen = lookup.get(state.node);
    const open = studies.get(state.study);
    const study = open && studyPeriod(open).key === current.dataset.chapter ? open.id : "";
    const target = state.view === "practice" ? { ...state, case: current.dataset.chapter }
      : { ...state, period: current.dataset.chapter, study, node: chosen && periodOf(chosen).key === current.dataset.chapter ? chosen.id : "" };
    $("#jump").value = hash(target);
  }

  function trackScroll() {
    if (queuedScroll || !observedSections.length) return;
    queuedScroll = true;
    requestAnimationFrame(() => { queuedScroll = false; chapterLocation(); });
  }

  function lane(label, type, title, body) {
    return '<section class="lane ' + type + '"><div class="lane-label">' + icon(type === "china" ? "book" : "globe") + label + '</div>' + (title ? '<h4>' + escape(title) + '</h4>' : '') + '<p>' + escape(body) + '</p></section>';
  }

  function dateLine(entry) {
    return '<div class="date-row"><span class="date">' + escape(entry.date) + '</span><span class="period-label">' + periodOf(entry).label + '</span></div>';
  }

  function caseLink(c) {
    return escape(hash({ ...defaults, view: "practice", case: c.id }));
  }

  function studyRoute(study) {
    const filters = state.view === "timeline" ? state : defaults;
    return hash({ ...filters, period: studyPeriod(study).key, node: "", study: study.id });
  }

  function adjacent(entry) {
    const index = visibleEntries.findIndex(e => e.id === entry.id);
    const neighbors = [[visibleEntries[index - 1], "上一节点"], [visibleEntries[index + 1], "下一节点"]];
    return '<nav class="adjacent" aria-label="沿年代继续读">' + neighbors.filter(([e]) => e).map(([e, label]) => {
      const url = hash({ ...state, view: "timeline", period: periodOf(e).key, node: e.id, study: "" });
      return '<a data-entry href="' + escape(url) + '"><small>' + label + ' · ' + escape(e.date) + '</small><span>' + escape(e.title) + '</span></a>';
    }).join("") + '</nav>';
  }

  function detail(entry) {
    const study = readings[entry.id];
    const steps = study.steps.map(s => '<li><time>' + escape(s.when) + '</time><div><p>' + escape(s.claim) + '</p>' +
      external(entry.sources[s.ref], "source-inline") + '</div></li>').join("");
    const examples = cases.filter(c => c.links.some(l => l.node === entry.id));
    const links = examples.map(c => '<li><a data-entry href="' + caseLink(c) + '">' + escape(c.title) + '</a><p>' +
      escape(c.links.find(l => l.node === entry.id).why) + '</p></li>').join("");
    const deeper = [...studies.values()].filter(s => s.anchor === entry.id || s.links.includes(entry.id));
    const related = deeper.map(s => '<li><a data-entry href="' + escape(hash({ ...defaults, period: studyPeriod(s).key, study: s.id })) + '">' + escape(s.title) + '</a></li>').join("");
    return (related ? '<div class="rich reading-value"><h4>沿这门思想继续读</h4><ul class="field-links">' + related + '</ul></div>' : '')
      + '<div class="rich"><h4>沿年代看论证怎样形成</h4><ol class="evidence-steps">' + steps + '</ol></div>'
      + '<div class="parallel">' + lane("中国的讨论", "china", "", entry.china) + lane("世界的讨论", "world", "", entry.world) + '</div>'
      + '<div class="rich"><h4>放在一起看</h4><p>' + escape(entry.comparison) + '</p><h4>留下的问题与影响</h4><p>' + escape(entry.legacy) + '</p>'
      + '<h4>史料能支持到哪一步</h4><p>' + escape(study.limit) + '</p></div>'
      + '<div class="rich reading-value"><h4>今天可以怎样用</h4><p>' + escape(study.use) + '</p>'
      + (links ? '<h4>可核对的现实案例</h4><ul class="field-links">' + links + '</ul>' : '') + '</div>'
      + linkedReadingPaths(entry.id)
      + '<details class="rich entry-sources"><summary>本节点的全部出处（' + entry.sources.length + '）</summary>' + sourceList(entry.sources) + '</details>' + adjacent(entry);
  }

  function studyCitations(study, refs) {
    if (!refs.length) return "";
    return '<ul class="study-citations">' + refs.map(ref => '<li>' + external(study.sources[ref], "source-inline") + '</li>').join("") + '</ul>';
  }

  function studyBody(study) {
    const contents = study.steps.map((step, index) =>
      '<li><button type="button" data-study-step="' + study.id + '-step-' + index + '">' + escape(step.title) + '</button></li>'
    ).join("");
    const steps = study.steps.map((step, index) => (
      '<li class="study-step" id="' + study.id + '-step-' + index + '" tabindex="-1"><p class="study-step-date">' + escape(step.date) + '</p>'
      + '<section><h5>' + escape(step.title) + '</h5><p class="study-claim">' + escape(step.claim) + '</p>'
      + '<dl><div><dt>细读原典与史料</dt><dd>' + escape(step.reading) + '</dd></div>'
      + '<div><dt>社会影响与证据</dt><dd>' + escape(step.impact) + '</dd></div></dl>'
      + studyCitations(study, step.refs) + '</section></li>'
    )).join("");
    const { comparison, today } = study;
    const example = cases.find(item => item.id === today.caseId);
    const historyLinks = [...new Set([study.anchor, ...study.links])].map(id => {
      const entry = lookup.get(id);
      return '<li><a data-entry href="' + entryLink(entry) + '">' + escape(entry.date + " · " + entry.title) + '</a></li>';
    }).join("");
    const related = [...studies.values()].filter(s => s.id !== study.id && study.links.includes(s.anchor));
    const nextStudies = related.map(s => '<li><a data-entry href="' + escape(hash({ ...defaults, period: studyPeriod(s).key, study: s.id })) + '">' + escape(s.title) + '</a></li>').join("");
    const lineageLinks = [...lineages.values()].flatMap(line => line.stages.filter(stage => stage.study === study.id)
      .map(stage => '<li>' + stageLink(line, stage) + '</li>')).join("");
    return '<div class="study-body rich"><nav class="study-contents" aria-label="专题年代次序"><h5>按年代读本专题</h5><ol>' + contents + '</ol></nav>'
      + '<ol class="study-steps">' + steps + '</ol>'
      + '<section class="study-world"><h5>同期世界对读</h5><p class="study-claim">' + escape(comparison.title) + '</p><p>'
      + escape(comparison.body) + '</p>' + studyCitations(study, comparison.refs) + '</section>'
      + '<section class="study-today"><h5>带回今天的问题</h5><p class="study-claim">' + escape(today.problem) + '</p>'
      + '<ol>' + today.method.map(item => '<li>' + escape(item) + '</li>').join("") + '</ol>'
      + '<p>' + escape(today.boundary) + '</p>' + studyCitations(study, today.refs)
      + (example ? '<p><a data-entry href="' + caseLink(example) + '">查看现实材料 · ' + escape(example.title) + '</a></p>' : '') + '</section>'
      + '<div class="study-footer"><details class="entry-sources"><summary>专题出处（' + study.sources.length + '）</summary>' + sourceList(study.sources) + '</details>'
      + (nextStudies ? '<nav aria-label="相关思想专题"><h5>继续读专题</h5><ul class="field-links">' + nextStudies + '</ul></nav>' : '')
      + (lineageLinks ? '<nav aria-label="相关传承阶段"><h5>沿年代读它的来路和后续</h5><ul class="field-links">' + lineageLinks + '</ul></nav>' : '')
      + linkedReadingPaths(study.id)
      + '<nav aria-label="返回年代与延伸阅读"><h5>接回时间线</h5><ul class="field-links">' + historyLinks + '</ul></nav></div></div>';
  }

  function studyCard(study) {
    const open = state.study === study.id;
    const heading = "study-title-" + study.id;
    const url = open ? hash({ ...state, study: "", node: study.anchor }) : studyRoute(study);
    return '<li class="moment study-moment"><article class="study-card" id="study-' + study.id + '" aria-labelledby="' + heading + '">'
      + '<header class="study-head"><div class="study-date">' + icon("book") + '<span>思想专题 · ' + escape(study.date) + '</span></div>'
      + '<h4 id="' + heading + '">' + escape(study.title) + '</h4><p>' + escape(study.intro) + '</p>'
      + '<a class="study-toggle" data-entry href="' + escape(url) + '">' + (open ? '返回原年代节点' : '沿 ' + study.steps.length + ' 个年代步骤深读') + '</a></header>'
      + (open ? studyBody(study) : '') + '</article></li>';
  }

  function schoolsComparison(chapterStudies) {
    const positions = [
      ["confucian", "儒家", "孔子先问掌权者怎样以身作则。孟子还要查政策有没有保住普通人的生计，荀子则追问规则怎样经由教习成为习惯。"],
      ["mohist", "墨家", "墨家先问一项安排让谁得利、让谁受害，要求把与自己疏远的人也计入判断，并用同一尺度衡量个人抢夺与国家攻伐。"],
      ["daoist", "道家", "《老子》反过来问，新增的命令会不会制造原先没有的负担。《庄子》则提醒我们，眼前这套尺度只是观察事物的一种方式。"],
      ["legalist", "法家", "商鞅关心怎样让奖赏推动国家需要的行动。申不害和韩非又追问，谁能核对执行者说了什么、实际做了什么，以及奖罚应由谁掌握。"]
    ];
    if (!positions.every(([id]) => chapterStudies.some(s => s.id === id))) return "";
    const rows = positions.map(([id, name, point]) =>
      '<div><dt><a data-entry href="' + escape(studyRoute(studies.get(id))) + '">' + name + '</a></dt><dd>' + point + '</dd></div>'
    ).join("");
    return '<details class="study-compare"><summary>同一个问题，四种问法 · 怎样知道一项规则有效？</summary><dl>' + rows + '</dl></details>';
  }

  function moment(entry) {
    const id = escape(entry.id);
    const open = state.node === entry.id;
    const tags = entry.topics.map(t => '<span class="tag">' + escape(t) + '</span>').join("");
    return '<li class="moment"><article id="node-' + id + '">' + dateLine(entry)
      + '<div class="compare-card"><header class="card-heading"><h3>' + escape(entry.title) + '</h3><p class="question">' + escape(entry.question) + '</p></header>'
      + '<div class="shift"><strong>思想转折</strong><span>' + escape(readings[entry.id].change) + '</span></div>'
      + '<div class="parallel">' + lane("中国主线", "china", entry.chinaTitle, entry.chinaLead) + lane("同期世界", "world", entry.worldTitle, entry.worldLead) + '</div>'
      + '<div class="card-bottom"><div class="tags">' + tags + '</div><button class="expand" data-expand="' + id + '" aria-controls="detail-' + id + '" aria-expanded="' + open + '"><span>' + (open ? '收起深读' : '展开史料与现实用法') + '</span>' + icon("down") + '</button></div>'
      + '<div id="detail-' + id + '" class="detail"' + (open ? '>' + detail(entry) : ' hidden>') + '</div></div></article></li>';
  }

  function chapter(p, list, next) {
    const [title, closing] = chapters[p.key];
    const target = next && hash({ ...state, node: "", study: "", period: next.key });
    const chapterStudies = visibleStudies.filter(s => studyPeriod(s).key === p.key);
    const directory = chapterStudies.map(s => '<li><a data-entry href="' + escape(studyRoute(s)) + '">' + escape(s.title) + '</a></li>').join("");
    const continuations = state.q ? "" : [...lineages.values()].map(line => {
      const stage = line.stages.find(s => periodOf({ start: s.year }) === p && stageMatches(line, s));
      if (stage) return '<li>' + stageLink(line, stage) + '</li>';
      if (p.key === "today" && practiceMatches(line)) return '<li>' + stageLink(line, { id: "practice" }, line.label + ' · ' + line.practice.title) + '</li>';
      return '';
    }).join("");
    const timeline = list.map(e => moment(e) + chapterStudies.filter(s => s.anchor === e.id).map(studyCard).join("")).join("");
    const additions = !state.q && !state.topic ? supplements.filter(item => essayPeriod(item) === p) : [];
    return '<section class="chapter" id="era-' + p.key + '" tabindex="-1" data-chapter="' + p.key + '" aria-labelledby="heading-' + p.key + '">'
      + '<header class="chapter-head"><div class="chapter-date">' + p.label + ' · ' + p.range + '</div><h3 id="heading-' + p.key + '">' + title + '</h3><p class="chapter-focus">' + p.focus + '</p></header>'
      + (directory ? '<nav class="study-directory" aria-label="本章的思想专题"><strong>本章的思想专题</strong><ul>' + directory + '</ul></nav>' : '')
      + schoolsComparison(chapterStudies)
      + (continuations ? '<nav class="chapter-lineages" aria-label="从本章接读思想脉络"><strong>沿时间线接读传承</strong><ul class="field-links">' + continuations + '</ul></nav>' : '')
      + (additions.length || bookGuides.has(p.key) || exchangePeriods.has(p.key) ? '<nav class="essay-gateway chapter-reading" aria-label="继续读本时期">'
        + (additions.length ? '<a data-entry href="#topics?period=' + p.key + '">读本时期的 ' + additions.length + ' 个中外思想专题 →</a>' : '')
        + (additions.some(item => item.scholar) ? '<a data-entry href="#topics?period=' + p.key + '&amp;region=world&amp;people=1">本时期的海外学者与成果 →</a>' : '')
        + (bookGuides.has(p.key) ? '<a data-entry href="#books?period=' + p.key + '">本时期的书与原典 →</a>' : '')
        + (exchangePeriods.has(p.key) ? '<a data-entry href="#exchange?period=' + p.key + '">追踪本时期的交流与传播 →</a>' : '') + '</nav>' : '')
      + '<ol class="timeline-list">' + timeline + '</ol><footer class="chapter-end"><h4>读到这里</h4><p>' + closing + '</p>'
      + (next ? '<a data-entry href="' + escape(target) + '">接读' + next.label + ' · ' + chapters[next.key][0] + '</a>' : '<a data-entry href="#practice">读现实案例，检验这些提问</a>') + '</footer></section>';
  }

  function entryLink(entry) {
    return escape(hash({ ...defaults, view: "timeline", period: periodOf(entry).key, node: entry.id }));
  }

  function threadCard(theme, items) {
    const related = visibleStudies.filter(s => s.topics.includes(theme.name));
    const studyLinks = related.map(s => '<li><a data-entry href="' + escape(studyRoute(s)) + '">' + escape(s.title) + '</a></li>').join("");
    const rows = items.map(e => '<li><span>' + escape(e.date) + '</span><div><a data-entry href="' + entryLink(e) + '">' +
      escape(e.title) + '</a><p>' + escape(readings[e.id].change) + '</p></div></li>').join("");
    return '<section class="thread-card"><div class="lane-label">' + icon("leaf") + escape(theme.name) + '</div><h3>' + escape(theme.question) + '</h3><p>' + escape(theme.intro) +
      '</p>' + (studyLinks ? '<ul class="field-links">' + studyLinks + '</ul>' : '')
      + (rows ? '<details' + (state.topic ? ' open' : '') + '><summary>按年代读这条线索 · ' + items.length + ' 个节点</summary><ol class="thread-list">' + rows + '</ol></details>' : '') + '</section>';
  }

  function stageLink(line, stage, label = line.label + " · " + stage.title) {
    return '<a data-entry href="' + escape(lineageRoute(line, stage.id)) + '">' + escape(label) + '</a>';
  }

  function lineageCatalog(groups, fromTimeline = false) {
    if (!groups.length) return "";
    const narrowed = fromTimeline || state.q.trim() || state.period || state.topic;
    const card = ({ line, stages, practice }) => {
      const hits = narrowed ? '<ul class="lineage-hits">' + stages.map(s => '<li>' + stageLink(line, s, s.title) + '</li>').join("")
        + (practice ? '<li>' + stageLink(line, { id: "practice" }, line.practice.title) + '</li>' : '') + '</ul>' : '';
      return '<article class="lineage-preview"><h4><a data-entry href="' + escape(lineageRoute(line)) + '">' + escape(line.label)
        + '</a></h4><p>' + escape(line.title) + '</p>' + (narrowed ? hits : '<span>' + stages.length + ' 个传承阶段</span>') + '</article>';
    };
    if (fromTimeline) {
      return '<section class="lineage-catalog"><h3>思想脉络中的匹配段落</h3><div class="lineage-cards">' + groups.map(card).join("") + '</div></section>';
    }
    const sections = [
      ["传统教统脉络", groups.filter(({ line }) => traditionalLineages.has(line.id))],
      ["中外贯通思想线索", groups.filter(({ line }) => !traditionalLineages.has(line.id))]
    ];
    return sections.filter(([, items]) => items.length).map(([label, items]) => {
      return '<section class="lineage-catalog lineage-group" aria-label="' + label + '"><h3>' + label + '</h3>'
        + '<div class="lineage-cards">' + items.map(card).join("") + '</div></section>';
    }).join("");
  }

  function conceptMatches(keyword, group = "") {
    return concepts.filter(item => (!group || item.group === group) && textMatches(conceptIndex.get(item.id), keyword));
  }

  function conceptCards(items) {
    if (!items.length) return '<p class="empty">未找到匹配的概念。</p>';
    return items.map(item => '<article class="concept-card" id="concept-' + escape(item.id) + '">'
      + '<p class="concept-meta">' + escape(item.tradition + " · " + item.group + " · " + item.era) + '</p>'
      + '<h4>' + escape(item.term) + '</h4><p>' + escape(item.brief) + '</p><dl>'
      + '<div><dt>起初要解决的问题</dt><dd>' + escape(item.problem) + '</dd></div>'
      + '<div><dt>常见误解与边界</dt><dd>' + escape(item.misuse) + '</dd></div></dl>'
      + '<ul class="field-links">' + item.links.map(link => '<li><a data-entry href="' + escape(link.href) + '">'
        + escape(link.label) + '</a></li>').join("") + '</ul></article>').join("");
  }

  function conceptDirectory() {
    const items = conceptMatches(state.q);
    return '<section class="concept-directory" id="concept-index" aria-labelledby="concept-title">'
      + '<h3 id="concept-title">核心思想概念速查</h3><div class="concept-controls">'
      + '<label for="concept-group">概念分组<select id="concept-group">'
      + option("", "全部分组") + conceptGroups.map(group => option(group, group)).join("") + '</select></label>'
      + '<label for="concept-query">概念关键词<input id="concept-query" type="search" value="' + escape(state.q)
      + '" placeholder="例如格物、归纳或照护"></label>'
      + '<span id="concept-status" role="status">' + items.length + ' 个概念</span></div>'
      + '<div class="concept-cards" id="concept-cards">' + conceptCards(items) + '</div></section>';
  }

  function lineageStage(line, stage) {
    const study = studies.get(stage.study);
    const entry = lookup.get(stage.anchor);
    const { stages } = line;
    const index = stages.indexOf(stage);
    const previous = stages[index - 1];
    const next = stages[index + 1];
    const id = 'lineage-' + escape(stage.id);
    const rows = [["继承了什么", stage.inherited], ["改了什么", stage.changed], ["为什么改", stage.reason],
      ["怎样影响当时的社会", stage.impact], ["史料能说明到哪里", stage.limit], ["今天可怎样参考", stage.today]]
      .filter(([, value]) => value)
      .map(([label, value]) => '<div><dt>' + label + '</dt><dd>' + escape(value) + '</dd></div>').join("");
    const crossLinks = lineageConnections.filter(connection => connection.stages.includes(stage.id)).map(connection => {
      const other = lineageStages.get(connection.stages.find(value => value !== stage.id));
      return other ? '<li>' + stageLink(other.line, other.stage) + '<p>' + escape(connection.text) + '</p></li>' : '';
    }).join('');
    const period = periodOf({ start: stage.year });
    const timeline = study ? '<a data-entry href="' + escape(studyRoute(study)) + '">读思想专题 · ' + escape(study.title) + '</a>'
      : entry ? '<a data-entry href="' + entryLink(entry) + '">读时间线 · ' + escape(entry.title) + '</a>'
      : '<a data-entry href="' + escape(hash({ ...defaults, period: period.key })) + '">接回时间线 · ' + period.label + '</a>';
    return '<li class="moment lineage-moment"><article class="lineage-stage" data-chapter="' + escape(stage.id) + '" id="' + id
      + '" aria-labelledby="' + id + '-title"><div class="date-row"><span class="date">' + escape(stage.date) + '</span></div>'
      + '<div class="lineage-stage-card rich"><h4 id="' + id + '-title">' + escape(stage.title) + '</h4><dl class="lineage-changes">' + rows + '</dl>'
      + '<details class="entry-sources"><summary>核对原典与史料（' + stage.sources.length + '）</summary>' + sourceList(stage.sources) + '</details>'
      + '<section class="study-world lineage-world"><div class="lane-label">' + icon("globe") + '同期世界</div><h5>' + escape(stage.world.title)
      + '</h5><p>' + escape(stage.world.body) + '</p>' + sourceList(stage.world.sources) + '</section>'
      + (crossLinks ? '<nav class="lineage-cross" aria-label="相关传承脉络"><h5>与另一条脉络同读</h5><ul class="field-links">' + crossLinks + '</ul></nav>' : '')
      + linkedReadingPaths(stage.id)
      + '<div class="lineage-return">' + timeline + '</div><nav class="lineage-adjacent" aria-label="相邻传承阶段">'
      + (previous ? stageLink(line, previous, '← 上一段 · ' + previous.title) : '<a data-entry href="' + escape(lineageRoute(line)) + '">← 本脉络导读</a>')
      + (next ? stageLink(line, next, '下一段 · ' + next.title + ' →') : stageLink(line, { id: 'practice' }, '继续读今天的案例 →'))
      + '</nav></div></article></li>';
  }

  function lineagePractice(line) {
    const { practice } = line;
    const related = cases.find(c => c.id === practice.caseId);
    return '<section class="study-today lineage-practice rich" data-chapter="practice" id="lineage-practice" aria-labelledby="lineage-practice-title">'
      + '<div class="lane-label">' + icon("leaf") + '今天的现实案例</div><h4 id="lineage-practice-title">' + escape(practice.title) + '</h4>'
      + '<p>' + escape(practice.body) + '</p><h5>怎样用它检验一个问题</h5><ol class="lineage-method">'
      + practice.method.map(step => '<li>' + escape(step) + '</li>').join("") + '</ol><h5>案例的适用范围</h5><p>' + escape(practice.limit) + '</p>'
      + sourceList(practice.sources) + (related ? '<p><a data-entry href="' + caseLink(related) + '">接读现实参照 · ' + escape(related.title) + '</a></p>' : '')
      + '</section>';
  }

  function lineageBody(line, stages, practice) {
    const switcher = [...lineages.values()].map(other => '<a class="lineage-tab" data-entry href="' + escape(lineageRoute(other)) + '"'
      + (other === line ? ' aria-current="page"' : '') + '>' + escape(other.label) + '</a>').join('');
    return '<nav class="lineage-switch" aria-label="选择思想脉络"><a data-entry href="#threads">全部脉络</a>' + switcher + '</nav>'
      + '<header class="lineage-intro"><h3>' + escape(line.title) + '</h3><p>' + escape(line.intro) + '</p></header>'
      + (stages.length ? '<ol class="timeline-list">' + stages.map(s => lineageStage(line, s)).join("") + '</ol>' : '')
      + (practice ? lineagePractice(line) : '')
      + (!stages.length && !practice ? '<div class="empty"><p>这条脉络里没有搜到相关内容。</p><button class="reset" id="reset">清除筛选</button></div>' : '');
  }

  function practiceCard(c) {
    const facts = c.facts.map(f => '<p>' + escape(f.text) + '</p>' + external(c.sources[f.ref], "source-inline")).join("");
    const connections = c.links.map(l => '<li><a data-entry href="' + entryLink(lookup.get(l.node)) + '">' + escape(lookup.get(l.node).title) + '</a><p>' + escape(l.why) + '</p></li>').join("");
    const related = [...studies.values()].filter(study => study.today.caseId === c.id).map(study =>
      '<li><a data-entry href="' + escape(studyRoute(study)) + '">' + escape(study.title) + '</a></li>'
    ).join("");
    return '<article class="case-card rich" data-chapter="' + c.id + '" id="case-' + c.id + '" tabindex="-1"><div class="case-date">' + escape(c.date) +
      '</div><h3>' + escape(c.title) + '</h3><p class="question">' + escape(c.question) + '</p><div class="case-facts"><h4>公开材料记载了什么</h4>' + facts +
      '</div><div class="case-actions"><h4>自己怎样复核</h4><p>' + escape(c.action) + '</p><h4>可以判定到哪一步</h4><p>' + escape(c.boundary) +
      '</p></div><h4>回到思想史</h4><ul class="field-links">' + connections + '</ul>'
      + (related ? '<h4>相关思想专题</h4><ul class="field-links">' + related + '</ul>' : '') + linkedReadingPaths(c.id) + '</article>';
  }

  function sourceCard(entry) {
    return '<article class="source-card">' + dateLine(entry) + '<h3><a data-entry href="' + entryLink(entry) + '">' + escape(entry.title) + '</a></h3>' + sourceList(entry.sources) + '</article>';
  }

  function caseSources(c) {
    return '<article class="source-card"><div class="date">' + escape(c.date) + ' · 现实参照</div><h3><a data-entry href="' + caseLink(c) + '">' + escape(c.title) + '</a></h3>' + sourceList(c.sources) + '</article>';
  }

  function studySources(study) {
    return '<article class="source-card"><div class="date">' + escape(study.date) + ' · 思想专题</div><h3><a data-entry href="'
      + escape(studyRoute(study)) + '">' + escape(study.title) + '</a></h3>' + sourceList(study.sources) + '</article>';
  }

  function lineageSources(line, date, title, stageId, sources) {
    return '<article class="source-card"><div class="date">' + escape(line.label + ' · ' + date) + '</div><h3>'
      + stageLink(line, { id: stageId }, title) + '</h3>' + sourceList(sources) + '</article>';
  }

  function essayMenu() {
    const regions = [["", "中外同读", ""], ...Object.entries(essayRegions).map(([region, label]) => [region, label, ""]), ["world", "海外学者与成果", "1"]];
    const tabs = regions.map(([region, label, people]) => '<a class="lineage-tab" data-entry href="'
      + escape(hash({ ...defaults, view: "topics", region, people, q: state.q })) + '"'
      + (state.region === region && state.people === people ? ' aria-current="page"' : '') + '>' + label + '</a>').join("");
    const tracks = state.region === "world" ? Object.entries(overseasTracks).filter(([track]) =>
      !state.people || supplements.some(item => item.track === track && item.scholar)
    ).map(([track, [label]]) => '<a data-entry href="'
      + escape(hash({ ...defaults, view: "topics", region: "world", track, people: state.people, q: state.q })) + '"'
      + (track === state.track ? ' aria-current="page"' : '') + '>' + label + '</a>').join("") : '';
    return '<nav class="lineage-switch essay-tabs" aria-label="选择中外专题">' + tabs + '</nav>'
      + (tracks ? '<nav class="essay-tracks" aria-label="选择海外思想脉络"><h3>沿海外脉络读</h3><div class="lineage-switch">' + tracks + '</div></nav>' : '')
      + (state.track ? '<div class="essay-track-intro"><h3>' + overseasTracks[state.track][0] + '</h3><p>' + overseasTracks[state.track][1] + '</p></div>' : '');
  }

  function essayLink(item, label = essayHeading(item), route) {
    return '<a data-entry href="' + escape(essayRoute(item, route)) + '">' + escape(label) + '</a>';
  }

  function essayBody(item, previous, next) {
    const rows = [["承接的思想", item.inherited], ["怎样改变", item.changed], ["为何改变", item.reason],
      ["社会影响", item.impact], ["证据的范围", item.limit]].map(([heading, value]) =>
      '<div><dt>' + heading + '</dt><dd>' + escape(value) + '</dd></div>').join("");
    const evidence = (label, type, part) => '<section class="essay-evidence ' + type + '"><div class="lane-label">'
      + icon(type === "essay-pair" ? "globe" : "book") + label + '</div><h5>' + escape(part.title) + '</h5><p>' + escape(part.body) + '</p>'
      + sourceList(part.sources) + '</section>';
    const trackLink = item.track && !state.track ? '<a data-entry href="' + escape(essayRoute(item, { ...essayScope(), region: "world", track: item.track }))
      + '">沿' + overseasTracks[item.track][0] + '接读</a>' : '';
    const bridges = essayConnections.filter(([a, b]) => a === item.id || b === item.id).map(([a, b, note]) => {
      const other = essays.get(a === item.id ? b : a);
      return other ? '<li>' + essayLink(other, essayHeading(other), { track: other.track || "", people: other.scholar ? state.people : "" })
        + '<p>' + note + '</p></li>' : '';
    }).join("");
    return '<div class="essay-detail">' + (item.work ? evidence("可查的代表成果", "scholar-work", item.work) : '')
      + '<dl class="lineage-changes">' + rows + '</dl><section class="essay-texts"><h5>原典与史料</h5>'
      + sourceList(item.sources) + '</section><div class="essay-evidence-grid">' + evidence("可核验的案例", "essay-case", item.case)
      + evidence(item.side === "world" ? "同期中国" : "同期世界", "essay-pair", item.comparison) + '</div>'
      + '<section class="study-today"><h5>今天怎样用</h5><p>' + escape(item.today) + '</p></section>'
      + (bridges ? '<nav class="lineage-cross" aria-label="相互联系的专题"><h5>从这个问题接读</h5><ul class="field-links">' + bridges + '</ul></nav>' : '')
      + linkedReadingPaths(item.id)
      + '<div class="lineage-return"><a data-entry href="#timeline?period=' + essayPeriod(item).key + '">接回同一时期的主时间线</a>'
      + (bookGuides.has(essayPeriod(item).key) ? ' · <a data-entry href="#books?period=' + essayPeriod(item).key + '">看同期书与原典</a>' : '')
      + (trackLink ? ' · ' + trackLink : '') + '</div>'
      + '<nav class="lineage-adjacent" aria-label="沿时间线继续读专题">' + (previous ? essayLink(previous, "← 上一篇 · " + essayHeading(previous), essayScope()) : '')
      + (next ? essayLink(next, "下一篇 · " + essayHeading(next) + " →", essayScope()) : '') + '</nav></div>';
  }

  function essayCard(item, previous, next) {
    const open = state.essay === item.id;
    const id = "essay-" + item.id;
    const target = open ? hash({ ...state, essay: "" }) : essayRoute(item, essayScope());
    return '<li class="moment essay-moment"><article class="essay-card" id="' + id + '" aria-labelledby="' + id + '-title">'
      + '<div class="date-row"><span class="date">' + escape(item.date) + '</span><span class="period-label">' + essayRegions[item.side] + '</span></div>'
      + '<div class="lineage-stage-card rich"><h4 id="' + id + '-title">' + escape(essayHeading(item)) + '</h4>'
      + (item.question ? '<p class="question">' + escape(item.question) + '</p>' : '')
      + (open ? essayBody(item, previous, next) : '<p>' + escape(item.work?.title || item.changed) + '</p>')
      + '<a class="study-toggle" data-entry href="' + escape(target) + '">' + (open ? "回到本期专题目录" : "阅读全文与出处") + '</a></div></article></li>';
  }

  function essayDirectory(groups, items) {
    const positions = new Map(items.map((item, index) => [item.id, index]));
    return essayMenu() + groups.map(({ period, list }) => '<section class="chapter essay-chapter" id="topics-era-' + period.key
      + '" data-chapter="' + period.key + '" aria-labelledby="topics-title-' + period.key + '"><header class="chapter-head">'
      + '<div class="chapter-date">' + period.range + '</div><h3 id="topics-title-' + period.key + '">' + period.label + '</h3></header>'
      + '<ol class="timeline-list">' + list.map(item => {
        const position = positions.get(item.id);
        return essayCard(item, items[position - 1], items[position + 1]);
      }).join("") + '</ol></section>').join("")
      + (!items.length ? '<div class="empty"><p>当前范围没有匹配的专题。</p><button class="reset" id="reset">清除筛选</button></div>' : '');
  }

  function essaySearch(items) {
    return items.length ? '<section class="study-directory" aria-label="匹配的中外思想专题"><strong>匹配的中外思想专题</strong><ul>'
      + items.map(item => '<li>' + essayLink(item, essayRegions[item.side] + " · " + essayHeading(item)) + '</li>').join("") + '</ul></section>' : '';
  }

  function readingPathCatalog(groups) {
    if (!groups.length) return "";
    const cards = groups.map(({ path, stages }) => {
      const summary = state.q.trim()
        ? '<ul class="lineage-hits">' + stages.map(stage => '<li>' + readingPathLink(path, stage) + '</li>').join("") + '</ul>'
        : '<p>' + escape(path.intro) + '</p>';
      return '<article class="lineage-preview"><h4><a data-entry href="' + escape(readingPathRoute(path)) + '">' + escape(path.title)
        + '</a></h4>' + summary + '</article>';
    }).join("");
    return '<section class="lineage-catalog reading-path-catalog" aria-labelledby="reading-path-title"><h3 id="reading-path-title">按问题读</h3>'
      + '<div class="lineage-cards">' + cards + '</div></section>';
  }

  function readingPathBody({ path, stages }) {
    const tabs = [...readingPaths.values()].map(other => '<a data-entry href="' + escape(readingPathRoute(other)) + '"'
      + (other === path ? ' aria-current="page"' : '') + '>' + escape(other.title) + '</a>').join("");
    const articles = stages.map((stage, index) => {
      const { sources, comparison, today, limit } = stage;
      const id = "reading-stage-" + escape(stage.id);
      const period = periodOf({ start: stage.year });
      const connections = stage.links.map(link => '<li><a data-entry href="' + escape(link.href) + '">' + escape(link.label) + '</a></li>').join("");
      const panel = (part, label, className) => '<section class="essay-evidence ' + className + '"><div class="lane-label">'
        + escape(label) + '</div><h5>' + escape(part.title) + '</h5><p>' + escape(part.body) + '</p>' + sourceList(part.sources) + '</section>';
      const previous = stages[index - 1], next = stages[index + 1];
      return '<li class="moment lineage-moment"><article class="lineage-stage reading-stage" data-chapter="' + escape(stage.id) + '" id="' + id
        + '" aria-labelledby="' + id + '-title"><div class="date-row"><span class="date">' + escape(stage.date) + '</span></div>'
        + '<div class="lineage-stage-card rich"><h4 id="' + id + '-title">' + escape(stage.title) + '</h4><p>' + escape(stage.change) + '</p>'
        + '<div class="essay-texts"><h5>原典与研究</h5>' + sourceList(sources) + '</div>'
        + '<div class="essay-evidence-grid">' + panel(stage.case, "实施与社会结果", "essay-case")
        + panel(comparison, comparison.relation, "reading-comparison") + '</div>'
        + '<section class="study-today"><h5>材料能说明到哪里</h5><p>' + escape(limit)
        + '</p><h5>今天可以怎样查证</h5><p>' + escape(today) + '</p></section>'
        + '<nav aria-label="相关专题与同期时间线"><h5>接读站内资料</h5><ul class="field-links">' + connections
        + '<li><a data-entry href="#timeline?period=' + period.key + '">本时期的主时间线</a></li></ul></nav>'
        + '<nav class="lineage-adjacent" aria-label="相邻专题阶段">'
        + (previous ? readingPathLink(path, previous, "← 上一阶段 · " + previous.title, state.q) : '')
        + (next ? readingPathLink(path, next, "下一阶段 · " + next.title + " →", state.q) : '') + '</nav></div></article></li>';
    }).join("");
    return '<nav class="lineage-switch" aria-label="选择阅读问题"><a data-entry href="#books">按时期读</a>' + tabs + '</nav>'
      + '<header class="lineage-intro reading-path-intro"><p>' + escape(path.intro) + '</p></header>'
      + (articles ? '<ol class="timeline-list">' + articles + '</ol>'
        : '<div class="empty"><p>这个专题里没有搜到相关内容。</p><button class="reset" id="reset">清除筛选</button></div>');
  }

  function bookDirectory(readingPeriods, resources) {
    const guides = readingPeriods.map((p, index) => {
      const guide = bookGuides.get(p.key);
      const next = readingPeriods[index + 1];
      const steps = guide.steps.map(step => '<li class="book-step"><span class="lane-label">' + escape(step.kind) + '</span>'
        + '<h4>' + escape(step.title) + '</h4><p>' + escape(step.body) + '</p>' + sourceList(step.sources) + '</li>').join("");
      const paths = guide.links.map(link => '<li><a data-entry href="' + escape(link.href) + '">' + escape(link.label) + '</a></li>').join("");
      const relatedStages = [...readingPaths.values()].map(path => {
        const stage = path.stages.find(item => periodOf({ start: item.year }) === p);
        return stage ? '<li>' + readingPathLink(path, stage, path.title + " · " + stage.title) + '</li>' : '';
      }).join("");
      return '<section class="chapter book-chapter" data-chapter="' + p.key + '" id="books-era-' + p.key + '" aria-labelledby="books-title-' + p.key + '">'
        + '<header class="chapter-head"><div class="chapter-date">' + p.label + ' · ' + p.range + '</div>'
        + '<h3 id="books-title-' + p.key + '">' + escape(guide.title) + '</h3><p class="chapter-focus">' + escape(guide.focus) + '</p></header>'
        + '<ol class="book-steps">' + steps + '</ol><nav class="book-next" aria-label="本时期接读"><ul class="field-links">' + paths + relatedStages
        + (exchangePeriods.has(p.key)
          ? '<li><a data-entry href="#exchange?period=' + p.key + '">本时期的交流与传播</a></li>' : '')
        + '<li><a data-entry href="#timeline?period=' + p.key + '">接回本时期时间线</a></li></ul>'
        + (next ? '<a data-entry href="' + escape(hash({ ...state, period: next.key })) + '">接读' + next.label + ' →</a>' : '') + '</nav></section>';
    }).join("");
    const portals = resources.length ? '<section class="book-resources" aria-labelledby="book-resources-title"><h3 id="book-resources-title">查原文、馆藏与课程</h3>'
      + '<ul class="field-links">' + resources.map(resource => '<li>' + external(resource) + '<p>' + escape(resource.body) + '</p></li>').join("") + '</ul></section>' : '';
    return guides + portals;
  }

  function bookSearch(readingPeriods) {
    return readingPeriods.length ? '<section class="study-directory" aria-label="匹配的书与原典"><strong>匹配的阅读单</strong><ul>'
      + readingPeriods.map(p => '<li><a data-entry href="#books?period=' + p.key + '">' + p.label + ' · '
        + escape(bookGuides.get(p.key).title) + '</a></li>').join("") + '</ul></section>' : '';
  }

  function exchangeLink(item, label = item.title, scoped = false) {
    return '<a data-entry href="' + escape(exchangeRoute(item, scoped)) + '">' + escape(label) + '</a>';
  }

  function exchangeArticle(item, previous, next) {
    const open = state.exchange === item.id;
    const target = open ? hash({ ...state, exchange: "" }) : exchangeRoute(item, true);
    const lanes = [["谁带来了什么", item.context], ["怎样传到另一处", item.transfer], ["当地人怎样改动，为何改", item.change],
      ["留下的成果与社会影响", item.outcome], ["现有证据能说明什么", item.limit]].map(([label, value]) =>
      '<div><dt>' + label + '</dt><dd>' + escape(value) + '</dd></div>').join("");
    const tags = item.channels.map(key => '<span>' + exchangeChannels[key][0] + '</span>').join("");
    const links = item.links.map(link => '<li><a data-entry href="' + escape(link.href) + '">' + escape(link.label) + '</a></li>').join("");
    const comparisons = exchangeComparisons.filter(comparison => comparison.ids.includes(item.id)).map(comparison =>
      '<li><p>' + escape(comparison.body) + '</p>' + comparison.ids.filter(id => id !== item.id)
        .map(id => exchangeById.get(id)).filter(Boolean).map(other => exchangeLink(other)).join(' · ') + '</li>').join("");
    return '<li class="moment exchange-moment"><article class="exchange-card" id="exchange-' + item.id + '" aria-labelledby="exchange-title-' + item.id
      + '"><div class="date-row"><span class="date">' + escape(item.date) + '</span></div><div class="lineage-stage-card rich">'
      + '<h4 id="exchange-title-' + item.id + '">' + escape(item.title) + '</h4><div class="exchange-tags">' + tags + '</div>'
      + '<p class="exchange-route">' + escape(item.route) + '</p><p class="question">' + escape(item.question) + '</p>'
      + (open ? '<div class="exchange-detail"><dl class="lineage-changes">' + lanes + '</dl><section class="essay-texts"><h5>原典、实物与研究</h5>'
        + sourceList(item.sources) + '</section><section class="study-today"><h5>今天怎样用</h5><p>' + escape(item.today) + '</p></section>'
        + (comparisons ? '<section class="lineage-cross"><h5>与其他案例并读</h5><ul class="field-links">' + comparisons + '</ul></section>' : '')
        + linkedReadingPaths(item.id)
        + '<nav class="lineage-cross" aria-label="回到同一时期"><h5>继续查读</h5><ul class="field-links">' + links
        + '<li><a data-entry href="#timeline?period=' + exchangePeriod(item).key + '">本时期的主时间线</a></li>'
        + '<li><a data-entry href="#books?period=' + exchangePeriod(item).key + '">本时期的书与原典</a></li></ul></nav>'
        + '<nav class="lineage-adjacent" aria-label="沿时间线继续读交流案例">' + (previous ? exchangeLink(previous, "← " + previous.title, true) : '')
        + (next ? exchangeLink(next, next.title + " →", true) : '') + '</nav></div>' : '')
      + '<a class="study-toggle" data-entry href="' + escape(target) + '">' + (open ? "回到本期案例目录" : "读传播经过与史料") + '</a></div></article></li>';
  }

  function exchangeDirectory(groups, items) {
    const tabs = [["", ["全部线索"]], ...Object.entries(exchangeChannels)].map(([key, [label]]) =>
      '<a class="lineage-tab" data-entry href="' + escape(hash({ ...defaults, view: "exchange", channel: key, q: state.q })) + '"'
      + (state.channel === key ? ' aria-current="page"' : '') + '>' + label + '</a>').join("");
    const intro = state.channel ? exchangeChannels[state.channel][1]
      : "同一种书、器物或制度到了新地方，可能换读者、换用途，也可能碰到拒绝。从具体行程、版本和档案追查这些变化。";
    const paired = !state.channel && !state.q.trim() && exchangeComparisons.length ? '<section class="exchange-comparisons"><h3>把几条线放在一起读</h3>'
      + '<ul class="field-links">' + exchangeComparisons.map(comparison => '<li><strong>' + escape(comparison.title) + '</strong><p>'
        + escape(comparison.body) + '</p>' + comparison.ids.map(id => exchangeById.get(id)).filter(Boolean)
          .map(item => exchangeLink(item)).join(' · ') + '</li>').join("") + '</ul></section>' : '';
    const positions = new Map(items.map((item, index) => [item.id, index]));
    return '<nav class="lineage-switch" aria-label="选择交流线索">' + tabs + '</nav><p class="exchange-intro">' + intro + '</p>' + paired
      + groups.map(({ period, list }) => '<section class="chapter exchange-chapter" data-chapter="' + period.key + '" id="exchange-era-' + period.key
        + '" aria-labelledby="exchange-era-title-' + period.key + '"><header class="chapter-head"><div class="chapter-date">' + period.range
        + '</div><h3 id="exchange-era-title-' + period.key + '">' + period.label + '</h3></header><ol class="timeline-list">' + list.map(item => {
          const current = positions.get(item.id);
          return exchangeArticle(item, items[current - 1], items[current + 1]);
        }).join("") + '</ol></section>').join("")
      + (!items.length ? '<div class="empty"><p>这条线索下没有匹配的交流案例。</p><button id="reset" class="reset">清除筛选</button></div>' : '');
  }

  function exchangeSearch(items) {
    return items.length ? '<section class="study-directory" aria-label="匹配的交流与传播案例"><strong>匹配的交流与传播案例</strong><ul>'
      + items.map(item => '<li>' + exchangeLink(item) + '</li>').join("") + '</ul></section>' : '';
  }

  function render() {
    visibleStudies = [...studies.values()].filter(studyMatches).sort((a, b) => lookup.get(a.anchor).start - lookup.get(b.anchor).start);
    const anchors = new Set(visibleStudies.map(s => s.anchor));
    const items = entries.filter(e => matches(e) || (state.view === "timeline" && anchors.has(e.id)));
    const fieldCases = cases.filter(caseMatches);
    const line = lineages.get(state.lineage);
    const lineageGroups = [...lineages.values()].map(item => ({ line: item, stages: item.stages.filter(stage => stageMatches(item, stage)), practice: practiceMatches(item) }));
    const chosen = lineageGroups.find(group => group.line === line);
    const matchedLineages = lineageGroups.filter(group => group.stages.length || group.practice);
    const matchedEssays = supplements.filter(essayMatches);
    const essayGroups = periods.map(period => ({ period, list: matchedEssays.filter(item => essayPeriod(item) === period) })).filter(group => group.list.length);
    const readingPeriods = periods.filter(bookMatches);
    const pathGroups = [...readingPaths.values()].map(path => ({ path, stages: path.stages.filter(stage =>
      textMatches(pathStageIndex.get(stage)) && (state.view !== "sources" || !state.period || periodOf({ start: stage.year }).key === state.period)
    ) }));
    const activePath = pathGroups.find(({ path }) => path.id === state.path);
    const matchedPaths = state.topic ? [] : pathGroups.filter(({ stages }) => stages.length);
    const matchedExchanges = exchanges.filter(exchangeMatches);
    const exchangeGroups = periods.map(period => ({ period, list: matchedExchanges.filter(item => exchangePeriod(item) === period) })).filter(group => group.list.length);
    visibleEntries = items;
    navigation(items, fieldCases, line, chosen?.stages, essayGroups, readingPeriods, exchangeGroups, activePath);
    const heading = activePath ? activePath.path.title : state.people ? "海外学者与成果" : titles[state.view];
    $("#view-title").textContent = heading;
    document.title = (line ? line.label + " · " : "") + heading + " · 思想经纬";
    if (query.value !== state.q) query.value = state.q;
    topic.value = state.topic;
    topic.parentElement.hidden = Boolean(line) || ["topics", "books", "exchange"].includes(state.view);
    query.placeholder = activePath ? "在本专题内搜索…" : ["sources", "books"].includes(state.view) ? "搜索书名、作者…" : state.view === "practice" ? "搜索案例或材料…"
      : state.view === "exchange" ? "搜索地点、人物、物产…" : state.view === "timeline" ? "搜索人物、思想、概念…" : "搜索人物、思想…";
    let count = items.length + " 个节点" + (visibleStudies.length ? " · " + visibleStudies.length + " 个专题" : "");
    let html = "";
    switch (state.view) {
      case "timeline": {
        const groups = periods.map(p => ({ p, list: items.filter(e => periodOf(e).key === p.key) })).filter(g => g.list.length);
        const keyword = state.q.trim();
        const matchedConcepts = keyword ? conceptMatches(keyword) : [];
        const conceptHits = matchedConcepts.length ? '<section class="concept-directory concept-search" aria-labelledby="timeline-concept-title">'
          + '<h3 id="timeline-concept-title">匹配的核心概念</h3><div class="concept-cards">' + conceptCards(matchedConcepts) + '</div></section>' : '';
        html = conceptHits + (keyword ? essaySearch(matchedEssays) + lineageCatalog(matchedLineages, true) + readingPathCatalog(matchedPaths)
          + bookSearch(readingPeriods) + exchangeSearch(matchedExchanges) : '')
          + groups.map((g, i) => chapter(g.p, g.list, groups[i + 1]?.p)).join("");
        if (matchedConcepts.length) count += " · " + matchedConcepts.length + " 个核心概念";
        if (keyword && matchedEssays.length) count += " · " + matchedEssays.length + " 个中外专题";
        if (keyword && matchedLineages.length) count += " · " + matchedLineages.length + " 条相关脉络";
        if (keyword && matchedPaths.length) count += " · " + matchedPaths.length + " 条专题读线";
        if (keyword && readingPeriods.length) count += " · " + readingPeriods.length + " 份阅读单";
        if (keyword && matchedExchanges.length) count += " · " + matchedExchanges.length + " 个交流案例";
        break;
      }
      case "threads": {
        if (chosen) {
          html = lineageBody(line, chosen.stages, chosen.practice);
          count = chosen.stages.length + " 个传承阶段" + (chosen.practice ? " · 1 个现实案例" : "");
          break;
        }
        const selected = themes.filter(t => (!state.topic || state.topic === t.name) &&
          (items.some(e => e.topics.includes(t.name)) || visibleStudies.some(s => s.topics.includes(t.name))));
        html = lineageCatalog(matchedLineages) + (state.q.trim() ? essaySearch(matchedEssays) + exchangeSearch(matchedExchanges)
          : '<nav class="essay-gateway chapter-reading" aria-label="中外思想阅读"><a data-entry href="#topics?region=world">沿年代读海外思想脉络 →</a>'
            + '<a data-entry href="#topics?region=world&people=1">读海外学者与成果 →</a><a data-entry href="#threads?concepts=1">核心思想概念速查 ↓</a></nav>')
          + readingPathCatalog(matchedPaths) + selected.map(t => threadCard(t, items.filter(e => e.topics.includes(t.name)))).join("")
          + conceptDirectory();
        count = matchedLineages.length + " 条传承脉络 · " + selected.length + " 个跨时代问题";
        break;
      }
      case "topics":
        html = essayDirectory(essayGroups, matchedEssays);
        count = matchedEssays.length + (state.people ? " 位学者" : " 个专题");
        break;
      case "exchange":
        html = exchangeDirectory(exchangeGroups, matchedExchanges);
        count = matchedExchanges.length + " 个交流案例";
        break;
      case "books": {
        if (activePath) {
          html = readingPathBody(activePath);
          count = activePath.stages.length + " 个阶段";
          break;
        }
        const resources = bookResources.filter(resource => textMatches([resource.label, resource.body].join(" ").toLocaleLowerCase()));
        html = readingPathCatalog(matchedPaths) + bookDirectory(readingPeriods, resources);
        count = (matchedPaths.length ? matchedPaths.length + " 条专题读线 · " : "") + readingPeriods.length + " 份时期阅读单"
          + (resources.length ? " · " + resources.length + " 个资料入口" : "");
        break;
      }
      case "practice":
        html = fieldCases.map(practiceCard).join("");
        count = fieldCases.length + " 个案例";
        break;
      case "sources": {
        const modernCases = fieldCases.filter(item => !state.period || state.period === "today"
          || item.links.some(link => periodOf(lookup.get(link.node)).key === state.period));
        const lineageRecords = matchedLineages.flatMap(({ line: item, stages, practice }) => {
          const records = stages.map(s => ({ line: item, date: s.date, title: s.title, id: s.id, sources: [...s.sources, ...s.world.sources] }));
          if (practice) records.push({ line: item, date: "现实案例", title: item.practice.title, id: "practice", sources: item.practice.sources });
          return records;
        });
        const bookRecords = state.topic ? [] : readingPeriods.filter(period => !state.period || period.key === state.period).map(period => {
          const guide = bookGuides.get(period.key);
          return { label: period.label + " · 时期阅读单", title: guide.title, href: "#books?period=" + period.key,
            sources: guide.steps.flatMap(step => step.sources) };
        });
        const pathRecords = matchedPaths.flatMap(({ path, stages }) => stages.map(stage => ({
          label: path.title + " · " + stage.date, title: stage.title, href: readingPathRoute(path, stage.id), sources: pathStageSources(stage)
        })));
        const readingRecords = [...bookRecords, ...pathRecords].filter(item => item.sources.length);
        html = (state.q.trim() ? "" : '<nav class="essay-gateway chapter-reading" aria-label="按阅读方向查史料">'
          + '<a data-entry href="#books">按年代找书与原典 →</a><a data-entry href="#exchange">查跨境交流案例 →</a></nav>')
          + readingRecords.map(item => '<article class="source-card"><div class="date">' + escape(item.label)
            + '</div><h3><a data-entry href="' + escape(item.href) + '">' + escape(item.title) + '</a></h3>' + sourceList(item.sources) + '</article>').join("")
          + items.map(sourceCard).join("") + visibleStudies.map(studySources).join("") + modernCases.map(caseSources).join("")
          + lineageRecords.map(r => lineageSources(r.line, r.date, r.title, r.id, r.sources)).join("")
          + matchedEssays.map(item => '<article class="source-card"><div class="date">' + escape(essayRegions[item.side] + ' · ' + item.date)
            + '</div><h3>' + essayLink(item) + '</h3>' + sourceList(essaySources(item)) + '</article>').join("")
          + matchedExchanges.map(item => '<article class="source-card"><div class="date">' + escape(item.date + " · 交流与传播")
            + '</div><h3>' + exchangeLink(item) + '</h3>' + sourceList(item.sources) + '</article>').join("");
        const sources = [...items, ...visibleStudies, ...modernCases, ...lineageRecords, ...matchedExchanges, ...readingRecords]
          .flatMap(e => e.sources).concat(matchedEssays.flatMap(essaySources));
        count = new Set(sources.map(s => s.url)).size + " 项出处";
        break;
      }
    }
    $("#result-count").textContent = count;
    results.innerHTML = html || '<div class="empty"><p>当前条件下没有找到相关内容。</p><button class="reset" id="reset">清除筛选</button></div>';
    observedSections = [...results.querySelectorAll(".chapter, .case-card, .lineage-stage, .lineage-practice")];
    chapterLocation();
  }

  function applyRoute(scroll) {
    state = readRoute();
    render();
    let target = null;
    if (state.view === "timeline") {
      target = document.getElementById("study-" + state.study) ||
        document.getElementById("node-" + state.node) || document.getElementById("era-" + state.period);
    }
    if (state.view === "practice") target = document.getElementById("case-" + state.case);
    if (state.view === "topics") target = document.getElementById("essay-" + state.essay) || document.getElementById("topics-era-" + state.period);
    if (state.view === "books") target = document.getElementById(state.path ? "reading-stage-" + state.stage : "books-era-" + state.period);
    if (state.view === "exchange") target = document.getElementById("exchange-" + state.exchange) || document.getElementById("exchange-era-" + state.period);
    if (state.lineage) target = document.getElementById("lineage-" + state.stage);
    if (state.concepts) target = $("#concept-index");
    if (target) {
      target.tabIndex = -1;
      target.scrollIntoView({ block: "start" });
      target.focus({ preventScroll: true });
      chapterLocation();
    } else if (scroll) showReading();
  }

  function toggle(entryId) {
    const trigger = document.querySelector('[data-expand="' + entryId + '"]');
    const viewportTop = trigger.getBoundingClientRect().top;
    if (state.study) {
      const study = document.getElementById("study-" + state.study);
      study?.querySelector(".study-body")?.remove();
      const link = study?.querySelector(".study-toggle");
      if (link) {
        const openStudy = studies.get(state.study);
        link.href = studyRoute(openStudy);
        link.textContent = "沿 " + openStudy.steps.length + " 个年代步骤深读";
      }
    }
    const openId = state.node;
    const nextId = openId === entryId ? "" : entryId;
    for (const id of new Set([openId, entryId].filter(Boolean))) {
      const button = document.querySelector('[data-expand="' + id + '"]');
      if (!button) continue;
      const panel = document.getElementById("detail-" + id);
      const open = id === nextId;
      button.setAttribute("aria-expanded", String(open));
      button.querySelector("span").textContent = open ? "收起深读" : "展开史料与现实用法";
      panel.hidden = !open;
      if (open && !panel.hasChildNodes()) panel.innerHTML = detail(lookup.get(id));
    }
    persist({ ...state, period: periodOf(lookup.get(entryId)).key, node: nextId, study: "" }, true);
    window.scrollBy(0, trigger.getBoundingClientRect().top - viewportTop);
    chapterLocation();
  }

  topic.insertAdjacentHTML("beforeend", themes.map(t => '<option value="' + escape(t.name) + '">' + escape(t.name) + '</option>').join(""));
  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (event.target.closest(".brand")) {
      event.preventDefault();
      persist({ ...defaults });
      render();
      window.scrollTo(0, 0);
      return;
    }
    const link = event.target.closest(".top-nav a[data-view], #periods a, a[data-entry], #start-reading");
    if (link) {
      event.preventDefault();
      if (location.hash === link.hash) applyRoute(true);
      else location.hash = link.hash;
      return;
    }
    if (event.target.closest(".skip")) {
      event.preventDefault();
      showReading();
      return;
    }
    if (event.target.closest("#to-top")) { event.preventDefault(); window.scrollTo(0, 0); return; }
    const step = event.target.closest("[data-study-step]");
    if (step) {
      const target = document.getElementById(step.dataset.studyStep);
      target.scrollIntoView({ block: "start" });
      target.focus({ preventScroll: true });
      return;
    }
    const button = event.target.closest("[data-expand]");
    if (button) toggle(button.dataset.expand);
    if (event.target.closest("#reset")) {
      persist({ ...defaults, view: state.view, lineage: state.lineage, path: state.path, region: state.region, track: state.track, people: state.people, channel: state.channel }); render(); query.focus();
    }
  });
  function filter(patch, replace) {
    const period = state.view === "timeline" ? "" : state.period;
    persist({ ...state, period, node: "", case: "", study: "", stage: "", essay: "", exchange: "", ...patch }, replace);
    render();
  }
  query.addEventListener("input", () => filter({ q: query.value }, true));
  results.addEventListener("input", event => {
    if (!["concept-group", "concept-query"].includes(event.target.id)) return;
    const items = conceptMatches($("#concept-query").value, $("#concept-group").value);
    $("#concept-cards").innerHTML = conceptCards(items);
    $("#concept-status").textContent = items.length + " 个概念";
  });
  topic.addEventListener("change", () => filter({ topic: topic.value }, false));
  $("#jump").addEventListener("change", event => {
    const target = event.target.value;
    if (!target) return;
    if (target === location.hash) applyRoute(true);
    else location.hash = target;
  });
  window.addEventListener("scroll", trackScroll, { passive: true });
  window.addEventListener("resize", trackScroll);
  const guide = $("#guide");
  document.addEventListener("keydown", event => {
    if (event.key !== "/" || event.ctrlKey || event.altKey || event.metaKey || guide.open ||
        event.target.closest("input, textarea, select, [contenteditable='true']")) return;
    event.preventDefault();
    query.scrollIntoView({ block: "center" });
    query.focus({ preventScroll: true });
  });
  $("#open-guide").addEventListener("click", () => guide.showModal());
  $("#close-guide").addEventListener("click", () => guide.close());
  guide.addEventListener("click", event => {
    if (event.target !== guide) return;
    const box = guide.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) guide.close();
  });
  window.addEventListener("hashchange", () => applyRoute(true));
  applyRoute(Boolean(location.hash && location.hash !== "#timeline"));
})();
