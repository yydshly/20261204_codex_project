(() => {
  "use strict";
  const cards={
    doctor:["paper","苏州洞庭 · 吴县医者","吴有性，字又可","用书页回看那一年的病家"],
    months:["archive","《温疫论·自序》· 崇祯辛巳","1641年 · 农历五六月疫况加重","书影取1803年京都翻刻本所收自序"],
    gazetteer:["archive","地方记录 · 清代《乾隆吴江县志》","吴江 · 追记1641年大疫","县志保留陈家姓名，住宅无确址"],
    family:["memory","《乾隆吴江县志》· 吴江病家","陈君山一家多人病亡","方志追记，屋内画面为示意"],
    door:["memory","《乾隆吴江县志》· 吴江病家","邻里怕染病，未敢探门","据县志所记的反应示意"],
    waiting:["paper","《温疫论·自序》· 另一些病家","听说等几天就会自己好","这些病家的姓名未载"],
    delayed:["paper","《温疫论·自序》· 另一些病家","等到病重，已耽误诊治","病程只按原文的概述呈现"],
    symptoms:["paper","《温疫论·温疫初起》· 观察","先怕冷，后来只发热","这是书中写的一种病程"],
    differentCourses:["paper","《温疫论》上卷 · 病情变化","起初病势不显，几天后加重","书里记着几种不同的变化"],
    oldCategory:["paper","《温疫论·自序》· 当时的医书","有人仍把它归作「伤寒」","这里是古代医书里的病类"],
    separate:["archive","《温疫论·自序》· 为什么写","症状有些像，病的变化却不同","吴有性专门写下温疫"],
    historicalTheory:["paper","历史解释 · 吴有性提出的术语","「戾气」是他对疫病成因的解释","据《温疫论·自序》和《原病》"],
    mouthNose:["paper","历史解释 · 《原病》","吴有性认为可由口鼻进入","用古代医者的理论理解此图"],
    questions:["paper","原书留下的观察和问题","一家人为何接连病倒","发病以后又为何变化不一"],
    modernAgent:["modern","现代医学 · 概念说明","病原体 · 导致感染的病因","例如细菌或病毒"],
    modernTransmission:["modern","现代医学 · 概念说明","传播途径 · 病原怎样到达人","病原与途径需要分别查证"],
    modernLimits:["modern","区分历史解释与现代概念","「戾气」不能对应某一种病原体","这里比较概念，不为明末疫情确诊"],
    records:["modern","现代回看 · 有什么证据","史料记下多地发病、成户染疫","各地具体病原及彼此关系仍待考"],
    date:["archive","《温疫论·自序》· 作者落款","1642年 · 崇祯壬午仲秋","书影取1803年翻刻本所收自序末页"],
    study:["archive","《温疫论·自序》· 落款","姑苏洞庭 · 淡淡斋","图上只到洞庭一带"],
    openBook:["archive","《温疫论·自序》· 写给后来人","把经验写下来，请读者指正","让没有留名的病家进入文字记录"],
    continued:["archive","清代 · 后世医者读原书","戴天章继续讨论疫病","另成《广瘟疫论》"],
    siku:["archive","乾隆年间 · 文渊阁本","《四库全书》收入《温疫论》","今藏台北故宫博物院"],
    kyoto:["archive","早稻田大学图书馆 · 馆藏书目","1803年 · 京都翻刻","《瘟疫论类编》扉页为馆藏书影"],
    backToPreface:["archive","京都翻刻本 · 卷首","翻开仍能读到吴有性的自序","重编本保存了1641年的病家记录"],
    capitalNotice:["archive","另一条史料 · 《明史·庄烈帝本纪》","1643年 · 京师大疫","农历二月至九月"],
    capitalAid:["memory","《明史·庄烈帝本纪》· 京师","朝廷下令施粥救治、收葬","史书另记此年事，地图按北京定位"],
  };

  const scans={
    date:["wenyi-signature.webp","崇祯壬午仲秋","署地姑苏洞庭"],
    kyoto:["wenyi-kyoto.webp","1803年京都翻刻","吴有性原著 · 刘奎等重编"],
    backToPreface:["wenyi-preface.webp","《类编》中的自序","1803年京都翻刻本"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"data-wu-state":state,"aria-hidden":"true"});
    const ink=(d,style="ink",parent=layer)=>path(parent,d,"tour-ql-"+style);
    const label=(x,y,value)=>words(layer,x,y,value,"tour-ql-label");
    const shift=(element,x,y)=>move(element,[
      {opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"none"},
    ],{duration:640,easing:"ease-out"});
    function block(x,y,width,value,style="paper"){
      const group=svg(layer,"g",{});
      svg(group,"rect",{x,y,width,height:25,rx:4,class:"tour-ql-"+style});
      words(group,x+width/2,y+17,value,"tour-ql-label");
      return group;
    }
    function arrow(d){
      const line=ink(d,"arrow");
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:920,easing:"ease-out"});
    }
    function book(x,y,style="paper"){
      const volume=svg(layer,"g",{"data-object":"book"});
      ink(`M${x} ${y}q22-9 43 0 21-9 43 0v42q-21-8-43 2-23-10-43-2z`,style,volume);
      ink(`M${x+43} ${y}v42m-34-30h24m-24 8h24m20-8h24m-24 8h24m-68 8h17m29 0h18`,"ink",volume);
      return volume;
    }
    function sequence(items,tones=["paper","land","warm"]){
      const nodes=items.map((text,index)=>block(19+109*index,84,83,text,tones[index]));
      arrow("M104 97h23m-7-5 7 5-7 5m85-5h25m-7-5 7 5-7 5");
      shift(nodes[2],-5,1);
    }
    function house(closed){
      ink("M18 92 65 57l47 35M29 90h71v44H29z","sand");
      ink(closed?"M51 134V98h28v36M63 98v36":"M52 134V98h25v36","ink");
      return svg(layer,"g",{});
    }
    function person(x,y,style,parent=layer){
      svg(parent,"circle",{cx:x,cy:y,r:5,class:"tour-ql-"+style});
      ink(`M${x-6} ${y+7}h12l5 15h-22z`,style,parent);
    }

    if(state==="months"){
      svg(layer,"image",{href:"assets/tour/sources/wenyi-preface.webp",x:16,y:43,width:49,height:52,preserveAspectRatio:"xMidYMid meet"});
      words(layer,77,65,title,"tour-ql-title");
      words(layer,77,88,"早稻田大学图书馆藏 · 京都翻刻本","tour-ql-caption");
      return;
    }
    if(scans[state]){
      const [file,tag,note]=scans[state];
      svg(layer,"image",{href:"assets/tour/sources/"+file,x:15,y:44,width:99,height:101,preserveAspectRatio:"xMidYMid meet"});
      words(layer,124,75,tag,"tour-ql-title");
      words(layer,124,98,note,"tour-ql-caption");
      words(layer,124,123,"早稻田大学图书馆藏","tour-ql-caption");
    }else if(state==="family" || state==="door"){
      const people=house(state==="door");
      if(state==="family"){
        [164,212,260].forEach((x,index)=>person(x,87,index===0?"warm":"cloth",people));
        shift(people,0,6);
        label(211,133,"陈家 · 人数示意");
      }else{
        person(234,89,"cloth",people);
        person(277,89,"cloth",people);
        ink("M128 101h67","seam");
        label(246,137,"亲戚邻里停在外面");
        shift(people,7,0);
      }
    }else if(state==="waiting" || state==="delayed"){
      sequence(["有人发病","等待自愈",state==="waiting"?"尚未求诊":"病势加重"]);
      label(170,139,"《温疫论》记下的处境示意");
    }else if(state==="symptoms"){
      sequence(["先怕冷","随后发热","只发热"]);
    }else if(state==="differentCourses"){
      block(25,79,98,"起初病势不显","paper");
      block(212,79,103,"数日后加重","warm");
      arrow("M129 90h73m-8-6 8 6-8 6");
      label(168,139,"原书也记有其他变化");
    }else if(["historicalTheory","mouthNose","questions","modernAgent","modernTransmission","modernLimits","records"].includes(state)){
      if(state==="historicalTheory"){
        block(28,80,103,"四时气候","paper");
        block(208,80,105,"戾气","warm");
        ink("M151 79v30","seam");
        label(169,137,"他将温疫与通常风寒区分");
      }else if(state==="mouthNose"){
        ink("M72 115q-15-50 21-53 24 0 29 18l14 12h-14v17l-14 5v29H79v-15Z","sand");
        arrow("M212 92h-70m8-5-8 5 8 5");
        label(242,96,"由口鼻进入");
        label(254,135,"吴有性当时的解释");
      }else if(state==="questions"){
        block(23,85,142,"一户人接连病倒","warm");
        block(178,85,139,"病势变化不同","paper");
      }else if(state==="modernAgent"){
        block(28,79,115,"病原体是什么","water");
        block(185,79,126,"细菌或病毒等","paper");
        arrow("M149 92h29");
        label(170,138,"这页只解释现代术语");
      }else if(state==="modernTransmission"){
        sequence(["感染来源","传播途径","感染对象"],["water","water","paper"]);
        label(170,139,"途径与具体病原分开查证");
      }else {
        block(22,68,139,state==="modernLimits"?"古代术语 · 戾气":"已有 · 疫病记载","paper");
        block(176,68,141,state==="modernLimits"?"现代术语 · 病原体":"待考 · 具体病原","water");
        ink("M169 64v55","seam");
        label(170,134,state==="modernLimits"?"两种概念不能直接等同":"史料也未证实来自同一传播链");
      }
    }else{
      const books={
        doctor:["洞庭东山","吴有性"],gazetteer:["吴江县志","崇祯十四年"],
        oldCategory:["旧医书的病类","当时的处理"],separate:["诊治观察","另立温疫一论"],
        study:["自序落款","书斋确址未详"],openBook:["观察与经验","写下来请指正"],
        continued:["吴有性原书","戴天章续论"],siku:["温疫论","文渊阁抄本"],
        capitalNotice:["京师大疫","1643年二月至九月"],capitalAid:["施粥疗治","收葬遗体"],
      };
      if(state==="capitalAid"){
        ink("M48 92h72l-14 28H63zm10 0q25-15 52 0","sand");
        ink("M59 79l5-10m17 8 3-11m17 14 6-10","seam");
      }else book(32,65);
      shift(book(220,65,state==="capitalNotice"?"warm":"paper"),6,2);
      label(77,138,books[state][0]);
      label(261,138,books[state][1]);
    }
    words(layer,17,163,title,"tour-ql-title");
    words(layer,17,180,detail,"tour-ql-caption");
  }
  window.tourWuYouxingStage={cards,draw};
})();
