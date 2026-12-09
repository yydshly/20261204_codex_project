import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const liQingzhaoId = "li-qingzhao-jinshi";
export const liQingzhaoTitle = "李清照与《金石录》 · 南渡时带走的书";

const afterword = ["李清照《金石录后序》","https://zh.wikisource.org/zh-hans/金石錄後序_(李清照)"];
const hong = ["洪迈《容斋四笔》卷五 · 赵德甫金石录","https://zh.wikisource.org/zh-hans/容齋四筆/卷五#赵德甫金石录"];
const gao = ["《宋史》卷二四 · 高宗纪，建炎初年","https://zh.wikisource.org/zh-hans/宋史/卷024"];
const war = ["《宋史》卷二五 · 高宗纪，金兵南下与宋廷辗转","https://zh.wikisource.org/zh-hans/宋史/卷025"];
const chronicle = ["山东地情档案《李清照志》· 生平与年谱","https://shandong-chorography.org/database/zzmj/section/6/article/9/"];
const exile = ["山东地情档案《李清照志》· 漂泊江南","https://shandong-chorography.org/database/zzmj/section/6/article/12/"];
const dateSources = ["山东地情档案《李清照志》· 后序系年考异","https://shandong-chorography.org/database/c1a/section/3/article/19/"];
const books = ["《金石录》三十卷 · 四库本","https://zh.wikisource.org/zh-hans/金石録_(四庫全書本)"];
const edition = ["国家图书馆 · 宋元珍籍述要《金石录》","https://www.nlc.cn/migrated/www.nlc.cn/newhxjy/wjsy/wjls/wjqcsy/wjd28q/d28qtzdt/201011/P020101124400116511323.pdf#page=1"];
const canal = ["中国世界文化遗产监测预警总平台 · 宋代江淮运河","https://www.wochmoc.org.cn/contents/29/681.html"];

const loc = (name,coords,source,description,labelSide) =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0]});
const places = {
  qingzhou:loc("青州 · 今山东青州",[118.48,36.685],chronicle,"夫妇藏书、共同校勘的地方。后序记留在故宅的一批书物毁于兵火。","right"),
  kaifeng:loc("开封 · 北宋东京",[114.34,34.80],gao,"靖康时金军攻下北宋都城，引发南渡。","left"),
  shangqiu:loc("应天府 · 今商丘",[115.65,34.39],gao,"1127年赵构在此即位，南宋由此建立。","right"),
  donghai:loc("东海 · 今连云港一带",[119.17,34.56],afterword,"李清照记南行时到了东海。点位取今连云港一带，登舟点未详。","right"),
  huai:loc("淮河 · 渡淮方向",[118.98,33.44],afterword,"后序记连舻渡淮。地图只示渡河方向，渡处未详。","left"),
  jiang:loc("长江 · 渡江方向",[119.13,32.22],afterword,"后序记渡江后到建康。水道转折为示意，无法逐段复原。","right"),
  jiankang:loc("建康 · 今南京",[118.78,32.06],exile,"夫妇南下抵达。1129年赵明诚在建康病逝。","left"),
  riverBend:loc("皖江 · 水道走向示意",[118.29,31.32],afterword,"用于表示逆江往池阳、顺江回建康的方向，非另一个停靠点。","right"),
  chiyang:loc("池阳 · 今安徽池州贵池",[117.49,30.65],exile,"1129年在这里暂安家属。赵明诚离开应召，李清照后来闻讯赶去建康。","left"),
  huzhou:loc("湖州 · 赵明诚未赴任",[120.10,30.87],exile,"朝廷命赵明诚知湖州，他途中生病，未到任。","right"),
  hongzhou:loc("洪州 · 今江西南昌",[115.89,28.676],exile,"李清照遣人寄送藏品的目的地。城陷后，送去的一批藏品散失。","left"),
  zhangAn:loc("章安 · 今浙江台州一带",[121.426,28.718],afterword,"李清照追随宋廷避难时记朝廷驻章安。点位取今台州章安一带。","right"),
  offshore:loc("浙东近海 · 走向示意",[121.66,28.31],afterword,"南下温州的海路方向，非实测航线或停舟点。","right"),
  wenzhou:loc("温州 · 经海道到达",[120.68,28.016],afterword,"后序记从御舟沿海到温州。","left"),
  shan:loc("剡地 · 今浙江嵊州一带",[120.83,29.60],exile,"曾寄藏铜器与写本。只标地区，寄藏处不详。","left"),
  yuezhou:loc("越州会稽 · 今浙江绍兴",[120.58,30.0],afterword,"后序记在会稽寄居钟氏，屋内收藏遇盗。","left"),
  linan:loc("临安 · 今杭州",[120.16,30.25],dateSources,"绍兴初年再到杭州。此处作为整理书稿与写后序的背景，确切住址未详。","left"),
};

