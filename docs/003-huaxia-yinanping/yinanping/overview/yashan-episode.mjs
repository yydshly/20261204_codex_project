import {yashanWater} from "./yashan-water.mjs";

export const yashanId = "guard-medieval-yashan";

const annals = ["《宋史》卷四七 · 瀛国公及二王纪","https://zh.wikisource.org/zh-hans/宋史/卷047"];
const court = ["《元史》卷九 · 世祖本纪，临安归附","https://zh.wikisource.org/zh-hans/元史/卷009"];
const end = ["《元史》卷十 · 合州开城与崖山战事","https://zh.wikisource.org/zh-hans/元史/卷010"];
const lives = ["《宋史》卷四五一 · 张世杰、陆秀夫传","https://zh.wikisource.org/zh-hans/宋史/卷451"];
const yuan = ["《元史》· 张弘范传，崖门进兵与张世杰败后","https://www.shidianguji.com/book/HY2140/chapter/1mbccpy98yvjf"];
const chronicle = ["《宋史纪事本末》卷一〇八 · 二王南迁、船阵与取水","https://www.shidianguji.com/book/NA03769/chapter/1m7nwxnjc9m46"];
const fujian = ["黄宽重《福建左翼军》· 临安出奔与福州即位","https://www11.ihp.sinica.edu.tw/storage/w2_file/3182DczmdnD.pdf#page=35"];
const coastStudy = ["故宫博物院院刊 · 宋末沿海行朝地名考释","https://img.dpm.org.cn/Uploads/File/2019/12/15/u5df5f3dd77631.pdf#page=4"];
const islands = ["《二十世纪以来晚宋史研究回顾与展望》· 井澳、碙洲等地望","https://www.haijiaoshi.com/archives/434"];
const naozhou = ["湛江市文化广电旅游体育局 · 硇洲古城遗址与宋皇井","https://www.zhanjiang.gov.cn/zjsfw/bmdh/whgdj/zwgk/bmwj/content/post_1795721.html"];
const yamen = ["孙中山故居纪念馆 · 崖门水口、两岸山势与海陵纪念","https://www.sunyat-sen.org/portal/article/index.html?cid=78&id=49267"];
const memory = ["江门市新会区人民政府 · 崖门海战传说入选非遗","https://www.xinhui.gov.cn/gkmlpt/content/2/2715/post_2715314.html"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  diaoyu:place("合州 · 钓鱼城",106.31,29.99),
  linan:place("临安 · 今杭州",120.16,30.25),
  wuzhou:place("婺州 · 今浙江金华",119.65,29.09),
  wenzhou:place("温州 · 江心屿",120.64,28.035),
  fuzhou:place("福州 · 赵昰即位",119.30,26.08),
  minmouth:place("",119.66,26.00),
  quanzhou:place("泉州",118.59,24.90),
  coastWater:place("",117.98,23.88),
  jingao:place("井澳 · 珠江口西部约位",113.67,22.06),
  nao:place("碙洲 · 今湛江硇洲一带",110.58,20.92),
  leizhou:place("雷州 · 今广东雷州",110.09,20.91),
  southSea:place("",112.0,21.19),
  yashan:place("崖门水域 · 今广东江门新会",113.079,22.265),
  bayNorth:place("北侧 · 接银洲湖",113.071,22.360),
  baySouth:place("南口 · 通外海",113.095,22.185),
  shore:place("岸边 · 取水地点未详",113.091,22.294),
  waterWay:place("",113.072,22.280),
  northBend:place("",113.0695,22.311),
  outerFleet:place("",113.0835,22.228),
  southernBend:place("",113.095,22.205),
  exitWater:place("",113.084,22.14),
  escaped:place("",113.075,22.068),
  hailing:place("海陵一带 · 今广东阳江",111.89,21.58),
  huiling:place("",112.207,21.66),
  shrine:place("新会 · 崖山祠一带",113.090,22.271),
  luling:place("庐陵 · 今江西吉安一带",114.99,27.11),
  dadu:place("大都 · 今北京",116.39,39.91),
}};

