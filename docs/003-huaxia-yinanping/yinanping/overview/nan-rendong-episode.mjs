import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const nanRendongId="emotion-exp-nan-rendong";
export const nanRendongTitle="南仁东和大窝凼 · 落成才是起点";

const proposal=["南仁东等《FAST工程建设进展》· 选址与反射面", "https://www.pmo.cas.cn/xscbw/twxb/xbll/2003_2018/2016_56/2016_57_6/201612/P020161205704772070494.pdf#page=4"];
const museum=["中国科学家博物馆 · 南仁东一行选址、杨朝明带路", "https://mmcs.cast.org.cn/xwz/kxjrl/art/2024/art_afc0e54a47734e148d95db041eed8194.html"];
const survey=["中科院转载《解放日报》· 朱博勤回忆选址和地形图", "https://www.cas.cn/zt/kjzt/fast/mtbd/201609/t20160926_4575921.shtml"];
const journal=["中国科学院 · 2006年确定台址与2007年立项", "https://lssf01.cas.cn/lssf/xwhd/cmsm/200812/t20081226_4508541.html"];
const residents=["同济大学转载《解放日报》· 杨朝明和杨天信走访与搬迁", "https://ggw.tongji.edu.cn/index.php?classid=11603&newsid=9463&t=show"];
const revisit=["中新网 · 2017年原居民回访及杨天信访谈", "https://www.chinanews.com/sh/2017/04-13/8198964.shtml"];
const moveDate=["中国天眼景区 · 首批12户搬迁节点", "https://zgtianyan.com/tianyandashiji/370.html"];
const coord=["国家天文台钱磊、岳友岭 · FAST球面中心测量", "https://fast.bao.ac.cn/static/uploadfiles/FastPaper/The%20ITRF%20coordinates%20of%20the%20spherical%20center%20of%20FAST.pdf#page=1"];
const county=["黔南州 · 平塘县城乡环境综合治理工程图表", "https://www.qiannan.gov.cn/zwgk/zdlygk/sthj/sthjaqjg/202107/P020220529233567513157.pdf#page=9"];
const celebration=["中国科学院转载《光明日报》· 落成仪式原话", "https://www.cas.cn/cm/202212/t20221209_4857647.shtml"];
const obituary=["国家天文台 · 2017年南仁东讣告", "https://nao.cas.cn/news/zh/201709/t20170917_6407601.html"];
const engineers=["《人民日报》· 姜鹏与团队的调试经过", "https://paper.people.com.cn/rmrbwap/html/2022-06/27/nw.D110000renmrb_20220627_1-19.htm"];
const trial=["国家航天局转载《人民日报》· 2019年工艺验收并试开放", "https://www.cnsa.gov.cn/n6758968/n6758974/c6806237/content.html"];
const approval=["中国科学院 · 2020年1月11日通过国家验收", "https://www.cas.cn/zt/kjzt/fast/zxjz/202001/t20200114_4731471.shtml"];
const opening=["中国科学院 · FAST正式开放与科研进展", "https://www.cas.cn/yw/202201/t20220106_4821028.shtml"];
const naming=["国家天文台 · 2018年小行星命名公报", "https://nao.cas.cn/news/zh/201810/t20181018_6407042.html"];
const preceding=["汕尾市纪委监委 · 黄旭华与田墘", "https://swsadmin.shanwei.gov.cn/swjjjc/hlfhsgs/202104/609d786848ef423fb80833a5248b8dd5.shtml"];
const following=["央广网转载中新网 · 海南陵水纪念王伟", "https://gongyi.cnr.cn/list/20180403/t20180403_524185339.shtml"];

