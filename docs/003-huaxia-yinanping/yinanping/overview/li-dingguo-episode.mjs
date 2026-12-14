import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const liDingguoId="emotion-hero-li-dingguo";
export const liDingguoTitle="李定国与张煌言 · 西南、海上的两条路";

const li=["《清史稿》卷二二四 · 李定国传","https://www.shidianguji.com/book/LS0025/chapter/1kt95ntvvd3xy"];
const zhang=["《清史稿》卷二二四 · 张煌言、郑成功与罗纶","https://zh.wikisource.org/zh-hans/清史稿/卷224"];
const yongli=["王夫之《永历实录》· 永历帝与安龙、桂林","https://zh.wikisource.org/zh-hans/永曆實錄"];
const cabinet=["湖南省档案馆 · 南明永历政权与留存诰敕","https://sdaj.hunan.gov.cn/sdaj/hxdydzjzgzb/202405/t20240520_33306811.html"];
const kunming=["李伯重《小问题，大历史：全球史视野中的「永历西狩」》","https://jfzx.nwpu.edu.cn/xbwz/xb_pdf/zhengqi/2018.01.pdf#page=67"];
const guilinRecord=["清《临桂县志》· 桂林失而复得","https://www.shidianguji.com/mid-page/7570094162612944942"];
const guangxi=["赵世瑜 ·《明清易代的区域社会史解读》，含1653年广西军报","https://www.ha.cuhk.edu.hk/AoE%20Papers%20and%20Books/Zhao%20Shiyu%20%E8%B5%B5%E4%B8%96%E7%91%9C/%E2%80%9C%E4%B8%8D%E6%B8%85%E4%B8%8D%E6%98%8E%E2%80%9D%E4%B8%8E%E2%80%9C%E6%97%A0%E6%98%8E%E4%B8%8D%E6%B8%85%E2%80%9D%E2%80%94%E2%80%94%E6%98%8E%E6%B8%85%E6%98%93%E4%BB%A3%E7%9A%84%E5%8C%BA%E5%9F%9F%E7%A4%BE%E4%BC%9A%E5%8F%B2%E8%A7%A3%E9%87%8A.pdf#page=6"];
const southwestRecord=["《续云南通志稿》卷七七 · 桂林重入清与西南战局","https://www.shidianguji.com/book/NLG312001091915/chapter/1liiomhl0c9pg"];
const zhouRecord=["《舟山市志（1989—2005）》· 张煌言传、悬岙异说","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/1-2jzzh-2/%E8%88%9F%E5%B1%B1%E5%B8%82%E5%BF%97%281989%E2%80%942005%EF%BC%89%E4%B8%8B%E5%8D%B72.pdf#page=506"];
const nantian=["《南田县志》卷三一 · 张煌言解散部众与被捕","https://www.shidianguji.com/zh/book/CADAL06200032/chapter/1lmnijfbk5vru"];
const xuanao=["夏志刚《张苍水被执地悬考》","https://www.zimc.cn/__local/6/2A/B4/E05BD17D063B6855920FC96FD91_8B17347B_59CC35.pdf#page=39"];
const anthology=["国家图书馆藏《国粹丛编》影印 · 国学保存会刊《张苍水全集》","https://upload.wikimedia.org/wikipedia/commons/1/10/NLC404-01J000679-34612_%E5%9C%8B%E7%B2%B9%E5%8F%A2%E7%B7%A8_1908%E5%B9%B42%E5%8D%B77%E6%9C%9F.pdf#page=29"];
const preservation=["宁波海曙区 · 张煌言墓、故居保护名录","https://www.haishu.gov.cn/col/col1229830782/art/2025/art_37efc386010b49d298afdb02fbcfd642.html"];
const songjiangYearbook=["《松江年鉴2019》· 夏氏父子墓","https://www.songjiang.gov.cn/sjsz/sjnj/sjnj2019/files/basic-html/page346.html"];

