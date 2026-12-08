import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";
import {wuzhangAnchor} from "./wuzhangyuan-episode.mjs";

export const caoZhiId = "emotion-v4-cao-zhi";
export const caoZhiTitle = "曹植 · 没能一道归藩";

const wei = ["《三国志》卷二·文帝纪","https://zh.wikisource.org/zh-hans/三國志/卷02"];
const biographies = ["《三国志》卷十九·曹彰、曹植传及裴注","https://zh.wikisource.org/zh-hans/三國志/卷19"];
const caoBiao = ["《三国志》卷二十·曹彪传","https://zh.wikisource.org/zh-hans/三國志/卷20#楚王彪"];
const poem = ["曹植《赠白马王彪》并序","https://zh.wikisource.org/zh-hans/贈白馬王彪"];
const anecdotes = ["《世说新语·尤悔》","https://zh.wikisource.org/zh-hans/世說新語/尤悔"];
const literary = ["李景华《〈赠白马王彪〉评析》","https://www.edb.gov.hk/attachment/tc/curriculum-development/kla/chi-edu/resources/lit/11_3688.pdf"];
const luoyangHistory = ["洛阳市洛龙区·不可移动文物遗存名录","https://www.luolong.gov.cn/ueditor/upload/file/20231228/1703733236262006382.pdf#page=1"];
const burial = ["《山东省志·文物志》·曹植墓","https://shandong-chorography.org/database/g0/section/61/article/16/"];
const zhuge = ["《三国志》卷三十五·诸葛亮传","https://zh.wikisource.org/zh-hans/三國志/卷35"];
const wuzhang = ["诸葛亮《与步骘书》，《水经注》引","https://zh.wikisource.org/zh-hans/與步騭書"];
const shu = ["《三国志》卷三十二·先主传","https://zh.wikisource.org/zh-hans/三國志/卷32"];
const wu = ["《三国志》卷四十七·吴主传","https://zh.wikisource.org/zh-hans/三國志/卷47"];

const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
const places = {
  luoyang:place("洛阳 · 汉魏故城一带",[112.645,34.722],luoyangHistory,"曹魏都城。曹彰在京城的馆舍去世，史书没有交代馆舍的确切位置。","left"),
  chengdu:place("成都 · 蜀汉都城",[104.07,30.66],shu,"221年刘备称帝。223年刘备去世，刘禅继位。","right"),
  jiangling:place("江陵 · 孙权控制的长江中游据点",[112.23,30.33],wu,"219年吕蒙取江陵。曹植入朝这一年，江陵已经归孙权控制。","left"),
  shouyang:place("首阳 · 洛阳以东的诗中地名",[112.765,34.76],literary,"按诗中东行方向标偃师首阳山一带。诗里的地名可供定位，宿点和过河处未详。","right"),
  river:place("伊洛 · 诗中的两条水",[112.795,34.681],poem,"图点只标伊水、洛水相会一带，诗没有明确渡口。","right"),
  east:place("东行 · 方向示意",[114.05,34.81],poem,"箭头只指洛阳向东归去的方向，终点只是示意，不代表两位宗室的封地或某一座驿舍。","right"),
  yushan:place("鱼山 · 今山东东阿",[116.182,36.226],burial,"鱼山西麓今天有曹植墓。此图标鱼山一带。","left"),
  hanzhong:place("汉中 · 蜀汉北面的门户",[107.03,33.07],zhuge,"234年诸葛亮由斜谷北出。此处标出汉中、秦岭与关中的相对位置。","right"),
  wuzhang:place("五丈原 · 渭水南岸",wuzhangAnchor,wuzhang,"234年诸葛亮在此驻军。下篇从秦岭、渭水读魏蜀战线。","left"),
};
const factions = [{id:"cao",name:"魏 · 北方"},{id:"shu",name:"蜀汉 · 巴蜀"},{id:"wu",name:"孙权 · 江东"}];
const frame = {map:"three-kingdoms",mapLayout:"cao-zhi-return",factions,eraLabel:"三国 · 曹魏"};
const nationwide = [99.2,22.7,126.5,41.9];
const capital = [108.1,31.1,118.1,39.3];
const go = (name,bounds,start) => ({id:caoZhiId+"-"+name,bounds,start});
const control = (cue,place,owner,label) => ({type:"city-control",cue,place,owner,label});
const sides = (cue,...parties) => ({type:"faction-focus",cue,parties});
const clear = cue => ({type:"focus-clear",cue});
const chain = (cue,rows,active,place="luoyang") => ({type:"person-chain",cue,place,rows,active});
const clearChain = cue => ({type:"person-chain-clear",cue});
const route = (cue,path,direction,tone,traveler,until) => (
  {type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs:4700,until,approximate:true,arrow:true,compact:true,priorityLabel:true}
);
const family = [
  {name:"曹彰",event:"兄长 · 任城王",symbol:"soldier"},
  {name:"曹植",event:"写诗的兄弟",symbol:"book"},
  {name:"曹彪",event:"同父异母的弟弟",symbol:"person"},
];
const preservation = [
  {name:"魏明帝",event:"诏录一百多篇",symbol:"tablet"},
  {name:"裴松之",event:"在注中引入赠诗",symbol:"book"},
  {name:"文选",event:"收入赠诗与诗序",symbol:"book"},
];
const witnesses = [
  {name:"史传",event:"记在洛阳馆舍去世",symbol:"book"},
  {name:"裴注",event:"引不同的旧说",symbol:"tablet"},
  {name:"笔记",event:"毒枣说尚无确证",symbol:"book"},
];

