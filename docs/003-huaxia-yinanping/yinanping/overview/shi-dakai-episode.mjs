import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const shiDakaiId="emotion-v4-shi-dakai";
export const shiDakaiTitle="石达开和大渡河";

const split=["白寿彝主编《中国通史》· 太平天国领导集团的分裂","https://szzy.7lue.cn/read/2d5ee2a71bbbbca268b6559e2fa7c888/441d5df1e3ac4fab9b72148787663ee3.md"];
const departure=["张思恩《太平天国翼王石达开的悲壮人生》· 引文献中的出走安庆","https://ltc.snsy.edu.cn/info/14/87563.htm"];
const field=["何雅伦、王笛《石达开覆没大渡河考察记》· 《四川大学学报》1986年第4期","https://www.aisixiang.com/data/188585.html"];
const sichuan=["四川大学历史系中国近代史教研室《太平军在四川的战斗》· 引清军禀稿、地方志与碑刻","https://journal.scu.edu.cn/info/1109/12031.htm"];
const report=["《清史稿》卷四〇六 · 骆秉章传","https://zh.wikisource.org/zh-hans/清史稿/卷406#駱秉章"];
const parley=["何雅伦、王笛《石达开在大渡河被俘投降平议》· 引致骆秉章书及清方不同记载","https://www.aisixiang.com/data/188584.html"];
const troops=["邓沛《石达开余部被清军全部剿杀了吗？》· 引《生擒石逆疏》及地方调查","https://m.fx361.com/news/2015/0910/9519050.html"];
const riverSource=["© OpenStreetMap contributors · 安顺场大渡河、松林河今河道（ODbL）","https://www.openstreetmap.org/copyright"];
const guo=["中国人民大学清史研究所 · 王晓秋《郭嵩焘对西方的认识与思考》","https://iqh.ruc.edu.cn/old/qszx/qsjt/97e4429ebc3a4ad1b5e9110d7126a7e3.htm"];

