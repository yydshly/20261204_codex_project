import {place,words,at,until,label,focus,steer,clear,route,guide,person} from "./late-ming-frames.mjs";

export const liandaId = "emotion-v3-xinan-lianda";

const preparation = ["中国第二历史档案馆藏《长沙临时大学筹备委员会工作报告书》· 清华校史馆刊载","https://xsg.tsinghua.edu.cn/info/1003/1326.htm"];
const changshaHistory = ["清华大学校史馆 · 据战时《大公报》梳理长沙临大","https://xsg.tsinghua.edu.cn/info/1003/3605.htm"];
const northernCampus = ["南开大学档案馆 · 抗战时期的南开记忆","https://archives.nankai.edu.cn/info/1060/1863.htm"];
const pkuWar = ["北京大学校史 · 西南联合大学时期的北京大学","https://www.pku.edu.cn/detail/908.html"];
const prewar = ["陈岱孙《西南联合大学》· 长沙校址准备与三校合办","https://www.tsinghua.edu.cn/info/1960/76465.htm"];
const threeRoads = ["西南联大博物馆 · 师生分三路入滇","https://bwg.ynnu.edu.cn/info/1029/1167.htm"];
const longWalk = ["吕文浩《长沙临时大学湘黔滇“小长征”述论》· 路线、日记、社会调查与演讲","https://m.krzzjn.com/show-18-5349.html"];
const wangMemoir = ["王钟山《我对湘黔滇步行团的回忆》· 清华校友总会","https://www.tsinghua.org.cn/upload/file/1539695385158.pdf#page=4"];
const travelers = ["清华大学校史馆 · 旅行团人数、抵昆时间与王希季口述","https://xsg.tsinghua.edu.cn/info/1003/3681.htm"];
const yupingArchive = ["玉屏县人民政府 · 当地商家和住户接待旅行团","https://www.yp.gov.cn/contents/2025/06/26/receive-7e0b2513-1158-49e3-8518-0e4a1421f0d5.html"];
const shenStudent = ["中国科学家博物馆 · 申泮文参加旅行团的经历","https://www.mmcs.org.cn/kxjfc/kxjfc/spw/nb/art/2023/art_1eeae0e9ac224d0292125a1efceed6f8.html"];
const alarm = ["汪曾祺《跑警报》· 西南联大博物馆转载","https://bwg.ynnu.edu.cn/info/1043/1362.htm"];
const raids = ["吕文浩《日军空袭威胁下的西南联大日常生活》","https://www.krzzjn.com/uploadfile/2020/0518/20200518014228537.pdf#page=11"];
const reopening = ["清华校友总会 · 三校师生分批北返与清华园复课","https://www.tsinghua.org.cn/info/1952/16807.htm"];
const returnCargo = ["申洋文《清华、北大、南开三校公物迁运复员北上的回忆》","https://www.tsinghua.org.cn/__local/3/72/4E/B9A6AD4F6A8E8FCF6371E210542_F52F13A2_24D22D.pdf#page=2"];
const pkuReturn = ["北京大学校史 · 1946年复员北平开学","https://www.pku.edu.cn/detail/909.html"];
const legacy = ["西南联大博物馆 · 师范学院留昆及联大旧址","https://bwg.ynnu.edu.cn/bwggk/bwgjj.htm"];
const song = ["云南师范大学 · 西南联大校歌的编定与传承","https://www.ynnu.edu.cn/info/1049/10198.htm"];

const scene = {places:{
  xuzhou:place("徐州",117.2,34.263),
  palace:place("北平故宫 · 今北京",116.397,39.916),
  pku:place("北大红楼一带",116.407,39.925),
  tsinghua:place("清华园",116.323,40.002),
  lugou:place("卢沟桥",116.213,39.85),
  nankai:place("天津八里台 · 南开大学",117.171,39.105),
  tianjinPort:place("天津港一带",117.695,39.001),
  hankou:place("汉口 · 今武汉",114.288,30.581),
  nanjing:place("南京",118.796,32.060),
  shanghai:place("上海",121.482,31.240),
  changsha:place("长沙 · 韭菜园一带",113.001,28.195),
  yuelu:place("湖南大学 · 岳麓山下",112.944,28.182),
  nanyue:place("衡山南岳 · 文学院一带",112.737,27.251),
  hengyang:place("衡阳",112.61,26.89),
  dongting:place("洞庭湖",112.99,29.143),
  guangzhou:place("广州",113.267,23.129),
  hongkong:place("香港",114.172,22.292),
  haiphong:place("海防港 · 今越南",106.706,20.864),
  hanoi:place("河内 · 今越南",105.838,21.032),
  hekou:place("河口 · 滇越铁路入境",103.961,22.510),
  guilin:place("桂林",110.282,25.274),
  liuzhou:place("柳州",109.415,24.319),
  nanning:place("南宁",108.366,22.818),
  yueBoundary:place("桂越边境方向",106.712,21.969),
  yiyang:place("益阳",112.356,28.604),
  changde:place("常德",111.694,29.033),
  taoyuan:place("桃源",111.489,28.902),
  yuanling:place("沅陵",110.393,28.456),
  huangxian:place("晃县 · 今新晃",109.174,27.354),
  yuping:place("玉屏县城一带",108.915,27.234),
  zhenyuan:place("镇远古城一带",108.420,27.055),
  guiyang:place("贵阳",106.708,26.575),
  anshun:place("安顺",105.946,26.247),
  qinglong:place("安南 · 今贵州晴隆",105.224,25.836),
  panzhou:place("盘县 · 今盘州",104.484,25.711),
  qujing:place("曲靖",103.797,25.491),
  kunming:place("昆明 · 西南联大",102.699,25.066),
  mengzi:place("蒙自 · 南湖一带",103.398,23.366),
  tuodong:place("昆明拓东路 · 会馆及仓库一带",102.722,25.035),
  wuhua:place("五华山",102.710,25.054),
  cuihu:place("翠湖",102.703,25.050),
  hillside:place("昆明西北郊 · 疏散方向示意",102.678,25.084),
  chongqing:place("重庆 · 战时后方重镇",106.55,29.55),
  zhenjiangRiver:place("镇江附近长江水道",119.386,32.245),
  anqingRiver:place("安庆附近长江水道",117.104,30.501),
  jiujiangRiver:place("九江附近长江水道",115.985,29.755),
  estuary:place("长江口外",122.221,31.393),
  shandongSea:place("山东半岛外海 · 海运走向",123.05,36.039),
  bohaiStrait:place("渤海海峡 · 海运走向",121.21,38.25),
}};

