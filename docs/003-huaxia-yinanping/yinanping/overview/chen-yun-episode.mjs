import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const chenYunId="civilian-qing-chen-yun";
export const chenYunTitle="陈芸与《浮生六记》";

const one=["沈复《浮生六记》卷一 · 闺房记乐","https://zh.wikisource.org/zh-hans/浮生六記/卷一_閨房記樂"];
const needleReading=["Aiqing Wang 论《浮生六记》中的陈芸 · 引《闺房记乐》针线供学原文","https://journal.untidar.ac.id/index.php/transformatika/article/download/2441/947/12473#page=6"];
const two=["沈复《浮生六记》卷二 · 闲情记趣","https://zh.wikisource.org/zh-hans/闲情记趣"];
const three=["沈复《浮生六记》卷三 · 坎坷记愁","https://zh.wikisource.org/zh-hans/浮生六記/卷三_坎坷記愁"];
const west=["北京市文物局 · 曹雪芹纪念馆","https://wwj.beijing.gov.cn/bjww/362771/362773/546493/index.html"];
const garden=["苏州地方志 · 沧浪亭与三元坊","https://dfzb.suzhou.gov.cn/dfzb/szdq/201812/b427ff86e47248a7944e71d0a742704c.shtml"];
const lanes=["苏州市人民政府 · 苏州园林目录所载沧浪亭与仓米巷","https://www.suzhou.gov.cn/szsrmzf/zfwj/201508/M6FUI6TUJ8GHG2JA0TGTLRYA1VTYYLVT.shtml"];
const wuxi=["无锡市档案局 · 《浮生六记》所记无锡避居及东高山地望考察","https://daj.wuxi.gov.cn/doc/2014/04/16/2425335.shtml"];
const edition=["苏州图书馆 · 沧浪亭版本展与1878年初刊本","https://www.szlib.com/AncientProtection/Home/Details/1238"];
const finder=["屠心一、陈玉兰《发现〈浮生六记〉的人》· 杨引传序与诗稿","https://www.chinawriter.com.cn/n1/2022/0620/c404063-32450853.html"];
const printed=["徐永斌《“足本”〈浮生六记〉的作者问题》· 初刊记载与后两记","https://www.chinawriter.com.cn/n1/2017/0117/c404063-29029792.html"];
const translated=["WorldCat · 沈复著、林语堂译《浮生六记》馆藏书目","https://search.worldcat.org/title/Six-chapters-of-a-floating-life/oclc/1149153735"];

const sites={
  xishan:place("北京西山 · 接曹雪芹篇",[116.213,40.004],west,"曹雪芹纪念馆为上一站寻迹点。从这里转到苏州是导览转场。","left"),
  suzhou:place("苏州旧城 · 沈复、陈芸的生活背景",[120.63,31.299],one,"以苏州旧城区定位。陈芸娘家的具体住处没有标出。","right"),
  canglang:place("沧浪亭 · 沈复记曾住附近",[120.627,31.297],garden,"可核实的园林地标，沈复写住处在爱莲居西侧一带，图点不指夫妇宅址。","right"),
  cangmi:place("仓米巷一带 · 书中后来迁居处",[120.606,31.309],lanes,"巷名有地方资料可查。按旧城街巷约位，未定位宾香阁或租屋。","left"),
  eastHill:place("无锡东高山 · 堰桥一带约位",[120.293,31.690],wuxi,"沈复称无锡东高山。无锡市档案局所刊考证将其与今堰桥附近西胶山对读。未定位华家宅址或登岸处。","left"),
  yangzhou:place("扬州 · 书中的邗江",[119.42,32.39],three,"沈复称邗江，标扬州旧城。具体租屋、病榻和安葬点未核定。","right"),
  westGate:place("扬州旧城西侧 · 暂葬方向",[119.392,32.394],three,"沈复记权葬于扬州西门外金桂山，又称郝家宝塔。以旧城以西作方位参考，点位不代表实墓。","left"),
  shanghai:place("上海 · 申报馆首次排印",[121.48,31.23],printed,"只标出版城市，不指历史馆址或原稿递交路线。","right"),
};
const base={map:"qing-south",segment:2,physical_map:true,initialTerritories:[],
  mapLayout:"chen-yun",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-chen-yun.svg",cellSize:96,columns:4,
    roles:["chen","scholar","host","older"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:chenYunId+"-"+id,bounds,start,compactStart}});
