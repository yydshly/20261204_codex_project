import {place,words,at,label,focus,clear,steer,route,guide,person} from "./late-ming-frames.mjs";

export const zhangGuimeiId = "emotion-folk-zhang-guimei";

const schooling = ["教育部转《人民日报》· 家访、办学拨款与免收费用","https://www.moe.gov.cn/jyb_xwfb/s5147/202102/t20210222_514071.html"];
const early = ["丽江融媒 · 从大理调到华坪、山区女生失学与首届招生","https://m.yunnan.cn/system/2024/09/09/033221065.shtml"];
const founding = ["教育部转新华社 · 2007年受访与2008年9月开学","https://hudong.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/jjyzt_2022/2022_zt17/dbfc/202210/t20221020_670884.html"];
const sisters = ["新华每日电讯 · 周云丽访谈，姐妹报到与回校任教","https://finance.sina.com.cn/jjxw/2021-09-10/doc-iktzscyx3451958.shtml"];
const firstExam = ["丽江日报 · 华坪女高开办经过与首届高考","https://www.thepaper.cn/newsDetail_forward_8354759"];
const placements = ["丽江日报 · 周云翠就读德宏师专和在马关任教","https://m.yunnan.cn/system/2020/09/02/030935636.shtml"];
const alumni = ["新华每日电讯 ·《“燃灯”接力》周家姐妹及刘琪美的去向","https://www2.xinhuanet.com/politics/20251222/f5564923a21d47b49a47cf8798f49d98/c.html"];
const schoolAddress = ["高德地图 · 华坪女高校址，狮山南路65号","https://ditu.amap.com/place/B0FFGCQ9SC"];

const scene = {places:{
  strait:{...place("台湾海峡",119.25,24.35),precision:"region"},
  yunnan:{...place("云南",101.48,25.10),precision:"region"},
  lijiang:place("丽江",100.23,26.86),
  xizhou:place("大理喜洲",100.14,25.86),
  huaping:place("华坪县城",101.265,26.629),
  shilongba:{...place("石龙坝一带",101.36,26.584),precision:"region",
    extent:[101.319,26.55,101.407,26.617]},
  school:place("华坪女高",101.276,26.631),
  panzhihua:place("攀枝花",101.72,26.58),
  beijing:place("北京",116.408,39.904),
  kunming:place("昆明",102.832,24.889),
  dehong:{...place("德宏芒市",98.59,24.433),precision:"region"},
  ninglang:{...place("宁蒗县城",100.851,27.283),precision:"region"},
  maguan:place("马关县城",104.394,23.012),
  hospital:{...place("华坪县中医医院 · 县城定位",101.265,26.629),precision:"region"},
}};
const coast = [96.5,19.5,124.8,33];
const yunnan = [97,22,107,29.6];
const local = [101.19,26.51,101.46,26.73];
const city = [101.21,26.55,101.35,26.70];
const named = (places,timing,symbol="label")=>({...label(places),symbol,...timing});
const actor = (place,symbol,timing)=>({type:"actor",place,symbol,...timing});
const journey = (path,tone,direction,timing,travelMs,traveler="person",retire={})=>
  route(path,tone,direction,timing,{traveler,travelMs,directionPosition:.54,...retire});

