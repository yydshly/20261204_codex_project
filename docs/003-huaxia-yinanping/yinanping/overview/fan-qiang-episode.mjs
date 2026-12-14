import {gengFrontierPlaces} from "./geng-gong-episode.mjs";
import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const fanQiangTitle = "范羌 · 从领寒衣到雪夜接人";
const biography = ["《后汉书》卷十九·耿恭传","https://zh.wikisource.org/zh-hant/後漢書/卷19"];
const western = ["《后汉书》卷八十八·西域传","https://zh.wikisource.org/zh-hant/後漢書/卷88"];
const site = ["北京市文物局·考古人员基本确定疏勒城旧址","https://wwj.beijing.gov.cn/bjww/362679/362688/1797515/index.html"];
const siteReport = ["新疆维吾尔自治区文旅厅·奇台石城子遗址","https://wlt.xinjiang.gov.cn/wlt/gzdt/202005/2bc780145ad14f6c83863c719b0850dd.shtml"];
const yumenGeo = ["中国社会科学院·玉门关址今何在","https://www.cass.cn/xueshuchengguo/xscg_lsyjy/202012/t20201209_5230354.shtml"];
const gongGeo = ["《读史方舆纪要》卷四十九·共县与辉县的沿革","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷四十九#輝縣"];
const banChao = ["《后汉书》卷四十七·班超传","https://zh.wikisource.org/zh-hans/後漢書/卷47#班超"];
const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
const borderPlace = (id,source,description,labelSide) => {
  const {name,coords,labelSide:side} = gengFrontierPlaces[id];
  return place(name,coords,source,description,labelSide ?? side);
};
const places = {
  shule:borderPlace("shule",site,"今奇台石城子遗址。考古人员基本确定为耿恭守的疏勒城。此处与今喀什一带的疏勒国同名。","above"),
  liuzhong:borderPlace("liuzhong",biography,"天山南侧、今吐鲁番鲁克沁一带。关宠驻守，援军后来会于此。"),
  range:borderPlace("range",biography,"《后汉书》记范羌从山北往疏勒。图上转折点仅用于指方向。"),
  tianshan:place("天山 · 柳中与疏勒之间的山地",[89.36,43.2],siteReport,"区域指示只帮助辨认南北，不标经过的山口。","left"),
  dunhuang:borderPlace("dunhuang",biography,"耿恭派范羌来为士卒接取寒衣。所经道路未详。","left"),
  yumen:place("玉门关 · 敦煌西北通道参照",gengFrontierPlaces.yumen.coords,yumenGeo,"用敦煌西北今存遗址认归塞方向，东汉关址的确切位置有讨论。","right"),
  zhangye:borderPlace("zhangye",biography,"河西东侧的征兵郡之一。"),
  jiuquan:borderPlace("jiuquan",biography,"张掖往西的征兵郡。耿秉当时屯酒泉。"),
  shanshan:borderPlace("shanshan",western,"西域政权，也派兵随援。位置泛指今若羌一带。","left"),
  luoyang:borderPlace("luoyang",biography,"朝廷在这里议援。耿恭归来后到洛阳，郑众的奏疏也呈向朝廷。","left"),
  gong:place("共县 · 今河南辉县一带",[113.80,35.46],gongGeo,"范羌获任共丞，即共县县丞。所经道路和任职细节未详。","right"),
  qiuci:place("龟兹 · 今新疆库车一带",[82.96,41.72],banChao,"下篇班超后来担任西域都护的驻地所在区域。","left"),
};
const backdrop = {map:"eastern-han-founded",mapLayout:"fan-qiang-relief"};
const northwest = [83.7,34.5,105.6,48.5];
const tianshan = [85.3,39.15,95.2,47.9];
const camera = (id,bounds,start) => ({id:"fan-qiang-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,paths,direction,tone,{traveler,until,travelMs=4200}={}) => ({
  type:"bearing",cue,paths,direction,tone,traveler,until,travelMs,
  approximate:true,arrow:true,compact:true,
});
const sign = (cue,place,symbol,label,until) => ({type:"evidence",cue,place,symbol,label,until,pin:"below"});
const clear = cue => ({type:"focus-clear",cue});
const numbers = (cue,place,count,label) => ({type:"tally",cue,place,count,total:26,label});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const survivors = [
  {name:"石修",event:"任洛阳市丞",symbol:"official"},
  {name:"张封",event:"任雍营司马",symbol:"soldier"},
  {name:"九人",event:"编入羽林卫队",symbol:"shield"},
];

