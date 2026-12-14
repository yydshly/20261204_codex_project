import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const simaQianId = "sima-qian-shiji";
export const simaQianTitle = "司马迁与《史记》 · 他为什么还要把书写完";

const preface = ["《史记·太史公自序》","https://zh.wikisource.org/wiki/史記/卷130"];
const letter = ["《汉书·司马迁传》及《报任安书》","https://zh.wikisource.org/wiki/漢書/卷062"];
const liLing = ["《汉书·李广苏建传》","https://zh.wikisource.org/wiki/漢書/卷054"];
const annals = ["《汉书·武帝纪》","https://zh.wikisource.org/wiki/漢書/卷006"];
const longmen = ["中国社会科学报 · 寻龙门故地，觅太史遗风","https://www.cssn.cn/dfpd/djbd/202506/t20250619_5880553.shtml"];
const kuaiji = ["检察日报 · 秦始皇巡游会稽及会稽刻石","https://www.jsjc.gov.cn/ds/sp/202506/t20250624_186216.shtml"];
const hometown = ["陕西省地方志办公室《陕西故事》· 司马迁著《史记》","https://dfz.shaanxi.gov.cn/zslm/fzzlk/dqcs/201903/P020240924425873465361.pdf#page=176"];
const memorial = ["中国文物报 · 陟彼高冈，瞻其遗风","https://cssn.cn/kgxc/kgxc_kgsb/202207/t20220728_5431340.shtml"];
const uprising = ["《史记·陈涉世家》","https://zh.wikisource.org/wiki/史記/卷048"];
const juyan = ["中国社会科学网 · 居延塞与汉代河西经略","https://www.cssn.cn/lsx/lsx_zgs/202504/t20250407_5867123.shtml"];
const slips = ["中研院史语所历史文物陈列馆 · 居延汉简","https://museum.sinica.edu.tw/collection/20/"];
const silk = ["甘肃简牍博物馆 · 馆藏尺牍帛书《元致子方书》","https://www.gswbj.gov.cn/a/2022/04/08/13205.html"];

const place = (name,...detail) => ({...storyPlace(name,...detail),mapName:name.split(" · ",1)[0]});
const places = {
  changan:place("长安 · 今西安一带",[108.88,34.34],annals,"西汉都城。图点用来认朝廷和修史所在的城市，不指认狱址、写作房舍或书稿传出地点。","left"),
  juyan:place("居延塞 · 今额济纳河下游",[101.10,41.90],juyan,"前99年李陵从居延出发。此点取额济纳河下游一带，败降地与消息所经各站未详。","left"),
  longmen:place("龙门 · 今韩城和河津之间",[110.60,35.66],longmen,"司马迁自述生于龙门。用黄河禹门口的两岸辨认地域，具体出生地有韩城、河津等说。"),
  jianghuai:place("江淮 · 长江、淮河之间",[117.50,32.29],preface,"自序记南游江淮。取江淮大致方位，未指定这一段的起点、渡口和停驻地。","left"),
  kuaiji:place("会稽山 · 今绍兴一带",[120.59,29.94],kuaiji,"自序记上会稽、探禹穴。图点标绍兴会稽山一带，未指认他探访的某个洞穴。"),
  qilu:place("齐鲁 · 今山东一带",[117.14,35.84],preface,"自序记到齐鲁一带访学，见孔子遗风。图标大致区域，未指认访学场所和完整路径。"),
  taishan:place("泰山 · 今山东泰安一带",[117.10,36.26],preface,"前110年汉武帝到泰山封禅，图点标泰山一带。"),
  heluo:place("河洛之间 · 今洛阳一带",[112.56,34.72],hometown,"据自序和方志，本图以洛阳一带指周南及父子相见的河洛地区，确切会面处未详。"),
  daze:place("大泽乡 · 今安徽宿州一带",[117.109,33.499],uprising,"《史记》里的秦末戍卒起事发生地。标区域约位，与司马迁的行踪无关。"),
  shrine:{...place("韩城芝川 · 司马迁祠墓",[110.43,35.364],memorial,"今芝川镇韩奕坡是后人纪念司马迁的地方，尚存北宋李奎题诗碑。","left"),precision:"site"},
  xuanquan:{...place("悬泉置 · 敦煌以东的汉代驿站",[95.329,40.265],silk,"1990年在这里出土《元致子方书》。出土地可定位，写信处与寄递路线未详。","left"),precision:"site"},
};

