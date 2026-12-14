import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const taierzhuangId="guard-modern-taierzhuang";
export const taierzhuangTitle="台儿庄守住以后，为什么徐州仍然失守";

const college=["西南联大博物馆 · 留昆的师范学院与旧址","https://bwg.ynnu.edu.cn/bwggk/bwgjj.htm"];
const report=["国家档案局 · 台儿庄大捷，含第二集团军战斗详报影件","https://www.saac.gov.cn/zt/2014-09/03/content_65288_5.htm"];
const telegram=["中央档案馆 · 1938年3月27日李宗仁致朱德、彭德怀电","https://www.saac.gov.cn/zt/2015-03/27/content_90122.htm"];
const county=["《台儿庄志》 · 第十九编台儿庄战役，临沂与台儿庄两地战况","https://shandong-chorography.org/database/c44/section/1/article/357/"];
const branch=["山东抗日战争纪念馆 · 台儿庄会战，铁路支线和峄县方向","https://www.sdkrzzjng.com/kzlct/qlkrfh/201506/t20150624_12602305.htm"];
const dates=["山东地情资料 · 台儿庄战役，3月接防至4月7日","https://shandong-chorography.org/database/f063/section/19/article/72/"];
const archive=["江苏省档案馆 · 徐州会战的铁路、外围战与浮桥、废墟旧照","https://dajs.gov.cn/art/2015/9/16/art_120_9974.html"];
const rules=["《台儿庄战役中的夏次叔》· 战区约法及民众工作","https://m.krzzjn.com/show-355-89921.html"];
const neighbors=["人民日报 · 台儿庄大战纪念馆展出的支前照片","https://www.sdxc.gov.cn/wmsd/tpxw/202509/t20250928_16531069.htm"];
const family=["新华网转载 · 居民李敬善讲述离家、返乡及自家旧墙","https://www.xinhuanet.com/mil/2015-09/28/c_128273876.htm"];
const bearer=["《山东抗战将士记忆》 · 第十九章，2013年张玉泉口述与2012年祭奠记录","https://shandong-chorography.org/database/f063/section/21/article/21/"];
const study=["苏圣雄《国军于徐州会战撤退过程再探》· 页304—307、318—319，前线与统帅部判断的差别","https://www.mh.sinica.edu.tw/FileUpload/719/2015%E8%98%87%E8%81%96%E9%9B%84-%E5%9C%8B%E8%BB%8D%E6%96%BC%E5%BE%90%E5%B7%9E%E6%9C%83%E6%88%B0%E6%92%A4%E9%80%80%E9%81%8E%E7%A8%8B%E5%86%8D%E6%8E%A2.pdf#page=6"];
const fronts=["中日共同历史研究报告 · 华北战事与徐州会战，南北两线及5月19日","https://www.mofa.go.jp/mofaj/files/100512963.pdf#page=194"];
const drivers=["福建日报 · 陈嘉庚与南侨机工，1939年招募司机、修理工","https://www.fjdaily.com/app/content/2025-11/19/content_3706534.html"];

