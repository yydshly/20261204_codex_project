import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const yueCaseId = "emotion-treachery-qin-hui";
export const yueCaseTitle = "岳飞案 · 从张宪被告到三人复官";

const yue = ["《宋史》卷三六五 · 岳飞、岳云", "https://zh.wikisource.org/wiki/宋史/卷365"];
const zhang = ["《宋史》卷三六八 · 张宪", "https://zh.wikisource.org/wiki/宋史/卷368#張憲"];
const hearing = ["《宋史》卷三八〇 · 何铸", "https://zh.wikisource.org/zh-hans/宋史/卷380#何鑄"];
const annals = ["《宋宰辅编年录》卷十六 · 案情与改葬诏", "https://www.shidianguji.com/book/NGJ892411999008782121488/chapter/1luvgk0xom58m"];
const verdict = ["《三朝北盟会编》卷二〇七 · 十二月二十九日", "https://www.shidianguji.com/mid-page/7520368718422933555"];
const pardon = ["岳珂《鄂国金佗续编》卷十四 · 张宪复官旨挥", "https://www.shidianguji.com/book/NGJ892411999028945160849/chapter/1lqde0od031v6"];
const border = ["《中外历史纲要（上）》· 南宋与金对峙图", "https://r3-ndr.ykt.cbern.com.cn/edu_product/esp/assets/aadd94cd-2d05-4716-aa25-dab70c9fc7a4.pkg/pdf.pdf#page=63"];
const temple = ["杭州网 · 杭州岳庙，墓园与岳飞纪念馆", "https://edu.hangzhou.com.cn/2024rdzt/zdagzyjd/content/content_8768249.html"];

const loc = (name, coords, source, description, labelSide) =>
  ({...place(name, coords, source, description, labelSide), mapName:name.split(" · ", 1)[0]});

const places = {
  dasanguan:loc("大散关 · 今宝鸡西南", [106.94,34.25], border, "宋金和议后的西端界标。", "right"),
  huai:loc("淮河 · 东段界河", [117.35,32.95], border, "和议以淮水中流为东段界。图沿用1142年例。", "left"),
  kaifeng:loc("开封 · 北宋旧都", [114.34,34.80], border, "议和时在金境，位于淮河以北。", "right"),
  ezhou:loc("鄂州 · 今武汉武昌", [114.31,30.54], annals, "岳飞旧部驻地。张宪在鄂州军任职。", "left"),
  zhenjiang:loc("镇江 · 张俊奏报处", [119.45,32.20], annals, "《宋宰辅编年录》记张俊当时在镇江，并奏报张宪案。", "left"),
  linan:loc("临安 · 今杭州", [120.16,30.25], annals, "南宋朝廷所在。审讯、处置用临安城约位。", "right"),
  guangnan:loc("广南 · 流徙大致区域", [111.0,23.65], annals, "史籍记家属迁广南。线只示方向，点只标区域。", "left"),
  tomb:loc("栖霞岭 · 今杭州岳王庙", [120.140,30.252], temple, "1162年礼葬地，今仍有岳飞和岳云墓。", "left"),
};

const references = [
  {place:"jin", name:"金", coords:[114.6,36.6], shape:{year:1142,id:"Great Jin"}, color:"#8e503b"},
  {place:"song", name:"南宋", coords:[117.7,28.2], shape:{year:1142,id:"Southern Song"}, color:"#355e52"},
  {place:"xia", name:"西夏", coords:[104.0,37.2], shape:{year:1142,id:"Western Xia"}, color:"#76694d"},
];

const frontier = [101.5,26.4,125.6,40.2];
const river = [111.1,27.9,123.3,34.5];
const court = [117.8,28.1,122.5,32.7];
const exile = [105.4,20.2,123.7,34.5];
const base = {
  map:"huai", mapLayout:"yue-case", prioritizeCityLabels:true,
  characterArt:{
    src:"assets/tour/portraits/song-yue-case.svg", cellSize:96, columns:3,
    roles:["yue-fei","yue-yun","zhang-xian","he-zhu","qin-hui","moqi-xie","han-shizhong","song-xiaozong","zhang-jun"],
    caption:"按宋代身份绘制的人物示意",
  },
};
const camera = (id, bounds, start, locatorOverview) => ({
  regionalCamera:{id:yueCaseId+"-"+id,bounds,start},
  contextMap:{labelsOnly:true,references,locatorOverview},
  initialTerritories:["jin","song","xia"],
});
const pin = (cue, place, label, owner="song") => ({type:"city-control",cue,place,owner,label});
const steer = (cue, view, text) => ({...callout(cue,text),view});
const mark = (cue, site, name, role, detail, until) =>
  ({...character(cue,site,name,role,detail,until),slot:role});