const places={
  tianqian:place("广东田墘 · 上一篇",[115.504,22.729],preceding,"沿用上一站原乡约位。跨省箭头只作导览转场。","right"),
  beijing:place("北京 · 选址筹备",[116.407,39.904],survey,"标城市区域。北京到贵州连线只示考察往来的方向。","right"),
  guiyang:place("贵阳 · 省内定位",[106.630,26.647],journal,"贵阳市区给省内方位作参考。","left"),
  county:place("平塘县城",[107.320,25.827],county,"标县城一带。大窝凼位于县城西南。","right"),
  kedu:place("克度镇 · 金星村一带",[106.847,25.710],revisit,"按克度镇镇区与金星村附近约位，安置住家未落确址。","left"),
  fast:{...place("克度镇大窝凼 · FAST",[106.857,25.653],coord,"按望远镜球面中心的公开测量数据定位。施工和步行图均为示意。","right"),precision:"site"},
  lingshui:place("海南陵水 · 下一篇",[110.032,18.507],following,"标县域用于篇间转场，下一篇另说明相关海域。","right"),
};
const common={
  map:"today",segment:0,physical_map:true,prioritizeCityLabels:true,mapLayout:"nan-rendong",
  eraLabel:"当代 · 平塘与中国天眼",contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-nan-rendong.svg?v=1",cellSize:96,columns:3,
    roles:["nan","zhu","yang","son","jiang","peng"],caption:"人物按身份绘制。洼地剖面、反射面和信号波形为原理示意。"},
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"nan-rendong-"+id,bounds,start,compactStart}});
const china=lens("china",[100.7,19.7,121.7,43.6],[111.85,31.2,1],[111.45,31.4,.83]);
const guizhou=lens("guizhou",[104.35,24.2,109.03,28.1],[106.62,26.2,1.02],[106.82,26.34,.86]);
const terrain=["Mapzen / USGS 地形", "https://registry.opendata.aws/terrain-tiles/"];
const local={
  ...lens("local",[106.58,25.48,107.08,25.88],[106.855,25.676,1.05],[106.855,25.745,.83]),
  localRelief:{file:"assets/tour/sources/dawodang-relief.webp",bounds:[106.36,25.31,107.35,26.03]},
  mapAttribution:terrain,caption:"克度镇与大窝凼 · 现代山势",
};
const turn=lens("turn",[101.8,16.9,117.7,28.8],[109.27,22.5,1],[109.2,22.75,.88]);
const localSites=["kedu","fast"];
const inProvince=["guiyang","county","fast"];
const pin=(cue,place,label,owner="fast-site")=>({type:"city-control",cue,place,label,owner});
const site=(cue,label="大窝凼 · 望远镜")=>pin(cue,"fast",label);
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:123});
const panel=(cue,state,place="fast",avoidPlaces=localSites)=>
  ({type:"nan-rendong-visual",cue,state,place,avoidPlaces,locate:false,panelHeight:162});
const route=(cue,path,label,tone="fast-trip",traveler="direction",until)=>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1});

