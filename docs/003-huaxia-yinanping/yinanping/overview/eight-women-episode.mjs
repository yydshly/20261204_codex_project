import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const eightWomenId="emotion-fl-eight-women";
export const eightWomenTitle="八位女战士的名字";

const diary=["河海大学 ·《乌斯浑河纪事》所引周保中1938年11月4日日记、行军与口述资料","https://www.hhu.edu.cn/2021/1125/c13914a231773/page.htm"];
const museum=["《人民日报》· 乌斯浑河畔，纪念馆名单及于春芳访谈","https://paper.people.com.cn/rmrb/pad/content/202507/20/content_30088872.html"];
const interviews=["《北京日报》纪事 · 颜一烟的创作、温野的调查与金世峰等人的回忆","https://xinwen.bjd.com.cn/content/s67e8e36ce4b068c68f11b221.html"];
const site=["哈尔滨工程大学 · 三家子村西北的八女投江遗址纪念馆","https://jiwei.hrbeu.edu.cn/4700/list.htm"];
const teacher=["《黑龙江日报》· 冷云的课本与妇女团成员的经历","https://dangshi.people.com.cn/n/2015/0806/c85037-27419614.html"];
const survey=["新华社转载 · 于春芳等人对不同日期的考察","https://www.xinhuanet.com/politics/2015-08/25/c_128162615_6.htm"];
const basin=["林口县专项规划 · 乌斯浑河流经乡镇及入江处","https://www.linkou.gov.cn/mdjlkxrmzf/zxgh349_LK/202203/625125/files/cc51009df2f34b48b6f5c99cd1ebd6d7.pdf#page=12"];
const pilot=["新华网 · 1938年4月29日武汉空战与陈怀民","https://www.xinhuanet.com/mil/2015-05/25/c_127836781_2.htm"];
const geo=["今河道简化 · © OpenStreetMap 贡献者，ODbL","https://www.openstreetmap.org/copyright"];
const tiles=["OpenFreeMap · OpenMapTiles 水系与地名","https://openfreemap.org/"];
const places={
  river:place("乌斯浑河 · 三家子西北",[129.815,45.832],site,"黑龙江林口县刁翎镇，取三家子村西北的下游河段约位。渡口、碑和每个人的站位不作精确复原。","right"),
  linkou:place("林口 · 今县城",[130.267,45.29],basin,"从今天的林口县城向西北找下游河段，抗联队伍另从海林方向来。","right"),
  join:place("牡丹江 · 支流汇入处",[129.761,45.858],basin,"乌斯浑河汇入牡丹江。蓝线据今日水系简化，无法还原当年的水位与河滩。","left"),
  village:place("三家子 · 今刁翎镇境内",[129.858,45.803],site,"村落一带约位。周保中日记提到三家方向，遗址在村西北。","right"),
  longzhua:place("龙爪镇 · 李凤善的家乡",[130.146,45.247],diary,"今镇驻地约位，说明家乡与河畔的相对位置。","right"),
  hailin:place("海林 · 回师途经地",[129.382,44.573],diary,"师长关书范带第一师经海林往刁翎方向寻找军部，地图只连起区域。","left"),
  city:place("牡丹江市 · 江滨公园一带",[129.61,44.575],museum,"城里有纪念群雕和纪念馆，河边殉难地在林口县。标到城区。","left"),
  wuhan:place("武汉 · 回到1938年4月",[114.305,30.593],pilot,"下一篇回到四月二十九日的武汉空战。地图移动只为转场。","left"),
};
// 下游水系按 OpenFreeMap 的 OSM waterway 折线简化。只作今地定位，不据此绘制战时行军轨迹。
const rivers=[
  {part:"wusihun",open:true,outline:[[130.027,45.69],[129.999,45.703],[130,45.706],[129.998,45.714],[129.978,45.729],[129.975,45.735],[129.974,45.74],[129.977,45.748],[129.972,45.754],[129.974,45.758],[129.963,45.763],[129.958,45.762],[129.95,45.766],[129.942,45.766],[129.929,45.776],[129.906,45.782],[129.895,45.786],[129.89,45.79],[129.889,45.797],[129.885,45.799],[129.88,45.805],[129.869,45.803],[129.859,45.807],[129.854,45.812],[129.842,45.812],[129.825,45.823],[129.816,45.823],[129.817,45.829],places.river.coords,[129.802,45.838],[129.8,45.84],[129.795,45.84],[129.781,45.846],[129.774,45.846],[129.772,45.851],[129.77,45.853],[129.764,45.851],[129.761,45.852],places.join.coords]},
  {part:"mudan",open:true,outline:[[129.743,45.69],[129.733,45.698],[129.716,45.706],[129.698,45.708],[129.695,45.712],[129.704,45.717],[129.709,45.724],[129.705,45.732],[129.701,45.754],[129.704,45.759],[129.719,45.771],[129.728,45.774],[129.731,45.782],[129.716,45.794],[129.715,45.798],[129.718,45.803],[129.734,45.818],[129.742,45.83],[129.745,45.844],[129.742,45.846],[129.75,45.853],[129.756,45.854],places.join.coords,[129.762,45.863],[129.76,45.866],[129.752,45.869],[129.748,45.873],[129.754,45.897],[129.747,45.904],[129.741,45.915],[129.73,45.918],[129.711,45.931],[129.7,45.934],[129.677,45.932],[129.66,45.943],[129.644,45.96],[129.626,45.967],[129.616,45.975],[129.59,45.99]]},
];
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:"eight-"+id,bounds,start,compactStart}});
const region=camera("region",[127.19,43.65,132.38,46.94],[129.7,45.32,.96],[129.82,46.02,.71]);
const reach={...camera("reach",[129.68,45.748,129.96,45.932],[129.809,45.84,.97],[129.82,45.86,.86]),cityPlan:rivers};
const next=camera("next",[108,26,137,49],[122.4,37.9,.79],[122.2,43.7,.49]);
const base={map:"wartime-control",segment:0,mapLayout:"eight-women",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-wusihun.svg",cellSize:96,columns:6,
    roles:["leader","teacher","squad","sewing","member","witness"],caption:"人物标识只区分身份，不是肖像。"}};