const arrowTo = (cue, path, label, tone, traveler, until) =>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4500});
const strip = (kind, title, steps) => ({
  kind,title,minWidth:218,topFirst:true,
  steps:steps.map(([name,symbol,role])=>({name,symbol,role})),
});
const step = (cue, step, note) => ({type:"story-strip",cue,step,note});
const question = {text:"莫须有三字，何以服天下？",by:"《宋史·岳飞传》载韩世忠语"};

export function yueCaseEpisode() {
  return episode(places,[
    {
      ...base,...camera("border",frontier,[114.0,33.40,1.02],"开封在北 · 临安在南"),
      map:"linan-stabilized", next_map:"huai", cutCue:"北方的开封这时在金军手里", cutAfter:9000,
      afterCaption:"1142年例 · 绍兴和议后宋金对峙",
      phase:"opening", when:"1141—1142年 · 宋金议和", area:"大散关 / 淮河 / 开封 / 临安",
      heading:"岳飞班师之后，从哪里划界",
      opening:"接岳飞班师。先找开封和临安，再沿淮河往西看大散关一带。底图随和议切换。",
      caption:"1139年例作和议前参照 · 1140年开封又归金",
      sites:["kaifeng","linan","huai","dasanguan"],
      spoken:[
        say("上篇，岳飞撤回南方，有些百姓跟着南迁。这一篇，把时间拨回一一四一年，看开封和临安之间发生了什么。北方的开封这时在金军手里，南宋朝廷在临安，就是今天的杭州。","context"),
        say("这一年冬天，南宋和金议定条件。东边以淮河中流为界，往西看，大散关一带分隔两国。更往西北还有西夏。南宋向金称臣，每年还要给银和绢。这就是绍兴和议。","action"),
        say("议和进行到这个冬天，临安也在审一桩由驻军告发引出的案子。","resolution"),
      ],
      actions:[
        pin(null,"linan","临安 · 南宋朝廷"),
        pin("北方的开封","kaifeng","开封 · 1140年后属金","jin"),
        pin("东边以淮河中流为界","huai","东段 · 淮河中流","frontier"),
        pin("大散关一带分隔两国","dasanguan","西端 · 大散关一带","frontier"),
        steer("东边以淮河中流为界",[115.2,33.0,1.10],"近看东段 · 淮河以北为金，临安在南"),
        steer("大散关一带分隔两国",[111.7,33.5,1.02],"往西看大散关 · 用旧关定位和议界段"),
        {type:"territory-context",cue:"更往西北还有西夏",places:["jin","song","xia"],highlight:["xia"]},
        {type:"territory-context",cue:"这就是绍兴和议",places:["jin","song","xia"],highlight:["song","jin"]},
        steer("临安也在审",[118.1,31.2,1.18],"从南北对峙转到临安 · 和议与审案并行"),
      ],
      sources:[border,annals],
    },
    {
      ...base,...camera("command",river,[117.7,31.0,1.12],"长江中游 · 鄂州与临安"),
      phase:"action", when:"1141年 · 春至秋", area:"鄂州 / 临安",
      heading:"岳飞进了朝廷，鄂州的军队另有人管",
      opening:"先区分人和兵的去向。岳飞入朝调任，鄂州仍是旧部驻地。",
      caption:"调任线只示方向 · 岳飞没有把旧部一同带往临安",
      sites:["ezhou","linan"],
      spoken:[
        say("先看长江中游的鄂州，就是今天武汉的武昌。那是岳飞旧部驻扎的地方。过去随他打仗的不只岳云，还有前军将领张宪。","context"),
        say("春天，宋高宗把岳飞调入朝廷，做枢密副使。这个官在中央管军务，岳飞不再直接统领鄂州的军队。到了秋天，岳飞又被免去这个职务。","action"),
        say("旧部还在鄂州，张宪继续在军中任职。接下来将岳家父子一同牵进去的，是一桩针对张宪的告发。","resolution"),
      ],
      actions:[
        pin(null,"ezhou","鄂州 · 今武昌"),
        mark("还有前军将领张宪","ezhou","张宪","zhang-xian","岳飞旧部 · 前军将领","宋高宗把岳飞调入朝廷"),
        arrowTo("宋高宗把岳飞调入朝廷",["ezhou","linan"],"向东 · 岳飞入朝调任","envoy","party","到了秋天"),
        pin("宋高宗把岳飞调入朝廷","linan","临安 · 入朝管军务"),
        mark("做枢密副使","linan","岳飞","yue-fei","调入朝廷，离开旧部","到了秋天"),
        focus("到了秋天","linan","official","岳飞秋后去职","不再任枢密副使"),
        mark("张宪继续在军中任职","ezhou","张宪","zhang-xian","仍在鄂州军任职"),
      ],
      sources:[yue,zhang,annals],
    },
    {
      ...base,...camera("accusation",river,[117.45,31.15,1.09],"鄂州驻军 · 镇江奏报 · 临安审理"),
      phase:"action", when:"1141年 · 张宪被告", area:"鄂州 / 镇江 / 临安",
      heading:"一桩军中告发，怎样牵到岳飞父子",
      opening:"折线连接史书能确认的地点。图上的书札只表示奏报，案中所谓密信另在案情卡交代。",
      caption:"指控另标 · 点示驻地与审地",
      sites:["ezhou","zhenjiang","linan"],
      storyStrip:strip("yue-case-allegation","案从哪里来",[
        ["军中告发","notice","zhang-xian"],["牵出书信","letter","yue-yun"],["父子下狱","official","yue-fei"],
      ]),
      spoken:[
        say("《宋史》记，军中有人告张宪，称他想让岳飞重新掌兵。军中告发的人叫王俊，镇江另有一个向朝廷奏报的人，姓张，也叫俊。王俊是军中告发的人，张俊是朝廷的枢密使。","context"),
        say("《宋宰辅编年录》记，张俊当时在镇江，奏报此事，朝廷随后把张宪交大理寺审理。大理寺是朝廷审理刑案的官署。","action"),
        say("案子又牵出一封据称是岳云给张宪的书信，说要让岳飞回到军中。这是指控。《宋史》记，岳飞和岳云被捕，是为了查问张宪案。","resolution"),
      ],
      actions:[
        pin(null,"ezhou","鄂州 · 张宪所部"),
        mark("军中有人告张宪","ezhou","张宪","zhang-xian","被指图谋让岳飞还军","张俊当时在镇江"),
        step("军中有人告张宪",0,"王俊告发 · 指张宪谋使岳飞还军"),
        pin("姓张，也叫俊","zhenjiang","镇江 · 张俊奏报"),
        steer("姓张，也叫俊",[119.25,31.35,1.38],"镇江在临安北面 · 朝廷枢密使张俊在这里奏报"),
        mark("张俊当时在镇江","zhenjiang","张俊","zhang-jun","向朝廷奏报的人","案子又牵出"),
        arrowTo("奏报此事",["zhenjiang","linan"],"向南 · 奏报传到临安","dispatch","letter","案子又牵出"),
        steer("奏报此事",[119.60,31.14,1.34],"沿奏报方向向南 · 镇江至临安"),
        pin("交大理寺审理","linan","临安 · 大理寺接案"),
        step("案子又牵出",1,"岳云给张宪写信 · 审讯中的指控"),
        step("岳飞和岳云被捕",2,"岳飞、岳云下狱 · 查问张宪案"),
        mark("岳飞和岳云被捕","linan","岳飞","yue-fei","父子被捕，案牵张宪"),
      ],
      sources:[yue,zhang,annals],
    },
    {
      ...base,...camera("hearing",court,[120.02,30.32,1.20],"临安城 · 审理地点约位"),
      phase:"action", when:"1141年 · 初审与换审", area:"临安 / 大理寺",
      heading:"何铸查过案情，没找到旁证",
      opening:"镜头留在临安，跟着审案的人和案卷变动。官署位置只标城内约位。",
      caption:"临安约位 · 案卷卡为示意",
      sites:["linan"],
      storyStrip:strip("yue-case-hearing","同一案卷，先后审理",[
        ["何铸初审","book","he-zhu"],["没找到旁证","notice"],["万俟卨接审","official","moqi-xie"],
      ]),
      spoken:[
        say("先审的是御史中丞何铸和大理卿周三畏。何铸是负责纠察官员的官，周三畏主持大理寺。《宋史》记，岳飞给何铸看背上刺的四个字，尽忠报国。","context"),
        say("何铸查看案情，没找到旁证，认为岳飞无辜。史书记载，随后改由万俟卨接审。","action"),
        say("万俟卨称，岳飞和岳云都给张宪送过信，还说信已经烧了。能不能拿出信来核对，正是这个案子的疑点。","resolution"),
      ],
      actions:[
        pin(null,"linan","临安 · 大理寺"),
        mark("御史中丞何铸","linan","何铸","he-zhu","御史中丞 · 初审","改由万俟卨接审"),
        step("御史中丞何铸",0,"何铸、周三畏先审"),
        step("没找到旁证",1,"《宋史》记何铸认为岳飞无辜"),
        mark("改由万俟卨接审","linan","万俟卨","moqi-xie","改任审案 · 接查书信指控"),
        step("改由万俟卨接审",2,"接审者声称信件已焚"),
      ],
      sources:[yue,hearing,annals],
    },
    {
      ...base,...camera("question",court,[120.04,30.34,1.18],"临安 · 韩世忠向秦桧追问"),
      phase:"action", when:"1141年 · 案将上报", area:"临安",
      heading:"韩世忠问秦桧，证据在哪里",
      opening:"这段问答取《宋史·岳飞传》。地图用临安约位，未按戏曲重现公堂。",
      caption:"《宋史·岳飞传》载问答 · 交谈地点未详",
      sites:["linan"],
      quote:question,
      spoken:[
        say("案子快要上报，曾带兵抗金的韩世忠去问宰相秦桧，查到了什么。《宋史》记秦桧说，岳云写给张宪的信虽没弄清楚，其事体莫须有。","context"),
        say("韩世忠追问。","narration"),
        say(question.text,"quote"),
        say("这是《宋史》给这次问答留下的说法。要看朝廷最后怎样定罪，还要另看案牍和处置三人的诏令。","resolution"),
      ],
      actions:[
        pin(null,"linan","临安 · 朝廷所在地"),
        mark("韩世忠去问","linan","韩世忠","han-shizhong","向秦桧追问查到什么","秦桧说"),
        mark("秦桧说","linan","秦桧","qin-hui","宰相 · 以「莫须有」作答","韩世忠追问"),
        mark("韩世忠追问","linan","韩世忠","han-shizhong","追问如何使天下信服","这是《宋史》"),
        original(question,"这是《宋史》"),
        focus("还要另看案牍","linan","letter","接着看处置诏令","问答见本传，正式处置另见编年史"),
      ],
      sources:[yue,annals],
    },
    {
      ...base,...camera("verdict",court,[120.04,30.30,1.18],"临安 · 三人同日遇害"),
      phase:"resolution", when:"绍兴十一年岁末 · 公历1142年初", area:"临安 / 大理寺与市中",
      heading:"同一天，三道名字有了结局",
      opening:"依史籍分别显示狱中赐死和市中处死。城内不标未经确认的刑场或亭址。",
      caption:"临安城约位 · 三人同日遇害",
      sites:["linan"],
      storyStrip:strip("yue-case-verdict","临安 · 三人的结局",[
        ["岳飞","official","yue-fei"],["岳云","official","yue-yun"],["张宪","official","zhang-xian"],
      ]),
      spoken:[
        say("《宋宰辅编年录》保存的案情里，岳飞被指接到皇帝下的军令后拖延不进，还被指责非议皇帝。案里又把所谓书信和张宪谋反的指控连在一起。","context"),
        say("到了绍兴十一年十二月二十九日，按公历已经是一一四二年。朝廷下诏，岳飞在大理寺狱中被赐死。岳云、张宪在临安市中被处死。","action"),
        say("三人死在同一天。接着被处置的，还有他们的家属和一些旧部。","resolution"),
      ],
      actions:[
        pin(null,"linan","临安 · 案牍与诏令"),
        mark("岳飞在大理寺狱中","linan","岳飞","yue-fei","大理寺狱中被赐死","岳云、张宪在"),
        step("岳飞在大理寺狱中",0,"大理寺狱中 · 奉诏赐死"),
        step("岳云、张宪在",1,"岳云 · 在临安市中被处死"),
        step("临安市中被处死",2,"张宪 · 同日在临安市中被处死"),
      ],
      sources:[annals,verdict,yue],
    },
    {
      ...base,...camera("pleas",exile,[115.7,28.3,1.07],"广南流徙区域 · 返回临安与鄂州"),
      phase:"aftermath", when:"1142—1162年 · 流徙与申冤", area:"临安 / 广南 / 荆襄",
      heading:"家人被迁走，留下的人为他们申冤",
      opening:"先看家属迁往广南的大方向，再回到临安和旧部所在的荆襄。",
      caption:"广南约位 · 虚线只示方向",
      sites:["linan","guangnan","ezhou"],
      spoken:[
        say("三人被处死后，家属被迁往广南。连到南方的这条虚线，只表示流徙的大致方向。于鹏等岳飞旧部也受到牵连。","context"),
        say("后来，太学生程宏图上书替岳飞申冤。《宋史》又记，朝廷派汪澈到荆襄巡察，岳飞从前的部下合在一起申诉。书上记下他们一齐哭了起来。","action"),
        say("这场案子过去许多年，旧部还记得他们跟谁一起打过仗。","resolution"),
      ],
      actions:[
        pin(null,"linan","临安 · 朝廷下令"),
        pin("家属被迁往广南","guangnan","广南 · 流徙区域","memory"),
        arrowTo("家属被迁往广南",["linan","guangnan"],"向西南 · 家属流徙方向","retreat","party","太学生程宏图"),
        steer("太学生程宏图",[118.8,30.40,1.35],"回看临安 · 太学生程宏图上书申冤"),
        focus("太学生程宏图","linan","letter","程宏图上书申冤","《宋史》载其为太学生"),
        steer("朝廷派汪澈到荆襄巡察",[115.0,30.90,1.22],"往长江中游看 · 旧部在荆襄申诉"),
        pin("朝廷派汪澈到荆襄巡察","ezhou","荆襄方向 · 旧部申冤"),
        focus("从前的部下合在一起申诉","ezhou","soldier","旧部合在一起申诉","地点按荆襄一带示意"),
      ],
      sources:[yue,annals],
    },
    {
      ...base,...camera("restoration",court,[119.95,30.31,1.25],"杭州西湖 · 由临安到栖霞岭"),
      next_map:"today", cutCue:"回到今天的杭州", cutAfter:23000, nextTerritories:[],
      afterCaption:"今日杭州 · 岳王庙在西湖北岸",
      phase:"aftermath", when:"1162年 / 1165年 · 复官与改葬", area:"临安 / 西湖栖霞岭",
      heading:"先恢复官职，再看今天西湖边留下了什么",
      opening:"三人的复官分两年讲。最后从临安城转到西湖栖霞岭的实地纪念点。",
      caption:"1162、1165年 · 复官",
      sites:["linan","tomb"],
      storyStrip:strip("yue-case-restoration","复官、礼葬与今日寻迹",[
        ["1162年","official","song-xiaozong"],["1165年","letter","zhang-xian"],["今日岳王庙","fort"],
      ]),
      spoken:[
        say("一一六二年，离他们遇害过去二十年。宋孝宗即位后恢复岳飞的官职，下令以礼改葬。岳云也恢复了原官，随父亲礼葬。","context"),
        say("张宪的复官另有一道命令。他的儿子张敌万为父亲请命。岳珂收录的文书记，一一六五年朝廷恢复张宪原官，他的四个儿子也获授官阶。","action"),
        say("回到今天的杭州。西湖北岸栖霞岭下，就是岳王庙，仍可以看到岳飞、岳云的墓。至于当年那条淮河界线，复官以后也没有因此消失。下一篇，来看一个从金境南来的人，辛弃疾。","memory"),
      ],
      actions:[
        pin(null,"linan","临安 · 孝宗即位后"),
        mark("宋孝宗即位后","linan","宋孝宗","song-xiaozong","诏追复岳飞原官","张宪的复官"),
        step("宋孝宗即位后",0,"岳飞、岳云复官 · 以礼改葬"),
        step("一一六五年朝廷恢复",1,"张宪追复原官 · 四子获授官阶"),
        steer("回到今天的杭州",[120.14,30.258,2.25],"从临安转到今天的杭州 · 西湖北岸栖霞岭"),
        pin("回到今天的杭州","linan","杭州 · 南宋临安一带","memory"),
        pin("西湖北岸栖霞岭下","tomb","岳王庙 · 今杭州栖霞岭","memory"),
        step("西湖北岸栖霞岭下",2,"今日可寻 · 岳飞、岳云墓"),
      ],
      sources:[yue,pardon,temple],
      relatedStories:[link("emotion-hero-xin-qiji","辛弃疾 · 从金境南来")],
    },
  ],{eraLabel:"南宋与金",shortLabels:true});
}
