import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const shangganlingId="guard-modern-shangganling";
export const shangganlingTitle="上甘岭的坑道卫生员";

const oldCity=["北京市文物局 · 明北京城城墙遗存","https://wwj.beijing.gov.cn/bjww/362771/362779/dqpqgzdwwbhdw/523514/index.html"];
const battle=["国防部 · 上甘岭战役的起止及坑道防御","https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4926270.html?big=fan"];
const geography=["退役军人事务部 · 上甘岭与五圣山、两处高地、金化的相对位置","https://www.mva.gov.cn/sy/zt/kmyc70zn/zygs/202009/t20200929_42460.html"];
const groundMap=["美国陆军军事史中心 · 《Truce Tent and Fighting Front》图6","https://history.army.mil/portals/143/Images/Publications/catalog/20-3.pdf#page=338"];
const village=["Mapcarta / OpenStreetMap · 上甘岭地名区域","https://mapcarta.com/16080564"];
const mountain=["Mapcarta / OpenStreetMap · 五圣山","https://mapcarta.com/16091796"];
const trenches=["新华社 · 上甘岭坑道与守备部队转入坑道","https://www.news.cn/politics/2022-11/25/c_1129158087.htm"];
const rescue=["上海市退役军人事务局 · 于明汉《我在上甘岭半山腰抢救伤员》","https://tyjr.sh.gov.cn/dsxxjy_grdnj/20220210/62ae0b0a8a294a19ab3a72b8c5e95f85.html"];
const bearers=["《新民晚报》· 周培松《上甘岭战役亲历记》","https://paper.xinmin.cn/html/xmwb/2020-10-25/16/84345.html"];
const interview=["《人民日报海外版》· 王清珍口述、病情转归与电影创作","https://paper.people.com.cn/rmrbhwb/html/2019-06/20/content_1931528.htm"];
const memory=["《解放军报》· 王清珍访谈及曹忠林护理经过","https://www.81.cn/jfjbmap/content/1/2018-05/19/07/2018051907_pdf.pdf#page=1"];
const veteran=["退役军人事务部 · 王清珍重述曹忠林救护及战友","https://www.mva.gov.cn/sy/zt/dsplsyhhg/djfb/djbd/202311/t20231121_92864.html"];
const life=["《湖北日报》· 王清珍的生平和在孝感行医","https://news.hubeidaily.net/pc/z_843960.html"];
const film=["央视《百年瞬间》· 上甘岭战役、电影与《我的祖国》","https://www.12371.cn/2021/12/31/VIDE1640911800922433.shtml"];
const telling=["《解放军报》· 刘航接着讲述祖母王清珍的故事","https://rmt-static-publish.81.cn/file/20260124/875cab03e4109c8d69f3b07e6211f30f.pdf#page=1"];
const collection=["辽宁省文旅厅 · 丹东抗美援朝纪念馆","https://whly.ln.gov.cn/whly/wlzt/sjly/jpxl/2025051211150855932/index.shtml"];
const island=["台州市椒江区 · 大陈岛省级森林公园总体规划","https://www.jj.gov.cn/module/download/downfile.jsp?classid=0&filename=5a0a304cd22e4ba29b1a4f341bfa3288.pdf#page=39"];

