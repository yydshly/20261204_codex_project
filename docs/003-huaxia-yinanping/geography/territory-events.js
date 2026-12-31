(() => {
  const source = (title, url) => ({title, url});
  const point = (coordinates, label, owner) => ({coordinates, label, ...(owner && {owner})});
  const change = (layer, event) => ({layer, changes:[{from:0, to:1, ...event}]});
  const museum = (part, title) => source("中国国家博物馆 · " + title, "https://www.chnmuseum.cn/portals/0/web/zt/gudai/detail" + part + ".html");
  const rivers = source("Natural Earth · 现代河流中心线，1:1000万", "https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/");
  const taipei = [121.52,25.04], magong = [119.57,23.57], nanjing = [118.80,32.05];
  const beijing = [116.39,39.91], kaifeng = [114.35,34.80], linan = [120.17,30.22], luoyang = [112.62,34.73];
  const wuwei = [102.64,37.93], zhangye = [100.45,38.93], jiuquan = [98.50,39.75], dunhuang = [94.66,40.14];
  const dasan = [106.94,34.25];

  // These are selected, simplified reaches of the modern Natural Earth river
  // centerlines used by basemap.js. Each reach retains its own endpoints.
  const lowerYangtze = [
    [118.04,31.23],[118.16,31.26],[118.31,31.31],[118.32,31.39],[118.32,31.47],
    [118.42,31.70],[118.53,31.88],[118.61,31.99],[118.79,32.19],[118.96,32.19],
    [119.13,32.23],[119.36,32.23],[119.53,32.23]
  ];
  const huai = [
    [113.72,32.42],[113.85,32.41],[113.90,32.28],[114,32.24],[114.13,32.45],
    [114.31,32.36],[114.36,32.29],[114.66,32.31],[114.66,32.29],[114.72,32.32],
    [114.93,32.27],[115.08,32.31],[115.11,32.37],[115.22,32.33],[115.43,32.43],
    [115.65,32.40],[115.69,32.49],[115.79,32.47],[115.88,32.57],[115.99,32.61],
    [116.17,32.43],[116.29,32.52],[116.44,32.44],[116.52,32.50]
  ];
  const amur = [
    [121.41,53.32],[122.32,53.50],[123.61,53.56],[124.87,53.11],[125.07,53.21],
    [125.62,53.06],[125.73,52.98],[125.65,52.88],[126.09,52.78],[125.99,52.59],
    [126.21,52.53],[126.44,52.28],[126.32,52.20],[126.56,52.13],[126.44,52],
    [126.91,51.39],[126.81,51.29],[126.97,51.32],[126.93,51.06],[127.29,50.75],
    [127.33,50.33],[127.59,50.21],[127.49,50.03],[127.54,49.79],[128.07,49.55],
    [128.67,49.61],[128.80,49.56],[128.76,49.47],[129.12,49.35],[129.48,49.42],
    [130.20,48.88],[130.67,48.87],[130.53,48.62],[130.76,48.49],[130.82,48.32],
    [130.68,48.06],[130.94,47.72],[132.52,47.71],[132.67,47.95],[133.09,48.11],
    [133.52,48.10],[133.72,48.24],[135.04,48.49]
  ];
  const ussuri = [
    [134.04,46.77],[134.07,46.98],[134.23,47.12],[134.15,47.26],[134.18,47.33],
    [134.31,47.42],[134.56,47.47],[134.77,47.71],[134.59,47.93],[134.57,48.04],
    [134.68,48.14],[134.70,48.25],[135.07,48.41],[135.04,48.49]
  ];
  const pass = (name, coordinates, label, chapters, citation) => ({name, coordinates, label, chapters, sources:[citation]});
  const yumenSource = source("联合国教科文组织 · 玉门关遗址位置", "https://whc.unesco.org/en/list/1442/maps/");
  const dasanSource = source("陕西省地方志 · 绍兴和议与大散关", "https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsz/szdylpdf/201404/P020240923616206405975.pdf#page=182");
  const shanhaiSource = source("河北省文化和旅游厅 · 山海关关城", "https://whly.hebei.gov.cn/c/2018-07-16/556514.html");
  window.TERRITORY_PASSES = [
    pass("函谷关",[110.92,34.63],"战国秦关，今河南灵宝",["qin-unification"],source("河南省档案馆 · 灵宝函谷关","https://www.hada.gov.cn/2022/06-29/154860.html")),
    pass("玉门关",[93.864,40.354],"汉代关塞遗址群，今敦煌西北",["han-hexi"],yumenSource),
    pass("剑门关",[105.52,32.21],"剑阁蜀道，四川盆地北缘",["three-kingdoms"],source("文化和旅游部 · 剑门关","https://sjfw.mct.gov.cn/site/dataservice/culdetails?curId=10&id=35055")),
    pass("大散关",dasan,"秦岭旧关，川陕通道",["three-kingdoms","song-jin"],dasanSource),
    pass("太行山",[113.66,36.54],"华北平原与山西高地之间的山脉",["five-dynasties-923","song-jin","yuan-unification","yuan-ming"],rivers),
    pass("燕山",[117.37,40.52],"燕京北缘山地，燕云地区的北部地形参照",["five-dynasties-923","song-jin","yuan-unification","yuan-ming","ming-qing"],rivers),
    pass("天山",[83.35,42.86],"唐代安西诸镇与清代天山南北治理的地形参照",["tang-west","qing-northwest"],source("联合国教科文组织 · 新疆天山自然遗产","https://whc.unesco.org/en/list/1414/")),
    pass("居庸关",[116.07,40.29],"北京西北通往塞外的山口",["yuan-unification","yuan-ming","ming-qing"],source("北京市文物局 · 元代两都间的居庸关","https://wwj.beijing.gov.cn/bjww/362760/362767/2021nwhhzrycr/wwbh/10998885/index.html")),
    pass("山海关",[119.76,40.01],"明代设关，连接华北与辽西",["yuan-ming","ming-qing"],shanhaiSource)
  ];

  const cededIslands = source("《马关条约》第二款 · 台湾及附属岛屿、澎湖列岛", "https://www.russiancenter.pku.edu.cn/yjcg/kywj/50110russiancenter257913.html");
  const receivedTaiwan = source("湖南省档案局 · 台湾省行政机关接收档案", "https://sdaj.hunan.gov.cn/sdaj/ggfw/kfda/qzjsn/201512/t20151228_2792058.html");
  const penghuCounty = source("澎湖县政府 · 澎湖地方沿革", "https://www.penghu.gov.tw/ch/home.jsp?id=10160");
  const hkBasicLaw = source("香港特别行政区基本法 · 序言", "https://www.basiclaw.gov.hk/sc/basiclaw/preamble.html");
  const macaoAgreement = source("澳门特别行政区公报 · 中葡联合声明", "https://bo.dsaj.gov.mo/bo/ii/2002/23/aviso34_cn.asp");
  const hkg = {shapeYear:"estuary",id:"HKG",label:"1997年7月1日香港回归"};
  const mac = {shapeYear:"estuary",id:"MAC",label:"1999年12月20日澳门回归"};

  window.TERRITORY_EVENTS = {
    "qin-unification":change("rain",{
      points:[point([114.47,36.60],"邯郸从赵都转入秦治","秦"),point([118.34,36.87],"临淄从齐都转入秦治","秦"),point([109.29,28.79],"里耶出土秦迁陵县档案","秦")],
      note:"邯郸、临淄见证秦兼并六国。里耶的县廷文书则能说明，秦在南方怎样登记户口、调发物资。",
      sources:[museum(4,"秦统一与郡县"),source("湖南省文物局 · 里耶秦简","https://wwj.hunan.gov.cn/wwj/c100310/c100313/202510/t20251031_33837727.html")]
    }),
    "han-hexi":change("rain",{
      lines:[{coordinates:[wuwei,zhangye,jiuquan,dunhuang],label:"河西四郡所在绿洲的连线（示意）"}],
      points:[point(wuwei,"武威一带"),point(zhangye,"张掖一带"),point(jiuquan,"酒泉一带"),point(dunhuang,"敦煌一带")],
      note:"斜纹分别标出河西拓展与南越归汉。汉廷在祁连山北麓陆续设四郡，前111年攻取南越后以番禺为南海郡治。连线示意河西走廊方向。",
      sources:[source("中央研究院 · 汉代河西四郡的建置与开拓","https://www11.ihp.sinica.edu.tw/storage/w2_file/4019ZaKWdZe.pdf"),source("敦煌研究院 · 敦煌郡与汉代西行门户","https://www.dha.ac.cn/info/1266/2719.htm")]
    }),
    "three-kingdoms":change("rivers",{
      points:[point(luoyang,"洛阳，曹魏都城","魏"),point([104.07,30.66],"成都，蜀汉都城","蜀汉"),point(nanjing,"建业，孙吴都城","吴")],
      moves:[{from:[114.89,30.39],to:nanjing,label:"229年孙吴自武昌迁都建业"}],
      note:"洛阳、成都、建业成为三处朝廷驻地。孙吴将都城从武昌（今鄂州）迁至下游的建业，两地由长江相通。",
      sources:[source("南京市人民政府 · 孙吴从武昌迁都建业","https://www.nanjing.gov.cn/zjnj/lsyg/202609/t20260930_5920372.html"),source("《三国志》卷四十七 · 吴主传","https://zh.wikisource.org/wiki/三國志/卷47")]
    }),
    "sui-reunion":{layer:"rivers",changes:[
      {from:0,to:1,points:[point([114.62,36.33],"577年北齐都城邺归北周","北周")],
        note:"577年北齐旧境并入北周，陈仍据长江以南。"},
      {from:2,to:3,lines:[{coordinates:lowerYangtze,label:"建康、江都之间的长江河段（今河道参考）"}],
        points:[point(nanjing,"589年陈都建康归隋","隋"),point([119.43,32.40],"江都，位于长江北岸","隋")],
        note:"589年建康易手，长江下游两岸归于同一朝廷。河线帮助定位旧陈都与江北，六世纪的岸线和渡口位置另考。",
        sources:[museum(6,"隋朝的统一"),rivers]}
    ]},
    "tang-west":change("passes",{
      points:[point([89.53,42.85],"高昌，640年后置西州","唐"),point([82.95,41.72],"龟兹，安西都护府驻地","唐")],
      note:"高昌进入唐的州县体系，天山以南的龟兹则是安西驻军重镇。标出两座绿洲，便于比较不同的治理方式。",
      sources:[source("荣新江、文欣 · 唐朝边境与西域经营","https://ccj.pku.edu.cn/article/info?id=271011320")]
    }),
    "five-dynasties-923":change("rivers",{
      points:[point([116.23,36.02],"闰四月，郓州转归后唐","后唐"),point(kaifeng,"十月，后梁都城大梁易手","后唐"),point(luoyang,"后唐随后定都洛阳","后唐")],
      moves:[{from:[115.22,36.36],to:luoyang,label:"后唐从魏州称帝到洛阳定都"}],
      note:"箭头连接李存勖称帝与后来定都的两地。郓州、大梁先后易手的月份据《资治通鉴》，均为旧历。",
      sources:[source("《资治通鉴》卷二七二 · 后唐同光元年","https://zh.wikisource.org/zh-hans/資治通鑑/卷272")]
    }),
    "song-jin":change("rivers",{
      lines:[{coordinates:huai,label:"淮水分界的地理参照（今淮河局部）"}],
      points:[point(dasan,"大散关，西部界点")],
      moves:[{from:kaifeng,to:linan,label:"宋朝政治中心南移，汴京至临安"}],
      note:"和议以淮水中流为东部界线，西部涉及大散关。河线节选今淮河，两处之间仍有陆界。宋廷曾辗转多地，箭头只连接前后政治中心。",
      sources:[source("《宋史纪事本末》卷七十二 · 议和与分画疆界","https://www.shidianguji.com/zh/book/JINANLIB00259/chapter/1lwys3t4ritda"),dasanSource,rivers]
    }),
    "yuan-unification":{layer:"rain",changes:[
      {from:0,to:1,points:[{...point([100.16,25.69],"1253年蒙古军攻入大理都城"),detailOnly:true}],
        note:"蒙古先后灭西夏、金，攻取大理，忽必烈建元时南宋仍在。",
        sources:[museum(7,"宋辽夏金元的疆域变迁"),source("全国哲学社会科学工作办公室 · 蒙古军攻取大理城","https://www.nopss.gov.cn/n/2015/0623/c355637-27195425.html")]},
      {from:1,to:2,points:[
        {...point([112.15,32.01],"1273年襄阳陷落，元军打开通往长江的通道","元"),shortLabel:"1273 襄阳"},
        {...point(linan,"1276年南宋朝廷在临安降元","元"),shortLabel:"1276 临安"},
        {...point([113.12,22.27],"1279年崖山战后南宋灭亡","元"),shortLabel:"1279 崖山"}],
        note:"绿色斜纹取两张年图重叠的南宋旧境。襄阳、临安与崖山标出南宋失地的先后。",
        sources:[source("故宫博物院 · 《元史》本纪","https://www.dpm.org.cn/ancient/nation/159665.html")]}
    ]},
    "yuan-ming":change("rain",{
      points:[point(nanjing,"1368年朱元璋在应天建明","明"),point(beijing,"1368年明军进入元大都","明")],
      moves:[{from:beijing,to:[116.18,42.36],label:"1368年元廷从大都北撤至上都"},{from:nanjing,to:beijing,label:"1420年诏定迁都，次年由南京迁北京"}],
      note:"元廷北撤时，新立的明朝以南京为都。1420年北京宫殿落成，次年明朝正式迁都，北行的两支箭头各属不同朝廷。",
      sources:[museum(8,"明初建国与迁都"),source("首都博物馆 · 从南京到北京","https://capitalmuseum.org.cn/exhibition/5fa1658c7a394b6ab12aa0ca3a92f636")]
    }),
    "ming-qing":change("passes",{
      moves:[{from:[123.45,41.80],to:beijing,label:"1644年清廷从盛京迁都北京"}],
      points:[point([119.76,40.01],"山海关，辽西通向华北的关口"),point([120.20,22.99],"1684年清设台湾府，府治在今台南","清")],
      note:"清廷入北京后，各地仍相继易手。台湾府设于1684年，与清廷迁都相隔四十年。",
      sources:[shanhaiSource,source("辽宁省文化和旅游厅 · 1644年清廷迁都与沈阳故宫","https://whly.ln.gov.cn/whly/wlzt/lnww/zdwwbhdw/22CDEEBC4BD44E5D8B262F5E5FCD3FF6/index.shtml"),source("中央研究院台湾史研究所 · 清代台湾行政区划","https://thcts.sinica.edu.tw/themes/rc03-1.php")]
    }),
    "qing-northwest":change("passes",{
      points:[point([80.75,44.00],"伊犁惠远城一带，伊犁将军驻地","清"),point([75.99,39.47],"喀什噶尔，天山以南的绿洲驻地","清")],
      note:"从天山以北的伊犁河谷，到天山以南的喀什绿洲，清廷以将军驻地、驻防与地方官员维系新纳入的区域。",
      sources:[source("孔乾鹏 · 清朝为何选择伊犁为治理中心","https://iqh.ruc.edu.cn/old/qdbjmzyj/bj_ztyj/xbbj/e4e7d6283ec349a4b8fbb909690bfb77.htm"),source("故宫博物院 ·《平定准噶尔方略》","https://www.dpm.org.cn/ancient/hall/163984.html")]
    }),
    "amur-frontier":change(null,{
      lines:[{coordinates:amur,label:"黑龙江至乌苏里江口（今河道参考）"},{coordinates:ussuri,label:"乌苏里江下游局部（今河道参考）"}],
      points:[point([127.49,49.978],"瑷珲，1858年订约地"),{...point([132.40,45.02],"兴凯湖，1860年条约界标"),mobileDetailOnly:true}],
      note:"1858、1860年两约分别涉及黑龙江、乌苏里江及以东地区。高亮节选两江汇合前的现代河道，兴凯湖以南另循山岭等地标定界，江中岛屿须查专门界图。",
      sources:[source("故宫博物院 · 《中俄瑷珲条约》","https://www.dpm.org.cn/lemmas/241746.html"),source("北京大学 · 《中俄北京条约》第一条","https://www.russiancenter.pku.edu.cn/yjcg/kywj/50110russiancenter257940.html"),rivers]
    }),
    "taiwan-penghu":{layer:null,changes:[
      {from:0,to:1,points:[point(taipei,"1895年台湾割让日本","日本"),point(magong,"1895年澎湖列岛一并割让","日本")],note:"《马关条约》第二款分别列出台湾及附属岛屿、澎湖列岛。马公点位用于在海峡内找到澎湖。",sources:[cededIslands,penghuCounty]},
      {from:1,to:2,points:[point(taipei,"1945年台北受降，国民政府接收台湾","国民政府"),point(magong,"1945年澎湖改设县，次年县政府成立","国民政府")],note:"1945年两地结束日本殖民统治。标记分别对应台北受降与澎湖地方机关的改设。",sources:[receivedTaiwan,penghuCounty]},
      {from:0,to:2,points:[point(taipei,"台湾，1895年割让、1945年接收"),point(magong,"澎湖，1895年割让、1945年接收")],note:"两个端点之间有五十年的日本殖民统治。中间一图可分别观察1895年的割让和1945年的接收。",sources:[cededIslands,receivedTaiwan,penghuCounty]}
    ]},
    "strait-government":{layer:null,changes:[
      {from:0,to:1,moves:[{from:nanjing,to:taipei,label:"中华民国政府由南京辗转迁至台北"}],
        note:"斜纹对照两期年例的控制范围，箭头连接政府辗转迁移前后的驻地。",
        sources:[source("1949年外交照会 · 中华民国政府机构迁台","https://history.state.gov/historicaldocuments/frus1949v08/d852")]},
      ...[0,1].map(from=>({from,to:2,
        points:[point([118.32,24.44],"金门，1955年由迁台政府管辖","中华民国政府"),point([119.94,26.16],"马祖，1955年由迁台政府管辖","中华民国政府")],
        note:"金门、马祖靠近福建沿岸，两个点位分别标明所在位置及1955年的实际管辖。",
        sources:[source("1955年2月7日外交电报 · 金门与马祖","https://history.state.gov/historicaldocuments/frus1955-57v02/d94")]}))
    ]},
    "hong-kong-macao":{layer:null,changes:[
      {from:0,to:1,areas:[hkg],points:[{...point([114.17,22.28],"1997年香港特别行政区成立","香港特别行政区"),detailOnly:true}],note:"珠江口东侧的香港于1997年7月1日回归。到1998年，西侧的澳门仍在过渡期。",sources:[hkBasicLaw]},
      {from:1,to:2,areas:[mac],points:[{...point([113.55,22.20],"1999年澳门特别行政区成立","澳门特别行政区"),detailOnly:true}],note:"珠江口西侧的澳门于1999年12月20日回归。此时香港特别行政区已成立两年多。",sources:[macaoAgreement]},
      {from:0,to:2,areas:[hkg,mac],points:[{...point([114.17,22.28],"1997年香港回归"),detailOnly:true},{...point([113.55,22.20],"1999年澳门回归"),detailOnly:true}],note:"两岸先后恢复由中国政府行使主权。所标陆地采用现代岸线，交接日期分别为1997年7月1日、1999年12月20日。",sources:[hkBasicLaw,macaoAgreement]}
    ]}
  };
})();
