import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const wangWeiId="emotion-modern-wang-wei";
export const wangWeiTitle="王伟与海上搜寻 · 等他回来";

const telescope=["中国科学家博物馆 · 贵州平塘大窝凼与南仁东", "https://mmcs.cast.org.cn/xwz/kxjrl/art/2024/art_afc0e54a47734e148d95db041eed8194.html"];
const home=["阮国琴《英雄不曾离开》 · 《人民日报》2026年4月3日", "https://paper.people.com.cn/rmrb/pc/content/202604/03/content_30149132.html"];
const archive=["外交部2001年4月3日通报 · 海南外海事故与中方立场", "https://www.mfa.gov.cn/web/gjhdq_676201/gj_676203/bmz_679954/1206_680528/fyrygth_680536/200104/t20010403_9361182.shtml"];
const usRecords=["美国国家安全档案馆 · 当年美方文件与外交往来", "https://nsarchive.gwu.edu/briefing-book/china/2020-10-16/reconnaissance-flights-us-china-relations"];
const companion=["浙江省社科联转载《钱江晚报》· 赵宇、湖州纪念与画作", "https://www.zjskw.gov.cn/art/2021/10/26/art_1229501970_42145.html"];
const fishermen=["《人民日报》2001年4月6日 · 新村镇渔民黎亚喜参与搜寻", "https://rmrb.zhouenlai.info/人民日报（1946-2003）/2001/04/2001-04-06.htm"];
const endReport=["央视2001年4月14日 · 大规模搜救行动结束", "https://news.cctv.cn/news/special/zt1/crash/4579.html"];
const school=["央广网转载中新网 · 陵水王伟希望小学", "https://gongyi.cnr.cn/list/20180403/t20180403_524185339.shtml"];
const memorial=["《杭州日报》 · 杭州安贤园纪念与学校来访", "https://mdaily.hangzhou.com.cn/hzrb/2025/04/01/article_detail_1_20250401A082.html"];
const book=["海南大学 · 阮国琴新书分享及书信公开", "https://student.hainanu.edu.cn/info/1009/13636.htm"];
const following=["《广州市天河区志》· 2003年孙志刚案", "https://www.thnet.gov.cn/thxxw/thnjj/201706/522b495e267347d497f37a97f8a54818/files/08c0c3cafcf44192b888c73eb1a21ecf.pdf#page=178"];

const places={
  fast:place("贵州平塘 · 上一篇",[106.857,25.653],telescope,"沿用上一站大窝凼约位。连接海南的虚线只作导览转场。","left"),
  hainan:place("海南岛",[109.65,19.42],archive,"用岛内位置说明海陆方位。","left"),
  lingshui:place("陵水 · 海南东南岸",[110.032,18.507],school,"标陵水县城一带，家庭住址、起飞机场与学校校址均未落点。","right"),
  xincun:place("新村镇 · 海鸥村一带",[109.965,18.416],fishermen,"按新村镇沿海约位。海鸥村村内和渔船离岸地点未作确址。","left"),
  waters:place("海南岛东南海域",[110.85,17.55],archive,"以区域点说明海上方位，不表示事发坐标、搜寻边界或飞行航迹。","right"),
  haikou:place("海南海口 · 新书分享",[110.330,20.031],book,"标海口市区，讲述新书分享活动。","left"),
  huzhou:place("湖州 · 故乡纪念",[120.094,30.894],companion,"标湖州市区，凤凰一村纪念碑在此城。","left"),
  hangzhou:place("杭州 · 安贤园纪念",[120.160,30.250],memorial,"按杭州市区约位，纪念地名称为浙江安贤园。","right"),
  beijing:place("北京 · 天安门",[116.391,39.908],home,"标公开活动地点，举照片的具体位置未详。","above"),
  guangzhou:place("广州 · 下一篇",[113.28,23.10],following,"城市区域，仅用于接续2003年的故事。","left"),
};
const common={
  map:"today",segment:0,physical_map:true,prioritizeCityLabels:true,mapLayout:"wang-wei",
  eraLabel:"当代 · 海南外海",contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-wang-wei.svg?v=1",cellSize:96,columns:3,
    roles:["wang","ruan","zhao","fisher"],caption:"人物为角色示意。岛外不标具体事故位置，信页和模型不复刻原物。"},
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"wang-wei-"+id,bounds,start,compactStart}});
const south=lens("south",[102.4,15.25,115.8,28.9],[109.18,22.0,1.02],[109.32,22.65,.87]);
const island=lens("island",[107.1,16.45,112.65,21.25],[109.85,18.98,1.02],[109.78,19.05,.86]);
const search=lens("search",[108.12,16.50,112.15,20.0],[110.04,18.28,1.01],[110.09,18.62,.83]);
const memorials=lens("memorials",[104.8,15.3,123.35,33.95],[114.45,24.44,.97],[113.68,24.85,.85]);
const east=lens("east",[108.8,19.3,124.3,42.05],[116.61,30.18,.98],[116.15,30.72,.85]);
const ring=["lingshui","waters"], coast=["xincun","waters"];
const pin=(cue,place,label,owner="wang-wei-coast")=>({type:"city-control",cue,place,label,owner});
const position=(cue,state,place,avoidPlaces=ring)=>
  ({type:"wang-wei-visual",cue,state,place,avoidPlaces,locate:false,panelHeight:162});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:122});
