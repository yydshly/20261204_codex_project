import {place,words,at,label,focus,clear,steer,route,guide,person} from "./late-ming-frames.mjs";

export const yingxiuId = "emotion-modern-yingxiu-rescue";

const seismology = ["中国地震局地球物理研究所论文 · 震中、发震时间与震级","https://www.cea-igp.ac.cn/Uploads/Attach/mrbj/2682491872.pdf#page=1"];
const bridges = ["中国地震局工程力学研究所 · 汶川地震公路桥梁震害调查","https://pubs.cstam.org.cn/data/article/eeed/preview/pdf/dzgcygczd200903013.pdf#page=2"];
const roadSurvey = ["《地球物理学报》· 实地测绘记录的映秀北侧213国道地表错断","https://html.rhhz.net/dqwlxb/20101006.htm"];
const road = ["《小康》记者现场记录 · 沿岷江的塌方、断路和映秀镇自救","https://news.sina.com.cn/c/2008-05-26/104215619752.shtml"];
const locals = ["九三学社四川省委会 · 映秀湾电厂两位幸存职工的自述","https://www.93sc.gov.cn/view/2408.html"];
const teachers = ["《中国教育报》· 映秀小学教师、家长与救援现场","https://www.cernet.edu.cn/edu/shi_ye/news/200806/t20080603_300559.shtml"];
const schoolRescue = ["教育部转载中新社 · 谭国强、张龙永与映秀小学的营救","https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/s3580/moe_2036/moe_2046/moe_2047/tnull_35012.html"];
const military = ["新华社现场报道 · 5月13日许勇所率先遣队徒步进入映秀","https://news.cctv.cn/military/20080514/100018.shtml"];
const guides = ["上海市公安局 · 陈飞访谈，消防队员在当地向导带领下徒步进映秀","https://gaj.sh.gov.cn/shga/wzXxfbGj/detail?pa=f41aa3d5accbfad1e110320e23cc83b82d2a588c5910976a346fab1e5d2a5ccc9bd7846220abce890314f11861d1c962f89cd8d0bb43e938"];
const water = ["《中国防汛抗旱》· 紫坪铺水库至映秀水上救援运输线回顾","https://zgfxkh.xml-journal.net/cn/article/pdf/preview/1319.pdf#page=1"];
const reservoir = ["紫坪铺水库采样论文 · 岷江河道和水库方位","https://www.mdpi.com/1660-4601/16/2/303/pdf?version=1548582746#page=3"];
const rescue = ["新华社2008年5月21日电 · 映秀湾水电总厂办公楼的九名获救者","https://news.cctv.cn/china/20080521/107576.shtml"];
const onSite = ["财新现场报道 · 虞锦华、马元江的获救与临时诊所接诊","https://china.caixin.com/m/2008-05-20/100058985.html"];
const maAccount = ["新华社 · 马元江口述《废墟中的生死对话》","https://news.sohu.com/20080613/n257469798.shtml"];
const yuAccount = ["《燕赵晚报》· 虞锦华在成都住院时的口述","https://news.sina.com.cn/o/2008-09-08/065214417590s.shtml"];
const chongqing = ["央视新闻联播文字版 · 马元江转至重庆新桥医院","https://cn.govopendata.com/xinwenlianbo/20080520/"];
const mourning = ["文化部办公厅 · 5月19日至21日全国哀悼日公告执行通知","https://zwgk.mct.gov.cn/zfxxgkml/qt/202012/t20201205_915286.html"];
const reopening = ["中国教育网 · 谭国强回忆映秀小学在板房复课","https://www.cernet.edu.cn/edu/renwu/ziliao/201105/t20110512_614685.shtml"];
const relic = ["《人民日报海外版》· 映秀漩口中学遗址与震后十年回访","https://paper.people.com.cn/rmrbhwb/page/2018-05/09/05/rmrbhwb2018050905.pdf#page=1"];

