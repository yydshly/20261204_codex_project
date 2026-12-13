import {place,words,at,until,label,focus,steer,route,guide,person} from "./late-ming-frames.mjs";
import {dachenWater} from "./dachen-water.mjs";

export const dachenId = "civilian-modern-dachen";

const geography = ["台州地方志 · 一江山与上、下大陈坐标","https://tzsz.zjtz.gov.cn/art/2019/4/22/art_1229207646_54437610.html"];
const battle = ["台州地方志 · 一江山岛战事","https://tzsz.zjtz.gov.cn/art/2019/5/7/art_1229207880_54439452.html"];
const localHistory = ["台州地方志 · 1955年大陈撤离记事","https://tzsz.zjtz.gov.cn/art/2019/4/18/art_1229207294_54288264.html"];
const archives = ["国史馆周琇环 · 据两蒋档案考察大陈撤退","https://www.drnh.gov.tw/var/file/3/1003/img/29/6_17.pdf#page=1"];
const crisis = ["美国国务院历史办公室 · 第一次台湾海峡危机","https://history.state.gov/milestones/1953-1960/taiwan-strait-crises"];
const exchange = ["美国外交档案 · 2月5日发出的照会电文","https://history.state.gov/historicaldocuments/frus1955-57v02/d91"];
const footage = ["国家电影及视听文化中心 · 1955年2月9日基隆影像","https://tcmb.culture.tw/zh-tw/detail?id=753711&indexCode=Culture_Media"];
const fleet = ["美国外交档案 · 叶公超说明岛岸至运输舰的小艇接驳","https://history.state.gov/historicaldocuments/frus1955-57v02/d30"];
const photograph = ["美国海军档案照片 · 1955年2月撤离大陈","https://commons.wikimedia.org/wiki/File:80-G-654920_Tachen_Islands_evacuation,_February_1955.png"];
const villages = ["中研院社会学研究所 · 大陈香火及安置村落","https://ndweb.iis.sinica.edu.tw/TWM/Public/content/story/emigrant/emigrant.jsp"];
const count = ["花莲市公所 · 全台35处大陈新村与花莲聚落","https://culture-tourism.hualien.gov.tw/activity_dt.php?id=92"];
const hualienHistory = ["台湾文献馆刊《台湾文献》· 花莲的临时住处与新村","https://ws.th.gov.tw/002/TH/tjpdf20241015/var/www/html/new_site/05publish/03publishquery/02journal/tj/401060207.pdf#page=18"];
const fishermen = ["国立台东生活美学馆《日出台东》· 富冈新村与大陈渔民","https://tcmb.culture.tw/zh-tw/detail?id=263349&indexCode=Culture_Object"];
const fugangRecords = ["中研院社会学研究所 · 台东富冈渔山新村","https://ndweb.iis.sinica.edu.tw/TWM/Public/content/story/collectable.jsp?pk=494"];
const touchengOral = ["中研院社会学研究所 · 宜兰头城忠孝新村，王先生访谈","https://ndweb.iis.sinica.edu.tw/TWM/Public/content/story/collectable.jsp?pk=496"];
const qijinOral = ["中研院社会学研究所 · 高雄旗津实践新村，郑先生访谈","https://ndweb.iis.sinica.edu.tw/TWM/Public/content/story/collectable.jsp?pk=516"];
const hualienOral = ["中研院社会学研究所 · 花莲美仑大陈一村","https://ndweb.iis.sinica.edu.tw/TWM/Public/content/story/collectable.jsp?pk=499"];
const storyHall = ["花莲市公所 · 大陈故事馆与阮弼真君祭","https://culture-tourism.hualien.gov.tw/attraction_dt.php?id=6"];
const ritual = ["花莲县文化局 · 大陈新村阮弼真君祭典及位置","https://tcmb.culture.tw/zh-tw/detail?id=289755&indexCode=Culture_Place"];

