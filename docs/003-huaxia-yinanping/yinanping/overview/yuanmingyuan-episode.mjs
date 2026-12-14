import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {eurasiaInset} from "./eurasia-inset.mjs";

export const yuanmingyuanId="emotion-v4-yuanmingyuan";
export const yuanmingyuanTitle="园子烧了以后";

const garden=["北京市政府 · 圆明园遗址公园与三园沿革","https://www.beijing.gov.cn/renwen/rwzyd/qxdw/myhdlzqzh/ymyyzhgy/202309/t20230921_3263781.html"];
const navy=["《中国海疆通史》· 大沽口与京津战事","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/中国边疆通史丛书·中国海疆通史.pdf#page=395"];
const campaign=["《清史纪事本末》卷四十六 · 大沽、天津、张家湾与热河","https://zh.wikisource.org/zh-hans/清史紀事本末/卷四十六"];
const british=["英国国家陆军博物馆 · 第二次鸦片战争及焚园命令","https://www.nam.ac.uk/explore/second-china-war"];
const coast=["天津市纪委监委文史资料 · 大沽口和北塘登陆","https://www.tjjw.gov.cn/lswh/2020/05/02/detail_2020050233636.html"];
const bridge=["北京市政府 · 通惠河上的八里桥","https://www.beijing.gov.cn/renwen/zt/2020dyhwhj/yhzds/202011/t20201105_2129510.html"];
const bridgePhoto=["盖蒂博物馆藏 · 比托摄八里桥（公有领域）","https://commons.wikimedia.org/wiki/File:Felice_Beato_(British,_born_Italy_-_Bridge_of_the_Pa-li-k%27um,_the_Scene_of_the_Fight_with_Imperial_Chinese_Troops,_September_21,_1860,_n..._-_Google_Art_Project.jpg"];
const flight=["故宫博物院 · 咸丰离园、热河及留京议和","https://www.dpm.org.cn/court/lineage/226247.html"];
const family=["故宫博物院 · 咸丰一行到热河及翌年回京","https://www.dpm.org.cn/court/event/156213.html"];
const ruins=["圆明园管理处 · 正大光明殿片区考古发掘","https://www.yuanmingyuanpark.cn/xs/yjbg/202008/P020200803370589108407.pdf#page=27"];
const ren=["圆明园管理处 · 任亮墓碑及释文","https://www.yuanmingyuanpark.cn/ts/kww/202005/t20200507_4402833.html"];
const wen=["《清史稿》卷四九四 · 文丰传","https://zh.wikisource.org/zh-hans/清史稿/卷494#文丰"];
const record=["《中国营造学社汇刊》· 据清内务府宝鋆奏折考述毁园","https://upload.wikimedia.org/wikipedia/commons/6/61/NLC404-01J000317-23042_中國營造學社彙刊_1933年第4卷2期.pdf#page=177"];
const dispatch=["王天根 · 额尔金焚园决定与外交照会","https://iqh.ruc.edu.cn/old/qdzwgxyj/zwgx_zwgxsda/ztda/ddf66c30b9e948909cfb950fda03aba1.htm"];
const views=["法国国家图书馆 · 《圆明园四十景图》的流传","https://heritage.bnf.fr/france-chine/yuanmingyuan-40-vues-jardin-clarte-parfaite"];
const painted=["法国国家图书馆数字馆藏 · 圆明园四十景图原册","https://gallica.bnf.fr/ark:/12148/btv1b55008362z"];
const zhengda=["《正大光明》· 四十景图原册第一景公有领域图像","https://gallica.bnf.fr/ark:/12148/btv1b550083229"];
const recovered=["故宫博物院院刊 · 《喜溢秋庭图》在昌平发现及归藏档案","https://www.dpm.org.cn/Uploads/File/2018/06/01/u5b10dfcb88f21.pdf#page=4"];
const painting=["故宫博物院藏 · 道光帝喜溢秋庭图轴","https://www.dpm.org.cn/collection/paint/233731.html"];
const autumnImage=["《喜溢秋庭图》· 公有领域图像","https://commons.wikimedia.org/wiki/File:道光帝喜溢秋庭图轴.jpg"];
const stones=["圆明园管理处 · 2018年归还石匾与诗刻石","https://www.yuanmingyuanpark.cn/xw/202005/t20200518_4405330.html"];
const exhibited=["国侨办转载新华社 · 2018年圆明园回归石质文物展","https://www.gqb.gov.cn/news/2018/1106/45587.shtml"];
const keeper=["王闿运《圆明园词》序 · 同治十年访园及董监所指旧址","https://www.shidianguji.com/book/CADAL02018490/chapter/1lm3g7m15sx7s"];
const oral=["北京市政府 · 圆明园传说采录者崔墨卿回忆","https://www.beijing.gov.cn/renwen/bjgk/hdgk/hdfy/202208/t20220822_2797517.html"];
const next=["四川大学学报 · 石达开覆没大渡河考察","https://journal.scu.edu.cn/info/1109/13843.htm"];

