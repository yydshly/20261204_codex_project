import {westernJinCharacterArt} from "./character-art.mjs";
import {tang675} from "./tang-675-territory.mjs";
import {callout,character,episode,focus,original,place as namedPlace,say} from "./pre-qin-episode-tools.mjs";

export const wangBoId = "emotion-sent-wang-bo";
export const wangBoTitle = "王勃 · 从洪州去交趾";

const zhou = ["《资治通鉴》卷一百七十三 · 北周军进邺","https://zh.wikisource.org/wiki/資治通鑑/卷173"];
const sui = ["《隋书》卷一 · 杨坚建隋、伐陈","https://zh.wikisource.org/wiki/隋書/卷01"];
const riverWar = ["《资治通鉴》卷一百七十七 · 隋军渡江与陈亡","https://zh.wikisource.org/wiki/資治通鑑/卷177"];
const firstTang = ["《旧唐书》卷一 · 李渊晋阳起兵与唐建立","https://zh.wikisource.org/wiki/舊唐書/卷1"];
const oldBio = ["《旧唐书》卷一百九十上 · 王勃、王福畤","https://zh.wikisource.org/zh-hans/舊唐書/卷190上#王勃"];
const newBio = ["《新唐书》卷二百一 · 王勃传","https://zh.wikisource.org/wiki/新唐書/卷201#王勃"];
const preface = ["王勃《秋日登洪府滕王阁饯别序》","https://zh.wikisource.org/zh-hans/滕王阁序"];
const pavilion = ["南昌市人民政府 · 滕王阁沿革与地理","https://www.nc.gov.cn/ncszf/rwfg/202505/caef4edf190a44099b002d0891a3d0f8.shtml"];
const guoSite = ["中国历史地理信息系统 · 虢州","https://tgaz.fudan.edu.cn/tgaz/placename/hvd_83058"];
const southernCounty = ["《旧唐书》卷四十一 · 地理志所载交州与交趾县","https://zh.wikisource.org/zh-hans/舊唐書/卷41"];
const hanYu = ["韩愈《新修滕王阁记》 · 元和十五年","https://zh.wikisource.org/wiki/新修滕王閣記"];
const dates = ["杜晓勤 · 二十世纪初唐文学研究，王勃年谱研究综述","https://www.aisixiang.com/data/84964.html"];
const atlas = ["《中国疆域变迁》 · 北周、隋与唐初分镜","../geography/index.html"];
const tangMap = ["Bennett 等 · Cliopatria v0.2.1 674—681年唐疆域概形；CC BY 4.0","https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1"];

