import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const daiAnlanId = "expedition-burma";
export const daiAnlanTitle = "同古的两封信 · 戴安澜与远征军";

const dongji = ["浙江省档案馆 · 东极乡呈文、救护名册和郭巨合照","https://www.zjda.gov.cn/art/2024/10/21/art_1402546_58924021.html"];
const campaign = ["国家档案局 · 滇缅公路与一九四二年同古保卫战","https://www.saac.gov.cn/zt/2014-09/15/content_66960.htm"];
const records = ["中国第二历史档案馆 · 一九四二年三月二十九日至三十一日第200师转进记录","https://www.saac.gov.cn/zt/2014-09/15/content_66968.htm"];
const embassy = ["中国驻缅甸使馆 · 东吁、仰光与盟军防务交接","https://www.fmprc.gov.cn/web/ziliao_674904/zt_674979/ywzt_675099/2005year_675849/jnkrzzjsjffxszzsl60zn_675883/200508/t20050808_9288850.shtml"];
const campaignHistory = ["美国陆军军事史中心 · 《缅甸，1942》","https://history.army.mil/portals/143/Images/Publications/catalog/72-21.pdf"];
const withdraw = ["《中国抗日战争史》 · 中国远征军全线撤退","https://szzy.7lue.cn/read/905fd647bdad4144186963f9a3ef6353/c238add3ba4630a2fe82b7570627562f.md"];
const letters = ["中国人民大学博物馆收录 · 《家书记录的中国人民抗战心灵史》及两信摘文","https://museum.ruc.edu.cn/docs/2018-09/3667d471840c4c63a186a49487e368bd.pdf#page=3"];
const salutation = ["中央纪委网站 · 致王荷馨信全文","https://m.ccdi.gov.cn/content/37/8b/2521.html"];
const son = ["《新华网》刊戴澄东口述 · 追忆父亲与母亲","https://www.xinhuanet.com/mil/2015-07/13/c_128014980.htm"];
const findMao = ["人民网 · 戴澄东查访缅北地名、行动日志与远征军烈士姓名","https://culture.people.com.cn/n/2015/0608/c172318-27120603.html"];
const relief = ["人民网党史频道 · 郑庭笈回忆同古撤出与余部归国","https://dangshi.people.com.cn/n/2015/0826/c85037-27518910.html"];
const evacuate = ["贝内加尔·丁克尔·拉奥 · 四月从眉谬撤向印度的自述","https://www.indiaofthepast.org/sites/indiaofthepast.org/files/pdf/benegal/barefoot-from-burma-to-india-1942-dinker-benegal.pdf"];
const hansard = ["英国议会记录 · 一九四二年六月的缅甸平民撤离与安置答复","https://api.parliament.uk/historic-hansard/written-answers/1942/jun/16/burma-evacuees"];
const wuhu = ["芜湖市人民政府 · 戴安澜归葬小赭山及追认烈士","https://www.wuhu.gov.cn/mlwh/lswh/whmr/20948611.html"];
const mogao = ["敦煌研究院 · 常书鸿一九四三年赴敦煌筹备研究所","https://www.dha.ac.cn/info/1007/4441.htm"];

