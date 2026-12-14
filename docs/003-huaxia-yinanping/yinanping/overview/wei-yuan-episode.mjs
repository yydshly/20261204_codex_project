import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const weiYuanId="emotion-ed-wei-yuan";
export const weiYuanTitle="魏源与《海国图志》";

const preface=["魏源《海国图志》五十卷本原叙","https://zh.wikisource.org/zh-hans/海國圖志/原敘"];
const laterPreface=["魏源《海国图志》百卷本后叙","https://zh.wikisource.org/zh/海國圖志/後敘"];
const exchange=["伊犁州政府 · 林则徐在镇江把《四洲志》等资料交给魏源","https://www.xjyl.gov.cn/xjylz/c116238/202212/ce392d0740d44a2cb146966017abca60.shtml"];
const maps=["中国国家博物馆 · 马琼《〈海国图志〉“地球正背面图”研究》","https://www.chnmuseum.cn/yj/yjxshjl/hy/ytyjyth_1/ytyjzk/202607/t20260717_280927.shtml"];
const fifty=["中央研究院 · 五十卷本卷二舆图目录","https://ccts.sinica.edu.tw/catalog/detail.php?num=0014"];
const sixty=["中央研究院 · 六十卷本及增补","https://ccts.sinica.edu.tw/catalog/detail.php?num=0015"];
const folio=["中国国家图书馆藏 · 1849年刻本《海国图志》卷二","https://commons.wikimedia.org/wiki/File:NLC403-312001063006-17795_海國圖志_卷二.pdf"];
const nagasakiStudy=["王晓秋 · 据长崎输入书籍账册考述《海国图志》传入日本","https://nichibun.repo.nii.ac.jp/record/1630/files/symp_001__49__43_54__49_60.pdf#page=3"];
const japan=["日本国立国会图书馆 · 幕末《海国图志》的翻刻和节译","https://www.ndl.go.jp/en/d_exhibitions/honyaku/211"];
const japanEdition=["日本国立国会图书馆检索 · 1854年《海国图志》卷一节本","https://ndlsearch.ndl.go.jp/books/R100000136-I1970023484852749482"];
const edoBookshop=["弘前图书馆 · 《江户名所图会》书肆著录","https://adeac.jp/hirosaki-lib/catalog/mp000089-200010"];
const woodblock=["和歌山县立图书馆 · 滨口梧陵文库所藏六十卷本及批注","https://www.lib.wakayama-c.ed.jp/digitalarchive/cat92/cat/"];
const school=["《聊城地区志》 · 堂邑县柳林镇崇贤义塾","https://shandong-chorography.org/database/liaocheng-prefecture/section/18/article/325/"];

const sites={
  zhenjiang:place("京口 · 今镇江",[119.431,32.207],exchange,"林则徐与魏源会晤在镇江，交稿的具体地点未详。","left"),
  guangzhou:place("广州 · 编译《四洲志》",[113.264,23.129],exchange,"林则徐在广东禁烟时组织编译，以广州标编译活动所涉城市。","left"),
  yangzhou:place("扬州 · 序文及两次刊印",[119.444,32.393],preface,"镇江在长江南岸，扬州在北岸。编书和刊印作城市定位。","right"),
  gaoyou:place("高邮 · 百卷本刊地",[119.450,32.780],laterPreface,"高邮在扬州以北，魏源为百卷本作序。","above"),
  nagasaki:place("长崎 · 输入书籍记录",[129.875,32.750],nagasakiStudy,"标书籍抵达的港口。跨海虚线指传播方向，出发港口和实际航迹未定。","right"),
  edo:place("江户 · 今东京",[139.760,35.680],japanEdition,"标须原屋伊八书肆所在城市。箭头只串联输入和翻刻两个环节。","left"),
  liulin:place("堂邑柳林 · 今山东冠县柳林镇",[115.684,36.661],school,"标武训设崇贤义塾的柳林镇一带。","left"),
};
const base={map:"qing",segment:0,mapLayout:"wei-yuan",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-lin-zexu.svg",cellSize:96,columns:5,
    roles:["commissioner","official","naval","british","family"],caption:"人物按身份示意"}};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:weiYuanId+"-"+id,bounds,start,compactStart}});
