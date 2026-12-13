import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const sunZhigangId="emotion-modern-sun-zhigang-2003";
export const sunZhigangTitle="孙志刚 · 从广州街头到一份新办法";

const previous=["《杭州日报》· 杭州安贤园纪念王伟", "https://mdaily.hangzhou.com.cn/hzrb/2025/04/01/article_detail_1_20250401A082.html"];
const report=["陈峰、王雷《被收容者孙志刚之死》·《南方都市报》2003年4月25日", "https://news.sina.com.cn/c/2003-04-25/104099767s.shtml"];
const district=["《广州市天河区志》· 2003年孙志刚案", "https://www.thnet.gov.cn/thxxw/thnjj/201706/522b495e267347d497f37a97f8a54818/files/08c0c3cafcf44192b888c73eb1a21ecf.pdf#page=178"];
const transfers=["《深圳商报》2003年5月14日 · 调查公布的转送环节", "https://news.sina.com.cn/s/2003-05-14/10011056431.html"];
const jiangcun=["广州市规划和自然资源局 · 白云区江高镇江村院区", "https://ghzyj.gz.gov.cn/zwgk/ztzl/zdlyxxgkzl/tdcr5/content/post_6919307.html"];
const reporters=["王雷《我与“孙志刚”的2003》· 采访经过与家属回忆", "https://news.sina.com.cn/c/2003-12-22/14192438967.shtml"];
const trial=["央视与新华社2003年6月9日 · 两类案件一审与判决依据", "https://news.cctv.cn/news/china/20030609/101468.shtml"];
const appeal=["新华社2003年6月27日电 · 故意伤害案及渎职案相关上诉终审", "https://news.sina.com.cn/c/2003-06-28/0906283735s.shtml"];
const oldRules=["1982年《城市流浪乞讨人员收容遣送办法》", "https://www.beijing.gov.cn/zhengce/zfwj/zfwj/szfwj/201905/t20190523_70608.html"];
const review=["《环球人物》· 三位法学博士递交审查建议", "https://paper.people.com.cn/hqrw/html/2008-12/16/content_208382.htm"];
const decree=["国务院令第381号 · 2003年《城市生活无着的流浪乞讨人员救助管理办法》", "https://www.shanghai.gov.cn/nw10539/20200813/0001-10539_714.html"];
const following=["新华社 · 张桂梅与华坪女子高级中学", "https://cpc.people.com.cn/n1/2020/1210/c434908-31962446.html"];

const places={
  hangzhou:place("杭州 · 上一站",[120.160,30.250],previous,"沿用王伟篇末的城市定位；虚线只作导览转场。","right"),
  wuhan:place("武汉 · 学艺术设计",[114.305,30.593],report,"标武汉市区。本文不标校区或住所。","above"),
  shenzhen:place("深圳 · 曾工作",[114.057,22.543],report,"标深圳市区，早期工作地点未细标。","right"),
  guangzhou:place("广州 · 来工作",[113.28,23.10],report,"标广州市区，服装公司旧址未定位。","left"),
  huangcun:place("天河黄村 · 派出所一带",[113.404,23.128],district,"黄村街道约位，不标为2003年派出所建筑确址。","right"),
  jiangcun:place("白云江村 · 救治站一带",[113.225,23.274],jiangcun,"按江村院区所在区域标位，不定位当时病房。","left"),
  huanggang:place("湖北黄冈 · 家人赶来",[114.872,30.453],report,"按黄冈市区提示家乡区域，不标家人住所、起点或乘车路线。","right"),
  beijing:place("北京 · 国务院",[116.397,39.91],decree,"标北京城区，提示发布机构所在城市。","left"),
  huaping:place("云南华坪 · 下一篇",[101.265,26.629],following,"华坪县域的导览定位，虚线只表示篇章转场。","right"),
};
const common={
  map:"today",segment:0,physical_map:true,prioritizeCityLabels:true,mapLayout:"sun-zhigang",
  eraLabel:"当代 · 2003年的广州",contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-sun-zhigang.svg?v=1",cellSize:96,columns:3,
    roles:["sun","friend","father","chen","wang"],caption:"人物为角色示意。转送中间机构没有定位；文书画面为摘要。"},
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"sun-zhigang-"+id,bounds,start,compactStart}});
const coast=lens("coast",[107.2,20.1,124.4,34.9],[115.60,26.8,1.02],[115.21,27.30,.86]);
const canton=lens("canton",[112.96,22.94,113.62,23.47],[113.32,23.206,1.03],[113.32,23.225,.88]);
const family=lens("family",[109,20.1,118.9,33.9],[114.01,27.15,1.02],[113.75,27.52,.88]);
const national=lens("national",[104,19.9,124.0,44],[115.98,31.08,.99],[115.53,31.55,.85]);
const west=lens("west",[97.6,19.0,117.9,31.3],[107.43,24.58,1.01],[107.30,25.12,.87]);

