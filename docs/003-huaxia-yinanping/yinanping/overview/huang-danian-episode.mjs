import {place,words,at,label,focus,clear,steer,route,guide,person} from "./late-ming-frames.mjs";
import {eurasiaInset} from "./eurasia-inset.mjs";

export const huangDanianId = "emotion-exp-huang-danian";

const studies = ["吉林大学 · 黄大年的任教、两度赴英及2009年回国记录","https://tzb.jlu.edu.cn/info/1033/5201.htm"];
const biography = ["吉林大学 · 黄大年的同学、助手与同事访谈","https://news.jlu.edu.cn/info/1211/53935.htm"];
const inscription = ["吉林大学刊中国科学家资料 · 1982年毕业赠言、回国和续聘","https://news.jlu.edu.cn/info/1211/51461.htm"];
const recruitment = ["澎湃新闻 · 刘财回忆邀请及黄大年的回信","https://www.thepaper.cn/newsDetail_forward_1722358"];
const returnFlight = ["《人民日报》 · 2009年12月24日回到长春与回国选择","https://cpc.people.com.cn/n1/2019/1025/c64387-31419811.html"];
const research = ["新华社 · 跨单位研制航空物探仪器和组建交叉学部","https://www.xinhuanet.com/politics/2018-08/10/c_1123253599.htm"];
const lab = ["吉林大学移动平台探测技术研发中心 · 黄大年、殷长春共同创建","https://teachers.jlu.edu.cn/LYH50/zh_CN/more/638127/tdgd/index.htm"];
const student = ["《人民日报》 · 周文月回忆老师指导她研究汶川震区","https://www.rmzxw.com.cn/c/2017-07-12/1650699_4.shtml?n2m=1"];
const classrooms = ["新华社现场报道 · 周文月、马国庆回到地质宫209室和507室","https://news.cri.cn/zaker/20170527/d7e4ef98-84fd-942b-9a7d-5bb5b1c49b69.html"];
const obit = ["吉林大学 · 2017年1月8日讣告及长春告别仪式","https://news.jlu.edu.cn/info/1306/49771.m.htm"];
const progress = ["中新社 · 于平介绍2020年样机和试飞阶段的进展","https://news.jlu.edu.cn/info/1386/50762.htm"];
const evaluation = ["吉林大学 · 李桐林与协作单位参加2021年项目评审","https://news.jlu.edu.cn/info/1021/54103.htm"];
const acceptance = ["中央广播电视总台 · 2022年航空重力梯度仪项目通过结题评审","https://news.jlu.edu.cn/info/1306/55884.htm"];
const succession = ["吉林大学 · 刘财、于平、马国庆2022年报告会发言","https://news.jlu.edu.cn/info/1306/55880.htm"];
const memorial = ["吉林大学 · 地质宫五楼黄大年纪念馆","https://news.jlu.edu.cn/info/1021/58187.htm"];
const mapSource = ["Natural Earth · 1:110m 陆地轮廓，公有领域","https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/"];

const scene={places:{
  yingxiu:place("四川映秀",103.488,31.060),
  changchun:place("吉林长春",125.324,43.816),
  palace:place("地质宫",125.30123,43.87995),
  leeds:place("英国利兹", -1.5517,53.8072),
  cambridge:place("英国剑桥",.1218,52.2053),
}};
const china=[100,26,132.3,48.65];
const northeast=[119.3,39.6,131.1,47.2];
const city=[124.85,43.56,125.77,44.19];
const named=(places,timing)=>({...label(places),...timing});
const itinerary=(from,to,title,timing,options={})=>
  ({type:"journey-inset",from,to,title,traveler:"plane",travelMs:3100,...timing,...options});
const science=(step,timing)=>({type:"survey-demo",step,...timing});

