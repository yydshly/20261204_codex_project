(() => {
  "use strict";
  const cards={
    intro:["archive","山东滕县 · 1938年3月17日","三封电报，一个问题","城外的援兵到哪儿了？"],
    cross:["archive","先看徐州 · 两线交会","津浦线走南北","陇海线通东西"],
    gate:["archive","再看滕县 · 徐州以北","由山东沿铁路往南","先过滕县，再到徐州"],
    south:["archive","1月 · 从北往南读","兖州、邹县相继失守","滕县在下一段铁路上"],
    front:["archive","3月14日 · 界河是地名","川军第四十五军","在滕县以北迎战"],
    bypass:["archive","15日傍晚 · 两处同时看","界河正面还在抵抗","日军已绕到城东北"],
    thin:["archive","川军 · 谁在守城","王铭章负责前方指挥","多个师部在城里，主力却在城外"],
    meet:["archive","15日黄昏 · 北门","张宣武带队回到滕县","王铭章把城防交给他"],
    local:["archive","一起守城的人","周同带警察和保安队参加","由张宣武统一指挥"],
    supply:["archive","15日夜 · 从临城开来","粮食和弹药进城","守军连夜搬运"],
    eastGate:["archive","16日清晨 · 方位示意","东门外还有一道寨墙","东北面来的日军先攻东关"],
    breach:["archive","东关 · 方位示意","寨墙出现缺口","严翊营伤亡很重"],
    reinforce:["archive","城内补人 · 方位示意","张宣武从城里调人","接应东关的守军"],
    dusk:["archive","16日入夜 · 方位示意","东关暂时守住了","营长严翊负重伤"],
    sheet:["paper","3月17日 · 纪念馆展板","从上往下读三封电报","王铭章发给孙震"],
    wire1:["paper","第一封 · 报告城墙破损","东南角","城墙已破了几处"],
    wire2:["paper","第二封 · 王铭章致孙震原文"],
    wire3:["paper","第三封 · 再报城中情形","从早晨到中午","城里一直在挨炸"],
    resolve:["paper","第三封 · 电文节录","「决以死拼」","这是他最后的三封电报"],
    advance:["archive","回看16日 · 援军到哪了","第八十五军先头部队","已到官桥一带"],
    gather:["archive","官桥 · 先头与主力","一面掩护主力集结","一面分兵前进"],
    blocked:["archive","城南 · 方向示意","日军还在分兵南下","援军在城东南受阻"],
    held:["archive","到官桥与进城之间","援军未能突破","未与城内守军会合"],
    southGate:["archive","17日下午 · 方位示意","南城墙失守","王铭章仍在城中"],
    westGate:["archive","17日下午 · 方位示意","接着，西门失守","城中十字街口仍在指挥"],
    plan:["archive","西关 · 方位示意","准备去火车站会合","图上标的是原定去处"],
    fallen:["archive","17日 · 城西一带","王铭章途中殉国","随行官兵也有多人牺牲"],
    threeSides:["archive","17日入夜 · 方位示意","东、南、西三面失守","北城墙还有人守"],
    northGate:["archive","17日夜 · 方位示意","一部分守军从北门突围","城里仍有人抵抗"],
    lost:["archive","18日 · 据《滕县志》","抵抗延续到次日上午","滕县全城失守"],
    homes:["memory","城破后 · 东关","日军搜杀居民","有的人家全家遇难"],
    brothers:["memory","据山东台采访 · 南门里","一位家属回忆","两个哥哥都在空袭中遇难"],
    survivor:["memory","据战后文史记述 · 收殓时","天主堂人员发现还有人活着","抬走重伤的副官，藏起来医治"],
    recover:["memory","据战后文史记述 · 几个月后","受伤的副官活了下来","伤愈后回到武汉"],
    porter:["memory","据战后文史记述 · 滕县","民夫先藏护遗体","王文振赶来辨认"],
    welcome:["memory","1938年5月9日 · 武汉","各界代表迎灵","档案专题留下迎灵照片"],
    grave:["memory","四川新都 · 故乡","王文振护送灵柩回川","新都有王铭章墓园"],
    unnamed:["memory","把他送回家的人","记述写下了王文振的名字","也记下了一位没留下姓名的民夫"],
    spring:["paper","三月 · 山东滕县","三封电报","王铭章致孙震"],
    diary:["memory","下一站 · 十月的乌斯浑河","翻开周保中的日记","找回八位女战士的名字"],
  };
  const wire=["sheet","wire1","wire2","wire3","resolve"];
  const walls=["eastGate","breach","reinforce","dusk","southGate","westGate","plan","fallen","threeSides","northGate","lost"];
  const telegram="assets/tour/sources/tengxian-telegrams.webp";
  function draw({panel,state,title,detail,svg,words,move}){
    const g=svg(panel,"g",{"aria-hidden":"true"});
    const pine="#30675b", rust="#a04830",grey="#857e67",blue="#42687c";
    const text=(x,y,value,style="note")=>{words(g,x,y,value,"tour-teng-"+style);return g.lastElementChild;};
    const line=(d,stroke=grey,width=2,opts={})=>svg(g,"path",{d,fill:"none",stroke,"stroke-width":width,"stroke-linecap":"round",...opts});
    const box=(x,y,width,height,fill,stroke=grey)=>svg(g,"rect",{x,y,width,height,rx:2,fill,stroke});
    const dot=(cx,cy,fill,r=4)=>svg(g,"circle",{cx,cy,r,fill,stroke:"#fff6df"});
    function reveal(node,delay=0,duration=440){
      move(node,[{opacity:0},{opacity:1}],{duration,delay,easing:"ease-out"});
    }
    function trace(path){
      path.setAttribute("pathLength",100);
      path.setAttribute("stroke-dasharray","100");
      move(path,[{strokeDashoffset:"100"},{strokeDashoffset:"0"}],{duration:960,easing:"ease-in-out"});
    }
    if(wire.includes(state)){
      const n=Math.min(wire.indexOf(state),3);
      svg(g,"image",{x:21,y:40,width:64,height:93,href:telegram});
      if(n){
        const [y,h]=[[54,18],[73,21],[94,26]][n-1];
        const focus=box(22,y,62,h,"#ffdc7b44","#fbce68");
        focus.dataset.telegram=n;
        line("M86 "+(y+h/2)+"h12",rust);
        reveal(focus);
      }
      const quote=state==="wire2";
      text(105,68,title,quote?"quote":"title");
      reveal(text(105,94,detail,quote?"quote":"note"),140);
      text(105,120,"点「看电报」可放大合页","legend");
      return;
    }
    if(walls.includes(state)){
      const i=walls.indexOf(state);
      const stroke=(d,away=false)=>line(d,away?rust:pine,4.5);
      box(37,63,55,52,"#f3e7ca","none");
      stroke("M37 63H92",i===10);
      stroke("M37 64V114",i>=5);
      stroke("M37 115H92",i>=4);
      stroke("M92 63V115",i>=8);
      if(i<4){
        line("M94 71H120V82M120 95V107H94",grey,2.5);
        if(!i)line("M120 82V95",grey,2.5);else reveal(line("M117 86l6 6m0-6-6 6",rust));
        if(i===2)trace(line("M48 88H109l-6-4m6 4-6 4",pine));
        text(85,127,"东关","legend");
      }else{
        text(5,96,"西关","legend");
        if(i===6||i===7)dot(17,78,blue);
        if(i===9){trace(line("M64 83V47l-5 6m5-6 5 6",pine,2.5));text(75,53,"北门","legend");}
      }
      if(i!==9)text(55,56,"北","legend");
      if(i===4||i===5||i===6)dot(64,89,pine);
      if(i===7)dot(38,81,rust,5);
      text(134,64,title,"title");reveal(text(134,90,detail),130);
      text(134,119,i<4?"绿为城墙，灰为寨墙":"绿为仍守，赭为失守","legend");
      return;
    }
    if(state==="front"||state==="bypass"){
      line("M28 48L55 120",grey,3);
      dot(29,50,rust);dot(42,85,pine);dot(55,119,pine);
      text(42,53,"邹县","legend");text(9,89,"界河","legend");text(67,124,"滕县","legend");
      trace(line("M32 58L40 77l-6-4m6 4 2-7",rust,2.5));
      if(state==="bypass"){
        trace(line("M39 60Q99 64 81 91l-1-7m1 7 7-2",rust,2.5));
        dot(79,97,rust);text(86,102,"龙阳店","legend");
      }
      text(140,69,title,"title");reveal(text(140,97,detail));
      return;
    }
    if(["cross","gate","south"].includes(state)){
      line("M40 47L67 116",grey,4);
      line("M40 47L67 116","#f7edcf",1.8,{"stroke-dasharray":"4 3"});
      line("M17 119L115 115",blue,2.5);
      dot(43,55,state==="cross"?grey:rust);
      dot(55,86,pine);dot(67,116,blue);
      text(55,56,"邹县","legend");text(67,90,"滕县","legend");text(79,111,"徐州","legend");
      text(140,69,title,"title");reveal(text(140,97,detail));
      return;
    }
    if(["advance","gather","blocked","held"].includes(state)){
      const blocked=state==="blocked"||state==="held";
      line("M28 52L67 117",grey,2,{"stroke-dasharray":"4 4"});
      dot(28,52,rust,5);dot(67,117,pine,5);
      text(42,56,"滕县","legend");text(79,121,"官桥","legend");
      if(state!=="advance")trace(line("M72 110L62 90l-2 7m2-7 7 3",pine,3));
      if(blocked){
        trace(line("M95 53L83 76l-1-7m1 7 6-3",rust,3));
        line("M47 86L91 81",rust,3,{"data-block":"no-contact"});
      }
      text(138,69,title,"title");reveal(text(138,95,detail));
      text(138,121,"仅示方向，交战点未定","legend");
      return;
    }
    if(["intro","spring"].includes(state)){
      for(let i=0;i<3;i++){
        const paper=svg(g,"g",{transform:"translate("+(17+17*i)+" "+(73-11*i)+")"});
        svg(paper,"rect",{width:48,height:46,fill:"#f5e8cf",stroke:grey,rx:1});
        svg(paper,"path",{d:"M5 9h28m-28 9h38m-38 8h38m-38 8h19",fill:"none",stroke:grey});
        reveal(paper,i*175);
      }
    }else if(state==="supply"){
      line("M14 108H116",pine,3);
      const train=svg(g,"g",{fill:pine});
      svg(train,"path",{d:"M9 99V78h34v21ZM48 99V70h24v11h17V68h7v13h7v18Z"});
      for(const cx of [17,35,57,73,96])svg(train,"circle",{cx,cy:102,r:4});
      move(train,[{translate:"-9px 0"},{translate:"10px 0"}],{duration:1420,easing:"ease-out"});
    }else{
      const label={
        thin:"城内",meet:"北门",local:"同守",homes:"东关",brothers:"南门里",survivor:"救人",
        recover:"伤愈",porter:"民夫",welcome:"迎灵",grave:"归葬",unnamed:"未具名",diary:"日记",
      }[state];
      box(19,61,86,45,"#f3e8d1",pine);
      line("M26 56h72M26 111h72",pine,1);
      text(label.length>2?33:43,91,label,"seal");
    }
    text(120,73,title,"title");reveal(text(120,101,detail),150);
  }
  window.tourTengxianStage={cards,draw};
})();
