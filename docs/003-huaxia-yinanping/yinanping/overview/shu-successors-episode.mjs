import {callout,episode,link,place as namedPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const shuSuccessorsId = "expansion-shu-han-successors";
export const shuSuccessorsTitle = "诸葛亮身后，蜀汉怎么守住巴蜀";

const record = (volume,title) => ["《三国志》卷"+volume+" · "+title,"https://zh.wikisource.org/wiki/三國志/卷"+volume];
const court = record("33","后主传");
const ministers = record("44","蒋琬、刘敏、费祎、姜维传");
const wang = record("43","王平传");
const conquest = record("28","邓艾、钟会传");
const qiao = record("42","谯周传");
const zhuge = record("35","诸葛亮传附诸葛瞻");
const campaign = ["《资治通鉴》卷七十四 · 244年兴势战事","https://zh.wikisource.org/wiki/資治通鑑/卷074"];
const caosh = record("09","曹爽传");
const xingshi = ["《元和郡县图志》卷二十二 · 兴元府、洋州","https://www.shidianguji.com/book/NLG312001056832/chapter/1l320e13ijl7t"];
const jiangyou = ["央广网 · 平武南坝古江油关","https://sc.cnr.cn/sc/2014lv/20161006/t20161006_523178085_1.shtml"];
const mian = ["《四川日报》 · 三国绵竹故城今何在","https://cne3online.com/culture/view/11675808/11702256009548.shtml"];
const atlas = ["《中国疆域变迁》· 三国鼎立","../geography/#chapter/three-kingdoms"];
const place = (name,...details) => ({...namedPlace(name,...details),mapName:name.split(" · ",1)[0]});

const places = {
  luoyang:place("洛阳 · 曹魏都城",[112.645,34.722],atlas,"今洛阳汉魏故城一带。由嵇康篇的洛阳转向西南。","right"),
  jianye:place("建业 · 孙吴都城",[118.78,32.06],atlas,"今南京一带，位于长江下游。","right"),
  chengdu:place("成都 · 蜀汉都城",[104.07,30.66],court,"刘禅与朝廷所在。263年在成都城北向邓艾投降。","left"),
  hanzhong:place("汉中 · 巴蜀北门",[107.03,33.07],wang,"今陕西汉中盆地。北隔秦岭与关中相望，向南可进巴蜀。","right"),
  changan:place("长安 · 关中",[108.94,34.26],caosh,"曹爽在关中集兵，南向骆谷。","right"),
  luogu:place("骆谷 · 秦岭谷道",[108.18,34.02],xingshi,"按关中南缘标谷道走向。箭头不复原行军路径。","right"),
  xingshi:place("兴势 · 洋县北面",[107.54,33.45],xingshi,"今陕西洋县北面一带，按区域标王平、刘敏的阻击方向。","left"),
  fu:place("涪县 · 今绵阳一带",[104.75,31.47],ministers,"244年涪军由此增援汉中。263年末姜维前往此地的钟会军营。","right"),
  westernApproach:place("陇右 · 邓艾部来向",[103.62,34.89],conquest,"只用于标魏军自沓中北面来攻的方向，军营不作定位。","left"),
  northernApproach:place("雍州 · 诸葛绪部来向",[104.80,34.54],conquest,"只用于标诸葛绪从北面趋向桥头的方向，军营不作定位。","right"),
  tazhong:place("沓中 · 今甘肃舟曲附近",[103.92,34.0],ministers,"只标陇南方向。姜维留军所在的确切营址未详。","left"),
  bridge:place("武街、阴平桥头方向",[104.90,33.25],conquest,"诸葛绪所趋的方向。史书记地名，桥头和古道在图上仅作区域示意。","left"),
  yangan:place("阳安关口 · 汉中西侧",[106.10,32.88],conquest,"汉中往巴蜀的关口。图取汉中西侧约位，不指认某段关墙。","right"),
  jiange:place("剑阁 · 剑门山一带",[105.57,32.23],ministers,"今四川剑阁一带，姜维、廖化等在此挡住钟会。","right"),
  yinping:place("阴平 · 今陇南文县一带",[104.69,32.96],conquest,"邓艾由阴平往江由。古道具体经过用虚线表示方向。","left"),
  jiangyou:place("江由 · 今平武南坝一带",[104.74,32.25],jiangyou,"三国志写作江由。古江油关在今平武南坝一带。","left"),
  mian:place("绵竹 · 今德阳黄许一带",[104.43,31.25],mian,"按古绵竹城附近区域落点，和今天的绵竹市有别。","right"),
  luoxian:place("雒县 · 今广汉一带",[104.28,30.99],court,"《后主传》记张绍、邓良在雒县遇到邓艾。","right"),
  qi:place("广汉、郪道一带 · 区域示意",[105.14,31.00],ministers,"《姜维传》记他引军由广汉、郪道查探消息。这里不标降令接收处的确址。","right"),
  nanzhong:place("南中 · 巴蜀以南",[102.72,25.05],qiao,"蜀汉南部数郡。讨论中的南撤方向，当时没有走这条路。","left"),
};

const factions = [{id:"cao",name:"北方 · 曹魏"},{id:"shu",name:"西南 · 蜀汉"},{id:"wu",name:"东南 · 孙吴"}];
const frame = {map:"three-kingdoms",mapLayout:"shu-han-defense",prioritizeCityLabels:true,factions,eraLabel:"三国 · 蜀汉"};
const world=[97,21.5,126,43];
const corridor=[102.6,28.7,111.2,35.9];
const basin=[102.3,29.0,109.1,35.0];
const courtBounds=[101.2,24.1,120.5,35.6];
const go=(name,bounds,start)=>({id:shuSuccessorsId+"-"+name,bounds,start});
const control=(cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const clearChain=cue=>({type:"person-chain-clear",cue});
const sides=(cue,...parties)=>({type:"faction-focus",cue,parties});
const chain=(cue,place,rows,active)=>({type:"person-chain",cue,place,rows,active});
const route=(cue,path,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs:4600,until,
  approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const handover=(cue)=>({type:"transfer-polity",cue,polity:"Shu Han",owner:"cao",former:"shu",formerLabel:"蜀汉 · 已降"});
const appointments=[
  {name:"蒋琬",event:"刘禅命他总理国事",symbol:"official"},
  {name:"费祎",event:"先管政务，后任大将军",symbol:"tablet"},
  {name:"姜维",event:"继续领兵北上",symbol:"shield"},
];
const garrison=[
  {name:"王平",event:"守汉中，坐镇后方",symbol:"shield"},
  {name:"刘敏、杜参军",event:"先占兴势",symbol:"fort"},
];
const delegates=[
  {name:"刘禅",event:"决定向魏投降",symbol:"official"},
  {name:"张绍等",event:"送降书与印绶",symbol:"letter"},
];

export function shuSuccessorsEpisode() {
  return episode(places,[
    {
      ...frame,map:"western-jin-founded",next_map:"three-kingdoms",cutCue:"先把时间拨回",
      caption:"接嵇康篇末 · 265年西晋建立",afterCaption:"回到三国 · 250年疆域例帮助定位",
      phase:"opening",regionalCamera:go("opening",world,[111.8,33.0,1.0]),
      heading:"从洛阳向西南，回到诸葛亮刚去世的时候",
      when:"从265年回看234年",area:"洛阳 · 成都 · 汉中",
      sites:["luoyang","chengdu","hanzhong","jianye"],
      opening:"沿着秦岭往西南看。汉中守住北面山口，成都在它身后。",
      spoken:[
        say("上一回，向秀记住了嵇康，洛阳后来也换成了西晋。先把时间拨回二百三十四年，诸葛亮刚在五丈原去世，魏、蜀、吴还并立。","context"),
        say("从洛阳向西南看，朱红的成都，是蜀汉的都城。蓝色的魏在北面，绿色的孙吴在长江下游。成都北面的汉中，就在秦岭和巴蜀之间。魏军要从关中南下，这里是蜀汉挡在前面的门户。"),
        say("诸葛亮走了，这个门户还守得住吗？朝廷交给蒋琬，前线也有了新的守将。","question"),
      ],
      actions:[
        {...point("向秀记住了嵇康","luoyang"),symbol:"label"},
        control("魏、蜀、吴还并立","luoyang","cao","曹魏 · 洛阳"),
        sides("魏、蜀、吴还并立","cao","shu","wu"),
        route("从洛阳向西南看",["luoyang","chengdu"],"视线向西南 · 看成都","planned",null,"绿色的孙吴"),
        control("朱红的成都","chengdu","shu","成都 · 蜀汉都城"),
        control("绿色的孙吴","jianye","wu","建业 · 孙吴都城"),
        control("成都北面的汉中","hanzhong","shu","汉中 · 巴蜀北门"),
        sides("从关中南下","cao","shu"),
      ],
      sources:[court,wang,atlas],
    },
    {
      ...frame,phase:"action",regionalCamera:go("jiang-wan",corridor,[105.9,32.7,1.09]),
      heading:"蒋琬把政务和前线接起来，费祎接任大将军",
      when:"234—243年 · 蒋琬主政",area:"成都 → 汉中 → 涪县",
      caption:"250年疆域例 · 蒋琬的驻地变动按方向示意",sites:["chengdu","hanzhong","fu"],
      opening:"成都管朝政，汉中盯北线，涪县能向两边调兵。",
      spoken:[
        say("诸葛亮身后，蜀汉皇帝仍是刘禅。他先让蒋琬总理国事。一开始蒋琬在成都，二百三十八年奉命把军队带到汉中。","context"),
        say("后来蒋琬多病，改驻涪县，也就是今天的绵阳一带。他说这里水陆能通，东北方向一有急事，出兵也来得及。费祎先接手朝廷政务，又在二百四十三年接任大将军。"),
        say("姜维此时已在蒋琬帐下领兵。三人的分工还没过去多久，北边的魏军就到了骆谷。","resolution"),
      ],
      actions:[
        control("蜀汉皇帝仍是刘禅","chengdu","shu","成都 · 刘禅在位"),
        chain("蒋琬总理国事","chengdu",appointments,0),
        route("把军队带到汉中",["chengdu","hanzhong"],"蒋琬率军 · 向北驻汉中","shu-move","column","后来蒋琬多病"),
        control("把军队带到汉中","hanzhong","shu","汉中 · 蒋琬驻军"),
        route("改驻涪县",["hanzhong","fu"],"蒋琬 · 转驻涪县","shu-move","party","费祎先接手"),
        control("改驻涪县","fu","shu","涪县 · 今绵阳"),
        chain("费祎先接手","chengdu",appointments,1),
        chain("姜维此时已在","chengdu",appointments,2),
        control("北边的魏军就到了骆谷","luogu","cao","骆谷 · 魏军将至"),
      ],
      sources:[court,ministers,wang],
    },
    {
      ...frame,phase:"action",regionalCamera:go("xingshi",corridor,[105.95,32.87,1.13]),
      heading:"王平先卡住兴势，涪县和成都的援军随后到达",
      when:"244年 · 兴势拒魏",area:"魏军自北南下 · 蜀军由南北援",
      caption:"250年疆域例 · 兴势约位、行军示意",sites:["changan","luogu","xingshi","hanzhong","fu","chengdu"],
      opening:"蓝箭从关中入秦岭，朱红箭从巴蜀北援。先守兴势，才来得及等援兵。",
      spoken:[
        say("二百四十四年，曹魏大将曹爽从关中向南，派前锋进了骆谷。镇守汉中的王平兵少。有人主张先缩回两座城里，等涪县援兵再来。","context"),
        say("王平说，从涪县赶来要走很远，不能先让魏军夺了关口。护军刘敏也反对后退，汉中还有百姓散在乡间，田里还有粮。他和杜参军带兵先占兴势，王平在后面接应。"),
        say("魏军被山口拖住，关中和氐、羌地区运粮的人也供不上。涪县的部队赶来，费祎又从成都带兵北上。曹爽撤回关中，那一年汉中守住了。","resolution"),
      ],
      actions:[
        sides("曹魏大将曹爽","cao"),
        route("派前锋进了骆谷",["changan","luogu","xingshi"],"曹爽 · 由北入骆谷","cao-support","column","曹爽撤回关中"),
        control("镇守汉中的王平","hanzhong","shu","汉中 · 王平坐镇"),
        chain("镇守汉中的王平","hanzhong",garrison,0),
        callout("汉中还有百姓散在乡间","刘敏顾虑的还有乡间百姓和田里的粮。"),
        chain("带兵先占兴势","hanzhong",garrison,1),
        clearChain("涪县的部队赶来"),
        route("带兵先占兴势",["hanzhong","xingshi"],"刘敏、杜参军 · 先占兴势","shu-move","column","魏军被山口拖住"),
        control("带兵先占兴势","xingshi","shu","兴势 · 蜀军先据险"),
        callout("涪县的部队赶来","两路蜀军陆续赶到，一路从涪县，一路由费祎从成都带来。"),
        route("涪县的部队赶来",["fu","hanzhong"],"涪军 · 从南赶来","shu-move","column","那一年汉中守住了"),
        route("费祎又从成都带兵北上",["chengdu","fu","xingshi"],"费祎 · 成都北援","shu-move","column","那一年汉中守住了"),
        route("曹爽撤回关中",["xingshi","luogu","changan"],"曹爽 · 向北退回关中","cao-support","column"),
        control("那一年汉中守住了","hanzhong","shu","244年 · 汉中守住"),
        sides("那一年汉中守住了","shu"),
      ],
      sources:[wang,ministers,caosh,campaign,xingshi],
    },
    {
      ...frame,phase:"action",regionalCamera:go("jiang-wei",basin,[105.6,32.7,1.08]),
      heading:"费祎遇刺后，姜维领兵；魏军南下前，他已请求守关",
      when:"253—263年 · 费祎遇刺、姜维驻沓中",area:"成都 · 汉中 · 沓中 · 阴平",
      caption:"250年疆域例 · 沓中及关口按史地约位",sites:["chengdu","hanzhong","tazhong","yangan","bridge"],
      opening:"认清沓中、阳安关口和阴平桥头。三处决定姜维从哪里回援。",
      spoken:[
        say("费祎掌兵时，姜维想大举北伐，费祎限制他能带多少兵。二百五十三年，费祎被魏国降人郭循刺杀。三年后，姜维升任大将军，仍屡次带兵出战。","context"),
        say("二百六十二年，姜维败给邓艾，退到沓中驻军。沓中在汉中的西北。第二年他听说钟会在关中练兵，上书请求先派人看住阳安关口和阴平桥头。"),
        say("《三国志》记，宫中掌权的宦官黄皓把这件事压下，群臣没有听说。等曹魏真的动兵，蜀汉才派人去救。","resolution"),
      ],
      actions:[
        chain("费祎掌兵时","chengdu",appointments,1),
        chain("姜维升任大将军","chengdu",appointments,2),
        control("退到沓中驻军","tazhong","shu","沓中 · 姜维驻军"),
        control("阳安关口","yangan","shu","阳安关口 · 请求增援"),
        {...point("阴平桥头","bridge"),symbol:"label"},
        route("上书请求先派人",["tazhong","chengdu"],"姜维 → 成都 · 上书告警","planned","letter","等曹魏真的动兵"),
        callout("黄皓把这件事压下","姜维已请求预先分兵。朝廷在魏军动兵后才派出援军。"),
      ],
      sources:[court,ministers,conquest],
    },
    {
      ...frame,phase:"action",regionalCamera:go("three-armies",corridor,[105.8,33.0,1.0]),
      heading:"魏军分路南下，姜维在剑阁挡住钟会",
      when:"263年 · 魏军抵汉中，剑阁相持",area:"关中 → 汉中；沓中 → 阴平 → 剑阁",
      caption:"250年疆域例 · 三路进军示意",sites:["changan","luogu","hanzhong","yangan","tazhong","bridge","yinping","jiange"],
      opening:"钟会主攻汉中，邓艾牵制姜维，诸葛绪想堵他的归路。",
      spoken:[
        say("这次魏军分路走。钟会从关中穿过秦岭谷道，进入汉中。邓艾去打沓中的姜维，诸葛绪往武街和阴平桥头方向推进，想断姜维回蜀的路。","context"),
        say("汉中的守军退入城里。魏军围城，又分兵打阳安关口。守关的蒋舒降了，傅佥战死，关里的积粮也落到魏军手里。钟会越过关口，继续南下。"),
        say("姜维从沓中退往阴平，赶去关口前得知关已失守，便改变方向。他会合廖化、张翼、董厥，退保剑阁。钟会攻不进去，运粮又远，已经在考虑撤军。","resolution"),
      ],
      actions:[
        sides("这次魏军分路走","cao"),
        route("钟会从关中",["changan","luogu","hanzhong"],"钟会 · 从关中南下","cao-support","column","钟会越过关口"),
        route("邓艾去打沓中的姜维",["westernApproach","tazhong"],"邓艾 · 牵制沓中","cao-support","column","姜维从沓中退往阴平"),
        route("诸葛绪往武街",["northernApproach","bridge"],"诸葛绪 · 向桥头截归路","cao-support","column","姜维从沓中退往阴平"),
        control("汉中的守军退入城里","hanzhong","shu","汉中 · 蜀军入城固守"),
        control("打阳安关口","yangan","shu","阳安关口 · 魏军来攻"),
        control("关里的积粮也落到魏军手里","yangan","cao","阳安关口 · 魏军夺关"),
        route("钟会越过关口",["hanzhong","yangan","jiange"],"钟会 · 越关向剑阁","cao-support","column","钟会攻不进去"),
        route("姜维从沓中退往阴平",["tazhong","yinping"],"姜维 · 向东南退往阴平","shu-move","column","他会合廖化"),
        route("他会合廖化",["yinping","jiange"],"姜维等 · 转向剑阁","shu-move","column"),
        control("退保剑阁","jiange","shu","剑阁 · 姜维等据险"),
        sides("退保剑阁","shu"),
        callout("钟会攻不进去","钟会在剑阁受阻，补给还要从北边运来。"),
      ],
      sources:[court,ministers,conquest],
    },
    {
      ...frame,phase:"action",regionalCamera:go("detour",basin,[104.85,32.44,1.12]),
      heading:"剑阁守着，邓艾却从它的西边绕了过去",
      when:"263年冬 · 邓艾由阴平入蜀",area:"阴平 → 江由 → 涪县 → 绵竹",
      caption:"250年疆域例 · 阴平绕行示意",
      sites:["yinping","jiange","jiangyou","fu","mian","chengdu"],
      opening:"保留剑阁的蜀军标识，沿更西的一条路看邓艾如何进入盆地。",
      spoken:[
        say("剑阁还在姜维手里。魏将邓艾却从西侧的阴平另走山道。《三国志》记，一路凿山架桥，运粮一度快接不上，士卒攀着树木和崖壁往下走。山道今天只画大致方向。","context"),
        say("走出山地先到江由，在今天的平武南坝一带。蜀将马邈投降。诸葛亮的儿子诸葛瞻从成都方向迎战，先驻涪县。随军的黄崇劝他赶快占住险口，别让魏军下到平地。诸葛瞻没有照办。"),
        say("魏军接着向南，在古绵竹击败蜀军。诸葛瞻和黄崇等战死。图上的古绵竹在今天的德阳一带。剑阁还没落到钟会手里，成都北面，诸葛瞻率领的蜀军却已战败。","resolution"),
      ],
      actions:[
        control("剑阁还在姜维手里","jiange","shu","剑阁 · 蜀守未失"),
        {...point("从西侧的阴平另走山道","yinping"),symbol:"label"},
        callout("从西侧的阴平另走山道","邓艾从剑阁西边的阴平另走山道。"),
        route("从西侧的阴平另走山道",["yinping","jiangyou"],"邓艾 · 从剑阁西侧绕行","cao-support","column"),
        control("走出山地先到江由","jiangyou","shu","江由 · 马邈所守"),
        control("蜀将马邈投降","jiangyou","cao","江由 · 马邈降魏"),
        route("诸葛瞻从成都方向迎战",["chengdu","fu"],"诸葛瞻 · 向北迎战","shu-move","column","魏军接着向南"),
        control("先驻涪县","fu","shu","涪县 · 诸葛瞻驻军"),
        callout("随军的黄崇劝他","黄崇劝先据险，免得魏军进入盆地。"),
        callout("在古绵竹击败蜀军","诸葛瞻、黄崇等战死。古绵竹在今德阳黄许一带。"),
        route("魏军接着向南",["jiangyou","fu","mian"],"邓艾 · 南进古绵竹","cao-support","column"),
        control("在古绵竹击败蜀军","mian","cao","古绵竹 · 蜀军战败"),
        callout("诸葛瞻和黄崇等战死","绵竹战败传向成都。剑阁那一路仍由姜维据守。"),
      ],
      sources:[ministers,conquest,zhuge,wang,jiangyou,mian],
    },
    {
      ...frame,phase:"action",regionalCamera:go("surrender",courtBounds,[106.8,29.9,1.06]),
      heading:"城外是邓艾，成都朝廷在几条路之间作了选择",
      when:"263年冬 · 刘禅降魏",area:"成都 · 雒县 · 南中与孙吴",
      caption:"250年疆域例 · 转色示降魏",
      sites:["chengdu","mian","luoxian","nanzhong","jianye"],
      opening:"往东投吴、向南撤走，都是朝议中的方案。刘禅最终遣使降魏。",
      spoken:[
        say("绵竹战败后，魏军已逼近成都。《谯周传》说，朝廷原以为敌军不能这么快到，没有及早布置守城。听说魏军从阴平进来，有百姓往山野逃避。","context"),
        say("大臣议论，有人说向东投奔盟国孙吴，也有人说往南中走。谯周说，去了孙吴也得称臣；往南则须早作准备，眼下敌军已近，能不能把人带到都很难说。"),
        say("刘禅最后采纳了谯周的劝降，派张绍、谯周、邓良送降书和印绶。史书写张绍和邓良在雒县遇上邓艾。随后，刘禅到成都城北向邓艾投降。《邓艾传》记，邓艾约束士兵，让归附的百姓恢复原来的生计。","resolution"),
      ],
      actions:[
        control("魏军已逼近成都","chengdu","shu","成都 · 刘禅在位"),
        route("魏军已逼近成都",["mian","luoxian"],"魏军 · 向成都逼近","cao-support","column","大臣议论"),
        callout("有百姓往山野逃避","《谯周传》记部分百姓逃向山野，姓名和去向没有逐一留下。"),
        route("向东投奔盟国孙吴",["chengdu","jianye"],"朝议 · 向东投吴，未行","planned",null,"刘禅最后采纳"),
        route("往南中走",["chengdu","nanzhong"],"朝议 · 向南撤，未行","planned",null,"刘禅最后采纳"),
        chain("刘禅最后采纳","chengdu",delegates,0),
        chain("送降书和印绶","chengdu",delegates,1),
        route("送降书和印绶",["chengdu","luoxian"],"降书 · 从成都送往雒县","planned","letter"),
        control("在雒县遇上邓艾","luoxian","cao","雒县 · 降书送到"),
        control("到成都城北向邓艾投降","chengdu","cao","263年 · 成都降魏"),
        handover("到成都城北向邓艾投降"),
        callout("到成都城北向邓艾投降","成都降魏。旧蜀汉疆域改以魏色示意，边界仍沿用旧底图。"),
        callout("让归附的百姓恢复原来的生计","《邓艾传》记，邓艾约束将士，让归附者恢复原来的生计。"),
      ],
      sources:[court,qiao,conquest],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("handoff",basin,[105.13,31.72,1.18]),
      heading:"朝廷降了，剑阁守军接到的命令也变了",
      when:"263年冬 · 姜维奉令解甲",area:"剑阁 → 广汉、郪道一带 → 涪县",
      caption:"转色示降魏 · 传令、查探为示意",
      sites:["jiange","chengdu","qi","fu"],
      opening:"在剑阁挡住魏军的人，随后奉刘禅命令解甲。",
      spoken:[
        say("成都已经降了，姜维起初只听到诸葛瞻败亡的消息。又有人说刘禅要守成都，有人说要去吴国或南中。姜维领兵从广汉、郪道一带查探虚实。","context"),
        say("刘禅的降令送来，姜维等人才放下兵器，去涪县的魏军营中见钟会。《三国志》记，军中的将士愤怒，有人用刀砍石头。史书没有逐一写他们各自去了哪里。"),
        say("从蒋琬接手，到兴势守住汉中，再到剑阁守军奉命解甲，过去了近三十年。姜维走进钟会营中以后，还想再为蜀汉做一件事。下一篇，就从涪县和成都讲起。","memory"),
      ],
      actions:[
        handover(),
        control("成都已经降了","chengdu","cao","成都 · 已降魏"),
        control("成都已经降了","jiange","shu","剑阁 · 蜀军尚未解甲"),
        route("从广汉、郪道一带查探",["jiange","qi"],"姜维 · 南下查探","shu-move","column","刘禅的降令送来"),
        {...point("从广汉、郪道一带查探","qi"),symbol:"label"},
        route("刘禅的降令送来",["chengdu","qi"],"降令 · 朝廷传往前线","planned","letter","去涪县的魏军营中"),
        control("才放下兵器","jiange","cao","剑阁守军 · 奉令解甲"),
        route("去涪县的魏军营中",["qi","fu"],"姜维等 · 赴涪县魏营","shu-move","party"),
        control("去涪县的魏军营中","fu","cao","涪县 · 姜维见钟会"),
        callout("军中的将士愤怒","前线将士奉令解甲。史书记了他们砍石发泄，未逐人记去向。"),
        callout("下一篇，就从涪县和成都讲起","留在蜀地的魏军中还有争斗。接下来，从姜维再到成都讲起。"),
      ],
      nextTheme:link("emotion-v4-jiang-wei","姜维的最后一次选择"),
      sources:[court,ministers,conquest],
    },
  ],{shortLabels:true});
}