const rep = (place,name,coords,year,id,color) => ({place,name,coords,shape:{year,id},color,idleLabel:name});
const realms = [
  rep("jin","金",[116.3,39.0],1126,"Great Jin","#946044"),
  rep("song","南宋",[118.1,28.8],1139,"Southern Song","#4d6958"),
  rep("oldSong","北宋旧域",[111.8,31.8],1100,"Northern Song","#6c7665"),
];
const north = [108.5,29.0,125,41.5];
const southward = [114.4,29.2,122.9,38.0];
const yangtze = [115.6,28.5,121.7,33.7];
const hongzhouView = [112.7,25.6,120.7,33.4];
const zhedong = [118.4,26.4,123.0,31.35];
const farewell = [111.8,26.0,123.0,38.0];
const base = {
  map:"linan",mapLayout:"jinshi",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/song-jinshi.svg",cellSize:96,columns:2,
    roles:["li-qingzhao","zhao-mingcheng"],caption:"宋代人物身份示意"},
};
const camera = (id,bounds,start,locatorOverview) => ({
  regionalCamera:{id:liQingzhaoId+"-"+id,bounds,start},
  contextMap:{labelsOnly:true,references:realms.slice(0,2),locatorOverview},
});
const pin = (cue,place,label,owner="song") => ({type:"city-control",cue,place,owner,label});
const turn = (cue,view,text) => ({...callout(cue,text),view});
const clear = cue => ({type:"focus-clear",cue});
const go = (cue,sites,direction,tone="envoy",traveler="party",until) => ({
  ...arrow(cue,sites,direction,tone,traveler,until),compact:true,priorityLabel:true,travelMs:5000,
  ...(traveler==="boat"&&{water:true}),
});
const compare = (cue,sites,direction) => ({
  type:"bearing",cue,paths:[sites],direction,tone:"memory",approximate:true,compact:true,priorityLabel:true,
});
const person = (cue,place,name,role,detail,slot="person",until) => ({
  ...character(cue,place,name,role,detail,until),slot,
});
const li = (cue,place,detail,until) => person(cue,place,"李清照","li-qingzhao",detail,"li",until);
const zhao = (cue,place,detail,until) => person(cue,place,"赵明诚","zhao-mingcheng",detail,"zhao",until);
const ledger = (cue,state) => ({type:"jinshi-folio",cue,state});
const strip = (kind,title,steps) => ({
  kind,title,minWidth:222,topFirst:true,steps:steps.map(([name,symbol])=>({name,symbol})),
});
const step = (cue,step,note) => ({type:"story-strip",cue,step,note});
const carried = {text:"凡屡减去，尚载书十五车。",by:"李清照《金石录后序》"};
const reading = {text:"今日忽阅此书，如见故人。",by:"李清照《金石录后序》"};

