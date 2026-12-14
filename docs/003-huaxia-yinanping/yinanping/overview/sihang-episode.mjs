import {arrow,character,episode,link,place,point,say} from "./pre-qin-episode-tools.mjs";
import {newBritainAtlas,suzhouCreek,warehouseFootprint} from "./sihang-geography.mjs";

export const sihangId="guard-modern-sihang";
export const sihangTitle="四行仓库撤出来以后，将士去了哪里";

const battle=["四行仓库抗战纪念馆 · 大场失守、留守与市民支援","https://www.ccphistory.org.cn/shds/shhm/content/99c49841-e546-42fe-9278-bdbd60a1a0c6.html"];
const museum=["《人民日报》· 四行仓库西墙、官兵和战况","https://cpc.people.com.cn/n1/2025/0404/c64387-40453545.html"];
const historyMap=["中央研究院 · 1937年《大上海新地图》","https://gis.sinica.edu.tw/shanghai/"];
const creek=["OpenStreetMap 贡献者 · 苏州河现今河道（ODbL）","https://www.openstreetmap.org/way/1005345489"];
const withdraw=["四行仓库抗战纪念馆与上海党史网 · 经浙江路桥撤往孤军营","https://www.ccphistory.org.cn/shds/bdxx/content/4f530c4b-5902-41c0-98ea-20ff1d0b69f9.html"];
const scout=["上海市静安区退役军人事务局 · 杨惠敏与撤离节点","https://www.thepaper.cn/newsDetail_forward_25081541"];
const versions=["周游 · 献旗的早期报道、回忆与电影演绎","https://yangtze.silkroadinfo.org.cn/2018/5/31/20180531101514.pdf"];
const photo=["布里斯托大学中国历史照片库 · 1937年10月29日旗帜照片目录","https://www.hpcbristol.sjtu.edu.cn/visual/jm04-102"];
const camp=["上海市静安区 · 余姚路孤军营旧址","https://www.jingan.gov.cn/jagl/006001/006001006/006001006003/20150119/6585b6fc-a444-4c14-9978-d47812102bb2.html"];
const aid=["上海市民政局 · 孤军营的市民援助与生产","https://mzj.sh.gov.cn/lnb-wsws/20200518/MZ_LNB12_15881.html"];
const race=["上海市档案馆 · 从跑马厅到人民的广场","https://www.shda.gov.cn/archives/gdxw/202601/t20260119_76428.html"];
const oldBank=["上海市房屋管理局 · 北苏州路1040号中国银行仓库","https://fgj.sh.gov.cn/yxlsjzcs/20200331/e3b99cf457ae48cab87ad5c02aa0fee3.html"];
const fate=["央视新闻 · 纪念馆展陈与战俘去向","https://m.news.cntv.cn/2015/08/16/ARTI1439689689500727.shtml"];
const letters=["1946年请接运四行孤军公文及来函 · 转录","https://zh.wikisource.org/zh-hans/第一绥靖区司令部政治部呈请外交部设法将留澳四行孤军接运回国"];
const veteran=["《新华每日电讯》· 四行守军杨养正","https://www.xinhuanet.com/politics/20250822/c697b341700740b2b4d3016eb3736edd/c.html"];
const trial=["中国第二历史档案馆 · 罗瑾、吴旋保留的南京相册","https://www.shac.net.cn/sy_59/njdatu/201512/t20151210_3457.html"];

