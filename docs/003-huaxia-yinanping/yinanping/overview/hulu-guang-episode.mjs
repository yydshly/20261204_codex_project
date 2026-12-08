import {mulanCharacterArt,westernJinCharacterArt} from "./character-art.mjs";
import {callout,character,episode,focus,link,original,place as namedPlace,say} from "./pre-qin-episode-tools.mjs";

export const huluId = "emotion-hero-hulu-guang";
export const huluTitle = "斛律光 · 从汾水边防到邺城";

const bio = ["《北齐书》卷十七 · 斛律光、斛律羡传","https://zh.wikisource.org/wiki/北齊書/卷17#斛律光"];
const campaign = ["《资治通鉴》卷一百七十 · 571年齐周在汾北、宜阳交兵","https://zh.wikisource.org/wiki/資治通鑑/卷170"];
const court = ["《资治通鉴》卷一百七十一 · 北齐宫廷与572年斛律氏遇害","https://zh.wikisource.org/wiki/資治通鑑/卷171"];
const north = ["《资治通鉴》卷一百七十二 · 北周攻晋州与晋阳","https://zh.wikisource.org/wiki/資治通鑑/卷172"];
const yeFalls = ["《资治通鉴》卷一百七十三 · 577年周军进邺","https://zh.wikisource.org/wiki/資治通鑑/卷173"];
const atlas = ["《中国疆域变迁》576—577年分镜 · 北周、北齐与陈","../geography/index.html"];
const site = ["河北省文物考古研究院 · 邺城遗址","https://www.hbswwkg.com/2021-04/16/content_8466360.html"];
const fenSource = ["《经济地理》 · 汾河流域古村落的时空演化与形成机理","https://www.jjdl.com.cn/CN/abstract/article/1000-8462/72140"];
const huaguSource = ["《山西通志》卷十六 · 华峪城与北齐华谷","https://zh.wikisource.org/zh-hans/山西通志_(四庫全書本)/卷016"];
const northWater = ["《大清一统志》卷一百十八 · 龙门山、汾水","https://ctext.org/wiki.pl?chapter=768068&if=gb&remap=gb"];

