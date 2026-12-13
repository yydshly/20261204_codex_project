import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

export const tombKeepersId="emotion-folk-tomb-keepers";
export const tombKeepersTitle="守墓与认亲";

const before=["钱学森图书馆 · 展存的离境通知与船票","https://qianxslib.sjtu.edu.cn/exhibit_resources"];
const huang=["央视网 · 黄富财、李周源与张忠说起找墓经过","https://people.cctv.cn/2024/12/06/ARTI0EBYYnZwGiQOycC3L0Ig241206.shtml"];
const sweep=["央视新闻客户端 · 迁葬后首个清明和张忠的原话","https://xinwen.bjd.com.cn/content/s67f075c8e4b068c68f11f6fb.html"];
const burial=["退役军人事务部 · 黄公略生平及2024年东固迁葬仪式","https://tyjrswt.fujian.gov.cn/xwzx/sjyw/202409/t20240925_6529150.htm"];
const identification=["《中国退役军人》访谈 · 2022年东固发掘和亲缘核对","https://dva.hlj.gov.cn/dva/c111619/202409/c00_31771595.shtml"];
const dongguGeo=["Mapcarta / OpenStreetMap 数据 · 东固畲族乡集镇位置","https://mapcarta.com/15970770"];
const liuduGeo=["六渡村行政地名及辖区中心参考","https://www.poi86.com/poi/amap/village/720448/1.html"];
const relative=["新华社 · 陈曾吉档案、陈虎山与陈美善寻亲","https://cpc.people.com.cn/n1/2022/0401/c443592-32390204.html"];
const hainanLetter=["退役军人事务部转载新华社 · 陈虎山回忆最后一封信寄自海南","https://www.mva.gov.cn/xinwen/mtbd/201910/t20191015_32579.html"];
const nameWall=["新华社 · 2019年六位志愿军烈士认亲仪式及名单","https://politics.people.com.cn/BIG5/n1/2019/0929/c1001-31380512.html"];
const certificate=["《人民日报》 · 许玉忠鉴定证书与志愿军烈士身份确认","https://cpc.people.com.cn/n1/2022/0402/c443592-32390798.html"];
const cemetery=["辽宁省人民政府 · 沈阳抗美援朝烈士陵园及安葬者","https://www.ln.gov.cn/web/sqgk/whly/ajjq/sy/2025101511345485958/index.shtml"];
const cemeteryGeo=["Mapcarta / OpenStreetMap way 606918126 · 沈阳抗美援朝烈士陵园","https://mapcarta.com/zh/W606918126"];
const volunteers=["《辽宁日报》 · 常俊杰参与核查文显明的故乡与家属","https://www.ln.gov.cn/web/ywdt/jrln/wzxx2018/2026040908544313775/index.shtml"];
const next=["中国军网 · 杨根思和邱少云与两场战事","https://www.81.cn/ss_208539/9907027.html"];

