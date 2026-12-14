import {arrow,character,episode,link,place,say} from "./pre-qin-episode-tools.mjs";

import {weihaiCoast,weihaiCoastCredit} from "./weihai-coast.mjs";

export const liugongdaoId="guard-mq-liugongdao";
export const liugongdaoTitle="威海卫失守前后";

const advance=["《威海市志》· 登陆、两岸炮台与刘公岛","https://zx.weihai.gov.cn/art/2024/9/12/art_162756_4886045.html"];
const campaign=["山东省志 · 1895年中日甲午威海之战","https://shandong-chorography.org/database/a/section/13/article/124/"];
const forts=["山东省文物志 · 威海卫炮台群","https://shandong-chorography.org/database/g0/section/61/article/26/"];
const island=["中国甲午战争博物馆馆员 · 萨镇冰与日岛炮台","https://www.weihai.gov.cn/art/2019/12/25/art_58903_3535761.html"];
const landing=["《荣成市志》· 荣成湾及龙须岛镇登陆海面","https://shandong-chorography.org/database/ba/section/3/article/57/"];
const placeNames=["国务院公开资料 · 刘公岛、日岛的标准地名与经纬度","https://www.gov.cn/xinwen/2018-06/08/5297114/files/c598d7ab3259486b846cb4f0777ce44c.pdf#page=31"];
const port=["《威海市志》· 港区与赵北嘴、日岛等航标","https://shandong-chorography.org/database/ba/section/2/article/262/"];
const ding=["《清史稿》卷四六二 · 丁汝昌传","https://zh.wikisource.org/zh-hans/清史稿/卷462#丁汝昌"];
const wreck=["中国甲午战争博物馆馆员 · 甲午沉船调查与舰船去向","https://www.weihai.gov.cn/art/2019/12/25/art_58903_3535603.html"];
const liu=["威海市政府 · 刘步蟾年谱","https://www.weihai.gov.cn/art/2020/12/11/art_58903_3536362.html"];
const loss=["《威海市志》· 刘公岛失守","https://shandong-chorography.org/database/ba/section/2/article/466/"];
const terms=["《威海市志》所录《威海降约》· 第三、七、八、九、十款","https://shandong-chorography.org/database/ba/section/2/article/469/"];
const yantai=["刘公岛历史资料 · 康济舰抵烟台及广仁堂","https://www.liugongdao.com.cn/index.php?a=show&c=index&catid=38&id=6064&m=content"];
const pay=["1895年4月3日《申报》· 烟台补领军饷的报道","https://zh.wikisource.org/zh-hans/申報/1895/04/03"];
const protectedSites=["威海市文化和旅游局 · 刘公岛甲午战争纪念地","https://wlj.weihai.gov.cn/art/2015/4/22/art_13687_424661.html"];
const found=["《人民日报海外版》· 2019年定远舰遗址考古","https://paper.people.com.cn/rmrbhwb/html/2019-09/09/content_1945556.htm"];
const dasheng=["江苏省档案馆 · 大生纱厂创办初期档案","https://www.dajs.gov.cn/art/2021/10/8/art_123_9651.html"];
const tan=["人民网 · 谭嗣同与戊戌变法","https://cpc.people.com.cn/n1/2018/1109/c421684-30391598.html"];
const chart=["法国国家图书馆藏 · 甲午战争时期威海卫港图","https://commons.wikimedia.org/wiki/File:Guerre_sino-japonaise._8%2C_Plan_de_We%C3%AF-ha%C3%AF-we%C3%AF%2C_arsenal_chinois_de_la_c%C3%B4te_nord_du_Chan-Tong%2C_Chine_-_%28mission%29_Fauvel_%3B_%28carte_reprod._par%29_Molteni_%28pour_la_conf%C3%A9rence_donn%C3%A9e_par%29_Fauvel_-_btv1b532590118.jpg"];
const photo=["荷兰国立博物馆藏 · 1895年威海湾内清军舰船","https://commons.wikimedia.org/wiki/File:Chinese_oorlogsschepen_in_de_baai_bij_Liudong-eiland_The_men-of-war_gathered_on_the_water_S.W._of_Hwang_island_after_the_sinking_of_the_Ching-Yuen_%28titel_op_object%29%2C_RP-F-2001-7-1637B-16.jpg"];

