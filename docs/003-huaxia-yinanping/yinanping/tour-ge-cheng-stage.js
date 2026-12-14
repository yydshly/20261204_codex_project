(() => {
  "use strict";

  const cards={
    work:["loom","万历年间 · 苏州织造","机户出钱置机，织工上机拿工钱","织造养活出本钱和出力的两种人家"],
    dye:["loom","苏州旧城 · 织机与染坊","机房织布，染坊另有染工","这两处的生计，都会被停工牵连"],
    name:["house","《明神宗实录》· 曹时聘疏","葛成，奏疏里写作葛贤","苏州织工，后来到府衙自首"],
    capital:["loom","一张织机 · 谁出钱","机户出钱买机、置原料","织工靠上机做活挣钱"],
    weave:["loom","一张织机 · 谁出力","织工穿梭织布，开机才有活","织机和染坊是两种用工场所"],
    flood:["loom","《明神宗实录》· 曹时聘疏","水灾后麦收不好","奏报从平日赖以谋生的织染说起"],
    quote:["loom","《明神宗实录》卷三六一 · 曹时聘疏"],
    collect:["reports","曹时聘奏报 · 起初怎么收","设关卡，主要向过往商人征税","孙隆兼管苏杭织造与税务"],
    extra:["reports","曹时聘奏报 · 后来的加派","黄建节等擅自加征","黄建节是孙隆的手下"],
    rumor:["rumor","曹时聘奏报 · 城中传开的说法","传言：一张织机交三钱银","奏报称为妄议，未见正式税令"],
    stop:["loom","苏州旧城 · 机房与染坊","机户关门停织，染坊也停工","织工、染工同时失去做活的机会"],
    wages:["loom","曹时聘报给朝廷的数目","织工数千失业，染工也有数千","数目为奏报所载"],
    clash:["house","苏州旧城 · 冲突发生","黄建节被杀，部分房屋被焚","孙隆和曹时聘随后各自上奏"],
    sun:["reports","奏报先后摆上案头","孙隆指称人群焚掠、围逼衙门","另一份奏报对抢掠有不同说法"],
    cao:["reports","同一场冲突 · 两份奏报","曹时聘记伤亡和烧房，称无抢掠","两份奏报对是否抢掠的说法不同"],
    dispersal:["reports","曹时聘奏报 · 地方官出面","劝说后人群散去","巡抚在奏报里也写到缺粮和停工"],
    surrender:["house","曹时聘奏报 · 苏州府衙","葛贤到府自首","市街到府衙的画面为示意"],
    responsibility:["house","曹时聘奏报 · 葛贤到案","自请受刑，求勿牵累众人","奏疏把人群散去和葛贤到案分开记"],
    reply:["reports","《明神宗实录》· 朝廷答复","查办列名八人，其余胁从免追","织工何时复工，这份奏报没有交代"],
    prison:["house","《虎丘新志》· 葛贤后来怎样","在狱多年，后来获释","现存两份同时奏报未载出狱日期"],
    beside:["memory","山塘街 · 葛成墓在五人墓西侧","地方志记他晚年住在五人墓旁","图示只表示两墓的相对位置"],
    years:["memory","山塘街 · 两场风波相隔二十五年","1601年停织案，1626年五人案","两处墓地分别对应两次不同的事"],
    stone:["memory","陈继儒撰墓记 · 旧志载墓题","文震孟题写墓题","字样据旧志排版"],
    protected:["memory","苏州市区第一批吴文化地名保护名录","葛成墓和五人墓分别列名","今天可在山塘街寻访"],
  };
  const policy={
    collect:["过往商人","设关收税"],extra:["黄建节等","加派征收"],rumor:["街上传言","一机三钱"],
    dispersal:["地方官劝说","人群散去"],reply:["列名八人查办","其余胁从免追"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true","data-ge-cheng-state":state});
    const drawPath=(d,kind="ink",into=art)=>path(into,d,"tour-gc-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-gc-label");
    const slide=(node,x=0,y=7,duration=770)=>move(node,[
      {opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    function tag(x,y,width,value,active=false,into=art){
      const group=svg(into,"g",{});
      svg(group,"rect",{x,y,width,height:24,rx:3,class:active?"tour-gc-highlight":"tour-gc-paper"});
      label(x+width/2,y+17,value,group);
      return group;
    }
    function building(x,y,closed,kind){
      const group=svg(art,"g",{transform:`translate(${x} ${y})`,"data-workshop":kind});
      drawPath("M-38-10L0-31l38 21zM-29-10h58v44h-58z","wood",group);
      drawPath(closed?"M-18-2h36v35h-36zM0-1v33":"M-18-2l8 4v28l-8 3zm36 0-8 4v28l8 3z","ink",group);
      return group;
    }
    function loom(stopped=false){
      const group=svg(art,"g",{"data-loom-motion":stopped?"stopped":"running"});
      drawPath("M25 58h152m-143 0v56m132-56v56m-142 0h157M49 69h105M49 97h105M57 71v27m12-27v27m12-27v27m12-27v27m12-27v27m12-27v27m12-27v27m12-27v27","ink",group);
      drawPath("M47 75h108v20H47z","cloth",group);
      const shuttle=drawPath("M54 85l13-4 13 4-13 4z","shuttle",group);
      if(!stopped)move(shuttle,[{transform:"translateX(0px)"},{transform:"translateX(64px)"},{transform:"translateX(0px)"}],
        {duration:1590,easing:"ease-in-out",iterations:Infinity});
      return group;
    }
    function document(x,y,labelText,tone){
      const group=svg(art,"g",{"data-report-side":tone});
      svg(group,"rect",{x,y,width:136,height:69,rx:3,class:tone==="sun"?"tour-gc-report-sun":"tour-gc-paper"});
      drawPath(`M${x+12} ${y+30}h112m-112 22h112`,"rule",group);
      label(x+68,y+23,labelText,group);
      return group;
    }
    function profile(x,y){
      const pivot=svg(art,"g",{transform:`translate(${x} ${y})`});
      const g=svg(pivot,"g",{"data-figure":"ge-cheng"});
      drawPath("M12 4a7 7 0 1 1-14 0 7 7 0 0 1 14 0zM-2 11h14l9 29h-32zM-1 42l-4 16m17-16 5 16","figure",g);
      return g;
    }
    function marker(x,y,name,primary){
      const g=svg(art,"g",{transform:`translate(${x} ${y})`,"data-memory":name});
      drawPath("M-37 59h74v10h-74zM-24 59V13Q0-8 24 13v46z",primary?"earth":"stone",g);
      label(0,39,name,g);
      return g;
    }
    if(showingQuote){
      drawPath("M17 48q151-6 306 0v92q-156-6-306 0z","paper");
      const cut=text.indexOf("，",text.indexOf("，")+1)+1;
      words(art,170,82,text.slice(0,cut),"tour-gc-quote");
      words(art,170,113,text.slice(cut),"tour-gc-quote");
      slide(art);
      words(panel,17,171,"曹时聘把机户与织工的生计一同写进奏疏","tour-gc-caption");
      return;
    }
    if(["work","dye","capital","weave","flood","stop","wages"].includes(state)){
      const stopped=state==="stop"||state==="wages";
      const machine=loom(stopped);
      building(261,88,stopped,"dye");
      if(state==="stop"){
        slide(drawPath("M22 55h160v62H22z","closed"),0,-12,960);
        machine.setAttribute("opacity",".47");
      }
      label(105,136,stopped?"机房停织":"机房织布");
      label(260,136,stopped?"染坊关门":"染坊染布");
      if(state==="dye")slide(drawPath("M221 112h23m39 0h23","mark"),0,0,830);
      if(state==="capital")slide(tag(179,43,116,"机户出本钱",true),8,0,910);
      if(state==="flood")slide(tag(185,43,120,"水灾后麦收歉",true),0,-5,870);
      if(state==="wages")slide(tag(127,46,96,"工钱断了",true),0,5,820);
    } else if (state==="sun"||state==="cao"){
      const sun=document(23,49,"孙隆奏报","sun");
      label(91,95,"称有抢掠",sun);
      const cao=document(180,49,"曹时聘奏报","cao");
      label(248,95,state==="sun"?"随后展开":"称没有抢掠",cao);
      if(state==="sun")slide(sun,-10,0,800);
      else slide(cao,12,0,890);
    } else if(policy[state]){
      const [first,second]=policy[state];
      tag(18,68,136,first);
      drawPath("M156 80h25l-5-4m5 4-5 4","mark");
      slide(tag(185,68,136,second,true),12,0,940);
    } else if(["name","clash","surrender","responsibility","prison"].includes(state)){
      const gate=building(255,90,state==="prison","office");
      label(254,138,"苏州府衙");
      if(state==="clash"){
        tag(24,72,116,"冲突发生",true);
        slide(drawPath("M157 105h52m-45-11h28m-23-10h12","rule"),0,-6,800);
      } else {
        if(state==="surrender")drawPath("M48 122h159l-7-4m7 4-7 4","route");
        const walk=state==="surrender";
        const worker=profile(walk?52:151,68);
        if(walk)move(worker,[{transform:"translateX(0px)"},{transform:"translateX(129px)"}],
          {duration:1600,easing:"ease-in-out"});
        if(state==="prison")drawPath("M-19 2h38m-29-3v29m10-29v29m10-29v29","ink",gate);
        label(82,53,"葛成 · 又作葛贤");
      }
    } else if (state==="stone"){
      const stone=svg(art,"g",{"data-memory":"墓题"});
      drawPath("M90 119h160v12H90zM107 119V63q63-34 126 0v56z","stone",stone);
      words(stone,170,93,"有吴葛贤之墓","tour-gc-quote");
      slide(stone,0,8,960);
    } else if (state==="years"){
      drawPath("M62 90h212","rule");
      slide(tag(20,79,138,"1601 · 苏州停织",true),-8,0,660);
      slide(tag(178,79,142,"1626 · 五人案",true),8,0,910);
    } else {
      const grave=marker(98,52,"葛成墓",true);
      marker(235,52,"五人墓",false);
      slide(grave,0,7,840);
    }
    words(panel,17,154,title,"tour-gc-title");
    words(panel,17,177,detail,"tour-gc-caption");
  }

  window.tourGeChengStage={cards,draw};
})();
