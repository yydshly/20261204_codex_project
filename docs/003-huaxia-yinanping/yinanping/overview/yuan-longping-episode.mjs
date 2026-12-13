import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const yuanLongpingId="emotion-ed-yuan-longping";
export const yuanLongpingTitle="袁隆平和安江的试验稻";

const prior=["西安交通大学博物馆 · 《望大陆》日记特展","https://news.xjtu.edu.cn/info/1014/113303.htm"];
const campus=["洪江市人民政府 · 安江农校纪念园和沅水位置","https://www.hjs.gov.cn/hjs/c106462/202501/a259e78c3fac4a0fb5f4238220599e4c.shtml"];
const dream=["袁隆平《我的两个梦》 · 农民换种、安江留种与海南寻稻","https://www.sport.gov.cn/n4/n264/n15345/c21010909/content.html"];
const interviews=["《科学通报》访袁隆平 · 杂种优势与三系配套","https://www.sciengine.com/cfs/files/pdfs/view/0023-074X/qzqnwmPAeMzrTYL9k.pdf#page=1"];
const memoir=["《袁隆平口述自传》节录 · 邓则、李必湖与尹华奇","https://m.thepaper.cn/newsDetail_forward_12813080"];
const names=["《重庆日报》访谈 · 邓则与邓哲的称呼","https://epaper.cqcb.com/attachment/202505/22/6dfe6454-2707-4ff5-9f9e-3fa39e573422.pdf#page=1"];
const paper=["共产党员网 · 《水稻的雄性不孕性》原始手稿和发表记录","https://www.12371.cn/2022/03/23/ARTI1648016996126494.shtml"];
const xinhua=["新华社 · 寻找六株不育稻、赴琼与后续研究","https://www.xinhuanet.com/politics/2023-05/30/c_1129655049.htm"];
const south=["《海南日报》· 冯克珊口述史与南红农场","https://res.hndaily.cn/file/news/20250522/cid_102_570307.html"];
const findWild=["《人民日报》· 三亚南红农场与机场之间的发现地","https://paper.people.com.cn/rmrb/pad/content/202506/16/content_30079439.html"];
const research=["新华社《1973，攻克杂交水稻难关》· 全国协作与追踪试种","https://www.12371.cn/2021/07/15/ARTI1626312861799916.shtml"];
const yan=["大江新闻 · 萍乡颜龙安、文友生参加三系杂交稻协作","https://tt.jxnews.com.cn/news/2868732"];
const field=["《湖南日报》· 郭名奇、桂东农科所与早期试种","https://hnrb.hunantoday.cn/hnrb_epaper/images/2022-10/07/03/2022100703_pdf.pdf#page=1"];
const spread=["中国工程院 · 袁隆平口述1976年推广","https://www.cae.cn/cae/html/main/col279/2012-02/27/20120227140259413947476_1.html"];
const later=["华声在线 · 李建武和后来团队的田间试验","https://hunan.voc.com.cn/news/202205/23524502.html"];

