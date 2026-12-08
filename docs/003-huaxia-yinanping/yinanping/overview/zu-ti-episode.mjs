export const zuTiId = "guard-early-zu-ti";

const biography = ["《晋书》卷六十二 · 祖逖传","https://zh.wikisource.org/zh-hant/晉書/卷062"];
const wu = ["《晋书》卷三 · 武帝纪","https://zh.wikisource.org/zh-hant/晉書/卷003"];
const war = ["《晋书》卷五十九 · 八王传","https://zh.wikisource.org/zh-hant/晉書/卷059"];
const fall = ["《晋书》卷五 · 怀帝、愍帝纪","https://zh.wikisource.org/zh-hant/晉書/卷005"];
const yuan = ["《晋书》卷六 · 元帝纪","https://zh.wikisource.org/zh-hant/晉書/卷006"];
const tongjian = ["《资治通鉴》卷八十八 · 祖逖渡江","https://zh.wikisource.org/zh-hant/資治通鑑/卷088"];
const later = ["《资治通鉴》卷九十一 · 祖逖经营河南","https://zh.wikisource.org/zh-hant/資治通鑑/卷091"];
const compilation = ["《通鉴纪事本末》· 祖逖北伐","https://www.shidianguji.com/zh/book/HY2087/chapter/1mbc9lu1t0p4i"];
const huai = ["《淮阴区地名志》· 古清口与泗口","https://zx.huaian.gov.cn/book/dfml.pdf#page=70"];
const jing = ["复旦大学历史地理研究中心 · 丹徒县治京口","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_40567"];
const gazetteer = ["《元和郡县图志》卷八 · 河南道诸州","https://www.shidianguji.com/book/NLG312001056821/chapter/1l3bfo02jiadn"];

