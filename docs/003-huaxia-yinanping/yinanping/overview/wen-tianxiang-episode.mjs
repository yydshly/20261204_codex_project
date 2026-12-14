export const wenTianxiangId = "emotion-v4-wen-tianxiang";

const life = ["《宋史》卷四一八 · 文天祥传","https://zh.wikisource.org/wiki/宋史/卷418#文天祥"];
const lingding = ["《指南后录》·《过零丁洋》及诗后自记","https://www.shidianguji.com/zh/book/SBCK233/chapter/SBCK233_1025"];
const southJourney = ["《指南后录》卷一之下 · 广州至金陵","https://zh.wikisource.org/wiki/指南後錄/卷1下"];
const northJourney = ["《指南后录》卷二 · 建康至燕地","https://zh.wikisource.org/wiki/指南後錄/卷2"];
const journey = ["《文艺报》· 文天祥的最后一段旅程","https://www.chinawriter.com.cn/n1/2024/0819/c442005-40301248.html"];
const prisonPoem = ["《指南后录》卷三 ·《正气歌》并序","https://zh.wikisource.org/wiki/指南後錄/卷3#正氣歌"];
const prisonDate = ["北京市大兴区纪委监委 · 1281年夏写《正气歌》","https://dxjjjc.bjdx.gov.cn/jjjcw/lzjy10/jswl/2266779/index.html"];
const haifeng = ["汕尾市人民政府 · 五坡岭被俘与方饭亭","https://www.shanwei.gov.cn/shanwei/swly/yswh/content/post_1192663.html"];
const fangfan = ["汕尾市文广旅体局 · 方饭亭古代碑刻小考","https://www.shanwei.gov.cn/shanwei/swzdly/whjg/whjg03/gzdt/content/post_1211811.html"];
const shrine = ["北京市文物局 · 文天祥祠、柴市与刻石","https://wwj.beijing.gov.cn/bjww/362771/362779/dqpqgzdwwbhdw/523529/index.html"];
const prisonSite = ["首都之窗 · 文天祥祠与土牢旧址","https://www.beijing.gov.cn/gate/big5/www.beijing.gov.cn/renwen/rwzyd/gdwh/wtxc/202107/t20210706_2430307.html"];
const school = ["北京市东城区文旅局 · 府学小学师生在文天祥祠纪念","https://www.bjdch.gov.cn/zwgk/zdlygk/ggwhtyxx/202404/t20240402_3608367.html"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  yashan:place("崖门 · 今广东江门新会",113.079,22.265),
  ganzhou:place("赣州 · 今江西赣州",114.94,25.86),
  xingguo:place("兴国 · 今江西兴国",115.36,26.34),
  kongkeng:place("空坑 · 今江西永丰一带",115.44,27.31),
  wupo:place("五坡岭 · 今广东海丰",115.34,22.99),
  chaoyang:place("潮阳 · 今广东汕头潮阳",116.60,23.27),
  dongSea:place("",116.33,22.65),
  eastEstuary:place("",114.22,22.02),
  lingding:place("零丁洋 · 珠江口水域",113.72,22.38),
  guangzhou:place("广州",113.27,23.13),
  yingde:place("英德 · 北江沿线",113.41,24.18),
  shaoguan:place("",113.60,24.80),
  dayuling:place("",114.32,25.32),
  nanan:place("南安军 · 今江西大余",114.36,25.39),
  wanan:place("",114.79,26.46),
  jizhou:place("吉州 · 今江西吉安",114.99,27.11),
  longxing:place("",115.89,28.68),
  hukou:place("",116.22,29.74),
  anqing:place("安庆 · 长江北岸",117.04,30.51),
  jiankang:place("建康 · 今江苏南京",118.78,32.06),
  yangzhou:place("扬州",119.42,32.39),
  gaoyou:place("",119.46,32.79),
  huaian:place("淮安 · 淮河一带",119.14,33.50),
  xuzhou:place("徐州",117.18,34.26),
  pingyuan:place("",116.44,37.16),
  hejian:place("河间 · 今河北河间",116.09,38.44),
  baozhou:place("",115.48,38.87),
  dadu:place("大都 · 今北京",116.39,39.91),
  prison:place("兵马司狱 · 今文天祥祠一带",116.410,39.939),
  chaishi:place("柴市 · 今府学胡同西口一带",116.408,39.939),
  shrine:place("文天祥祠 · 北京府学胡同",116.410,39.939),
  wupomemory:place("方饭亭 · 海丰五坡岭",115.34,22.99),
  wuni:place("乌泥泾 · 今上海徐汇一带",121.43,31.13),
  suzhou:place("苏州 · 郑思肖生活处",120.622,31.313),
}};