const sites={
  liulin:place("柳林 · 接武训义学",[115.684,36.661],["《京杭运河聊城卷》· 武训纪念馆","https://shandong-chorography.org/database/f063/section/37/article/38/"],"标此前武训篇所用纪念馆一带。","left"),
  city:place("北京旧城 · 清京师",[116.397,39.920],garden,"旧城取中心约位，与位于西北郊的圆明园分开。","right"),
  garden:place("圆明园 · 北京西北郊",[116.305,40.009],garden,"三园合称。标景区中心一带，与城中宫殿、文物原处区分。","left"),
  bay:place("渤海西部 · 入海口外方位",[118.10,39.04],coast,"用于指向北塘外海，非舰队确切泊位。","right"),
  beitang:place("北塘 · 1860年联军登陆一带",[117.718,39.092],coast,"标北塘老镇近河口一带，登陆位置和旧岸线未细定。","above"),
  dagu:place("大沽口 · 海河口炮台区域",[117.707,38.976],navy,"以今炮台遗址所在海河口一带作参照。战斗波及两岸，以点表示炮台群。","below"),
  tianjin:place("天津旧城 · 海河上游",[117.175,39.141],navy,"按旧城鼓楼标天津。进城线仅指海河口至天津的大致方向。","left"),
  zhangjiawan:place("张家湾 · 通州南侧",[116.714,39.858],navy,"取张家湾旧城一带，战场范围未细定。","below"),
  tongzhou:place("通州旧城 · 北运河一带",[116.654,39.910],bridge,"标北运河与通惠河交汇近旁的通州城区。","right"),
  baliqiao:place("八里桥 · 通州以西",[116.614,39.907],bridge,"永通桥，跨通惠河。桥在通州至北京的通道上。","above"),
  miyun:place("密云 · 北出京师的途中",[116.843,40.376],campaign,"标史料所记途经地区，不是车驾停驻位置。","left"),
  chengde:place("热河 · 今承德避暑山庄",[117.945,40.987],flight,"咸丰及随行后妃皇子到热河后驻于这里。","right"),
  andingmen:place("安定门 · 北京内城北门",[116.408,39.949],campaign,"标城门旧址，联军十月十三日接管的城防与园外劫掠分刻。","right"),
  gate:place("出入贤良门 · 正大光明殿南",[116.290,40.001],ren,"按大宫门至正大光明殿考古片区约位，门内具体交战位置未详。","below"),
  hall:place("正大光明殿 · 原址一带",[116.2905,40.0019],ruins,"依据已辨识的殿址，和靠近南侧的出入贤良门分幕展示。","left"),
  fuhai:place("福海 · 圆明园东部湖面",[116.305,40.008],record,"按湖面区域标文丰事件，未精确到湖岸。","right"),
  changping:place("昌平州 · 沙河贯市一带",[116.250,40.135],recovered,"档案所称查获区域，非具体宅院。","left"),
  shouhuang:place("景山寿皇殿 · 清宫奉藏处",[116.392,39.929],recovered,"按景山寿皇殿标归藏，1863年前已登记在册。","right"),
  paris:place("巴黎 · 法国国家图书馆",[2.339,48.868],views,"四十景图今藏法国国家图书馆。跨洲小图展示收藏地，运输航线未详。"),
  cuiyuan:place("北京东城翠园 · 民盟中央机关",[116.411,39.926],stones,"按翠花胡同、太平胡同一带约位，石件离园早期经手者及路线不详。","right"),
  anshun:place("安顺场 · 今四川石棉",[102.285,29.273],next,"标下篇大渡河紫打地一带。","above"),
};

