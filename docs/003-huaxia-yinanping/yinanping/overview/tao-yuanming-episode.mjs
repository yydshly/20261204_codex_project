import {westernJinCharacterArt} from "./character-art.mjs";
import {feishuiTerritories,feishuiMapCredit} from "./feishui-territories.mjs";
import {callout,character,episode,focus,link,original,place as namedPlace,say} from "./pre-qin-episode-tools.mjs";

export const taoId = "emotion-sent-tao-yuanming";
export const taoTitle = "陶渊明辞官 · 从彭泽到家里";

const annals = ["《晋书》卷十 · 晋安帝义熙元年","https://zh.wikisource.org/wiki/晉書/卷010#義熙元年"];
const preface = ["陶渊明《归去来辞并序》· 自述出仕与辞官","https://zh.wikisource.org/zh-hans/歸去來辭並序"];
const song = ["《宋书》卷九十三 · 陶潜传","https://zh.wikisource.org/wiki/宋書/卷93#陶潛"];
const jin = ["《晋书》卷九十四 · 陶潜传","https://zh.wikisource.org/wiki/晉書/卷094#陶潛"];
const fields = ["陶渊明《归园田居》· 邻里往来与荷锄归","https://zh.wikisource.org/wiki/歸園田居"];
const sons = ["陶渊明《与子俨等疏》· 家境与子女","https://zh.wikisource.org/wiki/與子儼等疏"];
const poetry = ["苏辙《子瞻和陶渊明诗集引》· 记苏轼来信","https://zh.wikisource.org/zh/子瞻和陶淵明詩集引"];
const chaisangGazetteer = ["CHGIS 时空地名辞典 · 东晋柴桑县治","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_41145"];
export const oldPengze = {
  coords:[116.232,29.585],
  source:["CHGIS 时空地名辞典 · 东晋彭泽县治","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_41154"],
};
const wuchangGazetteer = ["鄂州市人民政府 · 晋代武昌与今鄂州","https://www.ezhou.gov.cn/zjez/ezrw/ezdm/201601/t20160105_44937.html"];
const place = (name,...args)=>({...namedPlace(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  feishui:place("淝水 · 上一篇",[116.828,32.574],feishuiMapCredit,"寿阳附近战事的定位点，383年前后形势只在开头回顾。","left"),
  jiangling:place("江陵 · 今湖北荆州",[112.23,30.33],annals,"405年，晋安帝由江陵回到都城。","left"),
  jiankang:place("建康 · 东晋都城",[118.78,32.06],annals,"今南京，位于长江下游。","right"),
  chaisang:place("柴桑 · 今九江西南",[115.944,29.642],chaisangGazetteer,"陶渊明是寻阳郡柴桑人。此点取古柴桑县治参照，故居与田地没有定位到具体地块。","left"),
  pengze:place("古彭泽 · 今湖口一带",oldPengze.coords,oldPengze.source,"东晋彭泽县治约在今江西湖口柳德昭一带。陶渊明自述在任八十多天。","right"),
  wuchang:place("古武昌 · 今湖北鄂州",[114.889,30.400],wuchangGazetteer,"陶渊明自序说妹妹在武昌去世。图上只指奔丧所向，行程和是否到达未详。","left"),
  yangtze:place("长江 · 现今水系参照",[116.62,30.13],oldPengze.source,"蓝线取现代水系，用于辨认上下游。","right"),
  lake:place("鄱阳湖口 · 汇入长江",[116.204,29.721],oldPengze.source,"采用今鄱阳湖入江处作方向参照，古今岸线有变化。","right"),
  danzhou:place("儋耳 · 今海南儋州",[109.359,19.737],poetry,"苏轼谪居儋耳时，苏辙谪居海康。","right"),
  haikang:place("海康 · 今广东雷州",[110.093,20.913],poetry,"苏辙在海康记下哥哥来信请他为和陶诗作序。","right"),
  changan:place("长安 · 后秦都城",[108.89,34.31],annals,"下一篇随刘裕北伐回到关中。","left"),
};
const eastJin = {id:"jin",name:"东晋",color:"#21566c"};
const formerQin = {id:"fu-qin",name:"前秦",color:"#993f2d"};
const national = [104,25.3,123.3,38.0];
const middleYangtze = [111.2,27.0,120.45,33.55];
const home = [115.61,29.41,116.56,29.99];
const west = [114.52,28.93,116.65,30.69];
const jinContext = {
  replaceTerritories:true,territories:{},references:[],
  region:middleYangtze,locatorOverview:"东晋 · 长江中下游",
};
const recap = {
  ...jinContext,territories:feishuiTerritories,principal:"jinBattle",
  references:[
    {place:"qinBattle",coords:[111.9,36.55],name:"前秦",color:"#b16348"},
    {place:"jinBattle",coords:[114.5,28.05],name:"东晋",color:"#497e88"},
  ],
};
const frame = {map:"yongjia",mapLayout:"tao-return",physical_map:true,prioritizeCityLabels:true,
  characterArt:westernJinCharacterArt,eraLabel:"东晋 · 十六国",factions:[eastJin],contextMap:jinContext};
const camera = (id,bounds,start)=>({id:taoId+"-"+id,bounds,start});
const city = (cue,place,label)=>({type:"city-control",cue,place,owner:"jin",label});
const view = (cue,position,guidance)=>({...callout(cue,guidance),view:position});
const move = (cue,from,to,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[[from,to]],direction,tone,traveler,until,
  travelMs:3400,approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const river = (cue,bounds=middleYangtze)=>({type:"river-feature",cue,place:"yangtze",river:"Yangtze",bounds,tone:"river"});
const label = (cue,place)=>({type:"light",cue,places:[place],symbol:"label",tone:"river"});

export function taoEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("after-feishui",national,[114.45,32.4,.92]),
      contextMap:recap,factions:[eastJin,formerQin],
      when:"383—405年 · 从淮河转到长江",area:"淝水 · 江陵 · 建康",
      heading:"淝水之后，东晋仍在长江边",
      caption:"开头回看383年战前格局 · 405年只标东晋沿江据点",
      sites:["feishui","jiangling","jiankang","chaisang","pengze"],
      opening:"从上一回的淝水拉到长江，先看东晋的都城和陶渊明生活的地方。",
      spoken:[
        say("上一回，我们停在淮河边的淝水。那一仗以后，前秦渐渐分裂，江南的东晋还在，朝廷仍以长江下游的建康为都。","context"),
        say("二十多年后，桓玄一度夺了皇位，刘裕等人起兵。四百零五年，晋安帝复位，从江陵回到建康。陶渊明说，风波还没平息，他怕到太远的地方做官。"),
        say("顺着地图找回长江中游。今九江西南是古柴桑，陶渊明的家乡。再往东，过了鄱阳湖入江的地方，就到古彭泽一带。它的县治在今天的江西湖口。","resolution"),
      ],
      actions:[
        {type:"city-control",cue:"淮河边的淝水",place:"feishui",owner:"fu-qin",label:"淝水 · 上一篇"},
        {type:"territory-context",cue:"前秦渐渐分裂",places:[],caption:"回看结束 · 只标东晋沿江据点"},
        {type:"faction-focus",cue:"前秦渐渐分裂",parties:["jin"]},
        river("朝廷仍以长江下游"),
        city("长江下游的建康","jiankang","建康 · 东晋都城"),
        city("从江陵回到建康","jiangling","江陵 · 晋安帝返都前所在"),
        move("从江陵回到建康","jiangling","jiankang","晋安帝 · 向东返建康","envoy","party","顺着地图找回长江中游"),
        character("晋安帝复位","jiankang","晋安帝","emperor","复位后返回建康","陶渊明说"),
        view("顺着地图找回长江中游",[116.14,29.48,2.45],"把视线移到鄱阳湖口。柴桑在西边，古彭泽在东南。"),
        city("今九江西南是古柴桑","chaisang","柴桑 · 陶渊明家乡"),
        label("鄱阳湖入江的地方","lake"),
        city("就到古彭泽一带","pengze","古彭泽 · 今湖口一带"),
      ],
      sources:[annals,preface,chaisangGazetteer,oldPengze.source,feishuiMapCredit],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("take-office",home,[116.03,29.63,1.02]),
      when:"405年 · 从柴桑到古彭泽",area:"柴桑 · 鄱阳湖口 · 古彭泽",
      heading:"家里缺粮，他为什么选了彭泽",
      caption:"本人自序 · 两地之间的虚线只标方向",
      sites:["chaisang","lake","pengze"],
      opening:"两地当时同在寻阳郡。柴桑在鄱阳湖口以西，古彭泽县治在湖口东南。",
      spoken:[
        say("陶渊明也叫陶潜。他在自序里说，种田养不活一家人，孩子多，家中没有存粮。亲友劝他去做地方官，叔父知道他的难处，他才有了这次任职的机会。","context"),
        say(quote.text,"quote"),
        say("他选的是彭泽县令。按他的说法，彭泽离家约百里，还可以从官署的公田得到收入，够用来酿酒。去处离家较近，这份差事原是为了一家人的生计。","resolution"),
      ],
      actions:[
        river("陶渊明也叫陶潜"),label("陶渊明也叫陶潜","lake"),
        city("陶渊明也叫陶潜","chaisang","柴桑 · 家乡"),
        character("陶渊明也叫陶潜","chaisang","陶渊明","villager","寻阳柴桑人","他选的是彭泽县令"),
        focus("家中没有存粮","chaisang","grain","家中缺粮","《归去来辞并序》：种田所得无法养家","civilian"),
        original(quote,"他选的是彭泽县令"),
        {type:"focus-clear",cue:"他选的是彭泽县令"},
        move("他选的是彭泽县令","chaisang","pengze","陶渊明 · 往东赴任","envoy","party"),
        city("他选的是彭泽县令","pengze","古彭泽 · 任县令"),
        character("彭泽离家约百里","pengze","陶渊明","villager","彭泽县令"),
        focus("官署的公田","pengze","stalk","官署公田","自序把公田收益和离家较近列作选彭泽的理由","civilian"),
      ],
      sources:[preface,song,chaisangGazetteer,oldPengze.source],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("preface",west,[115.66,29.81,.98]),
      when:"405年 · 仲秋至初冬",area:"古彭泽 · 古武昌",
      heading:"陶渊明自己写：早已想走，妹妹去世时离任",
      caption:"本人自序 · 武昌仅标奔丧所向",
      sites:["pengze","wuchang"],
      opening:"这段只依据他的自序。图上从古彭泽向西指到武昌，行程未详。",
      spoken:[
        say("到了彭泽，没过多久他就想回家。他说，挨饿受冻固然难受，勉强自己做不合性情的事，同样难受。他原想再等一季收成，然后辞官。","context"),
        say("这时候，他嫁到程家的妹妹在武昌去世。晋代的武昌是今天的湖北鄂州，在彭泽上游。他说自己急着去奔丧，便自行去职。从仲秋到入冬，他在任八十多天。"),
        say("《归去来辞》的自序落款是乙巳年十一月，也就是四百零五年。自序只交代他想赶去武昌，路怎么走、最后有没有赶到，我们不知道。","resolution"),
      ],
      actions:[
        city("到了彭泽","pengze","古彭泽 · 任内已有归意"),river("到了彭泽",west),
        character("没过多久他就想回家","pengze","陶渊明","villager","任内已想回家"),
        focus("再等一季收成","pengze","stalk","原打算等收成","自序写本想等一季收成再离任","civilian"),
        {type:"focus-clear",cue:"妹妹在武昌去世"},
        city("妹妹在武昌去世","wuchang","古武昌 · 妹妹去世地"),
        move("晋代的武昌","pengze","wuchang","武昌 · 上游奔丧所向","planned",null),
        focus("他在任八十多天","pengze","letter","在官八十余日","自序记自免去职，落款乙巳年十一月","memory"),
        callout("自序落款是乙巳年十一月","自序记四百零五年辞官，武昌以今湖北鄂州为参照。"),
      ],
      sources:[preface,oldPengze.source,wuchangGazetteer],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("historical-biography",home,[116.13,29.59,1.20]),
      when:"后世史传 · 另记彭泽解印",area:"古彭泽县署约位",
      heading:"《宋书》另有一说：督邮来县，他当天解印",
      caption:"后出史传 · 与上幕自序分别呈现",
      sites:["pengze"],
      opening:"回到彭泽。这个镜头按《宋书》的督邮故事呈现，县署位置仅作示意。",
      spoken:[
        say("后来编成的《宋书》另有一种说法。郡里派督邮到县里，督邮是下来巡察的官员。县吏提醒陶渊明，要整理衣冠，束好衣带去见他。","context"),
        say("《宋书》把五斗米折腰这句话放在这里，说他不愿这样低头，当天解下官印离任。它没有写到妹妹去世。"),
        say("再晚些的《晋书》也记督邮，却把离任写在义熙二年，比他自序的落款晚一年。自序告诉我们他怎么想，史传记下后世流传的督邮故事，各有各的文字。","resolution"),
      ],
      actions:[
        city("后来编成的《宋书》","pengze","古彭泽 · 史传所叙"),
        character("郡里派督邮到县里","pengze","督邮","prince","郡中巡察官，姓名未载","县吏提醒陶渊明"),
        character("县吏提醒陶渊明","pengze","县吏","villager","提醒整衣束带，姓名未载","《宋书》把五斗米"),
        callout("县吏提醒陶渊明","督邮来县，县吏请陶渊明束带相见。《宋书》未留下这两人的姓名。"),
        character("说他不愿这样低头","pengze","陶渊明","villager","《宋书》记当天解印"),
        focus("当天解下官印","pengze","tablet","五斗米折腰","这句话出自后世史传；陶渊明自序没有这段对话","memory"),
        callout("晚一年","《晋书》写义熙二年，陶渊明自序落款为前一年的乙巳。"),
      ],
      sources:[song,jin,preface,oldPengze.source],
    },
    {
      ...frame,phase:"memory",regionalCamera:camera("return-home",home,[116.02,29.63,1.08]),
      when:"辞官以后 · 柴桑乡里",area:"从古彭泽回柴桑",
      heading:"回去以后，锄头和家人的生计都还在",
      caption:"归家虚线只标方向 · 田园画面据诗文",
      sites:["pengze","chaisang"],
      opening:"把方向倒过来，由古彭泽回到柴桑。生活细节取自陶渊明自己的诗和信。",
      spoken:[
        say("他辞掉的是彭泽的差事，要回的是西边的柴桑家乡。两处的位置可以辨认，走的哪条路却没有记下来。回到乡间，他自己下地，也和附近的人来往。","context"),
        say("《归园田居》里，他写种豆，草很茂，豆苗反而稀。早晨去除草，夜里扛着锄头回来。邻人碰面，聊的也是桑麻长得怎么样。"),
        say("后来写信给几个儿子，他还记挂着孩子们年纪小，就要砍柴挑水，托付他们彼此照应。归去以后，田园里的自在和一家人的辛苦，都留在他的诗和信里。","resolution"),
      ],
      actions:[
        city("辞掉的是彭泽的差事","pengze","古彭泽 · 离任"),
        move("西边的柴桑家乡","pengze","chaisang","陶渊明 · 向西归家","envoy","party","《归园田居》里"),
        city("西边的柴桑家乡","chaisang","柴桑 · 归乡与耕作"),
        character("回到乡间","chaisang","陶渊明","villager","回乡耕作"),
        {type:"field-plot",cue:"他写种豆",place:"chaisang"},
        {type:"field-state",cue:"早晨去除草",place:"chaisang",state:"plowing"},
        character("邻人碰面","chaisang","柴桑乡邻","villager","诗里写到邻人谈桑麻","后来写信"),
        character("孩子们年纪小","chaisang","陶家孩子","child","《与子俨等疏》记柴水之劳"),
        focus("托付他们彼此照应","chaisang","letter","给儿子们的信","在贫苦中长大，同父兄弟也要互相照应","civilian"),
      ],
      sources:[preface,fields,sons,chaisangGazetteer,oldPengze.source],
    },
    {
      ...frame,phase:"aftermath",factions:[],regionalCamera:camera("what-remains",[103.2,17.2,122.6,37.1],[114.0,25.0,.89]),
      when:"千年回响 · 从柴桑到海南",area:"柴桑 · 儋耳 · 海康",
      heading:"几百年后，有人在海南读他写给孩子的信",
      caption:"后世回响 · 书信只连两地，不复原递送路线",
      sites:["chaisang","danzhou","haikang","changan"],
      opening:"视线从柴桑往南，去看后来被贬到海南的苏轼怎样读这些文字。",
      spoken:[
        say("到了北宋，苏轼被贬到海南儋耳。他读到陶渊明写给孩子的信，也把自己的感触写信告诉弟弟苏辙。当时苏辙在海康，就在海峡北边。","memory"),
        say("苏轼说他前后写了一百零九篇唱和陶渊明的诗。苏辙把来信写进诗集序，也追问，哥哥做官三十多年，怎么能轻易把自己的进退和陶渊明相比。后人因而读得到这场隔了几百年的对话。"),
        say("留在柴桑的是一个退回田里的人。再把地图拉回东晋，下一篇，早年起兵的刘裕要往北打到长安。我们在那里，听长安父老说他们为什么不愿让他走。","resolution"),
      ],
      actions:[
        city("到了北宋","chaisang","柴桑 · 陶渊明故乡"),
        label("海南儋耳","danzhou"),label("苏辙在海康","haikang"),
        view("海南儋耳",[110.2,21.35,2.0],"北宋的儋耳在海南，海康在雷州半岛，两地隔海。"),
        character("海南儋耳","danzhou","苏轼","elder","谪居中读陶诗"),
        move("写信告诉弟弟苏辙","danzhou","haikang","苏轼来信 · 儋耳至海康","dispatch",null,"留在柴桑"),
        character("苏辙在海康","haikang","苏辙","villager","记下哥哥来信","留在柴桑"),
        focus("写进诗集序","haikang","letter","苏轼和陶诗，苏辙作引","《子瞻和陶渊明诗集引》保留兄弟二人的看法","memory"),
        {type:"focus-clear",cue:"留在柴桑"},
        view("再把地图拉回东晋",[112.0,31.6,1.26],"读完后世回响，回到东晋，下一篇顺着刘裕北伐去长安。"),
        {type:"light",cue:"刘裕要往北打到长安",places:["changan"],symbol:"label",tone:"memory"},
      ],
      nextTheme:link("civilian-jin-changan-fathers","刘裕北伐与长安父老"),
      sources:[poetry,sons,annals],
    },
  ],{shortLabels:true});
}
