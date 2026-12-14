import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const sichuanArmyId="emotion-horizon-sichuan-army";
export const sichuanArmyTitle="王建堂出川，父亲把话写在一面旗上";

const county=["新华社引《北川羌族自治县志》· 请缨、题字及复原旗照片","https://www.xinhuanet.com/20250606/02b2aceadd6346afa06dc1ae7a19e7a3/c.html"];
const family=["四川省地方志工作办公室 · 王烈勋讲述家族往事","https://m.thepaper.cn/newsDetail_forward_8174302"];
const museum=["建川博物馆 · 赠旗经过与题字异文","https://www.jc-museum.cn/news/531.html"];
const cnr=["央广网 · 王烈勋口述重写与建川展品","https://china.cnr.cn/gdgg/20250722/t20250722_527276606.shtml"];
const peers=["四川日报 · 王烈勋回忆同乡出川","https://www.thepaper.cn/newsDetail_forward_31458042"];
const campaigns=["中共湖北省委党史研究室 · 武汉与鄂西会战年次","https://www.hbdsw.org.cn/dsyj/201410/t4532667.shtml"];
const home=["四川省地方志工作办公室 · 旧安县辖区与曲山","https://www.thepaper.cn/newsDetail_forward_12193913"];
const complex=["建川博物馆 · 安仁展馆位置","https://www.jc-museum.cn/display/list-1/"];
const next=["北京市大兴区政府《团河—南苑守卫战》","https://www.bjdx.gov.cn/bjsdxqrmzf/zjdx/2050197/lsgc/602316/index.html"];

const places={
  qushan:place("曲山场 · 王家住的镇",[104.459,31.833],home,"旧镇约位，今四川北川。1937年曲山场属安县。","left"),
  anchang:place("安昌 · 当时的安县县城",[104.410,31.640],family,"按安昌旧县城一带标示。家属将欢送会地点记为大安游艺场，今安昌公园一带。","right"),
  lugou:place("北平卢沟桥 · 七七事变",[116.213,39.849],county,"1937年7月全面抗战爆发的地标。","right"),
  chengdu:place("成都 · 到四川军管区报到",[104.065,30.656],family,"只标城市，报到处确址不详。","left"),
  chongqing:place("重庆 · 编入部队前整训",[106.550,29.563],cnr,"按当时城区一带标示，具体整训营地未标。","right"),
  wuhan:place("武汉会战 · 长江中游战场",[114.304,30.593],cnr,"取会战中心城市。图上的点不用来定位王建堂在会战中的具体阵地。","right"),
  exi:place("鄂西 · 会战区域",[111.286,30.697],family,"用宜昌一带标明鄂西战区的大致方向，不标个人阵地。","left"),
  museum:place("安仁 · 建川博物馆川军抗战馆",[103.618,30.502],complex,"标四川大邑的馆址，今天可见复原旗。","right"),
  nanyuan:place("北平 · 城南南苑",[116.394,39.797],next,"篇间转场到南苑旧营区一带。","left"),
};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"sichuan-army-"+id,bounds,start,compactStart}});
const country=lens("country",[96.5,23.5,124.3,42],[110,32.6,1],[110.5,34.4,.77]);
const hometown=lens("hometown",[103.56,30.97,105.16,32.22],[104.47,31.78,1.03],[104.45,31.98,.87]);
const west=lens("west",[102.56,28.45,108.38,32.91],[105.45,30.83,1.04],[105.25,31.03,.81]);
const frontline=lens("frontline",[103,27.15,116.94,34.65],[110.55,31.04,1.02],[110.35,32.24,.85]);
const heritage=lens("heritage",[102.96,29.92,105.19,32.34],[104.03,31.22,.98],[104.02,31.7,.80]);
const north=lens("north",[98.5,27,120.5,44],[110.5,35.15,1],[110.5,35.9,.85]);

const art={src:"assets/tour/portraits/republic-ji-hongchang.svg",cellSize:96,columns:4,
  roles:["father","magistrate","wang","youth"],caption:"人物标识为身份示意。父子旧照可在专门图卡中放大。"};
