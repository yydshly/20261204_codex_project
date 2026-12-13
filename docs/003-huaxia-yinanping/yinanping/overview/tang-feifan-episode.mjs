import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";
import {cityLayers} from "./beijing-city-map.mjs";

export const tangFeifanId="emotion-v3-tang-feifan";
export const tangFeifanTitle="汤飞凡与沙眼病原";

const coast=["台湾文化记忆库 · 1955年大陈军民抵达基隆","https://tcmb.culture.tw/zh-tw/detail?id=753711&indexCode=Culture_Media"];
const whoEye=["世界卫生组织 · 沙眼、角膜损伤与致盲","https://www.who.int/news-room/questions-and-answers/item/trachoma"];
const archive=["中国科学院学部 · 汤飞凡生平、1955年沙眼研究与追赠奖章","https://casad.cas.cn/ysxx2022/ygys/200906/t20090624_1809760.html"];
const tongrenHistory=["陈雁 · 《清末民初北京西医整体的形成与医事之发展》","https://yizhe.dmu.edu.cn/data/article/yxyzx/preview/pdf/2018-6A-22.pdf#page=3"];
const clinicAddress=["北京同仁医院 · 崇文门院区位置资料","https://trhos.91health.net/Sites/Uploaded/File/2025/04/286388145411764899166323969.pdf#page=5"];
const oldInstitute=["北京市东城区文旅局 · 天坛西部老研究所与机构沿革","https://www.bjdch.gov.cn/zwgk/jytabl/202310/t20231024_3285903.html"];
const middle=["北京市文物局 · 北京中轴线保护规划","https://www.beijing.gov.cn/zhengce/zhengcefagui/202301/W020230130329977849629.pdf#page=141"];
const papers1956=["《人民日报》1956年8月3日第7版 · 合作、病例及研究消息","https://cn.govopendata.com/renminribao/1956/08/03/7/"];
const bibliography=["刘隽湘《医学科学家汤飞凡》· 1956年《微生物学报》论文著录","https://s3.us-west-1.wasabisys.com/p-library/books/dac7fbbd8a940b44f9838f729e6c986b.pdf#page=164"];
const journal=["美国国立医学图书馆 · 1957年《中华医学杂志》英文版四人署名","https://pubmed.ncbi.nlm.nih.gov/13461224/"];
const criticism=["《人民日报》1958年9月22日第7版 · 当时的批判会议报道","https://cn.govopendata.com/renminribao/1958/09/22/7/"];
const death=["刘隽湘《医学科学家汤飞凡》· 年谱记1958年9月在北京去世","https://s3.us-west-1.wasabisys.com/p-library/books/dac7fbbd8a940b44f9838f729e6c986b.pdf#page=162"];
const memorial=["中国食品药品检定研究院 · 汤飞凡与1992年纪念邮票","https://www.nidc.org.cn/directory/web/nifdc/rcdw/yjqy/20251114161257114.html"];
const zhang=["首都医科大学 · 张晓楼和普查、普治工作","https://news.ccmu.edu.cn/syyw_12977/bbb3b8f5f13d43ab9f3f96cc66b75dc2.htm"];
const followup=["《人民日报》1964年1月9日第5版 · 张晓楼、金秀英、王克乾继续研究","https://cn.govopendata.com/renminribao/1964/01/09/5/"];
const laterTeam=["首都医科大学 · 张晓楼与北京眼科研究所的团队传承","https://news.ccmu.edu.cn/syyw_12977/b8c72d00213f441a89f12ebefaf7dd7c.htm"];
const field=["《人民日报》1965年6月9日第2版 · 同仁医院巡回医疗队到大兴及张晓楼口述","https://cn.govopendata.com/renminribao/1965/06/09/2/"];
const fieldRecall=["张晓楼 · 《人民日报》1965年9月11日第5版记下乡行医","https://cn.govopendata.com/renminribao/1965/09/11/5/"];
const review=["王宁利等 · 中国沙眼研究与防治史回顾","https://link.springer.com/article/10.1007/s11427-016-5056-z"];
const screening=["国家卫生健康委 · 同仁医院王宁利及沙眼调查","https://en.nhc.gov.cn/2018-06/10/c_73545.htm"];
const whoReport=["国家卫生健康委 · 2019年世卫组织确认中国消除沙眼这一公共卫生问题","https://en.nhc.gov.cn/2019-10/08/c_75870.htm"];
const nextBeijing=["清华大学 · 许鹿希回忆邓稼先1958年工作调动","https://www.tsinghua.edu.cn/info/1182/87847.htm"];
const whoValidation=["世界卫生组织 · 2019年消除沙眼进展报告","https://www.who.int/publications/i/item/who-wer9530"];

