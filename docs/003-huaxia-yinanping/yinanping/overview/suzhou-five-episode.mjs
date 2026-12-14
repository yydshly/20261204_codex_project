import {atlas,place,words,at,until,label,focus,steer,clear,route,guide,person,lateMingFrames} from "./late-ming-frames.mjs";

export const suzhouFiveId = "civilian-ming-suzhou-five";
const mingHistory = ["《明史》卷二四五 · 周顺昌、朱祖文与苏州五人","https://zh.wikisource.org/wiki/明史/卷245"];
const epitaph = ["张溥《五人墓碑记》","https://zh.wikisource.org/wiki/五人墓碑記"];
const collation = ["陆平 · 《五人墓碑记》本事与文本","https://www.fdgwz.org.cn/Web/Show/4459"];
const local = ["苏州市地方志办公室 · 周顺昌","https://dfzb.suzhou.gov.cn/dfzb/szdq/202103/0fdce6b7ad9c4b5a9775e4d713658712.shtml"];
const shantang = ["苏州市地方志办公室 · 山塘青山桥、五人墓","https://dfzb.suzhou.gov.cn/dfzb/szdq/202012/69ab70b5cd3b49adb61973b4329d63ed.shtml"];
const cemetery = ["苏州市民族宗教事务局 · 山塘街五人墓祭扫","https://mzzjswj.suzhou.gov.cn/zjj/sxqdt/202404/5e50c66ab2dd49ec9280f065d05980c2.shtml"];
const city = guide("suzhou","苏州府城","周顺昌退居本乡，请命和拘捕取府城约位。碑记有版本作丁卯年，本段按《明史》及苏州方志系于天启六年。",local);
const capital = guide("beijing","北京","周顺昌被押至京师，朱祖文也到了这里。精确的送药位置不明。",mingHistory);
const tomb = guide("tomb","山塘街五人墓","五人合葬在虎丘山塘一带魏忠贤废祠的旧址。",shantang);
const scene = {places:{
  yangzhou:place("扬州",119.42,32.40),
  zhenjiang:place("镇江 · 长江南岸",119.45,32.21),
  suzhou:place("苏州府城",120.62,31.31),
  beijing:place("北京",116.40,39.92),
  tigerHill:place("虎丘",120.576,31.341),
  tomb:place("山塘街五人墓",120.581,31.331),
  ming1626:place("",111.8,32.5),
  jin1626:place("",125.0,42.9),
  joseon1622:place("",127.3,37.1),
}};
const frame = lateMingFrames(suzhouFiveId,scene,false);
const corridor = [114.9,30.0,122.2,40.9];
const suzhou = [120.43,31.16,120.77,31.46];
const zhou = person("周顺昌","吴县人，曾任吏部官员","退居苏州后仍替乡里陈说冤屈。被逮后押往京师，死在狱中。");
const zhu = person("朱祖文","到京师探监的吴中生员","给周顺昌送粥和汤药，并为追缴的所谓赃款向人借钱。");
const five = person("颜佩韦等五人","苏州车夫与市民","周文元是周顺昌的车夫。颜佩韦、杨念如、马杰、沈扬的具体行当未见于《明史》。");
const names = [
  {name:"颜佩韦",event:"市人"},
  {name:"杨念如",event:"市人"},
  {name:"马杰",event:"市人"},
  {name:"沈扬",event:"市人"},
  {name:"周文元",event:"周顺昌的车夫"},
];
const overviewCaption = "晚明疆域取时期样本 · 路线仅表方向";

