import {arrow,callout,episode,focus,link,original,place,point,say} from "./pre-qin-episode-tools.mjs";

export const chaoCuoId = "emotion-horizon-chao-cuo";
export const chaoCuoTitle = "晁错与七国之乱 · 杀了晁错，为什么还在打";

const gaozu = ["《史记·高祖本纪》","https://zh.wikisource.org/wiki/史記/卷008"];
const annals = ["《史记·孝景本纪》","https://zh.wikisource.org/wiki/史記/卷011"];
const chao = ["《史记·袁盎晁错列传》","https://zh.wikisource.org/wiki/史記/卷101"];
const han = ["《汉书·爰盎晁错传》","https://zh.wikisource.org/wiki/漢書/卷049"];
const wu = ["《史记·吴王濞列传》","https://zh.wikisource.org/wiki/史記/卷106"];
const zhou = ["《史记·绛侯周勃世家》","https://zh.wikisource.org/wiki/史記/卷057"];
const liang = ["《史记·梁孝王世家》","https://zh.wikisource.org/wiki/史記/卷058"];
const kingdom = ["《读史方舆纪要》卷二 · 汉初封国","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷二"];
const qifiefs = ["《古今图书集成》山东总部封建考 · 齐地诸国","https://www.shidianguji.com/book/GJTS06/chapter/1lpmiqq8fcqhm"];
const changyiSite = ["山东省文旅厅 · 昌邑故城址","https://whhly.shandong.gov.cn/module/download/downfile.jsp?classid=0&filename=084393c5b66043d6a2f338efdc526ca1.pdf#page=29"];
const siSite = ["淮安政协文史资料 · 泗口与七国之乱","https://zx.huaian.gov.cn/book/hyq2022.pdf#page=68"];
const suiyangSite = ["《商丘古城与通济渠史地关系研究》 · 汉睢阳","https://www.ecsponline.com/yz/B4EFD084359854B688EBAE8334FF50988000.pdf#page=20"];
const zhaoStudy = ["杨怡、刘鹏 · 七国之乱赵国战事研究","https://dept.hdc.edu.cn/u/cms/xb/201904/04165408xod7.pdf#page=19"];
const tuien = ["《史记·平津侯主父列传》","https://zh.wikisource.org/wiki/史記/卷112"];

