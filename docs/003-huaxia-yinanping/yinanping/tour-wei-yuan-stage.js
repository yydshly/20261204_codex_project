(() => {
  "use strict";

  const cards={
    handoff:["archive","1841年 · 京口交稿","林则徐把《四洲志》等交给魏源","两人在镇江会晤"],
    translation:["archive","广州 · 林则徐主持译编","慕瑞的世界地理书 → 《四洲志》","翻译、节编后供中文读者查阅"],
    sources:["archive","扬州 · 编辑所用的材料","旧史、海外见闻、近来的外国图","以《四洲志》为底稿再扩充"],
    river:["archive","魏源在扬州作原叙","英舰撤出长江才三个多月","原叙所记的战后处境"],
    questions:["archive","魏源在原叙里问海防","从哪里来 · 有什么本事","把地图、国情和海防议论放在一起"],
    layout:["archive","五十卷本 · 从目录翻起","卷一谈海防，卷二放舆图","卷二有世界图、国别图和沿海图"],
    world:["archive","《海国图志》卷二 · 左右各为一幅圆图的半页","从半球图看海洋和各地的位置","中国国家图书馆藏 · 1849年刻本影印"],
    countries:["archive","《海国图志》卷二 · 图页","英吉利国图 · 中国沿海图","从世界总图翻到各国或沿岸"],
    originalWords:["archive","《海国图志》五十卷本原叙 · 原声"],
    comparison:["archive","魏源编书 · 图文互查","收录的舆图 → 各国文字","地图出自魏源收集的资料"],
    skills:["archive","读懂「长技」","造船和训练水师","魏源主张学习的具体本事"],
    practice:["archive","《海国图志》原叙 · 回到清朝自身","人才 · 实事","魏源接着讨论清朝自身如何准备"],
    fifty:["archive","扬州 · 第一次刊印","1843年 · 50卷","原叙署道光二十二年嘉平月"],
    sixty:["archive","扬州 · 再刻","1847年 · 60卷","添入战船、火轮船等内容"],
    steam:["archive","六十卷本 · 新增图说","仿造战船诸议 · 火轮船图说","同一本书里可以从地图读到船"],
    outbound:["archive","1847年以后 · 书从扬州刊出","已经刊成的书传向东面","海上走向在下一幕展开"],
    arrival:["archive","1851年 · 长崎输入书籍账册","《海国图志》进入登记","地图虚线为传播方向"],
    inspect:["archive","1851年 · 长崎奉行所","来书先经查验","据长崎输入书籍账册研究"],
    library:["archive","早期传入日本的书","幕府文库与学问所","随后还有输入记录"],
    hundred:["archive","1852年 · 高邮重刊","100卷 · 世界和国别舆图增补","魏源在高邮作后叙"],
    countryMaps:["archive","百卷本后叙 · 新补国别图","分国画出山水和城镇","参考广东香港传来的图页"],
    mapVolumes:["archive","三种主要卷本 · 图在第几卷","五十、六十卷本在卷二","百卷本在卷三、卷四"],
    editions:["archive","三次刊印 · 卷数对照","1843 · 1847 · 1852","扬州两刻，高邮再刻"],
    commission:["archive","1854年 · 日本节刻","川路圣谟请人编校","选《筹海篇》"],
    selection:["archive","从原书中挑出一卷","议守上、议守下、议战、议款","节刻本取自六十卷本的卷一"],
    reading:["archive","日本节刻 · 阅读辅助","盐谷宕阴加汉文训点","帮助日本读者掌握汉文读序"],
    pronunciation:["archive","日本节刻 · 地名旁的读音","箕作阮甫给地名等注音","用假名标记读法"],
    countryPrint:["archive","后续翻刻 · 分国选读","另印各国的部分","例如有专刻的英吉利国部"],
    surviving:["memory","今日可对读的馆藏","清刻卷二 · 日本《筹海篇》","书页和目录记录两地的阅读次序"],
    next:["memory","下一篇 · 堂邑柳林","武七办学","先看没有读过书的人怎样办起义塾"],
  };

  const printRuns=[
    {year:"1843",place:"扬州",volumes:50},
    {year:"1847",place:"扬州",volumes:60},
    {year:"1852",place:"高邮",volumes:100},
  ];
  const editionStates={fifty:0,sixty:1,hundred:2,editions:2};
  const processes={
    handoff:["林则徐","《四洲志》","魏源"],
    translation:["原书","译编","《四洲志》"],
    sources:["底稿","史志与见闻","中外舆图"],
    questions:["认出位置","查其情形","议海防"],
    layout:["卷一","卷二","各国志"],
    countries:["世界总图","英吉利国图","中国沿海图"],
    comparison:["舆图","地名","各国正文"],
    steam:["战船","火轮船","图说"],
    outbound:["扬州刊本","渡海","长崎"],
    arrival:["商船","长崎","书籍账册"],
    inspect:["入港","查验","收存"],
    library:["传入","幕府文库","学问所"],
    countryMaps:["各国图","山水","城镇"],
    mapVolumes:["卷二","→ 卷三","＋ 卷四"],
    commission:["川路圣谟","请人编校","翻刻"],
    selection:["从60卷选出","原书卷一","《筹海篇》"],
    reading:["汉文原句","加训点","按序读"],
    pronunciation:["地名","加假名","读音"],
    countryPrint:["整套书","分国选编","各国节刻本"],
    surviving:["《海国图志》","对读","《筹海篇》"],
  };

  function draw({panel,state,title,detail,text,svg,path,words,move}){
    const diagram=svg(panel,"g",{"aria-hidden":"true"});
    const line=(d,style="ink")=>path(diagram,d,"tour-ql-"+style);
    const label=(x,y,text,style="label")=>words(diagram,x,y,text,"tour-ql-"+style);
    const box=(x,y,width,height,style="paper")=>svg(diagram,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});

    if (state==="world") {
      const scan=svg(diagram,"image",{x:17,y:42,width:306,height:120,
        href:"assets/tour/sources/wei-yuan-hemispheres.webp"});
      move(scan,[{opacity:.25},{opacity:1}],{duration:700,easing:"ease-out"});
      label(17,179,detail,"small");
      return;
    }

    if (state==="originalWords") {
      label(170,95,"「"+text+"」","quote");
      label(17,137,"魏源在扬州写的原叙","small");
      return;
    }

    label(17,63,title,"title");
    if (Object.hasOwn(editionStates,state)) {
      const last=editionStates[state];
      printRuns.slice(0,last+1).forEach(({year,place,volumes},index)=>{
        const x=45+index*108;
        const height=volumes*.34;
        const volume=box(x,118-height,36,height,index===last?"warm":"paper");
        move(volume,[{opacity:.25,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0)"}],
          {duration:540,delay:index*130,easing:"ease-out"});
        label(x+7,111,volumes+"卷","small");
        label(x-11,139,year+" "+place,"small");
      });
      line("M21 120H319","ink");
      return;
    }

    if (processes[state]) {
      processes[state].forEach((text,index)=>{
        const x=17+index*106;
        const item=box(x,79,90,36,index===2?"warm":"paper");
        move(item,[{opacity:.25,transform:"translateY(5px)"},{opacity:1,transform:"translateY(0)"}],
          {duration:430,delay:index*180,easing:"ease-out"});
        label(x+45,101,text,"label");
        if(index<2)line("M"+(x+91)+" 97h12l-4-4m4 4-4 4","arrow");
      });
      label(17,140,detail,"small");
      return;
    }

    line("M19 94H321","ink");
    label(17,118,detail,"small");
  }

  window.tourWeiYuanStage={cards,draw};
})();
