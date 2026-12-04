window.HISTORY_VALUE.push({
  rulerGroups: {
    qin: '秦',
    'western-han': '西汉',
    xin: '新朝',
    transition: '两汉之际的争立',
    'eastern-han': '东汉',
  },
  sources: {
    vqhXiaoHe: ['《史记·萧相国世家》｜萧何收秦律令图书', 'https://zh.wikisource.org/wiki/史記/卷053'],
    vqhHanWu: ['《汉书·武帝纪》｜武帝时期诏令和纪事', 'https://zh.wikisource.org/wiki/漢書/卷006'],
    vqhZhuFu: ['《史记·平津侯主父列传》｜主父偃谈诸侯分封子弟', 'https://zh.wikisource.org/wiki/史記/卷112'],
    vqhFinance: ['《史记·平准书》｜军费与盐铁、货币等财政措施', 'https://zh.wikisource.org/wiki/史記/卷030'],
    vqhLuntai: ['《汉书·西域传》所载轮台诏｜古籍影印本', 'https://upload.wikimedia.org/wikipedia/commons/8/8e/SSID-12341201_%E5%85%A8%E4%B8%8A%E5%8F%A4%E4%B8%89%E4%BB%A3%E7%A7%A6%E6%BC%A2%E4%B8%89%E5%9C%8B%E5%85%AD%E6%9C%9D%E6%96%87_%E7%A7%A6%E6%96%87_%E5%8D%B71_%E6%BC%A2%E6%96%87_%E5%8D%B71-7.pdf#page=122'],
    vqhQueenMother: ['《太平御览》卷三十一引《汉武帝内传》｜武帝与西王母', 'https://zh.wikisource.org/zh-hant/太平御覽/0031'],
  },
  rulers: [
    {
      id: 'qin-shihuang', era: 'qin-han', dynasty: 'qin', order: 10,
      name: '秦始皇', period: '秦 · 前221年称帝，前210年去世', role: '嬴政，统一六国后推广郡县与共同尺度',
      summary: '要让新占地区由同一朝廷管理，秦始皇选择任官设郡县，并用统一尺度核计物资。征调越能跨地区运作，家庭也越容易受到大型工程和戍守的影响。',
      sections: [
        { label: '做了什么', text: '前221年秦灭六国，嬴政称始皇帝。秦把战国时已有的郡县推向新占地区，由朝廷控制地方主要官职的任免，也颁布统一度量衡的诏令。国家据此让远近官署能按共同尺度收发物资。', sources: ['vfQinAnnals', 'vfQinPlate', 'rmLiye'] },
        { label: '为什么这样做', text: '《史记》记载，丞相王绾主张封皇子镇守遥远地区。李斯以周代诸侯相攻为教训，主张设郡县、让地方官听命于朝廷。始皇采纳后者。朝廷要解决的是新领土如何服从同一套命令。', sources: ['vfQinAnnals'] },
        { label: '影响与限制', text: '迁陵县留存的公文和田租券说明，县乡能按手续移交、核对一批粮。国家的征调也加重了民户负担，修筑宫室、陵墓与边地戍守都需要人手。影响延续到汉的有县廷和文书办法，秦朝本身很快在继承危机和起事中瓦解。', sources: ['rmLiye', 'qhGrainPair', 'vfQinAnnals'] },
      ],
      evidence: [
        { kind: '传说怎么讲', text: '《史记·秦始皇本纪》写徐市（徐福）上书，声称海上有蓬莱等神山和仙人，秦廷派人出海。这段记录可以用来理解求仙为什么进入宫廷决策，方士所说的神山和仙药仍是传说。', sources: ['vfQinAnnals'] },
        { kind: '史书与古籍', text: '司马迁在西汉记下统一之初关于分封和郡县的争论，也为重大工程、巡视和官员上议留下线索。上议中的理由与出土县档所见的办事过程，需要分别核对。', sources: ['vfQinAnnals', 'rmLiye'] },
        { kind: '出土简牍与器物', text: '国博收藏的双诏版保存始皇发布的统一量制诏文和二世补刻。湖南里耶的秦简来自迁陵县廷，其中有实际办理的公文和账券。一个材料显示朝廷发布了什么，另一个显示县吏怎样办事。', sources: ['vfQinPlate', 'rmLiye', 'qhGrainPair'] },
      ],
      links: [
        { label: '读秦郡县如何接管地方', href: '#chapter/research-qin-empire' },
        { label: '对照秦汉县乡怎样经办户、田、役', href: '#life/qin-han' },
      ],
    },
    {
      id: 'han-gaozu', era: 'qin-han', dynasty: 'western-han', order: 40,
      name: '汉高祖刘邦', period: '西汉 · 前202—前195年在位', role: '楚汉战争后建立汉朝，实行郡国并行',
      summary: '刘邦保留县乡办事体系，同时以封王安置盟友和宗室。他让部分离散人口归县复业，封国与中央之间也留下长期的权力难题。',
      sections: [
        { label: '做了什么', text: '刘邦于前202年在楚汉战争获胜后称帝。朝廷直接管理一部分郡县，也设有诸侯王国。《汉书》记他让战乱中避居山泽、未登记的人回原属县，恢复原有爵位、田宅，重新登记和生活。', sources: ['vfHanGaoDown', 'vqhXiaoHe'] },
        { label: '为什么这样做', text: '楚汉战争中，刘邦要借各路将领与诸侯的力量，也依靠萧何经营关中供给。战后继续使用郡县，可以接收地方的户口、粮秣和文书。封王则用于安排战时盟友和皇室的地位，两种做法同时存在。', sources: ['vfHanGaoUp', 'vfHanGaoDown', 'vqhXiaoHe'] },
        { label: '影响与限制', text: '县廷体系帮助汉在战争后恢复行政。高祖朝后来削夺多位异姓王，改封多位刘氏宗亲，王国仍能在地方掌握资源。这套安排留给继任者的难题，是怎样利用宗室巩固皇位，又防止王国力量威胁朝廷。', sources: ['vfHanGaoDown', 'rmHanshu'] },
      ],
      evidence: [
        { kind: '传说怎么讲', text: '《史记·高祖本纪》把刘邦斩白蛇写成赤帝之子战胜白帝之子的异事。故事把逐鹿结果和受命观念连起来。可以追查这一叙事怎样塑造开国者形象，具体遇蛇经过无同期记录可核。', sources: ['vfHanGaoUp', 'rmShiji'] },
        { kind: '史书与古籍', text: '《史记》记刘邦进关后以约法三章安抚关中人，也记萧何收存秦朝的律令、图书。一个说的是入关时的承诺，另一个说明新政权接收了既有的行政工具。', sources: ['rmShiji', 'vqhXiaoHe', 'vfHanGaoUp'] },
        { kind: '出土简牍与器物', text: '张家山汉简《二年律令》所系年代通常指吕后二年，晚于刘邦。《户律》已有把户籍、田地和租籍分类上呈县廷的条文，反映汉初怎样用律令整理县务。条文不能逐一认定为高祖个人制定。', sources: ['qhHanRegisters', 'vqhZhangTomb'] },
      ],
      links: [
        { label: '读楚汉战争和建国经过', href: '#story/chu-han-struggle' },
        { label: '看西汉郡国怎样并行', href: '#chapter/research-western-han' },
      ],
    },
    {
      id: 'han-wudi', era: 'qin-han', dynasty: 'western-han', order: 110,
      name: '汉武帝刘彻', period: '西汉 · 前141—前87年在位', role: '削弱诸侯王权力，经营边地并筹长期军费',
      summary: '推恩让诸侯王的封地随分封子弟逐步缩小。使团、边防和河西经营借驿站与粮运连成长期事务，也把支出和征调带到郡县、作坊和家庭。',
      sections: [
        { label: '做了什么', text: '武帝允许诸侯王分封子弟为侯，逐步分割王国力量。他派张骞出使，汉军与匈奴多次交战，并在河西设置郡县和邮驿。朝廷也设博士弟子等制度，为官学培养和选送人才开辟渠道。', sources: ['vqhHanWu', 'vqhZhuFu', 'rmXuanquan'] },
        { label: '为什么这样做', text: '主父偃认为强大的王国仍可能与中央对抗，建议通过分封子弟逐步缩小王国。边地用兵还要长期供应军粮、军马、屯戍和驿传。面对持续的开支，朝廷加强铸币管理，经营盐铁，扩大可直接调配的财政来源。', sources: ['vqhZhuFu', 'vqhFinance', 'rmXuanquan'] },
        { label: '影响与限制', text: '河西郡县和驿路后来支持了边防、使节和商旅。劳役、输送和战争也不断耗费人力物资。晚年的轮台诏拒绝继续向轮台屯田的提议，提到不再额外扰民。它可说明一次政策调整，查其他边地活动还需各自的记录。', sources: ['rmXuanquan', 'vqhFinance', 'vqhLuntai'] },
      ],
      evidence: [
        { kind: '传说怎么讲', text: '后出的《汉武帝内传》讲七月初七西王母降临。宋代《太平御览》仍引录这段故事。它留下的是后世把武帝与求仙、节日传说相联系的文本线索。', sources: ['vqhQueenMother'] },
        { kind: '史书与古籍', text: '《史记》录下主父偃为何建议让王国分封子弟，也写经营盐铁前后的财政压力。《汉书·西域传》则保留轮台诏。奏议、财政策略和晚年诏令各回答不同阶段的问题。', sources: ['vqhZhuFu', 'vqhFinance', 'vqhLuntai'] },
        { kind: '出土简牍与器物', text: '武帝时期长沙国临湘都乡的垦田租簿先列垦田，扣除免租田，再记应收额。河西悬泉简则可用于追查较长时期内驿站的路线和运营。两地文书分别留下钱粮核算和维持交通的记录。', sources: ['qhHanTaxLedger', 'rmXuanquan'] },
      ],
      links: [
        { label: '看张骞两次出使西域', href: '#story/zhang-qian-west' },
        { label: '读武帝时的边地与财赋', href: '#chapter/research-western-han' },
      ],
    },
  ],
});