const places={
  shanghai:place("上海 · 钱学森图书馆",[121.4737,31.2304],before,"承接上一回，用上海市区作视线的起点。","right"),
  jian:place("江西吉安 · 青原区",[115.017,27.106],dongguGeo,"从今青原区城区向东南辨认东固畲族乡。","left"),
  donggu:place("东固畲族乡集镇",[115.392,26.726],dongguGeo,"乡集镇的现代位置，与南边的六渡村区分。","right"),
  liudu:place("六渡村一带",[115.385,26.68],liuduGeo,"按村域约位标出六渡一带。山上的原墓和六渡坳的具体点位不在地图上标定。","left"),
  eastCemetery:place("东固革命烈士陵园一带",[115.395,26.728],burial,"按陵园所在东固集镇一带定位，位置用于与六渡村旧墓区分，不指认陵园入口或墓位。","right"),
  hainan:place("海南岛 · 寄信一带",[109.85,19.17],hainanLetter,"据陈虎山回忆标寄信区域。信件寄出年月及详细投递地址从略。","right"),
  yanji:place("吉林延吉 · 陈曾吉故乡",[129.51,42.91],relative,"根据烈士档案标延吉城市约位，不指认陈家的旧宅。","right"),
  korea:place("朝鲜半岛北部 · 战场约位",[126.58,40.17],relative,"陈曾吉牺牲地和初葬点的确址未在本文考定。点位仅提示半岛北部区域。","right"),
  zhengzhou:place("郑州 · 陈家父女采样地",[113.625,34.746],relative,"报道记陈虎山、陈美善在郑州做亲缘比对采样，不标私家住址。","left"),
  shenyang:{...place("沈阳抗美援朝烈士陵园",[123.44574,41.85264],cemeteryGeo,"点位按现代陵园范围取中部定位，不标个别墓位。","right"),precision:"site"},
  chaoyang:place("辽宁朝阳 · 寻亲志愿者",[120.451,41.574],volunteers,"常俊杰所在团队的城市位置，不指认个人住址。","left"),
  fuxin:place("阜新 · 旧籍贯核对",[121.671,42.022],volunteers,"按市域约位，实际核实到阜新蒙古族自治县建设镇双城子村。","right"),
  liuzhou:place("广西柳州 · 迁葬线索",[109.416,24.326],volunteers,"按城市标两处已报道的安葬线索。没有推绘迁葬路线。","right"),
};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"tomb-keepers-"+id,bounds,start,compactStart}});
const east=lens("jiangnan",[110.5,23.2,124.45,34.7],[117.7,29.16,.94],[117.7,31.66,.78]);
const jiangxi=lens("jiangxi",[114.55,26.18,116.15,27.44],[115.38,26.81,.97],[115.39,27.03,.80]);
const donggu=lens("donggu",[115.24,26.57,115.56,26.83],[115.383,26.701,.97],[115.387,26.746,.80]);
const national=lens("hainan-northeast",[99,15.4,137.5,48.2],[118.1,31.4,.91],[118.55,38.1,.77]);
const northeast=lens("northeast",[109,31.5,134.5,46.9],[121.5,39.27,.94],[121.12,42.18,.81]);
const shenyang=lens("shenyang",[123.23,41.59,123.68,42.10],[123.434,41.847,1.01],[123.446,41.92,.83]);
const base={
  map:"today",segment:0,eraLabel:"当代 · 守墓与寻亲",mapLayout:"tomb-keepers",physical_map:true,prioritizeCityLabels:true,
  contextMap:{replaceTerritories:true,references:[]},
  characterArt:{src:"assets/tour/portraits/modern-tomb-keepers.svg",cellSize:96,columns:8,
    roles:["gao","father","keeper","zhang","chen","brother","daughter","volunteer"],
    caption:"角色缩略图为身份示意。旧墓只标六渡村范围，跨省箭头只表示有记录的通信或寻访关系。",
  },
};
const pin=(cue,place,label)=>({type:"city-control",cue,place,label,owner:"tomb-site"});
const person=(cue,place,name,role,detail,until)=>({
  ...character(cue,place,name,role,detail,until),compact:true,cardWidth:Math.max(121,56+name.length*14,54+detail.length*11),
});
const panel=(cue,state,place,extra={})=>({
  type:"tomb-keepers-visual",cue,state,place,locate:false,
  panelHeight:state==="thanks"?172:state==="generations"?157:149,...extra,
});
const steer=(cue,view,compactView,guidance)=>({type:"guidance",cue,view,compactView,guidance});
const direction=(cue,from,to,label,traveler,until)=>({
  ...arrow(cue,[from,to],label,"tomb-link",traveler,until),compact:true,priorityLabel:true,directionOverall:true,
});

