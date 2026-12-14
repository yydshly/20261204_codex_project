import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const zizhongId = "emotion-v4-zhang-zizhong";
export const zizhongTitle = "张自忠渡襄河";

const jingyu = ["白山市人民政府 · 靖宇县","https://www.cbs.gov.cn/sq/xzqh/jyx/201805/t20180519_323825.html"];
const gazetteer = ["《宜城县志》卷二 · 汉江沿岸的渡口","https://www.shidianguji.com/zh/book/NLG312001072851/chapter/1llqkw7jrcv8q"];
const yichengMap = ["宜城市区参考位置 · 地球在线","https://www.earthol.com/city-870.html"];
const battle = ["湖北省委党史研究室 · 张自忠尽忠报国英烈千秋","https://www.hbdsw.org.cn/jcfb/hhlc/201604/t20160401_97807.shtml"];
const war = ["抗日战争纪念网 · 枣宜会战与反攻宜昌","https://m.krzzjn.com/show-358-77320.html"];
const soldiers = ["《解放军报》· 电台兵刘忠厚的回忆","https://www.12371.cn/2015/10/15/ARTI1444868515858327.shtml"];
const fed = ["《人民政协报》· 张自忠殉国","https://dangshi.people.com.cn/n1/2017/0720/c85037-29418191.html"];
const facsimile = ["《抗日战争名将档案全纪录》· 致冯治安信影印","https://www.krzzjn.com/uploadfile/2018/0928/20180928105746958.pdf#page=46"];
const dispatch = ["《人民日报》· 重读抗战家书，张自忠致冯治安信","https://dangshi.people.com.cn/n/2015/0707/c85037-27264768-2.html"];
const address = ["《中国档案报》· 张自忠昭告全体将士的亲笔信","https://www.krzzjn.com/show-2294-105442.html"];
const paper = ["《人民日报》2025年6月18日第20版 · 致部属亲笔信引文","https://paper.people.com.cn/rmrb/pc/attachement/202506/18/873af366-cb87-44b8-88f8-a004e7bf7b01.pdf#page=1"];
const crossing = ["《张自忠传》· 渡襄河，窑湾渡口的记述","https://mooc1.chaoxing.com/mooc-ans/ztnodedetailcontroller/visitnodedetail?_from_=&courseId=90050898&knowledgeId=90051045&rtag="];
const kin = ["国史馆 · 张廉红《张自忠上将生平纪实》","https://www.drnh.gov.tw/var/file/3/1003/img/10/209960124.pdf#page=18"];
const front = ["新华网 · 寻访张自忠殉国地","https://www.xinhuanet.com/20250826/8e5e654f67d240319eb74fd5de66b864/c.html"];
const park = ["湖北党史网 · 张自忠殉国处纪念园与同难官兵公墓","https://www.hbdsw.org.cn/jcfb/hsly/202103/t20210301_171557.shtml"];
const parkMap = ["殉国处纪念园参考位置 · Mapcarta","https://mapcarta.com/W1558460863"];
const coffin = ["湖北省政协文史资料 · 忆张自忠将军灵柩经过宜昌","https://hbzx.gov.cn/49/2014-09-15/5755.html"];
const grave = ["重庆市人民政府 · 北碚梅花山张自忠陵园","https://www.cq.gov.cn/zwgk/zfxxgkml/zdlyxxgk/ggwh/wh/zxdt/202509/t20250904_14968511.html"];
const next = ["盐田档案与史志信息网 · 1941年9月25日狼牙山五壮士","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735105.html"];