const cs = guide("changsha","长沙韭菜园","教育部与湖南教育厅事先租下圣经学校作校舍。三校在长沙合办临大，1937年11月1日开始上课。",preparation);
const hu = guide("yuelu","岳麓山下","陈岱孙回忆，华北局势紧张后，清华已在长沙准备校址。临时大学电机、机械两系借湖南大学上课。",prewar);
const ny = guide("nanyue","衡山南岳","文学院在长沙开课时期另设于南岳的圣经学校。",preparation);
const hk = guide("hongkong","香港转船","由长沙经粤汉铁路往广州，经香港换海船到海防，再循滇越铁路赴昆明。",threeRoads);
const hp = guide("haiphong","海防转铁路","越南海防是海运与滇越铁路的接点。两条经越南的线路在图上只示主要走向。",threeRoads);
const nn = guide("nanning","南宁","部分人走桂林、柳州、南宁一线，再经越南入滇。",threeRoads);
const yy = guide("yiyang","益阳","旅行团从长沙先乘船，至益阳后开始步行。王钟山记卡车另载行李和病号。",wangMemoir);
const yl = guide("yuanling","沅陵","师生遇雪在沅陵停留，至晃县一段改乘汽车。线路只取主要节点。",wangMemoir);
const yp = guide("yuping","玉屏","地方资料记商家和住户打扫屋舍迎接师生。地图点取县城附近。",yupingArchive);
const zy = guide("zhenyuan","镇远","吕文浩据日记等史料记化学教授曾昭抡在镇远师范学校谈国防工业。地图点以古城为参考。",longWalk);
const km = guide("kunming","西南联大校本部","1938年5月4日在昆明上课。1939年新校舍建成，今日为云南师范大学西南联大旧址。",legacy);
const td = guide("tuodong","昆明拓东路","地方各界协助筹措校舍，工学院曾在拓东路的会馆和盐行仓库上课。",pkuWar);
const mz = guide("mengzi","蒙自文法学院","昆明校舍暂时不够，文、法商两院先在蒙自上课；1938年秋前后迁回昆明。",pkuWar);
const wh = guide("wuhua","五华山","汪曾祺回忆，山上挂红球作预警。空袭警报响后有人就近往郊外疏散。",alarm);
const shelter = guide("hillside","昆明西北郊","按当事人记载画新校舍向北疏散的方向。躲避地分散，图点只示城郊方位。",raids);
const bp = guide("pku","北大 · 北平","1946年10月10日，北大在四院大礼堂举行开学典礼。北大红楼仅作北大旧校区定位。",pkuReturn);
const th = guide("tsinghua","清华 · 清华园","1946年10月10日，清华在清华园大礼堂复校开学。",reopening);
const nk = guide("nankai","南开 · 天津八里台","1946年10月17日，南开在八里台原址举行复校开学典礼。",northernCampus);

