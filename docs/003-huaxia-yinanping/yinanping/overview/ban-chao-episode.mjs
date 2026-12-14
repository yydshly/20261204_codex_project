import {gengFrontierPlaces} from "./geng-gong-episode.mjs";
import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const banChaoId = "garrison-ban-chao-return";
export const banChaoTitle = "班超与班昭 · 但愿生入玉门关";
const biography = ["《后汉书》卷四十七·班超、班勇传","https://zh.wikisource.org/zh-hans/後漢書/卷47#班超"];
const banZhao = ["《后汉书》卷八十四·班昭传","https://zh.wikisource.org/zh-hans/後漢書/卷84#班昭"];
const western = ["《后汉书》卷八十八·西域传","https://zh.wikisource.org/zh-hant/後漢書/卷88"];
const timeline = ["《资治通鉴》卷四十九·永初元年罢西域都护","https://zh.wikisource.org/zh-hans/資治通鑑/卷049"];
const qiuciGeo = ["新疆维吾尔自治区文旅厅·龟兹地区与今库车","https://wlt.xinjiang.gov.cn/wlt/rdxyta/201910/c7bd5de52867433cb37f682eba1c8973.shtml"];
const oasisGeo = ["《今古地理述》卷末·古疏勒、于阗和龟兹","https://www.shidianguji.com/book/NA02496/chapter/1m5rj0wpe5vd6"];
const passGeo = ["中国社会科学院·玉门关址今何在","https://www.cass.cn/xueshuchengguo/xscg_lsyjy/202012/t20201209_5230354.shtml"];
const qitai = ["北京市文物局·考古人员基本确定疏勒城旧址","https://wwj.beijing.gov.cn/bjww/362679/362688/1797515/index.html"];
const baoChu = ["《三国志》卷十八裴松之注引《魏略》·鲍出","https://www.shidianguji.com/zh/book/CADAL01027428/chapter/1ljtrz25fnv2y"];
const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
export const qiuci = place("龟兹 · 今新疆库车及周边",[82.96,41.72],qiuciGeo,
  "班超后来任西域都护，驻龟兹境内的它乾城。图上只标龟兹区域。","left");
export const xinfeng = place("新丰 · 今陕西西安临潼一带",[109.215,34.391],baoChu,"鲍出原籍所在区域，家宅未详。","left");
const places = {
  qiuci,
  xinfeng,
  yumen:place("玉门关 · 归塞方向参照",gengFrontierPlaces.yumen.coords,passGeo,"取敦煌西北今存遗址帮助辨方位。东汉关址与此次归途的经停点未详。","above"),
  luoyang:place("洛阳 · 东汉都城",gengFrontierPlaces.luoyang.coords,biography,"班昭在京上书。班超于永元十四年到洛阳。","left"),
  dunhuang:place("敦煌 · 河西西端",gengFrontierPlaces.dunhuang.coords,western,"后来班雄、班勇从敦煌出塞接都护和将士。","right"),
  shanshan:place("鄯善 · 今若羌一带",gengFrontierPlaces.shanshan.coords,western,"班超早期出使所至，标绿洲区域。","left"),
  qitai:place("奇台疏勒城 · 上篇耿恭所守",gengFrontierPlaces.shule.coords,qitai,"今奇台石城子遗址。与班超的活动地疏勒国不在一处。","left"),
  shule:place("疏勒国 · 今喀什一带",[76.01,39.47],oasisGeo,"西域绿洲政权，班超与疏勒王忠等驻守的区域。盘橐城确址不在本图上细定。","left"),
  yutian:place("于阗 · 今和田一带",[79.92,37.11],oasisGeo,"西域南部绿洲。章帝初召还班超时，当地王侯请求他留下。","right"),
  yanqi:place("焉耆 · 今焉耆一带",[86.57,42.07],western,"陈睦在西域任都护时，焉耆攻汉吏士。此点用于指认焉耆区域。","above"),
  liuzhong:place("柳中 · 今鲁克沁一带",gengFrontierPlaces.liuzhong.coords,western,"撤回的屯田吏士所在地点之一。后来班勇又奉命到这里。","above"),
};
const backdrop = {map:"eastern-han-founded",mapLayout:"ban-chao-return"};
const corridor = [73.4,29.5,119.7,49.5];
const oasis = [72.5,33.5,96.95,47.5];
const capital = [101.6,29.0,122.4,40.8];
const camera = (id,bounds,start) => ({id:banChaoId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,path,direction,tone,{traveler,until,travelMs=4800}={}) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,travelMs,
  approximate:true,arrow:true,compact:true,
});
const sign = (cue,place,symbol,label,until) => ({type:"evidence",cue,place,symbol,label,until,pin:"below"});
const clear = cue => ({type:"focus-clear",cue});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const clearChain = cue => ({type:"person-chain-clear",cue});
const handover = [
  {name:"班超",event:"奉召离任，东归",symbol:"person"},
  {name:"任尚",event:"接任西域都护",symbol:"official"},
  {name:"吏士",event:"仍留边地办差",symbol:"soldier"},
];
const home = [
  {name:"八月",event:"到洛阳，获授官职",symbol:"official"},
  {name:"病重",event:"朝廷问病、赐药",symbol:"medical"},
  {name:"九月",event:"在洛阳去世",symbol:"stele"},
];

