import {callout,episode,focus,link,place as namedPlace,point,say} from "./pre-qin-episode-tools.mjs";

export const wuzhangId = "guard-ancient-wuzhangyuan";
export const wuzhangAnchor = [107.622,34.253];
export const wuzhangTitle = "五丈原 · 驻军的人怎样过日子";

const liang = ["《三国志》卷三十五·诸葛亮传及裴注","https://zh.wikisource.org/wiki/三國志/卷35"];
const generals = ["《三国志》卷四十·魏延传、杨仪传及裴注","https://zh.wikisource.org/zh-hant/三國志/卷40"];
const jin = ["《晋书斠注》卷一·宣帝纪","https://zh.wikisource.org/wiki/晉書斠注/卷001"];
const valley = ["宝鸡市文物局·褒斜栈道遗址","https://wwj.baoji.gov.cn/col1892/col9955/202507/t20250731_1173834.html"];
const eastGate = ["汉中市汉台区·褒斜栈道","https://www.htq.gov.cn/hzshtqzf/zjht/lswh/201607/2ea52170cfa2137d702a25c8df08ba7c.shtml"];
const field = ["《岐山县志》·五丈原与石头河川道","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/bjs_16199/201405/P020240923614803156924.pdf#page=70"];
const monitoring = ["宝鸡市人民政府·渭河流域地表水监测断面","https://www.baoji.gov.cn/col9816/col17241/col9826/col9988/202010/t20201026_791098.html"];
const temple = ["汉中市人民政府·武侯祠","https://www.hanzhong.gov.cn/hzszf/xwzx/mtgz/202406/2d93d8aaaa454ca1888424609efecd93.shtml"];
const exhibit = ["宝鸡市文物局·五丈原诸葛亮庙的书画展","https://wwj.baoji.gov.cn/col1896/col1891/202305/t20230505_858554.html"];
const novel = ["《三国演义》第一百零四回","https://uedu.tw/sanguo/read/104"];
const caoMao = ["《三国志》卷四·高贵乡公纪及裴注","https://zh.wikisource.org/wiki/三國志/卷04"];