const base={map:"wartime-control",segment:0,mapLayout:"sichuan-army",prioritizeCityLabels:true,characterArt:art,
  physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const pin=(cue,site,label,owner="sichuan-site")=>({type:"city-control",cue,place:site,label,owner});
const person=(cue,site,name,role,detail,until)=>({...character(cue,site,name,role,detail,until),compact:true});
const route=(cue,sites,label,tone,until,traveler="direction",count=1)=>({
  ...arrow(cue,sites,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,
  travelMs:tone==="sichuan-march"?5200:3800,travelerCount:count,
});
const card=(cue,state,site,material)=>({type:"sichuan-army-visual",cue,state,place:site,locate:false,
  panelHeight:material?156:132,...(material&&{material})});
const quote={text:"我不愿你在我近前尽孝，只愿你在民族分上尽忠。",by:"王者成赠旗题字 · 据新华社刊出复原旗照片"};

export function sichuanArmyEpisode(){
  return episode(places,[
    {
      ...base,...country,phase:"opening",when:"1937年 · 七七事变与四川动员",area:"北平卢沟桥 / 四川曲山场",
      heading:"消息到了四川山里，有人决定离家",
      caption:"赭色标前线事变 · 青色标后方组织地",
      opening:"从滇西筑路转到四川。先看山里小镇与卢沟桥相隔多远。",
      sites:["qushan","lugou"],
      spoken:[
        say("刚才在滇西，有些人离家去修路。我们把地图拉到四川西北的曲山场，时间拨回一九三七年。那时这个小镇归安县管。","context"),
        say("七月，日军在北平卢沟桥挑起战事，全面抗战开始。曲山场离前线很远，消息传到山里，镇上的青年开始商量，要不要去前方。"),
      ],
      actions:[pin(null,"qushan","四川 · 曲山场"),card("这个小镇归安县管","town","qushan"),
        pin("北平卢沟桥","lugou","北平 · 卢沟桥","sichuan-front"),card("全面抗战开始","war","lugou"),
        pin("消息传到山里","qushan","四川 · 后方动员","sichuan-home")],
      sources:[county,home,family],
    },
    {
      ...base,...hometown,phase:"action",when:"1937年 · 曲山场与安县县城",area:"曲山场 / 安昌",
      heading:"曲山场的青年，去县城请准上前线",
      caption:"安昌是当时的县城 · 虚线表示大致方向",
      opening:"放近可以分清，曲山场是王家的镇，开欢送会的地方在安昌。",
      sites:["qushan","anchang"],
      spoken:[
        say("王建堂在曲山场长大，做过小学老师。县志记载，他串联起一百多名青年。家人说，队伍里有学生、小贩，也有种地的小伙子。"),
        say("他们推举王建堂带队，到安县的县城请求上前线。县长成云章答应了，给他们安排了歇脚的地方。王建堂的父亲王者成在镇上做小生意，也唱川剧。听说儿子要走，他准备了一份送别礼。"),
      ],
      actions:[pin(null,"qushan","曲山场 · 青年报名","sichuan-home"),
        person("做过小学老师","qushan","王建堂","wang","小学教员，后来带队","他们推举"),
        card("一百多名青年","volunteers","qushan"),
        pin("到安县的县城","anchang","安昌 · 安县县城"),
        route("到安县的县城",["qushan","anchang"],"向南去县城 → 安昌","sichuan-march","成云章答应了","party",2),
        person("县长成云章","anchang","成云章","magistrate","安县县长","王建堂的父亲"),card("安排了歇脚的地方","assembly","anchang"),
        person("父亲王者成","qushan","王者成","father","王建堂的父亲，在曲山场做小生意"),
        card("父亲王者成","portraits","qushan","sichuan-army-portraits")],
      sources:[county,family,home],
    },
    {
      ...base,...hometown,phase:"action",when:"1937年初冬 · 安县欢送会",area:"曲山场 / 安昌大安游艺场",
      heading:"送别会上，县长拆开父亲送来的包裹",
      caption:"文物图显示复原旗 · 题字从右列读起",
      opening:"沿两地间的虚线看家属所说的转交方向。随后可以放大旗面。",
      sites:["qushan","anchang"],
      spoken:[
        say("家人后来讲，父亲托县政府转交一个包裹。欢送会上，成云章当众打开，里面是一面白布旗。正中写着一个大大的死字，右边是父亲对儿子说的话。"),
        say(quote.text,"quote"),
        say("另一侧，他写自己年纪大了，不能服役。旗送给儿子带着，受伤可用来擦血，死后可裹身。成云章在会上把旗交给王建堂。"),
      ],
      actions:[pin(null,"qushan","曲山场 · 父亲托人转交","sichuan-home"),
        pin(null,"anchang","大安游艺场 · 欢送会约位"),
        route("转交一个包裹",["qushan","anchang"],"由家中送到县城","sichuan-transfer","里面是一面","letter"),
        person("成云章当众打开","anchang","成云章","magistrate","在送别会上展示旗","正中写着"),
        card("一面白布旗","flag","anchang","sichuan-army-flag"),
        {...original(quote,"另一侧"),beat:null},
        card("他写自己年纪大了","leftText","anchang"),
        person("在会上把旗交给","anchang","王建堂","wang","随队出征"),card("把旗交给王建堂","handoff","anchang")],
      sources:[county,family,museum],
    },
    {
      ...base,...west,phase:"action",when:"1937年冬—1938年春 · 四川境内",area:"安昌 / 成都 / 重庆",
      heading:"先到成都报到，再到重庆整训",
      caption:"途中所经村镇不全 · 虚线只标主要节点",
      opening:"两段路分别出现。步行队伍抵达重庆后，再编入川军。",
      sites:["anchang","chengdu","chongqing"],
      spoken:[
        say("从安县出发，队伍先向南走到成都，在四川军管区报到。然后往东南走到重庆，在那里受了几个月训练。"),
        say("这些青年编入第二十九集团军的野战补充二团。就是从这里，县里组织的志愿队成了军队的一部分。到一九三八年春，他们才正式开出四川。"),
      ],
      actions:[pin(null,"anchang","安昌 · 从县城出发","sichuan-home"),
        route("向南走到成都",["anchang","chengdu"],"向南步行 → 成都报到","sichuan-march",undefined,"party",3),
        pin("在四川军管区","chengdu","成都 · 报到"),
        route("往东南走到重庆",["chengdu","chongqing"],"东南行 → 重庆整训","sichuan-march",undefined,"party",3),
        pin("在那里受了","chongqing","重庆 · 整训"),
        card("几个月训练","training","chongqing"),
        person("成了军队的一部分","chongqing","王建堂","wang","与同乡青年一起编入川军","正式开出四川"),
        card("正式开出四川","departure","chongqing")],
      sources:[family,cnr],
    },
    {
      ...base,...frontline,phase:"resolution",when:"1938年起 · 湖北战场",area:"重庆 / 武汉 / 鄂西",
      heading:"到了湖北，有些同行的人后来没了消息",
      caption:"标出有记载的会战区域 · 不复原个人阵地",
      opening:"看大队出川的方向和两场会战的大致区域。原旗的实际遗失地点不明。",
      sites:["chongqing","wuhan","exi"],
      spoken:[
        say("队伍从重庆出川，调往长江中游的湖北。王建堂参加了武汉会战，后来还参加过鄂西会战。那几年，他几次受伤。","resolution"),
        say("他活着走过了抗战，父亲给的那面旗却遗失在战场上。王烈勋说，伯父后来没再联系上那些一同出发的同乡。现有记录很难说清，每个人后来到了哪里。","memory"),
      ],
      actions:[pin(null,"chongqing","重庆 · 出川前整训地"),
        route("调往长江中游",["chongqing","wuhan"],"出川向东 → 湖北战区","sichuan-march","武汉会战","column",3),
        pin("武汉会战","wuhan","武汉会战 · 战区约位","sichuan-front"),
        pin("鄂西会战","exi","鄂西会战 · 宜昌一带约位","sichuan-front"),card("几次受伤","front","exi"),
        card("遗失在战场上","lost","exi"),card("没再联系上","missing","exi")],
      sources:[family,cnr,peers,campaigns],
    },
    {
      ...base,...hometown,phase:"aftermath",when:"1939年与抗战后 · 王家",area:"曲山场",
      heading:"木匾送到了王家，一家人却等不到消息",
      caption:"两件事分开看 · 家属后来的回忆",
      opening:"镜头回到王家所在的小镇。家中等候与后来回乡的时间分开标。",
      sites:["qushan"],
      spoken:[
        say("镜头回到曲山场。据家属回忆，一九三九年春节过后，四川军管区给王家送来一块写着父义子忠的匾。乡里敲锣打鼓，把匾挂在门口。那时，儿子还在前线。","memory"),
        say("家里曾经很久收不到王建堂的信，以为他可能已战死。妻子带着年幼的女儿回了娘家。多年后，王建堂终于回到家乡，母女俩的消息却没有再传回来。这是家人后来记下的。","memory"),
      ],
      actions:[pin(null,"qushan","曲山场 · 王家住处约位","sichuan-home"),
        card("父义子忠的匾","plaque","qushan"),card("很久收不到","waiting","qushan"),
        card("妻子带着年幼的女儿","family","qushan"),
        person("终于回到家乡","qushan","王建堂","wang","抗战后返乡"),
        card("母女俩的消息","homecoming","qushan")],
      sources:[family,cnr],
    },
    {
      ...base,...heritage,map:"today",phase:"aftermath",when:"20世纪80年代以后 · 题字重写与展陈",area:"北川曲山 / 大邑安仁",
      heading:"原旗没有回来，父亲的话后来有人写了下来",
      caption:"重写及复原各有记录 · 今日馆址见安仁",
      opening:"北川是王家的故乡，安仁是今天展示复原旗的地方。",
      sites:["qushan","museum"],
      spoken:[
        say("到了上世纪八十年代，王建堂凭记忆把旗上的话重写了一遍。侄子王烈勋记得，他在北川文化馆把布铺开，拿笔重新写下父亲的话。","memory"),
        say("今天到四川大邑安仁的建川博物馆，还能看见复原旗。馆里展示的是后人做的版本。我们还能在旗面上，读到家人留下的那段送别。","memory"),
      ],
      actions:[pin(null,"qushan","北川 · 王建堂故乡","sichuan-home"),
        card("凭记忆把旗上的话","rewritten","qushan"),
        pin("建川博物馆","museum","安仁 · 川军抗战馆","sichuan-exhibit"),
        card("还能看见复原旗","display","museum","sichuan-army-flag")],
      sources:[county,cnr,complex],
    },
    {
      ...base,...north,phase:"aftermath",when:"回看1937年7月 · 从四川转向北平",area:"四川 / 北平南苑",
      heading:"回到王建堂请缨那年，去看看北平南郊",
      caption:"从四川移镜到北平 · 篇间转场",
      opening:"地图回到1937年夏天。卢沟桥在北平西南，南苑军营在城南。",
      sites:["chengdu","lugou","nanyuan"],
      spoken:[
        say("四川这边，王建堂后来没能把原来的旗带回家。把时间拨回他请缨的那一年，回到最先传来战报的北平。","memory"),
        say("卢沟桥事变后的七月，战火逼近北平城南的南苑。下一篇，看看当时驻在营里的官兵和学生，是怎样离开的。","transition"),
      ],
      actions:[pin(null,"chengdu","四川 · 前一站"),
        pin("传来战报的北平","lugou","卢沟桥 · 七七事变","sichuan-front"),
        pin("城南的南苑","nanyuan","北平 · 下一站南苑","sichuan-exhibit"),
        card("驻在营里的官兵和学生","nanyuan","nanyuan")],
      listenNext:"emotion-v4-tong-zhao-nanyuan",
      sources:[next,county],relatedStories:[link("emotion-v4-tong-zhao-nanyuan","南苑撤离的队伍里")],
    },
  ],{eraLabel:"民国 · 全面抗战",shortLabels:true});
}
