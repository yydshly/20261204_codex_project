import {callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";
import {taihuShore} from "./taihu-shore.mjs";

export const wuYouxingId="civilian-ming-wu-youxing";
export const wuYouxingTitle="吴有性与《温疫论》 · 一家人接连病倒";

const preface=["吴有性《温疫论·自序》","https://zh.wikisource.org/zh-hans/溫疫論/自序"];
const chapter=["吴有性《温疫论》上卷 · 原病、温疫初起","https://zh.wikisource.org/zh-hans/溫疫論/上卷"];
const local=["苏州市地方志办公室 · 《乾隆吴江县志》所载疫年","https://dfzb.suzhou.gov.cn/dfzb/szdq/202202/10270171e9044df9b93517479c572390.shtml"];
const suzhouHistory=["苏州市地方志办公室 · 《苏州市志》所载吴门医家","https://dfzb.suzhou.gov.cn/dfzb/szdq/202208/093bc3836fb9477e881225487ecc6ca1.shtml"];
const wuHistory=["《清史稿》卷五〇二 · 吴有性及戴天章","https://zh.wikisource.org/zh-hans/清史稿/卷502#吴有性"];
const medicine=["北京中医药大学博物馆 · 吴有性与《温疫论》","https://bowuguan.bucm.edu.cn/kpzl/ysmt/48611.htm"];
const diseaseHistory=["曹树基 · 《鼠疫流行与华北社会的变迁》","https://www.aisixiang.com/data/120213.html"];
const currentTerms=["美国疾病控制与预防中心 · 病原体和传播途径","https://www.cdc.gov/nerd-academy/about/glossary.html"];
const court=["《明史》卷二四 · 崇祯十六年和十七年","https://zh.wikisource.org/wiki/明史/卷24#崇禎十六年"];
const courtScan=["《明史·庄烈帝本纪》· 京师大疫与赈恤（影印）","https://upload.wikimedia.org/wikipedia/commons/6/65/SSID-10022321_明史.pdf#page=111"];
const siku=["台北故宫博物院 · 文渊阁《四库全书》本《温疫论》","https://theme.npm.edu.tw/Academic/ChineseArtDownload.ashx?bid=6166&eid=0#page=8"];
const waseda=["早稻田大学图书馆 · 1803年京都翻刻《瘟疫论类编》","https://www.wul.waseda.ac.jp/kotenseki/html/ya09/ya09_01077/index.html"];
const shrine=["无锡博物院《无锡文博》· 宜兴卢忠肃公祠","https://www.wxmuseum.cn/StaticFile/pdfviewer/PDF/201502.pdf#page=84"];

const places={
  yixing:place("宜兴 · 卢忠肃公祠一带",[119.82,31.36],shrine,"与上一段共用宜兴东珠巷区域点。","left"),
  taihu:place("太湖",[120.14,31.22],wuHistory,"宜兴在湖西，明代苏州府城在湖东北。","left"),
  suzhou:place("苏州府城 · 吴县一带",[120.62,31.30],suzhouHistory,"取苏州古城一带，与上一篇苏州点相同。","right"),
  dongshan:place("洞庭东山 · 今苏州吴中区",[120.40,31.075],medicine,"北京中医药大学博物馆指吴有性为吴县东山人。淡淡斋和诊治地点未详。","left"),
  wujiang:place("吴江 · 今吴江区一带",[120.64,31.15],local,"清代《乾隆吴江县志》追记崇祯十四年吴江疫病。陈家住址无确证。","right"),
  shandong:place("山东 · 自序记疫",[117.98,36.40],preface,"属区域提示，系统没有县级患病数据。","right"),
  zhejiang:place("浙江 · 自序记疫",[120.05,29.52],preface,"属区域提示，系统没有县级患病数据。","right"),
  nanzhili:place("南直隶 · 南京与苏州等地所属",[118.10,32.50],preface,"南直隶辖今江苏、安徽等地。标区域名，非疫源点。","left"),
  beizhili:place("北直隶 · 京师周边到河北一带",[115.40,38.43],preface,"北直隶包括京师周边及今河北等地。标区域名，非疫源点。","left"),
  beijing:place("京师 · 今北京",[116.397,39.912],court,"《明史》本纪与五行志中京师的疫病另有年次。","right"),
  taipei:place("今台北 · 文渊阁本现藏地",[121.55,25.10],siku,"现代馆藏方向参照，不表示清代刊刻地。","left"),
  kyoto:place("京都 · 1803年翻刻地",[135.76,35.01],waseda,"馆藏书目记出版地为京都。与刀刻、流传有关，不表示吴有性到过。","right"),
  ming1636:place("明",[113.1,34.75],atlas,"用1636年的疆域年例作晚明背景，疫病用独立文字地点提示。"),
  qing1636:place("清（原后金）",[124.8,43.15],atlas,"明末相邻政权，保持当时的时间参照。"),
  joseon1636:place("朝鲜",[128.1,38.05],atlas,"同时期相邻政权。"),
};
const territories=["ming1636","qing1636","joseon1636"];
const historical={initialTerritories:territories,contextMap:{
  replaceTerritories:true,territories:lateMingTerritories,principal:"ming1636",
  references:territories.map((key,index)=>({place:key,name:places[key].name,idleLabel:places[key].name,color:["#b5694d","#866984","#6b8b83"][index]})),
}};
const noTerritories={initialTerritories:[],contextMap:{replaceTerritories:true,references:[]}};
const base={
  map:"qing-before",physical_map:true,mapLayout:"wu-youxing",prioritizeCityLabels:true,...historical,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"示意人物服饰与身份"},
};
const camera=(key,bounds,start,compactStart)=>({regionalCamera:{id:wuYouxingId+"-"+key,bounds,start,compactStart}});
const lake={
  ...camera("taihu",[119.34,30.38,121.14,32.18],[120.24,31.43,1.04],[120.30,31.38,.96]),
  ...noTerritories,fullMapContext:historical,waterDetail:taihuShore,
  mapAttribution:["Natural Earth · 太湖",taihuShore.source[1]],
};
const east=camera("epidemic-notices",[108,24.8,126.15,43.0],[117.1,34.62,1.02],[117.45,34.7,.93]);
const north=camera("capital",[111,34.75,122.5,43.0],[116.4,39.3,1.03],[117,39.6,.93]);
const editions=camera("editions",[108,19.9,142,42.8],[123.0,30.5,1.00],[125.1,31.6,.90]);
const mark=(cue,place,label,owner="wu-local",props={})=>({type:"city-control",cue,place,label,owner,...props});
const pan=(cue,guidance,view)=>({...callout(cue,guidance),view});
const card=(cue,state,place,options={})=>({type:"wu-youxing-visual",state,place,cue,locate:false,...options});
const who=(cue,place,name,role,detail,until)=>character(cue,place,name,role,detail,until);