const places = {
  mengjiang:place("濛江 · 今吉林靖宇县",[126.811,42.386],jingyu,"接上杨靖宇篇末。此处只作地图转场。","right"),
  yicheng:place("宜城 · 湖北",[112.252,31.713],yichengMap,"汉水西侧的县城参照。渡河区域、南瓜店另标。","left"),
  xiangyang:place("襄阳 · 汉水沿岸",[112.15,32.01],battle,"位于宜城上游。当地又把流经这一带的汉水称为襄河。","left"),
  zaoyang:place("枣阳 · 鄂北",[112.75,32.13],war,"会战前一阶段的主要争夺区域。","right"),
  xinyang:place("信阳 · 豫南",[114.09,32.14],soldiers,"1940年5月日军发起进攻的地点之一，只标方位。","right"),
  suixian:place("随县 · 今随州一带",[113.38,31.72],soldiers,"1940年5月日军发起进攻的地点之一。","right"),
  zhongxiang:place("钟祥 · 汉水两侧",[112.59,31.17],soldiers,"1940年5月日军发起进攻的地点之一。","right"),
  yichang:place("宜昌 · 三峡东口",[111.28,30.72],coffin,"长江水路入川前的门户。5月灵柩在此换船，6月宜昌被日军占据。","left"),
  wuhan:place("武汉 · 日军占领",[114.29,30.57],war,"日军第十一军以武汉为重要据点。","right"),
  huaipu:place("快活铺 · 钟祥北部",[112.33,31.47],fed,"以钟祥北部标总部所在区域。5月6日信末署快活铺。","left"),
  west:place("襄河西岸 · 宜城段",[112.29,31.721],crossing,"渡河起侧示意。记述有官庄、窑湾两种写法，图中取宜城河段。","left"),
  east:place("襄河东岸 · 宜城段",[112.38,31.729],crossing,"用现代河道说明由西向东，仅标渡河方向。","right"),
  river:place("襄河 · 汉水",[112.333,31.725],gazetteer,"按底图现代汉水河道定位。","right"),
  nangua:place("南瓜店 · 十里长山",[112.379,31.835],park,"宜城东北罗屋村，通过纪念园标战场一带。","right"),
  rescue:place("陈家集 · 峪山一带",[112.43,31.96],soldiers,"伤员获救以襄阳峪山陈家集所在区域示意。","right"),
  chongqing:place("重庆 · 长江岸",[106.57,29.55],coffin,"沿江转运的城市节点。","left"),
  beibei:place("梅花山 · 重庆北碚",[106.40,29.83],grave,"安葬地，标北碚城区一带。","left"),
  langya:place("狼牙山 · 今河北易县",[115.16,39.14],next,"下篇转到1941年的河北，此处标山区约位。","right"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"zizhong-"+id,bounds,start,compactStart},
});
const transition = lens("from-northeast",[90,18,136,51],[119.3,36.4,1.52],[119.3,41,.96]);
const hubei = lens("hubei",[110.3,30.1,115.3,33],[112.55,31.56,.92],[112.52,32.52,.69]);
// The 015 basemap's simplified Han river, clipped to the Yicheng reach.
const hanReach = [[112.183,31.822],[112.177,31.797],[112.216,31.78],[112.268,31.738],
  [112.337,31.724],[112.354,31.714],[112.37,31.692],[112.407,31.607]];
const shore = lens("shore",[112.16,31.55,112.54,31.86],[112.331,31.71,.96],[112.329,31.808,1.03]);
const hq = lens("headquarters",[111.98,31.28,112.65,32],[112.33,31.64,.93],[112.32,31.754,.68]);
const hill = lens("hill",[112.095,31.65,112.62,32.02],[112.344,31.81,.91],[112.36,31.97,.68]);
const yangtze = lens("yangtze",[104.5,28.4,113.3,32.8],[109.36,30.63,.92],[109.1,32.23,.69]);
const memory = lens("memory",[104,27,119,41],[111.7,34,.89],[110.5,37,.66]);
const base = {
  map:"wartime-control",segment:0,mapLayout:"zizhong",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{
    src:"assets/tour/portraits/republic-zizhong.svg",cellSize:96,columns:8,
    roles:["commander","deputy","soldier","adviser","orderly","villager","radio","officer"],
    caption:"人物为身份示意。河道来自现代底图。渡口、行军和转运以区域和方向示意。",
  },
};
const pin = (cue,place,label,owner="place") => ({type:"city-control",cue,place,label,owner:"zizhong-"+owner});
const actor = (cue,place,name,role,detail,until) => ({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(126,55+name.length*14,55+detail.length*11),
});
const route = (cue,path,direction,tone,until,options={}) => ({
  ...arrow(cue,path,direction,"zizhong-"+tone,options.water?"boat":"direction",until),
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,travelMs:2200,channelClearance:8,...options,
});
const panel = (cue,state,place,properties={}) => ({
  type:"zizhong-visual",cue,state,place,locate:false,panelHeight:144,...properties,
});
const position = (cue,view,compactView,guidance) => ({type:"guidance",cue,view,compactView,guidance});