const east=lens("east",[110.8,27.6,125.7,43.4],[118.50,35.50,1],[119.03,36.03,.93]);
const town=lens("town",[120.23,31.05,120.96,31.61],[120.618,31.319,1.05],[120.627,31.375,.94]);
const canal=lens("canal",[118.96,30.84,121.15,32.90],[120.17,31.83,1.02],[120.26,31.99,.94]);
const nearYangzhou=lens("yangzhou",[118.98,32.10,119.88,32.71],[119.435,32.416,1.06],[119.422,32.470,.94]);
const modern=lens("press",[119.62,30.68,122.13,32.21],[120.94,31.5,1],[121.03,31.64,.94]);
const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const card=(cue,state,site="suzhou")=>({type:"chen-yun-visual",cue,state,place:site,locate:false,panelHeight:148});
const route=(cue,path,direction,until)=>({...arrow(cue,path,direction,"planned","boat",until),
  travelMs:5300,compact:true,priorityLabel:true,directionOverall:true});

export function chenYunEpisode(){
  return episode(sites,[
    {
      ...base,...east,phase:"opening",when:"乾隆年间 · 从北京西山转到江南",area:"北京西山 / 苏州旧城",
      heading:"从一部小说的书页，走进苏州一户人家",caption:"西山、苏州间是导览转场 · 陈芸的生平主要见于沈复回忆",
      opening:"先辨西山、苏州的方位，再把镜头降到苏州城内。",
      sites:["xishan","suzhou","canglang"],
      spoken:[
        say("上篇停在北京西山，读曹雪芹留下的小说。这次沿地图向东南，到乾隆年间的苏州。苏州在太湖东面，接着江南的河道。今天还能找到城南的沧浪亭，也能从沈复的书里读到，他和妻子在附近生活过。","context"),
        say("这位妻子叫陈芸，字淑珍。按沈复的记法，她是舅父的女儿，也是他的表姐。我们今天还读得到的这些日常，主要是沈复多年后写成的《浮生六记》。先从他记下的一家三口讲起。"),
      ],
      actions:[
        mark(null,"xishan","北京西山 · 接曹雪芹篇"),
        orient("沿地图向东南","向东南 ↘ 从北京西山转到苏州 · 导览转场",[120.03,32.53,1.12]),
        mark("到乾隆年间的苏州","suzhou","苏州 · 太湖以东","qing"),
        mark("城南的沧浪亭","canglang","沧浪亭 · 苏州城南的园林"),
        character("叫陈芸","suzhou","陈芸","chen","字淑珍，沈复的表姐和妻子","他记下的一家三口"),
        card("主要是沈复多年后写成的","memoir"),
      ],sources:[west,one,garden],
    },
    {
      ...base,...town,phase:"action",when:"成婚以前 · 陈芸家中",area:"苏州旧城 / 娘家确址未详",
      heading:"她的针线，付得起弟弟拜师读书的钱",caption:"母亲、弟弟和针线均据《闺房记乐》",
      opening:"从陈芸手里的针线看母亲和弟弟，再看一本旧书怎样让她学着识字。",
      sites:["suzhou"],
      spoken:[
        say("沈复写，陈芸四岁时父亲去世。家里还有母亲金氏和弟弟陈克昌，钱很少。长大后，她会做针线。一家三口的花费由她的手艺承担，陈克昌拜师读书，给老师的费用也没有短缺。书没有记她接了哪些活，每件又收多少钱。"),
        say("沈复还说，她小时候已经能背白居易的《琵琶行》。有一天从书箱里找到这首诗，对着记得的句子，一个字一个字认。后来她在做刺绣的空当学着写诗。针线让弟弟能跟老师学，她自己则从旧书学起。"),
      ],
      actions:[
        mark(null,"suzhou","苏州旧城 · 家庭活动约位"),
        card("母亲金氏和弟弟陈克昌","household"),
        character("长大后，她会做针线","suzhou","陈芸","chen","为母亲和弟弟维持家用","《琵琶行》"),
        card("一家三口的花费","needle"),
        card("给老师的费用","school"),
        card("从书箱里找到","recognize"),
      ],sources:[one,needleReading],
    },
    {
      ...base,...town,phase:"action",when:"1780年成婚及以后 · 沧浪亭附近",area:"苏州城南 / 沧浪亭",
      heading:"成婚以后，她又把旧书残画一页页补起来",caption:"照《闺房记乐》叙述 · 沧浪亭为地标",
      opening:"先定位园林和沈复所记的老住处，再翻到补书这一页。",
      sites:["suzhou","canglang"],
      spoken:[
        say("一七八零年，农历正月二十二，沈复记下两人成婚。沈复字三白，后来常为人做文书，也卖书画。那年夏季，他说两人到沧浪亭附近一处临水的屋里住，陈芸歇下针线，和他谈书、看花。今天核得的是园林的位置，书里那间屋没有确址。"),
        say("沈复回忆，陈芸把收来的残书分门订起来，给它起名叫《继简残编》。遇到破画，她找旧纸粘补，画面缺了的地方请沈复补好。到下一处住地，她最惦记的，还是沧浪亭边那段有水、有树荫的日子。"),
      ],
      actions:[
        mark(null,"suzhou","苏州城 · 夫妇生活一带"),
        card("农历正月二十二","wedding"),
        character("沈复字三白","suzhou","沈复","scholar","字三白，《浮生六记》作者","那年夏季"),
        mark("到沧浪亭附近","canglang","沧浪亭 · 书中临水旧住处附近"),
        card("一处临水的屋","pavilion","canglang"),
        card("给它起名叫《继简残编》","mend","canglang"),
      ],sources:[one,three,garden],
    },
    {
      ...base,...town,phase:"action",when:"婚后 · 从仓米巷到菜园边",area:"苏州旧城 / 城中租屋未确址",
      heading:"邻居送鱼送菜，她做了一双鞋",caption:"老妇是房东 · 隔壁灌园的是另一对老人",
      opening:"跟着仓米巷的地名回到回忆。用两户人家的物件讲清怎么照应。",
      sites:["cangmi","canglang"],
      spoken:[
        say("后来迁到仓米巷，院子窄，天气又热。沈复写，他们去另一处租房避暑。有一位老妇腾出自己的卧室，租给他们住。隔壁是种菜过活的老夫妻，知道新邻居来了，先送来池里钓的鱼和园里摘的菜。"),
        say("沈复拿钱作谢，老人不肯收。陈芸就做鞋相赠，这回人家收下了。邻家老人后来又给她做了一根钓竿。沈复没留下那对老夫妻的姓名，却记下陈芸想和他在附近置一片菜园。种菜，画画，做刺绣，有了家用，就不用常往外走。"),
      ],
      actions:[
        mark(null,"canglang","沧浪亭 · 上一处所记住地旁"),
        mark("迁到仓米巷","cangmi","仓米巷一带 · 迁居线索"),
        card("老妇腾出自己的卧室","rentedRoom","cangmi"),
        card("池里钓的鱼和园里摘的菜","fish","cangmi"),
        card("老人不肯收","refuse","cangmi"),
        card("陈芸就做鞋相赠","shoes","cangmi"),
        card("做了一根钓竿","rod","cangmi"),
        card("置一片菜园","garden","cangmi"),
      ],sources:[one,lanes],
    },
    {
      ...base,...town,phase:"action",when:"嘉庆初年 · 生计与病中劳作",area:"苏州旧城 / 萧爽楼未定位",
      heading:"书画铺收入不够，她病中还在接绣活",caption:"家庭冲突和钱款均照沈复自述 · 不重建铺面",
      opening:"把借住萧爽楼、书画铺、病中绣经和债主上门分成四件事。",
      sites:["suzhou"],
      spoken:[
        say("后来沈家闹过几次不和。沈复说，有一回是家里让他们另住，朋友鲁半舫把家里的萧爽楼借给他们住。回了旧家，沈复又长期找不到可以谋生的差事，开过一个书画铺。按他自己算，三天赚的还不够一天的花费。"),
        say("这时陈芸已经病了。周春煦托人绣《心经》，她觉得能得些工钱，就接了活。对方等着出发，她十天绣完，此后腰酸头晕更重。与此同时，沈复替人担保，借钱的人走了，债主来向他要钱。沈家又限他们离开。"),
      ],
      actions:[
        mark(null,"suzhou","苏州旧城 · 家事回忆背景"),
        card("鲁半舫把家里的萧爽楼","lu"),
        card("三天赚的还不够一天","store"),
        card("周春煦托人绣《心经》","sutra"),
        card("她十天绣完","tenDays"),
        card("沈复替人担保","debt"),
      ],sources:[three,two,wuxi],
    },
    {
      ...base,...canal,phase:"action",when:"嘉庆五年腊月 · 苏州赴无锡",area:"苏州 / 无锡东高山",
      heading:"那位老妇又来陪送，华夫人的船在外面等",caption:"《坎坷记愁》追述 · 水路线只画大致方向",
      opening:"先在城内辨认来帮忙的人，再跟船去无锡，看华家怎样接他们。",
      sites:["suzhou","eastHill"],
      spoken:[
        say("来问病的是无锡华夫人，娘家姓夏。沈复说，她小时候和陈芸一同刺绣，约过谁病了，另一人就照应。她派船来接。出发那天，早先租房给他们的那位老妇也来陪送。陈芸走不动，老妇提灯，沈复背她去船边。"),
        say("走前，女儿青君在门里安慰弟弟逢森，姐弟留在苏州。沈复记下，当年订婚前陈芸留粥给他，这回临别又和家里人喝了粥。说完这碗粥，地图跟船往西北，到无锡东高山一带。华夫人带两个女孩来扶陈芸上岸，邻里的妇人和孩子也来问候。"),
      ],
      actions:[
        mark(null,"suzhou","苏州 · 夫妇离家处"),
        mark("无锡华夫人","eastHill","无锡 · 华家所在方向"),
        card("约过谁病了","promise"),
        card("早先租房给他们的那位老妇","lamp"),
        character("老妇提灯","suzhou","租屋老妇","older","早先腾出卧室，这次陪送陈芸","走前"),
        card("沈复背她去船边","boatHelp"),
        card("女儿青君在门里","children"),
        card("临别又和家里人喝了粥","porridge"),
        route("地图跟船往西北",["suzhou","eastHill"],"西北 ↖ 苏州乘船往无锡 · 走向示意","华夫人带两个女孩"),
        mark("到无锡东高山一带","eastHill","东高山 · 堰桥附近地望约位"),
        character("华夫人带两个女孩","eastHill","华夫人（夏氏）","host","陈芸儿时结拜的朋友，安排接船与住处","邻里的妇人和孩子"),
        card("来扶陈芸上岸","welcome","eastHill"),
      ],sources:[one,three,wuxi],
    },
    {
      ...base,...canal,phase:"action",when:"1801—1802年 · 由无锡转到扬州",area:"无锡东高山 / 扬州邗江",
      heading:"华家让她养病，病好些后她写信想去扬州",caption:"扬州即书中的邗江 · 行路只标方向",
      opening:"先看在华家休养到什么程度，再沿地图认清扬州与长江的位置。",
      sites:["eastHill","yangzhou"],
      spoken:[
        say("华夫人和华大成留她住下来。按沈复的记法，到元宵，陈芸已经能出去看打麦场上的龙灯。他先去书里称作邗江的扬州，在盐务公所替人办文书。陈芸还留在无锡。到下一年，她来信说身体好多了，也不愿长久借住，想去扬州。"),
        say("沈复在扬州先春门外租屋，又到华家接她，转向长江北岸的扬州。书里还记得，华夫人让家里使唤的阿双跟去料理炊事，另外约好以后做邻居。到了扬州不久，沈复又失了差事，一家人的生活再一次没了着落。"),
      ],
      actions:[
        mark(null,"eastHill","东高山 · 陈芸留在华家养病"),
        card("出去看打麦场上的龙灯","lanterns","eastHill"),
        mark("邗江的扬州","yangzhou","扬州 · 沈复任事地"),
        card("她来信说身体好多了","letter","eastHill"),
        route("又到华家接她",["eastHill","yangzhou"],"西北 ↖ 无锡至扬州 · 跨江方位示意","华夫人让家里使唤的阿双"),
        mark("转向长江北岸的扬州","yangzhou","扬州 · 先春门外租屋所涉区域"),
        card("阿双跟去料理炊事","ashuang","yangzhou"),
        card("沈复又失了差事","lostWork","yangzhou"),
      ],sources:[three,wuxi],
    },
    {
      ...base,...nearYangzhou,phase:"aftermath",when:"1803年 · 扬州",area:"扬州旧城 / 扬州西门外",
      heading:"陈芸没能回苏州，沈复先把她葬在扬州",caption:"病中话、日子和暂葬地来自沈复记述",
      opening:"留在扬州，读沈复记下的日期，也把他的话和可定位的地点分开。",
      sites:["yangzhou","westGate"],
      spoken:[
        say("一八零三年春，陈芸的病再次加重。沈复回忆，她怕丈夫无力把遗骸送回苏州，托他可以先就近安葬，也惦记家里的孩子。书上记她去世在嘉庆八年，农历三月三十。病中说了什么，是沈复事后的记述，无法逐字从别处核实。","resolution"),
        say("沈复写，友人胡省堂出了钱帮忙，他卖去屋中所有，替她成殓。随后把她暂葬在扬州西门外。他后来又去扫墓。书里留下安葬地的旧称，地图只能看出城向西的方向，不能定出今天的墓址。","memory"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 病中住处所在区域"),
        card("托他可以先就近安葬","lastWords","yangzhou"),
        card("农历三月三十","death","yangzhou"),
        card("友人胡省堂出了钱帮忙","funeral","yangzhou"),
        mark("暂葬在扬州西门外","westGate","扬州西门外 · 暂葬方位约示"),
        card("留下安葬地的旧称","burial","westGate"),
      ],sources:[three,wuxi],
    },
    {
      ...base,...modern,map:"today",segment:0,phase:"aftermath",when:"晚清初刊与今日 · 从苏州到上海",area:"苏州 / 上海 / 沧浪亭",
      heading:"四卷残稿怎样从旧书摊到了读者手里",caption:"书页分列沈复回忆、杨引传自述、可核刊本",
      opening:"从场景回到书页，分辨成书、发现和出版分别是谁留下的。",
      sites:["suzhou","shanghai","canglang"],
      relatedStories:[link("emotion-qing-xie-hailu","谢清高口述《海录》")],
      spoken:[
        say("沈复把这些事写进《浮生六记》。晚清的杨引传在序里说，他在苏州旧书摊得到残本，六记已经少了两记。王韬读过，又为书写跋。一八七八年，上海申报馆把四卷收入《独悟庵丛钞》，排印成书。能核实的是这次出版，选在这里读的主要仍是沈复的回忆。","memory"),
        say("后来的所谓足本，还有后两记从哪里来的争议。林语堂把书译成英文，后来苏州图书馆在沧浪亭一带展出了不同版本。再看见一双鞋、那碗临别的粥，读者也能知道是谁把这些事记了下来。下一篇，把地图从苏州转向澳门，去听水手谢清高怎么讲海上的见闻。","transition"),
      ],
      actions:[
        mark(null,"suzhou","苏州 · 残本发现地"),
        card("在苏州旧书摊得到残本","finder"),
        card("王韬读过，又为书写跋","afterword"),
        mark("上海申报馆把四卷","shanghai","上海 · 申报馆首次排印"),
        card("收入《独悟庵丛钞》","press","shanghai"),
        card("所谓足本","missing","shanghai"),
        card("林语堂把书译成英文","english","shanghai"),
        mark("在沧浪亭一带展出","canglang","沧浪亭一带 · 苏州版本展"),
        card("谁把这些事记了下来","evidence","canglang"),
        focus("从苏州转向澳门","canglang","book","下一篇 · 谢清高与《海录》","从苏州的回忆转向海上的口述"),
      ],sources:[one,three,edition,finder,printed,translated,garden],
    },
  ],{eraLabel:"乾隆至嘉庆",shortLabels:true});
}