const places={
  beijing:place("北京 · 上一篇北京旧城",[116.4,39.91],oldCity,"承接北京旧城的导览视线。","left"),
  shanggan:place("上甘岭 · 战区约位",[127.475,38.330],village,"以今地图上上甘岭地名在五圣山南麓的坐标标示战区。点位不指认战时房屋或洞口。","right"),
  wusheng:place("五圣山",[127.45285,38.35386],mountain,"山峰用现代经纬度定位。上甘岭战区在它南麓一带。","left"),
  kimhwa:place("金化一带",[127.445,38.243],groundMap,"与京畿北部的铁原相邻，这里用区域点区分金化与更靠北的两处高地。","left"),
  westRidge:place("597.9高地一带",[127.457,38.313],geography,"按双峰在上甘岭相对方位示意，位置不作峰顶测绘或坑道定位。","left"),
  eastRidge:place("537.7高地北山一带",[127.498,38.317],geography,"在上甘岭东南一侧，按地形方位约标。只标北山一带。","right"),
  dandong:place("辽宁丹东 · 抗美援朝纪念馆一带",[124.37,40.11],collection,"今日纪念地。以丹东城区鸭绿江北侧作全图寻迹参照。","right"),
  xiaogan:place("湖北孝感",[113.916,30.925],life,"访谈与转业后行医所在地。用孝感城区作区域参照。","left"),
  dachen:place("浙江 · 大陈岛",[121.89,28.45],island,"下一篇发生地之一，采用大陈岛岛域约位。","right"),
};
const lens=(tag,bounds,start,compactStart)=>({regionalCamera:{id:"shangganling-"+tag,bounds,start,compactStart}});
const transition=lens("east",[109.4,31.7,135.8,47.0],[119.4,39.88,.95],[121.05,43.04,.82]);
// Mapzen Terrarium tiles, reprojected to longitude/latitude and shaded offline.
const reliefCredit=["现代地形 · Mapzen / SRTM","https://github.com/tilezen/joerd/blob/master/docs/attribution.md"];
const peninsula={
  ...lens("kumhwa",[126.72,37.99,128.04,38.65],[127.461,38.312,.93],[127.469,38.49,.76]),
  localRelief:{file:"assets/tour/sources/shangganling-kumhwa-relief.webp",bounds:[126.50,37.80,128.40,38.90]},
  mapAttribution:reliefCredit,caption:"五圣山与金化一带 · 战区约位",
};
const local={
  ...lens("ridge",[127.371,38.218,127.568,38.403],[127.474,38.315,.93],[127.464,38.364,.74]),
  localRelief:{file:"assets/tour/sources/shangganling-ridges-relief.webp",bounds:[127.29,38.15,127.67,38.50]},
  mapAttribution:reliefCredit,caption:"上甘岭 · 坑道位置未详",
};
const remembrance=lens("memory",[107.8,24.15,132.1,43.6],[121.4,34.58,.92],[121.49,39.77,.81]);
const base={
  map:"today",segment:0,eraLabel:"当代 · 朝鲜战争",mapLayout:"shangganling",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-shangganling.svg",cellSize:96,columns:4,
    roles:["wang","yu","cao","chief"],
    caption:"头像表示人物身份。伤员和卫生员只标所属战区，未落实到阵地、洞口或病床。"},
};
const pin=(cue,place,label,owner="shangganling-place",symbol)=>({type:"city-control",cue,place,label,owner,symbol});
const areaPin=(cue=null)=>pin(cue,"shanggan","上甘岭 · 战区约位","shangganling-ground","region");
const panel=(cue,state,place,section=false)=>({type:"shangganling-visual",cue,state,place,locate:false,panelHeight:section?184:151});
const person=(cue,place,name,role,detail,until)=>({
  ...character(cue,place,name,role,detail,until),compact:true,cardWidth:Math.max(122,52+detail.length*11),
});
const refocus=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const handoff={...arrow("向东回到朝鲜半岛",["beijing","shanggan"],"导览视线 · 向东","shangganling-direction","direction"),
  compact:true,priorityLabel:true,directionOverall:true};
const sectionOpening="用剖面示意从暴露地面到有遮蔽的收治处。实际洞口、通道和担架路线不详。";

