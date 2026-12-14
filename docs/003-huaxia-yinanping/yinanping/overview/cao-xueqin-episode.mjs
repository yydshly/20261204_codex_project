import {arrow,callout,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const caoXueqinId="emotion-v4-cao-xueqin";
export const caoXueqinTitle="曹雪芹与《红楼梦》";

const dai=["《续修四库全书总目提要》卷五〇二 · 《南山集》版本","https://www.shidianguji.com/book/XXSK0000/chapter/1mm1365dvuply"];
const family=["陈熙远《人物与时代——院藏清初江宁织造曹家摺文献》","https://theme.npm.edu.tw/Academic/ChineseArtDownload.ashx?bid=10245&eid=0"];
const west=["北京市园林绿化局《曹雪芹与西山》· 敦诚、敦敏诗","https://yllhj.beijing.gov.cn/ztxx/lhysh/rw/202509/t20250928_4212413.shtml"];
const dunCheng=["敦诚《四松堂集》·《寄怀曹雪芹》影印","https://upload.wikimedia.org/wikipedia/commons/0/0a/SSID-12459795_四松堂集_全.pdf"];
const oldHouse=["北京日报《文化之旅｜曹雪芹纪念馆》· 旧居归属讨论","https://xinwen.bjd.com.cn/content/s5ff520e9e4b0ab4a95e3a373.html"];
const museum=["北京市政府 · 曹雪芹纪念馆","https://www.beijing.gov.cn/renwen/rwzyd/bwg/cxqjng/202301/t20230113_2899078.html"];
const copy=["国家图书馆出版社 · 《石头记古抄本汇编》","https://www.nlcpress.com/ProductView.aspx?Id=10908"];
const jiaxu=["胡适《影印乾隆甲戌〈脂砚斋重评石头记〉的缘起》","https://www.zhonghuashu.com/wiki/影印乾隆甲戌《脂硯齋重評石頭記》的緣起"];
const gengchen=["北京大学图书馆 · 藏庚辰抄本","https://www.lib.pku.edu.cn/3wxbz/34gwxzy/346gcxb/index.htm"];
const jiachen=["林冠夫《论梦觉本》· 甲辰序及过录本","https://www.aisixiang.com/data/136697.html"];
const jiachenScan=["国家图书馆所藏甲辰本 · 书影索引","https://zh.wikisource.org/wiki/File:紅樓夢_乾隆甲辰夢覺主人序本.pdf"];
const startText=["《脂砚斋重评石头记》甲戌本第一回","https://www.hanyuguoxue.com/book/zhiyanzhai-chongping-shitouji/1"];
const disputeDate=["《考证派红学的危机与生机》· 曹雪芹卒年讨论","https://rucres.ruc.edu.cn/userfiles/upload/resource/201803161639127063.pdf#page=132"];
const printed=["南京大学 · 《红楼梦》这样从手抄本走向世界","https://www.nju.edu.cn/info/1056/370511.htm"];
const chengjia=["程伟元序与高鹗叙 · 程甲本卷首","https://zh.wikisource.org/wiki/紅樓夢（程甲本）"];
const preface=["程伟元、高鹗《红楼梦引言》· 程乙本卷首","https://zh.wikisource.org/zh-hans/紅樓夢（程乙本）#引言"];
const review=["周绚隆《吴宓与二十世纪红学》· 后四十回与新版署名","https://www.chinawriter.com.cn/n1/2021/1102/c404064-32271117.html"];
const continuation=["《文艺报》· 后四十回成书的不同推断","https://wyb.chinawriter.com.cn/attachment/201804/02/88b5c5f0-614a-4819-8460-e1313cb81355.pdf#page=1"];

const sites={
  tongcheng:place("桐城 · 接《南山集》案",[116.951,31.036],dai,"承接戴名世篇末《南山集》传本。导览切换不是曹雪芹的行程。","left"),
  jiangning:place("江宁 · 曹家曾任织造",[118.79,32.05],family,"今南京。史料记曹頫一家由江宁返京，未复原具体驿路。","right"),
  beijing:place("北京旧城 · 清代京师",[116.39,39.91],family,"以京城为生平背景。抄写、编校或排印各本的具体屋址未标。","right"),
  xishan:place("北京西山 · 晚年活动约位",[116.184,39.986],west,"西山在京城以西。友人诗文与后世地望考察支持区域定位。","left"),
  memorial:place("国家植物园 · 曹雪芹纪念馆",[116.213,40.004],museum,"现有故事的寻迹点。纪念馆建在原正白旗39号院，是否为曹雪芹故居仍有争议。","left"),
  pku:place("北京大学图书馆 · 庚辰本",[116.311,39.991],gengchen,"此点标现今典藏机构，和抄本的写成地点分开。","right"),
  shanghai:place("上海博物馆 · 甲戌本",[121.476,31.231],copy,"此点标甲戌本所归藏的机构，按人民广场馆址定位，不表示书页当前展出地点。","right"),
};
const context={replaceTerritories:true,territories:{},labelsOnly:true,references:[
  {place:"qingCourt",coords:[115.72,40.8],name:"清 · 乾隆年间京师",pointOnly:true,tone:"qing",color:"#32685d"},
]};
const base={map:"qing-south",segment:2,physical_map:true,initialTerritories:[],contextMap:context,
  mapLayout:"cao-xueqin",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-nalan-lushi.svg",cellSize:96,columns:4,
    roles:["court","reader","scholar","editor"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:caoXueqinId+"-"+id,bounds,start,compactStart}});
