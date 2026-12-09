import {arrow,callout,character,episode,focus,original,place,say} from "./pre-qin-episode-tools.mjs";

export const xinQijiId = "emotion-hero-xin-qiji";
export const xinQijiTitle = "辛弃疾 · 起兵与《美芹十论》";

const bio = ["《宋史》卷四〇一 · 辛弃疾传","https://zh.wikisource.org/wiki/宋史/卷401"];
const court = ["《宋史》卷三二 · 高宗纪，绍兴三十一、三十二年","https://zh.wikisource.org/zh-hans/宋史/卷032"];
const ten = ["辛弃疾《美芹十论》· 总序、守淮、屯田","https://zh.wikisource.org/wiki/美芹十論"];
const chronology = ["山东地情档案 · 辛弃疾年表","https://shandong-chorography.org/database/a/section/90/article/5/"];
const discussion = ["山东地情档案 · 《美芹十论》篇目与系年","https://shandong-chorography.org/database/a/section/90/article/25/"];
const dongping = ["山东地情档案 · 东平年鉴，州城旧址","https://shandong-chorography.org/database/c94/section/1/article/76/"];
const haizhou = ["《读史方舆纪要》卷二二 · 海州，魏胜取城","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷二十二"];
const hong = ["洪迈《稼轩记》","https://zh.wikisource.org/wiki/稼軒記"];
const poem = ["龙榆生《唐宋名家词选》· 辛弃疾《鹧鸪天》","https://longyusheng.org/ci/xinqiji/35.html"];
const daihu = ["山东地情档案《辛弃疾志》· 带湖","https://shandong-chorography.org/database/zzmj/section/7/article/42/"];

const loc = (name,coords,source,description,labelSide) =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0]});

const places = {
  linan:loc("临安 · 今杭州",[120.16,30.25],court,"南宋的朝廷常驻地。高宗当时也曾驻建康。","left"),
  kaifeng:loc("开封 · 北宋旧都",[114.34,34.80],court,"绍兴和议后在金境。","left"),
  licheng:loc("历城 · 今济南一带",[117.03,36.67],chronology,"辛弃疾家乡。点示济南地区，未把起兵地点标到具体村镇。","right"),
  dongping:loc("东平府 · 今山东东平州城",[116.31,35.94],dongping,"北宋东平府治，金为天平军节度使治。高宗本纪称耿京权知东平府。","left"),
  caishi:loc("采石 · 今安徽马鞍山",[118.45,31.64],court,"1161年金军攻到长江一线，在采石渡江受阻。","left"),
  haizhou:loc("海州 · 今连云港海州一带",[119.13,34.57],haizhou,"魏胜取海州归宋。来往时仍是前线，辛弃疾回到此处得知耿京遇害。","right"),
  northward:loc("向金境折返 · 仅示方向",[118.73,35.36],bio,"箭头端点只作方向，金营具体位置和军中行程未详。","left"),
  easternHuai:loc("淮河 · 东段示意",[118.55,33.06],hong,"表示南归跨过淮河一线，具体渡处未详。","right"),
  jiankang:loc("建康 · 今南京",[118.78,32.06],court,"高宗驻建康时接见来使；山东地情档案年表系张安国至建康受刑。","left"),
  jiangyin:loc("江阴 · 今江苏江阴",[120.28,31.91],chronology,"辛弃疾归宋后的初任之一，任江阴签判，参与州军文书事务。","right"),
  fuli:loc("符离 · 今安徽宿州北",[116.98,33.82],ten,"南宋隆兴北伐失利处，《美芹十论》总序回顾此战。","left"),
  shanyang:loc("山阳 · 今江苏淮安区",[119.14,33.50],ten,"《守淮》建议集中驻军的三个地方之一。","right"),
  haoliang:loc("濠梁 · 今安徽凤阳临淮关一带",[117.65,32.94],ten,"淮河中游。书中建议在此屯兵。","left"),
  xiangyang:loc("襄阳 · 今湖北襄阳",[112.15,32.04],ten,"在汉水边。《守淮》把它列为西侧防守要地。","left"),
  chuzhou:loc("滁州 · 今安徽滁州",[118.32,32.30],bio,"辛弃疾后来出任滁州知州，减轻征赋、招回逃散人口。","left"),
  daihu:loc("带湖 · 今江西上饶北郊",[117.97,28.47],daihu,"辛弃疾早期闲居处，稼轩得名于此。地点为区域约位。","right"),
};

