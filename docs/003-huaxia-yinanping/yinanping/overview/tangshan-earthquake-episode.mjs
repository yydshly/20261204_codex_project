import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const tangshanEarthquakeId="emotion-v4-tangshan-earthquake";
export const tangshanEarthquakeTitle="唐山地震 · 从救邻居到留下名字";

const before=["中国科学院 · 郭永怀、牟方东和李佩纪念地","https://www.cas.cn/xzfc/202409/t20240923_5033431.shtml"];
const archives=["国家档案局 · 唐山抗震救灾和恢复重建档案申报书（1976—1982）","https://www.saac.gov.cn/mowcn/cn/6sbs/202512/89f13fe3328343b1a0bc75ee42c1d5ca.shtml"];
const stone=["吉林省地震局 · 唐山抗震纪念碑碑文","https://dzj.jl.gov.cn/ztzl/tsdzjnzt/tsddz/202005/t20200525_7235613.html"];
const shock=["中国共产党新闻网 · 1976年唐山地震与房屋、铁路震害","https://cpc.people.com.cn/GB/33837/2534955.html"];
const neighbor=["唐山高新区所载刘俊明《地震来临时》· 郭建平和吕静华","https://www.tsgxq.gov.cn/uploads/files/43ab32c1d44848ba341753b20afe1c98.pdf#page=1"];
const broadcast=["河北广播电视台 · 刘东明回忆互救和恢复广播","https://www.cneb.gov.cn/2016/07/23/ARTI1469272958935914.shtml"];
const troops=["新华社 · 王建民回忆秦唐公路进城救援","https://www.xinhuanet.com/mil/2016-07/28/c_129185695.htm"];
const train=["吉林省地震局转载青岛医疗队口述 · 邱方进与救援列车","https://dzj.jl.gov.cn/ztzl/tsdzjnzt/jstsdzgs/201807/t20180713_7228822.html"];
const qingdaoLetter=["《青岛晚报》· 王淑兰的信与护士刘丽青","https://epaper.qingdaonews.com/qdwb/resfile/2024-05-11/A04/A04.pdf#page=1"];
const rebuilding=["河北省文化和旅游厅 · 河北里小区、住房与重建","https://whly.hebei.gov.cn/c/2023-08-31/573612.html"];
const plan=["国务院关于唐山市城市总体规划的批复 · 震后复建布局","https://app.xinhuanet.com/news/article.html?articleId=385693b1b16f4a2e95dc67f58cdf1ac2"];
const park=["吉林省地震局 · 唐山地震遗址纪念公园与纪念墙","https://dzj.jl.gov.cn/bsfw/dzkp_205394/dzcs/201607/t20160721_7230678.html"];
const names=["新华网转载《新京报》· 纪念墙征集、核对与补刻","https://www.xinhuanet.com/politics/2017-07/29/c_1121398480.htm"];
const next=["刘海峰《1977年，我考上了大学》","https://cpc.people.com.cn/n1/2021/0226/c64387-32037303.html"];

