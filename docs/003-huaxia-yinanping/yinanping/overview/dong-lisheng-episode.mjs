import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const dongLishengId = "emotion-folk-wheelbarrow";
export const dongLishengTitle = "一辆独轮车 · 董力生与淮海支前";

const wenshui = ["《吕梁市人民政府公报》· 刘胡兰就义处","https://www.lvliang.gov.cn/llxxgk/zfxxgk/xxgkml/zfgb/2025zfgb/d1q/202502/P020250703550206106645.pdf#page=18"];
const cart = ["中国国家博物馆 · 董力生支前独轮车原物照片和藏品说明","https://www.chnmuseum.cn/zp/zpml/gmww/202209/t20220907_257291.shtml"];
const ganyu = ["赣榆区人民政府 · 城头镇中青墩村、支前纪念馆与董力生故居","https://www.ganyu.gov.cn/gyqzf/gzdt/content/015a4dd1-c5ba-498a-b11b-79f2cb773037.html"];
const villageMap = ["© OpenStreetMap 贡献者 · 董青墩聚落（ODbL）","https://www.openstreetmap.org/node/7659729459"];
const guangbeiMap = ["《东营市农业志》· 广北农场在广饶县北部","https://shandong-chorography.org/database/b5/section/13/article/221/"];
const chengtou = ["江苏政务服务网 · 城头镇和赣榆的地理位置","https://gyctz.jszwfw.gov.cn/"];
const biography = ["城头镇、新华日报资料 · 董力生与滨海支前民工","https://m.thepaper.cn/baijiahao_13598017"];
const civil = ["中国共产党新闻网 · 淮海战役纪念馆与战役范围","https://cpc.people.com.cn/GB/64176/64180/2534049.html"];
const theaters = ["徐州广电 · 碾庄、双堆集、陈官庄三处主战场","https://news.jstv.com/a/20190114/1547444917984.shtml"];
const archives = ["江苏省档案馆 · 淮海支前档案及民工名册","https://www.dajs.gov.cn/attach/0/73df62aec5664c068b590caf9873176f.pdf#page=1"];
const handoff = ["江苏省档案馆 · 担架总队行军路线服务地点略图及伤员转运","https://www.dajs.gov.cn/art/2021/8/10/art_170_1618.html"];
const zhu = ["人民网江苏 · 宿迁女民工朱永兰的支前经历","http://js.people.com.cn/n2/2021/0525/c360303-34742605.html"];
const farm = ["江苏省妇联 · 董力生战后从事农业机械化工作","https://www.jswomen.com.cn/cmsshow/info?classid=175&id=I22070709061858204064"];
const jiang = ["重庆市档案馆 · 追寻江竹筠的革命足迹","https://jda.cq.gov.cn/web/article/web/content_1461773373587075072.html"];

const places = {
  wenshui:place("山西文水 · 云周西村",[112.1946,37.3966],wenshui,"上一回的村庄，今刘胡兰村。","left"),
  chengtou:place("赣榆城头镇 · 中青墩村",[118.98785,34.88448],villageMap,"以董青墩聚落定位中青墩村旧地。故居及支前纪念馆在村内，图点为村域。","left"),
  coast:place("赣榆海岸 · 海州湾一带",[119.237,34.834],chengtou,"现代海岸作为方位参照，不还原当年岸线。","right"),
  mengliang:place("孟良崮 · 沂蒙山区",[118.14,35.55],biography,"地方记述称董力生曾参加1947年孟良崮战役支前。这里只标战役区域。","left"),
  nianzhuang:place("碾庄 · 徐州以东",[117.784,34.351],theaters,"徐州以东的主战区。图点用碾庄镇约位。","right"),
  xuzhou:place("徐州",[117.185,34.265],civil,"按老城所在区域定位。东为碾庄，西南方向通往宿县及淮河。","left"),
  haizhou:place("海州 · 陇海铁路东段",[119.164,34.574],theaters,"取今海州城区约位，铁路只示方向。","right"),
  lincheng:place("临城 · 津浦铁路北段",[117.254,34.788],civil,"今枣庄薛城一带。","left"),
  suxian:place("宿县 · 津浦铁路南段",[116.983,33.635],civil,"今安徽宿州市埇桥城区一带。","left"),
  shuangdui:place("双堆集 · 徐州西南",[117.109,33.354],theaters,"今安徽淮北濉溪双堆集镇一带。","left"),
  chenguan:place("陈官庄 · 徐州以西",[116.579,34.078],theaters,"今河南永城陈官庄一带，第三阶段战区。","left"),
  suqian:place("宿迁 · 朱永兰家乡一带",[118.275,33.961],zhu,"仅标宿迁。没有替朱永兰指定某一个村或运输终点。","right"),
  guangbei:place("广北农场 · 山东北部一带",[118.60,37.21],guangbeiMap,"图点只标广饶北部区域，学习场地未详。","right"),
  beijing:place("北京 · 中国国家博物馆",[116.401,39.905],cart,"独轮车目前的馆藏地。","right"),
  gele:place("重庆歌乐山 · 电台岚垭一带",[106.419,29.582],jiang,"下一篇的事件区域。","left"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"dong-cart-"+id,bounds,start,compactStart}});