const sites={
  songjiang:place("松江 · 上一篇",[121.23,31.00],songjiangYearbook,"接夏完淳篇。这里是地图转向的起点。","right"),
  changsha:place("长沙 · 湖广一线的清军",[112.98,28.20],southwestRecord,"以湖南长沙指示清军在湖广的活动，战线随战事移动。","right"),
  anlong:place("安龙 · 今贵州安龙",[105.47,25.10],yongli,"1652年永历帝暂驻处，即入安龙以后维持朝廷的地方。","left"),
  guiyang:place("贵阳 · 孙可望驻地",[106.71,26.58],southwestRecord,"孙可望主要凭云贵的兵力行事。此点用于辨认他在贵阳的据地。","left"),
  kunming:place("昆明 · 今云南昆明",[102.71,25.05],kunming,"1656年永历帝入昆明。清军随后取云南会城，图点取古城区域。","left"),
  wugang:place("武冈 · 今湖南武冈",[110.63,26.73],li,"李定国与冯双礼会兵处。","left"),
  quanzhou:place("全州 · 今广西全州",[111.07,25.93],li,"由湖南进入广西东北，往南可至严关、桂林。","right"),
  yanguan:place("严关 · 今广西兴安一带",[110.61,25.59],li,"李定国部取严关。在全州到桂林的通路上，只取兴安严关区域。","right"),
  guilin:place("桂林 · 今广西桂林",[110.29,25.27],guilinRecord,"1652年南明军打下桂林，翌年清军重占。地图标城，不等于广西各县同日易手。","left"),
  hengzhou:place("衡州 · 今湖南衡阳",[112.572,26.894],li,"1652年双方在城下交战，尼堪死于追击途中，伏击位置未在图上定位。","right"),
  wuzhou:place("梧州 · 广西东部",[111.30,23.48],guilinRecord,"《临桂县志》记线国安、全节由梧州北进桂林。","right"),
  liuzhou:place("柳州 · 桂林西南",[109.42,24.31],guilinRecord,"县志记桂林留将徐天祐退保方向。","left"),
  xinhui:place("新会 · 今广东江门新会",[113.03,22.53],li,"李定国攻广东的一个落点。未复原城防与军队位置。","right"),
  xiamen:place("厦门一带 · 郑成功据地",[118.08,24.46],zhang,"郑成功早期以金门、厦门一带为基地。鲁王后也据居金门。","right"),
  zhoushan:place("舟山 · 浙东海上",[122.10,30.02],zhouRecord,"1651年舟山失守，张煌言与张名振奉鲁王南走。","right"),
  chongming:place("崇明一带 · 船队入长江",[121.40,31.63],zhang,"1659年联军经长江口进入内河。旧河口与当时航道未精确复原。","right"),
  guazhou:place("瓜洲 · 长江北岸",[119.35,32.22],zhang,"1659年联军入长江后攻克的要点。","left"),
  zhenjiang:place("镇江 · 长江南岸",[119.45,32.20],zhang,"与瓜洲隔江，郑军攻下镇江后继续上溯。","right"),
  nanjing:place("江宁 · 今南京",[118.80,32.05],zhang,"清军据守。1659年郑军逼近，战败后撤。","left"),
  wuhu:place("芜湖 · 南京上游",[118.37,31.33],zhang,"张煌言的一支船队进入芜湖。沿江若干州县归附，未把辖境连作整片。","left"),
  tongling:place("铜陵一带 · 张部退路",[117.81,30.94],zhang,"张煌言后来经过铜陵一带，旧营和登陆点未定位。","left"),
  tiantai:place("台州天台 · 从浙东达海",[121.01,29.14],zhang,"列传记张煌言经天台回到海边，图上用方向连接部分节点。","right"),
  tengyue:place("腾越 · 今云南腾冲",[98.50,25.02],li,"永历帝退出昆明后南明方面经此一带往边境。","right"),
  ava:place("阿瓦 · 今缅甸曼德勒附近",[95.98,21.86],li,"永历帝入缅后在阿瓦一带。清军逼近，缅方将他交出。","left"),
  mengla:place("猛腊 · 滇南边地约位",[101.56,21.48],li,"《清史稿》所记的猛腊。图只取今滇南勐腊一带，不定位军营或病逝处。","right"),
  cheli:place("车里 · 今西双版纳一带",[100.79,22.00],li,"《清史稿》记受遣求援处之一。只作区域定位。","left"),
  siam:place("暹罗 · 今泰国一带",[100.58,14.35],li,"史书记派人求援，用区域名标出方向，使者路线不详。","right"),
  kinmen:place("金门 · 鲁王晚年所在",[118.34,24.44],zhang,"鲁王辗转到金门。张煌言听到的是死讯，未把他本人画作往返于此。","right"),
  tainan:place("台湾西南 · 郑军新据地",[120.15,23.0],zhang,"罗纶应张煌言之命入台湾请兵。会见地点不详，只取郑军在台湾西南的活动区域。","right"),
  nantian:place("浙东外海 · 悬岙约位",[121.93,29.05],nantian,"《南田县志》记南田悬岙；《舟山市志》另列悬山、桃花等说。点只示浙东外海方向。","right"),
  ningbo:place("宁波 · 张煌言故里",[121.55,29.87],zhouRecord,"鄞县人张煌言被捕后经过宁波押往杭州。","right"),
  hangzhou:place("杭州 · 张煌言等遇害",[120.15,30.25],zhang,"取杭州旧城区域。不定位处刑地点。","left"),
  nanping:place("杭州南屏山一带 · 张煌言墓",[120.15,30.233],zhouRecord,"地方志载葬于南屏山麓，按山麓约位。","left"),
};

