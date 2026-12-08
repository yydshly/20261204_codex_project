import {earlyPolities,highlightCore} from "./early-polities.mjs";

export const confuciusId = "emotion-fl-confucius";
export const confuciusTitle = "孔子周游列国";

const shiji = ["《史记·孔子世家》","https://zh.wikisource.org/wiki/史記/卷047"];
const weizi = ["《论语·微子》","https://zh.wikisource.org/wiki/論語/微子第十八"];
const weiling = ["《论语·卫灵公》","https://zh.wikisource.org/wiki/論語/衞靈公第十五"];
const chronology = ["《孔子故里库·周游列国》","https://shandong-chorography.org/database/a/section/71/article/26/"];
const qufu = ["国家发改委 · 曲阜鲁国故城","https://www.ndrc.gov.cn/xwdt/gdzt/dyhgjwhgy/202209/t20220923_1336042.html"];
const qi = ["山东地情档案 · 临淄齐国故城","https://shandong-chorography.org/database/a/section/70/article/75/"];
const wei = ["濮阳市人民政府 · 历史沿革","https://www.puyang.gov.cn/channel/list/18.html"];
const cao = ["《定陶县志·古陶城》","https://shandong-chorography.org/database/ch3/section/1/article/15/"];
const song = ["新华社 · 商丘宋国故城考古发掘","https://www.xinhuanet.com/politics/2021-05/21/c_1127475370.htm"];
const zheng = ["新郑市文化广电和旅游局 · 郑韩故城保护规划","https://public.xinzheng.gov.cn/D47Y/3569426.jhtml"];
const chen = ["周口市文化广电和旅游局 · 陈楚故城","https://wglj.zhoukou.gov.cn/sitesources/whgdlyj/page_pc/wzsy/gzdt/article8b2d5782dd0143e5a6e76119620c5c56.html"];
const cai = ["凤台县人民政府 · 历史人文","https://www.ft.gov.cn/ftgk/lsrw/index.html"];
const heritage = ["联合国教科文组织 · 曲阜孔庙、孔林及孔府","https://whc.unesco.org/en/list/704/"];

const locations = {
  linzi:{label:"齐都临淄",coords:[118.34,36.89],description:"上一段杞梁妻所在的齐国。鲁都曲阜在临淄西南。",source:qi},
  qufu:{label:"鲁都曲阜",coords:[116.99,35.60],description:"今山东曲阜鲁国故城一带，是孔子离鲁与归鲁的方位参照。",source:qufu},
  weidu:{label:"卫都帝丘",coords:[115.12,35.61],description:"今河南濮阳东南一带。卫与战国时的魏是不同的诸侯国。颜浊邹家宅确址未详。",source:wei},
  caodu:{label:"曹都陶丘",coords:[115.57,35.07],description:"今山东菏泽定陶一带。《史记》记离卫过曹。",source:cao},
  songdu:{label:"宋都商丘",coords:[115.63,34.37],description:"今河南商丘睢阳一带。这里只标宋国都城作参照，《史记》所记习礼的大树确址未详。",source:song},
  zhengdu:{label:"郑都 · 今新郑",coords:[113.73,34.40],description:"以郑韩故城定位。孔子与弟子走散，史书记所遇郑人引子贡去城东门。",source:zheng},
  chendu:{label:"陈都宛丘",coords:[114.895,33.73],description:"今河南周口淮阳一带。陈都用于定位司城贞子所在的国家和《论语》所记的断粮一事。",source:chen},
  caidi:{label:"蔡地 · 今凤台一带",coords:[116.71,32.72],description:"以州来一带定位蔡国方位。《史记》称困于陈蔡之间，确址未详。",source:cai},
  qufuToday:{label:"曲阜三孔",coords:[116.986,35.598],description:"同一图点定位今日曲阜的孔庙、孔府与孔林，三处各有自己的沿革。",source:heritage},
};

const scene = {places:Object.fromEntries(Object.entries(locations).map(([id,{label,coords}])=>
  [id,{name:label,coords,precision:"region"}]))};
const references = [
  ["weidu","卫国","#807055"],["caodu","曹国","#84694e"],["songdu","宋国","#797557"],
  ["zhengdu","郑国","#696388"],["chendu","陈国","#865d61"],["caidi","蔡国","#676e54"],
].map(([id,name,color])=>({place:"confucius-"+id,name,idleLabel:name,coords:locations[id].coords,color,pointOnly:true,tone:"court"}));

