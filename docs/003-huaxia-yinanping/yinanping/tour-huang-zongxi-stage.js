(() => {
  "use strict";
  const cards={
    father:["archive","明末 · 黄家","黄尊素因弹劾魏忠贤下狱","黄宗羲入京为父申冤"],
    court:["paper","1644—1645年 · 明清易代","北京失守","南京设南明弘光朝"],
    camp:["paper","南京失守后 · 浙东","世忠营","黄宗羲召集乡里子弟"],
    mountain:["memory","四明山 · 《清史稿》记载","营寨被烧","部将茅翰、汪涵死于山中"],
    teaching:["paper","回到余姚以后","侍奉母亲，著书讲学","四方有人来请教"],
    draft:["archive","黄宗羲《明夷待访录》题辞","先列下治国的办法","只写了几篇"],
    fire:["memory","同一则题辞","遇火，停笔","卷帙散失"],
    baggage:["archive","从蓝水归来之后","整理剩下的书","故居与船只停泊处未详"],
    hull:["paper","据题辞绘制 · 船舱示意","原来稿子还在船舱底","从行李里找回旧稿"],
    son:["archive","题辞只记「儿子某某」","儿子请父亲写完","没有留下他的姓名"],
    rain:["paper","1663年 · 癸卯题辞","十月雨窗下续稿","按农历记时"],
    classic:["archive","题辞所用《洪范》典故","周武王访箕子","向前朝遗臣问治国之道"],
    mingyi:["archive","《周易》· 明夷卦","明夷","有光明被遮住的意思"],
    book:["archive","黄宗羲 · 书名","明夷待访录","留给日后肯来问的人"],
    ruler:["paper","读《原君》· 君主的职责","君主替天下人解难","问的是权力该替谁办事"],
    private:["paper","读《原君》· 作者所批评的逆转","天下人为君主一家劳作","权力转去保护一家利益"],
    law:["paper","读《原法》· 同一条问题","立法先护着谁？","天下人的生活／一家人的权位"],
    school:["paper","读《学校》· 黄宗羲的设想","学校教书育人","也让人议论政事"],
    discuss:["paper","读《学校》· 公议政事","地方官来听意见","天子的是非也可议"],
    contents:["archive","《明夷待访录》篇目","置相 · 取士 · 田制 · 财计","从议论君权落到制度"],
    reader:["archive","清初 · 顾炎武信中的记载","门人拿出《待访录》","顾炎武读了又读"],
    editors:["archive","清初 · 传本与校书","郑性、郑大节父子校订","稿本由后来的人继续照管"],
    reprint:["archive","清道光二十九年 · 1849年","番禺潘氏刻本","收入《海山仙馆丛书》"],
    newspaper:["archive","1898年 · 长沙《湘报》","新刻《明夷待访录》在售","经书铺和报馆到达读者"],
    price:["archive","1898年7月6日 · 《湘报》","每部一百五十文","广告价格有记录，印数说法不一"],
    today:["memory","今日 · 余姚","黄宗羲文化园与父子墓","《儒藏》等整理本仍可读"],
  };

  function draw({panel,state,title,detail,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-huang-zongxi-state":state});
    const ink=(d,style="ink")=>path(layer,d,"tour-ql-"+style);
    const label=(x,y,text,style="label")=>words(layer,x,y,text,"tour-ql-"+style);
    const rect=(x,y,width,height,style="paper")=>svg(layer,"rect",{x,y,width,height,rx:4,class:"tour-ql-"+style});
    const reveal=(node,duration=730)=>move(node,[{opacity:.08},{opacity:1}],{duration,easing:"ease-out"});
    function trace(d,style="ink"){
      const line=ink(d,style);
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],
        {duration:920,easing:"ease-out"});
    }
    function leaf(x,y){
      ink(`M${x} ${y}h48v55h-48zm9 0v55`,"paper");
      trace(`M${x+17} ${y+13}h21m-21 9h21m-21 9h17m-17 9h20`);
    }
    function columns(rows){
      rows.forEach(([name,note],index)=>{
        const x=21+index*156;
        reveal(rect(x,62,142,58,index?"water":"warm"),700+index*220);
        label(x+71,83,name,"heading");
        label(x+71,108,note);
      });
    }
    if(state==="court"){
      columns([["1644年 · 北京","明廷失去都城"],["南京","南明弘光朝立足江南"]]);
      return;
    }
    if(state==="ruler"||state==="private"){
      rect(25,59,103,40,"warm");
      rect(212,59,103,40,"water");
      label(77,84,"君主","heading");
      label(264,84,"天下人","heading");
      trace(state==="ruler"?"M139 79h61m-7-5 7 5-7 5":"M200 79h-61m7-5-7 5 7 5","arrow");
      label(170,122,state==="ruler"?"办公共事务，除共同祸害":"他批评天下人为君主一家劳作");
      return;
    }
    if(state==="law"){
      columns([["天下之法","先看百姓如何生活"],["一家之法","先保住一家权位"]]);
      return;
    }
    if(state==="school"||state==="discuss"){
      columns(state==="school"?[["教书育人","学校的日常职责"],["公开议事","也评议天子的是非"]]:
        [["地方官","到学校听意见"],["公议","说出施政的过失"]]);
      return;
    }
    if(state==="hull"){
      ink("M23 90h112l-20 31H46z","water");
      ink("M39 93h80M55 94v25m47-25v25");
      const roll=rect(67,99,31,14,"warm");
      move(roll,[{transform:"translateY(0)"},{transform:"translateY(-36px)"}],{duration:1250,easing:"ease-out"});
      trace("M38 127h76","seam");
    }else if(state==="baggage"){
      rect(27,88,89,33,"sand");
      trace("M27 99h89");
      leaf(45,51);
    }else if(state==="fire"){
      const lost=ink("M37 65h56v57h-56z","sand");
      move(lost,[{opacity:1},{opacity:.30}],{duration:1050,easing:"ease-out"});
      trace("M37 100l10-7 11 12 10-6 9 7 16-14","seam");
    }else if(state==="rain"){
      rect(27,55,79,66,"water");
      ink("M66 55v66m-39-33h79");
      trace("M37 64l-5 10m24-10-5 10m32-6-5 10m23 17-5 10m-53-6-5 10","arrow");
    }else if(state==="mingyi"){
      const sun=svg(layer,"circle",{cx:68,cy:73,r:14,class:"tour-ql-warm"});
      move(sun,[{transform:"translateY(-6px)"},{transform:"translateY(19px)"}],{duration:970,easing:"ease-in-out"});
      ink("M26 90h84v30H26z","sand");
      trace("M26 90h84","seam");
    }else if(state==="camp"||state==="mountain"){
      ink("M18 116l22-36 15 14 17-29 42 51z","sand");
      trace(state==="camp"?"M41 112q16-9 28-4t32-19":"M38 113l7-6 10 4 9-9 9 8 15-10","seam");
    }else if(state==="reader"||state==="editors"){
      leaf(26,59);
      leaf(65,68);
    }else if(state==="newspaper"||state==="price"){
      rect(24,52,86,75);
      label(67,72,"湘报");
      trace("M37 79h61m-61 10h61m-61 17h61m-61 10h61");
      if(state==="price")reveal(rect(36,93,62,12,"warm"));
    }else{
      leaf(38,59);
    }
    label(222,80,title,title.length>12?"label":"heading");
    label(222,112,detail);
  }

  window.tourHuangZongxiStage={cards,draw};
})();
