(() => {
  "use strict";
  const photo="assets/tour/sources/yuan-tomb-daoguang-stele.webp";
  const cards={
    gate:["paper","今日东花市 · 院落方位示意","斜街52号 · 由南门入院","朝北先到祠堂，墓在祠后"],
    backCourt:["paper","今日东花市 · 院落方位示意","墓在祠后，碑在墓前","院内格局据文保资料示意"],
    retold:["retold","家族传述 · 佘幼芝转述","先祖把人收葬在家中后院","具体经过未见同时记录"],
    oralChain:["retold","家族传述 · 佘幼芝的童年","伯父一遍遍讲，佘幼芝听","“佘义士”是后人传下的称呼"],
    writtenWord:["retold","佘幼芝口述 · 幼时听不懂","母亲写下「谋士」二字","从家里听见，也从家里认得了字"],
    positions:["retold","家族传述与别种文字说法","谋士、仆人，两种说法并存","佘幼芝按家里听到的说法讲"],
    unknown:["retold","家族传述 · 记录的边界","先祖姓名、收殓经过未详","地图只定位到墓祠院落"],
    dateOnStone:["archive","碑刻实物 · 袁墓前石碑","右侧纪年","道光十一年二月 · 1831年"],
    signedStone:["archive","碑刻实物 · 袁墓前石碑","左侧署名","乡后进吴荣光拜题"],
    reading:["archive","碑刻实物 · 正题七字"],
    stoneLimits:["archive","碑刻实物 · 可见的内容","墓主、题名、落款","收葬的经过另见家族传述"],
    uncle:["retold","佘幼芝口述 · 1952年","伯父想让祠墓留在原址","老一辈守墓人寻找帮助"],
    petition:["paper","1952年 · 联名请求保留祠墓","叶恭绰、李济深、章士钊、柳亚子","一封信为东花市原址请留"],
    restorationTablet:["archive","祠堂里的碑 · 1952年重修","李济深撰文，叶恭绰书","道光碑记墓主，这块碑记修葺"],
    damage:["retold","佘幼芝口述 · 院落受损","墓祠一度成为居民杂院","她后来为原址修缮奔走"],
    carriedLetter:["retold","佘幼芝口述 · 托人捎信","从工作单位捎到文物部门","只画信件关系，旧机关址未标"],
    writing:["retold","焦颖回忆 · 父母整理材料","焦立江夜里写，佘幼芝一起读","写好后再带出院门"],
    notebooks:["paper","受访记录 · 走访用的本子","去哪里、见谁、说了什么","图为本子示意"],
    keepSite:["paper","京粤之间 · 佘幼芝的诉求","有人来访，她仍希望原址修缮","路线只表示联络和来访方向"],
    repair:["archive","1992年 · 第一次近年修缮","原址修复墓祠","接着看院里怎样维持日常"],
    sweep:["retold","佘幼芝访谈 · 修墓以后","清扫墓前，修剪松柏","图为动作示意"],
    opening:["archive","2002年 · 再次修缮","墓祠向公众开放","院址仍在东花市"],
    movingOut:["retold","焦颖回忆 · 院子公开以后","住在院里的佘家搬出","搬家线路和住处没有落图"],
    protection:["archive","2006年 · 第六批全国重点文物保护单位","由文保人员维护墓祠","仍在东花市斜街52号"],
    recorder:["memory","焦颖回忆 · 想把往事录下来","录音笔准备好了","母亲病重，没能留下这段录音"],
    interview:["memory","焦颖 · 把家里的往事讲出来","父母写材料、母亲奔走","东莞摄制人员赴北京访问"],
    flowers:["memory","2024年 · 清明前","焦颖带花回到墓祠","仍是东花市的这座院子"],
  };

  function draw({panel,state,title,detail,text,svg,path,words,move}){
    const scene=svg(panel,"g",{"aria-hidden":"true","data-she-guardian-state":state});
    const ink=(d,style="ink",parent=scene)=>path(parent,d,"tour-ql-"+style);
    const label=(x,y,value,parent=scene)=>words(parent,x,y,value,"tour-ql-label");
    const appear=group=>move(group,[{opacity:0,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:610,easing:"ease-out"});
    const plaque=(labelText,x,y,width,highlight=false)=>{
      const node=svg(scene,"g",{});
      svg(node,"rect",{x,y,width,height:23,rx:4,class:highlight?"tour-ql-warm":"tour-ql-paper"});
      label(x+width/2,y+16,labelText,node);
      return node;
    };
    function line(d,parent=scene){
      const arrow=ink(d,"arrow",parent);
      arrow.setAttribute("pathLength","1");
      move(arrow,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:820,easing:"ease-out"});
    }
    function sheet(x,y,kind="document"){
      const group=svg(scene,"g",{transform:`translate(${x} ${y})`,"data-object":kind});
      ink("M0 0h45l8 8v40H0zM45 0v8h8","paper",group);
      ink("M8 16h33m-33 9h33m-33 9h23","ink",group);
      return group;
    }
    function house(x,y){
      const group=svg(scene,"g",{transform:`translate(${x} ${y})`,"data-object":"courtyard-gate"});
      ink("M0 15 58 0l58 15H0Zm10 0h96v28H10zm35 28V24h27v19","sand",group);
      return group;
    }

    if(["dateOnStone","signedStone","reading"].includes(state)){
      svg(scene,"image",{href:photo,x:21,y:43,width:85,height:132,preserveAspectRatio:"xMidYMid meet","data-object":"stele-photo"});
      const row=(y,text)=>label(215,y,text);
      if(state==="reading"){
        row(62,"正题 · 自上向下读");
        words(scene,121,100,text,"tour-she-inscription");
        row(129,"右款 · 道光十一年二月");
        row(152,"左款 · 吴荣光题");
      }else{
        const date=state==="dateOnStone";
        row(63,date?"右款 · 纪年":"左款 · 署名");
        words(scene,123,98,date?"大清道光十一年二月":"乡后进吴荣光拜题","tour-ql-title");
        ink(date?"M87 74h24v15h9":"M67 133h43V90h10","revision");
        row(140,date?"1831年 · 农历二月":"按碑面所写，题者为吴荣光");
      }
      words(panel,123,177,"Walter Grassroot · CC BY-SA 3.0","tour-she-photo-credit");
      appear(scene);
      return;
    }

    if(["gate","backCourt","restorationTablet","repair","opening","movingOut","protection","keepSite"].includes(state)){
      house(36,65);
      ink("M156 89h36","arrow");
      const grave=svg(scene,"g",{"data-object":"grave-and-stele"});
      ink("M202 100H310m-71 0q6-26 31-26t34 26m-98 0V66h18v34m-22 6h110","land",grave);
      label(92,120,"南 · 祠堂");
      label(261,120,"北 · 袁墓与碑");
      if(state==="backCourt" || state==="restorationTablet") line("M147 83h46m-7-5 7 5-7 5");
      if(state==="movingOut") line("M91 109H22m6-6-6 6 6 6");
    }else if(state==="sweep" || state==="flowers"){
      ink("M62 111H271M74 111q8-32 42-32 34 0 42 32m25 0V67h21v44","land");
      if(state==="sweep"){
        const broom=svg(scene,"g",{"data-object":"broom"});
        ink("M267 60l-23 36-14 13 24 9 6-19zm-21 40-8 12m14-11-9 13","sand",broom);
        move(broom,[{transform:"translateX(3px)"},{transform:"translateX(-8px)"},{transform:"none"}],{duration:1350,easing:"ease-in-out"});
      }else{
        ink("M223 87q-9-14-17-3 6 11 17 3 14 3 12-7-9-6-12 7l-12 22m12-22 8 19","revision");
      }
    }else if(["retold","oralChain","positions","unknown","uncle","interview"].includes(state)){
      const [left,right]={
        retold:["佘义士","后院"],oralChain:["伯父讲","佘幼芝听"],positions:["家中说谋士","另有仆人之说"],
        unknown:["称佘义士","真实姓名未详"],uncle:["伯父奔走","请求原址保留"],interview:["焦颖口述","摄制者记录"],
      }[state];
      plaque(left,23,62,109,true);
      plaque(right,201,91,115);
      if(state==="oralChain" || state==="interview" || state==="uncle")line("M130 80q27 26 68 22m-7-5 7 5-7 5");
      else ink("M144 82h36m-36 13h36","ink");
    }else if(state==="writtenWord"){
      sheet(48,62);
      words(scene,149,96,"谋士","tour-ql-title");
      line("M109 85h33m-6-5 6 5-6 5");
    }else if(state==="recorder"){
      ink("M134 57h69v58h-69zM147 68h42v12h-42zm-1 30h43m-43 6h34","sand");
      svg(scene,"circle",{cx:170,cy:88,r:3,class:"tour-ql-warm"});
      label(240,94,"录音笔");
    }else if(state==="damage"){
      house(51,66);
      ink("M153 69l-22 12 25 4-18 19","revision");
      label(260,92,"墓祠受损");
    }else if(state==="stoneLimits"){
      plaque("题名 · 署名 · 年月",21,71,139,true);
      plaque("最初收葬 · 家族传述",177,71,145);
      ink("M169 58v59","ink");
    }else{
      sheet(50,61,state==="notebooks"?"notebook":"petition");
      const next=sheet(226,70,state==="notebooks"?"notebook":"document");
      if(state==="carriedLetter" || state==="petition")line("M105 87q54-25 115 2m-7-6 7 6-8 3");
      else appear(next);
      label(165,122,{carriedLetter:"托人带信",petition:"联名请留",writing:"查资料 · 写材料",notebooks:"地点 · 姓名 · 来往"}[state]);
    }
    words(panel,17,150,title,"tour-ql-title");
    words(panel,17,174,detail,"tour-ql-caption");
    appear(scene);
  }
  window.tourSheGuardianStage={cards,draw};
})();
