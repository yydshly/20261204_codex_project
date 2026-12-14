import {place,words,at,until,label,focus,steer,clear,route,guide,person} from "./late-ming-frames.mjs";

export const daiMingshiId = "emotion-v4-dai-mingshi";

const bio = ["《清史稿》卷四八四 · 戴名世","https://zh.wikisource.org/zh-hans/清史稿/卷484#戴名世"];
const letter = ["戴名世《与余生书》通行文字","https://www.guwendao.net/shiwenv_d87e84518908.aspx"];
const manuscript = ["识典古籍 · 《南山集》序与目录","https://www.shidianguji.com/zh/book/CADAL02027574/chapter/1l3h4z3xt56a2"];
const imprint = ["笠井直美《吴郡宝翰楼初探》· 尤氏跋与刊刻","https://www11.ihp.sinica.edu.tw/storage/w2_file/4629jCEdXuM.pdf#page=5"];
const edict = ["《清圣祖实录》卷二四八 · 刑部拟议与清廷发交复议","https://zh.wikisource.org/zh-hans/清實錄/聖祖仁皇帝實錄/卷248"];
const caseHistory = ["《文史哲》论文 · 《南山集》案与桐城戴氏家族的衰落· 供词与判决","https://www.lhp.sdu.edu.cn/__local/2/91/7B/F30AFF0A14C851397C07B134DC8_248BBED6_DB361B.pdf#page=80"];
const family = ["《文史哲》· 杨千木收殓、方苞追记与戴氏宗谱","https://www.lhp.sdu.edu.cn/__local/2/91/7B/F30AFF0A14C851397C07B134DC8_248BBED6_DB361B.pdf#page=85"];
const editions = ["《续修四库全书总目提要》卷五〇二 · 《南山集》版本","https://www.shidianguji.com/book/XXSK0000/chapter/1mm1365dvuply"];
const rediscovery = ["钟扬、顾海等 · 桐城《戴氏宗谱》中戴名世、方苞佚文两则","https://ccj.pku.edu.cn/Article/info?aid=286664145"];
const yongli = ["湖南省档案局 · 南明永历政权与留存诰敕","https://sdaj.hunan.gov.cn/sdaj/hxdydzjzgzb/202405/t20240520_33306811.html"];
const yunnan = ["云南省民政厅 · 昆明地名及永历帝入昆明","https://ynmz.yn.gov.cn/cms/dimingfengcai/11216.html"];
const fangClan = ["安徽大学古籍整理出版办公室 · 方登峄、方式济与卜魁","https://www.ahu.edu.cn/_t992/2026/1104/c15129a404965/page.htm"];
const ningan = ["宁安市人民政府 · 宁安地名沿革与宁古塔","https://ningan.gov.cn/nasrmzf/c104745/202505/c03_565575.shtml"];

