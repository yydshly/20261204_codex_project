import {place,words,at,until,label,focus,steer,clear,route,guide,person} from "./late-ming-frames.mjs";

export const linJueminId = "emotion-hero-lin-juemin";

const chronology = ["辛亥革命博物院 · 辛亥革命年表","https://1911museum.cn/list_30.html"];
const guangxu = ["故宫博物院 · 光绪朝年表","https://www.dpm.org.cn/court/lineage/226254.html"];
const nanking = ["故宫博物院 · 1842年《南京条约》","https://www.dpm.org.cn/court/event/157696.html"];
const fuzhouBio = ["福州市方志委 · 为天下人谋永福的林觉民","https://www.fuzhou.gov.cn/zgfzzt/zjrc/mdfc/mdrj/202204/t20220420_4347563.htm"];
const house = ["福州市鼓楼区 · 林觉民、冰心故居与夫妇居室","https://www.gl.gov.cn/xjwz/rw/mdgl/gjms/202408/t20240812_4874520.htm"];
const homeDelivery = ["福州新闻网 · 林觉民、冰心故居展陈简介","https://m.fznews.com.cn/node/23175/20241225/676bc78b3d8f1.shtml"];
const maweiReport = ["国防部 · 英雄烈士谱 · 林觉民从马尾赴港","https://www.mod.gov.cn/gfbw/zt/gfbwzt/2018_213791/mhyxlsp/4810072.html"];
const letter = ["林觉民《与妻书》 · 原文","https://zh.wikisource.org/wiki/與妻訣別書"];
const twoLetters = ["福建省退役军人事务厅 · 《与妻书》影像与托友转告","https://tyjrswt.fj.gov.cn/xwzx/sxdt/202503/t20250331_6789521.htm"];
const provincialHistory = ["福建党史方志网 · 林觉民两封绝笔和家属收信","https://www.fjdsfzw.org.cn/2021-11-10/content_109391.html"];
const memorial = ["中国国家博物馆 · 黄花岗起义战士、起义与收殓记载","https://www.chnmuseum.cn/zp/zpml/201812/t20181218_25815.shtml"];
const guangzhouSites = ["广州市地名志 · 三·二九起义指挥部旧址","https://mzj.gz.gov.cn/attachment/7/7537/7537434/8753411.pdf#page=86"];
const family = ["《新京报》· 陈意映、早题巷与林家后续","https://www.chinanews.com/cul/2011/10-11/3379784.shtml"];
const donation = ["《人民日报》1959年6月9日 · 林觉民烈士的两件绝笔书","https://cn.govopendata.com/renminribao/1959/06/09/6/"];
const collection = ["福建博物院《革命先驱遗书展》· 林觉民《与妻书》","https://museum.fjsen.com/2020-02/17/content_30174945.htm"];

