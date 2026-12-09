export const changshanId = "city-changshan";
export const suiyangId = "city-suiyang";

const tang = ["《旧唐书》卷九 · 玄宗纪下","https://zh.wikisource.org/zh-hans/舊唐書/卷9"];
const an = ["《资治通鉴》卷二百一十六 · 安禄山起兵","https://zh.wikisource.org/zh-hans/資治通鑑/卷216"];
const changshan = ["《资治通鉴》卷二百一十七 · 常山攻守","https://wk.100ke.info/zh-hans/資治通鑑_(四庫全書本)/卷217"];
const yan = ["《旧唐书》· 颜杲卿、颜泉明","https://www.shidianguji.com/book/LS0016/chapter/LS0016_1003"];
const manuscript = ["台北故宫博物院 · 颜真卿《祭姪文稿》","https://digitalarchive.npm.gov.tw/Collection/Detail/3?dep=P"];
const siege = ["《资治通鉴》卷二百一十九 · 睢阳围城与求援","https://zh.wikisource.org/zh-hans/資治通鑑/卷219"];
const loss = ["《资治通鉴》卷二百二十 · 睢阳失守与收复两京","https://zh.wikisource.org/zh-hans/資治通鑑/卷220"];
const biographies = ["《新唐书》卷一百九十二 · 张巡、许远与南霁云","https://zh.wikisource.org/zh-hans/新唐書/卷192"];
const hanYu = ["韩愈《张中丞传后叙》","https://zh.wikisource.org/zh-hans/張中丞傳後敘"];
const atlas = ["中国疆域变迁 · 天宝年间的疆域","../geography/#chapter/late-tang-contraction"];
const mapStudy = ["江山时序 · 安史之乱编年地图","https://deanchen.me/jiangshan-map/topics/story-anshi.html"];

const region = (name,lon,lat) => ({name,coords:[lon,lat],precision:"region"});
const point = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  tang:{coords:[108.2,33.7]},
  changan:point("长安 · 今陕西西安",108.94,34.26), fanyang:region("范阳 · 今北京城区西南部",116.35,39.89),
  pinglu:region("平卢 · 治营州，今辽宁朝阳",120.45,41.58), taiyuan:region("河东 · 治太原，今山西太原",112.48,37.73),
  gaocheng:region("藁城 · 今河北石家庄东部",114.83,38.03), changshan:region("常山 · 郡治真定，今河北正定一带",114.57,38.15),
  tumen:region("土门 · 太行山通道东口一带",114.31,38.09), jingxing:region("井陉一线 · 太行山通道",114.12,38.04),
  pingyuan:region("平原郡 · 今山东陵城一带",116.58,37.34), raoyang:region("饶阳一带",115.73,38.24),
  zhenyuan:region("真源 · 今河南鹿邑一带",115.49,33.87),
  lingchang:region("灵昌 · 今河南滑县一带",114.53,35.57), chenliu:region("陈留 · 今河南开封东南一带",114.53,34.57),
  luoyang:region("东都洛阳 · 今河南洛阳",112.48,34.63), yanshi:region("偃师一带",112.77,34.72),
  tongguan:region("潼关 · 关中东口",110.29,34.58), chengdu:region("成都 · 玄宗入蜀",104.07,30.67),
  lingwu:region("灵武 · 今宁夏一带",106.33,38.10), puzhou:region("蒲州 · 今山西永济一带",110.31,34.84),
  hebei:region("河北各处 · 寻访去向约示",115.08,37.96), suiyang:region("睢阳 · 今河南商丘一带",115.648,34.389),
  yongqiu:region("雍丘 · 今河南杞县",114.78,34.55), ningling:region("宁陵 · 今河南宁陵",115.31,34.45),
  southRoad:region("通向江淮 · 方位示意",117.68,32.8), linhuai:region("临淮 · 唐泗州，今江苏盱眙附近",118.45,33.05),
  puyang:region("濮阳一带",115.02,35.77), jiyin:region("济阴 · 今山东菏泽一带",115.48,35.23),
  northOfSuiyang:region("睢阳城外 · 围攻方向示意",115.65,34.85),
}};
const bounds = [100,28,124,44];
const broad = [112.77,36.5,1.04];
const north = [115.1,38.32,1.63];
const changshanView = [114.8,37.96,2.25];
const northPass = [113.67,38.1,2.37];
const nearby = [115.2,34.36,2.7];
const bridge = [112.03,35.13,1.38];
const ask = [116.65,33.87,2.58];
const wall = [115.66,34.38,6.15];

