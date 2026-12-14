import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const jiadingId="emotion-ed-jiading-1645";
export const jiadingTitle="嘉定 · 城里先煮饭，后来搬砖";

const account=["朱子素《嘉定屠城纪略》· 嘉定与娄塘记事","https://zh.wikisource.org/zh-hans/嘉定屠城紀略"];
const accountVariant=["朱子素《嘉定乙酉纪事》传本","https://zh.wikisource.org/zh-hant/嘉定乙酉紀事"];
const ming=["《明史》卷二七七 · 侯峒曾、阎应元","https://zh.wikisource.org/zh-hans/明史/卷277#侯峒曾"];
const record=["计六奇《明季南略》卷九 · 侯黄及城破收殓","https://zh.wikisource.org/wiki/明季南略/卷09#侯峒曾守嘉定城"];
const wallText=["计六奇《明季南略》卷九 · 黄淳耀题壁传文","https://zh.wikisource.org/wiki/明季南略/卷09#黃淳耀、淵耀同守禦嘉定城"];
const court=["故宫博物院 · 南明弘光政权及其覆灭","https://www.dpm.org.cn/court/event/159031.html"];
const town=["上海市人民政府 · 嘉定古城墙与城内遗迹","https://www.shanghai.gov.cn/jdgk/index.html"];
const loutang=["央广网转上海嘉定 · 娄塘老镇地名沿革","https://m.cnr.cn/shanghai/news/xwzt/20230725/t20230725_526344310.html"];
const tablet=["上海市民政局 · 汇龙潭公园侯黄纪念碑","https://mzj.sh.gov.cn/lnb-lyxx/20230612/fc775f6c0f6e4934bc5bbe5aef10a25a.html"];
const temple=["嘉定区文广局 · 西林庵旧址与陶庵留碧碑","https://www.shtzb.org.cn/shtzw/shtzw2017/n3718/n3736/u1ai1879921.html"];
const familyStudy=["中央研究院 · 大木康谈明末清初的嘉定侯家","https://mingqing.sinica.edu.tw/mingchingadminweb/SysModule/mvc/friendly_print.aspx?id=1070"];
const counting=["中央研究院近史所集刊第八十三期 · 嘉定屠杀地点与次数的不同口径","https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_1571.pdf#page=16"];

const places={
  yangzhou:place("扬州 · 长江北岸",[119.42,32.39],court,"接前篇。嘉定居民听到扬州失守的消息，消息所走的路不详。","right"),
  nanjing:place("南京 · 弘光朝廷已覆亡",[118.8,32.05],court,"南京易手后，嘉定县发生了反复的争夺。","left"),
  jiading:place("嘉定 · 长江口南侧",[121.25,31.39],account,"沿用扬州篇末嘉定旧城约位。","right"),
  loutang:place("娄塘 · 今嘉定北部",[121.211,31.423],loutang,"用今娄塘老镇一带指示战事发生区域。砖桥战场未定具体点。","left"),
  wushong:place("吴淞 · 今吴淞口一带",[121.495,31.389],account,"李成栋军由吴淞一带活动。仅取大致方位，具体营址未详。","right"),
  eastGate:place("东关一带 · 旧城东侧",[121.264,31.386],town,"东关外有船只停泊的记载。历史城墙点和船泊处仅按方位示意。","right"),
  westGate:place("西门 · 今西城墙一带",[121.238,31.387],town,"旧城西边有城墙遗址。故事点用于方位参照。","left"),
  southGate:place("南门一带",[121.250,31.375],town,"取南城墙一带。史书记载有人试图从南门离城。","right"),
  northGate:place("北门一带",[121.250,31.398],account,"朱子素记守北门分工。只在旧城简图示方位。","right"),
  westTemple:place("西林庵旧址一带",[121.241,31.381],temple,"后立陶庵留碧碑在今上海大学嘉定校园一带；原僧舍建筑无存。","left"),
  huilong:place("汇龙潭公园 · 侯黄纪念碑",[121.251,31.381],tablet,"园在塔城路299号，标公园范围，非碑的测绘坐标。","right"),
  jiangyin:place("江阴 · 长江南岸",[120.267,31.909],ming,"与下一篇江阴旧城定位相同。江阴与嘉定是同年不同地方的事。","left"),
};

