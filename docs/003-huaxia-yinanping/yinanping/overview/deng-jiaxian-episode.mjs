import {place,words,at,until,label,focus,steer,route,guide,person} from "./late-ming-frames.mjs";

export const dengJiaxianId = "emotion-modern-deng-jiaxian";

const biography = ["中国工程物理研究院 · 邓稼先生平、任职和表彰","https://www.cas.cn/zt/hyzt/ysdh21st/ysfc/202406/t20240622_5022467.shtml"];
const exhibition = ["清华大学档案馆、校史馆 · 邓稼先百年展与学籍、手稿","https://www.tsinghua.edu.cn/info/1660/112565.htm"];
const earlyWork = ["《中国科学报》· 学术秘书回忆早期在京工作和家人所知","https://news.sciencenet.cn/dz/upload/201683075949863.pdf#page=1"];
const household = ["清华大学 · 许鹿希回忆1958年工作调动与家中往来","https://www.tsinghua.edu.cn/info/1182/87847.htm"];
const xuCareer = ["九三学社 · 许鹿希的解剖学教学与研究","https://www.93.gov.cn/xwjc-snyw/284475.html"];
const northwestWitness = ["国家国防科技工业局 · 许鹿希回忆青海和新疆的工作生活","https://www.sastind.gov.cn/n10086200/n10086361/n10615800/n10615847/c10621784/content.html"];
const homeLife = ["九三学社 · 亲属许进述邓稼先与妻儿的日常","https://www.93.gov.cn/lshm-sszl/750697.html"];
const letter = ["中国科学院 · 杨振宁忆1971年重逢，附邓稼先来信","https://kxrsbn.casad.cas.cn/2022/bnysml/yzn/tbbd/202205/P020230724760446161002.pdf#page=2"];
const lastLetters = ["中国科学院转《光明日报》· 许鹿希、胡思得回忆病中信和工作交接","https://www.cas.cn/cm/202405/t20240521_5015311.shtml"];
const letterTranscription = ["中国科学院转新华社 · 病中手信引文与展出记录","https://www.cas.cn/cm/202606/t20260602_5111484.shtml"];
const friendship = ["清华大学校史馆 · 杨振宁探病、致许鹿希信及家属合著传记","https://xsg.tsinghua.edu.cn/info/1004/3807.htm"];
const remembrance = ["国家国防科技工业局转新华社 · 许鹿希采访同路人及整理文集","https://www.sastind.gov.cn/n10086200/n10086361/n10561063/n10561044/c10566400/content.html"];

const scene = {places:{
  dachen:place("浙江大陈",121.8861,28.4458),
  beijing:place("北京",116.407,39.904),
  kunming:place("昆明 · 西南联大",102.699,25.066),
  home:{...place("北京 · 邓家城区约位",116.333,39.981),precision:"region"},
  northwestern:{...place("西北 · 青海与新疆一带",97.1,37.1),precision:"region",extent:[88.5,33.7,105.7,40.5]},
  westward:place("",106.95,39.10),
  shanghai:place("上海",121.474,31.231),
  hospital:{...place("北京 · 病房城区约位",116.324,39.913),precision:"region"},
  archive:place("清华大学校史馆",116.329,40.002),
}};
const easternChina = [101.4,22,125.0,42.8];
const northChina = [85,30,121.8,46.2];
const eastRoute = [112.0,28,124.5,42.3];
const capital = [112.8,37,119.3,42.1];
const marker = (place,symbol,timing) => ({type:"actor",place,symbol,...timing});
const placesEast = [116.4,40.35,1.14];
const coast = guide("dachen","大陈迁居","接续前一篇。1955年大陈岛及周边列岛军民分批撤离，一批居民在基隆港上岸。",["国家电影及视听文化中心 · 大陈军民基隆上岸影像","https://tcmb.culture.tw/zh-tw/detail?id=753711&indexCode=Culture_Media"]);
const office = guide("beijing","北京 · 科研工作","1950年归国后做物理研究，1958年调入新组建的保密科研机构。以北京城区定位。",biography);
const home = guide("home","北京 · 许鹿希和家人","许鹿希在北京医学院任教、研究解剖学，也照料两个孩子。丈夫有时回家，具体工作和出差行踪仍受保密限制。图点是城区约位。",homeLife);
const broadArea = guide("northwestern","西北 · 大致范围","公开回忆记有在青海和新疆工作。淡色仅示方位，图中没有研究场所的坐标，也没有具体行程。",northwestWitness);
const reply = guide("shanghai","上海 · 收到回信","杨振宁自述在上海的饯行宴席上收到邓稼先的回信。线连北京、上海，示意信件的两个城市。",letter);
const sickroom = guide("hospital","北京 · 病房中的手信","许鹿希记得1986年3月14日他在病房写信，胡思得回忆自己怎样在病房和同事之间传递修改稿。以北京城区约位标记。",lastLetters);
const museum = guide("archive","清华大学校史馆","2024年百年展展出了西南联大学籍材料、许鹿希捐赠的邓稼先手稿以及研究院提供的档案。",exhibition);

