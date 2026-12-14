import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const burmaRoadId="emotion-ed-burma-road";
export const burmaRoadTitle="滇缅公路开工后，民工为一顿饭联名催办";

const engineering=["云南省档案馆 · 筑路、民工代电与工程移交总表","https://www.ynxc.gov.cn/html/2025/ztxc_0819/3029128.html"];
const records=["档案文献遗产 · 抗战时期修筑滇缅公路档案","https://www.cngsda.net/dhsz/46775.jhtml"];
const china=["《中国档案报》· 滇缅公路的筹修、运输和通车","https://www.krzzjn.com/show-2294-105512.html"];
const segment=["保山市文旅局 · 历史上的滇缅公路保山段","https://www.baoshan.gov.cn/info/4837/10240414.htm"];
const gauntlet=["《惠通桥之战》引《云南文史资料》· 怒江西岸工程与腾冲民工","https://tuibook.com/wp-content/uploads/2024/04/20240411103318760.pdf#page=17"];
const family=["保山市人民政府 · 张学斌寻访、杨菊英回忆母女上工","https://www.baoshan.gov.cn/info/1032/10268004.htm"];
const petition=["云南省档案馆杨洁 · 1938年腾冲民工代表呈文","https://www.pelcxxw.cn/contents/209/7610.html"];
const mail=["《云南日报》· 1938年6月7日腾冲民工代电及档案影像","https://ynrb-wap.yndaily.com/news_details.html?eid=395449f794b711e5&from=iosapp&timestamp=1756457912520&userId=not_login"];
const lufeng=["北京党员教育 · 禄丰米川乡调查表","https://www.bjcc.gov.cn/article/600591586.html"];
const carriers=["《中国战时交通史》· 仰光铁路、腊戍转运与入滇","https://upload.wikimedia.org/wikipedia/commons/d/d4/NCL-9900010738_%E4%B8%AD%E5%9C%8B%E6%88%B0%E6%99%82%E4%BA%A4%E9%80%9A%E5%8F%B2.pdf#page=107"];
const coastal=["国家档案局 · 南侨机工档案中的抗战运输背景","https://www.saac.gov.cn/mowcn/cn/c100513/202104/77d37779d7534cdd8e7f2ff73bf05ed9/files/882996d668c84e30a8c56bf79e1849ee.pdf#page=3"];
const display=["云南省档案馆 · 滇缅公路档案展策展记录","https://yn.yunnan.cn/system/2025/08/15/033589081.shtml"];
const wang=["央视新闻 · 安县曲山场与王建堂出川","https://m.news.cntv.cn/2015/07/06/ARTI1436142945368934.shtml"];

