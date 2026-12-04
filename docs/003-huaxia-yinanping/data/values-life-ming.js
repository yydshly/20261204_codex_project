window.HISTORY_VALUE.push({
  sources: {
    vmiYellowRegister: ['徽州税文化博物馆｜万历年间黄福祥、黄天仁户黄册底籍', 'https://www.chinatax.gov.cn/chinatax/c103143/c5251301/content.html'],
    vmiFishRegister: ['徽州税文化博物馆｜万历九年鱼鳞清册', 'https://www.chinatax.gov.cn/chinatax/c103143/c5251302/content.html'],
    vmiMingTax: ['《明史·食货志》｜里甲、匠役与一条鞭法', 'https://zh.wikisource.org/wiki/明史/卷78'],
    vmiCixiTaxes: ['《天启慈溪县志》卷三｜民田按亩科米、科银', 'https://www.shidianguji.com/book/NGJ89241199901870225050/chapter/1lmwbq08yl267'],
    vmiMilitaryRegisters: ['《大明会典》卷一百三十七｜军士缺伍与补役', 'https://www.shidianguji.com/zh/book/CADAL02088024/chapter/1lddggvku2n7k'],
    vmiArtisanDuties: ['《大明会典》卷一百八十九｜住坐、轮班与班匠银', 'https://www.shidianguji.com/zh/book/CADAL02088024/chapter/1lddgk9it0xsf'],
    vmiFamilyDivision: ['国家档案局｜明代徽州江氏家族分家阄书图版', 'https://www.saac.gov.cn/mowcn/cn/c100509/202110/395f43ce50154c70aeca8d598160ff5e.shtml'],
    vmiContracts: ['安徽大学《徽学》｜明代徽州契尾及典卖条文', 'https://huixue.ahu.edu.cn/_upload/article/files/10/e4/2d2c47104eb4b76b908b9c21821e/bc7ede7c-23ae-4a50-abf5-fce047f1421a.pdf#page=3'],
    vmiSongjiang: ['《正德松江府志》卷四｜本地风俗、纺织与布品', 'https://www.shidianguji.com/zh/book/CADAL02050865/chapter/1l87a90kaxkhs'],
    vmiCotton: ['宋应星《天工开物·乃服》｜棉花加工与织布', 'https://www.shidianguji.com/zh/book/7565147975920386074/chapter/1lijrlbezb02u'],
    vmiPotteryWork: ['中研院近代史研究所刊｜明代景德镇的外来雇工与窑业', 'https://www.mh.sinica.edu.tw/MHDocument/PublicationDetail/PublicationDetail_702.pdf#page=10'],
  },
  lives: [
    {
      id: 'ming',
      summary: '从户、田和差役三本账看一家人的负担，再看分家、卖布和进窑场怎样改变生计。',
      ordered: true,
      sections: [
        { label: '登户与记田｜按户查人，按号找田', text: '万历时，祁门黄福祥、黄天仁两户的黄册底籍把户口、田产和税粮逐次记账，用旧管、新收、开除、实在核对增减。鱼鳞清册改从地块查起，记地号、面积、四至和业主。两种册籍要合读，才能追到一户买卖或分家后谁名下有田、谁在册上承粮。', sources: ['vmiYellowRegister', 'vmiFishRegister'] },
        { label: '轮差与完粮｜有人值年，有人筹银', text: '明初里甲定期轮值，里长、甲首要催办钱粮和差事。后来一条鞭法归并不少赋役，一些差事由官府收银雇人。拿到的若主要是粮，折银的部分还要卖粮或另筹银钱。天启《慈溪县志》同时列科米和科银，具体应交什么要看地方定额。', sources: ['vmiMingTax', 'vmiCixiTaxes'] },
        { label: '军户与匠户｜谁接着去服役', text: '军籍由家户承续，卫所正军缺伍时，官府按例查在营军丁、家属与原籍可否补役。匠户也多沿袭役籍，住坐匠在指定场所上工，轮班匠按期赴役。成化年间已准愿交银的轮班匠以银代班，嘉靖又定征解班匠银。家中谁实际出役，还得对名册和补役文书。', sources: ['vmiMilitaryRegisters', 'vmiArtisanDuties', 'vmiMingTax'] },
        { label: '买卖、出典与分家｜契纸写下怎样分', text: '徽州歙县芳坑江氏留下三件分家阄书，可以对照各房分到的家产。黟县一件明代契尾则写孙达买下有地号的两亩地，赴县验契纳税。遇到出典，是否准赎、如何赎，要看契上如何写。留存契纸多见立契、管产者，谁耕种和怎样分工还要找租约、账簿。', sources: ['vmiFamilyDivision', 'vmiContracts'] },
        { label: '住在松江｜家里能纺织，镇上有布卖', text: '《正德松江府志》记当地多从事纺织，并列出三梭布等产品。《天工开物》把去棉籽、弹松棉絮、纺线与织布分开记录。衣料可留家里用，布匹也可进入市镇交易。要算一家靠织布挣多少，还得知道棉料从哪里来、织成几匹、按什么价格卖。', sources: ['vmiSongjiang', 'vmiCotton'] },
        { label: '到景德镇做工｜作坊开窑才有活', text: '明代景德镇的民窑也吸引外地人来找活。《明世宗实录》记有乐平人到浮梁做工，歉岁缺食，继而发生与当地居民的冲突。用工地点、外来工身份和缺粮时的处境可以从文书记载中看到。不同窑场如何发给工钱和口粮，还需雇约与账簿。', sources: ['vmiPotteryWork'] },
      ],
      links: [
        { label: '按一户人和一块田读黄册、纳粮与服役', href: '#reading/guided-ming-registers-whip-tax' },
        { label: '看徽州契纸怎样留下田、山与屋的去向', href: '#culture/culture-ming-huizhou-contracts' },
        { label: '接着读景德镇御器厂、民窑与工序', href: '#chapter/expansion-ming-workshops-and-craft-knowledge' },
      ],
    },
  ],
});
