import {arrow,callout,episode,focus,link,original,place,point,say} from "./pre-qin-episode-tools.mjs?v=shaqiu";

export const tianHengId = "emotion-folk-tian-heng";
export const tianHengTitle = "田横和岛上等消息的人";

const record = ["《史记·田儋列传》 · 田横与海岛宾客","https://zh.wikisource.org/zh-hans/史記/卷094"];
const annals = ["《史记·高祖本纪》 · 建汉、初都洛阳与梁王彭越","https://zh.wikisource.org/zh-hans/史記/卷008"];
const luoyangHistory = ["洛阳市人民政府 · 历史沿革","https://www.ly.gov.cn/mlly/lsyg/"];
const jimo = ["《青岛市志·自然地理志》 · 即墨附近的田横岛","https://shandong-chorography.org/database/b2/section/3/article/109/"];
const yuzhou = ["宋《太平寰宇记》卷二十二 · 郁洲记载，国家图书馆藏本","https://upload.wikimedia.org/wikipedia/commons/1/10/NCPSSD-70010716_%E5%A4%AA%E5%B9%B3%E5%AF%B0%E5%AE%87%E8%A8%98%E4%BA%8C%E7%99%BE%E5%8D%B7%E7%9B%AE%E9%8C%84%E4%BA%8C%E5%8D%B7_%E7%AC%AC%E4%BA%94%E5%86%8C.pdf#page=48"];
const geography = ["《钦定大清一统志》卷一三八 · 并载即墨、东海两说","https://zh.wikisource.org/zh-hans/欽定大清一統志_(四庫全書本)/卷138"];
const coastStudy = ["陈为忠〈近代海州湾的港口与城市空间演化研究〉","https://g-city.sass.org.cn/_upload/article/files/2b/41/de7aeaa04071bbf6a666b298e702/1a24a272-a72c-4b9e-88a3-d71866d745a1.pdf"];
const hanyu = ["韩愈《祭田横墓文》","https://zh.wikisource.org/zh-hans/祭田橫墓文"];
const painting = ["《中央大学人文学报》 · 徐悲鸿《田横五百士》图版与馆藏","https://lit.ncu.edu.tw/ncujoh/word/462711272018.pdf#page=31"];

const places = {
  luoyang:place("洛阳 · 汉初国都一带",[112.62,34.73],luoyangHistory,"刘邦初都洛阳，后来西迁。此处标当时的洛阳一带，朝廷召见地点未详。","left"),
  linzi:place("临淄 · 齐都一带",[118.34,36.89],record,"田横重新收拢齐地，立田广为王，自己任相。临淄用于定位齐的中心。"),
  lixia:place("历下 · 今济南一带",[117.00,36.67],record,"齐方撤下防备后，韩信军在历下击破齐军，随后进入临淄。","left"),
  liang:place("梁地 · 今定陶一带作参照",[115.56,35.04],annals,"田横兵败后投奔在梁地的彭越。定陶是彭越受封梁王后的都城，图上用它定位，投奔地点未详。","left"),
  coast:{...place("东部沿海 · 方向示意",[119.78,35.50],record,"《史记》只说田横等人入海住在岛上。这个标记提示海上方向，岛址、出海口和航路均未记明。"),
    extent:[118.85,34.88,120.71,36.12]},
  jimo:{...place("即墨田横岛 · 地方传承",[120.962,36.419],jimo,"今青岛即墨外海的田横岛。地方志把田横故事和这一地名相联，未能由此证实秦汉时的驻地。"),
    extent:[120.86,36.34,121.06,36.50]},
  yuzhou:{...place("郁洲（今云台山） · 古书一说",[119.44,34.69],yuzhou,"《太平寰宇记》把田横所居之岛记作郁洲。对应今连云港云台山一带，旧海岛后来与岸相连。","left"),
    extent:[119.28,34.57,119.59,34.81]},
  shixiang:place("尸乡 · 洛阳偃师一带",[112.77,34.72],record,"《史记》记田横停在尸乡厩置，离洛阳不到三十里。图只标偃师区域，古驿站的确切位置未定。"),
};

