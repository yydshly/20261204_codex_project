window.HISTORY_STORY_CONTEXT = {
  sources: {
    bgHanshuZhang: ['《汉书·张骞李广利传》｜张骞行路、匈奴与大月氏', 'https://www.shidianguji.com/zh/book/SK0704/chapter/1l9i99xxa8sh3'],
    bgZhouYu: ['《三国志·周瑜传》｜曹军的水土与孙刘合兵', 'https://zh.wikisource.org/wiki/三國志/卷54#周瑜'],
    bgFei: ['《晋书·苻坚载记》｜寿阳、洛涧与淝水两军进退', 'https://zh.wikisource.org/wiki/晉書/卷114#苻堅'],
    bgTubo: ['《旧唐书·吐蕃传上》｜使团、松州交战、河源迎亲', 'https://zh.wikisource.org/zh-hant/舊唐書/卷196上'],
    bgTangAlliance: ['《资治通鉴》卷222｜史朝义争取回纥、仆固怀恩交涉与仓粮', 'https://zh.wikisource.org/wiki/資治通鑑/卷222'],
    bgTuboChangan: ['《资治通鉴》卷223｜唐抽边兵内援与吐蕃入长安', 'https://zh.wikisource.org/wiki/資治通鑑/卷223'],
    bgSongZhenzong: ['《宋史·真宗纪》｜澶州城防与渡河', 'https://zh.wikisource.org/zh-hant/宋史/卷007'],
    bgLiaoShengzong: ['《辽史·圣宗纪》｜澶州战事、使节往返与议和', 'https://zh.wikisource.org/wiki/遼史/卷14'],
    bgMingQi: ['《明史·戚继光传》｜岑港、台州与沿海防务', 'https://zh.wikisource.org/zh-hant/明史/卷212#戚繼光'],
    bgMingPiracy: ['《明史·日本传》｜汪直组织、通市争议与海上劫掠', 'https://zh.wikisource.org/wiki/明史/卷322'],
    bgNerchinskText: ['《世界与日本》文献数据库｜《中俄尼布楚议界条约》译文', 'https://worldjpn.net/documents/texts/pw/16890827.T1C.html'],
    bgBritishDebate: ['英国下议院记录｜1840年3月政府说明对华出兵目的', 'https://api.parliament.uk/historic-hansard/commons/1840/mar/19/china'],
    bgChuenpi: ['英国国立陆军博物馆｜1841年虎门沙角攻防图及说明', 'https://collection.nam.ac.uk/detail.php?acc=1971-02-33-110-1'],
    bgTreaty1842: ['英国官方公报｜《南京条约》原刊，第四条列鸦片赔款', 'https://www.thegazette.co.uk/London/issue/20276/page/3597/data.pdf'],
    bgHumen: ['广州市南沙区政协｜虎门炮台与珠江口航道', 'https://www.gzns.gov.cn/zx/wstd/nsws/201512/t20151218_299650.html'],
    bgMukdenDocuments: ['日本国立公文书馆｜九一八事变与日本内阁决定', 'https://www.archives.go.jp/ayumi/kobetsu/s06_1931_01.html'],
    bgLytton: ['美国国会图书馆｜远东国际军事法庭判决所引李顿调查报告', 'https://wwws.loc.gov/law/mlr/pdf/Judgment-IMTFE-Vol-I-PartB-Chapter-V.pdf#page=99']
  },
  groups: [
    {
      ids: ["qin-han-yongchu-relocation"],
      environment: {
        label: "河西驿道、关中与边郡",
        text: "陇道把关中与陇右、河西相连。道路一断，运军粮和传递消息都受到影响。永初年间旱蝗又使粮食短缺。居延出土简牍能帮助理解边塞平时怎样记录戍防与供给。",
        sources: ["bfYongchuQiang","bfYongchuSlips"]
      },
      actors: {
        label: "朝廷、地方官与边地住户",
        text: "邓太后临朝时，邓骘想减少防线和军役开支，虞诩担心关中失去屏障。部分羌人逃避征发，有的加入滇零，有的后来接受庞参招抚。留恋旧田的居民又面对地方官的强迁。",
        sources: ["bfYongchuQiang","bfYongchuYu"]
      },
      links: [
        { label: "读战事经过与史料", href: "conflicts/index.html#story/yongchu-border-households" },
        { label: "看事件年表与地点", href: "conflicts/index.html#event/eastern-han-yongchu-frontier" }
      ]
    },
    {
      ids: ["song-liao-goryeo-wars"],
      environment: {
        label: "鸭绿江沿线与开京",
        text: "辽军跨鸭绿江进入高丽西北，沿路各城守退不一。《辽史》记进军得到对方遗下的粮饷，撤军时又遇连日雨和山谷难行。高丽史书分别记录安北沿线逃散和开京失火。",
        sources: ["bfGoryeoLiao","bfGoryeoFlight","bfGoryeoCapital"]
      },
      actors: {
        label: "辽、高丽与边地居民",
        text: "辽方要求高丽调整对外关系，后来索还六州。徐熙以道路与粮储争取议和，显宗南逃后回都，姜邯赞组织守御。边地女真人也在这一带生活，高丽后续筑州设城改变了当地控制。",
        sources: ["bfGoryeoXu","bfGoryeoLiao","bfGoryeoGuiju"]
      },
      links: [
        { label: "读战事经过与史料", href: "conflicts/index.html#story/liao-goryeo-and-gaegyeong" },
        { label: "看事件年表与地点", href: "conflicts/index.html#event/liao-goryeo-wars-993-1019" }
      ]
    },
    {
      ids: ["republic-jinan-incident-1928"],
      environment: {
        label: "商埠、旧城与胶济铁路",
        text: "济南商埠在旧城以西，胶济铁路把济南和青岛连在一起。日军沿铁路调兵，商埠的出入与补给受到限制。战后还要分段接收胶济沿线。",
        sources: ["bfJinanDispatch","bfJinanRelief","bfJinanGazette"]
      },
      actors: {
        label: "出兵者、交涉者和街区居民",
        text: "日本田中内阁宣称护侨，日军占领商埠及旧城。国民政府继续北伐并进行外交交涉。蔡公时遇害后，居民和商户还要面对伤病、失去住处和营业损失，慈善团体组织收容和接济。",
        sources: ["bfJinanDispatch","bfJinanCai","bfJinanRelief","bfJinanShops"]
      },
      links: [
        { label: "读战事经过与史料", href: "conflicts/index.html#story/jinan-northern-expedition-and-withdrawal" },
        { label: "看事件年表与地点", href: "conflicts/index.html#event/jinan-incident-and-withdrawal" }
      ]
    },
    {
      ids: ["late-amur-1900-expulsion"],
      environment: {
        label: "战事发生在哪里",
        text: "海兰泡在黑龙江北岸。江东六十四屯是附近东岸的一带村屯，两地的管理处境不同。瑷珲在对岸一带，是县志记录接渡及后续迁移的视角。",
        sources: ["bfAmurGazette","bfAmurInquiry"]
      },
      links: [
        { label: "读战事经过、人物与史料", href: "conflicts/index.html#story/amur-1900-expulsion-and-displacement" },
        { label: "看事件年表与地点", href: "conflicts/index.html#event/amur-expulsion-and-flight-1900" }
      ]
    },
    {
      ids: ["late-mudan-expedition"],
      environment: {
        label: "战事发生在哪里",
        text: "船难发生在恒春半岛东侧海岸附近，日军则从半岛西侧沿海登陆。高士佛社和牡丹社位于半岛内侧，各部落有各自的活动范围和决策。",
        sources: ["bfMudanTreaty","bfMudanArchive"]
      },
      links: [
        { label: "读战事经过、人物与史料", href: "conflicts/index.html#story/mudan-ryukyu-and-paiwan" },
        { label: "看事件年表与地点", href: "conflicts/index.html#event/mudan-expedition-1874" }
      ]
    },
    {
      ids: ["song-dai-viet-yongzhou"],
      environment: {
        label: "战事发生在哪里",
        text: "钦州、廉州在今北部湾沿岸，邕州在今南宁一带，是广西内陆水陆交通所系。战事由沿海州县延至内陆，宋军后来进入大越境内，居民受影响的地区随之扩大。",
        sources: ["bfSongSu","bfDaiViet"]
      },
      links: [
        { label: "读战事经过、人物与史料", href: "conflicts/index.html#story/song-dai-viet-border-and-yongzhou" },
        { label: "看事件年表与地点", href: "conflicts/index.html#event/song-dai-viet-xining-war" }
      ]
    },
    {
      ids: ["spring-xing-wei-relief"],
      environment: {
        label: "战事发生在哪里",
        text: "邢、卫处于黄河下游及其以北一带。卫军战败后，过河和获得友邦接应关系到遗民去处。史书依次记曹、夷仪、楚丘，暂住点与后来筑城的地点需要分别看。",
        sources: ["bfZuoMin","bfZuoXi"]
      },
      links: [
        { label: "读战事经过、人物与史料", href: "conflicts/index.html#story/xing-wei-crossing-and-rebuild" },
        { label: "看事件年表与地点", href: "conflicts/index.html#event/di-xing-wei-and-relief" }
      ]
    },
    {
      ids: ['shangchen-stone', 'nihewan-basin'],
      environment: {
        label: '黄土台地与古河湖',
        text: '上陈的石器保存在多层黄土和古土壤中，泥河湾的石器多见于古河湖沉积。水岸、植被和石料会影响人在哪里停留，两处形成地层的过程也不同。石器和地层能定位部分活动地点，具体迁徙路线还难复原。',
        sources: ['heShangchen', 'heLoessClimate', 'heNihewanPollen']
      },
      links: [{ label: '对照两地的环境记录', href: '#environment/environment-shangchen-nihewan-climate' }]
    },
    {
      ids: ['liangzhu-water-city'],
      environment: {
        label: '稻田、湿地与城外水坝',
        text: '良渚位于长江下游低地，周边有山地、水面和湿地。稻作提供粮食，城外不同位置的坝体与城内外水路一同改变用水条件。各坝何时建成、怎样蓄泄，要分开看坝体和地形。',
        sources: ['liangzhu', 'ceLiangzhuDams']
      },
      links: [{ label: '看修坝和用水牵动了谁', href: '#perspective/perspective-liangzhu-water-decisions' }]
    },
    {
      ids: ['li-bing-dujiangyan'],
      environment: {
        label: '岷江出山后的分水',
        text: '岷江从山地流向成都平原。工程利用河道和地势分流，让江水进入农田，也要兼顾洪水、泥沙和后续维修。现存构造叠加多代修整，能帮助理解分水办法，战国初建细节还需另找证据。',
        sources: ['ceDujiangyan']
      },
      links: [{ label: '看分水、排沙和维修', href: '#culture/culture-dujiangyan-waterways' }]
    },
    {
      ids: ['zhang-qian-west'],
      environment: {
        label: '出陇西要经过谁的地盘',
        text: '张骞首次出使从陇西出发，经匈奴控制地带被扣留。逃出后向西到大宛，再借当地协助经康居前往大月氏。长途出使能否继续，取决于沿途势力是否放行和提供向导。',
        sources: ['bgHanshuZhang']
      },
      actors: {
        label: '汉、匈奴与大月氏各有打算',
        text: '汉武帝想联合曾受匈奴驱逐的大月氏。匈奴单于把汉使穿过辖境视为进入自己的势力范围。张骞抵达时，大月氏已在大夏一带站稳，史书记他们地处丰饶、又离汉遥远，无意东返报仇，联盟没有谈成。',
        sources: ['bgHanshuZhang']
      }
    },
    {
      ids: ['red-cliffs'],
      environment: {
        label: '长江水面改变了兵力用法',
        text: '曹操接收荆州水军后顺江东进，战场转到江面与两岸。周瑜判断北来士卒不习水战和当地水土。《三国志》确有曹军疾疫的记载，病名、感染规模和具体气象缺少直接材料。',
        sources: ['bgZhouYu']
      },
      actors: {
        label: '同在汉末争夺长江',
        text: '曹操要把控制范围从荆州推向江东。孙权若降，既有统治地位将受制于曹操。刘备在荆州败退后要留下立足空间，孙刘因此联手。双方在战后又要争荆州，盟约随处境变化。',
        sources: ['bgZhouYu', 'rmSanguo']
      },
      links: [{ label: '看战后魏、蜀汉与吴如何各立', href: '#chapter/research-three-kingdoms' }]
    },
    {
      ids: ['fei-river-battle'],
      environment: {
        label: '寿阳、洛涧与淝水',
        text: '前秦先取寿阳，东晋从淮河一带推进。淝水把两军隔开，东晋请前秦稍退让出渡河空间。前秦原想在对方渡河时攻击，但后撤变成溃退，河岸地形让指挥失序迅速影响战局。',
        sources: ['bgFei']
      },
      actors: {
        label: '前秦与东晋各自要守什么',
        text: '苻坚在兼并多个北方政权后想继续攻取东晋，麾下部队来自不同地区，多路调动并未同时到达。东晋由谢石、谢玄等率兵保住江淮防线。战败后，前秦先前整合的部分势力相继脱离。',
        sources: ['bgFei', 'rmJinshu']
      },
      links: [{ label: '看东晋与十六国怎样重组', href: '#chapter/research-eastern-jin-and-sixteen' }]
    },
    {
      ids: ['research-six-garrisons-uprising'],
      environment: {
        label: '北边军镇的田、牲畜和城镇',
        text: '六镇沿北边分布，守边同时需要人耕田、管渠、养牲畜。源怀巡边时奏称旱年好水田集中在镇官手里。柔然入塞又带走人口和牲畜，让原本不均的生计条件更难维持。',
        sources: ['sgSurvey', 'sgIrrigation', 'sgYuanHuai', 'sgWeiMing']
      },
      actors: {
        label: '柔然是有自己处境的草原政权',
        text: '北魏要守住北部边地，柔然可汗阿那瓌也要为部众筹措生计。523年柔然遭饥荒，先叩边求援，继而扣使掠夺。525年阿那瓌又应北魏请求出兵，攻击沃野起事势力。两次出兵针对的对象和当时的关系不同。',
        sources: ['sgTongjianEarly', 'sgTongjianWar', 'sgYuanShen']
      },
      links: [{ label: '接着看安置、落籍与田租', href: '#reading/guided-jin-migration-rents' }]
    },
    {
      ids: ['wencheng-tubo'],
      environment: {
        label: '从松州边境到河源迎亲',
        text: '唐与吐蕃往来须穿过山地、高原和河源地带。《旧唐书》分别写到松州西境交战、唐使护送，以及松赞干布在黄河源附近迎亲。这些地点能帮助理解边境交战和使团交通，完整行程仍需别的材料。',
        sources: ['bgTubo']
      },
      actors: {
        label: '唐与吐蕃怎样从交手走到联姻',
        text: '吐蕃赞普松赞干布主动求婚，也与吐谷浑等周边势力争夺。唐最初未允，吐蕃进兵松州，唐遣军应对。战后吐蕃退兵再请婚，唐随后同意，641年派李道宗护送文成公主。',
        sources: ['bgTubo']
      }
    },
    {
      ids: ['an-lushan-rebellion', 'research-an-lushan-outbreak'],
      environment: {
        label: '潼关能守多久，援军吃哪里的粮',
        text: '潼关卡着从洛阳进入关中的通道。守关与出关交战，地形条件不同。762年再借回纥兵时，关中历经战事，难以就近供养大军。唐使药子昂提出由太原仓供粮，回纥同意换路线。',
        sources: ['rmTongguan', 'bgTangAlliance']
      },
      actors: {
        label: '叛军、援军和乘隙进兵者',
        text: '安禄山起兵来自唐的边镇。回纥曾援唐，唐廷以财帛等条件换取协助。762年史朝义以可取府库游说回纥，唐再派仆固怀恩交涉，回纥最终与唐军联手。同一时期，西北守军因抽兵内援而削弱，吐蕃乘隙扩张，763年短暂进入长安。',
        sources: ['rmAnLushanRise', 'rmTangRetakesCapitals', 'bgTangAlliance', 'bgTuboChangan']
      },
      links: [{ label: '看战后谁管地方军队和粮税', href: '#chapter/research-tang-court-and-military-towns' }]
    },
    {
      ids: ['later-zhou-shizong'],
      environment: {
        label: '江淮水路既运粮，也限制战船',
        text: '楚州附近的旧堰阻住舟船。后周另疏鹳水，让淮河方向的战船能开进长江，又在汴口引黄河水接上淮河。水路的改变先影响军队调度，后来也能用于运粮。',
        sources: ['hmZhouWater', 'hmSongBianCanal']
      },
      actors: {
        label: '后周与南唐争夺淮南',
        text: '两朝以江淮沿线的城、堰和水道组织兵粮。后周夺淮南，也要能把船队调到长江。史书记南唐最终交出江北诸州，双方以长江为界的一系列安排随之改变了城镇所受的管辖和防务压力。',
        sources: ['hmZhouWater', 'rmOldFive']
      },
      links: [{ label: '看两段水路各修了什么', href: '#environment/environment-later-zhou-bian-huai' }]
    },
    {
      ids: ['chanyuan-treaty'],
      environment: {
        label: '澶州城防横跨黄河两岸',
        text: '辽军到澶州以北，宋真宗渡过黄河，到河北岸的城楼。宋方曾担心河面封冻后军队容易通过，需要继续戒备。黄河在这里影响的是保卫澶州，和约中的宋辽边界另有规定。',
        sources: ['bgSongZhenzong', 'vmmChanyuan']
      },
      actors: {
        label: '辽曾索关南，宋拒绝割地',
        text: '辽使一度要求关南旧地，宋真宗只授权谈银绢。辽方接受宋每年给银十万两、绢二十万匹，双方约定守界、约束沿边军民。宋、辽纪事对谁先请和写法不同，都留下了两边派使交涉的记录。',
        sources: ['vmmChanyuan', 'bgLiaoShengzong']
      },
      links: [{ label: '从辽廷与契丹的制度看这场交涉', href: '#chapter/expansion-liao-khitan' }]
    },
    {
      ids: ['song-yuan-quanzhou-port'],
      environment: {
        label: '河港、海湾与风期',
        text: '河道、石桥和码头让内陆窑场的货物能转到海船。帆船还要等合适的风期，九日山祈风题刻留下官员和商船出航有关的活动记录。可航的季节直接影响周转和停留时间。',
        sources: ['midQuanzhou', 'pmWind']
      },
      actors: {
        label: '沿岸商人、来港社群与官署',
        text: '市舶司管理海船及舶货，船商、货主和搬运工各自参与。泉州的清净寺、伊斯兰墓葬和外文记载，为来自海外的交流和定居留下证据，也让外来者在港口的生活有迹可寻。',
        sources: ['midQuanzhou', 'pmPortOffices']
      },
      links: [{ label: '看海船抵港、验货和离港', href: '#perspective/perspective-song-quanzhou-sea-trade' }]
    },
    {
      ids: ['yuan-grand-canal'],
      environment: {
        label: '粮在江南，军政中心在北方',
        text: '南粮要运到大都，河路牵涉水深、河段接续和转船，海路则受风候和损耗影响。元廷先试海运，也改修运河接近大都。两条粮路都需要船户、仓场和接运的人把各段接起来。',
        sources: ['rmCanal', 'vmmYuanSea']
      },
      links: [{ label: '看元廷为什么试运南粮', href: '#thread/yuan' }]
    },
    {
      ids: ['ming-qi-jiguang'],
      environment: {
        label: '海岛、港汊和沿海村县',
        text: '浙闽海岸有岛屿、港汊和可登陆的地段。汪直余部一度依岑港据守，海上船只又能换港南下。地方守军除了防城，还须保护沿海聚落、组织船队与岸上兵力协同。',
        sources: ['bgMingQi', 'bgMingPiracy']
      },
      actors: {
        label: '明代所说的倭寇包含哪些人',
        text: '嘉靖年间的海上劫掠涉及日本岛屿来的武装人员，也涉及汪直等中国海商及其部众。私下交易、请求开市与武装劫掠在记载中交织，各支人马的目的和作为须分别看。',
        sources: ['bgMingPiracy', 'bgMingQi']
      },
      links: [{ label: '接着看明代海贸规则与禁海', href: '#chapter/research-ming-maritime-trade' }]
    },
    {
      ids: ['qing-zheng-taiwan', 'research-xinan-return-and-reopening'],
      environment: {
        label: '从沿海农地到水边窑场',
        text: '清廷在新安沿海迁界后，部分农地与窑场停用。复界以后，耕田要备牛和种；用水加工瓷土的碗窑还需能开采原料、修复设施、组织烧造的人手。',
        sources: ['lrXinanCounty', 'lrXinanTaxes', 'lrWunYiu']
      },
      actors: {
        label: '郑氏、县衙、归民与新垦户',
        text: '清廷迁界是为了阻断郑氏海上接济。等到可以返乡，县衙劝耕、军屯招佃，旧业主和新来经营的人又各有安排。朝廷改令以后，地方还要解决谁回来、谁来耕、谁来接手旧产业。',
        sources: ['lrXinanCoast', 'lrXinanCounty', 'lrXinanTaxes', 'lrWunYiuHistory']
      },
      links: [
        { label: '看新安复界后怎样复业', href: '#chapter/research-xinan-return-and-reopening' },
        { label: '对照历代返乡与安置', href: '#reading/read-return-home-or-resettle' }
      ]
    },
    {
      ids: ['qing-nerchinsk'],
      environment: {
        label: '河流、山岭与尚待划定的地带',
        text: '双方用格尔必齐河、额尔古纳河及向东延伸的山岭描述界线，乌第河与相关山岭之间的地方暂留待议。黑龙江流域的支流、堡寨和过界路线是当时必须说清的地理问题。',
        sources: ['bgNerchinskText', 'lateNerchinsk']
      },
      actors: {
        label: '清与俄怎样处理驻堡、越界和互市',
        text: '清方在雅克萨交战后要求俄方撤毁堡寨。俄方在谈判中接受撤堡，界约也允许两国持证人员过界来往和贸易。条文同时处理领土、人员移动和贸易，实际边界仍须继续谈定和落实。',
        sources: ['bgNerchinskText', 'lateNerchinsk']
      },
      links: [{ label: '接着看清廷怎样治理边地', href: '#chapter/research-qing-governing-frontiers' }]
    },
    {
      ids: ['late-first-opium-war', 'research-late-qing-treaty-ports'],
      environment: {
        label: '虎门是珠江通往广州的水路门户',
        text: '沙角、大角炮台隔水相对，守着珠江进广州的航路。1841年1月7日英军攻下这两处炮台。把炮台放回海口和内河的关系，才能理解它们为何同时牵动防务和通商。',
        sources: ['bgHumen', 'bgChuenpi']
      },
      actors: {
        label: '清廷禁烟，英国政府决定出兵',
        text: '清廷派林则徐在广东查禁鸦片。英国外相巴麦尊在议会将出兵理由表述为追索赔偿、补偿被缴交的商人财物，以及保障未来赴华贸易的英人与财产。1842年《南京条约》又把1839年缴交的鸦片单列作价六百万银元。',
        sources: ['bgBritishDebate', 'bgTreaty1842', 'rlNanjingTreaty']
      }
    },
    {
      ids: ['republic-mukden', 'research-republic-invasion-and-society'],
      environment: {
        label: '铁路把工业城市、据点和军队连在一起',
        text: '柳条湖位于沈阳郊外的南满铁路沿线，铁路也是运输和部署兵力的通道。日本关东军将爆炸说成军事行动的理由。国际联盟调查指出，即使轨道受损，也未妨碍当晚南下列车准点到达。',
        sources: ['bgMukdenDocuments', 'bgLytton']
      },
      actors: {
        label: '关东军扩大占领，内阁说法与行动有落差',
        text: '关东军继爆炸后进攻并扩大控制，日本内阁随后宣布不扩大方针，实际占领仍在推进。国联调查认为日军当晚的行动不能视作合法自卫。中国东北仍有军民抵抗。',
        sources: ['bgMukdenDocuments', 'bgLytton', 'rlMukden']
      }
    },
    {
      ids: ['chengpu-jin', 'research-chengpu-alliance'],
      environment: {
        label: '谁掌道路和渡口，谁就能影响行军',
        text: '晋军要攻曹，先向卫借道。卫拒绝后，晋改道渡黄河，再从曹、卫方向施压。当时可走的路线取决于渡口和各国控制的城邑。杜预认为晋军从卫境南侧绕道，具体渡河线路和古地名今址仍有考证空间。',
        sources: ['chengpuBattle', 'chengpuCrossing']
      },
      actors: {
        label: '宋、齐、秦、曹、卫都在作选择',
        text: '宋被围后不断求援。卫成公想靠楚，史书所称的卫国「国人」却反对。楚成王主张撤围，子玉坚持请战。交战和战后受盟，各国与它们内部的各方都有自己的考虑。',
        sources: ['chengpuBefore', 'chengpuBattle', 'chengpuXinian']
      },
      links: [
        { label: '沿城濮的四个节点深读', href: '#chapter/research-chengpu-alliance' },
        { label: '读晋文公如何争取霸主地位', href: '#figure/jin-wen' },
        { label: '对照不同年代的战时通路', href: '#reading/read-wartime-routes-and-supplies' }
      ]
    },
    {
      ids: ['research-late-ming-crisis', 'research-liaodong-grain-and-frontier'],
      environment: {
        label: '从浑河雪路到辽西粮道',
        text: '大雪曾拖慢萨尔浒的各路明军。后来的辽粮随漕船北上，要在淮安验单、到天津分卸。松锦战事中，清军又截断松山与杏山之间的通路，夺取笔架山存粮。粮食从起运到前线，每一段都可能卡住。',
        sources: ['liaodongYang', 'liaodongWaybill', 'liaodongHong', 'liaodongGrain']
      },
      actors: {
        label: '明、后金与朝鲜为何卷入',
        text: '明廷组织四路兵马，想夺回辽东前线的主动权。努尔哈赤集中兵力逐路应对。朝鲜应明方征援，深河战败后姜弘立与部分军士投降后金。到松锦，清军还把封道路、夺积粮作为围城打援的重要手段。',
        sources: ['liaodongYang', 'rlSarhu', 'liaodongKorea', 'liaodongGrain']
      },
      links: [
        { label: '看辽东两战与辽饷全过程', href: '#chapter/research-liaodong-grain-and-frontier' },
        { label: '接着看逃难辽民怎样安顿', href: '#chapter/research-liaodong-refugee-resettlement' },
        { label: '接着看州县如何按田亩征银', href: '#reading/guided-ming-registers-whip-tax' },
        { label: '对照不同年代的战时通路', href: '#reading/read-wartime-routes-and-supplies' }
      ]
    },
    {
      ids: ['research-liaodong-refugee-resettlement'],
      environment: {
        label: '渡海、沿江与海岛聚居',
        text: '辽阳失守后，有人渡海到登州，有人携家沿鸭绿江往朝鲜内地走。椵岛能靠商船同外界来往，人口集中后，房屋、口粮和柴薪都要安排。不同去处留下的文书记录也各有侧重。',
        sources: ['liaodongRefugees', 'lrYaluFlight', 'lrPidao']
      },
      actors: {
        label: '山东、朝鲜与驻岛明军怎样商量去留',
        text: '朝鲜官员担心边粮接济不过来，想送部分辽民赴明境。毛文龙曾不同意，登莱也称接济困难。山东后来按现住人数商议建屋。几方讨论的是谁来接人、出粮和提供住处。',
        sources: ['lrKoreanDebate', 'lrKoreanAppeal', 'lrDenglaiHousing']
      },
      links: [
        { label: '回看辽东战事与粮道', href: '#chapter/research-liaodong-grain-and-frontier' },
        { label: '对照返乡和异地安置', href: '#reading/read-return-home-or-resettle' }
      ]
    },
    {
      ids: ['late-sino-japanese-war', 'research-jiawu-korea-and-convoys'],
      environment: {
        label: '从牙山海路到大东沟、荣成湾',
        text: '清军到牙山要靠屯浦民船接驳，当地还按户征人。9月北洋舰队护送运兵船进大东沟，随后在黄海遇到日本舰队。日军后来从荣成湾登陆、取得威海卫岸炮，陆海夹攻，使北洋舰队的基地难以继续支撑作战。',
        sources: ['jiawuAsanLanding', 'jiawuJapanJuly', 'jiawuLiReport', 'jiawuYiReport', 'jiawuPort']
      },
      actors: {
        label: '清日都在出兵，朝鲜也有自己的议程',
        text: '朝鲜朝廷因东学农民起义向清求援，一度也想自行推进改革。清廷以应援和维护藩属为由出兵。日本宣战诏以维持朝鲜独立为由，日军在宣战前已占领景福宫。全琫准后来把日军进入王宫列为农民军再次起事的理由。',
        sources: ['jiawuKorea', 'jiawuKoreanReform', 'jiawuQingEdict', 'jiawuJapanEdict', 'jiawuJeonTestimony']
      },
      links: [
        { label: '顺着朝鲜、黄海和威海卫深读', href: '#chapter/research-jiawu-korea-and-convoys' },
        { label: '接着看造船、厂局与海防', href: '#chapter/research-late-qing-industry-and-defense' },
        { label: '对照不同年代的战时通路', href: '#reading/read-wartime-routes-and-supplies' }
      ]
    },
    {
      ids: ['modern-wenchuan-reconstruction'],
      environment: {
        label: '峡谷、滑坡与重建选址',
        text: '龙门山及周边灾区有高山峡谷，地震引发滑坡和崩塌，交通中断，部分地方还有次生灾害风险。重建规划据地质安全与承载条件安排原址重建、避险或异地安置，居民的通勤、耕地和生计也随选址改变。',
        sources: ['lateWenchuanPlan', 'lateWenchuanReconstruction']
      },
      links: [{ label: '看住房、交通和生计怎样恢复', href: '#chapter/research-current-century-institutions-and-science' }]
    }
  ]
};
