import {arrow,character,episode,link,original,place,say} from "./pre-qin-episode-tools.mjs";

export const dengShichangId="emotion-hero-deng-shichang";
export const dengShichangTitle="邓世昌与致远舰";

const memoir=["《清史稿》卷四六〇 · 邓世昌传","https://www.shidianguji.com/book/LS0025/chapter/1kt95xf4goufg"];
const eyewitness=["镇远舰美籍军官马吉芬 · 1895年《黄海海战亲历记》","https://navyandmarine.org/ondeck/1894YaluBattle.htm"];
const japanese=["日本亚洲历史资料中心 · 1894年9月17日黄海海战报告","https://jacar.go.jp/exhibition/jacarbl-fsjwar-j/main/18940917/index.html"];
const advance=["丹东市图书馆地方资料 · 大东沟护送陆军与两军相遇","https://ddlib.cn/zhuantishujuku/dandonglvyouziyuanzhuantiku/renwenguji/2022-09-01/3905.html"];
const navalHistory=["《威海市志》· 黄海海战与北洋舰队战后去向","https://zx.weihai.gov.cn/art/2024/9/12/art_162756_4886045.html"];
const plaque=["广东省侨办 · 邓世昌纪念馆资料与获救人数记载","https://www.qb.gd.gov.cn/jrqx/content/post_1249200.html"];
const names=["央视 · 致远舰殉难官兵名录","https://m.news.cntv.cn/2015/10/04/ARTI1443929887633469.shtml"];
const dispute=["陈悦 · 《国家人文历史》海战史料对读所涉冲击目标","https://dangshi.people.com.cn/n1/2016/0112/c85037-28041114-4.html"];
const earlier=["中国哲学书电子化计划 · 《中日兵事本末》所载吉野说","https://ctext.org/wiki.pl?chapter=704850&if=gb&remap=gb"];
const photo=["纽卡斯尔图书馆藏 062637 · 致远舰旧影（公版）","https://co-curate.ncl.ac.uk/resources/view/27456/"];
const archae=["辽宁省文旅厅 · 丹东一号沉船水下考古调查","https://whly.ln.gov.cn/whly/wlzt/lnww/qgsdkg/17B1A339016644999B6D5C567BEA7F5C/"];
const finds=["新华社 · 丹东一号确认与陈金揆单筒望远镜","https://www.xinhuanet.com/politics/2017-01/12/c_1120297631.htm"];
const museum=["宁波中国港口博物馆 · 海魂归来致远舰特展","https://www.portmuseum.cn/doc/sx/gbzx/read/30746.shtml"];
const honour=["陈晓平 · 据《香港华字日报》核查广州赐祭","https://www.thepaper.cn/newsDetail_forward_5440555"];
const next=["客家委员会 · 1895年乙未保台战争","https://www.hakka.gov.tw/chhakka/app/data/view?id=308&module=fiveCommemoration&serno=74edf568-2d72-4036-a353-e8f22b10e68b"];

