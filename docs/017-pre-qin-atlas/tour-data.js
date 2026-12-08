window.PRE_QIN_TOUR = (() => {
  const { chapters, events } = window.PRE_QIN;
  const chaptersOpen = [
    "这趟导览从远古人群讲到秦灭六国。右下角的小图标出今天的中国和我们正在看的位置。先沿地图上的朱色标识来到西南。",
    "接下来读定居和农耕。北方常见粟黍，南方多见稻作线索。我们先从长江下游的一处早期遗址讲起。",
    "定居村落之后，多地出现了更大的聚落和礼仪中心。沿着地图从辽西看起，再到太湖、黄土高原和江汉。",
    "接下来从二里头走到早商和中商。沿伊洛河与黄河看都邑怎样变化，再沿江汉通道看中原怎样与南方联系。",
    "进入晚商后，殷墟的甲骨让我们能读到当时人的文字。把安阳同长江流域和成都平原一起看，还能看到各地延续的传统。",
    "西周的第一站是牧野。先看关中和中原之间的方位，再看周怎样用王畿、封国与礼制维持联系。",
    "东周的第一站是洛邑。请找地图上从关中指向河洛的标识，接下来看看王室东迁后，哪些诸侯开始主导会盟和战争。",
    "春秋末年，吴曾攻入楚都，后来又北上参加黄池之会。这一章从吴越更替接着讲，再看三晋兴起、南北边地的发展和秦的统一。"
  ];

  const dai = {title:"代地参照",point:[114.68,39.83]};
  const weiCapital = {title:"魏都大梁",point:[114.31,34.8]};
  const jinCapital = {title:"晋都新田",point:[111.36,35.61]};
  const lijiashan = {title:"江川李家山",point:[102.79,24.40]};
  const handan = {title:"赵都邯郸",point:[114.47,36.61]};
  const chuChen = {title:"楚都陈",point:[114.88,33.73]};
  const juyang = {title:"钜阳遗址参照",point:[115.89,33.38]};
  const luojiaba = {title:"宣汉罗家坝",point:[107.85,31.48]};
  const xiaoshuangqiao = {title:"小双桥",point:[113.56,34.85]};
  const guangnan = {title:"云南广南（对照）",point:[105.06,24.05]};
  const qiStrongholds = [{title:"莒",point:[118.84,35.58]}, {title:"即墨故城",point:[120.26,36.68]}];

  // Each cue names the geographic relationship that the map highlights while it is spoken.
  const scenes = {
    "zhou-xuan": { spokenPlace:"陕西宝鸡的虢季子白盘发现地一带", focusPeers:true,
      peers:["gonghe","western-end"], related:["qiuwei-land","guo-conquest"],
      fact:"小图里是国博收藏的虢季子白盘。注意盘身的长方形轮廓和兽首衔环。",
      factLabel:"宝鸡出土的青铜盘", label:"从共和到西周结束之间的王室活动" },
    guiling: { evidencePlaces:[handan,weiCapital], peers:["maling"], focusPeers:true,
      related:["handan-relief","wei-reforms"],
      fact:"先看邯郸、黄河附近的桂陵地望和南侧的大梁。虚线帮助理解三个地点的方位。",
      factLabel:"邯郸、大梁与桂陵的方位", label:"齐魏从桂陵到马陵的争夺" },
    yique: { evidencePeers:["xianyang","han-zheng"], evidencePlaces:[weiCapital], peers:["qin-retakes-hexi","changping"], focusPeers:true,
      fact:"看洛阳城南的伊阙。图上同时标出秦都咸阳、韩都新郑和魏都大梁。",
      factLabel:"秦韩魏都城与伊阙", label:"河西、伊阙与后来争夺的上党" },
    "yan-qi": { evidencePlaces:qiStrongholds, places:qiStrongholds, related:["yan-xiadu","tian-qi"], focusPeers:true,
      label:"临淄失守后仍在坚守的莒和即墨" },
    "chu-shouchun": { evidencePlaces:[chuChen,juyang], peers:["ying"], places:[chuChen,juyang], focusPeers:true,
      related:["fall-chu","handan-relief"], factLabel:"陈、钜阳与寿春",
      fact:"顺着地图上的地点，找陈、钜阳和淮河边的寿春。小图里的铸客大鼎，来自寿春一带的楚墓。",
      label:"由江汉旧郢到淮河寿春" },
    niuheliang: { peers:["liangzhu","shuanghuaishu"], focusPeers:true, label:"从辽西对照太湖与河洛的区域中心" },
    baodun: { peers:["sanxingdui"], related:["jinsha"], focusPeers:true, label:"成都平原的宝墩与三星堆" },
    yanshi: { evidencePeers:["erlitou"], peers:["erlitou","zhengzhou"], focusPeers:true, label:"伊洛盆地相邻的两处都邑" },
    wucheng: { peers:["panlong","yinxu"], focusPeers:true, label:"赣江、江汉与晚商中心" },
    "zhouyuan-shang": { peers:["muye","yinxu"], focusPeers:true, label:"关中周原至商人旧地" },
    lu: { peers:["yan","jin-west"], focusPeers:true, label:"对照鲁、燕和晋的封国位置" },
    "jin-west": { peers:["chengpu","jinyang-battle"], focusPeers:true, label:"晋南旧地与后来晋国的活动" },
    "western-end": { peers:["east-move"], focusPeers:true, label:"关中旧都与洛邑" },
    "zhou-zheng": { evidencePeers:["chengzhou"], evidencePlaces:[{title:"郑都新郑",point:[113.74,34.40]}], focusPeers:true,
      label:"洛邑、郑都与繻葛战地参照" },
    "chu-zhuang": { evidencePlaces:[{title:"郑都新郑",point:[113.74,34.40]}], focusPeers:true,
      label:"邲与郑都的中原位置" },
    maling: { peers:["guiling"], evidencePlaces:[weiCapital,{title:"齐都临淄",point:[118.31,36.82]}], focusPeers:true,
      label:"由桂陵接到齐魏马陵之战" },
    ying: { evidencePeers:["chu-shouchun"], evidencePlaces:[chuChen], peers:["chu-shouchun"], places:[chuChen], focusPeers:true,
      label:"江汉旧郢失守与楚都东移" },
    "zhou-end": { evidencePlaces:[{title:"巩（东周国参照）",point:[113.02,34.76]}], focusPeers:true,
      label:"洛阳西周国与巩的东周国" },
    dadianzi: { evidencePeers:["niuheliang"], peers:["erlitou"], related:["xiaoheishigou"], focusPeers:true,
      fact:"看老哈河流域的大甸子。地图同时标出年代更早的牛河梁。小图里的彩绘陶鬲有三个足，器身画着花纹。",
      factLabel:"大甸子彩陶与更早的牛河梁", label:"燕山以北的聚落与同期二里头" },
    haimenkou: { evidencePlaces:[{title:"剑湖",point:[99.89,26.50]}], peers:["shizhaishan"], related:["yuanmou"], focusPeers:true,
      fact:"先找滇西北的剑湖。出土木桩就在湖水外流的地方，小图里的铜锛和弯曲的鱼钩也来自海门口。",
      factLabel:"剑湖出水口与海门口铜器", label:"剑湖水滨聚落与较晚的滇池墓葬",
      look:"再往东南看滇池一带，那里有晚得多的滇文化墓葬。" },
    xiaoheishigou: { evidencePlaces:[{title:"老哈河河谷",point:[118.85,41.39]}], peers:["dadianzi","yan"], related:["yan-liaoxi"], focusPeers:true,
      fact:"先看老哈河。河谷东边是小黑石沟墓地。打开图文卡能看到出土的青铜罍。仔细看颈侧龙形的耳，耳上套着圆环。",
      factLabel:"老哈河与出土青铜罍", label:"从大甸子的彩陶到小黑石沟的青铜器" },
    shizhaishan: { places:[lijiashan], evidencePlaces:[lijiashan], evidenceAnchors:[lijiashan], related:["haimenkou","guogailing"], focusPeers:true,
      factParts:[
        "在滇池东南方找到星云湖边的李家山。小图里的牛虎铜案在那里出土。大牛身下护着小牛，尾部有一只虎。它是战国时期的器物。",
        "再看滇池边的石寨山。小图切换为这里出土的铜纺织工具，年代已到西汉。不同的墓葬让我们看到当地工艺和礼俗留下的不同线索。"
      ],
      factLabel:"对照石寨山与李家山两处墓地", label:"湖盆里的滇文化墓葬分布" },
    "guan-zhong": { peers:["qi-hegemon"], related:["qi-founding"], focusPeers:true,
      look:"从齐都临淄沿黄河地带向西看，葵丘是后来齐召集诸侯会盟的地方。", label:"临淄治齐与葵丘会盟" },
    "guo-conquest": { peers:["jin-west","xiao-battle"], evidencePlaces:[{title:"虞国旧地参照",point:[111.22,34.89]}],
      focusPeers:true, fact:"先看黄河两岸。地图上北岸标出虞地的大致位置，南岸标的是三门峡虢国墓地一带。", label:"黄河两岸的虞与虢" },
    huangchi: { peers:["wu-yue","yue-after-wu"], related:["wu-chu"], evidencePeers:["wu-yue"], evidencePlaces:[jinCapital], focusPeers:true,
      fact:"从长江下游的吴地往北看黄池，再往西看晋都新田。虚线只表示三个地点的关系。", factLabel:"吴地、黄池与晋都新田", label:"从黄池会盟到吴越更替" },
    "qin-stone-drums": { peers:["bronze-zhou","guodian"], related:["qin-yong","xianyang"], focusPeers:true,
      fact:"小图里这件石鼓叫而师。先看石面留存的刻字。地图定位的是石鼓发现的宝鸡一带，原物今天藏在北京。",
      factLabel:"从宝鸡发现地看秦系文字", label:"石鼓、周原铜铭与郭店楚简" },
    chuci: { peers:["ying","guodian"], evidencePeers:["ying"], factLabel:"楚都郢与汨罗参照", focusPeers:true,
      fact:"先看江汉的郢，再往南找到汨罗。小图中的屈原出自明代画家笔下，是后人对他的描绘。", label:"从楚地文物到屈原传说与楚辞" },
    "fan-ju": { peers:["changping","han-zheng"], places:[weiCapital], evidencePeers:["han-zheng"], evidencePlaces:[weiCapital], focusPeers:true,
      fact:"从西边的秦都向东看，图上标了韩都新郑和魏都大梁。三个点可以帮助理解范雎为什么先谈邻近的韩、魏。", factLabel:"秦都咸阳、韩都新郑与魏都大梁", label:"从远交近攻到秦韩赵的上党争夺" },
    jingtoushan: { peers:["hemudu","shangshan"], related:["tanshishan"], label:"余姚古海岸和邻近的农耕村落",
      factParts:[
        "先看井头山出土的贝壳。先民反复获取海产，废弃的贝壳逐渐堆积。贝丘是辨认这里古代海岸生活的一条线索。",
        "图上现在换成骨做的鱼镖。渔具与鱼骨提供了另一类材料，帮助研究者理解人们怎样获取水里的食物。",
        "再看这件弯折的木锛柄。木器在特殊的埋藏环境里得以保存，可用来研究史前工具怎样装配和使用。"
      ]
    },
    tanshishan: { peers:["jingtoushan","shixia"], label:"东南海岸、闽江河口与岭南河谷",
      factParts:[
        "先看器壁带网纹的陶釜。昙石山附近的河口也提供了贝壳材料，贝刀和贝铲告诉我们，人们会把它们制成工具。",
        "再看今天的遗址保护厅。墓葬、陶器和贝制工具的发现位置，帮助研究者把器物放回村落生活来理解。"
      ]
    },
    shixia: { peers:["liangzhu","tanshishan"], evidencePeers:["liangzhu"], label:"沿长江下游与东南河谷比较器物",
      factParts:[
        "先看石峡出土的玉琮。中孔与方形外壁的组合，可以和长江下游良渚地区的同类器物对照。",
        "再看石峡的三足陶盘。陶器和玉器在同一处遗址保存下来，帮助我们区分制作、使用以及后来随葬的线索。"
      ]
    },
    "zhou-east-campaign": { peers:["chengzhou","lu"], places:[{title:"康叔封卫地望",point:[114.19,35.61]}], related:["muye"], focusPeers:true,
      label:"商人旧地、洛邑与东方封国" },
    "yihou-gui": { peers:["chengzhou","lu"], label:"从河洛、曲阜向长江下游看迁封记录" },
    "wei-reforms": { peers:["hexifort","shang-yang"], related:["jinyang-battle","jin-split"], label:"魏国早期改革与秦国商鞅变法" },
    "shang-yang": { spokenPlace:"陕西西安阎良的秦栎阳故城一带" },
    hexifort: { peers:["wei-reforms","qin-retakes-hexi"], label:"河东安邑与黄河西岸" },
    "qin-retakes-hexi": { peers:["hexifort","xianyang"], label:"前后两次河西格局与秦都位置" },
    "hangu-coalition": { peers:["xianyang","han-zheng","fall-zhao"], related:["qin-chu-alignment"], label:"关中东口与东方诸侯的都邑参照" },
    "qin-chu-alignment": { peers:["xianyang","tian-qi"], evidencePeers:["xianyang","tian-qi"], related:["hangu-coalition"], focusPeers:true,
      label:"秦咸阳、楚郢和齐临淄" },
    yuanmou: { peers:["nihewan","lantian"], label:"门齿、石器与地层",
      factParts:[
        "先看这两枚上门齿。这是博物馆的复制品，原来的牙齿化石在一九六五年发现于元谋。",
        "再看展台下方的两件石器模型。遗址还发现带有人工加工痕迹的石制品，为研究当时的人类活动提供了线索。",
        "最后看地层图。研究者对照化石所在的地层和地磁记录，估计年代距今约一百七十万年。"
      ]
    },
    zhoukoudian: { peers:["yuanmou","lantian"], look:"把周口店和西南的元谋、渭河附近的蓝田放在一张图上看。几个点相距很远，对应的地层也有不同年代。", label:"古人类遗址的地理对照" },
    nihewan: { peers:["yuanmou","zhoukoudian"], label:"北方盆地的石器与年代" },
    dingcun: { peers:["lingjing","zhoukoudian"], label:"化石细节与同类遗址",
      factParts:[
        "请看小图里的丁村右下第二臼齿。牙冠保留了凹凸起伏的咀嚼面，这是论文图版中的化石样本。",
        "图上现在标出了牙冠的沟纹。研究者可以用这些细节与其他地点的牙齿比较。丁村还出土了打制石器，能从另一面观察这里的古人类活动。"
      ]
    },
    dadiwan: { peers:["peiligang","shangshan"], label:"渭河上游旱作与长江下游稻作" },
    daxi: { peers:["qujialing","hemudu"], label:"三峡与长江中下游村落" },
    qujialing: { peers:["liangzhu","shijiahe"], label:"并看江汉与太湖治水遗存" },
    qijia: { peers:["majiayao","bronze-erlitou"], label:"甘青陶器与不同地区的青铜工艺" },
    shangshan: { peers:["hemudu"], label:"从陶片找稻作线索",
      factParts:[
        "先看上山出土的夹稻壳陶片。稻壳混进陶土，烧制后，陶片里还留有遗痕。这说明当地人已经接触和利用稻。",
        "再看上下摆放的石磨棒和石磨盘。研究者把这类加工工具与稻遗存、房址放在一起，理解定居生活里的生产活动。",
        "最后看看发掘现场。研究者记录遗物来自哪一处、哪一层，再把不同年代发现的稻遗存放在一起比较。"
      ],
      look:"沿地图往东北看，余姚的河姆渡年代更晚。两处遗址的材料可以帮助我们理解稻作在不同阶段怎样进入村落生活。"
    },
    hemudu: { peers:["banpo","shangshan"], look:"对照河姆渡、上山和北方的半坡，可以看到不同水土条件下的定居遗址。", label:"长江下游与关中村落对照" },
    liangzhu: { peers:["taosi","shimao"], look:"从长江下游向北看陶寺和石峁。三个地方分别在太湖平原、汾河谷地和黄土高原北缘发展出大型中心。", label:"太湖平原、汾河谷地与北方石城" },
    shimao: { peers:["liangzhu","taosi"], look:"回看太湖平原的良渚，再看黄土高原上的石峁。水坝和石城对应不同的环境和工程选择。", label:"水城与石城对照" },
    erlitou: { peers:["yanshi","zhengzhou"], look:"沿伊洛和郑州一带找后来出现的商城。相邻都邑的先后变化，给讨论早期王朝提供了考古线索。", label:"伊洛盆地与郑州的都邑" },
    panlong: { peers:["zhengzhou"], fact:"看虚线连接的两个端点。北边是郑州商城，南边是江汉的盘龙城。", label:"中原与江汉的联系方向" },
    shuanghuaishu: { peers:["banpo","guchengzhai"], related:["erlitou"], focusPeers:true, label:"从半坡到河洛的大型聚落" },
    guchengzhai: { peers:["shuanghuaishu","erlitou"], focusPeers:true,
      fact:"小图是古城寨出土的灰陶圈足盘，请看底部一圈向外撇开的圈足。", label:"伊洛与溱水流域的聚落变化" },
    huanbei: { peers:["zhengzhou","yinxu"], places:[xiaoshuangqiao], evidencePeers:["yinxu"], related:["oracle"], focusPeers:true,
      fact:"先找洹河北岸的中商城址，再对照安阳殷墟所在的区域。这两处相距很近，地层和遗物却能区分先后。",
      factLabel:"洹河北岸与殷墟", label:"郑州商城、小双桥、洹北商城与殷墟" },
    yinxu: { peers:["sanxingdui","dayangzhou"], look:"把殷墟与成都平原、江西的同期发现对照，可以看到共同的工艺和不同的地方传统。", label:"晚商与同期区域中心" },
    sanxingdui: { peers:["jinsha","yinxu"], label:"三星堆、金沙与殷墟" },
    jinsha: { peers:["sanxingdui","baodun"], related:["yejiashan"], label:"成都平原的宝墩、金沙与三星堆" },
    oracle: { peers:["fuhao"], look:"把王室卜辞与附近妇好墓出土的器铭合读，考古材料有时能互相补足。", label:"文字与墓葬互证" },
    muye: { peers:["chengzhou","bronze-zhou"], fact:"地图上的虚线把关中和中原的牧野连起来，示意周从西向东进入商的核心地区。", label:"周从关中向中原移动" },
    chengzhou: { peers:["gonghe","yan","lu"], look:"把西边的丰镐、河洛的成周，再和东北的燕、东边的鲁连在同一幅图上读。", label:"王畿与东方封国对照" },
    "zhou-zhao-south": { peers:["chengzhou","yejiashan","chu-west"], focusPeers:true,
      fact:"沿虚线从成周经南阳看向汉水。图上用的是现代方位。国博所藏的西周簋中，铸有随王伐荆的文字，另有铭文记到渡汉水。",
      look:"讲到汉东时，地图标出随州叶家山的早期曾国墓地，帮助定位当时江汉一带的政治关系。", label:"成周、汉水与汉东的曾国" },
    yejiashan: { peers:["zeng","chu-west"], related:["jinsha"], label:"随州的曾国与江汉的早期楚" },
    "chu-west": { peers:["yejiashan","zeng"], label:"早期楚钟的器形、铭文与出土地",
      factParts:[
        "小图里的楚公家钟是一件早期楚器，照片见于一九二二年的图录。先看上端长柄、钟身两侧成排的凸起，以及正中的铭文。",
        "小图换到了同一口钟的铭文近照。再看地图上的宜昌，那里发现的是另一件有早期楚国文字线索的楚季钟。传世器物和有出土记录的钟，可以彼此对照。"
      ]
    },
    "xiao-battle": { peers:["qin-mu","chengpu"], fact:"顺着虚线看关中、崤山和郑国的方位。", label:"关中通往中原的崤山走廊" },
    "wuqi-chu": { peers:["hexifort","shang-yang"], fact:"此处是江汉一带的楚都参照。", label:"吴起从西河到楚都" },
    zhuangzi: { peers:["mozi","mengzi"], fact:"先认地图上的豫东商丘一带。", label:"地望有多说 · 地图取宋蒙一说" },
    mengzi: { peers:["jixia","confucius"], fact:"图上的大梁在今开封，临淄在今淄博。", label:"魏都大梁与齐都临淄" },
    baoshan: { peers:["qingchuan","guodian"], factParts:["看包山出土的细长竹简。竹简上记下了楚国官署处理案件的过程，包括受理和移送。","同一座墓还留下卜筮祭祷等记录。简上的纪年也帮助研究者推定墓主下葬的时间。"], label:"竹简里的司法文书与卜筮记录" },
    mashan: { peers:["baoshan","zeng"], fact:"留意图里说到的织料和纹样。纹样有的直接织进去，也可以在织成的罗上刺绣。", label:"马山楚墓的织造与刺绣" },
    xunzi: { peers:["jixia","mengzi"], fact:"从齐都临淄往南看，另一端是古兰陵的参照位置。", label:"临淄讲学与兰陵任官" },
    hanfei: { peers:["fall-han","qingchuan","shang-yang"], fact:"图上是韩国的新郑和秦都咸阳的方位。", label:"韩国新郑与秦都咸阳" },
    zeng: { peers:["yejiashan"], label:"同一地区两座不同时期的曾侯墓" },
    "east-move": { peers:["western-end"], fact:"标识的一端是关中的丰镐，另一端是今天洛阳一带的洛邑。", label:"由丰镐到洛邑" },
    "qin-yong": { peers:["shang-yang","xianyang"], related:["qin-mu"], focusPeers:true, label:"雍城、栎阳与咸阳" },
    "tian-qi": { peers:["qi-hegemon","jin-split","jixia"], label:"春秋齐国与战国田齐的都城" },
    "han-zheng": { peers:["zhou-zheng","fall-han"], label:"同一城址的郑、韩与秦" },
    "yan-xiadu": { peers:["yan","fall-yan"], label:"琉璃河、燕下都与辽东" },
    "zhao-clothing": { peers:["zhongshan","zhao-yunzhong"], focusPeers:true, label:"邯郸、中山与北方的云中" },
    zhongshan: { peers:["zhao-clothing","yan-xiadu"], label:"燕、赵之间的战国中山" },
    "wu-chu": { peers:["wu-yue","ying"], related:["huangchi"], fact:"沿图上的淮河和汉水找江汉平原。《左传》记载，吴等联军在淮水一带舍舟，后来吴、楚隔着汉水对阵。", label:"淮水、汉水与楚都郢" },
    "wu-yue": { peers:["wu-chu","yue-after-wu"], related:["huangchi"],
      mapBeats:[{cue:1,phrase:"吴的政治中心易手",id:"wu-transferred"}],
      fact:"此前吴曾攻入楚都郢。这次请从会稽一带向北看，虚线指向吴都所在的地区。", label:"吴越更替在长江下游" },
    "yue-after-wu": { peers:["wu-yue","ying"], evidencePeers:["ying"], focusPeers:true,
      mapBeats:[
        {cue:1,phrase:"沿会稽、太湖",id:"taihu",water:true},
        {cue:1,phrase:"淮水",id:"huai",water:true},
        {cue:1,phrase:"再往西看楚地",id:"jianghan",water:true},
        {cue:2,phrase:"从会稽到苏州",id:"yue-overview",water:true}
      ],
      factParts:[
        "沿会稽、太湖向北看淮水。越灭吴后，曾在江淮一带活动。小图里的越王州句剑，属于勾践之后的越王。",
        "小图转到剑柄。带有王名的铜器能帮助辨认越国的后继诸王。再往西看楚地，《史记》记载后来楚击败越王无疆，具体纪年还有不同说法。"
      ],
      look:"现在把会稽、旧吴地和江汉的楚地一起框进地图，读越强到楚越消长的过程。", label:"会稽、太湖与江汉的地理联系" },
    yingang: { peers:["jieyang-zhongxia","guogailing"], related:["shixia"], focusPeers:true,
      fact:"地图来到岭南东江。小图用杭州博物馆藏的同期硬陶罐作对照，可以看见罐身拍印的米字纹。",
      look:"讲到对照时，地图把东江、粤东和广西右江一起框进来。", label:"岭南三处河谷留下的工艺" },
    "jieyang-zhongxia": { peers:["yingang","guogailing"], focusPeers:true,
      fact:"当前标识放在粤东榕江流域，作为中厦墓群所在地区的参照。",
      label:"粤东墓群与岭南其他河谷的发现" },
    guogailing: { peers:["yingang","jieyang-zhongxia"], evidencePlaces:[guangnan], evidenceAnchors:[null,guangnan], focusPeers:true,
      factParts:[
        "右江田东的锅盖岭一号墓出土了一面战国铜鼓。鼓面直径二十三厘米，饰有八芒太阳纹和飞鸟纹。鼓耳和下半部有残损。图文卡可打开当年的发掘线图，另一座墓还出了铜器和玉饰。",
        "再向西看云南广南。小图切换为当地出土的西汉铜鼓，用这件保存较完整的器物，分辨鼓面、鼓身和鼓足。"
      ],
      factLabel:"田东发掘线图与广南器形对照",
      label:"右江铜鼓与东侧河谷遗址" },
    "zhao-yunzhong": { peers:["zhao-clothing","aluchaideng"], evidencePlaces:[{title:"雁门一带",point:[112.75,39.45]}], focusPeers:true,
      fact:"地图上的虚线把邯郸、代地和云中接起来，表示从赵都向北看的方位。",
      label:"从邯郸到云中，兼看黄河两岸" },
    "yan-liaoxi": { peers:["yan-xiadu","zhao-yunzhong"], evidencePeers:["yan-xiadu"], focusPeers:true,
      fact:"这站标的是辽西的观察区域。小图里是一件馆藏燕国铜戈，可用于对照燕地铜器。向西南找是燕下都。",
      label:"燕下都与辽西的位置对照" },
    "qin-yiqu": { peers:["xianyang","zhao-yunzhong"], focusPeers:true,
      fact:"顺虚线看咸阳与陇东的相对位置，点位标的是义渠活动的大致区域。",
      label:"秦的西北边地及赵的北部郡县" },
    aluchaideng: { peers:["zhao-yunzhong","qin-yiqu"], focusPeers:true,
      factParts:[
        "沿黄河找河套南岸的阿鲁柴登。先看小图里的出土金冠。顶上是一只鹰，下方冠带也饰有动物纹样。",
        "小图换成另一件北方器物，鎏金银带牌。它为比较战国时期不同器物上的动物造型和装饰工艺提供了参照。"
      ],
      label:"河套南北的墓葬和城址" },
    "jinyang-battle": { peers:["wei-reforms","hexifort","jin-split"], focusPeers:true, label:"晋阳、安邑、西河与洛阳" },
    "jin-split": { related:["jinyang-battle","wei-reforms","hexifort"], fact:"先看旧晋在黄河以北的范围。随后地图换成另一幅有年代的图，观察赵、魏、韩在什么位置。", look:"三个标识分别对应赵、魏、韩。历史参考图取几个不同年代来对照，王命与实际控制的变化经历了很长一段时间。", label:"同一片地区中的晋与三晋" },
    bashu: { peers:["dujiangyan","qingchuan","ba-local-society"], fact:"从关中的咸阳沿地图向西南看，跨过秦岭一带进入四川盆地。", label:"秦入盆地与当地遗存的位置" },
    "ba-local-society": { peers:["qingchuan","bashu"], places:[luojiaba], evidencePlaces:[luojiaba], focusPeers:true,
      fact:"先看乌江沿岸的小田溪。地图小图里，这件青铜乐器的顶上有一只虎。它叫虎钮錞于，来自小田溪的战国墓。",
      look:"地图也标出宣汉罗家坝、成都和青川。对照墓葬与田律，能区分地方礼俗和行政变化。", label:"小田溪、罗家坝与秦的地方治理" },
    qingchuan: { peers:["ba-local-society","bashu"], focusPeers:true,
      fact:"图上可以看到木牍的形制和尺寸。展开图文卡，就能打开四川省文物考古研究院公布的原件照片，对照木板上排成三列的墨字。",
      label:"木牍上的田界、道路和水渠" },
    ejun: { peers:["ying"], fact:"看江汉平原到鄂州的虚线。它表示水陆交通关系，具体通行条件还可以从铜节铭文查到。", label:"水陆通行凭证与楚地交通" },
    "qi-founding": { peers:["lu","qi-hegemon"], related:["tian-qi"], label:"从周初封国到春秋齐国" },
    "qiuwei-land": { peers:["yihou-gui","bronze-zhou"], related:["gonghe"], focusPeers:true,
      fact:"五祀卫鼎的原件可以从图文卡打开，先找三足和两耳。记下交割经过的字铸在鼎的内壁。", label:"从王命迁封到土地交割" },
    "zichan-law": { peers:["tax-lu","confucius"], related:["han-zheng"], label:"新郑的成文法与同时期制度变化" },
    guodian: { peers:["jixia"], look:"把江汉的郭店楚简和北方临淄的讲学地点对照。一个来自出土写本，一个来自建筑遗址与文献。", label:"写本出土地与讲学中心对照" },
    changping: { peers:["handan-relief"], fact:"小图是一柄用作同期对照的战国铜剑。沿虚线从关中看向太行山西侧的上党，朱色标识停在长平。", look:"再看东北方的邯郸。秦军后来围攻赵都，赵的求援把魏国和楚国也卷进了这场战争。", label:"从上党战场接到邯郸之围" },
    "handan-relief": { related:["changping","fall-zhao"], places:[weiCapital,chuChen], evidencePlaces:[weiCapital,chuChen], focusPeers:true,
      fact:"沿虚线，从太行山西侧的长平看向东面的邯郸。",
      look:"地图标出魏都大梁和楚都陈的方位。两国出兵后邯郸解围，赵都又维持了将近三十年。", label:"邯郸与魏、楚都邑方位" },
    dujiangyan: { peers:["bashu","zhengguo"], fact:"沿岷江从山口向成都平原看，引水从这里进入开阔平原。", look:"把四川的都江堰和关中的郑国渠对照。两项工程都关联到秦国农业生产的扩大。", label:"岷江山口、成都平原与关中水利" },
    "fall-han": { polity:"Han", fact:"地图先保留韩地标识。讲到韩王被俘之后，这块原有范围会换成秦接管的颜色。", label:"韩的都邑与故地" },
    "fall-zhao": { polity:"Zhao", related:["handan-relief","changping"], evidencePlaces:[dai], focusPeers:true,
      fact:"当前标识是邯郸。往北看，代地还有延续数年的赵国残余政权。", label:"邯郸失守与代地延续" },
    "fall-wei": { polity:"Wei", fact:"跟着虚线看向大梁，今天的开封一带。城周水系也在地图上可见。", label:"大梁与中原河道" },
    "fall-chu": { polity:"Chu", peers:["ying"], evidencePeers:["ying"], showEvidenceRoute:false, focusPeers:true,
      fact:"对照楚的两个地点。较早的都城郢在江汉，楚国末期的都城寿春则在淮河附近。", label:"从楚都郢到寿春" },
    "fall-yan": { polity:"Yan", evidencePlaces:[dai], focusPeers:true,
      fact:"沿北方虚线从蓟一带向辽东看。前一轮保留的代地标记也会在讲到结果时退场。", label:"蓟、辽东与代地" },
    "fall-qi": { polity:"Qi", fact:"最后一站来到临淄。讲到齐国投降后，请看七国色块怎样合到一起。", look:"旧界留下虚线，可以与今天中国的陆地轮廓作位置对照。我们的先秦导览到这里结束。", label:"并立七国与统一主体范围" }
  };

  function stopsFor(event, index) {
    const scene = scenes[event.id] ?? {};
    const first = !index || events[index-1].chapter !== event.chapter;
    const date = event.proof === "legend" ? "" : `${event.date}，`;
    const place = event.place.split(/[（(·]/)[0].trim();
    const title = first ? `${chaptersOpen[event.chapter]}` : "";
    const water = window.PRE_QIN_HISTORY_WATER?.get(event.id);
    const opening = `${title}${date}我们来到${scene.spokenPlace ?? place}，看${event.title}。${water?.record ? water.note : ""}`;
    const fact = scene.factParts?.join("") ?? `${scene.fact ?? ""}${event.summary}`;
    const result = `${event.change}${scene.look ?? ""}`;
    return {
      id:event.id, scene, chapter:chapters[event.chapter].name,
      steps:[opening, fact, result],
      ...(scene.factParts ? {audioParts:[opening,...scene.factParts,result]} : {}),
      labels:[place, scene.factLabel ?? (scene.fact || scene.factParts ? scene.label : event.title), scene.label ?? "这一节点带来的变化"]
    };
  }

  return events.map(stopsFor);
})();