const places = {
  changan:place("长安 · 今西安西北",[108.88,34.34],annals,"汉朝廷所在，以汉长安城一带定位。"),
  eastMarket:place("东市 · 长安城内约位",[108.90,34.32],han,"《汉书》记晁错在长安东市被杀。图中只取汉长安城范围，未标市址和车行街道。"),
  yingchuan:place("颍川郡 · 今河南禹州一带",[113.49,34.17],chao,"用颍川郡治一带指家乡方向，晁错父亲从哪一处聚落动身未详。","left"),
  xiapi:place("下邳 · 今江苏睢宁古邳一带",[117.906,34.131],kingdom,"承韩信篇。韩信封楚王时都下邳。"),
  pengcheng:place("彭城 · 今江苏徐州一带",[117.19,34.26],kingdom,"汉分韩信的旧楚后，刘交所领的楚都彭城。七国之乱时的楚王是刘戊。"),
  huainan:place("六县 · 今安徽六安一带",[116.50,31.74],kingdom,"英布当淮南王时的国都，图中标汉初封地的参照点。"),
  changsha:place("临湘 · 今湖南长沙一带",[112.98,28.19],kingdom,"西汉初年吴芮的受封之地，吴氏长沙国延续数世。","left"),
  guangling:place("广陵 · 今江苏扬州一带",[119.42,32.40],wu,"吴王刘濞在广陵起兵。用今扬州一带辨认方位。"),
  yuzhang:place("豫章 · 今江西南昌一带",[115.88,28.68],wu,"拟从吴国收回的两郡之一。此点取郡治方位，不画完整郡界。","left"),
  kuaiji:place("会稽 · 今江苏苏州一带",[120.62,31.30],wu,"汉初会稽郡治在吴县，以今苏州定位。拟收回的郡域远大于城址。"),
  suiyang:place("睢阳 · 今河南商丘古城一带",[115.65,34.39],suiyangSite,"梁都所在。吴楚攻梁，梁孝王守睢阳，多次求援。","left"),
  changyi:place("昌邑以南 · 今山东巨野南一带",[116.24,35.18],changyiSite,"由巨野南部昌邑故城定方位。史书写周亚夫营在昌邑南，具体营址未详。"),
  xingyang:place("荥阳 · 今河南郑州古荥一带",[113.53,34.88],zhou,"汉军在荥阳集结。图上不指具体营址。","left"),
  luoyang:place("洛阳 · 今河南洛阳东部",[112.65,34.72],wu,"《吴王濞列传》记周亚夫经过洛阳。"),
  huaiCross:place("淮河 · 吴军过淮方向",[118.46,33.41],wu,"《史记》记吴军过淮后并楚兵。此坐标用于指方向，未标具体渡口。"),
  sikou:place("泗口 · 今江苏淮安古清口一带",[118.95,33.62],siSite,"古泗水入淮处。用淮安一带定位被切断的补给通道，河道与行军细线未复原。"),
  dantu:place("丹徒 · 今江苏镇江一带",[119.50,32.13],zhou,"吴王兵败后逃到丹徒一带。吴王的逃亡细线与死处未详。"),
  handan:place("邯郸 · 今河北邯郸一带",[114.48,36.60],zhaoStudy,"赵王刘遂的国都，郦寄等围赵。","left"),
  linzi:place("临淄 · 今山东淄博临淄一带",[118.35,36.85],qifiefs,"齐王最初有约，后来没有发兵响应。齐都临淄反而被围，终由汉军解围。","left"),
  jinan:place("济南国 · 今济南章丘一带",[117.43,36.73],qifiefs,"以东平陵故城一带辨认济南国方位。","left"),
  zichuan:place("菑川国 · 今鲁中东部一带",[118.88,36.91],qifiefs,"西汉时分自齐国，都剧。图点用来读方位。"),
  jiaoxi:place("胶西国 · 今山东高密一带",[119.68,36.38],qifiefs,"胶西王刘卬的封国，都高密。"),
  jiaodong:place("胶东国 · 今山东半岛一带",[120.09,36.78],qifiefs,"胶东王刘雄渠的封国。用古即墨所在的半岛区域定位。"),
};
export {places as sevenKingdomPlaces};

function ref(name,coords,span,color="#9a805f",tone="court") {
  return {name,idleLabel:name,coords,span,color,tone,approximate:true};
}
const regions = {
  court:ref("汉廷",[109.15,34.73],[2.60,1.30],"#597b76"),
  hanXin:ref("楚 · 韩信",[118.18,33.94],[2.75,1.57],"#9a805f"),
  yingBu:ref("淮南 · 英布",[116.38,31.21],[3.08,1.65],"#9a805f"),
  wuRui:ref("长沙 · 吴氏",[112.72,27.84],[2.80,2.05]),
  liuJi:ref("楚 · 刘交",[116.96,34.52],[2.17,1.23],"#997352"),
  liuChang:ref("淮南 · 刘长",[116.32,31.25],[2.8,1.70],"#997352"),
  oldQi:ref("齐 · 刘肥",[118.66,37.19],[4.55,2.10],"#997352"),
  wu:ref("吴",[119.12,31.64],[2.66,1.72],"#b36546","wu"),
  chu:ref("楚",[117.08,34.48],[2.10,1.32],"#b36546","wu"),
  zhao:ref("赵",[114.65,37.21],[2.2,1.72],"#b36546","wu"),
  liang:ref("梁 · 守睢阳",[115.25,34.32],[1.98,1.43],"#527b71","yue"),
  qi:ref("齐 · 临淄",[118.18,37.04],[1.30,.96],"#527b71","yue"),
  jinan:ref("济南",[117.25,36.98],[1.35,.88],"#b36546","wu"),
  zichuan:ref("菑川",[118.95,37.27],[1.04,.82],"#b36546","wu"),
  jiaoxi:ref("胶西",[119.26,36.22],[1.19,.74],"#b36546","wu"),
  jiaodong:ref("胶东",[120.71,37.05],[1.63,.94],"#b36546","wu"),
  yuzhang:ref("豫章 · 削地",[115.12,28.30],[2.62,1.69],"#b36546","wu"),
  kuaiji:ref("会稽 · 削地",[120.47,30.40],[1.93,1.88],"#b36546","wu"),
  jiangdu:ref("江都 · 刘非",[119.13,32.14],[2.04,1.07],"#597b76"),
};
const backdrop = {map:"western-han-founded",segment:0,mapLayout:"kingdom-revolt"};
const broad = [105.2,25.9,123.3,41.0];
const central = [106.4,30.1,118.5,38.4];
const coast = [112.5,29.0,123.3,39.3];
const northCoast = [114.5,34.8,122.25,39.5];
const front = [110.8,31.15,121.05,38.30];
const rebels = ["wu","chu","zhao","jinan","zichuan","jiaoxi","jiaodong"];
const fronts = ["court","liang","qi",...rebels];