const coast = [110.9,20.3,118.75,25.7];
const south = [109.2,20.6,121.8,30.3];
const corridor = [109.2,21.1,122.2,42.2];
const daduBounds = [114.9,38.85,117.8,40.8];
const city = [116.42,39.935,1.6];
const terrain = {replaceTerritories:true,references:[]};
const zhengqiQuote = "天地有正气，杂然赋流形。";
const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,stagger:340,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:5200,...timing,...visual,
});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const guide = (id,label,description,source=life) => ({place:id,label,title:scene.places[id].name,description,source});
const person = (name,role,summary) => ({name,role,summary});
const retire = (cue,fallback) => ({until:cue,untilAt:fallback});

const cape = guide("yashan","崖门","崖山海战发生在今广东江门新会的崖门水域。文天祥在海战以前被俘，随元军到了崖山。");
const captured = guide("wupo","五坡岭","《宋史》记文天祥在五坡岭吃饭时遭突袭。今海丰五坡岭留有表忠祠和方饭亭。",haifeng);
const tide = guide("lingding","零丁洋","今称伶仃洋，在珠江口。诗与诗后自记说明了写诗、交诗的先后，画面只标水域范围。",lingding);
const capital = guide("dadu","大都","元朝的都城，在今天的北京。文天祥在1279年被押到这里。");
const jail = guide("prison","兵马司狱","文天祥被关在元大都兵马司的土牢。北京市政府将今文天祥祠一带指认为旧址。",prisonSite);
const market = guide("chaishi","柴市","北京市文物局以今府学胡同西口一带指认就义地。点位只示街区。",shrine);
const minister = person("文天祥","南宋丞相、信国公","江西吉水人。临安降元后继续领兵，在海丰被俘。留下《过零丁洋》和《正气歌》。");
const marshal = person("张弘范","元军统帅","在潮阳接见被俘的文天祥，随后要他写信招降张世杰。");
const deng = person("邓光荐","南宋旧臣，与文天祥同被押解","文天祥在《指南后录》中称他为中斋。邓光荐病留金陵，后来为文天祥撰写传记。");

function frame({phase,heading,when,area,lead,spoken,map="dadu",edition,bounds=corridor,view=[115.3,31.8,1.03],
  caption="1300年例 · 依据诗题与史传连接节点",mapPlaces=[capital],physical_map=false,...visual}) {
  return {phase,scene,map,edition,heading,orientation:{when,area,eraLabel:"宋元之交"},spoken,caption,physical_map,
    contextMap:physical_map?terrain:undefined,mapGuide:{opening:lead,places:mapPlaces},
    regionalCamera:{id:wenTianxiangId,bounds,start:view},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(item=>item.text).join(""),time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual};
}