const valley = guide("huaping","华坪 · 丽江东部的山间县城","张桂梅1996年从大理调到华坪，后来到华坪县民族中学任教。她走访学生家庭时，看见有女孩因家贫或早婚离开学校。",early);
const village = guide("shilongba","石龙坝 · 周家姐妹的家乡","报道记为石龙坝的小山村。地图标出乡镇范围，连线示意从山村到县城报到的方向。",alumni);
const campus = guide("school","华坪女高 · 狮山南路一带","2008年9月开学。点位按今日校址定位。最初校舍简陋，学生要到邻校吃饭。",schoolAddress);
const university = guide("kunming","昆明 · 周云丽读大学","2011年考入云南师范大学，2015年毕业。图中以昆明一带标示升学地点。",sisters);
const post = guide("ninglang","宁蒗 · 考取的教师岗位","周云丽考取宁蒗县城一所中学的岗位，最后选择回华坪，先在母校代课，一年后考试转正。",sisters);
const maguan = guide("maguan","马关 · 周云翠毕业后的去处","她曾在德宏师专就读，毕业后到云南文山州马关县第三小学教书。点位取马关县城。",placements);
const clinic = guide("hospital","华坪县中医医院 · 刘琪美工作的地方","首届学生刘琪美学的是针灸推拿，毕业后回华坪做康复医疗。点位取县城。",alumni);
const zhang = person("张桂梅","华坪县教师、华坪女高创办人和校长","家访时发现一些女生中途失学，筹办公办免费女高。开学后和老师们一起照看学生的学习和生活。");
const yunli = person("周云丽","首届学生，后来回母校教数学","从石龙坝到华坪女高，后读云南师范大学。2015年选择回华坪女高代课，一年后考试转正。");
const yuncui = person("周云翠","周云丽的姐姐，同为首届学生","妹妹差点因学费读不了高中时，她提出自己去打工。后来考入德宏师专，到马关县第三小学任教。");
const father = person("周家姐妹的父亲","为两个女儿筹学费","变卖家里值钱的东西，又去借钱。听说有免费女高后去找张桂梅，后来带姐妹俩到校报到。");
const liu = person("刘琪美","首届毕业生、康复医生","学针灸推拿，毕业后在华坪县中医医院工作，为山区患者做康复。");

function frame({phase="action",heading,when,area,lead,spoken,bounds,view,mapPlaces,
  caption="现代地理底图 · 连线示意去向",...visual}) {
  return {
    phase,scene,map:"today",segment:0,physical_map:true,mapLayout:"school-journey",heading,caption,spoken,
    orientation:{when,area,eraLabel:"当代 · 山区女孩上学"},
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:zhangGuimeiId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+460,1250),...visual,
  };
}

