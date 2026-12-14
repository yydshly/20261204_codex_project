import {callout,episode,focus,link,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const liGuangId = "emotion-hero-li-guang";
export const liGuangTitle = "李广最后一次出塞 · 为什么没能会合";

const biography = ["《史记·李将军列传》","https://zh.wikisource.org/wiki/史記/卷109#李廣"];
const campaign = ["《史记·卫将军骠骑列传》","https://zh.wikisource.org/wiki/史記/卷111#衞青"];
const frontier = ["《史记·匈奴列传》","https://zh.wikisource.org/wiki/史記/卷110"];
const annals = ["《汉书·武帝纪》","https://zh.wikisource.org/wiki/漢書/卷006"];
const han = ["《汉书·李广苏建传》","https://zh.wikisource.org/wiki/漢書/卷054"];
const helinger = ["内蒙古党史方志网 · 和林格尔县建置沿革","https://nmgqq.com.cn/quqinggailan/jianzhiyange/huhehaote/2021-03-23/21485.html"];
const daijun = ["《前汉书补注·地理志下》","https://www.shidianguji.com/book/CADAL01034111/chapter/1mgpoaq6ra96x"];
const wangBo = ["王勃《滕王阁序》","https://zh.wikisource.org/zh-hans/秋日登洪府滕王閣餞別序"];
const maolingSource = ["宝鸡市文物局 · 首批禁止出国（境）展览文物——茂陵石雕","https://wwj.baoji.gov.cn/zzzb/wbwy/202505/t20250513_1148036.html"];

const place = (name,...detail) => ({...storyPlace(name,...detail),mapName:name.split(" · ",1)[0]});
const places = {
  changan:place("长安 · 今西安一带",[108.88,34.34],annals,"西汉都城，以汉长安城一带作今地参照。","left"),
  maoling:place("茂陵 · 霍去病墓一带",[108.583,34.340],maolingSource,"上一篇在茂陵讲霍去病身后。这一幕从茂陵把时间拨回两年。","left"),
  dingxiang:place("定襄郡 · 今和林格尔一带",[111.95,40.37],helinger,"西汉北部边郡，用郡治成乐所在的和林格尔一带辨向。此处未定军队出塞的具体关口。","left"),
  dai:place("代郡 · 今冀西北与晋东北之间",[114.44,40.02],daijun,"点位取古代郡辖地所涉区域。《史记》记霍去病出代郡，未定军营和出塞的具体关口。"),
  desert:place("大漠 · 戈壁一带",[110.4,44.9],campaign,"这里以戈壁大致方位说明漠南与漠北，历史地名和今地之间没有一条精确分界。"),
  northWei:place("漠北 · 卫青军北进方向",[106.85,46],campaign,"仅供示意卫青军越过大漠的北进方向，虚线末端不代表具体战场。"),
  northWest:place("西北方向 · 单于突围",[102.75,48.15],campaign,"《史记》记单于向西北突围，这个画面不指认他逃往何处。"),
  northHuo:place("漠北东面 · 霍去病部北进方向",[115.25,47.15],campaign,"代郡以北的箭头只用来区分两支军队，未定位左贤王阵地。"),
  outside:place("塞外 · 分兵位置未详",[111.35,42.45],biography,"地图中的分线只说明卫青军、李广军在出塞后分开，史料没有给出分兵地点。"),
  east:place("东道方向 · 确切路线未详",[116.5,43.85],biography,"东道是相对于卫青主力行进方向的东路。箭头末端没有停驻、迷路或会合地点之意。"),
  south:place("漠南 · 大漠以南",[109.1,42.35],biography,"卫青南过大漠后遇到李广和赵食其。地图只示漠南的大致位置，未给军帐、相遇或李广身亡处定位。","left"),
  juyan:place("居延塞 · 今额济纳河下游一带",[101.10,41.90],han,"下一篇讲到李广的孙子李陵从居延出塞。地图用额济纳河下游一带作区域参照。","left"),
};

const backdrop = {map:"nanyue-before",mapLayout:"mobei-march"};
const caption = "底图约前112年 · 战事前119年";
const wide = [97.1,30.6,122.4,51.7];
const march = [101.0,35.9,121.2,50.3];
const camera = (id,bounds,start) => ({id:liGuangId+"-"+id,bounds,start});
const direction = (cue,path,label,tone,traveler,until) => ({
  type:"bearing",cue,paths:[path],direction:label,tone,traveler,until,
  approximate:true,arrow:true,compact:true,travelMs:3400,
});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const tag = (cue,spot,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,spot,symbol,title,detail,tone),stageLabel,stageDetail});
const clear = cue => ({type:"focus-clear",cue});
const armyRows = [
  {name:"李广",event:"请亲自说明失期",symbol:"official"},
  {name:"赵食其",event:"受审后赎为平民",symbol:"rider"},
  {name:"同行军士",event:"全军为李广哭泣",symbol:"soldier"},
];

