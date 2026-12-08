import {arrow,callout,episode,focus,link,original,place,point,say} from "./pre-qin-episode-tools.mjs";

export const wujiangId = "emotion-v4-xiang-yu-wujiang";
export const wujiangTitle = "项羽乌江 · 有船，为什么没渡";

const xiang = ["《史记·项羽本纪》","https://zh.wikisource.org/wiki/史記/卷007"];
const gaozu = ["《史记·高祖本纪》","https://zh.wikisource.org/wiki/史記/卷008"];
const han = ["《汉书·陈胜项籍传》","https://zh.wikisource.org/wiki/漢書/卷031"];
const gaixia = ["固镇县人民政府 · 垓下遗址的位置","https://www.guzhen.gov.cn/zjgz/gzgk/gjjs/gxyz/index.html"];
const footprints = ["定远县政协文史资料 · 阴陵、东城的地方指认","https://www.dyxzx.gov.cn/content/detail/52fd7c9e356cf4cf2a1baca4.html"];
const dispute = ["《文史哲》2010 年第 2 期 · 项羽死地争议","https://www.lhp.sdu.edu.cn/__local/2/C6/9A/538C08528E01F84BE0D618A0D38_5FB4E2D0_E7CC3A.pdf#page=107"];
const li = ["陈元锋论李清照《乌江》 · 山东师范大学","https://www.sdnu.edu.cn/info/1094/9441.htm"];
const theatre = ["澳门邮电 · 京剧《霸王别姬》的取材与情节","https://www.ctt.gov.mo/oss/philately/stampimages/mac201705/issue-info.chs.pdf#page=1"];
const shrine = ["南京大学历史学院 · 和县乌江霸王祠","https://history.nju.edu.cn/06/22/c28497a460322/page.htm"];

const places = {
  gaixia:place("垓下 · 今皖北沱河一带",[117.421,33.319],gaixia,"承接楚汉篇，采用固镇濠城垓下遗址一带定位。古战场范围有不同说法。"),
  huai:place("淮河 · 今皖中北部河段",[117.53,32.95],xiang,"《项羽本纪》记渡淮，未注明渡口。标今河段的方位，不是渡口。","left"),
  yinling:place("阴陵 · 今安徽定远西北一带",[117.35,32.61],footprints,"地方文史资料把阴陵故城指向靠山古城村一带。大泽范围与入泽点都未定。","left"),
  eastCity:place("东城 · 今安徽定远东南一带",[117.83,32.34],footprints,"地方文史资料把故城指向定远大桥三官村一带。战斗处及终战地点仍有讨论。"),
  wujiang:place("乌江 · 今安徽和县乌江镇一带",[118.458,31.861],shrine,"以传统纪念区域定位《项羽本纪》的乌江段。秦汉渡口和死亡处都不作精确落点。","left"),
  river:place("长江 · 现代河道参照",[118.49,31.77],shrine,"为辨认江东和乌江一带的方位，图中显示现代长江河段。古渡口未复原。"),
  jiangdong:place("江东 · 长江对岸的方向",[118.62,31.80],xiang,"亭长所说的江东是一个地区。图点用来指方向，不表示船曾在这里靠岸。"),
  shrine:{...place("霸王祠 · 今和县乌江镇",[118.466,31.848],shrine,"今凤凰山上的纪念场所。用它说明后人如何纪念。","left"),precision:"site"},
};
const front=[114.6,30.7,120.1,35.7];
const trail=[116.0,31.05,119.1,34.2];
const water=[118.04,31.47,118.92,32.12];
const camera=(id,bounds,start)=>({id:wujiangId+"-"+id,bounds,start});
const view=(cue,guidance,target)=>({...callout(cue,guidance),view:target});
const tag=(cue,site,symbol,title,detail,tone,stageLabel,stageDetail)=>
  ({...focus(cue,site,symbol,title,detail,tone),stageLabel,stageDetail});
const route=(cue,path,label,tone,travelMs,until)=>
  ({...arrow(cue,path,label,tone,"rider",until),compact:true,travelMs});
