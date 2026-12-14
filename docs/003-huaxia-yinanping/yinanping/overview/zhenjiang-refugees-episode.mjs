import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const zhenjiangRefugeesId="civilian-late-zhenjiang-1842";
export const zhenjiangRefugeesTitle="镇江人举家逃难";

const fa=["法芝瑞《京口偾城录》卷一 · 城中、出逃水路与战后返城","https://www.shidianguji.com/book/CADAL02027740/chapter/1lah4xjjwia7c"];
const print=["中国哲学书电子化计划 · 《京口掌故丛篇》所收《京口偾城录》扫描","https://ctext.org/wiki.pl?chapter=8806449&if=en"];
const history=["《清史稿》卷三七二 · 海龄传与陈化成传","https://zh.wikisource.org/zh-hans/清史稿/卷372"];
const study=["Mark Elliott《Bannerman and Townsman》· 对读镇江亲历材料与清廷档案","https://elliott.scholars.harvard.edu/sites/g/files/omnuum10991/files/elliott/files/elliott_bannerman_and_townsman.pdf"];
const battle=["《京江晚报》· 鸦片战争镇江保卫战及英舰沿江进路","https://www.jsw.com.cn/2021/1215/1666673.shtml"];
const canal=["江苏宣传网 · 京口闸、古运河及入江关系","https://www.jsxc.gov.cn/whwy/whcc/202510/t20251015_87126.shtml"];
const dantu=["今日镇江 · 丹徒集镇与古运河入江口","https://pc.jrzjapp.cn/posts/axL5ZhBV"];
const jinsha=["金坛区政府 · 金沙老城与丹金溧漕河","https://www.jintan.gov.cn/html/czjt/2025/ELLHQAQM_0627/281271.html"];
const nandu=["常州市档案馆 · 溧阳南渡镇旧地及乡土书《南渡轶事》","https://dag.changzhou.gov.cn/html/daj/2013/PNPBIIAN_0516/14976.html"];
const treaty=["故宫博物院 · 中英签订《南京条约》","https://www.dpm.org.cn/court/event/157696.html"];
const wei=["彭明辉《外国史地引介与晚清史学》·《海国图志》原序与所据资料","https://history.nccu.edu.tw/upload/24/publication_file/287/7.%E5%BD%AD%E6%98%8E%E8%BC%9D%20%E5%A4%96%E5%9C%8B%E5%8F%B2%E5%9C%B0%E5%BC%95%E4%BB%8B%E8%88%87%E6%99%9A%E6%B8%85%E5%8F%B2%E5%AD%B8.pdf#page=9"];
const exchange=["伊犁州政府 · 林则徐在京口与魏源会晤","https://www.xjyl.gov.cn/xjylz/c116238/202212/ce392d0740d44a2cb146966017abca60.shtml"];

const sites={
  wusong:place("吴淞口 · 接关天培与陈化成篇",[121.513,31.396],history,"沿用上篇位置。黄浦江在这里接入长江。","right"),
  mouth:place("长江口内 · 走向参照",[121.365,31.515],battle,"英舰溯江的地图引导点。","below"),
  bend:place("长江干流 · 走向参照",[121.080,31.796],battle,"连接吴淞、江阴与镇江，虚线表示经过的河段。"),
  riverBend:place("长江中水面 · 走向参照",[120.58,32.02],battle,"用河面上的点指引视线，未指定舰队航迹。"),
  jiangyin:place("江阴江面 · 上溯经过的水域",[120.26,31.94],battle,"标相对方位。地图不是英舰航行日志。","below"),
  bendUp:place("长江干流 · 走向参照",[119.90,32.27],battle,"用于画江阴至焦山的大体走向。"),
  jiaoshan:place("焦山 · 镇江下游江面",[119.474,32.236],battle,"江中岛山为地理参照，炮台具体布置从略。","above"),
  zhenjiang:place("镇江府城 · 京口",[119.431,32.207],fa,"与关天培、陈化成篇沿用同一座镇江的图点，指旧城区域。","left"),
  jingkouGate:place("京口闸遗址一带 · 古运河入江参照",[119.442,32.211],canal,"今古通江运河遗址用于理解江河交会。法芝瑞只称被拦地点为闸口，不能与遗址画等号。","below"),
  dantu:place("丹徒镇 · 古运河旁旧集镇",[119.527,32.192],dantu,"标丹徒旧集镇沿古运河一带。法芝瑞说大船在丹徒镇等候，未指出具体泊处。","right"),
  danyang:place("丹阳旧城一带 · 丹阳水路",[119.581,31.997],fa,"以旧城区域定位。亲历记录记有后续返城及再避难时停靠丹阳。","right"),
  jinsha:place("金沙 · 今金坛老城",[119.572,31.745],jinsha,"按金沙老城区域定位。书中的靠岸处、女儿住处和亲戚租屋均未定位。","right"),
  nandu:place("南渡 · 今溧阳南渡镇",[119.370,31.487],nandu,"标南渡老镇所在区域。未给毕家桥、竹枝处、孙姓人家的夜泊村落定点。","left"),
  nanjing:place("江宁 · 今南京",[118.786,32.097],treaty,"按南京城定位。地图未指定签约舰船所在江面。","left"),
};