const south = [102.3,19,125.0,34.1];
const zhemin = [115.8,23.8,123.25,31.52];
const coast = [109.05,19.2,121.6,27.32];
const west = [108.55,19.55,116.6,23.85];
const yamenBounds = [112.75,21.96,113.37,22.58];
const bay = [113.09,22.198,1.27];
const terrain = {replaceTerritories:true,references:[]};

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={},tone="geography") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,placement:"below",...timing});
const route = (path,tone,direction,timing={},visual={}) => ({
  type:"route",paths:[path],tone,direction,approximate:true,arrow:true,compact:true,travelMs:4900,...timing,...visual,
});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const guide = (id,label,description,source=annals) => ({place:id,label,title:scene.places[id].name,description,source});
const person = (name,role,summary,storyId) => ({name,role,summary,storyId});
const fleet = (state,caption,timing={}) => ({type:"fleet",place:"yashan",state,caption,...timing});
const status = (state,caption,timing) => ({type:"fleet-state",place:"yashan",state,caption,...timing});

const hang = guide("linan","临安","1276年宋廷先递降表，元军随后入城，宋恭帝与宫廷人员北迁。元军围城时，赵昰与赵昺已离开临安。",fujian);
const wen = guide("wenzhou","温州","两王经婺州到温州。陆秀夫、陈宜中、张世杰等先后会合，江心寺在瓯江中。");
const fu = guide("fuzhou","福州","1276年陈宜中等拥立益王赵昰。杨淑妃升为太后，赵昺当时封卫王。");
const jing = guide("jingao","井澳","《宋史》记井澳风毁船，赵昰险些溺水。多在今珠江口西部一带寻址，有不同解释，地图只示范围。",islands);
const island = guide("nao","碙洲","《宋史》记赵昰在碙洲去世、赵昺随后继位。地望有异说，图采用今湛江硇洲岛一带的常见指认。",naozhou);
const gate = guide("yashan","崖门","位于今广东江门新会。东有崖山，西有汤瓶山，银洲湖从这里通向外海。船阵与具体战位均属示意。",yamen);
const hai = guide("hailing","海陵一带","《宋史》张世杰本传记在平章山下遇风溺亡，《元史》张弘范传记舟坏死于海陵港。图取阳江海陵一带作约位。",lives);
const seafolk = person("随行的军民和家属","与朝廷一同转徙的人","史书与后出汇编记有军士、官眷和民众随船，海上途经多处。许多人姓名和具体去向缺载。");
const admiral = person("张世杰","南宋水军主将","随两王辗转沿海。崖山组织连船守御，船阵败后与苏刘义等乘船突围。");
const minister = person("陆秀夫","南宋左丞相","赵昰去世后参与拥立赵昺，与张世杰共掌军政。崖山败后与赵昺同死。");

function frame({phase,heading,when,area,lead,spoken,map="yuan-established",edition,bounds=south,view=[115.0,26.1,1.13],
  caption="沿岸节点与进退方向示意",mapPlaces=[hang,gate],physical_map=false,...visual}) {
  return {phase,scene,map,edition,heading,orientation:{when,area,eraLabel:"南宋与元"},
    spoken,caption,physical_map,contextMap:physical_map?terrain:undefined,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:yashanId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",
    inlinePlayback:true,narration:spoken.map(item=>item.text).join(""),
    time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual};
}