const places={
  tangzha:place("南通唐闸 · 接大生纱厂",[120.807,32.067],dasheng,"沿用张謇篇末的位置，灰线只表示视线转场。","left"),
  liugong:place("刘公岛 · 北洋海军基地",[122.185,37.507],placeNames,"全景沿用上一篇的岛内位置，近景另用岛上各据点。","above"),
  weihai:place("威海卫城 · 湾西岸",[122.118,37.502],advance,"标威海卫旧城一带，不指现代市政府。","left"),
  bay:place("威海湾 · 北洋舰船驻泊水域",[122.169,37.481],forts,"港内水域概示。岛与各岸炮台的相对位置据文物资料。","left"),
  northFort:place("北山嘴 · 北岸炮台群",[122.158,37.523],forts,"北岸取北山嘴炮台作为一组炮台的代表点。","above"),
  northMouth:place("威海湾北口",[122.179,37.533],forts,"北口位于刘公岛北侧与陆地间。","above"),
  southMouth:place("威海湾南口",[122.206,37.483],island,"南口位于刘公岛与南岸之间，日岛在通道中。标水道区域。","right"),
  lujiaozui:place("鹿角嘴 · 南岸炮台",[122.209,37.449],forts,"南岸取鹿角嘴一带约位，表示炮台所在岸。","left"),
  zhaobeizui:place("赵北嘴 · 南岸东端炮台",[122.242,37.461],port,"以赵北嘴灯塔及炮台所在岬角约位。","right"),
  donghong:place("东泓炮台 · 刘公岛东端",[122.207,37.498],forts,"以刘公岛东端原炮台一带约位。","right"),
  ridao:place("日岛 · 南口内的炮台",[122.202,37.478],placeNames,"据海岛标准名录标注，属于威海当地的岛礁。","below"),
  headquarters:place("北洋海军提督署 · 刘公岛",[122.176,37.501],protectedSites,"用刘公岛南坡建筑群约位表示指挥处与纪念地。","left"),
  tieshipier:place("刘公岛铁码头一带",[122.178,37.496],wreck,"近码头海面为区域定位，不标战时确切泊位。","left"),
  dongcun:place("刘公岛东村外 · 定远舰搁浅一带",[122.198,37.501],found,"文献所说东村外区域，非遗址调查坐标。","right"),
  rongcheng:place("荣成湾 · 龙须岛以南水域",[122.663,37.360],landing,"荣成湾在成山头以南，区别于今日荣成市区。","below"),
  longxu:place("龙须岛西侧 · 日军登陆一带",[122.669,37.386],landing,"龙须岛镇西侧海滩区域，未细定船只下锚点。","right"),
  gushan:place("崮山一带 · 进攻南岸的北路",[122.253,37.399],advance,"按《威海市志》所载取今崮山一带，沿线以箭头示方向。","right"),
  qiaotou:place("桥头一带 · 日军南路",[122.212,37.335],advance,"按地方志的桥头一线约位。","below"),
  wenquan:place("温泉汤 · 迂回方向",[122.160,37.391],advance,"今温泉镇一带，标日军由内陆向南岸后路的方向。","left"),
  baichi:place("百尺崖所 · 南岸陆上守点",[122.225,37.442],advance,"取今百尺崖所村一带，不复原旧城门。","above"),
  fenglin:place("凤林一带 · 南岸守军后路",[122.153,37.423],advance,"今凤林一带，以地区约位。南岸部分守军由此向西突围。","left"),
  inland:place("威海湾西侧 · 突围方向",[122.100,37.419],advance,"只表示向西突围方向，不确定最后各人的去处。","left"),
  offBay:place("威海湾东部外海",[122.274,37.516],campaign,"用东部外海的代表点标日本舰队的活动方向，无确定泊位。","right"),
  yantai:place("芝罘 · 今烟台",[121.399,37.550],yantai,"以烟台山、历史港区附近定位。","left"),
  westSea:place("胶东北岸外海 · 出湾向西",[121.984,37.717],yantai,"仅辅助画出离开威海湾后沿外海西行的方向。","above"),
  hometown:place("文登、荣成一带 · 部分官兵归乡",[122.221,37.234],pay,"报载部分两县籍官兵就近归乡，图示区域，无归乡路线。","below"),
  beijing:place("北京 · 接1898年戊戌变法",[116.39,39.91],tan,"用京城区域定位，灰线表示下一篇导览方向。","left"),
};

