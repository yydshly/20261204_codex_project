import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const liuGaokaoId="emotion-modern-liu-gaokao";
export const liuGaokaoTitle="刘海峰 · 从山里读书到走进考场";

const tang=["国家档案局 · 唐山抗震救灾和恢复重建档案","https://www.saac.gov.cn/mowcn/cn/6sbs/202512/89f13fe3328343b1a0bc75ee42c1d5ca.shtml"];
const liu=["刘海峰自述 ·《三十功名尘与土——从参加高考到研究高考》","https://ksyj.xmu.edu.cn/info/1032/1264.htm"];
const memories=["《人民日报》· 刘海峰《1977年，我考上了大学》","https://cpc.people.com.cn/n1/2021/0226/c64387-32037303.html"];
const village=["福建省农业农村厅 · 江山镇铜砵村所在行政区","https://nynct.fujian.gov.cn/xxgk/zfxxgk/fdzdgknr/nyyw/ywgz/202402/P020240206642794652649.pdf#page=13"];
const geography=["区划地名网 · 江山乡驻铜钵及后来的镇名","https://www.xzqh.org/html/show/fj/8497.html"];
const policy=["国家发改委刊载大事记 · 1977年10月12日批转招生意见","https://www.ndrc.gov.cn/fggz/fgjh/djzc/202107/t20210702_1285248.html"];
const rules=["教育部《关于一九七七年高等学校招生工作的意见》· 招生条件、考试与录取","https://zh.wikisource.org/zh-hans/关于一九七七年高等学校招生工作的意见"];
const newspaper=["《人民日报》数据库 · 1977年10月21日第1版","https://data.people.com.cn/rmrb/mulu/19771021/1"];
const background=["《人民日报》· 恢复高考与同一届考生的回忆","https://paper.people.com.cn/rmrbwap/html/2021-02/26/nw.D110000renmrb_20210226_1-06.htm"];
const brothers=["厦门大学转载《厦门日报》· 刘海峰、刘海平在龙岩应考","https://news.xmu.edu.cn/info/1023/32985.htm"];
const xmuCampus=["厦门大学 · 思明校区在厦门岛南端","https://jjc.xmu.edu.cn/info/1012/1016.htm"];
const zjuBio=["浙江大学 · 刘海峰求学经历和考试制度研究","https://person.zju.edu.cn/0019868"];
const next=["北京大学 · 陈堃銶回忆1979年照排样张","https://news.pku.edu.cn/info/2901/822801.htm"];

const places={
  tangshan:place("唐山 · 上一篇的纪念墙",[118.206,39.601],tang,"沿用上篇的唐山纪念公园位置。连线为导览转场。","left"),
  longyan:place("龙岩城区 · 准备和参加考试",[117.017,25.076],memories,"沿用旧龙岩县城约位。学校和考场未作确址。","right"),
  tongbo:place("江山公社 · 铜砵大队一带",[116.9763,25.17968],village,"取今江山镇驻地所在的铜砵村一带。耕山队住处、田地和水渠没有确址。","left"),
  beijing:place("北京 · 招生消息由报纸发布",[116.397,39.91],newspaper,"此处标全国政策发布的城市。线条用来说明消息传播。","left"),
  fuzhou:place("福州 · 福建师范大学",[119.306,26.048],liu,"以福州仓山一带表示福建师大所在城市；志愿连线不代表到校就读。","right"),
  xiamen:place("厦门大学 · 思明校区",[118.102,24.437],xmuCampus,"按厦门岛南端的思明校区定位。","right"),
  pku:place("北京大学 · 下一篇",[116.305,39.99],next,"以燕园校区作为下一篇的地理起点。","right"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"liu-gaokao-"+id,bounds,start,compactStart}});