const river=lens("river",[118.72,31.87,120.12,33.30],[119.4,32.45,1],[119.42,32.51,.94]);
const coast=lens("coast",[109.4,20.6,124.8,35.9],[116.85,28.07,1],[116.65,28.58,.9]);
const sea=lens("sea",[113.5,27.7,145,41],[129.1,34.1,1],[129.0,35.1,.87]);
const canal=lens("canal",[111.5,28.7,122.4,39.3],[117.53,34.15,1],[117.60,34.45,.91]);
const mark=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const panel=(cue,state,place="yangzhou")=>({type:"wei-yuan-visual",cue,state,place,locate:false,panelHeight:state==="world"?190:156});
const books=(cue,path,direction,travelMs,until)=>({...arrow(cue,path,direction,"envoy","book",until),
  travelMs,travelerCount:1,compact:true,priorityLabel:true,directionOverall:true});

export function weiYuanEpisode(quote){
  return episode(sites,[
    {
      ...base,...river,phase:"opening",when:"1841年 · 镇江交稿",area:"长江南岸的镇江 / 北岸的扬州",
      heading:"英舰打到镇江以前，这里交过一份译稿",
      caption:"清代格局取1820年例 · 故事从1841年镇江交稿讲起",
      opening:"从镇江认长江两岸，再跟一份稿纸过江去扬州。",
      sites:["zhenjiang","yangzhou"],
      spoken:[
        say("上一站，我们听见镇江人从城里往外逃。现在把时间拨回前一年。一八四一年，英舰还没有打到这里。林则徐已经被革职，奉命去伊犁，途中在镇江见到了魏源。","context"),
        say("魏源是湖南邵阳人，研究历代掌故，也关心怎么守海口。林则徐把自己在广东主持编译的《四洲志》等资料交给他。镇江在长江南岸，往北过江就是扬州。几年里，魏源从这里收到的一叠材料，编成了一部不断增补的书。"),
      ],
      actions:[
        mark(null,"zhenjiang","镇江 · 京口"),
        character("林则徐已经被革职","zhenjiang","林则徐","commissioner","主持编译，到镇江交稿","途中在镇江见到了魏源"),
        character("魏源是湖南邵阳人","zhenjiang","魏源","official","把收到的译稿编进《海国图志》","镇江在长江南岸"),
        panel("把自己在广东主持编译的","handoff","zhenjiang"),
        mark("往北过江就是扬州","yangzhou","扬州 · 长江北岸","qing"),
        books("往北过江就是扬州",["zhenjiang","yangzhou"],"镇江交稿 → 扬州编书 · 方位示意",5000),
      ],sources:[exchange,preface,maps],
    },
    {
      ...base,...coast,phase:"action",when:"广州编译 · 扬州作序",area:"广州 / 镇江 / 扬州",
      heading:"魏源手里的材料，最初从哪里来",
      caption:"连线串起编译、交稿和作序的地点 · 具体送稿路线未详",
      opening:"先看广州译成的《四洲志》，再看扬州书桌上增加了什么。",
      sites:["guangzhou","zhenjiang","yangzhou"],
      spoken:[
        say("在广州禁烟时，林则徐组织人手，把英国人慕瑞的世界地理书译编成《四洲志》。那本书写不同国家的地理和历史。魏源接手后，又添进中国的旧史、明代以来的海外见闻，还有近来传进来的外国图和文字。"),
        say("他在扬州写原叙时特别记下一件事，英国的船刚退出长江三个多月。对他来说，这些图和文字有一件眼下要做的事。沿海再来一支舰队，守海口的人得先弄清，对方从哪儿来，有什么本事。"),
      ],
      actions:[
        mark("在广州禁烟时","guangzhou","广州 · 林则徐组织编译"),
        panel("英国人慕瑞的","translation","guangzhou"),
        books("魏源接手后",["guangzhou","zhenjiang"],"广州译编 → 镇江转交 · 资料流向",4300,"又添进中国的旧史"),
        panel("又添进中国的旧史","sources"),
        mark("他在扬州写原叙时","yangzhou","扬州 · 魏源作原叙","qing"),
        panel("英国的船刚退出长江","river"),
        panel("守海口的人得先弄清","questions"),
      ],sources:[exchange,preface,maps],
    },
    {
      ...base,...river,phase:"action",when:"五十卷本 · 卷二舆图",area:"扬州 / 书里的世界",
      heading:"他让读者翻一页图，再看一国的见闻",
      caption:"地图用史料影印另页展示 · 图上轮廓依旧版原貌",
      opening:"图解世界图、各国专图、沿海图各让读者看见什么。",
      sites:["yangzhou"],
      spoken:[
        say("翻开五十卷本，第一卷先谈海防，第二卷摆出地图。书里有把地球分开看的两幅半球图，有英吉利国图，也有中国沿海图。看完图，再翻到各国的文字，就能把书里遇见的地名放回海岸和海洋之间。"),
        say("这些图是魏源找来的材料。他在序里把这次编书的意思说成一句。"),
        say(quote.text,"quote"),
        say("这里的长技，是他认为该学的造船、练水师等本事。原叙接着谈到人才和实事。知道别人的船和炮长什么样，清朝自己的事仍得有人去办。"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 《海国图志》","qing"),
        panel("第一卷先谈海防","layout"),
        panel("两幅半球图","world"),
        panel("有英吉利国图","countries"),
        panel("这些图是魏源找来的材料","comparison"),
        {...panel(quote.text,"originalWords"),cueKind:"quote",text:quote.text},
        panel("这里的长技","skills"),
        panel("原叙接着谈到人才和实事","practice"),
      ],sources:[preface,fifty,maps,folio],
    },
    {
      ...base,...river,phase:"action",when:"1843—1847年 · 扬州刊印",area:"扬州",
      heading:"五十卷怎么变成六十卷",
      caption:"卷数随版本推进 · 画面按卷数比较",
      opening:"先看初刻，再看后一版新添的船和水师材料。",
      sites:["yangzhou"],
      spoken:[
        say("一八四三年，五十卷本在扬州刊印。四年以后，扬州又刻出六十卷本。卷数加了十卷。增补的内容里，有仿造战船的议论，也有画出火轮船、配文字说明的图页。"),
        say("这让翻书的人能从一张沿海图，接着看到守海口的人所关心的器物。扬州的六十卷本刻出来以后，其中一些书越过了海。"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 两次刊印","qing"),
        panel("五十卷本在扬州刊印","fifty"),
        panel("又刻出六十卷本","sixty"),
        panel("有仿造战船的议论","steam"),
        panel("其中一些书越过了海","outbound"),
      ],sources:[maps,sixty,woodblock],
    },
    {
      ...base,...sea,phase:"action",when:"1851年 · 书到长崎",area:"中国东部 / 东海 / 日本长崎",
      heading:"先越过海的，是已经印成的书",
      caption:"东向虚线标书籍传播 · 不指定始发港口或实走航道",
      opening:"从中国东部转向长崎，再用输入书籍记录确认发生了什么。",
      sites:["yangzhou","nagasaki"],
      spoken:[
        say("一八五一年，日本长崎的输入书籍账册里，记下了《海国图志》。这时高邮的一百卷本还没刻出来。带书来的是往日本做买卖的中国商船。地图上的虚线标的是书传过去的方向，船实际从哪个港开出，沿哪条路走，这里不能确定。"),
        say("最初到长崎的那批书经过查验，进入幕府有关的文库和学问所。日本后来又有输入记录，一部书开始有了另一批读者。"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 已刊六十卷本","qing"),
        mark("日本长崎的输入书籍账册","nagasaki","长崎 · 输入书籍登记","guard"),
        panel("日本长崎的输入书籍账册","arrival","nagasaki"),
        books("带书来的是往日本做买卖的",["yangzhou","nagasaki"],"刊地方向 → 长崎 · 书籍传播示意",6200,"最初到长崎的那批书"),
        panel("经过查验","inspect","nagasaki"),
        panel("幕府有关的文库和学问所","library","nagasaki"),
      ],sources:[nagasakiStudy,japan,woodblock],
    },
    {
      ...base,...river,phase:"action",when:"1852年 · 高邮重刊",area:"扬州 / 高邮",
      heading:"百卷本把地图继续添厚",
      caption:"高邮为百卷本刊地 · 不指某间作坊",
      opening:"回到扬州以北的高邮，看地图在新版本中怎样安排。",
      sites:["yangzhou","gaoyou"],
      spoken:[
        say("书到了长崎的次年，魏源在扬州以北的高邮，刻出一百卷本。他在后叙里说，原来的世界总图不够他用。他又参考广东香港传来的图页，添进一些单独画出山水、城镇的国别地图。"),
        say("原来集中在第二卷的图，这时分到了第三卷和第四卷。从扬州的五十卷、六十卷，到高邮的一百卷，读者翻图的位置变过，能单独查到的地方也更多了。"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 五十卷、六十卷"),
        mark("扬州以北的高邮","gaoyou","高邮 · 百卷本","qing"),
        panel("刻出一百卷本","hundred","gaoyou"),
        panel("添进一些单独画出山水","countryMaps","gaoyou"),
        panel("分到了第三卷和第四卷","mapVolumes","gaoyou"),
        panel("到高邮的一百卷","editions","gaoyou"),
      ],sources:[laterPreface,maps,fifty],
    },
    {
      ...base,...sea,phase:"resolution",when:"1854年 · 《筹海篇》在日本翻刻",area:"长崎 / 江户",
      heading:"换一批读者，怎么翻印这本书",
      caption:"长崎为输入地 · 江户为书肆所在地 · 不标具体传递路线",
      opening:"同一套书，原刻和日本节刻本可以怎么对读。",
      sites:["nagasaki","edo"],
      spoken:[
        say("到一八五四年，幕府官员川路圣谟请人从书里选出《筹海篇》，在日本翻刻。原来六十卷本讲了很多地方，这次刊出来的只是卷一的海防文字。江户的须原屋伊八书肆刊行了这一版。","resolution"),
        say("盐谷宕阴添上汉文训点，告诉读者按日语怎样读这一句。箕作阮甫给地名等词添读音。随后也有人专挑一个国家的部分翻印、讲解。到今天，两地的版本还能对着看，一种让人读整套图志，一种带着批注，从海防这几篇先读起。"),
      ],
      actions:[
        mark(null,"nagasaki","长崎 · 1851年输入"),
        panel("川路圣谟请人","commission","edo"),
        panel("只是卷一的海防文字","selection","edo"),
        mark("江户的须原屋伊八","edo","江户 · 须原屋伊八","guard"),
        panel("盐谷宕阴添上汉文训点","reading","edo"),
        panel("箕作阮甫给地名","pronunciation","edo"),
        panel("专挑一个国家的部分","countryPrint","edo"),
        panel("两地的版本还能对着看","surviving","edo"),
      ],sources:[japan,japanEdition,edoBookshop,woodblock],
    },
    {
      ...base,...canal,phase:"aftermath",when:"今日读传本 · 下一站堂邑",area:"扬州 / 山东堂邑",
      heading:"书刻出来之后，怎样才能有人读",
      caption:"虚线为导览转场 · 堂邑柳林是下一篇目的故事地",
      opening:"收束到还看得见的书，再沿地图往北，接武训的义塾。",
      sites:["yangzhou","liulin"],
      spoken:[
        say("魏源早先拿到的是一叠别人的译稿。后来他把史志、图页和海防议论编在一起，还能让人拿着地图去查一段文字。在镇江交接的那份托付，今天还可以从扬州的原叙、高邮的后叙和刻本里接着读。","memory"),
        say("下一站，把地图沿运河的方向往北拉，到山东堂邑。那里有个叫武七的人，自己没读过书。后来柳林镇有了一间不收学费的塾，看看这间屋子是怎么建起来的。","transition"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 《海国图志》原叙","qing"),
        panel("从扬州的原叙","surviving"),
        books("沿运河的方向往北拉",["yangzhou","liulin"],"扬州向北 → 山东堂邑 · 下一篇导览转场",5400),
        mark("到山东堂邑","liulin","堂邑柳林 · 下一篇"),
        panel("柳林镇有了一间","next","liulin"),
      ],sources:[preface,laterPreface,school],
      relatedStories:[link("emotion-folk-wu-xun","武七没上过学")],
    },
  ],{eraLabel:"清 · 道光至咸丰",shortLabels:true});
}