const region=(name,lon,lat)=>({...place(name,lon,lat),precision:"region"});
const scene = {places:{
  huaping:place("云南华坪",101.265,26.629),
  chengdu:place("成都",104.066,30.657),
  dujiangyan:place("都江堰",103.643,31.012),
  weizhou:place("汶川县城 · 威州",103.590,31.477),
  epicenter:place("震中 · 台网测定",103.400,31.000),
  yingxiu:place("映秀镇",103.488,31.060),
  zipingpu:region("紫坪铺大坝一带",103.574,31.035),
  roadBend:place("",103.521,31.012),
  roadSurvey:place("213国道 · 实测破裂点",103.48967,31.06528),
  boatWest:place("",103.476,31.004),
  boatMiddle:place("",103.493,31.007),
  boatEast:place("",103.546,31.022),
  riverYingxiu:region("映秀方向 · 上岸约位",103.476,31.046),
  minRiver:region("岷江",103.497,31.12),
  office:region("映秀湾水电总厂办公楼 · 镇区约位",103.488,31.060),
  primary:region("映秀小学旧址一带",103.489,31.059),
  relic:place("漩口中学遗址",103.4869,31.0577),
  xinqiao:place("重庆 · 新桥医院",106.426,29.530),
}};
const wide=[98.6,25.4,108.9,32.8];
const basin=[102.9,30.15,104.8,31.78];
const corridor=[103.32,30.90,103.75,31.23];
const town=[103.45,31.025,103.53,31.092];
const transfer=[103,28.8,107.2,31.6];
const highway=["dujiangyan","zipingpu","roadBend","yingxiu"];
const riverLeg=["zipingpu","boatEast","boatMiddle","boatWest","riverYingxiu"];
const named=(places,timing)=>({...label(places),...timing});
const actor=(place,symbol,timing)=>({type:"actor",place,symbol,...timing});
const movement=(path,tone,copy,timing,options)=>route(path,tone,copy,timing,options);

const epic = guide("epicenter","大地震的震中","按中国国家地震台网测定，2008年5月12日14时28分，震中约北纬31.0度、东经103.4度。映秀镇在震中附近，汶川县县城威州在更北边。",seismology);
const damagedRoad = guide("dujiangyan","都江堰 · 救援队进山的方向","沿岷江进映秀的213国道受到滑坡、落石和桥梁破坏影响，车辆一时无法沿原路到镇上。图中仅示意走向。",bridges);
const landing = guide("zipingpu","紫坪铺水库 · 从这里分出水路","救援队从大坝一带的临时码头出发，用冲锋舟把人和物资送向映秀，也往外转运伤员。水路按岷江与水库方位示意。",water);
const primarySite = guide("primary","映秀小学 · 震前学校一带","校长谭国强、副校长张春东和幸存教师参加搜救，家长也到现场寻找孩子。此处取镇区约位。",teachers);
const oldOffice = guide("office","映秀湾水电总厂办公楼 · 镇区约位","倒塌的是映秀镇内的总厂办公楼。现场连线与人物标识代表搜救经过。",rescue);
const memorial = guide("relic","漩口中学遗址 · 今天的纪念地点","学校原来的校舍保留了部分震后状态，也成为后来缅怀逝者的地方。",relic);
const tan = person("谭国强","映秀小学校长","地震后与张春东等幸存教师组织救人。几个月后学校在板房复课，他继续负责学校工作。");
const teacher = person("张龙永","映秀小学教师","他回忆自己被压在门板下面，由谭国强和其他老师救出，后来离开映秀治疗。");
const survivors = person("小黄与小肖","映秀湾电厂两名幸存职工，按采访称呼","一人逃出办公楼，一人从渔子溪电站脱险。他们跟同事徒手或借助简易工具找人，有退休职工拿出饮水和食物。");
const chen = person("陈飞","上海消防救援队领队","在都江堰分梯队行动，他带的一队由当地向导引路，连夜徒步抵达映秀。");
const yu = person("虞锦华","映秀湾水电总厂职工、马元江入厂时的师傅","5月18日夜获救，后来到成都住院。康复期间接受采访，谈到重新学会自理的愿望。");
const ma = person("马元江","映秀湾水电总厂发电部副主任","在同一座办公楼下被困近179小时，5月20日凌晨获救，随后到重庆新桥医院继续治疗。");

