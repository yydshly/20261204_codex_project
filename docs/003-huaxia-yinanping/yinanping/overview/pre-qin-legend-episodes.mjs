import {callout,episode,focus,link,original,place,point,say} from "./pre-qin-episode-tools.mjs";

const dadong = ["《诗经·小雅·大东》","https://zh.wikisource.org/wiki/詩經/大東"];
const qixi = ["中国非物质文化遗产网 · 牛郎织女传说的起源与流布","https://www.ihchina.cn/Article/Index/detail?id=21427"];
const kunming = ["《三辅黄图》四部丛刊本卷四 · 昆明池","https://zh.wikisource.org/wiki/三輔黃圖_(四部叢刊本)/卷四"];
const north = ["《山海经·北山经》","https://zh.wikisource.org/wiki/山海經/北山經"];
const overseas = ["《山海经·海外北经》","https://zh.wikisource.org/wiki/山海經/海外北經"];
const wilderness = ["《山海经·大荒北经》","https://zh.wikisource.org/wiki/山海經/大荒北經"];
const tao = ["陶渊明《读山海经》","https://zh.wikisource.org/wiki/讀山海經"];
const fajiushan = ["长治市水利局 · 灵湫庙与精卫湖","https://www.changzhi.gov.cn/xxgkml/zfxxgkml/szfgzbm/sslj/czsrmzf/lzxx/202511/t20251104_3105250.shtml"];
const yuanling = ["湖南省林业局 · 五强溪的夸父山传说","https://lyj.hunan.gov.cn/ztzl/lshn_77586/201512/t20151227_2591418.html"];

function legend(q,places,frames){
  return episode(places,frames.map(frame=>({physical_map:true,tradition:true,lensSpan:5.2,...frame,quote:q})));
}

export function cowherdEpisode(q){
  return legend(q,{
    zhou:place("周地 · 丰镐",[108.73,34.23],dadong,"以西周丰镐约示《诗经》的时代背景，《大东》的具体写作地点未详。"),
    kunming:place("西安斗门 · 昆明池",[108.74,34.201],kunming,"汉代昆明池及牛女石像的地域参照，记录天上星名进入地上的造像。"),
  },[
    {
      phase:"opening",heading:"《大东》写的是星，也是人间的劳苦",when:"西周背景 · 《诗经》",
      area:"周地 · 文献时代参照",map:"zhou-west",sites:["zhou"],
      caption:"丰镐定位周地 · 《大东》写作确址未详",
      opening:"先认西周的周地，再从地上的织作和劳役抬头看星。",
      spoken:[
        say("先看西周的周地。从今天的西安附近，可以找到王室的丰镐一带。把它放在图上，是为了认识《诗经》的时代。","context"),
        say("《大东》先写地上的劳苦。有人整日服劳役，有人衣服华美。诗人抬头看银河，写到织女和牵牛。"),
        say(q.text,"quote"),
        say("织女有织的名，却织不成布，牵牛有牛的名，却拉不了车。诗中还没有每年在鹊桥相会的婚恋故事。","resolution"),
      ],
      actions:[point(null,"zhou"),focus("王室的丰镐","zhou","fort","周地 · 丰镐","以西周王室所在地区定位","geography"),
        focus("有人整日服劳役","zhou","book","《大东》 · 先写地上的人","再写银河、织女与牵牛","tradition"),
        original(q,"织女有织的名")],sources:[dadong,qixi],
    },
    {
      phase:"action",heading:"银河两边有了不能相见的人",when:"汉代以后 · 诗与节俗",
      area:"周地为文献参照 · 画面示故事层次",map:"zhou-west",sites:["zhou"],
      caption:"银河与鹊桥属于文学与传说",
      opening:"看三层叙述怎样接起来。地面图点仍用来定位文献背景。",
      spoken:[
        say("到汉代以来的诗里，银河两边的星有了人的心情。《迢迢牵牛星》写河水清浅，两边却没能说上一句话。"),
        say("后来的民间讲述把两人讲成分隔的夫妻，又在七夕留给他们一个相见的夜晚。鹊桥就是后来的人添进故事里的。"),
        say("七夕还有乞巧、祭拜等节俗。人们在同一晚许下不同心愿，诸地的讲法和做法也各有来路。","resolution"),
      ],
      actions:[point(null,"zhou"),focus("银河两边的星","zhou","star","《迢迢牵牛星》","用两星相望写相见难","tradition"),
        focus("鹊桥就是","zhou","book","民间讲法 · 七夕相会","鹊桥是后来的故事情节","tradition"),
        callout("七夕还有乞巧","从诗里的相望，到民间相会和乞巧。")],sources:[dadong,qixi],
    },
    {
      phase:"aftermath",heading:"天上两颗星，落到昆明池两岸",when:"汉代造像 · 后世七夕",
      area:"西安斗门 · 昆明池",map:"today",sites:["kunming"],
      caption:"今地标汉代石像一带 · 先秦诗歌另见前幕",
      opening:"把两个时代分开。昆明池这一处是汉代及以后的遗存。",
      relatedStories:[link("emotion-v4-yu-ding-soldiers","禹鼎里的出征者")],
      spoken:[
        say("回到地面，在今天西安斗门一带找昆明池。传世资料说，汉代池的两边曾分别立有牵牛和织女的石像。","memory"),
        say("星星有了人的样子，后来还有人在附近祭拜、逛庙会。今天的地名与石像，能让人找到传说流传过的地方。","memory"),
        say("再回到西周的时间线上，同一时期能看的另一件东西，是记下出征者的青铜禹鼎。","resolution"),
      ],
      actions:[point("找昆明池","kunming"),focus("牵牛和织女的石像","kunming","stele","昆明池 · 牛女石像","汉代及以后的地面遗存","memory"),
        callout("再回到西周","接回西周 · 禹鼎记下出征的人")],sources:[kunming,qixi],
    },
  ]);
}

