import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const zhangHuangyanId="emotion-v4-zhang-huangyan";
export const zhangHuangyanTitle="张煌言 · 从浙东海上到西湖";

const ming=["《明史》· 钱肃乐传","https://www.shidianguji.com/book/LS0024/chapter/LS0024_1534"];
const bio=["《清史稿》卷二二四 · 张煌言、罗纶、叶振名","https://www.shidianguji.com/book/LS0025/chapter/1kt95ntvvb03a"];
const south=["《续明纪事本末》卷十五 · 浙海遗兵","https://zh.wikisource.org/zh-hans/續明紀事本末/卷15"];
const record=["张煌言《北征得失纪略》· 自记入江、撤退与渡江","https://simplelits.com/books/classical/classical-03615-张苍水诗文集/5"];
const recordScan=["《乾坤正气集》影印 · 《北征得失纪略》","https://upload.wikimedia.org/wikipedia/commons/3/3f/NLC892-GBZX0301011526-258241_乾坤正氣集一百一種_五百七十四卷_第194冊.pdf#page=2"];
const zhou=["《舟山市志》· 张煌言传与悬岙地望异说","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/1-2jzzh-2/舟山市志(1989—2005)下卷2.pdf#page=506"];
const nantian=["《南田县志》卷三一 · 南田悬岙","https://www.shidianguji.com/zh/book/CADAL06200032/chapter/1lmnijfbk5vru"];
const capture=["《杭州八旗驻防营志略》· 搜捕、到宁波与解送杭州","https://www.shidianguji.com/mid-page/7585306834527158299"];
const papers=["《张苍水诗文集》附录一 · 《与赵总督书》及诸传异文","https://simplelits.com/books/classical/classical-03615-张苍水诗文集/13"];
const poems=["张煌言《采薇吟》· 入山、被执归故里、忆西湖","https://simplelits.com/books/classical/classical-03615-张苍水诗文集/11"];
const tomb=["杭州文保导览 · 张煌言及从者墓群","https://wbdl.hzwbzx.cn/house?id=71"];
const three=["浙江在线与杭州市档案局 · 西湖三杰","https://hangzhou.zjol.com.cn/jrsd/bwzg/201902/t20190205_9409870.shtml"];
const editions=["《中国越学》第十五辑 · 傅以礼重编张煌言文集","https://ywh.usx.edu.cn/__local/A/05/80/84406853AFBD75B2CDA268BEA2E_20B98965_3C9795A.pdf#page=169"];
const library=["《重修浙江通志稿·著述》·《四明丛书》所收张苍水集","https://upload.wikimedia.org/wikipedia/commons/7/73/SSID-11564667_重修浙江通志稿_第49冊_著述_下.pdf#page=39"];

