(() => {
  "use strict";

  const cards={
    school:["archive","香港 · 《使西纪程》所记学馆","同一所学馆里，读两类书","日记还提到有洋人子弟学读中国经书。"],
    publish:["archive","伦敦寄稿 · 北京刊行","行程日记成了《使西纪程》","这本书收的是赴英途中的见闻。"],
    destroy:["archive","1877年6月16日 · 据上谕档研究","清廷准毁书版","8月，郭嵩焘在伦敦接到张斯桂来信。"],
    press:["archive","1877年 · 日记流到了报刊上","上海评论，伦敦选译","伦敦刊物选译的是部分内容。"],
    oxford:["archive","1877年11月28日 · 牛津大学","理雅各邀郭嵩焘去听讲","郭嵩焘还问了学院怎样安排学生跟老师学习。"],
    library:["archive","牛津 · 据郭嵩焘驻外日记","图书馆的书从哪里来？","他问到新书缴存，也登上圆楼看过牛津。"],
    handover:["archive","驻英使团后期 · 出使多年","弹劾仍陆续送回朝廷","他与副使刘锡鸿的关系日益紧张。"],
    successor:["archive","1879年 · 交接后回国","曾纪泽接任驻英公使","郭嵩焘由欧洲归国回湖南。"],
    survive:["memory","刊行以后仍有文本留传","在途日记、驻外日记分别传下","《使西纪程》和《伦敦与巴黎日记》各有范围。"],
    facsimile:["archive","国图藏《郭侍郎使西纪程》","后来还看到的刊本","后期传本 · 与1877年同文馆初刊区分"],
    collected:["memory","2007年起陆续搜集和校理","2012年 · 岳麓书社出版全集","日记、奏稿、书信等历年材料集中整理。"],
  };
  const pairs={
    school:[["中国教习","四书、五经"],["外国教习","洋文"]],
    destroy:[["6月 · 北京","清廷准毁版"],["8月 · 伦敦","收到张斯桂来信"]],
    press:[["9月 · 上海《申报》","谈亲眼看到的西法"],["10月 · 伦敦《休闲时》","选译出使日记"]],
    oxford:[["理雅各","牛津汉学教授"],["郭嵩焘","旁听，也问怎样教学生"]],
    library:[["新书","缴交一份"],["图书馆","收存后可查阅"]],
    survive:[["《使西纪程》","上海到伦敦行程"],["《伦敦与巴黎日记》","到任后的走访"]],
  };
  const flows={
    publish:["途中日记","寄总理衙门","同文馆刊行"],
    handover:["驻英使团","意见相左","奏参接连"],
    successor:["曾纪泽到任","两人交接","郭嵩焘回国"],
    collected:["辑佚","编校","全集刊行"],
    facsimile:["1877年初刊","书版被毁","后期刊本留存"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const diagram=svg(panel,"g",{"aria-hidden":"true"});
    const label=(x,y,value,style="label")=>words(diagram,x,y,value,"tour-ql-"+style);
    function paper(x,width,index=0){
      const node=svg(diagram,"rect",{x,y:74,width,height:43,rx:4,class:"tour-ql-"+(index?"paper":"warm")});
      move(node,[{opacity:.15,transform:"translateY(4px)"},{opacity:1,transform:"translateY(0)"}],
        {duration:430,delay:index*120,easing:"ease-out"});
    }
    label(17,60,title,"title");
    if(pairs[state]){
      pairs[state].forEach(([head,foot],i)=>{
        const x=17+i*158;
        paper(x,145,i);
        label(x+72.5,92,head);
        label(x+72.5,109,foot,"caption");
      });
    }else if(flows[state]){
      flows[state].forEach((word,i)=>{
        const x=17+i*106;
        paper(x,92,i);
        label(x+46,100,word);
        if(i<2)path(diagram,"M"+(x+94)+" 95h9l-4-3m4 3-4 3","tour-ql-arrow");
      });
    }
    label(17,138,detail,"small");
  }

  window.tourGuoSongtaoStage={cards,draw};
})();
