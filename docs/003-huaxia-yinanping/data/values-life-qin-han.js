window.HISTORY_VALUE.push({
  sources: {
    vqhHanWen: ['《汉书·文帝纪》｜农事、田租与刑罚调整', 'https://zh.wikisource.org/wiki/漢書/卷004'],
    vqhHanJing: ['《汉书·景帝纪》｜田租、傅籍和吴楚七国之乱', 'https://zh.wikisource.org/wiki/漢書/卷005'],
    vqhHanFood: ['《汉书·食货志》｜西汉前期减免田租', 'https://zh.wikisource.org/wiki/漢書/卷024上'],
    vqhHanKings: ['《汉书·诸侯王表》｜王国封地与行政权的变化', 'https://zh.wikisource.org/wiki/漢書/卷014'],
    vqhZhangTomb: ['李均明｜张家山二四七号汉墓《二年律令》的年代与内容', 'https://www.lsqn.cn/discover/KAOG/200703/106951.html'],
    vqhLevyCompare: ['秦汉兴徭比较研究｜录岳麓秦简与张家山汉简徭律释文（第1、2页）', 'https://www.sinoss.net/uploadfile/2016/0519/20160519070720905.pdf#page=1'],
    vqhClothing: ['中研院史语所｜居延汉简《昌邑国田卒衣用簿》', 'https://museum.sinica.edu.tw/collection/20/item/1016/'],
  },
  lives: [
    {
      id: 'qin-han',
      summary: '从县与乡的经办人读起，对照人怎样入籍、田租怎样核、该谁出工。',
      ordered: true,
      sections: [
        { label: '县归谁管｜秦多由郡管县，汉还有王国的县', text: '秦的迁陵县属洞庭郡，里耶公文能看到县廷、乡与上级的信息往来。汉保留县乡的经办层级，地方则有郡和诸侯王国。武帝时的长沙国临湘县都乡也留下田租簿。所在政区变了，乡里核田、计租和经手文书仍可查。', sources: ['rmLiye', 'vqhHanKings', 'qhHanTaxLedger'] },
        { label: '登记户籍｜先记谁住在一户，再分别造册', text: '里耶南阳里户版记下蛮强的爵位、妻儿和户里一名记为「臣」的人。张家山汉简要求乡将户籍、田地和田租等簿籍分类上呈县廷，用印封存。秦户版显示个案记了谁，汉初律文说明怎样交册，两种材料都看不到一家人的全部负担。', sources: ['qhHouseholdBoard', 'qhHouseholdReading', 'qhHanRegisters'] },
        { label: '交田租｜应收、免租、实际入仓各有凭据', text: '里耶一对秦代粮券可对上乡里交给仓方的一批租粟米。文景时期有减免，哪里的田因何免租还得看具体账目。武帝时临湘都乡租簿先列垦田，再扣除符合条件的免租田，最后核算应纳额。应收数要与实际交接凭据另作核对。', sources: ['qhGrainPair', 'vqhHanFood', 'qhHanTaxLedger'] },
        { label: '服徭役｜乡里负责征发，官吏派错也要担责', text: '派错劳力或擅自征用车牛，秦汉律文都追究经办官吏。岳麓秦简有按二甲处罚的条文，张家山汉简的相近规定则罚金四两。谁在某年被调去做工、去了几天，还要看个人名籍和工期。', sources: ['vqhLevyCompare', 'vswLabor'] },
        { label: '再看戍守｜边地也要为出役者记账', text: '居延出土的《昌邑国田卒衣用簿》登记了田卒和领用的衣物。它让人看到，出役到了边郡，还要有人登记和发放补给。边地屯田、戍守跟本县做工各有记录，不能据其中一种推算所有人的役期。', sources: ['vqhClothing', 'vqhLevyCompare'] },
        { label: '后世承接｜孙吴县乡仍要按人、按田核账', text: '三国孙吴的长沙走马楼简中，有记承田人、田数与应缴项目的《嘉禾吏民田家莂》。把这类文书接到秦汉租券和租簿之后，能看出县乡清查、逐项记录的做法继续存在。征收项目、田的类别和计算方式还要各自核对。', sources: ['jrWuTally', 'qhGrainPair', 'qhHanTaxLedger'] },
      ],
      links: [
        { label: '接着看一批田租怎样验收入仓', href: '#reading/guided-qin-register-grain' },
        { label: '看政令怎样在秦县廷传递', href: '#reading/guided-law' },
        { label: '接着读孙吴怎样登记户和田', href: '#culture/culture-wu-field-slips' },
      ],
    },
  ],
});