const scene = {places:{
  dongji:place("东极诸岛",122.705,30.202),
  beijing:place("北京",116.407,39.904),
  taipei:place("台北",121.565,25.038),
  penghu:place("澎湖",119.58,23.57),
  kinmen:place("金门",118.32,24.44),
  matsu:place("马祖",119.93,26.16),
  taizhou:place("浙江台州 · 椒江口",121.477,28.675),
  yjs:place("一江山岛",121.8122,28.6106),
  southYjs:place("南一江山",121.8163,28.6038),
  upper:place("上大陈",121.8983,28.4925),
  lower:place("下大陈",121.8861,28.4458),
  shore:place("下大陈岛岸 · 登船位置示意",121.9042,28.4443),
  transfer:place("大陈岛外海 · 接驳示意",121.965,28.418),
  eastSea:place("东海南下 · 航向示意",121.675,26.880),
  northTaiwan:place("台湾北部外海 · 进港方向示意",121.784,25.312),
  keelung:place("基隆港",121.746,25.147),
  fisheryKeelung:place("中正渔师新村",121.768,25.145),
  toucheng:place("宜兰头城",121.824,24.87),
  hualien:place("花莲美仑",121.6183,24.00504),
  fugang:place("台东富冈",121.194,22.794),
  donggang:place("屏东东港",120.438,22.465),
  ligang:place("屏东里港",120.50,22.78),
  qijin:place("高雄旗津",120.272,22.595),
}};
const westPacific = [111,21.35,128.0,42.0];
const straitBounds = [116.25,21.9,124.65,31.9];
const islands = [121.52,28.347,122.03,28.706];
const islandView = [121.815,28.485,1.025];
const crossing = [119.68,24.42,123.38,29.42];
const south = [119.92,22.23,121.61,23.25];

const dachen = guide("lower","上、下大陈","台州列岛的两个主岛。岛点以台州地方志经纬度定位，近景为现代岸线。",geography);
const yijiang = guide("yjs","一江山岛","北、南两岛隔水相对，位于大陈西北。1955年1月18日战事开始，解放军夺取该岛。",battle);
const port = guide("keelung","基隆港","1955年2月9日一批军民抵港，码头发放物资，车辆接往休息处。地图点为港区。",footage);
const eastVillages = guide("hualien","花莲美仑","居民曾暂住各地学校招待所，1956年陆续住进复兴一、二村，今天多称大陈一、二村。",hualienHistory);
const eastCoast = guide("fugang","台东富冈","渔山岛迁居者在台东建立渔山新村。地方走访记他们向东港渔家请教，逐渐适应新的渔场。",fishermen);
const northVillage = guide("toucheng","宜兰头城","忠孝新村居民的访谈记载，有人因当地捕捞收入低，去基隆捕鱼或改跑商船。",touchengOral);
const southVillage = guide("ligang","屏东里港","口述受访人郑先生原住克难新村，后来到高雄旗津工作居住，仍常回去整理旧房。图点为乡镇约位。",qijinOral);
const shrine = guide("hualien","阮弼真君庙","花莲大陈一村延续原乡信仰，农历十月举行祭典。地图按花莲县文化局登记位置标识。",ritual);
const leader = person("作出撤离决定的人","台北当局与美方的决定","国史馆依据档案记录了蒋介石等人的磋商。美方拒绝直接协防大陈，答应出动海空力量掩护撤离。");
const residents = person("登船的岛民","随船迁居的家庭","历史影像及馆藏说明记录了携行李登船、在基隆下船并领取物资的人，也有人带上祖宗牌位或佛像。");
const fishingFamilies = person("渔山岛迁居者","在台东富冈重新下海","来到不同的海域后重新摸索捕捞，并向屏东东港船家请教做法。");
const wang = person("王先生","宜兰头城忠孝新村受访人","随商船到美国，在餐厅学刀工。孩子在台湾工作，他后来也回到台湾。原访谈只记姓氏。");
const zheng = person("郑先生","从里港搬到旗津的居民","为了工作搬到旗津，隔一两周仍回克难新村整理旧屋。原访谈只记姓氏。");