const base={map:"qing",segment:0,mapLayout:"yuanmingyuan",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-lin-zexu.svg",cellSize:96,columns:5,
    roles:["commissioner","official","naval","british","family"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:yuanmingyuanId+"-"+id,bounds,start,compactStart}});
const north=lens("north",[112.4,34.5,119.8,41.8],[116.12,38.45,.97],[116.24,38.54,.88]);
const estuary=lens("estuary",[116.56,38.45,118.45,39.77],[117.52,39.11,1],[117.51,39.21,.94]);
const approach=lens("approach",[115.87,38.70,117.87,40.31],[116.91,39.58,1],[116.90,39.67,.90]);
const rehelens=lens("rehe",[115.86,39.50,118.33,41.45],[117.11,40.51,1],[117.08,40.55,.90]);
const west=lens("west",[116.15,39.74,116.57,40.19],[116.349,39.972,.99],[116.346,40.005,.90]);
const park=lens("park",[116.254,39.978,116.342,40.044],[116.297,40.009,1],[116.298,40.015,.88]);
const recovery=lens("recovery",[116.05,39.80,116.66,40.24],[116.34,40.01,.98],[116.34,40.05,.91]);
const southwest=lens("southwest",[96.8,26.8,123.0,42.4],[109.7,34.41,.99],[109.6,35.2,.89]);
const qingCaption="清代底图取1820年例 · 路线为1860年大致方向";
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place="garden")=>({type:"yuanmingyuan-visual",cue,state,place,locate:false,
  panelHeight:["oldGarden","bridgePhoto","album","autumn"].includes(state)?198:153});
const road=(cue,sites,direction,tone,traveler,travelMs,until)=>({...arrow(cue,sites,direction,tone,traveler,until),
  travelMs,travelerCount:1,compact:true,priorityLabel:true,directionOverall:true});