export function suzhouFiveEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"从扬州往东南，到苏州看五个人",
      when:"天启六年 · 1626年",area:"扬州 · 镇江 · 苏州 · 北京",
      bounds:[111.9,29.4,128.7,44.9],view:[119.3,36.6,.91],regionalTerritories:true,caption:overviewCaption,
      lead:"先从扬州过江看镇江，再向东南找苏州，并看苏州和北京的相对位置。",
      mapPlaces:[city,capital],
      spoken:[
        words("回到明朝天启六年。从长江北岸的扬州往南看镇江，再沿江南运河方向找苏州。北京仍是明朝的京师，东北辽东已经有后金。这件事，从苏州城里讲起。","context"),
        words("官差从京师来到苏州，要带走一位退居乡里的官员。这个人叫周顺昌。他为什么被追捕，又为什么有当地人愿意走到官差面前？"),
      ],
      actions:[
        label(["yangzhou","zhenjiang","suzhou","beijing"]),
        route(["yangzhou","zhenjiang","suzhou"],"pan-canal","扬州 → 镇江 → 苏州 · 大致方位",at("往南看镇江",4600),{traveler:"boat"}),
        focus("beijing","capital-of-ming","official","北京 · 明朝京师","苏州在北京东南",at("北京仍是明朝的京师",11300)),
        focus("jin1626","liaodong-later-jin","fort","辽东 · 后金","交代晚明格局，故事接着回到苏州",at("东北辽东已经有后金",15300)),
        steer("顺着逮捕文书，视线从北京回到苏州。",[119.51,34.72,1.04],at("官差从京师来到苏州",22400)),
        route(["beijing","suzhou"],"army","京师遣人赴苏州",at("官差从京师来到苏州",22400),{traveler:"letter",travelMs:4600}),
        focus("suzhou","suzhou-zhou","person","苏州 · 周顺昌","官差来捕，地方市民到场请命",at("这个人叫周顺昌",28300)),
      ],
      people:[zhou],sources:[mingHistory,local,atlas],
    }),
    frame({
      phase:"action",heading:"文书一读，里巷里的人走了出来",
      when:"1626年 · 周顺昌被逮",area:"苏州府城一带",
      bounds:suzhou,view:[120.61,31.32,1.02],caption:"请命取苏州府城约位 · 官署和市民站位未详",
      lead:"文书、请命和冲突都发生在苏州。地图依次标出行动，不复原具体街巷和个人走位。",
      mapPlaces:[city],
      spoken:[
        words("周顺昌是吴县人，做过吏部管官员选任的官。回苏州居住后，他会到地方官面前替乡亲说冤屈。官员魏大中被押路过苏州，他又去探望。魏忠贤势盛，这些事后来成了追究他的由头。"),
        words("逮捕文书公开宣读那天，市民来到现场。文震亨、杨廷枢等生员也到了，请地方官把百姓的意思报给朝廷。张溥还记下有人凑钱送行。史料没有留下大多数到场者的姓名。"),
        words("场面后来失控，有官差被打死。苏州知府和吴县知县出面劝散。周顺昌自己去见官，后来仍被押去京师。"),
      ],
      actions:[
        label(["suzhou"]),
        focus("suzhou","zhou-local-petitions","official","周顺昌 · 向地方官陈情","回乡后替乡里说冤屈",at("到地方官面前替乡亲说冤屈",8700)),
        focus("suzhou","warrant-in-suzhou","letter","逮捕文书 · 当众宣读","京师派来的官差到场",at("逮捕文书公开宣读",21700),"army"),
        focus("suzhou","suzhou-crowd","resident","市民到场，生员请求上报","文震亨、杨廷枢等参与请命",at("文震亨、杨廷枢等生员也到了",26600),"civilian"),
        focus("suzhou","suzhou-conflict","fort","请命变成冲突","府县官员到场劝散",at("场面后来失控",40700),"army"),
        focus("suzhou","zhou-taken","custody","周顺昌就官，后被押北上","下一段看五名市民与两次北上",at("周顺昌自己去见官",47600),"army"),
      ],
      people:[zhou,person("文震亨、杨廷枢","参与请命的苏州生员","请地方官把民情报给朝廷。"),person("苏州市民","到场求情的人","碑记记下有人筹钱送行。绝大多数到场者的姓名未传。")],
      sources:[mingHistory,epitaph,local,collation],
    }),
    frame({
      phase:"action",heading:"奏报送出后，谁的名字留了下来？",
      when:"1626年 · 冲突后追究",area:"苏州 · 苏州与京师之间",
      bounds:corridor,view:[118.3,35.7,1.04],caption:overviewCaption,
      lead:"巡抚奏报以北向线表示。苏州的姓名表按碑记出现，无行动先后之意。",
      mapPlaces:[city,capital],
      spoken:[
        words("巡抚毛一鹭向朝廷奏报。冲突之后，有五个苏州人被处死。后来墓碑逐个记下他们的名字。颜佩韦，杨念如，马杰，沈扬，周文元。"),
        words("周文元是周顺昌的车夫。史书把其余四人合称为市人。我们知道他们的姓名和结局，现场分别做了什么，记载并不够。"),
      ],
      actions:[
        label(["suzhou","beijing"]),
        route(["suzhou","beijing"],"army","苏州奏报送往京师",at("向朝廷奏报",1300),
          {traveler:"letter",...until("后来墓碑逐个记下",9000)}),
        steer("回到苏州。墓碑上的名字依次读出。",[120.18,32.55,1.18],at("后来墓碑逐个记下",9000)),
        ...names.map(({name},active)=>({type:"person-chain",place:"suzhou",rows:names,active,...at(name,12500+active*1100)})),
      ],
      people:[five,person("毛一鹭","事发时的巡抚","市民与官差冲突后向朝廷奏报。")],
      sources:[mingHistory,epitaph,local,collation],
    }),
    frame({
      phase:"action",heading:"还有一个人到了北京，带去粥和汤药",
      when:"1626年 · 北押与探视",area:"苏州 · 北京",
      bounds:corridor,view:[118.53,35.42,1.02],caption:"向北的两次行程分别显示 · 路线仅表方向",
      lead:"赭色是押送，青绿是朱祖文后来赴京。史传没有逐站留下经过。",
      mapPlaces:[capital,city],
      spoken:[
        words("周顺昌从苏州被押往北京。请命的人散去了，还有一位吴中生员朱祖文也赴京。两条往北的线，一条是押送，一条是探视。"),
        words("《明史》记朱祖文设法送进粥和汤药。官府追缴所谓赃款时，他又向别人借钱。谁把吃的和药转交进狱里，史书没有说。"),
        words("粥和汤药送到了，周顺昌仍死在狱中。史传说，灵柩回乡时，朱祖文因哀痛病倒，后来也去世了。","resolution"),
      ],
      actions:[
        label(["suzhou","beijing"]),
        route(["suzhou","beijing"],"army","周顺昌 · 被押往北京",at("从苏州被押往北京",900),{traveler:"party",travelMs:4500,...until("朱祖文也赴京",7300)}),
        route(["suzhou","beijing"],"envoy","朱祖文 · 后来赴京探视",at("朱祖文也赴京",7300),{traveler:"party"}),
        steer("两次北行都到北京，在这里看粥和汤药。",[117.35,38.38,1.08],at("一条是探视",12100)),
        focus("beijing","zhu-brings-food","bowl","朱祖文送粥和汤药","继续筹措被追缴的款项",at("朱祖文设法送进粥和汤药",15100),"civilian"),
        focus("beijing","zhou-dies-in-custody","custody","周顺昌死于北京狱中","随后灵柩回到苏州",at("周顺昌仍死在狱中",30400),"army"),
        clear(at("灵柩回乡时",32700)),
        route(["beijing","suzhou"],"survivors","灵柩自京师回乡",at("灵柩回乡时",32700),{traveler:"cart"}),
      ],
      people:[zhou,zhu],sources:[mingHistory,local],
    }),
    frame({
      phase:"aftermath",heading:"从城中请命，到山塘合葬",
      when:"崇祯初年以后 · 合葬、立碑与寻迹",area:"苏州山塘 · 虎丘",
      bounds:suzhou,view:[120.595,31.326,1.10],caption:"山塘五人墓可寻访 · 城中到墓地仅表方向",
      lead:"五人墓在古城西北的山塘街。打开地名可以看方志与地方记录。",
      mapPlaces:[city,tomb],
      relatedStories:[{id:"guard-mq-ningyuan",label:"接读宁远与觉华岛"},{id:"emotion-ming-xu-jingwen",label:"接读徐霞客与静闻"}],
      spoken:[
        words("把地图拉回苏州。魏忠贤倒台后，地方人士请用他生祠的废址安葬五人。古城向西北，去虎丘的山塘街，就是今天还能找到五人墓的地方。","memory"),
        words("张溥写下《五人墓碑记》，把五个人的姓名和苏州人的请命留在同一篇文章里。"),
        ...(quote?[words(quote.text,"quote")]:[]),
        words("苏州地方志还记下一段乡人口述，车渡浜旧祠中的马夫形象相传是周文元。墓碑、史传和地方口述，各自保留了这件事的一部分。"),
        words("这座墓碑记下的，有车夫，也有市民。五个人的名字留在苏州，晚明的故事还在继续。"),
      ],
      actions:[
        label(["suzhou","tigerHill"]),
        route(["suzhou","tomb"],"civilian","苏州古城向西北 · 山塘街",at("古城向西北",7800),{traveler:"direction"}),
        focus("tomb","five-at-shantang","stele","山塘街 · 五人合葬","魏忠贤旧祠废址",at("还能找到五人墓的地方",12700),"civilian"),
        focus("tomb","zhang-pu-epitaph","book","张溥《五人墓碑记》","五个姓名留在碑记",at("张溥写下",15100),"civilian"),
        focus("tomb","local-memory","person","地方口述记住了车夫","车渡浜旧祠的传说见苏州方志访记",at("车渡浜旧祠中的马夫形象相传是周文元",29500),"civilian"),
      ],
      people:[five,person("张溥","《五人墓碑记》的作者","把请命、合葬和五人的姓名写进碑记。")],
      sources:[epitaph,shantang,cemetery,local,collation],
    }),
  ];
}