export function shangganlingEpisode(){
  return episode(places,[
    {
      ...base,...transition,phase:"opening",when:"1952年秋 · 朝鲜半岛中部",area:"北京 / 朝鲜半岛 / 金化一带",
      heading:"从北京回到一九五二年，视线落在五圣山南麓",
      opening:"从上一回北京旧城转场。箭头表示导览方向，地图上没有画1952年的实际战线。",sites:["beijing","shanggan"],
      spoken:[
        say("刚才在北京，我们沿着留下来的城墙看旧城。现在把时间拨回一九五二年秋，从北京向东回到朝鲜半岛。","context"),
        say("十月十四日，上甘岭开打。上甘岭是五圣山南麓的一个小村名，战场在村子附近的高地上。这一次，我们循着从山上抬下来的担架，去看伤员到了哪里。"),
      ],
      actions:[
        pin(null,"beijing","北京旧城 · 上一篇"),handoff,
        refocus("向东回到朝鲜半岛",[126.57,38.6,1.06],[123.92,41.9,.89],"从北京向东回到朝鲜半岛中部。"),
        areaPin("上甘岭开打"),panel("十月十四日","date","shanggan"),
        panel("从山上抬下来的担架","intro-carry","shanggan"),
      ],sources:[oldCity,battle,geography,village],
    },
    {
      ...base,...peninsula,phase:"opening",when:"1952年10月14日 · 两处山地",area:"五圣山 / 上甘岭 / 金化",
      heading:"先认北边的五圣山，再认南边的两处高地",
      caption:"战区与高地约位 · 北在上",
      opening:"近景显示金化、五圣山与两处高地的相对方位。高地按公开战史标示范围。",sites:["wusheng","kimhwa","shanggan","westRidge","eastRidge"],
      spoken:[
        say("看地图，五圣山在北，金化一带在南。上甘岭村在五圣山的南坡。村子西南是五九七点九高地，东南是五三七点七高地北山。","context"),
        say("志愿军第十五军四十五师守在这一带。十月十四日，美军与韩军分别向两处高地进攻。露天阵地反复易手，山里的坑道让守军和抬下来的伤员有了遮蔽。"),
      ],
      actions:[
        pin("五圣山在北","wusheng","北 · 五圣山"),
        pin("金化一带在南","kimhwa","南 · 金化一带"),
        areaPin("上甘岭村"),panel("上甘岭村","orientation","shanggan"),
        pin("村子西南","westRidge","西南 · 597.9高地","shangganling-ground","label"),
        pin("东南是","eastRidge","东南 · 537.7高地北山","shangganling-ground","label"),
        panel("美军与韩军分别","ridges","shanggan"),
        panel("有了遮蔽","shelter","shanggan",true),
      ],sources:[geography,groundMap,mountain,village,battle,trenches],
    },
    {
      ...base,...local,phase:"action",when:"1952年10—11月 · 从地面转向掩蔽处",area:"上甘岭一带 · 半山腰位置不详",
      heading:"地面守不住的时候，伤员要先离开炮火",
      caption:"上甘岭 · 只标战区",opening:sectionOpening,sites:["shanggan","wusheng"],
      spoken:[
        say("炮火打在山顶和山路上，受伤的人留在地面，很难等到救护。到十月二十一日，阵地上的志愿军守备部队已经转入坑道。"),
        say("战地卫生员于明汉记得，十一月有一天，他和几个卫生员在半山腰接应，趁战斗间隙跑到高处，把重伤的战友背到掩体里，清理伤口，止血包扎。"),
      ],
      actions:[
        areaPin(),pin(null,"wusheng","五圣山","shangganling-place","label"),
        panel("炮火打在山顶","exposure","shanggan",true),
        panel("转入坑道","covered","shanggan",true),
        person("战地卫生员于明汉","shanggan","于明汉","yu","半山接护","趁战斗间隙"),
        panel("把重伤的战友背到","carry","shanggan",true),
        panel("止血包扎","dress","shanggan",true),
      ],sources:[trenches,rescue],
    },
    {
      ...base,...local,phase:"action",when:"1952年秋 · 四十五师收容所",area:"上甘岭战区 · 收治坑道确址不详",
      heading:"担架抬下山，收容所里有人接手",
      caption:"收治坑道位置未详",opening:sectionOpening,sites:["shanggan"],
      spoken:[
        say("参战的周培松记得，天黑以后，山路上有送物资的人，也有两人一副、抬着伤员往下走的担架。接护的地点不止一个，哪副担架走过哪条路，记载里没有留下。"),
        say("王清珍一九五一年随部队入朝，是四十五师的卫生员。上甘岭战役里，她在收容所的坑道照看重伤员。最忙时，二十多名伤病员要靠她照料。"),
      ],
      actions:[
        areaPin(),panel("天黑以后","night-route","shanggan",true),
        person("王清珍一九五一年","shanggan","王清珍","wang","四十五师卫生员","上甘岭战役里"),
        panel("她在收容所","station","shanggan",true),
        panel("二十多名伤病员","many","shanggan",true),
      ],sources:[bearers,interview,memory,trenches],
    },
    {
      ...base,...local,phase:"action",when:"坑道里 · 水、药和饭",area:"上甘岭战区 · 收治坑道",
      heading:"东西送进来了，还得一口一口喂进去",
      caption:"示意 · 轮廓与距离未复原",opening:sectionOpening+" 伤员姓名从《解放军报》和退役军人事务部作曹忠林，《人民日报海外版》写作曹中林。",sites:["shanggan"],
      spoken:[
        say("山路一被炮火封住，运送更难。坑道里缺水，也缺吃的。能送进来的东西，要靠卫生员递到伤员手边。卧着起不来的人，还要有人喂水、喂药、喂饭。"),
        say("有个伤员叫曹忠林。按王清珍的回忆，他伤得连嘴也张不开。王清珍把药弄碎，和着一点水喂给他，接着又喂他吃东西。后来，他的伤情慢慢稳了下来。"),
      ],
      actions:[
        areaPin(),panel("运送更难","supply","shanggan",true),
        panel("还要有人喂水","routine","shanggan",true),
        person("有个伤员叫曹忠林","shanggan","曹忠林","cao","伤员","王清珍把药弄碎"),
        panel("和着一点水","medicine","shanggan",true),
        panel("慢慢稳了下来","stable","shanggan",true),
      ],sources:[trenches,bearers,memory,veteran,interview],
    },
    {
      ...base,...local,phase:"resolution",when:"坑道里 · 有人稳了下来，也有人没能回来",area:"上甘岭战区 · 收治坑道",
      heading:"夜里还在值班，有些伤员终究没能救回来",
      opening:"按王清珍的口述分别呈现两段见闻。护士长和这名伤员在这份记录里未具名。",sites:["shanggan"],
      spoken:[
        say("王清珍还记得另一个人。白天他还和大家说话，到了夜里突然喘不上气。王清珍打着手电去看，尽力抢救，护士长也赶了过来。那个伤员没能救回来。","resolution"),
        say("还有一位伤员，请她唱一首歌。她唱的是《南泥湾》。这位战友第二天因伤牺牲。晚年接受采访时，她还说起这些人当时讲过的话。"),
      ],
      actions:[
        areaPin(),panel("到了夜里","night-duty","shanggan",true),
        person("护士长也赶了过来","shanggan","护士长","chief","姓名未记","那个伤员没能"),
        panel("没能救回来","loss","shanggan",true),
        panel("她唱的是","song","shanggan",true),
        panel("第二天因伤牺牲","remember","shanggan",true),
      ],sources:[interview,memory],
    },
    {
      ...base,...peninsula,phase:"resolution",when:"1952年11月25日 · 战役收束",area:"上甘岭 / 五圣山 / 金化一带",
      heading:"阵地争夺平息，有些归来的人把这段日子记下来",
      opening:"以志愿军战史的战役时段为准。伤员具体出院时间和去向未作推定。",sites:["shanggan","wusheng","kimhwa"],
      spoken:[
        say("按志愿军战史，这场战役从十月十四日打到十一月二十五日，四十三天。两处高地的争夺到了尾声，坑道里的伤员还要继续治伤。","resolution"),
        say("于明汉后来写下了半山腰接护的事。周培松也把他见到的夜路和担架写了下来。两个人的回忆，分别让我们看到送出和接手的人。"),
      ],
      actions:[
        areaPin(),pin(null,"wusheng","五圣山","shangganling-place","label"),
        panel("四十三天","campaign","shanggan"),
        person("于明汉后来","shanggan","于明汉","yu","写下接护经过","周培松也"),
        panel("半山腰接护的事","account","shanggan"),
      ],sources:[battle,rescue,bearers],
    },
    {
      ...base,...remembrance,phase:"aftermath",eraLabel:"今日寻迹",when:"战后 · 孝感 / 丹东",area:"湖北孝感 / 辽宁丹东",
      heading:"电影里有一个王兰，战地上有许多卫生员",
      opening:"电影角色、亲历者口述和今日纪念地点分别标注。",sites:["shanggan","xiaogan","dandong"],
      spoken:[
        say("一九五六年，电影《上甘岭》上映。编剧从王清珍的事迹得到启发，写出了卫生员王兰。电影里她唱《我的祖国》，王清珍记下的战地歌声里有《南泥湾》。","memory"),
        say("王清珍后来仍做卫生工作，退休后在湖北孝感给人看病。她去世以后，孙子刘航接着讲她。丹东的抗美援朝纪念馆，也让后来的人从坑道和补给认识这场战役。"),
      ],
      actions:[
        areaPin(),panel("电影《上甘岭》上映","film","shanggan"),
        panel("电影里她唱","two-songs","shanggan"),
        refocus("湖北孝感",[119.61,34.25,1.02],[120.31,39.67,.85],"拉回全图，转到回国生活和今日纪念地。"),
        pin("湖北孝感","xiaogan","湖北孝感 · 行医","shangganling-care"),
        panel("在湖北孝感","clinic","xiaogan"),
        panel("孙子刘航","family","xiaogan"),
        pin("丹东的抗美援朝纪念馆","dandong","丹东 · 抗美援朝纪念馆一带","shangganling-care"),
        panel("坑道和补给认识","museum","dandong"),
      ],sources:[interview,film,life,telling,collection,trenches],
    },
    {
      ...base,...remembrance,phase:"aftermath",eraLabel:"今日寻迹",when:"由坑道救护到海上迁居",area:"朝鲜半岛 / 浙江沿海",
      heading:"救护要有人接手，迁居也是一样",
      opening:"从上一处战区拉远，定位下一篇的大陈岛。",sites:["shanggan","dachen"],
      spoken:[
        say("回看上甘岭，一副担架把伤员从地面带到坑道里，接下来的夜里，还有人在一口一口喂水、换药。","memory"),
        say("下一篇把地图从山地转到海边，一九五五年，大陈岛的居民乘船离岛，到陌生的地方重新安家。","transition"),
      ],
      actions:[
        areaPin(),panel(null,"relay","shanggan",true),
        pin("大陈岛的居民","dachen","浙江 · 大陈岛","shangganling-care"),
        panel("把地图从山地转到海边","next","dachen"),
        refocus("把地图从山地转到海边",[122.31,31.61,.93],[122.28,36.1,.82],"把地图从朝鲜半岛拉向浙江沿海。"),
      ],sources:[bearers,memory,island],
      relatedStories:[link("civilian-modern-dachen","大陈迁居")],
    },
  ],{eraLabel:"当代 · 朝鲜战争",shortLabels:true});
}