const wide=lens("handoff",[109.8,32.2,121,40.3],[115.2,36.35,.98],[115.4,37.3,.79]);
const home=lens("ganyu",[118.67,34.64,119.40,35.07],[119.046,34.854,1.07],[119.055,34.935,.79]);
const handCarry=lens("mengliang",[117.86,34.57,119.38,35.94],[118.64,35.25,1.04],[118.59,35.55,.78]);
const region=lens("huaihai",[115.87,32.92,119.55,35.59],[117.82,34.32,1.01],[117.81,34.79,.76]);
const workshop=lens("new-work",[115.4,33.5,120.1,39.15],[117.86,36.2,1],[117.817,37.35,.74]);
const memory=lens("visits",[114.5,32.4,120.6,41.4],[117.45,37.35,.91],[117.51,38.54,.75]);
const endView=lens("chongqing",[103.8,26.9,121,38.2],[112.36,32.48,1],[112.2,35.1,.77]);
const base={
  map:"civil-war-advance",segment:0,mapLayout:"dong-cart",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/republic-dong-lisheng.svg",cellSize:96,columns:4,
    roles:["dong","coordinator","zhu","porter"],caption:"人物为身份示意。"},
};
const pin=(cue,place,label,owner="place")=>({type:"city-control",cue,place,label,owner:"dong-"+owner});
const person=(cue,place,name,role,detail,until)=>({
  ...character(cue,place,name,role,detail,until),compact:true,
  cardWidth:Math.max(132,57+name.length*14,55+detail.length*11),
});
const panel=(cue,state,place)=>({type:"dong-cart-visual",cue,state,place,locate:false,panelHeight:155});
const move=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const trace=(cue,from,to,label,tone,traveler=null)=>({
  ...arrow(cue,[from,to],label,"dong-"+tone,traveler),compact:true,priorityLabel:true,directionOverall:true,
});

