import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const jiHongchangId="emotion-exp-ji-hongchang";
export const jiHongchangTitle="吉鸿昌最后托付的，是孩子上学";

const account=["《中国共产党大事记》· 1933年察哈尔民众抗日同盟军","https://cpc.people.com.cn/GB/64162/64164/4415979.html"];
const changcheng=["国防部 · 长城抗战、承德失守及古北口等处作战","https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4831980.html"];
const chahar=["内蒙古党史方志网 · 察哈尔设省及省会张家口","https://www.nmgqq.com.cn/quqinggailan/jianzhiyange/neimengguzizhiqu/13654/13654.html"];
const baochang=["太仆寺旗人民政府 · 宝昌战事与沽源县治小河子","https://www.tpsq.gov.cn/tpsq/mltpsq/rwtpsq/rwls/2023042014420177263/index.html"];
const letter=["《人民日报》海外版与中央档案馆国家档案局 · 吉鸿昌绝笔家书","https://paper.people.com.cn/rmrbhwb/pc/attachement/202512/26/b412b553-96bf-405f-81f0-074680ce66ef.pdf#page=1"];
const rescue=["中国人民大学家书博物馆 · 胡红霞营救与狱中短札","http://jiashu.ruc.edu.cn/jsbl/aqjs/720a36998f474f8d9281b123139616d1.htm"];
const biography=["中国人民抗日战争纪念馆 · 吉鸿昌生平与家书","https://www.1937china.com/kzgdata/html/20260114/176838874383958990285.html"];
const oldHome=["《人民日报》海外版 · 天津红楼、逮捕和移交","https://paper.people.com.cn/rmrbhwb/pc/content/202508/28/content_30100569.html"];
const prison=["新华网 · 北平陆军监狱旧址和遇害时间","https://www.xinhuanet.com/politics/2015-05/31/c_127860330.htm"];
const daughter=["人民政协网 · 吉瑞芝回忆与烈属纪念证","https://www.rmzxw.com.cn/c/2023-01-30/3284038.shtml"];
const family=["《环球人物》· 吉瑞芝口述母亲照料家庭与迁葬扶沟","https://paper.people.com.cn/hqrw/html/2012-04/06/content_1037049.htm"];
const palace=["故宫博物院 · 故宫文物南迁史料馆","https://www.dpm.org.cn/show/253326.html"];
const fang=["中国国家博物馆 · 方志敏《清贫》《可爱的中国》手稿","https://www.chnmuseum.cn/zp/zpml/gmww/202112/t20211207_252708.shtml"];
const areas={
  palace:place("北平故宫 · 今北京",[116.397,39.916],palace,"承接文物南迁篇。转场箭头表示回看华北。","left"),
  shenyang:place("沈阳 · 九一八事变发生地",[123.433,41.804],changcheng,"只标城市。东北色块取015的1936年例。","right"),
  chengde:place("承德 · 当时热河省会",[117.938,40.975],changcheng,"取承德旧城一带。1933年3月4日日军占领。","right"),
  gubeikou:place("古北口 · 长城关口",[117.158,40.694],changcheng,"只标一个主要关口，未把此处当作全段长城。","left"),
  zhangjiakou:place("张家口 · 当时察哈尔省会",[114.890,40.809],chahar,"集结地点按旧城地区约位。","left"),
  zhangbei:place("张北 · 张家口以北",[114.720,41.158],account,"用于辨认由张家口上坝的方向。","right"),
  kangbao:place("康保 · 今河北康保",[114.605,41.853],account,"采用县城约位。","left"),
  baochang:place("宝昌 · 今太仆寺旗宝昌镇",[115.279,41.884],baochang,"取宝昌镇镇区，战斗中的具体部位未标。","right"),
  guyuan:place("沽源 · 当时县治在小河子",[115.745,41.518],baochang,"按沽源县域一带约位，以当时县名标示，图点不是小河子城址。","right"),
  duolun:place("多伦 · 今内蒙古多伦县",[116.485,42.200],account,"采用多伦旧城区一带。","right"),
  tianjin:place("天津 · 法租界一带",[117.199,39.124],oldHome,"城市级约位；红楼为其住处，另作一处旧址。","right"),
  home:place("红楼 · 今天津和平区花园路5号",[117.197,39.119],oldHome,"按中心公园南侧旧居一带标示。","right"),
  taian:place("泰安 · 冯玉祥在泰山一带",[117.131,36.196],rescue,"取泰安城市约位。当时求援的详细行程不详。","left"),
  jail:place("北平陆军监狱旧址 · 今炮局胡同",[116.423,39.947],prison,"按炮局胡同与北平旧城约位，未画出狱内布局。","left"),
  fugou:place("扶沟 · 吉鸿昌故乡",[114.395,34.063],family,"取扶沟县城定位，箭头指向故乡，不标首次葬地确址。","left"),
  nanchang:place("南昌 · 方志敏狱中写作",[115.891,28.683],fang,"只作篇间转场定位，不表示两人有往来。","right"),
};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"ji-hongchang-"+id,bounds,start,compactStart}});
const north=lens("north",[107.2,35.4,129.5,47.4],[119,41.6,1.02],[119.1,41.7,.88]);
const chabei=lens("chabei",[113,39.7,118.1,43.1],[115.5,41.43,1.04],[115.5,41.46,.92]);
const pingjin=lens("pingjin",[113.7,35.3,119.7,41.9],[116.75,39.14,.97],[116.8,39.62,.74]);
const tianjinCity=lens("city",[116.97,38.93,117.4,39.33],[117.19,39.14,1.06],[117.204,39.145,.92]);
const south=lens("south",[111.7,26.6,121.8,42.1],[116.53,34.7,1.01],[116.58,34.7,.90]);
const art={src:"assets/tour/portraits/republic-ji-hongchang.svg",cellSize:96,columns:4,
  roles:["commander","organizer","family","daughter"],caption:"人物标识为身份剪影示意"};
