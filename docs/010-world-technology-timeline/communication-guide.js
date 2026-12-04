window.TECH_COMMUNICATION_GUIDE = {
  topics: {
    records: '记录、编码与存储',
    wires: '有线与电话',
    radio: '无线电与广播',
    computers: '电脑与联网',
    mobile: '手机与移动网',
  },
  chapters: [
    {
      id: 'records', title: '把信息留下来并复制出去', label: '文字与印刷', range: '约公元前3200年—15世纪中叶',
      intro: '泥板、纸和印版处理的是同一个基础问题。说过的话、交易与知识怎样留存，怎样做出多份，再由不同地点的人阅读。',
      events: {
        records: ['uruk-clay-tablets', 'fangmatan-paper', 'arabic-paper-866', 'diamond-sutra', 'bi-sheng-movable-type', 'jikji-metal-type', 'gutenberg-bible'],
      },
    },
    {
      id: 'signals', title: '信号跑在送信人前面', label: '电报、电话与广播', range: '18世纪末—1940年',
      intro: '邮政运送信纸，信号塔和电报传编码，电话传双方的声音。无线电发展出节目广播和双向对讲，电视再把活动画面纳入广播。',
      events: {
        records: ['daguerreotype-1839', 'penny-black-postage', 'aeg-magnetophon-1935'],
        wires: ['chappe-optical-telegraph', 'morse-telegraph', 'caselli-pantelegraph', 'atlantic-telegraph-1866', 'baudot-multiplex-1874', 'bell-telephone', 'new-haven-telephone-exchange', 'strowger-exchange-1892'],
        radio: ['hertz-radio-waves-1888', 'marconi-wireless', 'fessenden-radio-voice', 'fleming-valve', 'bbc-regular-radio-1922', 'baird-mechanical-television', 'armstrong-wideband-fm', 'bbc-electronic-television', 'handie-talkie-1940'],
      },
    },
    {
      id: 'electronics', title: '收音机能随身带，计算机开始互相收发', label: '电子化与联网', range: '1940年代末—1970年代',
      intro: '晶体管让收音机更轻，跨洋电话和卫星扩大了覆盖。电视把画面送给许多观众，图像电话试着让两端互相看见。数字干线、磁盘、字符标准和图像传感器又让声音、文字和画面逐渐成为可处理的数据。',
      events: {
        records: ['shannon-information-1948', 'ibm-ramac-1956', 'ascii-1963', 'ccd-imaging-1969', 'kodak-digital-prototype-1975'],
        wires: ['tat1-telephone-cable', 't1-digital-voice-1962', 'low-loss-fiber-1970', 'picturephone-1970'],
        radio: ['regency-tr1', 'rca-ct100-color-1954', 'sony-tr63-radio', 'beijing-tv-1958', 'telstar1-live-tv', 'early-bird-satellite', 'india-site-satellite-education'],
        computers: ['point-contact-transistor', 'univac-census-1951', 'kilby-integrated-circuit', 'npl-packet-switching', 'engelbart-nls-demo', 'arpanet', 'arpanet-email-1971', 'intel-4004', 'ethernet-memo-1973', 'xerox-alto', 'sharp-el805-lcd', 'public-key-cryptography'],
      },
    },
    {
      id: 'networks', title: '个人电脑拨号上网，电话进入蜂窝网', label: '个人电脑与蜂窝网', range: '1979—2006年',
      intro: '个人电脑先借电话线拨号，随后也能经有线电视网接入宽带。蜂窝网从模拟通话走向数字短信和分组数据。邮件、聊天、照片和网页渐渐可以在电脑和手机上使用。',
      events: {
        records: ['sony-walkman-1979', 'sony-cdp-101', 'nand-flash-1987', 'unicode-1-1991', 'jpeg-t81-1992', 'casio-qv10-1995', 'mp3-name-1995', 'h264-avc-2003'],
        wires: ['tat-8-optical-cable', 'docsis-1-1997'],
        computers: ['ibm-pc', 'hayes-smartmodem-1981', 'tcp-ip-transition', 'nsfnet-1986', 'world-wide-web', 'thinkpad-700c-1992', 'mosaic-browser', 'china-internet', 'usb-1-1996', 'wifi-80211-1997', 'google-pagerank', 'qq-pc-1999', 'bluetooth-1-1999', 'youtube-video-2005', 'aws-cloud-2006'],
        mobile: ['ntt-1g-1979', 'dynatac-1983', 'shanghai-paging-1984', 'guangzhou-tacs-1987', 'gsm-finland-1991', 'first-sms-1992', 'ibm-simon-1994', 'nokia-9000-1996', 'imode-japan-1999', 'gprs-bt-cellnet-2000', 'sharp-jsh04-2000', 'foma-3g'],
      },
    },
    {
      id: 'mobile', title: '手机把电话、电脑和互联网服务合到一起', label: '智能手机与宽带', range: '2007年至今',
      intro: '智能手机把触屏、软件分发和移动网络放进同一部设备。视频编码减少带宽压力，消息标准扩大跨平台互通。低轨卫星还提供以专用终端接入的宽带，以及面向兼容手机的直连消息。',
      events: {
        records: ['av1-video-2018'],
        computers: ['app-store-2008', 'starlink-2020', 'webrtc-2021'],
        mobile: ['iphone-2007', 'mpesa-2007', 'android-g1-2008', 'lte-2009-nordic', 'iphone4-facetime-2010', 'wechat-2011', 'upi-2016', 'korea-5g-2019', 'iphone-satellite-sos-2022', 'ios-rcs-2024', 't-satellite-2025'],
      },
    },
  ],
};
