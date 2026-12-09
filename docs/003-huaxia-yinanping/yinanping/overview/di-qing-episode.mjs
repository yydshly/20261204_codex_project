import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const diQingId = "emotion-exp-di-qing";
export const diQingTitle = "狄青 · 过了昆仑关，出了汴京城";

const life = ["《宋史》卷二九〇 · 狄青、张玉、孙节传","https://www.shidianguji.com/book/LS0020/chapter/LS0020_1029"];
const frontier = ["《宋史》卷四九五 · 广源州、侬智高及战后安抚","https://www.shidianguji.com/book/LS0020/chapter/LS0020_2258"];
const chan = ["《读史方舆纪要》卷一一〇 · 南宁、昆仑关、归仁铺","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷一百十"];
const annals = ["李焘《续资治通鉴长编》卷一七四 · 宾州合兵及过关","https://zh.wikisource.org/zh-hans/續資治通鑑長編/卷174"];
const memorial = ["欧阳修《论狄青札子》","https://zh.wikisource.org/zh-hans/論狄青劄子"];
const record = ["《皇宋通鉴长编纪事本末》卷四〇 · 罢枢密使、出判陈州","https://zh.wikisource.org/zh-hans/皇宋通鑑長編紀事本末/卷040"];
const guangyuanStudy = ["《民族学界》第42期 · 越南侬智高研究与高平地望","https://ah.lib.nccu.edu.tw/bitstream/140.119/122676/1/72.pdf#page=11"];
const thanglong = ["UNESCO · 升龙皇城在今河内的地望","https://whc.unesco.org/en/list/1328/"];
const suzhouSource = ["钱公辅《义田记》· 苏州义庄","https://www.shidianguji.com/book/SBCK192/chapter/SBCK192_603"];

const loc = (name,coords,source,description,labelSide) =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0]});
const places = {
  suzhou:loc("苏州 · 上一站",[120.62,31.30],suzhouSource,"范氏义庄所在。镜头西南移是导览换场。","right"),
  capital:loc("汴京 · 今河南开封",[114.35,34.80],life,"北宋都城。狄青在这里请缨南下，回京后出任枢密使。","right"),
  yanzhou:loc("延州 · 今陕西延安一带",[109.49,36.60],life,"狄青在宋夏边地作战，从行伍升迁。","left"),
  guangyuan:loc("广源州 · 高平及桂越接境一带",[106.42,22.70],guangyuanStudy,"《宋史》说在邕州西南、郁江水源一带。以今高平及邻近边地帮助定位，州治和范围只作区域提示。","left"),
  thanglong:loc("升龙 · 今越南河内",[105.84,21.04],thanglong,"李朝都城。图中的城市点并非历史疆界。","left"),
  yong:loc("邕州 · 今广西南宁",[108.32,22.82],chan,"北宋广南西路据点。侬智高曾两次据邕州，战败焚城后宋军接管。","left"),
  guangzhou:loc("广州 · 今广州旧城一带",[113.26,23.13],frontier,"侬智高沿江东下后曾围城，未能攻克。图点取今城区。","right"),
  gui:loc("桂州 · 今广西桂林",[110.29,25.27],annals,"狄青会合孙沔、余靖后，由桂州到宾州。","right"),
  bin:loc("宾州 · 今广西宾阳一带",[108.81,23.22],annals,"宋军会兵地。图点取宾阳一带，不点定宋代营址。","right"),
  pass:loc("昆仑关 · 南宁东北山口",[108.662,23.106],chan,"宾州通向邕州的山口。图点依据现存古关一带。","left"),
  guiren:loc("归仁铺 · 南宁东郊约位",[108.49,22.92],chan,"关南交战地点。《读史方舆纪要》定位南宁府东，铺址和战阵精确位置未定。","right"),
  hejiang:loc("合江口 · 左右江会合处",[108.08,22.79],chan,"《宋史》记侬智高由此离开；进入大理前经过的道路未详。","left"),
  dali:loc("大理国 · 方向示意",[102.3,25.8],frontier,"宋史记侬智高遁入大理国，图标示政权和其方位，不指认他到达古都。","left"),
  temple:loc("相国寺 · 汴京城内",[114.354,34.790],life,"《宋史》记狄青一家到相国寺避水。图点取今大相国寺一带。","left"),
  chenzhou:loc("陈州 · 今河南周口淮阳一带",[114.88,33.73],record,"1056年狄青被派到陈州任职。","right"),
};

