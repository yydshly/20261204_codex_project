import {tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const chaiRongId = "emotion-horizon-chai-rong";
export const chaiRongTitle = "柴荣北进，守到哪里";

const chronicle = ["《资治通鉴》卷二九四 · 显德六年北征、留守与继位","https://zh.wikisource.org/zh-hans/資治通鑑/卷294"];
const oldHistory = ["《旧五代史》卷一一九 · 周世宗纪、北征与返京","https://zh.wikisource.org/zh-hans/舊五代史/卷119"];
const newHistory = ["《新五代史》卷十二 · 周世宗与恭帝本纪","https://zh.wikisource.org/zh-hans/新五代史/卷12"];
const songHistory = ["《宋史》卷一 · 赵匡胤、陈桥与北宋建立","https://zh.wikisource.org/wiki/宋史/卷001"];
const yanyun = ["故宫博物院 · 《考古学视野下的燕云十六州——以鄚州城为中心》","https://www.dpm.org.cn/journal/260173.html"];
const liaoHistory = ["《辽史》卷三七 · 后晋与辽接收燕云诸州","https://zh.wikisource.org/zh-hant/遼史/卷37"];
const canal = ["北京市文物局《北京文博文丛》 · 古代北京东南漕渠与北征水路","https://wwj.beijing.gov.cn/bjww/resource/cms/article/bjww_362762/10831112/2020072009064471747.pdf#page=79"];
const cangzhou = ["复旦大学历史地理信息系统 · 五代沧州治清池","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_44924"];
const xiong = ["中国雄安 · 瓦桥关与雄州的沿革","https://www.xiongan.gov.cn/2019-01/17/c_1210040515.htm"];
const ba = ["永清县人民政府 · 益津关、瓦桥关及淤口地望","https://www.yongqing.gov.cn/zoujinyongqing/lishiwenhua/2018-01-03/148.html"];
const mao = ["中国雄安 · 鄚州镇在雄县与任丘之间","https://www.xiongan.gov.cn/2018-07/24/c_129919934.htm"];
const ying = ["复旦大学历史地理信息系统 · 河间县与瀛州治所","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_88003"];
const bin = ["山东地情档案《滨州市志》 · 后周置滨州","https://shandong-chorography.org/database/cd1/section/1/article/9/"];
const di = ["山东地情档案《惠民县志》 · 五代棣州旧治","https://shandong-chorography.org/database/cd2/section/1/article/369/"];
const previous = ["敦煌研究院数字藏经洞 · 959年女人社规约 S.527","https://cave17.e-dunhuang.com/item/GBR.BL.S@527@WX.Chs.html"];
const next = "emotion-sent-li-yu";
const shortHandoff = "emotion-v4-li-yu";
const quote = {text:"民吾子也，安有子倒悬而父不为之解哉！",by:"《资治通鉴》卷二九四载柴荣论贷米"};

const loc = (name,coords,source,description,side) =>
  ({...place(name,coords,source,description,side),mapName:name.split(" · ",1)[0]});
const places = {
  shazhou:loc("沙州 · 今敦煌",[94.66,40.14],previous,"上一站的故事所在地。向开封的移动是导览换场。","left"),
  bian:loc("开封 · 大梁，后周都城",[114.35,34.80],chronicle,"《通鉴》写柴荣从大梁出发，后来还京。图点取开封城区。","left"),
  you:loc("幽州 · 辽南京，今北京一带",[116.35,39.87],yanyun,"辽的南部重镇。周军议取而未到。图点按辽南京所在城区约位。","left"),
  yun:loc("云州 · 今山西大同一带",[113.30,40.08],liaoHistory,"燕云的西部重镇。柴荣这次北征走的是东面沧州一路。","left"),
  taiyuan:loc("太原 · 北汉都城",[112.45,37.71],chronicle,"北汉刘氏据河东，与辽有军事联系。标在晋阳古城一带。","left"),
  huainan:loc("淮南 · 江淮之间",[117.05,32.65],chronicle,"南唐此前交出江北州郡。此时《通鉴》记淮南饥、后周贷米。图点为区域。","left"),
  cang:loc("沧州 · 州治在清池",[117.024,38.209],cangzhou,"今河北沧县旧州镇一带。五代州治在现代沧州市中心东南。","right"),
  qian:loc("乾宁军 · 辽称宁州",[116.98,38.55],canal,"今青县、兴济一带，标区域。王洪在这里交城。","left"),
  duliu:loc("独流口 · 古河口约位",[116.94,38.93],canal,"据沧州到益津关的大致水路标方向，古河道与今日水道有变化。","right"),
  yijin:loc("益津关 · 今河北霸州一带",[116.40,39.11],ba,"终廷晖举城降周。后周在这一关设霸州，图取今霸州城区一带。","right"),
  waqiao:loc("瓦桥关 · 今河北雄县一带",[116.107,38.990],xiong,"赵匡胤先到，姚内斌以关归附。后周在这一关设雄州。","left"),
  mo:loc("莫州 · 今任丘鄚州镇一带",[116.035,38.82],mao,"刘楚信以州归附。按鄚州镇及古城一带标示。","left"),
  ying:loc("瀛州 · 今河北河间一带",[116.086,38.436],ying,"高彦晖以州归附。图点取河间古县治一带。","left"),
  guan:loc("固安 · 先锋所向",[116.30,39.44],chronicle,"《通鉴》载刘重进先发据固安。柴荣所到安阳水桥址不详。","right"),
  bin:loc("滨州 · 今山东滨州一带",[118.02,37.46],bin,"后周发滨州、棣州丁夫筑霸州城。图点标古州所在区域。","right"),
  di:loc("棣州 · 今山东惠民东南一带",[117.64,37.36],di,"后周发棣州丁夫，五代州治按厌次一带约位。","left"),
  jinling:loc("金陵 · 南唐都城，今南京",[118.79,32.04],newHistory,"后周亡后，南唐仍在。接下来从这座城讲李煜。","right"),
};

const continental = [89,26,123,48];
const north = [109,31,121,43];
const passes = [114.9,37.9,118.2,40.15];
const buildRegion = [114.8,36.72,119,39.9];
const northView = [114.79,37.5,1.04];
const passView = [116.41,38.89,1.15];
const base = {
  map:"song-before",mapLayout:"chai-rong",caseContext:"后周北进 · 关南与开封",
  physical_map:true,prioritizeCityLabels:true,
  characterArt:{...tangCharacterArt,caption:"晚唐五代人物服饰示意"},
};
const polity = (place,name,coords,id,color) =>
  ({place,name,coords,idleLabel:name,shape:{year:960,id},color});
const courts = [
  polity("zhou","后周",[114.1,35.55],"Later Zhou","#a05038"),
  polity("liao","辽",[115.5,41.0],"Liao Dynasty","#416985"),
  polity("han","北汉",[112.4,37.5],"Northern Han","#67527a"),
  polity("nt","南唐",[117.9,30.9],"Southern Tang","#686944"),
];
const ribbon = (place,name,coords,color) => ({place,name,coords,idleLabel:name,pointOnly:true,color});
const front = [ribbon("zhou","后周",[115.31,38.04],"#a05038"),
  ribbon("liao","辽",[116.2,39.79],"#416985")];
const camera = (part,bounds,start,locatorOverview,references=[],options={}) => ({
  regionalCamera:{id:chaiRongId+"-"+part,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},region:bounds,references,locatorOverview,...options},
});
const close = (part,view=passView) => camera(part,passes,view,"河北中部 · 关南与幽州",front);
const look = (cue,view,text) => ({...callout(cue,text),view});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,slot="current-figure") =>
  ({...character(cue,site,name,role,detail),slot});
