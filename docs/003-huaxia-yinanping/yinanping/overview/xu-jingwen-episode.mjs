import {atlas,place,words,at,until,label,focus,steer,clear,route,guide,person,lateMingFrames} from "./late-ming-frames.mjs";

export const xuJingwenId = "emotion-ming-xu-jingwen";
const chu = ["《徐霞客游记》· 楚游日记，新塘遇盗与渡舟相助","https://photoapps.yd.chaoxing.com/MobileApp/GDSL/pdf/gddj/1316436.pdf#page=67"];
const departure = ["江阴市徐霞客研究会 · 湘江遇盗与新塘泊舟","https://cnxxk.com.cn/list_16/173.html"];
const xiang = ["衡南县政府资料 · 新塘铺湘江河段","https://www.hengnan.gov.cn/DFS/file/2025/10/17/20251017085505874akp3el.pdf#page=62"];
const nanningDiary = ["《徐霞客游记》卷四下 · 自南宁继续西行","https://www.shidianguji.com/book/SK1098/chapter/1l2mof5unqcdv"];
const nanningStudy = ["广西日报 · 徐霞客在南宁，取回静闻遗骨","https://culture.gxnews.com.cn/staticpages/20160126/newgx56a6f07e-14341031-1.shtml"];
const yunnan = ["《徐霞客游记》四库全书本卷八上 · 入鸡足山与悉檀寺","https://zh.wikisource.org/wiki/徐霞客遊記_(四庫全書本)/卷08上"];
const burial = ["宾川县融媒体中心 · 鸡足山静闻墓塔与墓记","https://www.bcrmtzx.com/folder50/folder57/2023-08-17/enzZ2OLPDNQLpdSR.html"];
const record = ["《徐霞客游记》卷十三 · 唐元鹤与《瘗骨记》","https://www.shidianguji.com/zh/book/NGJ892411999011061119035/chapter/1luzf04qc7fv3"];
const city = guide("jiangyin","江阴","徐霞客是江阴人。由长江南岸的故乡转向西南。",departure);
const crossing = guide("xintang","湘江新塘一带","日记记三人从衡州南下时在新塘泊舟。只定位到衡阳以南的江段，船位和渡口不详。",chu);
const nanning = guide("nanning","南宁旧城一带","静闻留居崇善寺并在此病逝。地图落在旧城区域，寺址精确坐标未详。",nanningStudy);
const mountain = guide("jizu","宾川鸡足山","静闻遗骨送到鸡足山。悉檀寺、文笔山的行动共用山区约位。",burial);
const scene = {places:{
  suzhou:place("苏州",120.62,31.31),
  jiangyin:place("江阴",120.28,31.90),
  hengzhou:place("衡州 · 今湖南衡阳",112.61,26.90),
  xintang:place("新塘 · 湘江河段约位",112.64,26.79),
  nanning:place("南宁旧城一带",108.32,22.82),
  kunming:place("云南府 · 今昆明",102.71,25.05),
  jizu:place("宾川鸡足山 · 云南",100.378,25.958),
  ming1636:place("",110.9,31.0),
  qing1636:place("",124.4,43.2),
  joseon1636:place("",127.3,37.1),
  beijing:place("北京",116.40,39.92),
  nanjing:place("南京",118.79,32.04),
}};
const frame=lateMingFrames(xuJingwenId,scene,true);
const east = [109.4,25.2,122.0,33.65];
const west = [98.9,21.25,110.65,27.48];
const xiake = person("徐霞客","江阴人，写旅行日记","与静闻、顾仆同行。静闻病逝后，带他的遗骨和经卷去鸡足山。");
const jingwen = person("静闻","与徐霞客结伴远行的僧人","想把亲手抄写的经卷送到鸡足山。湘江遇险时帮旅伴脱困，后病逝于南宁。");
const attendant = person("顾仆","同行仆役","帮着收拾行李、搭船。遇盗后和徐霞客同在一岸，穿上徐分给他的裤子。");
const helper = person("戴姓舟客、渡舟乡人","湘江河段伸出援手的人","戴姓舟客给了一件里衣、一条裤子。对岸的当地人划船把徐霞客渡过去。");
const ai = person("艾行可","一起泊舟的旅客","事后同伴托当地人沿江寻觅。《楚游日记》记到当天归衡州问讯时，仍没有消息。");