const scene = {places:{
  nanjing:place("江宁 · 今南京",118.786,32.082),
  beijing:place("北京",116.391,39.910),
  taiwan:place("台湾",120.989,23.737),
  penghu:place("澎湖",119.564,23.567),
  tokyo:place("东京 · 中国同盟会成立",139.737,35.679),
  fuzhou:place("福州",119.299,26.084),
  oldHome:place("三坊七巷 · 林觉民故居",119.298,26.087),
  zaoti:place("早题巷 · 光禄坊一带",119.296,26.080),
  mawei:place("马尾 · 闽江下游",119.459,25.988),
  minSea:place("福建沿海外海",119.762,25.677),
  offShantou:place("粤东外海",116.855,22.900),
  hongkong:place("香港 · 滨江楼地望取城区",114.171,22.294),
  pearl:place("珠江口",113.720,22.461),
  humen:place("虎门水道",113.611,22.781),
  guangzhou:place("广州旧城 · 两广总督署一带",113.269,23.133),
  huanghuagang:place("黄花岗 · 原红花岗",113.298,23.146),
  wuchang:place("武昌",114.310,30.545),
  museum:place("福建博物院 · 今馆址",119.284,26.095),
}};
const ts = guide("taiwan","台澎","1895年《马关条约》规定清朝割让台湾、澎湖给日本。底图使用割让前后的两个年例。",guangxu);
const gz = guide("guangzhou","广州","1911年4月27日同盟会发动起义，黄兴等进攻两广总督署。此处标旧城及督署一带。",guangzhouSites);
const hk = guide("hongkong","香港","1911年同盟会在香港设统筹部。闽地文献记林觉民在香港滨江楼写信，地图只标香港城区。",twoLetters);
const fj = guide("oldHome","福州旧宅","三坊七巷北口，南后街与杨桥路交会处。小厅旁的房间见林觉民自己在信中的回忆。",house);
const mw = guide("mawei","马尾","闽江下游。1911年春，林觉民与从福州召集的同伴由此乘船前往香港。",maweiReport);
const hha = guide("huanghuagang","黄花岗","原名红花岗。广州起义失败后，潘达微与善堂收殓者把七十二具遗骸合葬于此。",memorial);
const zt = guide("zaoti","早题巷一带","福州光禄坊附近。陈意映随家人迁居后在此收信，图标只定位巷区。",homeDelivery);
const bm = guide("museum","福建博物院","林仲新1959年捐出两封绝笔。此处标福建博物院今馆址。",collection);

const lin = person("林觉民","福州人，留日学生、同盟会会员","回福建联络志士，赴广州起义前给父亲和妻子留下绝笔，起义中负伤被俘，随后遇害。");
const chen = person("陈意映","林觉民的妻子","与林觉民在福州旧宅成婚。广州起义后迁居早题巷，收到两封信，后来生下林仲新。");
const father = person("林孝颖","林觉民的嗣父","林觉民自小过继给他，写下《禀父书》，牵挂他的生活与弟妹的衣食。");
const firstSon = person("林依新","林觉民和陈意映的长子","父亲写《与妻书》时提到他还小，嘱托妻子善加照料。");
const secondSon = person("林仲新","林觉民和陈意映的次子","父亲写信时他尚未出生，1959年把父亲的两件绝笔交给福建博物馆。");
const huang = person("黄兴","中国同盟会的组织者之一","参与广州起义的筹备，4月27日率人进攻两广总督署，起义失败后脱身。");
const pan = person("潘达微","广州同盟会会员","和善堂收殓者一起处理遇难者遗骸，奔走合葬于红花岗。");
const recipients = [
  {name:"林孝颖",event:"《禀父书》"},
  {name:"陈意映",event:"《与妻书》"},
  {name:"托付友人",event:"代为转交"},
];
const keepers = [
  {name:"陈意映",event:"在早题巷收信"},
  {name:"林家",event:"两封绝笔留存"},
  {name:"林仲新",event:"1959年捐出"},
];

const empire = [106.0,20.3,129.3,41.6];
const eastAsia = [109.7,20.0,141.4,36.9];
const coastal = [111.6,20.6,122.7,27.5];
const delta = [112.8,21.8,114.88,23.57];
const fuzhouCity = [119.16,26.00,119.46,26.17];
const qingNote = "1910年例底图 · 事件日期见本幕";
const sailing = (path,direction,timing,params={}) =>
  route(path,"geography",direction,timing,{water:true,traveler:"boat",...params});
const chain = (place,rows,active,timing)=>({type:"person-chain",place,rows,active,...timing});

function frame({phase="action",map="qing-ending",heading,when,area,lead,spoken,caption=qingNote,eraLabel="晚清",
  bounds,view,mapPlaces,physical_map=false,...visual}) {
  return {
    phase,scene,map,heading,orientation:{when,area,eraLabel},spoken,caption,physical_map,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:linJueminId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+450,1250),...visual,
  };
}

