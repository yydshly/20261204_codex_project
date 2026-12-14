import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const nanqiaoId="emotion-ed-nanqiao-drivers";
export const nanqiaoTitle="南侨机工与滇缅公路";

const xz=["江苏省档案馆 · 徐州会战","https://dajs.gov.cn/art/2015/9/16/art_120_9974.html"];
const call=["福建日报 · 陈嘉庚与南侨机工，含通告节录与白雪娇家书刊页","https://www.fjdaily.com/app/content/2025-11/19/content_3706534.html"];
const ocf=["中国侨联 · 抗日战争时期的南洋华侨回国机工服务团","https://www.zg.org.cn/zthd/2015nzt/jnkz70zn/krqy/201507/t20150724_25614.html"];
const roads=["《惠通桥之战》· 铁路、公路与分段转运","https://tuibook.com/wp-content/uploads/2024/04/20240411103318760.pdf#page=22"];
const freight=["滇缅运输线上的南侨机工 · 物资入境与接运","https://m.krzzjn.com/show-556-57130.html"];
const garage=["人民日报海外版 · 陈渝萍讲父亲陈金福的护照、木板与检修车表","https://paper.people.com.cn/rmrbhwb/pc/attachement/202509/15/acac5359-112b-4561-b4e2-3b19dddcf57a.pdf#page=1"];
const museum=["中国华侨历史博物馆 · 滇缅公路上的巾帼英雄","https://paper.people.com.cn/rmrbhwb/html/2022-01/31/content_25901281.htm"];
const records=["国家档案局 · 南侨机工档案申报材料，复员与李月美改送回籍文件目录","https://www.saac.gov.cn/mowcn/cn/c100513/202104/77d37779d7534cdd8e7f2ff73bf05ed9/files/882996d668c84e30a8c56bf79e1849ee.pdf#page=18"];
const ferry=["《瞭望》· 功果桥抢通、惠通桥中断与叶晓东寻亲","https://society.yunnan.cn/system/2025/09/20/033655546.shtml"];
const gong=["大理日报 · 澜沧江上的功果桥","https://dalidaily.dlzrm.cn/202509/05/content_73663.html"];
const bridge=["云南 · 回望老桥，怒江惠通桥","https://www.ynxc.gov.cn/html/2025/shekedongtai_0908/3029588.html"];
const interview=["新华社 · 叶晓东讲述父亲陈团圆在芒市的遭遇","https://www.chinanews.com/mil/2014/08-14/6493955.shtml"];
const memorial=["南方日报 · 叶晓东和父亲的照片","https://epaper.nfnews.com/m/ipaper/nfrb/html/202508/15/content_10144959.html"];
const north=["黑龙江省人民政府 · 杨靖宇在吉林濛江","https://www.hlj.gov.cn/hlj/c107856/202508/c00_31868817.shtml"];
const places={
  xuzhou:place("徐州 · 今江苏徐州",[117.2,34.263],xz,"从上一回两条铁路交会的地方转看西南。","left"),
  guangzhou:place("广州 · 广东",[113.264,23.13],ocf,"1938年10月广州失守，沿海输入物资愈发困难。","right"),
  kunming:place("昆明 · 云南",[102.704,25.045],ocf,"滇缅公路东端，也是回国机工受训、分派的一站。","right"),
  yangon:place("仰光 · 缅甸港口",[96.16,16.79],roads,"海外物资由海船卸到港口，换乘火车。","left"),
  mandalay:place("曼德勒 · 缅甸中部",[96.089,21.975],roads,"铁路北上再转往腊戍。图中连线只表示接运顺序。","left"),
  lashio:place("腊戍 · 缅甸东北",[97.749,22.934],roads,"铁路转公路。图中车辆从这里接运物资。","left"),
  wanting:place("畹町 · 今云南瑞丽",[98.072,24.08],roads,"滇缅公路入境处。今天在这里能见到南侨机工纪念碑与纪念馆。","left"),
  mangshi:place("芒市 · 滇西",[98.578,24.435],interview,"沿线转运地。陈团圆在芒市成家，1944年在这里遇害。","left"),
  longling:place("龙陵 · 云南",[98.691,24.586],roads,"芒市以东，公路往怒江去。","left"),
  huitong:place("惠通桥 · 怒江",[98.967,24.735],bridge,"1942年5月断桥，西岸有人未及撤回。标渡江区域。","right"),
  baosh:place("保山 · 云南",[99.167,25.114],roads,"由怒江往东，公路经过保山。","left"),
  gongguo:place("功果桥 · 澜沧江",[99.37,25.44],gong,"云龙县功果村附近的旧桥区域约位，不指今天的桥面或浮桥原址。","right"),
  xiaguan:place("下关 · 今云南大理",[100.224,25.583],roads,"滇缅公路经下关向东。","right"),
  lufeng:place("禄丰 · 云南",[102.073,25.15],roads,"回到昆明以前途经的地区。","left"),
  singapore:place("新加坡 · 南侨总会",[103.85,1.29],call,"陈嘉庚在这里动员机工。只标城市，未定位照片的拍摄处。","right"),
  penang:place("槟城 · 当时属英属马来亚",[100.33,5.414],museum,"白雪娇的告别信与李月美的报名经历分开讲。","left"),
  vietnam:place("越南 · 途经地区",[106.25,16.5],garage,"陈渝萍讲父亲经越南乘火车入滇。只指国家，未标港口或换车站。","right"),
  mengjiang:place("濛江 · 今吉林靖宇县",[126.811,42.386],north,"下一篇的故事发生地，标县域，不表示机工曾在这里活动。","left"),
};
const road=["lashio","wanting","mangshi","longling","huitong","baosh","gongguo","xiaguan","lufeng","kunming"];
const rail=["yangon","mandalay","lashio"];
const line=(part,path)=>({part,open:true,outline:path.map(id=>places[id].coords)});
const highway=line("road",road);
const view=(id,bounds,start,compactStart,cityPlan)=>({regionalCamera:{id:"nanqiao-"+id,bounds,start,compactStart},cityPlan});
const china=view("south",[98,18,122,39],[109.8,28.65,.94],[109.8,33,.64]);
const supply=view("supply",[91,13,108,29],[98.1,20.77,.92],[99.25,24.8,.49],[line("track",rail),highway]);
const malaya=view("malaya",[96,-1.5,108,8.5],[102,3.15,.95],[102,5.7,.62]);
const home=view("home",[94,-4,116,30],[102.6,11.9,.675],[104,22.5,.39]);
const corridor=view("highway",[96.6,21.6,103.97,27],[100.14,24.19,.99],[100.13,25.46,.74],[highway]);
const bridges=view("bridges",[97.8,24.02,100.42,26.06],[99.17,25.05,.96],[99.1,25.5,.65],[highway]);
const west=view("west",[97.7,23.84,99.8,25.39],[98.72,24.56,.89],[98.67,24.94,.61],[highway]);
const handoff=view("next",[90,16,135,50],[98.07,24.08,3],[98.07,25.48,2.15]);
const base={map:"wartime-control",segment:0,mapLayout:"nanqiao",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-nanqiao.svg",cellSize:96,columns:8,
    roles:["organizer","teacher","driver","mechanic","nurse","worker","father","son"],
    caption:"身份图标为示意。公路、铁路只连主要节点，车辆是分段接运示意。"}};
