import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const sheGuardianId="emotion-folk-she-guardian";
export const sheGuardianTitle="佘家守墓 · 东花市院门里";
export const yuanTombCoords=[116.43173,39.8936];

const beijingSite=["北京市文物局 · 袁崇焕墓和祠","https://wwj.beijing.gov.cn/bjww/362771/362779/dlpqgzdwwbhdw/523490/index.html"];
const footprint=["OpenStreetMap · 袁崇焕墓和祠院落范围（现代底图）","https://www.openstreetmap.org/way/200571719"];
const courtyard=["北京市纪委监委 · 探访袁崇焕祠与墓","https://www.bjsupervision.gov.cn/gzzc/xcjy/201711/t20171128_39648.html"];
const stonePhoto=["Walter Grassroot 摄 · 袁崇焕墓碑正面","https://commons.wikimedia.org/wiki/File:Yuan_chonghuan-2.jpg"];
const oral=["佘幼芝口述、定宜庄整理 · 2001年访谈及校注","https://www.thepaper.cn/newsDetail_forward_2131558"];
const ming=["《明史》卷二五九 · 袁崇焕传","https://zh.wikisource.org/zh-hans/明史/卷259"];
const visits=["《新京报》· 2019年佘幼芝与女儿访问","https://m.bjnews.com.cn/detail/156956767515728.html"];
const family=["《南方人物周刊》· 家人及跟拍者郑长明的回忆","https://www.nfpeople.com/article/10483"];
const work=["中新网 · 焦颖访谈、1992年和2002年修缮记","https://www.chinanews.com/m/sh/2020/08-21/9271051.shtml"];
const beijingTour=["北京旅游网 · 1952年修葺碑记与现存祠墓","https://s.visitbeijing.com.cn/attraction/120813"];
const dongguanFilm=["东莞市石碣镇 · 2024年赴北京拍摄守墓故事","https://www.dg.gov.cn/shijie/yw/content/post_4215622.html"];
const daughter=["北京日报 · 焦颖回忆母亲并回墓祠祭扫","https://xinwen.bjd.com.cn/content/s660ce35fe4b02feb3a2f5ff5.html"];
const interview=["北京日报 · 焦颖谈录音笔、父母和守墓","https://xinwen.bjd.com.cn/content/s660ca4e4e4b02feb3a2f5c24.html"];
const journey=["江阴市徐霞客研究会 · 徐霞客与静闻西行","https://cnxxk.com.cn/list_16/173.html"];

const loc=(name,coords,source,description,labelSide="right",precision="region")=>
  ({...place(name,coords,source,description,labelSide),precision});
const places={
  palace:loc("故宫 · 北京旧城中轴",[116.3971,39.9174],courtyard,"以故宫标出北京旧城，墓祠在其东南侧。","left"),
  tomb:loc("袁崇焕墓和祠 · 东花市斜街52号",yuanTombCoords,beijingSite,"现址院落的参照点，由文物局地址与现代院落范围互证。"),
  guangqu:loc("广渠门内 · 今广渠门桥西侧",[116.440,39.893],courtyard,"今广渠门内大街东端一带，用于寻找东花市斜街。","left"),
  shijie:loc("广东东莞石碣 · 水南",[113.813,23.113],dongguanFilm,"标袁崇焕家乡、纪念园所在一带。广东宗亲联络线仅表两地关系。","right"),
  jiangyin:loc("江阴 · 长江南岸",[120.28,31.90],journey,"徐霞客故乡。接着听明末徐霞客和静闻去西南的故事。","right"),
  ming1636:loc("明",[114.0,34.7],atlas,"1636年例，为下一篇的明末格局。"),
  qing1636:loc("清（原后金）",[125.0,43.1],atlas,"1636年例，后金改国号为清。"),
  joseon1636:loc("朝鲜",[127.7,38.05],atlas,"1636年例为相邻局势参照。"),
};
const initialTerritories=["ming1636","qing1636","joseon1636"];
const lateMing={initialTerritories,contextMap:{
  replaceTerritories:true,territories:lateMingTerritories,principal:"ming1636",
  references:initialTerritories.map((key,index)=>({place:key,name:places[key].name,
    idleLabel:places[key].name,color:["#b5694d","#866984","#6b8b83"][index]})),
}};
const base={
  map:"today",physical_map:true,mapLayout:"she-guardian",prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[],locatorOverview:"北京东花市斜街 · 现代地点"},
  characterArt:{src:"assets/tour/portraits/she-guardian.svg",cellSize:96,columns:4,
    roles:["ancestor","guardian","writer","daughter"],caption:"身份符号，非人物肖像"},
};
const camera=(key,bounds,start,compactStart)=>({regionalCamera:{id:sheGuardianId+"-"+key,bounds,start,compactStart}});
const oldCity=camera("old-city",[116.31,39.81,116.52,40.00],[116.420,39.934,1.03],[116.421,39.925,.95]);
const courtyardView=camera("courtyard",[116.388,39.856,116.475,39.944],[116.432,39.910,1.04],[116.433,39.910,.91]);
const contacts=camera("contacts",[105.6,19.9,122.9,43.4],[115.01,32.82,.97],[115.13,32.17,.92]);
const handoff=camera("jiangyin",[106.5,28.4,128.0,44.0],[118.25,36.0,.97],[118.61,36.30,.9]);
const mark=(cue,place,label,owner="sg-site")=>({type:"city-control",cue,place,label,owner});
const pan=(cue,guidance,view)=>({...callout(cue,guidance),view});
const art=(cue,state,place="tomb",props={})=>({type:"she-guardian-visual",state,place,cue,locate:false,...props});
const person=(cue,place,name,role,detail,until)=>character(cue,place,name,role,detail,until);
const note="现代地点参照 · 院内格局另作示意";