const at = (cue,fallback) => ({cue,fallback});
const say = (text,kind="narration") => ({text,kind});
const beat = (beat,title,detail) => ({beat,title,detail});
const light = (places,timing={}) => ({type:"light",places,...timing});
const focus = (place,beat,symbol,title,detail,timing={},tone="ink") =>
  ({type:"focus",place,beat,symbol,title,detail,tone,...timing});
const journey = (beat,paths,direction,timing,retire={}) => ({
  type:"route",beat,paths,direction,approximate:true,arrow:true,tone:"planned",
  traveler:"party",travelMs:3300,...timing,...retire,
});

function shot({phase,heading,when,area,sites,opening,spoken,regions=[],map="zhou",...visual}) {
  return {
    phase,heading,map,orientation:{when,area,eraLabel:map==="zhou"?"东周 · 春秋列国":"今日寻迹"},scene,spoken,
    showStoryMarkers:false,shortSubtitles:true,cueWithinLine:true,roomForEraRail:true,mobileLensAnchor:.41,
    lensPlaces:sites,mapGuide:{opening,places:sites.map(id=>({...locations[id],title:locations[id].label}))},
    narration:spoken.map(({text})=>text).join(""),
    time:spoken.reduce((ms,{text})=>ms+text.length*220+380,850),
    ...(map==="zhou"?earlyPolities("zhou",{extraReferences:references.filter(ref=>regions.includes(ref.place))}):{physical_map:true}),
    ...visual,
  };
}

