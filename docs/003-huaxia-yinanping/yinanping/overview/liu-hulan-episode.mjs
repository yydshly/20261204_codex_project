import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {fenReach} from "./liu-hulan-fen.mjs";

export const liuHulanId = "emotion-v4-liu-hulan";
export const liuHulanTitle = "村里的锣响了 · 刘胡兰与云周西村";

const yun = ["云南大学 · 至公堂讲演与报刊记录","https://www.ynu.edu.cn/info/1101/32704.htm"];
const local = ["吕梁市人民政府 · 刘胡兰生平、围村及同日遇难的六位村民","https://www.lvliang.gov.cn/zjll/mlll/lsmr/200702/t20070201_231961.html"];
const family = ["新华网 · 刘胡兰的家人、妇女工作与纪念馆","https://www.xinhuanet.com/politics/2021-05/24/c_1127484827.htm"];
const memoir = ["《红广角》· 云周西村陈德和回忆（人民网）","http://dangshi.people.com.cn/n/2015/0519/c85037-27024491.html"];
const record = ["国防部网站 · 山西省档案馆藏张全宝供词及刘胡兰遗物","https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4889665.html"];
const press = ["《山西日报》· 纪念馆供稿、1947年《晋绥日报》节录与同难者名单","https://news.sina.com.cn/s/2007-01-12/085010982279s.shtml"];
const protectedSite = ["《吕梁市人民政府公报》· 刘胡兰就义处及观音庙位置","https://www.lvliang.gov.cn/llxxgk/zfxxgk/xxgkml/zfgb/2025zfgb/d1q/202502/P020250703550206106645.pdf#page=18"];
const museum = ["中国共产党新闻网 · 刘胡兰纪念馆与七烈士纪念厅","https://cpc.people.com.cn/GB/64176/64180/2534701.html"];
const siteMap = ["© OpenStreetMap 贡献者 · 刘胡兰纪念馆现址（ODbL）","https://www.openstreetmap.org/way/1245192874"];
const fenMap = ["© OpenStreetMap 贡献者 · 汾河现代河道（ODbL）","https://www.openstreetmap.org/relation/1050479"];
const cart = ["中国国家博物馆 · 董力生使用的独轮车","https://www.chnmuseum.cn/zp/zpml/gmww/202209/t20220907_257291.shtml"];

const places = {
  kunming:place("昆明 · 云南大学至公堂",[102.7021,25.0565],yun,"上一回的报告会会址。","left"),
  wenshui:place("文水县城",[112.027,37.437],local,"标到今文水县城。抗战胜利后，阎锡山部驻进县城。","left"),
  village:place("云周西村 · 今刘胡兰村",[112.1946,37.3966],protectedSite,"今刘胡兰村在文水县城东面、汾河西侧。这里标村域；没有给各户标住址。","right"),
  daxing:place("大象村",[112.17383,37.41684],memoir,"村在云周西村西北。两村间虚线表示大致方向。","left"),
  hills:place("文水西山 · 山区方向",[111.92,37.451],local,"县委安排人员上山；目的地仅标向西进入吕梁山区。","left"),
  fen:place("汾河",[112.2474,37.3986],fenMap,"今河道用于地理定位。","right"),
  temple:place("村南大庙旁 · 今就义处一带",[112.1921,37.3913],protectedSite,"就义处与观音庙相邻。图点参照现址区域，不给当日人群标精确站位。","left"),
  museum:place("刘胡兰纪念馆",[112.1921,37.3913],siteMap,"馆区在村南，设七烈士纪念厅，保留受审与遇害相关旧址。","left"),
  ganyu:place("赣榆 · 董力生的家乡",[118.98785,34.88448],cart,"按董力生下一篇的记录在赣榆一带落点。","right"),
};
const lens = (id,bounds,start,compactStart) => ({regionalCamera:{id:"liu-hulan-"+id,bounds,start,compactStart}});
const handoff=lens("handoff",[99,22,118,42],[108,31.4,.87],[108.1,36,.76]);
const county=lens("county",[111.84,37.31,112.27,37.56],[112.066,37.42,.95],[112.081,37.47,.78]);
const land={...lens("villages",[112.144,37.352,112.271,37.445],[112.201,37.402,1],[112.200,37.416,.78]),
  cityPlan:[{part:"fen",open:true,outline:fenReach}]};
