import {place,words,at,until,label,focus,steer,route,guide,person} from "./late-ming-frames.mjs";
import {dongjiWater} from "./dongji-water.mjs";

export const lisbonMaruId = "emotion-folk-lisbon-maru";

const archive = ["浙江省档案馆 · 东极乡呈文、救护名册和郭巨合照","https://www.zjda.gov.cn/art/2024/10/21/art_1402546_58924021.html"];
const trial = ["香港大学图书馆 · 战后审判案卷 WO235/1114","https://hkwctc.lib.hku.hk/items/show/84"];
const sketch = ["英国国家陆军博物馆 · 战俘约翰逊所绘沉船速写","https://collection.nam.ac.uk/detail.php?acc=1994-01-1-65-1"];
const royals = ["英国皇家苏格兰团团史 · 9月27日离港、10月1日中雷、次日沉没","https://www.theroyalscots.co.uk/wp-content/uploads/2021/02/The-Royal-Scots-Booklet-1.pdf#page=159"];
const shipwreck = ["浙江大学海洋学院参与扫测的记录及公布的残骸坐标","https://www.peopleapp.com/rmharticle/30047151346"];
const directory = ["国家海洋局《我国部分海域海岛标准名称》· 庙子湖、青浜和葫芦岛","https://aoc.ouc.edu.cn/_upload/article/files/69/8b/7dcea7c54668b772e756da60da88/75d2290a-5249-4066-8af0-340e5549e8a7.pdf#page=72"];
const research = ["徐才杰 · 浙江省委党史和文献研究室刊载的营救及转送研究","https://www.zjds.org.cn/zhyj/44855.jhtml"];
const fieldHistory = ["《普陀史志》第四期 · 三人藏身、跨海和重庆广播","https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2476/site/attach/0/5-6qkpd/%E6%99%AE%E9%99%80%E5%8F%B2%E5%BF%97%EF%BC%88%E7%AC%AC4%E6%9C%9F%EF%BC%89.pdf#page=30"];
const terrain = ["最高检抗战历史公益诉讼典型案例 · 小孩洞遗址位于青浜岛","https://www.he.jcy.gov.cn/jcxw/jjyw/202509/t20250901_7118519.shtml"];
const caveHistory = ["人民网党史频道 · 唐如良、翁阿川与家人藏护三名战俘","https://dangshi.people.com.cn/n/2015/0902/c85037-27542255.html"];
const relay = ["《抗战时期东极岛海域的里斯本丸沉船事件》· 葫芦岛接待与郭巨转运","https://www.krzzjn.com/show-3001-145899.html"];
const routeStudy = ["夏志刚《里斯本丸三名获救英俘辗转脱险路径备考》· 两处接应地点的回忆","https://epaper.wifizs.cn/files/Resource/pdf/2024-09-24/zsrb/zsrbs-20240924-003.pdf#page=1"];
const telegram = ["象山县档案馆藏电报报道 · 战时省府与象山县联系","https://epaper.cnnb.com.cn/nbwb/pc/content/202507/07/content_222946.html"];
const broadcast = ["抗日战争纪念网所载营救史料 · 重庆广播和英国使馆接应","https://www.krzzjn.com/show-2491-129192.html"];
const oral = ["方励《里斯本丸号的历史回响》· 林阿根与英方幸存者口述","https://paper.people.com.cn/rmrb/pad/content/202507/11/content_30086860.html"];
const oralCollection = ["浙江省社科联 · 舟山调查团队补录施救者口述和姓名","https://www.zjskw.gov.cn/art/2024/1/15/art_1229514868_56630.html"];
const monument = ["舟山市档案馆 · 青浜岛东极渔民营救英俘纪念碑","https://zsdag.zhoushan.gov.cn/art/2024/12/12/art_1316233_58819740.html"];

