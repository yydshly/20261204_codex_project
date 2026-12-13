(() => {
  const entries={
    pending:["journey","北京 · 等候返京汇报"],
    airflow:["science","他研究的问题 · 飞机附近的气流"],
    manuscript:["paper","据李佩回忆 · 动身前销毁部分手稿"],
    institute:["science","1956年回国 · 参与建设力学所"],
    classroom:["science","中国科大 · 筹办化学物理系"],
    blackboard:["science","据学生温功碧回忆 · 写在门边的黑板上"],
    language:["paper","李佩 · 在中国科大教外语"],
    donation:["paper","1965年 · 郭永怀、李佩联名捐款信"],
    shoes:["paper","给郭芹的信 · 请她寄来脚样"],
    companions:["journey","两位同行者 · 从兰州返京"],
    boarding:["journey","带上飞机 · 装着资料的公文包"],
    date:["memory","1968年12月5日凌晨 · 北京近郊"],
    names:["memory","这班飞机上 · 两人都遇难"],
    case:["memory","清理时所见 · 公文包在两人之间"],
    papers:["memory","包里的资料 · 保存下来"],
    record:["memory","依据 · 同行对清理现场的追记"],
    relics:["memory","李佩后来交给力学所 · 眼镜片与手表"],
    scholarship:["paper","合肥中国科大 · 奖学金与奖教金"],
    memorial:["memory","中关村力学所 · 记住三个人"],
    next:["journey","下一站 · 1976年的唐山"],
  };
  const cards=Object.fromEntries(Object.entries(entries).map(([id,[kind,title]])=>[id,[kind,title,"",""]]));

  function draw({panel,state,svg,move}){
    const ink="#3e514c", cold="#5b7b86", warm="#9c6852", bronze="#b69462";
    const paper="#fbf2dc", pale="#e6dfcd", desk="#808878";
    const root=svg(panel,"g",{class:"tour-guo-case-illustration","aria-hidden":"true"});
    const group=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const box=(x,y,width,height,fill=paper,stroke=desk,parent=root)=>
      svg(parent,"rect",{x,y,width,height,rx:3,fill,stroke});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const path=(d,stroke=ink,fill="none",parent=root,width=1.7,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    function label(x,y,value){
      const el=svg(root,"text",{x,y,class:"tour-guo-stage-label","text-anchor":"middle"});
      el.textContent=value;
    }
    function bring(node,delay=0,x=0,y=9){
      move(node,[{opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"translate(0,0)"}],
        {duration:580,delay,easing:"ease-out",fill:"both"});
    }
    function trace(d,color=cold,delay=0,parent=root){
      const line=path(d,color,"none",parent,2,{pathLength:1});
      move(line,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1050,delay,fill:"both"});
    }
    function page(x,y,{width=77,height=58,color=paper,parent=root}={}){
      const g=group(parent);
      box(x,y,width,height,color,desk,g);
      for(let line=y+16;line<y+height-4;line+=11){
        path(`M${x+9} ${line}h${width-19}`,desk,"none",g,1);
      }
      return g;
    }
    function envelope(x,y,parent=root){
      const g=group(parent);
      box(x,y,67,41,paper,bronze,g);
      path(`M${x+2} ${y+3}l31 22 32-22m-62 34 20-16m41 16-20-16`,warm,"none",g,1.2);
      return g;
    }
    function person(x,y,color,parent=root){
      dot(x,y,6,color,parent);
      path(`M${x-10} ${y+25}l3-13 7-4 7 4 3 13Z`,color,color,parent);
    }
    function briefcase(x,y){
      const g=group();
      path(`M${x+44} ${y+8}v-7q0-4 4-4h19q4 0 4 4v7`,ink,"none",g,2.7);
      box(x,y+8,115,53,"#a78469",ink,g);
      path(`M${x+1} ${y+12}v16q0 7 8 7h96q8 0 8-7V${y+12}`,ink,"none",g,1.6);
      box(x+53,y+30,10,11,bronze,ink,g);
      return g;
    }
    function building(){
      const g=group();
      box(83,76,173,53,pale,desk,g);
      path("M75 77 168 49l95 28Z",ink,"#c5cebf",g,1.9);
      for(let x=97;x<245;x+=28)box(x,88,15,22,paper,desk,g);
      box(160,107,16,22,paper,desk,g);
      path("M72 131h195",desk,"none",g,2);
      return g;
    }
    if(state==="pending"){
      bring(envelope(127,73),0,-11,3);
      trace("M56 95h61m105 0h59m-10-7 10 7-10 7",warm,180);
      label(162,146,"等资料送来");
    }else if(state==="airflow"){
      path("M91 89q50-14 84-6l43 5 31 3-78 9q-60 3-80-11Z",ink,"#d0d4c6");
      trace("M38 68q80-25 133-9t137 2",cold,0);
      trace("M37 83q70-22 120-12t151 4",cold,200);
      trace("M38 115q81 2 128-4t142-13",cold,400);
      label(175,144,"气流方向 · 原理示意");
    }else if(state==="manuscript"){
      bring(page(59,55),0,-16,3);
      const sketch=page(202,65,{color:"#e1d8c3"});
      move(sketch,[{opacity:1},{opacity:.16}],{delay:700,duration:1100,fill:"both"});
      trace("M149 88h43",warm,240);
      label(168,146,"部分论稿与讲义");
    }else if(state==="institute"||state==="classroom"){
      bring(building());
      label(169,150,state==="institute"?"中国科学院力学研究所":"化学物理系");
    }else if(state==="blackboard"){
      box(117,51,172,79,"#52645b",ink);
      person(74,80,warm);
      person(98,95,desk);
      trace("M145 111q28-44 47-27t61-10","#e3ddc4",340);
      path("M136 112h125m-113 0V67","#ddd9bd");
      label(214,149,"学生提问 · 老师板书");
    }else if(state==="language"){
      bring(page(89,62,{width:75,height:62}));
      bring(page(166,62,{width:75,height:62,color:"#f3e9cf"}),220);
      label(166,149,"外语课堂");
    }else if(state==="donation"){
      bring(page(54,52,{width:103,height:78}));
      const reply=envelope(211,73);
      bring(reply,180,-48,0);
      trace("M160 93h47",warm,170);
      label(108,150,"两人联名");
      label(241,150,"致张劲夫");
    }else if(state==="shoes"){
      path("M61 106q38-8 44-28l5-20h31l2 53H65q-9-1-4-5Z",warm,"#ccb497");
      path("M61 111h82v9H62Z",warm,"#ddd2b6");
      const paperShape=page(199,49,{width:77,height:83,color:"#f4ead0"});
      path("M240 115q-13 0-9-18l3-10q-6-16 3-21 11-6 16 9l-4 14 3 14q1 12-12 12Z",warm,"#f5e7c7",paperShape);
      bring(paperShape,250);
      label(102,149,"翻皮棉鞋");
      label(238,149,"脚样 · 示意");
    }else if(state==="companions"){
      bring(box(40,58,122,69,"#e8ded0"),0,-11);
      bring(box(178,58,122,69,"#dde7df"),140,11);
      person(101,76,warm);
      person(239,76,cold);
      label(101,120,"郭永怀 · 科研人员");
      label(239,120,"牟方东 · 警卫员");
    }else if(state==="boarding"){
      bring(briefcase(65,58));
      path("M213 81h62l19 8-20 7h-29l-13 15h-11l5-16h-19l-9-14Z",cold,"#bdccd0");
      trace("M200 119h108",cold,370);
      label(250,145,"返京航向");
    }else if(state==="date"||state==="names"){
      const mark=group();
      box(36,57,268,78,"#e6dfcc",desk,mark);
      bring(mark);
      if(state==="date"){
        label(170,87,"12月4日晚 · 兰州出发");
        label(170,117,"12月5日凌晨 · 北京近郊失事");
      }else{
        label(170,87,"郭永怀");
        label(170,117,"牟方东");
      }
    }else if(state==="case"||state==="papers"){
      if(state==="case"){
        bring(briefcase(113,59));
        label(62,142,"郭永怀");
        label(278,142,"牟方东");
      }else{
        bring(briefcase(66,63));
        bring(page(215,52,{width:65,height:70}),320,-55,9);
        label(246,147,"保存下来的资料");
      }
    }else if(state==="record"){
      bring(page(59,50,{width:76,height:83}));
      trace("M142 90h35",desk,260);
      label(246,83,"事后清理发现");
      label(246,111,"当事人最后动作未记");
    }else if(state==="relics"){
      box(37,59,266,75,"#e5dec9");
      svg(root,"ellipse",{cx:94,cy:93,rx:24,ry:17,fill:"#68706c"});
      svg(root,"ellipse",{cx:148,cy:93,rx:21,ry:16,fill:"#79827b"});
      const watch=group();
      box(219,64,15,62,"#836d59",desk,watch);
      dot(227,93,16,bronze,watch);
      dot(227,93,12,paper,watch);
      path("M227 85v8l6 5",ink,"none",watch);
      bring(watch,320);
      label(170,151,"遗物形态示意");
    }else if(state==="scholarship"){
      bring(page(46,54,{width:114}),100);
      bring(page(178,54,{width:114,color:"#e8e6d5"}),430);
      label(105,139,"郭永怀奖学金");
      label(238,139,"李佩奖教金");
    }else if(state==="memorial"){
      box(26,82,288,58,"#e2e0d1");
      path("M144 81V69h13v-9q12-12 24 0v9h14v12Z",desk,"#d4d5ca");
      for(const [x,name] of [[83,"郭永怀"],[169,"牟方东"],[258,"李佩"]])label(x,118,name);
    }else if(state==="next"){
      dot(56,88,6,warm);
      dot(280,88,6,cold);
      trace("M68 88h199l-9-8m9 8-9 8");
      label(57,125,"北京");
      label(282,125,"唐山");
    }
  }

  window.tourGuoYonghuaiStage={cards,draw};
})();
