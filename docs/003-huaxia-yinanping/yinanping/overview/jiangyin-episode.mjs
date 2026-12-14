import {place,words,at,until,label,focus,steer,clear,route,guide,person} from "./late-ming-frames.mjs";

export const jiangyinId = "emotion-exp-jiangyin";

const chronicle = ["韩菼《江阴城守纪》· 入城、给粮、求援及城陷","https://zh.wikisource.org/zh-hans/江陰城守紀"];
const gazetteer = ["乾隆《江阴县志》卷二十三 · 乙酉记事与事后收葬","https://www.shidianguji.com/book/HY4688/chapter/1ksjczpiyd0yj"];
const accounts = ["徐秉义《明末忠烈纪实》卷十六 · 阎应元、许用、冯厚敦","https://www.shidianguji.com/book/NGJ892411999030871153867/chapter/1lqen2jbun19m"];
const northern = ["《明史》卷二十四 · 崇祯末年北京失守","https://zh.wikisource.org/wiki/明史/卷24"];
const southern = ["《清史稿》卷二一八 · 多铎南下及攻取南京","https://www.donglishuzhai.net/chapter/12043.html"];
const archive = ["无锡档案史志资料 · 江阴守城","https://daj.wuxi.gov.cn/doc/2009/02/17/2425257.shtml"];
const worship = ["无锡党史方志资料 · 江阴悯忠寺配祭与守城记传本","https://daj.wuxi.gov.cn/doc/2017/03/06/2426727.shtml"];
const research = ["黄一农 · 江阴之役文献的记述与传承","https://ming.cnhis.ncnu.edu.tw/wp-content/uploads/2007/10/Pt33.pdf"];
const sandHill = ["江阴市地质灾害防治方案 · 华士镇砂山区位","https://www.jiangyin.gov.cn/doc/2025/09/04/1352714.shtml"];
const temple = ["江阴市文化产业发展规划 · 江阴文庙文物信息","https://www.jiangyin.gov.cn/uploadfiles/202203/11/2022031114354974263768.pdf#page=15"];
const atlas = ["中国疆域变迁 · 清入关、南京易手分镜","../geography/"];

const scene = {places:{
  beijing:place("北京",116.39,39.91),
  pass:place("山海关",119.76,40.01),
  nanjing:place("南京",118.79,32.05),
  yangzhou:place("扬州",119.42,32.40),
  guazhou:place("瓜洲 · 长江北岸",119.35,32.22),
  zhenjiang:place("镇江 · 长江南岸",119.45,32.20),
  jiangyin:place("江阴旧城",120.267,31.909),
  wenmiao:place("江阴文庙 · 明伦堂一带",120.260,31.908),
  shashan:place("砂山 · 华士镇一带",120.456,31.865),
  junshan:place("君山 · 旧城北",120.267,31.931),
  jingjiang:place("靖江 · 长江北岸",120.271,32.023),
  chongming:place("崇明一带 · 历史岛域约位",121.44,31.66),
  jiading:place("嘉定",121.25,31.39),
  zhutang:place("祝塘 · 收葬地所在镇",120.398,31.786),
}};
const capital = guide("beijing","北京","1644年先由大顺攻入，继而为清军接掌。城点的变化表示都城易手。",northern);
const nanjing = guide("nanjing","南京","北京失守后，朱由崧在这里建立弘光朝廷。1645年清军渡江，弘光政权覆亡。",southern);
const oldCity = guide("jiangyin","江阴旧城","位于长江南岸。各幕的城池图示、县城锚点与路线用来辨明方位。",gazetteer);
const school = guide("wenmiao","文庙 · 明伦堂一带","许用等人的聚集见地方记载。地图以现存文庙定位这一带。",temple);
const hill = guide("shashan","砂山","阎应元暂居县东砂山山麓。华士镇砂山范围可查，所住屋址及进城路线未详。",sandHill);
const burial = guide("zhutang","祝塘","乾隆县志记僧人印白在祝塘收葬部分遗骨。地图取所在镇的约位。",gazetteer);
const yan = person("阎应元","离任江阴典史，原籍通州","先在江阴任职，迁任广东未赴，暂居砂山。受请入城后分配守备及物资，城破被执而死。");
const chen = person("陈明遇","事发时的江阴典史","最初主持守备，派人请阎应元入城，随后一同守城，城破后死难。");
const xu = person("许用","江阴生员，在县学读书","和诸生在明伦堂聚集发议，中秋作曲。城破后也在死难者之列。");
const cheng = person("程璧","在江阴经商的徽州人","出资助饷、替城中求援。县志把他列作脱身者，韩菼所记亦说他回时城已失。");
const lower = [117.9,30.35,122.4,33.35];
const town = [120.11,31.75,120.52,32.06];
const oldTown = [120.186,31.848,120.36,31.979];
const cityView = [120.268,31.910,1.06];
const countyNote = "县城、县学与城防示意 · 不复原街巷和城墙尺寸";
const fort = caption=>({type:"stronghold",place:"jiangyin",layout:"walled-city",commander:true,caption});
const state = (state,caption,timing)=>({type:"stronghold-state",place:"jiangyin",state,caption,...timing});
const households = [
  {name:"登记",event:"记各户丁壮老弱"},
  {name:"发粮",event:"按人给米盐蔬菜"},
  {name:"发灯",event:"各户供油火"},
  {name:"轮守",event:"守门换班并巡城"},
];
const chain = (active,timing)=>({type:"person-chain",place:"jiangyin",rows:households,active,...timing});