const scene = {places:{
  kunming:place("昆明 · 西南联大",102.699,25.066),
  chongqing:place("重庆 · 战时陪都",106.550,29.558),
  estuary:place("长江口",122.050,31.240),
  zhoushan:place("舟山本岛",122.146,30.075),
  hongkong:place("香港 · 押运船启航处",114.158,22.291),
  coastSouth:place("闽粤外海 · 航向示意",117.67,23.05),
  coastNorth:place("台湾海峡北口外 · 航向示意",121.072,26.975),
  offshore:place("舟山东南外海 · 航向示意",122.802,29.720),
  japan:place("日本 · 押运目的地方向",130.150,32.310),
  wreck:place("里斯本丸残骸 · 现代扫测点",122.75865,30.22901),
  miaozihu:place("庙子湖岛",122.680,30.200),
  qingbang:place("青浜岛",122.705,30.202),
  rescueWaters:place("东极诸岛附近 · 落水者大致海域",122.731,30.228),
  miaozihuSea:place("庙子湖岛外 · 接人方向示意",122.695,30.218),
  qingbangSea:place("青浜岛外 · 接人方向示意",122.722,30.220),
  qingbangLanding:place("青浜岛 · 上岸示意",122.706,30.200),
  temple:place("青浜天后宫 · 岛上约位",122.707,30.202),
  cave:place("青浜小湾洞 · 岛上约位",122.705,30.204),
  hulu:place("葫芦岛 · 普陀山东侧",122.4248,30.0342),
  huluSea:place("葫芦岛以东海面 · 示意",122.442,30.063),
  liuheng:place("六横岛 · 另有接应记载",122.121,29.737),
  zhitou:place("峙头海域 · 走向示意",122.080,29.854),
  guojuCoast:place("郭巨附近海岸 · 上岸示意",122.029,29.827),
  putuoshan:place("普陀山",122.388,29.996),
  guoju:place("郭巨 · 甘露庵一带",122.009,29.853),
  xiangshan:place("象山方面 · 象山港一带",121.511,29.521),
  yunhe:place("云和 · 浙江省政府战时驻地",119.573,28.116),
}};

const hk = guide("hongkong","香港","1941年末香港失守。里斯本丸于1942年9月27日自香港出发，押运1,816名战俘赴日本。图点取港区约位。",royals);
const wreckSite = guide("wreck","沉船残骸","经现代声呐扫测公布的残骸坐标。10月1日中雷的精确位置没有套用这个点。",shipwreck);
const mz = guide("miaozihu","庙子湖岛","《东极乡乡公所呈文》记沈万寿、吴其生等组织渔民出海，救护106人，分住渔民家中。",archive);
const qb = guide("qingbang","青浜岛","《东极乡乡公所呈文》在青浜项下记278人，后来《普陀史志》记此数内包含西福山渔民所救。地图以海岛名录校准两岛。",fieldHistory);
const templeSite = guide("temple","青浜天后宫","上岸的战俘有一批在天后宫暂住。地图只标青浜岛，未细定庙门位置。",archive);
const caveSite = guide("cave","小湾洞","青浜岛上，又称小孩洞。唐如良、翁阿川等帮三名战俘躲藏。图点为岛上约位。",terrain);
const hu = guide("hulu","舟山葫芦岛","位置在普陀山以东。地方研究记1942年10月9日夜，青浜渔民送三人过来暂留。",research);
const gh = guide("liuheng","六横岛","参与护送的忻元寅另有先在六横接应的回忆；研究也指出，这与王继能关于峙头接待的记述有差异。",routeStudy);
const gj = guide("guoju","宁波郭巨","有到郭巨甘露庵继续转运的记载。浙江省档案馆公布的一张合照标注为郭巨。",archive);
const xs = guide("xiangshan","象山","地方研究和存世往来电报记象山方面接应，三人后赴浙江省政府战时驻地。",telegram);
const yh = guide("yunhe","浙江云和","三人抵达浙江省政府战时驻地，随后辗转赴重庆。已核资料只明确这些主要接力点。",research);
const cq = guide("chongqing","重庆","三人经英国驻华使馆接应，并通过电台向外讲述遇难与获救经过。图点为城市，非电台旧址。",broadcast);