const ship = (path,tone,direction,timing,extra={}) => route(path,tone,direction,timing,{water:true,traveler:"transport",...extra});
const skiff = (path,tone,direction,timing,extra={}) => route(path,tone,direction,timing,{water:true,traveler:"skiff",...extra});
const marker = (place,symbol,timing) => ({type:"actor",place,symbol,...timing});
const labeled = (ids,timing) => ({...label(ids),...timing});
const yearNote = "1955年例底图 · 撤前诸岛按标识";
const localNote = "现代岸线定位 · 撤离前后归属按标识";

function frame({phase="action",map="postwar-islands-ports",segment=2,caption=yearNote,physical_map=false,
  heading,when,area,lead,spoken,bounds,view,mapPlaces,eraLabel="当代 · 战后两岸",...visual}) {
  return {
    phase,scene,map,segment,caption,heading,orientation:{when,area,eraLabel},spoken,physical_map,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:dachenId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+450,1250),...visual,
  };
}

export function dachenEpisode() {
  return [
    frame({
      phase:"opening",map:"strait",segment:0,next_map:"strait",nextSegment:1,cutCue:"中华民国政府的中央机构迁到台北",
      caption:"1949—1950年例 · 岛屿驻防另标",
      heading:"从东极往南，海上的战事没有结束",
      when:"1945—1954年 · 战后东南沿海",area:"舟山 · 浙江沿海 · 台湾海峡",
      bounds:westPacific,view:[118.65,31.69,1.01],
      lead:"先从东极回看战后两岸，再看金门与浙江外海。底图的年代与岛屿的驻防变化分别说明。",
      mapPlaces:[dachen,yijiang,port],
      spoken:[
        words("上一程在舟山东极，渔民把落水的人接上了岛。抗战结束后，再顺着浙江海岸往南看。这一回，轮到岛上的人要坐船离开。","context"),
        words("一九四九年十月，中华人民共和国在北京成立。同年十二月，中华民国政府的中央机构迁到台北。台湾、澎湖由台北方面管辖，靠大陆很近的金门、马祖也仍有国军驻守。"),
        words("浙江沿海也是这样。解放军已经控制大陆海岸，大陈和一江山岛还有国军驻守。一九五四年九月，解放军炮击金门，第一次台湾海峡危机爆发。大陈也被卷了进去。"),
      ],
      actions:[
        label(["dongji","beijing","taipei","penghu","kinmen","matsu"]),
        focus("dongji","dachen-from-dongji","boat","从舟山东极往南","沿浙江东部海岸，看向台州外海",at("舟山东极",1200),"navy"),
        focus("beijing","dachen-prc-founded","official","1949年10月 · 北京","中华人民共和国成立",at("中华人民共和国在北京成立",16800),"geography"),
        focus("taipei","dachen-roc-moves-to-taipei","official","1949年12月 · 台北","中华民国政府的中央机构迁到台北",at("中华民国政府的中央机构迁到台北",22800),"geography"),
        steer("跟着中央机构南移，先找台湾北端的台北，再辨认澎湖与近岸诸岛。",[120.05,27.9,1.22],at("中华民国政府的中央机构迁到台北",22800)),
        marker("penghu","fort",at("台湾、澎湖",27000)),
        marker("matsu","fort",at("金门、马祖",32000)),
        steer("转向浙江外海和台湾海峡，保留舟山、大陈和金门的南北关系。",[119.7,27.7,1.39],at("浙江沿海也是这样",39200)),
        label(["taizhou","lower"]),
        focus("lower","dachen-island-garrisons","fort","浙江外海 · 大陈和一江山驻军","这两处在1955年初以前仍由台北方面驻守",at("大陈和一江山岛还有国军驻守",46300),"navy"),
        focus("kinmen","dachen-1954-kinmen","fort","1954年9月 · 金门炮战","第一次台湾海峡危机爆发",at("解放军炮击金门",54000),"army"),
      ],
      sources:[archives,crisis,localHistory,footage],
    }),
    frame({
      heading:"一江山在大陈西北，先失去的是前哨",
      when:"1955年1月18日 · 一江山岛战事",area:"台州大陆岸 · 一江山岛 · 上、下大陈",
      bounds:islands,view:islandView,physical_map:true,waterDetail:dachenWater,caption:localNote,
      lead:"现代岸线帮助辨认位置。西北是一江山，东南的两座主岛分别是上大陈和下大陈。",
      mapPlaces:[dachen,yijiang],
      spoken:[
        words("把镜头推到台州外海。大陈有两座主岛，北面是上大陈，南面是下大陈。再往西北，是隔着窄水道的南、北一江山岛。"),
        words("一九五五年一月十八日，解放军在一江山岛登陆。岛随即易手，驻岛国军指挥官王生明战死。"),
        words("一江山失守后，大陈少了一道前哨。从台湾补给要穿过一段海面，台北当局记录，空军基地太远，海上的运输也难有掩护。接下来要决定的，是这里的驻军和居民怎么办。"),
      ],
      actions:[
        label(["taizhou","upper","lower"]),
        focus("upper","dachen-upper-island","house","北面 · 上大陈","台州列岛的两座主岛之一",at("北面是上大陈",6900),"geography"),
        focus("lower","dachen-lower-island","house","南面 · 下大陈","隔水向北就是上大陈",at("南面是下大陈",9100),"geography"),
        focus("yjs","dachen-yijiangshan-location","fort","大陈西北 · 一江山岛","南、北一江山之间隔着窄水道",at("南、北一江山岛",12300),"geography"),
        marker("southYjs","fort",{...at("南、北一江山岛",12300),...until("岛随即易手",22700)}),
        focus("yjs","dachen-yijiangshan-changes-hands","fort","1955年1月18日 · 一江山岛易手","解放军夺取岛屿，王生明战死",at("岛随即易手",22700),"army"),
        focus("lower","dachen-defensive-outpost-lost","fort","一江山失守 · 大陈少了一道前哨","台北方面难为海运补给提供掩护",at("大陈少了一道前哨",29600),"navy"),
      ],
      sources:[geography,battle,archives,footage,dachenWater.source],
    }),
    frame({
      heading:"驻军撤走，岛民也被编进撤运",
      when:"1955年1月下旬—2月上旬 · 撤离决定",area:"台北 · 大陈列岛",
      bounds:straitBounds,view:[120.79,27.25,1.04],
      lead:"图上的虚线连接决定地台北和撤离地大陈。实际从哪些地方登船，在下一幕示意。",
      mapPlaces:[dachen,yijiang,port],
      spoken:[
        words("台北原想继续守大陈。可是美国不同意直接协防，只答应在撤离时提供保护。台北当局随后决定撤军，也安排居民迁到台湾。"),
        words("一九五五年二月上旬，美国第七舰队到场协助。美方照会写的是护送有意离开的平民，台州地方志则记有岛民被迫随撤。对各家当时怎么决定，现有记录只留下片段。"),
      ],
      actions:[
        label(["taipei","upper","lower"]),
        focus("taipei","dachen-taipei-deliberation","letter","台北 · 磋商是否撤守","美方只答应掩护撤离",at("美国不同意直接协防",4400),"court"),
        route(["taipei","lower"],"planned","台北作出撤离大陈决定",at("台北当局随后决定撤军",11600),{travelMs:3700,directionPosition:.46}),
        focus("lower","dachen-civilians-to-be-evacuated","person","大陈 · 驻军与居民都列入撤运安排","照会与地方志记法有别",at("也安排居民迁到台湾",14500),"civilian"),
        marker("transfer","transport",at("美国第七舰队到场协助",23700)),
      ],
      people:[leader,residents],sources:[archives,exchange,localHistory,crisis],
    }),
    frame({
      heading:"把行李带上船，海路往南",
      when:"1955年2月上旬 · 分批离岛",area:"上、下大陈 · 大陈外海",
      bounds:islands,view:[121.895,28.441,1.14],physical_map:true,waterDetail:dachenWater,caption:"现代岛岸 · 登船点和接驳示意",
      lead:"档案照片可见滩头等船的人。小艇及外海接驳只示意撤运方式，地图未给每船标历史航迹。",
      mapPlaces:[dachen,port],
      spoken:[
        words("二月上旬，军民分批登船。美国海军留下了一张照片，滩头有人排队，水边停着登陆艇。有人只带随身行李，有些家庭还带了祖宗牌位和佛像。"),
        words("有的运输舰在外海，用小艇接人登舰。等陆上的人到了船上，船队再往南驶向台湾北端的基隆。"),
      ],
      actions:[
        label(["upper","lower"]),
        focus("shore","dachen-beach-archive","person","1955年2月 · 滩头等船","档案照片可点开，滩头图点为示意",at("美国海军留下了一张照片",5400),"civilian"),
        marker("shore","tablet",{...at("有些家庭还带了祖宗牌位",11900),...until("用小艇接人登舰",22100)}),
        skiff(["shore","transfer"],"envoy","滩头接驳至外海 · 示意",at("用小艇接人登舰",22100),{travelMs:4000,directionPosition:.58}),
        focus("transfer","dachen-transports-offshore","transport","外海 · 接人登运输舰","海上接驳点为示意",at("等陆上的人到了船上",26800),"navy"),
      ],
      people:[residents],sources:[photograph,footage,fleet,exchange,dachenWater.source],
    }),
    frame({
      heading:"先到基隆，接着去哪儿",caption:"1955年例底图 · 航向示意",
      when:"1955年2月 · 基隆上岸和接收",area:"大陈外海 · 台湾北部 · 基隆港",
      bounds:crossing,view:[121.53,27.09,1.00],
      lead:"海上虚线连接史料明确的起止区域。1955年2月9日的影片记下了基隆上岸经过。",
      mapPlaces:[dachen,port,eastVillages],
      spoken:[
        words("从大陈到基隆，地图上这条线只画航行方向。一九五五年二月九日，一批运输舰和登陆舰抵达基隆港。"),
        words("当时的影片拍到，岛民下船后领到物资，上车去休息处，那里备好了饭菜。有人还得住临时房屋，等各地新村建好。到岸只是第一步，住处和生计还要重新找。"),
      ],
      actions:[
        label(["lower","keelung"]),
        ship(["transfer","eastSea","northTaiwan","keelung"],"envoy","大陈外海向南 · 进基隆港",at("从大陈到基隆",0),{travelMs:10400,directionPosition:.46}),
        steer("沿航线往南看台湾北端，基隆港是这一批人的上岸点。",[121.69,25.82,1.22],at("抵达基隆港",10100)),
        focus("keelung","dachen-keelung-arrival","transport","1955年2月9日 · 一批船抵基隆","馆藏影片拍下这批军民上岸",at("抵达基隆港",10100),"navy"),
        focus("keelung","dachen-keelung-reception","bowl","基隆码头 · 领物资、乘车、吃饭","车辆把下船的人接往休息处",at("岛民下船后领到物资",15300),"civilian"),
      ],
      people:[residents],sources:[footage,fleet,villages,hualienHistory],
    }),
    frame({
      heading:"新村分布在台湾各地",caption:"1955年例底图 · 新村为示例",
      when:"1955年起 · 临时住处与新村",area:"从大陈转到台湾各地新村",
      bounds:[119.1,21.6,123.3,29.45],view:[121.05,25.73,1.00],
      lead:"图上标的是有记录的例子。联线显示分发到哪些地方，未描画当年的具体公路或车次。",
      mapPlaces:[port,northVillage,eastVillages,eastCoast,southVillage],
      spoken:[
        words("在海峡另一头，台州地方志记二月十三日，解放军登上大陈。到了台湾的家庭，按原来职业和同村关系安置，逐渐形成三十五处大陈新村。"),
        words("从北往南看。基隆有中正渔师新村，宜兰头城有忠孝新村。向南沿东岸，花莲美仑有大陈一村、二村，台东富冈有渔山新村。西南的高雄和屏东，也收了不少家庭。"),
        words("花莲那一批人有的先住进学校改成的招待所。到一九五六年，美仑的新村建成，这才有了可以长期住下的地方。"),
      ],
      actions:[
        label(["lower","keelung"]),
        focus("lower","dachen-islands-after-evacuation","fort","1955年2月13日 · 解放军登上大陈","大陈在军民撤离后易手",at("解放军登上大陈",6500),"army"),
        steer("迁居的家庭留在台湾。把视野移到从基隆到高屏一带的新村。",[120.88,23.76,1.55],at("到了台湾的家庭",10400)),
        focus("keelung","dachen-thirty-five-villages","house","台湾各地 · 35处大陈新村","按原职业安置，兼顾原先村落",at("形成三十五处大陈新村",18200),"civilian"),
        labeled(["fisheryKeelung"],at("基隆有中正渔师新村",20500)),
        marker("fisheryKeelung","house",at("基隆有中正渔师新村",20500)),
        focus("toucheng","dachen-toucheng-loyalty-village","house","宜兰头城 · 忠孝新村","有村民捕鱼，也有人改跑商船",at("宜兰头城有忠孝新村",23000),"civilian"),
        labeled(["toucheng"],at("宜兰头城有忠孝新村",23000)),
        marker("toucheng","house",at("宜兰头城有忠孝新村",23000)),
        steer("沿台湾东岸向南，看看花莲和台东的新村。",[121.12,23.88,1.55],at("向南沿东岸",26000)),
        labeled(["hualien"],at("花莲美仑",27000)),
        marker("hualien","house",at("花莲美仑",27000)),
        labeled(["fugang"],at("台东富冈",32000)),
        marker("fugang","house",at("台东富冈",32000)),
        focus("fugang","dachen-fugang-village","house","台东富冈 · 渔山新村","部分渔山岛家庭在此落脚",at("台东富冈有渔山新村",32000),"civilian"),
        labeled(["qijin","ligang"],at("西南的高雄和屏东",36000)),
        marker("qijin","house",at("西南的高雄和屏东",36000)),
        marker("ligang","house",at("西南的高雄和屏东",36000)),
        focus("hualien","dachen-hualien-homes-1956","house","1956年 · 花莲美仑新村","复兴一、二村今称大陈一、二村",at("美仑的新村建成",48500),"civilian"),
      ],
      sources:[localHistory,villages,count,hualienHistory,fugangRecords,touchengOral,qijinOral],
    }),
    frame({
      heading:"换了渔场，也有人离开新村找工作",map:"today",segment:0,physical_map:true,caption:"现代地理参考 · 两地联系与迁居示意",
      when:"1955年以后 · 靠什么安家",area:"台东富冈 · 屏东东港与里港 · 高雄旗津",
      bounds:south,view:[120.78,22.72,1.02],
      lead:"从富冈看向东港，再看里港到旗津。一个是请教捕捞，一个是为了生计搬家。",
      mapPlaces:[eastCoast,southVillage],
      spoken:[
        words("在台东富冈，从渔山岛来的人继续试着下海。渔场变了，原来的办法并不都管用。地方记录写到，他们向屏东东港的船家请教，慢慢才摸出了门道。"),
        words("屏东里港的克难新村，住过一位郑先生。后来为了工作，他搬到高雄旗津。搬走之后，每隔一两个星期，他还是回里港整理原来的房子。"),
      ],
      actions:[
        label(["fugang","donggang","ligang","qijin"]),
        focus("fugang","dachen-fugang-adapts-to-fishing","boat","台东富冈 · 渔山岛来的渔民","海况不同，村民重新摸索捕捞",at("从渔山岛来的人继续试着下海",1800),"navy"),
        route(["fugang","donggang"],"planned","向东港渔家请教 · 两地联系",at("向屏东东港的船家请教",12500),{travelMs:3000,directionPosition:.53,...until("屏东里港的克难新村",19600)}),
        focus("ligang","dachen-zheng-original-home","person","屏东里港 · 郑先生原来的住处","克难新村所在乡镇，图点为约位",at("住过一位郑先生",22200),"civilian"),
        route(["ligang","qijin"],"envoy","里港 → 旗津 · 为工作搬家",at("他搬到高雄旗津",27100),{travelMs:4300,traveler:"person",directionPosition:.62,...until("他还是回里港",32800)}),
        route(["qijin","ligang"],"pan-huai","旗津 → 里港 · 回去理旧屋",at("他还是回里港",32800),{travelMs:4200,traveler:"person",directionPosition:.45}),
        focus("ligang","dachen-zheng-returns-to-old-house","house","搬出新村 · 还回去整理旧屋","郑先生隔一两个星期就回去一次",at("整理原来的房子",34500),"civilian"),
      ],
      people:[fishingFamilies,zheng],sources:[fishermen,fugangRecords,qijinOral,villages],
    }),
    frame({
      phase:"aftermath",map:"today",segment:0,physical_map:true,caption:"今日地图 · 新村与故乡记忆",
      heading:"留下村名、祭典，还有一本本口述",
      when:"迁居以后至今 · 继续记住故乡",area:"宜兰头城 · 花莲美仑 · 浙江大陈",
      bounds:[119.55,23.3,123.45,29.2],view:[121.01,25.02,1.16],eraLabel:"当代 · 大陈记忆",
      lead:"最后把头城、花莲与浙江大陈放回同一张图。两端的点表示记忆所系，未绘制跨海返乡航线。",
      mapPlaces:[northVillage,shrine,eastVillages,dachen],
      spoken:[
        words("宜兰头城的王先生后来跟商船到了美国，在餐厅学刀工。孩子留在台湾工作，他也回到台湾。这段经历，是他自己讲给访谈者的。","memory"),
        words("在花莲大陈一村，人们把从故乡带来的信仰接了下去。农历十月办阮弼真君祭，故事馆也把留下来的生活物件和这些迁居经历收在一起。"),
        words("一九五五年的船把人送到了新地方。后来住到哪里、靠什么过日子、回哪一间屋子，每家都有自己的答案。下一篇把地图从海峡转到北京，去看同一时期的医生怎么追查一种常见的眼病。","resolution"),
      ],
      actions:[
        label(["lower","keelung","toucheng","hualien"]),
        focus("toucheng","dachen-wang-oral-history","person","宜兰头城 · 王先生的口述","跑商船、学厨，后来回到台湾",at("宜兰头城的王先生",0),"civilian"),
        steer("沿台湾东岸找到花莲美仑。真君庙和大陈故事馆都在这一带。",[121.45,24.30,1.27],at("在花莲大陈一村",17700)),
        focus("hualien","dachen-threshold-ritual","stele","花莲大陈一村 · 阮弼真君祭","农历十月，村民与后代延续故乡祭典",at("农历十月办阮弼真君祭",24300),"civilian"),
        focus("hualien","dachen-memory-in-hualien","book","花莲 · 大陈故事馆","用生活物件和迁居讲述留下大陈故事",at("故事馆也把留下来的生活物件",28500),"civilian"),
        steer("把花莲和浙江大陈放回一张图。往后，许多家庭的记忆同时落在两边。",[121.32,26.11,1.01],at("一九五五年的船把人送到了新地方",33100)),
        focus("lower","dachen-remembering-home","tablet","浙江大陈 · 原乡","故乡留在村名、祭典和讲述里",at("每家都有自己的答案",43700),"geography"),
      ],
      people:[wang,zheng],
      related:[{id:"emotion-folk-lisbon-maru",label:"前一程 · 东极渔民救人"},{id:"emotion-v3-tang-feifan",label:"接续故事 · 汤飞凡与沙眼病原"}],
      sources:[touchengOral,storyHall,ritual,hualienOral,villages],
    }),
  ];
}