export function confuciusEpisode(quote) {
  return [
    shot({
      phase:"opening",heading:"从齐到鲁，孔子为什么离开曲阜",when:"春秋 · 约前497年",
      area:"齐都临淄 → 鲁都曲阜",sites:["linzi","qufu"],lensSpan:5.2,inlinePlayback:true,
      caption:"色块为齐、鲁等国核心范围示意 · 曲阜为鲁国故城",
      evidenceLabel:"离鲁缘起 · 《论语》《史记》",
      opening:"把目光从齐都往西南移。临淄在齐，曲阜在鲁。",
      spoken:[
        say("上一段从齐都临淄讲杞梁妻。沿地图向西南看，是鲁国都城曲阜。齐和鲁都是当时的诸侯国。","context"),
        say("孔子名丘，字仲尼，曾在鲁国做官，也教过不少弟子。那时，卿大夫季桓子掌着鲁国政务。","context"),
        say("《论语》记，齐国送来表演乐舞的人，季桓子收下，连续三天没上朝，孔子随后离开了鲁国。"),
        say("离鲁约在公元前四九七年。他带弟子上路，想在别国找到施政的机会。","resolution"),
      ],
      stageBeats:[beat("qi-lu","齐鲁相邻","从临淄往西南看鲁都"),beat("kong-official","孔子在鲁任官","季桓子是掌权的大夫"),beat("leave-lu","离开鲁国","往别国寻找施政机会")],
      actions:[
        light(["linzi"]),highlightCore(["spring-qi"]),
        light(["qufu"],at("向西南看",2850)),highlightCore(["spring-lu"],"向西南看",2850),
        focus("qufu","qi-lu","fort","鲁都曲阜","在齐都临淄西南",at("鲁国都城曲阜",4300),"geography"),
        focus("qufu","kong-official","official","孔丘 · 曾在鲁国任官","当时卿大夫季桓子掌政",at("孔子名丘",10100)),
        focus("qufu","leave-lu","book","《论语》记孔子离鲁","约前497年 · 学生跟着老师上路",at("孔子随后离开了鲁国",27100),"message"),
      ],sources:[weizi,shiji,chronology,qufu,qi],
    }),
    shot({
      phase:"action",heading:"向西到卫国，子路的亲属先让他们住下",when:"约前497年起 · 初到卫国",
      area:"曲阜 → 卫都帝丘",sites:["qufu","weidu"],regions:["confucius-weidu"],lensSpan:4.3,
      caption:"投卫方向示意 · 卫都在今濮阳一带，住宅确址未详",
      opening:"从鲁国向西找卫国，帝丘大致在今天河南濮阳一带。",
      spoken:[
        say("地图上从曲阜向西，来到卫国。卫都帝丘，在今天河南濮阳一带。这里的卫，和后来战国的魏不是同一个国。","context"),
        say("《史记》写，孔子头一回到卫国，借住在颜浊邹家。颜浊邹是子路妻子的哥哥。安顿这一行人的，是学生的亲戚。"),
        say("卫灵公问过孔子在鲁国领多少俸禄，照那个数给他。孔子一度得到礼遇，施政的机会却没有等来。","resolution"),
      ],
      stageBeats:[beat("to-wei","向西到卫","鲁都曲阜到卫都帝丘"),beat("wei-lodging","颜浊邹借宿","子路妻子的哥哥"),beat("wei-court","卫灵公给俸","孔子未能在卫推行主张")],
      actions:[
        light(["qufu"]),highlightCore(["spring-lu"]),
        journey("to-wei",[["qufu","weidu"]],"向西 · 离鲁投卫",at("从曲阜向西",1200)),
        light(["weidu"],at("卫都帝丘",3900)),highlightCore(["confucius-weidu"],"卫都帝丘",3900),
        focus("weidu","wei-lodging","house","颜浊邹 · 先让他们住下","子路妻子的哥哥",at("借住在颜浊邹家",14300),"geography"),
        focus("weidu","wei-court","official","卫灵公给俸禄","孔子仍没等来施政机会",at("卫灵公问过",24400)),
      ],sources:[shiji,chronology,wei],
    }),
    shot({
      phase:"action",heading:"过曹入宋，到了郑，师生一度走散",when:"春秋末年 · 行经几处诸侯国",
      area:"卫 → 曹 → 宋 → 郑 → 陈",sites:["weidu","caodu","songdu","zhengdu","chendu"],
      regions:["confucius-weidu","confucius-caodu","confucius-songdu","confucius-zhengdu","confucius-chendu"],lensSpan:5.9,
      caption:"选取《史记》所记几处节点 · 虚线为大致走向",
      opening:"都城点只用于识别各国。旅途中还有来回往返，地图只按顺序画这几站。",
      spoken:[
        say("按《史记》的顺序，从卫往南，先经过曹国，再到今天商丘一带的宋国。孔子和弟子曾在宋地一棵大树下练习礼仪。"),
        say("再折向西到郑国，也就是今天新郑一带。孔子跟学生走散了，一名郑人告诉子贡，有个人站在城东门，师生才重新接上。"),
        say("从郑往东南到陈国。陈都在今天河南淮阳一带。有一位陈人叫司城贞子，让他们住在家里。","resolution"),
      ],
      stageBeats:[beat("via-cao-song","曹、宋两站","从卫地南行，在宋地习礼"),beat("zigong","郑人给子贡指路","师生重新会合"),beat("chen-lodging","司城贞子留宿","孔子一行到了陈国")],
      actions:[
        light(["weidu"]),
        journey("via-cao-song",[["weidu","caodu","songdu"]],"向南 · 过曹入宋",at("从卫往南",1900),{until:"再折向西",untilAt:11600}),
        light(["caodu"],at("经过曹国",3000)),highlightCore(["confucius-caodu"],"经过曹国",3000),
        light(["songdu"],at("商丘一带的宋国",4200)),highlightCore(["confucius-songdu"],"商丘一带的宋国",4200),
        focus("songdu","via-cao-song","book","宋地树下习礼","春秋的宋国 · 今商丘一带",at("一棵大树下练习礼仪",8500)),
        journey("zigong",[["songdu","zhengdu"]],"向西 · 从宋到郑",at("再折向西",11600),{until:"从郑往东南",untilAt:25800}),
        light(["zhengdu"],at("到郑国",13100)),highlightCore(["confucius-zhengdu"],"今天新郑一带",13500),
        focus("zhengdu","zigong","resident","郑人给子贡指路","师生在城东门会合",at("一名郑人告诉子贡",18200)),
        journey("chen-lodging",[["zhengdu","chendu"]],"东南 · 从郑到陈",at("从郑往东南",25800)),
        light(["chendu"],at("到陈国",26900)),highlightCore(["confucius-chendu"],"陈都在今天",27700),
        focus("chendu","chen-lodging","house","司城贞子 · 留人住下","陈地收留了孔子一行",at("司城贞子",32300),"geography"),
      ],sources:[shiji,cao,song,zheng,chen],
    }),
    shot({
      phase:"action",heading:"在陈绝粮，子路把心里的话问了出来",when:"约前489年 · 陈蔡之困",
      area:"陈 · 蔡 · 楚国方向",sites:["chendu","caidi"],regions:["confucius-chendu","confucius-caidi"],lensSpan:6.0,
      caption:"陈、蔡两处为国都方位参照 · 断粮地点未详",
      evidenceLabel:"《论语》记在陈 · 《史记》叙陈蔡之间",
      opening:"陈都在今淮阳，蔡地以今凤台一带指示。两点之间没有断粮现场的确址。",
      quote,
      spoken:[
        say("约在公元前四八九年。《论语》说，他们在陈国断了粮。随行的人饿病了，有的人已经起不来。"),
        say("子路忍不住问孔子，君子也会落到这地步吗？《论语》记下了孔子答他的话。"),
        say(quote.text,"quote"),
        say("话说给眼前挨饿的人听，意思是遇到困境也要守住自己。至于他们在陈蔡之间具体哪里缺粮，古书没写出确址。","resolution"),
      ],
      stageBeats:[beat("no-grain","从者饿病","《论语》记在陈绝粮"),beat("zilu","子路发问","同行的人也在承受饥饿"),beat("lunyu","《论语》原声","孔子答子路")],
      actions:[
        light(["chendu"]),highlightCore(["confucius-chendu"]),
        focus("chendu","no-grain","grain","在陈绝粮","有人饿病，已经起不来",at("在陈国断了粮",4300),"blocked"),
        focus("chendu","zilu","person","子路 · 同行弟子","君子也会落到这地步吗",at("子路忍不住问孔子",11300),"message"),
        {type:"float",voice:true,beat:"lunyu",cueKind:"quote",fallback:20600,until:"话说给眼前",untilAt:24500},
        light(["caidi"],at("他们在陈蔡之间",27500)),highlightCore(["confucius-caidi"],"他们在陈蔡之间",27500),
      ],sources:[weiling,shiji,chronology,chen,cai],
    }),
    shot({
      phase:"action",heading:"颜回留在身边，子贡去了楚国",when:"约前489年 · 《史记》所叙",
      area:"陈蔡之间 · 望向楚 · 后返卫国",sites:["chendu","caidi","weidu"],
      regions:["confucius-chendu","confucius-caidi","confucius-weidu"],lensSpan:7.9,
      caption:"楚方向用楚国参考范围提示 · 使者行程未详",
      evidenceLabel:"解困经过 · 据《史记》",
      opening:"陈、蔡为这段记载的背景。地图只提示楚的方向，再把眼光拉回卫。",
      spoken:[
        say("《史记》把经过写得更细。楚国来请孔子，陈、蔡的大夫担心他被楚国任用，就派人拦住了这一行。"),
        say("颜回仍在身边，他劝老师继续做自己主张的事。另一个学生子贡，替同行的人出去，到了楚国。"),
        say("按《史记》的说法，楚昭王派军队来迎，一行人才脱困。孔子最终没在楚国留下，后来又回到了北边的卫国。","resolution"),
      ],
      stageBeats:[beat("yanhui","颜回留下","留在同行的人中"),beat("zigong-to-chu","子贡赴楚","楚昭王遣军来迎"),beat("back-wei","后来返回卫国","从楚回到北边")],
      actions:[
        light(["chendu","caidi"]),highlightCore(["confucius-chendu","confucius-caidi"]),
        focus("chendu","yanhui","person","颜回 · 留在老师身边","据《史记》所叙",at("颜回仍在身边",11000)),
        highlightCore(["spring-chu"],"到了楚国",20700),
        focus("chendu","zigong-to-chu","letter","子贡赴楚 · 楚昭王遣人来迎","楚国用底色提示 · 具体行程未详",at("另一个学生子贡",17000),"message"),
        light(["weidu"],at("北边的卫国",29600)),highlightCore(["confucius-weidu"],"北边的卫国",29600),
        focus("weidu","back-wei","fort","返回卫国","为归鲁作下一站",at("后来又回到了北边的卫国",28300),"geography"),
      ],sources:[shiji,chronology,chen,cai,wei],
    }),
    shot({
      phase:"aftermath",heading:"冉求说起老师，鲁国派人来迎",when:"约前484年 · 从卫归鲁",
      area:"卫都帝丘 → 鲁都曲阜",sites:["weidu","qufu"],regions:["confucius-weidu"],lensSpan:4.2,
      caption:"归鲁方向示意 · 画出两地的相对方位",
      opening:"这一次从卫地向东走，回到十多年前离开的曲阜。",
      spoken:[
        say("在鲁国，孔子的学生冉求领兵打败了来犯的齐军。季康子问他怎样学会领兵，冉求说，是从孔子那里学的。"),
        say("季康子随后派人送上礼物，把孔子请回鲁国。约公元前四八四年，孔子从卫国向东回到了曲阜。"),
        say("鲁国的当权者后来还向孔子问政，他没有再受任办政事。孔子晚年还在教学生。《论语》把这些师生对答传了下来。","memory"),
      ],
      stageBeats:[beat("ranchiu","冉求说起老师","季康子问他向谁学"),beat("return-lu","向东归鲁","鲁国派人来迎"),beat("teach","晚年留在鲁地","师生对答流传下来")],
      actions:[
        light(["weidu"]),highlightCore(["confucius-weidu"]),
        light(["qufu"],at("在鲁国",300)),highlightCore(["spring-lu"],"在鲁国",300),
        focus("qufu","ranchiu","person","冉求 · 孔子的学生","把领兵的本领归功于老师",at("孔子的学生冉求",1400)),
        journey("return-lu",[["weidu","qufu"]],"向东 · 从卫返鲁",at("从卫国向东",20100)),
        focus("qufu","return-lu","fort","归鲁 · 约前484年","离开家乡十多年后",at("向东回到了曲阜",20700),"geography"),
        focus("qufu","teach","book","师生对答留在《论语》","《论语》也记得子路的疑问",at("孔子晚年还在教学生",29100),"message"),
      ],sources:[shiji,chronology,qufu,weiling],
    }),
    shot({
      phase:"aftermath",heading:"司马迁到了曲阜，看到还有学生在那里习礼",when:"汉代记述 · 今日寻迹",
      relatedStories:[{id:"emotion-hero-wu-zixu",label:"接着看 · 伍子胥与吴越"}],
      area:"山东曲阜 · 孔庙、孔府与孔林",sites:["qufuToday"],map:"today",lensSpan:4.0,
      caption:"今日图点为三处纪念遗存的区域参照",
      opening:"回到今天的曲阜。波折发生在列国，弟子和后来的人把记忆留在鲁地。",
      spoken:[
        say("几百年后，写《史记》的司马迁去过曲阜。他进孔子的庙堂看礼器，还见到有学生在那里按时习礼。","memory"),
        say("今天到曲阜，可以沿着孔庙、孔府和孔林寻迹。一个看历代祭祀，一个看孔氏家族生活，还有一处是孔子和后人的墓地。","memory"),
        say("庙里留着后人续下来的礼。读回《论语》，也还能看见那群一起挨过饿的师生，听见子路把话问出了口。","resolution"),
      ],
      stageBeats:[beat("sima-qufu","司马迁访鲁","见到后世学生习礼"),beat("three-sites","今日曲阜 · 三处寻迹","孔庙、孔府、孔林"),beat("remember-zilu","回读《论语》","子路问的话还在")],
      actions:[
        light(["qufuToday"]),
        focus("qufuToday","sima-qufu","book","司马迁访鲁","见诸生习礼",at("司马迁去过曲阜",4100),"message"),
        {type:"person-chain",place:"qufuToday",beat:"three-sites",active:0,rows:[
          {name:"孔庙",event:"历代祭祀与礼制"},{name:"孔府",event:"孔氏家族居所"},{name:"孔林",event:"孔子及后人墓地"},
        ],...at("可以沿着孔庙",12900)},
        focus("qufuToday","remember-zilu","book","读回《论语·卫灵公》","孔子答子路的话留了下来",at("读回《论语》",26700),"message"),
      ],sources:[shiji,heritage,weiling],
    }),
  ].map((frame,originalOrder)=>({...frame,originalOrder}));
}