const base={map:"qing",segment:0,mapLayout:"zhenjiang-refugees",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-zhenjiang.svg",cellSize:96,columns:4,
    roles:["writer","officer","daughter","villager"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:zhenjiangRefugeesId+"-"+id,bounds,start,compactStart}});
const river=lens("river",[118.34,30.88,122.22,32.79],[120.40,31.89,1],[120.32,32.05,.91]);
const town=lens("town",[119.18,31.98,119.70,32.39],[119.45,32.198,1.0],[119.45,32.25,.92]);
const refuge=lens("refuge",[118.96,31.22,120.03,32.47],[119.53,31.92,1.01],[119.49,32.03,.93]);
const canalCountry=lens("canal",[118.94,31.25,119.90,32.11],[119.50,31.68,1.02],[119.50,31.77,.92]);
const aftermath=lens("aftermath",[118.38,31.72,119.83,32.53],[119.13,32.11,1],[119.14,32.17,.93]);
const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const panel=(cue,state,site="zhenjiang")=>({type:"zhenjiang-refugee-visual",cue,state,place:site,locate:false,panelHeight:156});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const route=(cue,path,direction,tone,traveler,travelMs,until)=>({...arrow(cue,path,direction,tone,traveler,until),
  travelMs,travelerCount:1,compact:true,priorityLabel:true,directionOverall:true});

