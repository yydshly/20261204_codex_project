import {callout,episode,focus,link,original,place as namedPlace,point,say} from "./pre-qin-episode-tools.mjs";
import {wuzhangAnchor} from "./wuzhangyuan-episode.mjs";

export const caoMaoId = "emotion-sent-cao-mao";
export const caoMaoTitle = "曹髦 · 走出宫门时，谁还听他的";

const annals = ["《三国志》卷四·高贵乡公纪及裴松之注","https://zh.wikisource.org/wiki/三國志/卷04#高貴鄉公"];
const mirror = ["《资治通鉴》卷七十七·260年曹髦遇害","https://zh.wikisource.org/wiki/資治通鑑/卷077"];
const jin = ["《晋书》卷二·司马师、司马昭纪","https://zh.wikisource.org/wiki/晉書/卷002"];
const siMaYi = ["《晋书》卷一·司马懿纪","https://zh.wikisource.org/wiki/晉書/卷001"];
const jiaChong = ["《晋书》卷四十·贾充传","https://zh.wikisource.org/wiki/晉書/卷040"];
const xiong = ["《晋书》卷四十三·向雄传","https://zh.wikisource.org/wiki/晉書/卷043"];
const literary = ["《世说新语·尤悔》·王导讲晋室创业","https://zh.wikisource.org/wiki/世說新語/尤悔"];
const ji = ["《晋书》卷四十九·嵇康、向秀传","https://zh.wikisource.org/wiki/晉書/卷049"];
const remains = ["《人民日报》·汉魏洛阳故城遗址博物馆开馆","https://paper.people.com.cn/rmrb/pc/content/202507/17/content_30088335.html"];
const museum = ["汉魏洛阳故城遗址博物馆","https://hanweimuseum.cn/"];
const ruins = ["洛阳市洛龙区·不可移动文物遗存名录","https://www.luolong.gov.cn/ueditor/upload/file/20231228/1703733236262006382.pdf#page=1"];
const place = (name,...details) => ({...namedPlace(name,...details),mapName:name.split(" · ",1)[0]});

