import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const zuoQuanId = "emotion-exp-zuo-quan";
export const zuoQuanTitle = "左权、麻田和最后一封家书";

const famine = ["中国天气网 · 河南灾荒与陇海铁路","https://www.weather.com.cn/zt/kpzt/1760015.shtml"];
const hq = ["山西省委党史研究院等资料汇编 · 八路军总部在山西的迁驻","https://www.thepaper.cn/newsDetail_forward_11920329"];
const terrain = ["国家档案局 · 浴血奋战档案展，太行反扫荡","https://www.saac.gov.cn/zt/2014-09/15/content_66987.htm"];
const region = ["河北党史 · 十字岭战斗","https://handandangshi.gov.cn/dianxingzhanyi/627.html"];
const matian = ["山西大学 · 左权县麻田镇田野调查，八路军总部旧址","https://mjwx.sxu.edu.cn/tykc/e834925cdb644365bb9a2ff964f34212.htm"];
const matianMap = ["麻田八路军前方总部旧址 · 地图坐标参照","https://zh.wikipedia.org/wiki/%E5%85%AB%E8%B7%AF%E5%86%9B%E5%89%8D%E6%96%B9%E6%80%BB%E9%83%A8%E6%97%A7%E5%9D%80"];
const evasion = ["《澎湃新闻》· 十字岭战斗，群众疏散与机关转移","https://m.thepaper.cn/newsDetail_forward_3070834"];
const battle = ["退役军人事务部 · 左权在十字岭组织突围与殉难","https://www.mva.gov.cn/sy/zt/jnkzsl80zn/shzb/202508/t20250829_509837.html"];
const site = ["《人民日报》· 十字岭突围战纪念园","https://cpc.people.com.cn/n1/2025/0625/c443712-40508668.html"];
const caretaking = ["《解放军报》· 庄子岭李才清一家与涉县一二九师纪念馆所藏麻绳","https://cpc.people.com.cn/n1/2026/0122/c443712-40650365.html"];
const letter = ["《左权家书》2014年版摘录 · 五月二十二日致刘志兰","https://m.ccdi.gov.cn/content/f6/40/9178.html"];
const transcript = ["共产党员网 · 1942年5月22日左权致刘志兰信全文","https://www.12371.cn/2019/07/05/ARTI1562314456336261.shtml"];
const family = ["《党史文汇》· 家书中的抗战名将左权","https://dangshi.people.com.cn/n1/2016/0817/c85037-28642047.html"];
const saved = ["中央纪委国家监委网站 · 刘志兰保存左权家书","https://www.ccdi.gov.cn/lswh/shijian/201706/t20170601_121622.html"];
const display = ["中国人民抗日战争纪念馆馆长访谈 · 左权家书展陈","https://www.ztszx.gov.cn/news/szdt/detail/5556.html"];
const jizhong = ["国防部 · 冀中平原与冉庄地道战遗址","https://www.mod.gov.cn/gfbw/gfjy_index/16394749.html"];

