import {earlyPolities,highlightCore} from "./early-polities.mjs";
import {qiLiangWifeId,qiLiangWifeTitle} from "./qi-liang-wife-episode.mjs";

export const zhaoOrphanId = "emotion-v4-zhao-orphan";
export const zhaoOrphanTitle = "赵氏孤儿 · 史书与戏台";

const zuo = ["《左传·成公八年》","https://zh.wikisource.org/wiki/春秋左氏傳/成公#成公八年"];
const jin = ["《史记·晋世家》","https://zh.wikisource.org/zh-hans/史記/卷039#晋景公"];
const zhao = ["《史记·赵世家》","https://zh.wikisource.org/wiki/史記/卷043#趙朔"];
const archaeology = ["山西大学考古文博学院 · 侯马新田遗址","https://archaeology.sxu.edu.cn/rcpy/yxsx/199ac6ba62514d118ef56d7d17add238.htm"];
const play = ["纪君祥《冤报冤赵氏孤儿》","https://zh.wikisource.org/wiki/冤報冤趙氏孤兒"];
const edition = ["国家图书馆 · 纪君祥杂剧与史传对读","https://www.nlc.cn/pcab/zx/xw/20220913_213088.shtml"];
const folk = ["中国非物质文化遗产数字博物馆 · 盂县赵氏孤儿传说","https://www.ihchina.cn/project_details/12328/"];
const laterPlay = ["湖北省文化和旅游厅 ·《程婴夫人》剧情","https://wlt.hubei.gov.cn/bmdt/ztzl/lszt/ysjh/dejhbysj/201911/t20191121_1366066.shtml"];

const scene = {places:{
  luoyi:{name:"洛邑 · 今河南洛阳",coords:[112.45,34.66],precision:"region"},
  xintian:{name:"新田 · 今山西侯马",coords:[111.33,35.61],precision:"region"},
  jinReading:{name:"晋地 · 史传对读",coords:[111.33,35.61],precision:"region"},
  dadu:{name:"大都 · 今北京",coords:[116.39,39.91],precision:"region"},
  cangshan:{name:"盂县藏山 · 地方传说",coords:[113.413,38.204],precision:"site"},
}};

const guides = {
  luoyi:{label:"洛邑",title:"洛邑 · 周王室所在",description:"从弦高篇走过的洛邑往北看，越过黄河就是晋国的方向。",source:archaeology},
  xintian:{label:"新田",title:"晋都新田 · 今山西侯马",description:"前585年晋迁都新田。这里用都城约位呈现前583年前后的政事，宫室和赵氏的田邑不作精确定位。",source:archaeology},
  jinReading:{label:"《赵世家》",title:"同一片晋地，另一份叙述",description:"《赵世家》写程婴与赵武藏在山中，没有给出山名。底图保留晋地参照，人物签条用来读文献。",source:zhao},
  dadu:{label:"大都",title:"元大都 · 纪君祥的籍贯",description:"据国图导读，纪君祥是大都人。地图指创作者的时代和籍贯。",source:edition},
  cangshan:{label:"藏山",title:"今山西盂县藏山 · 地方传说地",description:"藏孤、育孤的故事与当地洞、祠相连。2011年，盂县申报的赵氏孤儿传说入列国家级非遗代表性项目。",source:folk},
};

const at = (cue,fallback) => ({cue,fallback});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});

const readings = [
  {name:"左传",event:"赵武由母亲养在宫中"},
  {name:"史记",event:"另一个婴儿替赵武"},
  {name:"元杂剧",event:"程婴用亲子替赵武"},
];

function shot({phase,heading,when,area,sites,opening,spoken,map="zhou",eraLabel="春秋 · 晋国",...visual}) {
  return {
    phase,heading,map,orientation:{when,area,eraLabel},scene,spoken,
    showStoryMarkers:false,shortSubtitles:true,roomForEraRail:true,mobileLensAnchor:.41,
    lensPlaces:sites,mapGuide:{opening,places:sites.map(id=>guides[id])},
    narration:spoken.filter(({kind})=>kind!=="quote").map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+text.length*220+380,850),
    ...(map==="zhou"?earlyPolities(map):map==="today"?{physical_map:true}:{}),
    ...visual,
  };
}

