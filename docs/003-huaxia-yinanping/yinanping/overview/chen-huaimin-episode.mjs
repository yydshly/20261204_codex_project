import {arrow,character,episode,link,place,point,say} from "./pre-qin-episode-tools.mjs";

export const chenHuaiminId="emotion-hero-chen-huaimin";
export const chenHuaiminTitle="陈怀民与武汉空战";

const diary=["《空军军官双月刊》第172期 · 武汉三镇、陈怀民生平和4月28日日记转录","https://www.mnd.gov.tw/File/18674#page=13"];
const dispatch=["涂文学 · 武汉空战，内引1938年4月30日中央社《四·二九空战记实》与《大公报》","https://www.dxh.gov.cn/YXLKG_16692/wszl/202601/P020260115589115365041.pdf#page=42"];
const airport=["《湖北日报》· 王家墩机场的空战往事","https://news.hubeidaily.net/mobile/c_3481281.html"];
const museum=["南京抗日航空烈士纪念馆 · 馆方讲述陈怀民的最后一次飞行","https://zschina.nanjing.gov.cn/lyzx/202508/t20250813_5627601.html"];
const family=["中国宁波网 · 侄子陈德回忆银元和柑橘","https://news.cnnb.com.cn/system/2018/11/06/008802605.shtml"];
const cctv=["央视网 · 日记、公开信节录与汉口的追悼会","https://m.news.cntv.cn/2015/06/16/ARTI1434416437977897.shtml"];
const brothers=["《湖北日报》· 陈家所存的军博收藏清单","https://epaper.hubeidaily.net/pc/attachment/202505/02/de86d813-2461-4e30-9113-d969e3f30828.pdf#page=1"];
const letters=["《湖北日报》· 陈德谈姑母陈难的三封信及后来寻找美惠子的经过","https://news.hubeidaily.net/pc/c_4677984.html"];
const nephew=["新华网 · 陈德谈追悼会和妹妹写信的缘由","https://www.xinhuanet.com/mil/2015-05/25/c_127836781_2.htm"];
const boats=["卢国伦回忆宜昌大撤退 · 新华网转载","https://www.xinhuanet.com/mil/2015-08/20/c_128148857.htm"];
const geo=["今河道简化 · © OpenStreetMap 贡献者，ODbL","https://www.openstreetmap.org/copyright"];
const tiles=["OpenFreeMap · OpenMapTiles 水系","https://openfreemap.org/"];
const places={
  wuhan:place("武汉 · 长江中游",[114.305,30.593],diary,"取武汉市区约位。日记和家人的回忆落在同一座城，不把图标当作住处或坠机点。","left"),
  nanjing:place("南京 · 1937年12月失守",[118.79,32.06],diary,"长江下游，武汉在它的上游。","right"),
  hankou:place("汉口 · 汉水以北",[114.284,30.592],diary,"长江与汉水相会处的商埠。追悼会只标到汉口。","right"),
  hanyang:place("汉阳 · 汉水以南",[114.256,30.55],diary,"汉水南岸，隔江望武昌。","left"),
  wuchang:place("武昌 · 长江对岸",[114.312,30.544],diary,"与汉口、汉阳隔长江相望。","right"),
  yangtze:place("长江",[114.319,30.602],geo,"长江从西南流向东北，在武昌与汉口之间接纳汉水。","right"),
  han:place("汉水",[114.204,30.586],geo,"向东汇入长江，北岸汉口，南岸汉阳。","left"),
  field:place("王家墩 · 汉口机场旧址一带",[114.245,30.606],airport,"今武汉中央商务区一带。标出武汉空军基地，不复原具体跑道。","left"),
  zhenjiang:place("镇江 · 出生地",[119.45,32.2],diary,"陈怀民生于江苏镇江。","left"),
  shanghai:place("上海 · 参加学生义勇军",[121.47,31.23],diary,"一九三二年，参加十九路军的学生义勇军。标到上海地区。","right"),
  hangzhou:place("杭州 · 笕桥航校",[120.22,30.33],diary,"自一九三三年起在笕桥求学。","left"),
  border:place("皖赣交界 · 来向",[116.6,29.9],dispatch,"以安徽、江西交界地带示来向，不断定起飞机场或过境点。","right"),
  huanggang:place("黄冈 · 武汉以东",[114.879,30.456],dispatch,"据武汉地方文史资料，中苏飞行员在黄冈与武汉之间迎战。标明空域范围，不作交战坐标。","right"),
  xiaogan:place("孝感 · 武汉西北",[113.92,30.93],dispatch,"中苏机群出发地之一。各地标至城市一级，不给陈怀民个人指定出发机场。","left"),
  nanchang:place("南昌 · 武汉东南",[115.86,28.68],dispatch,"同一天参加迎战的飞机也有从南昌起飞的。","right"),
  tokyo:place("东京 · 1987年寻人",[139.69,35.68],letters,"据陈家后人讲述，友人于一九八七年秋在东京找到美惠子。这里不指认她战时的住址。","right"),
  yichang:place("宜昌 · 入川门户",[111.29,30.69],boats,"长江上游方向，下一篇看来自下游的人和机器怎样转运。","left"),
};
// 今河道只作定位。两条线汇在汉水入江口，不推定战时江岸。
const confluence=[114.295,30.568];
const rivers=[
  {part:"changjiang",open:true,outline:[[114.191,30.441],[114.223,30.471],[114.241,30.477],[114.255,30.497],[114.256,30.508],[114.278,30.535],[114.284,30.553],confluence,[114.311,30.592],[114.339,30.629],[114.356,30.656],[114.373,30.675],[114.392,30.685],[114.43,30.695]]},
  {part:"hanshui",open:true,outline:[[114.074,30.598],[114.081,30.596],[114.121,30.594],[114.134,30.585],[114.139,30.593],[114.151,30.596],[114.169,30.606],[114.173,30.603],[114.172,30.589],[114.186,30.582],[114.204,30.586],[114.218,30.575],[114.235,30.573],[114.248,30.567],[114.273,30.563],[114.282,30.567],confluence]},
];
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:"chen-"+id,bounds,start,compactStart}});
const middle=camera("middle",[109,27.5,122,35.3],[116.4,31.52,.97],[116.6,32.83,.72]);
const town={...camera("town",[114.137,30.491,114.418,30.667],[114.28,30.578,.99],[114.278,30.606,.76]),cityPlan:rivers};
const front=camera("front",[112.25,28,117.64,32],[114.99,29.85,.82],[115.18,30.81,.63]);
const home=camera("home",[117.08,29.59,123.6,33.3],[120.47,31.41,.94],[120.53,32.25,.71]);
const across=camera("across",[107,22,146,45],[127,33,.94],[127.7,37.93,.74]);
const west=camera("west",[109.44,28.57,116.12,32.81],[112.9,30.65,.93],[112.94,31.46,.76]);
const base={map:"wartime-control",segment:0,mapLayout:"chen-huaimin",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-chen-huaimin.svg",cellSize:96,columns:6,
    roles:["pilot","student","mother","sister","brother","reader"],caption:"人物图标区分身份，位置随讲述主题标示。飞机只示机群来向。"}};
