import {arrow, character, episode, link, original, place, say} from "./pre-qin-episode-tools.mjs";

export const wangShunyouId = "emotion-folk-wang-shunyou";
export const wangShunyouTitle = "王顺友和木里的马班邮路 · 信送到门前";

const teacher = ["《人民日报》· 支月英在奉新山区任教", "https://paper.people.com.cn/rmrbwap/html/2021-12/03/nw.D110000renmrb_20211203_2-07.htm"];
const post = ["中国邮政 · 王顺友从业记录与三十二年马班邮路", "https://www.chinapost.com.cn/cn/report/2105/14822-1.htm"];
const rounds = ["《中国邮政报》· 接父亲邮班、沿线乡镇及往返班期", "https://www.chinapost.com.cn/newspaper/epaper/html/2021-06/11/content_134661.htm"];
const writer = ["新华社 · 白碉乡的两封录取通知书与村民托寄", "https://www.xinhuanet.com/politics/2021-05/31/c_1127510700.htm"];
const snow = ["《中国邮政报》· 王银海回忆随父亲走雪路", "https://www.chinapost.com.cn/newspaper/epaper/page/1/2021-06-16/02/78531623813746513.pdf#page=1"];
const handoff = ["《中国邮政报》· 王银海2006年入职和代父送信", "https://www.chinapost.com.cn/newspaper/epaper/page/1/2021-06-18/02/58171623988377808.pdf#page=1"];
const routeRecord = ["中国邮政 · 王家回忆从县城经白碉、三桷垭到倮波", "https://www.chinapost.com.cn/cn/report/2302/0183-1.htm"];
const road = ["《人民日报》· 三桷垭公路通车、邮路和通信变化", "https://cpc.people.com.cn/n1/2022/0501/c64387-32412849.html"];
const later = ["《四川日报》· 王银海、许刚与何勇送录取通知书", "https://epaper.scdaily.cn/shtml/scrb/20240823/1017061.html"];
const notebook = ["中国邮政转载四川新闻网 · 歌词本、何勇与张小清", "https://www.chinapost.com.cn/cn/report/2409/7183-1.htm"];
const placesRecord = ["《木里藏族自治县年鉴（2021）》· 白碉及周边乡镇", "https://www.scnup.com/ebook/e8519c3515024be590f9ad7cb2793011/files/basic-html/page323.html"];
const divisions = ["区划地名网 · 白碉、三桷垭和倮波的行政区划", "https://www.xzqh.org/html/show/sc/42336.html"];
const island = ["国家公布《我国部分海域海岛标准名称》· 开山岛", "https://www.gov.cn/xinwen/2018-06/08/5297114/files/c598d7ab3259486b846cb4f0777ce44c.pdf#page=36"];

const places = {
  fengxin: place("江西奉新 · 上一篇", [115.2571,28.8013], teacher, "沿用上篇澡下镇区域定位。箭头为导览转场。", "right"),
  muli: place("木里县城 · 今乔瓦镇一带", [101.279,27.929], routeRecord, "按今县城约位，老邮局未作确址。", "left"),
  baidiao: place("白碉乡 · 今白碉苗族乡一带", [101.459,28.054], placesRecord, "按乡镇地名位置约标。两封通知书的收件人住处未定位。", "right"),
  sanjueya: place("三桷垭乡（亦写三桷桠乡）", [101.489,28.088], divisions, "按乡镇地名位置约标。公路及旧邮路只说明相互关系。", "right"),
  luobo: place("倮波乡一带", [101.60,28.31], divisions, "按倮波乡瓦岗村所在区域约标。乡内交接点未定位。", "left"),
  donglonggou: place("洞龙沟村 · 张小清收信所在村", [101.360,28.130], later, "白碉乡内的村庄约位。地图不标收件人的家址。", "left"),
  island: place("江苏连云港外海 · 开山岛", [119.872,34.530], island, "按标准海岛位置标示，线为导览转场。", "right"),
};

const lens = (id,bounds,start,compactStart) => ({
  regionalCamera:{id:"wang-shunyou-"+id,bounds,start,compactStart},
});
const west = lens("west",[98.6,23.6,118.3,33.3],[108.0,28.3,.99],[108.0,28.38,.84]);
const local = lens("local",[101.12,27.82,101.76,28.47],[101.46,28.12,.99],[101.45,28.15,.83]);
const baidiaoLens = lens("baidiao",[101.18,27.82,101.60,28.27],[101.395,28.04,.99],[101.39,28.07,.86]);
const coast = lens("coast",[98.8,24.6,123.4,38.2],[110.5,31.85,.97],[110.5,31.8,.84]);