export function yashanEpisode({afterLinan=false}={}) {
  return [
    frame({
      phase:"opening",heading:afterLinan?"临安降元以后，谁跟两王南下":"从合州回拨三年，宋都先降了元",
      when:afterLinan?"1276年 · 临安降元与两王南下":"1279年合州开城 → 1276年临安降元",
      area:afterLinan?"临安 · 东南沿海":"合州 · 长江下游 · 临安",
      view:afterLinan?[117.81,28.25,1.15]:[110.7,27.2,1.11],
      mapPlaces:afterLinan?[hang]:[guide("diaoyu","合州","王立在1279年开城。这里回拨到更早的临安降元。",end),hang],
      caption:"1272年例参照 · 降元与撤离按节点提示",
      lead:"沿长江向东，找到临安。先理清留在临安的是谁，已经离开的又是谁。",
      spoken:[
        line(afterLinan ? "上一篇讲到一千二百七十六年的临安。元军进城了，南宋余部还在东南沿海。接下来，看护送两王的人怎样继续往南。" :
          "上一篇，王立在合州打开了城门。回拨三年，到一千二百七十六年的临安。此前元军已取襄阳，顺长江往东，伯颜率军逼近宋都。","context"),
        line("谢太皇太后和幼帝赵显所在的临安朝廷递了降表。元军后来进城，收取官府的文书、印信。赵显和一部分宫廷人员被带往北方。"),
        line("但在城降前，赵显的两个兄弟已获准离开。哥哥叫赵昰，弟弟叫赵昺。接下来要跟的，是这两个孩子和护送他们的人。"),
      ],
      actions:[
        ...(afterLinan ? [light(["linan"])] : [
          light(["diaoyu"]),
          steer("回拨到1276年。顺长江往东找临安，底图仍用进军前的年例参照。",[117.81,28.25,1.15],at("到一千二百七十六年的临安",4300)),
          light(["linan"],at("到一千二百七十六年的临安",4300)),
        ]),
        focus("linan","linan-surrender","tablet","1276年 · 临安朝廷递降表","谢太皇太后与宋恭帝赵显仍在城中",at("临安朝廷递了降表",16100),"message"),
        {type:"recede",polity:"Southern Song",...at("元军后来进城",20300)},
        focus("linan","two-princes-leave","person","赵昰、赵昺 · 降城前已离开","赵显留在临安；两位兄弟由臣僚护送南下",at("赵显的两个兄弟已获准离开",28500)),
      ],
      people:[person("赵显","宋恭帝","临安朝廷向元递降表，随后被带往北方。"),
        person("赵昰、赵昺","宋度宗之子，赵显的兄弟","跟随臣僚出城南下，后来先后被拥立。")],
      sources:[annals,court,fujian,end],
    }),
    frame({
      phase:"action",heading:"先从山路脱身，再在福州立起朝廷",
      when:"1276年 · 婺州、温州、福州",area:"临安 · 婺州 · 温州 · 福州",
      bounds:zhemin,view:[120.50,27.95,1.16],mapPlaces:[hang,wen,fu],physical_map:true,
      caption:"只连已知节点 · 不是复原古道",
      lead:"先从临安往南到婺州，再转向海边的温州。张世杰与两王不是从同一路出城的。",
      spoken:[
        line("元军追到婺州一带，今天的浙江金华。杨亮节等护着两王，徒步躲进山里。等带兵的人赶上来，他们才一道走到温州。"),
        line("陆秀夫在途中赶上，张世杰也带兵到了温州。没了临安，臣僚还是决定继续往福建走。看路线，顺着东南岸往下，就到了福州。"),
        line("一千二百七十六年，陈宜中等在福州拥立年长的赵昰，也就是后来的宋端宗。他的母亲杨氏成了太后，与臣僚一起处理朝政。赵昺那时还是卫王。"),
      ],
      actions:[
        light(["linan"]),
        route(["linan","wuzhou","wenzhou"],"planned","两王经婺州往温州",at("元军追到婺州一带",0),{traveler:"party"}),
        light(["wuzhou","wenzhou"],at("一道走到温州",10700)),
        focus("wenzhou","temp-court","person","温州 · 南下的人马会合","杨亮节护送两王，陆秀夫、张世杰等先后到达",at("张世杰也带兵到了温州",14800)),
        route(["wenzhou","fuzhou"],"envoy","从温州往福建",at("继续往福建走",19100),{traveler:"party"}),
        steer("从温州沿东南海岸向南，福州成为宋廷的新驻地。",[120.12,26.50,1.88],at("继续往福建走",19100)),
        light(["fuzhou"],at("就到了福州",23700)),
        focus("fuzhou","zhao-shi-reign","official","福州 · 赵昰即位","杨氏成为太后，弟弟赵昺此时是卫王",at("拥立年长的赵昰",28700)),
      ],
      people:[person("杨亮节","护送二王南走的外戚","元军追到婺州时，和随行人员护着两王走山路。"),
        person("杨太后","赵昰的生母","赵昰在福州即位后，杨氏被尊为太后，同听政。")],
      sources:[annals,lives,fujian],
    }),
    frame({
      phase:"action",heading:"陆上的驻地靠不住，宋廷和随行者登上船",
      when:"1276—1277年 · 沿福建、广东海岸转徙",area:"福州 · 泉州 · 珠江口",
      bounds:coast,view:[118.55,24.17,1.34],mapPlaces:[fu,guide("quanzhou","泉州","南下的朝廷船队一度想以泉州为依托。蒲寿庚转向元，宋军攻泉未下。",fujian),jing],
      physical_map:true,caption:"海路为走向示意 · 井澳地望有异说",
      lead:"福州受逼后，分别看泉州受阻、往粤海继续南行和井澳的风浪。",
      spoken:[
        line("元军分路逼近福建，宋廷从福州一带登船，再往南。船上有官员和守军，也有官眷。其后在崖山，史书汇编还记了随船的百姓。每一批人从哪里登船，大多说不清。"),
        line("到泉州时，宋廷没有能在那里站稳。泉州管海贸的蒲寿庚转向元军，张世杰后来围泉州也没打下来。朝廷继续在广东沿海转徙，元军的船跟了过来。"),
        line("《宋史》记，到井澳一带时，风吹坏了船。赵昰险些溺水，后来生了病。失散的士兵过了一阵才陆续聚回来，也有人再也没能回来。"),
      ],
      actions:[
        light(["fuzhou"]),
        route(["fuzhou","minmouth","quanzhou"],"envoy","宋廷从闽地登舟",at("从福州一带登船",2900),
          {water:true,traveler:"boat",until:"到泉州时",untilAt:15000}),
        light(["quanzhou"],at("到泉州时",15000)),
        focus("quanzhou","quanzhou-refused","fort","泉州 · 宋廷未能立足","蒲寿庚归元；张世杰后来围泉州未果",at("蒲寿庚转向元军",18800),"blocked"),
        route(["quanzhou","coastWater","jingao"],"envoy","宋廷船队继续向西南",at("在广东沿海转徙",25000),
          {water:true,traveler:"boat",travelMs:5600}),
        steer("沿闽粤海岸往西南，井澳只标珠江口西部的约略范围。",[115.57,22.16,1.51],at("在广东沿海转徙",25000)),
        light(["jingao"],at("到井澳一带时",31700),{symbol:"region"}),
        focus("jingao","jingao-storm","boat","井澳一带 · 风毁船只","赵昰受惊成疾，士兵有失散和遇难；地望有异说",at("风吹坏了船",33300)),
      ],
      people:[seafolk],
      sources:[annals,lives,fujian,coastStudy,islands,chronicle],
    }),
    frame({
      phase:"action",heading:"赵昰在碙洲去世，弟弟赵昺被拥立",
      when:"1278年 · 从碙洲到崖门",area:"碙洲 · 雷州 · 崖门",
      bounds:west,view:[111.9,21.2,1.35],mapPlaces:[jing,island,gate],physical_map:true,
      caption:"碙洲采用硇洲一带约位 · 航线不复原",
      lead:"先跟到粤西碙洲，再转向东北看新会。两位幼主的交接发生在碙洲，崖山在其后。",
      spoken:[
        line("宋廷辗转到碙洲。图上用今天湛江的硇洲岛一带作参照，古地名还有不同解释。一千二百七十八年，赵昰在碙洲病逝。"),
        line("有人准备散去。度宗还有一个儿子。陆秀夫主张接着立赵昺，于是臣僚拥赵昺即位，改年号祥兴。陆秀夫任左丞相，张世杰继续领兵。"),
        line("宋军接连打雷州，没能打下来。《宋史》说，张世杰认为碙洲不能再住，护着赵昺移到新会的崖山。顺着箭头往东北走，从粤西换到崖门水口。"),
      ],
      actions:[
        light(["jingao"]),
        route(["jingao","southSea","nao"],"envoy","船队辗转到碙洲",at("宋廷辗转到碙洲",0),{water:true,traveler:"boat"}),
        light(["nao"],at("用今天湛江的硇洲岛一带",2700)),
        focus("nao","shi-died","tablet","1278年 · 赵昰病逝","碙洲取今硇洲一带作约位",at("赵昰在碙洲病逝",10000)),
        focus("nao","bing-reign","official","赵昺即位 · 改元祥兴","陆秀夫任左丞相，张世杰继续领兵",at("臣僚拥赵昺即位",19300)),
        light(["leizhou"],at("宋军接连打雷州",26500)),
        route(["nao","leizhou"],"march","攻雷州未下 · 方向示意",at("宋军接连打雷州",26500),
          {traveler:"garrison",until:"移到新会的崖山",untilAt:33400}),
        route(["nao","southSea","yashan"],"envoy","船队转向东北赴崖门",at("移到新会的崖山",33400),{water:true,traveler:"boat",travelMs:5400}),
        steer("从粤西向东北移，船队到新会银洲湖出海的崖门。",[112.78,21.95,1.52],at("移到新会的崖山",33400)),
        light(["yashan"],at("移到新会的崖山",33400)),
      ],
      people:[minister,admiral],
      sources:[annals,lives,islands,naozhou],
    }),
    frame({
      phase:"action",heading:"张世杰为什么把船绑成了一座水寨？",
      when:"1278年迁驻 · 1279年初备战",area:"银洲湖 · 崖门 · 外海",
      bounds:yamenBounds,waterDetail:yashanWater,view:bay,mapPlaces:[gate],physical_map:true,
      caption:"船阵示意 · 水域取今地",
      lead:"北面通银洲湖，南面出海。把视线放在水道里，看看船阵怎样从分散变成相连。",
      spoken:[
        line("崖门在银洲湖出海的地方。东岸有崖山，西岸有汤瓶山。朝廷到这里后，岸上曾修起供人居住办事的房屋，很多军民仍住在船上。"),
        line("有人劝张世杰先占海口，守不住还能从那里退走。《宋史》说，他担心这些人辗转海上太久，一旦船队再动就会散。他决定把大船用绳索连成水寨，留在这里决战。"),
        line("外面是守船的士兵，赵昺的坐船在中间。连起来的船像一圈城墙，也让一艘大船很难单独从阵里开出去。"),
      ],
      actions:[
        light(["bayNorth","baySouth"],{}, {symbol:"label"}),
        focus("shore","coast-homes","house","崖门两岸和水道","岸上曾建行宫、军屋，后出记载称很多人仍居船上",at("岸上曾修起供人居住办事的房屋",7500)),
        route(["yashan","baySouth"],"planned","有人建议先据海口",at("有人劝张世杰先占海口",12600),
          {water:true,until:"用绳索连成水寨",untilAt:23500}),
        {type:"focus-clear",...at("他决定把大船",21600)},
        fleet("loose","张世杰 · 集中宋军船队",at("他决定把大船",21600)),
        status("linked","大索连船 · 组成水寨",at("用绳索连成水寨",23500)),
        status("center","赵昺的坐船 · 在船阵中央",at("赵昺的坐船在中间",29500)),
        steer("大索把船连在一起。船图只说队形与皇帝所在，不表示实际船数。",bay,at("赵昺的坐船在中间",29500)),
      ],
      people:[admiral,seafolk],
      sources:[annals,lives,chronicle,yamen],
    }),
    frame({
      phase:"action",heading:"火船没烧进来，去岸边取水的路却断了",
      when:"1279年 · 元军封锁崖门",area:"崖门南口 · 北侧水路 · 岸边",
      bounds:yamenBounds,waterDetail:yashanWater,view:bay,mapPlaces:[gate,guide("shore","取水","张世杰传记元军据海口，砍柴和取水的路被断。线只表示船阵与岸边的关系。",lives)],
      physical_map:true,caption:"取水点未详 · 线示方向",
      lead:"先看南口怎样被锁住，再看船和岸原有的联系怎样断开。",
      spoken:[
        line("张弘范带元军水师沿海过来。北边水浅，他绕到外海，从南面逼近船阵。元军放火船时，宋军在船身涂泥，又用长木挡开，火没烧进来。"),
        line("但张弘范占住海口，切断了上岸砍柴、取淡水的路。李恒又从广州来会合，守住北侧。宋军留在两面受敌的水道里。"),
        line("《宋史》记，士兵只好嚼干粮、舀海水喝，有人喝了以后呕吐腹泻。后出的记载也提到船上的居民。断水影响的不只是在船头作战的人。"),
      ],
      actions:[
        fleet("center","宋军水寨 · 赵昺在中间"),
        light(["baySouth","bayNorth"],{}, {symbol:"label"}),
        route(["baySouth","southernBend","outerFleet"],"army","张弘范从南口逼近",at("从南面逼近船阵",7900),
          {water:true,traveler:"boat",until:"占住海口",untilAt:15800}),
        status("fire","元军火船逼近",at("元军放火船时",9400)),
        status("center","宋船以涂泥和长木拒火",at("火没烧进来",14100)),
        route(["yashan","waterWay","shore"],"supply","原有上岸取水方向",at("占住海口",15800),
          {water:true,until:"切断了上岸砍柴、取淡水的路",untilAt:18100}),
        {type:"break",paths:[["yashan","waterWay","shore"]],tone:"cut",water:true,compact:true,
          ...at("切断了上岸砍柴、取淡水的路",18100)},
        status("blocked","海口被封 · 岸上取水中断",at("切断了上岸砍柴、取淡水的路",18100)),
        route(["bayNorth","northBend","waterWay","yashan"],"army","李恒自北侧合围",at("守住北侧",23000),{water:true,traveler:"boat"}),
        status("blocked","船阵缺淡水 · 军民同困",at("士兵只好嚼干粮、舀海水喝",26700)),
        steer("船上有士卒，也有家属和居民。断的是所有随船人赖以取水的通道。",bay,at("士兵只好嚼干粮、舀海水喝",26700)),
      ],
      people:[person("张弘范、李恒","元军主、副将","张弘范的船从南面逼近，李恒从广州来会合后扼北侧。"),seafolk],
      sources:[annals,lives,yuan,chronicle],
    }),
    frame({
      phase:"action",heading:"两面夹击，连船的防线保不住了",
      when:"1279年 · 祥兴二年二月",area:"北侧水路 · 崖门南口 · 宋军船阵",
      bounds:yamenBounds,waterDetail:yashanWater,view:bay,mapPlaces:[gate],physical_map:true,
      caption:"进攻与船阵示意 · 水域取今地",
      lead:"看两支船分别从北、南逼近，再看船阵怎样散开。",
      spoken:[
        line("决战那一天，《宋史》记李恒先从北侧进攻，张世杰带淮兵抵挡。到了中午前后，张弘范的船又从南面压过来。守船的人两面受攻，已经难以支撑。"),
        line("有一艘船的桅旗先倒，随后别的船也倒了旗。宋军阵势溃散，有将领解甲归降。傍晚又有风雨，张世杰和部将苏刘义等割断缆索，带十几艘船冲出海口。"),
        line("中间的皇帝坐船很大，四周又还有船相连。陆秀夫判断出不去。《宋史》的本传记他先逼家属入海，随后背着赵昺投海。船上还有人遇难，也有不少人的去向再无确切记录。"),
      ],
      actions:[
        fleet("blocked","宋军船阵 · 淡水已断"),
        route(["bayNorth","northBend","waterWay","yashan"],"army","李恒从北侧进攻",at("李恒先从北侧进攻",3200),
          {water:true,traveler:"boat",travelMs:4300,until:"宋军阵势溃散",untilAt:20700}),
        status("north","北侧先交战 · 淮兵抵挡",at("张世杰带淮兵抵挡",6600)),
        route(["baySouth","southernBend","outerFleet","yashan"],"army","张弘范从南侧压来",at("张弘范的船又从南面压过来",10500),
          {water:true,traveler:"boat",travelMs:4300,until:"宋军阵势溃散",untilAt:20700}),
        status("pinched","南北两面受攻",at("守船的人两面受攻",14500)),
        status("broken","桅旗倒下 · 船阵溃散",at("宋军阵势溃散",20700)),
        route(["yashan","outerFleet","southernBend","baySouth","exitWater","escaped"],"envoy","张世杰等突围入外海",at("带十几艘船冲出海口",30400),
          {water:true,traveler:"boat",travelMs:4900,until:"背着赵昺投海",untilAt:41200}),
        status("broken","少数船割缆离开",at("带十几艘船冲出海口",30400)),
        steer("船阵散开时，有少数船从海口出去。皇帝的船还在阵里。",[113.07,22.16,1.06],at("带十几艘船冲出海口",30400)),
        status("silent","陆秀夫与赵昺同死",at("背着赵昺投海",41200)),
        steer("少数船冲了出去，皇帝的坐船没有离开。史料不能逐一说明其他船上的人去了哪里。",bay,at("背着赵昺投海",41200)),
      ],
      people:[minister,admiral,seafolk],
      sources:[annals,lives,yuan],
    }),
    frame({
      phase:"aftermath",heading:"离开崖门的船，后来又遇见了什么？",
      when:"1279年 · 战后广东沿海",area:"崖门 · 海陵一带",
      bounds:west,view:[113.35,21.2,1.82],mapPlaces:[gate,hai],physical_map:true,
      caption:"只示出海后大致去向 · 张世杰死地取海陵约位",
      lead:"先把崖门留在图上，再沿广东外海向西找海陵。把死难、突围和归降分开看。",
      spoken:[
        line("杨太后听说赵昺死了，也投海而死。张世杰把她葬在海边。岸上和船中各有人的去向，但留下名字的，多是将领和官员。","resolution"),
        line("突围以后，张世杰还想收拢败兵。《宋史》本传说，后来风浪毁船，他在平章山下溺亡；《元史》说是海陵港。图只把这一段放在今天阳江海陵一带。"),
        line("这些船上有人死难，有人随船离开，也有宋军解甲归降。《宋史》写了大量遇难者，没有名册能告诉我们，他们分别怎样死去，也不能用一个数字讲尽船上所有人。"),
      ],
      actions:[
        light(["yashan"]),
        focus("yashan","yang-died","tablet","崖门一带 · 杨太后死后葬于海滨","史书记载张世杰收葬；图不定墓址",at("张世杰把她葬在海边",5900)),
        route(["yashan","outerFleet","baySouth","exitWater","escaped","huiling","hailing"],"envoy","张世杰余部 · 向粤西示意",at("张世杰还想收拢败兵",13200),
          {water:true,traveler:"boat",travelMs:5200}),
        steer("沿广东海岸往西，找海陵一带。两部史书地名写法有别，图只示区域。",[112.16,21.06,1.87],at("风浪毁船",17200)),
        light(["hailing"],at("风浪毁船",17200),{symbol:"region"}),
        focus("hailing","zhang-last","boat","海陵一带 · 张世杰遇风溺亡","《宋史》本传称平章山，《元史》称海陵港",at("他在平章山下溺亡",19200)),
      ],
      people:[person("杨太后","赵昰生母，随宋廷在海上","闻赵昺身亡后投海。史书记张世杰葬她于海滨。"),admiral,seafolk],
      sources:[annals,lives,yuan,yamen],
    }),
    frame({
      phase:"aftermath",heading:"有名字的人走进了史书，更多人留在崖门的记忆里",
      when:"1279年以后 · 从崖门到大都",area:"崖门 · 庐陵 · 大都",
      map:"yuan-linan",edition:"result",bounds:[105.2,19.6,125.0,43.0],view:[114.8,22.1,1.6],
      mapPlaces:[guide("shrine","崖山祠","崖山祠与崖门海战遗址在今新会。地方还保存海战传说，其中神异故事属于民间流传。",memory),gate],
      caption:"1300年例 · 南宋旧地归元",
      lead:"把船放回地图。先看崖门后来的纪念，再往北看大都。",
      memory:"《宋史》载陆秀夫曾把记录二王的书交给邓光荐，书后来存亡不明。崖山祠、崖门海战遗址与地方故事延续了这一段记忆。",
      spoken:[
        line("崖山一战以后，海上的南宋朝廷结束了。陆秀夫生前记过二王的经历，把书交给礼部官员邓光荐。邓光荐后来带书回了庐陵，这部书最终有没有留下来，连《宋史》也说不清。","resolution"),
        line("今天的新会还有崖山祠和崖门海战遗址。地方一代代讲起那场海战，有史书能支持的经历，也有后来附会到石头和树木上的传说。那些船上的多数人，仍没有留下姓名。","memory"),
        line("从崖门把视线移到北方大都。宋朝已经亡了，仍有旧臣活着。文天祥在崖山战前已被俘，后来被押到大都；下一篇继续看他和改朝之后还在生活的人。"),
      ],
      actions:[
        light(["yashan"]),
        route(["yashan","luling"],"dispatch","邓光荐携书回庐陵 · 去向示意",at("带书回了庐陵",11800),
          {traveler:"letter",until:"今天的新会还有崖山祠",untilAt:19300}),
        light(["luling"],at("带书回了庐陵",11800)),
        focus("luling","book-unknown","book","庐陵 · 邓光荐携书归乡","他去世后，这份二王纪事的存亡已不可知",at("带书回了庐陵",11800)),
        {type:"focus-clear",...at("今天的新会还有崖山祠",19300)},
        light(["shrine"],at("今天的新会还有崖山祠",19300)),
        focus("shrine","local-memory","stele","新会 · 崖山祠与海战遗址","史书记下海战，地方另有地景传说",at("今天的新会还有崖山祠",19300)),
        steer("海战结束，旧都与江南都在元朝版图内。把地图向北移到大都。",[116.75,36.61,1.26],at("把视线移到北方大都",33100)),
        light(["dadu"],at("被押到大都",42500)),
        focus("dadu","next-wen","person","下一段 · 大都与宋遗民","宋廷不在了，还有人被押往北方，也有人留在江南",at("被押到大都",42500)),
      ],
      people:[person("邓光荐","南宋礼部侍郎","战后曾把陆秀夫记录二王经历的书带回庐陵，后来书的存亡无从得知。")],
      relatedStories:[{id:"emotion-v4-wen-tianxiang",label:"接读文天祥"}],
      sources:[annals,lives,chronicle,memory,end],
    }),
  ];
}