const portraits={src:"assets/tour/portraits/qing-weihai.svg",cellSize:96,columns:4,
  roles:["admiral","captain","sailor","officer","representative","resident","japan"],caption:"人物按身份绘制示意"};
const base={map:"taiwan-before",segment:0,mapLayout:"weihai",prioritizeCityLabels:true,characterArt:portraits};
const local={...base,physical_map:true,contextMap:{replaceTerritories:true,references:[]}};
const lens=(id,bounds,start,compactStart=start)=>({regionalCamera:{id:"weihai-"+id,bounds,start,compactStart}});
const coast=lens("coast",[116.3,29.8,126.0,40.6],[121.42,34.8,1],[121.46,34.87,.89]);
const coastBay=lens("coast-bay",[121.93,37.18,122.83,37.75],[122.43,37.47,1],[122.43,37.49,.88]);
const bay={...lens("bay",[122.079,37.391,122.293,37.566],[122.176,37.485,.97],[122.172,37.497,.82]),
  localRelief:weihaiCoast,mapAttribution:weihaiCoastCredit,historicalCoast:true};
const ports=lens("ports",[121.21,37.12,122.43,38.14],[121.79,37.57,1],[121.79,37.56,.85]);
const next=lens("next",[115.25,36.29,123.55,41.66],[119.37,38.95,1],[119.45,38.97,.88]);
const pin=(cue,place,label,owner="reference")=>({type:"city-control",cue,place,label,owner});
const travel=(cue,path,direction,tone,until,traveler="column")=>({
  ...arrow(cue,path,direction,tone,traveler,until),water:traveler==="boat",compact:true,priorityLabel:true,
  directionOverall:true,travelMs:3850,travelerCount:1,
});
const card=(cue,state,place,material)=>({type:"weihai-visual",cue,state,place,locate:false,panelHeight:158,
  ...(material&&{material}),
});
const shore=(cue,path,direction)=>travel(cue,path,direction,"weihai-block",null,"direction");

