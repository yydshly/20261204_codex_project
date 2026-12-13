import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {changjinWater} from "./yang-qiu-water.mjs";

export const yangQiuId="emotion-modern-yang-qiu";
export const yangQiuTitle="小高岭与391高地";

const cemetery=["辽宁省人民政府 · 沈阳抗美援朝烈士陵园及安葬者","https://www.ln.gov.cn/web/sqgk/whly/ajjq/sy/2025101511345485958/index.shtml"];
const cemeteryGeo=["Mapcarta / OpenStreetMap · 沈阳抗美援朝烈士陵园","https://mapcarta.com/zh/W606918126"];
const era=["外交部 · 中国人民志愿军入朝及停战谈判","https://www.fmprc.gov.cn/web/ziliao_674904/wjs_674919/2159_674923/200011/t20001107_7950018.shtml"];
const yang=["《新华日报》战友寻访 · 杨根思与杨德盛","https://js.people.com.cn/n2/2020/1025/c360300-34371468.html"];
const visit=["《新华日报》· 杨德盛到泰兴陵园祭扫与战事回忆","https://js.people.com.cn/n2/2020/1130/c360303-34445057.html"];
const regiment=["《解放军报》· 陈富文、郭福林与王贯一的回忆","https://www.81.cn/jfjbmap/content/1/2020-11/01/08/2020110108_pdf.pdf#page=1"];
const chosin=["美国海军陆战队战史《长津湖战役》· 长津湖与下碣隅里地图","https://dev.gutenberg.org/cache/epub/65009/pg65009-images.html"];
const surfaceWater=["EC JRC/Google · Global Surface Water 2024 长津湖现代水面（简化）","https://global-surface-water.appspot.com/download"];
const hagaruGeo=["Mapcarta / OpenStreetMap · 下碣隅里区域位置","https://mapcarta.com/16434266"];
const taixingGeo=["Mapcarta / OpenStreetMap · 泰兴杨根思烈士陵园","https://mapcarta.com/W305585131"];
const qiu=["重庆市退役军人事务局 · 391高地、邱少云和同组战友","https://tyjrswj.cq.gov.cn/martyrs_memorial/ylfc_2022/ylsj_2022/202003/t20200324_6029149_wap.html"];
const qiuUnit=["《解放军报》· 邱少云、李士虎等战友记述","https://www.81.cn/jfjbmap/content/1/2018-10/12/12/2018101212_pdf.pdf#page=1"];
const ma=["《人民政协报》· 马遂群口述、石耘整理","https://xfb.beijing.gov.cn/ztzl/dsxxjy/rwcl/202104/t20210422_2365503.html"];
const li=["国家中小学智慧教育平台 · 李元兴《我的战友邱少云》","https://r2-ndr.ykt.cbern.com.cn/edu_product/esp/assets_document/2e3dc199-9c42-486b-bbee-7731bd0ee227.pkg/pdf.pdf#page=35"];
const reporting=["《北京日报》· 战地记者郑大藩采访及报道经过","https://dxjjjc.bjdx.gov.cn/jjjcw/lzjy10/tszs/1459150/index.html"];
const pyonggangGeo=["Mapcarta · 平康地区今地朝向","https://mapcarta.com/16089534"];
const kimhwaGeo=["Getty Thesaurus of Geographic Names · 金化、铁原地望","https://www.getty.edu/vow/TGNFullDisplay?place=inhabited+place&subjectid=1082253"];
const triangle=["美国陆军历史资料 · 平康、铁原、金化的位置关系","https://home.army.mil/hawaii/4217/4001/1953/5_-_korea_as_of_12_FEB_2025.pdf#page=45"];
const cloth=["中国国家博物馆 · 邱少云烈士遗体下残留的棉军衣碎片","https://www.chnmuseum.cn/sp/gbzp/xhsww/202109/t20210906_251159.shtml"];
const tongliang=["重庆市民政局 · 铜梁邱少云烈士纪念馆","https://mzj.cq.gov.cn/sy_218/bmdt/mzyw/202404/t20240424_13153572.html"];
const wall=["清华大学 · 梁思成参与1950年北京规划","https://www.tsinghua.edu.cn/info/1925/75833.htm"];

