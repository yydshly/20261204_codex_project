import {arrow, character, episode, link, place, say} from "./pre-qin-episode-tools.mjs";

export const chenTypesettingId = "emotion-modern-chen-typesetting";
export const chenTypesettingTitle = "陈堃銶与汉字照排 · 从一张样报到每天出报";

const chen = ["北京大学 · 陈堃銶回忆汉字照排研发和试用", "https://pkunews.pku.edu.cn/info/2451/32521.htm"];
const chenShort = ["北京大学 · 陈堃銶回忆告别“铅与火”", "https://news.pku.edu.cn/info/2901/822801.htm"];
const library = ["北京大学图书馆 · 照排研究室与样张诞生地", "https://www.lib.pku.edu.cn/docs/2023-10/9e3854da998a466a8dda87ee4b00031e.pdf#page=10"];
const wang = ["北京大学 · 王选团队的字形压缩与快速复原", "https://news.pku.edu.cn/info/7921/2808191.htm"];
const press = ["中国工程院 · 《经济日报》整版照排和生产调试", "https://www.cae.cn/cae/html/main/col278/2012-02/27/20120227140259086980845_1.html"];
const xinhua = ["新华通讯社 · 总社沿革及地址", "https://www.xinhuanet.com/xinhuashe/lstp.htm"];
const daily = ["北京市园林绿化局 · 经济日报社所在地址", "https://yllhj.beijing.gov.cn/zwgk/gsgg/202309/P020230918512785273049.pdf#page=2"];
const museum = ["中国国家博物馆 · 汉字激光照排系统科研实物入藏", "https://www.chnmuseum.cn/zx/gbxw/202001/t20200116_189457.shtml"];
const liu = ["厦门大学 · 刘海峰回忆从参加高考到研究高考", "https://ksyj.xmu.edu.cn/info/1032/1264.htm"];
const teacher = ["《人民周刊》· 支月英1980年到奉新任教", "https://paper.people.com.cn/rmzk/html/2016-09/21/content_1715989.htm"];

const places = {
  xiamen: place("厦门大学 · 刘海峰篇末", [118.102,24.437], liu, "沿用上篇的厦大思明校区定位。线路是导览转场。", "right"),
  pku: place("北京大学 · 燕园旧图书馆一带", [116.305,39.990], library, "样张在当时的北大旧图书馆一楼输出，地图以燕园约位。今为北大档案馆。", "left"),
  xinhua: place("新华社 · 北京宣武门西大街", [116.368,39.901], xinhua, "标总社一带，试用车间未作确址。", "left"),
  daily: place("经济日报社 · 白纸坊一带", [116.371,39.876], daily, "按今报社位置示意，印刷车间未作确址。", "right"),
  museum: place("中国国家博物馆 · 现馆藏地", [116.401,39.905], museum, "标现今馆址。连线表示科研实物入藏。", "right"),
  fengxin: place("江西奉新山区 · 下一篇", [115.21,28.751], teacher, "沿用导览的奉新山区约位。", "left"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"chen-typesetting-"+id,bounds,start,compactStart},
});
const north = lens("north",[108.8,22.5,125.5,42.2],[116.9,32.35,.98],[116.9,32.15,.84]);
const city = lens("city",[116.20,39.83,116.53,40.03],[116.37,39.93,.95],[116.37,39.934,.83]);
const common = {
  map:"today", segment:0, physical_map:true, prioritizeCityLabels:true, mapLayout:"chen-typesetting",
  eraLabel:"当代 · 汉字激光照排", contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-chen-typesetting.svg?v=1",cellSize:96,columns:3,
    roles:["chen","wang","qin"],caption:"人物为角色示意，纸带、版面和设备按工作原理绘制。"},
};
const pin = (cue,place,label,owner="typesetting-lab") => ({type:"city-control",cue,place,label,owner});
const panel = (cue,state,place="pku",avoidPlaces=[place]) =>
  ({type:"chen-typesetting-visual",cue,state,place,avoidPlaces,locate:false,panelHeight:159});
const cast = (cue,place,name,role,detail,until) =>
  ({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:126});
const route = (cue,path,direction,traveler="direction",tone="typesetting-travel",until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1});
const pku = cue => pin(cue,"pku","北大 · 旧图书馆一带");
const xinhuaPin = cue => pin(cue,"xinhua","新华社 · 试用","typesetting-press");
const dailyPin = cue => pin(cue,"daily","《经济日报》· 整版出报","typesetting-press");

