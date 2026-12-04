const songPeddlerChildrenSource = ["克利夫兰艺术博物馆 · 李嵩《婴戏货郎图》", "https://www.clevelandart.org/art/1963.582"];
const songGardenChildrenSource = ["台北故宫博物院 · 传苏汉臣《秋庭戏婴图》及馆方衣饰释读", "https://digitalarchive.npm.gov.tw/Collection/Detail/34?dep=P"];
const songPrinceDressSource = ["《宋史》卷151《舆服三》 · 皇太子冠服", "https://zh.wikisource.org/wiki/宋史/卷151"];
const songPrinceInvestitureSource = ["《宋史》卷039《宁宗本纪》 · 嘉定二年册礼", "https://zh.wikisource.org/zh/宋史/卷039#嘉定二年"];
const songPrinceYouthSource = ["南宋李心传《建炎以来朝野杂记》 · 宁宗皇太子", "https://upload.wikimedia.org/wikipedia/commons/4/42/NCL-9900009179_%E5%BB%BA%E7%82%8E%E4%BB%A5%E4%BE%86%E6%9C%9D%E9%87%8E%E9%9B%9C%E8%A8%98_%E5%9B%9B%E5%8D%81%E5%8D%B7%2C%E6%A0%A1%E5%8B%98%E8%A8%98%E4%BA%94%E5%8D%B7_v.2.pdf#page=152"];

const songChildrenWardrobe = {
  id: "song-children",
  shortLabel: "宋代",
  label: "宋代儿童 · 乡间、庭院与宫廷",
  period: "12世纪院画至1212年",
  place: "南宋乡间题材、庭园与临安宫廷",
  basis: "两种儿童生活画面 · 一份冠服制度",
  note: "两幅画与册礼文献相隔数十年。从左到右对读乡间活动、富足庭院的姊弟游戏和少年皇太子受册。庭园姊弟的生活场景可见其所享用的衣饰与器物，二人的家世无定论。皇太子一身按礼制描绘，适合和儿童便服比较穿用场合。",
  figures: [
    {
      role: "ordinary", roleLabel: "乡间儿童", title: "遇见货郎的孩子",
      datePlace: "1212年 · 南宋乡间题材",
      occasion: "在户外走动和玩耍",
      entry: "song-peddler-children",
      material: "短衣用无明显花纹的浅褐色粗布表现。画上能辨认衣形和系束，确切布种和色泽无实物可查。",
      wearing: "交叠的短衣束在腰间，下搭松裤、收拢脚口。短衣摆和宽松下装让孩子跑跳、蹲起时更容易活动。",
      headFeet: "简束头发。图中的深色低口布鞋补足全身展示，画中多个孩子的足部细节各异。",
      evidence: "李嵩署年册页描绘货郎靠近几个孩子的情节。复原综合孩童轮廓，补了布的粗细、衣色、系束细节和鞋。家世、年龄与日常衣橱未详。",
      sources: [songPeddlerChildrenSource],
    },
    {
      role: "affluent", roleLabel: "富足庭院的女童形象", title: "在秋庭游戏的姐姐",
      datePlace: "12世纪院体画 · 秋日庭院",
      occasion: "与弟弟在庭院拨玩枣磨",
      entry: "song-autumn-garden-children",
      material: "浅花纹白衫配白色暗花裤，领口、袖口带红褐缘。纤维与花纹工艺据绘画无法检定，复原取细织物质感。",
      wearing: "交领长袖衫搭宽松长裤。衫裤有活动余量，边饰和花样也显示家庭游戏时可以穿得整齐精致。",
      headFeet: "双鬟搭青、红发带及玉钗和珠饰，参照馆方释读。米色低口布履的鞋帮和用料为推测。",
      evidence: "传苏汉臣《秋庭戏婴图》描绘一对姊弟专心游戏。庭园、玩具、衣饰提示物质条件较好。站姿、足部和衣料纹样细部为复原，具体家族未详。",
      sources: [songGardenChildrenSource],
    },
    {
      role: "affluent", roleLabel: "富足庭院的幼童形象", title: "穿对襟罩衫的弟弟",
      datePlace: "12世纪院体画 · 秋日庭院",
      occasion: "与姐姐在庭院拨玩枣磨",
      entry: "song-autumn-garden-children",
      material: "红地金色纹样罩衫配白色印花裤。金色仅据画面呈色，原衣是否用真实金线或怎样施纹未明。",
      wearing: "罩衫两襟在身前相对，下搭白花宽裤。与姐姐的交领衫并看，同一院落里的衣襟、配色和花纹也会变化。",
      headFeet: "前额留一撮头发，取馆方所称的儿童发式。暗红布鞋的鞋面、鞋底与颜色为复原补配。",
      evidence: "历史绘画可辨发式、罩衫配色和花裤；衣料、鞋履与孩子的年龄、真实身份无法从画上确认。",
      sources: [songGardenChildrenSource],
    },
    {
      role: "royal", roleLabel: "皇室少年 · 册立礼", title: "受册的少年皇太子",
      datePlace: "1209年 · 临安宫廷",
      occasion: "嘉定二年皇太子册礼",
      entry: "song-crown-prince-investiture",
      material: "按礼制取红花金条纱衣、红纱裳及蔽膝，内加白花罗中单。织纹、压褶和衣料光泽为复原示意。",
      wearing: "朱明衣配革带、佩绶，形成分层衣摆；此服用于受册等正式礼仪。少年在礼仪中随身份穿戴规定服章。",
      headFeet: "按远游冠制度表现青罗冠面、冠梁和红丝系带，足下为罗袜和黑舄。文献规定十八梁，图中冠梁、配件和鞋底形状均作示意。",
      evidence: "《宋史》记录1209年册礼及冠服通制。李心传记赵询此前移居东宫时仍是十余岁的少年。全身是据礼制推复，容貌、个别礼服实物与现场细节未见证据。",
      sources: [songPrinceDressSource, songPrinceInvestitureSource, songPrinceYouthSource],
    },
  ],
};

