const qingAdolescentSource = ["威康收藏馆 · 约翰·汤姆逊《广州船户女孩》，底片684", "https://wellcomecollection.org/works/f3v7daqc"];
const qingAffluentChildSource = ["威康收藏馆 · 约翰·汤姆逊《广州女孩》，底片683", "https://wellcomecollection.org/works/vuytx8as"];
const qingOfficialChildSource = ["威康收藏馆 · 约翰·汤姆逊《官员与男孩》，底片648", "https://wellcomecollection.org/works/un85qfsm"];
const qingTigerRobeSource = ["故宫博物院 · 同治幼年夏便服原件", "https://www.dpm.org.cn/collection/embroider/231380.html"];
const qingTigerClothesSource = ["故宫博物院 · 虎头帽、虎纹套裤与虎头鞋图版", "https://www.dpm.org.cn/Uploads/File/2022/01/10/u61dbe028aecce.pdf#page=21"];
const qingBoatBabySource = ["威康收藏馆 · 约翰·汤姆逊《广州船妇与婴孩》，底片685", "https://wellcomecollection.org/works/b54u34x8"];

const qingChildrenWardrobe = {
  id: "qing-childhood-1860s",
  label: "晚清 · 广州船上、家庭照与清宫中的孩子",
  shortLabel: "19世纪中叶晚清",
  period: "19世纪60年代前后",
  place: "广州、北京",
  basis: "广州同年摄影与同代清宫童装实物",
  note: "左三位依据约翰·汤姆逊拍摄于1869年的广州照片，右侧以清宫存世童装表现幼年同治。船上生活、家庭留影与宫廷夏居各有穿衣需要。四位孩子的年龄也不同，衣长、鞋和装饰要结合年龄与场合一起看。",
  figures: [
    {
      role: "ordinary", roleLabel: "船户家庭", title: "广州船户的少女", entry: "qing-boat-family-child",
      datePlace: "1869年 · 广东广州", occasion: "船户生活中的留影",
      material: "照片上衣面呈深色。复原用靛灰粗布表现朴素衣面，纤维、织法与染色未定。",
      wearing: "参考宽袖深色上衣的轮廓，配宽松长裤。分开的上衣和裤便于抬手、跨步，在水上起居时也方便整理衣摆。",
      headFeet: "图中将头发简单束拢，配低帮布鞋。原照中的锥顶大帽戴在身旁较年长的女子头上。",
      evidence: "底片684题为广州船户女孩。馆方辨认出年长女子身旁的少女。图中独立站姿、上衣侧襟、裤脚与鞋履补足了原照看不清的全身细节。",
      sources: [qingAdolescentSource, ["纽约现代艺术博物馆 · 《船户女孩》1873年印本", "https://www.moma.org/collection/works/92520"]],
    },
    {
      role: "affluent", roleLabel: "家境较富裕（据照片推定）", title: "盛装留影的广州女孩", entry: "qing-guangzhou-girl-portrait",
      datePlace: "1869年 · 广东广州", occasion: "坐于雕花椅中留影",
      material: "原照可看衣面层次与装饰。复原用暗梅色、带柔和光泽的织料，颜色和丝质外观是推测。",
      wearing: "把照片中的宽袖上衣改作站姿观看，下配浅色宽裤。家庭留影会特意整理衣袖和发饰，表现父母愿意为孩子投入的装束。",
      headFeet: "以原照可见的发饰为据，浅色小花与装饰排列作示意。低帮布鞋的鞋面和鞋底为复原补足。",
      evidence: "馆方根据女孩的头饰与衣着推测家境较好。其姓名、家业和具体财富未定。照片是坐像，全身图中的裤长、配色与鞋也需推测。",
      sources: [qingAffluentChildSource],
    },
    {
      role: "official", roleLabel: "官员家庭", title: "与长辈同框的广州男孩", entry: "qing-mandarin-family-boy",
      datePlace: "1869年 · 广东广州", occasion: "扶椅与长辈一起留影",
      material: "影像中的长衣色调较深。图以深蓝灰外衣和较浅袖缘表现层次，原料与准确颜色未定。",
      wearing: "长衣下摆近踝，下配裤装。合影中的便装衬托正式留影的场合，孩子身上未加用来标官阶的补子。",
      headFeet: "额前发式与脑后发辫参考同代男孩穿戴，发辫长度、鞋底和鞋料以复原示意。",
      evidence: "底片题注指明官员与儿子，馆方描述男孩扶椅站立。可凭照片讨论肖像安排和长衣轮廓。男孩的姓名、官员品级、家庭经济情况和衣料未获确认。",
      sources: [qingOfficialChildSource],
    },
    {
      role: "royal", roleLabel: "皇室儿童 · 幼年同治", title: "穿虎纹夏便服的小皇帝", entry: "qing-tongzhi-tiger-robe",
      datePlace: "同治幼年 · 北京清宫", occasion: "夏季日常便服",
      material: "杏黄色菊蝶纹实地纱织面上绘虎皮纹。纱孔帮助透气，条纹是画在织物上的。",
      wearing: "圆领直身小袍，大襟向右合拢，袖端平直，两侧开裾。宫中同类套裤以带系腰。缝制尺度和较轻的料子照顾孩子的身形和暑热。",
      headFeet: "取同朝杏黄虎头式棉帽、黄缎黑滚边虎头小鞋作合配。画面把寓意护幼的虎头工艺放到孩子头脚两端。",
      evidence: "小袍确为同治幼年所穿夏便服。帽、鞋和裤参照故宫同朝童装分别复原，一次穿用是否合配及确切年龄未定，人物外貌为示意。",
      sources: [qingTigerRobeSource, qingTigerClothesSource],
    },
  ],
};