const places={
  strait:place("台湾海峡 · 上一篇",[119.75,24.93],coast,"从大陈迁居的海峡场景接入。箭头标导览方向。","right"),
  beijing:place("北京",[116.418,39.905],archive,"城市尺度定位合作开展沙眼研究的北京。","left"),
  tongren:place("同仁医院 · 崇文门",[116.411,39.9013],tongrenHistory,"取东交民巷东口的崇文门院区今地参照，门诊室确址未详。","right"),
  institute:place("生物制品研究所 · 天坛旧址参照",[116.394,39.88],oldInstitute,"天坛西部为机构旧址地望。地图中的连线只说明两机构合作，实验工作用房和往来路径未详。","left"),
  qianmen:place("正阳门 · 前门",[116.3913,39.8993],middle,"用前门认崇文门与天坛在北京老城里的位置。","left"),
  daxing:place("北京南 · 大兴农村约位",[116.338,39.726],field,"取旧大兴县方向的城区参照。报道中的病人姓名及所在村未详。","left"),
  dengBeijing:place("北京 · 下一篇",[116.39,39.93],nextBeijing,"接到同在北京展开的另一篇故事。","left"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"tang-feifan-"+id,bounds,start,compactStart}});
const coastView=lens("coast",[109,20.2,128.4,44.4],[117.91,33.24,.96],[118.39,37.12,.78]);
const cityView={
  ...lens("city",[116.344,39.84,116.459,39.950],[116.400,39.891,.94],[116.401,39.931,.72]),
  cityPlan:[{part:"former-wall",...cityLayers.inner},{part:"former-wall",...cityLayers.outer},{part:"axis",...cityLayers.axis}],
};
const countyView=lens("daxing",[116.018,39.604,116.666,40.095],[116.382,39.812,.92],[116.387,39.926,.76]);
const base={
  map:"today",segment:0,eraLabel:"当代 · 沙眼研究",mapLayout:"tang-feifan",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-tang-feifan.svg",cellSize:96,columns:4,
    roles:["tang","zhang","huang","wang"],
    caption:"头像为角色示意。人物标到工作机构一带，不代表当事人站位。"},
};
const pin=(cue,place,label,owner="tang-feifan-site",symbol)=>({type:"city-control",cue,place,label,owner,symbol});
const panel=(cue,state,place)=>({type:"tang-feifan-visual",cue,state,place,locate:false,panelHeight:159});
const person=(cue,at,name,role,detail,until)=>({...character(cue,at,name,role,detail,until),compact:true,cardWidth:138});
const way=(cue,from,to,direction,until)=>({
  ...arrow(cue,[from,to],direction,"tang-feifan-direction","direction",until),
  compact:true,priorityLabel:true,directionOverall:true,
});
const steer=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const clinicPins=[
  pin(null,"tongren","崇文门 · 同仁医院","tang-feifan-clinic"),
  pin(null,"institute","天坛 · 研究所旧址参照","tang-feifan-lab"),
];