const contextMap = {
  replaceTerritories:true,territories:{},principal:"tang",region:[107,32,122,42],
  locatorOverview:"长安、河北与江淮",
  references:[{place:"tang",name:"唐",shape:{id:"Tang Dynasty",year:754},color:"#b97850",tone:"wu"}],
};
const note = (label,title,description,source) => ({label,title,description,source});
const orgGuide = [
  note("范阳","范阳 · 唐朝的东北边镇","治所在幽州，今北京一带。安禄山兼任范阳、平卢、河东节度使，从范阳发兵。",an),
  note("常山","常山 · 郡治真定","今河北正定一带。土门是太行山东侧的关键通道，图中箭头仅示走向和联络方向。",changshan),
  note("睢阳","睢阳 · 今河南商丘一带","从河南东部往江淮的要地。围城、求援与粮尽见于《新唐书》等记载。",biographies),
];
const cityGuide = [
  orgGuide[1],
  note("太原","太原 · 颜泉明送报经过之地","颜泉明原要赴京，途中被王承业留在太原。箭头画到太原，所示为送报人已到达的地方。",yan),
  note("祭侄文稿","758年 · 颜真卿祭奠颜季明","文中写颜杲卿守常山，也写颜泉明携回颜季明的首榇。真迹现藏台北故宫博物院。",manuscript),
];
const reliefGuide = [
  orgGuide[2],
  note("临淮","临淮 · 唐泗州，今江苏盱眙附近","志书记开元年间泗州迁临淮。南霁云到此向贺兰进明求援。图上取泗州古城遗址所在区域。",siege),
  note("宁陵","宁陵 · 今河南宁陵一带","南霁云与守宁陵的廉坦带兵回援。史书记出发与进城人数相差很大，路线画大致方向。",siege),
];
const say = (text,kind="narration") => ({text,kind});
const cue = (text,fallback=0,cueOffset=0) => ({cue:text,fallback,cueOffset});
const beat = (beat,title,detail) => ({beat,title,detail});
const person = (name,role,summary) => ({name,role,summary});
const light = (places,timing={},options={}) => ({type:"light",places,...timing,...options});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const hint = (guidance,timing,view) => ({type:"guidance",guidance,view,...timing});
const clear = timing => ({type:"focus-clear",...timing});
const route = (path,tone,traveler,direction,timing,options={}) =>
  ({type:"route",paths:[path],tone,traveler,direction,approximate:true,compact:true,arrow:true,travelMs:4200,...timing,...options});
const bearing = (from,to,direction,timing,options={}) =>
  ({type:"bearing",paths:[[from,to]],direction,approximate:true,arrow:true,tone:"geography",...timing,...options});
const mark = (place,beat,title,timing,detail="") => focus(place,beat,"fort",title,detail,timing,"army");
const circle = (place,beat,timing) => ({type:"route",rings:[place],tone:"army",beat,...timing});
const hansWords = "云虽欲独食，义不忍，虽食，且不下咽。";

function frame({phase,heading,when,where,lead,spoken,view=broad,guidePlaces=orgGuide,eraLabel="安史之乱",...visual}) {
  return {
    phase,heading,orientation:{when,area:where,eraLabel},spoken,scene,
    map:"tang-before-rebellion",physical_map:true,showStoryMarkers:false,roomForEraRail:true,
    contextMap:null,shortSubtitles:true,speechPacing:"continuous",inlinePlayback:true,
    regionalCamera:{id:suiyangId,bounds,start:view},
    mapGuide:{opening:lead,places:guidePlaces},caption:"地名与走向示意 · 城池易手另标",
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,{text})=>ms+[...text].length*235+420,1000),
    ...visual,
  };
}