export function sheGuardianEpisode(quote){
  return episode(places,[
    {
      ...base,...oldCity,phase:"opening",when:"今日寻址 · 北京东城",area:"北京旧城 / 广渠门内 / 东花市",
      heading:"从宁远篇末进东花市，找到这座小院",
      opening:"先在北京旧城找方向，再走进东花市斜街的院落。",
      caption:note,sites:["palace","guangqu","tomb"],
      spoken:[
        say("上一回讲到，守过宁远的袁崇焕在一六三零年死于北京。现在把镜头留在东花市。从故宫往东南，在广渠门里面，东花市斜街五十二号，就是今天的袁崇焕墓和祠。","context"),
        say("从现今的院门往里，先到祠堂，穿过祠堂再往北，才见到墓和墓前的碑。佘家从前就有人住在这个院子里。我们先听他们家是怎么讲的，再看石碑能告诉我们什么。","context"),
      ],
      actions:[
        mark("从故宫往东南","palace","故宫 · 旧城参照"),
        {...arrow("从故宫往东南",["palace","tomb"],"从故宫向东南找东花市 · 方位示意","planned","direction","从现今的院门"),compact:true,directionOverall:true},
        mark("在广渠门里面","guangqu","广渠门内 · 由今地找方向"),
        mark("东花市斜街五十二号","tomb","东花市斜街52号"),
        pan("五十二号","故宫向东南 · 广渠门内的东花市",[116.425,39.917,1.17]),
        art("先到祠堂","gate"),
        art("再往北","backCourt"),
      ],
      sources:[ming,beijingSite,courtyard,footprint],
    },
    {
      ...base,...courtyardView,phase:"action",when:"1630年以后 · 后人讲的旧事",area:"东花市院落",
      heading:"那位最早收葬的人，家里只留下一个称呼",
      opening:"本幕转述佘家口述。图上只标与故事有关的墓祠。",
      evidenceLabel:"家族传述 · 收葬经过未详",caption:"家族传述 · 不画当年的收葬路径",sites:["tomb"],
      spoken:[
        say("佘家相传，袁崇焕被处死后，一位姓佘的先人趁夜收殓，安葬在家里的后院，也把守墓的嘱托传给后人。后人叫他佘义士。佘幼芝小时候，是听伯父一遍遍讲，才记住这段往事。","action"),
        say("她小时候没听懂谋士两个字，还是母亲写给她看的。她记得家里说先祖是谋士，也知道有别的记载称他是仆人。先祖叫什么，家里自己也不知道。最初怎样收殓、从哪里走到院里，没有同时的记录能把这些细节说清。","context"),
      ],
      actions:[
        mark(null,"tomb","东花市 · 家族传述所指","sg-oral"),
        art("一位姓佘的先人","retold"),
        person("后人叫他佘义士","tomb","佘义士","ancestor","族中传下的称呼；姓名无从确认","佘幼芝小时候"),
        art("听伯父一遍遍讲","oralChain"),
        art("母亲写给她看","writtenWord"),
        art("有别的记载","positions"),
        art("没有同时的记录","unknown"),
      ],
      sources:[oral,visits,ming],
    },
    {
      ...base,...courtyardView,phase:"action",when:"1831年 · 道光十一年二月",area:"东花市 · 袁墓前石碑",
      heading:"看碑面，读出年月、署名和正题",
      opening:"碑照和排字对读。碑能确定题名、题写人和落款年月。",
      quote,evidenceLabel:"现场碑刻 · 有实物可对读",caption:"碑在墓前 · 今地参照",sites:["tomb"],
      spoken:[
        say("现在把视线放到墓前的石碑。碑的右边刻着大清道光十一年二月，也就是一八三一年。左边是乡后进吴荣光拜题。正中的七个字，从上往下读。","context"),
        say(quote.text,"quote"),
        say("这块碑告诉我们，到道光年间，这里已有写明墓主的纪念。佘义士的姓名、当年收葬的经过，和家里每一代怎样看守，都不是这块碑记下来的。","memory"),
      ],
      actions:[
        mark(null,"tomb","墓前 · 道光年间石碑","sg-stone"),
        art("碑的右边","dateOnStone"),
        art("左边是","signedStone"),
        art(quote.text,"reading", "tomb",{cueKind:"quote",text:quote.text,material:"she-guardian-stone"}),
        art("这块碑告诉我们","stoneLimits"),
      ],
      sources:[beijingSite,stonePhoto,courtyard,oral],
    },
    {
      ...base,...courtyardView,phase:"action",when:"1952年 · 原址保留与修葺",area:"北京东花市",
      heading:"伯父为保留祠墓奔走，院里又留下另一块碑",
      opening:"墓前的道光碑与祠里的重修碑用途不同。",
      caption:note,sites:["tomb"],
      spoken:[
        say("到了近现代，佘幼芝就在墓旁长大。她后来回忆，一九五二年遇到迁墓安排，伯父很着急，找人争取把墓留在原地。叶恭绰、李济深、章士钊、柳亚子等联名写信，请求保护祠墓。","action"),
        say("祠里今天还能看到一九五二年的重修碑记。李济深撰文，叶恭绰书写。墓前那块碑记墓主，堂里这块碑记重修。两块碑都在同一处院落里。","memory"),
      ],
      actions:[
        mark(null,"tomb","东花市 · 祠墓原址","sg-site"),
        person("佘幼芝就在墓旁长大","tomb","佘幼芝","guardian","幼时从伯父那里听家里怎么守墓"),
        art("伯父很着急","uncle"),
        art("联名写信","petition"),
        art("一九五二年的重修碑记","restorationTablet"),
      ],
      sources:[oral,beijingTour,courtyard,beijingSite],
    },
    {
      ...base,...courtyardView,phase:"action",when:"20世纪后半叶 · 修缮前的奔走",area:"北京东花市 · 家中整理材料",
      heading:"从守着院门，到出门递一封封材料",
      opening:"佘幼芝、焦立江与焦颖亲历的事，从近年的访谈进入。",
      caption:"联系与递交材料用图示 · 未标旧机关址",sites:["tomb"],
      spoken:[
        say("后来墓祠受到破坏，一度成了住着多户人家的院子。佘幼芝记得自己回来看过受损的墓。等能再为修缮说话了，她就往有关部门跑，也请到单位修仪器的文物局工作人员帮她捎过信。","action"),
        say("她的丈夫焦立江起初不理解，后来开始帮忙写材料。女儿焦颖记得，父亲有时下班回来写到深夜，再把母亲叫醒，一起读一遍。佘幼芝还记下去了哪个单位、见了谁、谈了什么。家里留下的，是一次次奔走的记录。","action"),
      ],
      actions:[
        mark(null,"tomb","东花市 · 修缮奔走的起点"),
        art("受损的墓","damage"),
        person("她就往有关部门跑","tomb","佘幼芝","guardian","四处说明墓祠受损，递交修缮材料","她的丈夫焦立江"),
        art("帮她捎过信","carriedLetter"),
        person("她的丈夫焦立江","tomb","焦立江","writer","后来帮助佘幼芝整理、写材料","女儿焦颖记得"),
        art("帮忙写材料","writing"),
        art("去了哪个单位","notebooks"),
      ],
      sources:[oral,family,visits,work],
    },
    {
      ...base,...contacts,phase:"action",when:"修缮奔走期间 · 北京与广东",area:"北京东花市 / 广东东莞",
      heading:"联系到了广东，来看看墓祠的人也多了",
      opening:"两地虚线表示联系。袁氏宗亲、文保部门和家人分别在做什么。",
      caption:"两地之间的联络 · 线路只示联系方向",sites:["tomb","shijie"],
      spoken:[
        say("佘幼芝还通过各方联系广东的袁氏宗亲。有人接到消息，愿意来北京看看墓祠。地图上的广东一端，标的是袁崇焕的家乡东莞石碣。虚线表示南北联络，来往途中经过哪些地方，就不一一指认了。","context"),
        say("后来住处一度也有迁墓的议论。佘幼芝在访谈里说，她反对把墓迁走，希望祠和墓都能在原地修起来。","action"),
      ],
      actions:[
        mark(null,"tomb","北京 · 佘幼芝为原址修缮奔走"),
        mark("家乡东莞石碣","shijie","广东东莞 · 石碣水南","sg-memory"),
        {...arrow("联系广东的袁氏宗亲",["tomb","shijie"],"北京 → 广东 · 联络方向","planned","letter","有人接到消息"),compact:true,directionOverall:true,priorityLabel:true},
        {...arrow("来北京看看墓祠",["shijie","tomb"],"广东 → 北京 · 宗亲来访方向","civilian","party","后来住处"),compact:true,directionOverall:true,priorityLabel:true},
        art("希望祠和墓都能在原地修起来","keepSite"),
      ],
      sources:[family,oral,dongguanFilm],
    },
    {
      ...base,...courtyardView,phase:"aftermath",when:"1992—2006年 · 修缮、开放、列入保护",area:"北京东花市 · 同一处院落",
      heading:"院子修起来了，照看它的人也换了",
      opening:"地图固定在东花市，年份与院落的用途随旁白变化。",
      caption:note,sites:["tomb"],
      spoken:[
        say("一九九二年，有关部门开始修复墓祠。修好墓以后，佘幼芝还会去扫墓、修剪松柏。到二零零二年，祠墓再经大修，开门让公众参观。住在院里的佘家人搬了出去。","resolution"),
        say("二零零六年，袁崇焕墓和祠列入第六批全国重点文物保护单位。文保人员接手院落的日常维护，这处墓祠留在东花市。原来在院里住着照看的日子，到这里变了。","memory"),
      ],
      actions:[
        mark(null,"tomb","东花市 · 原址修缮"),
        art("一九九二年","repair"),
        art("修剪松柏","sweep"),
        art("开门让公众参观","opening"),
        art("搬了出去","movingOut"),
        art("第六批全国重点","protection"),
      ],
      sources:[visits,work,beijingSite,family],
    },
    {
      ...base,...courtyardView,phase:"aftermath",when:"2020年以后 · 焦颖的访问与祭扫",area:"北京东花市",
      heading:"焦颖接着讲母亲做过的事",
      opening:"听见、记录和祭扫，也能把这间院子里的故事接下去。",
      caption:"现址 · 东花市斜街52号",sites:["tomb"],
      spoken:[
        say("二零二零年，佘幼芝去世。女儿焦颖小时候也住在院里，她记得母亲总在为墓祠奔走，自己曾经不理解。后来她买了录音笔，想让母亲每天讲一点，母亲那时已经病重，没能留下这段录音。","memory"),
        say("后来，焦颖把父母写材料、母亲出门奔走的事讲给了采访者。东莞的纪录片《传承与坚守》在二零二四年放映，她是片中的讲述者。同年清明前，她带着鲜花回到这个院子。","memory"),
      ],
      actions:[
        mark(null,"tomb","东花市 · 现存墓祠","sg-memory"),
        person("女儿焦颖","tomb","焦颖","daughter","佘幼芝的女儿，向采访者讲述见过的家中往事"),
        art("买了录音笔","recorder"),
        art("讲给了采访者","interview"),
        art("带着鲜花回到这个院子","flowers"),
      ],
      sources:[work,visits,dongguanFilm,daughter,interview,beijingSite],
    },
    {
      ...base,...handoff,...lateMing,physical_map:false,map:"qing-before",phase:"aftermath",
      when:"回到明末 · 下一篇江阴",area:"北京 / 江阴 · 长江南岸",
      heading:"把时间拨回明末，从北京望向长江边",
      opening:"这是年代和地点的转场。下一篇从徐霞客的故乡江阴起步。",
      caption:"明与清取1636年例 · 连线仅提示下一站",sites:["tomb","jiangyin"],
      relatedStories:[link("emotion-ming-xu-jingwen","徐霞客与静闻")],
      spoken:[
        say("留在东花市的，有墓前的碑，也有佘家人一代一代讲出的往事。接下来把时间拨回明末，从北京往南，找到长江边的江阴。下一篇，跟徐霞客和僧人静闻走一趟远路。","memory"),
      ],
      actions:[
        mark(null,"tomb","北京 · 东花市寻迹点","sg-memory"),
        mark("长江边的江阴","jiangyin","江阴 · 下一篇"),
        {...arrow("从北京往南",["tomb","jiangyin"],"阅读转场 · 北京往南到江阴","planned","direction"),compact:true,priorityLabel:true},
        pan("长江边的江阴","回到明末 · 下一篇从江阴出发",[119.49,33.27,1.11]),
      ],
      sources:[beijingSite,daughter,journey,atlas],
    },
  ],{eraLabel:"晚明故事 · 后世寻迹",shortLabels:true});
}
