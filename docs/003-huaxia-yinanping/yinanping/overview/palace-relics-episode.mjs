import {place,words,at,until,label,focus,steer,clear,route,guide,person} from "./late-ming-frames.mjs";

export const palaceRelicsId = "emotion-horizon-palace-relics";

const papers = ["郑欣淼《故宫博物院理事会与故宫文物南迁研究》","https://www.dpm.org.cn/Uploads/File/2021/11/08/u6188ecfa19fcc.pdf"];
const firstTrain = ["1933年2月10日《申报》· 第一批文物列车抵浦口","https://zh.wikisource.org/zh-hans/申報/1933/02/10"];
const south = ["故宫博物院 · 1933年铁路、浦口转船与上海仓库","https://www.dpm.org.cn/topic/move_south/move_south.html"];
const packing = ["故宫博物院 · 文物装箱、编号与押运","https://www.dpm.org.cn/Uploads/File/pdf/9a/c7/8f/9ac78f4da820d9327d75ab46ec24622b.pdf"];
const report = ["《故宫博物院院刊》· 引马衡1934年呈行政院及理事会报告","https://www.dpm.org.cn/Uploads/pdf/4713/T00011_00.pdf#page=1"];
const siteHistory = ["台北故宫博物院 · 开院与文物迁运历史图像展","https://theme.npm.edu.tw/exh105/PhotoRetrospective/en/page-8.html"];
const localDebate = ["清华大学校史馆 · 1933年文物迁移的报刊争论","https://xsg.tsinghua.edu.cn/info/1004/2932.htm"];
const overview = ["故宫博物院 · 故宫文物南迁史料馆","https://www.dpm.org.cn/topic/move_south/index.html"];
const west = ["故宫博物院 · 文物西迁三路","https://www.dpm.org.cn/lemmas/240835.html"];
const westRoutes = ["故宫博物院《颠沛，却不流离——国宝西迁》· 路线图","https://www.dpm.org.cn/Uploads/pdf/4986/T00068_00.pdf#page=1"];
const anshun = ["《故宫国宝南迁与安顺华严洞》· 庄灵回忆、安顺史料","https://www.thepaper.cn/newsDetail_forward_30563733"];
const chongqing = ["故宫博物院 · 重庆南迁史迹、安达森洋行与飞仙岩","https://www.dpm.org.cn/learing_detail/249308.html"];
const anguStudy = ["《乐山“战时故宫”纪略》· 安谷一寺六祠与库房变动","https://www.dpm.org.cn/Uploads/File/pdf/4d/42/15/4d42158adda04d08603c02ccc55a0a1b.pdf"];
const anguWorkers = ["魏奕雄《安谷人与故宫博物院》· 乡民入库、工匠和勤杂工","https://www.dpm.org.cn/Uploads/File/pdf/a4/ef/af/a4efaf47e2b0199f324c712140eacb2e.pdf"];
const emeiRoster = ["魏奕雄、陈黎清《故宫国宝藏峨嵋的档案现身》","https://www.dpm.org.cn/Uploads/File/pdf/a7/49/66/a74966dc403067f0a373b98cb813e511.pdf"];
const drums = ["故宫博物院 · 石鼓南迁","https://www.dpm.org.cn/lemmas/244933.html"];
const naMemoir = ["故宫博物院 · 那志良《典守故宫国宝七十年》","https://www.dpm.org.cn/learing_detail/225757.html"];
const eastReturn = ["故宫博物院 · 文物东归与安谷库房交接文书","https://www.dpm.org.cn/topic/move_south/return_east.html"];
const taiwan = ["故宫博物院 · 文物运台三批箱数、经手人和存放地","https://www.dpm.org.cn/topic/move_south/transport_taiwan.html"];
const beikou = ["台北故宫博物院《北沟传奇》· 库房与两院联合点查","https://www.npm.edu.tw/NewChineseArtDownload.ashx?bid=4200#page=1"];
const northReturn = ["故宫博物院 · 文物北返与南京库存档案","https://www.dpm.org.cn/topic/move_south/return_north.html"];
const memory = ["故宫博物院 · 文物南迁纪念展","https://www.dpm.org.cn/show/371727.html"];

