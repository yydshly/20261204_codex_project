import {place,words,at,until,label,focus,steer,clear,route,guide,person} from "./late-ming-frames.mjs";

export const songJiaorenId = "emotion-v4-song-jiaoren";

const bio = ["辛亥革命博物院 · 宋教仁生平","https://www.1911museum.cn/view_397.html"];
const hunan = ["湖南省档案馆 · 宋教仁","https://sdaj.hunan.gov.cn/sdaj/wszt/xxsl/xxrw/200609/t20060928_1977864.html"];
const chronology = ["辛亥革命博物院 · 辛亥革命年表","https://1911museum.cn/list_30.html"];
const charter = ["《临时政府公报》 · 中华民国临时约法","https://zh.wikisource.org/zh-hans/中華民國臨時約法"];
const houseLaw = ["《政府公报》 · 中华民国国会组织法","https://zh.wikisource.org/zh-hans/國會組織法"];
const parliament = ["中国第二历史档案馆 · 北京政府国会","https://www.shac.net.cn/mgdacs/mgsqjgsz/201411/t20141112_2336.html"];
const vote = ["《两岸新编中国近代史·民国卷》· 第一届国会选举","https://s3.us-west-1.wasabisys.com/p-library/books/04bc5e1231f5c32a59c217774b9a542d.pdf#page=44"];
const electorate = ["《人大研究》· 国会选举资格和宋教仁的主张","https://www.gsrdw.gov.cn/html/2025/lnyj_0218/24683.html"];
const courtHistory = ["李启成 · 民初大理院宋案的法律事实与判决","https://www.chinesepen.org/blog/archives/197287"];
const caseReport = ["1913年5月2日《申报》· 江苏方面呈送宋案证据","https://zh.wikisource.org/zh-hans/申報/1913/05/02"];
const founding = ["《中华民国开国史》· 遇刺、追查和函电","https://www.shidianguji.com/book/CADAL02018224/chapter/1mkkpttbony2b"];
const pku = ["北京大学 · 尚小明的宋案证据研究与异说","https://news.pku.edu.cn/info/7921/2934741.htm"];
const contemporaneous = ["近代史资料本 · 送行、医院及其后回忆","https://www.krzzjn.com/uploadfile/2020/0924/20200924064147709.pdf#page=60"];
const northRail = ["南京市地方志工作办公室 · 津浦铁路与浦口车站","https://dfz.nanjing.gov.cn/gzdt/202505/t20250521_5566898.html"];
const shRail = ["《上海通志》· 沪宁铁路上海站后改称上海北站","https://www.shanghai.gov.cn/shanghai/newshanghai/上海通志.pdf#page=305"];
const hospital = ["方益昉 · 宋教仁送医及沪宁铁路医院的位置","https://mini.caixin.com/2022-01-21/101833022.html"];
const park = ["上海市政府 · 宋公园与1914年安葬","https://www.shanghai.gov.cn/jingan/index.html"];
const tomb = ["上海市文旅推广网 · 宋教仁墓与于右任诔文","https://www.meet-in-shanghai.net/cn/shanghai-cultural-relics-protection-unit/tomb-of-song-jiaoren-654618/"];
const elegy = ["《宋教仁研究论文集》· 孙中山挽宋教仁联","https://www.cdsskl.cn/upload/history/childsite/web37/site/attach/0/4ea99534f04c4932af79b8650e26245f.pdf#page=13"];
const outings = ["台湾司法院《司法周刊》· 长江沿线演说与宋案","https://www.judicial.gov.tw/en/dl-182185-28284b1fa2894d508ee41e40221d5bf3.html#page=2"];

