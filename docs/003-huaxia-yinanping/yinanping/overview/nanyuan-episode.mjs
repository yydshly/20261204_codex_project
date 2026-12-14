import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const nanyuanId="emotion-v4-tong-zhao-nanyuan";
export const nanyuanTitle="南苑撤离的队伍里";

const daxing=["北京市大兴区政府《团河—南苑守卫战》","https://www.bjdx.gov.cn/bjsdxqrmzf/zjdx/2050197/lsgc/602316/index.html"];
const chronology=["盐田区档案馆 · 北平、天津沦陷","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735532.html"];
const retreat=["房山政协《关于1937年7月29军北平抗战纪实》","https://zx.bjfsh.gov.cn/docs/20190617160823795563.pdf#page=1"];
const witnesses=["《丰台时报》· 王兰顺考证与乔德林等村民口述","https://www.bjft.gov.cn/fengtaishibao/html/2025-07/16/content_9500_18715539.htm"];
const zhao=["丰台区委党史办 · 赵登禹殉国、收葬和迁葬","https://www.bjft.gov.cn/fengtaishibao/resfile/2023-07-05/03/ftb-20230705-003.pdf#page=1"];
const roads=["《丰台时报》· 1947年北平市政府训令与道路命名","https://www.bjft.gov.cn/fengtaishibao/resfile/2025-08-25/04/ftb-20250825-004.pdf#page=1"];
const palace=["北京市园林绿化局 · 团河行宫遗址公园","https://yllhj.beijing.gov.cn/ggfw/bjsggml/zlgy/dxq/202206/t20220615_2741773.shtml"];
const shanghai=["上海党史网《追忆上海四行仓库保卫战》","https://www.ccphistory.org.cn/shds/shhm/content/99c49841-e546-42fe-9278-bdbd60a1a0c6.html"];

const places={
  beiping:place("北平 · 今北京老城",[116.398,39.914],chronology,"按今北京老城中心定位，1937年称北平。","right"),
  lugou:place("卢沟桥 · 北平西南",[116.213,39.849],chronology,"七七事变发生地。","left"),
  nanyuan:place("南苑 · 北平南郊",[116.394,39.797],daxing,"按南苑旧营区一带约标。","left"),
  langfang:place("廊坊 · 北平和天津之间",[116.703,39.515],chronology,"按旧铁路车站所在城区一带标示。","right"),
  tianjin:place("天津 · 北平东南",[117.205,39.132],chronology,"按当时城区一带标示。","right"),
  tuanhe:place("团河 · 今团河行宫遗址",[116.373,39.746],palace,"以现存行宫遗址指认团河一带。","right"),
  dahongmen:place("大红门 · 南苑以北",[116.400,39.844],witnesses,"按大红门一带标示，也用作时村口述的方位参照。","right"),
  southCity:place("北平南城 · 永定门方向",[116.399,39.872],retreat,"按老城南侧标示撤离方向，沿途道路未逐一标定。","left"),
  baoding:place("保定 · 二十九军转移方向",[115.483,38.866],retreat,"标保定城区方向，不指具体集结营地。","left"),
  streets:place("北京西城 · 两条纪念道路",[116.365,39.914],roads,"合标两条路所在的城区，仅说明命名和方位。","right"),
  warehouse:place("上海 · 四行仓库",[121.467,31.242],shanghai,"苏州河北岸，下一篇故事的地点。","left"),
};

