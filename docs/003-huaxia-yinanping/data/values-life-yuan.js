window.HISTORY_VALUE.push({
  sources: {
    vyuTax: ['《元史·食货志》卷九十三｜税粮、科差与前期钞法', 'https://zh.wikisource.org/wiki/元史/卷093'],
    vyuCoinReform: ['《元史·食货志·钞法》｜至正改钞与元末物价', 'https://www.shidianguji.com/book/HY2140/chapter/1mbcckwfdl0sf'],
    vyuNote: ['中国国家博物馆｜至元通行宝钞实物与版面', 'https://www.chnmuseum.cn/zp/zpml/hb/202208/t20220804_256875.shtml'],
    vyuWharf: ['泉州市人民政府｜石湖码头考古和宋元水陆转运', 'https://www.quanzhou.gov.cn/zfb/xxgk/ztxxgk/ggwhty/whssml/202305/t20230516_2880596.htm'],
    vyuCeramics: ['泉州市人民政府｜屈斗宫等窑址与德化瓷的运输', 'https://www.quanzhou.gov.cn/gastronomy/ch/qzgk/syzc/202412/t20241222_3120611.htm'],
    vyuMarket: ['《元史·食货志》卷九十四｜商税与市舶', 'https://zh.wikisource.org/wiki/元史/卷094'],
    vyuInlandContracts: ['杜建录｜黑水城元代雇身、合伙与揽脚契约', 'https://www.nopss.gov.cn/n1/2016/0908/c219470-28700003.html'],
  },
  lives: [
    {
      id: 'yuan',
      summary: '从户帖上的身份和应役记录，看一家人的粮、钱与活计怎样安排。',
      ordered: true,
      sections: [
        { label: '造册定籍｜家口和产业登记后，官府按旧册核户计', text: '北方先查户，江南归元后另行抄户、发户帖。民户、军户、匠户、站户各有相应役务。湖州户籍记漆匠王万四家人的姓名、年岁及牛屋。江西杨继生应服军役还是民役，官府则翻查他的旧册，按收养家庭的民籍定差。', sources: ['yhHouseholdLaw', 'yhWangRegister'] },
        { label: '先算税粮，再看差发｜南北税制、行业役务有别', text: '北方一些地方按丁或地核粮，并有丝料、包银，江南多沿用夏秋税，各地折纳办法不同。军户可能出兵或贴助，匠户可能进局做工或交成品。军、站、匠户有时也被派公共差事，是否减免要核对当时条文。', sources: ['vyuTax', 'yhArmy', 'yhArtisanLaw', 'yhGeneralService'] },
        { label: '到驿站当差｜备马备船、供客吃住都要人手', text: '陆驿有马牛，水驿用船，部分驿站还须给过往使者供食。湖州德清的沈万伍仍住原处，却被编作杭州站马的贴户，要分担站马差。法规和户籍能查明谁被编去，添换马匹花费、耽误多少农工还需驿站账。', sources: ['yhPostStations', 'yhShenRegister'] },
        { label: '带钞买东西｜纸钞改换以后，面额和购买力要分开看', text: '元廷发行中统钞和至元宝钞，规定新旧钞的换算并设置换钞机构。元末再改钞法，《元史》记京师战乱中有持钞仍买不到粮的情形，一些地方转以物货交易。宝钞实物可看面额，具体买了多少仍要对读当地市价。', sources: ['vyuTax', 'vyuCoinReform', 'vyuNote'] },
        { label: '从窑口到码头｜瓷工、承运人和船工接手不同一段', text: '元代德化屈斗宫留下窑炉、作坊和瓷器。德化瓷可经陆路和晋江水系运往泉州。石湖码头的石阶、缆孔呈现靠船与装卸的条件。遗址能把产地、运输和外港连起来，装卸工是否按件领钱还要查工账。', sources: ['vyuCeramics', 'vyuWharf'] },
        { label: '把货带进内陆市集｜有人合伙，也有人受雇运货', text: '黑水城元代契约留下内陆居民合伙和揽脚的记录，揽脚就是承运并收取运费。《元史》另记多地设课税所，买卖货物要按例纳商税。契约见当事人怎么合作，税法见官府如何收取，个别市集的货价和小商收入仍需另查。', sources: ['vyuInlandContracts', 'vyuMarket'] },
      ],
      links: [
        { label: '看四类户计怎样定税派役', href: '#reading/guided-yuan-household-tax-service' },
        { label: '看宝钞上能读出什么', href: '#culture/culture-yuan-paper-currency' },
        { label: '看元代南粮怎样送到大都', href: '#story/yuan-grand-canal' },
        { label: '从泉州港追到内陆窑场', href: '#culture/culture-quanzhou-ports-kilns' },
      ],
    },
  ],
});