const qingChildrenEntries = [
  {
    id: "qing-tongzhi-tiger-robe", year: 1862, date: "19世纪60年代初前后 · 同治幼年", region: "china", place: "中国 · 北京清宫",
    groups: ["childhood", "youth", "daily"], status: ["royal"], wearer: "幼年同治皇帝",
    evidence: "清宫旧藏童袍、童帽、童鞋及套裤", title: "幼年同治穿过绘虎皮纹的小单袍",
    summary: "杏黄色夏衣上的虎皮纹画在精细的实地纱上。轻省的圆领小袍与虎头童帽、童鞋，一起提供儿童穿衣的形制线索。",
    detail: "故宫博物院藏同治幼年便袍长57厘米。大襟右衽、平袖、两侧开裾。织物上的菊蝶暗纹由纱织组织形成，绘虎条纹是另一道加工。",
    observe: "先看袍身和袖端，再比较衣面较平的描绘和帽鞋上凸出的虎耳、虎脸刺绣。",
    social: "宫廷制衣者用透气纱料、较小的裁剪和护幼虎纹满足儿童的日常需要。虎纹在民间也有流传，精细纱织和绣鞋反映宫中能调动的工艺资源。",
    context: "夏便服有本人穿用依据。帽鞋套裤为同治朝清宫同类物，成套穿戴和确切穿用年份未获确认。条目用同治初年的代表年份排列。",
    sources: [qingTigerRobeSource, qingTigerClothesSource],
  },
  {
    id: "qing-boat-family-child", year: 1869, date: "1869年 · 底片日期", region: "china", place: "中国 · 广东广州",
    groups: ["childhood", "youth", "daily", "labor"], status: ["ordinary"], wearer: "广州船户中的少女与婴孩",
    evidence: "同一摄影师的两张原底片与初版图注", title: "船户孩子的宽衣与照护用布兜",
    summary: "约翰·汤姆逊镜头中的少女穿深色宽衣。另一张照片中，船妇背着婴孩，布兜把孩子和照护者连在一起。",
    detail: "底片684拍到锥帽女子身旁的少女，可观察少女衣身和袖子的宽度。底片685记录一位年长船妇把婴孩背在身后。摄影师在当年图册中把照护和船上劳动联系起来。",
    observe: "比较两图中起作用的布。较宽松的衣身服务于较大孩子的活动，布兜让婴孩靠在照护者身上。",
    social: "对住在船上的家庭，营业、出行、起居和照看孩子可以发生在同一空间。服装和背负用布也需要适应照护与家庭劳动的重叠。",
    context: "由照片看得见外衣轮廓与背负方式，无法认出深色衣料的纤维和颜色。全身图采用年龄较大的孩子，补足了裤鞋及独立站姿。",
    sources: [qingAdolescentSource, qingBoatBabySource, ["英国图书馆 · 《广州船妇与孩子》及摄影师原图注", "https://searcharchives.bl.uk/catalog/040-003228229"]],
  },
  {
    id: "qing-guangzhou-girl-portrait", year: 1869, date: "1869年 · 底片日期", region: "china", place: "中国 · 广东广州",
    groups: ["childhood", "youth", "daily"], status: ["affluent"], wearer: "广州女孩，家境较富裕为馆方推断",
    evidence: "约翰·汤姆逊的湿版玻璃负片", title: "一位广州女孩的衣服和头饰",
    summary: "孩童坐在雕花木椅上，照片显出整理过的头饰、宽袖与服装层次。馆方据衣饰推测孩子的家庭较富裕。",
    detail: "照片日期为1869年。镜头正对女孩，宽面的椅座与人物坐姿会改变布料落褶。细节较丰富的头饰适合与同年船户照比较。",
    observe: "从发饰、袖缘看家庭如何为留影整理衣着。坐像中的裤脚与衣摆关系要结合椅子位置判断。",
    social: "儿童着装常由家庭准备。布料、配饰和特意安排的肖像共同说明家庭怎样呈现孩子的体面，无法单凭这些辨认家业与财产。",
    context: "身份取馆方推定。原照为黑白，站姿、衣色、鞋履和准确纤维都是复原补足的细节。",
    sources: [qingAffluentChildSource],
  },
  {
    id: "qing-mandarin-family-boy", year: 1869, date: "1869年 · 底片日期", region: "china", place: "中国 · 广东广州",
    groups: ["childhood", "youth", "daily"], status: ["official"], wearer: "原底片题注所称官员之子",
    evidence: "约翰·汤姆逊的原底片与题注", title: "官员和孩子怎样穿便装留影",
    summary: "深色长衣的男孩扶着长辈的座椅。照片可见官员家庭中的儿童形象，题注提供家属身份线索。",
    detail: "原底片把两人称作官员和儿子。构图中长辈居中坐着，孩子站在一侧，桌几放在另一侧。摄影、衣着与位置一同表现家庭关系。",
    observe: "看男孩长衣的比例和脚下低帮鞋，再核对题注与画面中是否可辨的身份标记。",
    social: "家庭肖像中的站位可以传达长幼。孩子用带有成人样式的便装留影，家属的身份来自照片题注。",
    context: "原照未提供孩子本人官阶、具体姓名或衣料成分。复原的颜色、鞋料与独立姿势属于示意。",
    sources: [qingOfficialChildSource],
  },
];
