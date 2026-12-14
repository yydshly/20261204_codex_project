import {character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const jizhongId = "emotion-fl-jizhong-tunnels";
export const jizhongTitle = "玉米收了以后 · 冉庄的地道";

const ridge = ["退役军人事务部 · 左权与太行反扫荡","https://www.mva.gov.cn/sy/zt/jnkzsl80zn/shzb/202508/t20250829_509837.html"];
const geography = ["保定市人民政府 · 冉庄地道战遗址与冀中平原","https://www.baoding.gov.cn/content-755-54896.html"];
const railway = ["河北省政协《文史精华》· 平汉铁路两侧的根据地及封锁","https://www.hebzx.gov.cn/system/2024/06/19/030294101.shtml"];
const campaign = ["《中国抗日战争史》· 冀中平原一九四二年五一反扫荡","https://szzy.7lue.cn/read/905fd647bdad4144186963f9a3ef6353/6719a93b1cfd16065661dac5196cc93d.md"];
const interview = ["《解放军报》· 踏访冉庄地道战遗址，王树林讲述","https://www.mod.gov.cn/gfbw/gfjy_index/16394749.html"];
const witnesses = ["新华社 · 冉庄老民兵李恒彪回忆","https://www.xinhuanet.com/politics/2015-08/04/c_128092163.htm"];
const women = ["人民网 · 冉庄妇救会与李桂芬的展陈记录","https://leaders.people.com.cn/n1/2025/0827/c58278-40550810.html"];
const family = ["浙江记协网 · 退休教师李新婷讲家里的往事","https://www.zja.org.cn/zja/system/2019/06/09/031700214.shtml"];
const exhibit = ["浙江新闻客户端 · 冉庄纪念馆所展地下救护照片及文物","https://www.zja.org.cn/zja/system/2019/06/09/031700215.shtml"];
const museum = ["河北省文物局 · 保定市清苑区冉庄地道战纪念馆","https://wenwu.hebei.gov.cn/system/2023/09/27/030253928.shtml"];
const preservation = ["河北省文物局 · 冉庄地道战遗址，一九六一年公布为首批国保","https://wenwu.hebei.gov.cn/system/2023/10/16/030257953.shtml"];
const mapReference = ["高德地图 · 冉庄村及纪念馆位置参照","https://www.amap.com/place/B013801E7D"];
const film = ["中国文联 · 任旭东回忆《地道战》的取材、拍摄和置景","https://www.cflac.org.cn/zt/kangzhan/2005-08/19/content_4927946.htm"];
const island = ["浙江省档案馆 · 东极乡呈文与救护英国战俘名册","https://www.zjda.gov.cn/art/2024/10/21/art_1402546_58924021.html"];

const places = {
  shiziling:place("十字岭 · 太行山",[113.689,36.831],ridge,"沿用左权篇的十字岭事件区域约位。","left"),
  baoding:place("保定",[115.494,38.857],geography,"用当时的保定城所在城区作为方位参照。","right"),
  dingxian:place("定县 · 今定州",[114.995,38.521],railway,"平汉铁路沿线城市，用城区约位。","left"),
  shimen:place("石门 · 今石家庄",[114.489,38.046],railway,"当时称石门，今石家庄城区。","left"),
  ranzhuang:place("清苑冉庄 · 冀中平原",[115.366,38.671],mapReference,"以冉庄村与纪念馆所在区域为参照。地上地下的具体位置见展馆资料。","right"),
  plain:place("冀中平原",[116.03,38.44],campaign,"地理范围示意，标保定东南平原一带。","right"),
  dongji:place("舟山东极 · 青浜一带",[122.705,30.202],island,"下一篇转向舟山东侧海域。","right"),
};
const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"jizhong-"+id,bounds,start,compactStart},
});
const opening = lens("handoff",[111.9,35.75,117.32,39.8],[114.45,37.48,.98],[114.53,38.21,.79]);
const plain = lens("plain",[113.94,37.55,117.25,39.42],[115.35,38.45,1.02],[115.41,38.90,.79]);
const village = lens("village",[114.74,38.27,116.13,39.18],[115.36,38.67,.93],[115.38,38.81,.87]);
const coast = lens("coast",[112.6,28.35,124.7,40.42],[117.8,34.89,.96],[117.87,37.09,.79]);
const railPlan = [{
  part:"railway",open:true,outline:[places.baoding.coords,places.dingxian.coords,places.shimen.coords],
}];
const base = {
  map:"wartime-control",segment:0,mapLayout:"jizhong",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{
    src:"assets/tour/portraits/republic-jizhong.svg",cellSize:96,columns:8,
    roles:["elder","child","militia","organizer","villager","caregiver","teacher","visitor"],
    caption:"人物为身份示意。平汉铁路用沿线城市连线示方向，村庄剖面展示地上与地下的生活场景。",
  },
};
const pin = (cue,place,label,owner="place") => ({type:"city-control",cue,place,label,owner:"jizhong-"+owner});
const actor = (cue,place,name,role,detail,until) => ({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(130,58+name.length*14,58+detail.length*11),
});
const crossSections = new Set(["cellar","shared","work","surface","shelter","care"]);
const panel = (cue,state,place) => ({
  type:"jizhong-visual",cue,state,place,locate:false,panelHeight:crossSections.has(state)?192:144,
});
const position = (cue,view,compactView,guidance) => ({type:"guidance",cue,view,compactView,guidance});