const places={
  tengchong:place("腾冲 · 民工代表署名的县",[98.491,25.021],engineering,"接赵一曼篇末地点。标腾冲城区约位，用来定位组织出工的县。","left"),
  shanghai:place("上海 · 1937年沿海战事",[121.473,31.230],coastal,"按城市约位。这里用作举例，其他沿海港口失守时间各不相同。","right"),
  kunming:place("昆明 · 中国段起点",[102.704,25.045],records,"按昆明城区约位；建设厅标所在城市，不指办公楼确址。","right"),
  lufeng:place("禄丰 · 米川乡调查表所属地方",[102.073,25.150],lufeng,"取禄丰县城一带标行政地望。图点不是1939年米川乡辖域。","right"),
  xiaguan:place("下关 · 今大理市区南部",[100.224,25.583],china,"既有公路到下关，1937年筹修的中国境内西段从这里向西。","right"),
  baosh:place("保山 · 国道向怒江方向",[99.167,25.114],segment,"按旧城区所在区域标示。","right"),
  huitong:place("惠通桥 · 怒江峡谷",[98.967,24.735],segment,"采用桥址位置，山区弯道只示起讫。","right"),
  songshan:place("松山 · 惠通桥西岸山地",[98.934,24.780],gauntlet,"标松山山地，腾冲工人分修这带的部分工程。","left"),
  longling:place("龙陵 · 怒江以西",[98.691,24.586],segment,"按龙陵县城约位。","right"),
  mangshi:place("芒市 · 滇西运输节点",[98.578,24.435],records,"按城市约位。","left"),
  wanting:place("畹町 · 中缅交界",[98.072,24.080],records,"标畹町河桥一带；旧桥有改建，这里只作路口定位。","right"),
  shidian:place("施甸 · 杨菊英受访地",[99.190,24.723],family,"取施甸城区，仅作后来的采访地点。","right"),
  lashio:place("腊戍 · 缅北铁路终点",[97.749,22.934],carriers,"也是滇缅公路缅甸段的端点，货物在这一带换装。","left"),
  mandalay:place("曼德勒 · 仰光至腊戍铁路经过",[96.089,21.975],carriers,"按城市约位标明铁路方向。","left"),
  yangon:place("仰光 · 海运入港",[96.161,16.782],china,"港口按城市约位，接缅甸境内铁路。","left"),
  qushan:place("安县曲山场 · 今四川北川曲山一带",[104.459,31.833],wang,"接下一篇王建堂。用旧镇区域标示。","right"),
};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"burma-road-"+id,bounds,start,compactStart}});
const southwest=lens("southwest",[94.9,20.6,123.1,34.4],[109.7,26.5,1.03],[109.6,28.0,.86]);
const corridor=lens("corridor",[96.8,23.0,104.1,27.0],[100.4,25.03,1.04],[100.5,25.65,.89]);
const works=lens("works",[97.93,24.13,99.63,25.55],[98.83,24.83,1.02],[98.85,25.01,.89]);
const freight=lens("freight",[93.75,15.4,105.8,27.6],[99.4,21.15,.94],[99.7,22.40,.71]);
const closing=lens("closing",[96.8,22.0,107.0,33.8],[102.2,27.8,1],[102.15,28.5,.83]);
const roadLine=["kunming","lufeng","xiaguan","baosh","huitong","songshan","longling","mangshi","wanting"];

const art={src:"assets/tour/portraits/republic-ji-hongchang.svg",cellSize:96,columns:4,
  roles:["worker","delegate","mother","girl"],caption:"人物标识为身份剪影示意"};
