import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {panTerritories} from "./pan-territories.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const xuGuangqiId="emotion-sent-xu-guangqi";
export const xuGuangqiTitle="徐光启 · 从一条线到一部历书";

const life=["《明史》卷二五一 · 徐光启传","https://zh.wikisource.org/wiki/明史/卷251#徐光啟"];
const home=["上海市民政局 · 上海县旧城与徐光启","https://mzj.sh.gov.cn/2023bsmz/20230529/c36543def44b49848c345d6c368d1d5e.html"];
const palace=["故宫博物院 · 《几何原本》与译者","https://www.dpm.org.cn/ancient/mingqing/142246.html"];
const definitions=["《几何原本》卷一 · 界说","https://www.shidianguji.com/zh/book/NA10530/chapter/1m7q9ryvay14m"];
const geometry=["《几何原本》卷一 · 第一题","https://www.shidianguji.com/book/CADAL01020752/chapter/1labh3qecxv6q"];
const variants=["宋义、季志刚《公元1607年汉译〈几何原本〉定义研究》","https://jdn.ucas.ac.cn/images/emp/20170201.pdf#page=3"];
const preface=["《题几何原本再校本》原文 · 《汉语基督教学术论评》第9期","https://www.philewar.org/pneuma/pneuma9.pdf#page=26"];
const farmingSource=["中国科学院自然科学史研究所 · 《农政全书》","https://agri-history.ihns.ac.cn/books/treatise%20records/nongzhenquanshu.htm"];
const cuttings=["《古今图书集成·草木典》卷五四 · 徐光启论甘薯","https://zh.wikisource.org/zh-hans/欽定古今圖書集成/博物彙編/草木典/第054卷"];
const calendar=["中国科学院自然科学史研究所 · 徐光启与历法改革","https://agri-history.ihns.ac.cn/agriculturists/xgq.htm"];
const observatory=["《徐光启与〈崇祯历书〉的修撰》· 日食与历局","https://www.chinawriter.com.cn/n1/2023/1123/c442005-40124092.html"];
const park=["上海市绿化和市容管理局 · 光启公园与纪念馆","https://lhsr.sh.gov.cn/ywdt/20210916/6c6f6000-84b1-4758-a55c-d12110d421b4.html"];
const liaodong=["《明史》卷二五九 · 袁应泰传","https://zh.wikisource.org/zh-hans/明史/卷259"];
const shantang=["苏州市人民政府 · 吴文化地名保护名录","https://www.suzhou.gov.cn/szsrmzf/gbzfwj/202208/729d8227259f4b5ba408938eb4309849.shtml"];

const loc=(name,coords,source,description,side,precision="city")=>({...place(name,coords,source,description,side),precision});
const places={
  shantang:loc("苏州山塘 · 葛成墓一带",[120.581,31.331],shantang,"上一篇的山塘街，只作篇间定位。","left","region"),
  shanghai:loc("上海县 · 今上海旧城",[121.488,31.225],home,"明代属松江府；徐光启出生在县城内。返乡试种按上海县标位。","right"),
  beijing:loc("京师 · 今北京",[116.398,39.916],palace,"合译《几何原本》、后来开历局的一座城。城市点用于定位。","right"),
  nanjing:loc("应天府 · 今南京",[118.796,32.052],observatory,"1629年日食推算记录涉及的另一座城市。","left"),
  memorial:loc("光启公园 · 徐光启墓与纪念馆",[121.431,31.189],park,"上海市徐汇区南丹路17号，以公园所在区域标位。","left","region"),
  shenyang:loc("沈阳 · 1621年失守",[123.454,41.795],liaodong,"取沈阳旧城一带。","right"),
  liaoyang:loc("辽阳 · 1621年失守",[123.182,41.274],liaodong,"取辽阳旧城一带。","right"),
  ming1588:loc("明",[109.8,33.3],atlas,"1588—1594年的明代疆域样本，用于万历时期的方位参照。","left","region"),
  ming1626:loc("明",[112.2,34.5],atlas,"1626年例，供崇祯初年与辽东篇间定位。","left","region"),
  jin1626:loc("后金",[125.5,44.4],atlas,"采用1626年例，后金的范围随时期变化。","right","region"),
  joseon1622:loc("朝鲜",[128.1,39.0],atlas,"采用1622年例，作为辽东东面的方位参照。","right","region"),
};
const polity=(territories,entries)=>({
  initialTerritories:entries.map(([key])=>key),
  contextMap:{replaceTerritories:true,territories,principal:entries[0][0],
    references:entries.map(([place,name,color])=>({place,name,idleLabel:name,color}))},
});
const earlier=polity(panTerritories,[["ming1588","明","#b5694d"]]);
const later=polity(lateMingTerritories,[["ming1626","明","#b5694d"],["jin1626","后金","#816780"],["joseon1622","朝鲜","#6b8b83"]]);
const art={src:"assets/tour/portraits/ming-xu-guangqi.svg",cellSize:96,columns:3,
  roles:["xu","ricci","editor"],caption:"按人物身份绘制的角色示意"};