export function caoZhiEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:go("opening",nationwide,[112.3,29.1,1.04]),
      heading:"江陵归了孙权，镜头向北到曹魏的洛阳",
      when:"219年 → 223年 · 三国初年",area:"江陵往北是洛阳，西南是成都",
      caption:"疆域取250年例，旁白从219年讲起",sites:["jiangling","luoyang","chengdu"],
      opening:"江陵在长江中游，洛阳在北，成都在西南。",
      spoken:[
        say("上一回，江陵从刘备一方转到孙权手里。沿地图往北看洛阳。二百二十年，曹操的儿子曹丕代汉建魏，北方大部成了魏的根基。","context"),
        say("往西南看成都。次年刘备在成都称帝，史称蜀汉。江陵在孙权手里，他在长江中下游立足。二百二十三年讲到曹植时，孙权已经称吴王，要到二百二十九年才称帝。"),
        say("地图的疆域色块用的是二百五十年例，可以看出三方的大体方位。我们的故事留在二百二十三年。那年，曹操的三个儿子来到洛阳朝见，其中一人再也没能回去。","question"),
      ],
      actions:[
        control("江陵从刘备一方","jiangling","wu","江陵 · 孙权"),
        sides("江陵从刘备一方","wu"),
        control("沿地图往北看洛阳","luoyang","cao","洛阳 · 魏都"),
        sides("曹丕代汉建魏","cao"),
        route("沿地图往北看洛阳",["jiangling","luoyang"],"视线向北 · 江陵到洛阳","cao-support",null,"往西南看成都"),
        control("往西南看成都","chengdu","shu","成都 · 蜀汉"),
        sides("往西南看成都","shu"),
        sides("他在长江中下游立足","wu"),
        sides("三方的大体方位","cao","shu","wu"),
        callout("我们的故事留在二百二十三年","色块取250年例，故事发生在223年。现在留在曹魏都城洛阳。"),
        sides("三个儿子来到洛阳朝见","cao"),
      ],
      sources:[wei,shu,wu,poem,luoyangHistory],
    },
    {
      ...frame,phase:"action",regionalCamera:go("family",capital,[112.7,33.9,1.59]),
      heading:"到洛阳朝见的三兄弟，曹彰没能回来",
      when:"223年 · 黄初四年五月",area:"洛阳 · 天子与三位宗室兄弟",
      caption:"洛阳 · 三兄弟朝见曹丕",sites:["luoyang"],
      opening:"曹丕是皇帝，曹彰、曹植、曹彪都是他的弟弟。",
      spoken:[
        say("诗序记的是魏历五月。到洛阳的是曹操的三个儿子。曹彰是哥哥，打过仗，封任城王。写诗的曹植和曹彰同母。曹彪是他们同父异母的弟弟。哥哥曹丕这时是魏的皇帝。","context"),
        say("入朝之后，曹彰在洛阳的馆舍去世。《三国志》本传写他因病去世，裴松之的注又引了突然去世的说法。后来《世说新语》有曹丕用毒枣害他的故事，死因仍缺少确证。"),
        say("曹植能确定的，是兄长留在洛阳。等到魏历七月要回封地时，来时三个人，归程只剩曹植和曹彪。","resolution"),
      ],
      actions:[
        sides("魏历五月","cao"),
        control("到洛阳的是曹操的三个儿子","luoyang","cao","洛阳 · 兄弟入朝"),
        chain("曹彰是哥哥",family,0),
        chain("写诗的曹植",family,1),
        chain("曹彪是他们",family,2),
        clearChain("曹彰在洛阳的馆舍去世"),
        control("曹彰在洛阳的馆舍去世","luoyang","cao","洛阳 · 曹彰去世"),
        chain("《三国志》本传",witnesses,0),
        chain("裴松之的注",witnesses,1),
        chain("《世说新语》",witnesses,2),
        clearChain("要回封地时"),
        callout("归程只剩曹植和曹彪","曹彰留在洛阳。接着看曹植、曹彪怎样东归。"),
      ],
      sources:[biographies,caoBiao,poem,anecdotes],
    },
    {
      ...frame,phase:"action",regionalCamera:go("separate",capital,[113.00,34.04,1.60]),
      heading:"两人都往东走，却不能住在同一处",
      when:"223年 · 黄初四年七月",area:"洛阳 → 东行 · 住处分开",
      caption:"东归方向示意 · 分宿地点未详",sites:["luoyang","east"],
      opening:"归藩就是回到各自的封地。小图只画同宿被拒。",
      spoken:[
        say("曹植和曹彪都要离开洛阳，回各自受封的地方，这叫归藩。他们本想同路往东，路上有机会说说话。《魏氏春秋》记，监督诸侯王的使者没有答应。","context"),
        say("曹植在诗序里把这条管束写得很具体。负责此事的官员要两兄弟在路上各自住宿。路还是朝东去，夜里却不能宿在同一处。具体哪天分开、各在哪儿过夜，记载没有说。"),
        say("诗题叫《赠白马王彪》。曹彪本传后来才记他封到白马，所以这一幕只标他和曹植往东走，不把白马画成这趟路确定的终点。曹植能留下来的，是给弟弟的一首送别诗。","resolution"),
      ],
      actions:[
        sides("曹植和曹彪都要离开洛阳","cao"),
        control("曹植和曹彪都要离开洛阳","luoyang","cao","洛阳 · 东归起点"),
        route("他们本想同路往东",["luoyang","east"],"曹植、曹彪 · 向东归","cao-support","party","负责此事的官员"),
        callout("监督诸侯王的使者没有答应","同行被拒。接着看诗序所记的住宿规矩。"),
        {type:"split-lodging",cue:"要两兄弟在路上各自住宿",place:"east"},
        callout("具体哪天分开","分宿是诗序所记，图里的屋子不代表真实驿舍。"),
        callout("不把白马画成这趟路确定的终点","曹彪本传和诗序称号有出入，地图仅示东行。"),
      ],
      sources:[biographies,caoBiao,poem,literary],
    },
    {
      ...frame,phase:"action",regionalCamera:go("poem",[110.8,33.2,115.25,36.7],[112.95,34.32,1.19]),
      heading:"首阳、伊洛和风雨，都是诗中那段归路",
      when:"223年 · 《赠白马王彪》",area:"洛阳东面 · 首阳、伊水、洛水",
      caption:"诗中地望 · 过河处与行程未详",sites:["luoyang","shouyang","river"],
      opening:"依诗句认地名和东行方向，虚线不还原道路。",
      spoken:[
        say("诗从清晨离洛阳写起。到傍晚，曹植写自己经过首阳。再看地图上的伊水和洛水。诗里说水很深，想过河没有桥，就坐船过水。这些是他写在诗里的归路，渡口没有留下确切位置。","context"),
        say("诗接着写大雨、泥路和走不动的马。写到最想相伴的那个人，偏偏要分开。曹植还想起曹彰，兄长的灵柩还留在京师。诗里有伤心，也有一句写给活着的弟弟的话。"),
        say(quote.text,"quote"),
        say("隔得远，情分也还能在。到诗的最后，他还是收泪上路。诗传了下来，我们从里头还能听见，一个人怎样把没有说完的话留给兄弟。","resolution"),
      ],
      actions:[
        sides("诗从清晨离洛阳写起","cao"),
        control("诗从清晨离洛阳写起","luoyang","cao","洛阳 · 清晨出发"),
        point("自己经过首阳","shouyang"),
        route("自己经过首阳",["luoyang","shouyang"],"诗中东行 · 过首阳","cao-support","person","再看地图上的伊水"),
        point("再看地图上的伊水","river"),
        focus("想过河没有桥","river","water","曹植诗中 · 水深，乘船渡过","伊洛一带仅作方位参照，渡口未详","envoy"),
        clear("诗接着写大雨"),
        focus("诗接着写大雨","shouyang","book","诗中归途 · 雨、泥路与疲马","位置标首阳一带，雨中行止无确址","ink"),
        clear("曹植还想起曹彰"),
        callout("兄长的灵柩还留在京师","曹植写弟弟也写哥哥，灵柩和送别在同一首诗里。"),
        original(quote,"隔得远，情分也还能在"),
      ],
      sources:[poem,biographies,literary],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("fates",[109.0,28.9,121.6,39.35],[114.27,33.6,1.27]),
      heading:"曹植仍想为朝廷做事，后来谁整理了他的诗文",
      when:"232年 · 曹植去世；景初年间整理作品",area:"曹魏 · 请用的表章、曹植诗文",
      caption:"曹植后来多次改封 · 不画迁徙全程",sites:["luoyang","yushan"],
      opening:"把三件事分开看：曹植求任、死后整理诗文、曹彪的结局。",
      spoken:[
        say("曹植后来还几次给魏明帝上书，想领一份实际的差事，为朝廷做事。封地屡有变动。二百三十二年，他在陈王任上去世。今天在山东东阿鱼山，还能找到他的墓。","context"),
        say("魏明帝后来下诏，让人收录曹植写过的诗、赋等一百多篇。陈寿把他的生平写进《三国志》，裴松之又引旧书补入赠别诗。南朝的《文选》也收了这首诗和它的小序。"),
        say("另一个弟弟曹彪后来封了楚王。曹植去世十九年后，王凌等人谋立曹彪。事败，曹彪被迫自尽。他的妻子和孩子被降为平民，迁往平原。二百二十三年那次分别以后，两人还有没有重逢，史书没有交代。","resolution"),
      ],
      actions:[
        sides("曹植后来还几次给魏明帝上书","cao"),
        control("给魏明帝上书","luoyang","cao","洛阳 · 请求任事"),
        focus("想领一份实际的差事","luoyang","letter","曹植上书 → 魏明帝","本传保存了请任事的表章","envoy"),
        clear("今天在山东东阿鱼山"),
        point("今天在山东东阿鱼山","yushan"),
        callout("还能找到他的墓","曹植墓在今山东东阿鱼山西麓。"),
        chain("让人收录曹植写过",preservation,0),
        chain("裴松之又引旧书",preservation,1),
        chain("南朝的《文选》",preservation,2),
        clearChain("另一个弟弟曹彪"),
        callout("他的妻子和孩子","251年，曹彪自尽。妻儿被降为平民，迁往平原。"),
      ],
      sources:[biographies,caoBiao,poem,burial],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("handoff",[101.2,27.7,117.8,39.0],[110.3,31.6,1.31]),
      heading:"把时间拨回234年，沿秦岭去五丈原",
      when:"234年 · 从洛阳转向渭水",area:"汉中以北 · 秦岭与渭水南岸",
      caption:"234年 · 进入下一篇五丈原",sites:["luoyang","hanzhong","wuzhang"],
      opening:"曹植篇到此收束。下篇转回较早的234年。",
      spoken:[
        say("在曹植留下的诗里，洛阳是一场分别的起点。现在把时间拨回二百三十四年，曹植去世两年后。地图从洛阳向西，移到横在汉中和关中之间的秦岭。","memory"),
        say("蜀汉的诸葛亮从斜谷北出，来到渭水南岸的五丈原。那次北伐，他没能再回成都。下一篇跟着这段路，看军队后来怎么撤，留下的人又怎样接着守。","question"),
      ],
      actions:[
        sides("洛阳是一场分别的起点","cao"),
        control("洛阳是一场分别的起点","luoyang","cao","洛阳 · 魏都"),
        point("横在汉中和关中之间的秦岭","hanzhong"),
        sides("诸葛亮从斜谷北出","shu","cao"),
        route("诸葛亮从斜谷北出",["hanzhong","wuzhang"],"诸葛亮 · 越秦岭向北","envoy","column"),
        control("渭水南岸的五丈原","wuzhang","shu","五丈原 · 蜀军驻地"),
        callout("看军队后来怎么撤","下一篇跟着诸葛亮的北伐走到五丈原，接着讲撤军与留守。"),
      ],
      relatedStories:[link("guard-ancient-wuzhangyuan","五丈原 · 北伐之后")],
      sources:[poem,zhuge,wuzhang],
    },
  ],{shortLabels:true});
}