const sites={
  hangzhou:place("杭州 · 清军先入浙省城",[120.15,30.25],ming,"接柳如是篇末杭州，随后回到1645年的局势。末段同点代表杭州旧城。","left"),
  ningbo:place("宁波 · 张煌言故乡",[121.55,29.87],zhou,"鄞县人张煌言在宁波响应起兵。被捕后也曾押到宁波。","right"),
  tiantai:place("天台 · 迎请鲁王与后来返浙节点",[121.01,29.14],south,"县域约位，迎请和返浙的具体停留地点不详。","left"),
  shaoxing:place("绍兴 · 鲁王监国",[120.58,30.01],ming,"1645年鲁王在绍兴行监国事，此处取旧城一带。","left"),
  qiantang:place("钱塘江下游 · 江防一带",[120.50,30.27],ming,"江段示意。守军分布和防线未精确复原。","left"),
  shangyu:place("上虞一带 · 平冈山寨所涉",[120.86,30.03],bio,"图标上虞范围，不考定旧营寨地。","right"),
  zhoushan:place("舟山 · 鲁王一度驻处",[122.10,30.02],zhou,"1651年失守；用舟山市岛群作今地定位。","right"),
  kinmen:place("金门 · 鲁王后来的居处",[118.34,24.44],bio,"舟山失守后，鲁王在金门得到驻地。","right"),
  xiamen:place("厦门 · 郑氏旧据地",[118.08,24.46],bio,"与金门同属闽南外海的背景点。","left"),
  chongming:place("崇明一带 · 长江口",[121.40,31.63],record,"按崇明沙所在河口方向表示，古今岸线不同。","right"),
  guazhou:place("瓜洲 · 长江北岸",[119.35,32.22],bio,"与镇江隔江，图标镇区方向。","left"),
  zhenjiang:place("镇江 · 长江南岸",[119.45,32.20],bio,"1659年夺取后又撤出。","right"),
  nanjing:place("江宁 · 仍由清军据守",[118.80,32.05],bio,"1659年郑军围攻南京失败。","left"),
  wuhu:place("芜湖 · 张部在南京上游",[118.37,31.33],record,"支队入芜湖。败讯传至上游后张煌言回芜湖收兵。","right"),
  tongling:place("铜陵 · 水上撤退所经",[117.81,30.94],bio,"取铜陵江段，不定位交战水域。","right"),
  wuwei:place("旧无为州一带 · 转入陆路",[117.91,31.26],bio,"按传记标无为州区域。渡口和弃船地点未定。","right"),
  gaohou:place("旧安庆府高河埠一带",[116.83,30.73],record,"张煌言自记高河埠；《清史稿》写高浒埠。按安庆高河一带约位，不标借宿房舍或渡口。","left"),
  zongyang:place("枞阳一带 · 船出江处",[117.22,30.68],record,"用枞阳附近江段示意，不定位清初渡口。","right"),
  qimen:place("祁门 · 皖南山路",[117.71,29.86],record,"取县境方位，山路不作复原。","left"),
  xiuning:place("休宁 · 由皖南转入浙西",[118.19,29.78],record,"只取县域约位。两部著作均记休宁及浙西方向。","left"),
  yanzhou:place("严州 · 今建德梅城一带",[119.50,29.54],bio,"史传所记顺水入严州。码头未定位。","right"),
  coast:place("台州沿海 · 返回东海一侧",[121.63,28.60],zhou,"自天台达海的方位参照，不标登船口和某座军营。","right"),
  zhedongSea:place("浙东外海 · 悬岙地望有异说",[122.02,29.37],zhou,"《南田县志》指向南田，《舟山市志》兼列悬山和桃花等说。只标区域，不标隐居屋址。","right"),
  nanping:place("西湖南屏山 · 张煌言墓",[120.144,30.23],tomb,"按现有故事寻迹坐标。杭州文保记墓群包括两座从者墓。","right"),
  yueTomb:place("栖霞岭 · 岳飞墓",[120.133,30.253],three,"西湖北边的文保寻迹点，诗中武穆指岳飞。","left"),
  yuTomb:place("三台山 · 于谦墓",[120.125,30.229],three,"诗中忠肃指于谦。用墓地附近位置示意。","left"),
};

const context={replaceTerritories:true,territories:{},labelsOnly:true,references:[
  {place:"qing",coords:[119.64,30.66],name:"清 · 杭州与钱塘北侧",pointOnly:true,tone:"qing",color:"#32685d"},
  {place:"lu",coords:[121.02,29.63],name:"南明 · 鲁王监国",pointOnly:true,tone:"guard",color:"#92513f"},
  {place:"sea",coords:[122.58,29.7],name:"浙东海上义军",pointOnly:true,tone:"guard",color:"#92513f"},
  {place:"qingRiver",coords:[118.37,32.57],name:"清 · 南京一带",pointOnly:true,tone:"qing",color:"#32685d"},
  {place:"zheng",coords:[117.80,24.10],name:"郑氏 · 金厦",pointOnly:true,tone:"guard",color:"#92513f"},
]};
const base={map:"qing-south",segment:1,physical_map:true,initialTerritories:[],contextMap:context,
  mapLayout:"zhang-huangyan",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:zhangHuangyanId+"-"+id,bounds,start,compactStart}});
