(() => {
  const titles={
    school:"安江农校 · 雪峰山下、沅水边",
    food:"想办法让同一块田多打稻谷",
    "seed-swap":"农民上山换种 · 想多收一点",
    "large-panicle":"1961年 · 留下一株大穗稻的种子",
    "plant-again":"1962年春 · 播下留下的种子",
    "different-plants":"结穗时 · 一块田高矮不齐",
    "natural-cross":"由后代的表现推测 · 田间自然杂交",
    generations:"一代长得好 · 留种后性状可能分开",
    "self-pollen":"常见情况 · 水稻用自己的花粉",
    "other-pollen":"另一株稻的花粉 · 授到可接受花粉的稻株",
    sterile:"雄性不育 · 自身花粉失效，仍能接受外来花粉",
    "field-search":"1964—1965年 · 在扬花的稻田里逐穗找",
    six:"安江两年 · 共找到六株",
    paper:"1966年 · 《科学通报》刊出论文",
    team:"袁隆平、李必湖、尹华奇组成研究小组",
    "test-grids":"分开试种 · 各种搭配反复比较",
    unstable:"部分后代又有能用的花粉 · 不育不稳定",
    "wild-search":"从栽培稻遇到的难处，转去找野生稻",
    "south-winter":"到海南 · 冬天也能继续育种试验",
    "farm-class":"南红农场 · 冯克珊听课后想到野生稻",
    marsh:"南红农场附近 · 水边长着野生稻",
    culvert:"铁路涵洞旁的水塘 · 找到野生稻群",
    "three-panicles":"三穗花不开裂散粉",
    "same-root":"三穗连到同一蔸 · 是一株稻",
    lift:"连泥挖起 · 移回试验田",
    telegram:"海南发出电报 · 袁隆平在北京获讯",
    "wild-confirmed":"回海南鉴定 · 命名“野败”",
    "keep-line":"先找不育系、保持系 · 让不育系能留种",
    "restore-line":"恢复系配上不育系 · 后代能正常结谷",
    "three-lines":"1973年 · 全国协作完成三系配套",
    pilot:"湖南桂东 · 先在小块田里试种",
    compare:"收割比较 · 用常规稻作参照",
    "more-fields":"多处示范 · 农技人员和乡亲一起试",
    rollout:"1976年 · 杂交稻大面积推广",
    later:"李建武等团队成员继续做田间试验",
    return:"今天的安江农校 · 试验田仍在",
  };
  const waterStates=new Set(["south-winter","marsh","culvert","three-panicles","same-root","lift","telegram","wild-confirmed"]);
  const paperStates=new Set(["paper","team","farm-class","keep-line","restore-line","three-lines"]);
  const cards=Object.fromEntries(Object.entries(titles).map(([state,title])=>[
    state,[waterStates.has(state)?"water":paperStates.has(state)?"paper":"field",title,"",""],
  ]));

  function draw({panel,state,svg,move}){
    const ink="#3c5043", leaf="#5b784e", clay="#87684e", hull="#ac8344", water="#487b84", pale="#e3ebd6", paper="#fcf5df";
    const root=svg(panel,"g",{class:"tour-yuan-rice-illustration","aria-hidden":"true"});
    const group=(attrs={})=>svg(root,"g",attrs);
    const box=(x,y,width,height,fill=pale,stroke="#b0ab88",parent=root)=>
      svg(parent,"rect",{x,y,width,height,rx:3,fill,stroke});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const path=(d,stroke=ink,width=1.5,fill="none",parent=root,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    function text(x,y,value,small=false){
      const item=svg(root,"text",{x,y,"text-anchor":"middle",class:small?"tour-yr-note":"tour-yr-label"});
      item.textContent=value;
      return item;
    }
    function reveal(node,delay=0){
      move(node,[{opacity:0},{opacity:1}],{duration:440,delay,fill:"both"});
    }
    function slide(node,x,y,delay=0){
      move(node,[{transform:`translate(${x}px,${y}px)`,opacity:0},{transform:"translate(0,0)",opacity:1}],
        {duration:700,delay,fill:"both",easing:"ease-out"});
    }
    function trace(d,stroke=water,delay=0){
      const line=path(d,stroke,1.9,"none",root,{pathLength:1});
      move(line,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1000,delay,fill:"both"});
    }
    function rice(x,y,height,{tone=leaf,seedColor=hull,delay=0,panicle=true}={}){
      const frame=group({transform:`translate(${x} ${y}) scale(${height/40})`});
      const plant=svg(frame,"g",{});
      path("M0 0Q1-17 0-41m0 23q13-13 19-8-10 1-18 11m-1 7q-13-12-20-7 13 4 20 10",tone,1.8,"none",plant);
      if(panicle){
        path("M0-39q6-13 17-8",seedColor,1.2,"none",plant);
        for(const [x,y] of [[2,-41],[5,-45],[9,-48],[14,-49],[9,-43],[15,-45]]){
          svg(plant,"ellipse",{cx:x,cy:y,rx:2,ry:3,fill:seedColor});
        }
      }
      move(plant,[{transform:"scale(.74,.18)",opacity:.25},{transform:"scale(1)",opacity:1}],
        {duration:720,delay,fill:"both",easing:"ease-out"});
      return frame;
    }
    function seeds(x,y,count,parent=root){
      for(let i=0;i<count;i++){
        svg(parent,"ellipse",{cx:x+i*10,cy:y+i%2*3,rx:2.6,ry:4.2,fill:hull});
      }
    }
    function soil(x,y,w){
      path(`M${x} ${y}H${x+w}v7h-${w}Z`,clay,1.1,"#bea27e");
    }
    function plot(x,y,w,h){
      box(x,y,w,h,"#e4ebd6","#a4af93");
      for(let i=1;i<4;i++)path(`M${x+8} ${y+i*h/4}H${x+w-8}`,"#a1b58b",1.2);
    }
    function person(x,y,color,parent=root){
      dot(x,y,5,color,parent);
      path(`M${x-6} ${y+20}l3-11 7-3 4 14Z`,color,1.2,color,parent);
    }
    function document(x,y,w=68){
      const g=group();
      box(x,y,w,52,paper,"#c5b58e",g);
      for(const offset of [12,22,31,40])path(`M${x+7} ${y+offset}h${w-15}`,"#a89a7b",1.1,"none",g);
      return g;
    }
    function leftRight(a,b){
      text(82,137,a);
      text(247,137,b);
    }
    function flower(x,y,color){
      path(`M${x} ${y+22}v-24q-27-11-18 12 8 10 18 10m0-16q28-13 18 9-6 8-18 10`,
        color,2,"none");
      dot(x,y+8,3.6,color);
    }
    function dampGround(bridge=false){
      path("M16 103q24-17 66-8 21 5 41-1 45-16 78-3 37 14 116 5v22H16Z","#639195",1.2,"#c0d7d1");
      path("M20 113q35-7 56-2m129-10q33-5 66 4",water,1.2);
      if(bridge){
        path("M34 85H108v23m-74 0V85m29 20a10 13 0 1 1 20 0M26 79h86m-82-5h82",clay,1.5);
      }
    }
    function buckets(open){
      const g=group();
      path("M114 83q24-19 48-1m-51 3h55l-10 31h-36Z",water,1.7,"#adc5c3",g);
      if(open)path("M118 89h42l-5 12h-33Z",clay,1.1,"#9b7b62",g);
      return g;
    }
    function threePanicles(rooted){
      const g=group();
      for(const [i,x] of [107,164,221].entries()){
        const y=[70,59,69][i];
        path(`M${x} ${y}q6-13 18-9m-18 9v14`,leaf,1.9,"none",g);
        for(const [dx,dy] of [[2,-3],[6,-8],[11,-9],[16,-9],[9,-4]]){
          svg(g,"ellipse",{cx:x+dx,cy:y+dy,rx:2.1,ry:3.1,fill:"#9da384"});
        }
        if(rooted)trace(`M${x} ${y+14}Q${x} 102 169 111`,leaf,i*75);
      }
      if(rooted){
        path("M169 111q-6 8-17 13m17-13v15m0-15q9 8 20 10",clay,1.4);
        text(168,146,"共用一蔸 · 不是三株独立的稻",true);
      }else{
        reveal(g,170);
        text(168,137,"三穗花都不散粉");
      }
    }
    function roleCards(labels){
      for(const [index,[title,detail]] of labels.entries()){
        const x=16+index*104;
        reveal(box(x,59,95,61,index===0?"#eadfc5":pale),index*155);
        reveal(text(x+47,84,title),index*155);
        reveal(text(x+47,105,detail,true),index*155+50);
      }
    }
    switch(state){
      case "school":
        path("M18 92l26-26 12 6 27-24 53 44Z","#9fa58a",1.5,"#d1d3b4");
        trace("M23 109q48-16 81-4t72 1");
        path("M180 94l58-24 58 24Zm12 2v20h93V96m-54 20v-15h16v15",clay,1.7,"#ede0bd");
        text(80,139,"雪峰山下 · 沅水");
        text(251,139,"安江农校");
        break;
      case "food":
      case "seed-swap":
        slide(buckets(false),-35,0);
        trace("M167 86q33-6 65-2m-6-4 6 4-6 4",clay);
        if(state==="food")rice(264,112,41);
        else seeds(232,75,6);
        leftRight(state==="food"?"口粮紧张":"到高处换种",state==="food"?"一块田多产粮":"盼多收一点");
        break;
      case "large-panicle":
        soil(35,122,269);
        rice(78,124,35);
        rice(166,124,63,{seedColor:"#a47733",delay:210});
        rice(257,124,34);
        text(169,147,"先留种 · 一株穗大，粒饱满",true);
        break;
      case "plant-again":
        soil(29,82,278);
        soil(29,116,278);
        {
          const g=group();
          seeds(82,73,17,g);
          slide(g,0,-21);
          rice(106,119,22,{delay:260});
          rice(173,119,20,{delay:400});
          rice(239,119,23,{delay:520});
        }
        text(169,146,"第二年再种 · 等后代长起来",true);
        break;
      case "different-plants":
      case "generations":
        soil(19,115,303);
        for(const [index,height] of [59,31,41,53,28,44].entries())rice(45+index*48,118,height,{delay:index*88});
        text(170,145,state==="generations"?"留种后性状分开 · 形态示意":"结果高矮不齐 · 形态示意",true);
        break;
      case "natural-cross":
      case "other-pollen":
        flower(77,72,leaf);
        flower(260,72,state==="other-pollen"?clay:leaf);
        trace("M99 81q75-44 140 0m-6-5 6 5-7 4",hull);
        leftRight("一株稻的花粉","另一株稻的花");
        break;
      case "self-pollen":
        flower(164,84,leaf);
        trace("M210 91q6-36-30-30q-21 3-14 22m-5-5 5 5 4-6",hull);
        text(168,134,"同一株稻自身的花粉完成授粉");
        break;
      case "sterile":
      case "unstable":
        flower(80,82,state==="sterile"?"#9da384":leaf);
        flower(249,82,leaf);
        trace(state==="sterile"?"M219 76q-66-20-98 1m7-8-7 8 8 4":"M109 78H213m-6-5 6 5-6 5",hull);
        leftRight(state==="sterile"?"自身无有效花粉":"原先的不育株",state==="sterile"?"外来花粉":"有的后代又能散粉");
        break;
      case "field-search":
        plot(29,52,275,66);
        {
          const lens=group();
          svg(lens,"circle",{cx:237,cy:87,r:12,fill:"none",stroke:ink,"stroke-width":1.9});
          path("M245 96l11 10",ink,2,"none",lens);
          slide(lens,-147,-11);
        }
        text(168,142,"沿田垄逐穗检查");
        break;
      case "six":
        for(let i=0;i<6;i++)reveal(dot(47+i*48,82,7,leaf),i*105);
        text(169,123,"两年 · 六株天然雄性不育稻");
        break;
      case "paper":
      case "farm-class":
        slide(document(45,54),-11,0);
        if(state==="paper"){
          text(232,88,"水稻的雄性不孕性");
          text(232,112,"《科学通报》· 1966年",true);
        }else{
          for(const [index,color] of [leaf,water,clay].entries())person(211+index*24,79,color);
          text(236,130,"冯克珊听讲",true);
        }
        break;
      case "team":
        for(const [i,name] of ["袁隆平","李必湖","尹华奇"].entries()){
          person(60+i*109,76,[leaf,water,clay][i]);
          text(60+i*109,132,name);
        }
        break;
      case "test-grids":
      case "pilot":
      case "more-fields":
      case "rollout": {
        const width=state==="pilot"?97:89;
        const count=state==="pilot"?1:3;
        for(let i=0;i<count;i++){
          const x=count===1?116:24+i*101;
          plot(x,61,width,56);
          rice(x+width/2,113,30+(i%2)*7,{delay:i*145});
        }
        text(168,144,state==="test-grids"?"逐块记录后代的表现":state==="pilot"?"桂东的第一小块试种田":state==="more-fields"?"从一处扩大到多处示范":"规模扩大 · 田格数量是示意",true);
        break;
      }
      case "wild-search":
      case "south-winter":
      case "marsh":
      case "culvert":
        dampGround(state==="culvert");
        for(const [index,x] of [144,188,237,281].entries())rice(x,99,27+(index%2)*9,{tone:"#70845c",delay:index*85});
        text(168,140,state==="wild-search"?"转向野生稻群":state==="south-winter"?"冬季在海南继续试验":state==="culvert"?"李必湖和冯克珊 · 寻找野生稻":"沼泽水边 · 场景示意",true);
        break;
      case "three-panicles":case "same-root":
        threePanicles(state==="same-root");
        break;
      case "lift":
        slide(buckets(true),-42,11);
        rice(140,94,32);
        trace("M171 80Q229 69 282 83m-8-6 8 6-8 4",clay);
        text(246,128,"移到试验田");
        break;
      case "telegram":
        dot(65,85,6,leaf);
        dot(270,85,6,water);
        trace("M78 85H252m-6-5 6 5-6 5",water);
        slide(document(147,57,38),-51,0,100);
        leftRight("南红农场","北京");
        break;
      case "wild-confirmed":
        dampGround();
        rice(146,101,38,{seedColor:"#a0aa85"});
        reveal(box(204,63,91,43,paper));
        reveal(text(249,90,"野败"),350);
        text(170,142,"再次检查 · 确认雄性不育",true);
        break;
      case "keep-line":
        roleCards([["不育系","接受外来花粉"],["保持系","让不育系留种"],["第三种待找","后代得能结谷"]]);
        break;
      case "restore-line":
      case "three-lines":
        roleCards([["不育系","作杂交的母本"],["保持系","延续不育系"],["恢复系","使杂交后代结谷"]]);
        text(170,144,state==="three-lines"?"1973年 · 苏州会议报告":"三种材料各有用途",true);
        break;
      case "compare": {
        for(const [i,x] of [82,247].entries()){
          path(`M${x-25} 98h50l-12 12h-26Zm-1 14h52v6h-52Z`,clay,1.6,"#d9c9a2");
          const pile=group();
          seeds(x-21,89,5,pile);
          slide(pile,0,-26,i*250);
        }
        leftRight("常规稻收割称重","杂交稻收割称重");
        break;
      }
      case "later":
      case "return":
        plot(27,67,277,55);
        rice(104,116,45);
        rice(163,116,44,{delay:170});
        rice(231,116,48,{delay:310});
        text(166,145,state==="later"?"不同田块、不同季节还要再试":"安江农校 · 田仍在这里",true);
        break;
    }
  }

  window.tourYuanLongpingStage={cards,draw};
})();
