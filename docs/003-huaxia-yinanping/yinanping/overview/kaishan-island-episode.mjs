import {arrow, character, episode, link, place, say} from "./pre-qin-episode-tools.mjs";

import {kaishanWater} from "./kaishan-island-water.mjs";

export const kaishanIslandId = "civilian-modern-kaishan-island";
export const kaishanIslandTitle = "王继才和王仕花守开山岛 · 岸上与岛上";

const postal = ["中国邮政 · 木里马班邮路访谈", "https://www.chinapost.com.cn/cn/report/2302/0183-1.htm"];
const islandName = ["《我国部分海域海岛标准名称》· 开山岛地理位置", "https://www.gov.cn/xinwen/2018-06/08/5297114/files/c598d7ab3259486b846cb4f0777ce44c.pdf#page=36"];
const harbor = ["Mapcarta · 燕尾港镇地名约位", "https://mapcarta.com/zh/15919792"];
const interview = ["新华社 · 王仕花回忆登岛、台风和守岛生活", "https://www.xinhuanet.com/politics/2018-08/09/c_1123248184.htm"];
const log = ["《光明日报》上岛采访 · 巡岛和值班簿", "https://epaper.neamco.com/gmrb/html/2014-08/26/nw.D110000gmrb_20140826_1-06.htm"];
const account = ["《新华日报》· 王继才、王仕花守岛报告摘登", "https://cpc.people.com.cn/n/2014/1031/c87228-25943305.html"];
const family = ["《新华每日电讯》· 王苏和王志国的回忆", "https://cpc.people.com.cn/n1/2018/0919/c64104-30302480.html"];
const wedding = ["中新网 · 王志国回忆姐姐王苏和家中往事", "https://www.chinanews.com/sh/2018/09-12/8625243.shtml"];
const message = ["《中国纪检监察报》· 王志国受伤与渔船传话", "http://dangjian.people.com.cn/n1/2018/0820/c117092-30238712.html"];
const watch = ["《新华日报》· 王仕花申请留岛及民兵轮值", "https://www.xhby.net/content/s6a4cf228e4b0baeb0111efeb.html"];
const successors = ["新华社 · 王仕花回忆缺水少电、颜兵报名接岗", "https://www.xinhuanet.com/politics/2021-04/05/c_1127295465.htm"];
const energy = ["《中国能源报》· 2019年微电网及海水淡化工程投运", "https://paper.people.com.cn/zgnyb/html/2020-06/29/content_1994888.htm"];
const lamps = ["《解放军报》· 开山岛用电改善及王仕花点灯的回忆", "http://www.81.mil.cn/dy_208579/jdt_208580/16243831.html"];
const home = ["国史馆 · 1987年开放探亲", "https://presidentiallth.drnh.gov.tw/article.php?access=PATA00063%2F3f38041b#page=2"];

const places = {
  muli: place("四川木里 · 上一篇", [101.279,27.929], postal, "沿用上篇木里县城约位。箭头仅作篇间转场。", "left"),
  port: place("灌云燕尾港镇一带", [119.746,34.510], harbor, "按燕尾港镇沿岸区位标示。当年登船的码头及王苏住处未作确址。", "left"),
  island: {...place("黄海 · 开山岛", [119.872,34.530], islandName, "依公布海岛标准位置标点。放大的生活图为示意。", "right"),precision:"site"},
  strait: place("台湾海峡 · 下一篇", [119.31,24.47], home, "标出海峡水域作为时代转场，不表示老兵返乡的实际航线。", "left"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"kaishan-island-"+id,bounds,start,compactStart},
});
const east = lens("east",[98.8,24.6,123.4,38.2],[110.5,31.85,.97],[110.5,31.8,.84]);
const coast = {
  ...lens("coast",[119.58,34.37,120.04,34.69],[119.80,34.53,1.01],[119.802,34.549,.86]),
  waterDetail:kaishanWater,historicalCoast:true,caption:"现代海岸参考 · 航向示意",
};
const south = lens("south",[115.6,22.65,124.0,36.47],[119.73,29.45,.95],[119.73,29.8,.84]);
const both = ["port","island"];
const common = {
  map:"today", segment:0, physical_map:true, prioritizeCityLabels:true, mapLayout:"kaishan-island",
  eraLabel:"当代 · 燕尾港与开山岛", contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-kaishan-island.svg?v=1",cellSize:96,columns:3,
    roles:["wang","shi","su","yan"],caption:"人物为角色示意。补给船、岛上生活图和日志页按公开记述绘制。"},
};
const pin = (cue,place,label,owner="island-coast") => ({type:"city-control",cue,place,label,owner});
const portPin = (cue,label="燕尾港 · 岸上") => pin(cue,"port",label);
const islandPin = (cue,label="开山岛 · 民兵哨所") => pin(cue,"island",label,"island-watch");
const panel = (cue,state,place="island",avoidPlaces=both) =>
  ({type:"kaishan-island-visual",cue,state,place,avoidPlaces,locate:false,panelHeight:162});
