import {chengduWaterCredit,chengduWaterways} from "./chengdu-waterways.mjs";
import {tangPoetArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const duFuId = "emotion-exp-du-fu";
export const duFuTitle = "杜甫与成都草堂 · 给一家人找个住处";

const oldTang = ["《旧唐书》卷一百九十下 · 杜甫传","https://zh.wikisource.org/wiki/舊唐書/卷190下#杜甫"];
const newTang = ["《新唐书》卷二百一 · 杜甫传","https://zh.wikisource.org/wiki/新唐書/卷201#杜甫"];
const war = ["《资治通鉴》卷二百二十一 · 相州之战与七五九年政局","https://zh.wikisource.org/wiki/資治通鑑/卷221"];
const qin = ["《杜诗详注》卷八 · 《发秦州》","https://wk.100ke.info/zh-hans/杜詩詳註_(四庫全書本)/卷08"];
const shu = ["《杜诗详注》卷九 · 《发同谷县》《木皮岭》《剑门》《成都府》","https://wk.100ke.info/zh-hans/杜詩詳註_(四庫全書本)/卷09"];
const family = ["西华大学学报 · 成都对杜甫的接纳与营建草堂","https://aj.xhu.edu.cn/xhdxxbzskb/cn/article/pdf/preview/10.12189/j.issn.1672-8505.2020.03.003.pdf#page=2"];
const cottage = ["成都杜甫草堂博物馆 · 草堂简介","https://www.cddfct.cn/"];
const poem = ["杜甫《茅屋为秋风所破歌》","https://zh.wikisource.org/zh-hans/茅屋為秋風所破歌"];
const shuResearch = ["《国文学报》· 成都草堂诗、避居梓阆及离蜀时间考","https://www.ch.ntnu.edu.tw/BOC/downloadfile.php?issue_id=15&paper_id=112&periodicalsPage=3#page=2"];
const gorges = ["杜甫《秋兴八首》· 夔州诗作","https://zh.wikisource.org/wiki/秋興八首"];
const lake = ["《全唐诗》卷二百三十三 · 《登岳阳楼》等湖湘诗作","https://zh.wikisource.org/wiki/全唐詩/卷233"];
const military = ["《旧唐书》卷一百四 · 高仙芝、封常清传","https://zh.wikisource.org/wiki/舊唐書/卷104"];

const loc = (name,...args) => ({...place(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  changshan:loc("常山 · 今河北正定一带",[114.57,38.15],war,"回看上一篇的战事背景。"),
  suiyang:loc("睢阳 · 今河南商丘一带",[115.65,34.40],war,"回看上一篇的战事背景。"),
  changan:loc("长安 · 今陕西西安",[108.94,34.26],newTang,"唐军757年收复长安，杜甫随朝廷回京。"),
  luoyang:loc("洛阳 · 唐东都",[112.49,34.64],war,"唐军一度恢复东都，759年相州兵败后，河南战事再紧。"),
  xiangzhou:loc("相州 · 今河南安阳一带",[114.35,36.10],war,"759年唐军围邺，随后溃败。标州治区域。"),
  huazhou:loc("华州 · 今陕西渭南华州区",[109.77,34.51],newTang,"杜甫曾任华州司功参军，关中饥荒时离职西去。"),
  qinzhou:loc("秦州 · 今甘肃天水一带",[105.72,34.58],qin,"杜甫一家暂居秦州。诗中写缺衣少食及离州。"),
  tonggu:loc("同谷 · 今甘肃成县一带",[105.73,33.74],shu,"诗记杜甫从同谷携家入蜀，住宿确址未详。"),
  jianmen:loc("剑门 · 今四川剑阁一带",[105.59,32.22],shu,"杜甫《剑门》有实地题咏。仅取关隘区域。"),
  chengdu:loc("成都 · 今四川成都",[104.076,30.657],shu,"诗中记越山路抵成都。成都是剑南西川重镇。","right"),
  cottage:loc("浣花溪草堂 · 今成都杜甫草堂",[104.029,30.660],cottage,"成都西郊浣花溪旁的纪念遗址。动画是依诗句画的示意。","left"),
  mianzhou:loc("绵州 · 今四川绵阳",[104.73,31.46],shuResearch,"杜甫曾送严武入朝，同到绵州后分别。"),
  zizhou:loc("梓州 · 今四川三台一带",[105.09,31.09],shuResearch,"成都兵乱后，杜甫避居梓州。"),
  langzhou:loc("阆州 · 今四川阆中一带",[105.97,31.58],shuResearch,"杜甫避乱期间曾往来梓州、阆州。"),
  jiazhou:loc("嘉州 · 今四川乐山",[103.76,29.56],shuResearch,"顺成都平原南下，至岷江、青衣江、大渡河相会的嘉州。"),
  rongzhou:loc("戎州 · 今四川宜宾",[104.63,28.77],shuResearch,"杜甫离蜀路经戎州，岷江在这里汇入长江干流。"),
  yuzhou:loc("渝州 · 今重庆",[106.58,29.56],shuResearch,"杜甫一家下戎渝，继续沿江东行。"),
  yunan:loc("云安 · 今重庆云阳一带",[108.78,30.94],shuResearch,"赴夔州前在云安因病滞留。"),
  kuizhou:loc("夔州 · 今重庆奉节一带",[109.49,31.02],newTang,"杜甫先在夔州生活，后由瞿塘峡东下。"),
  wuxia:loc("巫峡 · 长江流向参照",[110.11,31.02],newTang,"出峡路线按长江走向简画，未复原每一处停泊。"),
  yiling:loc("夷陵 · 江峡出口一带",[111.29,30.71],newTang,"图取今宜昌作走出三峡的方位参照。"),
  jiangling:loc("江陵 · 今湖北荆州",[112.20,30.35],newTang,"杜甫从瞿塘峡东下江陵，这里以今荆州定位。"),
  yuezhou:loc("岳州 · 今湖南岳阳",[113.09,29.37],lake,"洞庭湖出江之处。杜甫登岳阳楼并留下诗。"),
  tanzhou:loc("潭州 · 今湖南长沙",[112.96,28.20],lake,"杜甫晚年在今长沙、衡阳一带往来。"),
  hengzhou:loc("衡州 · 今湖南衡阳",[112.60,26.90],newTang,"从潭州沿湘江上溯到衡州一带。此点不作去世地点。"),
  tongguan:loc("潼关 · 关中东口",[110.29,34.58],military,"本篇末尾用作下篇的回看锚点。"),
};

const tang = {id:"tang",name:"唐",color:"#78492f"};
const yan = {id:"yan",name:"安史叛军",color:"#964632"};
const wide = [99.7,25.0,119.7,40.0];
const entry = [101.7,29.4,112.65,37.15];
const basin = [102.6,27.2,111.1,33.1];
const river = [103.3,26.0,115.8,33.05];
const city = [103.988,30.624,104.107,30.704];
const ctx = {
  replaceTerritories:true,territories:{},principal:"tang",region:[103,27,115,36.8],
  locatorOverview:"关中 · 秦岭 · 蜀地 · 长江",
  references:[{place:"tang",name:"唐",coords:[106.0,33.0],shape:{id:"Tang Dynasty",year:754},color:"#a38663"}],
};
const frame = {
  map:"tang-before-rebellion",mapLayout:"du-fu-cottage",physical_map:true,contextMap:ctx,
  initialTerritories:["tang"],factions:[tang],characterArt:tangPoetArt,prioritizeCityLabels:true,
  caption:"754年唐疆域作参照 · 本幕年份见旁白上方",
};
const local = {...frame,contextMap:{...ctx,references:[]},waterways:chengduWaterways,mapAttribution:chengduWaterCredit,
  caption:"浣花溪 · 现代河道参照"};
const camera = (id,bounds,start) => ({id:duFuId+"-"+id,bounds,start});
const pin = (cue,place,owner,label) => ({type:"city-control",cue,place,owner,label});
const person = (cue,site,name,role,detail,until) => ({...character(cue,site,name,role,detail,until),slot:role});
const travel = (cue,path,label,traveler="family",until) =>
  ({...arrow(cue,path,label,traveler==="boat"?"crossing":"poet-du",traveler,until),
    compact:true,priorityLabel:true,travelMs:4400,...(traveler==="boat" && {water:true,travelerCount:1})});
const center = (cue,view) => ({type:"guidance",cue,view});
const roof = (cue,state) => ({type:"cottage-weather",cue,place:"cottage",state});

export function duFuEpisode(quote) {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:camera("war",wide,[111.5,35.1,1.06]),factions:[tang,yan],
      when:"757—759年 · 两京收复后，战事仍在",area:"河北 · 洛阳 · 关中",
      heading:"两京收回来了，杜甫一家还是往西走",
      opening:"先看常山和睢阳在东边，再把镜头移回关中的华州。",
      caption:"战前唐疆域作参照 · 叛军仅标当时战区",
      sites:["changshan","suiyang","luoyang","changan","xiangzhou","huazhou"],
      spoken:[
        say("前面讲常山和睢阳，都在长安以东。这时把地图移回关中。唐军在七百五十七年收复长安和洛阳，杜甫随朝廷回京，后来被调到长安东边的华州做官。","context"),
        say("两京收复了，仗还没打完。七百五十九年，唐军在相州败退，河北和河南重新吃紧。关中也发生饥荒。《新唐书》把杜甫离职和这场饥荒连在一起。"),
        say("这一年，他从华州向西，带着一家人去秦州，也就是今天甘肃天水一带。","resolution"),
      ],
      actions:[
        pin("前面讲常山","changshan","tang","常山 · 上篇起兵处"),
        pin("和睢阳","suiyang","tang","睢阳 · 河南东部"),
        center("把地图移回关中",[109.88,35.0,1.22]),
        pin("收复长安","changan","tang","长安 · 唐军收复"),
        pin("和洛阳","luoyang","tang","洛阳 · 唐军收复"),
        pin("长安东边的华州","huazhou","tang","华州 · 杜甫任职"),
        person("长安东边的华州","huazhou","杜甫","du-fu","华州司功参军","这一年"),
        pin("在相州败退","xiangzhou","yan","相州 · 唐军败退"),
        callout("关中也发生饥荒","相州战败发生在东面，史传把杜甫弃官与关中饥荒相连。"),
        travel("从华州向西",["huazhou","qinzhou"],"向西 · 举家去秦州"),
        pin("今天甘肃天水一带","qinzhou","tang","秦州 · 今甘肃天水"),
      ],sources:[newTang,oldTang,war,qin],
    },
    {
      ...frame,phase:"context",regionalCamera:camera("road-to-shu",entry,[106.45,33.73,1.04]),
      when:"759年秋冬 · 秦州暂住，再翻山入蜀",area:"秦州 · 同谷 · 剑门 · 成都",
      heading:"从秦州到同谷，仍找不到能过冬的地方",
      opening:"看人物沿秦州、同谷、剑门向南走。虚线只串诗里辨认得出的地点。",
      sites:["qinzhou","tonggu","jianmen","chengdu"],
      spoken:[
        say("秦州在成都以北，和四川隔着山。杜甫写离开秦州时没有粮食、缺少冬衣，听说同谷一带有山药、竹笋，想去那里谋生。于是带家人往南到了同谷。","context"),
        say("同谷在今天甘肃成县一带。史书记他自己背柴、找野食，一家还是难以度日。那年冬天，他再带孩子们南行。《木皮岭》写出了越岭之苦，《剑门》记下蜀道上的关口。"),
        say("年底，一家人在成都落脚。诗留下山岭、渡口和关隘，地图只把能辨认的地点依次串起来。","resolution"),
      ],
      actions:[
        pin("秦州在成都以北","qinzhou","tang","秦州 · 暂居"),
        travel("带家人往南到了同谷",["qinzhou","tonggu"],"向南 · 秦州至同谷"),
        pin("同谷在今天甘肃成县","tonggu","tang","同谷 · 今甘肃成县"),
        focus("自己背柴","tonggu","grain","同谷 · 自负薪，采野食","《旧唐书》记杜甫在此靠薪柴、野食维生。","ink"),
        {type:"focus-clear",cue:"他再带孩子们南行"},
        travel("他再带孩子们南行",["tonggu","jianmen","chengdu"],"向南 · 越蜀道到成都"),
        pin("记下蜀道上的关口","jianmen","tang","剑门 · 入蜀关隘"),
        pin("一家人在成都落脚","chengdu","tang","成都 · 759年末到达"),
        person("一家人在成都落脚","chengdu","杜甫","du-fu","携家人到成都"),
      ],sources:[qin,shu,oldTang,cottage],
    },
    {
      ...local,phase:"action",regionalCamera:camera("build",city,[104.057,30.660,1.00]),
      when:"760年春 · 在浣花溪边建草堂",area:"成都城西 · 浣花溪",
      heading:"给杜甫建屋的钱和树苗，是亲友一点点送来的",
      opening:"看成都城西的位置。屋舍只对应浣花溪一带，人物都用示意剪影。",
      sites:["chengdu","cottage"],
      spoken:[
        say("到了成都，他们先找住处。次年春天，杜甫选在城西的浣花溪边搭茅屋。诗题记得很具体，一位被他称作王十五司马的亲戚出城来看他，还送来了营建的费用。","context"),
        say("屋子一点点搭起来，他又向熟人讨桃树苗和绵竹。杜甫写的这些题目，把成都哪些人伸过手、伸手帮的是什么，留在了纸上。"),
        say("后来任节度使的严武又照应他。送建屋钱的王司马和后来关照他的严武，各有各的记载。","resolution"),
      ],
      actions:[
        pin("到了成都","chengdu","tang","成都 · 城内方向"),
        pin("城西的浣花溪边","cottage","du","浣花溪 · 草堂位置"),
        person("城西的浣花溪边","cottage","杜甫","du-fu","溪边营建茅屋","王十五司马"),
        person("王十五司马","cottage","王十五司马","relative","送来建屋钱","屋子一点点搭起来"),
        roof("屋子一点点搭起来","built"),
        callout("桃树苗和绵竹","杜甫把向熟人讨桃树苗、讨绵竹写进诗题。"),
        person("节度使的严武","cottage","严武","governor","照应杜甫一家"),
      ],sources:[family,cottage,newTang],
    },
    {
      ...local,phase:"action",regionalCamera:camera("wind",city,[104.031,30.661,1.05]),
      when:"约761年秋 · 风把茅草卷走",area:"浣花溪草堂",
      heading:"风卷走了茅草。天黑后，床边找不到一处干地方",
      opening:"茅屋的小图随诗句变化，从屋顶、到风、再到漏雨。",
      sites:["cottage"],
      spoken:[
        say("这座用茅草覆顶的房子，到了一个秋天被风掀开。杜甫在诗里写，茅草飞过江，有的挂上高树，有的落到水边。南村的孩子抱走一部分，他喊不住，只好回来倚杖叹息。","context"),
        say("风停了，天又下雨。旧被子像铁一样冷，孩子睡觉蹬破了被里，床边找不到一处干的地方。诗里说，战乱以来他本就睡得少，这一夜更不知怎么熬到天亮。","resolution"),
      ],
      actions:[
        pin("用茅草覆顶的房子","cottage","du","浣花溪 · 诗里这间茅屋"),
        roof("房子，到了一个秋天","built"),
        roof("被风掀开","wind"),
        roof("天又下雨","rain"),
      ],sources:[poem,cottage],
    },
    {
      ...local,phase:"action",regionalCamera:camera("poem",city,[104.035,30.661,1.03]),
      when:"约761年 · 《茅屋为秋风所破歌》",area:"浣花溪 · 成都西郊",
      heading:"他想起的是还有许多无处避风雨的人",
      opening:"读杜甫的原句。草堂给一家人暂时遮风，他在诗里把这个愿望推给更多人。",
      sites:["cottage"],quote,
      spoken:[
        say("诗写到这里，杜甫想到天下同样困苦的读书人。他问，什么时候才能有那么多宽大的房屋，让他们都有地方住。他这样写。","context"),
        say(quote.text,"quote"),
        say("到了最后，他说，若真能有这样的房屋，就算自己的草堂独破、自己受冻，也甘愿。这一夜先写茅草和湿被，最后写到了别人的屋檐。","resolution"),
      ],
      actions:[
        pin("杜甫想到天下","cottage","du","浣花溪 · 杜甫写下此诗"),
        person("杜甫想到天下","cottage","杜甫","du-fu","由自家破屋想到寒士","他这样写"),
        original(quote,"到了最后"),
        focus("最后写到了别人的屋檐","cottage","book","《茅屋为秋风所破歌》","诗从床头漏雨写到天下寒士。","ink"),
      ],sources:[poem,cottage],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("leave-and-return",basin,[104.97,31.18,1.08]),
      factions:[tang,{id:"revolt",name:"西川兵乱",color:"#964632"}],
      when:"762—765年 · 避居梓阆，回草堂后再离开",area:"成都 · 绵州 · 梓州 · 阆州",
      heading:"草堂建好后，他还是两次带着家人离开",
      opening:"先看从成都往东北的避乱，再看他怎样回到浣花溪。",
      sites:["chengdu","mianzhou","zizhou","langzhou"],
      spoken:[
        say("七百六十二年，杜甫从成都出发，送严武到绵州。两人在那里分别。后来成都发生兵乱。他没有马上回草堂，转而在梓州和阆州一带避乱。","context"),
        say("七百六十四年，严武再来镇守四川，杜甫回成都。严武推荐他做参谋，又兼一个工部的官衔。后人叫他杜工部，缘由就在这里。"),
        say("七百六十五年，杜甫离开成都，举家沿江东下。旧说把离蜀与严武去世连在一起。也有学者认为，他可能在严武去世前便已动身。","resolution"),
      ],
      actions:[
        travel("送严武到绵州",["chengdu","mianzhou"],"向东北 · 成都送严武到绵州","party","没有马上回草堂"),
        pin("送严武到绵州","mianzhou","tang","绵州 · 送别严武"),
        pin("成都发生兵乱","chengdu","revolt","成都 · 762年西川兵乱"),
        travel("在梓州和阆州一带避乱",["mianzhou","zizhou","langzhou"],"向东 · 往来梓州、阆州","family","杜甫回成都"),
        pin("在梓州和阆州一带避乱","zizhou","du","梓州 · 暂居"),
        pin("在梓州和阆州一带避乱","langzhou","du","阆州 · 往来"),
        travel("杜甫回成都",["langzhou","chengdu"],"向西南 · 返回成都","family","举家沿江东下"),
        pin("杜甫回成都","chengdu","tang","成都 · 再回草堂"),
        person("严武推荐他做参谋","chengdu","严武","governor","推荐杜甫入幕","七百六十五年"),
        callout("可能在严武去世前","离蜀与严武去世的先后有异说，地图以765年行迹为准。"),
      ],sources:[shuResearch,newTang,oldTang,cottage],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("downriver",river,[106.1,30.00,1.10]),
      when:"765—768年 · 从成都顺流下到夔州，再出三峡",area:"成都 · 嘉州 · 戎州 · 云安 · 夔州 · 江陵",
      heading:"从岷江转入长江。他们在云安停下，又在夔州住下来",
      opening:"蓝色虚线贴着水道的主要转折。诗和史传写得出的停留地逐个亮起。",
      sites:["chengdu","rongzhou","yunan","kuizhou","jiangling"],
      spoken:[
        say("一家人离开成都后，先向南，到嘉州，也就是今天的乐山。再到戎州，今天的宜宾。这一带岷江汇入长江。从这里转向东，经过渝州，到云安。","memory"),
        say("杜甫在云安因病停留。后来到了夔州，就是今重庆奉节一带。他在那里写下《秋兴》等诗。到七百六十八年，一家再下瞿塘峡，出了三峡，到江陵。","resolution"),
      ],
      actions:[
        pin("离开成都后","chengdu","du","成都 · 一家离开"),
        travel("先向南",["chengdu","jiazhou","rongzhou"],"向南 · 随岷江至戎州","boat","从这里转向东"),
        pin("到嘉州","jiazhou","du","嘉州 · 今乐山"),
        pin("再到戎州","rongzhou","du","戎州 · 今宜宾"),
        travel("从这里转向东",["rongzhou","yuzhou","yunan"],"向东 · 沿长江下云安","boat","后来到了夔州"),
        pin("到云安","yunan","du","云安 · 因病停留"),
        travel("后来到了夔州",["yunan","kuizhou"],"向东 · 云安至夔州","boat","一家再下瞿塘峡"),
        pin("今重庆奉节一带","kuizhou","du","夔州 · 今重庆奉节"),
        person("在那里写下《秋兴》","kuizhou","杜甫","du-fu","居夔州 · 写《秋兴》","一家再下瞿塘峡"),
        center("一家再下瞿塘峡",[110.0,30.42,1.24]),
        travel("一家再下瞿塘峡",["kuizhou","wuxia","yiling","jiangling"],"向东 · 出三峡到江陵","boat"),
        pin("到江陵","jiangling","du","江陵 · 今湖北荆州"),
      ],sources:[newTang,oldTang,gorges,shuResearch],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:camera("hunan",[107.65,24.6,117.85,33.55],[112.70,28.73,1.04]),
      when:"768—770年 · 洞庭湖和湘江上的晚年",area:"江陵 · 岳州 · 潭州 · 衡州",
      heading:"从岳阳楼到湘江，草堂已经离他很远",
      opening:"避乱路线跟着江、湖、湘江推进。晚年往来可定位，去世地点保留疑问。",
      sites:["jiangling","yuezhou","tanzhou","hengzhou"],
      spoken:[
        say("出了三峡，杜甫到了江陵，后来走到洞庭湖口的岳州。登上岳阳楼，他写到眼前的湖水，也写到北方仍有战事。人已经到了湖南，心还牵着北边。","memory"),
        say("他后来又沿湘江往来潭州、衡州，今天大致是长沙和衡阳一带。一般年谱把他去世系在七百七十年。史书对最后的经过有不同记载，地图只标他晚年往来的地方。","resolution"),
      ],
      actions:[
        travel("后来走到洞庭湖口",["jiangling","yuezhou"],"向东南 · 江陵至洞庭湖口","boat","沿湘江往来"),
        pin("洞庭湖口的岳州","yuezhou","du","岳州 · 洞庭湖口"),
        person("登上岳阳楼","yuezhou","杜甫","du-fu","写《登岳阳楼》","沿湘江往来"),
        travel("沿湘江往来",["yuezhou","tanzhou","hengzhou"],"沿湘江向南 · 潭州、衡州","boat"),
        pin("长沙和衡阳一带","tanzhou","du","潭州 · 今长沙"),
        pin("长沙和衡阳一带","hengzhou","du","衡州 · 今衡阳"),
        callout("对最后的经过有不同记载","湘江线只串晚年行迹；杜甫去世的具体地点另有异说。"),
      ],sources:[lake,newTang,oldTang,cottage],
    },
    {
      ...frame,map:"today",contextMap:undefined,initialTerritories:undefined,factions:undefined,phase:"aftermath",
      regionalCamera:camera("memory",[102.6,27.7,113.55,35.93],[104.47,30.96,1.03]),
      when:"今天 · 留在浣花溪的记忆",area:"成都草堂 · 关中潼关",
      heading:"草堂留在成都，下一站回到潼关",
      opening:"今日成都草堂的位置。同时用一处潼关标记预告下一篇。",
      caption:"今图寻迹 · 草堂纪念遗址与下篇地点",
      sites:["cottage","tongguan"],
      relatedStories:[link("emotion-v4-gao-feng-tongguan","潼关军中的高仙芝与封常清")],
      spoken:[
        say("到了唐末，诗人韦庄在成都寻访草堂，在旧址重结茅屋。今天的杜甫草堂经过历代修建。我们在浣花溪边停一下，还可以读到当年那间屋子里的风雨。","memory"),
        say("沿他的来路往北看，就是关中。下一篇把时间拨回叛军还没攻进长安的时候。我们到关中东口的潼关，看高仙芝和封常清为什么被朝廷下令处死。","resolution"),
      ],
      actions:[
        pin("韦庄在成都寻访草堂","cottage","du","成都杜甫草堂 · 今日可寻"),
        focus("今天的杜甫草堂","cottage","house","成都杜甫草堂博物馆","浣花溪畔现有纪念祠堂和茅屋陈列，历代多次修葺。","ink"),
        {type:"focus-clear",cue:"沿他的来路往北看"},
        center("关中东口的潼关",[107.58,33.05,1.02]),
        pin("关中东口的潼关","tongguan","tang","潼关 · 下一篇地点"),
      ],sources:[cottage,military],
    },
  ],{eraLabel:"唐 · 乾元至大历",shortLabels:true});
}