// Simplified modern centre lines. See OSM ways 877737247, 877737244 and 199258398.
const dadu=[
  [102.25569,29.33446],[102.25618,29.33327],[102.26639,29.33185],[102.26735,29.3317],[102.26902,29.33078],[102.27169,29.32755],
  [102.27216,29.32655],[102.27239,29.32551],[102.27323,29.32102],[102.27555,29.31868],[102.27859,29.31632],[102.27795,29.31417],
  [102.27226,29.30784],[102.27173,29.30564],[102.27289,29.30365],[102.28284,29.29965],[102.28439,29.29776],[102.28544,29.29566],
  [102.28664,29.29364],[102.28746,29.29147],[102.28595,29.28806],[102.28424,29.28634],[102.28134,29.2837],[102.28153,29.28146],
  [102.28263,29.28015],[102.28271,29.28007],[102.28465,29.27856],[102.28531,29.27635],[102.28604,29.27418],[102.29117,29.26482],
  [102.29329,29.2627],[102.30031,29.2618],[102.30381,29.25819],[102.31067,29.25598],[102.31484,29.25617],[102.31951,29.25463],
  [102.3217,29.25166],[102.32057,29.24793],[102.32145,29.24389],[102.32428,29.24046],[102.32531,29.239],[102.32642,29.23597],
  [102.32797,29.23419],[102.33587,29.23021],[102.3364,29.2297],
];
const songlin=[
  [102.22941,29.24141],[102.22962,29.24182],[102.2319,29.24389],[102.23375,29.24606],[102.2365,29.24737],[102.23993,29.25042],
  [102.24417,29.25516],[102.24762,29.25968],[102.24933,29.25979],[102.25002,29.26067],[102.25145,29.26224],[102.25179,29.26302],
  [102.25179,29.26358],[102.25245,29.26403],[102.25297,29.26443],[102.25567,29.26503],[102.25707,29.26614],[102.25907,29.26741],
  [102.26085,29.26877],[102.26335,29.2696],[102.26496,29.27131],[102.26765,29.27423],[102.26946,29.27419],[102.27135,29.27557],
  [102.27496,29.27639],[102.27991,29.27928],[102.28263,29.28015],
];
const sites={
  garden:place("圆明园 · 接上篇",[116.305,40.009],["北京市政府 · 圆明园遗址公园","https://www.beijing.gov.cn/renwen/rwzyd/qxdw/myhdlzqzh/ymyyzhgy/202309/t20230921_3263781.html"],"此线仅引导视线向四川，时间从1860年转到1863年。","right"),
  tianjing:place("天京 · 今南京",[118.791,32.044],departure,"太平天国都城。1856年事变后石达开曾回天京主持政事。","right"),
  anqing:place("安庆 · 沿长江往西",[117.050,30.531],departure,"以旧城一带标石达开1857年离开天京后的去向。","below"),
  jiangxi:place("江西 · 转战区域",[115.73,27.89],split,"取区域约位。石达开所部多次途经江西。","right"),
  hunan:place("湖南 · 转战区域",[111.49,27.26],report,"不是单一路线，图上只保留史料所见的几段方向。","above"),
  guangxi:place("广西 · 转战区域",[109.77,24.70],report,"取区域约位。","below"),
  yunnan:place("滇东北 · 入川前的活动区域",[103.61,27.30],sichuan,"跨年转战与1863年入川分开显示，不定位营址。","below"),
  jinsha:place("金沙江 · 巧家一带",[102.912,26.914],sichuan,"取云南巧家附近金沙江河段。行军线不标确切渡口。","left"),
  xichang:place("宁远府 · 今西昌",[102.272,27.902],sichuan,"以西昌城取宁远府地望。","right"),
  mianning:place("冕宁 · 改走山路",[102.175,28.552],field,"府北取冕宁作为方向节点，虚线不代表古道走向。","left"),
  yuexi:place("越西 · 大路受阻",[102.507,28.638],field,"以今越西县城标大路方向，关隘不作精确定位。","right"),
  chengdu:place("成都 · 四川总督驻地",[104.065,30.663],report,"以成都旧城一带定位。羁押和处刑地点不细定。","right"),
  zizda:place("紫打地 · 大渡河南岸",[102.285,29.273],field,"以两河交会处的南岸标1863年紫打地一带。旧场具体位置仍有不同考释。","below"),
  anshun:place("安顺场 · 今镇",[102.283,29.274],riverSource,"今镇在紫打地所指区域。1902年旧场被洪水冲毁后另建新场。","below"),
  dadu:place("大渡河 · 北侧干流",[102.28544,29.29566],riverSource,"描出今河道走向，不恢复1863年河床与水位。","right"),
  songlin:place("松林河 · 西侧支流",[102.25567,29.26503],riverSource,"今图也称安顺河，向东北汇入大渡河。旧桥位置不精确复原。","left"),
  outlet:place("两河交汇",[102.28263,29.28015],riverSource,"今松林河汇入大渡河处。","left"),
  launch:place("南岸筏队 · 方向示意",[102.281,29.268],field,"用于由南岸沿北渡方向展示筏队。","left"),
  crossing:place("北渡方向",[102.2846,29.2783],field,"箭头止在今河道南侧，示意渡河未成。多次尝试不画成同一确切渡口。","right"),
  northBank:place("大渡河北岸",[102.296,29.293],field,"标唐友耕等设防的大方向。何时到北岸，各记载不同。","above"),
  westBank:place("松林河西侧",[102.249,29.279],field,"标王应元部扼守方向，营垒与旧桥不细定。","left"),
  hills:place("南面山路",[102.281,29.251],report,"以南面山地标退路受阻方向，马鞍山营址不精确复原。","below"),
};

const base={map:"qing",segment:0,mapLayout:"shi-dakai",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-zhenjiang.svg",cellSize:96,columns:4,
    roles:["writer","officer","daughter","villager"],caption:"人物为身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:shiDakaiId+"-"+id,bounds,start,compactStart}});
const wide=lens("wide",[96.8,26.8,123,42.4],[109.7,34.41,.99],[109.6,35.2,.89]);
const riverBasin=lens("basin",[99.2,23.5,122,34.9],[111,29.33,1],[110.5,29.8,.90]);
const sichuanLens=lens("sichuan",[100.7,26.28,105.57,31.43],[102.98,28.86,1],[103.06,29.00,.95]);
const valley={...lens("valley",[102.227,29.237,102.332,29.318],[102.279,29.277,1],[102.279,29.286,.91]),
  contextMap:{replaceTerritories:false,references:[]}};
const valleyCaption="蓝线取今河道 · 渡口、阵地与水位只示意";
const pin=(cue,place,label,owner="reference",extra={})=>({type:"city-control",cue,place,label,owner,...extra});
const river=(place,coordinates)=>({type:"river-feature",place,coordinates});
const rivers=[river("dadu",dadu),river("songlin",songlin)];
const riversWithTimedLabels=rivers.map(feature=>({...feature,label:false}));
const closeCard=cue=>({type:"shi-dakai-visual",state:"close",cue});
const card=(cue,state,place="zizda",until)=>({type:"shi-dakai-visual",cue,state,place,until,locate:false,panelHeight:151});
const route=(cue,path,direction,tone="army",traveler="party",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:3700,travelerCount:1,
});
const portrait=(cue,site,name,role,detail,until)=>character(cue,site,name,role,detail,until);

