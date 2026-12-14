import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";
import {asianWaters,euroWaters,southernBritain} from "./guo-songtao-atlas.mjs";
import {eurasiaInset} from "./eurasia-inset.mjs";

export const guoSongtaoId="emotion-ed-guo-songtao";
export const guoSongtaoTitle="郭嵩焘和被毁版的出使日记";

const foreign=["李佳奇《侈言与迻译》· 香港中文大学《中国文化研究所学报》","https://www.cuhk.edu.hk/ics/journal/articles/v71p119.pdf"];
const diary=["郭嵩焘《使西纪程》· 光绪铁香室本","https://ctext.org/wiki.pl?chapter=694958&if=gb"];
const diaryPaper=["中国人民大学清史研究所 · 王晓秋《郭嵩焘对西方的认识与思考》","https://iqh.ruc.edu.cn/old/qszx/qsjt/97e4429ebc3a4ad1b5e9110d7126a7e3.htm"];
const archives=["岳阳市档案馆 · 郭嵩焘出使经过与故居","https://daj.yueyang.gov.cn/6658/60205/content_1664481.html"];
const museum=["故宫博物院 · 郭嵩焘履历及交接归国","https://www.dpm.org.cn/Uploads/File/2020/04/28/u5ea7c9f5e079a.pdf#page=3"];
const oxford=["杨波《郭嵩焘与牛津大学》· 引出访日记、图书馆和旁听记录","https://westudying.com/4119.html"];
const legge=["《谢尔登剧院之约》· 引郭嵩焘当日日记","https://www.thepaper.cn/newsDetail_forward_1680015"];
const collection=["湖南省文史研究馆 · 《郭嵩焘全集》辑佚","https://css.hunan.gov.cn/css/200zhounian/202105/t20210531_19399179.html"];
const teaching=["湖南省文史研究馆 · 郭嵩焘在长沙的教育活动","https://css.hunan.gov.cn/css/200zhounian/202105/t20210531_19399137.html"];
const scan=["中国国家图书馆藏 · 《郭侍郎使西纪程》后期刊本影印","https://commons.wikimedia.org/wiki/File:NLC403-312001069134-5780_郭侍郎使西紀程.pdf"];
const previous=["何雅伦、王笛《石达开覆没大渡河考察记》","https://www.aisixiang.com/data/188585.html"];
const next=["甘肃省档案馆 · 档案中的左公柳","https://www.cngsda.net/dhsz/49533.jhtml"];
const land=["Natural Earth · 公有领域的现代陆地轮廓","https://www.naturalearthdata.com/about/terms-of-use/"];

const sites={
  anshun:place("安顺场 · 接石达开篇",[102.283,29.274],previous,"以今镇标上篇收尾，连线表示导览转场。","left"),
  xiangyin:place("湘阴 · 郭嵩焘家乡",[112.909,28.690],archives,"今县城三井头保留早年住所。返乡点取湘阴县城。","below"),
  changsha:place("长沙 · 思贤讲舍",[112.978,28.196],teaching,"以长沙旧城区域标晚年讲学，讲舍不细定。","right"),
  yantai:place("烟台 · 中英订约地",[121.393,37.543],foreign,"以城市约位。协商订约与上海登船分开显示。","right"),
  shanghai:place("上海 · 从虹口登船",[121.503,31.252],diary,"日记记由虹口登船。点表示上海港一带，泊位不细定。","right"),
  hongkong:place("香港 · 日记所记停靠地",[114.167,22.284],diary,"港口取维多利亚港一带。郭嵩焘曾上岸访学馆。","left"),
  eastSea:place("东海 · 航向示意",[123.1,29.66],diary,"船行的海域方向。"),
  taiwanStrait:place("台湾海峡 · 航向示意",[119.5,24.0],diary,"沿福建外海往南。"),
  guangdongSea:place("广东外海 · 航向示意",[115.7,22.15],diary,"入香港前的海上方向。"),
  singapore:place("新加坡 · 日记所记停靠地",[103.852,1.283],diary,"标港湾一带，写作时书称新嘉坡。"),
  ceylon:place("锡兰 · 今斯里兰卡",[79.829,6.934],diary,"取锡兰西岸一带标停船地区，港口不细定。"),
  aden:place("亚丁外海 · 转入红海",[44.65,12.08],diary,"以红海入口以东的外海作指引，不作靠泊标记。"),
  suez:place("苏伊士 · 运河南端",[32.551,29.940],diary,"以红海侧入口为参照。"),
  portSaid:place("塞得港 · 运河北端",[32.302,31.268],diary,"以通往地中海的北口显示运河走向。"),
  malta:place("马耳他 · 地中海停靠",[14.512,35.894],diary,"以港口一带标地望。"),
  gibraltar:place("直布罗陀海峡",[-5.62,35.96],diary,"海峡中线仅示通向大西洋的方向。"),
  london:place("伦敦 · 驻英使团到达",[-0.128,51.507],diaryPaper,"标城市，1月21日到达。"),
  paddington:place("帕丁顿站 · 从伦敦赴牛津",[-0.178,51.516],oxford,"日记所称拍定登。"),
  reading:place("雷丁 · 日记所称类丁",[-0.971,51.460],oxford,"往牛津时途经，取城市约位。"),
  oxford:place("牛津 · 图书馆与讲堂",[-1.254,51.754],oxford,"以图书馆及谢尔登剧院附近标牛津大学考察。"),
  beijing:place("北京 · 总理衙门",[116.413,39.909],foreign,"清朝处理对外交涉的衙门。以京城旧城内约位。","left"),
  lanzhou:place("兰州 · 转入西北驿路",[103.834,36.061],next,"西北驿路的方位参照，非某棵树的坐标。","left"),
};

