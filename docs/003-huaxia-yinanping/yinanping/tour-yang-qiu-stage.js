(() => {
  const cards={
    cemetery:["paper","上一回 · 沈阳抗美援朝烈士陵园","由英名墙回到战场","两人安葬在这座陵园"],
    "two-dates":["paper","同一半岛 · 两个时间、两处地点","",""],
    lake:["paper","1950年11月 · 朝鲜半岛北部","长津湖","镜头向南端的下碣隅里移"],
    corridor:["paper","下碣隅里东南 · 相对方位","",""],
    "third-platoon":["paper","1950年11月29日 · 小高岭","杨根思带三排守在这里","美军由这片山地向南撤"],
    cold:["paper","王贯一回忆 · 入朝行军","天气冷，给战友分担负重","行军细线未详"],
    care:["paper","郭福林回忆 · 行军与宿营","杨根思替战士包脚","先看各排有没有人冻伤"],
    reinforcement:["paper","小高岭 · 据王贯一回忆","营长带人上山增援","通信员把消息送来"],
    withdraw:["paper","据王贯一与杨德盛回忆","",""],
    stayed:["paper","1950年11月29日 · 小高岭","最后留下的是杨根思","撤出的战友位置未详"],
    "yang-loss":["paper","小高岭 · 1950年11月29日","杨根思在阵地上牺牲","以远处火光示意"],
    desheng:["paper","同连战友 · 杨德盛","从远处看见火光","他后来把所见讲出来"],
    taixing:["paper","今日纪念地 · 江苏泰兴","杨德盛回陵园祭扫","他一次次回来讲起老连长"],
    "given-name":["paper","杨德盛家人口述","儿子取名「杨根宝」","用名字记住老连长"],
    company:["paper","战后 · 连队沿用姓名","杨根思连","部队继续讲老连长的故事"],
    central:["paper","1952年 · 平康前线","391高地在金化以西","战区约位 · 上甘岭战役前"],
    hidden:["paper","1952年10月11日夜","连队在高地前潜伏","位置关系为示意"],
    "three-men":["paper","1952年10月 · 同在潜伏区","",""],
    daylight:["paper","1952年10月12日 · 天亮后","",""],
    "grass-fire":["paper","1952年10月12日白天","草火烧到军衣","地图只标潜伏区域"],
    "qiu-loss":["paper","391高地前 · 据李元兴回忆","邱少云留在原处","直到牺牲"],
    accounts:["paper","李元兴、马遂群等人的回忆","位置细节说法有出入","水沟、水坑及距离未画实线"],
    evening:["paper","1952年10月12日 · 傍晚","战友起身，攻上高地","记录的是当晚的进展"],
    article:["paper","战地记者郑大藩 · 询问目击者","《人民日报》刊出报道","据九连战友采访写成"],
    schoolbook:["paper","李元兴 · 战友回忆","《我的战友邱少云》","后来收入语文课本"],
    oral:["paper","马遂群口述 · 石耘整理","把亲眼所见讲出来","观察位置见口述"],
    tongliang:["paper","今日纪念地 · 重庆铜梁","邱少云烈士纪念馆","以铜梁城区作方位参照"],
    cloth:["paper","北京 · 中国国家博物馆","棉军衣残片","图示为轮廓，实物见馆藏"],
    next:["paper","下一篇 · 北京旧城","梁思成与陈占祥","1950年前后的北京规划"],
  };
  function draw({panel,state,title,detail,svg,move}){
    const ink="#28463a", tea="#e7d4a7", white="#fff7e5", blue="#4d7485",
      stone="#718373", rust="#a65b3b", line="#94784e";
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const shape=(target,d,stroke=ink,fill="none",width=1.6)=>svg(target,"path",{
      d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",
    });
    const path=(d,stroke,fill,w)=>shape(g,d,stroke,fill,w);
    const rect=(target,x,y,width,height,fill=white,stroke=line,rx=2)=>svg(target,"rect",{x,y,width,height,fill,stroke,rx});
    const circle=(target,cx,cy,r,fill=stone)=>svg(target,"circle",{cx,cy,r,fill});
    const label=(x,y,value,kind="detail")=>{
      const node=svg(g,"text",{x,y,class:"tour-yq-"+kind});
      node.textContent=value;
      return node;
    };
    const fade=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{delay,duration:480,fill:"both"});
    const slide=(node,x,y,delay=0)=>move(node,[{transform:`translate(${x}px,${y}px)`,opacity:0},{transform:"translate(0,0)",opacity:1}],
      {delay,duration:740,easing:"ease-out",fill:"both"});
    const drawLine=(node,distance)=>move(node,[{strokeDasharray:`0 ${distance}`},{strokeDasharray:`${distance} 0`}],
      {duration:900,fill:"both"});
    function figure(x,y,color){
      const mark=svg(g,"g",{});
      circle(mark,x,y-13,5.2,ink);
      shape(mark,`M${x-9} ${y+9}q-1-13 5-16h8q6 3 5 16Z`,ink,color);
      return mark;
    }
    function landscape(water,night=false){
      rect(g,18,48,107,80,night?"#627683":white,line,4);
      path("M20 99l23-28 12 10 23-24 44 42",night?"#e2d2a9":line);
      if(water){
        for(const y of [98,107,116])path(`M26 ${y}q10-4 20 0t20 0t20 0t20 0`,blue);
      }else{
        for(const [x,y] of [[32,111],[63,113],[92,109],[107,119]])path(`M${x} ${y}l-4-11m4 11 5-14`,stone);
      }
    }
    function sheet(x,y,w=66,h=76,dark=false){
      const page=svg(g,"g",{});
      if(dark)rect(page,x-5,y-2,w+7,h+6,stone,ink);
      rect(page,x,y,w,h,white,line);
      for(let i=0;i<5;i++)shape(page,`M${x+8} ${y+13+i*10}h${w-16-i%2*10}`,line,"none",1);
      return page;
    }
    if(state==="two-dates"){
      const dates=[["1950.11.29","长津湖南端","小高岭"],["1952.10.12","平康前线","391高地"]];
      dates.forEach(([when,area,name],i)=>{
        const x=19+157*i;
        fade(rect(g,x,51,143,87,i?white:tea,line),i*180);
        label(x+12,73,when,"date");
        label(x+12,97,area);
        label(x+12,120,name,"title");
      });
      return;
    }
    if(state==="corridor"){
      landscape(true);
      path("M79 101v18m-7-6 7 6 7-6",rust);
      label(139,65,"北 · 长津湖及下碣隅里","title");
      label(139,88,"东南 · 小高岭一带");
      label(139,115,"↓ 南 · 山间通路");
      return;
    }
    if(state==="withdraw"){
      rect(g,20,54,144,85,white,line); rect(g,180,54,139,85,tea,line);
      label(34,76,"撤出阵地","title"); label(194,76,"留在小高岭","title");
      const aid=figure(109,111,stone);
      slide(aid,21,0,140); drawLine(path("M94 106H52m8-7-8 7 8 7",blue,"none",2),60);
      fade(figure(264,111,rust),300);
      label(34,132,"通信员带伤员等"); label(194,132,"杨根思");
      return;
    }
    if(state==="three-men"){
      for(const [i,name] of ["邱少云","李元兴","李士虎"].entries()){
        const x=57+112*i;
        fade(figure(x,83,i===0?rust:stone),i*210);
        label(x,113,name,"center");
      }
      label(170,144,"同连战士 · 人物站位为示意","cite");
      return;
    }
    if(state==="daylight"){
      for(const [i,[when,title]] of [["10月11日夜","进入潜伏区"],["12日白天","仍在原处等候"],["12日傍晚","部队起身"]].entries()){
        const x=17+i*104;
        rect(g,x,57,99,77,i===1?white:tea,line);
        const mark=circle(g,x+79,74,7,i===0?blue:rust);
        fade(mark,i*210);
        label(x+9,82,when,"date");
        label(x+9,110,title,"detail");
      }
      return;
    }
    switch(state){
      case "cemetery": case "taixing": case "tongliang":
        rect(g,32,112,83,13,tea,line);
        rect(g,56,56,34,55,stone,line);
        path("M63 73h18m-18 8h18m-18 8h18",white,"none",1.15);
        break;
      case "lake": case "central":
        landscape(state==="lake");
        break;
      case "cold": case "care":
        for(const [i,x] of [25,60,96].entries()){
          fade(figure(x+9,95,i===1?rust:stone),i*170);
          path(`M${x} 112h15m-17 5h12`,blue,"none",1.3);
        }
        break;
      case "third-platoon": case "reinforcement":
        landscape(false);
        for(const [i,x] of [36,59,84].entries()){
          slide(circle(g,x,112-i*9,5.4,i===2?rust:stone),-14,15,i*150);
        }
        break;
      case "stayed":
        landscape(false);
        fade(figure(87,103,rust),130);
        break;
      case "yang-loss": case "desheng":
        rect(g,18,51,112,78,"#465f6b",line,4);
        path("M20 109l25-32 18 16 20-22 45 42",tea,"none",1.2);
        fade(circle(g,86,85,6.6,"#d3a46a"),320);
        break;
      case "given-name":
        rect(g,30,54,83,76,tea,line,3);
        label(71,87,"杨根宝","center");
        path("M53 102h36",rust);
        break;
      case "hidden": case "qiu-loss": case "grass-fire": case "evening":
        landscape(false,state==="hidden"||state==="evening");
        if(state==="grass-fire")fade(path("M36 113q10-10 27-5t29-9",rust,"none",2.4),210);
        else if(state==="qiu-loss")fade(circle(g,87,107,4.5,rust),210);
        else if(state==="evening")drawLine(path("M40 115q20-26 52-37m-8-3 8 3-4 7",tea,"none",2),117);
        break;
      case "accounts":
        slide(sheet(21,63,43,62),-9,0);
        slide(sheet(73,56,44,62),8,0,175);
        break;
      case "cloth":
        enterCloth();
        break;
      default:
        slide(sheet(38,49,72,81,state==="schoolbook"),-14,0);
    }
    label(140,76,title,"title");
    label(140,104,detail);
    function enterCloth(){
      const swatch=path("M40 72l12-7 13 5 15-8 15 12-2 14 7 13-12 12-17-6-16 7-8-9-14 2 8-19Z",line,tea);
      fade(swatch);
      path("M55 79q14 5 27-2m-30 11q16 7 29 2m-30 10q9-4 19 0",line,"none",1);
    }
  }
  window.tourYangQiuStage={cards,draw};
})();