const scene = {places:{
  shenyang:place("沈阳 · 九一八事变",123.431,41.807),
  shanhaiguan:place("山海关",119.766,40.005),
  palace:place("北平故宫 · 今北京",116.397,39.916),
  qianmen:place("前门西站旧址一带",116.386,39.899),
  zhengzhou:place("郑州",113.625,34.748),
  xuzhou:place("徐州",117.188,34.261),
  pukou:place("浦口 · 长江北岸",118.711,32.121),
  nanjing:place("南京 · 朝天宫保存库",118.774,32.036),
  shanghai:place("上海 · 暂存与点收",121.481,31.233),
  zhenjiangRiver:place("镇江附近长江水道",119.386,32.245),
  wuxiRiver:place("江阴附近长江水道",120.279,31.948),
  wuhuRiver:place("芜湖附近长江水道",118.332,31.365),
  anqingRiver:place("安庆附近长江水道",117.102,30.491),
  jiujiangRiver:place("九江附近长江水道",115.983,29.758),
  wanguiRiver:place("万县附近长江水道",108.429,30.809),
  nanchang:place("南昌 · 重箱转运地",115.895,28.692),
  lugou:place("卢沟桥",116.213,39.850),
  hankou:place("汉口 · 今武汉",114.291,30.583),
  changsha:place("长沙 · 岳麓山",112.946,28.180),
  guilin:place("桂林",110.282,25.274),
  guiyang:place("贵阳",106.707,26.573),
  anshun:place("安顺 · 华严洞一带",105.941,26.246),
  baxian:place("巴县飞仙岩一带 · 今重庆巴南",106.560,29.383),
  yichang:place("宜昌",111.283,30.694),
  chongqing:place("重庆 · 转运仓库",106.550,29.553),
  yibin:place("宜宾",104.624,28.770),
  angu:place("乐山安谷 · 寺祠库房一带",103.721,29.486),
  xian:place("西安",108.942,34.266),
  baoji:place("宝鸡",107.146,34.376),
  hanzhong:place("汉中",107.027,33.073),
  chengdu:place("成都",104.066,30.661),
  emei:place("峨眉县 · 今峨眉山市",103.484,29.600),
  yangtzeMouth:place("长江口外",122.333,31.091),
  eastSea:place("东海 · 海运方向",122.576,27.991),
  keelung:place("基隆港",121.744,25.137),
  yangmei:place("杨梅 · 临时仓库",121.146,24.915),
  taichung:place("台中糖厂仓库一带",120.700,24.143),
  beikou:place("雾峰北沟 · 库房一带",120.721,24.066),
  taipei:place("台北外双溪 · 台北故宫博物院",121.549,25.102),
}};

const dp = guide("palace","北平故宫","1925年故宫博物院开院。日本侵占东北、华北危急后，理事会筹划拣选部分藏品装箱，仍有大量藏品留平。",papers);
const qm = guide("qianmen","前门西站","故宫史料馆记第一批由宫门运至前门火车西站。地图只标车站旧址一带。",overview);
const sh = guide("shanghai","上海暂存地","文物分批运至上海，在天主堂街及四川路库房存放，工作人员在沪重新点收。",papers);
const nj = guide("nanjing","南京朝天宫","1936年保存库建成，上海箱件分批运到南京。抗战胜利以后，转存西南的文物也回到这里。",papers);
const cs = guide("changsha","长沙岳麓山","南路80箱先存于湖南大学图书馆，后经桂林、贵阳向安顺转运。",westRoutes);
const as = guide("anshun","安顺华严洞一带","南路藏品曾存于此。庄灵回忆，庄严一家住县城，办事处在文庙，库房在县城南面。",anshun);
const bx = guide("baxian","巴县飞仙岩","1944年末南路文物迁存此处，今重庆巴南。图点取遗址附近。",chongqing);
const cq = guide("chongqing","重庆","中路文物入川曾暂存于此。抗战胜利后，四川三处藏品又先到这里集中，再运南京。",eastReturn);
const ag = guide("angu","乐山安谷","故宫职员与安谷乡民以寺庙和祠堂作仓库。图标指安谷乡库房群，具体各库位置见史料图。",anguStudy);
const em = guide("emei","峨眉","北路先存武庙、大佛寺等处；后来分散存入祠堂。那志良与工役的姓名可见办事处名册。",emeiRoster);
const kl = guide("keelung","基隆港","1948年底至1949年初三批箱件到达的港口。",taiwan);
const bk = guide("beikou","北沟","台中雾峰。1950年箱件集中到北沟库房，保存、清点，1965年运到台北外双溪。",beikou);
const tp = guide("taipei","台北外双溪","1965年，存放在北沟的文物转入新馆库房。",taiwan);

