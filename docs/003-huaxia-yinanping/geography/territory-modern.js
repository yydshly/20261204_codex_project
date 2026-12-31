(() => {
  const qing = {id:"Qing Dynasty",name:"清",color:"#75957a"};
  const russia = {id:"Russian Empire",name:"俄国",color:"#a591b1"};
  const japan = {id:"Empire of Japan",name:"日本",color:"#bc8864"};
  const republic = {id:"Republic of China",name:"中华民国政府管辖区",shortName:"国民政府",color:"#7b9daf"};
  const northeast = [
    {name:"瑷珲",lon:127.49,lat:49.978,owner:"清 · 黑龙江右岸新瑷珲城",note:"1858年签约地是江右岸的新瑷珲城。对岸是旧城一带，江东六十四屯另有居住、管辖安排。"},
    {name:"乌苏里江口",lon:135.04,lat:48.49,owner:null,note:"乌苏里江在此汇入黑龙江。1860年条约沿江划界，汇合处及江中岛屿的详细界线应读专门界图。",mobileDetailOnly:true},
    {name:"兴凯湖",lon:132.40,lat:45.02,owner:null,note:"1860年条约以湖及相连水系作为分界依据之一，湖区分界宜结合条约及附图阅读。",mobileDetailOnly:true},
    {name:"海参崴",lon:131.88,lat:43.12}
  ];
  const aigun = {title:"北京大学 · 《瑷珲条约》原文",url:"https://www.russiancenter.pku.edu.cn/yjcg/kywj/50110russiancenter257900.html"};
  const peking = {title:"故宫博物院 · 《中俄北京条约》",url:"https://www.dpm.org.cn/lemmas/241744.html"};
  const aihui = {title:"黑河市政府 · 新旧瑷珲城沿革",url:"https://www.heihe.gov.cn/hhs/c102667/202207/c11_199594.shtml"};
  const riverSources = {title:"Natural Earth · 黑龙江现代河道参照",url:"https://www.naturalearthdata.com/downloads/10m-physical-vectors/10m-rivers-lake-centerlines/"};
  const {north,east} = window.TERRITORY_AMUR_EVIDENCE || {};
  const northTransfer = {kind:"loss",label:"黑龙江以北 · 1858年约定划归俄方",rings:north,
    note:"色面用1855、1870年例的重叠差异与黑龙江现代河道概示。江东六十四屯另有居住与管辖安排。"};
  const eastJoint = {kind:"joint",label:"乌苏里江以东 · 中俄暂共管",rings:east,
    note:"按1858年《瑷珲条约》暂列中俄共管。范围由条约和前后年图概示。"};
  const eastTransfer = {...eastJoint,kind:"loss",label:"乌苏里江以东 · 1860年划归俄方",
    note:"《中俄北京条约》把原定共管的东部地带划归俄方。底图用1860年例表示两约后的管辖。"};
  window.TERRITORY_AMUR_GUIDE_MAPS = {
    "amur-1858": {
      map: {year:"1858",contextYear:"1855",label:"1858年 · 黑龙江以北划归俄方，东部暂共管",
        // 底色仍为1855年，沿海地点需读条约约定，不能由底色推算归属。
        places:northeast.map(place=>place.name==="海参崴" ? {
          ...place,owner:"中俄暂共管（1858年约定）",note:"按今天的海湾定位。这里在蓝纹区，1860年才由条约划归俄国。"
        } : place),
        polities:[qing,russia].map(polity=>({...polity,shapeYear:"1855"})),
        coreIds:[qing.id,russia.id],description:"以1855年为底，红纹标出黑龙江以北划归俄方的区域，蓝纹标示乌苏里江以东暂共管。"},
      decoration:{areas:[northTransfer,eastJoint]},
      hud:{centre:"清 · 北京 / 俄国 · 圣彼得堡",trend:"第一次划界",tone:"treaty",extent:"黑龙江以北划归俄方 · 乌苏里江以东暂共管"},
      sources:[aigun,aihui,riverSources]
    },
    "amur-1860": {
      map: {year:"1860",contextYear:"1860",label:"1860年 · 乌苏里江以东划归俄方",places:northeast,
        polities:[qing,russia],
        coreIds:[qing.id,russia.id],description:"红纹仅标这一步划归俄方的东部地区。底图以1860年例呈现条约后的管辖。"},
      decoration:{areas:[eastTransfer]},
      hud:{centre:"清 · 北京 / 俄国 · 圣彼得堡",trend:"第二次划界",tone:"treaty",extent:"原共管区域转归俄方 · 乌苏里江成为界河"},
      sources:[peking,aihui,riverSources]
    }
  };
  const strait = [{name:"台北",lon:121.52,lat:25.04},{name:"台南",lon:120.20,lat:22.99},{name:"澎湖（马公）",lon:119.57,lat:23.57}];
  const local = [{name:"香港岛",lon:114.17,lat:22.27},{name:"澳门半岛",lon:113.55,lat:22.20}];
  const gb = {id:"HKG",name:"香港 · 英国管治",color:"#987d9c"};
  const pt = {id:"MAC",name:"澳门 · 葡萄牙管治",color:"#b68d5c"};
  const hk = {id:"HKG",name:"香港特别行政区",color:"#438773"};
  const mo = {id:"MAC",name:"澳门特别行政区",color:"#438773"};
  const estuaryYear = (date, title, polities, description) => {
    const shapeYear = date === 2000 ? "2000" : "1996";
    const mainland = {id:"People's Republic of China", name:"中华人民共和国政府管辖区", shortName:"中华人民共和国", color:"#38725b", shapeYear};
    const taipeiArea = { ...republic, name:"台北方面实际管辖区", shortName:"台湾、澎湖", shapeYear };
    return {
      year:"estuary", routeYear:String(date), label:date + "年 · " + title, polities, places:local, description,
      panorama:{polities:[mainland, taipeiArea, ...polities]}
    };
  };
  window.TERRITORY_CHAPTERS.push(
    {
      id:"amur-frontier",era:"晚清",date:"1858—1860年",shortTitle:"东北边界南移",
      title:"黑龙江与乌苏里江如何成为界河",
      lead:"先找黑龙江与乌苏里江的汇合处，再看它北面和东面的色块。两次条约划界，改变了清朝东北通向太平洋的陆地范围。",
      bounds:[118,41,142,56],
      maps:[
        {year:"1855",label:"1855年 · 条约前的东北",polities:[qing,russia],places:northeast,description:"黑龙江下游两岸以及乌苏里江以东的沿海地区，在年图上均处于清朝疆域内。海参崴的点位用来定位今天的海湾。"},
        {year:"1870",label:"1870年 · 两次划界之后",polities:[qing,russia],places:northeast,description:"黑龙江北岸和乌苏里江以东的大片区域已划入俄国。顺乌苏里江向南，经松阿察河、兴凯湖，边界再转向图们江口一带。西北色块另受当地战事影响，与东北两约无关。"}
      ],
      cause:"1858年俄国迫使清方签订《瑷珲条约》，约定黑龙江以北、外兴安岭以南的大片地区划归俄国，乌苏里江以东至海暂由两国共管。1860年《中俄北京条约》确认前约，又将原共管区划归俄国。",
      effect:"原在清朝疆域内的河流成为界河，越江往来有了新的管辖问题。1858年的条约还对江东六十四屯居民的居住和管辖作了单独安排，这类例外在大比例范围对照中很难看出。",
      aside:{label:"河流与勘界",text:"条约用汇流处、湖泊和分水岭描述边界。兴凯湖以南有一部分沿山岭走，读条文时可以看到河道与山脊怎样共同构成一条界线。"},
      limits:"在全图上对照东北的变化。1855、1870年分别提供条约前后的观察点。边村、各江中岛屿及后来另行勘定的细部，需要专门的界图。",
      sources:[aigun,peking,aihui,riverSources],
      related:{title:"海兰泡惨案与江东六十四屯居民逃难",href:"../index.html#story/late-amur-1900-expulsion"}
    },
    {
      id:"taiwan-penghu",era:"晚清至民国",date:"1895—1945年",shortTitle:"台湾、澎湖的管辖更替",
      title:"隔着台湾海峡，台湾与澎湖的管辖两度改变",
      lead:"三个年份依次呈现清朝治理、日本殖民统治和战后接收。大陆在1912年由清朝转为民国时，台湾与澎湖仍处于日本统治之下。",
      bounds:[117.7,21.5,122.8,26.2],
      maps:[
        {year:"1894",label:"1894年 · 甲午战争时",polities:[qing],places:strait,description:"清朝在台湾设省，澎湖位于台湾海峡中部。岛内山地的实际治理深度与西部平原有明显差异。"},
        {year:"1900",label:"1900年 · 日本殖民统治",polities:[qing,japan],places:strait,description:"《马关条约》将台湾及附属岛屿、澎湖列岛割让给日本。福建沿海仍属清朝，海峡两岸进入不同的行政体系。"},
        {year:"1946",label:"1946年 · 战后接收后",polities:[republic],places:strait,description:"1945年日本投降，国民政府在台北受降并接收台湾。澎湖在同年改设县，县政府于1946年成立。"}
      ],
      cause:"甲午战败后，清政府于1895年签订《马关条约》。五十年后，日本在第二次世界大战中战败，台湾、澎湖结束日本殖民统治，由国民政府接收。",
      effect:"政权更替落实在居民身份与地方机构上。1895年条约给愿迁出割让地的居民规定了期限；到1945年后，受降、机关接管与县政府成立又分别留下行政记录。",
      aside:{label:"海峡与岛屿",text:"台湾本岛在这一级地图上清楚可见，澎湖的小岛却容易被省略。本章用马公定位澎湖，再用条约第二款核对列岛是否写入割让范围。"},
      limits:"三幅图用于看岛屿的行政管辖。全球重建数据概括了台湾岛内的差异，也省略了澎湖的小岛轮廓。澎湖的纳入以条文和地方档案为据。",
      sources:[{title:"北京大学 · 《马关条约》第二、五款",url:"https://www.russiancenter.pku.edu.cn/yjcg/kywj/50110russiancenter257913.html"},{title:"湖南省档案局 · 台湾省行政档案全宗介绍",url:"https://sdaj.hunan.gov.cn/sdaj/ggfw/kfda/qzjsn/201512/t20151228_2792058.html"},{title:"澎湖县政府 · 地方历史沿革",url:"https://www.penghu.gov.tw/ch/home.jsp?id=10160"}],
      related:{title:"甲午战败与《马关条约》",href:"../index.html#story/late-sino-japanese-war"}
    },
    {
      id:"strait-government",era:"近现代",date:"1948—1955年",shortTitle:"大陆与台湾的分治格局",
      title:"内战改变了大陆与台湾的实际管辖格局",
      lead:"先看华北、东北的战线，再对照1949年北平、南京与台北的政权变动。最后把视线移到1955年的台湾海峡和近岸岛屿。",
      bounds:[100,18,128,49],
      maps:[
        {year:"1948",label:"1948年 · 内战时期",polities:[republic,{id:"Communist Party of China",name:"中共控制区",color:"#af765e"}],places:[{name:"南京",lon:118.80,lat:32.05},{name:"台北",lon:121.52,lat:25.04}],description:"国民政府设于南京，管辖大陆大片地区及台湾。中国共产党控制着部分区域。战线在年内迅速移动，这一幅图只能读出大势。"},
        {year:"1949",label:"1949年 · 内战推进年例",polities:[{...republic,shortName:"国民政府控制区"},{id:"Communist Party of China",name:"中共领导一方控制区",shortName:"中共领导一方",color:"#ac523d"}],
          places:[
            {name:"北平／北京",lon:116.39,lat:39.91,owner:"1月31日人民解放军进驻，10月1日在北京成立中华人民共和国"},
            {name:"南京",lon:118.8,lat:32.05,owner:"4月23日人民解放军进入南京"},
            {name:"台北",lon:121.52,lat:25.04,owner:"中华民国政府中央机构于12月迁台",note:"台湾、澎湖已于1945年由国民政府接收。"}
          ],description:"色块取1949年较早的控制区资料。城点标全年各自事件，秋冬的实际控制范围应另查晚期地图。"},
        {year:"1955",label:"1955年 · 海峡两岸分治",polities:[{id:"People's Republic of China",name:"中华人民共和国政府管辖区",shortName:"中华人民共和国",color:"#af765e"},republic],places:[{name:"北京",lon:116.39,lat:39.91},{name:"台北",lon:121.52,lat:25.04}],description:"中华人民共和国政府管辖大陆；迁台的中华民国政府实际管辖台湾、澎湖及金门、马祖等岛屿。小岛在此级别年图上难以辨识。"}
      ],
      cause:"1949年国民政府在大陆失去主要控制区。10月1日，中华人民共和国中央人民政府在北京成立。12月，中华民国政府将中央机构迁到台北。",
      effect:"政府驻地和行政命令的传递中心分处海峡两岸。迁台后致美方的外交照会明确写明，行政院和外交部已经在台北办公，为机构实际迁移提供了同时期记录。",
      aside:{label:"读图尺度",text:"金门靠近厦门，马祖靠近福建沿岸。比较全域图时应留意，海峡中间并不能画一条直线来代替每座岛屿的实际管辖。"},
      limits:"色块说明特定年份的实际控制格局。两岸的主权主张和国际承认问题另有各自的历史，需与图中展示的实际行政范围分别考察。",
      sources:[{title:"1949年外交照会 · 中华民国政府机构迁台",url:"https://history.state.gov/historicaldocuments/frus1949v08/d852"},{title:"美国国务院历史办公室 · 1949年前后的中国政府与外交机构",url:"https://history.state.gov/countries/china"},{title:"Cliopatria · 研究数据及历史控制区绘制方法",url:"https://www.nature.com/articles/s41597-025-04516-9"}],
      related:{title:"抗战胜利后走向内战与政权更替",href:"../index.html#story/republic-victory-and-civil-war"}
    },
    {
      id:"hong-kong-macao",era:"当代",date:"1997—1999年",shortTitle:"香港、澳门先后回归",
      title:"珠江口两岸先后设立特别行政区",
      lead:"香港在珠江口东侧，澳门在西侧。切换到1998年，两岸的交接正处在不同阶段；再看2000年，两地都已成为中国的特别行政区。",
      detailCoast:true,bounds:[113.43,22.08,114.48,22.58],
      maps:[
        estuaryYear(1996,"两地交接前",[gb,pt],"香港由英国管治，澳门由葡萄牙管治。中英与中葡双方已分别通过联合声明确定交接安排。"),
        estuaryYear(1998,"香港已回归",[hk,pt],"1997年7月1日，中国政府对香港恢复行使主权，香港特别行政区成立。珠江口西侧的澳门仍在过渡期。"),
        estuaryYear(2000,"两个特别行政区",[hk,mo],"1999年12月20日，中国政府对澳门恢复行使主权，澳门特别行政区成立。两地分别依照各自的基本法实行特别行政区制度。")
      ],
      cause:"中英、中葡谈判分别确定了香港和澳门的交接日期。先后两次交接结束英国和葡萄牙在两地的管治。",
      effect:"两地在国家统一行使主权的框架内保有各自的行政、法律等制度。对读两份基本法的生效和实施文件，可以看到同一国家下两套地方安排如何衔接。",
      aside:{label:"河口与海岸",text:"这里的色块固定在珠江口东西两岸，随年份改变的是管治方。填海会改变陆地轮廓，因此单凭今天的岸线不能还原交接日的地貌。"},
      limits:"港澳按交接日期赋色，陆地几何取 Natural Earth 5.1.1。全图背景用 Cliopatria 的1992—1999年及2000年所属时段轮廓。交接时的海岸线和法定管辖水域参见同期正式图件。",
      sources:[{title:"香港特别行政区基本法 · 序言",url:"https://www.basiclaw.gov.hk/sc/basiclaw/preamble.html"},{title:"澳门特别行政区公报 · 实施基本法的决定",url:"https://bo.dsaj.gov.mo/i/1999/01/aviso05_cn.asp"},{title:"澳门特别行政区公报 · 中葡联合声明所载交接日期",url:"https://bo.dsaj.gov.mo/bo/ii/2002/23/aviso34_cn.asp"},{title:"Natural Earth · 1:1000万制图单元的陆地轮廓",url:"https://www.naturalearthdata.com/downloads/10m-cultural-vectors/10m-admin-0-details/"}],
      related:{title:"香港与澳门先后回归",href:"../index.html#story/modern-hong-kong-macao"}
    }
  );
})();
