window.MOBILITY_LAND_SCENARIOS = [
  {
    id: 'mountain-grain', name: '山路运粮', rule: '路由宽变窄，粮食也要由整车变成小包', image: 'wood-ox',
    context: '《三国志》记载蜀汉出祁山、出斜谷先后使用木牛和流马。后世川藏茶马古道留下了另一个交接例子。茶包由背夫从雅安运到康定，重新包装后再交给马、牛驮运。',
    choice: '谷地宽缓段适合成批车运。山径仍容驮队时，可改把粮分挂在牲畜两侧。有连续轮迹的窄路可推小车，到了陡阶或急弯再换人背。',
    relayNote: '这是按路况设计的接力示意。史书记录了木牛、流马的使用年份和行军方向，具体换装地点、运量与器具形制仍有待考证。',
    tools: [
      {
        id: 'shoulder-carry', label: '步行背负或肩挑',
        how: '把粮分成手提、肩背或肩挑的小份。用扁担时，将两篮重量尽量配平。',
        why: '可以踏过车轮跨不过的坡坎。背负占道更窄，适合只能徒步的路段。',
        limit: '需要更多趟次和休整。担杆和粮篮会摆动，急弯、贴壁山路或台阶常得换成背负。',
      },
      {
        id: 'donkey-pack', label: '马、骡或驴驮粮',
        how: '分装粮袋，配重后固定在驮具两侧，由人沿可通行的山径牵领。',
        why: '牲畜背上直接承重，省去了车轴和车身的宽度，也减轻人背的负担。',
        limit: '粮袋要留出会车和转弯的空间。陡阶、滑坡、草料和水源都可能限制驮队。',
      },
      {
        id: 'han-wheelbarrow', label: '独轮车走连续窄道',
        how: '把粮放在轮轴附近，推车人握长把向前推，同时扶稳左右平衡。',
        why: '重量有一部分落到轮上，只用一条轮迹，比宽车更容易过窄口。',
        limit: '泥地、断坎和连续台阶会截断轮迹。过陡坡时，人仍要扶车、控速。',
      },
      {
        id: 'wood-ox', label: '木牛与流马的史书记载',
        how: '231 年出祁山用木牛，234 年由斜谷出用流马。裴松之注保存了构件和尺寸文字。',
        why: '记载把两种器具放在蜀汉运粮的情境里，前方补给是它们的实际任务。',
        limit: '现有文献支持其运粮用途。确切外形、轮数、动力和负重仍待考证。',
      },
      {
        id: 'ox-cart', label: '牛车接谷外平缓段',
        how: '把袋粮装上车台，牛在前牵引，车轮与轮轴承托货重。',
        why: '在有足够路宽的谷底或山口大道，一趟能合运更多粮，减少重复往返。',
        limit: '车辕和车身都要留出转弯空间。宽路一旦变成陡窄山径，往往需要卸车。',
      },
    ],
    relay: [
      {id: 'ox-cart', title: '宽路先批运', handoff: '在能通车的平缓路段把袋粮装上牛车，送到山口或谷地可停靠、卸货的地点。'},
      {id: 'donkey-pack', title: '山口换装', handoff: '从车台卸下粮袋，改扎两侧重量相近的驮包。路面仍连续时，也可换独轮车走短段。'},
      {id: 'shoulder-carry', title: '陡窄处换人背', handoff: '牲畜或轮车过不了台阶、急弯时，再把大包装分给背夫，带到下一处可卸货的地点。'},
      {id: 'liu-ma', title: '到落脚处再归集', handoff: '把各批粮重新归集后按需分送。读斜谷用流马的展签，可以对照史书记下的前方补给困难。'},
    ],
    sources: [
      {label: '《三国志·诸葛亮传》· 木牛、流马与行军补给', url: 'https://zh.wikisource.org/wiki/%E4%B8%89%E5%9C%8B%E5%BF%97/%E5%8D%B735'},
      {label: '清华大学科学博物馆 · 木牛流马的机械史与复原分歧', url: 'https://tsm.tsinghua.edu.cn/?p=6705'},
      {label: '四川博物院数字展 · 汉代酿酒画像砖与独轮货车', url: 'https://artsandculture.google.com/story/kwXhEJTp4eK4LA?hl=zh-CN'},
      {label: '中国博物馆协会 · 茶马古道联展中的背夫与康定换装', url: 'https://www.chinamuseum.org.cn/detail.html?contentId=8794&id=12'},
    ],
  },
  {
    id: 'flat-freight', name: '平地运货', rule: '宽硬路面能用大车，窄巷和店门再换小车', image: 'handcart',
    context: '故宫藏《清明上河图》让人看到北宋汴京的城门、街市和多种运具。唐代牛车模型和更早的乌尔四轮车图像，用来比较单轴与双轴怎样承载。',
    choice: '平整大道有利于轮车成批运货。车身越大，越需要转弯、掉头和卸货空间。到城门、街角或台阶，往往改用小车或肩挑分送。',
    relayNote: '图卷把车马、人力小车和行人画在同一城市空间。下面按路宽变化排出一次分货示意，乌尔图像则提供跨地区的车轴结构对照。',
    tools: [
      {
        id: 'shoulder-carry', label: '步行挑担',
        how: '把袋包或篮筐挂在担杆两端，穿过车道旁的人群，直接送到门内。',
        why: '启动和卸货快，能走台阶和窄门，适合最后一段和少量多点送货。',
        limit: '每趟承载有限，时间长了容易疲劳。成批搬运要多人配合或多次往返。',
      },
      {
        id: 'handcart', label: '人推小货车',
        how: '把货放在低车台上，由轮轴承重，推车人用长把出力和调整方向。',
        why: '比挑担更适合把一批货集中穿过街巷，又能在店铺之间多次停靠。',
        limit: '门槛、软泥和拥堵会拖慢短驳。货堆得过高，也会挡视线或影响平衡。',
      },
      {
        id: 'ox-cart', label: '两轮牛车',
        how: '牛拉车辕前进，一根横轴和两侧轮子承托车厢，货要在轴前后分配。',
        why: '适合在可滚行的大路上运成批货，布置比多轴大车紧凑，也能用来载人。',
        limit: '车身前后仍靠配重与车辕约束。行驶较慢，加上牲畜后，窄口难以调头。',
      },
      {
        id: 'four-wheel-wagon', label: '双轴四轮车',
        how: '车台落在前后两根轴上，四个轮分担车重，由前方牲畜牵引。',
        why: '较长车台前后均有支点，便于承托成批货物或体积较大的物件。',
        limit: '多一根轴会增重。弯道还要处理前后轮走向差异，需要更开阔的路和转弯空间。',
      },
    ],
    relay: [
      {id: 'han-wheelbarrow', title: '把散货归到装车点', handoff: '用独轮小车把几处的货归到较宽的装车处，按目的地分拣成批。'},
      {id: 'ox-cart', title: '装上畜力车走干路', handoff: '把归集的货分布在车台上。路幅和场地能容下大车时，可采用较长的双轴车。'},
      {id: 'handcart', title: '进城后换小车短驳', handoff: '在城门外或较宽的街口卸下多批货，改用小车送入各自的街巷和店口。'},
      {id: 'shoulder-carry', title: '挑进门内', handoff: '车到不了窄门、台阶或柜台时，把货重新分成可背可挑的小份，由人送到收货处。'},
    ],
    sources: [
      {label: '故宫博物院 · 《清明上河图》卷与多种运具', url: 'https://www.dpm.org.cn/collection/paint/228226.html'},
      {label: '中国国家博物馆 · 青白釉瓷牛车与古代应用', url: 'https://www.chnmuseum.cn/zp/zpml/kgfjp/202111/t20211116_252237.shtml'},
      {label: '大英博物馆馆藏图像 · 乌尔嵌饰板', url: 'https://artsandculture.google.com/asset/7gGnYlXZRuvAAA'},
      {label: '《安纳托利亚研究》· 早期四轮车模型与比较', url: 'https://www.cambridge.org/core/journals/anatolian-studies/article/abs/group-of-terracotta-wagon-models-from-southeastern-anatolia/7E51FC63C4A76BF9ACD6F5958C3B5C92'},
    ],
  },
];
