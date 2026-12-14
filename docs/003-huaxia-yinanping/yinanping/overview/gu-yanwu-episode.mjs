import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const guYanwuId="emotion-fl-gu-yanwu";
export const guYanwuTitle="顾炎武 · 从母亲的嘱咐到《日知录》";

const mother=["顾炎武《先妣王硕人行状》","https://www.shidianguji.com/zh/book/SBCK270/chapter/SBCK270_12"];
const letter=["顾炎武《与公肃甥书》，见《顾亭林文集》卷三","https://zh.wikisource.org/wiki/顧亭林文集/3"];
const biography=["《清史稿》卷四八一 · 顾炎武传","https://www.shidianguji.com/book/LS0025/chapter/1kt95ytqg69zn"];
const court=["故宫博物院 · 南明弘光政权","https://www.dpm.org.cn/court/event/159031.html"];
const shandong=["山东地情档案 · 《邹平县志》","https://shandong-chorography.org/database/cd7/section/2/article/2/"];
const stones=["顾炎武《金石文字记序》","https://upload.wikimedia.org/wikipedia/commons/6/6e/NTNULIB-9900008566_顧炎武文.pdf#page=64"];
const stoneCatalogue=["《四库全书总目》·《金石文字记》提要","https://zh.wikisource.org/zh-hant/四庫全書總目提要/卷086"];
const book=["《日知录》卷十三 · 正始","https://zh.wikisource.org/wiki/日知錄_(四庫全書本)/卷13#正始"];
const imprint=["东海大学图书馆 · 遂初堂《日知录》及1695年潘耒序","https://dcollection.lib.thu.edu.tw/wp-content/uploads/2024/12/86%E6%9C%9F60-69.pdf#page=4"];
const liang=["梁启超《痛定罪言》","https://zh.wikisource.org/zh-hans/痛定罪言"];
const museum=["苏州市园林和绿化管理局 · 顾炎武故居","https://ylj.suzhou.gov.cn/szsylj/ylml/201912/e0dc20667d524d21846785f0bdff829b.shtml"];
const endOfLife=["淮安市政协文史 · 顾炎武晚年与曲沃","https://zx.huaian.gov.cn/col/14069_277241/art/17828352/1785114713541NoioM63q.html"];
const xia=["夏完淳《狱中上母书》","https://zh.wikisource.org/wiki/獄中上母書"];

const sites={
  nanjing:place("南京 · 弘光朝覆亡",[118.80,32.05],court,"南京易手后，清军继续进入江南各地。","left"),
  jiangyin:place("江阴 · 长江南岸",[120.267,31.909],biography,"上一站所讲的江阴在这段长江南岸。","left"),
  kunshan:place("昆山县 · 今昆山旧城一带",[120.953,31.385],biography,"顾炎武和归庄曾参与昆山抗清。参与者的具体行动路径未详。","right"),
  changshu:place("常熟一带 · 昆山西北",[120.829,31.653],mother,"顾炎武记寓在常熟语濂泾、介于两县之间。这里只标常熟一带，寓所未定位。","left"),
  qiandeng:place("千灯 · 今顾炎武故居一带",[121.003,31.273],museum,"今昆山千灯镇的纪念地点。墓、祠、故居各有其所在；按镇标注。","right"),
  changbai:place("山东长白山 · 今章丘、邹平之间",[117.64,36.81],shandong,"《清史稿》说他在山东长白山下垦田。垦地未定位。","right"),
  yanmen:place("晋北 · 雁门以北一带",[113.03,39.37],biography,"传记说他曾在雁门以北、五台以东等地畜牧。这里只用区域约位。","left"),
  huayin:place("华阴 · 陕西华山北麓",[110.09,34.56],biography,"顾炎武曾在华阴定居。地点用于讲北游和整理见闻，不标书稿写成处。","left"),
  quwo:place("曲沃 · 今山西曲沃一带",[111.48,35.64],endOfLife,"顾炎武在曲沃去世，留此作为生平的末站。","right"),
  songjiang:place("松江 · 交给下一篇",[121.23,31.00],xia,"松江为夏完淳故里一带，下一篇将回到1647年。","right"),
};

const base={map:"qing-south",segment:1,physical_map:false,mapLayout:"gu-yanwu",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"}};
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:guYanwuId+"-"+id,bounds,start,compactStart}});
const delta=camera("delta",[118.48,30.66,122.1,32.52],[120.35,31.54,1.05],[120.38,31.61,.91]);
const family=camera("family",[120.50,31.08,121.29,31.84],[120.91,31.48,1.01],[120.94,31.56,.99]);
const north={...camera("north",[104,29,125.7,42.8],[114.95,35.56,1.01],[115.04,35.75,.90]),
  map:"nerchinsk",segment:0,caption:"北游地点分年标出 · 用1700年例定位"};