const places = {
  luoyang:place("洛阳 · 陇海铁路",[112.44,34.68],famine,"接河南饥荒篇末，以洛阳城区为参照。","left"),
  matian:place("麻田 · 当时的山西辽县",[113.510,36.788],matianMap,"以麻田八路军前方总部旧址为参照。左权写信的房间未定位。","left"),
  liaoxian:place("辽县 · 今左权县",[113.36,37.08],site,"县城参照。1942年辽县改名为左权县。","left"),
  wuxiang:place("武乡 · 总部曾驻",[112.86,36.84],hq,"标当时八路军总部先后驻过的武乡县一带，非旧址精确位置。","left"),
  shexian:place("涉县 · 一二九师师部所在县",[113.69,36.56],hq,"标涉县城区所在区域。一二九师师部旧址在赤岸村，非城区点位。","right"),
  shiziling:place("十字岭 · 北艾铺与南艾铺之间",[113.689,36.831],evasion,"据晋冀交界、麻田以东以及两村之间的记载作区域约位，不指殉难处或公园入口的坐标。","right"),
  outside:place("包围圈外 · 方向示意",[113.804,36.918],region,"在地图上表示越出合围区域的总体趋向，未给任一分队确定出山口或终点。","right"),
  zhuang:place("庄子岭 · 涉县大岩村一带",[113.744,36.766],caretaking,"以涉县北部山地表示李才清一家照护伤病员的区域，未标山洞、房屋和救护地点。","right"),
  yanan:place("延安 · 陕西",[109.49,36.59],transcript,"刘志兰与左太北当时在延安，标延安城区。","left"),
  ranzhuang:place("冉庄 · 河北清苑",[115.366,38.671],jizhong,"下一篇转向冀中平原。","right"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"zuo-quan-"+id,bounds,start,compactStart},
});
const handoff = lens("handoff",[106,32.25,115,38.2],[112,35.23,1.06],[111.7,37.36,.78]);
const taihang = lens("taihang",[112.28,35.84,114.56,37.7],[113.42,36.76,.93],[113.44,37.25,.75]);
const letterView = lens("letter",[108.77,35.82,114.15,37.66],[111.53,36.75,.93],[111.53,37.72,.76]);
const ridge = lens("ridge",[112.94,36.37,114.34,37.31],[113.59,36.84,.97],[113.60,36.98,.86]);
const close = lens("close",[113.15,36.42,114.15,37.14],[113.62,36.83,1.03],[113.64,36.88,.91]);
const memory = lens("next",[111.6,35.45,116.72,40.0],[114.35,37.15,.92],[114.28,38.65,.71]);
const base = {
  map:"wartime-control",segment:0,mapLayout:"zuo-quan",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{
    src:"assets/tour/portraits/republic-zuo-quan.svg",cellSize:96,columns:8,
    roles:["chief","mother","child","commander","guard","villager","wounded","editor"],
    caption:"人物为身份示意。转移路线以山地之间的方位表示，不能定位到个人走过的小路。",
  },
};
const pin = (cue,place,label,owner="place") => ({type:"city-control",cue,place,label,owner:"zuoquan-"+owner});
const actor = (cue,place,name,role,detail,until) => ({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(126,55+name.length*14,55+detail.length*11),
});
const route = (cue,path,direction,tone,until,options={}) => ({
  ...arrow(cue,path,direction,"zuoquan-"+tone,"direction",until),
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,travelMs:2200,channelClearance:10,...options,
});
const panel = (cue,state,place,properties={}) => ({
  type:"zuo-quan-visual",cue,state,place,locate:false,panelHeight:144,...properties,
});
const position = (cue,view,compactView,guidance) => ({type:"guidance",cue,view,compactView,guidance});