const east=lens("east",[118.72,27.95,123.06,31.00],[120.96,29.91,1.07],[121.01,30.04,.92]);
const southSea=lens("south-sea",[116.78,22.64,124.4,31.87],[120.40,27.32,1.01],[120.26,28.18,.88]);
const river=lens("river",[116.36,29.17,122.80,33.48],[119.39,31.80,1.03],[119.46,32.05,.92]);
const overland=lens("overland",[115.81,27.96,122.20,32.00],[119.04,30.00,1.03],[119.04,30.22,.90]);
const islands={...lens("islands",[119.62,28.09,123.18,31.03],[121.47,29.49,1.08],[121.51,29.76,.91]),historicalCoast:true};
const westLake=lens("west-lake",[119.98,30.115,120.29,30.426],[120.144,30.245,1.07],[120.146,30.263,.93]);
const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const power=(cue,...places)=>({type:"territory-context",cue,places});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const course=(cue,path,direction,tone,traveler,until)=>({...arrow(cue,path,direction,tone,traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3650});
const card=(cue,state,site)=>({type:"zhang-huangyan-visual",cue,state,place:site,locate:false,panelHeight:144});
const placesNote="势力用城池与驻地标示 · 进退只画大致走向";
const isletNote="悬岙地望有异说 · 外海点为区域约位";

export function zhangHuangyanEpisode(){
  return episode(sites,[
    {
      ...base,...east,phase:"opening",when:"1645年 · 南京失守后",area:"杭州 / 宁波 / 天台 / 绍兴",
      heading:"钱肃乐请张煌言去天台，迎鲁王来绍兴",caption:placesNote,
      opening:"从上一篇的杭州接进来，时间先拨到1645年，再去宁波找张煌言。",
      sites:["hangzhou","ningbo","tiantai","shaoxing"],
      spoken:[
        say("柳如是篇末，地图停在杭州。把时间拨回一六四五年：南京失守，清军又进入杭州。往东看宁波，钱肃乐和当地士人决定起兵。来响应的张煌言，是本地鄞县人，明末中过举人。","context"),
        say("钱肃乐请他带着文书去天台，请明朝宗室鲁王朱以海主持政事。鲁王到了绍兴，称监国。张煌言先帮他掌管文书、起草命令，后来也带兵。钱塘江以南的这支队伍，还能依靠沿江几处地方。"),
      ],
      actions:[
        power(null,"qing"),
        mark(null,"hangzhou","杭州 · 接上一站"),
        mark("清军又进入杭州","hangzhou","杭州 · 清军进入","qing"),
        orient("往东看宁波","向东 → 从杭州看宁波起兵处",[121.00,30.12,1.02]),
        mark("往东看宁波","ningbo","宁波 · 钱肃乐等起兵","guard"),
        character("来响应的张煌言","ningbo","张煌言","official","鄞县举人，响应钱肃乐起兵","请他带着文书去天台"),
        course("请他带着文书去天台",["ningbo","tiantai"],"西南 ↙ 宁波至天台迎请","planned","letter","鲁王到了绍兴"),
        mark("去天台","tiantai","天台 · 迎鲁王"),
        card("鲁王朱以海","regent","tiantai"),
        course("鲁王到了绍兴",["tiantai","shaoxing"],"西北 ↖ 鲁王到绍兴","planned","party"),
        mark("鲁王到了绍兴","shaoxing","绍兴 · 鲁王监国","guard"),
        power("称监国","qing","lu"),
        card("掌管文书、起草命令","orders","shaoxing"),
      ],sources:[ming,bio,south,zhou],
    },
    {
      ...base,...southSea,phase:"action",when:"1646—1650年代初 · 从江岸到海上",area:"钱塘江 / 上虞 / 舟山 / 金门",
      heading:"江防散了，鲁王和随军的人转向海上",caption:placesNote,
      opening:"钱塘江防线、山寨和舟山先后出现。再把图拉远，认清金门与浙东的距离。",
      sites:["qiantang","shangyu","zhoushan","kinmen"],
      spoken:[
        say("浙东的几个郡拿田赋供军粮，还是经常不够。第二年钱塘江防线崩溃，鲁王辗转出海。张煌言一度在上虞平冈附近招集人马。《清史稿》说，他和王翊到田间劝人供粮，管束士卒，尽量不惊扰百姓。"),
        say("他后来与张名振一起奉鲁王。到一六五一年，清军攻下舟山，鲁王南去金门，靠郑成功接济。张名振去世后，旧部交给张煌言带。他与郑成功各有统属，仍能合兵从海上打进长江。"),
      ],
      actions:[
        power(null,"qing","lu"),
        mark(null,"qiantang","钱塘江 · 江防一带","guard"),
        card("几个郡拿田赋供军粮","grain","qiantang"),
        mark("钱塘江防线崩溃","qiantang","钱塘江 · 江防崩溃","qing"),
        power("钱塘江防线崩溃","qing","sea"),
        mark("在上虞平冈附近","shangyu","上虞 · 山寨一带","guard"),
        card("管束士卒","villagers","shangyu"),
        mark("他后来与张名振一起","zhoushan","舟山 · 鲁王的驻地","guard"),
        character("他后来与张名振一起","zhoushan","张名振","general","带水师奉鲁王","清军攻下舟山"),
        mark("清军攻下舟山","zhoushan","舟山 · 清军攻下","qing"),
        course("鲁王南去金门",["zhoushan","kinmen"],"沿海向南 ↙ 舟山转金门 · 走向","retreat","boat","张名振去世后"),
        mark("鲁王南去金门","kinmen","金门 · 鲁王暂居","guard"),
        power("靠郑成功接济","qing","zheng"),
        card("旧部交给张煌言带","command","kinmen"),
      ],sources:[ming,bio,zhou],
    },
    {
      ...base,...river,phase:"action",when:"1659年 · 进长江与两支船队分工",area:"崇明 / 瓜洲、镇江 / 南京 / 芜湖",
      heading:"一支船队到南京，一支去了上游芜湖",caption:placesNote,
      opening:"沿江口向西。南京和芜湖分别标示，归附的地方用节点提示。",
      sites:["chongming","guazhou","zhenjiang","nanjing","wuhu"],
      spoken:[
        say("一六五九年，郑成功和张煌言从崇明一带进入长江。瓜洲、镇江隔江相望，两处先后被攻下。郑成功的主力向南京去，张煌言遣轻舟向更上游的芜湖。后来他亲自到芜湖，向江两岸的州县发出文告。"),
        say("一些地方开城响应，但南京仍在清军手里。图上看得清，两支队伍分开后，张煌言要靠下游的瓜洲和镇江接应。一旦那个口子丢了，他的船就难顺江出海。"),
      ],
      actions:[
        power(null,"qingRiver"),
        mark(null,"chongming","崇明一带 · 长江口"),
        course("从崇明一带进入长江",["chongming","guazhou"],"向西 ← 从长江口到瓜洲","advance","boat","郑成功的主力向南京去"),
        mark("两处先后被攻下","guazhou","瓜洲 · 江北支点","guard"),
        mark("两处先后被攻下","zhenjiang","镇江 · 江南支点","guard"),
        course("主力向南京去",["zhenjiang","nanjing"],"向西 ← 郑军主力趋南京","advance","boat","后来他亲自"),
        course("向更上游的芜湖",["nanjing","wuhu"],"溯江西南 ↙ 张部至芜湖","planned","boat"),
        mark("亲自到芜湖","wuhu","芜湖 · 张部上溯","guard"),
        mark("南京仍在清军手里","nanjing","南京 · 清军仍守","qing"),
        card("张煌言要靠下游的瓜洲和镇江接应","rear","wuhu"),
      ],sources:[record,recordScan,bio,zhou],
    },
    {
      ...base,...river,phase:"action",when:"1659年 · 南京败讯传到上游",area:"芜湖 / 铜陵 / 无为州一带",
      heading:"接应的船走了，他只得舍船进山",caption:"军队退路只示方向 · 无为州旧营与弃船处未定位",
      opening:"先看郑军向东、张部逆江向西南。再分辨水上的退路与弃船后的行路。",
      sites:["nanjing","zhenjiang","guazhou","wuhu","tongling","wuwei"],
      spoken:[
        say("南京没打下，郑成功顺江撤退。张煌言赶回芜湖收拢人马，才知道瓜洲、镇江的队伍都已退走。清军派船堵住东下的水路。他往铜陵一带退，遇上从湖广来的清军，交战又败。"),
        say("《清史稿》说，残部退到无为州一带，焚舟上岸，转从山路求生。追兵赶到时，跟着他走的人四散。他换了衣服接着走。哪些士卒从那里脱身，后来去了哪里，记载没有留下姓名和去处。"),
      ],
      actions:[
        power(null,"qingRiver"),
        mark(null,"wuhu","芜湖 · 张煌言收兵","guard"),
        course("郑成功顺江撤退",["nanjing","zhenjiang","chongming"],"向东 → 郑军顺江撤出","retreat","boat","清军派船"),
        mark("瓜洲、镇江的队伍都已退走","zhenjiang","镇江 · 明军撤离"),
        mark("瓜洲、镇江的队伍都已退走","guazhou","瓜洲 · 明军撤离"),
        card("堵住东下的水路","blocked","wuhu"),
        course("往铜陵一带退",["wuhu","tongling"],"西南 ↙ 张部转退铜陵","retreat","boat","交战又败"),
        mark("往铜陵一带退","tongling","铜陵 · 水上退路"),
        mark("退到无为州一带","wuwei","无为州一带 · 转上陆路"),
        card("焚舟上岸","land","wuwei"),
        card("跟着他走的人四散","scattered","wuwei"),
      ],sources:[bio,record,recordScan],
    },
    {
      ...base,...overland,phase:"action",when:"1659年 · 过皖南山路回到浙东",area:"安庆高河 / 休宁 / 严州 / 天台",
      heading:"是借宿的人、买稻船的人，帮他渡过江",caption:"按自述及史传选取路段 · 高河埠与过江地点为约位",
      opening:"只连能核对的山路节点。买船、引路和借宿用书页讲，不标成精确街巷。",
      sites:["gaohou","zongyang","qimen","xiuning","yanzhou","tiantai","coast"],
      spoken:[
        say("张煌言自己的《北征得失纪略》记下来：他到了安庆高河埠一带，姓金、姓徐的两个人认出他，帮他藏身。清军经过，人们带着家人避到村野。他也到一户何姓人家暂避。"),
        say("兵走之后，金、徐两人另买一艘运稻的船，何姓人陪他由枞阳出江，渡到南岸。金、徐从安庆另走一路，在南岸和他会合。张煌言带病翻过皖南的山，经过祁门，到了休宁，借住在徐家亲戚那里。"),
        say("从休宁坐船，又转入浙西严州。张煌言自己记下，他和金、徐等人经过东阳、义乌，从天台回到海边。金、徐熟悉皖南，到了浙江，就换他带着问路。走到浙东，他才又能招集走散的人。","resolution"),
      ],
      actions:[
        power(null),
        mark("安庆高河埠一带","gaohou","高河埠一带 · 曾获接应"),
        card("姓金、姓徐的两个人","shelter","gaohou"),
        card("何姓人家暂避","house","gaohou"),
        card("另买一艘运稻的船","riceBoat","gaohou"),
        course("由枞阳出江",["gaohou","zongyang"],"向东南 ↘ 到枞阳一带出江 · 示意","retreat","boat","张煌言带病翻过"),
        mark("由枞阳出江","zongyang","枞阳一带 · 何姓人陪他出江"),
        course("张煌言带病翻过",["zongyang","qimen","xiuning"],"向东南 ↘ 渡江过山去休宁 · 示意","retreat","party","到了休宁"),
        mark("经过祁门","qimen","祁门 · 皖南山路"),
        mark("到了休宁","xiuning","休宁 · 带病继续赶路"),
        card("借住在徐家亲戚那里","restStop","xiuning"),
        course("从休宁坐船",["xiuning","yanzhou"],"向东 → 皖南转入浙西","planned","boat","东阳、义乌"),
        mark("浙西严州","yanzhou","严州 · 进入浙西"),
        course("经过东阳、义乌",["yanzhou","tiantai","coast"],"东南 ↘ 由严州经天台回海边","planned","party"),
        mark("从天台回到海边","tiantai","天台 · 返浙东节点"),
        mark("又能招集走散的人","coast","台州沿海 · 收集旧部","guard"),
      ],sources:[record,recordScan,bio,zhou],
    },
    {
      ...base,...islands,phase:"action",when:"1659年以后 · 复集与断粮",area:"台州沿海 / 浙东海岛",
      heading:"人能招回来，粮食却越来越难接上",caption:"标出沿海与海岛 · 不画迁界范围线",
      opening:"先看本地如何筹粮，再看大陆和海岛间的供给怎么被切断。",
      sites:["ningbo","coast","zhedongSea"],
      spoken:[
        say("回到海边，张煌言招回旧部，郑成功也分了兵给他。传里说，军队在驻地筑塘抵挡海潮，开田种粮。作战之外，还得靠士卒和驻地的人想办法，让营里先有饭吃。"),
        say("一六六一年起，清廷把一部分沿海居民往内地迁，为的是断开岸上对岛上军队的接济。《清史稿》记张煌言的粮食更难筹，只能转去屯田自给。被迁走的居民各自到哪里，张煌言的传记没给出名单。"),
      ],
      actions:[
        power(null,"sea"),
        mark(null,"coast","台州沿海 · 重新聚集","guard"),
        card("郑成功也分了兵给他","regroup","coast"),
        card("筑塘抵挡海潮","dike","coast"),
        card("沿海居民往内地迁","relocate","ningbo"),
        card("断开岸上对岛上军队的接济","supplies","zhedongSea"),
      ],sources:[bio,zhou,nantian],
    },
    {
      ...base,...southSea,phase:"action",when:"1662—1664年 · 散军前后",area:"金门、厦门 / 浙东外海",
      heading:"援手渐少，他把仍跟着自己的人遣散",caption:isletNote,
      opening:"由金厦退看浙东。把失去援助和张煌言自己在信里的解释分开。",
      sites:["kinmen","xiamen","zhedongSea"],
      spoken:[
        say("一六六二年，永历帝、郑成功和鲁王朱以海相继去世。鲁王是在金门去世的。次年清军拿下厦门，近海各部也逐渐散开。张煌言剩下的兵船和粮食，已难维持原来的战事。"),
        say("到一六六四年夏天，他遣散旧部，退居浙东外海的悬岙。他后来在给浙江总督的信里说，散兵是因为不忍见遗民继续受难，归隐还想回故乡为祖先修坟。跟去的人很少，遣散的人各去了哪里，并没有完整名册。"),
      ],
      actions:[
        power(null),
        mark("鲁王是在金门去世的","kinmen","金门 · 鲁王去世"),
        card("鲁王是在金门去世的","losses","kinmen"),
        mark("清军拿下厦门","xiamen","厦门 · 1663年清军攻下","qing"),
        card("近海各部也逐渐散开","ports","xiamen"),
        orient("退居浙东外海的悬岙","向东北 ↗ 离开金厦战局，转看浙东外海",[121.27,28.15,1.06]),
        mark("退居浙东外海的悬岙","zhedongSea","浙东外海 · 悬岙约位"),
        card("他遣散旧部","disband","zhedongSea"),
        card("散兵是因为不忍见遗民继续受难","letter","zhedongSea"),
      ],sources:[bio,zhou,papers,nantian],
    },
    {
      ...base,...islands,phase:"action",when:"1664年 · 悬岙夜捕",area:"浙东外海 / 宁波",
      heading:"小岛只剩几人，清军还是找到了他",caption:isletNote,
      opening:"先读他留居海岛时的诗题，再看为何只能标出被捕的大致区域。",
      sites:["zhedongSea","ningbo"],
      spoken:[
        say("跟着张煌言的有参军罗纶，字子木，也有侍者、舟子和几位部下。隐居以后，他写了《采薇吟》里的《入山》等诗。采薇借用伯夷、叔齐不肯吃周粮的旧故事，说明他怎样理解这次退隐。"),
        say("《清史稿》说，清方找到他的旧部探听下落，后来夜里登岛捕人。各书记下的细节不尽相同，悬岙在哪里也有异说：南田、悬山和桃花都有记载。只在图上标出浙东外海这一带。"),
        say("被捕后他先被送到宁波。全祖望的碑文还说，幕客王居敬设法脱身，后来出了家。罗纶和侍者等人被一起押走。谁曾被捕、谁最终遇害，各书列出的名字不完全一样。"),
      ],
      actions:[
        power(null),
        mark(null,"zhedongSea","浙东外海 · 悬岙约位"),
        character("有参军罗纶","zhedongSea","罗纶","official","字子木，最后留在张煌言身边","隐居以后"),
        card("《采薇吟》里的《入山》","hermit","zhedongSea"),
        card("后来夜里登岛捕人","capture","zhedongSea"),
        card("悬岙在哪里也有异说","disputed","zhedongSea"),
        orient("先被送到宁波","向西北 ↖ 由浙东外海看宁波，岛上出发点未详",[121.55,29.85,1.08]),
        mark("先被送到宁波","ningbo","宁波 · 被押到此","qing"),
        card("王居敬设法脱身","escaped","ningbo"),
      ],sources:[bio,papers,poems,zhou,capture,nantian],
    },
    {
      ...base,...east,phase:"aftermath",when:"1664年 · 宁波至杭州",area:"宁波 / 杭州",
      heading:"经过故乡时，他写下难以面对父老",caption:"只标宁波、杭州两端 · 途中所走路径不详",
      opening:"把地图往西移。先听他如何写过故里，再看杭州的书信和同难者。",
      sites:["ningbo","hangzhou"],
      spoken:[
        say("到宁波，张煌言写《被执归故里》。诗里说，城郭还和从前一样，自己却是被押回来的。面对故乡的父老，他写：有腼此面目，难为父老言。那是他在诗里留下的难堪和不甘。"),
        say("后来又从宁波解送杭州。清方劝他投降，他在给总督赵廷臣的信里，用文天祥和谢枋得的旧事说明自己的选择，没有答应。"),
        say("这一年农历九月初七，他在杭州弼教坊遇害。传里记妻子董氏与儿子张万祺早已被拘押。关于董氏和孩子被囚、亡故的细节，传记与年谱有出入。","resolution"),
      ],
      actions:[
        power(null),
        mark(null,"ningbo","宁波 · 被押过故里","qing"),
        character("张煌言写《被执归故里》","ningbo","张煌言","official","被押经过故乡，诗里写给父老","后来又从宁波解送杭州"),
        card("有腼此面目","hometownPoem","ningbo"),
        course("从宁波解送杭州",["ningbo","hangzhou"],"西北 ↖ 宁波解送杭州 · 方向","custody","escort"),
        mark("从宁波解送杭州","hangzhou","杭州 · 到达后被羁押","qing"),
        card("用文天祥和谢枋得的旧事","refusal","hangzhou"),
        mark("在杭州弼教坊遇害","hangzhou","杭州 · 弼教坊一带"),
        card("妻子董氏与儿子张万祺","family","hangzhou"),
      ],sources:[bio,capture,zhou,papers,poems,tomb],
    },
    {
      ...base,...westLake,map:"today",segment:0,contextMap:null,phase:"aftermath",when:"1664年及以后 · 西湖与同难者",area:"杭州旧城 / 西湖南屏山",
      heading:"诗里提到的旧墓，后来有了第三处寻迹",caption:"今日西湖定位 · 诗、史传与墓名分别标出",
      opening:"先认清同难者，再看诗里说的岳飞、于谦和今天的墓群。",
      sites:["hangzhou","nanping","yueTomb","yuTomb"],
      spoken:[
        say("同难的人里，有与他一同遇害的罗纶。《清史稿》还记叶金、王发和侍者汤冠玉。今天南屏山的墓名写杨冠玉及舟子，和列传的姓氏有出入。舟子的名字，现存墓名没有留下。","memory"),
        say("张煌言在《忆西湖》里问：高坟武穆连忠肃，添得新坟一座无？武穆指岳飞，忠肃指于谦。他把两座旧墓写进诗里。后来万斯大等人把他葬在西湖南屏山，墓旁也给罗子木、侍者和舟子留了位置。","memory"),
      ],
      actions:[
        mark(null,"hangzhou","杭州 · 张煌言与同难者遇害"),
        character("与他一同遇害的罗纶","hangzhou","罗纶","official","字子木，杭州文保记录其陪葬墓","今天南屏山的墓名"),
        card("《清史稿》还记叶金","companions","hangzhou"),
        mark("今天南屏山的墓名","nanping","南屏山 · 张煌言与同难者墓"),
        card("墓名写杨冠玉及舟子","graveNames","nanping"),
        card("高坟武穆连忠肃","westLakePoem","nanping"),
        mark("武穆指岳飞","yueTomb","岳飞墓 · 武穆"),
        mark("忠肃指于谦","yuTomb","于谦墓 · 忠肃"),
        card("墓旁也给罗子木","tombs","nanping"),
      ],sources:[bio,poems,papers,tomb,three,zhou],
    },
    {
      ...base,...westLake,map:"today",segment:0,contextMap:null,phase:"aftermath",when:"后世追记 · 文集与墓道",area:"杭州南屏山",
      heading:"从墓道到诗集，记住他的人陆续接手",caption:"今日寻迹 · 文集版本与墓地重修分开",
      opening:"在南屏山收束。看哪些人收葬、修墓、辑集手稿，再接下一篇。",
      sites:["nanping"],
      relatedStories:[link("emotion-v4-nalan-lushi","纳兰性德 · 卢氏与悼亡词")],
      spoken:[
        say("万斯大等人早年办过安葬。记载还说，后来道士吴乾阳修复墓道，全祖望为张煌言写了神道碑铭。钱广伯等人又倡议凑钱买田，想让后来的祭扫有个长久的着落。现在西湖边的墓群，近代损毁后也重修过。","memory"),
        say("书也靠后来的人接续。张煌言自己写的行军纪事、诗和信，后来有人校订编集。今天读《张苍水集》，既能看见他在海上怎么退守，也还能读到他过故乡时写的那句父老。下一篇从长江以南转到北方，看纳兰性德如何把家里的失去写进词里。","transition"),
      ],
      actions:[
        mark(null,"nanping","南屏山 · 张苍水墓"),
        card("道士吴乾阳修复墓道","repair","nanping"),
        card("全祖望为张煌言写了神道碑铭","inscription","nanping"),
        card("钱广伯等人又倡议凑钱买田","memorial","nanping"),
        card("近代损毁后也重修过","restored","nanping"),
        card("后来有人校订编集","volumes","nanping"),
        focus("看纳兰性德","nanping","book","下一篇 · 纳兰性德","从西湖转到北方与悼亡词"),
      ],sources:[papers,tomb,editions,library],
    },
  ],{eraLabel:"南明与清初",shortLabels:true});
}