const place = (name,...args) => ({...namedPlace(name,...args),mapName:name.split(" · ",1)[0]});
const places = {
  ye:place("邺城 · 今河北临漳西南",[114.570,36.329],zhou,"北齐都城。577年北周攻入此地。","right"),
  jinyang:place("晋阳 · 今山西太原晋源",[112.45,37.71],atlas,"北齐北方重镇，也是李渊于617年起兵之地。两场战事相隔约四十年。","right"),
  changan:place("长安 · 今西安一带",[108.94,34.26],firstTang,"北周都城在关中。隋迁都大兴城，唐沿用大兴城并称长安。图为区域定位。","left"),
  jiankang:place("建康 · 今江苏南京",[118.79,32.04],riverWar,"原是南陈都城，589年隋军从两路渡江进抵建康。","right"),
  yangtze:place("长江 · 建康附近今水系",[118.49,31.89],riverWar,"现代长江用来辨认渡江两路。六世纪的渡口、河岸和线路只标大概方位。","left"),
  guangling:place("广陵 · 今扬州一带",[119.42,32.39],riverWar,"《通鉴》记贺若弼由广陵渡江。箭头表示至京口再趋建康的节点。","right"),
  jingkou:place("京口 · 今镇江一带",[119.45,32.21],riverWar,"贺若弼军渡江后攻取之地。","right"),
  hengjiang:place("横江 · 今安徽和县一带",[118.38,31.69],riverWar,"《通鉴》记韩擒虎由横江夜渡，图示和县江段，不标古渡确址。","left"),
  caishi:place("采石 · 今马鞍山采石矶一带",[118.46,31.63],riverWar,"韩擒虎渡江后攻取的南岸戍地。","left"),
  dragon:place("绛州龙门 · 今山西河津一带",[110.70,35.60],oldBio,"王勃籍贯，以今河津一带定位。图点不指他的住宅或出生地点。","left"),
  guo:place("虢州 · 弘农，今河南灵宝一带",[110.79,34.54],guoSite,"王勃任虢州参军。古弘农与今灵宝的城市范围有别。案件确址未详。","right"),
  hongzhou:place("洪州 · 今江西南昌",[115.89,28.68],preface,"唐代洪州治所在江西南昌一带。王勃《滕王阁序》写到赴宴与赴父亲任所。","right"),
  tengwang:{...place("滕王阁 · 今南昌赣江东岸",[115.876,28.684],pavilion,"今阁是重建建筑。用今址连读赣江、洪州和楼阁记忆；不定位唐人宴席。","right"),precision:"site"},
  gan:place("赣江 · 今河道参照",[115.849,28.718],pavilion,"南昌的滕王阁在今赣江东岸。蓝线取今水系，不复原唐代河岸。","left"),
  jiaozhi:place("交趾 · 今越南北部红河流域",[105.85,21.05],southernCounty,"唐代交州辖县之一。地图指河内附近区域，王福畤的具体任所与王勃渡海水域不详。","left"),
  yuanzhou:place("袁州 · 今江西宜春",[114.39,27.80],hanYu,"韩愈任袁州刺史时写新修阁记，地图只标袁州与洪州。","left"),
};

const northernQi = {id:"northern-qi",name:"北齐",color:"#794c30"};
const northernZhou = {id:"northern-zhou",name:"北周",color:"#455984"};
const chen = {id:"chen",name:"南陈",color:"#235b55"};
const suiFaction = {id:"sui",name:"隋",color:"#355878"};
const tang = {id:"tang",name:"唐",color:"#793f29"};
const wide=[103,26.0,124,43];
const riverFocus=[104.4,25.9,124,38.95];
const early=[103.8,26.5,123.3,42.4];
const south=[101.0,17.5,121.3,32.2];
const nanchang=[115.77,28.61,116.02,28.80];
const jiangxi=[113.40,26.55,117.3,29.85];
const tangContext={
  replaceTerritories:true,territories:{tang:tang675},
  references:[{place:"tang",name:"唐",coords:[113.2,33.1],color:"#ac704d"}],
  principal:"tang",region:[97,18,123.5,42],locatorOverview:"675年前后唐疆域",
};
const clearMap={...tangContext,territories:{},references:[]};
const frame={
  map:"tang-reunites",mapLayout:"wang-bo",prioritizeCityLabels:true,characterArt:westernJinCharacterArt,
  eraLabel:"唐",factions:[tang],contextMap:tangContext,physical_map:true,initialTerritories:["tang"],
  caption:"675年前后唐疆域概形 · 地点按当幕标记",
};
const beforeTang={...frame,physical_map:false,contextMap:undefined,initialTerritories:undefined};
const camera=(id,bounds,start)=>({id:wangBoId+"-"+id,bounds,start});
const city=(cue,place,owner,label)=>({type:"city-control",cue,place,owner,label});
const view=(cue,to,guidance)=>({...callout(cue,guidance),view:to});
const bearing=(cue,path,direction,tone,traveler,until)=>({
  type:"bearing",cue,paths:[path],direction,tone,traveler,until,
  travelMs:3400,approximate:true,arrow:true,compact:true,priorityLabel:true,
});
const feature=(cue,place,river,bounds)=>({type:"river-feature",cue,place,river,bounds,tone:"river"});
const strip=(cue,step,note)=>({type:"story-strip",cue,step,note});
const item=(name,symbol,role)=>({name,symbol,role});
const clear=cue=>({type:"focus-clear",cue});

