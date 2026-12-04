(() => {
  const shenyang = ['国家档案局·九一八事变与日军进占沈阳的档案', 'https://www.saac.gov.cn/zt/zslhda70/list.html'];
  const mukden = ['美国外交档案·1931年9月20日驻沈阳总领事报告', 'https://history.state.gov/historicaldocuments/frus1931v03/d21'];
  const tanggu = ['《塘沽停战协定》第一至四条·国际联盟译本，由美国外交档案重刊', 'https://history.state.gov/historicaldocuments/frus1931-41v01/d92'];
  const handover = ['中国国家博物馆·黄郛为解决华北危局主持的对日交涉', 'https://www.chnmuseum.cn/yj/xscg/xslw/201812/t20181224_36325.shtml'];
  const easternHebei = ['美国外交档案·1935年11月25日通州成立冀东防共自治委员会的报告', 'https://history.state.gov/historicaldocuments/frus1935v03/d394'];
  const eastBulletin = ['国家图书馆藏《冀东政府公报》1936年第1期影印', 'https://upload.wikimedia.org/wikipedia/commons/0/08/NLC404-01J003102-31864_%E5%86%80%E6%9D%B1%E6%94%BF%E5%BA%9C%E5%85%AC%E5%A0%B1_1936%E5%B9%B41%E6%9C%9F.pdf#page=1'];
  const japaneseGarrisons = ['国防部·卢沟桥事变前日军在丰台与通县的扩张', 'https://www.mod.gov.cn/gfbw/tp_214132/tsjs/4914973.html'];
  const council = ['美国外交档案·1935年12月18日冀察政务委员会成立报告', 'https://history.state.gov/historicaldocuments/frus1935v03/d457'];
  const lugou = ['中国第二历史档案馆·卢沟桥事变及1937年华北文电', 'https://www.saac.gov.cn/zt/2014-08/22/content_63610.htm'];
  const beiping = ['北京市人大常委会《北京市情》·南京国民政府到日伪统治时期的北平', 'https://www.bjrd.gov.cn/fwhd/bjrdzz/2025n/d4q/202504/P020250430617612170883.pdf#page=65'];
  const tongzhouClash = ['日本亚洲历史资料中心·1937年通州事变日方军档，档号C11110691000', 'https://www.jacar.archives.go.jp/das/meta/C11110691000'];
  const tongzhouArchive = ['北京市通州区档案馆抗战展·引1937年《大公报》通县报道', 'https://xinwen.bjd.com.cn/content/s68a2e4f3e4b0221b9beba15e.html'];
  const record = (year, date, status, holder, detail, certainty, ...sources) => ({ year, date, status, holder, detail, certainty, sources });

  window.ConflictAtlas.studies.push({
    id: 'north-china-1931-1937',
    title: '九一八至七七：沈阳、通州与北平的控制变化',
    summary: '从沈阳遭日军进占，读到塘沽停战后通州所处的撤军线、通州与北平两套地方机构的形成，以及1937年桥城交战和北平失守。1933年协定涉及军队、核查和地方治安，见通州记录。点位标出有资料可核的城镇和桥城，具体乡县逐处另考。',
    events: ['manchuria-invasion', 'great-wall-tanggu-1933', 'lugou-beiping-tianjin-1937'],
    archives: [
      { title: '撤军线与治安区条文', description: '第一条列举中方撤军线的十个地名，第二、三条规定日军核查和回撤安排，第四条把两线之间的治安交予中方警察。十个地点的线图见《热河失守、长城抗战与塘沽停战协定》档案。', sources: [tanggu, handover] },
      { title: '通州与北平的两套机关', description: '可把通州的冀东自治委员会成立报告、公报，与北平的冀察政务委员会成立报告对读。任命、所在地与实际影响范围各有证据。', sources: [easternHebei, eastBulletin, council] }
    ],
    sites: [
      {
        id: 'tongzhou-1933', name: '通州（通县旧城）', lon: 116.66, lat: 39.91, precision: 'approximate',
        location: '今北京市通州区老城一带。塘沽协定列名地，后来也是冀东防共自治委员会驻地。',
        records: [
          record(1933, '1933年5月31日 · 塘沽协定签字', 'proposed', '通州列入中方正规军的撤军线', '第一条规定中方军队退至延庆、昌平、高丽营、顺义、通州、香河、宝坻、林亭口、宁河、芦台连线以西以南。日军可核查，确认后按约回撤长城线。长城以南、撤军线以北和以东的区域按第四条由中方警察维持治安。条文规定的是驻军与治安安排。', 'documented', tanggu),
          record(1933, '1933年停战后 · 协定执行', 'proposed', '中方以警察和接收机关办理治安与善后', '北平政务整理委员会参与交涉。地方接收、警队编制和日军实际撤离仍经反复商议。现有记录说明战区内的执行机制，通州各处驻点和交接日仍待核。', 'qualified', tanggu, handover),
          record(1935, '1935年11—12月 · 冀东机构设立与改组', 'captured', '日方扶植的冀东防共自治机构在通州办公', '殷汝耕等在通州成立冀东防共自治委员会，12月改称冀东防共自治政府。公报可见其机关名义。此点表示机构驻地，周围各县的日常控制须分别查证。', 'documented', easternHebei, eastBulletin, beiping),
          record(1936, '1936年 · 冀东机构与日军据点', 'overlap', '通州同时存在冀东自治机关和日军据点', '现存公报记录冀东自治机关的运作。中方军史记载日军于9月先后进占丰台、通县。当地政务、驻军和乡村控制分别核对，图点以通县旧城为参照。', 'qualified', eastBulletin, japaneseGarrisons),
          record(1937, '1937年7月29—30日 · 通州事件', 'contested', '冀东保安队倒戈，通州一度再度交战', '冀东保安队攻击日军守备队及特务机关，随后撤离。交战与其后的报复均波及当地平民。日方军档和中方报刊、展览对事件的记录各有口径，此处暂以城区交火范围示意。', 'qualified', tongzhouClash, tongzhouArchive)
        ]
      },
      {
        id: 'beiping-1937', name: '北平城区', lon: 116.40, lat: 39.91, precision: 'approximate',
        location: '今北京市中心城区。点示城市政治与市政机构，城外军营与桥城另有记录。',
        records: [
          record(1933, '1933年6月 · 停战后交涉', 'held', '中方机关仍在北平办公', '北平政务整理委员会6月17日成立，推动长城以南的接收交涉。设在北平的中方机关持续运行，接收目标地区的执行进度须查地方档案。', 'documented', handover),
          record(1935, '1935年12月18日 · 冀察政务委员会成立', 'held', '国民政府体系下的冀察政务委员会设于北平', '宋哲元主持冀察政务委员会。北平是冀察方面的政治据点，通州另有日本扶植的冀东机构。两处并看可以辨认华北地方权力的不同安排。', 'documented', council, beiping),
          record(1937, '1937年7月底至8月 · 北平失守', 'occupied', '第二十九军主力撤出，日军进占北平城区', '7月下旬日军在北平周边扩大进攻，宋哲元于7月29日撤往保定。日军控制城区，8月成立日方控制下的市政府。城市的沦陷和市政机关换属各有时间。', 'documented', lugou, beiping)
        ]
      },
      {
        id: 'lugou-wanping-1937', name: '卢沟桥与宛平城', lon: 116.21, lat: 39.85, precision: 'located',
        location: '今北京市丰台区永定河畔。桥和宛平城相邻，在区域图上合为一点。',
        records: [
          record(1937, '1937年7月7—8日 · 卢沟桥事变', 'contested', '第二十九军守卫宛平，日军进攻桥城附近', '日军要求进宛平搜查，中方守军拒绝，桥城附近发生交火。国家档案局公布有当时中央来往电报。其后的局部交涉及日军增援，见平津战事档案。', 'documented', lugou),
          record(1937, '1937年7月底 · 平津战事扩大', 'occupied', '桥城战事扩大后落入日军控制', '随着平津守军撤离，日军逐渐控制该处。桥头和宛平城的逐处进退时点不同，地图合点只表达桥城一带的总体变化。', 'qualified', lugou, ['宛平县城失守经过考·依据日军战斗详报及影像', 'https://dangshi.people.com.cn/n/2014/0331/c85037-24778065.html'])
        ]
      },
      {
        id: 'shenyang-1931', name: '沈阳城区', lon: 123.45, lat: 41.80, precision: 'approximate',
        location: '今辽宁省沈阳市老城区。柳条湖、北大营在城区东北，档案记载的事变现场与进城地点分开。',
        records: [
          record(1931, '1931年9月18—19日 · 九一八事变', 'occupied', '日本关东军进占沈阳', '日军制造柳条湖铁路爆炸，进攻北大营，次日进占沈阳城。驻沈阳美国总领事报告也记录了19日凌晨日军包围旧城。此处标出日军占领向华北扩展以前的东北节点。', 'documented', shenyang, mukden)
        ]
      }
    ]
  });
})();
