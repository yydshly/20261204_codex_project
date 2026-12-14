import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const qiuJinId="emotion-horizon-qiu-jin";
export const qiuJinTitle="秋瑾与《中国女报》：她想让谁拿起这份报";

const museum=["上海博物馆 · 馆藏《中国女报》第一、二期","https://www.shanghaimuseum.net/mu/frontend/pg/m/article/id/CI00005022"];
const archive=["《中国档案报》· 秋瑾与《中国女报》","https://gddazx.southcn.com/node_ad21912ce2/7f4dce6249.shtml"];
const preface=["秋瑾 · 《中国女报发刊词》","https://zh.wikisource.org/wiki/中國女報發刊詞"];
const school=["绍兴市史志研究室 · 大通学堂与绍兴近代史迹","https://sz.sx.gov.cn/art/2022/2/24/art_1228978031_58894766.html"];
const xu=["新华社 · 徐锡麟在绍兴与安庆的活动","https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4809436_7.html"];
const chen=["浙江省档案馆《浙江历史名人辞典》· 陈伯平","https://zjdy.zjdafw.gov.cn/art/2012/9/12/art_25_24441.html"];
const caseRecord=["《清史纪事本末》卷七十二 · 安庆事变、浙江追查","https://zh.wikisource.org/zh-hans/清史紀事本末/卷七十二"];
const disputed=["《中国纪检监察报》· 秋瑾绝命词之辩","https://chengcheng.qinfeng.gov.cn/info/1206/9779.htm"];
const burial=["杭州市政协 · 秋瑾西泠义葬及墓的迁移","https://www.hzzx.gov.cn/hzzx/images/2013-07/08/P020130708531029479463.pdf#page=56"];
const preservation=["杭州市政协 · 吴芝瑛书墓碑、徐自华撰墓志","https://www.hzzx.gov.cn/hzzx/2019-12/17/201904.pdf#page=59"];
const qiaopi=["广东省档案馆 · 1908年谢微生从暹罗寄给母亲的侨批","https://da.gd.gov.cn/portal_home/archives/viewImg/5284"];

const places={
  shaoxing:place("绍兴 · 接京张铁路篇",[120.582,30],museum,"沿用上一篇收尾的区域约位。","right"),
  shanghai:place("上海 · 《中国女报》",[121.490,31.234],museum,"城市尺度的办报与馆藏引导点。","right"),
  office:place("厚德里 · 编辑发行处",[121.485,31.256],archive,"历史门牌是北四川路厚德里九十一号，取今四川北路1515弄一带。","left"),
  school:place("大通学堂 · 绍兴府山西北",[120.567,30.0073],school,"今绍兴胜利西路，按学堂旧址一带约位。","left"),
  xuanting:place("轩亭口 · 绍兴旧城",[120.577,30.003],caseRecord,"解放北路轩亭口一带。连线只说明学堂和轩亭口的地理关系，未复原押解街巷。","right"),
  anqing:place("安庆 · 安徽巡警学堂",[117.038,30.508],xu,"标安庆旧城区域，未定位历史校舍。","left"),
  hangzhou:place("杭州 · 浙江巡抚",[120.166,30.244],caseRecord,"省城约位，表示电报接收方所在城市，未标官署门牌。","below"),
  xiling:place("西泠桥 · 秋瑾墓",[120.132,30.254],burial,"标西泠桥畔现存秋瑾墓所在一带。","left"),
  thailand:place("暹罗 · 今泰国",[100.5,13.75],qiaopi,"沿用下一篇侨批的区域锚点，未指认寄信街巷。","left"),
};

const base={map:"qing-ending",mapLayout:"qiu-jin",prioritizeCityLabels:true,characterArt:{
  src:"assets/tour/portraits/qing-qiu-jin.svg",cellSize:96,columns:4,
  roles:["editor","colleague","proofreader","friend"],caption:"人物缩略图为身份示意",
}};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"qiu-jin-"+id,bounds,start,compactStart}});
const delta=lens("delta",[118.45,29.12,123.25,32.15],[120.77,30.67,1],[120.83,31.22,.89]);
const print=lens("shanghai",[120.97,30.88,121.87,31.59],[121.44,31.26,1],[121.46,31.40,.87]);
const oldCity=lens("shaoxing",[120.486,29.95,120.656,30.084],[120.569,30.018,1],[120.575,30.043,.85]);
const provinces=lens("anhui-zhejiang",[114.9,28.63,122.55,33.30],[118.9,30.74,1],[118.9,31.65,.88]);
const memorial=lens("hangzhou-shanghai",[119.5,29.58,122.11,31.81],[120.74,30.57,1],[120.76,31.18,.9]);
const southeast=lens("south-seas",[96.8,9.8,127.4,34.9],[112,22,1],[111.7,24.65,.9]);

