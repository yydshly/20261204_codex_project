(() => {
  "use strict";

  const cards = {
    earlyDate:["archive","传说如何断代","相传东晋","两人生平的年代未详"],
    songDate:["archive","传说如何断代","1169年 · 南宋","《乾道四明图经》重修"],
    zhu:["retold","清人转引《宣室志》","上虞 · 祝英台","引文说她改扮求学"],
    liang:["retold","清人转引《宣室志》","会稽 · 梁山伯","引文称他是会稽人"],
    classmates:["retold","清人转引《宣室志》","两人同窗","书院在何处，未详"],
    magistrate:["retold","清人转引《宣室志》","鄞县 · 梁山伯任官","唐代原书是否已有此段，仍有争议"],
    folio:["archive","南宋方志 · 鄞县条","义妇冢","《乾道四明图经》卷二"],
    quote:["archive","《乾道四明图经》原文"],
    west:["archive","明州 · 读方志找方位","县西十里","旧城以西，据方志标方向"],
    record:["archive","明州 · 鄞县条","同窗 · 同冢","这一条没有化蝶"],
    inscription:["folklore","宜兴 · 方志所记石刻","祝英台读书处","《咸淳毗陵志》"],
    comparison:["folklore","两地的南宋方志","明州 · 同冢","宜兴 · 乡传化蝶"],
    yueStage:["performance","舞台演绎 · 上海","越剧《梁祝》","相送、相会、化蝶"],
    farewell:["performance","上海 · 越剧","十八相送","两人在路上告别"],
    balcony:["performance","上海 · 越剧","楼台相会","婚约已定"],
    butterflies:["performance","上海 · 越剧结尾","化蝶同飞","戏曲演绎"],
    sichuanStage:["performance","四川 · 川剧","《柳荫记》","另一种舞台结局"],
    birds:["performance","四川 · 川剧结尾","两人化作一对鸟","戏曲演绎"],
    park:["memory","今日寻迹 · 宁波","梁祝文化园","园区位置"],
    stone:["memory","今日寻迹 · 宜兴","善卷洞题刻","石刻保护区"],
    garden:["memory","下一站 · 绍兴","沈园","陆游留下的诗"],
  };

  const gardenCards = {
    capital:["archive","南宋 · 浙东","临安在西北","沈园在绍兴"],
    southeast:["archive","绍兴旧城 · 位置示意","沈园在城东南","陆游在诗中写到这座园"],
    temple:["archive","陆游诗题 · 位置示意","禹迹寺南","是沈家的小园"],
    couple:["retold","南宋笔记 · 人物示意","陆游  ·  唐氏","后世多称唐琬"],
    parting:["retold","南宋笔记 · 人物示意","两人分开","此后各自再婚"],
    cup:["retold","周密《齐东野语》所记","沈园相遇","唐氏请人送去酒菜"],
    wall:["retold","南宋笔记 · 题壁说法","墙上题词","后世熟知的《钗头凤》"],
    differentYears:["retold","题词纪年两说","1151年 · 陈鹄","1155年 · 周密"],
    replies:["retold","流传的唐氏和词","全篇归属未定","现传全篇的作者仍有争议"],
    return1192:["archive","陆游诗题 · 《剑南诗稿》","1192年 · 重访","回到禹迹寺南的旧园"],
    changedGate:["archive","陆游诗题 · 《剑南诗稿》","园已易主","他再来到旧园"],
    wallAgain:["archive","陆游诗题 · 《剑南诗稿》","小词原在壁上","诗题未写这阕小词的词牌"],
    engraving:["archive","陆游诗题 · 《剑南诗稿》","刻到石上","重读旧词 · 物件示意"],
    poems1199:["archive","陆游原诗 · 《剑南诗稿》","1199年 · 沈园","他写了两首"],
    bridge:["archive","《沈园》其一 · 诗意示意","桥下的春水","斜阳、旧池台"],
    reflection:["archive","《沈园》其一 · 陆游原诗"],
    willow:["archive","《沈园》其二 · 诗意示意","老柳还在","再来凭吊旧迹"],
    visit:["memory","今日寻迹 · 绍兴","到沈园读诗","绍兴越城区"],
    opera:["performance","顾锡东编剧 · 越剧演绎","陆游与唐琬","舞台上，唐氏有了唱段"],
    toChildren:["memory","下一篇 · 仍在绍兴","《示儿》","留给孩子的一首诗"],
  };

  const shiErCards = {
    shanyinHome:["memory","陆游晚年 · 山阴","今绍兴一带","从沈园回到山阴"],
    huaiDivide:["archive","宋金和议后的东段边界","北金 · 南宋","中间这条水线是淮河"],
    centralPlain:["archive","从山阴向北看","开封 · 中原","地图上的位置参照"],
    northwest:["archive","1172年 · 陆游赴任","夔州 → 南郑","向西北走 · 方向示意"],
    staff:["archive","南郑 · 今汉中城区一带","王炎与陆游","一人掌川陕军务，一人入幕"],
    proposal:["archive","陆游向王炎陈说的建议","先陇右，再图长安","灰蓝虚线是主张"],
    reserve:["archive","陆游向王炎陈说的建议","积粮 · 练兵","备好粮再作打算"],
    flood:["archive","1180年 · 江西","抚州大水","示意 · 未标实淹范围"],
    granary:["archive","陆游请拨义仓","打开备荒粮仓","义仓预先存粮备灾"],
    distribute:["archive","江西赈灾 · 发粮示意","各州发粮","交给受灾的人"],
    recall:["archive","《宋史》 · 陆游传","陆游被召回","赵汝愚驳议"],
    poem1210:["archive","晚年山阴 · 陆游","《示儿》","留给孩子的诗"],
    shiErGrief:["archive","陆游《示儿》· 前两句"],
    shiErWish:["archive","陆游《示儿》· 后两句"],
    familyRite:["archive","诗中的嘱托 · 示意","家祭 · 告诉我","若有那一天，祭告时带来消息"],
    sonEdits:["archive","陆子虡跋 · 山阴","陆子虡编次","陆游生前参与校稿"],
    jiangzhouPrint:["archive","江州 · 今江西九江","刻印诗稿","刊刻过程示意"],
    eightyFive:["archive","陆子虡合编 · 江州刊本","85卷","前稿、后稿合编"],
    lastVolume:["archive","《剑南诗稿》· 最后一卷","《示儿》· 卷八十五","从写给家人到传给读者"],
    toHezhou:["memory","下一篇 · 长江上游","四川 · 合州","余玠和山城里的军民"],
  };
  const yuJieCards = {
    afterJin:["archive","1234年 · 金亡以后","蒙古在北","南宋直接面对蒙古"],
    lostChengdu:["archive","1236年 · 蒙古攻蜀","成都失守","州县居民流离"],
    governor:["archive","1243年 · 重庆府","余玠","接手四川军政"],
    openHall:["archive","重庆府 · 余玠","招贤馆","请熟悉地方的人出主意"],
    proclamation:["archive","《宋史》所录 · 招贤令"],
    ranBrothers:["archive","播州 · 今遵义一带","冉琎 · 冉璞","来到重庆见余玠"],
    chalkMap:["archive","《宋史》记 · 画地论守蜀","用白土画山河","冉氏兄弟献策"],
    suggestHill:["archive","重庆府 · 冉氏兄弟献策","把州治搬上山","从合州旧城到钓鱼山"],
    hillEast:["archive","合州 · 两处位置","旧城东面","钓鱼山 · 今合川东城半岛"],
    threeRivers:["archive","合州水势 · 示意","三江汇流","嘉陵江、涪江、渠江"],
    terrain:["archive","钓鱼山地形 · 示意","三面临江","城墙借山势，峭壁接着江水"],
    moveOnHill:["archive","合州 · 迁治示意","州治与驻军上山","百姓也在这里安顿"],
    northernPass:["archive","剑阁一带 · 区域约位","苦竹寨","川北山城"],
    dahuo:["archive","苍溪东部 · 区域约位","大获城","大获山上的据点"],
    qingju:["archive","南充高坪 · 青居山","青居城","顺庆府迁到这里"],
    mountainNetwork:["archive","山城分布 · 选四处看","各城分担防守","有些也是州府办事的地方"],
    field:["archive","《宋史》所记 · 川蜀","屯田","耕种才能接着守"],
    storeGrain:["archive","《宋史》所记 · 川蜀","储粮","让守军与地方有粮可用"],
    market:["archive","史传所记 · 川蜀","轻徭 · 薄征","减服役、少收商税"],
    yamen:["archive","考古发现 · 钓鱼城","范家堰衙署遗存","山城里也有办事的地方"],
    unnamed:["archive","史传与考古 · 钓鱼城","耕种与筑城","许多人的名字没有留下"],
    conflict:["archive","《宋史》所记 · 川蜀","姚世安与余玠","争执传到了朝廷"],
    recall1253:["archive","1253年 · 朝廷召令","临安召回余玠","诏令走向示意"],
    causeUnknown:["archive","1253年 · 余玠","听闻召令后暴卒","确切死因没有定论"],
    yuHui:["archive","1253年 · 四川军务","余晦接任","四川军务另有人接掌"],
    wangJian:["memory","合州 · 守城接续","王坚等继续守城","钓鱼城多次加筑"],
    nextSiege:["memory","下一篇 · 合州","1259年 · 围城","蒙哥来到钓鱼城"],
  };
  const bayanCards = {
    gateway:["archive","1273年 · 今襄阳","襄阳与樊城","两城隔汉水相对"],
    waters:["archive","从襄樊向南 · 走向示意","汉水入长江","合流处在今武汉"],
    wangDa:["archive","宋军将领 · 阳逻","王达战死","仍有守军在江边抵抗"],
    upstream:["archive","青山矶 · 渡口约位","从上游渡江","阿术所部 · 方向示意"],
    eZhou:["archive","鄂州 · 1274年冬","降元","宋代鄂州治在今武昌"],
    battle:["archive","丁家洲 · 铜陵江段","贾似道迎战","江洲具体位置用约位"],
    leftBoats:["archive","1275年 · 《宋史》","宋军溃退","弃舟船与军器"],
    court:["archive","1276年 · 临安宋廷","幼帝与祖母","赵显在位，谢太皇太后主政"],
    talks:["archive","皋亭山一带 · 城北","南宋遣使求和","元军没有停下"],
    testimony:["archive","文天祥《指南录》后序"],
    detained:["archive","临安城北 · 元营","文天祥被留","其他使臣获准回城"],
    surrender:["archive","1276年 · 临安","印玺与降表","先降表，后接管"],
    archive:["archive","《元史》· 董文炳传","收存史馆档案","宋朝官府被撤"],
    soldiers:["archive","临安 · 原有宋军","一部分编入元军","史书记下了处置办法"],
    home:["archive","临安 · 新募士卒","愿归者获准回乡","个人去向多未见记载"],
    stayed:["archive","1276年 · 临安","谢太皇太后暂留","史书记她当时患病"],
    jingkou:["archive","京口 · 今江苏镇江","文天祥脱身","见于他自己的记述"],
    fuzhou:["memory","1276年 · 福州","赵昰即位","下一篇继续向南至崖山"],
  };
  const zhengCards = {
    origins:["archive","《福州市志》· 籍贯","郑思肖 · 字忆翁","号所南，福建连江人"],
    orchid:["archive","大阪市立美术馆藏 · 1306年","郑思肖《墨兰图》","看兰叶和花，画中没有泥土"],
    colophon:["archive","墨兰图卷 · 后人题跋","卷后有人题字","题跋随画卷一起流传"],
    jump:["archive","苏州位置不变 · 时间往后","元代画卷 → 晚明","崇祯十一年冬 · 久旱"],
    well:["archive","晚明《书心史后》","僧人达始疏浚枯井","图为示意 · 井的确址未定"],
    box:["archive","晚明启函记载 · 示意","从井中取出铁函","井口与铁函的样式未详"],
    opened:["archive","晚明启函记载 · 示意","打开，里面有书稿","《心史》署郑思肖名"],
    inscription:["archive","陈宗之所录 · 铁函内题"],
    copy:["archive","晚明苏州 · 陈宗之记","陆嘉颖组织抄录","把稿子抄给更多人读"],
    present:["archive","晚明苏州 · 陈宗之记","张劭呈书","书送到巡抚张国维手中"],
    print:["archive","1640年 · 晚明记载","张国维出资刻印","抄本之后有了刊本"],
    record:["archive","1640年 · 苏州","陈宗之写碑阴记","记下启函和议刻的经过"],
    unknown:["archive","启函记事与入井时间","谁把书放进去的？","晚明的文字无从目击元代"],
    disputed:["archive","全书作者仍有争论","晚明托名 / 一篇或为元文","两种研究判断"],
    kept:["memory","今日馆藏 · 大阪","《墨兰图》现藏地","大阪市立美术馆"],
  };
  const xieCards = {
    militia:["archive","南宋 · 信州","招募地方民兵","谢枋得召集乡里参与防守"],
    zhang:["archive","安仁一战 · 《宋史》","张孝忠迎敌","淮地来的将士"],
    fell:["archive","1276年 · 今江西上饶","信州失守","谢枋得随后避入福建"],
    familyHide:["archive","贵溪山中 · 《宋史》","李氏带孩子藏身","两个孩子是熙之、定之"],
    familyChoice:["archive","贵溪山中 · 《宋史》","李氏自己走了出来","她怕搜捕牵连当地人"],
    familyFarewell:["archive","建康狱中 · 《宋史》","嘱咐孩子照顾祖母","若能活着回家"],
    liDied:["archive","建康 · 今南京","李氏死在狱中","见《宋史》所载李氏本传"],
    twoSons:["archive","碑记所录 · 谢家","熙之、定之后来获释","碑记另有转押扬州的记载"],
    divination:["archive","建阳市中 · 生活示意","摆摊卖卜","有人来问吉凶"],
    riceShoes:["archive","建阳市中 · 《宋史》","只收米和鞋","有人给钱，他谢绝了"],
    teach:["archive","福建建阳 · 讲学示意","乡里请他做老师","到人家里给子弟讲学"],
    refusals:["archive","入元后 · 《宋史》","朝廷征召，他一再辞谢","一度能继续留在地方"],
    letter:["archive","《与参政魏容斋书》","愿意做百姓","谢枋得在信里辞官"],
    forced:["archive","元福建行省 · 魏天祐","谢枋得被带往北方","启程取建阳地区"],
    arrived:["archive","1289年四月 · 今北京","到达元大都","从福建被带到元朝都城"],
    asked:["archive","1289年 · 元大都","问起太后和旧主","谢太后安葬处、赵显的去处"],
    caoE:["archive","悯忠寺 · 《宋史》","寺壁上的曹娥碑","史传所记 · 画面示意"],
    bowl:["archive","悯忠寺 · 《宋史》","药和米汤","留梦炎遣医送来"],
    answer:["archive","《宋史》所记 · 谢枋得答语"],
    lastTemple:["archive","1289年 · 《宋史》本传","谢枋得绝食而死","《行实》另记卒于驿馆"],
    school:["memory","今江西弋阳 · 信江北岸","叠山书院","弟子在家乡留下纪念"],
    todayTemple:["memory","今日寻迹 · 北京","悯忠寺今名法源寺","清雍正时重修并改名"],
  };
  const zhaoCards = {
    recruit:["archive","1286年 · 元廷访求江南人才","程钜夫荐赵孟頫","从吴兴向北赴元大都"],
    officer:["archive","1292年 · 济南路治","代管济南府事","总管一职当时空缺"],
    caseHeld:["archive","济南 · 《元史》本传","同伴被诬告杀人","赵孟頫没有急着定罪"],
    workerBack:["archive","济南 · 《元史》本传","逃走的人回来了","案情因此查明"],
    ancestral:["archive","吴兴与济南 · 周密","祖籍济南，生长在南方","一生未到济南"],
    gift:["archive","1295年 · 《鹊华秋色》","把济南山水画给周密","赠画的具体地点未详"],
    unroll:["archive","赵孟頫《鹊华秋色》","先看画中的两座山"],
    quePainting:["archive","画幅左侧","鹊山 · 山形圆缓"],
    huaPainting:["archive","画幅右侧","华不注山 · 峰尖坡陡"],
    peopleOnPaper:["archive","两山之间","水岸、树木、屋子与船"],
    inscribed:["archive","1295年 · 赵孟頫自题"],
    bearings:["archive","同看题识与实地","鹊山、华不注山"],
    replyUnknown:["archive","现存文献","周密怎样回应？","尚未见他的答语"],
    laterOwner:["archive","清代 · 济南","乾隆取画对照两山","又在卷上题字"],
    keptPainting:["memory","今日馆藏 · 台北故宫博物院","元代画卷今天仍能看见"],
  };
  const douCards = {
    form:["archive","元代 · 关汉卿与杂剧","唱曲、说白、做动作","窦娥主唱 · 楔子与四折"],
    names:["archive","同一带地望 · 两种称呼","戏称楚州、山阳","元代地理志记淮安路"],
    debt:["drama","楔子 · 蔡家","窦天章欠债","他将女儿留在蔡家"],
    family:["drama","楔子 · 端云入蔡家","七岁的端云","后来改名窦娥"],
    twoWomen:["drama","第一折 · 蔡家","年轻守寡","窦娥和蔡婆婆相依"],
    intrusion:["drama","第一折 · 蔡家","被迫留住张家父子","蔡婆婆先被他们救下"],
    soup:["drama","第二折 · 蔡家","给蔡婆婆的汤","张驴儿往汤里下毒"],
    wrongBowl:["drama","第二折 · 蔡家","老张喝了那碗汤","汤由蔡婆婆让给他"],
    accused:["drama","第二折 · 衙门","张驴儿反告窦娥","把下毒的罪名推给她"],
    protect:["drama","第二折 · 衙门","窦娥拦下责打","蔡婆婆要受刑，她怕老人撑不住"],
    confession:["drama","第二折 · 窦娥说白"],
    verdict:["drama","第二折 · 供状","画押后判处死刑","招认是为了护住蔡婆婆"],
    backStreet:["drama","第三折 · 赴法场","央求走后街","怕婆婆看见她戴枷"],
    farewell:["drama","第三折 · 婆媳相见","半碗祭饭","她托婆婆在年节记得她"],
    silk:["drama","第三折 · 第一愿","血飞白练","第一愿"],
    snow:["drama","第三折 · 第二愿","三伏降雪","第二愿"],
    drought:["drama","第三折 · 第三愿","楚州大旱三年","第三愿"],
    fulfilled:["drama","第三折至第四折 · 剧情","戏中的誓愿应验","白练与落雪在第三折，久旱在第四折交代"],
    inspector:["drama","第四折 · 三年后","窦天章到淮南查案","听说楚州三年不雨"],
    reopened:["drama","第四折 · 灯下","旧案卷翻了上来","窦娥的魂弄灯、翻卷"],
    doctor:["drama","第四折 · 重审","赛卢医交代毒药","药是张驴儿拿走的"],
    witness:["drama","第四折 · 重审","蔡婆婆作证","收留张家，只因曾获救"],
    cleared:["drama","第四折 · 改正案卷","窦娥罪名改正","张驴儿获罪，原审官吏受罚"],
    care:["drama","第四折 · 窦娥托付","把蔡婆婆接回家","由窦天章照料老人"],
    versions:["archive","第四折 · 两个传世刊本","复审地有两种写法"],
    adapted:["archive","后世舞台 · 唐涤生改编","粤剧《六月雪》","这个版本让窦娥获救"],
    letterHandoff:["archive","下一篇 · 元代家书","邓文原《家书帖》","信中提到铅山、信州"],
  };
  const vows=["silk","snow","drought","fulfilled"];
  const dengCards={
    recipients:["archive","致庆长夫妇 · 落款","父书付庆长夫妇","庆长是儿子邓衍"],
    departure:["archive","致庆长夫妇 · 信首","四月初五 · 铅山州","信首写「铅山州发」"],
    letterReceived:["archive","致庆长夫妇 · 来信","十六日 · 信州收信","妻子的信署初三"],
    undelivered:["archive","两封信 · 到达的时间不同","妻子的信到了","此前托出去的一封还没到"],
    stay:["archive","信上写的下一段行程","十七日至玉山，留十日"],
    fiveDays:["archive","信上写的下一段行程","经永丰，信上接写「又五日」"],
    afterQianshan:["archive","信上写的下一段行程","从永丰再过铅山"],
    throughDexing:["archive","信上写的下一段行程","再过德兴，方可还司"],
    thinClothes:["archive","致庆长夫妇 · 途中","未有絺纻衣","天渐热，手边没有薄衣"],
    uncertainReturn:["archive","致庆长夫妇 · 估算归期","到下旬才有望回去","哪一天到家未详"],
    toWife:["archive","致妻书 · 另存一页","知道妻子平安","接连收到庆长的来信"],
    meet:["archive","致妻书 · 相聚地","妻子和稳儿可来宣州","宣州也叫宛陵，今安徽宣城"],
    ifPossible:["archive","致妻书 · 商量","若不可来，则止","是否成行，现存信页未载"],
    post:["archive","致妻书 · 捎信的机会","饶州令史乘驿马","令史是经办文书的小吏"],
    carrier:["archive","致庆长夫妇 · 受托人","李公亮调往浙西","邓文原托他给家里报平安"],
    unlocated:["archive","两页家书 · 已知与未知","落笔地点未详","寄送全程和收信时间也未详"],
    rubbing:["memory","北京故宫藏原件 · 此处展清刻本","《家书帖》下半页","归期、托信与署名"],
  };
  const itinerary=["stay","fiveDays","afterQianshan","throughDexing"];
  const anqingCards={
    firstAttack:["archive","1352年 · 初到安庆","到任十天挡住来兵","兵粮仍然不足"],
    settlements:["archive","潜山 · 图标区域示意","八社设屯","各屯的位置未详"],
    guards:["archive","潜山屯田 · 军民分工","寨外是守兵","护住百姓下地的地方"],
    fields:["archive","潜山屯田 · 军民分工","寨内是耕地","军士守在外面"],
    porridge:["archive","1353年 · 安庆饥荒","拿俸禄煮粥","先给饥民一口吃的"],
    relief:["archive","1353年 · 向朝廷请赈","纸钞用来赈灾","另收容失去生计的人"],
    flood:["archive","1355年 · 洪水","一半庄稼被淹","《元史》记安庆屯田"],
    granary:["archive","1355年秋 · 屯田","秋粮收进仓","得以接着守"],
    moat:["archive","安庆 · 城壕示意","从南面引江水","江水进了挖深的城壕"],
    wall:["archive","安庆 · 工事示意","加墙、设栅、起楼","城里城外一道道防守"],
    shield:["archive","《元史》· 守军","士卒举盾护余阙","余阙不肯独受庇护"],
    fourDays:["archive","1357年 · 小孤山","守了四天四夜","胡伯颜随后退向安庆"],
    approach:["archive","1357年 · 长江北岸","陈友谅追到城下","围城继续"],
    eastGate:["archive","1358年正月 · 三门方位示意","赵普胜攻东门"],
    westGate:["archive","1358年正月 · 三门方位示意","陈友谅攻西门"],
    southGate:["archive","1358年正月 · 三门方位示意","祝姓一部攻南门"],
    surrounded:["archive","1358年正月 · 三门方位示意","城外无援"],
    westDefence:["archive","1358年正月 · 三门方位示意","余阙守西门"],
    fallen:["archive","1358年正月 · 三门方位示意","日中城破"],
    death:["archive","《元史》· 余阙传","清水塘","余阙伤重，城破后自尽"],
    family:["archive","城破以后 · 余阙家人","妻子和儿女也死了","《元史》所记"],
    officers:["archive","《元史》· 守军","李宗可等死难","本传留有名录"],
    hanJian:["archive","城破以后 · 卧病的守臣","韩建被带走","《元史》未载此后的下落"],
    townspeople:["archive","城破以后 · 城中居民","城楼上有人死于火中","大多没有留下姓名"],
    unknown:["archive","城破以后 · 城中居民","幸存者后来去了哪里","本传少有记载"],
    burial:["memory","《元史》· 城破后的记载","葬在安庆西门外","进城一方收殓"],
    shrine:["memory","明代 · 安庆","在城中立祠","有司按时奉祭"],
    ruins:["memory","今日寻迹 · 安庆城西","大观亭遗址","明嘉靖年间建亭"],
    next:["memory","下一篇 · 元代兴州","一张田契","王清甫留下的一页纸"],
  };
  const siegeStates=["eastGate","westGate","southGate","surrounded","westDefence","fallen"];
  const deedCards={
    date:["archive","契约纪年 · 元末","至正二十二年腊月十三","年号对应 1362 年 · 月日为农历"],
    reason:["archive","契意 · 王清甫立约","手头需要周转","具体用项未载"],
    plots:["archive","寨后祖业 · 四块地示意","四块祖田","示意四块，形状与大小未详"],
    area:["archive","契上写的面积 · 四块合计","共十晌","不能确定怎样换算为今亩"],
    limits:["archive","河西寨 · 田块确址未详","各块四界未写明","只知道在寨后祖业中"],
    giveLand:["archive","典地 · 当事人和耕种权","耕种、收获","王清甫将地交王福元耕种"],
    payment:["archive","典地 · 粮食作价","九石白米 · 七石粟","王福元把米粟交给王清甫"],
    grainNotNotes:["archive","录文与研究 · 分开看","契上以粮食结账","与纸钞贬值的关联是研究者解释"],
    useUnknown:["archive","契上能知道的事","王清甫收到粮食","粮后来用在哪里未载"],
    noDeadline:["archive","契上条款 · 赎回没有限期","不作年限","配图为约定，不是后续实录"],
    returnLand:["archive","契上条款 · 如果还齐","白米、粟到，地归本主",""],
    keepFarming:["archive","契上条款 · 如果未还齐","王福元继续耕种",""],
    outcomeUnknown:["archive","从立契以后 · 结局无后续文书","实际赎回了吗？","现存田契没有后续记载"],
    witnesses:["archive","契尾 · 身份按录文分列","立契人 · 邻人","见人两位 · 书见人一位"],
    signatures:["archive","契尾 · 留凭","名字后有画押","画押为个人的签记"],
    liability:["archive","契上条款 · 亲邻争议","由立契一方应对","约定王福元不担这个责任"],
    seal:["archive","民间私契 · 《文物》录文与考释","纸上没有官印","此后是否经官府登记未详"],
    discovery:["memory","1999年 · 隆化西北山里","鸽子洞窖藏被发现","包裹中有衣物与文书"],
    recovered:["memory","今日寻迹 · 找回和移交","韩文贵组织乡亲找寻","散落文物收集后交文博人员"],
    hiddenUnknown:["memory","鸽子洞 · 出土地与来历","谁把田契带进洞里？","待考，出土地和那四块田是两件事"],
    eraClose:["memory","宋辽金元 · 时代收尾","留在纸上的约定","下一段回到长江，进入明朝"],
  };
  const exchangeStates=["giveLand","payment"];
  const redemptionStates=["noDeadline","returnLand","keepFarming","outcomeUnknown"];
  const beijingCards={
    frontier:["archive","1449年 · 明北边","也先所部进入明边地","宣府、大同方向告急"],
    tumuLoss:["archive","1449年 · 土木堡","邝埜等死难","许多士卒没有回京"],
    stay:["archive","京师朝议 · 徐珵提议南迁","于谦主张留守","担心北方失去依托"],
    mobilize:["archive","朱祁钰即位后 · 守京","调兵、募兵、修兵械","京师要接住各地来援的人"],
    store:["archive","北京以东 · 通州仓","粮还在城外","于谦请官军前往支领"],
    pay:["archive","《明史》所记建议","以剩余粮食付运费","把粮运进北京城"],
    families:["archive","《明史》所记安置","附近住户进城避兵","所经城门与各家去向未详"],
    passFalls:["archive","1449年 · 紫荆关","关失守，孙祥战死","瓦剌逼近京师"],
    nine:["archive","1449年 · 北京九门方位示意","九门列兵"],
    northGate:["archive","1449年 · 北京九门方位示意","德胜门 · 北"],
    westGate:["archive","1449年 · 北京九门方位示意","西直门 · 西"],
    oldGate:["archive","1449年 · 北京城西南地望示意","旧彰义门 · 内城之外"],
    roof:["archive","《明史》所记 · 土城附近","居民上屋呼喊","姓名未载 · 图为示意"],
    relief:["archive","旧彰义门一带 · 援军到达","王竑、毛福寿等来援","来军退开"],
    unknown:["archive","城西南 · 上屋帮忙的人","往后的日子没有留下","史传未载居民姓名和去向"],
    escape:["archive","城已守住 · 人还在路上","近畿仍有人南逃","各户去处未详"],
    bulletin:["archive","《明史》· 吴宁","将守住京师的消息传开","让沿途逃难居民知情"],
    memorial:["memory","1449年末 · 西直门外","祭奠阵亡官军","景帝本纪留下祭礼记录"],
    twoCourts:["archive","1450年 · 北京","英宗住进南宫","景泰帝仍主持朝政"],
    redeemed:["memory","《明史》· 被掳居民","官府陆续赎回数百人","没有逐户留下归乡记录"],
    next:["memory","下一篇 · 北京南宫","1457年 · 夺门之变","八年后，宫门前的人变了"],
  };
  const beijingGateStates=["nine","northGate","westGate","oldGate"];
  const longchangCards={
    era:["archive","北京 · 明代更替","1506年 · 正德元年","明武宗朱厚照在位"],
    officials:["archive","南京 · 戴铣与言官","上书请求留任","刘健、谢迁两位大臣"],
    detained:["archive","《明史》· 戴铣传","言官被关押","奏疏还弹劾了宦官高凤"],
    appeal:["archive","《明史》· 王守仁传","上疏救戴铣等人","时任兵部主事"],
    sentence:["archive","触怒刘瑾 · 《明史》所记","廷杖四十 · 贬龙场驿","从京师官员到山间驿丞"],
    father:["archive","赴谪前 · 《年谱》所记","到南京看父亲王华","王华在南京任职"],
    detour:["retold","弟子年谱 · 江南行程","曾借商船离开钱塘","海上的逐段路线未详"],
    west:["archive","赴谪再启程 · 向西入黔","从钱塘再出发","下一幕跟诗文里的地名走"],
    poem:["archive","赴谪诗 · 广信府","广信元夕","今江西上饶"],
    job:["archive","1508年春 · 贵州","龙场驿丞","管驿站的官员"],
    bush:["archive","王守仁自述 · 《何陋轩记》","无屋可住","先在荆棘间栖身"],
    caveHome:["archive","王守仁自述 · 《何陋轩记》","住进东峰石洞","背阴，潮湿"],
    companions:["archive","学生年谱所记 · 龙场","随从病倒","没有逐一留下姓名"],
    water:["archive","学生年谱所记 · 龙场","劈柴、取水","王守仁自己动手"],
    porridge:["archive","学生年谱所记 · 龙场","亲手煮粥喂病人","照料同行的随从"],
    song:["archive","学生年谱所记 · 龙场","唱家乡的调子","和病中的随从谈笑"],
    visitors:["archive","王守仁自述 · 《何陋轩记》","老人和孩子来探望","两边渐渐亲近"],
    localWords:["archive","王守仁《何陋轩记》· 原文"],
    build:["archive","王守仁自述 · 《何陋轩记》","当地人伐木盖屋","同来帮忙的人未逐一记名"],
    newHut:["archive","王守仁自述 · 《何陋轩记》","小屋有了竹子和花草","从石洞搬到木屋"],
    students:["archive","王守仁自述 · 《何陋轩记》","来读书的人渐多","屋里有琴，也有书"],
    name:["archive","王守仁自述 · 《何陋轩记》","何陋轩","屋名借用孔子的话"],
    question:["archive","龙场 · 格物致知","求学要从哪里做起","从眼前的问题往里想"],
    night:["retold","弟子《年谱》· 后来追记","一晚忽然想通","这是年谱记下的场景"],
    practice:["archive","龙场省思 · 大意","从自己的心做起","辨是非，也在行动中改过"],
    recollection:["archive","王守仁后来所作序文","恍若有悟","他还记下此后的反复体会"],
    reading:["archive","王守仁后来所作序文","拿经书来印证","经历不止一天"],
    laterStudy:["archive","阳明学说 · 时间层次","龙场是思想转折","致良知在后来提出"],
    travelers:["archive","王守仁《瘗旅文》· 1509年","吏目、儿子和仆人","过龙场，借住当地人家"],
    lostPeople:["archive","王守仁《瘗旅文》· 亲见和闻讯","三人相继死于路上","蜈蚣坡的确址未核定"],
    burial:["archive","王守仁《瘗旅文》· 自述","带两个童子去掩埋","没有留下死者姓名"],
    burialText:["archive","1509年 · 龙场驿","《瘗旅文》","把三个陌生人的事写下来"],
    luling:["memory","江西 · 今吉安","王守仁任庐陵知县","离开龙场之后"],
    rebuild:["memory","龙冈书院 · 明清修建","旧址几经修葺","当地人接着修书院与祠"],
    carving:["memory","清代 · 龙冈山旧址","把诗文刻上墙","旧址留有后出的碑刻"],
    relic:["memory","今日寻迹 · 贵州修文","阳明洞与龙冈书院旧址","以国保范围和地方记载定位"],
    next:["memory","下一篇 · 江苏昆山","归有光的旧屋","《项脊轩志》"],
  };
  const careStates=["companions","water","porridge","song"];
  const xiangjiCards={
    study:["archive","归有光 · 字熙甫","《项脊轩志》","从一间旧书斋写起"],
    location:["archive","昆山 · 明代苏州府","项脊轩旧屋","确址未详，图标昆山一带"],
    darkRoom:["archive","旧南阁 · 房间朝北","只容得一人住","过午，屋里就暗了"],
    rain:["archive","修屋前 · 漏雨","书案搬到哪，都躲不开雨","尘泥和雨水从上面落下"],
    patch:["archive","初次修葺","把漏雨的地方补上","开窗之前，先让屋里不漏"],
    windows:["archive","初次修葺","在屋前开四扇窗","窗数取自原文"],
    sunlight:["archive","初次修葺","南边的日光反照进小屋","屋里才亮起来"],
    garden:["archive","修屋后 · 庭院","兰、桂、竹木","原文记花木，未记种植位置"],
    shelves:["archive","修屋后 · 书斋","借来的书排满架子","小屋成了读书的地方"],
    openYard:["archive","分家前 · 庭院","南北原本相通","画面只示庭里通与隔"],
    fence:["archive","分家后 · 庭院","各家另起炉灶，先隔篱笆","从一处院子分出几家"],
    wall:["archive","分家后 · 庭院","篱笆后来成了墙","屋内外也多了小门"],
    nurse:["archive","家中乳母 · 姓名未见于本文","她记得母亲站过的地方","她曾照料归家两代人"],
    sister:["archive","乳母说起从前 · 门边","她抱着在哭的姐姐","姐姐指归有光的姐姐"],
    knock:["archive","乳母转述 · 隔门","母亲周氏叩门问冷暖","问的是乳母怀里的孩子"],
    reply:["archive","乳母转述 · 隔门","乳母隔着门板应答","《项脊轩志》写下这段对话"],
    tears:["archive","乳母讲完前 · 回到书斋","归有光听着，两个人都哭了","一扇门连起两个时候"],
    grandmother:["archive","少年读书时 · 祖母来访","祖母问他怎么总坐在这里","归有光记住了她的话"],
    closeDoor:["archive","祖母走到门边","她合上门，念叨他的前程","书斋里的另一段声音"],
    tablet:["archive","祖母再次进屋","一块象牙笏","家中祖上上朝时用的手板"],
    handOver:["archive","祖母拿来旧物","她说，将来你也会用它","原文记下祖母的期望"],
    oldThings:["archive","归有光回望","细看旧处，仿佛就在昨天","原文从笏回到记忆"],
    wife:["archive","初稿以后五年","妻子魏氏也到这间屋里","她的姓氏见归有光另一篇自述"],
    talk:["archive","魏氏 · 在书斋","她来问些古人的事","归有光把相处的日常写入补记"],
    brush:["archive","魏氏 · 书案旁","靠着桌子学写字","两人留下的是屋里的小事"],
    sistersAsk:["archive","补记 · 妻子回娘家","妹妹们问，阁子是什么","归有光也记下了那句家常话"],
    postscript:["archive","《项脊轩志》补记","日常也留在文章里","正文和补记相隔多年"],
    absence:["memory","妻子嫁来六年后","魏氏去世，屋子坏了","那时没有修"],
    twoYears:["memory","补记 · 又过两年","归有光病卧，才请人修屋","以原文相对年数推进"],
    secondRepair:["memory","再次修葺","修后的样子与从前略有不同","细节未详，画面沿用书斋示意"],
    empty:["memory","修屋之后","他多在外，很少再住在这里","补记接着看向庭院"],
    museum:["memory","今日昆山 · 震川小学纪念馆","馆内布置模拟书斋","原屋确址未详"],
    sapling:["memory","《项脊轩志》· 庭院","种树之年，是妻子去世之年","庭院与树的位置为示意"],
    canopy:["memory","《项脊轩志》· 后来所见","一棵枇杷已经枝叶如伞","树的高度与形状为示意"],
    finalWords:["memory","归有光《项脊轩志》· 原文"],
  };
  const xiangjiYardStates=new Set(["openYard","fence","wall"]);
  const xiangjiDoorStates=new Set(["nurse","sister","knock","reply","tears","closeDoor"]);
  const xiangjiTreeStates=new Set(["sapling","canopy","finalWords"]);

  function drawXiangji({panel,state,title,detail,showingQuote,text,svg,path,words,move}) {
    const drawing=svg(panel,"g",{class:"tour-xj-drawing","aria-hidden":"true"});
    const mark=(d,part,className="tour-xj-ink")=>svg(drawing,"path",{d,class:className,"data-xiangji-part":part});
    const fade=node=>move(node,[{opacity:.18},{opacity:1}],{duration:760,easing:"ease-out"});
    const line=(x,y,label)=>words(drawing,x,y,label,"tour-xj-label");
    function person(x,y,role,color,{enter=0,holding=false,seated=false}={}) {
      const anchor=svg(drawing,"g",{transform:"translate("+x+" "+y+")","data-family-role":role});
      const body=svg(anchor,"g",{class:"tour-xj-person","data-robe":color});
      const posture=seated ? "M-5-17q5-5 10 0l7 8 11 2-2 7H-12l5-10z" : "M-5-19q5-6 10 0l3 12 5 9h-25l4-11z";
      path(body,posture,"tour-xj-robe");
      path(body,"M-6-23a6 7 0 1 1 10 0l-3 3h-5z","tour-xj-figure");
      path(body,role==="gui" ? "M-8-32l14-2 2 5H-9z" : "M-9-28q2-9 11-9l5 6-4 2-4-3-2 5z","tour-xj-figure");
      if(holding)path(body,"M-4-10q8-3 15 2l4 5-12 2z","tour-xj-patch");
      if(enter)move(body,[{opacity:.32,transform:"translateX("+enter+"px)"},{opacity:1,transform:"none"}],
        {duration:950,easing:"ease-out"});
      return body;
    }
    function table(x,y) {
      return mark("M"+x+" "+y+"h49m-45 0v17m41-17v17m-33-21h14","desk");
    }
    function paper(x,y) {
      const slip=svg(drawing,"g",{transform:"translate("+x+" "+y+")","data-xiangji-part":"paper"});
      path(slip,"M0 1q11-6 23 1 12-7 24-1v34q-12-4-24 2-12-6-23-2z","tour-xj-paper");
      path(slip,"M23 2v35M8 11h8m-8 7h8m-8 7h8m14-14h9m-9 7h9m-9 7h9","tour-xj-ink");
    }
    svg(drawing,"rect",{x:14,y:44,width:312,height:122,rx:3,class:"tour-xj-field"});
    if(xiangjiTreeStates.has(state)) {
      mark("M31 143q48-13 98 0m76 3q46-13 105 1m-129-7q41-10 86 0","ground","tour-xj-ground");
      mark("M28 119h95v22H28zM22 118l36-23 79 22m-80-22v22","wall","tour-xj-far-wall");
      const young=state==="sapling";
      const tree=svg(drawing,"g",{"data-xiangji-part":"tree","data-growth":young?"sapling":"canopy",class:"tour-xj-tree"});
      path(tree,young?"M222 150q1-23 8-46m-3 19-13-11m12 9 14-9":"M226 151q-4-29 9-54m-6 25-27-23m27 21 25-30","tour-xj-bark");
      path(tree,young?"M230 106q-17-17-26-8 7 11 26 8m-3 13q-15-10-26-3 8 11 26 3m2-4q12-17 24-15-3 13-24 15":
        "M230 107q-14 13-31 2-26 4-32-11-15-8 2-19 1-13 23-11 8-13 24-10 15-13 34-3 20-3 29 9 21 1 20 14 17 8 8 19-9 10-27 6-11 11-25 5-13 8-25-1z","tour-xj-leaves");
      if(state==="canopy")move(tree,[{opacity:.42,transform:"scale(.67)"},{opacity:1,transform:"scale(1)"}],{duration:1450,easing:"ease-out"});
      if(young)line(31,78,"魏氏去世之年");
      if(showingQuote)words(drawing,28,75,text,"tour-xj-quote");
    } else if(xiangjiYardStates.has(state)) {
      mark("M47 141V71h244v70zM47 87h244M47 126h244","yard");
      line(54,83,"北"); line(54,140,"南");
      if(state==="openYard"){
        fade(mark("M170 133V92m-6 8 6-8 6 8","passage","tour-xj-accent"));
        line(184,111,"院中可通行");
      } else {
        fade(mark(state==="fence" ? "M110 95v26m15-26v26m15-26v26m15-26v26m15-26v26m15-26v26m15-26v26m15-26v26m15-26v26M103 102h134m-134 12h134" :
          "M101 98h139v18H101zM101 107h139m-123-9v9m25 0v9m25-18v9m25 0v9m25-18v9","partition",state==="fence"?"tour-xj-accent":"tour-xj-roof"));
        line(245,110,state==="fence"?"篱笆":"墙");
      }
    } else if(xiangjiDoorStates.has(state)) {
      mark("M27 142h286","floor","tour-xj-ground");
      const door=mark("M152 141V70h34v71Zm6-65h22v58h-22z","door","tour-xj-roof");
      if(state==="closeDoor"){
        person(211,136,"grandmother","brown",{enter:-20});
        move(door,[{transform:"scaleX(.36)"},{transform:"scaleX(1)"}],{duration:710,easing:"ease-out"});
        line(208,155,"祖母");
      } else if(state==="nurse" || state==="tears"){
        person(106,135,"nurse","brown",{enter:state==="nurse"?-15:0});
        person(221,135,"gui","green");
        line(93,156,"乳母"); line(201,156,"归有光");
      } else {
        person(126,135,"mother","red");
        person(213,135,"nurse","brown",{holding:true});
        line(89,156,"母亲周氏"); line(207,156,"乳母抱姐姐");
        if(state==="knock" || state==="reply"){
          const source=state==="knock"?143:195;
          const sign=mark("M"+source+" 87q-6 4 0 8m-5-13q-9 9 0 17","sound","tour-xj-accent");
          fade(sign);
        }
      }
    } else if(state==="tablet" || state==="handOver" || state==="oldThings"){
      mark("M30 142h279","floor","tour-xj-ground");
      person(68,135,"grandmother","brown");
      person(262,135,"gui","green");
      const tablet=mark("M144 130l13-62q12-5 24 0l6 62q-22 6-43 0z","tablet","tour-xj-paper");
      if(state==="handOver")move(tablet,[{transform:"translateX(-32px)",opacity:.4},{transform:"none",opacity:1}],{duration:1000,easing:"ease-out"});
      line(137,153,"象牙笏 · 上朝手板");
    } else if(["wife","talk","brush","sistersAsk","postscript","grandmother","absence","twoYears","secondRepair","empty"].includes(state)) {
      mark("M27 141h284M56 141V62h231v79m-220-80V52m210 8v-8","interior","tour-xj-ground");
      table(138,121);
      if(["absence","twoYears","secondRepair","empty"].includes(state)){
        if(state==="absence")fade(mark("M195 61v13l8 7-3 8","crack","tour-xj-accent"));
        if(state==="twoYears"){
          mark("M190 111v-12h59v26h-59zM186 125h69","cot","tour-xj-roof");
          line(190,149,"病卧时请人来修");
        }
        if(state==="secondRepair")line(194,151,"修后细部未详");
      } else if(state==="postscript" || state==="sistersAsk"){
        paper(175,78);
        if(state==="sistersAsk")line(226,108,"阁子是什么？");
      } else {
        const elder=state==="grandmother";
        person(105,135,"gui","green",{seated:true});
        person(224,134,elder?"grandmother":"wife",elder?"brown":"red",
          {enter:state==="wife"?23:0,seated:state==="brush"});
        line(75,156,"归有光"); line(213,156,elder?"祖母":"魏氏");
        if(state==="talk")fade(mark("M121 91h15m-11 5h14m61 0h13m-9-5h14","speech"));
        if(state==="brush"){
          const pencil=mark("M185 113l27-24m-29 26 3-5","brush","tour-xj-accent");
          move(pencil,[{transform:"translate(4px,-3px)"},{transform:"translate(-5px,0)"},{transform:"none"}],{duration:980,easing:"ease-in-out"});
        }
      }
    } else if(state==="location" || state==="study" || state==="museum"){
      paper(138,80);
      line(200,112,state==="location"?"原屋确址未详":state==="museum"?"今人布置":"《项脊轩志》");
    } else {
      const bright=["sunlight","garden","shelves"].includes(state);
      const unrepaired=state==="darkRoom" || state==="rain";
      mark("M28 144h281","ground","tour-xj-ground");
      mark("M72 90H258v49H72z","room",bright?"tour-xj-lit-room":"tour-xj-dark-room");
      mark("M58 92l33-26h147l33 26z","roof","tour-xj-roof");
      mark("M72 98v42m187-42v42M103 68l-21 21m66-21-9 21m53-21 7 21m39-21 18 21","frame");
      table(135,121);
      if(unrepaired){
        mark("M195 68l-7 8 7 4-8 11","crack","tour-xj-accent");
        if(state==="rain"){
          const drops=mark("M139 97l-3 13m35-13-3 15m31-13-4 18m27-20-3 15","rain","tour-xj-rain");
          move(drops,[{opacity:.36,transform:"translateY(-5px)"},{opacity:1,transform:"translateY(5px)"},
            {opacity:.52,transform:"translateY(11px)"}],{duration:600,iterations:3});
        }
      } else if(state==="patch"){
        fade(mark("M176 71h40l13 17h-58z","patched-roof","tour-xj-patch"));
      } else {
        const windows=svg(drawing,"g",{"data-xiangji-part":"windows"});
        for(let i=0;i<4;i++){
          const x=96+i*39;
          const window=svg(windows,"g",{"data-xiangji-window":i+1});
          svg(window,"rect",{x,y:97,width:24,height:19,rx:1,class:"tour-xj-window"});
          path(window,"M"+(x+12)+" 97v19m-12-9h24","tour-xj-ink");
          if(state==="windows")move(window,[{opacity:.12},{opacity:1}],{duration:420,delay:i*135,easing:"ease-out"});
        }
        if(state==="sunlight"){
          fade(mark("M300 66 274 130 207 114m62 14 31-54m-27 55-58-11","reflected-light","tour-xj-sun"));
          mark("M271 138h35v15h-35z","south-wall","tour-xj-far-wall");
        }
        if(state==="garden")fade(mark("M45 145V94m0 17-13-8m13 19 15-10m-19 22-13-7m259 18v-40m0 9 15-9m-15 17-16-10m16 19 18-8","plants","tour-xj-leaves"));
        if(state==="shelves")fade(mark("M207 120h45v22h-45zM209 130h41m-37-9v7m6-7v7m9-7v7m5 5v7m7-7v7m7-7v7","books","tour-xj-ink"));
      }
    }
    if(!showingQuote)words(panel,17,188,title,"tour-xj-title");
    words(panel,17,showingQuote?189:207,showingQuote?"庭中枇杷 · 《项脊轩志》篇末":detail,"tour-xj-caption");
  }

  const galleryStates=new Set(["unroll","quePainting","huaPainting","peopleOnPaper","keptPainting"]);
  const assetRoot = new URL(".",document.currentScript.src);
  function loadGlobal(src,name) {
    let pending;
    return () => {
      if (window[name]) return;
      if (!pending) pending = new Promise((resolve,reject)=>{
        const script = document.createElement("script");
        script.src = new URL(src,assetRoot);
        script.onload = () => window[name] ? resolve() : reject(new Error("缺少地图资源 "+name));
        script.onerror = () => {
          script.remove();
          reject(new Error("地图资源未载入 "+src));
        };
        document.head.append(script);
      }).catch(error => {
        pending = null;
        throw error;
      });
      return pending;
    };
  }

  function lazyStage(theme,src,name,ownDrawing=false) {
    return {
      load:loadGlobal(src,name),
      drawing() {
        const asset = window[name];
        return [theme,asset.cards,ownDrawing ? asset.draw : undefined];
      },
    };
  }

  const loadNeighborAtlas = loadGlobal("../geography/territory-neighbor-shapes.js?v=3","TERRITORY_NEIGHBOR_ATLAS");
  const themes={
    "liang-zhu-visual":["liang-zhu",cards],
    "shen-garden-visual":["shen-garden",gardenCards],
    "shi-er-visual":["shi-er",shiErCards],
    "yu-jie-visual":["yu-jie",yuJieCards],
    "bayan-visual":["bayan",bayanCards],
    "zheng-sixiao-visual":["zheng-sixiao",zhengCards],
    "xie-fangde-visual":["xie-fangde",xieCards],
    "zhao-mengfu-visual":["zhao-mengfu",zhaoCards],
    "dou-e-visual":["dou-e",douCards],
    "deng-letter-visual":["deng-letter",dengCards],
    "anqing-visual":["anqing",anqingCards],
    "land-deed-visual":["land-deed",deedCards],
    "beijing-defense-visual":["beijing-defense",beijingCards],
    "longchang-visual":["longchang",longchangCards],
    "xiangji-visual":["xiangji",xiangjiCards],
    "yang-jisheng-visual":lazyStage("yang-jisheng","tour-yang-jisheng-stage.js?v=2","tourYangJishengStage"),
    "taizhou-visual":lazyStage("taizhou-defense","tour-taizhou-stage.js?v=1","tourTaizhouStage"),
    "hai-rui-visual":lazyStage("hai-rui","tour-hai-rui-stage.js?v=2","tourHaiRuiStage"),
    "qin-liangyu-visual":lazyStage("qin-liangyu","tour-qin-liangyu-stage.js?v=1","tourQinLiangyuStage"),
    "zhou-shunchang-visual":lazyStage("zhou-shunchang","tour-zhou-shunchang-stage.js?v=1","tourZhouShunchangStage",true),
    "xiong-tingbi-visual":lazyStage("xiong-tingbi","tour-xiong-tingbi-stage.js?v=1","tourXiongTingbiStage",true),
    "chen-yun-visual":lazyStage("chen-yun","tour-chen-yun-stage.js?v=chen-yun-1","tourChenYunStage",true),
    "xie-hailu-visual":lazyStage("xie-hailu","tour-xie-hailu-stage.js?v=xie-hailu-1","tourXieHailuStage",true),
    "lin-zexu-visual":lazyStage("lin-zexu","tour-lin-zexu-stage.js?v=lin-zexu-1","tourLinZexuStage",true),
    "zhennan-visual":lazyStage("zhennan","tour-zhennan-stage.js?v=zhennan-1","tourZhennanStage",true),
    "zuo-baogui-visual":lazyStage("zuo-baogui","tour-zuo-baogui-stage.js?v=1","tourZuoBaoguiStage",true),
    "jingzhang-visual":lazyStage("jingzhang","tour-jingzhang-stage.js?v=1","tourJingzhangStage",true),
    "qiu-jin-visual":lazyStage("qiu-jin","tour-qiu-jin-stage.js?v=1","tourQiuJinStage",true),
    "qiaopi-visual":lazyStage("qiaopi","tour-qiaopi-stage.js?v=1","tourQiaopiStage",true),
    "wu-liande-visual":lazyStage("wu-liande","tour-wu-liande-stage.js?v=1","tourWuLiandeStage",true),
    "burma-road-visual":lazyStage("burma-road","tour-burma-road-stage.js?v=1","tourBurmaRoadStage",true),
    "sichuan-army-visual":lazyStage("sichuan-army","tour-sichuan-army-stage.js?v=1","tourSichuanArmyStage",true),
    "jiang-letter-visual":lazyStage("jiang-letter","tour-jiang-letter-stage.js?v=1","tourJiangLetterStage",true),
    "abing-visual":lazyStage("abing-record","tour-abing-stage.js?v=3","tourAbingStage",true),
    "qian-letter-visual":lazyStage("qian-letter","tour-qian-letter-stage.js?v=2","tourQianLetterStage",true),
    "tomb-keepers-visual":lazyStage("tomb-keepers","tour-tomb-keepers-stage.js?v=2","tourTombKeepersStage",true),
    "yang-qiu-visual":lazyStage("yang-qiu","tour-yang-qiu-stage.js?v=1","tourYangQiuStage",true),
    "liang-city-visual":lazyStage("liang-city","tour-liang-city-stage.js?v=1","tourLiangCityStage",true),
    "shangganling-visual":lazyStage("shangganling","tour-shangganling-stage.js?v=1","tourShangganlingStage",true),
    "tang-feifan-visual":lazyStage("tang-feifan","tour-tang-feifan-stage.js?v=1","tourTangFeifanStage",true),
    "duguima-visual":lazyStage("duguima","tour-duguima-stage.js?v=3","tourDuguimaStage",true),
    "canal-forest-visual":lazyStage("canal-forest","tour-canal-forest-stage.js?v=1","tourCanalForestStage",true),
    "yu-min-visual":lazyStage("yu-min","tour-yu-min-stage.js?v=2","tourYuMinStage",true),
    "jiao-yulou-visual":lazyStage("jiao-yulou","tour-jiao-yulou-stage.js?v=2","tourJiaoYulouStage",true),
    "yu-you-ren-visual":lazyStage("yu-you-ren","tour-yu-you-ren-stage.js?v=1","tourYuYouRenStage",true),
    "yuan-longping-visual":lazyStage("yuan-longping","tour-yuan-longping-stage.js?v=3","tourYuanLongpingStage",true),
    "third-front-visual":lazyStage("third-front","tour-third-front-stage.js?v=1","tourThirdFrontStage",true),
    "guo-yonghuai-visual":lazyStage("guo-yonghuai","tour-guo-yonghuai-stage.js?v=1","tourGuoYonghuaiStage",true),
    "tangshan-earthquake-visual":lazyStage("tangshan-earthquake","tour-tangshan-earthquake-stage.js?v=1","tourTangshanEarthquakeStage",true),
    "liu-gaokao-visual":lazyStage("liu-gaokao","tour-liu-gaokao-stage.js?v=2","tourLiuGaokaoStage",true),
    "chen-typesetting-visual":lazyStage("chen-typesetting","tour-chen-typesetting-stage.js?v=2","tourChenTypesettingStage",true),
    "rural-teacher-visual":lazyStage("rural-teacher","tour-rural-teacher-stage.js?v=2","tourRuralTeacherStage",true),
    "wang-shunyou-visual":lazyStage("wang-shunyou","tour-wang-shunyou-stage.js?v=1","tourWangShunyouStage",true),
    "kaishan-island-visual":lazyStage("kaishan-island","tour-kaishan-island-stage.js?v=1","tourKaishanIslandStage",true),
    "huang-xuhua-visual":lazyStage("huang-xuhua","tour-huang-xuhua-stage.js?v=1","tourHuangXuhuaStage",true),
    "nan-rendong-visual":lazyStage("nan-rendong","tour-nan-rendong-stage.js?v=1","tourNanRendongStage",true),
    "wang-wei-visual":lazyStage("wang-wei","tour-wang-wei-stage.js?v=1","tourWangWeiStage",true),
    "nanyuan-visual":lazyStage("nanyuan","tour-nanyuan-stage.js?v=1","tourNanyuanStage",true),
    "tiying-visual":lazyStage("tiying","tour-tiying-stage.js?v=1","tourTiyingStage",true),
    "jia-yi-visual":lazyStage("jia-yi","tour-jia-yi-stage.js?v=1","tourJiaYiStage",true),
    "sun-zhigang-visual":lazyStage("sun-zhigang","tour-sun-zhigang-stage.js?v=2","tourSunZhigangStage",true),
    "dong-cart-visual":lazyStage("dong-cart","tour-dong-cart-stage.js?v=2","tourDongCartStage",true),
    "liu-hulan-visual":lazyStage("liu-hulan","tour-liu-hulan-stage.js?v=3","tourLiuHulanStage",true),
    "wen-yiduo-visual":lazyStage("wen-yiduo","tour-wen-yiduo-stage.js?v=2","tourWenYiduoStage",true),
    "chang-shuhong-visual":lazyStage("chang-shuhong","tour-chang-shuhong-stage.js?v=3","tourChangShuhongStage",true),
    "dai-anlan-visual":lazyStage("dai-anlan","tour-dai-anlan-stage.js?v=1","tourDaiAnlanStage",true),
    "jizhong-visual":lazyStage("jizhong","tour-jizhong-stage.js?v=2","tourJizhongStage",true),
    "zuo-quan-visual":lazyStage("zuo-quan","tour-zuo-quan-stage.js?v=4","tourZuoQuanStage",true),
    "henan-famine-visual":lazyStage("henan-famine","tour-henan-famine-stage.js?v=1","tourHenanFamineStage",true),
    "langya-visual":lazyStage("langya","tour-langya-stage.js?v=1","tourLangyaStage",true),
    "zizhong-visual":lazyStage("zizhong","tour-zizhong-stage.js?v=2","tourZizhongStage",true),
    "jingyu-visual":lazyStage("jingyu","tour-jingyu-stage.js?v=2","tourJingyuStage",true),
    "nanqiao-visual":lazyStage("nanqiao","tour-nanqiao-stage.js?v=1","tourNanqiaoStage",true),
    "taierzhuang-visual":lazyStage("taierzhuang","tour-taierzhuang-stage.js?v=1","tourTaierzhuangStage",true),
    "lu-zuofu-visual":lazyStage("lu-zuofu","tour-lu-zuofu-stage.js?v=1","tourLuZuofuStage",true),
    "chen-huaimin-visual":lazyStage("chen-huaimin","tour-chen-huaimin-stage.js?v=1","tourChenHuaiminStage",true),
    "eight-women-visual":lazyStage("eight-women","tour-eight-women-stage.js?v=1","tourEightWomenStage",true),
    "tengxian-visual":lazyStage("tengxian","tour-tengxian-stage.js?v=1","tourTengxianStage",true),
    "album-visual":lazyStage("nanjing-album","tour-album-stage.js?v=1","tourAlbumStage",true),
    "sihang-visual":lazyStage("sihang","tour-sihang-stage.js?v=1","tourSihangStage",true),
    "zhao-yiman-visual":lazyStage("zhao-yiman","tour-zhao-yiman-stage.js?v=1","tourZhaoYimanStage",true),
    "fang-zhimin-visual":lazyStage("fang-zhimin","tour-fang-zhimin-stage.js?v=1","tourFangZhiminStage",true),
    "ji-hongchang-visual":lazyStage("ji-hongchang","tour-ji-hongchang-stage.js?v=1","tourJiHongchangStage",true),
    "wang-guowei-visual":lazyStage("wang-guowei","tour-wang-guowei-stage.js?v=1","tourWangGuoweiStage",true),
    "shen-shou-visual":lazyStage("shen-shou","tour-shen-shou-stage.js?v=1","tourShenShouStage",true),
    "angel-island-visual":lazyStage("angel-island","tour-angel-island-stage.js?v=1","tourAngelIslandStage",true),
    "guangxu-visual":lazyStage("guangxu","tour-guangxu-stage.js?v=1","tourGuangxuStage",true),
    "tan-sitong-visual":lazyStage("tan-sitong","tour-tan-sitong-stage.js?v=1","tourTanSitongStage",true),
    "weihai-visual":lazyStage("weihai","tour-weihai-stage.js?v=1","tourWeihaiStage",true),
    "dasheng-visual":lazyStage("dasheng","tour-dasheng-stage.js?v=1","tourDashengStage",true),
    "taiwan-1895-visual":lazyStage("taiwan-1895","tour-taiwan-1895-stage.js?v=1","tourTaiwan1895Stage",true),
    "deng-shichang-visual":lazyStage("deng-shichang","tour-deng-shichang-stage.js?v=1","tourDengShichangStage",true),
    "chinese-exclusion-visual":lazyStage("chinese-exclusion","tour-chinese-exclusion-stage.js?v=exclusion-1","tourChineseExclusionStage",true),
    "iron-tears-visual":lazyStage("iron-tears","tour-iron-tears-stage.js?v=iron-tears-1","tourIronTearsStage",true),
    "western-campaign-visual":lazyStage("western-campaign","tour-western-campaign-stage.js?v=western-campaign-1","tourWesternCampaignStage",true),
    "zuogong-willow-visual":lazyStage("zuogong-willow","tour-zuogong-willow-stage.js?v=western-campaign-1","tourZuogongWillowStage",true),
    "guo-songtao-visual":lazyStage("guo-songtao","tour-guo-songtao-stage.js?v=western-campaign-1","tourGuoSongtaoStage",true),
    "shi-dakai-visual":lazyStage("shi-dakai","tour-shi-dakai-stage.js?v=western-campaign-1","tourShiDakaiStage",true),
    "yuanmingyuan-visual":lazyStage("yuanmingyuan","tour-yuanmingyuan-stage.js?v=western-campaign-1","tourYuanmingyuanStage",true),
    "wu-xun-visual":lazyStage("wu-xun","tour-wu-xun-stage.js?v=western-campaign-1","tourWuXunStage",true),
    "wei-yuan-visual":lazyStage("wei-yuan","tour-wei-yuan-stage.js?v=western-campaign-1","tourWeiYuanStage",true),
    "zhenjiang-refugee-visual":lazyStage("zhenjiang-refugees","tour-zhenjiang-refugees-stage.js?v=western-campaign-1","tourZhenjiangRefugeesStage",true),
    "cao-xueqin-visual":lazyStage("cao-xueqin","tour-cao-xueqin-stage.js?v=cao-xueqin-1","tourCaoXueqinStage",true),
    "nalan-lushi-visual":lazyStage("nalan-lushi","tour-nalan-lushi-stage.js?v=nalan-lushi-1","tourNalanLushiStage",true),
    "zhang-huangyan-visual":lazyStage("zhang-huangyan","tour-zhang-huangyan-stage.js?v=zhang-huangyan-1","tourZhangHuangyanStage",true),
    "liu-rushi-visual":lazyStage("liu-rushi","tour-liu-rushi-stage.js?v=liu-rushi-2","tourLiuRushiStage",true),
    "huang-zongxi-visual":lazyStage("huang-zongxi","tour-huang-zongxi-stage.js?v=huang-zongxi-3","tourHuangZongxiStage",true),
    "zeelandia-visual":lazyStage("zeelandia","tour-zeelandia-stage.js?v=zeelandia-2","tourZeelandiaStage",true),
    "li-dingguo-visual":lazyStage("li-dingguo","tour-li-dingguo-stage.js?v=1","tourLiDingguoStage",true),
    "xia-wanchun-visual":lazyStage("xia-wanchun","tour-xia-wanchun-stage.js?v=1","tourXiaWanchunStage",true),
    "gu-yanwu-visual":lazyStage("gu-yanwu","tour-gu-yanwu-stage.js?v=1","tourGuYanwuStage",true),
    "jiading-visual":lazyStage("jiading","tour-jiading-stage.js?v=1","tourJiadingStage",true),
    "yangzhou-visual":lazyStage("yangzhou","tour-yangzhou-stage.js?v=1","tourYangzhouStage",true),
    "chongzhen-visual":lazyStage("chongzhen","tour-chongzhen-stage.js?v=1","tourChongzhenStage",true),
    "wu-youxing-visual":lazyStage("wu-youxing","tour-wu-youxing-stage.js?v=2","tourWuYouxingStage",true),
    "lu-xiangsheng-visual":lazyStage("lu-xiangsheng","tour-lu-xiangsheng-stage.js?v=1","tourLuXiangshengStage",true),
    "song-yingxing-visual":lazyStage("song-yingxing","tour-song-yingxing-stage.js?v=2","tourSongYingxingStage",true),
    "she-guardian-visual":lazyStage("she-guardian","tour-she-guardian-stage.js?v=3","tourSheGuardianStage",true),
    "ningyuan-visual":lazyStage("ningyuan","tour-ningyuan-stage.js?v=1","tourNingyuanStage",true),
    "zuo-guangdou-visual":lazyStage("zuo-guangdou","tour-zuo-guangdou-stage.js?v=1","tourZuoGuangdouStage",true),
    "liaodong-refugees-visual":lazyStage("liaodong-refugees","tour-liaodong-refugees-stage.js?v=1","tourLiaodongRefugeesStage"),
    "xu-guangqi-visual":lazyStage("xu-guangqi","tour-xu-guangqi-stage.js?v=2","tourXuGuangqiStage"),
    "ge-cheng-visual":lazyStage("ge-cheng","tour-ge-cheng-stage.js?v=1","tourGeChengStage"),
    "zhang-juzheng-visual":lazyStage("zhang-juzheng","tour-zhang-juzheng-stage.js?v=2","tourZhangJuzhengStage"),
  };

  window.prepareTourSceneAssets = shot => {
    const assets = new Set((shot.actions || []).flatMap(action => [
      action.state === "close" ? null : themes[action.type],
      action.tone === "nanqiao-road" ? themes["nanqiao-visual"] : null,
    ].filter(asset => asset?.load)));
    const waiting = [...assets].map(asset => asset.load()).filter(Boolean);
    if ([shot.contextMap,shot.fullMapContext?.contextMap].some(config=>config?.references?.some(
      site=>site.shape?.neighbor || site.earlierShape?.neighbor))) {
      const loading = loadNeighborAtlas();
      if (loading) waiting.push(loading);
    }
    if (waiting.length) return Promise.all(waiting);
  };

  window.drawTourLiteraryStage = ({parent,visual,site,svg,animate,signal,clock,quote,clearPoints=[]}) => {
    const {state}=visual;
    const entry=themes[visual.type];
    const [theme,panels,drawLateMingCase]=entry.drawing ? entry.drawing() : entry;
    const [kind,tag,firstLine,secondLine]=panels[state];
    const showingQuote=firstLine===undefined;
    const text=showingQuote ? visual.text ?? quote : "";
    const breakAt=state==="proclamation" ? text.lastIndexOf("，")+1 : state==="inscription" ? 4 :
      text.includes("，") && state!=="quote" ? text.indexOf("，")+1 : 8;
    const title=showingQuote ? text.slice(0,breakAt) : firstLine;
    const detail=showingQuote ? text.slice(breakAt) : secondLine;
    const drawing=svg(parent,"g",{class:"tour-liang-stage","data-kind":kind,"data-visual":state,"data-theme":theme});
    const leader=svg(drawing,"path",{class:"tour-liang-leader","aria-hidden":"true"});
    const bearing=state==="west" && svg(drawing,"path",{class:"tour-liang-bearing","aria-hidden":"true"});
    const ring=svg(drawing,"circle",{class:"tour-liang-target",r:10,"aria-hidden":"true"});
    const gallery=theme==="zhao-mengfu" && galleryStates.has(state);
    const opera=theme==="dou-e";
    const vowIndex=opera ? vows.indexOf(state) : -1;
    const letter=theme==="deng-letter";
    const anqing=theme==="anqing";
    const deed=theme==="land-deed";
    const beijing=theme==="beijing-defense";
    const longchang=theme==="longchang";
    const xiangji=theme==="xiangji";
    const yangJisheng=theme==="yang-jisheng";
    const taizhou=theme==="taizhou-defense";
    const haiRui=theme==="hai-rui";
    const lateMingCase=Boolean(drawLateMingCase);
    const qinLiangyu=theme==="qin-liangyu";
    const liaodong=theme==="liaodong-refugees";
    const xuGuangqi=theme==="xu-guangqi";
    const geCheng=theme==="ge-cheng";
    const zhangJuzheng=theme==="zhang-juzheng";
    const careIndex=longchang ? careStates.indexOf(state) : -1;
    const stableLayout=anqing || deed || beijing || longchang || xiangji || yangJisheng || taizhou || haiRui || zhangJuzheng || geCheng || xuGuangqi || liaodong || qinLiangyu || lateMingCase;
    const beijingGates=beijing && beijingGateStates.includes(state);
    const siegeIndex=anqing ? siegeStates.indexOf(state) : -1;
    const exchange=deed && exchangeStates.includes(state);
    const redemption=deed && redemptionStates.includes(state);
    const journeyIndex=letter ? itinerary.indexOf(state) : -1;
    const rubbing=letter && (state==="letterReceived" || state==="rubbing");
    const panelHeight=visual.panelHeight ?? (xiangji ? 221 : taizhou || haiRui || zhangJuzheng || geCheng || xuGuangqi || liaodong || qinLiangyu || lateMingCase ? 188 : yangJisheng ? 173 : beijingGates ? 184 : gallery ? 156 : siegeIndex>=0 ? 164 : exchange || redemption || careIndex>=0 ? 150 : 126);
    const panel=svg(drawing,"svg",{viewBox:"0 0 340 "+panelHeight,role:"img",
      ...(stableLayout ? {visibility:"hidden"} : {}),
      "aria-label":showingQuote ? tag+"："+text : [tag,title,detail].filter(Boolean).join("。")});
    const path=(group,d,className="tour-liang-line")=>svg(group,"path",{d,class:className});
    function words(group,x,y,value,className) {
      svg(group,"text",{x,y,class:className}).textContent=value;
    }

    const motions=[];
    function move(node,frames,options) {
      const effect=animate(node,frames,{fill:"both",...options},signal);
      if (!effect) return;
      if (clock() != null) {
        effect.pause();
        motions.push(effect);
      }
    }

    svg(panel,"rect",{x:1,y:1,width:338,height:panelHeight-2,rx:5,class:"tour-liang-paper"});
    path(panel,"M15 36H325","tour-liang-rule");
    words(panel,17,25,tag,"tour-liang-tag");
    const textClass=showingQuote ? "tour-liang-quote" : /^(songDate|return1192|poems1199|eightyFive|nextSiege)$/.test(state) ? "tour-liang-year" : "tour-liang-title";
    if (xiangji) {
      drawXiangji({panel,state,title,detail,showingQuote,text,svg,path,words,move});
    } else if (yangJisheng) {
      window.tourYangJishengStage.draw({panel,state,title,detail,showingQuote,text,svg,path,words,move});
    } else if (taizhou) {
      window.tourTaizhouStage.draw({panel,state,title,detail,svg,path,words,move});
    } else if (haiRui) {
      window.tourHaiRuiStage.draw({panel,state,title,detail,showingQuote,text,svg,path,words,move});
    } else if (qinLiangyu) {
      window.tourQinLiangyuStage.draw({panel,state,title,detail,showingQuote,text,svg,path,words,move});
    } else if (lateMingCase) {
      drawLateMingCase({panel,state,title,detail,showingQuote,text,svg,path,words,move,lines:visual.lines});
    } else if (liaodong) {
      window.tourLiaodongRefugeesStage.draw({panel,state,title,detail,showingQuote,text,svg,path,words,move});
    } else if (xuGuangqi) {
      window.tourXuGuangqiStage.draw({panel,state,title,detail,showingQuote,text,svg,path,words,move});
    } else if (geCheng) {
      window.tourGeChengStage.draw({panel,state,title,detail,showingQuote,text,svg,path,words,move});
    } else if (zhangJuzheng) {
      window.tourZhangJuzhengStage.draw({panel,state,title,detail,showingQuote,text,svg,path,words,move});
    } else if (gallery) {
      const picture=svg(panel,"g",{class:"tour-quehua-picture","aria-hidden":"true"});
      svg(picture,"image",{x:12,y:36,width:316,height:96.3,
        href:"assets/tour/sources/zhao-quehua-painting.webp"});
      if (state==="unroll") {
        move(picture,[{clipPath:"inset(0 99% 0 0)"},{clipPath:"inset(0 0 0 0)"}],
          {duration:1500,easing:"ease-in-out"});
      }
      if (state==="quePainting" || state==="huaPainting") {
        const [x,y]=state==="quePainting" ? [68,61] : [247,48];
        svg(picture,"circle",{cx:x,cy:y,r:8,class:"tour-quehua-mountain"});
      }
      words(panel,17,148,title,"tour-quehua-caption");
    } else if (siegeIndex>=0) {
      svg(panel,"rect",{x:132,y:48,width:76,height:55,rx:3,class:"tour-aq-fort","data-fallen":state==="fallen"});
      words(panel,170,82,"安庆城","tour-aq-city");
      path(panel,"M15 148H110q55-9 110 0h105","tour-aq-water");
      words(panel,44,141,"长江","tour-liang-tag");
      words(panel,294,58,"北 ↑","tour-liang-tag");
      const gates=[
        ["东门",218,66,"赵普胜",254,90,"M262 72h-38m6-4-6 4 6 4"],
        ["西门",84,66,"陈友谅",42,90,"M78 72h38m-6-4 6 4-6 4"],
        ["南门",176,119,"祝姓一部",220,136,"M170 139v-29m-4 6 4-6 4 6"],
      ];
      for (const [i,[gate,gx,gy,who,x,y,d]] of gates.entries()) {
        const step=svg(panel,"g",{"data-gate":gate,"data-state":i>siegeIndex?"waiting":i===siegeIndex||(state==="westDefence" && i===1)?"current":"surrounded"});
        words(step,gx,gy,gate,"tour-aq-gate");
        if(i<=siegeIndex) {
          const arrow=path(step,d,"tour-aq-arrow");
          words(step,x,y,who,"tour-aq-gate");
          if(i===siegeIndex)move(arrow,[{opacity:0},{opacity:1}],{duration:520,easing:"ease-in"});
        }
      }
      if(siegeIndex>2)words(panel,17,111,title,"tour-aq-result");
    } else if (exchange) {
      words(panel,65,61,"王清甫","tour-deed-name");
      words(panel,275,61,"王福元","tour-deed-name");
      words(panel,65,83,"立契出地","tour-deed-meta");
      words(panel,275,83,"交粮接种","tour-deed-meta");
      const release=state==="giveLand";
      const transfer=svg(panel,"g",{"data-transfer":release?"tillage":"grain"});
      path(transfer,release?"M98 112H244l-9-6m9 6-9 6":"M244 112H98l9-6m-9 6 9 6","tour-deed-transfer");
      words(transfer,171,105,title,"tour-deed-value");
      move(transfer,[{opacity:.25,transform:"translateX("+(release?-9:9)+"px)"},{opacity:1,transform:"none"}],
        {duration:700,easing:"ease-out"});
      words(panel,170,134,release?"出的是耕种权，约定可赎回":"交的是粮，契上未以纸钞结算","tour-deed-meta");
    } else if (redemption) {
      const outcome=state==="outcomeUnknown";
      words(panel,17,61,state==="noDeadline"?"不定年限":outcome?"未见赎回记录":"还粮是赎地条件","tour-aq-title");
      for(const [i,[value,condition,result]] of [
        ["returnLand","若还齐粮","田归原主"],
        ["keepFarming","若还没还齐","王福元继续耕种"],
      ].entries()) {
        const x=14+i*157;
        const option=svg(panel,"g",{"data-branch":value,"data-state":state===value?"current":"conditional"});
        svg(option,"rect",{x,y:71,width:153,height:54,rx:3,class:"tour-deed-branch"});
        words(option,x+12,91,condition,"tour-liang-detail");
        words(option,x+12,114,result,"tour-deed-result");
      }
      words(panel,17,143,state==="returnLand" ? "契上原文 · "+title :
        outcome ? "现存契纸没写后来发生了哪一种" : "两种都是约定，未见后续实录","tour-liang-tag");
    } else if(beijingGates) {
      svg(panel,"rect",{x:87,y:66,width:164,height:66,rx:2,class:"tour-aq-fort"});
      words(panel,168,104,"明北京内城","tour-bj-city");
      words(panel,292,56,"北 ↑","tour-liang-tag");
      const gates=[
        ["德胜门",117,66,117,56,"northGate"],
        ["安定门",224,66,224,56],
        ["西直门",87,81,55,84,"westGate"],
        ["阜成门",87,113,55,116],
        ["东直门",251,81,285,84],
        ["朝阳门",251,113,285,116],
        ["宣武门",112,132,112,153],
        ["正阳门",169,132,169,153],
        ["崇文门",226,132,226,153],
      ];
      for(const [label,x,y,tx,ty,focus] of gates) {
        const gate=svg(panel,"g",{"data-capital-gate":label,"data-current":focus===state});
        svg(gate,"circle",{cx:x,cy:y,r:focus===state?6:3.7,class:"tour-bj-gate"});
        words(gate,tx,ty,label,"tour-bj-gate-name");
        if(focus===state)move(gate,[{opacity:.35},{opacity:1}],{duration:560,easing:"ease-out"});
      }
      if(state==="oldGate"){
        const site=svg(panel,"g",{"data-capital-gate":"旧彰义门","data-current":true});
        svg(site,"circle",{cx:63,cy:145,r:6,class:"tour-bj-gate"});
        words(site,58,171,"旧彰义门一带","tour-bj-gate-name");
        words(panel,143,171,"地望示意 · 后来的广安门未建","tour-liang-tag");
      } else words(panel,17,174,title,"tour-liang-tag");
    } else if(careIndex>=0) {
      const steps=[
        ["随从病倒","M-19 23H21m-34 0V6h30q5 0 5 8v9m-26-15a4 4 0 1 0-8 0m8 4h22"],
        ["劈柴取水","M-14 11h27l-4 16h-19zM-14 12a13 12 0 1 1 27 0m-32 19 18-7m15 6 8-5"],
        ["煮粥喂食","M-18 17h36q-3 13-18 13t-18-13zM-3 13q-5-3 0-8m8 8q-5-3 0-8"],
        ["唱曲解闷","M-12 27q-6 0-6-4t9-5V4l20-4v20l-4 5q-8 3-9-1t10-6V7l-17 4v12z"],
      ];
      for(const [i,[label,icon]] of steps.entries()) {
        const x=14+i*79;
        const item=svg(panel,"g",{"data-care-step":i,"data-state":i===careIndex?"current":"context"});
        svg(item,"rect",{x,y:47,width:75,height:68,rx:3,class:"tour-lc-tile"});
        const anchor=svg(item,"g",{transform:"translate("+(x+37)+" 57)","aria-hidden":"true"});
        const drawing=svg(anchor,"g");
        path(drawing,icon,"tour-lc-drawing");
        words(item,x+37,106,label,"tour-lc-meta");
        if(i===careIndex)move(drawing,[{opacity:.25,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],{duration:660,easing:"ease-out"});
      }
      words(panel,17,139,detail,"tour-liang-tag");
    } else if (journeyIndex>=0) {
      const steps=["玉山","永丰","铅山","德兴"];
      path(panel,"M50 67H290","tour-deng-road");
      for(const [i,name] of steps.entries()) {
        const x=50+i*80;
        const stop=svg(panel,"g",{"data-itinerary-stop":name,"data-state":i>journeyIndex?"later":i===journeyIndex?"current":"passed"});
        svg(stop,"circle",{cx:x,cy:67,r:7,class:"tour-deng-step"});
        words(stop,x,89,name,"tour-deng-town");
      }
      words(panel,17,112,title,"tour-liang-detail");
    } else if (vowIndex>=0) {
      for(const [i,[label,icon]] of [
        ["血飞白练","M-15 12v34M-15 14h26v24l-8-3-7 3-7-3-4 3M0 23l4 5-4 5-4-5z"],
        ["三伏降雪","M0 10v34m-15-29 30 24m0-24-30 24m11-25 4 4 4-4m-8 27 4-4 4 4"],
        ["楚州三年旱","M-21 39h41m-37-10 8 10 7-5 8 5 7-6m-10-19a7 7 0 1 1-14 0 7 7 0 1 1 14 0"],
      ].entries()) {
        const x=14+i*105;
        const card=svg(panel,"g",{"data-vow":i+1,"data-state":i>vowIndex?"waiting":i===vowIndex?"current":"recalled"});
        svg(card,"rect",{x,y:43,width:99,height:69,rx:3,class:"tour-dou-vow"});
        const prop=svg(card,"g",{transform:"translate("+(x+49)+" 43)","aria-hidden":"true"});
        path(prop,icon,"tour-dou-stroke");
        words(card,x+49,102,label,"tour-dou-vow-name");
        if(i===vowIndex)move(card,[{opacity:.28},{opacity:1}],{duration:720,easing:"ease-out"});
      }
    } else if (state==="versions" && opera) {
      path(panel,"M168 51v59","tour-liang-rule");
      words(panel,17,65,"《元曲选》本","tour-liang-tag");
      words(panel,17,99,"楚州","tour-liang-title");
      words(panel,184,65,"《古名家杂剧》本","tour-liang-tag");
      words(panel,184,99,"扬州","tour-liang-title");
    } else if (state==="bearings") {
      path(panel,"M168 51v59","tour-liang-rule");
      words(panel,17,65,"画卷题识","tour-liang-tag");
      words(panel,17,99,"鹊山在东","tour-liang-title");
      words(panel,184,65,"实地方位","tour-liang-tag");
      words(panel,184,99,"鹊西 · 华东","tour-liang-title");
    } else if (state==="comparison") {
      words(panel,17,73,"明州","tour-liang-tag");
      words(panel,17,102,"同冢","tour-liang-title");
      words(panel,181,73,"宜兴","tour-liang-tag");
      words(panel,181,102,"乡传化蝶","tour-liang-title");
    } else if (state==="differentYears") {
      words(panel,17,70,"陈鹄《耆旧续闻》","tour-liang-tag");
      words(panel,17,104,"1151年","tour-liang-year");
      words(panel,179,70,"周密《齐东野语》","tour-liang-tag");
      words(panel,179,104,"1155年","tour-liang-year");
    } else if (state==="disputed") {
      path(panel,"M168 51v59","tour-liang-rule");
      words(panel,17,64,"针对全书","tour-liang-tag");
      words(panel,17,99,"晚明托名","tour-liang-title");
      words(panel,184,64,"针对《大义略叙》","tour-liang-tag");
      words(panel,184,99,"或为元文","tour-liang-title");
    } else {
      words(panel,17,showingQuote ? 68 : 78,title,stableLayout && !showingQuote ? "tour-aq-title" : textClass);
      words(panel,17,showingQuote ? 97 : 106,detail,showingQuote ? "tour-liang-quote" : "tour-liang-detail");
    }
    const art=svg(panel,"g",{"aria-hidden":"true",transform:"translate(227 38)"});

    function scholar(x,y,color,facing=1) {
      const person=svg(art,"g",{transform:"translate("+x+" "+y+") scale("+facing+" 1)"});
      const silhouette=svg(person,"g",{"data-robe":color});
      path(silhouette,"M-7-49Q-5-56 3-54L4-50l5 5-3 3-1 5h-9l-1-8z","tour-liang-ink");
      path(silhouette,"M-10-51h17l-2-6-11 1z","tour-liang-ink");
      path(silhouette,"M-6-37Q1-42 6-35l5 13-4 5 3 16h-22l2-20-3-6z","tour-liang-robe");
      path(silhouette,"M-4-31l9 7 8-6m-9 6-4 11m-8 11-3 3m17-3 4 3");
      path(silhouette,"M-9-8l2-11m9 11v-9","tour-liang-stitch");
      return silhouette;
    }

    function book(group,transform) {
      const sheet=svg(group,"g",{transform});
      path(sheet,"M2 21Q19 16 38 23Q58 16 75 21V64Q55 59 38 66Q19 59 2 64Z","tour-liang-book");
      path(sheet,"M38 23V66M10 30l20 1m-20 8 20 1m-20 8 20 2m17-19 20-1m-20 10 20-1m-20 11 20-2");
    }

    function stele(x,y) {
      const stone=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      path(stone,"M5 57V16Q7 5 19 5t14 11v41zM1 57h36l4 9H-3z","tour-liang-stele");
      path(stone,"M14 22v24m10-24v16","tour-liang-rule");
    }

    function pavilion(x,y) {
      const roof=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      path(roof,"M3 35q22-6 37-24 15 19 37 24v4H3Z","tour-liang-robe");
      path(roof,"M13 39v28m53-28v28M25 39v26m28-26v26m-39 3h51M31 65V47h16v18");
    }

    function butterfly(x,y,accent) {
      const anchor=svg(art,"g",{transform:"translate("+x+" "+y+")","data-robe":accent});
      const insect=svg(anchor,"g");
      for(const direction of [-1,1]) {
        const wings=svg(insect,"g",{transform:"scale("+direction+" 1)"});
        const wing=path(wings,"M0 1Q5-14 16-14Q25-10 17 0L10 4Q18 14 9 18Q2 20 0 6Z","tour-liang-robe");
        path(wings,"M3 1l11-9M4 5l5 8","tour-liang-stitch");
        move(wing,[{transform:"scaleX(1)"},{transform:"scaleX(.35)"},{transform:"scaleX(1)"}],
          {duration:620,iterations:3,easing:"ease-in-out"});
      }
      path(insect,"M0 12V-5m0 0-4-5m4 5 4-5");
      return insect;
    }

    function bird(x,y) {
      const anchor=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      const shape=svg(anchor,"g");
      path(shape,"M-20 4l13-4Q-2-9 7-6l8 2-5 3Q6 7-2 8l-13 4 5-5Z","tour-liang-ink");
      path(shape,"M-2 5Q-5-4-17-11q16-1 23 7l-5 9Z","tour-liang-robe");
      return shape;
    }

    function wall(x,y) {
      const g=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      path(g,"M2 26H65V68H2Z","tour-liang-wall");
      path(g,"M-3 26H70L66 18 3 18Z","tour-liang-book");
      path(g,"M12 35H54m-42 7h34m-34 7h39m-39 7h27","tour-liang-rule");
    }

    function gardenBridge() {
      const scene=svg(art,"g",{transform:"translate(-14 1)"});
      svg(scene,"circle",{cx:98,cy:17,r:10,class:"tour-liang-sun"});
      path(scene,"M0 40H118V78H0Z","tour-liang-water");
      path(scene,"M1 62Q57 24 117 62v6Q56 32 1 68Z","tour-liang-book");
      path(scene,"M1 55Q57 16 117 55M8 51v7m23-19v8m26-13v8m27-3v8m27 4v8");
      path(scene,"M8 77h23m9-2h44m12 1h18","tour-liang-rule");
      return scene;
    }

    function grain(x,y) {
      const anchor=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      const bag=svg(anchor,"g");
      path(bag,"M11 5 6 0h16l-5 5Q26 11 27 25q0 7-13 7T1 25Q2 12 11 5Z","tour-liang-book");
      path(bag,"M8 7h13m-12 12q5-6 10 0m-8 2 2 5m4-5-3 5","tour-liang-rule");
      return bag;
    }

    function foldedSheets(x,y) {
      const anchor=svg(art,"g",{transform:"translate("+x+" "+y+")"});
      const bookStack=svg(anchor,"g");
      for (const offset of [0,10,20]) {
        path(bookStack,"M3 "+(16+offset)+"l57-5 13 5v8l-57 5-13-5z","tour-liang-book");
        path(bookStack,"M16 "+(21+offset)+"v8l57-5","tour-liang-rule");
      }
      move(bookStack,[{opacity:.3,transform:"translateY(9px)"},{opacity:1,transform:"translateY(0)"}],{duration:950,easing:"ease-out"});
    }

    function hillFort(group, transform) {
      const slope=svg(group,"g",{transform});
      path(slope,"M1 72l18-12 9-18 9 3 8-19h29l7 18 18 12H1z","tour-yu-hill");
      path(slope,"M32 37V20h7v-6h7v6h9v-6h7v6h9v-6h7v23z","tour-liang-book");
      path(slope,"M53 37v-8q5-7 10 0v8m-37 9-7 11m68-5 5 7","tour-liang-line");
      return slope;
    }

    function tracks(group,d) {
      const trace=path(group,d,"tour-safe-trace");
      trace.setAttribute("pathLength",100);
      move(trace,[{strokeDasharray:"0 100"},{strokeDasharray:"100 100"}],{duration:1350,easing:"ease-out"});
      return trace;
    }

    function heartBox(group,x,y) {
      const chest=svg(group,"g",{transform:"translate("+x+" "+y+")"});
      path(chest,"M2 9 48 0l24 11-46 11zM2 9v22l24 13 46-11V11M26 22v22","tour-heart-chest");
      path(chest,"M31 25l15-4v9l-15 4z","tour-liang-book");
      return chest;
    }

    if (letter) {
      if (rubbing) {
        svg(art,"image",{x:0,y:2,width:98,height:70,
          href:"assets/tour/sources/deng-family-rubbing-"+(state==="rubbing"?"second":"first")+".webp"});
        words(panel,322,119,"台北故宫 · CC BY 4.0","tour-liang-art-caption");
      } else if(journeyIndex<0) {
        if(state==="thinClothes") {
          path(art,"M23 19l17-10 11 9 12-9 16 10 11 23-13 7-7-12v33H27V37l-8 12-13-7z","tour-deng-cloth");
          path(art,"M42 15l15 26v28m-1-28 16-25M31 56h37","tour-deng-road");
        } else {
          const stack=svg(art,"g");
          const sheet=svg(stack,"g");
          book(sheet,"translate(12 9) scale(.96)");
          if(state==="carrier" || state==="post") {
            path(art,"M4 76h88m-8-5 8 5-8 5","tour-deng-road");
            move(sheet,[{transform:"translateX(-5px)",opacity:.55},{transform:"translateX(4px)",opacity:1}],
              {duration:820,easing:"ease-out"});
          }
        }
      }
    } else if (opera && vowIndex<0) {
      const curtain=kind==="drama";
      if (curtain) {
        path(art,"M1 72H99M1 67V5H99V67","tour-dou-stage-frame");
        path(art,"M1 5h98L82 24 69 18 34 18 18 24Z","tour-dou-curtain");
      }
      const figure=(x,robe,older=false,facing=1)=>{
        const actor=svg(art,"g",{transform:"translate("+x+" 69) scale("+facing+" 1)"});
        const pieces=svg(actor,"g",{"data-robe":robe});
        path(pieces,older ? "M-7-36q7-9 14-2l4 6-4 7H-6l-3-6Z" :
          "M-7-36q0-10 9-10l4 7 5 7-4 7H-6Z","tour-liang-ink");
        path(pieces,"M-6-24q6-5 12 0l10 20-8 3H-14l5-12Z","tour-liang-robe");
        path(pieces,"M-6-20l10 8 7-4m-20 11-3 3m18-3 3 3","tour-liang-line");
        if (older)path(pieces,"M12-17L19 1","tour-dou-stroke");
        move(pieces,[{opacity:.45,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],
          {duration:580,easing:"ease-out"});
      };
      const paper=(x,y)=>{
        const slip=svg(art,"g",{transform:"translate("+x+" "+y+")"});
        const leaf=svg(slip,"g");
        path(leaf,"M0 0h39v29H0zm8 8h21M8 14h15M8 21h21","tour-dou-leaf");
        return leaf;
      };
      const bowl=(from,to)=>{
        const dish=svg(art,"g",{transform:"translate("+to+" 52)"});
        const shell=svg(dish,"g");
        path(shell,"M-15 0h30q-3 11-15 11T-15 0ZM-8-4q-2-4 1-8M1-4q-2-4 1-8","tour-dou-stroke");
        move(shell,[{transform:"translateX("+(from-to)+"px)",opacity:.4},{transform:"translateX(0)",opacity:1}],
          {duration:930,easing:"ease-out"});
      };
      switch(state) {
        case "form": pavilion(7,1); break;
        case "names": case "versions": break;
        case "debt": figure(21,"paper"); figure(78,"green",true,-1); paper(32,25); break;
        case "family": case "twoWomen": case "confession": case "protect": case "care":
          figure(28,state==="care"?"paper":"red"); figure(72,"green",true,-1); break;
        case "intrusion": case "accused": figure(22,"green",state==="intrusion"); figure(75,"paper",false,-1); break;
        case "soup": case "wrongBowl": figure(20,"paper"); figure(80,"green",true,-1); bowl(30,state==="soup"?44:62); break;
        case "backStreet":
          path(art,"M6 62h29V39h51m-8-6 8 6-8 6","tour-dou-stroke");
          figure(53,"red");
          break;
        case "farewell": figure(23,"red"); figure(79,"green",true,-1); bowl(48,48); break;
        case "inspector": scholar(64,71,"paper",-1); break;
        case "reopened": {
          path(art,"M16 59h68m-7 0v13m-54-13v13m0-23h11l-5-4 1-9-6 8Z","tour-dou-stroke");
          paper(42,31);
          move(paper(48,24),[{opacity:.4,transform:"translateY(12px) rotate(-9deg)"},{opacity:1,transform:"none"}],
            {duration:1100,easing:"ease-out"});
          break;
        }
        case "doctor": case "witness": figure(30,state==="doctor"?"paper":"green",state==="witness"); paper(53,29); break;
        case "verdict": case "cleared": case "letterHandoff": case "adapted":
          paper(21,25);
          if(state==="verdict" || state==="cleared") {
            const decision=svg(art,"g",{transform:"translate(72 52)"});
            words(decision,0,0,state==="cleared"?"改":"判","tour-dou-judgment");
          }
          break;
      }
    } else if (anqing) {
      if (/^(firstAttack|wall|moat|approach)$/.test(state)) {
        wall(13,6);
        path(art,"M7 78q10-7 19 0t19 0 19 0 19 0","tour-aq-water");
      } else if (/^(settlements|guards|fields|flood)$/.test(state)) {
        const farmland=path(art,"M12 69l29-31h40L57 69zM25 69l28-31m-16 31 29-31m-18 31 28-31m-34 20h30","tour-liang-line");
        if(state==="flood")path(art,"M12 61q9-6 18 0t18 0 18 0 18 0","tour-aq-water");
        if(state==="guards" || state==="fields")move(scholar(state==="guards"?72:35,64,state==="guards"?"blue":"green"),[{opacity:0,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],{duration:650});
        move(farmland,[{opacity:.2},{opacity:1}],{duration:640});
      } else if (state==="porridge") {
        path(art,"M18 51h55Q67 71 57 73H33Q22 70 18 51zm4 1q22-11 47 0M33 76h24","tour-liang-book");
        move(path(art,"M38 43q-8-4-4-11m12 12q-7-5-3-14m12 14q-4-6-1-11"),[{opacity:0},{opacity:.8}],{duration:800});
      } else if(state==="shield") {
        scholar(49,77,"green");
        const shield=path(art,"M58 41l-9 5v11q4 8 9 11 6-4 9-11V46z","tour-liang-book");
        move(shield,[{transform:"translateY(9px)"},{transform:"translateY(0)"}],{duration:720,easing:"ease-out"});
      } else if (state==="shrine") {
        pavilion(12,8);
      } else if (/^(ruins|burial)$/.test(state)) {
        stele(34,6);
      } else if (/^(relief|family|townspeople|fourDays|next)$/.test(state)) {
        book(art,"translate(22 11) scale(.83)");
      }
    } else if (deed) {
      if (/^(plots|area|limits)$/.test(state)) {
        for(let i=0;i<4;i++) {
          const parcel=svg(art,"g",{transform:"translate("+(11+(i%2)*45)+" "+(17+Math.floor(i/2)*30)+")","data-parcel":i+1});
          path(parcel,"M4 3h35l-4 23H0z","tour-deed-parcel");
          path(parcel,"M8 8h22M6 15h24m-22 5h18","tour-liang-rule");
          move(parcel,[{opacity:.2},{opacity:1}],{duration:450,delay:i*90});
        }
      } else if (/^(discovery|recovered)$/.test(state)) {
        path(art,"M0 71 28 27 43 38 65 16 100 71z","tour-liang-stele");
        path(art,"M39 71V58q14-22 25 0v13z","tour-liang-ink");
        book(art,"translate(53 42) scale(.45)");
      } else if (/^(witnesses|signatures|reason|hiddenUnknown|eraClose)$/.test(state)) {
        book(art,"translate(30 11) scale(.78)");
      }
    } else if(beijing) {
      if (/^(store|pay|families)$/.test(state)) {
        wall(16,7);
        const supplies=svg(art,"g");
        if(state==="families"){
          scholar(7,77,"green").setAttribute("transform","scale(.73)");
          scholar(27,78,"red").setAttribute("transform","scale(.69)");
        } else {
          path(supplies,"M17 72q0-12 8-17h13q9 6 9 17zM44 72q0-15 7-22h14q8 8 9 22z","tour-liang-book");
        }
        move(supplies,[{opacity:.5,transform:"translateX(10px)"},{opacity:1,transform:"none"}],{duration:740});
      } else if (state==="roof") {
        path(art,"M4 56l28-15 29 15v19H4Zm37 20V62l29-17 28 17v14Z","tour-liang-wall");
        move(scholar(32,49,"green"),[{opacity:.15,transform:"scale(.59) translateY(10px)"},{opacity:1,transform:"scale(.59)"}],{duration:730});
        move(scholar(68,54,"red"),[{opacity:.15,transform:"scale(.58) translateY(8px)"},{opacity:1,transform:"scale(.58)"}],{duration:810,delay:120});
      } else if (state==="twoCourts") {
        scholar(24,75,"green");
        scholar(77,75,"red",-1);
        path(art,"M50 14v61","tour-liang-rule");
      } else if (/^(passFalls|stay|next)$/.test(state)) {
        wall(16,6);
      } else if(state==="memorial") {
        stele(34,10);
      } else if (/^(frontier|bulletin|redeemed)$/.test(state)) {
        book(art,"translate(22 12) scale(.82)");
      }
    } else if(longchang) {
      if (/^(caveHome|night|bush)$/.test(state)) {
        path(art,"M0 73 28 28 43 39 67 17 100 73z","tour-liang-stele");
        path(art,"M37 73V61q14-26 30 0v12z","tour-liang-ink");
        if(state==="night")svg(art,"circle",{cx:84,cy:17,r:6,class:"tour-lc-moon"});
        if(state==="bush")path(art,"M2 77l8-12m0 13 8-17m66 15 9-16m-3 17 9-12","tour-liang-line");
      } else if (/^(build|newHut|students|name|rebuild|next)$/.test(state)) {
        const building=svg(art,"g",{"data-stage-object":"hut"});
        path(building,"M6 41l32-26 37 25v30H6z","tour-liang-wall");
        path(building,"M29 69V47h16v22m13-15h9m-68 17h92","tour-liang-line");
        if(state==="build")move(building,[{opacity:.35,transform:"translateY(9px)"},{opacity:1,transform:"translateY(0)"}],{duration:900,easing:"ease-out"});
        if(state==="newHut")path(art,"M78 69V36m0 13 8-8M79 55l-8-10M86 71V25m0 10 8-8m-8 23 7-8","tour-liang-line");
      } else if (/^(visitors|travelers|burial)$/.test(state)) {
        const first=scholar(24,71,"green");
        const second=scholar(59,71,"red");
        move(first,[{opacity:.4,transform:"translateX(-19px)"},{opacity:1,transform:"none"}],{duration:870,easing:"ease-out"});
        move(second,[{opacity:.4,transform:"translateX(-15px) scale(.78)"},{opacity:1,transform:"scale(.78)"}],{duration:930,delay:135,easing:"ease-out"});
        if(state==="travelers" || state==="burial")scholar(89,71,"blue").setAttribute("transform","scale(.77)");
      } else if (/^(appeal|father|poem|question|reading|recollection|burialText)$/.test(state)) {
        book(art,"translate(22 12) scale(.8)");
      } else if (/^(carving|relic)$/.test(state)) {
        stele(35,8);
      }
    } else if (!opera && !xiangji && !yangJisheng && !taizhou && !haiRui && !zhangJuzheng && !geCheng && !xuGuangqi && !liaodong && !qinLiangyu && !lateMingCase) switch(state) {
      case "militia": case "zhang": {
        pavilion(32,2);
        scholar(33,77,"red");
        if(state==="militia") {
          const group=scholar(14,78,"green");
          move(group,[{opacity:.12,transform:"translateX(-12px)"},{opacity:1,transform:"translateX(0)"}],{duration:1200,easing:"ease-out"});
        }
        break;
      }
      case "familyHide": case "familyChoice": case "familyFarewell": case "twoSons": {
        if(state==="familyHide"||state==="familyChoice") {
          path(art,"M-8 77 18 26l23 30 16-39 39 60Z","tour-yu-hill");
        } else if (state==="familyFarewell") {
          path(art,"M4 19H97M8 19v57m25-57v56m23-56v56m28-56v56","tour-liang-rule");
        }
        const children=svg(art,"g");
        for(const [x,y] of [[66,37],[89,37]]) {
          const figure=svg(children,"g",{transform:"translate("+x+" "+y+") scale(.60)"});
          path(figure,"M0 15a8 8 0 1 0-1-16 8 8 0 0 0 1 16Zm-6 3 12-1 9 27h-24z","tour-liang-ink");
        }
        if(state!=="twoSons") {
          const mother=scholar(40,76,"red",state==="familyChoice" ? -1 : 1);
          if(state==="familyChoice") move(mother,[{transform:"translateX(0)"},{transform:"translateX(-18px)"}],{duration:1450,easing:"ease-in-out"});
        }
        break;
      }
      case "divination": case "riceShoes":
        path(art,"M-4 51h107v7H-4ZM3 59v17m93-17v17","tour-liang-line");
        if(state==="divination") {
          scholar(22,78,"green",1);
          book(art,"translate(41 22) scale(.59)");
        } else {
          grain(20,16);
          path(art,"M54 37q10 5 13-3l5-13h9l7 19v7H54Zm21 4 5-4","tour-liang-book");
        }
        break;
      case "teach":
        scholar(13,76,"green",1);
        scholar(82,76,"red",-1);
        book(art,"translate(34 35) scale(.54)");
        break;
      case "letter": case "refusals":
        foldedSheets(13,11);
        path(art,"M62 45l26-24 5 5-23 27-11 3Z","tour-liang-robe");
        break;
      case "forced":
        tracks(art,"M2 76H100");
        move(scholar(53,73,"green",1),[{transform:"translateX(-9px)"},{transform:"translateX(13px)"}],
          {duration:1800,easing:"ease-in-out"});
        break;
      case "caoE":
        wall(5,4);
        break;
      case "asked": case "school": case "todayTemple": case "lastTemple": case "fell": case "arrived":
        pavilion(9,3);
        break;
      case "bowl": case "answer": {
        const bowl=svg(art,"g");
        path(bowl,"M10 47h81q-7 29-41 30T10 47Z","tour-liang-book");
        path(bowl,"M10 47q40-16 81 0M33 80h36","tour-liang-line");
        if(state==="answer") move(bowl,[{opacity:1,transform:"translateX(0)"},{opacity:.48,transform:"translateX(9px)"}],
          {duration:1200,easing:"ease-out"});
        break;
      }
      case "liDied":
        path(art,"M9 20H98v57H9ZM24 20v56m17-56v56m17-56v56m17-56v56","tour-liang-rule");
        break;
      case "orchid": case "kept": {
        const picture=svg(art,"g",{transform:"translate(-8 13)"});
        const leaf=svg(picture,"image",{width:110,height:62,href:"assets/tour/sources/zheng-sixiao-orchid-osaka.webp",
          preserveAspectRatio:"xMidYMid meet"});
        move(leaf,[{clipPath:"inset(0 90% 0 0)"},{clipPath:"inset(0 0% 0 0)"}],{duration:1350,easing:"ease-out"});
        break;
      }
      case "jump": {
        const time=svg(art,"g",{transform:"translate(-4 8)"});
        tracks(time,"M7 41H100m-8-6 8 6-8 6");
        words(time,28,22,"1306","tour-liang-art-caption");
        words(time,76,66,"明末","tour-liang-art-caption");
        break;
      }
      case "well": case "box": {
        const well=svg(art,"g",{transform:"translate(6 1)"});
        path(well,"M5 52C5 36 83 36 83 52v20C83 88 5 88 5 72Z","tour-liang-stele");
        svg(well,"ellipse",{cx:44,cy:52,rx:39,ry:12,class:"tour-heart-well"});
        path(well,"M9 49V7h66v41M9 13h66M44 12v40","tour-liang-line");
        if (state==="box") {
          const lifted=svg(well,"g");
          heartBox(lifted,23,29).setAttribute("transform","translate(23 29) scale(.58)");
          move(lifted,[{opacity:0,transform:"translateY(22px)"},{opacity:1,transform:"translateY(-17px)"}],
            {duration:1350,easing:"ease-in-out"});
        }
        break;
      }
      case "opened": case "inscription": {
        heartBox(art,14,34);
        const sheet=svg(art,"g");
        book(sheet,"translate(33 9) scale(.69)");
        move(sheet,[{opacity:.2,transform:"translateY(12px)"},{opacity:1,transform:"translateY(-6px)"}],
          {duration:920,easing:"ease-out"});
        break;
      }
      case "colophon": case "copy":
        foldedSheets(8,8);
        break;
      case "present":
        scholar(18,75,"green",1);
        scholar(78,75,"red",-1);
        book(art,"translate(38 35) scale(.35)");
        break;
      case "print": {
        const press=svg(art,"g",{transform:"translate(13 0)"});
        path(press,"M7 59h67l12 10-12 6H7L0 69Z","tour-heart-chest");
        const sheet=svg(press,"g");
        book(sheet,"translate(12 2) scale(.77)");
        move(sheet,[{transform:"translateY(26px)",opacity:.6},{transform:"translateY(0)",opacity:1}],
          {duration:1250,easing:"ease-out"});
        break;
      }
      case "record":
        stele(34,4);
        break;
      case "unknown": {
        heartBox(art,12,32);
        words(art,75,22,"？","tour-liang-art-caption");
        break;
      }
      case "disputed": case "bearings": case "unroll": case "quePainting": case "huaPainting":
      case "peopleOnPaper": case "keptPainting": break;
      case "recruit": case "officer":
        pavilion(10,-3);
        scholar(73,79,"green",-1);
        break;
      case "caseHeld": case "workerBack":
        scholar(71,77,state==="workerBack" ? "green" : "grey",-1);
        book(art,"translate(4 29) scale(.57)");
        break;
      case "ancestral": case "gift":
        scholar(22,75,"green");
        scholar(79,75,"red",-1);
        book(art,"translate(38 36) scale(.37)");
        break;
      case "origins":
        scholar(63,77,"green");
        break;
      case "gateway": case "waters": case "upstream": {
        path(art,"M0 50q22-10 51 0t53 0v18q-23 9-53-1t-51 0z","tour-liang-water");
        if (state==="waters") {
          path(art,"M32 0h16q-2 31 32 48l-16 8Q29 32 32 0Z","tour-liang-water");
          tracks(art,"M40 3q-4 28 28 47t31 4");
        } else if(state==="gateway") {
          pavilion(17,-9);
          path(art,"M8 76h87","tour-liang-rule");
        } else {
          tracks(art,"M16 34q60 10 60 41m-7-6 7 6 6-7");
        }
        break;
      }
      case "wangDa": case "eZhou": case "court":
      case "detained": case "stayed": case "fuzhou":
        pavilion(13,-2);
        scholar(76,78,state==="court"||state==="fuzhou" ? "red" : "green",-1);
        break;
      case "battle": case "leftBoats": {
        path(art,"M2 73q15-5 32 0t32 0 36 0","tour-shi-waterline");
        const vessels=svg(art,"g");
        for (const [x,y] of [[0,0],[38,16]]) {
          const boat=svg(vessels,"g",{transform:"translate("+x+" "+y+")"});
          path(boat,"M4 51h58L51 62H16ZM32 48V15q15 14 20 33z","tour-liang-book");
        }
        if(state==="leftBoats") move(vessels,[{transform:"translate(0,0)"},{transform:"translate(8px,3px)"}],
          {duration:1300,easing:"ease-out"});
        break;
      }
      case "talks": case "archive": case "surrender":
        foldedSheets(5,12);
        if (state==="surrender") {
          path(art,"M59 60h36v15H59Zm6-1V48h24v11","tour-liang-robe");
        }
        break;
      case "soldiers": case "home": case "jingkou": {
        const walker=scholar(59,76,state==="soldiers" ? "red" : "green");
        tracks(art,"M2 78h94");
        move(walker,[{transform:"translateX(-8px)"},{transform:"translateX(8px)"}],{duration:1200,easing:"ease-in-out"});
        break;
      }
      case "afterJin": {
        path(art,"M0 8H105V47H0Z","tour-yu-north");
        path(art,"M0 47H105V84H0Z","tour-shi-song");
        path(art,"M0 46q13-5 25 0t25 0 25 0 30 0","tour-liang-rule");
        words(art,64,34,"蒙古","tour-liang-art-caption");
        words(art,64,70,"南宋","tour-liang-art-caption");
        break;
      }
      case "lostChengdu":
        hillFort(art,"translate(0 7)");
        path(art,"M77 28q-4-10 1-16m7 18q-4-10 1-15","tour-liang-rule");
        break;
      case "governor": case "wangJian":
        pavilion(13,-1);
        scholar(80,76,"green",-1);
        break;
      case "openHall":
        pavilion(7,2);
        move(scholar(15,78,"red",1),[{opacity:.2,transform:"translateX(-5px)"},{opacity:1,transform:"translateX(0)"}],{duration:1050,easing:"ease-out"});
        break;
      case "ranBrothers":
        scholar(24,75,"green",1);
        scholar(73,75,"red",-1);
        break;
      case "chalkMap":
        path(art,"M4 12H99V78H4Z","tour-yu-hill");
        tracks(art,"M9 60q15-18 25-7t22-10 37-21");
        tracks(art,"M16 32l11-12 10 12m27 27 10-13 11 12");
        break;
      case "suggestHill": case "hillEast": case "terrain": case "moveOnHill": {
        hillFort(art,"translate(4 -1)");
        path(art,"M2 75q30-9 49-5t54-7","tour-shi-waterline");
        if (state==="moveOnHill" || state==="suggestHill") {
          const slope=path(art,"M6 62q19 7 40-19","tour-liang-leader");
          slope.setAttribute("pathLength",100);
          move(slope,[{strokeDasharray:"0 100"},{strokeDasharray:"100 100"}],{duration:950,easing:"ease-out"});
          const walker=scholar(39,56,"red",1);
          move(walker,[{transform:"translate(-19px,14px) scale(.65)"},{transform:"translate(0,0) scale(.65)"}],{duration:1650,easing:"ease-in-out"});
        }
        break;
      }
      case "threeRivers": {
        const streams=svg(art,"g");
        for(const d of ["M55 5Q38 20 55 43t-1 36","M5 47q22-22 43-8","M100 27q-17-7-43 19"]) path(streams,d,"tour-shi-waterline");
        svg(streams,"circle",{cx:54,cy:46,r:5,class:"tour-liang-sun"});
        words(streams,55,14,"嘉陵","tour-liang-art-caption");
        words(streams,27,58,"涪","tour-liang-art-caption");
        words(streams,101,17,"渠","tour-liang-art-caption");
        break;
      }
      case "northernPass": case "dahuo": case "qingju":
        hillFort(art,"translate(0 6)");
        break;
      case "mountainNetwork":
        for(const [x,y] of [[0,6],[46,1],[12,44],[57,39]]) hillFort(art,"translate("+x+" "+y+") scale(.43)");
        break;
      case "field": case "unnamed": {
        const rows=svg(art,"g");
        path(rows,"M5 56h90l8 23H0Z","tour-yu-hill");
        for (const x of [15,31,49,67,85]) path(rows,"M"+x+" 57l-3 20","tour-liang-rule");
        move(scholar(72,62,"green",-1),[{transform:"rotate(0deg)"},{transform:"rotate(-7deg)"},{transform:"rotate(0deg)"}],{duration:1500,easing:"ease-in-out"});
        break;
      }
      case "storeGrain":
        pavilion(4,2);
        grain(16,45);
        grain(49,42);
        break;
      case "market":
        path(art,"M11 25h79l10 14H2Z","tour-liang-wall");
        path(art,"M10 41v31m81-31v31M12 59h78m-70 4v11m60-11v11");
        grain(21,25);
        scholar(77,77,"green",-1);
        break;
      case "yamen":
        path(art,"M6 11H98V74H6Zm17 12H82V60H23Zm21 9H62V50H44Z","tour-liang-rule");
        pavilion(12,15);
        break;
      case "conflict":
        scholar(24,75,"red",1);
        scholar(71,75,"green",-1);
        path(art,"M52 8V72","tour-liang-rule");
        break;
      case "recall1253": case "yuHui":
        book(art,"translate(14 9)");
        break;
      case "causeUnknown":
        path(art,"M8 65H96M22 39h45v26H22zM16 39l28-21 30 21","tour-liang-rule");
        path(art,"M24 64h70","tour-liang-line");
        break;
      case "nextSiege":
        hillFort(art,"translate(2 8)");
        break;
      case "shanyinHome":
        pavilion(10,5);
        scholar(76,76,"green",-1);
        break;
      case "huaiDivide":
        path(art,"M-4 13H97V49H-4Z","tour-shi-jin");
        path(art,"M-4 48H97V80H-4Z","tour-shi-song");
        path(art,"M-4 46q9-5 21 0t21 0t21 0t21 0t17-1","tour-shi-waterline");
        words(art,46,35,"金","tour-liang-art-caption");
        words(art,54,69,"南宋","tour-liang-art-caption");
        break;
      case "centralPlain":
        pavilion(12,7);
        path(art,"M6 78h89m-75-6h61","tour-liang-rule");
        break;
      case "northwest": {
        const route=path(art,"M83 68 22 21m0 14V21l15 4","tour-liang-line");
        route.setAttribute("pathLength","100");
        svg(art,"circle",{cx:83,cy:68,r:5,class:"tour-liang-sun"});
        move(route,[{strokeDasharray:"0 100"},{strokeDasharray:"100 100"}],{duration:1250,easing:"ease-out"});
        break;
      }
      case "staff":
        scholar(26,73,"red",1);
        scholar(79,73,"green",-1);
        book(art,"translate(36 29) scale(.44)");
        break;
      case "proposal":
        path(art,"M6 52H91m-10-7 10 7-10 7","tour-liang-leader");
        svg(art,"circle",{cx:12,cy:52,r:5,class:"tour-liang-ink"});
        svg(art,"circle",{cx:91,cy:52,r:5,class:"tour-liang-ink"});
        words(art,25,77,"陇右","tour-liang-art-caption");
        words(art,101,77,"长安","tour-liang-art-caption");
        break;
      case "reserve":
        grain(13,31);
        grain(52,40);
        break;
      case "flood": {
        pavilion(7,5);
        const flow=path(art,"M-8 49q13-5 27 0t27 0 27 0 27 0m-108 10q13-5 27 0t27 0 27 0 27 0m-108 10q13-5 27 0t27 0 27 0 27 0","tour-shi-waterline");
        move(flow,[{transform:"translate(-5px,4px)"},{transform:"translate(0,0)"},{transform:"translate(4px,-4px)"}],{duration:1800,easing:"ease-in-out"});
        break;
      }
      case "granary":
        pavilion(5,0);
        grain(9,44);
        grain(39,46);
        break;
      case "distribute":
        scholar(11,75,"green",1);
        scholar(84,75,"red",-1);
        move(grain(32,34),[{transform:"translate(-11px,-4px)"},{transform:"translate(13px,9px)"}],{duration:1600,easing:"ease-in-out"});
        break;
      case "recall": case "poem1210": case "shiErGrief":
        book(art,"translate(15 8)");
        break;
      case "shiErWish":
        path(art,"M58 65V13m-8 11 8-11 8 11","tour-liang-line");
        svg(art,"circle",{cx:58,cy:68,r:6,class:"tour-liang-sun"});
        path(art,"M20 45q9-5 19 0t19 0t19 0t19 0","tour-shi-waterline");
        words(art,88,22,"北","tour-liang-art-caption");
        break;
      case "familyRite": {
        path(art,"M21 57h67v5H21zM26 62v15m57-15v15","tour-liang-wall");
        path(art,"M48 55h15V42H48zM55 41V17m-6 24V25m12 16V25");
        const smoke=path(art,"M55 15q7-6 1-11M50 22q5-4 1-8M63 23q5-4 1-9","tour-liang-rule");
        move(smoke,[{opacity:.15,transform:"translateY(3px)"},{opacity:.6,transform:"translateY(0)"},{opacity:.25,transform:"translateY(-5px)"}],{duration:2300,easing:"ease-out"});
        break;
      }
      case "sonEdits":
        book(art,"translate(15 17)");
        path(art,"M46 51l37-40m-40 45l3-5m30-33 5 4","tour-liang-line");
        break;
      case "jiangzhouPrint": {
        path(art,"M14 52l57-8 19 8v13l-57 9-19-7Z","tour-liang-wall");
        const page=svg(art,"g");
        path(page,"M11 42l60-9 19 9v13l-57 9-22-8Z","tour-liang-book");
        path(page,"M24 41l42-5m-31 11 44-6m-31 11 36-6","tour-liang-rule");
        move(page,[{transform:"translateY(-14px)",opacity:.4},{transform:"translateY(0)",opacity:1}],{duration:1350,easing:"ease-out"});
        break;
      }
      case "eightyFive": case "lastVolume":
        foldedSheets(12,14);
        break;
      case "toHezhou":
        path(art,"M0 78l24-40 17 20L64 24l34 54Z","tour-liang-city");
        pavilion(23,22);
        break;
      case "capital": case "southeast": {
        const guide=svg(art,"g",{transform:"translate(-4 3)"});
        if(state==="southeast") path(guide,"M5 8H85V65H5Z","tour-liang-city");
        path(guide,"M15 25L77 60m-11-1 11 1-6-9","tour-liang-rule");
        svg(guide,"circle",{cx:15,cy:25,r:4,class:"tour-liang-ink"});
        svg(guide,"circle",{cx:77,cy:60,r:5,class:"tour-liang-sun"});
        words(guide,29,19,state==="capital"?"临安":"旧城","tour-liang-art-caption");
        words(guide,94,79,"沈园","tour-liang-art-caption");
        break;
      }
      case "temple":
        pavilion(20,-4);
        path(art,"M58 54V69m-4-4 4 4 4-4","tour-liang-rule");
        words(art,79,82,"园在寺南","tour-liang-art-caption");
        break;
      case "couple": case "parting": case "cup": {
        const separated=state==="parting";
        const first=scholar(28,76,"green",1);
        const second=scholar(77,76,"red",-1);
        if (separated) {
          path(art,"M52 8V76","tour-liang-rule");
          move(first,[{transform:"translateX(13px)"},{transform:"translateX(0)"}],{duration:1450,easing:"ease-out"});
          move(second,[{transform:"translateX(-13px)"},{transform:"translateX(0)"}],{duration:1450,easing:"ease-out"});
        }
        if (state==="cup") {
          const cup=path(art,"M38 50h18q-2 10-9 10t-9-10Zm1 13h17","tour-liang-book");
          move(cup,[{opacity:0,transform:"translate(23px,-7px)"},{opacity:1,offset:.27},{opacity:1,transform:"translate(0,0)"}],{duration:1650,easing:"ease-in-out"});
        }
        break;
      }
      case "wall": case "wallAgain":
        wall(13,9);
        break;
      case "differentYears":
        path(panel,"M165 46V111","tour-liang-rule");
        break;
      case "return1192": case "changedGate":
        pavilion(10,8);
        if (state==="return1192") scholar(69,80,"green",-1);
        else path(art,"M47 74V53h20v21m-10-21v21","tour-liang-wall");
        break;
      case "engraving": {
        stele(35,6);
        const lines=path(art,"M48 30v20m11-20v15","tour-liang-etching");
        lines.setAttribute("pathLength",100);
        move(lines,[{strokeDashoffset:100},{strokeDashoffset:0}],{duration:1500,easing:"ease-out"});
        break;
      }
      case "bridge": case "reflection": {
        const water=gardenBridge();
        if (state==="reflection") {
          const shadow=path(water,"M49 69q-4-4-2-11t4-8q6-1 7 9t7 10z","tour-liang-reflection");
          const ripple=path(water,"M37 69q17 8 40 0m-35 7q13 5 28 0","tour-liang-rule");
          move(shadow,[{opacity:.5},{opacity:0}],{duration:2400,easing:"ease-out"});
          move(ripple,[{opacity:.1,transform:"translateY(-2px)"},{opacity:.55},{opacity:.3,transform:"translateY(2px)"}],{duration:2450,easing:"ease-in-out"});
        }
        break;
      }
      case "willow":
        path(art,"M10 77Q44 71 90 77M48 75q4-25 1-45T62 4M47 33Q28 21 10 38l1 23m34-22Q66 25 94 31l5 33M46 33Q19 8 13 29l4 33M52 22Q66 8 85 24l7 30");
        scholar(79,78,"green",-1);
        break;
      case "opera":
        path(art,"M3 8h99M9 8v69h85V8","tour-liang-line");
        path(art,"M9 8h26Q27 29 16 42L9 57ZM94 8H70q7 21 18 34l6 15Z","tour-liang-curtain");
        move(scholar(59,76,"red",-1),[{opacity:0,transform:"translateX(8px)"},{opacity:1,transform:"translateX(0)"}],{duration:900,easing:"ease-out"});
        break;
      case "visit":
        pavilion(9,9);
        path(art,"M8 79H91","tour-liang-rule");
        break;
      case "zhu": case "liang":
        book(art,"translate(24 24) scale(.8)");
        scholar(22,71,state==="zhu"?"red":"green",1);
        break;
      case "classmates":
        scholar(20,71,"red",1);
        scholar(76,71,"green",-1);
        book(art,"translate(30 28) scale(.48)");
        break;
      case "west":
        pavilion(0,24);
        path(art,"M96 23H16l8-7m-8 7 8 7");
        words(art,96,17,"县城","tour-liang-art-caption");
        break;
      case "record": case "inscription": case "stone":
        stele(28,6);
        break;
      case "comparison":
        stele(-112,10);
        path(art,"M-63 9V74","tour-liang-rule");
        butterfly(74,53,"red");
        break;
      case "farewell": {
        path(art,"M0 73Q48 42 96 73M0 80Q48 49 96 80M6 71v7m19-15v7m47-7v7m18 1v7");
        const first=scholar(81,66,"red",1);
        const second=scholar(56,59,"green",1);
        move(first,[{transform:"translate(-38px,6px)",offset:0},{transform:"translate(-21px,-6px)",offset:.55},{transform:"translate(0,0)",offset:1}],{duration:2750,easing:"ease-in-out"});
        move(second,[{transform:"translate(-40px,6px)",offset:0},{transform:"translate(-19px,-2px)",offset:.55},{transform:"translate(0,0)",offset:1}],{delay:260,duration:2750,easing:"ease-in-out"});
        break;
      }
      case "balcony":
        pavilion(10,8);
        scholar(28,80,"red",1);
        scholar(76,80,"green",-1);
        break;
      case "butterflies": {
        const first=butterfly(67,26,"red");
        const second=butterfly(90,53,"green");
        const flight=[{transform:"translate(-61px,21px)",opacity:0},{opacity:1,offset:.23},{transform:"translate(0,0)",opacity:1}];
        move(first,flight,{duration:2000,easing:"ease-out"});
        move(second,flight,{duration:2250,delay:160,easing:"ease-out"});
        break;
      }
      case "birds":
        move(bird(66,27),[{transform:"translate(-37px,22px)"},{transform:"translate(0,0)"}],{duration:1750,easing:"ease-out"});
        move(bird(83,52),[{transform:"translate(-42px,17px)"},{transform:"translate(0,0)"}],{duration:1950,delay:160,easing:"ease-out"});
        break;
      case "yueStage": case "sichuanStage": case "park": case "garden":
        pavilion(6,4);
        path(art,"M2 77h93m-80 5h56","tour-liang-rule");
        break;
      default:
        book(art,"translate(9 7)");
    }

    move(panel,[{opacity:0},{opacity:1}],{duration:330,easing:"ease-out"});
    return {
      remove() {
        for (const effect of motions) effect.cancel();
        drawing.remove();
      },
      advance() {
        const time=clock();
        if (time != null) for (const effect of motions) effect.currentTime=Math.max(0,time);
      },
      pending() {
        const time=clock();
        return time != null && motions.some(animation => {
          const end=animation.effect.getComputedTiming().endTime;
          return Number.isFinite(end) && time<end;
        });
      },
      position(project,width,height,occupied,topInset,bottomInset) {
        const [x,y]=project(site.coords);
        const taizhouRoute=taizhou && /^(reserve|raid|wait|reinforce|helpers|provisions|meal|rescue|food)$/.test(state);
        const haiCareer=haiRui && /^(home|teach|county|relay|report)$/.test(state);
        const compactCourt=haiRui || zhangJuzheng || geCheng || xuGuangqi || liaodong || qinLiangyu || lateMingCase;
        const pairedReports=geCheng && ["sun","cao","dispersal"].includes(state);
        const courtFull=compactCourt && parent.closest(".tour-stage")?.dataset.overview==="true";
        const narrowApproaches=theme==="chongzhen" && state==="missing";
        const compactPanel = theme==="liang-city" || theme==="shangganling" || theme==="tang-feifan" || theme==="duguima" || theme==="canal-forest" || theme==="yu-min" || theme==="jiao-yulou" || theme==="yu-you-ren" || theme==="yuan-longping" || theme==="third-front" || theme==="guo-yonghuai" || theme==="tangshan-earthquake" || theme==="liu-gaokao" || theme==="chen-typesetting" || theme==="rural-teacher" || theme==="wang-shunyou" || theme==="kaishan-island" || theme==="huang-xuhua" || theme==="nan-rendong" || theme==="wang-wei" || theme==="sun-zhigang" || theme==="jia-yi" || theme==="tiying" || theme==="nanyuan" ? 265 : theme==="yang-qiu" ? 280 : theme==="taierzhuang" || theme==="nanqiao" || theme==="jingyu" || theme==="zizhong" || theme==="langya" || theme==="henan-famine" || theme==="zuo-quan" || theme==="jizhong" || theme==="dai-anlan" || theme==="chang-shuhong" || theme==="wen-yiduo" || theme==="liu-hulan" || theme==="dong-cart" || theme==="jiang-letter" || theme==="abing-record" || theme==="qian-letter" || theme==="tomb-keepers" ? 267 : narrowApproaches ? 242 : haiCareer || courtFull || pairedReports ? 248 : taizhouRoute ? 263 : gallery ? 300 :
          stableLayout || /^(bayan|zheng-sixiao|xie-fangde|dou-e|deng-letter)$/.test(theme) ? 284 : 326;
        const panelLimit=width<480 ? compactPanel : taizhouRoute ? 320 : xiangji || taizhou ? 390 : 350;
        const size=Math.min(width-20,panelLimit,Math.max(188,(height-160)*2.6));
        const h=size*panelHeight/340;
        const protectedPins=clearPoints.map(project).filter(([px,py])=>px>=0&&px<=width&&py>=0&&py<=height);
        const bottom=bottomInset ?? height-36;
        const minTop=Math.max(compactCourt && width<480 ? 69 : 45,topInset ?? 0);
        const leftEdge=compactCourt && width<480 ? 22 : 10;
        const maxLeft=width-size-10;
        const box=(left,top)=>[left,top,left+size,top+h];
        const fits=([left,top,right,base])=>base<=bottom && occupied.every(([l,t,r,b])=>right<=l||left>=r||base<=t||top>=b) &&
          (!stableLayout || !visual.locate || x<left-13 || x>right+13 || y<top-13 || y>base+13) &&
          protectedPins.every(([px,py])=>px<left-14||px>right+14||py<top-14||py>base+14);
        const nearX=Math.max(leftEdge,Math.min(maxLeft,x-size/2));
        const candidates=[box(leftEdge,minTop),box(nearX,minTop),box(maxLeft,minTop),
          box(leftEdge,minTop+32),box(maxLeft,minTop+32),
          box(leftEdge,Math.max(minTop,bottom-h-8)),box(maxLeft,Math.max(minTop,bottom-h-8))];
        if (pairedReports && width<480) candidates.unshift(box(leftEdge,Math.max(minTop,y+31)));
        if (deed && state==="date") candidates.unshift(box(10,Math.max(minTop,bottom-h-29)));
        if (protectedPins.length) {
          // Preserve route endpoints on a narrow map by giving the inset a smaller footprint when needed.
          const small=Math.min(size,216);
          const smallHeight=small*panelHeight/340;
          const rightEdge=width-small-10;
          const low=Math.max(minTop,bottom-smallHeight-8);
          const slots=[minTop,minTop+32,low,...protectedPins.map(([,py])=>Math.max(minTop,py+17))];
          for(const top of slots){
            for(const left of [leftEdge,rightEdge]){
              candidates.push([left,top,left+small,top+smallHeight]);
            }
          }
        }
        if ((theme==="third-front" || theme==="guo-yonghuai" || theme==="tangshan-earthquake" || theme==="liu-gaokao" || theme==="chen-typesetting" || theme==="rural-teacher" || theme==="wang-shunyou" || theme==="kaishan-island" || theme==="huang-xuhua" || theme==="nan-rendong" || theme==="wang-wei" || theme==="sun-zhigang" || theme==="jia-yi" || theme==="tiying" || theme==="nanyuan") && width<480 && protectedPins.length) {
          const w=Math.min(size,188);
          const h=w*panelHeight/340;
          const limit=width-w-10;
          const xSlots=[leftEdge,limit,...protectedPins.flatMap(([px])=>[px-w-15,px+15])]
            .filter(left=>left>=leftEdge&&left<=limit);
          const ySlots=[minTop,bottom-h-8,...protectedPins.flatMap(([,py])=>[py-h-15,py+15])]
            .filter(top=>top>=minTop);
          for(const top of ySlots){
            for(const left of xSlots)candidates.push([left,top,left+w,top+h]);
          }
        }
        const bounds=candidates.find(fits) ?? candidates[0];
        const [left,top,right,base]=bounds;
        panel.setAttribute("x",left);
        panel.setAttribute("y",top);
        panel.setAttribute("width",right-left);
        panel.setAttribute("height",base-top);
        if (stableLayout) panel.removeAttribute("visibility");
        occupied.push(bounds);
        const hideAnchor=visual.locate===false || x<0 || x>width+14 || y<0 || y>height;
        ring.setAttribute("visibility",hideAnchor?"hidden":"visible");
        leader.setAttribute("visibility",hideAnchor?"hidden":"visible");
        ring.setAttribute("cx",x);
        ring.setAttribute("cy",y);
        const elbow=Math.max(left+12,Math.min(right-12,x));
        const edge=y>=base ? base : top;
        leader.setAttribute("d","M"+elbow+" "+edge+"L"+elbow+" "+((edge+y)/2)+"L"+x+" "+y);
        if (bearing) {
          const head=Math.max(14,x-74);
          bearing.setAttribute("visibility",hideAnchor || head>=x-13?"hidden":"visible");
          bearing.setAttribute("d","M"+(x-13)+" "+y+"H"+head+"m8-5-8 5 8 5");
        }
      },
    };
  };
})();
