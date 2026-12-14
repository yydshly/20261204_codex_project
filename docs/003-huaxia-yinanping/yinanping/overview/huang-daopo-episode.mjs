export const huangDaopoId = "emotion-ed-huang-daopo";

const wang = ["王逢《梧溪集》卷三 ·《黄道婆祠并序》","https://zh.wikisource.org/zh-hant/梧溪集_(四庫全書本)/卷3"];
const tao = ["陶宗仪《南村辍耕录》卷二十四 · 黄道婆","https://www.shidianguji.com/book/HY1347/chapter/1kkxj444o7uvd"];
const farmBook = ["王祯《农书》农器图谱 · 搅车、弹弓、纺车与织机","https://zh.wikisource.org/zh-hans/王祯农书/卷二十一"];
const southernGazetteer = ["《元史·地理志》卷六三 · 吉阳军及宁远","https://zh.wikisource.org/zh-hans/元史/卷063#吉阳军"];
const songjiangGazetteer = ["《元史·地理志》卷六二 · 松江府与上海县","https://zh.wikisource.org/zh-hans/元史/卷062#松江府"];
const yazhouPlan = ["三亚市人民政府 · 崖城学宫保护规划与古崖州区位","https://www.sanya.gov.cn/sanyasite/szfbwjxx/202005/9a775f4d8d724654b1cadba10a31f334/files/0cc6ea3f2aac4c8387175b6cf020782c.pdf#page=102"];
const islandWeaving = ["上海市民族宗教局 · 崖州被及宋代海南织物记载","https://mzzj.sh.gov.cn/2021xwzx_rdyw/20240417/f1da584a541a416eaf37112698877f51.html"];
const teacherDebate = ["上海松江区地方志 · 黄道婆在海南师承的不同意见","https://www.songjiang.gov.cn/sjsz/sjdfls/sjgs/files/basic-html/page152.html"];
const craft = ["国家级非遗名录 · 乌泥泾手工棉纺织技艺","https://www.ihchina.cn/project_details/14281/"];
const artisan = ["中国非遗数字博物馆 · 代表性传承人康新琴","https://www.ihchina.cn/Article/Index/detail?id=2990"];
const museum = ["上海市文化和旅游局 · 华泾与黄道婆纪念馆","https://whlyj.sh.gov.cn/wbzx/20201016/40c018d32d55490190647d3a5f3e7d67.html"];
const pupils = ["上海市徐汇区 · 华泾镇乌泥泾手工棉纺技艺学习活动","https://www.xuhui.gov.cn/zfjg_jdz_hjjd_bmdt/20251119/566079.html"];

const place = (name,lon,lat) => ({name,coords:[lon,lat]});
const scene = {places:{
  dadu:place("大都 · 今北京",116.39,39.91),
  wuxing:place("吴兴 · 今浙江湖州",120.10,30.87),
  songjiang:place("松江府治 · 今松江城区",121.24,31.00),
  wuni:place("乌泥泾 · 今上海徐汇华泾一带",121.462,31.128),
  yazhou:place("崖州 · 今三亚崖城一带",109.16,18.14),
  southBay:place("",109.17,17.81),
  southSea:place("",114.1,20.1),
  eastCoast:place("",118.1,23.0),
  eastSea:place("",122.3,28.1),
  northBay:place("",122.4,30.61),
  localHomes:place("乌泥泾织户 · 位置示意",121.46,31.14),
  localMemorial:place("华泾 · 黄道婆纪念馆一带",121.461,31.13),
}};

const wide = [104.0,16.4,128,42.2];
const coast = [104.0,16.2,126.5,33.1];
const delta = [119.8,29.75,123.15,32.42];
const village = [121.55,31.11,1.40];
const terrain = {replaceTerritories:true,references:[]};

const line = (text,kind="narration") => ({kind,text});
const at = (cue,fallback=0) => ({cue,fallback});
const light = (places,timing={},visual={}) => ({type:"light",places,stagger:340,...timing,...visual});
const focus = (place,beat,symbol,title,detail,timing={}) =>
  ({type:"focus",place,beat,symbol,title,detail,tone:"geography",placement:"below",...timing});
const guide = (id,label,description,source) => ({place:id,label,title:scene.places[id].name,description,source});
const steer = (guidance,view,timing) => ({type:"guidance",guidance,view,...timing});
const person = (name,role,summary) => ({name,role,summary});
const tool = (step,cue,fallback) => ({type:"textile-process",place:"wuni",step,...at(cue,fallback)});