const base={map:"ming-beijing",mapLayout:"xu-guangqi",physical_map:true,prioritizeCityLabels:true,characterArt:art};
const lens=(id,bounds,start,compactStart,locatorOverview,fullMapContext=earlier)=>({
  regionalCamera:{id:xuGuangqiId+"-"+id,bounds,start,compactStart},
  contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext,
});
const east=lens("east",[119.83,30.52,122.08,32.03],[121.04,31.34,1.03],[121.03,31.43,.94],"苏州在上海旧城的西面");
const north=lens("north",[109.3,25.6,125.2,44.2],[117.9,35.4,.97],[118,35.94,.89],"从长江口向北到京师");
const capital=lens("capital",[115.31,38.87,117.42,41.08],[116.37,40.08,.97],[116.38,40.1,.91],"京师 · 合译与再校");
const farm=lens("farm",[120.66,30.48,122.0,31.96],[121.37,31.38,1.06],[121.46,31.42,.93],"松江府上海县 · 家乡试种范围");
const sky=lens("calendar",[110.4,28.8,126.6,43.3],[117.7,37.01,.98],[117.45,37.85,.90],"顺天府是京师，应天府是南京",later);
const memory=lens("park",[121.22,30.94,121.7,31.46],[121.42,31.24,1.05],[121.44,31.25,.95],"上海市徐汇区 · 光启公园");
const border=lens("handoff",[111.0,34.5,130.8,45.5],[121.3,40.8,1],[121.3,41.03,.88],"从京师向东北转入辽东",later);
const pin=(cue,site,label,owner="xu-city")=>({type:"city-control",cue,place:site,label,owner});
const stage=(cue,state,site="beijing")=>({type:"xu-guangqi-visual",cue,state,place:site,locate:false});
const trip=(cue,nodes,direction,until)=>({
  ...arrow(cue,nodes,direction,"planned","party",until),compact:true,priorityLabel:true,travelMs:4500,
});
const person=(cue,role,name,job,until,site="beijing",slot="lead")=>({
  ...character(cue,site,name,role,job,until),slot,
});

