import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";
import {pingling} from "./meng-guang-episode.mjs";

export const maYuanId = "emotion-exp-ma-yuan";
export const maYuanTitle = "马援 · 壶头受阻，家人申诉";

const biography = ["《后汉书》卷二十四·马援列传","https://zh.wikisource.org/wiki/後漢書/卷24"];
const wuling = ["《后汉书》卷八十六·南蛮西南夷列传","https://zh.wikisource.org/wiki/後漢書/卷86"];
const songJun = ["《后汉书》卷四十一·宋均传","https://www.shidianguji.com/zh/book/LS0003/chapter/1j7lpovtcpjqz_134"];
const geography = ["魏斌《古人堤简牍与东汉武陵》","https://www11.ihp.sinica.edu.tw/storage/w2_file/2809KwPfqzy.pdf#page=19"];
const yuanling = ["《沅陵县志》山川形胜·壶头与清浪滩","https://wh.rednet.cn/content/646046/58/15703524.html"];
const qinglang = ["沅陵县人民政府·清浪乡及清浪滩","https://www.yuanling.gov.cn/yuanling/c119101/bmxz_jgzn.shtml"];
const honor = ["《文献通考》卷二六九·新息侯马援","https://zh.wikisource.org/wiki/文獻通考_(四庫全書本)/卷269"];
const liangHong = ["《后汉书》卷八十三·梁鸿传","https://zh.wikisource.org/wiki/後漢書/卷83#梁鴻"];
const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});

export const hutou = place("壶头 · 沅陵传统地望",[110.80,28.74],yuanling,"参照沅陵东部沅水清浪滩一带。营址无确址，另有澧水天门山说。","left");
const places = {
  hutou,
  luoyang:place("洛阳 · 东汉都城",[112.63,34.72],biography,"光武帝议兵、朝廷问责和家属申诉所在。","above"),
  linyuan:place("临沅 · 今湖南常德一带",[111.69,29.02],wuling,"武陵郡的县邑。当地相单程等曾进攻临沅。","left"),
  wuxi:place("武陵五溪 · 今湘西北溪谷一带",[110.24,28.95],geography,"五溪是史籍对当地溪谷和人群的称呼，范围不画为国界。","left"),
  jiaozhi:place("交趾 · 今越南北部一带",[105.91,21.19],biography,"马援此前出征和带回薏苡的地方，落点只指区域。","left"),
  liEast:place("澧水下游 · 方向参照",[111.74,29.62],geography,"用现代水系方位帮助理解充道，不标军队出发点。"),
  chong:place("充县一带 · 澧水上游",[110.25,29.43],geography,"充道指向澧水上游，具体道路有待考定。","above"),
  yuanEast:place("沅水下游 · 方向参照",[111.73,28.96],geography,"箭头取沅水中下游方向，非某一队战船的确切起点。"),
  yuanDownstream:place("沅水 · 壶头下游方向",[111.26,28.90],yuanling,"用来演示传统地望下的逆水行船，航迹未详。"),
  tianmen:place("天门山 · 壶头另一说",[110.47,29.05],geography,"有学者将马援受阻地点考在澧水天门山一带，此处为异说区域。","above"),
  guanzhong:pingling,
};

const backdrop = {map:"eastern-han-founded",mapLayout:"ma-yuan-wuling"};
const heartland = [103.4,24.3,121.6,39.8];
const regional = [108.5,27.35,114.85,31.55];
const south = [98.5,17.8,122.65,41.0];
const camera = (id,bounds,start) => ({id:maYuanId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,path,direction,tone,{traveler,until,water=false,travelMs=3700}={}) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,water,travelMs,
  approximate:true,arrow:true,compact:true,
});
const sign = (cue,place,symbol,label,until) => ({type:"evidence",cue,place,symbol,label,until,pin:"below"});
const clear = cue => ({type:"focus-clear",cue});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const clearChain = cue => ({type:"person-chain-clear",cue});
const court = [
  {name:"侯印",event:"朝廷下令收回",symbol:"tablet"},
  {name:"指控",event:"有人说运回珠宝",symbol:"chest"},
];
const appeal = [
  {name:"家属",event:"六次上书申诉",symbol:"letter"},
  {name:"朱勃",event:"请公卿再议功过",symbol:"pen"},
  {name:"后世",event:"公元78年追谥",symbol:"book"},
];

