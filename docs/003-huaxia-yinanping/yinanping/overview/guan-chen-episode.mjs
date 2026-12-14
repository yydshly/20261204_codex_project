import {place,words,at,until,label,focus,steer,clear,route,guide,person} from "./late-ming-frames.mjs";
import {humenWater,wusongWater} from "./guan-chen-water.mjs";

export const guanChenId = "emotion-hero-guan-chen";

const accounts = ["《清史稿》卷三七二 · 关天培、陈连升、祥福、陈化成","https://zh.wikisource.org/zh-hans/清史稿/卷372"];
const destruction = ["中国国家博物馆 · 林则徐等会奏销烟善后原件","https://www.chnmuseum.cn/portals/0/web/zt/fuxing/picture_atc_19.html"];
const labor = ["淮安市地方志 · 关天培与虎门销烟","https://tzb.huaian.gov.cn/col/7101_224748/art/3f25abad5c61429184cfc058d25dbc72.html"];
const hdf = ["东莞市纪委监委 · 林则徐销烟池与虎门炮台旧址","https://dgjj.dg.gov.cn/dgjj/gxlf/202006/633934e413764e3a8f0dfe884295e0f6.shtml"];
const hengdangSite = ["广州市南沙区 · 上横档岛炮台","https://www.gzns.gov.cn/zwgk/zjns/whdy/content/post_10281726.html"];
const court = ["故宫博物院 · 清宣宗道光年表","https://www.dpm.org.cn/court/lineage/226239.html"];
const gzGaz = ["广州党史方志 · 琦善议和与虎门之战","https://www.gzsqw.org.cn/c/sdfzpc/gmfy/4049.jhtml"];
const graves = ["中国国家博物馆 · 虎门炮台战事与乡亲合葬守军","https://www.chnmuseum.cn/portals/0/web/zt/fuxing/special_atc_1.html"];
const gravesList = ["东莞市第三次全国文物普查不可移动文物名录 · 节兵义坟","https://zh.wikisource.org/zh-hant/东莞市人民政府关于公布我市第三次全国文物普查不可移动文物名录的通知"];
const wusong = ["上海市文化和旅游局 · 吴淞炮台遗址","https://www.meet-in-shanghai.net/cn/shanghai-cultural-relics-protection-unit/the-ruins-of-wusong-fort-423862/"];
const banks = ["上海市测绘院 · 炮台湾与吴淞西炮台","https://m.thepaper.cn/newsDetail_forward_15148698"];
const eastBank = ["上海市浦东新区高桥镇资料 · 吴淞东炮台及其位置","https://www.pudong.gov.cn/016019007/20240722/783312/9719fdc4f7d84229982ead8206f8b735.pdf#page=8"];
const battle = ["姚薇元《鸦片战争史实考》· 吴淞守御与战事考订","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/鸦片战争史实考.pdf#page=166"];
const recovery = ["河源市地方志 · 练廷璜与陈化成遗体收殓","https://www.heyuan.gov.cn/bmjy/hysdfzbgs/tzgg/content/post_382332.html"];
const treaty = ["故宫博物院 · 中英《南京条约》","https://www.dpm.org.cn/court/event/157696.html"];

