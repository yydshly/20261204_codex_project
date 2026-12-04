const qingWardrobe = {
  id: "qing-1869",
  label: "晚清 · 广州与清宫",
  period: "约1869年及其前后",
  place: "广州、北京",
  basis: "同年广州档案 · 同代宫廷服制",
  note: "前三位都据约翰·汤姆逊1869年广州照片。第四位据清宫朝服制度与同代朝袍复原，地点与场合不同。便服官员的衣着说明，官职在私人场合未必通过补子或顶戴显示。",
  figures: [
    {
      role: "ordinary", title: "广州船户女性", entry: "canton-boatwomen",
      datePlace: "1869年 · 广州",
      occasion: "船上居住与劳动，原图为摄影留影",
      material: "深色素面织物，照片可见粗细和磨耗差别。染色与确切纤维未能从照片辨认。",
      wearing: "宽松长衣搭便于活动的长裤，袖口留有活动余量，适应临水起居与劳作。",
      headFeet: "盘发、银色耳饰参照照片。图中低口平底布鞋为同代式样示意。",
      evidence: "照片保留上身形态、发式和耳饰。裤长、布鞋与原衣颜色为复原补足。",
      sources: [["威康收藏馆 · 广州船户女性", "https://wellcomecollection.org/works/jjyd82ey"]],
    },
    {
      role: "affluent", title: "广州商人", entry: "canton-merchants",
      datePlace: "1869年 · 广州",
      occasion: "商人合影，衣饰表现体面",
      material: "丝质长衣表面有光泽，毛皮集中在袖口。购买力从面料和工艺投入上可见。",
      wearing: "较长的丝衣叠穿，袖缘露出毛皮，适合突出肖像里的体面感。",
      headFeet: "参照合影中的便帽、深色鞋面和浅色鞋底。配色结合黑白图像作示意。",
      evidence: "形象综合自合影中的商人。皮毛用量与款式在同一张照片里也有区别。",
      sources: [["威康收藏馆 · 广州三名商人", "https://wellcomecollection.org/works/zzkeg75d"]],
    },
    {
      role: "official", title: "穿便服的广州官员", entry: "canton-official-mufti",
      datePlace: "1869年 · 广州",
      occasion: "身着便服留影",
      material: "素面长衣为主。影像不足以确定它的纤维、染料或价格。",
      wearing: "长衣立领、层叠，衣身不使用当朝正式服章。便服和冠服依穿用场合转换。",
      headFeet: "据影像取简朴便帽。鞋履是同代男装搭配示意，可与帝王礼靴对照。",
      evidence: "照片题签支持官员身份与便服场合。站立姿态、鞋履和颜色为复原。",
      sources: [["威康收藏馆 · 广州官员便服像", "https://wellcomecollection.org/works/wx27vw2b"]],
    },
    {
      role: "royal", title: "晚清皇帝朝服", entry: "guangxu-ritual-wardrobe",
      datePlace: "19世纪下半叶 · 北京清宫（同代实物与服制参照）",
      occasion: "正式朝仪",
      material: "礼服以丝织物为主，明黄和龙纹常用于君主的特定盛典。",
      wearing: "短窄袖伸至马蹄袖端，袍身腰下有褶并配朝珠等礼仪附件。",
      headFeet: "朝冠、青黑色方头朝靴是宫廷穿戴组合。冠顶的装饰细部为示意。",
      evidence: "依据清代服制、宫廷靴履研究与十九世纪存世朝袍综合呈现。具体帝王肖像、仪式和季节未指定。",
      sources: [["故宫博物院 · 清代宫廷服饰制度", "https://www.dpm.org.cn/learing_detail/262015.html"], ["大都会艺术博物馆 · 十九世纪下半叶朝袍", "https://www.metmuseum.org/art/collection/search/69062"], ["故宫博物院 · 清代宫廷靴履研究", "https://www.dpm.org.cn/Uploads/File/2018/06/04/u5b14d24e8a1fe.pdf#page=2"]],
    },
  ],
};

