import {place,words,at,label,focus,steer,route,guide,person} from "./late-ming-frames.mjs";

export const veteransReturnId = "emotion-v4-veterans-return";

const research = ["张隆隆 · 早稻田大学刊老兵返乡研究，含田野口述","https://www.waseda.jp/flas/rilas/assets/uploads/2024/02/195-209_Longlong-ZHANG.pdf#page=11"];
const records = ["海基会 · 两岸交流三十周年档案展记述","https://www.sef.org.tw/article-1-129-4788"];
const policy = ["档案管理局 · 开放探亲办法和红十字会登记档案","https://art.archives.gov.tw/tw/art/1608.html"];
const historian = ["国史馆 · 两岸分隔与1987年探亲方案研究","https://presidentiallth.drnh.gov.tw/article.php?access=PATA00063%2F3f38041b#page=2"];
const reception = ["《国务院公报》· 1987年10月16日大陆探亲接待通知","https://zh.wikisource.org/zh-hans/中华人民共和国国务院办公厅关于台湾同胞来祖国大陆探亲旅游接待办法的通知"];
const aviation = ["档案管理局 · 经香港、澳门等地转机的航空史","https://art.archives.gov.tw/tw/art/1138.html"];
const flyer = ["中研院社会学研究所 · 《想回家，怎么办？》1987年6月传单原件","https://ndweb.iis.sinica.edu.tw/TWM/Public/content/story/collectable.jsp?pk=187"];
const campaign = ["中研院 · 《台灣外省人生命記憶與敘事資料庫》母亲节行动研究","https://ndweb.iis.sinica.edu.tw/TWM/Public/pdf/old_soldier.pdf#page=11"];
const voices = ["文化部国家文化记忆库 · 姜思章访谈档案","https://tcmb.culture.tw/zh-tw/detail?id=466835&indexCode=Culture_Media"];
const jiangMemoir = ["姜思章自述《舟山乡讯》第201期 · 返乡路线与沈家门相见","https://joushan.org/wp-content/uploads/2020/11/%E8%88%9F%E5%B1%B1%E9%84%89%E8%A8%8A201%E6%9C%9F%E5%85%A7%E6%96%87%E7%B6%B2%E8%B7%AF%E7%89%88%E5%B0%8F%E6%AA%94.pdf#page=47"];
const jiangArchive = ["沈春池文教基金会 · 姜思章口述专访","https://www.sccf.org.tw/%E3%80%90%E4%BA%BA%E7%89%A9%E6%95%85%E4%BA%8B%E3%80%91%E5%A7%9C%E6%80%9D%E7%AB%A0%EF%BD%9C%E6%B5%81%E9%9B%A2%E7%9A%84%E9%84%89%E6%84%81/"];
const localHistory = ["常州市台办陈士行 · 开放初期探亲与寻亲记录","https://tb.changzhou.gov.cn/html/twsw/2012/QJMQNMHL_0731/6189.html"];
const zhouOral = ["常州市委统战部 · 周纯娟访谈，记述虹桥团聚","https://tzb.changzhou.gov.cn/html/tzb/2020/EBEBJPQP_1110/16502.html"];
const zhouHistory = ["常州市台办 · 周纯娟持旅行证明自香港回大陆","https://tb.changzhou.gov.cn/html/twsw/2017/IJQCBMHA_0926/8647.html"];
const portHistory = ["中央电视台 · 探亲团经香港从罗湖入境","https://www.cntv.cn/program/hxla/20051024/101314.shtml"];
const report1988 = ["新华社 · 1988年1月19日在京会见探亲团，成员回忆陕西行程","https://cn.govopendata.com/renminribao/1988/01/20/4/"];
const heDeparture = ["人民网 · 何文德发起运动及1988年1月14日探亲团启程","https://tw.people.com.cn/n1/2017/1201/c14657-29679205-2.html"];
const chenInterview = ["《今周刊》专访陈春全 · 何文德转火车回房县及到家后所见","https://news.cnyes.com/news/id/3956369"];
const chenOral = ["沈春池文教基金会 · 陈春全口述纪录及扩音器","https://www.sccf.org.tw/zh-cn/%E4%B8%80%E5%8F%AA%E5%A4%A7%E8%81%B2%E5%85%AC%EF%BC%8C%E6%88%90%E5%B0%B1%E9%97%8A%E5%88%A5%E5%9B%9B%E5%8D%81%E5%B9%B4%E7%9A%84%E5%8B%95%E4%BA%BA%E9%87%8D%E9%80%A2/"];
const wangHistory = ["《常州日报》· 王灿金抵常、坐火车与翌日赴故乡","https://www.ourjiangsu.com/a/20171217/1513491984724.shtml"];