const common = {
  map:"today", segment:0, physical_map:true, prioritizeCityLabels:true, mapLayout:"wang-shunyou",
  eraLabel:"当代 · 木里马班邮路", contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-wang-shunyou.svg?v=1",cellSize:96,columns:3,
    roles:["wang","son","he","xu"],caption:"人物为角色示意。马匹、山路、信封与邮车均按记述绘制。"},
};
const pin = (cue,place,label,owner="mail-stop") => ({type:"city-control",cue,place,label,owner});
const panel = (cue,state,place="muli",avoidPlaces=[place]) =>
  ({type:"wang-shunyou-visual",cue,state,place,avoidPlaces,locate:false,panelHeight:162});
const cast = (cue,place,name,role,detail,until) =>
  ({...character(cue,place,name,role,detail,until),slot:role,compact:true,cardWidth:128});
const route = (cue,path,direction,traveler="direction",tone="mail-pass",until) =>
  ({...arrow(cue,path,direction,tone,traveler,until),compact:true,priorityLabel:true,directionOverall:true,travelerCount:1});
const town = cue => pin(cue,"muli","木里县城 · 邮件起点");
const white = cue => pin(cue,"baidiao","白碉乡","mail-destination");
const pass = cue => pin(cue,"sanjueya","三桷垭乡");
const lobo = cue => pin(cue,"luobo","倮波乡");
const corridor = ["muli","baidiao","sanjueya","luobo"];
const routeNote = "乡镇约位。虚线连起文献所记站点，旧道走法未作确址。";
const trace = (cue,from,to) => ({type:"route",cue,paths:[[from,to]],approximate:true,steady:true,tone:"mail-past"});