const scene = {places:{
  jiangyin:place("江阴",120.267,31.909),
  jiangning:place("江宁 · 今南京",118.79,32.05),
  tongcheng:place("桐城 · 戴名世故里",116.951,31.036),
  anqing:place("安庆 · 长江北岸",117.06,30.54),
  fuzhou:place("福州 · 隆武政权",119.30,26.07),
  zhaoqing:place("肇庆 · 永历政权在广东建立",112.46,23.05),
  guizhou:place("贵州西南 · 永历政权活动区",105.43,25.55),
  kunming:place("昆明 · 永历政权曾驻",102.71,25.05),
  beijing:place("京师 · 今北京",116.39,39.91),
  ningguta:place("宁古塔一带 · 今黑龙江宁安",129.47,44.35),
  bukui:place("卜魁 · 今黑龙江齐齐哈尔",123.96,47.35),
}};
const tong = guide("tongcheng","桐城","今安徽桐城。戴名世是桐城人，南山冈是他后来还居的地方，本图用故乡作约位。",editions);
const nanking = guide("jiangning","江宁","今南京。戴名世曾寓居这里，尤氏也在此向他学文章。刻印的店址不详。",imprint);
const capital = guide("beijing","京师","戴名世任翰林院编修、朝廷审理和1713年处决，均取京师城区约位。",caseHistory);
const southwest = guide("kunming","滇黔 · 昆明一带","滇黔指云南和贵州。戴名世是在书里追问永历朝廷在西南的往事。",yunnan);
const northeasterly = guide("ningguta","宁古塔一带","刑部最初拟把一部分涉案者或家属遣往宁古塔等地，图上取今黑龙江宁安一带。",ningan);
const bukuiGuide = guide("bukui","卜魁","今黑龙江齐齐哈尔一带。方孝标之子方登峄后来死于卜魁戍地，具体行路不详。",fangClan);
const dai = person("戴名世","桐城人，先授徒卖文，后入翰林院","访求明末文献与见闻、写《与余生书》。因文集获罪，在京师被处斩。");
const you = person("尤云鹗","戴名世的门生","资助刊印《南山集》，听说追查后自首，免于死刑。");
const fang = person("方苞","同乡文友、作序人","和方孝标同宗，为戴名世的文集作序，因案下狱。获释后仍追记戴名世散佚的文稿。");
const xiaobiao = person("方孝标","桐城人，《滇黔纪闻》的作者","记下明清之际西南往事。案发时已经去世，其著作和家人仍被追究。");
const lowerYangtze = [115.7,29.6,122.4,33.05];
const south = [100.35,21.1,122.3,33.2];
const capitalArea = [113.6,29.9,121.2,41.9];
const northeast = [112.3,37.5,133.5,49.2];
const qingNote = "沿用清代1700年例 · 标注时间以本幕为准";
const scheme = (active,place,rows,timing)=>({type:"person-chain",place,rows,active,...timing});
const production = [
  {name:"戴名世",event:"文章与书信"},
  {name:"尤云鹗",event:"出资刊印"},
  {name:"方苞",event:"为文集作序"},
];
const manuscripts = [
  {name:"犁支",event:"亲历见闻"},
  {name:"余生",event:"写下口述"},
  {name:"方孝标",event:"《滇黔纪闻》"},
  {name:"戴名世",event:"对读文字"},
];
const copyHistory = [
  {name:"旧刻本",event:"仍有印本流传"},
  {name:"抄本",event:"吴氏、许氏藏本"},
  {name:"戴钧衡",event:"搜取旧本编校"},
  {name:"后印本",event:"再排印与校勘"},
];

function frame({phase,heading,when,area,lead,spoken,caption=qingNote,bounds=lowerYangtze,
  view=[118.24,31.43,1.03],mapPlaces=[tong],physical_map=false,...visual}) {
  return {
    phase,scene,map:"qing-south",segment:2,heading,orientation:{when,area,eraLabel:"清 · 康熙"},
    spoken,caption,physical_map,mapLayout:"archive-story",mapGuide:{opening:lead,places:mapPlaces},
    regionalCamera:{id:daiMingshiId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,
    speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*240+420,1200),...visual,
  };
}