const places={
  shenyang:{...place("沈阳抗美援朝烈士陵园",[123.44574,41.85264],cemeteryGeo,"从上一回的认亲地点接入。陵园里安葬着杨根思和邱少云。","left"),precision:"site"},
  jian:place("辑安 · 今吉林集安",[126.194,41.125],regiment,"王贯一回忆所在部队从辑安一带入朝后继续行军。地图不绘制连队的逐日行军路。","left"),
  lake:place("长津湖",[127.202,40.498],surfaceWater,"取水库南部水面标示。此处用于识别下碣隅里和南向通道。","left"),
  hagaru:place("下碣隅里",[127.26051,40.39526],hagaruGeo,"今长津邑一带，处于长津湖南端。1950年美军在此有集结点。","left"),
  yangHill:place("小高岭一带",[127.28,40.374],regiment,"按军史记载的下碣隅里东南一带约位，不指认阵地或交战点。","right"),
  pyonggang:place("平康一带",[127.2369,38.457],pyonggangGeo,"标平康地区的现代参照点，用于辨认平康前线，而非1952年的辖界。","left"),
  kimhwa:place("历史地名 · 金化一带",[127.445,38.243],kimhwaGeo,"用铁原、金化一带的今地参照历史金化，不画实际交战线。","right"),
  qiuHill:place("391高地 · 战区约位",[127.31,38.315],qiu,"依据平康前线、金化以西的地理描述取区域中部，只标战区、不指认山头。","right"),
  taixing:{...place("泰兴 · 杨根思烈士陵园",[120.012,32.254],taixingGeo,"以泰兴根思乡的杨根思烈士陵园纪念地定位。与沈阳安葬地分别记。","left"),precision:"site"},
  tongliang:place("重庆铜梁 · 邱少云烈士纪念馆一带",[106.054,29.845],tongliang,"取铜梁城区作纪念馆方位参照，不指认馆门。","right"),
  beijing:place("北京 · 国家博物馆",[116.402,39.906],cloth,"以天安门广场东侧定位国家博物馆。下一篇转向北京旧城。","left"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"yang-qiu-"+id,bounds,start,compactStart}});
const startView=lens("peninsula",[119.6,35.4,132.7,45.9],[126.12,40.9,.96],[126.04,43.4,.81]);
const lakeView={
  ...lens("chosin",[127.02,40.24,127.51,40.68],[127.255,40.435,.93],[127.255,40.52,.79]),
  cityPlan:[{part:"changjin-water",paths:[changjinWater]}],
};
const hiToLo=lens("two-dates",[124.6,37.1,130.1,42.06],[127.38,39.36,.94],[127.41,40.54,.80]);
const central=lens("central",[126.82,38.02,127.9,38.67],[127.34,38.347,.92],[127.31,38.503,.79]);
const records=lens("memory",[101.4,25.9,136.3,45.9],[119.8,36.4,.92],[119.55,40.2,.77]);
const taixingView=lens("taixing",[117.12,29.5,123.36,34.3],[120.10,32.24,.99],[120.05,33.48,.83]);
const base={
  map:"today",segment:0,eraLabel:"当代 · 朝鲜战争",mapLayout:"yang-qiu",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-yang-qiu.svg",cellSize:96,columns:8,
    roles:["yang","wang","desheng","qiu","liyuan","lishi","ma","zheng"],
    caption:"人物像表示角色身份；点位只标能核对的区域，未定各人的战场站位。",
  },
};
const pin=(cue,place,label,symbol)=>({type:"city-control",cue,place,label,owner:place.endsWith("Hill")?"yang-qiu-ground":"yang-qiu-place",symbol});
const person=(cue,place,name,role,detail,until)=>({
  ...character(cue,place,name,role,detail,until),compact:true,cardWidth:Math.max(124,60+name.length*14,53+detail.length*11),
});
const panel=(cue,state,place,extra={})=>({
  type:"yang-qiu-visual",cue,state,place,locate:false,
  panelHeight:["two-dates","withdraw","daylight","three-men"].includes(state)?163:149,...extra,
});
const steer=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const direction=(cue,from,to,label,until)=>({
  ...arrow(cue,[from,to],label,"yang-qiu-direction","direction",until),compact:true,priorityLabel:true,directionOverall:true,
});

