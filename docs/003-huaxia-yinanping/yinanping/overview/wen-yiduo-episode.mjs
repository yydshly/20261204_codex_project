import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {cuihuRings} from "./wen-yiduo-cuihu.mjs";

export const wenYiduoId = "emotion-v4-wen-yiduo";
export const wenYiduoTitle = "讲演结束以后 · 闻一多与记下他的人";

const mogao = ["敦煌研究院 · 莫高窟简介","https://www.dha.ac.cn/info/1425/3659.htm"];
const academy = ["云南大学校史网 · 学生社团、联大北返和《学生报》","https://xsw.ynu.edu.cn/info/1013/1551.htm"];
const history = ["云南大学档案馆 · 《云南大学党史知识辑要》第20至21页","https://xsw.ynu.edu.cn/__local/C/5C/B6/B3290F4268320285D40532A576A_8DA2C60D_1698AC2.pdf#page=20"];
const hall = ["云南大学 · 至公堂讲演、何丽芳访谈与刊行记录","https://www.ynu.edu.cn/info/1101/32704.htm"];
const wen = ["清华大学校史馆 · 闻一多生平、学术与社会活动","https://xsg.tsinghua.edu.cn/info/1004/3064.htm"];
const family = ["人民网党史频道 · 李公朴女儿张国男追忆李、闻殉难前后","http://dangshi.people.com.cn/n1/2016/0908/c85037-28701101.html"];
const bookroom = ["华东师范大学 · 早期民盟、北门书屋与《民主周刊》","https://www.ecnu.edu.cn/info/1095/3117.htm"];
const writers = ["中国作家网 · 陈平原《作为演说家的闻一多》","https://www.chinawriter.com.cn/n1/2019/1122/c404064-31469719.html"];
const press = ["1946年7月31日《人民日报》所载新华社南京二十八日电","https://cn.govopendata.com/renminribao/1946/07/31/1/"];
const note = ["西南联大博物馆 · 《闻一多研究动态》所载余丹、文庄、段家陵的记录","https://bwg.ynnu.edu.cn/info/1153/2194.htm"];
const editions = ["中国作家网 · 闻一多讲演的多个记录本及整理","https://www.chinawriter.com.cn/n1/2024/1218/c419387-40384353.html"];
const colleagues = ["清华校友总会 · 昆明的李闻报告会及西仓坡遇刺","https://www.tsinghua.org.cn/info/1023/31234.htm"];
const wreck = ["云南网 · 西仓坡6号闻一多旧居和殉难处","https://yn.yunnan.cn/system/2019/10/31/030508998.shtml"];
const geoWen = ["OpenStreetMap · 西仓坡闻一多先生殉难处","https://www.openstreetmap.org/node/7324570622"];
const geoHall = ["维基共享资源 · 有定位的至公堂实景照片","https://commons.wikimedia.org/wiki/File:云南贡院-至公堂_2024-01-28_06.jpg"];
const geoLake = ["© OpenStreetMap 贡献者 · 翠湖现代水面（ODbL）","https://www.openstreetmap.org/relation/167607"];
const block = ["《人民日报》海外版 · 西南联大文物地图与昆明青云街、北门街史迹","https://paper.people.com.cn/rmrbhwb/pc/attachement/202506/16/11adafdd-42f6-4ab7-8dd6-2aade017fc61.pdf#page=1"];
const next = ["《吕梁市人民政府公报》 · 刘胡兰就义处及保护范围","https://www.lvliang.gov.cn/llxxgk/zfxxgk/xxgkml/zfgb/2025zfgb/d1q/202502/P020250703550206106645.pdf#page=18"];

