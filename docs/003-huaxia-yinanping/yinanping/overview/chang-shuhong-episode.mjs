import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const changShuhongId = "emotion-horizon-chang-shuhong";
export const changShuhongTitle = "把莫高窟守下来 · 常书鸿与同事";

const wuhu = ["芜湖市人民政府 · 戴安澜归葬小赭山","https://www.wuhu.gov.cn/mlwh/lswh/whmr/20948611.html"];
const career = ["敦煌研究院 · 常书鸿生平与作品","https://www.dha.ac.cn/info/1007/4441.htm"];
const family = ["清华大学 · 常沙娜谈两代人的敦煌情","https://www.tsinghua.edu.cn/info/1182/40486.htm"];
const journey = ["中国军网 · 常书鸿一行从兰州西行，经安西赴敦煌","https://www.81.mil.cn/yljnt_208627/ylml/C/16473178.html"];
const trip = ["《湖南日报》· 一九四三年兰州出发的筹备组","https://res.hndaily.cn/file/news/20240826/cid_92_504931.html"];
const team = ["敦煌研究院 · 筹备委员会与历届领导","https://www.dha.ac.cn/info/1026/7456.htm"];
const museum = ["敦煌研究院院史 · 国立敦煌艺术研究所时期","https://www.dha.ac.cn/info/1006/2239.htm"];
const cuts = ["全国哲学社会科学工作办公室 · 裁撤、改隶的档案研究","https://www.nopss.gov.cn/n1/2019/1212/c417346-31503233.html"];
const overview = ["敦煌研究院 · 莫高窟简介","https://www.dha.ac.cn/info/1425/3659.htm"];
const conditions = ["敦煌研究院 · 苏伯民谈早期积沙、栈道、壁画和彩塑","https://www.dha.ac.cn/info/1021/5335.htm"];
const conservation = ["敦煌研究院 · 文物保护团队与治沙试验","https://www.dha.ac.cn/info/1021/5730.htm"];
const study = ["敦煌研究院 · 早期壁画临摹与彩塑调查","https://www.dha.ac.cn/info/1018/7128.htm"];
const cave285 = ["敦煌研究院 · 莫高窟第285窟","https://www.dha.ac.cn/info/1425/3698.htm"];
const cave45 = ["敦煌研究院 · 莫高窟第45窟彩塑与壁画","https://www.dha.ac.cn/info/1425/3691.htm"];
const duan = ["敦煌研究院 · 段文杰一九四六年赴敦煌及后续临摹研究","https://www.dha.ac.cn/info/1007/4468.htm"];
const ouyang = ["敦煌研究院 · 欧阳琳临摹与西魏第285窟整窟摹本","https://www.dha.ac.cn/info/1007/4487.htm"];
const exhibition = ["清华大学艺术博物馆 · 《花开敦煌》父女摹本展","https://www.artmuseum.tsinghua.edu.cn/xsyj/gk/202001/W020200108856740833819.pdf#page=7"];
const li = ["敦煌研究院 · 李云鹤从事壁画、彩塑修复","https://www.dha.ac.cn/info/1480/4458.htm"];
const fan = ["敦煌研究院 · 樊锦诗与数字敦煌工程","https://www.dha.ac.cn/info/1480/4447.htm"];
const digital = ["敦煌研究院 · 数字敦煌从影像采集到数字档案","https://www.dha.ac.cn/info/1018/7055.htm"];
const wen = ["云南大学校史网 · 闻一多在至公堂的最后一次讲演","https://xsw.ynu.edu.cn/info/1013/1829.htm"];

