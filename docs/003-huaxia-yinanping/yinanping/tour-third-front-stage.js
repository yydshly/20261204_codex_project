(() => {
  const entries={
    valley:["land","川滇交界 · 金沙江穿过山谷"],
    coast:["land","沿海工业集中 · 战时供应受到威胁"],
    inland:["land","在中西部内陆布置工业与交通"],
    ore:["land","攀西山里的铁矿"],
    water:["land","金沙江 · 钢厂的生产用水"],
    slope:["land","弄弄坪 · 三面山，一面江"],
    blocked:["land","铁路未通 · 先解决进山运输"],
    workers:["work","鞍钢分批调人 · 并负责培训"],
    arrival:["work","赵忠玉从鞍钢来 · 坐卡车进山"],
    supply:["work","成昆铁路未通 · 物资先靠公路"],
    north:["work","北线 · 成都向南"],
    both:["work","南北两线 · 汇到攀枝花"],
    utilities:["work","先通路、通水、通电"],
    shed:["home","先搭席棚 · 暂作工棚和住处"],
    bunks:["home","黄凌云回忆 · 十几个女工挤一条通铺"],
    washing:["home","还没澡堂 · 到金沙江洗澡"],
    housing:["home","搬进干打垒 · 夯土作墙"],
    plans:["work","蒋明麟 · 翻译图纸、设计并驻场"],
    cement:["work","先建水泥厂 · 给工程供建材"],
    cut:["land","顺着山势 · 把坡地开成台地"],
    build:["land","顺着台地 · 厂房依山布置示意"],
    linked:["work","矿山、焦化、运输、供电合到一处"],
    iron:["work","1970年6月29日 · 一号高炉首次出铁"],
    july:["work","1970年7月1日 · 庆祝攀钢出铁"],
    rail:["work","1970年7月 · 成昆铁路通车"],
    steel:["work","1971年 · 第一炉钢"],
    rolling:["work","1974年 · 轧钢热试车"],
    family:["home","三代人住一间 · 厨房、厕所共用"],
    apartments:["home","1980年代中期 · 林维辅一家搬进楼房"],
    museum:["home","馆藏示意 · 勘探岩心与夯土工具"],
    memory:["home","当年先安顿下来的，是一张铺"],
  };
  const cards=Object.fromEntries(Object.entries(entries).map(([key,[kind,title]])=>[key,[kind,title,"",""]]));

  function draw({panel,state,svg,move}){
    const ink="#384e47", clay="#93674c", paper="#f5ecd7", soil="#c2a582";
    const water="#4c7e8c", moss="#768768", metal="#879597", rust="#9d5239", hot="#c86e32";
    const root=svg(panel,"g",{class:"tour-third-front-illustration","aria-hidden":"true"});
    const group=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const path=(d,stroke=ink,fill="none",parent=root,width=1.8,attrs={})=>
      svg(parent,"path",{d,fill,stroke,"stroke-width":width,"stroke-linejoin":"round","stroke-linecap":"round",...attrs});
    const box=(x,y,width,height,fill=paper,stroke=clay,parent=root)=>
      svg(parent,"rect",{x,y,width,height,fill,stroke,rx:2});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    function label(x,y,value,parent=root){
      const el=svg(parent,"text",{x,y,class:"tour-third-stage-label","text-anchor":"middle"});
      el.textContent=value;
    }
    function enter(node,delay=0,y=12){
      move(node,[{opacity:0,transform:`translateY(${y}px)`},{opacity:1,transform:"translateY(0)"}],
        {duration:530,delay,fill:"both",easing:"ease-out"});
    }
    function trace(d,color=water,delay=0){
      const el=path(d,color,"none",root,2.5,{pathLength:1});
      move(el,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1100,delay,fill:"both"});
    }
    function person(x,y,color=ink,parent=root){
      dot(x,y,3.7,color,parent);
      path(`M${x-5} ${y+4}h10l2 10h-14Zm2 10-1 8m6-8 1 8`,color,color,parent,1.6);
    }
    function truck(x,y,distance,delay=0){
      const holder=group(root,{transform:`translate(${x} ${y})`});
      const cart=group(holder);
      const left=distance<0;
      path(left?"M41 15V3H16v4H6l-5 7v8h40Z":"M1 22V3h24v4h11l5 7v8Z",ink,moss,cart);
      box(left?5:28,9,7,6,paper,ink,cart);
      dot(10,22,4,ink,cart);
      dot(32,22,4,ink,cart);
      move(cart,[{transform:`translateX(${-distance}px)`,opacity:.2},{transform:"translateX(0)",opacity:1}],
        {duration:1760,delay,fill:"both",easing:"ease-out"});
    }
    function hills(stepped=false){
      path("M14 113 14 96 56 57 88 69 120 51 157 73 186 63 226 87 261 61 327 94v24Z",moss,"#dde3cb");
      path(stepped?"M14 119v-17h64V88h65V74h84v14h48v16h52v15Z":"M14 119V82l49-25 36 12 27 26 38 14 29-6 23-30 42-25 69 34v37Z",clay,soil,root,1.3);
      trace("M17 121q59 13 110 3t110 2 90-4",water);
    }
    function shed(x,y,wall=soil){
      const g=group();
      box(x,y+22,70,41,wall,clay,g);
      path(`M${x-5} ${y+23}l40-18 40 18Z`,clay,"#9d8a60",g);
      box(x+29,y+37,13,26,"#c7a279",clay,g);
      return g;
    }
    function bunk(y,parent=root){
      box(50,y,235,27,"#b69472",clay,parent);
      for(let x=62;x<=250;x+=37){
        box(x,y+3,25,20,"#ede2c7","#a98d66",parent);
        box(x+2,y+5,8,8,"#d5bc91","#aa916d",parent);
      }
    }
    function factory(x,y,color=metal,parent=root){
      const g=group(parent,{transform:`translate(${x} ${y})`});
      path("M0 31V14l15-6v6l15-6v6l15-6v23Z",ink,color,g);
      box(31,0,7,12,color,ink,g);
      for(let i=0;i<3;i++)box(7+i*12,20,5,6,paper,ink,g);
      return g;
    }
    function furnace(){
      const g=group();
      path("M85 119h85v-13h-16l-7-18 9-16-8-19h-41l-8 19 9 16-8 18H85Z",ink,metal,g);
      path("M124 52V43h63v28h-26M171 119h67",ink,"none",g,3);
      dot(132,104,4,hot,g);
      return g;
    }
    function pour(x,y){
      trace(`M${x} ${y}q6 18 31 18h36`,hot,180);
      box(x+25,y+20,51,10,"#c19a6c",rust);
    }
    if(state==="coast"||state==="inland"){
      box(30,51,116,61,state==="coast"?"#ddc6aa":paper);
      box(194,51,116,61,state==="inland"?"#dde4cd":paper,moss);
      enter(factory(65,54));
      enter(factory(230,54,moss),270);
      label(88,135,"沿海工业");
      label(251,135,"中西部内陆");
      if(state==="inland")trace("M151 83h33l-7-6m7 6-7 6",rust);
      return;
    }
    if(["valley","ore","water","slope","blocked","cut","build"].includes(state)){
      hills(state==="cut"||state==="build");
      if(state==="ore"){
        for(const [x,y] of [[61,71],[82,77],[101,82]]){
          enter(path(`M${x} ${y}l9-9 12 3 3 10-12 5Z`,ink,metal),x*3);
        }
      }
      if(state==="water"){
        trace("M223 125h39l11-28h33",water,220);
        label(269,90,"生产用水");
      }
      if(state==="slope"||state==="blocked"){
        box(132,96,43,13,"#e0c4a3",rust);
        if(state==="slope")label(154,89,"弄弄坪");
        else path("M169 104h96m-36-7 10 14m-10 0 10-14",clay,"none",root,2,{"stroke-dasharray":"4 3"});
      }
      if(state==="cut"){
        trace("M79 87h65v-14h84",rust,200);
        label(201,66,"分层开平台");
      }
      if(state==="build"){
        enter(factory(163,43),240);
        enter(factory(90,57,moss),590);
        enter(factory(231,69,rust),930);
      }
      if(state==="valley")label(172,151,"金沙江");
      return;
    }
    if(["arrival","supply","north","both","rail"].includes(state)){
      path("M17 112q46-33 108-10t117-7 82-13",moss,"none",root,1,{"stroke-dasharray":"4 3"});
      if(state==="north"||state==="both"){
        label(62,67,"成都");
        trace("M38 109Q98 109 172 109",clay);
        truck(108,82,58);
        label(174,147,"攀枝花");
      }
      if(state==="both"){
        label(281,67,"昆明");
        trace("M305 109Q245 109 172 109",water,250);
        truck(211,82,-55,320);
      }
      if(state==="arrival"||state==="supply"){
        truck(156,81,101);
        if(state==="arrival")person(217,79,clay);
        if(state==="supply"){
          box(236,83,21,22,soil);
          box(259,83,21,22,soil);
          box(248,61,19,21,soil);
        }
      }
      if(state==="rail"){
        path("M40 114h262m-262 9h262",ink,"none",root,2.8);
        for(let x=45;x<300;x+=11)path(`M${x} 111v16`,clay);
        const train=group();
        box(96,84,155,21,metal,ink,train);
        box(203,66,29,17,moss,ink,train);
        for(let x=114;x<=234;x+=24)dot(x,105,5,ink,train);
        move(train,[{transform:"translateX(-100px)",opacity:.2},{transform:"translateX(0)",opacity:1}],
          {duration:1750,fill:"both",easing:"ease-out"});
        label(164,148,"成都 · 攀枝花 · 昆明");
      }
      return;
    }
    if(["shed","washing","housing"].includes(state)){
      if(state==="washing"){
        path("M17 108Q80 91 139 106t102-1 86-4v29H17Z",water,"#ccdce0");
        person(123,81,clay);
        person(198,84,moss);
        trace("M42 115q38-12 66-2t59 1 57 0 69-1");
        label(262,148,"金沙江");
      }else{
        enter(shed(77,59,state==="housing"?"#c9aa7d":paper));
        enter(shed(183,66,state==="housing"?"#c9aa7d":paper),240);
        if(state==="housing"){
          for(const y of [98,105,112])path(`M80 ${y}h23m21 0h18m45 0h20m26 0h18`,clay);
          label(167,148,"夯土墙");
        }else label(165,148,"席棚");
      }
      return;
    }
    if(state==="bunks"||state==="memory"){
      const mat=group();
      bunk(81,mat);
      if(state==="bunks"){
        enter(mat);
        person(70,115,rust);
        person(265,115,moss);
      }else{
        box(44,116,244,12,soil);
        label(173,148,"通铺");
      }
      return;
    }
    if(state==="family"||state==="apartments"){
      enter(shed(67,67),140);
      if(state==="family"){
        for(const [x,y] of [[176,101],[198,101],[220,106]])person(x,y,clay);
        label(221,146,"三代住一间");
      }else{
        const g=group();
        box(164,50,96,81,"#ddd3bd",clay,g);
        for(let y=58;y<119;y+=19)for(let x=174;x<245;x+=23)box(x,y,11,10,paper,ink,g);
        enter(g,290);
        trace("M113 139h40",rust);
      }
      return;
    }
    if(state==="workers"||state==="utilities"||state==="linked"){
      const columns=state==="workers"?["鞍钢","调配人员","帮助培训"]:
        state==="utilities"?["修路","通水","供电"]:["矿山和焦化","运输及供电","高炉投产"];
      for(const [i,value] of columns.entries()){
        const g=group();
        box(19+i*106,67,91,54,i===2?"#dddfc8":paper,i===2?moss:clay,g);
        label(64+i*106,98,value,g);
        enter(g,290*i);
      }
      return;
    }
    if(state==="plans"||state==="cement"){
      box(43,51,109,77,"#e1e6d9",moss);
      trace("M55 114V67h77v47H55m10-34h40v20H65Zm46 0h12m-12 9h12m-12 10h12",ink);
      if(state==="plans"){
        label(96,148,"设备图纸");
        for(const x of [195,210])person(x,78,ink);
        label(230,148,"设计与驻场");
      }else{
        enter(factory(207,76,clay),320);
        label(228,148,"渡口水泥厂");
      }
      return;
    }
    if(state==="iron"||state==="steel"||state==="july"||state==="rolling"){
      if(state==="iron"){
        enter(furnace());
        pour(133,101);
        label(246,144,"铁水");
      }else if(state==="steel"){
        path("M90 75h65l-12 41h-39Z",ink,metal);
        pour(146,86);
        label(240,140,"炼钢");
      }else if(state==="rolling"){
        box(89,93,169,13,soil,clay);
        for(const x of [117,160,204]){
          dot(x,84,13,metal);
          dot(x,116,8,metal);
        }
        trace("M39 100h248",rust,220);
        label(174,148,"钢坯逐道轧过");
      }else{
        box(68,57,203,69,"#e4d1af",clay);
        label(169,85,"第一炉铁水 · 6月29日");
        label(169,112,"出铁庆祝 · 7月1日");
      }
      return;
    }
    if(state==="museum"){
      box(36,56,267,76,"#e9dfca");
      for(const x of [60,75,93,110,134,151,165]){
        box(x,68,9,42,metal,ink);
      }
      path("M225 62v34m-15 4h29v15h-29Z",clay,soil);
      label(119,149,"勘探岩心");
      label(222,149,"夯土工具");
    }
  }

  window.tourThirdFrontStage={cards,draw};
})();