const place = (name,...details) => ({...namedPlace(name,...details),mapName:name.split(" · ",1)[0]});
const places = {
  hanzhong:place("汉中 · 蜀汉北边",[107.03,33.07],liang,"北出秦岭的后方。此点标汉中盆地一带。","left"),
  bao:place("褒谷口 · 南端",[106.94,33.26],eastGate,"今汉中石门一带，为褒斜道南端的方位参照。","left"),
  xie:place("斜谷口 · 北端",[107.69,34.25],valley,"今眉县西南石头河出山口一带。图线标南北通道，沿途栈道未逐段定位。","right"),
  wuzhang:place("五丈原 · 今陕西岐山",wuzhangAnchor,field,"在渭水南面、秦岭北缘。标蜀军驻扎的原上，不指具体营帐。","left"),
  weiRiver:place("渭水 · 五丈原北面",[107.68,34.307],monitoring,"蓝线沿现有底图的河流数据标示渭水，不还原三国时的河道。","above"),
  weiLine:place("魏军营地 · 渭南方向示意",[107.808,34.233],jin,"《晋书》记司马懿领军渡渭，在渭南背水扎营。此图向东略错开以辨两军，营垒和渡口确址未详。","right"),
  farms:place("渭滨 · 田地未详",[107.688,34.278],liang,"传记写军士与渭滨居民相杂而耕。田地确址、作物种类和收成未详。","below"),
  qinling:place("秦岭 · 褒斜道穿越的山地",[107.43,33.66],valley,"以太白县一带定位秦岭，图点不代表道路节点。","left"),
  changan:place("长安 · 魏据关中",[108.94,34.27],jin,"关中参照点，用来认五丈原在长安以西。","right"),
  dingjun:place("定军山 · 诸葛亮墓",[106.665,33.128],temple,"今汉中勉县。诸葛亮按遗命安葬于此，点位标山麓一带。","below"),
  mianyang:place("沔阳 · 今勉县武侯祠",[106.64,33.154],temple,"公元263年朝廷准在沔阳立庙。点位标今武侯镇一带。","left"),
  shrine:place("五丈原诸葛亮庙 · 今日寻迹",[107.623,34.264],exhibit,"位于今岐山五丈原。宝鸡市文物局记录庙中的书画展。","left"),
  luoyang:place("洛阳 · 魏都",[112.645,34.722],caoMao,"曹髦在洛阳即位。到260年，司马懿的儿子司马昭掌握朝廷大权。","left"),
};
const factions = [{id:"cao",name:"魏 · 关中"},{id:"shu",name:"蜀汉 · 汉中"},{id:"wu",name:"孙吴 · 江东"}];
const frame = {map:"three-kingdoms",mapLayout:"wuzhang-farms",factions,eraLabel:"三国 · 234年"};
const corridor = [104.25,30.4,112.35,36.95];
const front = [106.35,33.02,109.05,35.44];
const mountain = [105.32,32.0,110.02,35.99];
const go = (name,bounds,start) => ({id:wuzhangId+"-"+name,bounds,start});
const control = (cue,place,owner,label) => ({type:"city-control",cue,place,owner,label});
const sides = (cue,...parties) => ({type:"faction-focus",cue,parties});
const clear = cue => ({type:"focus-clear",cue});
const stage = (cue,state) => ({type:"river-farms",cue,place:"farms",state});
const chain = (cue,place,rows,active) => ({type:"person-chain",cue,place,rows,active});
const clearChain = cue => ({type:"person-chain-clear",cue});
const route = (cue,path,direction,tone,traveler,until) => (
  {type:"bearing",cue,paths:[path],direction,tone,traveler,travelMs:4600,until,approximate:true,arrow:true,compact:true,priorityLabel:true}
);
const river = cue => ({type:"river-feature",cue,place:"weiRiver",river:"Wei",bounds:[107.03,34.0,109.45,34.79],tone:"water"});
const northbound = ["hanzhong","bao","xie","wuzhang"];
const southbound = ["wuzhang","xie","bao","hanzhong"];
const plans = [
  {name:"杨仪",event:"长史 · 负责调度",symbol:"tablet"},
  {name:"费祎",event:"司马 · 负责联络",symbol:"letter"},
  {name:"姜维",event:"护军 · 接应后队",symbol:"shield"},
];

