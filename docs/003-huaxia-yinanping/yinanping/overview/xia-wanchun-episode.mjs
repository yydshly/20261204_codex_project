import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const xiaWanchunId="emotion-hero-xia-wanchun";
export const xiaWanchunTitle="夏完淳 · 从松江到南京的一封家书";

const letter=["夏完淳《狱中上母书》传世文本","https://zh.wikisource.org/wiki/獄中上母書"];
const letterEdition=["《狱中上母书》选读 · 繁简正文与拼音","https://dhjhkxawhe8q4.cloudfront.net/cup-wp/wp-content/uploads/2021/12/16074733/C15.5_PDF_HTRCP.pdf"];
const poem=["夏完淳《别云间》","https://zh.wikisource.org/zh-hans/別雲間"];
const ming=["《明史》卷二七七 · 陈子龙、夏允彝","https://zh.wikisource.org/wiki/明史/卷277"];
const biography=["汪端《明三十家诗选》· 夏完淳","https://www.shidianguji.com/book/7441229960607432714/chapter/1l70npz4hwe2b"];
const songjiangYearbook=["《松江年鉴2019》· 夏氏父子墓及生平","https://www.songjiang.gov.cn/sjsz/sjnj/sjnj2019/files/basic-html/page346.html"];
const qingCases=["严志雄《陈寅恪论钱谦益「推崇曹能始踰越分量」考辨》· 顺治四年苏松案情","https://www.litphil.sinica.edu.tw/bulletin/55/55-83-135.pdf#page=18"];
const luCourt=["浙江台州地方志 · 清初鲁王监国与入海","https://tzsz.zjtz.gov.cn/art/2013/6/19/art_1229142738_54435193.html"];
const manuscripts=["《夏内史集》卷九及附录 · 《遗夫人书》、方授《南冠草序》","https://upload.wikimedia.org/wikipedia/commons/c/c6/SSID-13392043_夏內史集_附錄.pdf#page=83"];
const editions=["中国作家网 · 《南冠草》与《夏完淳集》","https://image.chinawriter.com.cn/n1/2026/0824/c442005-40784823.html"];
const court=["故宫博物院 · 南明弘光政权及其覆灭","https://www.dpm.org.cn/court/event/159031.html"];
const qiandengMuseum=["苏州市园林和绿化管理局 · 顾炎武故居","https://ylj.suzhou.gov.cn/szsylj/ylml/201912/e0dc20667d524d21846785f0bdff829b.shtml"];
const following=["《清史稿》· 张煌言、李定国","https://www.shidianguji.com/zh/book/LS0025/chapter/1kt95ntvvang6"];

const sites={
  qiandeng:place("昆山千灯 · 上一篇",[121.003,31.273],qiandengMuseum,"前篇寻迹点。千灯到松江的箭头表示地图移向下一篇。","left"),
  songjiang:place("松江 · 今上海松江旧城一带",[121.23,31.00],songjiangYearbook,"华亭县是当时松江府的首县。点位用于辨认故里，逮捕处与夏宅未定位。","right"),
  suzhou:place("苏州 · 清军控制",[120.62,31.30],qingCases,"苏松指苏州、松江。两处是同一批追查所波及的地区。","left"),
  taihu:place("太湖一带 · 抗清活动",[120.16,31.20],biography,"传记记夏完淳先后从陈子龙、吴易等。图点在湖区，所驻营地不详。","left"),
  coastal:place("浙东外海 · 南明联系方向",[122.25,29.77],luCourt,"以浙东外海标示联络方向。鲁王在浙东失守后辗转沿海，图上未钉定他当时的行在。","right"),
  nanjing:place("南京 · 清初改称江宁",[118.80,32.05],biography,"夏完淳被押赴金陵，即南京。这里只标城域，囚所不定位。","left"),
  tomb:place("荡湾村一带 · 夏氏父子墓",[121.115,31.05],songjiangYearbook,"墓地在今上海松江小昆山镇荡湾村北。坐标为村北一带约位。","left"),
};