export function wenTianxiangEpisode(quote,{afterward="huang-daopo"}={}) {
  const toZheng=afterward==="zheng-sixiao";
  return [
    frame({
      phase:"opening",heading:"崖山之前，文天祥已被元军抓住",
      when:"1279年崖山 → 回看1277年江西",area:"崖门 · 江西 · 广东",
      map:"yuan-linan",edition:"result",bounds:south,view:[114.7,25.1,1.14],
      caption:"1300年例参照 · 回看宋元易代",mapPlaces:[cape,captured],
      lead:"从崖门回到江西，看看这位南宋丞相曾怎样领兵，又为何退到广东。",
      spoken:[
        line("崖山的船阵散了。上一回提到，有个宋臣在开战前就落在元军手里。他叫文天祥。要看他怎么到了那片海上，先从崖门往北，回到江西。","context"),
        line("文天祥是江西吉水人。元军进逼临安时，他在赣州募兵救援，后来做过南宋右丞相。临安降元以后，他仍为海上的宋廷领兵，一度从广东打回江西。"),
        line("元将李恒追来，宋军在永丰空坑一带溃散。幕僚赵时赏自称姓文，追兵抓走了他，他后来遇害。文天祥暂时脱身，收拢残兵，往广东退。"),
      ],
      actions:[
        light(["yashan"]),
        focus("yashan","sea-handoff","boat","崖山之前 · 文天祥已被俘","从海上回看文天祥在江西的来路"),
        steer("先找到江西赣州。文天祥曾在这里募兵。",[114.92,25.94,1.30],at("从崖门往北",11100)),
        light(["ganzhou"],at("在赣州募兵救援",17100)),
        focus("ganzhou","wen-musters","official","赣州 · 文天祥募兵救援","临安降元后，他仍为海上的宋廷领兵",at("在赣州募兵救援",17100)),
        route(["wupo","ganzhou","xingguo"],"march","宋军一度从广东打回江西",at("一度从广东打回江西",26100),{traveler:"garrison",...retire("宋军在永丰空坑一带溃散",31600)}),
        focus("kongkeng","zhao-shishang","person","空坑 · 赵时赏自称姓文","追兵抓走赵时赏，他后来遇害",at("赵时赏自称姓文",35100)),
        route(["kongkeng","wupo"],"retreat","文天祥收拢残兵退往广东",at("往广东退",45300),{traveler:"garrison",travelMs:3700}),
        light(["wupo"],at("往广东退",45300)),
      ],
      people:[minister,person("赵时赏","文天祥幕僚","江西兵败时自称姓文而被擒，文天祥暂时脱身。")],
      sources:[life,haifeng,southJourney],
    }),
    frame({
      phase:"action",heading:"五坡岭一顿饭还没吃完，元军就到了",
      when:"南宋祥兴元年冬 · 十二月",area:"海丰五坡岭 · 潮阳",
      map:"yuan-established",bounds:coast,view:[115.53,23.26,1.7],physical_map:true,
      caption:"按今地定位 · 押解方向示意",mapPlaces:[captured,guide("chaoyang","潮阳","被俘后文天祥被带到潮阳，在这里见到张弘范。")],
      lead:"看海丰和潮阳。由五坡岭被俘，到潮阳见元军主将，文天祥已走不了自己的路。",
      spoken:[
        line("宋朝祥兴元年冬，文天祥退到广东海丰。《宋史》记他正在五坡岭吃饭，元军突然赶到，身边的人来不及迎战。文天祥被俘。"),
        line("跟着他转战的刘子俊、陈龙复等人在这次败局里死去。杜浒曾陪他从元军拘押中逃走，这一次也被俘，后来死在囚禁中。"),
        line("元军把他带到潮阳见张弘范。左右叫他下拜，他没有拜。张弘范改用待客的礼节接见，随后把他带上了开往崖山的船。"),
      ],
      actions:[
        light(["wupo"]),
        focus("wupo","wen-captured","custody","五坡岭 · 文天祥被俘","吃饭时遇突袭，部众来不及迎战",at("文天祥被俘",10600),"army"),
        focus("wupo","wen-companions","person","刘子俊、陈龙复、杜浒","随文天祥转战，败后死去",at("刘子俊、陈龙复",13400)),
        light(["chaoyang"],at("带到潮阳",24200)),
        route(["wupo","chaoyang"],"custody","元军将战俘押往潮阳",at("带到潮阳",24200),{traveler:"escort",travelMs:4100}),
        focus("chaoyang","zhang-meeting","official","潮阳 · 见张弘范","文天祥不肯下拜，随后仍被带去海上",at("他没有拜",29200)),
      ],
      people:[minister,marshal,person("杜浒","文天祥随从","曾随文天祥从元军拘押中脱身。五坡岭兵败后再次被俘，后来死去。")],
      sources:[life,haifeng,lingding],
    }),
    frame({
      phase:"action",heading:"一封招降信，他用一首早已写下的诗作答",
      when:"1279年初 · 过零丁洋与崖山交诗",area:"广东东部沿海 · 珠江口 · 崖山",
      map:"yuan-established",bounds:coast,view:[114.84,22.36,1.23],physical_map:true,
      caption:"零丁洋取水域范围 · 行船与交诗示意",mapPlaces:[tide,cape],
      lead:"沿广东海岸向西，先看珠江口的零丁洋，再看张弘范为什么索要一封信。",
      spoken:[
        line("看珠江口。被俘后不久，文天祥随元军水师经过零丁洋。崖山的宋廷还在，他却已是战俘。他写下《过零丁洋》，回想这些年打仗，也写此刻的孤单。"),
        line("后来，张弘范要他写信招降守崖山的张世杰。他说，自己未能救护父母一般的故国，怎么能叫别人背离它？对方催得紧，他交出已经写好的诗。"),
        line(quote.text,"quote"),
        line("汗青在这里指史册。他要留下的，是这颗心。张弘范收了诗，招降信没有写成。"),
      ],
      actions:[
        light(["chaoyang","yashan"],{}, {symbol:"label"}),
        light(["lingding"],at("经过零丁洋",5700),{symbol:"region"}),
        route(["chaoyang","dongSea","eastEstuary","lingding"],"custody","乘元军船沿海向西",at("经过零丁洋",5700),{traveler:"boat",water:true,...retire("后来，张弘范要他写信",15600)}),
        focus("lingding","poem-written","pen","零丁洋 · 写下《过零丁洋》","当时已是战俘，崖山的宋廷尚在",at("他写下《过零丁洋》",10200)),
        route(["lingding","yashan"],"custody","随元军抵崖山",at("张弘范要他写信",15700),{traveler:"boat",water:true,travelMs:3000}),
        focus("yashan","asked-to-surrender","letter","张弘范索要招降信","要文天祥劝张世杰归降",at("张弘范要他写信",15700)),
        focus("yashan","poem-instead","book","交出旧诗 · 拒写招降信","诗后自记把写诗与交诗分开",at("他交出已经写好的诗",26400)),
        {type:"float",voice:true,...at(quote.text,30500),...retire("汗青在这里",36100)},
      ],
      people:[minister,marshal,person("张世杰","南宋水军统帅","招降信原是要写给他的。当时他领兵守在崖山船阵。")],
      sources:[lingding,life,journey],
    }),
    frame({
      phase:"action",heading:"崖山战后，从广州取道赣江、长江北上",
      when:"1279年 · 押解前半程",area:"广州 · 大余 · 吉安 · 南京",view:[115.07,25.2,1.5],
      mapPlaces:[guide("guangzhou","广州","《指南后录》从广州起记沿途诗作。",southJourney),
        guide("nanan","南安军","今江西大余，是跨过大庾岭进入赣江水系的节点。",journey),
        guide("jiankang","建康","今南京，文天祥在驿馆写下《金陵驿》等诗。",southJourney)],
      lead:"顺着诗题找地点。从广东进江西，再从赣江转进长江。",
      spoken:[
        line("崖山败后，张弘范又劝文天祥做元朝的官。文天祥说，国亡未能挽救，已经有罪，哪里还能改事另一位君主。随后他被押解，从广州北上。"),
        line("《指南后录》的诗题记住了来路。押解队伍由广州经英德向北，翻过大庾岭，进入江西南安军。再经万安到吉州，这里离他的故乡吉水已经很近，却仍得继续走。"),
        line("押解队伍顺长江经过安庆，到了建康，也就是今天的南京。同被押送的南宋旧臣邓光荐病了，留在金陵。文天祥继续往北。"),
      ],
      actions:[
        light(["guangzhou"]),
        focus("guangzhou","northbound-order","custody","广州 · 由元军押解北上","崖山败后张弘范劝他出仕，他拒绝",at("从广州北上",13200)),
        route(["guangzhou","yingde","shaoguan","dayuling","nanan"],"custody","向北过大庾岭，入江西",at("由广州经英德向北",16500),{traveler:"escort"}),
        light(["yingde","nanan"],at("进入江西南安军",21400),{symbol:"label"}),
        route(["nanan","wanan","jizhou"],"custody","沿赣江到吉州",at("再经万安到吉州",24900),{traveler:"boat",water:true,travelMs:3900}),
        focus("jizhou","pass-home","house","吉州 · 已近江西故乡","经过旧地，仍被押往北方",at("离他的故乡吉水已经很近",26700)),
        steer("顺赣江转入长江。地图往东北移，找安庆和建康。",[117.03,28.9,1.29],at("顺长江经过安庆",32000)),
        route(["jizhou","longxing","hukou","anqing","jiankang"],"custody","经鄱阳湖口，沿长江到建康",at("顺长江经过安庆",32000),{traveler:"boat",water:true}),
        light(["anqing","jiankang"],at("到了建康",35200),{symbol:"label"}),
        focus("jiankang","deng-stays","person","建康 · 邓光荐病留","同被押解的宋臣，在这里和文天祥分路",at("邓光荐病了",40100)),
      ],
      people:[minister,deng],
      sources:[life,southJourney,journey],
    }),
    frame({
      phase:"action",heading:"渡过淮河，经徐州、河间到大都",
      when:"1279年 · 押解后半程",area:"建康 · 淮河 · 河间 · 大都",view:[118.71,34.7,1.29],
      mapPlaces:[guide("huaian","淮安","文天祥在淮安作诗，渡淮后写过淮河有感。这里曾是宋金对峙的边界附近。",northJourney),
        guide("hejian","河间","文天祥在这里遇见南宋旧臣家铉翁，并写诗相赠。",journey),capital],
      lead:"由长江转向淮河，越过昔日宋金分界一带，再往北找徐州、河间和大都。",
      spoken:[
        line("从建康离开，押解队伍经扬州、高邮到淮安。淮河曾是宋金分界。文天祥在诗里写，渡过去，才觉得出了故国的地界。"),
        line("过淮以后，沿徐州往北到河北河间。他见到旧友家铉翁。家铉翁也不肯出仕元朝，被安置在这里，后来教书。他们分别时，文天祥留下了《河间》诗。"),
        line("这一年秋天，他被送进大都，也就是今天的北京。从南海边走到北方，沿途许多地点能在他的诗里找到。到了大都，这条路停在兵马司的狱里。"),
      ],
      actions:[
        light(["jiankang"]),
        route(["jiankang","yangzhou","gaoyou","huaian"],"custody","离开建康，经扬州到淮安",at("从建康离开",0),{traveler:"boat",water:true}),
        light(["yangzhou","huaian"],at("高邮到淮安",4500),{symbol:"label"}),
        focus("huaian","huai-crossing","water","渡淮河 · 昔日宋金边界","经过旧界时，他把离开故土的感受写进诗",at("淮河曾是宋金分界",5750)),
        route(["huaian","xuzhou","pingyuan","hejian"],"custody","渡淮后，经徐州北上",at("沿徐州往北",13100),{traveler:"escort",travelMs:5400}),
        steer("徐州往北，跟押解队伍移到河北。",[117.2,37.0,1.30],at("沿徐州往北",13100)),
        light(["xuzhou","hejian"],at("到河北河间",15900),{symbol:"label"}),
        focus("hejian","old-friend","book","河间 · 遇见旧臣家铉翁","家铉翁没有出仕元朝，后来在河间授徒",at("见到旧友家铉翁",17600)),
        route(["hejian","baozhou","dadu"],"custody","从河间继续北上至大都",at("他被送进大都",30000),{traveler:"escort",travelMs:4200}),
        light(["dadu"],at("到了大都，这条路",38900)),
        focus("dadu","dadu-custody","custody","大都 · 转入兵马司狱","文天祥1279年被押到元朝都城",at("这条路停在兵马司的狱里",39700)),
      ],
      people:[minister,person("家铉翁","南宋旧臣","不出仕元朝，留在河间授徒。文天祥北上时曾经过河间与他见面。")],
      sources:[northJourney,journey,life],
    }),
    frame({
      phase:"action",heading:"元廷想用他的才干，他仍不肯受官",
      when:"1279年抵达大都后",area:"元大都 · 兵马司狱",
      bounds:daduBounds,view:city,physical_map:true,caption:"兵马司狱取今祠旧址一带",
      mapPlaces:[jail,capital],
      lead:"从大都拉近到兵马司。入狱之后，他一度还有过归乡的可能。",
      spoken:[
        line("到了大都，元廷看重文天祥的才干，派宋朝旧官王积翁来传话。《宋史》记他曾说，若能得到宽免，愿穿道士衣回故乡；要他做元官，他不能把平生所做的都抛掉。"),
        line("王积翁想拉几位宋朝旧官一起求情，事情终究没成。元廷有人担心，一放他走，江南还会因他再起兵。归乡的路没有打开。"),
        line("在零丁洋，他把旧诗交给张弘范。在大都，他仍认自己是受过宋朝恩义的丞相。活着归乡这条路可以谈，替元朝做官，他不肯。"),
      ],
      actions:[
        light(["prison"]),
        focus("prison","guarded-in-dadu","custody","大都兵马司狱 · 文天祥被拘","文天祥祠在土牢旧址一带"),
        focus("prison","wang-offer","official","王积翁 · 替元廷传话","元廷想用文天祥，文天祥拒绝出仕",at("王积翁来传话",6500)),
        focus("prison","wish-home","house","曾提归乡 · 不领元朝官职","《宋史》记他愿以道士身份回乡",at("愿穿道士衣回故乡",11700)),
        focus("prison","not-released","custody","求情未成 · 继续被关押","元廷有官员顾虑他回到江南后再有人起兵",at("归乡的路没有打开",29300)),
      ],
      people:[minister,person("王积翁","入元任职的宋朝旧官","受命向文天祥传话，曾想与其他官员一同请释文天祥。史籍也写作王绩翁。")],
      sources:[life,prisonPoem,prisonSite],
    }),
    frame({
      phase:"action",heading:"狱中雨水漫进来，他想起了苏武和守城人",
      when:"1281年夏 · 在大都被囚约两年",area:"大都 · 兵马司土牢",
      bounds:daduBounds,view:city,physical_map:true,caption:"狱中环境据《正气歌》序 · 标识为示意",
      mapPlaces:[jail],
      lead:"地图停在兵马司。文天祥在诗序里亲自记下，这近两年是怎样过的。",
      spoken:[
        line("一二八一年夏天，他在大都已被囚将近两年。《正气歌》的序里写，牢房窄小低湿。下雨时，积水能浮起床和几案。暑气闷在里头，腐米和汗垢的气味混在一起。"),
        line("他想起孟子说的浩然之气，也想起过去在危急时作过选择的人。诗里有苏武留下的节杖，有睢阳的张巡，也有常山的颜杲卿。他在土牢里写下《正气歌》。"),
        line(zhengqiQuote,"quote"),
        line("在海上，他说要把自己的心留给史册。到了牢里，他从这些人的旧事里找到了坚持下去的办法。"),
      ],
      actions:[
        light(["prison"]),
        focus("prison","cell-damp","custody","土牢 · 窄小昏暗","《正气歌》序写夏天牢房里混杂的气味",at("牢房窄小低湿",8300)),
        focus("prison","cell-flood","water","雨后 · 床几浮在积水中","这一幕来自文天祥自作的诗序",at("积水能浮起床和几案",11200)),
        focus("prison","recall-history","staff","从苏武的节杖想到守城的人","诗里还写到张巡与颜杲卿",at("诗里有苏武留下的节杖",23800)),
        focus("prison","prison-poem","pen","狱中写下《正气歌》","诗序从土牢写到他用来勉励自己的古人",at("他在土牢里写下",31500)),
        {type:"shade",opacity:.12,...at("他在土牢里写下",31500)},
        {type:"float",text:"「"+zhengqiQuote+"」",attribution:"文天祥《正气歌》",...at(zhengqiQuote,34400),...retire("在海上，他说",40500)},
      ],
      people:[minister],
      relatedStories:[{id:"return-li-ling-su-wu",label:"回看苏武"},{id:"city-changshan",label:"回看常山"},{id:"city-suiyang",label:"回看睢阳"}],
      sources:[prisonPoem,prisonDate,prisonSite],
    }),
    frame({
      phase:"aftermath",heading:"柴市行刑之后，欧阳氏来收殓",
      when:"1283年 · 元至元十九年十二月",area:"大都兵马司狱 · 柴市",
      bounds:daduBounds,view:city,physical_map:true,caption:"柴市指认至今府学胡同西口一带",
      mapPlaces:[jail,market],
      lead:"牢狱和柴市都在今天府学胡同一带。地图指到街区，看看后来到柴市的人。",
      spoken:[
        line("到一二八三年，元廷仍没有放他走。忽必烈最后问他还有什么愿望。《宋史》记文天祥回答，自己受宋朝恩义，做过丞相，不能再事另一朝。","resolution"),
        line("随后他被押到大都的柴市行刑。《宋史》记他临刑朝南拜了拜。往南是宋朝原来的地方，也是他没能再回去的故乡。"),
        line("几天后，妻子欧阳氏来收殓遗体。文天祥留在衣带里的文字，也被史传记了下来。"),
      ],
      actions:[
        light(["prison"]),
        focus("prison","kublai-asks","official","忽必烈最后问他的意愿","文天祥仍以受宋恩、为宋相作答",at("忽必烈最后问他",5700)),
        light(["chaishi"],at("大都的柴市行刑",15800)),
        focus("chaishi","last-at-chaishi","tablet","1283年 · 柴市被处死","《宋史》记临刑向南拜，古址只示街区",at("大都的柴市行刑",15800)),
        focus("chaishi","ouyang-collects","person","欧阳氏 · 几天后来收殓","《宋史》留下家属最后来做的一件事",at("妻子欧阳氏来收殓遗体",26500)),
      ],
      people:[person("欧阳氏","文天祥之妻","《宋史》记文天祥死后数日，欧阳氏来收殓遗体。"),person("忽必烈","元世祖","元廷希望文天祥出仕，最终未能使他改变选择。")],
      sources:[life,shrine,fangfan],
    }),
    frame({
      phase:"aftermath",heading:"有人写传，有人刻诗，也有人在祠里吟唱",
      when:"元代至今 · 身后记忆",area:"大都旧址 · 海丰五坡岭 · 江南",
      view:[116.85,39.15,1.35],caption:"以现代地点标示后世纪念",
      mapPlaces:[guide("shrine","文天祥祠","明洪武九年建祠。殿内有刘岳申撰、王逊刻的《文丞相传》碑，前院有仿文徵明书《正气歌》的刻石。",shrine),
        guide("wupomemory","方饭亭","海丰地方士人倡议建表忠祠，并于祠旁建方饭亭纪念殉难将士。",fangfan)],
      lead:"先看北京的祠和碑，再回到海丰五坡岭，看看这些记忆是由谁接下来的。",
      memory:"邓光荐、刘岳申分别写过传记。今有王逊所刻的《文丞相传》碑，海丰也以方饭亭纪念同难将士。",
      spoken:[
        line("当年病留金陵的邓光荐，后来写过文天祥的传记。元代刘岳申也为他立传，明代人王逊把这篇传刻在石上，今天在北京文天祥祠还能看到。","resolution"),
        line("北京的祠堂始建于明代。院里还有仿文徵明所书《正气歌》的刻石。府学小学师生曾来此纪念，学生们唱起《正气歌》。","memory"),
        line("再把地图拉回广东。明代海丰地方士人倡议在五坡岭建祠，旁边立了方饭亭，纪念殉难的将士。北京的碑刻留下了他的名字，海丰的亭子也让人想起那些和他走到一起的人。"),
        line(toZheng ? "碑和亭留住了他的名字。同一个改朝换代的年月里，苏州还有一位画兰的人，他叫郑思肖。下一站到苏州，看他的画，也看一部署着他名字的书。" :
          "同一个改朝换代的年月里，还有人在江南乡里教人纺线织布。下一站到松江乌泥泾，看黄道婆怎样把手艺留下来。"),
      ],
      actions:[
        light(["shrine"]),
        focus("shrine","biographies","book","邓光荐、刘岳申 · 文天祥传记","刘岳申的传记后来由明人王逊刻石",at("后来写过文天祥的传记",4500)),
        focus("shrine","commemorative-stone","stele","府学胡同 ·《正气歌》刻石","明代始建祠，今有仿文徵明书《正气歌》刻石",at("院里还有仿文徵明",16000)),
        focus("shrine","students-read","music","府学小学 · 学生在祠中唱起《正气歌》","2024年清明的纪念活动仍有师生参与",at("府学小学师生曾来此纪念",21700)),
        {type:"focus-clear",...at("再把地图拉回广东",27100)},
        steer("向南回到海丰。从五坡岭被俘，接到后世在这里留下的亭和碑。",[115.23,23.31,1.4],at("再把地图拉回广东",27100)),
        light(["wupomemory"],at("旁边立了方饭亭",33700)),
        focus("wupomemory","fangfan-memory","stele","海丰五坡岭 · 表忠祠与方饭亭","方饭亭纪念在抗元中殉难的将士",at("旁边立了方饭亭",33700)),
        ...(toZheng ? [
          steer("从祠亭转向江南 · 苏州留下了郑思肖的故事",[120.02,31.15,1.21],at("苏州还有一位画兰的人",48600)),
          light(["suzhou"],at("下一站到苏州",53100)),
          focus("suzhou","after-wen-zheng","pen","下一站 · 苏州郑思肖","一卷墨兰与一部署名的《心史》",at("下一站到苏州",53100)),
        ] : [
          steer("从战事留下的祠亭，转向江南留下的纺织手艺。",[120.76,30.75,1.38],at("下一站到松江乌泥泾",52300)),
          light(["wuni"],at("松江乌泥泾",53100)),
          focus("wuni","after-wen","loom","下一站 · 松江乌泥泾","看黄道婆怎样让手艺留在乡间",at("松江乌泥泾",53100)),
        ]),
      ],
      people:[deng,person("刘岳申","元代文人","为文天祥撰《文丞相传》，明人王逊将传记刻在石碑上。")],
      relatedStories:[toZheng ? {id:"emotion-v4-zheng-sixiao",label:"接读郑思肖"} :
        {id:"emotion-ed-huang-daopo",label:"接读黄道婆"}],
      sources:[journey,shrine,school,fangfan],
    }),
  ];
}
