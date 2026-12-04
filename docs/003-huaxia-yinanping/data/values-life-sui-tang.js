window.HISTORY_VALUE.push({
  sources: {
    vstSuiRegister: ['《隋书·食货志》｜开皇查户与输籍定样', 'https://zh.wikisource.org/wiki/隋書/卷24#食貨'],
    vstTangRegister: ['《唐会要·籍帐》｜手实、计帐和三年造籍', 'https://zh.wikisource.org/wiki/唐會要/卷085#籍帳'],
    vstTurfan: ['东京国立博物馆｜《树下人物图》背面的716年户籍', 'https://emuseum.nich.go.jp/detail?content_base_id=100830&content_part_id=2&content_pict_id=0&langId=zh&webView=0'],
    vstLand: ['杨际平《中国社会科学》｜唐《田令》与吐鲁番手实录文', 'https://cssn.cn/lsx/lsx_zgs/202210/t20221024_5552505.shtml'],
    vstRent: ['《旧唐书·食货志》｜唐初租、庸、调及免减条文', 'https://zh.wikisource.org/wiki/舊唐書/卷48'],
    vstTwoTax: ['《唐会要·租税上》｜建中两税法和杨炎奏疏', 'https://zh.wikisource.org/zh-hant/唐會要/卷083#租稅上'],
    vstLuZhi: ['陆贽《均节赋税恤百姓六条》｜折纳绢帛与价格', 'https://zh.wikisource.org/wiki/均節賦稅恤百姓六條#其二請兩稅以布帛為額不計錢數'],
    vstMarket: ['《唐六典》卷二十｜两京市署、交易时间和度量', 'https://zh.wikisource.org/wiki/唐六典/卷20'],
    vstCanal: ['《旧唐书·刘晏传》｜江淮粮路、转运和疏浚', 'https://zh.wikisource.org/wiki/舊唐書/卷123#劉晏'],
    vstArmy: ['《新唐书·兵志》｜府兵轮番宿卫与开元募士', 'https://zh.wikisource.org/wiki/新唐書/卷050'],
    vstWheat: ['沙知《跋唐天宝十三载便麦契》｜敦煌P.4053V录文', 'https://nhuwebfile.nhu.edu.tw/UploadedFiles/2023/3/a20eb3ee-88fc-40f0-9093-1cda0ae7b409.pdf#page=3'],
    vstEpitaph: ['中国国家博物馆｜苏谅妻马氏双语墓志拓片', 'https://www.chnmuseum.cn/zp/zpml/201812/t20181218_25729.shtml'],
  },
  lives: [
    {
      id: 'sui-tang',
      summary: '从州县查户读起，继续看领田、纳税、进市与从军怎样改变一家人的日常。',
      ordered: true,
      sections: [
        {
          label: '报户口｜一家人怎样写进州县册',
          text: '隋开皇年间州县实行大索貌阅，核对人口和年龄，高颎又统一定户等的簿册格式。唐代以户家申报的手实为依据，规定每年造计帐、每三年造户籍。吐鲁番一份716年户籍后来被用作画背衬纸，因而保留了当地的一批登记。',
          sources: ['vstSuiRegister', 'vstTangRegister', 'vstTurfan'],
        },
        {
          label: '核田亩｜应受和已受写在不同栏',
          text: '唐代田令分口分田和永业田，田少之地另有减额。640年吐鲁番一份手实记一户应受八十亩，已受只有一亩半。研究者指出，当地的已受田可能把原有田地登记进新制度。簿上亩数有助于看田额差距，实际给了哪块地要查田簿。',
          sources: ['vstLand'],
        },
        {
          label: '交粮布｜从按丁课役到按现居地、户产和田地核税',
          text: '唐初按应课男丁征粮租和织物调，正役常额二十日，可依规定折织物代役。安史之乱后旧籍越发难用，780年两税法把租庸调等并入两税，按现居列册，依户产和田地计征，夏秋缴纳。陆贽的奏议指出，绢价下跌时，同一钱额可能要折更多绢，单户负担仍需实缴账验证。',
          sources: ['vstRent', 'vstTwoTax', 'vstLuZhi'],
        },
        {
          label: '去市上谋生｜两京管秤斗，江淮粮靠水路进关中',
          text: '《唐六典》规定两京市署校验秤斗，按鼓声开市、按钲声散市。刘晏整顿漕运时，又指出近县丁男要疏浚河道，船粮方能从江淮输往关中。市场条例和转运奏报写下做买卖、运粮的条件，小贩一天赚多少、船工怎样计酬还要查地方账。',
          sources: ['vstMarket', 'vstCanal'],
        },
        {
          label: '有人离家从军｜轮番宿卫逐渐改由招募补充',
          text: '府兵平时归乡耕作，按番赴京宿卫。开元年间番役难以为继，张说请募人宿卫，长期驻防的地方军也逐渐壮大。杨炎后来奏称，有戍卒死不报、旧籍仍留名，官府据名向家属追收租庸的情况。军制说明如何调人，奏疏写的是留乡家属可能遇到的负担。',
          sources: ['vstArmy', 'vstTwoTax'],
        },
        {
          label: '看谁留下姓名｜借麦契写期限，墓志记家世',
          text: '敦煌一纸754年的借麦契记龙兴观缺种粮，约定八月还麦，逾期可用车牛等抵偿。苏谅妻马氏的双语墓志留下家族来历。契约可查当事人约定了什么，还麦与否需另有收讫凭据。墓志可补个人身份，缺少立志条件的家庭很少以同样方式留下姓名。',
          sources: ['vstWheat', 'vstEpitaph'],
        },
      ],
      links: [
        { label: '看隋唐户籍、领田和纳税流程', href: '#reading/guided-sui-tang-fields-tax' },
        { label: '看安史之乱后州镇和财政如何调整', href: '#chapter/research-middle-late-tang' },
        { label: '看运河怎样连起水路和沿线劳动', href: '#culture/culture-sui-canal-work' },
        { label: '读吐鲁番留下的绢借贷纠纷', href: '#culture/culture-turpan-merchant-case' },
      ],
    },
  ],
});