const shen = person("沈万寿、吴其生","庙子湖救援组织者","东极乡呈文记他们和吕德仁、沈元兴、沈阿明等发起出船，获救者由岛上各家接纳。");
const zhao = person("赵筱如、唐品根","青浜救援组织者","和翁阿川、唐如良、许毓嵩等商议并发动救援；唐品根后来还参加跨海护送。");
const lin = person("林阿根","参加营救的年轻渔民","多年后接受采访，向方励摄制团队讲述出船救人的经历。");
const care = person("岛上的住户","为登岸者安顿衣食的人","浙江省档案馆记当地住户让出住处，给获救者衣服、热水和饭食。");
const family = person("唐如良、翁阿川和家人","青浜藏护者","地方口述记两人参与藏护，家中人给洞里的三人送吃的。");
const rescued = person("伊文斯、詹姆斯顿、法伦斯","被藏护的三名英国战俘","名字依浙江省档案馆译名。詹姆斯顿也译作约翰斯顿。三人经郭巨、象山、云和辗转赴重庆。");
const miao = person("缪凯运","定海抗敌自卫第四大队副大队长","参加海上转送并接应三人，郭巨合照中有他。后续由他等人护送到象山。");
const xin = person("忻元寅","四大队工作人员","参与接应，给三人翻译，也随队护送。有关最初接应地点的回忆有差异。");
const wang = person("王继能、苏本善","四大队与象山方面的接应者","王继能回忆曾给三人供食添衣；象山方面经苏本善办理继续转送。");

const china = [101.8,21,127.5,34.2];
const coast = [110.8,19.8,133.6,33.3];
const sea = [122.616,30.150,122.827,30.300];
const islands = [122.637,30.169,122.796,30.267];
const islandsView = [122.704,30.189,1.02];
const crossings = [121.883,29.757,122.798,30.298];
const inland = [103.8,24.68,124.6,33.95];

const ship = (path,tone,direction,timing,extra={}) => route(path,tone,direction,timing,{water:true,traveler:"transport",...extra});
const skiff = (path,tone,direction,timing,extra={}) => route(path,tone,direction,timing,{water:true,traveler:"skiff",...extra});
const anchor = (place,symbol,timing) => ({type:"actor",place,symbol,...timing});
const guideLink = (path,direction,timing,extra={}) => route(path,"planned",direction,timing,{...extra});
const caption = "现代岛岸 · 航线示意";

function frame({phase="action",map="wartime-control",segment=1,caption="1944年例对照底图 · 本幕发生在1942年",physical_map=false,
  heading,when,area,lead,spoken,bounds,view,mapPlaces,eraLabel="民国 · 战时东海",...visual}) {
  return {
    phase,scene,map,segment,caption,heading,orientation:{when,area,eraLabel},spoken,physical_map,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:lisbonMaruId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+450,1250),...visual,
  };
}