export function wuYouxingEpisode(quote){
  return episode(places,[
    {
      ...base,...lake,phase:"opening",when:"晚明 · 约1641年前后",area:"宜兴 / 太湖 / 苏州洞庭东山",
      heading:"从太湖西边的宜兴，转到苏州洞庭山",
      opening:"沿太湖认宜兴、苏州与洞庭东山。接着看这个医者为何写下疫年。",
      caption:"现代太湖岸线作定位 · 吴有性的诊治路线未详",sites:["yixing","taihu","suzhou","dongshan"],
      spoken:[
        say("卢象升那篇停在宜兴的祠堂。宜兴在太湖西边。把地图向东移，在湖的东北面，找到明代苏州府城。往城的西南看，太湖岸边伸出去的这一带，就是今天的洞庭东山。","context"),
        say("这个故事里写书的人叫吴有性，字又可。《清史稿》记他是吴县人，住在太湖洞庭山。后来，我们能从他留下来的书里看到，晚明一家人接连病倒时，病人和医者各遇到了什么难题。","context"),
      ],
      actions:[
        mark(null,"yixing","宜兴 · 上一篇的祠堂"),
        mark("宜兴在太湖西边","taihu","太湖 · 宜兴以东"),
        pan("把地图向东移","宜兴在太湖西侧，苏州在东北",[120.24,31.36,1.16]),
        mark("找到明代苏州府城","suzhou","苏州府城 · 太湖东北"),
        mark("洞庭东山","dongshan","洞庭东山 · 太湖一侧"),
        who("叫吴有性","dongshan","吴有性（字又可）","official","吴县医者；在太湖洞庭山一带生活","住在太湖洞庭山"),
        card("从他留下来的书里","doctor","dongshan"),
      ],
      sources:[preface,wuHistory,medicine,shrine],
    },
    {
      ...base,...east,phase:"action",when:"1641年 · 崇祯十四年",area:"山东 / 浙江 / 南直隶 / 北直隶",
      heading:"一六四一年，自序记了四片地方",
      opening:"按《温疫论》自序逐处标出地名。标记只表示文献提到这个区域。",
      caption:"1641年 · 因文献点名而标 · 区域标记无患病数",sites:["suzhou","shandong","zhejiang","nanzhili","beizhili"],
      quote,spoken:[
        say("先把地图拉远。吴有性在《温疫论》的自序里，记的是崇祯辛巳年，也就是一六四一年。那一年，几片地方都有疫病流行。"),
        ...(quote?[say(quote.text,"quote")]:[]),
        say("浙省就是浙江。南北两直，是南直隶和北直隶。南直隶辖南京、苏州等地，北直隶以京师周边一带为中心。他说那年农历五六月，患病的情形更重，有的全家相继染病。自序记下各地见闻，没写出疫病是从哪一地传往哪一地的。"),
      ],
      actions:[
        mark(null,"suzhou","苏州 · 上一幕所见"),
        ...(quote?[
          mark("山东","shandong","山东 · 自序记疫","wu-record",{cueKind:"quote"}),
          mark("浙省","zhejiang","浙江 · 自序记疫","wu-record",{cueKind:"quote"}),
          mark("南北两直","nanzhili","南直隶 · 自序记疫","wu-record",{cueKind:"quote"}),
          mark("南北两直","beizhili","北直隶 · 自序记疫","wu-record",{cueKind:"quote"}),
        ]:[]),
        card("农历五六月","months","suzhou",{material:"wenyi-preface",panelHeight:107}),
      ],
      sources:[preface,local,diseaseHistory,atlas],
    },
    {
      ...base,...lake,phase:"action",when:"1641年 · 江南病家",area:"苏州府吴江一带",
      heading:"县志记下吴江一户人的遭遇",
      opening:"从区域转到苏州吴江。县志追记陈家，《温疫论》另记其他病家。",
      caption:"家中场面根据文字示意 · 住址与具体病情未详",sites:["suzhou","wujiang"],
      spoken:[
        say("看看太湖东面的吴江。清代编的《吴江县志》追记一六四一年当地的大疫，说陈君山一家多人病亡，亲戚邻居都不敢到他家探看。县志没有交代这家住在哪条街。"),
        say("吴有性的书里还写到另一种困境。有病家听信再等几天就会自己好，等到病势变重，已耽误了诊治。书里没有记下这些病家的名字。"),
      ],
      actions:[
        mark("太湖东面的吴江","wujiang","吴江 · 县志查到的疫况","wu-record"),
        card("清代编的《吴江县志》","gazetteer","wujiang"),
        card("陈君山一家","family","wujiang"),
        card("亲戚邻居","door","wujiang"),
        card("再等几天就会自己好","waiting","wujiang"),
        card("已耽误了诊治","delayed","wujiang"),
      ],
      sources:[local,preface],
    },
    {
      ...base,...lake,phase:"action",when:"1641—1642年 · 医者的观察",area:"苏州洞庭 · 吴有性的行医背景",
      heading:"同样是怕冷、发热，病的进程并不都一样",
      opening:"沿书里的观察次序看症状和变化，再看他为何要把两类病分开讨论。",
      caption:"内容为吴有性的历史观察 · 病例未详",sites:["dongshan"],
      spoken:[
        say("吴有性在《温疫论》里，把诊治中看到的变化写下来。他见到有人先怕冷，随后发热，后来只发热，不再怕冷。也有人最初病势不显，过几天却突然变重。"),
        say("他写到，有医生把这样的病当成古代医书里伤寒那一类，照旧办法去处理。吴有性觉得，症状有些像，发病后的变化却不同，一照旧法容易耽误。正是眼前这些病家的情形，让他想写一本书，把温疫单独讲明白。"),
      ],
      actions:[
        mark(null,"dongshan","吴县东山 · 吴有性故里一带"),
        who("吴有性在《温疫论》里","dongshan","吴有性","official","吴县医者，写下疫病的观察","看到的变化"),
        card("有人先怕冷","symptoms","dongshan"),
        card("过几天却突然变重","differentCourses","dongshan"),
        card("古代医书里伤寒","oldCategory","dongshan"),
        card("想写一本书","separate","dongshan"),
      ],
      sources:[chapter,preface,medicine],
    },
    {
      ...base,...lake,phase:"action",when:"1642年 · 《温疫论》的解释",area:"吴县洞庭 · 从书页读戾气",
      heading:"他把病因解释为「戾气」，又怎样想到相传染",
      opening:"按《原病》把当时的解释和实际观察放在一页里看。",
      caption:"戾气和口鼻是吴有性的理论 · 用纸面概念图示意",sites:["dongshan"],
      spoken:[
        say("在吴有性的说法里，四季变冷变热，还不足以解释为什么有人接二连三染疫。他用异气，也叫戾气，来解释病从何来。他认为这种气可以从口鼻进入，人也会彼此传染。"),
        say("这是十七世纪医者用当时的概念提出的解释。吴有性在书里追问，人是怎么得病的，为什么一户人接连病倒，发病以后的变化又为什么不一样。"),
      ],
      actions:[
        mark(null,"dongshan","洞庭 · 《温疫论》成书背景"),
        card("也叫戾气","historicalTheory","dongshan"),
        card("从口鼻进入","mouthNose","dongshan"),
        card("一户人接连病倒","questions","dongshan"),
      ],
      sources:[preface,chapter,medicine,siku],
    },
    {
      ...base,...east,eraLabel:"以现代术语回看",phase:"action",when:"今天回看 · 史料可以回答什么",area:"1641年自序所载几片地方",
      heading:"观察到成户生病，和查明病原是两件事",
      opening:"用今天的词说明病原和传播途径各指什么，再回到史料本身。",
      caption:"区域仍据1641年自序所记 · 图上无共同传播线",sites:["shandong","zhejiang","nanzhili","beizhili"],
      spoken:[
        say("换到今天，能引起感染的细菌、病毒等，叫病原体。传播途径说的是病原怎样从来源传到人身上。两者需要分别找证据。戾气是吴有性当时提出的解释，不能直接换成一种细菌或病毒的名字。"),
        say("回到地图。书里提到几个地方都在闹疫，也记下整户染病的情形。单凭这些文字，分不清每处是什么病，也不能确定它们是不是同一次传播。"),
      ],
      actions:[
        card("换到今天","modernAgent","shandong"),
        card("传播途径说的是","modernTransmission","shandong"),
        card("戾气是吴有性","modernLimits","suzhou"),
        mark("几个地方都在闹疫","shandong","山东 · 1641年原序","wu-record"),
        mark("几个地方都在闹疫","zhejiang","浙江 · 1641年原序","wu-record"),
        mark("几个地方都在闹疫","nanzhili","南直隶 · 1641年原序","wu-record"),
        mark("几个地方都在闹疫","beizhili","北直隶 · 1641年原序","wu-record"),
        card("单凭这些文字","records","dongshan"),
      ],
      sources:[currentTerms,diseaseHistory,preface,siku],
    },
    {
      ...base,...lake,phase:"action",when:"1642年 · 崇祯壬午仲秋",area:"苏州洞庭 · 自序署淡淡斋",
      heading:"第二年秋天，吴有性把讨论写成一部书",
      opening:"按自序把疫年、写作意图和署年排在一起。书斋确址未详。",
      caption:"洞庭只作方位参照 · 署年按作者自序",sites:["dongshan"],
      spoken:[
        say("把时间拨回一六四二年。吴有性在自序末署崇祯壬午仲秋，也就是这一年的农历八月。落款还写了姑苏洞庭和他的书斋名。书斋具体在什么位置，现在只好标到洞庭一带。"),
        say("他把此前观察到了什么、怎么理解病程，以及自己积下的经验写在书里，希望懂行的人读了能来指正。那一年没能留下姓名的病家，就这样随着自序里的文字传了下来。"),
      ],
      actions:[
        mark(null,"dongshan","洞庭一带 · 自序署地"),
        card("署崇祯壬午仲秋","date","dongshan",{material:"wenyi-signature"}),
        card("他的书斋名","study","dongshan"),
        card("来指正","openBook","dongshan"),
      ],
      sources:[preface,chapter,suzhouHistory,medicine],
    },
    {
      ...base,map:"today",...noTerritories,...editions,eraLabel:"书本的流传",phase:"action",when:"清代 / 1803年 / 今日藏地",area:"苏州 / 京都 / 台北馆藏",
      heading:"有人续写，有人抄录，也有人在海外翻刻",
      opening:"分别标出写书地、刊刻地和今天的馆藏地。各版流传路线未详。",
      caption:"只标版本与馆藏 · 书籍转递路线未详",sites:["dongshan","kyoto","taipei"],
      spoken:[
        say("书传下去以后，清代医生戴天章据原书继续讨论疫病。乾隆年间，文渊阁《四库全书》还收录了吴有性的书，今天这部抄本收藏在台北故宫博物院。"),
        say("地图再向东找京都。早稻田大学图书馆所藏的一部一八零三年京都刊本，翻刻的是刘奎等人在原书上重编的《瘟疫论类编》。翻到里头还能看到吴有性写的自序。我们知道这部书在哪里印，早期如何传到日本，留待版本资料再追查。"),
      ],
      actions:[
        mark(null,"dongshan","洞庭 · 吴有性成书背景"),
        card("清代医生戴天章","continued","dongshan"),
        card("文渊阁《四库全书》","siku","dongshan"),
        mark("收藏在台北故宫博物院","taipei","台北故宫博物院 · 现藏","wu-memory"),
        mark("再向东找京都","kyoto","京都 · 1803年翻刻","wu-memory"),
        card("一八零三年京都刊本","kyoto","kyoto",{material:"wenyi-kyoto"}),
        card("还能看到吴有性写的自序","backToPreface","kyoto"),
      ],
      sources:[preface,wuHistory,siku,waseda],
    },
    {
      ...base,...north,phase:"aftermath",when:"1643—1644年 · 回到明末",area:"京师 · 下一篇",
      heading:"书页传了下来，地图回到北京城",
      opening:"把书先合上，按本纪回看1643年的京师，再接次年北京的故事。",
      caption:"京师疫况取自《明史》本纪 · 各地病因留有疑问",sites:["beijing"],
      relatedStories:[link("emotion-sent-chongzhen","北京城外的援军没到")],
      spoken:[
        say("后来人得以从不同版本读到吴有性怎样记下病家。合上书，把地图拉回同一时代的北京。《明史》另记，一六四三年，京师从农历二月到九月发生大疫，朝廷下令施粥救治，收葬城中无人收殓的遗体。","resolution"),
        say("这些记录留住了人病倒之后发生的事。再过一年，战事逼到北京城外，城里还在等援军。下一篇，地图就留在这里。","memory"),
      ],
      actions:[
        mark("拉回同一时代的北京","beijing","京师 · 今北京","wu-record"),
        card("从农历二月到九月","capitalNotice","beijing"),
        card("下令施粥救治","capitalAid","beijing"),
        card("战事逼到北京城外","close","beijing"),
        mark("战事逼到北京城外","beijing","北京 · 下一篇","wu-local"),
      ],
      sources:[court,courtScan,preface,siku],
    },
  ],{eraLabel:"明末 · 崇祯年间",shortLabels:true});
}