const camera = (id,bounds,start) => ({id:chaoCuoId+"-"+id,bounds,start});
const context = (ids,start) => ({
  contextMap:{replaceTerritories:false,territories:{},references:ids.map(id=>({place:id,...regions[id]}))},
  initialTerritories:start,
});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const lands = (cue,ids,highlight=ids) => ({type:"territory-context",cue,places:ids,highlight});
const tag = (cue,id,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,id,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,direction,tone,traveler,travelMs,until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,travelMs});

export function chaoCuoEpisode(quote) {
  return episode(places,[
    {
      phase:"opening",...backdrop,...context(["court","hanXin","yingBu","wuRui","liuJi","liuChang","oldQi","wu","liang"],["court","hanXin","yingBu","wuRui"]),
      regionalCamera:camera("fiefs",broad,[113.3,33.65,1.04]),
      heading:"韩信之后，皇帝为什么改用自家人守封国",
      when:"前202年至前154年 · 从汉初到景帝",area:"关中 · 楚 · 淮南 · 齐与吴",sites:["changan","xiapi","pengcheng","huainan","linzi","guangling"],
      opening:"以楚和淮南为例，看王号如何从开国功臣转到宗室。浅色区域只标封地大致方向。",
      caption:"前202年汉朝轮廓作底 · 后续封国以方位示意",
      spoken:[
        say("韩信篇结束时，开国功臣已经陆续失去兵权和王位。刘邦还需要诸侯替朝廷守地方，就把许多封国交给自己的兄弟、儿子和侄子。","context"),
        say("看东边。韩信做楚王时都下邳，他被降为侯后，旧楚分开，刘邦的弟弟刘交封楚王，都城改在彭城。再往南，淮南王英布败亡，刘邦的儿子刘长接掌淮南。"),
        say("这并非一夜之间换完。比如长沙的吴芮一家仍传了数代。齐王刘肥和吴王刘濞的封国都很大，管着很多城邑。刘肥是刘邦的儿子，刘濞是他的侄子。"),
        say("起初指望同姓诸侯屏护朝廷。到了景帝时，长安面对的问题却是，这些王也有地、有人，能够自己动员军队。","question"),
      ],
      actions:[
        point("开国功臣已经陆续失去","changan","xiapi"),
        tag("韩信做楚王时都下邳","xiapi","official","下邳 · 韩信旧封","开国时先封功臣为王","ink","异姓王","韩信在下邳"),
        lands("刘交封楚王",["court","liuJi","yingBu","wuRui"],["liuJi"]),
        point("都城改在彭城","pengcheng"),
        view("都城改在彭城","下邳在东，刘交的新楚以彭城为都。",[116.45,34.38,1.21]),
        tag("刘交封楚王","pengcheng","official","彭城 · 刘交封楚王","刘邦的弟弟受封旧楚的一部分","memory","刘姓楚王","刘交都彭城"),
        lands("刘长接掌淮南",["court","liuJi","liuChang","wuRui"],["liuChang"]),
        point("淮南王英布败亡","huainan"),
        view("刘长接掌淮南","由彭城往南看淮南，颜色变化表示封地换了王。",[115.65,31.97,1.12]),
        tag("刘长接掌淮南","huainan","official","淮南 · 王位由英布转到刘长","用原封国所在区域辨认","memory","淮南易王","英布之后是刘长"),
        point("长沙的吴芮","changsha"),
        lands("齐王刘肥和吴王刘濞",["court","liuJi","liuChang","wuRui","oldQi","wu","liang"],["oldQi","wu"]),
        point("齐王刘肥和吴王刘濞","linzi","guangling"),
        view("齐王刘肥和吴王刘濞","北边的齐、东南的吴都是大封国。齐地后来又分成几个王国。",[116.39,34.52,1.04]),
      ],
      sources:[gaozu,kingdom,wu],
    },
    {
      phase:"action",...backdrop,...context(["court","chu","zhao","wu","yuzhang","kuaiji"],["court","chu","zhao","wu"]),
      regionalCamera:camera("decree",broad,[113.5,33.65,1.13]),
      heading:"晁错说的削藩，到底削的是什么",
      when:"文帝后期至景帝三年 · 削藩",area:"颍川 · 长安 · 吴国两郡",sites:["yingchuan","changan","yuzhang","kuaiji"],
      opening:"先辨认晁错和他父亲的来处，再看削去吴国的豫章、会稽分别在哪里。",
      caption:"汉初总体轮廓作定位 · 仅标拟收回的郡域方位",
      spoken:[
        say("晁错是颍川人，早年辅佐还是太子的刘启。刘启即位成为景帝，晁错做了御史大夫，是朝廷的重臣。那时吴王能靠铸钱、煮盐使封国富足，朝廷担心他更难约束。","context"),
        say("晁错请朝廷从有罪过的诸侯王手里收回一部分土地，这就叫削藩。他认为拖得越久，起兵的祸患越大。赵被削河间，楚被削东海，景帝又要从吴王手里收回豫章和会稽。"),
        say("《史记》写，晁错的父亲从颍川赶来，劝儿子别和皇室亲族结怨。晁错担心朝廷，父亲担心一家人。劝不动，他后来服药自尽。"),
        say(quote.text,"quote"),
      ],
      actions:[
        point("晁错是颍川人","yingchuan"),
        point("晁错做了御史大夫","changan"),
        tag("晁错做了御史大夫","changan","official","长安 · 晁错辅佐景帝","早年为太子属官，后来主持削藩议","ink","晁错","议削诸侯"),
        point("靠铸钱、煮盐","guangling"),
        lands("收回一部分土地",["court","chu","zhao","wu"],["chu","zhao"]),
        tag("收回一部分土地","changan","letter","削藩 · 收回封国的一部分土地","不是一次撤掉所有诸侯王","memory","削藩","收回部分封地"),
        point("豫章和会稽","yuzhang","kuaiji"),
        lands("豫章和会稽",["court","chu","zhao","wu","yuzhang","kuaiji"],["yuzhang","kuaiji"]),
        view("豫章和会稽","豫章郡治在今南昌，会稽郡治在今苏州。图点只标两郡方位。",[117.34,30.51,1.02]),
        route("父亲从颍川赶来",["yingchuan","changan"],"晁错父亲向西 · 入长安劝说","envoy","person",3500),
        view("父亲从颍川赶来","从吴地拉回关中。父亲从颍川来，史书未写经过哪些驿站。",[111.15,34.35,1.01]),
        tag("父亲担心一家人","changan","person","晁错父亲 · 担心祸及家人","劝说没能改变晁错的主张","memory","父亲来劝","担心家门受祸"),
        original(quote),
      ],
      sources:[chao,han,wu],
    },
    {
      phase:"action",...backdrop,...context(fronts,["court","liang","qi"]),
      regionalCamera:camera("revolt",coast,[117.45,34.82,1.04]),
      heading:"七国起兵，哪些地方动了，哪些没有",
      when:"前154年正月 · 吴王刘濞起兵",area:"吴、楚、赵 · 齐地四国 · 临淄",sites:["guangling","pengcheng","handan","linzi"],
      opening:"从广陵看吴、楚，再认北边的赵和齐地四国。标的是封国与出兵方向。",
      caption:"七个起兵封国为朱色 · 梁、齐用青色",
      spoken:[
        say("前一百五十四年正月，削地的诏书到了。吴王刘濞从广陵起兵。楚王刘戊和北边邯郸的赵王刘遂也动了兵。","context"),
        say("再往东看今天的山东。当时刘肥的旧齐地已经分开，起兵的是济南、菑川、胶西和胶东四国。临淄还有个齐王，原先答应响应，后来没有出兵，反而被围。"),
        say("吴军向西过淮，和楚军会合，转攻梁国。梁都睢阳守在他们往西的路上。吴王在给诸侯的信里，用诛杀晁错作为起兵理由。","resolution"),
      ],
      actions:[
        lands("吴王刘濞从广陵起兵",["court","liang","qi","wu"],["wu"]),
        point("吴王刘濞从广陵起兵","guangling"),
        tag("吴王刘濞从广陵起兵","guangling","soldier","广陵 · 吴王先起兵","削吴两郡的诏书一到，吴国动兵","army","广陵起兵","吴王刘濞"),
        lands("楚王刘戊",["court","liang","qi","wu","chu","zhao"],["chu","zhao"]),
        point("楚王刘戊","pengcheng"),
        point("赵王刘遂","handan"),
        {type:"focus-clear",cue:"再往东看今天的山东"},
        view("再往东看今天的山东","拉近山东一带，区分起兵的四国和仍留在临淄的齐国。",[118.79,36.78,1.64]),
        lands("济南、菑川、胶西和胶东",fronts,["jinan","zichuan","jiaoxi","jiaodong"]),
        point("济南、菑川、胶西和胶东","jinan","zichuan","jiaoxi","jiaodong"),
        point("临淄还有个齐王","linzi"),
        {type:"route",cue:"反而被围",rings:["linzi"],radius:27,tone:"march",paths:[]},
        tag("反而被围","linzi","fort","临淄 · 齐国没有发兵","齐王曾约定响应，后来守城","geography","临淄被围","齐国未出兵"),
        {type:"focus-clear",cue:"吴军向西过淮"},
        view("吴军向西过淮","视线回到淮河两岸，吴楚的目标转向梁都。",[117.62,33.61,1.18]),
        route("吴军向西过淮",["guangling","huaiCross"],"吴军出广陵 · 过淮方向","march","column",3800,"转攻梁国"),
        route("转攻梁国",["huaiCross","suiyang"],"吴楚会兵西进 · 攻梁方向","march","column",4600),
        point("梁都睢阳","suiyang"),
        tag("用诛杀晁错作为起兵理由","suiyang","letter","吴楚军 · 打着诛晁错的旗号","战线此时在梁国","blocked","进攻梁国","举兵号召：诛晁错"),
      ],
      sources:[wu,annals,liang,qifiefs],
    },
    {
      phase:"action",...backdrop,regionalCamera:camera("execution",central,[110.40,34.63,1.15]),
      heading:"长安杀了晁错，吴王为什么还不收兵",
      when:"前154年 · 长安东市与梁地前线",area:"长安 → 梁国前线",sites:["changan","eastMarket","suiyang"],
      opening:"先看长安的决定，再随使者向东到梁地。东市以汉长安城范围约示。",
      caption:"东市确址不作落点 · 使者行程只示走向",
      spoken:[
        say("起兵的消息传到长安，景帝正在和晁错商量调兵、算军粮。曾做过吴国相的袁盎请晁错回避，单独建议景帝杀晁错、把削去的地还给诸侯，想换他们停兵。","context"),
        say("景帝准了。晁错毫不知情，穿着朝服被召上车，到了东市才被处死。《汉书》还保留了株连家属的奏章。后来究竟牵连了家里哪些人，传文没有逐人交代。"),
        say("等袁盎带诏书赶到梁地，吴楚已经在攻梁。吴王不肯接受诏书，还扣了袁盎。袁盎趁夜逃到梁军一边。长安杀了一个人，前线的兵还是没有退。","resolution"),
      ],
      actions:[
        point("起兵的消息传到长安","changan"),
        tag("袁盎请晁错回避","changan","official","长安 · 袁盎求见景帝","建议杀晁错、归还削地来换停兵","memory","袁盎进言","以杀晁错求解兵"),
        {type:"actor",place:"eastMarket",symbol:"official",cue:"穿着朝服被召上车",until:"到了东市才被处死"},
        point("到了东市才被处死","eastMarket"),
        tag("到了东市才被处死","eastMarket","official","长安东市 · 晁错被杀","本传记着朝服赴市，押行路程未详","loss","晁错被杀","景帝批准处置"),
        route("袁盎带诏书赶到梁地",["changan","suiyang"],"使者东行 · 到梁地前线","envoy","letter",5700),
        view("袁盎带诏书赶到梁地","向东到梁地。使者见吴王的营地未详；地图定位到梁都附近。",[114.57,34.52,1.18]),
        point("吴楚已经在攻梁","suiyang"),
        tag("吴王不肯接受诏书","suiyang","letter","梁境 · 吴王拒绝接诏","袁盎被扣后夜逃，吴楚继续攻梁","blocked","诏书未被接受","前线没有停兵"),
      ],
      sources:[chao,han,wu],
    },
    {
      phase:"action",...backdrop,...context(["liang","chu","wu"],["liang","chu","wu"]),
      regionalCamera:camera("supply",front,[115.55,34.59,1.17]),
      heading:"梁军守睢阳，周亚夫绕开正面去断粮",
      when:"前154年 · 梁都、昌邑与泗口",area:"荥阳 → 昌邑南 · 睢阳 · 泗口",sites:["luoyang","xingyang","changyi","suiyang","sikou"],
      opening:"守城与断粮分别落图。动线是已知节点或方向，营寨、渡口与运输线均未复原。",
      caption:"梁军守城用环线 · 粮道用可断虚线",
      spoken:[
        say("吴楚攻梁，景帝让周亚夫带兵向东。周亚夫过洛阳，到荥阳会军。梁孝王是景帝的弟弟，他守睢阳，让韩安国、张羽带兵抵御。","context"),
        say("梁国一再求救。周亚夫却把主力带到东北的昌邑以南，坚守营垒。《史记》说，景帝后来下令救梁，他也没有去。他改让韩颓当等率轻骑去截粮。"),
        say("看东南的淮泗交会处，粮食本来从后方送到吴楚前线。粮道被截断后，吴军多次想逼汉军交战，周亚夫仍不出营。前线有军队，后方粮食却送不上来。","resolution"),
      ],
      actions:[
        point("周亚夫过洛阳","luoyang"),
        route("周亚夫过洛阳",["luoyang","xingyang"],"汉军向东 · 荥阳会军","army","column",3200),
        point("到荥阳会军","xingyang"),
        point("他守睢阳","suiyang"),
        {type:"route",cue:"他守睢阳",paths:[],rings:["suiyang"],radius:32,tone:"march"},
        tag("韩安国、张羽带兵抵御","suiyang","fort","睢阳 · 梁军据城抵御","梁孝王守城，韩安国与张羽领军","geography","梁军守城","梁王向朝廷求援"),
        route("周亚夫却把主力带到",["xingyang","changyi"],"周亚夫转向东北 · 屯昌邑南","army","column",4400),
        point("昌邑以南","changyi"),
        tag("坚守营垒","changyi","soldier","昌邑南 · 周亚夫固守","梁国求援，周亚夫依旧坚壁不出","army","固守昌邑","避免正面决战"),
        route("韩颓当等率轻骑去截粮",["changyi","sikou"],"汉军轻骑向东南 · 截粮方向","army","rider",5200),
        view("看东南的淮泗交会处","镜头沿淮、泗交会处拉开。往前线运粮的线路只示大致方向。",[117.4,34.16,1.01]),
        point("看东南的淮泗交会处","sikou"),
        route("粮食本来从后方送到",["guangling","sikou","suiyang"],"吴楚补给方向 · 经淮泗向西","envoy","cargo",4800,"粮道被截断后"),
        {type:"break",cue:"粮道被截断后",paths:[["guangling","sikou","suiyang"]],fragment:true,tone:"cut",direction:"吴楚粮道被切断",compact:true},
        tag("粮道被截断后","sikou","grain","泗口一带 · 吴楚粮运受阻","断粮之后，吴军求战，汉军不应战","blocked","粮道断了","淮泗交会处"),
      ],
      sources:[wu,zhou,liang,changyiSite,siSite,suiyangSite],
    },
    {
      phase:"action",...backdrop,...context([...fronts,"jiangdu"],fronts),
      regionalCamera:camera("turn",front,[117.20,34.5,1.04]),
      heading:"吴楚退军，临淄解围，邯郸最后才下",
      when:"前154年战事 · 各线先后收束",area:"梁地 → 丹徒 · 临淄 · 邯郸",sites:["suiyang","dantu","linzi","handan"],
      opening:"分别看三处结局。吴楚主力退走后，北面邯郸还在打。",
      caption:"吴王逃向丹徒 · 齐赵两线分别收束",
      spoken:[
        say("吴军挨饿退走，周亚夫这才派精兵追击。吴楚主力败了，吴王丢下大军，逃到江南丹徒，后来被越人杀死。史书写到吴楚士卒投降，也写到梁军一直在守。","context"),
        say("山东那边，朝廷派栾布领兵解临淄之围，围城各军退回。再往北看邯郸，郦寄领兵围赵，赵比吴楚撑得久，朝廷后来攻下赵地。"),
        say("吴国的一部分旧地后来改封江都，齐地几个起兵的王国也被撤。朝廷继续重划封国，刘姓诸侯仍在，只是能掌握的地方和权力逐步收紧。","resolution"),
      ],
      actions:[
        point("吴军挨饿退走","suiyang"),
        route("逃到江南丹徒",["suiyang","dantu"],"吴王败走 · 丹徒方向","envoy","escort",4600),
        point("后来被越人杀死","dantu"),
        tag("后来被越人杀死","dantu","person","丹徒一带 · 吴王出逃后被杀","吴楚主力在先前已经溃败","loss","吴楚败退","吴王奔丹徒"),
        lands("吴楚主力败了",fronts.filter(id=>id!=="wu"&&id!=="chu"),["liang"]),
        point("解临淄之围","linzi"),
        view("解临淄之围","把视线转到山东，临淄解围后，围城的各国军队退走。",[118.25,36.74,1.25]),
        lands("围城各军退回",["court","liang","qi","zhao"],["qi"]),
        tag("围城各军退回","linzi","fort","临淄 · 齐都解围","栾布率汉军到齐地","geography","齐都解围","各国围兵退出"),
        point("再往北看邯郸","handan"),
        view("再往北看邯郸","邯郸另是一线。各传所纪用时有分歧，本图只标先后。",[114.85,36.91,1.16]),
        tag("郦寄领兵围赵","handan","soldier","邯郸 · 赵后平","赵线与吴楚主战场分开","army","邯郸仍被围","赵最后平定"),
        lands("旧地后来改封江都",["court","liang","qi","jiangdu"],["jiangdu"]),
        view("旧地后来改封江都","回看广陵一带，败后的吴部分旧地改封江都。",[117.01,34.33,1.02]),
        point("旧地后来改封江都","guangling"),
      ],
      sources:[wu,zhou,liang,annals,zhaoStudy],
    },
    {
      phase:"aftermath",...backdrop,...context(["court","liang","qi","jiangdu"],["court","liang","qi","jiangdu"]),
      regionalCamera:camera("aftermath",central,[111.10,34.38,1.05]),
      heading:"战事能平息，晁错等不到处分撤回",
      when:"景帝、武帝时期 · 战后与后续",area:"前线 → 长安 · 此后诸侯国",sites:["changan","suiyang"],
      opening:"从梁地拉回长安，最后交代邓公复命和往后封国权力的变化。",
      caption:"战后回看 · 诸侯国仍在，朝廷逐步收权",
      spoken:[
        say("在前线打过仗的邓公回到长安，景帝问他，吴楚听说晁错死了，有没有收兵。邓公说，诸侯拿诛晁错作名义，杀了晁错反而会让日后有话的人不敢说。","memory"),
        say("《汉书》写景帝听了长叹，说自己也后悔。晁错的处置已经不能撤回。梁孝王也因为求援没有得到周亚夫响应，从此与他有了嫌隙。"),
        say("到了汉武帝时，朝廷又准许诸侯王把封地分给不继王位的子弟。土地一块块分出去，封国渐小。晁错当年担心的问题，后来还得换办法接着解决。","resolution"),
        say("再回到七国刚刚平定的时候。梁王跟周亚夫结下的怨没过去。我们接着看，这位曾让皇帝慢行入营的将军，后来怎样进了廷尉的狱门。","question"),
      ],
      actions:[
        point("回到长安","changan"),
        tag("邓公说","changan","official","长安 · 邓公回朝复命","诛晁错是起兵名义，杀他未能止战","memory","邓公复命","愿进谏的人会闭口"),
        tag("说自己也后悔","changan","person","长安 · 景帝后悔","《汉书》载，景帝听后长叹","loss","景帝长叹","晁错已无可挽回"),
        point("梁孝王也因为","suiyang"),
        tag("从此与他有了嫌隙","suiyang","fort","梁地 · 守城与断粮各有代价","梁孝王与周亚夫从此不和","memory","战后嫌隙","梁王、周亚夫"),
        tag("封国渐小","changan","letter","武帝朝 · 允许诸侯分封子弟","封地分给不继王位的子弟，即推恩","memory","推恩","分封子弟，王国渐小"),
      ],
      relatedStories:[link("emotion-exp-zhou-yafu","周亚夫 · 从细柳营到狱中的结局")],
      sources:[han,zhou,annals,tuien],
    },
  ],{eraLabel:"西汉 · 汉景帝",shortLabels:true});
}
