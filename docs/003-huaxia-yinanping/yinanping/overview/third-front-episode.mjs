import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const thirdFrontId="emotion-sent-third-front";
export const thirdFrontTitle="先在山里安一处床";

const campus=["洪江市人民政府 · 安江农校纪念园","https://www.hjs.gov.cn/hjs/c106462/202501/a259e78c3fac4a0fb5f4238220599e4c.shtml"];
const decision=["财政部刊载 · 攀枝花的三线决策与建设初期的生活设施","https://www.mof.gov.cn/zhengwuxinxi/xinwenlianbo/sichuancaizhengxinxilianbo/201202/t20120228_631199.htm"];
const layout=["国家发改委 · 三线布局与老厂支援新基地","https://www.ndrc.gov.cn/xwdt/gdzt/cl70zn/201909/t20190930_1197743_ext.html"];
const traffic=["攀枝花中国三线建设博物馆 · 川滇公路运输与成昆铁路","https://pzhsxjs.museum.chaoxing.com/info/2515.jspx"];
const roads=["四川省地方志 · 三线交通与建材供应","https://www.scsqw.cn/upload/main/contentmanage/article/file/201703061929037649.pdf#page=54"];
const steelWorkers=["攀枝花中国三线建设博物馆 · 鞍钢分批调来工人和干部","https://pzhsxjs.museum.chaoxing.com/info/2348.jspx"];
const zhao=["攀枝花中国三线建设博物馆 · 来自鞍钢的赵忠玉","https://pzhsxjs.museum.chaoxing.com/info/2472.jspx"];
const workers=["《攀枝花：钢铁之花向阳开》· 黄凌云与林维辅回忆","https://www.ahjzu.edu.cn/jsxh/2021/0628/c12883a170579/page.htm"];
const cement=["国务院参事室 · 蒋明麟回忆设计渡口水泥厂","https://www.counsellor.gov.cn/2021-06/06/c_1211189187.htm"];
const terraces=["《中国城市报》· 弄弄坪厂区依山分层布局","https://paper.people.com.cn/zgcsb/pc/content/202604/06/content_30149676.html"];
const iron=["《人民日报海外版》· 一号高炉出铁、纪念铁及弄弄坪","https://paper.people.com.cn/rmrbhwb/html/2021-01/04/content_2027073.htm"];
const production=["人民网转引《四川日报》 · 出铁、出钢与轧钢试生产","https://cpc.people.com.cn/n1/2019/1029/c372155-31426512.html"];
const exhibit=["中国数字科技馆 · 岩心与干打垒工具展陈","https://www.cdstm.cn/gallery/gktx/art/2023/art_40d9b286c8314b2f9c02a91f70045229.html"];
const family=["攀钢集团总医院 · 张恒分享祖辈建设经历","https://pgjtzyy.umcare.cn/c/2021-05-27/707855.shtml"];

const places={
  anjiang:place("湖南安江 · 上一篇",[110.140,27.331],campus,"沿用安江农校一带。连接线表示导览切换。","right"),
  panzhihua:place("攀枝花 · 川滇交界",[101.719,26.582],decision,"以城区代表当年分散在金沙江两岸的建设区域。初建时设攀枝花特区，1965年改称渡口。","left"),
  shanghai:place("上海 · 东部工业城市之一",[121.474,31.230],layout,"用于说明工业布局，选取一处城市作为参照。","right"),
  jiuquan:place("甘肃酒泉 · 西北建设布点",[98.494,39.733],decision,"标当时与攀枝花并提的酒泉钢铁建设项目所在地区。","right"),
  anshan:place("辽宁鞍山 · 鞍钢",[122.993,41.107],steelWorkers,"城市约位。分批调派人员，箭头表示来向。","left"),
  chengdu:place("成都 · 北线公路运料",[104.066,30.572],traffic,"标车队运输的城市端点，线条只示走向。","right"),
  kunming:place("昆明 · 南线公路运料",[102.713,25.045],traffic,"标车队运输的城市端点，线条只示走向。","right"),
  nongnongping:place("弄弄坪 · 攀钢主体厂区",[101.699,26.568],terraces,"金沙江北岸的厂区约域。工序画面示意，厂房和高炉未逐一定位。","left"),
  jinsha:place("金沙江 · 攀枝花段",[101.73,26.546],iron,"厂区南侧沿江一带。定位至河段。","right"),
  ore:place("攀枝花铁矿 · 兰尖一带",[101.748,26.614],terraces,"城区东北、兰尖社区和铁矿一带。只标矿区约域。","right"),
};
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:"third-front-"+id,bounds,start,compactStart}});
const bridge=camera("bridge",[99,23.2,113.6,32.8],[105.8,27.8,.96],[105.9,28.1,.86]);
const national=camera("national",[89.5,17.1,132,46.4],[109.7,31.2,.96],[109.9,32.6,.86]);
const transport=camera("transport",[97.5,21.6,108.25,33.35],[102.63,28.1,.95],[102.42,28.35,.86]);
const valley=camera("valley",[101.525,26.398,101.92,26.745],[101.728,26.565,.95],[101.736,26.599,.84]);
const common={
  map:"today",segment:0,mapLayout:"third-front",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"当代 · 三线建设",contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-third-front.svg?v=1",cellSize:96,columns:4,
    roles:["zhao","huang","jiang","lin"],
    caption:"人物、早期住房和施工布置为示意。城市和厂矿取约域，路线只示方向。"},
};
const pin=(cue,place,label,owner="third-works")=>({type:"city-control",cue,place,label,owner});
const scene=(cue,state,place,avoidPlaces)=>({type:"third-front-visual",cue,state,place,locate:false,panelHeight:159,avoidPlaces});
const route=(cue,path,direction,traveler="party",tone="third-travel")=>({
  ...arrow(cue,path,direction,tone,traveler),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,
});
const cast=(cue,place,name,role,detail)=>({...character(cue,place,name,role,detail),slot:role,compact:true,cardWidth:124});
const pzh=cue=>pin(cue,"panzhihua","攀枝花 · 川滇交界");
const site=cue=>pin(cue,"nongnongping","弄弄坪 · 攀钢主厂区");
const river=cue=>pin(cue,"jinsha","金沙江 · 厂区南侧","third-water");
const riverTrace=cue=>({type:"river-feature",cue,place:"jinsha",river:"Jinsha",bounds:[101.544,26.435,101.917,26.654],label:false});