const places = {
  mogao:place("敦煌莫高窟",[94.803,40.042],mogao,"沿用常书鸿篇末的莫高窟区域。","left"),
  kunming:place("昆明 · 云南大学东陆校区",[102.7021,25.0565],geoHall,"大图用至公堂所在校区定位昆明。","right"),
  cuihu:place("翠湖",[102.70258,25.05147],geoLake,"取翠湖公园所在区域供定位。","right"),
  northGate:place("青云街、北门街一带",[102.7051,25.0544],block,"为翠湖地图东北一带的大致方位。未定位李公朴当晚的遇袭点。","right"),
  gongtang:place("云南大学至公堂",[102.7021,25.0565],geoHall,"位于云南大学东陆校区。用今天的贡院、至公堂位置参照当年会址。","right"),
  xicang:place("西仓坡 · 闻一多殉难处",[102.69799,25.05256],geoWen,"现有殉难处图点是地点参照。联大宿舍旧址在西仓坡6号。","left"),
  wenshui:place("山西文水 · 云周西村",[112.1946,37.3966],next,"下一篇到今文水县刘胡兰村。","right"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"wen-yiduo-"+id,bounds,start,compactStart},
});
const introView = lens("handoff",[90.9,22,108.5,43.3],[99.3,32,.90],[99.5,38,.73]);
const cityView = lens("kunming",[102.59,24.985,102.78,25.125],[102.69,25.055,1.06],[102.699,25.073,.82]);
const local = {
  ...lens("cuihu",[102.687,25.040,102.718,25.067],[102.7016,25.0528,.96],[102.7018,25.060,.78]),
  cityPlan:[{part:"cuihu",paths:cuihuRings}],
};
const finish = lens("next",[99.3,22,117.1,41.9],[107.66,31.31,.88],[106.93,37.12,.78]);
const base = {
  map:"postwar-surrender",segment:0,mapLayout:"wen-yiduo",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{
    src:"assets/tour/portraits/republic-wen-yiduo.svg",cellSize:96,columns:8,
    roles:["professor","educator","reported","student","editor","son","reader","host"],
    caption:"人物头像为身份示意。近图以翠湖及今天尚可核对的校址为参照。会址连线表示先后地点。",
  },
};
const pin = (cue,place,label,owner="place") => ({type:"city-control",cue,place,label,owner:"wen-"+owner});
const actor = (cue,place,name,role,detail,until) => ({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(132,58+name.length*14,58+detail.length*11),
});
const panel = (cue,state,place,extra={}) => ({
  type:"wen-yiduo-visual",cue,state,place,locate:false,panelHeight:extra.material?178:148,...extra,
});
const position = (cue,view,compactView,guidance) => ({type:"guidance",cue,view,compactView,guidance});
const aroundLake = (cue,path,direction) => ({
  ...arrow(cue,path,direction,"wen-sites",null),arrow:false,
  compact:true,priorityLabel:true,channelClearance:12,
});
const openingQuestion = "李公朴先生究竟犯了什么罪而遭此毒手？";