export function wangShunyouEpisode(quote) {
  return episode(places,[
    {
      ...common,...west,phase:"opening",heading:"从奉新的课本，转到木里的邮包",when:"1980年代 · 江西到四川",
      area:"江西奉新 / 四川凉山木里",sites:["fengxin","muli"],opening:"向西的箭头是篇间转场。",
      spoken:[
        say("上一站，在江西奉新，老师得沿着山路把课本挑到学校。现在跟着地图往西，到四川凉山的木里。这里也有人一次次走山路，他带的是乡亲等着的信。"),
        say("木里在四川西南，山高谷深，许多人家散住在山里。那时不少地方没有公路和电话，家信、报纸和通知要靠人牵马驮着，一班一班送进去，这就叫马班邮路。"),
      ],
      actions:[
        pin(null,"fengxin","江西奉新 · 上一篇","mail-neutral"),
        panel("把课本挑到学校","books","fengxin",["fengxin","muli"]),
        route("跟着地图往西",["fengxin","muli"],"向西到四川木里 · 导览转场"),
        town("到四川凉山的木里"),
        panel("山高谷深","valley","muli",["fengxin","muli"]),
        panel("一班一班送进去","schedule","muli",["fengxin","muli"]),
      ],sources:[teacher,writer,snow,routeRecord],
    },
    {
      ...common,...local,phase:"opening",heading:"父亲走不动了，他接过缰绳和邮班",
      when:"1985年 · 王顺友接班",area:"木里县城 / 白碉 / 三桷垭 / 倮波",sites:corridor,
      opening:routeNote,
      spoken:[
        say("按中国邮政的记录，一九八五年，没满二十岁的王顺友从父亲手里接过邮班。图上先看一条他常走的线，从木里县城取件，往白碉乡、三桷垭乡，再到倮波乡。"),
        say("一个来回常要走将近两周。马背上除了邮包，还有衣服和干粮。负担重的时候，他就牵着马，自己走。"),
      ],
      actions:[
        town(null),cast("没满二十岁的王顺友","muli","王顺友","wang","接父亲邮班"),
        panel("从父亲手里接过邮班","reins"),
        route("从木里县城取件",["muli","baidiao"],"东北向白碉 · 旧邮路示意","horse","mail-pass","往白碉乡"),
        white("往白碉乡"),trace("往白碉乡","muli","baidiao"),
        route("三桷垭乡",["baidiao","sanjueya"],"接向三桷垭 · 旧邮路示意","horse","mail-pass","再到倮波乡"),
        pass("三桷垭乡"),
        trace("再到倮波乡","baidiao","sanjueya"),
        route("再到倮波乡",["sanjueya","luobo"],"向北到倮波 · 旧邮路示意","horse"),lobo("再到倮波乡"),
        panel("一个来回常要走将近两周","rounds","muli",corridor),
        panel("还有衣服和干粮","saddle","muli",corridor),
        panel("他就牵着马","walk","muli",corridor),
      ],sources:[rounds,post,routeRecord,divisions,placesRecord,snow],
    },
    {
      ...common,...baidiaoLens,phase:"action",heading:"跟着父亲走一班，儿子才知道这条路多难",
      when:"王银海少年时 · 一次冬季邮班",area:"木里县城至白碉乡一带",sites:["muli","baidiao"],opening:routeNote+" 王银海回忆的雪山没有作单独定位。",
      spoken:[
        say("王银海小时候，总觉得父亲一到送信就好多天不在家。一次寒假，他跟着父亲天没亮就出发。路上，他累了就骑一会儿，父亲看马也累了，又把他扶下来一起走。"),
        say("翻一座山时，雪埋到他的膝盖。几天后，父子到了白碉。乡亲见他们送来信，都很高兴。王银海累得走不动，父亲告诉他，这一班才走了一小段。"),
      ],
      actions:[
        town(null),cast("王银海小时候","muli","王银海","son","少年时随父走班"),
        cast("跟着父亲天没亮","muli","王顺友","wang","牵马送信"),
        panel("天没亮就出发","predawn"),
        panel("他累了就骑一会儿","ride"),
        panel("扶下来一起走","dismount"),
        panel("雪埋到他的膝盖","snow"),
        route("父子到了白碉",["muli","baidiao"],"向白碉 · 父子同行走向","horse"),white("父子到了白碉"),
        panel("乡亲见他们送来信","arrival","baidiao",["muli","baidiao"]),
      ],sources:[snow,handoff,routeRecord],
    },
    {
      ...common,...baidiaoLens,phase:"action",heading:"山里人收到来信，也托他把回信带走",
      when:"马班邮路上的日常",area:"白碉乡及沿途山村",sites:["muli","baidiao"],opening:"房屋只表示沿途散居的人家。寄信的家门与具体支路未作确址。",
      spoken:[
        say("当时送到乡里就算交差，王顺友常多走一段，把信送到乡亲家里。有人在路边等他，手里拿着写好的信和包裹，托他带回县城寄出去。"),
        say("碰到有人缺盐、茶叶或药，他有时也帮着捎。他向里送进一趟消息，折回去又带出一趟。"),
      ],
      actions:[
        town(null),white(null),
        panel("把信送到乡亲家里","door","baidiao",["muli","baidiao"]),
        panel("写好的信和包裹","outbox","baidiao",["muli","baidiao"]),
        route("带回县城寄出去",["baidiao","muli"],"西南向县城 · 代寄回信","letter","mail-return"),
        panel("缺盐、茶叶或药","goods","baidiao",["muli","baidiao"]),
      ],sources:[writer,handoff],
    },
    {
      ...common,...baidiaoLens,phase:"resolution",heading:"两封录取通知书，护着送过被雨冲坏的路",
      when:"1998年8月 · 白碉",area:"木里县城 / 白碉乡",sites:["muli","baidiao"],
      opening:"暴雨、断路和送信按新华社记者追访制作示意。改行的路和两家地址未作确址。",
      spoken:[
        say("一九九八年八月，暴雨和泥石流冲坏了去白碉的路。这个班原可以等，可邮包里有两封大学录取通知书，一封给海旭燕，一封给益争拉初。王顺友怕耽误她们入学，还是去了。","resolution"),
        say("他把纸用塑料袋包紧，揣在怀里。照家里人回忆，送到门口时，他身上都是水和泥，腿上还带着伤。拆开的通知书却没湿。后来，这两个姑娘都大学毕业，参加了工作。","resolution"),
      ],
      actions:[
        town(null),white(null),panel("泥石流冲坏了去白碉的路","rain","baidiao",["muli","baidiao"]),
        panel("两封大学录取通知书","two-letters","muli",["muli","baidiao"]),
        route("王顺友怕耽误她们入学",["muli","baidiao"],"前往白碉 · 具体走法不详","horse"),
        panel("用塑料袋包紧","wrap","muli",["muli","baidiao"]),
        panel("送到门口时","deliver","baidiao",["muli","baidiao"]),
        panel("这两个姑娘都大学毕业","graduates","baidiao",["muli","baidiao"]),
      ],sources:[writer,rounds,notebook,placesRecord],
    },
    {
      ...common,...local,phase:"aftermath",heading:"儿子先代父亲走邮班，后来山里通了公路",
      when:"2006年、2017年 · 山路逐渐换成公路",area:"白碉 / 三桷垭 / 倮波",sites:corridor,
      opening:routeNote+" 公路变化按通车节点讲，画面中的路面是示意。",
      spoken:[
        say("二〇〇六年，王银海也进了木里邮政。父亲有事外出时，他会替父亲牵马走班。王顺友在这条路上送了三十二年。","memory"),
        say("二〇一七年，三桷垭乡通了公路，是木里最后一个通公路的乡。各处路况一步步改变，邮递员改骑摩托、开邮车，能打电话的地方，也可以提前联系收件人。","memory"),
      ],
      actions:[
        town(null),white(null),lobo(null),
        cast("王银海也进了木里邮政","muli","王银海","son","2006年入职"),
        panel("替父亲牵马走班","hand-off","muli",corridor),
        panel("送了三十二年","years","muli",corridor),
        pass("三桷垭乡"),panel("三桷垭乡通了公路","road","sanjueya",corridor),
        panel("改骑摩托、开邮车","engine","sanjueya",corridor),
        panel("提前联系收件人","call","sanjueya",corridor),
      ],sources:[post,handoff,road,snow],
    },
    {
      ...common,...baidiaoLens,phase:"aftermath",heading:"邮车能进山，还要走到收信人的门前",
      when:"2024年 · 白碉乡洞龙沟村",area:"木里县城 / 白碉乡洞龙沟村",sites:["muli","baidiao","donglonggou"],
      opening:"洞龙沟按村庄区域定位。连线只示县城与投递村庄的方位。李阿庆收件地未标，街道及家门未作确址。",
      spoken:[
        say("二〇二四年，王银海、同事许刚和乡邮员何勇一起进山送录取通知书。这一次邮车能走得更远，到了车进不去的地方，人还得下车走。","memory"),
        say("他们把西华大学的通知书交给李阿庆。又开了三个多小时，到白碉乡洞龙沟村。那里，张小清从何勇手里接到自己的通知书。人和车换了，等信的人还是在山里。","memory"),
      ],
      actions:[
        town(null),white(null),
        cast("王银海、同事许刚","muli","王银海","son","继续参与乡村投递","又开了三个多小时"),
        cast("同事许刚","muli","许刚","xu","木里邮政","又开了三个多小时"),
        cast("乡邮员何勇","muli","何勇","he","走过旧马班","那里，张小清"),
        panel("这一次邮车能走得更远","truck","muli",["muli","baidiao","donglonggou"]),
        panel("人还得下车走","last-mile","muli",["muli","baidiao","donglonggou"]),
        panel("交给李阿庆","li-letter","muli",["muli","baidiao","donglonggou"]),
        route("一起进山送录取通知书",["muli","donglonggou"],"从县城到投递村庄 · 方位示意","truck","mail-drive"),
        pin("洞龙沟村","donglonggou","洞龙沟村 · 张小清收信","mail-destination"),
        cast("张小清从何勇手里","donglonggou","何勇","he","给张小清送信"),
        panel("张小清从何勇手里","zhang-letter","donglonggou",["muli","baidiao","donglonggou"]),
      ],sources:[later,notebook,divisions],
    },
    {
      ...common,...coast,phase:"aftermath",heading:"一本歌词留在家里，另一程往海边去",
      when:"回到木里旧屋 · 再到江苏外海",area:"四川木里 / 江苏开山岛",sites:["muli","island"],
      opening:"从王家的歌词本转到下一篇。向东连线是篇间转场，开山岛按标准海岛位置标示。",
      spoken:[
        say("在王顺友的故居里，还留着一本他手写的山歌歌词。他在山路上唱过的，有这么一句。","memory"),
        say(quote.text,"quote"),
        say("木里有人走山路，把东西捎进村。下一站往东，到江苏连云港外海的开山岛，看看住在岛上的人，要怎么从岸上等来补给。","memory"),
      ],
      actions:[
        town(null),panel("手写的山歌歌词","notebook"),
        original(quote,"下一站往东"),
        route("下一站往东",["muli","island"],"向东到开山岛 · 导览转场"),
        pin("连云港外海的开山岛","island","开山岛 · 下一篇","mail-neutral"),
        panel("从岸上等来补给","next","island",["muli","island"]),
      ],sources:[notebook,post,island],
      relatedStories:[link("civilian-modern-kaishan-island","王继才和王仕花守开山岛")],
    },
  ]);
}
