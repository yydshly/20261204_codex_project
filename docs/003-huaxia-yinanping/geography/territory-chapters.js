/* Each map is a dated reconstruction. The date on the chapter is the historical
   turning point; map years deliberately bracket it when no event-day map exists. */
(() => {
  const polities = {
    "Qin": ["秦国", "#b26c45"], "Qin Dynasty": ["秦朝", "#b26c45"], "Chu": ["楚", "#4e897a"],
    "Zhao": ["赵", "#8e83a1"], "Wei": ["魏", "#b88568"], "Han": ["韩", "#aba354"],
    "Qi": ["齐", "#648ca2"], "Yan": ["燕", "#839967"],
    "Han Dynasty": ["汉", "#b26c45"], "Xiongnu": ["匈奴", "#688e9a"], "Nanyue": ["南越", "#528267"],
    "Cao Wei": ["曹魏", "#9675a2"], "Shu Han": ["蜀汉", "#ab693f"],
    "Eastern Wu": ["孙吴", "#4e8a74"], "Sui Dynasty": ["隋", "#a66a47"],
    "Chen Dynasty": ["陈", "#568b7b"], "Tang Dynasty": ["唐", "#b87347"],
    "Tibetan Empire": ["吐蕃", "#708397"], "Northern Song": ["北宋", "#aa7046"],
    "Former Shu": ["前蜀", "#a68b59"], "Southern Wu": ["吴", "#9a6868"], "Wuyue": ["吴越", "#558b86"],
    "Min": ["闽", "#8b76a4"], "Southern Chu": ["马楚", "#71905f"], "Southern Han": ["南汉", "#688caf"],
    "Qi Kingdom": ["岐", "#a8794a"], "Balhae": ["渤海", "#81986b"],
    "Southern Song": ["南宋", "#aa7046"], "Liao Dynasty": ["辽", "#70889a"],
    "Western Xia": ["西夏", "#8c809d"], "Great Jin": ["金", "#58907d"],
    "Kingdom of Dali": ["大理", "#93894f"], "Yuan Dynasty": ["元", "#6b859b"],
    "Ming Dynasty": ["明", "#b26c45"], "Northern Yuan": ["北元系蒙古诸部", "#778a99"],
    "Later Jin Dynasty": ["后金", "#597f75"], "Qing Dynasty": ["清", "#597f75"],
    "Dzungar Khanate": ["准噶尔汗国", "#a980a2"], "Tibet": ["藏区地方", "#87a599"]
  };
  const src = (title, url) => ({title, url});
  const story = (title, id) => ({title, href: "../index.html#story/" + id});
  const deep = (title, id) => ({title, href: "../index.html#chapter/" + id});
  const spot = (name, lon, lat) => ({name, lon, lat});
  function map(year, label, ids, places, description) {
    return {year: String(year), label, polities: ids.map(id => ({id, name: id === "Tibet" && year >= 1727 ? "藏区地方（清驻藏大臣）" : polities[id][0], color: polities[id][1]})), places, description};
  }
  const national = (unit, title) => src("中国国家博物馆 · " + title, "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail" + unit + ".html");
  const changan = spot("长安",108.92,34.35), luoyang = spot("洛阳",112.62,34.73);
  const kaifeng = spot("开封",114.35,34.80), linan = spot("临安",120.17,30.22);
  const jiankang = spot("建康",118.80,32.06), dadu = spot("大都",116.39,39.93);
  const dunhuang = spot("敦煌",94.66,40.14), kuqa = spot("龟兹",82.95,41.72);
  const ili = spot("伊犁河谷",81.10,43.98), kashgar = spot("喀什噶尔",75.99,39.47);
  const beijing = spot("北京",116.40,39.91), nanjing = spot("南京",118.80,32.05);
  const fiveDynastiesPolities = ["Former Shu", "Southern Wu", "Wuyue", "Min", "Southern Chu", "Southern Han",
    "Qi Kingdom", "Liao Dynasty", "Balhae"];

  window.TERRITORY_CHAPTERS = [
    {
      id:"qin-unification", era:"战国至秦", date:"前230—前214年", shortTitle:"秦兼并六国",
      title:"从战国诸侯到秦的郡县", bounds:[99.5,18.8,127.2,44.3],
      lead:"先看关中的秦，再向东找赵、魏、韩、燕、齐，向南看楚。前221年，曾各自征税、发令的六国旧地，第一次同受咸阳朝廷管辖。",
      maps:[
        map(-250,"约前250年 · 秦与东方六国",["Qin","Chu","Zhao","Wei","Han","Qi","Yan"],[
          spot("咸阳",108.84,34.41),{...spot("邯郸",114.47,36.60),owner:"三晋 · 赵都"},
          {...spot("大梁",114.33,34.82),owner:"三晋 · 魏都"},{...spot("新郑",113.72,34.40),owner:"三晋 · 韩都"},
          {...spot("临淄",118.34,36.87),owner:"田氏齐都",note:"田氏取代姜姓齐君后沿用齐国号，仍以临淄为都。"},
          spot("蓟",116.35,39.89),spot("陈",114.88,33.74)
        ],"秦据关中和巴蜀。春秋时的晋分出韩、赵、魏，三国都城分别可在新郑、邯郸和大梁定位。田氏接掌齐国后沿用齐国号，临淄仍是齐都。"),
        map(-210,"约前210年 · 秦统一后",["Qin Dynasty"],[
          spot("秦都·咸阳",108.84,34.41),spot("故赵都·邯郸",114.47,36.60),spot("故齐都·临淄",118.34,36.87),
          spot("南海郡治·番禺",113.27,23.13),spot("迁陵县治·里耶",109.29,28.79)
        ],"咸阳仍在关中，邯郸、临淄所在的六国旧地已纳入同一朝廷。向南越过南岭，番禺成为南海郡治；里耶出土的文书保留了秦在湘西管理迁陵县的记录。")
      ],
      cause:"秦依次攻灭六国，将原有国都和地方城邑编入郡县。随后又越过南岭，设置南海、桂林、象三郡。兼并山东六国和经略岭南是先后两步。",
      effect:"咸阳的命令如何到达南方，可以从里耶秦简读到。湘西迁陵县的县吏登记户口、调发物资、收发公文，郡县制度落实到了具体的账册与差役。",
      aside:{label:"水域与交通",text:"岭南山岭阻隔。灵渠接通湘江与漓江上游，给运粮船提供了跨越长江、珠江两大水系的通路。"},
      limits:"七国与秦朝的疆域按两幅历史图集的概化轮廓对齐。后一幅概括秦统一且经营岭南之后的格局。开封西北一带的大梁接近魏、韩界线，图上边线宽度已超过城址尺度；郡县层面的治理另有里耶简牍可查。",
      sources:[national(4,"秦统一中国与郡县制度"),
        src("约前250年七国疆域 · Ian Remsen 据《剑桥中国秦汉史》绘制","https://commons.wikimedia.org/wiki/File:Warring_States_c._250_BC.svg"),
        src("秦朝疆域 · Ian Remsen 据李峰《早期中国》绘制","https://commons.wikimedia.org/wiki/File:Qin_dynasty_territory.svg"),
        src("开封党史方志 · 魏都大梁城在今开封旧城西北一带","https://www.kfdsw.com/index/detail/id/254.html"),
        src("中文参考原图 · 约前260年的七雄与洛阳周地","warring-states-260.jpg"),
        src("中文参考原图 · 前210年前后的秦郡治","qin-210.jpg"),src("湖南省文物局 · 里耶秦简与迁陵县档案","https://wwj.hunan.gov.cn/wwj/c100310/c100313/202510/t20251031_33837727.html"),src("钱宗范 · 秦汉时期岭南历史地理若干问题的探讨","https://iqh.ruc.edu.cn/old/zglsdlyj/lsdl_lzjj/xqzmddlyj/c5b565afd9744df0b86f0168a37a8c93.htm")],
      related:story("嬴政称始皇帝","qin-imperial-unification")
    },
    {
      id:"han-hexi", era:"西汉", date:"前121—前111年", shortTitle:"汉设河西四郡与南越归汉",
      title:"西汉向河西设郡，向南接管南越", bounds:[86,19,119,47],
      lead:"从长安向西北，沿祁连山北麓看河西设郡。再向南找到番禺，比较赵佗建立的南越国和前111年并入汉后的南海郡。",
      maps:[
        map(-200,"前200年 · 汉初与南越并立",["Han Dynasty","Xiongnu","Nanyue"],[changan,spot("河西走廊",100.30,38.93),
          {...spot("番禺",113.26,23.13),owner:"南越国都",note:"秦末赵佗据岭南，前203年以番禺为都建立南越。"}],"汉都在关中，河西尚未设汉郡。秦末另立的南越以番禺为都。"),
        map(-50,"前50年 · 河西设郡、南越并入后",["Han Dynasty","Xiongnu"],[spot("武威一带",102.64,37.93),spot("张掖一带",100.45,38.93),spot("酒泉一带",98.50,39.75),dunhuang,
          {...spot("番禺",113.26,23.13),owner:"西汉南海郡治",note:"前111年汉灭南越，番禺此后为南海郡治。"}],"西汉沿河西向西设郡，岭南亦在前111年灭南越后改设郡县。")
      ],
      cause:"前121年霍去病出兵河西，匈奴浑邪王随后降汉。汉廷沿绿洲逐步设郡、屯田和设驿。前111年汉灭南越，以番禺为南海郡治，将岭南接入郡县治理。",
      effect:"对使团和往来人员来说，经河西向西旅行开始有一连串可登记、换马和领取食物的站点。悬泉置出土的简牍还记录了接待于阗等地使者的开支。",
      aside:{label:"水与绿洲",text:"祁连山区汇集的降水和融水流入干旱低地，沿山形成可种植、可补给的绿洲。把四郡的位置连起来，能理解为什么道路紧贴山前。"},
      limits:"史籍对四郡的设置年份记载不一。数据将龟兹等西域绿洲纳入同一汉色块；河西设郡、西域都护与外交往来代表不同程度的管辖。",
      sources:[src("敦煌研究院 · 敦煌郡与玉门、阳关","https://www.dha.ac.cn/info/1266/2719.htm"),src("张春树 · 汉代河西四郡的建置年代与开拓过程","https://www11.ihp.sinica.edu.tw/storage/w2_file/4019ZaKWdZe.pdf"),src("甘肃简牍博物馆相关研究 · 酒泉郡与悬泉汉简","https://www.gswbj.gov.cn/a/2022/11/24/15718.html"),src("国家生态系统观测研究网络 · 河西绿洲的水源","https://cnern.cern.ac.cn/getContent.action?article_class_id=9&class_id=1202&id=42677")],
      related:story("张骞两次出使西域","zhang-qian-west")
    },
    {
      id:"three-kingdoms", era:"东汉至三国", date:"208—229年", shortTitle:"魏、蜀、吴分立",
      title:"东汉的州郡分成三个统治中心", bounds:[96,21,124,43],
      lead:"在同一张图上找洛阳、成都与建业。东汉时这三地属于同一朝廷，到三世纪中叶，诏令分别从三座都城发出。",
      maps:[
        map(180,"180年 · 东汉",["Han Dynasty"],[luoyang,spot("成都",104.07,30.66)],"东汉定都洛阳，益州和长江中下游的州郡同属汉廷。此时距黄巾起义还有四年。"),
        map(250,"250年 · 魏、蜀汉、吴",["Cao Wei","Shu Han","Eastern Wu"],[luoyang,spot("成都",104.07,30.66),spot("建业",118.78,32.08)],"曹魏以洛阳为都，据北方大部；蜀汉以成都为都，据四川盆地和汉中；吴以建业为都，控制长江中下游及其以南的广大地区。")
      ],
      cause:"汉末地方军政力量坐大。208年赤壁之战阻住曹操沿长江东下，刘备随后据益州。曹丕、刘备、孙权先后称帝，三方的控制区逐渐稳固。",
      effect:"原先的州际交通变成政权之间的往来。汉中成为蜀汉防守四川和进入关中的通道，建业则靠江运联络孙吴控制的沿江城镇。",
      aside:{label:"江河与征战",text:"长江既能运兵运粮，也能阻隔渡江的一方。赤壁之后三方仍反复争夺荆州，一条江没有自行决定疆界。",href:"../index.html#story/red-cliffs"},
      limits:"250年已距赤壁四十余年；色块表示三国相对稳定时的大势。边境堡寨、联军经过之地和控制权反复的郡县须另查逐年记录。",
      sources:[national(5,"三国两晋南北朝"),src("陈寿《三国志》卷四十七 · 吴主传","https://zh.wikisource.org/wiki/三國志/卷47"),src("上海社会科学院城市史研究 · 长江与东吴建都","https://g-city.sass.org.cn/_upload/article/files/59/14/8d74a18d4d86b0b6910eaa7b9a33/b0617482-465b-4b6c-ba89-88777ee75b7e.pdf")],
      related:story("魏、蜀汉与吴各守一方","three-kingdoms-rivalry")
    },
    {
      id:"sui-reunion", era:"南北朝至隋", date:"576—589年", shortTitle:"隋越江灭陈",
      title:"建康易手，南北重新归于隋廷", bounds:[99,20,125,43],
      lead:"上一章的北魏分为东魏、西魏，继而出现北齐、北周。南方由刘宋经齐、梁至陈。先看577年北周灭齐，北方合并，再看杨坚代周建隋，最终于589年越江灭陈。",
      maps:[
        map(587,"587年 · 隋与陈",["Sui Dynasty","Chen Dynasty"],[spot("大兴城",108.95,34.26),jiankang],"隋承接北周的北方统治中心，陈据长江下游以南，都城建康与江北的隋境隔江相望。"),
        map(600,"600年 · 灭陈后的隋",["Sui Dynasty"],[spot("大兴城",108.95,34.26),jiankang,spot("江都",119.43,32.40)],"原属陈的江南州郡进入隋朝的行政体系，今南京与扬州之间的渡江路线成为同一政权内部的通道。")
      ],
      cause:"北周在577年灭北齐，北方先行合并。581年杨坚代周建隋，589年隋军攻入建康，陈朝终结。南北统一经历了不同战争和两次政权转换。",
      effect:"关中朝廷得以从江淮及其以南征调物资。统一后的交通难题变成怎样将南方粮食持续运往北方；隋炀帝时期整治旧渠、开凿新段，为这项转运建立水路。",
      aside:{label:"水运",text:"运河的大规模营建在605年以后。先有政治上的统一，随后才有围绕洛阳连接江淮、江南和华北的大运河网络。",href:"water.html#chapter/sui-canal"},
      limits:"聚焦隋、陈之间的合并。边境群体、地方抵抗及589年以后的叛乱不会逐一反映在朝代底图上。",
      sources:[national(5,"从西晋短暂统一到南北朝"),national(6,"隋朝的统一"),src("联合国教科文组织 · 中国大运河的分期与漕运","https://whc.unesco.org/en/list/1443/")],
      related:story("杨坚建隋，南北再统一","sui-conquest-of-chen")
    },
    {
      id:"tang-west", era:"隋末至唐", date:"640—692年", shortTitle:"唐经营西域州镇",
      title:"从河西继续向西，唐在绿洲设州驻军", bounds:[65,22,130,52],
      lead:"沿敦煌以西的道路，先经过吐鲁番盆地的高昌，再到天山南面的龟兹。唐在高昌故地设置州县，又依靠绿洲驻军维系更远的安西诸镇。",
      maps:[
        map(600,"600年 · 隋代",["Sui Dynasty"],[spot("大兴城",108.95,34.26),dunhuang,spot("高昌",89.53,42.85)],"高昌在隋的州县体系以外。西行越过河西，旅行者会遇到绿洲政权和草原势力。"),
        map(750,"750年 · 天宝年间的唐与吐蕃",["Tang Dynasty","Tibetan Empire"],[spot("西州高昌",89.53,42.85),kuqa,dunhuang],"高昌已为唐的西州。龟兹成为安西都护府的重要驻地，吐蕃则据青藏高原，与唐在西域争夺通道和据点。")
      ],
      cause:"640年唐军攻取高昌，唐廷随后设置西州。之后几十年安西诸镇数度易手，692年唐军重新取得四镇；两次扩展的时间和管理方式均有差别。",
      effect:"高昌居民进入唐的州县行政。安西更西的地方需要依靠驻军、当地首领及交通供给维持联系，同在图上的着色区域，治理深入程度可以相差很大。",
      aside:{label:"语言与边地",text:"八世纪后期敦煌转由吐蕃统治。吐蕃撤出以后，当地仍使用藏文书写；一处地方换了统治者，居民使用的语言还有自己的时间线。"},
      limits:"750年是安史之乱以前的一个年例。羁縻关系、驻军和州县直接治理分属不同层次，西部色块应结合高昌、龟兹等具体点位阅读。",
      sources:[src("荣新江、文欣 · “西域”概念的变化与唐朝“边境”的西移","https://ccj.pku.edu.cn/article/info?id=271011320"),national(6,"唐朝的建立与前期统治"),src("国际敦煌项目 · 敦煌出土的多语言材料","https://idp.bl.uk/discover/learning/dunhuang/dunhuang-articles/the-cultural-melting-pot/multicultural-dunhuang/")],
      related:story("文成公主入吐蕃","wencheng-tubo")
    },
    {
      id:"five-dynasties-923", era:"五代十国", date:"923年（同光元年）", shortTitle:"后唐取代后梁",
      title:"魏州称帝，后唐接收大梁与洛阳", bounds:[98,17,133,48],
      lead:"先看魏州和大梁，再对照洛阳。李存勖四月在魏州建立后唐，朱友贞仍在大梁。到旧历年末，汴洛已转入后唐，吴、吴越、前蜀等政权仍靠各自的城镇和粮道维持。",
      maps:[
        {...map(923,"923年四月 · 后唐新立，后梁尚据汴洛",fiveDynastiesPolities,[
          spot("魏州（后唐）",115.22,36.36),spot("晋阳（后唐）",112.47,37.72),
          spot("郓州（后梁）",116.23,36.02),spot("大梁（后梁）",kaifeng.lon,kaifeng.lat),
          spot("洛阳（后梁）",luoyang.lon,luoyang.lat),
          spot("成都",104.07,30.67),spot("江都",119.42,32.40),spot("杭州",120.16,30.25)
        ],"这幅图取李存勖四月称帝后、闰四月攻取郓州前。城名后的朝号标明有史料可查的据点归属，色块给出同时期南方和周边政权的大致范围。"),
          routeYear:"923-april", contextExclude:["Later Liang Dynasty","Former Jin"]},
        {...map(923,"923年岁末 · 后梁覆亡，汴洛易手",fiveDynastiesPolities,[
          spot("魏州（后唐）",115.22,36.36),spot("晋阳（后唐）",112.47,37.72),
          spot("郓州（后唐）",116.23,36.02),spot("大梁（后唐）",kaifeng.lon,kaifeng.lat),
          spot("洛阳（后唐）",luoyang.lon,luoyang.lat),
          spot("成都",104.07,30.67),spot("江都",119.42,32.40),spot("杭州",120.16,30.25)
        ],"郓州在闰四月易手，大梁在十月被后唐接收。随后朝廷移到洛阳。成都、江都和杭州仍由各自的政权治理。这两个时点的月份均按旧历表述。"),
          routeYear:"923-end", contextExclude:["Later Liang Dynasty","Former Jin"]}
      ],
      cause:"魏州与晋阳给李存勖提供了兵员、军府和仓储。取得郓州后，后唐在黄河南面有了据点。梁军主力还在河上时，大梁先失守，后梁的中枢随之瓦解。",
      effect:"后唐入大梁后接用部分旧梁官吏，随后借洛阳旧官署落脚。江南与四川各朝仍能独立调兵、征粮和遣使，中原改朝与各地归附发生在不同时间。",
      aside:{label:"接读同年地图",text:"继续看郓州怎么易手、仓粮怎样周转，也可逐个读吴、吴越和前蜀的官署、税源及供粮办法。",
        href:"../transitions/rulers.html#map-923",linkTitle:"对照923年事件地图与各方治理"},
      limits:"中原按史书记载标城镇归属。Cliopatria 的后梁、河东晋轮廓共用跨年记录，无法反映923年内的变化，所以两图的底色只取证据较稳定的周边轮廓。图中的「辽」是资料库沿用的名称，指当时的契丹政权。留白处也有地方政权和人群。",
      sources:[src("《资治通鉴》卷二七二 · 魏州称帝、取郓州及接收汴洛","https://zh.wikisource.org/zh-hans/資治通鑑/卷272"),src("《新五代史》卷六十一 · 吴世家","https://zh.wikisource.org/zh-hans/新五代史/卷61"),src("Cliopatria v0.2.1 · 五代同期周边政权轮廓","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1")],
      related:{title:"后梁覆亡后，后唐怎么接管官署",href:"../transitions/index.html#opening-liang-to-later-tang-handover"}
    },
    {
      id:"song-jin", era:"辽宋夏金", date:"1125—1142年", shortTitle:"宋金以淮河分界",
      title:"金占中原，宋的政治中心南移到临安", bounds:[95,20,130,49],
      lead:"先找到开封，再向南找临安。金取代辽之后继续南下，北宋失去开封和中原，后来南宋与金议定的边界，比北宋与辽对峙时南移了数百公里。",
      maps:[
        map(1100,"1100年 · 北宋、辽、西夏与大理",["Northern Song","Liao Dynasty","Western Xia","Kingdom of Dali"],[kaifeng,spot("辽南京",116.36,39.88),spot("兴庆府",106.27,38.47)],"唐亡后经历五代十国，北宋逐步兼并南方诸国和北汉。到1100年，北宋治开封，燕山一带由辽控制，西夏据宁夏与河西，西南另有大理。"),
        map(1142,"1142年 · 金与南宋分据南北",["Southern Song","Great Jin","Western Xia","Kingdom of Dali"],[kaifeng,linan,spot("上京会宁府",126.97,45.52),spot("大散关",106.96,34.26)],"开封已入金境，金都仍在上京会宁府。南宋朝廷驻临安，东段以淮河中流分界，西部界线涉及大散关及川陕通道。西夏和大理仍各据一方。")
      ],
      cause:"金在1125年灭辽，1127年俘宋徽、钦二帝，北宋结束。宋高宗在南方重建朝廷，至绍兴和议，双方在淮河和川陕一线划界。",
      effect:"开封从北宋都城变为金的辖城；临安从东南的州城成为南宋朝廷所在。南迁的官员、家族和工匠也把文书、收藏与技艺带到江南。",
      aside:{label:"河流与界约",text:"东段和约明确写到淮水中流，西段还要逐处交割州县和山口。不能在全国地图上沿一条河向西延长，就当作整条宋金边界。"},
      limits:"1142年表示绍兴和议落实前后。以后双方仍发生战争，其他年份的边界会有局部移动。西夏、大理的存在，也说明当时的政治格局超过南北两方。",
      sources:[national(7,"辽宋夏金政权并立"),src("《宋史纪事本末》卷七十二 · 议和与分画疆界","https://www.shidianguji.com/zh/book/JINANLIB00259/chapter/1lwys3t4ritda"),src("大都会艺术博物馆 · 靖康之变与临安宫廷","https://www.metmuseum.org/art/collection/search/40052")],
      related:story("金兴起，北宋结束","jin-jingkang-and-southern-song")
    },
    {
      id:"yuan-unification", era:"宋金夏至元", date:"1227—1279年", shortTitle:"从多国并立到元",
      title:"元将长城内外与江南接入同一朝廷", bounds:[81,18,133,54],
      lead:"先对照1272年仍独立的南宋，再看1300年图上原宋地的斜纹。元军从襄阳进入长江流域，于1276年取得临安，1279年结束南宋抵抗。1142年可以回看更早的多国格局。",
      maps:[
        map(1142,"1142年 · 宋金夏大理并立",["Southern Song","Great Jin","Western Xia","Kingdom of Dali"],[kaifeng,linan,spot("大理",100.16,25.69)],"金据中原，宋据江南和四川，西夏、大理分别控制西北和西南的区域。蒙古诸部的统一和后来的征服在这张图之后。"),
        map(1300,"1300年 · 元朝",["Yuan Dynasty"],[dadu,spot("上都",116.18,42.36),spot("杭州",120.17,30.22),spot("大理",100.16,25.69)],"元廷以大都、上都为政治中心，管辖范围由蒙古高原伸向中原、江南与云南。西面的察合台等汗国各有其统治中心。")
      ],
      cause:"蒙古先后灭西夏、金，又在1253年攻取大理。忽必烈于1271年定国号为元，1276年临安降元，南宋余部坚持至1279年崖山之战。",
      effect:"原来横跨宋金边界的税粮运输变成元朝内部的长途调运。江南漕粮通过内河和海路北运，大都需要仓储、船户和转运机构持续供给。",
      aside:{label:"水运",text:"1293年通惠河通航，漕船可由通州驶入大都积水潭。把政权版图接成一片以后，一担粮能否送到都城，仍取决于沿途的水源和运力。",href:"water.html#chapter/yuan-canal"},
      limits:"1272年淡色虚边沿用源库的蒙古诸政权合绘范围。1300年仅将元廷管辖用主色显示，察合台等汗国各有统治中心。斜纹取1272年南宋与1300年元朝年例的重叠部分。",
      sources:[national(7,"从多政权并立走向元朝统一"),src("联合国教科文组织 · 元上都遗址","https://whc.unesco.org/en/list/1389/"),src("北京市水务局 · 通惠河与积水潭码头","https://swj.beijing.gov.cn/bmxx/shms/swhxc/202311/t20231101_3292289.html"),src("大都会艺术博物馆 · 1000至1400年中国年表","https://www.metmuseum.org/fr/toah/ht/07/eac.html")],
      related:story("忽必烈定国号与元朝统一","kublai-dadu-xanadu")
    },
    {
      id:"yuan-ming", era:"元末明初", date:"1368年起", shortTitle:"元廷北撤，明据中原",
      title:"大都易手，明与草原政权分立", bounds:[82,18,132,54],
      lead:"元朝时期，蒙古高原和长江下游同属大都朝廷的统治范围。1368年以后，再沿这条南北轴线看，南京的新朝与退入北方的元廷已有各自的控制区。",
      maps:[
        map(1300,"1300年 · 元朝统治时期",["Yuan Dynasty"],[dadu,spot("上都",116.18,42.36),spot("建康路",118.80,32.05)],"元廷来往于大都与上都。长城内外的两座都城同属一个朝廷，长江下游和西南云南也在其行政网络内。"),
        map(1420,"1420年 · 明与北方蒙古诸部",["Ming Dynasty","Northern Yuan","Tibet"],[nanjing,beijing,spot("昆明",102.71,25.04)],"明已统治中原、江南和云南，北方蒙古诸部仍保持独立的政治力量。此时北京宫城营建接近完成，正式迁都在次年。")
      ],
      cause:"元末战争中朱元璋先控制长江下游，1368年在应天称帝。同年明军进入大都，元廷北撤。四川、云南等地又经历了各自的征服与建制过程。",
      effect:"同一座大都先改为北平，后来成为明朝的北京。在云南，明廷设置卫所、留军屯田，地方人口、田地和粮食供应随驻军重新安排。",
      aside:{label:"迁都",text:"开国时的南京接近东南财赋区。1421年迁都北京后，朝廷更加接近北方边地，也长期依靠从江南而来的漕粮。"},
      limits:"前图给出元代较早的统治格局，后图给出明初整合后的年例。图中另列藏区，明廷曾册封当地僧俗领袖，包括1407年永乐帝敕封大宝法王。这种封授关系与云南卫所、内地州县的治理方式不同。",
      sources:[src("首都博物馆 · 从南京到北京","https://capitalmuseum.org.cn/exhibition/5fa1658c7a394b6ab12aa0ca3a92f636"),national(8,"明朝的建立与迁都"),src("故宫博物院 · 永宣宫廷与藏传佛教的封授关系","https://www.dpm.org.cn/Uploads/File/pdf/a0/4c/b1/a04cb17a9b93f48fe09850603d297fdb.pdf"),src("方铁 · 明朝对云南地区的统治与经营","https://xuebao.qjnu.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=796")],
      related:story("红巾军起事与元明易代","yuan-to-ming-transition")
    },
    {
      id:"ming-qing", era:"明末清初", date:"1644—1684年", shortTitle:"清由东北进入关内",
      title:"北京、江南与台湾先后改变管辖", bounds:[99,20,133,49],
      lead:"把视线从辽东移往山海关，再向南到南京和台湾西南部。清廷取得北京、取代南明在江南的政权、接收郑氏辖地，发生在不同的几十年里。",
      maps:[
        map(1630,"1630年 · 明与后金",["Ming Dynasty","Later Jin Dynasty"],[beijing,spot("沈阳",123.45,41.80),spot("山海关",119.76,40.01)],"明朝定都北京，以山海关联系辽西。后金已控制沈阳；1625年努尔哈赤迁都于此，辽东的都城就在长城之外。"),
        map(1700,"1700年 · 清初整合以后",["Qing Dynasty","Dzungar Khanate","Tibet"],[
          beijing,nanjing,spot("台湾府治",120.20,23.00),
          {...spot("伊犁河谷",81.33,43.92),owner:"准噶尔汗国",note:"1700年准噶尔汗国仍以伊犁一带为核心。1755年清军才进入伊犁。"},
          {...spot("尼布楚",116.58,51.98),owner:"俄国 · 今涅尔琴斯克",note:"1689年清俄在此议界，额尔古纳河为其中一段，乌第河与外兴安岭之间暂待再议。",labelSide:"west"}
        ],"清廷已统治关内大部，并在台湾设置隶属福建的府县。1691年喀尔喀蒙古归附清朝，准噶尔汗国仍以伊犁一带为中心。1689年清俄议定东北部分边界。")
      ],
      cause:"1644年大顺军进入北京，清军随后入关，清廷迁都。1645年南明弘光政权在南京覆亡，其他南明政权在东南、西南继续抵抗。1683年郑克塽降清，次年设台湾府。",
      effect:"江南各州县经历接管和战争，海峡两侧则出现新的行政隶属。清初台湾府领台湾、凤山、诸罗三县，府治和早期县治集中在岛西部。",
      aside:{label:"海峡与治理",text:"把地图放大到台湾府县，会看到府治、县治和实际活动的聚落。对岛内不同地区而言，官府到达的时间、驻扎的人力和治理程度相差很大。",href:"../index.html#story/qing-zheng-taiwan"},
      limits:"1700年的政权范围用概化年图表达。东北以额尔古纳河一段现代河道定位1689年条约所涉界段，外兴安岭至乌第河的待议区域及其他历史界段须查条约原文。藏区另列地方治理层，驻藏大臣于1727年正式设置。",
      sources:[src("沈阳市文旅局 · 后金迁都沈阳","https://wlgd.shenyang.gov.cn/xxfb/tpxw/202408/t20240823_4721051.html"),src("故宫博物院 · 南明政权的兴亡","https://www.dpm.org.cn/court/event/159928.html"),src("中央研究院台湾史研究所 · 清代台湾行政区划沿革","https://thcts.sinica.edu.tw/themes/rc03-1.php"),src("张永江 · 清代前期西藏地方管理体制的演变","https://qsyj.ruc.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=1530"),src("故宫博物院 ·《平定三逆方略》","https://www.dpm.org.cn/ancient/mingqing/163983.html")],
      related:deep("清军入关与南明的延续","research-qing-conquest-and-southern-ming")
    },
    {
      id:"qing-northwest", era:"清", date:"1755—1762年", shortTitle:"清的西北疆域扩展",
      title:"天山两侧纳入以伊犁为中心的军政体系", bounds:[70,29,113,52],
      lead:"天山以北看伊犁河谷，以南看喀什噶尔。十八世纪中叶，这两片相距遥远的地区，先后进入清廷从伊犁调度的驻防体系。",
      maps:[
        map(1740,"1740年 · 清与准噶尔",["Qing Dynasty","Dzungar Khanate","Tibet"],[ili,kashgar],"准噶尔汗国以伊犁等地为中心，在天山南北经营牧地与绿洲。清与准噶尔长期争夺西北通道。"),
        map(1790,"1790年 · 清经营天山南北后",["Qing Dynasty","Tibet"],[spot("惠远城一带",80.75,44.00),kashgar,spot("拉萨",91.13,29.65)],"准噶尔汗国已经消失，清廷设置伊犁将军统辖军政，在各地驻兵。南疆绿洲与北部驻防城采用了不同的治理安排。图中的藏区地方另设一层，卫藏要务由清廷驻藏大臣与达赖喇嘛等办理。")
      ],
      cause:"1755年清军进入伊犁，准噶尔内部争位与随后数年的战争交织。1759年清军击败大小和卓的势力，1762年设置伊犁将军。",
      effect:"伊犁成为新的军政中心。清廷修建驻防城、组织屯田和人口迁入，南疆许多绿洲仍由地方伯克在新的权力体系中管理。对准噶尔人来说，清军的大规模杀戮、饥荒、疫病和逃亡使原有社会遭到毁灭性打击。",
      aside:{label:"测绘",text:"清廷在战事前后派人测量天山南北的道路、山川与城镇。不同年代的舆图记录了朝廷怎样获取地方知识，也保留了当时测绘者对边地的理解。"},
      limits:"哈密早在康熙时期已归附清廷，1740年源图把它括入准噶尔色块，不能依此判断哈密的归属。天山南北当时实行军府治理，新疆设为行省在1884年。",
      sources:[src("故宫博物院 ·《平定准噶尔方略》的内容与编纂","https://www.dpm.org.cn/ancient/hall/163984.html"),src("孔乾鹏 · 清朝为何选择伊犁为治理中心","https://iqh.ruc.edu.cn/old/qdbjmzyj/bj_ztyj/xbbj/e4e7d6283ec349a4b8fbb909690bfb77.htm"),src("周伟洲 · 清代驻藏大臣巡边制度考","https://www.cssn.cn/mzx/xksy_lswh/202208/t20220803_5447840.shtml"),src("《新疆图志》卷二十二 · 哈密回部郡王袭爵世系","https://commons.wikimedia.org/wiki/File:NLC403-312001080645-110256_新疆圖志_民國12年(1923)_卷二十二.pdf"),src("席会东 · 清代地图中的西域观","https://iqh.ruc.edu.cn/old/qdzwgxyj/zwgx_yjqy/wh/33864c84dc4d4220af4be444c8fa3233.htm"),src("剑桥大学出版社 · 清代征服与准噶尔社会遭受的毁灭","https://www.cambridge.org/core/books/abs/cambridge-world-history-of-genocide/qing-extermination-of-the-zunghars/6D038CADD0F808459451175C1CAD6DC5")],
      related:deep("康雍乾怎样治理疆域和财政","research-qing-governing-frontiers")
    }
  ];
})();
