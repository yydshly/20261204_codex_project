(() => {
  "use strict";

  const cards={
    positions:["archive","1934年 · 江西与周边","南昌是省会，葛源设过苏区机关","图点标位置；控制范围随战事变化。"],
    schools:["archive","葛源和附近各县","根据地也办学校和识字班","上饶、横峰等地留有当时的教育统计。"],
    pressure:["archive","1934年 · 江西东北部","国民党军向根据地进攻","方志敏任过闽浙赣省苏维埃政府主席。"],
    setback:["archive","1934年12月 · 皖南谭家桥","北上队伍在谭家桥失利","寻淮洲等军官、士兵伤亡。"],
    xun:["archive","1934年12月 · 皖南","寻淮洲在谭家桥负伤","转移到泾县茂林以后去世。"],
    retreat:["archive","1935年1月 · 怀玉山区","部分人员脱出，余部被围","图线标大致回撤方向。"],
    longshou:["archive","1935年1月 · 陇首一带","方志敏在怀玉山区被俘","馆藏说明写德兴，今旧址属玉山。"],
    search:["archive","当事人回忆 · 《清贫》","听他自己写搜身那一幕","怀表、自来水笔为示意图。"],
    custody:["archive","1935年2月初 · 南昌","从上饶押到南昌看守所","军法处看守所按南昌城区定位。"],
    writing:["paper","1935年 · 南昌看守所","两篇手稿，都写于狱中","听旁白，再分别看两张书影。"],
    qingpin:["paper","1935年5月26日 · 《清贫》","写自己的经历与公款的去向","画面取馆藏手稿公开书影。"],
    distinction:["paper","《清贫》· 方志敏自己写的话","筹集的费用用到革命工作","身上搜出一只表、一支笔。"],
    lovely:["paper","1935年 · 《可爱的中国》","写中国山河和盼望的日子","画面取馆藏手稿公开书影。"],
    future:["paper","《可爱的中国》· 写给朋友的话","他想象百姓以后怎样生活","这篇文章与《清贫》各有侧重。"],
    hands:["paper","1935年 · 南昌","写好的纸，需要有人接手","下一幕同时能看到南昌、杭州和上海。"],
    handoff:["paper","1935年 · 南昌","程全昭接过部分信件和文稿","高家骏请她帮忙。"],
    death:["archive","1935年8月6日 · 南昌","方志敏遇害","身后留下的纸仍有人经手。"],
    accounts:["memory","手稿从南昌到了上海","不同记述留下不同交接细节","图上只标可定位的城市。"],
    safekeeping:["memory","1930年代 · 上海","稿件经过多人接力保存","上海各环节来自展览说明和经手者回忆。"],
    print:["paper","1939年 · 上海刊本","两篇文章随书刊印","书名为《方志敏自传》。"],
    collection:["memory","1953年拨交 · 现藏北京","两篇手稿保存至今","中国国家博物馆有藏品记录。"],
  };
  const rows={
    positions:[["南昌","江西省会"],["葛源","苏区机关旧址"],["南京","国民政府"]],
    schools:[["葛源","曾设苏区机关"],["附近各县","办学校和识字班"]],
    pressure:[["国民党军","向根据地进攻"],["红军","在江西一带作战"]],
    setback:[["1934年11月","北上抗日先遣队"],["谭家桥","12月交战受挫"]],
    xun:[["谭家桥","寻淮洲负重伤"],["泾县茂林","转移至此后去世"]],
    retreat:[["皖南","部队转移"],["怀玉山","次年1月遭围"]],
    longshou:[["馆藏说明","德兴陇首"],["今日保护单位","玉山县怀玉乡一带"]],
    custody:[["上饶","押解中转"],["南昌","军法处看守所"]],
    writing:[["《清贫》","自身经历"],["《可爱的中国》","国家和人民"]],
    distinction:[["经手的公款","用于革命工作"],["自身携带","怀表和自来水笔"]],
    future:[["百姓当时","受苦、贫困"],["他所期盼","健康、富裕、友爱"]],
    hands:[["作者","在看守所写稿"],["转递者","设法带到外面"]],
    handoff:[["高家骏","看守所文书"],["程全昭","杭州小学教员"]],
    death:[["南昌","作者遇害"],["上海","有人继续接管文稿"]],
    accounts:[["部分信件和文稿","程全昭受托"],["另有稿件","胡逸民等经手"]],
    safekeeping:[["胡子婴等人","参与转交"],["谢澹如","保存手稿"]],
    print:[["1939年","上海霞社刊本"],["书中","《清贫》《可爱的中国》"]],
    collection:[["1953年","两份手稿拨交入藏"],["今天","中国国家博物馆"]],
  };
  const images={
    qingpin:["fang-qingpin.webp","《清贫》馆藏手稿书影"],
    lovely:["fang-lovely-china.webp","《可爱的中国》馆藏手稿书影"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const text=(parent,x,y,label,style)=>words(parent,x,y,label,"tour-fang-zhimin-"+style);
    const paper=(parent,x,y,width,height)=>svg(parent,"rect",{x,y,width,height,rx:4,class:"tour-fang-zhimin-paper"});
    const reveal=(node,delay=0)=>move(node,[{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:430,delay,easing:"ease-out"});

    text(layer,17,55,title,"title");
    if (images[state]) {
      const [file,label]=images[state];
      const leaf=svg(layer,"g",{"data-fang-archive":state});
      paper(leaf,17,64,127,74);
      svg(leaf,"image",{x:19,y:66,width:123,height:70,href:"assets/tour/sources/"+file});
      text(layer,155,85,label,"label");
      text(layer,155,104,"从右往左读","detail");
      text(layer,155,125,"可打开放大阅读","detail");
      reveal(leaf);
      return;
    }
    if (state==="search") {
      const watch=svg(layer,"g",{"data-fang-object":"watch"});
      svg(watch,"circle",{cx:42,cy:86,r:15,class:"tour-fang-zhimin-paper"});
      path(watch,"M38 69v-3h8v3m-4 8v9l7 4","tour-fang-zhimin-line");
      text(watch,65,90,"一只怀表","label");
      const pen=svg(layer,"g",{"data-fang-object":"pen"});
      path(pen,"M172 94l20-24 6 5-20 24-9 3zM185 79l6 5","tour-fang-zhimin-line");
      text(pen,210,90,"一支自来水笔","label");
      text(layer,17,123,detail,"detail");
      reveal(watch);
      reveal(pen,250);
      return;
    }
    const items=rows[state];
    const width=items.length===3?98:148;
    items.forEach(([label,description],index)=>{
      const x=17+index*(width+6);
      const item=svg(layer,"g",{"data-fang-card":label});
      paper(item,x,65,width,44);
      text(item,x+8,83,label,"label");
      text(item,x+8,100,description,"detail");
      reveal(item,index*135);
    });
    text(layer,17,123,detail,"detail");
  }

  window.tourFangZhiminStage={cards,draw};
})();
