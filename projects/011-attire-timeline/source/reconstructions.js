const scene = (sheet, panel, alt, note, type = "AI 人物复原") => ({ sheet, panel, alt, note, type });

const reconstructions = {
  "before-habitual-clothing": scene("origins", 0, "假想的古代河岸和湿地上的脚印", "用足迹引出衣物难保存的问题。即使留下赤足脚印，也无法判断身体其他部位的穿戴。", "AI 环境示意"),
  "morocco-hide-tools": scene("origins", 1, "北非海岸的成人用骨器处理兽皮，身上披裹简单的皮毛", "加工动作参考摩洛哥洞穴的骨制工具与动物骨上痕迹，披裹方式、服层和颜色为推测。"),
  "siberia-eyed-needles": scene("origins", 2, "穿着层叠皮毛的人举起带孔骨针并展示缝线", "骨针的针眼来自考古工具所示结构，皮毛衣的裁片、针脚和层搭为可能的示意。"),
  "catalhoyuk-oak-bast": scene("origins", 3, "安纳托利亚聚落中一位身着粗韧皮织料的成人制作纤维物", "依据遗址中的植物韧皮织物残片。布面粗细、衣形、穿法和制作姿势均属推测。"),
  "hemudu-spinning": scene("china-classical", 0, "河姆渡环境中一名成人坐在木平台上用纺轮加捻纤维", "纺轮与木构环境参照遗址。纤维种类、成衣剪裁和实际穿着组合未定。"),
  "mawangdui-gauze": scene("china-classical", 1, "两位西汉女性的着装对照，左侧是轻薄丝纱外衣，右侧是短袖的朴素劳动衣装", "贵族着装以马王堆直裾素纱襌衣为依据。内外层搭法、颜色及右侧日常劳动形象为综合示意。"),
  "tang-groom": scene("china-classical", 2, "唐代马夫穿短外衣和及膝长靴牵马，旁边的女性骑在马上", "参考唐代马夫俑的翻领、长裤和靴子，并合并骑马仕女材料设置同场人物。"),
  "song-market": scene("china-classical", 3, "宋代桥边市集的船工、摊贩和长袍行人", "参考《清明上河图》中市井人物的衣长、袖口和活动。配色、站位及具体身份为综合示意。"),
  "song-empress-cao": scene("rank-and-craft", 0, "宋代宫廷女性和两名侍女，以不同冠饰和衣缘区分身份", "参考《宋仁宗后坐像》的高冠、袍服及侍女组合。衣纹、颜色和户外站姿为复原示意。"),
  "ming-civil-badge": scene("rank-and-craft", 1, "明代文官身穿圆领袍并佩胸前方形禽鸟服章，旁边有穿短衣的工匠", "根据明代文官补服资料表现衣上章纹位置。图中禽鸟细纹不用于判断官品。"),
  "qing-robe": scene("rank-and-craft", 2, "清代皇室男性身穿明黄色龙纹吉服袍，露出深色袖口", "依据馆藏吉服袍上的明黄色、袖口和龙纹整体布局。人物身份、冠帽、佩饰与完整穿戴组合均为示意。"),
  "canton-boatwomen": scene("rank-and-craft", 3, "广州船户女性身穿宽松深色长衣站在木船旁", "根据威康收藏馆照片观察衣长、袖形和发式，原为黑白照片，颜色与河岸情境为推测。"),
  "canton-merchants": scene("recent", 0, "一名广州商人穿丝质长衣，袖缘带毛皮", "毛皮袖缘、丝衣层次依据约翰·汤姆逊广州照片及馆藏说明。人物和环境为示意。"),
  "canton-official-mufti": scene("across-work", 0, "广州官员穿便服坐于木屋中", "以历史照片题签和外衣轮廓为依据表现便服，颜色与环境为推测。"),
  qipao: scene("recent", 1, "上海女学生与穿丝质旗袍的都市女性并排站在石库门旁", "综合1930年代旗袍实物和当时女学生的短上衣、裙装资料。两人在同一地点相遇为示意。"),
  "huang-baomei-spinning": scene("recent", 2, "20世纪50年代棉纺工人身着棉布外衣在车间停留", "参考1950年代棉纺场景。人物为虚构示意，衣色和车间服装要求因厂而异。"),
  "li-textile-heritage": scene("recent", 3, "海南黎锦的织造者与学习者坐在工作台旁", "参考黎族纺染织绣技艺及使用场景。人物着装与织造动作是综合情境，不对应具体支系。"),
  "kharga-tunic": scene("world", 0, "埃及哈里杰绿洲情境中穿浅色长袖织物袍的成人", "参考出土短袍的面料与裁剪，人物、衣长搭配和场景为情境示意。"),
  "dutch-milkmaid": scene("world", 1, "17世纪荷兰厨房劳作者穿黄色上衣、蓝围裙和浅色头巾", "参考维米尔画中可见的衣色、围裙和头巾。室内环境和人物动作重新构成。"),
  "town-firefighter": scene("world", 2, "江户町人消防员身穿深靛蓝夹棉外套，领口露出里侧装饰", "据馆藏可双面穿的外套表现夹棉与靛蓝色。图样与搭配为示意。"),
  "aircraft-worker": scene("world", 3, "20世纪40年代美国飞机厂工人以头巾束住头发、身穿裤装", "根据战时航空厂档案演示束发、裤装和活动需求。衣色、具体款式和人物均为示意。"),
  "yanghai-wool-trousers": scene("additional", 0, "古代吐鲁番盆地骑乘者身穿织纹可见的羊毛裤，站在马旁", "羊毛裤和宽裆参照洋海遗址实物，外衣、鞋帽、人物与鞍具为推测。"),
  "angkor-bayon-market": scene("additional", 1, "吴哥市场中的成人穿简朴裹布围坐在鱼摊旁", "据巴戎寺浮雕表现市场活动与裹布。面料颜色、上衣和陈设为推测。"),
  "chimu-tunic": scene("additional", 2, "秘鲁北岸的成人穿宽身无袖织纹束衣", "依据馆藏奇穆束衣的宽身、重复图案和边饰。复原纹样以及整套穿戴为示意。"),
  "heje-fishskin-coat": scene("additional", 3, "赫哲传统制衣者展示鱼皮片拼缝的外衣", "鱼皮的拼缝参考博物馆记录。服饰颜色、边饰以及人物和场地为综合示意。"),
  "fort-rock-sandals": scene("footwear-and-status", 0, "行走者脚穿植物纤维编结的平底鞋，前端有覆盖脚趾的编织片", "鞋底和前片参照福特罗克型鞋实物。系带路线、搭配衣物及行走场景为示意。"),
  "french-gown": scene("footwear-and-status", 1, "约1770年法国上层女性身穿带背褶和裙撑的丝质礼服", "参照馆藏礼服的宽裙、肩背褶与中国出口丝绸。花纹、裙撑幅度与具体搭配为示意。"),
  "qing-woman-state-robe": scene("footwear-and-status", 2, "清代宫廷女性身穿杏黄调朝袍及深色外层礼服", "依据馆藏女朝袍的配色与领袖结构。外层搭配、衣纹和首饰并无佩戴者记录。"),
  "dutch-balance": scene("footwear-and-status", 3, "17世纪荷兰富裕家庭女性身穿毛皮镶边的深蓝外套", "依维米尔画中可见的深蓝外套、浅色毛皮镶边与头巾复原。姿势和室内陈设为示意。"),
  "keriya-hide-boots": scene("making-and-daily", 0, "塔里木盆地青铜时代女性穿多层毛织披裹、毡帽和短皮靴", "参考克里雅北方墓地的毡帽、披裹与皮靴。条纹颜色、头发与搭配方式为推测。"),
  "laoguanshan-pattern-loom": scene("making-and-daily", 1, "西汉作坊场景中穿束腰短衣的织工操作木制织机", "依据成都老官山出土的织机模型及织工俑。织机细部、工作姿势和衣色为推测。"),
  "red-skirt": scene("making-and-daily", 3, "两名1980年代都市女性分别穿红色半裙和喇叭长裤走过街巷", "结合电影海报与博物馆展出的衣样。人物、街道及两套款式的搭配为示意。"),
  "riveted-work-trousers": scene("across-work", 1, "19世纪加州劳动者身穿蓝色高腰工装长裤", "以早期铆钉加固工装裤的实物和专利为依据。上衣、吊带、裤脚和工作场景为示意。"),
  "china-sportswear-daily": scene("across-work", 2, "两名现代城市居民身穿运动外套、运动裤和运动鞋步行", "参考专业运动装进入日常休闲后的穿着类型，图中颜色、鞋款和人物是一般情境示意。"),
  "rain-cape": scene("across-work", 3, "雨中户外劳动者披长蓑衣、戴编织斗笠，手提篮筐", "参考清代雨天穿戴图像与蓑衣实物。披穿形式、鞋和具体环境为示意。"),
  "weijin-hexi-mulberry": {
    file: "reconstruction-weijin-hexi-mulberry", width: 1536, height: 1024, type: "AI 全身复原",
    alt: "魏晋河西的采桑女梳高髻、穿交领窄袖束腰短衣和收口裤，手提篮并持短钩",
    note: "高髻、窄袖、束腰和裤腿轮廓参考嘉峪关新城五号墓采桑图。图中的粗织质感、颜色、布鞋和田地环境为推测。",
  },
  "qilakitsoq-layered-skins": {
    file: "reconstruction-qilakitsoq-layered-skins", width: 1024, height: 1536, type: "AI 全身复原",
    alt: "约1475年格陵兰因纽特女性穿兜帽皮衣、层叠皮裤和海豹皮软靴站在海岸",
    note: "依据齐拉基措克出土的兜帽外衣、皮裤和软靴呈现叠穿。内层在图中仅露出衣缘，配色、靴筒高度、面貌与环境为复原选择。",
  },
  "jeans-tee-youth": {
    file: "wardrobe-us-1970s", width: 1536, height: 1024, type: "AI 全身对照",
    alt: "1970年代初美国学生、邮递员、空乘和穿衬衫裙的消费者并排站立",
    note: "学生的牛仔裤与白T恤搭配依据馆藏及捐赠者回忆。其他三位来自近年的制服档案和成衣馆藏，鞋履与人物外貌按各自证据范围补足。",
  },
};

