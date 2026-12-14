import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {atlas} from "./late-ming-frames.mjs";
import {lateMingTerritories} from "./late-ming-territories.mjs";

export const zuoGuangdouId="emotion-v4-zuo-shi";
export const zuoGuangdouTitle="左光斗与史可法 · 狱门外有人奔走";

const ming=["《明史》卷二四四 · 左光斗、杨涟等传","https://zh.wikisource.org/wiki/明史/卷244#左光斗"];
const fang=["方苞《左忠毅公轶事》","https://zh.wikisource.org/wiki/左忠毅公軼事"];
const sun=["《清史稿》卷四八〇 · 孙奇逢传","https://zh.wikisource.org/wiki/清史稿/卷480#孫奇逢"];
const sunRecords=["《清史列传》卷六六 · 孙奇逢传","https://upload.wikimedia.org/wikipedia/commons/d/d1/SSID-12321034_%E6%B8%85%E5%8F%B2%E5%88%97%E5%82%B3_66%E5%86%8A.pdf#page=3"];
const shi=["《明史》卷二七四 · 史可法传","https://zh.wikisource.org/wiki/明史/卷274#史可法"];
const chronicle=["谷应泰《明史纪事本末》· 左光斗死于狱中","https://www.shidianguji.com/mid-page/7661749652073709577"];
const cemetery=["《光绪重修安徽通志》卷五九 · 左光斗墓","https://www.shidianguji.com/book/CADAL02085211/chapter/1lcst09ie5rfo"];
const temple=["中国社会科学网《探访桐城文化遗迹》· 左忠毅公祠","https://www.cssn.cn/dfpd/djbd/202506/t20250619_5880245.shtml"];
const museum=["中国江苏网 · 史可法纪念馆衣冠冢","https://tour.jschina.com.cn/newztk/2024pdbwgzb/jpww/202504/t20250417_3561351.shtml"];
const zhou=["《明史》卷二四五 · 周顺昌与苏州五人","https://zh.wikisource.org/wiki/明史/卷245#周順昌"];
const epitaph=["张溥《五人墓碑记》","https://zh.wikisource.org/wiki/五人墓碑記"];