const references = [
  {place:"jin",name:"金",coords:[115.40,37.55],shape:{year:1142,id:"Great Jin"},color:"#86503d"},
  {place:"song",name:"南宋",coords:[116.15,29.45],shape:{year:1142,id:"Southern Song"},color:"#365d52"},
  {place:"xia",name:"西夏",coords:[104.0,37.2],shape:{year:1142,id:"Western Xia"},color:"#76694d"},
];
const base = {
  map:"huai",mapLayout:"xin-qiji",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/song-xin-qiji.svg",cellSize:96,columns:3,
    roles:["xin-qiji","geng-jing","zhang-an-guo","jia-rui","song-gaozong","wang-shilong","ma-quanfu"],
    caption:"按宋代身份绘制的人物示意"},
};
const full = [105.1,26.9,125.0,41.0];
const east = [112.8,28.8,123.4,38.9];
const coast = [115.8,30.5,122.0,37.4];
const jiang = [116.6,30.4,122.4,34.6];
const defense = [109.8,27.9,123.6,37.1];
const camera = (id,bounds,start,locatorOverview) => ({
  regionalCamera:{id:xinQijiId+"-"+id,bounds,start},
  contextMap:{labelsOnly:true,references,locatorOverview},
  initialTerritories:["jin","song","xia"],
});
const pin = (cue,place,label,owner="song") => ({type:"city-control",cue,place,owner,label});
const steer = (cue,view,text) => ({...callout(cue,text),view});
const mark = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:role});
const move = (cue,path,label,tone,traveler,until) => ({
  ...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4600,
});
const direction = (cue,path,label,tone,until) => ({
  type:"bearing",cue,paths:[path],direction:label,tone,approximate:true,arrow:true,compact:true,priorityLabel:true,until,
});
const strip = (kind,title,steps) => ({
  kind,title,minWidth:218,topFirst:true,steps:steps.map(([name,symbol,role])=>({name,symbol,role})),
});
const step = (cue,step,note) => ({type:"story-strip",cue,step,note});
const seedBooks = {text:"都将万字平戎策，换得东家种树书。",by:"辛弃疾《鹧鸪天》 · 龙榆生词选修订本"};