const mei = person("梅贻琦","清华大学校长","与北大校长蒋梦麟、南开校长张伯苓同任临大筹备委员会常委，1946年主持联大结业。");
const jiang = person("蒋梦麟","北京大学校长","与梅贻琦、张伯苓共同筹组长沙临时大学。");
const zhang = person("张伯苓","南开大学校长","参与临大筹备和联大校务，三校合办期间仍保有各校建制。");
const huang = person("黄钰生","湘黔滇旅行团辅导团负责人","随队西行，和杨石先帮助南开学生申泮文在昆明复学。");
const wang = person("王钟山","随旅行团工作的清华校友","与郭海峰押送车辆到益阳；日后写下汽车帮旅行团运送行李和病号的经历。");
const zeng = person("曾昭抡","化学教授、旅行团辅导教师","随队到镇远，向贵州省立镇远师范学校学生讲国防工业。");
const student = person("申泮文","南开学生，曾参加淞沪战事","随团去昆明，由黄钰生和杨石先帮助复学，1940年从联大化学系毕业。");
const locals = person("玉屏商家与住户","沿途接应旅行团的居民","玉屏地方资料记他们打扫屋舍，接待入黔的师生；未留下完整名册。");
const wangStudent = person("王希季","联大学生","回忆空袭警报期间停课，解除后补课，疏散时带了作业的人也能做一会儿。");
const wangWriter = person("汪曾祺","联大学生，后来写下《跑警报》","记预行警报、城里居民疏散、联大学生越过铁道往郊外走，还有小贩挑担去郊外。");
const shen = person("申洋文","南开代表、三校公物押运负责人","同王大纯、黄胜涛等押运晚一批图书和仪器，亲历多次换车船。");
const colleagues = person("王大纯、黄胜涛","北大、清华方面的副押运负责人","与南开方面共同参加三校公物接运。最后一批由申洋文与王大纯押到天津。");

const plains = [108,26,123.9,41.2];
const threeWays = [101.1,19.75,115.9,30.25];
const walkWay = [101.1,24.19,113.9,30.15];
const eastGuizhou = [105.25,25.60,110.0,28.32];
const southYunnan = [101.42,22.42,104.47,25.79];
const kmCity = [102.624,25.002,102.767,25.107];
const northbound = [100.6,23.35,123.84,41.8];

const go = (path,tone,direction,timing,traveler,extra={}) => route(path,tone,direction,timing,{traveler,...extra});
const rail = (path,text,timing,tone="planned",extra={}) => go(path,tone,text,timing,"rail",extra);
const ship = (path,text,timing,tone="pan-huai",extra={}) => go(path,tone,text,timing,"boat",{water:true,...extra});
const walk = (path,text,timing,extra={}) => go(path,"envoy",text,timing,"party",extra);
const chain = (place,rows,active,timing) => ({type:"person-chain",place,rows,active,...timing});
const schoolRows = [
  {name:"北大 · 蒋梦麟",event:"从北平南迁"},
  {name:"清华 · 梅贻琦",event:"从北平南迁"},
  {name:"南开 · 张伯苓",event:"从天津南迁"},
];
function frame({phase="action",map="wartime-control",segment=0,caption="1936年例对照底图 · 本幕年份见标题",
  heading,when,area,lead,spoken,bounds,view,mapPlaces,eraLabel="民国 · 高校内迁",...visual}) {
  return {
    phase,scene,map,segment,caption,heading,orientation:{when,area,eraLabel},spoken,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:liandaId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+450,1250),...visual,
  };
}

