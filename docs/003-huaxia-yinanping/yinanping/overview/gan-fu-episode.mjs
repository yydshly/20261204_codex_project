import {arrow,callout,episode,focus,link,place,point,say} from "./pre-qin-episode-tools.mjs";

export const ganFuId = "civilian-han-ganfu";
export const ganFuTitle = "甘父与张骞 · 远路上，谁让同行的人有饭吃";

const records = ["《史记·大宛列传》","https://zh.wikisource.org/wiki/史記/卷123"];
const han = ["《汉书·张骞李广利传》","https://zh.wikisource.org/wiki/漢書/卷061"];
const west = ["《汉书·西域传上》","https://zh.wikisource.org/wiki/漢書/卷096上"];
const date = ["张掖市史志办 · 出使纪年与河西交通","https://www.zhangye.gov.cn/szb/dzdt/gjzy/202401/t20240131_1181147_ghb.html"];
const debate = ["《中国人民大学学报》 · 张骞出使路线考辨","https://xuebao.ruc.edu.cn/CN/article/downloadArticleFile.do?attachType=PDF&id=10837#page=2"];
const centralAsia = ["西北大学 · 月氏与康居的考古发现","https://news.nwu.edu.cn/info/1004/3030.htm"];
const ferghana = ["中国社会科学网 · 奥什与费尔干纳盆地","https://www.cssn.cn/lsx/lsx_sjs/202304/t20230417_5620347.shtml"];
const cave = ["敦煌研究院 · 莫高窟第323窟《张骞出使西域图》","https://www.dha.ac.cn/info/1266/2524.htm"];
const excavations = ["卜琳等 · 《张骞墓考古记述》","https://lishiwenhua.snnu.edu.cn/__local/B/22/39/778F2A16C488BC335AB7BC8523B_AF925FE5_DBBD2.pdf?e=.pdf#page=1"];
const heritage = ["财政部 · 城固张骞墓列入丝路系列世界遗产","https://www.mof.gov.cn/zhengwuxinxi/xinwenlianbo/shan3xicaizhengxinxilianbo/201407/t20140711_1111664.htm"];

const places = {
  changan:place("长安 · 今西安西北",[108.88,34.34],han,"西汉都城，发使和归来后的朝廷方位。"),
  longxi:place("陇西 · 今甘肃中部一带",[104.63,35.01],records,"《史记》《汉书》记使团由陇西出。图点标郡域方向，未定位出发村镇。","left"),
  hexi:place("河西走廊 · 祁连山以北",[99.28,39.77],west,"《汉书》把早期月氏活动与敦煌、祁连一带相联系。仅作大的地理参照。"),
  xiongnu:place("匈奴控制区 · 草原方位",[99.0,45.10],han,"图点用于识别史书所说的匈奴境内。使团被扣地点、居住地和逃脱起点未详。","left"),
  dayuan:place("大宛 · 费尔干纳盆地",[71.53,40.65],ferghana,"以费尔干纳盆地示意大宛范围，未指定张骞见大宛王的城址。","left"),
  kangju:place("康居 · 锡尔河中游及周边",[68.69,42.36],centralAsia,"从大宛经康居转送，史书未列具体站点或途经城址。"),
  yuezhi:place("大月氏 · 阿姆河北岸一带",[67.38,38.15],centralAsia,"以阿姆河北岸一带示意西迁后的活动区域，不定王庭。"),
  daxia:place("大夏 · 阿姆河以南一带",[66.92,36.70],west,"大致对应古代巴克特里亚的南部区域。张骞经过哪些具体城邑未详。","left"),
  south:place("羌中方向 · 南面归途设想",[86.0,34.48],debate,"《史记》写想经羌中回汉。此点只示南线方向，具体走法和第二次被扣地点均无定论。"),
  mogao:place("莫高窟 · 第323窟",[94.81,40.04],cave,"唐代壁画借用了张骞故事，是后世的图像记忆。"),
  tomb:{...place("城固 · 张骞墓",[107.291,33.159],excavations,"在城固县饶家营村。遗址对应张骞的归葬与纪念，不是甘父的墓址。"),precision:"site"},
};

