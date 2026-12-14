(() => {
  "use strict";

  const cards={
    purpose:["paper","上海 · 《中国女报》","让各地女子互通消息","秋瑾希望读者也能写下自己的见闻。"],
    editors:["paper","厚德里九十一号 · 编辑发行处","一期刊物是几个人一起办的","分工见《中国档案报》。"],
    first:["paper","1907年1月14日 · 创刊号","翻开《中国女报》第一期","上海博物馆藏 · 点开可读原页。"],
    delay:["paper","第二期的出版时间","原定二月，延至三月","报刊一度遇到经费困难。"],
    second:["paper","1907年3月 · 第二期","卷首刊出秋瑾小影","报内还有看护学教程续篇。"],
    song:["paper","第二期 · 唱歌栏","《勉女权歌》","词、曲均由秋瑾所作。"],
    masthead:["paper","从存本看办报","姓名和门牌都印在报上","上海北四川路厚德里九十一号。"],
    school:["archive","绍兴 · 大通学堂","办学，也在联络各地反清力量","1905年徐锡麟等创办，1907年秋瑾主持。"],
    parallel:["archive","皖浙两地 · 分头准备","两个人各在哪里活动","地图标记两处学堂。"],
    anqing:["archive","1907年7月6日 · 安庆","巡警学堂起事失败","徐锡麟被捕后遇害，陈伯平也在事变中遇难。"],
    arrest:["archive","浙江绍兴 · 大通学堂","清兵包围学堂","秋瑾及部分师生被捕。"],
    end:["archive","1907年7月15日 · 绍兴","秋瑾在轩亭口遇害","《中国女报》此后未再出刊。"],
    variants:["retold","临刑题字 · 文献记法有异","风、雨的次序不一样","是否为秋瑾亲笔，仍有争议。"],
    printed:["paper","可读的本人文字 · 第一期","秋瑾《中国女报发刊词》","已印入创刊号，与临刑题字的传述分开看。"],
    friends:["memory","1908年 · 西泠桥畔义葬","两位朋友为她留下碑与墓志","原碑与今日所见墓址须分开看。"],
    rebuilt:["memory","今日寻迹 · 杭州西湖","西泠桥畔 · 秋瑾墓","墓曾多次迁移，现存为后来的重建。"],
    preserved:["memory","今日馆藏 · 上海博物馆","《中国女报》第一、二期","可点开创刊号中《敬告姐妹们》的原页。"],
  };

  const groups={
    purpose:[["读报","各地女子读到彼此的消息"],["来稿","写下自己的见闻和主张"]],
    editors:[["秋瑾","主编兼发行"],["陈伯平","编辑"],["徐双韵","校对"]],
    delay:[["二月","原定刊行"],["三月","第二期见刊"]],
    second:[["扉页","秋瑾小影"],["译编栏","看护学教程（续）"]],
    song:[["秋瑾","作词、作曲"],["读者","可在第二期读到"]],
    masthead:[["办报的人","编辑、发行有署名"],["办报地点","厚德里九十一号"]],
    school:[["学堂","体操、兵操"],["学堂之外","联络各地会党"]],
    parallel:[["浙江绍兴","秋瑾 · 大通学堂"],["安徽安庆","徐锡麟 · 巡警学堂"]],
    anqing:[["徐锡麟","被捕后遇害"],["陈伯平","《中国女报》编辑"]],
    arrest:[["学堂内","秋瑾和师生被捕"],["记载的限度","学生并非人人留有姓名"]],
    end:[["绍兴","轩亭口"],["报刊","只出了两期"]],
    variants:[["秋雨秋风","《清史纪事本末》"],["秋风秋雨","后世常用次序"]],
    friends:[["吴芝瑛","题墓碑"],["徐自华","撰墓志"]],
    rebuilt:[["1908年","西泠桥边义葬"],["今天","墓曾迁移，后重建"]],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,value,style)=>words(parent,x,y,value,"tour-qiu-jin-"+style);
    const reveal=(node,index=0)=>move(node,[{opacity:.15,transform:"translateY(5px)"},
      {opacity:1,transform:"translateY(0)"}],{duration:620,delay:index*150,easing:"ease-out"});
    text(art,17,60,title,"title");

    if(state==="first"||state==="preserved"){
      const page=svg(art,"g",{"data-document-page":"敬告姐妹们"});
      svg(page,"rect",{x:17,y:69,width:117,height:78,rx:4,class:"tour-qiu-jin-sheet"});
      svg(page,"image",{x:23,y:72,width:105,height:72,href:"assets/tour/sources/qiu-jin-first-issue.webp",
        preserveAspectRatio:"xMidYMid meet"});
      text(art,146,98,"《敬告姐妹们》","label");
      text(art,146,122,"《中国女报》创刊号 · 演坛","detail");
      text(art,146,142,"上海博物馆藏","detail");
      reveal(page);
      return;
    }

    if(state==="printed"){
      const folio=svg(art,"g");
      path(folio,"M19 76h39v59H19zM26 90h24m-24 11h24m-24 11h24m-24 11h19","tour-qiu-jin-ink");
      text(art,69,104,"这是前面朗读的原声出处。","label");
      text(art,69,128,"见1907年创刊号。","detail");
      reveal(folio);
      return;
    }

    const items=groups[state];
    if(!items)return;
    const width=items.length===3?97:146;
    items.forEach(([label,description],index)=>{
      const x=17+index*(width+6);
      const group=svg(art,"g",{"data-newspaper-entry":label});
      svg(group,"rect",{x,y:72,width,height:54,rx:4,class:"tour-qiu-jin-sheet"});
      text(group,x+8,94,label,"label");
      text(group,x+8,114,description,"detail");
      reveal(group,index);
    });
    text(art,17,149,detail,"detail");
  }

  window.tourQiuJinStage={cards,draw};
})();