export function wuzhangEpisode() {
  return episode(places,[
    {
      ...frame,phase:"opening",regionalCamera:go("opening",corridor,[108.3,33.02,1.16]),
      heading:"从汉中到五丈原，中间隔着一座秦岭",
      when:"234年春 · 蜀汉建兴十二年",area:"汉中以北 · 秦岭、渭水与关中",
      caption:"234年北伐 · 250年例辅助辨认三国方位",sites:["hanzhong","bao","qinling","xie","wuzhang","weiRiver","changan"],
      opening:"汉中在秦岭南面，渭水和关中在秦岭北面。",
      spoken:[
        say("接着曹植篇末的地图，我们来到二百三十四年。洛阳往西是长安一带的关中，归魏国管。翻过秦岭往南，就是蜀汉的汉中。孙吴据有长江中下游，本篇的战事发生在魏和蜀汉之间。","context"),
        say("蜀汉的皇帝是刘禅，带兵的是丞相诸葛亮。他这一次从汉中往北走，沿褒斜道穿过秦岭。看清这条路的两头。南边是褒谷，北边的斜谷口，出来就到了渭水南面。"),
        say("诸葛亮在渭水南岸的五丈原驻军。这里在长安以西，背靠秦岭。司马懿奉魏朝廷之命在关中防守。山这边要守得住，山那边的粮还得送得到。","question"),
      ],
      actions:[
        control("洛阳往西是长安","changan","cao","长安 · 魏据关中"),
        sides("洛阳往西是长安","cao"),
        control("就是蜀汉的汉中","hanzhong","shu","汉中 · 蜀汉"),
        sides("翻过秦岭往南","shu"),
        sides("孙吴据有长江中下游","wu"),
        sides("带兵的是丞相诸葛亮","shu","cao"),
        route("他这一次从汉中往北走",northbound,"诸葛亮 · 穿秦岭北上","shu-move","column"),
        point("南边是褒谷","bao"),
        {...point("沿褒斜道穿过秦岭","qinling"),symbol:"label"},
        point("北边的斜谷口","xie"),
        river("就到了渭水南面"),
        control("五丈原驻军","wuzhang","shu","五丈原 · 蜀军驻地"),
        callout("司马懿奉魏朝廷之命","诸葛亮驻五丈原。魏军的司马懿守关中。"),
      ],
      sources:[liang,jin,valley,eastGate,field],
    },
    {
      ...frame,phase:"action",regionalCamera:go("positions",front,[107.77,34.11,1.35]),
      heading:"两军都到了渭水南边，蜀军的粮要从山里送来",
      when:"234年春至夏 · 渭南对峙",area:"秦岭出口 · 魏军和蜀军各在哪里",
      caption:"渭水南岸 · 两军方位示意，营垒确址未详",sites:["xie","wuzhang","weiRiver","weiLine"],
      opening:"看水线。司马懿渡过渭水后也在南岸，营址只标方向。",
      spoken:[
        say("这一带容易看错。诸葛亮在渭水南岸。《晋书》记，魏军里有人主张等在北岸，司马懿却判断粮食和物资多在南边，于是带兵渡过渭水，在南岸靠着河扎营。图上两军标在同一岸。","context"),
        say("魏将辛毗带着皇帝的命令来约束出战，双方迟迟没有决出胜负。蜀军在山北驻扎，粮从山南过来。史书说诸葛亮用流马运粮，流马是当时的运输器具，确切形制没有定论。"),
        say("诸葛亮以前出祁山，就因为粮尽而退过军。这回要是仍只等远处送粮，又能等几个月？他让一部分军士在驻地附近耕种。","question"),
      ],
      actions:[
        river("诸葛亮在渭水南岸"),
        control("诸葛亮在渭水南岸","wuzhang","shu","五丈原 · 诸葛亮"),
        sides("诸葛亮在渭水南岸","shu","cao"),
        control("在南岸靠着河扎营","weiLine","cao","渭南 · 司马懿"),
        callout("图上两军标在同一岸","蓝线是渭水，两位主将都在南面。魏军营地仅示方向。"),
        focus("魏将辛毗带着皇帝的命令","weiLine","staff","魏廷 → 辛毗 → 司马懿","持节到军中约束出战","ink"),
        clear("粮从山南过来"),
        route("粮从山南过来",["xie","wuzhang"],"山南粮运 · 从斜谷出山","shu-move","grain", "诸葛亮以前出祁山"),
        callout("史书说诸葛亮用流马运粮","粮袋只标运输方向。流马形制待考。"),
        callout("在驻地附近耕种","军士留下耕作，想让粮食多一条来路。"),
      ],
      sources:[liang,jin,valley,field,monitoring],
    },
    {
      ...frame,phase:"action",regionalCamera:go("farms",front,[107.73,33.93,1.95]),
      heading:"有人留守营地，有人走进渭水边的田里",
      when:"234年 · 渭滨屯田",area:"渭水、蜀军营地与附近居民",
      caption:"渭滨屯田示意 · 田地和收成无确记",sites:["wuzhang","weiRiver","farms"],
      opening:"屯田就是让一部分军士留下来耕田，为长期驻军筹粮。",
      spoken:[
        say("驻在五丈原的人，要是想留到下一季，得先解决吃饭。诸葛亮把人分开，有人守营，有人去渭水边耕作。这是屯田，意思是让一部分出征的人也下地种粮。","context"),
        say("渭水边原本就有人住，也有人种田。《诸葛亮传》说，军士在他们中间耕作，居民还能安住，军队没有擅取。我们读到的是史传的记法，农家自己的话和具体田亩没有留下来。"),
        say("所以画面只标守营的士卒、耕作的军士和渭滨居民。种的是什么、最后收了多少，都没有确切记录。对峙延续了一百多天，到这一年八月，军中要先应付另一件事。","question"),
      ],
      actions:[
        sides("驻在五丈原的人","shu","cao"),
        river("驻在五丈原的人"),
        control("驻在五丈原的人","wuzhang","shu","五丈原 · 蜀军"),
        stage("有人守营","garrison"),
        stage("有人去渭水边耕作","tillage"),
        stage("渭水边原本就有人住","residents"),
        stage("军队没有擅取","discipline"),
        callout("农家自己的话和具体田亩没有留下来","史传写军民相杂而耕、军无所取。没有田亩、作物或收成数字。"),
      ],
      sources:[liang,field],
    },
    {
      ...frame,phase:"action",regionalCamera:go("orders",front,[107.77,34.11,1.79]),
      heading:"诸葛亮在军中病逝，撤退留给活着的人",
      when:"234年农历八月 · 退军部署",area:"五丈原 · 杨仪、费祎、姜维和魏延",
      caption:"本传记病卒于军 · 不把小说当作史实",sites:["wuzhang","xie"],
      opening:"杨仪管调度，费祎负责探问，姜维负责接应。魏延另有主张。",
      spoken:[
        say("对峙了一百多天，诸葛亮在农历八月病逝于军中。《三国演义》写点灯求寿，那是小说的场面。《三国志》留下的，是军队怎样准备退回去。","context"),
        say("《魏延传》记，诸葛亮病重时，和管调度的杨仪、负责联络的费祎、护军姜维商量退兵。按这篇传的记法，魏延殿后，也就是在队伍最后掩护。姜维接应。魏延如果不照办，各营就自行撤。"),
        say("诸葛亮一死，蜀军先没有公开发丧。杨仪让费祎去问魏延的打算。魏延不愿为杨仪管束，主张自己继续领兵作战。此时军队要翻山南撤，带兵的人却还没站到一起。","resolution"),
      ],
      actions:[
        sides("对峙了一百多天","shu","cao"),
        control("病逝于军中","wuzhang","shu","五丈原 · 诸葛亮病逝"),
        focus("《三国演义》写点灯求寿","wuzhang","book","点灯求寿 · 小说场面","史传记诸葛亮当年八月病卒于军","tradition"),
        clear("和管调度的杨仪"),
        chain("和管调度的杨仪","wuzhang",plans,0),
        chain("负责联络的费祎","wuzhang",plans,1),
        chain("护军姜维","wuzhang",plans,2),
        clearChain("魏延殿后"),
        focus("魏延殿后","wuzhang","shield","原定 · 魏延殿后，姜维接应","《魏延传》所载的退军分工","ink"),
        focus("杨仪让费祎去问魏延","wuzhang","letter","杨仪派费祎 → 问魏延","魏延想继续出战，不愿受杨仪节制","envoy"),
      ],
      sources:[liang,generals,novel],
    },
    {
      ...frame,phase:"action",regionalCamera:go("report",front,[107.76,34.10,1.41]),
      heading:"百姓去报信，魏军来追，最后蜀军进了山谷",
      when:"234年 · 蜀军退入秦岭",area:"渭南驻地 → 秦岭北口",
      caption:"报信与追赶依裴注 · 路径和报信人姓名未详",sites:["wuzhang","weiLine","xie","farms"],
      opening:"先看居民是谁去告诉谁，再看两支军队的方向。",
      spoken:[
        say("杨仪等把军队整好，带着往谷口撤。《三国志》的裴注引《汉晋春秋》说，有百姓急忙去把消息告诉司马懿。他们是谁、为什么去报、从哪村出发，书里没有交代。","context"),
        say("司马懿领魏军追上来。旧书接着记，姜维叫杨仪回转军旗、敲鼓，做出要迎上去的样子。司马懿于是退开。蜀军列阵入谷，进谷后才公开发丧。"),
        say("后来《三国演义》把追军退开写得更戏剧化，说司马懿看见了诸葛亮的木像。裴注里的这段记载说的是军旗和鼓。两种讲法，图上分开。","resolution"),
      ],
      actions:[
        sides("杨仪等把军队整好","shu","cao"),
        control("杨仪等把军队整好","wuzhang","shu","五丈原 · 杨仪领退"),
        control("杨仪等把军队整好","weiLine","cao","魏军 · 司马懿"),
        route("带着往谷口撤",["wuzhang","xie"],"蜀军 · 向南退入谷口","shu-move","column","旧书接着记"),
        route("有百姓急忙去把消息告诉司马懿",["farms","weiLine"],"居民报信 → 司马懿","civilian","resident","司马懿领魏军追上来"),
        route("司马懿领魏军追上来",["weiLine","xie"],"魏军 · 追向谷口","cao-support","column","司马懿于是退开"),
        focus("回转军旗、敲鼓","xie","shield","姜维提醒杨仪 · 回旗击鼓","此段出自裴注引《汉晋春秋》","envoy"),
        clear("司马懿于是退开"),
        route("蜀军列阵入谷",["wuzhang","xie","bao"],"蜀军 · 入谷后发丧","shu-move","column","后来《三国演义》"),
        focus("说司马懿看见了诸葛亮的木像","wuzhang","book","木像使追军退开 · 小说写法","《三国演义》第一百零四回","tradition"),
      ],
      sources:[liang,generals,novel],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("return",mountain,[107.28,33.36,1.47]),
      heading:"栈道被烧断，蜀军最终回了汉中",
      when:"234年 · 南归路上",area:"五丈原 → 褒斜通道 → 汉中",
      caption:"撤军按通道示意 · 烧栈道的位置未详",sites:["wuzhang","xie","bao","hanzhong"],
      opening:"同是回蜀。先走的魏延、后撤的杨仪是两支不同队伍。",
      spoken:[
        say("魏军退了，蜀军还得过秦岭。《魏延传》记，魏延率自己的人抢先南归，途中烧断栈道。后走的杨仪等人劈山通路，也朝汉中去。记录留下的是先后与方向，地图不标烧断的是哪一段。","context"),
        say("到了南边谷口，两支蜀军对上。王平出面斥责，魏延部下散去。魏延往汉中逃，被杨仪派出的马岱追上杀死。裴注还引了《魏略》的另一种记法，关于谁先奉命，和本传说得不同。"),
        say("陈寿在本传说，魏延是向南回蜀，没有北降魏国。杨仪把主力带回去了，也没接替诸葛亮掌政。接任中枢的是在后方留守的蒋琬。","resolution"),
      ],
      actions:[
        sides("魏军退了，蜀军还得过秦岭","shu"),
        control("魏军退了，蜀军还得过秦岭","hanzhong","shu","汉中 · 撤回后方"),
        route("魏延率自己的人抢先南归",southbound,"魏延 · 先往南归","custody","column","后走的杨仪等人"),
        callout("途中烧断栈道","先走的魏延烧断栈道，具体桥址不可考。"),
        route("后走的杨仪等人劈山通路",southbound,"杨仪 · 后撤回汉中","shu-move","column","两支蜀军对上"),
        focus("到了南边谷口","bao","pass","谷口 · 魏延与杨仪两军相遇","只示褒谷南口一带，不作确址","blocked"),
        focus("王平出面斥责","bao","person","王平斥责 · 魏延部下散去","部下散去，魏延往汉中走","ink"),
        clear("裴注还引了《魏略》"),
        callout("裴注还引了《魏略》","本幕顺本传讲退军，裴注保留了相异的叙述。"),
        callout("接任中枢的是在后方留守的蒋琬","杨仪带军回蜀，蒋琬接手中枢政务。"),
      ],
      sources:[generals,liang,eastGate],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("memory",mountain,[107.13,33.14,1.37]),
      next_map:"today",cutCue:"今天的地图上",
      afterCaption:"今日寻迹 · 勉县定军山、武侯祠与岐山五丈原",
      heading:"葬在定军山以后，谁还记得他",
      when:"234年安葬 · 263年准在沔阳立庙 · 今日寻迹",area:"汉中勉县与陕西岐山",
      caption:"定军山安葬 · 后来的祭祀分开看",sites:["dingjun","mianyang","shrine"],
      opening:"墓在汉中定军山。勉县武侯祠、岐山诸葛亮庙是不同的地方。",
      spoken:[
        say("诸葛亮的遗愿，是葬在汉中定军山，顺着山势作坟，穿平日的衣服入葬。部队撤回以后，他被葬在秦岭以南的汉中。地图上从驻军处回看，五丈原和定军山分在山的两面。","context"),
        say("裴注引《襄阳记》说，他去世后，很多地方的人想立庙，朝廷起初不许，百姓就在节日到路边祭拜。后来习隆、向充提出在墓旁一带立庙。到二百六十三年，刘禅才下令在沔阳立庙。"),
        say("今天的地图上，勉县有武侯祠和武侯墓。往北另一边，陕西岐山五丈原还有一座诸葛亮庙，当地的文物部门记下庙里举办过书画展。那是后来的人又回到这一带讲他的故事。","memory"),
      ],
      actions:[
        sides("诸葛亮的遗愿","shu"),
        point("葬在汉中定军山","dingjun"),
        focus("顺着山势作坟","dingjun","stele","定军山 · 按遗命薄葬","遗命记于《诸葛亮传》","memory"),
        clear("裴注引《襄阳记》说"),
        callout("百姓就在节日到路边祭拜","《襄阳记》说百姓曾在道旁私祭。"),
        point("刘禅才下令在沔阳立庙","mianyang"),
        sides("今天的地图上"),
        focus("勉县有武侯祠和武侯墓","mianyang","house","勉县 · 武侯祠","定军山的武侯墓在汉水南面","memory"),
        clear("五丈原还有一座诸葛亮庙"),
        point("五丈原还有一座诸葛亮庙","shrine"),
        callout("庙里举办过书画展","今日寻迹：岐山五丈原诸葛亮庙。"),
      ],
      sources:[liang,temple,exhibit],
    },
    {
      ...frame,phase:"aftermath",regionalCamera:go("handoff",[103.2,29.3,118.0,39.6],[109.8,32.05,1.18]),
      eraLabel:"三国 · 260年",
      heading:"把视线转回洛阳，司马家已在魏廷掌权",
      when:"260年 · 魏甘露五年",area:"五丈原以东 · 洛阳",
      caption:"回到260年 · 曹髦与司马昭",sites:["wuzhang","luoyang"],
      opening:"从关中的战场向东，下一篇回到魏都洛阳。",
      spoken:[
        say("在渭水边，士卒要守营也要吃饭，居民既种地，也有人把军情报给魏军。关于那些种田、赶路、报信的人，往往只剩一句话。五丈原的故事，到这里收住。","memory"),
        say("离开今天的地图，拨回二百六十年，也就是沔阳立庙前三年。沿关中往东看洛阳。守过渭水的司马懿已经去世。他的儿子司马昭掌权，魏国的皇帝仍姓曹，叫曹髦。到了洛阳，要问的是，皇帝的命令还有谁会听。","question"),
      ],
      actions:[
        sides("在渭水边","shu","cao"),
        control("在渭水边","wuzhang","shu","五丈原 · 回看驻地"),
        route("沿关中往东看洛阳",["wuzhang","luoyang"],"视线东移 · 关中到洛阳","cao-support",null),
        control("沿关中往东看洛阳","luoyang","cao","洛阳 · 曹魏都城"),
        sides("他的儿子司马昭掌权","cao"),
        focus("叫曹髦","luoyang","official","下一篇 · 曹髦与司马昭","260年，视线从边境转回魏国朝廷","ink"),
      ],
      relatedStories:[link("emotion-sent-cao-mao","曹髦 · 出宫之前")],
      sources:[liang,caoMao],
    },
  ],{shortLabels:true});
}