export function zhaoOrphanEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"从洛邑往北，找到晋都新田",when:"春秋 · 前585年迁都 · 前583年赵氏事件",
      area:"洛邑 · 黄河 · 汾河下游",sites:["luoyi","xintian"],lensSpan:5.1,inlinePlayback:true,
      caption:"春秋核心范围示意 · 底图约前550年",
      evidenceLabel:"春秋史事 · 晋都地望",
      opening:"洛邑在黄河南面。晋都新田在北面，靠近汾河下游。",
      spoken:[
        say("弦高遇见秦军那年，晋国后来在崤山击败了秦军。再过几十年，视线从周王所在的洛邑往北，越过黄河，就到了晋国的方向。","context"),
        say("公元前五八五年，晋景公迁都新田，就在今天的山西侯马一带。汾河从晋国腹地流到这里。","context"),
        say("赵氏是晋国的大族，赵武是族里的晚辈。《左传》把赵家这场变故写在公元前五八三年，也就是鲁成公八年。"),
      ],
      stageBeats:[beat("orphan-north","洛邑以北","黄河与汾河之间"),beat("orphan-capital","前585年","晋景公迁都新田"),beat("orphan-clan","前583年","晋国的赵氏一族")],
      actions:[
        light(["luoyi"]),
        highlightCore(["eastern-zhou-core"]),
        focus("luoyi","orphan-north","fort","洛邑 · 周王室所在","从黄河南面看晋国",at("洛邑往北",8200),"geography"),
        highlightCore(["spring-jin"],"晋国的方向",10900),
        light(["xintian"],at("迁都新田",15300)),
        focus("xintian","orphan-capital","fort","晋都新田 · 今山西侯马","前585年迁至汾河下游",at("迁都新田",15300),"geography"),
        focus("xintian","orphan-clan","person","赵武 · 晋国赵氏的晚辈","《左传》记前583年赵氏事件",at("赵氏是晋国的大族",23100)),
      ],sources:[zuo,jin,archaeology],
    }),
    shot({
      phase:"action",heading:"《左传》写赵武随母住在宫中",when:"春秋 · 鲁成公八年",
      area:"晋都新田 · 今山西侯马",sites:["xintian"],lensSpan:3.7,
      caption:"以晋都定位 · 宫室和田邑确址未详",
      evidenceLabel:"《左传》所记",
      opening:"这段先读《左传》。赵氏得罪以后，赵武随母住在晋君宫中。",
      spoken:[
        say("《左传》记，赵庄姬向晋君告发赵同、赵括谋乱。晋国杀了两人，把赵家的田给了大夫祁奚。"),
        say("赵庄姬是赵武的母亲。书里说，赵武跟着母亲养在晋君的宫里。"),
        say("晋国大夫韩厥对国君说，赵武的祖辈有功于晋。让这样的人没有后继，以后立了功的人也会害怕。"),
        say("《左传》接着写，赵武被立为赵家的继承人，赵家的田也还了回来。","resolution"),
      ],
      stageBeats:[beat("orphan-accusation","赵氏遭难","赵同、赵括被杀"),beat("orphan-mother","赵庄姬","赵武随母养在宫中"),beat("orphan-han","韩厥进言","立赵武，归还田地")],
      actions:[
        light(["xintian"]),
        highlightCore(["spring-jin"]),
        focus("xintian","orphan-accusation","book","《左传》 · 赵同、赵括被杀","赵家的田一度给了祁奚",at("晋国杀了两人",4300),"blocked"),
        focus("xintian","orphan-mother","house","赵武随母亲赵庄姬","养在晋君宫中",at("赵武跟着母亲",11300),"geography"),
        focus("xintian","orphan-han","official","韩厥 · 晋国大夫","请晋君保全赵家后人",at("晋国大夫韩厥",15400),"message"),
        focus("xintian","orphan-han","tablet","赵武承继赵家","归还原来的田地",at("赵武被立为赵家",25100),"message"),
      ],sources:[zuo,jin,archaeology],
    }),
    shot({
      phase:"action",heading:"《史记·赵世家》怎样讲换孤",when:"西汉成书 · 回述晋国旧事",
      area:"晋国 · 藏匿地点未详",sites:["jinReading"],lensSpan:3.7,
      caption:"史书异文 · 签条为读书定位，山中无可确认的地点",
      evidenceLabel:"《史记·赵世家》 · 后出记载",
      opening:"换读《赵世家》，先看两位护孤的人，再看被替换的是谁。",
      spoken:[
        say("到西汉，《史记·赵世家》把赵氏遭难写在更早的晋景公三年。屠岸贾追究晋灵公被杀的旧案，对赵家下手。赵朔的妻子逃进宫中，生下赵武。"),
        say("程婴是赵朔的朋友，公孙杵臼是赵朔的门客。两人找来别家的一名婴儿冒充赵武。公孙杵臼抱着孩子，书里记下他的一句问话。"),
        say(quote.text,"quote"),
        say("《赵世家》接着说，公孙杵臼和那名婴儿都被杀，程婴带赵武藏在山中。书里没有说是哪一座山，也没有留下替身孩子的名字。","resolution"),
      ],
      quote,
      stageBeats:[beat("orphan-zhao-book","《赵世家》","晋景公三年，早于《左传》所记"),beat("orphan-two-people","程婴与公孙杵臼","一人继续抚养，一人承担搜捕"),beat("orphan-unnamed","另一家的孩子","史传未留姓名")],
      actions:[
        focus("jinReading","orphan-zhao-book","book","《赵世家》 · 赵氏旧案","赵朔的妻子避入晋宫",at("《史记·赵世家》",2200),"tradition"),
        focus("jinReading","orphan-two-people","person","程婴 · 赵朔的朋友","后来负责照护赵武",at("程婴是赵朔的朋友",12600),"tradition"),
        focus("jinReading","orphan-two-people","person","公孙杵臼 · 赵朔的门客","抱着被用作替身的婴儿",at("公孙杵臼抱着孩子",22400),"tradition"),
        {type:"focus-clear",cueKind:"quote",fallback:25300},
        {type:"float",voice:true,cueKind:"quote",fallback:25300,until:"《赵世家》接着说",untilAt:27300},
        focus("jinReading","orphan-unnamed","book","赵武由程婴藏护","另一家的孩子死去，姓名未记",at("那名婴儿都被杀",31400),"tradition"),
      ],sources:[zhao,zuo,edition],
    }),
    shot({
      phase:"aftermath",heading:"两部书都写恢复赵氏，经过各有说法",when:"春秋 · 赵武恢复家族地位",
      area:"晋都新田 · 史书记载对读",sites:["xintian"],lensSpan:3.7,
      caption:"《左传》与《史记·赵世家》分别叙述",
      evidenceLabel:"两部史书对读",
      opening:"回到晋国政局。两部书都把韩厥写进了赵氏恢复的经过。",
      spoken:[
        say("《左传》写，韩厥为赵家进言，晋君立赵武为继承人，把赵家的田还给他。"),
        say("《赵世家》写程婴藏孤十五年，后来韩厥才向晋景公说赵武还活着。赵武恢复田邑。篇中还记，程婴在赵武成年后自尽，赵武为他服丧三年。","resolution"),
        say("两书都说赵武继承了家族，也都写到韩厥。谁把孩子带大，各书讲法不同。后来赵武做了晋国执政的大臣。","memory"),
      ],
      stageBeats:[beat("orphan-restoration","田邑归还","赵武承继赵家"),beat("orphan-later-book","《赵世家》续写","赵武为程婴服丧三年"),beat("orphan-common","两书相合处","韩厥进言，赵家复立")],
      actions:[
        highlightCore(["spring-jin"]),
        focus("xintian","orphan-restoration","tablet","《左传》 · 立赵武，归还田地","韩厥为赵家进言"),
        focus("xintian","orphan-later-book","book","《赵世家》 · 韩厥告知晋景公","书中说赵武已被藏护十五年",at("韩厥才向晋景公说",11400),"tradition"),
        focus("xintian","orphan-later-book","book","《赵世家》 · 赵武为程婴服丧","篇中记服丧三年",at("赵武为他服丧三年",20800),"tradition"),
        focus("xintian","orphan-common","official","两书记载均有韩厥","赵武复为赵氏继承人",at("也都写到韩厥",24600),"message"),
      ],sources:[zuo,zhao,jin],
    }),
    shot({
      phase:"aftermath",heading:"上了元代戏台，替身成了程婴亲子",when:"元代 · 纪君祥杂剧",
      area:"大都 · 今北京",sites:["dadu"],lensSpan:5.1,map:"dadu",eraLabel:"元代 · 戏曲改编",
      caption:"戏曲改编 · 大都标作者籍贯",
      evidenceLabel:"元杂剧 · 文学改编",
      opening:"地图换到纪君祥的时代。三张签条对照同一个故事的写法。",
      spoken:[
        say("许多年以后，大都人纪君祥把救孤写成元杂剧。这是剧作家的时代，也是我们现在地图上的大都。","context"),
        say("《左传》写赵武随母住在宫中。《赵世家》写的是另一个婴儿替赵武。在杂剧里，程婴拿自己生的孩子去替赵武。"),
        say("台上又写赵武长大后知道身世，为家人报仇。替身成了程婴亲子，观众也看到程家失去了谁。","memory"),
      ],
      stageBeats:[beat("orphan-author","纪君祥","元代大都人"),beat("orphan-play","三种记载","随母、别家孩子、程婴亲子"),beat("orphan-stage","台上的结尾","长大后得知身世")],
      actions:[
        light(["dadu"]),
        focus("dadu","orphan-author","pen","纪君祥 · 元代杂剧作家","今北京一带，标其籍贯",at("大都人纪君祥",1700),"tradition"),
        {type:"focus-clear",...at("《左传》写赵武",9800)},
        {type:"person-chain",place:"dadu",beat:"orphan-play",rows:readings,active:0,...at("《左传》写赵武",9800)},
        {type:"person-chain",place:"dadu",beat:"orphan-play",rows:readings,active:1,...at("另一个婴儿替赵武",13500)},
        {type:"person-chain",place:"dadu",beat:"orphan-stage",rows:readings,active:2,...at("自己生的孩子",18100)},
      ],sources:[zuo,zhao,play,edition],
    }),
    shot({
      phase:"aftermath",heading:"藏山留的是当地人讲下来的故事",when:"今日寻迹 · 后世讲述与演出",
      area:"今山西侯马 · 盂县藏山",sites:["xintian","cangshan"],lensSpan:5.1,map:"today",eraLabel:"今日寻迹",
      caption:"侯马为晋都遗址，藏山为后世传说地",
      evidenceLabel:"地方传说与后世演出",
      opening:"今天可在侯马寻访晋都，在盂县听地方传说。",
      relatedStories:[{id:qiLiangWifeId,label:"接着看 · "+qiLiangWifeTitle}],
      spoken:[
        say("回到今天的山西。侯马的新田遗址，可以帮我们找到旧晋都。再往东北看盂县藏山，当地人讲程婴带孩子到这里，百姓曾给他们送水送饭。","memory"),
        say("这些细节属于地方传说。藏山的洞和祠保留了当地人的讲法。盂县的赵氏孤儿传说，在二零一一年列入国家级非遗。","memory"),
        say("后来有剧团用《程婴夫人》再讲一次。戏里，赵武认回了自己的母亲。曾养大他的那位母亲，也终于能说起自己的孩子。","resolution"),
      ],
      stageBeats:[beat("orphan-modern","侯马新田","考古定位晋都"),beat("orphan-folk","盂县藏山","地方传说和祠洞"),beat("orphan-mother-play","后来的戏","从程婴夫人眼中再讲一次")],
      actions:[
        light(["xintian"]),
        focus("xintian","orphan-modern","survey","侯马 · 新田遗址","旧晋都的考古地望",at("侯马的新田遗址",2200),"geography"),
        light(["cangshan"],at("往东北看盂县藏山",8500)),
        focus("cangshan","orphan-folk","stele","盂县藏山 · 地方传说地","藏孤洞、报恩祠，记录后世讲法",at("往东北看盂县藏山",8500),"tradition"),
        focus("cangshan","orphan-folk","book","赵氏孤儿传说","2011年入列国家级非遗",at("二零一一年",21400),"tradition"),
        {type:"focus-clear",...at("后来有剧团",25900)},
        {type:"note",beat:"orphan-mother-play",text:"后世改编 ·《程婴夫人》",...at("后来有剧团",25900)},
      ],sources:[archaeology,folk,laterPlay],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