const scene = {places:{
  beijing:place("北京",116.408,39.904),
  taipei:place("台北",121.548,25.04),
  strait:place("台湾海峡",119.4,24.15),
  taiwanDeparture:place("台湾 · 启程地示意",121.16,25.08),
  hongkong:place("香港",114.158,22.29),
  guangzhou:place("广州",113.266,23.13),
  luohu:place("深圳罗湖",114.115,22.529),
  shanghai:place("上海",121.474,31.231),
  hongqiao:place("上海虹桥机场",121.34,31.20),
  ningbo:place("宁波",121.548,29.87),
  shenjiamen:place("沈家门码头一带",122.309,29.942),
  daishan:{...place("舟山岱山",122.213,30.257),precision:"region"},
  memorialHall:place("台北国父纪念馆",121.56,25.04),
  school:place("金华国中",121.528,25.029),
  changzhou:place("常州",119.976,31.797),
  wujin:{...place("武进 · 原乡区域",119.94,31.69),precision:"region"},
  huangling:place("陕西黄陵",109.264,35.587),
  wuhan:place("武汉",114.305,30.593),
  shiyan:place("湖北十堰",110.793,32.63),
  fangxian:{...place("湖北房县",110.739,32.056),precision:"region"},
}};
const broad = [105.4,19.9,125.5,42.6];
const coast = [110,20.2,124.8,33.3];
const taipeiArea = [119.05,22.5,123.0,26.6];
const inland = [105.6,29.1,119.9,41.7];
const jiangsu = [117.8,29.6,123.25,33.1];
const airplane = (path,tone,copy,timing,other={})=>route(path,tone,copy,timing,{traveler:"plane",...other});
const train = (path,tone,copy,timing,other={})=>route(path,tone,copy,timing,{traveler:"rail",...other});
const ferry = (path,tone,copy,timing,other={})=>route(path,tone,copy,timing,{traveler:"skiff",water:true,...other});
const arrive = (id,symbol,timing)=>({type:"actor",place:id,symbol,...timing});
const named = (ids,timing)=>({...label(ids),...timing});

const across = guide("strait","海峡分隔","1949年前后，许多军人随国民党军队去了台湾。长期军事对峙和台湾的管制使日常探亲没有公开办理途径，少数人先经第三地通信或返乡。",research);
const hk = guide("hongkong","香港 · 中转","开放探亲后，仍要由香港、澳门等第三地绕行。各人的入境口岸和转乘地点有别。",aviation);
const shen = guide("shenjiamen","沈家门 · 母亲等在这里","姜思章记母亲在码头铁栏外等候。兄妹此前已在宁波见面。这里以沈家门港区定位。",jiangMemoir);
const dai = guide("daishan","舟山岱山 · 姜思章老家","1982年辗转回到故乡。乡亲到他家登记在台亲属姓名，请他帮忙寻找。",jiangMemoir);
const leafletSite = guide("school","金华国中 · 传单里的会场","中研院所藏传单注明，促进会于1987年6月28日在这里举行集会。",flyer);
const petitionSite = guide("memorialHall","台北 · 母亲节行动","1987年5月10日，老兵在国父纪念馆前表达思亲和要求探亲的愿望。",campaign);
const registry = guide("taipei","台北 · 申请探亲","1987年10月宣布开放，11月2日红十字会开始收件。符合亲属条件的民众可以登记，初期另有身份及期限限制。",policy);
const reunion = guide("hongqiao","上海虹桥 · 周家父女重逢","1987年11月4日，周纯娟由香港抵达虹桥机场，父亲在出口等她。点位取机场一带。",localHistory);
const fang = guide("fangxian","湖北房县 · 何文德原乡","陈春全记他回到房县，见到姐姐和弟妹，又去父母墓前。地图只标县域。",chenInterview);
const seekFamily = guide("changzhou","常州 · 接待和找人","地方回忆记录接待站、邮局和《常州日报》合作开寻亲栏，帮助退伍老兵等来访者查找原地址和亲属。",localHistory);