const places={
  dachang:place("大场 · 上海市区西北",[121.407,31.302],battle,"按大场镇一带定位。标防线失守节点，未复原逐街推进。","left"),
  zhabei:place("闸北 · 苏州河以北",[121.459,31.257],battle,"按旧闸北近上海北站一带标示，不代表整个闸北范围。","left"),
  harbour:place("长江口 · 上海方向",[121.710,31.391],historyMap,"提供长江口与上海城区的相对位置。","right"),
  west:place("沪西 · 主力撤防方向",[121.391,31.229],battle,"沪西方向点，不代表部队集结点或完整行军路线。","left"),
  warehouse:place("四行仓库 · 苏州河北岸",[121.46663,31.24222],withdraw,"按今天楼体定位，不同于西藏路桥和东侧其它仓库。","left"),
  across:place("河南岸 · 公共租界一侧",[121.46632,31.24029],battle,"是仓库附近市民观望的河岸一带，不代表整个公共租界。","left"),
  river:place("苏州河",[121.46925,31.24307],creek,"以现今河道定位。","above"),
  civilians:place("西藏路 · 南岸市民观望一带",[121.46745,31.23900],battle,"据纪念馆记录按今北京路口一带约位，居民位置各不相同。","right"),
  xizang:place("西藏路桥 · 当年的新垃圾桥",[121.46760,31.24213],historyMap,"标今桥址。浙江路桥才是纪念馆梳理的撤离过河点。","right"),
  qufu:place("西藏北路曲阜路口 · 撤离途中",[121.46725,31.24442],withdraw,"按路口区域定位，不标碉堡确址。","left"),
  bank:place("中国银行仓库 · 临时休整地",[121.46831,31.24308],oldBank,"北苏州路1040号，按现存楼体约位。","right"),
  zhejiang:place("浙江路桥 · 过苏州河处",[121.47198,31.24333],withdraw,"按今桥址定位。过河路线取纪念馆梳理。","right"),
  bridgeSouth:place("浙江路桥南端 · 进入公共租界一侧",[121.47202,31.24268],withdraw,"按今桥南端定位，不作租界边界。","right"),
  race:place("跑马总会旧址 · 今天的上海市历史博物馆",[121.46662,31.23262],race,"按今馆址标当时休整节点，不确定具体停留房间。","right"),
  camp:place("胶州路孤军营 · 今余姚路321弄",[121.43450,31.23773],camp,"按胶州路与余姚路交叉口一带约位。","left"),
  nearby:place("孤军营外 · 周围街坊",[121.4362,31.2369],aid,"仅示市民援助来自营外，不对应特定住户或街道。","right"),
  chongqing:place("重庆 · 杨养正战后生活",[106.583,29.575],veteran,"取弹子石一带作地点参照。中途未绘路线。","left"),
  nanjing:place("南京 · 下一篇相册",[118.791,32.055],trial,"取城市区域，以便衔接罗瑾与吴旋。","left"),
  wusong:place("上海吴淞 · 一封战后信中所记登船地",[121.502,31.380],letters,"图上按吴淞口标方向。信未注明具体泊位。","left"),
  britain:place("新不列颠岛 · 拉包尔一带",[152.164,-4.199],letters,"今巴布亚新几内亚。用拉包尔定位岛上的到达方向，营区与工地未逐点定位。"),
};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"sihang-"+id,bounds,start,compactStart}});
const metro=lens("metro",[121.27,31.11,121.79,31.48],[121.50,31.27,.96],[121.50,31.31,.86]);
const banks=lens("banks",[121.454,31.233,121.483,31.254],[121.4687,31.2426,1.03],[121.4686,31.2445,.92]);
const crossing=lens("crossing",[121.459,31.227,121.480,31.250],[121.4693,31.2395,1.03],[121.469,31.2408,.92]);
const acrossCity=lens("cross-city",[121.419,31.214,121.493,31.264],[121.455,31.239,1.03],[121.455,31.243,.87]);
const longRiver=lens("yangtze",[103.7,24.8,125,36.7],[113.3,30.5,1],[113.7,32.1,.84]);
const base={map:"wartime-control",segment:0,mapLayout:"sihang",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},characterArt:{
    src:"assets/tour/portraits/republic-sihang.svg",cellSize:96,columns:4,
    roles:["yang","xie","veteran","scout"],caption:"人物缩略图为身份示意；杨惠敏旧照可单独查看。",
  }};
const city={waterDetail:{rings:[],citySchematic:true},waterways:[suzhouCreek],
  cityPlan:[{part:"warehouse",outline:warehouseFootprint}]};