export function yangQiuEpisode(){
  return episode(places,[
    {
      ...base,...startView,phase:"opening",when:"从沈阳陵园回到1950年",area:"沈阳 / 鸭绿江 / 朝鲜半岛",
      heading:"同一座陵园，两场相隔近两年的战斗",
      opening:"从沈阳转入朝鲜半岛。此幕展示今日地理参照，未画1950或1952年的势力控制线。",sites:["shenyang","jian","lake","qiuHill"],
      spoken:[
        say("上一回在沈阳，陈虎山从英名墙上认出哥哥。同一座陵园里还安葬着杨根思和邱少云。他们牺牲在两场不同的战斗。","context"),
        say("一九五零年六月，朝鲜战争爆发。十月，中国人民志愿军跨过鸭绿江入朝。先把地图转到半岛北部的长津湖，去看杨根思所在的连队。"),
      ],
      actions:[
        pin(null,"shenyang","沈阳 · 抗美援朝烈士陵园"),panel(null,"cemetery","shenyang"),
        panel("两场不同的战斗","two-dates","shenyang"),
        pin("跨过鸭绿江","jian","鸭绿江 · 集安一带"),
        steer("半岛北部的长津湖",[127.0,40.45,1.08],[126.82,42.19,.87],"把视线从沈阳移到朝鲜半岛北部。"),
        direction("半岛北部的长津湖","shenyang","lake","导览视线 · 沈阳至长津湖"),
        pin("半岛北部的长津湖","lake","长津湖"),panel("先把地图转到","lake","lake"),
      ],sources:[cemetery,cemeteryGeo,era,chosin],
    },
    {
      ...base,...lakeView,phase:"opening",when:"1950年11月 · 长津湖南端",area:"长津湖 / 下碣隅里 / 小高岭",
      heading:"小高岭在湖的南边，靠近向南撤走的路",
      opening:"长津湖水面为现代遥感简化图。小高岭按史料所述标在下碣隅里东南区域。",sites:["lake","hagaru","yangHill"],
      spoken:[
        say("长津湖南端有个地方叫下碣隅里。美军在这里集结，往南有一条山间通道。小高岭就在下碣隅里东南一带，靠近南撤通路。","context"),
        say("杨根思是志愿军第二十军一七二团三连的连长。他带三排守住小高岭，任务是阻断美军从这一带往南退。"),
      ],
      actions:[
        pin(null,"lake","长津湖"),
        pin("叫下碣隅里","hagaru","下碣隅里 · 湖南端"),
        panel("往南有一条山间通道","corridor","hagaru"),
        pin("小高岭就在","yangHill","小高岭 · 区域约位","region"),
        person("杨根思是","yangHill","杨根思","yang","三连连长","他带三排守住"),
        panel("他带三排守住小高岭","third-platoon","yangHill"),
      ],sources:[chosin,hagaruGeo,regiment,yang,surfaceWater],
    },
    {
      ...base,...lakeView,phase:"action",when:"1950年11月29日 · 小高岭",area:"下碣隅里东南 · 区域约位",
      heading:"营长记得上山增援，连里的战士记得严寒",
      opening:"先讲王贯一和郭福林各自记住的事。地图上的人员只定位到相关区域。",sites:["hagaru","yangHill"],
      spoken:[
        say("营长王贯一后来回忆，入朝行军时，天冷，衣服又薄，杨根思会帮疲累的战士分担负重。战友郭福林也记得，他去察看各排的人，还替战士包脚。"),
        say("小高岭这天，王贯一带人上山增援，请通信员把消息告诉杨根思。山上的战士已经有伤亡，弹药也越来越少。"),
      ],
      actions:[
        pin(null,"yangHill","小高岭 · 区域约位","region"),
        person("营长王贯一","yangHill","王贯一","wang","回忆此前行军","战友郭福林"),
        panel("天冷，衣服又薄","cold","yangHill"),
        panel("还替战士包脚","care","yangHill"),
        person("带人上山增援","yangHill","王贯一","wang","上山增援","弹药也越来越少"),
        panel("通信员把消息","reinforcement","yangHill"),
      ],sources:[regiment,yang,visit,surfaceWater],
    },
    {
      ...base,...lakeView,phase:"action",when:"1950年11月29日 · 阵地上最后的告别",area:"小高岭一带",
      heading:"先让战友撤下山，最后留下的是连长",
      opening:"王贯一与杨德盛各从自己的位置回忆。图示只讲撤出和留下，未指认最后两人的姓名、撤离路径或交战点。",sites:["yangHill","hagaru"],
      spoken:[
        say("按营长王贯一和同连战友杨德盛的回忆，最后关头，杨根思让通信员和机枪排的人撤下阵地，伤员也被带下去。他自己留下。"),
        say("美军再次攻来，杨根思抱着炸药包迎上去，在爆炸中牺牲。杨德盛从远处看见火光，再没见到老连长下来。","resolution"),
      ],
      actions:[
        pin(null,"yangHill","小高岭 · 区域约位","region"),
        panel("撤下阵地","withdraw","yangHill"),
        panel("他自己留下","stayed","yangHill"),
        panel("在爆炸中牺牲","yang-loss","yangHill"),
        person("杨德盛从远处","yangHill","杨德盛","desheng","从远处所见","没见到老连长下来"),
        panel("从远处看见火光","desheng","yangHill"),
      ],sources:[regiment,visit,yang,surfaceWater],
    },
    {
      ...base,...taixingView,phase:"action",when:"战后 · 泰兴",area:"江苏泰兴 · 杨根思烈士陵园",
      heading:"老战友回到泰兴，再来看他的连长",
      opening:"取杨根思家乡陵园的位置。此处是老战友祭扫和讲述之地，与故事起点沈阳分开。",sites:["taixing"],
      spoken:[
        say("多年以后，杨德盛一次次到江苏泰兴的杨根思烈士陵园祭扫，把自己看见的那段经过讲给来访的人。"),
        say("他还给儿子取名杨根宝，留下老连长名字里的一个字。部队里，也有一个连一直沿用杨根思的名字。"),
      ],
      actions:[
        pin(null,"taixing","泰兴 · 杨根思烈士陵园"),
        person("杨德盛一次次","taixing","杨德盛","desheng","回乡祭扫","取名杨根宝"),
        panel("烈士陵园祭扫","taixing","taixing"),
        panel("取名杨根宝","given-name","taixing"),
        panel("沿用杨根思的名字","company","taixing"),
      ],sources:[taixingGeo,visit,yang],
    },
    {
      ...base,...hiToLo,phase:"action",when:"1952年10月 · 朝鲜半岛中部",area:"平康前线 / 金化以西",
      heading:"两年后，从长津湖南下到平康前线",
      opening:"镜头的南移表示两地相对位置。391高地按平康前线、金化以西一带约位。",sites:["lake","pyonggang","kimhwa","qiuHill"],
      spoken:[
        say("再看另一场。已经到一九五二年，停战谈判在进行，前线仍有战斗。地图从长津湖向南，转到朝鲜半岛中部。","context"),
        say("这里，平康在北面，金化在东南一带。邱少云所在部队要打的是金化以西的三九一高地。这场战斗在上甘岭战役打响前。"),
      ],
      actions:[
        pin(null,"lake","长津湖 · 1950年"),
        steer("从长津湖向南",[127.31,38.48,1.08],[127.32,39.79,.87],"向南转到半岛中部的平康、金化一带。"),
        panel("前线仍有战斗","two-dates","pyonggang"),
        direction("从长津湖向南","lake","qiuHill","导览视线 · 向南转场"),
        pin("平康在北面","pyonggang","平康前线"),
        pin("金化在东南","kimhwa","金化一带"),
        pin("三九一高地","qiuHill","391高地 · 战区约位","region"),
        panel("金化以西","central","qiuHill"),
      ],sources:[era,qiu,ma,reporting,triangle],
    },
    {
      ...base,...central,phase:"action",when:"1952年10月11日夜—12日白天",area:"平康、金化之间 · 391高地一带",
      heading:"连队先伏在草里，等到约定的时刻",
      opening:"马遂群和李元兴分别记得同连潜伏。小图只呈现从夜到白天和等待的位置关系。",sites:["pyonggang","kimhwa","qiuHill"],
      spoken:[
        say("十一日夜，邱少云所在的九连随部队进入高地前的开阔地，伏在草丛里，等后面的进攻。副班长李元兴和战士李士虎也同他在这一带潜伏。"),
        say("同连的马遂群记得，天亮以后，高地上的守军就在对面。身边的人只要站起来，附近的战友也可能被发现。"),
      ],
      actions:[
        pin(null,"pyonggang","平康前线"),pin(null,"kimhwa","金化一带"),pin(null,"qiuHill","391高地 · 战区约位","region"),
        person("邱少云所在的九连","qiuHill","邱少云","qiu","九连战士","副班长李元兴"),
        panel("伏在草丛里","hidden","qiuHill"),
        person("副班长李元兴","qiuHill","李元兴","liyuan","同在草丛潜伏","战士李士虎"),
        person("战士李士虎","qiuHill","李士虎","lishi","同连战士","同连的马遂群"),
        panel("战士李士虎","three-men","qiuHill"),
        person("同连的马遂群","qiuHill","马遂群","ma","回忆潜伏","附近的战友"),
        panel("天亮以后","daylight","qiuHill"),
      ],sources:[qiu,qiuUnit,ma,li,pyonggangGeo,kimhwaGeo],
    },
    {
      ...base,...central,phase:"resolution",when:"1952年10月12日 · 391高地前",area:"391高地一带",
      heading:"邱少云没有离开原处，战友到傍晚才起身",
      opening:"火从何处蔓延、身侧是否有可用水沟等细节，亲历回忆有别。画面只表现明暗、等待和地名状态。",sites:["qiuHill","pyonggang","kimhwa"],
      spoken:[
        say("十二日白天，燃烧弹引起草火，烧到邱少云的衣服。李元兴伏在附近，后来把这段经历写了下来。邱少云一直没有离开原处，最后牺牲。","resolution"),
        say("对身边是水沟还是水坑，各人的讲法有出入。可以确定的是，傍晚，战友才从潜伏地起身，参加进攻，当晚攻上了三九一高地。"),
      ],
      actions:[
        pin(null,"qiuHill","391高地 · 战区约位","region"),
        person("李元兴伏在附近","qiuHill","李元兴","liyuan","附近目击","一直没有离开原处"),
        panel("燃烧弹引起草火","grass-fire","qiuHill"),
        panel("一直没有离开原处","qiu-loss","qiuHill"),
        panel("各人的讲法有出入","accounts","qiuHill"),
        panel("当晚攻上了","evening","qiuHill"),
      ],sources:[li,ma,qiuUnit,reporting],
    },
    {
      ...base,...central,phase:"aftermath",when:"战后记录 · 报道和回忆",area:"391高地 · 见闻留下来的地方",
      heading:"同一个战友，后来有几个人记下他",
      opening:"把战地记者郑大藩的采访与李元兴、马遂群的亲历回忆分开。书页以排版示意。",sites:["qiuHill"],
      spoken:[
        say("战地记者郑大藩后来到九连询问见过那一幕的战士，把采访写成报道，刊在《人民日报》。李元兴的《我的战友邱少云》，也收进了语文课本。","memory"),
        say("马遂群也把亲眼看到的情形讲出来，由人整理。这几个记录，从不同的观察位置，把邱少云和身边的战友留了下来。"),
      ],
      actions:[
        pin(null,"qiuHill","391高地 · 战区约位","region"),
        person("战地记者郑大藩","qiuHill","郑大藩","zheng","采访九连","刊在《人民日报》"),
        panel("刊在《人民日报》","article","qiuHill"),
        panel("收进了语文课本","schoolbook","qiuHill"),
        panel("由人整理","oral","qiuHill"),
      ],sources:[reporting,li,ma],
    },
    {
      ...base,...records,phase:"aftermath",eraLabel:"今日寻迹",when:"今天 · 陵园、纪念馆和博物馆",area:"沈阳 / 重庆铜梁 / 北京",
      heading:"从叫得出名字的人，到看得见的一件东西",
      opening:"沈阳标二人安葬地，铜梁标邱少云家乡纪念馆一带，北京标国博。篇末接北京旧城。",sites:["shenyang","tongliang","beijing"],
      spoken:[
        say("今天，两人都安葬在沈阳抗美援朝烈士陵园。邱少云的家乡铜梁建有纪念馆，北京的国家博物馆还留着一块与他有关的棉军衣残片。","memory"),
        say("把地图停在北京。下一篇，回到一九五零年前后的旧城，看看梁思成和陈占祥当时想留下什么。","transition"),
      ],
      actions:[
        pin(null,"shenyang","沈阳 · 两人安葬地"),
        pin("家乡铜梁","tongliang","铜梁 · 邱少云纪念馆一带"),
        panel("家乡铜梁","tongliang","tongliang"),
        pin("北京的国家博物馆","beijing","北京 · 国家博物馆"),
        panel("棉军衣残片","cloth","beijing"),
        steer("把地图停在北京",[116.4,39.91,1.1],[116.39,43.0,.86],"收回北京，从博物馆接下一篇的旧城规划。"),
        panel("梁思成和陈占祥","next","beijing"),
      ],sources:[cemetery,tongliang,cloth,wall],
      relatedStories:[link("emotion-v4-liang-city-wall","梁思成与北京城墙")],
    },
  ],{eraLabel:"当代 · 朝鲜战争",shortLabels:true});
}