export function liandaEpisode(quote,{chronological=true}={}) {
  return [
    frame({
      phase:"opening",heading:"故宫往南运箱，平津往哪里搬学校？",
      when:"1937年 · 平津沦陷，三校南迁",area:"北平 · 天津 · 长沙",
      bounds:plains,view:[114.7,34.38,1.02],
      lead:"先从北平故宫找北大、清华，再看东南的天津南开。三校的第一处会合点在湘江边。",
      mapPlaces:[guide("lugou","卢沟桥","1937年七七事变后，北平与天津在当月相继陷落。",pkuWar),cs,hu],
      spoken:[
        words("故宫文物曾从北平往南运。把地图拨回一九三七年，从故宫往北看，北京大学和清华大学也在北平；再往东南，天津有南开大学。","context"),
        words("七七事变后，北平和天津相继失守，南开的校舍遭日军轰炸。要让已经分散的师生重新上课，教育部决定让三校先在长沙合办一所临时大学。"),
        words("清华在战事扩大前，已经着手在长沙岳麓山下准备校舍。湖南方面也帮着找教室。三校合办有了第一处落脚点。"),
      ],
      actions:[
        label(["palace","pku","tsinghua","nankai","changsha"]),
        focus("pku","lianda-origin-beiping","book","北平 · 北京大学、清华大学","故宫、北大旧址和清华园都在北平一带",at("北京大学和清华大学也在北平",5200),"civilian"),
        focus("nankai","lianda-origin-tianjin","book","天津 · 南开大学","平津是北平与天津两个城市",at("天津有南开大学",11700),"civilian"),
        focus("lugou","lianda-lugou-1937","pass","1937年 · 七七事变","战火迅速波及北平、天津",at("七七事变后",13900),"army"),
        focus("nankai","nankai-campus-bombed","house","天津南开 · 校舍遭轰炸","此幕只标事件地点，底色仍取开战前1936年例",at("南开的校舍遭日军轰炸",20200),"army"),
        go(["pku","changsha"],"envoy","北平师生南下",at("决定让三校先在长沙合办",27000),"party",{travelMs:5500}),
        go(["nankai","changsha"],"planned","天津师生南下",at("决定让三校先在长沙合办",27000),"party",{travelMs:5600,directionPosition:.38}),
        focus("changsha","lianda-changsha-meeting","house","长沙 · 三校会合","两线只示起点与会合方向，师生各有行程",at("湖南方面也帮着找教室",42900),"civilian"),
      ],
      people:[jiang,mei,zhang],sources:[pkuWar,northernCampus,preparation,prewar],
    }),
    frame({
      heading:"借来的教室开了课，长沙为何又待不住",
      when:"1937年11月—1938年初 · 长沙临时大学",area:"长沙韭菜园 · 岳麓山 · 衡山南岳",
      bounds:[108.65,24.3,120.43,33.45],view:[113.05,28.03,1.61],
      lead:"长沙校本部、湖南大学、衡山南岳各有课堂。南京失守后，再沿长江看战事如何逼近湖南。",
      mapPlaces:[cs,hu,ny],
      spoken:[
        words("长沙的校本部设在韭菜园，先租用圣经学校的校舍。电机和机械两系借湖南大学上课，文学院另到衡山南岳。十一月一日，临时大学开始上课。"),
        words("北大校长蒋梦麟、清华校长梅贻琦、南开校长张伯苓共同主持校务。借到教室是一道关，下一关是还能在那里待多久。"),
        words("十二月，南京失守，长沙的空袭也多起来。三校决定再往西南搬。那地方叫昆明，从内地可以走山路去，从南边还能经越南坐铁路进去。"),
      ],
      actions:[
        label(["changsha","yuelu","nanyue"]),
        focus("changsha","changsha-borrowed-classroom","house","韭菜园 · 租来的校本部","1937年11月1日上课",at("先租用圣经学校的校舍",3700),"civilian"),
        focus("yuelu","changsha-hunan-campus","book","湖南大学 · 借给工科的教室","电机、机械两系借地上课",at("电机和机械两系",6700),"civilian"),
        focus("nanyue","nanyue-liberal-arts","book","衡山南岳 · 文学院","同一所临时大学分地上课",at("文学院另到衡山南岳",10500),"civilian"),
        clear(at("北大校长蒋梦麟",16200)),
        chain("changsha",schoolRows,0,at("北大校长蒋梦麟",16200)),
        chain("changsha",schoolRows,1,at("清华校长梅贻琦",19000)),
        chain("changsha",schoolRows,2,at("南开校长张伯苓",21600)),
        steer("拉远，顺长江看南京和武汉，长沙在它们的南边。",[115.4,29.72,1.05],at("南京失守",28700)),
        focus("nanjing","nanjing-lost-1937","fort","1937年12月 · 南京失守","长沙的空袭增多，校方筹办再迁",at("南京失守",28700),"army"),
        focus("changsha","changsha-plans-to-leave","letter","长沙临大 · 准备再迁","下一幕看三条入滇路线",at("三校决定再往西南搬",35000),"civilian"),
      ],
      people:[mei,jiang,zhang],sources:[preparation,changshaHistory,pkuWar,threeRoads],
    }),
    frame({
      heading:"三条路去昆明：绕海、经广西、翻山",
      when:"1938年2月起 · 师生分批入滇",area:"长沙 · 广州／南宁 · 海防 · 昆明",
      bounds:threeWays,view:[108.25,24.20,1.05],
      lead:"第一路从香港出海，第二路经广西进越南，第三路穿过湘西和贵州。虚线示意换乘和大方向。",
      mapPlaces:[hk,hp,nn,km],
      spoken:[
        words("从长沙看，昆明在西南。先走的一路坐粤汉铁路到广州，经香港换船，到越南海防，再换滇越铁路进云南。"),
        words("另一些人经桂林、柳州到南宁，再经越南入滇。这两条路都要绕到云南南面。女生和身体较弱的同学，多循交通较便的一路走。"),
        words("还有一路不出境，从长沙向西，穿湖南西部和贵州，再到昆明。师生组成湘黔滇旅行团。下面跟这支队伍走。"),
      ],
      actions:[
        label(["changsha","kunming"]),
        rail(["changsha","hengyang","guangzhou","hongkong"],"广州 · 经香港转船",at("坐粤汉铁路到广州",6300), "planned",{travelMs:4400}),
        steer("沿珠江口向西看，香港的船驶往越南海防。",[110.36,22.55,1.12],at("经香港换船",13100)),
        ship(["hongkong","haiphong"],"香港 → 海防港",at("经香港换船",13100),"pan-huai",{travelMs:4100}),
        steer("从海防换滇越铁路，经中越边界进入云南。",[106.94,22.91,1.12],at("再换滇越铁路",18000)),
        rail(["haiphong","hanoi","hekou","kunming"],"滇越铁路 → 昆明",at("再换滇越铁路",18000),"pan-huai",{travelMs:4700,directionPosition:.43}),
        label(["hongkong","haiphong"]),
        steer("桂林、柳州、南宁连成另一条入越方向。",[109.35,23.4,1.03],at("经桂林、柳州到南宁",23400)),
        go(["changsha","guilin","liuzhou","nanning","yueBoundary","hanoi","hekou","kunming"],"civilian","经广西与越南",at("经桂林、柳州到南宁",23400),"cart",{travelMs:6600,directionPosition:.26}),
        focus("nanning","lianda-second-route-nanning","cart","第二路 · 广西经越南","以桂林、柳州、南宁为主节点",at("经桂林、柳州到南宁",23400),"civilian"),
        steer("地图转向北线，沿湘西和贵州把长沙与昆明接起来。",[107.32,26.4,1.06],at("从长沙向西",40800)),
        walk(["changsha","changde","yuanling","yuping","guiyang","anshun","qujing","kunming"],"湘西、贵州 → 昆明",at("从长沙向西",40800),{travelMs:7200,directionPosition:.54}),
        focus("guiyang","lianda-third-overland-route","person","第三路 · 湘黔滇旅行团","下一幕放大看乘船、换车和步行",at("师生组成湘黔滇旅行团",47700),"civilian"),
      ],
      sources:[threeRoads,pkuWar,changshaHistory,["清华校友总会 · 三路西迁与各路分流","https://www.tsinghua.org.cn/info/1952/16887.htm"]],
    }),
    frame({
      heading:"旅行团怎样走完六十八天",
      when:"1938年2—4月 · 湘黔滇旅行团",area:"长沙 · 益阳 · 沅陵 · 晃县 · 贵阳 · 昆明",
      bounds:walkWay,view:[109.7,27.63,1.16],
      lead:"沿图读三种走法。先坐船，再下船步行；湘西遇雪后一段改乘汽车，入黔后再走向云南。",
      mapPlaces:[yy,yl,yp,km],
      spoken:[
        words("旅行团有二百八十四名男学生，教师黄钰生负责辅导团。清华校友王钟山回忆，队伍先从长沙坐船到益阳；他和郭海峰给步行团送去两辆卡车，车上能装行李，也能载病号。"),
        words("从益阳下船往西走，经常德、桃源到了沅陵。沅陵遇雪，到晃县一段改乘汽车。过了晃县，前面就是贵州玉屏。"),
        words("再往西，经贵阳、安顺、曲靖，四月二十八日抵达昆明。这趟行程前后六十八天，其中有步行、也有乘船、乘车和休整。"),
      ],
      actions:[
        label(["changsha","yiyang","yuanling","huangxian","guiyang","kunming"]),
        focus("changsha","lianda-travel-party-284","person","湘黔滇旅行团 · 284名男学生","另有教师、医生和后勤人员",at("二百八十四名男学生",3700),"civilian"),
        ship(["changsha","yiyang"],"长沙乘船 → 益阳",at("从长沙坐船到益阳",13200),"pan-huai",{travelMs:4200}),
        focus("yiyang","wang-zhongshan-support-trucks","cart","王钟山、郭海峰 · 押送卡车","两辆车载行李、病号等",at("给步行团送去两辆卡车",17700),"civilian"),
        walk(["yiyang","changde","taoyuan","yuanling"],"益阳、常德 → 沅陵",at("从益阳下船往西走",26000),{travelMs:4900}),
        steer("镜头跟队伍过湘西，沅陵西南是晃县和贵州玉屏。",[109.55,27.44,1.28],at("到了沅陵",30800)),
        go(["yuanling","huangxian"],"planned","沅陵遇雪 · 换汽车去晃县",at("到晃县一段改乘汽车",34400),"cart",{travelMs:4100}),
        walk(["huangxian","yuping","zhenyuan","guiyang","anshun","qinglong","panzhou","qujing","kunming"],"穿贵州、入云南",at("经贵阳、安顺、曲靖",44400),{travelMs:6600}),
        steer("沿贵州向西南看，末段进入云南，抵达昆明。",[105.22,25.95,1.12],at("经贵阳、安顺、曲靖",44400)),
        focus("kunming","lianda-arrives-after-68-days","book","1938年4月28日 · 抵昆明","全程历时68天，含步行、乘车船及休整",at("四月二十八日抵达昆明",50400),"civilian"),
      ],
      people:[huang,wang],sources:[travelers,wangMemoir,longWalk,pkuWar],
    }),
    frame({
      heading:"一边借地方歇脚，一边把课讲到路上",
      when:"1938年3月 · 旅行团过黔东",area:"晃县 · 玉屏 · 镇远 · 贵阳",
      bounds:eastGuizhou,view:[108.93,27.23,1.27],
      lead:"回到旅行团在贵州的前几站，先看谁腾屋接待，再看老师在当地学校讲了什么。",
      mapPlaces:[yp,zy,guide("guiyang","贵阳大夏大学","王钟山回忆，旅行团抵贵阳后住在已自上海内迁的大夏大学。",wangMemoir)],
      spoken:[
        words("回到贵州第一站玉屏。县里组织欢迎，商家和住户扫净屋子，接待赶路的师生。王钟山回忆，他们开口求助，当地人往往会想办法帮忙。"),
        words("走到镇远，化学教授曾昭抡到省立镇远师范学校讲国防工业。旅行团师生还沿路做社会调查、收集民歌。借地方歇脚的人，也把课堂带到路上。"),
        words("队里有南开学生申泮文，先前参加过淞沪战事，后来跟旅行团到了昆明。黄钰生和杨石先帮他复学。一九四零年，他从联大化学系毕业。"),
      ],
      actions:[
        label(["huangxian","yuping","zhenyuan","guiyang"]),
        walk(["huangxian","yuping"],"入黔第一站 · 玉屏",at("回到贵州第一站玉屏",0),{travelMs:2900}),
        focus("yuping","yuping-residents-open-doors","house","玉屏 · 商家和住户腾屋接待","县里组织迎接，地方资料记有居民帮忙",at("商家和住户扫净屋子",4700),"civilian"),
        walk(["yuping","zhenyuan"],"玉屏往镇远",at("走到镇远",16300),{travelMs:3500}),
        focus("zhenyuan","zeng-lectures-at-zhenyuan","book","曾昭抡 · 镇远师范学校讲演","把国防工作所需的工业与教育讲给学生",at("化学教授曾昭抡",18900),"civilian"),
        focus("zhenyuan","lianda-route-learning","pen","旅行团 · 记风俗、收民歌","师生把见到的乡土社会写进日记与调查",at("还沿路做社会调查",25900),"civilian"),
        walk(["zhenyuan","guiyang"],"随旅行团向贵阳、再向云南",at("后来跟旅行团到了昆明",36200),{travelMs:3900}),
        focus("guiyang","shen-panwen-traveling-student","person","申泮文 · 随团继续去昆明","落点为旅行团途经贵阳，复学与毕业均在昆明",at("队里有南开学生申泮文",32400),"civilian"),
      ],
      people:[locals,wang,zeng,student,huang],sources:[yupingArchive,wangMemoir,longWalk,shenStudent,northernCampus],
    }),
    frame({
      heading:"会馆和盐行仓库，先成了教室",
      when:"1938—1939年 · 昆明开课、蒙自分校",area:"昆明 · 拓东路 · 蒙自",
      bounds:southYunnan,view:[102.83,24.73,1.09],
      lead:"先看昆明与蒙自两处课堂。到1939年，镜头推近三分寺一带的新校舍。",
      mapPlaces:[km,td,mz],
      spoken:[
        words("一九三八年四月，长沙临时大学改名国立西南联合大学。五月四日，在昆明上课。学校到了，教室哪里来？"),
        words("云南省和昆明地方各界帮忙找校舍。工学院先借拓东路一带的会馆和盐行仓库，文、法商两院先去蒙自，后来才迁回昆明。"),
        words("一九三九年，新校舍在昆明西北的三分寺一带建好。许多房屋是土坯平房，顶上盖铁皮或茅草。这就是师生接下来一段时间上课的地方。"),
      ],
      actions:[
        label(["kunming","mengzi"]),
        focus("kunming","lianda-named-in-kunming","book","昆明 · 5月4日上课","1938年4月更名为国立西南联合大学",at("改名国立西南联合大学",4150),"civilian"),
        focus("tuodong","kunming-local-buildings","house","拓东路 · 会馆与盐行仓库","昆明地方各界协助筹措校舍",at("会馆和盐行仓库",17900),"civilian"),
        go(["kunming","mengzi"],"envoy","文、法商 → 蒙自暂驻",at("文、法商两院先去蒙自",21000),"party",{travelMs:3900,...until("后来才迁回昆明",26700)}),
        go(["mengzi","kunming"],"planned","蒙自师生回昆明",at("后来才迁回昆明",26700),"party",{travelMs:3700}),
        steer("视线回到昆明城北，新校舍就在三分寺一带。",[102.699,25.032,2.25],at("新校舍在昆明西北",31300)),
        focus("kunming","lianda-new-campus-1939","house","1939年 · 三分寺新校舍","多数校舍为铁皮或茅草顶的土坯平房",at("新校舍在昆明西北",31300),"civilian"),
      ],
      sources:[pkuWar,threeRoads,legacy],
    }),
    frame({
      heading:"警报响，往外跑；警报解了，把课补完",
      when:"昆明办学期间 · 空袭下的日常",area:"五华山 · 西南联大新校舍 · 昆明西北郊",
      bounds:kmCity,view:[102.697,25.06,1.02],physical_map:true,
      caption:"昆明城区地形 · 疏散路线为方向示意",eraLabel:"民国 · 昆明抗战",
      lead:"挂红球是预行通知，空袭警报响才停课分散。图上沿城外方向演示，个人躲避点各不相同。",
      mapPlaces:[wh,km,shelter],
      spoken:[
        words("汪曾祺后来写《跑警报》。他记得五华山挂起红球，是预行警报，城里已有居民往郊外走。联大一些课堂还在上课。"),
        words("等空袭警报响起，新校舍里的人才放下书往外跑。按汪曾祺的回忆，有人从北面的后门出去，越过铁道，到城外山野分散躲避。小商贩也挑着担子往郊外去。"),
        words("另一位学生王希季记得，警报期间停课。带了书和作业的人，能在等候的时候做一会儿。警报解除，师生回去，把停下的课补完。"),
      ],
      actions:[
        label(["kunming","wuhua","cuihu","hillside"]),
        focus("wuhua","wuhua-early-warning","staff","预行警报 · 五华山挂红球","预警后已有城里居民往外走",at("五华山挂起红球",5300),"army"),
        go(["wuhua","hillside"],"civilian","市区居民往郊外",at("居民往郊外走",10300),"resident",{travelMs:4900,...until("警报解除",43200)}),
        focus("kunming","lianda-alarm-interrupts-class","book","空袭警报响 · 课堂中断","师生从新校舍向城郊疏散",at("等空袭警报响起",15100),"army"),
        walk(["kunming","hillside"],"校舍北侧 → 城外山野",at("从北面的后门出去",24400),{travelMs:4200,...until("警报解除",43200)}),
        focus("hillside","kunming-small-vendors-outside","bowl","小商贩也挑担出城","汪曾祺记郊外松林附近有人售卖零食",at("小商贩也挑着担子",31100),"civilian"),
        focus("hillside","wang-xiji-student-recollection","pen","王希季回忆 · 等候时做作业","警报期间停课，回校后补课",at("带了书和作业的人",39100),"civilian"),
        walk(["hillside","kunming"],"解除警报 · 回教室",at("警报解除",43200),{travelMs:4300}),
        focus("kunming","lianda-class-resumes","book","解除警报 · 回来补课","按王希季回忆，停下的一课还要接着上",at("把停下的课补完",48600),"civilian"),
      ],
      people:[wangWriter,wangStudent],sources:[alarm,travelers,raids,pkuWar],
    }),
    frame({
      heading:"联大结业，师生分批回北平和天津",
      when:"1945—1946年 · 抗战胜利后三校复校",area:"昆明 · 湖南／上海／重庆 · 北平与天津",
      map:"postwar-surrender",segment:3,caption:"受降分镜 · 虚边保留此前的日占区",
      bounds:northbound,view:[111.15,32.1,1.01],eraLabel:"民国 · 战后复校",
      lead:"北返途中各人路线不同。细虚线只标主要中转方向；终点分为北平和天津。",
      mapPlaces:[km,bp,th,nk],
      spoken:[
        words("一九四五年，日本投降。第二年五月，西南联大结业。三校要恢复各自的学校，北返仍一起安排。五月到八月，学生陆续出发。"),
        words("有的经湖南，有的沿水路经过上海，有的经重庆中转。图上淡线只标方向。一路迁回去，平津的旧校舍还要接收和修整。"),
        words("十月十日，北大在北平开学；同一天，清华园也开学。十月十七日，南开在天津八里台原址举行开学典礼。人到了，后面还有一趟运书和仪器的路。","resolution"),
      ],
      actions:[
        label(["kunming","chongqing","changsha","shanghai","nankai","pku"]),
        focus("kunming","lianda-concludes-in-1946","letter","1946年5月 · 联大结业","学生分批出发，三校联合安排北返",at("西南联大结业",9600),"civilian"),
        route(["kunming","changsha","pku"],"envoy","北返方向 · 经湖南",at("有的经湖南",19900),{directionPosition:.32}),
        route(["kunming","chongqing","pku"],"envoy","",at("有的经重庆中转",24000)),
        route(["kunming","shanghai","nankai"],"planned","",at("沿水路经过上海",22200)),
        focus("pku","pku-opens-october-10","book","北平 · 北大复校","1946年10月10日举行开学典礼",at("北大在北平开学",36000),"civilian"),
        focus("tsinghua","tsinghua-opens-october-10","book","北平 · 清华园开学","1946年10月10日清华复校",at("清华园也开学",40200),"civilian"),
        focus("nankai","nankai-opens-october-17","book","天津八里台 · 南开开学","1946年10月17日在原址举行典礼",at("南开在天津八里台",46800),"civilian"),
      ],
      sources:[reopening,pkuReturn,northernCampus,returnCargo],
    }),
    frame({
      heading:"申洋文押着最后一批箱子北上",
      when:"1946—1947年 · 三校公物北运",area:"昆明 · 贵阳 · 长沙 · 武汉 · 上海 · 天津 · 北平",
      map:"postwar-surrender",segment:3,caption:"战后对照底图 · 图示据押运人回忆",
      bounds:northbound,view:[111.18,30.91,1.01],eraLabel:"民国 · 战后复校",
      lead:"这一趟运输有当事人叙述。卡车到长沙，在武汉换江轮，上海换海轮，经天津分交三校。",
      mapPlaces:[km,cs,guide("shanghai","上海换海轮","按申洋文回忆，三校公物由武汉沿长江运到上海，在上海换海轮驶往天津。",returnCargo),nk],
      spoken:[
        words("三校合运的公物多是图书和仪器。南开方面推申洋文负责押运，北大有王大纯，清华有黄胜涛。这一批从昆明用卡车，经贵阳到长沙。"),
        words("到长沙，换民船出湘江、过洞庭湖。到武汉再换江轮，顺长江到上海。到了上海再换海轮，向北到天津。清华、北大的公物由天津用火车运到北平交割。"),
        words("有些箱子因车辆和运输延误留在半路。申洋文回忆，他和王大纯去贵阳追查。等两人押最后一批到天津，已是一九四七年七月。三校已经各自开学，最后的箱子才到。"),
      ],
      actions:[
        label(["kunming","guiyang","changsha","hankou","shanghai","nankai","pku"]),
        focus("kunming","shen-escort-trischool-books","chest","申洋文、王大纯、黄胜涛 · 三校押运","公物多为图书和仪器，以木箱装运",at("南开方面推申洋文",5100),"civilian"),
        go(["kunming","guiyang","changsha"],"planned","卡车 · 昆明 → 长沙",at("从昆明用卡车",12500),"cart",{travelMs:5100}),
        ship(["changsha","dongting","hankou"],"民船 · 湘江、洞庭湖 → 武汉",at("换民船出湘江",18000),"envoy",{travelMs:3700,directionPosition:.68}),
        ship(["hankou","jiujiangRiver","anqingRiver","nanjing","zhenjiangRiver","shanghai"],"江轮 · 武汉 → 上海",at("到武汉再换江轮",23600),"pan-huai",{travelMs:5100}),
        ship(["shanghai","estuary","shandongSea","bohaiStrait","tianjinPort"],"海轮 · 上海 → 天津",at("到了上海再换海轮",30000),"pan-huai",{travelMs:5800}),
        rail(["tianjinPort","pku"],"天津转铁路 · 北大和清华",at("由天津用火车运到北平",36300)),
        focus("guiyang","shen-wang-track-delayed-crates","chest","贵阳 · 沿途找回滞留的公物","申洋文、王大纯按回忆所记查找、再运",at("他和王大纯去贵阳追查",45500),"civilian"),
        focus("nankai","last-crates-reach-tianjin","chest","1947年7月 · 最后一批押到天津","三校已分别复课，公物扫尾比师生北返更晚",at("已是一九四七年七月",53000),"civilian"),
      ],
      people:[shen,colleagues],sources:[returnCargo,reopening,northernCampus],
    }),
    frame({
      phase:"aftermath",heading:"三校北返以后，昆明还留了一所学校",
      when:"1946年以后 · 师范学院留昆",area:"昆明西南联大旧址 · 北平与天津",
      map:"postwar-surrender",segment:3,caption:"战后归校与留昆 · 旧址是今天的定位",
      bounds:northbound,view:[108.52,29.92,1.01],eraLabel:"民国 · 战后复校",
      lead:"三校各回原校址，师范学院留昆。今日昆明还能看见联大的教室和纪念碑。",
      mapPlaces:[km,bp,th,nk],
      spoken:[
        words("北平和天津各自开了课，昆明也没有空下来。联大的师范学院整建制留下，成为国立昆明师范学院，后来发展为云南师范大学。","memory"),
        words("今天到昆明的联大旧址，还能看到当年的教室和纪念碑。校歌开头，记着最早那次离开平津。"),
        ...(quote?.text?[words(quote.text,"quote")]:[]),
        chronological ? words("在昆明，靠许多人的接应，课堂得以继续。接下来，回到师生西迁的那个春天，往东北看徐州。运河边的台儿庄，为什么成了守城的关键？") : words("在昆明，靠许多人的接应，课堂得以继续。接下来把地图拨回战时，沿长江往海边走，去看舟山东极岛的渔民，怎样把落水的人接到自己家里。"),
      ],
      actions:[
        label(["pku","nankai","kunming"]),
        focus("kunming","normal-college-stays-kunming","house","留在昆明 · 国立昆明师范学院","联大师范学院留昆继续办学，后发展为云南师范大学",at("师范学院整建制留下",6600),"civilian"),
        steer("从北返路线上回看昆明，在地图上为仍开课的旧校园留一个位置。",[103.8,25.5,1.33],at("师范学院整建制留下",6600)),
        focus("kunming","kunming-campus-remembers-lianda","stele","西南联大旧址 · 原教室和纪念碑","今天在云南师范大学一二一校区可寻访",at("当年的教室和纪念碑",15400),"civilian"),
        ...(quote?.text?[{type:"float",voice:true,...at(quote.text,20400),...until("在昆明，靠许多人",26400)}]:[]),
        chronological ? steer("从昆明往东北看徐州，只表示地图转场。",[110.7,30.5,1.05],at("往东北看徐州",33000)) : steer("拉回全国方向，把昆明与东海岸重新放在同一张图上。",[113.15,29.48,1.08],at("沿长江往海边走",33600)),
        ...(chronological?[{type:"city-control",place:"xuzhou",owner:"taier-hub",label:"徐州 · 接着看台儿庄",...at("往东北看徐州",33000)}]:[]),
      ],
      sources:[legacy,song,reopening],
      related:[{id:"emotion-horizon-palace-relics",label:"回看 · 故宫文物南迁"},
        chronological ? {id:"guard-modern-taierzhuang",label:"接着看 · 台儿庄与徐州"} : {id:"emotion-folk-lisbon-maru",label:"接续故事 · 东极岛渔民"}],
    }),
  ];
}
