import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";
import {taedongWaterCredit,taedongWaterways} from "./pyongyang-waterways.mjs";

export const zuoBaoguiId="emotion-exp-zuo-baogui";
export const zuoBaoguiTitle="左宝贵守平壤玄武门";

const qing=["《清史稿》卷四六〇 · 左宝贵传","https://www.shidianguji.com/book/LS0025/chapter/1kt95xf4gnsi4"];
const ye=["《清史稿》卷四六二 · 叶志超传","https://www.shidianguji.com/zh/book/LS0025/chapter/1kt95xgu7rkln"];
const opening=["日本亚洲历史资料中心 · 出兵、占领景福宫、丰岛与成欢","https://www.jacar.go.jp/exhibition/jacarbl-fsjwar-j/smart/about/p002.html"];
const papers=["日本亚洲历史资料中心 · 平壤战报、入城电报与清方书信","https://jacar.go.jp/exhibition/jacarbl-fsjwar-j/main/18940915/index.html"];
const archive=["《高宗时代史》· 1894年9月16日平壤陷落","https://db.history.go.kr/id/gj_003_a31_080_150_060"];
const logistics=["张晓川《言路与后勤：甲午平壤战役再研究》","https://www.southacademic.com/attachements/2019/09/10/19da442f99701632a0a3d39cfb0dd0ec.pdf#page=4"];
const soldiers=["故宫博物院院刊 · 左宝贵入朝、盛宣怀电报与军粮","https://www.dpm.org.cn/Uploads/pdf/1574/T00055_00.pdf#page=1"];
const citizens=["韩国国史编纂委员会藏 · 平壤清军调查中的居民避难","https://db.history.go.kr/common/compareViewer.do?levelId=jh_002_0020_0530&type=modern"];
const defense=["《清日战争实记》平壤布防 · 韩国国史编纂委员会注","https://db.history.go.kr/common/compareViewer.do?levelId=jo_024_0010_0020_1480&type=diachronic"];
const battle=["中国社会科学网 · 平壤战役城南、城北进程考辨","https://www.cssn.cn/jsx/jsx_zgzx/202208/t20220803_5450949.shtml"];
const geom=["联合国教科文组织 · 平壤历史遗迹预备名单与地望","https://whc.unesco.org/en/tentativelists/6964/"];
const gate=["中国驻朝鲜使馆 · 牡丹峰现存玄武门与古城墙","https://kp.china-embassy.gov.cn/dssghd/202602/t20260202_11848967.htm"];
const local=["山东地方志 · 左宝贵衣冠冢及华表铭文","https://shandong-chorography.org/database/a/section/70/article/436/"];
const guard=["故宫博物院院刊 · 左宝贵身后及石玉林父子守冢","https://www.dpm.org.cn/Uploads/pdf/1574/T00059_00.pdf#page=1"];
const naval=["日本亚洲历史资料中心 · 1894年9月17日黄海海战档案","https://jacar.go.jp/exhibition/jacarbl-fsjwar-j/main/18940917/index.html"];