export function yuanmingyuanEpisode(quote){
  return episode(sites,[
    {
      ...base,...north,phase:"opening",when:"1860年 · 从柳林到北京西北郊",area:"山东柳林 / 北京旧城 / 圆明园",
      heading:"圆明园在城外，离宫廷里的事很近",
      caption:"清代底图取1820年例 · 虚线为跨篇导览方向",
      opening:"认清京城、城外的圆明园和海口分别在哪里。",
      sites:["liulin","city","garden"],
      spoken:[
        say("武训篇停在山东柳林的学屋。现在把时间拨回一八六零年，沿地图往北看到北京。圆明园在旧城西北郊。它包括圆明、长春、绮春三园，清朝皇帝会住在这里，也在这里处理政务。","context"),
        say("这幅《正大光明》，是乾隆年间画成的《圆明园四十景图》的一页。画里有殿宇和水面。到一八六零年初秋，园中管事和护卫等到的消息，却是天津海口的防线出了事。"),
      ],
      actions:[
        pin(null,"liulin","柳林 · 接上篇"),
        road("沿地图往北看到北京",["liulin","city"],"柳林向北 → 北京 · 导览转场","envoy","direction",4300,"圆明园在旧城西北郊"),
        pin("沿地图往北看到北京","city","北京旧城"),
        pin("圆明园在旧城西北郊","garden","圆明园 · 北京西北郊","qing"),
        card("包括圆明、长春、绮春三园","threeGardens"),
        card("这幅《正大光明》","oldGarden"),
      ],sources:[garden,family,views,painted,zhengda,navy],
    },
    {
      ...base,...estuary,phase:"action",when:"1860年8月 · 由北塘到天津",area:"渤海 / 北塘 / 大沽口 / 天津",
      heading:"先在北塘上岸，大沽口的炮台随后失守",
      caption:qingCaption+" · 海河口以今地作参照",
      opening:"从渤海看北塘与大沽分处两口，再认海口和天津旧城。",
      sites:["beitang","dagu","tianjin"],
      spoken:[
        say("第二次鸦片战争中，一八五八年英法逼清廷签了《天津条约》。次年双方为进京换约再起战事，清军在大沽口击退英法军。到了一八六零年八月，联军先从大沽口以北的北塘登陆，再从陆上逼近大沽。"),
        say("八月二十一日，大沽炮台失守，守台的清军将领乐善战死。大沽守的是海河入海口。联军接着沿海河一线向西，进占天津。北京还在天津的西北边。"),
      ],
      actions:[
        pin("清军在大沽口击退英法军","dagu","大沽口 · 海河口炮台","qing"),
        card("清军在大沽口击退英法军","previous","dagu"),
        road("北塘登陆",["bay","beitang"],"渤海外海 → 北塘登陆 · 示意","army","boat",3300,"再从陆上逼近大沽"),
        pin("北塘登陆","beitang","北塘 · 8月登陆","guard"),
        road("再从陆上逼近大沽",["beitang","dagu"],"北塘南下 → 大沽炮台群 · 示意","army","column",4200,"大沽守的是海河入海口"),
        pin("大沽炮台失守","dagu","大沽口 · 8月21日失守","guard"),
        character("清军将领乐善战死","dagu","乐善","naval","大沽守将，炮台失守时战死","大沽守的是海河入海口"),
        road("沿海河一线向西",["dagu","tianjin"],"沿海河向西 → 天津旧城 · 示意","army","column",4500),
        pin("进占天津","tianjin","天津 · 8月失守","guard"),
      ],sources:[navy,british,coast,campaign],
    },
    {
      ...base,...approach,phase:"action",when:"1860年9月 · 京师东面两战",area:"天津 / 张家湾 / 通州 / 八里桥",
      heading:"从天津压到通州，再越过通惠河一线",
      caption:qingCaption+" · 八里桥取永通桥原址",
      opening:"张家湾在通州南面，八里桥在通州西面。两场战斗相隔三天。",
      sites:["tianjin","zhangjiawan","tongzhou","baliqiao","city"],
      spoken:[
        say("天津失守后，清廷与英法谈判。新条件谈不拢，联军向西北推进。九月十八日，联军打到通州南面的张家湾。僧格林沁带清军拦截，交战后退下。"),
        say("九月二十一日，两军又在通州以西的八里桥一带交战。桥下是通惠河，向西通北京。清军再败，京师东面的防线守不住了。现在看到的桥，是随军摄影师比托拍下的八里桥。"),
      ],
      actions:[
        pin(null,"tianjin","天津 · 联军进兵起点","guard"),
        road("联军向西北推进",["tianjin","zhangjiawan"],"天津向西北 → 张家湾 · 进路示意","army","column",4500,"九月二十一日"),
        pin("联军打到通州南面的张家湾","zhangjiawan","张家湾 · 9月18日","guard"),
        pin("联军打到通州南面的张家湾","tongzhou","通州 · 方位参照"),
        character("僧格林沁带清军拦截","zhangjiawan","僧格林沁","official","督军扼守通州一带","九月二十一日"),
        road("又在通州以西的八里桥",["zhangjiawan","baliqiao"],"由张家湾一带移向八里桥 · 示意","army","column",3200,"现在看到的桥"),
        pin("八里桥一带交战","baliqiao","八里桥 · 9月21日","guard"),
        {...pin("桥下是通惠河","baliqiao","八里桥 · 9月21日","guard"),view:[116.87,40.05,1.04]},
        pin("向西通北京","city","北京 · 通惠河以西"),
        card("京师东面的防线守不住了","eastLine","baliqiao"),
        card("随军摄影师比托","bridgePhoto","baliqiao"),
        pin("随军摄影师比托","baliqiao","八里桥 · 9月21日","guard"),
      ],sources:[navy,campaign,bridge,british,bridgePhoto],
    },
    {
      ...base,...rehelens,phase:"action",when:"1860年9月下旬 · 皇帝离园",area:"圆明园 / 密云 / 热河",
      heading:"咸丰去热河，留京和留园的人各有差事",
      caption:"北向虚线标到热河的方向 · 沿途取史料所见密云",
      opening:"看清车驾北去和奕訢留在京城是两条线。",
      sites:["garden","city","miyun","chengde"],
      spoken:[
        say("八里桥战败以后，咸丰帝带皇后、贵妃和皇子载淳离开圆明园，经过密云，往东北去热河。热河的避暑山庄在今天的承德。咸丰留在那儿，第二年病逝。"),
        say("他的弟弟恭亲王奕訢留在北京，负责和英法谈判。还留在园里的有管园大臣文丰和守园人员。后来的奏报、碑文各记下其中几个人的去处。"),
      ],
      actions:[
        pin(null,"garden","圆明园 · 离园处","qing"),
        character("咸丰帝带皇后","garden","咸丰帝","commissioner","带后妃和皇子撤往热河","经过密云"),
        road("经过密云",["garden","miyun","chengde"],"出京经密云 → 热河 · 走向示意","envoy","party",5400,"第二年病逝"),
        pin("经过密云","miyun","密云 · 途中"),
        pin("往东北去热河","chengde","热河 · 今承德","qing"),
        card("第二年病逝","rehe","chengde"),
        pin("恭亲王奕訢留在北京","city","北京 · 留京议和","qing"),
        character("恭亲王奕訢留在北京","city","奕訢","official","恭亲王，负责议和","还留在园里的"),
        character("有管园大臣文丰","garden","文丰","official","内务府大臣，留园照料","后来的奏报"),
      ],sources:[campaign,flight,family,wen],
    },
    {
      ...base,...park,phase:"action",when:"1860年10月6日起 · 宫门与福海",area:"圆明园大宫门片区 / 福海",
      heading:"宫门内任亮抵抗，园中文丰死于福海",
      caption:"取考古所见宫门片区及福海方位 · 交战与投水处未细定",
      opening:"从贤良门的碑文，再看福海发生的事和联军劫掠。",
      sites:["gate","fuhai"],
      spoken:[
        say("十月六日傍晚，法军到了北京西北郊，闯入圆明园。大宫门往里有一道出入贤良门。看任亮的墓碑，任亮是负责园中护卫的一名首领。他和守园人员在门内抵抗，任亮在交战中死去，同事后来为他立了碑。"),
        say("园子随后被英法联军劫掠。内务府奏报记，留在园中的文丰死于投福海。福海在园内东部。书画、瓷器和宫廷陈设有的被带走，有的在劫掠中毁坏。普通匠役和守园人的去向，材料只留下零散的记载。"),
      ],
      actions:[
        pin("法军到了北京西北郊","gate","出入贤良门 · 宫门内遇敌","guard"),
        card("大宫门往里","gates","gate"),
        character("任亮是负责园中护卫","gate","任亮","naval","技勇八品首领，守园护卫","同事后来为他立了碑"),
        card("同事后来为他立了碑","renStone","gate"),
        card("被英法联军劫掠","loot","gate"),
        pin("留在园中的文丰死于投福海","fuhai","福海 · 文丰死所一带","qing"),
        character("留在园中的文丰死于投福海","fuhai","文丰","official","留园照料，奏报记投福海","书画、瓷器"),
        card("书画、瓷器和宫廷陈设","objects","gate"),
      ],sources:[ruins,ren,record,wen,british],
    },
    {
      ...base,...west,phase:"resolution",when:"1860年10月13—25日 · 北京与毁园",area:"北京安定门 / 京西圆明园",
      heading:"城门打开以后，英军奉令大规模焚园",
      caption:"城门与园址分开定位 · 燃烧范围未作复原",
      opening:"依次看十月六日入园、十三日接管城门、十八至十九日焚园。",
      sites:["andingmen","city","garden","hall"],
      spoken:[
        say("圆明园在城外，联军十月六日已闯入园中。到十三日，联军才接管北京内城北面的安定门。此前清军拘押了英法使团中的一些人。有人获释，也有人在拘押中死去。"),
        say("英国使节额尔金以被拘人员遭虐待和死亡为由，下令焚烧圆明园。十月十八日到十九日，英军大规模纵火，正大光明殿等建筑被烧毁。随后奕訢代表清廷与英国、法国分别签了《北京条约》。","resolution"),
      ],
      actions:[
        pin(null,"garden","圆明园 · 10月6日闯入","guard"),
        card("到十三日","andal","andingmen"),
        pin("到十三日","andingmen","安定门 · 10月13日","guard"),
        card("有人获释","captives","city"),
        character("英国使节额尔金","garden","额尔金","british","英国使节，下令焚园","十月十八日到十九日"),
        card("十月十八日到十九日","fire","garden"),
        pin("正大光明殿等建筑被烧毁","hall","正大光明殿 · 焚毁","guard"),
        pin("奕訢代表清廷","city","北京 · 议和签约","qing"),
        card("分别签了《北京条约》","treaty","city"),
      ],sources:[ruins,british,dispatch,navy,record],
    },
    {
      ...base,...west,phase:"aftermath",when:"1860年以后 · 四十景图到巴黎",area:"圆明园 / 巴黎",
      heading:"画过这座园的绢册，后来落在法国",
      caption:"跨洲小图标收藏地 · 经手地点以馆藏说明为准",
      opening:"沿法国国家图书馆的馆藏记录追一部图册。",
      sites:["garden"],
      insetAtlas:eurasiaInset,
      spoken:[
        say("开篇看过的正大光明图，是画家唐岱、沈源为乾隆朝绘成的宫廷图册中的一页。法国国家图书馆记，这部《圆明园四十景图》被一名法国军人从园中带走。"),
        say("一八六二年，巴黎的书商把这部图册卖给当时的法国帝国图书馆。它如今仍在法国国家图书馆。跨洲小图标两头的位置，途中经过哪里，馆藏说明没有逐站交代。"),
      ],
      actions:[
        pin(null,"garden","圆明园 · 图册原藏地","qing"),
        card("开篇看过的正大光明图","album"),
        card("被一名法国军人从园中带走","close"),
        {type:"journey-inset",cue:"巴黎的书商",from:"garden",to:"paris",title:"圆明园 · 巴黎 · 收藏地对照",
          caption:"只标原藏与今藏 · 底图 Natural Earth",connect:false},
      ],sources:[views,painted,zhengda,["Natural Earth · 1:110m 陆地轮廓","https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/"]],
    },
    {
      ...base,...recovery,phase:"aftermath",when:"1860年以后 · 《喜溢秋庭图》回京",area:"圆明园 / 昌平沙河 / 景山 / 紫禁城",
      heading:"另一幅画绕到昌平，又回了北京",
      caption:"沙河贯市为档案所记区域 · 箭头串联有记录的地点",
      opening:"追《喜溢秋庭图》从出园、寻获到归藏的几处位置。",
      sites:["garden","changping","shouhuang","city"],
      spoken:[
        say("还有一幅《喜溢秋庭图》，画的是道光帝与家人在园中赏秋。故宫研究者据清朝档案查到，这幅画在焚掠中离开圆明园，后来清朝官兵在昌平沙河贯市一带找到它。"),
        say("道路还没有疏通，画先留在当地。后来它送回京城，存进景山的寿皇殿。一八六三年的宫廷册子已有登记。民国时期又移入紫禁城，现在由故宫博物院收藏。"),
      ],
      actions:[
        pin(null,"garden","圆明园 · 画轴原藏","qing"),
        card("画的是道光帝与家人","autumn"),
        pin("在昌平沙河贯市一带找到它","changping","昌平沙河 · 找到画轴","qing"),
        road("后来它送回京城",["changping","shouhuang"],"昌平沙河 → 景山寿皇殿 · 归藏方向","envoy","book",4600),
        pin("存进景山的寿皇殿","shouhuang","景山寿皇殿 · 归藏处","qing"),
        card("宫廷册子已有登记","register","shouhuang"),
        pin("又移入紫禁城","city","紫禁城 · 今故宫博物院","qing"),
      ],sources:[recovered,painting,autumnImage],
    },
    {
      ...base,...recovery,phase:"aftermath",when:"2018年 · 两件石刻返园",area:"北京东城翠园 / 圆明园",
      heading:"石匾和刻石，能认回哪一处旧景",
      caption:"返还箭头只标2018年的两个地点 · 早期流散路径未详",
      opening:"先辨石刻原处，再沿东城翠园回到园里。",
      sites:["garden","cuiyuan"],
      spoken:[
        say("也有留在北京、后来能认出原处的东西。乾隆写的熙春洞石匾，原在长春园泽兰堂一带。嘉庆写的称松岩诗刻石，原在如园。这两块石刻后来都在北京东城的翠园。"),
        say("二零一八年，民盟中央捐赠两件石刻，由圆明园管理处接回保护。地图只连翠园和圆明园。它们更早怎样离园、经过谁手，目前所用的记录交代不了。"),
      ],
      actions:[
        pin(null,"garden","圆明园 · 两处原景","qing"),
        card("乾隆写的熙春洞石匾","xiChun"),
        card("嘉庆写的称松岩诗刻石","chengSong"),
        pin("都在北京东城的翠园","cuiyuan","北京东城翠园 · 接回前"),
        card("民盟中央捐赠两件石刻","donation","cuiyuan"),
        road("由圆明园管理处接回保护",["cuiyuan","garden"],"翠园向西北 → 圆明园 · 返还方向","envoy","cargo",4700),
        pin("由圆明园管理处接回保护","garden","圆明园 · 石刻返园","qing"),
      ],sources:[stones,exhibited],
    },
    {
      ...base,...park,phase:"aftermath",when:"1871年访园 · 后来的记忆",area:"福园门 / 圆明园福海",
      heading:"还有人住在园边，能指认那些消失的殿",
      caption:"访园据王闿运自记 · 董监住处只记门旁，未作精确落点",
      opening:"把战后仍在的人和近代采录的口述放回各自的年代。",
      sites:["gate","fuhai"],
      spoken:[
        say("石刻可以验原物，人在园破以后怎样，就要回到他们留下的记录。王闿运一八七一年访园，遇见一位姓董的老园监。他说自己道光初年就在园里当差，还住在福园门旁。董监导他们穿过瓦砾，指给他们看旧殿和福海。","memory"),
        say("又过了很久，崔墨卿带队访问还能讲旧事的当地老人。这里的原声，是他回忆开始整理时看见的园子。"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin("王闿运一八七一年访园","gate","出入贤良门 · 访园所经"),
        character("一位姓董的老园监","gate","董监","family","曾在园中当差，战后仍在园边","董监导他们"),
        card("董监导他们穿过瓦砾","keeper","gate"),
        pin("指给他们看旧殿和福海","fuhai","福海 · 访园所记"),
        card("崔墨卿带队","oral","fuhai"),
        {...card(quote.text,"ruinsWords","fuhai"),cueKind:"quote",text:quote.text},
      ],sources:[keeper,oral,["东海大学《东海中文学报》· 王闿运1871年游圆明园","https://chinese.thu.edu.tw/upload/newspaper_upload/25/05.林香伶.pdf#page=22"]],
    },
    {
      ...base,...southwest,phase:"aftermath",when:"篇末 · 下一篇到1863年四川",area:"圆明园 / 大渡河",
      heading:"从留下的园址，再转向大渡河岸",
      caption:"虚线示下一篇地图转场",
      opening:"从北京转到四川石棉，接大渡河上的故事。",
      sites:["garden","anshun"],
      spoken:[
        say("有人把旧殿的位置指给来访者，有人从档案里找到一幅画的去向。今天的圆明园遗址，把还认得出的东西留在原来的地理里。","memory"),
        say("下一篇把时间推到一八六三年。地图从北京往西南走，到四川大渡河。石达开和跟着他行军的人，已到了那条河的南岸。","transition"),
      ],
      actions:[
        pin(null,"garden","圆明园 · 今日遗址","qing"),
        road("从北京往西南走",["garden","anshun"],"北京向西南 → 大渡河 · 导览转场","envoy","direction",4800),
        pin("到四川大渡河","anshun","大渡河 · 下一篇"),
      ],sources:[garden,keeper,next],
      relatedStories:[link("emotion-v4-shi-dakai","到达大渡河南岸的人")],
    },
  ],{eraLabel:"清 · 咸丰年间及后世",shortLabels:true});
}