const travel = (cue,sites,label,tone,traveler,until) =>
  ({...arrow(cue,sites,label,tone,traveler,until),compact:true,priorityLabel:true,travelMs:4200});
const context = (cue,...places) => ({type:"orientation",cue,places});
const stage = (title,steps) => ({kind:"northern-campaign",title,steps,topFirst:true,minWidth:208});
const step = (name,symbol,role) => ({name,symbol,role});
const tick = (cue,step,note) => ({type:"story-strip",cue,step,note});
const ring = (cue,site) => ({type:"route",cue,rings:[site],tone:"envoy"});

export function chaiRongEpisode() {
  return episode(places,[
    {
      ...base,...camera("from-shazhou",continental,[105.6,37.35,1.07],"敦煌 → 开封 · 中原至燕云",courts,{principal:"zhou"}),
      phase:"opening",when:"959年 · 后周显德六年",area:"敦煌 → 开封、太原与幽州",
      heading:"从沙州回到开封，北面的幽州在辽手里",
      opening:"从敦煌向东看到开封，再认清太原与幽州。大范围色块取960年近邻年例，关南各城以逐幕标记为准。",
      caption:"大势参照960年例 · 关城归属以本幕城标为准",
      sites:["shazhou","bian","taiyuan","you","yun"],
      spoken:[
        say("上一站在沙州，我们读了女人社的规约。还是九五九年，地图向东拉回开封，当时也叫大梁。这里是后周的都城，皇帝是柴荣，也就是周世宗。","context"),
        say("从开封往西北，太原是北汉的都城，北汉同辽有军事联系。再往北看，幽州在今天北京一带，是辽的南方都城。二十多年前，后晋的石敬瑭借契丹出兵，答应交出幽州、云州等州，也就是常说的燕云十六州。辽是契丹建立的政权。柴荣面对的，就是辽守着幽州和它南面的州关。","resolution"),
      ],
      actions:[
        pin(null,"shazhou","neutral","沙州 · 上一站"),
        look("向东拉回开封",[111,36.6,1.45],"向东 · 从河西回到中原，地图换场"),
        pin("这里是后周的都城","bian","zhou","开封 · 后周都城"),
        person("皇帝是柴荣","bian","柴荣","official","后周皇帝 · 周世宗"),
        context("后周的都城","zhou"),
        pin("太原是北汉的都城","taiyuan","han","太原 · 北汉都城"),
        context("北汉同辽有军事联系","han"),
        look("再往北看",[114.1,38.7,1.72],"从开封北望 · 太原在西，幽州在东北"),
        pin("幽州在今天北京一带","you","liao","幽州 · 辽南京"),
        context("是辽的南方都城","liao"),
        pin("云州等州","yun","liao","云州 · 今大同"),
      ],
      sources:[previous,chronicle,liaoHistory,yanyun],
    },
    {
      ...base,...camera("the-decision",north,northView,"开封 · 江淮 · 沧州",courts,{principal:"zhou"}),
      phase:"action",when:"959年 · 春，柴荣决定亲征",area:"淮南 → 开封 → 沧州",
      heading:"南面刚停兵，柴荣把兵调往北边",
      opening:"后周已从南唐取得江北州郡。北征前，柴荣借米救济淮南饥民，又从开封安排留守。",
      caption:"大势参照960年例 · 北上路线取大致走向",
      sites:["huainan","bian","cang"],quote,
      spoken:[
        say("前一年，南唐交出了长江以北的州郡。到九五九年，淮南还有饥荒。柴荣让官府借米给百姓，有人担心收不回来，史书留下他的一句回答。","context"),
        say(quote.text,"quote"),
        say("到了春天，柴荣下诏，说北方边地还没有收回。他让吴廷祚留守开封，自己带兵北上沧州。此前，韩通已奉命率水陆军先行。","resolution"),
      ],
      actions:[
        pin(null,"bian","zhou","开封 · 后周都城"),
        pin("淮南还有饥荒","huainan","zhou","淮南 · 官府出米借给百姓"),
        original(quote,"到了春天"),
        person("让吴廷祚留守开封","bian","吴廷祚","official","代管开封"),
        pin("北上沧州","cang","zhou","沧州 · 州治在清池"),
        look("北上沧州",[115.67,36.6,1.15],"北上 · 开封 → 沧州，转入河北东部水网"),
        travel("北上沧州",["bian","cang"],"向东北 · 开封赴沧州","army","column"),
        person("韩通已奉命","cang","韩通","general","带水陆军先行"),
      ],sources:[chronicle,oldHistory,cangzhou],
    },
    {
      ...base,...close("water",[116.85,38.61,1.12]),
      phase:"action",when:"959年 · 农历四月",area:"沧州 → 乾宁军 → 独流口 → 益津关",
      heading:"韩通修水道，赵匡胤率船队北上后向西",
      opening:"水路看箭头转向。古河道、河口仅示走向，不按今天的水线描航道。",
      caption:"古水道约位 · 船行方向示意",
      sites:["cang","qian","duliu","yijin"],
      storyStrip:stage("船队经过哪些地方",[step("沧州","house"),step("乾宁军","fort"),step("独流口","water"),step("益津关","pass")]),
      spoken:[
        say("韩通从沧州出发，沿水道修堤、打通河口。柴荣随后到了乾宁军，辽叫这里宁州。宁州刺史王洪交出了城。","context"),
        say("柴荣让韩通统陆军，赵匡胤领水军。柴荣也乘船，从乾宁军沿河向北。到独流口后，船又转向西，逆水到益津关。守关的终廷晖把关城交给了后周。","resolution"),
      ],
      actions:[
        pin(null,"cang","zhou","沧州 · 清池一带"),
        pin(null,"qian","liao","乾宁军 · 辽称宁州"),
        tick("沿水道修堤",0,"韩通先疏水道、补坏堤。"),
        travel("沿水道修堤",["cang","qian"],"向北 · 沧州到乾宁军","envoy","transport","统陆军"),
        pin("王洪交出了城","qian","zhou","乾宁军 · 王洪归附"),
        person("宁州刺史王洪","qian","王洪","official","辽宁州刺史"),
        tick("王洪交出了城",1,"宁州刺史王洪以城归后周。"),
        person("赵匡胤领水军","qian","赵匡胤","general","后周水军主将"),
        pin("沿河向北","duliu","neutral","独流口 · 古河口约位"),
        travel("沿河向北",["qian","duliu"],"先向北 · 船队顺流到独流口","envoy","transport","又转向西"),
        tick("到独流口后",2,"在这里换方向，接着溯流向西。"),
        pin("又转向西","yijin","liao","益津关 · 辽守关"),
        look("又转向西",[116.64,38.98,1.18],"向西溯水 · 从独流口驶到益津关"),
        travel("又转向西",["duliu","yijin"],"向西 · 溯水","envoy","transport"),
        tick("到益津关",3,"守将终廷晖随后以关城归后周。"),
        person("守关的终廷晖","yijin","终廷晖","general","辽益津关守将"),
        pin("交给了后周","yijin","zhou","益津关 · 归后周"),
      ],sources:[chronicle,oldHistory,canal,ba],
    },
    {
      ...base,...close("the-gates",[116.28,39.09,1.14]),
      phase:"action",when:"959年 · 四月末至五月初",area:"益津关 · 瓦桥关 · 莫州 · 瀛州",
      heading:"舍船走陆路，瓦桥关和瀛、莫两州相继交接",
      opening:"先认两关，再找莫州与瀛州。朱色表示已归后周，蓝色表示仍由辽守；连线只绘有记载的行军段。",
      caption:"朱色归后周 · 蓝色仍在辽 · 州治约位",
      sites:["yijin","waqiao","mo","ying"],
      storyStrip:stage("从守将到州官，谁交出了城",[step("益津关","pass"),step("瓦桥关","fort"),step("莫州","house"),step("瀛州","house")]),
      spoken:[
        say("过了益津关，往西的水道越来越窄，大船过不去，柴荣舍船上岸，带着随行的人走陆路。赵匡胤先到瓦桥关。守将姚内斌带着关城归附，柴荣随后入关。","context"),
        say("再往南是莫州，今天的鄚州镇一带，刺史刘楚信交了城。更南面的瀛州在今天河间一带，刺史高彦晖随后归附。史书留下了守将和州官的姓名，各城普通守卒怎么决定、后来去了哪里，没细说。","resolution"),
      ],
      actions:[
        pin(null,"yijin","zhou","益津关 · 已归后周"),
        pin(null,"waqiao","liao","瓦桥关 · 辽守关"),
        tick("往西的水道",0,"前方水路变窄，大船停下。"),
        callout("舍船上岸","向西改走陆路 · 益津关 → 瓦桥关"),
        travel("舍船上岸",["yijin","waqiao"],"向西 · 登岸","army","column","再往南是莫州"),
        person("守将姚内斌","waqiao","姚内斌","general","辽瓦桥关守将"),
        pin("关城归附","waqiao","zhou","瓦桥关 · 归后周"),
        tick("关城归附",1,"瓦桥关 · 守将姚内斌以关归附。"),
        look("再往南是莫州",passView,"由北往南 · 分别认清莫州与瀛州"),
        pin("再往南是莫州","mo","liao","莫州 · 辽守州"),
        person("刺史刘楚信","mo","刘楚信","official","辽莫州刺史"),
        pin("刘楚信交了城","mo","zhou","莫州 · 归后周"),
        tick("刘楚信交了城",2,"莫州 · 刺史刘楚信以州归附。"),
        pin("更南面的瀛州","ying","liao","瀛州 · 辽守州"),
        person("刺史高彦晖","ying","高彦晖","official","辽瀛州刺史"),
        pin("高彦晖随后归附","ying","zhou","瀛州 · 归后周"),
        tick("高彦晖随后归附",3,"瀛州 · 刺史高彦晖以州归附。"),
      ],sources:[chronicle,oldHistory,xiong,mao,ying],
    },
    {
      ...base,...close("where-the-advance-stopped",[116.24,39.38,1.05]),
      phase:"action",when:"959年 · 农历五月，北进叫停",area:"瓦桥关 · 固安方向 · 幽州",
      heading:"先锋向固安，幽州仍在前面",
      opening:"看北进箭头停在哪里。史书提到安阳水，桥址未有可核坐标。",
      caption:"军路仅示方向 · 幽州未到",
      sites:["waqiao","guan","you"],
      spoken:[
        say("关南几处州关到手，柴荣问诸将还能不能再取幽州。将领们说，离京已经四十二天，眼下接收关南已有收获，辽的骑兵还集在幽州以北，再往里走有风险。","context"),
        say("柴荣仍命先锋刘重进先往固安。他自己到了史书说的安阳水，下令造桥，天黑回宿瓦桥关。当夜柴荣病了，北进停下。周军没有到幽州，幽州仍归辽。","resolution"),
      ],
      actions:[
        pin(null,"waqiao","zhou","瓦桥关 · 后周"),
        pin(null,"you","liao","幽州 · 辽南京"),
        focus("还能不能再取幽州","you","fort","幽州 · 后周尚未到达","诸将说辽骑兵仍集于幽州以北"),
        {type:"focus-clear",cue:"先往固安"},
        pin("先往固安","guan","neutral","固安 · 先锋所向"),
        travel("先往固安",["waqiao","guan"],"向北 · 先锋往固安","army","column","回宿瓦桥关"),
        person("先锋刘重进","guan","刘重进","general","奉命先往固安"),
        look("回宿瓦桥关",[116.17,39.23,1.26],"回到瓦桥关 · 能确认的是柴荣当夜不适"),
        person("当夜柴荣病了","waqiao","柴荣","official","当夜不适 · 北进停止"),
        ring("北进停下","waqiao"),
        focus("周军没有到幽州","you","pass","北进停止 · 未到幽州","幽州仍由辽控制"),
      ],sources:[chronicle,oldHistory,yanyun],
    },
    {
      ...base,...camera("garrison-and-work",buildRegion,[116.73,38.61,1],"河北关城与山东滨棣",front),
      phase:"aftermath",when:"959年 · 停止北进后，新设两州",area:"雄州 · 霸州 · 滨州与棣州",
      heading:"哪两座城留下守军，谁被征来筑城",
      opening:"守将就地留驻，筑城民夫从山东一带征来。用两种方向提示区分。",
      caption:"新驻防点 · 筑城民夫走向示意",
      sites:["waqiao","yijin","bin","di"],
      storyStrip:stage("两关改州以后",[step("雄州","fort"),step("霸州","fort"),step("筑城","hammer")]),
      spoken:[
        say("不再向北打，已经接手的关城还得守。瓦桥关改作雄州，陈思让带本部士兵留下。益津关改作霸州，韩令坤领他的部兵驻在那里。两个州还各管了从周边划来的县。","context"),
        say("霸州要筑城，朝廷从滨州和棣州征来数千民夫，叫韩通督工。地图从今山东北部指回霸州，走向可以看清，沿路在哪歇脚、哪些人被征，史书没有记明。","resolution"),
      ],
      actions:[
        pin(null,"waqiao","zhou","瓦桥关 · 后周"),
        pin(null,"yijin","zhou","益津关 · 后周"),
        pin("改作雄州","waqiao","zhou","雄州 · 旧瓦桥关"),
        person("陈思让带本部士兵","waqiao","陈思让","general","率本部兵守雄州","xiong-guard"),
        ring("陈思让带本部士兵","waqiao"),
        tick("改作雄州",0,"陈思让率本部士兵驻雄州。"),
        pin("改作霸州","yijin","zhou","霸州 · 旧益津关"),
        person("韩令坤领他的部兵","yijin","韩令坤","general","率本部兵守霸州","ba-guard"),
        ring("韩令坤领他的部兵","yijin"),
        tick("改作霸州",1,"韩令坤率本部士兵驻霸州。"),
        pin("从滨州和棣州","bin","neutral","滨州 · 征调民夫"),
        pin("从滨州和棣州","di","neutral","棣州 · 征调民夫"),
        travel("征来数千民夫",["bin","yijin"],"向西北 · 滨、棣民夫赴霸州","envoy","party"),
        {type:"route",cue:"征来数千民夫",paths:[["di","yijin"]],approximate:true,arrow:true,tone:"envoy"},
        person("叫韩通督工","yijin","韩通","general","督筑霸州城","ba-guard"),
        tick("叫韩通督工",2,"滨、棣数千民夫筑城，韩通督工。"),
      ],sources:[chronicle,xiong,ba,bin,di],
    },
    {
      ...base,...camera("return-to-kaifeng",north,[115.05,37.53,1.09],"雄州 → 开封",courts,{principal:"zhou"}),
      phase:"aftermath",when:"959年 · 五月返京，六月继位",area:"雄州 → 开封",
      heading:"守军留在关南，开封由柴宗训接位",
      opening:"先看人马折回开封，再看宫中的交接。史书所称七岁依当时记龄。",
      caption:"南还路线示意 · 柴荣返京后病逝",
      sites:["waqiao","bian"],
      storyStrip:stage("从北征到朝廷交接",[step("南还","pass"),step("范质受托","letter","official"),step("柴宗训继位","official","child")]),
      spoken:[
        say("陈思让、韩令坤留兵守新州。柴荣从雄州南还，到了开封。到农历六月病势转重，他把宰相范质等人召进宫，交代身后的事。当日，柴荣在开封去世。","context"),
        say("次日朝廷宣读遗诏，梁王柴宗训继位，就是后周恭帝。史书记他那年七岁。新接收的关城还有守军，开封的朝政却已经交到幼主与辅臣手中。","memory"),
      ],
      actions:[
        pin(null,"waqiao","zhou","雄州 · 留兵守关"),
        travel("从雄州南还",["waqiao","bian"],"向南 · 柴荣由雄州回开封","return","column","宰相范质"),
        pin("到了开封","bian","zhou","开封 · 柴荣返京"),
        look("到了开封",[114.50,35.16,2.15],"南回开封 · 柴荣返京后病情转重"),
        tick("从雄州南还",0,"北面仍有守军，柴荣回京。"),
        person("宰相范质","bian","范质","official","宰相 · 受托顾命"),
        tick("宰相范质",1,"范质等入宫听取身后安排。"),
        pin("柴荣在开封去世","bian","zhou","开封 · 柴荣病逝"),
        look("梁王柴宗训继位",[114.53,35.18,2.25],"开封 · 次日宣遗诏，柴宗训接位"),
        person("梁王柴宗训继位","bian","柴宗训","child","后周恭帝 · 史载七岁"),
        tick("梁王柴宗训继位",2,"宣遗诏，柴宗训接位。"),
      ],sources:[chronicle,oldHistory,newHistory],
    },
    {
      ...base,...camera("toward-jinling",north,[114.62,35.28,1.18],"开封 → 金陵",[
        {...courts[0],periodLabel:"北宋"},...courts.slice(1),
      ],{principal:"zhou"}),
      phase:"aftermath",when:"960年 · 后周之后，北宋立国",area:"开封 → 金陵",
      heading:"同一座开封换了朝廷，下一站看金陵",
      opening:"开封由后周转入北宋。往南拉到南唐都城金陵，为李煜篇定位。",
      caption:"960年近邻年例 · 开封宋立，南唐仍在",
      sites:["bian","you","jinling"],
      spoken:[
        say("柴宗训继位不到一年，带过这次水军的赵匡胤在陈桥兵变后建立北宋，仍以开封为都。宋接过后周留下的州关，北方的幽州仍在辽手里。","memory"),
        say("现在顺着地图向东南，看长江边的金陵。这里仍是南唐的都城。等北宋军队打到城下，国主李煜又会怎样过江？下一篇接着讲。","resolution"),
      ],
      actions:[
        pin(null,"bian","zhou","开封 · 后周都城"),
        person("赵匡胤在陈桥兵变后","bian","赵匡胤","general","陈桥兵变后建立北宋"),
        {type:"territory-context",cue:"建立北宋",places:["zhou","liao","han","nt"],highlight:["zhou"]},
        pin("仍以开封为都","bian","song","开封 · 北宋都城"),
        pin("幽州仍在辽手里","you","liao","幽州 · 仍归辽"),
        look("向东南",[116.36,33.76,1.14],"向东南 · 长江边的金陵，下一站是南唐"),
        pin("长江边的金陵","jinling","nt","金陵 · 南唐都城"),
      ],listenNext:shortHandoff,optionalFollowup:next,
      relatedStories:[link(shortHandoff,"金陵城失守以后"),{id:next,label:"细看 · 金陵围城与出降"}],
      sources:[newHistory,songHistory,liaoHistory],
    },
  ],{eraLabel:"五代 · 后周与辽",shortLabels:true});
}