const base={map:"wartime-control",segment:0,mapLayout:"ji-hongchang",prioritizeCityLabels:true,characterArt:art,
  physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const pin=(cue,place,label,owner="ji-site")=>({type:"city-control",cue,place,label,owner});
const actor=(cue,place,name,role,detail,until)=>({...character(cue,place,name,role,detail,until),compact:true});
const route=(cue,path,label,tone="ji-move",until)=>({
  ...arrow(cue,path,label,tone,tone==="ji-gaze"?"direction":"party",until),
  compact:true,priorityLabel:true,directionOverall:true,travelMs:3400,travelerCount:1,
});
const card=(cue,state,place,material)=>({type:"ji-hongchang-visual",cue,state,place,locate:false,panelHeight:state==="letter"?148:132,...(material&&{material})});
const charge={text:"家中余产不可分给别人，留作教养子女等用。",by:"吉鸿昌致胡红霞 · 据中央档案馆联合刊发释文"};

export function jiHongchangEpisode(){
  return episode(areas,[
    {
      ...base,...north,physical_map:false,contextMap:undefined,phase:"opening",when:"1931—1933年 · 东北、热河与察哈尔",area:"沈阳 / 承德 / 古北口 / 张家口",
      heading:"故宫文物向南走的时候，华北北边也打了起来",
      caption:"东北占领底色取1936年例 · 点和箭头讲1933年",
      opening:"从北平看东北与长城两侧。张家口在北平西北，是当时的察哈尔省会。",
      sites:["palace","shenyang","chengde","gubeikou","zhangjiakou"],
      spoken:[
        say("上一篇讲了从北平运走的故宫文物。把时间拨回一九三三年，先看北平城外。九一八事变后，日本占领东北多地，又扶植了伪满洲国。底色用稍晚的一九三六年地图，接下来只看一九三三年的进退。","context"),
        say("一九三三年三月，日军占领了热河省会承德，继续往南，逼近古北口等长城关口。再往西看，张家口是察哈尔省会。日伪军也向这一带的县城扩张。"),
      ],
      actions:[pin(null,"palace","北平 · 接故宫文物南迁"),pin("九一八事变后","shenyang","沈阳 · 九一八事变","ji-threat"),
        card("扶植了伪满洲国","northeast","shenyang"),pin("热河省会承德","chengde","承德 · 1933年3月失守","ji-threat"),
        route("继续往南",["chengde","gubeikou"],"承德向南 → 古北口 · 进攻方向","ji-danger","再往西看"),
        pin("古北口","gubeikou","古北口 · 长城关口"),route("再往西看",["gubeikou","zhangjiakou"],"视线向西 → 张家口","ji-gaze"),
        pin("察哈尔省会","zhangjiakou","张家口 · 察哈尔省会","ji-home"),card("向这一带的县城","chahar","zhangjiakou")],
      sources:[changcheng,chahar,account,palace],
    },
    {
      ...base,...chabei,phase:"action",when:"1933年5—7月 · 察哈尔民众抗日同盟军",area:"张家口 / 康保 / 宝昌 / 沽源 / 多伦",
      heading:"队伍在张家口集结，往北收复四座县城",
      caption:"四座县城分点标示 · 虚线只示有据的主要进向",
      opening:"先认发兵地，再辨各县。宝昌在今天的太仆寺旗，沽源标当时县域一带。",
      sites:["zhangjiakou","kangbao","baochang","guyuan","duolun"],
      spoken:[
        say("吉鸿昌是河南扶沟人，从冯玉祥队伍里的士兵一路做到了军长。五月二十六日，他同冯玉祥、方振武等人在张家口组织察哈尔民众抗日同盟军。"),
        say("冯玉祥任总司令；吉鸿昌带一支队伍向北打。康保、宝昌、沽源先后收复。七月十二日，同盟军又打下多伦。"),
        say("南京方面施压和封锁，日伪军随后反扑。冯玉祥八月离开张家口，同盟军到秋天失败。吉鸿昌后来去了天津。"),
      ],
      actions:[pin(null,"zhangjiakou","张家口 · 同盟军成立","ji-home"),actor("吉鸿昌是","zhangjiakou","吉鸿昌","commander","曾在冯玉祥部从军 · 同盟军将领","五月二十六日"),
        card("在张家口组织","alliance","zhangjiakou"),actor("冯玉祥任总司令","zhangjiakou","冯玉祥","organizer","察哈尔民众抗日同盟军总司令","向北打"),
        route("向北打",["zhangjiakou","zhangbei","kangbao"],"同盟军北进 → 康保","ji-move","七月十二日"),
        pin("康保、宝昌","kangbao","康保 · 收复","ji-home"),pin("宝昌、沽源","baochang","宝昌 · 今太仆寺旗","ji-home"),
        pin("沽源先后","guyuan","沽源 · 县域约位","ji-home"),card("先后收复","counties","baochang"),
        route("七月十二日",["baochang","duolun"],"从宝昌往东北 → 多伦","ji-move","南京方面"),
        pin("打下多伦","duolun","多伦 · 7月12日收复","ji-home"),card("打下多伦","duolun","duolun"),
        card("日伪军随后反扑","setback","duolun"),card("同盟军到秋天失败","disband","zhangjiakou")],
      sources:[account,biography,baochang,oldHome],
    },
    {
      ...base,...tianjinCity,phase:"action",when:"1934年 · 天津法租界",area:"天津 / 红楼",
      heading:"天津的红楼是一家人的住处，也印过抗日报纸",
      caption:"红楼标旧居 · 被捕只标天津法租界一带",
      opening:"放近天津。红楼与被捕分别标示，两个图点都是约位。",
      sites:["home","tianjin"],
      spoken:[
        say("一九三四年，吉鸿昌在天津继续联络抗日人士。他和胡红霞住的红楼，在当时的法租界里。家里设了秘密印刷所，印《民族战旗》，宣传抗日。"),
        say("十一月九日，他在法租界遇袭受伤，被租界当局拘捕。胡红霞接到消息，要赶在他被移交之前想办法。"),
      ],
      actions:[pin(null,"home","红楼 · 花园路5号","ji-home"),actor("继续联络抗日人士","home","吉鸿昌","commander","在天津联络抗日人士","十一月九日"),
        card("家里设了","press","home"),card("被租界当局拘捕","arrest","tianjin"),pin("在法租界遇袭","tianjin","天津法租界 · 被捕一带","ji-threat"),
        actor("胡红霞接到消息","home","胡红霞","family","吉鸿昌的妻子 · 奔走营救"),card("被移交之前","timer","home")],
      sources:[oldHome,biography,rescue],
    },
    {
      ...base,...pingjin,phase:"action",when:"1934年11月 · 两条方向不同的路",area:"天津 / 泰安 / 北平",
      heading:"胡红霞向南去求援，吉鸿昌却被向西北押走",
      caption:"青线求援 · 朱线移交 · 各线为走向示意",
      opening:"留住天津作起点，分别往南看泰安，往西北看北平。",
      sites:["tianjin","taian","jail"],
      spoken:[
        say("中国人民大学家书博物馆记载，胡红霞找过英文报纸，又从天津南下，去泰安找冯玉祥求援。她还想卖掉租界里的房子，聘法国律师阻止移交。"),
        say("营救没有成功。吉鸿昌被由天津移交到北平，关进陆军监狱。两人在地图上走的是两条路。关在里面的人，最后能交出去的是一张纸上的几件家事。"),
      ],
      actions:[pin(null,"tianjin","天津 · 从这里分出两条线","ji-home"),card("找过英文报纸","paper","tianjin"),
        route("从天津南下",["tianjin","taian"],"胡红霞南下 → 泰安求援","ji-help"),
        pin("去泰安找","taian","泰安 · 找冯玉祥求援","ji-home"),actor("去泰安找","taian","胡红霞","family","到泰安寻冯玉祥","营救没有成功"),
        card("聘法国律师","lawyer","tianjin"),route("被由天津移交到北平",["tianjin","jail"],"吉鸿昌被押往西北 → 北平","ji-danger"),
        pin("关进陆军监狱","jail","北平陆军监狱 · 今炮局胡同","ji-threat"),card("两条路","split","tianjin")],
      sources:[rescue,oldHome,prison],
    },
    {
      ...base,...pingjin,quote:charge,phase:"resolution",when:"1934年11月24日 · 北平狱中家书",area:"北平陆军监狱 / 天津",
      heading:"他把家里可用的钱、孩子上学和老人的照应分开写",
      caption:"信文据联合刊载释读 · 信里嘱托和后来经过分别讲",
      opening:"信写在北平。信里孩子上学的地方在天津，地图用连线标嘱托方向。",
      sites:["jail","tianjin"],
      spoken:[
        say("十一月二十四日，吉鸿昌在北平狱中给妻子胡红霞留下短札。信里头，他先说家里剩下的东西怎么用。","resolution"),
        say(charge.text,"quote"),
        say("小儿还在天津，他请喻先生照料孩子上学。家中的继母，则已经托给几个弟弟照应。同一天，吉鸿昌在北平遇害。"),
      ],
      actions:[pin(null,"jail","北平陆军监狱 · 写绝笔","ji-threat"),card("留下短札","letter","jail","ji-hongchang-letter"),
        card(charge.text,"close","jail"),{...original(charge,"小儿还在天津"),beat:null},
        route("小儿还在天津",["jail","tianjin"],"信中嘱托指向天津 → 照料孩子上学","ji-gaze"),
        pin("小儿还在天津","tianjin","天津 · 信中托付孩子读书","ji-home"),card("喻先生照料","school","tianjin"),
        card("几个弟弟照应","elder","jail"),card("在北平遇害","death","jail")],
      sources:[letter,rescue,prison,biography],
    },
    {
      ...base,...south,phase:"aftermath",when:"1935年以后 · 家人、故乡与手稿",area:"天津 / 河南扶沟 / 江西南昌",
      heading:"胡红霞继续把孩子带大，女儿后来讲起父亲",
      caption:"扶沟标故乡县域 · 南昌为下一篇",
      opening:"天津、扶沟和下一篇的南昌分开标。家人后来经历以女儿回忆为据。",
      sites:["tianjin","fugou","nanchang"],
      spoken:[
        say("女儿吉瑞芝后来回忆，母亲在很难的日子里带着她生活。父亲的灵柩后来运回河南扶沟。新中国成立后，母女也曾回去扫墓，并在河南讲父亲的经历。","memory"),
        say("一九五三年，胡红霞领到烈属纪念证。今天，还能看到那封写孩子读书的信。把地图向南移到江西南昌，下一篇也有几页从狱中留下来的文字，写它的人叫方志敏。"),
      ],
      actions:[pin(null,"tianjin","天津 · 女儿后来在此生活","ji-home"),actor("女儿吉瑞芝","tianjin","吉瑞芝","daughter","吉鸿昌的女儿 · 后来讲述父亲的经历","灵柩后来"),
        card("母亲在很难","family","tianjin"),route("灵柩后来",["jail","fugou"],"北平 → 河南扶沟 · 灵柩去向","ji-gaze","新中国成立后"),
        pin("河南扶沟","fugou","扶沟 · 吉鸿昌故乡","ji-home"),card("也曾回去扫墓","remember","fugou"),
        card("烈属纪念证","certificate","fugou"),card("把地图向南","close","fugou"),
        route("向南移到江西南昌",["fugou","nanchang"],"视线往南 → 南昌 · 下一篇","ji-gaze"),pin("江西南昌","nanchang","江西南昌 · 下一篇方志敏")],
      sources:[daughter,family,letter,fang],relatedStories:[link("emotion-exp-fang-zhimin","方志敏的狱中手稿")],
    },
  ],{eraLabel:"民国 · 华北抗战",shortLabels:true});
}
