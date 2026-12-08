import {arrow,callout,episode,focus,link,place,point,say} from "./pre-qin-episode-tools.mjs";

export const dazeId = "tour-dazexiang";
export const dazeTitle = "大泽乡起事 · 戍卒走向陈县";

const chen = ["《史记·陈涉世家》","https://zh.wikisource.org/wiki/史記/卷048"];
const annals = ["《史记·秦始皇本纪》","https://zh.wikisource.org/wiki/史記/卷006"];
const han = ["《史记·高祖本纪》","https://zh.wikisource.org/wiki/史記/卷008"];
const xiang = ["《史记·项羽本纪》","https://zh.wikisource.org/wiki/史記/卷007"];
const law = ["睡虎地秦简《徭律》释文","https://zh.wikisource.org/wiki/睡虎地秦簡/徭律"];
const lawStudy = ["复旦大学出土文献与古文字研究中心 · 睡虎地秦律的年代、淵源与社會屬性","https://www.fdgwz.org.cn/Web/Show/2938"];
const local = ["宿州市自然资源和规划局 · 埇桥区标准地图（涉故台、蕲县）","https://zrzyghj.ahsz.gov.cn/group1/M00/52/AC/Cpc8VmeAtT2ACXmnAA6L9tykOt8614.pdf#page=1"];
const yuyang = ["北京市密云区 · 从渔阳郡到渔阳里","https://www.bjmy.gov.cn/stmy/zjmy/mysz/202203/t20220322_97479.html"];
const zhoukou = ["周口市人民政府 · 陈胜、吴广","https://www.zhoukou.gov.cn/page_pc/zjzk/zkyx/rwzk/articleADD58E749CE0480F8AFED38AA38900CA.html"];
const shaanxi = ["陕西省地方志 · 西安市志（戏下）","https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/xas_16198/201405/P020240923621412068228.pdf#page=58"];
const ruyin = ["阜阳市博物馆 · 阜阳历史文化陈列","https://yzyz.jsjc.gov.cn/tslm/wenhua/202601/t20260114_1247734.shtml"];
const oldXingyang = ["郑州市文物局 · 荥阳故城与古荥镇","https://wwj.zhengzhou.gov.cn/wbcgtj/10028139.jhtml"];

const daze = [117.08,33.45];
const places = {
  xianyang:place("咸阳 · 秦都",[108.87,34.38],annals,"始皇死讯公布后，胡亥做了秦二世。","left"),
  daze:place("大泽乡 · 今安徽宿州南部",[...daze],local,"以宿州涉故台所在一带定位起事。戍卒营地和盟誓的具体点位未详。"),
  yuyang:place("渔阳 · 今北京东北一带",[116.78,40.38],yuyang,"秦代北方的郡，戍卒原定去的地方。图点只标郡的方位。"),
  qi:place("蕲县 · 今宿州蕲县镇",[117.01,33.45],local,"起事后先攻取蕲县。今宿州蕲县镇有蕲县古城遗址。","left"),
  qiEast:place("蕲县以东 · 方向示意",[117.16,33.45],chen,"《史记》记葛婴由蕲县领兵向东。这里用来指方向。"),
  chen:place("陈县 · 今河南周口淮阳",[114.89,33.73],zhoukou,"秦时的陈县，也是早先的楚都。陈胜在此称王，号张楚。","left"),
  handan:place("邯郸 · 赵地",[114.48,36.60],chen,"武臣等北进赵地，到邯郸后自立为赵王。"),
  xingyang:place("荥阳 · 古荥一带",[113.53,34.88],oldXingyang,"李由守荥阳，吴广未能攻下。点位标古城所涉区域。","left"),
  xi:place("戏 · 今陕西临潼一带",[109.42,34.46],shaanxi,"周文向西打进关中，一直到了戏。秦派章邯出战。","left"),
  chengfu:place("下城父 · 今安徽蒙城西北一带",[116.35,33.42],zhoukou,"《史记》记陈胜行至下城父，被车夫庄贾所杀。此处只标传统地望的区域。"),
  ruyin:place("汝阴 · 今安徽阜阳一带",[115.82,32.89],ruyin,"《史记》记陈胜先去了汝阴，回程在下城父遇害。"),
  pei:place("沛县 · 今江苏沛县一带",[116.94,34.72],han,"刘邦在这里被推为沛公，集结反秦队伍。"),
  wu:place("吴县 · 今江苏苏州",[120.62,31.30],xiang,"秦代会稽郡治所在一带。项梁、项羽在吴地起兵。"),
  bashang:place("霸上 · 今西安东一带",[109.13,34.28],han,"据《高祖本纪》，子婴在轵道旁出降，刘邦军队后来驻扎霸上。","left"),
};