const sites={
  zhennan:place("镇南关 · 接上一篇",[106.717,21.974],qing,"仅用于从广西转向奉天的导览切换。","right"),
  fengtian:place("奉天 · 今沈阳",[123.441,41.804],qing,"左宝贵驻防奉天并由此调兵。","above"),
  fenghuang:place("凤凰城 · 今凤城一带",[124.073,40.453],soldiers,"以今凤城一带标示史载奉军经行处。","left"),
  yalu:place("鸭绿江 · 辽东与朝鲜之间",[124.389,40.126],qing,"与镇南关篇末共用江下游提示点，不作渡口定位。","left"),
  uiju:place("义州 · 朝鲜一岸",[124.529,40.198],soldiers,"旧义州一带，入朝与退军所经方向。","right"),
  pyongyang:place("平壤 · 大同江畔",[125.755,39.029],archive,"沿用镇南关篇末的平壤定位。城区级位置。","below"),
  hanseong:place("汉城 · 朝鲜王都",[126.977,37.58],opening,"标景福宫一带，今首尔。","right"),
  incheon:place("仁川 · 日军上陆",[126.619,37.47],opening,"标仁川港一带。","left"),
  jeonju:place("全州 · 东学农民军曾入城",[127.148,35.817],opening,"用全州标记朝鲜南部的东学运动，不画参与范围。","below"),
  seonghwan:place("成欢 · 今成欢邑一带",[127.13,36.915],opening,"以成欢一带标七月末交战区域。","right"),
  asan:place("牙山 · 清军最初驻地",[126.97,36.877],opening,"取旧牙山一带。撤退虚线仅表示从牙山到平壤的方向。","left"),
  pondo:place("丰岛外海 · 7月25日交战",[126.41,37.12],opening,"以丰岛附近海面示交战海域。","left"),
  japan:place("日本 · 九州",[130.65,33.39],opening,"只为标日本列岛在半岛东侧。","right"),
  qingLabel:place("清朝 · 辽东",[122.2,42.72],qing,"清在鸭绿江西北一侧。","above"),
  korea:place("朝鲜王朝",[128.26,39.72],opening,"当年朝鲜尚为同一王朝，图上不以今分界解释战争。","right"),
  taedong:place("大同江 · 平壤河段",[125.7638,39.02837],taedongWaterCredit,"在大同门对面的江心标注今河道，用以辨认旧城与河岸的方向。","right"),
  xuanwu:place("玄武门 · 城北",[125.761,39.0425],gate,"取今遗存门楼处，作1894年城北战场的参照。","left"),
  hill:place("牡丹台一带 · 城北高地",[125.764,39.047],geom,"用牡丹峰北部作城北高地约位，未定位个别据点。","above"),
  won:place("元山 · 朝鲜东岸",[127.436,39.152],battle,"区分元山方面和自汉城北上的方向，不还原部队逐日位置。","right"),
  dingzhou:place("定州 · 平壤与义州之间",[125.209,39.693],soldiers,"以今朝鲜定州一带提示沿途军纪与居民避难。","left"),
  home:place("地方镇 · 今山东平邑县",[117.888,35.411],local,"衣冠冢在地方村西。地图用镇域作约位。","left"),
  dadong:place("大东沟外海 · 黄海北部",[124.011,39.746],naval,"沿用邓世昌故事的海域锚点，不标沉舰遗址。","left"),
};
const art={src:"assets/tour/portraits/qing-pyongyang.svg",cellSize:96,columns:4,
  roles:["feng","commander","river","keeper"],caption:"人物按身份绘制示意"};
const base={map:"taiwan-before",segment:0,mapLayout:"zuo-baogui",prioritizeCityLabels:true,characterArt:art};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"zuo-baogui-"+id,bounds,start,compactStart}});
const peninsula=lens("peninsula",[116.5,30.7,138,44.5],[125.77,37.8,1],[126.23,37.67,.96]);
const south=lens("south",[121.2,34.8,130,40.55],[125.43,37.27,1],[125.77,37.31,.93]);
const north=lens("north",[121.0,36.1,131.0,43.7],[125.59,39.54,1],[125.75,39.76,.92]);
const city={
  ...lens("city",[125.67,38.979,125.845,39.105],[125.760,39.037,1],[125.762,39.036,.89]),
  waterways:taedongWaterways,mapAttribution:taedongWaterCredit,
};
const gulf=lens("sea",[116.2,33.0,131,42.35],[122.95,38.51,1],[123.2,38.37,.94]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place="pyongyang",material)=>({type:"zuo-baogui-visual",cue,state,place,locate:false,
  panelHeight:state==="print"?167:state==="city"?171:145,...(material&&{material})});
