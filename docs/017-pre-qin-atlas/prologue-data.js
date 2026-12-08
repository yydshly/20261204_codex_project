window.PRE_QIN_PROLOGUE = (() => {
  const riverGroups = {
    yellow: {
      rivers:["yellow-upper","yellow-middle","yellow-lower","wei","fen"],
      routes:[["黄河","青藏高原","河口镇","桃花峪","渤海"]],
      reaches:[["yellow-upper","上游",104.12,36.25],["yellow-middle","中游",110.55,37.9],["yellow-lower","下游",116.24,35.8]],
      pins:[["source","源区 · 青藏高原",96.164,35.13],["mouth","入海 · 渤海",119.033,37.803],
        ["pass","河口镇",111.14,40.25],["pass","桃花峪",113.35,34.96]]
    },
    yangtze: {
      rivers:["yangtze-upper","yangtze-middle","yangtze-lower","min","han","gan"],
      routes:[["长江","青藏高原","宜昌","湖口","东海"]],
      reaches:[["yangtze-upper","上游",101.37,27.5],["yangtze-middle","中游",114.0,30.15],["yangtze-lower","下游",119.1,31.85]],
      pins:[["source","源区 · 青藏高原",90.795,34.3],["mouth","入海 · 东海",122.13,31.24],
        ["pass","宜昌",111.28,30.7],["pass","湖口",116.22,29.73]]
    },
    huai: {
      rivers:["huai"], routes:[["淮河","桐柏山","洪泽湖","三江营汇入长江"]],
      pins:[["source","源头 · 桐柏山",113.31,32.38],["mouth","汇入 · 长江",119.616,32.354],
        ["pass","洪泽湖",118.44,33.24]]
    },
    liao: {
      rivers:["liao"], routes:[["辽河水系","西拉木伦河、老哈河","西辽河","辽河","辽东湾"]],
      pins:[["source","西拉木伦河",117.209,42.592],["source","老哈河",118.55,41.12],
        ["pass","汇成西辽河",120.758,43.423],["mouth","入海 · 辽东湾",122.156,40.702]]
    },
    pearl: {
      rivers:["pearl"], routes:[["珠江水系","西江、北江、东江","珠江三角洲","南海"]],
      pins:[["source","西江上游 · 南盘江",103.922,25.879],["mouth","入海 · 珠江三角洲",113.32,22.13]]
    },
    coast: {
      rivers:["qiantang","fujian-min"],
      routes:[["钱塘江","新安江、兰江","富春江","杭州湾"],["闽江","南平汇流","福州","东海"]],
      pins:[["source","新安江方向",117.785,29.707],["mouth","杭州湾",121.24,30.31],
        ["source","南平 · 闽江干流起点",118.18,26.65],["mouth","闽江口 · 东海",119.68,26.03]]
    }
  };

  const stages = [
    {
      id:"scope", name:"范围与地形", title:"先看范围，再读年代",
      bounds:[89,19,127,46], focus:[89,20,126,45],
      labels:[["黄河",112,37],["长江",109,30.5],["淮河",117,33.4],["辽河",123,43.3],["珠江",111,23]],
      lines:[
        "先看全图。浅色轮廓是今天中国的地理参照。虚线框是这套导览主要观察的区域。",
        "朱色是前二百二十一年秦统一的主体范围。进入年代后，政权范围随时间变化。更早的遗址会用地点和活动区来读。",
        "现代河线帮助我们定位。河道与海岸会随时间改变，古人看到的地貌也在变化。"
      ]
    },
    {
      id:"yellow-upper", name:"黄河上游", title:"从青藏高原到河套", group:"yellow",
      motion:"yellow-upper",
      bounds:[94,32,114,42.5], rivers:["yellow-upper"],
      labels:[["黄河源区",96.5,35.35],["甘青河谷",103,36.1],["河套",108,41.2],["河口镇",111.14,40.25]],
      sites:[["qijia","齐家文化"],["aluchaideng","阿鲁柴登"]],
      lines:[
        "黄河从青藏高原向东，经过甘青河谷，又折向北，绕过河套。",
        "按现代分段，到内蒙古的河口镇为上游。甘青的齐家文化与河套的阿鲁柴登墓葬，会在后文分别出现。"
      ]
    },
    {
      id:"yellow-middle", name:"黄河中下游", title:"晋陕峡谷、关中与华北平原", group:"yellow",
      motion:["yellow-middle","yellow-middle","yellow-lower"],
      bounds:[105,32,121,41.3], rivers:["yellow-middle","yellow-lower","wei","fen"],
      emphasis:[["yellow-middle","wei"],["wei","fen"],["yellow-lower"]],
      labels:[["河口镇",111.14,40.25],["晋陕峡谷",110.48,37.2],["桃花峪",113.35,34.96],["渭河",108.5,34.52],["汾河",111.4,36.6],["渤海",119.8,38.5]],
      sites:[["zhouyuan-shang","周原"],["erlitou","二里头"]],
      lines:[
        "河口镇到郑州附近的桃花峪是黄河中游。干流穿过晋陕峡谷，在潼关一带接纳从关中来的渭河。",
        "山西的汾河也流进黄河。渭河两岸的关中平原便于耕作。周原在关中，二里头在更东的河洛。",
        "桃花峪以下是下游，今天经华北平原入渤海。黄河下游经历过改道，先秦河道要结合史料和考古判断。"
      ]
    },
    {
      id:"yangtze-upper", name:"长江上游", title:"从高原峡谷到四川盆地", group:"yangtze",
      motion:"yangtze-upper",
      bounds:[89,25,114,36], rivers:["yangtze-upper","min"],
      labels:[["长江源区",91.65,34.3],["金沙江",99.4,27.7],["四川盆地",105.3,30.8],["岷江",103.5,29.7],["宜昌",111.28,30.7]],
      sites:[["dujiangyan","都江堰"]],
      lines:[
        "长江从青藏高原走来。金沙江穿过深谷，到宜宾接上从岷山流下的岷江。",
        "宜昌以上算上游。长江穿过四川盆地和三峡。后面讲都江堰时，会看岷江怎样向成都平原供水。"
      ]
    },
    {
      id:"yangtze-east", name:"长江中下游", title:"江汉、湖泊与太湖平原", group:"yangtze",
      motion:["yangtze-middle","yangtze-middle","yangtze-lower","yangtze-lower"],
      bounds:[108,24.8,123.4,34], rivers:["yangtze-middle","yangtze-lower","han","gan"],
      emphasis:[["yangtze-middle","han"],["yangtze-middle","gan"],["yangtze-lower"],["yangtze-lower","yangtze-middle"]],
      labels:[["宜昌",111.28,30.7],["汉水",111.95,32.02],["洞庭湖",112.91,29.09],["鄱阳湖",116.0,29.1],["湖口",116.22,29.73],["赣江",115.3,27.1],["东海",122.35,31.18]],
      sites:[["shijiahe","石家河"],["dayangzhou","新干大洋洲"],["liangzhu","良渚"]],
      lines:[
        "长江从宜昌到江西湖口是中游。汉水汇入长江，洞庭湖和鄱阳湖接纳南来的支流。",
        "江汉平原有石家河。赣江通向鄱阳湖，沿江还能找到新干大洋洲的青铜遗存。",
        "湖口以下是下游。再向东看，太湖平原的良渚留下稻作和水利工程的证据。",
        "河流也把城邑连成水路。后面看到鄂君启节，就能读到楚人用什么凭证运输货物。"
      ]
    },
    {
      id:"huai", name:"淮河", title:"黄河与长江之间的河网", group:"huai",
      motion:"huai",
      bounds:[111.8,30.8,121.4,35.6], rivers:["huai","yangtze-lower","yellow-lower"],
      emphasis:[["huai"],["huai"]],
      labels:[["桐柏山",113.31,32.38],["淮河",115.55,32.40],["洪泽湖",118.44,33.24]],
      sites:[["jiahu","贾湖"],["chu-shouchun","寿春"]],
      lines:[
        "淮河在黄河和长江之间，发源于桐柏山，向东流入低平的河湖地区。今天的下游水路经历过长期变化。",
        "上游支流一带的贾湖留下稻、鱼骨和骨笛。战国后期楚国迁都寿春，淮河流域又成为列国竞争的舞台。"
      ]
    },
    {
      id:"liao", name:"西辽河与老哈河", title:"辽西山地与北方河谷", group:"liao",
      motion:["liao-sources","liao-downstream"],
      bounds:[116.2,39.8,125.2,45.3], rivers:["liao"],
      labels:[["西拉木伦河",118.2,43.28],["老哈河",119.48,41.75],["西辽河",121.75,43.46],["辽河",123.1,42.4]],
      sites:[["xinglongwa","兴隆洼"],["dadianzi","大甸子"],["xiaoheishigou","小黑石沟"]],
      lines:[
        "往北看。西拉木伦河和老哈河汇成西辽河，河谷连接着辽西山地与内蒙古东部。",
        "从兴隆洼的村落，到大甸子的彩陶和小黑石沟的青铜器，这些遗存串起北方几段不同的地方历史。"
      ]
    },
    {
      id:"pearl", name:"珠江水系", title:"岭南的河谷与工艺", group:"pearl",
      motion:"pearl",
      bounds:[103.5,21.2,116.7,26.2], rivers:["pearl"],
      labels:[["右江",107.55,23.57],["西江",111.01,23.46],["北江",113.05,24.06],["东江",115.3,23.83],["珠江口",113.86,22.25]],
      sites:[["guogailing","锅盖岭"],["shixia","石峡"],["yingang","银岗"]],
      lines:[
        "南边的珠江水系由西江、北江、东江等组成。右江所在的河谷，经郁江与西江水系相连。",
        "右江有锅盖岭铜鼓，北江一带有石峡玉器，东江有银岗窑场。后面会沿河谷对照岭南各地的工艺。"
      ]
    },
    {
      id:"coast", name:"东南沿海", title:"钱塘江、闽江与河口生活", group:"coast",
      motion:"coast",
      bounds:[116.3,25,123.1,31.6], rivers:["qiantang","fujian-min"],
      labels:[["钱塘江",120.08,30.1],["杭州湾",121.24,30.31],["闽江",118.51,26.54],["闽江口",119.58,25.97]],
      sites:[["jingtoushan","井头山"],["tanshishan","昙石山"]],
      lines:[
        "东南沿海还有各自流向海湾的河流。钱塘江经杭州湾入海，福建的闽江穿过山地，在福州以东入海。",
        "河口和近岸水域提供了食物，也提供了制工具的材料。井头山的贝壳遗存和昙石山的贝器，会在后面分别看到。"
      ]
    },
    {
      id:"yuanmou", name:"进入时间线", title:"第一站，从云南元谋出发", group:"yangtze",
      bounds:[98.5,24.4,104.2,28.2], rivers:["yangtze-upper"],
      labels:[["金沙江",102.02,26.4]], sites:[["yuanmou","元谋盆地"]],
      lines:[
        "记住这些河谷、盆地和海岸的位置。现在把地图转到金沙江南侧的云南元谋盆地。",
        "这里出土了两枚古人类门齿。接下来，从约一百七十万年前的元谋，开始沿时间向前走。"
      ]
    }
  ];

  const sources = [
    ["中国科学院地理资源所 · 黄河及河段","https://www.igsnrr.cas.cn/cbkx/kpyd/zgdl/cnszy/202009/t20200910_5692424.html"],
    ["长江经济带 · 长江干流及支流","https://cjjjd.ndrc.gov.cn/zoujinchangjiang/jingjishehuifazhan/201907/t20190713_941469.htm"],
    ["中国科学院大学 · 淮河流域","https://agri.ucas.ac.cn/index.php/en/gkd1/2022-09-15-04-03-38/1150-2023-05-19-01-18-44"],
    ["生态环境部 · 淮河下游入江与入海水道","https://www.mee.gov.cn/ywdt/gsgg/gongshi/wqgs_1/201703/W020210318391131563655.pdf#page=546"],
    ["辽宁省生态环境厅 · 西辽河水系","https://sthj.ln.gov.cn/sthj/hjgl/hjjc/jcdt/227200CD0E4B49AFA7DA80419E8C5C02/index.shtml"],
    ["水利部珠江水利委员会 · 珠江流域","https://www.pearlwater.gov.cn/zwgkcs/slghn/202107/P020250710618710531201.pdf"],
    ["福建省水利厅 · 闽江","https://slt.fujian.gov.cn/ztzl/lsfzhzz/hhgk/201705/t20170508_3044908.htm"],
    ["浙江省水利厅 · 钱塘江流域","https://slt.zj.gov.cn/module/download/downfile.jsp?classid=0&filename=6fe4c39647df44bfa0cd188457766b16.pdf#page=8"],
    ["中国国家博物馆 · 鄂君启节","https://www.chnmuseum.cn/zp/zpml/kgfjp/202110/t20211026_251851.shtml"],
    ["中国社会科学院 · 黄河河道与文明变迁","https://www.cssn.cn/dkzgxp/zgxp_zgshkx/2021nd2q/202208/t20220822_5479763.shtml"]
  ];

  // Keep voice cues and map steps in the same order without adding a historical stop.
  return {id:"map-prologue",stages,riverGroups,sources,steps:stages.flatMap(stage => stage.lines)};
})();