const pin=(cue,place,label,owner="city")=>({type:"city-control",cue,place,label,owner:"chen-"+owner});
const person=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const path=(cue,from,to,direction,tone,until,traveler="direction")=>({
  ...arrow(cue,[from,to],direction,"chen-"+tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:traveler==="plane"?2150:3500,...(tone==="look"&&{riverTrack:"Yangtze"})});
const card=(cue,state,place="wuhan",extras={})=>({type:"chen-huaimin-visual",cue,state,place,locate:false,panelHeight:143,...extras});
const local={...base,...town,sites:["wuhan","field"],area:"武汉 / 汉口",caption:"武汉城区约位 · 今水系示意"};

export function chenHuaiminEpisode(quote){
  return episode(places,[
    {
      ...base,...middle,phase:"opening",when:"1938年春 · 回到4月",area:"南京 / 武汉",
      heading:"从河边的日记，翻到起飞前的那一页",
      caption:"沿长江向西看 · 两城位置",sites:["nanjing","wuhan"],
      opening:"从乌斯浑河回到同年春天。先沿长江从南京往上游找武汉，再读陈怀民在起飞前一夜写下的话。",
      spoken:[
        say("周保中的日记里，记着乌斯浑河边牺牲的女战士。把日历往前翻到同一年的四月，武汉也留下了一页日记。写日记的人叫陈怀民。","context"),
        say("先看长江下游的南京。一九三七年十二月，南京失守。沿着长江往西看，上游的武汉成了全国指挥抗战的重心。日军的飞机一再来袭。"),
      ],
      actions:[pin(null,"wuhan","武汉 · 1938年春"),card("四月","april"),person("陈怀民","wuhan","陈怀民","pilot","中国空军飞行员","先看长江"),
        pin("南京","nanjing","南京 · 已失守","loss"),card("南京失守","center","nanjing"),
        path("往西看","nanjing","wuhan","向西看武汉","look","一再来袭"),card("指挥抗战","hub")],
      sources:[diary,dispatch,airport],
    },
    {
      ...local,phase:"action",when:"1938年春 · 两江交汇",heading:"从汉口机场望出去，江边就是人家",
      sites:["yangtze","han","hankou","hanyang","wuchang","field"],caption:"武汉三镇 · 今河道示意",
      opening:"长江和汉水在这里交汇。先找到分居两江岸边的三镇，再往汉口西北看王家墩。",
      spoken:[
        say("把地图拉近。粗的蓝线是长江，从西边汇进来的是汉水。汉水北岸的汉口，商铺林立。南岸是汉阳，工厂多。隔着长江，是武昌。"),
        say("货物沿江往内地运，铁路又把南北连起来。就在汉口的西北边，王家墩有一座机场。守卫武汉的飞行员，得一次次从这里起飞。"),
      ],
      actions:[card("长江","rivers","hankou"),
        {...point("长江","yangtze"),symbol:"label",tone:"chen-river"},{...point("汉水","han"),symbol:"label",tone:"chen-river"},
        pin("北岸","hankou","汉口"),pin("南岸","hanyang","汉阳"),pin("武昌","wuchang","武昌"),
        card("货物","cargo","hankou"),pin("王家墩","field","王家墩机场","air"),card("王家墩","base","field")],
      sources:[diary,airport,dispatch,geo,tiles],
    },
    {
      ...base,...home,phase:"action",when:"1916年至1937年 · 回看求学时",area:"镇江 / 上海 / 杭州",
      heading:"在上海看见空袭，后来他去笕桥学飞行",
      caption:"成长经历 · 地点按先后标出",sites:["zhenjiang","shanghai","hangzhou"],
      opening:"陈怀民原名陈天民。在镇江出生，在上海参加学生义勇军，后来进了杭州笕桥的中央航校。",
      spoken:[
        say("陈怀民是怎么当上飞行员的？他原名陈天民，一九一六年生在江苏镇江。十几岁时，他在上海参加了学生义勇军。看见日机轰炸，军民死伤，他立志进空军。"),
        say("一九三三年，他考进杭州笕桥的中央航校。毕业后，他成了中国空军第四大队的飞行员，参加过保卫上海、南京的战斗。"),
      ],
      actions:[pin(null,"zhenjiang","镇江 · 出生地"),card("原名","youth","zhenjiang"),
        pin("上海","shanghai","上海 · 义勇军"),person("在上海","shanghai","陈天民","student","学生义勇军","一九三三年"),card("学生义勇军","decide","shanghai"),
        pin("杭州","hangzhou","杭州 · 笕桥","air"),card("笕桥","school","hangzhou"),
        person("第四大队","hangzhou","陈怀民","pilot","空军第四大队")],
      sources:[diary,cctv,letters],
    },
    {
      ...local,phase:"action",when:"1938年4月28日 · 回家",heading:"一块银元，买了等他回来吃的橘子",
      opening:"侄子陈德讲过那天的银元和柑橘。陈怀民自己在日记中写下的，是临别时没能开口说的话。",
      spoken:[
        say("回到武汉。这年二月，陈怀民已经在空战中负过伤。四月二十八日，再次出战前，他回去看望父母。"),
        say("据侄子陈德回忆，叔叔临走时，给母亲留了一块银元。母亲买回一些柑橘，想等儿子下次回来吃。"),
        say("有些话他在家没说出口。他怕父母听了难受，又怕他们替自己担心。那天夜里，回到宿舍，他把这些话写进了日记。"),
      ],
      actions:[pin(null,"wuhan","武汉 · 城区约位"),card("回到武汉","return"),person("陈怀民","wuhan","陈怀民","pilot","二月曾负伤","据侄子"),
        person("给母亲","wuhan","母亲","mother","临别的银元","有些话"),card("银元","coin"),card("柑橘","fruit"),card("宿舍","notebook")],
      sources:[diary,family,cctv,geo,tiles],
    },
    {
      ...local,phase:"action",when:"4月28日夜 · 日记",heading:"他把没说出口的话写给了谁",
      caption:"日记转录 · 原句重新排印",
      opening:"这段话出自日记。引文照录，其他部分只讲大意，未把它当作已经交到父母手里的信。",
      spoken:[
        say("日记里，他说，自己常常在空中作战。说不定哪一天，就回不来了。他惦记的是，到那时，父母怎么办。他写道，"),
        say(quote.text,"quote"),
        say("紧接着，他又托付哥哥、姐姐、弟弟、妹妹，盼他们继续投身抗日。后来，妹妹陈难也拿起了笔。她要写给一个从没见过面的人。"),
      ],
      actions:[pin(null,"wuhan","武汉 · 4月28日夜","ink"),card("日记里","parents","wuhan",{material:"chen-pages"}),
        card(quote.text,"diary","wuhan",{text:quote.text}),card("紧接着","kin"),
        person("妹妹陈难","wuhan","陈难","sister","陈怀民的妹妹"),card("妹妹陈难","question")],
      sources:[diary,cctv,letters,geo,tiles],
    },
    {
      ...base,...front,phase:"action",when:"1938年4月29日下午 · 武汉空战",area:"皖赣交界 / 武汉 / 黄冈",
      heading:"从东面来袭的机群，遇上从三地升空的飞行员",
      caption:"虚线示机群来向 · 非个人航迹",sites:["wuhan","border","huanggang","hankou","xiaogan","nanchang"],
      opening:"按武汉文史资料标示机群的大方向。武汉和黄冈之间是一片空域，飞机图标不代表架数，也不指定陈怀民个人的起飞点。",
      spoken:[
        say("四月二十九日下午，日军机群从安徽、江西交界的方向，往西飞进湖北，直奔武汉。汉水边，汉口和汉阳都有民房被炸。"),
        say("中国空军和苏联援华志愿队升空迎战。看地图，除了汉口，还有西北边的孝感、东南边的南昌，都有飞机起飞。"),
        say("从武汉往东，直到黄冈一带，两边的飞机在空中相遇。陈怀民也参加了这场空战。"),
      ],
      actions:[pin(null,"wuhan","武汉"),card("四月二十九日","raid"),pin("安徽","border","皖赣交界","loss"),
        path("往西飞","border","wuhan","日机西来","raid","中国空军","plane"),card("汉水边","homes"),
        card("中国空军","allies"),pin("除了汉口","wuhan","武汉 · 汉口","air"),path("除了汉口","hankou","huanggang","汉口升空","air","孝感","plane"),
        pin("孝感","xiaogan","孝感","air"),path("孝感","xiaogan","huanggang","孝感起飞","air","南昌","plane"),
        pin("南昌","nanchang","南昌","air"),path("南昌","nanchang","huanggang","南昌起飞","air","黄冈","plane"),
        card("从武汉往东","sky"),pin("从武汉往东","wuhan","武汉","city"),pin("黄冈","huanggang","黄冈","city"),
        person("陈怀民","wuhan","陈怀民","pilot","武汉上空")],
      sources:[dispatch,airport,museum,nephew],
    },
    {
      ...local,phase:"resolution",when:"4月29日至次日 · 等待返航",heading:"空战次日的消息里，有四个字「迄今未归」",
      caption:"武汉上空 · 不标撞击点",sites:["wuhan","hanyang","hankou"],
      opening:"空战次日的电讯还不能确定撞机者的姓名。把当时地面上知道的事和后来纪念馆的讲述分开。",
      spoken:[
        say("地面上的人仰着头，看见一架中国飞机撞上了日机。可飞机上的人是谁？四月三十日，中央社的报道说，一时还没查清。说到陈怀民，报道里有四个字，迄今未归。","resolution"),
        say("后来，南京抗日航空烈士纪念馆讲到这一战，记下了陈怀民的名字。他的飞机受了重创。他驾机撞向日机，在武汉上空牺牲了。","resolution"),
        say("母亲买来的橘子，没能等到他。到了六月，汉口为他举行了追悼会。","resolution"),
      ],
      actions:[pin(null,"wuhan","武汉上空","air"),card("仰着头","watch"),card("四月三十日","dispatch"),
        card("迄今未归","missing"),card("纪念馆","record"),
        person("记下了","wuhan","陈怀民","pilot","四二九空战牺牲","到了六月"),card("牺牲了","loss"),
        card("母亲买来","wait"),pin("汉口为他","wuhan","汉口 · 追悼会","ink"),card("追悼会","tribute","hankou")],
      sources:[dispatch,museum,family,cctv,geo,tiles],
    },
    {
      ...local,phase:"aftermath",when:"1938年 · 妹妹读到的家书",heading:"一封写给日本飞行员的家书",
      caption:"陈家后人讲述 · 未标私人住址",sites:["wuhan","hankou"],
      opening:"陈怀民的妹妹原名陈天乐。按侄子陈德的讲述，哥哥牺牲后，她看到一封日本妻子写给丈夫的家书。",
      spoken:[
        say("陈怀民的妹妹，原来叫陈天乐。哥哥遇难后，她改名叫陈难。","memory"),
        say("据陈家后人讲，后来在一名日军飞行员的遗物里，发现了一封家书。写信的是他的妻子美惠子。她在信里讲，丈夫飞在天上的时候，自己在家里怎样担心受怕。","memory"),
        say("陈难读到这里，想到自己失去了哥哥，写信的人也失去了丈夫。她决定给美惠子写封信。","memory"),
      ],
      actions:[pin(null,"wuhan","武汉 · 陈家往事","ink"),card("妹妹","sister"),person("陈天乐","wuhan","陈天乐","sister","陈怀民的妹妹","改名"),
        person("改名","wuhan","陈难","sister","哥哥遇难后改名"),card("家书","incoming"),card("美惠子","wife"),card("失去了哥哥","two")],
      sources:[nephew,letters,cctv,geo,tiles],
    },
    {
      ...base,...across,phase:"aftermath",when:"1938年及半个世纪后 · 陈难的信",area:"武汉 / 东京",
      heading:"她有话要对海那边的人说",caption:"东京为1987年寻人地 · 非战时邮路",sites:["wuhan","tokyo"],
      opening:"先读当年公开发表的文字，再说陈家人后来怎样寻找美惠子。地图不把报纸的传播画成信件送达。",
      spoken:[
        say("陈难在信里说，哥哥保卫自己的国家，和对方没有私仇。她盼美惠子也能站出来，制止日本军阀的侵略。她说，只要侵略不停，中国人就绝不会屈服。","memory"),
        say("这封公开信登上了《武汉日报》。那一年，美惠子本人读到没有？单凭报纸上的这封信，还不能断定。","memory"),
        say("据陈德回忆，一九八七年，姑母又写了一封。那年秋天，友人在东京找到美惠子。她托人向陈难道谢。两个人最终没能见上一面。","memory"),
      ],
      actions:[pin(null,"wuhan","武汉 · 公开信","ink"),person("陈难","wuhan","陈难","sister","致美惠子","那年秋天"),
        card("信里说","letter","wuhan",{material:"chen-pages"}),card("制止","peace"),card("绝不会屈服","refuse"),
        card("武汉日报","paper"),card("一九八七年","again"),pin("东京","tokyo","东京 · 1987年","city"),
        card("东京","tokyo","tokyo"),person("找到美惠子","tokyo","美惠子","reader","陈家人回忆"),card("道谢","thanks","tokyo")],
      sources:[letters,cctv,nephew],
    },
    {
      ...base,...west,phase:"aftermath",when:"后来与下一站 · 回到1938年秋",area:"武汉 / 宜昌",
      heading:"日记进了博物馆，地图回到长江边",caption:"向西看宜昌 · 非轮船航迹",sites:["wuhan","yichang"],
      opening:"陈天和捐出了弟弟的日记。回到一九三八年，沿长江再向西，看宜昌码头上等船的人。",
      spoken:[
        say("还记得起飞前的那页日记吗？陈怀民的哥哥陈天和，后来把弟弟的日记捐给了中国人民革命军事博物馆。今天在汉口，还有一条路，叫陈怀民路。","memory"),
        say("再回到一九三八年秋天。从武汉沿长江往西看，宜昌码头上，挤满了等船进四川的人，岸上还堆着工厂的机器。船舱就那么大。卢作孚和船员们，怎么把人和机器运进四川？","transition"),
      ],
      actions:[pin(null,"wuhan","武汉 · 汉口","ink"),card("日记吗","kept"),person("陈天和","wuhan","陈天和","brother","陈怀民的哥哥","今天在"),
        card("捐给","museum"),card("陈怀民路","street"),card("再回到","autumn"),
        path("往西看","wuhan","yichang","沿江西望","look","卢作孚"),pin("宜昌","yichang","宜昌 · 入川门户"),
        card("宜昌码头","boats","yichang"),card("卢作孚","next","yichang")],
      sources:[brothers,cctv,boats],relatedStories:[link("emotion-sent-lu-zuofu","宜昌码头挤满了人")],
    },
  ],{eraLabel:"民国 · 武汉空战",shortLabels:true});
}