export function nanRendongEpisode(quote){
  return episode(places,[
    {
      ...common,...china,phase:"opening",heading:"从广东转到贵州，他要为望远镜找个地方",
      when:"1994年起 · 北京与贵州",area:"广东田墘 / 北京 / 贵州平塘",sites:["tianqian","beijing","fast"],
      opening:"广东至贵州是导览转场。北京到贵州表示考察往来方向，中途车站和每次行程未详。",
      spoken:[
        say("上一站从广东田墘出发。地图向西北转到贵州。九十年代，北京天文台的南仁东和同行想建一台更大的射电望远镜，先要找一处放得下它的地方。"),
        say("射电望远镜接收的是天体发来的无线电波。接收面积做大，就能更容易听到很弱的信号。一九九四年，南仁东和同事开始去贵州找台址。"),
      ],
      actions:[
        pin(null,"tianqian","广东田墘 · 上一篇","fast-guide"),
        route("向西北转到贵州",["tianqian","fast"],"向西北 · 转到贵州","fast-guide", "direction","先要找一处"),
        site("向西北转到贵州","贵州平塘 · 待考察"),
        pin("北京天文台的南仁东","beijing","北京 · 筹备选址","fast-team"),
        cast("北京天文台的南仁东","beijing","南仁东","nan","北京天文学者","开始去贵州"),
        panel("先要找一处","scale","fast",["tianqian","beijing","fast"]),
        panel("无线电波","radio","fast",["tianqian","beijing","fast"]),
        route("开始去贵州找台址",["beijing","fast"],"向西南 · 赴贵州考察","fast-trip","rail"),
        panel("开始去贵州找台址","travel","fast",["tianqian","beijing","fast"]),
      ],sources:[preceding,survey,museum,proposal],
    },
    {
      ...common,...guizhou,phase:"opening",heading:"先在图上筛，再到山里逐处走",
      when:"1994—2006年 · 选址和复查",area:"贵阳 / 平塘县城 / 克度镇大窝凼",sites:inProvince,
      opening:"贵阳给贵州省内方位作参考。平塘县城和大窝凼分开标示。图中洼地轮廓示意选址方法。",
      spoken:[
        say("把图推近。贵阳在北面，平塘在黔南。大窝凼在平塘县城西南的克度镇，名字最后一个字读荡。这里的山包着一块低地。这样的洼地够大，四周的山又能挡住一部分外来的电波干扰。"),
        say("他们先从卫星图上找山间的洼地，再去实地复查。负责台址工作的朱博勤记得，团队为九十处洼地制作了详细的数字地形图。两千零六年，工程选定了大窝凼。"),
      ],
      actions:[
        pin(null,"guiyang","贵州 · 贵阳","fast-guide"),
        pin("平塘在黔南","county","平塘县城","fast-guide"),
        site("大窝凼在平塘县城西南","克度镇 · 大窝凼"),
        panel("山包着一块低地","basin","fast",inProvince),
        panel("挡住一部分外来的电波","shield","fast",inProvince),
        panel("从卫星图上找","satellite","fast",inProvince),
        cast("负责台址工作的朱博勤","fast","朱博勤","zhu","台址工程人员"),
        panel("九十处洼地","survey","fast",inProvince),
        panel("工程选定了大窝凼","selected","fast",inProvince),
      ],sources:[county,survey,museum,journal,proposal],
    },
    {
      ...common,...local,phase:"action",heading:"图上看不见的路，住在凼里的人知道",
      when:"选址期间 · 大窝凼一带",area:"克度镇 / 大窝凼",sites:localSites,
      opening:"山道画面只示意步行勘察。早期入山、翻过垭口的具体走法未作确址。",
      spoken:[
        say("住在大窝凼的杨朝明和儿子杨天信，给来勘察的人带路。石头之间没现成路，有时得攀着树枝一步步挪。父子俩跟调查队出去，常常一走就是五六个小时。"),
        say("杨朝明记得，南仁东总问当地人，下雨有没有落石，天气平时怎样。山怎么长，可以在图上量；下雨后会发生什么，还得问在这里住过的人。"),
      ],
      actions:[
        site(null,"大窝凼 · 早期入山"),
        pin(null,"kedu","克度镇","fast-guide"),
        cast("杨朝明和儿子杨天信","fast","杨朝明","yang","住在凼里"),
        cast("儿子杨天信","fast","杨天信","son","和父亲带路","杨朝明记得"),
        panel("给来勘察的人带路","guide"),
        panel("攀着树枝一步步挪","climb"),
        cast("南仁东总问当地人","fast","南仁东","nan","问落石和天气"),
        panel("下雨有没有落石","rain"),
      ],sources:[residents,museum,terrain],
    },
    {
      ...common,...local,phase:"action",heading:"台址定了，凼底的十二户人家搬到镇上",
      when:"2007年起 · 从大窝凼到克度镇",area:"大窝凼 / 克度镇金星村",sites:localSites,
      opening:"仅呈现大窝凼内首批搬迁的十二户。连线显示去向，搬家路和各家新旧住址未作确址。",
      spoken:[
        say("台址定下来以后，凼底原有十二户人家要搬。两千零七年，县里启动搬迁，后来这十二户搬到克度镇金星村的金科路一带。杨天信一家也从洼地搬到了镇上。"),
        say("再见到记者时，杨天信说，他和妻子到镇上学做轮胎生意。两千零一十七年，搬迁户代表又回到大窝凼，工程副经理彭勃给他们讲起建在旧地上的望远镜。"),
      ],
      actions:[
        site(null,"大窝凼 · 原来的住地"),
        panel("十二户人家要搬","homes"),
        pin("搬到克度镇金星村","kedu","克度镇 · 金星村","fast-town"),
        route("搬到克度镇金星村",["fast","kedu"],"往北 · 搬到克度镇","fast-town","direction","又回到大窝凼"),
        panel("杨天信一家也从洼地搬到了镇上","move","kedu"),
        cast("杨天信说","kedu","杨天信","son","和妻子做生意","搬迁户代表又回到"),
        panel("学做轮胎生意","shop","kedu"),
        route("又回到大窝凼",["kedu","fast"],"往南 · 搬迁户回访","fast-return"),
        cast("工程副经理彭勃","fast","彭勃","peng","向原居民讲解"),
        panel("讲起建在旧地上的望远镜","revisit"),
      ],sources:[moveDate,residents,revisit,journal,terrain],
    },
    {
      ...common,...local,phase:"resolution",heading:"反射面铺满洼地，南仁东却说才到起点",
      when:"2011—2016年 · 开工到落成",area:"大窝凼 · FAST台址",sites:localSites,
      opening:"2011年开工，2016年9月25日落成启用。剖面示意信号如何从反射面汇到接收舱。",
      spoken:[
        say("回到施工现场。两千零一十一年，工程开工。施工队先整理洼地，再沿边架起一圈支撑。在钢索网挂好以后，施工人员把一块块反射面板装上去。","resolution"),
        say("这些面板把天上的无线电波反射到上方的接收舱。两千零一十六年九月二十五日，望远镜落成。那天，南仁东在现场对团队说：","resolution"),
        say(quote.text,"quote"),
      ],
      actions:[
        site(null),
        panel("工程开工","start"),
        panel("架起一圈支撑","ring"),
        panel("把一块块反射面板装上去","panels"),
        panel("反射到上方的接收舱","receiver"),
        cast("南仁东在现场","fast","南仁东","nan","工程首席科学家"),
        panel("望远镜落成","ceremony"),
        {type:"float",voice:true,cueKind:"quote",cue:quote.text},
      ],sources:[proposal,celebration,approval,terrain],
    },
    {
      ...common,...local,phase:"aftermath",heading:"建成以后，姜鹏和同事还得让它观测稳定",
      when:"2016—2020年 · 调试、观测、验收",area:"大窝凼 · 天眼工作现场",sites:localSites,
      opening:"波形是示意。2016年落成、2017年早期观测、2019年试开放、2020年通过国家验收。",
      spoken:[
        say("落成后，姜鹏和同事继续调试。望远镜朝向天上的目标时，接收舱也要跟上，才能一直收到信号。两千零一十七年八月二十七日，设备第一次稳定接收到跟踪目标的射电信号。","memory"),
        say("那年九月十五日，南仁东因病去世。留下来的团队接着做试观测。两千零一十九年先向国内研究者试开放，直到两千零二十年一月十一日，望远镜才通过国家验收，正式运行。","memory"),
      ],
      actions:[
        site(null,"大窝凼 · 调试现场"),
        cast("姜鹏和同事","fast","姜鹏","jiang","参加建设与调试"),
        panel("接收舱也要跟上","tracking"),
        panel("稳定接收到跟踪目标","signal"),
        panel("南仁东因病去世","loss"),
        panel("向国内研究者试开放","trial"),
        panel("通过国家验收","approved"),
      ],sources:[engineers,obituary,trial,approval,opening,terrain],
    },
    {
      ...common,...turn,phase:"aftermath",heading:"台址留在大窝凼，下一篇到海南外海",
      when:"2018年纪念 / 下一篇回到2001年",area:"贵州平塘 / 海南陵水",sites:["fast","lingshui"],
      opening:"纪念画面的小行星与望远镜的观测成果分开呈现。到海南的箭头只作导览转场。",
      spoken:[
        say("两千零一十八年，国际天文学联合会批准，把编号七九六九四的小行星命名为南仁东星。贵州的这台望远镜，也由后来的人继续用来观测。","memory"),
        say("接下来从大窝凼往南，到海南陵水。时间拨回两千零一年，来看另一段在海上等待消息的搜寻。","memory"),
      ],
      actions:[
        site(null,"平塘大窝凼 · 天眼"),
        panel("命名为南仁东星","star","fast",["fast","lingshui"]),
        panel("继续用来观测","ongoing","fast",["fast","lingshui"]),
        route("从大窝凼往南",["fast","lingshui"],"向南 · 转到海南陵水","fast-guide"),
        pin("到海南陵水","lingshui","海南陵水 · 下一篇","fast-guide"),
        panel("等待消息的搜寻","next","lingshui",["fast","lingshui"]),
      ],sources:[naming,opening,following],
      relatedStories:[link("emotion-modern-wang-wei","王伟与海上搜寻")],
    },
  ]);
}