const places = {
  wuhu:place("安徽芜湖 · 小赭山",[118.376,31.347],wuhu,"沿用戴安澜篇所标的小赭山一带。","right"),
  lanzhou:place("兰州 · 西行出发地",[103.835,36.06],journey,"标兰州城区，无法定位筹备会或乘车上路的具体门牌。","right"),
  anxi:place("安西 · 今瓜州一带",[95.779,40.52],journey,"旧安西县在今瓜州一带，图点为方位参照。","right"),
  dunhuang:place("敦煌 · 城区参照",[94.662,40.142],overview,"以敦煌城区作为城与窟方位的参照，非当年落脚处。","left"),
  mogao:place("莫高窟 · 敦煌城东南",[94.803,40.042],overview,"标莫高窟窟区。各时期影像、洞窟照片与图解以画面说明为准。","right"),
  kunming:place("昆明 · 云南大学至公堂一带",[102.7021,25.0565],wen,"下一篇转到一九四六年的昆明。","right"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"chang-shuhong-"+id,bounds,start,compactStart},
});
const handoff = lens("handoff",[90.7,27.8,124.33,45.25],[108.65,35.59,.96],[107.85,40.0,.74]);
const corridor = lens("corridor",[92.75,34.07,106.58,43.58],[99.48,38.3,.98],[100.28,40.35,.82]);
const cave = lens("cliff",[93.94,39.54,95.67,40.63],[94.77,40.09,.93],[94.83,40.28,.82]);
const exit = lens("exit",[90.97,22.9,106.43,43.61],[99.39,32.6,.88],[99.54,38.29,.73]);
const base = {
  map:"wartime-control",segment:0,mapLayout:"chang-shuhong",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{
    src:"assets/tour/portraits/republic-chang-shuhong.svg",cellSize:96,columns:8,
    roles:["founder","painter","teacher","daughter","scholar","restorer","archaeologist","worker"],
    caption:"人物头像为身份示意。车行路线以河西走廊方向及可核的地名连接，洞窟资料标明照片、局部或复原件。",
  },
};
const pin = (cue,place,label,owner="place") => ({type:"city-control",cue,place,label,owner:"chang-"+owner});
const actor = (cue,place,name,role,detail,until) => ({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(132,58+name.length*14,58+detail.length*11),
});
const route = (cue,path,direction,tone,options={}) => ({
  ...arrow(cue,path,direction,"chang-"+tone,"direction"),
  compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,travelMs:2400,channelClearance:10,...options,
});
const panel = (cue,state,place,properties={}) => ({
  type:"chang-shuhong-visual",cue,state,place,locate:false,panelHeight:properties.material?179:149,...properties,
});
const position = (cue,view,compactView,guidance) => ({type:"guidance",cue,view,compactView,guidance});