const context={replaceTerritories:true,territories:{},labelsOnly:true,references:[
  {place:"qingNorth",coords:[112.88,31.04],name:"清军据地",pointOnly:true,tone:"qing",color:"#36695b"},
  {place:"yongliSouthwest",coords:[104.20,26.4],name:"南明 · 永历",pointOnly:true,tone:"guard",color:"#92513f"},
  {place:"seaForces",coords:[122.15,27.13],name:"南明 · 海上军",pointOnly:true,tone:"guard",color:"#92513f"},
]};
const base={map:"qing-south",segment:1,physical_map:true,initialTerritories:[],contextMap:context,
  mapLayout:"li-dingguo",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"}};
const lens=(name,bounds,start,compactStart)=>({regionalCamera:{id:liDingguoId+"-"+name,bounds,start,compactStart}});
const opening=lens("two-fronts",[99,20.4,124.8,35.4],[111.9,28.25,1],[111.05,28.35,.86]);
const inland=lens("guangxi-hunan",[105.0,22.3,114.7,29.7],[110.4,26.12,1.03],[110.32,26.25,.89]);
const split=lens("relief",[99,20.4,123.2,29.95],[109.9,25.12,1.00],[110.26,25.34,.88]);
const coastal=lens("eastern-coast",[115.8,22.4,124.1,32.2],[120.08,27.59,1.05],[120.45,28.00,.92]);
const river=lens("yangtze",[116.45,29.45,122.35,33.45],[119.11,31.74,1.03],[119.15,31.95,.90]);
const riverExit=lens("river-exit",[116.1,28.2,123.3,33.7],[119.2,31.52,1.02],[119.25,31.70,.91]);
const frontier=lens("southwest-border",[94.0,13,108.5,28.3],[101.45,21.32,1.02],[101.15,21.48,.93]);
const farewell=lens("zhejiang",[117.76,22.50,124.36,32.44],[120.8,28.33,1.02],[121.1,28.54,.91]);

const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const move=(cue,points,direction,tone,until,traveler="direction")=>({...arrow(cue,points,direction,tone,traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3600});
const power=(cue,...places)=>({type:"territory-context",cue,places});
const card=(cue,state,site)=>({type:"li-dingguo-visual",cue,state,place:site,locate:false,panelHeight:130});
const controlNote="按史料标势力据点 · 城点变色表示归属变化";
const nationLabels=["qingNorth","yongliSouthwest"];

export function liDingguoEpisode(quote){
  return episode(sites,[
    {
      ...base,...opening,phase:"opening",when:"1652年 · 永历六年",area:"松江 / 安龙 / 昆明 / 桂林",
      heading:"松江以西，永历朝还在西南",caption:controlNote,
      opening:"视线从长江口往西南移。先找永历帝所在的安龙，再看清军拦在哪里。",
      sites:["songjiang","nanjing","changsha","anlong","guiyang","kunming","guilin"],
      spoken:[
        say("上一篇留在松江。把时间推进到一六五二年，地图向西南拉开。南京和长江下游在清朝手里，清军向西到了湖南，在广西也驻守着桂林。","context"),
        say("往桂林西边找贵州安龙。明宗室朱由榔在南方延续朝廷，年号永历。这时他到了安龙。云南、贵州的主要兵力由孙可望等人掌握。他和李定国早年都在张献忠的军中，如今以永历朝名义对清军作战。"),
      ],
      actions:[
        power(null,"qingNorth"),
        mark(null,"songjiang","松江 · 上一篇"),
        orient("地图向西南拉开","从长江口向西南看湖南、广西与贵州",[109.9,27.43,1.01]),
        mark("南京和长江下游","nanjing","南京 · 清","qing"),
        mark("清军向西到了湖南","changsha","长沙 · 清军在湖南","qing"),
        mark("也驻守着桂林","guilin","桂林 · 清定南王驻守","qing"),
        power("往桂林西边找",...nationLabels),
        mark("贵州安龙","anlong","安龙 · 永历暂驻","guard"),
        character("明宗室朱由榔","anlong","朱由榔","official","南明永历帝","云南、贵州的主要兵力"),
        mark("云南、贵州的主要兵力","kunming","昆明 · 西南军队据点","guard"),
        mark("孙可望等人掌握","guiyang","贵阳 · 孙可望据地","guard"),
        character("孙可望等人掌握","guiyang","孙可望","general","大西军将领，掌握云贵兵力"),
        card("如今以永历朝名义","fronts","anlong"),
      ],sources:[li,zhang,yongli,cabinet],
    },
    {
      ...base,...inland,phase:"action",when:"1652年 · 湘桂之间",area:"武冈 → 全州、严关 → 桂林",
      heading:"从武冈会兵，桂林换了守军",caption:controlNote,
      opening:"先看武冈往南怎样进入广西，再看桂林城点何时换色。",
      sites:["wugang","quanzhou","yanguan","guilin"],
      spoken:[
        say("一六五二年，李定国在湖南武冈同冯双礼会兵。往南越过湘桂交界，是广西全州。史书记张胜和郭有铭先向严关，李定国分兵进逼桂林。守城的是清定南王孔有德。"),
        say("孔有德出战失利，退回城内。南明军昼夜围攻，桂林终于被攻下，孔有德自尽。看桂林的点换成南明的颜色。接着，李定国分兵去广西别处，自己又要应对北面来攻的清军。"),
      ],
      actions:[
        power(null,...nationLabels),
        mark(null,"guilin","桂林 · 清守","qing"),
        mark("同冯双礼会兵","wugang","武冈 · 南明会兵","guard"),
        character("同冯双礼会兵","wugang","冯双礼","general","在武冈与李定国会兵","往南越过"),
        move("往南越过湘桂交界",["wugang","quanzhou","yanguan","guilin"],"向南 ↓ 武冈入桂林 · 大致走向","planned","南明军昼夜围攻","party"),
        mark("是广西全州","quanzhou","全州 · 入广西东北"),
        mark("张胜和郭有铭先向严关","yanguan","严关 · 南明前锋","guard"),
        character("李定国分兵进逼桂林","guilin","李定国","general","率军转攻桂林","守城的是"),
        character("守城的是清定南王","guilin","孔有德","general","清定南王，守桂林","南明军昼夜围攻"),
        card("南明军昼夜围攻","siege","guilin"),
        mark("桂林终于被攻下","guilin","桂林 · 南明攻取","guard"),
        card("看桂林的点换成","guilinWon","guilin"),
      ],sources:[li,yongli,guilinRecord],
    },
    {
      ...base,...inland,phase:"action",when:"1652年秋冬至1653年",area:"桂林 / 衡州 / 武冈 / 梧州",
      heading:"衡州一战之后，桂林为何又落到清军手里",caption:controlNote,
      opening:"把衡州作战、南明留守撤走、清军重占桂林分开看。",
      sites:["guilin","hengzhou","wugang","liuzhou","wuzhou"],
      spoken:[
        say("沿湘桂通道往北，来到湖南衡州。清将尼堪向南追来。李定国交战后退兵，尼堪追击遇伏，被杀。李定国把余下的军队收拢，退驻武冈。打死了领兵的清将，南明军也没能继续在衡州站稳。"),
        say("翌年，清军在湖南继续反攻。孙可望在沅州召李定国议事，打算追究衡州退兵，李定国不肯去。李定国的主力还在湘桂一线转战，桂林交给留守的军队。《临桂县志》记，留守桂林的徐天祐退向柳州。线国安、全节从梧州方向进来，清军重新占了桂林。县志还写入城后招集居民，街市才渐渐有人。这时广西仍有战事。"),
      ],
      actions:[
        power(null,...nationLabels),
        mark(null,"guilin","桂林 · 南明留守","guard"),
        move("湘桂通道往北",["guilin","hengzhou"],"北上 ↑ 桂林方向至衡州","planned","李定国把余下的军队","party"),
        mark("来到湖南衡州","hengzhou","衡州 · 今衡阳"),
        character("清将尼堪","hengzhou","尼堪","general","清军南下主将","李定国把余下的军队"),
        move("李定国把余下的军队",["hengzhou","wugang"],"向西南 ↙ 收兵到武冈","retreat","翌年","party"),
        mark("退驻武冈","wugang","武冈 · 李定国退驻","guard"),
        card("南明军也没能继续","hengzhouEnd","hengzhou"),
        character("留守桂林的徐天祐","guilin","徐天祐","general","《临桂县志》所记南明留将","线国安、全节"),
        move("退向柳州",["guilin","liuzhou"],"向西南 ↙ 桂林留军退柳州","retreat","清军重新占了桂林","party"),
        mark("退向柳州","liuzhou","柳州 · 留军撤往"),
        mark("从梧州方向进来","wuzhou","梧州 · 清军来向","qing"),
        move("从梧州方向进来",["wuzhou","guilin"],"向西北 ↖ 清军由梧州进桂林","advance","县志还写入城后","party"),
        mark("清军重新占了桂林","guilin","桂林 · 清军重占","qing"),
        card("清军重新占了桂林","guilinLost","guilin"),
        card("招集居民","residents","guilin"),
      ],sources:[li,guilinRecord,southwestRecord,guangxi],
    },
    {
      ...base,...split,phase:"action",when:"1653—1657年 · 桂林失守之后",area:"新会 / 厦门 / 安龙 / 昆明",
      heading:"新会等不到合兵，永历朝转驻昆明",caption:controlNote,
      opening:"分别看广东作战、郑军所能支援的方向、永历朝转移。",
      sites:["guilin","xinhui","xiamen","anlong","kunming"],
      spoken:[
        say("桂林丢了，李定国部还在广西作战。他两次进兵广东，希望同沿海的郑成功合攻。到一六五四年围新会，郑军没能按设想会合，清朝援兵到了。李定国部撤出广东。"),
        say("一六五六年，他把永历帝从安龙迎到昆明。次年，孙可望与李定国兵戎相见，战败后投降清朝。原来一起出兵的人马打成了两边。清军接着进取云贵。"),
      ],
      actions:[
        power(null,...nationLabels),
        mark(null,"guilin","桂林 · 清","qing"),
        mark("两次进兵广东","xinhui","新会 · 第二次进兵落点","qing"),
        power("同沿海的郑成功",...nationLabels,"seaForces"),
        mark("同沿海的郑成功","xiamen","厦门一带 · 郑成功","guard"),
        move("希望同沿海的郑成功",["xiamen","xinhui"],"向西 ← 拟合攻广东 · 未会师","envoy","清朝援兵到了"),
        card("没能按设想会合","notJoined","xinhui"),
        mark("把永历帝从安龙","anlong","安龙 · 永历离驻","guard"),
        move("从安龙迎到昆明",["anlong","kunming"],"向西 ← 安龙至昆明 · 永历转驻","planned","次年","party"),
        mark("迎到昆明","kunming","昆明 · 永历朝转驻","guard"),
        card("战败后投降清朝","split","kunming"),
      ],sources:[li,zhang,yongli,kunming],
    },
    {
      ...base,...coastal,phase:"action",when:"回看1651年 · 转到东南",area:"舟山 → 金门、厦门一带",
      heading:"东南还有张煌言，海上各军各有所奉",caption:controlNote,
      opening:"先分清鲁王、张名振和郑成功，再看他们为何能同走一条水路。",
      sites:["zhoushan","kinmen","xiamen"],
      spoken:[
        say("西南想从海边得到援手。把地图转去浙东，回看一六五一年。张煌言是宁波鄞县人，原来辅佐监国的鲁王朱以海。舟山失守以后，他和张名振护送鲁王向南，去金门、厦门一带依靠郑成功。"),
        say("郑成功的队伍有自己的将领和兵船。张煌言仍奉鲁王。张名振去世后，部众交给张煌言统领。他所筹划的，是和郑成功一道由海入江，从东面牵动清军。"),
      ],
      actions:[
        power(null,"qingNorth","seaForces"),
        mark(null,"zhoushan","舟山 · 鲁王海上据点","guard"),
        character("张煌言是宁波鄞县人","zhoushan","张煌言","official","浙东抗清，曾辅佐监国鲁王","舟山失守以后"),
        mark("舟山失守以后","zhoushan","舟山 · 1651年失守","qing"),
        move("护送鲁王向南",["zhoushan","kinmen"],"沿海向南 ↓ 奉鲁王赴闽海","retreat","郑成功的队伍","boat"),
        mark("去金门、厦门一带","kinmen","金门 · 鲁王辗转到此","guard"),
        mark("去金门、厦门一带","xiamen","厦门一带 · 郑军基地","guard"),
        character("郑成功的队伍","xiamen","郑成功","general","以金厦为基地，统领海上军","张名振去世后"),
        card("部众交给张煌言统领","command","xiamen"),
      ],sources:[zhang,zhouRecord,nantian],
    },
    {
      ...base,...river,phase:"action",when:"1659年 · 长江之役",area:"瓜洲 / 镇江 / 南京 / 芜湖",
      heading:"由海入江，张煌言进到南京上游",caption:controlNote,
      opening:"瓜洲、镇江分列两岸。郑军趋南京，张部沿江到芜湖。",
      sites:["chongming","guazhou","zhenjiang","nanjing","wuhu"],
      spoken:[
        say("一六五九年，郑成功、张煌言从海上进入长江。看瓜洲和镇江，一北一南，隔着江。联军先后拿下这两个要点，继续向西。郑成功的主力趋向南京，张煌言又遣船队溯江，攻取南京上游的芜湖。"),
        say("张煌言向沿江州县送去文告，有地方官和州县接着归附。江面上的船队打开了一道缺口，南京仍在清军手里。他们希望把清军牵在长江，减轻西南的压力。"),
      ],
      actions:[
        power(null,"qingNorth","seaForces"),
        mark(null,"nanjing","南京 · 清守","qing"),
        mark("从海上进入长江","chongming","崇明一带 · 江口"),
        move("从海上进入长江",["chongming","guazhou"],"向西 ← 从江口到瓜洲","planned","继续向西","boat"),
        mark("看瓜洲和镇江","guazhou","瓜洲 · 北岸"),
        mark("看瓜洲和镇江","zhenjiang","镇江 · 南岸"),
        mark("拿下这两个要点","guazhou","瓜洲 · 联军取得","guard"),
        mark("拿下这两个要点","zhenjiang","镇江 · 联军取得","guard"),
        move("郑成功的主力趋向南京",["zhenjiang","nanjing"],"向西 ← 郑军趋南京","planned","张煌言又遣船队","boat"),
        character("郑成功的主力趋向南京","nanjing","郑成功","general","主力攻南京，未能占城","张煌言又遣船队"),
        move("张煌言又遣船队溯江",["nanjing","wuhu"],"溯江向西南 ↙ 张部到芜湖","planned","江面上的船队","boat"),
        mark("南京上游的芜湖","wuhu","芜湖 · 张部攻取","guard"),
        character("南京上游的芜湖","wuhu","张煌言","official","张部深入南京上游","江面上的船队"),
        card("向沿江州县送去文告","towns","wuhu"),
      ],sources:[zhang,zhouRecord,nantian],
    },
    {
      ...base,...riverExit,phase:"action",when:"1659年 · 南京攻势失败以后",area:"南京 / 芜湖 / 铜陵 / 浙东海边",
      heading:"南京没打下，张部的归路也断了",caption:"虚线标有记载的退路节点 · 舍舟处不定点",
      opening:"先跟郑军撤离的方向，再跟张部退往上游、绕回浙东。",
      sites:["nanjing","zhenjiang","wuhu","tongling","tiantai"],
      spoken:[
        say("清军反击，郑成功败撤，镇江的队伍也退了。张煌言收到消息，从上游回到芜湖，原想接应，才知道下游的联军已经出海。江上没有人接他。"),
        say("张煌言退经铜陵一带，后来舍船上岸。史书记，追兵赶到时，随行的人四散。他辗转走到浙东，经天台回到海边，后来再招集旧部。一路散掉的人各自去了哪里，记载没有交代。"),
      ],
      actions:[
        power(null,"qingNorth","seaForces"),
        mark(null,"wuhu","芜湖 · 张部在上游","guard"),
        mark("清军反击","nanjing","南京 · 郑军攻势失败","qing"),
        move("镇江的队伍也退了",["nanjing","zhenjiang"],"向东 → 郑军顺江撤出","retreat","张煌言收到消息","boat"),
        card("江上没有人接他","cutoff","wuhu"),
        move("张煌言退经铜陵一带",["wuhu","tongling"],"溯江向西南 ↙ 张部退经铜陵","retreat","后来舍船上岸","boat"),
        mark("张煌言退经铜陵一带","tongling","铜陵一带 · 退路节点"),
        card("随行的人四散","scattered","tongling"),
        mark("经天台回到海边","tiantai","天台 · 从浙东回海边"),
        orient("经天台回到海边","沿退路从长江上游方向看回浙东，陆路只标有记载的天台节点",[120.30,29.9,1.05]),
      ],sources:[zhang,zhouRecord,nantian],
    },
    {
      ...base,...frontier,phase:"aftermath",when:"1659—1662年 · 西南边地",area:"昆明 / 腾越 / 缅甸阿瓦 / 猛腊",
      heading:"西南也没有等来援军",caption:"阿瓦、车里、暹罗为历史地名 · 边地标约位",
      opening:"用不同方向区分永历帝入缅、清军带他回昆明与李定国求援。",
      sites:["kunming","tengyue","ava","mengla","cheli","siam"],
      spoken:[
        say("回看同一时期的西南。清军逼近昆明，永历帝往西退。清军随后占了昆明，永历帝经滇西进入缅甸。李定国与南明另一位将领白文选曾想迎他回来，没能成功。清军逼近阿瓦，缅方把永历帝交出。永历帝被带回昆明，一六六二年在当地被杀。","resolution"),
        say("李定国退到猛腊，派人向车里、暹罗求援，没有等到援兵。他听到永历帝死讯后病重。史书记，他临终嘱咐儿子李嗣兴和部将靳统武。"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("李定国病逝后，靳统武不久也去世。李嗣兴后来带着所部归降。","memory"),
      ],
      actions:[
        power(null,...nationLabels),
        mark(null,"kunming","昆明 · 永历朝旧驻地","guard"),
        mark("清军随后占了昆明","kunming","昆明 · 清军占领","qing"),
        power("清军随后占了昆明","qingNorth"),
        move("经滇西进入缅甸",["kunming","tengyue","ava"],"西行 ← 永历帝入缅 · 节点示意","retreat","缅方把永历帝交出","party"),
        mark("经滇西进入缅甸","tengyue","腾越 · 滇西退路"),
        mark("清军逼近阿瓦","ava","阿瓦一带 · 永历帝在缅"),
        move("被带回昆明",["ava","kunming"],"向东北 ↗ 由缅押回昆明 · 方向","advance","李定国退到猛腊"),
        mark("在当地被杀","kunming","昆明 · 永历帝遇害","qing"),
        mark("李定国退到猛腊","mengla","猛腊 · 李定国末路约位","guard"),
        character("李定国退到猛腊","mengla","李定国","general","在滇南边地等待援军","听到永历帝死讯后"),
        mark("向车里、暹罗求援","cheli","车里 · 求援方向"),
        mark("向车里、暹罗求援","siam","暹罗 · 求援方向"),
        card("没有等到援兵","noHelp","mengla"),
        ...(quote?[{type:"float",voice:true,cueKind:"quote",cue:quote.text,until:"李定国病逝后"}]:[]),
        card("李嗣兴后来带着所部归降","surrender","mengla"),
      ],sources:[li,zhang,kunming],
    },
    {
      ...base,...farewell,phase:"aftermath",when:"1662—1664年 · 东南海上",area:"金门 / 浙东悬岙 / 宁波 / 杭州",
      heading:"鲁王的死讯传到海上，张煌言遣散旧部",caption:"悬岙确址有不同说法 · 只标浙东外海约位",
      opening:"死讯和遣散各在不同年份。点位从金门回到浙东，最后到杭州。",
      sites:["tainan","kinmen","nantian","ningbo","hangzhou"],
      spoken:[
        say("回到东南。张煌言曾遣罗纶到台湾，请郑成功发兵救西南。没能借到兵。随后永历帝、郑成功和鲁王相继去世。原来奉鲁王号召的张煌言，听到鲁王死讯后问，还有什么可等。到一六六四年，他遣散部众，退到悬岙，只留少数随从。","resolution"),
        say("悬岙究竟在哪座岛，地方志有不同说法。能接着讲的是，张煌言被捕，经宁波押到杭州，拒绝招降后遇害。《清史稿》还记下部曲叶金、王发和侍者汤冠玉等，也没能活着回来。","memory"),
      ],
      actions:[
        power(null,"seaForces"),
        mark("遣罗纶到台湾","tainan","台湾西南 · 郑军新据地"),
        card("遣罗纶到台湾","luoLun","tainan"),
        mark("听到鲁王死讯后问","kinmen","金门 · 鲁王在此去世"),
        card("听到鲁王死讯后问","luDeath","kinmen"),
        power("他遣散部众"),
        mark("他遣散部众","nantian","悬岙 · 浙东外海约位"),
        card("只留少数随从","dismiss","nantian"),
        mark("经宁波押到杭州","ningbo","宁波 · 押解所经"),
        move("经宁波押到杭州",["ningbo","hangzhou"],"西北 ↖ 宁波到杭州 · 押解方向","retreat","拒绝招降后遇害"),
        mark("经宁波押到杭州","hangzhou","杭州 · 张煌言被押到此","qing"),
        character("拒绝招降后遇害","hangzhou","张煌言","official","在杭州拒降，随后遇害","还记下部曲"),
        card("部曲叶金、王发","companions","hangzhou"),
      ],sources:[zhang,nantian,zhouRecord,xuanao],
    },
    {
      ...base,...farewell,map:"today",segment:0,phase:"aftermath",when:"后来 · 追记与寻迹",area:"杭州南屏山 / 宁波",
      heading:"走过两条战线，再回到留下名字的人",caption:"今地用于寻迹 · 回看两条线索",
      opening:"杭州南屏山一带能寻访张煌言墓。下一篇转接郑成功渡海。",
      sites:["nanping","ningbo"],
      relatedStories:[link("guard-mq-zeelandia","郑成功渡海后")],
      spoken:[
        say("张煌言的旧友叶振名后来登岭遥祭。遗下来的书信和诗文也有人编印成集。今天到杭州南屏山一带，还能寻访张煌言墓。宁波也保存着纪念他的故居。","memory"),
        say("从桂林到猛腊，从长江到悬岙，两条路上都有人在等接应。现在把时间再拨回郑成功离开长江以后，下一篇沿他的船队过台湾海峡。","transition"),
      ],
      actions:[
        mark("杭州南屏山一带","nanping","南屏山一带 · 张煌言墓"),
        card("旧友叶振名后来登岭遥祭","memory","nanping"),
        mark("宁波也保存着","ningbo","宁波 · 张苍水故居"),
        focus("下一篇沿他的船队","ningbo","boat","下一篇 · 郑成功渡海","转回长江折返以后，沿东南海路接台湾海峡"),
      ],sources:[zhang,zhouRecord,anthology,preservation],
    },
  ],{eraLabel:"清初与南明",shortLabels:true});
}