const scene = {places:{
  taoyuan:place("湖南桃源 · 宋教仁故乡",111.486,28.904),
  changsha:place("长沙",112.944,28.194),
  wuchang:place("武昌",114.310,30.547),
  hankou:place("汉口",114.289,30.588),
  nanjing:place("南京",118.791,32.055),
  xiaguan:place("下关 · 长江南岸",118.733,32.090),
  pukou:place("浦口 · 长江北岸",118.711,32.121),
  suzhou:place("苏州",120.620,31.321),
  tianjin:place("天津",117.207,39.134),
  beijing:place("北京",116.389,39.910),
  shanghai:place("上海",121.474,31.231),
  northStation:place("沪宁铁路上海站旧址",121.472,31.252),
  railwayHospital:place("沪宁铁路医院 · 旧靶子路一带",121.475,31.252),
  zhabeiPark:place("闸北公园 · 宋教仁墓",121.453,31.271),
}};
const nj = guide("nanjing","南京","1912年1月孙中山在南京就任临时大总统。宋教仁任南京临时政府法制局局长。",bio);
const bj = guide("beijing","北京","袁世凯1912年在北京就任临时大总统，临时中央政府随后迁到这里，第一届国会在北京召开。",parliament);
const wu = guide("wuchang","武昌","武昌起义后宋教仁赴湖北，参加军政府工作，主持拟订《鄂州临时约法》。",bio);
const tc = guide("taoyuan","湖南桃源","宋教仁故乡，地图取桃源县城附近。少年入本地漳江书院，后来到武昌求学。",hunan);
const nh = guide("xiaguan","下关、浦口","当时沪宁铁路到长江南岸下关，过江后在浦口接津浦铁路。图线只示交通走向。",northRail);
const ns = guide("northStation","沪宁车站","1913年宋教仁遇刺地点。沪宁铁路上海站后来改称上海北站，图点取站址一带。",shRail);
const rh = guide("railwayHospital","铁路医院","旧靶子路一带，今武进路。宋教仁在此救治，地图按旧址所在路段约位。",hospital);
const sp = guide("zhabeiPark","宋公园旧址","1914年宋教仁安葬地，今天位于上海闸北公园内。",tomb);

const song = person("宋教仁","湖南桃源人，同盟会会员","在武昌和南京参与法制工作，主持国民党党务，主张政党经选举组织内阁，让内阁接受国会监督。");
const yuan = person("袁世凯","1912年3月在北京就任临时大总统","国会选举时掌握北京中央政府。宋案追查牵涉与政府人员的往来，上层指使仍有争议。");
const huang = person("黄兴","同盟会元老、与宋教仁共事的朋友","宋教仁北上当晚到车站送行，宋遇刺后协助送医、安排后事。");
const yu = person("于右任","报人、宋教仁的同事和友人","与宋教仁在上海办过《民立报》，当晚送行，后来为宋教仁墓撰写诔文。");
const wuShi = person("武士英","被捕的行凶者","案发后被捕，大理院判决理由也确认由他实施枪击。");
const ying = person("应桂馨","又名应夔丞，上海共进会会长","在上海参与谋划，雇用武士英，其住所所获往来函电进入调查材料。");
const hong = person("洪述祖","曾任北京政府内务部秘书","与应桂馨有往来函电。1919年大理院以同谋教唆杀害宋教仁判其死刑。");
const office = [
  {name:"议员",event:"代表选民，在国会议事"},
  {name:"内阁",event:"总理和各部总长办政务"},
  {name:"追问",event:"国会可质问、监督内阁"},
];
const seats = [
  {name:"众议院",event:"国民党 269 / 596 席"},
  {name:"参议院",event:"国民党 123 / 274 席"},
  {name:"两院",event:"席位最多，均未过半"},
];
const evidenceRows = [
  {name:"武士英",event:"行凶后被捕"},
  {name:"应桂馨",event:"牵出雇凶与来往函电"},
  {name:"洪述祖",event:"函电指向同谋教唆"},
];

const east = [106.2,25.5,124.7,41.2];
const basin = [109.0,27.1,123.2,33.6];
const corridor = [114.3,29.7,123.2,41.0];
const district = [121.438,31.224,121.503,31.281];
const stationArea = [121.461,31.244,121.483,31.260];
const china = "1912年例底图 · 行程和案件日期见本幕";
const chain = (place,rows,active,timing={})=>({type:"person-chain",place,rows,active,...timing});