export function thirdFrontEpisode(){
  return episode(places,[
    {
      ...common,...bridge,phase:"opening",heading:"从安江向西，到川滇交界的金沙江边",
      when:"1964年 · 启动三线建设",area:"湖南安江 / 四川攀枝花",
      opening:"安江与攀枝花的连线表示导览转场。下方河谷示意攀枝花的位置。",sites:["anjiang","panzhihua"],
      spoken:[
        say("袁隆平的故事停在湖南安江。地图往西，还是一九六四年，我们到四川和云南交界的攀枝花。这里山高谷深，金沙江从山间穿过。"),
      ],
      actions:[
        pin(null,"anjiang","安江 · 上一篇","third-neutral"),
        route("地图往西",["anjiang","panzhihua"],"向西到川滇交界 · 导览转场","direction"),
        pzh("攀枝花"),scene("金沙江从山间穿过","valley","panzhihua",["anjiang","panzhihua"]),
      ],sources:[campus,iron],
    },
    {
      ...common,...national,phase:"opening",heading:"三线建设，把一批工业和交通项目放到内陆",
      when:"1964年 · 调整工业布局",area:"东部沿海 / 西北 / 西南",
      opening:"标出部分工业城市与三线建设布局中的项目位置。",sites:["shanghai","jiuquan","panzhihua"],
      spoken:[
        say("那几年，国际形势紧张。国家担心一旦打仗，集中在沿海一带的工厂难以维持生产，于是决定在中西部内陆建一批工业和交通基地。这就是三线建设。"),
      ],
      actions:[
        pin("集中在沿海一带","shanghai","上海 · 东部工业参照","third-neutral"),
        scene("集中在沿海一带","coast","shanghai",["shanghai","jiuquan","panzhihua"]),
        pin("在中西部内陆","jiuquan","酒泉 · 西北建设布点","third-ore"),
        pzh("在中西部内陆"),
        scene("在中西部内陆","inland","panzhihua",["shanghai","jiuquan","panzhihua"]),
      ],sources:[decision,layout],
    },
    {
      ...common,...valley,phase:"opening",heading:"矿在山里，厂址在金沙江北岸",
      when:"1964—1965年 · 勘察和定址",area:"攀枝花铁矿 / 金沙江 / 弄弄坪",
      opening:"这里标出厂区、矿区和沿江河段的相对位置。剖面用于说明选址。",sites:["ore","jinsha","nongnongping"],
      spoken:[
        say("钢铁基地为什么选这里？攀西山里早已探出大铁矿，附近还有煤，生产用水可以从金沙江取。厂子放在内陆，矿石也不用从很远的地方运来。"),
        say("主厂区选在江北的弄弄坪。三面是山，一面临江。可江边几乎找不到成片的平地，成昆铁路也还没通。料怎么运进来，厂房怎么放下，都是开工前就要解决的问题。"),
      ],
      actions:[
        pin("大铁矿","ore","兰尖一带 · 攀枝花铁矿","third-ore"),
        scene("大铁矿","ore","ore",["ore","nongnongping","jinsha"]),
        river("从金沙江取"),riverTrace("从金沙江取"),scene("从金沙江取","water","jinsha",["ore","nongnongping","jinsha"]),
        site("江北的弄弄坪"),scene("三面是山","slope","nongnongping",["ore","nongnongping","jinsha"]),
        scene("成昆铁路也还没通","blocked","nongnongping",["ore","nongnongping","jinsha"]),
      ],sources:[traffic,exhibit,terraces,iron],
    },
    {
      ...common,...national,phase:"action",heading:"从鞍钢到攀枝花，老厂分批调人",
      when:"1965年起 · 调配建设力量",area:"辽宁鞍山 / 四川攀枝花",
      opening:"从东北向西南的箭头表示人员调入方向。上海仅作东部工业城市参照。",sites:["anshan","panzhihua","shanghai"],
      spoken:[
        say("一九六五年，来自各地的设计、施工和厂矿人员陆续进山。鞍钢在东北，接下支援新钢厂的任务，分批调来干部和工人，还帮新厂培训工人。"),
        say("赵忠玉就是从鞍钢来的。三线建设博物馆记下，他是坐卡车进攀枝花的。要把人和物资一批批送到这个山谷，先得让公路上的车跑起来。"),
      ],
      actions:[
        pzh(null),pin(null,"shanghai","上海 · 东部工业参照","third-neutral"),
        pin("鞍钢在东北","anshan","辽宁鞍山 · 鞍钢","third-ore"),
        route("分批调来",["anshan","panzhihua"],"东北 → 西南 · 鞍钢分批支援"),
        scene("还帮新厂培训","workers","panzhihua",["anshan","panzhihua"]),
        cast("赵忠玉","panzhihua","赵忠玉","zhao","来自东北鞍钢"),
        scene("坐卡车进攀枝花","arrival","panzhihua",["anshan","panzhihua"]),
      ],sources:[layout,steelWorkers,zhao],
    },
    {
      ...common,...transport,phase:"action",heading:"成昆线尚未贯通，成都和昆明两头进车",
      when:"1965年起 · 川滇公路运输",area:"成都 / 攀枝花 / 昆明",
      opening:"两条虚线示意公路运输来向。沿途经过的站点和路段未作复原。",sites:["chengdu","panzhihua","kunming"],
      spoken:[
        say("铁路没通的几年，送进山的材料和生活用品靠汽车接力。一九六五年，交通部门从北京、辽宁等地抽调人和车，专门跑这两路。"),
        say("北线从成都向南，南线从昆明向北，两头都往攀枝花送。设备、建材，还有开工以后天天要用的生活物资，就这样一趟趟进山。"),
      ],
      actions:[
        pzh(null),scene("靠汽车接力","supply","panzhihua",["chengdu","panzhihua","kunming"]),
        pin("北线从成都","chengdu","成都 · 北线来向","third-ore"),
        route("北线从成都向南",["chengdu","panzhihua"],"向南 · 成都公路运料","truck"),
        scene("北线从成都向南","north","panzhihua",["chengdu","panzhihua","kunming"]),
        pin("南线从昆明","kunming","昆明 · 南线来向","third-ore"),
        route("南线从昆明向北",["kunming","panzhihua"],"向北 · 昆明公路运料","truck","third-water"),
        scene("南线从昆明向北","both","panzhihua",["chengdu","panzhihua","kunming"]),
      ],sources:[traffic,roads],
    },
    {
      ...common,...valley,phase:"action",heading:"先搭工棚，在通铺上挤一晚",
      when:"建设初期 · 渡口水泥厂",area:"渡口市 / 金沙江",
      opening:"人物标在渡口建设区。草棚、通铺和住房按当事人回忆做示意。",sites:["panzhihua","jinsha"],
      spoken:[
        say("早期工程先顾修路、通水和供电。水泥厂职工黄凌云回忆，她那时住在席棚里，十几个女工挤一张通铺。翻个身，脚就伸到了别人的铺盖里。"),
        say("有人在金沙江洗澡。工棚住久了，住房才一点点有了改善。黄凌云后来搬进了干打垒，就是把土夯实做墙的房子，总算能在山里安下一处床。"),
      ],
      actions:[
        pzh(null),scene("修路、通水和供电","utilities","panzhihua",["panzhihua","jinsha"]),
        cast("黄凌云","panzhihua","黄凌云","huang","渡口水泥厂职工"),
        scene("住在席棚里","shed","panzhihua",["panzhihua","jinsha"]),
        scene("挤一张通铺","bunks","panzhihua",["panzhihua","jinsha"]),
        river("在金沙江洗澡"),riverTrace("在金沙江洗澡"),scene("在金沙江洗澡","washing","jinsha",["panzhihua","jinsha"]),
        scene("把土夯实做墙","housing","panzhihua",["panzhihua","jinsha"]),
      ],sources:[decision,workers,exhibit],
    },
    {
      ...common,...valley,phase:"action",heading:"席棚里画图，把山坡修成一层层台地",
      when:"1965年起 · 水泥厂和弄弄坪同步建设",area:"渡口 / 弄弄坪 / 金沙江",
      opening:"动画用剖面表达厂区分层。水泥厂人员标在渡口建设区。弄弄坪单独标出攀钢主厂区。",sites:["panzhihua","nongnongping","jinsha"],
      spoken:[
        say("盖厂要先有水泥。蒋明麟一九六五年受派来参加渡口水泥厂建设。他回忆，自己先翻译引进设备的图纸，接着做设计，最后去了施工现场。"),
        say("弄弄坪的设计人员把主厂区分成一层层台地。建设者把斜坡开平，让一组厂房挨着另一组厂房，沿山势排开。等矿山、焦化、运输和供电陆续接上，高炉才具备投产条件。"),
      ],
      actions:[
        pzh(null),river(null),riverTrace(null),
        cast("蒋明麟","panzhihua","蒋明麟","jiang","水泥厂设计与驻场"),
        scene("翻译引进设备的图纸","plans","panzhihua",["panzhihua","nongnongping","jinsha"]),
        scene("去了施工现场","cement","panzhihua",["panzhihua","nongnongping","jinsha"]),
        site("弄弄坪的设计人员"),scene("一层层台地","cut","nongnongping",["panzhihua","nongnongping","jinsha"]),
        scene("沿山势排开","build","nongnongping",["panzhihua","nongnongping","jinsha"]),
        scene("陆续接上","linked","nongnongping",["panzhihua","nongnongping","jinsha"]),
      ],sources:[cement,workers,terraces,traffic],
    },
    {
      ...common,...valley,phase:"resolution",heading:"先出铁，再出钢，最后轧成钢材",
      when:"1970—1974年 · 钢铁生产陆续接通",area:"弄弄坪 · 攀钢主厂区",
      opening:"第一炉铁水与七一庆祝分列。生产流程与设施形态为示意。",sites:["nongnongping","jinsha"],
      spoken:[
        say("一九七零年六月二十九日，一号高炉出了第一炉铁水。七月一日，渡口庆祝攀钢出铁，成昆铁路也在这时通车。前几年靠汽车送进山的建设物资，如今有了铁路来运。","resolution"),
        say("铁水出来以后，还要炼成钢、轧成钢材。一九七一年试炼出第一炉钢，一九七四年轧钢试车成功，钢铁基地的一期工程这才基本建成。","resolution"),
      ],
      actions:[
        site(null),river(null),riverTrace(null),
        scene("第一炉铁水","iron","nongnongping",["nongnongping","jinsha"]),
        scene("渡口庆祝","july","nongnongping",["nongnongping","jinsha"]),
        scene("成昆铁路也在这时通车","rail","nongnongping",["nongnongping","jinsha"]),
        scene("试炼出第一炉钢","steel","nongnongping",["nongnongping","jinsha"]),
        scene("轧钢试车成功","rolling","nongnongping",["nongnongping","jinsha"]),
      ],sources:[iron,production,traffic],
    },
    {
      ...common,...valley,phase:"aftermath",heading:"厂开起来以后，还有一家人的日子",
      when:"1970年代以后 · 从渡口到攀枝花",area:"金沙江两岸 / 攀枝花城区",
      opening:"住房和馆藏图为示意。林维辅一家只标所在城市。",sites:["panzhihua","nongnongping"],
      spoken:[
        say("高炉投产后，更多职工家属迁了进来。住房和学校还要一点点补上。林维辅记得，一九七零年代初，他们三代人住在一间宿舍里，和别人共用厨房和厕所。到了八十年代中期，一家人才搬进宽敞些的楼房。","memory"),
        say("渡口市后来改名攀枝花。今天的三线建设博物馆里，既摆着勘探取出的岩心，也摆着当年夯土做墙的工具。黄凌云记得的那张通铺，也让人记住，厂房立起来以前，进山的人得先找到一处睡觉的地方。","memory"),
      ],
      actions:[
        site(null),pzh(null),cast("林维辅","panzhihua","林维辅","lin","回忆一家三代的住房"),
        scene("三代人住在一间宿舍","family","panzhihua",["panzhihua","nongnongping"]),
        scene("宽敞些的楼房","apartments","panzhihua",["panzhihua","nongnongping"]),
        scene("勘探取出的岩心","museum","panzhihua",["panzhihua","nongnongping"]),
        scene("那张通铺","memory","panzhihua",["panzhihua","nongnongping"]),
      ],
      relatedStories:[link("emotion-modern-guo-yonghuai","郭永怀")],sources:[decision,workers,exhibit,family,iron],
    },
  ]);
}
