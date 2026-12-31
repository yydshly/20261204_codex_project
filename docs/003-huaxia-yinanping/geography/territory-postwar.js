(() => {
  const chapterId = "wartime-occupation";
  const source = (title, url) => ({ title, url });
  const surrenderRecord = source("中国第二历史档案馆 · 1945年9月9日南京受降", "https://www.saac.gov.cn/zt/2014-08/26/content_63967.htm");
  const beipingRecord = source("北京市档案馆 · 1945年10月10日平津区受降", "https://www.saac.gov.cn/zt/2014-09/01/content_64990.htm");
  const taipeiRecord = source("台湾战后初期接收档案 · 10月25日台北受降", "https://art.archives.gov.tw/tw/art/1752.html");
  const hongKongRecord = source("香港政府档案处 · 1945年9月16日投降书", "https://www.grs.gov.hk/ws/rhk/tc/1940s.html");
  const order = source("盟军第一号命令 · 东北及朝鲜半岛分区受降", "https://history.state.gov/historicaldocuments/frus1945v06/d801");
  const sovietAgreement = source("联合国条约汇编 · 1945年中苏关于东北军政关系与撤军的协定及换文", "https://treaties.un.org/doc/Publication/UNTS/Volume%2010/v10.pdf#page=376");
  const sovietWithdrawal = source("美国外交档案 · 1945年12月关于苏军撤离与延期的交涉", "https://history.state.gov/historicaldocuments/frus1945v02/d253");
  const koreaGazette = source("韩国国立中央图书馆 · 日本殖民时期的朝鲜总督府官报", "https://nl.go.kr/EN/contents/EN35300000000.do");
  const ne1946 = source("中国地图出版集团 · 1946年内战爆发时双方态势", "https://zrzyt.xinjiang.gov.cn/xjgtzy/fypx/202109/4c52f4dcfcf04e92ac303381ea9d8e1d.shtml");
  const harbinRecord = source("哈尔滨文史档案 · 1946年4月28日接收", "https://hrbzx.gov.cn/uploads/site2/20211118/70b5e86b00fd22ffdc7b04.pdf#page=90");
  const civilRecord = source("中国共产党一百年大事记 · 辽沈、平津及渡江", "https://www.cac.gov.cn/2021-06/28/c_1626466231109545.htm");
  const changshaRecord = source("湖南省自然资源厅 · 1949年8月长沙和平解放", "https://zrzyt.hunan.gov.cn/zrzyt/jdbnhnzdsj/202104/t20210409_16463732.html");
  const fuzhouRecord = source("福州市人民政府 · 1949年8月17日福州解放", "https://www.fuzhou.gov.cn/zgfzzt/zjrc/qhyg/202509/t20250925_5083026.htm");
  const wuhanRecord = source("武汉市政协 · 1949年5月16日武汉解放", "https://www.whzx.gov.cn/zlwh/wsl/whwszl/202301/P020240129733544913556.pdf#page=53");
  const southRecord = source("上海市民政局 · 1949—1950年西南城市接管日期", "https://mzj.sh.gov.cn/lnb-wsws/20230928/3e38b116b72948dd84b6aaa68c9e97eb.html");
  const lushunRecord = source("中苏联合公报 · 旅顺撤军与基地移交", "https://treaty.mfa.gov.cn/tykfiles/20180718/1531876375864.pdf#page=2");
  const seaRecord = source("中国外交部 · 1946年派舰赴西沙、南沙", "https://www.fmprc.gov.cn/web/gjhdq_676201/gj_676203/yz_676205/1206_676452/1207_676464/201607/t20160713_9290945.shtml");
  const cairoText = source("《开罗宣言》档案原文", "https://history.state.gov/historicaldocuments/frus1943China/d136");
  const treatyText = source("联合国条约汇编 · 《旧金山和约》第2条", "https://treaties.un.org/doc/publication/unts/volume%20136/volume-136-i-1832-english.pdf#page=3");
  const taipeiTreaty = source("联合国条约汇编 · 1952年台北和约第2条", "https://treaties.un.org/doc/publication/unts/volume%20138/v138.pdf#page=48");
  const cliopatria = source("Cliopatria v0.2.1 · 政权年例轮廓", "https://github.com/Seshat-Global-History-Databank/cliopatria/releases/tag/v0.2.1");
  const blue = "#276c91", red = "#9b4c42", purple = "#72588e", gold = "#936826", green = "#38725b";
  const point = (name, lon, lat, owner, note, group, color) => ({ name, lon, lat, owner, note, group, color });
  const polity = (id, name, color, note, options) => ({ id, name, color, note, ...options });
  const map = (year, label, polities, places, description, options = {}) => ({
    year, label, polities, places, description, coreIds:polities.map(item => item.id), ...options
  });
  const context = (centre, trend, tone, extent) => ({ centre, trend, tone, extent });
  const russia = { name:"苏联",lon:131.4,lat:52.2,note:"位于中国东北以北和以东，1945年苏军进入东北。" };
  const korea = { name:"朝鲜半岛（日治）",lon:127.6,lat:37.7,keepNearAnchor:true,
    note:"1910年被日本吞并，殖民管治延续至1945年日本投降。"};
  const postwarKorea = { ...korea,name:"朝鲜半岛（战后）",
    note:"日本投降后，盟军以北纬38度为受降分区，北部由苏军，南部由美军接受日军投降。"};
  const japan = { name:"日本",lon:137.5,lat:35.9,note:"日本列岛位于朝鲜半岛以东。" };
  const vietnam = { name:"越南北部",lon:105.4,lat:19.6,note:"邻近北部湾，与中国华南相连。" };
  const philippines = { name:"菲律宾群岛",lon:122.5,lat:14.2,note:"位于南海东侧，吕宋岛与台湾隔海相望。" };
  const neighbors = [russia,postwarKorea,japan];
  const wartimeNeighbors = [russia,korea,japan];
  const records = window.TERRITORY_CHAPTERS;
  const strait = records.find(chapter => chapter.id === "strait-government");
  const taiwan = records.find(chapter => chapter.id === "taiwan-penghu");

  const roc = polity("Republic of China","国民政府控制区","#3d759a","按该年源库重建显示。");
  const cpc = polity("Communist Party of China","中共控制区","#ac523d","按该年源库重建显示，城点另记明确日期。");
  const occupation = polity("Occupation in China","大陆及海南日占区","#af532f",
    "由源库日本条目分出大陆与海南部分，含日军军事占领和伪满洲国等日伪控制。");
  const outside = polity("Japan outside mainland and Taiwan","日本及其他控制区","#8e8a77",
    "源库其余范围作为周边参照，包含日本本土和朝鲜半岛等。香港的战后接管由城点另示。",{ hideLabel:true,contextOnly:true });
  const japaneseTaiwan = polity("Taiwan-Penghu","日本殖民管治下的台澎","#8e5271",
    "1895年《马关条约》列明台湾、澎湖。岛屿底形用于定位。",
    { shortName:"日治台澎",shapeYear:"postwar-geography",hideLabel:true,colorId:"Empire of Japan" });
  const administeredTaiwan = {
    ...japaneseTaiwan, name:"国民政府行政下的台澎", shortName:"国民政府 · 台澎", colorId:roc.id,legendId:roc.id,
    note:"日本殖民管治于1945年结束，中华民国国民政府接收台澎并实行行政管辖。"
  };
  const shenyang = point("沈阳",123.43,41.81,"九一八事变所在地","1931年事变后，日军侵占沈阳。");
  const changchun = point("长春",125.32,43.9,"伪满洲国政治中心","日本扶植的伪满洲国以此为中心。");
  const nanjing = point("南京",118.80,32.05,"1937年被日军占领","1945年9月9日举行中国战区受降仪式。");
  const postwarNanjing = { ...nanjing,owner:"国民政府接管",note:"1945年9月9日，国民政府在南京接受中国战区日军投降。" };
  const beiping = point("北平",116.39,39.91,"今北京","1937年7月失守。");
  const taipei = point("台北",121.52,25.04,"台湾、澎湖受降","1945年10月25日陈仪在台北代表国民政府受降。","中国战区受降",blue);
  const penghu = point("澎湖",119.56,23.57,"国民政府接收","1945年接管澎湖，1946年澎湖县政府成立。");
  const sovietShenyang = { ...shenyang, owner:"东北苏军受降",note:"关东军向苏军投降。此点定位沈阳及当地接收。",group:"苏军受降",color:purple };
  const sovietChangchun = { ...changchun, owner:"东北苏军受降",note:"苏军进入东北，日伪军政体系瓦解。",group:"苏军受降",color:purple };
  const surrenderNanjing = { ...nanjing, owner:"9月9日中国战区南京受降",group:"中国战区受降",color:blue };
  const surrenderBeiping = { ...beiping, owner:"10月10日平津区受降",note:"孙连仲在故宫太和殿接受日本平津区投降。",group:"中国战区受降",color:blue };
  const surrenderHongKong = point("香港",114.16,22.29,"9月16日驻港日军向英方投降","日本占领结束，英国恢复管治。","英方受降",gold);
  const lushun = point("旅顺",121.24,38.81,"中苏共同使用的海军基地","苏军按单独协议留驻旅顺基地，1955年撤离并移交基地设施。圆点只标示基地驻军。","苏军留驻基地",purple);
  const partyShenyang = { ...shenyang, owner:"3月国民党军进驻",note:"1946年3月苏军撤离沈阳后，国民党军进入。",group:"国民党军进驻",color:blue };
  const partyHarbin = point("哈尔滨",126.64,45.75,"4月28日东北民主联军进驻","位于松花江畔。中共领导的东北民主联军在苏军撤离后进入。","东北民主联军进驻",red);
  const reference = (polity, shapeYear, name, shortName = name) => ({
    ...polity,shapeYear,name,shortName,guideReference:true,hideLabel:true
  });
  const oldOccupied = reference(occupation,"1944","旧日占区（1944年例）","1944日占区");
  const oldRoc = reference(roc,"1944","国民政府控制区（1944年例）","1944国民政府");
  const oldTaiwan = reference(japaneseTaiwan,"postwar-geography","日治台澎（接收前）","日治台澎");
  const warPolities = [roc, occupation, japaneseTaiwan, outside];
  const war1936 = map("1936","1936年 · 全面抗战前的控制格局",warPolities,[shenyang,changchun,{ ...nanjing,owner:"国民政府驻地",note:"南京于次年失守。" }],
    "东北大片地区已在日本与伪满政权控制下。台澎殖民管治单列。",{ neighbors:wartimeNeighbors });
  // The 1944 auxiliary CPC outline extends into Xinjiang and overlaps the ROC
  // layer almost entirely. Do not use it to infer wartime control or surrender.
  const war1944 = map("1944","1944年 · 日军占领的阶段性年例",warPolities,[beiping,nanjing,point("武汉",114.3,30.58,"1938年被日军占领"),shenyang],
    "斜纹对照大陆、海南扩大的日军控制范围。日占据点、交通线和敌后区域交错。",{ neighbors:wartimeNeighbors,contextExclude:[cpc.id] });
  const surrenderPlaces = [sovietShenyang,sovietChangchun,surrenderNanjing,surrenderHongKong,surrenderBeiping,taipei];
  const eventMap = (year, label, polities, places, description, localNeighbors = neighbors) =>
    map(year,label,polities,places,description,{ eventPoints:true, incomplete:true, neighbors:localNeighbors });
  const surrenderMap = (year, label, placeCount) => ({
    ...eventMap(year,label,[oldRoc,oldOccupied,oldTaiwan,{...outside,shapeYear:"1944"}],
      surrenderPlaces.slice(0,placeCount),"虚边色块保留受降前的管辖参照，圆点对应各区的受降地点。"),
    contextYear:war1944.year,contextExclude:war1944.contextExclude
  });
  const surrender1945 = surrenderMap("1945-surrender","1945年 · 各地分别受降",surrenderPlaces.length);
  const postwar1946 = map("1946","1946年 · 东北各地接管",
    [reference(roc,"1946","国民政府控制区（1946年例）","国民政府年例"),
      reference(cpc,"1946","中共控制区（1946年例）","中共年例")],
    [partyShenyang,partyHarbin,lushun,postwarNanjing,penghu],"1946年春，苏军陆续撤出东北多数城市。三地在年图色面之外，沈阳、哈尔滨标接管部队，旅顺单标苏军留驻的海军基地。",
    { eventPoints:true, incomplete:true, neighbors, legendNote:"沈阳、哈尔滨标接管，旅顺标基地驻军。" });
  const civilAreas = window.TERRITORY_GUIDE_CIVIL_AREAS;
  const occupationAreas = window.TERRITORY_GUIDE_WAR_AREAS.map(area => ({ ...area, kind:"occupation" }));
  const [civil1948,civil1949,strait1955] = strait.maps;
  const handover = (name,lon,lat,owner) => point(name,lon,lat,owner,"圆点对应城市接管，周围范围另见有日期的地图。","已接管城市",red);
  const shenyang1948 = handover("沈阳",123.43,41.81,"1948年11月2日人民解放军进入沈阳");
  const beiping1949 = handover("北平",116.39,39.91,"1949年1月31日人民解放军进驻北平");
  const nanjing1949 = handover("南京",118.80,32.05,"1949年4月23日人民解放军进入南京");
  const summer1949 = [
    handover("武汉",114.3,30.58,"1949年5月16日武汉解放"),
    handover("长沙",112.94,28.23,"1949年8月5日人民解放军进入长沙"),
    handover("福州",119.29,26.08,"1949年8月17日福州解放")
  ];
  const beijing1949 = { ...beiping1949,name:"北京",owner:"1949年10月1日中华人民共和国在北京成立" };
  civil1948.places.push(shenyang1948);
  const civilBackground = (sample,label) => [
    reference(roc,sample.year,`国民政府控制区（${label}）`,"国民政府旧图"),
    reference(cpc,sample.year,`中共控制区（${label}）`,"中共旧图")
  ];
  const civilBackground1948 = civilBackground(civil1948,"1948年例");
  const civilBackground1949 = civilBackground(civil1949,"1949年较早取样");
  const datedCityMap = (year,label,background,places) => ({
    ...eventMap(year,label,background,places,"浅色虚边为辅助定位的旧图。着色圆点记录截至讲解日期已知的城市接管。"),
    contextYear:background[0].shapeYear,
    legendNote:"圆点按事件日期，虚边色面沿用较早年图。"
  });
  strait1955.places = [...strait1955.places,
    point("金门",118.32,24.44,"台北方面实际管辖","位于厦门外海。"),
    point("马祖",119.94,26.16,"台北方面实际管辖","位于福建闽江口以外。"),
    { ...lushun,owner:"中华人民共和国接管基地设施",note:"1955年苏军撤离并移交基地设施。",group:"基地移交",color:green }
  ];
  strait1955.eventPoints = true;
  const earlyPrc = strait1955.polities[0];
  const earlyRoc = { ...roc,name:"中华民国政府实际管辖",shortName:"中华民国政府",hideLabel:true };
  const early1950 = map("1950","1950年初取样 · 大陆与台澎", [earlyPrc,earlyRoc],[
    ...civil1949.places,{ ...point("重庆",106.55,29.55,"11月30日人民解放军进入重庆","1949年10月以后，华南和西南仍陆续发生变化。"),detailOnly:true },
    point("海南岛",109.75,19.25,"此时仍由中华民国政府实际管辖","同年五月，海南全岛进入中华人民共和国管辖。")
  ],"用1950年初取样说明1949年底至次年初的格局。各地转手日期以城点记载为准。",{ neighbors });
  const hainan = polity("Hainan-Island","海南岛 · 1950年5月后",earlyPrc.color,"海南岛在1950年5月进入中华人民共和国管辖。",
    { shapeYear:"postwar-geography",colorId:earlyPrc.id,legendId:earlyPrc.id,shortName:"海南",hideLabel:true });
  const earlyMainland = { ...earlyPrc,shapeYear:"1950" };
  const westParacel = point("永兴岛",112.34,16.84,"西沙接收地点","1946年11月接收并驻守。","派舰接收与驻守",blue);
  const taipin = point("太平岛",114.36,10.38,"南沙接收地点","1946年12月接收并驻守。","派舰接收与驻守",blue);
  const guideStage = (map, centre, trend, tone, extent, options) => ({ map,hud:context(centre,trend,tone,extent),...options });
  const straitInset = { bounds:[116.3,21,123,26.3],anchor:[120.75,23.75],label:"台湾海峡",showChanges:true,
    polityIds:[roc.id,japaneseTaiwan.id] };
  const islandTransfers = id => ({ areas:window.TERRITORY_SHAPES["postwar-geography"]
    .filter(shape => shape.id === id).map(shape => ({ label:shape.label,rings:shape.rings,kind:"transfer" })) });
  Object.assign(window.TERRITORY_GUIDE_TRANSITION_MAPS,{
    "occupation-1944":guideStage(war1944,"东北、华北和长江沿线","日占扩展","expansion","斜纹标出与1936年例相比的占领扩展。",{ decoration:{ areas:occupationAreas } }),
    "surrender-northeast":guideStage(surrenderMap("1945-northeast","1945年8月 · 东北受降",2),
      "沈阳、长春 · 苏军受降","日占瓦解","retreat","从东北旧日占区辨认沈阳与长春。",{ sources:[order,sovietAgreement,cliopatria] }),
    "surrender-nanjing":guideStage(surrenderMap("1945-nanjing","1945年9月9日 · 南京受降",3),
      "南京 · 何应钦","分区受降","split","南京位于长江下游，各地之后分区办理受降。",{ sources:[surrenderRecord,cliopatria] }),
    "surrender-hong-kong":guideStage(surrenderMap("1945-hong-kong","1945年9月16日 · 香港受降",4),
      "香港 · 英方受降","分区受降","split","珠江口东侧的香港随后恢复英国管治。",{ sources:[hongKongRecord,cliopatria] }),
    "surrender-beiping":guideStage(surrenderMap("1945-beiping","1945年10月10日 · 北平受降",5),
      "北平 · 平津区受降","分区受降","split","北平位于华北平原北缘。",{ sources:[beipingRecord,cliopatria] }),
    "surrender-taipei":guideStage(surrenderMap("1945-taipei","1945年10月25日 · 台北受降",6),
      "台北 · 陈仪","台澎受降","split","隔福建看台湾本岛和澎湖。",{ inset:straitInset,sources:[taipeiRecord,order,cliopatria] }),
    "taiwan-administration-1946":guideStage({ ...taiwan.maps[2],polities:[roc,administeredTaiwan] },
      "国民政府 · 台湾与澎湖","台澎接管","split","本岛和澎湖的换色沿用斜纹标识。",{ decoration:islandTransfers(administeredTaiwan.id),inset:straitInset }),
    "postwar-1946":guideStage(postwar1946,"沈阳、哈尔滨、旅顺","分期接管","split","沈阳、哈尔滨先后接管，苏军按协议留驻旅顺基地。",{
      previousMap:{ ...war1944,coreIds:[occupation.id] },
      inset:{ bounds:[118,37.1,132,48],anchor:[124,42],label:"东北三城",polityIds:[roc.id,cpc.id] },
      sources:[sovietAgreement,sovietWithdrawal,ne1946,harbinRecord,lushunRecord,cliopatria]
    }),
    "postwar-sea-1946":guideStage(eventMap("1946-islands","1946年 · 西沙与南沙",
      [reference(roc,"1946","中华民国政府陆上范围（1946年例）","1946年例")],[westParacel,taipin],
      "只用地点标示接收与驻守。",[vietnam,philippines]),
      "西沙 · 永兴岛 / 南沙 · 太平岛","岛屿接收","foundation","沿海南向南，在岛链上定位两处驻守地。"),
    "civil-war-shenyang":guideStage(datedCityMap("1948-shenyang","1948年11月2日 · 沈阳易手",civilBackground1948,[shenyang1948]),
      "沈阳 · 辽沈战役后","东北格局改变","split","以11月2日的城点辨认沈阳归属。",{ sources:[civilRecord,cliopatria] }),
    "civil-war-beiping":guideStage(datedCityMap("1949-beiping","1949年1月31日 · 北平和平解放",civilBackground1948,[shenyang1948,beiping1949]),
      "沈阳 → 北平","华北易手","split","旧图用于定位，圆点按接管先后出现。",{ sources:[civilRecord,cliopatria] }),
    "civil-war-nanjing":guideStage(datedCityMap("1949-nanjing","1949年4月23日 · 南京易手",civilBackground1948,[shenyang1948,beiping1949,nanjing1949]),
      "北平 → 南京","控制范围继续南移","split","围绕长江找南京，城点标明4月23日。",{ sources:[civilRecord,cliopatria] }),
    "civil-war-summer":guideStage(datedCityMap("1949-summer","1949年5—8月 · 华中与东南易手",civilBackground1949,
      [shenyang1948,beiping1949,nanjing1949,...summer1949]),
      "武汉、长沙与福州","华中与东南接管","split","沿长江向中游，再对照湘江流域和福建沿海。",{
        sources:[wuhanRecord,changshaRecord,fuzhouRecord,cliopatria]
      }),
    "civil-war-founding":guideStage(datedCityMap("1949-october","1949年10月1日 · 北京建国",civilBackground1949,
      [shenyang1948,beijing1949,nanjing1949,...summer1949]),
      "北京 · 中央人民政府","中华人民共和国成立","foundation","先看北京，再用武汉、长沙、福州的日期辨认此前变化。",{
        sources:[civilRecord,wuhanRecord,changshaRecord,fuzhouRecord,cliopatria]
      }),
    "civil-war-outcome":guideStage(early1950,"北京 / 台北","两岸分治","split","年初取样用来对照大陆、海南与台澎。",{
      sources:[source("1949年外交照会 · 中华民国政府机构迁台","https://history.state.gov/historicaldocuments/frus1949v08/d852"),southRecord,cliopatria]
    }),
    "hainan-1950":guideStage({
      ...eventMap("1950-hainan","1950年5月 · 海南易手",
        [earlyMainland,hainan,{...administeredTaiwan,name:"中华民国政府 · 台澎",shortName:"台澎"}],
        [point("海南岛",109.75,19.25,"中华人民共和国管辖","1950年5月全岛解放。")],
        "海南岛按5月的结果着色，其他大陆范围采用1950年初取样。",[vietnam,philippines]),
      contextExclude:[roc.id]
    },
      "海南 · 琼州海峡","海南易手","split","琼州海峡两侧同色，斜纹标海南新变化。",{
        decoration:islandTransfers(hainan.id),
        inset:{ bounds:[106,17,113,23],anchor:[109.75,19.25],label:"海南与琼州海峡",showChanges:true,polityIds:[earlyMainland.id,hainan.id] }
      })
  });

  window.TERRITORY_CHANGE_AREAS[chapterId] = { "0-1":occupationAreas };
  window.TERRITORY_CHANGE_AREAS["strait-government"] = { "0-1":civilAreas };
  const change = "对照1936和1944年的日占范围。1945年投降后，南京、北平、台北分别受降，东北经历苏军受降、撤离与不同城市的接管。";
  const causes = "东北日军向苏军投降，关内等地由中国战区办理受降。香港结束日占后恢复英国管治，台澎则由国民政府接收。";
  const shift = "1945年的受降和接收结束了日本在相关地区的控制，随后发生的国共内战另外改变了大陆与台澎的实际管辖。";
  records.splice(records.indexOf(strait),0,{
    id:chapterId,act:6,era:"抗日战争与战后接收",date:"1931—1946年",
    shortTitle:"抗战时期的占领与接收",title:"从战时占领到分区受降",bounds:[97,17,139,54],
    maps:[war1936,war1944,surrender1945,postwar1946],defaultYear:1,playbackYear:1,
    changeSummary:change,causeTags:["战时占领","分区受降","陆续接管"],causeBrief:causes,chinaShift:shift,
    lead:"先辨认大陆日占区、日治台澎和日本方面的周边色。再从1945年彩色城点追踪受降，到1946年对照沈阳、哈尔滨与旅顺。",
    cause:causes,effect:shift,
    aside:{label:"分区受降的范围",text:"中国战区还负责越南北部的日军受降。地图城点记录受降和接管这类事件，实际行政与领土归属各有依据。",href:"https://www.saac.gov.cn/zt/2014-08/26/content_64044.htm",linkTitle:"北越区受降档案"},
    limits:"底色为Cliopatria的代表年图，1945年点标有据可查的地点，浅褐为1944年旧日占轮廓。1946年城点与年图有不同精度。",
    sources:[surrenderRecord,beipingRecord,taipeiRecord,hongKongRecord,order,sovietAgreement,sovietWithdrawal,koreaGazette,ne1946,harbinRecord,lushunRecord,cliopatria],
    related:{title:"对抗史 · 全面抗战与占领区",href:"../conflicts/index.html#event/sino-japanese-war-1937"}
  });
  window.TERRITORY_CONTEXT[chapterId] = {
    change,causes,shift,tags:["战时占领","分区受降","陆续接管"],
    people:[{name:"何应钦",role:"代表中国战区在南京受降"}],
    hud:context("国民政府 · 重庆 / 日占区","战时管辖分布","split","台澎单列，日占从东北扩展至华北和沿江、沿海地带。"),
    views:{
      0:context("国民政府 · 南京 / 伪满洲国 · 长春","全面抗战前","split","东北已见日占色块，台湾、澎湖由日本殖民管治。"),
      2:context("东北、南京、香港、北平、台北","分区受降","split","虚边为战时参照，地点标受降方。"),
      3:context("沈阳、哈尔滨、旅顺","分期接管","split","苏军撤离东北多数城市，按协议留驻旅顺基地。")
    },
    neighbors
  };
  taiwan.sources.push(taipeiRecord,seaRecord,cairoText,treatyText,taipeiTreaty);
  taiwan.aside = {
    label:"台澎接收、和约与海疆档案",
    text:"《开罗宣言》列明台澎战后归还的安排。1945年国民政府实际接收。1951年签署、1952年生效的《旧金山和约》第2条载明日本放弃台澎、西沙与南沙的相关权利和主张，该条未指定承受方。1952年台北和约第2条确认日本的放弃。战后派舰接收及各岛实际驻守另查具体记录。",
    href:treatyText.url,linkTitle:"读《旧金山和约》第2条"
  };
  strait.sources.push(civilRecord,wuhanRecord,changshaRecord,fuzhouRecord,southRecord,lushunRecord,source("中国国防部 · 1950年5月海南全岛解放",
    "https://www.mod.gov.cn/gfbw/gfjy_index/js_214151/4839572.html"));
})();