export function jingweiEpisode(q){
  return legend(q,{
    fajiushan:place("山西长子 · 发鸠山",[112.718,36.067],fajiushan,"古书所说发鸠山的地方指认。现代长子把一带山水与精卫故事相联。"),
    lake:place("山西长子 · 精卫湖一带",[112.718,36.067],fajiushan,"地方文化参访与湿地，坐标用同一片区域参照。"),
  },[
    {
      phase:"opening",heading:"《北山经》从一座山写起",when:"战国至汉间形成的古籍 · 神话",
      area:"发鸠山 · 古书地名与今地参照",map:"today",sites:["fajiushan"],
      caption:"现代底图标地方指认 · 神话没有确年",
      opening:"地图只标书中提到、后来在长子一带被指认的发鸠山。",
      spoken:[
        say("战国的地图讲过秦国变法。先在这里停一下，读两则大致在先秦至汉间传下来的神话。故事本身没有可以考定的年代。","context"),
        say("《山海经·北山经》沿着山川写下所见传闻。写到发鸠山，书里提到一种鸟，叫精卫。"),
        say("它原是炎帝的小女儿女娃。按书里的讲法，她到东海游玩，溺水未归，后来化成了精卫。","resolution"),
      ],
      actions:[point(null,"fajiushan"),focus("写到发鸠山","fajiushan","book","《北山经》 · 发鸠山","在山川条目中讲到精卫","tradition"),
        focus("溺水未归","fajiushan","water","女娃未归","东海是古书中的场景","tradition")],sources:[north,fajiushan],
    },
    {
      phase:"action",heading:"从西山衔起一小枝，向着海去",when:"《山海经·北山经》 · 古书所述",
      area:"发鸠山 · 西山与东海为书中场景",map:"today",sites:["fajiushan"],
      caption:"书中场景用签条讲述",
      opening:"看精卫反复做了什么。西山和东海只作文字中的相对方位。",
      spoken:[
        say("故事没有停在她没能回家的地方。变成鸟以后，精卫一次又一次衔起树枝和小石头。原书这样写。"),
        say(q.text,"quote"),
        say("书里没交代海有没有填上。到东晋，陶渊明写《读山海经》，注意到那一小枝木头，也注意到精卫还在坚持。","memory"),
      ],
      actions:[point(null,"fajiushan"),focus("衔起树枝","fajiushan","book","西山的木石 · 东海","古书没有交代填成之日","tradition"),
        original(q,"书里没交代"),focus("陶渊明写","fajiushan","book","陶渊明读精卫","从衔木写到不衰的志意","memory")],sources:[north,tao],
    },
    {
      phase:"aftermath",heading:"故事留在长子的山水名字里",when:"今日 · 山西长子",
      area:"发鸠山与精卫湖一带",map:"today",sites:["lake"],
      caption:"今日位置 · 地方讲述与寻访",
      opening:"长子一带用山、湖和地方参访把古书接进今天。",
      relatedStories:[link("emotion-v4-kuafu","夸父逐日")],
      spoken:[
        say("今天到山西长子，能沿着发鸠山、精卫湖一带寻访。当地把旧传说和灵湫庙、湿地介绍放在一起，后来人就有了重读故事的地方。","memory"),
        say("书里没有写精卫填平了海。接下来读同一部书的夸父逐日，看看一件没有做完的事，为什么也留下了一个地名。","resolution"),
      ],
      actions:[point(null,"lake"),focus("精卫湖一带","lake","water","长子 · 精卫湖一带","今日地方文化与湿地参访","memory"),
        callout("夸父逐日","同一部古书 · 接着读夸父逐日")],sources:[fajiushan,north,overseas],
    },
  ]);
}

