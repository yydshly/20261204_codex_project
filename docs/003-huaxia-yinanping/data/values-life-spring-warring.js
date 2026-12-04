window.HISTORY_VALUE.push({
  sources: {
    vswCrops: ['《第四纪研究》｜海岱地区先秦农业，含邾国故城春秋样本', 'https://www.sciengine.com/DSJYJ/doi/10.11928/j.issn.1001-7410.2019.01.14'],
    vswLuTax: ['《左传·宣公十五年》｜鲁国初税亩', 'https://ctext.org/chun-qiu-zuo-zhuan/xuan-gong-shi-wu-nian/zhs'],
    vswFields: ['云梦睡虎地秦简《田律》释文｜报灾、受田与刍稿', 'https://zh.wikisource.org/zh-hans/睡虎地秦簡/田律'],
    vswLabor: ['云梦睡虎地秦简《徭律》释文｜征发、工役及计役', 'https://zh.wikisource.org/wiki/睡虎地秦簡/徭律'],
    vswLetters: ['湖北省博物馆｜黑夫、惊的家信木牍', 'https://hbww.org.cn/zhujian/p/5381.html'],
    vswLettersContext: ['武汉市人民政府｜馆藏黑夫家书的出土位置与内容', 'https://3g.wuhan.gov.cn/zjwh/whrw/202511/t20251114_2678391.shtml'],
  },
  lives: [
    {
      id: 'spring-warring',
      summary: '庄稼怎么种，田地怎么计征，出工和从军又要准备什么。',
      ordered: true,
      sections: [
        { label: '种地｜看地方物产和能否用上水渠', text: '山东邾国故城的春秋样本有粟、黍、麦、稻和豆类。战国后期，《史记》记秦在成都平原引江水溉田。能接到渠水的田地可以借水灌溉。不同地方有哪些作物、何时用水，须分别看种子遗存与渠系。', sources: ['vswCrops', 'reCanals', 'reDujiangyan'] },
        { label: '交税｜先认准哪里的田、交什么', text: '前594年，鲁国记下「初税亩」，把田亩纳入征税。较晚的秦简《田律》规定按所受田计征，每顷交刍三石、稿二石，也就是饲草和禾秆，未开垦的田也计。粮食田租另有账目，鲁、秦的规定要分开读。', sources: ['vswLuTax', 'vswFields', 'qhGrainPair'] },
        { label: '出工｜官府调人，工期也要算清', text: '睡虎地秦简《徭律》记有征发人手修筑邑内墙垣的规定。墙垣没满规定期限便损坏，条文要求返工，返工不计入徭役时间。这项规定让我们看到县吏要核工期，应役者也可能花更多日子离开家中生产。', sources: ['vswLabor', 'reShuihudi'] },
        { label: '从军｜一封家信里的衣物和钱', text: '云梦睡虎地四号墓出土士兵黑夫、惊的家信。两人在淮阳一带从军，写信向家里求衣物和钱。信里看得见在外的士卒怎样向家人求援，衣物能否寄到、其他士卒领了多少给养，材料还无法回答。', sources: ['vswLetters', 'vswLettersContext'] },
        { label: '接到秦汉｜县乡簿籍留下更多办事痕迹', text: '统一后，里耶秦简留有乡里交田租、县仓接收的两份粮券。到西汉，长沙的田租簿还能区分垦田和免租地再计应纳数。可以追到后来县乡怎样用簿籍申报、核收，也能查出免租与应纳在账上分列。', sources: ['qhGrainPair', 'qhHanRegisters', 'qhHanTaxLedger'] },
      ],
      links: [
        { label: '从种田和兵役回看列国变法', href: '#value/spring-warring' },
        { label: '从战国秦的编户读到申报垦地', href: '#reading/guided-warring-registers-land' },
      ],
    },
  ],
});