const reconstructedChapters = {
  origins: "before-habitual-clothing",
  sewing: "siberia-eyed-needles",
  early: "hemudu-spinning",
  "bronze-courts": "yanghai-wool-trousers",
  "early-empires": "weijin-hexi-mulberry",
  exchange: "tang-groom",
  city: "song-market",
  "court-trade": "ming-civil-badge",
  "court-global": "qing-robe",
  working: "canton-boatwomen",
  modern: "qipao",
  mass: "huang-baomei-spinning",
  today: "li-textile-heritage",
};

const openingScenes = [
  { entry: "before-habitual-clothing", title: "衣着的起点", text: "看不见远古衣物时，关于早期不穿衣或偶尔披裹的情况，不能确定一个全球共同年代。" },
  { entry: "morocco-hide-tools", title: "皮毛与披裹", text: "骨器和骨上剥皮痕迹支持加工皮毛。围、披或系在身体上的具体办法仍只能推测。" },
  { entry: "siberia-eyed-needles", title: "穿孔与缝合", text: "骨针可以带线通过材料，缝出接缝和合身的部位。早期也有人用其他工具打孔接合。" },
  { entry: "fort-rock-sandals", title: "编结与鞋履", text: "俄勒冈留存的编结凉鞋，有可直接观察的织底和前片。衣鞋保护身体的做法各有材料路径。" },
  { entry: "catalhoyuk-oak-bast", title: "植物纤维织物", text: "保存的织物能看到纤维的交错。各地也继续使用兽皮、树皮和其他覆盖材料。" },
  { entry: "hemudu-spinning", title: "纺线与聚落生产", text: "河姆渡纺轮提示纤维生产已有工具。之后可以从成衣实物进一步观察裁剪与穿法。" },
];

const personReconstruction = {
  ordinary: "canton-boatwomen", affluent: "canton-merchants", official: "ming-civil-badge", royal: "qing-robe",
};