const pin=(cue,place,label,owner="place")=>({type:"city-control",cue,place,label,owner:"nanqiao-"+owner});
const actor=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const route=(cue,path,direction,tone,travelMs,until,via)=>({
  ...arrow(cue,path,direction,"nanqiao-"+tone,tone==="rail"?"rail":tone==="home"?"direction":"truck",until),
  travelMs,via,compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,channelClearance:16});
const panel=(cue,state,place,material)=>({type:"nanqiao-visual",cue,state,place,locate:false,panelHeight:144,...(material?{material}:{})});
const hub=()=>pin(null,"kunming","昆明 · 转运","hub");
const border=()=>pin(null,"wanting","畹町 · 入境","hub");
const work={...base,...corridor,when:"战时的滇缅公路",area:"缅甸 / 滇西 / 昆明",sites:["lashio","wanting","kunming"],caption:"分段接运示意 · 非个人行车轨迹"};

export function nanqiaoEpisode(quote){
  return episode(places,[
    {
      ...base,...china,phase:"opening",when:"1938年秋至1939年初",area:"徐州 / 广州 / 昆明",
      heading:"徐州的火车过后，再看昆明等的汽车",
      caption:"从徐州转看西南 · 三地不代表一条运输线",sites:["xuzhou","guangzhou","kunming"],
      opening:"徐州的故事里，两条铁路把各路人马送到一起。现在换个问题，沿海港口接连失守，海外运来的药品和汽油，怎么送到中国内地？",
      spoken:[
        say("还记得徐州交会的那两条铁路吗？这一回，把目光沿海岸往南移。一九三八年十月，广州也失守了。","context"),
        say("沿海的港口接连落到日军手里，海外来的药品、汽油，怎么运进内地？往西看，云南昆明，刚接通一条通往缅甸的公路。"),
      ],
      actions:[pin(null,"xuzhou","徐州 · 铁路交会"),panel("徐州","cross","xuzhou"),
        pin("广州也失守","guangzhou","广州 · 失守","cut"),panel("广州也失守","coast","guangzhou"),
        panel("药品","cargo","guangzhou"),pin("云南昆明","kunming","昆明 · 滇缅公路","hub"),panel("云南昆明","link","kunming")],
      sources:[xz,ocf,garage],
    },
    {
      ...base,...supply,phase:"action",when:"1938年底",area:"仰光 / 曼德勒 / 腊戍 / 昆明",
      heading:"海船卸了货，火车只能送到腊戍",caption:"蓝线是铁路，赭线是公路 · 转运方向示意",
      sites:["yangon","mandalay","lashio","wanting","kunming"],
      opening:"从港口一路看到昆明，就知道路通以后为什么还得向海外求助。缅甸的铁路只走完前半段，剩下的山路得靠汽车。",
      spoken:[
        say("跟着一批货走。海船先在缅甸的仰光卸货。换上火车，往北过曼德勒，再往东北，到腊戍。铁轨到这里就到头了。"),
        say("从腊戍换汽车，过畹町，进云南，再翻山去昆明。这一段，才叫滇缅公路。"),
        say("可会开车的司机不够，车半路坏了，还得有懂修理的人。昆明的西南运输处，向南洋的华侨求助。"),
      ],
      actions:[pin(null,"yangon","仰光 · 海港","hub"),panel("仰光","dock","yangon"),
        route("换上火车",rail,"铁路北上","rail",4500,"从腊戍换汽车",{mandalay:"曼德勒",lashio:"铁轨"}),panel("换上火车","rail","mandalay"),pin("往北过","mandalay","曼德勒"),
        pin("到腊戍","lashio","腊戍 · 换汽车","hub"),panel("铁轨","transfer","lashio"),
        route("从腊戍换汽车",road,"公路入滇","road",4500,null,{wanting:"畹町",kunming:"去昆明"}),pin("过畹町","wanting","畹町"),pin("翻山","kunming","昆明","hub"),
        panel("从腊戍换汽车","truck","wanting"),panel("司机不够","missing","kunming")],
      sources:[roads,freight,ocf,garage],
    },
    {
      ...base,...malaya,phase:"action",when:"1939年2月",area:"南洋 / 新加坡",
      heading:"陈嘉庚的通告，找两种人",caption:"南洋 · 以新加坡为起点看招募",sites:["singapore"],
      opening:"当时说的南洋，包括新加坡、马来亚等地。机工是这些回国服务的汽车司机和修理人员的合称。点开旧照，看陈嘉庚动员机工。",
      spoken:[
        say("地图再往南，找到新加坡。一九三九年二月，侨领陈嘉庚主持的南侨总会，发出第六号通告。要找两种人，会开车的，会修车的。通告里有这么一句。"),
        say(quote.text,"quote"),
        say("愿意回去的，就到当地的华侨筹赈会报名。筹赈会还帮他们出旅费。头一批八十人，后来陆续走了三千多人。他们有了一个共同的名字，南侨机工。"),
      ],
      actions:[pin(null,"singapore","新加坡 · 南侨总会","hub"),panel("新加坡","call","singapore","nanqiao-call"),
        actor("侨领陈嘉庚","singapore","陈嘉庚","organizer","南侨总会主席","头一批"),panel("第六号通告","notice","singapore"),
        {...panel(quote.text,"pledge","singapore"),text:quote.text},panel("筹赈会报名","sign","singapore"),panel("头一批","number","singapore")],
      sources:[ocf,call,records],
    },
    {
      ...base,...malaya,phase:"action",when:"1939年",area:"新加坡 / 槟城",
      heading:"一个留下家书，一个换了报名处",caption:"槟城 · 两位报名者的经历",sites:["singapore","penang"],
      opening:"把同一份招募通告拿到两户人家看。白雪娇怎么对父母开口？李月美会开车，为什么还要报两次名？报刊上的信是排印本。",
      spoken:[
        say("新加坡西北边，是马来亚的槟城。白雪娇走前，留了一封信给父母。她舍不得双亲和弟妹。可她也想，大家凑起来能汇成一片海，自己愿意出一滴水的力。"),
        say("同在槟城的李月美，原先跟同学上街卖花募捐。她会开车，听说缺司机，赶去报名。招募的人一看是个姑娘，没收她。"),
        say("据中国华侨历史博物馆介绍，她剪去头发，换上弟弟的衣服，到另一个报名点。这一回，她入选了。"),
      ],
      actions:[pin(null,"singapore","新加坡"),pin("槟城","penang","槟城","hub"),
        panel("槟城","letter","penang","nanqiao-letter"),actor("白雪娇","penang","白雪娇","teacher","给父母留信","同在槟城"),
        panel("弟妹","drop","penang"),actor("李月美","penang","李月美","driver","从募捐到报名"),
        panel("卖花","flowers","penang"),panel("没收她","refused","penang"),panel("弟弟的衣服","admitted","penang")],
      sources:[ocf,call,museum],
    },
    {
      ...base,...home,phase:"action",when:"1939年 · 第八批",area:"新加坡 / 越南 / 昆明",
      heading:"跟一位修理工回国",caption:"经越南入滇 · 只示方向，站点未详",
      sites:["singapore","vietnam","kunming"],
      opening:"机工回国的路和货物进来的路要分开看。陈金福的女儿提到父亲从新加坡出发，经越南乘火车到昆明。图上虚线只示方向。",
      spoken:[
        say("再看一位修车的人，陈金福。他十一岁进汽车修理厂当学徒。女儿陈渝萍说，父亲知道回去就要上前线，还是报了名。"),
        say("他跟第八批机工从新加坡出发，先到越南，再坐火车进昆明。到昆明，还要集训，再分到运输大队。"),
        say("有人上车跑运输，有人留在沿途车站和修理厂。车队要往前走，两头都得有人。"),
      ],
      actions:[pin(null,"singapore","新加坡"),panel("修车","apprentice","singapore"),
        actor("陈金福","singapore","陈金福","mechanic","修车厂的机工","从新加坡出发"),
        panel("第八批","batch","singapore"),route("从新加坡出发",["singapore","vietnam","kunming"],"经越南入滇","home",4300,"到昆明，还",{vietnam:"先到越南",kunming:"火车进昆明"}),
        pin("先到越南","vietnam","越南 · 途经"),pin("火车进昆明","kunming","昆明 · 集训","hub"),panel("坐火车","inland","kunming"),
        actor("到昆明，还","kunming","陈金福","mechanic","集训后分队"),panel("集训","training","kunming"),panel("修理厂。车队","station","kunming")],
      sources:[garage,ocf],
    },
    {
      ...work,...view("relay",corridor.regionalCamera.bounds,[98.05,23.56,1.73],[98.07,24.19,1.29],[highway]),
      phase:"action",heading:"一车货，怎么过两条江",sites:["lashio","wanting","mangshi","huitong","baosh","gongguo","xiaguan","kunming"],
      opening:"从西往东，先过怒江，再过澜沧江。沿途设站，物资可以分段换车接运。跟着货物走，不把几个路段都安到同一位司机身上。",
      spoken:[
        say("现在跟车走。腊戍装上车的，有面粉，有轮胎，还有药品。向北过畹町，到芒市一带，有的货就卸下来，等下一辆车接着送。"),
        say("从芒市继续往东，翻过山，到惠通桥，跨过怒江，才到保山。"),
        say("再往东，功果桥底下是另一条江，澜沧江。过了江，经下关，最后才到昆明。中间哪座桥一断，车都过不去。"),
      ],
      actions:[pin(null,"lashio","腊戍"),panel("腊戍装","load","lashio"),route("还有药品",road.slice(0,3),"入境","road",3200,"从芒市继续",{wanting:"过畹町",mangshi:"芒市一带"}),
        pin("向北过","wanting","畹町"),pin("到芒市","mangshi","芒市","hub"),panel("卸下来","relay","mangshi"),
        {type:"guidance",cue:"等下一辆车",view:[98.73,24.68,2.55],compactView:[98.84,25.135,2.16],guidance:"从芒市往保山走，先过怒江。"},
        route("从芒市继续",road.slice(2,6),"过怒江","road",4700,"再往东",{huitong:"到惠通桥",baosh:"才到保山"}),panel("翻过山","pass","longling"),
        pin("到惠通桥","huitong","惠通桥"),panel("到惠通桥","salween","huitong"),pin("才到保山","baosh","保山"),
        {type:"guidance",cue:"才到保山",view:[101.06,25.35,1.18],compactView:[100.87,26.08,1.26],guidance:"从保山过澜沧江，经下关到昆明。"},
        route("再往东",road.slice(5),"向东","road",6300,null,{gongguo:"功果桥底下",xiaguan:"经下关",kunming:"才到昆明"}),pin("功果桥底下","gongguo","功果桥"),panel("功果桥底下","mekong","gongguo"),
        pin("经下关","xiaguan","下关"),pin("才到昆明","kunming","昆明","hub"),panel("才到昆明","arrival","kunming")],
      sources:[garage,roads,bridge,gong,ferry],
    },
    {
      ...work,phase:"action",heading:"货车上为什么还带一块木板",caption:"陈金福的随车物件与检修记录 · 不定位翻车处",
      opening:"陈渝萍讲的木板，能让人看见车里的日子。另一件材料是一张检修车表，上面还有父亲在路上遇险的记录。",
      spoken:[
        say("陈金福的女儿说，父亲他们出车，会带一块木板。货物塞满了车，夜里没地方睡，木板搭起来就是床。碰上路面不平，又能拿它垫路。"),
        say("有一回，陈金福躲空袭警报，连车翻进田里。这件事，记在一九四一年的检修车表上。"),
        say("平常跑完一趟，哪怕到了站，司机和修理工还得先把车检查一遍，修好，擦干净，等着再出发。"),
      ],
      actions:[border(),hub(),panel("陈金福","board","wanting"),panel("夜里","bed","wanting"),
        panel("垫路","pave","wanting"),panel("空袭警报","alarm","wanting"),panel("检修车表","form","kunming"),panel("检查一遍","check","kunming")],
      sources:[garage,ocf],
    },
    {
      ...work,phase:"action",heading:"半路上，谁来接住司机",caption:"李月美的经历据博物馆讲述 · 事发弯道未详",
      opening:"不把没有地名的事故钉在某一处山道上。沿着图上的公路，看李月美从司机换到另一个岗位。",
      spoken:[
        say("还记得在槟城报了两次名的李月美吗？博物馆讲到，她碰上塌方，车过不去，人得留下看守整车物资。"),
        say("一九四〇年五月，她在一个急弯翻了车。一名路过的南侨机工把她从驾驶室里救出来，送进医院。伤好以后，她到机工卫生所，当了护士。"),
      ],
      actions:[border(),hub(),panel("李月美","rain","wanting"),panel("塌方","wait","wanting"),
        panel("急弯","bend","wanting"),panel("路过的","help","wanting"),panel("护士","nurse","kunming")],
      sources:[museum,records],
    },
    {
      ...base,...bridges,phase:"action",when:"抗战期间至1942年5月",area:"澜沧江 / 怒江",
      heading:"一座桥抢通了，另一座却不得不炸断",caption:"两江桥址约位 · 东边功果桥，西边惠通桥",
      sites:["gongguo","baosh","huitong"],
      opening:"澜沧江的功果桥遭到轰炸，附近百姓也来搭浮桥。到1942年，怒江的惠通桥却是中国守军自己炸断的。两座桥、两件事。",
      spoken:[
        say("人能救出来，桥被炸了怎么办？先看东边，澜沧江上的功果桥。日机轰炸以后，附近的百姓和机工、工程人员一起，找来空油桶。"),
        say("把桶扎在一起，浮在江上，再往上铺木板，就这样搭出一座浮桥，车又能过江了。"),
        say("再看西边，怒江上的惠通桥。一九四二年五月，日军从缅甸攻进滇西。为了拦住日军，中国守军炸断了这座桥。"),
      ],
      actions:[pin(null,"baosh","保山"),panel("东边","east","gongguo"),pin("东边","gongguo","功果桥 · 澜沧江","hub"),
        actor("附近的百姓","gongguo","乡亲和机工","worker","一起搭浮桥","再看西边"),panel("空油桶","drums","gongguo"),
        panel("铺木板","deck","gongguo"),panel("车又能过江","floating","gongguo"),
        pin("再看西边","huitong","惠通桥 · 怒江","cut"),panel("再看西边","west","huitong"),panel("炸断了","broken","huitong")],
      sources:[ferry,gong,bridge,interview],
    },
    {
      ...base,...west,phase:"resolution",when:"1942年断桥，1944年遇害",area:"怒江西岸 / 芒市",
      heading:"桥断以后，陈团圆没能回来",caption:"芒市只标活动区域 · 断桥与遇害相隔两年",
      sites:["huitong","mangshi"],
      opening:"桥东是保山方向，桥西有芒市。听儿子叶晓东讲父亲的遭遇，先要把断桥的年份和遇害的年份分清。",
      spoken:[
        say("桥断的时候，还有一批机工留在怒江西岸。往西南看，芒市。有个从新加坡回来的机工，叫陈团圆。他在这里，跟傣族姑娘郎玉宝成了家。","resolution"),
        say("儿子叶晓东后来讲，父亲没能撤回来。一九四四年，陈团圆和三名战友在芒市被日军杀害。那时，儿子才三个月大。","resolution"),
      ],
      actions:[pin(null,"huitong","惠通桥 · 已断","cut"),panel("怒江西岸","stranded","huitong"),pin("往西南看","mangshi","芒市","hub"),
        actor("叫陈团圆","mangshi","陈团圆","father","滞留怒江西岸","被日军杀害"),panel("叫陈团圆","family","mangshi"),
        panel("一九四四年","loss","mangshi"),panel("三个月大","child","mangshi")],
      sources:[interview,ferry,memorial],
    },
    {
      ...work,phase:"aftermath",when:"战后至1948年",area:"云南 / 复员档案",heading:"回去，还是留下",
      caption:"标示云南所藏档案 · 不推定李月美的归程",
      opening:"档案里有机工的复员登记、护照和改送回籍的公文。仅凭一件请办文件，不能确定一个人最终坐了哪一班船。",
      spoken:[
        say("抗战胜利以后，有人回了南洋。修车的陈金福，留在了国内。那位从司机转做护士的李月美呢？","memory"),
        say("云南省档案馆保存的文件里，有一封一九四八年十月的电报，办的是李月美申请改送回籍的事。只凭这封电报，还说不出她哪一天到了家。","memory"),
      ],
      actions:[hub(),border(),panel("抗战胜利","home","kunming"),panel("留在了国内","stay","kunming"),
        panel("李月美呢","request","kunming"),panel("一九四八年","cable","kunming"),panel("只凭这封","unknown","kunming")],
      sources:[ocf,garage,records,museum],
    },
    {
      ...base,...handoff,map:"today",phase:"aftermath",when:"今日回望",area:"畹町 / 吉林濛江",
      heading:"儿子找了大半辈子，才看见父亲的脸",caption:"六人合影为位置示意 · 从畹町转看东北",
      sites:["wanting","mengjiang"],
      opening:"在畹町，叶晓东守着纪念碑。他要找的，是纪念馆展板上一只空相框里，原本应该放进去的那张照片。",
      spoken:[
        say("再回到中缅边上的畹町。陈团圆的儿子，后来随继父姓叶。他来这里守护南侨机工纪念碑。纪念馆里，父亲名字旁边，曾经只有一个空相框。","memory"),
        say("后来，机工后人捐来一张六人合影。二〇一九年，人像比对把线索指向后排右边。再查档案，核对姓名，叶晓东终于看到了父亲的模样。","memory"),
        say("下一篇，从西南转到东北。把时间拨回一九四〇年的冬天，在吉林濛江，我们去找杨靖宇。","transition"),
      ],
      actions:[pin(null,"wanting","畹町 · 纪念碑","hub"),
        panel("畹町","stone","wanting"),actor("随继父","wanting","叶晓东","son","陈团圆的儿子","下一篇"),
        panel("空相框","empty","wanting"),panel("六人合影","group","wanting"),panel("后排右边","back","wanting"),panel("核对姓名","recognize","wanting"),
        {type:"guidance",cue:"下一篇",view:[112.4,33.4,.93],compactView:[112.4,41,.6],guidance:"两篇之间的地图转场，不表示机工行程。"},
        panel("下一篇","next","mengjiang"),pin("吉林濛江","mengjiang","濛江 · 杨靖宇","hub")],
      sources:[memorial,ferry,interview,north],relatedStories:[link("emotion-hero-yang-jingyu","杨靖宇")],
    },
  ],{eraLabel:"民国 · 南侨机工",shortLabels:true});
}