const scene = {places:{
  luoyang:{name:"洛阳 · 西晋都城",coords:[112.62,34.73],labelSide:"left"},
  chengdu:{name:"成都 · 巴蜀",coords:[104.07,30.66]},
  jianye:{name:"建业 · 孙吴都城",coords:[118.8,32.05],labelSide:"left"},
  jiankang:{name:"建康 · 东晋都城",coords:[118.78,32.06],labelSide:"left"},
  changan:{name:"长安 · 西晋最后的都城",coords:[108.94,34.26],labelSide:"left"},
  upper:{coords:[105.91,28.77]},
  xiling:{coords:[111.27,30.70]},
  jiangling:{coords:[112.23,30.33]},
  lower:{coords:[116.04,29.71]},
  jin:{name:"西晋",coords:[112,32.4]},
  han:{name:"刘氏所建的汉",coords:[112.15,38.24],labelSide:"left"},
  chengHan:{name:"成汉",coords:[104,29.9]},
  north:{name:"中原 · 起程处未详",coords:[114.6,35.52],labelSide:"left",precision:"region"},
  huaisi:{name:"淮泗 · 古泗水汇入淮河",coords:[118.96,33.57],labelSide:"left",precision:"region"},
  huaiyin:{name:"淮阴 · 《资治通鉴》",coords:[118.87,33.62],labelSide:"left",precision:"region"},
  riverAtJingkou:{name:"长江 · 今河道",coords:[119.365,32.234]},
  oar:{coords:[119.485,32.24],precision:"region"},
  jingkou:{name:"京口 · 今江苏镇江",coords:[119.45,32.21],labelSide:"left",precision:"region"},
  northBank:{name:"江北 · 渡口未详",coords:[119.56,32.41],precision:"region"},
  eastJin:{name:"东晋 · 建康朝廷",coords:[117.2,30.8],labelSide:"left"},
  qiao:{name:"谯城 · 今安徽亳州",coords:[115.78,33.85],precision:"region"},
  yongqiu:{name:"雍丘 · 今河南杞县",coords:[114.78,34.55],labelSide:"left",precision:"region"},
  fengqiu:{name:"封丘 · 韩潜驻屯",coords:[114.41,35.04],precision:"region"},
  bian:{name:"汴水一带 · 河道示意",coords:[115.24,34.46],precision:"region"},
  wulao:{name:"武牢 · 今河南荥阳一带",coords:[113.06,34.84],labelSide:"left",precision:"region"},
  northOfRiver:{coords:[113.15,35.21],precision:"region"},
  henanFront:{name:"豫州战线 · 起程处未详",coords:[115.3,33.85],precision:"region"},
  shouchun:{name:"寿春 · 今安徽寿县",coords:[116.79,32.57],precision:"region"},
  xiangguo:{name:"襄国 · 石勒后赵",coords:[114.54,37.06],precision:"region"},
  forts:{name:"黄河沿岸 · 坞堡一带",coords:[114.91,35.24],precision:"region"},
  peopleHome:{name:"豫州乡里 · 归家地点未详",coords:[115.43,33.97],precision:"region"},
  qiaoLiang:{name:"谯、梁一带 · 立祠",coords:[115.45,34.14],precision:"region"},
}};
const bounds = [97,23,126,44];
const wide = [112.7,32.8,.87];
const centre = [112.6,34.65,1.74];
const refuge = [116.55,34.28,2.43];
const river = [118.63,32.02,3.04];
const ferry = [119.45,32.21,7.8];
const towns = [116.85,33.14,2.42];
const frontier = [114.9,34.75,3.3];
const life = [114.86,34.35,4.2];
const beforeFall = {
  replaceTerritories:true,territories:{},principal:"jin",region:[108,31,120,39],
  locatorOverview:"洛阳与长江下游",caption:"310年例 · 西晋一统已破",
  references:[
    {place:"jin",name:"西晋",idleLabel:"西晋",shape:{id:"Western Jin",year:310},color:"#ae7954",tone:"wu"},
    {place:"han",name:"汉 · 刘渊所建",idleLabel:"汉 · 刘氏",shape:{id:"Former Zhao",year:310},color:"#6c8594",tone:"yue"},
    {place:"chengHan",name:"成汉 · 益州",idleLabel:"成汉",shape:{id:"Cheng Han",year:310},color:"#819678",tone:"yue"},
  ],
};
const afterFall = {
  replaceTerritories:true,territories:{},principal:"eastJin",region:[112.2,31.5,120,37.5],
  locatorOverview:"京口至豫州",caption:"东晋用318年例 · 北伐据点另标",
  references:[
    {place:"eastJin",name:"东晋",idleLabel:"东晋",shape:{id:"Western Jin",year:318},color:"#ac815c",tone:"wu"},
  ],
};
const guide = [
  {label:"淮泗",title:"淮泗 · 古代泗水入淮一带",description:"《晋书》写祖逖一行到了泗口。图上以今淮安古清口附近帮助辨认淮泗，只画南下方向，出发处和具体走法未详。",source:huai},
  {label:"京口",title:"京口 · 长江南岸，今镇江一带",description:"祖逖曾居京口。船形沿渡江方向移动，登船和登陆的具体地点未记。铸兵招募的驻处，《晋书》作江阴，《资治通鉴》作淮阴。",source:jing},
  {label:"谯城",title:"谯城 · 今安徽亳州一带",description:"祖逖取得谯城后曾遇围，桓宣赴援。图上只标史书记下的城和驻点，路线连接大致方位。",source:gazetteer},
  {label:"雍丘",title:"雍丘 · 今河南杞县一带",description:"祖逖在雍丘驻军并于321年病逝，晚年还修筑临黄河的武牢。点线表示已知驻地和筹备，北岸不补画为其控制范围。",source:biography},
];
const say = (text,kind="narration") => ({text,kind});
const at = (cue,fallback=0,cueOffset=0) => ({cue,fallback,cueOffset});
const tab = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={},symbol) => ({type:"light",places,symbol,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const hint = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const bearing = (from,to,direction,timing,options={}) =>
  ({type:"bearing",paths:[[from,to]],direction,approximate:true,arrow:true,tone:"geography",...timing,...options});
const clear = timing => ({type:"focus-clear",...timing});
const route = (path,tone,traveler,timing,options={}) => ({
  type:"route",paths:[path],tone,traveler,approximate:true,compact:true,arrow:true,travelMs:3800,...timing,...options,
});
const person = (name,role,summary) => ({name,role,summary});
const vow = "祖逖不能清中原而复济者，有如大江！";

function frame({phase,heading,when,where,lead,spoken,view=frontier,eraLabel="东晋",...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel},spoken,scene,
    contextMap:afterFall,map:"yongjia",physical_map:true,roomForEraRail:true,showStoryMarkers:false,
    shortSubtitles:true,speechPacing:"continuous",
    regionalCamera:{id:zuTiId,bounds,start:view},
    mapGuide:{opening:lead,places:guide},caption:afterFall.caption,initialTerritories:["eastJin"],
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*227+430,1000),
    ...visual,
  };
}