const places={
  beijing:place("北京中关村 · 上一篇",[116.319,39.989],before,"沿用上一篇力学所的定位。连线表示导览转场。","left"),
  city:place("唐山市区 · 今地参照",[118.175,39.653],archives,"把城区作为范围标示，旧住家、邻里互救和重建小区不作门牌定位。","right"),
  epicenter:place("主震震中 · 碑载坐标",[118+11/60,39+38/60],stone,"取唐山抗震纪念碑碑文记载的东经118°11′、北纬39°38′。点位表示主震震中。","left"),
  fengnan:place("丰南 · 受灾区域",[118.11,39.565],shock,"以今丰南城区作受灾区域的方位参照。","left"),
  qinhuangdao:place("秦皇岛 · 王建民的车队出发",[119.599,39.935],troops,"用市区标出车队来向，驻地门址不详。","right"),
  funing:place("抚宁 · 秦唐公路节点",[119.233,39.880],troops,"用今抚宁城区指示见于口述的行经地区。","above"),
  changli:place("昌黎 · 秦唐公路节点",[119.163,39.712],troops,"用今昌黎县城指示见于口述的行经地区。","below"),
  luan:place("滦县 · 今滦州",[118.704,39.743],troops,"用今滦州城区指示见于口述的行经地区。","above"),
  guye:place("古冶 · 到城区前经过",[118.454,39.740],troops,"用今古冶城区指示路上节点。","below"),
  xinhua:place("新华道 · 车队进城约域",[118.171,39.630],troops,"取中心城区新华道一带。回忆记下街道，未标具体大院。","left"),
  fengrun:place("唐山北部 · 丰润一带",[118.151,39.835],train,"邱方进回忆接运站叫丰北站。图中只标丰润约域，不对应今天具体站台。","right"),
  jinan:place("济南 · 医疗专列进唐途经",[117.005,36.669],train,"取市区示专列上行途经节点。","left"),
  cangzhou:place("沧州 · 伤员列车返程途经",[116.919,38.304],train,"标返程口述提到的沧州一站。","left"),
  weifang:place("潍坊 · 有伤员下车",[119.125,36.695],train,"用市区标伤员下车所在城市。","right"),
  yantai:place("烟台 · 当地人带担架来接",[121.389,37.540],train,"用市区标接站所在城市。线示已知节点，省略中间站。","right"),
  qingdao:place("青岛 · 医疗队出发及送医",[120.376,36.091],qingdaoLetter,"标青岛城区。王淑兰信中所写青岛纺织医院，取城区展示。","right"),
  yinchuan:place("宁夏银川 · 杨树久当年所在地",[106.258,38.473],qingdaoLetter,"只标所在城市。信件去向和家属寻找亲人只画有记载的节点。","left"),
  walls:place("唐山地震遗址纪念公园 · 罹难者纪念墙",[118.206,39.601],park,"沿用寻迹中的纪念公园位置；此处保留原机车车辆厂铸钢车间地震遗址。","right"),
  longyan:place("福建龙岩 · 下一篇",[117.017,25.076],next,"沿用下一篇刘海峰故事所在的龙岩。","right"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"tangshan-"+id,bounds,start,compactStart}});
const east=lens("east",[115.2,37.5,120.68,41.62],[117.42,39.76,.97],[117.43,40.04,.86]);
const cityLens=lens("city",[117.82,39.438,118.52,39.91],[118.151,39.653,.97],[118.162,39.706,.87]);
const coast=lens("coast",[117.55,38.94,120.22,40.36],[118.72,39.76,.98],[118.63,39.81,.87]);
const northTrain=lens("north-train",[114.8,34,123.25,42.4],[118.91,38.14,.98],[118.87,38.53,.89]);
const southTrain=lens("south-train",[114.74,34.08,123.62,41.71],[118.94,37.91,1],[118.93,38.31,.85]);
const familyMap=lens("family",[103.6,33.05,123.8,42.12],[114.55,37.83,.97],[114.37,38.18,.86]);
const endMap=lens("end",[107.4,22.1,126.6,43.1],[117.78,32.85,.96],[117.91,33.45,.86]);
const common={
  map:"today",segment:0,mapLayout:"tangshan-earthquake",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"当代 · 唐山地震",contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-tangshan-earthquake.svg?v=1",cellSize:96,columns:4,
    roles:["liu","guo","lv","wang","qiu","nurse","patient","yang","registrar","son","engraver"],
    caption:"人物与物件为示意。震中取碑载经纬度，街道、院落和站台按约域展示。"},
};
const pin=(cue,place,label,owner="tang-focus")=>({type:"city-control",cue,place,label,owner});
const panel=(cue,state,place,avoidPlaces)=>({type:"tangshan-earthquake-visual",cue,state,place,locate:false,panelHeight:159,avoidPlaces});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:125});
const travel=(cue,path,direction,traveler="direction",tone="tang-road",travelMs=4650)=>({
  ...arrow(cue,path,direction,tone,traveler),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,travelMs,
});
const city=cue=>pin(cue,"city","唐山市区 · 今地参照");
const focus=cue=>pin(cue,"epicenter","主震震中 · 碑载坐标","tang-shock");
const north=cue=>pin(cue,"fengrun","丰润一带 · 铁路接驳","tang-medical");
const qd=cue=>pin(cue,"qingdao","青岛 · 医院接收伤员","tang-medical");
const wall=cue=>pin(cue,"walls","地震遗址纪念公园 · 纪念墙","tang-memory");