export function tangFeifanEpisode(){
  return episode(places,[
    {
      ...base,...coastView,phase:"opening",when:"1950年代中期 · 从海峡到北京",area:"台湾海峡 / 华北 / 北京",
      heading:"从迁居的人家转到北京的眼科门诊",
      opening:"箭头表示导览视线由海峡向北。片中北京地名采用今地参照。",sites:["strait","beijing"],
      spoken:[
        say("上一回，大陈的岛民过了海，在台湾重新安家。现在把地图转向北边，去看同一时期的北京。我们从崇文门边的同仁医院讲起。","context"),
        say("那时候，不少人因为眼睛疼、看不清去求医。沙眼在中国流行多年，重了会让人失明。医生面对这些病人，还要回答一个问题，这种病到底是由什么引起的。"),
      ],
      actions:[
        pin(null,"strait","台湾海峡 · 上一篇"),
        way("把地图转向北边","strait","beijing","导览视线 · 向北"),
        steer("同一时期的北京",[116.47,39.1,1.12],[117.5,41.0,.88],"沿海向北，把视线停在北京。"),
        pin("同一时期的北京","beijing","北京 · 崇文门一带","tang-feifan-clinic"),
        panel("同仁医院讲起","capital","beijing"),
        panel("重了会让人失明","question","beijing"),
      ],sources:[coast,zhang,whoEye,review],
    },
    {
      ...base,...cityView,phase:"opening",when:"1950年代 · 北京同仁医院",area:"前门 / 崇文门 / 同仁医院",
      heading:"病人看不清，医生在眼睑和角膜上看到了什么",
      caption:"旧城墙轮廓 · 标同仁医院今地",
      opening:"前门和崇文门帮助辨认门诊所在地。眼部图是示意。",sites:["qianmen","tongren"],
      spoken:[
        say("看老城这张图。正阳门，也就是前门，在西边。从前门往东到崇文门，同仁医院就在东交民巷的东口。"),
        say("沙眼反复感染，有些病人的眼皮内侧会留下疤。眼睑向里翻，睫毛就会磨着角膜。角膜原本是透明的，留下瘢痕，视力也可能受损。"),
      ],
      actions:[
        pin("正阳门","qianmen","正阳门 · 前门"),
        pin("往东到崇文门","tongren","崇文门 · 同仁医院","tang-feifan-clinic"),
        panel("同仁医院就在","clinic","tongren"),
        panel("眼皮内侧会留下疤","lid","tongren"),
        panel("睫毛就会磨着角膜","cornea","tongren"),
      ],sources:[whoEye,tongrenHistory,clinicAddress,middle],
    },
    {
      ...base,...cityView,phase:"action",when:"1954年6月 · 两家机构开始合作",area:"崇文门同仁医院 / 天坛一带",
      heading:"眼科认出典型病例，研究所接着辨认病原",
      caption:"同仁医院与北京生物制品研究所",
      opening:"连线表示临床与实验室合作。天坛点标研究所旧址参照，不能确定具体实验室。",sites:["tongren","institute","qianmen"],
      spoken:[
        say("一九五四年六月，两家机构开始合作。同仁医院眼科主任张晓楼负责临床这一头，他和同事发现典型的病例、记录病人的眼部变化。"),
        say("汤飞凡是北京生物制品研究所的微生物学家。他和黄元桐、李一飞等人承担实验室的工作。要找的，是能解释这些病例的同一种病原。"),
      ],
      actions:[
        ...clinicPins,panel("两家机构开始合作","teams","tongren"),
        person("眼科主任张晓楼","tongren","张晓楼","zhang","同仁医院眼科","记录病人的眼部变化"),
        panel("记录病人的眼部变化","clinical","tongren"),
        {...way("汤飞凡是","tongren","institute","临床 ↔ 研究 · 协作示意","要找的"),arrow:false,traveler:null},
        person("汤飞凡是","institute","汤飞凡","tang","北京生物制品研究所","黄元桐、李一飞"),
        person("黄元桐、李一飞","institute","黄元桐","huang","研究所技师","要找的"),
        panel("承担实验室的工作","lab","institute"),
      ],sources:[papers1956,archive,oldInstitute,zhang],
    },
    {
      ...base,...cityView,phase:"action",when:"1954—1955年 · 从未找到到找到",area:"北京 · 临床和实验室",
      heading:"第一年没有找到，证据是怎样接上的",
      caption:"研究进程示意",
      opening:"图表呈现病例观察、寻找病原和研究结果之间的关系。病例数来自1956年的报道。",sites:["tongren","institute"],
      spoken:[
        say("显微镜下，前人已经在病人的细胞里看见异常的小团，叫包涵体。但看见异常，还不能说清到底是什么在致病。按当年报道，合作的第一年，他们研究了一百零一个典型病例，仍没有找到病原。"),
        say("后来团队换了研究办法。一九五五年，他们终于把病原分离出来，并从多例病人那里得到相互印证的结果。这样，同仁医院看见的病情和研究所得的证据，才接到了一起。"),
      ],
      actions:[
        ...clinicPins,
        panel("叫包涵体","clue","tongren"),
        panel("一百零一个典型病例","search","institute"),
        panel("一九五五年","found","institute"),
        panel("才接到了一起","evidence","institute"),
      ],sources:[papers1956,archive,review,bibliography],
    },
    {
      ...base,...cityView,phase:"resolution",when:"1956—1957年 · 从报告到论文",area:"北京 · 学术交流",
      heading:"一份消息说初步找到，论文把证据和署名留下",
      caption:"用报纸和论文题录核对年份",
      opening:"报纸和期刊卡片按公开题录重新排版。英文论文署名次序用中文转写。",sites:["tongren","institute"],
      spoken:[
        say("一九五六年八月三日，《人民日报》用的是当时的字，叫砂眼，说我国专家已初步找到病原。同年，研究登上《微生物学报》。","resolution"),
        say("一九五七年，《中华医学杂志》英文版刊载论文，署名汤飞凡、张晓楼、黄元桐、王克乾。论文题名用了当时的说法，叫病毒。后来分类改变，今天称为沙眼衣原体。"),
      ],
      actions:[
        ...clinicPins,panel("《人民日报》","news-1956","institute"),
        panel("《微生物学报》","journal-1956","institute"),
        panel("《中华医学杂志》英文版","journal-1957","institute"),
        panel("今天称为沙眼衣原体","name","institute"),
      ],sources:[papers1956,bibliography,journal,whoEye,review],
    },
    {
      ...base,...cityView,phase:"aftermath",when:"1958年9月 · 报纸与生平记载",area:"北京",
      heading:"同一份报纸，两年后记下了另一种处境",
      caption:"1958年 · 只据可核实的记录",
      opening:"并列的是报纸见载的公开批判与年谱所记的去世时间。",sites:["beijing"],
      spoken:[
        say("再翻到一九五八年九月二十二日。同一份《人民日报》报道一场批判会议，汤飞凡被点了名。那一版留下的是当时的批判记录。"),
        say("院士资料记，九月三十日，汤飞凡去世。多年以后，国际沙眼防治组织把金质奖章追赠给他。一九九二年的纪念邮票，也留下了他的名字。","memory"),
      ],
      actions:[
        pin(null,"beijing","北京"),
        person("汤飞凡被点了名","beijing","汤飞凡","tang","1958年 · 北京","九月三十日"),
        panel("九月二十二日","news-1958","beijing"),
        panel("九月三十日","dates","beijing"),
        panel("金质奖章","medal","beijing"),
        panel("纪念邮票","stamp","beijing"),
      ],sources:[criticism,death,archive,memorial],
    },
    {
      ...base,...countyView,phase:"aftermath",when:"1965年 · 北京大兴农村",area:"北京同仁医院 / 大兴县农村",
      heading:"从同仁医院往南走，有人早就需要看眼病",
      caption:"大兴县农村 · 只标方位",
      opening:"以大兴一带作方向参照。报道没有给这对夫妇的姓名与村址。",sites:["tongren","daxing"],
      spoken:[
        say("研究还要接着做。同仁医院的张晓楼和金秀英、王克乾等继续研究，眼科人员也走出医院。一九六五年，张晓楼带的眼病防治组来到北京南边的大兴农村。","memory"),
        say("他们遇到一对中年夫妇。妻子患重沙眼，已经失明多年。夫妇说，听人讲进城动眼科手术要花很多钱，所以一直没去。医生到了村里，才听到他们是为什么没进医院。"),
      ],
      actions:[
        pin(null,"tongren","北京 · 同仁医院","tang-feifan-clinic"),
        person("张晓楼和金秀英","tongren","张晓楼","zhang","接着做眼病防治","一九六五年"),
        panel("继续研究","continuity","tongren"),
        way("来到北京南边","tongren","daxing","向南 · 城区到大兴"),
        pin("大兴农村","daxing","大兴农村 · 区域约位","tang-feifan-field","region"),
        panel("大兴农村","field","daxing"),
        panel("所以一直没去","family","daxing"),
      ],sources:[followup,laterTeam,zhang,field,fieldRecall],
    },
    {
      ...base,...countyView,phase:"aftermath",eraLabel:"今日回看",when:"从下乡看病到全国防治",area:"北京 / 各地基层眼科",
      heading:"后来的人在学校和乡村继续找病人",
      opening:"各项工作概括自国家卫生健康委与世界卫生组织资料，图上不画流行率。",sites:["tongren","daxing"],
      spoken:[
        say("后来接这件事的，有医院眼科和基层医务人员。有人到学校、乡村调查，有人照治已经倒睫的病人，改善用水和卫生条件也能减少感染。","memory"),
        say("同仁医院的王宁利等人也参与后来的调查。到二零一九年，世界卫生组织确认，沙眼在中国已不再构成公共卫生问题。这是许多人多年防治的结果。"),
      ],
      actions:[
        pin(null,"daxing","大兴 · 早期下乡记录","tang-feifan-field"),
        panel("学校、乡村调查","screening","daxing"),
        panel("改善用水和卫生条件","prevention","daxing"),
        pin("同仁医院的王宁利","tongren","北京 · 同仁医院","tang-feifan-clinic"),
        person("同仁医院的王宁利","tongren","王宁利","wang","参与后期调查","到二零一九年"),
        panel("世界卫生组织确认","public-health","tongren"),
      ],sources:[screening,review,whoReport,whoValidation],
    },
    {
      ...base,...cityView,phase:"aftermath",eraLabel:"今日回看",when:"从门诊和研究所回到1958年的北京",area:"崇文门 / 天坛 / 北京",
      heading:"病原的名字写进论文，防治的路仍要走进村里",
      opening:"把同仁医院与研究所旧址放回一幅地图，接下一篇。",sites:["tongren","institute","dengBeijing"],
      spoken:[
        say("回看北京，同仁医院看见的是一个个看不清的人，实验室查出的是病原。后来要把病挡在失明之前，还得有人走到病人身边。","memory"),
        say("下一篇，时间拨回一九五八年的北京。邓稼先接到新的工作，家人很久都不知道他在做什么。","transition"),
      ],
      actions:[
        ...clinicPins,panel(null,"return","tongren"),
        pin("邓稼先接到","dengBeijing","北京 · 下一篇","tang-feifan-site"),
        panel("邓稼先接到","next","dengBeijing"),
      ],sources:[archive,field,review,nextBeijing],
      relatedStories:[link("emotion-modern-deng-jiaxian","邓稼先")],
    },
  ],{eraLabel:"当代 · 沙眼研究",shortLabels:true});
}