const jiang = person("姜思章","岱山去台老兵、返乡运动发起人之一","1982年绕道回家，后来用江诗长等笔名撰写运动传单，也代两岸乡亲找人、捎信。");
const he = person("何文德","湖北房县去台老兵、促进会首任会长","组织公开争取探亲，1988年随返乡团过香港，最终回到房县。");
const chen = person("陈春全","参与运动的扩音器业者、同行见证者","参与活动并提供扩音器，后来记下何文德和姐姐重逢。两次访谈对本人赴大陆的起程路线记法有别。");
const zhou = person("周纯娟","常州籍赴台居民","曾在武进读护校，1948年赴台。1987年先办理登记，后从香港到上海与父亲重逢。");
const wang = person("王灿金","武进村前乡去台老兵","1949年随部队从上海赴台。退伍后在台湾做采石工，1988年回武进，留给接待站团旗与传单。");
const li = person("李大富","请人寻找常州亲属的去台老兵","在信中留下旧时编户号码。当地工作人员找到他的大女儿，返乡后他见到两个女儿及一名离家时尚未出生的儿子。");

function frame({phase="action",map="today",segment=0,physical_map=true,
  caption="现代地理底图 · 行程按史料节点连线",heading,when,area,lead,spoken,bounds,view,mapPlaces,...visual}) {
  return {
    phase,scene,map,segment,physical_map,heading,caption,spoken,orientation:{when,area,eraLabel:"当代 · 开放探亲"},
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:veteransReturnId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+460,1250),...visual,
  };
}

