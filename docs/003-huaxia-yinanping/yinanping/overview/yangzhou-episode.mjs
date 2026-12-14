import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const yangzhouId="city-yangzhou";
export const yangzhouTitle="扬州城破以后 · 找亲人和粮食";

const shi=["《明史》卷二七四 · 史可法、任民育","https://zh.wikisource.org/zh-hans/明史/卷274#史可法"];
const soldiers=["《明史》卷二七二 · 刘肇基、乙邦才、马应魁、庄子固","https://zh.wikisource.org/zh-hans/明史/卷272#刘肇基"];
const campaign=["《清世祖实录》卷十六 · 多铎奏报渡淮、取扬州与南京","https://zh.wikisource.org/zh-hans/清實錄/世祖章皇帝實錄/卷十六"];
const court=["故宫博物院 · 南明弘光政权及其覆灭","https://www.dpm.org.cn/court/event/159031.html"];
const diary=["署王秀楚《扬州十日记》· 传本文字","https://zh.wikisource.org/zh-hans/揚州十日記"];
const manuscript=["日本东北大学附属图书馆 · 《扬州十日记》1853年抄本","https://touda.tohoku.ac.jp/collection/database/library/10050010002087"];
const edition=["甘肃省图书馆 · 《扬州十日记》版本说明","https://www.gslib.com.cn/xstj/content_8930"];
const twoCities=["扬州市委宣传部 · 小秦淮河与扬州新旧两城","https://www.jsxc.gov.cn/whwy/whcc/202510/t20251030_87597.shtml"];
const preservation=["江苏人大 · 扬州古城保护条例（第三条）","https://www.jsrd.gov.cn/qwfb/d_sjfg/201612/t20161207_1191426.shtml"];
const memorial=["扬州运河文化旅游度假区 · 史可法纪念馆","https://www.yzdyhwh.com/shows/16/6.html"];
const memory=["中国社会科学网 · 梅花岭衣冠冢与史公祠","https://www.cass.cn/keyandongtai/shekejijin/202405/t20240517_5751870.shtml"];
const jia=["朱子素《嘉定屠城纪略》传本","https://zh.wikisource.org/zh-hans/嘉定屠城紀略"];

const places={
  beijing:place("北京 · 清廷所在",[116.397,39.912],court,"清军入关后定都北京，与南京弘光朝对读。","left"),
  nanjing:place("南京 · 弘光朝廷",[118.8,32.05],court,"与崇祯篇末坐标一致。早期标南明，篇末随城点易手换色。","left"),
  yangzhou:place("扬州 · 长江北岸",[119.42,32.39],shi,"与前篇扬州过渡点一致，取今古城一带。","right"),
  guidefu:place("归德府 · 今河南商丘",[115.637,34.387],campaign,"多铎奏报称由归德府起行。方位点取今商丘古城一带。","left"),
  sizhou:place("泗州旧址一带 · 淮河边",[118.47,33.03],campaign,"取今盱眙对岸泗州城遗址一带，明代城址与旧桥分别定位，桥址不详。","right"),
  wuchang:place("武昌 · 左良玉出兵方向",[114.31,30.55],court,"左良玉部一度沿长江东下，牵动弘光朝调兵。","left"),
  jiujiang:place("九江 · 沿江节点",[116.00,29.71],court,"左良玉到九江病逝，其子继续领兵向东。","right"),
  gaoyou:place("高邮 · 扬州以北",[119.443,32.785],soldiers,"刘肇基本传载他赶赴扬州时经过高邮，未与妻子儿女相见。","right"),
  guazhou:place("瓜洲一带 · 长江北岸",[119.35,32.22],campaign,"沿用江阴篇方位点，古渡水岸及船队行迹均未复原。","left"),
  zhenjiang:place("镇江 · 长江南岸",[119.45,32.20],court,"清军渡江后攻取镇江，继而逼近南京。","right"),
  westCity:place("明代旧城 · 西侧",[119.428,32.396],twoCities,"旧城在小秦淮河以西，图点仅示城区。史可法所守西门为《明史》记载。","left"),
  eastCity:place("明代新城 · 东侧",[119.444,32.396],twoCities,"新城在小秦淮河以东。传本说王家住在新城东，房屋和藏身处坐标不详。","right"),
  qinhuai:place("小秦淮河 · 新旧城分界",[119.435,32.4],twoCities,"河以西为旧城，以东为新城。近景线条只示格局，不能据此辨认1645年河岸。","left"),
  meihua:place("梅花岭 · 史可法纪念馆",[119.433,32.407],memorial,"广储门外街24号，图点取纪念馆所在街区。","left"),
  jiading:place("嘉定 · 长江口南侧",[121.25,31.39],jia,"接到下一篇。位置取今上海嘉定旧城一带。","right"),
};