const base={map:"qing",segment:0,mapLayout:"guo-songtao",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/qing-zhenjiang.svg",cellSize:96,columns:4,
    roles:["writer","officer","daughter","villager"],caption:"人物按身份示意"}};
const lens=(key,bounds,start,compactStart)=>({regionalCamera:{id:guoSongtaoId+"-"+key,bounds,start,compactStart}});
const east=lens("east",[99.0,23.5,125,43.2],[112.6,32.62,.98],[112.6,33.1,.89]);
const coast=lens("coast",[111.3,19.8,125.9,34.3],[118.0,26.9,.98],[118.0,27.2,.89]);
const capital=lens("capital",[108.3,33.3,124.7,43.3],[116.7,38.6,1],[116.5,38.5,.90]);
const home=lens("home",[99.6,25,125.8,39.6],[113.8,32,1],[113.7,32.7,.9]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place="shanghai")=>({type:"guo-songtao-visual",cue,state,place,locate:false,panelHeight:151});
const close=cue=>({type:"guo-songtao-visual",cue,state:"close"});
const route=(cue,path,direction,tone="envoy",traveler="party",until)=>({
  ...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelMs:4100,
});
const journey=(cue,from,to,title,options={})=>({
  type:"journey-inset",cue,from,to,title,expanded:true,traveler:"transport",travelerCount:1,travelMs:5200,
  caption:"虚线为行程方向 · 陆地轮廓取 Natural Earth",...options,
});
const label=(place,name,dx=6,dy=13,anchor="start")=>({place,name,dx,dy,anchor});

