import {arrow,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {pacificAtlas,railAtlas,bayAtlas} from "./chinese-exclusion-atlas.mjs";

export const chineseExclusionId="emotion-v4-chinese-exclusion";
export const chineseExclusionTitle="出海做工的华人";

const famine=["《铁泪图》与苏州桃花坞刊印","https://visualizingcultures.mit.edu/tears_from_iron/tfi_essay01.html"];
const hongKong=["Jack Hang-tat Leong · 斯坦福大学华工研究项目所收香港港口研究","https://chineserailroadworkers.stanford.edu/wp-content/uploads/2019/04/Leong-Jack-Hong-Kong-Connection.pdf#page=3"];
const treaty=["香港律政司 · 1842年《南京条约》与香港岛","https://www.doj.gov.hk/en/publications/pdf/basiclaw/basic22_3.pdf#page=3"];
const rail=["斯坦福大学 · 华工与横贯铁路地理导览","https://chineserailroadworkers.stanford.edu/virtual/index.html"];
const strike=["美国国会图书馆 · 1867年内华达山脉华工罢工","https://guides.loc.gov/this-month-in-business-history/june/sierra-strike"];
const spike=["美国国家公园管理局 · 华工与中央太平洋铁路","https://www.nps.gov/gosp/learn/historyculture/chinese-labor-and-the-iron-road.htm"];
const law=["美国国家档案馆 · 1882年《排华法案》原件、全文与沿革","https://www.archives.gov/milestone-documents/chinese-exclusion-act"];
const politics=["美国国务院历史办公室 · 华工移民与排华政策的背景","https://history.state.gov/milestones/1866-1898/chinese-immigration"];
const caseFile=["美国最高法院判决原文 · Chae Chan Ping v. United States（1889）","https://supreme.justia.com/cases/federal/us/130/581/"];
const caseOpinion=["美国官方《最高法院判例汇编》· 后案追述1888年拒准登陆及原判","https://www.govinfo.gov/content/pkg/USREPORTS-149/pdf/USREPORTS-149-698.pdf#page=24"];
const federalCenter="https://www.fjc.gov/sites/default/files/trials/exclusion.pdf";
const permit=["美国联邦司法中心 · Chae Chan Ping 返美证书影",federalCenter+"#page=49"];
const inquiry=["美国联邦司法中心 · Lee Poy 女士的口岸问询案卷",federalCenter+"#page=51"];
const files=["美国国家档案馆 · 华裔移民与排华档案检索指引","https://www.archives.gov/research/chinese-americans/guide"];
const angel=["加州州立公园 · 天使岛移民站及营房诗壁","https://parks.ca.gov/?page_id=1309"];
const next=["文化和旅游部 · 广西凭祥友谊关与1885年镇南关战事","https://zhuanti.mct.gov.cn/guangxi_detail/354.html"];
const coastlines=["Natural Earth · 公有领域现代陆地轮廓","https://www.naturalearthdata.com/about/terms-of-use/"];

const places={
  taohuawu:place("苏州桃花坞 · 接《铁泪图》篇",[120.618,31.323],famine,"与上篇共用刊地约位。向南连线只是导览转场。","above"),
  taishan:place("新宁 · 今广东台山",[112.794,22.254],hongKong,"取今台山城区一带表示新宁，移民来自不同乡村。","below"),
  kaiping:place("开平 · 珠江口以西侨乡",[112.699,22.378],hongKong,"以今开平市区一带作方位参照。","above"),
  hongkong:place("香港 · 赴美船只出港地",[114.169,22.285],hongKong,"以维多利亚港一带示出海港口，没有复原具体码头。","right"),
  sanfrancisco:place("旧金山 · 美国太平洋口岸",[-122.399,37.795],caseFile,"以旧金山港口一带标登陆或受查验地点。","below"),
  sacramento:place("萨克拉门托 · 铁路西端起点",[-121.505,38.585],rail,"标示旧城与早期铁路起点一带。"),
  summit:place("唐纳山口 · 山岭隧道工地",[-120.328,39.314],strike,"以山口和顶峰隧道一带标工区，罢工沿线涉及多个营地。"),
  reno:place("里诺 · 山脉以东铁路节点",[-119.814,39.529],rail,"方向节点，没有复原旧道具体弯道。"),
  promontory:place("普罗蒙特里峰 · 1869年铁路接轨地",[-112.547,41.617],spike,"以今犹他州金钉国家历史公园接轨遗址附近定位。"),
  angel:place("天使岛 · 1910年启用的移民站",[-122.429,37.869],angel,"标旧移民站所在岛湾北侧一带，与旧金山市区分开。"),
  zhennan:place("镇南关 · 今广西凭祥友谊关",[106.717,21.974],next,"下一篇1885年战事的起点，标今关楼一带。","left"),
};

const base={map:"qing",segment:0,mapLayout:"chinese-exclusion",prioritizeCityLabels:true};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:chineseExclusionId+"-"+id,bounds,start,compactStart}});
const coast=lens("coast",[104.0,18.8,126.4,36.1],[115.02,27.1,1],[115.7,27.72,.93]);
const delta=lens("delta",[110.87,20.76,115.85,24.65],[113.45,22.82,1],[113.55,22.85,.92]);
const south=lens("south",[102.4,17.9,118.8,28.6],[110.65,23,1],[110.55,23.45,.92]);
const pacificNote="太平洋小图取现代海岸 · 只示跨洋方向";
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const panel=(cue,state,place="sanfrancisco",material)=>({type:"chinese-exclusion-visual",cue,state,place,locate:false,
  panelHeight:material?177:153,...(material&&{material})});