const base={map:"qing-south",segment:0,physical_map:false,mapLayout:"yangzhou",prioritizeCityLabels:true,
  characterArt:{src:"assets/tour/portraits/ming-liaodong-refugees.svg",cellSize:96,columns:4,
    roles:["general","official","resident","army"],caption:"人物为身份示意"}};
const camera=(id,bounds,start,compactStart)=>({regionalCamera:{id:yangzhouId+"-"+id,bounds,start,compactStart}});
const whole=camera("south",[107,26.0,127.7,43.2],[117.3,35.7,1.01],[117.5,35.7,.92]);
const advance=camera("advance",[111.7,27.8,123.6,36.7],[117.42,32.75,1.04],[117.4,32.93,.91]);
const near=camera("lower-river",[117.25,30.9,120.65,33.51],[119.03,32.40,1.02],[119.09,32.43,.92]);
const local={
  physical_map:true,map:"qing-south",segment:0,
  ...camera("old-town",[119.394,32.373,119.477,32.427],[119.436,32.395,1.08],[119.436,32.399,.96]),
  initialTerritories:[],contextMap:{replaceTerritories:true,references:[]},
  fullMapContext:{contextMap:null,initialTerritories:undefined},
  // Simplified orientation based on the protected historic district and the Little Qinhuai dividing the two towns.
  cityPlan:[
    {part:"old",outline:[[119.422,32.390],[119.423,32.406],[119.435,32.404],[119.435,32.388],[119.430,32.3875]]},
    {part:"new",outline:[[119.435,32.388],[119.435,32.404],[119.443,32.407],[119.45,32.404],[119.452,32.392],[119.448,32.388]]},
  ],
  waterways:[[[119.435,32.405],[119.4348,32.401],[119.435,32.397],[119.4353,32.392],[119.435,32.3875]]],
};
const delta=camera("delta",[117.95,30.44,122.75,33.48],[119.96,31.97,1.08],[119.82,32.04,.94]);
const mark=(cue,point,label,owner="nanming")=>({type:"city-control",cue,place:point,label,owner});
const header=(cue,guidance,view)=>({...callout(cue,guidance),...(view&&{view})});
const art=(cue,state,point="yangzhou")=>({type:"yangzhou-visual",cue,state,place:point,locate:false,panelHeight:130});
const move=(cue,path,label,tone="advance",traveler="column",until)=>
  ({...arrow(cue,path,label,tone,traveler,until),compact:true,directionOverall:true,priorityLabel:true,travelMs:3450});
const historic="1645年前期形势取疆域导览年例 · 城点随史事换色";
const closeMap="明清古城轮廓、小秦淮河为方位示意 · 居民行迹未详";