export function fanQiangEpisode(quote) {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("clothes",northwest,[92.8,41.8,1.08]),
      heading:"范羌原本只是奉命去领寒衣",
      when:"75年以后 · 东汉在车师与北匈奴争持",area:"天山北侧疏勒 → 河西西端敦煌",
      caption:"东汉疆域取37年例 · 虚线仅示方向",sites:["shule","liuzhong","dunhuang"],
      opening:"接耿恭的守城篇，转到当时身在城外的范羌。先看敦煌、疏勒和柳中各在哪里。",
      spoken:[
        say("耿恭守疏勒那一篇，讲的是城里的人怎样撑下去。现在看一个留在城外的人。他叫范羌，是耿恭部下的军吏。耿恭派他往东南，到河西走廊西端的敦煌，给守军接取寒衣。","context"),
        say("地图上，天山北侧是耿恭驻守的疏勒城。南侧柳中，守将是关宠。敦煌在更东边。这是东汉军队两处远离河西的驻点。北匈奴先后来攻，两边都被围住。"),
        say("史书没有说范羌接到了多少衣服，也没说这批衣服后来到没到。他再次出塞时，跟的是王蒙的援军。这一趟从领衣服变成了接人。","question"),
      ],
      actions:[
        point("耿恭守疏勒那一篇","shule"),
        focus("他叫范羌","shule","soldier","范羌 · 耿恭部下的军吏","本传先写他受派出城领寒衣","ink"),
        clear("耿恭派他往东南"),
        route("耿恭派他往东南",[["shule","dunhuang"]],"领寒衣 · 往东南","supply",{traveler:"garment",until:"地图上"}),
        view("到河西走廊西端的敦煌","从天山北侧往东南找敦煌。虚线只表示这一趟差事的去向。",[93.0,41.5,1.14]),
        point("到河西走廊西端的敦煌","dunhuang"),
        focus("接取寒衣","dunhuang","garment","敦煌 · 给守军接取寒衣","衣服的数量、经行的道路未详","envoy"),
        clear("南侧柳中"),
        point("南侧柳中","liuzhong"),
        {type:"light",cue:"南侧柳中",places:["tianshan"],symbol:"label",tone:"geography"},
        view("南侧柳中","疏勒在天山北侧、柳中在山南。东边是敦煌与河西走廊。",[91.6,42.15,1.11]),
        focus("守将是关宠","liuzhong","soldier","柳中 · 关宠驻守","耿恭在山北，关宠在山南","ink"),
        focus("跟的是王蒙的援军","dunhuang","soldier","范羌 · 随王蒙军出塞","寒衣后续未详，史书接着记的是出塞接应","envoy"),
      ],
      sources:[biography,western,site],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("liuzhong",northwest,[94.2,41.1,1.02]),
      heading:"援军到了柳中，有人打算掉头",
      when:"76年正月 · 援军在柳中会合",area:"河西三郡、鄯善 → 天山南侧柳中",
      caption:"部队征发地与会合地 · 走向示意",sites:["zhangye","jiuquan","dunhuang","shanshan","liuzhong","shule"],
      opening:"沿河西从东向西认张掖、酒泉、敦煌，再看鄯善来的队伍为何也到了柳中。",
      spoken:[
        say("关宠被围时向朝廷求救。洛阳有人反对再派兵，司徒鲍昱说，把守军派到险地，危急时若丢下他们，将来又怎么让士卒出力？汉章帝同意出兵。","context"),
        say("援军由河西的张掖、酒泉、敦煌三郡征发。鄯善也出了兵，合计七千余人。到公元七十六年农历正月，各路人在柳中会合。范羌也跟着王蒙到了这里。"),
        say("他们打退了这一带的对手，却得知关宠已经去世。王蒙等人听到消息，准备带兵回去。对范羌来说，柳中这一路到头了，山北的疏勒还有人没接出来。","resolution"),
      ],
      actions:[
        point("张掖、酒泉、敦煌三郡","zhangye","jiuquan","dunhuang"),
        view("张掖、酒泉、敦煌三郡","沿河西由东向西看张掖、酒泉、敦煌。再看西域的鄯善方向。",[96.15,40.5,1.07]),
        point("鄯善也出了兵","shanshan"),
        route("各路人在柳中会合",[["zhangye","jiuquan","dunhuang","liuzhong"]],"河西援军 · 向西","envoy",{traveler:"column",until:"王蒙等人听到消息"}),
        route("各路人在柳中会合",[["shanshan","liuzhong"]],"鄯善援军 · 向北","march",{traveler:"column",until:"王蒙等人听到消息"}),
        point("各路人在柳中会合","liuzhong"),
        view("各路人在柳中会合","河西队伍往西，鄯善队伍从南侧来。两条虚线分别指向柳中。",[92.15,41.15,1.11]),
        focus("关宠已经去世","liuzhong","fort","柳中 · 援军得知关宠已死","王蒙等人打算回军","blocked"),
        clear("山北的疏勒还有人"),
        point("山北的疏勒还有人","shule"),
        focus("山北的疏勒还有人","shule","soldier","山北疏勒 · 耿恭部还在","范羌接着提出要去那里","ink"),
      ],
      sources:[biography,western,site],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("snow",tianshan,[90.8,43.05,1.32]),
      heading:"范羌争取到两千人，冒雪走山北",
      when:"76年初 · 从柳中分兵接应",area:"柳中 → 天山北侧 → 疏勒",
      caption:"折线只示山北方向 · 山口、宿营处未详",sites:["liuzhong","shule"],
      opening:"跟着从柳中分出的一路走。折线用来交代山南、山北和疏勒的方位。",
      spoken:[
        say("《后汉书》说，范羌坚持请去接耿恭。其他将领不肯继续进兵，最后分出两千人交给他。地图上从柳中往山北走的，是分出来的这队援兵。","context"),
        say("他们沿天山北侧赶往疏勒，遇到了大雪，勉强才走到城外。史书没留下翻过的山口，也没交代沿途谁给他们带路。只知道他们到了的时候，已经是夜里。","resolution"),
      ],
      actions:[
        point("范羌坚持请去接耿恭","liuzhong"),
        {type:"light",cue:"从柳中往山北走的",places:["tianshan"],symbol:"label",tone:"geography"},
        focus("分出两千人交给他","liuzhong","soldier","两千援兵 · 从原援军中分出","范羌带这支队伍继续接应","envoy"),
        clear("从柳中往山北走的"),
        route("从柳中往山北走的",[["liuzhong","range","shule"]],"范羌所部 · 从山北走","envoy",{traveler:"garrison",travelMs:8800}),
        view("从柳中往山北走的","先从柳中看天山北侧，再转到疏勒。虚线不指定穿越的山口。",[91.05,43.25,1.24]),
        callout("遇到了大雪","史书说雪深、援军勉强走到。行军经过的山口和宿营处未详。"),
        point("才走到城外","shule"),
        view("才走到城外","视线随队伍靠近疏勒。这里用奇台石城子遗址认位置。",[90.18,43.74,1.58]),
      ],
      sources:[biography,site,siteReport],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("gate",tianshan,[90.38,43.25,1.8]),
      heading:"城里听清是范羌，才打开门",
      when:"76年初 · 疏勒夜里",area:"疏勒城 · 今新疆奇台石城子",
      caption:"城门动作示意 · 夜间的呼喊见史传",sites:["shule"],
      opening:"停在疏勒。按史传的顺序，先听见兵马，再听清叫门的人，最后开门。",
      spoken:[
        say("夜里，城里先听到人马的声音，以为围城的人又来了，一时很惊慌。范羌隔着一段距离，朝城里报了自己的名字。","context"),
        say(quote.text,"quote"),
        say("意思是，我是范羌，汉军来接校尉了。城里认出是来接他们的人，这才打开城门。《后汉书》写，两边的人拉在一起流泪。史书把这一声喊留了下来。","resolution"),
      ],
      actions:[
        point("城里先听到人马的声音","shule"),
        {type:"stronghold",cue:"以为围城的人又来了",place:"shule",commander:true,layout:"ravine",caption:"夜里有兵马声 · 城门闭着",
          beat:"gate",title:"疏勒城 · 夜闻兵马",detail:"城中一时以为围兵又来",view:[90.12,43.0,1.88]},
        original(quote,"意思是，我是范羌"),
        callout("意思是，我是范羌","这是范羌给城内守军报姓名的原话，出自《后汉书·耿恭传》。"),
        {type:"stronghold-state",cue:"这才打开城门",place:"shule",state:"relief",caption:"辨明来人 · 城门打开",
          beat:"opened",title:"开门接到了同袍",detail:"史书记两边人相持而泣"},
        callout("这才打开城门","听清是范羌，守军开门。史书记两边的人拉在一起流泪。"),
      ],
      sources:[biography,site],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("home",northwest,[92.05,41.58,1.22]),
      heading:"出城二十六人，到玉门关只剩十三人",
      when:"76年农历三月 · 回到玉门关",area:"疏勒向东 → 玉门关一带",
      caption:"点阵只数耿恭原部 · 沿途损失地点未详",sites:["shule","yumen"],
      opening:"两次点阵对应史书明确记下的两个地点。途中不分配死亡地点。",
      spoken:[
        say("第二天往东撤的时候，范羌带来的援兵和城里的守卒一起走。只数耿恭原先那支守军，离开疏勒时还有二十六人。","context"),
        say("追兵跟着，他们边战边走。守卒本来就又饿又疲，有人没能走到关口。书里没有逐人写下名字，也不能知道他们各倒在什么地方。"),
        say("到了农历三月，队伍走到玉门关。原先出城的二十六名守卒，这时只剩十三人。史书说，他们衣鞋都破了，人也瘦得厉害。","resolution"),
      ],
      actions:[
        point("第二天往东撤的时候","shule"),
        numbers("还有二十六人","shule",26,"出疏勒 · 耿恭原部"),
        route("第二天往东撤的时候",[["shule","yumen"]],"撤往玉门关 · 向东","survivors",{traveler:"party",travelMs:9800}),
        callout("书里没有逐人写下名字","点阵只在出城和入关两处变化。路上减员的地点未详。"),
        view("队伍走到玉门关","向东看玉门关通道。今存关址只用作方向参照。",[94.0,40.9,1.3]),
        point("队伍走到玉门关","yumen"),
        numbers("只剩十三人","yumen",13,"进玉门关 · 耿恭原部"),
      ],
      sources:[biography,yumenGeo],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("remembered",[86.5,31.0,120.0,46.9],[102.0,37.45,1.02]),
      heading:"郑众接到了人，范羌后来做了共县县丞",
      when:"76年以后 · 入关、上奏和任职",area:"玉门关 → 东汉洛阳 · 河内共县",
      caption:"奏疏线仅示方向 · 共县释作今辉县一带",sites:["yumen","luoyang","gong"],
      opening:"从换下的破衣讲起。再沿奏疏的方向向东，看史书记下的几位幸存者和范羌后来的去处。",
      spoken:[
        say("在玉门关接他们的，是中郎将郑众。他给守卒安排洗沐、换衣，又向朝廷上书，把守城的人怎样挖井、怎样熬过缺粮写了下来。","context"),
        say("耿恭到洛阳后，史书还记了几个人的安排。石修做了洛阳市丞，张封做了雍营司马，另外九个人编入羽林，也就是皇帝身边的卫队。"),
        say("范羌获任共县县丞，是县里的副职。共县在今天河南辉县一带。关于范羌后来怎样生活，传记留给我们的，就到这个官职为止。","resolution"),
      ],
      actions:[
        point("在玉门关接他们的","yumen"),
        focus("中郎将郑众","yumen","garment","郑众 · 让归来的士卒洗沐换衣","又上疏让朝廷知道孤城里发生了什么","envoy"),
        clear("又向朝廷上书"),
        route("又向朝廷上书",[["yumen","luoyang"]],"郑众的奏疏 · 向东入朝","dispatch",{traveler:"letter",until:"耿恭到洛阳后"}),
        view("又向朝廷上书","奏疏从玉门关方向送往洛阳。箭头不代表具体传递路线。",[103.5,37.5,1.04]),
        point("耿恭到洛阳后","luoyang"),
        view("耿恭到洛阳后","把视线从玉门关转到东汉都城洛阳。",[110.8,35.7,1.15]),
        chain("石修做了洛阳市丞","luoyang",survivors,0),
        chain("张封做了雍营司马","luoyang",survivors,1),
        chain("另外九个人编入羽林","luoyang",survivors,2),
        {type:"person-chain-clear",cue:"范羌获任共县县丞"},
        point("范羌获任共县县丞","gong"),
        view("共县在今天河南辉县一带","从洛阳往东北认共县，位置约在今辉县。",[113.0,35.15,1.23]),
        focus("共县在今天河南辉县一带","gong","official","范羌 · 共县县丞","县丞是地方副职，范羌后半生未详","memory"),
      ],
      sources:[biography,yumenGeo,gongGeo],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("handoff",[77.7,34.8,104,48.9],[91.3,41.5,1.05]),
      heading:"有人去接同袍，后来还有人等召还",
      when:"76年以后 · 接永元年间班超求归",area:"玉门关 → 西域龟兹 · 切换故事地点",
      caption:"视线转入下篇 · 此处没有标新的行军路线",sites:["yumen","qiuci"],
      opening:"回看玉门关，再从这里向西看班超后来驻任的龟兹。",
      spoken:[
        say("范羌最初去领的是寒衣。史书最后清楚记住的，是他在雪夜报出名字，郑众又在玉门关给走回来的人换下破衣。很多人的名字没有记下，他们留下的，是出城和入关的两个数。","memory"),
        say("再过二十多年，仍有人惦记玉门关。把视线从这里向西，移到班超后来驻任的龟兹。当时他已经上了年纪，写奏疏想回去。下一篇看看，为什么他的奏疏里又提到了玉门关。","question"),
      ],
      actions:[
        point("郑众又在玉门关","yumen"),
        focus("给走回来的人换下破衣","yumen","garment","玉门关 · 有人接到了归来的守军","出疏勒二十六人，进玉门关十三人","memory"),
        clear("把视线从这里向西"),
        view("把视线从这里向西","从玉门关向西看龟兹，转到下篇故事。这里只移动视线。",[88.3,41.0,1.1]),
        point("班超后来驻任的龟兹","qiuci"),
        focus("班超后来驻任的龟兹","qiuci","letter","下一篇 · 班超上书求归","龟兹在今新疆库车一带。班超从西域向朝廷上书","ink"),
      ],
      relatedStories:[link("garrison-ban-chao-return","班超与班昭 · 一封求归的奏疏")],
      sources:[biography,banChao],
    },
  ],{eraLabel:"东汉",shortLabels:true});
}