const north = guide("changchun","长春 · 从这里求学，也回到这里任教","1982年黄大年从长春地质学院毕业留校，2009年末全职回到吉林大学。",studies);
const jlu = guide("palace","吉林大学朝阳校区 · 地质宫","黄大年在209室上课，办公室在507室。纪念馆位于地质宫五楼。",classrooms);
const across = guide("palace","跨洲小图 · 英国与长春","1992年赴利兹求学，1996年回原校，1997年再次赴英国工作，2009年全职回国。连线代表求学和任职两端，未细分航班和中转。",studies);
const field = guide("palace","从长春组织协作 · 科研示意","航空测量图解释飞行平台、重力观测与资料研判三步。图形是原理示意，地点以研发和教学所在的长春为参照。",acceptance);
const handover = guide("palace","长春 · 后来的仪器评审与教学","黄大年去世后，同事和学生继续做飞行测试、优化仪器并培养学生。2022年联合研制项目通过结题评审。",succession);
const huang = person("黄大年","地球物理学家，吉林大学教授","公派赴英学习地球物理，后在英国从事航空和海洋探测技术研究。2009年回到母校全职工作，组织仪器研制和跨学科合作。");
const liu = person("刘财","时任吉林大学地探学院院长、后来带领地探教师团队","2009年把人才引进材料发给黄大年。后来带领团队联合不同单位做飞行试验和探测研究。");
const yin = person("殷长春","地球物理学者","与黄大年共同创建吉林大学移动平台探测技术研发中心。");
const zhou = person("周文月","黄大年的学生","回忆黄大年带她反复修改研究汶川震区地壳运动的课题论文。");
const yu = person("于平","黄大年的同事、科研团队核心成员","与团队继续开展研究，2020年向中新社介绍样机、机载测试和后续需要解决的问题。");
const li = person("李桐林","吉林大学教授、航空重力梯度仪项目承担者","2021年在长春汇报项目进展，以及团队研制的信号处理与解释软件。");
const ma = person("马国庆","黄大年的博士生，后留吉林大学任教","后来在地质宫209室授课，也继续推进地球物理数据处理研究。");

function frame({phase="action",heading,when,area,lead,spoken,bounds,view,mapPlaces,
  caption="现代地理底图 · 地点按公开资料标示",...visual}) {
  return {
    phase,scene,map:"today",segment:0,physical_map:true,mapLayout:"research-journey",heading,caption,spoken,
    orientation:{when,area,eraLabel:"当代 · 地球探测"},
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:huangDanianId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,mainVoice:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+460,1250),...visual,
  };
}