export function zuTiEpisode({chronological=false}={}) {
  return [
    frame({
      phase:"opening",heading:"司马炎建晋时，长江下游还有孙吴",
      when:"263—280年 · 魏灭蜀、晋代魏、晋灭吴",where:"洛阳 · 成都 · 建业",
      view:wide,map:"western-jin-founded",contextMap:null,physical_map:false,inlinePlayback:true,eraLabel:"西晋",
      caption:"265年例 · 西晋与孙吴",
      next_map:"western-jin",cutCue:"孙皓投降",cutAfter:22025,afterCaption:"283年例 · 280年晋灭吴后的形势",
      lead:"先看巴蜀归晋，再看长江下游的孙吴。",
      stageBeats:[tab("inherit","265年","北方和巴蜀归晋"),tab("fleet","晋军入吴","从益州顺长江而下"),tab("unite","280年","晋灭吴统一")],
      spoken:[
        say("接着嵇康篇末的洛阳。司马炎代魏建晋时，曹魏已经灭了蜀汉。所以新建的西晋接过北方，也接过了巴蜀。","context"),
        say("把视线移到长江下游，孙吴还在。二百八十年，西晋从多路进兵。王濬的船队从益州沿长江向东，开到了孙吴的都城建业。","context"),
        say("孙皓投降，长江上下游归到同一个朝廷。地图换到统一后的年例。接下来要看，这次统一为什么很快就维持不住了。","context"),
      ],
      actions:[
        light(["luoyang","chengdu"],{stagger:170}),
        focus("luoyang","inherit","official","西晋 · 定都洛阳","接过曹魏的北方和已灭蜀的巴蜀",at("司马炎代魏建晋时",2120,2000)),
        light(["jianye"],at("孙吴还在",12066,2180)),
        focus("jianye","fleet","fort","孙吴 · 都城建业","司马炎建晋时，吴仍独立",at("孙吴还在",12066,2180),"envoy"),
        clear(at("王濬的船队",16206,6320)),
        route(["upper","xiling","jiangling","lower","jianye"],"envoy","boat",at("王濬的船队",16206,6320),
          {beat:"fleet",travelMs:5600,until:"孙皓投降",untilAt:22025,direction:"顺江向东 · 建业"}),
        focus("jianye","unite","fort","280年 · 孙皓投降","西晋统一，长江下游并入",at("孙皓投降",22025)),
      ],
      sources:[wu,["中国疆域变迁 · 西晋统一","../geography/#chapter/western-jin-unification"]],
    }),
    frame({
      phase:"action",heading:"晋武帝死后，握兵的宗王把争权变成了内战",
      when:"291—304年 · 宗室内战与北方起兵",where:"洛阳 · 北方",view:centre,
      eraLabel:"西晋",contextMap:beforeFall,caption:beforeFall.caption,initialTerritories:["jin"],
      lead:"先看洛阳的兵权争夺，再看北方出现的新政权。",
      stageBeats:[tab("court","291年","洛阳朝廷争权"),tab("princes","诸王开战","八王之乱"),tab("han","304年","刘渊在北方建汉")],
      spoken:[
        say("晋武帝死后，晋惠帝继位。二百九十一年，皇后贾南风借宗王的兵力，除掉了掌权的外戚杨骏。朝廷里的争夺没有就此停下。","context"),
        say("晋朝许多宗王手里有军队。有的从外地调兵进洛阳，有的挟持皇帝，互相打了多年。这场宗室内战，后来叫八王之乱。","context"),
        say("朝廷和地方都被内战拖住。三百零四年，刘渊在北方起兵，建立国号为汉的政权。它的军队后来攻进洛阳。","context"),
      ],
      actions:[
        light(["luoyang"]),
        focus("luoyang","court","official","291年 · 朝廷争权","贾南风借宗王之兵除去杨骏",at("除掉了掌权的外戚杨骏",6760,6640),"army"),
        {type:"route",rings:["luoyang"],beat:"princes",...at("有的从外地调兵进洛阳",14571,2300)},
        focus("luoyang","princes","soldier","诸王用兵 · 内战持续多年","洛阳成为争夺朝廷的中心",at("有的从外地调兵进洛阳",14571,2300),"army"),
        {type:"territory-context",places:["jin","han","chengHan"],highlight:["han"],beat:"han",...at("刘渊在北方起兵",25948,3380)},
        hint("310年例已有北方的汉和巴蜀的成汉。",at("刘渊在北方起兵",25948,3380),wide),
      ],
      sources:[war,fall,yuan],
    }),
    frame({
      phase:"action",heading:"京师大乱，祖逖把车马让给了同行的老人和病人",
      when:"西晋末 · 311年洛阳陷落前后",where:"中原 → 淮泗 → 京口",view:refuge,eraLabel:"西晋末",
      contextMap:beforeFall,caption:"由中原去淮泗 · 起点和逐段道路未详",initialTerritories:["jin","han","chengHan"],
      lead:"沿虚线看避难队伍南下。",
      stageBeats:[tab("fall","311年","洛阳被攻破"),tab("south","乡亲南逃","数百家往淮泗"),tab("share","路上互助","让车马，分衣粮药物")],
      spoken:[
        say("三百一十一年，刘聪所遣的汉军攻破洛阳，俘虏了晋怀帝。史书说祖逖在京师大乱时，带亲族和乡里数百户去淮泗避难。"),
        say("祖逖，字士稚，是在西晋做过官的范阳人。同行的人里有老人，也有病人。他把自己的车马让给他们，自己同众人步行。"),
        say("路上的药物、衣服和粮食，大家一起用。同行的人推他做领头人。队伍到了泗水汇入淮河的一带，那里是史书写到的泗口。"),
        say("后来祖逖住在长江南岸的京口，也就是今天镇江一带。这批乡亲后来各去了哪里，史书记得很少。","resolution"),
      ],
      actions:[
        light(["luoyang"]),
        focus("luoyang","fall","fort","311年 · 洛阳陷落","晋怀帝被俘，京师失序",at("汉军攻破洛阳",2520,2400),"army"),
        clear(at("带亲族和乡里数百户",7700,7580)),
        light(["north"],at("带亲族和乡里数百户",7700,7580),"region"),
        route(["north","huaisi"],"survivors","refugees",at("带亲族和乡里数百户",7700,7580),{beat:"south",travelMs:13700,direction:"向南避乱 · 淮泗"}),
        light(["huaisi"],at("去淮泗避难",9480,9360),"region"),
        focus("huaisi","share","cart","同行老人和病人 · 先乘车马","祖逖与众人步行，共用药物衣粮",at("把自己的车马让给他们",18465,7420),"message"),
        focus("huaisi","share","chest","药物、衣服和粮食 · 同行共用","队伍到了古泗水汇入淮河的一带",at("路上的药物、衣服和粮食",22967),"message"),
        light(["jingkou"],at("长江南岸的京口",35782,1080),"region"),
        focus("jingkou","share","house","京口 · 祖逖后来居住","今镇江一带，住处未详",at("长江南岸的京口",35782,1080)),
        hint("淮泗避难之后，史书又记到京口。",at("长江南岸的京口",35782,1080),towns),
      ],
      people:[
        person("同行的老人和病人","从北方往淮泗的避难者","祖逖腾出车马给老人和病人，自己步行。史书没有逐一留下这些人的名字。"),
        person("随行的亲族和乡里人","推祖逖做领头人的逃难队伍","药物、衣服和粮食共同使用。数百家是避难队伍的规模，北伐渡江另有百余家的记载。"),
      ],
      sources:[biography,fall,huai,jing],
    }),
    frame({
      phase:"action",heading:"祖逖请命北上，朝廷给得出粮布，兵要自己招",
      when:"313年 · 司马睿在江南主事",where:"京口 → 长江北岸",view:river,eraLabel:"西晋末",
      contextMap:beforeFall,caption:"京口渡江 · 两岸方向示意",initialTerritories:["jin"],
      lead:"这一次，舟船从江南向北。两次同行的人数口径不同。",
      stageBeats:[tab("ready","请命北上","为中原军民争取接应"),tab("grant","粮布与募兵","兵员和武器自筹"),tab("cross","京口渡江","随行百余家")],
      spoken:[
        say("祖逖向司马睿请命。他说，中原还有遭战乱的百姓，也还有能一起抵抗的人，只是缺少领头和接应的力量。"),
        say("司马睿任他为豫州刺史，给了千人的口粮和三千匹布。兵员要他自己招，铠甲和兵器也要自己筹办。"),
        say("三百一十三年，他带着原先跟随他的百余户渡江北上，家眷也在队伍里。《晋书》记他到江心拍着船桨立下誓言。"),
        say(vow,"quote"),
        say("他发誓，若不能平定中原，就不再渡江回来。渡江后，他招人，铸造兵器，募到两千多人再往前。驻地在两部史书里写法不同，《资治通鉴》写淮阴，《晋书》写江阴。","resolution"),
      ],
      actions:[
        light(["jingkou"],{},"region"),
        focus("jingkou","ready","person","祖逖 · 向司马睿请命","愿到北方招集愿意同行的人",at("祖逖向司马睿请命",120)),
        focus("jingkou","grant","grain","千人口粮 · 三千匹布","兵员自招，铠甲兵器自筹",at("给了千人的口粮",11329,2180)),
        clear(at("百余户渡江北上",21340,3080)),
        hint("同行百余家，船只示意行程。",{beat:"cross",...at("百余户渡江北上",21340,3080)},ferry),
        {type:"river-feature",place:"riverAtJingkou",river:"Yangtze",bounds:[118.9,31.98,119.95,32.46],...at("百余户渡江北上",21340,3080)},
        route(["jingkou","northBank"],"envoy","boat",at("百余户渡江北上",21340,3080),{beat:"cross",travelMs:5100,direction:"渡江北上"}),
        light(["northBank"],at("百余户渡江北上",21340,3080),"region"),
        {type:"evidence",place:"oar",symbol:"oar",label:"击楫立誓",cue:"拍着船桨立下誓言",cueOffset:7880,fallback:26140,until:"他发誓",untilAt:33333},
        {type:"float",text:"「"+vow+"」",attribution:"《晋书·祖逖传》",
          cueKind:"quote",beat:"cross",fallback:28465,until:"他发誓",untilAt:33333},
        hint("汇集人手、铸造兵器之后再进。",at("渡江后，他招人",37513,4180),towns),
        focus("northBank","cross","hammer","铸兵与招人 · 两千多人","渡江后另行招募，驻地记载不同",at("铸造兵器",39173,5840)),
        light(["huaiyin"],at("《资治通鉴》写淮阴",45013,11680),"region"),
        focus("huaiyin","cross","hammer","铸兵与招募 · 驻地有异文","《通鉴》作淮阴，《晋书》作江阴",at("《资治通鉴》写淮阴",45013,11680)),
      ],
      people:[person("渡江的部曲及家人","随祖逖渡江的百余家","史书记有部曲家户随行，铸兵后募到两千多人。家户数和后续招募的人数是两种记录。")],
      sources:[biography,tongjian,compilation,jing],
    }),
    frame({
      phase:"action",heading:"北上第一处站稳的城，是谯城",
      when:"西晋覆亡前后 · 祖逖在谯城立足",where:"淮北 · 谯城 · 建康",view:towns,eraLabel:"西晋末至东晋初",initialTerritories:[],
      caption:"从淮北向谯城 · 行军走向示意",
      lead:"谯城在今天安徽亳州。先有援手，军队才站稳。",
      stageBeats:[tab("qiao","取得谯城","李头等带人来援"),tab("relief","守住谯城","桓宣赶来接应"),tab("east-jin","318年","司马睿在建康称帝")],
      spoken:[
        say("祖逖往淮北进，遇到各自结寨防守的队伍。军粮有时送不到，自己的人也挨饿。一个当地首领派李头来助战，祖逖才取得谯城。"),
        say("后来石勒的将领石虎来围谯城，桓宣带兵赶来援助，围兵退去。当地这几支队伍的取舍，决定了祖逖能不能在这里站稳。"),
        say("再认一下南边的建康。三百一十六年长安失守，西晋结束。三百一十八年，司马睿在建康称帝，史称东晋。","context"),
      ],
      actions:[
        route(["huaisi","qiao"],"envoy","garrison",at("祖逖往淮北进",120),{beat:"qiao",travelMs:4700,direction:"向西到谯城 · 方向示意"}),
        light(["qiao"],at("祖逖才取得谯城",10820,10700),"region"),
        focus("qiao","qiao","soldier","李头 · 带领援手来谯城","由陈川派出，助祖逖取得谯",at("派李头来助战",9260,9140),"envoy"),
        {type:"route",rings:["qiao"],beat:"relief",until:"围兵退去",untilAt:17264,untilOffset:4300,...at("石虎来围谯城",14284,1320)},
        focus("qiao","relief","soldier","桓宣 · 到谯城救援","石虎闻援军将至，随后退围",at("桓宣带兵赶来援助",15584,2620),"envoy"),
        hint("从318年起，图上有了以建康为都的东晋。",at("再认一下南边的建康",23247),towns),
        {type:"territory-context",places:["eastJin"],highlight:["eastJin"],...at("司马睿在建康称帝",30447,7200)},
        light(["jiankang"],at("司马睿在建康称帝",30447,7200)),
        focus("jiankang","east-jin","fort","318年 · 建康成为东晋都城","司马睿在这里称帝",at("司马睿在建康称帝",30447,7200)),
      ],
      people:[
        person("李头","当地首领陈川派出的援军将领","助祖逖夺取谯城。后来陈川怀疑他倾向祖逖，杀了他。"),
        person("桓宣","从南方率兵来援的将领","先协助祖逖取得谯，城被围后又来援，后来留下助战。"),
      ],
      sources:[biography,fall,yuan,compilation,gazetteer],
    }),
    frame({
      phase:"action",heading:"从谯推进到雍丘、封丘，驻军已经逼近黄河",
      when:"319—320年 · 东晋与石勒军队相持",where:"谯城 → 雍丘 · 封丘",view:frontier,
      caption:"驻点和汴水走向示意 · 疆域无精确战线",
      lead:"看谯城、雍丘和封丘三处。",
      stageBeats:[tab("area","石勒南逼","后赵与东晋相持"),tab("troops","汴水阻援","韩潜与冯铁"),tab("garrisons","驻军两地","雍丘和封丘")],
      spoken:[
        say("当时长江以南是东晋。北面石勒建立了后赵，兵力伸向黄河以南，和祖逖的队伍在这一带相持。"),
        say("石勒派人沿汴水方向运军粮。祖逖部下的韩潜和冯铁截住这批粮，后赵守将桃豹随后撤走。"),
        say("祖逖屯兵雍丘，也就是今天河南杞县一带。韩潜又进屯封丘。把谯城、雍丘和封丘连起来看，北伐已经推进到靠近黄河的几处据点。","resolution"),
      ],
      actions:[
        light(["qiao"],{},"region"),
        light(["xiangguo"],at("石勒建立了后赵",2360,2240),"region"),
        focus("xiangguo","area","official","石勒 · 后赵方向","从北面进入黄河以南争夺地带",at("石勒建立了后赵",2360,2240),"army"),
        light(["bian"],at("沿汴水方向运军粮",9274,980),"water"),
        focus("bian","troops","grain","韩潜、冯铁 · 汴水截粮","史书只记汴水一带；交战点未详",at("韩潜和冯铁截住这批粮",12674,4380),"envoy"),
        route(["qiao","yongqiu"],"envoy","garrison",at("祖逖屯兵雍丘",18379),{beat:"garrisons",travelMs:3300,direction:"向西北至雍丘"}),
        light(["yongqiu"],at("祖逖屯兵雍丘",18379),"region"),
        focus("yongqiu","garrisons","fort","雍丘 · 祖逖驻地","在今河南省杞县一带",at("祖逖屯兵雍丘",18379)),
        light(["fengqiu"],at("韩潜又进屯封丘",22279,3900),"region"),
        focus("fengqiu","garrisons","soldier","封丘 · 韩潜所驻","北伐已推进到黄河附近",at("韩潜又进屯封丘",22279,3900)),
      ],
      people:[
        person("韩潜","祖逖的部将","与冯铁在汴水截住后赵军粮，后来移驻封丘。"),
        person("冯铁","祖逖的部将","同韩潜执行汴水作战，史书记下了他们在北伐军中的行动。"),
      ],
      sources:[biography,later,compilation],
    }),
    frame({
      phase:"action",heading:"能留住地方，靠的不只有驻军，还有乡里愿意相助",
      when:"祖逖经营雍丘及附近州县期间",where:"豫州 · 黄河沿岸坞堡",view:life,
      caption:"豫州乡里和沿河坞堡 · 区域示意",
      lead:"在地图上辨清坞堡、回家的人和雍丘附近的田地。",
      stageBeats:[tab("return","百姓回家","卫策迎回被掳的人"),tab("forts","两边有难处","坞堡与被扣作人质的子弟"),tab("settle","留下来过日子","劝耕、收葬与互市")],
      spoken:[
        say("在豫州，陈川的部下掳走百姓。祖逖派卫策把他们夺回来，送回各自的家。史书记下他们得以回家，没有逐一记名字。"),
        say("黄河边还有些乡里筑起小堡自保，叫作坞堡。有些堡主把子弟送到了石勒那边作人质。祖逖准许他们继续同两边来往，堡主也暗中把风声告诉他。"),
        say("他劝附近百姓恢复耕种，收葬战乱后无人安葬的遗骨，又准许同石勒一侧互市。雍丘附近的日子，就靠这些事慢慢安顿下来。","resolution"),
      ],
      actions:[
        light(["yongqiu"],{},"region"),
        light(["peopleHome"],at("送回各自的家",5980,5860),"region"),
        focus("peopleHome","return","house","卫策 · 让被掳的人各自归家","豫州多处受扰，返家地点不详",at("送回各自的家",5980,5860),"message"),
        light(["forts"],at("叫作坞堡",14852,2660),"region"),
        focus("forts","forts","fort","沿河坞堡 · 乡里筑堡自保","子弟在石勒一侧，堡主仍给祖逖传消息",at("作人质",18232,6040),"geography"),
        focus("yongqiu","settle","grain","劝耕 · 收葬 · 允许互市","驻守之后，还要让百姓安顿生活",at("恢复耕种",25320,1380),"envoy"),
      ],
      people:[
        person("卫策","受祖逖派遣的将领","带人迎回被陈川部下掳走的百姓，使他们分别归家。"),
        person("沿黄河坞堡的住民","筑寨避乱的乡里人","一部分坞堡须顾及被扣作人质的子弟。堡主与两边维持往来，也向祖逖报信。"),
      ],
      sources:[biography,later,gazetteer],
    }),
    frame({
      phase:"action",heading:"修筑武牢，想再过黄河，却病逝在雍丘",
      when:"321年 · 北进黄河的准备未成",where:"武牢 · 黄河北岸方向 · 雍丘",view:frontier,
      caption:"武牢是筹备点 · 未画过河战果",
      lead:"看最后一处修城的地点，再回到祖逖实际停下的地方。",
      stageBeats:[tab("plan","修武牢","拟渡黄河"),tab("court-news","朝廷变动","戴渊受命"),tab("died","321年","病逝雍丘")],
      spoken:[
        say("祖逖还想继续向黄河以北推进。他让人修临近黄河的武牢城。地图上，武牢在雍丘的西边，是准备向前走的一处据点。"),
        say("这时朝廷任命戴渊来统领几个北方州的军务。祖逖忧心自己的计划难继续，又听说王敦和朝中官员有冲突，担心会再起内乱。"),
        say("三百二十一年，祖逖病逝在雍丘。他没能完成渡黄河以北的计划。朝廷让他的弟弟祖约接领所部。","resolution"),
      ],
      actions:[
        light(["yongqiu","wulao"],{},"region"),
        bearing("wulao","northOfRiver","拟北渡黄河",at("继续向黄河以北推进",920,800),{until:"修临近黄河的武牢城",untilAt:3500,untilOffset:3380}),
        bearing("yongqiu","wulao","向西看武牢",at("武牢在雍丘的西边",6280,6160),{until:"朝廷任命戴渊",untilAt:11204,untilOffset:380}),
        focus("wulao","plan","fort","武牢 · 修城备进","临近黄河；北进仍是计划",at("修临近黄河的武牢城",3500,3380)),
        hint("武牢标筹备地，不标成已渡河。",at("修临近黄河的武牢城",3500,3380)),
        focus("yongqiu","court-news","letter","雍丘 · 北面军务另置都督","戴渊受命，祖逖也忧心江南内乱",at("朝廷任命戴渊",11204,380),"message"),
        focus("yongqiu","died","fort","321年 · 祖逖病逝雍丘","祖约接领部众，北进未完成",at("祖逖病逝在雍丘",23265,1500),"army"),
      ],
      sources:[biography,later,compilation],
    }),
    frame({
      phase:"aftermath",heading:"谯、梁的百姓，记住的是帮他们留下来过日子的人",
      when:"321年以后 · 谯、梁乡里记祖逖",where:"谯、梁 · 雍丘 · 寿春",view:towns,
      caption:"谯、梁立祠 · 各祠具体位置未详",
      lead:"从雍丘回看谯、梁立祠。",
      stageBeats:[tab("memory","谯、梁立祠","百姓记住祖逖"),tab("retreat","退到寿春","祖约没守住"),
        tab("next","下一篇",chronological ? "淝水两岸" : "东晋后期的长安父老")],
      spoken:[
        say("祖逖死后，《晋书》记谯、梁一带的百姓给他立祠。最初他带数百户离开战乱，后来又带百余户渡江北上，帮一些留在北方的人归家、恢复生活。","resolution"),
        say("范阳人李产曾为避乱追随祖逖。祖逖死后，他带着十多个子弟离开祖约，回到乡里。次年后赵重新攻入河南，祖约抵挡不住，往南退到了寿春。","memory"),
        say(chronological ? "几十年后，这座淮河边的城叫寿阳。下一篇把地图留在这里，看北方的前秦怎么一路打到淝水。" :
          "沿时间线再往后看，东晋北伐军到了长安。那里也有一群父老，出来挽留就要离开的人。","memory"),
      ],
      actions:[
        light(["yongqiu"],{},"region"),
        light(["qiaoLiang"],at("谯、梁一带的百姓",2220,2100),"region"),
        focus("qiaoLiang","memory","house","谯、梁 · 百姓立祠","所记为地方祭祀，祠址未定位",at("给他立祠",3900,3780),"memory"),
        focus("henanFront","memory","person","李产 · 带十多个子弟回乡","曾随祖逖避乱，离开祖约后的归路未详",at("带着十多个子弟",18366,4360),"memory"),
        clear(at("往南退到了寿春",25986,11980)),
        route(["henanFront","shouchun"],"army","column",at("往南退到了寿春",25986,11980),
          {beat:"retreat",direction:"向南退到寿春"}),
        light(["shouchun"],at("往南退到了寿春",25986,11980),"region"),
        chronological ? hint("下一站 · 寿春一带后称寿阳，回到淝水两岸。",{beat:"next",...at("这座淮河边的城叫寿阳",29722)},[116.79,32.66,2.4]) :
          hint("下一站，东晋后期的长安。",{beat:"next",...at("东晋北伐军到了长安",29722,1640)},wide),
      ],
      people:[person("李产","从范阳来避乱的人","曾投靠祖逖。祖逖死后，李产带十多个子弟悄悄回乡，史书没有留下具体路线。")],
      nextTheme:chronological ? {id:"guard-ancient-feishui",label:"接着看淝水两岸"} :
        {id:"emotion-sent-tao-yuanming",label:"接着看长安父老"},
      sources:[biography,compilation],
    }),
  ].map((shot,originalOrder)=>({...shot,originalOrder}));
}
