import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const langyaId = "emotion-v4-langyashan";
export const langyaTitle = "狼牙山五壮士";

const park = ["湖北党史网 · 宜城同难官兵公墓","https://www.hbdsw.org.cn/jcfb/hsly/202103/t20210301_171557.shtml"];
const archives = ["中央党史和文献研究院 · 训令、战报和1941年通讯","https://www.dswxyjy.org.cn/n1/2016/0715/c396982-28557566.html"];
const recollection = ["葛振林《战斗在狼牙山》","https://www.dswxyjy.org.cn/n/2015/1019/c244516-27715355.html"];
const local = ["曲阳县方志 · 葛振林与救助他的于药夫","https://quyang.gov.cn/d/fangzhiquyang/2129.html"];
const revisit = ["《人民日报》· 悬崖上的丰碑","https://he.people.com.cn/n2/2025/0908/c192235-41344530.html"];
const battle = ["盐田档案与史志信息网 · 1941年9月25日狼牙山五壮士","https://www.yantian.gov.cn/ytdayszxxw/lsjt/content/post_11735105.html"];
const railway = ["河北省政协《文史精华》· 晋察冀抗日根据地的秘密交通线","https://www.hebzx.gov.cn/system/2024/06/19/030294101.shtml"];
const exit = ["北京市退役军人事务局 · 狼牙山军民转移及电影回看","https://tyjrswj.beijing.gov.cn/ywdt/fcsj/202312/t20231218_3502551.html"];
const court = ["最高人民法院 · 狼牙山战斗与地方部队组织转移","https://www.court.gov.cn/zixun/xiangqing/22632.html"];
const paper = ["红网 · 重读1941年11月5日的《晋察冀日报》","https://hn.rednet.cn/content/646942/83/15172672.html"];
const memorial = ["南京大学 · 狼牙山五勇士纪念塔碑文","https://hqjt.nju.edu.cn/dsxx/e7/af/c43059a583599/page.htm"];
const famine = ["中国天气网 · 1942年河南灾荒和陇海铁路","https://www.weather.com.cn/zt/kpzt/1760015.shtml"];

const places = {
  nangua:place("南瓜店 · 湖北宜城",[112.379,31.835],park,"接前篇张自忠与同难官兵公墓。","left"),
  langya:place("狼牙山 · 河北易县",[115.16,39.14],battle,"前篇转场以来沿用同一山区约位。狼牙山在易县县城西南。","left"),
  yi:place("易县 · 河北",[115.497,39.351],battle,"用今易县县城帮助找到西南方向的狼牙山区。","right"),
  beiping:place("北平 · 今北京",[116.40,39.91],railway,"平汉铁路北端，1941年在日军占领下。","right"),
  baoding:place("保定 · 平汉铁路",[115.48,38.87],railway,"标铁路沿线的城市参照。","right"),
  shimen:place("石门 · 今石家庄",[114.51,38.04],railway,"标平汉铁路沿线，只连主要节点。","right"),
  taihang:place("太行山北段",[114.26,39.05],railway,"标北岳抗日根据地所在的大致山区，不画1941年精确边界。","left"),
  outer:place("山外 · 东北侧方向",[115.31,39.23],exit,"以东北侧表示军民向外转移的方向，非精确出山口及终点。","right"),
  summit:place("棋盘陀 · 狼牙山主峰一带",[115.168,39.127],memorial,"用纪念塔区域定位主峰，未标五人各自落点。","right"),
  luoyang:place("洛阳 · 陇海铁路",[112.44,34.68],famine,"下一篇的地图起点，标洛阳城区。","left"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"langya-"+id,bounds,start,compactStart},
});
const handoff = lens("handoff",[104,27,119,41],[113.65,35.5,1.26],[113.65,38.4,.72]);
const north = lens("north",[112.8,37.1,117.36,41.46],[115.36,39.11,.95],[115.42,40.16,.67]);
const massif = lens("massif",[114.98,39.015,115.58,39.4],[115.25,39.185,.92],[115.30,39.303,.76]);
const ridge = lens("ridge",[115.075,39.06,115.36,39.265],[115.196,39.147,.95],[115.226,39.204,.73]);
const south = lens("south",[109.5,32,118.4,41],[113.78,36.55,.95],[113.31,38.7,.72]);
const base = {
  map:"wartime-control",segment:0,mapLayout:"langya",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{
    src:"assets/tour/portraits/republic-langya.svg",cellSize:96,columns:8,
    roles:["leader","deputy","delin","fucai","xueyi","resident","organizer","helper"],
    caption:"人物图标示意。铁路和转移路线只标主要节点与大致方向。",
  },
};
const pin = (cue,place,label,owner="place") => ({type:"city-control",cue,place,label,owner:"langya-"+owner});
const actor = (cue,place,name,role,detail,until) => ({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(126,55+name.length*14,55+detail.length*11),
});
const route = (cue,path,direction,tone,until,options={}) => ({
  ...arrow(cue,path,direction,"langya-"+tone,"direction",until),
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,travelMs:2200,channelClearance:9,...options,
});
const panel = (cue,state,place,properties={}) => ({
  type:"langya-visual",cue,state,place,locate:false,panelHeight:144,...properties,
});
const position = (cue,view,compactView,guidance) => ({type:"guidance",cue,view,compactView,guidance});