export function lisbonMaruEpisode(quote,{chronological=true}={}) {
  return [
    frame({
      phase:"opening",heading:"从昆明转向东海，一艘船在香港启航",
      when:"1941年末—1942年9月 · 香港失守后",area:"昆明 · 长江口 · 舟山群岛 · 香港",
      bounds:china,view:[113.7,27.55,1.03],
      lead:"镜头从昆明拉到长江口。舟山在江口以南；里斯本丸并非从舟山出发，起点在香港。",
      mapPlaces:[hk,mz,qb],
      spoken:[
        words("上一程，西南联大的人从昆明分路北返。现在把时间拨回抗战还没结束的时候。顺着地图向东看，长江入海口以南有一片岛，那是舟山群岛。","context"),
        words("这件事要从更南边的香港讲起。一九四一年年底，香港失守，原驻港的盟军有人被俘。日军要把一批战俘送去日本。"),
        words("一九四二年九月二十七日，被日军征用的客货船里斯本丸从香港起航。英国馆藏记船上押着一千八百一十六名战俘，船上也有日本军人。"),
      ],
      actions:[
        label(["kunming","estuary","zhoushan","hongkong"]),
        steer("从西南拉到东海。舟山群岛在长江口南侧，东极在舟山外侧。",[117.6,28.62,1.04],at("顺着地图向东看",8900)),
        focus("zhoushan","zhoushan-south-of-yangtze","boat","舟山群岛 · 长江口南侧","东极诸岛在舟山本岛以东",at("那是舟山群岛",13800),"geography"),
        steer("接着沿海往南找到香港。日军征用的客货船在此启航。",[114.700,25.38,1.03],at("更南边的香港",18400)),
        focus("hongkong","hong-kong-falls-1941","fort","1941年末 · 香港失守","原驻港盟军中有人被俘",at("香港失守",21900),"army"),
        focus("hongkong","lisbon-maru-departs-hong-kong","transport","1942年9月27日 · 里斯本丸离港","船上押运1,816名战俘，并载有日本军人",at("里斯本丸从香港起航",35800),"civilian"),
      ],
      sources:[royals,sketch,archive,trial],
    }),
    frame({
      heading:"十月一日中雷，十月二日沉没",
      when:"1942年9月27日—10月2日 · 海上押运",area:"香港 · 中国东南沿海 · 舟山外海",
      bounds:coast,view:[118.15,24.52,1.06],
      lead:"虚线示意客货船沿海北上的方向。舟山画面落的是今天确认的残骸区，前一天中雷点未精画。",
      mapPlaces:[hk,wreckSite,qb],
      spoken:[
        words("里斯本丸向北驶过中国东南沿海，目的地在日本。船上没有载运战俘的标志。十月一日，它在舟山外海被美国潜艇鲈鱼号发射的鱼雷击中。"),
        words("船中了雷，还浮了约一天。日本军人陆续撤走，战俘仍被关在货舱。水涨进船里，有人撬开舱盖，有人从船上跳进海里。"),
        words("十月二日，里斯本丸沉没。今天地图上的点，是后来扫测找到的船体残骸。那天附近岛上的人看到的，是海面上还在挣扎的人。"),
      ],
      actions:[
        label(["hongkong","zhoushan","japan"]),
        ship(["hongkong","coastSouth","coastNorth","offshore","wreck"],"pan-huai","里斯本丸由香港沿海北上",at("向北驶过中国东南沿海",2100),{travelMs:10300,directionPosition:.46}),
        steer("从香港起航，沿沿海航向把视野移向舟山外海。",[120.76,27.55,1.05],at("十月一日",11500)),
        focus("wreck","lisbon-hit-october-one","transport","10月1日 · 舟山外海中雷","航线与中雷海域为示意，地图点取已核残骸坐标",at("被美国潜艇鲈鱼号",15300),"army"),
        anchor("wreck","transport",{...at("船中了雷，还浮了约一天",21700),...until("十月二日，里斯本丸沉没",36200)}),
        focus("wreck","hold-sealed-while-ship-afloat","custody","中雷后 · 战俘仍留在舱内","日军人员撤船，战俘设法打开舱盖",at("战俘仍被关在货舱",26900),"army"),
        focus("wreck","lisbon-sinks-october-two","wreck","10月2日 · 里斯本丸沉没","残骸位置由现代扫测确认",at("十月二日，里斯本丸沉没",36200),"navy"),
      ],
      sources:[royals,trial,sketch,shipwreck],
    }),
    frame({
      heading:"两座岛的渔船，往同一片海面划",
      when:"1942年10月2日 · 东极诸岛施救",area:"庙子湖岛 · 青浜岛 · 舟山东部海域",
      bounds:sea,view:[122.71,30.204,1.02],physical_map:true,waterDetail:dongjiWater,caption,
      lead:"先辨认西边庙子湖、东边青浜。两组船分别从自己的岛出去，接到人再折回。",
      mapPlaces:[mz,qb,wreckSite],
      spoken:[
        words("把地图推近。东极这一带有几座小岛，左边是庙子湖，右边是青浜。十月二日中午，岛上的人看见海面有人漂着。"),
        words("在庙子湖，沈万寿、吴其生等招呼乡亲出船。渔船划到落水者附近，把人拉上来，再划回岸边。"),
        words("青浜这边，赵筱如、唐品根等商量后，通知岛上渔户一起出海。东极乡后来在呈文里，记下他们当时的理由。"),
        ...(quote?.text?[words(quote.text,"quote")]:[]),
        words("青浜的船来回几趟，救援一直做到夜里。年轻渔民林阿根也出过船。他后来把自己在水上救人的经历讲给摄制组。"),
      ],
      actions:[
        label(["miaozihu","qingbang","wreck"]),
        focus("rescueWaters","people-in-water-off-dongji","water","10月2日 · 两岛外海有人漂浮","水中人群分散，未定位到个人",at("岛上的人看见海面有人漂着",9600),"navy"),
        focus("miaozihu","miaozihu-shen-wu-launch","skiff","庙子湖 · 沈万寿、吴其生","与吕德仁、沈元兴等招呼渔民出船",at("沈万寿、吴其生",14600),"civilian"),
        skiff(["miaozihu","miaozihuSea","rescueWaters"],"envoy","庙子湖出船",at("渔船划到落水者附近",19900),{travelMs:4300,...until("再划回岸边",25000)}),
        skiff(["rescueWaters","miaozihuSea","miaozihu"],"envoy","接人回庙子湖",at("再划回岸边",25000),{travelMs:4100}),
        focus("qingbang","qingbang-zhao-tang-launch","skiff","青浜 · 赵筱如、唐品根","与翁阿川、唐如良、许毓嵩商议动员",at("赵筱如、唐品根",28200),"civilian"),
        skiff(["qingbangLanding","qingbangSea","rescueWaters"],"pan-huai","青浜派出渔船",at("通知岛上渔户一起出海",33900),{travelMs:4400,...until("青浜的船来回几趟",46900)}),
        ...(quote?.text?[{type:"float",voice:true,...at(quote.text,43200),...until("青浜的船来回几趟",46900)}]:[]),
        skiff(["rescueWaters","qingbangSea","qingbangLanding"],"pan-huai","折回青浜 · 接续救援",at("青浜的船来回几趟",46900),{travelMs:4800}),
        focus("qingbang","lin-agen-rescuer","person","东极渔民 · 林阿根","近景用青浜一带示意营救，个人出船位置未定",at("年轻渔民林阿根",51900),"civilian"),
      ],
      people:[shen,zhao,lin],sources:[archive,research,oral,directory],
    }),
    frame({
      heading:"渔民家里和天后宫，都腾出了地方",
      when:"1942年10月2日 · 救护接到岸上",area:"庙子湖岛 · 青浜岛 · 天后宫",
      bounds:islands,view:islandsView,physical_map:true,waterDetail:dongjiWater,caption,
      lead:"东极乡记录两岛合计救护384人。图上按档案的两项统计显示，岸上安置地点只标到岛内。",
      mapPlaces:[mz,qb,templeSite],
      spoken:[
        words("东极乡后来登记，庙子湖救起一百零六人，分住渔民家里。青浜项下记二百七十八人；其中有一批住进天后宫。两项相加，三百八十四人。"),
        words("刚上岸时，双方说不通话。有人拿出写着香港英国人的字样，岛民才明白他们是从哪里来的。"),
        words("岛上自己的物资也少。有人腾地方过夜，有人找来干衣、热水和饭。海上的船还要再去接人，上岸的人就交给后面这些住户照应。"),
      ],
      actions:[
        label(["miaozihu","qingbang"]),
        skiff(["miaozihuSea","miaozihu"],"envoy","接到庙子湖 · 分住人家",at("庙子湖救起一百零六人",2600),{travelMs:3400}),
        focus("miaozihu","miaozihu-106-in-fishing-homes","house","庙子湖 · 106人","按东极乡呈文，分住各渔民家中",at("庙子湖救起一百零六人",2600),"civilian"),
        skiff(["qingbangSea","qingbangLanding"],"pan-huai","青浜上岸 · 天后宫暂住",at("青浜项下记二百七十八人",8400),{travelMs:3500}),
        focus("temple","qingbang-278-temple-shelter","house","青浜项 · 278人","天后宫接收一批获救者，地点为岛上约位",at("青浜项下记二百七十八人",8400),"civilian"),
        {type:"float",text:"庙子湖 106 ＋ 青浜项 278 ＝ 384 人",...at("三百八十四人",14900),...until("刚上岸时",20500)},
        focus("qingbang","identifying-the-hong-kong-prisoners","letter","语言不通 · 用字样说明来处","档案记录岛民由此得知获救者来自香港",at("写着香港英国人的字样",23900),"civilian"),
        focus("miaozihu","families-feed-and-clothe","bowl","岛上住户 · 让床铺、送饭食","干衣、热水和饭是岸上继续救人的办法",at("有人找来干衣、热水和饭",34700),"civilian"),
      ],
      people:[care],sources:[archive,fieldHistory,directory],
    }),
    frame({
      heading:"日军搜上岛，三个人藏进小湾洞",
      when:"1942年10月3日起 · 搜捕与藏护",area:"庙子湖 · 青浜 · 小湾洞",
      bounds:islands,view:islandsView,physical_map:true,waterDetail:dongjiWater,caption,
      lead:"两岛的大多数获救者被日军带走。镜头只转到有史据的藏身地，个人进洞路径未详。",
      mapPlaces:[mz,qb,caveSite],
      spoken:[
        words("第二天，日军上岛搜捕，绝大多数刚获救的战俘又被带走，押往日本。幸存的人，等到战争结束才重获自由。青浜岛上，有三个人躲过了这次搜捕。"),
        words("他们叫伊文斯、詹姆斯顿和法伦斯。唐如良、翁阿川等人帮他们藏进青浜的小湾洞。当地口述记，他们的家人还给洞里送饭。"),
        words("这三个人已经上岸，却还不能离岛。海上仍有日舰巡弋。岛民商量，得找人接应，再把他们送到能够继续转运的地方。"),
      ],
      actions:[
        label(["miaozihu","qingbang"]),
        focus("miaozihu","searchers-come-ashore","custody","10月3日 · 日军上岛搜捕","绝大多数被重新押走，幸存者战后获释",at("日军上岛搜捕",2100),"army"),
        focus("qingbang","three-remain-on-qingbang","person","青浜 · 三人躲过搜捕","伊文斯、詹姆斯顿、法伦斯",at("他们叫伊文斯",10100),"civilian"),
        focus("cave","three-hidden-in-xiaowan-cave","cave","小湾洞 · 唐如良、翁阿川等藏护","又称小孩洞，按青浜岛内约位",at("藏进青浜的小湾洞",16000),"civilian"),
        focus("cave","families-bring-meals-to-cave","bowl","家里人 · 把饭送到藏身处","据地方口述记载，实际往返路径未详",at("家人还给洞里送饭",21600),"civilian"),
        focus("qingbang","islanders-plan-the-relay","letter","岛民 · 商量把三人转送内地","后续先到葫芦岛，再去郭巨",at("岛民商量",31900),"civilian"),
      ],
      people:[family,rescued],sources:[archive,terrain,caveHistory,research,monument],
    }),
    frame({
      heading:"从青浜划到葫芦岛，再向宁波岸边转送",
      when:"1942年10月上旬 · 由渔船到岸上接应",area:"青浜 · 舟山葫芦岛 · 六横 · 郭巨",
      bounds:[121.883,29.722,122.798,30.298],view:[122.398,29.983,1.04],physical_map:true,waterDetail:dongjiWater,caption,
      lead:"青浜到葫芦岛有接力记录。此后的接应，有回忆提到六横，也有记述指向郭巨一带。",
      mapPlaces:[qb,hu,gh,gj],
      spoken:[
        words("十月九日夜，唐品根等人用小船送三名战俘离开青浜。定海抗敌自卫第四大队的副大队长缪凯运等来接应，先把三人送到普陀山以东的葫芦岛。"),
        words("后来由王继能所在的第四大队接应，忻元寅给三人翻译。接应地点的回忆有出入，有人记得先到六横岛，也有记述提到越过峙头海域，到了宁波郭巨的甘露庵。"),
        words("浙江省档案馆公布的一张合照，地点标作郭巨。照片上有三名战俘，也有参与接应的缪凯运。几次转手之后，他们还要继续往内陆去。"),
      ],
      actions:[
        label(["qingbang","hulu","guoju","putuoshan"]),
        skiff(["qingbangLanding","huluSea","hulu"],"envoy","青浜 → 舟山葫芦岛",at("用小船送三名战俘离开青浜",6600),{travelMs:7100}),
        focus("hulu","liaison-miao-kaiyun-at-hulu","skiff","葫芦岛 · 缪凯运等接应","唐品根等出船，四大队参与接转",at("到普陀山以东的葫芦岛",17900),"civilian"),
        focus("hulu","islands-reception-and-interpreter","person","四大队接应 · 忻元寅翻译","图中葫芦岛是前一站，接应地点有不同回忆",at("忻元寅给三人翻译",26300),"civilian"),
        steer("把六横岛和宁波郭巨放进同一张图，对照不同的接应记述。",[122.23,29.876,1.05],at("接应地点的回忆有出入",30100)),
        focus("liuheng","liuheng-stop-in-recollections","house","六横岛 · 有当事人回忆在此接应","地图保留此说，不把有异说的各站连成一条确定航线",at("先到六横岛",34000),"civilian"),
        skiff(["zhitou","guojuCoast"],"pan-huai","峙头海域 → 宁波岸边",at("越过峙头海域",38600),{travelMs:4200}),
        guideLink(["guojuCoast","guoju"],"郭巨一带 · 上岸",at("到了宁波郭巨的甘露庵",42600)),
        focus("guoju","guoju-archival-group-photo","tablet","档案馆标注 · 郭巨合照","照片里有三位获救者与缪凯运，可由郭巨签查看",at("地点标作郭巨",48500),"civilian"),
      ],
      people:[rescued,zhao,miao,wang,xin],sources:[research,routeStudy,relay,fieldHistory,archive,directory],
    }),
    frame({
      heading:"从郭巨转到云和，最后在重庆开口",
      when:"1942年10月以后 · 浙东接力与重庆广播",area:"宁波郭巨 · 象山 · 云和 · 重庆",
      bounds:inland,view:[114.24,28.98,1.01],
      lead:"郭巨、象山和云和都有接力记载；从云和到重庆的线只连起讫两端，途中细路保持空白。",
      mapPlaces:[gj,xs,yh,cq],
      spoken:[
        words("从浙东的接力往下看。三名战俘随后被送到象山方面，由苏本善接应。象山县档案馆还留有当时省府回复的电报。"),
        words("三人随后到云和。那时浙江省政府战时驻地在云和，人在那里继续转送。再往西，到达重庆。现有记录能连起这些接力点，欠缺的是内地途中逐站的行程。"),
        words("到重庆后，英国驻华使馆接应了他们。三个人也通过电台讲起货舱、沉船，以及有人划船来救。留在两座岛上的那一天，从他们口中传了出去。","resolution"),
      ],
      actions:[
        label(["guoju","xiangshan","yunhe","chongqing"]),
        guideLink(["guoju","xiangshan"],"郭巨 → 象山",at("被送到象山方面",5100)),
        focus("xiangshan","xiangshan-sends-survivors-on","letter","象山 · 苏本善方面接应","象山县档案馆保存一份当时往来电报",at("由苏本善接应",6500),"civilian"),
        guideLink(["xiangshan","yunhe"],"象山 → 云和省府驻地",at("三人随后到云和",14400)),
        focus("yunhe","yunhe-wartime-provincial-government","house","浙江云和 · 战时省府驻地","三人在省内继续接力转送",at("战时驻地在云和",18700),"civilian"),
        {type:"bearing",paths:[["yunhe","chongqing"]],tone:"survivors",approximate:true,arrow:true,compact:true,
          direction:"云和 → 重庆 · 途中细路未详",...at("再往西，到达重庆",25500)},
        steer("顺着接力方向向西，终点是重庆。虚线之外不补细站。",[110.17,29.02,1.04],at("再往西，到达重庆",25500)),
        focus("chongqing","chongqing-british-embassy-reception","house","重庆 · 英国驻华使馆接应","已证实到达城市，具体动线未绘",at("英国驻华使馆接应了他们",37100),"civilian"),
        focus("chongqing","chongqing-radio-broadcast","radio","重庆 · 三名获救者通过电台讲述","图标标到重庆城区",at("三个人也通过电台",41500),"civilian"),
      ],
      people:[rescued,wang,miao],sources:[research,routeStudy,telegram,archive,fieldHistory,broadcast],
    }),
    frame({
      phase:"aftermath",map:"today",segment:0,heading:"名单留下来，海上的救人者有了名字",
      when:"1948年以后 · 名册、口述与纪念",area:"舟山东极 · 青浜岛 · 海难遗址",
      bounds:crossings,view:[122.455,29.985,1.08],physical_map:true,waterDetail:dongjiWater,caption:"现代岛岸 · 档案地点及纪念地",eraLabel:"民国 · 战后回响",
      lead:"三名获救者讲述了经历；东极乡的名册把救人的一方留在记录里。今天回到青浜看纪念地。",
      mapPlaces:[qb,wreckSite,guide("qingbang","青浜营救纪念碑","舟山市档案馆记纪念碑于2024年12月在青浜岛落成。地图标到岛内。",monument)],
      spoken:[
        words("到一九四八年，东极乡整理救护名册。除了救起多少人，上面还留有一部分渔民的名字。后来舟山的口述调查，又去找当年没登进名册的人和他们的家属。","memory"),
        words("林阿根讲过那天的救援，英方幸存者也把记忆讲给家人。今天再到青浜，有了营救纪念碑；向东极外海看，沉船残骸也已经被找到。"),
        words(chronological ? "这里先把渔船和岛民记在地图上。下一篇，把时间拨回一九四二年春，往西南到缅甸，看远征军为什么到了同古。" :
          "这里先把渔船和岛民记在地图上。下一篇仍看海上，只是时间已经到了战后。有人要坐船离开大陈岛，到台湾重新安家。"),
      ],
      actions:[
        label(["zhoushan","miaozihu","qingbang","wreck"]),
        steer("回到东极诸岛，按现代岛岸分辨名册所记的两个地点。",[122.644,29.984,1.15],at("东极乡整理救护名册",3400)),
        focus("qingbang","dongji-1948-archive-roll","book","1948年 · 东极乡救护登记名册","档案留存姓名，地方调查继续补访",at("东极乡整理救护名册",3400),"civilian"),
        focus("qingbang","dongji-memorial-ashore","stele","青浜 · 东极渔民营救英俘纪念碑","舟山市档案馆记2024年12月举行落成仪式",at("有了营救纪念碑",25900),"civilian"),
        focus("wreck","modern-survey-found-lisbon-maru","wreck","外海 · 里斯本丸残骸","声呐扫测找到海底船体，现代纪念者也来到这片海",at("沉船残骸也已经被找到",31300),"navy"),
      ],
      people:[lin,care],sources:[archive,oralCollection,oral,monument,shipwreck],
      relatedStories:[{id:"emotion-v3-xinan-lianda",label:"回看 · 西南联大的迁校路"},
        chronological ? {id:"expedition-burma",label:"接续故事 · 戴安澜与远征军"} :
          {id:"civilian-modern-dachen",label:"接续故事 · 大陈迁居"}],
    }),
  ];
}
