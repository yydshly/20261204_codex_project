export const yurangId = "emotion-v3-yurang-houying";
export const yurangTitle = "豫让、侯嬴与朱亥";

const assassins = ["《史记·刺客列传》· 豫让","https://zh.wikisource.org/wiki/史記/卷086#豫讓"];
const zhaoAnnals = ["《史记·赵世家》· 赵襄子","https://zh.wikisource.org/wiki/史記/卷043"];
const prince = ["《史记·魏公子列传》· 信陵君","https://zh.wikisource.org/wiki/史記/卷077#信陵君"];
const tongjian = ["《资治通鉴·周纪五》· 邯郸解围","https://zh.wikisource.org/zh-hans/資治通鑑/卷005"];
const jinSite = ["山西省考古研究院晋阳古城发掘通报","https://www.jcgov.gov.cn/dtxx/sxyw/202211/t20221126_1706303.shtml"];
const weiSite = ["河南博物院 · 开封城下城","https://www.chnmus.net/hdzt/2014-12/29/content_209794.htm"];
const yeSite = ["河北省文化和旅游厅 · 邺城遗址","https://whly.hebei.gov.cn/c/2021-10-19/562141.html"];
const handanSite = ["河北省文物局 · 赵王城遗址","https://wenwu.hebei.gov.cn/system/2023/09/26/030253467.shtml"];
const fang = ["方孝孺《豫让论》","https://zh.wikisource.org/wiki/豫讓論"];
const wang = ["王维《夷门歌》","https://zh.wikisource.org/wiki/夷門歌"];
const maps = ["中国疆域变迁 · 晋分三家与战国列国","../geography/index.html"];

const locations = {
  xintian:{label:"晋都新田",coords:[111.33,35.61],description:"今山西侯马一带。晋君尚在，新田还是晋都，土地和兵力已有很大一部分由几个大族掌握。",source:maps},
  jinyang:{label:"晋阳 · 今太原西南",coords:[112.43,37.72],description:"赵氏在晋阳据守。底图的概化色块没有盖到古城点，古城以考古地望定位。豫让两次相遇的确址未详。",source:jinSite},
  luoyi:{label:"周都洛邑",coords:[112.45,34.66],description:"今河南洛阳一带。周王册封韩、赵、魏为诸侯，三家正式取得名分。",source:maps},
  qin:{label:"秦 · 关中",coords:[108.73,34.39],description:"在魏、赵西面。箭头只示秦国的整体进军方向。",source:tongjian},
  daliang:{label:"魏都大梁 · 今开封",coords:[114.32,34.81],description:"魏都在今开封一带，城址点以考古地望为准。约前250年的概化边界在这里有偏差。司马迁说夷门是当时的东门。",source:weiSite},
  ye:{label:"邺 · 今临漳一带",coords:[114.404,36.280],description:"邺在大梁北面、邯郸南面。《史记》记信陵君在邺见晋鄙，军营确址未详。",source:yeSite},
  handan:{label:"赵都邯郸",coords:[114.458,36.584],description:"今河北邯郸一带。赵王城遗址可作都城方位参照。",source:handanSite},
  chu:{label:"楚 · 南面",coords:[116.2,32.1],description:"用南方标识提示楚也是来援的一方。单独部队位置及行军路线未在本图定位。",source:tongjian},
};

const scene = {places:Object.fromEntries(Object.entries(locations).map(([id,{label,coords}])=>
  [id,{name:label,coords,precision:"region",labelSide:id==="ye"?"left":undefined}]))};
const jinLabels = {
  labelsOnly:true,
  references:[
    {place:"jin-polity",name:"晋国",coords:[112.22,35.85],color:"#397566",shape:{id:"Jin",year:-460}},
    {place:"split-han",name:"韩国",coords:[111.7,35.02],color:"#a94662",shape:{id:"Han",year:-400}},
    {place:"split-zhao",name:"赵国",coords:[112.43,36.42],color:"#8760a0",shape:{id:"Zhao",year:-400}},
    {place:"split-wei",name:"魏国",coords:[114.27,37.42],color:"#7b692a",shape:{id:"Wei",year:-400}},
  ],
};
const oldJin = ["jin-polity"];
const splitJin = ["split-han","split-zhao","split-wei"];
const at = (cue,fallback=0) => ({cue,fallback});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const guidance = (text,timing={}) => ({type:"guidance",guidance:text,...timing});
const route = (paths,beat,direction,timing,tone="planned",traveler="column") => ({
  type:"route",paths,beat,direction,tone,traveler,travelMs:3900,approximate:true,arrow:true,...timing,
});