const realm = (place,name,coords,id,color) => ({place,name,coords,idleLabel:name,shape:{year:1100,id},color});
const realms = [
  realm("song","北宋",[111.1,29.8],"Northern Song","#4c7363"),
  realm("westXia","西夏",[105.4,39.0],"Western Xia","#947451"),
  realm("liao","辽",[117.45,42.8],"Liao Dynasty","#597d91"),
  realm("daliRealm","大理国",[102.1,25.95],"Kingdom of Dali","#82715a"),
];
const jiaozhi = {place:"jiaozhi",name:"交趾 · 李朝",idleLabel:"交趾 · 李朝",coords:[105.38,20.15],pointOnly:true};
const nationwide = [97.4,18.2,125.8,43.9];
const south = [102.6,19.0,116.1,27.8];
const frontierView = [104,19.5,112,25.6];
const passView = [107.79,22.57,109.13,23.60];
const capitalView = [112.6,32.5,116.5,36.15];
const base = {
  map:"kaifeng",mapLayout:"di-qing",physical_map:true,prioritizeCityLabels:true,
  caption:"疆域采用 015 的1100年例辨方位 · 虚线为路线示意",
  characterArt:{src:"assets/tour/portraits/song-di-qing.svg",cellSize:96,columns:4,
    roles:["di-qing","nong","soldier","official","civilian","emperor","scholar"],caption:"人物身份示意"},
};
const camera = (key,bounds,start,locatorOverview,references=realms) => ({
  regionalCamera:{id:diQingId+"-"+key,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},principal:"song",region:bounds,references,locatorOverview},
});
const southCamera = (key,start=[109.0,23.1,1.15]) =>
  camera(key,south,start,"广南 · 邕州、宾州与广州",[...realms,jiaozhi]);
const closeCamera = (key,start=[108.54,23.04,1.1]) => camera(key,passView,start,"邕州东北 · 昆仑关");
const pin = (cue,place,label,owner="song") => ({type:"city-control",cue,place,owner,label});
const turn = (cue,view,text) => ({...callout(cue,text),view});
const movement = (cue,sites,label,tone,traveler,until) => ({
  ...arrow(cue,sites,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:3600,
});
const holder = (cue,site,name,role,detail,slot="lead",until) =>
  ({...character(cue,site,name,role,detail,until),slot});
const clear = cue => ({type:"focus-clear",cue});
const sequence = (title,labels) => ({
  kind:"di-qing-record",title,steps:labels.map(([name,symbol])=>({name,symbol})),minWidth:208,topFirst:true,
});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});