export function wenYiduoEpisode(quote) {
  return episode(places,[
    {
      ...base,...introView,phase:"opening",when:"1946年 · 抗战胜利以后",area:"甘肃敦煌 / 云南昆明",
      heading:"从莫高窟转到抗战胜利后的昆明",
      caption:"敦煌到昆明 · 导览视线转场",sites:["mogao","kunming"],
      opening:"从敦煌往南看西南。地图落到昆明，至公堂就在翠湖北面的云南大学。",
      spoken:[
        say("上一回，在敦煌，有人一笔一笔把壁画摹到纸上。现在把视线往南移，来到一九四六年的昆明。这回留在纸上的，是一场讲演。","context"),
        say("地图上先找翠湖。湖的北面是云南大学，学校里有一座至公堂。七月，有人在这里追悼一位刚刚遇害的人。"),
      ],
      actions:[
        pin(null,"mogao","莫高窟 · 上一回"),panel("在敦煌","mogao","mogao"),
        position("往南移",[102.0,25.86,1.03],[102.18,28.98,.83],"从河西转到昆明。"),
        pin("一九四六年的昆明","kunming","昆明 · 翠湖北面","hub"),panel("一九四六年的昆明","city","kunming"),
        panel("至公堂","city-hall","kunming"),
      ],
      sources:[mogao,hall,academy],
    },
    {
      ...base,...cityView,phase:"action",when:"1945年末至1946年夏",area:"昆明 · 西南联大与云南大学",
      heading:"联大正在北返，昆明仍有人要求停止内战",
      caption:"昆明高校 · 战后背景",sites:["kunming","cuihu"],
      opening:"西南联大师生分批北返，云南大学的学生仍在组织反内战活动。",
      spoken:[
        say("抗战结束，曾南迁的西南联大开始迁回北方。昆明留下的学生，还记得前一年冬天为反对内战走上街头的同伴。到一九四六年夏，内战全面爆发，他们还在要求和平。"),
        say("闻一多写过诗，也是联大中文系的教授。他加入民盟以后，常和李公朴一起公开发言，呼吁停止内战。李公朴也在昆明办过北门书屋，组织读书和社会教育。"),
      ],
      actions:[
        pin(null,"kunming","昆明 · 云南大学","hub"),pin("昆明留下","cuihu","翠湖 · 昆明城北"),
        panel("开始迁回北方","north","kunming"),panel("内战全面爆发","peace","kunming"),
        actor("闻一多写过诗","kunming","闻一多","professor","诗人，西南联大教授","李公朴也在"),
        panel("联大中文系","professor","kunming"),
        pin("北门书屋","northGate","北门街 · 旧地一带"),
        actor("李公朴也在","northGate","李公朴","educator","民盟成员，办过北门书屋"),
        panel("办过北门书屋","bookroom","northGate"),
      ],
      sources:[academy,history,wen,bookroom,colleagues],
    },
    {
      ...base,...local,phase:"action",when:"1946年7月11日晚至12日清晨",area:"昆明北门街、青云街一带",
      heading:"李公朴遇袭，学生把他送到医院",
      caption:"青云街旧地范围 · 遇袭点约示",sites:["northGate","cuihu","gongtang"],
      opening:"校史和家属记录都提到七月十一日遇袭。李公朴到次日清晨去世。",
      spoken:[
        say("七月十一日晚，李公朴和妻子张曼筠回家，经过青云街一带时遇袭。云南大学的校史记得，当时舒宁训、杨实和叶星几名学生把他送去医院。"),
        say("据女儿张国男回忆，李公朴是在十二日清晨去世的。几天以后，昆明学联和民盟云南方面组织了一场报告会，地点定在云南大学至公堂。"),
      ],
      actions:[
        pin(null,"cuihu","翠湖 · 方位参照"),
        pin("青云街一带","northGate","青云街旧地 · 约位","hub"),
        actor("妻子张曼筠","northGate","张曼筠","reported","李公朴的妻子","舒宁训"),
        panel("青云街一带","li-attack","northGate"),
        actor("舒宁训、杨实和叶星","northGate","舒宁训、杨实、叶星","student","云南大学学生，送去医院","十二日"),
        panel("送去医院","first-aid","northGate"),
        panel("十二日清晨","july12","northGate"),pin("报告会","gongtang","至公堂 · 报告会","hub"),
        panel("云南大学至公堂","call","gongtang"),
      ],
      sources:[history,family,hall,block,geoLake],
    },
    {
      ...base,...local,phase:"action",when:"1946年7月15日 · 李公朴报告会",area:"云南大学东陆校区 · 至公堂",
      heading:"至公堂先听家属报告经过",
      caption:"会址今地 · 现代照片",sites:["cuihu","gongtang"],
      opening:"由翠湖推近到至公堂。学生组织主持报告会，李公朴的家人当面讲他遇害的经过。",
      spoken:[
        say("七月十五日，昆明学联的蒋永尊主持报告会。李公朴的夫人张曼筠来到至公堂，向在场的人讲述李公朴遇害的经过。"),
        say("学生、市民和老师都来了。闻一多也到了会场，在报告会上，他起身说话。后来人们把这一段称作最后一次讲演。"),
      ],
      actions:[
        pin(null,"cuihu","翠湖 · 会址以南"),pin(null,"gongtang","云南大学至公堂","hub"),
        actor("蒋永尊","gongtang","蒋永尊","host","昆明学联负责人，主持会议","张曼筠"),
        panel("主持报告会","hall-photo","gongtang",{material:"wen-yiduo-hall"}),
        actor("张曼筠来到","gongtang","张曼筠","reported","报告李公朴遇害经过","闻一多也到了"),
        panel("讲述李公朴遇害","report","gongtang"),panel("学生、市民","audience","gongtang"),
        actor("他起身说话","gongtang","闻一多","professor","在追悼会上即席发言"),
        panel("他起身说话","stand","gongtang"),
      ],
      sources:[history,hall,colleagues,family,geoLake],
    },
    {
      ...base,...local,phase:"action",when:"1946年7月15日 · 至公堂讲演",area:"云南大学至公堂",
      heading:"他问，李公朴究竟犯了什么罪",
      caption:"引文取自当年报刊记录 · MiniMax 朗读",sites:["gongtang"],
      opening:"闻一多公开质问暗杀，接着对在场的昆明青年讲话。",
      spoken:[
        say("据当年新华社发出的讲演记录，闻一多开头追问，公开讲话、写文章的人，为什么会被杀害。记录中有这样一句。"),
        say(openingQuestion,"quote"),
        say("他又提到昆明学生此前的反内战运动。他说联大北返以后，昆明的年轻人还是能站在一起，为死去的人说话。"),
      ],
      actions:[
        pin(null,"gongtang","至公堂 · 讲演会场","hub"),
        actor("闻一多开头","gongtang","闻一多","professor","在至公堂发表讲演"),
        panel("公开讲话","wen-portrait","gongtang",{material:"wen-yiduo-portrait"}),
        panel(openingQuestion,"question","gongtang",{text:openingQuestion}),
        panel("昆明学生此前","appeal","gongtang"),
      ],
      sources:[press,writers,hall,geoLake],
    },
    {
      ...base,...local,phase:"action",when:"1946年7月15日 · 会场笔记",area:"至公堂 / 学生的记录",
      heading:"第一排，有人把话记了下来",
      caption:"何丽芳亲历回忆 · 笔记场景示意",sites:["gongtang"],
      opening:"校史后来访问了记下讲演的人。她叫何丽芳，也是《学生报》的参与者。",
      spoken:[
        say("坐在前排的云大外语系学生何丽芳，后来又叫余丹。她回忆，自己一边听一边快速记录，把笔记交给了身旁的学联成员文庄。"),
        say("文庄看过记录，给报上的文字拟了题。编辑段家陵接手，交去排印。讲演能传出会场，这几个人各做了一段。"),
      ],
      actions:[
        pin(null,"gongtang","至公堂 · 会场","hub"),
        actor("何丽芳","gongtang","何丽芳","student","云大外语系学生，现场笔记","文庄看过"),
        panel("快速记录","notes","gongtang"),panel("把笔记交给了","pass","gongtang"),
        actor("文庄看过","gongtang","文庄","editor","学联成员，审看并拟题","段家陵"),
        panel("拟了题","editor","gongtang"),panel("交去排印","type","gongtang"),
      ],
      sources:[note,hall,academy,geoLake],
    },
    {
      ...base,...local,phase:"resolution",when:"1946年7月15日下午",area:"昆明 / 翠湖西北侧西仓坡",
      heading:"下午开完记者会，回家途中遇害",
      caption:"会场与西仓坡连线 · 中间另有记者会",sites:["gongtang","cuihu","xicang"],
      opening:"当天还有一场记者招待会。地图区分上午的至公堂和下午返家经过的西仓坡。",
      spoken:[
        say("七月十五日下午，闻一多到《民主周刊》社参加记者招待会，继续谈李公朴遇害一事。结束后，他同长子闻立鹤一起回西仓坡宿舍。"),
        say("快到家时，闻一多在西仓坡遭国民党特务枪击，当天去世。同行的闻立鹤也受了重伤，后来活了下来。","resolution"),
      ],
      actions:[
        pin(null,"gongtang","至公堂 · 上午会场"),pin(null,"cuihu","翠湖 · 方位参照"),
        panel("记者招待会","reporters","gongtang"),
        pin("回西仓坡宿舍","xicang","西仓坡 · 返家途中","hub"),
        aroundLake("回西仓坡宿舍",["gongtang","xicang"],"上午会址—返家途中 · 方位"),
        actor("同长子闻立鹤","xicang","闻立鹤","son","与父亲一起回宿舍","遭国民党"),
        panel("快到家时","lane","xicang"),
        panel("当天去世","loss","xicang"),
        panel("后来活了下来","survive","xicang"),
      ],
      sources:[colleagues,family,hall,wreck,history,geoLake],
    },
    {
      ...base,...local,phase:"aftermath",when:"1946年7月至8月",area:"昆明《学生报》 / 重庆《新华日报》 / 昆明《民主周刊》",
      heading:"从笔记到报纸，标题和字句有了不同版本",
      caption:"报刊标题节录 · 网页排印",sites:["gongtang"],
      opening:"七月二十一日首先见报，此后还有不同的记录本和刊本。",
      spoken:[
        say("七月二十一日，昆明学联的《学生报》刊出何丽芳等人整理的记录。文庄从文字里选出的标题，开头就是这几个字。"),
        say(quote.text,"quote"),
        say("后来，重庆《新华日报》和昆明《民主周刊》也刊了记录。不同报纸的题目、取舍和字句有差异。今天读到的讲演，是这些人把当时听见的话整理下来留下的。","memory"),
      ],
      actions:[
        pin(null,"gongtang","昆明 · 从会场到见报","hub"),
        panel("七月二十一日","student-paper","gongtang"),
        panel(quote.text,"headline","gongtang",{text:quote.text}),
        panel("重庆《新华日报》","other-pages","gongtang"),
        panel("题目、取舍","versions","gongtang"),
      ],
      sources:[note,hall,editions,writers,geoLake],
    },
    {
      ...base,...local,phase:"aftermath",when:"1948年 / 今天",area:"昆明 · 至公堂与西仓坡",
      heading:"纸留在读者手里，地点留在昆明",
      caption:"至公堂与西仓坡 · 可寻访地点",sites:["gongtang","xicang","cuihu"],
      opening:"讲演被编入《闻一多全集》。今天还可在昆明寻到会场和他遇害的地方。",
      spoken:[
        say("一九四八年，朱自清主编的《闻一多全集》收到这篇讲演，用的是重庆《新华日报》的记录。从报纸、全集到后来课本，许多读者因此知道了至公堂那天的话。","memory"),
        say("今天到翠湖边，仍能找到至公堂和西仓坡。除了讲的人，也可以记住那位听讲的学生、拿走笔记的人和把它排上报纸的人。"),
      ],
      actions:[
        pin(null,"cuihu","翠湖 · 方位参照"),pin(null,"gongtang","至公堂 · 会场","hub"),
        panel("朱自清主编","collected","gongtang"),
        panel("从报纸、全集","readers","gongtang"),
        pin("至公堂和西仓坡","xicang","西仓坡 · 殉难处","hub"),
        panel("仍能找到","hall-photo","gongtang",{material:"wen-yiduo-hall"}),
        panel("拿走笔记","keep","gongtang"),
      ],
      sources:[editions,hall,wreck,note,geoLake],
    },
    {
      ...base,...finish,phase:"aftermath",when:"下一篇 · 1947年1月",area:"云南昆明 / 山西文水",
      heading:"从昆明的报纸，到文水村里的记忆",
      caption:"昆明到文水 · 导览视线转场",sites:["gongtang","wenshui"],
      opening:"离开昆明，下一篇看1947年山西文水云周西村，乡亲怎样记住刘胡兰。",
      spoken:[
        say("在昆明，那天的话由几个人接手，最后到了读者手里。下一篇把地图拉到山西文水，回到一九四七年一月的云周西村。","memory"),
        say("在那里，还有人记得一个年轻女孩和村里其他几个人的最后一天，她叫刘胡兰。","transition"),
      ],
      actions:[
        pin(null,"gongtang","昆明 · 至公堂"),panel("到了读者手里","keep","gongtang"),
        position("拉到山西文水",[111.96,37.13,1.05],[111.58,40.1,.81],"从云南向北转到山西。"),
        pin("云周西村","wenshui","文水 · 云周西村","hub"),panel("云周西村","next","wenshui"),
      ],
      sources:[hall,academy,next],relatedStories:[link("emotion-v4-liu-hulan","刘胡兰与云周西村")],
    },
  ],{eraLabel:"民国 · 战后昆明",shortLabels:true});
}