const deng = person("邓稼先","从基础物理研究转入保密科研","西南联大物理系毕业，留美获博士后回到北京工作。1958年8月调任，后来带领团队研究和培养年轻科研人员。");
const xu = person("许鹿希","北京医学院教师、邓稼先的妻子","做解剖学教学和研究。她后来讲述1958年那次谈话、病房写信和整理丈夫著述的经过。");
const children = person("邓志典、邓志平","邓稼先和许鹿希的女儿、儿子","家属回忆，父亲回京期间曾辅导姐弟备考。成年后，他们同母亲和葛康同参与整理《邓稼先传》。");
const yang = person("杨振宁","青年时代结识的朋友、物理学家","1971年在北京与邓稼先重逢，在上海收到回信。后来探病、给许鹿希写信，并记下与好友的交往。");
const hu = person("胡思得","同事，也是邓稼先带出来的学生","在医院与研究同事之间送传文稿，后来在文章中写到老师如何带年轻人查文献、提问题和讨论。");
const yu = person("于敏","与邓稼先共同工作的同事","参加病中建议书的讨论，与邓稼先联名提交。后来同胡仁宇、胡思得一道公开撰文怀念他。");

function frame({phase="action",caption="现代地理底图 · 地点与历史时间另标",heading,when,area,lead,spoken,
  bounds,view,mapPlaces,...visual}) {
  return {
    phase,scene,map:"today",segment:0,heading,caption,spoken,physical_map:true,
    orientation:{when,area,eraLabel:"当代 · 保密科研"},
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:dengJiaxianId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+450,1250),...visual,
  };
}