const base={map:"qing-south",segment:1,physical_map:false,mapLayout:"jiading",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"}};
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:jiadingId+"-"+id,bounds,start,compactStart}});
const delta=camera("river-mouth",[117.6,30.4,122.55,33.2],[120.09,31.95,1.05],[120.09,32.01,.94]);
const coast=camera("coast",[121.1,31.23,121.65,31.62],[121.35,31.405,1.08],[121.35,31.43,.97]);
const local={
  ...camera("old-town",[121.212,31.347,121.29,31.43],[121.25,31.387,1.18],[121.25,31.398,1.02]),
  physical_map:true,initialTerritories:[],contextMap:{replaceTerritories:true,references:[]},
  fullMapContext:{contextMap:null,initialTerritories:undefined},
  // Schematic of the old walls, anchored by the preserved west and south sections.
  cityPlan:[{part:"old",outline:[
    [121.250,31.399],[121.259,31.397],[121.264,31.391],[121.264,31.382],
    [121.258,31.377],[121.249,31.375],[121.241,31.377],[121.237,31.383],
    [121.238,31.392],[121.242,31.396],
  ]}],
};
const mark=(cue,point,label,owner="reference")=>({type:"city-control",cue,place:point,label,owner});
const pan=(cue,guidance,view)=>({...callout(cue,guidance),view});
const card=(cue,state,point="jiading",options={})=>({type:"jiading-visual",cue,state,place:point,locate:false,panelHeight:130,...options});
const move=(cue,path,label,tone,traveler,until)=>({
  ...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3400,
});
const historic="1645年南京易手后 · 以城点标地方变化";
const oldTown="嘉定旧城为方位示意 · 史料未定的屋址与路径从略";