const place = (name,...args) => ({...namedPlace(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  yellow:place("黄河 · 今河道参照",[110.51,35.80],northWater,"蓝线用现代水系参照。龙门在山西、陕西之间。","left"),
  ye:place("邺城 · 北齐都城",[114.570,36.329],site,"今河北临漳西南一带。凉风堂按邺城宫城区一带叙述，图上没有该堂的确址。","right"),
  changan:place("长安 · 北周都城",[108.94,34.26],atlas,"今西安一带，关中的政治中心。","left"),
  jiankang:place("建康 · 南陈都城",[118.79,32.04],atlas,"今南京一带。陈霸先在此建陈。","right"),
  jinyang:place("晋阳 · 北齐重镇",[112.45,37.71],north,"今山西太原晋源一带。北齐的重镇，以汾河与南面的晋州相连。","right"),
  fen:place("汾水 · 今汾河下游",[111.04,35.58],fenSource,"今河道供定位。北齐与北周交战处在汾水以北一带，不能由今河道反推战场。","right"),
  longmen:place("龙门 · 黄河渡区",[110.58,35.67],northWater,"今韩城与河津之间的黄河峡口。《通鉴》记宇文宪自龙门渡河，渡口的细部位置未载。","left"),
  huagu:place("华谷 · 汾北约位",[110.99,35.77],huaguSource,"《山西通志》把华谷联系到稷山西北华峪一带。此点表示方向，退守路线未详。","right"),
  yiyang:place("宜阳 · 洛阳以西一带",[112.00,34.48],campaign,"宜阳一带为齐周争夺区，图上标区域。这次回师所走的道路未详。","left"),
  zimo:place("紫陌 · 邺城外一带",[114.57,36.49],campaign,"《通鉴》记齐军将至紫陌时扎营。图示邺城外一带，营地未详。","left"),
  youzhou:place("幽州 · 北齐北部边镇",[116.35,39.87],bio,"取今北京城西南一带为参照。斛律羡任幽州刺史，守的是北面通往草原的边境。","left"),
  jinzhou:place("晋州 · 平阳一带",[111.51,36.08],north,"取今山西临汾一带。北周攻下晋州后沿汾水一带北上晋阳。","left"),
  shouyang:place("寿阳 · 淮河岸边",[116.79,32.58],court,"今安徽寿县一带。573年陈军攻下此地。","right"),
  westBank:{coords:[110.39,35.60],precision:"region"},
};
const qi = {id:"northern-qi",name:"北齐",color:"#73472f"};
const zhou = {id:"northern-zhou",name:"北周",color:"#3e517b"};
const chen = {id:"chen",name:"南陈",color:"#235b55"};
const wide = [102.5,27.9,123,43.2];
const frontier = [108.9,34.43,113.8,37.45];
const backToYe = [110.8,33.8,116.55,38.15];
const aroundYe = [112.9,35.42,116.35,37.7];
const family = [110.7,34.7,119.8,41.1];
const frame = {
  map:"northern-zhou-qi",segment:0,mapLayout:"hulu-guang",prioritizeCityLabels:true,
  factions:[qi,zhou,chen],characterArt:westernJinCharacterArt,eraLabel:"北齐 · 北周 · 南陈",
  caption:"以576年疆域辨方位 · 战时控制看据点",
};
const camera = (id,bounds,start)=>({id:huluId+"-"+id,bounds,start});
const city = (cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const view = (cue,position,guidance)=>({...callout(cue,guidance),view:position});
const river = (cue,place,name,bounds)=>({type:"river-feature",cue,place,river:name,bounds,tone:"river"});
const bearing = (cue,path,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,
  travelMs:3600,approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const clear = cue=>({type:"focus-clear",cue});
const storyStrip = (cue,step,note)=>({type:"story-strip",cue,step,note});

export function huluEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("three-courts",wide,[112.4,35.9,.96]),
      when:"550—570年 · 北齐、北周与南陈",area:"邺城 · 长安 · 建康",
      heading:"北方分成两家，斛律光守着北齐的西面",
      sites:["ye","changan","jiankang","jinyang","fen"],
      opening:"先认三座都城。北周从关中向东走，北齐军就要守住黄河以东的通道。",
      spoken:[
        say("上一回讲到，高洋在五百五十年建立北齐。看地图，北齐的都城邺，在今天河北临漳西南。从邺往西，关中的长安是北周都城。五百五十七年，北周接替西魏。同年，陈霸先在长江下游的建康建立陈。","context"),
        say("今天这位将领叫斛律光，字明月。他的家族出自朔州敕勒部，父亲斛律金跟随高欢打过多年仗。斛律光成了北齐领兵的大将。","context"),
        say("从晋阳顺着汾水往南，就到两国争夺的一带。底色用后来的五百七十六年疆域辨认三国，接下来几座城归谁，要看当时的战事。","resolution"),
      ],
      actions:[
        city("北齐的都城邺","ye","northern-qi","邺城 · 北齐都城"),
        city("关中的长安","changan","northern-zhou","长安 · 北周都城"),
        city("在长江下游的建康","jiankang","chen","建康 · 南陈都城"),
        character("今天这位将领叫斛律光","ye","斛律光","officer","字明月 · 北齐将领","从晋阳顺着汾水往南"),
        city("从晋阳顺着汾水往南","jinyang","northern-qi","晋阳 · 北齐重镇"),
        river("从晋阳顺着汾水往南","fen","Fen",[110.38,35.48,112.75,37.75]),
        view("从晋阳顺着汾水往南",[111.35,36.18,1.35],"汾水下游在今山西西南。下一幕沿河看龙门与华谷。"),
      ],
      sources:[bio,atlas,site,fenSource],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("fen-front",frontier,[110.97,35.82,1.2]),
      caption:"底色为576年 · 571年进退看路线和城寨",
      when:"570年冬—571年春 · 争汾水下游",area:"黄河 · 龙门 · 汾北 · 华谷",
      heading:"汾水北岸添了城寨，周军又从龙门打过来",
      sites:["longmen","fen","huagu"],
      opening:"蓝线是今汾河，河津附近向西接黄河。按史书标进退方向和据点。",
      spoken:[
        say("五百七十年冬，斛律光在汾水一带筑华谷、龙门两城。次年开春，他又率军修了十三处城寨。《北齐书》也记了筑墙的苦处：他督工严，动用鞭打。","context"),
        say("北周将领韦孝宽带兵来逼近城寨，斛律光在汾水北面把周军打退。到了三月，北周换一路来攻，宇文宪从西面的龙门一带渡过黄河。"),
        say("斛律光向东退保华谷。周军攻下五座新筑的城寨。《通鉴》记了这次进退，没列出这五座城的确切位置。","resolution"),
      ],
      actions:[
        river("在汾水一带筑华谷","yellow","Huang",[110.28,35.42,110.84,36.00]),
        river("在汾水一带筑华谷","fen","Fen",[110.36,35.42,112.85,36.31]),
        city("筑华谷、龙门两城","huagu","northern-qi","华谷 · 齐军筑城"),
        city("筑华谷、龙门两城","longmen","northern-qi","龙门 · 渡区"),
        focus("又率军修了十三处城寨","fen","fort","汾北筑寨","十三处城戍为史书记数，图示汾北范围。","ink"),
        character("斛律光在汾水北面","huagu","斛律光","officer","齐军在汾北迎击","宇文宪从西面的龙门"),
        clear("宇文宪从西面的龙门"),
        bearing("宇文宪从西面的龙门",["westBank","longmen"],"周军 · 向东渡黄河","march","column","向东退保华谷"),
        character("宇文宪从西面的龙门","longmen","宇文宪","prince","北周渡河来攻","向东退保华谷"),
        bearing("向东退保华谷",["longmen","huagu"],"齐军 · 向东退守华谷","custody","column"),
        city("向东退保华谷","huagu","northern-qi","华谷 · 齐军退守"),
        character("向东退保华谷","huagu","斛律光","officer","北齐退保华谷"),
        view("周军攻下五座新筑的城寨",[110.86,35.77,1.59],"周取新筑五寨。史书未列五寨的确址，地图只标龙门与华谷。"),
      ],
      sources:[bio,campaign,fenSource,huaguSource,northWater],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("soldiers-wait",backToYe,[113.24,35.54,1.04]),
      when:"571年 · 宜阳回师到邺城外",area:"宜阳 · 紫陌 · 邺城",
      heading:"军士等朝廷慰劳，高纬却听说军队快到城下了",
      sites:["yiyang","zimo","ye"],
      opening:"从洛阳以西往东北看回军方向。紫陌只标邺城外一带。",
      spoken:[
        say("同年，北周又围住洛阳以西的宜阳。斛律光赶去迎战，夺了周军的四处戍堡，随后带兵往东北返回邺城。朝廷命他没进城就先遣散军队。","context"),
        say("斛律光说，军中有人立了功，还没领到朝廷的慰劳。他上表请派人来。军队快到邺城外的紫陌，就在那里扎营等待。"),
        say("高纬听说军营已经靠近都城，很不安。他先召斛律光入见，随后宣布慰劳，军士才散去。斛律光升为左丞相。等在城外这件事，第二年又被人提了起来。","resolution"),
      ],
      actions:[
        city("洛阳以西的宜阳","yiyang","northern-qi","宜阳 · 齐军解围"),
        bearing("往东北返回邺城",["yiyang","zimo"],"齐军 · 从宜阳向东北回邺","march","column","军队快到邺城外的紫陌"),
        view("他上表请派人来",[114.42,36.48,1.36],"在邺城外的紫陌一带扎营，回师军士等朝廷来人。"),
        city("军队快到邺城外的紫陌","zimo","northern-qi","紫陌一带 · 军士扎营待使"),
        {...character("军队快到邺城外的紫陌","zimo","回师军士","soldier","留在城外等朝廷慰劳","军士才散去"),art:mulanCharacterArt},
        view("高纬听说军营已经靠近",[114.42,36.38,1.54],"一边是等慰劳的回师军士，另一边是城里听到消息的高纬。"),
        city("高纬听说军营已经靠近","ye","northern-qi","邺城 · 高纬召见"),
        character("高纬听说军营已经靠近","ye","高纬","emperor","北齐皇帝"),
        city("军士才散去","zimo","northern-qi","紫陌一带 · 慰劳后散兵"),
      ],
      sources:[bio,campaign,site],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("rumors-and-report",backToYe,[113.35,36.1,1.06]),
      when:"572年 · 从童谣到密奏",area:"齐周边地 · 晋阳 · 邺城",
      heading:"童谣把他的名字藏在里面，密奏再把等候说成谋反",
      sites:["fen","jinyang","ye"],
      opening:"按《北齐书》《资治通鉴》讲童谣、旧怨与密奏。图示传播方向，传谣道路未载。",
      caption:"史书记载 · 密奏是指控",
      storyStrip:{kind:"record",title:"童谣怎样进了宫",steps:[
        {name:"齐周边地",symbol:"letter",role:"传入邺城"},
        {name:"邺城街头",symbol:"book",role:"祖珽续谣"},
        {name:"北齐宫中",symbol:"tablet",role:"密奏指控"},
      ]},
      spoken:[
        say("《北齐书》记，北周将领韦孝宽让人把童谣传入邺城。歌里唱，百升飞上天，明月照长安。一斛正是百升，明月又是他的字。祖珽添上新句，让孩子在路上唱。","context"),
        say("朝里也有旧怨。宠臣穆提婆求娶斛律光的女儿没成。高纬要把晋阳种粮养马的田赐给穆提婆，斛律光也当面反对。"),
        say("高纬起初没有动手。直到封士让上密奏，把紫陌等候慰劳说成带兵逼近都城、意图谋反，高纬才信了这番指控。留存下来的史料无法证实斛律光有谋反计划。","resolution"),
      ],
      actions:[
        bearing("把童谣传入邺城",["fen","ye"],"童谣 · 由边地传入邺城","envoy",undefined,"祖珽添上新句"),
        storyStrip("把童谣传入邺城",0,"引语见《北齐书》斛律光传。"),
        storyStrip("祖珽添上新句",1,"祖珽让小儿在道路上传唱。"),
        character("祖珽添上新句","ye","祖珽","elder","北齐重臣 · 续写童谣","高纬起初没有动手"),
        city("把晋阳种粮养马的田","jinyang","northern-qi","晋阳 · 种粮养马的田"),
        character("高纬起初没有动手","ye","高纬","emperor","北齐皇帝"),
        storyStrip("封士让上密奏",2,"把前一年的回军解释为谋反。"),
        focus("留存下来的史料无法证实","ye","letter","密奏中的说法","军士等待慰劳见前一年记载。现存史料无法证实谋反指控。","ink"),
      ],
      sources:[bio,campaign,court],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("palace-summons",aroundYe,[114.52,36.38,1.04]),
      when:"572年 · 邺城凉风堂",area:"邺城 · 北齐宫城",
      heading:"宫里送来一匹马，斛律光进宫谢恩",
      caption:"邺城遗址定位 · 凉风堂确址未详",
      sites:["ye"],
      opening:"这是第二年在邺城的召见。宫城按遗址一带定位。",
      spoken:[
        say("五百七十二年，高纬怕直接召见，斛律光会起疑，就按祖珽的主意送去一匹马，请他第二天一同去东山。斛律光进宫谢恩，在凉风堂被杀。","context"),
        say("朝廷下诏，说他谋反，起初说不再追究家人，随后还是派使者去抓人。边防上的另一名将领，他的弟弟斛律羡，正在北边的幽州。","resolution"),
      ],
      actions:[
        city("高纬怕直接召见","ye","northern-qi","邺城 · 北齐宫城"),
        character("高纬怕直接召见","ye","高纬","emperor","遣使赐马","斛律光进宫谢恩"),
        focus("送去一匹马","ye","rider","赐马召见","使者传话，约第二天同游东山。","ink"),
        clear("斛律光进宫谢恩"),
        character("斛律光进宫谢恩","ye","斛律光","officer","到凉风堂遇害","朝廷下诏"),
        city("在凉风堂被杀","ye","northern-qi","邺城 · 斛律光遇害"),
        focus("朝廷下诏","ye","tablet","诏书定罪","朝廷宣布谋反，又追捕家属。","ink"),
      ],
      sources:[bio,court,site],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("family-and-youzhou",family,[115.3,37.96,1.04]),
      when:"572年 · 家属与两处边防",area:"邺城 · 幽州",
      heading:"朝廷的诏令到了幽州，守城的斛律羡也没能留下",
      sites:["ye","youzhou"],
      opening:"从邺城沿诏使的方向北看幽州，图线不追定驿道。",
      spoken:[
        say("从邺往北看，幽州在今天北京一带。斛律羡镇守北境，修防线，也引水灌田、储备军粮。朝廷的使者赶到城门，守门人见来人衣内有甲，劝他关门。他还是出去见使者，被拘捕杀害，五个儿子也遇害。幽州改由独孤永业接手。","context"),
        say("回看邺城。斛律光的女儿是高纬的皇后，父亲遇害后被废。儿子武都在任所被杀，世雄、恒伽也遇害。《北齐书》还记，年幼的斛律钟获免。史书留下了这几个名字，跟他守汾水的普通军士此后怎样，多数没有记载。","resolution"),
      ],
      actions:[
        character("斛律羡镇守北境","youzhou","斛律羡","officer","守幽州 · 修防、储粮","五个儿子也遇害"),
        city("斛律羡镇守北境","youzhou","northern-qi","幽州 · 北齐北境"),
        bearing("朝廷的使者赶到城门",["ye","youzhou"],"朝廷使者 · 从邺往幽州","envoy","rider","幽州改由独孤永业接手"),
        city("五个儿子也遇害","youzhou","northern-qi","幽州 · 斛律羡父子遇害"),
        city("幽州改由独孤永业接手","youzhou","northern-qi","幽州 · 独孤永业接防"),
        character("幽州改由独孤永业接手","youzhou","独孤永业","officer","接手幽州防务","回看邺城"),
        view("回看邺城",[114.92,37.07,1.19],"斛律家人在不同任所受到追捕。地图只标邺城与幽州两处。"),
        city("斛律光的女儿是高纬的皇后","ye","northern-qi","邺城 · 斛律氏被废"),
        {...character("斛律光的女儿是高纬的皇后","ye","斛律氏","weaver","高纬皇后 · 后被废","年幼的斛律钟获免"),art:mulanCharacterArt},
        character("年幼的斛律钟获免","ye","斛律钟","child","《北齐书》记年幼获免"),
      ],
      sources:[bio,court,site],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("qi-border-falls",wide,[113.55,35.24,1.02]),
      next_map:"northern-zhou-qi",nextSegment:1,cutCue:"周军又攻入邺城",
      when:"573—577年 · 北齐两面受敌",area:"寿阳 · 晋州 · 晋阳 · 邺城",
      heading:"北齐失了一位边将，几场大战之后也丢了邺城",
      caption:"576年疆域参照 · 寿阳按573年易手标记",
      afterCaption:"577年 · 北齐并入北周，南陈仍在",
      sites:["shouyang","jinzhou","jinyang","ye","jiankang"],
      opening:"从南面的淮河看寿阳，再沿汾水北上。周军到邺时，北方底图随之换色。",
      spoken:[
        say("《北齐书》记，周武帝听说斛律光死了，下令大赦。北齐的边防还在打。五百七十三年，南陈将领吴明彻北上，打下淮河岸边的寿阳。","context"),
        say("五百七十六年冬，北周从西边先打下晋州，再沿汾水一带攻取晋阳。五百七十七年，周军又攻入邺城，北齐灭亡。南面的陈还在。"),
        say("周武帝到了邺城，给斛律光追赠官爵。《北齐书》记下他指着诏书说的一句话。","memory"),
        say(quote.text,"quote"),
        say("汾水一带还有一位和北周作战的北齐将领。接下来把时间拨回去，看看兰陵王高长恭。","resolution"),
      ],
      actions:[
        character("周武帝听说斛律光死了","changan","宇文邕","emperor","周武帝 · 闻讯大赦","南陈将领吴明彻北上"),
        bearing("南陈将领吴明彻北上",["jiankang","shouyang"],"陈军 · 自江南北攻淮南","march","column","北周从西边先打下晋州"),
        city("打下淮河岸边的寿阳","shouyang","chen","寿阳 · 南陈攻取"),
        bearing("北周从西边先打下晋州",["changan","jinzhou"],"周军 · 自关中东攻晋州","march","column","再沿汾水一带攻取晋阳"),
        city("北周从西边先打下晋州","jinzhou","northern-zhou","晋州 · 北周攻取"),
        bearing("再沿汾水一带攻取晋阳",["jinzhou","jinyang"],"周军 · 沿汾水北上晋阳","march","column","周军又攻入邺城"),
        city("再沿汾水一带攻取晋阳","jinyang","northern-zhou","晋阳 · 北周攻取"),
        bearing("周军又攻入邺城",["jinyang","ye"],"周军 · 兵至邺城（方向示意）","march","column","周武帝到了邺城"),
        {type:"faction-focus",cue:"周军又攻入邺城",parties:["northern-zhou","chen"]},
        city("周军又攻入邺城","ye","northern-zhou","邺城 · 北周入城"),
        city("南面的陈还在","jiankang","chen","建康 · 南陈仍在"),
        character("周武帝到了邺城","ye","宇文邕","emperor","入邺后追赠斛律光","汾水一带还有一位"),
        original(quote,"汾水一带还有一位"),
      ],
      next:link("emotion-exp-gao-changgong","兰陵王高长恭"),
      sources:[bio,court,north,yeFalls,atlas],
    },
  ],{shortLabels:true});
}