const places={
  kunming:place("昆明 · 联大旧址",[102.699,25.066],college,"与上一篇同一处校园。开场从战后北返拉回1938年春，不表示师生来过战场。","left"),
  xuzhou:place("徐州 · 今江苏徐州",[117.2,34.263],archive,"津浦铁路和陇海铁路在此交会。李宗仁的标识指第五战区司令部所在城市。","left"),
  jinan:place("济南 · 山东",[117,36.66],report,"1937年12月失守。仅表示北方日军所据的方向。","right"),
  nanjing:place("南京 · 江苏",[118.796,32.06],report,"1937年12月失守。津浦铁路南端在长江北岸浦口，图中分开标示。","right"),
  teng:place("滕县 · 今滕州",[117.166,35.084],dates,"王铭章和川军守过的地方。沿用滕县篇的县城约位。","left"),
  lin:place("临城 · 今枣庄薛城",[117.258,34.796],branch,"津浦铁路和支线连接处。图上只示走向。","left"),
  ju:place("莒县 · 鲁东南",[118.84,35.58],county,"临沂方向的日军经莒县南下。连线只示来向。","right"),
  linyi:place("临沂 · 山东",[118.35,35.06],county,"庞炳勋部在临沂抵抗，张自忠率部来援。人物只标所在战场。","right"),
  zao:place("枣庄 · 今市中区一带",[117.56,34.86],branch,"旧枣庄约位。4月日军退向枣庄、峄县方向。","right"),
  yi:place("峄县 · 今枣庄峄城",[117.59,34.77],branch,"3月日军由峄县向南进攻台儿庄。","left"),
  town:place("台儿庄 · 大运河北岸",[117.743,34.555],branch,"鲁南运河边的城镇，位于徐州东北。浮桥、李家旧墙和城内的具体位置均不推定。","right"),
  zhao:place("赵墩 · 今江苏邳州一带",[117.88,34.32],branch,"支线在此接上陇海铁路。连接徐州的虚线解释当时的交通关系。","right"),
  huai:place("淮河一带 · 南线来向",[117.35,32.94],county,"指徐州以南的淮河方向，非具体渡河点。","right"),
  west:place("徐州以西 · 陇海线",[116.42,34.405],study,"铁路受阻的区段示意，不据此定位某座铁桥或一列车。","left"),
  southwest:place("豫皖交界 · 突围方向",[115.68,32.56],study,"各部转移路线不同。只示徐州西南的河南、安徽交界方向，不设单一会合地。","left"),
};

// Traffic links, not troop tracks. Connect historical junctions rather than present-day high-speed stations.
const trace=(part,...nodes)=>({part,open:true,outline:nodes.map(p=>typeof p==="string"?places[p].coords:p)});
const jinpu=trace("jinpu","jinan",[117.08,36.18],[116.84,35.55],"teng","lin",[117.36,34.56],"xuzhou",[116.98,33.64],"huai",[118.31,32.3],[118.72,32.11]);
const longhai=trace("longhai",[115.65,34.44],"west","xuzhou","zhao",[119.18,34.59]);
const spur=trace("branch","lin","zao","yi","town","zhao");
const canal=trace("canal",[117.36,34.56],[117.56,34.59],[117.74,34.546],[117.91,34.51],[118.08,34.44]);
const network=[jinpu,longhai],local=[...network,spur,canal];
const view=(id,bounds,start,compactStart,cityPlan)=>({
  regionalCamera:{id:"taier-"+id,bounds,start,compactStart},cityPlan,
});
const span=view("span",[99.2,21.5,121.7,39.4],[110.76,29.92,.79],[110.65,33.35,.55]);
const theatre=view("theatre",[113.6,30.4,121.25,38.25],[117.37,34.06,.91],[117.55,36.03,.47],network);
const hub=view("hub",[116.61,33.98,118.45,35.23],[117.51,34.56,.86],[117.55,34.815,.696],local);
const north=view("north",[116.38,33.98,119.38,35.96],[117.86,34.96,.92],[118.03,35.36,.67],network);
const plain=view("plain",[116.63,33.98,119.04,35.74],[117.78,34.73,.91],[117.84,35.10,.645],local);
const village=view("canal",[117.47,34.403,118.018,34.79],[117.74,34.56,.93],[117.74,34.635,.76],[canal]);
const retreat=view("retreat",[113.93,31.26,120.44,37.4],[117.04,34.03,.90],[117.07,35.10,.598],network);
const base={map:"wartime-control",segment:0,mapLayout:"taierzhuang",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-taierzhuang.svg",cellSize:96,columns:7,
    roles:["commander","general","division","clerk","resident","bearer","elder"],
    caption:"人物图标只区分身份。军队按战场标示，住户、浮桥和医院不标门牌。"}};
const pin=(cue,place,label,owner="place")=>({type:"city-control",cue,place,label,owner:"taier-"+owner});
const actor=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const route=(cue,path,direction,tone,until,travelMs=3100)=>({
  ...arrow(cue,path,direction,"taier-"+tone,tone==="look"?"direction":"garrison",until),
  travelMs,compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,channelClearance:11});