const route=(cue,path,label,tone="wang-wei-guide",traveler="direction",until)=>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1});
const seaMark=(cue,label="海南东南海域 · 约位")=>pin(cue,"waters",label,"wang-wei-sea");

export function wangWeiEpisode(quote){
  return episode(places,[
    {
      ...common,...south,phase:"opening",heading:"从贵州转到海南，先看岸上的家",
      when:"2001年3月31日 · 海南",area:"贵州大窝凼 / 海南陵水",sites:["fast","hainan","lingshui"],
      opening:"前一站到海南只画视线转场。王伟与阮国琴家庭活动以陵水一带作地域提示。",
      spoken:[
        say("上一站在贵州大窝凼。地图越过广西往南，到海南岛东南岸的陵水。时间拨到两千零一年，王伟那时是海军航空兵飞行员。"),
        say("他的妻子阮国琴记得，三月三十一日下午，王伟骑自行车回飞行大队。她站在原地，看着他骑到路的尽头。两个人那一面，后来就成了最后一面。"),
      ],
      actions:[
        pin(null,"fast","贵州平塘 · 上一篇","wang-wei-guide"),
        route("越过广西往南",["fast","lingshui"],"向南 · 转到海南陵水"),
        pin("到海南岛东南岸","hainan","海南岛","wang-wei-guide"),
        pin("东南岸的陵水","lingshui","海南陵水 · 东南岸"),
        position("东南岸的陵水","shore","lingshui",["fast","hainan","lingshui"]),
        cast("王伟那时是海军航空兵飞行员","lingshui","王伟","wang","海军飞行员","他的妻子阮国琴"),
        cast("他的妻子阮国琴","lingshui","阮国琴","ruan","回忆送别"),
        position("骑自行车回飞行大队","bike","lingshui",["hainan","lingshui"]),
      ],sources:[telescope,school,memorial,home],
    },
    {
      ...common,...island,phase:"action",heading:"四月一日，两架飞机在海南东南外海相撞",
      when:"2001年4月1日 · 海南东南海域",area:"海南岛 / 陵水 / 东南外海",sites:["hainan","lingshui","waters"],
      opening:"只示外海方位和公开记录确认的节点。中美对碰撞经过及责任表述有分歧。",
      spoken:[
        say("四月一日上午，一架美国军用侦察机在海南岛东南海域活动。王伟和战友赵宇奉命起飞，执行跟踪监视任务。王伟驾驶的飞机编号是八一一九二。"),
        say("他的飞机和美机在海上相撞。中美后来公布的材料里，对事发经过和责任的说法不同。中方通报说，王伟跳伞后失踪。美国飞机紧急降落在海南。"),
        say("同一天下午五点，阮国琴还按往常一样沏了白茶，等他回来。她后来记得，茶渐渐凉了，人一直没有回来。"),
      ],
      actions:[
        pin(null,"hainan","海南岛","wang-wei-guide"),
        pin(null,"lingshui","海南陵水 · 东南岸"),
        seaMark("海南岛东南海域活动"),
        cast("和战友赵宇奉命起飞","waters","赵宇","zhao","同批出任务","中方通报说"),
        position("执行跟踪监视任务","air","waters",["hainan",...ring]),
        position("编号是八一一九二","number","waters",["hainan",...ring]),
        position("和美机在海上相撞","collision","waters",["hainan",...ring]),
        position("责任的说法不同","accounts","waters",["hainan",...ring]),
        cast("王伟跳伞后失踪","waters","王伟","wang","跳伞后失踪","同一天下午五点"),
        position("王伟跳伞后失踪","missing","waters",["hainan",...ring]),
        position("美国飞机紧急降落在海南","landing","hainan",["hainan",...ring]),
        cast("阮国琴还按往常一样","lingshui","阮国琴","ruan","在家等候"),
        position("沏了白茶","tea","lingshui",["hainan",...ring]),
        position("茶渐渐凉了","cold","lingshui",["hainan",...ring]),
      ],sources:[archive,usRecords,companion,home],
    },
    {
      ...common,...search,phase:"action",heading:"飞机、救生船和渔船都在找",
      when:"2001年4月1—14日 · 海空搜寻",area:"陵水新村镇 / 海南东南海域",sites:coast,
      opening:"以新村镇沿海标海鸥村一带。渔船箭头只示返岸方向，具体搜寻海域和船路不详。",
      spoken:[
        say("得知飞行员落水，海军和有关部门开始搜寻。飞机去看海面，救生船和渔船也出动，有人沿岛礁和海岸找。广东、海南的船员都参加了。"),
        say("《人民日报》当时采访了陵水新村镇海鸥村的渔民黎亚喜。四月四日傍晚，他又一次出海归来，告诉在岸上等消息的乡亲，在海上找了一天一夜，仍没找到人。"),
      ],
      actions:[
        seaMark(null),
        position("开始搜寻","mobilize","waters",coast),
        position("飞机去看海面","airsearch","waters",coast),
        position("救生船和渔船也出动","boats","waters",coast),
        position("沿岛礁和海岸找","banks","waters",coast),
        pin("陵水新村镇海鸥村","xincun","新村镇 · 海鸥村一带"),
        cast("渔民黎亚喜","xincun","黎亚喜","fisher","渔民 · 参加搜寻"),
        route("又一次出海归来",["waters","xincun"],"向岸上 · 渔船回来报讯","wang-wei-search","boat"),
        position("又一次出海归来","fisher","xincun",coast),
        position("在海上找了一天一夜","report","xincun",coast),
      ],sources:[fishermen,endReport,archive],
    },
    {
      ...common,...search,phase:"resolution",heading:"第十四天，大规模搜寻结束",
      when:"2001年4月14日 · 搜寻结束",area:"海南东南海域",sites:ring,
      opening:"以当晚央视通报为日期依据。时间条显示部分记录节点，图示不代替实际搜寻范围。",
      spoken:[
        say("从四月一日到十四日，搜寻持续了十四天。央视当时报道，四月十四日傍晚六点，大规模搜救结束。出海的人没有找到王伟。此后他被追授海空卫士称号。","resolution"),
      ],
      actions:[
        pin(null,"lingshui","陵水 · 岸上"),
        seaMark(null),
        position("持续了十四天","days","waters"),
        position("傍晚六点","stop","waters"),
        position("没有找到王伟","quiet","waters"),
        position("追授海空卫士称号","honor","lingshui"),
      ],sources:[endReport,memorial,school],
    },
    {
      ...common,...memorials,phase:"aftermath",heading:"从陵水到浙江，有人留下鲜花和模型",
      when:"后来 · 陵水、湖州、杭州",area:"海南陵水 / 浙江湖州和杭州",sites:["lingshui","huzhou","hangzhou"],
      opening:"陵水标学校所在县，浙江两点标城市区域。跨省箭头只表示导览转场。",
      spoken:[
        say("后来，陵水有人到三才镇的王伟希望小学，在雕像前献花。在浙江湖州，凤凰一村有一座王伟纪念碑。杭州安贤园的墓前，也有人带来鲜花和飞机模型。","memory"),
        say("王伟自己画过一幅油画，题为《夙愿》，画的是飞行员从中国的航母上起飞。后来有人把航母模型一起送到纪念地。八一一九二这个号码，也被人们记了下来。","memory"),
      ],
      actions:[
        pin(null,"lingshui","陵水 · 希望小学所在县"),
        position("在雕像前献花","school","lingshui",["lingshui","huzhou","hangzhou"]),
        route("在浙江湖州",["lingshui","huzhou"],"向东北 · 转到浙江纪念地"),
        pin("在浙江湖州","huzhou","湖州 · 纪念碑","wang-wei-memory"),
        position("有一座王伟纪念碑","stele","huzhou",["lingshui","huzhou","hangzhou"]),
        pin("杭州安贤园的墓前","hangzhou","杭州 · 安贤园","wang-wei-memory"),
        position("鲜花和飞机模型","flowers","hangzhou",["lingshui","huzhou","hangzhou"]),
        position("题为《夙愿》","wish","hangzhou",["lingshui","huzhou","hangzhou"]),
        position("把航母模型一起送到","models","hangzhou",["lingshui","huzhou","hangzhou"]),
        position("八一一九二这个号码","memory","hangzhou",["lingshui","huzhou","hangzhou"]),
      ],sources:[school,memorial,companion,home],
    },
    {
      ...common,...east,phase:"aftermath",heading:"阮国琴把旧信编进书，又写下一封",
      when:"2025—2026年 · 往来家信与纪念信",area:"海南海口 / 北京天安门",sites:["haikou","beijing"],
      opening:"海口标新书分享的城市。北京标纪念活动所涉地。书页样式为示意，文字见报纸原文。",
      spoken:[
        say("阮国琴把他们过去来往的书信选进书里。两千零二十五年，新书在海口举行分享会。同一年，在北京看见舰载机飞过天安门时，她举起了王伟的照片。","memory"),
        say("两千零二十六年三月二十七日，她在纪念信里给王伟写了这样一句话：","memory"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"haikou","海口 · 新书分享"),
        cast("阮国琴把他们过去来往的书信","haikou","阮国琴","ruan","整理旧信","在北京看见"),
        position("来往的书信选进书里","letters","haikou",["haikou","beijing"]),
        position("新书在海口","book","haikou",["haikou","beijing"]),
        pin("在北京看见","beijing","北京 · 天安门","wang-wei-memory"),
        cast("她举起了王伟的照片","beijing","阮国琴","ruan","参加纪念活动"),
        position("举起了王伟的照片","photograph","beijing",["haikou","beijing"]),
        position("在纪念信里","last-letter","beijing",["haikou","beijing"]),
        {type:"float",voice:true,cueKind:"quote",cue:quote.text},
      ],sources:[home,book],
    },
    {
      ...common,...memorials,phase:"aftermath",heading:"从浙江转到广州，去听下一家的消息",
      when:"下一篇 · 2003年的广州",area:"浙江杭州 / 广东广州",sites:["hangzhou","guangzhou"],
      opening:"虚线只表示从浙江到广州的导览转场。",
      spoken:[
        say("海上没有找到王伟，家人保存了那些写下来的字。接下来把时间拨回两千零三年，沿海往西南到广州。下一篇听孙志刚从外地来这里工作以后，家人等到了什么消息。","memory"),
      ],
      actions:[
        pin(null,"hangzhou","杭州 · 王伟纪念","wang-wei-memory"),
        position("家人保存了那些写下来的字","saved","hangzhou",["hangzhou","guangzhou"]),
        route("沿海往西南到广州",["hangzhou","guangzhou"],"向西南 · 转到广州"),
        pin("到广州","guangzhou","广州 · 下一篇","wang-wei-guide"),
        position("下一篇听孙志刚","next","guangzhou",["hangzhou","guangzhou"]),
      ],sources:[home,memorial,following],
      relatedStories:[link("emotion-modern-sun-zhigang-2003","孙志刚与广州收容事件")],
    },
  ]);
}