const pin=(cue,place,label,owner="qiu-site")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place,material)=>({type:"qiu-jin-visual",cue,state,place,panelHeight:164,locate:false,...(material&&{material})});
const route=(cue,path,direction,tone,until,traveler="direction")=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,
});

export function qiuJinEpisode(quote){
  return episode(places,[
    {
      ...base,...delta,phase:"opening",when:"回到1907年 · 晚清的上海与绍兴",area:"杭州湾 / 绍兴 / 上海",
      heading:"从绍兴往东北看，秋瑾在上海办了一份报",
      caption:"1910年例底图 · 本篇讲1907年 · 虚线指示方位",
      opening:"接京张铁路篇末的绍兴。地图先把办报的上海与办学的绍兴放在一起。",
      sites:["shaoxing","shanghai"],
      spoken:[
        say("接着上一站，时间回到一九零七年。我们已经到了浙江绍兴。从这里往东北越过杭州湾，地图找到上海。","context"),
        say("秋瑾曾到日本留学，参加了光复会和同盟会。回国后，她在上海办《中国女报》。她最想联络的是各地的女子，让她们能读到彼此的消息，也能把自己的话写出来。"),
      ],
      actions:[
        pin(null,"shaoxing","绍兴 · 接京张铁路篇"),
        route("往东北越过杭州湾",["shaoxing","shanghai"],"视线向东北 · 绍兴 → 上海","qiu-view","秋瑾曾到日本"),
        pin("地图找到上海","shanghai","上海 · 《中国女报》创刊"),
        character("回国后，她在上海办","shanghai","秋瑾","editor","留日归国 · 筹办《中国女报》"),
        card("让她们能读到","purpose","shanghai"),
      ],sources:[museum,archive,preface],
    },
    {
      ...local,...print,phase:"action",when:"1907年1月14日 · 创刊",area:"上海北四川路 / 厚德里",
      heading:"厚德里九十一号，写稿、改稿、把报发出去",
      caption:"厚德里按今四川北路一带定位 · 可点击看报页原图",
      opening:"推近上海，认报上印着的编辑发行处。依次看这份报的作者、编辑和校对。",
      sites:["office"],
      spoken:[
        say("一月十四日，《中国女报》印出第一期。编辑和发行处在北四川路厚德里九十一号。秋瑾既写稿，也负责发行。陈伯平帮着编辑，徐双韵校对。"),
        say("翻开创刊号，有她写给姊妹们的文章，还有她翻译的看护学教程。她在发刊词里写道。"),
        say(quote.text,"quote"),
        say("她想让各地女子的消息通过这份报互相传到。"),
      ],
      actions:[
        pin(null,"office","厚德里九十一号 · 编辑发行处"),
        character("秋瑾既写稿","office","秋瑾","editor","主编、发行 · 编写和翻译文章","陈伯平帮着编辑"),
        character("陈伯平帮着编辑","office","陈伯平","colleague","《中国女报》编辑","徐双韵校对"),
        character("徐双韵校对","office","徐双韵","proofreader","《中国女报》校对","翻开创刊号"),
        card("陈伯平帮着编辑","editors","office"),
        card("翻开创刊号","first","office","qiu-jin-first-issue"),
        card(quote.text,"close","office"),
        {...original(quote,"她想让各地女子"),beat:null},
      ],sources:[museum,archive,preface],
    },
    {
      ...local,...print,phase:"action",when:"1907年3月 · 第二期",area:"上海 / 北四川路",
      heading:"第二期推迟到三月，报上多了她的照片和一首歌",
      caption:"两期的内容按上海博物馆馆藏著录展示",
      opening:"把创刊号和第二期放在一起。第二期添了什么，为什么等到了三月？",
      sites:["office"],
      spoken:[
        say("第二期原定二月出版，经费周转不开，到了三月才印出来。卷首刊出秋瑾的照片，报里还登了由她写词作曲的《勉女权歌》。读者也能继续读看护学教程。"),
        say("两期报刊留下了编辑发行的地址和名单。办到第三期以前，绍兴的大通学堂也需要她。视线往西南，回到绍兴。"),
      ],
      actions:[
        pin(null,"office","上海 · 《中国女报》编辑发行处"),
        card("经费周转不开","delay","office"),
        card("到了三月","second","office"),
        card("写词作曲的","song","office"),
        card("留下了编辑发行的地址和名单","masthead","office"),
      ],sources:[museum,archive],
    },
    {
      ...local,...delta,phase:"action",when:"1907年 · 绍兴大通学堂",area:"上海 / 绍兴大通学堂",
      heading:"秋瑾在绍兴接手学堂，徐锡麟在安庆",
      caption:"上海至绍兴虚线只示往来方向 · 当年的具体走法不详",
      opening:"从报纸回到绍兴府山一带。把徐锡麟创办学堂和秋瑾接手分开看。",
      sites:["shanghai","school"],
      spoken:[
        say("从上海转到绍兴。大通学堂在府山一带，早在一九零五年便由徐锡麟等人办了起来。这里有体操和兵操，也借办学联络各地准备反清的人。"),
        say("秋瑾接手绍兴的大通学堂时，徐锡麟在安徽做事。两人分头联络，准备在浙江和安徽起事。"),
      ],
      actions:[
        pin(null,"shanghai","上海 · 报刊出版地"),
        route("从上海转到绍兴",["shanghai","school"],"向西南 · 上海 → 绍兴","qiu-travel","早在一九零五年","party"),
        pin("大通学堂在府山一带","school","绍兴大通学堂 · 府山一带"),
        character("由徐锡麟等人","school","徐锡麟","colleague","大通学堂创办者之一","秋瑾接手"),
        card("体操和兵操","school","school"),
        character("秋瑾接手","school","秋瑾","editor","主持绍兴大通学堂"),
        card("徐锡麟在安徽做事","parallel","school"),
      ],sources:[museum,school,xu],
    },
    {
      ...base,...provinces,phase:"action",when:"1907年7月6日及以后 · 安庆事变",area:"安徽安庆 / 杭州 / 绍兴",
      heading:"安庆起事失败，追查很快到了绍兴",
      caption:"虚线为消息方向 · 未标传递的具体站点",
      opening:"先标出参与安庆起事的人，再看电报如何传到省城杭州、追查如何转到绍兴。",
      sites:["anqing","hangzhou","school"],
      spoken:[
        say("绍兴往西，是长江边的安庆。七月六日，徐锡麟在安庆巡警学堂起事。安徽巡抚恩铭被杀，起事失败，徐锡麟被捕后遇害。"),
        say("帮《中国女报》编辑的陈伯平，这时也在安庆。他参加了起事，在那里遇难。安庆事发后，安徽官员发电报给杭州的浙江巡抚。随后清兵包围绍兴大通学堂，秋瑾和一些师生被捕。"),
        say("《清史纪事本末》提到，被捕的教员里有程毅。"),
      ],
      actions:[
        pin(null,"school","绍兴 · 大通学堂"),
        pin("长江边的安庆","anqing","安庆 · 巡警学堂一带"),
        character("徐锡麟在安庆巡警学堂","anqing","徐锡麟","colleague","在安庆巡警学堂起事","帮《中国女报》编辑"),
        card("安徽巡抚恩铭被杀","anqing","anqing"),
        character("编辑的陈伯平","anqing","陈伯平","colleague","女报编辑 · 参与安庆起事","安徽官员发电报"),
        route("安徽官员发电报",["anqing","hangzhou"],"电报向东","qiu-dispatch","清兵包围","letter"),
        card("安徽官员发电报","close","anqing"),
        pin("杭州的浙江巡抚","hangzhou","杭州 · 浙江巡抚"),
        pin("清兵包围绍兴大通学堂","school","大通学堂 · 被围"),
        card("秋瑾和一些师生被捕","arrest","school"),
        character("被捕的教员里有程毅","school","程毅","colleague","大通学堂教员 · 和秋瑾同被捕"),
      ],sources:[xu,chen,caseRecord,museum],
    },
    {
      ...local,...oldCity,phase:"resolution",when:"1907年7月15日 · 绍兴轩亭口",area:"大通学堂 / 绍兴轩亭口",
      heading:"从大通学堂到轩亭口，能确定的是日子和地点",
      caption:"城内虚线只示方位 · 押解街巷不详",
      opening:"地图定位被捕地与遇害地。把后世常传的句子和能证实的史事分开。",
      sites:["school","xuanting"],
      spoken:[
        say("把地图拉近绍兴旧城。大通学堂在轩亭口西北，两处相隔不远。七月十五日，秋瑾在轩亭口遇害。《中国女报》没有再出第三期。","resolution"),
        say("后来常有人记起秋风秋雨那句话。不同记载连风和雨的先后都写得不一样，是否是她亲笔留下，仍有争议。前面听到的办报原声，来自已经印出的发刊词。"),
      ],
      actions:[
        pin(null,"school","大通学堂 · 被捕处"),
        route("在轩亭口西北",["school","xuanting"],"城内方位 · 大通学堂在轩亭口西北","qiu-view","七月十五日"),
        pin("七月十五日","xuanting","轩亭口 · 1907年7月15日"),
        character("秋瑾在轩亭口","xuanting","秋瑾","editor","七月十五日在轩亭口遇害","后来常有人记起"),
        card("秋瑾在轩亭口遇害","end","xuanting"),
        card("连风和雨的先后都写得不一样","variants","xuanting"),
        card("来自已经印出的发刊词","printed","xuanting"),
      ],sources:[museum,caseRecord,disputed,preface],
    },
    {
      ...local,...memorial,map:"today",phase:"aftermath",when:"1908年以后 · 故人和馆藏",area:"绍兴 / 杭州西泠桥 / 上海",
      heading:"两位朋友为她安葬，两期旧报留下她自己的文字",
      caption:"用今日地名寻迹 · 墓葬曾迁移",
      opening:"先寻杭州西泠桥畔的墓，再回看上海博物馆的报刊收藏。",
      sites:["xuanting","xiling","shanghai"],
      spoken:[
        say("秋瑾遇害后，朋友徐自华和吴芝瑛为她料理身后事。一九零八年，她们把秋瑾安葬在杭州西泠桥边。吴芝瑛题墓碑，徐自华撰墓志。墓后来几经迁移，今天西泠桥畔的墓是后来重建的。"),
        say("再向东北看上海。今天，上海博物馆收藏了《中国女报》的两期存本。想知道秋瑾自己要说什么，还可以从第一期里她写给姊妹们的文章开始读。"),
      ],
      actions:[
        pin(null,"xuanting","绍兴 · 轩亭口"),
        pin("杭州西泠桥边","xiling","杭州 · 西泠桥畔"),
        character("朋友徐自华和吴芝瑛","xiling","徐自华、吴芝瑛","friend","出面营葬 · 一人撰墓志，一人题墓碑","再向东北看上海"),
        card("吴芝瑛题墓碑","friends","xiling"),
        card("今天西泠桥畔的墓","rebuilt","xiling"),
        card("再向东北看上海","close","xiling"),
        route("再向东北看上海",["xiling","shanghai"],"寻迹向东北 · 杭州 → 上海","qiu-view","上海博物馆收藏了"),
        pin("上海博物馆收藏了","shanghai","上海博物馆 · 两期女报存本"),
        card("两期存本","preserved","shanghai","qiu-jin-museum-copy"),
      ],sources:[burial,preservation,museum,archive],
    },
    {
      ...local,...southeast,phase:"aftermath",when:"下一篇 · 1908年一封从海外寄回的信",area:"上海 / 南洋",
      heading:"报纸传消息，下一站看随信寄回家的钱",
      caption:"导览视线往西南 · 虚线与《中国女报》的发行无关",
      opening:"从给各地女子看的报刊，转到漂洋过海的家书。",
      sites:["shanghai","thailand"],
      spoken:[
        say("把两期《中国女报》留在上海。沿地图转向西南，看今天的泰国一带，清末叫暹罗。下一篇，从一九零八年寄给母亲的一封信，讲起海外的人怎么把钱和话一起托回家。","memory"),
      ],
      actions:[
        pin(null,"shanghai","上海 · 两期《中国女报》"),
        route("沿地图转向西南",["shanghai","thailand"],"导览视线向西南 · 上海 → 暹罗","qiu-view","下一篇"),
        pin("今天的泰国一带","thailand","暹罗 · 今泰国 · 下一篇"),
      ],sources:[museum,qiaopi],relatedStories:[link("emotion-sent-qiaopi","侨批 · 钱和家书一起寄回去")],
    },
  ],{eraLabel:"晚清 · 上海与绍兴",shortLabels:true});
}
