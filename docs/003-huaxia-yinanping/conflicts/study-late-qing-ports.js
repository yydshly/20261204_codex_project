(() => {
  const nanjing = ['《南京条约》第三、十二条·割让香港岛及撤军条件', 'https://zh.wikisource.org/zh-hans/南京条约'];
  const hongKong = ['E. J. Eitel《Europe in China》第九章·穿鼻交涉与英军登岸', 'https://en.wikisource.org/wiki/Europe_in_China/Chapter_9'];
  const ratification = ['《虎门条约》序文·1843年在香港交换批准书', 'https://zh.wikisource.org/zh-hans/虎門條約'];
  const dinghai = ['舟山市政府·两次定海保卫战及英军撤离', 'https://zjjcmspublic.oss-cn-hangzhou-zwynet-d01-a.internet.cloud.zj.gov.cn/jcms_files/jcms1/web2785/site/attach/0/cb01e2b07d574bd7968d99024e031045.pdf'];
  const chusan = ['英国外交部条约总录·1846年舟山撤退条约', 'https://treaties.fcdo.gov.uk/awweb/pdfopener?did=64138&md=1#page=3'];
  const tianjin = ['1885年《中法会订越南条约十款》第九款英译·美国外交档案', 'https://history.state.gov/historicaldocuments/frus1885/d264'];
  const taiwan = ['台湾文化部典藏·孤拔纪念物拓本及法军撤出纪年', 'https://collections.culture.tw/Object?RNO=MTk1ODAwMTAwMjA%3D&SYSUID=107'];
  const japan = ['日本亚洲历史资料中心·《马关条约》签署本', 'https://www.jacar.go.jp/english/exhibition/jacarbl-fsjwar-e/main/18950417/index.html'];
  const weihai = ['日本亚洲历史资料中心·威海卫战事、受降和议和公文', 'https://jacar.go.jp/exhibition/jacarbl-fsjwar-j/about/p004.html'];
  const britishLease = ['英国外交部·1898年《订租威海卫专条》', 'https://treaties.fcdo.gov.uk/data/Library2/pdf/1898-TS0014.pdf'];
  const liaodong = ['日本亚洲历史资料中心·辽东退还、俄军进驻和租借年表', 'https://www.jacar.go.jp/exhibition/glossary/gaichitonaichi/table/history2.html'];
  const russianLease = ['美国外交档案·转录1898年《中俄旅大租地条约》', 'https://history.state.gov/historicaldocuments/frus1898/d112'];
  const portsmouth = ['美国外交档案·《朴次茅斯和约》第三、五、六条', 'https://history.state.gov/historicaldocuments/frus1905/d915'];
  const december = ['《会议东三省事宜正约》·清廷同意转让旅大租借权', 'https://zh.wikisource.org/zh-hant/會議東三省事宜正約'];
  const record = (year, date, status, holder, detail, ...sources) => ({year, date, status, holder, detail, certainty:'documented', sources});

  window.ConflictAtlas.studies.push({
    id:'late-qing-ports',
    title:'晚清沿海与边地据点的占领、撤军与租借交接',
    summary:'对照1840—1905年六个港城和驻军据点。每个圆点只表示该地有据可核的年份，未收录年份留白。条约签署、批准、撤兵和当地机关接手分别记录。',
    events:['first-opium-war','zhoushan-opium-war','sino-french-taiwan','first-sino-japanese-war','weihai-yellow-sea','taiwan-yiwei-handover-1895','russo-japanese-war-manchuria'],
    archives:[
      {title:'占领、撤军与割让',description:'把《南京条约》第三、十二条和1885年中法条约第九款合读。香港岛的割让条文、定海的担保驻军、基隆和澎湖的战后退兵分别发生。',sources:[nanjing,chusan,tianjin]},
      {title:'担保占领与租借各有文书',description:'威海卫的日军担保驻军与英国租借来自不同条约。旅大另有俄租、日军占领、日俄议定权利转让与清廷同意等阶段。',sources:[japan,britishLease,russianLease,portsmouth,december]}
    ],
    sites:[
      {
        id:'weihaiwei',name:'威海卫',lon:122.12,lat:37.51,precision:'approximate',
        location:'今山东威海湾一带。刘公岛、港口与沿岸炮台在此合点，租地范围另见条约。',
        records:[
          record(1895,'1895年2月 · 战场失守','occupied','日军取得威海卫军港及周边据点','日军攻取岸上炮台，北洋舰队被困港内，威海卫守军随后交出基地。',weihai),
          record(1895,'1895年4月及其后 · 和约担保驻军','occupied','日军按和约第八款继续驻威海卫','和约把威海卫列作履约担保，日方在赔款保障落实前续驻。港区继续由日军掌握。',japan,weihai),
          record(1898,'1898年 · 日军撤出','withdrawn','日本结束担保驻军','日方退出威海卫。英方随后接收，租界的范围和条件由清英另签专条。',weihai,britishLease),
          record(1898,'1898年7月 · 清英专条签订','leased','英国租借威海卫','专条列出刘公岛、湾中岛屿与沿岸地带并规定管治权。它的法律依据与此前日军驻守不同。',britishLease)
        ]
      },
      {
        id:'port-arthur',name:'旅顺口',lon:121.24,lat:38.81,precision:'located',
        location:'今辽宁大连旅顺口一带。港址用于辨认驻军和条约阶段，租借范围还包括大连湾等地。',
        records:[
          record(1894,'1894年11月 · 旅顺失守','occupied','日本军队占领旅顺','清军未守住军港，日军取得旅顺要塞。此时尚未签订和约。',liaodong,weihai),
          record(1895,'1895年11月及其后 · 另约退还','restored','辽东按另约退还清廷','《马关条约》原定割让辽东。三国干涉后，清日另订退还文书，日方退出在辽东所占地区。',japan,liaodong),
          record(1897,'1897年12月 · 俄舰进驻','occupied','俄军进入旅顺口、大连湾','俄军先行进入两港，数月后才签订旅大租借条约。',liaodong),
          record(1898,'1898年3月 · 签订俄租条约','leased','俄国租借旅顺口与大连湾','中俄约定租借，俄方掌握租境军政管治。条文保留清朝主权，同时规定租境内的实际安排。',russianLease,liaodong),
          record(1905,'1905年1月 · 俄军投降后','occupied','日本军队取得旅顺','俄方守军投降，日军进入港区。军事易手发生在议和转让之前。',liaodong,portsmouth),
          record(1905,'1905年9—12月 · 租借权转让','leased','俄方权利转给日本，清廷随后同意','日俄和约第五条约定旅大租借权转让，并以中国政府同意为条件。清日十二月另行签约，承认交接安排。',portsmouth,december)
        ]
      },
      {
        id:'hong-kong-island',name:'香港岛',lon:114.15,lat:22.28,precision:'located',
        location:'图点在今港岛上环一带，接近英军登岸及升旗地点。九龙和新界另有条约。',
        records:[
          record(1841,'1841年1月 · 英军登岸','occupied','英国军队占据香港岛','义律公布交涉条件，英军在岛上登陆。穿鼻交涉条款未获双方政府批准。',hongKong),
          record(1842,'1842年8月 · 《南京条约》第三条','ceded','签约规定香港岛割让英国','英军此前已据港岛。此条记载法定权利变化，与登岸时间和换约时间分开。',nanjing,hongKong),
          record(1843,'1843年6月 · 交换批准书','ceded','清英换约，英国殖民行政继续建置','《虎门条约》序文记录了《南京条约》批准书在香港交换的时间。军事进驻、正式签字与换约分别发生于三个年份。',ratification,nanjing)
        ]
      },
      {
        id:'dinghai',name:'定海城',lon:122.11,lat:30.02,precision:'approximate',
        location:'今浙江舟山市定海老城一带。岛上各处营地与舟山群岛其他岛屿另查。',
        records:[
          record(1840,'1840年7月 · 初次进占','occupied','英国军队占领定海','英舰抵达舟山，英军夺取定海城。城内官署与战场的实际控制随之变化。',dinghai),
          record(1841,'1841年初 · 英军第一次撤出','restored','清军、地方机关复入定海','穿鼻交涉期间英军退离，清朝得以重新据守。此阶段延续到同年秋英军再次进攻。',dinghai),
          record(1841,'1841年10月 · 再度失守','occupied','英国军队再次进入定海','清守军在第二次定海战事中失利，英军再占州城和附近要点。',dinghai),
          record(1842,'1842年8月 · 和约约定暂留','occupied','英国依撤军条款暂驻舟山','《南京条约》第十二条把舟山暂驻与赔款、通商安排的落实相连。舟山没有列入割让条款。',nanjing),
          record(1846,'1846年 · 撤离舟山','restored','清朝恢复定海管辖','清英完成撤兵交涉，英军退出。地方记载与英国条约总录均可用来辨认交接时间。',dinghai,chusan)
        ]
      },
      {
        id:'keelung',name:'基隆港',lon:121.745,lat:25.132,precision:'approximate',
        location:'今台湾基隆港区。记录针对有据的港区据点，台湾本岛其他地方的管辖不据此推定。',
        records:[
          record(1884,'1884年10月 · 法军进占港区','occupied','法军取得基隆港区据点','法军以港区为据点，同清军在周边继续交战。',taiwan),
          record(1885,'1885年6月 · 法军退出','restored','清朝恢复基隆管辖','第九款约定法军停止海上搜查并退出基隆。法军实际于同月下旬离开。',tianjin,taiwan),
          record(1895,'1895年6月 · 文据签署与港城易手','captured','日军取得基隆港城','《马关条约》将台湾列入割让范围，日军随后控制基隆。6月2日台澎交接文据在基隆外海签署。',japan,['中研院台湾史研究所档案馆·台澎交接文书', 'https://archives.ith.sinica.edu.tw/collections_con.php?no=166'])
        ]
      },
      {
        id:'penghu-magong',name:'澎湖妈宫',lon:119.568,lat:23.567,precision:'approximate',
        location:'今台湾澎湖马公港与旧城附近。点位用于辨认列岛主要驻守据点。',
        records:[
          record(1885,'1885年3月 · 法军占领妈宫','occupied','法军进占澎湖港口及据点','法军夺取妈宫，以港湾补给舰队。这一占领早于天津签约。',taiwan,tianjin),
          record(1885,'1885年7月 · 法军撤离澎湖','restored','清朝恢复澎湖管辖','天津条约规定撤兵期限，实际撤出延至七月下旬，两项时间分别见条文与撤军纪年。',tianjin,taiwan),
          record(1895,'1895年3月 · 日军入占','occupied','日本军队先占妈宫等地','日军在签订《马关条约》前已在澎湖驻兵。',japan,['澎湖县政府·澎湖地方沿革', 'https://www.penghu.gov.tw/ch/home.jsp?id=10174']),
          record(1895,'1895年4—6月 · 割让并办交割','ceded','澎湖依条约及交接文据转由日本管治','《马关条约》将澎湖列入割让范围，双方另派员办理交接。此阶段与3月的军事占领分别列记。',japan,['中研院台湾史研究所档案馆·台澎交接文书', 'https://archives.ith.sinica.edu.tw/collections_con.php?no=166'])
        ]
      }
    ]
  });
})();
