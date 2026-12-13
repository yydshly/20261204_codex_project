import {arrow, character, episode, link, original, place, say} from "./pre-qin-episode-tools.mjs";

export const ruralTeacherId = "emotion-sent-rural-teacher";
export const ruralTeacherTitle = "支月英和山里的课堂 · 泥洋到白洋";

const museum = ["中国国家博物馆 · 照排科研实物入藏", "https://www.chnmuseum.cn/zx/gbxw/202001/t20200116_189457.shtml"];
const interview = ["澎湃新闻 · 支月英回忆进山、教书和家访", "https://www.thepaper.cn/newsDetail_forward_14441566"];
const people = ["《人民日报》· 班车到观下、两处校点和胡祖涛", "https://paper.people.com.cn/rmrbwap/html/2021-12/03/nw.D110000renmrb_20211203_2-07.htm"];
const classroom = ["央视网 · 泥洋的课堂、挑课本和白洋邀约", "https://news.cctv.cn/special/thx/2016/373/"];
const students = ["《江西日报》· 小强、小红和白洋校舍", "https://epaper.jxxw.com.cn/resfile/2020-10-19/05/05.pdf#page=1"];
const families = ["共产党员网转载《人民日报》· 李霞代课与白洋联名信", "https://www.12371.cn/2014/10/15/ARTI1413349456065521.shtml"];
const address = ["区划地名网 · 奉新县澡下镇辖观下、泥洋等村", "https://www.xzqh.org/html/show/jx/10925.html"];
const townCenter = ["澡下镇地名坐标 · 乡镇级定位", "https://www.abcdtools.com/city-to-latlong/11763442"];
const villageGroup = ["教育部 · 白洋教学点在澡下镇泥洋村白洋组", "https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/jyzt_2016nztzl/2016_zt15/16zt15_jsyrkm/201609/t20160902_277469.html"];
const voice = ["教育部 · 支月英2016年乡村教师队伍建设推进会发言", "https://www.moe.gov.cn/jyb_xwfb/s6319/zb_2016n/2016_zb04/16zb04_dxfy/201609/t20160906_277898.html"];
const closed = ["教育部转载《人民日报》· 泥洋小学撤销与白洋家长邀约", "https://www.moe.gov.cn/jyb_xwfb/xw_zt/moe_357/jyzt_2020n/2020_zt11/redian/202011/t20201106_498541.html"];
const mail = ["中国邮政 · 王顺友在木里走马班邮路", "https://www.chinapost.com.cn/cn/report/2105/14822-1.htm"];

const places = {
  beijing: place("北京 · 上一篇的国博", [116.401,39.905], museum, "沿用上篇的国博馆址，连线为导览转场。", "right"),
  zaoxia: place("奉新县澡下镇 · 两处学校所在乡镇", [115.2571,28.8013], townCenter, "主图只定位到乡镇。观下、泥洋小学和白洋教学点的相对关系见山路示意，校址和当年道路未作确址。", "right"),
  county: place("奉新县城一带", [115.400,28.688], address, "沿用导览的奉新县城约位。", "left"),
  muli: place("四川凉山 · 木里县（下一篇）", [101.28,27.928], mail, "沿用导览的县域约位，邮路各站留待下一篇。", "left"),
};

const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"rural-teacher-"+id,bounds,start,compactStart},
});
const south = lens("south",[109.4,26.35,122.2,41.85],[116.0,34.3,.98],[116.0,34.2,.84]);
const countyLens = lens("county",[114.73,28.48,115.65,29.06],[115.28,28.76,1.02],[115.29,28.78,.85]);
const west = lens("west",[98.6,23.6,118.3,33.3],[108.0,28.3,.99],[108.0,28.38,.84]);

const common = {
  map:"today", segment:0, physical_map:true, prioritizeCityLabels:true, mapLayout:"rural-teacher",
  eraLabel:"当代 · 山区课堂", contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-rural-teacher.svg?v=1",cellSize:96,columns:3,
    roles:["zhi","qiang","hong","li","hu"],caption:"人物为角色示意。学校、家访和山路按公开记录画成示意图。"},
};
const pin = (cue,place,label,owner="rural-school") => ({type:"city-control",cue,place,label,owner});
const panel = (cue,state,place="zaoxia",avoidPlaces=[place]) =>
  ({type:"rural-teacher-visual",cue,state,place,avoidPlaces,locate:false,panelHeight:164});
const cast = (cue,name,role,detail,until) =>
  ({...character(cue,"zaoxia",name,role,detail,until),slot:role,compact:true,cardWidth:126});
const route = (cue,path,direction,tone="rural-road") =>
  ({...arrow(cue,path,direction,tone,"direction"),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1});
const school = cue => pin(cue,"zaoxia","澡下镇 · 两处校点所在乡镇");
const sketch = "山路图按报道所记的站点顺序绘制，无比例尺。主图标乡镇范围，不落校舍或住家门点。";