export const dazeStory = {
  story_id:dazeId,chapter_id:"qin-han",map_id:"qin",year:-209,
  intro:"前209年，大泽乡：陈胜、吴广起事，义军西进陈县",
  title:dazeTitle,shortName:"大泽乡起事",evidence:"history",dynamic_type:"point",
  event_place:{name:"大泽乡 · 今安徽宿州南部",coords:daze,precision:"region",off_map:false},
  people:[{name:"陈胜",role:"屯长"},{name:"吴广",role:"屯长"},{name:"吕臣",role:"将领"}],
  episode:{sources:[chen,law,local,zhoukou]},motifs:["ordinary-courage"],
  readHref:"../index.html#story/dazexiang-uprising",readLabel:"读大泽乡起事资料 →",
};

const imperial=[103,24,126,44];
const plains=[110.5,29.6,121.5,38];
const localBounds=[113.8,32,119.5,35.7];
const camera=(id,bounds,start)=>({id:dazeId+"-"+id,bounds,start});
const view=(cue,guidance,target)=>({...callout(cue,guidance),view:target});
const mark=(cue,id,symbol,title,detail,tone,stageLabel,stageDetail)=>
  ({...focus(cue,id,symbol,title,detail,tone),stageLabel,stageDetail});
const route=(cue,path,label,tone,duration=2600,until)=>
  ({...arrow(cue,path,label,tone,"column",until),compact:true,travelMs:duration});
const planned=(cue,path,direction,until)=>({type:"bearing",cue,paths:[path],direction,tone:"planned",approximate:true,arrow:true,compact:true,until});