function frame({phase="action",heading,when,area,lead,spoken,bounds,view,mapPlaces,
  caption="现代地理底图 · 线路按史料节点示意",...visual}) {
  return {
    phase,scene,map:"today",segment:0,physical_map:true,mapLayout:"rescue-journey",heading,caption,spoken,
    orientation:{when,area,eraLabel:"当代 · 汶川地震救援"},
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:yingxiuId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+460,1250),...visual,
  };
}

export function yingxiuEpisode() {
  return [
    frame({
      phase:"opening",heading:"从华坪往北，找到汶川和映秀",
      when:"2008年5月12日14时28分 · 汶川地震",area:"云南华坪 · 四川成都 · 汶川映秀",
      bounds:wide,view:[101.5,26.92,1.035],mapPlaces:[epic,damagedRoad],
      lead:"先把华坪和成都放进同一张图，再往川西山地推近。依次辨认都江堰、映秀与北边的汶川县城。",
      spoken:[
        words("上一程，我们留在云南华坪的教室。现在把地图往北推，来到四川。二零零八年五月十二日下午两点二十八分，汶川发生八级地震。","context"),
        words("从成都往西北，经过都江堰，就到了岷江边的映秀。映秀是汶川县南部的一个镇，县城威州还在更北边。台网测出的震中就在映秀附近。"),
        words("河谷两边都是山，公路沿着岷江进山。震后，能不能从这条路进去，直接关系到镇上的人多久能等到外面的救援。"),
      ],
      actions:[
        label(["huaping"]),
        steer("从华坪向北，移到四川盆地西缘。",[103.36,29.45,1.19],at("把地图往北推",3700)),
        named(["chengdu"],at("来到四川",5750)),
        steer("推近成都西北，从都江堰看进映秀的河谷。",[103.65,31.04,1.58],at("从成都往西北",10700)),
        named(["dujiangyan","yingxiu"],at("经过都江堰",12100)),
        named(["weizhou"],at("县城威州还在更北边",16900)),
        {type:"route",rings:["epicenter"],wave:true,...at("台网测出的震中",19700)},
        focus("epicenter","yingxiu-seismic-epicenter","wave","5月12日14:28 · 震中在映秀附近","中国地震台网测定 · 北纬31.0°，东经103.4°",at("台网测出的震中",19700)),
        named(["minRiver"],at("公路沿着岷江进山",25200)),
      ],
      sources:[seismology,bridges,road],
    }),
    frame({
      heading:"沿江公路多处中断，救援车进不去",
      when:"5月12日起 · 震后交通中断",area:"都江堰 → 国道213线 → 映秀",
      bounds:corridor,view:[103.563,31.037,1.17],mapPlaces:[damagedRoad],
      lead:"先用线表示进山方向，再把它断开。映秀镇旁的实测点来自地震现场调查。",
      spoken:[
        words("平常从都江堰进映秀，走沿江的二一三国道。强震使山体滑坡，石块和泥土落到路面上。有的路基毁了，还有桥梁坍塌。"),
        words("这一段公路多处中断，外面的车开不进映秀，镇上一度也联系不上外面。要进山，只能另找通道。"),
      ],
      actions:[
        label(["dujiangyan","yingxiu","minRiver"]),
        movement(highway,"planned","213国道 · 沿岷江进映秀",at("二一三国道",3800),{arrow:false,until:"强震使山体滑坡",untilAt:4500}),
        {type:"break",paths:[highway],tone:"cut",fragment:true,compact:true,approximate:true,direction:"213国道 · 断路示意",
          ...at("强震使山体滑坡",4500)},
        focus("roadSurvey","yingxiu-road-cut","custody","213国道多处中断","此处是镇旁一处实测的路基错断",at("有的路基毁了",9200),"blocked"),
        steer("靠近都江堰和映秀之间中断的通道。",[103.56,31.035,1.24],at("外面的车开不进映秀",13200)),
      ],
      sources:[bridges,roadSurvey,road,water,military],
    }),
    frame({
      heading:"外援进山以前，镇上的人已经在找人",
      when:"5月12日起 · 映秀镇内互救",area:"映秀小学 · 映秀湾水电总厂",
      bounds:town,view:[103.488,31.061,1.025],mapPlaces:[primarySite,oldOffice],
      caption:"镇区约位 · 校舍与办公楼按报道分别标示",
      lead:"视线从映秀小学转到电厂办公区。先听家长和老师怎么找学生，再听幸存职工怎么找同事。",
      spoken:[
        words("这时，镇里已经有人在挖。映秀小学教学楼倒塌，家长赶来喊孩子的名字。校长谭国强和幸存的老师组织救人。教师张龙永后来记得，自己被压在门板下面，是谭国强和其他老师把他救出来的。"),
        words("电厂办公区也在找人。采访里被称作小黄和小肖的两名幸存职工说，他们听见废墟下有人回应，就过去找，用得上的只有钢筋、木棒这些东西。抬不动水泥板，就先往缝里送一点水。还有一位退休职工，拿来水和方便面给参与自救的人。"),
      ],
      actions:[
        label(["yingxiu"]),
        focus("primary","yingxiu-parents-call","house","映秀小学 · 家长找孩子","在倒塌校舍边喊名字、帮着找人",at("家长赶来喊孩子的名字",5000),"civilian"),
        actor("primary","resident",at("家长赶来喊孩子的名字",5000)),
        focus("primary","yingxiu-tan-and-teachers","person","谭国强与老师搜救","张龙永被压在门板下，获救",at("校长谭国强",8500),"civilian"),
        focus("office","yingxiu-colleagues-listen","person","小黄、小肖等职工找同事","听声音，用钢筋和木棒找人",at("电厂办公区也在找人",18700),"civilian"),
        focus("office","yingxiu-water-through-gap","water","够不着人，就从缝里送水","另有退休职工拿来饮水和方便面",at("先往缝里送一点水",31500),"civilian"),
      ],
      people:[tan,teacher,survivors],sources:[locals,teachers,schoolRescue],
    }),
    frame({
      heading:"有人领队翻山，有人从水库开船",
      when:"5月13日起 · 徒步进镇与水上接力",area:"都江堰 · 紫坪铺 · 映秀",
      bounds:corridor,view:[103.572,31.048,1],mapPlaces:[damagedRoad,landing],
      caption:"接力方向示意 · 水线按岷江和水库方位绘制",
      lead:"看陆路与水路怎样接上。虚线只连有记录的进出方向，镇区附近的停靠点是约位。",
      spoken:[
        words("五月十三日下午，许勇带的一支先遣队冒雨徒步进了映秀，抵达后就开始救人。后来上海消防的陈飞也带队从都江堰方向进山。一路有当地向导领路，队员绕过毁坏的路段，走了一夜才到。"),
        words("另一条通道从紫坪铺水库打开。冲锋舟和快艇把救援队员、医护和物资送向映秀，再把伤员接出来。水电总厂也组织职工分头走陆路和水路。到镇上以后，他们和救援队接着找压在办公楼下的人。"),
      ],
      actions:[
        label(["dujiangyan","yingxiu"]),
        focus("yingxiu","yingxiu-may13-vanguard","soldier","5月13日 · 许勇率先遣队抵达映秀","冒雨徒步，进镇后随即展开营救",at("冒雨徒步进了映秀",3200),"civilian"),
        named(["zipingpu"],at("从都江堰方向进山",10300)),
        movement(["zipingpu","yingxiu"],"envoy","当地向导带路 · 消防队徒步进镇",at("当地向导领路",14700),
          {traveler:"party",travelMs:4700,until:"另一条通道从紫坪铺水库打开",untilAt:20400}),
        clear(at("另一条通道从紫坪铺水库打开",20400)),
        focus("zipingpu","yingxiu-reservoir-launch","skiff","紫坪铺 · 水上救援通道","冲锋舟和快艇从大坝一带的临时码头启程",at("紫坪铺水库打开",21700),"geography"),
        movement(riverLeg,"pan-huai","紫坪铺 → 映秀方向 · 送救援人员和物资",at("把救援队员、医护和物资送向映秀",23500),
          {traveler:"skiff",water:true,travelMs:3800,until:"再把伤员接出来",untilAt:27800}),
        movement([...riverLeg].reverse(),"survivors","映秀方向 → 紫坪铺 · 转运伤员",at("再把伤员接出来",27800),
          {traveler:"skiff",water:true,travelMs:3800}),
        focus("yingxiu","yingxiu-relief-takes-over","person","当地职工和外来队员继续搜救","水电职工也从水陆两路赶来",at("到镇上以后",34000),"civilian"),
      ],
      people:[chen],sources:[military,guides,water,reservoir,rescue],
    }),
    frame({
      heading:"5月18日晚，先把虞锦华抬出来",
      when:"5月18日下午至夜间 · 办公楼废墟",area:"映秀湾水电总厂办公楼",
      bounds:town,view:[103.488,31.058,1.12],mapPlaces:[oldOffice],
      caption:"办公楼按镇区约位 · 同楼搜救进度示意",
      lead:"两名职工被埋在同一处倒塌的办公楼。用同一个地点依次标出发现、救出与继续搜救。",
      spoken:[
        words("被困的职工里有虞锦华和马元江。马元江后来回忆，虞锦华是自己进厂时的师傅。两人被压在相邻的位置，废墟下还有其他同事，大家靠说话互相提醒，尽量少消耗体力。"),
        words("五月十八日下午，救援队凿开通道，要接近虞锦华时，发现不远处还有马元江。虞锦华被压住，医护在现场给她做了手术。当天晚上，救援人员把她抬了出来。"),
      ],
      actions:[
        label(["yingxiu"]),
        focus("office","yingxiu-yu-and-ma-voices","person","虞锦华、马元江 · 同楼被困","同事隔着废墟互相说话、节省体力",at("被困的职工里有虞锦华和马元江",1200),"civilian"),
        focus("office","yingxiu-ma-discovered","house","5月18日下午 · 发现马元江","救援人员先向虞锦华所在的位置推进",at("发现不远处还有马元江",21200),"civilian"),
        actor("office","medical",at("医护在现场给她做了手术",24700)),
        focus("office","yingxiu-yu-rescued","medical","5月18日晚 · 虞锦华获救","医护在现场处置，再由救援人员把她抬出",at("救援人员把她抬了出来",28800),"civilian"),
      ],
      people:[yu,ma],sources:[rescue,onSite,maAccount],
    }),
    frame({
      heading:"救出虞锦华以后，继续找马元江",
      when:"5月18—20日及其后 · 救出、接诊与转送",area:"映秀临时诊所 · 成都 · 重庆",
      bounds:transfer,view:[103.95,30.88,1.30],mapPlaces:[oldOffice],
      caption:"转送连线示意 · 医院按有记录的去向标示",
      lead:"先把画面留在办公楼，等到马元江获救和医护接诊，再拉远标出两人的后续去向。",
      spoken:[
        words("虞锦华出来以后，营救还没结束。队员给马元江送去葡萄糖水。五月二十日凌晨，他们把他从废墟中救出来。距地震已经将近一百七十九个小时。旁边的临时诊所马上接手，后来把他转送到重庆新桥医院。","resolution"),
        words("虞锦华后来在成都住院。她在病房接受采访，谈到的是以后怎么生活、怎样重新照料自己。新华社统计，从同一座办公楼废墟中一共救出了九个人。"),
      ],
      actions:[
        label(["yingxiu"]),
        focus("office","yingxiu-ma-fluids","water","马元江还在里面 · 救援继续","队员向废墟下送去葡萄糖水",at("队员给马元江送去葡萄糖水",3750),"civilian"),
        focus("office","yingxiu-ma-rescued-179-hours","person","5月20日凌晨 · 马元江获救","距地震发生已近179小时",at("把他从废墟中救出来",9600),"civilian"),
        focus("yingxiu","yingxiu-clinic-handoff","medical","映秀临时诊所接诊","伤员在现场得到处置，再安排外地治疗",at("旁边的临时诊所马上接手",15800),"civilian"),
        steer("把镜头拉远，对照映秀、成都与重庆的治疗去向。",[105.08,30.31,1.01],at("转送到重庆新桥医院",20400)),
        named(["xinqiao"],at("转送到重庆新桥医院",20400)),
        movement(["yingxiu","xinqiao"],"envoy","马元江转入重庆新桥医院",at("转送到重庆新桥医院",20400),
          {traveler:"medical",travelMs:4000}),
        named(["chengdu"],at("虞锦华后来在成都住院",24500)),
        focus("chengdu","yingxiu-yu-recovery-in-chengdu","medical","虞锦华 · 后来在成都住院","病房访谈记下了她想重新照料自己的愿望",at("虞锦华后来在成都住院",24500),"civilian"),
        focus("office","yingxiu-nine-office-survivors","person","同一座办公楼 · 九人获救","新华社5月21日统计，范围限于这处办公楼废墟",at("一共救出了九个人",35300),"civilian"),
      ],
      people:[yu,ma],sources:[onSite,rescue,chongqing,yuAccount],
    }),
    frame({
      phase:"aftermath",heading:"一边接着救人，一边纪念没能回来的人",
      when:"2008年5月及以后 · 悼念与复课",area:"映秀镇 · 漩口中学遗址",
      bounds:basin,view:[103.68,31.081,1.25],mapPlaces:[primarySite,memorial],
      lead:"回到映秀。小学的板房复课和漩口中学保留下来的遗址，分别留下了灾后继续生活和纪念的一面。",
      spoken:[
        words("马元江获救时，正值全国哀悼日。五月十九日至二十一日，人们一起悼念在地震中遇难的人。救出一个人的消息传来时，还有许多家庭在等待亲人的消息。","memory"),
        words("那年八月，映秀小学在板房里重新开课。今天到映秀，漩口中学的部分校舍还保留着震后的样子。再把地图拉远，下一程从映秀去吉林长春。我们要去看看，地质宫里的一位老师和他的学生，怎样从地下的变化读懂一片土地。"),
      ],
      actions:[
        label(["yingxiu"]),
        focus("yingxiu","yingxiu-national-mourning","stele","5月19—21日 · 全国哀悼日","营救持续进行，遇难者也被共同悼念",at("五月十九日至二十一日",4800)),
        focus("primary","yingxiu-school-reopens","book","2008年8月 · 映秀小学在板房复课","师生重新回到课堂",at("在板房里重新开课",12800),"civilian"),
        named(["relic"],at("漩口中学的部分校舍",17200)),
        focus("relic","yingxiu-memorial-site","stele","漩口中学遗址","留下部分震后校舍，供纪念",at("还保留着震后的样子",18700)),
        steer("从映秀镇区拉远，下一段向东北转到吉林长春。",[103.72,31.02,1.015],at("下一程从映秀去吉林长春",24000)),
      ],
      people:[tan],sources:[mourning,reopening,relic],
      related:[{id:"emotion-folk-zhang-guimei",label:"前一程 · 张桂梅和华坪女高"},{id:"emotion-v4-tangshan-earthquake",label:"同题 · 唐山地震与互救"},{id:"emotion-exp-huang-danian",label:"下一程 · 黄大年回到地质宫"}],
    }),
  ];
}