export function dengJiaxianEpisode(quote,{chronological=true}={}) {
  return [
    frame({
      phase:"opening",heading:"一九五八年的北京，他接到一项新任务",
      when:"1958年 · 北京",area:"北京 / 昆明",
      bounds:easternChina,view:[115.7,37.48,1.14],
      lead:"先在北京认人，再把地图向西南转到他求学的昆明。",
      mapPlaces:[office],
      spoken:[
        words("先看一九五八年的北京。有位年轻的物理学家在这里做研究。接下来，他的工作和家人的生活都要变了。","context"),
        words("他叫邓稼先，在昆明的西南联大念过物理，后来到美国求学。一九五零年获得博士学位后，他很快回国，在中国科学院做物理研究。"),
        words("五十年代，朝鲜战争和随之而来的核威胁，让中国决定开展自己的核武器研究。筹建的机构需要懂理论物理的人。一九五八年八月，邓稼先被调去带理论研究组。原来的工作可以公开发表，新任务从一开始就得保密。"),
      ],
      actions:[
        label(["beijing"]),
        focus("beijing","deng-1958-beijing","person","1958年 · 北京","他在这里做物理研究",at("先看一九五八年的北京",0),"geography"),
        focus("beijing","deng-beijing-physicist","person","邓稼先 · 在北京做物理研究","1950年从美国留学归来",at("他叫邓稼先",10300),"geography"),
        label(["kunming"]),
        steer("稍向西南找到昆明。西南联大是他读物理的地方。",[109.5,31.05,1.02],at("在昆明的西南联大念过物理",11600)),
        focus("kunming","deng-studied-at-lianda","book","昆明 · 西南联大物理系","邓稼先曾在这里读大学",at("在昆明的西南联大念过物理",11600),"geography"),
        steer("视野回到北京。留学归国后，邓稼先在中国科学院工作。",[115.7,37.48,1.22],at("在中国科学院做物理研究",22500)),
        focus("beijing","deng-cas-research-1950","book","1950年后 · 中国科学院","邓稼先归国后从事物理研究",at("在中国科学院做物理研究",22500),"civilian"),
        focus("beijing","deng-confidential-assignment-1958","letter","1958年8月 · 调入保密科研","邓稼先负责理论研究团队",at("邓稼先被调去带理论研究组",38300),"message"),
      ],
      people:[deng],sources:[biography,exhibition,earlyWork],
    }),
    frame({
      heading:"许鹿希先知道他调了工作，细情还不能问",
      when:"1958年起 · 在北京工作的头几年",area:"北京 · 家里和研究所",
      bounds:capital,view:placesEast,
      lead:"这几年研究工作先在北京展开。房屋和人物标识叙述的是家庭和团队，图点取城区约位。",
      mapPlaces:[home,office],
      spoken:[
        words("那一晚，邓稼先告诉许鹿希，自己要调动工作，以后家里要多靠她。许鹿希后来回忆，他提到在昆明读书时经历过的空袭。她由此猜到任务跟国防有关，具体做什么、在哪里做，还不能知道。"),
        words("许鹿希在北京医学院教解剖学，也照料女儿邓志典和儿子邓志平。工作调动以后，邓稼先起初仍在北京，也能回家。多年后，他的同事还记得，夜里讨论得太晚，有时是年轻人陪他走一段回家的路。"),
      ],
      actions:[
        label(["beijing"]),
        focus("home","deng-tells-xu-about-transfer","house","北京邓家 · 只说工作调动","许鹿希由谈话猜到新任务与国防有关",at("告诉许鹿希，自己要调动工作",1900),"civilian"),
        focus("home","deng-xu-and-children","person","许鹿希 · 教书，也照料两个孩子","她在北京医学院教解剖学",at("许鹿希在北京医学院教解剖学",17100),"civilian"),
        marker("home","resident",{...at("女儿邓志典和儿子邓志平",21900),...until("邓稼先起初仍在北京",25800)}),
        focus("beijing","deng-early-team-in-beijing","book","北京 · 年轻同事和他的夜班","同事回忆，讨论到深夜后有人陪他回家",at("年轻人陪他走一段回家的路",35500),"geography"),
      ],
      people:[xu,children,deng],sources:[household,earlyWork,xuCareer,homeLife],
    }),
    frame({
      heading:"人往西北走，家里知道得很有限",
      when:"1960年代 · 北京和西北",area:"北京 · 青海、新疆一带",
      bounds:northChina,view:[106.05,39.35,1.015],
      lead:"西北只用淡色范围标青海和新疆一带。虚线箭头指示从北京往西北看。",
      mapPlaces:[home,broadArea],
      spoken:[
        words("随着工作展开，邓稼先又常到西北。公开回忆提到青海高原和新疆戈壁。图上只标一个大致范围，让我们知道这段工作离北京有多远。"),
        words("他带的是一群一起查资料、反复核算的同事。胡思得后来记得，邓稼先教年轻人读文献，遇到问题要把大家叫来一起讨论。"),
        words("一九六四年十月，中国第一颗原子弹试验成功，消息登了报。许鹿希这才逐渐明白丈夫在参与什么。她能从公开消息认出工作的方向，至于哪天去哪里、哪天能回来，家里还是不能总知道。"),
      ],
      actions:[
        label(["beijing"]),
        steer("由北京向西看。青海高原和新疆戈壁在同一片西北方位上。",[105.6,39.25,1.01],at("邓稼先又常到西北",4100)),
        route(["beijing","westward"],"planned","北京 → 西北 · 方向示意",at("邓稼先又常到西北",4100),{type:"bearing",travelMs:2600,directionPosition:.50}),
        {...label(["northwestern"]),symbol:"region",tone:"geography",...at("青海高原和新疆戈壁",6100)},
        focus("beijing","deng-hu-remembers-study-group","book","胡思得回忆 · 查资料、议问题","老同事后来记下他怎样教年轻人",at("胡思得后来记得",16000),"geography"),
        steer("1964年公开消息传回北京，镜头再回到家里。",[109.2,38.7,1.12],at("消息登了报",29000)),
        focus("home","deng-xu-learns-after-news","letter","1964年10月 · 公开消息传到家里","许鹿希逐渐明白他在参与什么",at("许鹿希这才逐渐明白",29900),"message"),
      ],
      people:[deng,hu,xu],sources:[northwestWitness,biography,lastLetters,household,homeLife],
    }),
    frame({
      heading:"从北京到上海，一封信可以寄出去",
      when:"1971年8月 · 旧友重逢后",area:"北京 · 上海",
      bounds:eastRoute,view:[117.65,35.48,1.02],
      lead:"北京是见面和写信的地方，上海是收信的地方。线条连接两座城市。",
      mapPlaces:[office,reply],
      spoken:[
        words("一九七一年，离别多年的杨振宁回国，在北京见到邓稼先。快离开北京时，他问起一件事：中国第一颗原子弹的研制，有没有外国人参加？"),
        words("邓稼先没有当场回答。他去了解并请示后写了回信，信送到上海，交给即将离境的杨振宁。信里说明，这项工作由中国自己的研究人员完成。杨振宁后来记得，自己看信时落了泪。"),
      ],
      actions:[
        label(["beijing","shanghai"]),
        focus("beijing","deng-yang-reunion-1971","person","1971年 · 邓稼先和杨振宁在北京重逢","多年未见的两位物理学家",at("在北京见到邓稼先",4500),"civilian"),
        focus("beijing","deng-reply-cleared","letter","北京 · 了解并请示后回信","当面问起的事，经请示后才作答",at("他去了解并请示后写了回信",16600),"message"),
        route(["beijing","shanghai"],"envoy","北京 → 上海 · 回信送出",at("信送到上海",19400),{traveler:"letter",travelMs:5300,directionPosition:.55}),
        steer("跟着信从北京向东南，到上海。",[119.45,33.85,1.13],at("信送到上海",19400)),
        focus("shanghai","deng-yang-reads-letter","letter","上海 · 杨振宁读到回信","饯行席上收到即将离境前送来的信",at("交给即将离境的杨振宁",21100),"message"),
      ],
      people:[deng,yang],sources:[letter,friendship,household],
    }),
    frame({
      heading:"回北京的一段日子，他给两个孩子讲题",
      when:"1977年 · 恢复高考",area:"北京 · 邓家",
      bounds:capital,view:placesEast,
      lead:"回到北京家中。翻译教材的是外婆，来帮姐弟讲题的还有邻居于敏。",
      mapPlaces:[home,office],
      spoken:[
        words("后来有一段在北京的日子，亲属记得很具体。一九七七年恢复高考，邓稼先正好因工作在北京，便给准备考试的两个孩子辅导。"),
        words("买不到合适的教材，外婆劳君展拿来自己翻译的微积分教材。姐弟有弄不懂的题，还会去问父亲的同事兼邻居于敏。后来两个人都接到了大学的录取通知。"),
      ],
      actions:[
        label(["beijing"]),
        focus("home","deng-tutors-children-1977","pen","1977年 · 父亲在家给孩子讲题","邓志典和邓志平准备参加高考",at("便给准备考试的两个孩子辅导",9100),"civilian"),
        focus("home","deng-lao-translated-textbook","book","劳君展 · 拿来自己翻译的教材","外婆拿来微积分教材帮姐弟备考",at("外婆劳君展",11500),"civilian"),
        focus("home","deng-neighbor-yu-helps","person","于敏 · 同事，也是来讲题的邻居","姐弟遇到难题会去向他请教",at("父亲的同事兼邻居于敏",18300),"geography"),
        focus("home","deng-children-admitted","letter","姐弟都收到大学录取通知","家属留下了这段团聚的回忆",at("大学的录取通知",21400),"message"),
      ],
      people:[children,yu,person("劳君展","姐弟的外婆","拿来自己翻译的微积分教材，让孩子们能继续备考。")],
      sources:[homeLife,household],
    }),
    frame({
      heading:"病房里的信，还是要递到同事手中",
      when:"1985—1986年 · 北京治病与交接",area:"北京 · 病房与研究同事",
      bounds:capital,view:placesEast,
      lead:"信件图标显示北京病房里的工作交接。原声仅取已发表的一句。",
      mapPlaces:[sickroom,office],
      spoken:[
        words("一九八五年，邓稼先因直肠癌在北京住院。第二年三月十四日，许鹿希记得，他刚做完化疗，还撑着身体给于敏和胡思得写信。信里大多是工作，末了才说到自己。"),
        ...(quote?.text?[words(quote.text,"quote")]:[]),
        words("胡思得把病房里的修改意见带给于敏、胡仁宇等人，再把改稿送回来。邓稼先逐句看，也请许鹿希帮着送文件。四月二日，建议书定稿，以邓稼先和于敏两人的名义报送。"),
        words("同年七月二十九日，邓稼先在北京病逝，六十二岁。从调任算起，他在这项保密工作上走了二十八年。","resolution"),
      ],
      actions:[
        label(["beijing"]),
        focus("hospital","deng-hospital-1985","house","1985年 · 北京住院","邓稼先患直肠癌，回到北京治疗",at("在北京住院",3300),"civilian"),
        focus("hospital","deng-xu-remembers-hospital-letter","pen","1986年3月14日 · 许鹿希所见","化疗后，邓稼先仍给同事写信",at("还撑着身体给于敏和胡思得写信",11800),"message"),
        ...(quote?.text?[{type:"float",voice:true,...at(quote.text,15700),...until("胡思得把病房里的修改意见",22500)}]:[]),
        focus("hospital","deng-hu-carries-revisions","letter","胡思得 · 在病房与同事之间送稿","修改后再带回来，交给邓稼先审读",at("胡思得把病房里的修改意见",22500),"message"),
        focus("beijing","deng-yu-memo-completed","book","1986年4月2日 · 建议书定稿","以邓稼先、于敏两人名义报送",at("四月二日，建议书定稿",30500),"geography"),
        focus("hospital","deng-death-1986","stele","1986年7月29日 · 邓稼先病逝","六十二岁，距1958年调任二十八年",at("邓稼先在北京病逝",38300),"civilian"),
      ],
      people:[deng,xu,hu,yu],sources:[lastLetters,letterTranscription,biography],
    }),
    frame({
      phase:"aftermath",heading:"同事写他怎么带人，家人查访他走过的路",
      when:"1986年以后 · 书信、传记与纪念",area:chronological?"北京 · 回到六十年代初的下一篇":"北京 · 回到海峡的下一条线索",
      bounds:easternChina,view:[115.7,36.15,1.08],
      lead:chronological?"在北京记下手稿与回忆，下一篇回到六十年代初，循上海北上的方向找到四子王旗。":"从北京的病房走到留下手稿和回忆的人，再将视野转回海峡。",
      mapPlaces:chronological?[sickroom,museum]:[sickroom,museum,coast],
      spoken:[
        words("他去世后，杨振宁给许鹿希写信，回想两人的多年交往。于敏、胡仁宇和胡思得后来也公开撰文。胡思得记得的，是他怎样手把手带年轻人读文献、学会提出问题。","memory"),
        words("许鹿希去访谈他原来的同事，查资料。女儿邓志典、儿子邓志平和亲属葛康同也参与整理，一九九八年出版了《邓稼先传》。一九九九年，邓稼先被追授两弹一星功勋奖章。后来还有他留下的手稿，许鹿希把其中一部分捐给了清华。"),
        words("从调动那一晚，只能说工作要换了，到后来母子一起整理回忆，一家人用了许多年，才把那些经历一段一段拼起来。"+(chronological?"下一篇，时间拨回六十年代初。有一批孩子要从上海坐火车往北走，草原上有人在等他们。":"下一段再把地图转回海峡，看看还有哪些人，后来终于等到回乡的消息。")),
      ],
      actions:[
        label(["beijing"]),
        focus("beijing","deng-colleagues-remember","pen","老同事 · 写下共同工作的往事","胡思得记下他怎样指导年轻人",at("于敏、胡仁宇和胡思得后来也公开撰文",7600),"civilian"),
        focus("beijing","deng-family-publishes-biography","book","1998年 · 家人整理《邓稼先传》","许鹿希与儿女、亲属一起查访和整理",at("一九九八年出版了",25200),"civilian"),
        focus("beijing","deng-awarded-1999","official","1999年 · 追授功勋奖章","两弹一星功勋奖章",at("邓稼先被追授",31000),"geography"),
        focus("archive","deng-family-preserves-manuscripts","book","清华 · 捐赠手稿与档案","百年展展出捐赠手稿、学籍和工作档案",at("许鹿希把其中一部分捐给了清华",36200),"civilian"),
        chronological ?
          steer("从北京移向上海，接下一篇。",[118.4,33.6,1.03],at("从上海坐火车往北走",49300)) :
          steer("将视野从北京移回东南沿海和台湾海峡。",[117.2,29.1,1.03],at("下一段再把地图转回海峡",49300)),
      ],
      people:[xu,children,yang,hu,yu],
      relatedStories:[{id:"emotion-v3-tang-feifan",label:"前一程 · 汤飞凡与沙眼病原"},chronological ?
        {id:"civilian-modern-duguima",label:"接着看 · 都贵玛和二十八个孩子"} :
        {id:"emotion-v4-veterans-return",label:"接续线索 · 两岸老兵返乡"}],
      sources:[friendship,remembrance,lastLetters,biography,exhibition],
    }),
  ];
}