const yazhou = guide("yazhou","崖州","王逢、陶宗仪都称崖州，取今海南三亚崖城一带。《元史·地理志》在元代制度下列作吉阳军，辖宁远县。",southernGazetteer);
const songjiang = guide("songjiang","松江府","宋代原属秀州，入元后先称华亭府，后改松江府。元代府治在华亭，约当今上海松江城区。",songjiangGazetteer);
const wuni = guide("wuni","乌泥泾","王逢亦称乌泾。乌泥泾属元代松江府一带，取今上海徐汇华泾一带定位。",museum);
const present = guide("localMemorial","纪念馆","黄道婆纪念馆位于上海徐汇华泾。周边展陈延续了对她和乌泥泾手工棉纺织技艺的纪念。",museum);
const huang = person("黄道婆","从崖州返乡的棉纺织者","王逢记她是乌泥泾人，元贞年间乘海船回乡，以纺棉织被维生，并把手艺教给邻里妇女。");
const women = person("乌泥泾学织妇女","当地织户","王逢记受教者不限于自家。陶宗仪写乡里有人把花被、带巾等卖到外郡，妇女的姓名多未记下。");

function frame({phase,heading,when,area,lead,spoken,bounds=delta,view=village,caption="乌泥泾取今华泾一带约位",
  mapPlaces=[wuni],physical_map=true,...visual}) {
  return {phase,scene,map:"dadu",heading,orientation:{when,area,eraLabel:"元朝"},spoken,caption,physical_map,
    contextMap:physical_map?terrain:undefined,mapGuide:{opening:lead,places:mapPlaces},
    regionalCamera:{id:huangDaopoId,bounds,start:view},showStoryMarkers:false,roomForEraRail:true,
    shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(item=>item.text).join(""),time:spoken.reduce((ms,item)=>ms+item.text.length*240+420,1200),...visual};
}