const scene = {places:{
  guangzhou:place("广州府城",113.256,23.119),
  wuyong:place("乌涌 · 黄埔一带",113.446,23.105),
  pearl:place("珠江口",113.720,22.461),
  humentide:place("虎门水道",113.611,22.781),
  humenApproach:place("外侧炮台间的水道",113.637,22.758),
  ponds:place("虎门销烟池",113.658,22.826),
  shajiao:place("沙角炮台",113.660,22.761),
  dajiao:place("大角炮台",113.617,22.758),
  hengdang:place("上横档炮台",113.608,22.797),
  jingyuan:place("靖远炮台",113.622,22.800),
  weiyuan:place("威远炮台",113.621,22.798),
  baicaoshan:place("白草山麓 · 节兵义坟（约位）",113.664,22.762),
  southSea:place("广东外海",115.900,22.090),
  fujianSea:place("闽外海",120.480,25.370),
  zhejiangSea:place("浙外海",122.710,29.370),
  dinghai:place("定海 · 今舟山定海",122.108,30.020),
  yellowSea:place("黄海海面",123.260,35.660),
  bohai:place("渤海海面",120.930,38.470),
  dagu:place("大沽口 · 天津海口",117.729,38.978),
  outerYangtze:place("长江外江",121.734,31.440),
  yangtzeBend:place("长江干流",121.365,31.515),
  upriver:place("沿长江向上游",121.080,31.796),
  wusong:place("吴淞口",121.513,31.396),
  huangpu:place("黄浦江",121.501,31.376),
  huangpuBend:place("黄浦江东弯",121.557,31.316),
  huangpuCity:place("上海城东的黄浦江",121.495,31.236),
  westBattery:place("吴淞西炮台 · 约位",121.501,31.393),
  eastBattery:place("吴淞东炮台 · 约位",121.526,31.380),
  baoshan:place("宝山旧县城 · 约位",121.489,31.407),
  xiaoshabei:place("小沙背一带 · 约位",121.471,31.428),
  jiading:place("嘉定县城",121.250,31.383),
  shanghai:place("上海旧县城",121.490,31.226),
  zhenjiang:place("镇江",119.431,32.207),
  nanjing:place("江宁 · 今南京",118.786,32.097),
  hongkong:place("香港岛",114.181,22.259),
}};
const guidePonds = guide("ponds","虎门销烟池","今东莞虎门。1839年林则徐等在此督办销烟，兵勇与民夫在海滩上开挖销烟池。",destruction);
const guidePearl = guide("pearl","珠江口","从外海进珠江，经过虎门水道可以继续驶往广州。图上是水路方向。",hdf);
const guideOuter = guide("shajiao","沙角与大角","两座炮台分立水道两侧，是由外海进入虎门先遇到的一道炮台。",hdf);
const guideInner = guide("jingyuan","靖远与威远","靖远、威远和对岸的横档等炮台构成更靠里的一道。靖远与威远距离很近，放大可分别辨认。",hdf);
const guideGraves = guide("baicaoshan","节兵义坟","文物名录记在沙角白草山山麓，图钉标山麓一带。国博陈列记当地老人收殓守军遗骨后合葬。",gravesList);
const guideDing = guide("dinghai","定海","今浙江舟山定海。1840年英军北上先攻定海，再继续向大沽海口施压。",court);
const guideWusong = guide("wusong","吴淞口","黄浦江汇入长江处。向南通上海县城，沿长江则通镇江和江宁。",wusong);
const guideWest = guide("westBattery","吴淞西炮台","陈化成在黄浦江西岸督守的炮台。江岸和炮台位置历经变化，图标取旧炮台所在岸段。",banks);
const guideEast = guide("eastBattery","吴淞东炮台","隔黄浦江与西炮台相对，在今浦东高桥西北一带，图标取约位。",eastBank);
const guideJiading = guide("jiading","嘉定","《清史稿》与地方志都记陈化成殓于嘉定。图上的虚线只标两地联系。",recovery);
const guideNanjing = guide("nanjing","江宁","今南京。1842年英军进入长江，攻下镇江后与清廷在南京签约。",treaty);

const lin = person("林则徐","奉命到广东禁烟的钦差大臣","与邓廷桢等督办虎门销烟，英舰北上交涉后被撤职。");
const guan = person("关天培","广东水师提督，江苏山阳人","从行伍做起，在广东整修虎门海防，与游击麦廷章一同殉于炮台。");
const chen = person("陈化成","江南提督，福建同安人","调到江南后部署吴淞防守，在西炮台与未撤守卒一同战死。");
const lian = person("陈连升","广东水师副将，湖北鹤峰人","守沙角，与儿子陈长鹏一同战死，时间比陈化成守吴淞早一年多。");
const sun = person("孙长庆","受关天培托付的部下","护出提督官印，缴印后冒险折返炮台，背出关天培的遗体。");
const soldiers = person("韦印福、钱金玉、许攀桂、徐大华","有姓名留在吴淞守台记载中的官兵","《清史稿》把这几人的死记在西炮台最后一段，普通守卒并无完整名册。");

const delta = [112.66,22.07,114.62,23.48];
const humen = [113.553,22.730,113.713,22.848];
const coast = [112.3,21.0,124.4,40.7];
const jiangkou = [119.6,30.46,123.02,32.48];
const banksArea = [121.225,31.219,121.745,31.513];
const southCoast = [112.6,21.4,123.5,33.0];
const qingNote = "清代1820年例 · 战事日期见本幕";
const water = (path,direction,timing,options={}) =>
  route(path,"pan-huai",direction,timing,{water:true,traveler:"direction",...options});