const base={map:"qing-south",segment:1,physical_map:false,mapLayout:"xia-wanchun",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"}};
const camera=(name,bounds,start,compactStart)=>({regionalCamera:{id:xiaWanchunId+"-"+name,bounds,start,compactStart}});
const estuary=camera("estuary",[117.87,29.1,123.64,33.2],[120.60,31.27,1.04],[120.76,31.31,.93]);
const hometown=camera("home",[119.44,30.20,122.08,32.14],[120.76,31.14,1.04],[120.85,31.26,.94]);
const prison={...camera("prison",[117.72,31.39,119.84,32.81],[118.89,32.04,1.14],[118.84,32.13,1.02]),
  physical_map:true,initialTerritories:[],contextMap:{replaceTerritories:true,references:[]},
  fullMapContext:{contextMap:null,initialTerritories:undefined}};
const memory=camera("memory",[120.63,30.72,121.54,31.63],[121.13,31.15,1.11],[121.15,31.19,1.00]);

const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const move=(cue,path,direction,tone,until,traveler="direction")=>({...arrow(cue,path,direction,tone,traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3150});
const paper=(cue,state,site="nanjing")=>({type:"xia-wanchun-visual",cue,state,place:site,locate:false,panelHeight:143});
const mapNote="江南格局用南京失守后的年例参照 · 地点随1647年旁白推进";
const prisonNote="南京与江宁为同一座城 · 囚所和家人的住处不定位";

export function xiaWanchunEpisode(quote){
  return episode(sites,[
    {
      ...base,...estuary,phase:"opening",when:"1647年 · 南京失守两年以后",area:"昆山 / 松江 / 太湖 / 浙东外海",
      heading:"从昆山往东南，来到1647年的松江", caption:mapNote,
      opening:"先辨长江下游的南京、苏州、松江，再看仍有人活动的太湖和沿海。",
      sites:["qiandeng","songjiang","nanjing","suzhou","taihu","coastal"],
      spoken:[
        say("上一篇停在昆山千灯。把地图往东南移，就是今天上海的松江。夏完淳是松江府华亭县人。故事到了一六四七年，南京失守已有两年，南京、苏州和松江都在清廷控制下。","context"),
        say("但太湖和沿海还有人抗清。明朝的鲁王朱以海曾在浙江绍兴主持政事，陆上失守后，他辗转到了海上。江南还有人想和沿海的队伍接上。夏完淳就在其中。"),
      ],
      actions:[
        mark(null,"qiandeng","昆山千灯 · 上一篇"),
        move("地图往东南移",["qiandeng","songjiang"],"东南 ↘ 从千灯找松江","planned","南京失守"),
        mark("今天上海的松江","songjiang","松江 · 华亭一带"),
        orient("今天上海的松江","从昆山东南方找到松江；箭头表示镜头方向",[121.12,31.15,1.11]),
        mark("南京失守","nanjing","南京 · 清接掌","qing"),
        mark("苏州和松江","suzhou","苏州 · 清接掌","qing"),
        mark("都在清廷控制下","songjiang","松江 · 清接掌","qing"),
        mark("太湖和沿海","taihu","太湖 · 抗清活动一带","guard"),
        mark("辗转到了海上","coastal","浙东外海 · 南明活动方向","guard"),
        orient("辗转到了海上","向东南看沿海，点位只指联络方向",[120.95,30.93,1.06]),
      ],sources:[court,qingCases,luCourt,songjiangYearbook,qiandengMuseum],
    },
    {
      ...base,...hometown,phase:"action",when:"回到1645年 · 父子与师生",area:"松江 / 太湖",
      heading:"父亲去世后，他继续跟着老师奔走",caption:"松江与太湖按区域定位 · 无确切营址",
      opening:"用松江标父子、师生，用太湖标有文献记载的活动区域。",
      sites:["songjiang","taihu"],
      spoken:[
        say("先把时间拨回两年。夏允彝是夏完淳的父亲，做过明朝地方官。陈子龙既是夏允彝的同乡和朋友，也是夏完淳的老师。南京失守后，夏完淳跟着父亲和老师参与松江一带的抗清。"),
        say("当地抗清失利，夏允彝投水而死。按后来的传记，夏完淳又跟陈子龙在太湖一带起事，后来给太湖义军出主意。夏完淳在狱中回想这段日子时，把继续起事与父亲的死连在一起，说自己还想恢复明朝。"),
      ],
      actions:[
        mark(null,"songjiang","松江 · 夏、陈故里"),
        character("夏允彝是夏完淳的父亲","songjiang","夏允彝","official","曾任明朝长乐知县","陈子龙既是"),
        character("陈子龙既是","songjiang","陈子龙","official","夏允彝同乡，夏完淳的老师","南京失守后"),
        character("夏完淳跟着父亲和老师","songjiang","夏完淳","official","少年时随父师参加抗清","夏允彝投水而死"),
        paper("夏允彝投水而死","father","songjiang"),
        mark("在太湖一带起事","taihu","太湖 · 继续抗清","guard"),
        orient("在太湖一带起事","从松江向西看太湖，文献没有指明所驻营地",[120.53,31.20,1.10]),
        paper("把继续起事与父亲的死连在一起","choice","taihu"),
      ],sources:[ming,biography,letter,songjiangYearbook],
    },
    {
      ...base,...estuary,phase:"action",when:"1647年 · 追查江南抗清者",area:"松江一带 → 南京",
      heading:"被捕后，从江南下游押往南京",caption:"松江到南京只画押解方向 · 被捕处、沿途路线未详",
      opening:"落点是江宁，即南京。虚线只有方向，途中经过哪些城镇仍不清楚。",
      sites:["songjiang","suzhou","nanjing"],
      spoken:[
        say("回到一六四七年。清廷在苏州、松江一带追查与南明有联络的人。陈子龙被捕，押解途中投水而死。此后夏完淳也被捕。《明史》把夏家的牵连与陈子龙案相联，后出的记载对被捕的缘由还有不同说法。"),
        say("能说清的是，夏完淳被押往南京。图上从松江一带向西北指，只表示离开故乡、去到南京的方向。沿途走水路还是陆路，经过了哪些站，没有足够的记载。"),
      ],
      actions:[
        mark(null,"songjiang","松江 · 故乡一带"),
        mark("在苏州、松江一带追查","suzhou","苏州 · 被追查地区"),
        paper("陈子龙被捕","chen","songjiang"),
        paper("夏完淳也被捕","arrest","songjiang"),
        move("夏完淳被押往南京",["songjiang","nanjing"],"西北 ↖ 押往南京 · 方向示意","retreat","经过了哪些站"),
        mark("夏完淳被押往南京","nanjing","南京 · 押解终点","qing"),
        orient("向西北指","看南京在松江的西北面。虚线只示两地之间的总体方向",[120.00,31.64,1.07]),
      ],sources:[ming,qingCases,biography,manuscripts],
    },
    {
      ...base,...prison,phase:"action",when:"1647年 · 南京狱中",area:"江宁（南京）",
      heading:"两位母亲，分别托给两个人",caption:prisonNote,
      opening:"留在写信的南京。家书里的托付用图示连起来，不标家人的确切所在。",
      sites:["nanjing"],
      spoken:[
        say("在南京狱中，他写信给两位母亲。嫡母是父亲的正妻，生母是生下他的人。他说两位母亲都还在，自己却不能在身边照料。他还记得小时候有人把干爽的地方让给自己，教自己礼节和诗。"),
        say("照信中的次序，嫡母请姐姐义融照料，生母请妹妹昭南照料。他写的是两件不同的托付。他在信里说，一家人已经散开，连死生的消息也难互通。"),
      ],
      actions:[
        mark(null,"nanjing","南京 · 写信所在城域","qing"),
        character("在南京狱中","nanjing","夏完淳","official","在狱中写信给两位母亲","嫡母是父亲的正妻"),
        paper("写信给两位母亲","twoMothers"),
        paper("把干爽的地方让给自己","care"),
        paper("请姐姐义融照料","olderSister"),
        paper("请妹妹昭南照料","youngerSister"),
        paper("一家人已经散开","separated"),
      ],sources:[letter,letterEdition],
    },
    {
      ...base,...prison,phase:"action",when:"同一封家书 · 家事与妻儿",area:"江宁（南京）",
      heading:"外甥武功接的是家事，还有照料妻子的嘱咐",caption:prisonNote,
      opening:"书信中的名字逐个出现，连线表示家书中的托付关系。",
      sites:["nanjing"],
      spoken:[
        say("接着，他把家事交给外甥武功，请武功善待自己的妻子钱氏。结婚才两年，妻子这时还怀着孩子。他说，即使没有生下男孩，也别为了延续他的这一房再立一个继承人。"),
        say("他还写到寒食、盂兰这类祭日，到时候给他留一杯清酒、一盏灯，便够了。钱氏另有一封写给她的诀别信传下来，里面也写了家里的生计和照料难处。"),
      ],
      actions:[
        mark(null,"nanjing","南京 · 狱中家书","qing"),
        paper("把家事交给外甥武功","nephew"),
        paper("请武功善待自己的妻子","wife"),
        paper("妻子这时还怀着孩子","expecting"),
        paper("别为了延续他的这一房","heir"),
        paper("一杯清酒、一盏灯","lamp"),
        paper("另有一封写给她","otherLetter"),
      ],sources:[letter,letterEdition,manuscripts],
    },
    {
      ...base,...estuary,phase:"aftermath",when:"1647年 · 南京与故乡",area:"南京 / 松江",
      heading:"他没能活着回松江",caption:"诗里的故乡指松江 · 诗句不作押解过程实录",
      opening:"南京是遇害处，松江是诗里的故乡。按后出记载注明身后收殓。",
      sites:["nanjing","songjiang"],
      spoken:[
        say("这一年秋天，夏完淳在南京被杀。按旧时计岁，他十七岁。《别云间》里的云间，是松江的别称。他在诗里这样告别故乡。","resolution"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("后来汪端的传记记下，同乡杜登春、沈羽霄收殓了他的遗体，归葬在父亲墓旁。传记也说，钱氏后来生下男孩，孩子夭折。两位母亲后来是否得到信中所托的照料，这些记载没有交代清楚。","memory"),
      ],
      actions:[
        mark(null,"nanjing","南京 · 夏完淳遇害","qing"),
        paper("夏完淳在南京被杀","death"),
        mark("是松江的别称","songjiang","云间 · 松江故乡"),
        ...(quote?[{type:"float",voice:true,cueKind:"quote",cue:quote.text,until:"后来汪端的传记"}]:[]),
        paper("归葬在父亲墓旁","burial","songjiang"),
        paper("这些记载没有交代清楚","uncertain","songjiang"),
      ],sources:[biography,songjiangYearbook,poem,letter],
    },
    {
      ...base,...memory,map:"today",segment:0,phase:"aftermath",when:"清代刊传与今天的松江",area:"松江小昆山镇 / 传世文集",
      heading:"墓留在松江，信留在文集中",caption:"父子墓标荡湾村北一带 · 原信传递路径未详",
      opening:"一条线索是父子墓，一条是后人所见所编的文集。",
      sites:["songjiang","tomb"],
      relatedStories:[link("emotion-hero-li-dingguo","南明余局 · 李定国与张煌言")],
      spoken:[
        say("这封家书后来怎么传下来？清初方授写序时说，他在杭州见过夏完淳的上母书和写给钱氏的信。信最初是经谁带出狱的，还找不到明确记录。后来松江人庄师洛、何其伟等搜集刊刻夏完淳的作品，今天仍能在整理过的文集中读到家书。","memory"),
        say("今天到松江小昆山镇，可以找夏氏父子墓。上海市文管委后来修了墓地，陈毅题写墓碑。松江篇在这里收尾，再往下看，江南的抗清遭到打击，西南和东南海上的南明队伍还在作战。","transition"),
      ],
      actions:[
        mark(null,"songjiang","松江 · 故乡"),
        paper("清初方授写序时说","survival","songjiang"),
        paper("庄师洛、何其伟等","edition","songjiang"),
        mark("可以找夏氏父子墓","tomb","荡湾村一带 · 夏氏父子墓"),
        orient("可以找夏氏父子墓","从松江旧城往西北找小昆山镇荡湾村北一带",[121.11,31.11,1.12]),
        paper("陈毅题写墓碑","memorial","tomb"),
        focus("西南和东南海上","tomb","letter","下一篇 · 李定国与张煌言","从江南转向南明的西南和东南两线"),
      ],sources:[manuscripts,biography,editions,songjiangYearbook,following],
    },
  ],{eraLabel:"南明与清初",shortLabels:true});
}