const east=lens("east",[112,27.8,123.4,43.1],[117.07,33.92,1.04],[117.53,35.22,.96]);
const capital=lens("capital",[115.61,39.49,117.24,40.59],[116.12,40.04,1.02],[116.22,40.13,.94]);
const copies=lens("copies",[112.20,28.15,124.4,43.55],[117.9,36.81,1],[118.2,37.37,.93]);
const today={map:"today",segment:0,contextMap:null};
const mark=(cue,site,label,owner="reference")=>({type:"city-control",cue,place:site,label,owner});
const orient=(cue,guidance,view)=>({...callout(cue,guidance),view});
const power=(cue,...places)=>({type:"territory-context",cue,places});
const card=(cue,state,site="beijing",extra={})=>({type:"cao-xueqin-visual",cue,state,place:site,locate:false,panelHeight:148,...extra});

export function caoXueqinEpisode(quote){
  const tenYears=quote?.text ?? "十年辛苦";
  return episode(sites,[
    {
      ...base,...east,phase:"opening",when:"清初到乾隆中期 · 从桐城转到北京",area:"桐城 / 江宁 / 北京西山",
      heading:"《南山集》留下旧刻，另一部书先靠人手抄",caption:"桐城至北京为导览转场 · 曹家返京只示方向",
      opening:"从桐城拉远，先分清曹家旧事的江宁、清朝京师与城外的西山。",
      sites:["tongcheng","jiangning","beijing","xishan"],
      spoken:[
        say("上一站在桐城，戴名世的旧刻和抄本是后来的人一点点找回来的。现在把地图向北移到乾隆年间的北京。另一本书也先靠手抄传出去，它就是后来叫作《红楼梦》的《石头记》。写它的人，叫曹雪芹。","context"),
        say("要找曹家的旧事，得回看江宁，也就是今天的南京。清宫档案能查到曹家几代人做过江宁织造，为宫廷承办织造事务。雍正六年，曹家被抄，曹頫一家返回北京。再把镜头移到京城西郊。曹雪芹晚年的一些线索，就留在朋友的诗里。"),
      ],
      actions:[
        power(null),
        mark(null,"tongcheng","桐城 · 接《南山集》篇"),
        orient("向北移到乾隆年间的北京","向北 ↑ 桐城转看乾隆时期的北京",[116.94,36.70,1.0]),
        mark("乾隆年间的北京","beijing","北京 · 清朝京师","qing"),
        power("乾隆年间的北京","qingCourt"),
        card("它就是后来叫作","stoneTitle"),
        mark("回看江宁","jiangning","江宁 · 曹家织造任地"),
        card("清宫档案能查到","weaving","jiangning"),
        {...arrow("曹頫一家返回北京",["jiangning","beijing"],"向北 ↑ 曹家返京 · 方向示意","planned","family","再把镜头移到"),compact:true,priorityLabel:true,directionOverall:true},
        mark("移到京城西郊","xishan","西山 · 晚年活动一带"),
      ],sources:[dai,family,west,printed],
    },
    {
      ...base,...capital,phase:"action",when:"乾隆中期 · 友人的诗与西山",area:"北京旧城 / 西山一带",
      heading:"敦诚劝他著书，敦敏写他卖画",caption:"以友人诗文定位生平 · 黄叶村与旧居未确址",
      opening:"从京城向西，看友人怎样写这个会画画、也在写书的人。",
      sites:["beijing","xishan"],
      spoken:[
        say("从北京旧城向西，就是西山一带。曹雪芹名霑，雪芹是他的号。朋友敦诚在《寄怀曹雪芹》里回忆旧日相处，也劝他不要去求富人，最后落在一句：不如著书黄叶村。诗里有这个地名，却没说它在今天的哪座院子。"),
        say("敦诚的哥哥敦敏也写过他。敦敏诗里有一句，卖画钱来付酒家。一个劝他写书，一个写他卖画喝酒。这是熟人留在诗里的见闻。哪一年搬进哪处房屋，每一天怎样写书，这些诗没有记全。"),
      ],
      actions:[
        power(null),
        mark(null,"beijing","北京旧城 · 方位参照"),
        orient("向西，就是西山一带","向西 ← 从北京旧城看西山",[116.19,39.99,1.08]),
        mark("就是西山一带","xishan","西山 · 曹雪芹活动区域"),
        character("曹雪芹名霑","xishan","曹雪芹","scholar","名霑，友人也称他芹圃","诗里有这个地名"),
        card("朋友敦诚在《寄怀曹雪芹》里","duncheng","xishan"),
        card("不如著书黄叶村","yellowLeaves","xishan"),
        card("敦诚的哥哥敦敏","dunmin","xishan"),
        card("卖画钱来付酒家","painting","xishan"),
      ],sources:[west,dunCheng,oldHouse],
    },
    {
      ...base,...capital,phase:"action",when:"乾隆中期 · 史料与小说对读",area:"西山是生平参照 / 书中人物不落地",
      heading:"档案里有曹家，小说里有贾家",caption:"书中的贾府、人物与场景属于小说",
      opening:"把档案、朋友的诗与小说里的内容分别摆上地图。",
      sites:["xishan"],
      spoken:[
        say("曹家被抄，是清宫档案能查到的经历。翻开《石头记》，却从一块有来历的石头讲起，后来有贾宝玉、林黛玉，还有书里的贾府。林黛玉到荣国府，是小说第三回里的事。把这些人放在书页上，他们各有位置。"),
        say("曹家由盛转衰，可以帮助读者理解作者见过怎样的世界。档案里的人与小说里的人，仍需各自辨认。贾府的经历不能逐件拿来当曹家家史，西山也没有一处能据这几回书认定是他写下这些故事的房屋。"),
      ],
      actions:[
        power(null),
        mark(null,"xishan","西山 · 史料支持的活动区域"),
        card("清宫档案能查到的经历","archive","xishan"),
        card("一块有来历的石头","fiction","xishan"),
        card("贾宝玉、林黛玉","storyPeople","xishan"),
        card("档案里的人与小说里的人","evidence","xishan"),
      ],sources:[family,startText,copy,oldHouse],
    },
    {
      ...base,...capital,phase:"action",when:"1754与1760 · 抄本留下的纪年",area:"北京西山 / 手抄《石头记》",
      heading:"借到一本，就有人照着抄下去",caption:"甲戌、庚辰来自本中题记 · 具体抄写地点未详",
      opening:"认识两种抄本。看年代记号、正文、批语怎样留在不同的地方。",
      sites:["xishan"],
      spoken:[
        say("在曹雪芹还在世的时候，书就有人借来抄。一个本子第一回写着，脂砚斋甲戌抄阅再评，仍用《石头记》。甲戌对应一七五四年，所以后人叫它甲戌本。现存十六回。书前还有一处写道："),
        say(tenYears,"quote"),
        say("另一个抄本，有几册题庚辰秋定本，庚辰对应一七六零年。今天这部本子还存七十八回。读到这样的书页，能看到正文之外，有的批语夹在两行间，有的写在纸边。年份来自题记，告诉我们这些文字传下来的线索。"),
      ],
      actions:[
        power(null),
        mark(null,"xishan","西山 · 作者晚年活动区域"),
        card("有人借来抄","copy"),
        card("后人叫它甲戌本","jiaxu"),
        {...card(tenYears,"quote"),cueKind:"quote",text:tenYears},
        card("另一个抄本","gengchen"),
        card("正文之外","margins"),
      ],sources:[copy,jiaxu,gengchen,startText],
    },
    {
      ...base,...capital,phase:"action",when:"乾隆中后期 · 作者去世，抄本仍流传",area:"北京西山 / 甲辰本序",
      heading:"人已经不在，手抄本还在别人手里",caption:"卒年有异说 · 甲辰为序文年代",
      opening:"从友人的挽诗看到离别，再翻到作者身后一部抄本的卷首。",
      sites:["xishan","beijing"],
      spoken:[
        say("到乾隆中期，敦诚为曹雪芹写了挽诗。曹雪芹具体是哪一年去世的，研究者拿挽诗、抄本批语和敦敏的邀约诗对照，至今仍有不同判断。可以说的是，他生前没能见到这部书印成一百二十回。"),
        say("来到一七八四年。有一部八十回的抄本，卷首有署名梦觉主人的序，落款甲辰。它已经用《红楼梦》这个书名。先有读者抄过这部书，先有《红楼梦》这个名字，后来才有一百二十回的印本。"),
      ],
      actions:[
        power(null),
        mark(null,"xishan","西山 · 晚年活动一带"),
        card("敦诚为曹雪芹写了挽诗","mourning","xishan"),
        card("至今仍有不同判断","death","xishan"),
        card("落款甲辰","jiachen"),
        card("后来才有一百二十回的印本","beforePrint"),
      ],sources:[west,disputeDate,jiachen,jiachenScan,printed],
    },
    {
      ...base,...capital,phase:"action",when:"1791年 · 萃文书屋木活字印本",area:"清朝京师 / 初印本",
      heading:"程伟元、高鹗交出的，是一部一百二十回本",caption:"以北京作时代背景 · 排印场所不定位",
      opening:"先看程、高怎样说自己收书，再看手抄与木活字印书的差别。",
      sites:["beijing"],
      spoken:[
        say("到一七九一年，程伟元和高鹗把收来的文字整理在一起。程伟元自述，他几年来到处搜求，后来又弄到一批残稿。高鹗参与修辑。我们能读到他们在卷首怎样交代来路，今天却不能把那些残稿逐份找来查。"),
        say("这一版由萃文书屋用木活字排印。抄书，要一字一字抄；排印时，把刻好的单字排成一页，再刷印出来。书题《新镌全部绣像红楼梦》，一百二十回。后人把这部最早的一百二十回印本称为程甲本。"),
      ],
      actions:[
        power(null,"qingCourt"),
        mark(null,"beijing","北京 · 清朝京师","qing"),
        character("程伟元和高鹗","beijing","程伟元","editor","搜求抄本、参与整理和印行","高鹗参与修辑"),
        character("高鹗参与修辑","beijing","高鹗","scholar","参与修辑、校订","我们能读到"),
        card("他几年来到处搜求","collect"),
        card("刻好的单字排成一页","types"),
        card("新镌全部绣像红楼梦","chengjia"),
      ],sources:[printed,chengjia,preface,review],
    },
    {
      ...base,...capital,phase:"aftermath",when:"1792年 · 程乙本再校",area:"清朝京师 / 两种初期印本",
      heading:"第二年重印，他们拿第六十七回举例",caption:"两个版本都是120回 · 回文仍有差异",
      opening:"对照程甲、程乙两次印行，看整理者怎样交代他们选稿。",
      sites:["beijing"],
      spoken:[
        say("第二年，他们再对照各家抄本，有的地方补缺，有的改字，又印了一版，叫程乙本。两版都是一百二十回。读程乙本的引言，程伟元和高鹗举了第六十七回的例子：有的本子有这一回，有的没有；有的题目一样，正文却不一样。"),
        say("前八十回尚且如此，后四十回的来路就更不好追了。程、高说，后四十回是逐年搜得、合在一起，又整理了和前文对不起来的地方。这是整理者自己的交代。"),
      ],
      actions:[
        power(null),
        mark(null,"beijing","京师 · 清代背景"),
        card("又印了一版","chengyi"),
        card("第六十七回的例子","chapter67"),
        card("后四十回是逐年搜得","fromEditors"),
      ],sources:[printed,preface,review],
    },
    {
      ...base,...capital,phase:"aftermath",when:"后四十回 · 来源与署名",area:"版本对读 / 书稿来路未定",
      heading:"编印的人有姓名，续书的人还有争论",caption:"卷首自述、研究推断和通行校注本署名分别呈现",
      opening:"从版本比较看哪些事已经可知，哪些地方还在讨论。",
      sites:["beijing"],
      spoken:[
        say("早年有学者认为，后四十回主要出自高鹗，有人还推测他曾参考曹雪芹留下的提纲或残稿。也有人认为，续稿在程、高排印前就已流传，程伟元和高鹗主要负责收集、补缀和校订。现存材料还不能把这四十回逐段认给某个人。","resolution"),
        say("现在人民文学出版社的校注本，把前八十回署为曹雪芹著，后四十回署无名氏续，程伟元、高鹗整理。这给出了有根据的分工，也把仍待考的名字留了空。","memory"),
      ],
      actions:[
        power(null),
        mark(null,"beijing","北京 · 生平参照"),
        card("后四十回主要出自高鹗","gaoe"),
        card("续稿在程、高排印前就已流传","otherDraft"),
        card("现在人民文学出版社的校注本","byline"),
      ],sources:[preface,review,continuation],
    },
    {
      ...base,...copies,...today,phase:"aftermath",when:"今天 · 馆藏与西山寻迹",area:"上海 / 北京大学 / 北京西山",
      heading:"回到今天，读者还能把几种版本放在一起看",caption:"地图标现今典藏机构与纪念馆 · 各版本展出情况以馆方为准",
      opening:"把藏书的地点与作者活动的地点分开。最后从西山往苏州接陈芸。",
      sites:["shanghai","pku","memorial"],
      relatedStories:[link("civilian-qing-chen-yun","陈芸与《浮生六记》")],
      spoken:[
        say("把地图拉回今天。甲戌本归藏上海博物馆，庚辰本保存在北京大学图书馆。抄本和印本经过影印、校对，后来读者可以把不同的回目、字句和纸边的批语放在一起读。","memory"),
        say("北京西山还有曹雪芹纪念馆，在原正白旗三十九号院。这个院子是不是他的故居，学界仍有争议。到这里可以看展，回书页还能看见抄写和批读留下的痕迹。下一篇把地图转向苏州，从大部头小说转到沈复记下的陈芸和她的针线。","transition"),
      ],
      actions:[
        mark("甲戌本归藏上海博物馆","shanghai","上海博物馆 · 甲戌本"),
        mark("庚辰本保存在北京大学图书馆","pku","北京大学图书馆 · 庚辰本"),
        card("放在一起读","readTogether","pku"),
        orient("北京西山还有曹雪芹纪念馆","由藏本回到西山 · 国家植物园寻迹",[116.24,39.88,1.50]),
        mark("在原正白旗三十九号院","memorial","曹雪芹纪念馆 · 正白旗39号院"),
        card("是不是他的故居","museum","memorial"),
        focus("把地图转向苏州","memorial","book","下一篇 · 陈芸与《浮生六记》","从北京西山转看苏州"),
      ],sources:[copy,gengchen,printed,museum,oldHouse],
    },
  ],{eraLabel:"乾隆年间",shortLabels:true});
}
