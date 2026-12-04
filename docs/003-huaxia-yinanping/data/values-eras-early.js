window.HISTORY_VALUE.push({
  sources: {
    veWalking: ['史密森学会人类起源项目｜早期人类的直立行走', 'https://humanorigins.si.edu/human-characteristics/walking-upright'],
    veShangchen: ['《中国科学院院刊》英文刊｜上陈遗址的地层、石器与测年', 'https://english.cas.cn/bcas/2019_1/201905/P020190514349860282777.pdf#page=2'],
    veTianluoshan: ['Fuller 等，《科学》｜田螺山水稻驯化过程的植物考古研究', 'https://discovery.ucl.ac.uk/id/eprint/108026/'],
    veNuwaFacsimile: ['《淮南鸿烈集解》卷六〈览冥训〉影印本', 'https://upload.wikimedia.org/wikipedia/commons/b/b8/SSID-11229614_%E6%B0%91%E5%9C%8B%E5%8F%A2%E6%9B%B8_%E7%AC%AC5%E7%B7%A8_13_%E5%93%B2%E5%AD%B8%C2%B7%E5%AE%97%E6%95%99%E9%A1%9E_%E6%B7%AE%E5%8D%97%E9%B4%BB%E7%83%88%E9%9B%86%E8%A7%A3_%E5%8D%B74-%E5%8D%B78.pdf#page=41'],
    veHuanFive: ['《左传·桓公五年》｜周桓王伐郑与繻葛之战', 'https://ctext.org/chun-qiu-zuo-zhuan/huan-gong-wu-nian/zhs'],
    veWeiPrices: ['《古今图书集成·食货典》引《汉书·食货志》｜魏国李悝与平籴', 'https://www.shidianguji.com/mid-page/7597182591469584430'],
    veWuQi: ['《史记·孙子吴起列传》｜吴起在楚整顿官制与军政', 'https://zh.wikisource.org/zh-hans/史記/卷065'],
    veXinianChapter: ['复旦大学出土文献与古文字研究中心｜《系年》第二章释文与研读', 'https://fdgwz.org.cn/Web/Show/1760'],
  },
  eras: [
    {
      id: 'human-origins',
      summary: '骨骼、足迹和石器让我们分别追问早期人群怎样移动、取得食物，又何时在更远的地方留下活动记录。',
      sections: [
        { label: '具体变化', text: '埃塞俄比亚约四百四十万年前的地猿骨骼，保留了攀爬和在地面移动的线索。坦桑尼亚莱托利的火山灰保存约三百六十六万年前的足迹，能从步幅和脚掌落地方式观察双足行走。骨骼显示身体能够怎样动，足迹则保存一次移动实际留下的痕迹。', sources: ['contextArdi', 'veWalking', 'contextLaetoli'] },
        { label: '不同人的处境', text: '有些早期人群会攀树，也在地面活动，移动方式关系到获取食物和使用不同栖息地的机会。莱托利不同地点留下的脚印在形状和步态上有差异，可以比较当时的运动方式。留下足迹的个体身份、彼此关系和一天中其他活动仍缺材料。', sources: ['veWalking', 'contextLaetoli'] },
        { label: '后世怎样承接', text: '东非洛梅奎的石料打击痕迹提供了很早的加工例证，格鲁吉亚德马尼西的遗存显示约一百八十五万年前起已有早期人群在当地活动。将石器、身体化石和地层分开测读，才能判断技术何时出现，以及人群怎样适应新地方。两处材料之间的传承路线仍待追查。', sources: ['contextLomekwi', 'contextLomekwiDebate', 'contextDmanisi'] },
      ],
      links: [
        { label: '从骨骼和脚印读双足行走', href: '#chapter/origins-bipedalism' },
        { label: '从东非石器读到欧亚遗址', href: '#chapter/early-human-expansion' },
      ],
    },
    {
      id: 'paleolithic',
      summary: '石器、洞穴堆积与早期陶器记录了人群怎样在不同环境中取食、驻留和扩展加工食物的办法。',
      sections: [
        { label: '具体变化', text: '陕西蓝田上陈多层黄土和古土壤中有经打击的石制品。研究者用地层的古地磁信息，把最早的含石器层定在约二百一十二万年前，多层发现提示当地曾反复有人活动。石器是活动证据，石料来自何处、制作者属于哪类人群，需要其他遗存帮助判断。', sources: ['veShangchen', 'reShangchen'] },
        { label: '不同人的处境', text: '周口店第一地点保存石器、直立人化石和动物骨骼。约数万年前的山顶洞另有穿孔装饰品，能看到有人投入工夫制作可佩戴的物件。两处遗存显示不同时间的人群怎样留下生计和表达痕迹。洞穴堆积也受动物和自然过程影响，难以还原一处营地所有人的分工。', sources: ['reZhoukoudian', 'reUpperCave'] },
        { label: '后世怎样承接', text: '约两万年前的江西仙人洞已有陶器，在主要靠采集、狩猎的人群中也出现了烧制容器的工艺。到较晚的田螺山，器壁焦结物让受热加工淀粉类植物更容易辨认。容器在后来村落里怎样用于加工和储存，仍要逐处对照器形、残留物、层位与活动区。', sources: ['rePottery', 'eeTianluoshanFoodcrust'] },
      ],
      links: [
        { label: '看上陈石器怎样测年', href: '#chapter/early-hominin-evidence' },
        { label: '看洞穴、装饰品和最早陶器', href: '#chapter/pleistocene-adaptations' },
      ],
    },
    {
      id: 'neolithic',
      summary: '耕种、储藏和公共营建让一些村落能长期经营同一片土地，各地按水土条件选择不同生计。',
      sections: [
        { label: '具体变化', text: '浙江田螺山约距今六千九百至六千六百年的样本中，驯化型稻小穗轴与稻遗存的比例上升，显示栽培稻的重要性逐步增加。河北磁山的窖穴沉积经植硅体分析提供了早期储黍的线索。南北两地各有自己的作物与证据，变化快慢还要按遗址比较。', sources: ['veTianluoshan', 'reMillet'] },
        { label: '不同人的处境', text: '田螺山居民仍取用橡实、菱角和鱼，食物来源随水网与林地条件而变。半坡的房址、窖穴、陶窑和墓地，则让居住、储备与制陶的地点可以在同一村落里并读。耕种和采集都需要熟悉季节，公共空间怎样分用、哪些人掌管粮食仍难从遗迹直接辨认。', sources: ['veTianluoshan', 'reBanpo'] },
        { label: '后世怎样承接', text: '到新石器晚期，良渚的稻作聚落能组织城址、外围坝体和大型土方营建，墓地还留下身份有别的用玉安排。用城址、坝体和墓葬并读，可以追问劳力怎样集结、工艺怎样分化，以及工程为哪些地方服务。各地发展有自己的年代，田螺山与良渚之间的具体承接仍需地方材料。', sources: ['reLiangzhu', 'reLiangzhuWhc', 'veTianluoshan'] },
      ],
      links: [
        { label: '对读长江下游的稻作', href: '#chapter/early-yangtze-rice' },
        { label: '看北方粟黍和村落', href: '#chapter/early-millet-villages' },
        { label: '追踪水利与区域中心', href: '#chapter/neolithic-regional-centers' },
      ],
    },
    {
      id: 'legends',
      summary: '神话让灾变、秩序和人群来历变得可以讲述，文献、碑刻与祭祀也留下了讲法变化的年代。',
      sections: [
        { label: '具体变化', text: '西汉《淮南子》把女娲补天写入一篇讨论天地与治理的文章，灾变之后靠炼石、立四极等行动收拾秩序。唐代《艺文类聚》则引录三国徐整的《三五历纪》，保留盘古伴随天地生长的说法。能核实的是文本与转引的年代，故事中的开天和补天没有可对应的史事纪年。', sources: ['veNuwaFacsimile', 'reYiwen'] },
        { label: '不同人的处境', text: '编书者选择故事用来解释天地，人们也在具体地方讲述和祭祀女娲。河北涉县娲皇宫的明代重修碑提供了当地维持庙宇的记录。甘肃秦安祭典的项目档案区分公祭、民祭，能看出地方组织者、信众与观礼者怎样参与。每种材料都要放回自身年代辨读。', sources: ['veNuwaFacsimile', 'eeShexianInscribed', 'eeQinanRegistry'] },
        { label: '后世怎样承接', text: '庙宇碑刻保存修建年月和参与者，近年出版的《女娲补天》图画书则用图像和短文把故事介绍给儿童。读者可以逐份对照，看看补天的行动、地点和人物在不同传播场合怎样被选择。现存地方碑记与出版物可追各自的沿用过程，最早的口头版本仍难确定。', sources: ['eeShexianInscribed', 'eeNuwaPictureBook', 'veNuwaFacsimile'] },
      ],
      links: [
        { label: '辨认上古故事的写定与转引', href: '#chapter/myth-transmission-and-writing' },
      ],
    },
    {
      id: 'xia-shang-zhou',
      summary: '都邑集聚工匠和物料，商周的刻辞与铭文让王室怎样召集人手、记事和经营地方更可查。',
      sections: [
        { label: '具体变化', text: '二里头遗址的道路、大型建筑与作坊分区，显示都邑能把铸铜和绿松石加工组织在相对集中的地点。到晚商，殷墟的甲骨刻辞可核占问时间、祭祀对象和部分王事。把空间遗迹和同期文字并读，能追查早期国家的办事规模，也须保留二里头与夏商王朝对应的争议。', sources: ['reErlitou', 'reErlitouGrid', 'reYinxu', 'reOracle'] },
        { label: '不同人的处境', text: '妇好墓保存成组青铜器，显示王室成员能取得复杂的铸造产品。郑州商城出土的作坊遗迹提供了从生产空间理解工匠分工的材料。王室更常以名字和器物被记住，工匠怎样受调度、是否在不同都邑间流动，还要核对炉址、铸造残件和材料来源。', sources: ['reFuhao', 'reYinxu', 'reZhengzhouWorkshop'] },
        { label: '后世怎样承接', text: '西周继续用青铜礼器记录人与王室的关系。何尊把周王在成周的活动与对武王克商的追述铸入器底，大盂鼎留下王对受命者的告诫和赏赐。器物可以长期使用和传递，让经营新都、赐予资源的事情有实物可查。铭文保存的主要是受命贵族的经验。', sources: ['reHezun', 'reYuDing'] },
      ],
      links: [
        { label: '看二里头都邑与文献中的夏', href: '#chapter/xia-erlitou-evidence' },
        { label: '从利簋、何尊读西周王权', href: '#chapter/western-zhou-grants-and-rituals' },
      ],
    },
    {
      id: 'spring-warring',
      summary: '周王室东迁，诸侯以会盟争主导，列国变法重整田、户与军队，秦再把一部分制度推广到新占地区。',
      ordered: true,
      sections: [
        { label: '周王室东迁｜王命越来越难直接执行', text: '按传统纪年，周平王于公元前770年东迁洛邑一带。诸侯仍可借王室名义取得承认，周王却越来越依靠诸侯提供支持。公元前707年，周桓王率军讨郑，在繻葛败北。王室仍在，能直接调动的力量已经受到限制。', sources: ['shijiZhou', 'reXinian', 'veHuanFive'] },
        { label: '诸侯争霸｜靠会盟、援助与出兵取得主导', text: '前651年齐桓公主持葵丘会盟，周王室遣使参与。前632年晋文公在城濮击败楚军，随后主持践土会盟。盟主可召集诸侯、协调出兵，地位仍要靠各方合作来维持。管仲帮助齐桓公组织外交，晋文公则以援宋、取胜和会盟扩大晋国影响。', sources: ['reZuoXi', 'reQi', 'reJin'] },
        { label: '列国变法｜把土地、人口与军政重新组织', text: '前403年周王承认韩、赵、魏为诸侯。各国改制各有侧重。古书写李悝在魏提出丰年买粮、歉年卖粮，吴起在楚裁减冗官与疏远宗室的待遇以供养军士，商鞅在秦编组住户、按军功奖赏，后又合并部分乡邑设县。', sources: ['reZizhi', 'veWeiPrices', 'veWuQi', 'reShangjun'] },
        { label: '秦统一｜让县吏在新领土用统一规则办事', text: '秦凭关中既有基础，又向巴蜀等地扩展。前230年灭韩，前221年灭齐，结束六国并立。此后秦把郡县、文书和统一度量标准推向新占地。山东邾国故城发现的秦诏陶量，让这项制度在一座东方旧城有了实物可查。', sources: ['reQin', 'reQinEmperor', 'eeQinShandong', 'qhGrainPair'] },
      ],
      evidence: [
        { kind: '传说怎么讲', text: '西汉《史记·周本纪》用烽火召诸侯的故事解释西周末失去援救。战国抄本《系年》谈到废立、申国冲突和携王，没有讲烽火。两种文本均晚于西周末，后一种文本的沉默也无法单独裁定烽火是否发生。', sources: ['shijiZhou', 'reXinian', 'veXinianChapter'] },
        { kind: '史书与古籍', text: '《左传》按列国纪年叙述王室、诸侯与会盟。《史记》的列传把多项变法写进人物生平。拿来对照时，可以先核谁参加、发生在哪国，再分辨史书对诸侯或人物所作的解释。', sources: ['reZuoXi', 'veWuQi', 'reShangjun'] },
        { kind: '器物与考古证据', text: '发掘出的侯马盟书保存的是较晚的晋国盟誓。商鞅方升上可见战国秦旧铭和统一后的新诏。再对读山东的秦诏陶量和湖南里耶县廷账券，可以追查度量标准怎样随着统一推向异地、进入县吏的日常工作。', sources: ['vfjHouma', 'reMeasure', 'eeQinShandong', 'qhGrainPair'] },
      ],
      links: [
        { label: '看管仲怎样协助齐桓公', href: '#figure/guan-zhong' },
        { label: '看晋文公怎样取得盟主地位', href: '#figure/jin-wen' },
        { label: '看商鞅的变法怎样落到县和户', href: '#figure/shang-yang' },
        { label: '对照种地、交税与服役', href: '#life/spring-warring' },
        { label: '看战国兼并与秦的制度调整', href: '#chapter/warring-states-consolidation' },
        { label: '对照秦代量器的实测结果', href: '#perspective/evidence-qin-capacity-measurements' },
      ],
    },
    {
      id: 'qin-han',
      summary: '秦用郡县管理新领土。汉初保留县乡办事体系，先恢复生产并安置诸侯，随后调整王国权力和财政。',
      ordered: true,
      sections: [
        { label: '秦统一｜把战国已有的郡县推向新领土', text: '前221年秦统一六国，朝廷选择设郡县、任官直接治理，颁发统一度量衡的诏令。制度走到县里，就要有官吏登记人户、收粮、调人和逐级报送。里耶的迁陵县廷档案保存了一些具体办事过程。', sources: ['vfQinAnnals', 'vfQinPlate', 'rmLiye'] },
        { label: '秦亡汉兴｜县乡接着办事，地方另有王国', text: '秦二世朝发生起事，各地军队相继反秦。秦亡后楚汉争夺，到前202年刘邦称帝。汉廷保留郡县，也分封王国来安置盟友和宗室。朝廷命部分躲避战乱、未著名籍的人返县复业，恢复户口和田地记录。', sources: ['vfQinAnnals', 'vfHanGaoUp', 'vfHanGaoDown', 'vqhXiaoHe'] },
        { label: '文景之治｜减田租，也要处理王国力量', text: '文帝和景帝多次调整田租，节用、鼓励农耕，让部分农户能留更多收成。景帝时削减诸侯王封地，引出前154年的吴楚七国之乱。叛乱平定后朝廷进一步限制王国的行政权，郡县和王国仍继续并存。', sources: ['vqhHanWen', 'vqhHanJing', 'vqhHanFood', 'vqhHanKings'] },
        { label: '汉武帝｜削弱王国，把边防和财政接起来', text: '武帝允许诸侯王分封子弟为侯，逐步分割较大的王国。汉军经营河西等地，需要长期调粮、运输和屯戍，朝廷用盐铁、货币等办法筹措。边地郡县与驿路得以运转，官府和百姓也长期承担供给与征调的成本。', sources: ['vqhHanWu', 'vqhZhuFu', 'vqhFinance', 'rmXuanquan'] },
      ],
      evidence: [
        { kind: '传说怎么讲', text: '《史记》有刘邦夜中斩白蛇、老妇诉说赤帝之子的故事。它保留了西汉史书怎样叙写开国者的受命形象。王朝何时建立、百姓怎样恢复生活，要用纪年、政令和地方记录另行核对。', sources: ['vfHanGaoUp', 'vfHanGaoDown', 'rmShiji'] },
        { kind: '史书与古籍', text: '《秦始皇本纪》记郡县与分封的廷议。《汉书·高帝纪》记返乡复业，《景帝纪》和《食货志》记录田租调整。把这些材料按时间并读，可以分清提出理由、发布政策和后代史家作出的归纳。', sources: ['vfQinAnnals', 'vfHanGaoDown', 'vqhHanJing', 'vqhHanFood'] },
        { kind: '出土简牍与器物', text: '里耶秦简里有县廷实际经办的公文、户版和粮券，张家山汉简多有成文规定，长沙西汉租簿记一乡应收的数额。三类简牍各自回答登记、立法和核算的问题，无法把它们当成同一户从秦到汉的一本账。', sources: ['rmLiye', 'qhHouseholdBoard', 'qhGrainPair', 'qhHanRegisters', 'qhHanTaxLedger'] },
      ],
      links: [
        { label: '秦始皇为何选择郡县', href: '#ruler/qin-shihuang' },
        { label: '刘邦怎样恢复县务', href: '#ruler/han-gaozu' },
        { label: '汉文帝怎样减免田租', href: '#ruler/han-wen-di' },
        { label: '汉景帝为何削藩', href: '#ruler/han-jing-di' },
        { label: '汉武帝如何筹措边地开支', href: '#ruler/han-wudi' },
        { label: '对照秦汉百姓登记、交粮和服役', href: '#life/qin-han' },
        { label: '读秦县廷怎样接管地方', href: '#chapter/research-qin-empire' },
        { label: '看户版、田租与县仓粮券', href: '#reading/guided-qin-register-grain' },
      ],
    },
    {
      id: 'three-jin-north-south',
      summary: '战乱中的迁居迫使各政权重建籍贯、居住地与赋役之间的联系，地方社会也随之重新组织。',
      sections: [
        { label: '具体变化', text: '北方战乱后，一些迁徙江南的人被编入沿用原乡名的侨郡县。《宋书·州郡志》记淮南百姓渡江后，江南侨置当涂等县，能看到原籍名称怎样随人迁移。随着居住渐定，侨置地名与实有辖地可能错开，官府需要重新核对住处、归属和粮役。', sources: ['jrHuainan', 'jrWhiteRegisters'] },
        { label: '不同人的处境', text: '一些侨民以白籍保留原有籍贯，居住地与原有登记仍有距离。东晋兴宁二年清查人户，义熙九年再按实际辖界土断。史书特别记下，居于晋陵的徐、兖、青三州侨人是该次的例外。登记和负担的变化应按时期与地区分别查看。', sources: ['jrGengxu', 'jrYixi', 'jrWhiteRegisters'] },
        { label: '后世怎样承接', text: '北方也在重建地方登记。北魏先颁均田令，再设邻、里、党三长，核实人户并办理租调。隋初的户田制度还能看到北齐永业、露田办法的延续。政权要将人口、田地、征收放到能核对的案卷中，实际分到的地和纳税多少仍取决于当地执行。', sources: ['jrWeiFood', 'stSuiRegisters', 'jrSuiFood'] },
      ],
      links: [
        { label: '读东晋南迁与地方重组', href: '#chapter/research-eastern-jin-and-sixteen' },
        { label: '看迁居后怎样登记和纳租', href: '#reading/guided-jin-migration-rents' },
      ],
    },
    {
      id: 'sui-tang',
      summary: '运河把南北物资接入更长的运输网络，户籍和赋税也随人口流动、战乱和军费反复调整。',
      sections: [
        { label: '具体变化', text: '隋把既有河道和新开河段接成运输网络。大业元年开通济渠，沿洛阳经黄河接淮河，方便后续朝廷调粮，但开凿、运输与维护都要有人承担。唐代沿用并调整漕运，南方粮食能沿多段水道抵达北方，两京和沿线州县由此有了持续的运输联系。', sources: ['rmSui', 'rmCanal', 'rmOldTang'] },
        { label: '不同人的处境', text: '唐代人户怎样出粮、出布或服役，可以从册籍和实物分头查。吐鲁番高宁乡籍登记十一岁的王孝顺接为户主，其家当时列作不课户。另有一端庸调布写婺州兰溪姚君才的姓名和乡里，后来出土于吐鲁番，让远地征收物资的流动留下实物痕迹。', sources: ['stWangRegister', 'stTurfanRegister', 'stTangTaxRules', 'stYaoCloth'] },
        { label: '后世怎样承接', text: '人口迁徙、田产变动和战后军费使旧丁籍越来越难用。唐德宗时改行两税法，把居住地、田地和户等写入征收办法，分夏秋缴纳。陆贽又指出，按钱计算却交布帛时，绢价下跌会使同额税款需折缴更多绢。宋代延用夏秋两次征收的安排，各地缴纳的物品与折算办法又有变化。', sources: ['stYangYan', 'stTwoTaxEdict', 'stLuZhi', 'fsSongTax'] },
      ],
      links: [
        { label: '看隋怎样重新组织南北', href: '#chapter/research-sui-reunification' },
        { label: '读从户田登记到两税法的流程', href: '#reading/guided-sui-tang-fields-tax' },
      ],
    },
  ],
});