export function dongLishengEpisode() {
  return episode(places,[
    {
      ...base,...wide,phase:"opening",when:"1948年 · 从晋中转到苏北",area:"山西文水 / 江苏赣榆",
      heading:"从村南的遗物，转到赣榆的一辆车",
      caption:"文水到赣榆 · 导览视线转场",sites:["wenshui","chengtou"],
      opening:"从山西文水往东南看，故事落在苏北沿海的赣榆。",
      spoken:[
        say("上一回在文水，我们沿着三样小东西回看一座村。现在地图往东南走，到黄海边的赣榆。一九四八年，有人从这里推着独轮车去支前。","context"),
        say("支前，就是在打仗的时候，百姓编成队伍，帮忙运物资、送伤员。推这辆车的人，是赣榆的董力生。"),
      ],
      actions:[
        pin(null,"wenshui","文水 · 上一回"),panel(null,"wenshui","wenshui"),
        move("往东南走",[118.5,34.70,1.03],[118.67,35.44,.82],"从山西向东南转到黄海边。"),
        pin("到黄海边的赣榆","chengtou","赣榆城头镇一带","focus"),panel("到黄海边的赣榆","coast","chengtou"),
        panel("支前，就是","tasks","chengtou"),
      ],sources:[wenshui,cart,archives,ganyu],
    },
    {
      ...base,...home,phase:"opening",when:"抗战期间 · 赣榆",area:"城头镇 / 海州湾",
      heading:"会开荒、会运盐，董力生在村里先学着组织人",
      caption:"城头镇与海边 · 今地参照",sites:["chengtou","coast"],
      opening:"中青墩村在赣榆城头镇，海在它东面。抗战时，她从识字班走到互助组。",
      spoken:[
        say("董力生是赣榆中青墩村人。抗战时县里办识字班，她带头报名。给她起名的，是县妇女救国会会长王新宇。"),
        say("后来她和乡亲一起开荒，也组织互助组去海边运盐。推车、装车、找人搭把手，这些活，她在走去前线以前就做过。"),
      ],
      actions:[
        pin(null,"chengtou","赣榆 · 中青墩村所在区域","focus"),
        person(null,"chengtou","董力生","dong","赣榆中青墩村人","王新宇"),
        panel("识字班","literacy","chengtou"),
        person("王新宇","chengtou","王新宇","coordinator","县妇女救国会会长","一起开荒"),
        panel("一起开荒","fields","chengtou"),
        pin("海边运盐","coast","海州湾 · 东方"),trace("海边运盐","chengtou","coast","向东到海边 · 方位","coast","wheelbarrow"),
        panel("海边运盐","salt","chengtou"),
      ],sources:[biography,ganyu,chengtou],
    },
    {
      ...base,...handCarry,phase:"action",when:"1947年 · 孟良崮战役支前",area:"赣榆 / 沂蒙山区",
      heading:"去淮海以前，她先在沂蒙山区抬过担架",
      caption:"赣榆至孟良崮 · 只标方向",sites:["chengtou","mengliang"],
      opening:"地方记述将这次担架支前放在孟良崮战役。它发生在淮海运粮之前。",
      spoken:[
        say("当时还有一件事，地方记述得很清楚。竹庭县，就是后来恢复赣榆县名的地方。县里组织担架队去沂蒙山区，董力生先报名，最后也跟上了队伍。"),
        say("在孟良崮一带，她和同伴一起把伤员从山里抬下来。这个故事后来也有电影演绎。地图只标战役区域，担架具体走过哪条山路，材料没有交代。"),
      ],
      actions:[
        pin(null,"chengtou","竹庭县 · 今赣榆一带"),
        panel("组织担架队","stretcher","chengtou"),
        pin("去沂蒙山区","mengliang","沂蒙山区 · 孟良崮","focus"),
        trace("去沂蒙山区","chengtou","mengliang","向西北 · 地区方位","carry"),
        person("董力生先报名","mengliang","董力生","dong","参加竹庭县担架队"),
        panel("抬下来","carry","mengliang"),panel("电影演绎","retold","mengliang"),
      ],sources:[biography,ganyu,archives],
    },
    {
      ...base,...region,phase:"action",when:"1948年秋冬 · 淮海战役",area:"赣榆 / 徐州及苏鲁豫皖交界",
      heading:"到淮海，先看赣榆与徐州隔着多远",
      caption:"战区依次呈现 · 铁路线只示方向",sites:["chengtou","xuzhou","nianzhuang","shuangdui","chenguan"],
      opening:"徐州是两条铁路的交会地。从赣榆看，战区在西面。",
      spoken:[
        say("到一九四八年秋，国民党军在徐州周围集中，华东和中原两支野战军在这一带与它交战。先看徐州，它是东西向陇海铁路和南北向津浦铁路的交会处。"),
        say("战事先集中在徐州东面的碾庄一带，后来到西南的双堆集、西边的陈官庄。赣榆在徐州以东、靠近海边。走去前线，粮食和物资要一直往内地送。"),
      ],
      actions:[
        pin(null,"chengtou","赣榆 · 战区以东"),
        pin("国民党军在徐州","xuzhou","徐州 · 国民党军集结地","pressure"),
        {type:"route",cue:"陇海铁路",paths:[["xuzhou","haizhou"]],approximate:true,direction:"陇海铁路",tone:"dong-longhai"},
        {type:"route",cue:"津浦铁路",paths:[["lincheng","xuzhou","suxian"]],approximate:true,direction:"津浦铁路",tone:"dong-jinpu"},
        panel("陇海铁路","rail","xuzhou"),
        pin("东面的碾庄","nianzhuang","碾庄 · 徐州以东","focus"),panel("东面的碾庄","nianzhuang","nianzhuang"),
        pin("西南的双堆集","shuangdui","双堆集 · 徐州西南","focus"),panel("西南的双堆集","shuangdui","shuangdui"),
        pin("西边的陈官庄","chenguan","陈官庄 · 徐州以西","focus"),panel("西边的陈官庄","chenguan","chenguan"),
        panel("赣榆在徐州以东","west","chengtou"),
      ],sources:[civil,theaters,archives,biography],
    },
    {
      ...base,...region,phase:"action",when:"1948年冬 · 滨海支前",area:"赣榆 / 淮海战役地区",
      heading:"董力生推车向西，车上的粮卸下，还要再装",
      caption:"赣榆向西 · 示支前大势，个人行程未详",sites:["chengtou","xuzhou","nianzhuang"],
      opening:"路线取赣榆往战区的方向。出了村具体走过哪些地方，馆藏说明没有记录。",
      spoken:[
        say("赣榆动员民工编成小车队。董力生这回带的是一辆木制独轮车。和乡亲出发后，她跟着队伍往西，先推粮食，送到收粮的地方。"),
        say("地方记述里，粮食入仓以后，她和队友又去运弹药。国博藏品说这辆车运过这两类物资。沿途经过哪些村、哪一站是谁接手，暂时不能从这辆车上知道。"),
      ],
      actions:[
        pin(null,"chengtou","赣榆 · 小车队出发","focus"),
        person("董力生这回","chengtou","董力生","dong","赣榆支前民工"),
        panel("木制独轮车","structure","chengtou"),
        pin("跟着队伍往西","xuzhou","徐州周边 · 支前方向"),
        { ...trace("跟着队伍往西","chengtou","xuzhou","向西 · 运粮方向示意","west","wheelbarrow"),
          via:{chengtou:"跟着队伍往西",xuzhou:"送到收粮的地方"},channelClearance:13 },
        panel("先推粮食","grain","chengtou"),panel("粮食入仓以后","depot","xuzhou"),
        panel("又去运弹药","reload","xuzhou"),panel("国博藏品","attribution","xuzhou"),
      ],sources:[biography,cart,archives],
    },
    {
      ...base,...region,phase:"action",when:"1948—1949年 · 淮海各地支前",area:"宿迁 / 淮海战役地区",
      heading:"另一支车队从宿迁来，担架队又把伤员往后送",
      caption:"队伍的出发区域与接力示意",sites:["suqian","xuzhou","chengtou"],
      opening:"朱永兰是另一位有记录的女民工。转运站的职能见省档案馆的担架总队资料。",
      spoken:[
        say("支前的女民工里，还有宿迁的朱永兰。她和队友也推车送米。报道记得，她磨坏了鞋子，后来光脚赶路，和队伍一起把米送到部队宿营地。"),
        say("同一时候，有车往前送物资，也有担架从战区把伤员送往后方。江苏省档案馆的略图上，能看到转运总站和分站。有人送一程，有人在下一站接。"),
      ],
      actions:[
        pin(null,"xuzhou","淮海战役区"),
        pin("宿迁的朱永兰","suqian","宿迁 · 另一支队伍来源","focus"),
        person("宿迁的朱永兰","suqian","朱永兰","zhu","宿迁支前女民工"),
        trace("推车送米","suqian","xuzhou","向战区送米 · 方位示意","rice","wheelbarrow"),
        panel("推车送米","zhu","suqian"),panel("光脚赶路","feet","suqian"),
        panel("把伤员送往后方","relay","xuzhou"),
        panel("转运总站和分站","stations","xuzhou"),panel("下一站接","hands","xuzhou"),
      ],sources:[zhu,handoff,archives],
    },
    {
      ...base,...region,phase:"resolution",when:"1949年初 · 战役结束",area:"淮海战役地区 / 赣榆",
      heading:"战事结束，民工返乡，国博后来留下了用车人的名字",
      caption:"支前记录 · 馆藏与个人经历",sites:["xuzhou","chengtou"],
      opening:"旧档案留下队伍的调配与复员。藏品登记保留了这辆车的用车人。",
      spoken:[
        say("一九四九年初，淮海战役结束。地方记载，从赣榆动员出来的支前民工陆续复员回县。有人被记下功劳，董力生被评为支前模范。","resolution"),
        say("她用过的那辆车后来成为馆藏。车和登记放在一起，才能把当时的运送工作连到一个有名字的人。","memory"),
      ],
      actions:[
        pin(null,"xuzhou","淮海战役区"),panel("淮海战役结束","end-war","xuzhou"),
        pin("陆续复员回县","chengtou","赣榆 · 复员去向","focus"),
        trace("陆续复员回县","xuzhou","chengtou","向东返乡 · 地区方位","home"),
        panel("陆续复员回县","return","chengtou"),
        person("董力生被评为","chengtou","董力生","dong","支前模范"),
        panel("支前模范","honor","chengtou"),panel("后来成为馆藏","attribution","chengtou"),
      ],sources:[biography,cart,archives],
    },
    {
      ...base,...workshop,phase:"aftermath",when:"1950年代初 · 农业生产",area:"赣榆 / 山东广北农场一带",
      heading:"推过独轮车的人，后来开起拖拉机",
      caption:"广北农场 · 历史场区约位",sites:["chengtou","guangbei"],
      opening:"这一幕向北转到山东广北农场一带。近图标的是学习地点的大致区域。",
      spoken:[
        say("董力生回到生产工作中。地方记载，她去山东广北农场学开拖拉机。以前她用两手扶稳一辆推车，现在她学着驾驶机器下田。"),
        say("后来，她一直在农业机械化岗位上工作，也教别的学员开车。战时推车送粮，战后带人学新工具，这是同一个人接着做的事。","memory"),
      ],
      actions:[
        pin(null,"chengtou","赣榆 · 家乡"),
        pin("山东广北农场","guangbei","广北农场 · 山东北部一带","focus"),
        person("山东广北农场","guangbei","董力生","dong","学开拖拉机的农场职工"),
        panel("学开拖拉机","tractor","guangbei"),panel("也教别的学员","students","guangbei"),
      ],sources:[farm,biography,guangbeiMap],
    },
    {
      ...base,...memory,phase:"aftermath",when:"今日寻迹",area:"赣榆中青墩村 / 北京国家博物馆",
      heading:"家乡能找见故居，北京能查到她用过的车",
      caption:"两处寻迹 · 与活动路线分开",sites:["chengtou","beijing"],
      opening:"纪念馆和故居在赣榆，原车由国家博物馆收藏。看图可按这两个地点寻访。",
      spoken:[
        say("今天去赣榆中青墩村，可以找见董力生故居和赣榆人民支前纪念馆。她用过的那辆独轮车，在北京的中国国家博物馆能查到馆藏记录。","memory"),
        say("再看车轮，就能想到同一时期那些推车、抬担架、在中途接手的人。车留下来了，许多人的名字还在各自县里的档案里。"),
      ],
      actions:[
        pin(null,"chengtou","赣榆 · 故居和支前纪念馆","focus"),
        panel("董力生故居","memorial","chengtou"),
        pin("中国国家博物馆","beijing","北京 · 中国国家博物馆","focus"),
        panel("中国国家博物馆","attribution","beijing"),panel("各自县里的档案","records","beijing"),
      ],sources:[ganyu,cart,archives],
    },
    {
      ...base,...endView,phase:"aftermath",when:"下一篇 · 回到1949年",area:"江苏赣榆 / 重庆歌乐山",
      heading:"由一件留下的物证，接到重庆狱中的一封家书",
      caption:"赣榆至重庆 · 导览视线转场",sites:["chengtou","gele"],
      opening:"把时间拨回1949年，地图转到重庆歌乐山。下一篇读江竹筠在狱中写的信。",
      spoken:[
        say("这辆车讲的是许多人怎样把东西送出去。下一篇把时间拨回一九四九年，地图从苏北转向西南的重庆。","memory"),
        say("在歌乐山一带，江竹筠从狱中写出一封信，托付家人照看孩子。","transition"),
      ],
      actions:[
        pin(null,"chengtou","赣榆 · 上一站"),panel(null,"structure","chengtou"),
        move("转向西南的重庆",[106.62,29.86,1.06],[106.6,32.41,.78],"从苏北向西南转到重庆。"),
        pin("歌乐山一带","gele","重庆 · 歌乐山","focus"),
        panel("江竹筠","next","gele"),
      ],sources:[cart,jiang],relatedStories:[link("emotion-v4-jiang-zhuyun","江竹筠的狱中家书")],
    },
  ],{eraLabel:"民国 · 淮海战役",shortLabels:true});
}
