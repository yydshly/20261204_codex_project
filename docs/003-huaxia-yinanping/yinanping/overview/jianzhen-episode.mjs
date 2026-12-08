import {jianzhenCharacterArt,tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,original,place,say} from "./pre-qin-episode-tools.mjs";

export const jianzhenId = "emotion-fl-jianzhen";
export const jianzhenTitle = "鉴真东渡 · 从扬州到奈良";

const travelogue = ["淡海三船《唐大和上东征传》 · 779年撰", "https://zh.wikisource.org/wiki/唐大和上東征傳"];
const kyoto = ["京都国立博物馆 · 《鉴真和尚与戒律的历程》", "https://www.kyohaku.go.jp/zh-s/learn/assets/guides/2021_kairitsu_guide_zh-s.pdf#page=3"];
const naraTimeline = ["奈良市 · 鉴真渡航年表", "https://www.city.nara.lg.jp/uploaded/attachment/112369.pdf#page=5"];
const port = ["张家港市人民政府 · 古黄泗浦遗址", "https://www.zjg.gov.cn/zjg/aboutgwhyz/201709/d6e506082e9941a5a312690c72ba81a5.shtml"];
const ayuwang = ["浙江省社科联 · 宁波阿育王寺的地望", "https://www.zjskw.gov.cn/art/2021/9/14/art_1229565807_41847.html"];
const landing = ["中国驻日本大使馆 · 今南萨摩坊津秋目浦", "https://jp.china-embassy.gov.cn/dszlnew/201102/t20110212_9410305.htm"];
const calendar = ["日本国立天文台 · 天平胜宝五至六年历日", "https://eco.mtk.nao.ac.jp/cgi-bin/koyomi/caldb_s.cgi?year=754"];
const naraMuseum = ["奈良国立博物馆 · 东大寺传戒及鉴真坐像", "https://www.narahaku.go.jp/exhibition/special/200904_ganjin/"];
const toshodai = ["唐招提寺 · 创寺与弟子如宝续建", "https://www.toshodaiji.jp/s/about-j.html"];
const cass = ["中国社会科学院 · 《东征传》与鉴真的身后纪念", "https://www.cass.cn/xueshuchengguo/guojiyanjiuxuebu/202104/t20210429_5330415.shtml"];
const atlas = ["《中国疆域变迁》 · 754年唐与奈良日本轮廓", "../geography/index.html#chapter/late-tang-contraction"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ")[0]});
const places = {
  yangzhou:loc("扬州 · 大明寺一带",[119.42,32.42],kyoto,"742年，荣叡、普照来请鉴真传戒。后续扬州场景以本城定位，不细推古寺院基址。","left"),
  estuary:loc("长江口一带 · 狼沟浦约位",[121.58,31.65],travelogue,"第二次东下在狼沟浦一带遇恶风，狼沟浦等古港确址不画精确点。","left"),
  mingzhou:loc("明州 · 阿育王寺一带",[121.79,29.82],ayuwang,"搁浅后，明州官府将一行安置在鄮县阿育王寺。图点取今寺一带。","right"),
  yuezhou:loc("越州 · 今浙江绍兴",[120.58,30.01],travelogue,"据《东征传》，再度筹航时荣叡被山阴县尉拘走。图标越州治所一带。","left"),
  huangyan:loc("黄岩 · 今浙江台州黄岩一带",[121.26,28.65],naraTimeline,"途经黄岩一带，官府把鉴真召回；禅林寺的唐代确址不细标。","right"),
  fuzhou:loc("福州 · 原拟备船",[119.30,26.08],travelogue,"鉴真派法进等先去买船。鉴真本人和同行人在路上被追回。","left"),
  openSeaNorth:{name:"东海示意箭头北端",coords:[123.85,31.2]},
  openSeaSouth:{name:"东海示意箭头南端",coords:[123.65,26.75]},
  zhenzhou:loc("振州 · 今海南三亚一带",[109.17,18.34],travelogue,"第五次遇风漂流到海南，获引到振州。箭头只表明船漂向海南，不标第一处登陆点。","left"),
  chengmai:loc("澄迈 · 离岛方向",[109.99,19.96],travelogue,"《东征传》记离海南时由澄迈县令送上船，具体渡口用今地约示。","left"),
  leizhou:loc("雷州 · 今广东雷州一带",[110.09,20.91],travelogue,"从海南渡海回到岭南的一个节点。","right"),
  guilin:loc("桂州 · 今广西桂林",[110.30,25.27],travelogue,"振州以后北返到桂州，经桂江下行又到端州。路线取已知节点。","left"),
  duanzhou:loc("端州 · 今广东肇庆",[112.47,23.05],travelogue,"荣叡在端州龙兴寺去世。图按今肇庆城区定位。","left"),
  shaoguan:loc("韶州 · 今广东韶关",[113.60,24.80],travelogue,"普照在韶州与鉴真分别。传记随后记到鉴真失明，治疗确址和病因不作判定。","right"),
  huangsi:loc("黄泗浦 · 今江苏张家港",[120.62,31.87],port,"以张家港古黄泗浦遗址一带标明第六次出海的港口；江口和海岸使用今形参照。","left"),
  okinawa:loc("阿儿奈波岛 · 今冲绳本岛约位",[127.96,26.47],naraTimeline,"《东征传》所述阿儿奈波岛通常比定冲绳本岛；所泊港口不详。","left"),
  yaku:loc("益救岛 · 今屋久岛",[130.53,30.36],travelogue,"鉴真所乘第二船停靠。图点只标岛屿。","right"),
  satsuma:loc("秋妻屋浦 · 今鹿儿岛县坊津秋目",[130.16,31.38],landing,"鉴真所乘船抵达萨摩。本段按旧历天平胜宝五年十二月记载，西历已到754年初。","left"),
  dazaifu:loc("太宰府 · 今福冈县太宰府一带",[130.52,33.52],naraTimeline,"日本僧延庆领一行到太宰府，当时九州的行政和对外接待重镇。","left"),
  naniwa:loc("难波 · 今大阪一带",[135.53,34.67],travelogue,"《东征传》所记入京前的停留地。图中箭头只表示经由的两端。","left"),
  heijo:loc("平城京 · 今奈良",[135.796,34.691],naraTimeline,"奈良时代的都城。用今平城宫遗址一带辨认日本侧的位置。","left"),
  todaiji:{...loc("东大寺 · 奈良",[135.840,34.689],naraMuseum,"754年，鉴真住在东大寺，在大佛殿前设坛为僧人等授戒。", "right"),precision:"site"},
  toshodai:{...loc("唐招提寺 · 奈良五条",[135.784,34.677],toshodai,"759年鉴真在原新田部亲王宅地开设修行道场，今天仍可寻迹。", "left"),precision:"site"},
};

const tang = {id:"tang",name:"唐",color:"#925b3c"};
const japan = {id:"japan",name:"日本 · 奈良时代",color:"#355b6c"};
const shore = {id:"port",name:"沿海已知节点",color:"#246b6a"};
const region = [107.1,17.3,140.4,39.35];
const lowerRiver = [114.9,28.1,125.15,35.4];
const southCoast = [108.15,17.36,126.3,33.9];
const islandChain = [117.8,24.2,137.65,38.35];
const japanWest = [126.75,29.12,138.4,37.2];
const nara = [135.61,34.48,136.0,34.93];
const historical = {
  replaceTerritories:true,territories:{},principal:"tang",region,
  locatorOverview:"扬州 · 东海 · 日本奈良",
  references:[
    {place:"tang",name:"唐",coords:[113.3,31.1],shape:{id:"Tang Dynasty",year:754},color:"#af7854"},
    {place:"japan",name:"日本",coords:[133.4,35.5],shape:{id:"Nara Japan",year:754,neighbor:true},color:"#6998a0"},
  ],
};
const frame = {
  map:"tang-before-rebellion",mapLayout:"jianzhen",physical_map:true,
  contextMap:historical,initialTerritories:["tang","japan"],factions:[tang,japan],
  characterArt:jianzhenCharacterArt,prioritizeCityLabels:true,
  caption:"754年疆域概形 · 海陆连线只示方向",
};
const camera = (id,bounds,start) => ({id:jianzhenId+"-"+id,bounds,start});
const pin = (cue,place,owner,label) => ({type:"city-control",cue,place,owner,label});
const move = (cue,path,label,tone,traveler,options={}) =>
  ({...arrow(cue,path,label,tone,traveler,options.until),compact:true,priorityLabel:true,travelMs:options.duration ?? 3350,
    ...(traveler==="boat" && {travelerCount:1,water:true}),
    ...(options.directionOnly && {type:"bearing"})});
const sea = (cue,path,label,options={}) => move(cue,path,label,"crossing","boat",options);
const look = (cue,view,guidance) => ({...callout(cue,guidance),view});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const item = (name,symbol,role) => ({name,symbol,role});
const clear = cue => ({type:"focus-clear",cue});
const monk = (cue,place,name,role,detail,until) => character(cue,place,name,role,detail,until);

export function jianzhenEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("invitation",region,[127.4,31.3,1.05]),
      when:"742年 · 扬州受请",area:"唐朝扬州 · 东海 · 日本奈良",
      heading:"两位从日本来的人，在扬州找一位能授戒的老师",
      opening:"沿用上篇最后的扬州。先认长江口和海对岸，再推近大明寺。",
      sites:["yangzhou","heijo"],quote,
      spoken:[
        say("接着上篇，镜头停在七百四十二年的扬州。扬州在唐朝长江下游，往东是出海口。再越过大海，就是奈良时代的日本。","context"),
        say("日本已有佛教，朝廷想把僧人受戒的规矩定下来。荣叡和普照是随使团来唐求学的日本僧人。他们辗转到扬州大明寺，请讲戒律有名的鉴真找人赴日传戒。"),
        say("弟子祥彦担心渡海太险。《东征传》里，鉴真这样回答。"),
        say(quote.text,"quote"),
        say("祥彦随即说愿意同行。鉴真之外，还有人为这次赴约造船、备粮、准备经卷。","resolution"),
      ],
      actions:[
        pin("扬州在唐朝长江下游","yangzhou","tang","扬州 · 长江下游"),
        pin("奈良时代的日本","heijo","japan","奈良 · 平城京一带"),
        look("荣叡和普照是随使团",[119.7,32.5,2.35],"推近扬州。荣叡、普照与鉴真在这里见面。"),
        {...monk("荣叡和普照是随使团","yangzhou","荣叡","student","日本留学僧","弟子祥彦"),slot:"invitee-rong-rui"},
        {...monk("普照是随使团","yangzhou","普照","courier","同来请授戒师","弟子祥彦"),slot:"invitee-pu-zhao"},
        monk("请讲戒律有名","yangzhou","鉴真","teacher","在大明寺讲律","鉴真之外"),
        monk("弟子祥彦担心","yangzhou","祥彦","disciple","担心渡海太险","鉴真这样回答"),
        original(quote,"祥彦随即说"),
      ],sources:[travelogue,kyoto,naraTimeline,atlas],
    },
    {
      ...frame,phase:"context",regionalCamera:camera("first-ships",lowerRiver,[121.23,31.47,1.15]),
      when:"743年 · 第一次、第二次",area:"扬州 · 长江口 · 明州",
      heading:"第一次船还没出海，第二次真遇上了风浪",
      opening:"第一回只标停在扬州的准备。第二回的虚线只连遇险和获救的地方。",
      sites:["yangzhou","estuary","mingzhou"],factions:[tang,shore],
      storyStrip:{kind:"record",title:"两次受阻，停在不同的地方",topFirst:true,steps:[
        item("第一次","letter","筹船遭告发"),item("第二次","boat","风浪破船"),item("有人来救","grain","送来水米"),
      ]},
      spoken:[
        say("第一次，他们在扬州造船备粮。僧人如海被劝留下，转头告发同伴勾结海盗。官府搜查寺院，普照、荣叡被拘。虽没查实勾结海盗，官府也不许出海。","context"),
        say("第二次另买了船，请了船工。船沿长江东下，先在传记所称的狼沟浦碰上大风，修了船，到了浙东一带又搁浅破损。海上的具体航路和旧港位置都画不准。"),
        say("同行者一度没有水米。传记记有送水送米的人前来相救，明州官府随后把一行安置在阿育王寺。","resolution"),
      ],
      actions:[
        pin("在扬州造船备粮","yangzhou","tang","扬州 · 第一次未出海"),
        strip("转头告发同伴勾结海盗",0,"官府拘人并阻止出海。地图没有画第一回的航线。"),
        sea("船沿长江东下",["yangzhou","estuary"],"向东 · 长江口一带遇险",{until:"同行者一度没有水米"}),
        strip("碰上大风",1,"第二次已出发。传记记下两处破船，古港确址未详。"),
        pin("狼沟浦碰上大风","estuary","port","狼沟浦 · 长江口约位"),
        move("送水送米的人",["estuary","mingzhou"],"向南 · 获救后到明州","envoy",null,{directionOnly:true}),
        strip("送水送米的人",2,"获救后由明州官府安置，史书未详送水者姓名。"),
        pin("安置在阿育王寺","mingzhou","tang","明州 · 阿育王寺暂住"),
      ],sources:[travelogue,naraTimeline,ayuwang],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("stopped-on-land",[115.9,25.0,125.6,33.6],[120.7,28.7,1.2]),
      when:"744年前后 · 第三次、第四次",area:"明州 · 越州 · 黄岩 · 福州",
      heading:"海路还没开始，人又被官府拦下",
      opening:"区分荣叡在越州被拘、鉴真在黄岩被追回，以及福州的备船计划。",
      sites:["mingzhou","yuezhou","huangyan","fuzhou"],
      spoken:[
        say("第三次还在浙东筹划。有人向越州官府说，荣叡要带鉴真去日本。荣叡被拘走，中途获释，渡海的事又停下来。","context"),
        say("第四次，鉴真派弟子法进等先往福州买船，自己从明州向南走，经过天台一带。扬州弟子灵祐怕老师死在海上，请官府把人留下。"),
        say("鉴真一行走到黄岩一带就被追回，没能跟备船的人会合。福州是原来打算去的地方。","resolution"),
      ],
      actions:[
        pin("越州官府","yuezhou","tang","越州 · 第三次筹航受阻"),
        monk("荣叡被拘走","yuezhou","荣叡","student","被拘 · 后来获释","第四次"),
        move("法进等先往福州买船",["mingzhou","fuzhou"],"先向南 · 法进等赴福州备船","envoy","party"),
        pin("先往福州买船","fuzhou","tang","福州 · 法进先去备船"),
        move("自己从明州向南走",["mingzhou","huangyan"],"鉴真南行 · 路至黄岩","civilian","party","走到黄岩一带就被追回"),
        pin("走到黄岩一带就被追回","huangyan","tang","黄岩 · 第四次被追回"),
        monk("走到黄岩一带就被追回","huangyan","鉴真","teacher","没走到福州"),
      ],sources:[travelogue,naraTimeline],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("hainan-drift",southCoast,[117.7,25.06,.95]),
      when:"748年 · 第五次遇风漂流",area:"扬州 · 东海 · 海南振州",
      heading:"本来要向东，船却一路漂到了海南",
      opening:"蓝线示出海，海中的短箭头只示南漂方向。另在海南标出他们获接应的振州。",
      sites:["yangzhou","estuary","zhenzhou"],factions:[tang,shore],
      spoken:[
        say("七百四十八年，荣叡和普照再来扬州，第五次备船东下。刚出江口就碰上风浪，辗转等风，后来在海上被大风带往南方。","context"),
        say("淡海三船写船上缺淡水，普照还分给众人一点生米。海上绕了哪里，今天不好复原。能跟着图认出的是，船最后漂到了海南岛上。"),
        say("一行后来到振州，就是今天三亚一带。当地有人带路，官员接待了他们。这趟并没有到日本。","resolution"),
      ],
      actions:[
        pin("第五次备船东下","yangzhou","tang","扬州 · 第五次出发"),
        sea("第五次备船东下",["yangzhou","estuary"],"先向东 · 长江出海",{until:"后来在海上被大风带往南方"}),
        look("后来在海上被大风带往南方",[120.1,27.8,.98],"转到海上的方向示意。接下来单独标海南后来获接应的地点。"),
        move("后来在海上被大风带往南方",["openSeaNorth","openSeaSouth"],"南漂 · 航迹不详","drift","boat",{directionOnly:true,duration:3600,until:"船最后漂到了海南岛上"}),
        focus("船上缺淡水","estuary","water","传记记船上缺水","普照给众人分生米。图标从江口出海的方向，未定位缺水水域。","ink"),
        clear("船最后漂到了海南岛上"),
        look("船最后漂到了海南岛上",[111.2,21.6,1.14],"把视线带到海南，第一处靠岸地点不设点。"),
        pin("一行后来到振州","zhenzhou","port","振州 · 今三亚一带"),
        monk("当地有人带路","zhenzhou","鉴真","teacher","到振州获接应"),
      ],sources:[travelogue,naraTimeline],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("return-and-loss",[106.7,17.3,124.6,34.6],[111.0,23.0,1.08]),
      when:"748—750年后 · 从海南北归",area:"海南 · 雷州 · 桂州 · 端州 · 韶州",
      heading:"返程有人去世，有人失明，普照仍去了明州",
      opening:"沿史书可辨的节点回到岭南，分别定位荣叡去世、普照辞别。",
      sites:["chengmai","leizhou","guilin","duanzhou","shaoguan","mingzhou"],
      spoken:[
        say("离开海南时，澄迈县令送他们上船。他们渡到雷州，后来在桂州停留，又沿桂江到了端州。荣叡在端州龙兴寺去世，没能看到鉴真赴日。","context"),
        say("到了韶州，普照辞别鉴真，往北去明州。传记随后写到鉴真失明。它记了一次治眼睛的经过，今天很难从这几句断定病因。"),
        say("先随行的祥彦也在之后的归程中去世。鉴真回到扬州，普照和思讬仍会在下一次出海时出现。","resolution"),
      ],
      actions:[
        sea("澄迈县令送他们上船",["chengmai","leizhou"],"向北 · 渡到雷州"),
        pin("他们渡到雷州","leizhou","tang","雷州 · 北返到大陆"),
        move("后来在桂州停留",["leizhou","guilin"],"向北 · 经岭南到桂州","envoy","party"),
        sea("沿桂江到了端州",["guilin","duanzhou"],"向东南 · 桂州至端州"),
        pin("荣叡在端州龙兴寺去世","duanzhou","tang","端州 · 荣叡去世"),
        monk("荣叡在端州龙兴寺去世","duanzhou","荣叡","student","病逝于端州","到了韶州"),
        pin("到了韶州","shaoguan","tang","韶州 · 普照辞别"),
        move("往北去明州",["shaoguan","mingzhou"],"向东北 · 普照去明州","envoy","party"),
        monk("鉴真回到扬州","yangzhou","鉴真","teacher","重回扬州 · 已失明"),
      ],sources:[travelogue,naraTimeline],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("departure",lowerRiver,[120.35,32.02,1.67]),
      when:"753年 · 第六次，从黄泗浦出海",area:"扬州 · 黄泗浦 · 长江口",
      heading:"第六次，有船把他从江边接到了港口",
      opening:"先沿长江下行到黄泗浦，再看鉴真和普照分别上了哪艘船。",
      sites:["yangzhou","huangsi","estuary"],
      storyStrip:{kind:"record",title:"两个人，分乘两艘船",topFirst:true,steps:[
        item("第二船","boat","鉴真、思讬"),item("第三船","boat","普照"),
      ]},
      spoken:[
        say("七百五十三年，日本遣唐使将要回国，来扬州邀请鉴真。有人备了船在江边接他，他和弟子思讬等沿长江下行，到了黄泗浦，也就是今天张家港的古港遗址一带。","context"),
        say("据《东征传》，使团一度担心官府查船，请他们先下去。后来副使大伴古麻吕把鉴真一行接上自己的第二船。"),
        say("普照从明州赶到，上了吉备真备的第三船。他们分乘两船。这一回，船上有来传戒的人，也带着《四分律》等要用的经卷。","resolution"),
      ],
      actions:[
        pin("来扬州邀请鉴真","yangzhou","tang","扬州 · 使团再来相邀"),
        sea("沿长江下行",["yangzhou","huangsi"],"向东 · 沿长江到黄泗浦"),
        pin("到了黄泗浦","huangsi","tang","黄泗浦 · 第六次起航港"),
        {...character("副使大伴古麻吕","huangsi","大伴古麻吕","official","遣唐副使 · 第二船","普照从明州赶到"),art:tangCharacterArt},
        strip("接上自己的第二船",0,"鉴真、思讬等乘大伴古麻吕的第二船。"),
        strip("吉备真备的第三船",1,"普照由明州赶到，改乘吉备真备的第三船。"),
        monk("普照从明州赶到","huangsi","普照","courier","赶来同渡 · 第三船"),
      ],sources:[travelogue,port,naraTimeline],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("ocean-crossing",islandChain,[125.34,30.54,.99]),
      when:"753—754年 · 穿过东海，抵达萨摩",area:"黄泗浦 → 冲绳 → 屋久岛 → 秋妻屋浦",
      heading:"第二船先到冲绳一带，再沿岛链向北",
      opening:"单艘船跟着鉴真的第二船。虚线连接传记所记岛屿，线条不表示当天航迹。",
      sites:["huangsi","okinawa","yaku","satsuma"],factions:[tang,japan,shore],
      spoken:[
        say("从黄泗浦出海后，先跟鉴真乘坐的第二船越过东海。《东征传》记船到阿儿奈波岛，一般认作今天的冲绳本岛。岛上停在哪个港口，图只标岛屿。","context"),
        say("第二船再向东北到了益救岛，就是今天的屋久岛。离岛又遇风雨，随后看到了山，最后在九州南端萨摩的秋妻屋浦靠岸。"),
        say("传记记的是天平胜宝五年的十二月。按西历，靠岸已经到了七百五十四年初。地图上的虚线串起这些有记载的地点，海上每一段究竟怎么走，没人能画准。","resolution"),
      ],
      actions:[
        pin("从黄泗浦出海后","huangsi","tang","黄泗浦 · 第六次出海"),
        sea("第二船越过东海",["huangsi","okinawa"],"东南跨海 · 向冲绳一带",{duration:4450}),
        pin("今天的冲绳本岛","okinawa","port","冲绳本岛 · 停泊口未详"),
        sea("再向东北到了益救岛",["okinawa","yaku"],"向东北 · 冲绳至屋久岛"),
        pin("今天的屋久岛","yaku","port","屋久岛 · 第二船经过"),
        look("离岛又遇风雨",[129.35,29.75,1.3],"从屋久岛稍稍拉近到九州南端，准备看秋妻屋浦。"),
        sea("在九州南端萨摩",["yaku","satsuma"],"向北 · 屋久岛至萨摩"),
        pin("秋妻屋浦靠岸","satsuma","japan","萨摩秋妻屋浦 · 登岸"),
        monk("秋妻屋浦靠岸","satsuma","鉴真","teacher","终于到九州"),
      ],sources:[travelogue,naraTimeline,landing,calendar,atlas],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("landward",japanWest,[131.46,33.38,1.02]),
      when:"754年 · 从萨摩到平城京",area:"秋妻屋浦 · 太宰府 · 难波 · 奈良",
      heading:"还有人接引，才走到日本的都城",
      opening:"上岸后换一段陆海行程。先向北到太宰府，再向东去难波，最后入奈良。",
      sites:["satsuma","dazaifu","naniwa","todaiji"],
      spoken:[
        say("从萨摩上岸以后，日本僧人延庆把鉴真一行领到九州北部的太宰府。大伴古麻吕向日本朝廷报告了鉴真已经到达。","context"),
        say("一行再向东到难波，也就是今天大阪一带，然后进入平城京。平城京在今奈良。接待的人把鉴真和同行者安置在东大寺。","resolution"),
      ],
      actions:[
        pin("从萨摩上岸以后","satsuma","japan","秋妻屋浦 · 萨摩登陆"),
        monk("日本僧人延庆","satsuma","延庆","student","登岸后接引","大伴古麻吕"),
        move("领到九州北部的太宰府",["satsuma","dazaifu"],"向北 · 延庆接引至太宰府","envoy","party"),
        pin("九州北部的太宰府","dazaifu","japan","太宰府 · 九州接待地"),
        move("再向东到难波",["dazaifu","naniwa"],"向东 · 太宰府至难波","crossing","boat",{directionOnly:true}),
        pin("今天大阪一带","naniwa","japan","难波 · 今大阪"),
        move("进入平城京",["naniwa","todaiji"],"向东 · 难波入平城京","envoy","party"),
        pin("安置在东大寺","todaiji","japan","奈良东大寺 · 安置"),
      ],sources:[travelogue,naraTimeline,naraMuseum],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("precepts",nara,[135.813,34.686,1.07]),
      contextMap:{...historical,labelsOnly:true},fullMapContext:{contextMap:historical},
      when:"754—759年 · 传戒及唐招提寺",area:"奈良东大寺 · 唐招提寺",
      heading:"他留下了一处戒坛，也留下后来还能学习的地方",
      opening:"地图拉近奈良。东大寺和唐招提寺各有自己的时间和用途。",
      caption:"奈良局部 · 寺院按今址定位",
      sites:["todaiji","toshodai"],factions:[japan],
      storyStrip:{kind:"record",title:"在奈良留下的两处地方",topFirst:true,steps:[
        item("东大寺","fort","754年设坛"),item("唐招提寺","book","759年开设道场"),
      ]},
      spoken:[
        say("七百五十四年，鉴真在东大寺大佛殿前设戒坛，为已经退位的圣武天皇和一批僧人等授戒。随船带来的戒律书，也能用于讲授。","context"),
        say("七百五十九年，鉴真在旧王宅开了一处学戒的道场，后来就是唐招提寺。鉴真去世后，弟子如宝等继续建设，后来寺里也建成了金堂。","resolution"),
      ],
      actions:[
        pin("在东大寺大佛殿前设戒坛","todaiji","japan","754年 · 东大寺设坛"),
        monk("在东大寺大佛殿前设戒坛","todaiji","鉴真","teacher","在奈良设坛授戒","七百五十九年"),
        strip("设戒坛",0,"东大寺在平城京东面，鉴真在大佛殿前设坛传戒。"),
        pin("后来就是唐招提寺","toshodai","japan","759年 · 唐招提寺开设道场"),
        strip("后来就是唐招提寺",1,"在原新田部亲王的宅地开设学戒道场。"),
        monk("弟子如宝等继续建设","toshodai","如宝","disciple","续建唐招提寺"),
      ],sources:[travelogue,naraMuseum,toshodai,kyoto],
    },
    {
      ...frame,phase:"aftermath",map:"today",contextMap:undefined,initialTerritories:undefined,
      regionalCamera:camera("memory",islandChain,[127.6,32.63,.98]),
      when:"763年以后 · 文字、坐像与寻迹",area:"扬州 · 黄泗浦 · 奈良",
      heading:"如今还能循着港口、寺院和那本书找回这趟海路",
      opening:"回到今天的两岸。把史书记下的航路与今天能找到的地点对起来。",
      sites:["yangzhou","huangsi","toshodai"],factions:undefined,
      caption:"今图寻迹 · 纪念地和遗址定位",
      spoken:[
        say("七百六十三年，鉴真在日本去世。一路同行的思讬后来写过他的传记。七百七十九年，淡海三船又写成《唐大和上东征传》，我们今天还能沿着那些港口和人名读下去。","memory"),
        say("现在，扬州大明寺还能寻访纪念堂，张家港还能看见黄泗浦的古港遗址，奈良唐招提寺仍收藏鉴真坐像。远来邀请的人、帮他们上船的人，也都留在这趟海路的记述里。","resolution"),
      ],
      actions:[
        monk("一路同行的思讬","toshodai","思讬","disciple","随行 · 留下记录","七百七十九年"),
        focus("淡海三船又写成","toshodai","book","779年《唐大和上东征传》","淡海三船所撰传记记录海路、同行者和在日本授戒。图标追访处，未指撰写地点。","ink"),
        clear("现在，扬州大明寺"),
        pin("现在，扬州大明寺","yangzhou","tang","扬州大明寺 · 纪念堂"),
        pin("黄泗浦的古港遗址","huangsi","port","黄泗浦 · 港口遗址"),
        pin("唐招提寺仍收藏鉴真坐像","toshodai","japan","奈良唐招提寺 · 鉴真坐像"),
      ],sources:[travelogue,cass,toshodai,naraMuseum,naraTimeline,port],
    },
  ],{eraLabel:"唐 · 天宝",shortLabels:true});
}