const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"nanyuan-"+id,bounds,start,compactStart}});
const north=lens("north",[115.25,38.6,118,40.52],[116.57,39.64,1],[116.48,39.75,.87]);
const south=lens("south",[116.03,39.62,116.75,40.025],[116.39,39.823,1],[116.39,39.85,.86]);
const city=lens("city",[116.04,39.69,116.70,40.04],[116.385,39.858,1],[116.39,39.884,.85]);
const east=lens("east",[111.3,28.8,124.4,42.55],[117.30,35.72,1],[117.5,36.05,.86]);
const base={map:"wartime-control",segment:0,mapLayout:"nanyuan",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},eraLabel:"民国 · 北平",
  characterArt:{src:"assets/tour/portraits/republic-nanyuan.svg?v=1",roles:["tong","zhao","cadets","qiao"],columns:4,cellSize:96,
    caption:"人物图像为身份示意。地图按今天的地理底座标历史地名。"},
};
const pin=(cue,place,label,owner="nanyuan-post")=>({type:"city-control",cue,place,label,owner});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:130});
const path=(cue,sites,label,tone,until,traveler="direction")=>({
  ...arrow(cue,sites,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,
  travelMs:traveler==="party"?4200:2500,travelerCount:traveler==="party"?3:1,
});
const card=(cue,state,place,avoidPlaces,route=[])=>({
  type:"nanyuan-visual",cue,state,place,avoidPlaces,locate:false,panelHeight:164,
  routeClearance:route.flatMap((key,i)=>{
    if(!i)return [];
    const from=places[route[i-1]].coords,to=places[key].coords;
    return [.25,.5,.75].map(t=>from.map((value,j)=>value+(to[j]-value)*t));
  }),
});

export function nanyuanEpisode(){
  return episode(places,[
    {
      ...base,...north,phase:"opening",when:"1937年7月 · 卢沟桥事变后",area:"北平 / 卢沟桥 / 廊坊 / 天津",
      heading:"卢沟桥在城西南，二十九军军部在城南",
      caption:"北平城与南苑营区分开 · 1937年7月形势",
      opening:"从四川回到前篇提过的卢沟桥。先认清北平的南郊，再顺着地图向东南看廊坊与天津。",
      sites:["beiping","lugou","nanyuan","langfang","tianjin"],
      spoken:[
        say("在四川，王建堂听说卢沟桥打起来，决定离家。把时间拨回一九三七年七月，地图转回北平，也就是今天的北京。","context"),
        say("卢沟桥在城西南。往东看，城南的南苑是二十九军军部所在。二十六日，日军进攻北平和天津之间的廊坊。到月底，战事已经从卢沟桥逼近南苑。"),
      ],
      actions:[pin(null,"beiping","北平 · 当时的城区"),pin("卢沟桥在城西南","lugou","卢沟桥 · 七七事变","nanyuan-alert"),
        pin("城南的南苑","nanyuan","南苑 · 二十九军军部"),pin("北平和天津之间","tianjin","天津 · 东南方向"),
        pin("北平和天津之间","langfang","廊坊 · 26日遭进攻","nanyuan-alert"),
        card("战事已经从卢沟桥","pressure","nanyuan",["beiping","lugou","langfang","tianjin"])],
      sources:[daxing,chronology],
    },
    {
      ...base,...south,phase:"action",when:"1937年7月27日 · 团河到南苑",area:"团河 / 南苑",
      heading:"佟麟阁在南苑，赵登禹从南面赶来",
      caption:"团河是增援途中有记载的一站 · 虚线示方向",
      opening:"先认两位将领。佟麟阁是二十九军副军长，赵登禹是一三二师师长。",
      sites:["tuanhe","nanyuan"],
      spoken:[
        say("负责南苑防务的佟麟阁，是二十九军副军长。营里除了官兵，还有军训团的学生，有的人训练没多久，还没上过战场。"),
        say("来增援的是一三二师师长赵登禹。二十七日，他带队赶到南苑南边的团河。那天团河也打了起来，傍晚赵登禹带部队转入南苑。"),
      ],
      actions:[pin(null,"nanyuan","南苑 · 二十九军军部"),cast("佟麟阁","nanyuan","佟麟阁","tong","二十九军副军长","军训团的学生"),
        cast("军训团的学生","nanyuan","军训团学员","cadets","刚受训不久","赵登禹"),
        pin("南苑南边的团河","tuanhe","团河 · 南面来援"),cast("南苑南边的团河","tuanhe","赵登禹","zhao","一三二师师长","带部队转入南苑"),
        path("带部队转入南苑",["tuanhe","nanyuan"],"从团河转入南苑","nanyuan-move",undefined,"party"),
        card("带部队转入南苑","rejoin","tuanhe",["tuanhe","nanyuan"],["tuanhe","nanyuan"])],
      sources:[daxing,retreat,palace],
    },
    {
      ...base,...city,phase:"action",when:"1937年7月28日上午 · 南苑防务",area:"南苑 / 北平南城",
      heading:"炮火打断联络，南苑守军开始撤离",
      caption:"营区与城南之间已难以通行 · 状态依次标出",
      opening:"把营区、城区和城南通道放在同一张图上。",
      sites:["nanyuan","southCity"],
      spoken:[
        say("二十八日清晨，日军从地面和空中进攻南苑。通讯设备被炸毁，不少守军联系不上指挥部。通往北平的公路也遭到截断。"),
        say("到中午，南苑守军已经伤亡很重，有日军攻进营区。佟麟阁和赵登禹带队离开正在失守的营地，往北平城方向撤离。"),
      ],
      actions:[pin(null,"nanyuan","南苑 · 守军驻地"),pin("进攻南苑","nanyuan","南苑 · 日军进攻","nanyuan-alert"),
        card("通讯设备被炸毁","cut","nanyuan",["nanyuan","southCity"]),
        pin("通往北平的公路","southCity","北平南城 · 公路受阻","nanyuan-alert"),
        card("有日军攻进营区","withdraw","nanyuan",["nanyuan","southCity"]),
        path("往北平城方向撤离",["nanyuan","southCity"],"向北撤往城区 · 方向示意","nanyuan-move",undefined,"party")],
      sources:[daxing,retreat],
    },
    {
      ...base,...city,phase:"resolution",when:"1937年7月28日 · 撤离途中",area:"南苑 / 大红门 / 北平南城",
      heading:"队伍经过大红门一带，两名将领没有回城",
      caption:"向北撤离 · 虚线示方向",
      opening:"向北撤的队伍经过大红门一带。听到人名时，地图会标出他们当时的身份。",
      sites:["nanyuan","dahongmen","southCity"],
      spoken:[
        say("从南苑往北撤，要经过大红门一带。途中又遇日军，官兵和军训团的学员死伤很多。佟麟阁和赵登禹先后战死，没能回到城里。","resolution"),
        say("房山政协的文史资料还记了另一队人，有教官，也有受训的军官。他们离开了营地。撤出来的官兵有人继续跟部队转移，伤亡者的姓名和后来行迹，现有材料没有记全。","resolution"),
      ],
      actions:[pin(null,"nanyuan","南苑 · 撤出营区"),pin(null,"southCity","北平南城 · 原撤离方向"),
        pin("大红门一带","dahongmen","大红门一带 · 路上遇敌","nanyuan-alert"),
        path("大红门一带",["nanyuan","dahongmen","southCity"],"从营区向北 · 节点示意","nanyuan-move","先后战死","party"),
        cast("军训团的学员","nanyuan","军训团学员","cadets","许多人死伤","佟麟阁"),
        cast("佟麟阁","dahongmen","佟麟阁","tong","当日战死","房山政协"),
        cast("和赵登禹先后","dahongmen","赵登禹","zhao","当日战死","房山政协"),
        card("先后战死","fallen","dahongmen",["nanyuan","dahongmen","southCity"],["nanyuan","dahongmen","southCity"]),
        card("他们离开了营地","survivors","nanyuan",["nanyuan","dahongmen","southCity"])],
      sources:[retreat,daxing,witnesses,zhao],
    },
    {
      ...base,...city,phase:"aftermath",when:"1937年7月28日以后 · 乡亲与红十字会",area:"大红门一带 / 北平 / 卢沟桥",
      heading:"乔德林记得，是村民收埋了倒在田边的士兵",
      caption:"时村村民口述 · 战后迁葬",
      opening:"听时村村民乔德林的回忆，再看两位将领与一部分士兵怎样被收殓。",
      sites:["dahongmen","beiping","lugou"],
      spoken:[
        say("时村的乔德林当年十三岁。他多年后回忆，家人曾躲进地窖。日军走后，田边躺着许多二十九军的士兵。是村里人把战士的遗体收埋在路边。","memory"),
        say("佟麟阁的遗体后来由红十字会运回城里，暂放在柏林寺。赵登禹先葬在大红门附近，抗战胜利后，他和一批阵亡将士的遗骨迁到了卢沟桥畔。","memory"),
      ],
      actions:[pin(null,"dahongmen","大红门一带 · 时村口述参照"),cast("乔德林当年十三岁","dahongmen","乔德林","qiao","时村村民","佟麟阁"),
        card("家人曾躲进地窖","village","dahongmen",["dahongmen","beiping","lugou"]),
        card("村里人把战士","burial","dahongmen",["dahongmen","beiping","lugou"]),
        pin("暂放在柏林寺","beiping","北平城内 · 遗体暂厝柏林寺","nanyuan-memory"),
        pin("迁到了卢沟桥畔","lugou","卢沟桥畔 · 战后迁葬","nanyuan-memory")],
      sources:[witnesses,zhao],
    },
    {
      ...base,...north,phase:"aftermath",when:"1937年7月底与1947年 · 撤到保定、北平命名",area:"北平 / 保定",
      heading:"二十九军主力撤向保定，北平后来把名字留在街上",
      caption:"撤往保定 · 战后命名",
      opening:"先看保定的方向，再回到今天北京仍可找到的两条路。",
      sites:["beiping","baoding","streets"],
      spoken:[
        say("南苑失守后，宋哲元率二十九军主力撤向保定。七月二十九日，北平沦陷。","resolution"),
        say("十年后，北平市政府用两位将领的名字给街道命名。今天到北京，还能顺着路牌找到佟麟阁路和赵登禹路。","memory"),
      ],
      actions:[pin(null,"beiping","北平 · 二十九军原驻地"),
        pin("撤向保定","baoding","保定 · 主力转移方向"),
        path("撤向保定",["beiping","baoding"],"往西南转移 · 去保定","nanyuan-move","北平沦陷","party"),
        pin("北平沦陷","beiping","北平 · 7月29日沦陷","nanyuan-alert"),
        pin("给街道命名","streets","北京西城 · 两条纪念道路","nanyuan-memory"),
        card("给街道命名","roads","streets",["beiping","baoding"])],
      sources:[chronology,retreat,roads],
    },
    {
      ...base,...east,phase:"aftermath",when:"1937年10月 · 从北平转到上海",area:"北平 / 上海",
      heading:"三个月后，上海苏州河边也有一支队伍接到撤离命令",
      caption:"篇间转场 · 从北平切换到上海",
      opening:"沿地图向东南，看到苏州河的北岸。下一篇从四行仓库讲起。",
      sites:["beiping","warehouse"],
      spoken:[
        say("这里是七月的北平。接下来把时间推到同年十月，沿地图向东南，去看上海苏州河边的四行仓库。那里也有一支守军接到了撤离命令。","memory"),
      ],
      actions:[pin(null,"beiping","北平 · 7月"),
        pin("上海苏州河边","warehouse","上海 · 四行仓库","nanyuan-memory"),
        card("接到了撤离命令","next","warehouse",["beiping","warehouse"])],
      listenNext:"guard-modern-sihang",sources:[chronology,shanghai],
      relatedStories:[link("guard-modern-sihang","四行仓库")],
    },
  ],{eraLabel:"民国 · 北平与南苑",shortLabels:true});
}