const city=["huangcun","jiangcun","guangzhou"];
const pin=(cue,place,label,owner="sun-zhigang-city")=>({type:"city-control",cue,place,label,owner});
const card=(cue,state,place,avoidPlaces=city)=>({type:"sun-zhigang-visual",cue,state,place,avoidPlaces,locate:false,panelHeight:167});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:123});
const route=(cue,path,label,tone="sun-zhigang-guide",until)=>({
  ...arrow(cue,path,label,tone,"direction",until),compact:true,priorityLabel:true,directionOverall:true,
});

export function sunZhigangEpisode(){
  return episode(places,[
    {
      ...common,...coast,phase:"opening",heading:"从杭州转到广州，认一认刚来工作的孙志刚",
      when:"2003年2月 · 从湖北到广东",area:"杭州 / 武汉 / 深圳 / 广州",sites:["hangzhou","guangzhou","wuhan","shenzhen"],
      opening:"杭州到广州的虚线是篇章转场。武汉、深圳、广州只标求学、工作所到城市。",
      spoken:[
        say("上一站在杭州。沿海往西南，到两千零三年的广州。孙志刚是从湖北来的年轻人，他在武汉学艺术设计。"),
        say("离开学校以后，他先在深圳工作。二月二十四日，他到广州一家服装公司上班，做平面设计。来广州还不到一个月，他就在出门的路上被带走了。"),
      ],
      actions:[
        pin(null,"hangzhou","杭州 · 上一站","sun-zhigang-guide"),
        route("沿海往西南",["hangzhou","guangzhou"],"向西南 · 转到广州","sun-zhigang-guide","孙志刚是从湖北来的"),
        pin("两千零三年的广州","guangzhou","广东广州"),
        pin("他在武汉","wuhan","湖北武汉 · 求学","sun-zhigang-person"),
        cast("他在武汉","wuhan","孙志刚","sun","学艺术设计","先在深圳工作"),
        card("他在武汉","study","wuhan",["wuhan","guangzhou","hangzhou"]),
        route("先在深圳工作",["wuhan","shenzhen"],"向南 · 到深圳工作","sun-zhigang-person","二月二十四日"),
        pin("先在深圳工作","shenzhen","广东深圳 · 曾工作"),
        card("先在深圳工作","work","shenzhen",["wuhan","shenzhen","guangzhou"]),
        route("到广州一家服装公司",["shenzhen","guangzhou"],"由深圳往西北 · 到广州上班","sun-zhigang-person"),
        cast("做平面设计","guangzhou","孙志刚","sun","服装公司平面设计"),
        card("做平面设计","company","guangzhou",["wuhan","shenzhen","guangzhou"]),
      ],sources:[previous,report,transfers],
    },
    {
      ...common,...canton,phase:"action",heading:"有工作、有住处，孙志刚为什么被收容",
      when:"2003年3月17日晚 · 黄村街派出所",area:"广州天河黄村",sites:["guangzhou","huangcun"],
      opening:"地图标黄村街道约位。右侧登记与求证画面是据报道和区志整理的摘要。",
      spoken:[
        say("三月十七日晚上，孙志刚在天河区黄村大街被民警带到派出所。他还没办暂住证，出门也没带身份证。派出所按没有有效证件、没有固定住处、没有生活来源的情况，把他列成了所谓的三无人员。"),
        say("可孙志刚有工作，也有住处。朋友带着他的身份证赶来，提出担保，还是没能领走他。后来法院查明，派出所没有作必要的核实，他被错误收容。"),
      ],
      actions:[
        pin(null,"guangzhou","广州城区","sun-zhigang-guide"),
        pin("天河区黄村大街","huangcun","天河黄村 · 派出所一带"),
        cast("被民警带到派出所","huangcun","孙志刚","sun","被带到派出所","朋友带着他的身份证"),
        card("被民警带到派出所","police","huangcun"),
        card("还没办暂住证","papers","huangcun"),
        card("所谓的三无人员","registry","huangcun"),
        card("孙志刚有工作","actual","huangcun"),
        cast("朋友带着他的身份证","huangcun","孙志刚的朋友","friend","拿身份证来担保"),
        card("朋友带着他的身份证","friend","huangcun"),
        card("他被错误收容","error","huangcun"),
      ],sources:[report,district,trial],
    },
    {
      ...common,...canton,phase:"action",heading:"从派出所到救治站，中间经过两处机构",
      when:"2003年3月17—20日 · 从黄村到江村",area:"天河黄村 / 白云江村",sites:["huangcun","jiangcun"],
      opening:"区待遣所和市中转站在交接流程里显示，旧址未定。地图虚线只连接两片区域，表示转送的大致方向。",
      spoken:[
        say("接下来有几次转送。先是天河区公安分局的收容待遣所，再到市民政部门的收容遣送中转站。同事来找，手续没办齐。等公司负责人带着证明赶到，领人又被推到了第二天。"),
        say("十八日晚上，孙志刚说身体不适，被送往白云区江村的收容人员救治站。第二天，朋友打听到他转到了这里，还是没能见到他。三月二十日上午，孙志刚在救治站死亡。"),
      ],
      actions:[
        pin(null,"huangcun","天河黄村 · 转送前"),
        card(null,"chain-origin","huangcun"),
        card("公安分局的收容待遣所","chain-district","huangcun"),
        card("收容遣送中转站","chain-city","huangcun"),
        card("等公司负责人带着证明","employer","huangcun"),
        route("被送往白云区江村",["huangcun","jiangcun"],"由黄村到江村 · 只示转送方向","sun-zhigang-transfer"),
        pin("白云区江村","jiangcun","白云江村 · 救治站一带","sun-zhigang-transfer"),
        card("收容人员救治站","chain-clinic","jiangcun"),
        cast("朋友打听到他转到了这里","jiangcun","孙志刚的朋友","friend","想见孙志刚","三月二十日上午"),
        card("还是没能见到他","visit","jiangcun"),
        card("在救治站死亡","death","jiangcun"),
      ],sources:[report,transfers,jiangcun,trial],
    },
    {
      ...common,...family,phase:"action",heading:"父亲从家乡赶来，要查清死因",
      when:"2003年3—4月 · 家属求证",area:"湖北黄冈 / 广东广州",sites:["huanggang","guangzhou"],
      opening:"家人由黄冈来广州，交通线路未见于这里所用材料。图上只示两地关系。",
      spoken:[
        say("孙志刚的父亲孙六松和弟弟从湖北黄冈赶到广州。救治站起初说是心脏病突发，父亲说他没听说儿子有这个病。家属拿着交接手续、检查记录和死亡证明，到报社反映情况。"),
        say("四月十八日，中山大学的法医鉴定中心出具了尸检鉴定。鉴定指向外伤所致的休克。父亲给记者王雷打电话，告诉他，鉴定已经出来了。"),
      ],
      actions:[
        pin(null,"guangzhou","广东广州","sun-zhigang-city"),
        pin("从湖北黄冈赶到广州","huanggang","湖北黄冈 · 家乡区域","sun-zhigang-person"),
        route("从湖北黄冈赶到广州",["huanggang","guangzhou"],"向南 · 家人到广州（方向示意）","sun-zhigang-person"),
        cast("父亲孙六松","huanggang","孙六松","father","孙志刚的父亲","救治站起初说"),
        cast("父亲说他没听说","guangzhou","孙六松","father","追问儿子死因","父亲给记者王雷"),
        card("救治站起初说","first-explanation","guangzhou",["guangzhou","huanggang"]),
        card("交接手续、检查记录和死亡证明","family-records","guangzhou",["guangzhou","huanggang"]),
        card("鉴定指向外伤所致的休克","forensic","guangzhou",["guangzhou","huanggang"]),
        cast("父亲给记者王雷打电话","guangzhou","王雷","wang","记者 · 接到家属来电"),
        card("父亲给记者王雷打电话","phone","guangzhou",["guangzhou","huanggang"]),
      ],sources:[report,reporters,trial],
    },
    {
      ...common,...canton,phase:"action",heading:"记者查交接记录，报道追问这三天",
      when:"2003年4月25日 · 《南方都市报》刊发调查",area:"广州市区 / 黄村 / 江村",sites:["guangzhou","huangcun","jiangcun"],
      opening:"标广州的采访与报道范围。报纸版面和材料均为摘要；通过出处可读原报道。",
      spoken:[
        say("陈峰和王雷是《南方都市报》的记者。他们核对交接手续、检查记录和鉴定书，又到相关部门采访，想查清孙志刚在哪些地方被交接、每一处留下了什么记录。"),
        say("四月二十五日，报纸刊登了《被收容者孙志刚之死》。报道让读者看到，一个有身份证、有工作也有住处的人，怎么被列为了三无人员。各地媒体随后跟进。"),
      ],
      actions:[
        pin(null,"guangzhou","广州 · 调查与报道","sun-zhigang-archive"),
        cast("陈峰和王雷","guangzhou","陈峰","chen","《南方都市报》记者","他们核对交接手续"),
        cast("他们核对交接手续","guangzhou","王雷","wang","《南方都市报》记者","四月二十五日"),
        card("他们核对交接手续","investigation","guangzhou"),
        pin("到相关部门采访","huangcun","黄村 · 派出所一带"),
        pin("到相关部门采访","jiangcun","江村 · 救治站一带","sun-zhigang-transfer"),
        card("又到相关部门采访","interviews","guangzhou"),
        card("报纸刊登了","newspaper","guangzhou"),
        card("有身份证、有工作也有住处","questions","guangzhou"),
      ],sources:[report,reporters,district],
    },
    {
      ...common,...canton,phase:"resolution",heading:"伤害案与失职案，分别审判",
      when:"2003年6月9日、6月27日 · 广州",area:"广州 · 一审和终审",sites:["guangzhou","jiangcun"],
      opening:"法院认定和量刑分案展示。地图标事发区域及审理城市；不定位法庭建筑。",
      spoken:[
        say("法院查明，孙志刚在救治站遭殴打，伤重死亡。六月九日，广州市中级人民法院对十二名被告人以故意伤害罪作出一审判决。乔燕琴被判死刑，李海婴被判死缓。其他十人分别被判无期徒刑或有期徒刑。","resolution"),
        say("同一天，天河和白云两区法院以玩忽职守罪，对六名涉案工作人员分别判处两年至三年有期徒刑。六月二十七日，故意伤害案以及玩忽职守案的相关上诉被驳回，维持原判。","resolution"),
      ],
      actions:[
        pin(null,"guangzhou","广州 · 两类案件分别审理","sun-zhigang-archive"),
        pin("在救治站遭殴打","jiangcun","白云江村 · 救治站一带","sun-zhigang-transfer"),
        card("在救治站遭殴打","finding","jiangcun"),
        card("对十二名被告人","injury-trial","guangzhou"),
        card("对六名涉案工作人员","duty-trial","guangzhou"),
        card("相关上诉被驳回","appeal","guangzhou"),
      ],sources:[trial,appeal],
    },
    {
      ...common,...national,phase:"aftermath",heading:"从收容遣送到救助，旧办法如何废止",
      when:"2003年5—8月 · 广州与北京",area:"广州 / 北京",sites:["guangzhou","beijing"],
      opening:"回看五月的制度讨论。法院的刑事判决、向全国人大常委会提交的建议和国务院令分别展示。",
      spoken:[
        say("同年五月，三位法学博士以公民身份向全国人大常委会递交建议，请求审查旧的收容遣送办法。六月二十日，国务院公布新的救助管理办法。八月一日，新办法生效，一九八二年的收容遣送办法同时废止。","memory"),
        say("新办法规定，符合条件的流浪乞讨人员可以到救助站求助。站里能提供食宿、帮助联系亲属。受助人要离开，救助站不得限制。换掉的是一套怎样对待求助者的制度。","memory"),
      ],
      actions:[
        pin(null,"guangzhou","广州 · 案件发生","sun-zhigang-city"),
        pin("向全国人大常委会递交建议","beijing","北京 · 审查建议与国务院令","sun-zhigang-archive"),
        card("向全国人大常委会递交建议","review","beijing",["guangzhou","beijing"]),
        card("国务院公布新的救助管理办法","decree","beijing",["guangzhou","beijing"]),
        card("收容遣送办法同时废止","change","beijing",["guangzhou","beijing"]),
        card("站里能提供食宿","support","beijing",["guangzhou","beijing"]),
        card("救助站不得限制","departure","beijing",["guangzhou","beijing"]),
      ],sources:[review,decree,oldRules,trial],
    },
    {
      ...common,...west,phase:"aftermath",heading:"电话里后来也会说起家常",
      when:"后来 · 广州；下一站云南华坪",area:"广东广州 / 云南华坪",sites:["guangzhou","huaping"],
      opening:"依据王雷同年的采访手记收尾。广州到华坪的连线只表示导览向西转场。",
      spoken:[
        say("记者王雷记得，后来孙六松还隔一段时间打电话来。那时电话里也会聊起家常。他叮嘱记者，有了喜事要告诉他，他想再到广州来看他们。","memory"),
        say("接下来，地图往西，转到云南华坪。那里有些女孩为了继续上学，也在等一个愿意给她们留位置的人。","memory"),
      ],
      actions:[
        pin(null,"guangzhou","广州 · 调查之后","sun-zhigang-archive"),
        cast("后来孙六松还隔一段时间","guangzhou","孙六松","father","后来仍和记者通电话","地图往西"),
        card("电话里也会聊起家常","memory","guangzhou",["guangzhou","huaping"]),
        route("地图往西",["guangzhou","huaping"],"向西 · 转到云南华坪"),
        pin("转到云南华坪","huaping","云南华坪 · 下一篇","sun-zhigang-guide"),
        card("转到云南华坪","next","huaping",["guangzhou","huaping"]),
      ],sources:[reporters,following],relatedStories:[link("emotion-folk-zhang-guimei","张桂梅和华坪女高")],
    },
  ]);
}