const hanMap = {map:"nanyue-commanderies",mapLayout:"shiji-journey"};
const caption = "疆域参照约前110年";
const wide = [93.0,25.7,124.5,49.8];
const heartland = [102.7,27.6,124.8,42.3];
const capital = [103.1,29.3,117.5,41.4];
const camera = (id,bounds,start) => ({id:simaQianId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const clear = cue => ({type:"focus-clear",cue});
const tag = (cue,spot,symbol,title,detail,tone) => focus(cue,spot,symbol,title,detail,tone);
// These arrows connect geographic references. The texts do not give the roads between them.
const direction = (cue,from,to,label,tone,traveler,until) => ({
  type:"bearing",cue,paths:[[from,to]],direction:label,tone,traveler,until,
  approximate:true,arrow:true,compact:true,travelMs:3800,
});

export function simaQianEpisode(quote) {
  return episode(places,[
    {
      ...hanMap,phase:"opening",regionalCamera:camera("dispatch",wide,[105.35,37.1,1]),
      heading:"李陵兵败的消息，传回长安之后",
      when:"前99年 · 汉武帝天汉二年",area:"居延塞 → 长安",
      caption,sites:["juyan","changan"],
      opening:"从《苏武与李陵》回到李陵兵败那一年，看看长安为何有另一人因此获罪。",
      spoken:[
        say("上一篇，苏武回了长安，李陵留在匈奴。现在把时间拨回到前九十九年，李陵从汉朝西北边塞的居延出发，后来兵败投降。","context"),
        say("大漠北面是匈奴，南面是西汉。汉武帝的朝廷在长安，也就是今天的西安一带。兵败的消息传来，朝廷里有一位负责掌管史籍的官员，为李陵说了话。"),
        say("他叫司马迁，是我们读到的《史记》的作者。要知道他为什么受刑后还要写，得先看看他年轻时走过的地方，还有父亲临终时托付的事。","question"),
      ],
      actions:[
        point("西北边塞的居延","juyan"),
        tag("西北边塞的居延","juyan","rider","李陵 · 从居延出塞","居延是出兵方向，败降地未详","army"),
        clear("大漠北面是匈奴"),
        view("大漠北面是匈奴","北面是匈奴，南面是西汉。先从边塞回到长安朝廷。",[106.3,38.2,1]),
        point("朝廷在长安","changan"),
        direction("兵败的消息传来","juyan","changan","兵败消息 · 传到长安","dispatch","letter"),
        callout("兵败的消息传来","从西北边地转回长安。箭头只示军报来向，报信路径未详。"),
        tag("他叫司马迁","changan","book","司马迁 · 汉朝掌管史籍的官员","那时他正在整理史事，后来写成《史记》","ink"),
        callout("他叫司马迁","长安　司马迁为兵败投降的李陵说话。"),
      ],
      sources:[letter,annals,liLing,juyan],
    },
    {
      ...hanMap,map:"nanyue-before",phase:"action",regionalCamera:camera("travels",heartland,[113.85,34.4,1]),
      heading:"从黄河龙门到会稽、齐鲁，他年轻时看了什么",
      when:"青年时期 · 二十岁出游，自序所记",area:"龙门 → 江淮、会稽及齐鲁",
      caption:"底图约前112年 · 游历地点示意",sites:["longmen","jianghuai","kuaiji","qilu"],
      opening:"从《太史公自序》认几处他记下的地方。虚线只串方位。",
      spoken:[
        say("司马迁在《太史公自序》里说，自己生在龙门。龙门在黄河两岸，今天西边是陕西韩城，东边是山西河津。他究竟出生在哪一岸，后世还有争论。","context"),
        say("他说二十岁南游江淮。一路向东，到今天绍兴一带的会稽山，探访与大禹传说有关的禹穴。后来还到过南方其他地方。"),
        say("再向北看齐鲁，也就是今天山东一带。他去那里访学，看孔子留下的风俗。自序记下这些地点，途中每一段怎么走，并没有留下详细的行程。","resolution"),
      ],
      actions:[
        point("自己生在龙门","longmen"),
        callout("今天西边是陕西韩城","黄河龙门　西岸韩城，东岸河津，出生处有不同说法。"),
        point("南游江淮","jianghuai"),
        direction("南游江淮","longmen","jianghuai","江淮 · 南游方位","planned","party","一路向东"),
        callout("南游江淮","从龙门辨认江淮在南面的方位。出游起点和沿途道路未详。"),
        view("一路向东","从江淮向东看会稽山。图中标所经地区的方位。",[117.3,30.55,1]),
        point("绍兴一带的会稽山","kuaiji"),
        direction("一路向东","jianghuai","kuaiji","会稽 · 向东看","envoy","party","再向北看齐鲁"),
        tag("与大禹传说有关的禹穴","kuaiji","stele","会稽山 · 自序记探禹穴","只定位绍兴一带的山地，禹穴确址未定","geography"),
        view("再向北看齐鲁","从南方转看山东的齐鲁一带。他在自序中记下在这里访学。",[117.2,34.0,1.03]),
        point("再向北看齐鲁","qilu"),
        tag("他去那里访学","qilu","book","齐鲁 · 自序所记访学地","点位表示一带，途中站点未逐一留下","geography"),
      ],
      sources:[preface,letter,longmen,kuaiji],
    },
    {
      ...hanMap,phase:"action",regionalCamera:camera("father",capital,[111.55,35.05,1.02]),
      heading:"父子在河洛见面，史书有了托付",
      when:"前110年起 · 司马谈临终与司马迁任太史令",area:"洛阳一带 → 长安",
      caption,sites:["taishan","heluo","changan"],
      opening:"司马谈是司马迁的父亲，也任史官。父子最后一次相见，史书只记河洛之间。",
      spoken:[
        say("司马迁的父亲叫司马谈，也是汉朝的史官。前一百一十年，汉武帝到泰山举行祭典，司马谈留在周南，就是今天洛阳一带。出使归来的司马迁，在河洛之间见到病重的父亲。","context"),
        say("司马谈握着儿子的手，托他接着整理旧事，把没写下来的史事写下去。父亲死后，司马迁后来也当了太史令，得以查阅朝廷收藏的史籍，在长安整理旧闻。"),
        say("这一部书在李陵出事前就已动笔。等兵败的消息传进长安，书还没有写完。","resolution"),
      ],
      actions:[
        point("汉武帝到泰山举行祭典","taishan"),
        point("司马谈留在周南","heluo"),
        view("司马谈留在周南","武帝去泰山。司马谈留在西面的洛阳一带，父子在这一带相见。",[113.15,35.3,1]),
        tag("见到病重的父亲","heluo","resident","司马谈 · 父子相见在河洛之间","地图只标洛阳一带，没有指定会面地点","ink"),
        callout("托他接着整理旧事","司马谈把未完成的修史托给司马迁。"),
        point("在长安整理旧闻","changan"),
        view("在长安整理旧闻","从河洛的托付回到长安。司马迁任太史令，开始整理史事。",[110.05,34.35,1.18]),
        tag("在长安整理旧闻","changan","book","长安 · 查阅史籍，整理旧闻","李陵案发生以前，修史已经开始","memory"),
      ],
      sources:[preface,letter,hometown],
    },
    {
      ...hanMap,phase:"action",regionalCamera:camera("sentence",capital,[109.25,34.55,1.18]),
      heading:"他说了什么，武帝又听出了什么",
      when:"前99年李陵兵败后 · 司马迁获罪",area:"汉都长安 · 狱址未详",
      caption:"朝廷在长安 · 狱址未详",sites:["changan"],
      opening:"从司马迁自己的书信看他说的话，也看汉武帝怎样理解。",
      spoken:[
        say("李陵兵败的消息到了长安。司马迁在后来写给任安的信里说，他当时告诉武帝，李陵以少敌多，士卒肯替他拼命。至于投降后还有没有报汉的打算，那是司马迁当时的判断。","context"),
        say("汉武帝却以为他在为李陵游说，还在贬低另一位出征的将军李广利。司马迁被下狱，后来受了宫刑。他在信中说，家贫，拿不出钱来赎罪。"),
        say("李陵留在塞外，司马迁留在长安。兵败传来的这条消息，改变了两个人后半生的路。","resolution"),
      ],
      actions:[
        point("消息到了长安","changan"),
        tag("士卒肯替他拼命","changan","letter","司马迁替李陵陈说","以少敌多与士卒肯效力，是他在信中记下的说法","ink"),
        callout("那是司马迁当时的判断","李陵降后想做什么，史料只留下司马迁当时的判断。"),
        tag("贬低另一位出征的将军李广利","changan","official","汉武帝的理解","以为司马迁在替李陵游说，贬低李广利","army"),
        tag("司马迁被下狱","changan","book","司马迁获罪 · 被下狱，后受刑","以长安表示朝廷所在，具体狱址未详","blocked"),
        callout("拿不出钱来赎罪","《报任安书》　司马迁自述家贫，无钱赎罪。"),
      ],
      sources:[preface,letter,liLing],
    },
    {
      ...hanMap,phase:"action",regionalCamera:camera("writing",capital,[109.35,34.5,1.14]),
      next_map:"qin",nextSegment:2,cutCue:"翻到《陈涉世家》",afterCaption:"约前210年秦疆域 · 起事前209年",
      heading:"书还没写完，他想把谁写进去",
      when:"受刑以后 · 《报任安书》",area:"长安 → 《史记》中写到的大泽乡",
      caption:"长安是写作背景 · 书中另有秦末大泽乡",sites:["changan","daze"],
      opening:"他在信里解释为什么活下来。跟着书翻一页，看帝王之外还留下了谁。",
      spoken:[
        say("后来司马迁任中书令，在宫中做文书工作。他给故人任安回信，说自己受刑以后仍选择活下去，是因为已经动笔的书还没有写完。","context"),
        say("他在信里写下这几句话。"),
        say(quote.text,"quote"),
        say("今天叫《史记》的这部书，一共一百三十篇。有本纪，也有表、书、世家和列传。翻到《陈涉世家》，开头的陈胜给人做过雇工，后来随戍卒走到大泽乡。这样的人，也有专门一篇写他的起落。","resolution"),
      ],
      actions:[
        point("司马迁任中书令","changan"),
        tag("给故人任安回信","changan","letter","《报任安书》 · 写给故人任安","信载于《汉书·司马迁传》，用图标表示书信","ink"),
        callout("已经动笔的书还没有写完","司马迁说，他还要完成已经开始写的书。"),
        clear("他在信里写下这几句话"),
        original(quote,"今天叫《史记》的这部书"),
        tag("一共一百三十篇","changan","book","《史记》 · 全书一百三十篇","本纪、表、书、世家、列传","memory"),
        view("翻到《陈涉世家》","从写书的长安转到书里的秦末。大泽乡在今安徽宿州一带。",[116.2,33.8,1.08]),
        point("走到大泽乡","daze"),
        tag("走到大泽乡","daze","resident","陈胜 · 写进《陈涉世家》的戍卒","从曾经受雇耕田写到后来带人起事","memory"),
      ],
      sources:[preface,letter,uprising],
    },
    {
      ...hanMap,phase:"aftermath",regionalCamera:camera("legacy",capital,[109.8,35.08,1.14]),
      next_map:"today",cutCue:"今天沿黄河西岸",afterCaption:"当代寻迹 · 韩城芝川司马迁祠墓",
      heading:"外孙杨恽传开书，韩城碑上留下后人的名字",
      when:"汉宣帝时 → 北宋 → 今日寻迹",area:"长安方向 → 黄河西岸韩城芝川",
      caption,sites:["changan","shrine"],
      opening:"先看书怎么传出来，再去黄河边找保存至今的纪念地。",
      spoken:[
        say("《汉书》记，司马迁去世后，书稿逐渐流传。汉宣帝时，他的外孙杨恽把这部书传开。到了东汉，班固为司马迁写传，也把他给任安的信保存了下来。","memory"),
        say("今天沿黄河西岸到陕西韩城的芝川镇，可以找到司马迁祠墓。祠里还有北宋李奎写的诗碑。前面龙门的点，是司马迁自述的故地。这里标的是后人纪念他的地方。","resolution"),
      ],
      actions:[
        tag("他的外孙杨恽把这部书传开","changan","book","杨恽 · 司马迁的外孙","《汉书》记他在汉宣帝时传播书稿，传书地点未详","memory"),
        callout("把他给任安的信保存了下来","东汉班固把《报任安书》收入《汉书·司马迁传》。"),
        view("黄河西岸到陕西韩城","沿黄河西岸看韩城芝川镇的司马迁祠墓。",[110.4,35.38,1.44]),
        point("可以找到司马迁祠墓","shrine"),
        tag("北宋李奎写的诗碑","shrine","stele","司马迁祠墓 · 北宋李奎诗碑","纪念地点是今天的寻迹点","memory"),
        callout("后人纪念他的地方","地图点在芝川祠墓。青年时所说的龙门在它北面。"),
      ],
      sources:[letter,memorial,longmen],
    },
    {
      ...hanMap,map:"hexi",phase:"aftermath",regionalCamera:camera("documents",[90.4,30.1,116.0,47.15],[103.7,37.55,1]),
      heading:"边卒的日子，留在木简和帛书上",
      when:"西汉后期 · 从史书转到边塞文书",area:"长安方向 → 居延塞／敦煌悬泉置",
      caption:"前50年疆域参照 · 两处出土地",sites:["changan","juyan","xuanquan"],
      opening:"透过出土文字，把视线转向那些没有单独列传的西北边卒。",
      spoken:[
        say("《史记》把许多人物留在了书里。我们再看两种出土的文字，读读边塞上的人吃什么、托人买什么。","memory"),
        say("先往西北看居延。这里出土过一份发给戍卒口粮的名册。再往西到敦煌东面的悬泉置，那里出土过一封帛书。一个叫元的军吏快去敦煌屯戍了，托朋友子方买一双能走远路的鞋。下一篇，就从他托买鞋子的事讲起。","question"),
      ],
      actions:[
        point("先往西北看居延","juyan"),
        tag("发给戍卒口粮的名册","juyan","grain","居延汉简 · 戍卒口粮名册","以居延一带标注文书出土区域","memory"),
        view("再往西到敦煌东面的悬泉置","居延往西是敦煌一带。悬泉置的帛书为另一处出土记录。",[99.85,39.85,1.1]),
        point("敦煌东面的悬泉置","xuanquan"),
        tag("托朋友子方买一双","xuanquan","letter","悬泉置帛书 · 元托子方买鞋","这是帛书出土地，未定两人写信和收信的位置","memory"),
        callout("下一篇，就从他托买鞋子的事讲起","下一篇　居延的戍卒名册与悬泉置的托买鞋信。"),
      ],
      relatedStories:[link("emotion-sent-juyan-clerks","居延与悬泉置 · 去敦煌屯戍前")],
      sources:[slips,juyan,silk],
    },
  ],{eraLabel:"西汉",shortLabels:true});
}