export function xuJingwenEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"从苏州到江阴，跟着三个人往西南走",
      when:"崇祯年间 · 1637年前后",area:"苏州 · 江阴 · 湖南衡州",
      bounds:east,view:[117.5,30.19,1.02],regionalTerritories:true,
      caption:"晚明疆域取时期样本 · 长线只连旅程节点",
      lead:"北面是江阴，随后向西南转入湘江一带。第一段连线只交代这趟远行的方向。",
      mapPlaces:[city,crossing],
      spoken:[
        words("先在江南找到苏州，再向西北看长江边的江阴。明末，徐霞客从这一带出发远游西南。他一路看山和河，把见闻记在日记里。","context"),
        words("同行的有僧人静闻，还有帮着料理行李的顾仆。静闻想去云南鸡足山，送去自己抄写的经卷。要往西南走，他们时而走山路，时而在水边找船。"),
        words("镜头向西南移。来到湖南衡州以后，三人沿湘江南下。崇祯十年，他们曾在一个叫新塘的地方泊船。这一夜，路上的事变了。"),
      ],
      actions:[
        label(["suzhou","jiangyin"]),
        route(["suzhou","jiangyin"],"civilian","江南地望 · 苏州向西北看江阴",at("再向西北看长江边的江阴",3800),{traveler:"direction"}),
        focus("jiangyin","xu-sets-off","book","江阴 · 徐霞客的故乡","静闻与顾仆同行往西南",at("徐霞客从这一带出发",7000),"civilian"),
        route(["jiangyin","hengzhou"],"civilian","江南往湖南 · 行程节点",at("要往西南走",22400),{traveler:"party",travelMs:5800}),
        steer("从江阴向西南看衡州。鸡足山在更西面，之后再到。",[114.12,28.6,1.06],at("镜头向西南移",29500)),
        label(["hengzhou","xintang"]),
        route(["hengzhou","xintang"],"pan-huai","自衡州沿湘江向南",at("三人沿湘江南下",34400),{traveler:"boat"}),
        focus("xintang","xintang-mooring","boat","湘江新塘 · 船停在这里","泊舟处只取河段约位",at("叫新塘的地方泊船",38300)),
      ],
      people:[xiake,jingwen,attendant],sources:[chu,departure,burial,atlas],
    }),
    frame({
      phase:"action",heading:"浪里找同伴，岸上有人递过衣裳",
      when:"1637年 · 湘江遇盗后的次日",area:"衡州以南 · 湘江新塘一带",
      bounds:[112.18,26.42,113.05,27.14],view:[112.63,26.83,1.11],
      caption:"湘江新塘为河段约位 · 不标船只、岸边个人的精确位置",
      lead:"把镜头停在湘江。衣物、渡船和粥碗按日记写到的动作依次出现。",
      mapPlaces:[crossing],
      spoken:[
        words("夜里有盗贼登船，离开时纵火。乘船的人一度失散。天快亮时，徐霞客和顾仆已到了同一岸，还不知道静闻有没有活下来。"),
        words("邻船一位姓戴的旅客，拿出一件里衣、一条单裤。顾仆也没衣服，徐霞客把裤子给了他。隔江听见静闻的回应后，有当地人划船过来，把徐霞客接到对岸。"),
        words("静闻抢出几件衣被，见徐霞客冷，又脱下自己的衣服给他穿。他从水里找回小锅和湿米，把粥先给遇难的人吃，自己最后才吃。"),
        words("有人还是没有回来。艾行可的同伴和仆人托当地人沿江找他。当天回到衡州再问，日记里仍写没有消息。后来怎样，这段记载没有交代。","resolution"),
      ],
      actions:[
        label(["hengzhou","xintang"]),
        focus("xintang","boat-burned","boat","船遭劫起火，旅客一度失散","静闻和徐霞客分在两岸",at("离开时纵火",1700),"army"),
        focus("xintang","dai-clothes","garment","戴姓舟客递来衣裤","徐霞客分给顾仆一条裤子",at("拿出一件里衣、一条单裤",14000),"civilian"),
        focus("xintang","locals-ferry","oar","乡人划船把徐霞客渡过江","具体渡口未详",at("有当地人划船过来",21100),"civilian"),
        focus("xintang","jingwen-coat","garment","静闻脱衣给同伴御寒","此前已从船上抢出衣被",at("脱下自己的衣服给他穿",27100),"civilian"),
        focus("xintang","jingwen-porridge","bowl","从水里找回小锅和米","让遇难的船客先吃上粥",at("把粥先给遇难的人吃",32400),"civilian"),
        focus("xintang","ai-no-news","person","旅客艾行可 · 沿江寻找","当天回衡州问讯仍无消息",at("艾行可的同伴和仆人",38600),"aftermath"),
        route(["xintang","hengzhou"],"survivors","回到衡州问讯",at("当天回到衡州再问",42200),{traveler:"boat"}),
      ],
      people:[jingwen,attendant,helper,ai],sources:[chu,departure,xiang],
    }),
    frame({
      phase:"action",heading:"南宁的寺里，同行人走不动了",
      when:"崇祯十年 · 1637年，南宁",area:"湖南湘江 · 广西南宁",
      bounds:[106.34,21.5,114.38,28.02],view:[110.39,24.8,1.04],
      caption:"湘江至南宁取行程节点 · 崇善寺只取旧城区域",
      lead:"地图从湘江移向广西。崇善寺是静闻留居和病逝的地方。",
      mapPlaces:[crossing,nanning],
      spoken:[
        words("遇盗之后，三人还往南走。到广西南宁时，静闻已经病重，留在崇善寺。徐霞客先继续赶路，后来听到死讯，从途中回来。"),
        words("《游记》写下静闻想把经卷送去鸡足山的心愿。徐霞客在南宁取回遗骨和经卷，决定替他接着走。这次出城，静闻已经不能同行。"),
      ],
      actions:[
        label(["xintang","nanning"]),
        route(["xintang","nanning"],"civilian","继续南行 · 自湘江到广西",at("三人还往南走",2100),{traveler:"party"}),
        steer("向西南移到南宁旧城。崇善寺在旧城中，地图只标区域。",[109.46,23.9,1.10],at("到广西南宁时",4000)),
        focus("nanning","jingwen-stays","house","南宁 · 静闻留居崇善寺","病重后未能再往西",at("留在崇善寺",7400),"civilian"),
        focus("nanning","jingwen-dies","person","徐霞客从途中赶回","静闻已经去世",at("后来听到死讯",12000),"aftermath"),
        focus("nanning","xu-retrieves","chest","徐霞客取回遗骨与经卷","继续往鸡足山",at("徐霞客在南宁取回遗骨和经卷",21800),"civilian"),
      ],
      people:[jingwen,xiake],sources:[nanningDiary,nanningStudy,burial],
    }),
    frame({
      phase:"action",heading:"把遗骨带上路，还有人等在山里",
      when:"1637年岁末至1639年前后 · 由广西入滇",area:"南宁 · 云南 · 宾川鸡足山",
      bounds:west,view:[104.49,24.05,1.00],caption:"只连日记中可证的地点 · 省际虚线不是古道",
      lead:"先看南宁和云南府，再到云南西部鸡足山。日记中的盘桓与折返不画成直走。",
      mapPlaces:[nanning,mountain],
      spoken:[
        words("从南宁出发，他把遗骨和经卷带在身边。地图上只连这一程的几个地方，中间还走过很长的路。经过云南府，也就是今天昆明一带，他又往西到宾川鸡足山。"),
        words("崇祯十一年岁末，他到了山里。悉檀寺的弘辨、安仁前来相接。徐霞客在日记里记了一件小事，他把朋友的遗骨暂挂在寺中的老梅树间，再找人去商议安葬。"),
        words("仙陀和纯白先前已经同他商量过这件事。到了山里，他们又帮着料理。静闻从湘江起没能走完的路，到这里终于有人接了下来。"),
      ],
      actions:[
        label(["nanning","kunming","jizu"]),
        route(["nanning","kunming","jizu"],"envoy","从广西往西北 · 经云南府到鸡足山",at("他把遗骨和经卷带在身边",1700),
          {traveler:"cargo",travelMs:5500,...until("到了山里",21600)}),
        focus("kunming","yunnan-fu","fort","云南府 · 今昆明","再向西去宾川鸡足山",at("经过云南府",9200)),
        steer("从云南府向西去宾川。悉檀寺和墓塔同用鸡足山区域标识。",[101.6,25.56,1.15],at("往西到宾川鸡足山",14000)),
        focus("jizu","sidansi-welcome","house","悉檀寺 · 弘辨、安仁接应","两位僧人请徐霞客移住寺中",at("弘辨、安仁前来相接",22800),"civilian"),
        focus("jizu","old-plum","chest","遗骨暂挂在寺中古梅间","随后请山中僧人一起安葬",at("暂挂在寺中的老梅树间",30000),"civilian"),
        focus("jizu","burial-arranged","stele","仙陀、纯白参与议葬","后来遗骨安放在鸡足山",at("仙陀和纯白",36000),"civilian"),
      ],
      people:[xiake,person("弘辨、安仁","鸡足山悉檀寺僧人","见到徐霞客后，请他住进寺里。"),person("仙陀、纯白","帮忙议葬的僧人","在徐霞客进山前，已经同他商量安葬静闻。")],
      sources:[nanningDiary,nanningStudy,yunnan,burial],
    }),
    frame({
      phase:"aftermath",heading:"山里有墓塔，日记里有一路帮忙的人",
      when:"1639年前后及后来",area:"鸡足山 · 晚明江南",
      bounds:[99.30,24.92,103.2,27.02],view:[101.03,26.04,1.09],
      caption:"墓塔取鸡足山区位 · 篇末接宋应星",
      lead:"在鸡足山看安葬与后来留下的记载，再把镜头拉回晚明江西。",
      mapPlaces:[mountain],relatedStories:[{id:"emotion-sent-song-yingxing",label:"接读宋应星与《天工开物》"},{id:"emotion-exp-jiangyin",label:"接读江阴守城"}],
      spoken:[
        words("静闻的遗骨最终在鸡足山安葬。唐元鹤写了一篇记文，徐霞客还在日记里记下反复修改的经过。今天山里能寻到后来重建的静闻墓塔。","memory"),
        ...(quote?[words(quote.text,"quote")]:[]),
        words("日记里留下的还有两件很小的事，一条让给顾仆的裤子，一碗先给别人的粥。后来人能从这些行动里看到静闻，也能看到船客、乡人和山里的僧人。"),
        words("这段路在鸡足山走完。日记留住了路上的人，也留住了他们做过的事。把镜头从云南山里拉远，明末还有别的人在把亲眼所见写下来。"),
      ],
      actions:[
        label(["jizu"]),
        focus("jizu","jingwen-tomb","stele","鸡足山 · 安葬静闻","今有后来重建的静闻墓塔",at("在鸡足山安葬",1800),"civilian"),
        focus("jizu","tang-memorial-record","book","唐元鹤撰写记文","游记记下写作、修改经过",at("唐元鹤写了一篇记文",4200),"civilian"),
        focus("jizu","diary-remembers","bowl","《游记》留下早先的湘江互助","衣、渡舟和一碗粥",at("一碗先给别人的粥",18700),"civilian"),
        clear(at("这段路在鸡足山走完",29300)),
      ],
      people:[jingwen,xiake,person("唐元鹤","为静闻安葬撰文的人","徐霞客的日记记录了商量和修改记文。")],
      sources:[chu,yunnan,record,burial],
    }),
  ];
}