export function xinQijiEpisode() {
  return episode(places,[
    {
      ...base,...camera("frontier",full,[116.75,31.45,1.10],"从杭州北望 · 淮河与山东"),
      phase:"opening",when:"1142年例 → 1161年 · 宋金对峙",area:"临安 / 淮河 / 历城",
      heading:"淮河以北，辛弃疾在金境长大",
      opening:"从岳王庙回到宋金地图。先认临安和淮河，再向北找山东历城。",
      caption:"1142年例 · 底色只示宋金对峙",
      sites:["linan","kaifeng","easternHuai","licheng","caishi"],
      spoken:[
        say("上篇最后到了杭州岳王庙。回到南宋时的地图，临安在长江以南，开封在淮河以北，仍在金的手里。越过淮河向北看，能找到山东。辛弃疾的家乡在历城，今天济南一带。","context"),
        say("他出生时，北宋已经亡了。祖父辛赞在金境做官。辛弃疾后来在文章里记，祖父曾带着晚辈登高，看着山河谈怎样恢复故土。","action"),
        say("一一六一年，金主完颜亮率兵南下，越过淮河，打到长江边，想从采石渡江，被宋军挡住。金兵往南打的时候，山东也有人聚众反抗。","resolution"),
      ],
      actions:[
        pin(null,"linan","临安 · 今杭州"),
        pin("开封在淮河以北","kaifeng","开封 · 在金境","jin"),
        pin("越过淮河","easternHuai","淮河 · 识别南北","frontier"),
        steer("越过淮河",[117.25,33.8,1.16],"越过淮河北望 · 山东在金境"),
        pin("家乡在历城","licheng","历城 · 今济南","jin"),
        mark("家乡在历城","licheng","辛弃疾","xin-qiji","生于金境下的历城","金主完颜亮"),
        steer("家乡在历城",[117.25,34.55,1.28],"从开封向东北找历城 · 今天济南一带"),
        move("金主完颜亮率兵南下",["kaifeng","caishi"],"金军南下 · 只示主要方向","army","column","山东也有人"),
        pin("想从采石渡江","caishi","采石 · 渡江受阻"),
        steer("山东也有人",[116.9,35.6,1.30],"回看山东 · 当地已有武装聚众"),
      ],
      sources:[court,ten,chronology],
    },
    {
      ...base,...camera("dongping",east,[117.1,35.85,1.40],"山东 · 历城与东平府"),
      phase:"action",when:"1161年 · 山东起兵",area:"历城 / 东平府",
      heading:"辛弃疾聚众反金，带人归到耿京部下",
      opening:"历城是辛弃疾的家乡。东平府另标耿京所领军队所在一带。",
      caption:"历城示家乡 · 聚兵处未详",
      sites:["licheng","dongping"],
      storyStrip:strip("xin-qiji-rising","山东的两支人马",[
        ["辛弃疾起兵","soldier","xin-qiji"],["归入耿京部","fort","geng-jing"],["商议联络宋廷","letter"],
      ]),
      spoken:[
        say("辛弃疾后来写，金兵南下那一年，北方百姓纷纷起来反金。他自己招集了两千人，也加入了这场反抗。两千这个数是他在《美芹十论》总序里自己写的。","context"),
        say("山东还有个聚众的首领叫耿京。地图上的东平府，就是他后来所领的地方。辛弃疾带人归到耿京部下，做掌书记，管军中的文书。","action"),
        say("辛弃疾劝耿京派人去见南宋朝廷。金军已经南下，山东的队伍能不能跟宋军相接，就看这封表文能不能递到高宗面前。","resolution"),
      ],
      actions:[
        pin(null,"licheng","历城 · 家乡方位","jin"),
        mark("自己招集了两千人","licheng","辛弃疾","xin-qiji","自述聚众两千抗金","山东还有个"),
        step("自己招集了两千人",0,"总序自记 · 聚众两千人"),
        pin("地图上的东平府","dongping","东平府 · 耿京所部","frontier"),
        mark("山东还有个聚众的首领","dongping","耿京","geng-jing","山东抗金武装首领","辛弃疾劝"),
        step("辛弃疾带人归到",1,"辛弃疾掌书记 · 办军中文书"),
        steer("地图上的东平府",[116.82,36.22,1.50],"历城西南 · 今东平州城一带"),
        mark("辛弃疾劝","dongping","辛弃疾","xin-qiji","建议派使者见南宋朝廷"),
        step("派人去见南宋朝廷",2,"派使者带表文，联络宋廷"),
      ],
      sources:[bio,ten,court,dongping],
    },
    {
      ...base,...camera("audience",east,[117.6,34.2,1.18],"山东向南 · 建康在长江南岸"),
      phase:"action",when:"1162年 · 正月奉表",area:"东平府 → 建康",
      heading:"耿京遣辛弃疾、贾瑞南下，宋廷给了印告",
      opening:"去程先用表文指向建康。建康是高宗这次接见使者的地方。",
      caption:"奉表方向示意 · 途中经过各站未详",
      sites:["dongping","jiankang"],
      spoken:[
        say("一一六二年正月，耿京真派人南下了。《高宗纪》列出两个人，一个是部将贾瑞，一个是掌书记辛弃疾。他们带着耿京的表文，要去见高宗。","context"),
        say("高宗那时在建康，也就是今天的南京。高宗接见了来使。宋廷任命耿京为天平军节度使兼知东平府，也给了辛弃疾官职。","action"),
        say("按《宋史》本传，朝廷使他们带着授职的印和文书返回，好让耿京接到消息。出发时，他们还不知道回途中会遇到什么。","resolution"),
      ],
      actions:[
        pin(null,"dongping","东平府 · 耿京遣使","frontier"),
        mark("一个是部将贾瑞","dongping","贾瑞","jia-rui","耿京部将 · 同往建康","他们带着"),
        mark("一个是掌书记辛弃疾","dongping","辛弃疾","xin-qiji","随使者南行","他们带着"),
        move("他们带着耿京的表文",["dongping","jiankang"],"向南 · 奉表赴建康","envoy","letter","高宗接见"),
        steer("他们带着耿京的表文",[117.6,34.05,1.15],"顺青色虚线向南 · 山东至建康"),
        pin("高宗那时在建康","jiankang","建康 · 高宗接见来使"),
        mark("高宗接见了来使","jiankang","宋高宗","song-gaozong","授职 · 给印告","带着授职的印"),
        steer("高宗那时在建康",[118.35,32.55,1.58],"长江南岸 · 建康是这次接见地点"),
        focus("带着授职的印","jiankang","letter","带回耿京的印和授职文书","下一站，史书明确记到海州"),
      ],
      sources:[court,bio,chronology],
    },
    {
      ...base,...camera("crossroads",coast,[118.75,33.81,1.22],"向北返 · 到海州闻变"),
      phase:"action",when:"1162年 · 北返途中",area:"建康 / 海州",
      heading:"到了海州，才知道印告送不到了",
      opening:"把走到海州的北返线与变故后留下的人分开。海州在淮河以北，此时魏胜已取城归宋。",
      caption:"海州为见闻节点 · 金营位置未详",
      sites:["jiankang","haizhou"],
      storyStrip:strip("xin-qiji-crossroads","从奉表到闻变",[
        ["建康领印","letter","song-gaozong"],["海州闻变","notice","geng-jing"],["约人折返","soldier","xin-qiji"],
      ]),
      spoken:[
        say("辛弃疾从建康往北走，到了海州，就是今天的连云港一带。海州虽在淮河以北，前一年魏胜已夺取这里归宋，周围仍是宋金交战的前线。","context"),
        say("辛弃疾在海州得知，张安国和邵进已经杀了耿京，投降了金朝。带回来的印和文书，已经交不到耿京手上。","action"),
        say("《宋史》记，辛弃疾问，奉主帅的命南来，如今主帅被杀，回去怎么复命？他在海州约了统兵的王世隆，还有志士马全福等人，决定再进金境。","resolution"),
      ],
      actions:[
        pin(null,"jiankang","建康 · 带印告北返"),
        step(null,0,"带着授职文书返回"),
        move("从建康往北走",["jiankang","haizhou"],"向北 · 建康到海州","envoy","letter","辛弃疾在海州得知"),
        pin("到了海州","haizhou","海州 · 今连云港"),
        steer("到了海州",[118.55,33.98,1.42],"向北到海州 · 今连云港海州区一带"),
        pin("前一年魏胜已夺取","haizhou","海州 · 魏胜取城归宋"),
        step("已经杀了耿京",1,"耿京遇害 · 张安国、邵进降金"),
        step("他在海州约了",2,"王世隆、马全福等参与"),
        mark("统兵的王世隆","haizhou","王世隆","wang-shilong","统兵将领 · 参与折返","还有志士马全福"),
        mark("还有志士马全福","haizhou","马全福","ma-quanfu","志士 · 参与折返","决定再进金境"),
        direction("决定再进金境",["haizhou","northward"],"从海州折返 · 朝金境方向","march"),
      ],
      sources:[bio,court,haizhou],
    },
    {
      ...base,...camera("capture",coast,[119.0,34.86,1.31],"海州以外 · 金营不落定点"),
      phase:"action",when:"1162年 · 折返金境",area:"海州 / 金营方位示意",
      heading:"折返金境的人里，史书还记下了王世隆和马全福",
      opening:"队伍沿示意方向折返。画面只在海州标人，进营擒获用经过卡讲。",
      caption:"金营营址未详 · 箭头只示折返",
      sites:["haizhou"],
      storyStrip:strip("xin-qiji-capture","折返、擒获、南归",[
        ["同伴折返","soldier","xin-qiji"],["擒张安国","custody","zhang-an-guo"],["金兵未追上","pass"],
      ]),
      spoken:[
        say("队伍折返金境。《宋史》把这件事写在辛弃疾传里。高宗的本纪也记擒获张安国，把王世隆列在这条记载里。马全福的名字见于辛弃疾传，后来怎样，传里没接着写。","context"),
        say("本传记，张安国正和金将饮酒，辛弃疾等人闯入，将他捆住带走。金兵追赶，没有追上。史书记了进营擒人，没记下一座可精确放到地图上的营址。","action"),
        say("南宋人洪迈后来在《稼轩记》里写，辛弃疾只带五十骑。《宋史》本传没有列人数，队伍多大，只能把两处记载分开看。","resolution"),
      ],
      actions:[
        pin(null,"haizhou","海州 · 折返出发"),
        {...direction(null,["haizhou","northward"],"向金境折返 · 仅示方向","march"),traveler:"column",travelMs:5100},
        mark(null,"haizhou","辛弃疾","xin-qiji","带队折返金境","把王世隆"),
        mark("把王世隆列在","haizhou","王世隆","wang-shilong","高宗纪记他参与擒人","马全福的名字"),
        mark("马全福的名字","haizhou","马全福","ma-quanfu","本传记下他的名字","张安国正和金将"),
        step(null,0,"辛弃疾、王世隆等离开海州"),
        step("将他捆住带走",1,"张安国被擒 · 金营址未详"),
        step("金兵追赶，没有追上",2,"本传记追兵未能赶上"),
      ],
      sources:[bio,court,hong],
    },
    {
      ...base,...camera("return",coast,[119.0,34.17,1.09],"由北往南 · 渡淮入宋"),
      phase:"resolution",when:"1162年 · 渡淮归宋",area:"金境 → 淮河 → 建康 / 江阴",
      heading:"过了淮河，辛弃疾这一次留在了南宋",
      opening:"按淮河、建康、江阴的先后推进。虚线仅表示南返方向。",
      caption:"渡处未详 · 建康据地方年表",
      sites:["easternHuai","jiankang","jiangyin"],
      spoken:[
        say("洪迈记押着人一路到了淮河。现在把地图往南挪，顺着虚线看渡淮的大方向。具体在哪儿渡河、经过哪些村镇，史料没有写下来。","context"),
        say("辛弃疾等把张安国交给南宋朝廷。《宋史》记张安国在市中被处死，山东的辛弃疾年表把地点记在建康。","action"),
        say("辛弃疾被派到长江边的江阴任签判，协助办地方军政文书。从军中的掌书记，到南宋一个地方的官，他现在有了另一个办法，把在北边看见的事写给朝廷。","resolution"),
      ],
      actions:[
        pin("一路到了淮河","easternHuai","淮河 · 渡处未详","frontier"),
        move("顺着虚线看",["northward","easternHuai","jiankang"],"向南渡淮 · 归宋方向","retreat","escort"),
        steer("顺着虚线看",[118.73,33.46,1.08],"从淮北往南 · 渡口未详"),
        pin("把张安国交给","jiankang","建康 · 张安国交宋"),
        mark("在市中被处死","jiankang","张安国","zhang-an-guo","交宋后在市中被处死","被派到长江边"),
        pin("被派到长江边","jiangyin","江阴 · 辛弃疾任官"),
        move("被派到长江边",["jiankang","jiangyin"],"向东 · 江阴任职方向","envoy","party"),
        steer("被派到长江边",[119.52,32.11,1.40],"沿长江向东 · 今江阴"),
        mark("任签判","jiangyin","辛弃疾","xin-qiji","江阴签判 · 初在宋任地方官"),
      ],
      sources:[bio,court,hong,chronology],
    },
    {
      ...base,...camera("ten-essays",defense,[116.85,32.60,1.14],"南宋的北线 · 江淮与汉水"),
      phase:"aftermath",when:"1163年后 · 《美芹十论》",area:"符离 / 淮河 / 襄阳",
      heading:"一场败仗之后，他为什么还要写十篇进言",
      opening:"先看实际发生的符离失利。随后用蓝紫标识呈现《守淮》的三个建议驻地。",
      caption:"蓝紫点 · 书中建议驻地",
      sites:["fuli","shanyang","haoliang","xiangyang"],
      storyStrip:strip("xin-qiji-essays","《美芹十论》写了什么",[
        ["看懂金朝","book"],["怎样守边","fort"],["屯田备粮","grain"],
      ]),
      spoken:[
        say("辛弃疾归宋以后，孝宗朝一度再向北用兵，宋军却在符离失利，朝廷又走向议和。辛弃疾在《美芹十论》总序里提起这场败仗，说不能因为一回挫折，就放下长远打算。","context"),
        say("十篇里，他先写怎样看清金朝的形势，又写南宋自己能做什么。《守淮》说兵力摊得太开就难互相照应，提出把兵集中在山阳、濠梁和襄阳，三处互相支援。《屯田》另讲粮食怎么备。","action"),
        say("有传本题作一一六五年进呈。《宋史》把《美芹十论》和其他进言连在一一七零年的召对后叙述，确切进呈年有异说。《宋史》只记讲和刚定，他的建议没有推行。","resolution"),
      ],
      actions:[
        pin("在符离失利","fuli","符离 · 1163年宋军失利","jin"),
        focus("在符离失利","fuli","fort","北伐受挫 · 符离","《总序》从这场失利讲到长远谋划"),
        step("先写怎样看清金朝",0,"先判断金朝形势、民心与动向"),
        {type:"focus-clear",cue:"兵力摊得太开"},
        step("兵力摊得太开",1,"守淮方案 · 三处集中驻兵"),
        steer("把兵集中在",[115.75,32.62,1.03],"由东到西看山阳、濠梁、襄阳 · 这是提议"),
        pin("山阳、濠梁和襄阳","shanyang","山阳 · 建议驻兵","plan"),
        pin("濠梁和襄阳","haoliang","濠梁 · 建议驻兵","plan"),
        pin("襄阳，三处","xiangyang","襄阳 · 建议驻兵","plan"),
        step("另讲粮食怎么备",2,"屯田方案 · 为守边备粮"),
      ],
      sources:[ten,bio,discussion],
    },
    {
      ...base,...camera("memory",defense,[117.43,31.32,1.15],"安徽滁州 · 江西上饶"),
      phase:"aftermath",when:"1170年代以后 · 任官与退居",area:"滁州 / 上饶带湖",
      heading:"有的建议留在奏书里，有的事他在地方做了",
      opening:"镜头由滁州的聚落移到上饶带湖。最后以辛弃疾回望少年时的词收尾。",
      caption:"滁州留官事 · 带湖留词与记",
      sites:["chuzhou","daihu"],
      quote:seedBooks,
      spoken:[
        say("《美芹十论》没能推行。后来辛弃疾去滁州做知州，看到战后人家散了、城和村落残破，就减轻征赋，招呼流散的人回来。","context"),
        say("做官和退居交错了好几回。回过身再看地图，江西上饶的带湖，是他后来闲居的地方，洪迈为这处居所写了《稼轩记》。他在一首词里想起少年渡江，又写到交给朝廷的方略。","action"),
        say(seedBooks.text,"quote"),
        say("这是词里记下的心事。在滁州，流散的人有了回乡的机会。他曾经想怎样恢复中原，那些没能施行的建议和这首词，把他的心事留了下来。","memory"),
      ],
      actions:[
        pin("去滁州做知州","chuzhou","滁州 · 战后招回居民"),
        mark("就减轻征赋","chuzhou","辛弃疾","xin-qiji","减轻征赋 · 招回流散居民","江西上饶的带湖"),
        steer("江西上饶的带湖",[118.18,29.57,1.37],"往南转到江西 · 上饶带湖只标区域"),
        pin("江西上饶的带湖","daihu","带湖 · 上饶退居处","memory"),
        mark("想起少年渡江","daihu","辛弃疾","xin-qiji","写词回望少年南归","这是词里"),
        original(seedBooks,"这是词里"),
      ],
      sources:[bio,poem,hong,daihu],
    },
  ],{eraLabel:"南宋与金",shortLabels:true});
}