export function shiDakaiEpisode(){
  return episode(sites,[
    {
      ...base,...wide,phase:"opening",when:"1863年 · 从北京到四川",area:"圆明园 / 成都 / 大渡河南岸",
      heading:"一支太平军走到了大渡河南岸",
      caption:"跨篇转场 · 清代底色取1820年例",
      opening:"先从全图找到四川，再辨认石达开想去哪里。",
      sites:["garden","chengdu","zizda"],
      spoken:[
        say("圆明园篇停在北京西北郊。三年后，往西南看，四川石棉一带的大渡河南岸，有一处叫紫打地的地方。太平天国的翼王石达开，带兵到了这里。","context"),
        say("从紫打地往北，得先过大渡河，才能往四川腹地走。石达开为什么到了这么远的地方？得回到六年前的南京。"),
      ],
      actions:[
        pin(null,"garden","圆明园 · 接上篇"),
        route("往西南看",["garden","zizda"],"向西南看 · 北京 → 四川","envoy",null,"从紫打地往北"),
        pin("有一处叫紫打地","zizda","紫打地 · 大渡河南岸","guard"),
        portrait("翼王石达开","zizda","石达开","officer","太平天国翼王"),
        pin("往四川腹地走","chengdu","成都 · 四川腹地","qing"),
      ],sources:[field,sichuan],
    },
    {
      ...base,...riverBasin,phase:"action",when:"1856—1857年 · 天京事变以后",area:"天京 / 长江 / 安庆",
      heading:"回过天京，也从天京走了",
      caption:"天京即南京 · 色块为清代年例，点示太平天国据点",
      sites:["tianjing","anqing"],
      spoken:[
        say("一八五六年，太平天国的首领在天京互相残杀。石达开逃离天京，留在城里的家人被杀。事变平息后，他又被召回主持政事。"),
        say("天王洪秀全对他仍有猜疑，又让自己的兄长参与政务。到一八五七年，石达开带兵离开天京，沿长江往西到了安庆。此后这支队伍单独转战。"),
      ],
      actions:[
        pin(null,"tianjing","天京 · 太平天国都城","guard"),
        portrait("石达开逃离天京","tianjing","石达开","officer","翼王，事变后曾回天京","天王洪秀全"),
        portrait("天王洪秀全","tianjing","洪秀全","writer","太平天国天王","石达开带兵离开天京"),
        route("沿长江往西",["tianjing","anqing"],"往西 · 天京 → 安庆"),
        pin("到了安庆","anqing","安庆 · 出走后抵达","guard"),
      ],sources:[split,departure,sichuan],
    },
    {
      ...base,...riverBasin,phase:"action",when:"1857—1863年 · 多年转战",area:"江西 / 湖南 / 广西 / 滇东北",
      heading:"去四川之前，队伍在南方走了几年",
      caption:"仅显示有记载的转战片段 · 中间有多次往返",
      sites:["jiangxi","hunan","guangxi","yunnan"],
      spoken:[
        say("从安庆往后看，地图上是几年里的几个片段。石达开所部在江西、湖南和广西等地辗转，多次跟清军交战。后来又在贵州、四川和云南之间转战。"),
        say("到一八六三年，他亲率的这一路从云南一侧渡过金沙江，进入四川。那里还在清廷控制之下，四川总督骆秉章带兵防堵。"),
      ],
      actions:[
        pin("在江西","jiangxi","江西 · 转战一带","guard"),
        route("湖南和广西",["jiangxi","hunan","guangxi"],"向西南转战 · 地区示意"),
        pin("和广西","guangxi","广西 · 转战一带","guard"),
        pin("在贵州、四川和云南之间","yunnan","滇东北 · 入川前","guard"),
        route("渡过金沙江",["yunnan","jinsha","xichang"],"由云南渡金沙江 → 四川"),
        portrait("四川总督骆秉章","chengdu","骆秉章","writer","四川总督"),
      ],sources:[report,sichuan,split],
    },
    {
      ...base,...sichuanLens,phase:"action",when:"1863年5月 · 紫打地",area:"金沙江 / 宁远府 / 冕宁 / 大渡河",
      heading:"绕开越西的大路，走到河边",
      caption:"虚线标大致进路 · 紫打地在今安顺场一带",
      sites:["jinsha","xichang","mianning","yuexi","zizda"],
      spoken:[
        say("渡过金沙江以后，他们经过宁远府一带，也就是今天的西昌。通向越西的大路上已有清军把守，石达开从冕宁取山间小路，向北走。"),
        say("五月中旬，队伍到了紫打地。眼前是往东南流的大渡河，西侧还有一条松林河，在这里汇入大渡河。过了北面那条大河，才有继续北进的路。"),
      ],
      actions:[
        pin(null,"jinsha","金沙江 · 由滇入川"),
        route("经过宁远府",["jinsha","xichang","mianning"],"向北 · 宁远府 → 冕宁"),
        pin("今天的西昌","xichang","宁远府 · 今西昌","guard"),
        pin("越西的大路","yuexi","越西大路 · 有清军把守","qing"),
        route("从冕宁取山间小路",["mianning","zizda"],"改走山路 → 紫打地"),
        pin("队伍到了紫打地","zizda","紫打地 · 大渡河南岸","guard"),
      ],sources:[report,sichuan,field],
    },
    {
      ...base,...valley,phase:"action",when:"1863年5月 · 大渡河涨水",area:"紫打地 / 大渡河 / 松林河",
      heading:"水涨起来，对岸又有了防军",
      caption:valleyCaption,
      opening:"先看北面干流和西面支流，渡河标记停在河边。",
      sites:["zizda","dadu","songlin","outlet","northBank"],
      spoken:[
        say("紫打地在两条河夹出的地带。大渡河在北，松林河从西边过来。石达开刚到时，北岸有没有清军，四川总督的奏报和后来的记述说法不同。"),
        say("可以追到的是，河水突然上涨，大队没有渡过去。后来再试，清将唐友耕等已在北岸设防。太平军造筏试渡，水急，对岸又有清军阻击。"),
      ],
      actions:[
        ...riversWithTimedLabels,pin(null,"zizda","紫打地 · 石达开所部","guard"),
        pin("大渡河在北","dadu","大渡河"),
        pin("松林河从西边过来","songlin","松林河"),
        card("说法不同","arrival"),
        closeCard("河水突然上涨"),
        pin("河水突然上涨","crossing","水涨受阻"),
        route("造筏试渡",["launch","crossing"],"北渡未成","crossing","boat"),
        pin("在北岸设防","northBank","北岸清军","qing"),
        portrait("清将唐友耕","northBank","唐友耕","officer","清将，率部阻止渡河"),
      ],sources:[field,report,riverSource],
    },
    {
      ...base,...valley,phase:"action",when:"1863年5月底至6月初 · 各路受阻",area:"北岸 / 松林河 / 紫打地背后山路",
      heading:"往西找路，身后也被截断",
      caption:valleyCaption,
      sites:["northBank","songlin","westBank","hills","zizda"],
      spoken:[
        say("北面过不去，队伍又向西试渡松林河。地方志说，松林地的土司王应元拆掉了旧桥，带人扼住这一侧。紫打地背后的山路，也被清军和岭承恩等土司率领的地方武装截住。"),
        say("到后来，粮食也快吃光了。《清史稿》记，军中杀马、采树叶充饥。有的人死在渡河和交战中。还有多少人活着，史料给出的只是不同阶段的约数。"),
      ],
      actions:[
        rivers[0],riversWithTimedLabels[1],pin(null,"northBank","北岸 · 清军阻渡","qing"),
        pin(null,"zizda","紫打地 · 太平军受围","guard"),
        route("向西试渡松林河",["zizda","songlin"],"向西试渡 · 受阻","crossing","boat"),
        pin("拆掉了旧桥","songlin","松林河 · 旧桥已毁"),
        portrait("土司王应元","westBank","王应元","officer","松林地土司，封堵西路"),
        pin("背后的山路","hills","南侧山路 · 被截","qing"),
        portrait("岭承恩","hills","岭承恩","officer","参与截断山路与给养"),
        card("采树叶充饥","siege"),
      ],sources:[field,report,riverSource],
    },
    {
      ...base,...valley,phase:"action",when:"1863年6月 · 兵败后交涉",area:"紫打地 / 洗马姑一带",
      heading:"石达开走出营地，想保住部下",
      caption:"交涉细节有异说 · 紫打地为范围约位",
      sites:["zizda"],
      spoken:[
        say("石达开给四川总督骆秉章写信，请求宽免部下。他在信里说，如果能让众人活下来，他愿自己承担死罪。"),
        say("接下来怎样出的营，两份清方文书得分开读。骆秉章的奏报写的是石达开求降。清方幕僚留下的禀稿，则记清军先派人来劝降。彼此承诺到什么程度，留存的文字说法不同。"),
        say("可以确定的是，石达开带着儿子和曾仕和等几人出营，随即被清军扣下。","resolution"),
      ],
      actions:[
        ...rivers,pin(null,"zizda","紫打地 · 出营一带","guard"),
        portrait("给四川总督骆秉章写信","zizda","石达开","officer","致书请求宽免部属","清方幕僚"),
        card("请求宽免部下","letter","zizda","两份清方文书"),
        card("两份清方文书","accounts","zizda","可以确定的是"),
        card("等几人出营","detained"),
      ],sources:[parley,report,field],
    },
    {
      ...base,...sichuanLens,phase:"resolution",when:"1863年6月 · 押往成都",area:"大渡河 / 成都",
      heading:"有人被遣散，有人被杀",
      caption:"人数标注附原记载与统计阶段",
      sites:["zizda","chengdu"],
      spoken:[
        say("石达开被押往成都，在那里被处死，曾仕和也一同遇害。留在河边的部下怎么样了？要看这些数目是在什么时候记的。"),
        say("关于刚到紫打地的队伍，有研究估为三四万人，也有研究者质疑清方把人数报多了。清方奏报里，兵败后另有四千多人被遣散，约两千人在大树堡被杀。这是收尾时报的数目。"),
        say("地方调查还听到过有遣散者后人留居沿河的说法。至于那些死伤、走散或留下来的人，史料没留下完整名册。","resolution"),
      ],
      actions:[
        pin(null,"zizda","紫打地 · 士卒去向不一","guard"),
        route("被押往成都",["zizda","chengdu"],"押往成都 · 途中站点未绘","custody"),
        pin("在那里被处死","chengdu","成都 · 石达开与曾仕和遇害","qing"),
        portrait("曾仕和也一同遇害","chengdu","曾仕和","officer","太平军宰辅，与石达开同被押解","留在河边的部下"),
        card("估为三四万人","countsStart","zizda","另有四千多人"),
        card("另有四千多人","countsEnd","zizda","地方调查"),
        card("地方调查","survivors"),
      ],sources:[report,parley,field,troops],
    },
    {
      ...base,...valley,phase:"aftermath",when:"1902年以后 · 旧场与今镇",area:"紫打地旧场范围 / 四川石棉安顺场",
      heading:"沿着两条河，重新找那处旧地",
      caption:"安顺场为今地参照 · 紫打地旧场具体位置有异说",
      sites:["anshun","outlet","dadu","songlin"],
      spoken:[
        say("一九零二年，旧场被洪水冲毁。后来另择场地，建起今天的安顺场。到一九八五年，何雅伦、王笛又来查地形、比方志，追问旧场在哪里，队伍为什么会被困。","memory"),
        say("沿这两条河，还能看见当年往哪一边走会遇到河。下一篇，我们从四川转到上海，跟着清朝首任驻英公使郭嵩焘，看他的出使日记。","transition"),
      ],
      actions:[
        ...rivers,pin("建起今天的安顺场","anshun","安顺场 · 今镇"),
        pin(null,"outlet","松林河汇入大渡河"),
        card("何雅伦、王笛又来查地形","memory","anshun"),
        closeCard("下一篇"),
      ],relatedStories:[link("emotion-ed-guo-songtao","郭嵩焘出使英国")],sources:[field,sichuan,riverSource,guo],
    },
  ],{eraLabel:"晚清 · 太平天国",shortLabels:true});
}