const whole = [63.3,28.7,113.2,52.4];
const hexiWindow = [83.0,30.0,113.5,51.6];
const westWindow = [64.0,34.0,76.1,45.7];
const memoryWindow = [91.0,29.5,111.75,43.4];
const regions = {
  yuan:{name:"大宛",coords:[71.58,40.96],span:[3.7,1.35],color:"#967956"},
  kang:{name:"康居",coords:[68.65,43.4],span:[4.8,2.2],color:"#658681"},
  yue:{name:"大月氏",coords:[66.55,38.52],span:[4.8,1.68],color:"#a56548"},
  xia:{name:"大夏",coords:[66.58,36.62],span:[3.68,1.18],color:"#977e6d"},
};

const backdrop = {map:"hexi-before",mapLayout:"early-hexi"};
const camera = (id,bounds,start) => ({id:ganFuId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const tag = (cue,site,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,site,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,direction,tone,traveler,travelMs,until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,travelMs});
const bearing = (cue,path,direction,until) =>
  ({type:"bearing",cue,paths:[path],direction,approximate:true,compact:true,arrow:true,tone:"planned",until});
const powers = {
  contextMap:{replaceTerritories:false,territories:{},references:Object.entries(regions).map(([id,region])=>({
    ...region,place:id,idleLabel:region.name,approximate:true,
  }))},
  initialTerritories:["yuan"],
};
const lands = (cue,places,highlight) => ({type:"territory-context",cue,places,highlight});
const aid = [
  {name:"使团",event:"西行途中断乏"},
  {name:"甘父",event:"射取禽兽给同行者"},
];
const homecoming = [
  {name:"出发时",event:"百余名随行人"},
  {name:"原使团",event:"张骞、甘父回汉"},
  {name:"途中加入",event:"张骞在匈奴的妻子同行"},
];

export function ganFuEpisode() {
  return episode(places,[
    {
      phase:"opening",...backdrop,regionalCamera:camera("orders",whole,[89.8,40.1,1.0]),
      heading:"周亚夫守长安的时候，月氏已经往西走了",
      when:"约前139年 · 汉武帝建元年间",area:"长安 · 匈奴 · 河西与阿姆河",sites:["changan","hexi","yuezhi"],
      opening:"从周亚夫篇的北方边境出发，看匈奴、河西和已西迁的大月氏相隔多远。",
      caption:"约前200年疆域作参照 · 月氏西迁线只示方向",
      spoken:[
        say("周亚夫那一篇，匈奴入边，汉文帝把军队布到长安附近。到了汉武帝刘彻，朝廷想从西边找一个能一起对付匈奴的伙伴。","context"),
        say("先向西北看河西走廊。这里在祁连山以北，当时还没有汉朝后来设的河西四郡。月氏原先在这一带活动，遭匈奴打击后，大部往西走。"),
        say("张骞要找的大月氏，后来到了阿姆河一带，离河西已经很远。武帝从匈奴降人那里听说月氏遭过攻击，便招募肯去的人，想问他们愿不愿联手。"),
        say("汉中人张骞应募。可是从长安往西，得先通过匈奴活动的地带，使团还没见到月氏，路就被截住了。","question"),
      ],
      actions:[
        point("汉文帝把军队布到长安附近","changan"),
        point("匈奴入边","xiongnu"),
        tag("到了汉武帝刘彻","changan","official","长安 · 朝廷想向西寻找盟友","西汉与北方匈奴仍有冲突","ink","汉武帝","向西寻找盟友"),
        point("先向西北看河西走廊","hexi"),
        view("先向西北看河西走廊","从长安往西北，找到祁连山北侧的河西。当时还没有汉的河西四郡。",[100.51,39.88,1.22]),
        {type:"focus-clear",cue:"月氏原先在这一带活动"},
        bearing("大部往西走",["hexi","yuezhi"],"月氏多次西迁 · 只示总方向"),
        point("后来到了阿姆河一带","yuezhi"),
        view("后来到了阿姆河一带","拉到中亚，按阿姆河北岸辨认西迁后的大月氏。",[76.43,38.81,1.24]),
        tag("后来到了阿姆河一带","yuezhi","person","大月氏 · 西迁后在阿姆河流域活动","河西旧地到阿姆河之间，具体迁徙路段不复原","geography","大月氏","西迁后的所在"),
      ],
      sources:[records,han,west,date,centralAsia],
    },
    {
      phase:"action",...backdrop,regionalCamera:camera("detained",hexiWindow,[105.75,36.60,1.29]),
      heading:"从陇西出发的百余人，为什么一去十多年",
      when:"建元年间出发 · 第一次被留十余年",area:"长安 → 陇西 · 匈奴控制区",sites:["changan","longxi","xiongnu"],
      opening:"行程从史书记下的陇西起笔。匈奴境内只标区域，被扣与居住地不作落点。",
      caption:"虚线表示朝廷发使与出陇西方向 · 被扣地点未详",
      spoken:[
        say("朝廷招来的这队人，出发时有一百多人。《汉书》说，从陇西出去的有张骞和甘父。甘父原是堂邑氏的家奴，所以史书里也叫他堂邑父。他善射，后来要靠这门本事给同行的人找吃的。","context"),
        say("使团经过匈奴境内，被抓住并送到单于面前。单于反问张骞，若我也想穿过汉地去南越，汉朝会答应吗？于是张骞被留下，一待就是十多年。"),
        say("《史记》和《汉书》记他在匈奴成家、有了孩子，也记他一直没丢掉汉节。汉节是朝廷交给使者的凭证。两部书都没给我们留下扣押和居住的确切地点。","resolution"),
      ],
      actions:[
        route("从陇西出去",["changan","longxi"],"使团西出 · 经陇西","envoy","party",4100),
        point("从陇西出去","longxi"),
        tag("甘父原是堂邑氏的家奴","longxi","person","陇西 · 甘父随使团西出","《汉书》记他的身份与两个名字","memory","甘父","又称堂邑父"),
        point("使团经过匈奴境内","xiongnu"),
        view("使团经过匈奴境内","从陇西拉向匈奴活动的草原。这里不画被抓地点，也不指定单于庭的位置。",[96.55,43.80,1.13]),
        tag("一待就是十多年","xiongnu","custody","匈奴境内 · 张骞被留十余年","史书留下了时长，未记营地确址","blocked","被留十余年","居处未详"),
        tag("一直没丢掉汉节","xiongnu","staff","汉节 · 出使的凭证仍在","使团未能按原计划抵达大月氏","memory","汉节仍在","传记所载"),
      ],
      sources:[records,han,date,debate],
    },
    {
      phase:"action",...backdrop,regionalCamera:camera("westbound",whole,[86.45,42.73,1.06]),
      heading:"逃出来以后，还要有人让一队人吃上饭",
      when:"被留十余年后 · 往大宛",area:"匈奴西部向西 → 费尔干纳盆地",sites:["xiongnu","dayuan"],
      opening:"箭头指西行方向。史书没有逐站写逃脱的路，也没有说甘父具体在哪一次猎食。",
      caption:"西行仅示大致方向 · 猎食不作确址",
      spoken:[
        say("后来看管渐渐松了。《汉书》写，张骞和随从从匈奴西部脱身，往西走了数十日，到大宛。我们把地图移向今天的费尔干纳盆地，那一带就是大宛所在。","context"),
        say("史书在叙述西行时，特意记下甘父会射箭。旅途缺食，他射取禽兽给同行者吃。哪一次缺粮、在哪里射猎、谁分到了食物，书里只留下很短一笔。","memory"),
        say("到了大宛，王听说汉朝富庶，原本就有和汉往来的意愿，愿意听张骞来做什么。使团这才又找到了往下走的办法。","resolution"),
      ],
      actions:[
        bearing("往西走了数十日",["xiongnu","dayuan"],"脱身后向西 · 逐站路线未详","史书在叙述西行时"),
        view("往西走了数十日","沿箭头看向中亚的费尔干纳盆地。这条线只交代朝哪边走。",[76.31,41.46,1.14]),
        point("到大宛","dayuan"),
        tag("史书在叙述西行时","dayuan","grain","行旅补给 · 甘父让同行人有食物","此卡依大宛段叙事出现，猎食地点不详","memory","途中缺食","靠甘父的本事"),
        {type:"focus-clear",cue:"他射取禽兽"},
        {type:"person-chain",place:"dayuan",rows:aid,active:1,cue:"他射取禽兽"},
        tag("愿意听张骞来做什么","dayuan","official","大宛 · 愿意帮助汉使","时人有与汉往来的愿望","geography","大宛接洽","开始相互问来意"),
      ],
      sources:[records,han,debate,ferghana],
    },
    {
      phase:"action",...backdrop,...powers,regionalCamera:camera("central-asia",westWindow,[69.95,40.43,1.10]),
      heading:"大宛派人带路，找到了大月氏，为什么没结盟",
      when:"首次西使 · 大宛、康居、大月氏、大夏",area:"费尔干纳 → 锡尔河一带 → 阿姆河两岸",sites:["dayuan","kangju","yuezhi","daxia"],
      opening:"四处地望分步亮起。通过大宛与康居的帮助，张骞才到了大月氏。",
      caption:"中亚古国色块表示大致活动范围 · 接力线不复原古道",
      spoken:[
        say("大宛王派了带路和翻译的人，把使团送到康居。康居再转送到大月氏。地图上，这是一段一段接上去的，沿路有人帮忙。","context"),
        say("找到了大月氏，原先被杀的王早已不在。大月氏的人已在阿姆河一带立足，大夏也已经臣属于他们。关于当时是谁继位，《史记》写是王的儿子，《汉书》写的是王的夫人。"),
        say("两部书都记，大月氏这时没有再出兵报仇的意愿。张骞又从大月氏走到大夏，在这一带留了一年多，最终没能带回共同出兵的约定。","resolution"),
      ],
      actions:[
        point("大宛王派了带路","dayuan"),
        route("把使团送到康居",["dayuan","kangju"],"大宛接力 · 导译送到康居","envoy","party",3200),
        point("把使团送到康居","kangju"),
        lands("把使团送到康居",["yuan","kang"],["kang"]),
        tag("带路和翻译的人","dayuan","person","大宛 · 当地人带路通译","史书记他们的工作，没有姓名","geography","大宛导译","下一站：康居"),
        route("康居再转送",["kangju","yuezhi"],"康居接力 · 转送大月氏","envoy","party",3400),
        point("康居再转送","yuezhi"),
        lands("康居再转送",["yuan","kang","yue"],["yue"]),
        view("找到了大月氏","视线从锡尔河一带移向阿姆河。图中区分北岸的大月氏与更南的大夏。",[68.4,38.5,1.10]),
        tag("当时是谁继位","yuezhi","book","大月氏 · 两史的继位记法不同","《史记》写王子，《汉书》写王的夫人","memory","两书记法不同","都记未能结成军事盟约"),
        route("从大月氏走到大夏",["yuezhi","daxia"],"跨向阿姆河南侧 · 赴大夏","envoy","party",2700),
        lands("从大月氏走到大夏",["yuan","kang","yue","xia"],["xia"]),
        point("从大月氏走到大夏","daxia"),
        tag("没能带回共同出兵的约定","daxia","letter","大夏一带 · 停留岁余","军盟未成，但实地走过的地名留下来","blocked","没结成盟","在当地留岁余"),
      ],
      sources:[records,han,west,centralAsia,ferghana],
    },
    {
      phase:"action",...backdrop,regionalCamera:camera("return",whole,[87.68,38.93,1.02]),
      heading:"回来的路也走不通，后来谁跟他们一起走",
      when:"约前126年归汉 · 回程又被留岁余",area:"大夏向东 · 匈奴控制区 → 汉境",sites:["daxia","south","xiongnu","changan"],
      opening:"分开看计划走的南路和后来归汉的方向，不把两次扣押画在同一个确切地点。",
      caption:"南路是原意 · 归汉只示方向，不作实测路线",
      spoken:[
        say("再往回走。《史记》说，他们沿着南山，想借羌人活动的地方回汉，结果又被匈奴抓住。南面这条线只表示原来打算怎么走，具体绕过哪些地方，没有记全。","context"),
        say("又过了一年多，单于死了，匈奴内部争位。张骞、甘父和张骞在匈奴所娶的妻子，趁乱一起回了汉朝。这是史书里她最清楚的一次出场。"),
        say("书上没记她叫什么，也没交代之前写到的那个孩子后来怎样。出发时就在队伍里的人，史书说只有张骞和甘父回来了。跟他们一同回来的人，还要算上后来加入的她。","resolution"),
      ],
      actions:[
        point("再往回走","daxia"),
        bearing("想借羌人活动的地方回汉",["daxia","south"],"原拟绕行南面 · 未定路线","又被匈奴抓住"),
        point("又被匈奴抓住","xiongnu"),
        tag("又被匈奴抓住","xiongnu","custody","回程 · 再被匈奴扣留","第二次被扣的确址仍未详","blocked","再次被扣","留了一年多"),
        view("趁乱一起回了汉朝","从匈奴区域转向东南，看汉朝都城的方位。具体从哪里入塞没有定点。",[102.80,39.52,1.15]),
        bearing("趁乱一起回了汉朝",["xiongnu","changan"],"趁乱归汉 · 入塞处未详"),
        point("趁乱一起回了汉朝","changan"),
        tag("她最清楚的一次出场","changan","resident","无名的同行者 · 张骞在匈奴所娶的妻子","她随张骞和甘父归汉，姓名与孩子后续无载","memory","还有一位同行人","史书只称妻"),
        {type:"focus-clear",cue:"还要算上后来加入的她"},
        {type:"person-chain",place:"changan",rows:homecoming,active:2,cue:"还要算上后来加入的她"},
      ],
      sources:[records,han,debate,cave],
    },
    {
      phase:"aftermath",...backdrop,regionalCamera:camera("return-report",hexiWindow,[104.18,36.57,1.15]),
      heading:"十三年后，奉使君的名字和一份见闻都留了下来",
      when:"约前126年 · 回汉与复命",area:"长安 · 第一次出使的结果",sites:["changan","longxi"],
      opening:"在长安分别数原使团的人和归途的同行者，再看朝廷得知了什么。",
      caption:"百余出发 · 十三年 · 原使团二人归来",
      spoken:[
        say("史书记，从陇西出发到回来，前后十三年。最初的一百多人，回来的张骞和甘父之外，其他人哪一年走散、留下还是去世，史书没逐人交代。","memory"),
        say("朝廷任命张骞为太中大夫，给甘父一个称号，叫奉使君。甘父后来的行迹就很少见于传记了。"),
        say("张骞没能同大月氏结盟，但把到过的四个地方和沿路听来的消息分开报告。朝廷现在知道了，走到大宛、康居、大月氏和大夏，大致会遇到什么样的人和地方。","resolution"),
      ],
      actions:[
        point("从陇西出发","longxi"),
        point("回来的张骞和甘父","changan"),
        {type:"person-chain",place:"changan",rows:homecoming,active:0,cue:"最初的一百多人"},
        {type:"person-chain",place:"changan",rows:homecoming,active:1,cue:"回来的张骞和甘父"},
        tag("叫奉使君","changan","official","长安 · 甘父获号奉使君","授号见两部史书，甘父此后的经历难考","memory","甘父获授称号","奉使君"),
        tag("到过的四个地方","changan","book","长安 · 张骞报告亲历与传闻","亲到四地，其余还有沿途听来的消息","ink","复命","记下亲历的四处"),
      ],
      sources:[records,han,cave],
    },
    {
      phase:"aftermath",map:"today",regionalCamera:camera("memory",memoryWindow,[102.0,37.85,1.02]),
      heading:"城固有张骞的墓，甘父的事还在书里",
      when:"唐代至今 · 壁画、遗址与史书",area:"敦煌莫高窟 · 陕西城固",sites:["mogao","tomb"],
      opening:"地图换到今天。敦煌的画和城固的墓各说明一种后世记忆。",
      caption:"今日寻迹 · 唐代壁画是后世的创作",
      spoken:[
        say("今天到敦煌莫高窟，第三百二十三窟里，还有唐人画的张骞出使图。那是后世借张骞讲的故事，不能当作当年使团的画像。再到陕西城固，可以看到张骞墓。它也是世界遗产丝绸之路的一处遗址。","memory"),
        say("到了后来的史书，甘父留下来的还是那件事：一队人没有东西吃，他用自己的本事找食物，又跟同伴走完了归路。","resolution"),
        say("接下来回到武帝初年。西边的使团还在路上，河南郡也有人正在缺粮。下一篇看看汲黯是怎么开仓的。","question"),
      ],
      actions:[
        point("敦煌莫高窟","mogao"),
        tag("唐人画的张骞出使图","mogao","book","莫高窟 · 唐代画出的出使故事","画作是后世表达，不是汉代写实记录","tradition","敦煌壁画","唐人后来怎样讲"),
        view("再到陕西城固","把视线推回汉中盆地，城固的点是张骞墓。甘父的归葬之所未见记载。",[106.96,34.67,1.27]),
        point("再到陕西城固","tomb"),
        tag("可以看到张骞墓","tomb","stele","城固 · 张骞墓","世界遗产长安—天山廊道路网遗产点","geography","现存遗址","城固张骞墓"),
      ],
      relatedStories:[link("emotion-ed-ji-an","汲黯 · 奉命查火，为什么在河南开仓")],
      sources:[records,han,cave,excavations,heritage],
    },
  ],{eraLabel:"西汉 · 汉武帝初年",shortLabels:true});
}