export function chenTypesettingEpisode() {
  return episode(places,[
    {
      ...common,...north,phase:"opening",heading:"从厦门的一张旧报，看到北京的排字桌",when:"1970年代 · 福建到北京",
      area:"厦门 / 北京大学",sites:["xiamen","pku"],
      opening:"从恢复高考的旧报接到印报的工序。连线表示导览转场。",
      spoken:[
        say("刚才在厦门，我们翻过一张刊登高考消息的旧报。现在沿地图向北，到北京大学，看看一张中文报纸是怎么排出来的。"),
        say("那时，印报得先从字架上捡铅字，一个字一个字排成行，再拼成整版。漏掉一个字，有时就得重排后面的几行。北大研究计算机的陈堃銶，后来接下了另一种排版办法的软件设计。"),
      ],
      actions:[
        pin(null,"xiamen","厦门大学 · 上一篇","typesetting-neutral"),
        panel("一张刊登高考消息的旧报","old-paper","xiamen",["xiamen","pku"]),
        route("沿地图向北",["xiamen","pku"],"向北到北大 · 导览转场"),
        pku("到北京大学"),panel("捡铅字","lead"),
        panel("漏掉一个字","reflow"),
        cast("陈堃銶","pku","陈堃銶","chen","北大计算机研究人员"),
      ],sources:[liu,chen,press],
    },
    {
      ...common,...city,phase:"opening",heading:"一个研究字形，一个把字编成版",when:"1975—1977年 · 北京大学",
      area:"北大燕园",sites:["pku"],opening:"两张人物卡区分软件设计和总体设计。北大位置按校园约位。",
      spoken:[
        say("一九七五年，陈堃銶在调研中得知，国家的汉字信息处理项目要研制排版设备。她把消息告诉了在家养病的王选。两人都是北大的研究人员，开始一起试验。"),
        say("王选负责系统总体设计，首先要让计算机存得下汉字的字形。陈堃銶负责软件设计，得让一篇稿子从输入、修改，一直走到排成整页。"),
      ],
      actions:[
        pku(null),cast("陈堃銶","pku","陈堃銶","chen","了解汉字照排项目"),
        panel("汉字信息处理项目","project"),
        cast("在家养病的王选","pku","王选","wang","参与字形试验，负责总体设计"),
        panel("存得下汉字的字形","split"),
        panel("从输入、修改","layout"),
      ],sources:[chen,chenShort,wang,library],
    },
    {
      ...common,...city,phase:"action",heading:"存下轮廓，再把字放回它该在的地方",when:"1970年代后期 · 字形与版面",
      area:"北京大学 · 研发",sites:["pku"],
      opening:"选用一个汉字演示点阵、轮廓与还原。图形用来讲原理。",
      spoken:[
        say("如果把每个字都存成一格格小点，字放得越大，要记的点就越多。王选改用直线和曲线记录字的轮廓，笔画的粗细另作处理。到输出时，机器再把轮廓填成所需大小的字。"),
        say("陈堃銶和同事写程序，把字号、栏宽和字的位置安排好，再交给照排设备。这样，同一个字既可以排在小栏里，也可以放大做标题。"),
      ],
      actions:[
        pku(null),panel("一格格小点","pixels"),
        panel("记录字的轮廓","outline"),
        panel("轮廓填成所需大小的字","scale"),
        panel("字号、栏宽和字的位置","compose"),
        panel("放大做标题","title"),
      ],sources:[chen,wang,chenShort],
    },
    {
      ...common,...city,phase:"action",heading:"纸带进机器，出来的先是一串编码",when:"1979年 · 北大样机联调",
      area:"北大旧图书馆一带",sites:["pku"],
      opening:"纸带孔、编码和设备是工序示意。画面不使用原始机器的外观或数据。",
      spoken:[
        say("一九七九年，样机和软件连到一起调试。照陈堃銶的回忆，当时没有显示器，程序和数据要靠打了孔的纸带输进去。打印机先打出来的是编码和坐标，大家要对着这些数字查错。"),
        say("纸带输入机、主机和照排控制器都可能出故障。原先打算七月一日出样张，光这张报样，前后就调了一个多月。"),
      ],
      actions:[
        pku(null),cast("照陈堃銶的回忆","pku","陈堃銶","chen","和协作单位一起编程和调试"),
        panel("打了孔的纸带","tape"),
        panel("编码和坐标","codes"),
        panel("都可能出故障","faults"),
        panel("光这张报样","delay"),
      ],sources:[chen,chenShort,library],
    },
    {
      ...common,...city,phase:"resolution",heading:"样张出来了，下一次要排一本书",when:"1979年7月—1980年9月",
      area:"北大旧图书馆一带",sites:["pku"],
      opening:"报头和书名有实物或记述可据。画面用示意版式再现样张与样书的区别。",
      spoken:[
        say("七月二十七日，在北大旧图书馆一楼，机器终于整张输出了报纸样张。它的报头是《汉字信息处理》。标题、正文和几栏文字，已经可以排在同一页。","resolution"),
        say("次年九月，团队又排出了样书《伍豪之剑》。一张报样和一本书，证明这个办法能跑通。接下来要把设备交给出版单位，看看能不能天天用。","resolution"),
      ],
      actions:[
        pku(null),panel("机器终于整张输出","output"),
        panel("报头是《汉字信息处理》","sample"),
        panel("样书《伍豪之剑》","book"),
        panel("能不能天天用","daily-question"),
      ],sources:[museum,chen,chenShort,library],
    },
    {
      ...common,...city,phase:"action",heading:"从燕园到报社，故障会误了出报",when:"1985—1987年 · 照排进入报刊生产",
      area:"北大 / 新华社 / 经济日报社",sites:["pku","xinhua","daily"],
      opening:"连线分别表示技术试用转入两家单位。试用车间与运送路线未作确址。",
      spoken:[
        say("从燕园向东南到新华社。到一九八五年，新华社已经用新版设备排印《前进报》和每日新闻稿。后来，《经济日报》也把设备接进了出报流程。"),
        say("一九八七年五月二十二日，《经济日报》四个版面全部用上激光照排。参加研发的秦振山后来记得，刚用起来时，连设备故障都会耽误出报。他和同事得赶在下一次出报前继续排查。"),
      ],
      actions:[
        pku(null),
        route("从燕园向东南",["pku","xinhua"],"向东南 · 新华社试用","letter","typesetting-transfer","《经济日报》也"),
        xinhuaPin("到新华社"),
        panel("每日新闻稿","wire","xinhua",["pku","xinhua"]),
        route("《经济日报》也",["pku","daily"],"向东南 · 报社接入设备","cart","typesetting-transfer"),
        dailyPin("《经济日报》也"),
        panel("四个版面","four","daily",["pku","xinhua","daily"]),
        cast("秦振山","daily","秦振山","qin","参与华光三型系统研发"),
        panel("耽误出报","deadline","daily",["pku","xinhua","daily"]),
      ],sources:[chenShort,press,xinhua,daily],
    },
    {
      ...common,...city,phase:"aftermath",heading:"报社卖掉铅字，手稿和样张进了馆",when:"1988年、2020年 · 北京",
      area:"经济日报社 / 中国国家博物馆",sites:["daily","museum","pku"],
      opening:"馆藏连线标明实物归宿。收藏卡用轮廓示意，原件可循来源查看。",
      spoken:[
        say("按陈堃銶的记载，到一九八八年七月，《经济日报》卖掉了全部铅字。此后，新一代照排设备逐步推广，团队也继续做版面远传，让外地能用送过去的版面印报。","memory"),
        say("二〇二〇年，陈堃銶把保存下来的样张、设计手稿和查字模的胶片等捐给中国国家博物馆。今天顺着这些东西回看，还能看到一张报纸排出来以前，得改过多少次。","memory"),
      ],
      actions:[
        dailyPin(null),panel("卖掉了全部铅字","retire","daily",["daily"]),
        panel("继续做版面远传","remote","daily",["daily"]),
        pku("把保存下来的样张"),
        panel("查字模的胶片","artifacts","pku",["pku","daily","museum"]),
        route("捐给中国国家博物馆",["pku","museum"],"研究实物 · 入藏国博","letter","typesetting-transfer"),
        pin("中国国家博物馆","museum","中国国家博物馆 · 馆藏","typesetting-memory"),
        panel("顺着这些东西回看","museum","museum",["pku","daily","museum"]),
      ],sources:[chen,chenShort,museum],
    },
    {
      ...common,...north,phase:"aftermath",heading:"从北京的版面，回到山里的书桌",when:"回到1980年 · 江西奉新",
      area:"北京 / 江西奉新山区",sites:["museum","fengxin"],opening:"往南的箭头用来衔接下一篇。奉新山村为区域约位。",
      spoken:[
        say("留在馆里的有排过的整版报稿。下一篇，从北京往南，到江西奉新山区。把时间拨回一九八〇年，去看看刚走进泥洋小学的支月英，那里又是怎样的一张书桌。","memory"),
      ],
      actions:[
        pin(null,"museum","北京 · 国博馆藏","typesetting-memory"),
        route("从北京往南",["museum","fengxin"],"向南到江西奉新 · 导览转场"),
        pin("江西奉新山区","fengxin","江西奉新山区 · 下一篇","typesetting-neutral"),
        panel("泥洋小学的支月英","next","fengxin",["museum","fengxin"]),
      ],
      relatedStories:[link("emotion-sent-rural-teacher","支月英和山里的课堂")],
      sources:[museum,teacher],
    },
  ]);
}