const wardrobeComparisons = [
  shangWardrobe, zhouWardrobe, qinWardrobe, hanWardrobe,
  ...andesWardrobes, prehistoricWardrobe, wovenClothWardrobe, sumerWardrobe,
  shanghaiWardrobe, tangWardrobe, overseasWardrobe, qingWardrobe,
  ...chinaWardrobes, ...europeAsiaWardrobes, ...globalWardrobes,
  qingSuzhouWardrobe, shanghai1960Wardrobe, shanghaiReformWardrobe,
  ...childrenWardrobes,
  us1970Wardrobe,
];

const wardrobesByChapter = {
  sewing: ["prehistoric-wear"],
  early: ["early-woven-cloth", "ur-early-dynastic"],
  "bronze-courts": ["thebes-18th", "shang-yinxu", "zhou-chu"],
  "early-empires": ["qin-guanzhong", "han-eastern"],
  exchange: ["egypt-child-tunics", "tang-court-city"],
  city: ["song-children", "song-jiangnan"],
  "court-trade": ["inca-cusco-early-16th", "ming-wanli", "mughal-early-17th"],
  "court-global": ["dutch-children-1650s", "qing-suzhou-1751", "france-1770s"],
  working: ["late-edo", "asante-kumasi-1817", "qing-childhood-1860s", "qing-1869"],
  modern: ["shanghai-1930s"],
  mass: ["shanghai-1960s", "us-1970s"],
  today: ["shanghai-reform-wardrobe"],
};

// Wider crops keep broad skirts, hat wings, and court mantles inside the close-up.
const wardrobeCropBounds = {
  "han-eastern": [[.020, .234], [.250, .473], [.491, .706], [.721, .992]],
  "prehistoric-wear": [[.016, .239], [.238, .494], [.518, .727], [.730, .988]],
  "ur-early-dynastic": [[.02, .259], [.265, .480], [.496, .729], [.758, .985]],
  "egypt-child-tunics": [[.076, .307], [.375, .625], [.684, .951]],
  "song-jiangnan": [[.04, .23], [.258, .452], [.495, .697], [.74, .978]],
  "song-children": [[.020, .218], [.238, .443], [.463, .685], [.703, .975]],
  "ming-wanli": [[.038, .225], [.253, .459], [.486, .716], [.74, .985]],
  "dutch-children-1650s": [[.052, .252], [.269, .474], [.478, .723], [.732, .949]],
  "france-1770s": [[.005, .200], [.190, .495], [.497, .699], [.692, 1]],
  "qing-suzhou-1751": [[.036, .242], [.267, .468], [.486, .727], [.743, .973]],
  "qing-childhood-1860s": [[.010, .276], [.278, .531], [.543, .757], [.779, .992]],
  "late-edo": [[.024, .241], [.245, .449], [.452, .721], [.721, .995]],
  "asante-kumasi-1817": [[.018, .254], [.250, .497], [.501, .747], [.75, .995]],
  "shanghai-reform-wardrobe": [[.043, .259], [.271, .481], [.503, .695], [.730, .976]],
  "shanghai-1960s": [[.05, .27], [.29, .49], [.51, .714], [.737, .952]],
  "us-1970s": [[.060, .225], [.260, .485], [.528, .717], [.766, .952]],
};

function wardrobeImagePath(group) {
  return `assets/wardrobe-${group.id}.webp`;
}

function wardrobeCropStyle(group, position) {
  const count = group.figures.length;
  const [start, end] = wardrobeCropBounds[group.id]?.[position] ?? [position / count, (position + 1) / count];
  const width = end - start;
  return `--wardrobe-aspect:${1.5 * width};--wardrobe-width:${100 / width}%;--wardrobe-left:${-100 * start / width}%`;
}
