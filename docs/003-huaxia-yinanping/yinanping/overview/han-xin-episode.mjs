import {arrow,callout,episode,focus,link,original,place,point,say} from "./pre-qin-episode-tools.mjs";

export const hanXinId = "emotion-v4-han-xin";
export const hanXinTitle = "韩信 · 从赵齐战场到长乐宫";

const biography = ["《史记·淮阴侯列传》","https://zh.wikisource.org/wiki/史記/卷092"];
const annals = ["《史记·高祖本纪》","https://zh.wikisource.org/wiki/史記/卷008"];
const han = ["《汉书·韩彭英卢吴传》","https://zh.wikisource.org/wiki/漢書/卷034"];
const kingdoms = ["《读史方舆纪要》卷二 · 汉初封国与都城","https://zh.wikisource.org/zh-hans/讀史方輿紀要/卷二"];
const pass = ["井陉县人民政府 · 井陉古道和背水之战","https://www.sjzjx.gov.cn/columns/067efea9-8a2f-41fd-8a46-863cb7b5bf4b/202002/13/1c0c8a8d-3e93-49d2-9152-ad53e18b5f6b.html"];
const qiHistory = ["淮安政协文史网 · 《韩信征齐》","https://zx.huaian.gov.cn/col/14066_664815/art/m/17329824/1734420425996GaHOOXMU.html"];
const xiapiSite = ["南京博物院 · 2021年下邳故城遗址发掘","https://www.njmuseum.org.cn/files/nb/news/files/2022/01/28/98950c9ed92f34dcc7e9a0fb0a821f67.pdf#page=90"];
const inquiry = ["徐业龙 · 《韩信的军功战绩及其“谋反”冤案评析》","https://html.rhhz.net/WNSFXYXB/html/a771d7c2-0c41-4dc8-8aec-690fa64dedfb.htm"];

const places = {
  luoyang:place("洛阳 · 今河南洛阳东部",[112.65,34.72],annals,"汉初一度在洛阳。此处也用来接田横篇。","left"),
  changan:place("长安 · 今西安西北",[108.88,34.34],annals,"汉朝廷后来定都关中长安。"),
  yan:place("燕都蓟 · 今北京城区一带",[116.38,39.89],kingdoms,"汉初燕王臧荼的都城。图标取今城区约位。","left"),
  zhao:place("赵都襄国 · 今河北邢台一带",[114.50,37.07],kingdoms,"汉初赵王张敖承张耳的封国，国都襄国。","left"),
  dingtao:place("梁都定陶 · 今山东菏泽定陶",[115.56,35.07],annals,"彭越建都之处。据《高祖本纪》，刘邦也在定陶夺取韩信的军队。"),
  yangdi:place("韩都阳翟 · 今河南禹州一带",[113.49,34.17],kingdoms,"韩王信的国都。韩王信与本篇的淮阴韩信是两个人。","left"),
  liu:place("六县 · 今安徽六安一带",[116.50,31.74],kingdoms,"英布在汉初为淮南王，都六。"),
  linxiang:place("临湘 · 今湖南长沙一带",[112.98,28.19],kingdoms,"汉初长沙王吴芮的国都。","left"),
  nanyue:place("番禺 · 今广东广州一带",[113.26,23.13],annals,"汉初南越所在方向，沿用疆域导览的番禺地标。"),
  xiapi:place("下邳 · 今江苏睢宁古邳一带",[117.906,34.131],xiapiSite,"楚王韩信的都城取古邳镇附近故城区域，未标西汉城墙。"),
  huaiyin:place("淮阴 · 今江苏淮安一带",[119.01,33.57],biography,"韩信故乡，降爵后侯号也用此地名。案发于关中。"),
  taihang:place("太行山 · 井陉道西段方向",[113.56,38.03],pass,"山道来向的示意点，不是汉军的营址。"),
  jingxing:place("井陉 · 今河北井陉一带",[114.14,38.04],pass,"以今井陉古道一带标井陉之战，未复原营垒与河岸阵位。","left"),
  lixia:place("历下 · 今山东济南一带",[117.06,36.67],qiHistory,"齐军遇袭地域。今市域用于定位，古营地未详。","left"),
  linzi:place("临淄 · 齐都故城一带",[118.35,36.85],qiHistory,"韩信袭历下后进临淄。后来刘邦封刘肥为齐王，都临淄。"),
  weiRiver:place("潍水 · 今山东高密以西一带",[119.53,36.39],qiHistory,"战事取高密以西的潍水河段约位。古河槽和交战点未复原。"),
  chen:place("陈县 · 今河南周口淮阳一带",[114.89,33.73],annals,"刘邦借称游云梦召诸侯在陈会见。按陈县一带定位。"),
  pengcheng:place("彭城 · 今江苏徐州一带",[117.19,34.26],kingdoms,"韩信降爵后，刘交所领的楚国都彭城。"),
  wu:place("吴县 · 今江苏苏州一带",[120.62,31.30],kingdoms,"韩信降爵后，刘贾所领的荆国都吴。"),
  dai:place("代地 · 今晋北及周边一带",[113.20,39.6],annals,"陈豨起兵的区域。图示范围，不落具体营地。"),
  handan:place("邯郸 · 今河北邯郸一带",[114.48,36.60],annals,"《高祖本纪》记刘邦出兵时到邯郸。途中各驿未详。"),
  palace:place("长乐宫 · 汉长安城遗址一带",[108.896,34.315],biography,"取长乐宫遗址区域约位。史书写钟室，钟室确址未明。"),
};