const ma = person("马衡","故宫博物院院长","安排清点存沪及留平藏品，在战时督办存藏与转运。");
const na = person("那志良","故宫博物院点查和保管职员","参加押运和清点，北路入川后任峨眉办事处主任，后来赴台湾继续从事文物保管。");
const zhuang = person("庄严","故宫职员，又名庄尚严","随南路保管文物，曾与家人居安顺。1948年又参加第一批运台文物的押运。");
const zhu = person("朱学侃","参与中路押运的故宫职工","从重庆向乐山转运期间查看舱位，意外坠落、受伤去世。");
const liu = person("刘钊","战时安谷乡长","协助调配搬运人手、修理和腾清寺祠，战后就库房交接致函故宫乐山办事处。");
const dou = person("窦洪海","安谷当地的木工","参与修库、修箱及搬抬。故宫院刊登载了他的晚年口述。");
const yi = person("易泰安","安谷勤杂工","帮助翻晒和搬箱，在数处祠堂照看箱件。安谷文物撤走时跟到了重庆。");
const movers = person("张有贵、王永利、王振楷、牛仁堂","峨眉办事处的工役","他们的名字见1944年公粮名册。魏奕雄、陈黎清记工役搬箱、担水并维护库房。");
const rows = [
  {name:"第一批",event:"320箱 · 庄严等押运"},
  {name:"第二批",event:"1680箱 · 那志良等押运"},
  {name:"第三批",event:"972箱 · 亦到基隆"},
];

const north = [111.4,30.8,127.5,44.3];
const toShanghai = [110.0,29.1,123.4,41.2];
const delta = [117.32,30.83,122.27,33.22];
const southLine = [103.65,23.72,121.08,33.80];
const middleLine = [102.16,26.65,121.03,34.0];
const northLine = [101.37,28.23,120.86,36.30];
const temples = [102.84,28.82,105.06,30.54];
const strait = [115.85,22.56,124.14,33.19];
const island = [119.55,23.23,122.26,25.60];
const rail = (path,direction,timing,extra={}) =>
  route(path,"planned",direction,timing,{traveler:"rail",...extra});
const ship = (path,direction,timing,extra={}) =>
  route(path,"pan-huai",direction,timing,{water:true,traveler:"boat",...extra});
const move = (path,tone,direction,timing,extra={}) =>
  route(path,tone,direction,timing,{traveler:"cargo",...extra});
const chain = (place,rows,active,timing)=>({type:"person-chain",place,rows,active,...timing});
const lowerRiver = ["wuhuRiver","anqingRiver","jiujiangRiver"];

function frame({phase="action",map="wartime-control",segment=0,caption="1936年例底图 · 迁运时间见本幕",
  heading,when,area,lead,spoken,bounds,view,mapPlaces,eraLabel="民国 · 抗战前后",...visual}) {
  return {
    phase,scene,map,segment,heading,orientation:{when,area,eraLabel},spoken,caption,
    mapGuide:{opening:lead,places:mapPlaces},regionalCamera:{id:palaceRelicsId,bounds,start:view},
    showStoryMarkers:false,roomForEraRail:true,shortSubtitles:true,cueWithinLine:true,speechPacing:"continuous",inlinePlayback:true,
    narration:spoken.filter(line=>line.kind!=="quote").map(line=>line.text).join(""),
    time:spoken.reduce((ms,line)=>ms+line.text.length*250+450,1250),...visual,
  };
}

