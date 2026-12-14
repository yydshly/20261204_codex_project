(() => {
  "use strict";

  const cards={
    writing:["paper","明末 · 分宜县学","宋应星 · 分宜教谕","把衣食器用写成字、画成图"],
    daily:["paper","《天工开物·序》· 衣与食","一碗精米，一件绣衣","顺着成品往回找做它的人"],
    makers:["paper","《天工开物·序》· 做事的人","田里有锄犁，屋里有织机","把手上难说清的工序记录下来"],
    contents:["archive","《天工开物·序》· 全书次序","谷物在前，珠玉在后","先从每天要用的衣食讲起"],
    preface:["archive","原声 · 《天工开物·序》"],
    soak:["process","《乃粒·稻》· 育秧示意","草秆包住种谷，浸水","稻秆或麦秆包种"],
    sprout:["process","《乃粒·稻》· 育秧示意","谷粒长出细芽","出芽后再撒种"],
    nursery:["process","《乃粒·稻》· 育秧示意","种谷撒进秧田","在苗床里先长成秧"],
    transplant:["process","《乃粒·稻》· 插秧示意","拔起，再一束束分栽","秧田 → 大田"],
    water:["process","《乃粒·稻》· 田里的水","旱干、水漫，都插不了秧","示意水位条件；田址未详"],
    gin:["process","《乃服·布衣》· 棉纺示意","赶车把棉籽从棉絮里分出","右侧落下的是棉籽"],
    bow:["process","《乃服·布衣》· 棉纺示意","棉弓弹松结团的棉絮","棉絮松开后再搓成小条"],
    spin:["process","《乃服·布衣》· 棉纺示意","纺车从棉条牵出细线","看棉条、线与车轮"],
    weave:["process","《乃服·布衣》· 棉纺示意","横线来回穿过一排经线","经线纵向，纬线横向"],
    wheel:["process","《陶埏·白瓷》· 制碗示意","短竹棍拨动陶车","盘上的泥与车盘一起转"],
    shape:["process","《陶埏·白瓷》· 制碗示意","手按住中心，把泥带起","泥团在轮上形成碗壁"],
    trim:["process","《陶埏·白瓷》· 制碗示意","坯略干，再用利刀修整","转动碗坯，修整边沿"],
    glaze:["process","《陶埏·白瓷》· 书中称「过锈」","釉浆先荡碗内，再流向外壁","暖棕是泥坯，蓝绿是釉浆"],
    saggar:["process","《陶埏·白瓷》· 装窑示意","杯碗放进粗泥匣钵","匣钵是进窑时用的护套"],
    kiln:["process","《陶埏·白瓷》· 烧瓷示意","把装好碗坯的匣钵送进窑","用图示区分碗、护套和窑"],
    draft:["paper","《天工开物·序》· 成书前","买书和访求都花钱","宋应星在序里记下手头的难处"],
    patron:["paper","《天工开物·序》· 刻书相助","朋友涂绍煃资助刻印","字伯聚，序里写作「佰聚」"],
    print:["archive","崇祯十年 · 1637年","江西南昌刊印首版","文字和工序图随书页传开"],
    plates:["archive","《天工开物》· 工序图","插秧、弹棉、制瓷","可在旁白对应工序打开原书版画"],
    osaka:["archive","日本国立国会图书馆 · 目录","1771年 · 大阪刻本","早期传入日本的路线未详"],
    reprint:["archive","民国 · 陶湘据日本刊本再印","从日本刊本到涉园印本","显示书籍版本的关系"],
    library:["archive","江西省图书馆藏","1929年 · 涉园石印本","2024年在南昌展出"],
    paris:["archive","法国国家图书馆 · 巴黎","早期刻本也保存在巴黎","卡片标今日收藏机构"],
    display:["archive","2024年 · 江西省图书馆","馆藏涉园石印本与读者见面","公开展示的就是1929年这册本子"],
    hands:["memory","《天工开物》· 留下手上的动作","一根棉线，一件瓷器","工匠的工序在图和字里传下来"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const layer=svg(panel,"g",{"aria-hidden":"true","data-sy-state":state});
    const ink=(d,style="ink",parent=layer)=>path(parent,d,"tour-ql-"+style);
    const group=(name)=>svg(layer,"g",{"data-tool":name});
    const motion=(node,frames,duration)=>move(node,frames,{duration,easing:"ease-in-out"});
    const offset=(node,x,y)=>motion(node,[{transform:`translate(${x}px,${y}px)`},{transform:"none"}],820);
    const trace=(d,style="arrow",parent=layer)=>{
      const line=ink(d,style,parent);
      line.setAttribute("pathLength","1");
      motion(line,[{strokeDasharray:"1 1",strokeDashoffset:1},{strokeDasharray:"1 1",strokeDashoffset:0}],920);
    };
    const label=(x,y,value)=>words(layer,x,y,value,"tour-ql-label");
    const ellipse=(cx,cy,rx,ry,style,parent=layer)=>svg(parent,"ellipse",{cx,cy,rx,ry,class:"tour-ql-"+style});
    function book(x,y,style="paper"){
      const spread=group("book");
      ink(`M${x} ${y}q25-10 46 0 21-10 46 0v42q-24-8-46 2-22-10-46-2z`,style,spread);
      ink(`M${x+46} ${y}v43m-35-31h24m-24 7h24m22-7h24m-24 7h24m-70 7h17m29 0h17`,"ink",spread);
      return spread;
    }
    function seedling(x,y,parent){
      ink(`M${x} ${y}q1-16 0-26m0 15q-8-9-13-9m13 4q7-8 13-9`,"arrow",parent);
    }
    function cotton(x,y,scale=1){
      const fiber=group("cotton");
      ink("M-23 0q-5-10 4-15 3-11 15-6 12-7 17 5 13 1 10 13 6 11-6 14-6 7-15 1-12 6-19-2-9-1-6-10z","paper",fiber);
      fiber.setAttribute("transform",`translate(${x} ${y}) scale(${scale})`);
      return fiber;
    }
    function wheel(x,y,r,style="sand"){
      const hub=group("wheel");
      ellipse(x,y,r,r,style,hub);
      ink(`M${x-r} ${y}h${r*2}m${-r} ${-r}v${r*2}m${-r*.7} ${-r*.3}l${r*1.4} ${-r*1.4}m${-r*1.4} 0 ${r*1.4} ${r*1.4}`,"ink",hub);
      ellipse(x,y,3,3,"paper",hub);
      hub.style.transformOrigin=`${x}px ${y}px`;
      motion(hub,[{transform:"rotate(-55deg)"},{transform:"rotate(32deg)"}],1450);
    }
    const bowl=(style="sand",parent=layer)=>ink("M123 82h92c-6 22-21 34-39 36h-16c-20-3-31-15-37-36z",style,parent);
    if(showingQuote){
      words(layer,43,82,text.slice(0,8),"tour-liang-quote");
      words(layer,43,113,text.slice(8),"tour-liang-quote");
      label(170,157,"宋应星序 · 1637年");
      return;
    }

    if(["soak","sprout","nursery","transplant","water"].includes(state)){
      if(state==="soak" || state==="sprout"){
        ink("M33 102q28-8 67 0l-7 22H42zm5 7h55","water");
        const seedBag=group("seed-wrap");
        ink("M49 85q13-23 32 0l8 19H44zm2 4h32m-34 6h37","warm",seedBag);
        offset(seedBag,0,-14);
        trace("M113 99h39");
        const grain=group("rice-grain");
        ellipse(206,103,20,9,"warm",grain);
        if(state==="sprout")trace("M220 99q-2-14 15-18 6-9 18-7","arrow",grain);
        label(70,140,"浸种");
        label(219,140,state==="soak"?"种谷":"出芽");
      }else{
        ink("M25 105 57 86h69l12 38H30z","land");
        ink("M176 104l30-20h80l26 40H166z",state==="water"?"water":"land");
        if(state==="nursery"){
          [55,72,91,110].forEach((x,index)=>{
            const seed=group("sown-grain");
            ellipse(x,111-index%2*10,3,2,"warm",seed);
            offset(seed,0,-20-index*2);
          });
        }else if(state==="transplant"){
          [55,75,95,115].forEach(x=>seedling(x,110,layer));
          trace("M130 90h42");
          [199,239,277].forEach(x=>{
            const slip=group("transplanted-rice");
            seedling(x,112,slip);
            offset(slip,-22,-15);
          });
        }else {
          ink("M46 110l11 5 7-14 12 14 18-7m-28 7 4 9","ink");
          trace("M182 109q9-5 18 0t18 0 18 0 18 0 18 0","arrow");
          seedling(235,118,layer);
        }
        label(82,140,state==="water"?"田旱":"秧田");
        label(242,140,state==="water"?"水漫":"大田");
      }
    }else if(["gin","bow","spin","weave"].includes(state)){
      if(state==="gin"){
        cotton(58,103,.75);
        trace("M86 103h33");
        ink("M126 124V83h61v41m-56-22h50m-50 6h50","ink");
        ellipse(160,95,18,5,"sand");
        ellipse(160,104,18,5,"sand");
        const seeds=group("separated-seeds");
        [193,201,210].forEach((x,i)=>ellipse(x,117+i%2*6,3,2,"warm",seeds));
        offset(seeds,-12,-12);
        cotton(268,102,.84);
        label(157,140,"赶车");
        label(265,140,"棉絮");
      }else if(state==="bow"){
        cotton(164,118,.72);
        const bow=group("cotton-bow");
        ink("M56 77q62-32 198 0L56 77m109 0v-25","ink",bow);
        motion(bow,[{transform:"translateY(-4px)"},{transform:"translateY(5px)"},{transform:"none"}],1050);
        cotton(234,108,.42);
        cotton(92,108,.42);
        trace("M145 108q-22-18-39-4m81 5q17-17 36-5");
        label(166,141,"弓弦弹松棉絮");
      }else if(state==="spin"){
        cotton(49,112,.60);
        trace("M74 109 191 91","seam");
        ink("M185 127h109m-70-26-15 26m58-26 13 26","ink");
        wheel(246,96,30);
        label(53,140,"棉条");
        label(246,140,"纺车");
      }else{
        ink("M79 126V70h187v56M70 128h206","ink");
        const cloth=group("woven-cloth");
        ink("M101 99h142v26H101z","cloth",cloth);
        for(let x=105;x<=241;x+=12)ink(`M${x} 76v47`,"seam");
        trace("M102 87h140m0 5H102m0 6h140","arrow");
        const shuttle=group("shuttle");
        ink("M188 86l16-4 16 4-16 4z","warm",shuttle);
        offset(shuttle,-90,0);
        label(172,140,"经线纵排 · 纬线横穿");
      }
    }else if(["wheel","shape","trim","glaze","saggar","kiln"].includes(state)){
      if(state==="saggar"){
        ink("M95 76v49q70 16 140 0V76m-140 49h140","warm");
        ellipse(165,75,70,11,"sand");
        const ware=group("bowl-in-saggar");
        bowl("paper",ware);
        offset(ware,0,-24);
        ink("M95 117q70 20 140 0v8q-70 16-140 0z","warm");
        label(270,82,"碗坯");
        label(269,117,"匣钵");
      }else if(state==="kiln"){
        ink("M165 128V91a51 51 0 0 1 102 0v37z","warm");
        ink("M188 128V99a28 28 0 0 1 56 0v29z","sand");
        const loaded=group("saggar-in-kiln");
        ink("M189 103h34l-4 22h-28z","paper",loaded);
        offset(loaded,-106,2);
        trace("M90 130h83");
        label(222,144,"窑门");
      }else{
        ink("M159 108h20v21h-20zm-24 21h69","sand");
        ellipse(170,107,71,11,"sand");
        if(state==="wheel"){
          const clay=group("clay");
          ellipse(167,91,30,11,"warm",clay);
          offset(clay,0,-8);
          trace("M225 93q25 6 10 17");
          const stick=group("bamboo-stick");
          ink("M228 101l57-19","ink",stick);
          offset(stick,17,-6);
        }else{
          const ware=group("bowl");
          bowl(state==="glaze"?"water":"sand",ware);
          if(state==="shape"){
            offset(ware,0,8);
            trace("M172 85q-10-13-37-15m37 15q11-13 37-15");
          }else if(state==="trim"){
            const knife=group("trimming-knife");
            ink("M209 93l35-20 9 5-39 20z","paper",knife);
            offset(knife,12,-8);
            trace("M124 82h90");
          }else{
            trace("M132 85q39 13 75 0l-8 15q-8 14-22 15","arrow");
          }
        }
        label(170,143,"陶车");
      }
    }else if(state==="daily" || state==="makers" || state==="hands"){
      if(state==="daily"){
        ink("M32 94h86q-9 30-43 30-33 0-43-30z","paper");
        ink("M35 94q15-17 39-17 24 0 41 17z","warm");
        const garment=group("embroidered-garment");
        ink("M220 68l24 8 24-8 38 22-12 21-22-13v29h-56V98l-21 13-12-21z","cloth",garment);
        ink("M220 68l24 8-4 26m28-34-24 8m-20 34 28 12 11-15","seam",garment);
        offset(garment,7,-5);
        label(75,141,"精米");
        label(246,141,"绣衣");
      }else if(state==="makers"){
        const plough=group("plough");
        ink("M37 72q29 22 55 52m-24-29 30-2 24 8M91 123l38-9-14 14H89z","warm",plough);
        offset(plough,-10,1);
        ink("M194 126V75h101v51M188 128h116M209 90h72v30h-72z","ink");
        for(let x=215;x<281;x+=11)ink(`M${x} 92v26`,"seam");
        trace("M210 102h69m0 6H210");
        label(76,141,"田里的犁");
        label(244,141,"织机");
      }else{
        wheel(97,100,23);
        trace("M63 91H46q-10 6 1 14");
        const ware=group("fired-porcelain");
        ink("M197 92h94q-13 34-47 34t-47-34z","water",ware);
        ink("M215 105q28 13 57 0","ink",ware);
        offset(ware,0,5);
        label(83,141,"纺出的线");
        label(245,141,"烧成的瓷");
      }
      trace("M143 99h30");
    }else{
      book(28,67);
      trace("M131 94h61");
      offset(book(203,67,state==="osaka"||state==="library"?"warm":"paper"),12,3);
      const labels={
        writing:["分宜县学","记录工序"],contents:["粮食 · 衣服","珠玉"],
        draft:["书稿","寻书访人"],patron:["书稿","资助刊刻"],print:["书稿","南昌刻本"],plates:["工序文字","工序图"],
        osaka:["早期刊本","大阪刊本"],reprint:["日本刊本","陶湘再印"],library:["涉园石印本","江西省图书馆"],
        paris:["早期刻本","法国国家图书馆"],display:["1929年印本","2024年展读"],
      };
      label(74,132,labels[state][0]);
      label(249,132,labels[state][1]);
    }
    words(layer,17,162,title,"tour-ql-title");
    words(layer,17,180,detail,"tour-ql-caption");
  }

  window.tourSongYingxingStage={cards,draw};
})();