export function daiMingshiEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"从江阴往长江上游，去找一个写旧事的人",
      when:"清初至康熙年间",area:"江阴 · 江宁 · 安庆 · 桐城",mapPlaces:[tong,nanking],
      lead:"沿长江向西找安庆，再向北看桐城。底图采用清代1700年例，江阴是上一篇的地名锚点。",
      spoken:[
        words("上一回，江阴城破以后，地方的守城记留下了城中人的经历。现在沿长江向西，经江宁到安庆附近，再往北就是桐城。隔了几十年，这里有人也在找明末的记载，他叫戴名世。","context"),
        words("戴名世是桐城人，年轻时靠教书和卖文章过日子。他想追记明末清初发生过的事。南明的几个朝廷相继覆亡之后，知情的人渐少，一些人手里还有书，却不愿拿出来刊刻。"),
        words("他有一封写给余生的信，讲的就是怎样把见过的人和留下的文字对在一起。"),
      ],
      actions:[
        label(["jiangyin","jiangning","anqing","tongcheng"]),
        route(["jiangyin","jiangning","anqing","tongcheng"],"geography","地图接续 · 江阴向西到桐城",at("现在沿长江向西",6500),
          {traveler:"direction",travelMs:5300,...until("戴名世是桐城人",19800)}),
        steer("从江阴和江宁往西，过安庆附近，再向北看桐城。",[117.95,31.33,1.05],at("再往北就是桐城",11800)),
        focus("tongcheng","dai-in-tongcheng","person","戴名世 · 桐城读书人","教书、卖文，访求明末记载",at("他叫戴名世",18200),"civilian"),
        focus("tongcheng","searches-for-records","book","民间的明末旧书和手稿","戴名世在信里提到禁忌与传本日渐散失",at("一些人手里还有书",33000),"civilian"),
        focus("tongcheng","letter-to-yu","letter","《与余生书》","戴名世请余生转记西南的亲历见闻",at("一封写给余生的信",39400),"civilian"),
      ],
      people:[dai],sources:[bio,letter,manuscript],
    }),
    frame({
      phase:"action",heading:"两份西南见闻，为什么值得对着读？",
      when:"书信追述1645年以后的南明往事",area:"江宁 · 福州 · 肇庆 · 滇黔",
      bounds:south,view:[112.62,27.65,1.03],mapPlaces:[nanking,southwest,tong],
      caption:"1700年例定位 · 地点签标南明政权",
      lead:"地图先标书信提到的南明政权与所在，再回桐城看两份记述怎样会到一封信里。",
      spoken:[
        words("先看信中那几个年号。南京有弘光，福州有隆武，永历政权在广东肇庆建立，后来又到了云南、贵州一带。滇是云南，黔是贵州。这些是戴名世想弄明白的旧事。"),
        words("僧人犁支说自己做过永历朝的宦官，把滇黔见闻讲给余生。戴名世想当面问，赶到时人已经走了，便请余生把听到的话写下来。"),
        words("他还找到同乡方孝标写的《滇黔纪闻》，拿来同口述比照。两边有说得一样的地方，也有对不上的地方。他怕再没人去问，这些材料就会永远散失。"),
        ...(quote?[words(quote.text,"quote")]:[]),
      ],
      actions:[
        label(["jiangning","fuzhou","zhaoqing","kunming","tongcheng"]),
        focus("jiangning","era-hongguang","official","南京 · 弘光","上一篇南京失守前的南明朝廷",at("南京有弘光",2500)),
        focus("fuzhou","era-longwu","official","福州 · 隆武","戴名世的书信把它与南京弘光分开写",at("福州有隆武",3700)),
        focus("zhaoqing","era-yongli","official","广东肇庆 · 永历政权建立","其后在广西、滇黔等地活动",at("永历政权在广东肇庆建立",5000),"civilian"),
        route(["zhaoqing","guizhou","kunming"],"geography","由两广看向滇黔 · 分时地望",at("后来又到了云南、贵州一带",8300),
          {traveler:"direction",...until("僧人犁支说",15000)}),
        focus("kunming","yunnan-guizhou-memory","book","滇黔 · 云南与贵州","书中记述的西南区域",at("滇是云南，黔是贵州",11400)),
        clear(at("僧人犁支说",15000)),
        steer("从书中所写的西南移回桐城，比较两条材料。",[114.47,29.07,1.13],at("僧人犁支说",15000)),
        scheme(0,"tongcheng",manuscripts,at("僧人犁支说",15000)),
        scheme(1,"tongcheng",manuscripts,at("请余生把听到的话写下来",23900)),
        scheme(2,"tongcheng",manuscripts,at("同乡方孝标写的",29000)),
        scheme(3,"tongcheng",manuscripts,at("拿来同口述比照",32400)),
        ...(quote?[{type:"float",voice:true,...at(quote.text,47800)}]:[]),
      ],
      people:[dai,xiaobiao,person("犁支","《与余生书》提到的僧人","自称曾在永历朝做宦官。戴名世未能当面问他，线索由余生转述。"),
        person("余生","戴名世写信的对象","听犁支讲滇黔旧事，按戴名世所请留下书面转述。")],
      sources:[letter,bio,yongli,yunnan],
    }),
    frame({
      phase:"action",heading:"抄本怎样从师生之间变成一部印书？",
      when:"约1701—1709年 · 刊印与入仕",area:"桐城 · 江宁 · 京师",
      bounds:capitalArea,view:[117.85,34.42,1.0],
      caption:"江宁标师生往来地 · 刻坊与送书线路未详",
      lead:"书页符号表示刊印和流传。人向北的箭头到京师，说明戴名世后来的去向。",
      mapPlaces:[tong,nanking,capital],
      spoken:[
        words("戴名世在江宁住过。门生尤云鹗在那里向他学文章。康熙四十年前后，尤云鹗把所藏抄本挑出来，出钱付刻，书名叫《南山集偶钞》。方苞等人给文集作了序。"),
        words("印出来的书里有论说、传记，还有那封写给余生的信。读者能读到原来散在抄本里的旧事。书具体在哪家作坊刻、经谁的手卖到什么地方，资料没有一一留下。"),
        words("一七零九年，戴名世在京师应试，殿试中了第二名，入翰林院任编修。先前印出去的文集，后来又跟他的名字一起出现在一道奏疏里。"),
      ],
      actions:[
        label(["tongcheng","jiangning","beijing"]),
        scheme(0,"jiangning",production,at("戴名世在江宁住过",0)),
        scheme(1,"jiangning",production,at("尤云鹗把所藏抄本挑出来",10100)),
        scheme(2,"jiangning",production,at("方苞等人给文集作了序",15500)),
        focus("jiangning","nanshan-printed","book","《南山集偶钞》 · 由抄到刻","尤云鹗出资，印书地点取往来地江宁",at("印出来的书里有论说",19300),"civilian"),
        clear(at("一七零九年",35200)),
        route(["tongcheng","beijing"],"envoy","从江南看向京师 · 应试地",at("戴名世在京师应试",36500),
          {traveler:"party",travelMs:5500}),
        steer("随应试方向向北，看京师的翰林院。",[117.45,37.25,1.13],at("戴名世在京师应试",36500)),
        focus("beijing","dai-enters-hanlin","official","1709年 · 戴名世任翰林院编修","殿试一甲第二名",at("入翰林院任编修",42100)),
      ],
      people:[dai,you,fang],sources:[bio,imprint,manuscript,editions],
    }),
    frame({
      phase:"action",heading:"同一封信，进了刑部的案卷",
      when:"1711年起 · 赵申乔奏劾，朝廷查办",area:"京师 · 桐城与江南",
      bounds:[114.0,29.0,122.0,41.5],view:[116.94,37.1,1.09],
      caption:"北京取案发城市约位 · 图上线条表示案件牵连",
      lead:"先看奏疏和书里的年号，再看哪些人被查问。",
      mapPlaces:[capital,tong,nanking],
      spoken:[
        words("一七一一年，负责监察的都御史赵申乔上奏，说《南山集》的文字有悖逆之处。朝廷把戴名世下狱。书信里写到的弘光、隆武、永历，原来是为了分辨各段历史，办案时却被当成了不承认清朝正统的罪证。"),
        words("追查又连到两处。一处是戴名世引过的《滇黔纪闻》。方孝标已经去世，刑部仍要追究他的文字和家人。另一处是印书和作序。方苞被关进狱里。尤云鹗听到追查的消息，到京师自首。"),
      ],
      actions:[
        label(["beijing","tongcheng","jiangning"]),
        focus("beijing","zhao-memorial","tablet","1711年 · 赵申乔奏劾","都御史是主管监察的官员",at("都御史赵申乔上奏",4500),"army"),
        focus("beijing","letter-as-evidence","book","《与余生书》 · 年号与引用成了罪证","案卷以《南山集》和《孑遗录》定拟",at("书信里写到的弘光",13000),"army"),
        route(["beijing","tongcheng"],"custody","案件牵连 · 桐城方家",at("一处是戴名世引过的",26900),
          {traveler:"direction",...until("另一处是印书和作序",37700)}),
        focus("tongcheng","fang-family-targeted","house","方孝标已死 · 家人仍被追究","地图标出桐城故乡一带",at("追究他的文字和家人",35800),"army"),
        focus("beijing","fang-jailed","custody","方苞 · 因作序及同宗关系下狱","狱址取京师约位",at("方苞被关进狱里",40300),"army"),
        focus("beijing","you-surrenders","person","尤云鹗 · 刻书案中自首","听说追查后在京师出首",at("到京师自首",47800),"civilian"),
      ],
      people:[dai,xiaobiao,fang,you,person("赵申乔","都御史，主管监察","1711年上奏弹劾戴名世的文集，案子随后由朝廷追查。")],
      sources:[bio,edict,caseHistory,imprint],
    }),
    frame({
      phase:"action",heading:"判下来以后，有人没回家，有人被遣往东北",
      when:"1713年 · 发落及其后",area:"京师 · 宁古塔 · 卜魁",
      bounds:northeast,view:[119.6,41.94,1.03],
      caption:"地点分属初拟与实际发遣 · 虚线仅表示东北方向",
      lead:"宁古塔是刑部初拟地点之一。卜魁图上标的是一名亲属后来有记录的戍地。",
      mapPlaces:[capital,northeasterly,bukuiGuide],
      spoken:[
        words("刑部起初拟了重刑，连亲属也要一同处罚，还提出把一部分人发往宁古塔等地。到一七一三年，康熙改了部分判决。戴名世在北京被处斩，方苞获释，尤云鹗也免了死罪。","resolution"),
        words("得到免死的人，有的仍要远离故乡。方孝标的儿子方登峄等人，带着妻儿被遣往黑龙江。看东北方向的卜魁，就是今天齐齐哈尔一带。方登峄和跟他同去的儿子方式济，都死在当地。"),
        words("在桐城，留下的一家人仍要料理亲人的后事。接下来跟着送灵的人，往南回到他的故乡。"),
      ],
      actions:[
        label(["beijing","ningguta","bukui"]),
        focus("ningguta","initial-ningguta","letter","宁古塔等处 · 刑部初拟安插地","取今黑龙江宁安一带",at("发往宁古塔等地",8900),"army"),
        focus("beijing","dai-executed","tablet","1713年 · 戴名世在京师被处斩","方苞获释，尤云鹗免死",at("戴名世在北京被处斩",16100),"army"),
        route(["beijing","bukui"],"custody","判处之后 · 东北发遣方向",at("被遣往黑龙江",29200),
          {traveler:"direction",travelMs:4800}),
        steer("向东北看卜魁和宁古塔。一处是拟议地点，一处有亲属的戍地记录。",[123.27,44.71,1.11],at("看东北方向的卜魁",31800)),
        focus("bukui","fang-exile-bukui","house","卜魁 · 方登峄后来死于此地","今齐齐哈尔一带",at("方登峄和跟他同去的儿子",37500),"army"),
      ],
      people:[dai,fang,you,person("方登峄与家人","方孝标之子及随行妻儿","判决免死，遣往黑龙江。方登峄和儿子方式济都死在卜魁，其他家人的个别经历未详。")],
      sources:[bio,edict,caseHistory,fangClan,ningan],
    }),
    frame({
      phase:"action",heading:"朋友筹钱收殓，亲属把灵柩送回桐城",
      when:"1713—1719年 · 归葬与追记",area:"京师 · 桐城南山一带",
      bounds:capitalArea,view:[116.93,35.94,1.02],
      caption:"京师、桐城为史载两端 · 未知中途站点",
      lead:"跟着扶柩的人回桐城，再看方苞写下的一叠散失文稿。",
      mapPlaces:[capital,tong],
      spoken:[
        words("戴名世死后，友人杨三桐，也叫杨千木，和门生沈培福凑钱替他收殓。从弟戴辅世后来扶灵柩南归，将他安葬在桐城南山砚庄附近。"),
        words("几年后，方苞再看到戴名世给自己父亲写的传记，记下一段消息。戴家原来留了一叠手稿，给人带去了。手稿究竟还在不在，他也没能确认。"),
        words("之后找文稿的人，只能循着别人抄过、留过的纸页追查。"),
      ],
      actions:[
        label(["beijing","tongcheng"]),
        focus("beijing","friends-collect-remains","person","杨三桐、沈培福 · 筹钱收殓","一人是友人，一人是门生",at("凑钱替他收殓",8300),"civilian"),
        route(["beijing","tongcheng"],"survivors","戴辅世扶柩 · 从京师南归桐城",at("戴辅世后来扶灵柩南归",10500),
          {traveler:"cart",travelMs:5400}),
        steer("随送灵的方向南移到桐城。砚庄只取故乡南山一带。",[117.2,33.82,1.10],at("将他安葬在桐城",14700)),
        focus("tongcheng","buried-in-tongcheng","stele","戴辅世 · 扶柩归葬","安葬在桐城南山砚庄附近",at("安葬在桐城南山砚庄附近",14700),"civilian"),
        focus("tongcheng","fang-remembers-pages","book","方苞追记 · 戴家手稿散佚","是否尚存，方苞记下了两种说法",at("戴家原来留了一叠手稿",25500),"aftermath"),
      ],
      people:[fang,person("杨三桐与沈培福","筹钱收殓的友人和门人","家族研究记两人出资为戴名世办理收殓。"),
        person("戴辅世","戴名世从弟","从京师扶柩回故乡，把灵柩葬在南山砚庄附近。")],
      sources:[family,caseHistory,rediscovery,editions],
    }),
    frame({
      phase:"aftermath",heading:"被查毁的书，为什么还能读到？",
      when:"道光年间及后来 · 旧刻本与散稿再辑",area:"桐城 · 《南山集》传本",
      bounds:[115.95,30.29,118.05,31.93],view:[117.05,31.03,1.13],physical_map:true,mapLayout:"archive-cover",
      caption:"桐城作传本线索的锚点 · 书影为后来印本",
      lead:"从旧刻与抄本到后人的编校。从书影可打开藏本信息。",
      spoken:[
        words("官府曾下令查毁书版和印本。还有一些旧刻、抄本和宗谱把文章留了下来。道光年间，桐城人戴钧衡找到吴氏、许氏所藏的本子，又拿旧刻对照，重新编成一部集子。","memory"),
        words("看书影，这是后来印的《戴南山集》，中国国家图书馆留有扫描。它让我们看见，眼前这一册书经过了别人的保存和重编。方苞惦念的那一叠手稿，最终去向仍没有确切记载。"),
        words("写到这里，清初的旧书案告一段落。戴名世没能看到后人为他重编文集。散出去的抄本，后来还有人愿意找，愿意读。"),
      ],
      actions:[
        label(["tongcheng"]),
        scheme(0,"tongcheng",copyHistory,at("还有一些旧刻、抄本和宗谱",8000)),
        scheme(1,"tongcheng",copyHistory,at("找到吴氏、许氏所藏的本子",15800)),
        scheme(2,"tongcheng",copyHistory,at("重新编成一部集子",21700)),
        {...scheme(3,"tongcheng",copyHistory,at("看书影",24700)),beat:"dai-surviving-edition"},
      ],
      relatedStories:[{id:"emotion-v4-huang-zongxi",label:"延伸 · 也在记录明清易代的黄宗羲"},
        {id:"emotion-v4-cao-xueqin",label:"沿时间线 · 曹雪芹与《红楼梦》"},
        {id:"emotion-hero-guan-chen",label:"全史概览接读 · 关天培与陈化成"}],
      people:[person("戴钧衡","道光年间的桐城编书人","寻找吴氏与许氏藏本，同早期刻本互校，重新编集。")],
      sources:[editions,rediscovery,family,
        ["中国国家图书馆藏《戴南山集》民国印本","https://commons.wikimedia.org/wiki/File:NLC416-14jh001744-65361_戴南山集.pdf"]],
    }),
  ];
}
