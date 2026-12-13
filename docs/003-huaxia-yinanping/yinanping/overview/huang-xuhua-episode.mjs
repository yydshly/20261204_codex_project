import {arrow,character,episode,focus,link,place,say} from "./pre-qin-episode-tools.mjs";

export const huangXuhuaId="emotion-modern-huang-xuhua";
export const huangXuhuaTitle="黄旭华 · 母亲从杂志上认出了他";

const hometown=["汕尾市纪委监委 · 黄旭华在海丰田墘成长", "https://swsadmin.shanwei.gov.cn/swjjjc/hlfhsgs/202104/609d786848ef423fb80833a5248b8dd5.shtml"];
const account=["中国工程院 · 黄旭华自述《此生属于祖国 因而无怨无悔》", "https://www.cae.cn/cae/html/main/col38/2025-02/08/20250208163507632963291_1.html"];
const school=["上海交通大学 · 师生追忆黄旭华和奖学金", "https://news.sjtu.edu.cn/jdyw/20250208/207063.html"];
const interview=["《南方日报》专访黄旭华 · 田墘、肇庆与母亲", "https://www.infzm.com/contents/161719?source=202&source_1=161717"];
const essay=["中国科学院网站转载黄旭华自述 · 1988年回乡及杂志", "http://www.bjb.cas.cn/tbzt2016/dnzt/sd/jdwz/202008/t20200810_5651205.html"];
const edition=["《天津日报》· 祖慰的报告文学与《文汇月刊》1987年第6期", "https://epaper.tianjinwe.com/tjrb/resfile/2025-02-24/11/11.pdf#page=1"];
const wife=["新乡医学院转载《中国纪检监察报》· 李世英与黄旭华成家", "https://www.xxmu.edu.cn/jw/info/1075/1840.htm"];
const family=["汕尾市政府 · 女儿黄峻讲父亲与后辈", "https://www.shanwei.gov.cn/slhwz/rdgz/content/post_1235791.html"];
const veterans=["《常州日报》· 王灿金回乡经过", "https://www.ourjiangsu.com/a/20171217/1513491984724.shtml"];
const telescope=["中国科学家博物馆 · 南仁东与贵州选址", "https://mmcs.cast.org.cn/xwz/kxjrl/art/2024/art_afc0e54a47734e148d95db041eed8194.html"];
const localNote="田墘标镇区，肇庆标城区。虚线表示有记载地点之间的方向，住家、墓地和旅途细节未作确址。";

const places={
  changzhou:place("常州 · 上一篇",[119.976,31.797],veterans,"沿用探亲篇的常州市区点。","left"),
  shanghai:place("上海",[121.474,31.231],school,"标上海市区，表示就学和调离所在城市。","right"),
  beijing:place("北京",[116.407,39.904],account,"标北京城区，表示1958年调入的城市。","above"),
  tianqian:place("旧海丰田墘 · 今汕尾田墘",[115.504,22.729],hometown,"旧海丰县田墘，今汕尾市城区田墘街道。点位取镇区，不标当时住址。","right"),
  zhaoqing:place("肇庆",[112.465,23.049],interview,"取城区约位。按受访者回忆，他后来到肇庆见母亲。","left"),
  sea:place("南海 · 海域范围",[114.20,19.80],account,"标签用于定位大致海域，具体试验点未标。","left"),
  pingtang:place("贵州平塘 · 下一篇",[106.856,25.653],telescope,"县域约位，实际考察点在下一篇讲。","left"),
};