const places={
  xian:place("西安 · 上一篇",[108.983,34.247],prior,"沿用上一幕原日记展出的城市。","left"),
  anjiang:place("湖南安江 · 安江农校一带",[110.140,27.331],campus,"今湖南洪江市安江镇。纪念园保存部分试验田，早年的各株发现点不作定位。","left"),
  yuan:place("沅水 · 安江段",[110.155,27.346],campus,"以安江农校临沅水的位置说明地形。图线沿用015现有水系。","right"),
  beijing:place("北京 · 接到海南电报",[116.407,39.904],dream,"取市区作参照。会议会址未定位。","left"),
  nanhong:place("海南崖县南红农场 · 今三亚一带",[109.437,18.304],findWild,"据《人民日报》报道，发现地在原南红农场与三亚机场之间的一带。点取区域约位，未复原涵洞。","left"),
  changsha:place("湖南长沙 · 省农科院与后续团队",[113.035,28.208],findWild,"长沙市区以东标省农科院、杂交水稻研究中心所在一带。","right"),
  pingxiang:place("江西萍乡 · 颜龙安参与选育",[113.849,27.628],yan,"标萍乡作协作单位所在城市。","right"),
  suzhou:place("江苏苏州 · 1973年全国水稻科研会议",[120.586,31.304],research,"只标会议所在城市。","right"),
  guidong:place("湖南桂东 · 小田试种",[113.94,26.079],field,"取县城附近示试种发生县，具体田块不作定位。","right"),
};
const bounds=(id,extent,start,compactStart)=>({regionalCamera:{id:"yuan-longping-"+id,bounds:extent,start,compactStart}});
const bridge=bounds("bridge",[103.8,23.65,116.25,37.65],[110.03,30.75,.97],[110.03,31.62,.86]);
const basin=bounds("basin",[109.78,27.065,110.52,27.62],[110.145,27.34,.93],[110.16,27.45,.81]);
const southRoute=bounds("south",[104.35,16.05,115.8,30.96],[109.89,23.74,.91],[109.89,24.22,.86]);
const hainan=bounds("hainan",[108.76,17.65,110.47,19.17],[109.47,18.36,.95],[109.47,18.53,.83]);
const telegram=bounds("telegram",[102.35,15.4,123.0,44.4],[112.18,28.74,.97],[112.25,29.8,.89]);
const network=bounds("network",[105.42,16.5,124.34,34.73],[114.88,25.53,.97],[114.88,25.32,.86]);
const trial=bounds("trial",[108.7,24.78,116.37,30.03],[112.36,27.34,.94],[112.36,27.78,.84]);
const common={
  map:"today",segment:0,mapLayout:"yuan-longping",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"当代 · 袁隆平",
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-yuan-longping.svg?v=1",cellSize:96,columns:4,
    roles:["yuan","deng","li","yin","feng","yan","guo","jianwu"],
    caption:"人物为示意。地图以校址和市县区域定位，水稻形态和试验格为示意。"},
};
const pin=(cue,place,label,owner="yuan-field")=>({type:"city-control",cue,place,label,owner});
const visual=(cue,state,place,avoidPlaces)=>({type:"yuan-longping-visual",cue,state,place,locate:false,panelHeight:159,avoidPlaces});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:126});
const move=(cue,path,direction,traveler="direction",extra={})=>({
  ...arrow(cue,path,direction,"yuan-travel",traveler),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,...extra,
});
const anjiang=cue=>pin(cue,"anjiang","湖南安江 · 农校一带");
const nanhong=cue=>pin(cue,"nanhong","南红农场 · 今三亚约域","yuan-water");
const changsha=cue=>pin(cue,"changsha","长沙 · 湖南省农科院一带","yuan-research");

