(() => {
  "use strict";

  const cards={
    wall:["paper","宁远 · 孙承宗部署关外防务","袁崇焕、满桂驻宁远","祖大寿等督办修城"],
    settle:["paper","《明史》· 宁远成了关外重镇","商旅往来，离乡者安顿","迁入人数与地点未逐户统计"],
    warning:["paper","金启倧 · 撤守之前上书","刚安顿的百姓，又要流离","金启倧管钱粮、城工和争讼"],
    stay:["paper","宁远 · 明军留守","满桂、袁崇焕守城","城北各点另标撤收"],
    homes:["paper","《明史》· 城外民居","守具移入城内，城外民居被烧","哪家去了哪里，史传没有逐户记录"],
    rations:["paper","宁远城中 · 守军吃饭","金启倧安排守卒饭食","守城也要靠有人经办粮食"],
    siege:["paper","《满洲实录》与《明史》· 宁远","后金兵来到城下","城墙与兵数示意"],
    gun:["paper","《明史》· 宁远守卒","福建士卒罗立受命发炮","城防画面为示意"],
    jinLegacy:["paper","《明史》· 通判金启倧","因发炮而死，具体经过未详","朝廷后来追赠他官职"],
    luoRecord:["paper","《明史》· 福建士卒罗立","留下姓名与守城时所做的事","同一传未交代他的后事"],
    store:["paper","觉华岛 · 在宁远的东南近海","岛上有军、有居民，也存军粮","城、岛位置见底图"],
    ice:["paper","明方奏报 · 冰开复合","凿开的冰又合上","冰层为示意，实际渡冰线未复原"],
    noAid:["paper","宁远解围后 · 觉华岛被攻","守军已经疲惫，援兵未到","后金从岸向岛，线路示意"],
    loss:["paper","觉华岛失守 ·《明史》等所记","参将金冠与许多军民遇难","记载人数不一，普通人的姓名多未留下"],
    dispatches:["paper","守城与失援 · 朝廷分别追责","宁远守将获奖，高第、杨麒被撤职","一次战事，两处结果"],
    boats:["paper","数月后 · 岛上再驻水师","留下来的船重新编入防务","幸存居民怎样安顿，记载未详"],
    secondDefense:["paper","1627年 · 宁锦之战","宁远与锦州再次守住","距觉华岛之役已有一年"],
    case:["paper","《明史》· 袁崇焕案","史传记反间，也记和议与毛文龙案","1630年袁崇焕被处死"],
    memorial:["paper","今日寻迹 · 北京东花市","袁崇焕墓和祠","下一篇，从墓院讲佘家人"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const scene=svg(panel,"g",{"aria-hidden":"true","data-ningyuan-state":state});
    const ink=(d,style="ink",parent=scene)=>path(parent,d,"tour-ql-"+style);
    const label=(x,y,text,parent=scene)=>words(parent,x,y,text,"tour-ql-label");
    const rise=(group,x=0,y=7,duration=620)=>move(group,[
      {opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    function fort(x,y){
      const group=svg(scene,"g",{transform:`translate(${x} ${y})`,"data-object":"city-wall"});
      ink("M0 45V12h11v9h11v-9h11v9h11V3h12v9h14V3h12v18h11v-9h12v9h11v-9h12v33H83V32a18 18 0 0 0-36 0v13Z","sand",group);
      ink("M5 29h36m48 0h34M5 37h31m57 0h30","ink",group);
      return group;
    }
    function item(x,y,type){
      const group=svg(scene,"g",{transform:`translate(${x} ${y})`,"data-object":type});
      if(type==="house"){
        ink("M0 16 18 0l18 16h-4v26H4V16Zm12 26V27h12v15","sand",group);
      }else if(type==="sack"){
        ink("M8 36Q2 31 7 19l6-10-4-7h19l-4 7 6 10q6 12 0 17z","sand",group);
        ink("M13 9h11m-8 12 3-5 3 5","ink",group);
      }else if(type==="boat"){
        ink("M0 31h56l-11 12H13Zm11-3 23-23v23Z","sand",group);
        ink("M34 4v27","ink",group);
      }else if(type==="folio"){
        ink("M1 0h42l10 10v35H1z","paper",group);
        ink("M43 0v10h10M9 16h33m-33 9h33m-33 9h21","ink",group);
      }
      return group;
    }
    function route(d,parent=scene){
      const line=ink(d,"arrow",parent);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:920,easing:"ease-out"});
    }
    function water(ice){
      const group=svg(scene,"g",{"data-object":ice?"sea-ice":"inshore-water"});
      ink("M96 49h225v77H96q30-17 12-34 7-21-12-43Z","water",group);
      if(ice){
        ink("M115 69l26-6 26 12 42-14 28 13 37-9 40 10M107 101l26-6 20 15 29-12 20 9 29-7 34 14 47-12","ink",group);
        const slit=ink("M145 81l16 7 17-8 17 7 14-9","paper",group);
        move(slit,[{opacity:0},{opacity:1,offset:.48},{opacity:.37}],{duration:1700});
      }else{
        ink("M116 72q11-6 22 0t22 0m44-1q11-6 22 0t22 0m27 43q11-6 22 0t19-1m-167-3q11-5 22 0t22 0","ink",group);
      }
      return group;
    }

    if(["wall","stay","siege","gun"].includes(state)){
      fort(184,62);
      if(state==="wall"){
        ink("M32 100h28v13H32zm28-16h28v13H60zm28 15h28v13H88z","sand");
        route("M121 101q26-20 55-13m-9-6 9 6-10 5");
        label(78,123,"督修城墙");
      }else if(state==="stay"){
        label(247,120,"明军留守");
        route("M155 95H56m9-5-9 5 9 5");
        label(96,121,"前沿撤收");
      }else if(state==="siege"){
        route("M49 90h115m-9-6 9 6-9 6");
        label(90,120,"后金军至");
      }else{
        item(41,65,"folio");
        label(110,119,"罗立 · 守城");
        route("M243 74q-56-39-83-13");
        label(236,120,"明军守住");
      }
    }else if(["store","ice","noAid","loss","boats"].includes(state)){
      water(state==="ice");
      ink("M214 62q23-17 49-8 27 8 17 22-7 9-22 7-5 2 5 12 7 19-25 25-21 3-29-9-11-20 4-30 9-6-7-12Z","land");
      label(50,115,"辽西近岸");
      if(state==="store") item(225,67,"sack");
      if(state==="ice") label(161,121,"冰开复合");
      if(state==="noAid"){
        route("M62 83h65m42 0h23");
        ink("M143 72l11 22m1-22-11 22","revision");
      }
      if(state==="loss"){
        ink("M230 85h28v15h-28zm0 0 14-8 14 8m-20 15v-7h12v7","sand");
        move(scene.querySelector(".tour-ql-sand"),[{opacity:1},{opacity:.35}],{duration:1100});
      }
      if(state==="boats"){
        item(145,67,"boat");
        move(scene.querySelector("[data-object=boat] path"),[
          {transform:"translateX(0px)"},{transform:"translateX(5px)",offset:.57},{transform:"translateX(0px)"},
        ],{duration:1700,easing:"ease-in-out"});
      }
      label(249,112,"觉华岛");
    }else if(state==="settle" || state==="homes"){
      item(48,65,"house"); item(102,65,"house");
      fort(183,61);
      if(state==="settle"){
        route("M141 85h29m-6-4 6 4-6 5");
        label(92,124,"迁入安顿");
      }else{
        const houses=scene.querySelectorAll("[data-object=house]");
        houses.forEach(house=>move(house,[{opacity:1},{opacity:.38}],{duration:1000,fill:"both"}));
        label(93,121,"城外旧居");
        route("M142 85h30m-6-4 6 4-6 5");
      }
    }else if(state==="rations"){
      item(52,62,"sack"); item(88,72,"sack");
      ink("M230 76h70q-7 34-35 34t-35-34Z","sand");
      route("M134 88h77m-8-5 8 5-8 5");
      label(264,123,"守卒饭食");
    }else if(state==="secondDefense"){
      fort(29,58); fort(183,58);
      label(94,123,"宁远守住");
      label(247,123,"锦州守住");
    }else if(state==="memorial"){
      ink("M128 121h90v-9h-90Zm12-9V67q0-18 33-22 33 4 33 22v45Z","sand");
      label(173,86,"墓碑");
      label(173,102,"形制示意");
    }else{
      item(70,62,"folio");
      if(state==="dispatches" || state==="case"){
        item(216,62,"folio");
        label(96,123,state==="dispatches"?"宁远报捷":"反间说");
        label(241,123,state==="dispatches"?"高第等失援":"朝廷追问");
      }else{
        route("M130 89h88m-7-5 7 5-7 5");
        label(260,92,{warning:"劝阻撤收",jinLegacy:"追赠",luoRecord:"守城记载"}[state]);
      }
    }
    words(panel,17,151,title,"tour-ql-title");
    words(panel,17,174,detail,"tour-ql-caption");
    rise(scene);
  }

  window.tourNingyuanStage={cards,draw};
})();