export function dazeEpisode() {
  return episode(places,[
    {
      phase:"opening",map:"qin",segment:2,regionalCamera:camera("rain",imperial,[113.8,35.6,1.21]),
      heading:"北上戍边的人，在大泽乡停了下来",
      when:"前209年 · 秦二世元年",area:"咸阳 · 大泽乡 · 渔阳",sites:["xianyang","daze","yuyang"],
      opening:"先认北方的渔阳，再沿地图向南找宿州。虚线指向原定戍地。",
      caption:"约前210年秦疆作底 · 虚线表示预定去向",
      spoken:[
        say("沙丘的车回到了咸阳，胡亥做了秦二世。到第二年，秦廷又征人去北方守边。地图上，他们的目的地是渔阳，在今天北京东北一带。","context"),
        say("《史记》记载，这批戍卒有九百人，到了今天安徽宿州一带的大泽乡。陈胜和吴广也在队里，是负责带人的屯长。"),
        say("大雨下起来，道路走不通。他们估计赶不上期限。还没走到渔阳，这群人就要决定接下来怎么办。","question"),
      ],
      actions:[
        point("到了咸阳","xianyang"),
        mark("到了咸阳","xianyang","fort","咸阳 · 胡亥继位","秦廷继续征调戍卒","geography","秦都","命令发出"),
        point("目的地是渔阳","yuyang"),
        mark("目的地是渔阳","yuyang","fort","渔阳 · 原定戍地","今北京东北一带","geography","渔阳","原定去向"),
        point("到了今天安徽宿州","daze"),
        planned("目的地是渔阳",["daze","yuyang"],"原定北上 · 渔阳方向","道路走不通"),
        mark("到了今天安徽宿州","daze","person","大泽乡 · 一队北上的戍卒","陈胜、吴广在队里带人","ink","大泽乡","戍卒停留"),
        view("道路走不通","雨阻在大泽乡一带。这支队伍后来没有抵达渔阳。",[117.1,34.3,1.47]),
        mark("道路走不通","daze","wave","大泽乡 · 大雨阻路","《史记》记戍卒估计已误期","blocked","雨阻","担心误期"),
      ],
      sources:[chen,annals,local,yuyang],
    },
    {
      phase:"action",map:"qin",segment:2,regionalCamera:camera("choice",plains,[117.15,33.9,1.50]),
      heading:"他们为什么决定起事",
      when:"前209年 · 大泽乡",area:"大泽乡 · 今安徽宿州南部",sites:["daze"],
      opening:"同屏对读《史记》叙述与云梦出土的秦《徭律》。",
      caption:"《史记》与出土律文对读",
      spoken:[
        say("为什么一场大雨会逼出一场起事？《史记》写他们误期，依法都要被斩。但睡虎地出土的秦简，所存《徭律》对一般服役误期还有申斥和罚甲盾的条文。"),
        say("这条出土律文能不能用到秦二世时这批戍边的人，目前还没有定论。能说清的是，《史记》写陈胜和吴广认为，逃走和起事都可能丢命。"),
        say("《史记》说，吴广平日待人好，士卒多愿跟他。陈胜和吴广杀了押队的两名军官，又借扶苏和楚将项燕的名义号召众人。扶苏正是上一回在上郡被赐死的人。","resolution"),
      ],
      actions:[
        point("一场大雨","daze"),
        mark("依法都要被斩","daze","book","《史记》 · 失期皆斩","这批戍卒在史书中的处境","ink","史书记载","失期皆斩"),
        mark("罚甲盾的条文","daze","tablet","睡虎地秦简 · 《徭律》","一般服役误期有分等处罚","memory","出土律文","还有别种处罚"),
        mark("士卒多愿跟他","daze","person","吴广 · 戍卒多愿跟随","《史记》记吴广平日待人好","ink","吴广","士卒响应"),
        mark("借扶苏和楚将项燕","daze","person","陈胜、吴广 · 号召戍卒","借用扶苏和楚将项燕的名义","army","陈胜、吴广","号召起事"),
      ],
      sources:[chen,law,lawStudy],
    },
    {
      phase:"action",map:"qin",segment:2,regionalCamera:camera("west",localBounds,[117.02,33.48,7.2]),
      heading:"打下蕲县，义军向西到了陈",
      when:"前209年 · 大泽乡至陈县",area:"大泽乡 → 蕲县 → 陈县",sites:["daze","qi","chen"],
      opening:"连线只把史书所记的几个节点和西进方向串起来。",
      caption:"西进路线按已知节点示意 · 县界未绘",
      spoken:[
        say("原来要向北去戍边，现在队伍转向西。起事的人先攻下蕲县，陈胜又派葛婴向蕲县以东攻取地方。"),
        say("主力一路收兵，打到陈县，就是今天河南周口的淮阳。秦的郡守、县令都不在，只有一名守丞领人在城门一带抵抗。守丞战死，义军进了城。"),
        say("陈城的父老和当地有声望的人来议事，劝陈胜称王。陈胜在陈县称王，国号叫张楚。这里从一座秦县，成了反秦队伍发号施令的地方。","resolution"),
      ],
      actions:[
        point("队伍转向西","daze"),
        route("先攻下蕲县",["daze","qi"],"集结攻蕲 · 西向","march",1400,"主力一路收兵"),
        point("先攻下蕲县","qi"),
        mark("先攻下蕲县","qi","fort","蕲县 · 起事后攻下的县","葛婴另从蕲县向东","army","蕲县","县城易手"),
        planned("葛婴向蕲县以东",["qi","qiEast"],"葛婴分兵 · 蕲县以东","主力一路收兵"),
        route("主力一路收兵",["qi","chen"],"主力西行 · 蕲县到陈县","march",3900),
        view("主力一路收兵","地图拉远，向西看陈县。连线只经过这一段讲到的主要节点。",[115.98,33.63,.98]),
        view("打到陈县","陈县在蕲县西边。秦在这里的县城，成了张楚据点。",[115.22,33.67,1.45]),
        point("打到陈县","chen"),
        mark("守丞战死","chen","fort","陈县 · 义军入城","据《史记》，只有守丞领兵抵抗","army","陈县","义军入城"),
        mark("国号叫张楚","chen","person","张楚 · 陈胜在陈称王","陈城父老和当地有声望者劝立","ink","张楚","陈胜称王"),
      ],
      sources:[chen,local,zhoukou],
    },
    {
      phase:"action",map:"qin",segment:2,regionalCamera:camera("spread",plains,[116,34.65,1.17]),
      heading:"陈县派出兵马，各地也有自己的队伍",
      when:"前209年起 · 反秦队伍分路",area:"陈县 · 邯郸 · 沛县 · 吴县",sites:["chen","handan","pei","wu"],
      opening:"从陈县发出的队伍有方向线。沛地与吴地各自起兵，单独点亮。",
      caption:"分开标示张楚派军与各地起兵",
      spoken:[
        say("张楚从陈县派出几路兵。武臣等人北进赵地，打到邯郸以后，武臣自己做了赵王。陈胜派出去的人，后来未必事事听他号令。"),
        say("沛县也有人起来反秦。父老推刘邦领头，称沛公。东南的吴县，项梁和侄子项羽也拉起了队伍。这两处各自起兵，秦朝面对的已不只陈县一支军队。","resolution"),
      ],
      actions:[
        point("张楚从陈县","chen"),
        route("武臣等人北进赵地",["chen","handan"],"张楚遣军 · 武臣北进赵地","march",3400,"沛县也有人"),
        point("打到邯郸","handan"),
        mark("武臣自己做了赵王","handan","person","武臣 · 在邯郸自立为赵王","原由陈胜派往赵地","ink","邯郸","武臣自立"),
        point("沛县也有人","pei"),
        mark("父老推刘邦","pei","person","刘邦 · 沛地父老推为沛公","沛县自行集结兵众","army","沛县","刘邦起兵"),
        point("东南的吴县","wu"),
        mark("项梁和侄子项羽","wu","person","项梁、项羽 · 吴地起兵","秦会稽郡的吴地","army","吴县","项氏起兵"),
      ],
      sources:[chen,han,xiang],
    },
    {
      phase:"action",map:"qin",segment:2,regionalCamera:camera("loss",[106.5,30,119.5,38.6],[113.6,34.8,1.15]),
      heading:"秦军反击，吴广和陈胜相继死去",
      when:"秦二世元年至二年 · 张楚受挫",area:"戏 · 荥阳 · 陈县 · 下城父",sites:["xi","xingyang","chen","chengfu"],
      opening:"周文向西、秦军反击和陈胜退走分开标示。",
      caption:"进退只连史书所载节点 · 下城父为区域标示",
      spoken:[
        say("吴广向西围荥阳，秦将李由守住了城。另一路周文打进关中，一直到了戏。秦二世派章邯带兵迎战，周文一路败退，最后自尽。"),
        say("围荥阳的队伍也出了变故。部将田臧和吴广意见不合，假传陈胜的命令，把吴广杀了。"),
        say("章邯接着攻陈。陈胜手下打了败仗，他离开陈县，去了汝阴。在返回途中，他走到下城父，被自己的车夫庄贾杀害。旧部吕臣后来又率军打回陈城。","resolution"),
      ],
      actions:[
        point("吴广向西围荥阳","chen","xingyang"),
        route("吴广向西围荥阳",["chen","xingyang"],"吴广西进 · 围荥阳","march",2200,"另一路周文"),
        mark("李由守住了城","xingyang","fort","荥阳 · 吴广未能攻下","秦将李由守城","blocked","荥阳","围城未克"),
        point("一直到了戏","xi"),
        route("周文打进关中",["chen","xi"],"周文西进 · 到达戏一带","march",2950,"部将田臧"),
        mark("章邯带兵迎战","xi","soldier","秦军 · 章邯迎战","周文败退","army","戏","秦军反击"),
        mark("假传陈胜的命令","xingyang","person","吴广 · 被部将田臧杀害","围城队伍起了内讧","loss","吴广","死于部将之手"),
        route("章邯接着攻陈",["xi","chen"],"秦军东向 · 章邯攻陈","army",2750,"他离开陈县"),
        point("走到下城父","chengfu"),
        point("去了汝阴","ruyin"),
        route("他离开陈县",["chen","ruyin","chengfu"],"陈胜退走 · 汝阴、下城父","retreat",2600,"吕臣后来又率军"),
        mark("被自己的车夫庄贾杀害","chengfu","person","下城父 · 陈胜遇害","《史记》记车夫庄贾杀陈胜而降秦","loss","陈胜","途中遇害"),
        mark("吕臣后来又率军打回陈城","chen","soldier","陈县 · 吕臣重新攻入","张楚旧部仍在抗秦","army","吕臣","攻回陈城"),
      ],
      sources:[chen,annals,zhoukou,shaanxi,ruyin,oldXingyang],
    },
    {
      phase:"aftermath",map:"qin",segment:2,regionalCamera:camera("handoff",imperial,[114.8,33.8,1.30]),
      heading:"大泽乡的队伍散了，反秦继续",
      when:"前208年至秦亡之际",area:"陈县 · 沛县 · 吴县 · 关中",sites:["chen","pei","wu","bashang"],
      opening:"把陈县、沛地与吴地放回全图。后续由巨鹿、武关和鸿门分别展开。",
      caption:"秦亡之际 · 原秦疆作地理参照",
      spoken:[
        say("《史记》把跟从陈胜起事的普通戍卒只记了一个总数，他们中多数人后来去了哪里，书里没有交代。它记下了那队戍卒怎样起事，也记下了这场反秦并未随陈胜的死而结束。","memory"),
        say("再看沛县和吴县。后来刘邦和项羽在楚怀王旗下分路打秦。刘邦先打进关中，秦王子婴交出了印玺。","resolution"),
        say("共同的对手倒了，关中该归谁？下一篇从这里接着讲。","resolution"),
      ],
      actions:[
        point("普通戍卒","daze","chen"),
        mark("普通戍卒","daze","person","大泽乡 · 同行戍卒","史书留下合数，多数个人去向未详","memory","同行戍卒","去向未详"),
        point("沛县和吴县","pei","wu"),
        view("沛县和吴县","东面的沛县、吴县先后有人起兵。下一篇回看两支队伍如何分头攻秦。",[115.6,33.9,1.15]),
        mark("刘邦先打进关中","bashang","fort","关中 · 刘邦先到","秦王子婴出降","geography","关中","交出印玺"),
        view("刘邦先打进关中","地图往西回到关中。秦亡之际，另一场争夺快要开始了。",[111.1,34.3,1.12]),
        point("刘邦先打进关中","bashang"),
      ],
      relatedStories:[link("chu-han-struggle","从鸿门宴到汉王朝")],
      sources:[chen,han,xiang,zhoukou],
    },
  ],{eraLabel:"秦末",shortLabels:true});
}
