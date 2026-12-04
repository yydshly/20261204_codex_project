(() => {
  const terms = ['《建炎以来系年要录》卷142 · 绍兴十一年十一月誓书', 'https://www.congta.com/shu/c/097bf2d404e1'];
  const handover = ['《建炎以来系年要录》卷145 · 绍兴十二年五月京西割地与榷场', 'https://zh.wikisource.org/wiki/建炎以來繫年要錄/卷145'];
  const west = ['《建炎以来系年要录》卷146 · 绍兴十二年八月陕西分画与交割', 'https://zh.wikisource.org/wiki/建炎以來繫年要錄/卷146'];
  const institutions = ['马端临《文献通考》卷315 · 宋金交割及留存州县', 'https://ctext.org/wiki.pl?chapter=904237&if=gb&remap=gb'];
  const yue = ['《宋史》卷365 · 岳飞传，收复襄汉六郡', 'https://zh.wikisource.org/wiki/宋史/卷365'];
  const sixYears = ['《宋史》卷030 · 绍兴十六年二月辛丑条', 'https://zh.wikisource.org/zh-hans/宋史/卷030'];
  const jinHenan = ['《金史》卷25 · 南京路唐州、邓州', 'https://zh.wikisource.org/wiki/金史/卷25'];
  const moat = ['《金史》卷25 · 唐州桐柏县条记大定二十八年界壕', 'https://wk.100ke.info/zh/金史_(四庫全書本)/卷025'];
  const jinWest = ['《金史》卷26 · 京兆府路商州与凤翔路秦州', 'https://zh.wikisource.org/wiki/金史/卷26'];
  const wanjin = ['《建炎以来系年要录》卷125 · 绍兴九年接收河南与陕西的赦文', 'https://zh.wikisource.org/zh-hans/建炎以來繫年要錄_(四庫全書本)/卷125'];
  const wu = ['《宋史》卷366 · 吴玠与吴璘传', 'https://zh.wikisource.org/wiki/宋史/卷366'];
  const ji = ['《三朝北盟会编》卷233 · 绍兴三十一年十月所录吴璘散关捷报', 'https://zh.wikisource.org/zh-hant/三朝北盟㑹編_(四庫全書本)/卷233'];
  const high31 = ['《宋史》卷032 · 绍兴三十一年九月至十二月', 'https://zh.wikisource.org/wiki/宋史/卷032#紹興三十一年'];
  const high32 = ['《宋史》卷032 · 绍兴三十二年闰二月', 'https://zh.wikisource.org/wiki/宋史/卷032#紹興三十二年'];
  const ankang = ['《安康地区志》上册 · 1133年军队经过、1142与1146年交割、1161年反攻', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/aks_16206/201405/P020240923612325438013.pdf#page=76'];
  const shangluo = ['《商洛地区志》· 建置沿革与乾祐旧治', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/sls_16207/201405/P020240923607766472411.pdf#page=122'];
  const baoji = ['《宝鸡市志》· 宋金川陕战事', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/bjs_16199/201405/P020240923617270088401.pdf#page=138'];
  const tianshui = ['《天水市志》· 秦州战事及宋金分割纪事', 'https://www.gsdfszw.org.cn/gssz_58/dyl_69/tss_228/tsszsj/201707/P020171107596319110682.pdf#page=48'];
  const tianCounty = ['《西泠艺丛》· 天水题铭铜鼎及天水县治考证', 'https://www.xlys.org.cn/wenku/www/202101/061029501cdn.pdf#page=27'];
  const lixian = ['《礼县志》· 绍兴十三年县隶变动考释', 'https://www.gsdfszw.org.cn/gsxz/lns_274/lx/202009/P020200901387537775425.pdf#page=102'];
  const oldHou = ['《读史方舆纪要》卷55 · 方山、和尚二原与散关分界', 'https://wk.100ke.info/zh-hans/讀史方輿紀要/卷五十五'];
  const oldHeshang = ['《存研楼文集》卷五 · 引《陕志》考和尚原位置', 'https://www.shidianguji.com/book/SK3154/chapter/1k0i5cgprhkbf'];
  const record = (year, date, status, holder, detail, certainty, ...sources) => ({
    year, date, status, holder, detail, certainty, sources
  });

  window.ConflictAtlas.studies.push({
    id: 'song-jin-west',
    title: '宋金西段：唐邓、商秦与关隘交割',
    summary: '从1131年川陕守御、1134年唐邓收复，读到1141年誓书、1142年实地交割及1146年补割。州治、县治、界据和留守地点分别标注。古文只给出方位或里程的段落采用参照点，具体界址留待考证。',
    events: ['shaoxing-border-demarcation', 'chuan-shaan-song-jin', 'song-jin'],
    sites: [
      {
        id: 'tangzhou', name: '唐州治（泌阳）', lon: 112.839, lat: 32.693, precision: 'approximate',
        location: '今河南唐河县城关一带。宋金泌阳县是古州治，以唐河城区定位，州域须另考。',
        records: [
          record(1134, '1134年 · 荆襄收复战', 'restored', '南宋重新掌握唐州州治', '岳飞部收复襄汉六郡，唐州在列。州外各县的驻守日期可能不同。', 'documented', yue),
          record(1141, '1141年 · 绍兴十一年十一月', 'proposed', '誓书议定唐州割归金', '誓书写的是归属安排，州城的交接另见次年京西分界记载。', 'documented', terms),
          record(1142, '1142年 · 五月已有京西割地回报', 'ceded', '唐州交割后入金方州郡', '五月参加京西割地的杨杭、乔珝已获进秩。唐州后见于金方榷场名录。现有材料只能将州城交接定位在这一阶段。', 'qualified', handover, institutions, jinHenan, ['河南省文物考古研究院 · 唐河临港区域评估中的建置沿革', 'https://www.tanghe.gov.cn/data/upload/ueditor/20220518/6284a373ad206.pdf#page=8'])
        ]
      },
      {
        id: 'dengzhou', name: '邓州治（穰城）', lon: 112.084, lat: 32.686, precision: 'approximate',
        location: '今河南邓州市旧城区一带，标示旧州治。誓书另记距州城四十里的界据，原地与古里程仍须查考。',
        records: [
          record(1134, '1134年 · 荆襄收复战', 'restored', '南宋重新掌握邓州州治', '岳飞部收复六郡时取得邓州。州城的得失与随后的条约分界分属不同阶段。', 'documented', yue),
          record(1141, '1141年 · 绍兴十一年十一月', 'proposed', '誓书议定邓州归金，界外续接宋光化军', '卷142所录誓书以邓州南和西南各四十里为界，界外南及西南属光化军。这里只标州治参照。', 'documented', terms),
          record(1141, '1141年 · 同一誓书的传文对照', 'boundary', '四十里条款的一个方向有传文异读', '《要录》传本作南和西南，另有传文作西和南。方向与古里程的精确落点均待复核。', 'disputed', terms, ['《盱眙县志稿》卷4所录誓表 · 四十里方向异文', 'https://upload.wikimedia.org/wikipedia/commons/3/3e/SSID-10116356_%E7%9B%B1%E7%9C%99%E7%B8%A3%E8%AA%8C%E7%A8%BF_4.pdf#page=164']),
          record(1142, '1142年 · 五月已有京西割地回报', 'ceded', '邓州交割后入金方州郡', '京西割地已执行，八月宋方答书把邓州列为沿边文书联系地点。州治归属可核，交接精确日期待查。', 'qualified', handover, west, jinHenan),
          record(1188, '1188年 · 金大定二十八年', 'proposed', '金朝下令在唐、邓间规措界壕', '《金史》记下令筹划界壕。本条给出时间和范围线索，壕沟是否全数竣工及具体走向仍待考。', 'qualified', moat)
        ]
      },
      {
        id: 'shangzhou', name: '商州治（上洛）', lon: 109.938, lat: 33.872, precision: 'approximate',
        location: '今陕西商洛商州城区一带，点示上洛州治。原商州诸县分别核对。',
        records: [
          record(1133, '1133年 · 绍兴三年正月', 'occupied', '金军一度攻下商州', '《安康地区志》记金军从商州经上津进向旬阳。此条据军队进出记录，周围县乡的控制另考。', 'qualified', ankang),
          record(1140, '1140年起 · 绍兴九年和议破裂后', 'contested', '邵隆所辖宋方军政曾离城又返回', '《要录》称邵隆在金败盟后屡战，曾暂弃州城又收复。离城、返城的具体日期未分载。', 'qualified', west, wanjin),
          record(1142, '1142年 · 八月分画', 'ceded', '原商州州治及部分辖地交由金方', '宋方答书同意交割商州。《要录》同时说明只割商、秦部分，保留上津、丰阳、天水等地。地方志以清风关、鹘岭说明本段划分的大致方向。', 'documented', west, ankang, jinWest),
          record(1161, '1161年 · 十月己未', 'restored', '王彦所部任天锡取得商州', '宋军进入州城，俘金守臣完颜守能。《文献通考》记因难守而弃城，撤离确日待考。', 'documented', high31, ['《文献通考》卷321 · 商州条', 'https://zh.wikisource.org/wiki/文獻通考_(四庫全書本)/卷321']),
          record(1164, '1164年 · 金大定四年十二月奏报', 'captured', '金方奏报高景山取商州', '这里记录金方奏报的月份。宋方撤守、金方进城的确日仍待核。', 'qualified', ['《商州总志》卷14 · 引《金史·世宗纪》', 'https://www.shidianguji.com/zh/book/HY4497/chapter/1ksj1um3d9ips'])
        ]
      },
      {
        id: 'shangjin', name: '上津县', lon: 110.04629, lat: 33.13976, precision: 'located',
        location: '今湖北郧西县西北上津镇一带。参考中国历史地理信息系统所列旧县治。点位表示设治地点。',
        records: [
          record(1133, '1133年 · 绍兴三年正月', 'unknown', '金军经过上津往旬阳，县城守军未核', '地方志提供过境方向。行军经过与占据县治各需独立史料。', 'qualified', ankang),
          record(1142, '1142年 · 八月分画', 'held', '上津在留宋名单内', '《要录》把上津与丰阳、天水列为保留州县。《郧西县志》也记商州部分割让时上津留宋。', 'documented', west, ['《郧西县志》卷1 · 上津沿革', 'https://www.shidianguji.com/book/NLG312001076019/chapter/1ljvzht9flr8y'], ['中国历史地理信息系统 · 隋以来上津县治定位', 'https://tgaz.fudan.edu.cn/tgaz/placename/hvd_45966']),
          record(1161, '1161年 · 十一月丙子', 'restored', '《宋史》记任天锡收复上津、商洛二县', '地方志将上津与商州、丰阳并叙。本纪把上津记在十一月。1142年留宋以后，县治具体何时失守仍待核。', 'qualified', high31, ankang)
        ]
      },
      {
        id: 'fengyang', name: '丰阳县', lon: 109.884, lat: 33.529, precision: 'approximate',
        location: '取今陕西山阳县城所在丰阳川一带。宋县域与后世山阳县范围各有沿革。',
        records: [
          record(1142, '1142年 · 八月分画', 'held', '丰阳暂留南宋', '《要录》列入留存三邑。1146年另割丰阳，标清两个不同交割时点。', 'documented', west),
          record(1146, '1146年 · 绍兴十六年二月辛丑', 'ceded', '宋将金州丰阳县交割给金', '《宋史》与地方志均有这次补割记录。这里的金州是宋方州名。', 'documented', sixYears, ankang),
          record(1154, '1154年 · 金贞元二年', 'held', '金方将丰阳县降为上洛县下的丰阳镇', '《金史》地理志载废县为镇的年份，是金方设置地方行政单位的证据。', 'documented', jinWest),
          record(1161, '1161年 · 十月丙辰', 'restored', '宋军一度收复丰阳', '宋金再战后，王彦遣任天锡由旬阳出军收复丰阳。此点记录军事进入，随后县域归属另考。', 'documented', high31, ankang)
        ]
      },
      {
        id: 'qianyou', name: '乾祐县旧治（位置待考）', lon: 109.13, lat: 33.65, precision: 'disputed',
        location: '以《商洛地区志》所指今陕西柞水县城南下梁一带作锚点。中国历史地理信息系统所给点则更靠南。故城确址待两说互证。',
        records: [
          record(1146, '1146年 · 绍兴十六年二月辛丑', 'ceded', '原宋洋州乾祐县按安排交割给金', '乾祐和丰阳同日见于《宋史》割地记载。这是1142年西段分画后的另一次调整。历史地名数据库所取故城坐标更靠南，地图锚点按地方志定位。', 'documented', sixYears, shangluo, ['中国历史地理信息系统 · 乾祐县定位与沿革', 'https://tgaz.fudan.edu.cn/tgaz/placename/hvd_71274']),
          record(1181, '1181年 · 金大定二十一年', 'held', '乾祐镇入金方恢复设置的咸宁县', '地方志记割地后金降县为镇，先隶樊川，咸宁复置后改属。此处记录建置承接。', 'qualified', ['《镇安县志》· 宋金乾祐建置沿革', 'https://dfz.shaanxi.gov.cn/zslm/fzzlk/xbsxsxz/xbsxz/sls_16207/201405/P020240923605552014259.pdf#page=28'])
        ]
      },
      {
        id: 'qinzhou', name: '秦州州治（成纪）', lon: 105.724, lat: 34.583, precision: 'approximate',
        location: '今甘肃天水秦州城区一带。州治在战时有迁动记载，同名的古天水县在西汉水上游。',
        records: [
          record(1141, '1141年 · 绍兴十一年九月', 'restored', '《天水市志》记宋军一度收复秦州', '市志将吴璘在剡家湾的胜利与对秦州的短期收复相连，随后记宋军奉诏撤离。', 'qualified', tianshui, wu),
          record(1141, '1141年 · 吴璘奉诏班师后', 'withdrawn', '宋军撤出，金方再据秦州', '撤出与翌年协议属于两个阶段。具体州城接管的日子未在此条确认。', 'qualified', tianshui),
          record(1142, '1142年 · 八月分画', 'ceded', '秦州州城归金，旧州辖地被分割', '《金史》皇统二年置秦州防御使，列成纪为附郭。《要录》同时记宋方另留天水县及相关余地。', 'documented', west, jinWest, ['《天水市志》· 建置区划与1142年秦州分割', 'https://www.gsdfszw.org.cn/gssz_58/del_70/tss_242/202011/P020201102569719775461.pdf#page=60']),
          record(1161, '1161年 · 九月甲午', 'restored', '吴璘遣刘海收复秦州，金守将萧济降', '同年十月金方再攻，宋将向起、吴挺击退来军。此处记录州城在再战初期的控制。', 'documented', high31)
        ]
      },
      {
        id: 'tianshui-county', name: '天水县旧治（小天水）', lon: 105.60, lat: 34.309, precision: 'approximate',
        location: '据地名研究取今天水市秦州区西南天水镇一带，与秦州城两点分标。',
        records: [
          record(1131, '1131年 · 绍兴元年正月', 'unknown', '《天水市志》记金兵攻掠天水县', '有攻掠记录，战后驻军是否留驻于旧县城暂未核定。', 'qualified', tianshui, tianCounty),
          record(1142, '1142年 · 八月分画', 'held', '天水县在留宋名单内', '《要录》记留天水，与秦州州治归金可以同时成立。条文还提到陇西成纪余地，原境如何分割有待逐地核对。', 'documented', west, tianCounty),
          record(1143, '1143年 · 绍兴十三年', 'held', '宋方天水县改从成州管辖', '《礼县志》据宋代地理志和历史地图整理。秦州后续行政记录须区分州治与留宋县治。', 'qualified', lixian, tianCounty)
        ]
      },
      {
        id: 'dasanguan', name: '大散关一带', lon: 106.957, lat: 34.256, precision: 'approximate',
        location: '今陕西宝鸡西南清姜河谷的关隘参照点。以关为界的条文用于定位本段，具体界桩仍待考。',
        records: [
          record(1142, '1142年 · 八月分画', 'boundary', '以大散关为西段的界据之一', '《要录》同时列和尚原、方山原和关内兴赵原，说明关内据点与所弃之地需要分读。', 'documented', west, institutions),
          record(1161, '1161年 · 九月金军进兵', 'occupied', '金军据扼大散关', '金兵由散关进攻黄牛堡，退扼关隘。宋方十月收到的散关捷报记的是渭河桥头砦战斗。', 'documented', high31, ji),
          record(1162, '1162年 · 绍兴三十二年闰二月', 'restored', '杨从仪等取大散关，金军退宝鸡', '吴璘遣将攻拔关隘，继而分兵据和尚原。关城易手可与上一年据关战事对照。', 'documented', high32)
        ]
      },
      {
        id: 'heshangyuan', name: '和尚原区域', lon: 107.015, lat: 34.243, precision: 'approximate',
        location: '据《陕志》所述益门与大散一带取区域锚点，旧阵地位置随考证可再细化。',
        records: [
          record(1131, '1131年 · 绍兴元年交战后', 'held', '吴玠等宋军守住和尚原', '后金主力未能取得此据点，战后控制情况以宋方军队继续驻守为据。', 'documented', wu, oldHeshang),
          record(1134, '1134年前后 · 宋军转守仙人关', 'captured', '宋军转防后，和尚原被金军攻取', '《宋史》记录吴璘在仙人关另营及和尚原陷落。圈定具体撤守日尚缺可并核材料。', 'qualified', wu, baoji),
          record(1142, '1142年 · 八月分画', 'ceded', '交割条款明确弃和尚原予金', '1130年代的驻军变化与1142年的条约归属在不同时点。', 'documented', west, institutions),
          record(1162, '1162年 · 绍兴三十二年闰二月', 'restored', '宋军取得散关后分兵占据和尚原', '《宋史》记杨从仪等取关后分军据原。周围州县的同期控制和此处后来撤军日期待考。', 'documented', high32)
        ]
      },
      {
        id: 'fangshanyuan', name: '方山原方向', lon: 106.916, lat: 34.344, precision: 'disputed',
        location: '取宝鸡以西作为方位锚点，仅表示条款所涉的一带。方山原的古址和边缘仍待实地互证。',
        records: [
          record(1141, '1141年议和以前 · 军事实况待考', 'unknown', '和议所涉及的前沿据点，具体驻军序列待核', '宋人评论曾回顾宋军经营方山原。目前能核定的后续归属见1142年交割条。', 'qualified', west, oldHou),
          record(1142, '1142年 · 八月分画', 'ceded', '文书记弃方山原予金', '交割事项有记录，锚点仅表示概略方位。可以阅读史籍所记而保留古址存疑。', 'documented', west, oldHou)
        ]
      }
    ]
  });
})();