export function diQingEpisode(quote) {
  return episode(places,[
    {
      ...base,...camera("from-suzhou",nationwide,[114.6,28,1.1],"北宋 · 从苏州到广南",[...realms,jiaozhi]),
      phase:"opening",when:"1052年前后 · 宋仁宗在位",area:"苏州 → 广南边地",
      heading:"从苏州往西南看，邕州在北宋南边",
      opening:"从江南拉到岭南。先认北宋的邕州、交趾的升龙，以及两地之间的广源州。边界与州治未详的地方按区域提示。",
      caption:"北宋疆域借1100年例辨方位 · 广源州区域约位",
      sites:["suzhou","yong","guangyuan","thanglong"],
      spoken:[
        say("上一篇在苏州，看范仲淹怎样用义田接济族人。现在把视线往西南移，越过长江以南的山岭，来到北宋的邕州，就是今天的广西南宁。","context"),
        say("从邕州再往西南看，是广源州，在今天越南高平和桂越接境一带。再向南，是交趾李朝的都城升龙，也就是今天的河内。","context"),
        say("《宋史》说，广源州名义上归邕州管，由本地首领带领各部，实际又受交趾约束。这里的归属并没有一条清楚的线。就在这片边地，侬智高开始起兵。","resolution"),
      ],
      actions:[
        pin(null,"suzhou","苏州 · 上一站"),
        turn("往西南移",[111.3,26.0,1.21],"视线向西南 · 苏州到岭南"),
        pin("北宋的邕州","yong","邕州 · 今南宁"),
        turn("再往西南看",[108.5,23.5,1.37],"邕州西南 · 广源州一带"),
        pin("是广源州","guangyuan","广源州 · 约位","nong"),
        turn("再向南",[107.5,22.7,1.36],"广源州以南 · 交趾李朝"),
        pin("都城升龙","thanglong","升龙 · 今河内","jiaozhi"),
        focus("实际又受交趾约束","guangyuan","book","广源州的归属","宋的羁縻名义 · 交趾的实际约束"),
      ],sources:[suzhouSource,frontier,guangyuanStudy,thanglong],
    },
    {
      ...base,...camera("guangyuan",frontierView,[107.25,22.75,1.15],"广源州与交趾",[...realms,jiaozhi]),
      phase:"action",when:"1052年前 · 广源州边地",area:"广源州 · 交趾 · 邕州",
      heading:"侬智高几次求归附北宋，都没有得到准许",
      opening:"从地方首领和宋、交趾两方面看起兵前的经过。史书留下的是行动与交涉，个人心思无从坐实。",
      caption:"广源州区域约位 · 书信线示往来方向",
      sites:["guangyuan","thanglong","yong"],
      spoken:[
        say("侬智高是当地首领。早年他和母亲阿侬据地，与交趾打过仗。他一度被俘，获释后受交趾任命，掌管广源州。后来双方再起冲突。","context"),
        say("他几次遣人向宋朝请求归附，送过驯象，也递过书信。宋朝以他受交趾管辖为由拒绝，后来再请，也没有答复。","action"),
        say("《宋史》记载，归附不成，他与交趾仍有仇怨，于是召集部众，把进军方向转向宋的邕州。至于跟着他起兵的人各自为什么来，史书没有逐个记下来。","resolution"),
      ],
      actions:[
        pin(null,"guangyuan","广源州 · 约位","nong"),
        holder("是当地首领","guangyuan","侬智高","nong","广源州首领"),
        holder("母亲阿侬","guangyuan","阿侬","civilian","与侬智高一起据地","family","一度被俘"),
        pin("受交趾任命","thanglong","升龙 · 交趾都城","jiaozhi"),
        pin("请求归附","yong","邕州 · 转呈书信"),
        movement("递过书信",["guangyuan","yong"],"向东北 · 请求归附","dispatch","letter","以他受交趾管辖"),
        focus("也没有答复","yong","letter","归附请求未获准","《宋史·广源州传》记朝廷以实属交趾为由拒绝"),
        clear("召集部众"),
        movement("转向宋的邕州",["guangyuan","yong"],"向东北 · 兵锋转向邕州","army","column"),
      ],sources:[frontier,guangyuanStudy],
    },
    {
      ...base,...southCamera("captured-yong",[108.8,23.0,1.13]),
      phase:"action",when:"1052年 · 邕州失守与广州解围",area:"邕州 → 广州 → 邕州",
      heading:"邕州城被攻破，广州却没丢",
      opening:"用同一张图对照侬智高沿江东下和解除广州之围后的回兵，邕州换色表示易手。",
      caption:"沿江进兵与向西返回 · 虚线为方向示意",
      sites:["guangyuan","yong","guangzhou"],
      spoken:[
        say("一零五二年，侬智高从郁江上游向东，攻破邕州。知州陈珙被杀。接着部众攻破沿江多座州城，一路向东，围住广州。","action"),
        say("广州城门不让一些居民进城避难。《宋史》记，那些进不去的人转而依附侬智高。城里原先打了井，外头水路被切断，守城还有井水可用。","context"),
        say("围了五十七天，广州仍未被攻下。侬智高向西退走，后来再占邕州。宋廷几次派兵未能解决，仁宗于是另派人接管南边的军队。","resolution"),
      ],
      actions:[
        pin(null,"yong","邕州 · 宋军驻地"),
        movement("从郁江上游向东",["guangyuan","yong"],"向东 · 沿郁江攻邕州","army","column"),
        pin("攻破邕州","yong","邕州 · 侬智高攻占","nong"),
        holder("知州陈珙被杀","yong","陈珙","official","邕州知州 · 城陷被杀","governor","围住广州"),
        turn("沿江多座州城",[111.25,23.25,1.16],"沿江东下 · 从邕州到广州"),
        pin("围住广州","guangzhou","广州 · 宋守"),
        movement("一路向东",["yong","guangzhou"],"向东 · 侬军围广州","army","column","向西退走"),
        focus("不让一些居民进城","guangzhou","house","被挡在城门外的人","史书记他们转而依附侬智高"),
        focus("守城还有井水","guangzhou","jug","广州仍有井水","水路被截，城内可用原有水井"),
        clear("广州仍未被攻下"),
        movement("向西退走",["guangzhou","yong"],"向西 · 广州撤围，后来再据邕州","withdraw","column"),
        turn("再占邕州",[109.6,23.25,1.2],"邕州 · 南征双方争夺的据点"),
      ],sources:[frontier,life],
    },
    {
      ...base,...camera("from-ranks",nationwide,[111.8,34.2,1.22],"延州与汴京"),
      phase:"action",when:"宋夏交战时 → 1052年",area:"延州 · 汴京 → 广南",
      heading:"范仲淹给他一本书，仁宗要他去掉脸上的字",
      opening:"先从宋夏边地认识狄青，再回到开封请缨南下。战地旧路未详，图上只标着史料能定位的节点。",
      caption:"延州宋夏边事 · 汴京请行 · 南征方向示意",
      sites:["yanzhou","capital","gui"],
      quote,spoken:[
        say("朝廷选的人叫狄青。他是从普通士卒升上来的，先在延州一带和西夏作战。范仲淹曾送他一部《左氏春秋》，要他从前代将帅的成败里学怎么带兵。","context"),
        say("他升了官，脸上还留着过去入军籍时刺的字。宋仁宗想让人替他去掉，狄青指着脸上的字，回答道。","action"),
        say(quote.text,"quote"),
        say("他愿意把军籍刺字留下，给军中人看。一零五二年，广南战事拖着未决。狄青在汴京上表请行，仁宗命他到南边统领各路军队。","resolution"),
      ],
      actions:[
        pin(null,"yanzhou","延州 · 宋夏边地"),
        holder("普通士卒","yanzhou","狄青","di-qing","从士卒升迁"),
        holder("范仲淹曾送他","yanzhou","范仲淹","scholar","曾在西北领边务","mentor","脸上还留着"),
        focus("《左氏春秋》","yanzhou","book","范仲淹给狄青的书","从历代将帅成败里学带兵"),
        clear("他升了官"),
        pin("宋仁宗想","capital","汴京 · 北宋都城"),
        turn("宋仁宗想",[113,35.4,1.37],"回到汴京 · 仁宗请狄青去掉军籍刺字"),
        holder("宋仁宗想","capital","宋仁宗","emperor","北宋皇帝","court","回答道"),
        holder("狄青指着脸","capital","狄青","di-qing","留着军籍刺字"),
        original(quote,"他愿意把"),
        movement("命他到南边",["capital","gui"],"向南 · 从汴京赴广南","envoy","column"),
        turn("命他到南边",[110.8,29.9,1.13],"受命南行 · 下一幕到桂州和宾州"),
      ],sources:[life,annals],
    },
    {
      ...base,...southCamera("rendezvous",[108.85,24.1,1.29]),
      phase:"action",when:"1052年末—1053年初 · 广南",area:"桂州 → 宾州 · 昆仑关",
      heading:"陈曙先出战失利，三路宋军才在宾州合兵",
      opening:"先在昆仑关标出陈曙所部失利，再沿路线看狄青会同孙沔、余靖从桂州到宾州。",
      caption:"桂州、宾州为会军节点 · 关口路线为示意",
      sites:["gui","bin","pass","yong"],
      spoken:[
        say("狄青到之前，陈曙所部先出战，在昆仑关一带溃败。狄青到广南后，会合孙沔、余靖，从桂州向西南进到宾州。","action"),
        say("宾州在昆仑关东北。狄青在宾州追究此前冒进和败退，陈曙、袁用等被处死。不同史料写下的人数略有差别。","context"),
        say("这时交趾表示愿意出兵，余靖已经做了接应准备。狄青认为借外兵会增加边患，请朝廷叫停。宋廷同意。接着，过关的就是在宾州会齐的宋军。","resolution"),
      ],
      actions:[
        pin(null,"pass","昆仑关 · 山口"),
        pin("陈曙所部","bin","宾州 · 关东北"),
        focus("在昆仑关一带溃败","pass","fort","昆仑关 · 陈曙前军溃败","败退去向未详"),
        clear("从桂州"),
        pin("从桂州","gui","桂州 · 今桂林"),
        movement("向西南进到宾州",["gui","bin"],"向西南 · 三路会兵宾州","envoy","column"),
        turn("进到宾州",[108.9,23.4,1.63],"宋军会于宾州 · 关口在西南"),
        holder("会合孙沔","bin","孙沔","official","与狄青、余靖合兵","sun","追究此前"),
        holder("会合孙沔","bin","余靖","scholar","曾筹备接应","yu","追究此前"),
        holder("追究此前","bin","狄青","di-qing","统一调度南征军"),
        focus("陈曙、袁用等","bin","book","宾州处置败军将领","陈曙、袁用等被处死，史籍所记人数不同"),
        focus("请朝廷叫停","bin","letter","朝廷取消借兵","过关由宾州会集的宋军执行"),
      ],sources:[life,frontier,annals],
    },
    {
      ...base,...closeCamera("cross-the-pass"),
      phase:"action",when:"1053年正月 · 昆仑关与归仁铺",area:"宾州 → 昆仑关 → 归仁铺",
      heading:"狄青越过昆仑关，到了归仁铺才交战",
      opening:"连起来看宾州、山口和邕州东郊。宋军走青线，侬军从邕州出迎走赭线。",
      caption:"归仁铺区域约位 · 行军走向示意",
      sites:["bin","pass","guiren","yong"],
      spoken:[
        say("昆仑关卡在宾州去邕州的山道上。《宋史》说，狄青先传令让军队休整。探哨以为宋军暂时不来，他却第二天就出发，一昼夜越过昆仑关，到归仁铺列阵。","action"),
        say("侬智高从邕州出来迎战。宋军前锋是孙节，他过去在延州跟狄青一起打过仗，这一次死在山下。朝廷后来追赠他官职，也给他的家人封赏。","context"),
        say("两军相持时，狄青让骑兵分两翼出击。史传还记下右边一支骑兵的将领张玉。侬军败退，侬智高夜里回到邕州，放火后离开。","resolution"),
      ],
      actions:[
        pin(null,"bin","宾州 · 宋军会兵"),
        pin("卡在宾州去邕州","pass","昆仑关 · 山道关口"),
        pin("去邕州的山道","yong","邕州 · 侬军据守","nong"),
        holder("先传令让军队休整","bin","狄青","di-qing","宋军将领","lead","第二天就出发"),
        focus("探哨以为","bin","fort","上报的是宋军还在休整","《宋史·狄青传》记宋军次日行进"),
        clear("第二天就出发"),
        movement("第二天就出发",["bin","pass","guiren"],"向西南 · 越昆仑关到归仁铺","envoy","column"),
        pin("到归仁铺","guiren","归仁铺 · 约位"),
        movement("从邕州出来迎战",["yong","guiren"],"向东 · 侬军出城迎战","army","column","让骑兵分两翼"),
        turn("宋军前锋是孙节",[108.53,22.92,1.10],"归仁铺 · 宋军前锋孙节"),
        holder("宋军前锋是孙节","guiren","孙节","soldier","前锋 · 战死","front","让骑兵分两翼"),
        focus("死在山下","guiren","book","孙节战死","曾在延州与狄青共事，身后其家人获封赏"),
        clear("让骑兵分两翼"),
        holder("让骑兵分两翼","guiren","狄青","di-qing","指挥两翼骑兵","lead","侬军败退"),
        holder("将领张玉","guiren","张玉","soldier","率右侧一支骑兵","front","侬军败退"),
        movement("侬军败退",["guiren","yong"],"向西 · 侬军退回邕州","withdraw","column"),
      ],sources:[life,annals,chan],
    },
    {
      ...base,...camera("back-to-yong",[98.7,20.1,112.8,27],[107,23.5,1.26],"邕州往西 · 大理国",[...realms,jiaozhi]),
      phase:"action",when:"1053年 · 宋军重新接管邕州",area:"归仁铺 · 邕州 · 合江口",
      heading:"邕州换回宋军，曾被掳的人得以回去",
      opening:"宋军进入城中、被掳的人获释和侬智高去向分别标注。地图只指向大理国，逃亡全程没有确定。",
      caption:"邕州城换色 · 赴大理只标去向",
      sites:["guiren","yong","hejiang","dali"],
      storyStrip:sequence("邕州战后",[
        ["宋军入城","fort"],["被掳者获释","resident"],["去向待核","book"],
      ]),
      spoken:[
        say("次日天亮，宋军接管邕州。《宋史》记，军中招回了一批曾被俘掳和胁从的老壮，安慰过后，让他们回去。广源州传还记，朝廷下赦令，减免受战事波及之地的负担。","action"),
        say("军中有人想把一具穿特殊袍服的尸身当作侬智高上报。狄青认为无法认定，没有报这样的战功。《宋史》另记侬智高从合江口逃往大理，他最终怎样，记载没有定论。","resolution"),
      ],
      actions:[
        pin(null,"yong","邕州 · 战前为侬军所据","nong"),
        movement("次日天亮",["guiren","yong"],"向西 · 宋军接管邕州","envoy","column","军中招回"),
        pin("接管邕州","yong","邕州 · 宋军接管"),
        strip("接管邕州",0,"次日天亮，宋军进邕州"),
        holder("招回了一批","yong","被掳的居民","civilian","姓名未载 · 遣返","people","朝廷下赦令"),
        strip("让他们回去",1,"史书记曾受俘胁者被遣回"),
        strip("无法认定",2,"衣袍不足以指认尸身"),
        pin("从合江口","hejiang","合江口 · 左右江会合","nong"),
        movement("逃往大理",["yong","hejiang","dali"],"向西 · 入大理国，去向示意","withdraw","direction"),
        turn("逃往大理",[103.8,24.3,1.15],"《宋史》记遁入大理 · 最后结局未定"),
      ],sources:[life,frontier,chan],
    },
    {
      ...base,...camera("leave-the-court",capitalView,[114.6,34.6,1.2],"汴京 · 陈州"),
      phase:"aftermath",when:"1053—1057年 · 归朝与出判陈州",area:"汴京 → 陈州",
      heading:"军士认得狄青，这份声望也成了朝中的疑虑",
      opening:"从枢密院到陈州，区分军中敬重、廷臣的政治疑虑、京城传言和朝廷任免。",
      caption:"1056年调任 · 汴京至陈州方向示意",
      sites:["capital","temple","chenzhou"],
      spoken:[
        say("狄青回到汴京，仁宗让他做枢密使，掌管朝廷的军事事务。他出门时，认得他的军士常指着他相互夸赞。","context"),
        say("京城发大水，他带家人到相国寺避水，外头又起传言。欧阳修上书，说没见到狄青有显著过错，却担心一个掌兵权的武将这样得军心，会给朝廷和他本人带来祸患。","action"),
        say("一零五六年，仁宗免去他的枢密使，把他调往汴京东南的陈州。他还有官职，离开了京城的军政中枢。次年二月，他在陈州病逝，朝廷赐谥武襄。","memory"),
      ],
      actions:[
        pin(null,"capital","汴京 · 北宋都城"),
        holder("做枢密使","capital","狄青","di-qing","枢密使 · 掌军政"),
        focus("指着他相互夸赞","capital","soldier","士卒认得狄青","他从军中做到掌管朝廷军政"),
        clear("京城发大水"),
        pin("到相国寺避水","temple","相国寺 · 家人避水","memory"),
        holder("欧阳修上书","capital","欧阳修","scholar","奏请免枢密","court","一零五六年"),
        focus("没见到狄青","capital","letter","欧阳修的奏疏","未见狄青显过，所虑在武臣掌军权并得军心"),
        clear("调往汴京东南"),
        movement("调往汴京东南",["capital","chenzhou"],"向东南 · 出判陈州","dispatch","party"),
        pin("东南的陈州","chenzhou","陈州 · 今周口淮阳"),
        holder("病逝","chenzhou","狄青","di-qing","病逝 · 谥武襄"),
      ],sources:[life,memorial,record],
    },
    {
      ...base,...camera("remembered",[112.4,32.2,117.2,36.9],[114.55,34.25,1.2],"陈州 → 汴京 · 下一站"),
      phase:"aftermath",when:"1068年 → 1074年 · 北宋开封",area:"陈州 · 汴京",
      heading:"十一年后，神宗又让人取来狄青的画像",
      opening:"仁宗时调离枢密，神宗时取像致祭。末尾回到汴京，交给郑侠和《流民图》。",
      caption:"把视线移回汴京 · 下一站郑侠和《流民图》",
      sites:["chenzhou","capital"],
      spoken:[
        say("狄青去世十一年后，宋神宗命人把画像取进宫里，亲自写祭文，又派人到狄家祭祀。那个不肯去掉军籍刺字的将领，后来又被朝廷记起来。","memory"),
        say("下一站，地图仍留在开封，时间到一零七四年。有人从城门进出，有人逃荒来到城下。守门的郑侠，把他看到的人画了下来。","memory"),
      ],
      actions:[
        pin(null,"chenzhou","陈州 · 狄青卒地","memory"),
        pin("画像取进宫里","capital","汴京 · 神宗取像","memory"),
        focus("画像取进宫里","capital","book","宋神宗取狄青画像","1068年 · 写祭文，遣人到狄家致祭"),
        clear("时间到一零七四年"),
        turn("时间到一零七四年",[114.35,34.8,1.49],"回到1074年的汴京 · 接郑侠和《流民图》"),
        pin("守门的郑侠","capital","汴京 · 下一站"),
      ],sources:[life,record,["郑侠《西塘集》卷一 · 熙宁七年进图奏疏","https://zh.wikisource.org/zh-hans/西塘集_(四庫全書本)/卷1"]],
      relatedStories:[link("emotion-middle-zheng-refugees","郑侠和《流民图》")],
    },
  ],{eraLabel:"北宋 · 仁宗至神宗",shortLabels:true});
}
