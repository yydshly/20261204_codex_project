(() => {
  "use strict";

  const cards={
    demands:["archive","1867年 · 内华达山脉华工停工","工人提出三项要求","国会图书馆汇集报刊、铁路文献。"],
    backToWork:["archive","1867年 · 工人后来复工","公司未接受这些要求","很多参与者的姓名没有留下来。"],
    agitation:["archive","1870年代 · 美国西部","经济困境加重，排华运动扩大","一些政客和劳工组织把矛头指向华工。"],
    act:["archive","法律原件 · 1882年5月6日","美国《排华法案》","美国国家档案馆藏 · 原件首页"],
    status:["archive","1882年 · 核对入境身份","证明身份，口岸才受理","法案区分华工和其他入境类别。"],
    permitFields:["archive","1882年法案第四条 · 离境登记","符合条件的在美华工可申领返美证","回美时再按登记内容核对本人。"],
    worker:["archive","判决案卷 · 旧金山","Chae Chan Ping","法院案名所用拼法 · 自1875年在旧金山做工。"],
    workerPermit:["archive","返美证原件 · 1887年6月2日","一名华工的返美证","美国国家档案馆藏 · 联邦司法中心公布"],
    void:["archive","1888年 · 船还在回程","10月1日，返美证失效","新法同时挡住已出境但未返美的华工。"],
    denied:["archive","1888年10月8日 · 旧金山","船到港，海关拒准劳工登陆","原先领到的返美证这时已经无效。"],
    decision:["archive","1889年5月 · 美国最高法院","法院维持了拒绝入境的结果","案卷未交代这名劳工此后的生活。"],
    inquiry:["archive","港口问询 · 旧金山另一份案卷","商人妻子的入境问询","美国国家档案馆藏 · 联邦司法中心公布"],
    family:["archive","港口案卷 · 赴美与丈夫团聚","身份辨认后，获准登陆","档案称她 Mrs. Lee Poy，没有写她的本名。"],
    repeal:["archive","1943年 · 废除排华法","禁令废除，入境名额仍受限制","家庭何时团聚，需要查各自的记录。"],
    memory:["memory","从法律看到具体的人","到港时间、身份、亲属姓名","害怕回不来而没有离境的人，档案很少留下回答。"],
  };

  const flows={
    demands:["提高工资","缩短工时","缩短洞内班次"],
    backToWork:["铁路工地停工","公司未接受","工人复工"],
    agitation:["经济不景气","针对华工排斥","限制移民"],
    status:["新赴美华工受限","商人等另行查验"],
    permitFields:["姓名与年龄","职业住处","外貌特征"],
    worker:["1875年在旧金山","1887年离境","海关发证"],
    void:["9月7日离港","10月1日证废","10月8日到港"],
    denied:["抵达旧金山","递交返美证","拒绝登陆"],
    decision:["请求法院裁定","上诉最高法院","仍不能入境"],
    family:["丈夫在旧金山","有人证明身份","获准上岸"],
    repeal:["排华法废除","移民限额仍在"],
    memory:["到港记录","身份证明","亲属姓名"],
  };

  const papers={
    act:["act","第1页 · 十年限制","另有身份查验规则"],
    workerPermit:["certificate","职业：劳工","盖章地点：旧金山海关"],
    inquiry:["lee-inquiry","记录：做针线","自述：与丈夫同住"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true"});
    const word=(x,y,text,kind)=>words(layer,x,y,text,"tour-exclusion-"+kind);
    const enter=(node,index=0)=>move(node,[{opacity:.3,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:500,delay:index*145,easing:"ease-out"});

    if (papers[state]) {
      const [file,first,second]=papers[state];
      const page=svg(layer,"g");
      svg(page,"rect",{x:16,y:44,width:112,height:120,rx:3,class:"tour-exclusion-paper"});
      svg(page,"image",{x:21,y:49,width:102,height:110,href:"assets/tour/sources/exclusion-"+file+".webp","data-exclusion-paper":file});
      enter(page);
      word(141,66,title,"title");
      path(layer,"M141 80H320","tour-exclusion-rule");
      word(141,103,first,"emphasis");
      word(141,125,second,"detail");
      word(141,151,detail,"credit");
      return;
    }
    word(17,63,title,"title");
    const items=flows[state];
    const width=items.length===2?139:92;
    const gap=items.length===2?25:15;
    items.forEach((item,index)=>{
      const x=17+index*(width+gap);
      const tile=svg(layer,"g",{"data-index":index});
      const highlight=state==="void"?index===1:index===items.length-1;
      const warning=highlight&&["void","denied","decision"].includes(state);
      svg(tile,"rect",{x,y:76,width,height:38,rx:4,class:"tour-exclusion-"+(warning?"warning":highlight?"selected":"tile")});
      words(tile,x+width/2,99,item,"tour-exclusion-label");
      enter(tile,index);
      if(index+1<items.length) {
        const end=x+width+gap-3;
        path(layer,"M"+(x+width+2)+" 95H"+end+"m0 0-4-3m4 3-4 3","tour-exclusion-arrow");
      }
    });
    word(17,137,detail,"note");
  }

  window.tourChineseExclusionStage={cards,draw};
})();