export function yuanLongpingEpisode(){
  return episode(places,[
    {
      ...common,...bridge,phase:"opening",heading:"从西安向南，回到1964年安江农校的田边",
      when:"1964年 · 湖南安江",area:"西安 / 湖南安江",
      opening:"起点是上一篇日记展出的西安。虚线表示导览转场。",sites:["xian","anjiang"],
      spoken:[
        say("上一个故事停在西安。地图往南，把时间拨回一九六四年，来到湖南安江。这里在雪峰山下，靠着沅水。袁隆平毕业后就到安江农校教书。"),
        say("那几年粮食紧，他想看看能不能让同一块田多收些稻谷。他后来记得，曾看见农民上山换种，说换来的种子长得好，能多打些粮。种子好不好，得种到地里才知道。"),
      ],
      actions:[
        pin(null,"xian","西安 · 上一篇"),
        move("地图往南",["xian","anjiang"],"向南到湖南安江 · 导览转场"),
        anjiang("来到湖南安江"),
        cast("袁隆平毕业后就到安江农校教书","anjiang","袁隆平","yuan","安江农校教师","那几年粮食紧"),
        visual("安江农校教书","school","anjiang",["anjiang","xian"]),
        visual("让同一块田多收些稻谷","food","anjiang",["anjiang","xian"]),
        visual("农民上山换种","seed-swap","anjiang",["anjiang","xian"]),
      ],sources:[prior,campus,dream],
    },
    {
      ...common,...basin,phase:"opening",heading:"那株稻长得好，留下的种子却长得高矮不一",
      when:"1961年夏 / 1962年 · 安江农校",area:"安江 / 沅水",
      opening:"本幕回看留种试验。植株形态是示意，未复刻试验布局和数量。",sites:["anjiang","yuan"],
      spoken:[
        say("先回看三年前。一九六一年夏，他在安江农校的田里挑到一株稻，穗大，颗粒饱满。第二年春天，他把这些种子播了下去，长出来的却高的高、矮的矮，没能长成最初那株的样子。"),
        say("袁隆平比较了后代的表现，推测最初那株可能是田间自然杂交出来的。杂交第一代长得好，拿它结的种子再种，后代的高矮、结穗就可能分开。他想试一条新路：有意让两种稻杂交。"),
      ],
      actions:[
        anjiang(null),
        {type:"river-feature",cue:null,place:"yuan",river:"Yuan",bounds:[109.90,27.19,110.38,27.49]},
        visual("穗大，颗粒饱满","large-panicle","anjiang",["anjiang"]),
        visual("把这些种子播了下去","plant-again","anjiang",["anjiang"]),
        visual("高的高、矮的矮","different-plants","anjiang",["anjiang"]),
        cast("袁隆平比较了后代","anjiang","袁隆平","yuan","比较留种后代","杂交第一代长得好"),
        visual("自然杂交出来的","natural-cross","anjiang",["anjiang"]),
        visual("后代的高矮、结穗就可能分开","generations","anjiang",["anjiang"]),
      ],sources:[campus,dream,interviews,xinhua],
    },
    {
      ...common,...basin,phase:"action",heading:"水稻多用自己的花粉，他们要找例外",
      when:"1964—1965年 · 安江逐穗寻找",area:"安江农校 / 周边农田",
      opening:"花和稻穗用简图表示。六个点是两年合计找到的六株。",sites:["anjiang"],
      spoken:[
        say("水稻通常用自己的花粉完成授粉。要让一株稻接收另一种稻的花粉，袁隆平想先找到自己不能提供有效花粉、仍可接受外来花粉的植株。这种情况叫雄性不育。"),
        say("一九六四和一九六五年的扬花季，他在安江农校和周围的农田一穗穗看。第二年，妻子邓哲也下田一起找。两年合起来，他们找到了六株天然雄性不育的稻。"),
      ],
      actions:[
        anjiang(null),
        visual("用自己的花粉完成授粉","self-pollen","anjiang",["anjiang"]),
        visual("接收另一种稻的花粉","other-pollen","anjiang",["anjiang"]),
        visual("这种情况叫雄性不育","sterile","anjiang",["anjiang"]),
        cast("他在安江农校和周围的农田","anjiang","袁隆平","yuan","检查花和稻穗","妻子邓哲"),
        visual("一穗穗看","field-search","anjiang",["anjiang"]),
        cast("妻子邓哲","anjiang","邓哲（邓则）","deng","1965年一起下田","两年合起来"),
        visual("找到了六株","six","anjiang",["anjiang"]),
      ],sources:[interviews,memoir,names,xinhua,paper],
    },
    {
      ...common,...basin,phase:"action",heading:"写成论文后，李必湖和尹华奇留下来一起试",
      when:"1966—1970年 · 安江",area:"安江农校",
      opening:"先找到六株，后成立三人研究小组。试验田格子为示意。",sites:["anjiang"],
      spoken:[
        say("一九六六年，袁隆平把观察写成《水稻的雄性不孕性》，发表在《科学通报》。后来，安江农校的两名学生李必湖和尹华奇，正式留下做助手。"),
        say("他们用找到的栽培稻反复配种。有的后代又能产生花粉，没法稳定地把不育特性留到下一代。安江的材料试了许多遍，他们开始把眼光投向野生稻。"),
      ],
      actions:[
        anjiang(null),
        visual("发表在《科学通报》","paper","anjiang",["anjiang"]),
        cast("学生李必湖和尹华奇","anjiang","李必湖","li","安江农校学生，后任助手","他们用找到的栽培稻"),
        cast("李必湖和尹华奇","anjiang","尹华奇","yin","安江农校学生，后任助手","他们用找到的栽培稻"),
        visual("正式留下做助手","team","anjiang",["anjiang"]),
        visual("反复配种","test-grids","anjiang",["anjiang"]),
        visual("有的后代又能产生花粉","unstable","anjiang",["anjiang"]),
        visual("把眼光投向野生稻","wild-search","anjiang",["anjiang"]),
      ],sources:[paper,memoir,xinhua,spread],
    },
    {
      ...common,...southRoute,phase:"action",heading:"往海南去，冬天还能接着下田",
      when:"1970年 · 湖南到海南",area:"湖南安江 / 海南岛南部",
      opening:"南下虚线只示安江与海南两地的方向。原南红农场取今三亚一带约位。",sites:["anjiang","nanhong"],
      spoken:[
        say("往南到海南，冬天也能继续种稻和做试验。一九七零年秋冬，他们把试验接到海南岛南部的南红农场，当时这里属于崖县，是今天的三亚一带。"),
        say("农场技术员冯克珊来听过袁隆平讲课。听到他们在找野生稻，他想起，农场附近水边有一种平常见过的草，像是他们要找的稻。"),
      ],
      actions:[
        anjiang(null),
        move("往南到海南",["anjiang","nanhong"],"安江往南到海南 · 方向示意","party"),
        visual("冬天也能继续种稻","south-winter","anjiang",["anjiang","nanhong"]),
        nanhong("南部的南红农场"),
        cast("农场技术员冯克珊","nanhong","冯克珊","feng","南红农场技术员","附近水边"),
        visual("来听过袁隆平讲课","farm-class","nanhong",["anjiang","nanhong"]),
        visual("农场附近水边","marsh","nanhong",["anjiang","nanhong"]),
      ],sources:[dream,xinhua,south,findWild],
    },
    {
      ...common,...hainan,phase:"action",heading:"李必湖和冯克珊在水塘边找到“野败”",
      when:"1970年11月 · 南红农场附近",area:"今海南三亚一带",
      opening:"铁路涵洞和水塘按记述作场景示意，地图只标农场所在区域。",sites:["nanhong"],
      spoken:[
        say("十一月，冯克珊和李必湖到农场附近的铁路涵洞旁，在水塘边找到一片正在开花的野生稻。他们发现，有三穗花不散粉。沿着稻秆往下看，三穗原来长在同一蔸上。"),
        say("两人把这一蔸稻连泥挖起，带回试验田，等进一步检查。"),
      ],
      actions:[
        nanhong(null),
        cast("冯克珊和李必湖到农场附近","nanhong","冯克珊","feng","带路去找野生稻","三穗花不散粉"),
        cast("和李必湖到农场附近","nanhong","李必湖","li","参与寻找和移栽","连泥挖起"),
        visual("在水塘边找到一片","culvert","nanhong",["nanhong"]),
        visual("三穗花不散粉","three-panicles","nanhong",["nanhong"]),
        visual("同一蔸上","same-root","nanhong",["nanhong"]),
        visual("连泥挖起","lift","nanhong",["nanhong"]),
      ],sources:[dream,south,findWild],
    },
    {
      ...common,...telegram,phase:"action",heading:"电报从海南发到北京，他赶回去和同事鉴定",
      when:"1970年11月 · 海南与北京",area:"海南南红农场 / 北京",
      opening:"线分别表示发电报和回海南的方向。未复原通信节点和具体行程。",sites:["nanhong","beijing"],
      spoken:[
        say("袁隆平那时在北京开会。海南发去电报，他收到消息就赶回南红农场。和同事再检查过，确认这是一株雄性不育的野生稻。袁隆平给它起名叫野败。"),
      ],
      actions:[
        nanhong(null),
        pin("在北京开会","beijing","北京 · 接到消息","yuan-research"),
        move("海南发去电报",["nanhong","beijing"],"电报向北 · 海南到北京","letter",{until:"赶回南红农场"}),
        visual("海南发去电报","telegram","nanhong",["nanhong","beijing"]),
        move("赶回南红农场",["beijing","nanhong"],"从北京南下海南 · 行程方向","party"),
        cast("和同事再检查过","nanhong","袁隆平","yuan","返回海南，与同事鉴定","起名叫野败"),
        visual("起名叫野败","wild-confirmed","nanhong",["nanhong","beijing"]),
      ],sources:[dream,spread,findWild],
    },
    {
      ...common,...network,phase:"action",heading:"野败材料分给各地，三项工作由协作单位接力",
      when:"1971—1973年 · 全国协作",area:"海南 / 湖南长沙 / 江西萍乡 / 江苏苏州",
      opening:"只画几处有记载的工作节点。三系图说明各自作用。",sites:["nanhong","changsha","pingxiang","suzhou"],
      spoken:[
        say("找到野败之后，湖南的协作组把材料分给各地试验。江西萍乡的颜龙安等人，接着培育出了能用的不育系和保持系。前一种用来接受别的稻株的花粉，后一种用来给不育系留种。"),
        say("还得找到第三种，叫恢复系。它和不育系配出来的种子，种下后要能正常结谷。各地一起选配，一九七三年，袁隆平在苏州的全国会议上报告，三系配套成功。"),
      ],
      actions:[
        nanhong(null),
        changsha("湖南的协作组"),
        move("把材料分给各地试验",["nanhong","changsha"],"海南到湖南 · 材料进入协作","grain",{tone:"yuan-seed",until:"还得找到第三种"}),
        pin("江西萍乡的颜龙安","pingxiang","萍乡 · 颜龙安团队","yuan-research"),
        move("江西萍乡的颜龙安",["nanhong","pingxiang"],"海南到萍乡 · 协作方向","grain",{tone:"yuan-seed",until:"在苏州的全国会议"}),
        cast("颜龙安等人","pingxiang","颜龙安","yan","萍乡农科所参与选育","还得找到第三种"),
        visual("培育出了能用的不育系和保持系","keep-line","pingxiang",["pingxiang","nanhong"]),
        visual("叫恢复系","restore-line","changsha",["pingxiang","changsha"]),
        pin("在苏州的全国会议","suzhou","苏州 · 全国水稻科研会议","yuan-research"),
        visual("三系配套成功","three-lines","suzhou",["changsha","pingxiang","suzhou","nanhong"]),
      ],sources:[research,yan,dream,interviews,spread],
    },
    {
      ...common,...trial,phase:"resolution",heading:"从桂东的小块试验田，到1976年全国推广",
      when:"1974—1976年 · 试种与推广",area:"湖南长沙 / 桂东",
      opening:"桂东是有报道的山区试种例子。田格数量不代表全国种植面积。",sites:["changsha","guidong"],
      spoken:[
        say("配套成功以后，还要把种子种到各地，看看在不同的田里长得怎样。湖南桂东是个山区县。郭名奇和县里的农技人员先在小块田里试种，收稻以后再对照常规稻看产量。"),
        say("一九七四年小田试种，次年扩大成多处示范。农技人员带着乡亲学怎么种，也得接着生产足够的种子。一九七六年，杂交稻开始在全国大面积推广。","resolution"),
      ],
      actions:[
        changsha(null),
        pin("湖南桂东是个山区县","guidong","桂东 · 试种所在县","yuan-field"),
        move("湖南桂东是个山区县",["changsha","guidong"],"由省城往南看桂东 · 试种案例","direction"),
        cast("郭名奇和县里的农技人员","guidong","郭名奇","guo","桂东农科所试种","一九七四年小田试种"),
        visual("先在小块田里试种","pilot","guidong",["changsha","guidong"]),
        visual("对照常规稻看产量","compare","guidong",["changsha","guidong"]),
        visual("次年扩大成多处示范","more-fields","guidong",["changsha","guidong"]),
        visual("全国大面积推广","rollout","guidong",["changsha","guidong"]),
      ],sources:[field,research,spread],
    },
    {
      ...common,...trial,phase:"aftermath",heading:"后来的人回到田里，接着试下一季",
      when:"2021年以后 · 湖南",area:"安江 / 长沙",
      opening:"长沙标杂交水稻研究团队所在区域。安江保留农校与试验田。",sites:["anjiang","changsha"],
      spoken:[
        say("二零二一年，袁隆平在长沙去世。李建武等团队成员继续做试验。要让一块田多收稻谷，也要试米好不好吃、换个地方还能不能种。","memory"),
        say("回到安江，农校的试验田还在。最早那一穗没能留下预想的种子，却留下了一个值得再试的问题。之后许多人换了地方，换了稻种，一季一季把试验接了下去。","memory"),
      ],
      actions:[
        changsha(null),
        cast("李建武等团队成员","changsha","李建武","jianwu","继续进行杂交稻栽培试验","回到安江"),
        visual("继续做试验","later","changsha",["changsha","anjiang"]),
        move("回到安江",["changsha","anjiang"],"向西回安江 · 导览回看"),
        anjiang("农校的试验田还在"),
        visual("最早那一穗","return","anjiang",["changsha","anjiang"]),
      ],
      relatedStories:[link("emotion-sent-third-front","三线建设")],
      sources:[later,campus,dream,xinhua],
    },
  ]);
}
