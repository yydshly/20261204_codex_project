import {tangCharacterArt} from "./character-art.mjs";
import {arrow,callout,character,episode,focus,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const jianzhou945Id = "guard-five-jianzhou-945";
export const jianzhou945Title = "建州居民先开路迎兵";

const taxes = ["《资治通鉴》卷二八三 · 王延政立殷、杨思恭增税","https://zh.wikisource.org/zh-hans/資治通鑑_(四庫全書本)/卷283"];
const siege = ["《资治通鉴》卷二八四 · 复闽、南唐进攻与泉州援军入城","https://zh.wikisource.org/zh-hant/資治通鑒_(胡三省音注)/卷284"];
const fall = ["《资治通鉴》卷二八五 · 建州陷落、民众遭遇与战后接管","https://zh.wikisource.org/zh-hans/資治通鑑_(四庫全書本)/卷285"];
const tang = ["陆游《南唐书》纪卷二 · 元宗出兵、取建州","https://zh.wikisource.org/zh-hans/陸氏南唐書_(四部叢刊本)/紀卷二"];
const chgis = ["复旦大学历史地理信息系统 · 殷国治所与943—945年沿革","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_100001"];
const jianou = ["福建省民政厅 · 建瓯历代州治与永安军","https://mzt.fj.gov.cn/ztzl/xczmxd/dmwh/202408/t20240826_6506583.htm"];
const quanzhou = ["闽南文化生态保护区 · 泉州建置沿革","https://www.mnwhstq.com/szzy/mnmx/whsy/201605/t20160517_21882.htm"];
const next = "civilian-dunhuang-womens-association";
const nextNote = ["国际敦煌项目 · 敦煌女人社规约 S.527 展品说明","https://idp.bl.uk/wp-content/uploads/2025/01/Dunhuang-Exhibition-Exhibit-List.pdf#page=5"];
const quote = {text:"吾世事王氏，危而叛之，天下其谁容我？",by:"《资治通鉴》卷二八五所记董思安的话"};

const loc = (name,coords,source,description,labelSide) =>
  ({...place(name,coords,source,description,labelSide),mapName:name.split(" · ",1)[0]});
const places = {
  dunhuang:loc("敦煌 · 沙州，上一站",[94.66,40.14],["国家图书馆 · 道真及敦煌藏经","https://www.nlc.cn/nmcb/ztzl/2023sdfxz/dunhuang/20230113_214625.shtml"],"地图从沙州移到东南。敦煌和建州没有这次战事中的行军联系。","right"),
  jinling:loc("金陵 · 南唐都城，今江苏南京",[118.79,32.04],tang,"南唐国主李璟在此。金陵发令，入闽作战的兵由外州陆续调入。","left"),
  hongzhou:loc("洪州 · 今江西南昌",[115.86,28.68],tang,"南唐将领边镐带洪州驻军参加建州战事。","left"),
  jianyang:loc("建阳 · 今福建南平建阳一带",[118.12,27.34],tang,"《南唐书》记查文徽等退屯建阳。图点仅取建阳城一带。","left"),
  jianzhou:loc("建州 · 今福建建瓯",[118.32378,27.03886],chgis,"闽北、闽江上游。945年王延政复用闽号，人仍在建州。城点按州治约位。","right"),
  fuzhou:loc("福州 · 闽国故都",[119.30,26.08],siege,"王延政复用闽号后没有迁到福州。945年福州又脱离王延政，由李仁达掌握。","right"),
  quanzhou:loc("泉州 · 闽南沿海",[118.59,24.91],quanzhou,"董思安、王忠顺从泉州调兵去建州，建州失陷后史载董思安收拢部众退回泉州。","left"),
};

const continental = [89,22,125,46.5];
const southeast = [111.4,22.7,122.9,34.7];
const marchland = [114.1,24.2,121.1,30.6];
const city = [117.83,26.66,118.73,27.58];
const coast = [116.55,23.85,121.6,28.7];
const factions = [
  {id:"nt",name:"南唐",color:"#a04a37"},
  {id:"min",name:"闽 · 王延政",color:"#355b62"},
  {id:"local",name:"福州 · 李仁达",color:"#655975"},
  {id:"people",name:"建州居民",color:"#78602f"},
];
const base = {
  map:"five-dynasties",mapLayout:"jianzhou-945",caseContext:"建州 · 城内外的不同选择",physical_map:true,
  characterArt:{...tangCharacterArt,caption:"晚唐五代人物服饰示意"},prioritizeCityLabels:true,
};
const label = (place,name,coords) => ({place,name,coords,idleLabel:name,pointOnly:true});
const camera = (part,bounds,start,locatorOverview,references=[]) => ({
  regionalCamera:{id:jianzhou945Id+"-"+part,bounds,start},
  contextMap:{replaceTerritories:true,territories:{},region:bounds,references,locatorOverview},
});
const pin = (cue,site,owner,label) => ({type:"city-control",cue,place:site,owner,label});
const person = (cue,site,name,role,detail,until) =>
  ({...character(cue,site,name,role,detail,until),slot:name});
const travel = (cue,path,label,tone,traveler) =>
  ({...arrow(cue,path,label,tone,traveler),compact:true,priorityLabel:true,travelMs:4200});
const look = (cue,view,text) => ({...callout(cue,text),view});
const cityModel = (caption,options={}) => ({type:"stronghold",place:"jianzhou",layout:"walled-city",caption,...options});
const state = (cue,state,caption) => ({type:"stronghold-state",cue,place:"jianzhou",state,caption});
const step = (name,symbol) => ({name,symbol});
const strip = (cue,step,note) => ({type:"story-strip",cue,step,note});
const card = (title,steps) => ({kind:"record",title,steps,topFirst:true,minWidth:206});

export function jianzhou945Episode() {
  return episode(places,[
    {
      ...base,...camera("from-dunhuang",continental,[103.2,34.8,.96],"敦煌 · 金陵 · 闽地"),
      phase:"opening",when:"945年 · 五代十国的东南",area:"敦煌 → 金陵、建州与泉州",
      heading:"从敦煌转到福建，先认清闽国和南唐的三座城",
      opening:"先见敦煌与福建的方位，再拉近辨认金陵、建州、泉州。",caption:"视线向东南 · 945年按城标归属",
      sites:["dunhuang","jinling","jianzhou","quanzhou"],
      spoken:[
        say("上一站在敦煌，看道真把残经收进寺里。现在沿地图向东南看。九四五年，唐朝已经亡了，江南和福建一带有各自的政权。","context"),
        say("先找长江边的金陵，就是今天南京，李璟在那里统治南唐。再向南进入福建。闽北的建州在今天建瓯，王延政还在城里。泉州再往东南，到了海边，它当时也归王延政。这次围城，三座城里的人各有各的去向。","resolution"),
      ],
      actions:[
        pin(null,"dunhuang","people","沙州 · 敦煌"),
        look("向东南看",[112.0,30.9,1.18],"从敦煌转向长江下游和福建。"),
        pin("长江边的金陵","jinling","nt","金陵 · 南唐都"),
        person("李璟在那里统治南唐","jinling","李璟","official","南唐国主","再向南进入福建"),
        look("再向南进入福建",[118.3,28.5,1.64],"金陵在北，建州在闽北内陆，泉州在东南沿海。"),
        pin("闽北的建州","jianzhou","min","建州 · 今建瓯"),
        pin("泉州再往东南","quanzhou","min","泉州 · 闽南沿海"),
      ],sources:[taxes,tang,siege,chgis,quanzhou],
    },
    {
      ...base,...camera("courts",southeast,[118.55,28.15,1],"江南 · 闽北 · 东南沿海",[
        label("nt","南唐 · 江南",[116.0,31.2]),label("min","闽 · 王延政",[117.85,26.12]),
      ]),
      factions:factions.slice(0,3),
      phase:"action",when:"943—945年 · 闽国分裂与改号",area:"金陵 · 建州 · 福州 · 泉州",
      heading:"闽国王氏内斗，福州与建州的归属接连改变",
      opening:"按年份辨认建州和福州的归属。政权沿城标示。",caption:"945年格局 · 州城标归属",
      sites:["jinling","jianzhou","fuzhou","quanzhou"],
      spoken:[
        say("闽国的旧都在福州。王氏争权时，王延政在建州另立一个殷国。到九四五年初，闽国旧臣来迎他，他把国号改回闽，却因南唐来攻没有迁到福州。","context"),
        say("同一年，福州又由李仁达掌握，脱离了王延政。地图上看，建州是王延政所守，泉州仍能给他出兵，福州已经另有人主管。金陵一边，南唐正把兵调往闽北。","resolution"),
      ],
      actions:[
        pin(null,"jinling","nt","金陵 · 南唐都"),
        pin("闽国的旧都","fuzhou","min","福州 · 闽国故都"),
        pin("另立一个殷国","jianzhou","min","943年 · 建州立殷"),
        person("王延政在建州","jianzhou","王延政","official","旧闽王族 · 在建州掌权","福州又由李仁达掌握"),
        pin("把国号改回闽","jianzhou","min","945年 · 建州复用闽号"),
        pin("福州又由李仁达掌握","fuzhou","local","福州 · 李仁达"),
        pin("泉州仍能给他出兵","quanzhou","min","泉州 · 当时归闽"),
      ],sources:[taxes,siege,chgis,quanzhou],
    },
    {
      ...base,...camera("troops-to-jian",marchland,[117.65,27.25,.97],"洪州 · 闽北 · 泉州"),
      factions:factions.slice(0,2),
      phase:"action",when:"945年春 · 南唐围建州",area:"洪州 → 建阳一带 → 建州 ← 泉州",
      heading:"南唐兵从西面进入闽北，泉州也调兵来守建州",
      opening:"先看南唐军向东进入福建，再看闽军从泉州北上。",caption:"进兵、增援各示走向 · 驿程未详",
      sites:["hongzhou","jianyang","jianzhou","quanzhou"],
      spoken:[
        say("查文徽先主张从建州入手。南唐朝廷命边镐带洪州驻军去会合。洪州是今天的南昌。陆游记他们一度退屯建阳，后来南唐又增兵，推进到建州附近。","context"),
        say("闽军出城与南唐军交战，失利后，王延政转为据城防守。董思安和王忠顺从泉州带兵北上，赶到建州分守要处。《资治通鉴》记这批援军有五千人。建州被围，城里等来的，是这一批从泉州来的守兵。","resolution"),
      ],
      actions:[
        pin(null,"jianzhou","min","建州 · 闽军守城"),
        pin("边镐带洪州驻军","hongzhou","nt","洪州 · 边镐所领兵源"),
        person("边镐带洪州驻军","hongzhou","边镐","general","南唐将领 · 率洪州驻军","后来南唐又增兵"),
        travel("洪州是今天的南昌",["hongzhou","jianyang"],"向东南 · 洪州兵入闽","army","column"),
        pin("退屯建阳","jianyang","nt","建阳 · 南唐曾屯兵"),
        travel("推进到建州附近",["jianyang","jianzhou"],"向东南 · 逼近建州","army","column"),
        {type:"route",cue:"王延政转为据城防守",rings:["jianzhou"]},
        look("从泉州带兵北上",[118.15,26.53,1],"赭红是南唐进兵，青色是泉州来援。"),
        pin("从泉州带兵北上","quanzhou","min","泉州 · 派兵增援"),
        travel("从泉州带兵北上",["quanzhou","jianzhou"],"向北 · 泉州守军援建州","envoy","garrison"),
        focus("援军有五千人","jianzhou","shield","泉州来援 · 史载五千人","董思安、王忠顺率部入城，分守要处。"),
      ],sources:[siege,tang,jianou,quanzhou],
    },
    {
      ...base,...camera("residents-open-road",city,[118.34,27.15,1],"建州 · 城外山地约示"),
      phase:"action",when:"945年 · 南唐初来时",area:"建州城外 · 伐木地点未详",
      heading:"田地、鱼盐都被加税，有人砍开山路迎来兵",
      opening:"回看南唐军初来时居民的选择。开路动作只在城外示意图里演示。",caption:"伐木开路 · 史书未记具体路段",
      sites:["jianzhou"],
      storyStrip:card("居民为什么开路",[step("王氏内乱","fort"),step("杨思恭重敛","grain"),step("伐木迎军","clearing")]),
      spoken:[
        say("把时间拨回南唐军初来时。建州百姓已经吃了王氏内乱的苦。王延政任用杨思恭筹钱粮，田亩和山泽要增税，鱼、盐、菜、果也被加征。史书记当地人骂他杨剥皮。","context"),
        say("这时候，建州有居民伐木开路，迎南唐军过来。《资治通鉴》把这个选择和多年内乱、重税连在一起。留下来的记载没有他们的名字，也没说究竟是哪一段山路。","resolution"),
      ],
      actions:[
        pin(null,"jianzhou","min","建州"),
        strip("王氏内乱的苦",0,"王氏内乱，军旅不息。"),
        strip("田亩和山泽要增税",1,"田亩与鱼盐等生计都被加征。"),
        person("任用杨思恭","jianzhou","杨思恭","official","王延政任用的聚敛官员","有居民伐木开路"),
        strip("有居民伐木开路",2,"有居民砍木开道，迎南唐军。"),
        {...cityModel("建州城外 · 山路示意",{approach:true}),cue:"有居民伐木开路"},
        state("有居民伐木开路","road-open","居民清出一条路 · 位置示意"),
      ],sources:[taxes,fall,jianou],
    },
    {
      ...base,...camera("the-garrison-stays",city,[118.34,27.06,1],"建州 · 守军与居民"),
      phase:"action",when:"945年 · 围城数月之际",area:"建州 · 城中守军",
      heading:"城外有人迎兵，城里的董思安选择留下",
      opening:"地图停在建州。围圈说明州城受围，图标不对应具体城门。",caption:"围城示意 · 出入口位置未详",
      sites:["jianzhou"],quote,
      spoken:[
        say("另一边，建州被围了很久。从泉州赶来的董思安还在城里。眼见城里人心离散，有人劝他早作去留。他回答说。","context"),
        say(quote.text,"quote"),
        say("他说自家世代为王氏效力，眼下若弃城改投，往后还有谁愿意接纳自己。《资治通鉴》说，他手下的士卒听了这番话，没有因此倒戈，继续守下去。","resolution"),
      ],
      actions:[
        cityModel("建州 · 守军留城",{commander:true}),
        state("建州被围了很久","siege","建州受围 · 城外是南唐军"),
        person("董思安还在城里","jianzhou","董思安","general","闽将 · 从泉州来援"),
        original(quote,"他说自家世代"),
        state("继续守下去","hold","董思安与部众 · 留守"),
      ],sources:[siege,fall],
    },
    {
      ...base,...camera("city-falls",city,[118.35,27.045,1],"建州 · 城破之夜"),
      phase:"action",when:"945年 · 农历八月建州失守",area:"建州城内",
      heading:"军队进城，先前迎兵的居民也没能保住房屋",
      opening:"城破时州城改标南唐。百姓的遭遇随旁白和图签出现。",caption:"城池易手 · 死伤不作复原",
      sites:["jianzhou"],
      storyStrip:card("建州城破那一夜",[step("城破","fort"),step("劫掠焚屋","house"),step("寒雨","rain")]),
      spoken:[
        say("到了农历八月，南唐先锋王建封先登上城，建州失守。王延政投降，闽国到此结束。跟董思安一道从泉州来守城的王忠顺，战死在这一步。","context"),
        say("南唐军进城后纵兵劫掠，宫室和民居被烧。当天夜里又下了冷雨，《资治通鉴》记有人冻死，也写先前迎兵的居民失望。究竟多少人失去家、活下来的人去了哪儿，史书没有逐户记下。","resolution"),
      ],
      actions:[
        cityModel("建州 · 闽军在城内"),
        state("先锋王建封先登上城","ending","南唐先登 · 建州城破"),
        strip("先锋王建封先登上城",0,"南唐入城，王延政投降。"),
        person("先锋王建封先登上城","jianzhou","王建封","general","南唐先锋 · 先登","王忠顺，战死"),
        pin("王延政投降","jianzhou","nt","建州 · 归南唐"),
        person("王忠顺，战死","jianzhou","王忠顺","general","闽将 · 城破时战死","纵兵劫掠"),
        strip("纵兵劫掠",1,"史载民居被烧。"),
        strip("下了冷雨",2,"当晚寒雨，史书记有居民冻死。"),
      ],sources:[siege,fall,tang,jianou],
    },
    {
      ...base,...camera("back-to-quanzhou",coast,[118.72,26.1,1],"建州 · 福州 · 泉州"),
      factions:factions.slice(0,3),
      phase:"aftermath",when:"945年 · 建州失守之后",area:"建州 → 泉州",
      heading:"董思安把能收拢的部众带回泉州",
      opening:"南向虚线只连建州与泉州。图标表示部众，不表示撤出人数。",caption:"撤往泉州 · 沿途与人数未详",
      sites:["jianzhou","quanzhou","fuzhou"],
      spoken:[
        say("城失守之后，董思安收拢部众，从建州向南退回泉州。先前来援时史书记了人数，退走时只写他整众奔泉州。沿途具体走过哪几处地方，回来多少人，都没有写明。","resolution"),
        say("到农历九月，泉州刺史王继勋也向南唐请降。这和董思安带人出城是两件事。再往东北的福州，李仁达仍掌着这座城，南唐后来还有一场进攻。","memory"),
      ],
      actions:[
        pin(null,"jianzhou","nt","建州 · 南唐占领"),
        person("董思安收拢部众","jianzhou","董思安","general","闽将 · 收拢部众撤出","到农历九月"),
        pin("退回泉州","quanzhou","min","泉州 · 董思安退到这里"),
        travel("向南退回泉州",["jianzhou","quanzhou"],"向南 · 部众退往泉州","envoy","column"),
        pin("王继勋也向南唐请降","quanzhou","nt","泉州 · 九月刺史请降"),
        pin("仍掌着这座城","fuzhou","local","福州 · 李仁达仍掌城"),
      ],sources:[fall,quanzhou,tang],
    },
    {
      ...base,...camera("settlement",southeast,[118.3,28.95,1.15],"金陵 · 建州永安军"),
      factions:[factions[0],factions[3]],
      phase:"aftermath",when:"945年秋冬 · 南唐接管建州",area:"金陵 → 建州",
      heading:"王崇文到任后，史书说建州居民渐渐安定",
      opening:"从金陵的处置转到建州治理。史料只记了总体情形。",caption:"永安军 · 南唐新设军镇",
      sites:["jinling","jianzhou"],
      storyStrip:card("城破以后怎样接管",[step("军纪","letter"),step("设永安军","fort"),step("宽简安民","house")]),
      spoken:[
        say("降后的王延政到了金陵。南唐国主李璟把攻城诸将的功劳算在前头，没有追究入城劫掠。后来，他处死了加税的杨思恭，以回应建州人。南唐在建州设永安军，又派王崇文来镇守。","context"),
        say("《资治通鉴》说王崇文治事宽简，建州人逐渐安定。史书只写到这一层。先前在寒雨里冻死的人回不来了，留下的人怎么盖起房、怎么熬过头一个冬天，史书没有逐户记录。","memory"),
      ],
      actions:[
        pin(null,"jianzhou","nt","建州 · 南唐永安军"),
        pin("王延政到了金陵","jinling","nt","金陵 · 南唐朝廷"),
        strip("没有追究入城劫掠",0,"入城劫掠的将领未被追究。"),
        strip("在建州设永安军",1,"建州设军镇，王崇文到任。"),
        travel("派王崇文来镇守",["jinling","jianzhou"],"向南 · 朝廷派官接管","mawei-south","letter"),
        look("王崇文治事宽简",[118.83,27.58,1.75],"靠近建州，看接管后的治理。"),
        strip("王崇文治事宽简",2,"史书记建州人逐渐安定。"),
        person("王崇文治事宽简","jianzhou","王崇文","official","永安军节度使"),
      ],sources:[fall,tang,jianou],
    },
    {
      ...base,...camera("back-to-sand",continental,[115.5,28,1.11],"建州 · 河西敦煌"),
      phase:"aftermath",when:"945—959年 · 下一站沙州",area:"建州 → 敦煌",
      heading:"建州那场寒雨过后，去沙州看看有名有姓的互助约定",
      opening:"地图从福建拉回河西。视线变化与下一篇相接。",caption:"从建州拉回敦煌 · 时间到959年",
      sites:["jianzhou","dunhuang"],
      spoken:[
        say("《资治通鉴》留下了迎兵居民的遭遇，也留下了后来的安定。再把地图拉回河西的敦煌，时间往后走十四年。下一篇有一张邻里约定，写的是哪户遇到难事，谁来出粮、出力。那里有几个人，留下了自己的名字。","memory"),
      ],
      actions:[
        pin(null,"jianzhou","nt","建州 · 今建瓯"),
        look("拉回河西的敦煌",[100.1,38.5,1.13],"从东南山地拉回河西走廊 · 下一篇959年。"),
        pin("河西的敦煌","dunhuang","people","敦煌 · 女人社的约定"),
      ],relatedStories:[link(next,"敦煌女人社重立约定")],sources:[fall,jianou,nextNote],
    },
  ],{eraLabel:"五代 · 南唐与闽",shortLabels:true});
}