const bearing=(cue,path,direction,until)=>
  ({type:"bearing",cue,paths:[path],direction,approximate:true,arrow:true,compact:true,tone:"planned",until});
const bank={physical_map:true,contextMap:{replaceTerritories:true,territories:{},references:[]}};
const followers=[
  {name:"垓下",event:"八百余骑突围"},
  {name:"渡淮后",event:"百余骑尚随行"},
  {name:"到东城",event:"只剩二十八骑"},
];

export function wujiangEpisode(quote) {
  return episode(places,[
    {
      phase:"opening",map:"chu-han-rivalry",regionalCamera:camera("siege",front,[117.22,33.4,1.52]),
      heading:"回到垓下，先看包围里的人",
      when:"前202年前后 · 楚汉决战",area:"垓下 · 今皖北沱河一带",sites:["gaixia"],
      opening:"从楚汉篇的结局回到垓下。地标取今濠城一带，围线只表示被围。",
      caption:"约前203年楚汉疆域作底 · 垓下按遗址一带定位",
      spoken:[
        say("楚汉篇已经讲到刘邦建汉。现在把时间拨回垓下之围。项羽的楚军兵少粮尽，营外是汉军和各路诸侯的军队。","context"),
        say("按《项羽本纪》，营外四面传来楚地的歌。项羽以为汉军已占了楚地。帐中有一位名叫虞的女子，史书说她跟着项羽唱。项羽哭了，身边的人也哭。"),
        say("到了夜里，项羽带骑兵往南冲出包围。谁能继续跟上，接下来每过一处，史书留下的合数都在变。","question"),
      ],
      actions:[
        point("垓下之围","gaixia"),
        {type:"route",cue:"营外是汉军",rings:["gaixia"],paths:[],until:"往南冲出包围"},
        tag("兵少粮尽","gaixia","soldier","垓下 · 粮尽被围","汉军和诸侯军在楚营外","army","楚营","兵少粮尽"),
        tag("名叫虞的女子","gaixia","flute","帐中 · 虞和歌","《项羽本纪》只记和歌及众人哭泣","memory","楚歌","帐中和歌"),
        tag("往南冲出包围","gaixia","person","垓下 · 楚骑夜间突围","从营外向南离开","ink","南下","楚骑突围"),
      ],
      sources:[xiang,gaixia],
    },
    {
      phase:"action",map:"chu-han-rivalry",regionalCamera:camera("flight",trail,[117.55,33.22,1.55]),
      heading:"从夜里突围到渡淮，跟上的人一站站变少",
      when:"前202年前后 · 垓下突围后",area:"垓下 → 淮河 → 阴陵",sites:["gaixia","huai","yinling"],
      opening:"从垓下往南。经过淮河与阴陵，古道、渡口和大泽按史书不能精确复原。",
      caption:"虚线连史书记下的方位 · 渡口与大泽确址未详",
      spoken:[
        say("司马迁说，项羽带八百多骑出了垓下。天亮后汉军发现，派灌婴领骑兵追赶。"),
        say("项羽渡过淮河，只剩一百多骑跟着。到了阴陵，他迷了路，问路旁的农人。农人叫他们向左走，结果一行人陷进大泽，汉军追了上来。"),
        say("出营的八百多骑，没人留下完整名册。后面少了谁、是在哪一段走散的，史书没有写。"),
      ],
      actions:[
        point("出了垓下","gaixia"),
        tag("八百多骑","gaixia","person","垓下 · 八百余骑随行","见《项羽本纪》，非逐人名册","ink","垓下","八百余骑"),
        route("出了垓下",["gaixia","huai"],"楚骑南退 · 渡淮方向","envoy",5400,"到了阴陵"),
        point("渡过淮河","huai"),
        view("渡过淮河","从垓下往南找到淮河。虚线经过的是河段方向，具体渡口未详。",[117.46,32.99,1.4]),
        tag("一百多骑跟着","huai","water","渡淮后 · 百余骑仍随","渡口未详，以今河段参照","geography","淮河","百余骑"),
        route("到了阴陵",["huai","yinling"],"渡淮后 · 转往阴陵","envoy",3400),
        point("到了阴陵","yinling"),
        view("到了阴陵","视线转到今定远西北一带。阴陵取地方指认，大泽的边界不作复原。",[117.34,32.73,1.55]),
        tag("问路旁的农人","yinling","person","阴陵 · 问路后陷入大泽","史书未记农人姓名及其动机","blocked","阴陵","误入大泽"),
      ],
      sources:[xiang,footprints],
    },
    {
      phase:"action",map:"chu-han-rivalry",regionalCamera:camera("eastcity",trail,[117.49,32.59,1.48]),
      heading:"转到东城，项羽身边只剩二十八骑",
      when:"前202年前后 · 东城一带",area:"阴陵 → 东城",sites:["yinling","eastCity"],
      opening:"东城点取今定远东南的传统地望。古城约位与战斗地点有别。",
      caption:"东城取传统区域 · 实际行路未详",
      spoken:[
        say("《项羽本纪》接着写，项羽摆脱大泽，往东到了东城，身边只剩二十八骑。汉军还有人追来。"),
        say("他把余下的骑兵分成几队突围。司马迁写，再集合时，又少了两人。谁走到最后，我们不知道。"),
        say("项羽在东城说，是天要亡他，觉得自己打仗没有错。接下来的《项羽本纪》，把镜头带到了乌江。","resolution"),
      ],
      actions:[
        point("摆脱大泽","yinling"),
        route("往东到了东城",["yinling","eastCity"],"楚骑东走 · 东城方向","envoy",3700),
        point("往东到了东城","eastCity"),
        view("往东到了东城","从阴陵向东看东城。这里先按照《项羽本纪》讲述经过。",[117.77,32.43,1.68]),
        tag("二十八骑","eastCity","soldier","东城 · 只剩二十八骑","汉军仍在追赶","ink","东城","二十八骑"),
        {type:"person-chain",place:"eastCity",rows:followers,active:2,cue:"再集合时"},
      ],
      sources:[xiang,han,footprints],
    },
    {
      phase:"action",map:"chu-han-rivalry",...bank,regionalCamera:camera("boat",trail,[118.12,32.1,1.35]),
      heading:"亭长把船靠岸，项羽没有上船",
      when:"前202年前后 · 《项羽本纪》的乌江段",area:"乌江 · 长江 · 江东方向",sites:["wujiang","river","jiangdong"],
      opening:"按本纪正文切到乌江。河道用今天的长江辨方向，古渡口未复原。",
      caption:"乌江传统指认区域 · 今长江只作方位参照",
      spoken:[
        say("按《项羽本纪》的乌江段，乌江亭长把船靠了岸，劝项羽赶快渡江。他认为，江东还有土地和人手，回去还可以立足。眼下只有他这条船，追兵一时也过不去。"),
        say("项羽却想起，当初跟他渡江向西的江东子弟。他说自己带出来八千人，如今无人随他回乡。即使江东父兄还肯让他为王，他也觉得无颜相见。"),
        say(quote.text,"quote"),
        say("他把马送给亭长，人留在了这边。司马迁没有再写亭长的下落。","resolution"),
      ],
      actions:[
        bearing("按《项羽本纪》的乌江段",["eastCity","wujiang"],"本纪正文转到乌江 · 行程未详","把船靠了岸"),
        view("把船靠了岸","镜头推到和县乌江一带。今长江用来认方向。",[118.48,31.86,4.5]),
        point("乌江亭长把船靠了岸","wujiang"),
        {type:"river-feature",place:"river",river:"Yangtze",bounds:[118.15,31.55,118.80,32.10],tone:"river",cue:"赶快渡江"},
        {type:"actor",place:"wujiang",symbol:"boat",cue:"把船靠了岸",until:"人留在了这边"},
        tag("把船靠了岸","wujiang","boat","乌江亭长 · 有船等候","劝他趁追兵尚未赶到渡江","geography","亭长","船在岸边"),
        point("江东还有土地","jiangdong"),
        tag("觉得无颜相见","wujiang","person","项羽 · 拒绝渡江","想起当初渡江向西的江东子弟","ink","项羽","没有上船"),
        original(quote,"他把马送给亭长"),
        tag("他把马送给亭长","wujiang","person","乌江 · 马送给亭长","项羽自己没有过江","memory","人留岸边","把马留下"),
      ],
      sources:[xiang,han,shrine],
    },
    {
      phase:"action",map:"chu-han-rivalry",regionalCamera:camera("two-sites",trail,[118.12,32.12,1.48]),
      heading:"本纪写到乌江，别篇写东城",
      when:"前202年前后 · 终战地点有讨论",area:"乌江 · 东城",sites:["wujiang","eastCity"],
      opening:"先依据《项羽本纪》讲到结局，再并列东城与乌江两处。虚线只示两地方向。",
      caption:"乌江与东城并列 · 死地与行程有讨论",
      spoken:[
        say("《项羽本纪》在乌江这段写，项羽和剩下的人下马迎战。他认出汉军里的旧识吕马童，最后自刎。"),
        say("但同一篇的结语说他身死东城，《高祖本纪》也把追杀记在东城。有研究认为乌江就在当时东城的辖境，也有研究认为项羽死在东城一带，没有走到乌江。两种读法至今有讨论。"),
        say("楚地相继归汉，鲁地最后才降。《史记》记刘邦最终按鲁公的礼节安葬项羽。至于他把败亡归给天，司马迁认为他没有反省自己。","resolution"),
      ],
      actions:[
        point("乌江这段写","wujiang"),
        tag("旧识吕马童","wujiang","person","《项羽本纪》正文 · 乌江","项羽认出吕马童，最后自刎","loss","乌江","本纪所记"),
        point("身死东城","eastCity"),
        bearing("身死东城",["eastCity","wujiang"],"两地相对方位 · 行止有争议"),
        view("身死东城","先对照史书记下的两地。地图上的连线只用来比较它们的方位。",[118.10,32.06,1.28]),
        tag("《高祖本纪》也把追杀记在东城","eastCity","book","《高祖本纪》 · 追杀记在东城","和乌江段怎样对读，学者有异说","memory","东城","另处记载"),
      ],
      sources:[xiang,gaozu,han,dispute],
    },
    {
      phase:"aftermath",map:"today",...bank,regionalCamera:camera("memory",water,[118.45,31.86,1.38]),
      heading:"诗里记未渡，戏里演别姬",
      when:"宋代至今 · 诗、戏曲与纪念地",area:"和县乌江 · 霸王祠",sites:["shrine"],
      opening:"地图切到今天。霸王祠是纪念地；诗文和戏曲呈现后人怎样读这段故事。",
      caption:"后世回响 · 现代纪念地",
      spoken:[
        say("许多年后，李清照写至今思项羽，不肯过江东。她记住的是那条船就在岸边，项羽却没有过江。","memory"),
        say("京剧《霸王别姬》把帐中的和歌演成舞剑、自刎。那是戏里的虞姬。《项羽本纪》只写她和歌，她后来怎样，正文没有交代。","memory"),
        say("今天到安徽和县乌江镇，还能看到纪念项羽的霸王祠。史书写败军和归路，诗和戏又各自选了一幕留下来。","resolution"),
      ],
      actions:[
        point("李清照写","shrine"),
        tag("李清照写","shrine","book","李清照 · 《乌江》","后人写项羽不肯过江","memory","宋诗","不肯过江东"),
        tag("演成舞剑、自刎","shrine","flute","京剧《霸王别姬》 · 后世演绎","虞姬舞剑、自刎属于戏中情节","tradition","京剧","舞台上的虞姬"),
        tag("还能看到纪念项羽的霸王祠","shrine","fort","和县乌江 · 霸王祠","今日纪念地","geography","寻迹","霸王祠"),
      ],
      relatedStories:[link("emotion-folk-tian-heng","田横与岛上等消息的人")],
      sources:[xiang,li,theatre,shrine],
    },
  ],{eraLabel:"楚汉之际",shortLabels:true});
}
