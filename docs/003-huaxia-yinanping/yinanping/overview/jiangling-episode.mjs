import {callout,episode,focus,link,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const jianglingId = "guard-early-jiangling";
export const jianglingTitle = "江陵易手 · 家里的消息怎样传到前线";
const guan = ["《三国志》卷三十六·关羽传","https://zh.wikisource.org/zh-hans/三國志/卷36#關羽"];
const lu = ["《三国志》卷五十四·吕蒙传","https://zh.wikisource.org/zh-hans/三國志/卷54#呂蒙"];
const sun = ["《三国志》卷四十七·吴主传","https://zh.wikisource.org/zh-hans/三國志/卷47"];
const xu = ["《三国志》卷十七·徐晃传","https://zh.wikisource.org/zh-hans/三國志/卷17#徐晃"];
const caoZhi = ["曹植《赠白马王彪》序","https://zh.wikisource.org/zh-hans/贈白馬王彪"];
const riverGeo = ["湖北省民宗委·襄阳与樊城分处汉江两岸","https://mzw.hubei.gov.cn/ztzl/dzh/jcdzh/202311/t20231115_4946451.shtml"];
const memory = ["中国非物质文化遗产网·当阳关陵庙会","https://www.ihchina.cn/project_details/15135/"];
const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
const places = {
  jiangling:place("江陵 · 今湖北荆州市区一带",[112.23,30.33],lu,"南郡治所。糜芳把城交给吕蒙后，关羽军属、居民仍在城里。","left"),
  gongan:place("公安 · 今湖北公安一带",[112.23,30.06],sun,"关羽后方据点。士仁先降，城转入孙权一方。此点标古地一带。","right"),
  fancheng:place("樊城 · 汉水北岸",[112.147,32.046],riverGeo,"曹仁驻守、关羽进围之处。采用襄樊两岸相对的方位参照。","above"),
  xiangyang:place("襄阳 · 汉水南岸",[112.152,32.009],riverGeo,"与樊城隔汉水相望，当时也在曹操一方控制下。","below"),
  hanzhong:place("汉中 · 刘备当年新得",[107.03,33.07],guan,"219年刘备取得汉中、称汉中王，关羽仍在荆州。","left"),
  east:place("江东 · 孙权的根基",[119.20,30.62],sun,"长江下游一带，是孙权经营多年的根基。与他调吕蒙西上是两层信息。","left"),
  xunyang:place("寻阳 · 长江下游参照",[115.95,29.77],lu,"《吕蒙传》记从寻阳一带向江陵方向进发。这里只标长江江段，不以今天浔阳区坐标反推古城确址。","left"),
  caoRelief:place("曹军来援 · 北面方向",[112.35,33.05],xu,"只表示曹军从樊城外来援的方向，用来辨认前线两方。图不依此判定徐晃或于禁的出发地点。","left"),
  retreat:place("关羽归途中 · 所在段未详",[112.09,31.64],lu,"《吕蒙传》记关羽在返回路上多次遣使往来。此点是前线与江陵之间的方向参照。","left"),
  maicheng:place("麦城 · 湖北当阳境内",[111.83,30.71],sun,"关羽退到的城。这里标当阳境内古麦城一带，不据地图还原逐段行军轨迹。","left"),
  zhang:place("章乡一带 · 临沮地望有异说",[111.48,31.05],sun,"《吴主传》记章乡，《关羽传》写临沮。大致标当阳往西方向，不定被截获点。","left"),
  guanling:place("当阳关陵 · 今日庙会所在",[111.77,30.83],memory,"以祭祀关羽为主要内容的民俗活动列入国家级非遗。庙会是后世纪念。","left"),
  luoyang:place("洛阳 · 曹魏都城",[112.62,34.73],caoZhi,"故事顺序走到曹丕建立魏之后。曹植在黄初四年入朝，下一篇会讲他的归藩。","left"),
};
const factions = [{id:"cao",name:"曹操一方"},{id:"liu",name:"刘备一方"},{id:"sun",name:"孙权一方"}];
const chapter = {map:"jingzhou-hanzhong",segment:1,mapLayout:"jiangling-handover",factions,eraLabel:"东汉末 · 219年"};
const taken = {...chapter,segment:2};
const basin = [105.2,25.7,121.3,36.8];
const front = [107.9,27.85,116.75,35.75];
const back = [107.5,26.3,118.5,34.5];
const camera = (phase,bounds,start) => ({id:jianglingId+"-"+phase,bounds,start});
const clear = cue => ({type:"focus-clear",cue});
const sides = (cue,...parties) => ({type:"faction-focus",cue,parties});
const control = (cue,place,owner,label) => ({type:"city-control",cue,place,owner,label});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,path,direction,tone,traveler,travelMs,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs,until,approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const clearChain = cue => ({type:"person-chain-clear",cue});
const households = [
  {name:"老人",event:"有人上门探看",symbol:"house"},
  {name:"病人",event:"有人送医药",symbol:"medical"},
  {name:"缺衣粮",event:"补给衣服与粮食",symbol:"grain"},
];
const messages = [
  {name:"使者",event:"到江陵问讯",symbol:"person"},
  {name:"家属",event:"有的亲手写字报平安",symbol:"letter"},
  {name:"士卒",event:"打听家里消息",symbol:"soldier"},
];

export function jianglingEpisode() {
  return episode(places,[
    {
      ...chapter,phase:"opening",regionalCamera:camera("opening",basin,[112.9,29.35,1.13]),
      heading:"把时间拨回219年夏，三方各在地图哪一边",
      when:"219年夏 · 建安二十四年",area:"曹操守汉水 · 关羽守荆州西部 · 孙权据江东",
      caption:"219年夏 · 江陵易手以前",sites:["hanzhong","fancheng","xiangyang","jiangling","gongan","east"],
      opening:"219年，曹操守汉水，刘备守荆州西部，孙权据江东。",
      spoken:[
        say("蔡琰篇的最后，我们到了长江边的江陵。现在把时间拨回二百一十九年夏天，先看这座城还在谁手里。刘备在西边取得汉中，被推为汉中王。管着荆州西部一带的是他的将领关羽。江陵和公安都是关羽的后方。","context"),
        say("从江陵往北是汉水。北岸的樊城有曹操的将领曹仁把守，南岸是襄阳，也在曹操一方手里。再看东边，孙权以江东为根基，在荆州东部也有据点。"),
        say("关羽要北上打樊城，出征的人要靠江陵、公安接应。有人到了汉水边，家人还留在长江边。等城池换了主人，这两边的人还能互通消息吗？","question"),
      ],
      actions:[
        control("长江边的江陵","jiangling","liu","江陵 · 刘备"),
        sides("长江边的江陵","liu"),
        point("西边取得汉中","hanzhong"),
        control("江陵和公安都是关羽的后方","gongan","liu","公安 · 刘备"),
        control("北岸的樊城","fancheng","cao","樊城 · 曹仁"),
        sides("北岸的樊城","cao","liu"),
        control("南岸是襄阳","xiangyang","cao","襄阳 · 南岸"),
        point("孙权以江东为根基","east"),
        sides("孙权以江东为根基","sun"),
        callout("孙权以江东为根基","顺长江往东，就是孙权经营的江东。"),
        sides("关羽要北上打樊城","liu","cao"),
        view("关羽要北上打樊城","跟着地图认两头：江陵在长江边，目的地樊城在汉水北岸。",[112.15,29.85,1.32]),
      ],
      sources:[guan,lu,sun,riverGeo],
    },
    {
      ...chapter,phase:"action",regionalCamera:camera("front",front,[112.08,30.96,1.66]),
      heading:"关羽往北围樊城，曹仁守住了城",
      when:"219年秋 · 汉水涨与樊城被围",area:"江陵方向 → 汉水两岸",
      caption:"北岸樊城 · 南岸襄阳",sites:["jiangling","fancheng","xiangyang"],
      opening:"绿色路线从江陵方向往北，蓝色路线从樊城外来援。樊城与襄阳分居汉水两岸。",
      spoken:[
        say("关羽从荆州后方往北进兵，围攻汉水北岸的樊城，守城的是曹仁。隔江的襄阳也受围逼。关羽起初仍留了兵，让他们守公安和南郡。","context"),
        say("曹操派于禁去救曹仁。不久秋雨大，汉水暴涨，于禁所部被水困住。关羽俘获于禁，把他送往江陵。可樊城仍没拿下，曹操又派徐晃来解围。"),
        say("《徐晃传》记曹军打开了樊城外的包围。关羽在汉水边受阻之际，东边的孙权也派吕蒙向江陵进兵。","question"),
      ],
      actions:[
        sides("关羽从荆州后方往北进兵","liu","cao"),
        control("关羽从荆州后方往北进兵","jiangling","liu","江陵 · 关羽后方"),
        route("关羽从荆州后方往北进兵",["jiangling","fancheng"],"关羽 · 向北围樊城","envoy","column",5000,"曹操派于禁"),
        control("围攻汉水北岸的樊城","fancheng","cao","樊城 · 曹仁守"),
        control("隔江的襄阳也受围逼","xiangyang","cao","襄阳 · 南岸"),
        route("曹操派于禁",["caoRelief","fancheng"],"于禁 · 曹军来援","cao-support","column",4100,"关羽俘获于禁"),
        focus("汉水暴涨","fancheng","water","汉水暴涨 · 于禁所部受困","于禁是曹操派来救樊城的将领，樊城仍由曹仁守","blocked"),
        clear("关羽俘获于禁"),
        route("把他送往江陵",["fancheng","jiangling"],"于禁被俘 · 送往江陵","custody","escort",4000,"曹操又派徐晃"),
        route("曹操又派徐晃",["caoRelief","fancheng"],"徐晃 · 援樊城","cao-support","column",4000),
        callout("曹操又派徐晃","曹操派徐晃来解樊城之围。看蓝箭头从北面接近樊城。"),
        focus("曹军打开了樊城外的包围","fancheng","fort","徐晃解围 · 曹仁仍守樊城","不同于先前的于禁援军。北面仍是曹操一方","ink"),
        sides("东边的孙权也派吕蒙","sun","liu"),
      ],
      sources:[guan,lu,sun,xu,riverGeo],
    },
    {
      ...chapter,phase:"action",regionalCamera:camera("change",back,[113.6,28.9,1.67]),
      next_map:"jingzhou-hanzhong",nextSegment:2,cutCue:"麋芳也把江陵交了出去",
      afterCaption:"219年冬 · 公安、江陵转归孙权",
      heading:"吕蒙沿江西上，公安先降，江陵随后易手",
      when:"219年冬 · 公安、江陵先后交城",area:"江东向西 · 公安在南岸，江陵在北岸",
      caption:"先看两城的原守将 · 交城时换色",sites:["xunyang","gongan","jiangling"],
      opening:"江北是江陵，江南是公安。两城交出时依次变色。",
      spoken:[
        say("关羽围樊城时，吕蒙以养病为名离开前线。关羽又调了一部分后方兵力去樊城。孙权想拿下关羽的后方，也给曹操写信提出进兵。随后他派吕蒙西上，往关羽留在长江边的两座城去。船从寻阳一带往上游走，前线起初没有得到消息。","context"),
        say("公安在长江南岸，守将叫士仁。《三国志》注引《吴书》说，吕蒙让虞翻劝他，士仁先交出了公安。再隔江看江陵，守城的是南郡太守麋芳。"),
        say("吕蒙带着已经投降的士仁去见麋芳。麋芳也把江陵交了出去。地图上这两个城点先后变色。城里的居民与关羽军属还在那里，接下来要面对的，是新来的军队怎样待他们。","resolution"),
      ],
      actions:[
        control("关羽围樊城时","gongan","liu","公安 · 士仁守"),
        control("关羽围樊城时","jiangling","liu","江陵 · 麋芳守"),
        sides("也给曹操写信提出进兵","sun","cao"),
        sides("他派吕蒙西上","sun","liu"),
        point("船从寻阳一带往上游走","xunyang"),
        route("船从寻阳一带往上游走",["xunyang","gongan"],"吕蒙 · 逆江向西","sun-move","boat",5900,"公安在长江南岸"),
        focus("吕蒙让虞翻劝他","gongan","letter","虞翻到公安 · 劝士仁交城","史书中的说降经过见于《吕蒙传》注引《吴书》","envoy"),
        control("士仁先交出了公安","gongan","sun","公安 · 已降孙权"),
        clear("士仁先交出了公安"),
        view("士仁先交出了公安","公安已降孙权，江陵仍由麋芳守。",[112.32,29.72,2.63]),
        focus("吕蒙带着已经投降的士仁","jiangling","official","吕蒙带士仁见麋芳","士仁已经交出公安，麋芳还在江陵城中","memory"),
        control("麋芳也把江陵交了出去","jiangling","sun","江陵 · 已降孙权"),
        clear("麋芳也把江陵交了出去"),
        callout("麋芳也把江陵交了出去","公安先降，江陵随后易手，两城都转归孙权。"),
        sides("城里的居民与关羽军属","sun"),
      ],
      sources:[lu,sun,guan],
    },
    {
      ...taken,phase:"action",regionalCamera:camera("households",back,[112.3,29.8,2.37]),
      heading:"江陵换了守军，城里有人上门问老人缺什么",
      when:"219年冬 · 吕蒙入城与安置",area:"江陵城中 · 军纪与军属生活",
      caption:"江陵在孙权一方手中 · 城内只示史书记载",
      sites:["jiangling","gongan"],
      opening:"把江陵留在画面中央。人物卡跟着旁白显示吕蒙的军令和三项安置。",
      spoken:[
        say("江陵已转到孙权一方。吕蒙入城后，先把关羽府里的财物封起来，等孙权到来。他还下令：军中不得闯入民宅、拿取居民的东西。","context"),
        say("《吕蒙传》记了一顶斗笠。有个与吕蒙同乡的士卒，拿了民家斗笠来遮挡公家的铠甲，还是因违令被处死。这是吴方史传写军纪的一件事。居民自己怎样看，史书很少留下他们的话。"),
        say("吕蒙又派人探望老人，上门问他们缺什么。生病的人给医药，缺衣少粮的人给衣粮。留在城中的关羽军属也受到安抚。这些消息，关羽在回军路上才打听到。","resolution"),
      ],
      actions:[
        sides("江陵已转到孙权一方","sun"),
        control("江陵已转到孙权一方","jiangling","sun","江陵 · 吕蒙入城"),
        control("江陵已转到孙权一方","gongan","sun","公安 · 孙权一方"),
        focus("把关羽府里的财物封起来","jiangling","chest","吕蒙 · 封府库，约束军士","不得闯入民宅、拿取民物","ink"),
        focus("拿了民家斗笠","jiangling","shield","一顶斗笠 · 军令也约束同乡","传记以此叙述吴军纪律，未留下士卒姓名","blocked"),
        clear("吕蒙又派人探望老人"),
        chain("吕蒙又派人探望老人","jiangling",households,0),
        chain("生病的人给医药","jiangling",households,1),
        chain("缺衣少粮的人给衣粮","jiangling",households,2),
        callout("关羽军属也受到安抚","扶助措施和关羽军属的处境见《吕蒙传》。没有逐户名册。"),
      ],
      sources:[lu,sun],
    },
    {
      ...taken,phase:"action",regionalCamera:camera("messages",front,[112.03,29.65,1.86]),
      heading:"回军路上，关羽的使者怎样带回家信",
      when:"219年冬 · 关羽回军途中",area:"归军方向 ↔ 江陵 · 使者、人家与士卒",
      caption:"两支箭头分开 · 派使的具体地点未详",sites:["retreat","jiangling"],
      opening:"去时是关羽派人到江陵，回来带的是口信和家书。箭头起点只指回军方向，不标具体营地。",
      spoken:[
        say("关羽从樊城一线退下来。史书说，他在回军路上多次派人来问吕蒙，后方究竟怎样。去的使者从关羽一方出发，要到吕蒙掌握的江陵。至于从路上的哪一站派出，传记没有说。","context"),
        say("吕蒙接待来使，让他们到城里各家探看。有的家属亲手写下字，让使者带回去。史书只写这件事，没有留下信中说了哪些话。"),
        say("使者回到军中，关羽的吏士私下互相打听。按《吕蒙传》的说法，他们听到家中平安，听说家人受到照看。这回传到前线的，是自己家里的消息。","resolution"),
      ],
      actions:[
        control("史书说，他在回军路上","jiangling","sun","江陵 · 吕蒙掌控"),
        sides("史书说，他在回军路上","liu","sun"),
        point("史书说，他在回军路上","retreat"),
        route("多次派人来问吕蒙",["retreat","jiangling"],"关羽遣使 · 去江陵","envoy","person",5600,"有的家属亲手写下字"),
        focus("吕蒙接待来使","jiangling","house","吕蒙让关羽的来使进城问讯","来使到各家探看。《吕蒙传》写有家属亲手写字","envoy"),
        clear("有的家属亲手写下字"),
        chain("有的家属亲手写下字","jiangling",messages,1),
        clearChain("使者回到军中"),
        route("使者回到军中",["jiangling","retreat"],"家信与口信 · 回到军中","sun-move","letter",5200),
        chain("他们听到家中平安","retreat",messages,2),
      ],
      sources:[lu,sun],
    },
    {
      ...taken,phase:"aftermath",regionalCamera:camera("retreat",front,[111.93,29.45,1.94]),
      heading:"前后都变了，关羽退到麦城，军中渐散",
      when:"219年冬 · 自汉水一线退至麦城",area:"樊城 → 麦城 · 章乡／临沮仅作约位",
      caption:"回军与突围按方向示意 · 被截地点有异文",sites:["fancheng","jiangling","maicheng","zhang"],
      opening:"先同时看清北边樊城和身后江陵，再沿箭头看关羽退到麦城。队伍图只表示离散，不逐人计数。",
      spoken:[
        say("这时樊城的围已经被徐晃解开，身后的江陵也已落在孙权手里。按《吕蒙传》的说法，听到家里的处境之后，关羽部下渐渐没了斗志。各人因何离开、去了哪里，没有逐个记下。","context"),
        say("关羽退到当阳一带的麦城，再从城里突围。《吴主传》说，原先的兵逐渐散去，身边只剩十来个骑兵。有人散去，也有人降了孙权一方。"),
        say("孙权事先派人截住道路，马忠抓到关羽、关平和赵累。《吴主传》把地点写作章乡，《关羽传》记作临沮。关羽与儿子关平后来被杀。留在江陵的家属还要接着过日子。","resolution"),
      ],
      actions:[
        control("这时樊城的围已经被徐晃解开","fancheng","cao","樊城 · 曹军解围"),
        control("身后的江陵也已落在孙权手里","jiangling","sun","江陵 · 孙权一方"),
        sides("身后的江陵也已落在孙权手里","cao","liu","sun"),
        callout("听到家里的处境之后","樊城攻不下来，江陵也失去。《吕蒙传》还把家属的平安消息和士气转变连在一起。"),
        sides("关羽退到当阳一带的麦城","liu"),
        control("关羽退到当阳一带的麦城","maicheng","liu","麦城 · 关羽退守"),
        route("关羽退到当阳一带的麦城",["fancheng","maicheng"],"关羽 · 南撤到麦城","envoy","column",5200,"原先的兵逐渐散去"),
        view("原先的兵逐渐散去","退到麦城后，人马越聚越少。这里采用《吴主传》所写的十余骑，不画个人归处。",[111.78,29.93,2.4]),
        {type:"local-passage",cue:"原先的兵逐渐散去",until:"孙权事先派人截住道路",place:"maicheng",
          labels:["退守麦城","尚十余骑"],icons:["fort","rider"],symbol:"soldier",duration:2600},
        callout("身边只剩十来个骑兵","营伍的离散见于《吴主传》。出城时仅余十多骑，具体人数与个人去向未详。"),
        point("马忠抓到关羽","zhang"),
        route("马忠抓到关羽",["maicheng","zhang"],"突围未成 · 被截的大致方向","custody","rider",3600),
        focus("地点写作章乡","zhang","custody","章乡／临沮 · 地望未细定","两传的地名表述有别，本图标方向，不把约位当确址","memory"),
      ],
      sources:[lu,sun,guan,xu],
    },
    {
      ...taken,phase:"aftermath",regionalCamera:camera("memory",back,[112.13,29.58,1.85]),
      next_map:"today",cutCue:"今天在湖北当阳",
      afterCaption:"今日 · 当阳关陵庙会",
      heading:"战事结束后，还有疫病和日子要过",
      when:"219年后 · 军属的生活与后世纪念",area:"江陵与当阳 · 从史传到今日",
      caption:"史传写到疫病与免租 · 逐户境况未详",sites:["jiangling","guanling"],
      opening:"先回江陵看城里人后来还要面对什么，再切到今天的当阳。",
      spoken:[
        say("《吴主传》记，这一年发生大疫，孙权免了荆州百姓的租税。城池换手以后，居民仍要面对疫病和生计。他们每家后来如何安顿，传里就没再写下去。","context"),
        say("今天在湖北当阳，关陵庙会还有祭祀关羽的传统，已经成为国家级非物质文化遗产。关羽的名字留在地方记忆里。再读《吕蒙传》，也能读到那些没有名字的老人、病人和盼着军中回信的人。","memory"),
      ],
      actions:[
        control("这一年发生大疫","jiangling","sun","江陵 · 已转孙权"),
        sides("孙权免了荆州百姓的租税","sun"),
        focus("孙权免了荆州百姓的租税","jiangling","grain","荆州大疫 · 免除民租税","《吴主传》留下了免租的政令，逐户情况未详","memory"),
        clear("今天在湖北当阳"),
        sides("今天在湖北当阳"),
        point("关陵庙会还有祭祀关羽","guanling"),
        focus("关陵庙会还有祭祀关羽","guanling","stele","当阳关陵 · 今日庙会","这里标后世纪念地，并非关羽遇害地点","memory"),
      ],
      sources:[sun,lu,memory],
    },
    {
      ...taken,phase:"aftermath",regionalCamera:camera("next",basin,[112.2,29.65,1.2]),
      next_map:"three-kingdoms",cutCue:"曹丕在下一年建立了魏",
      afterCaption:"三国格局取250年例 · 223年事另讲",caption:"从江陵易手到曹魏的洛阳",sites:["jiangling","luoyang"],
      heading:"江陵易手之后，再往北看洛阳",
      when:"219年 → 223年 · 下一篇曹植",area:"江陵 → 洛阳",
      opening:"沿时间线向后走。地图从220年前后的转折转到曹魏的洛阳，下一篇讲曹植。",
      spoken:[
        say("从围樊城到江陵易手，前线的士卒离家去打仗，军中的人后来又从家信里听到后方的变动。《三国志》把这段消息留了下来。","memory"),
        say("江陵易手之后，曹丕在下一年建立了魏。把地图从荆州向北移到洛阳。到黄初四年，公元二百二十三年，曹植与曹彰、曹彪到京。下一篇先说他们怎样来到洛阳，后来为什么没能一道走。","question"),
      ],
      actions:[
        control("从围樊城到江陵易手","jiangling","sun","江陵 · 219年易手"),
        sides("从围樊城到江陵易手","sun","liu"),
        sides("曹丕在下一年建立了魏"),
        view("从荆州向北移到洛阳","向北找到曹魏都城洛阳。地图用三国年例说明总体方向。",[112.65,32.95,1.34]),
        point("从荆州向北移到洛阳","luoyang"),
        focus("曹植与曹彰、曹彪到京","luoyang","book","下一篇 · 曹植到洛阳","223年入朝之后，曹植写下赠曹彪的诗","ink"),
      ],
      relatedStories:[link("emotion-v4-cao-zhi","曹植 · 没能一道归藩")],
      sources:[lu,guan,caoZhi],
    },
  ],{eraLabel:"东汉末",shortLabels:true});
}