export function langyaEpisode() {
  const headline = "棋盘陀上的五个“神兵”";
  return episode(places,[
    {
      ...base,...handoff,phase:"opening",when:"1941年9月",area:"湖北宜城 / 河北易县",
      heading:"从南瓜店往北，去看一座太行山里的山峰",
      caption:"宜城到易县为导览转场",sites:["nangua","langya"],
      opening:"从宜城纪念同难官兵的墓碑转到河北。狼牙山上也立过一块碑，先记下了三个名字。",
      spoken:[
        say("上一回，到湖北宜城的南瓜店，见过那座同难官兵公墓。现在把地图往北移，时间来到一九四一年九月。","context"),
        say("河北易县西南，有一片山叫狼牙山。战斗结束后，人们记住了五个名字。其中三个人没能回来，还有两个人，是山里的人帮着救回去的。"),
      ],
      actions:[
        pin(null,"nangua","南瓜店 · 上一篇","hub"),panel("同难官兵","stone","nangua"),
        position("地图往北移",[114.1,36.7,1.45],[114.1,39,.8],"把镜头从宜城移向易县。"),
        pin("河北易县西南","langya","狼牙山 · 易县西南","hub"),panel("河北易县西南","locate","langya"),
        panel("五个名字","five","langya"),panel("还有两个人","tworeturn","langya"),
      ],
      sources:[park,battle,archives,local],
    },
    {
      ...base,...north,phase:"action",when:"1941年秋",area:"太行山北段 / 平汉铁路",
      heading:"东边是铁路和据点，西边是根据地的山",
      caption:"铁路连主要城市 · 根据地只标活动区域",sites:["beiping","baoding","shimen","taihang","yi","langya"],
      opening:"先辨认平汉铁路和太行山的位置。根据地在日军占领区背后，控制范围随战事变化。",
      cityPlan:[{part:"track",open:true,outline:["beiping","baoding","shimen"].map(id=>places[id].coords)}],
      spoken:[
        say("先认地图上的铁路。平汉铁路从北平向南，经过保定和石门。石门就是今天的石家庄。日军控制铁路沿线，并设据点来切断根据地之间的往来。"),
        say("铁路往西，看太行山的北段。狼牙山这片山里，是晋察冀抗日根据地的北岳区。铁路沿线与山区，你可以看出它们隔得并不远。"),
        say("一九四一年秋，日军扩大扫荡。附近易县、涞源、徐水、满城的地方干部、游击队和百姓，有人进了狼牙山区避险。"),
      ],
      actions:[
        pin("从北平","beiping","北平","occupied"),panel("平汉铁路","rail","baoding"),
        pin("经过保定","baoding","保定","occupied"),pin("和石门","shimen","石门 · 今石家庄","occupied"),
        panel("设据点","blocks","baoding"),pin("太行山的北段","taihang","北岳区 · 太行山北段","hub"),
        pin("狼牙山这片","langya","狼牙山","hub"),panel("北岳区","ridge","taihang"),
        pin("附近易县","yi","易县"),panel("进了狼牙山区","shelter","langya"),
      ],
      sources:[railway,local,archives,exit],
    },
    {
      ...base,...massif,phase:"action",when:"1941年9月下旬",area:"易县 / 狼牙山外围",
      heading:"先把百姓送出山，再让连队撤",
      caption:"东北侧为转移方向示意 · 出山小路与终点未详",sites:["yi","langya","outer"],
      opening:"谁先走，谁留下，决定了撤离的队伍能不能拉开距离。",
      spoken:[
        say("九月下旬，日军和伪军逼近狼牙山。在山里，要先带出去的，有地方机关的人员，也有来躲避战事的百姓。"),
        say("第一军分区司令员杨成武组织部队接应。外围部队把日伪军的注意力牵往南面，狼牙山东北侧有了转移的机会。"),
        say("七连和民兵留下来掩护。山里的百姓和地方机关先走，七连随后撤出。一部分人已经走远，还需要有人留到最后。"),
      ],
      actions:[
        pin(null,"langya","狼牙山区","hub"),pin(null,"yi","易县"),
        panel("逼近","pressure","langya"),panel("来躲避","people","langya"),
        actor("杨成武","langya","杨成武","organizer","第一军分区司令员","东北侧"),
        panel("注意力","support","langya"),pin("东北侧","outer","东北侧 · 出山方向","hub"),
        panel("东北侧","opening","outer"),actor("七连和民兵","langya","七连和民兵","resident","在山中掩护","随后撤出"),
        route("地方机关先走",["langya","outer"],"军民向外转移","civilian",null,{via:{outer:"七连随后撤出"}}),
        panel("地方机关先走","depart","outer"),panel("留到最后","rear","langya"),
      ],
      sources:[local,exit,court,archives],
    },
    {
      ...base,...ridge,phase:"action",when:"1941年9月25日",area:"狼牙山区 / 七连六班",
      heading:"守在最后的五个人是谁",
      caption:"五人集中到一张名册 · 图标为身份示意",sites:["langya","summit"],
      opening:"镜头从撤离的队伍转回七连六班。先认清五个名字，后面才能看见他们各自的结局。",
      spoken:[
        say("九月二十五日，七连六班留下断后。班长叫马宝玉，副班长叫葛振林。"),
        say("另外三位战士是胡德林、胡福才和宋学义。胡德林和胡福才都是河北容城人，宋学义来自河南沁阳。"),
        say("他们的任务，是拖住还在进山的敌人。让百姓和离开的部队走得更远一点，给其他人留下时间。"),
      ],
      actions:[
        pin(null,"langya","七连六班 · 山区","hub"),
        panel("七连六班","roster","langya"),
        actor("班长叫马","langya","马宝玉","leader","六班班长","副班长叫"),
        actor("副班长叫","langya","葛振林","deputy","副班长","胡德林"),
        panel("班长叫马","leaders","langya"),
        actor("战士是胡德林","langya","胡德林","delin","河北容城人","胡福才"),
        actor("胡福才","langya","胡福才","fucai","河北容城人","宋学义"),
        actor("宋学义","langya","宋学义","xueyi","河南沁阳人","他们的任务"),
        panel("战士是胡德林","soldiers","langya"),panel("他们的任务","time","langya"),
      ],
      sources:[battle,exit,archives],
    },
    {
      ...base,...ridge,phase:"action",when:"1941年9月25日",area:"狼牙山 / 棋盘陀",
      heading:"路再往上，就只剩棋盘陀",
      caption:"两条方向为地形示意 · 史料未载完整山路",sites:["outer","langya","summit"],
      opening:"同一天，外撤队伍要下山，六班却继续上山。旧战报和当事人回忆各留下了一段。",
      spoken:[
        say("一分区的战斗详报记载，六班掩护部队转移时，退路被敌人截断。他们继续抵抗。"),
        say("葛振林后来回忆，他们身后还有追兵。如果顺着队伍撤离的方向走，可能把敌人引向已经离开的人。他们转向棋盘陀顶峰，继续把追兵留在山上。"),
        say("棋盘陀的一边是上山的路，另外三面是悬崖。哪一道山沟、哪一个拐弯走过，今天已经无法逐段确定。"),
      ],
      actions:[
        pin(null,"langya","六班留在山区","hub"),pin(null,"outer","军民转移方向"),
        panel("详报记载","report","langya"),panel("退路被","blocked","langya"),
        actor("葛振林后来","langya","葛振林","deputy","当事人回忆","转向棋盘陀"),
        panel("顺着队伍","choice","langya"),
        position("转向棋盘陀",[115.174,39.144,1.54],[115.18,39.154,1.42],"从狼牙山区推近棋盘陀。箭头只示方向。"),
        route("转向棋盘陀",["langya","summit"],"六班退向主峰","ridge",null,{via:{summit:"另外三面"}}),
        pin("转向棋盘陀","summit","棋盘陀 · 主峰一带","hub"),panel("转向棋盘陀","uphill","summit"),
        panel("三面是悬崖","cliffs","summit"),
      ],
      sources:[archives,recollection,battle],
    },
    {
      ...base,...ridge,phase:"resolution",when:"1941年9月25日",area:"棋盘陀主峰一带",
      heading:"三个人牺牲，两个人受伤生还",
      caption:"以棋盘陀主峰作方位参照",sites:["summit"],
      opening:"到了崖边，战斗记录没有给每个人留下同样多的细节。五人的名字和结局可以一一对上。",
      spoken:[
        say("那天，五个人在棋盘陀打到弹药用尽。他们毁掉武器，最后跳下悬崖。","resolution"),
        say("班长马宝玉牺牲了，战士胡德林和胡福才也没有回来。副班长葛振林、战士宋学义受了伤，还活着。","resolution"),
      ],
      actions:[
        pin(null,"summit","棋盘陀 · 主峰一带","hub"),panel("棋盘陀","last","summit"),
        panel("跳下悬崖","silence","summit"),panel("马宝玉牺牲","loss","summit"),
        panel("葛振林","hurt","summit"),
      ],
      sources:[archives,recollection,memorial],
    },
    {
      ...base,...ridge,phase:"aftermath",when:"战后 · 获救经过",area:"棋盘陀一带",
      heading:"离开山崖以后，谁把他们接回去",
      caption:"获救以棋盘陀一带示意 · 获救点与行程未定",sites:["summit"],
      opening:"军区战报记下两人得救后归队。怎样脱险，还能从葛振林的回忆和当地记述接着往下读。",
      spoken:[
        say("葛振林回忆，他和宋学义被山腰的树枝挂住，受了伤。军区战报接着记，两人经人救助，后来归队。","memory"),
        say("曲阳县的地方志记了一位救人的乡亲，叫于药夫。《人民日报》后来寻访，写作余药夫，还提到道士李元忠也给过帮助。救护的细节，材料记得不完全一样。","memory"),
      ],
      actions:[
        pin(null,"summit","棋盘陀一带","hub"),panel("山腰的树枝","branches","summit"),
        actor("他和宋学义","summit","葛振林、宋学义","deputy","两人负伤生还","军区战报"),
        panel("后来归队","return","summit"),
        actor("叫于药夫","summit","于药夫","helper","曲阳县方志所记","后来寻访"),
        panel("叫于药夫","gazetteer","summit"),panel("写作余药夫","revisit","summit"),
        panel("道士李元忠","help","summit"),panel("不完全一样","versions","summit"),
      ],
      sources:[archives,recollection,local,revisit],
    },
    {
      ...base,...massif,phase:"aftermath",when:"1941年10月至11月",area:"狼牙山 / 晋察冀边区",
      heading:"战报、训令和报纸，各留下了什么",
      caption:"早期报道和随后查明的情况按时间展示",sites:["summit","langya"],
      opening:"人们一开始收到的消息并不齐全。当时的报纸、军区训令和后来采访，有一个逐渐把名字对上的过程。",
      spoken:[
        say("十月初，延安的《解放日报》刊过一条早期消息，标题说的是七人殉国。到了十月十八日，军区训令已经写明，五人中三位牺牲，两位负伤。","memory"),
        say("十一月五日，《晋察冀日报》刊登记者沈重的采访通讯，题目是《棋盘陀上的五个神兵》。眼前这张，就是刊载那篇通讯的旧报影印。","memory"),
      ],
      actions:[
        pin(null,"summit","狼牙山 · 战斗发生地","hub"),panel("早期消息","early","summit"),
        panel("十月十八日","order","summit"),panel("十一月五日","paper","summit",{material:"langya-newspaper"}),
        panel("题目是","headline","summit",{text:headline,material:"langya-newspaper"}),
      ],
      sources:[archives,paper],
    },
    {
      ...base,...massif,phase:"aftermath",when:"战后 / 今日",area:"棋盘陀 / 纪念塔",
      heading:"电影讲到崖边，史料还记着山下的人",
      caption:"电影为后世演绎 · 纪念塔标在棋盘陀一带",sites:["summit","langya"],
      opening:"幸存的两人后来各有去向。纪念碑、报刊和电影，留下来的是不同的片段。",
      spoken:[
        say("葛振林后来还在部队，离休后去学校等地方讲当年的事。宋学义回到河南沁阳的北孔村，参加家乡建设。","memory"),
        say("后来拍过电影《狼牙山五壮士》。老电影把结尾停在五位战士跳崖，电影里的对白和镜头是创作。那之后发生的事，还要看战报、当事人回忆和乡亲留下的记述。","memory"),
        say("回到棋盘陀。军区曾为三位牺牲的战士建碑。今天还能在那里看到狼牙山五勇士纪念塔。","memory"),
      ],
      actions:[
        pin(null,"summit","棋盘陀 · 纪念塔","hub"),panel("葛振林后来","ge","summit"),
        panel("宋学义回到","song","summit"),panel("拍过电影","film","summit"),
        panel("战报、当事人","record","summit"),panel("为三位","three","summit"),panel("纪念塔","today","summit"),
      ],
      sources:[local,exit,revisit,memorial],
    },
    {
      ...base,...south,phase:"aftermath",when:"1942年",area:"河北易县 / 河南洛阳",
      heading:"沿着地图，去看又一次离家",
      caption:"从河北转到河南 · 导览转场",sites:["summit","luoyang"],
      opening:"狼牙山里，有人掩护百姓走出山。下一篇的百姓，要从洛阳车站挤上一列西行的火车。",
      spoken:[
        say("在狼牙山，是有人留下，才给转移的人争来了时间。","memory"),
        say("下一篇，地图往南，沿着时间走到一九四二年的河南。","transition"),
        say("到洛阳看看。遇上饥荒，许多人离开家，想沿陇海铁路往西走。","transition"),
      ],
      actions:[
        pin(null,"summit","狼牙山","hub"),panel("有人留下","keep","summit"),
        position("地图往南",[113.43,36.28,1.04],[113.48,38,.63],"由河北易县转向河南洛阳。"),
        pin("洛阳","luoyang","洛阳 · 陇海铁路","hub"),panel("洛阳","next","luoyang"),
      ],
      sources:[archives,famine],relatedStories:[link("civilian-republic-henan-famine-railway","河南饥荒与陇海铁路")],
    },
  ],{eraLabel:"民国 · 晋察冀抗日根据地",shortLabels:true});
}