const south=lens("south",[109.7,21.7,124.7,42.04],[117.51,32.7,.98],[117.42,33.01,.84]);
const hills=lens("hills",[116.69,24.88,117.31,25.47],[117.0,25.15,.96],[117.029,25.185,.83]);
const province=lens("province",[115.34,23.0,120.72,27.36],[118.11,25.27,.97],[118.08,25.38,.85]);
const common={
  map:"today",segment:0,mapLayout:"liu-gaokao",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"当代 · 恢复高考",contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-liu-gaokao.svg?v=1",cellSize:96,columns:3,
    roles:["liu","mother","haiping"],
    caption:"人物、住处、田地和课堂为示意。字句和考试日期据报刊及本人回忆。"},
};
const pin=(cue,place,label,owner="gaokao-focus")=>({type:"city-control",cue,place,label,owner});
const panel=(cue,state,place,avoidPlaces)=>({type:"liu-gaokao-visual",cue,state,place,locate:false,panelHeight:159,avoidPlaces});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:124});
const route=(cue,path,direction,traveler="direction",tone="gaokao-walk",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,
});
const rock=cue=>pin(cue,"longyan","龙岩城区 · 复习和应考");
const field=cue=>pin(cue,"tongbo","江山公社 · 铜砵大队","gaokao-field");
const campus=cue=>pin(cue,"xiamen","厦门大学 · 思明校区","gaokao-study");