export function veteransReturnEpisode(quote) {
  return [
    frame({
      phase:"opening",map:"strait",segment:1,physical_map:false,
      caption:"1949—1950年例参照 · 回看战后分隔",
      heading:"从北京看回海峡，回乡还没有公开途径",
      when:"1949年前后至1980年代初 · 两岸分隔",area:"北京 · 东南沿海 · 台湾海峡",
      bounds:broad,view:[115.17,35.23,1.01],mapPlaces:[across,hk],
      lead:"上一篇停在北京。地图沿东部海岸向南，注意海峡两边的距离和当时的往来限制。",
      spoken:[
        words("上一程，许鹿希和子女在北京把邓稼先的往事写下来。把地图往南移，到台湾海峡。这里也有人等了许多年，才有机会当面问一声，家里这些年怎么样。","context"),
        words("一九四九年前后，国共内战中有许多士兵随国民党军队到台湾。有人是应征的，有人是被抓去当兵的。家人却留在原乡。两岸长期军事对峙，台湾又处在戒严和往来管制下。就算已经退伍，想回去探亲也没有公开办理的途径。"),
        words("想知道家里近况的人，有时托香港亲友转信。也有人在政策开放以前，就先借道第三地回了家。舟山老兵姜思章，就是其中一个。"),
      ],
      actions:[
        label(["beijing","taipei"]),
        focus("beijing","veterans-from-deng","book","从邓稼先篇接回海峡","从北京的家人回忆，转向海峡两岸的家庭",at("把邓稼先的往事写下来",2100),"geography"),
        steer("沿中国东南海岸向南，在台湾海峡两岸停下。",[117.1,27.65,1.14],at("把地图往南移",6300)),
        {...label(["strait"]),symbol:"region",...at("到台湾海峡",8000)},
        focus("taipei","veterans-1949-soldiers-separated","person","1949年前后 · 一部分军人去台湾","两岸分隔使许多家庭分别数十年",at("有许多士兵随国民党军队到台湾",17000),"civilian"),
        focus("strait","veterans-no-ordinary-direct-crossing","custody","两岸对峙 · 探亲受限","退伍也没有面向民众的公开办理途径",at("两岸长期军事对峙",25600),"geography"),
        named(["hongkong"],at("香港亲友转信",39100)),
        focus("hongkong","veterans-hk-letter-relay","letter","香港 · 有人经这里托转家书","去向和消息有时先经第三地打听",at("香港亲友转信",39100),"message"),
      ],
      sources:[research,historian,records,jiangMemoir],
    }),
    frame({
      heading:"1982年，姜思章从香港绕回舟山",mapLayout:"coastal-journey",
      caption:"姜思章自述 · 仅连有记载的转乘点",
      when:"1982年8月 · 开放前的一次返乡",area:"台湾 · 香港 · 广州 · 上海 · 舟山",
      bounds:coast,view:[117.5,26.8,1.025],mapPlaces:[hk,shen,dai],
      lead:"姜思章的自述记下了这趟绕行。先去香港，再经广州、上海转到宁波，最后坐船进舟山。",
      spoken:[
        words("先看一条开放前的路。姜思章是舟山岱山人，少年时被抓去当兵，后来到了台湾。一九八二年八月，他先去香港，再辗转到广州，坐飞机到上海。"),
        words("到上海时，去舟山的渡轮刚走。他改乘夜里的火车到宁波。在宁波码头，他认出了二弟，又等到妹妹赶来。"),
        words("渡轮到了沈家门，母亲握着码头的铁栏杆等他。姜思章一下船就跪在母亲面前。后来他回到岱山，去祭拜已经过世的祖母。"),
        words("乡亲听说他回来，拿着在台湾亲属的消息到家里问。他逐个记下姓名和线索，回台湾再帮忙找人。"),
      ],
      actions:[
        label(["taiwanDeparture","hongkong","guangzhou","shanghai"]),
        focus("daishan","veterans-jiang-origin","person","姜思章 · 舟山岱山去台老兵","1982年在普遍开放探亲前绕行返乡",at("姜思章是舟山岱山人",4300),"civilian"),
        route(["taiwanDeparture","hongkong","guangzhou"],"planned","台湾经香港转到广州",at("他先去香港",12800),{travelMs:4500,directionPosition:.49}),
        airplane(["guangzhou","shanghai"],"envoy","广州 → 上海 · 换飞机",at("坐飞机到上海",16400),{travelMs:5100,directionPosition:.52}),
        steer("镜头沿东南沿海向北，接住上海、宁波和舟山。",[120.5,29.35,1.23],at("到上海时",19300)),
        named(["ningbo","shenjiamen","daishan"],at("改乘夜里的火车",21900)),
        train(["shanghai","ningbo"],"pan-huai","上海 → 宁波 · 改乘火车",at("改乘夜里的火车",21900),{travelMs:4100,directionPosition:.47}),
        focus("ningbo","veterans-jiang-meets-siblings","person","宁波码头 · 姜思章见到弟妹","此前分别了三十多年",at("他认出了二弟",26900),"civilian"),
        steer("从宁波横过舟山外海，找到沈家门码头与更北面的岱山。",[121.82,29.80,1.45],at("渡轮到了沈家门",29600)),
        ferry(["ningbo","shenjiamen"],"envoy","宁波 → 沈家门 · 渡船示意",at("渡轮到了沈家门",29600),{travelMs:3600,directionPosition:.56}),
        focus("shenjiamen","veterans-jiang-meets-mother","person","沈家门 · 母亲在码头等他","姜思章下船，跪到母亲面前",at("母亲握着码头的铁栏杆等他",31700),"civilian"),
        focus("daishan","veterans-jiang-grandmother-grave","stele","岱山 · 祭祖母，替乡亲记姓名","回台以后，他按这些线索查找亲人",at("去祭拜已经过世的祖母",37500),"geography"),
        arrive("daishan","letter",at("他逐个记下姓名和线索",44900)),
      ],
      people:[jiang],sources:[jiangMemoir,jiangArchive,voices],
    }),
    frame({
      heading:"1987年，老兵把想家写到衣服上",
      when:"1987年4月—6月 · 台北公开争取",area:"台北 · 促进会 · 国父纪念馆 · 金华国中",
      bounds:taipeiArea,view:[121.28,24.95,1.15],mapPlaces:[petitionSite,leafletSite,registry],
      lead:"人物、母亲节和传单都发生在台北。街头行动点按纪念馆和学校定位。",
      spoken:[
        words("到了八十年代后期，愿意站出来的人多了。一九八七年四月十五日，老兵和民间声援者在台北成立外省人返乡探亲促进会。湖北房县来的何文德任会长，姜思章也参与发起，还用江诗长这个笔名写传单。"),
        words("五月十日是母亲节。有老兵穿着写有想家的衣服，到台北国父纪念馆前举牌、发传单，说他们也想去看自己的母亲。参与声援的还有妇女团体、媒体人和其他市民。"),
        words("六月二十八日，他们在台北金华国中办集会。中研院保存了一张当时的传单，题目只有几个字。"),
        ...(quote?.text?[words(quote.text,"quote")]:[]),
      ],
      actions:[
        label(["taipei"]),
        focus("taipei","veterans-association-founded","person","1987年4月15日 · 促进会成立","何文德任会长，姜思章参与发起",at("成立外省人返乡探亲促进会",9400),"civilian"),
        focus("taipei","veterans-jiang-writes-leaflets","pen","姜思章 · 以江诗长署名","替促进会撰写传单",at("用江诗长这个笔名写传单",16800),"message"),
        focus("memorialHall","veterans-mothers-day-protest","letter","5月10日 · 母亲节街头行动","老兵在纪念馆前表达想见亲人的愿望",at("到台北国父纪念馆前举牌、发传单",23600),"civilian"),
        focus("school","veterans-june-leaflet-archive","letter","6月28日 · 金华国中集会","中研院保存当天的活动传单",at("他们在台北金华国中办集会",36200),"message"),
        ...(quote?.text?[{type:"float",voice:true,hold:2000,...at(quote.text,44300)}]:[]),
      ],
      people:[he,jiang,chen],sources:[campaign,flyer,voices,records,chenOral],
    }),
    frame({
      heading:"从宣布可以探亲，到红十字会开始收件",
      caption:"1987年 · 宣布、接待办法与登记",
      when:"1987年7月15日—11月2日 · 政策开放",area:"台北 · 香港 · 大陆沿海",
      bounds:broad,view:[117.75,25.65,1.16],mapPlaces:[registry,hk],
      lead:"先看台北的三个日期，再看大陆的接待通知。1987年的探亲仍需到第三地中转。",
      spoken:[
        words("一九八七年七月十五日，台湾解除戒严。十月十五日，台湾方面宣布开放民众赴大陆探亲。第二天，大陆国务院办公厅发出接待通知。"),
        words("十一月二日，红十字会开始受理探亲登记。最初要求在大陆有配偶或三亲等以内的亲属。现役军人和在职公职人员还不能申请。每年可去一次，最多停留三个月。"),
        words("那时没有两岸直航，办好手续还得绕道香港、澳门等地。探亲有了公开途径，过海仍要转船或转机。"),
      ],
      actions:[
        label(["taipei"]),
        focus("taipei","veterans-july-ends-martial-law","official","1987年7月15日 · 台湾解严","探亲当时还没开始登记",at("台湾解除戒严",4500),"geography"),
        focus("taipei","veterans-october-announcement","letter","10月15日 · 宣布开放赴大陆探亲","开放前的管制转为有条件申请",at("台湾方面宣布开放民众赴大陆探亲",7800),"message"),
        steer("拉回两岸全景。大陆方面同时发布接待规定。",[116.6,32.4,1.00],at("大陆国务院办公厅发出接待通知",11000)),
        focus("beijing","veterans-mainland-reception-notice","letter","10月16日 · 大陆发布接待办法","国务院办公厅公布探亲旅游接待通知",at("大陆国务院办公厅发出接待通知",11000),"message"),
        steer("回到台北。红十字会设窗口，开始收探亲申请。",[117.5,26.5,1.11],at("红十字会开始受理探亲登记",15500)),
        focus("taipei","veterans-november-registration","official","11月2日 · 红十字会开始收件","初期每年一次，最多三个月",at("红十字会开始受理探亲登记",15500),"civilian"),
        route(["taiwanDeparture","hongkong"],"planned","探亲仍经第三地 · 香港为例",at("还得绕道香港、澳门等地",32100),{travelMs:3500,directionPosition:.52}),
        named(["hongkong"],at("还得绕道香港、澳门等地",32100)),
      ],
      sources:[records,policy,reception,aviation,historian],
    }),
    frame({
      heading:"周纯娟从香港到上海，父亲在出口等她",mapLayout:"coastal-journey",
      when:"1987年11月2日—4日 · 首批公开探亲",area:"台北 · 香港 · 上海虹桥",
      bounds:coast,view:[117.2,26.9,1.01],mapPlaces:[registry,hk,reunion],
      lead:"周纯娟是民间探亲者。常州地方回忆保留了她从登记、绕道到团聚的三个日期。",
      spoken:[
        words("最早办手续的人里，还有一位常州人周纯娟。她年轻时随丈夫去了台湾。原想把父亲接到香港见面，听说开放了，便决定自己回去。"),
        words("十一月二日早晨六点，周纯娟在台北红十字会排队，当天办好手续。三日先到香港，四日从香港飞到上海虹桥机场。"),
        words("八十多岁的父亲等在出口。一看到女儿就认出了她，走上前抱住她。父女分别近四十年，几个弟妹还是她离家后才出生的。"),
      ],
      actions:[
        label(["taipei","hongkong","hongqiao"]),
        focus("taipei","veterans-zhou-registers","person","11月2日早晨6点 · 周纯娟排队","在台北红十字会当天办妥手续",at("在台北红十字会排队",15100),"civilian"),
        airplane(["taiwanDeparture","hongkong"],"planned","11月3日 · 先到香港",at("三日先到香港",19700),{travelMs:3300,directionPosition:.54}),
        focus("hongkong","veterans-zhou-hk-permit","letter","11月3日 · 香港","周纯娟取得入境旅行证明",at("三日先到香港",19700),"message"),
        airplane(["hongkong","hongqiao"],"envoy","11月4日 · 香港飞往上海",at("四日从香港飞到上海虹桥机场",21500),{travelMs:5200,directionPosition:.55,arc:true,lift:22}),
        steer("地图沿海向东北移，等在虹桥机场的是周纯娟的父亲。",[120.1,29.5,1.19],at("飞到上海虹桥机场",23100)),
        focus("hongqiao","veterans-zhou-reunites-father","person","上海虹桥 · 父亲认出女儿","周家父女分别近四十年",at("父亲等在出口",27000),"civilian"),
      ],
      people:[zhou],sources:[localHistory,zhouOral,zhouHistory],
    }),
    frame({
      heading:"何文德也上路了，回房县前先随团北上",mapLayout:"coastal-journey",
      when:"1988年1月 · 返乡探亲团",area:"台湾 · 香港 · 罗湖 · 陕西 · 北京",
      bounds:broad,view:[114.7,28.8,1.03],mapPlaces:[hk,fang],
      lead:"这里连起电视史料和同期报道可确认的节点。线路画的是探亲团的经过地。",
      spoken:[
        words("轮到何文德自己回家了。一九八八年一月十四日，他带领返乡探亲团启程。电视史料记他们经香港，由深圳罗湖进了大陆。"),
        words("探亲团先有集体行程。新华社当时报道，团员在陕西拜谒黄帝陵，又到了北京。何文德的老家却在湖北房县，还要从北京往南走。"),
      ],
      actions:[
        label(["taipei","hongkong"]),
        focus("taipei","veterans-he-tour-departs","person","1988年1月14日 · 何文德率团启程","返乡团从台湾出发",at("他带领返乡探亲团启程",7800),"civilian"),
        route(["taiwanDeparture","hongkong","luohu"],"envoy","台湾 → 香港 → 罗湖 · 经停示意",at("经香港，由深圳罗湖进了大陆",11700),{travelMs:4500,directionPosition:.48}),
        focus("luohu","veterans-he-luohu-entry","official","深圳罗湖 · 探亲团入境","一段行程来自电视史料记载",at("由深圳罗湖进了大陆",12400),"civilian"),
        named(["huangling","beijing"],at("团员在陕西拜谒黄帝陵",20600)),
        route(["luohu","huangling","beijing"],"planned","探亲团 · 陕西、北京行程节点",at("团员在陕西拜谒黄帝陵",20600),{travelMs:5600,directionPosition:.57}),
        steer("沿探亲团的集体行程，先往陕西，再看北京。",[112.8,34.15,1.10],at("团员在陕西拜谒黄帝陵",20600)),
        focus("beijing","veterans-he-group-in-beijing","person","北京 · 返乡探亲团到访","随后何文德再向湖北方向走",at("又到了北京",24400),"geography"),
        named(["fangxian"],at("老家却在湖北房县",25800)),
      ],
      people:[he],sources:[heDeparture,portHistory,report1988,chenInterview],
    }),
    frame({
      heading:"见到了姐姐和弟妹，又去看父母的墓",
      when:"1988年1月 · 何文德回到湖北房县",area:"北京 · 武汉 · 十堰 · 房县",
      bounds:inland,view:[112.2,35.3,1.04],mapPlaces:[fang,hk],
      lead:"据陈春全后来回忆，北京到武汉、十堰改乘火车，再坐车进房县。县城图点代表原乡大致位置。",
      spoken:[
        words("同行的陈春全后来回忆，那时天冷，原打算从北京飞武汉，飞机一时走不了，只好改坐火车。他们先到武汉，再坐火车去十堰，最后换汽车进山，到房县。"),
        words("何文德下车时，姐姐和弟妹在家门口接他。他离开时小妹才几岁，如今站在他眼前的人，头发已有些白了。陈春全记得，何文德和姐姐见面就抱在一起哭。"),
        words("父亲和母亲都已经去世。何文德到了父母的墓前，想说的那些话，如今只能说给墓碑听。","resolution"),
      ],
      actions:[
        label(["beijing","wuhan","shiyan","fangxian"]),
        focus("beijing","veterans-he-train-instead-of-flight","rail","北京 · 由飞机改乘火车","陈春全口述记天气使原乘机计划受阻",at("只好改坐火车",8900),"geography"),
        train(["beijing","wuhan","shiyan"],"envoy","北京 → 武汉 → 十堰 · 换乘火车",at("他们先到武汉",10200),{travelMs:7000,directionPosition:.48}),
        steer("顺着返乡的方向，由北京转向湖北。",[112.35,32.75,1.2],at("他们先到武汉",10200)),
        focus("shiyan","veterans-he-shiyan-transfer","rail","湖北十堰 · 从火车换汽车","进房县的具体公路和下车点未详",at("再坐火车去十堰",12500),"geography"),
        route(["shiyan","fangxian"],"pan-huai","十堰 → 房县 · 汽车进山",at("最后换汽车进山",14500),{traveler:"car",travelMs:4300,directionPosition:.5}),
        focus("fangxian","veterans-he-reunites-siblings","person","房县 · 姐姐和弟妹迎在家门","陈春全见到姐弟相拥",at("姐姐和弟妹在家门口接他",19200),"civilian"),
        focus("fangxian","veterans-he-parents-graves","stele","房县 · 他去父母墓前祭拜","显示县域，墓地具体位置未标",at("何文德到了父母的墓前",35100),"civilian"),
      ],
      people:[he,chen],sources:[chenInterview,chenOral,report1988],
    }),
    frame({
      phase:"aftermath",heading:"有了路，还得有人帮着找家",
      when:"1988年起 · 常州探亲与寻人记录",area:"常州 · 武进 · 台湾",
      bounds:jiangsu,view:[120.3,31.45,1.07],mapPlaces:[seekFamily,reunion,fang],
      lead:"常州的记录留下返乡行程，也留下报社、邮局和接待人员怎样帮人寻亲。",
      spoken:[
        words("那一批人中，还有武进村前乡的王灿金。他曾随军从上海去了台湾，退伍后做采石工。一九八八年一月二十六日，他坐火车到常州，第二天才赶回乡里。临走前，他把探亲团的团旗和传单留给当地接待站。","memory"),
        words("有些人上路以前得先找人。老兵李大富写信托人找亲属，只知道旧时的户籍编号。常州接待站和户籍人员查出女儿登记的名字。他返乡时，见到两个女儿，还第一次见到自己离家后才出生的儿子。"),
        words("一九八八年十月，《常州日报》开了寻亲栏，邮局和接待站也帮着查找变动的地址。对许多人来说，终于能过海以后，最后一段路是找回那个还能开门的人。接下来，地图去看看今天仍能走到的地方。"),
      ],
      actions:[
        label(["changzhou","wujin"]),
        focus("changzhou","veterans-wang-changzhou-arrival","rail","1988年1月26日 · 王灿金到常州","随返乡团入境后，火车到常州市区",at("他坐火车到常州",13700),"civilian"),
        route(["changzhou","wujin"],"envoy","常州 → 武进 · 次日回原乡",at("第二天才赶回乡里",15500),{travelMs:3100,directionPosition:.53}),
        focus("wujin","veterans-wang-leaves-flyers","letter","武进原乡 · 王灿金返乡","后来把团旗与三张传单留给接待站",at("把探亲团的团旗和传单留给当地接待站",19100),"message"),
        focus("changzhou","veterans-li-finds-children","person","常州 · 李大富见到三个孩子","查到女儿登记的姓名后，一家重逢",at("见到两个女儿",32600),"civilian"),
        focus("changzhou","veterans-family-search-column","book","1988年10月 · 常州开出寻亲栏","报纸、邮局和接待站协作找亲人",at("《常州日报》开了寻亲栏",40800),"message"),
      ],
      people:[wang,li],
      related:[{id:"emotion-modern-deng-jiaxian",label:"前一程 · 邓稼先"},{id:"civilian-modern-dachen",label:"同一海峡 · 大陈迁居"},{id:"emotion-folk-zhang-guimei",label:"下一条线索 · 张桂梅"}],
      sources:[localHistory,wangHistory,records,aviation],
    }),
  ];
}