const country = {
  court:ref("汉 · 朝廷",[108.74,34.86],[2.5,1.5],"#875c47","court"),
  yan:ref("燕",[116.87,40.40],[2.95,1.75],"#687f83","court"),
  zhao:ref("赵",[114.83,37.58],[2.1,2.05],"#8e785c","court"),
  liang:ref("梁",[115.37,35.12],[2.0,1.10],"#a78a58","court"),
  han:ref("韩",[113.47,33.95],[1.75,1.02],"#91806f","court"),
  huainan:ref("淮南",[116.27,31.17],[2.7,1.65],"#657e79","court"),
  changsha:ref("长沙",[112.74,27.93],[2.6,2.10],"#798862","court"),
  chu:ref("楚",[118.10,33.50],[2.50,1.75],"#ae5b38","wu"),
  qi:ref("齐 · 田氏",[118.00,36.34],[3.35,1.70],"#798862","court"),
  zhaoHan:ref("赵 · 归汉",[114.83,37.58],[2.1,2.05],"#ae5b38","wu"),
  qiHan:ref("齐 · 归汉",[118.00,36.34],[3.35,1.70],"#ae5b38","wu"),
  chuLiu:ref("楚 · 刘交",[117.17,34.49],[2.15,1.27],"#93735b","court"),
  jing:ref("荆 · 刘贾",[119.48,31.57],[2.65,1.55],"#798862","court"),
  rebel:ref("代地",[113.64,39.41],[3.1,1.9],"#798187","court"),
};

function ref(name,coords,span,color,tone) {
  return {name,idleLabel:name,coords,span,color,tone,approximate:true};
}
const context = (...ids) => ({
  contextMap:{replaceTerritories:false,territories:{},references:ids.map(id=>({place:id,...country[id]}))},
  initialTerritories:[],
});
const full = [105.0,25.3,122.5,42.3];
const north = [110.6,34.1,117.6,40.0];
const east = [112.5,33.9,121.1,39.1];
const central = [106.15,30.2,121.2,38.7];
const front = [105.8,32.5,118.0,42.0];
const palaceRegion = [108.57,34.09,109.25,34.56];
const hanMap = "western-han-founded";
const warMap = "chu-han-rivalry";
const camera = (id,bounds,start) => ({id:hanXinId+"-"+id,bounds,start});
const view = (cue,guidance,target) => ({...callout(cue,guidance),view:target});
const tag = (cue,site,symbol,title,detail,tone,stageLabel,stageDetail) =>
  ({...focus(cue,site,symbol,title,detail,tone),stageLabel,stageDetail});
const route = (cue,path,direction,tone,traveler,travelMs,until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,travelMs});
const lands = (cue,ids,highlight=ids) => ({type:"territory-context",cue,places:ids,highlight});
const united = ["court","yan","zhao","liang","han","huainan","changsha","chu"];

