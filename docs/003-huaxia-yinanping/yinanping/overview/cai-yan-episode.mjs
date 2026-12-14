import {xuchang} from "./bao-chu-episode.mjs";
import {chenliu} from "./guo-jia-zhou-yu-episode.mjs";
import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const caiYanId = "emotion-horizon-cai-wenji";
export const caiYanTitle = "蔡琰 · 回来的人与留下的书";
const cai = ["《后汉书》卷八十四·蔡琰传与所录《悲愤诗》","https://zh.wikisource.org/zh-hans/後漢書/卷84#蔡文姬"];
const yong = ["《后汉书》卷六十下·蔡邕传","https://zh.wikisource.org/zh-hans/後漢書/卷60下#蔡邕"];
const annals = ["《后汉书》卷九·孝献帝纪·兴平","https://zh.wikisource.org/zh-hans/後漢書/卷9#興平"];
const xiongnu = ["《后汉书》卷八十九·南匈奴列传","https://zh.wikisource.org/zh-hans/後漢書/卷89"];
const migration = ["王兴锋《论东汉南匈奴单于庭驻地的四次迁徙》","https://zgld.cbpt.cnki.net/portal/journal/portal/client/paper/cae6d823b61f66161bce67b5fa7c81a0"];
const study = ["《文史哲》2017年第6期·蔡琰归年、地望与诗作讨论","https://www.lhp.sdu.edu.cn/images/20170606.pdf#page=25"];
const painting = ["台北故宫馆藏·传李唐《文姬归汉图》册","https://digitalarchive.npm.gov.tw/Collection/Detail/206?dep=P"];
const artStudy = ["《故宫文物月刊》·传李唐《文姬归汉图》册的补缀与重绘","https://www.npm.gov.tw/NewChineseArtDownload.ashx?bid=5204#page=2"];
const luMeng = ["《三国志》卷五十四·吕蒙传","https://zh.wikisource.org/zh-hans/三國志/卷54#呂蒙"];
const place = (name,coords,source,description,labelSide="left",mapName=name.split(" · ",1)[0]) =>
  ({...storyPlace(name,coords,source,description,labelSide),mapName});
const places = {
  xuchang,
  chenliu:{...chenliu,description:"蔡琰与父亲蔡邕的籍贯为陈留。此点辨认郡域方向，蔡琰被掳与返抵的确址未载。"},
  luoyang:place("洛阳 · 东汉旧都",[112.62,34.73],annals,"东汉原都。汉献帝在此前已由洛阳西迁长安。","left"),
  changan:place("长安 · 兴平年间朝廷所在",[108.86,34.30],annals,"李傕、郭汜相争，汉献帝当时在长安。这里只标汉末乱局的背景点。","right"),
  meiji:place("美稷 · 南单于庭旧地",[111.12,39.65],migration,"约在今内蒙古准格尔旗一带。是南匈奴旧单于庭的方向参照，蔡琰住地未定。","left"),
  pingyang:place("河东平阳 · 今临汾一带",[111.52,36.09],xiongnu,"南单于于扶罗一部在汉末留居河东一带。此处只作历史地望参照。","left"),
  south:place("南匈奴部众 · 区域示意",[110.8,37.85],study,"南匈奴部众分驻不同地方。方向箭头指这一带，不指认左贤王具体住处。","left","南匈奴一带"),
  central:place("中原方向 · 不指一座城",[113.6,34.55],cai,"箭头这一端指中原。使者从哪里出发，蔡琰在哪遇掳、在哪交接，传文均未详。","right","中原一带"),
  hall:place("求赦与缮书 · 场所未详",[113.3,34.35],cai,"界面将堂上问答和缮写过程放在中原背景上示意，原记录没有具体官署或家宅地址。","left","中原一带"),
  taipei:place("台北故宫 · 今日可看馆藏",[121.549,25.102],painting,"此处标今天的馆藏地点。传李唐《文姬归汉图》册是后世绘画，可在院方数字典藏看各开。","left","台北故宫"),
  jiangling:place("江陵 · 今湖北荆州一带",[112.23,30.33],luMeng,"219年孙权一方夺取江陵。此处是下一篇的地图位置。","left"),
};
const old = {map:"han-breakup",mapLayout:"cai-yan-return"};
const wide = [99.7,25.6,125.2,44.8];
const centralBounds = [105.9,28,119.3,39.1];
const camera = (phase,bounds,start) => ({id:caiYanId+"-"+phase,bounds,start});
const frontier = camera("frontier",wide,[110.95,34.84,1.46]);
const hallCamera = camera("hall",centralBounds,[113.0,32.9,1.92]);
const based = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const clearChain = cue => ({type:"person-chain-clear",cue});
const clear = cue => ({type:"focus-clear",cue});
const caption = (cue,text) => ({type:"note",cue,text});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,path,direction,tone,traveler,travelMs,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs,until,approximate:true,arrow:true,compact:true,
});
const passage = (cue,until,labels,icons,symbol) =>
  ({type:"local-passage",cue,until,place:"hall",labels,icons,symbol,duration:2700});