export function liugongdaoEpisode(){
  return episode(places,[
    {
      ...base,...coast,phase:"opening",when:"1895年初 · 从长江口到山东半岛",area:"南通 / 黄海北部 / 威海湾",
      heading:"从南通沿海北上，回到和约签订以前",
      caption:"1894年例底图 · 灰线只表示导览转场",
      opening:"接张謇篇。时间拨回一八九五年初，视线来到山东半岛东端。",
      sites:["tangzha","liugong"],
      spoken:[
        say("从上一站南通唐闸沿海北上，时间拨回一八九五年初。那时候《马关条约》还没签。黄海海战以后，北洋舰队的部分军舰到了山东半岛东端，靠在威海湾里。","context"),
        say("湾里的刘公岛有提督署、炮台和码头。丁汝昌是北洋海军提督，也就是舰队的统帅。船能依靠岸上炮台的保护，但前提是两边的岸还守得住。"),
      ],
      actions:[
        pin(null,"tangzha","南通唐闸 · 接张謇"),
        travel("沿海北上",["tangzha","liugong"],"导览北移 · 南通 → 威海湾","weihai-shift","黄海海战以后","direction"),
        pin("靠在威海湾里","liugong","威海湾 · 北洋海军基地","qing"),
        character("丁汝昌是","liugong","丁汝昌","admiral","北洋海军提督"),
      ],sources:[advance,forts,ding,dasheng],
    },
    {
      ...local,...bay,phase:"action",when:"1895年初 · 威海湾防线",area:"北山嘴 / 刘公岛 / 日岛 / 鹿角嘴",
      heading:"先认两道水口，再看舰队为什么依靠岸炮",
      caption:"北、南各取一处代表性岸炮 · 湾内舰船泊位为示意",
      opening:"从北向南是北岸、刘公岛、日岛和南岸。两道水口把湾内连到外海。",
      sites:["northFort","liugong","ridao","lujiaozui","zhaobeizui"],
      spoken:[
        say("看威海湾的入口。北面，北山嘴的炮台和刘公岛隔着北口。南面，刘公岛的东泓、南岸的鹿角嘴，都能照应南口。日岛就在这道水路中间，也是威海的一座小炮台。"),
        say("守军本来设想，外来的舰只进湾前，会遇上岸炮、岛炮和舰炮。老地图上，这几处的位置摆在一起，才看得出威海湾为什么能当军港。"),
      ],
      actions:[
        pin(null,"liugong","刘公岛 · 中间的大岛","qing"),
        pin("北山嘴的炮台","northFort","北山嘴 · 北岸炮台","qing"),
        pin("隔着北口","northMouth","北口 · 岛北水道","water"),
        pin("刘公岛的东泓","donghong","刘公岛东泓炮台","qing"),
        pin("南岸的鹿角嘴","lujiaozui","鹿角嘴 · 南岸炮台","qing"),
        pin("照应南口","southMouth","南口 · 岛南水道","water"),
        pin("日岛就在","ridao","日岛 · 南口小炮台","qing"),
        card("岸炮、岛炮和舰炮","defense","bay"),
        card("老地图上","chart","bay","weihai-harbor-chart"),
      ],sources:[forts,port,island,placeNames,chart],
    },
    {
      ...local,...coastBay,phase:"action",when:"1895年1月20日以后 · 荣成湾",area:"荣成湾 / 龙须岛西侧 / 崮山 / 桥头、温泉汤",
      heading:"日军从荣成湾上岸，绕到威海岸炮的背后",
      caption:"棕线为陆军推进方向 · 龙须岛西侧取登陆区域约位",
      opening:"威海湾在西北，荣成湾在东面。先看登陆点，再跟两路人往内陆走。",
      sites:["rongcheng","longxu","gushan","qiaotou","wenquan","baichi"],
      spoken:[
        say("日军先从东面绕。那年一月二十日，在舰队掩护下，日军从荣成湾北侧、龙须岛以西登陆。这里离威海有一段陆路，能绕到岸炮背后。"),
        say("上岸后，日军分两路向西推进。北路经崮山一带，压向南岸炮台。南路从桥头、温泉汤一带迂回，要截住南岸守军的后路。守军得转身对付从陆地来的军队。"),
      ],
      actions:[
        pin(null,"rongcheng","荣成湾 · 山东半岛东端","water"),
        travel("在舰队掩护下",["rongcheng","longxu"],"海上登陆 · 荣成湾 → 龙须岛西侧","weihai-japan","上岸后","boat"),
        pin("龙须岛以西登陆","longxu","龙须岛西侧 · 1月20日登陆","japan"),
        pin("北路经崮山","gushan","崮山 · 北路经过","japan"),
        travel("北路经崮山",["longxu","gushan","baichi"],"向西 · 北路压向南岸炮台","weihai-japan"),
        pin("南路从桥头","qiaotou","桥头 · 南路经过","japan"),
        pin("温泉汤一带","wenquan","温泉汤 · 南路迂回","japan"),
        travel("南路从桥头",["longxu","qiaotou","wenquan","fenglin"],"向西迂回 · 南路切向守军后路","weihai-japan"),
      ],sources:[landing,campaign,advance],
    },
    {
      ...local,...bay,phase:"action",when:"1895年1月30日 · 南岸炮台失守",area:"百尺崖所 / 鹿角嘴 / 凤林",
      heading:"陆上的炮台失守，舰上的人开炮接应撤军",
      caption:"百尺崖所至凤林为南岸战区 · 青线表示撤出的方向",
      opening:"回到登岸以后受攻的南帮。湾里的舰船一度还能接应岸上的守军。",
      sites:["baichi","lujiaozui","zhaobeizui","fenglin","bay"],
      spoken:[
        say("一月三十日，南岸多处炮台失守。百尺崖所是岸炮背后的小城。营官何大勋带着新兵守城，在战斗中遇难。附近也有一部分士兵突围西去。"),
        say("另有从南岸炮台撤下来的清军，在凤林一带被截住。按《威海市志》的记载，丁汝昌指挥靖远等舰从湾里开炮接应。陈万清带队往西突围，自己受了重伤。"),
      ],
      actions:[
        pin(null,"lujiaozui","鹿角嘴 · 南岸炮台","qing"),
        pin("南岸多处炮台失守","lujiaozui","鹿角嘴 · 南岸炮台失守","japan"),
        pin("南岸多处炮台失守","zhaobeizui","赵北嘴 · 南岸炮台失守","japan"),
        pin("百尺崖所是","baichi","百尺崖所 · 陆上守点","qing"),
        character("营官何大勋","baichi","何大勋","officer","带新兵守百尺崖所","另有从南岸"),
        card("一部分士兵突围西去","baichi","baichi"),
        pin("在凤林一带被截住","fenglin","凤林 · 部分退兵受阻","qing"),
        pin("靖远等舰从湾里","bay","湾内 · 靖远等舰接应","qing"),
        shore("从湾里开炮接应",["bay","fenglin"],"湾内舰船 → 凤林一线接应"),
        card("从湾里开炮接应","escort","bay"),
        character("陈万清带队","fenglin","陈万清","officer","突围时负伤"),
        travel("往西突围",["fenglin","inland"],"向西 · 部分南岸守军突围","weihai-qing",null,"party"),
      ],sources:[advance,campaign,forts],
    },
    {
      ...local,...bay,phase:"action",when:"1895年2月初 · 两岸失守与海上合围",area:"威海卫城 / 北山嘴 / 湾口 / 刘公岛",
      heading:"两岸失守，港湾从掩护变成了包围",
      caption:"棕线为日军陆、海推进方向 · 各炮台按当幕变化标示",
      opening:"湾外看舰船，湾内看炮台，守军为什么失去了互相照应的条件。",
      sites:["northFort","weihai","offBay","northMouth","southMouth","liugong"],
      spoken:[
        say("到了二月初，北岸炮台和威海卫城也相继失守。丁汝昌曾下令毁坏部分岸炮，免得给日军使用。《清史稿》还记载，沿岸有民船被他下令毁掉。军舰在湾里难出去，靠船谋生的人也受了牵连。"),
        say("外海的日本联合舰队逼近湾口。岸上还能用的炮，有些转向了湾内。北洋舰队失去两侧守军的照应，刘公岛和日岛仍在开炮，但能等到的增援没有到。"),
      ],
      actions:[
        pin(null,"liugong","刘公岛 · 北洋海军基地","qing"),
        pin(null,"northFort","北山嘴 · 北岸炮台","qing"),
        pin("北岸炮台","northFort","北岸 · 炮台失守","japan"),
        pin("威海卫城也相继失守","weihai","威海卫旧城 · 2月初易手","japan"),
        card("沿岸有民船","civilboats","weihai"),
        pin("外海的日本联合舰队","offBay","威海湾外 · 日本联合舰队","japan"),
        travel("逼近湾口",["offBay","northMouth"],"外海接近 · 威海北口","weihai-japan","岸上还能用的炮","boat"),
        travel("逼近湾口",["offBay","southMouth"],"外海接近 · 威海南口","weihai-japan","岸上还能用的炮","boat"),
        pin("岸上还能用的炮","zhaobeizui","南岸 · 部分炮台转向湾内","japan"),
        shore("有些转向了湾内",["zhaobeizui","bay"],"南岸炮火指向湾内"),
        card("失去两侧守军的照应","closed","bay"),
        pin("日岛仍在开炮","ridao","日岛 · 仍在抵抗","qing"),
      ],sources:[ding,advance,campaign,island],
    },
    {
      ...local,...bay,phase:"action",when:"1895年2月4日夜以后 · 湾内舰船受损",area:"南口 / 刘公岛东村 / 铁码头",
      heading:"夜里鱼雷艇进湾，舰船一艘艘减下去",
      caption:"夜袭、搁浅、舰船损失分别标示 · 航向是示意",
      opening:"把视线放在水面。定远先中雷，再移动到东村一带浅水。",
      sites:["southMouth","bay","dongcun","tieshipier"],
      spoken:[
        say("二月四日入夜后，日军鱼雷艇从南口进来。旗舰定远中了鱼雷，开向刘公岛东村外的浅水搁住。后续夜袭里，来远、威远等舰也在铁码头附近沉没。"),
        say("定远搁浅后还曾用炮还击。到二月十日，管带刘步蟾按安排将它炸毁，以免被接收。这张威海湾的旧照片，留下当时仍聚在湾里的军舰。"),
      ],
      actions:[
        pin(null,"bay","威海湾 · 舰队驻泊水域","qing"),
        travel("从南口进来",["southMouth","bay"],"夜间入湾 · 南口 → 湾内","weihai-japan","开向刘公岛","boat"),
        card("定远中了鱼雷","dingyuan","bay"),
        travel("开向刘公岛东村外",["bay","dongcun"],"湾内转移 · 定远驶向浅水","weihai-qing","后续夜袭","boat"),
        pin("浅水搁住","dongcun","定远 · 东村外浅水搁浅","qing"),
        pin("铁码头附近沉没","tieshipier","铁码头外 · 来远、威远沉没","water"),
        card("来远、威远等舰","loss","tieshipier"),
        character("管带刘步蟾","dongcun","刘步蟾","captain","定远管带 · 安排毁舰","这张威海湾"),
        card("将它炸毁","scuttle","dongcun"),
        card("旧照片","photo","bay","weihai-fleet-photo"),
      ],sources:[advance,liu,wreck,found,photo],
    },
    {
      ...local,...bay,phase:"resolution",when:"1895年2月7—12日前后 · 日岛与刘公岛",area:"日岛 / 刘公岛提督署",
      heading:"萨镇冰带守军撤回，丁汝昌也没等到援兵",
      caption:"青线为撤回刘公岛的方向 · 不复原渡船泊位",
      opening:"最后一段把视线留给小岛守军和提督署里等消息的人。",
      sites:["ridao","liugong","headquarters"],
      spoken:[
        say("日岛的守军还在抵抗。带他们的是萨镇冰。炮坏了，弹药也耗尽了。他接到丁汝昌的命令，才带守军从日岛撤回刘公岛。"),
        say("港内军舰越打越少，弹药和粮食开始吃紧，外援没到。丁汝昌提出带余舰突围，得到的答复有反对。也有官员和外国顾问主张交船停战。二月十一日夜至十二日之间，丁汝昌自尽。刘步蟾此前也已自尽。","resolution"),
      ],
      actions:[
        pin(null,"ridao","日岛 · 炮台守军","qing"),
        character("带他们的是萨镇冰","ridao","萨镇冰","sailor","带水兵守日岛炮台","从日岛撤回"),
        card("炮坏了，弹药也耗尽了","ridao","ridao"),
        travel("从日岛撤回刘公岛",["ridao","headquarters"],"向北撤回 · 日岛 → 刘公岛","weihai-qing","港内军舰","boat"),
        pin("撤回刘公岛","headquarters","刘公岛 · 日岛守军撤回","qing"),
        card("弹药和粮食","wait","headquarters"),
        character("丁汝昌提出","headquarters","丁汝昌","admiral","提出用剩余舰队突围","二月十一日夜"),
        card("主张交船停战","choice","headquarters"),
        card("丁汝昌自尽","decision","headquarters"),
      ],sources:[island,advance,campaign,ding,liu],
    },
    {
      ...local,...bay,phase:"aftermath",when:"1895年2月14—17日 · 签约与接收",area:"威海湾 / 日舰松岛 / 刘公岛",
      heading:"降约签在松岛舰上，也写到了岛上怎样离开",
      caption:"松岛舰与交接地点只作区域定位 · 三类人员按条款分开",
      opening:"十四日是签字，十七日是接收。随舰遣返和家属迁出另有安排。",
      sites:["bay","liugong","weihai"],
      spoken:[
        say("二月十四日，清方负责威海营务的牛道员，与日本舰队司令伊东祐亨在松岛舰上签了《威海降约》。二月十七日，日军进港接收。镇远等剩余舰船和炮台被交出，原有的北洋舰队覆没。"),
        say("降约还要开列官兵名册，安排一批批登岸遣返。在船的水兵若愿走陆路，也可以离开。岛上想走的老人、孩子和妇女，准搭中国船出去，出湾前可能受检查。留岛居民可以继续营生。这些是条款写下的安排。","memory"),
      ],
      actions:[
        pin(null,"liugong","刘公岛 · 战事将终","qing"),
        {...character("牛道员","bay","牛昶昞","representative","清方营务道员 · 在松岛舰签字","二月十七日"),slot:"qing-envoy"},
        {...character("伊东祐亨","bay","伊东祐亨","japan","日本联合舰队司令 · 在松岛舰签字","二月十七日"),slot:"japan-envoy"},
        card("在松岛舰上签","signed","bay"),
        pin("日军进港接收","liugong","刘公岛 · 2月17日接收","japan"),
        card("镇远等剩余舰船","handover","bay"),
        card("安排一批批登岸遣返","troops","liugong"),
        card("岛上想走的老人","families","liugong"),
        card("留岛居民可以继续营生","residents","liugong"),
      ],sources:[terms,loss,campaign],
    },
    {
      ...local,...ports,phase:"aftermath",when:"1895年2月以后 · 离岛、烟台与归乡",area:"刘公岛 / 芝罘（今烟台）/ 文登、荣成",
      heading:"康济舰去了烟台，有些人就近回了家",
      caption:"海线只画康济赴烟台方向 · 各家迁居与返乡路径未详",
      opening:"签字以后，能追到一艘船的去向，也能看到一条关于普通兵勇的报道。",
      sites:["liugong","yantai","hometown"],
      spoken:[
        say("康济是留下供中方使用的练船。萨镇冰带它出湾去芝罘，也就是烟台。船上除了生还者，还停着丁汝昌、刘步蟾等人的灵柩。上岸后，一部分灵柩暂存在烟台广仁堂。"),
        say("《申报》还说，籍贯在文登、荣成的官兵，有人就近回家探亲。后来接到通知，再去烟台补领军饷。各家的迁居没有完整记录，不能把所有岛民和家属都画在同一条离岛线上。","memory"),
      ],
      actions:[
        pin(null,"liugong","刘公岛 · 康济出发","qing"),
        character("萨镇冰带它出湾","liugong","萨镇冰","sailor","随康济舰离开刘公岛","船上除了生还者"),
        travel("带它出湾去芝罘",["liugong","northMouth","westSea","yantai"],"沿海西行 · 康济赴芝罘","weihai-return",null,"boat"),
        pin("也就是烟台","yantai","芝罘 · 康济抵达","return"),
        card("除了生还者","kangji","yantai"),
        card("烟台广仁堂","hall","yantai"),
        pin("在文登、荣成","hometown","文登、荣成 · 部分官兵归乡","reference"),
        card("补领军饷","pay","yantai"),
      ],sources:[terms,yantai,liu,pay],
    },
    {
      ...local,...bay,map:"today",eraLabel:"今日寻迹 · 刘公岛",phase:"aftermath",when:"今日 · 刘公岛与威海湾",area:"刘公岛提督署 / 水师学堂 / 东村外海",
      heading:"从提督署到海底遗址，后人记住的是哪些人和船",
      caption:"当代底图定位旧址 · 考古只标公开报道海域",
      opening:"回到今天，从陆上的旧址和海底考古看这座军港留下的痕迹。",
      sites:["headquarters","dongcun","ridao"],
      spoken:[
        say("今天在刘公岛还能去看北洋海军提督署和水师学堂。日岛的炮台遗址，也在这片甲午纪念地里。二〇一九年，考古队在威海湾确认了定远舰的沉舰遗址，捞出了部分舰上遗物。"),
        say("从炮台到学堂，从沉船到遣返条款，留下的记录还记着守炮台、操船、领饷和等着离岛的人。","memory"),
      ],
      actions:[
        pin(null,"headquarters","提督署、水师学堂 · 刘公岛旧址","return"),
        pin("日岛的炮台遗址","ridao","日岛 · 炮台遗址","return"),
        card("甲午纪念地","sites","headquarters"),
        pin("确认了定远舰","dongcun","东村外海 · 定远考古海域","water"),
        card("沉舰遗址","archae","dongcun"),
      ],sources:[protectedSites,island,found,terms,pay],
    },
    {
      ...base,...next,map:"taiwan",phase:"aftermath",when:"1895年以后 · 从威海湾转向北京",area:"威海湾 / 京师",
      heading:"军港的消息传开，下一站看人们想怎样变法",
      caption:"1900年例用于区域参照 · 灰线表示导览转场",
      opening:"从海上拉远，下一站进入京城，看甲午战败以后的变法主张。",
      sites:["liugong","beijing"],
      spoken:[
        say("威海卫的战事结束后，《马关条约》才签订。军舰的结局落在港湾里，战败的消息还传到了更远的地方。","memory"),
        say("把地图从山东半岛拉向北京。下一篇，到一八九八年的京城，看看谭嗣同为什么把希望放在变法上。","transition"),
      ],
      actions:[
        pin(null,"liugong","威海湾 · 北洋舰队旧基地"),
        travel("拉向北京",["liugong","beijing"],"西北向 · 威海湾 → 京师","weihai-shift",null,"direction"),
        pin("一八九八年的京城","beijing","京师 · 接谭嗣同篇"),
      ],relatedStories:[link("emotion-horizon-tan-sitong","谭嗣同留下变法文章")],sources:[campaign,yantai,tan],
    },
  ],{eraLabel:"晚清 · 甲午威海卫之战",shortLabels:true});
}
