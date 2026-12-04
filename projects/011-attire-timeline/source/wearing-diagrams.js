const wearingDiagrams = {
  "otzi-clothes": {
    title: "奥茨的分层鞋怎么穿",
    subtitle: "鞋面和内网都缝到底部。干草塞在网层里，用来留住暖空气。",
    parts: [
      ["鹿皮鞋面", "覆盖外侧，用植物纤维绳束紧鞋口。", "leather"],
      ["椴树韧皮网", "网层固定填料，和鞋面一起连到皮底。", "mesh"],
      ["干草填料", "填在网内做保温层。湿透后可能需要更换。", "grass"],
      ["皮底", "皮面承受地面摩擦，内面的毛朝脚。", "sole"],
    ],
    note: "结构示意。山羊皮护腿从上面接到鞋上，裤脚下端的环可系在鞋上。复原实验显示，这种鞋能保暖，挡水能力有限。",
    sources: [["南蒂罗尔考古博物馆 · 奥茨的穿戴", "https://www.iceman.it/en/oetzi/clothing"]],
  },
  "yanghai-wool-trousers": {
    title: "洋海羊毛裤怎样留出宽裆",
    subtitle: "把腿片和裆片摊开看。三片各自织成，合在一起才形成整条裤子。",
    visual: "yanghai",
    parts: [
      ["两片腿布", "两块近长方形毛织物各包一条腿，从腰沿一直延伸到脚踝。"],
      ["阶梯形裆片", "把边缘呈阶梯状的十字形织片缝在两腿之间，连接两侧腿布。"],
      ["跨坐的余量", "加宽两腿之间的区域，使髋部外展时裤布更有活动余量。"],
    ],
    note: "据洋海 M21 墓羊毛裤研究绘成。图按功能简化，裆片跨过胯下，合缝图只展示前侧示意。骑乘用途是由裤型与随葬马具合读提出的解释。",
    sources: [
      ["Beck 等 · 洋海裤片与骑乘假说", "https://doi.org/10.1016/j.quaint.2014.04.056"],
      ["Wagner 等 · 洋海 M21 裤片图与缝合顺序（图5、6）", "https://www.dainst.blog/bridging-eurasia/wp-content/uploads/sites/2/2020/06/ACEA7_Wagner_Hallgren_Elkina_%D0%A2arasov.pdf#page=24"],
    ],
  },
  "mawangdui-gauze": {
    title: "马王堆襌衣的交领、直裾与曲裾",
    subtitle: "两件襌衣的领襟交叠方向相同。顺着红线看，差别出现在腰以下的外襟。",
    visual: "mawangdui",
    parts: [
      ["交领右衽", "穿着者的左襟盖过右襟，往自己的右侧掩合。从正面看，红线斜向画面左侧。"],
      ["直裾", "外襟在腰以下较直地垂落。马王堆直裾素纱襌衣约重49克。"],
      ["曲裾", "加长的外襟下缘顺身体继续绕向侧后。曲裾素纱襌衣约重48克。"],
    ],
    note: "轮廓便于比较前襟走向。衣料松量、固定点和曲襟具体绕法可随衣物而异。马王堆实物提供了衣料与裁剪证据，生前叠穿顺序仍有不同解释。",
    sources: [
      ["湖南博物院藏品经湖南省政府网站展示 · 马王堆曲裾及直裾襌衣", "https://enghunan.gov.cn/hneng/News/Localnews/202406/t20240619_33328833.html"],
      ["Liu 等 · 直裾素纱襌衣的形制与数字复原", "https://doi.org/10.3390/su14148713"],
    ],
  },
  "song-zhao-ensemble": {
    title: "赵伯澐入殓时的八层衣裤",
    subtitle: "按揭展方向从外向内读。色块表示层数和位置，衣色和尺寸仅作示意。",
    layers: 8,
    parts: [
      ["上身 · 八件衣", "最外层是圆领素罗大袖公服。里面已记录圆领罗夹衫、交领絁夹衫、对襟绫袄、交领绢面单衣等。"],
      ["下身 · 八条裤", "其中有夹裤、锦裤与单裤。不同织物和厚度为身体提供多层覆盖。"],
      ["足部 · 一双编织鞋、一双绢袜", "原位揭展记录中，足部着绢袜与编织鞋。墓中另出靴等衣饰。"],
    ],
    note: "这是浙江黄岩赵伯澐墓记录的宗室入殓穿戴。由它可理解公服、内层衣物和足衣的搭配。日常如何选择相同衣类，仍需结合其他证据。",
    sources: [
      ["中国丝绸博物馆 · 黄岩南宋赵伯澐墓出土服饰展", "https://www.chinasilkmuseum.com/cs/info_164.aspx?itemid=4819"],
      ["中国丝绸博物馆 · 衣裤与鞋袜的保护修复记录", "https://www.chinasilkmuseum.com/jsfw/info_212.aspx?itemid=28026"],
    ],
  },
  "french-gown": {
    title: "法式礼服怎样收上身、撑裙侧",
    subtitle: "把同一套支撑结构从正面和侧面看。两侧裙撑打开裙宽，胸衣在里面给上身定形。",
    visual: "panniers",
    parts: [
      ["有骨条的胸衣", "胸衣穿在礼袍里，把上身整理出较挺直的轮廓。18世纪存世胸衣可见缝在布层间的鲸须骨条。"],
      ["向左右延伸的裙撑", "正面看，罩在裙撑上的外裙向两侧扩展，横向空间尤其醒目。"],
      ["从侧面看裙宽", "一些正式裙撑前后较浅，侧面收窄。袍背另有从肩部下垂的褶，仍会增加后背的布量。"],
    ],
    note: "依据约1770年法式礼服与同时期胸衣、裙撑绘制。宽度和支撑线为结构示意。具体裙撑大小因年代与礼仪场合而异。",
    sources: [
      ["大都会艺术博物馆 · 法式礼服 1999.41a, b", "https://www.metmuseum.org/art/collection/search/82495"],
      ["大都会艺术博物馆 · 法国胸衣 C.I.50.8.2", "https://www.metmuseum.org/art/collection/search/82434"],
      ["大都会艺术博物馆 · 宫廷礼服的正侧轮廓与裙撑", "https://www.metmuseum.org/art/collection/search/82426"],
    ],
  },
  "tangail-saree-heritage": {
    title: "纱丽怎样由整幅布形成衣裙",
    subtitle: "从平铺的织边看起。整布依次围过腰间、折褶、上肩，纹样也跟着移动。",
    visual: "sari",
    parts: [
      ["认出布边和布端", "顺长边辨出织边，再找装饰较集中的布端 pallu。两处通常都参与穿好后的视觉安排。"],
      ["围腰并收住前褶", "先把起端固定在腰间，绕身后把布折成一束纵褶，再掖进前腰。"],
      ["把饰纹布端披上肩", "让余布斜过前身，将 pallu 搭过穿者左肩。布端和长边纹样便出现在上身。"],
    ],
    note: "图用常见的尼维式围披说明布料走向。坦盖尔纺织传统的记录关注织造与用布，当地穿着也可按场合和个人习惯变化。",
    sources: [
      ["孟加拉国国家博物馆 · 坦盖尔纱丽织造申报录像", "https://ich.unesco.org/en/video/81543"],
      ["联合国教科文组织 · 坦盖尔纱丽织造传统", "https://ich.unesco.org/en/Decisions/20.COM/7.b.5"],
      ["The Sari Series · 西孟加拉的尼维式围披示范", "https://thesariseries.com/how-to-drape-films/no-83-nivi-drape/"],
    ],
  },
};

const chapterDiagramIds = {
  early: ["otzi-clothes"],
  "bronze-courts": ["yanghai-wool-trousers"],
  "early-empires": ["mawangdui-gauze"],
  city: ["song-zhao-ensemble"],
  "court-global": ["french-gown"],
  today: ["tangail-saree-heritage"],
};

const cottonTrail = [
  ["coromandel-petticoat", "印度外销印花棉布"],
  ["arkwright-water-frame", "克罗姆福德水力纺纱机"],
  ["britain-printed-muslin", "英国棉纱连衣裙"],
  ["manchester-export-swatches", "曼彻斯特跨洋订货样册"],
  ["singer-lockstitch-machine", "工场与家庭的缝纫机"],
  ["riveted-work-trousers", "美国铆钉工装裤"],
  ["lancashire-powerloom", "兰开夏动力织机"],
  ["gandhi-khadi", "印度卡迪布与手纺运动"],
];