export function zhangGuimeiEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"从台湾海峡往西，来到云南华坪",
      when:"1996年起 · 从大理调到华坪",area:"台湾海峡 · 云南丽江 · 华坪县",
      bounds:coast,view:[116.8,24.9,1],mapPlaces:[valley,village],
      lead:"从海峡转向云南。华坪在丽江东部、攀枝花西面。先看张桂梅在哪里教书，再进山村看孩子为什么念不下去。",
      spoken:[
        words("上一程讲的是老兵怎样越过海峡、回到故乡。现在把地图往西推，来到云南。华坪县在丽江东部，紧邻四川攀枝花。","context"),
        words("一九九六年，教师张桂梅从大理喜洲调到华坪，后来在县里的民族中学教书。她发现有些女生读着读着，就从教室里消失了。"),
        words("她到学生家里问。有人家里拿不出继续读书的钱，女孩得先去干活。也有家庭早早就给女儿谈了婚事。她想办一所高中，让从山村考来的女孩有地方读书，家里也付得起。"),
      ],
      actions:[
        named(["strait"],at("上一程讲的是老兵怎样越过海峡",0),"region"),
        steer("从海峡向西拉过华南，停在云南和川滇交界。",[104.0,25.8,1.50],at("现在把地图往西推",4800)),
        named(["yunnan","lijiang","panzhihua","huaping"],at("来到云南",7000)),
        focus("huaping","huaping-county-on-map","house","云南丽江 · 华坪","在丽江东部、攀枝花以西",at("华坪县在丽江东部",8000)),
        named(["xizhou"],at("从大理喜洲调到华坪",12600)),
        journey(["xizhou","huaping"],"envoy","大理喜洲 → 华坪 · 调任方向",at("从大理喜洲调到华坪",12600),4000,"person"),
        focus("huaping","huaping-zhang-teaches","person","张桂梅 · 来到华坪教书","后来在华坪县民族中学任教",at("民族中学教书",16800),"civilian"),
        focus("huaping","huaping-girls-leave-school","house","走访山村 · 有女孩中途离校","家里难以继续供学，也有人早早被议婚",at("她到学生家里问",24100),"civilian"),
      ],
      people:[zhang],sources:[early,schooling],
    }),
    frame({
      heading:"从一句办学愿望，到一所能开学的高中",
      when:"2000年代初—2008年9月 · 筹款、拨款和开学",area:"华坪 · 北京 · 丽江",
      bounds:[97,24,120,41.5],view:[105.3,29.6,1.045],mapPlaces:[valley,campus],
      lead:"地图先随办学消息到北京，再回到丽江和华坪。拨款建校、县财政维持运转，才能把免学费的承诺落实。",
      spoken:[
        words("张桂梅到处筹钱，办校需要的钱一直没凑齐。二零零七年，她去北京参加党的十七大，记者问起她的愿望。"),
        ...(quote?.text?[words(quote.text,"quote")]:[]),
        words("采访刊出后，丽江市和华坪县各拿出一百万元帮她办校。县财政保障教师工资和办学经费。"),
        words("二零零八年九月，华坪女高开学，首届招了一百名女生。学校免学费、书费和住宿费，特别困难的家庭还可得到生活费帮助。起初只有教学楼，学生吃饭要去隔壁的民族中学。"),
      ],
      actions:[
        label(["huaping"]),
        steer("拉远到全国，找到北京和华坪。",[109.8,33.55,1.02],at("她去北京",4800)),
        named(["beijing"],at("她去北京",4800)),
        focus("beijing","huaping-2007-proposal","pen","2007年 · 在北京讲出办学愿望","采访发表后，更多人知道华坪需要一所免费高中",at("记者问起她的愿望",8050),"message"),
        ...(quote?.text?[{type:"float",voice:true,hold:1800,...at(quote.text,9200)}]:[]),
        steer("回到云南。丽江与华坪两级拨款，校址落在华坪县城。",[101.38,26.69,1.42],at("丽江市和华坪县",17000)),
        named(["lijiang","huaping"],at("丽江市和华坪县",17000)),
        focus("huaping","huaping-city-and-county-fund","official","丽江市、华坪县各拨100万元","以后教师工资与办学经费由县财政保障",at("各拿出一百万元",18800)),
        focus("school","huaping-2008-school-opens","house","2008年9月 · 华坪女高开学","首届招收100人",at("华坪女高开学",26800),"civilian"),
        focus("school","huaping-fees-and-meals","book","进校读书 · 学费、书费、住宿费免收","校舍早期未齐备，学生借邻校食堂吃饭",at("学校免学费",31000),"civilian"),
      ],
      people:[zhang],sources:[schooling,founding,sisters],
    }),
    frame({
      heading:"石龙坝的父亲带两个女儿来报到",
      when:"2008年 · 首届入学",area:"石龙坝一带 → 华坪女高",
      bounds:local,view:[101.326,26.604,1.025],mapPlaces:[village,campus],
      caption:"乡镇区域约位 · 山村到学校连线为方向示意",
      lead:"地图同时留下石龙坝和学校。跟着父亲与姐妹的标识从山村走向县城，最后停在宿舍的名字条。",
      spoken:[
        words("把地图放近。石龙坝在县城东南。周云丽和姐姐周云翠，就住在这一带的一个小山村。那年中考，两个人都到了当地高中的录取分数线。"),
        words("父亲卖了家里值钱的东西，又去借，还是凑不出两份学费。姐姐说，可以让妹妹读，自己去打工。后来父亲听说有免费女高，去找张桂梅，姐妹俩都收到了录取通知书。"),
        words("开学那天，父亲带着两个女儿去华坪女高报到。周云丽跟到宿舍，看见自己名字贴在床位边的小纸条上。她摸了摸那张纸，哭了。"),
      ],
      actions:[
        label(["huaping"]),
        named(["shilongba"],at("石龙坝在县城东南",1700),"region"),
        focus("shilongba","huaping-zhou-sisters","person","周云丽、周云翠 · 两人都达到录取线","地点按家乡石龙坝一带标示",at("周云丽和姐姐周云翠",4600),"civilian"),
        focus("shilongba","huaping-father-tuition-gap","house","父亲卖东西、借钱 · 仍凑不齐","姐姐本打算去打工，让妹妹读下去",at("父亲卖了家里值钱的东西",13500),"civilian"),
        focus("school","huaping-sisters-admitted","letter","两份录取通知书","两姐妹都能进同一所高中",at("收到了录取通知书",25500),"message"),
        clear(at("父亲带着两个女儿去华坪女高报到",28800)),
        journey(["shilongba","school"],"envoy","石龙坝 → 华坪女高 · 父亲送姐妹报到",at("父亲带着两个女儿去华坪女高报到",28800),4600,"family"),
        named(["school"],at("去华坪女高报到",30700)),
        actor("school","resident",at("周云丽跟到宿舍",32700)),
        focus("school","huaping-bed-name-slip","letter","宿舍 · 周云丽找到写着自己名字的纸条","据周云丽回忆",at("自己名字贴在床位边",34700),"message"),
      ],
      people:[father,yuncui,yunli],sources:[sisters,alumni,schoolAddress],
    }),
    frame({
      heading:"从晨读的走廊，到两张大学录取通知书",
      when:"2008—2011年 · 首届学生的高中三年",area:"华坪女高 · 昆明 · 德宏",
      bounds:yunnan,view:[101.34,26.59,1.46],mapPlaces:[campus,university],
      lead:"先留在校内，等到2011年高考结果出来，再把镜头拉开，分别标出姐妹两人的升学去向。",
      spoken:[
        words("校园还在建。每天清晨，张桂梅先到教学楼的走廊查看，学生赶来晨读。到二零一一年，第一届参加高考。丽江日报记载，有六十九人达到本科分数线。"),
        words("周云丽考上云南师范大学，去昆明学数学。周云翠去了德宏师专。高中学费免了，大学学费又摆到眼前。张桂梅拿出自己的奖金，还帮着筹款，姐妹俩才有钱继续上学。"),
      ],
      actions:[
        label(["school"]),
        focus("school","huaping-morning-study","book","清晨 · 学生到教学楼晨读","张桂梅在天亮前到走廊查看",at("张桂梅先到教学楼的走廊查看",3500),"civilian"),
        actor("school","resident",at("学生赶来晨读",6750)),
        focus("school","huaping-first-class-exam","letter","2011年 · 首届参加高考","据《丽江日报》，69人达到本科分数线",at("第一届参加高考",10200),"message"),
        clear(at("周云丽考上云南师范大学",17200)),
        steer("镜头拉开，分两路看姐妹大学所在地。",[101.01,25.63,1.04],at("周云丽考上云南师范大学",17200)),
        named(["kunming"],at("去昆明学数学",20000)),
        journey(["school","kunming"],"envoy","周云丽去昆明 · 学数学",at("去昆明学数学",20000),4100,"person"),
        named(["dehong"],at("周云翠去了德宏师专",22200)),
        journey(["school","dehong"],"pan-huai","周云翠去德宏 · 读师专",at("周云翠去了德宏师专",22200),4300,"person"),
        focus("school","huaping-zhang-helps-university-fees","letter","大学的两份新学费","张桂梅拿出奖金，并帮助筹款",at("张桂梅拿出自己的奖金",30000),"message"),
      ],
      people:[zhang,yunli,yuncui],sources:[firstExam,sisters,placements,alumni],
    }),
    frame({
      heading:"周云丽回华坪，从代课教起",
      when:"2015年起 · 回母校教数学",area:"昆明 · 宁蒗县城 · 华坪女高",
      bounds:yunnan,view:[102.0,25.9,1.055],mapPlaces:[university,post,campus],
      lead:"宁蒗是考取的岗位。真正画出的回程是从读大学的昆明回到华坪。",
      spoken:[
        words("二零一五年，周云丽大学毕业。她已经考上宁蒗县城一所中学的教师岗位。这时有同学告诉她，华坪女高缺数学老师。"),
        words("她早就想回来。读高中时，她看着老师们怎样教自己，也想将来当老师。她放弃了宁蒗的岗位，回到华坪女高，从代课教起。一年后，她通过考试转为正式教师。"),
        words("周云丽后来解释，学校和张老师帮过她。她想把课教好，让更多山里的孩子也能考上大学。","resolution"),
      ],
      actions:[
        label(["kunming","school"]),
        named(["ninglang"],at("考上宁蒗县城",3500)),
        focus("ninglang","huaping-ninglang-job-offer","letter","宁蒗县城 · 已考取教师岗位","周云丽后来放弃这个岗位",at("考上宁蒗县城",3500),"message"),
        focus("school","huaping-needs-math-teacher","book","华坪女高 · 缺数学老师","同学把消息告诉了周云丽",at("华坪女高缺数学老师",9200),"civilian"),
        journey(["kunming","school"],"envoy","周云丽从昆明回华坪 · 到母校教数学",at("回到华坪女高",20700),4600,"person"),
        focus("school","huaping-yunli-teaches-math","pen","周云丽 · 回母校从代课教起","一年后考试转正",at("从代课教起",22100),"civilian"),
        steer("跟着返校路线收进华坪，把地图停在周云丽任教的地方。",[101.4,26.50,1.33],at("一年后",24200)),
        actor("school","person",at("她想把课教好",32200)),
      ],
      people:[yunli],sources:[sisters,alumni],
    }),
    frame({
      heading:"同一届的学生，走向不同的地方",
      when:"首届毕业之后 · 马关的讲台和华坪的诊室",area:"德宏 · 文山马关 · 华坪县城",
      bounds:yunnan,view:[101.1,25.03,1.02],mapPlaces:[maguan,clinic,campus],
      lead:"姐姐到马关教书，另一位同届学生回华坪学以致用。每处标的是报道记下的工作地点。",
      spoken:[
        words("姐姐周云翠走了另一条路。她从德宏师专毕业后，到文山州马关县第三小学教书，妹妹则留在华坪女高。"),
        words("同一届还有刘琪美。她学针灸推拿，是因为见过家人和乡亲看病难。毕业后她回到华坪县中医医院，在康复科工作。来做康复的，不少是山里的老人。"),
      ],
      actions:[
        label(["dehong","school"]),
        named(["maguan"],at("到文山州马关县第三小学",5300)),
        journey(["dehong","maguan"],"pan-huai","周云翠 · 从德宏到马关任教",at("到文山州马关县第三小学",5300),4400,"person", {until:"同一届还有刘琪美",untilAt:11700}),
        focus("maguan","huaping-yuncui-teaches-in-maguan","pen","周云翠 · 在马关县第三小学教书","文山州 · 以县城标示",at("到文山州马关县第三小学",5300),"civilian"),
        focus("school","huaping-first-cohort-liu","person","刘琪美 · 华坪女高首届毕业生","后来学习针灸推拿",at("同一届还有刘琪美",11700),"civilian"),
        steer("从马关拉回华坪县城，找到医院和女高。",[101.4,26.49,1.37],at("她回到华坪县中医医院",20200)),
        named(["hospital"],at("她回到华坪县中医医院",20200)),
        focus("hospital","huaping-liu-rehabilitation","person","刘琪美 · 华坪县中医医院","留在家乡做康复医疗",at("在康复科工作",22000),"civilian"),
      ],
      people:[yuncui,yunli,liu],sources:[placements,alumni],
    }),
    frame({
      phase:"aftermath",heading:"从宿舍纸条，到讲台上的名字",
      when:"离开之后，也有人回来",area:"石龙坝 · 华坪女高 · 当代故事地图",
      bounds:city,view:[101.28,26.616,1.06],mapPlaces:[campus,village],
      lead:"最后再看一眼华坪女高。下一段从华坪顺着地图向北，去四川汶川。",
      spoken:[
        words("第一天报到，周云丽在一张小纸条上找到了自己的名字。后来她站到华坪女高的讲台上，给下一届学生讲数学。","memory"),
        words("从山村到县城，再从大学回到教室。把地图拉远，华坪还是那个山间的县城。接下来沿地图往北，去四川汶川。那里也有一所小学。二零零八年的一天下午，许多人从教室外赶来找孩子。"),
      ],
      actions:[
        label(["school"]),
        focus("school","huaping-from-name-slip-to-classroom","pen","同一所学校 · 从学生成为老师","看地图上的学校，也可以打开原来那篇故事",at("后来她站到华坪女高的讲台上",7450),"civilian"),
        steer("从华坪女高拉回县城，准备沿地图向四川移动。",[101.33,26.61,1],at("把地图拉远",15000)),
      ],
      people:[yunli],sources:[sisters,alumni],
      related:[{id:"emotion-v4-veterans-return",label:"前一程 · 两岸老兵返乡"},{id:"emotion-sent-rural-teacher",label:"同题 · 支月英到山区教书"},{id:"emotion-modern-yingxiu-rescue",label:"下一程 · 汶川地震和映秀救援"}],
    }),
  ];
}
