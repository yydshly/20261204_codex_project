(() => {
  "use strict";

  const cards={
    coast:["archive","1937年 · 沿海战事扩大","上海等港口相继失守","海运直接转进内地越来越难。"],
    plan:["archive","1937年末 · 云南","筹修连接英属缅甸的公路","现有滇越铁路也仍在运输。"],
    bridge:["archive","中国境内新修段 · 怒江","从惠通桥跨过怒江","桥在谷底，西岸还有盘山路。"],
    county:["archive","腾冲 · 民工出工地","部分腾冲民工在惠通桥西岸筑路","腾冲城区在主路以北。"],
    workers:["archive","1938年 · 工地","妇女、老人和少年都有人上工","各县按工段组织。"],
    hoe:["archive","筑路工序 · 挖土","用锄头挖路","许多工地以手工为主。"],
    hammer:["archive","筑路工序 · 碎石","石料要用手锤敲碎","示意工序，未按某条工段复原。"],
    roller:["archive","筑路工序 · 压路","用石碾压实路面","档案影像可见当时使用石碾。"],
    food:["archive","1938年 · 工地口粮","许多人自带干粮","还有人典当、借钱才筹到饭钱。"],
    yang:["memory","杨菊英晚年回忆 · 摄录在施甸","母亲挖路，七岁的她清碎石","回忆没有标明当年工地确址。"],
    petition:["paper","1938年6月7日 · 腾冲民工代电","尹自忠等人催办伙食","可放大实际刊出的档案。"],
    pawn:["archive","代电所写 · 家里和工地","靠借钱、卖衣物筹伙食","这些是代表向省建设厅陈述的处境。"],
    ask:["paper","代电所请 · 民工伙食","请求落实伙食费","省建设厅是这份代电的收文机关。"],
    reply:["paper","这份代电留下的内容","工人请求落实伙食","公开材料中还查不到补发到哪些人。"],
    opening:["archive","1938年下半年 · 滇缅公路通车","中国段和缅甸段接通","通车后继续补建和养护。"],
    transfer:["archive","缅北腊戍 · 运输换装","从火车换到汽车","货车经畹町入境云南。"],
    continued:["archive","通车以后","路段继续补建、养护","工程清册到1939年才报移交。"],
    lufeng:["archive","1939年2月 · 禄丰米川乡","调查表记死亡民工68人","这是该乡统计。"],
    casualties:["paper","1939年7月 · 腾冲伤亡民工表","第六工程段上报的名单","可打开原页读姓名与其他栏。"],
    name:["paper","腾冲县伤亡民工一览表 · 一页","李龙生，名单里的一个名字","同页还登记年龄、住处、地点、日期及原因。"],
    register:["archive","1939年7月18日 · 移交清册","昆明至畹町，959公里","另列桥梁、涵洞和路面等。"],
    kept:["memory","云南省档案馆 · 文件存留","一条公路，几种不同的原始记录","工程表、民工代电和伤亡表都能查到。"],
    exhibit:["memory","2025年 · 云南省档案馆的展览","几种原始档案合在一起展出","首展在昆明市博物馆。"],
  };
  const rows={
    coast:[["上海","沿海港口战事"],["云南","筹划陆上运输"]],
    plan:[["滇越铁路","沿用"],["滇缅公路","新开对外运输线"]],
    bridge:[["东岸","从保山下来"],["西岸","松山、龙陵方向"]],
    county:[["腾冲","县里组织民工"],["惠通桥、松山","部分腾冲工段"]],
    workers:[["沿线各县","分派民工"],["山地工段","妇女、老人、孩子也出工"]],
    food:[["起初","自己带干粮"],["后来","有人要借贷、典当"]],
    yang:[["母亲","用锄头挖土"],["杨菊英","在旁边清碎石"]],
    pawn:[["家里","少了挣钱的人"],["工地","变卖衣物和行李"]],
    ask:[["发出","腾冲民工代表"],["收文","云南省建设厅"]],
    reply:[["档案记下的","申请落实伙食费"],["发到哪些人手里","尚未查明"]],
    opening:[["1938年","已有汽车通行"],["1939年","工程移交清册"]],
    transfer:[["铁路","仰光 → 曼德勒 → 腊戍"],["汽车","腊戍 → 畹町 → 昆明"]],
    continued:[["先通车","已有车辆运货"],["继续修","补路面、桥梁等"]],
    lufeng:[["50名","男工"],["18名","女工"]],
    name:[["姓名","李龙生"],["登记的内容","地点、日期与原因"]],
    register:[["昆明至畹町","959公里"],["全线工程","移交清册逐项列出"]],
    kept:[["民工代电","为什么催伙食"],["工务表册","修了多少、谁没回来"]],
    exhibit:[["民工代电","腾冲"],["伤亡表","地方与工段"],["工程清册","中国段"]],
  };
  const images={
    petition:["burma-road-petition.webp","腾冲民工请求落实伙食费的代电"],
    casualties:["burma-road-casualties.webp","腾冲县伤亡民工一览表"],
  };
  const works={
    hoe:["M26 34L50 3M19 33l7 2 11 3","挖土"],
    hammer:["M30 35L47 13M41 6l13 10 4-6L46 1zM13 36l8-8 14 8","敲石"],
    roller:["M24 13h22l11 11M45 13l-5-7M20 35h35","压实"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const text=(target,x,y,value,style)=>words(target,x,y,value,"tour-burma-road-"+style);
    const paper=(target,x,y,width,height)=>svg(target,"rect",{x,y,width,height,rx:4,class:"tour-burma-road-paper"});
    const reveal=(node,delay=0)=>move(node,[{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:430,delay,easing:"ease-out"});
    text(layer,17,55,title,"title");
    if (images[state]) {
      const [file,label]=images[state];
      const sheet=svg(layer,"g",{"data-burma-document":state});
      paper(sheet,17,64,303,81);
      svg(sheet,"image",{x:19,y:66,width:299,height:77,href:"assets/tour/sources/"+file,"aria-label":label});
      reveal(sheet);
      return;
    }
    if (state in works) {
      Object.entries(works).forEach(([kind,[shape,label]],index)=>{
        const x=17+104*index;
        const item=svg(layer,"g",{"data-burma-tool":kind,"data-active":String(state===kind)});
        paper(item,x,63,98,47);
        const picture=svg(item,"g",{transform:"translate("+(x+8)+" 66)"});
        const tool=path(picture,shape,"tour-burma-road-line");
        if (kind==="roller")svg(picture,"circle",{cx:47,cy:24,r:11,class:"tour-burma-road-line"});
        text(item,x+63,95,label,"detail");
        if (kind===state)move(tool,[{translate:"0 -2px"},{translate:"4px 1px"},{translate:"0 -2px"}],
          {duration:1100,iterations:3,easing:"ease-in-out"});
      });
      text(layer,17,123,detail,"detail");
      return;
    }
    const values=rows[state];
    const width=values.length===3?98:148;
    values.forEach(([label,description],index)=>{
      const x=17+index*(width+6);
      const item=svg(layer,"g",{"data-burma-card":label});
      paper(item,x,65,width,44);
      text(item,x+8,83,label,"label");
      text(item,x+8,100,description,"detail");
      reveal(item,index*140);
    });
    text(layer,17,123,detail,"detail");
  }

  window.tourBurmaRoadStage={cards,draw};
})();