const places={
  pyongyang:place("平壤 · 接左宝贵篇",[125.755,39.029],japanese,"沿用上一篇平壤的标识，灰线表示视线转场。","right"),
  dadong:place("大东沟外海 · 鸭绿江口外战区",[124.011,39.746],advance,"海战区域大致定位，沿用左宝贵篇末的海域点。","below"),
  daku:place("大沽口 · 运兵船起程",[117.755,38.970],advance,"标大沽口一带，津沽至大连湾按海域示方向。","left"),
  bohai:place("渤海中部 · 航向辅助点",[120.43,38.67],advance,"供船线从大沽口驶向大连湾，无停船史事。","above"),
  dalian:place("大连湾 · 舰队接护",[121.789,39.012],eyewitness,"以湾区定位护航会合，不定位旧码头。","above"),
  daliansea:place("大连湾外 · 航向辅助点",[122.188,38.788],advance,"海面转折仅为避免把航线画过陆地。","below"),
  yalu:place("鸭绿江口 · 陆军登岸方向",[124.287,39.921],advance,"表示大东沟附近进江和上岸的方向，具体泊位未定。","above"),
  taedong:place("大同江口外 · 朝鲜西岸",[124.92,38.65],japanese,"表示日方舰队此前活动于半岛西侧海面，航向概示。","right"),
  approach:place("南面来舰 · 开战前来向",[124.13,38.98],eyewitness,"镇远舰军官所记海上来向，用相对方位表示。","below"),
  coast:place("辽宁东港 · 海岸定位",[124.15,39.88],archae,"现代参照，帮助定位丹东港外考古海域。","right"),
  wreckArea:place("丹东近海 · 水下考古海域",[123.885,39.546],archae,"论文发布的是黄海北部考古区域，此点只作区域提示。","left"),
  lushun:place("旅顺口 · 战后返泊方向",[121.255,38.794],navalHistory,"以旅顺军港一带定位。","left"),
  liugong:place("刘公岛 · 威海卫",[122.185,37.507],navalHistory,"只显示后来转入威海卫的去向。","right"),
  guangzhou:place("广州 · 邓氏宗祠及地方纪念",[113.254,23.100],honour,"取广州海珠邓氏宗祠一带定位。","left"),
  changhua:place("彰化 · 接1895年乙未战事",[120.558,24.078],next,"提示将转向台湾中部。","right"),
  qing:place("清朝 · 辽东",[122.10,41.33],navalHistory,"表示辽东半岛和鸭绿江西北一侧属清。","left"),
  korea:place("朝鲜",[126.77,38.36],japanese,"以半岛西部位置标1894年的朝鲜。","right"),
};
const art={src:"assets/tour/portraits/qing-zhiyuan.svg",cellSize:96,columns:4,
  roles:["captain","mate","engineer","admiral"],caption:"人物按舰上岗位绘制示意"};