export function changShuhongEpisode(quote) {
  return episode(places,[
    {
      ...base,...handoff,phase:"opening",when:"1943年",area:"安徽芜湖 / 甘肃兰州 / 敦煌",
      heading:"从芜湖往西，把时间拨回一九四三年",
      caption:"芜湖到兰州 · 导览视线转场",sites:["wuhu","lanzhou","mogao"],
      opening:"从小赭山把地图拉远。时间回到抗战尚未结束的1943年，沿黄河看兰州。",
      spoken:[
        say("上一回，我们走到芜湖小赭山，远征军的一封家书留给了后来的人。现在把时间拨回一九四三年，把地图向西移到兰州。","context"),
        say("兰州以西，穿过河西走廊就是敦煌。这一回，一群人要到莫高窟去。窟里的画和泥塑，要是继续坏下去，有些东西就再也看不到了。"),
      ],
      actions:[
        pin(null,"wuhu","芜湖 · 小赭山"),panel("芜湖小赭山","wuhu","wuhu"),
        position("向西移",[102.8,36.7,.92],[102.57,40.12,.72],"从长江下游向西，转到兰州和河西走廊。"),
        pin("移到兰州","lanzhou","兰州 · 黄河河谷","hub"),panel("移到兰州","lanzhou","lanzhou"),
        pin("到莫高窟去","mogao","莫高窟 · 兰州以西","hub"),panel("到莫高窟去","mission","mogao"),
      ],
      sources:[wuhu,career,journey,conditions],
    },
    {
      ...base,...corridor,phase:"action",when:"留法期间 / 抗战时期",area:"法国见图录 / 甘肃筹备",
      heading:"一位学油画的人，为什么要进石窟",
      caption:"图录时代的影像 · 1908年考察照片",sites:["lanzhou","mogao"],
      opening:"常书鸿先在法国读到敦煌的图像。回国后，他想让窟里的人和物有地方就地守护。",
      spoken:[
        say("常书鸿留法时学油画。女儿常沙娜后来讲，他在巴黎的旧书摊上见到伯希和的《敦煌图录》。那些从石窟拍下来的画，让他想看看中国的敦煌。"),
        say("回国之后，战事让他和美术学校辗转到重庆。等到有机会去筹备敦煌的研究所，他主张把工作搬到洞窟跟前。人在敦煌，才能常常到窟前查看。"),
      ],
      actions:[
        pin(null,"lanzhou","兰州 · 筹备与出发"),actor("学油画","lanzhou","常书鸿","founder","留法画家，回国后任教","回国之后"),
        panel("巴黎的旧书摊","album","lanzhou"),panel("从石窟拍下来","book-photo","mogao",{material:"chang-mogao-1908"}),
        pin("筹备敦煌","mogao","莫高窟 · 就地保护","hub"),
        panel("常常到窟前查看","on-site","mogao"),
      ],
      sources:[career,family,trip,journey],
    },
    {
      ...base,...corridor,phase:"action",when:"1943年2月至3月下旬",area:"兰州 / 河西走廊 / 安西 / 敦煌",
      heading:"六个人从兰州沿河西走廊西行",
      caption:"据可核节点画走向 · 途中道路示意",sites:["lanzhou","anxi","dunhuang","mogao"],
      opening:"先出兰州，沿河西走廊往西北到安西一带，最后从敦煌去莫高窟。",
      spoken:[
        say("一九四三年二月，常书鸿和龚祥礼、陈延儒等一行六人，坐着旧汽车离开兰州，沿河西走廊往西北走。"),
        say("安西是汽车走到的最后一站，在今天的瓜州一带。此后还要再赶一段路。到三月下旬，他们进了敦煌，终于到了城东南的莫高窟。"),
      ],
      actions:[
        pin(null,"lanzhou","兰州 · 出发","hub"),panel("一行六人","six","lanzhou"),
        actor("龚祥礼","lanzhou","龚祥礼","painter","参加筹备，随队西行","离开兰州"),
        actor("陈延儒","lanzhou","陈延儒","teacher","筹备组同行人员","安西是"),
        route("沿河西走廊",["lanzhou","anxi"],"河西走廊 · 向西北","west"),
        panel("沿河西走廊","truck","lanzhou"),pin("安西是","anxi","安西 · 今瓜州一带","hub"),panel("最后一站","anxi","anxi"),
        pin("进了敦煌","dunhuang","敦煌 · 城区参照"),
        route("再赶一段路",["anxi","dunhuang","mogao"],"由安西到莫高窟 · 方向示意","west",{via:{dunhuang:"进了敦煌",mogao:"城东南的莫高窟"}}),
        pin("城东南的莫高窟","mogao","莫高窟 · 抵达","hub"),panel("到了城东南","arrive","mogao"),
      ],
      sources:[journey,trip,career,cuts,overview],
    },
    {
      ...base,...cave,phase:"action",when:"1943年春 · 初到",area:"敦煌城区 / 莫高窟",
      heading:"城东南的崖壁上，洞窟一层叠一层",
      caption:"现代窟区照片 · 早期险情示意",sites:["dunhuang","mogao"],
      opening:"莫高窟开在敦煌城东南的崖壁上。观察图像，分清窟壁上的画和立在窟中的彩塑。",
      spoken:[
        say("拉近地图，莫高窟在敦煌城区的东南。洞窟开在崖壁上，壁上有画，窟里还有泥塑后再施彩的造像。"),
        say("常书鸿他们初到时，一些下层的洞窟被积沙堵住，栈道坏了。有的壁画脱落，有的彩塑已经倒了。来到这里的工作，先得从这些险情做起。"),
      ],
      actions:[
        pin(null,"dunhuang","敦煌 · 城区"),pin("城区的东南","mogao","莫高窟 · 崖壁上的窟群","hub"),
        panel("洞窟开在崖壁上","cliff-photo","mogao",{material:"chang-mogao-cliff"}),
        panel("泥塑后再施彩","cave-shapes","mogao"),
        panel("积沙堵住","sand-before","mogao"),
        panel("彩塑已经倒了","danger","mogao"),
      ],
      sources:[overview,conditions,study],
    },
    {
      ...base,...cave,phase:"action",when:"1943年筹备 / 1944年正式成立",area:"莫高窟 · 研究所初办",
      heading:"要留下来守窟，就得把人和经费找齐",
      caption:"筹备与正式成立 · 两个时间点",sites:["mogao","dunhuang"],
      opening:"抗战时期招人、筹钱都很难。筹委会和在窟前做事的同事各有分工。",
      spoken:[
        say("筹备委员会由高一涵任主任，常书鸿任副主任，还有王子云等人参加。常书鸿回忆，招人、找器材、筹路费，每一项都难。为了开这一趟，他还办画展筹钱。"),
        say("一九四四年，国立敦煌艺术研究所正式成立，常书鸿做了所长。洞窟有了常驻的机构。接下来，手头的人和东西都要先用在最急的事上。"),
      ],
      actions:[
        pin(null,"mogao","莫高窟 · 就地筹办","hub"),
        panel("高一涵任主任","committee","mogao"),panel("找器材、筹路费","shortage","mogao"),
        panel("办画展筹钱","funds","mogao"),
        panel("正式成立","institute","mogao"),
        actor("做了所长","mogao","常书鸿","founder","首任所长，主持窟区保护"),
      ],
      sources:[team,museum,career,journey],
    },
    {
      ...base,...cave,phase:"action",when:"研究所初创时期",area:"莫高窟 · 窟外保护与窟内调查",
      heading:"先把窟前的沙搬走，再逐窟看",
      caption:"治沙、围护、调查 · 工作示意",sites:["mogao"],
      opening:"先让洞口能通行，挡住人为扰动，再记录每座洞窟里有什么。",
      spoken:[
        say("院史记得，早期的人先清窟前和窟里的积沙，挖防沙沟，还筑起围墙，少让人畜随意进入。风沙挡住洞门时，搬沙就是保护窟里的第一步。"),
        say("窟内的壁画和彩塑，也要分开调查、记录。哪个窟留下什么，哪些部分已经损坏，先看清、记下来，后来的人才能顺着这些记录继续做。"),
      ],
      actions:[
        pin(null,"mogao","莫高窟 · 保护工作现场","hub"),
        panel("清窟前和窟里的积沙","sand-clear","mogao"),
        panel("筑起围墙","barrier","mogao"),
        panel("壁画和彩塑","inventory","mogao"),
        panel("看清、记下来","notebook","mogao"),
      ],
      sources:[conditions,conservation,study,museum],
    },
    {
      ...base,...cave,phase:"action",when:"研究所初办后的几年",area:"莫高窟 · 临摹工作",
      heading:"常沙娜攀着梯子进窟，把设色一层层画下来",
      caption:"常沙娜口述 · 古壁画局部作观察例",sites:["mogao"],
      opening:"少女常沙娜记得，白天爬梯入窟画，傍晚和大家准备颜料。",
      spoken:[
        say("常沙娜后来回忆，自己跟着父亲住到莫高窟。白天攀梯进窟临摹。画唐代人物前，她还跟邵芳学工笔重彩。看准原画的线和颜色，再一层一层摹到纸上。"),
        say("东西不够，傍晚就跟大人学着自制土黄、土红等颜料，纸也用手边能找到的来代替。临摹留下了一份可供比对和研究的图像。"),
      ],
      actions:[
        pin(null,"mogao","莫高窟 · 画架前","hub"),
        actor("常沙娜后来","mogao","常沙娜","daughter","跟着父亲进窟临摹"),
        panel("攀梯进窟","ladder","mogao"),
        panel("跟邵芳学","learn","mogao"),
        panel("看准原画","mural-photo","mogao",{material:"chang-mogao-285"}),
        panel("自制土黄","pigment","mogao"),panel("供比对和研究","copy","mogao"),
      ],
      sources:[family,exhibition,cave285,study],
    },
    {
      ...base,...cave,phase:"action",when:"20世纪40年代以后",area:"莫高窟 · 彩塑记录与壁画临摹",
      heading:"壁上的画可以摹，窟里的彩塑也得查",
      caption:"第45窟彩塑展陈为复原件照片",sites:["mogao"],
      opening:"图中是第45窟彩塑复原件，帮助看清壁画与立体彩塑在同一个洞窟里。",
      spoken:[
        say("再把视线从壁上移到窟里。画面看的是第四十五窟的彩塑复原件。立着的像有体积、有表面颜色，和墙上的画一起组成一个洞窟。"),
        say("老一辈保护人员也调查这些彩塑，把时代、形态和所在的洞窟整理下来。段文杰一九四六年来，欧阳琳第二年也到这里。他们把临摹和记录这些事一笔一笔做了下去。"),
      ],
      actions:[
        pin(null,"mogao","莫高窟 · 洞窟里的工作","hub"),
        panel("彩塑复原件","statue-photo","mogao",{material:"chang-mogao-45"}),
        panel("把时代、形态","clay-record","mogao"),
        actor("段文杰","mogao","段文杰","painter","1946年到研究所","欧阳琳"),
        panel("一九四六年来","duan","mogao"),
        actor("欧阳琳","mogao","欧阳琳","painter","1947年到所，长期临摹"),
        panel("欧阳琳第二年","ouyang","mogao"),
      ],
      sources:[study,cave45,duan,ouyang],
    },
    {
      ...base,...corridor,phase:"action",when:"1945年以后的延续",area:"莫高窟 / 兰州",
      heading:"把摹本带出洞窟，把工作留在敦煌",
      caption:"兰州展出 · 路线只标传播方向",sites:["mogao","lanzhou"],
      opening:"战时经费紧张，一度面临撤并。父女带过摹本到兰州展出，洞窟本身还要有人守。",
      spoken:[
        say("研究所也曾面临撤并。常沙娜记得，父女后来把临摹的画带到兰州展出，让没去过敦煌的人也能见到壁画上的人物和纹样。"),
        say("常沙娜还记得父亲后来信中的叮嘱。"),
        say(quote.text,"quote"),
        say("她后来把在洞窟里学到的纹样用进现代设计。莫高窟也继续有人留下，守着原来的画和塑像。"),
      ],
      actions:[
        pin(null,"mogao","莫高窟 · 摹本来自窟中","hub"),panel("面临撤并","uncertain","mogao"),
        pin("到兰州展出","lanzhou","兰州 · 临摹展","hub"),
        route("把临摹的画带到兰州",["mogao","lanzhou"],"摹本到兰州 · 东行示意","east"),
        panel("到兰州展出","exhibition","lanzhou"),
        panel(quote.text,"quote","mogao",{text:quote.text}),
        panel("用进现代设计","design","mogao"),
      ],
      sources:[family,exhibition,cuts,career],
    },
    {
      ...base,...cave,phase:"resolution",when:"1950年代至今",area:"莫高窟 · 修复与数字档案",
      heading:"有了下一双手，才有下一道工序",
      caption:"后继保护 · 修复与数字采集示意",sites:["mogao"],
      opening:"临摹、记录和物理修复由不同专业接续，后来又有了洞窟影像档案。",
      spoken:[
        say("一九五六年，李云鹤到敦煌，后来长期修复壁画和彩塑。修复人员要研究怎样把已经松动的部分保住，长年面对的还是原壁和原像。"),
        say("一九六三年来的樊锦诗，后来推动把洞窟做成数字档案。今天有人进窟检查，也有人采集影像。让壁画多保存些年，和让更多人看见它，都要有人接着做。","resolution"),
      ],
      actions:[
        pin(null,"mogao","莫高窟 · 后继保护现场","hub"),
        actor("李云鹤","mogao","李云鹤","restorer","1956年来，修复壁画和彩塑","一九六三年"),
        panel("长期修复","repair","mogao"),
        actor("樊锦诗","mogao","樊锦诗","archaeologist","1963年来，推动数字化"),
        panel("做成数字档案","scan","mogao"),panel("采集影像","today","mogao"),
      ],
      sources:[li,fan,digital,conservation],
    },
    {
      ...base,...exit,phase:"aftermath",when:"今天 / 下一篇转回1946年",area:"敦煌莫高窟 / 云南昆明",
      heading:"今天看得到的画，背后有人一代代守",
      caption:"从莫高窟拉远 · 下一篇到昆明",sites:["mogao","kunming"],
      opening:"结束前再看敦煌，之后把时间拨回1946年，走到云南大学至公堂。",
      spoken:[
        say("再回看莫高窟。一九四三年，从兰州过来的是一小队人。如今还能在窟里看到画和塑像，要靠后来许多人接着查、接着修。","memory"),
        say("下一篇，把视线从河西转到昆明，回到一九四六年。我们走到云南大学至公堂，听闻一多最后一次讲演。","transition"),
      ],
      actions:[
        pin(null,"mogao","敦煌 · 莫高窟","hub"),
        panel("回看莫高窟","cliff-photo","mogao",{material:"chang-mogao-cliff"}),
        position("转到昆明",[102.09,25.87,1.09],[102.12,29.14,.8],"从敦煌南转到昆明。"),
        pin("云南大学至公堂","kunming","昆明 · 至公堂","hub"),
        panel("云南大学至公堂","next","kunming"),
      ],
      sources:[overview,journey,digital,wen],relatedStories:[link("emotion-v4-wen-yiduo","闻一多与最后一次讲演")],
    },
  ],{eraLabel:"民国 · 敦煌保护",shortLabels:true});
}