export function kuafuEpisode(q){
  const versions=[
    {name:"海外北经",event:"未至大泽，杖化邓林"},{name:"大荒北经",event:"也记逐日，另有应龙"},
  ];
  return legend(q,{
    rivers:place("黄河与渭河 · 地理参照",[110.08,34.59],overseas,"以合流一带帮助读者辨认两条现代河流。古书没有确定取水点、大泽今址或逐日路线。"),
    mountain:place("湖南沅陵 · 夸父山",[110.43,28.889],yuanling,"记录地方传说所在的区域，标点与神话行程分开。"),
  },[
    {
      phase:"opening",heading:"河水喝完了，还没到大泽",when:"《山海经·海外北经》 · 神话",
      area:"黄河与渭河方位 · 大泽未实定",map:"today",sites:["rivers"],
      caption:"黄河、渭河仅作地理参照 · 逐日路线未实定",
      opening:"先认河与渭的方位。追日的行程和大泽都只见于古书叙述。",
      spoken:[
        say("从精卫转到夸父。《山海经·海外北经》说，他追赶太阳，口渴了，就去喝河和渭的水。","context"),
        say("喝了还不够，他又想往北去大泽，没走到就因口渴死在路上。大泽在今天哪里，不能从这几句定下来。"),
        say(q.text,"quote"),
        say("故事留下的，是丢在原地的一根手杖，最后变成了一片叫邓林的林子。","resolution"),
      ],
      actions:[point(null,"rivers"),focus("河和渭的水","rivers","water","河与渭 · 用水系辨方位","饮水处没有确址","tradition"),
        callout("往北去大泽","古书说方向是向北 · 大泽无法定位"),original(q,"故事留下的")],sources:[overseas,wilderness],
    },
    {
      phase:"action",heading:"同一部古书还有另一种讲法",when:"《海外北经》与《大荒北经》",
      area:"文献对读 · 河渭仍作方位参照",map:"today",sites:["rivers"],
      caption:"两篇并列 · 各自保留写法",
      opening:"同一个名字出现在两篇里，两种讲法分别读。",
      spoken:[
        say("《海外北经》写走到半路，手杖成林。《大荒北经》也写逐日和未到大泽，同一篇里又提到应龙杀夸父。"),
        say("两处写法各自留在书里。等到陶渊明写夸父，他把目光转向身后的树林。太阳没能追上，留下的林子还能被后来的人看到。","memory"),
      ],
      actions:[
        {type:"person-chain",cue:"《海外北经》写",place:"rivers",rows:versions,active:0},
        {type:"person-chain",cue:"《大荒北经》也写",place:"rivers",rows:versions,active:1},
        focus("陶渊明写夸父","rivers","book","陶渊明读夸父","再看他留在身后的树林","memory"),
      ],sources:[overseas,wilderness,tao],
    },
    {
      phase:"aftermath",heading:"沅陵的山，留的是当地人的讲法",when:"今日 · 湖南沅陵",
      area:"沅陵 · 夸父山",map:"today",sites:["mountain"],
      caption:"沅陵标民间流传地 · 行程无确址",
      opening:"镜头转到沅陵。这一幕讲地名怎样记住传说。",
      relatedStories:[link("emotion-exp-lianpo","廉颇与蔺相如")],
      spoken:[
        say("地图移到湖南沅陵。这里有个地方叫夸父山，当地还讲他曾经过附近歇脚煮饭。这是地名和地方传说留下的线索。","memory"),
        say("从《山海经》的两种写法，到诗人说起的树林，再到今天的沅陵，各有自己的讲法。下一篇回到战国史书，找到赵都邯郸。","resolution"),
      ],
      actions:[point(null,"mountain"),focus("这里有个地方叫夸父山","mountain","fort","沅陵 · 夸父山","当地传说留住夸父的名字","memory"),
        callout("回到战国史书","历史时间线 · 下一篇去赵都邯郸")],sources:[yuanling,overseas,wilderness],
    },
  ]);
}
