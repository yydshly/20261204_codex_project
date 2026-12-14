import {arrow,callout,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const bayanId="guard-yuan-linan";
export const bayanTitle="伯颜渡江到临安 · 一座都城和两条去路";

const yuan=["《元史》卷一二七 · 伯颜传","https://zh.wikisource.org/zh-hans/元史/卷127"];
const ashu=["《元史》卷一二八 · 阿术传","https://www.shidianguji.com/book/NGJ89241200000289314998/chapter/1lvwye69eha9e"];
const song=["《宋史》卷四十七 · 瀛国公、二王","https://zh.wikisource.org/zh-hans/宋史/卷047"];
const duzong=["《宋史》卷四十六 · 度宗纪","https://zh.wikisource.org/zh-hans/宋史/卷046"];
const book=["文天祥《指南录》后序","https://zh.wikisource.org/zh-hans/指南錄/後序"];
const archivist=["《元史》卷一五六 · 董文炳传","https://zh.wikisource.org/wiki/元史_(四庫全書本)/卷156"];
const tongling=["《铜陵县志》· 丁家洲之战","https://www.shidianguji.com/book/LGS10116804/chapter/1m2bgyezrdb0p"];
const atlas=["《中国疆域变迁》· 南宋与元的疆域年例","../geography/#chapter/yuan-unification"];

const loc=(name,coords,source,description,side="right",precision="city")=>({
  ...place(name,coords,source,description,side),mapName:name.split(" · ")[0],precision,
});
const places={
  hezhou:loc("钓鱼城 · 今重庆合川",[106.31,29.99],song,"合州开城在1279年。本篇先回拨至1273年。"),
  xiangyang:loc("襄樊 · 今湖北襄阳",[112.14,32.05],duzong,"襄阳、樊城隔汉水相对。1273年两城相继失守。","left"),
  yingzhou:loc("郢州 · 今湖北钟祥",[112.59,31.17],yuan,"元军由襄阳顺汉水进入鄂州一带。郢州用今钟祥一带参照。","left"),
  lowerHan:loc("",[113.18,30.67],atlas,"015 的汉水走向参照。"),
  confluence:loc("",[114.28,30.55],atlas,"汉水入长江处，取今江口作方位参照。"),
  ezhou:loc("鄂州 · 今武汉武昌",[114.31,30.54],song,"宋代鄂州治在今武汉武昌。"),
  yangluo:loc("阳逻 · 今武汉新洲",[114.55,30.65],song,"宋军在阳逻一带扼守长江，现代城镇只用于定位。","right","region"),
  northBank:loc("",[114.425,30.664],atlas,"青山矶附近的现代江北参照，用于示意渡江方向。"),
  qingshan:loc("青山矶 · 武汉沿江约位",[114.40,30.63],ashu,"阿术渡江一带。使用沿江约位，古渡确址与古今江岸有别。","left","region"),
  jiangzhou:loc("江州 · 今江西九江",[115.99,29.72],yuan,"由鄂州东下，经江州一带往长江下游。","left"),
  dingjia:loc("丁家洲 · 今铜陵江段",[117.82,30.98],tongling,"取铜陵一带江段约位。古江洲不按今日形状复原。","right","region"),
  jiankang:loc("建康 · 今江苏南京",[118.78,32.06],song,"丁家洲败后，建康归元。"),
  changzhou:loc("常州 · 今江苏常州",[119.97,31.79],song,"伯颜南下临安之前攻陷常州。"),
  gaoting:loc("皋亭山 · 临安城北",[120.20,30.37],yuan,"伯颜抵临安北面，宋方遣使往见。以山地一带定位。","right","region"),
  linan:loc("临安 · 今浙江杭州",[120.16,30.25],song,"南宋都城，以杭州旧城参照。","left"),
  jingkou:loc("京口 · 今江苏镇江",[119.45,32.20],book,"文天祥自记随元军北行，到京口找到机会脱身。","right"),
  shangdu:loc("元上都 · 今内蒙古正蓝旗",[116.18,42.36],yuan,"赵显北上，到上都见忽必烈。北行图只标两端走向。","right"),
  wenzhou:loc("温州 · 今浙江温州",[120.66,28.01],song,"赵昰、赵昺南行途中的已知节点。","right"),
  fuzhou:loc("福州 · 今福建福州",[119.30,26.08],song,"1276年赵昰在福州即位。","below"),
};

const national=[98,21.9,128,45], midriver=[108.5,26.6,122.6,35.9];
const crossing=[114.18,30.44,114.66,30.83], city=[119.99,30.14,120.42,30.48];
const lower=[114.4,28.2,122,33.9], follows=[112.8,23.0,124.3,44.7];
const map="yuan-crossing", base={map,mapLayout:"bayan",prioritizeCityLabels:true};
const politicalNames={labelsOnly:true,references:[
  {place:"yuan",name:"元",coords:[112.3,35.8],shape:{year:1272,id:"Mongol Empire"},color:"#446179"},
  {place:"song",name:"南宋",coords:[112.2,28.65],shape:{year:1272,id:"Southern Song"},color:"#8d492e"},
]};
const lens=(id,bounds,start,locatorOverview,physical=false)=>({
  regionalCamera:{id:bayanId+"-"+id,bounds,start},physical_map:physical,
  contextMap:{...(physical ? {replaceTerritories:true,references:[]} : politicalNames),locatorOverview},
});
const pin=(cue,place,label,owner="song")=>({type:"city-control",cue,place,owner,label});
const visual=(cue,place,state)=>({type:"bayan-visual",cue,place,state});
const steer=(cue,view,note)=>({...callout(cue,note),view});
const road=(cue,path,label,tone,traveler,until)=>({
  ...arrow(cue,path,label,tone,traveler,until),compact:true,priorityLabel:true,
});
const quote={text:"国事至此，予不得爱身。",by:"文天祥《指南录》后序"};

export function bayanEpisode() {
  return episode(places,[
    {
      ...base,...lens("start",national,[111.8,31.9,1.03],"川东、襄樊和长江"),
      phase:"opening",when:"1273—1274年 · 回到襄樊失守",area:"合州 / 襄樊 / 汉水",
      heading:"四川还有城在守，长江中游的门户已经易手",
      opening:"先回拨到襄樊失守。看汉水怎样在武汉一带接入长江。",
      caption:"疆域用1272年例；城池易手随讲解标出",
      sites:["hezhou","xiangyang","yingzhou","ezhou"],
      spoken:[
        say("钓鱼城开城时，临安已经降元三年了。先把时间拨回一二七三年，看合州东北的襄樊。","context"),
        say("襄阳和樊城隔着汉水。两城失守后，元军能顺汉水往长江走。第二年，忽必烈派伯颜率军南下。","action"),
      ],
      actions:[
        pin(null,"hezhou","合州 · 钓鱼城"),
        steer("把时间拨回",[112.1,32.1,1.32],"从合州往东北 · 回到襄樊"),
        pin("东北的襄樊","xiangyang","襄樊 · 今湖北襄阳"),
        pin("两城失守","xiangyang","襄樊 · 1273年失守","yuan"),
        visual("隔着汉水","xiangyang","gateway"),
        visual("顺汉水往长江走","yingzhou","waters"),
        road("顺汉水往长江走",["xiangyang","yingzhou","lowerHan","confluence"],"沿汉水到长江 · 示意","planned","boat"),
        character("派伯颜","xiangyang","伯颜","元军主帅","奉忽必烈之命，自襄樊率军南下"),
      ],
      sources:[duzong,yuan,atlas],
    },
    {
      ...base,...lens("river",crossing,[114.36,30.63,1.04],"武汉一带的长江",true),
      phase:"action",when:"1274年冬 · 元军渡江",area:"阳逻 / 青山矶 / 鄂州",
      heading:"阳逻有人扼守，阿术从上游渡江",
      opening:"地图跟着江水看。渡口只标约位，箭头只标行进大势。",
      caption:"渡江方向示意 · 青山矶约位",
      sites:["yangluo","qingshan","ezhou"],
      spoken:[
        say("长江上的阳逻有人守。宋军的王达在那里战死。","context"),
        say("伯颜分兵，阿术带人从上游青山矶渡江。程鹏飞带宋军迎战，负了伤。","action"),
        say("阳逻没守住，鄂州随后降元。这里的鄂州，是今天武汉的武昌一带。","resolution"),
      ],
      actions:[
        pin(null,"yangluo","阳逻 · 宋军守江"),
        character("王达","yangluo","王达","宋军将领","守阳逻时战死","阿术"),
        visual("在那里战死","yangluo","wangDa"),
        pin("上游青山矶","qingshan","上游 · 青山矶（约位）","yuan"),
        visual("上游青山矶","qingshan","upstream"),
        {...road("阿术带人",["northBank","qingshan"],"向南渡长江 · 示意","march","boat","阳逻没守住"),travelMs:2900},
        character("阿术","qingshan","阿术","元军将领","率部从上游渡江","程鹏飞"),
        character("程鹏飞","ezhou","程鹏飞","宋军将领","迎战负伤","阳逻没守住"),
        pin("阳逻没守住","yangluo","阳逻 · 失守","yuan"),
        pin("鄂州随后降元","ezhou","鄂州 · 今武汉武昌","yuan"),
        visual("鄂州随后降元","ezhou","eZhou"),
      ],
      sources:[song,yuan,ashu],
    },
    {
      ...base,...lens("downriver",midriver,[115.7,30.5,1.12],"长江从武汉到南京"),
      phase:"action",when:"1275年 · 丁家洲到建康",area:"鄂州 / 江州 / 丁家洲 / 建康",
      heading:"元军顺江向东，宋军在丁家洲溃退",
      opening:"从武汉沿江往东。先看铜陵江段，再看南京一带。",
      caption:"1272年例底色 · 沿江进军方向示意",
      sites:["ezhou","jiangzhou","dingjia","jiankang"],
      spoken:[
        say("进了长江，元军顺流向东，经过江州，也就是今天的九江。","context"),
        say("一二七五年，贾似道领兵到丁家洲迎战。这里在今天铜陵一带。宋军溃退，抛下舟船和军器。","action"),
        say("再顺江往下，就是建康，今天的南京。此后，建康也归了元。","resolution"),
      ],
      actions:[
        pin(null,"ezhou","鄂州 · 今武汉武昌","yuan"),
        road("顺流向东",["ezhou","jiangzhou","dingjia"],"顺长江东下 · 示意","march","boat"),
        pin("江州","jiangzhou","江州 · 今江西九江","yuan"),
        steer("丁家洲",[118.44,31.2,1.26],"沿江向东 · 铜陵江段与建康"),
        pin("丁家洲","dingjia","丁家洲 · 今铜陵江段","song"),
        visual("贾似道","dingjia","battle"),
        visual("抛下舟船和军器","dingjia","leftBoats"),
        road("再顺江往下",["dingjia","jiankang"],"下游 · 建康","march","boat"),
        pin("建康也归了元","jiankang","建康 · 今南京","yuan"),
      ],
      sources:[song,yuan,tongling],
    },
    {
      ...base,...lens("squeeze",lower,[119.6,31.12,1.13],"南京、常州和杭州"),
      phase:"action",when:"1275年末—1276年初 · 元军逼近临安",area:"建康 / 常州 / 临安",
      heading:"从长江下游转往临安，城里谁在主事",
      opening:"这一幕只跟伯颜所部的大致方向。元军另有分路。",
      caption:"画出伯颜所部的大致方向 · 宋都仍在临安",
      sites:["jiankang","changzhou","linan","gaoting"],
      spoken:[
        say("伯颜分兵逼近临安。他所领的一路攻下常州，继续往南。","context"),
        say("临安就是今天的杭州。当时坐在皇位上的是年幼的赵显，由祖母谢太皇太后主持朝政。","action"),
        say("元军到了城北皋亭山一带。南宋几次遣人求和，没能让元军停止进兵。","resolution"),
      ],
      actions:[
        pin(null,"jiankang","建康 · 已归元","yuan"),
        pin("攻下常州","changzhou","常州 · 失守","yuan"),
        road("继续往南",["changzhou","gaoting"],"向南逼近临安 · 示意","march","column","元军到了城北"),
        pin("就是今天的杭州","linan","临安 · 今浙江杭州"),
        character("年幼的赵显","linan","赵显","南宋幼帝","临安朝廷所奉皇帝","谢太皇太后"),
        visual("由祖母","linan","court"),
        pin("城北皋亭山","gaoting","城北 · 皋亭山一带","yuan"),
        steer("城北皋亭山",[120.16,30.4,1.29],"往南 · 临安城北"),
        visual("几次遣人求和","gaoting","talks"),
      ],
      sources:[yuan,song],
    },
    {
      ...base,...lens("mission",city,[120.21,30.29,1.08],"临安旧城与城北",true),
      phase:"action",when:"1276年 · 文天祥赴元营",area:"临安 / 城北元营",
      heading:"文天祥想回城，伯颜把他留在营里",
      opening:"文天祥自述赴营，行程箭头只表示城内外的方向。",
      caption:"《指南录》后序为文天祥事后自述",
      sites:["linan","gaoting"],
      quote,
      spoken:[
        say("文天祥刚被任命为右丞相。他没接相印，改以资政殿学士的身份，去城北见伯颜。","context"),
        say(quote.text,"quote"),
        say("他后来这样写自己为何出城。同行使臣可以回去，伯颜却把他扣在了营里。","action"),
      ],
      actions:[
        pin(null,"linan","临安 · 南宋朝廷"),
        pin(null,"gaoting","城北 · 元军驻地一带","yuan"),
        character("文天祥","linan","文天祥","南宋使臣","辞相印后出城见伯颜","见伯颜"),
        road("去城北见伯颜",["linan","gaoting"],"出城往北 · 赴元营","envoy","escort"),
        visual(quote.text,"gaoting","testimony"),
        visual("扣在了营里","gaoting","detained"),
      ],
      sources:[book,yuan,song],
    },
    {
      ...base,...lens("surrender",city,[120.18,30.29,1.1],"临安旧城",true),
      phase:"resolution",when:"1276年 · 临安奉表降元",area:"临安城内",
      heading:"降表递出后，城里的人怎么办",
      opening:"分开看宫中、官府和军队。记载留下的是处置办法，个人去向多不详。",
      caption:"先奉降表；接管临安是后续过程",
      sites:["linan","gaoting"],
      spoken:[
        say("临安朝廷交出印玺，递了降表。元方随后进城接管，封存府库。董文炳还把宋朝的史馆档案收存了下来。","action"),
        say("有些原来的宋兵被编入元军，有些新募士卒获准回乡。史书没有逐个写他们去了哪里。","resolution"),
      ],
      actions:[
        pin(null,"linan","临安 · 南宋朝廷"),
        visual("递了降表","linan","surrender"),
        pin("随后进城接管","linan","临安 · 1276年降元","yuan"),
        road("随后进城接管",["gaoting","linan"],"从城北进临安 · 示意","march","column","董文炳"),
        visual("史馆档案","linan","archive"),
        visual("被编入元军","linan","soldiers"),
        visual("获准回乡","linan","home"),
      ],
      sources:[yuan,song,archivist],
    },
    {
      ...base,...lens("separate",follows,[118.2,32.8,1.04],"从临安分出北上与南行两路",true),
      phase:"aftermath",when:"1276年 · 临安分路",area:"临安 / 上都 / 京口 / 温州 / 福州",
      heading:"一队人被带往北方，一队人沿海南走",
      opening:"北行只标方向和终点。南行标出史书所记的部分节点，沿海线是示意。",
      caption:"北上与南行 · 示意，非古道复原",
      sites:["linan","shangdu","jingkou","wenzhou","fuzhou"],
      spoken:[
        say("赵显和母亲被送往北方。他到元上都见了忽必烈。谢太皇太后因病，一度留在临安。","resolution"),
        say("文天祥也被迫北行。他自己记下，到京口，也就是今天的镇江，才找到机会逃走。","memory"),
        say("赵昰和赵昺在元军进城前已经离开临安。他们辗转到福州，赵昰在这里即位。下一篇，跟着这一支人继续往南。","action"),
      ],
      actions:[
        pin(null,"linan","临安 · 两路起点","yuan"),
        road("被送往北方",["linan","shangdu"],"北行 · 往元上都","retreat","escort"),
        pin("元上都","shangdu","元上都 · 今内蒙古正蓝旗","yuan"),
        steer("元上都",[118.05,37.2,1.06],"往北 · 看赵显最后到哪里"),
        visual("一度留在临安","linan","stayed"),
        road("文天祥也被迫北行",["linan","jingkou"],"被押北行 · 到京口","dispatch","escort","赵昰和赵昺"),
        pin("到京口","jingkou","京口 · 今江苏镇江","envoy"),
        visual("机会逃走","jingkou","jingkou"),
        steer("已经离开临安",[119.15,27.3,1.27],"往南 · 临安、温州和福州"),
        road("已经离开临安",["linan","wenzhou","fuzhou"],"辗转南行 · 节点示意","civilian","party"),
        pin("已经离开临安","wenzhou","温州 · 南行途经地"),
        pin("辗转到福州","fuzhou","福州 · 赵昰即位"),
        visual("赵昰在这里即位","fuzhou","fuzhou"),
      ],
      sources:[song,yuan,book],
      relatedStories:[link("guard-medieval-yashan","崖山 · 宋廷继续南退")],
    },
  ],{eraLabel:"南宋与元 · 长江和东南沿海",shortLabels:true});
}