export function huangDanianEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"从四川映秀到吉林长春",
      when:"恢复高考后至1982年 · 长春求学、留校",area:"四川映秀 · 吉林长春 · 地质宫",
      bounds:china,view:[105,33.2,1.005],mapPlaces:[north,jlu],
      lead:"从映秀向东北移动，找到吉林省会长春。黄大年先在这里读书，后来又从这里去英国。",
      spoken:[
        words("上一程，我们在四川映秀看见地震怎样改变了地上的道路和房屋。现在把地图往东北移，到吉林长春。这里有一座地质宫。黄大年的学生后来就在这里研究过汶川震区的地壳运动。","context"),
        words("黄大年年轻时在广西的地质队做物探操作员，第一次接触到从飞机上探测地球。恢复高考后，他到长春地质学院学应用地球物理。一九八二年本科毕业，他留校教书，在同学的留言簿上写下一句话。"),
        ...(quote?.text?[words(quote.text,"quote")]:[]),
      ],
      actions:[
        label(["yingxiu"]),
        steer("从川西沿地图向东北，找到吉林长春。",[121.42,42.23,1.18],at("往东北移",4950)),
        named(["changchun"],at("到吉林长春",5900)),
        focus("palace","huang-from-yingxiu-to-changchun","house","长春 · 地质宫","原为长春地质学院教学楼，今为吉林大学朝阳校区",at("这里有一座地质宫",7050)),
        focus("palace","huang-graduation-note","pen","1982年 · 毕业留校","在同学的留言簿上写下毕业赠言",at("在同学的留言簿上",21000),"message"),
        ...(quote?.text?[{type:"float",voice:true,hold:1800,...at(quote.text,24600)}]:[]),
      ],
      people:[huang],sources:[studies,biography,student,inscription],
    }),
    frame({
      heading:"去英国读博士，毕业后先回长春",
      when:"1992—1997年起 · 留学、返校、再赴英",area:"长春 · 英国利兹 · 英国剑桥",
      caption:"跨洲小图 · 求学与工作地示意",
      insetAtlas:eurasiaInset,bounds:northeast,view:[124.9,43.70,1.025],mapPlaces:[across],
      lead:"小图按年份显示三次往返。利兹标的是博士求学地，剑桥标的是后来工作地区。",
      spoken:[
        words("一九九二年，黄大年得到中英友好奖学金，由学校选送到英国利兹大学读博士。他要继续学自己关心的地球物理，了解国外是怎么做研究的。"),
        words("一九九六年拿到博士学位，他先回长春地质学院报到。次年经学校同意，他再次赴英工作，后来在英国剑桥一带的航空地球物理公司从事研发。"),
        words("在英国，他长期研究怎样在飞机和船上测到很小的重力、磁场变化，给油气和矿产勘探提供线索。多年下来，他有了稳定的工作，也带起了研发团队。"),
      ],
      actions:[
        label(["changchun"]),
        itinerary("changchun","leeds","1992年 · 公派到利兹读博士",at("到英国利兹大学读博士",5650)),
        itinerary("leeds","changchun","1996年 · 学成回长春报到",at("他先回长春地质学院报到",14700),{tone:"envoy"}),
        itinerary("changchun","cambridge","1997年起 · 再赴英国从事研发",at("他再次赴英工作",18900)),
      ],
      people:[huang],sources:[studies,inscription,mapSource],
    }),
    frame({
      heading:"2009年，他决定全职回母校",
      when:"2009年4月—12月 · 收到邀请、回到吉林大学",area:"英国剑桥一带 → 吉林长春",
      caption:"跨洲小图 · 记事地点连线",
      insetAtlas:eurasiaInset,bounds:northeast,view:[125.05,43.82,1.07],mapPlaces:[across,north],
      lead:"先看从长春传往英国的邀请，再把箭头转回长春。最后把焦点落在吉林大学的地质宫。",
      spoken:[
        words("二零零九年四月，吉林大学的刘财把国家引进海外科研人才的材料发给黄大年。黄大年很快回了电话。他后来解释，自己在国外做的研究，在国内还有不小的差距。这时回来，积累下来的经验正能派上用场。"),
        words("他辞去英国的职务，告别多年共事的团队。十二月二十四日，他回到长春。此后他在母校吉林大学全职任教，接下了组织研制地球探测装备的工作。"),
      ],
      actions:[
        label(["changchun"]),
        focus("palace","huang-liu-cai-invitation","letter","刘财 · 把引才消息发到英国","2009年4月，吉林大学联系黄大年",at("刘财把国家引进海外科研人才的材料",4800),"message"),
        itinerary("changchun","cambridge","2009年4月 · 母校递去邀请",at("发给黄大年",7700),{traveler:"letter"}),
        clear(at("十二月二十四日",20600)),
        itinerary("cambridge","changchun","2009年12月24日 · 回到长春",at("他回到长春",22500),{tone:"envoy"}),
        steer("收回长春。跨洲小图标出去向，大图落到任教地点。",[125.26,43.92,1.33],at("在母校吉林大学全职任教",23900)),
        focus("palace","huang-full-time-jlu","house","吉林大学 · 全职任教","回到母校，随后组织研制地球探测装备",at("在母校吉林大学全职任教",23900),"civilian"),
      ],
      people:[huang,liu],sources:[recruitment,returnFlight,studies,mapSource],
    }),
    frame({
      heading:"把仪器带上飞机，为勘查地下找线索",
      when:"2010年代 · 航空物探与深部探测",area:"长春 · 吉林大学与多家科研单位",
      bounds:city,view:[125.33,43.88,1.03],mapPlaces:[field,jlu],
      lead:"图中依次演示飞机搭载仪器、记录重力变化、根据数据研究地下。场景地理位置指向团队所在的长春。",
      spoken:[
        words("回到长春后，黄大年和殷长春共同创建移动平台探测技术研发中心。黄大年还召集不同高校和科研院所，做航空重力测量和深地探测的仪器。"),
        words("怎么从空中研究地下？先把仪器装上飞机。飞机飞过测区，仪器记录很小的重力变化。研究人员再结合地质资料，判断哪里可能有密度不同的岩层，给下一步找矿或找油气提供线索。"),
        words("把样机做出来只是一步。到了飞机上，测量还会受飞行影响。团队得反复试验，也要做出能处理这些数据的软件。"),
      ],
      actions:[
        label(["palace"]),
        focus("palace","huang-and-yin-start-center","person","黄大年、殷长春 · 共建研发中心","吉林大学联合不同专业和科研单位",at("和殷长春共同创建",2600),"civilian"),
        focus("palace","huang-deep-probing-equipment","survey","航空重力测量 · 深部探测装备","首席科学家组织跨单位研制",at("做航空重力测量",10700)),
        clear(at("先把仪器装上飞机",15100)),
        science("carry",at("先把仪器装上飞机",15100)),
        science("measure",at("仪器记录很小的重力变化",18900)),
        science("interpret",at("再结合地质资料",23400)),
        science("test",at("团队得反复试验",35200)),
      ],
      people:[huang,yin],sources:[lab,biography,research,acceptance,evaluation],
    }),
    frame({
      heading:"同一座楼里，还有教室和学生",
      when:"回国后 · 教学与跨学科协作",area:"长春地质宫 · 汶川震区专题",
      bounds:china,view:[123.66,42.6,1.235],mapPlaces:[jlu],
      lead:"镜头仍从长春出发。提到汶川时亮起四川的研究对象，课堂和论文指导仍标在长春。",
      spoken:[
        words("在地质宫，黄大年还有一项工作是教书。二零一零年，他带了学校首届李四光实验班。学生周文月记得，自己的论文写的是汶川震区的地球物理和地壳运动，黄老师带她把细节一遍一遍改。"),
        words("做仪器的难题，也要让不同专业的人一起解。二零一六年，在他推动下，吉林大学组建新兴交叉学科学部，把做地学、机械、计算机等方向的人聚到一起。"),
      ],
      actions:[
        label(["changchun"]),
        focus("palace","huang-classroom-209","book","地质宫209室 · 教学","黄大年担任首届李四光实验班的班主任",at("带了学校首届李四光实验班",5350),"civilian"),
        focus("palace","huang-zhou-wenyue-thesis","pen","周文月 · 反复修改论文","黄大年帮她检查研究细节",at("学生周文月记得",8300),"civilian"),
        named(["yingxiu"],at("论文写的是汶川震区",10400)),
        steer("拉开视野，把长春的课堂与四川的研究对象同时放进图。",[113.7,37.0,1.03],at("论文写的是汶川震区",10400)),
        focus("yingxiu","huang-wenchuan-study-area","wave","汶川震区 · 论文研究对象","地质宫课堂讨论的地球物理课题",at("汶川震区的地球物理",12200)),
        steer("回到长春，看研究队伍如何跨专业合作。",[123.55,42.12,1.19],at("吉林大学组建新兴交叉学科学部",26100)),
        focus("palace","huang-interdisciplinary-program","survey","2016年 · 跨学科协作","地学、机械、计算机等方向共同参与",at("吉林大学组建新兴交叉学科学部",26100)),
      ],
      people:[huang,zhou],sources:[student,classrooms,research],
    }),
    frame({
      heading:"实验没有停在2017年",
      when:"2017—2022年 · 团队继续试验、改进和评审",area:"长春 · 吉林大学与协作团队",
      bounds:city,view:[125.33,43.88,1.045],mapPlaces:[handover,jlu],
      lead:"留在长春。把时间向后拨，依次标出同事、项目承担者和继续留校教书的学生。",
      spoken:[
        words("二零一七年一月八日，黄大年因病在长春去世，五十八岁。仪器还要继续做，课程也得有人接着上。","resolution"),
        words("二零二零年，于平介绍，团队已经做出原理样机、进行机载测试，精度还要提高。刘财带领的教师团队继续联合不同单位试飞。李桐林负责的航空重力梯度仪项目中，还有队伍专门做数据处理软件。二零二二年，联合研制的项目通过了结题评审。"),
        words("在地质宫，学生马国庆留下来教书。他后来在老师讲过课的二零九室上课，也继续研究怎么处理探测数据。"),
      ],
      actions:[
        label(["palace"]),
        focus("palace","huang-died-in-changchun","stele","2017年1月8日 · 病逝于长春","黄大年去世时58岁",at("因病在长春去世",4500)),
        focus("palace","huang-yu-ping-reports-progress","survey","于平 · 介绍样机与机载测试","2020年，团队还在继续提高精度",at("于平介绍",10800),"civilian"),
        focus("palace","huang-liu-continues-flight-tests","plane","刘财团队 · 继续联合试飞","多家单位共同推进机载探测研究",at("刘财带领的教师团队",18700),"civilian"),
        focus("palace","huang-li-tonglin-project","pen","李桐林 · 仪器与软件研制","项目包含数据提取、处理和解释",at("李桐林负责的航空重力梯度仪项目",23200),"civilian"),
        focus("palace","huang-2022-review","letter","2022年 · 项目通过结题评审","吉林大学与国内多家科研院所共同完成",at("通过了结题评审",32000),"message"),
        focus("palace","huang-ma-teaches-classroom","book","马国庆 · 在209室教书","在吉林大学继续教学和地球物理研究",at("二零九室上课",39600),"civilian"),
      ],
      people:[yu,liu,li,ma],sources:[obit,progress,evaluation,acceptance,succession,classrooms],
    }),
    frame({
      phase:"aftermath",heading:"507室保留着，209室继续上课",continueTo:"epilogue",
      when:"此后 · 纪念馆与继续使用的教室",area:"吉林大学地质宫",
      bounds:city,view:[125.31,43.879,1.25],mapPlaces:[jlu,handover],
      lead:"最后把图停在地质宫。办公室和教室在同一座楼里，记下两种延续。",
      spoken:[
        words("今天到长春地质宫，五楼有黄大年纪念馆。他生前用过的五零七室还保留着原来的样子。办公室留下了他的日常。楼下的教室，则留给后来的人继续上课。","memory"),
        words("从地质宫拉回全图。一路讲来，有人从远方回来，有人留在家乡，还有人把没做完的事交给后来的人。接下来看看，今天我们还能到哪些地方记住他们。"),
      ],
      actions:[
        label(["palace"]),
        focus("palace","huang-office-507-preserved","stele","地质宫五楼 · 507室","黄大年生前办公室与纪念馆",at("五楼有黄大年纪念馆",4500)),
        focus("palace","huang-classroom-still-in-use","book","楼下的教室 · 后来人继续上课","同一座地质宫留下纪念与日常教学",at("楼下的教室",14000),"civilian"),
        steer("从地质宫拉回长春，再接当代全图。",[125.33,43.88,1.02],at("从地质宫拉回全图",18000)),
      ],
      people:[ma],sources:[memorial,biography,classrooms],
      related:[{id:"emotion-modern-yingxiu-rescue",label:"前一程 · 汶川地震和映秀救援"},{id:"emotion-modern-deng-jiaxian",label:"同题 · 邓稼先"}],
    }),
  ];
}