export function suiyangEpisode({chronological=true}={}) {
  return [
    frame({
      phase:"opening",heading:chronological?"从马嵬回看，叛军为什么能从东北打到中原":"玄奘归来一百多年后，东北三镇握在同一人手里",
      when:"安史之乱前 · 唐玄宗天宝年间",where:"长安 · 范阳 · 平卢 · 河东",eraLabel:"唐天宝",
      lead:"先认三座边镇的治所，再看一支军队能从哪里出发。",
      contextMap,initialTerritories:["tang"],caption:"754年例 · 唐朝与三处边镇治所",
      stageBeats:[beat("tang","长安","唐玄宗在位"),beat("commands","东北三镇","范阳、平卢、河东"),beat("tension","朝廷与边镇","兵权集中")],
      spoken:[
        say(chronological
          ?"马嵬那支队伍已经向西走了。我们往东看，睢阳的人还在等援兵。先把时间拨回开战之前。唐朝到了玄宗的天宝年间，边境常年驻军，掌管一个军区的将领，叫节度使。"
          :"玄奘把经卷带回长安，一百多年后，唐朝到了玄宗的天宝年间。边境常年驻军，掌管一个军区的将领，叫节度使。","context"),
        say("往东北看，范阳治所在幽州，就是今天北京一带。平卢的治所在营州，今天辽宁朝阳附近。再向西，河东的治所是太原。安禄山一人兼领这三镇的兵。","context"),
        say("玄宗长期信任安禄山。安禄山和宰相杨国忠的矛盾却越来越深。朝廷的争执之外，关键是边镇已有常驻兵马，安禄山能够直接调动它们。","context"),
      ],
      actions:[
        light([chronological?"suiyang":"changan"]),
        ...(chronological?[focus("suiyang","tang","fort","从马嵬往东看 · 睢阳","随后回拨战前，认识燕军从哪里来。",cue("睢阳的人还在等援兵",3250),"geography")]:[]),
        focus("changan","tang","official","天宝年间 · 长安朝廷","唐玄宗在位，东北边镇有常驻军",cue("唐朝到了玄宗的天宝年间",3460,3340),"envoy"),
        hint("由长安北望，依次认范阳、平卢和河东。",cue("往东北看",10924),[115.2,38.52,1.2]),
        light(["fanyang"],cue("范阳治所在幽州",12144,1220)),
        focus("fanyang","commands","fort","范阳 · 治幽州","今北京一带，安禄山从这里发兵",cue("范阳治所在幽州",12144,1220)),
        light(["pinglu"],cue("平卢的治所在营州",16264,5340)),
        focus("pinglu","commands","fort","平卢 · 治营州","今辽宁朝阳附近",cue("平卢的治所在营州",16264,5340)),
        light(["taiyuan"],cue("河东的治所是太原",21604,10680)),
        focus("taiyuan","commands","fort","河东 · 治太原","这一镇也由安禄山兼领",cue("河东的治所是太原",21604,10680)),
        focus("fanyang","tension","soldier","安禄山 · 兼领三镇","常驻军与调兵权集中在边镇",cue("安禄山能够直接调动它们",36319,9000),"army"),
      ],
      sources:[tang,an,atlas,mapStudy],
    }),
    frame({
      phase:"action",heading:"安禄山从范阳南下，越黄河攻入洛阳",
      when:"755年冬至756年初 · 战事扩大",where:"范阳 → 灵昌渡河 → 陈留 → 洛阳",view:broad,
      stageBeats:[beat("start","755年冬","范阳发兵"),beat("south","沿河北南下","灵昌渡黄河"),beat("east","洛阳失守","叛军建立燕政权")],
      lead:"沿叛军路线看，黄河和洛阳是两个转折。",
      spoken:[
        say("七百五十五年冬，安禄山打着讨伐杨国忠的旗号，从范阳发兵。大军沿河北南下，有些州县来不及组织防守。"),
        say("到灵昌，也就是今天河南滑县一带，叛军渡过黄河。陈留失守，军队转向西，攻下东都洛阳。按唐朝纪年，洛阳在天宝十四载十二月失守。"),
        say("安禄山后来在洛阳称帝，国号燕。此时唐朝的长安仍在潼关以西。看回黄河北面的常山，那里的地方官开始想办法截断叛军的后路。"),
      ],
      actions:[
        light(["fanyang","changan"]),
        mark("fanyang","start","755年冬 · 范阳发兵",cue("从范阳发兵",4220,4100),"叛军以讨伐杨国忠为名"),
        route(["fanyang","gaocheng","lingchang"],"army","column","向南 · 由范阳进入河北",cue("大军沿河北南下",5340,5220),{beat:"south",travelMs:4200}),
        route(["lingchang","chenliu"],"army","column","由灵昌渡黄河 · 进陈留",cue("叛军渡过黄河",12892,3460),{beat:"south",travelMs:2450}),
        focus("lingchang","south","pass","灵昌 · 渡过黄河","今河南滑县一带，古河道约示",cue("叛军渡过黄河",12892,3460)),
        mark("chenliu","south","陈留失守",cue("陈留失守",14392,4960),"叛军随后向西进洛阳"),
        route(["chenliu","luoyang"],"army","column","向西 · 陈留到洛阳",cue("军队转向西",15472,6040),{beat:"east",travelMs:2450}),
        mark("luoyang","east","东都洛阳失守",cue("攻下东都洛阳",16772,7340),"天宝十四载农历十二月"),
        mark("luoyang","east","燕 · 安禄山在洛阳称帝",cue("国号燕",25277,2320),"唐都长安尚在潼关以西"),
        hint("从洛阳转回黄河北岸的常山。",cue("常山",30537,7580),changshanView),
      ],
      sources:[an,tang,changshan,mapStudy],
    }),
    frame({
      phase:"action",heading:"常山和平原相互呼应，颜杲卿要断叛军后路",
      when:"755—756年之交 · 河北响应唐廷",where:"常山 · 土门 · 平原郡",view:changshanView,guidePlaces:cityGuide,
      lead:"颜杲卿守常山，颜真卿守平原，两地从东西配合。",
      stageBeats:[beat("roles","常山与平原","颜氏两地呼应"),beat("tumen","打开土门","切断叛军后路"),beat("report","颜泉明送报","实际走到太原")],
      spoken:[
        say("颜杲卿代行常山太守，郡治在真定，今河北正定一带。安禄山曾举荐他任职。洛阳陷落后，颜杲卿担心叛军继续西攻潼关，决定响应唐廷。"),
        say("他的堂弟颜真卿在东面的平原郡。颜真卿遣人联络，颜杲卿与长史袁履谦谋划夺回土门，打开通往太行山西侧的口子，牵制叛军。河北多郡随后响应。"),
        say("颜季明曾替家中与平原传话。颜杲卿还派儿子颜泉明向朝廷送报。送报的人走到太原，史书记当地节度使王承业扣住了他们，把功劳报成自己的。"),
      ],
      actions:[
        light(["changshan","pingyuan"]),
        focus("changshan","roles","official","颜杲卿 · 代行常山太守","郡治真定，今河北正定一带",cue("颜杲卿代行常山太守",120),"envoy"),
        bearing("pingyuan","changshan","由东向西 · 平原联络常山",cue("颜真卿遣人联络",17595,3460),{beat:"roles",tone:"message"}),
        focus("pingyuan","roles","official","颜真卿 · 平原太守","与常山互相联络，响应唐廷",cue("在东面的平原郡",15755,1620),"envoy"),
        focus("tumen","tumen","pass","袁履谦与颜杲卿 · 夺回土门","太行山东口，意在牵制叛军",cue("谋划夺回土门",21515,7380),"envoy"),
        light(["raoyang"],cue("河北多郡随后响应",27275,13140)),
        focus("changshan","roles","letter","颜季明 · 往来传话","颜真卿后来在祭稿里提到这段联系",cue("颜季明曾替家中与平原传话",29712),"message"),
        hint("顺太行山通道向西，朝廷军报到了太原。",cue("派儿子颜泉明向朝廷送报",33412,3700),northPass),
        route(["changshan","tumen","jingxing","taiyuan"],"envoy","letter","军报西行 · 常山到太原",cue("派儿子颜泉明向朝廷送报",33412,3700),{beat:"report",travelMs:4300}),
        focus("taiyuan","report","letter","太原 · 颜泉明的军报被扣","据《旧唐书》，王承业另报为己功",cue("节度使王承业扣住了他们",39092,9380),"message"),
      ],
      people:[person("袁履谦","常山长史","和颜杲卿谋取土门。常山失守后，与颜杲卿一起被押往洛阳。"),person("颜季明与颜泉明","颜杲卿的儿子","季明在常山、平原之间传话。泉明向朝廷送报，被留在太原。")],
      sources:[yan,changshan,manuscript],
    }),
    frame({
      phase:"action",heading:"史思明回攻常山，城破后还有人从井陉回来",
      when:"756年正月、二月 · 常山失守与收复",where:"洛阳 · 常山 · 井陉",view:changshanView,guidePlaces:cityGuide,
      lead:"先看叛军从南面回攻，再看唐军由太行西面进入常山。",
      stageBeats:[beat("besiege","回攻常山","史思明、蔡希德"),beat("fall","常山失守","军民与家属承受后果"),beat("relief","李光弼收复","井陉东出")],
      spoken:[
        say("河北起兵使叛军后路受威胁。安禄山派史思明、蔡希德回攻常山。太原没有出兵相救，守军昼夜抵抗，粮和箭都耗尽了。"),
        say("七百五十六年，常山失守。颜杲卿、袁履谦被押到洛阳遇害，颜季明也死在这场战事中。史书还记有许多居民被杀，有人被关押或流散。"),
        say("唐军后来自井陉向东。李光弼到常山时，城中有地方守兵响应。他收复常山，放出被拘押的颜、袁家属，还供给了她们送行所需。"),
      ],
      actions:[
        light(["changshan"]),
        route(["luoyang","lingchang","changshan"],"army","column","叛军向北回攻 · 常山",cue("派史思明、蔡希德回攻常山",3720,3600),{beat:"besiege",travelMs:4500}),
        circle("changshan","besiege",cue("守军昼夜抵抗",8660,8540)),
        mark("changshan","besiege","常山被围 · 粮与箭耗尽",cue("粮和箭都耗尽了",10240,10120),"唐军未能从太原接应"),
        mark("changshan","fall","756年 · 常山失守",cue("常山失守",14021,1620),"守军溃败，居民也遭杀害、流散"),
        route(["changshan","luoyang"],"survivors","party","被押南下 · 常山到洛阳",cue("被押到洛阳遇害",16781,4380),{beat:"fall",travelMs:4100}),
        focus("changshan","fall","resident","常山居民与家属","有遇害、遭拘押及流散者",cue("许多居民被杀",22521,10120),"message"),
        hint("唐军由太行山西面穿过井陉。",cue("唐军后来自井陉向东",26571),northPass),
        route(["taiyuan","jingxing","tumen","changshan"],"envoy","column","东出井陉 · 收复常山",cue("唐军后来自井陉向东",26571),{beat:"relief",travelMs:4600}),
        focus("changshan","relief","fort","李光弼 · 收复常山","地方守兵响应，唐军入城",cue("他收复常山",32151,5580),"envoy"),
        focus("changshan","relief","resident","被拘押的颜、袁家属","李光弼释放并资送",cue("放出被拘押的颜、袁家属",33331,6760),"message"),
      ],
      people:[person("常山地方守兵","城中的响应者","李光弼到常山时，城中团练兵起事响应。"),person("颜、袁等人的家属","被关押的人","李光弼收复常山后释放她们，供给送行所需。")],
      sources:[changshan,yan,manuscript],
    }),
    frame({
      phase:"action",heading:"城收回来以后，颜泉明去找流落的人",
      when:"757—758年 · 常山后续",where:"河北与洛阳 → 蒲州",view:[113.61,36.25,1.69],guidePlaces:cityGuide,
      lead:"军队夺回城池，找到失散的人还得靠人一处处寻访。",
      stageBeats:[beat("search","颜泉明寻亲","去河北寻访"),beat("people","流落者赴蒲州","接济与资送"),beat("write","758年","颜真卿写祭侄文稿")],
      spoken:[
        say("常山一度收复，战乱还在延续。唐军收复长安、洛阳以后，颜真卿让颜泉明再去河北寻亲。传记说，他先赎回姑母的女儿，再去赎自己的女儿时，已经找不到她。","resolution"),
        say("《旧唐书》还记，颜泉明把三百多名流落者带到蒲州。有将吏家属，也有受人役使的人。颜真卿供给他们生活所需，后来照各人的去处资送。","memory"),
        say("七百五十八年，颜真卿在蒲州写下《祭侄文稿》，追祭颜季明。今天还能看到这件亲笔稿。城破时失散或死去的人，很多没有留下名字。","memory"),
      ],
      actions:[
        focus("hebei","search","resident","颜泉明 · 战后寻亲","赎回姑母的女儿；自己的女儿后来失踪",cue("颜泉明再去河北寻亲",6560,6440),"message"),
        route(["hebei","puzhou"],"survivors","refugees","由河北去蒲州 · 去向示意",cue("把三百多名流落者带到蒲州",18007,2180),{beat:"people",travelMs:5000}),
        focus("puzhou","people","house","蒲州 · 收留流落者","有将吏家属和受人役使者，颜真卿接济",cue("把三百多名流落者带到蒲州",18007,2180),"envoy"),
        focus("puzhou","write","letter","758年 · 《祭侄文稿》","颜真卿追祭颜季明，亲笔稿今天仍存",cue("写下《祭侄文稿》",31356,2880),"message"),
      ],
      people:[person("颜泉明","寻访流散者的人","他先赎回一名亲人，之后自己的女儿失踪。他还将史书记载的三百余位流落者带到蒲州。"),person("三百余名流落者","战后等安置的家属与受役使者","到蒲州后，颜真卿供给他们生活所需，后来按各人去处资送。")],
      sources:[yan,manuscript,loss],
    }),
    frame({
      phase:"context",heading:"把时间拨回756年，潼关失守，战事压到河南东部",
      when:"756—757年 · 从潼关到雍丘",where:"洛阳 → 潼关 → 长安 · 河南东部",view:bridge,
      lead:"两条战线：西面是潼关，东面是通往江淮的路。",
      stageBeats:[beat("pass","潼关失守","燕军攻入长安"),beat("courts","朝廷西撤","玄宗入蜀，肃宗即位"),beat("yongqiu","河南东线","张巡自真源起兵")],
      spoken:[
        say("回到七百五十六年。西面的唐军原守潼关，哥舒翰受朝廷催促出关作战，败退后潼关失守。叛军随后进入长安。"),
        say("唐玄宗出奔入蜀。太子李亨转往灵武即位，是为唐肃宗。洛阳的安禄山死后，他的儿子安庆绪接掌了燕军。"),
        say("再看河南东部。张巡原是真源县令，起兵后到雍丘，后来转驻宁陵。向东再走一段是睢阳，这里离通往江淮的要道更近。"),
      ],
      actions:[
        light(["luoyang","tongguan","changan"]),
        route(["luoyang","tongguan","changan"],"army","column","燕军向西 · 潼关至长安",cue("潼关失守",7140,7020),{beat:"pass",travelMs:4800}),
        mark("tongguan","pass","756年 · 潼关失守",cue("潼关失守",7140,7020),"唐军出关败退，关中东口被打开"),
        mark("changan","pass","燕军进入长安",cue("叛军随后进入长安",8160,8040),"唐廷离开都城"),
        bearing("changan","chengdu","玄宗向西南 · 入蜀",cue("唐玄宗出奔入蜀",10321),{beat:"courts",tone:"survivors"}),
        focus("lingwu","courts","official","唐肃宗 · 灵武即位","太子李亨另行北上",cue("太子李亨转往灵武即位",11881,1560),"envoy"),
        mark("luoyang","courts","燕 · 安庆绪接掌",cue("安庆绪接掌了燕军",17741,7420),"安禄山死后之变"),
        hint("镜头向东，从雍丘看到睢阳。",cue("再看河南东部",19863),nearby),
        route(["zhenyuan","yongqiu"],"envoy","garrison","向西北 · 张巡由真源到雍丘",cue("起兵后到雍丘",23343,3480),{beat:"yongqiu",travelMs:3000}),
        focus("yongqiu","yongqiu","fort","张巡 · 自真源起兵后守雍丘","后转到宁陵，与睢阳军相接",cue("起兵后到雍丘",23343,3480),"envoy"),
        route(["yongqiu","ningling"],"envoy","garrison","张巡所部向东 · 转驻宁陵",cue("后来转驻宁陵",24883,5020),{beat:"yongqiu",travelMs:2700}),
      ],
      sources:[an,changshan,siege,tang,biographies],
    }),
    frame({
      phase:"action",heading:"张巡、许远合守睢阳，要挡住通往江淮的进路",
      when:"757年 · 睢阳围城",where:"宁陵 → 睢阳 · 江淮",view:nearby,guidePlaces:reliefGuide,
      lead:"先看睢阳所在的路口，再听谁负责守城。",
      stageBeats:[beat("join","宁陵入城","张巡会合许远"),beat("why","为何守","睢阳通向江淮"),beat("grain","粮路出问题","围城困住军民")],
      spoken:[
        say("七百五十七年，燕将尹子奇来攻，睢阳太守许远向张巡告急。张巡由宁陵进城，两人一起守睢阳。韩愈后来写，许远把军事指挥交给张巡。"),
        say("睢阳在今天河南商丘一带。向东南可通淮河一带，那里是唐朝后方。守军把睢阳看成江淮的屏障，想把叛军拖在这里。"),
        say("城里还住着百姓。史书说，部分储粮此前已运往濮阳、济阴，许远曾劝阻。张巡的姐姐也在军中替人缝补衣物，大家叫她陆家姑。围困越来越紧，军民都难以找到食物。"),
      ],
      actions:[
        light(["suiyang","ningling"]),
        mark("northOfSuiyang","join","燕将尹子奇 · 来攻睢阳",cue("燕将尹子奇来攻",1880,1760),"箭头仅示城外攻围方向"),
        route(["ningling","suiyang"],"envoy","garrison","从宁陵向东 · 张巡入睢阳",cue("张巡由宁陵进城",6940,6820),{beat:"join",travelMs:3000}),
        focus("suiyang","join","official","睢阳 · 张巡、许远合守","许远是本郡太守，把军事指挥交给张巡",cue("两人一起守睢阳",8960,8840),"envoy"),
        bearing("suiyang","southRoad","往东南通江淮 · 地理方向",cue("向东南可通淮河一带",18515,2620),{beat:"why",tone:"geography"}),
        focus("suiyang","why","pass","睢阳 · 河南通向江淮的路口","守军想拖住叛军，护住后方",cue("睢阳看成江淮的屏障",23115,7220),"envoy"),
        route(["suiyang","puyang"],"message","supply","围城前 · 调粮去濮阳",cue("储粮此前已运往濮阳、济阴",30764,3140),{beat:"grain",travelMs:3600,until:"大家叫她陆家姑",untilAt:38604,untilOffset:10980}),
        route(["suiyang","jiyin"],"message","supply","围城前 · 调粮去济阴",cue("储粮此前已运往濮阳、济阴",30764,3140),{beat:"grain",travelMs:3600,until:"大家叫她陆家姑",untilAt:38604,untilOffset:10980}),
        focus("suiyang","grain","resident","陆家姑 · 给将士缝补衣物","张巡的姐姐；《新唐书》留下了这个称呼",cue("大家叫她陆家姑",38604,10980),"message"),
        circle("suiyang","grain",cue("围困越来越紧",40384,12760)),
        focus("suiyang","grain","grain","睢阳被围 · 军民缺粮","围城以前有粮外调，城中还有居民",cue("军民都难以找到食物",41964,14340),"army"),
      ],
      people:[person("张巡与许远","睢阳守将和本郡太守","许远召张巡入城，两人合守。韩愈记许远委军事指挥给张巡。"),person("陆家姑","在军中缝补的张巡姐姐","《新唐书》记她在军中缝补，后来也遇害。书中只留下这个称呼。"),person("城中居民","与军队同时受困的人","围城中与士卒一起面临粮食短缺。")],
      sources:[siege,biographies,hanYu],
    }),
    frame({
      phase:"action",heading:"南霁云突围求援，临淮设了宴席却没有发兵",
      when:"757年 · 由睢阳突围",where:"睢阳 → 临淮",view:ask,guidePlaces:reliefGuide,
      lead:"先跟南霁云出城，再看临淮有没有发兵。",
      stageBeats:[beat("nan","南霁云","船工出身的将领"),beat("break","骑马突围","三十骑见于《通鉴》"),beat("linhuai","临淮求援","贺兰进明未发兵")],
      spoken:[
        say("守军需要援兵。南霁云早年替人驾船，安史之乱中做了将领，后来选择留下跟随张巡。张巡派他带骑兵出城。"),
        say("据《资治通鉴》，出城的是三十骑。他们冲过围城的军队，从睢阳往东南去临淮。临淮是唐代泗州，今天江苏盱眙附近。"),
        say("南霁云向当地将领贺兰进明求兵，贺兰没有发兵。据韩愈后来从老人那里听来的记述，贺兰摆宴留客，南霁云却想起睢阳还在挨饿的人。"),
        say(hansWords,"quote"),
      ],
      actions:[
        light(["suiyang"]),
        focus("suiyang","nan","person","南霁云 · 曾替人驾船","后来成为将领，留在睢阳",cue("南霁云早年替人驾船",1680,1560),"message"),
        circle("suiyang","break",cue("出城的是三十骑",12808,1600)),
        route(["suiyang","linhuai"],"envoy","rider","从睢阳东南突围 · 去临淮求援",cue("他们冲过围城的军队",14428,3220),{beat:"break",travelMs:5900}),
        light(["linhuai"],cue("今天江苏盱眙附近",20048,8840)),
        focus("linhuai","linhuai","fort","临淮 · 唐泗州","贺兰进明驻在今盱眙附近",cue("临淮是唐代泗州",18448,7240),"geography"),
        focus("linhuai","linhuai","official","贺兰进明 · 没有发兵","宴席故事由韩愈转述双庙老人",cue("贺兰没有发兵",25297,3080),"army"),
        {type:"float",text:"「"+hansWords+"」",attribution:"韩愈转述双庙老人所记南霁云的话",cueKind:"quote",...cue(hansWords,35164)},
      ],
      people:[person("南霁云","出城求援的将领","早年替人驾船，战乱中成为将领。他奉张巡之命率骑兵出城。"),person("贺兰进明","在临淮驻军的唐将","《通鉴》记他没有发兵。《张中丞传后叙》转述了临淮宴席的故事。")],
      sources:[siege,biographies,hanYu],
    }),
    frame({
      phase:"action",heading:"南霁云从宁陵带兵回城，围困仍没有解除",
      when:"757年 · 求援返程",where:"临淮 → 宁陵 → 睢阳",view:ask,guidePlaces:reliefGuide,
      lead:"临淮未出兵，宁陵确实出了兵，两条路分开看。",
      stageBeats:[beat("go","离开临淮","再往宁陵找兵"),beat("troops","廉坦出兵","《通鉴》记三千人"),beat("return","打回睢阳","约一千人进城")],
      spoken:[
        say("临淮没有答应出兵，南霁云离开临淮，往西北去宁陵。他和守宁陵的廉坦带步兵、骑兵回睢阳。《资治通鉴》记，出发时约三千人。"),
        say("他们趁夜穿过围城的军队，一路打到城下。史书说，除去死伤，只有约千人进了城。南霁云回来了，围城没有解除。"),
      ],
      actions:[
        route(["linhuai","ningling"],"envoy","rider","向西北 · 临淮到宁陵",cue("南霁云离开临淮",2060,1940),{beat:"go",travelMs:4800,until:"趁夜穿过围城的军队",untilAt:13438,untilOffset:440}),
        hint("镜头向西北回到宁陵。",cue("往西北去宁陵",3780,3660),[115.68,34.02,3.25]),
        focus("ningling","troops","soldier","宁陵 · 廉坦带兵赴援","据《资治通鉴》，出发约三千",cue("守宁陵的廉坦",5740,5620),"envoy"),
        route(["ningling","suiyang"],"envoy","column","宁陵向东 · 夜里打回睢阳",cue("趁夜穿过围城的军队",13438,440),{beat:"return",travelMs:3800}),
        focus("suiyang","return","soldier","回到睢阳 · 约千人进城","《资治通鉴》口径；围困仍未解除",cue("约千人进了城",19478,6480),"envoy"),
      ],
      people:[person("廉坦和宁陵的援兵","从宁陵出发的步骑","据《资治通鉴》，和南霁云率约三千人出发，约一千人冲进城。")],
      sources:[siege,biographies],
    }),
    frame({
      phase:"action",heading:"睢阳粮尽，守军与留在城里的人付出了代价",
      when:"757年 · 围城后期",where:"睢阳城内 → 洛阳方向",view:wall,guidePlaces:reliefGuide,
      caption:"围城与失守 · 城墙只作示意",
      lead:"粮尽以后，守军和城中人怎样撑下去？",
      stageBeats:[beat("hunger","军民挨饿","外援未能解围"),beat("choice","为什么没撤","守将考虑突围与江淮"),beat("fall","睢阳失守","张巡、许远等结局")],
      spoken:[
        say("城里粮食耗尽，士卒吃树皮，有人饿死。《新唐书》还记，张巡杀了自己的侍妾，许远杀了奴仆，充作军粮。其后还有居民遇害，许多死者的名字没有留下。"),
        say("有人提议弃城东撤。史书记，张巡和许远认为，守军已经饥病，突围恐怕走不远，睢阳一失，叛军又可以继续向江淮推进。他们选择继续守。"),
        say("七百五十七年，唐历十月，睢阳失守。张巡、南霁云、雷万春等被杀。许远被押往洛阳，到了偃师一带也遇害。按史书记载，朝廷派来的张镐抵达时，城已经失守。"),
      ],
      actions:[
        light(["suiyang"]),
        {type:"stronghold",place:"suiyang",caption:"睢阳 · 围城中的军民",...cue("城里粮食耗尽",120),
          states:{
            exhausted:{caption:"粮尽 · 军民受饥",...cue("有人饿死",2620,2500)},
            ending:{caption:"757年 · 睢阳失守",...cue("睢阳失守",30426,2960)},
          }},
        focus("suiyang","hunger","grain","城内粮尽 · 士卒和平民挨饿","史书记有居民受害，多数姓名未留",cue("城里粮食耗尽",120),"message"),
        focus("suiyang","choice","resident","城中有人提出撤离","守将顾虑伤病和江淮战线",cue("有人提议弃城东撤",13798),"message"),
        mark("suiyang","fall","757年 · 睢阳失守",cue("睢阳失守",30426,2960),"张巡、南霁云、雷万春等遇害"),
        hint("镜头拉远，标出许远被押往洛阳、遇害于偃师。",cue("许远被押往洛阳",35086,7620),[114.2,34.5,2.5]),
        route(["suiyang","yanshi"],"survivors","party","向洛阳押送 · 止于偃师",cue("许远被押往洛阳",35086,7620),{beat:"fall",travelMs:2800}),
        focus("yanshi","fall","person","偃师 · 许远被押途中遇害","据《新唐书》，押送目的地为洛阳",cue("偃师一带也遇害",37546,10080),"army"),
        focus("suiyang","fall","fort","张镐到时 · 城已失守","朝廷救援未赶上陷城",cue("张镐抵达时",42226,14760),"army"),
      ],
      people:[person("挨饿的士卒与百姓","同困睢阳的居民和守军","许多人饿死或遭杀害。史书没有逐一记下普通人的姓名与结局。"),person("张镐","朝廷派来救援的官员","《新唐书》记他抵达时睢阳已失守。")],
      sources:[biographies,siege,loss,hanYu],
    }),
    frame({
      phase:"aftermath",heading:"有人从围城活了下来，后来的人还在问守城的代价",
      when:"757年以后 · 幸存者与后世记述",where:chronological?"睢阳 · 临淮 · 宁陵":"睢阳 · 常山 · 河西",view:[116.55,34.62,2.05],guidePlaces:reliefGuide,
      lead:"从城破后的史书里，找幸存的人与没能留下姓名的人。",
      stageBeats:[beat("survive","于嵩","围城中的幸存者"),beat("memory","韩愈","记下口述，也为许远申辩"),
        chronological?beat("relief","南霁云","跟随求援的骑兵"):beat("hexi","接向河西","西边边镇也被战局牵动")],
      ...(chronological?{relatedStories:[{id:"emotion-ed-nan-jiyun",label:"接着看 · 南霁云求援"}]}:{}),
      spoken:[
        say("围城里有人活了下来。韩愈记，张籍后来见过从围城中活下来的于嵩。于嵩说起与张巡相处、城里守军的情形。至于普通居民中谁逃出、谁留下，史书没有逐户交代。","memory"),
        say("几十年后，韩愈写《张中丞传后叙》，为许远申辩，也记下南霁云求援的故事。读这篇文章，可以知道有人怎样记住守将，也能继续追问粮尽时谁承担了代价。","memory"),
        say(chronological
          ?"再把时间拨回城破之前。那时，睢阳派南霁云出去讨援兵。下一篇就跟着这名骑马的人，从睢阳到临淮，再回到城里，看看哪一路援兵肯走。"
          :"常山和睢阳打着仗，朝廷也要把西边的边兵调向内地。下一段我们从长安往河西走，看看远在伊州的人为什么会失去与长安的联系。","memory"),
      ],
      actions:[
        light(["suiyang"]),
        focus("suiyang","survive","person","于嵩 · 围城幸存者","张籍后来见过他；韩愈转述",cue("于嵩",5420,5300),"message"),
        focus("suiyang","memory","book","韩愈 · 《张中丞传后叙》","为许远申辩，也转写求援见闻",cue("韩愈写《张中丞传后叙》",15344,1040),"message"),
        ...(chronological ? [
          hint("睢阳在北，临淮在东南，宁陵在睢阳以西。",cue("从睢阳到临淮",35000,2500),ask),
          focus("suiyang","relief","soldier","南霁云求援 · 下一篇","回到城破之前，从睢阳出发。",cue("睢阳派南霁云出去讨援兵",29400,900),"envoy"),
        ] : [
          hint("由睢阳拉回长安，下一段沿河西向西。",cue("把西边的边兵调向内地",31677,2380),broad),
          focus("changan","hexi","official","长安与河西 · 下一段","边军东调，长安与西域之间的局势改变",cue("从长安往河西走",34597,5300),"envoy"),
        ]),
      ],
      people:[person("于嵩","生还的围城亲历者","张籍后来见到于嵩，向他问张巡、许远之事。韩愈在文章中转述这段口述。")],
      sources:[hanYu,biographies,atlas],
    }),
  ];
}

export function changshanEpisode() {
  const frames = suiyangEpisode({chronological:false}).slice(0,5);
  frames[4] = {...frames[4],phase:"aftermath"};
  return frames;
}
