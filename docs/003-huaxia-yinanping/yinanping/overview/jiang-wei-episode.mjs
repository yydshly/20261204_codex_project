import {callout,episode,link,original,place as namedPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const jiangWeiId = "emotion-v4-jiang-wei";
export const jiangWeiTitle = "姜维的最后一次选择";

const record = (volume,title,section) => ["《三国志》卷"+volume+" · "+title,"https://zh.wikisource.org/wiki/三國志/卷"+volume+(section?"#"+section:"")];
const jiang = record("44","姜维传","姜維");
const zhong = record("28","钟会传","鍾會");
const deng = record("28","邓艾传","鄧艾");
const formerCourt = record("33","后主传");
const zhang = record("45","张翼、廖化传");
const xi = record("42","郤正传","郤正");
const jin = ["《晋书》卷三 · 武帝纪","https://zh.wikisource.org/wiki/晉書/卷003"];
const weiGuan = ["《晋书》卷三十六 · 卫瓘传","https://zh.wikisource.org/wiki/晉書/卷036#衛瓘"];
const mirror = ["《资治通鉴》卷七十八 · 264年成都兵变","https://zh.wikisource.org/wiki/資治通鑑/卷078"];
const huayang = ["《华阳国志》卷七 · 刘后主志","https://www.shidianguji.com/book/7520038061103644711/chapter/1lvu7j4u0krgq"];
const study = ["陈敬儒 · 《“蜀长老”说妄》","https://mysinology.org.my/wp-content/uploads/2020/01/85-95_%E9%99%B3%E6%95%AC%E5%84%92_%E2%80%9C%E8%9C%80%E9%95%B7%E8%80%81%E2%80%9D%E8%AA%AA%E6%95%B7%EF%BC%9A%E5%85%A9%E6%99%89%E5%8F%B2%E5%AE%B6%E5%B0%8D%E9%99%B3%E5%A3%BD%E5%8F%B2%E7%AD%86%E8%A9%95%E5%83%B9%E4%B9%8B%E8%BE%A8%E6%9E%90.pdf#page=4"];
const oldChengdu = ["《历史地理研究》· 秦至南北朝时期成都城市形态","https://www.lsdlyj.com.cn/EN/abstract/article/2096-6822/70654"];
const oldFu = ["《中华文化论坛》· 三国涪县的战略地位","https://zhwl.cbpt.cnki.net/portal/journal/portal/client/paper/d523e0eca497a2956667602a9e945b53"];
const shudao = ["孙华 · 蜀道考古的若干问题","https://archaeology.pku.edu.cn/info/1030/5722.htm"];
const xieSource = ["《眉县志》· 斜谷关口","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/bjs_16199/201405/P020240923614534067327.pdf#page=46"];
const atlas = ["《中国疆域变迁》· 三国鼎立","../geography/#chapter/three-kingdoms"];
const place = (name,...details)=>({...namedPlace(name,...details),mapName:name.split(" · ",1)[0]});

const places = {
  fu:place("涪县 · 今绵阳一带",[104.75,31.47],oldFu,"成都东北。姜维奉刘禅命来见钟会，军营位置不详。","right"),
  chengdu:place("成都 · 蜀汉旧城",[104.071,30.66],oldChengdu,"今成都市中心一带。城中小图按史书记叙排先后，朝堂、关押房屋和传话路线只作示意。","left"),
  mianWest:place("古绵竹以西 · 区域约位",[104.33,31.32],shudao,"古绵竹在今德阳一带。《邓艾传》说田续在绵竹西遇到邓艾父子，图只标古城以西方向。","left"),
  changan:place("长安 · 关中",[108.94,34.26],zhong,"司马昭由东向西进驻这里。钟会原拟出斜谷后到长安，实际没有成行。","right"),
  xie:place("斜谷 · 关中南缘",[107.69,34.25],xieSource,"褒斜道北口在今陕西眉县附近。图点用来区分钟会拟出蜀和嘉充进谷两个方向。","left"),
  hanzhong:place("汉中 · 秦岭南侧",[107.03,33.07],atlas,"涪县往北可到汉中，越过秦岭是关中。本幕用来读懂钟会拟议的北进方向。","right"),
  luoyang:place("洛阳 · 曹魏都城",[112.645,34.722],formerCourt,"今汉魏洛阳故城区域。刘禅随后东迁至此。","right"),
  jianye:place("建业 · 孙吴都城",[118.78,32.06],atlas,"今南京一带。264年孙吴仍在，成都兵变没有使蜀汉恢复。","right"),
};

const factions = [{id:"cao",name:"曹魏 · 已取蜀"},{id:"shu",name:"蜀汉 · 已降"},{id:"wu",name:"孙吴"}];
const frame = {map:"three-kingdoms",mapLayout:"jiang-wei-mutiny",prioritizeCityLabels:true,factions,eraLabel:"三国 · 魏末"};
const basin = [102.7,29.8,107.2,33.1];
const chengduPlain = [103.2,29.3,106.0,32.0];
const northernRoute = [101.8,28.6,111.7,36.6];
const fullEast = [99.5,25.1,124,40];
const go = (name,bounds,start)=>({id:jiangWeiId+"-"+name,bounds,start});
const control = (cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const transfer = {type:"transfer-polity",polity:"Shu Han",owner:"cao",former:"shu",formerLabel:"蜀汉 · 已降"};
const journey = (cue,path,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs:4100,until,
  approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const chain = (cue,place,rows,active)=>({type:"person-chain",cue,place,rows,active});
const clearChain = cue=>({type:"person-chain-clear",cue});
const meeting = [
  {name:"姜维",event:"从剑阁守将到降将",symbol:"shield"},
  {name:"钟会",event:"魏将，暂还印信",symbol:"official"},
];
const arrest = [
  {name:"邓艾",event:"受降后自行任官",symbol:"official"},
  {name:"司马昭",event:"魏廷下诏收捕",symbol:"tablet"},
  {name:"卫瓘",event:"带命令去收邓艾",symbol:"letter"},
];
const endings = [
  {name:"张翼",event:"死在成都兵变中",symbol:"shield"},
  {name:"蒋斌、蒋显",event:"为乱兵所杀",symbol:"person"},
  {name:"姜维家人",event:"妻儿也被杀",symbol:"person"},
];
const diagrams = {
  accounts:{
    title:"姜维想复蜀吗 · 正文与裴注",
    rows:[
      ["陈寿正文","钟会欲授兵","book"],
      ["《汉晋春秋》","说姜维谋复蜀","book"],
      ["《华阳国志》","记密信之说","letter"],
      ["《晋阳秋》","另记密疏","tablet"],
    ],
  },
  locked:{
    title:"成都城中 · 消息怎样传出去",
    rows:[
      ["钟会召集官员","借为太后发丧","official"],
      ["魏将胡烈等","被关在城内","fort"],
      ["丘建求准","亲兵送饮食","person"],
      ["胡烈借亲兵传话","传到城外军中","letter"],
    ],
  },
  rising:{
    title:"成都城内外 · 兵变如何失败",
    rows:[
      ["城外魏军","胡烈一营先起","shield"],
      ["各营士卒","相继向城进发","person"],
      ["被扣的魏将","出屋与部会合","fort"],
      ["姜维、钟会","均死于兵变","tablet"],
    ],
  },
};
const panel = (cue,layout,step)=>({type:"palace-sequence",cue,place:"chengdu",layout,step,compact:true,diagram:diagrams[layout]});

export function jiangWeiEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:go("meeting",basin,[104.83,31.30,1.04]),
      heading:"涪县见面以后，姜维为何又走向成都",
      when:"263年末至264年初 · 蜀汉降魏以后",area:"涪县往西南 · 成都",
      caption:"250年疆域例 · 旧蜀地着魏色 · 行程示意",sites:["fu","chengdu"],
      opening:"涪县在成都东北。姜维来这里交降，邓艾已在成都。",
      spoken:[
        say("上一回，姜维在剑阁挡住了钟会，却接到刘禅的降令。放下兵器以后，他来到涪县，也就是今天的绵阳一带，到魏军营里见钟会。成都在涪县的西南，先到那里受降的魏将是邓艾。","context"),
        say("姜维已经是降将。可陈寿的《姜维传》说，钟会把印信等暂时还给他和其他降将，和姜维出门同车，坐下同席。攻蜀的魏军还分在两位将领手里。邓艾在成都，钟会此后也会带姜维去成都。","question"),
      ],
      actions:[
        transfer,
        control("他来到涪县","fu","cao","涪县 · 姜维见钟会"),
        control("成都在涪县的西南","chengdu","cao","成都 · 邓艾受降"),
        chain("姜维已经是降将","fu",meeting,0),
        chain("钟会把印信","fu",meeting,1),
        control("钟会把印信","fu","cao","涪县 · 钟会与姜维"),
        callout("钟会把印信","《姜维传》正文记钟会暂还印信，并与姜维同车同席。"),
      ],
      sources:[jiang,deng,oldFu,atlas],
    },
    {
      ...frame,phase:"action",regionalCamera:go("arrest",northernRoute,[107.2,33.0,1.02]),
      heading:"邓艾刚受降，朝廷为什么派卫瓘来收捕他",
      when:"264年初 · 魏廷下诏收邓艾",area:"魏廷下诏 · 成都收捕 · 囚车离蓉",
      caption:"诏令与囚车的方向示意 · 押送路径未详",sites:["luoyang","chengdu","fu"],
      opening:"先看邓艾做了什么，再看钟会告了什么，最后看谁来执行诏令。",
      spoken:[
        say("回到成都。邓艾接受投降后，自行任命了几批官员，给刘禅授了将军号。洛阳掌权的司马昭让监军卫瓘转告他，大事要先报。邓艾坚持说，蜀地刚归附，等答复会错过安定地方的时机。","context"),
        say("钟会趁这个机会密报，说邓艾有反叛的迹象。裴注引《世语》，还说钟会改动了邓艾的文书。这是另一部旧史的记法。可以确定的是，魏廷随后下诏，要用囚车把邓艾押回去。"),
        say("执行的是监军卫瓘。他先到成都，把朝廷命令传给邓艾的部队。《钟会传》记，魏兵放下兵器，邓艾被收进囚车。钟会一到成都就先把邓艾往魏都方向押送。囚车究竟经过哪些地方，史书没有逐站记下。","resolution"),
      ],
      actions:[
        transfer,
        control("回到成都","chengdu","cao","成都 · 邓艾自行任官"),
        chain("自行任命了几批官员","chengdu",arrest,0),
        control("洛阳掌权的司马昭","luoyang","cao","洛阳 · 司马昭"),
        journey("钟会趁这个机会密报",["fu","luoyang"],"密报送往魏廷 · 示意","dispatch","letter","魏廷随后下诏"),
        callout("裴注引《世语》","裴注转引《世语》的改书说。正文可确认魏廷接报、下诏收捕。"),
        chain("魏廷随后下诏","chengdu",arrest,1),
        journey("魏廷随后下诏",["luoyang","chengdu"],"自魏廷传令到成都","dispatch","letter","魏兵放下兵器"),
        chain("执行的是监军卫瓘","chengdu",arrest,2),
        {...callout("他先到成都","卫瓘先行到成都，带着魏廷的诏令。"),view:[104.7,31.55,1.72]},
        control("邓艾被收进囚车","chengdu","cao","成都 · 邓艾被捕"),
        clearChain("钟会一到成都"),
        journey("往魏都方向押送",["chengdu","mianWest"],"囚车 · 向北离成都","custody","cart"),
      ],
      sources:[deng,zhong,weiGuan,formerCourt],
    },
    {
      ...frame,phase:"action",regionalCamera:go("advance",northernRoute,[106.1,32.8,1.04]),
      heading:"钟会带姜维进成都，听说司马昭正向长安来",
      when:"264年 · 魏景元五年正月",area:"涪县 → 成都；长安 → 斜谷",
      caption:"实行动向与未成计划分开标",sites:["fu","chengdu","hanzhong","xie","changan"],
      opening:"蓝线标钟会入成都和魏方动向，北出斜谷的计划另外标明。",
      spoken:[
        say("再回到涪县。钟会带姜维等人向西南走，到了成都。邓艾被送走，钟会手里的军队已经很多。《钟会传》说，他想靠这些军队夺权。他打算让姜维带原蜀兵北出斜谷，自己率魏军跟上，再经关中向洛阳去。","context"),
        say("他又收到司马昭的信。司马昭说自己要到长安，并让贾充带兵进入斜谷。从地图看，一路是钟会打算从巴蜀向北走，另一路是魏廷的军队要从关中向南来。"),
        say("史书说，钟会猜司马昭已经察觉他的打算，就决定提前在成都起兵。图上往洛阳去的箭头是他的计划，军队没有照这个计划出发。","resolution"),
      ],
      actions:[
        transfer,
        control("再回到涪县","fu","cao","涪县 · 钟会驻军"),
        journey("向西南走",["fu","chengdu"],"钟会、姜维 · 西南赴成都","cao-support","column","他打算"),
        control("到了成都","chengdu","cao","成都 · 钟会与姜维"),
        {...point("北出斜谷","hanzhong","xie"),symbol:"label"},
        journey("北出斜谷",["chengdu","hanzhong","xie","changan"],"钟会拟北出斜谷 · 未成","planned",null),
        journey("再经关中向洛阳去",["changan","luoyang"],"计划往东到洛阳 · 未成","planned",null,"他又收到司马昭的信"),
        control("司马昭说自己要到长安","changan","cao","长安 · 司马昭西进"),
        journey("贾充带兵进入斜谷",["changan","xie"],"司马昭遣贾充 · 南入斜谷","cao-support","column","史书说，钟会猜"),
        {...callout("史书说，钟会猜","钟会猜司马昭已经察觉。镜头回到成都。"),view:[104.74,31.52,1.52]},
        control("在成都起兵","chengdu","mutiny","成都 · 钟会起兵"),
        callout("军队没有照这个计划出发","成都起兵在史书有记载。北出斜谷、经关中进洛阳停在计划中。"),
      ],
      sources:[zhong,jiang,mirror,xieSource],
    },
    {
      ...frame,phase:"action",regionalCamera:go("evidence",chengduPlain,[104.48,30.87,1.05]),
      heading:"姜维想借机复蜀，这个说法从哪里来",
      when:"264年 · 成都兵变前后",area:"成都 · 《姜维传》正文与裴注",
      caption:"正文记行动 · 裴注录动机、书信和异说",sites:["chengdu"],
      opening:"陈寿正文、裴松之所引旧书，各有自己记下的内容。",
      spoken:[
        say("来到成都以后，姜维打算做什么？陈寿的《姜维传》记他跟着钟会进成都，也记钟会想交兵给他做先锋。正文没有把这件事写成一个有密信为证的复蜀计划。","context"),
        say("裴松之注引《汉晋春秋》，说姜维看出钟会另有打算，想借他的兵变恢复蜀汉。注里另一部《华阳国志》说，姜维想借钟会除掉魏将，再除掉钟会，还说他秘密给刘禅写信。"),
        say(quote.text,"quote"),
        say("这句话是《华阳国志》转述的信中话。裴注还引孙盛的《晋阳秋》，也提到秘密上疏。孙盛认为计划很难成，裴松之为姜维辩解。密信原件和刘禅是否收到，现有记载无法确认。","resolution"),
      ],
      actions:[
        transfer,
        control("来到成都以后","chengdu","cao","成都 · 看姜维的史料"),
        panel("陈寿的《姜维传》","accounts",0),
        panel("裴松之注引《汉晋春秋》","accounts",1),
        panel("注里另一部《华阳国志》","accounts",2),
        original(quote,"这句话是《华阳国志》转述的信中话"),
        panel("裴注还引孙盛的《晋阳秋》","accounts",3),
        callout("密信原件和刘禅是否收到","密信见旧书转述。没有可核验的亲笔原件，也未能确认刘禅收到。"),
      ],
      sources:[jiang,zhong,huayang,study],
    },
    {
      ...frame,phase:"action",regionalCamera:go("locked",chengduPlain,[104.48,30.87,1.05]),
      heading:"城门关上了，胡烈的亲兵却把消息带到了城外",
      when:"264年 · 农历正月十六日起",area:"成都城中 · 召集、拘禁、传话",
      caption:"按正文排消息的先后 · 城中门址、路线未详",sites:["chengdu"],
      opening:"顺着一名亲兵，看城里的消息怎么传到城外各营。",
      spoken:[
        say("钟会到成都的次日，借为魏国太后发丧，召集魏将和旧蜀官员。他拿出假托太后名义的遗诏，要废掉在洛阳掌权的司马昭。随后他关上城门和宫门，把召来的官员关在益州官署，派亲信代管各军。","context"),
        say("胡烈是被关的魏将。钟会帐下的丘建原来在胡烈手下，见他独自被关，替他求准，让亲兵进去送吃的。其他被关的将领也有了一个亲兵出入。"),
        say("《钟会传》说，胡烈故意借亲兵把话传给儿子和营中，说钟会要杀城外的士兵。正文把这写成胡烈放出去的消息。一夜之间，各营都听到了。","resolution"),
      ],
      actions:[
        transfer,
        control("钟会到成都的次日","chengdu","mutiny","成都 · 钟会控制城门"),
        panel("借为魏国太后发丧","locked",0),
        panel("胡烈是被关的魏将","locked",1),
        panel("让亲兵进去送吃的","locked",2),
        panel("胡烈故意借亲兵","locked",3),
        callout("故意借亲兵","城中胡烈 → 送饭的亲兵 → 城外各营。传话的具体街道未详。"),
      ],
      sources:[zhong,weiGuan,mirror,oldChengdu],
    },
    {
      ...frame,phase:"action",regionalCamera:go("rising",chengduPlain,[104.48,30.87,1.05]),
      heading:"魏兵到城下，钟会已经换了统兵的人，却没能领住各营",
      when:"264年 · 农历正月十八日",area:"成都城外各营 → 城内",
      caption:"以城中关系示意会合 · 不复原街道或兵数",sites:["chengdu"],
      opening:"城外士兵向成都城赶来，被扣住的将领出来与本部会合。",
      spoken:[
        say("到正月十八日中午，胡烈一营的士兵和他的儿子先击鼓出营。《钟会传》的裴注说，他的儿子叫胡渊。旁边各营没有等统一号令，也向成都城赶来。","context"),
        say("那时钟会正在把甲胄和兵器发给姜维。外面的兵向城里涌来，被关的将领也陆续逃出，与自己部下会合。钟会已派亲信接管各军，可这些兵没有听新差来的人。"),
        say("《钟会传》正文说，姜维带钟会身边的人抵抗。姜维、钟会都在乱中被杀。姜维奉降令来涪县时带过的那些士卒，谁在成都、谁后来活了下来，史书没有逐个写。","resolution"),
      ],
      actions:[
        transfer,
        control("到正月十八日中午","chengdu","mutiny","成都 · 城中城外对峙"),
        panel("先击鼓出营","rising",0),
        panel("也向成都城赶来","rising",1),
        {type:"route",cue:"也向成都城赶来",rings:["chengdu"]},
        panel("与自己部下会合","rising",2),
        panel("姜维、钟会都在乱中被杀","rising",3),
        control("姜维、钟会都在乱中被杀","chengdu","cao","成都 · 兵变失败"),
        callout("史书没有逐个写","正文记姜维率钟会左右抵抗。原随姜维投降的士卒并无完整去向记录。"),
      ],
      sources:[zhong,jiang,mirror],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("after-men",basin,[104.35,31.1,1.08]),
      heading:"张翼等没能走出成都，邓艾父子也没回到军营",
      when:"264年 · 成都兵变后数日",area:"成都 · 古绵竹以西",
      caption:"截杀地点按古绵竹以西约标 · 归程示意",sites:["chengdu","mianWest"],
      opening:"把成都的死伤和邓艾父子在城外的最后一程分开看。",
      spoken:[
        say("上一回在剑阁帮姜维守险的张翼，后来跟着钟会去了成都，死于乱兵。蒋琬的儿子蒋斌也曾到涪县见钟会，和弟弟蒋显一道死于这一场变乱。姜维的妻儿也被杀害。","context"),
        say("钟会死后，邓艾本营的士兵知道钟会已死，追上囚车，想迎邓艾回成都。卫瓘又让田续领兵前去，在古绵竹西边遇上了邓艾。邓艾与儿子邓忠都死在那里，确切地点只能按史书记到的方位标。"),
        say("《后主传》还记，兵变后蜀中有劫掠和死伤，过了几天才平定。受害的人，史书没有留下完整的姓名。","resolution"),
      ],
      actions:[
        transfer,
        control("在剑阁帮姜维守险的张翼","chengdu","cao","成都 · 兵变死伤"),
        chain("死于乱兵","chengdu",endings,0),
        chain("和弟弟蒋显一道","chengdu",endings,1),
        chain("姜维的妻儿","chengdu",endings,2),
        clearChain("邓艾本营的士兵"),
        journey("追上囚车",["mianWest","chengdu"],"本营士卒 · 拟迎邓艾回成都","custody","party","在古绵竹西边"),
        journey("卫瓘又让田续领兵前去",["chengdu","mianWest"],"田续 · 从成都方向赶去","cao-support","column","都死在那里"),
        control("在古绵竹西边","mianWest","cao","古绵竹西 · 约位"),
        callout("过了几天才平定","《后主传》说兵乱后又有劫掠，几天才安定。"),
      ],
      sources:[jiang,zhang,deng,weiGuan,formerCourt,shudao],
    },
    {
      ...frame,phase:"aftermath",next_map:"western-jin-founded",cutCue:"司马炎在洛阳取代魏",
      afterCaption:"265年 · 洛阳由魏入晋 · 孙吴仍在",regionalCamera:go("east",fullEast,[110.7,32.7,1.02]),
      heading:"有人死在成都，有人从蜀地向洛阳去",
      when:"264年以后 · 蜀人东迁与魏晋交替",area:"成都往东北 · 洛阳",
      caption:"东迁只标方向 · 下一年265年西晋建立",sites:["chengdu","luoyang","jianye"],
      opening:"刘禅到了洛阳。曾守剑阁的廖化，在内迁途中病逝。",
      spoken:[
        say("这一场兵变没有恢复蜀汉。成都以东，孙吴仍在。刘禅带家人向东北迁到洛阳，被封为安乐县公。曾同姜维守剑阁的廖化，也被迁往洛阳，却病死在途中。经过哪里，史书没有说。","context"),
        say("蜀汉旧官郤正随后也到了洛阳。他评价姜维，特地写到这位曾经掌兵的将领，好读书，生活俭朴。如今关于姜维的记忆，还有这一笔。","memory"),
        say("第二年，司马炎在洛阳取代魏，建立西晋。再过一些年，我们仍从中原看出去。下一篇到颍川，看看乱世里的乡亲怎样带着父母妻儿往山里走。","memory"),
      ],
      actions:[
        transfer,
        control("这一场兵变没有恢复蜀汉","chengdu","cao","成都 · 归魏"),
        control("孙吴仍在","jianye","wu","建业 · 孙吴仍在"),
        journey("向东北迁到洛阳",["chengdu","luoyang"],"刘禅一家 · 东迁洛阳","shu-move","family"),
        control("被封为安乐县公","luoyang","cao","洛阳 · 刘禅受封"),
        callout("廖化，也被迁往洛阳","廖化在内迁途中病逝，书中未记途中哪一处。"),
        callout("他评价姜维","郤正写到姜维的好学与俭素。这是故人留下的另一种记忆。"),
        {type:"faction-focus",cue:"司马炎在洛阳取代魏",parties:[]},
        control("司马炎在洛阳取代魏","chengdu","jin","成都 · 入西晋"),
        control("司马炎在洛阳取代魏","luoyang","jin","洛阳 · 西晋建立"),
        callout("司马炎在洛阳取代魏","265年，魏都洛阳成为西晋都城。孙吴仍在长江下游。"),
      ],
      nextTheme:link("emotion-ed-northern-forts","颍川人带着父母妻儿上山"),
      sources:[formerCourt,jiang,zhang,xi,jin,mirror],
    },
  ],{shortLabels:true});
}
