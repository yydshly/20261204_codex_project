import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const zhanTianyouId="emotion-ed-zhan-tianyou";
export const zhanTianyouTitle="詹天佑与京张铁路：火车怎样翻过八达岭";

const westGate=["北京市重点站区管理委员会 · 西直门站沿革","https://zdzqgw.beijing.gov.cn/zqfw/bjbzdq/bjbzzqjs/202008/t20200821_1988520.html"];
const origin=["《北京日报》· 丰台柳村60号桥及初期勘测线路","https://xinwen.bjd.com.cn/content/s6a7a930ae4b0e45f3fd5e556.html"];
const plan=["北京市文物局《北京文博文丛》· 京张工程勘测和分段","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10820323/2020062317260597984.pdf#page=77"];
const team=["段海龙 · 京张铁路工程中的工程师（《工程研究》）","https://cjournal.hep.com.cn/1674-4969/CN/10.3724/j.issn.1674-4969.20240053"];
const trade=["全国哲学社会科学工作办公室 · 张家口的蒙俄商路和京张通车后的商业","https://www.nopss.gov.cn/n1/2017/0626/c393013-29363268.html"];
const survey=["西南交通大学 · 詹天佑与京张铁路的勘测","https://zzxy.swjtu.edu.cn/info/1243/8817.htm"];
const tunnel=["西南交通大学土木工程学院 · 京张铁路隧道及折返线","https://civil.swjtu.edu.cn/info/1333/61602.htm"];
const switchback=["中国国家博物馆 · 京张铁路青龙桥车站","https://www.chnmuseum.cn/zp/zpml/201812/t20181218_24293.shtml"];
const traction=["中国机械工程数字博物馆 · 詹天佑、双机折返与分工","https://museum.cmes.org/machinery/person/detail/526b9d74794740d28ef10e90a3ffea71"];
const collection=["吉林铁路博物馆 · 《京张路工撮影》与京张铁路全线通车","https://museum.jty.edu.cn/Home/Content/20227"];
const permit=["吉林铁路博物馆 · 徐氏工程司的获奖牌执照","https://museum.jty.edu.cn/Home/Content/101"];
const heritage=["北京市文物局 · 京张铁路南口段至八达岭段保护范围","https://wwj.beijing.gov.cn/bjww/362771/362779/dqpqgzdwwbhdw/523544/index.html"];
const photos=["书格 · 国家图书馆藏《京张路工撮影》","https://old.shuge.org/ebook/jing-zhang-lu-gong-cuo-ying/"];
const highSpeed=["中国铁路 · 京张高铁开通及北京北站起讫","https://app.www.gov.cn/govdata/gov/201912/28/452486/article.html"];
const next=["上海博物馆 · 秋瑾《中国女报》与活动经历","https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00005022"];

const places={
  xizhimen:place("西直门 · 京张旧站",[116.350,39.948],westGate,"沿用光绪篇末的北京北站一带位置，西直门为当时沿线车站。","right"),
  liucun:place("丰台柳村 · 线路起点",[116.334,39.866],origin,"以丰台柳村60号桥一带约位，节点不代表桥台实测位置。","left"),
  guangan:place("广安门 · 旧线经过",[116.347,39.886],origin,"取旧城西南广安门外一带作线路参照。","left"),
  qinghe:place("清河 · 经由节点",[116.314,40.029],collection,"以旧清河站区域作方向辅助，非原线路测绘。","right"),
  nankou:place("南口 · 关沟南侧",[116.123,40.238],heritage,"采用旧车站附近坐标，1909年通车典礼在南口举行。","right"),
  juyong:place("居庸关 · 关沟",[116.068,40.289],heritage,"取关城一带，表示铁路通过的山谷。","left"),
  qinglong:place("青龙桥站 · 列车折返",[116.02012,40.35095],switchback,"按现存老站定位。图解用单列车和一段折返线说明原理。","right"),
  badaling:place("八达岭 · 老隧道所在",[116.009,40.356],tunnel,"标八达岭一带。剖面里的洞口与竖井是工程示意。","left"),
  chadao:place("岔道城 · 出山后的工段起点",[115.996,40.369],plan,"以岔道古城一带约位，第二、三段在这一带接续。","left"),
  huailai:place("怀来 · 旧线所经区域",[115.58,40.323],plan,"标怀来盆地一带，旧线局部日后改动，不以新车站替代旧站址。","left"),
  xuanhua:place("宣化 · 山后工段",[115.066,40.604],plan,"取宣化旧城南侧铁路地区作方向辅助。","above"),
  zhangjiakou:place("张家口 · 京张旧站",[114.889,40.814],collection,"标1909年张家口站一带，后来称张家口北站，与今天高铁站分开。","left"),
  newZhang:place("张家口高铁站 · 今站",[114.877,40.751],highSpeed,"用于对照现代铁路终点，与原线的张家口旧站分开。","left"),
  shaoxing:place("绍兴 · 轩亭口一带",[120.582,30],next,"导览下一站，沿用现有篇目的绍兴约位。","right"),
};