const cast = (cue,place,name,role,detail,until) =>
  ({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:128});
const route = (cue,path,direction,tone="island-sea",until,traveler="boat") =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1});
const coastNote = "岸形用2021年海陆数据参考。燕尾港按镇区约位，开山岛按公布位置标点。虚线只示航向，登船点和航迹未作确址。";

export function kaishanIslandEpisode() {
  return episode(places,[
    {
      ...common,...east,phase:"opening",heading:"从木里的山路，转到黄海上的小岛",
      when:"1986年 · 四川到江苏",area:"四川木里 / 江苏连云港外海",sites:["muli","port","island"],
      opening:"从木里的邮路接到黄海海上补给。跨省箭头为导览转场。",
      spoken:[
        say("上一站在四川木里，邮递员把信送进了山。现在沿地图向东，到江苏连云港外海。燕尾港在陆岸，开山岛在它东面的黄海里。"),
        say("岛只有一小块岩地，早年没有常住居民，也没有淡水。人上岛要坐船，米、菜、煤和家里的消息，也都要过这段海。"),
      ],
      actions:[
        pin(null,"muli","四川木里 · 上一篇","island-neutral"),
        panel("在四川木里","post","muli",["muli","port","island"]),
        route("沿地图向东",["muli","port"],"向东到江苏连云港 · 导览转场","island-guide",undefined,"direction"),
        portPin("燕尾港在陆岸"),islandPin("开山岛在它东面","开山岛 · 黄海"),
        panel("一小块岩地","location","island",["muli","port","island"]),
        panel("都要过这段海","connection","island",["muli","port","island"]),
      ],sources:[postal,islandName,harbor,interview,family],
    },
    {
      ...common,...coast,phase:"opening",heading:"他先接下守岛任务，她后来也上了岛",
      when:"1986年 · 从燕尾港到开山岛",area:"燕尾港 / 开山岛",sites:both,opening:coastNote,
      spoken:[
        say("驻岛部队撤防以后，灌云县派民兵来守。岛上条件太差，先来的几批人都难以长留。一九八六年，县人武部找到民兵营长王继才。他接下任务，先瞒着家里坐船上岛。"),
        say("后来，妻子王仕花找船来看他。看见他住在空荡荡的旧营房里，她劝丈夫回家，丈夫还是留下了。为了让他安心，王仕花辞掉村小学的教职，把女儿托给婆婆，也来岛上值守。"),
      ],
      actions:[
        portPin(null),islandPin(null),
        panel("先来的几批人都难以长留","vacancy"),
        cast("民兵营长王继才","port","王继才","wang","接下守岛任务","坐船上岛"),
        route("坐船上岛",["port","island"],"向东 · 王继才上岛","island-sea","妻子王仕花"),
        cast("坐船上岛","island","王继才","wang","先登岛值守"),
        panel("坐船上岛","first"),
        cast("妻子王仕花","port","王仕花","shi","村小学教师","辞掉村小学的教职"),
        panel("劝丈夫回家","visit"),
        route("也来岛上值守",["port","island"],"向东 · 王仕花同守","island-sea"),
        cast("也来岛上值守","island","王仕花","shi","辞教职后登岛"),
        panel("也来岛上值守","two"),
      ],sources:[interview,log,account,islandName,kaishanWater.source],
    },
    {
      ...common,...coast,phase:"action",heading:"没有水龙头，雨来了就往窖里接",
      when:"夫妻驻岛期间 · 饮水与夜间照明",area:"开山岛",sites:both,
      opening:"生活图示意积雨水、照明和菜地。水窖、营房和菜地不在地图上落确址。",
      spoken:[
        say("岛上没有淡水，他们就把雨水存进水窖。天黑了，早年靠煤油灯。空地少，他们找能种东西的地方种菜，也到岸边捕鱼。"),
        say("遇到风浪，船就上不来。王仕花记得，有一回台风一连刮了十七天，粮食吃完，只剩半桶淡水。两人到礁石上捡海螺，等船能够再次靠岛。"),
      ],
      actions:[
        portPin(null),islandPin(null),
        panel("把雨水存进水窖","cistern"),
        panel("早年靠煤油灯","lamp"),
        panel("种东西的地方种菜","garden"),
        panel("也到岸边捕鱼","fishing"),
        panel("船就上不来","gale"),
        panel("只剩半桶淡水","water-left"),
        panel("到礁石上捡海螺","shore-food"),
      ],
      sources:[interview,account,watch,lamps,kaishanWater.source],
    },
    {
      ...common,...coast,phase:"action",heading:"王苏留在岸上，赶在渔船出海前送补给",
      when:"夫妻驻岛期间 · 王苏与岸上家人",area:"燕尾港岸上 / 开山岛",sites:both,opening:coastNote,
      spoken:[
        say("镜头回到岸上。大女儿王苏十三岁时离开了学校，给弟弟王志国、妹妹王帆做饭，照看他们上学。她还要买给岛上用的东西。"),
        say("有时要赶在渔民出海前，她半夜就把米、菜和煤送到码头，托渔民捎给父母，再一个人摸黑往回走。后来王苏在港口做司磅员，也就是给货车过秤的人。"),
      ],
      actions:[
        islandPin(null),portPin("镜头回到岸上","燕尾港 · 王苏在岸上"),
        cast("大女儿王苏","port","王苏","su","照看在岸上的弟妹"),
        panel("离开了学校","school","port"),
        panel("给弟弟王志国、妹妹王帆做饭","family","port"),
        panel("她半夜就把米、菜和煤送到码头","cargo","port"),
        route("托渔民捎给父母",["port","island"],"向东 · 渔民捎给养","island-supply"),
        panel("托渔民捎给父母","supply","island"),
        panel("在港口做司磅员","weigh","port"),
      ],sources:[family,wedding,successors,harbor,kaishanWater.source],
    },
    {
      ...common,...coast,phase:"action",heading:"渔船捎东西，岛上的灯也照着过往渔船",
      when:"夫妻驻岛期间 · 岸岛互助",area:"燕尾港近岸 / 开山岛外海",sites:both,
      opening:"具体上岸地点和医院不详。岸岛连线只示互助方向。",
      spoken:[
        say("从岸上带来的还有家里的消息。王志国回忆，他上高中时摔断过胳膊，姐姐请渔民把消息带到了岛上。"),
        say("在海上，渔民也认得这对夫妻。夜里他们会亮起信号灯，碰上下雾，就敲盆提醒渔船避开礁石。还有一回，王继才在台风中摔伤，直到次日才由渔民送去就医。"),
      ],
      actions:[
        portPin(null),islandPin(null),
        panel("从岸上带来的还有家里的消息","word","port"),
        route("把消息带到了岛上",["port","island"],"向岛上 · 捎来消息","island-supply", "在海上"),
        panel("夜里他们会亮起信号灯","signal"),
        panel("就敲盆提醒渔船","basin"),
        panel("王继才在台风中摔伤","injury"),
        route("才由渔民送去就医",["island","port"],"向岸上 · 渔船帮忙送医","island-return"),
        panel("送去就医","return","port"),
      ],sources:[message,interview,account,successors,kaishanWater.source],
    },
    {
      ...common,...coast,phase:"action",heading:"同样的日子，逐日写进值班簿",
      when:"1986—2018年 · 守岛的日常",area:"开山岛",sites:both,
      opening:"画面用值班簿示意天气和过船记录。巡岛线只在画面中串联工作，不复原岛上路线。",
      spoken:[
        say("守岛的一天，先从早晨升旗、出门巡岛开始。夫妻俩看天气，看海面过了什么船，回来写进值班簿。二〇一四年，《光明日报》记者上岛采访时，把守岛值班簿拍了下来。"),
        say("在岛上做了三十二年，风浪还是会打断往返。王苏结婚那天，就是因为船开不了，父亲没能赶到她的婚礼。"),
      ],
      actions:[
        portPin(null),islandPin(null),
        panel("早晨升旗","dawn"),
        panel("出门巡岛开始","round"),
        panel("回来写进值班簿","log"),
        panel("把守岛值班簿拍了下来","records"),
        panel("王苏结婚那天","wedding","port"),
        panel("父亲没能赶到她的婚礼","wait","port"),
      ],sources:[log,interview,wedding,watch,kaishanWater.source],
    },
    {
      ...common,...coast,phase:"resolution",heading:"王继才走了，王仕花留下，民兵分班上岛",
      when:"2018年7月以后 · 开山岛交接",area:"燕尾港 / 开山岛",sites:both,opening:coastNote+"轮值画面只表示人员接续。",
      spoken:[
        say("二〇一八年七月二十七日，王继才在执勤时突发疾病，抢救无效去世。王仕花递交申请，希望继续守岛。后来，她担任哨所名誉所长，仍和轮值民兵一道上岛。","resolution"),
        say("灌云县人武部开始选派多人分组轮换。后来上岛的有颜兵。他听过王继才的故事，也报了名。巡岛和写日志，有人接着做。","resolution"),
      ],
      actions:[
        portPin(null),islandPin(null),
        panel("抢救无效去世","ending"),
        cast("王仕花递交申请","island","王仕花","shi","哨所名誉所长"),
        panel("递交申请","apply"),
        route("选派多人分组轮换",["port","island"],"向岛上 · 民兵轮换","island-supply"),
        panel("选派多人分组轮换","shift"),
        cast("后来上岛的有颜兵","island","颜兵","yan","报名参加守岛"),
        panel("报了名","yan"),
        panel("巡岛和写日志","continue"),
      ],sources:[watch,successors,log,kaishanWater.source],
    },
    {
      ...common,...coast,phase:"aftermath",heading:"岛上后来接通电，淡水也能从海里来",
      when:"2019年6月 · 开山岛用电用水改善",area:"开山岛",sites:both,
      opening:"按资料绘制的用电和海水淡化示意图，不表示设施的具体位置。",
      spoken:[
        say("二〇一九年六月，岛上的新电网和海水淡化设备投入使用。风机和太阳能发的电能存起来，淡水也可以靠设备从海水里制取。","memory"),
        say("设备投用那天晚上，王仕花把岛上的灯都打开了。从前靠煤油灯照明，如今上山的台阶也亮了起来。","memory"),
      ],
      actions:[
        islandPin(null),panel("岛上的新电网","power"),
        panel("从海水里制取","desalinate"),
        cast("王仕花把岛上的灯","island","王仕花","shi","新电网投用当晚"),
        panel("把岛上的灯都打开了","lights"),
      ],
      sources:[energy,lamps,watch,kaishanWater.source],
    },
    {
      ...common,...south,phase:"aftermath",heading:"从黄海往南，下一篇看人们怎样过海回家",
      when:"回到1987年 · 台湾海峡",area:"江苏开山岛 / 台湾海峡",sites:["island","strait"],
      opening:"往南的箭头为导览转场。老兵探亲路线在下一篇说明。",
      spoken:[
        say("开山岛这段路，有人从岸上带来补给，也有人坐船来接岗。下一篇，把视线沿海往南，时间拨回一九八七年。台湾开放赴大陆探亲，许多久未回家的人，也开始打听怎样过海。","memory"),
      ],
      actions:[
        islandPin(null),panel("也有人坐船来接岗","handover","island",["island","strait"]),
        route("沿海往南",["island","strait"],"向南到台湾海峡 · 导览转场","island-guide",undefined,"direction"),
        pin("开放赴大陆探亲","strait","台湾海峡 · 下一篇","island-neutral"),
        panel("怎样过海","next","strait",["island","strait"]),
      ],sources:[watch,home],
      relatedStories:[link("emotion-v4-veterans-return","两岸老兵返乡")],
    },
  ]);
}