const loc=(name,coords,source,description,labelSide="right",precision="city")=>({...place(name,coords,source,description,labelSide),precision});
const places={
  tongcheng:loc("桐城县旧城 · 今安徽桐城",[116.951,31.036],ming,"明代桐城县的参照点，不以旧县城位置代替左家宅址或父老送别处。","left"),
  anqing:loc("安庆府 · 今安庆旧城",[117.042,30.506],shi,"桐城当时属安庆府。史可法后来曾分巡安庆、池州。","left"),
  beijing:loc("京师 · 今北京旧城",[116.398,39.916],ming,"审讯和左光斗死于狱中所涉京师，仅作城区约位，不指认牢房。","left"),
  rongcheng:loc("容城 · 今河北容城",[115.862,39.043],sun,"孙奇逢是容城人。以今县城一带标出参与奔走者所来自的地区。","left","region"),
  dingxing:loc("定兴 · 今河北定兴",[115.807,39.266],ming,"鹿正是定兴人。筹款聚集处和各捐助者住址均未详。","right","region"),
  shanhaiguan:loc("榆关 · 今山海关一带",[119.756,40.013],sun,"孙承宗当时督师的关门一带。图中连线指请求营救的方向。","right","region"),
  nanjing:loc("南京 · 南明弘光朝廷所在地",[118.794,32.050],shi,"福王朱由崧在南京建立弘光政权；南京取旧城坐标。","left"),
  yangzhou:loc("扬州 · 今扬州旧城",[119.437,32.398],shi,"史可法督师守扬州，史书和纪念地都保存了他的事迹。"),
  shrine:loc("左忠毅公祠 · 今桐城北大街",[116.950,31.047],temple,"以北大街一带标现存祠堂，原送别的地方不详。","left","region"),
  memorial:loc("史可法纪念馆 · 扬州梅花岭",[119.438,32.404],museum,"扬州城北梅花岭，纪念馆内有史可法衣冠冢。","right","region"),
  suzhou:loc("苏州府城 · 今苏州古城",[120.620,31.310],zhou,"下一篇的苏州五人案，先按苏州府城定位。","right"),
  ming1626:loc("明",[114.2,36.5],atlas,"明以北京为都。疆域采用附近的1626年例。","left","region"),
  jin1626:loc("后金",[124.8,43.2],atlas,"后金在明东北方。用1626年例作地望参照。","right","region"),
  joseon1622:loc("朝鲜",[127.4,38.0],atlas,"用1622年例供查辽东以东方位。","right","region"),
};
const tianqi={
  initialTerritories:["ming1626","jin1626","joseon1622"],
  contextMap:{replaceTerritories:true,territories:lateMingTerritories,principal:"ming1626",
    references:[{place:"ming1626",name:"明",idleLabel:"明",color:"#b5694d"},
      {place:"jin1626",name:"后金",idleLabel:"后金",color:"#866984"},
      {place:"joseon1622",name:"朝鲜",idleLabel:"朝鲜",color:"#6b8b83"}]},
};
const base={map:"qing-before",mapLayout:"zuo-guangdou",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"按身份绘制的示意人物"}};
const camera=(key,bounds,start,compactStart)=>({regionalCamera:{id:zuoGuangdouId+"-"+key,bounds,start,compactStart}});
const lens=(key,bounds,start,compactStart,locatorOverview,fullMapContext=tianqi)=>({
  ...camera(key,bounds,start,compactStart),physical_map:true,
  contextMap:{replaceTerritories:true,references:[],locatorOverview},fullMapContext,
});
const opening=camera("entry",[108.4,27.8,129.1,45.9],[118.4,36.2,.96],[118.4,36.8,.87]);
const capital=lens("capital",[115.49,39.16,117.34,40.99],[116.55,40.36,.98],[116.58,40.38,.90],"北京旧城 · 叙事地点只定位到京师");
const north=camera("northbound",[112.7,29.4,122.4,42.45],[117.05,36.13,.99],[117.04,36.05,.85]);
const fanYang=lens("fanyang",[114.75,38.25,121.15,41.7],[117.42,40.08,.97],[117.53,40.19,.86],"容城、定兴在京师西南 · 榆关在京师东北");
const returnHome=lens("return",[112.73,29.05,122.82,41.85],[117.02,35.67,.98],[117.13,36.19,.88],"从京师往南回看桐城",null);
const yangzhou=lens("where-river-meets-canal",[115.58,29.4,121.4,34.2],[118.39,32.52,1.02],[118.85,32.82,.90],"桐城往东 · 南京与长江北岸的扬州",null);
const memory=lens("memorial",[115.83,29.92,120.43,33.38],[118.22,32.35,.98],[118.25,32.40,.90],"桐城北大街的左祠 · 扬州城北的史公祠",null);
const next=lens("suzhou",[117.5,30.0,122.42,34.0],[119.95,32.21,.97],[120.01,32.44,.92],"从长江北岸的扬州，转到东南方的苏州");
const pin=(cue,place,label,owner="zg-ming")=>({type:"city-control",cue,place,label,owner});
const art=(cue,state,place,extra={})=>({type:"zuo-guangdou-visual",cue,state,place,locate:false,...extra});
const pan=(cue,guidance,view)=>({...callout(cue,guidance),view});
const way=(cue,nodes,direction,tone,traveler,until)=>({
  ...arrow(cue,nodes,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:4600,
});

export function zuoGuangdouEpisode(quote){
  return episode(places,[
    {
      ...base,...opening,...tianqi,
      phase:"opening",when:"1624—1625年 · 明朝天启年间",area:"桐城 / 北京 / 辽东",
      heading:"从熊廷弼案转回桐城，认识左光斗",
      opening:"湖北江夏以东是安庆、桐城。先找明朝京师和江南旧县的位置。",
      caption:"明、后金取1626年例 · 朝鲜取1622年例 · 桐城用明旧县城约位",sites:["beijing","tongcheng","anqing"],
      spoken:[
        say("上一回在江夏讲到熊廷弼。把地图沿长江向东，从安庆往北看，就是明代的桐城县。左光斗是当时的桐城人。这一篇另一头是明朝京师北京。东北仍有后金，朝廷里正是魏忠贤掌权的天启年间。","context"),
        say("左光斗考中进士后做了御史。御史可以查问官员失职，也可以直接上奏。他曾管过京畿附近的屯田，向朝廷提出疏河、修渠、建闸，让田地有水可引，水多了也能排出去。","context"),
      ],
      actions:[
        pin(null,"anqing","安庆 · 桐城往南"),
        pin("明代的桐城县","tongcheng","桐城 · 明代旧县城约位"),
        pin("明朝京师北京","beijing","北京 · 明朝京师"),
        pan("明朝京师北京","由桐城北望京师 · 左光斗曾在这里任御史",[117.41,38.48,1.02]),
        art("提出疏河、修渠、建闸","water","beijing",{locate:true}),
      ],
      sources:[ming,atlas,temple],
    },
    {
      ...base,...capital,
      phase:"action",when:"1624—1625年 · 朝中弹劾与案情牵连",area:"北京旧城",
      heading:"先是被撤职，后来名字进了汪文言案",
      opening:"先分清上疏、撤职和重办旧案，再回到南边看逮捕。",
      caption:"朝中事取京师旧城区定位",sites:["beijing"],
      spoken:[
        say("天启四年，杨涟上疏弹劾魏忠贤，左光斗参与商议，自己也准备奏疏。还没递上去，他和杨涟已经被撤职。第二年，魏忠贤一党重办汪文言的案子。汪文言是与杨涟、左光斗等官员有往来的幕僚，左光斗的名字也被牵了进去。","action"),
      ],
      actions:[
        pin(null,"beijing","北京 · 朝廷与诏狱","zg-custody"),
        character("杨涟上疏弹劾","beijing","杨涟","official","上疏弹劾魏忠贤","准备奏疏"),
        art("自己也准备奏疏","memorial","beijing"),
        art("已经被撤职","dismissed","beijing"),
        art("重办汪文言的案子","inquest","beijing"),
      ],
      sources:[ming,chronicle],
    },
    {
      ...base,...north,...tianqi,
      phase:"action",when:"1625年 · 从桐城被押往京师",area:"桐城 / 北京",
      heading:"老人与年轻人拉住马头，官差仍把人带走",
      opening:"从案卷回到逮捕现场，再把目的地落到京师。",
      caption:"送别只取明代桐城一带 · 押送线路只画总体去向",sites:["tongcheng","beijing"],
      spoken:[
        say("同一件事，回到南边来看。差役南下来捕人。《明史》记，父老子弟拉住马头痛哭，连来押人的差役也擦泪。并没有留下哪条街道、哪一处路口，也没有记住这些家乡人的姓名。","action"),
        say("左光斗还是被押走了。从桐城到北京，是从江北向北走。到了京师，他被关进皇帝下令关押犯人的诏狱。","action"),
        say("主持审讯的许显纯指控左光斗等收过熊廷弼等人的钱。《明史》写他们在严刑下作了不实供认，以为案子转到刑部便能暂缓，最后还是关在诏狱。听见这件事，有一群人去筹钱。","action"),
      ],
      actions:[
        pin(null,"tongcheng","桐城一带 · 送别约位"),
        art("父老子弟拉住马头","farewell","tongcheng",{locate:true}),
        art("从桐城到北京","close","tongcheng"),
        way("从桐城到北京",["tongcheng","beijing"],"被押北上 · 桐城一带 → 京师","retreat","escort"),
        pin("到了京师","beijing","北京 · 到京下诏狱","zg-custody"),
        art("在严刑下作了不实供认","coerced","beijing",{locate:true}),
      ],
      sources:[ming,chronicle],
    },
    {
      ...base,...fanYang,
      phase:"action",when:"1625年 · 京师以南有人筹款",area:"容城 / 定兴 / 京师 / 榆关",
      heading:"出了狱门看另一群人，他们怎样救人",
      opening:"容城、定兴是参与人的乡里。只画可跟踪的援助方向。",
      caption:"筹款地点与捐款人名单不详 · 榆关连线表示请援",sites:["rongcheng","dingxing","beijing","shanhaiguan"],
      spoken:[
        say("向北京西南看，容城的读书人孙奇逢、定兴的鹿正先后奔走，张果中也加入。他们照应被捕者的亲人。孙奇逢还写信，请在榆关督师的孙承宗想办法。孙承宗请求回京面陈，这一趟没有获准。","context"),
        say("依《明史》，许多生员响应，也就是在官学读书的人。他们凑钱，想替左光斗交官府追索的所谓赃款，换来一点缓办的时间。钱还没救到人，左光斗和杨涟已经死在狱中。","action"),
      ],
      actions:[
        pin(null,"beijing","京师 · 左光斗被囚","zg-custody"),
        pin("容城的读书人","rongcheng","容城 · 孙奇逢乡里"),
        character("容城的读书人孙奇逢","rongcheng","孙奇逢","resident","容城读书人 · 奔走营救","还写信"),
        pin("定兴的鹿正","dingxing","定兴 · 鹿正乡里"),
        character("定兴的鹿正","dingxing","鹿正","resident","定兴人 · 与孙奇逢一同奔走","还写信"),
        art("他们照应被捕者的亲人","shelter","dingxing"),
        pin("在榆关督师","shanhaiguan","榆关 · 孙承宗督师地"),
        way("孙奇逢还写信",["rongcheng","shanhaiguan"],"请援信 · 由畿南指向榆关","planned","letter"),
        art("这一趟没有获准","blocked","shanhaiguan"),
        art("他们凑钱","funds","rongcheng",{locate:true}),
        art("已经死在狱中","tooLate","beijing"),
      ],
      sources:[ming,sun,sunRecords],
    },
    {
      ...base,...capital,
      phase:"action",when:"方苞追述 · 京畿识才",area:"北京 / 京畿一带",
      heading:"方苞写的那个读书人，后来成了学生",
      opening:"切入清初方苞的追述，画面只用书稿和衣物示意。",
      evidenceLabel:"清初方苞的追述",caption:"寺院所在未详 · 地图只标京畿大致位置",sites:["beijing"],
      spoken:[
        say("还有一条线，是清初桐城人方苞写下的。他说这段往事听自父辈。方苞记左光斗视学京畿，也就是到京城附近巡视考学。在风雪中，他见一名学生伏在桌上睡着，读完文章，给他盖上自己的衣裘。","memory"),
        say("到考试时，左光斗才把那篇文章和学生的名字联系起来。方苞说他把史可法的考卷列为第一，还请他见家里人。那座寺是哪一座，文章没有写。现在把地图只留在京畿一带。","memory"),
      ],
      actions:[
        pin(null,"beijing","京畿一带 · 寺院未详","zg-text"),
        art("清初桐城人方苞写下的","source","beijing"),
        art("给他盖上自己的衣裘","cloak","beijing",{locate:true}),
        art("把史可法的考卷列为第一","examination","beijing"),
      ],
      sources:[fang,shi],
    },
    {
      ...base,...capital,
      phase:"resolution",when:"1625年党狱 · 方苞追述探狱",area:"北京旧城",
      heading:"文章里，学生进来，老师却催他离开",
      opening:"方苞的叙述经过转述，保留史传和文学追记各自的范围。",
      evidenceLabel:"清初方苞的追述",caption:"狱门、衣筐和相见据方苞追述 · 不还原牢室",sites:["beijing"],
      quote,
      spoken:[
        say("按方苞的写法，左光斗下狱后，史可法一直想去看他。后来一个守狱的人答应引他进去。方苞写史可法换旧衣、背筐，进了去。他听见的那句话，也是后来才由这篇文章传下来。","memory"),
        say("文中，左光斗认出学生的声音，反而催他走。他担心史可法也被牵进去，问了这一句。","memory"),
        say(quote.text,"quote"),
        say("方苞写史可法没再说话，赶紧出了狱门。《明史》能确认的是左光斗和杨涟同一天在狱中遇害。探狱的经过和这段话，来自方苞的追述。","resolution"),
      ],
      actions:[
        pin(null,"beijing","北京 · 厂狱涉案区域","zg-text"),
        art("一个守狱的人答应引他进去","gate","beijing"),
        art("史可法换旧衣、背筐","basket","beijing"),
        art("左光斗认出学生的声音","encounter","beijing"),
        art(quote.text,"quote","beijing",{cueKind:"quote",text:quote.text}),
        art("赶紧出了狱门","leave","beijing"),
        pin("在狱中遇害","beijing","京师 · 左光斗和杨涟遇害","zg-custody"),
        art("同一天在狱中遇害","died","beijing"),
      ],
      sources:[ming,fang,chronicle],
    },
    {
      ...base,...returnHome,
      phase:"aftermath",when:"左光斗死后 · 归乡与追赠",area:"北京 / 桐城",
      heading:"人没救下来，家属仍要面对追索",
      opening:"转回史传记下的家属遭遇和后续归葬。",
      caption:"归乡只显示两地关系 · 家属住处、经办路线未详",sites:["beijing","tongcheng"],
      spoken:[
        say("左光斗死后，官府继续到家里追索。史书记下他的长兄左光霁受牵连而死，母亲为儿子哭泣，也去世了。《清史稿》还记孙奇逢等人在这些案子过后，继续照应遗属和归葬。旧《安徽通志》把左光斗墓记在桐城北面的白沙岭。","memory"),
        say("魏忠贤倒台以后，朝廷给左光斗追赠官职。又过了多年，南京的南明弘光朝廷给他追谥忠毅。书名里的左忠毅公，说的就是左光斗。","memory"),
      ],
      actions:[
        pin(null,"beijing","京师 · 左光斗狱案","zg-custody"),
        pin("到家里追索","tongcheng","桐城县一带 · 家属归处"),
        art("他的长兄左光霁","family","tongcheng"),
        art("继续照应遗属和归葬","bones","tongcheng",{locate:true}),
        art("追赠官职","awards","beijing"),
        art("给他追谥忠毅","title","tongcheng"),
      ],
      sources:[ming,sun,cemetery],
    },
    {
      ...base,...yangzhou,map:"qing-south",
      phase:"aftermath",when:"崇祯年间至1645年 · 桐城到扬州",area:"桐城 / 南京 / 扬州",
      heading:"学生后来带兵，最后留在扬州",
      opening:"先看方苞写的探望，再沿《明史》走到扬州。",
      caption:"带兵与往来用分段地点说明 · 南京和扬州只标城点",sites:["tongcheng","nanjing","yangzhou"],
      spoken:[
        say("史可法后来当了官，奉命到安庆附近带兵。《明史》记过他在桐城一带的战事。方苞还写，史可法后来经过桐城，会去问候老师家里的长辈。战事见于史传，上门的细节由方苞留下。","memory"),
        say("再向东看，南京建立了南明弘光朝廷，史可法出督江北。到一六四五年，清军向南打到扬州。史可法回守，派人请各镇来援，最后城破遇害。家人没能辨认遗体，后来在扬州城外梅花岭为他立衣冠冢。","memory"),
      ],
      actions:[
        pin(null,"tongcheng","桐城 · 左光斗家乡"),
        art("问候老师家里的长辈","visit","tongcheng",{locate:true}),
        pin("南京建立了","nanjing","南京 · 南明弘光朝廷"),
        pan("再向东看","沿江东看 · 南京和扬州在长江两侧",[118.95,32.85,1.05]),
        pin("清军向南打到扬州","yangzhou","扬州 · 江北守城"),
        character("史可法回守","yangzhou","史可法","official","南明督师 · 回守扬州","城破遇害"),
        art("派人请各镇来援","defense","yangzhou",{locate:true}),
        pin("最后城破遇害","yangzhou","扬州 · 1645年失守","zg-qing"),
        art("为他立衣冠冢","robe","yangzhou"),
      ],
      sources:[shi,fang,museum],
      relatedStories:[link("city-yangzhou","扬州城破后的一家人")],
    },
    {
      ...base,...memory,map:"today",physical_map:true,
      phase:"aftermath",when:"今天 · 桐城北大街 / 扬州梅花岭",area:"桐城 / 扬州",
      heading:"一边有老师的祠，一边有学生的衣冠冢",
      opening:"两个今天还能寻访的地点，分别对应师生。",
      caption:"寻迹按所在街道或山岭标位 · 古寺与狱门未详",sites:["shrine","memorial"],
      spoken:[
        say("今天往回看，安徽桐城北大街还有左忠毅公祠，江苏扬州梅花岭可以到史可法纪念馆。城和城之间留下许多没写在名单里的人。留下名字的，有当年奔走筹款的孙奇逢和鹿正，也有后来把师生一段故事写下来的方苞。","memory"),
      ],
      actions:[
        pin("桐城北大街","shrine","桐城 · 左忠毅公祠","zg-memory"),
        pin("扬州梅花岭","memorial","扬州 · 史可法纪念馆","zg-memory"),
        art("扬州梅花岭可以到","memories","memorial",{locate:true}),
      ],
      sources:[temple,museum,fang,ming],
    },
    {
      ...base,...next,
      phase:"aftermath",when:"回到1626年 · 下一篇苏州五人",area:"扬州 / 苏州",
      heading:"把年份拨回天启六年，再往东南看苏州",
      opening:"从扬州转向苏州，把视线落到为周顺昌出面的人身上。",
      caption:"先回到天启六年 · 地图只标两座城",sites:["yangzhou","suzhou"],
      spoken:[
        say("回到一六二六年，离左光斗下狱只过了一年。从扬州把地图往东南移，到苏州。孙奇逢等人在周顺昌一案也有过奔走。下一篇留在苏州街头，看看出面请命的那五个人。","memory"),
      ],
      actions:[
        pin(null,"yangzhou","扬州 · 上一幕"),
        pan("从扬州把地图往东南移","时间拨回1626年 · 扬州向东南看苏州",[120.2,32.28,1.03]),
        pin("到苏州","suzhou","苏州 · 下一篇苏州五人"),
      ],
      relatedStories:[link("civilian-ming-suzhou-five","苏州五人")],
      sources:[zhou,epitaph,sun],
    },
  ],{shortLabels:true,eraLabel:"明 · 天启至南明"});
}