export function tombKeepersEpisode(quote){
  return episode(places,[
    {
      ...base,...east,phase:"opening",when:"先看今天的地图 · 上海到江西",area:"上海 / 吉安东固",
      heading:"从上海往西南，找到江西吉安东固",
      opening:"从上一回的上海转向吉安。故事的起点在青原区东固畲族乡的六渡村。",sites:["shanghai","jian","donggu"],
      spoken:[
        say("上一回在上海，一封家书和一张船票记下了一家人怎么回来。现在视线往西南去，从上海到江西吉安，再到山里的东固。","context"),
        say("东固有个六渡村。村民黄富财小时候上山，发现祖坟旁边有一座墓，唯独它没有写名字。"),
      ],
      actions:[
        pin(null,"shanghai","上海 · 上一回"),panel(null,"previous","shanghai"),
        steer("往西南去",[115.11,27.60,1.05],[115.48,30.18,.80],"从长江口转到江西吉安，再看青原区东南的东固。"),
        pin("江西吉安","jian","吉安 · 青原区"),
        pin("山里的东固","donggu","东固畲族乡"),panel("六渡村","old-mound","donggu"),
      ],sources:[before,huang,dongguGeo,liuduGeo],
    },
    {
      ...base,...jiangxi,phase:"opening",eraLabel:"1931年 · 东固",when:"1931年9月 · 东固六渡",area:"青原区东固 / 六渡村一带",
      heading:"这座墓为什么当年没有写上名字",
      opening:"按今天地名铺底，六渡坳在六渡一带。黄公略遇袭和秘密安葬的具体点位从略。",sites:["jian","donggu","liudu"],
      spoken:[
        say("把时间拨回一九三一年。国民党军围攻红军所在的根据地。九月十五日，红三军军长黄公略带队转移，经过六渡坳时遭飞机袭击，牺牲在那里。"),
        say("据黄家后人的回忆，村里的妇女会主任高春秀接到托付，把黄公略安葬在自家的备用墓穴里。从此墓上没刻名字，地点留在了家里。"),
      ],
      actions:[
        pin(null,"donggu","东固集镇"),pin("六渡坳","liudu","六渡村 · 六渡坳一带"),
        panel("红三军军长黄公略","huang","liudu"),
        person("妇女会主任高春秀","liudu","高春秀","gao","接下托付","备用墓穴里"),
        panel("自家的备用墓穴","secret","liudu"),
      ],sources:[burial,huang,sweep,liuduGeo],
    },
    {
      ...base,...donggu,phase:"action",when:"此后数十年 · 三代照看",area:"东固六渡村一带",
      heading:"高春秀、黄以清、黄富财把同一处地方记了下来",
      opening:"按黄富财口述展示除草、垒石和三代交接；山地关系为示意。",sites:["liudu","donggu"],
      spoken:[
        say("黄富财说，祖母高春秀带着家人祭扫，清掉杂草，用石块记住地方。后来有人要砍树种茶，父亲黄以清请他们留开一点，别伤到墓。"),
        say("二零一五年，黄以清去世前把这件事交给儿子。黄富财继续上山照看，也记着祖母的交代，等那家亲人来。"),
      ],
      actions:[
        pin(null,"liudu","六渡村一带"),panel("清掉杂草","care","liudu"),
        person("父亲黄以清","liudu","黄以清","father","护住旧墓","二零一五年"),
        panel("别伤到墓","leave-clear","liudu"),
        person("黄富财继续上山","liudu","黄富财","keeper","接手照看","等那家亲人来"),
        panel("把这件事交给儿子","generations","liudu"),
      ],sources:[huang,sweep],
    },
    {
      ...base,...donggu,phase:"action",when:"2021—2022年 · 找到旧墓",area:"东固集镇 / 六渡村一带",
      heading:"家属来找墓，村里终于有人把地点接了起来",
      opening:"地方访问记李周源居中联系和黄富财带路。图上只示村域位置。",sites:["donggu","liudu"],
      spoken:[
        say("二零二一年，退役军人事务部组织找墓。黄富财从朋友李周源那里听说，黄公略的外孙张忠来过东固。李周源后来又替两边联系。"),
        say("二零二二年七月，张忠和黄富财在东固见了面。黄富财确认了他的身份，这才领大家到那座墓前。"),
      ],
      actions:[
        pin(null,"donggu","东固 · 寻访"),panel("朋友李周源","contact","donggu"),
        pin("在东固见了面","liudu","六渡村一带 · 旧墓线索"),
        person("张忠和黄富财","liudu","张忠","zhang","黄公略外孙","领大家到那座墓前"),
        panel("领大家到那座墓前","find","liudu"),
      ],sources:[huang,identification],
    },
    {
      ...base,...donggu,phase:"action",when:"2022—2025年 · 核验、安葬与祭扫",area:"六渡村一带 / 东固革命烈士陵园",
      heading:"找到了墓，还要确认是谁安葬在那里",
      opening:"分别演示旧墓线索、亲缘比对和迁葬。新陵园按集镇区域定位，不画实际搬运路线。",sites:["liudu","eastCemetery"],
      spoken:[
        say("工作组在六渡发掘出遗骸。后来，专业人员把遗骸和黄公略亲属的样本做了比对，再由专家核对，确认是黄公略。","resolution"),
        say("二零二四年九月二十五日，遗骸安葬在东固革命烈士陵园。次年清明，黄富财和张忠夫妇到陵园一起祭扫。张忠说。"),
        say(quote.text,"quote"),
      ],
      actions:[
        pin(null,"liudu","六渡村 · 旧墓区域"),
        panel("发掘出遗骸","verify-huang","liudu"),
        pin("东固革命烈士陵园","eastCemetery","东固革命烈士陵园一带"),
        direction("遗骸安葬在","liudu","eastCemetery","旧墓与陵园 · 两处方位",null,"次年清明"),
        panel("东固革命烈士陵园","burial","eastCemetery"),
        panel("一起祭扫","flowers","eastCemetery"),
        panel(quote.text,"thanks","eastCemetery",{text:quote.text,cueKind:"quote"}),
      ],sources:[identification,burial,sweep],
    },
    {
      ...base,...national,phase:"action",when:"另一段寻找 · 1950年前后",area:"海南 / 吉林延吉 / 朝鲜半岛",
      heading:"陈家知道牺牲的是谁，却不知道后来葬在哪里",
      opening:"这一段转入陈曾吉一家的历史。来信方向按回忆连线。寄信年月和投递细路未详。",sites:["hainan","yanji","korea"],
      spoken:[
        say("东固这一家记住了地方。另一段寻找，是家里知道名字，却找不到安葬地。陈曾吉是吉林延吉人，早年当兵。弟弟陈虎山回忆，哥哥最后一封信从海南寄来。","context"),
        say("一九五零年，陈曾吉在朝鲜战场牺牲。他的五叔也在部队，按家人记述，是五叔亲手掩埋了他，又把消息捎回了家。"),
      ],
      actions:[
        pin("吉林延吉人","yanji","吉林延吉 · 陈家"),
        person("陈曾吉是吉林延吉人","yanji","陈曾吉","chen","从延吉参军","从海南寄来"),
        pin("从海南寄来","hainan","海南 · 寄信区域"),
        panel("哥哥最后一封信","last-letter","yanji"),
        direction("从海南寄来","hainan","yanji","家书向北 · 方向示意","letter","在朝鲜战场牺牲"),
        pin("在朝鲜战场牺牲","korea","朝鲜战场 · 区域约位"),
        panel("把消息捎回了家","word","yanji"),
      ],sources:[relative,hainanLetter,nameWall],
    },
    {
      ...base,...northeast,phase:"action",when:"2014—2019年 · 一枚印章",area:"沈阳 / 吉林延吉 / 郑州",
      heading:"一枚印章提供了名字，身份还要用档案和样本核对",
      opening:"区分遗骸归国、发现印章线索、郑州采样三个阶段。画面不重绘遗骸或个人数据。",sites:["shenyang","yanji","zhengzhou"],
      spoken:[
        say("二零一四年，首批在韩志愿军烈士遗骸回到沈阳。后来从归国遗物中清理线索，一枚刻着陈曾吉名字的印章，让寻找有了方向。"),
        say("二零一九年，消息从延吉老家传来。陈虎山和女儿陈美善在郑州提供样本。再和遗骸样本比对，编号零二二所对应的人终于有了确证。"),
      ],
      actions:[
        pin(null,"shenyang","沈阳 · 归国遗骸安葬地"),
        panel("首批在韩志愿军烈士遗骸","return","shenyang"),
        panel("陈曾吉名字的印章","seal","shenyang"),
        pin("从延吉老家传来","yanji","延吉 · 家属线索"),
        pin("在郑州提供样本","zhengzhou","郑州 · 陈家父女提供样本"),
        panel("提供样本","samples","zhengzhou"),
        panel("编号零二二","match","shenyang"),
      ],sources:[relative,certificate,nameWall],
    },
    {
      ...base,...shenyang,phase:"resolution",when:"2019年9月29日 · 沈阳认亲",area:"沈阳抗美援朝烈士陵园",
      heading:"带着兄长的照片，陈虎山找到了墙上的名字",
      opening:"仪式在沈阳抗美援朝烈士陵园举行。名字从报道核对，英名墙和花束为示意。",sites:["shenyang"],
      spoken:[
        say("二零一九年九月二十九日，陈美善陪父亲来到沈阳。陈虎山带着兄长的照片，在英名墙上找到陈曾吉三个字，敬礼，把花放在墙下。","resolution"),
        say("那天确认身份的还有许玉忠等人。亲属收到的鉴定证书，让早年只能口传的姓名，有了可以留在手里的凭据。"),
      ],
      actions:[
        pin(null,"shenyang","沈阳抗美援朝烈士陵园"),
        person("陈美善陪父亲","shenyang","陈美善","daughter","陪父亲认亲","兄长的照片"),
        person("陈虎山带着","shenyang","陈虎山","brother","带来兄长的照片","把花放在墙下"),
        panel("英名墙上找到","name-wall","shenyang"),
        panel("把花放在墙下","salute","shenyang"),
        panel("鉴定证书","certificate","shenyang"),
      ],sources:[relative,nameWall,certificate,cemetery],
    },
    {
      ...base,...national,phase:"aftermath",when:"今天 · 志愿者接着找",area:"辽宁朝阳 / 阜新 / 广西柳州",
      heading:"改过的地名、迁过的墓，也要一件件对上",
      opening:"文显明案是另一宗志愿寻访。地图的线只表示不同地点的资料互查。",sites:["chaoyang","fuxin","liuzhou"],
      spoken:[
        say("今天还有人在找。辽宁朝阳的志愿者常俊杰就帮忙联系过文显明的家属。记者从旧地名找到阜新的村子，亲属也说出了早年到广西柳州祭扫的经历。","memory"),
        say("后来墓迁过，地址对不上。旧地名、家里的记录、陵园的名册，都得一件件核对。"),
      ],
      actions:[
        pin("辽宁朝阳","chaoyang","辽宁朝阳 · 常俊杰"),
        person("志愿者常俊杰","chaoyang","常俊杰","volunteer","核对、联络","找到阜新的村子"),
        pin("找到阜新的村子","fuxin","阜新 · 核对故乡"),
        panel("记者从旧地名","old-place","fuxin"),
        pin("广西柳州祭扫","liuzhou","柳州 · 核对安葬地"),
        {...direction("地址对不上","fuxin","liuzhou","籍贯与安葬地 · 核对线索",null),arrow:false},
        panel("都得一件件核对","compare","fuxin"),
      ],sources:[volunteers,certificate],
    },
    {
      ...base,...national,phase:"aftermath",when:"今天 · 从英名墙接下一篇",area:"江西东固 / 辽宁沈阳",
      heading:"有人把地方记住，有人把名字认回来",
      opening:"此幕回望东固和沈阳。下一篇从陵园转回朝鲜战场的两个地点。",sites:["donggu","shenyang"],
      spoken:[
        say("从东固的旧墓到沈阳的英名墙，留住他们，各有各的办法。有人一代代记住地方，有人把照片和姓名留下来。","memory"),
        say("这座沈阳的陵园还安葬着杨根思和邱少云。下面从这里把时间拨回去，去看看他们各自在朝鲜战场怎样和战友告别。","transition"),
      ],
      actions:[
        pin(null,"donggu","江西东固 · 旧墓与陵园"),
        pin("沈阳的英名墙","shenyang","沈阳 · 英名墙"),panel("把照片和姓名留下来","memory","shenyang"),
        steer("这座沈阳的陵园",[123.45,41.85,1.16],[123.53,44,.92],"回到沈阳，从陵园接到下一篇。"),
        panel("杨根思和邱少云","next","shenyang"),
      ],sources:[huang,cemetery,next],
      relatedStories:[link("emotion-modern-yang-qiu","杨根思与邱少云 · 两处战场")],
    },
  ],{eraLabel:"当代 · 守墓和寻亲",shortLabels:true});
}