const panel=(cue,state,place="town",material)=>({type:"taierzhuang-visual",cue,state,place,locate:false,panelHeight:144,...(material?{material}:{})});
const xuzhou=()=>pin(null,"xuzhou","徐州 · 两线交会","hub");
const town=()=>pin(null,"town","台儿庄 · 运河北岸","guard");
const closeUp={...base,...village,area:"山东 / 台儿庄",sites:["town"],caption:"蓝线示运河走向 · 城内细节据口述示意"};

export function taierzhuangEpisode(){
  return episode(places,[
    {
      ...base,...span,phase:"opening",when:"回到1938年春",area:"昆明 / 徐州 / 台儿庄",
      heading:"四月赢了台儿庄，五月怎么又丢了徐州",
      caption:"从昆明转看徐州 · 地图转场",sites:["kunming","xuzhou","town"],
      opening:"把时间从三校北返拨回师生西迁的春天。先找徐州和它东北的台儿庄，两处相隔不远，却在前后两个月传来截然不同的消息。",
      spoken:[
        say("上一站，我们在昆明，看见了西南联大留下的教室。现在，把时间拨回一九三八年春天。联大师生还在往云南走，东边的徐州，已经打了起来。","context"),
        say("从徐州往东北看，运河边上有个小镇，叫台儿庄。四月，守军在这里打了胜仗。怎么才过了一个多月，徐州就失守了？"),
      ],
      actions:[pin(null,"kunming","昆明 · 联大旧址","memory"),panel("昆明","school","kunming"),
        pin("东边的徐州","xuzhou","徐州","hub"),panel("东边的徐州","spring","xuzhou"),
        pin("叫台儿庄","town","台儿庄","guard"),panel("四月","twoDates")],
      sources:[college,["西南联大博物馆 · 师生入滇","https://bwg.ynnu.edu.cn/info/1029/1167.htm"],archive,dates,fronts],
    },
    {
      ...base,...theatre,phase:"action",when:"1937年底至1938年春",area:"济南 / 徐州 / 南京",
      heading:"先看两条铁路怎样在徐州交会",caption:"铁路走向示意 · 红标日军，青标守军",
      sites:["jinan","xuzhou","nanjing"],
      opening:"南北的津浦线在徐州与东西的陇海线相交。南京、济南相继失守，夹在两地之间的徐州仍由中国军队控制。",
      spoken:[
        say("先看南北。上面是山东济南，下面是江苏南京。一九三七年十二月，南京、济南先后落到日军手里。夹在中间的徐州，还在中国军队手中。"),
        say("棕色这条津浦铁路，南北贯通。蓝色的陇海铁路，横着穿过徐州。中国军队靠这里调兵、运物资。日军要把南北两头接起来，就盯上了这个交点。"),
      ],
      actions:[pin("山东济南","jinan","济南","attack"),panel("山东济南","north","jinan"),
        pin("江苏南京","nanjing","南京","attack"),panel("南京、济南","south","nanjing"),
        pin("中间的徐州","xuzhou","徐州 · 中国军队","guard"),panel("中间的徐州","between","xuzhou"),
        panel("津浦铁路","vertical","xuzhou"),panel("陇海铁路","cross","xuzhou"),panel("调兵","supply","xuzhou")],
      sources:[report,county,archive],
    },
    {
      ...base,...hub,phase:"action",when:"台儿庄与徐州 · 铁路支线",area:"临城 / 台儿庄 / 赵墩",
      heading:"台儿庄在干线旁边，为什么也要守",
      caption:"棕色津浦，蓝色陇海，赭色支线 · 箭头只读交通关系",
      sites:["xuzhou","lin","town","zhao"],
      opening:"从津浦线上的临城沿支线看，经过运河北岸的台儿庄，能到南边的赵墩。接上陇海线就能往西到徐州。",
      spoken:[
        say("可台儿庄，明明在两条干线的旁边。把地图放大，沿津浦线找到临城。这里岔出一条支线，通到大运河北岸的台儿庄。"),
        say("顺着支线再往南，就到了赵墩。它接上了陇海线，往西就通徐州。守住台儿庄，就挡住了从这边过河、再转向徐州的路。"),
      ],
      actions:[xuzhou(),panel("两条干线","offMain","xuzhou"),pin("找到临城","lin","临城","hub"),
        route("岔出",["lin","zao","yi","town"],"临城支线","look","再往南"),panel("支线","spur","lin"),
        pin("北岸的台儿庄","town","台儿庄","guard"),panel("大运河","water"),
        route("再往南",["town","zhao"],"往南","look","往西就"),pin("到了赵墩","zhao","赵墩","hub"),panel("到了赵墩","junction","zhao"),
        route("往西就",["zhao","xuzhou"],"西通徐州","look",null,2200),panel("守住台儿庄","gate")],
      sources:[branch,archive,county],
    },
    {
      ...base,...north,phase:"action",when:"1938年3月 · 鲁南两路",area:"滕县 / 临沂 / 台儿庄",
      heading:"滕县失守时，东边的临沂还在打",caption:"红线示日军来向 · 青线示中国军队增援方向",
      sites:["teng","lin","ju","linyi","town"],
      opening:"两路日军希望靠拢。临沂方向，庞炳勋部和赶来支援的张自忠部阻住了东路日军。西面，滕县的战局已经改变。",
      spoken:[
        say("三月，日军想让两路人马靠拢。先看东边。一路从莒县往南，逼近临沂。庞炳勋带兵抵抗，张自忠率第五十九军，从临城赶来支援。日军在这里被拖住了。"),
        say("再看西边。还记得守滕县的川军师长王铭章吗？他在三月十七日殉国。滕县失守，沿津浦线南下的日军，又把战火推到了台儿庄一带。"),
      ],
      actions:[panel("两路人马","twoRoads","linyi"),pin("莒县","ju","莒县","attack"),
        route("莒县",["ju","linyi"],"日军南下","attack","张自忠",2400),pin("临沂","linyi","临沂","guard"),
        actor("庞炳勋","linyi","庞炳勋","general","临沂守军","张自忠"),panel("庞炳勋","holdEast","linyi"),
        pin("从临城","lin","临城","hub"),route("从临城",["lin","linyi"],"驰援临沂","guard","再看西边",2700),
        actor("张自忠","linyi","张自忠","division","来援","再看西边"),panel("张自忠","relief","linyi"),
        pin("守滕县","teng","滕县","guard"),actor("王铭章","teng","王铭章","general","川军师长","滕县失守"),
        panel("守滕县","teng","teng"),pin("滕县失守","teng","滕县 · 失守","attack"),pin("台儿庄一带","town","台儿庄","guard"),
        route("沿津浦线",["teng","lin","zao","yi","town"],"南下方向","attack"),panel("滕县失守","pressure")],
      sources:[county,dates,branch,report,["《滕县志》· 滕县保卫战","https://shandong-chorography.org/database/c46/section/3/article/137/"]],
    },
    {
      ...base,...plain,phase:"action",when:"3月下旬 · 运河边的守军",area:"徐州 / 峄县 / 台儿庄",
      heading:"谁留在庄里，谁去外围接应",caption:"人物标所在战场 · 连线只示来向",
      sites:["xuzhou","town","yi"],
      opening:"在徐州指挥的李宗仁把任务拆开。孙连仲部在运河边守，池峰城师接防台儿庄。庄外还有汤恩伯的部队。",
      spoken:[
        say("回到徐州。指挥这片战场的，是第五战区司令长官李宗仁。他要让一支部队在台儿庄把日军挡住，另有一支，留在外面接应。"),
        say("守在运河边的，是孙连仲的第二集团军。守庄的任务，落在池峰城的第三十一师身上。三月二十三日，日军从北面的峄县压了过来。"),
        say("日军冲进庄里，争夺从城墙打到了街巷。一处阵地，今天在这边手里，明天可能又换了人。庄外，汤恩伯的部队也在调动。"),
      ],
      actions:[pin(null,"xuzhou","徐州 · 第五战区","hub"),panel("回到徐州","orders","xuzhou"),
        actor("李宗仁","xuzhou","李宗仁","commander","第五战区","守在运河边"),
        pin("在台儿庄","town","台儿庄","guard"),panel("外面接应","outside"),
        actor("孙连仲","town","孙连仲","general","第二集团军","池峰城"),panel("孙连仲","sun"),
        actor("池峰城","town","池峰城","division","第三十一师","庄外"),panel("池峰城","chi"),
        pin("北面的峄县","yi","峄县","attack"),route("北面的峄县",["yi","town"],"日军南下","attack","庄外",2180),
        panel("日军冲进","lanes"),panel("汤恩伯","tang")],
      sources:[report,dates,county,branch,telegram,archive],
    },
    {
      ...base,...hub,area:"徐州 / 台儿庄",sites:["xuzhou","town"],caption:"战区约法与居民回忆 · 分开看",phase:"action",when:"守城之前和战时 · 庄里的住户",
      heading:"军队需要人帮忙，谁来管征派",
      opening:"一边是夏次叔替李宗仁起草的约法，一边是当地住户与纪念馆照片里的支前经历。纸面有规定，不能据此说每户都领到了伙食。",
      spoken:[
        say("庄里原本住着一家一家的人。军队来了，要人出力，谁管他们的饭？早在徐州，协助李宗仁办事的夏次叔，就建议先跟老百姓立个约。"),
        say("他起草的约法里，有两件事说得很实在。叫百姓来做工，得给伙食。不能强拉人当民夫。至于每家到底领到了什么，单看这份约法，还答不上来。"),
        say("当时还是孩子的李敬善，后来回忆，邻里帮着挖战壕。纪念馆留下的照片里，还能看见百姓往前送物资，往回抬伤员。警报一响，庄里人也得赶紧撤了。"),
      ],
      actions:[town(),panel("一家一家","homes"),
        pin("早在徐州","xuzhou","徐州 · 第五战区","hub"),actor("夏次叔","xuzhou","夏次叔","clerk","代拟约法","当时还是孩子"),panel("夏次叔","rules","xuzhou"),panel("得给伙食","rice"),panel("每家到底","record"),
        actor("李敬善","town","李敬善","resident","当年是孩子","警报一响"),panel("李敬善","neighbors"),
        panel("纪念馆","civil"),panel("警报一响","away")],
      sources:[rules,neighbors,family],
    },
    {
      ...closeUp,phase:"action",when:"1938年3月 · 担架兵回忆",
      heading:"张玉泉记得，自己抬的是脚边那一头",
      opening:"一张旧照可以看见临时搭起的浮桥。张玉泉多年后讲起西门外的桥和两人抬一副担架的情景，照片没有标出具体桥址。",
      spoken:[
        say("怎么把伤员送出去？看这张台儿庄的老照片。水上并着一排船，船上架起了浮桥。担架兵张玉泉记得，西门外就有一座，士兵从这里过，伤员也从这里送。"),
        say("张玉泉在卫生队。两个人抬一副担架，他个子矮，身子瘦，只能走在后头，抬伤员搁脚的那一端。"),
        say("救护用品不够，他们就用白布包扎，赶着把人送往后方医院。还有件小事，他也记得。担架排的人给伤员煮面叶，煮好了，加一点醋。"),
      ],
      actions:[town(),panel("伤员送出去","bridge","town","taier-bridge"),panel("浮桥","boats"),
        actor("张玉泉","town","张玉泉","bearer","卫生队担架兵"),panel("西门外","westGate"),
        panel("两个人","pair"),panel("走在后头","feet"),panel("白布","cloth"),panel("面叶","meal")],
      sources:[bearer,archive],
    },
    {
      ...base,...plain,phase:"resolution",when:"3月底至4月7日 · 台儿庄",area:"台儿庄 / 峄县 / 枣庄",
      heading:"庄里的守军等到了外面的部队",caption:"外围配合只示方位 · 红线示日军退向",sites:["town","yi","zao","xuzhou"],
      opening:"庄内的战斗和外围的接应到这里合在一起。日军向北退，徐州东北方向的这次进攻受挫。",
      spoken:[
        say("这副担架来回走的时候，池峰城的部队还在庄里。三月底，汤恩伯的部队从侧后方打过来。庄里的守军，终于有了外面的接应。","resolution"),
        say("四月初，中国军队转入反攻。到四月七日，日军向北退往峄县、枣庄一带。这就是台儿庄大捷。","resolution"),
        say("再看看徐州。挡住了东北边打过来的这一路，南北两头的日军，就都退了吗？","resolution"),
      ],
      actions:[town(),panel("这副担架","inside"),actor("池峰城","town","池峰城","division","守在庄里","四月初"),
        panel("三月底","flank"),panel("反攻","counter"),pin("日军向北退","yi","峄县","attack"),
        pin("枣庄一带","zao","枣庄一带","attack"),route("日军向北退",["town","yi","zao"],"日军北退","attack","再看看",3080),
        panel("四月七日","won"),pin("再看看","xuzhou","徐州","hub"),panel("再看看","question","xuzhou")],
      sources:[archive,dates,report,bearer],
    },
    {
      ...base,...retreat,phase:"aftermath",when:"4月下旬至5月中旬 · 徐州外围",area:"鲁南 / 淮北 / 陇海线",
      heading:"这回，受威胁的是徐州身后的铁路",caption:"南北来向示意 · 断点只标陇海线西段",
      sites:["town","xuzhou","huai","west"],
      opening:"把地图拉远，日军再从南北两面逼近。陇海线西段一断，徐州和后方的联系就出了问题。",
      spoken:[
        say("把地图拉远。这回，日军从南北两面向徐州压过来。北面是山东，南面还有从淮河一带逼近的日军。台儿庄能守住一条来路，守不住这整张铁路网。","memory"),
        say("到了五月中旬，徐州以西的陇海铁路被日军截断。一列列火车堵在了路上。前线这么多人，往后怎么运，吃的又从哪里送进来？","memory"),
      ],
      actions:[pin(null,"xuzhou","徐州","hub"),pin(null,"town","台儿庄","guard"),panel("拉远","wide","xuzhou"),
        route("北面是山东",["teng","lin","xuzhou"],"北线逼近","attack","到了五月",3000),
        pin("淮河","huai","淮河一带","attack"),pin("台儿庄能守住","town","台儿庄","guard"),route("从淮河",["huai","xuzhou"],"南线逼近","attack","到了五月",3200),
        panel("从淮河","northSouth","xuzhou"),pin("徐州以西","west","陇海线西段","hub"),
        panel("徐州以西","rail","west"),pin("截断","west","铁路中断","attack"),
        panel("截断","broken","west"),panel("一列列","stopped","west"),panel("吃的","food","xuzhou")],
      sources:[fronts,study,archive,county],
    },
    {
      ...base,...retreat,phase:"aftermath",when:"5月16日至19日 · 从徐州突围",area:"徐州 / 豫皖交界",
      heading:"李宗仁决定撤，为什么还收到固守的指示",caption:"青线示主力突围方向 · 各部走法有别",
      sites:["xuzhou","west","southwest"],
      opening:"据苏圣雄对照战时报电的研究，李宗仁决定撤守时，统帅部仍希望固守。不同层级的决定有时间差。",
      spoken:[
        say("历史学者苏圣雄把当时的电报和日记对在一起看。五月十六日，李宗仁看补给已难维持，决定撤出徐州。这时候，蒋介石还希望守住徐州附近的阵地。","memory"),
        say("看青色箭头。中国军队分路向西南突围，朝河南、安徽交界一带转移。五月十九日，日军占领徐州。中国军队的主力撤了出去。","memory"),
        say("四月，守军把日军挡在台儿庄。五月，连徐州往西的铁路也断了。前一次得守住通路，后一次得把人带出去。","memory"),
      ],
      actions:[xuzhou(),pin(null,"west","陇海线中断","attack"),panel("苏圣雄","files","xuzhou"),
        actor("李宗仁","xuzhou","李宗仁","commander","决定撤守","青色箭头"),panel("五月十六日","withdraw","xuzhou"),
        panel("蒋介石","different","xuzhou"),route("青色箭头",["xuzhou","southwest"],"分路突围","guard","前一次",4600),
        pin("向西南","southwest","豫皖交界方向","guard"),panel("向西南","out","southwest"),
        pin("日军占领","xuzhou","徐州 · 失守","attack"),panel("日军占领","fallen","xuzhou"),
        panel("前一次","answer","xuzhou")],
      sources:[study,archive,fronts],
    },
    {
      ...closeUp,phase:"aftermath",when:"战后回家 · 李敬善一家",
      heading:"李敬善回家时，墙上满是窟窿",
      opening:"回到台儿庄。徐州市档案馆提供的照片拍下了乡民在瓦砾中找东西的情景。李敬善另外讲起一家人回家时看见的墙。",
      spoken:[
        say("可庄里的人，回去以后，家还在吗？徐州市档案馆提供的一张照片上，屋顶已经没有了。乡亲们还在瓦砾里，找能找回来的东西。","memory"),
        say("再听李敬善讲他自己家。他说，爷爷、父亲和叔叔先回去清理。等到局面稳下来，一家老小才跟着回去。房子还在，墙上却满是窟窿。","memory"),
        say("多年以后，老人给记者看了一张自己和那面墙的合影。他指着墙上发白的地方说，那里原先打穿了，后来是他拿泥堵上的。","memory"),
      ],
      actions:[town(),panel("庄里的人","rubble","town","taier-rubble"),panel("瓦砾","search"),
        actor("李敬善","town","李敬善","elder","回忆自家旧宅"),panel("李敬善","three"),panel("一家老小","home"),
        panel("窟窿","wall"),panel("合影","photo"),panel("拿泥","patch")],
      sources:[archive,family],
    },
    {
      ...base,...view("farewell",span.regionalCamera.bounds,[117.4,34.52,3.2],[117.5,35.4,2.2]),sites:["town","kunming","xuzhou"],area:"台儿庄 / 昆明",caption:"回访与下一篇 · 非人物行程",phase:"aftermath",when:"2012年 · 再回台儿庄",
      heading:"七十多年后，抬担架的人又回来了",
      opening:"张玉泉后来做了医生。2012年，台儿庄为两位无名将士举行安葬仪式，他赶回这里点灯。下一篇从铁路转到战时公路。",
      spoken:[
        say("当年在担架后头，抬着伤员双脚的张玉泉呢？他后来做了护士，又当了军医，回到家乡还在医院里给人看病。","memory"),
        say("二〇一二年，台儿庄为两位没能留下姓名的将士举行安葬仪式。九十多岁的张玉泉，又回到了台儿庄。这一回，他为他们点亮了一盏长明灯。","memory"),
        say("下一篇，把时间拨回一九三九年。我们从徐州的铁路，转到西南的滇缅公路。车要有人开，坏了还得有人修。从南洋报名回来的人，又是谁？","transition"),
      ],
      actions:[town(),panel("担架后头","again"),actor("张玉泉","town","张玉泉","elder","担架兵的晚年","下一篇"),
        panel("护士","doctor"),panel("二〇一二年","two"),panel("长明灯","lamp"),
        {type:"guidance",cue:"下一篇",view:[110.76,29.92,.79],compactView:[110.65,33.35,.55],guidance:"转场到西南，未画人物行程。"},
        pin("徐州的铁路","xuzhou","徐州","hub"),pin("西南的滇缅公路","kunming","昆明 · 滇缅公路","hub"),panel("下一篇","next","kunming")],
      sources:[bearer,drivers],relatedStories:[link("emotion-ed-nanqiao-drivers","南侨机工")],
    },
  ],{eraLabel:"民国 · 徐州会战",shortLabels:true});
}
