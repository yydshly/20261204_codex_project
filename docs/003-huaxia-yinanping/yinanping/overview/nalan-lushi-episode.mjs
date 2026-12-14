import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const nalanLushiId="emotion-v4-nalan-lushi";
export const nalanLushiTitle="纳兰性德与卢氏 · 梦醒与忌日";

const nanping=["杭州文保 · 张煌言墓","https://wbdl.hzwbzx.cn/house?id=71"];
const tomb=["叶舒崇《皇清纳腊室卢氏墓志铭》","https://zh.wikisource.org/wiki/納蘭家族墓碑銘文#皇清納臘室盧氏墓志銘"];
const bio=["徐乾学《纳兰君墓志铭》·《通志堂集》卷十九","https://www.shidianguji.com/book/CADAL02067035/chapter/1lahq29ixo3e3"];
const dream=["纳兰性德《沁园春》·《通志堂集》卷九","https://zh.wikisource.org/wiki/通志堂集/09"];
const jinlu=["纳兰性德《金缕曲·亡妇忌日有感》","https://zh.wikisource.org/wiki/金縷曲_(此恨何時已)"];
const xuPreface=["徐乾学《通志堂集序》· 康熙刻本录文","https://www.pinguji.cn/bookContent/2253c01cd28b4b978b937b21a21fca83_5d2b221942f649a0987966cbff096446.html"];
const zhangPreface=["张纯修《饮水诗词集序》· 康熙三十年刻本录文","https://www.pinguji.cn/bookContent/2253c01cd28b4b978b937b21a21fca83_fd2e1b0b6b374de6b99f6151cfa3f8e4.html"];
const publishing=["曹明升《纳兰词在清代的接受及其经典化要素》","https://journal.scu.edu.cn/info/1109/13170.htm"];
const gazette=["北京市文物局 · 清代碑文所见上庄、皂角屯","https://wwj.beijing.gov.cn/bjww/362760/362770/543430639/index.html"];
const inscription=["文史广东《碑刻里的纳兰性德》","https://www.gdwsw.gov.cn/wsbl/content/post_40850.html"];
const beijingMap=["015《中国疆域变迁》· 清入关与北京","../geography/index.html"];

const sites={
  nanping:place("西湖南屏山 · 接张煌言篇",[120.144,30.23],nanping,"转场从西湖的墓地拉远，换到北京。连线不表示两位作者的行迹。","left"),
  beijing:place("北京 · 清初京师",[116.40,39.91],bio,"用旧城定位纳兰性德的生平。梦与词的具体写作地点未详。","right"),
  capital:place("宫城 · 侍卫任职背景",[116.397,39.916],bio,"侍卫随驾、入直等职务的背景地点，图点不指个人值守处。","right"),
  zaojia:place("玉河皂荚屯 · 今海淀上庄一带",[116.205,40.087],tomb,"据卢氏墓志标家族葬地所在区域，参照海淀上庄旧地名。未精确定位旧墓。","left"),
  kunshan:place("昆山 · 徐乾学籍贯",[120.96,31.39],xuPreface,"《通志堂集序》落款为昆山徐乾学，此点用于认识编者，不推定书版刻印地。","right"),
  yangzhou:place("扬州 · 张纯修刊《饮水诗词集》",[119.42,32.39],zhangPreface,"序文写于广陵署之语石轩。广陵即扬州，图点取旧城约位。","left"),
};
const context={replaceTerritories:true,territories:{},labelsOnly:true,references:[
  {place:"qingCourt",coords:[115.68,40.40],name:"清 · 京师",pointOnly:true,tone:"qing",color:"#32685d"},
]};
const base={map:"qing-south",segment:1,physical_map:true,initialTerritories:[],contextMap:context,
  mapLayout:"nalan-lushi",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-nalan-lushi.svg",cellSize:96,columns:4,
    roles:["guard","lushi","scholar","editor"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:nalanLushiId+"-"+id,bounds,start,compactStart}});