const art={src:"assets/tour/portraits/qing-jingzhang.svg",cellSize:96,columns:4,
  roles:["engineer","manager","surveyor","worker"],caption:"人物依岗位绘制示意"};
const base={map:"qing-ending",mapLayout:"jingzhang",prioritizeCityLabels:true,characterArt:art};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"jingzhang-"+id,bounds,start,compactStart}});
const axis=lens("route",[114.52,39.55,116.72,41.12],[115.67,40.20,1],[115.71,40.36,.91]);
const pass=lens("pass",[115.88,40.12,116.25,40.50],[116.062,40.32,1],[116.077,40.36,.91]);
const crossing=lens("switchback",[115.971,40.326,116.072,40.384],[116.027,40.364,1],[116.029,40.371,.85]);
const handoff=lens("southeast",[111.3,26.8,124.7,44.6],[117.9,35.53,1],[117.65,35.59,.91]);
const northbound=["liucun","guangan","xizhimen","qinghe","nankou"];
const throughPass=["nankou","juyong","qinglong","badaling","chadao"];
const westbound=["chadao","huailai","xuanhua","zhangjiakou"];
const fullLine=[...northbound,...throughPass.slice(1),...westbound.slice(1)];
const pin=(cue,place,label,owner="old-line")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place,material)=>({type:"jingzhang-visual",cue,state,place,panelHeight:176,locate:false,
  ...(material&&{material}),
});
const route=(cue,path,label,tone="jingzhang-line",until,traveler="direction",travelMs=3900)=>({
  ...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs,travelerCount:1,
});