export function huangDaopoEpisode(quote,{fromJiangnan=false}={}) {
  return [
    frame({
      phase:"opening",heading:fromJiangnan?"在江南找到靠织布过日子的人":"从大都往南，找到一位靠织布过日子的人",
      when:"元成宗元贞年间 · 1295—1297年",area:fromJiangnan?"松江府 · 海南崖州":"元大都 · 松江府 · 海南崖州",
      bounds:wide,view:fromJiangnan?[120.05,29.2,1.08]:[116.6,29.0,1.02],physical_map:false,
      caption:"1300年例 · 古地名与今地参照",mapPlaces:[songjiang,wuni,yazhou],
      lead:"松江府在长江入海一带，崖州在海南岛的南边。先在同一张图上找到两处。",
      spoken:[
        line(fromJiangnan ? "接着看宋元之交的江南。沿长江往东，找到入海的地方。元朝在这里设松江府，府城往东的乌泥泾，大约就是今天上海徐汇的华泾一带。" :
          "上一回，文天祥的故事停在元大都和后人留下的碑。现在往南，看到长江入海的地方。元朝在这里设松江府，府城往东的乌泥泾，大约就是今天上海徐汇的华泾一带。","context"),
        line("再往南看，越过东南沿海，到海南岛南边的崖州，也就是今天三亚崖城一带。《元史》把当时管辖那一带的地方列为吉阳军。王逢和陶宗仪都用崖州这个地名。"),
        line("王逢说，黄道婆是乌泥泾人，年轻时流落崖州。为什么离乡、在那儿住了多久，早期记载说不清。两地之间确实有一趟归程，回来的时间，王逢记作元贞年间。"),
      ],
      actions:[
        ...(fromJiangnan ? [] : [
          light(["dadu"]),
          focus("dadu","start-after-wen","stele","元大都 · 接上文天祥","时间移到元贞年间，镜头顺着沿海往南"),
        ]),
        light(["songjiang","wuni"],at("元朝在这里设松江府",6500),{symbol:"label"}),
        focus("wuni","locate-wuni","house","松江乌泥泾 · 今上海华泾一带","在松江府治以东，靠近长江入海一带",at("府城往东的乌泥泾",9300)),
        light(["yazhou"],at("海南岛南边的崖州",17400),{symbol:"label"}),
        steer("沿海向南，找海南岛南边。古籍所说的崖州在今天三亚崖城一带。",[115.4,21.4,.94],at("海南岛南边的崖州",17400)),
        focus("yazhou","locate-yazhou","house","崖州 · 今海南三亚崖城一带","《元史》所列为吉阳军，辖宁远县",at("海南岛南边的崖州",17400)),
        focus("yazhou","huang-in-hainan","person","黄道婆 · 年轻时到了崖州","早期文献未载具体村落、离乡缘由或旅居年数",at("年轻时流落崖州",31900)),
      ],
      people:[huang],
      sources:[wang,tao,southernGazetteer,songjiangGazetteer,yazhouPlan,museum],
    }),
    frame({
      phase:"action",heading:"搭上海船回乡，她靠织崖州被维生",
      when:"元贞年间 · 返乡",area:"海南崖州 · 东南沿海 · 松江乌泥泾",
      bounds:coast,view:[115.2,19.75,.93],physical_map:false,mapLayout:"coastal-journey",
      caption:"海行走向示意 · 原港与停靠地无载",mapPlaces:[yazhou,wuni],
      lead:"让船从海南南部沿海向东北走。旧文只记乘海船归来，图上的虚线用于看方向。",
      spoken:[
        line("海南南部那时已有织花被的手艺。宋代文献写过海南妇女织棉布和花被。后人常把她带回的经验和黎族织艺联系起来，早期文献没有记下她具体向谁学。"),
        line("到了元贞年间，王逢记她搭上海船，从崖州回了乌泥泾。地图只画从海南向东北回江南的走向。哪一处码头上的船，途中停过哪儿，早期记载没有留下。"),
        line("到了乌泥泾，她自己纺棉，织崖州被来维持生活。这一趟带回乡的，最先表现在她每天能拿手里的棉花做成什么。"),
      ],
      actions:[
        light(["yazhou","wuni"],{}, {symbol:"label"}),
        focus("yazhou","island-weaving","loom","海南织艺 · 宋代已有棉布和花被","早期记载没有写黄道婆的师承",at("宋代文献写过海南妇女",1600)),
        {type:"focus-clear",...at("搭上海船",16400)},
        {type:"route",paths:[["yazhou","southBay","southSea","eastCoast","eastSea","northBay","wuni"]],
          tone:"envoy",direction:"从崖州沿海向东北回松江",directionOverall:true,approximate:true,arrow:true,compact:true,
          water:true,traveler:"boat",travelMs:11900,...at("搭上海船",16400)},
        steer("沿海向东北。末端指向乌泥泾一带，路线沿途没有可确定的靠泊点。",[117.0,20.6,.90],at("从海南向东北回江南",21800)),
        focus("wuni","back-to-wuni","loom","乌泥泾 · 纺棉织崖州被","王逢记她用织出的被子维持生活",at("织崖州被来维持生活",35100)),
      ],
      people:[huang],
      sources:[wang,tao,islandWeaving,teacherDebate],
    }),
    frame({
      phase:"action",heading:"乌泥泾已经种棉，取出棉籽却费工",
      when:"元贞年间 · 乌泥泾",area:"松江府东 · 华泾一带",
      mapPlaces:[songjiang,wuni],
      lead:"地图放大到乌泥泾。这里原有棉花，困难在收成之后怎样把棉花变成纱。",
      spoken:[
        line("陶宗仪记，乌泥泾田地薄，地里的收成不够过活，乡人就向闽广一带找来棉种。黄道婆回来以前，村里已经有人种棉。"),
        line("收下的棉花裹着籽。用手把籽一点点剥出来，还要把结在一起的棉絮弹松。陶宗仪说，这一番劳作很费力。新办法先要把这些手上的活做顺，再谈织布和配色。"),
      ],
      actions:[
        light(["songjiang","wuni"],{}, {symbol:"label"}),
        focus("wuni","already-growing-cotton","cotton","乌泥泾 · 早有农户种棉","田薄粮少，乡人另找棉种补生计",at("乡人就向闽广一带找来棉种",4200)),
        focus("wuni","cotton-before-tools","cotton","原来的难处 · 手剥棉籽","剥了籽还要把结成团的棉絮弄松",at("用手把籽一点点剥出来",13600)),
        steer("下一幕看两件工具分别处理棉籽和棉絮。",village,at("新办法先要",24500)),
      ],
      people:[huang,women],
      sources:[tao,wang,craft],
    }),
    frame({
      phase:"action",heading:"两道工序，先让籽落下，再把棉花弹松",
      when:"元代 · 工具原理示意",area:"乌泥泾 · 去籽与弹棉",
      caption:"工具动作参考《王祯农书》· 原理示意",
      mapPlaces:[wuni,guide("wuni","农器图谱","王祯《农书》描述两根轴转动，将棉籽和棉絮分开。弹弓则靠弦的振动把棉絮弹松。画面示意工序，古籍没有黄道婆亲用工具的图样。",farmBook)],
      lead:"看两根滚轴怎样分离棉籽，再看弓弦怎样把结团的棉絮弹开。",
      spoken:[
        line("陶宗仪说，黄道婆教乡人做去籽、弹棉、纺纱、织布的器具。先看去籽。元代王祯写过搅车，两根木轴相对转动，棉絮被带到外侧，棉籽落在另一侧，省下一粒粒手剥的工夫。"),
        line("再看弹棉。弹弓的弦一振，结团的棉絮散开，压实的地方也变蓬松。这是纺纱前的准备。图上画的是王祯所记的工具原理，黄道婆手里那一件长什么样，史料没有留下。"),
      ],
      actions:[
        light(["wuni"]),
        tool("gin","两根木轴相对转动",8150),
        tool("bow","弹弓的弦一振",19200),
      ],
      people:[huang,women],
      sources:[tao,farmBook,craft],
    }),
    frame({
      phase:"action",heading:"棉絮抽成纱，花样在经纬里织出来",
      when:"元代 · 工具原理示意",area:"乌泥泾 · 纺纱与织花",
      caption:"工具和布样为原理示意 · 参照《王祯农书》",
      mapPlaces:[wuni,guide("wuni","织花","《辍耕录》写到不同颜色的纱和提花的方法，并举折枝、团凤和棋局等图样。示意布只显示经纬显色原理。",tao)],
      lead:"先看轮转和牵纱，再看梭子如何带线穿过经线，织出格纹。",
      spoken:[
        line("棉絮整理成小卷以后，纺车一转，手把棉絮一点点牵长、捻紧，纱就绕到锭上。具体用了几根纱锭，记黄道婆的早期文字没写。"),
        line("纺成的纱再上织机。梭子带着横向的纬线，从纵向的经线中穿过。换用不同颜色的纱，再按花样提起经线，布上的颜色和纹路就能变。"),
        line("陶宗仪写到花枝、团凤和棋盘一类图样。能做花被，也能做带子、巾帕。这样的花色是随着丝丝缕缕织进去的。"),
      ],
      actions:[
        light(["wuni"]),
        tool("spin","纺车一转",3800),
        tool("loom","梭子带着横向的纬线",16700),
        tool("cloth","花枝、团凤和棋盘",30000),
      ],
      people:[huang,women],
      sources:[farmBook,tao,craft],
    }),
    frame({
      phase:"action",heading:"她教的是邻家妇女，学会的人回家接着做",
      when:"元代 · 乌泥泾织户",area:"乌泥泾 · 学织妇女 · 外郡买卖",
      caption:"织户与买卖只示关系 · 外郡无具体名单",
      lead:"先看谁把手艺传开，再看织物怎样从各家走到外地。",
      spoken:[
        line("王逢写她教过别家妇女，留下四个字。"),
        line(quote.text,"quote"),
        line("陶宗仪写得更细。既教人做器具，也教人怎样配色、提花。学会的妇女在各自家里继续做。谁哪天来学、怎样拜师，史料没有写。留下来的，是很多人开始用同一套手艺谋生。"),
        line("陶宗仪说，有人把织物卖到外郡，家里的生计慢慢宽裕。记载没写买卖去了哪一州哪一县。能看见的是，先有一个人靠被子维生，后来有一批人靠自己的手也能织出来。"),
      ],
      actions:[
        light(["wuni"]),
        {type:"float",voice:true,...at(quote.text,4200),until:"陶宗仪写得更细",untilAt:7100},
        focus("wuni","teacher-huang","person","黄道婆 · 把做法教给别家妇女","王逢记受教的人不限于同姓",at("既教人做器具",8500)),
        focus("localHomes","women-practice","loom","乌泥泾 · 学织的妇女","回到各家继续纺织，许多人的姓名未留下",at("学会的妇女在各自家里继续做",13900)),
        {type:"textile-sharing",place:"wuni",step:"homes",...at("学会的妇女在各自家里继续做",13900)},
        {type:"focus-clear",...at("把织物卖到外郡",26400)},
        {type:"textile-sharing",place:"wuni",step:"market",...at("把织物卖到外郡",26400)},
        steer("从一户的纺车，到许多织户的生计，再到外地买卖。",village,at("一批人靠自己的手",37200)),
      ],
      people:[huang,women],
      sources:[wang,tao,craft],
    }),
    frame({
      phase:"aftermath",heading:"乡人一起安葬她，祠堂毁了还有人再建",
      when:"元末 · 至正壬寅年（1362年）迁祠",area:"乌泥泾 · 乡民共葬 · 迁祠",
      caption:"祠址不作今地精确指认",
      lead:"还是乌泥泾。先记住为她送葬的乡亲，再看谁把祭祀接了下去。",
      spoken:[
        line("陶宗仪写完乡亲怎样靠这门手艺过活，接着写到黄道婆去世。乡亲合力把她安葬，还给她立祠，逢时节祭祀。","resolution"),
        line("王逢记地方长者赵如珪曾给她立祠。陶宗仪则在旧祠毁后的重立一段，记下了一位赵愚轩。两份文字的次序有差别，但都记住了乡亲们出力的事。"),
        line("按王逢的记载，旧祠后来遭了兵乱。一三六二年，乡人张守中换了一个地方，把祠迁建起来，又请王逢写诗，留下这件事。"),
      ],
      actions:[
        light(["wuni"]),
        focus("wuni","buried-together","person","乌泥泾乡亲 · 合力安葬","《辍耕录》记乡人集体下葬、依时祭祀",at("乡亲合力把她安葬",5300)),
        focus("wuni","zhao-maintains","house","乡里长者赵如珪 · 曾出力立祠","王逢写赵如珪立祠，陶宗仪记赵愚轩重立",at("赵如珪曾给她立祠",13700)),
        focus("wuni","shrine-relocated","stele","1362年 · 张守中迁祠","请王逢撰诗，记下旧祠受兵乱与再建",at("乡人张守中换了一个地方",30000)),
      ],
      people:[person("赵如珪","乌泥泾地方长者","《梧溪集》记他为黄道婆立祠。陶宗仪另把乡人赵愚轩写在毁祠后的重建阶段。"),
        person("张守中","参与复建祭祠的乡人","1362年迁祠，恢复祭祀，并请王逢写诗记下。")],
      sources:[tao,wang],
    }),
    frame({
      phase:"aftermath",heading:"碑和纪念馆之外，还有人把线穿上织机",
      when:"近现代 · 上海徐汇华泾",area:"华泾 · 黄道婆纪念馆 · 手艺传习",
      caption:"今地标示 · 再现的是仍可学到的手艺",mapPlaces:[present,wuni],
      lead:"把目光留在今天的华泾。除了去纪念馆，还可以从织机前的人认识这门手艺。",
      memory:"王逢与陶宗仪分别记录乡亲立祠、纺织与谋生。今华泾有黄道婆纪念馆，国家级非遗传承人康新琴从母亲学艺，华泾仍办技艺活动。",
      spoken:[
        line("今天在上海华泾，还能找到黄道婆纪念馆。对这里的人来说，记她还有一种做法，就是把棉线穿好，把布继续织出来。","resolution"),
        line("乌泥泾手工棉纺织技艺传承人康新琴，小时候跟母亲学纺纱，后来在活动上给人示范。现在华泾还有人学怎样给织机排好经线，再接着学织布。","memory"),
        line("从崖州到松江，王逢记下了她搭海船回乡。回到乌泥泾以后，她教会了别家的妇女，织物出了村，这门手艺也就留在了一户户人家的日子里。"),
        ...(fromJiangnan ? [line("接下来回到元代的江南。往西南到吴兴，看赵孟頫怎样把济南的山水画给周密。")] : []),
      ],
      actions:[
        light(["localMemorial"]),
        focus("localMemorial","visit-huang","stele","华泾 · 黄道婆纪念馆","在乌泥泾今地一带，可以看到当地对她的纪念",at("黄道婆纪念馆",4600)),
        focus("localMemorial","kang-teaches","person","康新琴 · 从母亲学纺纱","国家级非遗传承人，后来为公众示范纺织",at("康新琴，小时候跟母亲学纺纱",15100)),
        focus("localMemorial","loom-continues","loom","今天的华泾 · 整经与织布","社区仍组织学习怎样排经线、用织机",at("现在华泾还有人学",22500)),
        ...(fromJiangnan ? [light(["wuxing"],at("往西南到吴兴",49500)),
          focus("wuxing","after-huang-zhao","pen","下一站 · 吴兴","看赵孟頫画给周密的两座山",at("往西南到吴兴",49500))] : []),
      ],
      people:[person("康新琴","乌泥泾手工棉纺织技艺代表性传承人","幼时随母亲学纺纱，掌握多道工序，后来在公开活动示范。")],
      ...(fromJiangnan ? {relatedStories:[{id:"emotion-v4-zhao-mengfu",label:"接读赵孟頫与《鹊华秋色》"}]} : {}),
      sources:[museum,artisan,pupils,craft],
    }),
  ];
}