export function maYuanEpisode(quote) {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("wuling",heartland,[111.6,31.8,1]),
      heading:"洛阳以南，武陵的仗为什么又打起来",
      when:"东汉光武帝时 · 47—49年",area:"东汉都城洛阳 → 武陵郡 · 沅水、澧水",
      caption:"东汉疆域取37年例 · 五溪标区域",sites:["luoyang","wuxi","linyuan"],
      opening:"接李善篇末的武陵。先在东汉疆域里认洛阳和武陵，再看临沅受到的进攻。",
      spoken:[
        say("上一段顺着地图往南，到了武陵。这是东汉的一个郡，今天湖南西北部一带，在都城洛阳的南面。底图用公元三十七年的东汉疆域认方向。史书称当地不同溪谷的人群为五溪。","context"),
        say("公元四十七年，当地首领相单程等据守山险，进攻附近郡县。汉将刘尚带队沿沅水往上走。水急，船上不去，军队断粮退回时，又遭沿路截击，刘尚那支军队覆没。"),
        say("次年，相单程等又攻打临沅，也就是今天常德一带。朝廷派去的将领没能击退他们。这时，有一名六十多岁的老将又请战了，他就是马援。","question"),
      ],
      actions:[
        point("都城洛阳的南面","luoyang","wuxi"),
        view("都城洛阳的南面","洛阳在北，武陵在今天湖南西北部。五溪是当地溪谷人群的史籍称呼。",[111.5,31.7,1.05]),
        focus("当地首领相单程等","wuxi","person","相单程 · 当地首领之一","史籍记他带人据险，进攻附近郡县","ink"),
        clear("汉将刘尚带队"),
        route("沿沅水往上走",["yuanEast","yuanDownstream"],"刘尚军 · 沿沅水上行","march",{traveler:"transport",water:true,until:"军队断粮退回时"}),
        view("沿沅水往上走","沅水从湘西北向东流入洞庭湖。箭头只指出刘尚军上溯方向。",[110.95,29.75,1.10]),
        focus("刘尚那支军队覆没","wuxi","soldier","刘尚所部 · 断粮撤退时被截","船只受阻、军队覆没。标区域，失利点未详","blocked"),
        clear("又攻打临沅"),
        view("又攻打临沅","视线落到武陵郡临沅，在今常德一带。",[112.08,29.45,1.12]),
        point("又攻打临沅","linyuan"),
        focus("又攻打临沅","linyuan","fort","临沅 · 接着受攻击的县城","今湖南常德一带。光武帝再次遣将","ink"),
      ],
      sources:[biography,wuling,geography],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("appointment",south,[111.4,29.7,1]),
      heading:"马援已有封爵，六十二岁为什么还请战",
      when:"48年 · 马援受命去武陵",area:"交趾旧事 → 洛阳请战 → 武陵",
      caption:"交趾标区域 · 南下虚线只示方向",sites:["jiaozhi","luoyang","wuxi"],
      opening:"回看交趾出征时获封的马援，再分清他此前说的话和后来光武帝批准的这次出征。",
      spoken:[
        say("马援先前在交趾作战，回朝时已经封为新息侯。交趾在今天越南北部。旧友孟冀来道贺，他在谈起还想出征北边时，说过一段后来流传很广的话。","context"),
        say(quote.text,"quote"),
        say("这话说的是他希望战死在边地，用马皮包着遗体回乡下葬。后来武陵的刘尚全军覆没，马援又请战。史书记他六十二岁了，光武帝先嫌他年老，他就上马给皇帝看。"),
        say("皇帝准他领兵。兵从十二个郡募集，也有获准从军的服刑者。史书记下总数四万余人，却没有逐一留下这些士卒的姓名。","resolution"),
      ],
      actions:[
        point("先前在交趾作战","jiaozhi"),
        view("交趾在今天越南北部","先在东汉南部认交趾。马援在这次旧战后受封新息侯。",[108.1,23.9,1.05]),
        focus("交趾在今天越南北部","jiaozhi","tablet","马援 · 交趾出征后封新息侯","这次旧战早于武陵出征","ink"),
        clear("旧友孟冀来道贺"),
        view("旧友孟冀来道贺","随马援此前还朝的叙述，把视线移回洛阳。",[112.2,33.5,1.07]),
        point("旧友孟冀来道贺","luoyang"),
        original(quote,"这话说的是"),
        focus("光武帝先嫌他年老","luoyang","rider","马援 · 六十二岁请战","上马表明仍能任事，光武帝随后批准","ink"),
        clear("皇帝准他领兵"),
        route("皇帝准他领兵",["luoyang","wuxi"],"受命往武陵 · 向南","envoy",{traveler:"column"}),
        view("皇帝准他领兵","视线沿洛阳向南到武陵。线只示方向，征募来自十二郡。",[111.7,31.4,1.03]),
        point("兵从十二个郡募集","wuxi"),
        sign("总数四万余人","wuxi","soldier","史书记四万余人 · 十二郡募士及服刑者"),
      ],
      sources:[biography,wuling],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("choice",regional,[111.53,28.78,1]),
      heading:"两条路，耿舒怕水险，马援怕粮耗",
      when:"49年春 · 下隽议路",area:"往澧水上游的充道 · 沿沅水的壶头道",
      caption:"虚线示方向 · 下隽、壶头有异说",sites:["chong","hutou","tianmen","linyuan"],
      opening:"先看到两条路各自的方向，再看朝廷批准哪一条。地图上的虚线表示大致走向。",
      spoken:[
        say("军队到下隽商量往哪里走。下隽的地望历来有不同说法，地图不替他们定一个分岔口。参战将领耿舒主张走充道，大致是往澧水上游。那边路平些，运粮却要绕远。","context"),
        say("马援主张走壶头道。按常见解释，就是沿沅水逆流向西。路近，但水流险。他认为绕道会多耗粮，先扼住壶头，便能动摇充县一带的对手。光武帝最后同意了马援的方案。"),
        say("壶头一般系于沅陵东面的沅水险滩，也有研究认为在澧水的天门山一带。下面说船队受阻，用沅陵的传统地望来认方向。","resolution"),
      ],
      actions:[
        point("参战将领耿舒主张","chong"),
        route("大致是往澧水上游",["liEast","chong"],"充道 · 路平粮远","planned"),
        callout("那边路平些","北面的充道指向澧水上游。耿舒建议走这条较平的路，运粮要绕远。"),
        point("马援主张走壶头道","hutou"),
        route("沿沅水逆流向西",["yuanEast","hutou"],"壶头道 · 路近水险","envoy",{water:true}),
        callout("路近，但水流险","南面的壶头道沿沅水向西上行。马援选路较近的一条，水流却险。"),
        sign("光武帝最后同意","hutou","tablet","朝廷选择壶头道","也有研究认为"),
        focus("也有研究认为在澧水的天门山一带","tianmen","pass","另一说 · 澧水天门山一带","下面用文献相沿的沅陵地望讲述","geography"),
        point("也有研究认为在澧水的天门山一带","tianmen"),
        callout("下面说船队受阻","营地和航迹仍未确指。虚线不等于真实行军道路。"),
      ],
      sources:[biography,wuling,geography,yuanling],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("blocked",[109.1,27.5,112.6,30.1],[111.05,28.95,1.02]),
      heading:"船到壶头上不去，士卒和主将都病倒",
      when:"建武二十五年三月（49年）· 壶头驻军",area:"沅水中游 · 沅陵东部传统地望",
      caption:"传统地望约位 · 船只和营地为示意",sites:["hutou"],
      opening:"镜头跟着船向西上行，到守住的隘口停下。再把注意力转到军中患病的士卒。",
      spoken:[
        say("公元四十九年，史书说那年农历三月，汉军进驻壶头。船队逆着急水往上走，当地守军占着高处，守住了险口。船到这里，上不去了。","context"),
        say("暑热越来越重，军中多人染病，死去的有不少是普通士卒。马援也病了，史书写他在岸边凿了石室避暑，听到对方在高处鼓噪，仍拖着脚出去看。身边的人看见他这样，落下泪来。"),
        say("耿舒则写信给哥哥耿弇，把舟船受阻、兵士染病和自己原来的建议一道说了。耿弇把信报给朝廷。光武帝派梁松来问责，马援在军中病逝。","resolution"),
      ],
      actions:[
        point("汉军进驻壶头","hutou"),
        route("船队逆着急水往上走",["yuanDownstream","hutou"],"汉军船队 · 逆流向西","march",{traveler:"transport",water:true,travelMs:3000,until:"暑热越来越重"}),
        view("船队逆着急水往上走","从下游向西看壶头一带。船动画示意逆水上行。",[110.99,28.87,1.08]),
        focus("守住了险口","hutou","shield","隘口有人把守，船到此受阻","史书记对方占据高处、水势急","blocked"),
        clear("暑热越来越重"),
        sign("军中多人染病","hutou","medical","许多士卒病倒 · 数目未详","史书写他在岸边"),
        focus("凿了石室避暑","hutou","cave","马援 · 岸边凿室避暑","身边的人见他拖病出去看，史书说他们落泪","memory"),
        focus("耿舒则写信","hutou","letter","耿舒的信 · 从军中送出","兄长耿弇收信后上奏朝廷","ink"),
        focus("马援在军中病逝","hutou","person","马援 · 在军中病逝","史传写病逝与梁松奉命问责相接","blocked"),
      ],
      sources:[biography,songJun,yuanling,qinglang],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("negotiation",regional,[110.65,29.0,1.10]),
      heading:"马援死后，活下来的两边人怎样散去",
      when:"49年 · 宋均、吕种出面结束战事",area:"武陵各县 · 壶头一带",
      caption:"标明有记载的人物与处置 · 去向按史书记述",sites:["hutou","wuxi"],
      opening:"留在武陵，按《宋均传》和武陵相关列传对读两边后来怎样。",
      spoken:[
        say("马援死后，留在武陵的还有随军的官员宋均。他担心病倒的人太多，再打下去，余下的士卒也回不了家。另一边，相单程等人也缺粮。","context"),
        say("据《后汉书》的宋均传，他没有先等朝廷新命，便让军官吕种拿诏书到对方营里劝降。史书说对方最终投降，随军的人被遣散回本郡，汉军也撤回。"),
        say("武陵的记述把停战和两边活下来的人写在一起。还有一封指控马援的文书送到了洛阳，在都城等着消息的马家要面对的，是另一件事。","resolution"),
      ],
      actions:[
        point("还有随军的官员宋均","hutou"),
        focus("还有随军的官员宋均","hutou","official","宋均 · 随军监督的官员","担心染病的士卒再打下去就回不了家","ink"),
        focus("相单程等人也缺粮","wuxi","grain","相单程一方 · 同样缺粮","换看武陵当地一方的处境","ink"),
        clear("便让军官吕种"),
        sign("让军官吕种拿诏书","wuxi","letter","吕种持文书劝降 · 对方营址未详","对方最终投降"),
        focus("随军的人被遣散回本郡","wuxi","resident","停战 · 当地部众回本郡","汉军也撤回，个人去向未详","memory"),
      ],
      sources:[wuling,songJun,geography],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("charges",south,[111.6,31.4,1]),
      heading:"指控到了洛阳，家人却不敢归葬",
      when:"49年以后 · 问责与家属申诉",area:"武陵 → 都城洛阳 · 城西暂葬",
      caption:"文书箭头只示方向 · 临时葬地未详",sites:["hutou","luoyang","jiaozhi"],
      opening:"从武陵到洛阳，分清梁松的指控、交趾运回的薏苡，以及马家人后来做了什么。",
      spoken:[
        say("梁松领命到前线问责。《后汉书》把他后来的指控同他和马援原有的过节写在一起。文书到了洛阳，皇帝下令收回马援的新息侯印。","context"),
        say("还有人说，马援早先从交趾运回了一车珠宝。按照本传的说法，那车装的是薏苡，也就是薏米，理由是想带种子回来。史传留下了这两种说法。"),
        say("马援的妻儿害怕，不敢把灵柩送回祖坟，只在城西买地暂葬，旧友也少有人敢来。侄子马严和妻儿自缚请罪，看到梁松的文书后，前后六次上书申诉，才得到安葬许可。","resolution"),
      ],
      actions:[
        point("梁松领命到前线","hutou"),
        route("文书到了洛阳",["hutou","luoyang"],"问责文书 · 向北入洛阳","dispatch",{traveler:"letter",until:"还有人说"}),
        view("文书到了洛阳","图上的文书朝北到洛阳，只表示朝廷与军中之间的方向。",[112,32.7,1.04]),
        point("文书到了洛阳","luoyang"),
        chain("收回马援的新息侯印","luoyang",court,0),
        chain("运回了一车珠宝","luoyang",court,1),
        point("从交趾运回了一车珠宝","jiaozhi"),
        clearChain("按照本传的说法"),
        focus("那车装的是薏苡","jiaozhi","grain","交趾 · 本传记运回的是薏苡","薏苡和珠宝是史传所载的两种说法","ink"),
        clear("马援的妻儿害怕"),
        view("马援的妻儿害怕","视线回到洛阳。城西暂葬只在人物卡里标记。",[112.35,34.5,1.12]),
        focus("只在城西买地暂葬","luoyang","stele","马援家人 · 城西买地暂葬","家人不敢归葬，地点没有精确坐标","memory"),
        focus("侄子马严和妻儿自缚请罪","luoyang","letter","马严与马援妻儿 · 向朝廷申诉","妻儿先后六次上书，后获准安葬","memory"),
      ],
      sources:[biography,honor],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("remembrance",heartland,[111.9,34.0,1.04]),
      heading:"朱勃替他开口，追谥在二十九年后",
      when:"49年 → 78年 · 申诉和追谥",area:"洛阳 → 扶风平陵 · 下一篇所在",
      caption:"追谥与获准安葬分开记 · 关中标下篇所在",sites:["luoyang","guanzhong"],
      opening:"把家人的六次申诉、朱勃的上书和朝廷追谥分别落在时间线上，最后把镜头转到关中。",
      spoken:[
        say("还有一位旧友肯开口。他叫朱勃，曾任云阳县令。他到朝廷上书，请公卿把马援的功与过重新议一议。史书把这封奏书保存了下来，也记下那些无人逐一留名的染病士卒。","memory"),
        say("直到公元七十八年，汉章帝追谥马援为忠成侯。这是在病逝二十九年之后。《后汉书》写了家属获准安葬，也另记了多年后的追谥。"),
        say("下一篇，也有人为能不能归葬作选择。我们从洛阳向西看扶风平陵，在今天陕西咸阳一带。孟光与梁鸿的故事，从这对夫妇怎样一起生活说起。","question"),
      ],
      actions:[
        point("还有一位旧友肯开口","luoyang"),
        chain("还有一位旧友肯开口","luoyang",appeal,0),
        chain("他叫朱勃","luoyang",appeal,1),
        chain("直到公元七十八年","luoyang",appeal,2),
        callout("病逝二十九年之后","49年病逝，78年追谥。家人获准安葬在此前。"),
        clearChain("下一篇"),
        view("从洛阳向西看扶风平陵","向西回到关中扶风平陵。视线转到下一篇，地图不画人物行路。",[110.0,34.23,1.08]),
        point("扶风平陵","guanzhong"),
        focus("孟光与梁鸿的故事","guanzhong","house","下一篇 · 孟光和梁鸿","从关中出发，看两人怎样迁居、谋生","memory"),
      ],
      relatedStories:[link("emotion-early-meng-guang-home","孟光与梁鸿 · 到吴地谋生")],
      sources:[biography,honor,liangHong],
    },
  ],{eraLabel:"东汉",shortLabels:true});
}