const pin=(cue,place,label,owner="river")=>({type:"city-control",cue,place,label,owner:"eight-"+owner});
const person=(cue,name,role,detail,until,where="river")=>({...character(cue,where,name,role,detail,until),compact:true});
const path=(cue,points,direction,tone,until,traveler="direction")=>({
  ...arrow(cue,points,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3500});
const card=(cue,state,place="river",extras={})=>({type:"eight-women-visual",cue,state,place,locate:false,panelHeight:143,...extras});
const roll=(name,state,role,detail)=>[person(name,name,role,detail),card(name,state,"river",{material:"wusihun-names"})];
const bank=()=>pin(null,"river","乌斯浑河 · 西岸一带","people");
const local={...base,...reach,sites:["river","join","village"],area:"林口县 / 乌斯浑河下游",caption:"三家子西北 · 今河道示意"};

export function eightWomenEpisode(quote){
  return episode(places,[
    {
      ...base,...region,phase:"opening",when:"1938年11月4日 · 战报传来",area:"黑龙江 / 林口县",
      heading:"翻开周保中的日记，八个人的名字写全了吗",
      caption:"乌斯浑河下游 · 事件地约位",sites:["river","linkou"],
      opening:"从滕县的三封电报，接到东北抗联的一页日记。地图标的是战报中的河段，周保中当时不在现场。",
      spoken:[
        say("在滕县，我们读了王铭章的三封电报。现在翻开东北抗日联军第二路军总指挥周保中的日记。","context"),
        say("一九三八年十一月四日，他记下了一份战报。上个月，部队在黑龙江林口的乌斯浑河边遇伏，冷云等八名女战士牺牲。他在日记里写道，"),
        say(quote.text,"quote"),
        say("可这几行字，没写全八个人的名字。","memory"),
      ],
      actions:[pin(null,"river","乌斯浑河 · 林口县"),card("日记","dated"),card("上个月","october"),
        card("乌斯浑河畔", "entry","river",{text:quote.text}),card("这几行字","question")],
      sources:[diary,museum,survey],
    },
    {
      ...base,...region,phase:"action",when:"1938年秋 · 西征回师",area:"海林 / 林口 / 刁翎",
      heading:"他们从海林折回来，要过河找军部",
      caption:"虚线只示方向 · 不复原行军小路",sites:["hailin","river","linkou"],
      opening:"林口是县名，刁翎是县里的一个镇。县城指给我们方向，西征归来的队伍走的是另一条路。",
      spoken:[
        say("先认一认这条河。从今天的林口县城往西北看，到了刁翎一带，乌斯浑河就要汇进牡丹江了。"),
        say("这一年，为了打破日伪军的围攻，抗联第二路军组织西征。队伍分散了，粮也断过。第五军第一师师长关书范带着一百多人，经海林往东北折回，想过河找军部。"),
        say("随这支队伍走到河边的妇女团战士，只剩下八个人。"),
      ],
      actions:[pin("林口县城","linkou","林口县城","town"),
        path("往西北看",["linkou","river"],"向西北看","eight-look","为了打破"),pin("刁翎一带","river","刁翎 · 乌斯浑河"),
        card("汇进牡丹江","basin"),card("组织西征","march"),
        pin("经海林","hailin","海林一带","people"),person("经海林","关书范","leader","第一师师长","想过河","hailin"),
        path("往东北折回",["hailin","river"],"回师找军部","eight-return","妇女团战士","garrison"),
        card("想过河","returning"),card("只剩下","eight")],
      sources:[diary,interviews,basin,museum,geo,tiles],
    },
    {
      ...local,phase:"action",when:"同行的人 · 指导员、班长和被服厂长",
      heading:"谁教战士识字，谁替战友做衣裳",
      opening:"沿着乌斯浑河找到三家子村西北。这里依纪念馆今天采用的名单点名，身边的事来自战友回忆和人物调查。",
      spoken:[
        say("把地图推近。三家子村西北，是她们最后停下来的河段。先照今天纪念馆里的名单，来认识她们。"),
        say("冷云是妇女团的指导员。她当过老师，给战士们上课时，拿烧焦的树枝当笔，剥开树皮，在树干上写字。"),
        say("胡秀芝和杨贵珍，都是班长。还有一位，战友们叫她安大姐。安顺福在抗联第四军当过被服厂厂长，给战士们缝衣做被。"),
      ],
      actions:[bank(),pin("三家子村","village","三家子村","town"),pin("河段","join","汇入牡丹江"),
        card("名单","names","river",{material:"wusihun-names"}),
        ...roll("冷云","leng","teacher","指导员"),card("烧焦的树枝","writing"),
        ...roll("胡秀芝","hu","squad","班长"),...roll("杨贵珍","yang","squad","班长"),
        ...roll("安顺福","an","sewing","曾任被服厂长"),card("缝衣做被","sew")],
      sources:[museum,teacher,interviews,site,geo,tiles],
    },
    {
      ...base,...region,area:"林口 / 刁翎与龙爪",sites:["river","longzhua"],caption:"家乡与河边 · 不作行军路线",phase:"action",when:"同行的人 · 四名战士",heading:"战友们叫她小王",
      opening:"同在一支队伍里，留下来的材料有多有少。王惠民的这一段，出自曾和她一起行军的徐云卿的回忆。",
      spoken:[
        say("还有四名战士。郭桂琴，乳名菊花。黄桂清，她家就在刁翎，家里人也参加抗日。李凤善，来自林口的龙爪镇。"),
        say("年纪最小的王惠民，才十三岁。战友们叫她小王。徐云卿后来回忆，宿营的时候，小王总爱抱着她的胳膊睡。有时她回来晚了，小王还睁着眼睛等她。"),
      ],
      actions:[pin(null,"river","刁翎 · 乌斯浑河"),pin("李凤善","longzhua","龙爪镇 · 李凤善故乡","town"),card("四名战士","four","river",{material:"wusihun-names"}),
        ...roll("郭桂琴","guo","member","战士"),...roll("黄桂清","huang","member","战士"),
        ...roll("李凤善","li","member","战士"),...roll("王惠民","wang","member","十三岁"),
        card("徐云卿","companion")],
      sources:[museum,interviews,diary,geo,tiles],
    },
    {
      ...local,phase:"action",when:"1938年10月 · 渡河前夜到拂晓",heading:"本来要让她们先过河",
      caption:"河段约位 · 方位示意据战后回忆",
      opening:"日记只说拂晓渡河时遭袭。以下先后次序主要据金世峰等人的回忆和后来调查。确切日期有不同说法，地图标到十月。",
      spoken:[
        say("她们为什么没能过河？周保中的日记只说，天快亮，队伍正要过河，就遭到东岸伏兵的袭击。"),
        say("再听当时在场的参谋金世峰，后来是怎么讲的。那天夜里，队伍到了西岸。连日下雨，水涨了，只好等到天亮。"),
        say("据后来整理的记述，金世峰先下水探路。原来打算让女战士先过河。冷云她们已经隐蔽在河边的柳树丛里。就在这时，日伪军朝大部队开了火。"),
      ],
      actions:[bank(),pin("东岸伏兵","join","下游 · 入江处"),card("东岸伏兵","dawn"),
        person("参谋金世峰","金世峰","leader","参谋 · 回忆"),card("那天夜里","camp"),
        card("水涨了","rise"),card("下水探路","scout"),card("女战士先过河","first"),
        person("冷云她们","冷云","teacher","妇女团"),card("柳树丛","willow"),card("朝大部队","attack")],
      sources:[diary,interviews,survey,geo,tiles],
    },
    {
      ...local,phase:"resolution",when:"拂晓 · 河边与林子",heading:"大队往西撤，八个人留在河边",
      caption:"据战后调查 · 图中只示相对方向",
      opening:"看方位图里两支队伍如何分开。往西退的是大队，留在河边的是八名女战士。没有可靠记录能逐字还原她们最后说了什么。",
      spoken:[
        say("大部队背后是涨了水的河。战士们边打边往西边的林子里撤。追兵越逼越近。守在河边的冷云她们，这时候开了火。","resolution"),
        say("据后来的调查，她们要把敌人的注意力引到自己这边。大部队趁机突围。战友们又回来接应，没能把她们接出来。","resolution"),
        say("八个人被困在河岸。子弹打尽，她们走进乌斯浑河，八个人都牺牲了。后来人们说的八女投江，指的就是这件事。","resolution"),
      ],
      actions:[bank(),card("大部队背后","bank"),card("往西边","withdraw"),card("追兵越逼","chase"),
        person("冷云她们","冷云等八人","teacher","留在河边","走进乌斯浑河"),
        card("注意力","cover"),card("趁机突围","escape"),card("回来接应","rescue"),
        card("被困在河岸","stranded"),card("走进乌斯浑河","silence"),
        pin("八女投江","river","八女投江 · 河段约位","memory"),card("八女投江","remember","river",{material:"wusihun-names"})],
      sources:[museum,interviews,diary,geo,tiles],
    },
    {
      ...local,phase:"aftermath",when:"战后 · 电影与调查",heading:"银幕上有了八个人，展厅里只有一份简历",
      caption:"《中华女儿》是电影 · 地图仍指事发地",
      opening:"电影把故事讲给了更多人。要知道八个人各自的经历，还得去找与她们一起生活过、走过这段路的人。",
      spoken:[
        say("后来，编剧颜一烟把这件事写进电影《中华女儿》。她当时还不熟悉八个人各自的经历，就把其他抗联女战士的故事也写了进去。片中人物的遭遇，不能一件件算在她们头上。","memory"),
        say("东北烈士纪念馆的温野记得，自己刚到馆里时，讲八女投江，展厅里只有一幅油画，和冷云的一份简历。一九六二年，馆里把这件事列为调查课题。","memory"),
      ],
      actions:[pin(null,"river","乌斯浑河 · 事发地","memory"),card("颜一烟","film"),card("其他抗联","fiction"),
        card("温野记得","gallery"),card("列为调查","research")],
      sources:[interviews,museum,geo,tiles],
    },
    {
      ...base,...region,phase:"aftermath",when:"调查 · 战友与亲属",area:"林口县 / 旧地访查",
      heading:"日记记作牺牲的参谋，后来找到了",
      caption:"地图标调查地区 · 不定位受访者住处",sites:["river","linkou"],
      opening:"战报和回忆可以相互订正。日记对金世峰的记录有误，人名转录也有异文。本篇八人姓名依纪念馆现用名单。",
      spoken:[
        say("还记得先下水探路的金世峰吗？周保中收到的消息里，他也牺牲了。温野却找到了他。原来他那天跟部队失散了，后来改了姓名。","memory"),
        say("他能讲出河边的事，八个人里却只认得冷云。其余七个人叫什么，得接着找。","memory"),
        say("温野和同事走访林口，找到了冷云的哥哥郑殿臣，也找到了杨贵珍的父亲杨景春。直到这时候，当父亲的才知道，八个人里有自己的女儿。","memory"),
      ],
      actions:[pin(null,"river","乌斯浑河 · 旧地","memory"),card("金世峰","report"),card("却找到了","found"),
        card("只认得冷云","known"),pin("走访林口","linkou","林口 · 调查地区","town"),
        card("郑殿臣","brother","linkou"),card("杨景春","father","linkou"),card("自己的女儿","daughter","linkou",{material:"wusihun-names"})],
      sources:[interviews,diary,museum,geo,tiles],
    },
    {
      ...base,...region,phase:"aftermath",when:"1982年、1988年与今天",area:"林口河畔 / 牡丹江市",
      heading:"一个地方立了碑，另一个地方留下了八个人的群像",
      caption:"两处纪念地 · 虚线示地图转场",sites:["river","city"],
      opening:"河畔的纪念碑在林口县，群雕在牡丹江市区。站在群雕对面的纪念馆里，又能读到开篇那一页日记。",
      spoken:[
        say("一九八二年，林口县在乌斯浑河边立了碑。如今，附近学校的孩子会到这里，放下一枝白菊，再给来人讲她们的故事。","memory"),
        say("再往南，到牡丹江市区。一九八八年，江滨公园的八女群雕落成。走进群雕对面的纪念馆，能看到周保中那页日记的复制展板。如今，讲解员已经能把八个人的名字，一个一个念出来了。","memory"),
      ],
      actions:[pin(null,"river","林口 · 河畔纪念碑","memory"),card("立了碑","stone"),card("白菊","flower"),
        path("再往南",["river","city"],"南看牡丹江市","eight-look","群雕落成"),
        pin("牡丹江市区","city","牡丹江 · 市区","memory"),card("江滨公园","statue","city"),
        card("复制展板","replica","city"),card("讲解员","complete","city")],
      sources:[site,diary,museum,geo,tiles],
    },
    {
      ...base,...next,phase:"aftermath",when:"下一站 · 回到1938年4月",area:"乌斯浑河 / 武汉",
      heading:"下一页日记，写在起飞前",caption:"回到同年春天 · 非飞行航线",sites:["river","wuhan"],
      opening:"从东北河边的秋天回到同年春天。下一篇，地图转到武汉，读飞行员陈怀民写给父母的话。",
      spoken:[
        say("把这八个名字留在河边。下一站，我们从东北转向武汉，把时间从十月往回拨，回到同一年的四月二十九日。","memory"),
        say("那天，中国空军飞行员陈怀民，在武汉上空迎战。","transition"),
      ],
      actions:[pin(null,"river","林口 · 十月","memory"),card("八个名字","rollCall","river",{material:"wusihun-names"}),
        path("转向武汉",["river","wuhan"],"转向武汉","eight-look","那天"),
        pin("四月二十九日","wuhan","武汉 · 4月29日","town"),card("陈怀民","next","wuhan")],
      sources:[museum,pilot],relatedStories:[link("emotion-hero-chen-huaimin","陈怀民起飞前给父母留下的话")],
    },
  ],{eraLabel:"民国 · 东北抗联",shortLabels:true});
}