const places = {
  luoyang:place("洛阳 · 汉魏故城一带",[112.645,34.722],ruins,"古城在今洛阳城区以东。全图与近景均标此区域，宫门和府第不作确址。","left"),
  wuzhang:place("五丈原 · 上一篇",wuzhangAnchor,jin,"司马懿曾在渭南与诸葛亮对峙。本篇的接点在关中以东的魏都洛阳。","left"),
  chengdu:place("成都 · 蜀汉都城",[104.07,30.66],mirror,"260年蜀汉由刘禅在成都统治。只用来辨认当年的三国格局。","right"),
  jianye:place("建业 · 孙吴都城",[118.78,32.06],mirror,"今南京一带。孙吴与曹魏、蜀汉并立。","right"),
  ye:place("邺 · 曹奂受迎之地",[114.65,36.28],mirror,"今河北临漳一带。司马炎奉命从这里迎曹奂入洛阳，路上各站未详。","right"),
  burial:place("瀍、涧一带 · 旧载约位",[112.523,34.778],annals,"《汉晋春秋》记城西北瀍、涧一带。图点仅表示相对方向，墓址不详。","left"),
  museum:place("汉魏洛阳故城遗址博物馆",[112.609,34.724],museum,"今天位于洛阳白马寺镇翟泉村南。在此可看古城考古，不能据此定位曹髦遇害的宫门。","below"),
};
const factions = [{id:"cao",name:"魏 · 洛阳"},{id:"shu",name:"蜀汉 · 成都"},{id:"wu",name:"孙吴 · 建业"}];
const frame = {map:"three-kingdoms",mapLayout:"cao-mao-palace",factions,eraLabel:"三国 · 260年"};
const world=[99.5,22.85,126.4,41.6];
const city=[109.5,31.85,116.7,38.3];
const home=[111.25,33.97,114.34,35.94];
const palaceView=[112.12,34.55,1.23];
const go=(name,bounds,start)=>({id:caoMaoId+"-"+name,bounds,start});
const control=(cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const sides=(cue,...parties)=>({type:"faction-focus",cue,parties});
const clear=cue=>({type:"focus-clear",cue});
const chain=(cue,rows,active)=>({type:"person-chain",cue,place:"luoyang",rows,active});
const clearChain=cue=>({type:"person-chain-clear",cue});
const diagrams = {
  meeting: {
    title:"洛阳宫内 · 曹髦召见三位近臣",
    rows:[
      ["王沈","侍中","official"],
      ["王经","尚书","tablet"],
      ["王业","散骑常侍","person"],
    ],
  },
  decision: {
    title:"洛阳 · 消息的走向",
    rows:[
      ["王经 → 曹髦","劝止","person"],
      ["曹髦 → 太后","入宫禀告","tablet"],
      ["王沈、王业 → 司马昭","报信","letter"],
      ["王经","没有跟去","person"],
    ],
  },
  encounter: {
    title:"洛阳宫门 · 出宫先后",
    rows:[
      ["曹髦带宫中侍从","出宫","official"],
      ["东止车门 · 司马伷","其部散走","pass"],
      ["南阙 · 贾充、成济","拦截","fort"],
      ["曹髦","遇害","tablet"],
    ],
  },
};
const panel=(cue,layout,step)=>({type:"palace-sequence",cue,place:"luoyang",layout,step,diagram:diagrams[layout]});
const route=(cue,path,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs:4500,until,approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const appointment=[
  {name:"司马懿",event:"249年夺取朝政大权",symbol:"official"},
  {name:"司马师",event:"254年废曹芳",symbol:"tablet"},
  {name:"司马昭",event:"255年接掌军权",symbol:"shield"},
];
const decisions=[
  {name:"太后",event:"初定以民礼安葬",symbol:"tablet"},
  {name:"司马孚",event:"与群臣请改王礼",symbol:"letter"},
  {name:"裴松之",event:"对葬礼细节有疑问",symbol:"book"},
];
const texts=[
  {name:"奏表",event:"司马昭称曾下令勿伤",symbol:"tablet"},
  {name:"旧史",event:"裴注写贾充在场",symbol:"book"},
  {name:"陈泰",event:"请问贾充的责任",symbol:"person"},
];

export function caoMaoEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:go("opening",world,[111.0,29.98,1.00]),
      heading:"从五丈原回到洛阳，先看三次权力交接",
      when:"234年之后 · 249年至260年",area:"五丈原往东 · 曹魏的都城洛阳",
      caption:"250年疆域例辅助辨三国 · 本篇讲260年",sites:["wuzhang","luoyang","chengdu","jianye"],
      opening:"魏都洛阳在北，蜀汉都城成都在西南，孙吴都城建业在东南。",
      spoken:[
        say("上一回，诸葛亮和司马懿在渭水南边对峙。我们从五丈原往东回到洛阳。北方仍是魏，西南的成都归蜀汉，孙吴的都城在东南的建业。地图用的是二百五十年疆域例，这个故事发生在二百六十年。","context"),
        say("再看这二十多年里，洛阳的实权怎样换手。二百四十九年，司马懿趁皇帝曹芳出城，到高平陵祭拜，控制洛阳，夺了曹爽的权。司马懿死后，长子司马师继掌朝政。"),
        say("二百五十四年，司马师废掉曹芳，迎曹丕的孙子曹髦来做皇帝。第二年司马师去世，弟弟司马昭接任大将军。到我们要讲的那一天，曹髦还坐在帝位，管军队的人已经是司马昭。","question"),
      ],
      actions:[
        {...point("在渭水南边对峙","wuzhang"),symbol:"label"},
        route("往东回到洛阳",["wuzhang","luoyang"],"视线往东 · 回到魏都","cao-support",null,"西南的成都"),
        control("往东回到洛阳","luoyang","cao","洛阳 · 曹魏都城"),
        sides("北方仍是魏","cao"),
        control("西南的成都归蜀汉","chengdu","shu","成都 · 蜀汉"),
        sides("西南的成都归蜀汉","shu"),
        control("东南的建业","jianye","wu","建业 · 孙吴"),
        sides("东南的建业","wu"),
        sides("洛阳的实权怎样换手","cao"),
        chain("司马懿趁皇帝曹芳出城",appointment,0),
        chain("司马师废掉曹芳",appointment,1),
        chain("弟弟司马昭接任大将军",appointment,2),
        callout("曹髦还坐在帝位","皇帝曹髦与掌军的司马昭，都在魏都洛阳。"),
      ],
      sources:[siMaYi,jin,annals,mirror],
    },
    {
      ...frame,phase:"action",regionalCamera:go("emperor",home,palaceView),
      heading:"从步行入宫的少年，到召集三位近臣的皇帝",
      when:"254年即位 · 260年农历五月召近臣",area:"洛阳 · 汉魏故城",
      caption:"从洛阳定位 · 宫内人物关系示意",sites:["luoyang"],
      opening:"曹髦是曹丕的孙子。皇帝与掌军的大将军是两个人。",
      spoken:[
        say("史书记曹髦即位时十四岁。刚到洛阳，他进宫下车步行。有人请他坐车，他说自己是太后召来的臣下。登基后他去过太学，和学者讨论经书。到二百六十年，难题不是他会不会读史，是还有谁听他的号令。","context"),
        say("农历五月，曹髦把三位近臣叫来。侍中王沈、尚书王经，还有散骑常侍王业，都是能到他面前说话的官员。裴松之引《汉晋春秋》，记曹髦开头就说了这句。"),
        say(quote.text,"quote"),
        say("今天常说路人皆知。旧书的原话是路人所知也。他接着说，自己不能坐着等人废掉他，要亲自出宫去讨司马昭。","resolution"),
      ],
      actions:[
        control("刚到洛阳","luoyang","cao","洛阳 · 曹魏宫城"),
        sides("史书记曹髦即位时","cao"),
        focus("有人请他坐车","luoyang","official","曹髦入洛阳 · 下车步行","当时还未正式即位，按臣下的礼数入宫","ink"),
        clear("把三位近臣叫来"),
        panel("把三位近臣叫来","meeting",0),
        original(quote,"今天常说路人皆知"),
        callout("自己不能坐着等人废掉他","曹髦说，他打算亲自出面讨司马昭。"),
      ],
      sources:[annals,mirror,ruins],
    },
    {
      ...frame,phase:"action",regionalCamera:go("decision",home,palaceView),
      heading:"王经劝他别出门，另外两人赶去报信",
      when:"260年 · 出宫前",area:"洛阳城内 · 决策和消息走向",
      caption:"宫门内外示意 · 通报路线待考",sites:["luoyang"],
      opening:"同听一件事。王经劝止，王沈和王业去报司马昭。",
      spoken:[
        say("王经先提了一件旧事：春秋的鲁昭公想打压掌权大族，最后自己出走。他劝曹髦，司马氏掌权很久，愿意替他们办事的人多，而皇帝身边的宿卫和兵甲都少。轻易出去，连性命也难保。","context"),
        say("曹髦不肯等。他把怀里的文书扔在地上，说决意行动，随后进内宫禀告太后。这时候王沈和王业赶去把消息告诉司马昭。他们想叫王经一起去，王经没有跟去。"),
        say("司马昭先知道了消息，便叫人准备拦阻。这几个人在哪间房说话，报信经过哪一条路，没有可靠记载。图上三支标识说的是谁听见、谁劝阻、最后谁接到消息。","resolution"),
      ],
      actions:[
        control("王经先提了一件旧事","luoyang","cao","洛阳 · 出宫前"),
        sides("王经先提了一件旧事","cao"),
        panel("王经先提了一件旧事","decision",0),
        panel("随后进内宫禀告太后","decision",1),
        panel("王沈和王业赶去把消息告诉司马昭","decision",2),
        panel("王经没有跟去","decision",3),
        callout("报信经过哪一条路","小图只表示人和消息的走向。宫中房间、司马昭所在处和报信路线未详。"),
      ],
      sources:[annals,mirror,jin],
    },
    {
      ...frame,phase:"action",regionalCamera:go("palace",home,palaceView),
      heading:"两处相遇之后，曹髦没有再回到宫里",
      when:"260年 · 甘露五年五月",area:"洛阳宫城内外 · 两处相遇",
      caption:"依《汉晋春秋》示意经过 · 两处确址未定",sites:["luoyang"],
      opening:"只按一部文献标先后。不同记载提到的门名分开讲。",
      spoken:[
        say("跟曹髦一起出去的，有宫中的侍从和守卫。裴注引《汉晋春秋》说有几百人，也把两次相遇分开写了。第一处叫东止车门，曹髦遇见的是司马昭的弟弟司马伷。曹髦身边的人喝斥，对面的人散走了。","context"),
        say("第二处写在南阙下。司马昭一方领兵的是中护军贾充。成济问贾充该怎么办，随后上前杀了曹髦。跟在曹髦身旁的那些人，大部分没有留下姓名，事后去了哪里也没有逐一记。"),
        say("另一部旧书《魏氏春秋》提到出云龙门。各书记法并不完全一样。这里依《汉晋春秋》画两次相遇，门名用来认先后，不能据这张小图还原曹髦走过的每一段路。","resolution"),
      ],
      actions:[
        control("跟曹髦一起出去的","luoyang","cao","洛阳 · 宫城一带"),
        sides("跟曹髦一起出去的","cao"),
        panel("跟曹髦一起出去的","encounter",0),
        panel("第一处叫东止车门","encounter",1),
        panel("第二处写在南阙下","encounter",2),
        panel("随后上前杀了曹髦","encounter",3),
        callout("另一部旧书《魏氏春秋》","《汉晋春秋》记东止车门与南阙，《魏氏春秋》另记出云龙门。"),
      ],
      sources:[annals,mirror,jin],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("account",home,[112.67,34.55,1.24]),
      heading:"有人伏地痛哭，有人当面追问谁该负责",
      when:"260年 · 曹髦死后",area:"洛阳 · 伏哭、议责与奏表",
      caption:"司马昭的奏表与裴注所录史书分开读",sites:["luoyang"],
      opening:"司马孚赴哭。成济被杀，贾充的责任仍有人追问。",
      spoken:[
        say("曹髦死后，赶到身边痛哭的是太傅司马孚。他是司马懿的弟弟、司马昭的叔父。裴注写他把曹髦的头枕在自己腿上，自责没有护住皇帝。","context"),
        say("曹髦遇害的经过，写在两套不同的文字里。司马昭在奏表里说，自己下过令不准伤人，成济擅自闯入。裴注引的旧史则把贾充和成济的问答写了进去。史书没有留下可以确认的司马昭当面下令杀人的记录。"),
        say("《资治通鉴》把另一人的反应也留下了。官员陈泰当面告诉司马昭，要追究贾充。最后朝廷处死的是成济兄弟，家人受了牵连；贾充继续在司马氏手下任职。","resolution"),
      ],
      actions:[
        control("曹髦死后","luoyang","cao","洛阳 · 宫城"),
        sides("曹髦死后","cao"),
        focus("太傅司马孚","luoyang","person","司马孚赴哭 · 司马昭的叔父","《汉晋春秋》记他赶到曹髦身边自责","memory"),
        clear("写在两套不同的文字里"),
        chain("司马昭在奏表里说",texts,0),
        chain("裴注引的旧史",texts,1),
        chain("官员陈泰当面告诉司马昭",texts,2),
        clearChain("最后朝廷处死的是成济兄弟"),
        callout("贾充继续在司马氏手下任职","朝廷把刑责落到成济一方，贾充没有因这件事被杀。"),
      ],
      sources:[annals,mirror,jin,jiaChong],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("families",city,[112.61,34.34,1.32]),
      heading:"王经没有去告密，他的母亲和故吏也被记住",
      when:"260年 · 洛阳城中与城西北",area:"洛阳 · 王经家属、葬礼与围观者",
      caption:"瀍、涧一带只指方位 · 曹髦墓址不定",sites:["luoyang","burial"],
      opening:"城中有人哭王经。城外还有一场史书记法不同的葬礼。",
      spoken:[
        say("王沈因报信得了封赏。没有跟去报信的王经，后来和家属一起被捕。《资治通鉴》说，王经向母亲道歉，母亲没有怪他。王经被处死时，做过他属吏的向雄在市中痛哭。","context"),
        say("曹髦的葬礼也有先后。太后起初说按百姓的礼下葬。司马孚和几位大臣请求改用王礼，太后答应了。王礼与皇帝的葬礼有分等。"),
        say("裴注所引《汉晋春秋》说，葬在洛阳城西北的瀍、涧一带。有人围观，也有人掩面哭。裴松之怀疑旧书把仪仗写得太简薄。哭的人是谁，墓的具体位置在哪，现有材料无法确定。","resolution"),
      ],
      actions:[
        control("王沈因报信得了封赏","luoyang","cao","洛阳 · 王经被捕"),
        sides("王沈因报信得了封赏","cao"),
        focus("王经向母亲道歉","luoyang","house","王经与母亲 · 家属也被捕","《资治通鉴》记母亲没有责怪王经","memory"),
        focus("向雄在市中痛哭","luoyang","person","向雄 · 王经从前的属吏","市中有人为王经哭，具体地点未详","memory"),
        clear("太后起初说按百姓的礼下葬"),
        chain("太后起初说按百姓的礼下葬",decisions,0),
        chain("司马孚和几位大臣请求改用王礼",decisions,1),
        point("洛阳城西北的瀍、涧一带","burial"),
        chain("裴松之怀疑旧书",decisions,2),
        callout("墓的具体位置在哪","瀍、涧只标洛阳故城的西北方向，依据裴注，不标墓穴。"),
      ],
      sources:[annals,mirror,xiong],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("succession",city,[112.94,35.02,1.20]),
      heading:"曹奂从邺到洛阳，朝政还是司马氏掌握",
      when:"260年 · 曹奂即位；265年后魏晋更替",area:"邺 → 洛阳",
      caption:"曹奂入洛 · 行程只示两地所处方向",sites:["ye","luoyang"],
      opening:"皇帝换成曹奂。引他来到洛阳的人是司马炎。",
      spoken:[
        say("又过不久，司马昭的儿子司马炎奉命到邺去迎曹璜，他后来改名曹奂。地图上，邺在洛阳的东北。曹奂来到洛阳，在太极前殿即位。朝廷换了皇帝，军政大权仍由司马氏掌握。","context"),
        say("五年后，司马炎承接父亲的权位，曹奂交出皇位，西晋建立。又过了许多年，《世说新语》记载王导给晋明帝讲晋室怎样得国，明帝听后掩面，反问这样的国运怎么能长久。","memory"),
      ],
      actions:[
        sides("司马昭的儿子司马炎奉命","cao"),
        point("到邺去迎曹璜","ye"),
        route("曹奂来到洛阳",["ye","luoyang"],"曹奂 · 从邺入洛阳","cao-support","party"),
        control("在太极前殿即位","luoyang","cao","洛阳 · 曹奂即位"),
        callout("西晋建立","魏晋更替发生在曹髦死后五年。下一幕先回到三国末年。"),
        focus("王导给晋明帝讲晋室怎样得国","luoyang","book","后世如何讲这件事","《世说新语》所记晋代问答，图上仍留洛阳作本篇参照","memory"),
      ],
      sources:[annals,mirror,jin,literary],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("handoff",home,[112.63,34.55,1.13]),
      map:"today",next_map:"three-kingdoms",cutCue:"现在把时间拨回二百六十年代初",
      afterCaption:"三国末年 · 下一篇嵇康，卒年有异说",
      when:"今日寻迹 → 三国末年",area:"洛阳城址 · 接嵇康与吕安",
      caption:"今日寻迹 · 汉魏洛阳故城遗址博物馆",sites:["museum","luoyang"],
      opening:"今天先看遗址博物馆，再沿原来的时间线回到曹魏末年。",
      spoken:[
        say("今天到洛阳，可以去汉魏洛阳故城遗址博物馆，认一认魏都的方位和城址。我们知道曹髦遇害发生在洛阳宫城一带，现存遗址不足以确认他最后走过的那一条路。","memory"),
        say("现在把时间拨回二百六十年代初。地点还是洛阳。这次要讲的人没坐过皇位。他叫嵇康，曾为朋友吕安出面，后来也被牵进案子。下一篇，先认当时是谁掌权，再讲他们怎么走到这一步。","question"),
      ],
      actions:[
        sides("今天到洛阳"),
        point("汉魏洛阳故城遗址博物馆","museum"),
        sides("现在把时间拨回二百六十年代初","cao"),
        control("地点还是洛阳","luoyang","cao","洛阳 · 曹魏末年"),
        focus("他叫嵇康","luoyang","book","下一篇 · 嵇康与吕安","故事落在曹魏末年，具体年份有异说","ink"),
      ],
      relatedStories:[link("emotion-v4-ji-kang","嵇康 · 琴声最后响起")],
      sources:[museum,remains,ruins,annals,ji],
    },
  ],{shortLabels:true});
}