const places = {
  dongji:place("舟山东极 · 青浜岛",[122.705,30.202],dongji,"沿用东极篇末青浜岛的坐标。","right"),
  kunming:place("昆明 · 滇缅公路中国端",[102.72,25.04],campaign,"图点为昆明城区。","right"),
  wanting:place("畹町 · 滇缅公路过境一带",[98.08,24.08],campaign,"图点为畹町城区一带。","right"),
  lashio:place("腊戌 · 滇缅公路缅甸端",[97.75,22.94],campaign,"图点为腊戌城区。","right"),
  mandalay:place("曼德勒 · 缅甸中部",[96.09,21.97],campaignHistory,"图点为曼德勒城区。","left"),
  toungoo:place("同古 · 今称东吁",[96.435,18.942],embassy,"同古为东吁的旧译名，此处标城区。","right"),
  rangoon:place("仰光 · 南部港口",[96.159,16.807],campaignHistory,"图点为仰光城区。","left"),
  east:place("锡当河以东 · 撤出方向",[96.74,19.12],records,"这里只标同古以东的大致方向，非实际过河处或宿营地。","right"),
  taunggyi:place("棠吉 · 缅甸掸邦",[97.039,20.79],withdraw,"图点为东枝城区，棠吉是旧译。","right"),
  north:place("缅北 · 茅邦旧记区域",[97.33,24.16],findMao,"在相邻山地作区域示意。旧地名茅邦的确址仍有疑问。","left"),
  tengchong:place("云南腾冲一带",[98.493,25.02],withdraw,"标腾冲附近区域，非返国队伍第一次过境地点。","right"),
  yunlong:place("云南云龙",[99.371,25.886],withdraw,"图点为云龙县城作方位参照。","right"),
  maymyo:place("眉谬 · 今彬乌伦",[96.471,22.034],evacuate,"平民自述中的出发地，图点为今彬乌伦城区。","right"),
  india:place("印度东北部 · 接收地区",[94.28,24.87],hansard,"只标缅甸以西的印度东北部大方向，非任何个人的越境点。","left"),
  wuhu:place("芜湖小赭山 · 戴安澜墓",[118.376,31.347],wuhu,"图点为赭山一带。","right"),
  mogao:place("敦煌莫高窟",[94.803,40.042],mogao,"下一篇看常书鸿与敦煌。","left"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"dai-anlan-"+id,bounds,start,compactStart},
});
const handoff = lens("handoff",[91,13,128.7,34],[107.6,24.7,.95],[107,28.9,.82]);
const supply = lens("supply",[92.9,15,105.5,27.5],[98.65,21.2,.99],[98.83,23.19,.83]);
const city = lens("toungoo",[94.4,17.12,98.37,20.74],[96.48,19.0,.98],[96.61,19.7,.86]);
const pullback = lens("pullback",[93.4,17.15,101.65,27.6],[96.95,22.32,.98],[97.26,24.17,.82]);
const out = lens("out",[92.2,19.31,101.6,27.15],[96.6,23.28,.93],[96.55,24.95,.80]);
const returnView = lens("return",[95,21.9,101.5,28.07],[98.1,24.9,.96],[98.15,25.54,.82]);
const memory = lens("memory",[91,21.8,122.9,43.25],[106.05,33.44,.96],[106.07,39.1,.76]);
const base = {
  map:"wartime-control",segment:0,mapLayout:"dai-anlan",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{
    src:"assets/tour/portraits/republic-dai-anlan.svg",cellSize:96,columns:8,
    roles:["general","rifleman","family","child","orderly","commander","evacuee","researcher"],
    caption:"人物为身份示意。入缅和撤回的走向只连地名，茅邦标缅北的记载区域。",
  },
};
const pin = (cue,place,label,owner="place") => ({type:"city-control",cue,place,label,owner:"dai-"+owner});
const actor = (cue,place,name,role,detail,until) => ({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(132,58+name.length*14,58+detail.length*11),
});
const route = (cue,coords,direction,tone,until,features={}) => ({
  ...arrow(cue,coords,direction,"dai-"+tone,"direction",until),
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,travelMs:2450,channelClearance:10,...features,
});
const panel = (cue,state,place,extra={}) => ({
  type:"dai-anlan-visual",cue,state,place,locate:false,panelHeight:144,...extra,
});
const position = (cue,view,compactView,guidance) => ({type:"guidance",cue,view,compactView,guidance});
const firstQuote = "为国战死，事极光荣。";
const otherQuote = "望兄等为我善筹善后。";