const advance = (path,direction,timing,options={}) =>
  route(path,"march",direction,timing,{water:true,traveler:"boat",...options});
const step = (place,rows,active,timing)=>({type:"person-chain",place,rows,active,...timing});
const seal = [{name:"孙长庆",event:"携印离台"},{name:"孙长庆",event:"交出官印"},{name:"孙长庆",event:"折返寻人"}];

function frame({phase="action",heading,when,area,lead,spoken,caption=qingNote,
  bounds,view,mapPlaces,physical_map=true,...visual}) {
  return {
    phase,scene,map:"qing",heading,orientation:{when,area,eraLabel:"清 · 道光"},
    spoken,caption,physical_map,mapGuide:{opening:lead,places:mapPlaces},
    regionalCamera:{id:guanChenId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,
    speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+450,1250),...visual,
  };
}

export function guanChenEpisode(quote,{chronological=true}={}) {
  return [
    frame({
      phase:"opening",heading:"从广州沿珠江出海，先经过虎门",
      when:"1839年 · 虎门销烟",area:"广州 · 虎门 · 珠江口",bounds:delta,view:[113.54,22.77,.99],
      waterDetail:humenWater,caption:"1820年例 · 现代水系用于定位",
      lead:"沿古今水路看广州与外海之间的虎门。销烟池、港口和炮台分开标。",
      mapPlaces:[guidePearl,guidePonds,guideOuter],
      spoken:[
        words("戴名世案过去一百多年，清廷遇到的问题到了海上。在广东，广州在虎门的上游。从外海向北进珠江，穿过虎门水道，船便能驶向广州。","context"),
        words("一八三九年，林则徐奉命到广东禁烟，命鸦片商交出存货。广东水师提督关天培是从行伍做起的，几年前到广东任职，已在整修虎门炮台。"),
        words("六月，林则徐等在虎门督办销烟。兵勇和民夫在海滩挖池，收缴来的鸦片就在池里销毁。留下来的奏报记了销烟经过，挖池的人大多没有留下姓名。"),
      ],
      actions:[
        label(["guangzhou","pearl"]),
        focus("guangzhou","guangzhou-upstream","official","广州 · 在虎门上游","由外海驶入，先过虎门水道",at("广州在虎门的上游",7300)),
        water(["pearl","humentide","wuyong","guangzhou"],"外海 → 虎门水道 → 广州",at("从外海向北进珠江",9700),
          {travelMs:6300,...until("一八三九年",17900)}),
        steer("北入珠江，沿虎门水道就能驶往广州。",[113.45,22.77,1.01],at("穿过虎门水道",12600)),
        focus("jingyuan","guan-humen-works","fort","关天培 · 广东水师提督","销烟以前已在整修虎门海防",at("广东水师提督关天培",27000),"army"),
        steer("转向虎门镇一侧，找到海滩上的销烟池。",[113.64,22.83,1.53],at("六月，林则徐等",39000)),
        focus("ponds","digging-smoking-pools","person","兵勇、民夫 · 开挖销烟池","六月在虎门销毁收缴来的鸦片",at("兵勇和民夫在海滩挖池",44500),"civilian"),
      ],
      people:[lin,guan,person("挖池的兵勇、民夫","在虎门参加销烟的人","参与开挖海滩上的销烟池，存世资料没有逐一记下姓名。")],
      sources:[destruction,labor,hdf,accounts],
    }),
    frame({
      heading:"英国派舰北上，先取定海，再到大沽",
      when:"1840年 · 英国远征舰队抵华",area:"广东外海 · 定海 · 大沽口",bounds:coast,view:[117.74,29.56,1],
      physical_map:false,caption:"1820年例 · 舰队沿海进向示意",
      lead:"从广东外海沿海岸向北看。定海是被攻占的港口，大沽是通向天津的海口。",
      mapPlaces:[guidePearl,guideDing,guide("dagu","大沽口","今天津海河入海口。英舰到的是大沽外海，清廷派琦善来交涉。",court)],
      spoken:[
        words("英国政府随后派出远征舰队，要求赔偿鸦片损失，还要扩大在华通商。一八四零年，英舰到了广东外海，没有一直停在珠江口。"),
        words("舰队沿海北上，攻下浙江舟山的定海，再到天津大沽口外。清廷派琦善到大沽交涉，后来撤掉林则徐、邓廷桢，命琦善去广东办理交涉。舰队也回到了南边。"),
      ],
      actions:[
        label(["pearl","dinghai","dagu"]),
        focus("pearl","expedition-off-canton","fort","1840年 · 英舰到广东外海","销烟次年，战事扩大为沿海战争",at("英舰到了广东外海",12200),"army"),
        advance(["southSea","fujianSea","zhejiangSea","dinghai"],"英舰沿海北上 → 定海",at("舰队沿海北上",18900),{travelMs:5700,...until("清廷派琦善",29000)}),
        focus("dinghai","dinghai-taken","fort","定海 · 英军攻占","今浙江舟山定海",at("攻下浙江舟山的定海",21000),"army"),
        advance(["dinghai","yellowSea","bohai","dagu"],"再向北 → 大沽口外",at("再到天津大沽口外",25300),{travelMs:5000,...until("舰队也回到了南边",41200)}),
        steer("沿海向北，重看大沽海口的位置。",[119.95,34.6,1.21],at("再到天津大沽口外",25300)),
        focus("dagu","qishan-at-dagu","official","大沽口外 · 琦善交涉","后来奉命改到广东办理交涉",at("清廷派琦善到大沽交涉",29200)),
        clear(at("舰队也回到了南边",41200)),
        advance(["dagu","bohai","yellowSea","zhejiangSea","fujianSea","southSea"],"由北向南，回到广东外海",at("舰队也回到了南边",41200),{travelMs:3900}),
        steer("航向折回广东，下一幕回到虎门口。",[117.56,28.92,1.02],at("舰队也回到了南边",41200)),
      ],
      people:[lin,person("琦善","清廷派赴大沽交涉的官员","在大沽同英方交涉，后来接掌广东交涉事务。")],sources:[court,gzGaz],
    }),
    frame({
      heading:"沙角、大角在外，靖远、威远在里",
      when:"1841年1月7日 · 虎门外侧炮台失守",area:"沙角 · 大角 · 靖远 · 威远",bounds:humen,view:[113.623,22.777,1.07],
      waterDetail:humenWater,caption:"虎门炮台按旧址标示 · 水岸为现代地形",
      lead:"顺着水道从南往北看。先遇沙角、大角，再到靖远、威远和横档。",
      mapPlaces:[guideOuter,guideInner],
      spoken:[
        words("回到虎门。船从外海进水道，南边先遇到沙角和大角两座炮台。再往里，靖远、威远和横档隔着水道分布。"),
        words("一八四一年一月七日，英军攻下沙角和大角。守沙角的副将陈连升是湖北鹤峰人。他和儿子陈长鹏都战死在那里。"),
        words("外侧丢了，关天培还在水道内侧布防。他守靖远，李廷钰守威远。关天培请增援，先来了一批，后来他再次请援，再没有兵赶到。"),
      ],
      actions:[
        label(["humentide"]),
        focus("shajiao","outer-humen-forts","fort","外侧第一重 · 沙角 ／ 大角","两座炮台分列水道两侧",at("南边先遇到沙角和大角",4800),"army"),
        {...label(["shajiao","dajiao"]),...at("南边先遇到沙角和大角",4800)},
        {...label(["jingyuan","hengdang"]),...at("再往里",9500)},
        focus("jingyuan","inner-humen-forts","fort","内侧第二重 · 靖远 ／ 威远 ／ 横档","沿水道继续北行才到这里",at("再往里",9500),"army"),
        advance(["pearl","humenApproach","humentide"],"英军自外海进逼虎门",at("英军攻下沙角和大角",17600),
          {travelMs:3700,...until("外侧丢了",32300)}),
        focus("shajiao","lian-in-shajiao","person","沙角失守 · 陈连升与陈长鹏","父子同殉于沙角",at("守沙角的副将陈连升",20400),"army"),
        clear(at("外侧丢了",32300)),
        steer("从外侧失守的两台向北，看到关天培仍守的炮台。",[113.612,22.794,1.48],at("外侧丢了",32300)),
        focus("jingyuan","guan-at-inner-fort","fort","靖远 · 关天培驻守","威远由李廷钰驻守",at("他守靖远",36700),"army"),
        focus("jingyuan","reinforcement-stops","person","再次请援 · 援兵未到","记载写到先调兵来，后来再请没有应援",at("后来他再次请援",44600),"army"),
      ],
      people:[lian,guan,person("陈长鹏","陈连升之子，武举出身","在沙角同父亲作战，一同遇难。"),
        person("李廷钰","驻守威远的广东水师将领","外侧炮台失守后，同关天培分守内侧炮台。")],
      sources:[accounts,gzGaz,hdf,hengdangSite],
    }),
    frame({
      heading:"靖远失守，孙长庆又折回炮台",
      when:"1841年2月26日 · 虎门内侧炮台失守",area:"靖远 · 威远 · 横档 · 沙角",bounds:humen,view:[113.612,22.789,1.19],
      waterDetail:humenWater,caption:"炮台按旧址标示 · 折返路径未详",
      lead:"先看外海力量沿水道向内侧炮台推进，再看留守官兵、托付官印和战后收殓。",
      mapPlaces:[guideInner,guideOuter,guideGraves],
      spoken:[
        words("二月二十六日，英军再攻虎门内侧炮台。关天培拿自己的钱犒赏守兵。最后靖远一带失守，关天培和游击麦廷章战死。"),
        words("关天培把提督的官印交给部下孙长庆。按《清史稿》的记载，孙长庆脱险后先向总督缴印，又折回炮台，找到了关天培，把他的遗体背了出来。"),
        words("沙角也有人收殓。中国国家博物馆的陈列记下，当地老人收拢伤亡守军的遗骨，后来合葬在白草山麓。今天的文物名录里，那里叫节兵义坟。"),
      ],
      actions:[
        label(["shajiao","humentide","hengdang","jingyuan"]),
        advance(["pearl","humenApproach","humentide"],"从外海向内侧炮台进逼",at("英军再攻虎门内侧炮台",1800),
          {travelMs:4300,...until("关天培把提督的官印",16800)}),
        focus("jingyuan","guan-rewards-garrison","soldier","靖远 · 关天培犒赏守兵","与游击麦廷章一同留守",at("拿自己的钱犒赏守兵",5700),"army"),
        focus("jingyuan","inner-forts-lost","fort","靖远失守 · 关天培、麦廷章战死","1841年2月26日",at("最后靖远一带失守",9600),"army"),
        clear(at("关天培把提督的官印",16800)),
        step("jingyuan",seal,0,at("把提督的官印交给部下孙长庆",17100)),
        step("jingyuan",seal,1,at("先向总督缴印",24500)),
        step("jingyuan",seal,2,at("又折回炮台",26900)),
        focus("jingyuan","sun-carries-guan","person","孙长庆 · 折返靖远","找到关天培，把遗体背出炮台",at("把他的遗体背了出来",30700),"civilian"),
        steer("往南移回沙角，白草山麓是后来收葬守军的地方。",[113.651,22.760,1.58],at("沙角也有人收殓",32800)),
        focus("baicaoshan","shajiao-burial","stele","白草山麓 · 节兵义坟","乡亲收集兵勇遗骨后合葬，地点取山麓",at("后来合葬在白草山麓",44500),"civilian"),
      ],
      people:[guan,sun,person("麦廷章","在虎门驻守的游击","与关天培在内侧炮台战死。"),
        person("收葬者","沙角本地乡亲","国博陈列记当地老人收拢守军遗骨，后来合葬于白草山麓。")],
      sources:[accounts,gzGaz,graves,gravesList],
    }),
    frame({
      heading:"沿海来到长江口，找吴淞的两道水路",
      when:"1841—1842年 · 由珠江转到长江",area:"虎门 · 东南沿海 · 吴淞",bounds:[112.6,21.5,124.03,33.1],
      view:[117.70,26.44,1.04],physical_map:false,
      caption:"1820年例 · 沿海战事进向示意",
      lead:"从珠江口拉远到东南沿海。吴淞在黄浦江入长江处，溯江向西可往镇江、南京。",
      mapPlaces:[guidePearl,guideWusong,guideWest,guideNanjing],
      spoken:[
        words("虎门失守后，英军继续打到广州下游的乌涌，从外省来援的总兵祥福战死。往后战事又沿海向北。一八四二年，英舰转到长江口。"),
        words("吴淞在黄浦江汇入长江的地方。船在这里南转，能沿黄浦江到上海县城。沿长江向西，则能到镇江和南京。两条水路的分岔处，就是陈化成要守的吴淞口。"),
      ],
      actions:[
        label(["humentide","pearl","wusong"]),
        focus("wuyong","xiangfu-at-wuyong","fort","广州下游 · 乌涌","援粤总兵祥福在此战死",at("广州下游的乌涌",4100),"army"),
        advance(["pearl","southSea","fujianSea","zhejiangSea","outerYangtze","wusong"],"由珠江口沿海北上 → 长江口",at("战事又沿海向北",12500),
          {travelMs:6600,...until("吴淞在黄浦江汇入长江的地方",21200)}),
        clear(at("吴淞在黄浦江汇入长江的地方",21200)),
        steer("从全国海岸转向长江入海一带。",[120.36,31.14,3.75],at("吴淞在黄浦江汇入长江的地方",21200)),
        focus("wusong","wusong-confluence","water","吴淞口 · 黄浦江汇入长江","南通上海，向西可沿长江上溯",at("吴淞在黄浦江汇入长江的地方",21200)),
        water(["wusong","huangpu","huangpuBend","huangpuCity"],"沿黄浦江向南 → 上海县城",at("船在这里南转",27500),
          {travelMs:3500,...until("沿长江向西",33700)}),
        water(["wusong","yangtzeBend","upriver","zhenjiang","nanjing"],"溯长江向西 → 镇江、南京",at("沿长江向西",33700),{travelMs:6200}),
        {...label(["shanghai","zhenjiang","nanjing"]),...at("沿长江向西",33700)},
      ],
      people:[person("祥福","前来广东增援的总兵","守广州下游乌涌，战死。"),chen],
      sources:[accounts,gzGaz,wusong,banks,treaty],
    }),
    frame({
      heading:"陈化成与守卒，在吴淞江边一起值守",
      when:"1840—1842年 · 吴淞备守",area:"吴淞口 · 东、西炮台 · 宝山",bounds:banksArea,view:[121.498,31.398,1.16],
      waterDetail:wusongWater,caption:"东、西炮台与小沙背取旧址约位 · 现代水系",
      lead:"分开看黄浦江两岸炮台；长江外江在东边，宝山旧县城在西北。",
      mapPlaces:[guideWusong,guideWest,guideEast],
      spoken:[
        words("陈化成是福建同安人，也从行伍做起。一八四零年，他从福建调为江南提督，随后到吴淞布防。史传写他同守卒一起在江海边值守，过了两年寒暑。"),
        words("黄浦江西岸设西炮台，陈化成和部将周世荣守这里。隔黄浦江往东，是崔吉瑞和董永清驻守的东炮台。北面小沙背也有守兵，宝山则有总督牛鉴。"),
        words("英舰逼近以前，牛鉴劝他先作退路。《清史稿》记下陈化成的回答。"),
        ...(quote?[words(quote.text,"quote")]:[]),
      ],
      actions:[
        label(["wusong","yangtzeBend","huangpu"]),
        focus("westBattery","chen-posted-to-wusong","person","陈化成 · 福建同安人","1840年调江南提督，与守卒同在江海边值守",at("随后到吴淞布防",11300),"army"),
        {...label(["westBattery","eastBattery"]),...at("黄浦江西岸设西炮台",21300)},
        {...focus("westBattery","chen-at-west","fort","西炮台 · 陈化成、周世荣","黄浦江西岸",at("黄浦江西岸设西炮台",21300),"army"),placement:"above"},
        focus("eastBattery","officers-at-east","fort","东炮台 · 崔吉瑞、董永清","在黄浦江另一侧，今浦东高桥一带",at("隔黄浦江往东",29400),"army"),
        focus("xiaoshabei","xiaoshabei-garrison","soldier","小沙背一带 · 另有守兵","地图只标岸段约位",at("北面小沙背也有守兵",37100),"army"),
        focus("baoshan","niu-at-baoshan","official","宝山 · 两江总督牛鉴","驻宝山旧县城一带",at("宝山则有总督牛鉴",41200)),
        ...(quote?[{type:"float",voice:true,...at(quote.text,55300)}]:[]),
      ],
      people:[chen,person("周世荣","吴淞守军将领","协同陈化成防守西炮台。"),
        person("崔吉瑞、董永清","吴淞东炮台守将","在黄浦江东岸驻守。"),
        person("牛鉴","两江总督","在宝山参与部署，战事中撤离。")],
      sources:[accounts,wusong,banks,eastBank],
    }),
    frame({
      heading:"英舰向西溯江，西炮台最后被围",
      when:"1842年6月16日 · 吴淞之战",area:"长江外江 · 宝山 · 吴淞西炮台",bounds:banksArea,view:[121.525,31.404,1.14],
      waterDetail:wusongWater,caption:"箭头只示进向 · 登岸位置有异说",
      lead:"英舰由长江外江逼近。岸上的炮台与宝山旧城分开标记，虚线只示进向。",
      mapPlaces:[guideWusong,guideWest,guideEast],
      spoken:[
        words("六月十六日，英舰从长江下游一侧逼近吴淞，西炮台开炮迎击。后来英军有部队登岸。关于从哪几处登岸、各舰怎样行动，不同记载有出入。"),
        words("宝山一带的清军撤了，小沙背等处的守兵也散了。英军继而围攻西炮台。陈化成没有撤走，和留在那里的官兵一同战死。"),
        words("《清史稿》还记下了守备韦印福、千总钱金玉，以及许攀桂、徐大华。留守的人并没有一份完整名册。"),
      ],
      actions:[
        label(["wusong","baoshan"]),
        advance(["outerYangtze","wusong"],"外江 → 吴淞口 · 英舰向西进逼",at("英舰从长江下游一侧逼近吴淞",4100),
          {travelMs:5100,...until("宝山一带的清军撤了",22500)}),
        focus("westBattery","west-battery-returns-fire","fort","西炮台 · 守兵开炮迎击","对江的炮台仍由东岸守兵驻守",at("西炮台开炮迎击",9400),"army"),
        focus("wusong","wusong-landings-disputed","water","英军有部队登岸","具体登岸点有异说，图上不落点",at("后来英军有部队登岸",12300),"army"),
        focus("baoshan","baoshan-withdrawal","soldier","宝山 · 清军撤离","小沙背等处守兵随后溃散",at("宝山一带的清军撤了",22500),"army"),
        focus("xiaoshabei","xiaoshabei-withdrawal","soldier","小沙背 · 守兵散去","只标史传载有驻兵的岸段",at("小沙背等处的守兵也散了",26000),"army"),
        steer("贴近黄浦江西岸，西炮台仍有人留守。",[121.499,31.396,1.55],at("英军继而围攻西炮台",30300)),
        focus("westBattery","chen-dies-at-west","fort","西炮台失守 · 陈化成与守卒战死","1842年6月16日",at("陈化成没有撤走",32500),"army"),
        focus("westBattery","named-wusong-defenders","soldier","吴淞守卒 · 留在记载里的姓名","韦印福、钱金玉、许攀桂、徐大华",at("守备韦印福",41200),"civilian"),
      ],
      people:[chen,soldiers],sources:[accounts,battle,banks],
    }),
    frame({
      heading:"乡民把人带出战场，嘉定留下收殓记载",
      when:"1842年6月 · 战后收殓",area:"吴淞 · 嘉定",bounds:banksArea,view:[121.391,31.401,1.17],
      waterDetail:wusongWater,caption:"虚线标两地联系 · 实际送殓路程未详",
      lead:"从吴淞西炮台向西找到嘉定，讲战后怎么收殓。",
      mapPlaces:[guideWest,guideJiading],
      spoken:[
        words("西炮台失守后，留下来的还有一件事。《清史稿》记，过了八天，乡民把陈化成的遗体背出，后来在嘉定收殓。"),
        words("河源地方志还记，部下刘国标曾把陈化成的遗体先藏起来。嘉定知县练廷璜派人去找，安排收殓。地方文献里有入殓的记载，和史传所说背出遗体不是同一件事。"),
        words("这些资料让我们看到，吴淞有同陈化成一道守台的人。战后也有人冒险把他带出来，有人在嘉定为他收殓。"),
      ],
      actions:[
        label(["westBattery","jiading"]),
        focus("westBattery","wusong-villagers","person","战后 · 吴淞乡民背出遗体","《清史稿》记在失守后第八天",at("乡民把陈化成的遗体背出",12500),"civilian"),
        route(["westBattery","jiading"],"survivors","吴淞往西 → 嘉定 · 只标地点联系",at("后来在嘉定收殓",16400),
          {traveler:"party",travelMs:5500}),
        focus("westBattery","liu-guobiao-wusong","person","刘国标 · 部下","河源地方志记他曾先保护遗体，藏处不精确定位",at("部下刘国标",22900),"civilian"),
        steer("从炮台转向嘉定，路线只表示两地相连。",[121.349,31.396,1.21],at("嘉定知县练廷璜",30600)),
        focus("jiading","lian-collects-in-jiading","person","练廷璜 · 嘉定知县","地方史料记他派人寻找、安排收殓",at("嘉定知县练廷璜",30600),"civilian"),
      ],
      people:[person("吴淞乡民","战后寻找、搬运遗体的人","《清史稿》记乡民背出陈化成遗体，未列这些人的姓名。"),
        person("刘国标","陈化成的部下","河源地方志记他先把陈化成的遗体藏起保护。"),
        person("练廷璜","嘉定知县","河源地方志记他派人寻找陈化成遗体、安排收殓。")],
      sources:[accounts,recovery],
    }),
    frame({
      phase:"aftermath",heading:"两处海防失守以后",
      when:"1842年8月29日及后世",area:"吴淞 · 镇江 · 江宁 · 虎门",bounds:southCoast,view:[120.25,31.15,3.16],
      physical_map:false,caption:"1820年例 · 条约内容见本幕，香港岛单独标示",
      lead:"沿长江西望镇江、南京，再回广东看条约涉及的香港岛与虎门、沙角。",
      mapPlaces:[guideWusong,guideNanjing,guideGraves],
      spoken:[
        words("战事仍沿长江往上游走。吴淞失守后，英军攻下镇江。八月二十九日，清廷与英国在南京签约，割让香港岛，答应赔款、开放五处通商口岸。","resolution"),
        words("《清史稿》记，后来关天培有了专祠，陈化成在吴淞和故乡也有祠。沙角还有乡亲合葬守军的节兵义坟。","memory"),
        words(chronological
          ? "下一篇把时间拨回英军溯江的那年夏天，沿长江再到镇江。法芝瑞就在那座城里，他写下了一家人怎么离家，船又是怎么在大水里找路的。"
          : "时间继续往后，地图回到广州和香港。那里后来有一个从香港赴广州的年轻人。登程以前，他先给家里写了信。"),
      ],
      actions:[
        label(["wusong","zhenjiang","nanjing"]),
        advance(["wusong","yangtzeBend","upriver","zhenjiang"],"吴淞向西 → 镇江",at("战事仍沿长江往上游走",0),
          {travelMs:4200,...until("八月二十九日",7900)}),
        focus("zhenjiang","zhenjiang-falls","fort","镇江 · 英军攻占","吴淞失守后，英军舰队继续溯江",at("英军攻下镇江",5400),"army"),
        focus("nanjing","nanking-treaty","book","1842年8月29日 · 南京签约","割让香港岛、赔款、开放五处通商口岸",at("清廷与英国在南京签约",11700),"civilian"),
        focus("wusong","wusong-shrine-memory","stele","吴淞 · 陈化成祠","守台、战后收殓与立祠分别见史传",at("陈化成在吴淞和故乡也有祠",26600),"civilian"),
        steer("由吴淞沿海岸往南，回到沙角留下的守军墓。",[114.02,22.75,3.16],at("沙角还有乡亲合葬守军",31000)),
        focus("baicaoshan","humen-graves-memory","stele","沙角 · 节兵义坟","当地乡亲收拢守军遗骨后合葬",at("沙角还有乡亲合葬守军",31000),"civilian"),
        ...(chronological ? [
          steer("沿长江回到镇江，接城中人的记述。",[119.65,31.9,3.16],at("沿长江再到镇江",41600)),
          clear(at("沿长江再到镇江",41600)),
          focus("zhenjiang","next-zhenjiang-refugees","person","镇江 · 下一篇，举家逃难","法芝瑞记家人出城与村民为船指路",at("法芝瑞就在那座城里",43100),"civilian"),
          {...label(["wusong","zhenjiang"]),...at("沿长江再到镇江",41600)},
        ] : [
        steer("沿东南海岸向南，回到珠江口的广州和香港。",[114.02,22.75,3.16],at("地图回到广州和香港",41600)),
        clear(at("地图回到广州和香港",41600)),
        focus("hongkong","treaty-hongkong-island","book","香港岛 · 《南京条约》所涉","同珠江口、虎门分开标记",at("地图回到广州和香港",41600)),
        {...label(["guangzhou","hongkong"]),...at("地图回到广州和香港",41600)},
        ]),
      ],
      people:[guan,chen],sources:[accounts,graves,gravesList,treaty],
      relatedStories:[{id:"emotion-exp-lin-zexu",label:"同一战事 · 林则徐与虎门销烟"},
        chronological ? {id:"civilian-late-zhenjiang-1842",label:"接续故事 · 镇江人举家逃难"} :
          {id:"emotion-hero-lin-juemin",label:"接续故事 · 林觉民和《与妻书》"}],
    }),
  ];
}