export function jizhongEpisode() {
  return episode(places,[
    {
      ...base,...opening,phase:"opening",when:"1942年5月",area:"山西太行山 / 河北清苑",
      heading:"出太行山，往东北看冀中平原",
      caption:"十字岭到冉庄 · 方位转场",sites:["shiziling","ranzhuang","baoding"],
      opening:"从十字岭往东北看，越过太行山东麓就是平原。冉庄在保定城西南。",
      spoken:[
        say("上一回，左权留在太行山的十字岭，掩护机关转移。我们从十字岭往东北看，越过太行山东麓，地图上是一片平原。","context"),
        say("保定城的西南，有一个叫冉庄的村子，属河北清苑。同在一九四二年五月，日军也在冀中大举扫荡。平地上的乡亲要往哪里躲？"),
      ],
      actions:[
        pin(null,"shiziling","十字岭 · 太行山"),panel("左权留在","ridge","shiziling"),
        position("往东北看",[115.18,38.56,1.02],[115.13,39.08,.83],"十字岭在西南，清苑在东北。"),
        panel("一片平原","plain","plain"),pin("保定城","baoding","保定 · 冉庄东北"),
        pin("叫冉庄","ranzhuang","冉庄 · 河北清苑","hub"),panel("叫冉庄","village","ranzhuang"),
      ],
      sources:[ridge,geography,museum,campaign],
    },
    {
      ...base,...plain,phase:"action",when:"1942年5月",area:"平汉铁路 / 冀中平原",cityPlan:railPlan,
      heading:"铁路边设了据点，搜查一次次进村",
      caption:"平汉铁路 · 保定至石门段走向示意",sites:["baoding","dingxian","shimen","ranzhuang"],
      opening:"从保定沿铁路向南，经过定县到石门。冉庄在沿线附近的平原上。",
      spoken:[
        say("地图上从保定往南，经过定县到石门，也就是今天的石家庄。这条南北线，是当时的平汉铁路。"),
        say("日军和伪军在交通线上设据点，把活动的地方一块块隔开。一九四二年五月开始，日伪军在冀中搜捕、抢掠，抗日队伍分散坚持，村里的人也要保全自己。"),
      ],
      actions:[
        pin(null,"ranzhuang","冉庄 · 清苑","hub"),pin(null,"baoding","保定"),
        pin("经过定县","dingxian","定县 · 今定州"),pin("到石门","shimen","石门 · 今石家庄"),
        panel("平汉铁路","rail","dingxian"),panel("交通线上设据点","blockade","plain"),
        panel("搜捕、抢掠","sweep","ranzhuang"),
      ],
      sources:[railway,campaign,geography],
    },
    {
      ...base,...village,phase:"action",when:"抗战期间 · 冉庄",area:"冉庄村外的田地",
      heading:"庄稼收了，田里藏不住人",
      caption:"农时与避险 · 村外场景示意",sites:["ranzhuang"],
      opening:"原馆长王树林回忆，田间的庄稼能暂时遮住村民。收割一过，遮蔽就没了。",
      spoken:[
        say("据原馆长王树林介绍，有敌情的时候，冉庄乡亲起初有时往村外的庄稼里躲。一人多高的庄稼连成一片，人们叫它青纱帐。"),
        say("到了秋收，庄稼一割，平地上就没了遮挡。一九三九年，冉庄已经遭过一次惨案。小时候参加儿童团的李恒彪后来回忆，他亲眼看见父亲在那次搜捕中遇害。"),
      ],
      actions:[
        pin(null,"ranzhuang","冉庄 · 清苑","hub"),
        panel("往村外的庄稼","crops","ranzhuang"),
        panel("庄稼一割","harvest","ranzhuang"),
        actor("李恒彪后来回忆","ranzhuang","李恒彪","child","冉庄儿童团成员"),
        panel("那次搜捕","witness","ranzhuang"),
      ],
      sources:[interview,witnesses],
    },
    {
      ...base,...village,phase:"action",when:"抗战期间 · 地道逐步形成",area:"冉庄村落",
      heading:"从家里避难，变成一村人一起想办法",
      caption:"地上与地下 · 避险空间示意",sites:["ranzhuang"],
      opening:"平原上缺少山地掩护，乡亲逐渐把能藏身的地下空间用起来。",
      spoken:[
        say("为了在村里有地方躲，乡亲们先用起一些地下的藏身处。后来，村里的地道逐步发展，避险成了全村人的事。"),
        say("冉庄纪念馆有一幅画，讲的是妇救会主任李桂芬动员青年妇女参加挖地道。妇救会就是妇女抗日救国会。照看村子，也有这些乡亲出力。"),
      ],
      actions:[
        pin(null,"ranzhuang","冉庄 · 清苑","hub"),
        panel("地下的藏身处","cellar","ranzhuang"),
        panel("地道逐步发展","shared","ranzhuang"),
        actor("李桂芬","ranzhuang","李桂芬","organizer","冉庄妇救会主任"),
        panel("参加挖地道","work","ranzhuang"),
      ],
      sources:[interview,witnesses,women,museum],
    },
    {
      ...base,...village,phase:"action",when:"抗战期间 · 村中避险",area:"冉庄村落 · 地上与地下",
      heading:"老人和孩子也有地方避险",
      caption:"村庄剖面 · 老幼按群体示意",sites:["ranzhuang"],
      opening:"一层是在地上生活的村子，一层是供群众隐蔽和歇息的地下空间。",
      spoken:[
        say("有铁钟报信的记载。钟响时，民兵要集合，村子里的人也得赶紧避险。"),
        say("剖面上先看地上。平常，老人和孩子也在村里过日子。警报一来，老人和孩子能和乡亲一起避到地下。纪念馆讲到，有些空间专供群众隐蔽、休息。各家当时在哪里，留下的记录并不详尽。"),
      ],
      actions:[
        pin(null,"ranzhuang","冉庄 · 清苑","hub"),
        panel("铁钟报信","bell","ranzhuang"),
        actor("民兵要集合","ranzhuang","冉庄民兵","militia","听钟声集合","剖面上"),
        panel("先看地上","surface","ranzhuang"),
        panel("一起避到地下","shelter","ranzhuang"),
        actor("一起避到地下","ranzhuang","老人和孩子","elder","在群众避险空间歇息"),
      ],
      sources:[interview,family,museum],
    },
    {
      ...base,...village,phase:"action",when:"抗战期间 · 冉庄",area:"民兵、乡亲与伤员",
      heading:"外面有人报信，地下也有人照料",
      caption:"村中互相照应 · 展陈与口述",sites:["ranzhuang"],
      opening:"有人在村里报信、送粮，也有人在地下帮伤员换药。纪念馆里留着一张照护伤员的照片。",
      spoken:[
        say("李恒彪后来进了民兵连。他回忆，自己是连里年纪最小的一员。妇救会的乡亲除了挖地道，也帮忙放哨、送粮。"),
        say("今天展厅里还留着一张照片，医护人员在地下给伤员换药。那时候，进了地道还得有人照应。"),
      ],
      actions:[
        pin(null,"ranzhuang","冉庄 · 清苑","hub"),
        actor("李恒彪后来","ranzhuang","李恒彪","militia","后来加入冉庄民兵","妇救会的"),
        panel("民兵连","militia","ranzhuang"),
        actor("妇救会的","ranzhuang","妇救会乡亲","organizer","放哨、送粮","一张照片"),
        panel("放哨、送粮","grain","ranzhuang"),
        actor("医护人员","ranzhuang","医护人员","caregiver","地下为伤员换药"),
        panel("地下给伤员换药","care","ranzhuang"),
      ],
      sources:[witnesses,women,exhibit],
    },
    {
      ...base,...village,phase:"resolution",when:"抗战期间 / 李新婷后来口述",area:"冉庄村口 · 家属记忆",
      heading:"年关到了，还有人在村口等",
      caption:"李新婷家属口述 · 村口情景示意",sites:["ranzhuang"],
      opening:"有些人再也没回来。几十年后，还有家庭能讲出等待他的那个人。",
      spoken:[
        say("也有人没能回来。冉庄的退休教师李新婷后来讲，她的二叔李振其在抗战中牺牲，一家人一直瞒着奶奶。","resolution"),
        say("据李新婷回忆，每到过年，奶奶还会到村口去等。老人一直没等到。后来，李新婷把家里这些事整理出来，来馆里给人讲。"),
      ],
      actions:[
        pin(null,"ranzhuang","冉庄 · 清苑","hub"),
        actor("李新婷后来讲","ranzhuang","李新婷","teacher","冉庄退休教师","奶奶还会"),
        panel("二叔李振其","oral","ranzhuang"),panel("奶奶还会","wait","ranzhuang"),
        panel("来馆里给人讲","retell","ranzhuang"),
      ],
      sources:[family,exhibit],
    },
    {
      ...base,...village,phase:"aftermath",when:"1961年至今",area:"冉庄地道战遗址与纪念馆",
      heading:"地下的旧迹，地上的街巷",
      caption:"今日冉庄 · 村及纪念馆定位",sites:["ranzhuang"],
      opening:"今天还能在冉庄看见保护下来的地道、旧街巷和纪念馆里的文物。",
      spoken:[
        say("一九六一年，冉庄地道战遗址列入首批全国重点文物保护单位。旧村的街巷和一部分地道保留下来，纪念馆里也能看到当年的文物。","memory"),
        say("后来拍电影《地道战》，导演任旭东说，他们访问过清苑冉庄、正定高平等好些村。电影里的高家庄是合在一起写出来的，地下镜头是在厂里搭景拍的。沿原来的街巷走，听到的是村里人各自留下的记忆。"),
      ],
      actions:[
        pin(null,"ranzhuang","冉庄 · 遗址及纪念馆","hub"),
        panel("一九六一年","protect","ranzhuang"),
        panel("旧村的街巷","heritage","ranzhuang"),
        panel("当年的文物","museum","ranzhuang"),
        panel("后来拍电影","film","ranzhuang"),
        panel("原来的街巷","heritage","ranzhuang"),
      ],
      sources:[museum,preservation,film,family],
    },
    {
      ...base,...coast,phase:"aftermath",when:"1942年秋 · 下一篇",area:"河北清苑 / 浙江舟山东极",
      heading:"从地底下的冉庄，到海面上的东极",
      caption:"冉庄到东极 · 方位转场",sites:["ranzhuang","dongji"],
      opening:"下一篇从平原转到舟山外海。一九四二年秋，岛上的渔民也遇到了要救的人。",
      spoken:[
        say("在冉庄，村民为家里人和伤病员留出了一个避险的地方。今天留下的地道和展品，让人还能记起这些事。","memory"),
        say("接下来，把地图往东南移到浙江舟山外海。一九四二年秋，在东极的渔民看见有人落水。他们划出了自己的船。","transition"),
      ],
      actions:[
        pin(null,"ranzhuang","冉庄 · 遗址及纪念馆","hub"),
        panel("地道和展品","museum","ranzhuang"),
        position("往东南移",[121.41,30.89,1.08],[121.33,33.12,.83],"从冀中平原向东南转到舟山海域。"),
        pin("浙江舟山外海","dongji","东极 · 舟山外海","hub"),
        panel("东极的渔民","next","dongji"),
      ],
      sources:[museum,exhibit,island],relatedStories:[link("emotion-folk-lisbon-maru","东极岛渔民救英俘")],
    },
  ],{eraLabel:"民国 · 抗日战争",shortLabels:true});
}