export function wangBoEpisode(quote) {
  return episode(places,[
    {
      ...beforeTang,phase:"opening",map:"northern-zhou-qi",segment:0,next_map:"northern-zhou-qi",nextSegment:1,cutCue:"北周军攻入邺城",
      factions:[northernQi,northernZhou,chen],eraLabel:"北齐 · 北周 · 南陈",
      regionalCamera:camera("ye-to-577",wide,[113.6,35.25,.98]),
      when:"577年 · 北周灭北齐",area:"晋阳 · 邺城 · 长安 · 建康",
      heading:"从兰陵王的邺城看北方怎样合在一起",
      caption:"576年疆域 · 北周与北齐分立",
      afterCaption:"577年 · 北齐并入北周，南陈仍在",
      sites:["changan","jinyang","ye","jiankang"],
      opening:"从邺城接回兰陵王。北方换色时，留意江南的陈还在。",
      spoken:[
        say("回到兰陵王故事里的邺城。高长恭死后，北齐还撑了几年。北周从关中往东打，先攻占今太原一带的晋阳。","context"),
        say("五百七十七年，北周军攻入邺城，北齐灭亡。地图上的北方合在了一起。向南看，长江边的建康仍是陈的都城。","resolution"),
      ],
      actions:[
        city("兰陵王故事里的邺城","ye","northern-qi","邺城 · 北齐都城"),
        city("北周从关中往东打","changan","northern-zhou","长安 · 北周都城"),
        city("先攻占今太原一带的晋阳","jinyang","northern-zhou","晋阳 · 北周攻取"),
        bearing("北周军攻入邺城",["jinyang","ye"],"周军 · 兵至邺城","march","column","向南看"),
        city("北周军攻入邺城","ye","northern-zhou","邺城 · 北周入城"),
        character("北周军攻入邺城","ye","宇文邕","emperor","北周武帝","向南看"),
        {type:"faction-focus",cue:"北周军攻入邺城",parties:["northern-zhou","chen"]},
        city("向南看","jiankang","chen","建康 · 南陈都城"),
      ],
      sources:[zhou,atlas],
    },
    {
      ...beforeTang,phase:"context",map:"sui-before",next_map:"sui",cutCue:"隋军进入建康",
      factions:[suiFaction,chen],eraLabel:"隋 · 南陈",
      regionalCamera:camera("two-crossings",riverFocus,[111.95,34.01,1.03]),
      when:"581—589年 · 隋承北周，渡江灭陈",area:"大兴 · 广陵 · 横江 · 建康",
      heading:"杨坚接过北周，最后一道大江也渡过去了",
      caption:"587年例 · 隋与南陈相对",
      afterCaption:"589年灭陈 · 600年例示意统一后",
      sites:["changan","guangling","jingkou","hengjiang","caishi","jiankang"],
      opening:"顺江辨认广陵、京口和横江、采石。两路转向陈都建康。",
      spoken:[
        say("五百八十一年，杨坚代北周建立隋。北方大部进了隋的版图，南陈还在江南。现在把地图推到长江下游。","context"),
        say("五百八十九年，贺若弼从广陵渡江，取京口。另一支从建康上游过江，韩擒虎从横江渡到采石。两路向建康推进。"),
        say("隋军进入建康，陈朝结束。先前在地图上南北分开的两片地方，如今由同一个朝廷管辖。","resolution"),
      ],
      actions:[
        city("杨坚代北周建立隋","changan","sui","长安一带 · 杨坚建立隋"),
        character("杨坚代北周建立隋","changan","杨坚","emperor","隋文帝","现在把地图推到长江下游"),
        city("南陈还在江南","jiankang","chen","建康 · 陈都"),
        view("地图推到长江下游",[118.90,32.26,2.33],"从北方移到长江下游。两支隋军由不同江段渡江，目标都是建康。"),
        feature("地图推到长江下游","yangtze","Yangtze",[117.3,31.43,119.8,32.41]),
        city("贺若弼从广陵渡江","guangling","sui","广陵 · 贺若弼启程"),
        bearing("贺若弼从广陵渡江",["guangling","jingkou"],"贺若弼 · 渡江取京口","march","boat","韩擒虎从横江渡到采石"),
        character("取京口","jingkou","贺若弼","officer","由广陵过江","两路向建康推进"),
        city("取京口","jingkou","sui","京口 · 隋军攻取"),
        bearing("韩擒虎从横江渡到采石",["hengjiang","caishi"],"韩擒虎 · 夜渡向采石","march","boat","两路向建康推进"),
        view("另一支从建康上游过江",[118.37,32.02,2.33],"建康上游是横江和采石，韩擒虎从这一段渡江。"),
        city("韩擒虎从横江渡到采石","caishi","sui","采石 · 韩擒虎渡江"),
        character("韩擒虎从横江渡到采石","caishi","韩擒虎","prince","由横江渡到采石","隋军进入建康"),
        bearing("两路向建康推进",["jingkou","jiankang"],"自京口向西趋建康","supply","column","隋军进入建康"),
        bearing("两路向建康推进",["caishi","jiankang"],"自采石向东趋建康","envoy",undefined,"隋军进入建康"),
        {type:"faction-focus",cue:"陈朝结束",parties:["sui"]},
        city("隋军进入建康","jiankang","sui","建康 · 隋军入城"),
      ],
      sources:[sui,riverWar,atlas],
    },
    {
      ...beforeTang,phase:"action",map:"tang-established",next_map:"tang-reunites",cutCue:"唐渐次平定各地",
      factions:[suiFaction,tang],eraLabel:"隋末 · 唐初",
      regionalCamera:camera("jin-yang-to-tang",early,[112.4,35.3,1.05]),
      when:"617—唐初 · 从晋阳到长安，再向洪州",area:"晋阳 · 长安 · 洪州",
      heading:"隋末又乱，唐从晋阳起兵再合南北",
      caption:"617年参考 · 晋阳入关的方向",
      afterCaption:"628年例 · 隋末主要割据基本结束",
      sites:["jinyang","changan","hongzhou"],
      opening:"先沿李渊的进军方向回到长安，再顺着长江以南找洪州。",
      spoken:[
        say("几十年后，隋末战乱再起。六百一十七年，李渊从晋阳起兵，向西南进入关中，次年在长安建立唐朝。","context"),
        say("到六百二十八年，唐渐次平定各地，隋末主要的割据已经结束。唐初的玄奘后来从长安出发，走的是西行的路。"),
        say("今天再往后走几十年，从长安把地图移到东南。长江南面、赣江边的洪州，就是现在的江西南昌。等会儿我们会在这里遇到王勃。","resolution"),
      ],
      actions:[
        city("李渊从晋阳起兵","jinyang","tang","晋阳 · 李渊起兵"),
        character("李渊从晋阳起兵","jinyang","李渊","emperor","由晋阳起兵","在长安建立唐朝"),
        bearing("向西南进入关中",["jinyang","changan"],"李渊 · 向西南入关","march","column","唐渐次平定各地"),
        city("在长安建立唐朝","changan","tang","长安 · 618年建唐"),
        {type:"faction-focus",cue:"唐渐次平定各地",parties:["tang"]},
        view("从长安把地图移到东南",[115.05,31.08,1.23],"从关中转向长江以南。洪州的滕王阁在赣江边。"),
        city("赣江边的洪州","hongzhou","tang","洪州 · 今江西南昌"),
      ],
      sources:[firstTang,sui,atlas,pavilion],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("father-goes-south",wide,[112.6,34.48,1]),
      when:"唐高宗时 · 王勃失职，王福畤南调",area:"绛州龙门 · 长安 · 虢州 · 交趾",
      heading:"去洪州之前，先知道他为什么要去看父亲",
      sites:["dragon","changan","guo","jiaozhi"],
      opening:"标出王勃籍贯与做官的地方，再看父亲的任所为什么到了交趾。",
      spoken:[
        say("王勃是绛州龙门人，今天山西河津一带，早年就以文章出名。唐高宗时，他在沛王府做事，有一次为诸王斗鸡写檄文，高宗认为这是挑起争端，把他赶出了王府。","context"),
        say("后来王勃做了虢州参军，任所约在今河南灵宝一带。两部《唐书》都记了官奴曹达的案子。它们写王勃藏匿曹达，又因怕事情败露而杀了他。王勃遇赦，免死除名。"),
        say("受牵连的还有父亲王福畤。他原在雍州任职，后来被贬为交趾县令。交趾在今越南北部的红河流域。王勃往南赶路，就是要去任所探望父亲。","resolution"),
      ],
      actions:[
        city("王勃是绛州龙门人","dragon","tang","绛州龙门 · 王勃籍贯"),
        character("王勃是绛州龙门人","dragon","王勃","villager","字子安","在沛王府做事"),
        city("在沛王府做事","changan","tang","长安 · 唐高宗时王勃任职"),
        character("把他赶出了王府","changan","唐高宗","emperor","斥出王府","后来王勃做了虢州参军"),
        city("后来王勃做了虢州参军","guo","tang","虢州 · 王勃任参军"),
        focus("官奴曹达的案子","guo","tablet","曹达案见两部《唐书》","史书记案情及遇赦，曹达生平未详。","ink"),
        clear("受牵连的还有父亲"),
        view("受牵连的还有父亲",[110.1,26.3,1.09],"从雍州往南看到交趾。王福畤的任所变化，说明了王勃为什么南下。"),
        bearing("被贬为交趾县令",["changan","jiaozhi"],"王福畤调任 · 向南（示意）","custody",undefined,"王勃往南赶路"),
        city("交趾在今越南北部","jiaozhi","tang","交趾一带 · 父亲的任所"),
        character("交趾在今越南北部","jiaozhi","王福畤","elder","王勃之父 · 交趾令"),
      ],
      sources:[oldBio,newBio,guoSite,southernCounty,tangMap],
    },
    {
      ...frame,phase:"action",contextMap:clearMap,fullMapContext:{contextMap:tangContext},
      regionalCamera:camera("gan-river-pavilion",nanchang,[115.89,28.708,1.05]),
      when:"约675年前后 · 洪州饯宴",area:"洪州 · 赣江 · 滕王阁",
      heading:"席上写的秋水之外，他还有一程路",
      caption:"赣江用今河道定位 · 古阁与宴席确址未详",
      sites:["gan","tengwang"],
      opening:"在赣江东岸看今滕王阁一带，从一段原文进入这场饯宴。",
      storyStrip:{kind:"record",title:"王勃在序里留下了什么",topFirst:true,steps:[
        item("九月登阁","fort","饯宴"),
        item("赣江秋水","water","所见"),
        item("路过洪州","letter","去探亲"),
      ]},
      spoken:[
        say("王勃来到了洪州。把镜头推近赣江，阁就在东岸一带。他在序里写到九月、饯宴和同席的阎都督。至于作序的确切年份，后人说法不同，导览按约六百七十五年前后安排。","context"),
        say("他向外看，看见日暮的天空和江上的秋水。有两句是这样写的。"),
        say(quote.text,"quote"),
        say("他也在序里说，父亲做着县令，自己经过这地方，才碰上这场宴会。至于都督当时怎样听人报句、席上怎样争文，后来的讲本有更详细的故事。序文能让我们听到的，是一位经过洪州、还要赶路的人。","resolution"),
      ],
      actions:[
        feature("把镜头推近赣江","gan","Gan",[115.77,28.60,115.96,28.82]),
        city("阁就在东岸一带","tengwang","tang","滕王阁 · 赣江东岸"),
        character("他在序里写到九月","tengwang","王勃","villager","洪州席上作序","有两句是这样写的"),
        strip("九月、饯宴",0,"《滕王阁序》写了九月饯宴和同席的阎都督。"),
        strip("日暮的天空和江上的秋水",1,"秋水与落霞进入序文。蓝线取今赣江。"),
        original(quote,"他也在序里说"),
        strip("父亲做着县令",2,"原文写家君作宰，自己因途中经过而逢饯宴。"),
        callout("后来的讲本有更详细的故事","《新唐书》等收录宴序故事，听稿、报句的细节无法独立核实。"),
      ],
      sources:[preface,newBio,dates,pavilion,tangMap],
    },
    {
      ...frame,phase:"action",regionalCamera:camera("south-with-an-open-route",south,[111.57,25.43,1.09]),
      when:"约675年前后 · 赴交趾省亲",area:"洪州 · 交趾",
      heading:"离开洪州以后，能确定的是探亲的目的地",
      caption:"两端方向示意 · 航路、落水地点未详",
      sites:["hongzhou","jiaozhi"],
      opening:"把洪州与交趾放在同图比较。地图只标旅行方向，不复原海路。",
      storyStrip:{kind:"record",title:"两部唐书留下的旅途记载",steps:[
        item("旧唐书记","book","渡南海"),
        item("新唐书记","book","溺水后卒"),
      ]},
      spoken:[
        say("从洪州再往南看，王勃想去的交趾，在红河下游一带。虚线只指他要去的方向。几条材料没有给出完整行程，哪一处登船、从哪里渡海，都不能在图上标定。","context"),
        say("《旧唐书》写他渡南海时落水身亡。《新唐书》写他渡海溺水，受惊后去世。两部史书写的年龄也不同。"),
        say("他在海上出事的具体地点，以及这趟有没有见到父亲，现有记载不足以说清。洪州那篇序留下来的时候，他仍把自己写成一个路过的客人。","resolution"),
      ],
      actions:[
        city("从洪州再往南看","hongzhou","tang","洪州 · 赴交趾途中所经"),
        bearing("王勃想去的交趾",["hongzhou","jiaozhi"],"洪州 → 交趾 · 方位示意","envoy",undefined,"《旧唐书》写他渡南海"),
        city("在红河下游一带","jiaozhi","tang","交趾 · 省亲目的地"),
        strip("《旧唐书》写他渡南海",0,"《旧唐书》记渡南海落水而卒，年二十八。"),
        strip("《新唐书》写他渡海溺水",1,"《新唐书》记溺水受惊后卒，年二十九。"),
      ],
      sources:[oldBio,newBio,preface,southernCounty],
    },
    {
      ...frame,phase:"aftermath",map:"today",contextMap:clearMap,
      factions:undefined,eraLabel:"唐后期 · 今日寻迹",
      regionalCamera:camera("han-yu-and-the-pavilion",jiangxi,[115.4,28.39,.99]),
      when:"820年 · 韩愈写新修阁记",area:"袁州 · 洪州 · 今日滕王阁",
      heading:"后来有人没能登阁，还是把修阁的事写了下来",
      caption:"今地图定位 · 唐代地名按史料标记",
      sites:["yuanzhou","tengwang"],
      opening:"回到赣江，和韩愈所任的袁州对照。地图没有画他去登阁的行程。",
      spoken:[
        say("一百多年以后，韩愈读过王勃等人的文章，也想登上滕王阁。被贬往潮州时，他没走洪州。后来离洪州近了，在今天宜春一带的袁州做刺史，仍没能去看。","memory"),
        say("到了八百二十年，洪州地方官王仲舒主持修阁，请韩愈写记。韩愈记下工匠修补朽坏的梁柱和栏杆，也记下自己没有登楼的遗憾。今天赣江边是重建后的滕王阁，王勃写过的秋水，韩愈想要去看的地方，都能从文章里接着读。","resolution"),
      ],
      actions:[
        city("袁州做刺史","yuanzhou","tang","袁州 · 今宜春"),
        character("袁州做刺史","yuanzhou","韩愈","officer","读过序，想登阁","洪州地方官王仲舒"),
        city("洪州地方官王仲舒","tengwang","tang","洪州 · 修葺滕王阁"),
        focus("请韩愈写记","tengwang","book","《新修滕王阁记》","唐元和十五年。韩愈受邀作文，记自己尚未登阁。","ink"),
        view("今天赣江边是重建后",[115.75,28.62,1.57],"现代点位是滕王阁寻迹地。唐代阁与今建筑相隔多次修葺和重建。"),
        clear("今天赣江边是重建后"),
        city("今天赣江边是重建后","tengwang","tang","今日滕王阁 · 赣江东岸"),
      ],
      sources:[hanYu,preface,pavilion],
    },
  ],{shortLabels:true});
}