export function guoSongtaoEpisode(quote){
  return episode(sites,[
    {
      ...base,...east,phase:"opening",when:"1876年 · 从四川转到上海",area:"安顺场 / 烟台 / 上海",
      heading:"这次出海，要在英国长期驻下",
      caption:"清代底图取1820年例 · 虚线为跨篇导览方向",
      opening:"先辨认沿海的烟台、上海，再跟使团出海。",
      sites:["anshun","xiangyin","yantai","shanghai"],
      spoken:[
        say("上篇停在四川安顺场。现在把时间推到一八七六年，从大渡河往东看到上海。太平天国战事结束已经十多年，清廷和英国又因云南的马嘉理案发生争执。","context"),
        say("马嘉理是英国驻华使馆的翻译，在云南被杀。一八七六年，中英在烟台订约。湖南湘阴人郭嵩焘已受命出使。这一趟，他从上海出海，要到英国做清朝的首任驻英公使。"),
      ],
      actions:[
        pin(null,"anshun","安顺场 · 接上篇"),
        route("往东看到上海",["anshun","shanghai"],"往东看 · 大渡河 → 上海","planned",null,"中英在烟台订约"),
        pin("往东看到上海","shanghai","上海 · 使团出海","qing"),
        pin("中英在烟台订约","yantai","烟台 · 中英订约","qing"),
        pin("湖南湘阴人","xiangyin","湘阴 · 郭嵩焘家乡"),
        character("首任驻英公使","shanghai","郭嵩焘","writer","湖南湘阴人 · 出使英国"),
      ],sources:[diaryPaper,foreign,museum,previous],
    },
    {
      ...base,...coast,phase:"action",when:"1876年12月 · 上海至香港",area:"上海虹口 / 东南沿海 / 香港",
      heading:"人还在海上，日记已经写起来了",
      caption:"虚线沿东南海岸示意 · 海上轨迹未实测",
      sites:["shanghai","hongkong"],
      spoken:[
        say("十二月初，郭嵩焘在上海虹口登船。副使刘锡鸿和参赞黎庶昌也在船上。船沿东南海岸往南。日记刚写到浙江外海，就说遇上大风，好些人都晕船。"),
        say("到了香港，他上岸去看学馆。他在日记里记，那里有中国教习讲四书五经，也有外国教习教洋文。船还没有离开南海，他已经在问，当地怎样教人。"),
      ],
      actions:[
        pin(null,"shanghai","上海虹口 · 登船","qing"),
        character("副使刘锡鸿","shanghai","刘锡鸿","officer","驻英副使","船沿东南海岸"),
        character("参赞黎庶昌","shanghai","黎庶昌","writer","随使参赞","船沿东南海岸"),
        route("沿东南海岸往南",["shanghai","eastSea","taiwanStrait","guangdongSea","hongkong"],"南下 · 上海到香港","envoy","transport"),
        pin("到了香港","hongkong","香港 · 停靠访学馆"),
        card("中国教习讲四书五经","school","hongkong"),
      ],sources:[diary,foreign,diaryPaper],
    },
    {
      ...base,...coast,phase:"action",when:"1876年冬 · 从南海到印度洋",area:"香港 / 新加坡 / 锡兰 / 亚丁外海",
      heading:"几处南洋和印度洋的停靠地",
      caption:"主图保留东亚方位 · 跨洋分段见海程小图",
      opening:"先从南海到新加坡，再越过印度洋，朝红海入口行进。",
      sites:["hongkong","singapore","ceylon","aden"],
      insetAtlas:asianWaters,
      spoken:[
        say("从香港往南，船到新加坡。他去看了法庭，在日记里写到那里怎样让证人作证。船再向西过马六甲海峡，出了海峡到印度洋，在锡兰停过船。锡兰就是今天的斯里兰卡。"),
        say("从锡兰横过印度洋，船驶向亚丁外海。日记说这一处没有停船。再往西北转，就是连接印度洋和地中海的红海航道。"),
      ],
      actions:[
        pin(null,"hongkong","香港 · 本幕起点"),
        journey("船到新加坡","hongkong","singapore","南海 · 香港 → 新加坡",{
          points:["hongkong",[111,13],[106,4.1],"singapore"],
          labels:[label("hongkong","香港",5,-7),label("singapore","新加坡",5,13)],
        }),
        journey("向西过马六甲海峡","singapore","ceylon","马六甲海峡 · 新加坡 → 锡兰",{
          points:["singapore",[101,3.1],[96,6.2],[89,6.3],"ceylon"],
          labels:[label("singapore","新加坡",4,13),label("ceylon","锡兰",-6,-6,"end")],
        }),
        journey("横过印度洋","ceylon","aden","印度洋 · 锡兰 → 亚丁外海",{
          points:["ceylon",[72,8],[60,10],[51,11.2],"aden"],
          labels:[label("ceylon","锡兰",6,12),label("aden","亚丁外海",8,-7)],
        }),
      ],sources:[diary,foreign,land],
    },
    {
      ...base,...coast,phase:"action",when:"1877年1月 · 红海至欧洲",area:"苏伊士运河 / 马耳他 / 伦敦",
      heading:"过了苏伊士，才从红海进入地中海",
      caption:"小图按日记节点分段 · 虚线为航向示意",
      sites:["aden","suez","malta","gibraltar","london"],
      insetAtlas:euroWaters,
      spoken:[
        say("船沿红海向西北，到了苏伊士。地图上这条短通道是苏伊士运河，从红海通到地中海。出了运河，船在马耳他停靠，再向西过直布罗陀海峡。"),
        say("过了海峡是大西洋，随后沿欧洲西岸北上。一八七七年一月二十一日，使团到了伦敦。郭嵩焘把从上海一路记到伦敦的日记整理出来，抄寄国内。"),
      ],
      actions:[
        journey("沿红海向西北","aden","suez","红海 · 亚丁外海 → 苏伊士运河",{
          points:["aden",[43.2,12.7],[40.6,18.3],[37.6,22.1],"suez","portSaid"],
          labels:[label("aden","亚丁外海",-8,13,"end"),label("suez","苏伊士运河",-8,-6,"end")],
        }),
        journey("在马耳他停靠","portSaid","malta","地中海 · 苏伊士运河 → 马耳他",{
          points:["portSaid",[27.1,34.2],[20.3,35.0],"malta"],
          labels:[label("portSaid","运河北口",6,13),label("malta","马耳他",5,-7)],
        }),
        journey("过直布罗陀海峡","malta","gibraltar","向西穿出地中海",{
          points:["malta",[9.7,37.8],[2.2,37.5],"gibraltar"],
          labels:[label("malta","马耳他",5,-7),label("gibraltar","直布罗陀海峡",5,13)],
        }),
        journey("沿欧洲西岸北上","gibraltar","london","大西洋和英吉利海峡 · 到达英国",{
          points:["gibraltar",[-9.65,38.3],[-10.0,43.5],[-6.5,48.7],[-3.0,50.25],"london"],
          labels:[label("gibraltar","直布罗陀海峡",7,15),label("london","伦敦 · 1月21日到达",7,-7)],
        }),
      ],sources:[diary,diaryPaper,foreign,land],
    },
    {
      ...base,...capital,phase:"action",when:"1877年春夏 · 日记寄回北京",area:"伦敦 / 北京总理衙门",
      heading:"日记寄来刊行，又奉旨毁版",
      caption:"连线只示文书流向 · 刊本与驻外日记分开看",
      sites:["london","beijing"],
      insetAtlas:eurasiaInset,
      spoken:[
        say("郭嵩焘把途中日记寄回北京，交给管对外交涉的总理衙门。衙门让同文馆刊行，书名叫《使西纪程》。这本书写到沿途所见，也追问英国为什么能办好学校、管理贸易。"),
        say("有些官员认为他把英国说得太好。翰林院编修何金寿上奏弹劾。六月十六日，清廷准许毁掉书版。远在伦敦的郭嵩焘，八月才从张斯桂的来信里知道。"),
      ],
      actions:[
        pin("寄回北京","beijing","北京 · 总理衙门","qing"),
        journey("寄回北京","london","beijing","伦敦 → 北京 · 抄寄出使日记",{
          traveler:"letter",caption:"文书流向 · 递送路线未复原",
          labels:[label("london","伦敦",6,13),label("beijing","北京",6,13)],
        }),
        {type:"journey-inset-close",cue:"衙门让同文馆刊行"},
        card("衙门让同文馆刊行","publish","beijing"),
        character("何金寿上奏弹劾","beijing","何金寿","officer","翰林院编修 · 上奏弹劾","六月十六日"),
        card("六月十六日","destroy","beijing"),
        close("八月才从张斯桂"),
        journey("八月才从张斯桂","beijing","london","北京方面的消息 → 伦敦",{
          traveler:"letter",caption:"张斯桂来信所传消息 · 递送路线未复原",
          labels:[label("beijing","北京",6,13),label("london","伦敦",6,13)],
        }),
      ],sources:[foreign,diaryPaper,scan],
    },
    {
      ...base,...capital,phase:"action",when:"1877年秋 · 译介与继续考察",area:"上海 / 伦敦 / 牛津",
      heading:"版毁了，书还有人读，他也接着写",
      caption:"到牛津的路线按日记地名连线 · 不复原铁轨",
      sites:["shanghai","london","paddington","reading","oxford"],
      insetAtlas:southernBritain,
      spoken:[
        say("同年九月，上海《申报》肯定他亲到其地看到的长处。十月，英国的一份家庭读物《休闲时》，选译了他的出使日记。郭嵩焘自己，也继续在英国走访。"),
        say("十一月下旬，他应在牛津教汉学的理雅各之邀，从伦敦帕丁顿站坐车，经雷丁到了牛津。在大学里，他问学生怎么跟教师学习，到图书馆还问藏书从哪里来。"),
        say("后来，他把自己的想法说成这样一句话。"),
        say(quote.text,"quote"),
      ],
      actions:[
        card("上海《申报》","press"),
        close("从伦敦帕丁顿站"),
        journey("从伦敦帕丁顿站","paddington","oxford","11月28日 · 从伦敦赴牛津",{
          points:["paddington","reading","oxford"],traveler:"rail",travelMs:2800,
          labels:[label("paddington","伦敦 · 帕丁顿",6,-9),label("reading","雷丁",-2,18,"middle"),label("oxford","牛津",-5,-9,"end")],
        }),
        {type:"journey-inset-close",cue:"在大学里"},
        card("在大学里","oxford","beijing"),
        card("到图书馆","library","beijing"),
        close("把自己的想法"),
        {...original(quote),beat:undefined},
      ],sources:[foreign,oxford,legge,diaryPaper,land],
    },
    {
      ...base,...home,phase:"resolution",when:"1879年 · 交接归国",area:"伦敦 / 湖南湘阴 / 长沙",
      heading:"使馆有人接手，回湘以后他还讲学",
      caption:"海外交接与湖南晚年分开显示",
      sites:["london","xiangyin","changsha"],
      insetAtlas:eurasiaInset,
      spoken:[
        say("郭嵩焘在国外任职时，与副使刘锡鸿的关系越来越紧张，朝廷也接到针对他的弹劾。一八七九年，他跟来接任的曾纪泽办完交接，离开欧洲，回了湖南。","resolution"),
        say("回湖南以后，他到长沙的思贤讲舍讲学。驻外时继续写下的伦敦和巴黎日记，与早先的出使见闻，也沿不同的底稿和刊本传了下来。"),
      ],
      actions:[
        card("与副使刘锡鸿","handover","xiangyin"),
        card("曾纪泽办完交接","successor","xiangyin"),
        close("回了湖南"),
        pin("回了湖南","xiangyin","湘阴 · 归乡"),
        character("回了湖南","xiangyin","郭嵩焘","writer","结束驻外任职 · 回湖南","到长沙的思贤讲舍"),
        pin("到长沙的思贤讲舍","changsha","长沙 · 思贤讲舍","qing"),
        card("不同的底稿和刊本","survive","xiangyin"),
      ],sources:[diaryPaper,museum,teaching,collection,scan],
    },
    {
      ...base,...home,phase:"aftermath",when:"从晚清传本到2012年整理本",area:"湘阴 / 长沙 / 西北驿路方向",
      heading:"从刻本、日记到后来重新辑出的信",
      caption:"图上最后一段为跨篇方向 · 非人物行程",
      sites:["xiangyin","changsha","lanzhou"],
      spoken:[
        say("今天还能见到《郭侍郎使西纪程》的后期刊本。后来整理郭嵩焘著作的人，继续搜集分散的日记、奏稿和书信。二零一二年，岳麓书社出版《郭嵩焘全集》。","memory"),
        say("下一篇，时间拨回到郭嵩焘出海前后。地图从湖南往西北走，到甘肃驿道，看看左宗棠西征前后，谁在那里栽柳、护柳。","transition"),
      ],
      actions:[
        pin(null,"xiangyin","湘阴 · 郭嵩焘故乡"),
        card("后期刊本","facsimile","xiangyin"),
        card("岳麓书社出版","collected","changsha"),
        close("往西北走"),
        route("往西北走",["xiangyin","lanzhou"],"往西北看 · 甘肃驿道","planned",null),
        pin("到甘肃驿道","lanzhou","甘肃驿道 · 接下篇"),
      ],relatedStories:[link("emotion-fl-zuogong-willow","甘肃驿道上的左公柳")],sources:[scan,collection,archives,next],
    },
  ],{eraLabel:"晚清 · 初设驻外使节",shortLabels:true});
}