export function zuoQuanEpisode(quote) {
  return episode(places,[
    {
      ...base,...handoff,phase:"opening",when:"1942年5月",area:"河南洛阳 / 山西辽县麻田",
      heading:"从陇海铁路，把时间拨回太行山",
      caption:"河南转山西 · 导览转场",sites:["luoyang","matian"],
      opening:"离开洛阳的陇海线，往北回到太行山。时间稍往前拨，去看一九四二年五月的一次转移。",
      spoken:[
        say("上一回，我们沿陇海铁路跟着逃荒的人走到陕西。现在把地图从河南洛阳往北移，时间拨回一九四二年五月。","context"),
        say("在山西辽县的麻田，驻着八路军前方总部。白天在那里处理战事的左权，有一天晚上还在给延安的妻子写信。三天以后，他没能再回来。"),
      ],
      actions:[
        pin(null,"luoyang","洛阳 · 陇海铁路","hub"),panel("陇海铁路","rail","luoyang"),
        position("往北移",[113.07,36.22,1.09],[113.07,37.35,.78],"由洛阳转向太行山区。"),
        pin("辽县的麻田","matian","麻田 · 山西辽县","hub"),panel("辽县的麻田","turn","matian"),
        actor("的左权","matian","左权","chief","八路军副参谋长"),
        panel("妻子写信","letter","matian"),
      ],
      sources:[famine,hq,matian,transcript],
    },
    {
      ...base,...taihang,phase:"action",when:"1940年末至1942年",area:"武乡 / 辽县麻田 / 河北涉县",
      heading:"前方总部为什么在麻田",
      caption:"太行区的主要驻地 · 县域关系示意",sites:["wuxiang","liaoxian","matian","shexian"],
      opening:"看清清漳河从太行山谷穿过的地方，麻田就在这片晋冀交界的山地。",
      spoken:[
        say("八路军前方总部要指挥华北各地抗日，以前在山西武乡一带驻过。后来到了辽县，驻在清漳河谷的麻田。"),
        say("这里向东、向南能联系河北的根据地。看麻田东南的涉县，一二九师师部就在那个县。太行的山谷能隐蔽机关，也有与各部联络的条件。"),
        say("村里有总部的人，也有前来工作、办报和运送物资的人员。左权是八路军副参谋长，他常在这里协助彭德怀处理前方军务。"),
      ],
      actions:[
        pin("山西武乡","wuxiang","武乡 · 总部曾驻"),panel("山西武乡","hq","wuxiang"),
        pin("到了辽县","liaoxian","辽县 · 今左权县"),pin("清漳河谷","matian","麻田 · 清漳河谷","hub"),
        panel("清漳河谷","valley","matian"),pin("涉县","shexian","涉县 · 一二九师","hub"),
        panel("一二九师","connect","shexian"),panel("办报","offices","matian"),
        actor("副参谋长","matian","左权","chief","负责前方军务","彭德怀"),
        actor("彭德怀","matian","彭德怀","commander","八路军副总司令"),
        panel("协助彭德怀","staff","matian"),
      ],
      sources:[hq,terrain,region,matian,site],
    },
    {
      ...base,...letterView,phase:"action",when:"1940年夏末起",area:"晋东南 / 陕西延安",
      heading:"一个在太行，两个在延安",
      caption:"两地为家庭分居示意 · 不绘行程",sites:["matian","yanan"],
      opening:"左权家里的三个人，已经分开二十一个月。先看这封信为什么要送到延安。",
      spoken:[
        say("一九四〇年夏末，刘志兰带着还很小的女儿左太北去了延安。左权留在晋东南。后来，刘志兰在延安学习，女儿住在保育院。一家三口就靠来信知道彼此的消息。"),
        say("到了五月，刘志兰听说延安有遭空袭的可能，发来电报问，如果有变故，女儿该怎么办。电报到的时候，太行山这边也在准备应付日军扫荡。"),
      ],
      actions:[
        pin(null,"matian","晋东南 · 左权","hub"),panel("夏末","separate","matian"),
        pin("去了延安","yanan","延安 · 刘志兰与太北","hub"),
        actor("去了延安","yanan","刘志兰","mother","去延安学习","保育院"),
        actor("保育院","yanan","左太北","child","家里叫她北北","刘志兰听说"),
        panel("保育院","nursery","yanan"),panel("发来电报","telegram","yanan"),
        panel("日军扫荡","closein","matian"),
      ],
      sources:[transcript,letter,family,terrain],
    },
    {
      ...base,...letterView,phase:"action",when:"1942年5月22日晚",area:"麻田总部一带 / 延安保育院",
      heading:"什么时候才能相聚",
      caption:"家书原文节录 · 网页排印",sites:["matian","yanan"],
      opening:"这封信是写给刘志兰的，里面有一大段都在问女儿北北。",
      spoken:[
        say("五月二十二日晚，左权提笔回信。他请刘志兰有空去保育院看看太北，回信时多说些孩子的近况。"),
        say("他想象北北一会儿爬进妈妈怀里，一会儿又爬进爸爸怀里。写到这里，他问起什么时候才能相聚。"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"matian","麻田 · 左权写信","hub"),pin(null,"yanan","延安 · 刘志兰与太北"),
        actor("提笔回信","matian","左权","chief","五月二十二日晚"),
        panel("提笔回信","writing","matian"),panel("保育院看看","child","yanan"),
        actor("去保育院","yanan","刘志兰","mother","太北的母亲","写到这里"),
        panel("他想象","imagine","yanan"),
        panel(quote.text,"quote","matian",{text:quote.text}),
      ],
      sources:[letter,transcript],
    },
    {
      ...base,...letterView,phase:"action",when:"1942年5月22日晚",area:"麻田 / 延安",
      heading:"写完家里的事，信末提到准备搬家",
      caption:"五月二十二日家书 · 内容节录",sites:["matian","yanan"],
      opening:"他把遇到变故时如何安置女儿的决定托给刘志兰，信末才说到总部准备转移。",
      spoken:[
        say("说到万一出了变故，左权把怎样安置孩子的决定交给刘志兰。他还叮嘱，不要因为照顾孩子耽误她的行动和学习。"),
        say("末尾，他写下：明日准备搬家了。这是信里交代的计划。写完后的第三天，他到了十字岭。"),
      ],
      actions:[
        pin(null,"yanan","延安 · 家书寄往这里"),pin(null,"matian","麻田 · 总部","hub"),
        panel("安置孩子","decide","yanan"),
        actor("交给刘志兰","yanan","刘志兰","mother","决定如何安置孩子"),
        panel("明日准备搬家了","postscript","matian"),
        pin("他到了十字岭","shiziling","十字岭 · 区域约位"),
      ],
      sources:[letter,transcript,battle],
    },
    {
      ...base,...ridge,phase:"action",when:"1942年5月19日至24日",area:"麻田 / 晋冀交界",
      heading:"扫荡迫近，机关和群众分散",
      caption:"机关转移的大致方向 · 未复原山路",sites:["matian","shiziling"],
      opening:"随着日军逼近，机关着手转移，老弱妇幼也分散到山地隐蔽。",
      spoken:[
        say("五月十九日，日军开始向太行根据地扫荡，几路部队逼近。当地一些机关陆续转移，老弱妇幼也分散到山里隐蔽。"),
        say("二十四日夜前后，仍在附近的总部和北方局等机关人员，陆续向晋冀交界移动。跟在队伍里的，有做后勤、医护和报社工作的人。他们到十字岭一带，各队走过的小路已难一一辨清。"),
      ],
      actions:[
        pin(null,"matian","麻田 · 总部","hub"),panel("几路部队逼近","closein","matian"),
        panel("机关陆续转移","disperse","matian"),
        actor("老弱妇幼","matian","当地群众","villager","分散进山隐蔽","交界移动"),
        panel("老弱妇幼","shelter","matian"),
        route("向晋冀交界移动",["matian","shiziling"],"向东 · 往晋冀交界（示意）","move"),
        actor("后勤、医护和报社","shiziling","随行机关人员","editor","后勤、医护、报社"),
        pin("十字岭一带","shiziling","十字岭 · 区域约位","hub"),
        panel("各队走过","approximate","shiziling"),
      ],
      sources:[terrain,evasion,caretaking,region],
    },
    {
      ...base,...ridge,phase:"action",when:"1942年5月25日",area:"晋冀交界 / 十字岭",
      heading:"一部分先突出去，左权留在岭上",
      caption:"分路突围 · 路径与出山口未详",sites:["matian","shiziling","shexian"],
      opening:"山上仍有机关和后勤人员。几路分开走，才能让更多人出去。",
      spoken:[
        say("二十五日，形势越来越紧，山上还有许多非战斗人员。彭德怀和左权组织各部抢时间分路转移。"),
        say("彭德怀、罗瑞卿带一部分总部和北方局人员突了出去。左权还留在十字岭一带，指挥剩下的人员转移，掩护仍没有脱险的队伍。"),
      ],
      actions:[
        pin(null,"matian","麻田 · 总部"),pin(null,"shexian","涉县 · 东南方"),
        pin(null,"shiziling","十字岭 · 区域约位","hub"),
        actor("非战斗人员","shiziling","仍在岭上的机关人员","editor","分批撤离","彭德怀、罗瑞卿"),
        panel("分路转移","split","shiziling"),
        actor("彭德怀、罗瑞卿","outside","彭德怀、罗瑞卿","commander","带部分人员先撤","左权还留"),
        route("突了出去",["shiziling","outside"],"分路撤出 · 走向示意","out"),
        panel("突了出去","out","outside"),
        actor("左权还留","shiziling","左权","chief","留下掩护转移"),
        panel("掩护仍没有","cover","shiziling"),
      ],
      sources:[terrain,region,battle,["山西高校网络思想政治工作中心 · 太行绝境中，左权掩护机关突围","https://sxgxwlsz.tyut.edu.cn/info/1012/18119.htm"]],
    },
    {
      ...base,...close,phase:"resolution",when:"1942年5月25日",area:"十字岭",
      heading:"十字岭上，左权牺牲了",
      caption:"十字岭为事件区域 · 未标殉难点",sites:["shiziling"],
      opening:"左权在组织剩下的人员转移时，被炮弹击中，年仅三十七岁。",
      spoken:[
        say("在十字岭，左权还在指挥后勤等人员撤离。一发炮弹落下来，他被击中牺牲，只有三十七岁。","resolution"),
        say("同一次反扫荡中，《新华日报》华北版社长何云也牺牲了。走散的人和受伤的人，还要在这片山里想办法活下去。"),
      ],
      actions:[
        pin(null,"matian","麻田 · 总部"),pin(null,"shiziling","十字岭 · 区域约位","hub"),
        actor("还在指挥","shiziling","左权","chief","掩护后勤等人员","三十七岁"),
        panel("被击中牺牲","loss","shiziling"),
        panel("社长何云","he-yun","shiziling"),
        panel("受伤的人","wounded","shiziling"),
      ],
      sources:[battle,region,evasion,site,caretaking,["《新华日报》· 华北版社长何云与五月反扫荡","https://xh.xhby.net/pc/con/202105/27/content_927426.html"]],
    },
    {
      ...base,...close,phase:"aftermath",when:"1942年5月",area:"太行山 · 涉县庄子岭一带",
      heading:"山里有人放下一根麻绳",
      caption:"李才清一家救护伤病员 · 位置约示",sites:["shiziling","zhuang"],
      opening:"靠当地人的接应，一些没能随大队转移的伤病员在山中躲过了搜捕。",
      spoken:[
        say("把视线移到河北涉县的庄子岭。据后来留下的记载，李才清一家用平日采药的麻绳送伤病员下去，她的大儿子郭喜在山洞口接应。"),
        say("夜里，李才清又用陶罐给伤病员送小米粥。后来伤病员归队，那根绳还留下一截，今天保存在涉县八路军一二九师纪念馆。","memory"),
      ],
      actions:[
        pin(null,"shiziling","十字岭 · 区域约位"),pin(null,"shexian","涉县 · 县域参照"),
        pin("河北涉县的庄子岭","zhuang","庄子岭 · 区域约位","hub"),
        actor("李才清一家","zhuang","李才清","villager","照护避难的伤病员","郭喜在山洞口"),
        actor("郭喜在山洞口","zhuang","郭喜","guard","李才清的儿子","给伤病员送"),
        actor("给伤病员送","zhuang","李才清","villager","夜里送小米粥"),
        panel("采药的麻绳","rope","zhuang"),
        panel("小米粥","porridge","zhuang"),panel("保存在涉县","rope-memory","zhuang"),
      ],
      sources:[caretaking,region],
    },
    {
      ...base,...letterView,phase:"aftermath",when:"1942年以后 / 1982年",area:"山西麻田 / 陕西延安",
      heading:"信到了，写信的人再没回来",
      caption:"家书保存与移交 · 不标投递路线",sites:["matian","yanan"],
      opening:"刘志兰后来把家书交给长大后的左太北。两地间留下的是信上的字。",
      spoken:[
        say("在延安，刘志兰先得知左权牺牲，后来才收到了信。她把这些信留了下来。"),
        say("一九八二年，刘志兰把保存多年的家书交给左太北。信里那个还要去保育院探望的孩子，后来接过了这一叠信。","memory"),
      ],
      actions:[
        pin(null,"matian","麻田 · 写信地"),pin("在延安","yanan","延安 · 收信地","hub"),
        actor("在延安","yanan","刘志兰","mother","收到信，保存下来","把保存多年"),
        panel("收到了信","arrived","yanan"),
        panel("一九八二年","kept","yanan"),
      ],
      sources:[transcript,saved,display],
    },
    {
      ...base,...memory,phase:"aftermath",when:"1942年9月至今",area:"山西左权 / 河北冉庄",
      heading:"辽县有了新名字，地图再往东",
      caption:"十字岭纪念地 · 下一篇到冀中平原",sites:["liaoxian","shiziling","ranzhuang"],
      opening:"在十字岭，今天还可以寻访那次突围留下的纪念地。离开太行，下一篇到冀中平原。",
      spoken:[
        say("一九四二年九月，辽县改名左权县。今天到麻田附近的十字岭，还能看到纪念那次转移和牺牲的地方。","memory"),
        say("下一篇，从太行山往东到河北清苑的冉庄，看冀中平原的村民怎么在地底下给自己留出一条路。","transition"),
      ],
      actions:[
        pin(null,"liaoxian","辽县 · 今左权县","hub"),panel("改名左权县","county","liaoxian"),
        pin("麻田附近的十字岭","shiziling","十字岭 · 可寻访"),panel("还能看到","memory","shiziling"),
        position("太行山往东",[114.73,37.84,.98],[114.62,39.01,.72],"由太行山地转向冀中平原。"),
        pin("清苑的冉庄","ranzhuang","冉庄 · 河北清苑","hub"),panel("清苑的冉庄","next","ranzhuang"),
      ],
      sources:[site,region,jizhong],relatedStories:[link("emotion-fl-jizhong-tunnels","冀中地道")],
    },
  ],{eraLabel:"民国 · 抗日战争",shortLabels:true});
}