export function banChaoEpisode(quote) {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("west",corridor,[91.7,39.8,1.15]),
      heading:"从玉门关往西，先认两个同名的疏勒",
      when:"73—74年 · 东汉重新派使者出塞",area:"玉门关以西 · 鄯善、于阗与疏勒国",
      caption:"东汉底图取37年例 · 西域诸国标区域",sites:["yumen","shanshan","yutian","qitai","shule"],
      opening:"从范羌篇的玉门关往西看。把奇台的疏勒城与喀什一带的疏勒国分开标。",
      spoken:[
        say("范羌接到同袍时，玉门关在归途的东端。现在转过来，从这道关向西看。公元七十三年，班超随将领窦固出征，后来奉命和郭恂一起出使西域。","context"),
        say("他们先到鄯善，在今天新疆若羌一带。班超后来又到了更西边的于阗，也就是今天和田一带，再去疏勒国。沿着地图看，这里有许多各有首领的绿洲政权。汉朝和北匈奴都想争取它们。"),
        say("疏勒国在今天喀什一带，和耿恭守过的奇台疏勒城相距很远。读到同一个名字，先看它在地图哪一头。班超这一出去，后来在西域待了三十多年。","question"),
      ],
      actions:[
        point("玉门关在归途的东端","yumen"),
        view("从这道关向西看","图上的玉门关用今存遗址认方向。往西进入天山以南的绿洲一带。",[90.0,40.12,1.13]),
        point("他们先到鄯善","shanshan"),
        focus("他们先到鄯善","shanshan","person","班超与郭恂 · 先到鄯善","今若羌一带。早期出使，尚未任都护","envoy"),
        clear("后来又到了更西边的于阗"),
        route("后来又到了更西边的于阗",["shanshan","yutian","shule"],"出使所至 · 由东往西","envoy",{traveler:"resident",until:"疏勒国在今天喀什一带"}),
        point("今天和田一带","yutian"),
        point("再去疏勒国","shule"),
        view("再去疏勒国","向西过于阗一带，看到喀什方向的疏勒国。虚线标先后，路经不详。",[83.15,39.8,1.14]),
        callout("汉朝和北匈奴都想争取它们","西域绿洲各有首领；东汉经河西出塞，北匈奴从北方草原向西域扩展势力。"),
        point("疏勒国在今天喀什一带","qitai"),
        view("疏勒国在今天喀什一带","并排看两个地名：西边是疏勒国，东北是奇台疏勒城。",[85.0,36.65,1.12]),
      ],
      sources:[biography,western,oasisGeo,qitai],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("stay",oasis,[80.06,38.75,1.08]),
      heading:"朝廷一度叫他回去，他走到于阗又折返",
      when:"75年以后 · 章帝初年曾召还",area:"疏勒国 → 于阗 → 折回疏勒国",
      caption:"虚线区分东返与折回 · 沿途未详",sites:["shule","yutian","yanqi"],
      opening:"先看朝廷为什么召他，再看疏勒和于阗有哪些人不愿他走。",
      spoken:[
        say("公元七十五年，明帝去世。焉耆攻杀了西域都护陈睦。班超正和当地的疏勒王忠一起抵御进兵的龟兹。新即位的章帝担心这支队伍孤立无援，下诏叫班超回来。","context"),
        say("疏勒国有位官员叫黎弇。他怕汉使一走，疏勒就会再被龟兹攻占，史书说他为此自尽。班超仍先往东走，到了于阗。那里的王侯哭着挽留。传记还记了有人抱住班超的马脚。"),
        say("班超也想继续做未做完的事，最后掉头向西，又回到疏勒。他并不是一开始就知道自己会留下几十年。这次已经有人发诏召他，地处西域的两边人却都还在等他留下。","resolution"),
      ],
      actions:[
        point("焉耆攻杀了西域都护陈睦","yanqi"),
        focus("和当地的疏勒王忠一起","shule","official","疏勒王忠与班超 · 一同抵御","汉廷忧虑驻军孤立，随后下诏召回","ink"),
        focus("疏勒国有位官员叫黎弇","shule","person","黎弇 · 疏勒国官员","担心汉使离去后疏勒遭龟兹进攻","memory"),
        clear("班超仍先往东走"),
        route("班超仍先往东走",["shule","yutian"],"奉召东返 · 到于阗","envoy",{traveler:"rider",until:"最后掉头向西"}),
        point("到了于阗","yutian"),
        focus("那里的王侯哭着挽留","yutian","rider","于阗王侯 · 挽留班超","史传说有人哭着抱住他的马脚","memory"),
        clear("最后掉头向西"),
        route("最后掉头向西",["yutian","shule"],"折回疏勒 · 向西","withdraw",{traveler:"rider"}),
        view("最后掉头向西","从于阗向西回疏勒国。两地间没有可定位的经停记录。",[78.55,39.0,1.15]),
      ],
      sources:[biography,western,oasisGeo],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("petition",corridor,[91.0,40.0,1.08]),
      heading:"做了西域都护，他上书只求活着进关",
      when:"91年任都护 · 100年上书",area:"龟兹 → 东汉朝廷洛阳 · 求归奏疏",
      caption:"奏疏虚线示朝廷方向 · 玉门关为地望参照",sites:["shule","qiuci","yumen","luoyang"],
      opening:"先在龟兹看他后来负责什么。地图随求归奏疏向东，班超还留在龟兹。",
      spoken:[
        say("公元九十一年，班超做了西域都护，负责联络西域诸国和统领东汉在当地的驻军。他驻在龟兹境内的它乾城，也就是今天库车及周边这一带。另有长史徐干驻在西面的疏勒国。","context"),
        say("到了公元一百年，班超已经老病，想念故乡。他从西域向朝廷上了一道求归奏疏。奏疏里，他说自己不敢盼能到酒泉，只求进那一道关。"),
        say(quote.text,"quote"),
        say("玉门关是进出河西和西域的关口。从西边回来的人，过了关便接近河西。对班超来说，只要还活着走到这里，就算已经回到了汉地。","resolution"),
      ],
      actions:[
        point("班超做了西域都护","qiuci"),
        focus("他驻在龟兹境内的它乾城","qiuci","fort","91年 · 班超任西域都护","居龟兹它乾城。地图只标龟兹区域","ink"),
        point("长史徐干驻在西面的疏勒国","shule"),
        sign("长史徐干驻在西面的疏勒国","shule","soldier","徐干 · 驻疏勒国","到了公元一百年"),
        clear("他从西域向朝廷上了一道求归奏疏"),
        route("他从西域向朝廷上了一道求归奏疏",["qiuci","luoyang"],"班超的奏疏 · 送往洛阳","dispatch",{traveler:"letter",travelMs:6600}),
        view("他从西域向朝廷上了一道求归奏疏","奏疏从西边的龟兹送向东边的洛阳。写奏疏的人仍在西域。",[101.2,36.6,1.01]),
        point("他从西域向朝廷上了一道求归奏疏","luoyang"),
        original(quote,"玉门关是进出河西和西域的关口"),
        point("玉门关是进出河西和西域的关口","yumen"),
        focus("过了关便接近河西","yumen","fort","玉门关 · 班超想活着跨过的关口","用今存旧址认方向。东汉关址与归路细节未详","memory"),
      ],
      sources:[biography,qiuciGeo,passGeo],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("family",corridor,[98.25,38.1,1.03]),
      heading:"班勇先入塞，班昭又在洛阳上书",
      when:"100年以后 · 求归仍待朝廷复命",area:"龟兹 → 汉地 · 洛阳班昭",
      caption:"分开显示入塞的人与上书的人",sites:["qiuci","yumen","luoyang"],
      opening:"先沿图看进入汉地的班勇，再到洛阳读留在朝内的妹妹班昭怎样开口。",
      spoken:[
        say("班超还让儿子班勇随进献贡物的人进塞。他想趁自己还活着，让孩子亲眼看看汉地。地图上现在往东走的是班勇。父亲仍在西域等答复。","context"),
        say("在洛阳，还有一个人在等。她是班超的妹妹班昭，也是参与续修《汉书》的人。她上书说，哥哥从前同行的人都已去世，自己又收到哥哥的诀别信，怕这辈子再见不到。"),
        say("她还向和帝说，兄长如今走路得拄杖。边地还没有人来接替，若他突然倒下，事情也来不及交接。她替哥哥求回家，也替远在西域办事的人求一个接手的安排。","resolution"),
      ],
      actions:[
        point("班超还让儿子班勇","qiuci"),
        route("儿子班勇随进献贡物的人进塞",["qiuci","yumen"],"班勇先入塞 · 向东","envoy",{traveler:"person",until:"在洛阳，还有一个人"}),
        view("让孩子亲眼看看汉地","这一段只示班勇随行入塞的方向。玉门关是通道参照，具体过关地点无记录。",[91.6,40.05,1.12]),
        point("让孩子亲眼看看汉地","yumen"),
        point("在洛阳，还有一个人","luoyang"),
        view("在洛阳，还有一个人","从边地转到洛阳。班昭的奏疏在京中送交朝廷。",[108.5,35.4,1.18]),
        focus("班超的妹妹班昭","luoyang","book","班昭 · 参与续修《汉书》","班超的妹妹。见到诀别信后向和帝上书","ink"),
        focus("边地还没有人来接替","luoyang","letter","班昭上书 · 请召还兄长并安排交接","西域临时失去统领、来不及交接，是她提出的另一层担心","memory"),
      ],
      sources:[biography,banZhao],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("handover",oasis,[84.3,40.68,1.2]),
      heading:"任尚来接班，班超先说了留下的人",
      when:"102年前后 · 召还与都护交代",area:"龟兹 · 西域都护换任",
      caption:"人物卡示任职交接 · 对话见《后汉书》",sites:["qiuci"],
      opening:"顺着朝廷下令回到龟兹。看谁离任、谁留任，当地哪些人仍要受新都护管。",
      spoken:[
        say("《后汉书》记，和帝听了班昭的话，召班超回来。接班的是任尚，先前做的是戊己校尉，负责西域屯戍。任尚来交接，问班超这么多年，有没有什么经验可以教他。","context"),
        say("班超先说起留在塞外的吏士，其中有人原是因罪调过来戍边的。这里还有不同的地方首领和居民需要打交道。任尚一向严急，班超劝他抓住大事，小过错宽一点。"),
        say("史书说，任尚原以为会听到什么奇策，听完觉得很平常。班超可以走了。接下来，这些人怎样相处，要由新都护和留在当地的吏士继续面对。","resolution"),
      ],
      actions:[
        point("召班超回来","qiuci"),
        chain("召班超回来","qiuci",handover,0),
        chain("接班的是任尚","qiuci",handover,1),
        chain("留在塞外的吏士","qiuci",handover,2),
        callout("小过错宽一点","班超告诫任尚，政务抓住大事，对吏士的小过错宽一些。"),
        clearChain("班超可以走了"),
        focus("班超可以走了","qiuci","person","班超启程 · 都护一职交给任尚","本传留下两人的问答。入京的道路未详","ink"),
      ],
      sources:[biography,western,qiuciGeo],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("return",corridor,[98.08,37.75,1.02]),
      heading:"班超八月到洛阳，九月去世",
      when:"102年农历八月、九月 · 归京与病逝",area:"龟兹方向 → 洛阳 · 河西只作参照",
      caption:"返程只连两端 · 未详逐段行程",sites:["qiuci","yumen","luoyang"],
      opening:"前面飞往洛阳的是奏疏。这次地图跟着离任的班超往东，直到史书明确记下他到洛阳。",
      spoken:[
        say("这一次，从西域向东走的是班超本人。沿图先认出河西和玉门关的方向。史书只交代他最后到洛阳，经停哪些地方、哪天入关，都没有细写。","context"),
        say("公元一百零二年农历八月，班超到了洛阳，任射声校尉，是在京的武职。到京后旧病加重，和帝派人问病、赐药。农历九月，他去世了。史书记他在西域前后待了三十一年。","resolution"),
      ],
      actions:[
        point("从西域向东走的是班超本人","qiuci"),
        route("从西域向东走的是班超本人",["qiuci","luoyang"],"班超归京 · 向东","envoy",{traveler:"resident",travelMs:9600}),
        point("玉门关的方向","yumen"),
        view("玉门关的方向","玉门关与河西在西域和洛阳之间。虚线只说明返京去向。",[99.0,38.2,1.04]),
        point("班超到了洛阳","luoyang"),
        view("班超到了洛阳","公元102年农历八月到了洛阳。镜头落在史书明确记载的终点。",[111.2,35.04,1.25]),
        chain("班超到了洛阳","luoyang",home,0),
        chain("到京后旧病加重","luoyang",home,1),
        chain("农历九月","luoyang",home,2),
      ],
      sources:[biography,banZhao,passGeo],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("withdraw",[80.8,34.15,102.25,48.3],[91.32,41.15,1.12]),
      heading:"五年后，要接回的是一批留守的人",
      when:"107年 · 撤都护与屯田吏士",area:"柳中等驻点 → 敦煌 · 撤回方向",
      caption:"只标有记载的驻点与撤回方向",sites:["qiuci","liuzhong","dunhuang"],
      opening:"班超一人归来之后，再看任尚、段禧和留下来的屯田吏士。",
      spoken:[
        say("班超走后，任尚任了几年都护，西域战事再起，他被召回问罪。后来的都护段禧等人还守在龟兹，但道路阻断，公文送不出去。朝廷也在算，远地的吏士种田驻守，要耗多少人和粮。","context"),
        say("公元一百零七年，朝廷决定撤掉都护，接回段禧等人和一些屯田吏士。班超的两个儿子班雄、班勇也从敦煌出塞接应。曾跟着贡物进塞的班勇，这回出去是为了把一批人接回。","resolution"),
      ],
      actions:[
        point("任尚任了几年都护","qiuci"),
        focus("西域战事再起","qiuci","official","任尚 · 后被召回问罪","西域局势再变，他卸去都护之职","blocked"),
        focus("都护段禧等人还守在龟兹","qiuci","fort","段禧等 · 仍守龟兹","道路隔断，朝廷与都护之间的公文不通","blocked"),
        clear("朝廷决定撤掉都护"),
        point("接回段禧等人和一些屯田吏士","liuzhong"),
        sign("接回段禧等人和一些屯田吏士","liuzhong","stalk","柳中 · 屯田吏士也在撤回之列","也从敦煌出塞接应"),
        point("也从敦煌出塞接应","dunhuang"),
        route("也从敦煌出塞接应",["dunhuang","liuzhong"],"接应队 · 自敦煌出塞","dispatch",{traveler:"column",until:"这回出去是为了把一批人接回"}),
        callout("也从敦煌出塞接应","班雄、班勇从敦煌出塞。此处以柳中驻点指示接应方向，不逐段复原。"),
        route("这回出去是为了把一批人接回",["liuzhong","dunhuang"],"屯田吏士 · 东撤方向","survivors",{traveler:"party"}),
      ],
      sources:[biography,western,timeline],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("next",[102.3,27.5,120.7,40.5],[111.05,34.12,1.02]),
      next_map:"han-breakup",cutCue:"时间再往后",afterCaption:"以180年东汉底图引入汉末 · 鲍出事在兴平年间",
      heading:"史书留下两份奏疏，再把视线转回关中",
      when:"从东汉中期转向汉末 · 接鲍出一家",area:"洛阳 → 关中新丰 · 切换故事地点",
      caption:"两份求归奏疏均见《后汉书》",sites:["luoyang","xinfeng"],
      opening:"收拢班超和班昭留下的文字。拉回东汉中原，再定位下一篇鲍出的故乡。",
      spoken:[
        say("《后汉书》把兄妹的两份奏疏一起留下。班超想活着进玉门关。班昭记下哥哥快要走不动，也提醒朝廷把远地的事交给下一个人。后来，人接回来了，西域的差事却还得有人接着办。","memory"),
        say("时间再往后，到了东汉末年的兴平年间。沿地图从洛阳往西，看关中的新丰，也就是今天西安临潼一带。一个叫鲍出的人和兄弟们出门采食，母亲留在家里。下一篇，从他们找到一点吃的说起。","question"),
      ],
      actions:[
        point("兄妹的两份奏疏一起留下","luoyang"),
        focus("兄妹的两份奏疏一起留下","luoyang","book","两份奏疏 · 同见《后汉书》","一份从西域求归，一份由班昭向和帝请求召还","memory"),
        clear("时间再往后"),
        view("沿地图从洛阳往西","时间已转到东汉末。向西找新丰，图上只移动视线。",[110.05,34.28,1.13]),
        point("关中的新丰","xinfeng"),
        focus("一个叫鲍出的人","xinfeng","house","下一篇 · 鲍出与兄弟","今西安临潼一带。故事发生在兴平年间","ink"),
      ],
      relatedStories:[link("emotion-early-bao-chu-family","鲍出一家 · 哥哥先把吃的送回去")],
      sources:[biography,banZhao,baoChu],
    },
  ],{eraLabel:"东汉",shortLabels:true});
}