const songChildrenEntries = [
  {
    id: "song-autumn-garden-children", year: 1160, date: "12世纪 · 苏汉臣活跃时期", region: "china", place: "中国 · 宋代秋日庭院题材",
    groups: ["childhood", "daily"], status: ["affluent"], wearer: "绘画中的庭院姊弟",
    evidence: "传苏汉臣《秋庭戏婴图》与博物院释读", title: "庭院姊弟的交领衫、对襟衫与花裤",
    summary: "衣襟、花裤和发饰让同一幅画里的两名儿童容易分辨。院中陈设、玩具和精致衣着共同呈现了相对富足的生活环境。",
    detail: "姐姐穿有红褐色缘的浅花白衫和暗花白裤，头梳双鬟。弟弟穿红地金纹对襟罩衫和浅色花裤，额前留一撮头发。厚薄、纤维、施纹工艺需要实物佐证。",
    observe: "沿姐姐交叠的领缘看向袖口，再找弟弟左右相对的前襟。两人的花裤和头发扎法也各有细节。",
    social: "画家让姊弟穿着纹样丰富、适合活动的衣服在庭院玩耍。照料儿童发式、置办衣饰和准备玩具都需要家庭投入。",
    context: "馆藏将画归于十二世纪院画家苏汉臣。家庭条件是结合画面环境作的判断，居处、姓名、绝对年龄和身份无独立记录。",
    sources: [songGardenChildrenSource],
  },
  {
    id: "song-crown-prince-investiture", year: 1209, date: "1209年 · 嘉定二年", region: "china", place: "中国 · 南宋临安宫廷",
    groups: ["childhood", "court", "ceremony"], status: ["royal"], wearer: "南宋宁宗朝受册的少年皇太子赵询",
    evidence: "纪年史料与冠服制度", title: "少年皇太子受册怎样穿戴",
    summary: "《宋史》记下赵询的册礼，又列有皇太子受册等场合所用的朱明衣、远游冠、罗袜和黑舄。",
    detail: "冠服规定包括红花金条纱衣、红裳、蔽膝与白罗中单，腰间有革带和佩绶。远游冠的梁、冠面、系带与花饰列有专门记述。赵询在册礼前已出居东宫，史料记当时仍十余岁。",
    observe: "看红衣、红裳与白色中层怎样叠加，再对读远游冠与黑舄的条文。帽、衣、腰佩和鞋组合在一起才形成正式礼装。",
    social: "受册通过当众授予名位，把皇室少年纳入继承的礼仪秩序。衣色和冠式也使他的礼仪角色能够被识别。",
    context: "受册年份与冠服通制分别有文字记载。用于全身图的冠形细节、衣料呈色、身体尺寸及站姿属于推复，日常穿戴需另找证据。",
    sources: [songPrinceDressSource, songPrinceInvestitureSource, songPrinceYouthSource],
  },
];
