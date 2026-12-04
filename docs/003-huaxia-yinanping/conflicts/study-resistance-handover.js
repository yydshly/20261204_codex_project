(() => {
  const source = {
    border1938: ['中央档案馆 · 1938年1月16日晋察冀边区党军政民代表大会通电', 'https://www.saac.gov.cn/zt/2015-01/16/content_80385.htm'],
    fuping: ['河北省文化和旅游厅 · 阜平晋察冀军区与城南庄旧址', 'https://whly.hebei.gov.cn/c/2023-08-03/573272.html'],
    fupingRead: ['河北省档案馆 · 1941年1月28日《晋察冀日报》解读', 'https://peking.bjd.com.cn/content/s688afa1be4b0aabe0a045da7.html'],
    fupingWithdraw: ['《中国抗日战争全史》 · 晋察冀军区1940年冬至1941年初反扫荡', 'https://www.krzzjn.com/show-1267-61825.html'],
    fuping1944: ['抗日战争图书馆 · 1944年10月10日阜平纪念国庆节大会历史照片', 'https://www.krzzjn.com/show-1192-102699.html'],
    laiyuan: ['田中仁、许卫东 · 涞源县地方档案、县志与根据地行政图（表1、图8—9）', 'https://ir.library.osaka-u.ac.jp/repo/ouka/all/51316/dp2015-3tanaka.pdf#page=9'],
    observer: ['美国外交档案 FRUS · 谢伟思1945年3月17日关于华北华中农村控制的报告', 'https://history.state.gov/historicaldocuments/frus1945v07/d203'],
    baoding: ['保定市人民政府 · 历史沿革', 'https://www.baoding.gov.cn/bdgklist-70-37.html'],
    northSurrender: ['中国第二历史档案馆 · 平津受降、保定日军集中与河北行政接收规程', 'https://www.saac.gov.cn/zt/2014-09/01/content_64991_4.htm'],
    peiping: ['北京市人大常委会 · 近代北京的发展脉络', 'https://www.bjrd.gov.cn/fwhd/bjrdzz/2025n/d4q/bjsq04/202504/t20250430_4079476.html'],
    tientsin1945: ['美国外交档案 FRUS · 1945年10月30日天津领事电报', 'https://history.state.gov/historicaldocuments/frus1945v07/d447'],
    lugou: ['中国第二历史档案馆 · 卢沟桥事变及1937年华北文电', 'https://www.saac.gov.cn/zt/2014-08/22/content_63610.htm'],
    tsinan: ['《济南市志》 · 济南市政府建制与1945年8月22日接管', 'https://shandong-chorography.org/database/b1/section/13/article/33/'],
    tsinanOccupied: ['《山东省志·政权志》 · 济南沦陷日期及市政府撤离', 'https://shandong-chorography.org/database/a/section/12/article/68/'],
    tsinanSep: ['美国外交档案 FRUS · 1945年9月9日驻华大使转军情周报', 'https://history.state.gov/historicaldocuments/frus1945v07/d412'],
    tsinanSurrender: ['中国第二历史档案馆 · 1945年12月27日济南受降影像', 'https://www.saac.gov.cn/zt/2014-09/03/content_65312.htm'],
    linyiOccupied: ['《山东抗战纪念设施和遗址名录》 · 临沂失守及惨案遗址', 'https://www.krzzjn.com/show-1035-63158.html'],
    linyiWithdrawal: ['山东抗日战争纪念馆 · 光复临沂与1945年8月日军撤离', 'https://sdkrzzjng.com/wzdz/fgzz/jbfgzz/201506/t20150630_12633581.htm'],
    linyiGovernment: ['《临沂地区志》 · 革命根据地时期的临沂县政府', 'https://shandong-chorography.org/database/bg/section/1/article/35/'],
    yanchengHQ: ['盐城市史志办 · 1941年盐城反扫荡及新四军军部转移', 'https://szw.yancheng.gov.cn/art/2017/12/28/art_542_330069.html'],
    yanchengHandover: ['盐城市史志办 · 黄克诚1945年9月6日致赵云祥函及11月起义通电', 'https://szw.yancheng.gov.cn/art/2015/4/27/art_529_551394.html'],
    funingCounty: ['中共党史和文献研究院 · 1945年4月阜宁战役', 'https://cpc.people.com.cn/n1/2024/0101/c443712-40150436.html'],
    tingchigang: ['阜宁县人民政府 · 新四军军部在停翅港及阜宁的驻地沿革', 'https://www.funing.gov.cn/art/2024/5/30/art_44447_4197986.html'],
    tingchigangSite: ['阜宁县陈集镇政务服务网 · 停翅港村军部旧址定位', 'https://fncjz.jszwfw.gov.cn/index.html'],
    tingchigangDates: ['党史频道 · 《中共华中局暨新四军将士江苏阜宁抗战纪实》', 'https://dangshi.people.com.cn/n/2014/0208/c138896-24299997-2.html'],
    tingchigangPlaque: ['停翅港旧址碑记访查与亲历者家属回忆', 'https://crt.com.cn/news2007/news/TIANJINGDL/1572718388693HAHF98I380D547DE.html'],
    tingchigangMove: ['淮安政协文史 · 新四军军部移驻黄花塘考述', 'https://zx.huaian.gov.cn/col/13970_116131/art/17251200/17261281140844Hpg6n88.html'],
    nanjingCity: ['南京市档案馆 · 日伪南京市政和战后首都警察厅馆藏', 'https://dag.nanjing.gov.cn/daggk/gzjs/'],
    nanjingSurrender: ['中国第二历史档案馆 · 1945年9月9日中国战区总受降影像', 'https://www.saac.gov.cn/zt/2014-08/26/content_63967.htm'],
    nanjingClaims: ['南京市档案馆 · 1945年9月25日—11月南京市民呈文及受理机关', 'https://www.saac.gov.cn/daj/njdtxdlj1/zt_njdtx_lmtt.shtml'],
    nanjingInquiry: ['国家档案局 · 1946年南京市临时参议会专门调查的成立与案卷', 'https://www.saac.gov.cn/daj/c100322/201512/e5e25930f35943cea47c27a6eda30dbb.shtml'],
    mukdenAugust: ['黑龙江省政协文史 · 沈阳战俘营与1945年8月盟军、苏军到达记录', 'https://www.hljzx.gov.cn/contents/68/7114.html'],
    mukdenMarch: ['美国外交档案 FRUS · 1946年3月13日军事小组会议记录', 'https://history.state.gov/historicaldocuments/frus1946v09/d241'],
    mukdenNewspaper: ['1946年3月13日《申报》 · 沈阳苏军撤退及接收电讯', 'https://zh.wikisource.org/zh-hans/申报/1946/03/13'],
    changchunNewspaper: ['1946年4月15日《申报》 · 长春苏军入驻、撤军及城防电讯', 'https://zh.wikisource.org/zh-hans/申报/1946/04/15'],
    changchunApril: ['吉林省地方志 · 1946年4月东北民主联军进占长春', 'https://dfz.jl.gov.cn/zsjl/201108/t20110802_5216379.html'],
    changchunMay: ['美国外交档案 FRUS · 宋美龄1946年5月24日致马歇尔函', 'https://history.state.gov/historicaldocuments/frus1946v09/d473'],
    northeastTalks: ['美国外交档案 FRUS · 1946年4月23日东北撤军与接收的会谈记录', 'https://history.state.gov/historicaldocuments/frus1946v09/d414']
  };

  const record = (year, date, status, holder, detail, certainty, ...keys) => ({
    year, date, status, holder, detail, certainty, sources: keys.map(key => source[key])
  });

  window.ConflictAtlas.studies.push({
    id: 'resistance-handover',
    title: '敌后据点、城市占领与战后接收',
    summary: '沿晋察冀、平津、鲁南、苏北和东北的节点，核对县城、乡村机关与交通沿线不同层次的控制。1945年投降、地方受降、城防撤军和市政接收分别保留各自的日期。',
    events: ['hundred-regiments-1940', 'china-theater-surrender-1945', 'sino-japanese-war-1937', 'lugou-beiping-tianjin-1937', 'nanjing-defense-1937'],
    archives: [
      { title: '1939—1941年涞源县的据点和区划', description: '研究者用县委档案和组织史编制图8、图9。可对照日方据点与中共县内行政区，两类图形表达的空间尺度各异。', sources: [source.laiyuan] },
      { title: '1945年3月美国观察员报告', description: '报告综合飞行员获救后经过的乡村和观察员见闻，记述保定和北平周围的城乡控制差异。原附路线图在档案编校时未找到。', sources: [source.observer] },
      { title: '1947年8月绘制的战后控制区回顾图', description: '美国国家档案馆保存的区域形势图，回顾1945—1947年。原图反映战后制图者的整理口径，具体城防交接日期仍可从逐地记录核对。', sources: [['美国国家档案馆 · China Communist Controlled Areas, 1945–1947', 'https://docsteach.org/document/china-communist-controlled-areas-19451947/']] }
    ],
    sites: [
      {
        id: 'fuping-county-seat', name: '阜平县城', lon: 114.20, lat: 38.85, precision: 'located',
        location: '今河北阜平旧县城，指军政机关实际驻地与县城。城南庄、马兰及各村的情况需另查。',
        records: [
          record(1937, '1937年11月18日', 'held', '晋察冀军区机关进驻阜平', '此时可以确认军区机关到达并在阜平开展工作。县城驻地无法代表周围县域全部归属。', 'documented', 'fuping'),
          record(1938, '1938年1月', 'held', '晋察冀边区临时行政委员会在阜平成立', '边区军政民代表大会留下1月16日通电。该档案与机关驻地资料共同支持当月的政务活动。', 'documented', 'border1938', 'fuping'),
          record(1940, '1940年11—12月', 'occupied', '日军冬季扫荡期间一度进占县城', '阜平、东庄及王快有日军留驻。县城暂占与边区机关、部队在乡村和山地继续活动属不同层次。', 'qualified', 'fupingWithdraw', 'fupingRead'),
          record(1941, '1941年1月初', 'restored', '日军自阜平县城等据点陆续撤出', '反扫荡史记日军元旦起相继撤离，1月4日前后该轮作战结束。县城随后回到边区控制，具体撤兵时刻待核。', 'qualified', 'fupingWithdraw', 'fupingRead'),
          record(1944, '1944年10月10日', 'held', '晋察冀边区机关及各界在阜平举行大会', '原照片及图注可证边区在当地公开活动。会议当天的县城及集会周围可以据此判断，各乡实际驻守待另查。', 'qualified', 'fuping1944')
        ]
      },
      {
        id: 'laiyuan-wartime', name: '涞源县城与县内游击区', lon: 114.70, lat: 39.35, precision: 'approximate',
        location: '点示今河北涞源旧城。县城、驻军据点和区村行政机构有不同空间范围，涞源县治点仅用来定位跨尺度记录。',
        records: [
          record(1937, '1937年9—11月', 'contested', '国民政府守军撤离后，日军与晋察冀方面数次易手', '县志及县委组织史整理显示，日军进占县城和抗日政权建立有先后，其间多次进退。此条为分期范围，单次驻留不能外推全县。', 'qualified', 'laiyuan'),
          record(1938, '1938年10月', 'overlap', '日军控制县城，抗日民主政府转移至乡村继续运作', '县城再度陷落后，县级机关先后转往井子会、走马驿等地。战时区划表示组织运作范围，村庄控制仍可变化。', 'documented', 'laiyuan'),
          record(1939, '1939年4月', 'overlap', '日军据县城并增筑据点，中共方面重编县内行政区', '据县委组织史，涞源抗日政权据各区实际处境将七区调整为十三区。研究对照图列日军据点与根据地行政区，两类符号分别读取。', 'qualified', 'laiyuan'),
          record(1940, '1940年6—7月', 'overlap', '城镇日军据点与边区所属根据地、游击区同时存在', '涞源县《扩军工作总结报告》和当年县委区划调整表明，县内各区工作条件不同。可读区域存在乡村行政，也有日方据点，统一边界仍待逐村核实。', 'qualified', 'laiyuan')
        ]
      },
      {
        id: 'baoding-rail-city', name: '保定城区及铁路节点', lon: 115.49, lat: 38.86, precision: 'located',
        location: '点示旧保定府城和平汉铁路保定站附近。站城及其以西村庄在战时承担不同的军事与行政功能。',
        records: [
          record(1937, '1937年9月24日前后', 'occupied', '日军进占保定市区', '保定失守后，日军控制平汉路上的这一站城。此处记录城市与交通节点，附近县村不能据此判定。', 'documented', 'baoding', 'lugou'),
          record(1938, '1938年7月', 'occupied', '日军控制下设伪保定道', '所辖县数为伪行政建制所列。晋察冀边区同时在阜平等山地运作，县域名册无法直接显示逐村控制。', 'documented', 'baoding', 'border1938'),
          record(1945, '1945年3月17日报告', 'overlap', '日方据保定交通节点，西部乡村有中共部队活动与护送路径', '谢伟思的报告包括对保定周边的观察，主要根据队伍和被营救飞行员所经过的路线。所附路线图在美国国务院档案中未见。乡间外围线待核。', 'qualified', 'observer'),
          record(1945, '1945年9月', 'restored', '国民政府第十一战区长官司令部进驻，设置行政督察专员公署', '保定同时列作日本部分部队的集中地点。进驻、日军人员集中和随后遣返分属不同事项。', 'documented', 'baoding', 'northSurrender'),
          record(1946, '1946年6月14日', 'held', '国民政府方面的河北省政府迁驻保定', '地方行政沿革记省政府由北平移来，这为城内恢复省级行政提供另一个明确日期。', 'documented', 'baoding')
        ]
      },
      {
        id: 'beiping-city', name: '北平城区', lon: 116.40, lat: 39.91, precision: 'located',
        location: '今北京老城。故宫太和殿为受降地点，城区行政和郊区农村、铁路沿线分别考察。',
        records: [
          record(1937, '1937年7月底—8月', 'occupied', '日军进占北平，随后设伪北平市政府', '中国守军撤离后日军控制城市。伪市政机构开始运作。', 'documented', 'lugou', 'peiping'),
          record(1945, '1945年9月', 'restored', '国民政府军队进驻北平', '此处记军队进驻。各市政机关和产业有各自接收时间，地方武装在郊县的活动仍存在。', 'documented', 'peiping', 'northSurrender'),
          record(1945, '1945年10月10日', 'surrender', '国民政府第十一战区在北平办理正式军队受降', '孙连仲在故宫太和殿受降。平津此前已有部队进驻，日军缴械和撤离仍分批办理。', 'documented', 'northSurrender', 'tientsin1945')
        ]
      },
      {
        id: 'tianjin-city', name: '天津城区与郊区交通', lon: 117.20, lat: 39.13, precision: 'located',
        location: '点示天津中心城区。租界、塘沽港、郊区农村和北宁铁路各段另有实际驻军。',
        records: [
          record(1937, '1937年7月底', 'occupied', '日军进占天津中国市区', '平津战事后天津城区受日军军事控制。租界和外围据点各有其制度状况。', 'documented', 'lugou'),
          record(1945, '1945年10月6日', 'surrender', '天津举行日本军事部队正式受降仪式', '美国驻津领事电报记载仪式日期。美军驻留协办受降和撤运，民政接收在同一时期另行推进。', 'documented', 'tientsin1945'),
          record(1945, '1945年10月30日报告', 'overlap', '天津已有国民政府官员和美军，郊县与铁路控制交错', '领事情报记天津中方接收官员已在岗，市郊发生武装摩擦，向北平及秦皇岛的交通线仍受争夺。部分冲突方的身份为领事判断。', 'qualified', 'tientsin1945')
        ]
      },
      {
        id: 'tsinan-city', name: '济南城区', lon: 117.02, lat: 36.67, precision: 'located',
        location: '旧济南城区，为津浦、胶济铁路交会城市。接收市政府和旧日军驻地的记录互相独立。',
        records: [
          record(1937, '1937年12月27日', 'occupied', '日军进占济南', '原市政府在陷落前撤出，后停止活动。城内控制不涵盖此前和以后在城外活动的抗日力量。', 'documented', 'tsinanOccupied', 'tsinan'),
          record(1945, '1945年8月22日', 'overlap', '国民政府任命的市长入城接管伪市政府，日军仍在城中', '市志记张金铭借日军保护进入市区，在22日办理市政机关接收。军队缴械及撤离另有时间表。', 'documented', 'tsinan'),
          record(1945, '1945年9月9日周报', 'overlap', '市政机构重建，城内仍有受日本方面支援的原伪军驻部', '美国外交档案所载军情周报仍提及济南驻军获得日本方面增援。同期市志记各市政机关陆续组成，两类材料观察层次不同。', 'qualified', 'tsinanSep', 'tsinan'),
          record(1945, '1945年12月27日', 'surrender', '国民政府军方在济南举行正式受降', '李延年接受细川忠康投降。该日比恢复市政机关晚约四个月。仪式与部队随后撤运宜分别阅读。', 'documented', 'tsinanSurrender', 'tsinan')
        ]
      },
      {
        id: 'linyi-old-city', name: '临沂旧城', lon: 118.35, lat: 35.06, precision: 'located',
        location: '点示今临沂兰山区旧城。临沂城防和周围鲁南、滨海根据地各有史料。',
        records: [
          record(1938, '1938年4月21日', 'occupied', '守军后撤，日军攻入临沂旧城', '临沂阻击战和城内日军占领是先后阶段，旧城失守后发生针对居民的暴行。', 'documented', 'linyiOccupied'),
          record(1945, '1945年8月16日以后', 'withdrawn', '日军向枣庄撤出，旧城仍由原伪军守备', '据山东抗日战争纪念馆，日方宣布投降次日离开。城防没有即日交给八路军。', 'documented', 'linyiWithdrawal'),
          record(1945, '1945年9月10—11日', 'captured', '八路军攻入后于11日控制旧城', '10日为破城开战阶段，11日为控制全城的节点。9月在县城重建临沂县政府，归滨海行政区第二专区。', 'documented', 'linyiWithdrawal', 'linyiGovernment')
        ]
      },
      {
        id: 'yancheng-old-county', name: '盐城县城', lon: 120.14, lat: 33.39, precision: 'located',
        location: '点示今盐城市亭湖区旧县城一带。城内军部原址、周边日伪据点和乡村根据地分开阅读。',
        records: [
          record(1941, '1941年1月25日', 'held', '新四军在盐城重建军部', '1月20日发布重建命令，25日举行军部重建。城内驻地与苏北各根据地的分布范围需分别定位。', 'documented', 'yanchengHQ', 'tingchigangMove'),
          record(1941, '1941年7月下旬', 'occupied', '日军进驻县城，新四军领导机关转移', '日军随后在盐城及周边集镇修筑据点。新四军军部和华中局移驻阜宁一带，继续在乡村活动。', 'documented', 'yanchengHQ', 'tingchigang'),
          record(1945, '1945年9月6日', 'overlap', '日本已投降，城内仍由原伪军赵云祥部把持', '新四军第三师劝降函与返正通电可对读。赵部战后接受国民政府改编，仍掌城防，新四军从外围开展交涉。', 'documented', 'yanchengHandover'),
          record(1945, '1945年11月10—11日', 'captured', '协议及守军宣布转向后，新四军与地方机关进城接管', '10日协议签字，11日赵部宣布起义。盐阜工作组接管治安队及档案，盐城县民主政府随后在城内办公。', 'documented', 'yanchengHandover')
        ]
      },
      {
        id: 'funing-old-county', name: '阜宁县城', lon: 119.80, lat: 33.76, precision: 'located',
        location: '点示今江苏阜宁阜城附近旧县城。陈集镇停翅港为县西侧乡村驻地，两点都在当时阜宁一带。',
        records: [
          record(1945, '1945年4月战斗之前', 'occupied', '原日伪体系的守军控制阜宁县城', '县城留有以伪军为主的守备，外围根据地仍有新四军及地方部队活动。', 'documented', 'funingCounty'),
          record(1945, '1945年4月24—26日', 'captured', '新四军第三师及地方部队攻克阜宁县城', '到26日战斗结束，县城及部分外围据点易手。这一节点早于日本8月宣布投降。', 'documented', 'funingCounty')
        ]
      },
      {
        id: 'tingchigang-hq', name: '阜宁停翅港驻地', lon: 119.65, lat: 33.76, precision: 'approximate',
        location: '以今阜宁陈集镇附近定位停翅港村的乡村驻地。地图点位使用镇域估计。',
        records: [
          record(1941, '1941年下半年 · 入驻日期有异', 'held', '由盐城转移的新四军军部在停翅港等阜宁乡村驻地运作', '地方党史纪实记11月10日移驻，现存旧址碑文记8月的说法见访查文章，其中另有9月5日说。军部驻地与全县管辖分别记录。', 'disputed', 'tingchigang', 'tingchigangDates', 'tingchigangPlaque', 'tingchigangSite'),
          record(1942, '1942年12月25日', 'withdrawn', '新四军军部及中共中央华中局离开停翅港', '部队和领导机关转往淮南。撤离的是这些机关，周边各村的守备与组织转移仍可逐地考察。', 'documented', 'tingchigang', 'tingchigangMove'),
          record(1943, '1943年1月10日以后', 'unknown', '军部已抵盱眙黄花塘，停翅港此后驻守未确证', '离村与抵达新址时间有记录，停翅港原址此时由哪支武装驻防，现有两份资料未明确。', 'qualified', 'tingchigangMove')
        ]
      },
      {
        id: 'nanjing-urban', name: '南京城区', lon: 118.80, lat: 32.05, precision: 'located',
        location: '点示南京城中心。总受降地点、日俘营、国民政府市级机关和各区接收不在同一点。',
        records: [
          record(1937, '1937年12月', 'occupied', '日军进占南京，随后扶植伪市政机构', '南京市档案馆所列相关全宗反映城区占领与市政改组。', 'documented', 'nanjingCity'),
          record(1940, '1940年3月', 'occupied', '日军占领延续，南京伪市政府改直隶于汪精卫政权', '该条标记占领下行政隶属的改变，城内仍处日方军事占领。', 'documented', 'nanjingCity'),
          record(1945, '1945年9月9日', 'surrender', '何应钦在南京代表中国战区接受冈村宁次降书', '当日是战区总受降。具体部队解除武装、城市公署接收和战俘遣返各需另查日期。', 'documented', 'nanjingSurrender'),
          record(1945, '1945年9月25日—11月', 'restored', '南京居民向中国方面机关呈报人员伤亡和财产损失', '市民呈文和市政档案记录了具体诉请与接收工作。档案按个案保存，受理、调查和最终处置各有记录。', 'documented', 'nanjingClaims', 'nanjingCity'),
          record(1946, '1946年6月起', 'held', '南京市临时参议会成立调查委员会', '6月23日市临时参议会通过决议，组织人员调查南京大屠杀相关罪行。调查表登记被害人、事发地点和证人等情况，相关材料用于战犯审判。', 'documented', 'nanjingInquiry')
        ]
      },
      {
        id: 'mukden-urban', name: '沈阳城区', lon: 123.43, lat: 41.80, precision: 'located',
        location: '旧奉天市区。以城区表示政务或军队接防。机场、铁路站、战俘营和工业设施按档案另有交接。',
        records: [
          record(1945, '1945年8月16—17日', 'occupied', '日本已宣布投降，日军机关在沈阳仍行使控制', '沈阳战俘营档案整理记盟军营救组17日仍与日军宪兵队交涉。在苏军抵达前，宣布投降未即改换城市防务。', 'documented', 'mukdenAugust'),
          record(1945, '1945年8月19—20日', 'captured', '苏军入沈阳并实施军事控制', '19日苏军进城，翌日到达盟军战俘营。先遣进入、驻军接防和东北各处日军缴械范围有各自进度。', 'documented', 'mukdenAugust'),
          record(1946, '1946年3月12—13日', 'restored', '苏军撤出沈阳，国民政府军进入城区接管', '13日军事小组会议确认苏军已撤并由国民政府军接管城区。《申报》还分别报道12日机场、车站等设施完成交接。', 'documented', 'mukdenMarch', 'mukdenNewspaper')
        ]
      },
      {
        id: 'changchun-urban', name: '长春城区', lon: 125.32, lat: 43.88, precision: 'located',
        location: '伪满洲国首都新京所在城区。分记苏军进入或撤出、行政人员在岗与双方争夺城防。',
        records: [
          record(1945, '1945年8月19日', 'captured', '苏军进入长春，取得城市军事控制', '日方与伪满洲国先前的统治随军事接收终结。战后地方市政人员由谁派驻和是否进入各区需另查。', 'documented', 'changchunNewspaper'),
          record(1946, '1946年4月14日', 'withdrawn', '苏军撤出，国民政府军事代表仍在城中，城防陷入争夺', '《申报》记国民政府方面宣布接防，吉林地方志记东北民主联军同日发动长春战事。声明和当时城防实况分别看。', 'qualified', 'changchunNewspaper', 'changchunApril'),
          record(1946, '1946年4月18日', 'captured', '东北民主联军控制长春城区', '地方志记18日攻克，随后设立方面行政机构。4月23日国共会谈仍讨论长春驻军及退出事宜。', 'documented', 'changchunApril', 'northeastTalks'),
          record(1946, '1946年5月23日', 'captured', '国民政府军进入长春重新控制城区', '次日外交文件记录国民政府军已在23日晨进入长春。此事比苏军撤军晚一个多月。', 'documented', 'changchunMay')
        ]
      }
    ]
  });
})();