export function liQingzhaoEpisode() {
  return episode(places,[
    {
      ...base,...camera("qingzhou",north,[117.2,35.7,1.10],"开封以东 · 青州与商丘"),
      map:"jingkang",next_map:"linan",cutCue:"赵构在商丘即位",cutAfter:19400,
      contextMap:{labelsOnly:true,references:realms,locatorOverview:"开封以东 · 青州与商丘"},
      initialTerritories:["jin","oldSong"],
      phase:"opening",when:"1126—1127年 · 靖康到建炎",area:"开封 / 青州 / 商丘",
      heading:"同一场战乱，有人退入西山，也有人从青州南下",
      opening:"接八字军篇末的青州。先标开封告急和商丘即位，再回到李清照与赵明诚的藏书。",
      caption:"靖康前后 · 浅色为北宋旧域参照",
      afterCaption:"建炎初 · 江南色块示南宋逐步稳住的地区",
      sites:["qingzhou","kaifeng","shangqiu"],
      spoken:[
        say("上篇，王彦退到共城西山，收拢失散的士卒。把时间拨回那场战乱，向东看山东青州。李清照和赵明诚多年收来的书、画和古器，就放在这里的旧宅。","context"),
        say("金军攻进开封。到一一二七年，赵构在商丘即位，南宋刚建立，北方许多地方还在打仗。赵明诚因母亲去世先往江南奔丧。战事越来越近，李清照也挑出一批书物，带着它们南下。","action"),
        say("他们早年常一起核对书本，给书卷装订、题签。青州的归来堂还有书柜和簿册，取书要登记。现在，先得决定哪些能带出门。","resolution"),
      ],
      actions:[
        pin(null,"qingzhou","青州 · 夫妇藏书"),
        pin("金军攻进开封","kaifeng","开封 · 北宋旧都失守","jin"),
        pin("赵构在商丘即位","shangqiu","商丘 · 南宋初立"),
        {type:"territory-context",cue:"南宋刚建立",places:["jin","song"],highlight:["song"]},
        turn("多年收来的书",[118.0,36.25,1.20],"看开封以东 · 今山东青州"),
        li("李清照也挑出","qingzhou","择物南下"),
        zhao("他们早年常一起","qingzhou","共同校理藏书"),
        focus("取书要登记","qingzhou","book","归来堂要凭簿取书","共同校勘 · 装订题签 · 按簿取阅"),
      ],sources:[afterword,hong,gao,chronicle],
    },
    {
      ...base,...camera("packing",southward,[118.42,36.05,1.37],"青州 · 分检书物"),
      phase:"action",when:"1127年 · 离开青州",area:"青州旧宅",
      heading:"一次次减省，最后还是装了十五车书",
      opening:"旁白按后序逐步点出留下的书、画、古器。十五车是李清照写下的书车数。",
      caption:"分检据后序 · 书画古器为类型示意",
      sites:["qingzhou"],
      quote:carried,
      spoken:[
        say("从青州走，东西太多，路上载不动。李清照写，先留下大而重的印本、画幅多的画，以及没有铭文的古器。后来又减掉官刻书、寻常的画和沉重的器物。","context"),
        say("东西减了又减，她在后序里留下这句话。","narration"),
        say(carried.text,"quote"),
        say("她带走的是挑过的书、画和古器。十五车说的是书，后序没有逐件列出所带东西。旧宅还锁着书和器物，占了十多间屋，原想着次年再备船运走。","resolution"),
      ],
      actions:[
        pin(null,"qingzhou","青州 · 收拾书物"),
        li("李清照写","qingzhou","选书物南下","东西减了又减"),
        ledger("大而重的印本","books"),
        ledger("画幅多的画","paintings"),
        ledger("没有铭文的古器","bronzes"),
        ledger(carried.text,"carts"),
        ledger("旧宅还锁着","rooms"),
      ],sources:[afterword,hong,chronicle],
    },
    {
      ...base,...camera("two-rivers",southward,[118.9,34.95,1.08],"东海、淮河、长江与建康"),
      phase:"action",when:"1127—1128年 · 南渡初",area:"青州 → 东海 → 建康",
      heading:"带走的书渡了两条河，留下的书遇到兵火",
      opening:"按后序所列节点分段推进。青州兵火单独回看，用颜色区分运走与留在旧宅的那批。",
      caption:"只连后序所记节点和渡河方向 · 线路为示意",
      sites:["qingzhou","donghai","huai","jiang","jiankang"],
      spoken:[
        say("带走的书先到东海一带，就是今天连云港附近。后序说，到这一带以后，船一艘接一艘渡淮河，又渡长江，最后到了建康，也就是今天的南京。具体在哪里渡河，她没有写。","context"),
        say("回看北边的青州。后序记金军攻下青州，留在旧宅的那十多间屋里的书物烧掉了。那是原来打算后来再运走的一批。","action"),
        say("渡江运走的书物还在南方。后来赵明诚离开建康任所，两个人又顺着长江继续走。","resolution"),
      ],
      actions:[
        pin(null,"qingzhou","青州 · 出发"),
        go("先到东海一带",["qingzhou","donghai"],"向南 · 青州至东海","envoy","cart","具体在哪里渡河"),
        pin("连云港附近","donghai","东海 · 登舟一带"),
        go("船一艘接一艘渡淮河",["donghai","huai"],"向南渡淮 · 走向示意","envoy","boat","回看北边的青州"),
        pin("渡淮河","huai","淮河 · 渡处未详"),
        go("又渡长江",["huai","jiang","jiankang"],"渡长江 · 至建康","envoy","boat","回看北边的青州"),
        turn("又渡长江",[118.94,32.90,1.27],"从淮河以南移向长江"),
        pin("最后到了建康","jiankang","建康 · 今南京"),
        turn("回看北边的青州",[118.37,36.22,1.23],"回看旧宅 · 这批书物没有上船"),
        pin("金军攻下青州","qingzhou","青州旧宅 · 藏品毁于兵火","jin"),
        ledger("书物烧掉了","fire"),
      ],sources:[afterword,hong,chronicle,canal],
    },
    {
      ...base,...camera("parting",yangtze,[118.18,31.37,1.19],"建康、池阳和湖州"),
      phase:"action",when:"1129年 · 建炎三年",area:"建康 ↔ 池阳 / 湖州",
      heading:"在池阳分别，李清照后来赶回建康",
      opening:"路线箭头表示实际行程的大致方向。湖州用独立标记表示受命的新任所。",
      caption:"行程为走向示意 · 赵明诚未到湖州任上",
      sites:["jiankang","chiyang","huzhou"],
      spoken:[
        say("一一二九年，二人从建康逆江到了池阳，就是今天安徽池州贵池一带。朝廷命赵明诚去湖州做知州，他先要赴召，把家留在池阳。","context"),
        say("分别前，李清照问，遇上紧急的事怎么办。赵明诚让她跟着大家走。实在带不动，先舍辎重和衣被，再舍书册卷轴、古器，最要紧的宗器自己抱着。","action"),
        say("赵明诚没有到湖州，盛暑赶路时病倒了。李清照接到病讯，解缆乘船赶往建康。建炎三年农历八月十八，赵明诚病逝。按她的回忆，他最后还提笔写诗。","resolution"),
      ],
      actions:[
        pin(null,"jiankang","建康 · 两人先在这里"),
        go("从建康逆江",["jiankang","riverBend","chiyang"],"向西南溯江 · 到池阳","envoy","boat","接到病讯"),
        pin("到了池阳","chiyang","池阳 · 今池州贵池"),
        zhao("命赵明诚去湖州","chiyang","受命知湖州","赵明诚没有到湖州"),
        pin("命赵明诚去湖州","huzhou","湖州 · 受命，未到任","memory"),
        li("家留在池阳","chiyang","留在池阳","接到病讯"),
        ledger("先舍辎重和衣被","priorities"),
        ledger("赵明诚没有到湖州","close"),
        go("接到病讯",["chiyang","riverBend","jiankang"],"顺江向东北 · 李清照赶往建康","dispatch","boat"),
        turn("解缆乘船",[118.11,31.34,1.26],"顺江赶回建康 · 与先前上行方向相反"),
        pin("赵明诚病逝","jiankang","建康 · 赵明诚病逝","memory"),
        focus("最后还提笔写诗","jiankang","brush","后序记临终作诗","现场的记述出自李清照的回忆"),
      ],sources:[afterword,hong,exile],
    },
    {
      ...base,...camera("hongzhou",hongzhouView,[116.36,29.55,1.16],"长江以南 · 洪州"),
      phase:"action",when:"1129年 · 建炎三年冬前后",area:"洪州 · 今南昌",
      heading:"送到洪州的藏品又散了一批，留下的是随身所存",
      opening:"洪州标寄送目的地。另一本清单依次亮出李清照当时还留在身边的藏品。",
      caption:"洪州陷落月份记载有异 · 图上只标寄藏去处",
      sites:["hongzhou"],
      storyStrip:strip("jinshi-kept","洪州一批散失后，身边还有",[
        ["轻小书帖","chest"],["诗文写本","book"],["石刻拓本","stele"],["古铜器","ding"],
      ]),
      spoken:[
        say("办完丧事，战事更紧。李清照想到赵家有亲属在洪州，就是今江西南昌，便托两名旧吏先把行李送去。洪州后来失守，这一批东西只好弃下。","context"),
        say("她记自己还留下了轻小的卷轴书帖，李白、杜甫、韩愈、柳宗元等人的诗文写本，还有《世说》和《盐铁论》。再有几十轴汉唐石刻的副本、十多件古铜器和一些南唐写本。","action"),
        say("这些是她记得病中放在卧房里的东西，才没有和寄到洪州的一批一同散失。接下来，她还要带着它们躲过浙东的战事。","resolution"),
      ],
      actions:[
        pin("亲属在洪州","hongzhou","洪州 · 今江西南昌"),
        turn("先把行李送去",[115.8,28.95,1.30],"此处点的是寄送目的地 · 未复原运输路线"),
        focus("洪州后来失守","hongzhou","chest","寄往洪州的一批散失","《后序》说只得弃下，不知逐件去处"),
        pin("洪州后来失守","hongzhou","洪州 · 失守","jin"),
        clear("还留下了轻小的"),
        step("轻小的卷轴书帖",0,"这些卷轴和书帖留在身边"),
        step("诗文写本",1,"唐人诗文写本及《世说》《盐铁论》"),
        step("汉唐石刻的副本",2,"指留在身边的拓本等副本"),
        step("十多件古铜器",3,"还有一些南唐写本"),
      ],sources:[afterword,war,exile],
    },
    {
      ...base,...camera("zhedong",zhedong,[121.12,28.78,1.11],"浙东避难 · 台州、温州、越州"),
      phase:"action",when:"1129—1131年前后 · 浙东避难",area:"章安 → 温州 / 越州 · 剡地",
      heading:"她跟船到温州，又去越州，寄在剡地的一批也没留住",
      opening:"画出后序明确提及的沿海南行一段。温州到越州按先后位置对照。",
      caption:"后序所载节点 · 海路走向与寄藏地均为示意",
      sites:["zhangAn","wenzhou","yuezhou","shan"],
      spoken:[
        say("沿上游再走已经不成。李清照去投奔任官的弟弟李迒。后序里，她写到台州一带的章安，那里一度是宋廷驻处。她后来随御舟沿海到温州，又到了越州。","context"),
        say("有人传她要把东西送给金人。她说这是一则谣传，自己因为害怕想把铜器交给朝廷，没赶得上。她把铜器和写本寄在剡地，就是今天浙江嵊州一带。后来这批东西被人取走。","action"),
        say("这时仍有一些书画和砚墨留在身边。她把几只竹箱放在床下，自己开合。可到了会稽，还是没能守住。","resolution"),
      ],
      actions:[
        pin("台州一带的章安","zhangAn","章安 · 今台州一带"),
        go("随御舟沿海到温州",["zhangAn","offshore","wenzhou"],"沿浙东近海向南 · 走向示意","envoy","boat","又到了越州"),
        pin("到温州","wenzhou","温州 · 海道到达"),
        pin("又到了越州","yuezhou","越州 · 今绍兴"),
        compare("又到了越州",["wenzhou","yuezhou"],"温州 / 越州 · 先后抵达"),
        turn("又到了越州",[120.7,29.35,1.19],"从浙南回看越州 · 中途路线未详"),
        pin("寄在剡地","shan","剡地 · 今嵊州一带","memory"),
        focus("这批东西被人取走","shan","chest","剡地寄藏又散","后序记铜器和写本被取去"),
        clear("她把几只竹箱"),
        ledger("她把几只竹箱","bedside"),
      ],sources:[afterword,war,exile],
    },
    {
      ...base,...camera("lost-chests",zhedong,[120.57,29.88,1.36],"会稽 · 今绍兴"),
      phase:"action",physical_map:true,when:"绍兴初 · 会稽旧事",area:"越州会稽 · 今绍兴",
      heading:"床下五箱书画被盗，邻人拿来十八轴",
      opening:"根据李清照自述，区分五只竹箱和送来的十八轴。寄居处没有确址。",
      caption:"后序自述 · 箱、轴分别计数 · 住处未详",
      sites:["yuezhou"],
      spoken:[
        say("会稽就是今天绍兴。李清照借住在钟家。有一夜，有人凿穿墙壁，把床下五只竹箱搬走了。她悬赏找东西。过了两天，邻人钟复皓拿来十八轴求赏。","context"),
        say("剩下的大部分没有追回来。她说，到后来只剩一些零散、不成套的书册，还有几种书帖，她还是很爱惜。哪一幅画最后到了谁手里，后序没有逐件写下来。","resolution"),
      ],
      actions:[
        pin(null,"yuezhou","会稽 · 今绍兴","memory"),
        li("借住在钟家","yuezhou","寄居钟氏","有人凿穿墙壁"),
        ledger("五只竹箱搬走了","stolen"),
        ledger("拿来十八轴","recovered"),
        ledger("只剩一些零散","fragments"),
      ],sources:[afterword,hong,exile],
    },
    {
      ...base,...camera("edition",farewell,[119.42,30.92,1.27],"临安与开封 · 江南往北"),
      map:"linan-stabilized",phase:"aftermath",when:"绍兴初年 · 整理《金石录》",area:"临安 / 开封",
      heading:"藏品散了，她整理遗稿，再把聚散写进后序",
      opening:"看一册《金石录》里有什么，再读后序。篇末沿地理方位回到宗泽守开封。",
      caption:"后序有绍兴二年、四年之异 · 临安标整理背景",
      sites:["linan","kaifeng"],
      quote:reading,
      spoken:[
        say("回到临安，也就是今天杭州。李清照继续整理赵明诚留下的《金石录》稿。全书三十卷，前十卷按年代列目录，后二十卷是对碑刻、铜器铭文的考辨题跋。","context"),
        say("李清照翻书，又想起赵明诚当年下值以后校勘、写题跋的样子。她在后序里写。","narration"),
        say(reading.text,"quote"),
        say("这篇后序写下两人怎样搜集、校书，也写下每一次聚散。传本落款有绍兴二年和四年之别。今天仍有宋刻本存世。再把地图向北拉回建炎初的开封，下一篇，讲宗泽怎么守在那儿。","memory"),
      ],
      actions:[
        pin(null,"linan","临安 · 今杭州"),
        li("继续整理","linan","整理《金石录》遗稿","李清照翻书"),
        ledger("全书三十卷","catalog"),
        ledger("后二十卷","annotations"),
        ledger(reading.text,"afterword"),
        {...original(reading,"这篇后序写下"),place:"linan"},
        {...focus("宋刻本存世","linan","book","《金石录》传世刻本","呈现传世书影，并附馆藏与版本说明"),beat:"jinshi-museum-edition"},
        {type:"jinshi-folio",cue:"向北拉回",state:"close"},
        clear("向北拉回"),
        turn("向北拉回",[115.95,33.72,1.30],"回到建炎初 · 看北宋旧都开封"),
        pin("建炎初的开封","kaifeng","开封 · 下一站宗泽守城"),
      ],sources:[afterword,hong,books,edition,dateSources],
      relatedStories:[link("emotion-hero-zong-ze","宗泽守开封")],
    },
  ],{eraLabel:"北宋覆亡 · 南宋初年",shortLabels:true});
}