const pin=(cue,place,label,owner="sihang-place")=>({type:"city-control",cue,place,label,owner});
const person=(cue,site,name,role,detail,until)=>({...character(cue,site,name,role,detail,until),compact:true});
const line=(cue,sites,label,tone,until,traveler="direction",count=1)=>({
  ...arrow(cue,sites,label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,
  travelMs:4400,travelerCount:count,
});
const card=(cue,state,place,material)=>({type:"sihang-visual",cue,state,place,locate:false,
  panelHeight:material?156:state==="banks"||state==="hold"?151:132,...(material&&{material})});
const rivers=(cue=null)=>({...point(cue,"river","across"),symbol:"label"});

export function sihangEpisode(){
  return episode(places,[
    {
      ...base,...metro,phase:"opening",when:"1937年10月26日 · 淞沪会战后期",area:"大场 / 闸北 / 苏州河 / 沪西",
      heading:"防线从闸北往西收，有一个营留下",
      caption:"赭色为日军推进方向 · 青色为中国军队撤防方向",
      opening:"从王建堂篇转到上海。先看大场、苏州河和沪西三处的相对位置。",
      sites:["harbour","dachang","zhabei","west","warehouse"],
      spoken:[
        say("王建堂篇末，我们沿长江到了上海。八月，淞沪会战打响。十月二十六日，上海西北的大场失守。苏州河以北的中国军队防线撑不住了。","context"),
        say("中国军队主力从闸北等地向沪西撤。为了掩护撤退，留下一个营。当天深夜，团附谢晋元赶到苏州河边的四行仓库，接受坚守命令。"),
      ],
      actions:[pin(null,"harbour","长江口 · 上海"),
        pin("大场失守","dachang","大场 · 失守","sihang-pressure"),
        line("以北的中国军队防线",["dachang","zhabei"],"日军推进 → 闸北方向","sihang-pressure","为了掩护"),
        line("向沪西撤",["zhabei","west"],"主力撤向沪西","sihang-withdraw",undefined,"column",3),
        pin("向沪西撤","west","沪西 · 主力撤防方向","sihang-friendly"),
        pin("苏州河边的四行仓库","warehouse","四行仓库 · 留守点","sihang-friendly"),
        card("留下一个营","rear","warehouse")],
      sources:[battle,museum,historyMap],
    },
    {
      ...base,...banks,...city,phase:"action",when:"1937年10月26日深夜—27日 · 仓库两岸",area:"四行仓库 / 苏州河 / 公共租界",
      heading:"北岸是仓库，隔河是公共租界",
      caption:"近景苏州河取自现代地形 · 不画历史占领线",
      opening:"辨清楼、桥与河岸。图注中的公共租界只指这段河的对岸。",
      sites:["warehouse","xizang","across"],
      spoken:[
        say("把地图推到河边。苏州河北岸是四行仓库，靠近西藏路桥。对面一带是由工部局管理的公共租界。当时日军还没有接管这一带。"),
        say("谢晋元是团附，杨瑞符是这个营的营长。守军分头设防，第二天清晨，日军开始进攻。纪念馆记载，进驻仓库的有四百二十余人。八百是当时对外说的数，后来成了这支队伍的称呼。"),
      ],
      actions:[pin(null,"warehouse","北岸 · 四行仓库","sihang-friendly"),rivers("对面一带"),
        pin("西藏路桥","xizang","西藏路桥"),
        card("公共租界","banks","warehouse"),
        person("谢晋元是团附","warehouse","谢晋元","xie","团附，受命留守","守军分头设防"),
        person("杨瑞符是这个营","warehouse","杨瑞符","yang","第一营营长","进驻仓库的"),
        card("分头设防","hold","warehouse"),card("四百二十余人","count","warehouse")],
      sources:[battle,historyMap,creek,museum],
    },
    {
      ...base,...banks,...city,phase:"action",when:"1937年10月28—29日 · 送旗与升旗",area:"四行仓库 / 苏州河南岸",
      heading:"市民在对岸望着，旗在屋顶升起",
      caption:"送旗进仓的路径有异说 · 图只标仓库和观望所在",
      opening:"跟旁白先看南岸人群，再看进仓送旗和楼顶升旗。",
      sites:["warehouse","civilians","across"],
      spoken:[
        say("苏州河南岸，有市民聚在西藏路一带看着仓库。有人发现日军动向，就设法让对岸的守军知道。商会等团体也募集慰劳品，想办法送进去。"),
        say("女童军队员杨惠敏送来一面国旗。她究竟怎样进楼，留下的说法不同。十月二十九日清晨，旗升到了屋顶。隔着一条河，现场的人看得见。新闻和照片把消息传到了更远的地方。"),
      ],
      actions:[pin(null,"warehouse","北岸 · 守军","sihang-friendly"),rivers(),
        pin("市民聚在西藏路","civilians","南岸 · 西藏路口一带","sihang-civic"),
        card("让对岸的守军知道","aid","civilians"),
        person("女童军队员杨惠敏","warehouse","杨惠敏","scout","女童军队员，送旗入仓","旗升到了屋顶"),
        card("杨惠敏送来一面国旗","scout","warehouse","sihang-scout"),
        {...point("旗升到了屋顶","warehouse"),symbol:"flag"},
        card("新闻和照片","dispatch","warehouse","sihang-warehouse")],
      sources:[battle,scout,versions,photo],
    },
    {
      ...base,...crossing,...city,phase:"resolution",when:"1937年10月30日深夜—31日 · 奉命撤出",area:"曲阜路口 / 中国银行仓库 / 浙江路桥",
      heading:"守军先绕到北岸的仓库，再走浙江路桥过河",
      caption:"按纪念馆梳理标主要节点 · 虚线非逐街复原",
      opening:"先看北岸的两个停留点，再从浙江路桥过河。",
      sites:["warehouse","qufu","bank","zhejiang","race"],
      spoken:[
        say("深夜，守军奉命从仓库撤出，本想借道租界继续抗战。按纪念馆梳理，他们先经过曲阜路口，在中国银行仓库一带休整。天亮后，从浙江路桥过苏州河，到了跑马总会。","resolution"),
      ],
      actions:[pin(null,"warehouse","从四行仓库出发","sihang-friendly"),
        line("经过曲阜路口",["warehouse","qufu","bank"],"沿北岸绕行 → 临时休整","sihang-withdraw",undefined,"column",3),
        pin("经过曲阜路口","qufu","曲阜路口"),
        pin("中国银行仓库","bank","中国银行仓库 · 休整"),
        pin("从浙江路桥","zhejiang","浙江路桥 · 过河"),
        line("从浙江路桥",["bank","zhejiang","bridgeSouth","race"],"过河 → 跑马总会","sihang-withdraw",undefined,"party",3),
        pin("到了跑马总会","race","跑马总会 · 临时停留"),
      ],
      sources:[withdraw,scout,race,oldBank],
    },
    {
      ...base,...acrossCity,...city,phase:"aftermath",when:"1937年10月31日 · 从跑马总会到孤军营",area:"跑马总会 / 胶州路",
      heading:"借道租界的队伍，被送进了胶州路兵营",
      caption:"赭色虚线示被带往的方向",
      opening:"从跑马总会往西，看官兵最后被送到了哪里。",
      sites:["race","camp"],
      spoken:[
        say("租界当局收缴了武器，又把官兵送往胶州路的兵营。这个地方后来叫孤军营。本来想借道出去，结果他们被留在铁丝网里面。","memory"),
      ],
      actions:[pin(null,"race","跑马总会 · 临时停留"),
        card("收缴了武器","disarmed","race"),
        line("又把官兵送往",["race","camp"],"被押往胶州路 · 向西","sihang-custody",undefined,"truck"),
        pin("胶州路的兵营","camp","胶州路 · 孤军营","sihang-custody"),
        card("铁丝网里面","camp","camp")],
      sources:[withdraw,scout,camp,fate],
    },
    {
      ...base,...acrossCity,...city,phase:"aftermath",when:"1937—1941年 · 余姚路孤军营",area:"胶州路 / 新加坡路（今余姚路）",
      heading:"街坊送来建材，官兵在营里过了四年多",
      caption:"孤军营约位在胶州路与今余姚路交叉口",
      opening:"镜头从河边移到胶州路。营内和营外用不同标识。",
      sites:["camp","nearby"],
      spoken:[
        say("孤军营在胶州路与新加坡路交会处。新加坡路就是今天的余姚路。上海市民捐来建材，官兵把营地清出来，自己搭起住处，后来还在营里做肥皂、毛巾。","memory"),
        say("营门一直有人看守。一九四一年四月，谢晋元在营中遇刺身亡。四年前和他一起撤出来的官兵，还没能离开。","memory"),
      ],
      actions:[pin(null,"camp","孤军营 · 今余姚路321弄","sihang-custody"),
        pin("市民捐来建材","nearby","营外 · 市民援助","sihang-civic"),
        line("市民捐来建材",["nearby","camp"],"街坊捐物 → 营门","sihang-aid","在营里做肥皂","cargo"),
        card("自己搭起住处","work","camp"),
        person("谢晋元在营中","camp","谢晋元","xie","1941年4月在孤军营遇害"),
        card("遇刺身亡","death","camp")],
      sources:[camp,aid,fate],
    },
    {
      ...base,...longRiver,insetAtlas:newBritainAtlas,phase:"aftermath",when:"1941年12月以后 · 战俘被分押",area:"上海吴淞 / 南京 / 新不列颠岛",
      heading:"营门再打开时，有人被押到海外",
      caption:"海外小图只示吴淞和新不列颠岛的相对位置",
      opening:"从上海和南京看分押。说到船和岛，再在小图上跟进。",
      sites:["camp","nanjing","wusong","britain"],
      spoken:[
        say("一九四一年十二月，太平洋战争爆发，日军进入公共租界。孤军营官兵落入日军手中。有人被押往南京等地做苦役，还有人被押到了新不列颠岛。","memory"),
        say("战后，孤军少尉朱云等人来信。他们说，一九四二年底从南京出发，到了吴淞登船。到了岛上被迫做工。澳军到来以后，他们恢复了自由，但还有人等着回国。","memory"),
      ],
      actions:[pin(null,"camp","上海 · 孤军营","sihang-custody"),
        line("被押往南京",["camp","nanjing"],"分押 · 南京方向","sihang-custody","还有人被押到"),
        pin("被押往南京","nanjing","南京 · 分押地点之一","sihang-custody"),
        {type:"journey-inset",cue:"新不列颠岛",from:"wusong",to:"britain",title:"分押海外 · 上海吴淞到新不列颠岛",
          expanded:true,connect:false,labels:[
            {place:"wusong",name:"上海吴淞",dx:8,dy:-5},
            {place:"britain",name:"新不列颠岛",dx:-7,dy:-7,anchor:"end"},
          ],caption:"两地相对位置 · 现代海岸"},
        {type:"journey-inset",cue:"到了吴淞登船",from:"wusong",to:"britain",title:"朱云等人来函所记登船地与去向",
          expanded:true,traveler:"transport",travelerCount:1,travelMs:5200,labels:[
            {place:"wusong",name:"吴淞 · 登船",dx:8,dy:-5},
            {place:"britain",name:"新不列颠岛",dx:-7,dy:-7,anchor:"end"},
          ],caption:"仅示押运方向 · 中途具体航线不详"},
        {type:"journey-inset-close",cue:"还有人等着回国"},
        card("还有人等着回国","letters","wusong")],
      sources:[fate,letters],
    },
    {
      ...base,...longRiver,map:"today",phase:"aftermath",when:"抗战以后 · 幸存者与纪念馆",area:"重庆 / 上海苏州河",
      heading:"有人活着回来，仓库也留下了",
      caption:"重庆标杨养正后来的生活地 · 不补中途路线",
      opening:"从一个幸存者回到四行仓库今天的西墙和展陈。",
      sites:["chongqing","warehouse"],
      spoken:[
        say("也有守军后来回到内地。排长杨养正在仓库里失去了左眼。他辗转到了重庆，后来在那里生活。每个人走出去以后的路，和当年进仓时已经不一样了。","memory"),
        say("今天回到苏州河北岸，四行仓库原址成了纪念馆。西墙的弹痕、官兵的名字，还有当时报刊里的照片，把楼里和楼外的人一起留了下来。","memory"),
      ],
      actions:[pin("辗转到了重庆","chongqing","重庆 · 幸存者后来生活地","sihang-friendly"),
        person("排长杨养正","chongqing","杨养正","veteran","曾在仓库守战，后来在重庆生活","今天回到"),
        card("在仓库里失去了左眼","survivor","chongqing"),
        pin("仓库原址成了纪念馆","warehouse","上海 · 四行仓库抗战纪念馆","sihang-civic"),
        card("西墙的弹痕","westWall","warehouse","sihang-warehouse")],
      sources:[veteran,museum,withdraw],
    },
    {
      ...base,...longRiver,phase:"aftermath",when:"回看1937—1938年 · 从上海转到南京",area:"上海 / 南京",
      heading:"战火到了南京，有人悄悄把照片留了下来",
      caption:"沪宁之间是导览转场 · 不表示孤军行程",
      opening:"把时间拨回淞沪会战之后。下一篇讲南京的相册。",
      sites:["warehouse","nanjing"],
      spoken:[
        say("刚才讲到的旧照，让我们看得见苏州河边。把时间拨回淞沪会战之后，沿长江西移到南京。日军攻占南京以后，当地也留下了一批照片。","memory"),
        say("其中有一组是日军自己拍的。照相馆学徒罗瑾悄悄多印了一份。下一篇，我们去看那本相册后来是怎样留下来的。","transition"),
      ],
      actions:[pin(null,"warehouse","上海 · 苏州河北岸"),
        line("沿长江西移到南京",["warehouse","nanjing"],"向西转场 → 南京","sihang-transition","攻占南京以后"),
        pin("攻占南京以后","nanjing","南京 · 下一篇发生地","sihang-civic"),
        card("照相馆学徒罗瑾","album","nanjing")],
      sources:[trial,["南京大屠杀遇难同胞纪念馆 · 罗瑾与吴旋留下的16幅照片","https://www.19371213.org.cn/information/news/202412/t20241211_5030144.html"]],
      relatedStories:[link("civilian-republic-nanjing-evidence-album","南京相册")],
    },
  ],{eraLabel:"民国 · 全面抗战",shortLabels:true});
}