export function tangshanEarthquakeEpisode(quote){
  return episode(places,[
    {
      ...common,...east,phase:"opening",heading:"从北京向东，来到地震前的唐山",
      when:"1976年7月28日 · 河北唐山",area:"北京 / 唐山 / 丰南",sites:["beijing","city","fengnan"],
      opening:"先看唐山相对北京的位置。箭头表示导览转场，城区用现代地名定位。",
      spoken:[
        say("郭永怀那一篇停在北京中关村。我们沿地图往东，把时间拨到一九七六年，来到唐山。这里在河北东部，靠煤矿、铁路和工厂长成一座工业城市。"),
        say("七月二十八日凌晨三点四十二分，唐山、丰南一带发生七点八级强震。很多人正在家里睡觉。住宅、厂房和道路同时受损，天还没有亮。"),
      ],
      actions:[
        pin(null,"beijing","北京 · 上一篇","tang-memory"),
        travel("沿地图往东",["beijing","city"],"向东 · 北京到唐山"),
        city("来到唐山"),panel("煤矿、铁路和工厂","industry","city",["beijing","city","fengnan"]),
        pin("唐山、丰南一带","fengnan","丰南 · 受灾区","tang-shock"),
        panel("发生七点八级强震","time","city",["beijing","city","fengnan"]),
        panel("住宅、厂房和道路同时受损","damage","city",["beijing","city","fengnan"]),
      ],sources:[before,archives,shock,stone],
    },
    {
      ...common,...cityLens,phase:"opening",heading:"推近城区，分开看主震和居民所在的街区",
      when:"1976年7月28日凌晨 · 主震与余震",area:"唐山市区 / 丰南",sites:["city","epicenter","fengnan"],
      opening:"朱色点采用抗震纪念碑所记的主震震中。动画环只示震动传播。",
      spoken:[
        say("地图再推近一点。朱色是纪念碑记下的主震震中，旁边就是唐山市区，再往南是丰南。震过之后，许多楼房和平房已经倒塌，铁路和桥梁也有损毁。后来立的抗震纪念碑写下这样一句。"),
        ...(quote?.text?[say(quote.text,"quote")]:[]),
        say("走出屋子的人开始找家人、找邻居。有人自己也刚被救出来，马上又回到旁边的废墟帮忙。"),
      ],
      actions:[
        city(null),focus("主震震中"),panel("主震震中","epicenter","epicenter",["city","epicenter","fengnan"]),
        pin("再往南是丰南","fengnan","丰南 · 受灾区","tang-shock"),
        panel("铁路和桥梁也有损毁","broken","epicenter",["city","epicenter","fengnan"]),
        ...(quote?.text?[original(quote,"走出屋子的人")]:[]),
        panel("开始找家人、找邻居","search","city",["city","epicenter","fengnan"]),
      ],sources:[stone,shock,broadcast],
    },
    {
      ...common,...cityLens,phase:"action",heading:"一根梁下，有人呼救，也有人听见",
      when:"震后天亮时 · 居民互救",area:"唐山市区 · 院落位置不详",sites:["city","epicenter"],
      opening:"用刘俊明本人的回忆讲一个院落。居民和房屋画面为示意。",
      spoken:[
        say("市民刘俊明回忆，他家四口人被压在废墟里，一根水泥梁撑住上方，留下一点空隙。夫妻俩轮流呼救，隔壁同样被压住的吕静华几次开口安慰他们。"),
        say("天亮后，刘俊明听见邻居郭建平在上面说话。随后又来了几个人，大家一点点抬开压着的东西，一家人活了下来。刘俊明后来写下，五位救他的人里，有四位当时没来得及问姓名就走了。"),
      ],
      actions:[
        city(null),focus(null),
        cast("市民刘俊明","city","刘俊明","liu","幸存居民，后来写下经过","邻居郭建平"),
        panel("一根水泥梁","beam","city",["city","epicenter"]),
        cast("吕静华几次开口","city","吕静华","lv","被困邻居，出声安慰","天亮后"),
        panel("夫妻俩轮流呼救","voices","city",["city","epicenter"]),
        cast("邻居郭建平","city","郭建平","guo","和附近居民一起救人"),
        panel("一点点抬开","neighbors","city",["city","epicenter"]),
        panel("没来得及问姓名","unlisted","city",["city","epicenter"]),
      ],sources:[neighbor,stone],
    },
    {
      ...common,...coast,phase:"action",heading:"车队由东向西，沿秦唐公路进城",
      when:"7月28日上午 · 秦皇岛救援队",area:"秦皇岛 / 抚宁 / 昌黎 / 滦县 / 古冶 / 唐山",sites:["qinhuangdao","funing","changli","luan","guye","xinhua"],
      opening:"按王建民回忆连起经过地点。路段和新华道大院以约域示意。",
      spoken:[
        say("城里的人在挖，城外的车队也在往这里赶。战士王建民记得，地震刚发生时，在秦皇岛拨不通唐山的电话，天亮接到电报，他们才知道灾情。"),
        say("车队从秦皇岛沿秦唐公路向西，经抚宁、昌黎、滦县和古冶，一路来到唐山新华道。王建民带着相机，进城先放下相机，拿起铁锨，和战友一起进废墟救人。后来他也用相机留下了现场。"),
      ],
      actions:[
        pin("在秦皇岛","qinhuangdao","秦皇岛 · 救援车队出发","tang-road"),
        panel("拨不通唐山的电话","phone","qinhuangdao",["qinhuangdao","xinhua"]),
        cast("战士王建民","qinhuangdao","王建民","wang","随车队进城救援","新华道"),
        travel("秦唐公路向西",["qinhuangdao","funing","changli","luan","guye","xinhua"],"向西 · 秦唐公路进城","truck","tang-road",5600),
        pin("经抚宁","funing","抚宁","tang-road"),pin("昌黎","changli","昌黎","tang-road"),
        pin("滦县","luan","滦县","tang-road"),pin("古冶","guye","古冶","tang-road"),
        pin("来到唐山新华道","xinhua","唐山市区 · 新华道","tang-focus"),
        cast("王建民带着相机","xinhua","王建民","wang","先救人，后来拍下现场"),
        panel("拿起铁锨","shovel","xinhua",["qinhuangdao","xinhua"]),
        panel("用相机留下了现场","camera","xinhua",["qinhuangdao","xinhua"]),
      ],sources:[troops,archives],
    },
    {
      ...common,...northTrain,phase:"action",heading:"医疗队坐专列北上，到唐山接伤员",
      when:"1976年8月初 · 青岛列车医疗队",area:"青岛 / 济南 / 唐山丰润一带",sites:["qingdao","jinan","fengrun"],
      opening:"按口述标出专列来向和接驳区域。丰北站的旧站台未作确址。",
      spoken:[
        say("陆续有人被救出来，唐山本地的病床和医护不够用。外地医疗队来参加救治，也有专列把一部分伤员送到外地医院。"),
        say("青岛医生邱方进带的医疗队，从青岛乘专列出发，经济南北上。他记得，深夜列车到他所说的丰北站，车厢重新开灯，照见站台上等候的伤员。"),
      ],
      actions:[
        panel("本地的病床和医护不够用","beds","fengrun",["fengrun","qingdao","jinan"]),
        pin("青岛医生","qingdao","青岛 · 专列医疗队出发","tang-medical"),
        cast("邱方进","qingdao","邱方进","qiu","列车医疗队队长","深夜列车到"),
        travel("经济南北上",["qingdao","jinan","fengrun"],"向北 · 医疗专列入唐山","rail","tang-medical",4400),
        pin("经济南北上","jinan","济南 · 医疗专列途经","tang-medical"),
        north("丰北站"),
        cast("车厢重新开灯","fengrun","邱方进","qiu","回忆深夜抵达"),
        panel("照见站台上等候的伤员","platform","fengrun",["fengrun","qingdao","jinan"]),
      ],sources:[train,archives],
    },
    {
      ...common,...southTrain,phase:"resolution",heading:"把担架抬上车，再分站送到外地医院",
      when:"1976年8月初 · 专列向山东转运",area:"唐山 / 沧州 / 潍坊 / 烟台 / 青岛",sites:["fengrun","cangzhou","weifang","yantai","qingdao"],
      opening:"返程线表示记录中的经过和接收城市。不同列车另有各自的停站。",
      spoken:[
        say("邱方进回忆，平抬的担架进了车门拐不过弯，队员就打开车窗，一副一副递进去。列车经过沧州往南，医护逐节车厢照料，有的人要靠他们喂饭、喂水。","resolution"),
        say("进了山东，潍坊等地接下部分伤员。到烟台时，当地人带着做好的担架在站台上等。最后一批到青岛，分送医院。还有伤员由飞机转出，这趟列车只是其中一支。","resolution"),
      ],
      actions:[
        north(null),cast("邱方进回忆","fengrun","邱方进","qiu","带队转运伤员","进了山东"),
        panel("队员就打开车窗","window","fengrun",["fengrun"]),
        travel("列车经过沧州往南",["fengrun","cangzhou","weifang","yantai","qingdao"],"向南 · 伤员列车分站送医","rail","tang-evac",8800),
        pin("经过沧州","cangzhou","沧州 · 返程途经","tang-evac"),
        panel("逐节车厢照料","onboard","fengrun",["fengrun","cangzhou"]),
        pin("潍坊等地","weifang","潍坊 · 伤员下车","tang-evac"),
        pin("到烟台时","yantai","烟台 · 居民接站","tang-evac"),
        panel("站台上等","receiving","yantai",["fengrun","cangzhou","weifang","yantai","qingdao"]),
        qd("最后一批到青岛"),
        panel("分送医院","hospital","qingdao",["fengrun","cangzhou","weifang","yantai","qingdao"]),
      ],sources:[train,archives,qingdaoLetter],
    },
    {
      ...common,...familyMap,phase:"aftermath",heading:"从青岛寄出的信，让家里有了消息",
      when:"1976年8月 · 青岛纺织医院",area:"青岛 / 银川 / 唐山",sites:["qingdao","yinchuan","city"],
      opening:"家书与寻找亲人的走向示意。王淑兰所乘的车次或航班待考。",
      spoken:[
        say("送到青岛的伤员里，有一位叫王淑兰。八月七日，她从唐山到了青岛。青岛纺织医院的护士刘丽青照顾她，也替她给远在银川的丈夫杨树久写了封信。","memory"),
        say("杨树久收到信，先去唐山找孩子，知道有邻居帮忙照顾他们。九月初，他又到了青岛的病房，终于见到妻子。很多年后，他带着那只信封来青岛，刘丽青又看到了当年的字。","memory"),
      ],
      actions:[
        city(null),qd("到了青岛"),
        cast("叫王淑兰","qingdao","王淑兰","patient","在青岛纺织医院住院","护士刘丽青"),
        cast("护士刘丽青","qingdao","刘丽青","nurse","照顾伤员，代写家书","杨树久收到信"),
        panel("写了封信","letter","qingdao",["city","qingdao","yinchuan"]),
        pin("远在银川","yinchuan","银川 · 家书寄达","tang-memory"),
        travel("写了封信",["qingdao","yinchuan"],"向西 · 青岛家书寄到银川","letter","tang-memory"),
        cast("杨树久收到信","yinchuan","杨树久","yang","收到信，去找亲人","九月初"),
        travel("先去唐山找孩子",["yinchuan","city"],"向东 · 先回唐山找孩子","party","tang-road"),
        panel("有邻居帮忙照顾他们","home","city",["city","qingdao","yinchuan"]),
        travel("他又到了青岛",["city","qingdao"],"向南 · 到青岛探望","party","tang-medical"),
        panel("终于见到妻子","reunion","qingdao",["city","qingdao","yinchuan"]),
        panel("带着那只信封","kept","qingdao",["city","qingdao","yinchuan"]),
      ],sources:[qingdaoLetter,archives],
    },
    {
      ...common,...cityLens,phase:"aftermath",heading:"先有过冬的房子，再一片一片重建",
      when:"1976—1980年代 · 唐山恢复与重建",area:"唐山市区 / 陡河以北住宅区",sites:["city","epicenter","walls"],
      opening:"重建画面示意从临时住房到成片小区的过程。未画小区精确边界。",
      spoken:[
        say("把视线拉回唐山。最早要接通水电、恢复道路和铁路，当年入冬前还要先搭出能住人的简易房。到一九七九年，城市重建全面展开。","memory"),
        say("陡河以北，河北里小区有了第一批新房。重建规划把居住区和工业区分片安排，再把路、管线和公共设施接起来。先让人有地方过冬，后来才慢慢有了能久住的小区。","memory"),
      ],
      actions:[
        city(null),focus(null),
        panel("接通水电","utilities","city",["city","epicenter","walls"]),
        panel("能住人的简易房","shelters","city",["city","epicenter","walls"]),
        panel("城市重建全面展开","plan","city",["city","epicenter","walls"]),
        panel("河北里小区","apartments","city",["city","epicenter","walls"]),
        panel("把路、管线和公共设施接起来","districts","city",["city","epicenter","walls"]),
      ],sources:[stone,rebuilding,plan,archives],
    },
    {
      ...common,...cityLens,phase:"aftermath",heading:"名字从纸上核对，再一笔一画刻上墙",
      when:"2008年起 · 唐山地震遗址纪念公园",area:"唐山市区 / 南湖旁的纪念墙",sites:["city","walls"],
      opening:"纪念墙在保留机车车辆厂地震遗址的公园内。刻名依照公开报道示意。",
      spoken:[
        say("城南的地震遗址纪念公园里，保留着原机车车辆厂的一处遗址。二零零八年筹建纪念墙，工作人员王蕾参加登记。有人拿着家人的名字来，也有人替遇难的邻居来报。征集的名字和档案一起核对，刻上墙以后仍会补刻、改正。","memory"),
        say("有个叫熊明安的人，父亲熊春柏当年从广西到唐山出差，在地震中遇难。直到二零一七年，熊明安找到单位的证明，唐山朋友王振平帮忙办手续，雕刻师彭丛宾把熊春柏三个字补刻到墙上。城里找得到一处地方，儿子也终于找得到父亲的名字。","memory"),
      ],
      actions:[
        city(null),wall("地震遗址纪念公园"),
        panel("原机车车辆厂","works","walls",["city","walls"]),
        cast("王蕾参加登记","walls","王蕾","registrar","参加遇难者姓名征集","有个叫熊明安"),
        panel("参加登记","registry","walls",["city","walls"]),
        panel("和档案一起核对","check","walls",["city","walls"]),
        cast("有个叫熊明安","walls","熊明安","son","为父亲补刻姓名","雕刻师彭丛宾"),
        panel("找到单位的证明","document","walls",["city","walls"]),
        cast("雕刻师彭丛宾","walls","彭丛宾","engraver","负责补刻姓名"),
        panel("熊春柏三个字补刻到墙上","engraved","walls",["city","walls"]),
      ],sources:[park,names,archives],
    },
    {
      ...common,...endMap,phase:"aftermath",heading:"从纪念墙往南，接到1977年的龙岩",
      when:"从今日唐山回望 · 下一站1977年",area:"唐山 / 福建龙岩",sites:["walls","longyan"],
      opening:"箭头只是导览转场。镜头从今天的纪念墙回到下一篇的年代。",
      spoken:[
        say("这面墙上的名字，有人从档案里找，有人从家里的记忆里找。离开唐山，地图往南，到福建龙岩。接下来把时间拨回一九七七年，看看山里的刘海峰等到了一条什么消息。","memory"),
      ],
      actions:[
        wall(null),panel("从档案里找","archive","walls",["walls","longyan"]),
        travel("地图往南",["walls","longyan"],"向南到龙岩 · 导览转场"),
        pin("到福建龙岩","longyan","福建龙岩 · 下一篇","tang-memory"),
      ],relatedStories:[link("emotion-modern-liu-gaokao","刘海峰与恢复高考")],
      sources:[names,archives,next],
    },
  ]);
}
