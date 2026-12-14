import {xuchang} from "./bao-chu-episode.mjs";
import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const guoZhouId = "emotion-exp-zhouyu-guojia";
export const guoZhouTitle = "郭嘉与周瑜 · 谁接着走";
const guo = ["《三国志》卷十四·郭嘉传","https://zh.wikisource.org/zh-hans/三國志/卷14#郭嘉"];
const zhou = ["《三国志》卷五十四·周瑜传","https://zh.wikisource.org/zh-hans/三國志/卷54#周瑜"];
const lu = ["《三国志》卷五十四·鲁肃传","https://zh.wikisource.org/zh-hans/三國志/卷54#魯肅"];
const tong = ["《资治通鉴》卷六十六·建安十五年","https://zh.wikisource.org/zh-hans/資治通鑑_(胡三省音注)/卷066"];
const tian = ["《三国志》卷十一·田畴传","https://zh.wikisource.org/zh-hans/三國志/卷11#田畴"];
const xiong = ["河北省文化和旅游厅·汉易县","https://whly.hebei.gov.cn/c/2023-10-26/574329.html"];
const liuchengSite = ["辽宁日报·柳城遗址考古","https://news.lnd.com.cn/system/2026/07/17/030567024.shtml"];
const baqiuNote = ["《临江府志》卷十六·两处巴丘辨","https://www.shidianguji.com/book/NA02582/chapter/1m6j9b7jc6gc2"];
const novel = ["《三国演义》第四十六回·用苦肉计黄盖受刑","https://zh.wikisource.org/zh-hans/三國演義/第046回"];
const cai = ["《后汉书》卷八十四·蔡琰传","https://zh.wikisource.org/zh-hans/後漢書/卷84#蔡文姬"];
const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
export const chenliu = place("陈留 · 今开封东南一带",[114.48,34.67],cai,"蔡琰的籍贯线索。篇末用作下一篇的定位，赎归年月和入境路线另讲。","above");
const places = {
  xuchang,
  yi:place("易 · 今河北雄县一带",[116.10,39.01],xiong,"郭嘉随行到易。此处用两汉易县大致地望示行军停点。","left"),
  yanshan:place("燕山山路 · 卢龙方向示意",[118.45,40.50],tian,"滨海大路积水。取燕山中段示改走卢龙古道的方向，不定位具体塞口。","left"),
  liucheng:place("柳城 · 辽宁朝阳一带",[120.45,41.58],liuchengSite,"北征目的地方向，今辽西朝阳一带。郭嘉确切病逝地点不可据此确定。","left"),
  hebei:place("河北 · 曹操已控制",[115.23,37.27],guo,"这里泛指黄河以北袁氏旧地，并非今天的河北省界。","left"),
  wuhuan:place("辽西乌桓 · 蹋顿所部",[120.8,42.8],guo,"此处标辽西乌桓的活动方向和袁氏兄弟退往的区域，不重绘势力边界。","left"),
  xiangyang:place("襄阳 · 今湖北襄阳一带",[112.14,32.05],zhou,"汉水沿线重镇。刘琮降曹后，襄阳一带进入曹军控制。","left"),
  xiakou:place("夏口 · 武汉一带",[114.31,30.60],zhou,"刘备在曹军南下后进驻夏口，为联合抗曹的据点。图上只取大致地望。","right"),
  chibi:place("赤壁 · 约位",[113.63,29.88],zhou,"取长江中游传统地望，具体战场仍有其他说法。","right"),
  jiangling:place("江陵 · 今荆州一带",[112.23,30.33],zhou,"南郡治所和长江要地。曹仁退去后，周瑜驻江陵。","left"),
  jing:place("京口 · 今江苏镇江",[119.42,32.19],tong,"这里是周瑜向孙权提出西取益州的地点。书中称为京。","left"),
  jiangdong:place("江东 · 孙权辖地",[119.1,30.55],zhou,"长江下游孙权所据核心。从这里向上游为赤壁、江陵。","left"),
  gongan:place("公安 · 今湖北公安一带",[112.23,30.06],zhou,"赤壁之后，刘备以荆州牧身份驻公安。与周瑜所驻的江陵相近。","right"),
  chengdu:place("益州 · 刘璋据成都",[104.07,30.66],zhou,"周瑜提出的取蜀目标。孙权同意筹备，周瑜还未出征即在途中病逝。","right"),
  baqiu:place("巴丘 · 裴注指今岳阳一带",[113.12,29.36],baqiuNote,"裴松之据还江陵的方向推作巴陵。另一处同名巴丘在古庐陵郡，此点为较通行的地望。","left"),
  wuhu:place("芜湖 · 今安徽芜湖一带",[118.36,31.34],zhou,"周瑜的灵柩将回吴地时，孙权亲到芜湖迎接。","left"),
  lukou:place("陆口 · 今嘉鱼一带",[113.71,29.96],tong,"鲁肃先接管周瑜所部，后来移屯到长江边的陆口。这是大致地望。","right"),
  chenliu,
};
const backdrop = {map:"han-breakup",mapLayout:"guo-zhou-handover"};
const riverMap = {...backdrop,map:"red-cliffs-geography",segment:0};
const north = [101,27.6,127.8,47.4];
const river = [102,24.55,124.4,36.9];
const camera = (phase,bounds,start) => ({id:guoZhouId+"-"+phase,bounds,start});
const reference = (key,name) => ({place:key,name,idleLabel:name,pointOnly:true});
const northernContext = {
  labelsOnly:true,replaceTerritories:true,territories:{},region:[111,33,123,43],
  locatorOverview:"中原、河北与辽西",
  references:[reference("hebei","曹操 · 河北"),reference("wuhuan","辽西 · 乌桓")],
};
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const clear = cue => ({type:"focus-clear",cue});
const route = (cue,path,direction,tone,traveler,travelMs,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs,until,approximate:true,arrow:true,compact:true,
});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const clearChain = cue => ({type:"person-chain-clear",cue});
const replacements = [
  {name:"周瑜",event:"临终荐鲁肃接任",symbol:"letter"},
  {name:"鲁肃",event:"接领周瑜所部",symbol:"soldier"},
  {name:"程普",event:"出任南郡太守",symbol:"official"},
];