export function hanXinEpisode(quote) {
  return episode(places,[
    {
      phase:"opening",map:hanMap,segment:0,...context(...united),
      regionalCamera:camera("kingdoms",full,[113.6,33.9,1.03]),
      heading:"刘邦称帝，地图上为什么还有七个王",
      when:"前202年 · 刘邦称帝之初",area:"洛阳 · 关中 · 汉初异姓封国",sites:["luoyang","changan","zhao","xiapi","linxiang"],
      opening:"先看汉朝廷，再看七国所在的大致区域。地图沿用疆域年例，封国浅色只标大致方位。",
      caption:"前202年汉初格局 · 封国为约示，无精确边界",
      spoken:[
        say("田横篇讲到，刘邦派使者到海上召旧齐的人。先回到陆上看看。汉朝刚建立，刘邦在洛阳，后来把都城定在关中。","context"),
        say("汉朝境内，一部分地方由朝廷管，另一部分封给了不同姓的诸侯王。往北看，燕王是臧荼，赵王张敖继承了父亲张耳的封国。","context"),
        say("往中原看，彭越是梁王。阳翟也有一个叫韩信的王，他是韩国宗室，跟我们要讲的韩信是两个人。"),
        say("往南是英布的淮南、吴芮的长沙。往东到了下邳，楚王是淮阴人韩信。各国都在汉朝名下，各有地盘。地图南面另有南越，不在这七个封国里。"),
        say("在做楚王以前，韩信还做过齐王。田横的齐国，又是怎么交到他手里的？时间拨回楚汉交战时，先看井陉。","question"),
      ],
      actions:[
        point("刘邦在洛阳","luoyang"),
        point("把都城定在关中","changan"),
        lands("把都城定在关中",["court"]),
        lands("往北看",["court","yan","zhao"],["yan","zhao"]),
        view("往北看","看北边，燕以蓟为都，赵以襄国为都。",[114.75,38.55,1.02]),
        point("燕王是臧荼","yan"),
        point("赵王张敖","zhao"),
        lands("往中原看",["court","yan","zhao","liang","han"],["liang","han"]),
        view("往中原看","回到中原，梁都定陶，韩都阳翟。",[114.1,35.25,1.17]),
        point("彭越是梁王","dingtao"),
        point("阳翟也有一个","yangdi"),
        tag("两个人","yangdi","official","阳翟 · 韩王信","韩国宗室，与淮阴韩信同名","memory","同名两人","韩王信与楚王韩信"),
        lands("往南是英布",united.slice(0,-1),["huainan","changsha"]),
        view("往南是英布","向南认两个封国，淮南在长江以北，长沙以临湘为都。",[114.1,30.15,1.04]),
        point("往南是英布","liu"),
        point("吴芮的长沙","linxiang"),
        lands("往东到了下邳",united,["chu"]),
        view("往东到了下邳","向东回到下邳。韩信的都城在今江苏睢宁古邳一带。",[117.04,34.01,1.12]),
        point("往东到了下邳","xiapi"),
        tag("楚王是淮阴人韩信","xiapi","person","下邳 · 楚王韩信","做楚王前，他曾封齐王","ink","楚王韩信","都下邳"),
        view("地图南面另有南越","再向南看番禺方向，南越和西汉并立。",[113.08,27.9,1]),
        point("地图南面另有南越","nanyue"),
      ],
      sources:[annals,kingdoms,biography,xiapiSite],
    },
    {
      phase:"action",map:warMap,...context("zhao","zhaoHan"),regionalCamera:camera("zhao",north,[114.05,37.98,1.46]),
      heading:"打赵 · 井陉道口，谁离开了营寨",
      when:"前204年 · 井陉之战",area:"太行山口 · 赵地",sites:["jingxing","zhao"],
      opening:"太行山挡在西面，井陉是穿山向东的通道。地图只示战场区域与进兵方向。",
      caption:"约前203年楚汉年例作底 · 井陉战场按区域示意",
      spoken:[
        say("韩信本是淮阴人。秦末跟过项羽，后来转投刘邦，由萧何举荐，成了汉军大将。","context"),
        say("刘邦和项羽在中原相持。韩信平定魏地，和张耳从西面穿过太行山，沿井陉道攻赵。赵将陈馀守在山口东边。"),
        say("赵军里，李左车建议守住营寨，再去截汉军的粮道。陈馀没有听。韩信让一部汉军背水列阵，赵军出营追击。"),
        say("《史记》说，汉军另一队乘赵营空虚，换上了汉旗。赵军回头看到旗换了，阵脚大乱。陈馀战死，赵王歇被俘。后来张耳封为赵王，赵地转入汉的一方。","resolution"),
      ],
      actions:[
        lands("沿井陉道攻赵",["zhao"]),
        point("沿井陉道攻赵","jingxing"),
        view("从西面穿过太行山","井陉在太行山东缘。镜头向东看道口与赵军所在的一侧。",[114.17,37.98,1.58]),
        route("沿井陉道攻赵",["taihang","jingxing"],"由西向东 · 汉军出井陉","army","column",2700,"建议守住营寨"),
        tag("陈馀守在山口东边","jingxing","fort","井陉口 · 陈馀守道口东边","李左车建议留军守营、另断粮道","army","赵军守口","李左车建议断粮"),
        tag("一部汉军背水列阵","jingxing","soldier","汉军 · 背水列阵","赵军离开营寨追击","geography","背水列阵","赵军离营"),
        tag("换上了汉旗","jingxing","soldier","赵营 · 旗帜换成汉军","赵军回望营寨，阵脚大乱","army","赵营易旗","史记所载"),
        lands("赵地转入汉的一方",["zhaoHan"]),
        point("张耳封为赵王","zhao"),
        tag("赵地转入汉的一方","zhao","official","赵地 · 张耳封王","赵王歇被俘，张耳受封归汉","ink","赵地归汉","张耳封赵王"),
      ],
      sources:[biography,annals,pass,kingdoms],
    },
    {
      phase:"action",map:warMap,...context("zhaoHan","qi","qiHan"),regionalCamera:camera("qi",east,[117.52,36.65,1.33]),
      heading:"打齐 · 使者谈好了，军队为什么还向东",
      when:"前203年 · 历下、临淄与潍水",area:"赵地向东 → 历下 → 临淄 → 潍水",sites:["zhao","lixia","linzi","weiRiver"],
      opening:"分开认两路人：刘邦派出的说客先入齐，韩信带兵随后。行军线连史书记载的主要地点。",
      caption:"约前203年楚汉格局 · 行军虚线只标阶段与方向",
      spoken:[
        say("刘邦命张耳守赵，让韩信再收赵兵，向东打齐。可汉使郦食其先说服齐王田广归汉，齐军撤了戒备。","context"),
        say("韩信本想停兵。蒯通提醒他，没有收到撤兵的命令。韩信继续进军，突袭了历下的齐军，占领临淄。齐王田广认定使者骗了他，杀了郦食其，东走高密向楚求援。"),
        say("项羽派龙且带兵来救，双方在高密西边的潍水交战。楚军败了，龙且战死。韩信逐步控制齐地，刘邦后来正式封他为齐王。","resolution"),
      ],
      actions:[
        lands("刘邦命张耳守赵",["zhaoHan","qi"],["zhaoHan"]),
        point("刘邦命张耳守赵","zhao"),
        tag("先说服齐王田广","linzi","letter","临淄 · 郦食其说齐","田广同意归汉，齐军放松戒备","memory","郦食其","齐王同意归汉"),
        point("先说服齐王田广","linzi"),
        route("韩信继续进军",["zhao","lixia","linzi"],"汉军向东 · 历下至临淄","army","column",5400,"东走高密"),
        point("突袭了历下","lixia"),
        tag("占领临淄","linzi","soldier","临淄 · 韩信入齐都","田广杀汉使，东走请援","blocked","临淄失守","郦食其被杀"),
        route("东走高密",["linzi","weiRiver"],"齐王与追兵 · 往高密方向","envoy","column",3400),
        point("潍水交战","weiRiver"),
        view("潍水交战","从临淄再向东，看高密以西的潍水河段。",[118.91,36.46,1.6]),
        tag("龙且战死","weiRiver","soldier","潍水 · 楚的援军战败","龙且战死，齐地陆续归汉","army","潍水","楚援军败"),
        lands("韩信逐步控制齐地",["zhaoHan","qiHan"],["qiHan"]),
        tag("正式封他为齐王","linzi","official","齐地 · 韩信封王","刘邦正式封韩信为齐王","ink","韩信封王","先封齐王"),
      ],
      sources:[biography,annals,qiHistory],
    },
    {
      phase:"action",map:hanMap,segment:0,...context("court","qiHan","chu","chuLiu","jing"),
      regionalCamera:camera("rank",central,[114.3,34.1,1.12]),
      heading:"从齐王到楚王，再到淮阴侯",
      when:"前202—前201年 · 兵权与王号先后被收",area:"定陶 → 下邳 → 陈县 → 洛阳",sites:["dingtao","xiapi","chen","luoyang","huaiyin","pengcheng","wu"],
      opening:"这一次沿下邳到陈县看韩信的王号怎样被收走。淮阴是侯号对应的地名。",
      caption:"汉初疆域年例 · 荆、楚的位置按都城与大致方位标示",
      spoken:[
        say("项羽败亡后，刘邦到了定陶，收掉韩信的军队。韩信从齐王改封楚王，都城在下邳。回到故乡后，他还报答了一位从前给他饭吃的漂母。","context"),
        say("第二年，有人上书告楚王韩信谋反。刘邦听了陈平的计策，说要游云梦，通知诸侯到陈县会见。韩信到了陈县迎驾，就被绑上随行的车。"),
        say("《史记》写他被捕时说，兔子打完了，猎狗也就没用了。"),
        say(quote.text,"quote"),
        say("到了洛阳，刘邦赦了韩信，降他做淮阴侯。《史记》记的是有人告发，没写出查实的经过。原来的楚地分给刘贾和刘交，一个封荆，一个仍封楚。","resolution"),
      ],
      actions:[
        lands("到了定陶",["court","qiHan"],["qiHan"]),
        point("到了定陶","dingtao"),
        tag("收掉韩信的军队","dingtao","soldier","定陶 · 刘邦收兵","兵权先被收走，韩信仍受王封","blocked","刘邦收兵","王号还在"),
        lands("改封楚王",["court","chu"],["chu"]),
        point("都城在下邳","xiapi"),
        tag("一位从前给他饭吃的漂母","huaiyin","resident","淮阴 · 漂母曾给韩信饭吃","史书未记姓名，韩信回乡后酬谢","memory","漂母","记得给过他饭"),
        point("回到故乡后","huaiyin"),
        route("韩信到了陈县",["xiapi","chen"],"从楚都向西 · 赴陈会见","envoy","escort",3800),
        point("韩信到了陈县","chen"),
        tag("被绑上随行的车","chen","official","陈县 · 会见时被捕","缘于告变，史书未写查证过程","blocked","陈县","会见变成拘捕"),
        original(quote,"到了洛阳"),
        route("到了洛阳",["chen","luoyang"],"受拘后向西 · 抵洛阳","envoy","escort",4300),
        point("到了洛阳","luoyang"),
        tag("降他做淮阴侯","luoyang","official","洛阳 · 赦罪降爵","淮阴是侯号所系；韩信后来在长安","ink","王降为侯","韩信失去封国"),
        lands("原来的楚地分给",["court","chuLiu","jing"],["chuLiu","jing"]),
        point("一个封荆","wu"),
        point("一个仍封楚","pengcheng"),
      ],
      sources:[biography,annals,han,kingdoms,xiapiSite],
    },
    {
      phase:"action",map:hanMap,segment:0,...context("court","rebel"),
      regionalCamera:camera("dai",front,[111.54,36.25,1.15]),
      heading:"代地起兵，长安又有人告发韩信",
      when:"前197—前196年 · 陈豨反汉",area:"长安 → 邯郸 · 今晋北及周边代地",sites:["changan","handan","dai"],
      opening:"北面发生战事，长安是第二次告变的地方。用两个地标分别标明。",
      caption:"汉初年例作定位 · 仅连刘邦亲征所经已知地点",
      spoken:[
        say("后来，守代地的陈豨起兵反汉。代地在今天的晋北及周边。刘邦亲自出兵，到了邯郸，韩信称病留在长安。","context"),
        say("《淮阴侯列传》说，韩信暗中派人联系陈豨，打算在关中动手。接着有一人告变，是韩信门下一个随从的弟弟。那名随从此前被韩信关了起来。"),
        say("这次告发交到了吕后手里。前一回是刘邦在陈县抓韩信。这一回，刘邦本人还在外领兵。","resolution"),
      ],
      actions:[
        point("守代地的陈豨","dai"),
        lands("守代地的陈豨",["court","rebel"],["rebel"]),
        tag("起兵反汉","dai","soldier","代地 · 陈豨反汉","陈豨举兵见《高祖本纪》","army","陈豨","北方起兵"),
        point("刘邦亲自出兵","changan"),
        route("刘邦亲自出兵",["changan","handan"],"朝廷向东北 · 刘邦到邯郸","army","column",5700),
        point("到了邯郸","handan"),
        tag("韩信称病留在长安","changan","person","长安 · 韩信称病未随军","《史记》在长安与代地分叙二事","ink","韩信留京","刘邦在外"),
        tag("韩信暗中派人联系陈豨","changan","book","《史记》本传 · 记有私下联络","传记转述。联络行程和细节无从定位","memory","本传所记","联络未能独立核实"),
        tag("这次告发交到了吕后手里","changan","letter","长安 · 随从的弟弟告变","《史记》写他向吕后告发","blocked","第二次告变","呈向吕后"),
      ],
      sources:[biography,annals,han],
    },
    {
      phase:"action",map:hanMap,segment:0,physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[]},
      regionalCamera:camera("palace",palaceRegion,[108.897,34.318,1.16]),
      heading:"长乐宫 · 来道贺的人没再出宫",
      when:"前196年 · 长乐宫钟室",area:"汉长安城 · 长乐宫遗址一带",sites:["palace"],
      opening:"视线落在汉长安城东南部的长乐宫遗址一带。钟室确址未明。",
      caption:"以长乐宫遗址区域定位 · 未复原宫中路径",
      spoken:[
        say("据《史记》本传，吕后和萧何商量，让人假称陈豨已经伏诛，群臣都要入宫贺捷。萧何又劝韩信，即使有病，也要来道贺。","context"),
        say("韩信进宫后，吕后派人绑了他。他被杀在长乐宫钟室，家族也被株连。史书留下了这个地点，钟室具体在哪里，今天还不能确定。"),
        say("当初向刘邦举荐他的人是萧何。这一次，劝他踏进宫门的也是萧何。","resolution"),
      ],
      actions:[
        point("吕后和萧何商量","palace"),
        tag("吕后和萧何商量","palace","official","长乐宫 · 吕后与萧何","按本传，他们商定以贺捷为由召人","army","吕后与萧何","商议召韩信"),
        tag("萧何又劝韩信","palace","letter","萧何 · 劝韩信入宫道贺","前线贺捷是假消息","memory","入宫道贺","按本传所记"),
        {type:"actor",place:"palace",symbol:"person",cue:"韩信进宫后",until:"他被杀在长乐宫钟室"},
        tag("他被杀在长乐宫钟室","palace","fort","长乐宫钟室 · 韩信被杀","家族也被株连，钟室确址未明","loss","长乐宫","韩信被杀"),
      ],
      sources:[biography,annals,han],
    },
    {
      phase:"aftermath",map:hanMap,segment:0,regionalCamera:camera("record",front,[111.42,36.24,1.02]),
      heading:"人死在长乐宫，谋反还能怎样核对",
      when:"前196年及后世 · 史书和案情",area:"长安 · 代地 · 比对史传",sites:["palace","dai"],
      opening:"放回全局，看代地确有叛乱，再看长安城里留下了哪些记载。",
      caption:"史书记事与后世考辨 · 不绘未知密谋路径",
      listenNext:"emotion-exp-jia-yi",
      spoken:[
        say("《史记》的本纪直接把这件事记为韩信谋反。本传和后来的《汉书》又写了密谋与告发。刘邦从前线回来，得知韩信已死，传记说他又高兴又怜惜。","memory"),
        say("陈豨在代地起兵，韩信和族人被处置，这些事都有记载。至于韩信实际有没有参与密谋，今天能见到的是史书转述，没有案卷可复核，有研究据此提出疑问。","memory"),
        say("班固把韩信和彭越、英布等人放在同一篇列传。回看开场那张地图，一些曾跟刘邦打天下的人，在天下打定以后，已经换了位置。","resolution"),
        say("接过一些封国的是刘家的亲族。到了文帝时，有人开始担心，几个大封国会不会越来越难管。下一篇，先听洛阳来的贾谊怎样说。","question"),
      ],
      actions:[
        point("记为韩信谋反","palace"),
        tag("本纪直接把这件事记为","palace","book","本纪称谋反 · 本传写密谋与告变","《汉书》延续这套叙述","memory","史书怎样写","本纪、列传"),
        point("陈豨在代地起兵","dai"),
        tag("陈豨在代地起兵","dai","soldier","代地 · 陈豨确有起兵记录","《高祖本纪》另记战事","army","代地","陈豨起兵"),
        tag("没有案卷可复核","palace","book","长安 · 韩信共谋仍有讨论","现存传记无法独立复核细节","memory","长乐宫案","谋反有异说"),
      ],
      relatedStories:[link("emotion-exp-jia-yi","贾谊与宣室召见"),link("emotion-horizon-chao-cuo","晁错与七国之乱")],
      sources:[biography,annals,han,inquiry],
    },
  ],{eraLabel:"西汉初年",shortLabels:true});
}