const base={
  map:"today",segment:0,physical_map:true,mapLayout:"huang-xuhua",prioritizeCityLabels:true,
  eraLabel:"当代 · 黄旭华和家人",contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-huang-xuhua.svg?v=1",cellSize:96,columns:3,
    roles:["huang","li","mother","father","daughter","student"],caption:"人物按身份示意，信封、杂志、团聚与试验画面为示意。"},
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"huang-xuhua-"+id,bounds,start,compactStart}});
const east=lens("east",[111.1,28.4,126.2,42.7],[118.35,35.5,.98],[118.25,35.7,.87]);
const exchange=lens("exchange",[107.7,20.3,124.6,42.3],[116.65,31.2,.98],[116.60,31.4,.87]);
const home=lens("home",[110.7,21.2,117.45,24.75],[113.95,23,1.02],[114.06,23.12,.82]);
const offshore=lens("offshore",[107.1,15.4,121.8,25.05],[114.8,21,.98],[114.8,21.45,.85]);
const finish=lens("finish",[102.55,19.8,123.5,34.6],[113.22,26.65,.88],[113.22,26.9,.76]);
const step=(cue,state,at,avoidPlaces)=>({type:"huang-xuhua-visual",cue,state,place:at,avoidPlaces,locate:false,panelHeight:162});
const pin=(cue,place,label,owner="huang-work",until)=>({type:"city-control",cue,place,label,owner,until});
const cast=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:125});
const direction=(cue,from,to,label,tone,traveler="direction",until)=>
  ({...arrow(cue,[from,to],label,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1});
const north=["shanghai","beijing"], coast=["zhaoqing","tianqian"], cross=["beijing","tianqian"];

export function huangXuhuaEpisode(quote){
  return episode(places,[
    {
      ...base,...east,phase:"opening",heading:"从常州的返乡记录，回到黄旭华离开上海",
      when:"1958年 · 上海到北京",area:"常州 / 上海 / 北京",sites:["changzhou",...north],
      opening:"先从上一篇的常州转到上海。上海至北京的线显示调任方向，交通方式不详。",
      spoken:[
        say("上一篇在常州，有人走了很远才找到家门。现在把时间拨回一九五八年，从上海看另一段离家很久的经历。"),
        say("黄旭华在上海交通大学学造船，毕业后在上海工作。领导让他去北京帮忙，没有说具体任务。按他的回忆，他只背了个小背包。到了北京才留下来，参加第一代核潜艇的研制。这项工作当时要保密。"),
      ],
      actions:[
        pin(null,"changzhou","常州 · 上一篇","huang-guide"),
        pin("从上海看","shanghai","上海 · 就学与工作"),
        step("从上海看","handover","shanghai",["changzhou",...north]),
        cast("黄旭华在上海交通大学","shanghai","黄旭华","huang","在上海学造船","去北京帮忙"),
        pin("去北京帮忙","beijing","北京 · 调入","huang-work"),
        direction("去北京帮忙","shanghai","beijing","向北 · 上海到北京","huang-transfer"),
        step("只背了个小背包","bag","beijing",north),
        cast("到了北京才留下来","beijing","黄旭华","huang","调入保密岗位"),
        step("这项工作当时要保密","duty","beijing",north),
      ],sources:[veterans,school,account],
    },
    {
      ...base,...exchange,phase:"action",heading:"信能寄到北京，父亲只知道一个信箱号",
      when:"1958年调任以后 · 家人来信",area:"北京 / 广东原海丰田墘",sites:cross,opening:localNote,
      spoken:[
        say("他的老家在当时海丰县的田墘，就是今天汕尾的田墘街道。他的父母写信到北京，问儿子在哪个单位、做什么。他和家里有书信往来，工作的事却不能细说。"),
        say("父亲病重时，他没能回家。父亲去世后，同事劝他请假。照他后来的说法，他觉得领导或许会同意，可又怕让人为难，最终没有开口。父亲直到去世，只知道儿子在北京和一个信箱号码。"),
      ],
      actions:[
        pin(null,"beijing","北京 · 信箱"),
        pin("老家在当时海丰县的田墘","tianqian","海丰田墘 · 老家","huang-home"),
        direction("父母写信到北京","tianqian","beijing","向北 · 从家里寄信","huang-letter","letter","父亲病重时"),
        cast("父母写信到北京","tianqian","父亲","father","在家等回音","父亲去世后"),
        step("问儿子在哪个单位","mail","beijing",cross),
        step("不能细说","mailbox","beijing",cross),
        step("父亲病重时","stay","tianqian",cross),
        step("只知道儿子在北京","unknown","tianqian",cross),
      ],sources:[account,hometown,interview],
    },
    {
      ...base,...exchange,phase:"action",heading:"一本杂志写了“黄总设计师”，也写了李世英",
      when:"1987年 · 《文汇月刊》第6期",area:"上海刊行 / 广东家中读到",sites:["shanghai","tianqian"],
      opening:"上海是刊物出版地，田墘标原乡。杂志送达的时间、收读地点和邮路未作确指。",
      spoken:[
        say("一九八七年，上海的《文汇月刊》第六期刊出祖慰的报告文学《赫赫而无名的人生》。文中只写黄总设计师，却写了他的妻子李世英。她和黄旭华原来是同事，一九五六年结婚。"),
        say("在一份自述里，黄旭华说是把杂志寄给母亲；另一份回忆里，他说是探亲时交给母亲的。妹妹告诉他，母亲戴着老花镜反复看，读到李世英，就知道文章写的是三儿子。"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"tianqian","田墘 · 老家","huang-home"),
        pin("上海的《文汇月刊》","shanghai","上海 · 《文汇月刊》","huang-work"),
        step("第六期刊出","issue","shanghai",["shanghai","tianqian"]),
        cast("他的妻子李世英","shanghai","李世英","li","原是同事","另一份回忆里"),
        step("却写了他的妻子李世英","names","shanghai",["shanghai","tianqian"]),
        step("把杂志寄给母亲","accounts","tianqian",["shanghai","tianqian"]),
        step("母亲戴着老花镜反复看","read","tianqian",["shanghai","tianqian"]),
        cast("母亲戴着老花镜反复看","tianqian","母亲","mother","据妹妹转述"),
        step("读到李世英","recognition","tianqian",["shanghai","tianqian"]),
        {type:"float",voice:true,cueKind:"quote",cue:quote.text},
      ],sources:[account,edition,wife,essay,interview],
    },
    {
      ...base,...home,phase:"resolution",heading:"到田墘没见着人，他又赶到肇庆",
      when:"1980年代后期 · 久别重逢",area:"旧海丰田墘 / 肇庆",sites:coast,
      opening:localNote+"探亲年份见诸回忆的说法不一。到肇庆见母亲取黄旭华接受《南方日报》采访时的说法。",
      spoken:[
        say("他究竟什么时候见到母亲，几份回忆的年份说法不一。在一次采访中，他说自己先回了田墘老家。母亲那时已让家人接到肇庆的弟弟家，他赶去肇庆，这才见到母亲。","resolution"),
        say("他陪母亲去七星岩。母亲拉着他的手，聊的是他小时候的事。他后来提到，自己回家乡时还去父亲墓前长跪。这一次，父亲已经不能应他了。","resolution"),
      ],
      actions:[
        pin(null,"tianqian","田墘 · 老家","huang-home"),
        step("年份说法不一","dates","tianqian",coast),
        cast("先回了田墘老家","tianqian","黄旭华","huang","回家探望","他赶去肇庆"),
        step("先回了田墘老家","empty","tianqian",coast),
        pin("接到肇庆的弟弟家","zhaoqing","肇庆 · 母子相见","huang-home"),
        direction("他赶去肇庆","tianqian","zhaoqing","向西 · 田墘到肇庆","huang-home"),
        cast("这才见到母亲","zhaoqing","母亲","mother","在肇庆相见","回家乡时还去"),
        step("这才见到母亲","reunion","zhaoqing",coast),
        step("母亲拉着他的手","walk","zhaoqing",coast),
        step("去父亲墓前长跪","grave","tianqian",coast),
      ],sources:[interview,account,hometown,essay],
    },
    {
      ...base,...offshore,phase:"aftermath",heading:"试验时，他和同事一起下海",
      when:"1988年 · 南海试验",area:"南海 · 海域定位",sites:["tianqian","sea"],
      opening:"南海只标海域。水面与下潜动画示意参加试验及返航，不对应具体位置或航迹。",
      spoken:[
        say("黄旭华在自述里还记了一件事。一九八八年，团队到南海做深潜试验。他也随艇下去，和同事一起承担试验的风险，试验完成后返航。","memory"),
        say("到后来能够公开讲这段工作时，他常提起团队，也记得母亲怎样从另一个名字认出了他。","memory"),
      ],
      actions:[
        pin(null,"tianqian","田墘 · 老家","huang-home"),
        focus("团队到南海","sea","water","南海 · 试验海域","只标大致海域"),
        step("团队到南海","over-water","sea",["tianqian","sea"]),
        step("他也随艇下去","underwater","sea",["tianqian","sea"]),
        step("试验完成后返航","surface","sea",["tianqian","sea"]),
        step("从另一个名字认出了他","name-memory","tianqian",["tianqian","sea"]),
      ],sources:[account,family],
    },
    {
      ...base,...finish,phase:"aftermath",heading:"女儿讲起父亲，学生记得他回校演讲",
      when:"后来 · 汕尾与上海",area:"汕尾 / 上海",sites:["tianqian","shanghai"],
      opening:"汕尾标在本篇原乡田墘一带，黄峻的讲述与上海交大师生的回忆分开呈现。",
      spoken:[
        say("女儿黄峻后来到汕尾讲起父亲。她说父亲晚年想多给年轻人搭把手。上海交大的毕业生宋思蒙回忆，自己择业时还想起黄旭华在学校做过的报告。学校后来也有以黄旭华名字设立的奖学金。","memory"),
      ],
      actions:[
        pin(null,"tianqian","广东汕尾 · 原乡","huang-home"),
        pin("上海交大的毕业生","shanghai","上海 · 回校讲述"),
        cast("女儿黄峻","tianqian","黄峻","daughter","后来讲述父亲","上海交大的毕业生"),
        step("女儿黄峻","daughter","tianqian",["tianqian","shanghai"]),
        cast("宋思蒙回忆","shanghai","宋思蒙","student","交大毕业生"),
        step("学校做过的报告","students","shanghai",["tianqian","shanghai"]),
        step("名字设立的奖学金","scholarship","shanghai",["tianqian","shanghai"]),
      ],sources:[family,school,hometown],
    },
    {
      ...base,...finish,phase:"aftermath",heading:"从东南海边转向贵州山里",
      when:"1994年起 · 接南仁东与望远镜选址",area:"广东田墘 / 贵州平塘",sites:["tianqian","pingtang"],
      opening:"连线只表示从广东到贵州的篇间转场。大窝凼的选址过程在下一篇讲。",
      spoken:[
        say("一本杂志，让家人终于知道他那些年在做什么。接下来地图向西，去贵州平塘。从一九九四年起，南仁东和同事在贵州寻找能安放射电望远镜的洼地。","memory"),
      ],
      actions:[
        pin(null,"tianqian","田墘 · 家中读到杂志","huang-home"),
        step("一本杂志","mag-found","tianqian",["tianqian","pingtang"]),
        pin("去贵州平塘","pingtang","贵州平塘 · 下一篇","huang-guide"),
        direction("地图向西","tianqian","pingtang","向西北 · 接南仁东和望远镜","huang-guide"),
        step("寻找能安放射电望远镜的洼地","next","pingtang",["tianqian","pingtang"]),
      ],sources:[account,hometown,telescope],
      relatedStories:[link("emotion-exp-nan-rendong","南仁东与大窝凼")],
    },
  ]);
}