function frame({phase,heading,when,area,lead,spoken,map="qing-south",segment=1,caption=countyNote,
  bounds=oldTown,view=cityView,mapPlaces=[oldCity],...visual}) {
  return {
    phase,scene,map,segment,heading,orientation:{when,area,eraLabel:"明清易代"},
    spoken,caption,physical_map:true,regionalCamera:{id:jiangyinId,bounds,start:view},
    mapGuide:{opening:lead,places:mapPlaces},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*240+420,1200),...visual,
  };
}

export function jiangyinEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"徐霞客的故乡还在，京师已经两次易手",
      when:"1644年 · 北京易手",area:"北京 · 山海关 · 南京",
      map:"qing-entry",segment:1,next_map:"qing-entry",nextSegment:2,
      cutCue:"随后清军从山海关入关",cutAfter:14300,
      afterCaption:"北京城点 · 由大顺转为清 · 底色为入关前参照",
      bounds:[112.7,30.0,123.63,42.73],view:[117.86,37.0,1.0],physical_map:false,
      caption:"北京城点 · 大顺 · 底色为入关前参照",
      lead:"北京在北，南京在长江下游。先看京师易手，再把镜头往南移。",
      mapPlaces:[capital,nanjing],
      spoken:[
        words("上一回，我们从江阴跟徐霞客走到鸡足山。现在把时间推到一六四四年，先回到北方。李自成带大顺军进入北京，北京的明朝政权结束了。","context"),
        words("随后清军从山海关入关，接掌北京。看同一个城点，先归大顺，后来归清。再沿地图往南，明朝宗室朱由崧在南京建立弘光朝廷。这就是当时的南明政权。","context"),
      ],
      actions:[
        focus("beijing","shun-at-beijing","fort","北京 · 大顺先进入京师","这一年北京没有只易手一次",at("李自成带大顺军进入北京",8700),"army"),
        label(["pass"]),
        route(["pass","beijing"],"march","清军自山海关西进",at("随后清军从山海关入关",14300),
          {traveler:"column",travelMs:4300}),
        focus("beijing","qing-at-beijing","fort","北京 · 清接掌京师","江南仍有弘光朝廷",at("接掌北京",16100)),
        clear(at("再沿地图往南",21900)),
        steer("把镜头往南移，从北京看到长江边的南京。",[118.19,34.51,1.0],at("再沿地图往南",21900)),
        focus("nanjing","hongguang-established","official","南京 · 南明弘光朝廷","朱由崧在南京即位",at("朱由崧在南京建立弘光朝廷",24900),"civilian"),
      ],
      sources:[northern,southern,atlas],
    }),
    frame({
      phase:"action",heading:"清军过了长江，剃发令到了江阴",
      when:"1645年 · 扬州、南京失守以后",area:"扬州 · 瓜洲 · 镇江 · 南京 · 江阴",
      segment:0,next_map:"qing-south",nextSegment:1,cutCue:"清军进了南京",cutAfter:14200,physical_map:false,
      afterCaption:"南京城点 · 弘光政权覆亡 · 淡色为前情参照",
      bounds:lower,view:[119.35,31.97,1.02],caption:"1645年 · 清与南明弘光 · 沿江进军只表方向",
      lead:"先认扬州与南京在长江哪一侧，再往下游找江阴。南京易手只表示这一地的变化。",
      mapPlaces:[nanjing,oldCity],
      spoken:[
        words("一六四五年，多铎率清军南下，先攻下长江北面的扬州。接着从瓜洲一带渡江，占领南岸的镇江。"),
        words("清军进了南京，弘光朝廷覆亡。地图再向下游移，江阴在南京东面，紧靠长江南岸。接掌县里的知县方亨在当地推行剃发令。男子被要求剃去前额的头发，改变旧的发式。"),
        words("有人不愿服从。许用是当地在县学读书的生员，和其他读书人在文庙的明伦堂聚集，提出守城。县里的典史陈明遇先承担起组织防守的差事。"),
      ],
      actions:[
        label(["yangzhou","guazhou","zhenjiang","jiangyin"]),
        focus("yangzhou","yangzhou-falls","fort","扬州 · 清军攻下北岸要城","史可法守扬州的故事可从地图主线展开",at("先攻下长江北面的扬州",5800),"army"),
        route(["yangzhou","guazhou","zhenjiang"],"march","清军从北往南渡江",at("接着从瓜洲一带渡江",9200),
          {traveler:"boat",travelMs:4200}),
        route(["zhenjiang","nanjing"],"army","取镇江后进南京",at("清军进了南京",14200),{traveler:"column"}),
        focus("nanjing","nanjing-changes","fort","南京易手 · 弘光政权覆亡","南明其他政权此后仍在外地活动",at("清军进了南京",14200),"army"),
        steer("顺长江下游向东。江阴就在长江南岸。",[120.06,31.93,1.16],at("地图再向下游移",17500)),
        route(["nanjing","jiangyin"],"envoy","由南京向东找到江阴",at("江阴在南京东面",18500),
          {traveler:"direction",...until("县里的典史陈明遇",40800)}),
        focus("jiangyin","edict-reaches-jiangyin","letter","方亨在江阴推行剃发令","一些城内外居民起来反对",at("知县方亨在当地推行剃发令",21900),"army"),
        focus("wenmiao","xu-yong-at-school","person","许用等 · 在明伦堂聚集议守","明伦堂位于县学内，取文庙一带",at("在文庙的明伦堂聚集",35000),"civilian"),
        focus("jiangyin","chen-organizes","official","陈明遇 · 开始组织城防","典史是县里负责治安等事务的低级官员",at("县里的典史陈明遇",40800),"civilian"),
      ],
      relatedStories:[{id:"city-yangzhou",label:"同年 · 扬州守城"}],
      people:[xu,chen],sources:[southern,archive,gazetteer,accounts,atlas],
    }),
    frame({
      phase:"action",heading:"陈明遇派人去砂山，阎应元带人进城",
      when:"1645年 · 围城初期至农历七月",area:"江阴旧城 · 东南砂山",
      bounds:town,view:[120.35,31.895,1.04],
      caption:"人马虚线只表方向 · 砂山取华士镇山区",
      lead:"两次方向相反。先从县城向东南请人，再从砂山返回旧城。",
      mapPlaces:[oldCity,hill,school],
      spoken:[
        words("陈明遇原是县里管治安等事务的典史。江阴渐渐被围，他派人夜里出城，往东南去砂山。要请的是前任典史阎应元。阎应元已调到广东，母亲病了，加上道路阻断，一家暂住砂山山脚。"),
        words("《江阴城守纪》说，阎应元答应回来，祝塘有人护送。到了城下，有人跟着进城，也有乡兵领了酒食遣回。家丁王进忠随阎应元入城。此后哪一仗由王进忠参加，记载没有交代。"),
        words("县里也有人出钱。住在江阴的徽州商人程璧拿出财物充作守城的用度。要守下去，先要弄清城里有哪些人，手边还有什么。"),
      ],
      actions:[
        label(["jiangyin","shashan"]),
        focus("jiangyin","chen-requests-help","letter","陈明遇遣人夜出","由城内向东南寻找旧典史",at("派人夜里出城",4100),"civilian"),
        route(["jiangyin","shashan"],"envoy","由江阴往东南 · 夜出请人",at("往东南去砂山",5300),
          {traveler:"rider",...until("阎应元答应回来",20400)}),
        focus("shashan","yan-at-shashan","house","阎应元 · 暂居砂山山麓","改任广东尚未赴职",at("要请的是前任典史阎应元",7000),"civilian"),
        clear(at("阎应元答应回来",20400)),
        route(["shashan","jiangyin"],"civilian","由砂山回江阴 · 乡人护送",at("阎应元答应回来",20400),
          {traveler:"party",travelMs:5000}),
        steer("顺着返城方向移回旧城，随行人员和守城事务在这里接上。",[120.28,31.906,1.19],at("到了城下",23700)),
        focus("jiangyin","wang-jinzhong-enters","person","王进忠 · 随阎应元入城","史书称他是随从，未细记其后作战经过",at("家丁王进忠随阎应元入城",29000),"civilian"),
        focus("jiangyin","cheng-backs-garrison","coin","程璧 · 出财物充守城用度","商人、乡兵与县吏承担的事不同",at("徽州商人程璧拿出财物",40700),"civilian"),
      ],
      people:[chen,yan,cheng,person("王进忠","随阎应元入城的人","《江阴城守纪》记他同阎应元入城，个人此后的去向未详。")],
      sources:[chronicle,gazetteer,accounts,sandHill],
    }),
    frame({
      phase:"action",heading:"守四门，也要分口粮、分灯油",
      when:"1645年 · 围城中的日常安排",area:"江阴县城",
      lead:"名单、领粮、点灯、轮守按旁白依次出现。示意图指向同一座旧城。",
      spoken:[
        words("阎应元进城后先让人登记，各户里有多少丁壮、老人和孩子。韩菼的守城记留下了分发的差事。章经世、夏维新、王华管粮草，米盐和蔬菜按人分。"),
        words("灯油火烛按户给，城墙上的守夜人也有一份。陈明遇守西门，阎应元守北门。守门分班轮换，两人还要巡各门。有人撑不住，记载说阎应元亲手给疲病的人倒汤，遇到死难者又安排收殓。"),
        words("守到中秋，许用作了曲，让会唱的人登城唱。乐声过去，城楼上的人还得接着守。"),
      ],
      actions:[
        chain(0,at("先让人登记",2500)),
        chain(1,at("米盐和蔬菜按人分",13300)),
        chain(2,at("灯油火烛按户给",16600)),
        chain(3,at("守门分班轮换",24600)),
        focus("jiangyin","care-for-defenders","bowl","疲病守军 · 有人照料","《江阴城守纪》记阎应元亲手倒汤，并收殓死者",at("亲手给疲病的人倒汤",33200),"civilian"),
        focus("jiangyin","mid-autumn-song","music","中秋 · 许用作五更曲","守城记写城里有人登楼传唱",at("许用作了曲",42400),"civilian"),
      ],
      people:[yan,chen,xu,person("章经世、夏维新、王华","城里管理粮草的人","按名册发放米盐蔬菜、灯油等。三人的逐日经历未详。")],
      sources:[chronicle,gazetteer,accounts],
    }),
    frame({
      phase:"action",heading:"城外并非没人来，江阴还是没能解围",
      when:"1645年 · 围城与几路求援",area:"江阴 · 对岸靖江 · 下游崇明",
      bounds:[119.85,31.21,121.95,32.33],view:[120.80,31.80,1.00],
      caption:"求援和接应虚线表示方向 · 崇明为岛域约位",
      lead:"先看城北对岸的靖江，再往东看下游的崇明。几路人反应不同。",
      mapPlaces:[oldCity,guide("jingjiang","靖江","《江阴城守纪》记对岸有兵渡来相助，交战失利。",chronicle),
        guide("chongming","崇明","书中记江阴赴海口方向求援，一度有人来应，未能解围。",chronicle)],
      spoken:[
        words("清军越围越紧。曾是南明将领的刘良佐已经降清，来到江阴城下劝降，城中没有答应。援兵呢？有一支兵从江对岸靖江渡过来，打了败仗，散了。"),
        words("下游崇明也有人可以求援。《江阴城守纪》记有使者到了那里，受到慰劳。后来有人前来支援，但敌军势大，很快退去了。程璧也受托到外地求兵。各路有人来过，始终没能解围。"),
      ],
      actions:[
        label(["jiangyin","jingjiang","chongming"]),
        focus("jiangyin","liu-asks-surrender","letter","刘良佐 · 到江阴城下劝降","原为南明将领，降清后参与围城",at("来到江阴城下劝降",7500),"army"),
        route(["jingjiang","jiangyin"],"supply","靖江乡兵从北岸渡江",at("从江对岸靖江渡过来",14600),
          {traveler:"boat",...until("打了败仗，散了",18200)}),
        focus("jingjiang","jingjiang-relief-fails","person","靖江援兵 · 过江后失利","有接应，未能打开包围",at("打了败仗，散了",18200),"aftermath"),
        route(["jiangyin","chongming"],"envoy","顺长江下游向东求援",at("下游崇明也有人可以求援",20000),{traveler:"letter"}),
        steer("向地图东侧找崇明一带，这一支援未能解围。",[121.02,31.77,1.08],at("下游崇明也有人可以求援",20000)),
        focus("chongming","chongming-no-relief","letter","崇明一带 · 使者求援","后来有人来应，很快退去",at("后来有人前来支援",30800),"aftermath"),
        focus("jiangyin","relief-ends","fort","江阴 · 几路援军未能解围","城内依旧要各户分粮、轮守",at("始终没能解围",44000),"army"),
        steer("镜头转回江阴县城。",[120.49,31.88,1.11],at("始终没能解围",44000)),
      ],
      people:[cheng,person("刘良佐","降清后参加围江阴的将领","城下劝降未成。"),person("各路接应的人","来自靖江及附近地区","地方记事记有接受求援、出兵、交战失利等不同经过。")],
      sources:[chronicle,gazetteer,accounts],
    }),
    frame({
      phase:"action",heading:"城墙出现缺口，街巷里仍有人抵抗",
      when:"1645年 · 农历八月下旬",area:"江阴旧城 · 东北城墙约位",
      lead:"围圈逐渐收紧。城破时只让东北一角出现缺口，再交代守城军民的结局。",
      spoken:[
        words("八月下旬，清军集中炮击江阴城东北角。守城记写到墙坏以后，城里仍有人设法修补。最后城墙出现缺口，清军进入城内，街巷里还有人抵抗。"),
        words("阎应元被俘后遇害，陈明遇、县学教官冯厚敦，还有许用，也在城破之际死难。清军入城后杀戮波及居民。韩菼说，一些幸存者藏在寺观和塔里，他还记下一名活下来的僧人，叫印月。","resolution"),
        words("死了多少人，各本记的数字差别很大。后人常说守城八十一日。接下来这句题门联，是韩菼传下来的写法。"),
        ...(quote?[words(quote.text,"quote")]:[]),
      ],
      actions:[
        fort("江阴县城 · 城防示意"),
        state("siege","围城 · 东北城墙遭炮击",at("集中炮击江阴城东北角",2900)),
        state("hold","围城 · 有人修补城墙",at("城里仍有人设法修补",9800)),
        state("ending","东北城墙失守 · 城中仍有抵抗",at("最后城墙出现缺口",13400)),
        state("ending","城破以后 · 阎应元等死难",at("阎应元被俘后遇害",21200)),
        state("ending","《江阴城守纪》留下幸存者印月",at("僧人，叫印月",41300)),
        {type:"note",text:"城破与大规模杀戮见多种记载 · 精确伤亡人数有异文",...at("各本记的数字差别很大",43500)},
        ...(quote?[{type:"float",voice:true,...at(quote.text,52000)}]:[]),
      ],
      people:[yan,chen,xu,person("冯厚敦","县学教官","《江阴县志》和《明末忠烈纪实》均记他在城破之际死难。"),
        person("印月","韩菼笔下的一名幸存僧人","《江阴城守纪》把他列在幸存者中，没有继续记他的后半生。")],
      sources:[gazetteer,chronicle,accounts,research],
    }),
    frame({
      phase:"aftermath",heading:"城破之后，还有人招回流亡者、收葬死者",
      when:"1645年以后 · 收葬、追记和祭祀",area:"江阴旧城 · 祝塘",
      bounds:[120.11,31.68,120.54,32.0],view:[120.30,31.854,1.03],
      caption:"祝塘只标收葬地所在镇 · 虚线表示方位",
      lead:"招回流亡者、安葬遗骨、把记载传下去，分别是不同人接着做的事。",
      mapPlaces:[oldCity,burial,school],
      relatedStories:[{id:"emotion-ed-jiading-1645",label:"同年 · 嘉定居民的遭遇"},
        {id:"emotion-fl-gu-yanwu",label:"同年 · 顾炎武与王氏避兵"},
        {id:"emotion-v4-dai-mingshi",label:"后来 · 戴名世与《南山集》"}],
      spoken:[
        words("《江阴县志》记城破后，新任县丞卞化龙招集流亡者，收葬城里城外的遗骸。随后，还有僧人印白把未葬的遗骨收在祝塘。这里照县志写作印白。两种记载没有交代他与印月的关系。","memory"),
        words("多年以后，江阴知县沈清世请把阎应元列进悯忠寺的祭祀。地方志和不同传本继续写这座城，里面既有守城首领，也有分粮、渡江和收葬的人。"),
        words("江阴的旧事留下了县志和守城记。换到长江下游的其他地方，有人把家里的遭际写进书信，也有人把散落的旧闻编成书。接下来再看，这些事是怎么留下来的。"),
      ],
      actions:[
        label(["jiangyin","zhutang"]),
        focus("jiangyin","bian-calls-back","house","卞化龙 · 招集流亡者","乾隆县志同时记载城内外的收葬",at("新任县丞卞化龙招集流亡者",5200),"civilian"),
        route(["jiangyin","zhutang"],"survivors","从旧城向东南 · 祝塘一带",at("僧人印白把未葬的遗骨收在祝塘",12500),
          {traveler:"direction",...until("江阴知县沈清世",24100)}),
        steer("顺着旧城东南方向找到祝塘。",[120.34,31.817,1.04],at("僧人印白把未葬的遗骨收在祝塘",12500)),
        focus("zhutang","yinbai-burial","stele","印白 · 继续收葬遗骨","乾隆县志记地点在祝塘",at("僧人印白把未葬的遗骨收在祝塘",12500),"aftermath"),
        focus("jiangyin","shen-keeps-memory","book","知县沈清世 · 续入地方祭祀","守城记与地方志继续递抄、刊印",at("江阴知县沈清世",24100),"civilian"),
      ],
      people:[person("卞化龙","城破后的江阴县丞","乾隆县志记他招集流亡者并收葬遗骸。"),
        person("印白","县志中的收葬者","县志记他后来在祝塘收葬未埋遗骨。"),
        person("沈清世","康熙年间的江阴知县","请以阎应元配享悯忠寺，留下地方祭祀的记载。")],
      sources:[gazetteer,worship,chronicle,research],
    }),
  ];
}