export function liuGaokaoEpisode(){
  return episode(places,[
    {
      ...common,...south,phase:"opening",heading:"从唐山往南，回到福建龙岩的山里",
      when:"1976—1977年 · 福建龙岩",area:"唐山 / 福建龙岩",sites:["tangshan","longyan"],
      opening:"箭头表示导览转场。龙岩是刘海峰读中学与后来备考的地方。",
      spoken:[
        say("刚才，我们在唐山纪念墙前停下。现在把地图往南移，到福建西部的龙岩。这个故事从一九七六年夏天讲起，那时，文革开始后中断的统一高考还没恢复。此前几年，大学主要靠推荐招生。"),
        say("龙岩有个高中毕业生叫刘海峰。父母都是教中文的老师，他从小喜欢读书。高中一毕业，作为家里的长子，他离开城区，到江山公社的铜砵大队参加劳动。"),
      ],
      actions:[
        pin(null,"tangshan","唐山 · 上一篇","gaokao-neutral"),
        route("把地图往南移",["tangshan","longyan"],"向南到福建龙岩 · 导览转场"),
        rock("到福建西部的龙岩"),
        panel("中断的统一高考还没恢复","gap","longyan",["tangshan","longyan"]),
        cast("叫刘海峰","longyan","刘海峰","liu","高中毕业后下乡"),
        field("铜砵大队"),panel("参加劳动","leave","tongbo",["tangshan","longyan","tongbo"]),
      ],sources:[tang,liu,memories,policy,background],
    },
    {
      ...common,...hills,phase:"opening",heading:"楼下是水牛，守渠时带着一本书",
      when:"1976年夏起 · 江山公社铜砵大队",area:"龙岩城区 / 江山公社",sites:["longyan","tongbo"],
      opening:"铜砵大队在今江山镇一带。进村箭头仅示方向，楼房、田地和水渠为示意。",
      spoken:[
        say("从龙岩城区往西北进山。刘海峰住在耕山队的一栋两层房里，楼下关着水牛，楼上住人，中间隔着木板。夏天忙起来，他要下田割稻，再把谷子挑回队里。"),
        say("农闲分到看水的活儿，他就去守住山里水渠的岔口。一个人能在那里待一整天。他记得，有几天就在山沟里，把手头那本伏尼契写的《牛虻》反复读了六遍。"),
      ],
      actions:[
        rock(null),route("往西北进山",["longyan","tongbo"],"向西北 · 从城区到铜砵","party"),
        field("住在耕山队"),cast("住在耕山队","tongbo","刘海峰","liu","铜砵大队下乡知青"),
        panel("楼下关着水牛","house","tongbo",["longyan","tongbo"]),
        panel("下田割稻","harvest","tongbo",["longyan","tongbo"]),
        panel("再把谷子挑回队里","carry","tongbo",["longyan","tongbo"]),
        panel("守住山里水渠","canal","tongbo",["longyan","tongbo"]),
        panel("伏尼契写的《牛虻》","read","tongbo",["longyan","tongbo"]),
        panel("反复读了六遍","six","tongbo",["longyan","tongbo"]),
      ],sources:[liu,village,geography,brothers],
    },
    {
      ...common,...south,phase:"action",heading:"先听到传闻，后来报纸和广播正式发布",
      when:"1977年10月 · 恢复统一招生考试",area:"北京 / 福建龙岩铜砵",sites:["beijing","tongbo"],
      opening:"报纸画面按当日公开标题排版。连线示消息所到的两端。",
      spoken:[
        say("到一九七七年秋天，山里已经有人在传，可能要恢复高考。十月十二日，国务院批转招生意见，规定自愿报名，恢复统一考试，按条件择优录取。符合条件的下乡知青、工人、农民和应届毕业生等，都能报名。"),
        say("十月二十一日，《人民日报》头版报道招生改革，广播也发布了消息。刘海峰记得，这下大家才信了。他和队里的知青从山里回到城里，准备应考。"),
      ],
      actions:[
        field(null),panel("可能要恢复高考","rumor","tongbo",["beijing","tongbo"]),
        pin("国务院批转招生意见","beijing","北京 · 招生意见发布","gaokao-news"),
        panel("恢复统一考试","policy","beijing",["beijing","tongbo"]),
        route("头版报道招生改革",["beijing","tongbo"],"向南 · 招生消息传到福建","letter","gaokao-news"),
        panel("《人民日报》头版","newspaper","beijing",["beijing","tongbo"]),
        panel("广播也发布了消息","broadcast","tongbo",["beijing","tongbo"]),
        panel("他和队里的知青","return","tongbo",["beijing","tongbo"]),
      ],sources:[policy,rules,newspaper,background,liu],
    },
    {
      ...common,...hills,phase:"action",heading:"回龙岩复习，只剩四十来天",
      when:"1977年11月 · 福建公布简章",area:"铜砵大队 / 龙岩城区",sites:["tongbo","longyan"],
      opening:"简章与考期按刘海峰记载和当年资料核对。回城路线未恢复具体道路。",
      spoken:[
        say("十一月五日，福建的招生简章登上《福建日报》，说十二月十六、十七日考试。算一算只剩四十来天。刘海峰回到龙岩，很多中学也给往届毕业生开起辅导班。"),
        say("刘海峰还在十一月参加过美术招生，画了素描，也写了作文，最后没有被录取。他要继续准备十二月那一次普通高考。"),
      ],
      actions:[
        field(null),rock("十一月五日"),
        panel("招生简章登上","notice","longyan",["tongbo","longyan"]),
        panel("只剩四十来天","calendar","longyan",["tongbo","longyan"]),
        route("刘海峰回到龙岩",["tongbo","longyan"],"向东南 · 回城区复习","party"),
        cast("刘海峰回到龙岩","longyan","刘海峰","liu","从耕山队回来备考"),
        panel("开起辅导班","classroom","longyan",["tongbo","longyan"]),
        panel("参加过美术招生","art","longyan",["tongbo","longyan"]),
        panel("最后没有被录取","again","longyan",["tongbo","longyan"]),
      ],sources:[liu,brothers,memories],
    },
    {
      ...common,...hills,phase:"action",heading:"从理化换到史地，兄弟俩一起应考",
      when:"1977年11月17日—12月17日 · 报名到考完",area:"龙岩城区 · 考场未定位",sites:["longyan"],
      opening:"兄弟俩同在龙岩应考。示意画面没有描画具体学校、考场座位或试卷原件。",
      spoken:[
        say("母亲本来希望刘海峰读理科，他也先复习了理化，后来还是选了自己更有把握的文科。十一月十七日填报名表时，离考试只剩大约一个月。"),
        say("十二月十六、十七日，他和弟弟刘海平一同在龙岩应考。那年福建文科考语文、数学、政治和史地。十七日考完，刘海峰在随想录里记下一句，成败在此一举。"),
      ],
      actions:[
        rock(null),
        cast("母亲本来希望","longyan","刘海峰的母亲","mother","中学语文教师","十七日填报名表"),
        panel("先复习了理化","science","longyan",["longyan"]),
        panel("更有把握的文科","switch","longyan",["longyan"]),
        panel("填报名表","form","longyan",["longyan"]),
        cast("和弟弟刘海平","longyan","刘海平","haiping","也在龙岩报考文科"),
        cast("一同在龙岩应考","longyan","刘海峰","liu","参加福建文科考试"),
        panel("一同在龙岩应考","brothers","longyan",["longyan"]),
        panel("语文、数学、政治和史地","subjects","longyan",["longyan"]),
        panel("成败在此一举","diary","longyan",["longyan"]),
      ],sources:[liu,memories,brothers],
    },
    {
      ...common,...province,phase:"resolution",heading:"志愿填的是汉语言，收到的是历史系录取",
      when:"1977年底—1978年初 · 等待录取",area:"龙岩 / 福州 / 厦门",
      opening:"连线表示志愿指向。按刘海峰回忆分别显示志愿和实际录取专业。",sites:["longyan","fuzhou","xiamen"],
      spoken:[
        say("他喜欢文学，把福州的福建师大中文系、历史系排在前两格，厦门大学汉语言文学放在第三格。填志愿那会儿，他觉得只要能进大学，就已经很好。","resolution"),
        say("等来结果，学校是厦门大学，专业却是历史。刘海峰后来查到，当年的规定是优先保证重点院校录取。他记得自己填写了服从分配。至于当年具体怎么审录，他在回忆里也只能推测。","resolution"),
      ],
      actions:[
        rock(null),
        pin("福州的福建师大","fuzhou","福州 · 福建师范大学","gaokao-neutral"),
        route("排在前两格",["longyan","fuzhou"],"前两项志愿 · 福建师大","letter","gaokao-news"),
        pin("厦门大学汉语言文学","xiamen","厦门 · 第三项志愿","gaokao-neutral"),
        route("放在第三格",["longyan","xiamen"],"第三项志愿 · 厦门大学","letter","gaokao-news"),
        panel("放在第三格","choices","longyan",["longyan","fuzhou","xiamen"]),
        panel("专业却是历史","accepted","xiamen",["longyan","fuzhou","xiamen"]),
        panel("优先保证重点院校录取","allocation","xiamen",["longyan","fuzhou","xiamen"]),
      ],sources:[liu,memories,rules,policy],
    },
    {
      ...common,...province,phase:"aftermath",heading:"一个去厦门，弟弟在龙岩继续读书",
      when:"1978年春 · 七七级入学",area:"龙岩 / 厦门大学思明校区",sites:["longyan","xiamen"],
      opening:"录取结果分开标。龙岩到厦门的虚线只示方向，交通方式和行经路段待考。",
      spoken:[
        say("一九七八年春天，刘海峰到了厦门岛南端的厦门大学。弟弟刘海平进了刚恢复招生的龙岩师专。两人同在龙岩参加考试，录取后却走向了不同的学校。","memory"),
        say("从前在山沟里，手头有一本书就翻来覆去读。进了大学，刘海峰和同学一下子能借到很多以前难找的书。他后来接着读历史，硕士毕业后留在厦大做高等教育研究。","memory"),
      ],
      actions:[
        rock(null),route("到了厦门岛南端",["longyan","xiamen"],"向东南 · 龙岩到厦门","party","gaokao-study"),
        campus("厦门大学"),cast("到了厦门岛南端","xiamen","刘海峰","liu","厦门大学历史系"),
        panel("到了厦门岛南端","campus","xiamen",["longyan","xiamen"]),
        cast("弟弟刘海平进了","longyan","刘海平","haiping","录取到龙岩师专"),
        panel("不同的学校","two","longyan",["longyan","xiamen"]),
        panel("能借到很多以前难找的书","library","xiamen",["longyan","xiamen"]),
        panel("做高等教育研究","graduate","xiamen",["longyan","xiamen"]),
      ],sources:[liu,brothers,xmuCampus,zjuBio],
    },
    {
      ...common,...south,phase:"aftermath",heading:"从那一场考试，到后来研究考试",
      when:"1984年以后 · 回望1977年",area:"厦门大学 / 北京大学 · 下一篇",sites:["xiamen","pku"],
      opening:"由刘海峰后来写下的回忆接到北京。北上的箭头表示导览转场。",
      spoken:[
        say("刘海峰后来研究科举，也研究现代的招生考试。回忆一九七七年，他记下从田埂走到考场的那段日子，和简章上两个具体的考试日期。那一年的报纸和个人的笔记，后来还可以放在一起读。","memory"),
        say("提到报纸，下一站往北到北京大学。把时间拨到一九七九年，看看陈堃銶和同事怎样用计算机排出一张中文报纸的样张。","memory"),
      ],
      actions:[
        campus(null),panel("研究科举","research","xiamen",["xiamen","pku"]),
        panel("报纸和个人的笔记","memory","xiamen",["xiamen","pku"]),
        route("下一站往北到北京大学",["xiamen","pku"],"向北到北大 · 导览转场"),
        pin("往北到北京大学","pku","北京大学 · 下一篇","gaokao-neutral"),
        panel("中文报纸的样张","next","pku",["xiamen","pku"]),
      ],relatedStories:[link("emotion-modern-chen-typesetting","陈堃銶与汉字照排")],
      sources:[liu,zjuBio,newspaper,next],
    },
  ]);
}