export function linJueminEpisode(quote) {
  return [
    frame({
      phase:"opening",map:"taiwan-before",next_map:"taiwan",cutCue:"一八九五年",cutAfter:14800,
      heading:"从南京议约到晚清：为什么有人开始主张推翻清朝？",
      when:"1842—1906年 · 割让、赔款、预备立宪",area:"南京 · 台湾与澎湖 · 北京",
      bounds:empire,view:[116.0,30.6,1.04],caption:"1894—1900年例 · 台澎格局",
      lead:"先从南京回看海防失守，再往东南找台澎、往北看北京。版图用年例，事件用旁白日期。",
      mapPlaces:[guide("nanjing","南京议约","1842年鸦片战争结束，清廷在南京与英国签约，割让香港岛、赔款、开放五处通商口岸。",nanking),
        ts,guide("beijing","北京","1901年《辛丑条约》在北京签订，清廷承担赔款。1906年颁布预备立宪的上谕。",guangxu)],
      spoken:[
        words("上一回，关天培和陈化成守的炮台相继失守，清廷在南京同英国签了条约。往后几十年，海上来的压力没有过去。","context"),
        words("一八九五年，清朝在甲午战争中败给日本，把台湾和澎湖割让给日本。一九零一年，清廷又在北京签订《辛丑条约》，承担新的赔款。"),
        words("清廷后来办新政，也宣布先为立宪作准备。在朝廷之外，有人还盼在这套制度里改，有人已经要推翻清朝、建立共和国。"),
      ],
      actions:[
        label(["nanjing","taiwan","beijing"]),
        focus("nanjing","nanjing-handoff","book","1842年 · 南京议约","接前篇的虎门、吴淞之战",at("清廷在南京同英国签了条约",6500)),
        steer("往东南看台湾、澎湖。两张年例图显示甲午战前与割让后的格局。",[121.06,22.50,1.52],at("一八九五年",14800)),
        {...label(["penghu"]),...at("台湾和澎湖",18900)},
        {...focus("taiwan","taiwan-penghu-ceded","official","1895年 · 台湾、澎湖割让给日本","以1900年例图呈现割让后的格局",at("台湾和澎湖",18900),"army"),placement:"above"},
        steer("拉回北京，看赔款和清廷后来提出的改革。",[116.55,37.22,1.23],at("一九零一年",22800)),
        focus("beijing","boxer-protocol","book","1901年 · 北京签《辛丑条约》","清廷承担赔款",at("在北京签订",26500)),
        focus("beijing","preparing-constitutional-reform","official","晚清新政 · 1906年宣布预备立宪","朝廷之外，改革与革命是不同的主张",at("先为立宪作准备",35500)),
      ],
      sources:[nanking,guangxu,chronology],
    }),
    frame({
      heading:"同盟会在东京成立，起义在香港筹备、广州发动",
      when:"1905—1911年 · 同盟会与广州起义筹备",area:"东京 · 香港 · 广州",
      bounds:eastAsia,view:[125.4,28.63,1.03],caption:"1910年例 · 东京、香港和广州为组织活动节点",
      lead:"先看东京的同盟会，再沿东南海岸找到香港和广州。两地距离近，承担的事不同。",
      mapPlaces:[guide("tokyo","东京","孙中山、黄兴等1905年在东京组织中国同盟会，主张推翻清朝、建立民国。",chronology),hk,gz],
      spoken:[
        words("一九零五年，孙中山、黄兴等人在日本东京成立中国同盟会。他们要推翻清朝，建立民国。各地有志同道合的人，开始用一个组织联络。"),
        words("此前，革命党人已经多次在华南发动起义。一九一一年初，同盟会在香港设立统筹部，也就是准备起义的办事处，在香港筹款、召集人员。他们选定在广州发动。"),
        words("被调回福建联络同伴的，就有一个年轻的福州人，林觉民。"),
      ],
      actions:[
        label(["tokyo","hongkong","guangzhou"]),
        focus("tokyo","tongmenghui-tokyo","person","1905年 · 中国同盟会在东京成立","孙中山、黄兴等组织，主张建立民国",at("在日本东京成立中国同盟会",5400),"civilian"),
        clear(at("一九一一年初",25700)),
        steer("从东京远景移到珠江口一带。香港负责筹备，广州是起义地点。",[115.62,24.22,2.03],at("一九一一年初",25700)),
        focus("hongkong","hongkong-partys-hub","house","香港 · 统筹部","筹款、召集人员，组织广州起义",at("在香港设立统筹部",29200),"civilian"),
        focus("guangzhou","target-guangzhou","fort","广州 · 起义选在这里发动","同盟会筹备集中在香港",at("选定在广州发动",38900)),
        steer("沿海往东北找到福建福州，林觉民回乡联络同伴。",[118.1,26.24,2.11],at("被调回福建联络同伴",41000)),
        focus("fuzhou","lin-sent-to-fuzhou","person","福州 · 林觉民","留日期间参加同盟会，回乡联络志士",at("年轻的福州人，林觉民",46800),"civilian"),
      ],
      people:[lin,huang],sources:[chronology,guangxu,fuzhouBio,guangzhouSites],
    }),
    frame({
      heading:"福州有一家人，林觉民从马尾登船",
      when:"1911年春 · 回乡联络与离家",area:"福州三坊七巷 · 马尾 · 香港",
      bounds:coastal,view:[118.1,25.15,1.15],caption:"旧宅取故居地望 · 航线只示大致方向",
      lead:"从福州旧宅移到闽江下游的马尾，再随船图向西南看香港。",
      mapPlaces:[fj,mw,hk],
      spoken:[
        words("林觉民在福州长大，留学日本时参加了同盟会。回到旧宅，妻子陈意映和长子林依新都在，陈意映已经有孕。"),
        words("他后来在信里记起，妻子曾请他以后出远门先告诉她，她愿意一同走。那次回家，想到她怀着孩子，他没能把起义的事当面讲出来。"),
        words("在福建联络过志士后，林觉民和同伴从闽江下游的马尾登船，向西南去香港。他要到广州参加起义，家人留在福州。"),
      ],
      actions:[
        label(["fuzhou","hongkong"]),
        focus("oldHome","family-at-old-home","house","福州旧宅 · 陈意映与长子依新","妻子已有身孕，孩子还需要照料",at("回到旧宅",6600),"civilian"),
        focus("oldHome","unspoken-goodbye","person","陈意映 · 在福州","她曾希望他远行前能先讲一声，愿一起走",at("妻子曾请他以后出远门",15200),"civilian"),
        {...label(["mawei"]),...at("闽江下游的马尾登船",32300)},
        focus("mawei","leave-at-mawei","boat","马尾 · 林觉民和同伴登船","由闽江出海，再沿海往香港",at("闽江下游的马尾登船",32300)),
        sailing(["mawei","minSea","offShantou","hongkong"],"从马尾向西南 → 香港",at("向西南去香港",36100),{travelMs:5600}),
        steer("把福州、香港和广州留在同一张沿海图上。",[116.98,24.11,1.05],at("向西南去香港",36100)),
        focus("hongkong","hongkong-before-guangzhou","person","林觉民 · 赴港等待起义","福州仍是家人所在",at("他要到广州参加起义",39800),"civilian"),
      ],
      people:[lin,chen,firstSon],sources:[fuzhouBio,house,letter,maweiReport],
    }),
    frame({
      heading:"香港一夜，他写给父亲和陈意映",
      when:"1911年4月24日夜 · 辛亥三月廿六夜",area:"香港 · 滨江楼",bounds:delta,view:[114.08,22.44,1.20],
      caption:"香港取城区地望 · 滨江楼位置仅作约位",
      lead:"人留在香港，纸上的话写向福州。两封绝笔分开展示。",
      mapPlaces:[hk,fj],
      spoken:[
        words("四月二十四日夜，广州起义已近。林觉民在香港滨江楼，想自己可能回不去，给父亲林孝颖写《禀父书》，惦记父亲受累和弟妹的衣食。"),
        words("另一封写给妻子陈意映。他用一方白手帕写《与妻书》。他想让妻子知道，留下她和孩子，是一个他明知会让家人受苦的决定。"),
        words("馆藏手迹是从右向左读的。信里他写回福州旧宅：进门过廊，再过前后厅，小厅旁就是两人住过的房间。连新婚时窗外的梅枝和月影，也还记得。"),
      ],
      actions:[
        label(["hongkong","guangzhou"]),
        focus("hongkong","binjiang-hongkong","house","香港 · 滨江楼","在起义前的夜里起笔，位置取城区",at("在香港滨江楼",3800),"civilian"),
        clear(at("给父亲林孝颖写",9850)),
        chain("hongkong",recipients,0,at("给父亲林孝颖写",9850)),
        chain("hongkong",recipients,1,at("另一封写给妻子陈意映",17900)),
        focus("hongkong","lin-wife-original","letter","《与妻书》 · 写在白手帕上","收信人是陈意映",at("馆藏手迹是从右向左读的",32600),"civilian"),
      ],
      people:[lin,father,chen],sources:[letter,twoLetters,house,provincialHistory],
      mapLayout:"archive-letter",
    }),
    frame({
      heading:"他为什么写下诀别，又把信交给谁？",
      when:"1911年4月下旬 · 信中的选择与托付",area:"香港写信 · 福州家人",bounds:coastal,view:[116.72,24.02,1.02],
      caption:"信件只连写信地与收信地 · 逐站行程未详",
      lead:"先在香港看落笔，再让一条淡线指向他写给的人。动画只表示托付。",
      mapPlaces:[hk,fj],
      spoken:[
        words("他写这封信，是怕妻子以为他舍得离家，也想给自己的选择留下解释。他说，自己盼着两个人能好好相守，也希望别的人都能照顾他们所爱的人。"),
        ...(quote?[words(quote.text,"quote")]:[]),
        words("信里还托妻子照料依新，惦记没出生的孩子。他知道自己一走，家里往后的日子都要由亲人接着过。写完以后，他把两封信交给友人，托人转达。"),
      ],
      actions:[
        label(["hongkong","fuzhou"]),
        focus("hongkong","letter-explains-choice","letter","写给陈意映的解释","自己想同她相守，也盼其他人能照顾所爱",at("想给自己的选择留下解释",4800),"civilian"),
        ...(quote?[{type:"float",voice:true,...at(quote.text,17400)}]:[]),
        focus("oldHome","lin-children-in-fuzhou","person","福州 · 依新和未出生的孩子","林觉民把照料孩子的事托给妻子",at("照料依新",21800),"civilian"),
        clear(at("把两封信交给友人",35300)),
        chain("hongkong",recipients,2,at("把两封信交给友人",35300)),
      ],
      people:[lin,chen,firstSon,secondSon],sources:[letter,twoLetters,provincialHistory],
    }),
    frame({
      heading:"林觉民赴广州，起义失败后再没有回家",
      when:"1911年4月27日及其后 · 广州起义",area:"香港 · 广州旧城 · 黄花岗",bounds:delta,view:[113.82,22.75,1.04],
      caption:"粤港段只示去向 · 广州旧城与墓地分开标示",
      lead:"跟着人走的方向从香港进广州。再去旧城以东，找后来合葬的黄花岗。",
      mapPlaces:[hk,gz,hha],
      spoken:[
        words("林觉民离开香港，赴广州参加起义。四月二十七日，黄兴率队进攻两广总督署。清军反击，起义失败。林觉民负伤被俘，随后在广州遇害。"),
        words("广州善堂收殓遇难者，同盟会会员潘达微为安葬奔走。收殓的七十二具遗骸合葬在红花岗，后来这里叫黄花岗。林觉民的名字也留在这次起义的纪念里。"),
      ],
      actions:[
        label(["hongkong","guangzhou"]),
        sailing(["hongkong","pearl","humen","guangzhou"],"香港 → 广州 · 赴义方向",at("林觉民离开香港",0),
          {travelMs:5200,...until("四月二十七日",6900)}),
        steer("沿珠江口进广州，在旧城看起义发生地。",[113.46,23.00,1.76],at("四月二十七日",6900)),
        focus("guangzhou","guangzhou-uprising","fort","4月27日 · 黄兴等发动广州起义","两广总督署取旧城地望",at("黄兴率队进攻两广总督署",9300),"army"),
        focus("guangzhou","uprising-defeated","custody","林觉民 · 负伤被俘后遇害","起义失败，他没再回到福州",at("林觉民负伤被俘",16200),"army"),
        steer("把两广总督署与旧城以东的黄花岗分别认出来。",[113.285,23.134,4.50],at("广州善堂收殓遇难者",24000)),
        {...label(["huanghuagang"]),...at("同盟会会员潘达微",26600)},
        focus("huanghuagang","pan-dawei-buries-dead","stele","红花岗 · 潘达微与善堂收殓者","后来称黄花岗，七十二具遗骸合葬于此",at("合葬在红花岗",32500),"civilian"),
      ],
      people:[lin,huang,pan],sources:[chronology,memorial,guangzhouSites,twoLetters],
    }),
    frame({
      heading:"人没有回福州，两封信到了早题巷",
      when:"1911年春夏 · 迁居、收信与孩子出生",area:"香港写信地 · 福州早题巷",bounds:coastal,view:[116.80,24.21,1.04],
      caption:"信件虚线只标写信、收信两地",
      lead:"用信封线标出两封绝笔的两端，放大福州看旧宅和收信的巷子。",
      mapPlaces:[hk,fj,zt],
      spoken:[
        words("广州的消息传回福州。陈意映还怀着孩子，随家人离开旧宅，迁到光禄坊附近的早题巷。后来有人把信辗转送到她手里。包裹里是《与妻书》和《禀父书》。"),
        words("后来她生下小儿子林仲新。他就是父亲写信时还没见到的那个孩子。后来的报道记陈意映两年后去世。两封信保存在林家，中间每一次由谁保管，已说不清。"),
      ],
      actions:[
        label(["fuzhou","hongkong"]),
        focus("oldHome","family-leaves-fuzhou-house","house","陈意映 · 随家人迁居","离开三坊七巷旧居，避居早题巷",at("随家人离开旧宅",5700),"civilian"),
        route(["hongkong","zaoti"],"envoy","香港落笔 → 福州收信 · 两地联系",at("有人把信辗转送到她手里",12000),
          {traveler:"letter",travelMs:5150,...until("后来她生下小儿子",22400)}),
        focus("zaoti","chen-reads-at-zaoti","letter","早题巷 · 陈意映收到两封信","一封给她，一封给林孝颖",at("包裹里是",17400),"civilian"),
        steer("回到福州旧城区，小巷是陈意映收到书信的地方。",[119.298,26.081,3.22],at("后来她生下小儿子",22400)),
        focus("zaoti","lin-zhongxin-born","person","陈意映生下林仲新","林觉民写信时这个孩子还没出生",at("后来她生下小儿子林仲新",22400),"civilian"),
        focus("zaoti","lin-family-keeps-letters","letter","两件绝笔 · 由林家保存","没有完整的逐年保管记录",at("两封信保存在林家",36300),"civilian"),
      ],
      people:[chen,father,firstSon,secondSon],sources:[homeDelivery,family,provincialHistory,donation],
    }),
    frame({
      map:"wuchang-turn",next_map:"republic-formed",cutCue:"次年一月一日",cutAfter:18400,
      heading:"广州之后，武昌起义与民国建立",
      when:"1911年10月—1912年2月",area:"广州 · 武昌 · 南京 · 北京",bounds:empire,view:[114.7,29.48,1.04],
      caption:"武昌用1910年例定位 · 1912年例显示政体更替",
      lead:"广州起义失败后，继续沿时间走到武昌。随后分别看南京的就任和北京的退位。",
      mapPlaces:[gz,guide("wuchang","武昌","1911年10月10日爆发起义，之后多省响应。",chronology),
        guide("nanjing","南京","1912年1月1日，孙中山在南京就任中华民国临时大总统。",chronology)],
      spoken:[
        words("广州起义失败五个多月后，十月十日的武昌起义爆发，多省相继宣布脱离清廷。广州起义和武昌起义，发生在不同地方，也各有自己的组织和经过。"),
        words("次年一月一日，孙中山在南京就任中华民国临时大总统。二月，清帝在北京退位。林觉民没有看到这些变化。","resolution"),
      ],
      actions:[
        label(["guangzhou","wuchang"]),
        focus("wuchang","wuchang-october","fort","1911年10月10日 · 武昌起义","位置在长江中游，之后多省响应",at("十月十日的武昌起义",3800)),
        steer("从武昌沿长江向东看南京，随后再到北京。",[116.85,33.84,1.08],at("次年一月一日",18400)),
        focus("nanjing","nanjing-provisional-office","official","1912年1月1日 · 孙中山在南京就任","中华民国临时大总统",at("孙中山在南京就任",21100)),
        focus("beijing","qing-abdication","official","1912年2月 · 清帝在北京退位","和南京就任是两件不同的事",at("清帝在北京退位",28100)),
      ],
      sources:[chronology,memorial],
    }),
    frame({
      phase:"aftermath",map:"today",heading:"1959年，信里未出生的孩子把两封绝笔捐了出来",
      when:"1959年及今日 · 家书入藏",area:"福州 · 早题巷 · 福建博物院",eraLabel:"今日寻迹",
      bounds:fuzhouCity,view:[119.295,26.084,1.35],caption:"旧宅、收信地和今馆址",
      lead:"在今日福州同时看写入信里的旧宅、早题巷和收藏原件的博物院。",
      mapPlaces:[fj,zt,bm],mapLayout:"archive-letter",
      spoken:[
        words("时间再往后。那个父亲从没见过的小儿子长大了。一九五九年，林仲新把两封绝笔捐给了福建博物馆。现在原件收藏在福建博物院。","memory"),
        words("今天在福州，人还能去三坊七巷找信中写到的旧宅，也能从手迹里看到他写给父亲和妻子的那两封信。"),
      ],
      actions:[
        label(["oldHome","zaoti"]),
        chain("zaoti",keepers,0,{}),
        chain("zaoti",keepers,1,at("小儿子长大了",5600)),
        chain("zaoti",keepers,2,at("林仲新把两封绝笔捐给了福建博物馆",9200)),
        focus("museum","lin-letter-donation","letter","1959年 · 林仲新捐出两封绝笔","1959年6月9日《人民日报》报道捐赠",at("林仲新把两封绝笔捐给了福建博物馆",9200),"civilian"),
        focus("museum","lin-letter-in-collection","book","福建博物院 · 收藏两封绝笔","历史手迹书影随旁白出现",at("现在原件收藏在福建博物院",13500),"civilian"),
        focus("oldHome","old-house-today","house","三坊七巷 · 信中写过的房子","今天可循旧宅与家书一起看",at("三坊七巷找信中写到的旧宅",23000),"civilian"),
      ],
      people:[chen,secondSon],sources:[donation,collection,house,provincialHistory],
      relatedStories:[{id:"emotion-hero-guan-chen",label:"前一篇 · 从虎门与吴淞看晚清海防"},
        {id:"emotion-v4-song-jiaoren",label:"接续故事 · 民国初年的宋教仁"}],
    }),
  ];
}