const base={map:"wartime-control",segment:0,mapLayout:"burma-road",prioritizeCityLabels:true,characterArt:art,
  physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const pin=(cue,place,label,owner="burma-site")=>({type:"city-control",cue,place,label,owner});
const actor=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const route=(cue,sites,label,tone,until,traveler="direction",travelMs=4100)=>({
  ...arrow(cue,sites,label,tone,traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs,travelerCount:1,
});
const card=(cue,state,place,material)=>({type:"burma-road-visual",cue,state,place,locate:false,
  panelHeight:material?156:132,...(material&&{material})});
const quote={text:"枵腹从公而饥寒致病。",by:"1938年腾冲民工代表致云南省建设厅代电 · 节录"};

export function burmaRoadEpisode(){
  return episode(places,[
    {
      ...base,...southwest,phase:"opening",when:"1937年 · 抗战全面爆发",area:"上海沿海 / 昆明 / 滇西",
      heading:"沿海运输受阻，云南要再开一条对外通道",
      caption:"用沿海与云南的相对位置看运输背景",
      opening:"红点标上海的战事，昆明和腾冲用另一组颜色定位。",
      sites:["tengchong","shanghai","kunming"],
      spoken:[
        say("赵一曼篇末，我们已经把地图移到云南腾冲。时间到一九三七年，全面抗战爆发。日军向沿海推进，上海等港口相继失守，从海上直接把物资送进内地越来越难。","context"),
        say("看地图西南的云南。当时滇越铁路还在走货，云南又筹划添一条通向英属缅甸的运输线。年底，各县开始派人修路。先从昆明出发，看看哪些路还要打通。"),
      ],
      actions:[pin(null,"tengchong","腾冲 · 赵一曼篇末落点"),
        pin("上海等港口","shanghai","上海 · 沿海战事","burma-pressure"),card("从海上直接","coast","shanghai"),
        route("看地图西南",["shanghai","kunming"],"视线转向西南 → 昆明","burma-view","当时滇越铁路"),
        pin("西南的云南","kunming","昆明 · 新路线的中国端","burma-traffic"),
        card("通向英属缅甸","plan","kunming")],
      sources:[coastal,china,records],
    },
    {
      ...base,...corridor,phase:"action",when:"1937年末—1938年 · 云南境内工程",area:"昆明 / 下关 / 保山 / 惠通桥 / 龙陵 / 畹町",
      heading:"下关往西是新修段，路过保山和怒江",
      caption:"旧线与新修段分开 · 不逐弯复原旧路",
      opening:"先沿昆明到下关的既有道路向西，再看跨怒江的后半程。腾冲是出工的县。",
      sites:["kunming","xiaguan","baosh","huitong","longling","wanting","tengchong"],
      spoken:[
        say("昆明往西到下关，已经有能走车的土路。接下来的活，是从下关继续往西，经保山到怒江，再过惠通桥，上到西岸的山地。"),
        say("道路从龙陵、芒市继续向西南，到中缅交界的畹町。腾冲县参加修筑，负责的部分工段在松山和惠通桥一带。图上的腾冲城在主路偏北，县里出的人要去这些工地。"),
      ],
      actions:[pin(null,"kunming","昆明 · 中国段起点","burma-traffic"),
        route("往西到下关",roadLine.slice(0,3),"已有土路 · 昆明往西 → 下关","burma-existing"),
        pin("往西到下关","xiaguan","下关 · 新修段起点","burma-traffic"),
        route("从下关继续往西",roadLine.slice(2,6),"新修 · 下关经保山 → 过怒江","burma-build"),
        pin("经保山到怒江","baosh","保山 · 下关与怒江之间"),
        pin("再过惠通桥","huitong","惠通桥 · 跨怒江","burma-build"),card("上到西岸的山地","bridge","huitong"),
        route("道路从龙陵",roadLine.slice(5),"新修 · 龙陵、芒市向西南 → 畹町","burma-build"),
        pin("道路从龙陵","longling","龙陵 · 怒江以西","burma-traffic"),
        pin("到中缅交界的畹町","wanting","畹町 · 中缅交界","burma-traffic"),
        pin("腾冲县参加","tengchong","腾冲 · 组织民工出工的县","burma-workers"),
        pin("在松山和惠通桥","songshan","松山一带 · 部分腾冲工段","burma-workers"),card("县里出的人","county","songshan")],
      sources:[china,records,engineering,segment,gauntlet],
    },
    {
      ...base,...works,phase:"action",when:"1938年 · 滇西工地",area:"腾冲 / 松山 / 施甸",
      heading:"人从各县来，锄头、石锤和石碾一起上",
      caption:"画面为工具动作示意 · 施甸标后来的采访地",
      opening:"看工序怎样一环接一环。杨菊英的回忆另作一个地点说明。",
      sites:["tengchong","songshan","shidian"],
      spoken:[
        say("各县派来的民工里，有妇女、老人和少年。工地上工程机械少，有人用锄头挖土，有人用手锤打石，再用石碾压实路面。许多人还得自己带干粮。"),
        say("后来在施甸接受寻访的杨菊英记得，一九三八年，她七岁，跟母亲到了工地。母亲用锄头挖路，她在旁边清理碎石。我们知道她们做了什么，回忆没有标出那段路的确切位置。"),
      ],
      actions:[pin(null,"songshan","松山一带 · 滇西工地之一","burma-workers"),
        card("有妇女、老人和少年","workers","songshan"),card("用锄头挖土","hoe","songshan"),
        card("用手锤打石","hammer","songshan"),card("用石碾压实","roller","songshan"),
        card("自己带干粮","food","songshan"),pin("在施甸接受寻访","shidian","施甸 · 后来寻访地点"),
        actor("杨菊英记得","shidian","杨菊英","girl","七岁随母亲上工 · 据晚年口述","母亲用锄头"),
        card("母亲用锄头","yang","shidian")],
      sources:[engineering,records,family],
    },
    {
      ...base,...corridor,phase:"resolution",quote,when:"1938年6月7日 · 腾冲发来的代电",area:"腾冲 / 昆明",
      heading:"尹自忠等人联名催办，说已经有人饿病了",
      caption:"青线标文件的收发地 · 不复原邮递路线",
      opening:"腾冲民工代表给省建设厅代电。这份档案可以打开放大读。",
      sites:["tengchong","kunming"],
      spoken:[
        say("六月七日，腾冲的民工代表尹自忠等人联名给云南省建设厅发文。代表们说，家里少了挣钱的人，工地上的伙食又要自己筹。有人典当、借钱，后来连衣物和行李也卖了。","resolution"),
        say("他们把空着肚子上工写进了代电。"),
        say(quote.text,"quote"),
        say("这句话说的是，饿着肚子出工，饥寒里生了病。他们请求把伙食费发到民工手里。这份代电写了请求，现有公开档案还没能查明哪批工人后来领到了钱。"),
      ],
      actions:[pin(null,"tengchong","腾冲 · 代电由民工代表联名","burma-workers"),
        actor("民工代表尹自忠","tengchong","尹自忠","delegate","腾冲县筑路民工代表","发文"),
        route("给云南省建设厅",["tengchong","kunming"],"代电去向 → 昆明云南省建设厅","burma-paper","空着肚子"),
        pin("云南省建设厅","kunming","昆明 · 云南省建设厅","burma-traffic"),card("发文","petition","tengchong","burma-road-petition"),
        card("连衣物和行李","pawn","tengchong"),card(quote.text,"close","tengchong"),{...original(quote,"这句话说的是"),beat:null},
        card("请求把伙食费","ask","tengchong"),card("哪批工人","reply","tengchong")],
      sources:[engineering,mail,petition],
    },
    {
      ...base,...freight,phase:"action",when:"1938年下半年 · 汽车接上铁路和海港",area:"仰光 / 曼德勒 / 腊戍 / 畹町 / 昆明",
      heading:"船到仰光，铁路到腊戍，再换汽车进云南",
      caption:"蓝线为缅甸铁路 · 青线为公路 · 过境点为畹町",
      opening:"沿海运、铁路和公路三种运输方式，看货物怎么换装。",
      sites:["yangon","mandalay","lashio","wanting","kunming"],
      spoken:[
        say("一九三八年下半年，滇缅公路通车。缅甸方面修通了和云南相接的路段。海外货物先到仰光港，再沿铁路经曼德勒往北运到腊戍。"),
        say("到了腊戍改用汽车，过畹町进入云南。沿着民工修的山路，货车过怒江、经保山和下关，最后到昆明。通车以后，各段还在继续补建和养护。"),
      ],
      actions:[card("滇缅公路通车","opening","lashio"),
        pin("货物先到仰光港","yangon","仰光 · 海运入港","burma-traffic"),
        route("沿铁路经曼德勒",["yangon","mandalay","lashio"],"火车向北 → 曼德勒、腊戍","burma-rail","改用汽车","rail"),
        pin("铁路经曼德勒","mandalay","曼德勒 · 铁路经过"),pin("运到腊戍","lashio","腊戍 · 铁路接公路","burma-traffic"),
        card("腊戍改用汽车","transfer","lashio"),
        route("改用汽车",["lashio",...roadLine.slice().reverse()],"货车从腊戍经畹町 → 昆明","burma-traffic","通车以后","truck",7000),
        pin("过畹町进入云南","wanting","畹町 · 入境","burma-traffic"),
        pin("最后到昆明","kunming","昆明 · 中国段终点方向","burma-traffic"),
        card("继续补建和养护","continued","kunming")],
      sources:[china,carriers,records,engineering],
    },
    {
      ...base,...corridor,phase:"aftermath",when:"1939年2月、7月 · 乡里调查与工程段上报",area:"禄丰 / 腾冲",
      heading:"一张乡里调查表，一张腾冲民工伤亡表",
      caption:"两张表各有登记范围 · 图点标文书所涉县域",
      opening:"禄丰和腾冲的记录分别看。点击可放大腾冲一览表。",
      sites:["lufeng","tengchong"],
      spoken:[
        say("一九三九年二月，禄丰米川乡的调查表记下死亡民工六十八人，其中有五十名男子、十八名女子。这是一个乡的调查。","memory"),
        say("七月，第六工程段把腾冲县伤亡民工表呈报上去。原表一栏一栏写下姓名、年龄、住处、死亡地点、日期和原因。李龙生就是这一页上的一个名字。"),
      ],
      actions:[pin("禄丰米川乡","lufeng","禄丰 · 米川乡调查表","burma-workers"),
        card("死亡民工六十八人","lufeng","lufeng"),
        pin("腾冲县伤亡民工表","tengchong","腾冲 · 工程段报送伤亡表","burma-workers"),
        card("把腾冲县伤亡民工表","casualties","tengchong","burma-road-casualties"),
        card("李龙生","name","tengchong")],
      sources:[lufeng,engineering],
    },
    {
      ...base,...closing,phase:"aftermath",when:"1939年7月 · 工程移交与后来的保存",area:"昆明 / 滇西 / 畹町",
      heading:"工程移交表量的是路，民工代电和名册留下的是人",
      caption:"959公里为昆明至畹町的移交表口径",
      opening:"重新把中国段放在同一张图上。通车、补建和工程移交是几件不同的事。",
      sites:["kunming","tengchong","wanting"],
      spoken:[
        say("一九三九年七月十八日，云南全省公路总局报送工程移交清册。账上从昆明到畹町共九百五十九公里，列了路面、桥梁和涵洞。","memory"),
        say("云南省档案馆把这些表和代电保留下来。顺着公路读这几张纸，既看得到货物是怎么进来的，也能查到谁曾为一顿饭联名，谁没有从工地回来。"),
      ],
      actions:[pin(null,"kunming","昆明 · 中国段起点","burma-traffic"),
        route("从昆明到畹町",roadLine,"工程移交统计 · 昆明—畹町","burma-existing"),
        pin("从昆明到畹町","wanting","畹町 · 中国段出境口","burma-traffic"),
        card("九百五十九公里","register","kunming"),
        pin("代电保留下来","tengchong","腾冲 · 代电和伤亡表的出发地","burma-workers"),
        card("谁曾为一顿饭","kept","tengchong")],
      sources:[engineering,records,display],
    },
    {
      ...base,...closing,map:"today",phase:"aftermath",when:"今日寻迹 · 接回1937年四川",area:"云南昆明 / 四川曲山场",
      heading:"从云南的筑路文书，接到四川一家人的送别",
      caption:"现代底图 · 虚线是篇间视线",
      opening:"先标今天的档案所在，再到四川的旧镇。下一篇沿川军出川的方向讲。",
      sites:["kunming","qushan"],
      spoken:[
        say("二零二五年，云南省档案馆把民工代电、伤亡表和工程记录放到一起展出。留在纸上的名字，如今还能逐一辨认。","memory"),
        say("接着把地图往北移到四川安县的曲山场，时间往回拨到一九三七年。那里有一批准备出川的青年，王建堂出发之前，父亲也给他留下了一样东西。"),
      ],
      actions:[pin(null,"kunming","昆明 · 云南省档案馆"),
        card("放到一起展出","exhibit","kunming"),card("把地图往北","close","kunming"),
        route("往北移到四川安县",["kunming","qushan"],"视线向北 → 四川曲山场","burma-view"),
        pin("安县的曲山场","qushan","曲山场 · 接王建堂出川")],
      sources:[display,wang],relatedStories:[link("emotion-horizon-sichuan-army","王建堂出川")],
    },
  ],{eraLabel:"民国 · 后方筑路",shortLabels:true});
}