const base={map:"taiwan-before",segment:0,mapLayout:"deng-shichang",prioritizeCityLabels:true,characterArt:art};
const lens=(id,bounds,start,compactStart)=>({regionalCamera:{id:"deng-shichang-"+id,bounds,start,compactStart}});
const gulf=lens("gulf",[116.6,36.8,128.7,42.25],[122.65,39.43,1],[123.10,39.35,.88]);
const water=lens("water",[121.85,38.40,126.0,40.75],[123.93,39.48,1],[123.93,39.48,.90]);
const coast=lens("coast",[122.04,38.69,125.79,41.05],[123.94,39.78,1],[123.93,39.72,.9]);
const south=lens("south",[109,20.0,128.1,43.15],[120.15,31.35,1],[120.22,31.75,.91]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const travel=(cue,path,direction,tone,until,traveler="boat")=>({
  ...arrow(cue,path,direction,tone,traveler,until),water:traveler==="boat",compact:true,priorityLabel:true,
  directionOverall:true,travelMs:4150,travelerCount:1,
});
const card=(cue,state,place="dadong",material)=>({type:"deng-shichang-visual",cue,state,place,locate:false,
  panelHeight:["photo","meeting","sinking","plate","telescope"].includes(state)?166:146,
  ...(material&&{material}),
});
const clear=cue=>({type:"deng-shichang-visual",cue,state:"close"});
const deng=(cue,detail,until)=>character(cue,"dadong","邓世昌","captain",detail,until);

export function dengShichangEpisode(quote){
  return episode(places,[
    {
      ...base,...gulf,phase:"opening",when:"1894年9月15—16日 · 渤海与黄海北部",area:"平壤 / 大沽口 / 大连湾 / 大东沟",
      heading:"平壤在陆上，北洋舰队在为陆军跑海路",
      caption:"015的1894年例 · 灰线是导览转场，船线只示航向",
      opening:"先认清辽东、朝鲜和鸭绿江口。上一站是平壤，这一站是江口外的黄海。",
      sites:["pyongyang","daku","dalian","yalu","dadong"],
      spoken:[
        say("左宝贵守的是朝鲜的平壤。这一回，把眼光从平壤移到鸭绿江口外。河口西侧是清朝的辽东，往外就是黄海北部的大东沟海面。清廷要把援军送到鸭绿江一带。","context"),
        say("运兵船从大沽口驶来，在大连湾会合。北洋提督丁汝昌带军舰护送。九月十六日，船队到了大东沟，陆军和辎重陆续上岸。运兵船负责载人，军舰负责护住这段航程。"),
      ],
      actions:[
        pin(null,"pyongyang","平壤 · 接左宝贵篇"),
        pin(null,"korea","朝鲜","korea"),
        travel("从平壤移到鸭绿江口外",["pyongyang","dadong"],"陆战转海战 · 视线移向大东沟","deng-shift","运兵船从大沽口","direction"),
        pin("河口西侧","qing","清朝 · 辽东","qing"),
        pin("鸭绿江口外","yalu","鸭绿江口"),
        pin("大东沟海面","dadong","大东沟外海","sea"),
        pin("从大沽口驶来","daku","大沽口 · 运兵船出发","qing"),
        travel("从大沽口驶来",["daku","bohai","dalian"],"由渤海向东 · 大沽口至大连湾","deng-transport","丁汝昌带军舰","boat"),
        pin("在大连湾会合","dalian","大连湾 · 接护","qing"),
        character("丁汝昌带军舰","dalian","丁汝昌","admiral","北洋海军提督","九月十六日"),
        travel("九月十六日",["dalian","daliansea","dadong"],"东北向 · 大连湾至大东沟","deng-qing","陆军和辎重"),
        pin("陆军和辎重陆续上岸","yalu","鸭绿江口 · 陆军上岸","qing"),
        card("运兵船负责载人","escort"),
      ],sources:[advance,eyewitness,navalHistory],
    },
    {
      ...base,...water,phase:"action",when:"1894年9月17日 · 两支舰队相遇",area:"大东沟外海 / 朝鲜西部外海",
      heading:"外海望见来舰，两支舰队在江口外相遇",
      caption:"船只和来向为示意 · 不标各舰当时的精确位置",
      sites:["dadong","yalu","taedong"],
      spoken:[
        say("十七日上午，北洋军舰还在大东沟外海。日本联合舰队从朝鲜西岸外海一侧过来，清舰后来望见南面冒烟的来船。带队的是伊东祐亨。中午前后，两边开火。"),
        say("北洋提督丁汝昌坐在定远舰上，镇远也在中间，其他军舰分在两侧。马吉芬从镇远写到，日舰一艘跟着一艘驶来。图上只用几艘船区分两队和来向。"),
      ],
      actions:[
        pin(null,"dadong","北洋舰队 · 大东沟外海","qing"),
        pin("朝鲜西岸外海","taedong","朝鲜西岸外海 · 日方来向","japan"),
        travel("日本联合舰队从朝鲜西岸",["taedong","approach","dadong"],"由南面外海接近大东沟","deng-japan","中午前后"),
        pin("中午前后","dadong","9月17日 · 两舰队交战","sea"),
        card("定远舰上","meeting"),
      ],sources:[eyewitness,japanese,advance],
    },
    {
      ...base,...water,phase:"action",when:"开战后 · 定远与致远",area:"大东沟外海 / 定远舰 / 致远舰",
      heading:"旗舰的旗垂下来，致远升起本舰的旗",
      caption:"舰船缩略图为身份示意 · 旗帜细节取《清史稿》",
      sites:["dadong","yalu"],
      quote,
      spoken:[
        say("从舰队中认出致远。邓世昌是舰长，当时称管带。他在福州船政学堂学驾驶和测量，后来到英国接舰。这里这张旧影，留下了致远原本的样子。"),
        say("《清史稿》记，旗舰定远受创，帅旗倒了。邓世昌怕别舰以为主帅不能指挥，就升起致远自己的舰旗。战斗越打越近，致远也受了重创。传记记下他对将士说的话。"),
        ...(quote?[say(quote.text,"quote")]:[]),
      ],
      actions:[
        pin(null,"dadong","北洋队列中的致远","qing"),
        deng("邓世昌是舰长","致远舰管带","这里这张"),
        card("这里这张旧影","photo","dadong","deng-zhiyuan-photo"),
        card("帅旗倒了","flagDown"),
        card("升起致远自己的舰旗","flagUp"),
        card("致远也受了重创","hit"),
        ...(quote?[original(quote)]:[]),
      ],sources:[memoir,photo,eyewitness],
    },
    {
      ...base,...water,phase:"action",when:"1894年9月17日 · 致远最后的航向",area:"大东沟外海",
      heading:"致远驶向日舰，记载对目标和沉因有分歧",
      caption:"海面示意 · 不把有争议的目标画成确定航线",
      sites:["dadong"],
      spoken:[
        say("致远已经倾斜，随后沉没。《清史稿》说它想撞吉野，中鱼雷而沉。镇远舰上的马吉芬也写它向日舰冲去，却说看不清究竟发生了什么，推测是重炮弹打中舰身。"),
        say("后来也有研究按航迹提出，致远船头所朝是松岛所在的日军本队。想撞哪艘，最后为什么沉，史料各有说法。能确认的是，致远当天下沉，吉野没有被撞沉。","resolution"),
      ],
      actions:[
        pin(null,"dadong","黄海交战海域","sea"),
        card("随后沉没","sinking"),
        card("它想撞吉野","accountQing"),
        card("马吉芬也写","accountWitness"),
        card("松岛所在的日军本队","accountStudy"),
        card("史料各有说法","openQuestion"),
      ],sources:[memoir,eyewitness,earlier,dispute,japanese,navalHistory],
    },
    {
      ...base,...water,phase:"resolution",when:"舰沉当日 · 落水、遇难与获救",area:"大东沟外海",
      heading:"有些姓名留在名录，有人被接上民船",
      caption:"获救人数依来源分列 · 舰员图形不代表人数",
      sites:["dadong"],
      spoken:[
        say("邓世昌没能回来。传记说，他落水后没有登上赶来救援的船。舰上的大副陈金揆、管轮刘应霖也遇难。管轮负责轮机。遇难名录里，还能看到驾驶、炮手和水手的姓名。"),
        say("有少数人活下来。马吉芬写，七人攀在一个救生圈上，漂向岸边，被一艘民船接了上去。邓世昌纪念馆所据名录有六人获救的说法。人数有出入，不能照早期传记讲成无一生还。","memory"),
      ],
      actions:[
        pin(null,"dadong","致远沉没 · 海域参照","sea"),
        card("没有登上赶来救援的船","death"),
        {...character("大副陈金揆","dadong","陈金揆","mate","致远帮带大副","有少数人"),slot:"first-mate"},
        {...character("管轮刘应霖","dadong","刘应霖","engineer","轮机总管","有少数人"),slot:"chief-engineer"},
        card("还能看到驾驶","crew"),
        card("攀在一个救生圈上","rescue"),
        card("六人获救的说法","counts"),
      ],sources:[memoir,names,eyewitness,plaque],
    },
    {
      ...base,...gulf,phase:"aftermath",when:"1894年秋以后 · 旅顺口与威海卫",area:"大东沟 / 旅顺 / 刘公岛",
      heading:"还有船回到了岸边，广州后来收到赐祭消息",
      caption:"海线只表示战后返泊方向 · 与黄海交战来向分开",
      sites:["dadong","lushun","liugong"],
      spoken:[
        say("日舰退出当日战场。北洋多舰沉没，剩下的军舰返旅顺，后来转往威海卫。黄海这一场打完了，战事还继续往南移。"),
        say("清廷后来追谥邓世昌为壮节，也议恤阵亡将士。广州邓氏宗祠举行赐祭，当年的《香港华字日报》留下了一份消息。","memory"),
      ],
      actions:[
        pin(null,"dadong","大东沟 · 9月17日海战","sea"),
        travel("剩下的军舰返旅顺",["dadong","daliansea","lushun"],"向西南返泊 · 大东沟 → 旅顺","deng-qing","后来转往威海卫"),
        pin("军舰返旅顺","lushun","旅顺口 · 返泊","qing"),
        travel("后来转往威海卫",["lushun","liugong"],"越过海峡 · 旅顺 → 威海卫","deng-qing"),
        pin("转往威海卫","liugong","威海卫 · 刘公岛","qing"),
        card("追谥邓世昌","honour","liugong"),
      ],sources:[navalHistory,eyewitness,memoir,honour],
    },
    {
      ...base,...coast,phase:"aftermath",when:"2013—2015年 · 找到并辨认沉舰",area:"丹东近海 / 大鹿岛外海一带",
      heading:"瓷片合起来，读出了致远两个字",
      caption:"标示公开材料所说的考古海域 · 器物为线描示意",
      sites:["coast","wreckArea","dadong"],
      spoken:[
        say("把镜头转回丹东近海。二〇一三年，这一带发现沉船，考古队先叫它丹东一号。船体损坏很重，队员先辨认舱室、方形舷窗，又从泥沙中找到瓷片。"),
        say("瓷片拼合后，盘心是篆书的致远二字。研究人员还拿靖远舰的同类餐具比对。二〇一五年，专家把带舰名的物件、舰体遗存和档案合起来，确认了丹东一号的身份。","memory"),
      ],
      actions:[
        pin(null,"coast","丹东东港 · 今地参照"),
        pin("这一带发现沉船","wreckArea","丹东近海 · 考古海域","sea"),
        card("先叫它丹东一号","survey","wreckArea"),
        card("瓷片拼合后","plate","wreckArea"),
        card("确认了丹东一号的身份","identified","wreckArea"),
      ],sources:[archae,finds,museum],
    },
    {
      ...base,...coast,phase:"aftermath",when:"2016年 · 出水的望远镜",area:"丹东近海 / 致远舰水下考古",
      heading:"舰名之外，还有一个人的名字",
      caption:"望远镜为线描示意 · 姓名根据考古发布",
      sites:["coast","wreckArea"],
      spoken:[
        say("二〇一六年，考古队又找到一支单筒望远镜。镜片上有英文刻字，研究人员认出，那是致远舰大副陈金揆的名字。后来有博物馆把镜和餐盘放进展览，让人看到舰员自己的东西。","memory"),
        say("方窗、舱室和瓷盘让人辨出舰，刻字又认出一个人。出水物中也有鱼雷引信，这是一件零件。单凭它，不能说是哪艘舰放了鱼雷，也定不下致远最后的沉因。"),
      ],
      actions:[
        pin(null,"wreckArea","致远舰 · 丹东近海考古","sea"),
        card("找到一支单筒望远镜","telescope","wreckArea"),
        character("大副陈金揆","wreckArea","陈金揆","mate","望远镜上的名字","方窗、舱室"),
        card("把镜和餐盘放进展览","display","wreckArea"),
        card("这是一件零件","limits","wreckArea"),
      ],sources:[archae,finds,museum],
    },
    {
      ...base,...south,phase:"aftermath",when:"回到1895年 · 台湾与澎湖",area:"大东沟 / 台湾海峡 / 彰化",
      heading:"致远留在黄海，战败的后果传到了台湾",
      caption:"灰线是南移的导览视线 · 与军舰航线分开",
      sites:["dadong","changhua"],
      spoken:[
        say("故事从平壤来到黄海。最后让我们记住致远的，还有一片写着舰名的瓷片，和陈金揆用过的望远镜。","memory"),
        say("顺着时间往下走，一八九五年，清廷签下《马关条约》，割让台湾和澎湖。地图沿海向南。下一篇，从台湾岛上的吴汤兴和徐骧说起，看条约落下以后，当地人怎样选择。","transition"),
      ],
      actions:[
        pin(null,"dadong","大东沟外海 · 9月17日"),
        travel("地图沿海向南",["dadong","changhua"],"沿海向南 · 从黄海转到台湾","deng-shift",null,"direction"),
        pin("台湾岛上的吴汤兴","changhua","彰化 · 接乙未战事"),
      ],relatedStories:[link("emotion-ed-taiwan-1895","吴汤兴、徐骧走到各自的前线")],sources:[finds,next],
    },
  ],{eraLabel:"晚清 · 甲午黄海海战",shortLabels:true});
}