export function zhanTianyouEpisode(quote){
  return episode(places,[
    {
      ...base,...axis,phase:"opening",when:"1905年 · 为什么要修京张",area:"西直门 / 丰台柳村 / 张家口",
      heading:"西直门有车站，京张铁路的起点还要往南找",
      caption:"1910年例底图 · 历史站点按旧线地望约位",
      opening:"接光绪篇的西直门。先看北京与张家口怎样相连，再认京张旧线的真正起点。",
      sites:["xizhimen","liucun","zhangjiakou"],
      spoken:[
        say("上一站是西直门。这里是京张铁路的一座车站。往南看，铁路起点在丰台柳村。再朝西北看，张家口是通往蒙古高原的商路要地，中间隔着一片山。","context"),
        say("清廷要把北京和张家口用铁路连起来，让人和货物能更方便地过山。英俄对筑路权有争议，清廷决定用既有铁路的部分收益筹款，由中国工程人员自己修。一九零五年，詹天佑受命任总工程司，也就是总工程师。"),
      ],
      actions:[
        pin(null,"xizhimen","西直门 · 接光绪篇"),
        route("往南看",["xizhimen","liucun"],"视线向南 · 西直门 → 丰台柳村","jingzhang-shift","再朝西北看"),
        pin("起点在丰台柳村","liucun","丰台柳村 · 旧线起点"),
        pin("张家口是","zhangjiakou","张家口 · 西北商路"),
        route("把北京和张家口用铁路连起来",["liucun","xizhimen","zhangjiakou"],"从北京到张家口 · 两端关系","jingzhang-shift","英俄对筑路权"),
        card("用既有铁路的部分收益","funding","xizhimen"),
        character("詹天佑受命","xizhimen","詹天佑","engineer","总工程司 · 负责勘测、设计与筑路"),
      ],sources:[westGate,origin,collection,plan,tunnel,trade],
    },
    {
      ...local,...axis,phase:"action",when:"1905年 · 勘测与分工",area:"丰台 / 西直门 / 南口 / 岔道城 / 张家口",
      heading:"詹天佑带人来回勘测，把筑路分成三段",
      caption:"按旧线主要节点连线 · 未复原每处弯道",
      opening:"地图把山前、山中与山后三段分开。西直门是第一段的沿线站。",
      sites:["liucun","xizhimen","nankou","chadao","zhangjiakou"],
      spoken:[
        say("詹天佑带着工程学员，由丰台经广安门、西直门一路勘到张家口，再往回复测。铁路局由陈昭常任总办，主持工程的还有各段工程司。"),
        say("全线分三段。先从丰台铺到南口。中间从南口过关沟和八达岭，到岔道城。出了山，再经怀来、宣化去张家口。最难的是中间这段。"),
      ],
      actions:[
        pin(null,"liucun","丰台柳村 · 勘测起点"),
        route("由丰台经广安门",fullLine,"勘测方向 · 自丰台抵张家口","jingzhang-survey","再往回复测","party",4600),
        pin("一路勘到张家口","zhangjiakou","张家口 · 京张旧站"),
        character("陈昭常任总办","xizhimen","陈昭常","manager","京张铁路总办","全线分三段"),
        card("全线分三段","sections","nankou"),
        card("铺到南口","close","nankou"),
        route("先从丰台铺到南口",northbound,"第一段 · 丰台 → 南口","jingzhang-line"),
        pin("铺到南口","nankou","南口 · 第一段终点"),
        route("从南口过关沟",throughPass,"第二段 · 南口 → 岔道城","jingzhang-pass"),
        pin("到岔道城","chadao","岔道城 · 第二段终点"),
        route("再经怀来、宣化",westbound,"第三段 · 岔道城 → 张家口","jingzhang-west"),
      ],sources:[origin,plan,survey,team,collection],
    },
    {
      ...local,...pass,phase:"action",when:"1905年以后 · 关沟定线",area:"南口 / 居庸关 / 青龙桥 / 八达岭",
      heading:"平地到这里收窄，火车得在山沟里爬坡",
      caption:"局部以地形为参照 · 线条连接主要节点",
      opening:"由南口往北进军都山。居庸关在沟里，青龙桥和八达岭在更高处。",
      sites:["nankou","juyong","qinglong","badaling"],
      spoken:[
        say("地图从南口放大。沿山沟往北，先到居庸关，再到青龙桥。八达岭在青龙桥西北的高处。火车要在这段山沟里往上爬，还得跨过山脊。"),
        say("工程师反复比过路线。把线拉直，隧道往往要打得更长。詹天佑和同事选了青龙桥的折返线路，就是常说的人字形线路。一边用更长的地面线路爬坡，一边减少得从山里挖掉的距离。"),
      ],
      actions:[
        pin(null,"nankou","南口 · 从平地进山"),
        route("沿山沟往北",["nankou","juyong","qinglong"],"由南向北 · 南口 → 居庸关 → 青龙桥","jingzhang-pass","八达岭在"),
        pin("先到居庸关","juyong","居庸关 · 关沟"),
        pin("再到青龙桥","qinglong","青龙桥 · 折返点"),
        pin("八达岭在","badaling","八达岭 · 高处"),
        card("火车要在这段","grade","qinglong"),
        character("詹天佑和同事","qinglong","詹天佑","engineer","与各段工程人员复核选线"),
        card("选了青龙桥的折返线路","choose","qinglong"),
      ],sources:[tunnel,plan,team,switchback,heritage],
    },
    {
      ...local,...crossing,phase:"action",when:"1907—1908年 · 八达岭隧道",area:"八达岭老隧道",
      heading:"两头开凿，再从两口竖井下去，添出四个工作面",
      caption:"剖面只示工程原理 · 不标两口竖井的实测位置",
      opening:"地图钉住八达岭。切出一张山体剖面图，看工人从哪些方向进山。",
      sites:["badaling","qinglong"],
      spoken:[
        say("八达岭隧道的测量主要由工程师颜德庆负责。真正开凿时，工人从南、北两个洞口往里打。只有两头做，进度还是慢。于是又从山上开两口竖井，挖到计划中的隧道高度。"),
        say("到井底，一边往南凿，一边往北凿。两口井各添两个工作面，和原来的两个洞口合起来，可以六处一起干。詹天佑的日记还记下了工具的试用：后来在现场比较，工人用手钻进得更快。"),
        say("一九零八年五月，八达岭隧道凿通。洞是由不同位置的工人一段段凿到一起的。"),
      ],
      actions:[
        pin(null,"badaling","八达岭 · 老隧道"),
        character("工程师颜德庆","badaling","颜德庆","surveyor","负责八达岭隧道测量","工人从南"),
        character("工人从南","badaling","隧道工人","worker","从洞口和竖井的工作面往里打","到井底"),
        card("两个洞口往里打","portals","badaling"),
        card("开两口竖井","shafts","badaling"),
        card("到井底","faces","badaling"),
        card("工人用手钻","tools","badaling"),
        card("八达岭隧道凿通","through","badaling"),
      ],sources:[team,tunnel,traction,collection],
    },
    {
      ...local,...crossing,phase:"action",when:"青龙桥 · 人字形折返线",area:"南口来向 / 青龙桥站 / 八达岭隧道",
      heading:"进站、停车、换向，原来在车尾的机车带队出站",
      caption:"火车和道岔为原理示意 · 一列车两端各有一台机车",
      opening:"两条坡道共用一段站内折返线。跟着同一列火车看进站、换向和出站。",
      sites:["qinglong","badaling"],
      spoken:[
        say("跟着一列从南口上山的火车。列车两端各有一台机车，前面拉，后面推。火车从较低的一股道进青龙桥站。"),
        say("到了青龙桥站，先停在超过岔口的站线里。道岔改到通往八达岭的股道。原来在车尾推的机车，这时候改作车头拉。整列车掉换的是行驶方向。"),
        say("车向另一股道驶出。它接着爬坡，进八达岭隧道，再从山的另一侧出去。"),
      ],
      actions:[
        pin(null,"badaling","八达岭 · 老隧道一带"),
        pin(null,"qinglong","青龙桥站 · 折返"),
        card("两端各有一台机车","inbound","qinglong"),
        card("先停在超过岔口","stopped","qinglong"),
        card("原来在车尾推的机车","reversed","qinglong"),
        card("向另一股道驶出","outbound","qinglong"),
        pin("进八达岭隧道","badaling","八达岭隧道 · 出站后进入"),
      ],sources:[switchback,traction,collection,heritage],
    },
    {
      ...local,...axis,phase:"resolution",when:"1905—1909年 · 三段接合",area:"南口 / 岔道城 / 怀来 / 宣化 / 张家口",
      heading:"山里还在打洞，山后已经开工",
      caption:"彩线分三段 · 骡车往来只画方向",
      opening:"拉回全线。修隧道和修山后的线路有一段时间在同时进行。",
      sites:["nankou","chadao","xuanhua","zhangjiakou"],
      spoken:[
        say("把镜头拉远。八达岭的洞还没通时，詹天佑已经打算用骡车经大道先把材料运到山后，让第三段也开工。"),
        say(quote.text,"quote"),
        say("工程人员各管自己的工段。出了岔道城，经怀来和宣化，钢轨逐段铺到张家口。一九零九年七月，最后一段铺轨完成。九月二十四日，全线通车。十月二日，南口又举行了通车典礼。","resolution"),
      ],
      actions:[
        pin(null,"nankou","南口 · 山前"),
        pin(null,"chadao","岔道城 · 山后"),
        route("用骡车经大道",["nankou","chadao"],"运料方向 · 先到山后","jingzhang-shift","工程人员各管","cart"),
        card("让第三段也开工","parallel","chadao"),
        card(quote.text,"close","chadao"),
        {...original(quote,"工程人员各管"),beat:null},
        route("经怀来和宣化",westbound,"向西北铺轨 · 岔道城 → 张家口","jingzhang-west"),
        pin("铺到张家口","zhangjiakou","张家口旧站 · 1909年接轨"),
        card("全线通车","dates","zhangjiakou"),
      ],sources:[plan,collection,team],
    },
    {
      ...local,...axis,phase:"aftermath",when:"1909—1910年 · 通车与留存",area:"丰台 / 南口 / 青龙桥 / 张家口",
      heading:"从验道专车到奖牌，留下的不止一个人的名字",
      caption:"旧线走向以主要站点示意 · 照片可点击放大",
      opening:"全线已通。地图上看得到火车走过的路，旧照片里还能看见修路的人。",
      sites:["liucun","nankou","qinglong","zhangjiakou"],
      spoken:[
        say("火车能从北京越过关沟开往张家口，旅客和货物有了过山的铁路。张家口旧站附近，通车后又有新市场开起来。通车典礼上的照片还拍到验道专车，头等厢后加挂了货车，车厢里的工人跟着学习怎样验收。"),
        say("《京张路工撮影》还留下了青龙桥站和当时的车辆。工地上很多人没有留下姓名，也有人名保存在凭据上。邮传部验收后拨赏银，京张铁路工程人员议定做成一百七十八面纪念奖牌，分发给相关人员。有一张奖牌执照至今保存在詹天佑纪念馆。"),
      ],
      actions:[
        pin(null,"liucun","丰台 · 由此北上"),
        pin(null,"zhangjiakou","张家口 · 京张旧站"),
        route("从北京越过关沟",fullLine,"京张旧线 · 北京 → 张家口","jingzhang-line","通车典礼上的照片","rail",4800),
        pin("拍到验道专车","nankou","南口 · 验道专车"),
        character("车厢里的工人","nankou","铁路工人","worker","随验道专车学习验收","《京张路工撮影》"),
        card("跟着学习怎样验收","inspection","nankou"),
        card("《京张路工撮影》","oldPhoto","qinglong","jingzhang-qinglong-photo"),
        card("一百七十八面","awards","nankou"),
      ],sources:[plan,collection,photos,permit,trade],
    },
    {
      ...local,...axis,map:"today",phase:"aftermath",when:"今日寻迹 · 百年后的同一条走廊",area:"南口 / 青龙桥 / 八达岭 / 北京北 / 张家口",
      heading:"山口还在，旧站还在，两代铁路都经过这片山",
      caption:"旧线和高铁仅比较两端 · 不以新线覆盖旧轨迹",
      opening:"今天仍能找到青龙桥站、老折返线和八达岭的隧道遗存。",
      sites:["nankou","qinglong","badaling","xizhimen","newZhang"],
      spoken:[
        say("回到今天。南口到八达岭的老线路进入文物保护范围。青龙桥的站房和折返线都留了下来，詹天佑也安葬在站旁。","memory"),
        say("二零一九年十二月三十日，京张高铁开通。它从北京北站出发，到的是今天的张家口站。两代铁路经过同一片山，老站保留了当年火车换向爬坡的办法。","memory"),
      ],
      actions:[
        pin(null,"nankou","南口 · 老车站"),
        pin("折返线都留了下来","qinglong","青龙桥 · 老折返线与詹天佑墓"),
        card("站房和折返线","protected","qinglong"),
        pin("从北京北站出发","xizhimen","北京北 · 西直门"),
        pin("今天的张家口站","newZhang","今张家口站 · 高铁","new-line"),
        card("京张高铁开通","modern","newZhang"),
      ],sources:[heritage,highSpeed,westGate],
    },
    {
      ...local,...handoff,phase:"aftermath",when:"下一站 · 回到1907年的绍兴",area:"京张铁路 / 浙江绍兴",
      heading:"从工程旧照走向一张报纸",
      caption:"视线转场 · 与铁路走向无关",
      opening:"放远旧线，沿时间线回看同一时代的浙江。",
      sites:["qinglong","shaoxing"],
      spoken:[
        say("把青龙桥的旧照片留在这一站。时间回到一九零七年，视线沿地图转去浙江绍兴。下一篇，从秋瑾留下的报纸讲起。","memory"),
      ],
      actions:[
        pin(null,"qinglong","青龙桥 · 京张铁路"),
        route("转去浙江绍兴",["qinglong","shaoxing"],"导览向东南 · 青龙桥 → 绍兴","jingzhang-shift","下一篇"),
        pin("浙江绍兴","shaoxing","绍兴 · 下一站"),
      ],sources:[photos,next],
      relatedStories:[link("emotion-horizon-qiu-jin","秋瑾与《中国女报》")],
    },
  ],{eraLabel:"晚清 · 京张铁路",shortLabels:true});
}