const family = [
  {name:"蔡琰",event:"获赎，踏上归途",symbol:"person"},
  {name:"两个孩子",event:"留在南匈奴，去向未详",symbol:"guardian-child"},
];
const hearing = [
  {name:"董祀",event:"屯田都尉，获罪当死",symbol:"official"},
  {name:"蔡琰",event:"亲自求赦",symbol:"person"},
  {name:"曹操",event:"随后赦免董祀",symbol:"tablet"},
];
const writing = [
  {name:"旧藏",event:"父亲给过她四千来卷",symbol:"book"},
  {name:"记得",event:"还能背诵四百余篇",symbol:"person"},
  {name:"缮写",event:"请纸笔，写成后送出",symbol:"pen"},
];

export function caiYanEpisode(quote) {
  return episode(places,[
    {
      ...old,phase:"opening",regionalCamera:camera("chenliu",centralBounds,[111.8,33.7,1.28]),
      heading:"陈留的蔡琰，先遇到的是东汉末年的乱局",
      when:"194—195年 · 兴平年间",area:"陈留 · 洛阳 · 长安",
      caption:"底图取180年例 · 事在兴平年间",sites:["chenliu","luoyang","changan"],
      opening:"从上一篇留下的陈留起步。这里只确定蔡琰的籍贯，再看西边的长安为什么兵乱。",
      spoken:[
        say("上篇篇末，我们把地图移到了陈留，就在今天开封东南一带。现在把时间往前拨。蔡琰字文姬，是陈留人。父亲蔡邕做过东汉的官员，曾参与校订经书。传记说，蔡琰自己通书文，也懂音律。","context"),
        say("她曾嫁给河东的卫仲道。丈夫去世后，她回到娘家。此时东汉朝廷早已从洛阳迁到长安。兴平年间，李傕和郭汜在长安交兵，关中和中原多地都不安稳。"),
        say("《后汉书》就在这个时候写到她被骑兵掳走。传里只说胡骑，没有把这支兵马的来处、被掳地点和走过的路写清楚。","question"),
      ],
      actions:[
        point("地图移到了陈留","chenliu"),
        focus("蔡琰字文姬","chenliu","person","蔡琰 · 字文姬","父亲是东汉学者蔡邕。此点标陈留籍贯","ink"),
        clear("从洛阳迁到长安"),
        point("从洛阳迁到长安","luoyang","changan"),
        view("从洛阳迁到长安","陈留在洛阳以东。从洛阳越过关口往西才到长安，这是朝廷迁去的方向。",[111.06,33.85,1.25]),
        focus("李傕和郭汜在长安交兵","changan","official","长安 · 兴平年间军阀相攻","《献帝纪》所记的时局。蔡琰被掳地没有确址","blocked"),
        clear("她被骑兵掳走"),
        callout("她被骑兵掳走","陈留是籍贯，长安是乱局参照。两点之间没有画蔡琰被掳的线路。"),
      ],
      sources:[cai,yong,annals],
    },
    {
      ...old,phase:"action",regionalCamera:frontier,
      heading:"南匈奴在哪里，史传又写到哪一步",
      when:"兴平年间以后 · 传记记十二年",area:"中原以北 · 并州边地与河东",
      caption:"南匈奴分部而居 · 蔡琰住处未详",sites:["meiji","pingyang","south"],
      opening:"美稷和河东平阳是南匈奴的历史地望。箭头只表示从中原望向有关部众，不能据此判定她住在哪儿。",
      spoken:[
        say("南匈奴早在东汉前期便率部南迁、内附汉朝，有部众安置在北方的边郡。地图先认西河美稷，在今天内蒙古准格尔旗一带，那里是旧单于庭所在。再往南看河东平阳，今天山西临汾一带。汉末也有南匈奴部众在河东。","context"),
        say("史书写蔡琰最终到了南匈奴左贤王的部中。左贤王是匈奴的一种称号。传里没写清这位左贤王的姓名、驻地，也不能确认谁先把她带走、她又经何处到了那里。"),
        say("传里说，她在那边十二年，生了两个儿子。这十二年，她如何生活、孩子谁来照料，本传没有写下细节。","resolution"),
      ],
      actions:[
        point("西河美稷","meiji"),
        point("河东平阳","pingyang"),
        callout("再往南看河东平阳","两点只标南匈奴部众不同阶段的活动地，用来认识这一片地区。"),
        route("到了南匈奴左贤王的部中",["central","south"],"入南匈奴一带 · 只示方向","custody","resident",5000,"她在那边十二年"),
        callout("左贤王是匈奴的一种称号","没有把左贤王认成哪位有名的首领。虚线两端均为区域参照。"),
        focus("她在那边十二年","south","guardian-child","在南匈奴 · 十二年，两个孩子","按《后汉书》本传，只标区域。家庭的生活细节未详","memory"),
      ],
      sources:[cai,xiongnu,migration,study],
    },
    {
      ...old,phase:"action",regionalCamera:frontier,
      heading:"曹操遣使带金璧，赎回旧友的女儿",
      when:"东汉建安年间 · 约207年为导览锚点，确年未详",area:"中原 → 南匈奴一带",
      caption:"遣使图只示方向 · 出发处与交接地未详",sites:["xuchang","south","central"],
      opening:"这一幕往北移动的是使者。史书交代了曹操与蔡邕的旧交、赎人的金璧和蔡琰后来归来。",
      spoken:[
        say("朝廷已经迁到许，曹操执掌朝政。范晔的《后汉书》把这次赎人与一段旧交连在一起：曹操从前就与蔡邕交好，痛惜他身后无人承续，于是派人去赎蔡琰。","context"),
        say("史书写使者带的是金和玉璧。地图上现在往北去的是使者。使者姓名、出发地和交接地点，传里都没有写。"),
        say("她到底哪一年回来的？《后汉书》记了十二年，却没有注明赎归年月。有人把归期估在二百零六年或稍后。地图导览暂按约二百零七年排在这里，确切年份仍待考。","resolution"),
      ],
      actions:[
        point("曹操执掌朝政","xuchang"),
        focus("曹操从前就与蔡邕交好","xuchang","letter","曹操与蔡邕 · 旧交","史传以这段旧交交代赎人的缘由。蔡琰此时尚在南匈奴一带","memory"),
        clear("使者带的是金和玉璧"),
        point("使者带的是金和玉璧","central","south"),
        route("使者带的是金和玉璧",["central","south"],"遣使赎人 · 从中原往北","envoy","jade-offering",5800),
        callout("使者姓名、出发地和交接地点","南端是中原方向，北端是有关部众所在区域。两端都没有精确事件坐标。"),
        caption("她到底哪一年回来的","约207年 · 导览排序，归年未定"),
      ],
      sources:[cai,annals,study],
    },
    {
      ...old,phase:"action",regionalCamera:frontier,
      heading:"回中原以前，诗里还有一次母子告别",
      when:"归期未详 · 史传与传世诗歌分读",area:"南匈奴一带 → 向南回中原",
      caption:"史传记赎归与二子 · 诗篇叙告别",sites:["south","central"],
      opening:"先在原处看母子告别，诗句浮现时保持地图不动。回到史传所记赎归，再显示中原方向。",
      spoken:[
        say("本传说，她有两个儿子，又说曹操把她赎了回来。传里没有留下两个孩子的名字，也没有交代他们此后的去向。告别时的情景，要到本传所录的《悲愤诗》里听。","context"),
        say("在这首传世五言诗里，一个孩子抱着母亲的脖子，问她还回不回来。母亲舍不得，又知道自己终于能回故乡。诗这样写，后人对诗的作者和成篇也有讨论。","memory"),
        say(quote.text,"quote"),
        say("读完诗，再回到传记。蔡琰回到中原。图上只标向南归来的大致方向。她从哪儿出发、经哪里入境，两个儿子后来有没有见过她，都没有可靠的记载。","resolution"),
      ],
      actions:[
        based("她有两个儿子","south",family,1),
        clearChain("要到本传所录的《悲愤诗》里听"),
        caption("要到本传所录的《悲愤诗》里听","诗篇 · 五言《悲愤诗》所写"),
        focus("一个孩子抱着母亲的脖子","south","guardian-child","诗中 · 孩子问母亲还回不回来","动作见于五言《悲愤诗》。人物造型是示意","memory"),
        original(quote,"读完诗，再回到传记"),
        clear("读完诗，再回到传记"),
        caption("读完诗，再回到传记","史传 · 记下赎归，归路未详"),
        point("蔡琰回到中原","south","central"),
        route("蔡琰回到中原",["south","central"],"回中原 · 向南示意","survivors","resident",5000),
        callout("两个儿子后来有没有见过她","所录诗篇写到母子难别；本传没有后续相见的记述。"),
      ],
      sources:[cai,study],
    },
    {
      ...old,phase:"action",regionalCamera:hallCamera,
      heading:"文书已经送出，她还是走进堂上求赦",
      when:"归来以后 · 确年与堂上地点未详",area:"中原 · 堂上经过示意",
      caption:"动作按史传叙述 · 堂上地点未详",sites:["hall"],
      opening:"这里的小图只讲文书和堂上的问答，地图不标求赦官署的确址。",
      spoken:[
        say("回到汉地以后，蔡琰嫁给同郡的董祀。董祀是屯田都尉，管官府组织的耕作。他犯了法，按当时的处分要处死。传记没有细说他犯的什么罪。","context"),
        say("蔡琰徒步去求曹操。当时堂上有公卿、名士，也有远方来的使者。她叩头求救，曹操说文书已经发出。蔡琰说，你有那么多马，怎么舍不得叫一个人快骑去追，救一条快没了的命？"),
        say("曹操听进了她的话，随后赦免董祀。史书只写了求赦的话和赦免的结果。那天冷，曹操又让人给蔡琰头巾、鞋袜。","resolution"),
      ],
      actions:[
        based("董祀是屯田都尉","hall",hearing,0),
        based("蔡琰徒步去求曹操","hall",hearing,1),
        clearChain("文书已经发出"),
        passage("文书已经发出","曹操听进了她的话",["发出文书","送往执行"],["tablet","official"],"letter"),
        callout("叫一个人快骑去追","这时出场的是蔡琰提出的请求。史传记下了话，没有细写传递赦令的人怎样赶路。"),
        based("随后赦免董祀","hall",hearing,2),
        clearChain("那天冷"),
        focus("头巾、鞋袜","hall","garment","董祀获赦 · 蔡琰受赠御寒衣物","《后汉书》用头巾、鞋袜写出求赦结束时的细节","memory"),
      ],
      sources:[cai,study],
    },
    {
      ...old,phase:"aftermath",regionalCamera:hallCamera,
      heading:"四千来卷找不到了，她还记得四百多篇",
      when:"归来以后 · 旧藏散失与缮写",area:"中原 · 旧藏、记忆与缮本",
      caption:"原藏按卷，记得的按篇 · 两个单位",sites:["hall","chenliu"],
      opening:"先看旧藏的卷数，再看蔡琰记得的篇数。最后把纸笔和缮本放到地图上。",
      spoken:[
        say("曹操又问到蔡家的旧藏。蔡琰说，父亲给过她四千来卷书，如今经过战乱，手边已经无书可取。她还能凭记忆背出四百多篇。传里一个说的是卷，另一个说的是篇。","context"),
        say("曹操想派十个书吏去帮着抄录。蔡琰按当时男女授受的礼法推辞，说给她纸笔就行，正书、草书她都可以写。于是她亲手缮写，把写成的书送过去。"),
        say("本传没有列出这四百多篇各叫什么。留下的是这个做法：旧本找不到，她把还记得的东西，一篇一篇誊到纸上。","memory"),
      ],
      actions:[
        based("父亲给过她四千来卷书","hall",writing,0),
        based("背出四百多篇","hall",writing,1),
        callout("一个说的是卷","四千来卷是蔡邕给过的旧藏；四百余篇是蔡琰说还能背出的篇目。"),
        based("给她纸笔就行","hall",writing,2),
        clearChain("她亲手缮写"),
        passage("她亲手缮写","本传没有列出",["凭记忆写","缮本送出"],["pen","book"],"pen"),
        focus("一篇一篇誊到纸上","hall","book","蔡琰亲手缮书 · 篇目未详","写成的书送出。史传保存了经过，未附书单","memory"),
      ],
      sources:[cai,yong],
    },
    {
      ...old,phase:"aftermath",regionalCamera:camera("echo",[103.4,18.3,131.9,43.2],[114.0,32.25,1.13]),
      next_map:"today",cutCue:"今天在台北故宫",afterCaption:"今日馆藏 · 后世故事画与题诗",
      heading:"后来有人把离别画下来",
      when:"从《后汉书》到后世诗画",area:"陈留 · 今日馆藏",
      caption:"传中诗章与后世诗画逐一注明",sites:["chenliu","taipei"],
      opening:"追到今天的画册，从陈留转到台北故宫。点击地图地名可打开院方的数字典藏。",
      spoken:[
        say("《后汉书》记下蔡琰的回归、救人和缮书，也录下了写离乱的《悲愤诗》。到了唐代，刘商用《胡笳十八拍》再次讲她的经历，后来有人把诗配上画。","memory"),
        say("今天在台北故宫，还能看到传为李唐所作的《文姬归汉图》册。画册上方题刘商的诗，下方配一个场面。画册让后来的人看见他们怎样想象那次离别；蔡琰自己的那条路，仍只能照史书知道个大概。","resolution"),
      ],
      actions:[
        point("记下蔡琰的回归","chenliu"),
        focus("刘商用《胡笳十八拍》","chenliu","book","刘商《胡笳十八拍》 · 唐代重述","后来的图册以刘商诗句铺排，不把绘画当作现场记录","memory"),
        clear("今天在台北故宫"),
        point("今天在台北故宫","taipei"),
        view("今天在台北故宫","这是画册现在的馆藏地点。点开地图地名，能去院方数字典藏看十八开。",[119.65,21.9,1.35]),
        focus("《文姬归汉图》册","taipei","book","台北故宫 · 文姬归汉图","传李唐本，各开配有刘商的诗","memory"),
      ],
      sources:[cai,painting,artStudy],
    },
    {
      ...old,phase:"aftermath",regionalCamera:camera("next",wide,[113.35,32.7,1.19]),
      next_map:"jingzhou-hanzhong",nextSegment:2,cutCue:"再把时间往后推到建安二十四年",
      afterCaption:"219年 · 江陵转入孙权控制",caption:"从蔡琰的中原回到汉末荆州",
      heading:"从离散的家，转到江陵易手",
      when:"东汉末年 → 219年",area:"中原 → 长江边的江陵",sites:["chenliu","jiangling"],
      opening:"先收回陈留，再向南移到江陵。切换标的是时间与讲述地点。",
      spoken:[
        say("回望陈留，蔡琰能回来，能求下一个人的活路，也能重写一些记得的书。她两个孩子的往后，却只好留在没有下文的那一端。","memory"),
        say("再把时间往后推到建安二十四年，公元二百一十九年。地图往南，到长江边的江陵。孙权一方夺取这里时，许多军士的家眷还留在城中。下一篇从江陵换了守城人以后讲起。","question"),
      ],
      actions:[
        point("回望陈留","chenliu"),
        view("地图往南","219年江陵。镜头转到长江中游，底色换到江陵易手一年的分镜。",[112.05,28.65,1.42]),
        point("长江边的江陵","jiangling"),
        focus("孙权一方夺取这里时","jiangling","fort","下一篇 · 江陵易手","随下一篇看城中家眷怎样安顿","ink"),
      ],
      relatedStories:[link("guard-early-jiangling","江陵易手 · 城中的家眷")],
      sources:[cai,luMeng],
    },
  ],{eraLabel:"东汉末",shortLabels:true});
}
