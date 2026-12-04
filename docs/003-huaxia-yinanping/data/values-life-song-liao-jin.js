window.HISTORY_VALUE.push({
  sources: {
    vslTax: ['《宋史·食货志》卷一七四｜户田和夏秋税', 'https://zh.wikisource.org/zh-hant/宋史/卷174'],
    vslRoles: ['施添福｜据宋人材料区分乡村主户与客户', 'https://ir.lib.nycu.edu.tw/bitstream/11536/123225/1/1.pdf#page=12'],
    vslService: ['《宋史·食货志》卷一七七｜差役、募役与助役钱', 'https://zh.wikisource.org/wiki/宋史/卷177'],
    vslStreet: ['孟元老《东京梦华录》卷二｜州桥夜市与汴京街市', 'https://zh.wikisource.org/wiki/東京夢華錄/卷二'],
    vslPainting: ['故宫博物院｜院刊《清明上河图》街市图例与研究', 'https://www.dpm.org.cn/Uploads/File/2020/05/13/u5ebbc4b48778f.pdf#page=19'],
    vslNotes: ['《宋史·食货志》卷一八一｜交子、会子发行及换兑', 'https://zh.wikisource.org/wiki/宋史_(四庫全書本)/卷181'],
    vslNotePlate: ['中国国家博物馆｜南宋会子版', 'https://www.chnmuseum.cn/zp/zpml/201812/t20181218_26121.shtml'],
    vslLiaoFarms: ['《辽史·食货志》卷五十九｜牧养、耕种与农户迁置', 'https://zh.wikisource.org/zh-hant/遼史_(四庫全書本)/卷059'],
    vslXiaContracts: ['史金波｜黑水城西夏文书中的农牧、税役与交易', 'https://www.nopss.gov.cn/BIG5/n1/2017/0329/c219470-29176346.html'],
    vslJinFarms: ['《金史·食货志》卷四十七｜迁入猛安谋克户的授田与租佃', 'https://zh.wikisource.org/zh-hant/金史/卷47'],
    vslBorderMarkets: ['《宋史·食货志》卷一八六｜河北、宋夏和宋金榷场', 'https://zh.wikisource.org/zh-hant/宋史/卷186'],
  },
  lives: [
    {
      id: 'song-liao-jin',
      summary: '从乡里的地主、佃户与役人，走到城中夜市和辽、夏、金的边市。',
      ordered: true,
      sections: [
        { label: '定户与租田｜主户向官交税，佃种者向田主缴租', text: '宋代乡村有田产的人家通常列主户，可以自耕也可以把田出租。多无自家田产的客户中，不少人靠租田。官府田赋与交给田主的佃租是两笔账，客户还有地方性征收或差役，负担要按地看。', sources: ['vslRoles', 'vslTax', 'vslService'] },
        { label: '纳税与当差｜交夏秋两税，改法后有的户改出役钱', text: '官府把田亩和应纳粮、钱或帛列入税籍，乡户还按家产等第分差。衙前负责官仓或押运，可能要赔短少。熙宁募役法由官府拿役钱招人，也向部分原免役的官户、寺观等征助役钱。各地征收范围和减免条件不一。', sources: ['vslTax', 'vslService'] },
        { label: '走上街市｜汴京的买卖沿街，也延伸到夜里', text: '北宋汴京有沿街的店铺和作坊。孟元老记州桥一带夜市有熟食、果品，夏冬所卖也不同。画卷还保留街边商肆与器具，能与笔记对看。文字与画面主要呈现都城街市，郊县摊贩的收入和开市时间仍要另查。', sources: ['vslStreet', 'vslPainting'] },
        { label: '付钱换钞｜交子、会子用在哪里，要看时间和地方', text: '北宋四川常用铁钱，交子便于大额携带和结算，后来由官府设交子务发行。南宋会子先在两浙一带流通，随后扩及其他区域。条文还规定过会子与现钱搭配、破票换领，纸钞能付多少，须看币种、版本与当地规则。', sources: ['vslNotes', 'vslNotePlate'] },
        { label: '各地种粮养畜｜从辽地耕牧到西夏租田、金代授田', text: '辽境有逐水草牧养的人，也有受给牛种、迁去耕种的人户。黑水城西夏文契约见当地居民租地、借粮、买卖牲畜。金廷安置南迁猛安谋克户时，曾在大兴、山东一带核括土地。这几类材料只揭示各地部分农牧家庭。', sources: ['vslLiaoFarms', 'vslXiaContracts', 'vslJinFarms'] },
        { label: '到边市换货｜榷场随议和、交战而开闭', text: '雄州等河北榷场有宋辽商货往来。宋夏在保安军等处以丝帛等换取马羊和其他物产，交战时一度断市。南宋又在盱眙等地设榷场与金境商人交易。官书记经管办法和货单，各类商贩的个别成交还得查票据。', sources: ['vslBorderMarkets'] },
      ],
      links: [
        { label: '看主户、客户和募役法怎样分担', href: '#reading/guided-five-song-tax-service' },
        { label: '看汴京街市的生活场景', href: '#story/northern-song-market' },
        { label: '看契丹辽如何经营诸京与地方', href: '#chapter/expansion-liao-khitan' },
        { label: '看边境贸易为什么随宋辽议和改变', href: '#story/chanyuan-treaty' },
      ],
    },
  ],
});
