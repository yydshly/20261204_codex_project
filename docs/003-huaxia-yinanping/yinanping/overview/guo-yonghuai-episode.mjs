import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";
import {qiaopiAtlas} from "./qiaopi-atlas.mjs";

export const guoYonghuaiId="emotion-modern-guo-yonghuai";
export const guoYonghuaiTitle="同一个公文包";

const pzhHistory=["《人民日报海外版》· 攀枝花和攀钢","https://paper.people.com.cn/rmrbhwb/html/2021-01/04/content_2027073.htm"];
const bio=["中国科学院力学研究所 · 郭永怀生平","https://imech.cas.cn/people/na/202302/t20230227_6684134.html"];
const recollection=["中国科学院转载《中国青年报》·《永怀归来》","https://www.cas.cn/xzfc/202409/t20240923_5033431.shtml"];
const self=["郭永怀《我为什么回到祖国》· 乘船、经香港和深圳入境","https://imech.cas.cn/zt/201310_01_gyh/201310_01_gyh_gspd/201310_01_gyh_gspd_gsyz/201311/t20131115_4894.html"];
const work=["中国科学院力学所 ·《郭永怀先生在力学所的尘封往事》","https://www.cas.cn/zt/sszt/kxct40yzpz/zw/1st/201810/t20181025_4667578.shtml"];
const letter=["新华社 · 郭永怀、李佩写给张劲夫的信与郭芹家书","https://www.cas.cn/cm/202606/t20260602_5111484.shtml"];
const crash=["中国科学院力学所 · 同行追记《永远的怀念》","https://imech.cas.cn/zt/201310_01_gyh/201310_01_gyh_sqmh/201310_01_gyh_sqmh_zywz/201311/t20131114_4903.html"];
const flight=["《人民日报》· 12月4日晚到兰州机场、次日凌晨遇难","https://cnitech.cas.cn/culture/topic/party100/mcgq/202112/t20211203_6287144.html"];
const liPei=["中国科学技术大学 · 李佩授课、捐赠与合葬记录","https://news.ustc.edu.cn/info/1055/54954.htm"];
const fund=["中国科学技术大学教育基金会 · 郭永怀奖学金、李佩奖教金","https://ef.ustc.edu.cn/info/1103/2026.htm"];
const atlas=["Natural Earth · 1:110m 陆地底图","https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/"];
const tangshanArchive=["国家档案局 · 唐山抗震救灾和恢复重建档案","https://www.saac.gov.cn/mowcn/cn/6sbs/202512/89f13fe3328343b1a0bc75ee42c1d5ca.shtml"];

const places={
  panzhihua:place("攀枝花 · 上一篇",[101.719,26.582],pzhHistory,"沿用上一篇攀枝花建设区域。连线表示导览转场。","left"),
  beijing:place("北京 · 归国后的工作地",[116.39,39.93],bio,"以北京市区定位，力学所另在中关村一带标出。","right"),
  rongcheng:place("山东荣成 · 郭永怀故乡",[122.487,37.165],bio,"以今荣成城区标示故乡。","right"),
  pasadena:place("加州帕萨迪纳 · 加州理工学院",[-118.125,34.137],bio,"以校区一带表示求学地点。","left"),
  ithaca:place("纽约州伊萨卡 · 康奈尔大学",[-76.48,42.449],self,"以校区所在的伊萨卡表示任教地点。","left"),
  westcoast:place("美国西岸 · 乘船来向",[-124.6,38.4],self,"用美国西岸近海位置表示西渡方向。未确认出发港口、船名与具体海路。","left"),
  hongkong:place("香港 · 经此转车",[114.169,22.285],self,"自述提到九龙车站。点位取九龙沿岸一带。","left"),
  shenzhen:place("深圳 · 接待与入境",[114.115,22.542],self,"按自述标入境的城市。没有复原当年车站。","right"),
  institute:place("中关村 · 中国科学院力学研究所",[116.319,39.989],bio,"标今力学所在中关村一带的地理位置。公开报道将三人骨灰的安放地记在主楼前。","left"),
  hefei:place("合肥 · 中国科大",[117.266,31.839],liPei,"用校区一带标科大后来迁到的城市。","left"),
  lanzhou:place("兰州 · 返京航程起点",[103.835,36.061],flight,"只标市区说明从兰州出发，未定位1968年的机场。","left"),
  nearBeijing:place("北京近郊 · 失事区域约位",[116.58,40.04],crash,"沿用既有故事点。未定位坠机地点或复原进近航迹。","right"),
  tangshan:place("河北唐山 · 下一篇",[118.206,39.601],tangshanArchive,"以地震遗址纪念公园一带作为导览下一站。","right"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"guo-yonghuai-"+id,bounds,start,compactStart}});