export function daiAnlanEpisode() {
  return episode(places,[
    {
      ...base,...handoff,phase:"opening",when:"1942年春",area:"舟山东极 / 云南 / 缅甸",
      heading:"离开舟山外海，回到一九四二年春",
      caption:"由东极转到缅甸 · 时间回拨",sites:["dongji","kunming","rangoon"],
      opening:"从东极向西南转到缅甸。先看海运物资从哪里上岸，又怎样进云南。",
      spoken:[
        say("上一回，我们在舟山外海看渔民救人。现在把时间从秋天拨回一九四二年春，地图往西南移，去看缅甸。","context"),
        say("太平洋战争爆发后，日军进攻当时由英国统治的缅甸。东南亚战事扩大，也威胁到中国运进抗战物资的一条重要通道。"),
      ],
      actions:[
        pin(null,"dongji","东极 · 舟山外海"),panel("舟山外海","east-sea","dongji"),
        position("往西南移",[99.6,21.5,1.03],[99.5,24.5,.83],"由东极海面转到缅甸与云南。"),
        pin("去看缅甸","rangoon","仰光 · 缅甸南部"),pin("重要通道","kunming","昆明 · 滇缅公路中国端","hub"),
        panel("英国统治","burma","rangoon"),panel("物资的一条","supply","kunming"),
      ],
      sources:[dongji,campaign,campaignHistory],
    },
    {
      ...base,...supply,phase:"action",when:"1942年春",area:"仰光港 / 腊戌 / 畹町 / 昆明",
      heading:"一条线连着仰光港和昆明",
      caption:"港口、铁路、公路 · 走向示意",sites:["rangoon","toungoo","mandalay","lashio","wanting","kunming"],
      opening:"仰光是南部港口。腊戌向东北过畹町通往云南，才是狭义的滇缅公路。",
      spoken:[
        say("看缅甸南面的仰光港。物资从海上卸下来，一部分沿铁路经同古、曼德勒到腊戌。再从腊戌装车，走滇缅公路，过畹町入云南，运往昆明。"),
        say("日军一旦打断这条线，物资就难以抵达。中国派远征军入缅，和英军协同作战，也要保住通往云南的路。"),
      ],
      actions:[
        pin(null,"rangoon","仰光 · 港口","hub"),panel("仰光港","harbor","rangoon"),
        pin("经同古","toungoo","同古 · 今东吁"),pin("曼德勒","mandalay","曼德勒"),
        pin("到腊戌","lashio","腊戌 · 铁路接公路","hub"),
        route("沿铁路",["rangoon","toungoo","mandalay","lashio"],"铁路北运 · 走向示意","rail"),
        panel("沿铁路","rail","mandalay"),
        pin("过畹町","wanting","畹町 · 入境一带"),
        pin("运往昆明","kunming","昆明 · 云南","hub"),
        position("装车",[99.38,23.32,1.02],[99.34,26.28,.83],"把视线移到腊戌、畹町和昆明，看装车后的去向。"),
        route("装车",["lashio","wanting","kunming"],"滇缅公路 · 运往云南","supply"),
        panel("走滇缅公路","road","lashio"),
        panel("远征军入缅","motor","wanting"),
      ],
      sources:[campaign,campaignHistory,records,embassy],
    },
    {
      ...base,...supply,phase:"action",when:"1942年3月",area:"滇缅线 / 仰光 / 同古",
      heading:"日军占了仰光，戴安澜接守同古",
      caption:"两军行动方向示意 · 城市按今地定位",sites:["wanting","lashio","mandalay","toungoo","rangoon"],
      opening:"同古在仰光以北的铁路线上。北边是曼德勒，再向东可到腊戌与云南。",
      spoken:[
        say("戴安澜是第五军第二〇〇师师长，率先头部队由滇缅方向进入缅甸，三月到了同古，接替英军守这座城。"),
        say("三月八日，日军攻占仰光，沿交通线向北推进。同古卡在它继续向北走的路上。第二〇〇师得挡住来兵，也给英军撤离和后续部队集结争取时间。"),
      ],
      actions:[
        pin(null,"wanting","畹町 · 滇缅通道"),pin(null,"lashio","腊戌"),pin(null,"mandalay","曼德勒"),
        route("由滇缅方向",["wanting","lashio","mandalay","toungoo"],"远征军入缅 · 向南到同古","in"),
        panel("先头部队","arrival","lashio"),
        pin("到了同古","toungoo","同古 · 今东吁","hub"),
        actor("到了同古","toungoo","戴安澜","general","第五军200师师长"),
        panel("接替英军","handover","toungoo"),
        pin("攻占仰光","rangoon","仰光 · 已失守","enemy"),
        route("向北推进",["rangoon","toungoo"],"日军由仰光向北","enemy"),
        panel("攻占仰光","fall","rangoon"),panel("卡在它","city","toungoo"),
      ],
      sources:[campaign,embassy,campaignHistory,records],
    },
    {
      ...base,...city,phase:"action",when:"1942年3月下旬",area:"同古与锡当河",
      heading:"守的是一座城，后方离得很远",
      caption:"同古城区约位 · 围困以态势示意",sites:["toungoo"],
      opening:"沿南北线推到同古。日军逼近后，第二〇〇师与后方的联络日益困难。",
      spoken:[
        say("日军逼到同古以后，战斗持续多日。对方有飞机，守军的补给和增援没能及时跟上。二十四日，日军拿下城北一带的机场，和后方的联络变得更难。"),
        say("戴安澜把守军收回城里一带。同古离后方很远。戴安澜就是在这个时候写下两封信的。"),
      ],
      actions:[
        pin(null,"toungoo","同古 · 200师仍在守","hub"),
        actor("战斗持续","toungoo","同古守军","rifleman","第二〇〇师官兵","把守军收回"),
        panel("逼到同古","pressure","toungoo"),panel("没能及时跟上","isolation","toungoo"),
        panel("城北一带的机场","cut","toungoo"),
        actor("把守军收回","toungoo","戴安澜","general","收缩到同古城一带"),
        panel("写下两封信","envelope","toungoo"),
      ],
      sources:[embassy,campaign,records],
    },
    {
      ...base,...city,phase:"action",when:"1942年3月 · 同古守城期间",area:"同古 · 致王荷馨的家书",
      heading:"第一封，写给王荷馨",
      caption:"家书为原文节录排印 · 收信地未标",sites:["toungoo"],
      opening:"戴安澜在守城期间写给妻子王荷馨，先把城里的处境告诉她，又想到了家中长辈和孩子。",
      spoken:[
        say("信的开头，写的是亲爱的荷馨。他告诉妻子，自己奉命守同古，离后方远，敌人来得快，部队正在孤军作战。"),
        say(firstQuote,"quote"),
        say("接下来，他请妻子照顾家里长辈，好好教养四个孩子。他知道，自己若不能回去，这一家人的日子都要由她来操持。"),
      ],
      actions:[
        pin(null,"toungoo","同古 · 写信地所在城区","hub"),
        actor("亲爱的荷馨","toungoo","戴安澜","general","致妻子王荷馨","照顾家里"),
        panel("亲爱的荷馨","dear","toungoo"),panel("孤军作战","letter-context","toungoo"),
        panel(firstQuote,"first-quote","toungoo",{text:firstQuote}),
        panel("照顾家里","family","toungoo"),panel("四个孩子","children","toungoo"),
      ],
      sources:[letters,salutation,son],
    },
    {
      ...base,...city,phase:"action",when:"1942年3月 · 守城期间",area:"同古 · 致三位亲友",
      heading:"第二封，请亲友替他照应家人",
      caption:"致亲友信 · 节录排印",sites:["toungoo"],
      opening:"另有一封信写给三位亲友。他想得很具体，家里的收入也可能从此断掉。",
      spoken:[
        say("他又给三位亲友写了信。信里想到，自己万一战死，妻子和孩子会很难过，家里也可能断了生活来源。"),
        say(otherQuote,"quote"),
        say("两封信写下的是他预先想到的后事。此刻，第二〇〇师还在城里，伤员和还能走的官兵都要想办法出去。"),
      ],
      actions:[
        pin(null,"toungoo","同古 · 写信地所在城区","hub"),
        panel("三位亲友","friends","toungoo"),panel("生活来源","household","toungoo"),
        panel(otherQuote,"other-quote","toungoo",{text:otherQuote}),panel("伤员和还能走的官兵","waiting","toungoo"),
      ],
      sources:[letters,records,relief],
    },
    {
      ...base,...city,phase:"action",when:"1942年3月29日至31日",area:"同古 / 锡当河以东",
      heading:"三月底，第二〇〇师从同古撤出",
      caption:"同古向东 · 转进方向示意",sites:["toungoo","east"],
      opening:"档案记载三月底第200师从同古一带转进。守军撤出时也带走伤员。",
      spoken:[
        say("三月二十九日夜，军部下令第二〇〇师撤出同古。部队向锡当河东面转移，郑庭笈等军官带着官兵撤离。有人走，有人躺在担架上，被同袍带着走。"),
        say("地图上的线只画这次转移的大致方向。部队出了同古，还在缅甸。之后，他们又在更北面的战场作战。"),
      ],
      actions:[
        pin(null,"toungoo","同古 · 200师","hub"),panel("二十九日夜","order","toungoo"),
        pin("锡当河东面","east","锡当河以东 · 方向示意"),
        route("向锡当河东面",["toungoo","east"],"撤出同古 · 向东示意","withdraw"),
        actor("郑庭笈","toungoo","郑庭笈","commander","200师步兵指挥官","躺在担架上"),
        panel("躺在担架上","stretcher","east"),
        panel("还在缅甸","two-withdrawals","east"),
      ],
      sources:[records,relief,withdraw],
    },
    {
      ...base,...pullback,phase:"action",when:"1942年4月至5月",area:"棠吉 / 腊戌 / 缅北",
      heading:"同古撤出以后，缅甸战线还在向北变",
      caption:"第二阶段撤退 · 仅标关键方向",sites:["toungoo","taunggyi","lashio","north"],
      opening:"从同古拉远看四月的棠吉和腊戌。腊戌失守，远征军无法按原来的交通线返回。",
      spoken:[
        say("四月，戴安澜的部队又到了棠吉，一度夺回那里。但缅甸战局继续恶化。腊戌失守，通云南的滇缅公路被切断。"),
        say("各部开始分路退却，有部队转向印度，戴安澜的第二〇〇师则往缅北山区走，寻找回云南的路。到了五月，这才是另一段退路。"),
      ],
      actions:[
        pin(null,"toungoo","同古 · 已撤出"),pin("到了棠吉","taunggyi","棠吉 · 旧译","hub"),
        panel("一度夺回","taunggyi","taunggyi"),
        pin("腊戌失守","lashio","腊戌 · 失守","enemy"),panel("公路被切断","road-cut","lashio"),
        pin("转向印度","india","印度东北部"),
        pin("缅北山区","north","缅北山地 · 区域示意","hub"),
        route("往缅北山区走",["taunggyi","north"],"200师往缅北 · 方向示意","return"),
        panel("寻找回云南","north","north"),
      ],
      sources:[withdraw,campaignHistory,son],
    },
    {
      ...base,...out,phase:"action",when:"1942年春 · 平民撤离",area:"眉谬 / 印度东北部",
      heading:"同一时段，也有人带着家人离开缅甸",
      caption:"平民撤离 · 方位示意",sites:["maymyo","india"],
      opening:"另看一户平民的记述。从眉谬西去印度，有人在路上等水、药和继续走的交通。",
      spoken:[
        say("同一时段，撤离的还有平民。贝内加尔·丁克尔·拉奥后来回忆，他先通知亲属离开。四月，他又和同伴从眉谬出发，向印度走。"),
        say("那年英国议会收到的答复，提到撤离者途中的供水、医疗和后续交通。离开了原来的住处，人还得在路上得到接应。"),
      ],
      actions:[
        pin(null,"maymyo","眉谬 · 今彬乌伦","hub"),panel("撤离的还有平民","civilians","maymyo"),
        actor("丁克尔·拉奥","maymyo","丁克尔·拉奥","evacuee","撤离者，后来记下经过"),
        pin("向印度走","india","印度东北部 · 区域参照"),
        route("向印度走",["maymyo","india"],"向印度 · 平民撤离方向","civil"),
        panel("供水、医疗","aid","india"),
      ],
      sources:[evacuate,hansard,campaignHistory],
    },
    {
      ...base,...returnView,phase:"resolution",when:"1942年5月18日至26日",area:"缅北 · 茅邦旧记区域",
      heading:"茅邦的名字留下了，确址还难核定",
      caption:"茅邦 · 按缅北区域标示",sites:["north","tengchong"],
      opening:"戴安澜在返国路上负伤，同袍抬他继续行进。他未能活着走回云南。",
      spoken:[
        say("五月十八日，第二〇〇师还在缅北退却途中，戴安澜中弹负伤。身边官兵把他抬着继续赶路。雨林里缺医少药，伤势一直在恶化。"),
        say("五月二十六日，他在一个旧记录称茅邦的地方牺牲。戴澄东后来找过这个地名，村寨确址还难核定。我们在图上只标缅北这一带。","resolution"),
      ],
      actions:[
        pin(null,"north","缅北 · 茅邦旧记区域","hub"),
        actor("戴安澜中弹","north","戴安澜","general","缅北撤退途中负伤","二十六日"),
        panel("身边官兵","carry","north"),panel("缺医少药","rain","north"),
        panel("二十六日","loss","north"),panel("村寨确址","where","north"),
      ],
      sources:[son,withdraw,findMao,["云南宣传 · 戴安澜缅北负伤与牺牲","https://www.ynxc.gov.cn/html/2025/ztxc_0818/3029104.html"]],
    },
    {
      ...base,...returnView,phase:"aftermath",when:"1942年6月",area:"缅北 / 云南腾冲 / 云龙",
      heading:"送他回来的人，也在找回家的路",
      caption:"返国方向 · 仅连可核对的地名",sites:["north","tengchong","yunlong"],
      opening:"郑庭笈带部队继续回国。部分失散官兵与他们同行，先到腾冲附近，后来转到云龙。",
      spoken:[
        say("戴安澜牺牲后，郑庭笈率余部继续往云南走，官兵护送着他的遗体。途中，也有失散的友军官兵随这支队伍一起回国。"),
        say("六月十七日，他们到腾冲附近，后来又转到云龙。很多同行的人只能从部队记录里看到一个总数，个人的归宿要靠各自家里的线索去找。","memory"),
      ],
      actions:[
        pin(null,"north","缅北山地 · 区域示意"),
        actor("郑庭笈率","north","郑庭笈","commander","带余部继续返国"),
        panel("护送着他的遗体","escort","north"),
        panel("友军官兵","rejoin","north"),
        pin("腾冲附近","tengchong","腾冲 · 云南","hub"),
        route("腾冲附近",["north","tengchong","yunlong"],"余部回云南 · 走向示意","return",null,{via:{yunlong:"转到云龙"}}),
        panel("腾冲附近","tengchong","tengchong"),
        pin("转到云龙","yunlong","云龙 · 云南","hub"),panel("转到云龙","yunlong","yunlong"),
      ],
      sources:[withdraw,relief,findMao],
    },
    {
      ...base,...memory,phase:"aftermath",when:"战后 / 下一篇回到1943年",area:"安徽芜湖 / 甘肃敦煌",
      heading:"家书留给家人，战地的名字还在找",
      caption:"芜湖归葬地 · 下一篇转向莫高窟",sites:["wuhu","mogao"],
      opening:"王荷馨在战后继续照顾家人，戴澄东后来查档、寻找同袍姓名。今天可以到芜湖祭扫。",
      spoken:[
        say("王荷馨后来把几个孩子养大。戴安澜一九四八年归葬在芜湖小赭山。儿子戴澄东后来又到档案馆查父亲的归途，也继续寻找那些牺牲的远征军将士的姓名。","memory"),
        say("下一篇，把地图移到甘肃敦煌，回到一九四三年。看常书鸿怎样和同伴走进莫高窟，着手把石窟留下来。","transition"),
      ],
      actions:[
        pin(null,"wuhu","芜湖 · 戴安澜归葬地","hub"),
        panel("王荷馨后来","saved","wuhu"),panel("芜湖小赭山","memorial","wuhu"),
        actor("戴澄东后来","wuhu","戴澄东","researcher","查行动日志与将士姓名","甘肃敦煌"),
        panel("档案馆查","records","wuhu"),
        position("甘肃敦煌",[96.1,39.5,1.07],[96,41.92,.81],"从归葬地向西北转到敦煌。"),
        pin("走进莫高窟","mogao","莫高窟 · 甘肃敦煌","hub"),panel("走进莫高窟","next","mogao"),
      ],
      sources:[wuhu,son,findMao,mogao],relatedStories:[link("emotion-horizon-chang-shuhong","常书鸿与莫高窟")],
    },
  ],{eraLabel:"民国 · 抗日战争",shortLabels:true});
}
