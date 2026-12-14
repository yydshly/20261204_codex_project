(() => {
  "use strict";

  const cards={
    office:["home","明代 · 石砫宣抚司","宣抚使管地方，也统率当地部众","马千乘先领其职"],
    assumes:["home","石砫 · 接管部务","马千乘死后，秦良玉接管石砫","原有部众继续归她统领"],
    whitePoles:["home","《明史》· 秦良玉传","她统率的地方部队称白杆兵","此处只标所部名称"],
    brothers:["home","泰昌、天启之交 · 征兵援辽","秦邦屏、秦民屏先率部北上","石砫、酉阳都有当地士卒参战"],
    northBank:["river","1621年 · 浑河","秦邦屏、周敦吉所部先渡","按史传画桥和两岸位置关系"],
    southBank:["river","1621年 · 浑河两岸","秦邦屏、周敦吉在桥北","童仲揆、陈策、戚金等在桥南"],
    casualties:["river","1621年 · 浑河战斗之后","秦邦屏、周敦吉等战死","两岸明军先后败下去"],
    out:["river","1621年 · 浑河战斗之后","秦民屏突围","史传未载他突围所走路径"],
    sew:["cloth","张鹤鸣奏报 · 浑河战后","秦良玉遣人到京师制冬衣","缝制者的姓名未见于这段奏报"],
    coats:["cloth","张鹤鸣奏报 · 冬衣数目","制冬衣一千五百件","每叠代表一百件，图形用来读数"],
    handout:["cloth","张鹤鸣奏报 · 冬衣去处","冬衣分给战后仍在北地的士卒","没有逐件领衣地点和名单"],
    discipline:["home","1621年 · 榆关（山海关一带）","秦良玉亲率三千人到榆关","《明史》称部队沿途秋毫无犯"],
    petition:["paper","《明史》· 秦良玉上疏","报告亲属阵亡经过，请求抚恤","这是给朝廷的奏疏"],
    quote:["paper","《明史》· 秦良玉奏疏"],
    merit:["paper","张鹤鸣向朝廷奏报","两地土兵都参与浑河作战","石砫和酉阳的军功都写进奏报"],
    honors:["paper","浑河战后 · 朝廷抚恤及升官","秦邦屏获追赠，秦民屏获升职","普通士卒的姓名没有逐一记下"],
    relief:["home","天启年间 · 由川东向西","秦良玉领兵赴成都一带","奢崇明所部后来撤围"],
    minping:["paper","天启年间 · 贵州","秦民屏在此后退兵途中战死","阵亡确址未详，大方是此前的节点"],
    wounded:["paper","秦家 · 秦民屏的两个儿子","秦佐明、秦祚明重伤后脱身","秦良玉又上请抚恤"],
    funds:["cloth","1630年 · 再赴京畿","秦良玉拿出家财充军饷","此行与1621年赴榆关分开"],
    awards:["cloth","京师 · 崇祯召见","获赐彩帛、牲畜、酒与御诗","四城恢复后，朝廷命她回川"],
    stayed:["home","1630年 · 后续","秦良玉回川，秦翼明驻京畿","仍有人留在北地"],
    request:["paper","1644年前 · 危局将至","秦良玉呈图，请添兵守险要","巡抚未能采纳，巡按也无兵可发"],
    defeat:["home","1644年 · 夔州战事","秦良玉赶来接应，兵少而败","图上只标她驰援的大致方向"],
    hold:["hold","1644年 · 石砫分兵守境","石砫四面安排守兵","四个方向仅作示意，不标营址"],
    death:["hold","1648年 · 秦良玉去世","《明史》记石砫守住","各家怎样避难，未留下逐户记载"],
    grave:["memory","石柱回龙山 · 秦良玉陵园","按文物保护区域标位","陵园位于重庆市石柱县"],
    robe:["memory","重庆中国三峡博物馆藏品","蓝缎盘金绣花蟒袍","图示圆领、宽袖的袍服形制"],
    clothRemembered:["memory","两段记载 · 两种衣物","馆藏袍服与士卒冬衣各有出处","冬衣数目见张鹤鸣的奏报"],
  };
  const pairs={
    office:["石砫宣抚司","马千乘领职"],assumes:["马千乘病死狱中","秦良玉接管"],
    whitePoles:["石砫所领部众","称白杆兵"],brothers:["秦邦屏","秦民屏"],discipline:["秦良玉领兵","抵榆关"],
    honors:["秦邦屏 · 追赠","秦民屏 · 升职"],relief:["石砫军赴援","成都解围"],minping:["大方作战","退兵遇难"],
    wounded:["秦佐明 · 重伤","秦祚明 · 重伤"],funds:["秦家财物","补军饷"],awards:["京师召见","赐彩帛、酒等"],
    stayed:["秦良玉回川","秦翼明驻京畿"],request:["呈图请添兵","无兵可发"],defeat:["驰援夔州","兵少退回"],
  };

  function draw({panel,state,title,detail,showingQuote,text,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true","data-qin-liangyu-state":state});
    const drawPath=(d,kind="ink",into=art)=>path(into,d,"tour-ql-"+kind);
    const label=(x,y,value,into=art)=>words(into,x,y,value,"tour-ql-label");
    const enter=(node,x=0,y=7,duration=840)=>move(node,[
      {opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"none"},
    ],{duration,easing:"ease-out"});
    function tag(x,y,w,value,accent=false){
      const g=svg(art,"g",{});
      svg(g,"rect",{x,y,width:w,height:25,rx:3,class:accent?"tour-ql-warm":"tour-ql-paper"});
      label(x+w/2,y+17,value,g);
      return g;
    }
    function garment(x,y,scale=1,kind="cloth"){
      const anchor=svg(art,"g",{transform:`translate(${x} ${y}) scale(${scale})`});
      const g=svg(anchor,"g",{"data-garment":kind});
      drawPath("M-8 0h16l16 5 16 16-15 10-8-10v38h-34V21l-8 10-15-10 16-16z",kind,g);
      drawPath("M-8 1q8 14 16 0m-8 12v45","seam",g);
      return g;
    }
    function arrow(d){
      const line=drawPath(d,"arrow");
      line.setAttribute("pathLength","1");
      move(line,[{strokeDasharray:"1 1",strokeDashoffset:"1"},{strokeDasharray:"1 1",strokeDashoffset:"0"}],
        {duration:850,easing:"ease-out"});
    }
    function document(x,y,caption){
      const group=svg(art,"g",{transform:`translate(${x} ${y})`});
      drawPath("M0 0h113v64H0zM10 1v63m8-51h87m-87 17h87m-87 17h87","paper",group);
      label(57,83,caption,group);
    }

    if(showingQuote){
      drawPath("M16 47q151-6 308 0v96q-156-6-308 0z","paper");
      const parts=text.match(/[^，。？！]+[，。？！]?/g);
      words(art,170,75,parts[0],"tour-ql-quote");
      words(art,170,102,parts[1],"tour-ql-quote");
      words(art,170,129,parts.slice(2).join(""),"tour-ql-quote");
      enter(art);
      words(panel,17,174,"原声为史传所载奏疏中的一段","tour-ql-caption");
      return;
    }

    if(["northBank","southBank","casualties","out"].includes(state)){
      drawPath("M13 79q51-9 98 0t93 0 122-1v24q-54-6-111 0t-100 0-102 1z","water");
      label(43,96,"浑河");
      drawPath("M142 69h12v41h-12z","sand");
      const north=tag(155,48,163,state==="casualties"?"秦邦屏等战死":"桥北 · 石砫等部",state!=="southBank");
      if(state==="northBank")enter(north,0,8);
      if(state!=="northBank"){
        const south=tag(160,109,158,"桥南 · 浙江等部",state==="southBank");
        if(state==="southBank")enter(south,0,-6);
        if(state==="out")enter(tag(19,109,123,"秦民屏突围"),0,8);
      }
    } else if(state==="coats"){
      const stacks=svg(art,"g",{"data-stacks":"1500","data-per-stack":"100"});
      for(let i=0;i<15;i++){
        const x=22+i%5*43, y=53+Math.floor(i/5)*22;
        const bundle=drawPath(`M${x} ${y}h31v12h-31zm15 0v12`,"warm",stacks);
        if(i%5===0)enter(bundle,-7,0,610+Math.floor(i/5)*190);
      }
      words(art,270,86,"1500","tour-ql-count");
      label(270,111,"件冬衣");
    } else if(state==="sew"||state==="handout"||state==="robe"||state==="clothRemembered"){
      if(state==="sew"){
        garment(238,52);
        drawPath("M30 108q31-33 67-20 13 5 25-17M117 73l22-19","seam");
        label(74,127,"京师制办");
      } else if(state==="handout"){
        garment(79,56,.85);
        arrow("M131 83h72l-7-5m7 5-7 5");
        enter(tag(214,70,110,"浑河幸存士卒",true),9,0,950);
      } else {
        enter(garment(92,48,1.14,"robe"),0,6);
        tag(164,63,151,"馆藏 · 秦良玉袍服",true);
        if(state==="clothRemembered")tag(164,101,151,"奏报 · 士卒冬衣");
      }
    } else if(state==="petition"||state==="merit"){
      document(26,47,state==="petition"?"阵亡与抚恤奏疏":"张鹤鸣的奏报");
      arrow("M154 80h43l-7-5m7 5-7 5");
      enter(tag(200,68,121,state==="petition"?"送交朝廷":"石砫、酉阳土兵",true),9,0,950);
    } else if(state==="hold"||state==="death"||state==="grave"){
      drawPath("M18 123l27-30 22 6 17-28 29 26 31-38 33 37 25-22 33 25 18-29 42 33 28-13v33z","land");
      if(state==="hold"){
        tag(119,83,105,"石砫",true);
        arrow("M171 82V53m0 55v24m-54-37H75m150 0h41");
        label(169,62,"北");
        label(168,131,"南");
        label(62,100,"西");
        label(279,100,"东");
      }else if(state==="grave"){
        drawPath("M135 125h69v-9h-10V79q-24-23-48 0v37h-11z","sand");
        label(249,121,"回龙山");
      }else tag(211,49,108,"1648年",true);
    } else {
      const [left,right]=pairs[state];
      tag(20,69,133,left);
      arrow("M156 82h25l-5-4m5 4-5 4");
      enter(tag(186,69,134,right,true),10,0,900);
    }
    words(panel,17,153,title,"tour-ql-title");
    words(panel,17,176,detail,"tour-ql-caption");
  }

  window.tourQinLiangyuStage={cards,draw};
})();