export function palaceRelicsEpisode(quote) {
  return [
    frame({
      phase:"opening",heading:"北平为什么开始给文物装箱？",
      when:"1925—1933年 · 开院、华北告急",area:"北平 · 山海关 · 沈阳",
      bounds:north,view:[118.58,40.04,1.04],caption:"1936年例 · 先看九一八后东北格局",
      lead:"回到北平故宫。再往东北看沈阳，看山海关怎样把战事带到华北近旁。",
      mapPlaces:[dp,qm],
      spoken:[
        words("回到北京的城里。到了一九三三年，这座城已叫北平，故宫博物院也已开院。此时有一批文物要从城里上火车，往南走。","context"),
        words("一九三一年九一八事变后，日军占领东北多地。一九三三年，日军又攻占山海关，华北告急。故宫理事会此前已在准备装箱，准备选一部分藏品往南搬，留一部分由人继续看守。"),
        words("有人担心路上损坏、也有人反对搬走。后来在二月，首批箱件还是在夜里出了宫门。"),
      ],
      actions:[
        label(["palace","shenyang","shanhaiguan"]),
        focus("palace","palace-opens-publicly","house","1925年 · 故宫博物院开院","清宫旧藏进入公共博物馆",at("故宫博物院也已开院",11200),"civilian"),
        steer("从北平往东北看沈阳，年例色块给出九一八事变后的格局。",[122.2,41.1,1.09],at("九一八事变后",18800)),
        focus("shenyang","northeast-occupied-after-1931","fort","1931年 · 九一八事变","日军随后占领东北多地",at("九一八事变后",18800),"army"),
        focus("shanhaiguan","shanhaiguan-threatens-beiping","pass","1933年 · 日军攻占山海关","华北告急，故宫此前已准备装箱",at("日军又攻占山海关",24900),"army"),
        steer("从山海关回到北平，第一批走，另有文物留在城里。",[117.05,39.59,1.34],at("准备选一部分藏品往南搬",32600)),
        focus("palace","selected-items-packed","chest","北平 · 择要南迁、留藏留守","有藏品装箱，也有藏品在北平继续保管",at("准备选一部分藏品往南搬",32600),"civilian"),
      ],
      people:[ma],sources:[papers,siteHistory,packing,localDebate],
    }),
    frame({
      heading:"出了宫门换车，过了长江还要重新点收",
      when:"1933年2—5月 · 北平南迁上海",area:"前门西站 · 郑州 · 徐州 · 浦口 · 上海",
      bounds:toShanghai,view:[115.3,35.35,1.05],caption:"虚线取主要转运点 · 来沪箱包按故宫口径",
      lead:"先认北平的出发点，跟首批列车南下，到浦口看它怎样接上长江以南的运输。",
      mapPlaces:[dp,qm,sh],
      spoken:[
        words("搬的是古物、古书和档案。装箱时要记箱号，把里面装的东西一件件记下来。二月初，箱子由故宫运到前门西站，首批二千一百一十八箱，由吴瀛等人护送。"),
        words("列车从北平向南，经郑州转向东面的徐州，再往南到长江北岸的浦口。《申报》当时报道，列车到了浦口，站内外有人警戒。从浦口换船，文物分批到了上海，首批中一部分文献曾先在南京暂放。"),
        words("二月至五月分五批。故宫博物院的档案研究记下一万三千四百二十七箱、另六十四包。古物陈列所、颐和园等单位同时有藏品南运，合计另有口径。"),
      ],
      actions:[
        label(["palace","qianmen","zhengzhou","xuzhou","pukou","shanghai"]),
        focus("palace","number-writing-at-beiping","chest","装箱 · 给箱件登记编号","以后装卸、验收都能照着清册查",at("装箱时要记箱号",5100),"civilian"),
        focus("qianmen","first-crates-at-qianmen","rail","首批 2118 箱 · 前门西站","吴瀛等负责押运",at("运到前门西站",12700),"civilian"),
        rail(["qianmen","zhengzhou","xuzhou","pukou"],"平汉、陇海、津浦线 → 浦口",at("列车从北平向南",21300),
          {travelMs:8500,...until("从浦口换船",36700)}),
        steer("列车换了线路。经郑州、徐州继续向南，过江前先到浦口。",[116.82,34.63,1.13],at("经郑州转向东面的徐州",24800)),
        focus("pukou","pukou-newspaper-arrival","rail","浦口 · 报道记录首批抵站","军警在站内外警戒，等待接续装运",at("列车到了浦口",32400)),
        ship(["pukou","zhenjiangRiver","wuxiRiver","shanghai"],"浦口换江轮 → 上海暂存",at("从浦口换船",36700),
          {travelMs:5900}),
        focus("shanghai","1933-shanghai-crate-count","chest","故宫共五批 · 13427 箱另 64 包","按故宫博物院档案研究，同行机构另计",at("一万三千四百二十七箱",48700),"civilian"),
      ],
      people:[person("吴瀛","故宫文物首批押运负责人之一","随首批箱件由北平至浦口；《申报》列有负责押运与沿路护卫的人。"),na],
      sources:[firstTrain,papers,packing,south],
    }),
    frame({
      heading:"上海点收以后，箱子又到了南京朝天宫",
      when:"1933—1937年 · 存沪、点查、南京入库",area:"上海 · 南京",
      bounds:delta,view:[120.2,31.77,1.03],caption:"南京保存库1936年落成 · 战事另标日期",
      lead:"沿长江下游对照上海的两处暂存库和南京的朝天宫。看一件文物从临时存放到登记入库。",
      mapPlaces:[sh,nj],
      spoken:[
        words("上海先借库房放箱。继任院长马衡安排重新点查存沪也点查留平的藏品。箱里是什么，拆开核对，再写进清册，下一次凭这个交接。"),
        words("马衡一九三四年的报告谈到，保管比把箱子运抵更难。"),
        ...(quote?[words(quote.text,"quote")]:[]),
        words("一九三六年，南京朝天宫保存库建成。存沪箱件又分批搬到南京。才整理安顿下来，第二年七七事变爆发，战事扩大，存南京的箱子又要走。"),
      ],
      actions:[
        label(["nanjing","shanghai"]),
        focus("shanghai","shanghai-receipt-register","book","上海暂存 · 开箱点查、登记清册","马衡安排存沪、留平两处重新点查",at("重新点查存沪",8900),"civilian"),
        ...(quote?[{type:"float",voice:true,...at(quote.text,21900)}]:[]),
        rail(["shanghai","nanjing"],"上海 → 南京 · 分批移入保存库",at("存沪箱件又分批搬到南京",33700),{travelMs:6000}),
        focus("nanjing","chaotian-palace-depot","house","1936年 · 南京朝天宫保存库","暂存在上海的箱件迁入南京",at("南京朝天宫保存库建成",29500),"civilian"),
        focus("nanjing","nanjing-depot-needs-evacuation","chest","1937年 · 保存库需要再次疏散","七七事变后战事扩大",at("第二年七七事变爆发",42400),"army"),
      ],
      people:[ma],sources:[papers,report,overview,siteHistory],
    }),
    frame({
      next_map:"wartime-control",nextSegment:1,cutCue:"一九四四年",cutAfter:42300,
      heading:"南路先走：八十箱经长沙、桂林到安顺",
      when:"1937—1944年 · 南路西迁",area:"南京 · 长沙 · 桂林 · 贵阳 · 安顺 · 巴县",
      bounds:southLine,view:[113.38,28.68,1.05],caption:"南路 · 1936年例至1944年例",
      lead:"南路先上江轮，汉口换火车，再经桂林、贵阳去安顺，最后向北到巴县。",
      mapPlaces:[nj,cs,as,bx],
      spoken:[
        words("一九三七年夏，故宫决定分南、中、北三路向西迁。先走的是南路，八十箱。它们从南京乘江轮到汉口，换火车到长沙，放进岳麓山的湖南大学图书馆。"),
        words("长沙也有空袭。箱件再经桂林、贵阳，最后放入安顺的华严洞。故宫职员庄严和家人在安顺住过，办事处设在文庙，文物则存于城南的洞中。"),
        words("一九四四年，战火逼近贵州。借到汽车之后，这批箱件从安顺向北运，转存四川巴县飞仙岩。"),
      ],
      actions:[
        label(["nanjing","hankou","changsha","guilin","guiyang","anshun","baxian"]),
        ship(["nanjing",...lowerRiver,"hankou"],"南路 · 南京溯长江至汉口",at("从南京乘江轮到汉口",9700),{travelMs:4500}),
        rail(["hankou","changsha"],"南路 · 汉口换乘铁路往长沙",at("换火车到长沙",13000),{travelMs:3600}),
        focus("changsha","changsha-university-storage","house","长沙 · 湖南大学图书馆","南路80箱曾暂寄岳麓山",at("湖南大学图书馆",17700),"civilian"),
        move(["changsha","guilin","guiyang","anshun"],"envoy","南路 · 桂林、贵阳 → 安顺",at("再经桂林、贵阳",23100),{travelMs:6700}),
        steer("沿西南山地转向安顺，图上分开安顺洞库与最后的巴县库房。",[108.79,26.89,1.23],at("再经桂林、贵阳",23100)),
        focus("anshun","zhuang-at-anshun","house","安顺 · 庄严等人看护箱件","办事处设在文庙，文物放在城南华严洞",at("庄严和家人在安顺住过",31400),"civilian"),
        move(["anshun","guiyang","baxian"],"envoy","1944年 · 安顺向北转存巴县",at("从安顺向北运",47600),{travelMs:4950}),
        focus("baxian","baxian-feixianyan","house","巴县飞仙岩 · 南路最后一处战时库房","今重庆巴南一带",at("转存四川巴县飞仙岩",50800),"civilian"),
      ],
      people:[zhuang],sources:[west,westRoutes,anshun,chongqing],
    }),
    frame({
      heading:"中路走长江，重庆之后还要搬到乐山",
      when:"1937—1939年 · 中路西迁",area:"南京 · 汉口 · 宜昌 · 重庆 · 宜宾 · 乐山安谷",
      bounds:middleLine,view:[112.60,30.47,1.01],caption:"三路并行 · 本幕为中路 · 事故地点不单独定位",
      lead:"从南京往长江上游看换船点。到了重庆，继续沿水路到宜宾、乐山安谷。",
      mapPlaces:[nj,cq,ag],
      spoken:[
        words("再把时间拨回一九三七年。中路有九千三百三十一箱，由南京乘船逆江到汉口。战事逼近，又运到宜昌，换小船越过峡江，送到重庆。"),
        words("重庆频遭空袭，箱子还要搬。故宫职员朱学侃在由重庆转往乐山的过程中查看船舱，失足坠落，受伤后去世。馆方记他三十二岁。"),
        words("箱件经宜宾转到乐山安谷，文物分开存进古佛寺和祠堂。以后有人接管入库、清点和看守。"),
      ],
      actions:[
        label(["nanjing","hankou","yichang","chongqing","yibin","angu"]),
        ship(["nanjing",...lowerRiver,"hankou","yichang"],"中路 · 沿长江向上游到宜昌",at("由南京乘船逆江到汉口",11100),{travelMs:5700}),
        ship(["yichang","wanguiRiver","chongqing"],"中路 · 宜昌换小船到重庆",at("换小船越过峡江",18300),{travelMs:4350}),
        steer("把图推向长江上游，先看重庆，再看宜宾和乐山。",[106.78,29.93,1.27],at("换小船越过峡江",18300)),
        focus("chongqing","chongqing-temporary-depot","house","重庆 · 临时存放","为避空袭，川内再次疏散",at("重庆频遭空袭",23000),"civilian"),
        focus("chongqing","zhu-xuekan-on-the-transfer","person","朱学侃 · 中路押运职工","转运过程中坠落殉职，图点只标重庆中转",at("故宫职员朱学侃",26900),"civilian"),
        ship(["chongqing","yibin","angu"],"中路 · 重庆 → 宜宾 → 安谷",at("箱件经宜宾转到乐山安谷",41700),{travelMs:5900}),
        focus("angu","angu-storage-middle-line","house","安谷 · 寺庙与祠堂分库存放","古佛寺和当地祠堂改作临时库房",at("古佛寺和祠堂",46000),"civilian"),
      ],
      people:[zhu,liu],sources:[papers,west,overview,chongqing,anguStudy],
    }),
    frame({
      heading:"北路换汽车过秦岭，石鼓也跟着入川",
      when:"1937—1939年 · 北路西迁",area:"南京 · 徐州 · 郑州 · 宝鸡 · 汉中 · 成都 · 峨眉",
      bounds:northLine,view:[111.21,32.76,1.04],caption:"三路并行 · 本幕为北路",
      lead:"先沿铁路向西，再从宝鸡改走陆路穿秦岭。石鼓照片拍摄于回到北京以后。",
      mapPlaces:[nj,em,guide("baoji","宝鸡","北路先到宝鸡，以汽车经山路转运至汉中。石鼓早年在这一带发现。",drums)],
      mapLayout:"archive-letter",
      spoken:[
        words("北路七千二百八十七箱。先从南京过长江，到了徐州转陇海铁路，向西经郑州、西安到宝鸡。"),
        words("宝鸡这一带也是石鼓发现的地方。曾存在北平国子监的石鼓已经装箱同行。从宝鸡再换汽车，过秦岭，到汉中，然后经成都转到峨眉。"),
        words("那志良带人押运这一段。箱件到峨眉后，他担任当地办事处主任，原先把文物放在大佛寺和武庙等处，后来还要换库房。"),
      ],
      actions:[
        label(["nanjing","xuzhou","zhengzhou","xian","baoji","hanzhong","chengdu","emei"]),
        rail(["nanjing","pukou","xuzhou","zhengzhou","xian","baoji"],"北路 · 徐州转陇海铁路 → 宝鸡",at("到了徐州转陇海铁路",7600),{travelMs:6800}),
        focus("baoji","baoji-identified-stone-drums","stele","宝鸡 · 石鼓随北路文物到此","出土地在这一带，照片拍于北京故宫",at("曾存在北平国子监的石鼓",17600),"civilian"),
        move(["baoji","hanzhong","chengdu","emei"],"planned","北路 · 宝鸡换汽车，经汉中入川",at("再换汽车",24100),{travelMs:6400}),
        steer("离开铁路沿线，顺着秦岭以南的汉中继续往四川。",[105.78,31.36,1.21],at("过秦岭，到汉中",26500)),
        focus("emei","na-manages-emei","person","峨眉 · 那志良继续管库","大佛寺、武庙等处先后存放箱件",at("他担任当地办事处主任",37400),"civilian"),
      ],
      people:[na],sources:[papers,west,drums,emeiRoster],
    }),
    frame({
      heading:"箱子入库之后，还有修瓦、搬箱、挑水的人",
      when:"1939—1946年 · 安谷和峨眉留守",area:"乐山安谷 · 峨眉",
      bounds:temples,view:[103.65,29.55,1.06],caption:"库房群按所在村镇定位",
      lead:"两处地方分开看。安谷在乐山城南，峨眉在西北，留下的资料能认出手艺人和工役。",
      mapPlaces:[ag,em],
      spoken:[
        words("瓦漏了，一下雨就得查，木箱坏了得修，放箱的木架也得做。乐山安谷乡长刘钊帮忙腾库和找人。木工窦洪海修箱、加固库房，也帮忙抬箱出去晾晒。"),
        words("勤杂工易泰安在几处祠堂照看箱件。安谷的箱子战后撤走时，他跟着一路到了重庆。故宫办事处留下的名字里，也有当地人。"),
        words("峨眉的名册还写着堆工张有贵和几个工役。这些人搬文物箱、打扫库房，还到河里挑水。库房能用那么多年，靠的是这些一天一天做完的活。"),
      ],
      actions:[
        label(["angu","emei"]),
        focus("angu","angu-liu-makes-space","house","安谷乡 · 刘钊组织人手腾库","当地寺祠接收不同批次的箱件",at("安谷乡长刘钊",10000),"civilian"),
        focus("angu","angu-dou-repairs-wood","hammer","窦洪海 · 安谷木工","修箱、加固梁柱、帮忙抬箱",at("木工窦洪海",15000),"civilian"),
        focus("angu","angu-yi-looks-after-crates","chest","易泰安 · 在祠堂照看箱件","战后随文物撤到重庆",at("勤杂工易泰安",22200),"civilian"),
        steer("从安谷向西北看到峨眉，换看一张办事处的公粮名册。",[103.46,29.61,1.19],at("峨眉的名册还写着",35200)),
        focus("emei","emei-warehouse-staff","book","公粮名册 · 张有贵等工役","搬箱、维持库房清洁、取水",at("堆工张有贵",37900),"civilian"),
      ],
      people:[liu,dou,yi,movers],sources:[anguWorkers,anguStudy,emeiRoster,eastReturn],
    }),
    frame({
      map:"postwar-surrender",segment:1,heading:"停战以后，三处库房集中重庆再回南京",
      when:"1945—1947年 · 归集重庆、东归南京",area:"巴县 · 峨眉 · 安谷 · 重庆 · 南京",
      bounds:middleLine,view:[110.2,30.25,1.02],caption:"1945年受降分镜 · 东归线标1946—1947年",
      lead:"先同时辨认巴县、峨眉、安谷，再看它们都交到重庆，由那里继续向东。",
      mapPlaces:[bx,ag,em,cq,nj],
      spoken:[
        words("一九四五年，日本投降。次年起，巴县、峨眉、安谷的箱件陆续先集中到重庆。三路的箱号和册子还要重新对一遍。"),
        words("一九四七年，文物再分批向东运回南京。大部分走水运。石鼓和少数重箱另走公路到南昌，再接水路到南京。战时借用的库房，则要一处处交还给当地。","resolution"),
      ],
      actions:[
        label(["baxian","emei","angu","chongqing","nanjing"]),
        move(["baxian","chongqing"],"envoy","巴县 → 重庆",at("巴县、峨眉、安谷的箱件",7500),{travelMs:3500}),
        move(["emei","chongqing"],"planned","峨眉 → 重庆",at("峨眉、安谷的箱件",8350),{travelMs:4400}),
        move(["angu","chongqing"],"survivors","安谷 → 重庆",at("安谷的箱件",9000),{travelMs:5100}),
        focus("chongqing","three-warehouses-regroup","chest","三处库房 · 先集中重庆","1946年至1947年初陆续收拢",at("先集中到重庆",11100),"civilian"),
        ship(["chongqing","wanguiRiver","yichang","hankou",...[...lowerRiver].reverse(),"nanjing"],"沿长江东归 → 南京",at("再分批向东运回南京",23200),{travelMs:6300}),
        steer("由重庆顺着长江往东，回到南京朝天宫。",[115.8,31.42,1.12],at("再分批向东运回南京",23200)),
        focus("nanjing","1947-chaotian-receives-crates","house","1947年 · 文物东归南京","重庆集中之后多数经水路运回",at("大部分走水运",26700),"civilian"),
        focus("nanchang","drums-routed-through-nanchang","chest","重箱 · 石鼓经南昌再换船","此处标转运地，公路经过未逐站绘制",at("另走公路到南昌",32100),"civilian"),
        focus("angu","angu-warehouses-returned","house","安谷 · 乡长来函确认交还库房","迁走箱件后，将借用的寺祠交回",at("一处处交还给当地",43100),"civilian"),
      ],
      people:[liu,yi],sources:[papers,eastReturn,drums,overview],
    }),
    frame({
      map:"civil-war-advance",segment:0,heading:"南京再次分箱，一部分渡海到基隆",
      when:"1948年12月—1949年2月 · 三批运台",area:"南京 · 基隆 · 杨梅与台中",
      bounds:strait,view:[119.27,28.28,1.04],caption:"三批箱数只计故宫博物院藏品 · 海路取大致进向",
      lead:"南京到基隆用海上虚线。到港之后的一段，用小箱标出临时存放地。",
      mapPlaces:[nj,kl,bk],eraLabel:"民国 · 战后",
      spoken:[
        words("一九四八年底，国共内战逼近南京。南京方面挑出一部分文物，分三批由海路运往台湾。就故宫博物院本身的箱件而言，三批合计二千九百七十二箱。同行别家机构的文物另计。"),
        words("第一批三百二十箱，庄严等押运，到基隆后先寄放杨梅。第二批一千六百八十箱，那志良随行。第三批九百七十二箱，也到了基隆。后两批先存台中糖厂。"),
      ],
      actions:[
        label(["nanjing","keelung"]),
        focus("nanjing","1948-part-of-collection-selected","chest","南京 · 挑出部分箱件","故宫藏品三批合计2972箱，同行机构另计",at("南京方面挑出一部分文物",7300),"civilian"),
        ship(["nanjing","zhenjiangRiver","wuxiRiver","yangtzeMouth","eastSea","keelung"],"南京出长江口 → 基隆港",at("分三批由海路运往台湾",10000),{travelMs:7800}),
        clear(at("第一批三百二十箱",25100)),
        chain("keelung",rows,0,at("第一批三百二十箱",25100)),
        move(["keelung","yangmei"],"envoy","第一批 · 基隆转运杨梅",at("到基隆后先寄放杨梅",30200),{travelMs:3550}),
        chain("keelung",rows,1,at("第二批一千六百八十箱",33700)),
        chain("keelung",rows,2,at("第三批九百七十二箱",39700)),
        move(["keelung","taichung"],"envoy","第二、三批 · 基隆 → 台中糖厂",at("后两批先存台中糖厂",45000),{travelMs:4000}),
      ],
      people:[na,zhuang],sources:[papers,taiwan,beikou],
    }),
    frame({
      phase:"aftermath",map:"today",heading:"北返、留存与台北入藏，这批文物后来在哪里？",
      when:"1950年代至今 · 北返北京、留在南京、台北入藏",area:"北京 · 南京 · 台中北沟 · 台北外双溪",
      bounds:[110.0,21.2,124.6,41.5],view:[117.2,31.79,1.03],
      caption:"用今日地图找旧址与馆藏 · 各处按不同年代标示",
      lead:"从南京往北看北京，再到北沟和台北。地图按实际去向分别点亮三个现今馆藏地。",
      mapPlaces:[dp,nj,bk,tp],eraLabel:"今日寻迹",
      spoken:[
        words("留在南京的文物，后来在一九五零年、一九五三年和一九五八年分批运回北京。也有一部分继续留在南京。北返文书仍用早先的箱号给货物分类。","memory"),
        words("运到台湾的文物，一九五零年集中进台中雾峰的北沟库房，重新点查。到一九六五年，再运进台北外双溪的新馆。那志良在台湾继续做保管工作，后来把当年的经过写进书。"),
        words("今天，旧库房、清册和名册还能对着看。沿着一只箱子的路，也能找到当时替它写箱号、修箱子、在下一站等着接手的人。把时间拨回一九三三年。北平的文物开始南运，城的西北边，另一批人在张家口集结。"),
      ],
      actions:[
        label(["palace","nanjing","beikou","taipei"]),
        rail(["nanjing","xuzhou","palace"],"1950、1953、1958年 · 南京北返北京",at("分批运回北京",10800),
          {travelMs:5400,...until("运到台湾的文物",23500)}),
        focus("palace","crates-return-to-beijing","chest","北京故宫 · 1950年代分批北返","1950年、1953年、1958年",at("分批运回北京",10800),"civilian"),
        focus("nanjing","boxes-remain-nanjing","house","南京 · 另有箱件继续留存","档案保存早先箱号和分类",at("一部分继续留在南京",15300),"civilian"),
        steer("从南京、北京移向台湾，先认台中雾峰，再看台北外双溪。",[120.87,25.53,2.83],at("运到台湾的文物",23500)),
        focus("beikou","beigou-cataloguing","book","1950年 · 北沟集中保存、点查","台中雾峰乡的库房一带",at("北沟库房",27300),"civilian"),
        move(["beikou","taipei"],"envoy","1965年 · 北沟到台北外双溪",at("再运进台北外双溪的新馆",34400),{travelMs:4200}),
        focus("taipei","national-palace-museum-new-site","house","1965年 · 台北外双溪新馆","那志良仍在台湾继续保管文物",at("那志良在台湾继续做保管工作",38500),"civilian"),
        steer("拉回大图。北京、南京和台湾分藏的去向都能找到。",[117.52,31.78,1.03],at("今天，旧库房",47000)),
      ],
      people:[na,ma,zhuang],sources:[northReturn,taiwan,beikou,naMemoir,memory],
      relatedStories:[{id:"emotion-exp-ji-hongchang",label:"下一篇 · 吉鸿昌与察哈尔抗日同盟军"},
        {id:"emotion-v3-xinan-lianda",label:"接续故事 · 西南联大的迁校路"}],
    }),
  ];
}