export function guoZhouEpisode(quote) {
  return episode(places,[
    {
      ...backdrop,physical_map:true,contextMap:northernContext,
      phase:"opening",regionalCamera:camera("north",north,[114.2,35.7,1.1]),
      heading:"从许向北看，曹操为什么还要走一趟辽西",
      when:"207年 · 建安十二年",area:"许 · 河北 · 辽西柳城",
      caption:"只标北方各方所在 · 正式疆界未定",sites:["xuchang","hebei","wuhuan","liucheng"],
      opening:"接鲍出篇末的许。曹操有了河北，袁绍的儿子仍在东北方向。",
      spoken:[
        say("从鲍出篇末的许往北看。到了建安十二年，曹操已打败袁绍父子在河北的大部分势力。袁绍的儿子袁尚、袁熙退到东北，投靠了辽西的乌桓。朝廷还在许。","context"),
        say("乌桓是北方的族群，当时有几支分居在辽西等地。袁家兄弟投靠的是辽西乌桓首领蹋顿。辽西柳城在今天辽宁朝阳一带。郭嘉是曹操身边出谋划策的人，他主张继续北上。"),
        say("有人担心，兵马往北走以后，南边的刘备会从荆州打到许。郭嘉判断，主持荆州的刘表不会放心让刘备独自领兵北上。如果此时不去辽西，袁家兄弟仍可能借乌桓的兵力回到河北。曹操听了他的意见。","question"),
      ],
      actions:[
        point("鲍出篇末的许","xuchang"),
        focus("袁绍父子在河北","hebei","official","曹操掌握河北大部","史书在这里说的河北，泛指黄河以北的袁氏旧地","ink"),
        clear("投靠了辽西的乌桓"),
        view("投靠了辽西的乌桓","离开中原向东北，辽西柳城位于燕山以东。",[116.65,37.05,1.02]),
        point("辽西柳城在今天辽宁朝阳一带","liucheng"),
        focus("首领蹋顿","wuhuan","rider","乌桓首领蹋顿","袁尚、袁熙退到辽西后投靠乌桓","envoy"),
        focus("郭嘉是曹操身边","xuchang","person","郭嘉 · 曹操的谋士","朝廷在许。郭嘉主张把军队继续派往东北","ink"),
        clear("南边的刘备"),
        point("刘备会从荆州打到许","xiangyang"),
        callout("刘备会从荆州打到许","许的北面是河北、辽西方向，向南过汉水是刘表镇守的荆州。"),
      ],
      sources:[guo,liuchengSite,zhou],
    },
    {
      ...backdrop,physical_map:true,contextMap:northernContext,
      phase:"action",regionalCamera:camera("expedition",north,[118.2,38.28,1.28]),
      heading:"到易改走北路，胜了却在归途中病重",
      when:"207年 · 北征与归途",area:"易一带 → 辽西柳城 → 返关内",
      caption:"往返虚线只示走向 · 郭嘉病逝确址未详",sites:["yi","yanshan","liucheng"],
      opening:"先看易与柳城两端。军队返回时，画面在路上停住，不设郭嘉病逝地。",
      spoken:[
        say("北征的队伍走到易，在今天河北雄县一带。夏天雨水多，滨海一带难走。熟悉当地的田畴自请带路，曹军改由卢龙一带绕向东北。郭嘉也在这支队伍里。","context"),
        say("曹军到辽西击败乌桓。回师离开柳城，郭嘉的病势越来越重。曹操接连派人问病。史书没有留下郭嘉断气的确切地点，地图这里只让军队从柳城转向关内。"),
        say("郭嘉去世，曹操亲自吊唁，说本来想让这个年轻人接手自己身后的事。《郭嘉传》记下曹操对他的这句话。","resolution"),
        say(quote.text,"quote"),
        say("曹操后来上表给郭嘉增加封邑，由儿子郭奕承袭。至于原本打算托付的大事，传记在这里没有写谁接替。","memory"),
      ],
      actions:[
        point("北征的队伍走到易","yi"),
        point("由卢龙一带绕向东北","yanshan","liucheng"),
        route("由卢龙一带绕向东北",["yi","yanshan","liucheng"],"北征 · 向东北","army","column",5500,"回师离开柳城"),
        callout("田畴自请带路","田畴熟悉燕山一带，出面给曹军引路。虚线连已知节点，未逐段复原。"),
        route("回师离开柳城",["liucheng","yi"],"回师 · 往西南","withdraw","column",5200),
        callout("曹操接连派人问病","郭嘉在归途中病重。柳城是回师起点，传记未留下他的确切卒地。"),
        original(quote,"曹操后来上表"),
        callout("由儿子郭奕承袭","郭奕接的是家族的封爵。曹操说过的军国重托，并未在此指定继任者。"),
      ],
      sources:[guo,tian,xiong,liuchengSite],
    },
    {
      ...riverMap,phase:"action",regionalCamera:camera("chibi",river,[114.5,29.3,1.28]),
      heading:"隔一年，曹操南下到荆州，江东要不要迎降",
      when:"208年 · 赤壁前后",area:"襄阳 · 夏口 · 赤壁 · 江东",
      caption:"015赤壁分镜 · 各方核心与战区示意",sites:["xiangyang","xiakou","chibi","jiangdong"],
      opening:"现在换到208年长江中游。先看刘琮所在的荆州、刘备所在的夏口和孙权所在的江东。",
      spoken:[
        say("郭嘉去世的次年，曹操南下荆州。刘表已死，儿子刘琮接掌荆州不久就向曹操投降。刘备退到夏口一带。向东沿着长江看，江东是孙权的根基。","context"),
        say("曹军来了，孙权属下有人主张迎降。鲁肃劝他抵抗。周瑜看的是远来军队疲惫、多有疾病，江东也有船和兵可以用。孙权最后派周瑜、程普等率军，与刘备合力迎战。"),
        say("双方遇于赤壁一带。周瑜的部将黄盖提出用火攻，假称投降，帮助击退曹军。后来的《三国演义》在这件事上添了周瑜当众杖打黄盖的苦肉计。","resolution"),
      ],
      actions:[
        point("曹操南下荆州","xiangyang"),
        point("刘备退到夏口一带","xiakou"),
        point("江东是孙权的根基","jiangdong"),
        focus("刘琮接掌荆州","xiangyang","official","刘琮 · 荆州降曹","曹军从北面到荆州，刘备退往夏口方向","army"),
        focus("鲁肃劝他抵抗","jiangdong","official","鲁肃、周瑜 · 支持抵抗","孙权命周瑜、程普等与刘备合力迎战","envoy"),
        clear("双方遇于赤壁一带"),
        point("双方遇于赤壁一带","chibi"),
        route("双方遇于赤壁一带",["xiakou","chibi"],"刘备一线 · 自夏口接近赤壁","envoy","boat",3900,"后来的《三国演义》"),
        focus("黄盖提出用火攻","chibi","boat","黄盖 · 提议火攻","赤壁按长江中游常用地望示意，具体战场仍有讨论","army"),
        callout("后来的《三国演义》","史传写黄盖提议火攻、假降，杖打黄盖的苦肉计见于小说。"),
      ],
      sources:[zhou,lu,novel],
    },
    {
      ...riverMap,phase:"action",regionalCamera:camera("jiangling",river,[111.92,29.6,2.3]),
      heading:"曹操北归，周瑜接着在长江边争江陵",
      when:"208—209年 · 赤壁之后",area:"赤壁 → 长江上游方向江陵 · 南郡",
      caption:"底色参考208年 · 江陵易手单独标注",sites:["chibi","jiangling","gongan"],
      opening:"赤壁只是第一战。沿江向西看江陵，再辨江南的公安。",
      spoken:[
        say("赤壁之后，曹操本人退回北方，留下曹仁守江陵。江陵在赤壁上游，是南郡治所。周瑜和程普又向西，隔着长江与曹仁相持。","context"),
        say("争江陵时，周瑜被流箭伤了右胁。曹仁听说他伤得重，再来挑战。史传记周瑜起身巡视营地，让背后还守着营盘的吏士知道他能继续指挥。后来曹仁退去，周瑜驻进江陵。"),
        say("长江南边的公安，当时驻着刘备。原来合力抗曹的人，如今一方在江陵，一方在公安，都在经营荆州。","resolution"),
      ],
      actions:[
        point("曹操本人退回北方","chibi"),
        point("留下曹仁守江陵","jiangling"),
        focus("留下曹仁守江陵","jiangling","fort","曹仁 · 起初留守江陵","曹操北归后，江陵仍由曹仁守","army"),
        clear("周瑜和程普又向西"),
        route("周瑜和程普又向西",["chibi","jiangling"],"赤壁之后 · 逆江向西","envoy","boat",4600,"后来曹仁退去"),
        focus("周瑜起身巡视营地","jiangling","soldier","周瑜负伤后 · 巡营","史传记他出来鼓舞营中吏士","ink"),
        focus("后来曹仁退去","jiangling","fort","江陵易手 · 周瑜驻军","周瑜领南郡太守，江陵成为他筹划西进的据点","memory"),
        point("公安，当时驻着刘备","gongan"),
        callout("一方在江陵，一方在公安","沿长江辨认两处驻点。江陵在江北，公安在江南。"),
      ],
      sources:[zhou,lu,tong],
    },
    {
      ...riverMap,phase:"action",regionalCamera:camera("west",river,[111.6,29.85,1.30]),
      heading:"从江陵望向蜀地，一条获准却没走成的路",
      when:"210年 · 周瑜提出取蜀",area:"京口议事 · 江陵整军 · 西向益州",
      caption:"虚线为计划方向 · 周瑜未西征",sites:["jing","jiangling","chengdu","xiangyang"],
      opening:"看京口、江陵、益州三个位置。筹备返回和设想中的西征分开画。",
      spoken:[
        say("周瑜从江陵往东，到京口见孙权。此时西边的益州由刘璋控制，曹操仍在北面。周瑜想从长江上游进入蜀地，让孙瑜和他一起出兵。孙瑜是孙权的堂兄。","context"),
        say("他设想先取蜀，再对付汉中张鲁。自己回到东边以后，还想与孙权占住襄阳，牵制曹操。孙权同意了。周瑜要先回江陵收拾行装，西征的箭头到此只是计划。","question"),
      ],
      actions:[
        point("周瑜从江陵往东","jiangling"),
        point("到京口见孙权","jing"),
        route("周瑜从江陵往东",["jiangling","jing"],"赴京口见孙权 · 向东","envoy","boat",4600,"从长江上游进入蜀地"),
        focus("到京口见孙权","jing","official","京口 · 周瑜向孙权陈说取蜀","在今天江苏镇江一带，孙权同意他筹备","envoy"),
        point("益州由刘璋控制","chengdu"),
        clear("从长江上游进入蜀地"),
        route("从长江上游进入蜀地",["jiangling","chengdu"],"拟取益州 · 未成行","planned",null,4800),
        callout("孙瑜是孙权的堂兄","两人名字相近。周瑜是在江陵的将领，孙瑜是拟同往的孙氏宗亲。"),
        point("占住襄阳","xiangyang"),
        callout("西征的箭头到此只是计划","周瑜接下来是回江陵筹备。没有走过这条由江陵通往益州的出征线。"),
      ],
      sources:[zhou,tong],
    },
    {
      ...riverMap,phase:"aftermath",regionalCamera:camera("baqiu",river,[116.15,29.05,1.62]),
      heading:"周瑜止步巴丘，孙权到芜湖迎他",
      when:"210年 · 回江陵途中与身后",area:"京口 → 巴丘一带 · 芜湖迎丧",
      caption:"巴丘依裴注取岳阳一带 · 沿途为示意",sites:["jing","baqiu","wuhu","jiangling"],
      opening:"周瑜西返只到巴丘一带。之后的东向线表示灵柩返吴，孙权在芜湖相迎。",
      spoken:[
        say("周瑜从京口向西，本来要回江陵。他在途中病重，到巴丘去世。裴松之注《三国志》把这里的巴丘辨作后来的巴陵，今天湖南岳阳一带。史书里的另一处巴丘，和这处同名。","context"),
        say("消息传到孙权那里，他换上素服举哀。周瑜的灵柩将回吴地，孙权到芜湖亲自相迎，也出面置办丧事所需。周瑜来不及回江陵筹备，那趟西征也没能成行。","resolution"),
      ],
      actions:[
        point("周瑜从京口向西","jing"),
        point("本来要回江陵","jiangling"),
        point("到巴丘去世","baqiu"),
        route("周瑜从京口向西",["jing","baqiu"],"返江陵途中 · 止于巴丘","withdraw","boat",4700,"周瑜的灵柩将回吴地"),
        focus("今天湖南岳阳一带","baqiu","medical","巴丘 · 依裴松之注定位","用岳阳一带指方向，早年驻过的同名巴丘在别处","blocked"),
        clear("周瑜的灵柩将回吴地"),
        route("周瑜的灵柩将回吴地",["baqiu","wuhu"],"灵柩东返 · 芜湖相迎","memory","boat",4700),
        point("孙权到芜湖亲自相迎","wuhu"),
        focus("孙权到芜湖亲自相迎","wuhu","person","芜湖 · 孙权亲迎灵柩","本传称他穿素服举哀，并供给丧事所需","memory"),
      ],
      sources:[zhou,tong,baqiuNote],
    },
    {
      ...riverMap,phase:"aftermath",regionalCamera:camera("transfer",river,[112.65,29.4,2.1]),
      heading:"接下兵的是鲁肃，接下南郡的是程普",
      when:"210年以后 · 周瑜部伍安排",area:"江陵 → 陆口 · 兵与郡分开交接",
      caption:"交接依《鲁肃传》 · 陆口仅标大致地望",sites:["jiangling","gongan","lukou"],
      opening:"周瑜留下的士卒和他管的郡，并非都交给同一人。讲到谁，点亮哪一行。",
      spoken:[
        say("周瑜病重时，向孙权推荐鲁肃。他说北面还有曹操，刘备就驻在公安，附近百姓还没有归附，需要有人去安抚。","context"),
        say("孙权让鲁肃接管周瑜原来的四千多名士卒，南郡太守一职交给程普。鲁肃先驻江陵，后来沿长江下游移屯陆口。他又主张让刘备在荆州立足，一起抵抗曹操。"),
        say("郭嘉已没能见到赤壁那一战，周瑜也没能亲自往益州。陈寿把他们写在《三国志》不同的传里。北方一篇记曹操怎么追念郭嘉，江东一篇留下孙权迎丧，以及鲁肃后来怎样接兵。","memory"),
      ],
      actions:[
        point("刘备就驻在公安","gongan"),
        point("向孙权推荐鲁肃","jiangling"),
        chain("向孙权推荐鲁肃","jiangling",replacements,0),
        chain("孙权让鲁肃接管","jiangling",replacements,1),
        chain("南郡太守一职交给程普","jiangling",replacements,2),
        clearChain("后来沿长江下游移屯陆口"),
        point("后来沿长江下游移屯陆口","lukou"),
        route("后来沿长江下游移屯陆口",["jiangling","lukou"],"鲁肃所部 · 顺江向东","envoy","boat",3900),
        focus("鲁肃后来怎样接兵","jiangling","book","两篇史传 · 两种托付","郭嘉身后由儿子承爵，周瑜身后有明载的部伍交接","memory"),
      ],
      sources:[guo,zhou,lu,tong],
    },
    {
      ...backdrop,physical_map:true,phase:"aftermath",regionalCamera:camera("next",[104.8,27,121.0,42.0],[113.05,33.56,1.48]),
      heading:"从长江回到中原，接到蔡琰的归途",
      when:"东汉末年 · 蔡琰归年未详",area:"长江中游 → 中原陈留",
      caption:"回看汉末中原 · 此处只标蔡琰籍贯",sites:["jiangling","chenliu"],
      opening:"接下来的蔡琰仍是汉末人。地图只换到她的籍贯一带，赎归的年份和去向留待下一篇。",
      spoken:[
        say("把地图从长江移回中原，找陈留，在今天开封东南一带。蔡琰是这里人。她在汉末兵乱中被掳到南匈奴，后来曹操派人赎她回来。《后汉书》没有写清确切的归年，也录下了她的《悲愤诗》。","memory"),
        say("这次沿地图走的，是一个离乡又归乡的人。回来的时候，她要把孩子留在身后。下一篇从这段分别和她带回来的记忆讲起。","question"),
      ],
      actions:[
        point("从长江移回中原","jiangling"),
        view("找陈留","镜头北移到中原。陈留是蔡琰籍贯，赎归线路暂不落图。",[114.18,33.7,1.78]),
        point("找陈留","chenliu"),
        focus("蔡琰是这里人","chenliu","book","下一篇 · 蔡琰","从陈留认识她的家乡，史书没有记下确切归年","ink"),
      ],
      relatedStories:[link("emotion-horizon-cai-wenji","蔡琰 · 回到故土以后")],
      sources:[cai,guo],
    },
  ],{eraLabel:"东汉末",shortLabels:true});
}