export function ruralTeacherEpisode(quote) {
  return episode(places,[
    {
      ...common,...south,phase:"opening",heading:"离开北京的印刷间，往南到奉新山区",
      when:"1980年 · 江西奉新",area:"北京 / 江西奉新",sites:["beijing","zaoxia"],
      opening:"从陈堃銶篇末的馆藏转到江西。箭头表示导览转场。",
      spoken:[
        say("上一站在北京，我们看到计算机排出来的报纸样张。现在把地图往南移，到江西奉新。这里的山村每到开学，也要想办法把印出来的课本送上山。"),
        say("一九八〇年，从小就想教书的支月英听说澡下乡的泥洋缺老师。她是江西进贤人，刚十九岁。母亲担心她在山里吃苦，她还是报考去了泥洋小学。"),
      ],
      actions:[
        pin(null,"beijing","北京 · 国博馆藏","rural-neutral"),
        panel("计算机排出来的报纸样张","handoff","beijing",["beijing","zaoxia"]),
        route("把地图往南移",["beijing","zaoxia"],"向南到江西奉新 · 导览转场"),
        school("到江西奉新"),
        panel("把印出来的课本送上山","textbooks"),
        cast("支月英听说","支月英","zhi","十九岁，报考村小教师"),
        panel("她还是报考去了泥洋小学","appointment"),
      ],sources:[museum,interview,people,address,townCenter],
    },
    {
      ...common,...countyLens,phase:"opening",heading:"过了观下，班车开不到泥洋",
      when:"1980年 · 泥洋初到",area:"奉新县城 / 澡下山区",sites:["county","zaoxia"],
      opening:sketch,
      spoken:[
        say("先看这条山路。班车只到观下村，离泥洋小学还有二十里。报纸写过她搭拖拉机进山，她在大会发言里记的是下车后走了两个多小时。两份回忆都说，班车到不了泥洋。"),
        say("教室原是一间石头房。到山里的老师来了又走，乡亲们还不知道她会待多久。支月英也一度想过离开。后来她和当地老师一起带班，看见孩子们想学，决定留下来。"),
      ],
      actions:[
        school(null),pin(null,"county","奉新县城一带","rural-neutral"),
        panel("班车只到观下村","bus"),
        panel("搭拖拉机进山","ascent"),
        panel("下车后走了两个多小时","walk"),
        panel("教室原是一间石头房","stone"),
        cast("支月英也一度想过离开","支月英","zhi","与当地老师一起带班"),
        panel("决定留下来","stay"),
      ],sources:[people,voice,interview,address],
    },
    {
      ...common,...countyLens,phase:"action",heading:"挑课本、糊窗户、点灯备课",
      when:"泥洋任教期间",area:"泥洋小学 · 澡下镇",sites:["zaoxia"],
      opening:"课桌、门窗、书担和油灯是按报道绘制的场面示意。",
      spoken:[
        say("冬天风从窗里灌进教室，支月英用薄膜和钉子补窗。每到开学，课本和教具还得靠老师们肩挑手提，沿山路运上来。"),
        say("白天她教语文和数学，也教孩子们唱歌、画画。山风吹倒电线杆时，夜里没有电，她给小碗倒上煤油，用布条做灯芯，好接着备课。"),
      ],
      actions:[
        school(null),panel("用薄膜和钉子补窗","window"),
        panel("沿山路运上来","carry"),
        panel("教语文和数学","lesson"),
        panel("唱歌、画画","arts"),
        panel("用布条做灯芯","lamp"),
      ],sources:[people,classroom,interview],
    },
    {
      ...common,...countyLens,phase:"action",heading:"有的孩子到了年纪，还没走进教室",
      when:"泥洋任教期间 · 家访",area:"泥洋村一带",sites:["zaoxia"],
      opening:"采用《江西日报》记述的学生称呼。家访场面只示走访和劝学，家门位置不详。",
      spoken:[
        say("教室里还有空座。支月英上门问，才知道有的家里交不起学费，有的家长觉得女孩不用念书。《江西日报》记下了两个孩子，一位叫小强，一位叫小红。"),
        say("小强的家人靠打零工过活，爷爷又病了。支月英去家里劝学，拿出钱帮忙。小红家住在更深的山里，她白天上完课，夜里打着手电去走访。"),
        say("小红十岁进了一年级，后来成了泥洋村第一个读本科的学生。小强也考上了大学，毕业后进了一家企业。"),
      ],
      actions:[
        school(null),panel("教室里还有空座","seat"),
        cast("叫小强","小强","qiang","泥洋学生 · 《江西日报》报道用名","小红家住"),
        panel("拿出钱帮忙","help"),
        cast("小红家住","小红","hong","泥洋学生 · 《江西日报》报道用名"),
        panel("夜里打着手电去走访","visit"),
        panel("小红十岁进了一年级","enroll"),
        panel("小强也考上了大学","after"),
      ],sources:[students,interview],
    },
    {
      ...common,...countyLens,phase:"resolution",heading:"本可下山，一封联名信把她请到白洋",
      when:"2012年 · 从泥洋到白洋",area:"澡下中心小学 / 泥洋小学 / 白洋教学点",sites:["zaoxia"],
      opening:sketch,
      spoken:[
        say("到了二〇一二年，泥洋小学撤销。支月英一只眼睛已很不好，原本要调到镇里的中心小学。就在这时，离泥洋村十多里的白洋送来一封联名信。写信的家长里，还有支月英从前教过的学生。","resolution"),
        say("他们想请她去教自己的孩子。白洋也在澡下镇，从泥洋还要往山里走。支月英接下了邀请，去了白洋教学点。","resolution"),
      ],
      actions:[
        school(null),panel("要调到镇里的中心小学","option"),
        panel("白洋送来一封联名信","letter"),
        panel("还有支月英从前教过的学生","families"),
        cast("支月英接下了邀请","支月英","zhi","2012年转到白洋教学点"),
        panel("去了白洋教学点","baiyang"),
      ],sources:[closed,voice,people,families,villageGroup,students],
    },
    {
      ...common,...countyLens,phase:"action",heading:"一位老师照看三个年级，家长也来搭手",
      when:"白洋任教初期 · 2014年公开报道",area:"白洋教学点 · 泥洋村白洋组",sites:["zaoxia"],
      opening:"三个年级的课桌与课件切换为示意。李霞代课出自采访记录。",
      spoken:[
        say("白洋的教室里有三个年级，有时只靠她一个老师。嗓子累得讲不动时，她就给孩子们放课件光盘。家长不在家，她有时也把学生留下来吃饭。"),
        say("二年级有个学生叫刘毅恒。他爸爸小时候也听过支月英的课。他的妈妈李霞主动来当代课老师，帮着把白洋的课接下去。"),
      ],
      actions:[
        school(null),cast("有三个年级","支月英","zhi","白洋教学点教师","妈妈李霞"),
        panel("有三个年级","groups"),
        panel("放课件光盘","disc"),
        panel("把学生留下来吃饭","lunch"),
        panel("学生叫刘毅恒","student"),
        cast("妈妈李霞","李霞","li","学生家长，白洋代课教师"),
        panel("主动来当代课老师","substitute"),
      ],sources:[families,people,villageGroup],
    },
    {
      ...common,...countyLens,phase:"aftermath",heading:"新教室建起来，家访也多了一位老师",
      when:"白洋改建以后",area:"白洋教学点 · 澡下镇",sites:["zaoxia"],
      opening:"按报道展示改建前后的差别，以及支月英带胡祖涛去家访。未绘制采访对象的家庭地址。",
      spoken:[
        say("支月英找过当地政府和教育部门，希望改建白洋教学点。工程开了工，她下课后也去搬砖运料。后来有了新教学楼和操场，家长看见孩子可以在操场上跑起来了。","memory"),
        say("二〇二一年，《人民日报》还记下了一位年轻老师，叫胡祖涛。支月英去家访时带上他。从前家长写信请老师进山，现在又有人跟着她去敲乡亲的门。","memory"),
      ],
      actions:[
        school(null),panel("希望改建白洋教学点","old-class"),
        panel("下课后也去搬砖运料","build"),
        panel("有了新教学楼和操场","new-class"),
        cast("叫胡祖涛","胡祖涛","hu","《人民日报》报道的白洋青年教师"),
        panel("去家访时带上他","follow"),
      ],sources:[students,people,interview],
    },
    {
      ...common,...west,phase:"aftermath",heading:"走山路的人，下一位去给乡亲送信",
      when:"回望2016年 · 再去四川木里",area:"江西奉新 / 四川凉山木里",sites:["zaoxia","muli"],
      opening:"箭头表示篇间转场。木里的投递站点在下一篇展开。",
      spoken:[
        say("二〇一六年，支月英在全国乡村教师队伍建设推进会上，说起自己和孩子们的这些年。","memory"),
        say(quote.text,"quote"),
        say("在奉新，有人沿着山路把课本带到学校。下一站往西，到四川凉山的木里，看看王顺友怎样沿另一条山路，把信送到乡亲手里。","memory"),
      ],
      actions:[
        school(null),panel("说起自己和孩子们的这些年","memory"),
        original(quote,"下一站往西"),
        route("下一站往西",["zaoxia","muli"],"向西到四川木里 · 导览转场","rural-post"),
        pin("凉山的木里","muli","四川木里 · 下一篇","rural-neutral"),
        panel("把信送到乡亲手里","next","muli",["zaoxia","muli"]),
      ],
      sources:[voice,people,mail],
      relatedStories:[link("emotion-folk-wang-shunyou","王顺友和马班邮路")],
    },
  ]);
}