export function jiadingEpisode(quote){
  return episode(places,[
    {
      ...base,...delta,phase:"opening",when:"1645年农历五月、六月 · 南京失守以后",area:"扬州 / 南京 / 嘉定",
      heading:"扬州失守的消息传到长江口",
      opening:"沿用上一幕的嘉定点，先看它和扬州、南京各在什么位置。",
      caption:historic,sites:["yangzhou","nanjing","jiading"],
      spoken:[
        say("上一篇从扬州沿长江走到嘉定。嘉定在长江口南边，也就是今天上海西北部。南京的弘光朝在五月覆亡。朱子素的嘉定记事写，县里听说扬州已经失守，也听说南京要守不住了。","context"),
        say("清廷派来的县令张维熙入城。隔着几天，明将吴志葵又派兵来。第一次来的队伍扰动民居，张维熙匆匆离去。传本写百姓连夜逃走，有人和怀里的孩子失散。他们往哪个村镇走，没有一条可靠的路线可画。","context"),
      ],
      actions:[
        mark(null,"jiading","嘉定 · 今上海西北"),
        mark("扬州沿长江","yangzhou","扬州 · 上一篇","qing"),
        mark("南京的弘光朝","nanjing","南京 · 清接掌","qing"),
        pan("县里听说扬州","这条消息有记录，传信的人和路未详",[120.40,31.86,1.23]),
        card("县里听说扬州","news"),
        character("清廷派来的县令","jiading","张维熙","official","清授嘉定县令","隔着几天"),
        card("百姓连夜逃走","flight"),
      ],
      sources:[account,accountVariant,ming,court],
    },
    {
      ...base,...coast,phase:"action",when:"1645年农历闰六月 · 剃发令前后",area:"吴淞 / 嘉定东关一带",
      heading:"东关外的船，还载着从扬州被掳来的人",
      opening:"先辨吴淞和嘉定东关。船泊处与这名女子的身份都按传本保留限度。",
      caption:"吴淞、东关取大致方位 · 船上的见闻来自朱子素传本",sites:["wushong","jiading","eastGate"],
      spoken:[
        say("闰六月，李成栋已经降清，他的部下梁得胜带船东去吴淞，船一度停在嘉定东关外。随后县里传来剃发的命令。男子被要求剃去前额的头发，改用新的发式。各乡有人聚起来，准备抵抗。"),
        say("朱子素记，有乡兵后来向东关外的兵船投火。船上一名女子说，她从扬州被掳来，求岸上的人相救。她被困在船上，没能逃出来。书里没有留下她的姓名，也没有交代其余被掳者的最终去处。"),
      ],
      actions:[
        mark(null,"jiading","嘉定 · 县城"),
        mark("部下梁得胜带船东去吴淞","wushong","吴淞 · 清军驻守一带","qing"),
        character("李成栋已经降清","wushong","李成栋","general","明将降清","船一度停在"),
        mark("船一度停在","eastGate","东关外 · 船曾停泊","qing"),
        move("船一度停在",["eastGate","wushong"],"东关 → 吴淞一带 · 船队所向","advance","boat","县里传来剃发"),
        card("县里传来剃发","edict"),
        card("各乡有人聚起来","villages"),
        card("向东关外的兵船投火","boats","eastGate"),
        card("她从扬州被掳来","captive","eastGate"),
      ],
      sources:[account,accountVariant,ming],
    },
    {
      ...base,...local,phase:"action",when:"1645年农历闰六月 · 组织守城",area:"嘉定旧城 / 东门 / 西门",
      heading:"侯峒曾和黄淳耀，各守哪一边",
      opening:"旧城图先点东西两门，再把出人、出钱、备衣粮分开。",
      caption:oldTown,sites:["jiading","eastGate","westGate","northGate"],
      spoken:[
        say("侯峒曾是嘉定人，做过明朝的官。城里的人推他主持防守。他的两个儿子侯元演、侯元洁也在城中。黄淳耀是本地进士，和黄渊耀一同入城。按朱子素的记法，侯峒曾领东门，黄淳耀领西门，南北两门另有人分守。"),
        say("他们给住户定了出人的办法。分为三等，有的出人还要出钱，有的只出一人，也得自己备衣和粮。城墙上的人手，就这样从一家一户凑出来。"),
      ],
      actions:[
        mark(null,"jiading","嘉定 · 居民分守"),
        character("侯峒曾是嘉定人","jiading","侯峒曾","official","乡里推举督守","黄淳耀是"),
        character("黄淳耀是本地进士","westGate","黄淳耀","official","嘉定进士","侯峒曾领东门"),
        mark("侯峒曾领东门","eastGate","东门 · 侯峒曾","guard"),
        mark("黄淳耀领西门","westGate","西门 · 黄淳耀","guard"),
        mark("南北两门另有人","northGate","北门 · 朱长祚","guard"),
        mark("南北两门另有人","southGate","南门 · 张锡眉","guard"),
        card("侯峒曾领东门","gates"),
        card("给住户定了出人的办法","levy"),
        card("只出一人","household"),
      ],
      sources:[account,ming,record,familyStudy,town],
    },
    {
      ...base,...coast,phase:"action",when:"1645年农历七月初 · 娄塘与县城",area:"娄塘 / 嘉定城",
      heading:"娄塘已经败了，城里还在给胜兵煮饭",
      opening:"娄塘和嘉定城各用一个点。地名点与消息卡同时出现，便于对照。",
      caption:"娄塘战地只标区域 · 脱身路线未详",sites:["loutang","jiading"],
      spoken:[
        say("把镜头稍稍拉远。娄塘在嘉定城西北一带。清将李成栋所部在那里击溃了赶来交战的乡兵。传本记，黄淳耀曾托徐文蔚带西门镇的乡兵赴援，徐文蔚也死在那里。"),
        say("但城里先传成了乡兵大捷，挨户派人煮酒饭，准备犒劳。等败讯传到，城里才知道等不来所谓的胜兵，人已经被征上城墙。有人顶着烈日搬砖、运石，夜里还得守着。"),
      ],
      actions:[
        mark(null,"jiading","嘉定 · 县城","guard"),
        mark("娄塘在嘉定城西北","loutang","娄塘 · 县城西北"),
        character("清将李成栋所部","loutang","李成栋","general","在娄塘击溃乡兵","黄淳耀曾托"),
        mark("击溃了赶来交战","loutang","娄塘 · 乡兵败","qing"),
        move("西门镇的乡兵赴援",["jiading","loutang"],"嘉定西北 ↖ 娄塘 · 赴援方向","planned","garrison","但城里先"),
        character("徐文蔚带西门镇","loutang","徐文蔚","army","赴援，死于娄塘","但城里先"),
        card("先传成了乡兵大捷","rumor"),
        card("煮酒饭","meal"),
        card("等败讯传到","confirmed"),
        card("顶着烈日搬砖","bricks"),
      ],
      sources:[account,accountVariant,loutang],
    },
    {
      ...base,...local,phase:"action",when:"1645年农历七月初四 · 嘉定陷落",area:"东门 / 西门 / 嘉定旧城",
      heading:"墙边的人撑不住了，城里的人往西跑",
      opening:"用简图标出入城和逃向西门的方向。门内各人的路线均未复原。",
      caption:oldTown,sites:["eastGate","westGate","jiading"],
      spoken:[
        say("东关外送来劝降告示。侯峒曾和黄淳耀等人拒绝，仍组织守城。七月初四，大雨里城防失守。朱子素把清军入城处写在东关北面。《明史》也记了大雨和城墙坍塌。"),
        say("朱子素又写，居民想从西门走。进士王泰际替百姓请求开门，起初没有获准。后来门开了，路上还堵着石头，只有一部分人逃了出去。清军入城后屠杀居民。先逃散的人与留在城里的人，付出了不同的代价。"),
      ],
      actions:[
        mark(null,"jiading","嘉定 · 守城","guard"),
        mark("东关外送来","eastGate","东关外 · 劝降告示","qing"),
        card("送来劝降告示","notice","eastGate"),
        card("大雨里城防失守","breach","eastGate"),
        mark("城防失守","jiading","嘉定 · 城破","qing"),
        mark("清军入城处","eastGate","东关北面 · 传本所记","qing"),
        mark("居民想从西门走","westGate","西门 · 居民求出","reference"),
        character("进士王泰际","westGate","王泰际","official","替百姓请开门","后来门开了"),
        card("路上还堵着石头","escape","westGate"),
        card("清军入城后屠杀","loss"),
      ],
      sources:[account,ming,record],
    },
    {
      ...base,...local,phase:"action",when:"1645年 · 城破之际",area:"嘉定旧城 / 西林庵一带",
      heading:"侯家父子死难，黄家兄弟留下一段题壁文字",
      opening:"分看侯家结局的异载与黄淳耀的题壁传文。",
      caption:"西林庵按旧址区域定位 · 原声采用《明季南略》传文",sites:["jiading","westTemple"],
      quote,
      spoken:[
        say("侯峒曾与两个儿子都没能活过城破。《明史》写父子一起赴池，朱子素写两个儿子离开父亲后被杀。两部书记的经过不一样，父子三人死难则都有记载。"),
        say("黄淳耀和黄渊耀去了西城的僧舍，后来都在那里去世。计六奇在《明季南略》里录下黄淳耀所留的题壁文字。我们读其中一句，依计六奇所录的版本。"),
        ...(quote?[say(quote.text,"quote")]:[]),
      ],
      actions:[
        mark(null,"jiading","嘉定 · 城破后","qing"),
        card("两个儿子都没能活过","hou"),
        card("两部书记的经过不一样","versions"),
        mark("去了西城的僧舍","westTemple","西林庵旧址一带"),
        character("黄淳耀和黄渊耀","westTemple","黄家兄弟","resident","城破后到西林庵","计六奇"),
        card("题壁文字","wallText","westTemple"),
        ...(quote?[card(quote.text,"quote","westTemple",{cueKind:"quote",text:quote.text})]:[]),
      ],
      sources:[account,ming,record,wallText,temple],
    },
    {
      ...base,...local,phase:"action",when:"1645年农历七月以后 · 收殓与返乡",area:"嘉定旧城",
      heading:"有人回来认亲，有人收拾死者",
      opening:"把普通幸存者的去向放回城里。没有确址的行动只用小图示意。",
      caption:"收殓和返乡据传本文字 · 个人行迹未详",sites:["jiading"],
      spoken:[
        say("计六奇还记到一个金姓读书人，和侯家的叔辈一同收殓。西城僧舍里，也有人买了两具棺木，为黄家兄弟收殓。朱子素写，七月初十以后，幸存的人渐渐回来，看到家人失散、街里一片空落，失声哭了。"),
        say("这篇记事后来还写了嘉定城内外接连发生的杀戮。惯称嘉定三屠，但把城里和邻近乡镇算在一起，次序和次数就会因口径不同而变。那些没留下姓名的人，不能从一个总数里认出来。"),
      ],
      actions:[
        mark(null,"jiading","嘉定 · 幸存者返回"),
        card("一个金姓读书人","collect"),
        card("买了两具棺木","coffins","westTemple"),
        card("幸存的人渐渐回来","returning"),
        card("惯称嘉定三屠","counting"),
      ],
      sources:[record,account,accountVariant,counting],
    },
    {
      ...base,...local,map:"today",phase:"action",when:"今日寻迹 · 嘉定旧城",area:"西林庵旧址 / 汇龙潭公园",
      heading:"墙上的原字不在了，两处碑还让人有地方可找",
      opening:"从陶庵留碧碑到侯黄纪念碑，分清后来的纪念和原记录。",
      caption:"点位取今地所在区域 · 题字画片为网页排版示意",sites:["westTemple","huilong"],
      spoken:[
        say("今天到嘉定，还能找两处纪念地。西林庵原来的屋子早已不在。旧址一带后来立了陶庵留碧碑，在上海大学嘉定校园内。汇龙潭公园还有侯黄两先生纪念碑和塑像。"),
        say("碑上有姓名。朱子素留下的记事，又让我们看见那些搬砖、找家人和进了城门却没能再出去的人。"),
      ],
      actions:[
        mark("西林庵原来的屋子","westTemple","西林庵旧址一带"),
        card("陶庵留碧碑","taoan","westTemple"),
        mark("汇龙潭公园","huilong","汇龙潭 · 侯黄纪念碑"),
        card("侯黄两先生纪念碑","memorial","huilong"),
      ],
      sources:[temple,tablet,familyStudy,account],
    },
    {
      ...base,...delta,phase:"aftermath",when:"回到1645年 · 从嘉定到江阴",area:"嘉定 / 江阴",
      heading:"长江南岸，还有一座等援的城",
      opening:"镜头向上游移到江阴，下一篇会回看清军如何过江。",
      caption:"换地点看同一年 · 连线只示相对方位",sites:["jiading","jiangyin"],
      relatedStories:[link("emotion-exp-jiangyin","江阴守城")],
      spoken:[
        say("从嘉定往西北，把地图拉回长江南岸。江阴也在这一年的战事里。嘉定讲到逐户出人和搬砖，那里也曾按户分派守城，还得想办法让全城人吃上饭。","resolution"),
        say("徐霞客的故乡就在江阴。要讲清他故乡的事，下一篇会先回到北京易手和南京失守，再沿长江找到江阴的城门。","memory"),
      ],
      actions:[
        mark(null,"jiading","嘉定 · 本篇"),
        pan("把地图拉回长江南岸","江阴在嘉定的西北，靠长江南岸",[120.76,31.73,1.25]),
        mark("江阴也在","jiangyin","江阴 · 下一篇","guard"),
        card("想办法让全城人吃上饭","handoff","jiangyin"),
      ],
      sources:[ming,court,account],
    },
  ],{eraLabel:"明清易代 · 1645年",shortLabels:true});
}
