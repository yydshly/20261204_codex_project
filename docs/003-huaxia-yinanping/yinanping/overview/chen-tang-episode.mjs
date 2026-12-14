import {callout,episode,focus,link,original,place as storyPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const chenTangId = "emotion-hero-chen-tang";
export const chenTangTitle = "陈汤与甘延寿 · 战报送到长安以后";

const han = ["《汉书·傅常郑甘陈段传》","https://zh.wikisource.org/wiki/漢書/卷070"];
const west = ["《汉书·西域传上》","https://zh.wikisource.org/wiki/漢書/卷096上"];
const nomads = ["《汉书·匈奴传下》","https://zh.wikisource.org/wiki/漢書/卷094下"];
const mirror = ["《资治通鉴》卷二十九（建昭三、四年）","https://zh.wikisource.org/wiki/資治通鑑/卷029"];
const station = ["清华大学出土文献研究与保护中心 ·《悬泉汉简（肆）》","https://www.ctwx.tsinghua.edu.cn/info/1011/3184.htm"];
const protector = ["陈凌等《西域都护府考古探索与反思》","https://www.aisixiang.com/data/149893.html"];
const kangju = ["西北大学 ·《追寻张骞的足迹——月氏与康居的考古发现》","https://news.nwu.edu.cn/info/1004/3030.htm"];
const pamir = ["复旦大学 · 古代丝路与帕米尔历史地理研究","https://fddi.fudan.edu.cn/cc/7c/c18986a183420/page.htm"];
const chigu = ["中国广播网 · 伊犁与乌孙赤谷城","https://xj.cnr.cn/mlxj/t20051228_504147612.html"];
const chiguDebate = ["《寻找乌孙夏都》 · 赤谷城的不同地望","https://www.lsqn.cn/discover/KAOG/200703/71373_2.html"];
const ancientWensu = ["《新疆建置志》 · 乌什","https://www.shidianguji.com/mid-page/7626872095629230090"];
const wensuAnother = ["《钦定皇舆西域图志》卷十七 · 温宿、尉头地望","https://www.shidianguji.com/book/HY4839/chapter/1kshpd41y7oza"];
const dayuan = ["中国社会科学网 ·《“丝路”重镇奥什城的历史变迁》","https://www.cssn.cn/lsx/lsx_sjs/202304/t20230417_5620347.shtml"];
const talas = ["季羡林等《大唐西域记校注》 · 都赖水与塔拉斯河","https://arpcn.top/vibhasa/others/大唐西域記校注1#page=77"];
const taraz = ["盖蒂地名库 · 塔拉兹与塔拉斯河","https://www.getty.edu/vow/TGNFullDisplay?english=Y&find=indus&nation=&place=river&subjectid=7016637"];
const anding = ["《方舆类纂》卷十六 · 汉安定郡","https://www.shidianguji.com/zh/book/NA02490/chapter/1m5riqyzp5lbi"];

const place = (name,...details) => ({...storyPlace(name,...details),mapName:name.split(" · ",1)[0]});
const places = {
  changan:place("长安 · 今西安西北",[108.88,34.34],han,"西汉都城。战报送到这里，陈汤后来也在长安去世。宫门和审议处未作精确定位。","left"),
  xuanquan:{...place("悬泉置 · 敦煌以东",[95.329,40.265],station,"上篇帛书出土地。这里帮助看清东西方向，汉书记载未列军报经过哪些驿站。"),precision:"site"},
  wulei:place("乌垒一带 · 都护治所",[84.93,41.90],protector,"《汉书》称都护治乌垒。近年的考古工作在今轮台一带展开，具体治所仍在考证。地图标机构所在区域。","left"),
  wensu:place("温宿国约位 · 今乌什至阿克苏一带",[79.84,41.21],ancientWensu,"《汉书》记北路自温宿国出发。温宿故地有今乌什、阿克苏等说，图标区域，不标城门。"),
  wusun:place("乌孙 · 伊犁至伊塞克湖一带",[79.3,43.50],chigu,"以伊犁至伊塞克湖一带帮助定位乌孙。图点不代表各时期的确切边界。"),
  lake:place("赤谷方向 · 伊塞克湖一带",[77.33,42.39],chigu,"赤谷城故址有不同说法，这里只标伊塞克湖区域。"),
  congl:place("葱岭 · 今帕米尔一带",[74.68,38.64],pamir,"《汉书》写南路越葱岭。图点表示帕米尔区域，无据定到具体隘口。"),
  dayuan:place("大宛 · 费尔干纳盆地",[71.72,40.71],dayuan,"《汉书》写南路越葱岭后经大宛。较大字的“大宛”指盆地区域，不指定军队借宿的城邑。","left"),
  kangju:place("康居 · 锡尔河中游及周边",[67.78,43.22],kangju,"康居是中亚政权。以锡尔河中游及周边提示活动范围，边界不作重绘。"),
  east:place("康居东境约位 · 楚河方向",[73.67,43.14],kangju,"按文献所述方位展示康居东缘。被掳居民获救点、与向导相遇处均无确址。"),
  talas:place("塔拉斯河一带 · 郅支城约位",[71.366,42.900],talas,"《汉书》记城在都赖水边。学者将都赖水和今塔拉斯河相联系，图以塔拉兹附近示意区域，城址与营地无确点。","left"),
  dunhuang:place("敦煌 · 今甘肃敦煌一带",[94.66,40.14],han,"记载的晚年迁徙目的地是敦煌，具体住所和途中停留点未详。","left"),
  anding:place("安定郡约位 · 今宁夏南部一带",[106.27,36.02],anding,"一个汉代郡域，约标在固原一带。史书只说陈汤改徙安定，不见所居县城。"),
};

const whole = [63.7,26.2,115.0,52.6];
const western = [63.7,33.6,87.2,49.8];
const court = [93.0,28.2,115.7,43.2];
const backdrop = {map:"hexi",mapLayout:"chen-tang-west"};
const camera = (id,bounds,start) => ({id:chenTangId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const route = (cue,path,direction,tone,traveler,until) => ({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,
  approximate:true,arrow:true,compact:true,travelMs:4600,
});
const clear = cue => ({type:"focus-clear",cue});
const sign = (cue,place,symbol,label,until) => ({type:"evidence",cue,place,symbol,label,until,pin:"below"});
const names = (...ids) => ({
  replaceTerritories:false,territories:{},references:ids.map(id=>({
    place:id,name:places[id].mapName,idleLabel:places[id].mapName,
    ...(id==="wusun"
      ? {shape:{year:"-50",id:"Wusun"},coords:[77.6592,44.0591],color:"#348169"}
      : {pointOnly:true,approximate:true}),
  })),
});
const recruit = [
  {name:"甘延寿",event:"都护 · 想先请示",symbol:"official"},
  {name:"陈汤",event:"副手 · 先行调兵",symbol:"letter"},
  {name:"将士",event:"汉军与西域诸国",symbol:"soldier"},
];
const debate = [
  {name:"匡衡",event:"担心开擅兵先例",symbol:"book"},
  {name:"刘向",event:"上书请记将士军功",symbol:"letter"},
  {name:"元帝",event:"赦擅兵，另议封赏",symbol:"official"},
];

export function chenTangEpisode(quote) {
  return episode(places,[
    {
      ...backdrop,phase:"opening",regionalCamera:camera("west",whole,[91.8,40.0,1]),
      heading:"顺河西再往西，汉朝的使者在哪里遇害",
      when:"前36年出兵 · 往前回看匈奴分裂",area:"悬泉置 → 康居 · 北方匈奴",
      caption:"参考前50年图 · 各国位置为区域参照",sites:["xuanquan","kangju","wusun","talas"],
      contextMap:names("wusun","kangju","dayuan"),
      opening:"从悬泉置认方向，沿祁连山北边向西，先分清乌孙、康居和往西走的郅支。",
      spoken:[
        say("上一篇在悬泉置读到一封托买鞋的信。这回从敦煌东边的驿站向西，看一支军队为什么走到今天的中亚。图上用前五十年的疆域帮助认方向。","context"),
        say("先看北面。匈奴内部分裂，两个争位的首领中，呼韩邪到汉朝求援，后来回到北方。另一位叫郅支。他杀了送儿子回去的汉使谷吉等人，又往西投奔康居。"),
        say("康居在乌孙西边。康居王起初想借郅支的兵力牵制邻国，郅支借兵侵扰乌孙，又役使康居当地人筑城。长安几次派人去要回使者的遗体，都没有要到。","question"),
      ],
      actions:[
        point("在悬泉置读到","xuanquan"),
        view("从敦煌东边的驿站向西","先认敦煌与河西，然后把地图向西移到中亚。",[90.25,40.45,1.0]),
        callout("先看北面","匈奴分裂。呼韩邪得到汉朝支持，随后回到北方。"),
        view("又往西投奔康居","往西看康居。郅支从匈奴西部奔往康居，行程未详。",[79.55,41.55,1.19]),
        {type:"orientation",cue:"往西投奔康居",places:["kangju"]},
        {type:"orientation",cue:"康居在乌孙西边",places:["wusun","kangju"]},
        focus("郅支借兵侵扰乌孙","kangju","person","郅支 · 匈奴分裂后西奔康居","谷吉等汉使被杀，乌孙居民随后也受侵扰","blocked"),
        point("又役使康居当地人筑城","talas"),
        callout("又役使康居当地人筑城","役使当地人筑城。按塔拉斯河一带找方向，城址约位。"),
      ],
      sources:[han,nomads,station,kangju,talas],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("orders",[74.4,32.7,97.8,48.6],[85.4,41.15,1.05]),
      heading:"都护想先请示，副手先把兵调来了",
      when:"前36年 · 建昭三年",area:"西域都护治所 · 今轮台一带",
      caption:"乌垒标机构所在区域 · 集兵地点未详",sites:["wulei","wusun"],
      opening:"先认都护与副校尉是什么关系，再看私自调兵的命令落到谁身上。",
      spoken:[
        say("前三十六年，负责汉朝在西域事务的是都护甘延寿，治所在乌垒一带。陈汤是他的副手。陈汤认为，如果郅支再逼服乌孙和大宛，西域各国都会受威胁。","context"),
        say("甘延寿也主张应对，想先报朝廷。陈汤怕朝廷议完就不肯出兵，趁甘延寿卧病，假传皇帝命令，调屯田的汉军和西域各国的兵。屯田的士卒平时也种地供应军粮。"),
        say("甘延寿知道后想叫停，人已经集结了。《汉书》记两边合计四万余人。最后两人一起带兵，一起上书承认调兵没有得到朝廷许可。","resolution"),
      ],
      actions:[
        point("治所在乌垒一带","wulei"),
        focus("都护甘延寿","wulei","official","甘延寿 · 西域都护","负责汉朝在西域的军政事务","ink"),
        focus("陈汤是他的副手","wulei","person","陈汤 · 副校尉","认为郅支若继续扩张，西域各国都会受影响","memory"),
        clear("想先报朝廷"),
        {type:"person-chain",cue:"想先报朝廷",place:"wulei",rows:recruit,active:0},
        {type:"person-chain",cue:"假传皇帝命令",place:"wulei",rows:recruit,active:1},
        {type:"person-chain",cue:"调屯田的汉军",place:"wulei",rows:recruit,active:2},
        callout("人已经集结了","汉军和西域诸国的兵合计四万余人，据《汉书》。"),
        sign("一起上书承认","wulei","letter","联名自劾 · 调兵未经批准"),
      ],
      sources:[han,west,protector,mirror],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("march",western,[75.65,41.27,1]),
      heading:"一支出温宿向西北，一支越葱岭向西",
      when:"前36年 · 南北两道西进",area:"北道 温宿、乌孙｜南道 葱岭、大宛",
      caption:"虚线只连史书所记区域 · 会合地点未详",sites:["wensu","lake","congl","dayuan","east"],
      contextMap:names("wusun","kangju"),
      opening:"看北道跨进乌孙，再看南道跨过葱岭。两种颜色随旁白依次出现。",
      spoken:[
        say("军队分成南北两路，每路三队。先看北道，甘延寿从温宿国领军往西北，经赤谷一带，穿过乌孙，进入康居。温宿和赤谷的故址都有不同说法，图上只标区域。","context"),
        say("再看南道，另一支军队从南面翻越葱岭，也就是今天的帕米尔一带，然后往西到大宛。大宛在费尔干纳盆地，比乌孙偏南。"),
        say("两条虚线把史书点到的地方串起来。走哪条山道、在哪里合到一起，书里没有交代。从这里往前，要先看到沿途被掳走的乌孙居民。","question"),
      ],
      actions:[
        point("从温宿国领军","wensu"),
        route("往西北，经赤谷一带",["wensu","lake","east"],"北道 · 经乌孙向西","march","party"),
        point("经赤谷一带","lake"),
        point("进入康居","east"),
        callout("经赤谷一带","北道从温宿向西北进入乌孙，再转向康居。"),
        view("从南面翻越葱岭","向南看葱岭和大宛。北道留在图上，方便对照。",[74.45,37.3,1.02]),
        point("从南面翻越葱岭","congl"),
        route("翻越葱岭",["congl","dayuan"],"南道 · 越葱岭到大宛","envoy","party"),
        point("然后往西到大宛","dayuan"),
        callout("大宛在费尔干纳盆地","南道往西越过葱岭，进入费尔干纳盆地的大宛。"),
        callout("走哪条山道","两路各三队。虚线标文献所记走向，山口与会合地点未详。"),
      ],
      sources:[han,mirror,chigu,chiguDebate,ancientWensu,wensuAnother,pamir,dayuan],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("people",[65.5,36.8,82.7,47.85],[76.2,42.6,1]),
      heading:"被掳的四百七十人交还乌孙",
      when:"前36年 · 乌孙与康居之间",area:"赤谷方向 → 康居东境",
      caption:"标文献所载区域 · 获救处未详",sites:["lake","east","wusun"],
      contextMap:names("wusun"),
      opening:"分清劫掠乌孙的是谁，被掳的居民后来被交给谁，以及带路的人从哪一方来。",
      spoken:[
        say("走北道的队伍到了乌孙与康居交界一带。按《汉书》的记载，康居一位副王带兵袭击赤谷以东，掳走乌孙居民，又袭扰汉军后队的粮械。","context"),
        say("陈汤派随军的西域兵追击，救出四百七十名被掳居民，交还乌孙的大昆弥。大昆弥是乌孙一位国君的称号。获救者的姓名、后来有没有回到自家，书里没有写。"),
        say("军队入康居东境后，禁止沿途劫掠。《汉书》还记了当地人开牟。他是被汉军捕获后带路的。郅支城在前面，人马走乏了，军粮也快尽了。","resolution"),
      ],
      actions:[
        point("到了乌孙与康居交界一带","east"),
        point("袭击赤谷以东","lake"),
        focus("掳走乌孙居民","lake","resident","乌孙百姓 · 有人被掳走","史书给出赤谷以东的方位，未记被掳居民姓名","blocked"),
        focus("救出四百七十名被掳居民","lake","resident","470 人 · 被交还乌孙","《汉书》记人数和交还结果，获救处和回家的去向未详","memory"),
        callout("交还乌孙的大昆弥","大昆弥是乌孙一位国君的称号。书里写了交还给谁。"),
        clear("军队入康居东境后"),
        view("军队入康居东境后","镜头向西移进康居。开牟在康居境内被捕后充当向导。",[73.2,42.8,1.03]),
        focus("当地人开牟","east","person","开牟 · 康居人，被捕后带路","相遇地点未详。图点指康居东部区域。","ink"),
        point("郅支城在前面","talas"),
        callout("军粮也快尽了","再往西是郅支城。军队已走远途，粮食快用完了。"),
      ],
      sources:[han,west,mirror,kangju,chigu],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("siege",[65.1,38.95,78.0,47.25],[71.9,42.12,1.08]),
      heading:"都赖水边，找回谷吉留下的帛书",
      when:"前36年冬 · 郅支城被攻破",area:"都赖水 · 今塔拉斯河一带",
      caption:"用塔拉斯河定位区域 · 城墙仅示意",sites:["talas"],
      opening:"顺河找到史书描写的城。用图解交代木墙、土城和结局，再把两支使节及帛书带回视线。",
      spoken:[
        say("城就在《汉书》所说的都赖水边。一般联系到今天的塔拉斯河，城的确切位置还有待考证。城有内外两道防线，土城外还有木墙。军队围了上去。","context"),
        say("郅支一度想走，后来折回城里，坚持守下去。夜里外木墙被攻破。康居有骑兵赶来帮助郅支。到天亮，他们撤走，土城也失守。郅支受伤身死。"),
        say("史书记下一个军中小官杜勋。那天还找回了两支汉使的节和谷吉等人带出的帛书。使者没能回来，他们带过的东西，却从城里被带了出来。","resolution"),
      ],
      actions:[
        point("都赖水边","talas"),
        callout("今天的塔拉斯河","塔拉斯河在今中亚。图点示意河谷，郅支城确址未详。"),
        {type:"stronghold",cue:"土城外还有木墙",place:"talas",layout:"double-wall",caption:"外木墙／内土城 · 据《汉书》示意",
          states:{
            siege:{cue:"军队围了上去",caption:"军队围城"},
            outerLost:{cue:"外木墙被攻破",caption:"外木墙失守 · 守军退入土城"},
            breach:{cue:"土城也失守",caption:"天亮之后 · 土城失守"},
          }},
        callout("外木墙被攻破","守城的人退入土城，战事拖到天明。"),
        focus("军中小官杜勋","talas","soldier","杜勋 · 军中的小官","传记点名记下他的战功，后来又专门补赏","ink"),
        focus("两支汉使的节","talas","staff","两支汉节和使者的帛书","谷吉等人没有回来，传记记下城中留下的物件","memory"),
      ],
      sources:[han,mirror,talas,taraz],
    },
    {
      ...backdrop,phase:"action",regionalCamera:camera("report",whole,[89.25,38.9,1]),
      heading:"战报到了长安，为什么兵士先被查问",
      when:"前35年初起 · 送达、查问与论功",area:"塔拉斯河一带 → 西汉长安",
      caption:"军报方向示意 · 经哪些驿站未载",sites:["talas","changan"],
      opening:"跟着军报东行，先看归来的士卒，再看朝廷如何分别处理越权和战功。",
      spoken:[
        say("战事结束，军报向东送往长安。《资治通鉴》把京师收到战果记在前三十五年正月。陈汤和甘延寿联名上书，后世传下来一句话。","context"),
        say(quote.text,"quote"),
        say("班师路上，有官员查问带回的战利品是否合法，一些将士被扣下来。陈汤上书为他们申辩，元帝下令放人，并让沿途官府准备酒食接待回师。"),
        say("长安朝廷又要议功。丞相匡衡担心，私自发动一场战争还能得到封赏，会让后来的人效仿。刘向上书，请朝廷记下这一趟远征的军功。"),
        say("元帝赦免擅自发兵的罪。甘延寿封义成侯，陈汤获赐关内侯的爵位。处罚与封赏，朝廷分开作了决定。","resolution"),
      ],
      actions:[
        point("军报向东送往长安","talas"),
        route("军报向东送往长安",["talas","changan"],"战报向东 · 送到长安","dispatch","letter","班师路上"),
        view("军报向东送往长安","从塔拉斯河一带向东跟住军报。史书未留下驿路细节。",[91.4,39.08,1.0]),
        point("京师收到战果","changan"),
        original(quote,"班师路上"),
        callout("一些将士被扣下来","归途上查战利品，一些将士被扣。扣押地点未详。"),
        callout("元帝下令放人","元帝命放人，沿途官府随后准备酒食接待军队。"),
        view("长安朝廷又要议功","镜头落到长安。朝廷先讨论擅自发兵，再分别决定是否封赏。",[104.6,35.2,1.16]),
        {type:"person-chain",cue:"丞相匡衡担心",place:"changan",rows:debate,active:0},
        {type:"person-chain",cue:"刘向上书",place:"changan",rows:debate,active:1},
        {type:"person-chain",cue:"元帝赦免擅自发兵",place:"changan",rows:debate,active:2},
        callout("甘延寿封义成侯","元帝赦免擅自发兵。甘延寿封义成侯，陈汤获关内侯爵。"),
      ],
      sources:[han,mirror],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("exile",court,[105.4,36.2,1]),
      heading:"晚年由长安徙敦煌，又徙安定",
      when:"汉成帝时等 · 后续案情分开讲",area:"长安 → 敦煌 → 安定 → 长安",
      caption:"虚线标迁徙方向 · 居处和沿途站点未详",sites:["changan","dunhuang","anding"],
      opening:"同一个人后来为什么两次出现在西去的路上。此时要分清战功与新案。",
      spoken:[
        say("陈汤后来几次获罪，案由各不相同。成帝初年，有人追究他从康居私取财物，他被免官。后来他错报康居送来的侍子并非王子，入狱几乎被判死。谷永上书求情，他保住性命，爵位却被夺去。","context"),
        say("晚年又因言事等事受审。朝廷念此前的战功，降他为平民，把他迁到敦煌。敦煌太守顾忌他的声名在西域太大，又请朝廷把他改徙安定。"),
        say("安定是当时的一个郡，大致在今天的宁夏南部及周边。耿育后来上书，为陈汤陈说功过。朝廷准他回去。这个人最后死在长安。","resolution"),
      ],
      actions:[
        point("成帝初年","changan"),
        focus("他被免官","changan","official","案由一 · 私取康居财物","成帝初年，陈汤因追究先前所得财物而被免官","ink"),
        focus("错报康居送来的侍子","changan","book","案由二 · 对侍子身份奏报失实","谷永上书求情，陈汤获释并被夺爵","blocked"),
        clear("把他迁到敦煌"),
        point("把他迁到敦煌","dunhuang"),
        route("把他迁到敦煌",["changan","dunhuang"],"西迁 · 长安到敦煌","march","party","又请朝廷把他改徙安定"),
        view("把他迁到敦煌","由长安往西到敦煌。陈汤此时被迁往边地。",[99.4,37.9,1.02]),
        point("又请朝廷把他改徙安定","anding"),
        route("又请朝廷把他改徙安定",["dunhuang","anding"],"改徙 · 由敦煌向东","envoy","party","朝廷准他回去"),
        focus("今天的宁夏南部及周边","anding","house","安定 · 汉代郡域","仅标郡域方位。陈汤居于哪一县未详。","geography"),
        clear("朝廷准他回去"),
        route("朝廷准他回去",["anding","changan"],"获准返回 · 回到长安","envoy","party"),
        view("朝廷准他回去","从安定向东南回长安。耿育上书后，陈汤获准返回。",[106.5,35.45,1.08]),
        focus("最后死在长安","changan","person","陈汤的结局 · 死于长安","甘延寿在任上去世，两人后来的遭遇各不相同","memory"),
      ],
      sources:[han,anding],
    },
    {
      ...backdrop,phase:"aftermath",regionalCamera:camera("memory",[89.0,27.2,116.6,48.0],[104.6,36.0,1.04]),
      heading:"杜勋后来受了封，长安又等来一位单于",
      when:"回看前33年 · 从军报接到王昭君",area:"长安 · 河西与北方匈奴",
      caption:"篇末回拨到前33年 · 呼韩邪来朝",sites:["changan"],
      opening:"先说后人怎样记下这张战报，再把时间拨回战后数年，接到昭君出塞。",
      spoken:[
        say("陈汤死后，王莽掌权时又为他追谥，增封甘延寿的孙子，也补封了当年未受赏的杜勋。班固写《汉书》，把联名战报和朝廷的争论一并保留下来。","memory"),
        say("把时间拨回元帝时。前三十三年，争位时曾接受汉朝帮助的呼韩邪单于来到长安，请求和汉朝结亲。汉元帝答应了。接下来，从长安出发的人叫王昭君。","question"),
      ],
      actions:[
        point("王莽掌权时","changan"),
        focus("补封了当年未受赏的杜勋","changan","soldier","杜勋 · 后来获封讨狄侯","这是战后很久的追录，甘延寿的孙子也得到增封","memory"),
        sign("把联名战报和朝廷的争论","changan","book","《汉书》 · 战报与论功争议","把时间拨回元帝时"),
        clear("把时间拨回元帝时"),
        view("呼韩邪单于来到长安","视线回到北方与长安。这里接到前三十三年呼韩邪来朝。",[102.95,38.8,1]),
        focus("来到长安，请求和汉朝结亲","changan","official","呼韩邪来朝 · 请求结亲","前三十三年，和亲的人是王昭君","envoy"),
        callout("从长安出发的人叫王昭君","下一篇　王昭君从长安出塞，到北方匈奴生活。"),
      ],
      relatedStories:[link("emotion-fl-wang-zhaojun","王昭君 · 从长安出塞")],
      sources:[han,nomads,mirror],
    },
  ],{eraLabel:"西汉",shortLabels:true});
}
