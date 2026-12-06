// One-based frame numbers on the main timeline. Map labels use the locations
// already in each scene, including approximate historical anchors.
const profile=(name,role,summary)=>({name,role,summary});
const pin=(beat,place,symbol,cue,title,detail,fallback=900)=>({type:"focus",beat,place,symbol,cue,title,detail,fallback});
const scene=(source,text,people,actions,before)=>({
  narration:{text,before},people,actions,sources:Array.isArray(source[0])?source:[source],
});

export const peoplePlacements={
  "emotion-v4-li-mu":{1:scene(
    ["《史记》卷八十一 · 李牧","https://zh.wikisource.org/zh-hans/史記/卷081#李牧"],
    "《史记》记下了代地和雁门的守边人。敌人来时，他们先退入堡寨。这办法实行了几年，边地没有遭受大的损失。",
    [profile("代地与雁门的守边人","赵国边地军民","敌人来犯时先往堡寨退去。史书写的是代地与雁门的守边安排，各户姓名和去向已难追查。")],
    [pin("yanmen-border-households","yanmen","fort","先退入堡寨","雁门 · 边地军民退入堡寨","代地与雁门的守边办法")],
  )},
  "civilian-qin-family-letter":{2:scene(
    ["湖北省政府 · 云梦秦汉简牍与黑夫家书","https://www.hubei.gov.cn/zwgk/hbyw/hbywqb/202411/t20241108_5405202.shtml"],
    "收信人是他们的哥哥衷。兄弟俩托他问候母亲，也请家里寄夏衣或钱。家书留了下来，衷有没有回信，已经无从知道。",
    [profile("衷与家中母亲","安陆人 · 秦军士卒的家属","衷是黑夫和惊的哥哥，木牍写给他。兄弟把问候和寄衣的请求托给家里，现存木牍没有他们的回信。")],
    [pin("qin-brother-letter","anlu","letter","哥哥衷","安陆 · 寄给兄长衷","家书问母亲，也托家里寄夏衣")],
  )},
  "return-li-ling-su-wu":{4:scene(
    ["《汉书》卷五十四 · 苏武传","https://zh.wikisource.org/zh-hant/漢書/卷054#建子_武"],
    "苏武能归来，随行吏员常惠也出了力。他夜里见到后来出使的汉使，告知苏武还活着。常惠也回到汉朝，后来做了中郎。",
    [profile("常惠","苏武使团的随行吏员","和苏武一同被留在匈奴，两人分开安置。他后来夜见汉使通报消息，随苏武回汉后获任中郎。")],
    [pin("chang-hui-message","court","letter","夜里见到","匈奴境内 · 常惠夜见汉使","单于庭为示意，见面地点未详")],
    "前81年",
  )},
  "emotion-exp-geng-gong":{3:scene(
    ["《后汉书》卷十九 · 耿恭传","https://zh.wikisource.org/zh-hant/後漢書/卷19"],
    "在玉门关接应的是中郎将郑众。他替归来的士卒安排沐浴、换衣，又上书说他们怎样守住了城。",
    [profile("郑众","在玉门关接应的中郎将","帮归来的十三人洗沐、更换衣物，也向朝廷上书记录孤城防守。")],
    [pin("yumen-zheng-zhong","yumen","person","在玉门关接应","玉门关 · 郑众接应归来的士卒","安排沐浴换衣，随后上书")],
  )},
  "guard-early-zu-ti":{1:scene(
    ["《晋书》祖逖传 · 识典古籍","https://www.shidianguji.com/zh/book/HY2499/chapter/1mb9ktg3splb8"],
    "随祖逖南逃的有亲族和乡里人。老人和病人能坐车马，药物、衣粮由大家分用。他们走到了淮泗一带，后来各家去了哪里，史书没有逐一写下来。",
    [profile("随祖逖南下的乡里人","西晋末年的逃难者","从北方南下，到淮泗一带。路上给老人和病人让车马，同行者分用药物、衣粮。")],
    [pin("zuti-people-huaisi","huaisi","person","走到了淮泗","淮泗 · 亲族与乡里人同行","路上分用药物、衣粮")],
  )},
  "civilian-jin-changan-fathers":{1:scene(
    ["《宋书》卷六十一 · 刘义真传","https://zh.wikisource.org/wiki/宋書_(四庫全書本)/卷061"],
    "来挽留的是三秦父老。还有一些人本住在陇上，流落到关中，盼借机回乡。晋军后来撤走了，史书没有写这些人是否成行。",
    [profile("三秦父老","关中居民","刘裕将离开长安时，他们到门前挽留。刘裕把次子留在长安，驻军次年撤离。"),
     profile("寄居关中的陇上人","流离的居民","希望借东晋取得长安的机会回乡。史书记下了这个愿望，未交代他们有没有到家。")],
    [pin("changan-fathers-petition","event","person","来挽留的是三秦父老","长安 · 父老挽留刘裕","寄居关中的陇上人盼回乡")],
  )},
  "city-changshan-link":{1:scene(
    ["《新唐书》卷一九二 · 张巡传","https://zh.wikisource.org/zh-hant/新唐書/卷192#張巡"],
    "《新唐书》还记了一位帮军中缝补的人，张巡的姐姐，大家叫她陆家姑。她比张巡更早遇害。史书留下的只有这个称呼。",
    [],[pin("suiyang-sewing-woman","suiyang","person","大家叫她陆家姑","睢阳 · 陆家姑","张巡的姐姐，在军中替人缝补")],
  )},
  "emotion-middle-fan-estate":{1:scene(
    ["钱公辅《义田记》 · 《古文观止》影印","https://upload.wikimedia.org/wikipedia/commons/5/52/SSID-12499056_%E5%8F%A4%E6%9B%B8%E8%A7%80%E6%AD%A2_%E5%8D%B73.pdf#page=146"],
    "《义田记》写到在苏州聚居的范氏族人。义田用田租供米，婚嫁和丧事也可按规矩领钱。范仲淹去世后，子孙继续经营。",
    [profile("苏州范氏受助族人","靠义田接济的家户","按人口领米，婚嫁和丧事也有定额。钱公辅记下了各项用度，未逐户写下姓名。")],
    [pin("fan-estate-grain","event","grain","田租供米","苏州 · 义田以田租供米","族中婚嫁和丧事有定额")],
  )},
  "return-yue-fei-withdrawal":{3:scene(
    ["《宋史》卷三六五 · 岳飞传","https://zh.wikisource.org/zh-hans/宋史/卷365#岳飞"],
    "拦路的人曾用粮草迎接宋军，怕宋军一走就要被追究。有些人随军南下。史书写了岳飞请拨汉水一带的闲田，各家后来住到哪里，仍查不清。",
    [profile("拦路求助的百姓","给宋军送过粮的居民","宋军撤退时，他们担心遭追究。有些人随军南下，岳飞上奏请求拨田。史书没有逐户说明去向。")],
    [pin("yue-migrant-families","hanshui","house","请拨汉水一带","汉水一带 · 奏请拨田安置","愿意南迁的居民随宋军走")],
  )},
  "guard-medieval-yashan":{3:scene(
    ["《宋史》卷四十七 · 瀛国公、二王纪","https://zh.wikisource.org/zh-hans/宋史/卷047"],
    "史书记下，船上除了士卒，也有跟着朝廷南下的百姓。战后有人随张世杰乘船离开。随船百姓里谁逃了出去，谁没能回来，史书没有逐一记载。",
    [profile("随宋廷南下的士卒与百姓","崖山船上的人","他们随宋廷退到崖山，和船上的人一起经历断水。史书记了船队的结局，难以据此追寻各人的去向。")],
    [pin("yashan-people-aboard","yashan","boat","南下的百姓","崖山船阵 · 士卒与随行百姓","个人去向多无记载")],
  )},
  "emotion-ed-huang-daopo":{1:scene(
    ["陶宗仪《南村辍耕录》卷二十四 · 黄道婆","https://zh.wikisource.org/zh-hans/輟耕錄/卷24#黄道婆"],
    "在乌泥泾学纺织的，还有当地的妇女。她们把配色和织花样的办法带回各家。织好的花被和带子，后来有人卖到了外郡。",
    [profile("乌泥泾的学织妇女","当地织户","她们跟黄道婆学纺织。元代记录写下地方织物销往外地，学艺妇女的姓名没有一一留下。")],
    [pin("wunijing-women-weave","event","loom","当地的妇女","乌泥泾 · 乡间妇女学纺织","手艺后来进入各家生计")],
  )},
  "emotion-fl-pan-jixun":{1:scene(
    ["潘季驯《河防一览》卷一 · 识典古籍","https://www.shidianguji.com/zh/book/NGJ89241199902173069092/chapter/1lvhxmhmuf2fn"],
    "治河还靠沿河的民夫出力。用过多少工、多少材料，后来都要登记。河防记录说得清这些事，能查到的河工姓名却很少。",
    [profile("沿河民夫","治河工程的工役","河防敕令要求登记用过的民夫和材料。住在沿河的人，也得等河工完成后再看田地和住处怎样恢复。")],
    [pin("xupei-river-workers","event","water","沿河的民夫","徐沛一带 · 治河民夫","河防记录保存了登记工役的要求")],
  )},
  "civilian-ming-suzhou-five":{2:scene(
    [["《明史》卷二四五 · 周顺昌传","https://zh.wikisource.org/zh-hans/明史/卷245#周顺昌"],
     ["《明史拟稿》卷三 · 朱祖文料理后事","https://www.shidianguji.com/book/CADAL02031377/chapter/1l6wjf06959fu"]],
    "来送粥和汤药的，是生员朱祖文。后来官府追缴所谓赃款，他又向别人借钱。周顺昌死后，他回到京师料理后事。苏州那天为周顺昌请命的人里，车夫周文元后来被处死，葬在五人墓。",
    [profile("朱祖文","明末生员","到京师给狱中的周顺昌送粥和药，为追缴款项奔走。周顺昌死后，又回到京师料理后事。"),
     profile("周文元","周顺昌的车夫","苏州请命之后，被列为五名被处死的市民之一。姓名留在五人墓碑记里。")],
    [pin("zhu-zuwen-prison-care","beijing","bowl","是生员朱祖文","北京 · 朱祖文送粥和汤药","事后还为追缴的款项借钱"),
     pin("suzhou-coachman-zhou","suzhou","person","车夫周文元","苏州 · 周文元","五位被处死的市民之一",2200)],
  )},
  "emotion-ming-xu-jingwen":{1:scene(
    ["《徐霞客游记》楚游日记 · 湘江遇盗","https://zh.wikisource.org/zh-hans/徐霞客遊記/楚遊日記"],
    "静闻是和徐霞客一起远行的僧人。在湘江遇盗后，他脱下衣服给徐霞客御寒。静闻后来在途中去世，徐霞客把他的遗骨送到了鸡足山。",
    [profile("静闻","随徐霞客远游的僧人","湘江遇盗后脱衣帮助同伴，后来在途中病逝。徐霞客把他的遗骨送往鸡足山安葬。")],
    [pin("jingwen-burial","event","person","他的遗骨送到了鸡足山","鸡足山 · 徐霞客送葬静闻","湘江遇险时，静闻曾脱衣相助")],
  )},
  "emotion-exp-jiangyin":{1:scene(
    [["无锡档案史志馆 · 江阴守城","https://daj.wuxi.gov.cn/doc/2009/02/17/2425257.shtml"],
     ["《明末忠烈纪实》卷十六 · 江阴失守","https://www.shidianguji.com/book/NGJ892411999030871153867/chapter/1lqen2jbun19m"]],
    "站出来的还有江阴读书人许用。他和乡人聚在明伦堂，商议拒绝剃发令。据《明末忠烈纪实》，江阴城破后，许用也死在城里。",
    [profile("许用","江阴生员","与乡里诸生在明伦堂聚集，反对剃发。据《明末忠烈纪实》，他在城破后死难。")],
    [pin("jiangyin-xu-yong","jiangyin","person","读书人许用","江阴城内 · 许用等人聚集","明伦堂是地方记事中的聚集处")],
  )},
  "emotion-hero-guan-chen":{1:scene(
    ["《清史稿》卷三七二 · 关天培传","https://zh.wikisource.org/zh-hans/清史稿/卷372#關天培"],
    "带官印回来的是随从孙长庆。关天培在炮台把印交给他。他交了印，又折回虎门寻找，最后背出了关天培的遗体。",
    [profile("孙长庆","关天培的随从","炮台失守前受托带走官印，缴印后又折回战场寻找，背出了关天培的遗体。")],
    [pin("humen-sun-changqing","event","book","又折回虎门","虎门 · 孙长庆折回炮台","交还官印后又回去找人")],
  )},
  "emotion-hero-lin-juemin":{4:scene(
    ["《人民日报》1959年6月9日 · 林仲新捐出两件绝笔","https://cn.govopendata.com/renminribao/1959/06/09/6/"],
    "这封信是写给妻子陈意映的。她后来生下小儿子林仲新，父子俩始终没有见过面。两件绝笔由家人保存下来。",
    [profile("陈意映","林觉民的妻子","《与妻书》所写的家事落在她和孩子身上。起义失败后，寄给她的信辗转回到福州。"),
     profile("林仲新","林觉民、陈意映的小儿子","他出生时父亲已经遇害。1959年将留下的两件绝笔捐给福建博物馆收藏。")],
    [pin("lin-letter-back-home","fuzhou","letter","写给妻子陈意映","福州 · 写给陈意映的家书","小儿子林仲新后来捐出绝笔")],
  )},
  "emotion-horizon-palace-relics":{1:scene(
    ["故宫博物院 · 那志良《典守故宫国宝七十年》","https://www.dpm.org.cn/learing_detail/225757.html"],
    "押运、点收文物的，有故宫员工那志良。文物迁到台湾后，他也在那里继续工作。他后来把亲历的南迁写成了回忆录。",
    [profile("那志良","参与文物南迁的故宫员工","他在故宫从事文物保管，参加文物迁运，后来在台湾继续工作。回忆录记录这段往事。")],
    [pin("na-zhiliang-cargo","start","chest","有故宫员工那志良","北平故宫 · 从装箱启运开始","那志良参与文物的迁运和保管")],
  )},
  "emotion-v3-xinan-lianda":{2:scene(
    ["清华校友总会 · 史际平据旅行团成员日记重走旧路","https://www.tsinghua.org.cn/info/1954/15371.htm"],
    "写日记的学生里，有杨式德。船靠到清水潭时，他记下了沿途见闻。同学史国衡也走了这趟路。多年后，两家后人带着日记重走旧路。",
    [profile("杨式德","湘黔滇旅行团的学生","1938年行旅日记记下在清水潭停船和当地人的谈话。后人参考日记重走这段路。"),
     profile("史国衡","同团学生","与杨式德同走去昆明的路。多年后，两家后人一起沿父辈的行程重访。")],
    [pin("lianda-student-diary","changsha","book","有杨式德","长沙出发 · 杨式德记下沿途见闻","清水潭见闻见当年日记")],
  )},
  "emotion-folk-lisbon-maru":{
    1:scene(
      ["浙江省档案馆 · 东极乡救护档案","https://www.zjda.gov.cn/art/2024/10/21/art_1402546_58924021.html"],
      "庙子湖的沈万寿、吴其生招呼渔民出船。在青浜，赵筱如、唐品根也动员乡亲下海。",
      [profile("沈万寿、吴其生","庙子湖救援的组织者","东极乡后来报送的档案记下两人的姓名。获救者上岸后，分住在岛上居民家里。"),
       profile("赵筱如、唐品根","青浜救援的组织者","动员当地渔民出船。上岸的战俘有人被安置在天后宫。")],
      [pin("lisbon-miaozihu-organizers","miaozihu","boat","沈万寿、吴其生","庙子湖 · 沈万寿、吴其生","招呼当地渔民出船救人"),
       pin("lisbon-qingbang-organizers","qingbang","boat","赵筱如、唐品根","青浜 · 赵筱如、唐品根","动员岛上乡亲下海救人",2300)],
    ),
    2:scene(
      ["方励《里斯本丸号的历史回响》 · 《人民日报》","https://paper.people.com.cn/rmrb/pad/content/202507/11/content_30086860.html"],
      "出船的人里还有年轻渔民林阿根。很多年以后，他把自己怎样划着小船接人的经历讲给摄制组。",
      [profile("林阿根","参加营救的年轻渔民","跟乡亲驾小船救助战俘。多年后接受采访，讲述当年怎样在水上救人。")],
      [pin("lisbon-lin-agen","dongji","boat","年轻渔民林阿根","东极 · 林阿根出船救人","晚年向摄制组讲述营救经历")],
    ),
    3:scene(
      ["浙江省档案馆 · 获救者到郭巨后的照片","https://www.zjda.gov.cn/art/2024/10/21/art_1402546_58924021.html"],
      "被藏下来的三个人叫伊文斯、詹姆斯顿和法伦斯。参加接应的缪凯运在郭巨和他们合了影。",
      [profile("缪凯运","参与营救的人","档案有他和三名战俘在宁波郭巨的合照。"),
       profile("伊文斯、詹姆斯顿、法伦斯","获救的三名英国战俘","藏过搜捕，辗转经郭巨抵达重庆，后来通过电台讲述获救经过。")],
      [pin("lisbon-guoju-portrait","guoju","person","缪凯运","宁波郭巨 · 缪凯运与获救者","档案保留了接应后的合照")],
    ),
  },
  "civilian-modern-dachen":{1:scene(
    ["国家文化记忆库 · 大陈居民抵台影像","https://tcmb.culture.tw/zh-tw/detail?id=753711&indexCode=Culture_Media"],
    "从大陈坐船来的是一个个家庭。有人把祖先牌位带在行李里。到基隆领了物资以后，他们先住临时住处，再陆续分到各地的新村。",
    [profile("从大陈离岛的家庭","迁居的岛民","馆藏影像可见居民抵达基隆后领物资、换乘车辆。住进新村以前，有人先安顿在临时房屋里。")],
    [pin("dachen-families-arrive","end","house","到基隆领了物资","基隆 · 家庭下船后领取物资","后来分往台湾各地的新村")],
  )},
  "emotion-modern-deng-jiaxian":{1:scene(
    ["中国科学院转载《光明日报》 · 许鹿希的回忆","https://www.cas.cn/cm/202405/t20240521_5015311.shtml"],
    "邓稼先的妻子叫许鹿希。往事后来也是由她讲给人听的。她还记得，邓稼先病重后，仍在北京的病房里伏着写信。",
    [profile("许鹿希","邓稼先的妻子","后来接受采访，回忆丈夫在北京住院期间仍继续写信。公开回忆也留下了家属对这段日子的见证。")],
    [pin("deng-family-witness","beijing","letter","在北京的病房","北京 · 许鹿希回忆病房写信","家属所见的邓稼先晚年")],
  )},
  "emotion-v4-veterans-return":{1:scene(
    [["江苏广电 · 王灿金返乡记","https://www.ourjiangsu.com/a/20171217/1513491984724.shtml"],
     ["常州市台办 · 周纯娟回忆返乡","https://tb.changzhou.gov.cn/html/twsw/2017/IJQCBMHA_0926/8647.html"]],
    "王灿金原是武进人，当过兵，1949年随部队去了台湾。1988年回到常州，第二天一早又赶回老家。较早返乡的还有常州人周纯娟。她从香港回来，后来还在当地讲那一次探亲。",
    [profile("王灿金","从台湾归来的武进老兵","1988年1月26日到常州市区，住了一夜，次日回到离开多年的乡里。"),
     profile("周纯娟","在台湾生活的常州人","年轻时在武进读护校，随后赴台。1987年11月第一次经香港回乡，以后多次往返，也讲过这段经历。")],
    [pin("veterans-wang-homecoming","event","house","又赶回老家","常州武进 · 王灿金返乡","1988年抵达常州后的第二天"),
     pin("veterans-zhou-homecoming","event","person","常州人周纯娟","常州 · 周纯娟返乡","1987年首次经香港回乡",2500)],
  )},
  "emotion-folk-zhang-guimei":{2:scene(
    ["云南网 · 华坪女高首届学生的去向","https://m.yunnan.cn/system/2020/09/02/030935636.shtml"],
    "周云丽和姐姐周云翠，都是华坪女高的首届学生。后来姐姐到文山州马关县教书，妹妹回到华坪女高教数学。",
    [profile("周云丽","首届学生，后来回母校任教","2015年大学毕业后回到华坪女高教数学。"),
     profile("周云翠","周云丽的姐姐","与妹妹同是首届学生，后来到文山州马关县的小学任教。")],
    [pin("huaping-zhou-sisters","school","book","首届学生","华坪女高 · 周云丽和周云翠","毕业后姐妹分别到两地任教")],
  )},
};