const close=cue=>({type:"zuo-baogui-visual",cue,state:"close"});
const travel=(cue,path,direction,tone,traveler="column",until)=>({...arrow(cue,path,direction,tone,traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3900});
const zuo=(cue,place,detail,until)=>character(cue,place,"左宝贵","feng",detail,until);

export function zuoBaoguiEpisode(quote){
  return episode(sites,[
    {
      ...base,...peninsula,phase:"opening",when:"1894年春夏 · 朝鲜半岛与黄海",area:"清朝辽东 / 朝鲜 / 日本",
      heading:"离开镇南关，先认清朝鲜和两边的来路",
      opening:"鸭绿江把辽东和朝鲜相接一带区分开，朝鲜半岛隔海面对日本。",caption:"015取1894年例 · 清、朝鲜、日本分开标示",
      sites:["fengtian","yalu","pyongyang","hanseong","jeonju","incheon","japan"],
      spoken:[
        say("从镇南关把地图转到东北。这里是清朝的辽东。过鸭绿江是朝鲜，隔海往东是日本。左宝贵是山东费县人，官职是高州镇总兵，这时却驻防在奉天，也就是今天的沈阳。","context"),
        say("一八九四年，朝鲜南部爆发东学农民起义。高宗的政府请清廷派兵。日本也派兵到仁川，最初声称保护侨民，随后要求清军撤走，又用武力占了汉城的王宫。"),
      ],
      actions:[
        pin("清朝的辽东","qingLabel","清朝 · 辽东","qing"),
        pin("过鸭绿江","yalu","鸭绿江"),
        pin("是朝鲜","korea","朝鲜王朝","korea"),
        pin("隔海往东是日本","japan","日本","japan"),
        pin("驻防在奉天","fengtian","奉天（今沈阳）","qing"),
        zuo("驻防在奉天","fengtian","奉天驻防","一八九四年，朝鲜南部"),
        pin("东学农民起义","jeonju","全州 · 东学农民军","korea"),
        card("高宗的政府请清廷派兵","invitation","hanseong"),
        pin("日本也派兵到仁川","incheon","仁川 · 日军上陆","japan"),
        pin("武力占了汉城","hanseong","汉城 · 王宫被占","japan"),
        card("武力占了汉城","palace","hanseong"),
      ],sources:[qing,opening],
    },
    {
      ...base,...south,phase:"action",when:"1894年7月25日—8月1日 · 卷入战争",area:"丰岛外海 / 牙山 / 成欢 / 平壤",
      heading:"战事先在海上和成欢打响，叶志超退到平壤",
      caption:"北上虚线表示去向 · 叶部行程未逐站复原",
      sites:["hanseong","pondo","asan","seonghwan","pyongyang"],
      spoken:[
        say("最早进朝鲜的清军驻在牙山一带。七月二十五日，日本舰队在丰岛附近截击赴朝清军，载着清军士卒的高升号沉没。几天后，牙山以北的成欢也打了起来。八月一日，清朝和日本各自宣战。"),
        say("叶志超带着从牙山一带撤出的队伍绕路往北，到平壤会合。平壤在汉城以北，继续往西北能到鸭绿江。原先分处各路的清军，要在这里合在一起。"),
      ],
      actions:[
        pin(null,"asan","牙山 · 清军驻地","qing"),
        pin("丰岛附近","pondo","丰岛外海 · 7月25日","japan"),
        card("高升号沉没","seaLoss","pondo"),
        pin("成欢也打了起来","seonghwan","成欢 · 7月交战","japan"),
        card("清朝和日本各自宣战","declaration"),
        close("叶志超带着"),
        travel("绕路往北",["asan","pyongyang"],"向北绕行 · 牙山 → 平壤","zuo-withdraw"),
        character("到平壤会合","pyongyang","叶志超","commander","自牙山一带退来"),
        pin("到平壤会合","pyongyang","平壤 · 清军会合","qing"),
      ],sources:[opening,ye,archive],
    },
    {
      ...base,...north,phase:"action",when:"1894年夏 · 奉军由陆路进入朝鲜",area:"奉天 / 凤凰城 / 义州 / 平壤",
      heading:"奉军从奉天出动，先过鸭绿江，再向东南走",
      caption:"按史载地名连线 · 未标各营的实际行军道路",
      sites:["fengtian","fenghuang","yalu","uiju","pyongyang"],
      spoken:[
        say("再看左宝贵这一支。为避开可能受阻的海路，他带奉天驻军，先从奉天走到凤凰城，再经鸭绿江到朝鲜义州。过江后，沿着半岛西北一侧转向东南，到平壤。"),
        say("路上连日多雨，道路积水，运粮跟不上，有士卒在途中病死。到了平壤，左宝贵还在去电催要人手、枪炮和弹药。地图上两处之间一条线，对走过这段路的人，是几天的泥和缺粮。"),
      ],
      actions:[
        pin(null,"fengtian","奉天 · 奉军出发","qing"),
        zuo("他带奉天驻军","fengtian","带奉军赴朝","过江后"),
        travel("先从奉天走到凤凰城",["fengtian","fenghuang","yalu","uiju"],"奉天 → 凤凰城 → 义州","zuo-qing","column","过江后"),
        pin("走到凤凰城","fenghuang","凤凰城（今凤城）","qing"),
        pin("朝鲜义州","uiju","义州 · 过鸭绿江","korea"),
        travel("转向东南",["uiju","dingzhou","pyongyang"],"过江后向东南 · 到平壤","zuo-qing"),
        pin("到平壤","pyongyang","平壤 · 奉军抵达","qing"),
        card("道路积水","march","uiju"),
        card("去电催要","supply"),
      ],sources:[qing,soldiers,logistics],
    },
    {
      ...base,...north,phase:"action",when:"1894年8—9月 · 平壤与沿途村镇",area:"义州 / 定州 / 平壤",
      heading:"大军到了，沿路的人也被卷进来",
      caption:"定州仅为记载所涉城镇 · 逃难各户去向未详",
      sites:["uiju","dingzhou","pyongyang"],
      spoken:[
        say("朝鲜地方官筹粮供应驻军。也有朝鲜人曾给路过的军队送吃的。可是一些清军部队强征牛马，又有抢掠。清方材料提到，义州到平壤沿路，许多商民离开了。"),
        say("日方当时的调查也写到平壤居民避走。两边材料都让人看到村镇承受的压力，却没有留下逐户名单。几支部队到了同一座城，怎么补粮、听谁的指挥，仍然难办。"),
      ],
      actions:[
        pin(null,"uiju","义州","korea"),pin(null,"dingzhou","定州 · 沿途村镇","korea"),
        pin(null,"pyongyang","平壤 · 多部聚集","qing"),
        card("地方官筹粮","localGrain"),
        card("强征牛马","requisition","dingzhou"),
        card("平壤居民避走","leave"),
      ],sources:[soldiers,citizens,logistics],
    },
    {
      ...base,...city,phase:"action",when:"1894年9月 · 平壤旧城",area:"牡丹台 / 玄武门 / 大同江",
      heading:"先认城北和江边，再看守还是退",
      caption:"淡蓝线是现代大同江 · 城垣方位见示意",
      sites:["pyongyang","taedong","xuanwu","hill"],
      spoken:[
        say("把平壤放大。大同江从城东流过，旧城北面贴着牡丹台一带的高地。玄武门是北门。左宝贵和奉军守城北，马玉昆等部在大同江畔，叶志超负责统领各部。"),
        say("日军逼近时，叶志超提出往北退，左宝贵主张留下。《清史稿》说，他曾派兵看住叶志超。那是后来纂修的记载。城里不同部队没有统一的去留打算。"),
      ],
      actions:[
        pin(null,"pyongyang","平壤旧城","qing"),
        pin("大同江从城东","taedong","大同江 · 城东","korea"),
        pin("牡丹台一带","hill","牡丹台 · 高地约位","korea"),
        pin("玄武门是北门","xuanwu","玄武门 · 北门","qing"),
        card("玄武门是北门","city","hill"),
        zuo("左宝贵和奉军","xuanwu","奉军守城北","日军逼近"),
        character("马玉昆等部","taedong","马玉昆","river","江边的清军","日军逼近"),
        character("叶志超负责","pyongyang","叶志超","commander","统领诸部","《清史稿》说"),
        card("叶志超提出往北退","choice"),
      ],sources:[qing,defense,geom,gate,taedongWaterCredit,logistics],
    },
    {
      ...base,...north,phase:"action",when:"1894年9月15日 · 平壤北面失守",area:"汉城 / 元山 / 平壤 / 玄武门",
      heading:"同一天，江边仍在交战，城北先失守",
      caption:"箭头表示汉城、元山两方面来向 · 不画详细军阵",
      sites:["hanseong","won","pyongyang","xuanwu","hill"],
      spoken:[
        say("九月十五日，日军发起总攻。从汉城北上和从元山方面来的部队，都向平壤逼近。河边还在交战，牡丹台一带的高地先后失去，玄武门也被攻破。"),
        say("左宝贵登城指挥，中炮后去世。《清史稿》说，有部将背着他的遗体出城，路上再遇日军，只能放下。部将叫什么、后来去了哪里，传里没有交代。","resolution"),
      ],
      actions:[
        pin(null,"pyongyang","平壤 · 清军驻守","qing"),
        travel("从汉城北上",["hanseong","pyongyang"],"汉城向北 · 来向","zuo-japan","column","玄武门也被攻破"),
        travel("从元山方面",["won","pyongyang"],"元山方面向西 · 来向","zuo-japan","column","玄武门也被攻破"),
        pin("从元山方面","won","元山方向","japan"),
        pin("河边还在交战","taedong","大同江畔仍交战","qing"),
        card("高地先后失去","northLost","hill"),
        pin("玄武门也被攻破","xuanwu","城北 · 日军占据","japan"),
        zuo("左宝贵登城指挥","xuanwu","城北中炮","中炮后去世"),
        card("部将背着他的遗体","missing","pyongyang"),
      ],sources:[battle,papers,qing,archive],
    },
    {
      ...base,...north,phase:"resolution",when:"1894年9月15—16日 · 退军与入城",area:"平壤 / 义州 / 鸭绿江",
      heading:"当夜有人北撤，第二天日军入城",
      caption:"退向按义州道画方向 · 版画属于当时的传播图像",
      sites:["pyongyang","dingzhou","uiju","yalu"],
      spoken:[
        say("十五日傍晚，清军打出白旗。到了夜里，各部沿义州方向撤出，有士卒在退路上死亡或被俘。十六日清晨，日军进了平壤城。撤出来的人继续往鸭绿江退，残部在九月下旬回到中国境内。"),
        say("这张清末《平壤夜战》版画，画了夜里的火光和队伍。那是印出来给人看的战事图。几时撤、几时入城，要和电报分开看。"),
      ],
      actions:[
        pin(null,"pyongyang","平壤","qing"), card("清军打出白旗","whiteFlag"),
        close("到了夜里"),
        travel("各部沿义州方向撤出",["pyongyang","dingzhou","uiju","yalu"],"向西北 · 平壤 → 义州 → 鸭绿江","zuo-withdraw"),
        card("有士卒在退路上","casualties"),
        pin("日军进了平壤城","pyongyang","平壤 · 9月16日日军入城","japan"),
        pin("往鸭绿江退","uiju","沿义州道路西北退","korea"),
        pin("残部在九月下旬","yalu","残部 · 九月下旬回境","qing"),
        card("《平壤夜战》版画","print","pyongyang","zuo-pyongyang-print"),
      ],sources:[papers,archive,guard,ye],
    },
    {
      ...base,...gulf,phase:"aftermath",when:"1895年，及此后 · 山东费县地方镇",area:"平壤 / 山东地方镇",
      heading:"遗体没有回来，亲兵在故乡守着衣冠冢",
      caption:"灰线是导览转场 · 衣冠冢按地方镇约位",
      sites:["pyongyang","home"],
      quote,
      spoken:[
        say("平壤的消息传回山东。清廷给左宝贵谥号忠壮，又拨营葬银。一八九五年，家乡在祖茔旁修了衣冠冢。故宫院刊所引材料说，冢里放了一只他生前穿过的靴。","memory"),
        say("冢前立了华表，就是刻字的石柱。南面的刻文留下一句。"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("随军到过朝鲜的亲兵石玉林，在冢旁搭了茅屋看护。他去世以后，儿子接着守。"),
      ],
      actions:[
        pin(null,"pyongyang","平壤 · 阵亡地"),
        travel("消息传回山东",["pyongyang","home"],"从平壤转到山东 · 消息传回","zuo-shift","direction","家乡在祖茔旁"),
        pin("一八九五年，家乡","home","地方镇 · 衣冠冢","qing"),
        card("放了一只他生前穿过的靴","tomb","home"),
        ...(quote?[card("南面的刻文","inscription","home"),original(quote,"随军到过朝鲜")]:[]),
        close("亲兵石玉林"),
        character("亲兵石玉林","home","石玉林","keeper","昔日亲兵、后来守墓"),
        card("儿子接着守","keepers","home"),
      ],sources:[local,guard,qing],
    },
    {
      ...base,...gulf,phase:"aftermath",when:"接下来看1894年9月17日 · 黄海",area:"山东 / 大东沟外海 / 平壤",
      heading:"故事留在山东，时间接到黄海",
      caption:"导览转场 · 大东沟标海域，非沉舰位置",
      sites:["home","pyongyang","dadong"],
      spoken:[
        say("山东的衣冠冢和两代守墓人，把一个没能回乡的人留在了故乡。","memory"),
        say("回到一八九四年九月，日军入城的次日，鸭绿江口外又响起炮声。这次是黄海上的舰队。下一篇，从大东沟外海说起，看邓世昌和致远舰上的人。","transition"),
      ],
      actions:[
        pin(null,"home","地方镇 · 回看衣冠冢"),
        pin("日军入城的次日","pyongyang","平壤 · 9月16日","japan"),
        travel("鸭绿江口外",["pyongyang","dadong"],"从朝鲜陆上战场转到黄海","zuo-shift","direction"),
        pin("大东沟外海","dadong","大东沟外海 · 9月17日","qing"),
      ],relatedStories:[link("emotion-hero-deng-shichang","邓世昌和致远舰")],sources:[naval,local],
    },
  ],{eraLabel:"晚清 · 甲午战争",shortLabels:true});
}
