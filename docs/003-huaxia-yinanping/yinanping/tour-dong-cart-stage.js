(() => {
  const cards={
    wenshui:["paper","上一回 · 山西文水","村里的三件小物","循地图向东南到赣榆","memory"],
    coast:["paper","1948年 · 黄海西岸","车从赣榆出发","城头镇 · 董力生家乡","compass"],
    tasks:["paper","乡亲编成支前队伍","送物资，送伤员","一个往前，一个往后","relay"],
    literacy:["paper","抗战时期 · 赣榆","董力生进了识字班","县妇救会的王新宇给她起名","book"],
    fields:["paper","中青墩村 · 抗战时期","和乡亲一起开荒","也组织互助组","field"],
    salt:["paper","赣榆 · 从村里到海边","和乡亲运盐","去向用现代海岸定位","salt"],
    stretcher:["paper","1947年 · 竹庭县","参加县担架队","竹庭县即今赣榆一带","carry"],
    carry:["paper","孟良崮一带 · 1947年","把伤员往山下送","担架由同伴一起抬","carry"],
    retold:["paper","早于淮海支前的一段经历","后来有电影演绎","担架山路未详","film"],
    rail:["paper","1948年秋 · 徐州","陇海铁路东西向","津浦铁路南北向","rail"],
    nianzhuang:["paper","淮海战役 · 第一阶段","碾庄在徐州东面","与赣榆同在徐州以东","east"],
    shuangdui:["paper","淮海战役 · 第二阶段","双堆集在徐州西南","今安徽濉溪一带","southwest"],
    chenguan:["paper","淮海战役 · 第三阶段","陈官庄在徐州以西","今河南永城一带","west"],
    west:["paper","从苏北沿海到内地","赣榆在战区东面","支前车队向西","west"],
    structure:["paper","馆藏独轮车 · 结构示意","一只轮，两根把手","用两手扶住车身的平衡","cart"],
    grain:["paper","1948年冬 · 赣榆支前队","先推粮食往西","地图只标行进方向","grain"],
    depot:["paper","粮食送进仓里","卸下一车，又接一程","仓点未详，画面只示过程","depot"],
    reload:["paper","地方所记的下一程","再装弹药往前送","国博也记这辆车运过两类物资","crate"],
    attribution:["paper","中国国家博物馆 · 馆藏","运粮和弹药的独轮车","藏品登记写有董力生","cart"],
    zhu:["paper","同一战役 · 宿迁支前队","朱永兰推车送米","另一位有记载的女民工","grain"],
    feet:["paper","宿迁女民工朱永兰","磨坏鞋后，光脚赶路","米送到部队宿营地","boots"],
    relay:["paper","供给和救护 · 接运示意","","","relay"],
    stations:["paper","江苏省档案馆 · 担架总队略图","设转运总站和分站","担架经各站接力往后送","stations"],
    hands:["paper","各做一段路","有人送来，有人接走","各队档案留下不同的姓名","hands"],
    "end-war":["paper","1949年初 · 淮海","战事告一段落","支前队伍准备复员","calendar"],
    return:["paper","淮海战役结束后","赣榆民工复员返乡","返乡方向示意","east"],
    honor:["paper","战后记功 · 馆藏说明","董力生获评支前模范","馆藏车留下了推车人姓名","record"],
    tractor:["paper","战后 · 山东广北农场","学开拖拉机下田","从人力小车转到农机","tractor"],
    students:["paper","农业机械化岗位","也教别的学员开车","一起学会使用新工具","tractor"],
    memorial:["paper","今天 · 赣榆中青墩村","故居和支前纪念馆","在董力生家乡可以寻访","house"],
    records:["paper","支前档案 · 不同县份","后续还能查到的人","民工名册、功劳和复员记录","record"],
    next:["paper","下一篇 · 1949年重庆","江竹筠的狱中家书","从独轮车接到一封信","letter"],
  };
  function draw({panel,state,title,detail,svg,move}) {
    const green="#446d5c", blue="#3f687b", ink="#263e37", rust="#9b5234", paper="#fff6df", ochre="#a88256", wheat="#d5b57d";
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const path=(d,stroke=ink,fill="none",width=1.75)=>svg(g,"path",{
      d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",
    });
    const rect=(x,y,width,height,fill,stroke=ochre,rx=2)=>svg(g,"rect",{x,y,width,height,rx,fill,stroke});
    const dot=(cx,cy,r,fill,stroke="none")=>svg(g,"circle",{cx,cy,r,fill,stroke});
    function label(x,y,value,style) {
      const node=svg(g,"text",{x,y,class:"tour-dl-"+style});
      node.textContent=value;
      return node;
    }
    function inset(x,y,scale,paint) {
      const elem=svg(g,"g",{transform:"translate("+x+" "+y+") scale("+scale+")"});
      paint(elem);
      return elem;
    }
    const fade=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{duration:400,delay,fill:"both"});
    const drift=(node,dx,duration=1350)=>move(node,[{transform:"translateX("+dx+"px)"},{transform:"translateX(0)"}],{duration,easing:"ease-in-out"});
    function dotNode(parent,cx,cy,r,fill,stroke=ink) {return svg(parent,"circle",{cx,cy,r,fill,stroke,"stroke-width":1.45});}
    function lineNode(parent,d,stroke,fill="none") {
      return svg(parent,"path",{d,stroke,fill,"stroke-width":2,"stroke-linejoin":"round","stroke-linecap":"round"});
    }
    function wheel(parent,x,y,r,rolling=true) {
      dotNode(parent,x,y,r,"#b48c59");
      const spokes=svg(parent,"g",{"transform-origin":x+" "+y});
      for(let a=0;a<4;a++) {
        const angle=a*Math.PI/4;
        const dx=(r-1)*Math.cos(angle),dy=(r-1)*Math.sin(angle);
        lineNode(spokes,"M"+(x-dx)+" "+(y-dy)+"L"+(x+dx)+" "+(y+dy),ink);
      }
      dotNode(parent,x,y,2.5,cream);
      if(rolling)move(spokes,[{rotate:"0deg"},{rotate:"-140deg"}],{duration:1480});
    }
    const cream="#ecddbb";
    function cart(parent,cargo,rolling) {
      wheel(parent,36,87,18,rolling);
      lineNode(parent,"M12 67L92 67L118 56M16 73L94 73L118 63M63 73L55 97",ink);
      lineNode(parent,"M26 69L24 55L82 55L90 68Z",ink,wheat);
      if(cargo==="crate"){
        lineNode(parent,"M39 54V34H75V54Z",rust,wheat);
        lineNode(parent,"M39 37L75 53M75 37L39 53",rust);
      }else if(cargo==="grain"){
        lineNode(parent,"M31 55Q26 40 37 31Q49 36 50 55Z",ochre,wheat);
        lineNode(parent,"M51 55Q44 38 57 32Q72 39 70 55Z",ochre,wheat);
        lineNode(parent,"M37 36h8M55 37h8",rust);
      }
    }
    if(state==="relay"||state==="tasks"){
      const info=[
        {y:70,label:"粮食和物资往前送",dir:"M26 76H143l-8-7m8 7-8 7",tone:rust,color:wheat},
        {y:109,label:"伤员往后方转运",dir:"M143 114H26l8-7m-8 7 8 7",tone:blue,color:cream},
      ];
      info.forEach(({y,label:text,dir,tone,color},i)=>{
        path(dir,tone,"none",2);
        fade(rect(i?79:45,y-9,18,14,color,tone),i*260);
        label(159,y+7,text,"title");
      });
      return;
    }
    path("M140 46V137","#c7b394");
    switch(cards[state][4]){
      case "memory":
        dot(32,115,10,paper,ochre);path("M53 94l20-9 17 23-20 12Z",ochre,paper);
        rect(95,103,21,14,wheat);break;
      case "compass":
        path("M17 113Q74 109 76 55M74 116v-7q14-14 44-12",blue,cream);
        dot(47,99,5,rust);break;
      case "book":
      case "record":
        rect(29,55,83,75,paper);
        for(let i=0;i<4;i++)path("M40 "+(72+i*12)+"h"+(59-i%2*12),i===0?rust:ochre);
        break;
      case "field":
        for(let i=0;i<4;i++)path("M24 "+(75+i*13)+"q36-13 89-4",green);
        break;
      case "salt": case "grain": case "crate": case "cart": {
        const cargo=state==="reload"?"crate":state==="structure"||state==="attribution"?"empty":"grain";
        const rolling=state==="grain"||state==="reload"||state==="zhu"||state==="salt";
        const cartStage=inset(5,28,1,parent=>cart(parent,cargo,rolling));
        if(rolling){
          const inner=svg(cartStage,"g");
          while(cartStage.firstChild!==inner)inner.append(cartStage.firstChild);
          drift(inner,14);
        }
        break;
      }
      case "carry":{
        const carrier=inset(9,21,1,parent=>{
          lineNode(parent,"M6 92L115 99",green);
          lineNode(parent,"M10 84L112 90M38 85Q64 76 91 88",ink,wheat);
          for(const x of [21,105]){
            dotNode(parent,x,66,5,green);
            lineNode(parent,"M"+x+" 74v15l-6 16m6-16 6 16",ink);
          }
        });
        fade(carrier);
        break;
      }
      case "film":
        rect(22,62,99,62,cream,green);path("M60 76l23 17-23 17Z",green,wheat);
        break;
      case "rail":
        path("M18 103h109M72 57v80M20 98h107M77 57v80",ink);
        dot(75,101,7,rust,paper);break;
      case "east": case "southwest": case "west":{
        const arm=cards[state][4]==="east"?"M29 96H113l-10-8m10 8-10 8":cards[state][4]==="southwest"?
          "M111 68L29 120l12-2m-12 2 7-10":"M114 96H28l10-8m-10 8 10 8";
        path(arm,rust,"none",2.75);break;
      }
      case "depot":
        rect(16,85,106,39,cream);
        path("M14 85l56-26 55 26Z",ink,green);
        fade(rect(33,100,17,17,wheat),100);fade(rect(58,100,17,17,wheat),300);fade(rect(83,100,17,17,wheat),500);break;
      case "boots":
        path("M23 112q35-5 40-31h18l3 32H26z",ink,ochre);
        path("M83 91l19-21m-11 1 14-3-3 13",green);
        break;
      case "stations":
        path("M23 97H115",blue,"none",2);
        [24,70,115].forEach((x,i)=>fade(dot(x,97,i===1?7:5,i===1?rust:blue,paper),i*160));break;
      case "hands":
        path("M19 102h31l17-12 8 8-14 18H19m105-14H94l-17-11-7 9 13 16h41",ink,wheat);
        fade(rect(56,67,33,17,cream));break;
      case "calendar":
        rect(31,62,77,61,paper);
        rect(31,62,77,15,rust,rust);
        path("M45 94l14 11 32-20",green,"none",3.2);break;
      case "tractor": {
        inset(6,25,1,parent=>{
          wheel(parent,83,86,17);
          wheel(parent,25,90,10);
          lineNode(parent,"M21 80V69H70V61H90L103 73V82L67 82L47 86H31Z",green,green);
          lineNode(parent,"M40 69V54M70 67V48l11-3m10 12V45h16",green);
        });
        break;
      }
      case "house":
        rect(27,83,89,38,cream);
        path("M17 85l55-25 54 25Z",ink,green);
        rect(60,93,22,28,wheat);break;
      case "letter":
        rect(20,73,101,47,paper);
        path("M22 75l49 25 47-25",ochre);break;
    }
    label(150,82,title,"title");
    label(150,109,detail,"detail");
  }
  window.tourDongCartStage={cards,draw};
})();