export function yangzhouEpisode(){
  return episode(places,[
    {
      ...base,...whole,phase:"opening",when:"1644—1645年 · 清与南明弘光",area:"北京 / 南京 / 扬州",
      heading:"北京变了旗号，扬州还在守南京的江北",
      opening:"从崇祯篇末的南京接过来，沿长江往东北找扬州，再拉远看北京。",
      caption:historic,sites:["beijing","nanjing","yangzhou"],
      spoken:[
        say("上一篇停在南京。北京被清军接掌后，明朝宗室福王朱由崧在南京建立弘光朝。沿长江向东北看，北岸有一座扬州。这里靠着运河，往南便是渡江口。过了江，清军就能进逼南京。","context"),
        say("来守扬州的是史可法。他原是南京的兵部尚书，后来受命督师江北，也就是在长江以北调兵布防。江北几支军队各有主将，听调不一，有时还彼此交战。南京和扬州隔着一条江，援兵却没那么容易调来。","context"),
      ],
      actions:[
        mark(null,"nanjing","南京 · 弘光朝廷"),
        mark("北京被清军接掌","beijing","北京 · 清","qing"),
        header("沿长江向东北看","从南京往东北，扬州在长江北岸",[119.27,33.42,1.35]),
        mark("北岸有一座扬州","yangzhou","扬州 · 长江北岸"),
        mark("渡江口","guazhou","瓜洲 · 渡江口","reference"),
        character("来守扬州的是","yangzhou","史可法","official","受命督师江北"),
        art("江北几支军队","commands"),
      ],
      sources:[court,shi,campaign,twoCities],
    },
    {
      ...base,...advance,phase:"action",when:"1645年农历四月 · 北军渡淮",area:"归德 / 泗州 / 扬州 · 上游武昌",
      heading:"清军从归德往东南，渡淮逼近扬州",
      opening:"分看淮河来兵和长江上游的内争，地图只连接有记录的节点。",
      caption:"归德、泗州、扬州依多铎奏报 · 线示方向",sites:["guidefu","sizhou","yangzhou","wuchang","jiujiang","nanjing"],
      spoken:[
        say("一六四五年春，清豫亲王多铎率军南下。按《清世祖实录》所载奏报，军队从归德府出发，也就是今天的商丘一带，往东南到泗州附近。清军渡过淮河，再向扬州逼近。"),
        say("这个时候，另一支兵从武昌沿长江东下。那是南明将领左良玉的部队。左良玉在九江病死，儿子左梦庚接着进兵。南京朝廷抽兵防他们，史可法请求增援，没能得到南京调来的兵。"),
      ],
      actions:[
        mark(null,"nanjing","南京 · 弘光朝廷"),
        mark(null,"yangzhou","扬州 · 史可法督师"),
        mark("从归德府出发","guidefu","归德 · 今商丘","qing"),
        character("清豫亲王多铎","guidefu","多铎","general","率清兵向南","往东南到泗州"),
        move("往东南到泗州",["guidefu","sizhou"],"归德 ↘ 泗州一带","advance","column","清军渡过淮河"),
        mark("到泗州附近","sizhou","泗州一带 · 淮河","reference"),
        move("清军渡过淮河",["sizhou","yangzhou"],"清军渡淮 ↓ 扬州","advance","column","另一支兵"),
        mark("从武昌沿长江东下","wuchang","武昌 · 左良玉所部","other"),
        move("沿长江东下",["wuchang","jiujiang","nanjing"],"武昌 → 九江 → 南京方向","other","boat","南京朝廷抽兵"),
        mark("左良玉在九江病死","jiujiang","九江 · 左梦庚接兵","other"),
        art("史可法请求增援","noReinforcement"),
      ],
      sources:[court,shi,campaign],
    },
    {
      ...base,...near,phase:"action",when:"1645年农历四月 · 围城前后",area:"高邮 / 扬州旧城",
      heading:"有人离城，有人从城外赶来",
      opening:"城内求援、百姓找船、刘肇基赶到，分别交代。",
      caption:"援军按高邮到城的方向示意 · 百姓去处未详",sites:["gaoyou","yangzhou"],
      spoken:[
        say("史可法赶回扬州，向各镇发文书求援。《明史》还记了一场出逃。有人误传另一队人马要来，城中居民从城门涌出，船很快就找不到了。他们各自逃到哪里，书里没有写。"),
        say("《明史》另有刘肇基的传记。他是从辽东边军出来的将领，听说扬州告急，带兵赶来。经过高邮时，他没去见妻子儿女，继续往南进城。史可法留守旧城西门，刘肇基分守北门。也有部将带人出城投降，城里能守的人更少了。"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 各门守备"),
        art("向各镇发文书求援","appeal"),
        art("船很快就找不到了","leaving"),
        mark("经过高邮时","gaoyou","高邮 · 刘肇基赶过","reference"),
        character("听说扬州告急","gaoyou","刘肇基","general","领兵赶往扬州","史可法留守"),
        move("继续往南进城",["gaoyou","yangzhou"],"高邮 ↓ 扬州 · 刘肇基驰援","planned","garrison"),
        art("刘肇基分守北门","twoGates"),
        art("出城投降","fewer"),
      ],
      sources:[shi,soldiers,campaign],
    },
    {
      ...base,...local,phase:"action",when:"1645年农历四月二十五 · 扬州失守",area:"扬州旧城 / 新城 / 小秦淮河",
      heading:"城的西北角破了，守城的人去了哪里",
      opening:"旧城在西，新城在东。城市轮廓和受到进攻的方向用于辨位。",
      caption:closeMap,sites:["westCity","eastCity","qinhuai"],
      spoken:[
        say("现在推近扬州。小秦淮河西边是旧城，东边是后来增建的新城。清军围住扬州，招降没成。农历四月二十五，城被攻破。《明史》记的是炮火击中旧城的西北角。"),
        say("史可法被俘后遇害，扬州知府任民育也死难。刘肇基所部在城内继续抵抗，最后没有撑住。本传还留下副将乙邦才、马应魁等人的名字。清兵入城后屠杀和掳掠居民，城里的人开始找地方藏身。"),
      ],
      actions:[
        mark("小秦淮河西边","westCity","旧城 · 小秦淮河西"),
        mark("东边是","eastCity","新城 · 小秦淮河东"),
        mark("小秦淮河西边","qinhuai","小秦淮河 · 两城分界","reference"),
        art("清军围住扬州","besieged","westCity"),
        art("炮火击中旧城的西北角","breach","westCity"),
        mark("城被攻破","westCity","旧城 · 四月二十五失守","qing"),
        character("史可法被俘后遇害","westCity","史可法","official","城破后遇害","扬州知府"),
        character("扬州知府任民育","westCity","任民育","official","扬州知府，死难","刘肇基所部"),
        art("刘肇基所部","defenders","westCity"),
        art("开始找地方藏身","closedDoors","eastCity"),
      ],
      sources:[shi,soldiers,campaign,diary,twoCities,preservation],
    },
    {
      ...base,...local,phase:"action",when:"1645年农历四月二十七至二十八 · 王家避难",area:"新城东一带 · 家宅与藏处未详",
      heading:"王秀楚妻子找到了藏身处",
      opening:"在老城图上仅点出文本所说的新城东。屋址和一家人的路线没有确证。",
      caption:closeMap,sites:["eastCity"],
      spoken:[
        say("接下来听的是《扬州十日记》传本里一家人的自述，署名王秀楚。他说自己住在新城东。城破后，妻子先找到藏身处。四月二十七，夫妻带着孩子彭儿躲在旧瓦、乱砖和荒草之间。孩子口渴，大人用瓦片从沟里舀来一点水。"),
        say("天黑后他们出来，才听说家里的嫂子被掳，襁褓中的侄儿不见了。第二天，淇妪也遭到盘问，她没有说出别人的藏处。这个传本把她帮过谁、那些孩子怎样失散，分别记了下来。"),
      ],
      actions:[
        mark(null,"eastCity","新城东 · 王家住处只知区域","reference"),
        art("一家人的自述","voice","eastCity"),
        character("署名王秀楚","eastCity","王秀楚","resident","传本署名","妻子先找到"),
        character("妻子先找到","eastCity","王秀楚的妻子","resident","先找藏身处","四月二十七"),
        art("孩子彭儿","family","eastCity"),
        art("用瓦片","water","eastCity"),
        art("襁褓中的侄儿不见了","missingFamily","eastCity"),
        character("淇妪也遭到盘问","eastCity","淇妪","resident","没说出藏处","这个传本"),
        art("没有说出别人的藏处","helper","eastCity"),
      ],
      sources:[diary,twoCities,manuscript],
    },
    {
      ...base,...local,phase:"action",when:"1645年农历五月初二至初五 · 城中善后",area:"扬州城内 · 领粮点位置未定",
      heading:"发了安民告示，伤者仍很难领到米",
      opening:"用日期卡顺着原书记下的事走。只画领米过程，缺口关不作精确定位。",
      caption:"传本记缺口关领米 · 示意图不复原仓址",sites:["eastCity","westCity"],
      spoken:[
        say("传本写到五月初二，新来官吏发出安民的告示，让寺院僧人收殓死者。初三拿出守城时存下的军粮放赈。王秀楚和洪妪一起到缺口关领米。缺口关的具体点位，这一幕不标。"),
        say("他写有力气的人领过还能回来，受重伤的人和年老体弱者，有的等了一天也没得一粒米。到初五，有人终于从藏处走出来，相见却说不出话。那一天，王秀楚的大哥也因伤重去世了。"),
      ],
      actions:[
        art("安民的告示","notice"),
        art("让寺院僧人收殓死者","burial"),
        art("军粮放赈","grain"),
        character("洪妪一起","yangzhou","洪妪","resident","与王秀楚领米","缺口关的具体点位"),
        art("到缺口关领米","distribution"),
        art("有的等了一天","scarcity"),
        art("相见却说不出话","survivors"),
        art("大哥也因伤重去世","brother"),
      ],
      sources:[diary,edition,manuscript],
    },
    {
      ...base,...local,phase:"action",when:"1645年的记载与后来的传本 · 读法",area:"扬州 · 战报、史传与一家人的记录",
      heading:"能读到一家怎样挨过几天，仍数不出全城死者",
      opening:"并列两类文献，看哪部分出自一家的经历，哪部分是转记。",
      caption:"《扬州十日记》用传本 · 全城死难总数不可由一条记文求得",sites:["yangzhou"],
      spoken:[
        say("《清世祖实录》收了多铎的奏报，写的重点是战事、占城和官军。《明史》记了史可法和一些死难者。《扬州十日记》留下的是署名亲历者看到的一家一户，还转记了一项据说来自焚尸簿的统计。"),
        say("这条统计和王家用瓦片舀水，是不同性质的两段文字。全城死难总数无法从这条转记确定。今天还可以看到传抄、刊印的版本。比如日本东北大学所藏的一册，抄成于一八五三年，书目把年代和抄写者都列了出来。"),
      ],
      actions:[
        art("收了多铎的奏报","militaryRecord"),
        art("署名亲历者","familyRecord"),
        art("来自焚尸簿","reported"),
        art("不同性质的两段文字","comparison"),
        art("抄成于一八五三年","edition"),
      ],
      sources:[campaign,shi,diary,manuscript,edition],
    },
    {
      ...base,...local,map:"today",phase:"action",when:"城破次年与今日 · 梅花岭",area:"扬州梅花岭 / 史可法纪念馆",
      heading:"找不到遗体，家人把他的衣冠留在梅花岭",
      opening:"一处寻迹点连回史可法的结局。馆址取今地。",
      caption:"今日梅花岭位置 · 衣冠与祠堂的图为示意",sites:["meihua","yangzhou"],
      spoken:[
        say("城陷之后，人们没有辨认出史可法的遗体。《明史》记，次年他的家人把衣袍和上朝用的笏板葬在扬州城外梅花岭。后来这里建了祠，今天是史可法纪念馆。"),
        say("衣冠冢让人还能认出守城的人。另一边，传本把彭儿喝过的那一点水、淇妪没说出口的话，也留给了后来人。"),
      ],
      actions:[
        mark(null,"yangzhou","扬州古城 · 今日参照","reference"),
        mark("城外梅花岭","meihua","梅花岭 · 衣冠冢","reference"),
        art("衣袍和上朝用的笏板","robe","meihua"),
        mark("史可法纪念馆","meihua","梅花岭 · 史可法纪念馆","reference"),
        art("今天是史可法纪念馆","memorial","meihua"),
      ],
      sources:[shi,memory,memorial,diary],
    },
    {
      ...base,...delta,phase:"aftermath",when:"1645年 · 渡江后与嘉定",area:"扬州 / 瓜洲 / 镇江 / 南京 / 嘉定",
      heading:"从长江北岸到南岸，下一站去嘉定",
      opening:"沿清军渡江的方向走到镇江，看到南京易手后再沿江向东。",
      caption:historic,sites:["yangzhou","guazhou","zhenjiang","nanjing","jiading"],
      relatedStories:[link("emotion-ed-jiading-1645","嘉定百姓曾把煮饭当成犒劳")],
      spoken:[
        say("现在把地图再拉远。扬州城破后，清军由瓜洲一带渡过长江，占了南岸的镇江，再进南京，弘光朝廷结束。还记得上篇留下的南京点吗？这时它也换了颜色。","resolution"),
        say("接下来，沿长江下游向东，看长江口南边的嘉定。那里的百姓也在一场变局里跑过、躲过，还留下一篇当地人写的记录。","memory"),
      ],
      actions:[
        mark(null,"yangzhou","扬州 · 城已失守","qing"),
        mark(null,"nanjing","南京 · 弘光朝廷"),
        mark("由瓜洲一带","guazhou","瓜洲一带 · 长江北岸","qing"),
        move("渡过长江",["guazhou","zhenjiang"],"瓜洲 ↓ 镇江 · 渡江方向","advance","boat"),
        mark("南岸的镇江","zhenjiang","镇江 · 清军渡江后攻取","qing"),
        move("再进南京",["zhenjiang","nanjing"],"镇江 ↙ 南京","advance","column","沿长江下游向东"),
        mark("弘光朝廷结束","nanjing","南京 · 清军接掌","qing"),
        header("沿长江下游向东","跟着长江下游向东找嘉定。这是下一篇的地点。",[120.62,31.77,1.15]),
        mark("南边的嘉定","jiading","嘉定 · 下一篇","reference"),
      ],
      sources:[campaign,court,jia],
    },
  ],{eraLabel:"明清易代 · 弘光年间",shortLabels:true});
}