function shot({phase,heading,when,area,map,sites,opening,spoken,caption,...visual}) {
  return {
    phase,heading,map,orientation:{when,area,eraLabel:map==="jin-before"?"春秋末 · 晋国":"东周 · 战国"},scene,spoken,
    showStoryMarkers:false,shortSubtitles:true,cueWithinLine:true,roomForEraRail:true,mobileLensAnchor:.41,
    lensPlaces:sites,mapGuide:{opening,places:sites.map(id=>({...locations[id],title:locations[id].label}))},
    narration:spoken.filter(({kind})=>kind!=="quote").map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+text.length*240+440,1000),
    caption,...visual,
  };
}

export function yurangEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"吴越之后，晋国内部也在争地",when:"约前453年 · 晋阳之战",
      area:"新田 → 汾河上游 · 晋阳",map:"jin-before",sites:["xintian","jinyang"],lensSpan:9.0,inlinePlayback:true,
      contextMap:jinLabels,initialTerritories:oldJin,
      caption:"约前460年例 · 晋阳以古城约位",
      opening:"沿汾河从晋都向北找晋阳。智、赵、韩、魏此时都还是晋国的家族。",
      spoken:[
        say("前面讲过吴和越。现在把地图移到中原偏北。图上这一整片仍是晋国，都城新田在今天山西侯马一带。","context"),
        say("晋国还有国君，但智、赵、韩、魏四家掌握了不少土地和兵力。智氏是其中一个大族，领头人叫智伯。","context"),
        say("智伯要赵氏交地，赵襄子不肯，退守晋阳。晋阳在今天太原的西南。智伯带着韩、魏两家围城。"),
        say("约公元前四五三年，韩、魏转而和赵氏联手，智氏败亡。三家分的是智氏的地，此时还没有同时得到诸侯名分。","resolution"),
      ],
      stageBeats:[beat("old-jin","一个晋国","新田在南，晋阳在北"),beat("jinyang-siege","晋阳被围","智氏与韩魏合围赵氏"),beat("clan-fall","韩魏转而联赵","三家先分智氏领地")],
      actions:[
        light(["xintian"]),
        focus("xintian","old-jin","fort","晋都新田","四家都在晋国内",at("都城新田",6300),"geography"),
        light(["jinyang"],at("退守晋阳",22800)),
        focus("jinyang","jinyang-siege","fort","赵襄子退守晋阳","今太原西南一带",at("退守晋阳",22800),"geography"),
        {type:"route",rings:["jinyang"],beat:"jinyang-siege",tone:"march",...at("带着韩、魏两家围城",26700),until:"智氏败亡",untilAt:37400},
        focus("jinyang","clan-fall","official","韩、魏与赵联合","智氏败亡，三家分其地",at("韩、魏转而",32700),"message"),
        guidance("这时分掉的是智氏领地。",at("三家分的是智氏",37600)),
      ],sources:[zhaoAnnals,assassins,jinSite,maps],
    }),
    shot({
      phase:"action",heading:"智伯死后，豫让为什么还要回去",when:"智氏败亡之后 · 《史记》所载",
      area:"晋地 · 晋阳一带作参照",map:"jin-before",sites:["jinyang"],lensSpan:5.0,
      caption:"《史记》未定两次相遇确址 · 画面只标晋阳一带",
      opening:"晋阳是上一幕的战事地点。豫让这段用同一区域讲人和选择。",
      quote,
      spoken:[
        say("豫让是晋国人，先给范氏和中行氏做过事，没有受到特别看重。后来跟随智伯，智伯很敬重他。"),
        say("智氏败亡，豫让逃进山里。《史记》记他这样解释自己为什么要去报仇。"),
        say(quote.text,"quote"),
        say("他第一次行刺没有成功。赵襄子的左右想杀他，赵襄子说，这人还记着从前的主人，于是放了他。","resolution"),
      ],
      stageBeats:[beat("yurang","晋人豫让","智伯曾看重他"),beat("promise","《史记》所载原声","他把报答与报仇系在一起"),beat("release","赵襄子曾放他走","第一次没有杀他")],
      actions:[
        light(["jinyang"]),
        focus("jinyang","yurang","person","豫让 · 智伯旧臣","此前还在范氏、中行氏手下做过事",at("豫让是晋国人")),
        {type:"float",voice:true,beat:"promise",cueKind:"quote",fallback:19300,until:"他第一次行刺",untilAt:22200},
        focus("jinyang","release","official","赵襄子第一次放了豫让","《史记》写他记着故主",at("于是放了他",29700),"message"),
      ],sources:[assassins,jinSite],
    }),
    shot({
      phase:"action",heading:"第二次相遇，赵襄子不再宽免",when:"智氏败亡之后 · 两人再次相遇",
      area:"晋地 · 桥址未详",map:"jin-before",sites:["jinyang"],lensSpan:4.8,
      caption:"人物卡叙史书所记 · 桥名和地点未详",
      opening:"两个人的名字仍落在晋地范围。《史记》未留下那座桥的确址。",
      spoken:[
        say("后来，豫让再动手，仍未能杀赵襄子。赵襄子问起他过去服侍过的两个家族，为什么独独替智伯报仇。"),
        say("豫让回答，别家把他当普通随从，智伯把他当作值得重用的人。这一次，赵襄子没有再放他。"),
        say("按《史记》的写法，豫让最后请求赵襄子给他一件衣服。他用这件衣服告别自己的誓言，随后自尽。","resolution"),
      ],
      stageBeats:[beat("zhao-question","赵襄子追问","为何独为智伯报仇"),beat("yu-answer","豫让的回答","他一直记得智伯怎样待他"),beat("last-cloth","一件衣服","《史记》写他随后自尽")],
      actions:[
        light(["jinyang"]),
        focus("jinyang","zhao-question","official","赵襄子问豫让","为何只为智伯报仇",at("赵襄子问起",5000)),
        focus("jinyang","yu-answer","person","豫让记得智伯怎样待他","赵襄子没有再次宽免",at("豫让回答",10500),"message"),
        focus("jinyang","last-cloth","garment","豫让最后请得一件衣服","《史记》载，随后自尽",at("一件衣服",24300),"memory"),
      ],sources:[assassins,jinSite,fang],
    }),
    shot({
      phase:"context",heading:"先分地，后来才受封",when:"前453年之后 → 前403年",
      area:"晋国旧图 · 韩、赵、魏",map:"jin-before",next_map:"jin-after",sites:["xintian","luoyi"],lensSpan:10.8,
      cutCue:"正式册封韩、赵、魏",cutAfter:12200,
      contextMap:jinLabels,initialTerritories:oldJin,nextTerritories:splitJin,
      caption:"约前460年例 · 晋的旧范围",
      afterCaption:"约前400年例 · 韩、赵、魏分立，虚线是旧晋轮廓",
      opening:"从晋阳的事退回全局。前453年分智氏之地，约五十年后才有三家受封。",
      spoken:[
        say("豫让的故事讲完，晋国的变化还没有结束。韩、赵、魏各自掌有土地和兵力，周王此时仍在洛邑。","context"),
        say("到了公元前四零三年，周威烈王正式册封韩、赵、魏为诸侯。看地图，晋国旧轮廓里，出现三种不同的颜色。","context"),
        say("继续往后过一百多年，魏的都城在大梁，赵的都城在邯郸。秦军扑向邯郸，赵人就向南面的魏国求援。","resolution"),
      ],
      stageBeats:[beat("royal-title","前403年 · 周王册封三家","韩、赵、魏各为诸侯"),beat("three-into-warring","从旧晋到三国","转向后来的魏都与赵都")],
      actions:[
        light(["xintian"]),
        light(["luoyi"],at("周王此时仍在洛邑",7900)),
        focus("luoyi","royal-title","letter","周威烈王册封三家","前403年 · 韩、赵、魏为诸侯",at("正式册封韩、赵、魏",12700),"message"),
        guidance("三种颜色是三国。浅虚线是旧晋。",at("出现三种不同的颜色",17700)),
        focus("xintian","three-into-warring","fort","旧晋的范围留下了三国","下一幕看魏都、赵都和秦",at("魏的都城在大梁",22900),"geography"),
      ],sources:[maps,zhaoAnnals,prince],
    }),
    shot({
      phase:"action",heading:"秦围邯郸，能不能等到魏军",when:"前259—前257年 · 邯郸之围",
      area:"秦 · 魏都大梁 · 邺 · 赵都邯郸",map:"qin-before",
      sites:["qin","daliang","ye","handan"],lensSpan:10.3,
      caption:"约前250年例 · 魏都大梁按城址定位",
      opening:"秦在西，邯郸在北，大梁在南。邺在大梁和邯郸之间。",
      spoken:[
        say("时间到了战国后期。秦军围住了赵都邯郸。赵国来求援，魏王派将军晋鄙带兵北上。"),
        say("秦王威胁先打救赵的国家，魏王让晋鄙在邺停下。邯郸还困在包围中，援军停在南面的魏地。"),
        say("把镜头转回大梁。魏国公子魏无忌，就是信陵君。他从前亲自驾车去请过夷门的守门人侯嬴，又陪他去市上见屠者朱亥。","context"),
        say("街上的人都看见公子在车前等候。邯郸有难时，这两个市井里的人也走进了救援的故事。","resolution"),
      ],
      stageBeats:[beat("han-under-siege","秦军围邯郸","赵向魏求援"),beat("stop-ye","魏军中途停下","晋鄙奉魏王命驻邺"),beat("men-at-market","大梁夷门和市集","守门人侯嬴、屠者朱亥")],
      actions:[
        light(["qin","handan"]),
        {type:"route",rings:["handan"],beat:"han-under-siege",tone:"march",...at("秦军围住了赵都邯郸",3400)},
        light(["daliang"],at("赵国来求援",6000)),
        route([["daliang","ye"]],"stop-ye","北上 · 魏军出援",at("晋鄙带兵北上",8150),"supply"),
        light(["ye"],at("在邺停下",14300)),
        focus("ye","stop-ye","fort","晋鄙停在邺","奉魏王命，未往邯郸进发",at("在邺停下",14300),"blocked"),
        focus("daliang","men-at-market","resident","守门人侯嬴 · 屠者朱亥","魏无忌曾亲往相见",at("守门人侯嬴",27600)),
      ],sources:[prince,tongjian,weiSite,handanSite,yeSite,maps],
    }),
    shot({
      phase:"action",heading:"兵符到了邺，晋鄙为何不肯交兵",when:"约前257年 · 魏军在邺",
      area:"大梁 → 邺",map:"qin-before",sites:["daliang","ye","handan"],lensSpan:6.5,
      caption:"大梁、邺为区域约位 · 虚线只表示大致方向",
      opening:"这一幕看两头。大梁的兵符出了魏宫，邺的晋鄙仍在等魏王的命令。",
      spoken:[
        say("侯嬴出了主意。照《史记》说，魏王身边的如姬曾受魏无忌帮助。这一次，是她从魏宫取出了调兵的兵符。"),
        say("朱亥和魏无忌从大梁北上，到邺去接兵。晋鄙核过兵符，仍觉得军队的重任不能就这样交给一辆车来的人。"),
        say("晋鄙没答应，朱亥杀了他。魏无忌接管军队。想救邯郸的人得到了兵，但奉原命守在邺的将领没能活着回去。","resolution"),
      ],
      stageBeats:[beat("tally","如姬取出兵符","侯嬴出主意"),beat("to-camp","魏无忌与朱亥赴邺","兵符相合，晋鄙仍疑"),beat("take-command","晋鄙遇害","魏无忌接管军队")],
      actions:[
        light(["daliang"]),
        focus("daliang","tally","tablet","如姬取出兵符","兵符是调兵的凭证",at("取出了调兵的兵符",10300),"message"),
        route([["daliang","ye"]],"to-camp","北上 · 到邺接兵",at("从大梁北上",13900),"planned","party"),
        light(["ye"],at("到邺去接兵",15100)),
        focus("ye","to-camp","official","晋鄙 · 奉命驻军的魏将","核过兵符，仍有疑虑",at("晋鄙核过兵符",16900)),
        focus("ye","take-command","fort","魏军改由魏无忌领兵","晋鄙遇害",at("魏无忌接管军队",28900),"blocked"),
      ],sources:[prince,tongjian,weiSite,yeSite],
    }),
    shot({
      phase:"aftermath",heading:"邯郸解围，留下来与回去的人",when:"前257年 · 据《资治通鉴》编年",
      area:"魏地邺 → 赵都邯郸 · 楚来援",map:"qin-before",
      sites:["ye","handan","daliang","chu"],lensSpan:8.8,
      caption:"邺至邯郸画行进方向 · 楚只标南方来援，路线未实定",
      opening:"接兵以后，魏军才从邺继续向北。楚也派出了援军。",
      spoken:[
        say("《史记》记魏无忌整队时，让父子同在军中的父亲回家，兄弟都来当兵的哥哥回家，家中独子也可以回去奉养老人。"),
        say("魏军从邺继续北上救赵。楚国也派了春申君来援。秦军退去，邯郸解围。"),
        say("侯嬴年老，没能同行。《史记》写他在约定的日子面向北方自尽。至于朱亥后来去了哪里，这篇列传没有接着记。","resolution"),
        say("魏王为兵符和晋鄙的死发怒。魏无忌让部下领魏军回国，自己和门客留在赵国。","memory"),
      ],
      stageBeats:[beat("soldier-homes","让一部分士卒归家","父、兄或独子"),beat("relief","魏军北上 · 楚也来援","秦军撤去，邯郸解围"),beat("farewell","侯嬴没有同行","朱亥下落未详 · 魏军还国")],
      actions:[
        light(["ye","handan"]),
        focus("ye","soldier-homes","resident","魏军中有人可以回家","列传记录了哪些人获准归养",at("让父子同在军中",4100)),
        {type:"route",rings:["handan"],tone:"march",...at("魏军从邺",12700),until:"邯郸解围",untilAt:20100},
        route([["ye","handan"]],"relief","北上 · 魏军援赵",at("魏军从邺",12700),"supply"),
        light(["chu"],at("楚国也派了春申君",15500)),
        focus("handan","relief","fort","邯郸解围","魏、楚都出兵来援",at("邯郸解围",20100),"geography"),
        light(["daliang"],at("侯嬴年老",21600)),
        focus("daliang","farewell","resident","侯嬴 · 没有同行","《史记》写他面北自尽",at("侯嬴年老",21600),"memory"),
        route([["handan","ye","daliang"]],"farewell","南返 · 魏军归国",at("领魏军回国",36900),"planned"),
      ],sources:[prince,tongjian,yeSite,handanSite,weiSite],
    }),
    shot({
      phase:"aftermath",heading:"司马迁后来去大梁找过夷门",when:"汉代史传 · 唐诗 · 明代议论",
      area:"晋阳、邯郸、大梁 · 后世读到的故事",map:"qin-before",
      sites:["jinyang","daliang","handan","qin"],lensSpan:11.0,
      caption:"古地名作后世文字的参照 · 底图为约前250年列国",
      opening:"地图回到三个地名。后世的史家、诗人和文章作者留下了不同的问法。",
      relatedStories:[{id:"emotion-exp-shang-yang",label:"接着看 · 商鞅变法"}],
      spoken:[
        say("后来，司马迁经过大梁故地，还打听过夷门在哪里。唐代王维写《夷门歌》，把守门人和屠者写进诗里。","memory"),
        say("明代方孝孺又读豫让，提出另一个问题。智伯还活着，还能改变决定时，豫让有没有机会劝他不要逼人交地？","memory"),
        say("这篇从晋阳讲到邯郸，走过了将近两百年。接下来把时间拨回战国中期，再往西看秦国怎样任用商鞅。","resolution"),
      ],
      stageBeats:[beat("yimen-legacy","大梁夷门","司马迁寻访，王维写诗"),beat("fang-essay","方孝孺读豫让","能不能在智伯败亡前进谏"),beat("back-to-qin","回到战国中期","向西去秦国")],
      actions:[
        light(["daliang","handan"]),
        focus("daliang","yimen-legacy","book","司马迁寻访大梁夷门","唐代王维又写《夷门歌》",at("打听过夷门在哪里",4650),"memory"),
        light(["jinyang"],at("明代方孝孺",11400)),
        focus("jinyang","fang-essay","book","方孝孺《豫让论》","智伯在世时，能不能去劝他",at("另一个问题",14200),"memory"),
        light(["qin"],at("再往西看秦国",30400)),
        guidance("下一篇时间拨回战国中期，地图转到西边的秦。",at("再往西看秦国",30400)),
      ],sources:[assassins,prince,fang,wang,weiSite],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