const close=cue=>({type:"chinese-exclusion-visual",cue,state:"close"});
const route=(cue,path,direction,tone,traveler,until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3700,travelerCount:1,
});
const label=(place,name,dx,dy,anchor)=>({place,name,dx,dy,anchor});
const journey=(cue,from,to,title,options={})=>({
  type:"journey-inset",cue,from,to,title,expanded:true,traveler:"transport",travelerCount:1,travelMs:4500,...options,
});
const closeInset=cue=>({type:"journey-inset-close",cue});
const pacificLabels=[label("hongkong","香港",6,17,"start"),label("sanfrancisco","旧金山",3,16,"end")];
const pacificPoints=["hongkong",[146,29],[176,36],[209,39],"sanfrancisco"];
const railLabels=[
  label("sanfrancisco","旧金山",-5,17,"end"),label("sacramento","萨克拉门托",6,23,"start"),
  label("summit","唐纳山口",9,-10,"start"),label("promontory","普罗蒙特里峰",-5,17,"end"),
];

export function chineseExclusionEpisode(){
  return episode(places,[
    {
      ...base,...coast,phase:"opening",when:"19世纪50年代起 · 从苏州转到珠江口",area:"苏州桃花坞 / 广东侨乡 / 香港",
      heading:"上篇是一册图出了海，这一篇跟着出海的人走",
      caption:"清代底图取1820年例 · 香港岛1842年割让，灰线为导览方向",
      opening:"先认清新宁、开平和香港的位置，再从珠江口出海。",
      sites:["taohuawu","taishan","kaiping","hongkong"],
      spoken:[
        say("上一站在苏州桃花坞，一册灾荒图传到了英国。这回把时间往前拨，看珠江口。十九世纪五十年代起，已经有人从这里登船，越过太平洋去加州找活儿。","context"),
        say("后来修铁路的华工，许多来自珠江口西边的乡县。开平在这里，开平南面还有新宁，就是今天的台山。《南京条约》后，香港岛已割给英国。香港是许多人出海前的最后一站。"),
      ],
      actions:[
        pin(null,"taohuawu","桃花坞 · 接《铁泪图》"),
        route("看珠江口",["taohuawu","hongkong"],"镜头向南 · 苏州 → 珠江口","exclusion-shift","direction","开平在这里"),
        pin("开平在这里","kaiping","开平 · 侨乡"),
        pin("南面还有新宁","taishan","新宁（今台山）"),
        pin("香港岛已割给英国","hongkong","香港岛 · 1842年割让","britain"),
        pin("香港是许多人","hongkong","香港 · 出海港口","britain"),
      ],sources:[famine,hongKong,rail,treaty],
    },
    {
      ...base,...delta,phase:"action",when:"19世纪50—60年代 · 从珠江口到加州",area:"新宁、开平 / 香港 / 美国旧金山",insetAtlas:pacificAtlas,
      heading:"从家乡到香港，再向东横过太平洋",
      caption:pacificNote,
      sites:["kaiping","taishan","hongkong","sanfrancisco"],
      spoken:[
        say("从开平、新宁一带向东，先到香港。家乡到港口会走不同的水路，过洋以后才是旧金山，因此地图只标这几处有记载的节点。"),
        say("船从香港往东越过太平洋。到美国的人里，有的原先去矿区找工；铁路公司缺人后，也有工人转去铺路，还有人专程被招去修铁路。"),
      ],
      actions:[
        pin(null,"kaiping","开平"),
        pin(null,"taishan","新宁（今台山）"),
        route("先到香港",["kaiping","hongkong"],"大致往东 · 珠江口 → 香港","exclusion-travel","boat","船从香港"),
        pin("先到香港","hongkong","香港 · 出海","britain"),
        journey("船从香港","hongkong","sanfrancisco","向东跨太平洋 · 香港 → 旧金山",{
          points:pacificPoints,labels:pacificLabels,caption:"海路大致示意 · 不复原具体船迹",tone:"exclusion-travel",
        }),
      ],sources:[hongKong,rail,coastlines],
    },
    {
      ...base,...delta,phase:"action",when:"1860年代 · 加州的矿区和铁路",area:"旧金山 / 萨克拉门托 / 唐纳山口 / 犹他",insetAtlas:railAtlas,
      heading:"从旧金山再向内陆，铁轨要穿过大山",
      caption:"加州到犹他 · 小图连铁路节点，非线路复原",
      sites:["sanfrancisco","sacramento","summit","reno","promontory"],
      spoken:[
        say("到了旧金山，有受雇修路的人换船去内陆的萨克拉门托。中央太平洋铁路从那里往东铺，很快就到内华达山脉的山里。"),
        say("到了唐纳山口一带，工人要开隧道、筑路基。有的人挖岩石，有的人搬石料、铺枕木。工地会遇到风雪和塌雪，有人就死在山里。"),
        say("一八六九年五月，两段铁路在犹他的普罗蒙特里峰接上。美国国家公园的记录里，华工也在最后一段铁轨旁参与施工。"),
      ],
      actions:[
        journey(null,"sanfrancisco","sacramento","从湾口到内陆 · 旧金山 → 萨克拉门托",{
          traveler:"boat",labels:railLabels.slice(0,2),caption:"赴工地的移运方向示意",
        }),
        journey("往东铺","sacramento","summit","铁路向东 · 从萨克拉门托到山口",{
          traveler:"rail",tone:"exclusion-rail",labels:railLabels.slice(1,3),caption:"工地节点 · 铁轨不按旧道逐段复原",
        }),
        journey("犹他的普罗蒙特里峰","summit","promontory","1869年 · 两段铁路在犹他会合",{
          traveler:"rail",tone:"exclusion-rail",points:["summit","reno","promontory"],labels:railLabels.slice(2),
          caption:"唐纳山口 → 犹他 · 显示大致方向",
        }),
      ],sources:[rail,spike,strike,coastlines],
    },
    {
      ...base,...delta,phase:"action",when:"回看1867年6月 · 山区工地罢工",area:"加州内华达山脉 / 唐纳山口一带",insetAtlas:railAtlas,
      heading:"同一段铁路上，华工要求提高工钱",
      caption:"先找山口附近的工区，再看工人提出的条件",
      sites:["sacramento","summit"],
      spoken:[
        say("把时间拨回接轨之前。一八六七年六月，山岭隧道附近的华工停工。他们要求涨工钱、缩短工时，隧道里的班也要短些。"),
        say("铁路公司没有同意这些要求。工人后来复工。能找到的记录写了停工和诉求，留下姓名和话语的华工却很少。"),
      ],
      actions:[
        journey(null,"sacramento","summit","1867年 · 山岭隧道工地停工",{
          connect:false,labels:railLabels.slice(1,3),caption:"标山口一带 · 罢工涉及沿途不止一处营地",
        }),
        closeInset("他们要求涨工钱"),
        panel("他们要求涨工钱","demands"),
        panel("工人后来复工","backToWork"),
      ],sources:[rail,strike,coastlines],
    },
    {
      ...base,...delta,phase:"action",when:"1882年5月6日 · 美国签署排华法案",area:"香港出海方向 / 美国旧金山口岸",
      heading:"能不能登岸，要看纸上写的身份",
      caption:"1882年法案与后来法规分开 · 本幕看原法",
      sites:["hongkong","sanfrancisco"],
      spoken:[
        say("到了十九世纪七十年代，美国经济不景气。西部一些政治人物和劳工组织把就业困境归咎于华工，排华运动进一步扩大。"),
        say("一八八二年五月六日，美国签署《排华法案》，规定签署九十天后，暂停新来的华工入境，期限到签署满十年为止。商人、学生、教师等仍可依规定证明身份申请入境。"),
        say("已经在美国的华工，符合条件的，离开前可领返美证。证上会记姓名、年龄、职业和外貌特征。回乡以后能不能再进港，要拿纸去证明自己是谁。"),
      ],
      actions:[
        pin(null,"hongkong","香港 · 出海方向"),
        panel("排华运动进一步扩大","agitation"),
        panel("签署《排华法案》","act","sanfrancisco","exclusion-act-1882"),
        panel("商人、学生、教师等","status"),
        panel("离开前可领返美证","permitFields"),
      ],sources:[politics,law,files],
    },
    {
      ...base,...delta,phase:"action",when:"1887—1888年 · 一次往返",area:"香港 / 旧金山",insetAtlas:pacificAtlas,
      heading:"在旧金山做工十二年的人，带着证回了一趟中国",
      caption:"返美证由旧金山海关签发 · 返程由香港出海",
      sites:["hongkong","sanfrancisco"],
      spoken:[
        say("案卷里有一名在旧金山做工的华人。他一八七五年起住在旧金山。到一八八七年六月二日离开美国时，他领到了海关开的返美证。"),
        say("第二年九月七日，他从香港坐船回美国。那张证还在身上。船没有到旧金山，岸上的规矩先变了。"),
      ],
      actions:[
        panel("在旧金山做工的华人","worker"),
        panel("海关开的返美证","workerPermit","sanfrancisco","exclusion-return-certificate"),
        close("从香港坐船回美国"),
        pin("从香港坐船回美国","hongkong","香港 · 1888年9月7日启程","britain"),
        journey("从香港坐船回美国","hongkong","sanfrancisco","1888年9月7日 · 从香港踏上返美路",{
          points:pacificPoints,labels:pacificLabels,caption:"据判决记载两端港口 · 航线示意",tone:"exclusion-travel",
        }),
      ],sources:[caseFile,caseOpinion,permit,coastlines],
    },
    {
      ...base,...delta,phase:"resolution",when:"1888年10月—1889年 · 旧金山拒准登陆",area:"太平洋 / 旧金山口岸",insetAtlas:pacificAtlas,
      heading:"靠岸前七天，新法让手里的证失效",
      caption:"判决记下启程和到港日 · 精确船位无据",
      sites:["hongkong","sanfrancisco"],
      spoken:[
        say("一八八八年十月一日，《斯科特法》生效。此前发出的返美证作废，已经离境而尚未回到美国的华工，也被禁止再入境。"),
        say("十月八日，他到了旧金山。海关拒绝让他上岸。他请法院裁定自己能不能回来，最高法院在一八八九年维持了拒绝入境的结果。法庭材料交代了他为什么上不了岸，没交代他后来怎样生活。","resolution"),
      ],
      actions:[
        journey(null,"hongkong","sanfrancisco","香港 → 旧金山 · 船上持有返美证",{
          points:pacificPoints,labels:pacificLabels,caption:"赴美海路只示方向 · 不标10月1日船位",tone:"exclusion-travel",
        }),
        closeInset("《斯科特法》生效"),
        panel("此前发出的返美证作废","void"),
        panel("海关拒绝让他上岸","denied"),
        panel("最高法院在一八八九年","decision"),
      ],sources:[caseFile,caseOpinion,permit],
    },
    {
      ...base,...delta,phase:"aftermath",when:"19世纪80年代至1943年 · 口岸与家人",area:"香港 / 旧金山湾 / 天使岛",insetAtlas:bayAtlas,
      heading:"一家人能不能相聚，取决于许多纸上的问题",
      caption:"口岸案卷、天使岛和废法分开讲 · 天使岛1910年才启用",
      sites:["sanfrancisco","angel","hongkong"],
      spoken:[
        say("同一时期的另一份旧金山问询记录里，有一名商人的妻子。她说自己做针线，回来是想和丈夫一起生活。她没有事先去海关开证明，但有人替她辨认身份，她最终获准登陆。"),
        say("后来一些人要在旧金山湾里的天使岛等候查验。岛上移民站一九一零年才启用，有人在营房墙上留下诗句。一九四三年，美国废除排华法，但移民名额仍受限制。"),
        say("一本出入港记录会留住日期，也会留住一个人和亲属的名字。至于有多少人怕返不来，从此不敢回乡，档案没有逐个回答。","memory"),
      ],
      actions:[
        panel("另一份旧金山问询记录","inquiry","sanfrancisco","exclusion-lee-inquiry"),
        panel("最终获准登陆","family"),
        close("天使岛等候查验"),
        journey("天使岛等候查验","sanfrancisco","angel","旧金山湾 · 天使岛1910年才启用",{
          connect:false,labels:[label("sanfrancisco","旧金山港",7,13),label("angel","天使岛",-7,-8,"end")],
          caption:"两处查验地点 · 小图取现代海岸",
        }),
        closeInset("一九四三年"),
        panel("美国废除排华法","repeal"),
        panel("档案没有逐个回答","memory"),
      ],relatedStories:[link("emotion-v4-angel-island","天使岛的诗壁")],sources:[inquiry,files,angel,law,coastlines],
    },
    {
      ...base,...south,phase:"aftermath",when:"接下来看1885年 · 从珠江口转向广西南关",area:"香港 / 广西凭祥镇南关",
      heading:"离开海港，回到同一时代的南部陆关",
      caption:"灰线只示导览方向 · 从珠江口沿华南向西",
      sites:["hongkong","zhennan"],
      spoken:[
        say("这篇的船走到海关，要拿出身份证明。回到十九世纪八十年代，在华南还有一道陆地上的关口。","memory"),
        say("地图从珠江口往西到广西凭祥。那里有座镇南关，今天叫友谊关。下一篇看一八八五年，战事如何逼近这座关。","transition"),
      ],
      actions:[
        pin(null,"hongkong","香港 · 接海路"),
        route("从珠江口往西",["hongkong","zhennan"],"镜头向西 · 珠江口 → 镇南关","exclusion-shift","direction"),
        pin("那里有座镇南关","zhennan","镇南关（今友谊关）","qing"),
      ],relatedStories:[link("guard-mq-zhennan","冯子材守镇南关")],sources:[law,next],
    },
  ],{eraLabel:"晚清 · 海外劳工与排华法案",shortLabels:true});
}