const east=lens("east",[111.8,27.2,123.1,43.5],[119.9,33.3,1.30],[118.88,34.15,.99]);
const capital=lens("capital",[115.87,39.63,116.82,40.40],[116.37,40.015,1.05],[116.34,40.07,1.02]);
const press=lens("press",[115.5,29.7,123.4,42.8],[117.90,36.32,.97],[118.12,36.7,.88]);

const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const power=(cue,...places)=>({type:"territory-context",cue,places});
const card=(cue,state,site="beijing")=>({type:"nalan-lushi-visual",cue,state,place:site,locate:false,panelHeight:144});
const route=(cue,places,direction,traveler,until)=>({...arrow(cue,places,direction,"planned",traveler,until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:4200});

export function nalanLushiEpisode(quote){
  const openingLine=quote?.text ?? "此恨何时已。";
  return episode(sites,[
    {
      ...base,...east,phase:"opening",when:"清初 · 从杭州切回京师",area:"杭州南屏山 / 北京",
      heading:"离开西湖的墓，回到清初的北京",caption:"杭州至北京是导览转场 · 人物活动另行标注",
      opening:"先认西湖和北京的相对位置，再看纳兰性德为什么会在清宫做侍卫。",
      sites:["nanping","beijing"],
      spoken:[
        say("上一篇停在西湖南屏山。现在把地图向北拉，从杭州转到清初的北京。清廷入关后，把北京作为都城。到康熙年间，这座城里有个年轻人，叫纳兰性德，字容若。","context"),
        say("他是大臣明珠的长子。康熙十五年，他中了进士，后来当上御前侍卫，随皇帝出行。他也喜欢写词。给他写墓志的徐乾学说，他的词集曾叫《侧帽集》，后来称《饮水集》。先认得这个人，再到另一方墓志里找他的妻子。"),
      ],
      actions:[
        power(null),
        mark(null,"nanping","南屏山 · 接张煌言篇"),
        orient("从杭州转到清初的北京","向北 ↑ 从西湖转到北京 · 导览转场",[117.66,37.24,1.08]),
        mark("清廷入关后","beijing","北京 · 清初京师","qing"),
        power("清廷入关后","qingCourt"),
        character("叫纳兰性德","beijing","纳兰性德","guard","字容若，康熙朝侍卫，也写词","给他写墓志"),
        card("他中了进士","guard","beijing"),
        card("曾叫《侧帽集》","earlyBooks","beijing"),
      ],sources:[nanping,bio,beijingMap,publishing],
    },
    {
      ...base,...capital,phase:"action",when:"1677年 · 卢氏墓志",area:"北京一带",
      heading:"墓志上有婚嫁、一个孩子，和一个日期",caption:"叶舒崇所撰墓志 · 年龄按原载 · 不定位病榻",
      opening:"从卢氏自己的墓志了解这位女子。她去世的日期可以读到，确切死因和房舍没有交代。",
      sites:["beijing","capital"],
      spoken:[
        say("纳兰在宫城一带担任侍卫。说到家里的人，另外一方墓志更直接。撰文的叶舒崇写，她是卢兴祖的女儿，父亲做过两广总督。墓志称她卢氏，没有写她的名字。志文说，她十八岁嫁给纳兰，两人有个儿子，叫海亮。"),
        say("康熙十六年，也就是一六七七年，农历五月三十，卢氏去世。墓志记她二十一岁，没有说清她因何而死。叶舒崇还写，纳兰在她去世后作了不少悼亡诗篇。这句话先给我们一个线索：这些文字，是后来仍活着的人写下的。"),
      ],
      actions:[
        power(null,"qingCourt"),
        mark(null,"beijing","北京旧城 · 人物活动约位","qing"),
        mark("宫城一带","capital","宫城 · 侍卫任职背景","qing"),
        character("她是卢兴祖的女儿","beijing","卢氏","lushi","卢兴祖之女，墓志未记名字","卢氏去世"),
        card("撰文的叶舒崇","inscription"),
        card("两人有个儿子","household"),
        card("农历五月三十","death"),
        card("作了不少悼亡诗篇","grieving"),
      ],sources:[tomb,bio],
    },
    {
      ...base,...capital,phase:"action",when:"1677年秋 · 《沁园春》词序",area:"北京为生平参照 / 写作地点未详",
      heading:"重阳前，他在词序里记下一场梦",caption:"词序记梦 · 词中场景无地理坐标",
      opening:"到同一年的秋天。看词序交代了什么，再看纳兰怎么写醒来的那一刻。",
      sites:["beijing"],
      spoken:[
        say("同一年的秋天，纳兰在《沁园春》前写：重阳前三日，他梦见亡妻。她穿着素衣，两人握着手，哽咽起来。临别的话，他只记得一段，大意是愿化作天上的月亮，年年还能对着他圆。"),
        say("醒来后，他写到并肩坐着看斜阳的回忆，又写：梦好难留，诗残莫续。题序是在记自己的梦，词里是在写醒后的思念。那句月亮的话，是纳兰记下的梦中话。卢氏有没有亲口说过，墓志没有相应的记载。"),
      ],
      actions:[
        power(null),
        mark(null,"beijing","北京 · 生平参照"),
        card("重阳前三日","dreamDate"),
        card("两人握着手","dreamHands"),
        card("愿化作天上的月亮","dreamMoon"),
        card("并肩坐着看斜阳","sunset"),
        card("梦好难留","awake"),
      ],sources:[dream,tomb],
    },
    {
      ...base,...capital,phase:"action",when:"1678年 · 卢氏入葬",area:"北京旧城 / 玉河皂荚屯",
      heading:"从京师向西北，回到墓志记得清楚的地方",caption:"今海淀上庄一带 · 入葬方向示意 · 旧墓确址未定",
      opening:"地图标出墓志所写的祖茔所在区域，再等时间回到下一个忌日。",
      sites:["beijing","zaojia"],
      spoken:[
        say("词里的斜阳无从落在一处房屋上，墓志却写清了埋葬的地方。康熙十七年，农历七月二十八，卢氏入葬玉河皂荚屯的家族墓地。从北京旧城向西北看，大致在今天海淀的上庄一带。"),
        say("墓志把成婚、去世和入葬一件件写下。到了后来一首词里，纳兰给自己留下的却是一个反复回来的日子：亡妻的忌日。"),
      ],
      actions:[
        power(null),
        mark(null,"beijing","北京旧城 · 方位参照"),
        card("农历七月二十八","burialDate","zaojia"),
        mark("入葬玉河皂荚屯","zaojia","皂荚屯 · 卢氏入葬区域"),
        route("从北京旧城向西北看",["beijing","zaojia"],"向西北 ↖ 从京师看皂荚屯 · 方位示意","", "墓志把成婚"),
        card("是一个反复回来的日子","anniversary","zaojia"),
      ],sources:[tomb,gazette,jinlu],
    },
    {
      ...base,...capital,phase:"aftermath",when:"卢氏去世后 · 亡妇忌日",area:"北京为生平参照 / 忌日写作地点未详",
      heading:"雨停了，他只在词里问她过得怎样",caption:"《金缕曲》词意示意 · 空阶、寄信与纸灰",
      opening:"让镜头停住，读《金缕曲》同一阕词从雨声到纸灰的几处变化。",
      sites:["beijing","zaojia"],
      spoken:[
        say("《金缕曲》的题目是《亡妇忌日有感》。纳兰先用一句话问自己："),
        say(openingLine,"quote"),
        say("词说深夜的雨刚停，台阶是空的。他再写三载悠悠，连梦里的人也寻不到。写到后半，他说，假如黄泉也能寄信，就想问她这些年来过得怎么样，身边有谁。"),
        say("他还想来生再做知己，又怕两人一样命薄。词的末尾，是这两句：清泪尽，纸灰起。雨、寄信和纸灰，是词里安排的场景。纸灰落下之后，留下的还是生者的问话。","resolution"),
      ],
      actions:[
        power(null),
        mark(null,"beijing","北京 · 生平参照"),
        card("《亡妇忌日有感》","jinluTitle"),
        {...card(openingLine,"jinlu"),cueKind:"quote",text:openingLine},
        card("深夜的雨刚停","steps"),
        card("三载悠悠","threeYears"),
        card("黄泉也能寄信","imaginedLetter"),
        card("清泪尽，纸灰起","ash"),
      ],sources:[jinlu,tomb,inscription],
    },
    {
      ...base,...press,phase:"aftermath",when:"1685—1691年 · 师友收稿刻书",area:"北京 / 昆山 / 扬州",
      heading:"纳兰走后，拿出稿子的有家人也有朋友",caption:"人和书的地点分标 · 昆山为徐乾学籍贯",
      opening:"从北京转到江南。先看徐乾学从谁手里收稿，再看扬州另一部刻本。",
      sites:["beijing","kunshan","yangzhou"],
      spoken:[
        say("一六八五年，纳兰性德去世。他的老师徐乾学作了墓志，也记下后来是什么人拿出了遗稿：父亲明珠交出自己保存的文字，秦松龄和顾贞观也拿出了手中的稿子。徐乾学把它们和别的著述编在一起，刻成《通志堂集》，其中收有他的词。","memory"),
        say("一六九一年，除《通志堂集》外，扬州还刻了另一部《饮水诗词集》。张纯修在序里说，这部书的稿子是顾贞观交给他的，再由他送去刻印。一个人写的东西，经几双手，才在书页上聚到了一起。","memory"),
      ],
      actions:[
        power(null),
        mark(null,"beijing","北京 · 纳兰生前活动地"),
        mark("老师徐乾学","kunshan","昆山 · 徐乾学故里"),
        character("老师徐乾学","kunshan","徐乾学","scholar","编纂《通志堂集》","父亲明珠交出"),
        card("是什么人拿出了遗稿","collect","kunshan"),
        card("刻成《通志堂集》","tongzhi","kunshan"),
        orient("扬州还刻了另一部","向南 ↓ 从京师转看扬州 · 刻书地点",[119.13,33.79,1.08]),
        mark("扬州还刻了另一部","yangzhou","扬州 · 张纯修刊本"),
        character("张纯修在序里说","yangzhou","张纯修","editor","在扬州付刻《饮水诗词集》","经几双手"),
        card("顾贞观交给他的","handwritten","yangzhou"),
        card("经几双手","editions","yangzhou"),
      ],sources:[bio,xuPreface,zhangPreface,publishing],
    },
    {
      ...base,...capital,map:"today",segment:0,contextMap:null,phase:"aftermath",when:"后世 · 重印与旧地寻迹",area:"今北京海淀上庄 / 传世词集",
      heading:"一方墓志、一阕词，后来一直有人读",caption:"今日寻迹 · 上庄为家族葬地相关区域",
      opening:"回到北京西北。把词集后来的版本和石刻上的人名放在一起看。",
      sites:["zaojia"],
      relatedStories:[link("emotion-v4-dai-mingshi","戴名世 · 《南山集》案")],
      spoken:[
        say("到道光年间，汪元治又刊了一本《纳兰词》。后来还有重刻和整理。今天查家里的事，可以回到叶舒崇的墓志；想知道纳兰在忌日写了什么，可以回到刻本里的那一页。一个留下日期，一个留下他想问的话。","memory"),
        say("下一篇还在清初，把地图从北京转到安徽桐城。那里也有人把想留下的往事写成一本书，后来却有人因为印书、作序而被治罪。","transition"),
      ],
      actions:[
        mark(null,"zaojia","海淀上庄 · 纳兰家族墓地相关区域"),
        card("汪元治又刊了一本","reprints","zaojia"),
        card("一个留下日期","together","zaojia"),
        focus("转到安徽桐城","zaojia","book","下一篇 · 戴名世与《南山集》","从北京转看桐城的书和人"),
      ],sources:[tomb,gazette,publishing,jinlu],
    },
  ],{eraLabel:"清初 · 康熙年间",shortLabels:true});
}