const mapHandoff=camera("handoff",[120.49,30.66,121.68,31.67],[121.09,31.23,1.01],[121.12,31.25,.96]);

const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const pan=(cue,guidance,view)=>({...callout(cue,guidance),view});
const drawing=(cue,state,site,options={})=>({type:"gu-yanwu-visual",cue,state,place:site,locate:false,panelHeight:118,...options});
const move=(cue,path,label,until)=>({...arrow(cue,path,label,"planned","party",until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3000});
const modern={...base,map:"today",segment:0};

export function guYanwuEpisode(quote){
  return episode(sites,[
    {
      ...base,...delta,phase:"opening",when:"1645年 · 江南易代",area:"南京 / 江阴 / 昆山",
      heading:"出了江阴，沿江向东看昆山", caption:"清军下江南 · 当年易手的地方以城点表示",
      opening:"南京、江阴在长江边。顾炎武家在昆山，离长江口更近。",
      sites:["nanjing","jiangyin","kunshan"],
      spoken:[
        say("江阴守城过后，地方志还记得招集流亡的人。同在一六四五年，把地图沿长江往东移，就到了昆山一带。南京的弘光朝已经覆亡。江阴、昆山先后卷入战事，各家都在想往哪儿避兵。","context"),
        say("顾炎武是昆山人，在明朝考上过秀才。这年他陪母亲王氏出门避兵。王氏不是他的生母。她怎样成了他的母亲，顾炎武后来亲笔写了下来。"),
      ],
      actions:[
        mark(null,"jiangyin","江阴 · 上一篇"), mark("沿长江往东移","kunshan","昆山 · 今江苏昆山"),
        pan("沿长江往东移","从长江南岸向东找昆山，箭头用于地图引导",[120.52,31.55,1.06]),
        mark("南京的弘光朝","nanjing","南京 · 清接掌","qing"),
        character("顾炎武是昆山人","kunshan","顾炎武","official","明代昆山诸生，通称秀才","他陪母亲王氏"),
        drawing("他陪母亲王氏","kin","kunshan"),
      ],sources:[court,biography,mother],
    },
    {
      ...base,...family,phase:"action",when:"明末 · 顾家旧事",area:"昆山",
      heading:"王氏把年幼的顾炎武抚养大",caption:"王氏的家中生活见顾炎武本人追记",
      opening:"先说王氏如何进入顾家，再看她平日做什么、怎样教孩子。",
      sites:["kunshan"],
      spoken:[
        say("王氏原本许配给昆山人顾同吉，没过门，顾同吉就去世了。她仍到顾家照料长辈。后来按当时的宗族规矩，顾家把同族的顾炎武接到这一房，王氏把他抚养成人。"),
        say("顾炎武记得，她白天纺线，晚上读书。读到于谦这些前朝人物，她就讲给十几岁的孩子听。他还写下一个名字：曹氏。曹氏在王氏身边做事，一直相伴到老。能留下来的事，就这些。"),
      ],
      actions:[
        mark(null,"kunshan","昆山 · 顾家所在"),
        character("王氏原本许配","kunshan","王氏","resident","顾同吉未婚妻，后来抚育顾炎武","白天纺线"),
        drawing("顾家把同族的顾炎武","adoption","kunshan"),
        drawing("白天纺线","daily","kunshan"),
        drawing("读到于谦","teaching","kunshan"),
        character("他还写下一个名字","kunshan","曹氏","resident","《行状》记她陪伴王氏到老"),
        drawing("曹氏在王氏身边","companion","kunshan"),
      ],sources:[mother,letter],
    },
    {
      ...base,...family,phase:"action",when:"1645年农历七月 · 昆山与常熟",area:"昆山 → 常熟一带",
      heading:"昆山和常熟先后失守",caption:"避兵线仅示走向 · 语濂泾寓所未定位",
      opening:"常熟在昆山西北。图中只画母子避兵的大致方向。",
      sites:["kunshan","changshu"],
      spoken:[
        say("兵进江南时，他带王氏往西北躲到常熟一带，两县交界的语濂泾。《清史稿》记，昆山县令召人抵抗，顾炎武和同乡归庄都参加了。事情失败，两人得以脱身。"),
        say("顾炎武在给母亲写的行状里说，昆山先失守，随后是常熟。王氏听到消息后绝食，最后死在避兵的地方。她给顾炎武留下一句嘱咐：往后不要在新朝做官。"),
      ],
      actions:[
        mark(null,"kunshan","昆山 · 起事一带"),
        move("往西北躲到常熟",["kunshan","changshu"],"西北 ↖ 往常熟一带避兵","昆山县令召人"),
        mark("往西北躲到常熟","changshu","常熟一带 · 避兵约位"),
        character("顾炎武和同乡归庄","kunshan","归庄","official","昆山同乡，参与当地抵抗","昆山先失守"),
        mark("昆山先失守","kunshan","昆山 · 先失守","qing"),
        mark("随后是常熟","changshu","常熟 · 后失守","qing"),
        drawing("王氏听到消息后","loss","changshu"),
        drawing("往后不要在新朝做官","instruction","changshu"),
      ],sources:[mother,biography],
    },
    {
      ...base,...family,phase:"action",when:"清初 · 王氏去世后的书信",area:"回看常熟旧事",
      heading:"多年以后，他又在信里提起这句话",caption:"地图回指避兵旧地 · 写信处与寄递路线未定位",
      opening:"让书信说明他怎样理解母亲的遗命。",
      sites:["changshu","kunshan"],
      spoken:[
        say("多年以后，朝廷征召读书人。顾炎武写信给外甥，解释自己为什么不能接受荐举。他提到，母亲说过不要到另一个朝代做官，这件事已经写进记述母亲生平的文章里。"),
        say("信里，他拿自己的处境和别人分开。别人可以应召，他自己不能去。这里能读到他亲笔写的理由。至于写信那天他在哪里，地图上只回指母子当年避兵的地方。"),
      ],
      actions:[
        mark(null,"changshu","常熟 · 母子曾避兵"),
        drawing("顾炎武写信给外甥","letter","changshu"),
        drawing("别人可以应召","refusal","changshu"),
        callout("至于写信那天","书信地点与寄递行程未定位"),
      ],sources:[mother,letter,biography],
    },
    {
      ...base,...north,phase:"action",when:"清初 · 离开江南后的多年",area:"山东长白山 / 晋北 / 陕西华阴",
      heading:"北游之后，落脚的地方换了几次",
      opening:"三个点是多年间的停留地，用镜头次第指向，不拼成一次旅程。",
      sites:["kunshan","changbai","yanmen","huayin"],
      spoken:[
        say("把地图从江南拉远。顾炎武多年在北方往来。《清史稿》说，他在山东长白山下开垦田地。这个长白山在今天济南章丘和邹平之间。往西北看，他还在山西雁门以北一带畜牧。"),
        say("后来他选了陕西华阴定居，就在华山北麓。他说，这里靠着关中向东的通道，即使不出远门，也能接触过路的人，听到各地的事。这几个地方分属不同年份，他往返的每一条路，现有记录没有补齐。"),
      ],
      actions:[
        mark(null,"kunshan","昆山 · 江南故里"),
        mark("山东长白山下","changbai","山东长白山 · 垦田约位"),
        pan("山东长白山下","从江南向北看山东长白山",[117.27,36.45,1.07]),
        mark("往西北看","yanmen","晋北 · 畜牧一带"),
        pan("往西北看","向西北移到雁门一带",[114.95,38.13,1.10]),
        mark("后来他选了陕西华阴","huayin","华阴 · 后来卜居"),
        pan("后来他选了陕西华阴","从晋北向西南看华山北麓",[111.31,35.79,1.12]),
        drawing("也能接触过路的人","stops","huayin"),
      ],sources:[biography,shandong],
    },
    {
      ...base,...north,phase:"action",when:"顾炎武北游及著述时期",area:"关中 · 以华阴为参照",caption:"1700年例定位华阴 · 碑刻画面为示意",
      heading:"遇见看得清的碑，就亲手抄下来",
      opening:"镜头从走过的地方落到手里的材料。书页和碑面都是示意。",
      sites:["huayin"],
      spoken:[
        say("走到名山、大镇，顾炎武会去找祠庙和旧碑。按他自己的记述，有时得拨开荒草，到破墙和石头之间寻找。碑上还有能认出的字，他就亲手抄下来。"),
        say("还有好古的前辈拿出收藏让他看。他把石头上的字和书里的记录放在一起读，收进《金石文字记》。有的碑还能查到立石年月和写字的人。后来整理的人，就有材料逐条追下去。"),
      ],
      actions:[
        mark(null,"huayin","华阴 · 西北行迹参照"),
        drawing("祠庙和旧碑","stones","huayin"),
        drawing("亲手抄下来","copy","huayin"),
        drawing("放在一起读","compare","huayin"),
        drawing("立石年月和写字的人","catalog","huayin"),
      ],sources:[stones,stoneCatalogue],
    },
    {
      ...base,...north,phase:"action",when:"《日知录》卷十三 · 《正始》",area:"地图留在北游区域",caption:"1700年例定位华阴 · 书稿写成地未定位",
      heading:"《日知录》问：朝代换了，什么还得由人照管？",
      opening:"先听《日知录》原句，再读顾炎武在上下文里的区分。",
      sites:["huayin"],
      spoken:[
        say("另一本《日知录》里，顾炎武从魏晋的历史谈到风俗和责任。他先问了两个问题。"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("在这篇文字里，亡国，指王朝换了姓氏、国号。亡天下，说的是人之间该守的道义也垮了，以至于互相残害。他把这两件事分开，也把普通人该担的责任写了进去。"),
      ],
      actions:[
        mark(null,"huayin","华阴 · 北游参照"),
        drawing("《日知录》里","book","huayin"),
        ...(quote?[{type:"float",voice:true,cueKind:"quote",cue:quote.text,until:"在这篇文字里"}]:[]),
        drawing("亡国，指王朝","distinction","huayin"),
      ],sources:[book,liang],
    },
    {
      ...base,...north,phase:"aftermath",when:"1682年以后 · 从手稿到刻本",area:"曲沃 / 江南",caption:"1700年例定位曲沃 · 书册传递不画路径",
      heading:"顾炎武去世，弟子和后来的读书人接着读",
      opening:"曲沃是生平末站。刻本的流传另用书页讲，不画未经证实的行程。",
      sites:["quwo","qiandeng"],
      spoken:[
        say("一六八二年，顾炎武在山西曲沃去世。十三年后，弟子潘耒刊出三十二卷的《日知录》。现在还可以据图书馆的藏书目录查到这个版本，也能看到潘耒留下的序。","resolution"),
        say("到了近代，梁启超在《痛定罪言》里借顾炎武的话追问当时的国事。今天常听到的「天下兴亡，匹夫有责」，概括了后人怎样接着读这段话。顾炎武原文写得比这八个字更长。","memory"),
      ],
      actions:[
        mark(null,"quwo","曲沃 · 顾炎武去世"),
        pan("在山西曲沃去世","曲沃在今山西南部",[112.35,35.75,1.09]),
        drawing("弟子潘耒刊出","printing","quwo"),
        drawing("梁启超在《痛定罪言》","later","quwo"),
      ],sources:[endOfLife,imprint,liang,book],
    },
    {
      ...modern,...mapHandoff,phase:"aftermath",when:"今日寻迹 / 接回1647年",area:"昆山千灯 / 松江",
      heading:"回到千灯，再去听松江的一封家书",
      opening:"今天可到昆山千灯寻迹。下一篇把年代拨回夏完淳写信时。",
      caption:"今地仅作寻迹与方位参照 · 年代由旁白切回",
      sites:["qiandeng","songjiang"],
      relatedStories:[link("emotion-hero-xia-wanchun","夏完淳 · 狱中分托两位母亲")],
      spoken:[
        say("今天到昆山千灯，可以寻访顾炎武故居一带的纪念地。沿着几份留下的文字，我们还能读见王氏怎样抚养孩子，儿子怎样记住她，后来的人又怎样把书刊出来。","memory"),
        say("现在把时间拨回一六四七年。地图往东南移，去松江。昆山这一家留下的是儿子写给外甥的信。下一篇，松江的夏完淳在狱中给两位母亲写信。他把往后的事，一件件托付下去。","transition"),
      ],
      actions:[
        mark(null,"qiandeng","昆山千灯 · 今日寻迹"),
        drawing("可以寻访顾炎武故居","memory","qiandeng"),
        mark("往东南移，去松江","songjiang","松江 · 接夏完淳"),
        pan("往东南移，去松江","从千灯向东南看松江，转回1647年",[121.13,31.18,1.04]),
        focus("夏完淳在狱中","songjiang","letter","下一篇 · 夏完淳","1647年 · 从松江看一封狱中家书"),
      ],sources:[museum,letter,xia],
    },
  ],{eraLabel:"明末清初",shortLabels:true});
}
