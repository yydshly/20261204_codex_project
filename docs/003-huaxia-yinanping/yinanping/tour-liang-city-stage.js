(() => {
  const cards={
    capital:["paper","1949年 · 首都的新需求","机关用地、住房和交通","接下来放大北京旧城"],
    layout:["paper","旧城格局 · 北在上","",""],
    gates:["paper","内城的西、东、北三门","",""],
    proposal:["paper","1950年2月 · 共同提交建议","梁思成、陈占祥","中央行政中心的选址"],
    west:["paper","1950年 · 城西选址示意","",""],
    opening:["paper","城门与交通","人车要穿过城墙","可以在门旁另开通道"],
    walk:["paper","梁思成的城墙设想","",""],
    park:["paper","梁思成的城墙设想 · 剖面","",""],
    comparison:["paper","旧城内外 · 两种选址方向","",""],
    result:["paper","1953年 · 总体规划讨论","",""],
    breaches:["paper","1950年代前期 · 交通豁口","",""],
    outer:["paper","1950年代末 · 外城墙大多拆去","",""],
    "south-work":["paper","1965年 · 地铁一期","",""],
    "ring-work":["paper","1969—1970年 · 地铁二期拆迁","",""],
    east:["paper","现存墙体 · 东便门段","崇文门以东到东南角楼","今明城墙遗址公园"],
    "west-remnant":["paper","现存墙体 · 西便门段","内城西墙南端","残墙约二百米"],
    standing:["paper","留下的城门建筑","",""],
    rebuilt:["paper","永定门 · 今日所见","外城南门","现有城楼是原址复建"],
    archive:["paper","清华大学艺术博物馆 · 展出过两份手稿","",""],
    today:["paper","北京老城 · 今日寻迹","沿东便门段看城砖","城角转折处仍有角楼"],
    next:["paper","下一篇 · 回到朝鲜半岛","上甘岭的坑道卫生员","时间拨回1952年"],
  };
  function draw({panel,state,title,detail,svg,move}){
    const ink="#315042", brick="#97604a", paper="#fbf3db", muted="#867765";
    const blue="#3d7180", old="#76634c", green="#397360";
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const path=(d,stroke=ink,width=1.8,fill="none",extra={})=>svg(g,"path",{
      d,fill,stroke,"stroke-width":width,"stroke-linejoin":"round","stroke-linecap":"round",...extra,
    });
    const rect=(x,y,width,height,fill=paper,stroke=old,rx=3)=>svg(g,"rect",{x,y,width,height,rx,fill,stroke});
    const label=(x,y,value,kind="detail")=>{
      const text=svg(g,"text",{x,y,class:"tour-lcity-"+kind});
      text.textContent=value;
      return text;
    };
    const show=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{delay,duration:380,fill:"both"});
    const trace=(node,distance)=>move(node,[{strokeDasharray:"0 "+distance},{strokeDasharray:distance+" 0"}],{duration:870,fill:"both"});
    function oldCity(x,y,style="solid"){
      const line=style==="solid"?{}:{"stroke-dasharray":"4 4"};
      path("M"+x+" "+y+"h86v51h-86Z",old,2.2,style==="solid"?"#e9d9be":"none",line);
      path("M"+x+" "+(y+51)+"h-8v34h102v-34h-8",style==="solid"?brick:muted,2,"none",line);
    }
    function cityGate(x,y,stroke=brick,fill=paper){
      path("M"+x+" "+(y+20)+"h37v-14h-37Z",stroke,1.4,fill);
      path("M"+(x-4)+" "+(y+6)+"h45l-8-8h-29Z",stroke,1.4,stroke);
      path("M"+(x+14)+" "+(y+20)+"v-6q4-5 9 0v6",stroke,1.4);
    }
    function documentPage(x,y){
      rect(x,y,66,80);
      path("M"+(x+11)+" "+(y+14)+"h42",brick,2);
      for(let i=0;i<4;i++)path("M"+(x+11)+" "+(y+27+i*10)+"h"+(43-i%2*10),muted,1);
    }
    function oldAndNew(final=false){
      rect(21,52,126,72,"#f1dfc7","#ac765b");
      rect(191,52,128,72,"#e6eddf","#6c897b");
      label(34,74,"城西 · 三里河","heading"); label(204,74,"旧城 · 长安街","heading");
      label(34,99,final?"原案未实行":"梁陈选址");
      label(204,99,final?"仍在旧城设置":"旧城内选址");
      path("M152 86h32",muted,1.2,"none",{"stroke-dasharray":"3 3"});
    }
    switch(state){
      case "layout":
        oldCity(38,51);
        trace(path("M81 56v78",green,2),80);
        label(150,65,"北 · 内城和故宫","heading");
        label(150,93,"↓ 正阳门 · 内城南门");
        label(150,122,"↓ 永定门 · 外城南门");
        return;
      case "gates":
        oldCity(40,52);
        for(const [x,y] of [[40,65],[126,65],[62,52]])show(svg(g,"circle",{cx:x,cy:y,r:4.7,fill:brick}));
        label(154,68,"北墙 · 德胜门","heading");
        label(154,94,"西墙 · 西直门");
        label(154,120,"东墙 · 东直门");
        return;
      case "west":
        show(rect(18,80,111,40,"#efe0c6",brick));
        label(73,105,"拟建办公区","center");
        label(19,65,"西 · 公主坟"); label(147,65,"月坛 · 东");
        path("M138 102h52m-7-5 7 5-7 5",green);
        rect(199,80,115,40,"#e6eddf",green);
        label(257,105,"明清老城","center");
        label(170,145,"以地名说明选址方位","small");
        return;
      case "comparison": case "result":
        oldAndNew(state==="result");
        return;
      case "opening": case "breaches":
        path("M24 117h54m22 0h49",brick,8);
        cityGate(38,77);
        trace(path("M89 141v-45m-7 8 7-8 7 8",blue,2.8),66);
        label(169,83,title||"在门旁开豁口","heading");
        label(169,114,detail||"通道穿过城墙");
        return;
      case "walk": case "park":
        path("M26 127h291",old,1.4);
        path("M62 124l15-46h107l9 46Z",brick,2,"#e4c391");
        path("M73 78h111",green,2.9);
        path("M105 76v-14m0-1-6 4m6-5 8 4m41 7h16m-16 1v5m15-5v5",green,1.6);
        path("M217 126q-4 12 11 12h61q12 0 13-12",blue,2.6);
        label(93,60,"墙顶 · 种花、歇脚");
        label(211,106,"墙外 · 护城河");
        label(169,154,"环城公园设想 · 剖面示意","small");
        return;
      case "outer":
        oldCity(39,50);
        path("M31 102v34h102v-34",paper,5.6);
        show(path("M31 102v34h102v-34",muted,1.9,"none",{"stroke-dasharray":"4 4"}));
        label(150,72,"南侧一圈变成虚线","heading");
        label(150,98,"广安门、永定门、广渠门");
        label(150,123,"沿外城旧址辨方位");
        return;
      case "south-work": case "ring-work":
        oldCity(39,50,"lost");
        const south=state==="south-work";
        trace(path(south?"M29 79v26h87":"M132 105V43H30v49",blue,3.4),260);
        label(152,71,south?"沿内城南墙施工":"沿内城东、北、西墙施工","heading");
        label(152,101,south?"宣武门、前门一线":"东直门、西直门一线");
        label(152,126,"蓝线 · 施工走向示意");
        return;
      case "standing":
        cityGate(41,62);
        cityGate(210,62,green);
        label(64,112,"正阳门","center");
        label(231,112,"德胜门","center");
        label(64,138,"城楼和箭楼","small");
        label(231,138,"原箭楼","small");
        return;
      case "east": case "west-remnant": case "today":
        path("M21 114h105v-42",green,6.5);
        for(const [x,y] of [[32,108],[52,119],[76,108],[99,119],[124,93]])path("M"+x+" "+y+"v7",old,1.2);
        break;
      case "rebuilt":
        cityGate(53,82,"#765733");
        path("M34 122h79","#765733",1.7,"none",{"stroke-dasharray":"3 4"});
        break;
      case "archive":
        documentPage(32,52); documentPage(51,60);
        label(140,86,"中央行政中心选址建议","heading");
        label(140,114,"梁思成的城墙存废手稿");
        return;
      case "proposal":
        documentPage(38,53);
        break;
      case "capital":
        oldCity(23,49);
        break;
      default:
        path("M30 107q33 17 89-23m-9 0h9l-1 9",blue,2.3,"none",{"stroke-dasharray":"4 4"});
    }
    label(146,79,title,"heading");
    label(146,109,detail);
  }
  window.tourLiangCityStage={cards,draw};
})();
