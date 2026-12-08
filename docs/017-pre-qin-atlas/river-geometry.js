window.PRE_QIN_RIVER_GEOMETRY = (() => {
  const {rivers,lakes} = window.GEO_BASE;
  const {riverGroups} = window.PRE_QIN_PROLOGUE;
  const named = (...names) => rivers.filter(({name}) => names.includes(name)).map(({path}) => path);
  const eastbound = line => line[0][0] > line.at(-1)[0] ? [...line].reverse() : line;
  function cut(line, [lon,lat]) {
    const distance = ([x,y]) => Math.hypot(x-lon,y-lat);
    const at = line.reduce((closest,point,index) => distance(point) < distance(line[closest]) ? index : closest,0);
    return [line.slice(0,at+1),line.slice(at)];
  }
  const yellowPaths = named("Huang");
  const bend = yellowPaths.find(line => line.length > 400);
  const plain = yellowPaths.find(line => line[0][0] > 110 && line[0][0] < 111);
  const [yellowAbove,yellowGorges] = cut(bend,[111.14,40.25]);
  const [yellowTerraces,yellowPlain] = cut(plain,[113.35,34.96]);
  const fromWest = (a,b) => a[0][0]-b[0][0];
  const yellowUpper = [...yellowPaths.filter(line => line.length < 10).map(eastbound).sort(fromWest),yellowAbove];
  const yellowMiddle = [yellowGorges,yellowTerraces];
  const yellowLower = [yellowPlain,...yellowPaths.filter(line => line[0][0] > 114)];

  const yangtzePaths = named("Chang Jiang","Yangtze");
  const basin = yangtzePaths.find(line => line.length > 200);
  const east = [...yangtzePaths.find(line => line[0][0] > 119)].reverse();
  const [yangtzeGorges,yangtzeLakes] = cut(basin,[111.28,30.7]);
  const [yangtzeHukou,yangtzePlain] = cut(east,[116.22,29.73]);
  const yangtzeUpper = [...named("Tuotuo","Tongtian","Jinsha"),yangtzeGorges];
  const yangtzeMiddle = [yangtzeLakes,...yangtzePaths.filter(line =>
    line !== basin && line.length > 3 && line[0][0] >= 112 && line[0][0] < 119),yangtzeHukou];
  const yangtzeLower = [yangtzePlain,[[119.606,32.197],[120.25,32.03],[120.92,31.81],[121.45,31.62],[121.95,31.4],[122.13,31.24]]];

  // These modern river reaches follow flow direction. Short connections missing
  // from the base dataset are generalized at the scale of the guide.
  const qiantangMain = [...named("Fuchun").map(eastbound).sort(fromWest),
    [[120.149,30.196],[120.48,30.24],[120.84,30.29],[121.24,30.31]]];
  const qiantang = [...qiantangMain,[[119.45,29.21],[119.47,29.31],[119.52,29.40],[119.51,29.49],[119.50,29.54]]];
  const fujianMin = named("Min").find(line => line[0][0] > 110);
  const [,minBelowNanping] = cut(fujianMin,[118.18,26.65]);
  const minJiang = [[103.56,31.75],[103.51,31.29],[103.61,31.02],[103.68,30.71],[103.82,30.41],[103.84,30.05],[103.86,29.74],[103.716,29.559]];
  const huaiMain = [[[113.31,32.38],[113.5,32.41],[113.72,32.416]],...named("Huai","Hudi").map(eastbound).sort(fromWest)];
  const laoha = [[118.55,41.12],[119.10,41.63],[119.26,42.02],[119.15,42.21],[119.50,42.33],
    [120.03,42.55],[120.18,42.79],[120.40,43.04],[120.66,43.26],[120.758,43.423]];
  const xarMoron = named("Xar Moron")[0];
  const liaoDownstream = [...named("Xiliao"),...named("Liao")];
  const qian = [[109.529,23.796],[110.089,23.405]];
  const pearlMouth = [[113.166,22.576],[113.22,22.39],[113.32,22.13]];
  const pearlMain = [...named("Nanpan","Hongshui"),qian,...named("Xun"),named("Xi")[0],pearlMouth];
  const waters = {
    "yellow-upper":{ink:"#9e571e",paths:yellowUpper},
    "yellow-middle":{ink:"#9e571e",paths:yellowMiddle},
    "yellow-lower":{ink:"#9e571e",paths:yellowLower},
    "yangtze-upper":{ink:"#17637b",paths:yangtzeUpper},
    "yangtze-middle":{ink:"#17637b",paths:yangtzeMiddle},
    "yangtze-lower":{ink:"#17637b",paths:yangtzeLower},
    wei:{ink:"#92753c",paths:named("Wei")},
    fen:{ink:"#92753c",paths:named("Fen")},
    min:{ink:"#248785",paths:[minJiang,...named("Min").filter(line => line[0][0] < 110)]},
    han:{ink:"#248785",paths:named("Han").filter(line => line[0][0] < 120).map(eastbound)},
    gan:{ink:"#248785",paths:named("Gan")},
    huai:{ink:"#625296",paths:huaiMain},
    liao:{ink:"#3e5785",paths:[laoha,xarMoron,...liaoDownstream]},
    pearl:{ink:"#226457",paths:[...named("Nanpan","Hongshui","Xun","Xi","You","Yong","Yu","Dong","Bei"),qian,pearlMouth]},
    qiantang:{ink:"#365e8a",paths:qiantang},
    "fujian-min":{ink:"#7c4d75",paths:[minBelowNanping,
      [[119.094,26.146],[119.30,26.08],[119.52,26.05],[119.68,26.03]]]}
  };
  const regional = {
    jing:["Jing","泾河"], ying:["Ying","颍河"], wu:["Wu","乌江"], xiang:["Xiang","湘江"],
    sanggan:["Sanggan","桑干河"], yongding:["Yongding","永定河"], wuding:["Wuding","无定河"],
    tao:["Tuo","沱江"], yi:["Yi","沂河"], daling:["Daling","大凌河"], jialing:["Jialing","嘉陵江"],
    zhang:["Zhang","漳河"], you:["You","右江"], dong:["Dong","东江"], bei:["Bei","北江"]
  };
  for (const [id,[key,name]] of Object.entries(regional)) {
    waters[id] = {name,ink:"#196e85",paths:named(key)};
  }
  const localLines = {
    longchuan:["龙川江",[[101.41,25.03],[101.61,25.03],[101.75,25.16],[101.80,25.34],[101.88,25.55],
      [101.90,25.69],[101.89,25.79],[101.92,25.96],[101.87,26.08],[101.87,26.19]]],
    ba:["灞河",[[109.57,34.05],[109.44,34.09],[109.31,34.15],[109.23,34.18],[109.10,34.28],[109.06,34.41],[109.03,34.48]]],
    chan:["浐河",[[109.03,34.02],[109.00,34.12],[109.04,34.21],[109.04,34.34],[109.05,34.43]]],
    luo:["洛河",[[110.19,34.04],[110.57,34.08],[110.97,34.22],[111.27,34.39],[111.67,34.43],
      [112.09,34.49],[112.38,34.62],[112.62,34.66],[112.83,34.71],[113.08,34.80],[113.11,34.85]]],
    yiluo:["伊河",[[111.72,33.79],[112.10,34.19],[112.34,34.43],[112.48,34.54],[112.62,34.61],[112.77,34.69]]],
    huan:["洹河",[[113.75,36.17],[113.96,36.13],[114.15,36.11],[114.35,36.13],[114.49,36.13],[114.63,36.10],[114.80,36.07]]],
    fu:["府河",[[113.56,31.65],[113.66,31.38],[113.83,31.11],[113.98,30.88],[114.12,30.79],[114.27,30.69],[114.36,30.63]]],
    laoha:["老哈河",laoha],
    ya:["鸭子河",[[103.98,31.46],[104.10,31.30],[104.18,31.11],[104.26,31.00],[104.35,30.96],[104.48,30.89]]],
    dawen:["大汶河",[[117.80,36.22],[117.55,36.18],[117.26,36.10],[117.07,36.06],[116.82,36.02],[116.55,35.96]]],
    puyang:["浦阳江",[[119.86,29.43],[119.92,29.54],[120.06,29.63],[120.23,29.74],[120.22,29.85],[120.26,30.01],[120.13,30.13]]],
    tiao:["东苕溪",[[119.54,30.24],[119.73,30.29],[119.89,30.32],[119.99,30.39],[119.90,30.54],[119.96,30.66],[120.11,30.88]]],
    rong:["榕江",[[116.03,23.47],[116.22,23.45],[116.36,23.48],[116.50,23.46],[116.62,23.40],[116.74,23.34]]],
    zi:["淄河",[[118.17,36.36],[118.17,36.52],[118.25,36.65],[118.35,36.77],[118.36,36.88],[118.43,37.02]]],
    si:["泗河",[[117.35,35.66],[117.13,35.67],[116.99,35.63],[116.89,35.53],[116.79,35.44],[116.68,35.30]]],
    shuangji:["双洎河",[[113.44,34.51],[113.57,34.47],[113.70,34.39],[113.79,34.37],[113.95,34.30],[114.09,34.25]]],
    danhe:["丹河",[[112.93,36.04],[112.94,35.93],[112.93,35.82],[112.91,35.72],[112.88,35.60],[112.93,35.49]]],
    hutuo:["滹沱河",[[113.61,38.29],[113.84,38.36],[114.09,38.30],[114.21,38.25],[114.40,38.18],[114.60,38.16]]],
    zhengcanal:["郑国渠引水方向",[[108.61,34.59],[108.90,34.65],[109.15,34.68],[109.48,34.72],[109.80,34.77]]]
  };
  for (const [id,[name,points]] of Object.entries(localLines)) waters[id] = {name,ink:"#196e85",paths:[points]};
  for (const [id,[name,points]] of Object.entries({
    jianhu:["剑湖",[[99.88,26.54],[99.92,26.54],[99.94,26.52],[99.93,26.50],[99.90,26.49],[99.88,26.51]]],
    dianchi:["滇池",[[102.61,24.98],[102.67,24.97],[102.74,24.94],[102.80,24.85],[102.73,24.76],
      [102.67,24.69],[102.62,24.72],[102.56,24.84],[102.59,24.91]]],
    xingyun:["星云湖",[[102.75,24.36],[102.79,24.34],[102.83,24.35],[102.83,24.41],[102.79,24.44],[102.76,24.41]]]
  })) waters[id] = {name,ink:"#246b83",lake:true,paths:[[...points,points[0]]]};
  const taihu = lakes.find(points => points.some(([lon,lat]) => lon > 119.89 && lon < 120.01 && lat > 30.9 && lat < 31.55));
  waters.taihu = {name:"太湖",ink:"#246b83",lake:true,paths:taihu ? [taihu] : []};
  for (const [id,name] of Object.entries({
    "yellow-upper":"黄河上游","yellow-middle":"黄河中游","yellow-lower":"黄河下游",
    "yangtze-upper":"长江上游","yangtze-middle":"长江中游","yangtze-lower":"长江下游",
    wei:"渭河",fen:"汾河",min:"岷江",han:"汉水",gan:"赣江",huai:"淮河",liao:"辽河水系",pearl:"珠江水系",
    qiantang:"钱塘江","fujian-min":"闽江"
  })) waters[id].name = name;
  const allRivers = Object.values(riverGroups).flatMap(group => group.rivers);
  const mainRivers = allRivers.filter(id => !["wei","fen","min","han","gan"].includes(id));
  const flowPaths = Object.fromEntries(mainRivers.filter(id => !["liao","pearl","qiantang","fujian-min"].includes(id))
    .map(id => [id,[[id,waters[id].paths.flat()]]]));
  Object.assign(flowPaths,{
    "liao-sources":[["liao",laoha],["liao",xarMoron]],
    "liao-downstream":[["liao",liaoDownstream.flat()]],
    pearl:[["pearl",pearlMain.flat()]],
    coast:[["qiantang",qiantangMain.flat()],["fujian-min",waters["fujian-min"].paths.flat()]]
  });

  return {waters,mainRivers,allRivers,flowPaths};
})();
