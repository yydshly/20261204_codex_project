(() => {
  const titles={
    station:"兰考车站 · 等车离乡",
    relief:"县委商量 · 救急，也要恢复生产",
    wind:"风沙 · 故道留下的沙被吹上田",
    pond:"内涝 · 田低，积水排不走",
    salt:"盐碱 · 地表泛白，出苗难",
    "field-team":"120人的调查队 · 干部、老农、技术人员",
    "trace-sand":"遇大风 · 追查风口与流沙",
    "trace-water":"遇大雨 · 记录水从哪来、在哪积住",
    "survey-map":"画图编号 · 沙丘、洼地、堵住的河沟",
    "sand-cut":"张庄 · 魏铎彬说沙下有黏土",
    "clay-cover":"翻泥压沙 · 黏土翻到沙面",
    trees:"覆土后 · 在沙丘上栽树",
    windbreak:"树长起来 · 林木护住沙地",
    "low-field":"赵垛楼 · 暴雨积在低田",
    "cut-ditch":"乡亲开沟 · 接通田边的出水口",
    drain:"水从小沟汇入能排水的河渠",
    downstream:"下游也要疏通 · 水才有去处",
    crop:"1963年秋 · 赵垛楼雨后仍有收成",
    scrape:"秦寨 · 秦家安带乡亲刮开表土",
    "lift-soil":"深翻 · 挖出下面能种的好土",
    "cover-soil":"好土盖上层 · 盐碱土埋下层",
    wheat:"秦寨用翻出的好土试种",
    message:"郑州病房 · 托回县的同事带话",
    "wheat-request":"想看一把秦寨地里的麦穗",
    "flood-news":"张钦礼探病 · 带来排涝的消息",
    hospital:"1964年5月14日 · 病逝于郑州",
    continue:"兰考各村 · 继续压沙、排水",
    women:"张庄 · 姬素花带女队员上工",
    school:"游文超 · 放学参加翻泥压沙",
    harvest:"1965年 · 张庄迎来丰收",
    news:"刘俊生续写治灾 · 新华社记者实地走访",
    burial:"1966年2月 · 从郑州迁葬兰考",
  };
  const waterStates=new Set(["pond","trace-water","low-field","cut-ditch","drain","downstream","flood-news"]);
  const greenStates=new Set(["trees","windbreak","crop","wheat","continue","harvest"]);
  const cards=Object.fromEntries(Object.entries(titles).map(([state,title])=>[
    state,[waterStates.has(state)?"water":greenStates.has(state)?"green":"earth",title,"",""],
  ]));

  function draw({panel,state,svg,move}){
    const ink="#354740", clay="#a67852", sand="#e5c58d", soil="#bf9871", water="#34758a", green="#517252";
    const cream="#fbf8ea", line="#6b634c", border="#a89b77";
    const root=svg(panel,"g",{class:"tour-jiao-illustration","aria-hidden":"true"});
    const group=()=>svg(root,"g",{});
    const rect=(x,y,width,height,fill=cream,stroke=border,parent=root)=>
      svg(parent,"rect",{x,y,width,height,fill,stroke,rx:2});
    const path=(d,stroke=ink,width=1.7,fill="none",parent=root,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    function text(x,y,copy,small=false){
      const node=svg(root,"text",{x,y,"text-anchor":"middle",class:small?"tour-jiao-note":"tour-jiao-label"});
      node.textContent=copy;
      return node;
    }
    function reveal(node,delay=0){
      move(node,[{opacity:0},{opacity:1}],{duration:460,delay,fill:"both"});
    }
    function slide(node,x,y,delay=0){
      move(node,[{transform:`translate(${x}px,${y}px)`,opacity:0},{transform:"translate(0,0)",opacity:1}],
        {duration:700,delay,fill:"both",easing:"ease-out"});
    }
    function flow(d,color=water,duration=1000,delay=0){
      const mark=path(d,color,2.7,"none",root,{pathLength:1});
      move(mark,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration,delay,fill:"both"});
    }
    function wind(x,y,width){
      const g=group();
      for(const [i,dy] of [0,8,17].entries()){
        path(`M${x+i*10} ${y+dy}q${width*.4} -6 ${width} -2m-5-3 5 3-6 4`,clay,1.6,"none",g);
      }
      slide(g,-35,0,160);
    }
    function workers(x,y,colors,tools=false){
      const g=group();
      for(const [i,color] of colors.entries()){
        const at=x+i*23;
        dot(at,y,5,color,g);
        path(`M${at-8} ${y+22}l4-13 8-3 4 16Z`,color,1.2,color,g);
        if(tools)path(`M${at} ${y+12}l15 10 6 0m-6 0 3 6`,ink,1.3,"none",g);
      }
      return g;
    }
    function leaves(x,y,tall){
      const size=tall?1:.65;
      path(`M${x} ${y}v${-43*size}m0 5q-19-8-24 7 11 7 24-3m0-10q17-9 23 4-8 8-23 0m0 32q-3 7-12 11m12-11q4 8 13 11`,green,2,"none");
    }
    function grains(x,y){
      const g=group();
      for(const [i,dy] of [0,-6,-2].entries()){
        const at=x+i*13, top=y+dy;
        path(`M${at} ${top+33}v-31m0 6-5-4m5 9 5-5m-5 10-5-4m5 10 5-5`,"#9c722f",2,"none",g);
      }
      return g;
    }
    function bank(ditched){
      const surface=ditched?"M19 80H73Q100 79 113 103H179L196 114H223L237 102H316":
        "M19 80H73Q100 79 113 103H170L201 81H316";
      path(surface+"V130H19Z",line,1.7,soil);
    }
    function lowField(mode){
      bank(mode==="cut-ditch"||mode==="drain"||mode==="downstream");
      const draining=mode==="drain"||mode==="downstream";
      const pool=path("M93 88H178L167 102H114Z",water,1.3,"#8dbbc2");
      if(draining)move(pool,[{opacity:1},{opacity:.12}],{duration:1200,fill:"both"});
      if(mode==="cut-ditch"){
        slide(workers(246,66,[clay,green],true),10,0);
        flow("M167 101H183L198 114","#997253");
      }else if(draining){
        flow("M132 97H174L198 112H221L239 104H302m-6-4 6 4-6 4");
      }else{
        for(const x of [106,125,144,163])flow(`M${x} 54l-5 17`,water,660);
      }
      text(71,146,"低处的田",true);
      text(249,146,draining?"小沟汇入河渠":mode==="cut-ditch"?"开出水口":"雨水聚在洼地",true);
    }
    function sandField(mode){
      path("M18 104Q49 104 91 81Q126 58 170 75Q224 101 316 101V132H18Z",line,1.7,sand);
      path("M19 117Q115 107 172 117T316 116V132H19Z","none",0,clay);
      if(mode==="wind"||mode==="trace-sand"||mode==="sand-cut")wind(33,58,94);
      if(["clay-cover","trees","windbreak"].includes(mode)){
        const cover=path("M52 102Q93 83 106 79 146 60 181 81T271 101",clay,9);
        reveal(cover,250);
        if(mode!=="clay-cover")for(const [i,x] of [117,156,196].entries())leaves(x,i===1?75:82,mode==="windbreak");
        if(mode==="clay-cover")slide(workers(223,67,[green,clay],true),13,0);
        if(mode==="windbreak")wind(19,68,70);
      }
      text(89,148,mode==="wind"||mode==="trace-sand"?"沙随风移动":"黏土就在沙下",true);
      text(252,148,mode==="trees"||mode==="windbreak"?"种树护土":mode==="clay-cover"?"翻上来封住沙":"上层是松沙",true);
    }
    function soilField(mode){
      rect(27,79,279,50,soil,line);
      path("M29 85H306",mode==="cover-soil"?clay:"#f9f3dc",11);
      if(mode==="salt"){
        for(const x of [49,83,129,161,205,254,288])dot(x,79,2.8,"#fffdf3");
      }else if(mode==="scrape"){
        flow("M85 85H189m-7-4 7 4-7 4","#aa6e4c");
        slide(workers(224,63,[clay,green],true),16,0);
      }else if(mode==="lift-soil"){
        reveal(rect(133,87,45,26,"#95704f",line));
        flow("M164 109Q204 90 225 65m-7 2 7-2-1 7",clay);
      }else{
        path("M38 106H292","#ead5a7",7);
        slide(grains(225,52),0,8,450);
      }
      text(109,147,mode==="cover-soil"?"盐碱土埋回下面":mode==="salt"?"表土泛白":"刮开地表的盐碱土",true);
      text(246,147,mode==="cover-soil"?"好土盖到上面":mode==="lift-soil"?"挖出下面的好土":mode==="salt"?"庄稼出苗难":"继续往下挖",true);
    }
    function paper(x,y,w=50){
      const g=group();
      rect(x,y,w,57,cream,border,g);
      for(const dy of [11,20,29,39]){
        path(`M${x+8} ${y+dy}h${w-17}`,border,1.2,"none",g);
      }
      return g;
    }
    function transition(a,b){
      dot(72,81,7,clay);
      dot(253,81,7,green);
      flow("M85 81H237m-6-5 6 5-6 5",clay);
      text(72,123,a);
      text(253,123,b);
    }
    switch(state){
      case "station":
        rect(187,58,104,32,"#d4dbd2",ink);
        path("M199 63h74v18h-74ZM173 94H306M173 101H306",water,1.8);
        slide(workers(34,69,[clay,ink,green]),-12,0);
        text(62,122,"离乡的人");
        text(246,122,"兰考站");
        break;
      case "relief":
        transition("先调粮救急","再商量恢复生产");
        break;
      case "wind":case "trace-sand":case "sand-cut":case "clay-cover":case "trees":case "windbreak":
        sandField(state);
        break;
      case "pond":case "trace-water":case "low-field":case "cut-ditch":case "drain":case "downstream":
        lowField(state);
        break;
      case "salt":case "scrape":case "lift-soil":case "cover-soil":
        soilField(state);
        break;
      case "field-team":
        slide(workers(65,72,[clay,water,green]),-16,0);
        text(88,124,"下乡查灾");
        text(239,89,"120 人");
        text(239,122,"干部、老农和技术员",true);
        break;
      case "survey-map":
        slide(paper(110,53,113),0,11);
        flow("M130 96q14-31 41-28l14 19 23 2",water,830,280);
        reveal(dot(147,83,4,clay),350);
        reveal(dot(177,96,4,green),500);
        text(166,133,"把风口、沙丘和积水处记进图里");
        break;
      case "crop":case "wheat":case "harvest":
        for(const [index,x] of [92,154,213].entries())slide(grains(x,66),0,15,index*120);
        text(165,125,state==="crop"?"赵垛楼 · 暴雨后的庄稼":state==="wheat"?"秦寨 · 从地里长出的麦穗":"张庄 · 继续治理，田里有收成");
        break;
      case "message":case "flood-news":case "news":
        slide(paper(58,56,state==="news"?74:48),0,12);
        flow("M142 83H213m-6-5 6 5-6 5",clay);
        slide(paper(229,57,41),13,0,320);
        text(84,134,state==="flood-news"?"兰考回报":state==="news"?"刘俊生记下县里的事":"郑州病房");
        text(251,134,state==="flood-news"?"工程起了作用":state==="news"?"1966年通讯":"带话回县里");
        break;
      case "wheat-request":
        slide(grains(151,61),0,13);
        text(165,126,"托人从秦寨带来 · 是否看到未见记载");
        break;
      case "hospital":
        rect(91,58,148,49,cream,border);
        text(165,89,"1964 年 5 月 14 日");
        text(165,132,"郑州");
        break;
      case "continue":
        leaves(65,106,true);
        leaves(105,106,true);
        flow("M208 78h36l12 21h50m-6-4 6 4-6 4");
        text(87,137,"村民继续植树");
        text(250,137,"接着疏沟、排水");
        break;
      case "women":case "school":
        slide(workers(93,71,[clay,green,water,ink,clay],true),-18,0);
        path("M71 105H279",soil,4);
        text(167,135,state==="women"?"姬素花和张庄的女队员":"游文超放学后跟着大人翻泥");
        break;
      case "burial":
        transition("郑州","兰考纪念园一带");
        break;
    }
  }

  window.tourJiaoYulouStage={cards,draw};
})();