const entry=lens("entry",[95.5,22.4,130.6,46.5],[111.84,33.63,.98],[112.34,34.1,.86]);
const coastal=lens("coastal",[105,18.4,123.9,45.3],[114.02,31,1],[114.04,30.1,.86]);
const pearl=lens("pearl",[112.65,21.6,115.8,23.55],[114.14,22.51,.97],[114.15,22.65,.85]);
const capital=lens("capital",[114.87,39.1,117.76,41.23],[116.41,40,.94],[116.44,40.19,.83]);
const national=lens("national",[99,29,122.2,45.5],[110.68,37.9,.94],[111.25,38.22,.87]);
const memoryMap=lens("memory",[113.4,29.5,122.2,43],[116.98,36.03,.95],[116.96,36.91,.84]);
const common={
  map:"today",segment:0,mapLayout:"guo-yonghuai",physical_map:true,prioritizeCityLabels:true,
  eraLabel:"当代 · 郭永怀与牟方东",contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-guo-yonghuai.svg?v=1",cellSize:96,columns:4,
    roles:["guo","li","qian","mou","wen","shao","qin"],
    caption:"人物为示意。航程只示方向。事故画面只标区域、时间与在记录中留名的人。"},
};
const pin=(cue,place,label,owner="guo-focus")=>({type:"city-control",cue,place,label,owner});
const panel=(cue,state,place,avoidPlaces)=>({type:"guo-yonghuai-visual",cue,state,place,locate:false,panelHeight:159,avoidPlaces});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:126});
const route=(cue,path,direction,traveler="direction",until)=>({
  ...arrow(cue,path,direction,"guo-travel",traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1,
});
const inset=(cue,from,to,title,options)=>({
  type:"journey-inset",cue,from,to,title,expanded:true,tone:"guo-travel",travelMs:4300,...options,
});
const closeInset=cue=>({type:"journey-inset-close",cue});
const pzh=cue=>pin(cue,"panzhihua","攀枝花 · 上一篇","guo-neutral");
const bj=cue=>pin(cue,"beijing","北京 · 力学研究和教学");
const imech=cue=>pin(cue,"institute","中关村 · 力学研究所");

export function guoYonghuaiEpisode(quote){
  return episode(places,[
    {
      ...common,...entry,phase:"opening",heading:"从攀枝花回看1968年的北京",
      when:"1968年 · 北京与山东荣成",area:"攀枝花 / 北京 / 山东荣成",
      opening:"连线表示导览转场。先看郭永怀的故乡与回国后的工作地。",sites:["panzhihua","beijing","rongcheng"],
      spoken:[
        say("攀枝花的故事说到工人出铁、安家。我们把地图往东北移，把时间拨回一九六八年，先到北京。这里有人在等一份从西北带回来的资料，也在等带资料的人回来。"),
        say("其中一位叫郭永怀，山东荣成人，在北京大学读过书。他后来研究力学，关心飞机飞得很快时，周围的空气会怎样流动。他从国外回北京，也把这门课带进了教室。"),
      ],
      actions:[
        pzh(null),route("把地图往东北移",["panzhihua","beijing"],"向东北 · 攀枝花到北京"),
        bj("先到北京"),
        panel("从西北带回来的资料","pending","beijing",["panzhihua","beijing"]),
        pin("山东荣成人","rongcheng","山东荣成 · 郭永怀故乡","guo-neutral"),
        cast("叫郭永怀","beijing","郭永怀","guo","力学与应用数学"),
        panel("周围的空气会怎样流动","airflow","beijing",["beijing","rongcheng"]),
      ],sources:[pzhHistory,bio,crash],
    },
    {
      ...common,...coastal,phase:"opening",heading:"在美国做航空研究，也在盘算全家回国",
      when:"1945—1956年 · 加州理工与康奈尔",area:"美国帕萨迪纳 / 伊萨卡",insetAtlas:qiaopiAtlas,
      opening:"小图标两个求学与任教地点。线条表示工作地点的先后。",sites:["pasadena","ithaca"],
      spoken:[
        say("先看看他回国以前在哪里。一九四五年，郭永怀在美国加州理工学院拿到博士学位。之后到纽约州伊萨卡的康奈尔大学任教。当地有研究和教学的条件，他和李佩、女儿郭芹也在这里生活。"),
        say("有朋友劝他们留下。郭永怀在自己的文章里说，他想回国和大家一起建设。李佩后来回忆，为免回国途中添麻烦，他烧掉了一部分研究文章和讲义手稿。"),
      ],
      actions:[
        inset("加州理工学院","pasadena","ithaca","在美国求学 · 加州理工学院",{
          connect:false,labels:[{place:"pasadena",name:"加州理工",dx:-7,dy:15,anchor:"end"}],
        }),
        inset("康奈尔大学任教","pasadena","ithaca","任教地点 · 从加州到纽约州",{
          traveler:"direction",person:{name:"郭永怀",place:"ithaca",role:"guo"},
          labels:[{place:"pasadena",name:"加州理工",dx:-3,dy:15,anchor:"end"},{place:"ithaca",name:"康奈尔",dx:-3,dy:15,anchor:"end"}],
          caption:"地点先后示意 · Natural Earth",
        }),
        closeInset("烧掉了一部分"),
        panel("烧掉了一部分","manuscript","beijing",[]),
      ],sources:[bio,work,self,recollection,atlas,letter],
    },
    {
      ...common,...pearl,phase:"action",heading:"沿太平洋往西，香港下船，深圳入境",
      when:"1956年 · 郭永怀一家归国",area:"美国西岸 / 香港九龙 / 深圳",insetAtlas:qiaopiAtlas,
      opening:"海路按郭永怀自述主节点示意。港口和上岸后行程未精确复原。",sites:["westcoast","hongkong","shenzhen"],
      spoken:[
        say("一九五六年，他们一家离开伊萨卡，到美国西岸候船，往西渡过太平洋。郭永怀回忆，海上走了三个星期。到香港九龙后，一家人转车，在深圳见到前来接待的科学院同事，后来到了北京。"),
      ],
      actions:[
        inset("往西渡过太平洋","westcoast","hongkong","1956年 · 向西渡过太平洋",{
          traveler:"transport",points:["westcoast",[205,35],[168,31],"hongkong"],
          labels:[{place:"westcoast",name:"美国西岸",dx:3,dy:16,anchor:"end"},{place:"hongkong",name:"香港",dx:5,dy:15,anchor:"start"}],
          caption:"来向示意 · 启航港口不详",
        }),
        closeInset("到香港九龙后"),
        pin("到香港九龙后","hongkong","香港九龙 · 下船后转车","guo-neutral"),
        route("一家人转车",["hongkong","shenzhen"],"向北 · 从香港到深圳"),
        pin("在深圳见到","shenzhen","深圳 · 入境"),
        cast("科学院同事","shenzhen","郭永怀","guo","与李佩、郭芹一同归国"),
      ],sources:[self,bio,atlas],
    },
    {
      ...common,...capital,phase:"action",heading:"到中关村办研究所，也给学生讲力学",
      when:"1956年以后 · 中国科学院力学所与中国科大",area:"北京中关村",sites:["institute"],
      opening:"中关村标科研机构所在区域。黑板用来说明教师怎样带学生。",
      spoken:[
        say("新成立的力学研究所，是郭永怀回国后工作的第一站。钱学森写信请他来，他到中关村和同事一起办研究所，后来又在中国科大筹办化学物理系。"),
        say("学生温功碧后来记得，他去郭永怀的办公室提问，老师会走到门边的小黑板前，一边画，一边答。李佩也到中国科大教外语。两个人从美国带回来的本事，在北京有了各自的课堂。"),
      ],
      actions:[
        imech("力学研究所"),
        cast("钱学森写信","institute","钱学森","qian","邀请郭永怀来力学所","学生温功碧"),
        panel("一起办研究所","institute","institute",["institute"]),
        panel("筹办化学物理系","classroom","institute",["institute"]),
        cast("学生温功碧","institute","温功碧","wen","回忆向老师提问","李佩也到"),
        panel("门边的小黑板","blackboard","institute",["institute"]),
        cast("李佩也到","institute","李佩","li","中国科大外语教师"),
        panel("到中国科大教外语","language","institute",["institute"]),
      ],sources:[bio,work,liPei,recollection],
    },
    {
      ...common,...capital,phase:"action",heading:"一封给科学院的信，一封给女儿的信",
      when:"1965年起 · 在北京与西北之间",area:"北京 / 西北工作地未精确定位",sites:["institute"],
      opening:"捐款信按公开信件展示原声。写给郭芹的家书用物件示意。",
      spoken:[
        say("郭永怀后来在北京和西北之间往来，承担保密科研工作。一九六五年，他和李佩写信给中科院副院长张劲夫，把在国外留下的积蓄和几年前买的公债交给国家。"),
        ...(quote?.text?[say(quote.text,"quote")]:[]),
        say("另一封信写给女儿郭芹。他在信里说，看到一双翻皮棉鞋，想替她买，又不知道尺寸，请她画个脚样寄来。那是这位父亲留给女儿的最后一封信。"),
      ],
      actions:[
        imech(null),cast("和李佩写信","institute","李佩","li","与郭永怀联名致信","女儿郭芹"),
        panel("写信给中科院副院长","donation","institute",["institute"]),
        ...(quote?.text?[original(quote,"另一封信")]:[]),
        cast("女儿郭芹","institute","郭芹","qin","家书收信人"),
        panel("一双翻皮棉鞋","shoes","institute",["institute"]),
      ],sources:[work,letter,flight],
    },
    {
      ...common,...national,phase:"action",heading:"从兰州起飞，两个人都在这班飞机上",
      when:"1968年12月4日晚 · 从兰州返京",area:"兰州 / 北京",
      opening:"按报道标兰州和北京两端。线条是返京方向，未还原机场或航迹。",sites:["lanzhou","nearBeijing"],
      spoken:[
        say("一九六八年十二月四日晚，从西北工作地赶来的郭永怀到了兰州。他要回北京汇报工作，准备参加第二天早上的会。与他同行的是警卫员牟方东。"),
        say("两个人上了同一架飞机。飞机从兰州向东飞往北京。郭永怀带着一只公文包，里面装着这次带回去的科研资料。"),
      ],
      actions:[
        pin("到了兰州","lanzhou","兰州 · 返京航程起点","guo-neutral"),
        cast("郭永怀到了兰州","lanzhou","郭永怀","guo","返京汇报工作"),
        cast("警卫员牟方东","lanzhou","牟方东","mou","与郭永怀同机返京"),
        panel("警卫员牟方东","companions","lanzhou",["lanzhou","nearBeijing"]),
        route("从兰州向东",["lanzhou","nearBeijing"],"向东 · 兰州到北京","plane"),
        pin("飞往北京","nearBeijing","北京方向 · 近郊约位","guo-neutral"),
        panel("一只公文包","boarding","lanzhou",["lanzhou","nearBeijing"]),
      ],sources:[flight,crash],
    },
    {
      ...common,...capital,phase:"resolution",heading:"两个人没有回来，清理人员找到了公文包",
      when:"1968年12月5日凌晨 · 北京近郊",area:"北京近郊 / 中关村",
      opening:"依据事后的现场发现。图中只标北京近郊约域，公文包及纸页为示意。",sites:["nearBeijing","institute"],
      spoken:[
        say("十二月五日凌晨，飞机在北京近郊失事。郭永怀和牟方东都遇难了。原本到机场接人的司机邵春贵后来回忆，他在现场认出了郭永怀。","resolution"),
        say("据力学所同事后来写的文章，清理现场的人从两人之间发现了公文包，包里的资料保存下来。出事那一刻，两人各自做了什么，现有记载没有留下直接见证。","resolution"),
      ],
      actions:[
        pin("北京近郊失事","nearBeijing","北京近郊 · 失事区域约位","guo-neutral"),
        panel("北京近郊失事","date","nearBeijing",["nearBeijing","institute"]),
        panel("牟方东都遇难了","names","nearBeijing",["nearBeijing","institute"]),
        cast("司机邵春贵","nearBeijing","邵春贵","shao","到机场接人"),
        panel("从两人之间发现了公文包","case","nearBeijing",["nearBeijing","institute"]),
        panel("包里的资料保存下来","papers","nearBeijing",["nearBeijing","institute"]),
        panel("现有记载没有留下直接见证","record","nearBeijing",["nearBeijing","institute"]),
      ],
      sources:[crash,recollection,flight],
    },
    {
      ...common,...memoryMap,phase:"aftermath",heading:"把遗物交给研究所，把钱留给学生",
      when:"2007年以后 · 北京与合肥",area:"北京力学所 / 合肥中国科大",
      opening:"连线表示后来捐赠所联系的两地。展柜中的物件为示意。",sites:["institute","hefei","tangshan"],
      spoken:[
        say("后来，李佩把熏黑的眼镜片和手表捐给了力学所。她也把积蓄分捐给力学所和迁到合肥的中国科大。学校后来继续给学生发郭永怀奖学金，也设立了李佩奖教金。","memory"),
        say("今天，中关村力学所的郭永怀塑像下面，安放着郭永怀、牟方东和李佩的骨灰。那只公文包把两个人的名字留在同一段记载里。再从北京往东，下一站是唐山，那里也有地方让人记住失去的姓名。","memory"),
      ],
      actions:[
        imech(null),cast("李佩把","institute","李佩","li","将郭永怀遗物交给力学所","今天，中关村"),
        panel("熏黑的眼镜片和手表","relics","institute",["institute","hefei"]),
        route("迁到合肥",["institute","hefei"],"向南 · 北京与合肥"),
        pin("迁到合肥","hefei","合肥 · 中国科大","guo-neutral"),
        panel("郭永怀奖学金","scholarship","hefei",["institute","hefei"]),
        panel("塑像下面","memorial","institute",["institute","hefei","tangshan"]),
        route("再从北京往东",["institute","tangshan"],"向东到唐山 · 导览转场"),
        pin("下一站是唐山","tangshan","唐山 · 下一篇","guo-neutral"),
        panel("记住失去的姓名","next","tangshan",["institute","hefei","tangshan"]),
      ],relatedStories:[link("emotion-v4-tangshan-earthquake","唐山地震")],
      sources:[work,liPei,fund,recollection,tangshanArchive],
    },
  ]);
}