export function zizhongEpisode(quote) {
  const toFeng = "以后公私均得请我弟负责。由现在起，以后或暂别，或永离，不得而知。";
  return episode(places,[
    {
      ...base,...transition,phase:"opening",when:"1940年5月",area:"吉林濛江 / 湖北宜城",
      heading:"从随身的笔记，到还没渡河时写下的信",caption:"由东北转到湖北 · 导览转场",sites:["mengjiang","yicheng"],
      opening:"从杨靖宇留下的笔记转到张自忠渡河前的信。两份文字都记着队伍，但写信的人还要决定过不过眼前的河。",
      spoken:[
        say("上一回，我们在吉林濛江，读到杨靖宇留下的笔记。现在把地图转向西南，时间来到一九四〇年五月。","context"),
        say("在湖北宜城，有一条当地叫襄河的河，就是汉水的一段。张自忠写信说，自己要过河。河对岸出了什么事？"),
      ],
      actions:[
        pin(null,"mengjiang","濛江 · 上一篇","hub"),panel("杨靖宇","notebook","mengjiang"),
        position("转向西南",[116.7,36.3,1.46],[116.7,41,1.02],"从吉林濛江转到湖北宜城。"),
        pin("湖北宜城","yicheng","宜城 · 湖北","hub"),panel("湖北宜城","turn","yicheng"),panel("写信","why","yicheng"),
      ],
      sources:[jingyu,gazetteer,yichengMap,paper],
    },
    {
      ...base,...hubei,phase:"action",when:"1940年5月初",area:"鄂北 / 汉水 / 长江上游",
      heading:"枣阳在北，宜昌是长江入川的门户",caption:"五月初 · 日军来向和枣宜位置",sites:["wuhan","xinyang","suixian","zhongxiang","zaoyang","xiangyang","yichang"],
      opening:"先用枣阳、宜昌认出两段战场。汉水流向武汉，长江的另一头通三峡和四川。",
      spoken:[
        say("日军已经占了武汉。再看北面的枣阳，和长江边的宜昌。船从宜昌往上游走，过三峡，就能进四川。"),
        say("五月初，日军从信阳、随县和钟祥几个方向发起进攻，要打击驻在鄂北的中国第五战区部队。枣阳先成了争夺的地方。"),
        say("再看襄阳以南的汉水。张自忠是第三十三集团军总司令，当时也管第五战区的右翼部队，要负责襄河沿线的防守。"),
      ],
      actions:[
        pin("占了武汉","wuhan","武汉 · 已沦陷","pressure"),panel("占了武汉","wuhan","wuhan"),
        pin("北面的枣阳","zaoyang","枣阳","hub"),pin("长江边的宜昌","yichang","宜昌 · 三峡东口","hub"),panel("过三峡","gorge","yichang"),
        pin("信阳","xinyang","信阳","pressure"),pin("随县","suixian","随县","pressure"),pin("钟祥","zhongxiang","钟祥","pressure"),
        panel("几个方向","front","zaoyang"),panel("先成了争夺","zao","zaoyang"),
        pin("襄阳以南","xiangyang","襄阳 · 汉水"),pin("襄阳以南","yicheng","宜城","hub"),
        actor("张自忠是","yicheng","张自忠","commander","第三十三集团军"),panel("沿线的防守","defend","yicheng"),
      ],
      sources:[war,battle,soldiers,fed],
    },
    {
      ...base,...hq,phase:"action",when:"1940年5月1日",area:"汉水西岸 / 河东部队",
      heading:"第一封信，写给守在各处的官兵",caption:"信里所说的河东 · 汉水东岸",sites:["huaipu","east"],
      opening:"总部在河西，一部分官兵已经在河东。会战打响时，张自忠给他们写下了自己的打算。",
      spoken:[
        say("总部在襄河西岸，快活铺一带。河东也有他的部队。五月一日，他写信告诉全体将士，如果敌人进犯，自己会到河东去，和大家一起担这个风险。"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"huaipu","快活铺一带 · 总部","hub"),panel("总部在","office","huaipu"),pin("河东也有","east","襄河东岸 · 所部"),
        panel("五月一日","mayone","huaipu"),panel(quote.text,"firstwords","huaipu",{text:quote.text}),
      ],
      sources:[fed,address,paper],
    },
    {
      ...base,...hq,phase:"action",when:"1940年5月6日",area:"快活铺 / 襄河东岸",
      heading:"第二封信，请冯治安接住总部的事",caption:"五月六日亲笔信 · 给副总司令冯治安",sites:["huaipu","east"],
      opening:"河东吃紧。快活铺留下的另一封信，解释了他为什么亲自去，也答了走后谁负责。",
      spoken:[
        say("日军从钟祥方向往北，河东部队已经接战。五月六日，张自忠在快活铺给副总司令冯治安写信。"),
        say("他说，战区作战有这个需要，自己也有这份责任，所以决定过河。他打算去联络河东的几支部队，分担前线的压力。临了，他把公事私事都托给了冯治安。"),
        say(toFeng,"quote"),
      ],
      actions:[
        pin(null,"huaipu","快活铺一带 · 总部","hub"),panel("往北","north","east"),
        actor("张自忠在","huaipu","张自忠","commander","写信人","冯治安写信"),
        actor("冯治安写信","huaipu","冯治安","deputy","副总司令"),
        panel("五月六日","maysix","huaipu",{material:"zizhong-feng-letter"}),panel("这份责任","reason","huaipu",{material:"zizhong-feng-letter"}),panel("托给","entrust","huaipu",{material:"zizhong-feng-letter"}),
        panel(toFeng,"lastwords","huaipu",{text:toFeng,material:"zizhong-feng-letter"}),
      ],
      sources:[dispatch,facsimile,fed,crossing],
    },
    {
      ...base,...shore,phase:"action",when:"1940年5月7日",area:"宜城 / 汉水两岸",
      heading:"人从西岸出发，横过汉水",caption:"渡口按宜城河段约位 · 双岸参照为现代河道",sites:["yicheng","west","river","east"],
      opening:"现在把地图推近。先认宜城县城，再看城东的汉水。沿虚线横过去，才到信里提到的河东。",
      spoken:[
        say("五月七日，张自忠率一部分官兵来到宜城一带。看图上这段蓝线，襄河就在县城东边。"),
        say("资料对渡口的写法有官庄，也有窑湾。这里标宜城河段。部队从西岸上船，向东渡过襄河。"),
        say("上了东岸，他们沿河东一带向北，往枣阳附近接应友军。接下来这些天，战场不断变化，不能从地图上画出每个士兵走过的路。"),
      ],
      actions:[
        pin(null,"yicheng","宜城县城","hub"),{type:"river-feature",cue:"蓝线",place:"river",label:false,coordinates:hanReach},
        pin("城东边","river","襄河 · 汉水","water"),panel("蓝线","han","river"),
        pin("渡口的写法","west","西岸 · 渡河区域","hub"),panel("渡口的写法","ferry","west"),
        route("从西岸上船",["west","east"],"向东渡襄河","cross","上了东岸",{water:true,via:{east:"渡过襄河"}}),
        pin("渡过襄河","east","东岸 · 部队抵达","hub"),panel("从西岸上船","boat","river"),
        actor("上了东岸","east","张自忠","commander","已到河东"),panel("向北","toeast","east"),
      ],
      sources:[fed,crossing,gazetteer],
    },
    {
      ...base,...hill,phase:"resolution",when:"1940年5月16日",area:"宜城东北 / 南瓜店",
      heading:"十里长山脚下，没能等到援军",caption:"南瓜店以罗屋村纪念园约位 · 不绘逐日战斗路线",sites:["yicheng","east","nangua"],
      opening:"渡过汉水九天后，回到宜城东北的南瓜店。这里是十里长山一带，张自忠和身边的将士被日军围住。",
      spoken:[
        say("到了五月十六日，战事打到了宜城东北，十里长山下的南瓜店。张自忠和跟在身边的官兵被日军包围。","resolution"),
        say("国史馆刊载的家属纪实提到，有位年轻的少将参谋叫张敬。该撤的时候，他留在了张自忠身边。","resolution"),
        say("援军没能赶到。张自忠负伤后仍留在前线，当天牺牲。张敬也战死了。身边还有官兵伤亡，留下来的材料只能认出一部分人。","resolution"),
      ],
      actions:[
        pin(null,"yicheng","宜城","hub"),pin("十里长山","nangua","南瓜店 · 十里长山","hub"),panel("十里长山","hill","nangua"),
        panel("包围","closed","nangua"),actor("张敬","nangua","张敬","adviser","少将参谋","援军没能"),
        panel("他留在了","stay","nangua"),panel("援军没能","wait","nangua"),
        actor("张自忠负伤","nangua","张自忠","commander","留在前线","张敬也战死"),
        panel("当天牺牲","fell","nangua"),panel("张敬也战死","loss","nangua"),
      ],
      sources:[battle,kin,front],
    },
    {
      ...base,...hill,phase:"aftermath",when:"1940年5月 · 战后",area:"南瓜店 / 峪山陈家集",
      heading:"有人负伤活了下来，是村民把他抬出去的",caption:"陈家集按峪山一带约位 · 电台兵和村民的回忆",sites:["nangua","rescue"],
      opening:"当时的部队记录了伤亡。村民的讲述还留下了另一个人的名字，副官马孝堂。",
      spoken:[
        say("再往北看，峪山陈家集一带。张自忠身边的副官马孝堂负了重伤，还活着。日军离开后，村民尚礼堂和王心角等人把他救了出来。","memory"),
        say("电台兵刘忠厚回忆，自己遇上了他们，用电台往上报告，伤员随后被送去抢救。没有留下多少人的姓名，但这一次，是村民先伸了手。","memory"),
      ],
      actions:[
        pin(null,"nangua","南瓜店","hub"),pin("峪山陈家集","rescue","陈家集 · 峪山一带","hub"),panel("峪山陈家集","village","rescue"),
        actor("马孝堂","rescue","马孝堂","orderly","张自忠的副官","尚礼堂"),
        panel("负了重伤","wounded","rescue"),actor("尚礼堂","rescue","尚礼堂等村民","villager","救出伤员","电台兵"),
        panel("救了出来","carry","rescue"),actor("刘忠厚","rescue","刘忠厚","radio","用电台报告"),
        panel("电台往上报告","radio","rescue"),panel("送去抢救","aid","rescue"),
      ],
      sources:[kin,soldiers],
    },
    {
      ...base,...yangtze,phase:"aftermath",when:"1940年5月至6月",area:"南瓜店 / 宜昌 / 重庆",
      heading:"宜昌江边的人，把灵柩送上了船",caption:"沿长江转运方向 · 宜城到宜昌只标两地",sites:["nangua","yichang","chongqing","beibei"],
      opening:"当初写信，他把走后的事交给冯治安。后来，是留下的人处理善后，军人和宜昌百姓送他最后一程。",
      spoken:[
        say("张自忠牺牲的消息传开，师长黄维纲带人寻回了他的遗体。灵柩运到宜昌，城里的军民到江边相送。","memory"),
        say("从这里换船，沿长江上溯，送到重庆。后来他葬在北碚梅花山。","memory"),
        say("枣宜会战还在继续。到了六月，宜昌落入日军手里，长江上游的门户也丢了。","memory"),
      ],
      actions:[
        pin(null,"nangua","南瓜店","hub"),actor("黄维纲","nangua","黄维纲","officer","带队寻回遗体","运到宜昌"),
        panel("寻回了","retrieve","nangua"),pin("运到宜昌","yichang","宜昌 · 登船转运","hub"),panel("江边相送","farewell","yichang",{material:"zizhong-yichang-farewell"}),
        route("沿长江上溯",["yichang","chongqing"],"沿长江上溯","water",null,{water:true,riverTrack:"Yangtze",via:{chongqing:"送到重庆"}}),
        pin("送到重庆","chongqing","重庆","hub"),panel("沿长江上溯","upstream","yichang"),
        pin("北碚梅花山","beibei","北碚 · 梅花山","hub"),panel("北碚梅花山","grave","beibei"),
        pin("落入日军","yichang","宜昌 · 6月失守","pressure"),panel("落入日军","lost","yichang"),
      ],
      sources:[fed,kin,coffin,grave,war,front],
    },
    {
      ...base,...memory,phase:"aftermath",when:"今日回望 / 1941年9月",area:"宜城 / 河北易县",
      heading:"墓碑也记着和他一起战死的官兵",caption:"从南瓜店转看河北易县 · 导览转场",sites:["nangua","langya"],
      opening:"回到十里长山。这里的纪念园里，除了将军，还有一座墓记着同难的官兵。",
      spoken:[
        say("今天回到南瓜店，十里长山的纪念园里，还有一座同难官兵公墓。纪念一位将军的同时，那里也记下了与他一同牺牲的将士。","memory"),
        say("下一篇，把地图拉向河北易县，时间来到一九四一年九月。去狼牙山看看，留下掩护队伍和百姓转移的五名战士。","transition"),
      ],
      actions:[
        pin(null,"nangua","南瓜店 · 纪念园","hub"),panel("纪念园","park","nangua"),
        panel("同难官兵","soldiers","nangua"),
        position("下一篇",[113.65,35.5,1.26],[113.65,38.4,.72],"由湖北转到河北。"),
        pin("河北易县","langya","狼牙山 · 河北易县","hub"),panel("狼牙山","next","langya"),
      ],
      sources:[park,parkMap,next],relatedStories:[link("emotion-v4-langyashan","狼牙山五壮士")],
    },
  ],{eraLabel:"民国 · 枣宜会战",shortLabels:true});
}