export function xuGuangqiEpisode(quote){
  return episode(places,[
    {
      ...base,...east,...earlier,physical_map:false,
      phase:"opening",when:"万历后期 · 松江府与京师",area:"苏州山塘 / 上海旧城",
      heading:"从苏州往东，到徐光启的家乡",
      opening:"在长江口找到松江府上海县，再看读书人徐光启后来去哪里做官。",
      caption:"明代疆域取1588—1594年例 · 苏州到上海为篇间镜头方向",sites:["shantang","shanghai"],
      spoken:[
        say("上一回在苏州山塘，我们从织机看到了织工的饭钱。现在向东看长江口，到松江府的上海县。徐光启就出生在这座县城。这里是明代江南的一处旧县城，今天还能在上海找到这片区域。","context"),
        say("徐光启后来考中进士，进入京师的翰林院。把地图从上海拉到北边的京师；他在那里和一位从意大利来的传教士利玛窦合作，把一本讲图形和推理的算书译成中文。","action"),
      ],
      actions:[
        pin(null,"shantang","苏州山塘 · 上一篇"),
        {...callout("向东看长江口","视线向东 → 松江府上海县"),view:[121.27,31.39,1.08]},
        pin("松江府的上海县","shanghai","松江府 · 上海县"),
        person("徐光启就出生","xu","徐光启","上海县人","进入京师的翰林院","shanghai"),
        stage("进入京师的翰林院","northward","shanghai"),
      ],
      sources:[life,home,palace],
    },
    {
      ...base,...north,...earlier,physical_map:false,
      phase:"action",when:"万历后期 · 入京与合译",area:"上海县 / 京师",
      heading:"利玛窦口译，徐光启写成中文",
      opening:"循上海至京师的北上方向，近看两人怎样处理同一张图。",
      caption:"北上路线仅连两地 · 合译标京师城区",sites:["shanghai","beijing"],
      spoken:[
        say("从上海向北到京师。这条虚线只指两地的方向。利玛窦带来的是拉丁文的《几何原本》。书里每逢用到点、线这样的名称，先要交代它是什么意思，随后才用它来说明图形。","context"),
        say("利玛窦口头讲解，徐光启用中文写下来，两人再一起核对。翻译时得想清楚，原文的一句话，怎样写成中文，读者才能沿着图一步步验下去。","action"),
      ],
      actions:[
        pin(null,"shanghai","上海县 · 徐光启故乡"),
        trip("从上海向北到京师",["shanghai","beijing"],"上海向北 → 京师 · 方位示意","利玛窦口头讲解"),
        pin("从上海向北到京师","beijing","京师 · 合译地"),
        person("利玛窦带来","ricci","利玛窦","意大利来华传教士","利玛窦口头讲解","beijing","ricci"),
        stage("先要交代它是什么意思","terms"),
        stage("利玛窦口头讲解","dictate"),
        person("徐光启用中文","xu","徐光启","笔录、推敲中文","读者才能"),
        stage("用中文写下来","draft"),
        stage("两人再一起核对","review"),
      ],
      sources:[palace,definitions,variants],
    },
    {
      ...base,...capital,
      phase:"action",when:"1607年 · 《几何原本》前六卷刊行",area:"京师 / 书案上的图",
      heading:"给一条线，怎么作出三边等长的三角形",
      opening:"按卷一第一题画两道圆弧、标出交点，再逐边核对。甲、乙、丙沿用书中点名。",
      caption:"据《几何原本》卷一第一题重绘 · 取圆的上方交点",sites:["beijing"],
      spoken:[
        say("看卷一第一题。给定甲乙一条线，要画出三边等长的三角形。先用甲乙的长度作半径，从甲、乙两端各画一道圆弧。两弧在上方相交的地方，记作丙。","context"),
        say("从丙分别连到甲和乙，两条新线分别是两个圆的半径，都和刚才的甲乙一样长。书里先告诉读者怎样画，再交代为什么三边相等。一六零七年，这样的题目随《几何原本》前六卷刊行。","action"),
      ],
      actions:[
        pin(null,"beijing","京师 · 几何原本前六卷"),
        stage("甲乙一条线","baseline"),
        stage("各画一道圆弧","arcs"),
        stage("记作丙","meeting"),
        stage("从丙分别连到甲和乙","triangle"),
        stage("为什么三边相等","proof"),
        stage("前六卷刊行","printed"),
      ],
      sources:[geometry,variants],
    },
    {
      ...base,...north,...earlier,physical_map:false,
      phase:"action",when:"1607年以后 · 回乡守丧、试种",area:"京师 / 松江府上海县",
      heading:"父亲去世，徐光启从京师返乡",
      opening:"先看从京师到上海县的南归方向，再到下一幕观察试种。",
      caption:"返乡虚线示走向 · 农事只标上海县一带",sites:["beijing","shanghai"],
      spoken:[
        say("同在一六零七年，徐光启的父亲去世。他从京师南下，回到上海守丧，在家乡拿不同的作物试种。甘薯已经有人种了，他关心的是遇到粮食欠收的时候，能不能拿它补口粮。","context"),
      ],
      actions:[
        pin(null,"beijing","京师 · 归乡前"),
        trip("从京师南下",["beijing","shanghai"],"京师向南 → 上海县 · 归乡方向","甘薯已经有人种"),
        pin("回到上海守丧","shanghai","上海县 · 家乡试种"),
        stage("能不能拿它补口粮","famine","shanghai"),
      ],
      sources:[farmingSource,cuttings],
    },
    {
      ...base,...farm,
      phase:"action",when:"1607年以后 · 上海县试种",area:"松江府上海县",
      heading:"薯藤怎么扎根，来年从哪儿取种",
      opening:"镜头落到上海县附近，把记录里的藤节、根和留种画出来。",
      caption:"农事只标上海县一带 · 土壤剖面为示意",sites:["shanghai"],
      spoken:[
        say("他把办法写进《甘薯疏》。图上看一段薯藤，贴着地的藤节可以生根。剪下藤蔓，可以接着栽种。还得把能用的种苗留到下一季。种下去、收起来，再把来年能不能种的问题写进书里。","action"),
      ],
      actions:[
        pin(null,"shanghai","上海县 · 家乡试种"),
        stage("贴着地的藤节可以生根","root","shanghai"),
        stage("剪下藤蔓","cut","shanghai"),
        stage("把能用的种苗留到下一季","save","shanghai"),
      ],
      sources:[farmingSource,cuttings],
    },
    {
      ...base,...capital,
      phase:"action",when:"1610—1611年 · 译者离世与再校",area:"京师 / 利玛窦校稿",
      heading:"回京没见到故人，见到他亲手校过的字",
      opening:"沿初刻、利玛窦改稿、徐光启再校看同一部书的先后版本。",
      caption:"版本递进据徐光启题记 · 文字按原声呈现",sites:["beijing"],quote,
      spoken:[
        say("再回京师。徐光启后来在题记里写，利玛窦曾把校正稿寄给他。等他北上，利玛窦已经去世。留下的书里还有一本，上面看得到利玛窦亲手改的字。徐光启想起两人灯下相对的日子。","context"),
        say(quote.text,"quote"),
        say("一六一一年，他和利玛窦的两位同伴一起再读一遍，补订旧稿。他在篇末说，还不知道会在哪一年、由谁接着译。","resolution"),
      ],
      actions:[
        pin(null,"beijing","京师 · 再校"),
        stage("利玛窦曾把校正稿寄给他","sentDraft"),
        stage("利玛窦已经去世","absence"),
        stage("亲手改的字","corrections"),
        {...stage(quote.text,"quote"),cueKind:"quote",text:quote.text},
        stage("补订旧稿","secondEdition"),
        stage("由谁接着译","unfinished"),
      ],
      sources:[preface,variants],
    },
    {
      ...base,map:"qing-before",...sky,...later,physical_map:false,
      phase:"action",when:"1629—1633年 · 验看日食与修历",area:"顺天府（北京） / 应天府（南京）",
      heading:"日食发生时，拿什么检验历法",
      opening:"地图标出京师和南京，动画示意日食遮掩；用预报、观测、修订解释修历。",
      caption:"政权范围取明、后金1626年例及朝鲜1622年例 · 日食图为原理示意",sites:["beijing","nanjing"],
      spoken:[
        say("十八年后，一六二九年发生日食。图上的顺天府是北京，应天府是南京。日食时，月亮从太阳前面经过，把一部分日面遮住。旧法预报的时刻没对上，徐光启用的西法推算更接近实际观测。","context"),
        say("朝廷在京师开设历局，命徐光启督修。李之藻等人参加，把书里的算法同观测数据放在一起比较。徐光启在一六三三年病逝，没等到新历施行。李天经接手，和历局的人把编修继续做了下去。","resolution"),
      ],
      actions:[
        pin(null,"beijing","顺天府 · 京师"),
        pin("应天府是南京","nanjing","应天府 · 南京"),
        stage("月亮从太阳前面经过","eclipse"),
        stage("旧法预报的时刻没对上","compare"),
        stage("朝廷在京师开设历局","office"),
        person("李之藻等人参加","editor","李之藻","参与协修历法","徐光启在"),
        stage("同观测数据放在一起比较","observe"),
        stage("一六三三年病逝","died"),
        person("李天经接手","editor","李天经","徐光启之后督修","把编修继续做了下去"),
        stage("李天经接手","li"),
      ],
      sources:[life,calendar,observatory,atlas],
    },
    {
      ...base,map:"today",...memory,fullMapContext:null,
      phase:"aftermath",when:"1639年、清代与今日 · 三项工作留下来",area:"上海县 / 今日徐家汇",
      heading:"留下的农书和算书，后来谁接着做",
      opening:"三部书各有自己的接续者。最后从上海旧城移到今天的光启公园。",
      caption:"墓与纪念馆标光启公园一带 · 各文本的版本年份见依据",sites:["shanghai","memorial"],
      spoken:[
        say("徐光启还留下一部农书的大稿，汇集前人农书，也收进试种、水利和备荒的经验。门人陈子龙等人接着整理，一六三九年刻成《农政全书》。比这更晚，到清代，李善兰与伟烈亚力才接上《几何原本》的后九卷。","memory"),
        say("今天从上海旧城往西南，到光启公园，可以找到徐光启墓和纪念馆。书上留着三种做事的办法：画出图，种下藤，算完再抬头看看天。","memory"),
      ],
      actions:[
        pin(null,"shanghai","上海旧城 · 徐光启出生地"),
        stage("农书的大稿","farmBook","shanghai"),
        person("门人陈子龙","editor","陈子龙","参与整理农政遗稿","比这更晚","shanghai"),
        stage("一六三九年刻成","chen","shanghai"),
        stage("李善兰与伟烈亚力","continued","shanghai"),
        {...callout("上海旧城往西南","镜头转向西南 · 光启公园"),view:[121.423,31.222,1.12]},
        pin("到光启公园","memorial","光启公园 · 徐光启墓与纪念馆","xu-memory"),
        stage("可以找到徐光启墓","memorial","memorial"),
      ],
      sources:[farmingSource,variants,park],
    },
    {
      ...base,map:"qing-before",...border,...later,physical_map:false,
      phase:"aftermath",when:"回到1621年 · 辽东",area:"京师 / 沈阳、辽阳",
      heading:"回到天启初年，看辽东离家的人往哪里走",
      opening:"从京师向东北转到辽东。把时间拨回沈阳与辽阳相继失守的1621年。",
      caption:"疆域以1622、1626年例作方位参照 · 失守年份以史书记载为准",sites:["beijing","shenyang","liaoyang"],
      spoken:[
        say("下一篇把时间拨回一六二一年。从北京朝东北看，那里是辽东。后金攻下沈阳，又攻下辽阳。两座城失守以后，有军民避到海上。接下来，我们就跟着他们看，岛上和对岸，哪里能暂时安顿下来。","memory"),
      ],
      actions:[
        pin(null,"beijing","京师 · 视线起点"),
        {...callout("从北京朝东北看","转向东北 → 辽东 · 回到1621年"),view:[122.4,41.7,1.10]},
        pin("后金攻下沈阳","shenyang","沈阳 · 失守","xu-border"),
        pin("又攻下辽阳","liaoyang","辽阳 · 失守","xu-border"),
      ],
      relatedStories:[link("civilian-late-liaodong-refugees","辽沈失守后的渡海军民")],
      sources:[liaodong,atlas],
    },
  ],{eraLabel:"明 · 万历至崇祯",shortLabels:true});
}