const near=lens("village",[112.176,37.377,112.218,37.417],[112.194,37.393,.99],[112.192,37.401,.79]);
const east=lens("ganyu",[109.7,32.5,121,40.5],[115.4,36.18,1.04],[115.55,37.6,.76]);
const base={
  map:"postwar-surrender",segment:0,mapLayout:"liu-hulan",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-liu-hulan.svg",cellSize:96,columns:5,
    roles:["hulan","mother","neighbor","villager","reporter"],caption:"人物剪影和物件为示意。"},
};
const pin=(cue,place,label,owner="place")=>({type:"city-control",cue,place,label,owner:"hulan-"+owner});
const role=(cue,place,name,art,detail,until)=>({
  ...character(cue,place,name,art,detail,until),compact:true,
  cardWidth:Math.max(130,58+name.length*14,56+detail.length*11),
});
const panel=(cue,state,place)=>({type:"liu-hulan-visual",cue,state,place,locate:false,panelHeight:state==="roster"?157:148});
const camera=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const walk=(cue,from,to,label,tone="move",traveler=null)=>({
  ...arrow(cue,[from,to],label,"hulan-"+tone,traveler),compact:true,priorityLabel:true,directionOverall:true,
});
const lineFromReport="死有什么可怕！";

export function liuHulanEpisode(){
  return episode(places,[
    {
      ...base,...handoff,phase:"opening",when:"1946年夏至1947年初",area:"云南昆明 / 山西文水",
      heading:"从昆明的报告会，来到山西文水的一个村",
      caption:"昆明至文水 · 导览视线转场",sites:["kunming","village"],
      opening:"从至公堂抬远看全国，再落到山西文水。故事发生在汾河西面的云周西村。",
      spoken:[
        say("上一回在昆明，有人记下闻一多的讲演。半年后，内战已经打到许多地方。把地图往北移，到一九四七年初的山西文水。","context"),
        say("从文水县城往东，到汾河西边，有个云周西村。刘胡兰就在那里长大。今天，村子以她的名字命名。"),
      ],
      actions:[
        pin(null,"kunming","昆明 · 上一回"),panel(null,"kunming","kunming"),
        camera("到一九四七年初的山西文水",[112.05,37.29,1.07],[111.95,39.76,.86],"从昆明转到山西晋中。"),
        pin("文水县城往东","village","云周西村 · 今刘胡兰村","focus"),panel("文水县城往东","village","village"),
      ],sources:[yun,local,protectedSite],
    },
    {
      ...base,...county,phase:"opening",when:"抗战期间至1946年夏",area:"文水县城 / 云周西村",
      heading:"刘胡兰在村里长大，先做儿童团工作，后来进了妇救会",
      caption:"县城 · 吕梁山区 · 汾河平川",sites:["wenshui","village","hills"],
      opening:"县城在村西。小时候的刘胡兰在村里念书，继母胡文秀在家教她识字。",
      spoken:[
        say("抗战时，文水有了抗日小学。胡文秀是刘胡兰的继母，她一面纺线，一面教孩子认字。刘胡兰后来参加村里的儿童团。"),
        say("她又去上妇女训练班，回村做妇女救国会的秘书，和乡亲一起送公粮、做军鞋。一九四六年夏，她成了中国共产党候补党员。"),
      ],
      actions:[
        pin(null,"village","云周西村","focus"),pin(null,"wenshui","文水县城"),
        role("胡文秀是","village","胡文秀","mother","继母，教胡兰识字","参加村里的儿童团"),
        panel("一面纺线","literacy","village"),
        role("参加村里的儿童团","village","刘胡兰","hulan","从儿童团到妇救会"),
        panel("参加村里的儿童团","children","village"),panel("妇女救国会的秘书","women","village"),
        panel("做军鞋","shoes","village"),panel("候补党员","member","village"),
      ],sources:[family,local],
    },
    {
      ...base,...county,phase:"action",when:"1946年秋冬",area:"文水西山 / 晋中平川 / 大象村",
      heading:"县城与平川的局势变紧，有人上山，有人留村",
      caption:"山区转移线 · 只标方向",sites:["wenshui","hills","village","daxing"],
      opening:"文水的西边是吕梁山区，东边是平川。进山是当时部分干部的去向。",
      spoken:[
        say("抗战胜利后，阎锡山部占了文水县城。到一九四六年秋，又向晋中的平川推进。文水县委让许多干部向西转移到山区，只留下少数人继续在村庄做事。"),
        say("刘胡兰起初请求留在云周西村。冬天，地方武装处死了村长石佩怀，刘胡兰协助过这一行动。阎锡山部和地主武装随后到村里报复。"),
      ],
      actions:[
        pin(null,"village","云周西村"),pin("占了文水县城","wenshui","文水县城 · 阎锡山部","pressure"),
        panel("向晋中的平川推进","plain","village"),
        pin("向西转移","hills","文水西山 · 山区方向","focus"),
        walk("向西转移","village","hills","向西 · 部分干部上山","west"),
        panel("向西转移","hills","hills"),
        role("请求留在","village","刘胡兰","hulan","留在云周西村"),
        panel("请求留在","stay","village"),panel("协助过","reprisal","village"),
      ],sources:[local,family,memoir],
    },
    {
      ...base,...land,phase:"action",when:"1947年1月8日及12日",area:"大象村 / 云周西村 / 汾河西岸",
      heading:"第一次搜捕带走两名后来遇难的人，四天后村口被封",
      caption:"大象村在西北 · 汾河在村东",sites:["daxing","village","fen"],
      opening:"先标大象村与云周西村之间的方位，再拉近村口。汾河线是今天的地理参照。",
      spoken:[
        say("一月八日，石三槐和石六儿等人被抓到大象村。石三槐是负责传递消息的交通员，石六儿是村里的民兵。大象村就在云周西村西北。"),
        say("四天后，原本准备上山的刘胡兰还没出发，村口已经被阎锡山部封住。后来同村人回忆，先前被抓的两个人，这一天被带回了云周西村。"),
      ],
      actions:[
        pin(null,"village","云周西村","focus"),pin(null,"fen","汾河 · 今河道"),
        pin("抓到大象村","daxing","大象村 · 西北","pressure"),panel("抓到大象村","taken","daxing"),
        role("负责传递消息","daxing","石三槐","villager","地下交通员","石六儿是"),
        role("石六儿是","daxing","石六儿","villager","云周西村民兵","四天后"),
        pin("村口已经","village","云周西村 · 村口封锁","pressure"),
        {type:"route",cue:"村口已经",until:"被带回了",rings:["village"],tone:"hulan-custody"},
        panel("村口已经","blocked","village"),
        walk("被带回了","daxing","village","带回村内 · 方位示意","custody"),
        panel("被带回了","back","village"),
      ],sources:[local,memoir,fenMap],
    },
    {
      ...base,...near,phase:"action",when:"1947年1月12日 · 云周西村内",area:"村里 / 村南观音庙一带",
      heading:"锣声把邻里叫到村南，三件随身物留在胡文秀手里",
      caption:"村域和庙前旧地 · 村内道路未复原",sites:["village","temple"],
      opening:"地方记述能交代她去了谁家，以及村民集中的地方。物件画面只示种类。",
      spoken:[
        say("吕梁的记述说，一个叫金钟嫂的邻居刚生了孩子，刘胡兰到她家暂避。街上响起锣声，村里人被叫去村南大庙。刘胡兰也到了庙前。"),
        say("那天她把三样随身物交给继母胡文秀：一枚银戒指、一块手帕、一个万金油小盒。胡文秀把它们收了起来。"),
      ],
      actions:[
        pin(null,"village","云周西村"),role("金钟嫂","village","金钟嫂","neighbor","邻居，家在村里","锣声"),
        panel("到她家暂避","neighbor","village"),panel("响起锣声","gong","village"),
        pin("村南大庙","temple","村南大庙旁 · 约位","focus"),
        walk("村南大庙","village","temple","村内至庙前 · 方向","south"),
        panel("到了庙前","gather","temple"),
        role("继母胡文秀","temple","胡文秀","mother","收下了三件随身物"),
        panel("一枚银戒指","ring","temple"),panel("一块手帕","cloth","temple"),
        panel("万金油小盒","tin","temple"),panel("收了起来","kept","temple"),
      ],sources:[local,record,protectedSite,fenMap],
    },
    {
      ...base,...near,phase:"resolution",when:"1947年1月12日 · 云周西村南",area:"观音庙一带 / 今天的就义处",
      heading:"同日遇害的一共七人，村民也被迫在场",
      caption:"名单、档案与报刊记述分开呈现",sites:["temple","village"],
      opening:"现有供词与当年报刊可以对照。地图只识别庙前位置与在场者。",
      spoken:[
        say("庙前，村民被迫在场。按保存下来的供词，有人出声说被押的人是好人，随即受到威胁。石三槐、石六儿、张年成、石世辉、刘树山和陈树荣，六个人都遇害了。"),
        say("刘胡兰也在那天被杀。事后报纸记下，她在被逼放弃给八路军办事时拒绝了。报道中记了这样一句话。","resolution"),
        say(lineFromReport,"quote"),
      ],
      actions:[
        pin(null,"temple","村南大庙旁 · 七人遇害","focus"),
        panel("村民被迫在场","witness","temple"),panel("保存下来的供词","testimony","temple"),
        panel("石三槐、石六儿","roster","temple"),
        role("刘胡兰也在","temple","刘胡兰","hulan","与同村六人一同遇害"),
        panel("刘胡兰也在","loss","temple"),panel("事后报纸记下","report-line","temple"),
        { ...panel(lineFromReport,"quote","temple"),text:lineFromReport },
      ],sources:[press,local,memoir,record,fenMap],
    },
    {
      ...base,...near,phase:"aftermath",when:"1947年2月起",area:"云周西村 / 采访与报道",
      heading:"采访了村里人以后，李宏森把事情写进报纸",
      caption:"采访链与报刊日期 · 网页排印",sites:["village"],
      opening:"李宏森到村里访问村民和区干部。他发出的报道，是比较早的公开记述。",
      spoken:[
        say("事情传开以后，新华社记者李宏森到云周西村，访问村民和知情的区干部。他写成报道。二月六日，《晋绥日报》刊出了刘胡兰遇害的消息。","memory"),
        say("后来传下来的材料，还有被告人的供词、家属和同村人的回忆。报纸、供词和口述各有出处，能对读的地方才放到一起。"),
      ],
      actions:[
        pin(null,"village","云周西村 · 采访地","focus"),
        role("记者李宏森","village","李宏森","reporter","新华社吕梁分社记者","二月六日"),
        panel("访问村民","interview","village"),panel("《晋绥日报》","news","village"),
        panel("供词、家属","compare","village"),
      ],sources:[press,memoir,record,fenMap],
    },
    {
      ...base,...near,phase:"aftermath",when:"今日寻迹",area:"山西文水 · 刘胡兰纪念馆",
      heading:"在村南，仍可以找到七个人的纪念厅",
      caption:"馆址和旧地 · 以现行文保资料定位",sites:["museum","village"],
      opening:"纪念馆在村南，馆区有七烈士纪念厅，也保留相邻的就义旧地。",
      spoken:[
        say("今天到文水，云周西村已经叫刘胡兰村。村南的纪念馆里有七烈士纪念厅，旁边还有受保护的就义旧地。","memory"),
        say("人们在馆里能看到刘胡兰留下的小物件，也能读到和她一起遇害的六个名字。"),
      ],
      actions:[
        pin(null,"village","今刘胡兰村"),pin("村南的纪念馆","museum","刘胡兰纪念馆 · 村南","focus"),
        panel("七烈士纪念厅","museum","museum"),panel("小物件","kept","museum"),
        panel("六个名字","roster","museum"),
      ],sources:[protectedSite,museum,record,siteMap,fenMap],
    },
    {
      ...base,...east,phase:"aftermath",when:"下一篇 · 1948年",area:"山西文水 / 苏北赣榆",
      heading:"从留下的三件小物，接到另一件留在展柜里的物证",
      caption:"文水至赣榆 · 导览视线转场",sites:["village","ganyu"],
      opening:"沿时间线往后一年多，顺着地图往东南走，到董力生的家乡赣榆。",
      spoken:[
        say("文水的故事留在村南，也留在胡文秀收下的几件小物里。下一篇地图往东南走，到一九四八年的赣榆。","memory"),
        say("那里的董力生推着一辆独轮车，给淮海前线运过粮。这辆车后来也进了博物馆。","transition"),
      ],
      actions:[
        pin(null,"village","文水 · 上一站"),panel("几件小物","kept","village"),
        camera("往东南走",[118.56,34.61,1.06],[118.52,36.26,.85],"从山西文水向东南转到苏北。"),
        pin("一九四八年的赣榆","ganyu","赣榆 · 董力生家乡","focus"),panel("独轮车","next","ganyu"),
      ],sources:[museum,cart],relatedStories:[link("emotion-folk-wheelbarrow","董力生推过一辆独轮车")],
    },
  ],{eraLabel:"民国 · 山西文水",shortLabels:true});
}