const wide=[110.65,32.7,122.3,39.2];
const qi=[114.0,33.65,122.3,38.95];
const coastal=[117.95,33.95,122.15,37.12];
const west=[111.65,33.75,121.5,37.5];
const relay=[112.08,34.36,113.18,35.1];
const modernReference = {physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[]}};
const camera = (id,bounds,start) => ({id:tianHengId+"-"+id,bounds,start});
const tag = (cue,id,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,id,symbol,title,detail,tone),stageLabel,stageDetail});
const view = (cue,text,target) => ({...callout(cue,text),view:target});
const area = (cue,id) => ({...point(cue,id),symbol:"region",tone:"tradition"});
const direction = (cue,from,to,label,traveler,tone="envoy",until) =>
  ({...arrow(cue,[from,to],label,tone,traveler,until),type:"bearing",compact:true,travelMs:3100});

export function tianHengEpisode(quote) {
  return episode(places,[
    {
      phase:"opening",map:"western-han-founded",segment:0,regionalCamera:camera("han",wide,[115.55,35.8,1.06]),
      heading:"汉朝刚建立，齐地还有一位旧王",
      when:"约前202年 · 汉初回望",area:"洛阳 → 齐地",sites:["luoyang","linzi"],
      opening:"从刘邦暂都的洛阳向东看，旧齐的中心在临淄一带。",
      caption:"约前202年 · 汉初疆域",
      spoken:[
        say("上篇讲到刘邦称帝，建立汉朝，后来把朝廷迁到关中。现在回到汉朝刚建立的时候，刘邦还在洛阳。","context"),
        say("从洛阳往东看，临淄是旧齐的都城。秦末反秦时，齐国旧贵族田儋起兵，田荣和田横也在这场变局中掌兵。","context"),
        say("田横是田荣的弟弟。田荣兵败被杀后，田横收拢齐军，立田荣的儿子田广为齐王，自己当了齐相。汉朝建立时，齐地仍有不少人追随田氏。","context"),
      ],
      actions:[
        point("刘邦还在洛阳","luoyang"),
        tag("刘邦还在洛阳","luoyang","fort","洛阳 · 汉初国都","本篇从迁都关中之前讲起","geography","洛阳","刘邦暂都"),
        point("临淄是旧齐的都城","linzi"),
        tag("田横是田荣的弟弟","linzi","person","田横 · 齐相","拥立田广，管齐国政事","ink","齐地","田横掌政"),
      ],
      sources:[record,annals,luoyangHistory],
    },
    {
      phase:"action",map:"chu-han-rivalry",regionalCamera:camera("qi-loss",qi,[118.1,35.6,1.04]),
      heading:"齐地守不住，田横先退到梁地",
      when:"楚汉相争后期 · 齐军失势",area:"历下 → 临淄 · 梁地",sites:["lixia","linzi","liang"],
      opening:"从齐国撤防的历下，跟到田横在梁地投奔彭越。",
      caption:"回望楚汉后期 · 只示来去方向",
      spoken:[
        say("田横为什么会离开齐地？楚汉相争时，刘邦派郦食其去劝齐合汉。田广和田横答应了，撤了历下的防备。韩信仍向东进军，攻破历下，进了临淄。"),
        say("田广和田横认为郦食其欺骗了他们，杀了他。田广兵败，田横后来听说他死了，自立为齐王。汉将灌婴又击败田横，田横退到梁地，投奔彭越。"),
        say("项羽败亡，刘邦封彭越为梁王。《史记》说，田横怕被诛杀，和五百余名追随者入海，住到一座岛上。","resolution"),
      ],
      actions:[
        point("撤了历下的防备","lixia"),
        tag("撤了历下的防备","lixia","letter","历下 · 齐方接受说和后撤防","韩信随后攻入历下、临淄","ink","历下","说和后撤防"),
        direction("韩信仍向东进军","lixia","linzi","韩信军 · 向东入齐","column","army","退到梁地"),
        point("进了临淄","linzi"),
        {type:"focus-clear",cue:"退到梁地"},
        direction("退到梁地","linzi","liang","田横西退 · 梁地方向","party","envoy","和五百余名追随者入海"),
        point("投奔彭越","liang"),
        tag("投奔彭越","liang","person","梁地 · 田横投奔彭越","定陶只作梁地方位参照","geography","梁地","投奔彭越"),
        {type:"focus-clear",cue:"和五百余名追随者入海"},
        direction("和五百余名追随者入海","liang","coast","向海上退 · 方向示意","party"),
        area("住到一座岛上","coast"),
      ],
      sources:[record,annals],
    },
    {
      phase:"action",map:"today",...modernReference,regionalCamera:camera("island-debate",coastal,[120.1,35.06,.98]),
      heading:"海岛有两种指认，史书没留下岛名",
      when:"后世地望 · 对照今日海岸",area:"即墨外海 · 连云港云台山",sites:["jimo","yuzhou"],
      opening:"两个圈标出后世的两种说法，现今海岸线用来找方位。",
      caption:"两处后世指认 · 岛址未定",
      spoken:[
        say("《史记》只写他们入海住在岛上，没记岛名。先看北面的青岛即墨。今天的田横岛在那里，地方志记下这套传承。"),
        say("再往南看连云港。宋代《太平寰宇记》把当年的岛记作郁洲，也就是今云台山一带。古郁洲曾在海里，后来才接上陆地。"),
        say("清代《大清一统志》也把两说放在一起，存疑。接下来的虚线只标来去方向，田横从哪里上岸、汉使从哪个港口出海，史书都没记。","memory"),
      ],
      actions:[
        area("北面的青岛即墨","jimo"),
        tag("田横岛在那里","jimo","boat","即墨田横岛 · 地方传承","今山东青岛外海","tradition","即墨","地方传承"),
        area("再往南看连云港","yuzhou"),
        tag("把当年的岛记作郁洲","yuzhou","book","郁洲 · 古书记载的一说","今连云港云台山一带","tradition","郁洲","宋代记载"),
        {type:"focus-clear",cue:"把两说放在一起"},
      ],
      sources:[record,jimo,yuzhou,coastStudy,geography],
    },
    {
      phase:"action",map:"western-han-founded",segment:0,regionalCamera:camera("summons",wide,[116.55,35.15,1.02]),
      heading:"汉使两次来召，田横先推了",
      when:"约前202年 · 汉朝召田横",area:"洛阳 → 东部沿海",sites:["luoyang","coast"],
      opening:"从洛阳往东看两次传命。第一回赦免招来，第二回明确说会用兵。",
      caption:"只标传命方向 · 出海口不详",
      spoken:[
        say("刘邦为什么要找田横？《史记》说，刘邦知道田氏兄弟经营过齐地，又有不少齐人归附，担心他留在海上，日后再生变乱。朝廷先派汉使赦免他，召他到洛阳。"),
        say("田横请留在岛上做平民。他说自己杀过刘邦的使者郦食其，而郦食其的弟弟郦商正在做汉将，怕去后被报复。"),
        say("刘邦告诫郦商不得伤害来人，又派使者持节去召。这次说得更重，来就可以封王或侯，不来就出兵。田横答应去了。"),
      ],
      actions:[
        point("刘邦为什么要找田横","luoyang"),
        tag("刘邦为什么要找田横","luoyang","person","刘邦 · 担心齐地再生变乱","朝廷先赦免田横并召他入朝","geography","洛阳","先赦后召"),
        {type:"focus-clear",cue:"朝廷先派汉使"},
        direction("朝廷先派汉使","luoyang","coast","第一次 · 赦免召见","letter","envoy","又派使者持节"),
        area("请留在岛上做平民","coast"),
        tag("请留在岛上做平民","coast","person","田横 · 请求留在岛上","担心与汉将郦商的旧怨","ink","岛上","请留为民"),
        {type:"focus-clear",cue:"又派使者持节"},
        direction("又派使者持节","luoyang","coast","第二次 · 来则封爵","staff","planned"),
      ],
      sources:[record,annals],
    },
    {
      phase:"action",map:"western-han-founded",segment:0,regionalCamera:camera("travel",west,[116.3,35.33,1.11]),
      heading:"同行只有两人，车停在尸乡驿站",
      when:"约前202年 · 田横赴召",area:"东部沿海 → 尸乡 · 洛阳在前",sites:["coast","shixiang","luoyang"],
      opening:"五百余人留在海岛。跟田横往西走的，史书记了两个人。",
      caption:"西行方向示意 · 尸乡为区域约位",
      spoken:[
        say("田横带两个宾客坐传车西行，其他人留在岛上。走到尸乡驿站时，离洛阳已经不到三十里。"),
        say("据《史记》，田横对两个同行的人说，他和刘邦曾经都称王。如今要向刘邦称臣，还要与郦商同朝。即便郦商遵诏不报仇，他自己也有愧。"),
        say("田横在驿站自尽。两名宾客随使者去洛阳，把消息带到刘邦面前。他们俩的名字，《史记》没有记。","resolution"),
      ],
      actions:[
        area("两个宾客坐传车西行","coast"),
        direction("两个宾客坐传车西行","coast","shixiang","田横赴洛阳 · 向西","cart","planned","田横在驿站自尽"),
        point("走到尸乡驿站","shixiang"),
        tag("走到尸乡驿站","shixiang","house","尸乡 · 距洛阳不到三十里","传车在驿站停下","geography","尸乡","传车停下"),
        view("走到尸乡驿站","这一站在洛阳以东。图标偃师一带，驿站原址未定。",[113.2,34.87,1.62]),
        tag("田横在驿站自尽","shixiang","person","田横 · 死在赴召途中","随行的两名宾客继续去洛阳","ink","田横","死于途中"),
        point("去洛阳","luoyang"),
      ],
      sources:[record,luoyangHistory],
    },
    {
      phase:"action",map:"western-han-founded",segment:0,regionalCamera:camera("news",wide,[116.65,35.15,1.04]),
      heading:"葬礼之后，汉使再到海岛",
      when:"约前202年 · 田横死后",area:"洛阳一带 → 东部沿海",sites:["luoyang","coast"],
      opening:"先看随行二客的结局，再把地图移回留在岛上的人。",
      caption:"据《史记》讲述 · 岛址未定",
      spoken:[
        say("《史记》说，刘邦用王礼安葬田横，授同行二客都尉。葬礼以后，两个人也在田横墓旁自尽了。"),
        say("刘邦听说海岛上还留着五百来人，再派使者去召。等汉使到了岛上，留在那里的人才听到田横已经去世。"),
        say("《史记》记他们听到死讯后也都自尽了。留下的是一个合计的人数。他们各自叫什么、去留怎样商量，书上没有写。","resolution"),
      ],
      actions:[
        point("用王礼安葬田横","luoyang"),
        tag("两个人也在田横墓旁","luoyang","person","随行二客 · 葬后自尽","二人姓名无载","ink","随行二客","葬后去世"),
        {type:"focus-clear",cue:"再派使者去召"},
        direction("再派使者去召","luoyang","coast","死讯向东 · 汉使再往","letter"),
        area("留在那里的人才听到","coast"),
        tag("听到死讯后","coast","resident","岛上宾客 · 史书只记合数","个人姓名和去留经过无载","ink","岛上宾客","收到死讯"),
      ],
      sources:[record,annals],
    },
    {
      phase:"aftermath",map:"today",...modernReference,regionalCamera:camera("memory",relay,[112.67,34.72,1.01]),
      heading:"名字没留下，后人仍在追问那些人的去留",
      when:"唐贞元十一年至近代 · 后世记忆",area:"洛阳偃师 · 韩愈与徐悲鸿",sites:["shixiang"],
      opening:"地图停在偃师一带。从史书转到唐人的祭文，再到近代绘画。",
      caption:"偃师一带 · 墓址未作实定",
      spoken:[
        say("唐代韩愈经过田横墓，写了一篇祭文。他想知道，跟着田横的人那么多，为什么谁也没能把他救下来。","memory"),
        say(quote.text,"quote"),
        say("到了近代，徐悲鸿用油画《田横五百士》画送别。画里的神态与服饰来自画家的构思。隔着一千多年，一篇祭文、一幅画，仍把没有留下名字的人带回了故事里。","memory"),
        say("田横退到海上以后，齐地留在汉朝手里。接下来回到汉初，看看另一位做过齐王的人，韩信。","resolution"),
      ],
      actions:[
        area("韩愈经过田横墓","shixiang"),
        tag("写了一篇祭文","shixiang","book","韩愈 · 《祭田横墓文》","追问宾客为何没能挽回田横","memory","唐代","韩愈过墓"),
        original(quote,"到了近代"),
        tag("徐悲鸿用油画","shixiang","book","徐悲鸿 · 《田横五百士》","近代画作中的送别","memory","近代","油画送别"),
      ],
      relatedStories:[link("emotion-v4-han-xin","韩信 · 从赵齐战场到长乐宫")],
      sources:[record,hanyu,painting],
    },
  ],{eraLabel:"秦汉",shortLabels:true});
}