export function zhenjiangRefugeesEpisode(){
  return episode(sites,[
    {
      ...base,...river,phase:"opening",when:"1842年 · 从吴淞到镇江",area:"吴淞口 / 江阴 / 镇江",
      heading:"沿长江西上，哪里是漕粮北运的关口",
      caption:"清代格局取1820年例 · 虚线标英舰溯江方向",
      opening:"先沿江认吴淞、江阴、镇江，再看南来的漕粮为何要从这里过江。",
      sites:["wusong","jiangyin","jiaoshan","zhenjiang","jingkouGate"],
      spoken:[
        say("上篇讲到吴淞失守，也把地图带到了镇江。现在把时间拨回一八四二年夏。英舰由长江口向西走，经过江阴一带，逼近镇江。江面上的焦山，就在镇江城东面。","context"),
        say("镇江又叫京口，在长江南岸。江南运河在这里通江。东南运往北方的漕粮，要从运河出来，过长江，再接江北的水路。英军控制这一段，便能截断运粮的路。镇江城里的人等到的，却是越来越多的出城消息。"),
      ],
      actions:[
        mark(null,"wusong","吴淞口 · 接上篇"),
        route("英舰由长江口向西走",["wusong","mouth","bend","riverBend","jiangyin","bendUp","jiaoshan"],"吴淞向西溯长江到镇江 · 走向示意","army","boat",10800,"江南运河在这里通江"),
        mark("经过江阴一带","jiangyin","江阴江面"),
        mark("逼近镇江","zhenjiang","镇江 · 长江南岸","qing"),
        mark("江面上的焦山","jiaoshan","焦山 · 镇江城东"),
        mark("江南运河在这里通江","jingkouGate","京口闸 · 古运河入江"),
        panel("东南运往北方的漕粮","canal"),
        panel("便能截断运粮的路","cutoff"),
      ],sources:[battle,canal,study],
    },
    {
      ...base,...town,phase:"action",when:"城破以前 · 出城受到限制",area:"镇江旧城 / 城内与城门",
      heading:"城里有守军，也有想先把家人送走的人",
      caption:"城门为示意 · 守城、查拿和勒索分别据不同材料",
      opening:"分清统领驻防兵的海龄和写下亲历的法芝瑞。",
      sites:["zhenjiang","jingkouGate"],
      spoken:[
        say("镇江负责驻防的清将叫海龄，官名京口副都统。他带的是驻在这座城里的八旗兵。战前官府严查所谓通敌的人，也限制居民出城。当地笔记和官府档案对读，可以看到查拿中有误抓，也有差役借机索钱。"),
        say("法芝瑞就是当时的镇江居民。他在《京口偾城录》里写，自己前些日子还在家里养病。听到沿海和上海的消息不一，女儿来问要不要搬走，长子也从江宁，也就是南京，派船来接。他最后让两个女儿先各自离开。"),
      ],
      actions:[
        mark(null,"zhenjiang","镇江 · 城内","qing"),
        character("清将叫海龄","zhenjiang","海龄","officer","京口副都统，统领驻防八旗","战前官府"),
        panel("也限制居民出城","gate"),
        panel("差役借机索钱","guards"),
        character("法芝瑞就是","zhenjiang","法芝瑞","writer","镇江亲历者，《京口偾城录》作者","自己前些日子"),
        panel("女儿来问要不要搬走","family"),
        panel("长子也从江宁","send"),
      ],sources:[fa,history,study],
    },
    {
      ...base,...town,phase:"action",when:"1842年 · 农历五月十九、二十日",area:"镇江城内 / 闸口未定位 / 丹徒镇",
      heading:"船缆和舵都被扣过，他在风里沿岸追船",
      caption:"据法芝瑞自记 · 出城闸口未细定 · 丹徒镇为船要等的地方",
      opening:"把张某的船和法芝瑞自己的出城经历分别摆出来。",
      sites:["zhenjiang","dantu"],
      spoken:[
        say("法芝瑞写，农历五月十九日他听说，河边有差役把停着的船缆和船舵扣下。有个张姓人交钱，船才得以解缆。法芝瑞让自己的大船先去丹徒镇等候。丹徒镇在旧城东面，沿古运河能到。"),
        say("第二天他带两位家眷出门，雇了小船，到一处闸口被十多名差役喝住。他上岸交钱才获准走，那条小船却已经走开。他就叫了一顶轿子，沿河岸往大船那边追。那天风很大，他病后坐不稳，直到傍晚才赶上大船。"),
      ],
      actions:[
        mark(null,"zhenjiang","镇江旧城 · 逃难起点","qing"),
        panel("把停着的船缆和船舵扣下","mooring"),
        panel("有个张姓人交钱","zhang"),
        mark("大船先去丹徒镇等候","dantu","丹徒镇 · 大船先去等候"),
        panel("到一处闸口被十多名差役喝住","toll"),
        panel("沿河岸往大船那边追","close"),
        route("沿河岸往大船那边追",["zhenjiang","dantu"],"沿古运河向东往丹徒镇 · 示意","civilian","party",6500),
        panel("直到傍晚才赶上大船","rejoin","dantu"),
      ],sources:[fa,print,dantu],
    },
    {
      ...base,...refuge,phase:"action",when:"农历五月二十一日 · 到金沙",area:"丹徒镇 / 金沙（金坛）",
      heading:"女儿赶来见母亲，船夫已经在催开船",
      caption:"家人的行动据法芝瑞 · 女儿住处与靠船地点未详",
      opening:"从丹徒一带转到金沙，再把到河边会面的家人分清。",
      sites:["dantu","jinsha"],
      spoken:[
        say("大船继续往内陆走，到了金沙，就是今天金坛老城一带。法芝瑞带次子去看寄住在那里的二女儿。二女儿听说母亲和嫂嫂就在河边，自己先赶到船上。法芝瑞跟回来时，船里几个人已经在哭。"),
        say("他写，那时谁也不知道下一次什么时候能见。船夫催着开船，他劝女儿先下去。女儿哭着上了岸，船又往前走。后来两家人还有一次重逢，这趟船先把他们分开了。"),
      ],
      actions:[
        mark(null,"dantu","丹徒镇 · 上一站"),
        route("继续往内陆走",["dantu","jinsha"],"南 ↓ 往金坛金沙 · 行程方向示意","civilian","boat",6700,"寄住在那里的二女儿"),
        mark("到了金沙","jinsha","金沙 · 今金坛老城"),
        character("寄住在那里的二女儿","jinsha","法芝瑞的二女儿","daughter","从寄住处赶到河边见家人","船夫催着"),
        panel("自己先赶到船上","meeting","jinsha"),
        panel("船夫催着开船","departure","jinsha"),
        panel("女儿哭着上了岸","shore","jinsha"),
      ],sources:[fa,print,jinsha],
    },
    {
      ...base,...canalCountry,phase:"action",when:"农历五月二十二、二十三日 · 往南渡",area:"金沙 / 毕家桥位置未详 / 溧阳南渡",
      heading:"田和路都淹了，有人把竹枝插进水里",
      caption:"只标金沙与南渡之间的走向 · 毕家桥及夜泊村不定点",
      opening:"讲何友云受托，再看洪水里一只船怎样认出路。",
      sites:["jinsha","nandu"],
      spoken:[
        say("次日到毕家桥，法芝瑞遇见亲戚何友云，嘱他奉母到溧阳乡下。桥的确切位置现在未能核定。船再往南渡去，作者看见大水漫开，岸上只露出高低不一的草。靠水住的人把竹枝插进水里，船夫才有可认的路。"),
        say("天色晚了，南渡还远。他们找了个十几户人家的村落停船，停稳时已黑。法芝瑞只写问得村里有人姓孙，没记村名，也没留下插竹枝的人的姓名。第二天船到了南渡镇。今天能对上的，是溧阳的这个老镇。"),
      ],
      actions:[
        mark(null,"jinsha","金沙 · 上一站"),
        panel("到毕家桥","bridge","jinsha"),
        panel("遇见亲戚何友云","kin","jinsha"),
        panel("船再往南渡去","close","jinsha"),
        route("船再往南渡去",["jinsha","nandu"],"金沙往西南到南渡 · 中途水路未详","civilian",null,8700),
        mark("船再往南渡去","nandu","南渡方向 · 还在途中"),
        panel("看见大水漫开","flood","nandu"),
        panel("把竹枝插进水里","bamboo","nandu"),
        panel("十几户人家的村落停船","night","nandu"),
        mark("第二天船到了南渡镇","nandu","南渡 · 今溧阳南渡镇"),
      ],sources:[fa,print,jinsha,nandu],
    },
    {
      ...base,...river,phase:"action",when:"1842年7月 · 返回又遇城陷",area:"金沙 / 丹阳 / 镇江旧城",
      heading:"他又回了镇江，城却在几天后失守",
      caption:"返程据《京口偾城录》· 7月21日为公历",
      opening:"从离城的水路回到战时的镇江，辨认亲历和守城记录各写了什么。",
      sites:["jinsha","danyang","zhenjiang","jiaoshan"],
      spoken:[
        say("后来法芝瑞和家人分头走，让儿子们先送家眷到南京。他自己回金沙看女儿，又经丹阳回镇江。这在城陷以前。七月二十一日，英军攻进镇江，八旗守军在入城处和街巷中抵抗。百姓和驻防兵的家属也被困在城里，英军进城后发生了劫掠。"),
        say("《清史稿》把海龄和家人的死记为殉难，也留下他阻拦百姓出城的记载。法芝瑞记录了海龄死法的不同传闻，说没有实据。他自己出城后又在金沙见到二女儿，女儿拉住他的衣服哭。这里能说清楚的是这次重逢。"),
      ],
      actions:[
        mark(null,"jinsha","金沙 · 法芝瑞返看女儿"),
        route("又经丹阳回镇江",["jinsha","danyang","dantu","zhenjiang"],"北 ↑ 法芝瑞返回镇江 · 行程方向示意","civilian","boat",6500,"七月二十一日"),
        mark("又经丹阳回镇江","danyang","丹阳 · 经停"),
        mark("七月二十一日","zhenjiang","镇江 · 1842年7月21日失守","army"),
        panel("八旗守军在入城处和街巷中抵抗","fall"),
        panel("英军进城后发生了劫掠","families"),
        panel("把海龄和家人的死记为殉难","accounts"),
        panel("又在金沙见到二女儿","reunion","jinsha"),
      ],sources:[fa,history,study,battle],
    },
    {
      ...base,...aftermath,phase:"aftermath",when:"议和后 · 又一次回到镇江",area:"镇江旧城 / 南京",
      heading:"回去的人看见瓦砾，也有人出来收殓",
      caption:"城中所见及善后据法芝瑞记述 · 不采用未经互证的总伤亡数字",
      opening:"先在年表交代议和，再用返城者记下的瓦砾和收殓说清战后的生活。",
      sites:["zhenjiang","nanjing"],
      spoken:[
        say("八月二十九日，清廷与英国在南京签约。和议以后，法芝瑞又坐船回镇江。他看到，先前繁华的西城一片瓦砾，没烧掉的房子也多被翻掠。先在附近乡村避难的居民陆续回来。他写，回来的人多已消瘦，许多人家有人患病，年纪大的，有人没撑过去。","resolution"),
        say("他还记，有人在城西南设局收殓死者、赈济饥民。也有回城的人去告抢掠，差役却又向他们索要钱物。有人把死者收进棺木，有人想讨回家里的东西。条约已经签完，这些人还有各自的难处。","memory"),
      ],
      actions:[
        mark(null,"zhenjiang","镇江 · 战后返城"),
        mark("清廷与英国在南京签约","nanjing","江宁 · 今南京"),
        panel("清廷与英国在南京签约","treaty","nanjing"),
        orient("法芝瑞又坐船回镇江","东 → 视线回到镇江旧城 · 导览转场",[119.43,32.2,1.26]),
        panel("先前繁华的西城一片瓦砾","rubble"),
        panel("居民陆续回来","return"),
        panel("在城西南设局收殓","relief"),
        character("在城西南设局收殓","zhenjiang","城西南设局的人","villager","收殓死者、赈济饥民","差役却又"),
        panel("差役却又向他们索要钱物","loss"),
      ],sources:[fa,treaty,study],
    },
    {
      ...base,...river,phase:"aftermath",when:"1842年以后 · 城中人的笔记与海外地理书",area:"镇江 / 长江下游",
      heading:"镇江留下两类问题，也留下两本书的来路",
      caption:"法芝瑞记亲历 · 《海国图志》接林则徐交给魏源的资料",
      opening:"从幸存者留下的纸页回到这座城，再接魏源所整理的资料。",
      sites:["zhenjiang","nanjing"],
      relatedStories:[link("emotion-ed-wei-yuan","魏源与《海国图志》")],
      spoken:[
        say("后人读《京口偾城录》，能看见法芝瑞怎样听到消息、把家人送走，又怎样找到能泊船的村子。清廷档案和英军记录能帮助对照守城和城陷，却少有出城人家留下的这些细节。那几根竹枝，正是走过那段水路的人记下来的。","memory"),
        say("同一座镇江，前一年还有另一份纸稿经过。林则徐赴戍途中在那里把译编的海外材料交给魏源。下一篇接着看，这些资料怎样被编进《海国图志》，读书的人怎样去认识海上来的对手。","transition"),
      ],
      actions:[
        mark(null,"zhenjiang","镇江 · 亲历笔记所记之城"),
        panel("后人读《京口偾城录》","memoir"),
        panel("清廷档案和英军记录","perspectives"),
        panel("那几根竹枝","bambooMemory"),
        panel("把译编的海外材料交给魏源","manuscript"),
        focus("被编进《海国图志》","zhenjiang","book","下一篇 · 魏源与《海国图志》","从林则徐交出的海外资料讲起"),
      ],sources:[fa,study,exchange,wei],
    },
  ],{eraLabel:"清道光年间",shortLabels:true});
}