export function liGuangEpisode() {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("frontier",wide,[108.65,40.24,1]),
      heading:"从河西转向北面，汉军要越过大漠",
      when:"公元前119年 · 汉武帝元狩四年",area:"长安 → 河套与北部边郡 → 漠北",
      caption,sites:["changan","desert","dingxiang","dai"],
      opening:"西汉在南，匈奴单于到大漠以北迎战。先从地图上认大漠和两个出兵的边郡。",
      spoken:[
        say("上一站，我们从河西走到霍去病的茂陵。现在把时间拨回两年，回到前一百一十九年。这一仗从汉朝北边出发，要越过大漠。","context"),
        say("南边是西汉，朝廷在长安。往北走到汉朝的边郡，再过去，是图上这片大漠。匈奴的最高首领叫单于，这一次他把粮草等军用物资移往更北，自己带精兵在大漠以北等汉军。"),
        say("汉朝也分两路。卫青从定襄郡向北，定襄郡在今天的和林格尔一带。霍去病从更东面的代郡出塞，代郡在今天河北西北和山西东北之间。李广是卫青军中的前将军。","question"),
      ],
      actions:[
        tag("霍去病的茂陵","maoling","stele","茂陵 · 上一站留下的石刻","从这里把时间拨回前119年","memory","上一站 · 茂陵","回到前119年"),
        clear("回到前一百一十九年"),
        point("朝廷在长安","changan"),
        callout("朝廷在长安","西汉在南，都城长安。越过北部边郡，往北就是大漠。"),
        view("图上这片大漠","大漠以北叫漠北，匈奴单于把人马留在北面迎战。",[110.1,40.65,1]),
        point("图上这片大漠","desert"),
        point("卫青从定襄郡向北","dingxiang"),
        direction("卫青从定襄郡向北",["dingxiang","northWei"],"卫青 · 定襄北上","army","column"),
        callout("卫青从定襄郡向北","卫青　从定襄郡北上，李广随军。定襄郡在今和林格尔一带。"),
        point("从更东面的代郡出塞","dai"),
        direction("从更东面的代郡出塞",["dai","northHuo"],"霍去病 · 从代郡出塞","envoy","rider"),
        callout("从更东面的代郡出塞","卫青从定襄北上，霍去病从东面的代郡北上。双线只标进兵方向。"),
        tag("李广是卫青军中的前将军","dingxiang","official","李广 · 卫青麾下的前将军","随卫青这一路从定襄出塞","army","李广在卫青军中","定襄出塞"),
      ],
      sources:[campaign,frontier,annals,helinger,daijun,maolingSource],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("request",march,[111.1,41.0,1.02]),
      heading:"李广是怎样随卫青出塞的",
      when:"前119年 · 定襄出兵前后",area:"长安朝廷 → 定襄郡 → 塞外",
      caption,sites:["changan","dingxiang"],
      opening:"李广多次请求出征。获准后，他作为前将军随卫青从定襄出塞。",
      spoken:[
        say("李广是守过多年边郡的老将，人已经六十多岁。《史记》说，以前行军缺水，他见到水，让士卒都先喝。朝廷有赏赐，他也拿来分给部下。","context"),
        say("这次李广一再请求出战。汉武帝起初嫌他年老，后来才同意他出征，任他做前将军。李广带着部下，随卫青从定襄向北出塞。"),
        say("出塞以后，卫青从俘虏口中得知单于所在，决定亲率精兵赶过去。这时候，给李广的命令变了。","question"),
      ],
      actions:[
        tag("守过多年边郡的老将","dingxiang","bowl","李广和他带过的士卒","旧事见《史记》本传，缺水经历未指地点","ink","一位守边老将","和士卒同饮食"),
        callout("让士卒都先喝","史传记他遇水先让士卒喝。这是过往带兵的记载。"),
        tag("任他做前将军","dingxiang","official","李广 · 请战获准，任前将军","前将军是这次出征的职任","army","获准出战","在卫青军中"),
        point("随卫青从定襄向北出塞","dingxiang"),
        direction("随卫青从定襄向北出塞",["dingxiang","outside"],"李广随卫青 · 北出定襄","army","column"),
        view("随卫青从定襄向北出塞","定襄郡 → 塞外。李广和部下起初与卫青同路。",[110.85,42.05,1.08]),
        tag("得知单于所在","outside","letter","卫青在塞外得到消息","史书记俘虏传来消息，未标定分兵地点","ink","塞外得到消息","卫青率精兵先行"),
        callout("给李广的命令变了","卫青要亲自去迎击单于。李广将与另一支军队一起走东道。"),
      ],
      sources:[biography,campaign,helinger],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("detour",march,[110.7,43.0,1.08]),
      heading:"卫青令李广改走东道",
      when:"前119年 · 塞外分兵",area:"塞外 → 卫青北进／李广、赵食其走东道",
      caption:"东道方向示意 · 底图约前112年",sites:["dingxiang","east"],
      opening:"相对于北进的卫青主力，李广和赵食其改由偏东的一路走。",
      spoken:[
        say("卫青叫李广改走东道，去和右将军赵食其合军。东道更迂回，水草少，大队人马走起来不容易。李广请留在前面，想亲自迎战单于。","context"),
        say("《史记》记了两层缘由。汉武帝私下嘱咐卫青，觉得李广年老，打仗又常遇到不顺，别让他直接迎战单于。卫青也想带刚失去侯爵的公孙敖一起迎战。"),
        say("李广再请，卫青还是发了书面军令。李广只好带部下和赵食其合军，转向东道。图上虚线只表示向东分行，具体从哪里分开，沿途经过哪些地方，史书没有记下。","resolution"),
      ],
      actions:[
        point("改走东道","dingxiang"),
        tag("和右将军赵食其合军","east","rider","赵食其 · 卫青军中的右将军","他的部队将与李广一起走东道，位置示意","survivors","赵食其","奉命与李广同走东道"),
        callout("和右将军赵食其合军","李广与赵食其合军　改走偏东的一路"),
        callout("水草少","东道绕得远，水草少，难以让大队人马集中行进。"),
        tag("汉武帝私下嘱咐卫青","outside","letter","《史记》所记 · 皇帝私下嘱咐卫青","担心李广年老、屡遇挫折，让他避开单于主力","ink","汉武帝的嘱咐","别让李广直接迎战单于"),
        tag("公孙敖一起迎战","outside","official","公孙敖 · 卫青军中的中将军","此前失去侯爵，卫青想带他一同迎战单于","ink","公孙敖","卫青拟带他迎战"),
        direction("公孙敖一起迎战",["outside","northWei"],"卫青主力 · 北进","army","column"),
        tag("发了书面军令","outside","letter","军令送到 · 李广改道","只示下令后的分兵方向","ink","书面军令","仍命李广走东道"),
        direction("转向东道",["outside","east"],"李广、赵食其 · 东道","survivors","rider"),
        view("转向东道","卫青主力向北。李广与赵食其转向东道，虚线只示方向。",[112.4,43.65,1.05]),
        clear("图上虚线只表示向东分行"),
      ],
      sources:[biography,han,campaign],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("missed",march,[111.3,43.8,1.05]),
      heading:"东道上迷了路，漠南才碰上回师的人",
      when:"前119年 · 失期与回师",area:"东道方向／漠北交战／漠南相遇",
      caption:"战场、迷路处与相遇处未详",sites:["desert","south"],
      opening:"把两边的事放在同一张图上。东道那路没赶上交锋。卫青向南回师后，双方才碰上。",
      spoken:[
        say("李广和赵食其走上东道。《史记》写到他们缺了向导，在途中迷了路，没能赶上卫青。史书留下的是失期的结果，找不到他们究竟在哪一段走错。","context"),
        say("另一边，卫青已经在漠北与单于交战。单于向西北突围，汉军追赶也没能擒住他。到卫青向南回师，越过大漠以后，才遇见李广和赵食其的队伍。"),
        say("这时双方碰上了，漠北和单于的那场仗却早已打完。","resolution"),
      ],
      actions:[
        direction("走上东道",["outside","east"],"李广、赵食其 · 向东","survivors","rider"),
        tag("缺了向导","east","pass","东道行军 · 缺向导，途中失道","符号只对应东道方向，迷路处未详","blocked","东道受阻","没有赶上交战"),
        callout("在途中迷了路","李广与赵食其的队伍迷路。虚线停在方向上，史书未定迷路处。"),
        point("已经在漠北","desert"),
        tag("与单于交战","northWei","shield","卫青与匈奴单于在漠北交战","此标用来对照同时发生的两件事，战场只作方位示意","army","漠北交战","东道军未到"),
        direction("单于向西北突围",["northWei","northWest"],"单于 · 向西北突围","survivors","rider","到卫青向南回师"),
        callout("单于向西北突围","漠北　单于向西北突围，卫青追赶未及。"),
        clear("到卫青向南回师"),
        direction("卫青向南回师",["northWei","south"],"卫青军 · 南越大漠","envoy","column"),
        view("卫青向南回师","从漠北往南，越过大漠回师。",[110.05,43.35,1.07]),
        tag("才遇见李广和赵食其","south","rider","回师后才遇上 · 漠南一带","两军终于相遇，确切地点未详","ink","漠南相遇","交战已结束"),
        callout("才遇见李广和赵食其","卫青向南回师后才遇李广、赵食其。相遇处仅标漠南一带。"),
      ],
      sources:[biography,campaign,han],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("report",march,[109.25,41.85,1.09]),
      heading:"军府追问失期，李广把责任揽到自己身上",
      when:"前119年 · 两军相遇以后",area:"大漠以南 · 军帐与问讯地点未详",
      caption:"军帐与李广身亡处未详",sites:["south"],
      opening:"卫青要向汉廷报告。催问落到李广营里，他让部下不要去承担自己的责任。",
      spoken:[
        say("卫青需要向汉武帝报告这一仗，便让长史，也就是军府的官员，去问两位将军为什么误期。李广没有立刻回答，军府后来又来催他当面交代。","context"),
        say("李广说，部下的校尉没有罪，是自己领兵失道，他自己去交代。到了军府，他回顾年轻时起，和匈奴打过七十多仗，说自己六十多岁了，不愿再面对审问。"),
        say("说完这些话，李广自尽。《史记》记，他那一军的人都哭了。消息传开，有些从没见过他的百姓，也为他掉泪。","resolution"),
      ],
      actions:[
        tag("去问两位将军为什么误期","south","letter","军府追问 · 为什么没能按时到","问讯地点未详，此处以漠南方位提示回师后的经过","ink","军府问讯","李广和赵食其失期"),
        callout("去问两位将军为什么误期","卫青派军府官员催问失期缘由，准备上报汉廷。"),
        tag("部下的校尉没有罪","south","official","李广说由自己去交代","校尉是军官。这里保留史书所记李广的说法","army","李广请自行答问","他说部下的校尉无罪"),
        callout("他自己去交代","李广　说是自己领兵失道，要亲自到军府说明。"),
        tag("李广自尽","south","book","李广在军府自尽","史书未定军府所在和李广身亡处","blocked","李广没有回来","确址未详"),
        callout("他那一军的人都哭了","《史记》记同行军士为李广哭泣，百姓闻讯也有人落泪。"),
      ],
      sources:[biography,campaign,han],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("people",march,[109.15,41.7,1.04]),
      heading:"赵食其回来了，士卒留下多少记载",
      when:"前119年战后 · 随行的人",area:"漠南 → 汉境方向",
      caption:"战后记载 · 审讯地未详",sites:["south","dingxiang"],
      opening:"赵食其获准赎罪。李广部下的名字和去向，史书留下的很少。",
      spoken:[
        say("同走东道的赵食其后来被审，判了死罪。朝廷准他赎罪，他成了平民。","context"),
        say("普通士卒呢？《汉书》给漠北大战记下全军死者以万计，数字是两路汉军的合计。跟着李广走东道的人，史书留下了他们在军中哭泣。至于有谁伤亡，有谁回到家，史书没有一份单列的名册。","resolution"),
      ],
      actions:[
        {type:"person-chain",cue:"同走东道的赵食其",place:"south",active:1,rows:armyRows},
        callout("朝廷准他赎罪","赵食其　同走东道，受审后获准赎罪，成了平民。"),
        {type:"person-chain",cue:"史书留下了他们在军中哭泣",place:"south",active:2,rows:armyRows},
        callout("史书留下了他们在军中哭泣","李广部下　史书记军中哭泣，同行士卒的伤亡与归乡去向未单列。"),
      ],
      sources:[biography,han,annals],
    },
    {
      map:"hexi",mapLayout:"mobei-march",phase:"aftermath",regionalCamera:camera("memory",[91.5,28.7,120.5,51.2],[106.8,39.25,1]),
      heading:"从司马迁笔下的李广，走向居延的李陵",
      when:"后世记忆 · 下篇回到前100年、前99年",area:"长安 → 河西以北的居延塞",
      caption:"前50年疆域参照 · 长安与居延",sites:["changan","juyan"],
      opening:"史书留下士卒的眼泪。再往后，李广的孙子李陵也从北方边塞出发。",
      spoken:[
        say("司马迁记得李广不善言辞。写到他的死，司马迁也记下军士和百姓的眼泪。后来王勃用了四个字，李广难封，人们也常借这件事说才能有时未必遇到机会。","memory"),
        say("下一篇还要出塞。前一百年，苏武从长安奉命出使。再往西看，河西北边是居延。前九十九年，李广的孙子李陵就从居延出塞。他和苏武，有一个回来了，有一个没有回来。","question"),
      ],
      actions:[
        callout("司马迁也记下军士和百姓的眼泪","司马迁写下军士和百姓怎样悼念李广。"),
        callout("李广难封","王勃《滕王阁序》　李广难封"),
        point("苏武从长安奉命出使","changan"),
        tag("苏武从长安奉命出使","changan","letter","苏武 · 从汉廷出使匈奴","下一篇从前100年说起","ink","苏武出使","从长安启程"),
        view("河西北边是居延","把视线拉向河西北面的居延。这里是李陵后来出塞的方位。",[103.8,39.4,1.1]),
        point("河西北边是居延","juyan"),
        tag("李陵就从居延出塞","juyan","rider","李陵 · 李广的孙子","李陵后来从居延出塞，与苏武各走一条路","geography","李陵出塞","下篇 · 苏武与李陵"),
      ],
      relatedStories:[link("return-li-ling-su-wu","苏武与李陵 · 两个人的回程")],
      sources:[biography,han,wangBo],
    },
  ],{eraLabel:"西汉 · 武帝",shortLabels:true});
}
