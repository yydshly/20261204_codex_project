(() => {
  const cards = {
    ridge:["paper","上一回 · 太行反扫荡","十字岭","机关从山中转移","mountain"],
    plain:["paper","由太行山东麓往东北","冀中平原","从山地进入平地","mountain"],
    village:["paper","保定城西南 · 河北清苑","冉庄","一九四二年五月","village"],
    rail:["paper","保定—定县—石门","平汉铁路","沿平原西缘向南","rail"],
    blockade:["paper","冀中平原 · 交通线","铁路附近设据点","把村镇之间隔开","rail"],
    sweep:["paper","1942年5月 · 冀中","扫荡进村","平原上的乡亲要避险","village"],
    crops:["paper","村外 · 庄稼还立着","青纱帐","高秆庄稼能遮住人","crops"],
    harvest:["paper","村外 · 庄稼已收割","田里少了遮蔽","秋收之后，地面变空","harvest"],
    witness:["paper","1939年 · 李恒彪回忆","冉庄遇到搜捕","他亲眼见父亲遇害","village"],
    cellar:["paper","村庄剖面 · 早期藏身","地下有了藏身处","一家人能先避一避","section"],
    shared:["paper","村庄剖面 · 逐步发展","地下避险","村里人一起想办法","section"],
    work:["paper","冉庄纪念馆展陈","李桂芬动员妇女","村里一起挖地道","section"],
    bell:["paper","原馆长王树林讲述","铁钟传来消息","民兵听见钟声集合","bell"],
    surface:["paper","村庄剖面 · 平时","生活在地上","村道、田间、院落","section"],
    shelter:["paper","村庄剖面 · 预警时","老幼随乡亲避险","地下有歇息的地方","section"],
    militia:["paper","老民兵李恒彪回忆","进了村里的民兵连","他在连里年纪最小","people"],
    grain:["paper","冉庄 · 妇救会","送粮、照应村里","年轻妇女加入进来","grain"],
    care:["paper","依据纪念馆展陈照片绘示","照顾受伤的人","医护在地下给伤员换药","section"],
    oral:["paper","家属口述 · 李新婷","二叔李振其牺牲","当时家里瞒着奶奶","waiting"],
    wait:["paper","家属口述 · 冉庄村口","老人还在等孩子","过年时，她到村口去等","waiting"],
    retell:["paper","家事后来留在馆里","李新婷义务讲解","她把长辈的事讲下去","museum"],
    protect:["paper","1961年 · 首批全国重点保护","冉庄地道战遗址","旧村和地下遗存受到保护","museum"],
    heritage:["paper","今日 · 冉庄","还在的街巷和地道","沿旧街看看留下的东西","village"],
    museum:["paper","今日 · 冉庄地道战纪念馆","展厅里的老物件","照片与亲历者的记述","museum"],
    film:["paper","导演任旭东回忆","电影里的高家庄","多村取材、厂内搭景","film"],
    next:["paper","下一篇 · 1942年秋","浙江舟山东极","渔民划船去接落水的人","boat"],
  };

  function draw({panel,state,title,detail,svg,words,move}) {
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const ink="#29413c",green="#287061",red="#a14a37",ochre="#b8955d",cream="#fff5dd",soil="#dac49d",sky="#ebeedc";
    let g=root;
    const rect=(x,y,width,height,fill,stroke="none",rx=2)=>svg(g,"rect",{x,y,width,height,fill,stroke,rx});
    const dot=(cx,cy,r,fill)=>svg(g,"circle",{cx,cy,r,fill});
    const line=(d,stroke=ink,fill="none",width=1.5,attrs={})=>svg(g,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    const label=(x,y,value,style)=>words(g,x,y,value,"tour-jz-"+style);
    const run=(node,keyframes,duration=850,delay=0)=>move(node,keyframes,{duration,delay,easing:"ease-in-out"});
    function group(x,y,scale,paint) {
      const parent=g;
      const position=svg(g,"g",{transform:"translate("+x+" "+y+") scale("+scale+")"});
      g=svg(position,"g");
      const target=g;
      paint();
      g=parent;
      return target;
    }
    function person(x,y,s,coat=green,elder=false){
      return group(x,y,s,()=>{
        line("M-2 -10L-5 0M3 -10L6 0",ink,"none",2.3);
        line("M-6 -10L-4 -21H4L6 -10Z",coat,coat,1.4);
        dot(0,-26.4,3.7,elder?"#f0e4be":ink);
        if(elder)line("M6 -12q5 -6 7 -2V0",ochre,"none",1.65);
      });
    }
    function house(x,y,s=1){
      group(x,y,s,()=>{
        rect(-16,-19,32,19,cream,ink);
        line("M-20 -18L0 -34L21 -18Z",ink,ochre,1.6);
        rect(-5,-12,10,12,green);
      });
    }
    function bell() {
      line("M20 118V60H120V118",ink,"none",2.2);
      const shape=group(70,74,1,()=>{
        line("M0 -14V-3M-17 24L-11 16V9Q-11 -2 0 -2Q11 -2 11 9V16L17 24Z",ink,ochre,1.5);
        dot(0,26,3.5,ink);
      });
      run(shape,[{transform:"rotate(-7deg)"},{transform:"rotate(6deg)"},{transform:"rotate(-4deg)"},{transform:"rotate(0deg)"}],1120);
    }
    function crossSection() {
      const shelter=state==="shelter";
      rect(15,48,310,128,sky,ochre,5);
      rect(15,101,310,75,soil,"none",3);
      for(const y of [110,157,168])line("M20 "+y+"q43 -5 83 0t83 0t83 0t51 0","#bfa579","none",.9);
      line("M15 101H325",ink,"none",1.5);
      house(69,101,.95);house(111,101,.78);house(279,101,.98);
      label(23,67,"地上","band");
      label(23,122,"地下","band");

      const useBelow=state!=="surface";
      if(useBelow){
        const chamber=group(0,0,1,()=>{
          line("M75 152Q72 130 99 126Q133 122 162 124H247Q277 125 284 145V159H75Z",
            "#a17d4d",cream,1.7);
          label(181,168,state==="care"?"救护示意":state==="work"?"村民共同参与":"避险空间","under");
          if(state==="care"){
            line("M134 150H185M139 150V158M181 150V158",ink,"none",2);
            line("M148 145L180 146",red,"none",4);
            dot(142,145,4,ink);
            person(202,153,.63,green);
          }else if(shelter){
            person(144,154,.72,ochre,true);person(177,154,.53,red);
            person(202,154,.72,green);
          }else if(state==="work"){
            person(151,154,.69,red);person(192,154,.69,green);
          }else if(state==="cellar"){
            person(174,154,.68,green);
          }else{
            person(144,154,.67,green);person(178,154,.66,red);person(205,154,.67,green);
          }
        });
        run(chamber,[{opacity:.2},{opacity:1}],750);
      }
      if(state==="surface" || shelter){
        const people=group(0,0,1,()=>{
          person(171,100,.82,ochre,true);person(203,100,.59,red);person(222,100,.74,green);
        });
        if(shelter)run(people,[{opacity:1},{opacity:.17}],760);
      }
      return;
    }
    const motif=cards[state][4];
    if(motif==="section"){
      crossSection();
      return;
    }
    line("M135 47V131","#c9b48e","none",1);
    switch(motif){
      case "mountain":
        line("M14 114L42 73L57 91L76 59L120 114Z",ink,soil,1.7);
        line("M63 77L76 59L90 77",green);
        if(state==="plain"){
          line("M72 115H121M88 98L119 98L113 91M119 98L113 105",green,"none",2);
        }
        break;
      case "village":
        house(42,116,.94);house(93,108,.86);line("M13 119H123",ochre);
        if(state==="sweep" || state==="witness")run(dot(95,65,5,red),[{opacity:.3},{opacity:1}],800);
        break;
      case "crops":
      case "harvest":{
        line("M14 115H122",ochre);
        const crop=group(0,0,1,()=>{
          for(let x=25;x<=113;x+=12){
            line("M"+x+" 112V67m0 16q-5 -12 -10 -13m10 23q4 -10 8 -12",green,"none",1.7);
            if(motif==="harvest")line("M"+(x-3)+" 113l-3 -7",ochre);
          }
        });
        if(motif==="harvest"){
          run(crop,[{opacity:1,transform:"scaleY(1)"},{opacity:.25,transform:"scaleY(.23)"}],840);
          crop.style.transformOrigin="0 115px";
          crop.style.transformBox="view-box";
        }else person(111,111,.72,red);
        break;
      }
      case "rail":
        line("M38 120L104 54M46 124L112 58",green,"none",2);
        for(let i=0;i<8;i++)line("M"+(36+9*i)+" "+(115-9*i)+"l14 10",ochre,"none",1.4);
        if(state==="blockade") {
          dot(58,103,6,red);dot(80,81,6,red);dot(102,59,6,red);
        }
        break;
      case "bell":
        bell();break;
      case "people":
        person(53,119,1.25,red);person(91,118,1.43);break;
      case "grain":
        line("M54 70L47 95Q39 119 72 122Q104 119 97 95L90 70Z",ink,ochre,1.75);
        line("M53 76H91M56 84H88",ink);break;
      case "waiting":
        house(92,103,.9);line("M14 124Q51 114 116 118",ochre);
        person(46,118,1.38,red,true);break;
      case "museum":
        line("M18 121H121M31 117V74L70 55L108 74V117Z",ink,cream,1.8);
        rect(62,86,17,31,green);rect(39,83,13,13,soil,ochre);rect(89,83,13,13,soil,ochre);
        break;
      case "film":
        rect(22,62,96,54,green,ink,4);
        rect(34,73,71,32,cream,ochre);
        for(let x=30;x<111;x+=12){rect(x,65,6,5,cream);rect(x,108,6,5,cream);}
        label(69,94,"地道战","label");
        break;
      case "boat":
        for(const y of [106,115,124])line("M17 "+y+"q13 -6 25 0t25 0t25 0t28 0","#5e8893");
        run(group(70,90,1,()=>{
          line("M-27 7H27L17 18H-16Z",ink,ochre,1.9);
          line("M-4 8V-18L13 4H-4Z",ink,cream);
        }),[{transform:"translateX(-17px)"},{transform:"translateX(6px)"}],1260);
        break;
    }
    label(146,79,title,"title");
    label(146,106,detail,"detail");
  }

  window.tourJizhongStage={cards,draw};
})();