function frame({phase="action",map="republic-formed",heading,when,area,lead,spoken,
  bounds=east,view=[116.85,33.2,1.04],mapPlaces=[nj,bj],caption=china,eraLabel="民国初年",physical_map=false,...visual}) {
  return {
    phase,scene,map,heading,orientation:{when,area,eraLabel},spoken,caption,physical_map,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:songJiaorenId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+450,1250),...visual,
  };
}

export function songJiaorenEpisode(quote) {
  return [
    frame({
      phase:"opening",map:"wuchang-turn",next_map:"republic-formed",cutCue:"南京成立了临时政府",cutAfter:12400,
      heading:"民国立了，谁来组成政府？",
      when:"1911—1912年 · 武昌、南京与北京",
      area:"武昌 · 南京 · 北京",view:[114.75,29.55,1.04],
      caption:"1910年例 → 1912年例 · 政体更替",
      lead:"从武昌顺长江到南京，再向北走到北京。三个地方各有一件事。",
      mapPlaces:[wu,nj,bj],
      spoken:[
        words("上一回讲林觉民。广州起义失败之后，武昌起义爆发，多省响应。一九一二年一月，南京成立了临时政府，孙中山就任临时大总统。","context"),
        words("二月，清帝在北京退位。三月，袁世凯在北京就任临时大总统，临时政府随后移往北京。"),
        words("过去是皇帝任命官员。现在有了总统、管政务的内阁，还要选国会议员。这些人分别能决定什么？同盟会里有人主张，让能够得到国会支持的政党组阁。他叫宋教仁。"),
      ],
      actions:[
        label(["wuchang","nanjing","beijing"]),
        focus("wuchang","from-wuchang-to-republic","fort","1911年10月 · 武昌起义","广州起义之后五个多月",at("武昌起义爆发",5200)),
        steer("沿长江到南京，看临时政府成立。",[116.98,31.76,1.30],at("南京成立了临时政府",12400)),
        focus("nanjing","republic-in-nanjing","official","1912年1月 · 南京临时政府","孙中山就任临时大总统",at("南京成立了临时政府",12400),"civilian"),
        steer("目光沿着地图往北，北京先有清帝退位，随后是袁世凯就任。",[116.6,36.95,1.13],at("清帝在北京退位",17400)),
        focus("beijing","qing-resigns","official","1912年2月 · 清帝退位","地点在北京",at("清帝在北京退位",17400)),
        focus("beijing","yuan-is-interim-president","official","1912年3月 · 袁世凯就任","临时政府随后移到北京",at("袁世凯在北京就任",21900),"civilian"),
        focus("beijing","song-introduced","person","宋教仁 · 主张政党组阁","内阁要得到国会支持",at("他叫宋教仁",46100),"civilian"),
      ],
      people:[song,yuan],sources:[chronology,bio,charter,parliament],
    }),
    frame({
      heading:"从桃源到武昌、南京，宋教仁在做什么？",
      when:"清末至1912年 · 求学、办报、参与立法",area:"桃源 · 武昌 · 上海 · 南京",
      bounds:basin,view:[114.95,30.05,1.04],caption:"旧事在1912年例上定位 · 线只标已知活动地",
      lead:"先认他的家乡和读书地，再看从办报到制订规则的去处。",
      mapPlaces:[tc,wu,nj,guide("shanghai","上海","宋教仁曾任《民立报》主笔，在沪参与组织中部同盟会。",bio)],
      spoken:[
        words("宋教仁是湖南桃源人。少年在家乡读书，后来到武昌求学。清末他同黄兴参与组织革命团体，又去日本学法律和政治，参加了同盟会。"),
        words("回国后，他在上海写《民立报》的政论。广州起义前，他也参加过筹备。武昌起义后，他去湖北参加军政府工作，主持拟订《鄂州临时约法》。"),
        words("到了南京临时政府，他管法制局。以前同伴在报纸上谈怎样推翻清朝，现在上了议事桌，要把政府怎样运行写成可遵守的条文。"),
      ],
      actions:[
        label(["taoyuan","wuchang","nanjing","shanghai"]),
        focus("taoyuan","song-hometown","person","湖南桃源 · 宋教仁家乡","早年在漳江书院读书",at("宋教仁是湖南桃源人",0),"civilian"),
        route(["taoyuan","wuchang"],"geography","桃源 → 武昌 · 求学去处",at("后来到武昌求学",6600),
          {traveler:"person",travelMs:4000,...until("回国后",20100)}),
        focus("shanghai","minli-newspaper","book","上海 · 宋教仁办《民立报》","在报上发表政论",at("在上海写《民立报》的政论",20500),"civilian"),
        steer("向西回到长江中游，武昌起义后宋教仁到湖北参与法制。",[114.82,30.26,1.37],at("武昌起义后",28900)),
        focus("wuchang","hubei-charter","book","武昌 · 拟订《鄂州临时约法》","宋教仁参与军政府工作",at("主持拟订《鄂州临时约法》",34000),"civilian"),
        route(["wuchang","nanjing"],"dispatch","武昌 → 南京 · 从湖北到临时政府",at("到了南京临时政府",37900),{traveler:"person",travelMs:4600}),
        steer("沿长江往东，看南京临时政府。",[117.02,31.24,1.14],at("到了南京临时政府",37900)),
        focus("nanjing","legislation-in-nanjing","book","南京 · 法制局","宋教仁任局长，参与制订政府规则",at("他管法制局",40500),"civilian"),
      ],
      people:[song,huang],sources:[bio,hunan,chronology],
    }),
    frame({
      heading:"他想让国会能追问办理政务的人",
      when:"1912年 · 《临时约法》与国民党成立",area:"南京 · 北京",
      lead:"听到约法先看南京。讲到党务和选举时转到北京，分清议员和内阁各做什么。",
      spoken:[
        words("一九一二年三月，南京公布《中华民国临时约法》。按条文，总统公布法律或发布命令时，主管政务的国务员也要签字。这个签字叫副署。"),
        words("八月，在北京，以同盟会为基础联合其他党团，成立了国民党。宋教仁代理理事长，实际主持党务。"),
        words("他主张，政党先去争取选民，赢得足够多的议席，再由国会里有支持的政党组织内阁。内阁要办理政务，国会议员可以质问。这就是他想推动的责任内阁。"),
      ],
      actions:[
        label(["nanjing","beijing"]),
        focus("nanjing","provisional-constitution","book","南京 · 《中华民国临时约法》","公布法律、发布命令时，国务员须副署",at("南京公布《中华民国临时约法》",3400)),
        steer("从南京向北，北京是临时中央政府所在，也是国民党成立的地方。",[116.8,37.38,1.22],at("八月，在北京",17700)),
        focus("beijing","kmt-established","person","北京 · 1912年8月国民党成立","同盟会联合其他党团，宋教仁主持党务",at("成立了国民党",22200),"civilian"),
        clear(at("政党先去争取选民",30500)),
        chain("beijing",office,0,at("政党先去争取选民",30500)),
        chain("beijing",office,1,at("组织内阁",38600)),
        chain("beijing",office,2,at("国会议员可以质问",45400)),
      ],
      people:[song,yuan],sources:[charter,bio,houseLaw,parliament,electorate],
    }),
    frame({
      heading:"两院席位最多，他仍要争取别人支持",
      when:"1912年末至1913年初 · 第一届国会选举",area:"湖南 · 汉口 · 上海 · 北京",
      bounds:east,view:[114.95,31.65,1.05],
      caption:"两院席位据《两岸新编中国近代史》",
      lead:"沿长江标出演说地区，最后在北京同时看参、众两院的选举结果。",
      mapPlaces:[tc,bj,guide("hankou","汉口","宋教仁曾在长江沿线演说，汉口的演说与欢迎活动见当时报纸及后来的考订。",outings)],
      spoken:[
        words("从一九一二年末到次年初，各地陆续选议员。众议员选举有限定：女子不能投票，男子也须达到年龄，并符合纳税、财产或教育等条件。"),
        words("宋教仁到湖南和长江沿线讲政党与国会，也批评北京政府。他在上海准备继续北上，在国会开会以前把这些主张带到北京。"),
        words("国民党在两院都是席位最多的一党。众议院五百九十六席，它得了二百六十九席。参议院二百七十四席，它得了一百二十三席。两边都没过半，要组成内阁，还得争取别人的支持。"),
      ],
      actions:[
        label(["changsha","hankou","shanghai","beijing"]),
        focus("changsha","voter-qualifications","book","第一届国会选举 · 投票有资格限制","女子无选举权，男子也须达到法定条件",at("众议员选举有限定",8000),"civilian"),
        route(["changsha","hankou","shanghai"],"geography","湖南、汉口、上海 · 奔走区域",at("到湖南和长江沿线",19000),
          {traveler:"person",travelMs:5200,...until("国民党在两院",37300)}),
        focus("shanghai","song-by-the-yangtze","person","上海 · 准备往北京","沿长江一带演说，主张国会与政党内阁",at("他在上海准备继续北上",29600),"civilian"),
        clear(at("国民党在两院",37300)),
        steer("把镜头移向北京，同时看两院的席位。",[116.8,37.60,1.22],at("国民党在两院",37300)),
        chain("beijing",seats,0,at("众议院五百九十六席",42500)),
        chain("beijing",seats,1,at("参议院二百七十四席",49200)),
        chain("beijing",seats,2,at("两边都没过半",56500)),
      ],
      people:[song],sources:[houseLaw,electorate,parliament,vote,outings],
    }),
    frame({
      heading:"上海北上，中途原要在南京过长江",
      when:"1913年3月20日 · 拟由上海赴北京",area:"上海沪宁车站 · 南京下关、浦口 · 北京",
      bounds:corridor,view:[119.33,33.51,1.03],
      caption:"拟赴北京 · 虚线示走向",
      lead:"先看沪宁铁路和津浦铁路如何接在长江两岸，再回到出发的车站。",
      mapPlaces:[ns,nh,bj],mapLayout:"archive-letter",
      spoken:[
        words("三月二十日，宋教仁准备从上海坐火车去北京。看这张交通图，先从上海经苏州到南京下关。两段铁路隔着长江，到北岸浦口要乘渡船。"),
        words("到了浦口，能接津浦铁路一路向北到天津，再去北京。这是他准备走的方向。那天晚上，黄兴、于右任等人来送行，大家到了沪宁铁路的上海站，也就是后来的上海北站。"),
      ],
      actions:[
        label(["shanghai","suzhou","xiaguan","pukou","tianjin","beijing"]),
        route(["northStation","suzhou","xiaguan"],"planned","沪宁铁路 · 拟从上海往南京",at("先从上海经苏州到南京下关",9900),{traveler:null}),
        focus("xiaguan","rail-changes-at-yangtze","water","南京下关 · 换船北渡长江","对岸浦口接津浦铁路",at("到北岸浦口要乘渡船",17300),"civilian"),
        route(["xiaguan","pukou"],"pan-huai","下关 → 浦口 · 渡江",at("到北岸浦口要乘渡船",17300),{water:true,traveler:null}),
        route(["pukou","tianjin","beijing"],"planned","津浦线向北 · 经天津赴北京",at("到了浦口，能接津浦铁路",20900),{traveler:null}),
        steer("拟乘路线只讲交通。镜头回到沪宁铁路上海站，宋教仁此时还在这里。",[121.20,31.22,2.20],at("那天晚上",33100)),
        focus("northStation","song-north-station-photo","rail","沪宁铁路上海站 · 后称上海北站","黄兴、于右任等人来送行",at("沪宁铁路的上海站",42200),"civilian"),
      ],
      people:[song,huang,yu],sources:[contemporaneous,founding,northRail,shRail],
    }),
    frame({
      heading:"来送行的人，最后把他送到了铁路医院",
      when:"1913年3月20—22日 · 遇刺与送医",area:"沪宁车站 · 铁路医院",
      bounds:stationArea,view:[121.474,31.251,1.12],physical_map:true,
      caption:"旧址定位 · 送医虚线只连两地",
      lead:"近距离分开车站和铁路医院。路线转向救治，北上的行程停在上海。",
      mapPlaces:[ns,rh],
      spoken:[
        words("二十日夜里，宋教仁在沪宁车站遇刺。送行的友人把他送到附近旧靶子路的沪宁铁路医院。过了两天，三月二十二日，他在医院去世。"),
        words("与他一起办过报的于右任也是送行人。后来宋教仁墓前的石像背面，就刻着于右任写的悼文。那晚到车站只是送一个朋友去北京，后来他们得处理的是急救、后事和追查。"),
      ],
      actions:[
        label(["northStation","railwayHospital"]),
        focus("northStation","song-attacked","rail","3月20日 · 宋教仁在沪宁车站遇刺","原定北上行程停在上海",at("在沪宁车站遇刺",3200)),
        route(["northStation","railwayHospital"],"survivors","从车站送医 → 沪宁铁路医院",at("送行的友人把他送到",6500),{traveler:"party",travelMs:4600}),
        focus("railwayHospital","song-railway-hospital","house","铁路医院 · 黄兴等友人协助送医","旧靶子路，今武进路一带",at("旧靶子路的沪宁铁路医院",9400),"civilian"),
        focus("railwayHospital","song-dies-march22","person","3月22日 · 宋教仁在医院去世","抢救未能挽回，实际送医路径未详",at("三月二十二日",15700),"civilian"),
        focus("railwayHospital","yu-youren-farewell","person","于右任 · 来送行的朋友","之后为宋教仁写下悼文",at("于右任也是送行人",24200),"civilian"),
      ],
      people:[song,huang,yu],sources:[founding,contemporaneous,hospital,tomb],
    }),
    frame({
      heading:"从上海的搜查，看见了哪些证据？",
      when:"1913年春 · 落网、搜查与呈报",area:"上海 · 北京内务部人员",
      bounds:corridor,view:[119.19,33.25,1.04],
      caption:"虚线表示函电关系 · 搜查地点不细定位",
      lead:"先看上海所获文件，再看函电牵涉的北京政府人员。人物卡按证据出现顺序显示。",
      mapPlaces:[ns,bj],
      spoken:[
        words("上海警方在案发后抓到了行凶的武士英和上海共进会的应桂馨。应桂馨也叫应夔丞。搜查时查到了电报底稿、密码本和书信。租界捕房把一部分文件和涉案人员移交给中方调查。"),
        words("这一批文件里，有应桂馨同内务部秘书洪述祖的往来。江苏方面把查验过的证据整理上报，《申报》刊出了呈文。"),
        words("行凶者已经找到，函电也能把追查引向别的人。不过，函电牵涉到哪一个人，与谁下了指令，仍需要各自的证据。"),
      ],
      actions:[
        label(["shanghai","beijing"]),
        chain("shanghai",evidenceRows,0,at("行凶的武士英",5000)),
        chain("shanghai",evidenceRows,1,at("应桂馨也叫应夔丞",10000)),
        focus("shanghai","police-find-records","book","上海调查 · 电报底稿、密码本、信函","《申报》刊载的呈文列出查获材料",at("查到了电报底稿",14300),"civilian"),
        clear(at("有应桂馨同内务部秘书",24400)),
        chain("shanghai",evidenceRows,2,at("有应桂馨同内务部秘书",24400)),
        route(["shanghai","beijing"],"envoy","上海与北京政府人员 · 函电关系示意",at("洪述祖的往来",28300),
          {traveler:"letter",travelMs:5000,...until("行凶者已经找到",38900)}),
        focus("shanghai","shenbao-publishes-case","book","《申报》 · 刊出江苏方面的呈文","报载材料包括搜查、移交和查验经过",at("《申报》刊出了呈文",35400),"civilian"),
      ],
      people:[wuShi,ying,hong,person("上海的租界捕房与中方调查人员","分头搜查、移交案犯与函电","江苏都督程德全、民政长应德闳等整理调查材料向中央呈报。")],
      sources:[caseReport,founding,pku,courtHistory],
    }),
    frame({
      heading:"国会仍然开了，宋案裁判又走了几年",
      when:"1913—1919年 · 国会开幕、解散与宋案终审",area:"北京 · 上海",
      bounds:corridor,view:[118.5,36.55,1.16],
      caption:"史料分层：国会沿革、刑案判决、后来的研究",
      lead:"在北京先标第一届国会的开闭，再看大理院确认的责任和后人的争议。",
      mapPlaces:[bj,ns],
      spoken:[
        words("四月八日，第一届国会仍在北京开幕。后来政治冲突升级，七月发生反袁的二次革命。十一月，袁世凯下令取消国民党议员的资格，国会失去法定人数，次年被解散。","resolution"),
        words("宋案的审理拖了几年。一九一九年，北京的大理院，也就是当时的最高审判机关，认定洪述祖与应桂馨同谋教唆杀害宋教仁，判洪述祖死刑。"),
        words("至于袁世凯和国务总理赵秉钧是否指使，学界还有分歧。大理院判决确认了洪述祖的责任，并没有裁定袁、赵两人指使这起谋杀。"),
      ],
      actions:[
        label(["beijing","shanghai"]),
        focus("beijing","first-parliament-opens","official","1913年4月8日 · 北京第一届国会开幕","宋教仁已经去世，没能到场",at("第一届国会仍在北京开幕",2500),"civilian"),
        focus("beijing","parliament-loses-quorum","book","1913年11月 · 取消国民党议员资格","国会失去法定人数，1914年被解散",at("袁世凯下令取消国民党议员",17300)),
        focus("beijing","daliyuan-finds-hong-liable","book","1919年 · 大理院判洪述祖死刑","判决认定与应桂馨同谋教唆",at("认定洪述祖与应桂馨",35300),"civilian"),
        focus("beijing","yuan-zhao-question","book","上层是否指使 · 研究仍有异说","袁世凯、赵秉钧未被该案终审认定为主使",at("学界还有分歧",50700)),
      ],
      people:[yuan,hong],sources:[parliament,vote,courtHistory,pku],
    }),
    frame({
      phase:"aftermath",map:"today",heading:"从车站到墓园，上海怎样留下了这个名字？",
      when:"1914年安葬 · 今日上海",area:"沪宁车站旧址 · 闸北公园",
      bounds:district,view:[121.458,31.258,1.11],eraLabel:"今日寻迹",physical_map:true,
      caption:"旧车站与今日闸北公园是两个地方",
      lead:"从遇刺的车站向西北移到闸北公园，再看墓与于右任的文字。",
      mapPlaces:[ns,sp],
      spoken:[
        words("回到上海。一九一四年，宋教仁安葬在后来叫宋公园的地方，也就是今天的闸北公园。曾在车站等着送他的于右任，为他写下悼文。孙中山也写了挽联。","memory"),
        ...(quote?[words(quote.text,"quote")]:[]),
        words("今天走出旧车站，再往西北找墓园，两处都在上海。宋教仁原本要走的是一条北上的铁路，后来在同一座城市里留下的是墓、挽联和可以重读的案卷。"),
      ],
      actions:[
        label(["northStation","zhabeiPark"]),
        steer("从沪宁站旧址向西北看，墓园在今天的闸北公园。",[121.460,31.264,1.18],at("宋教仁安葬",5100)),
        route(["northStation","zhabeiPark"],"geography","旧车站向西北 → 今日闸北公园",at("宋教仁安葬",5100),
          {traveler:"direction",travelMs:3300,...until("曾在车站等着",12000)}),
        focus("zhabeiPark","song-park-tomb","stele","1914年安葬 · 今闸北公园","石像座背面保存于右任撰写的诔文",at("曾在车站等着送他的于右任",12000),"civilian"),
        ...(quote?[{type:"float",voice:true,...at(quote.text,20600)}]:[]),
      ],
      people:[song,yu],sources:[park,tomb,elegy],
      relatedStories:[{id:"emotion-hero-lin-juemin",label:"前一篇 · 林觉民与《与妻书》"},
        {id:"emotion-horizon-palace-relics",label:"接续故事 · 故宫文物南迁"}],
    }),
  ];
}
