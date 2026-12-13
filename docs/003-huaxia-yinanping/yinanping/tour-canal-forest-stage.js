(() => {
  const waterCards={
    "lin-county":"第一段 · 河南林县",
    shortage:"1959年 · 几条河断流",
    "carry-water":"旱年 · 人得到远处挑水",
    "water-source":"向西找水 · 山西浊漳河",
    agreement:"1960年初 · 晋豫两省协调引水",
    intake:"渠首 · 河水从哪里进渠",
    grade:"自流引水 · 纵剖面示意",
    workers:"各公社分段上工",
    villagers:"平顺沿线 · 村里出地、安置工人",
    "build-ledge":"在陡坡上给渠道开出落脚处",
    aqueduct:"遇深沟 · 把渠槽架在沟上",
    loss:"1960年3月 · 王家庄隧洞塌方",
    "young-builders":"任村一带 · 开凿青年洞",
    "test-water":"1964年底 · 总干渠试放水",
    "open-water":"1965年4月5日 · 分水岭通水典礼",
    "three-branches":"渠水分三路 · 渠系示意",
    "field-water":"引水到田 · 干渠到支渠、斗渠",
    "finish-canal":"1969年 · 支渠与斗渠配套",
    "canal-office":"1965年 · 分水岭成立管理所",
    "canal-care":"通水以后 · 沿渠巡检",
    measure:"合涧管理所 · 现场读数",
    gate:"春灌 · 调闸把水送往下游",
  };
  const forestCards={
    upland:"第二段 · 1962年的塞罕坝",
    "forest-team":"机械林场 · 各地年轻人上坝",
    "outside-seedlings":"头两年 · 苗从外地运来",
    "dry-roots":"调运路上 · 苗根容易失水",
    "cold-wind":"栽下以后 · 高地风大天冷",
    "1962-rate":"1962年 · 第一批苗入秋调查",
    "1963-rate":"1963年 · 第二批苗入秋调查",
    "local-nursery":"调整第一步 · 在坝上育苗",
    basin:"1964年 · 马蹄坑试验地示意",
    planting:"在缓地改进机械植苗",
    "trial-rate":"1964年秋 · 马蹄坑试验林",
    "better-roots":"苗圃育出根多、长得敦实的苗",
    "six-students":"承德二中 · 六个女生写信上坝",
    seedbed:"千层板苗床 · 播种后匀盖土",
    "roll-bed":"滚桶和刮板 · 练盖土和压土",
    "lift-seedlings":"入秋选苗 · 让苗根保持湿润",
    "stay-on":"陈彦娴 · 留在林场",
    "forest-care":"苗长成林 · 补植、巡视、防火",
    lookout:"月亮山望海楼 · 看远处火情",
    "lookout-log":"刘军、王娟 · 记录并报告",
    "two-legacies":"后来的人 · 一边管渠，一边护林",
    beijing:"下一篇 · 北京，1961年",
  };
  const cards=Object.fromEntries([
    ...Object.entries(waterCards).map(([state,title])=>[state,["canal",title,"",""]]),
    ...Object.entries(forestCards).map(([state,title])=>[state,["forest",title,"",""]]),
  ]);

  function draw({panel,state,svg,move}){
    const ink="#344840", water="#276c85", foam="#81b9bf", clay="#946447", forest="#42664d", paper="#f7efdc";
    const root=svg(panel,"g",{class:"tour-canal-forest-illustration","aria-hidden":"true"});
    const group=(attrs={})=>svg(root,"g",attrs);
    const path=(d,stroke=ink,width=1.8,fill="none",parent=root,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    const rect=(x,y,width,height,fill=paper,stroke="#cbba91",parent=root)=>
      svg(parent,"rect",{x,y,width,height,fill,stroke,rx:3});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const text=(x,y,value,kind="line")=>{
      const node=svg(root,"text",{x,y,class:"tour-cf-"+kind});
      node.textContent=value;
      return node;
    };
    const reveal=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{duration:420,delay,fill:"both"});
    const slide=(node,x,y,duration=750,delay=0)=>move(node,[
      {transform:"translate("+x+"px,"+y+"px)",opacity:0},
      {transform:"translate(0,0)",opacity:1},
    ],{duration,delay,fill:"both",easing:"ease-out"});
    function trace(d,length,{tone=water,delay=0,width=3,parent=root}={}){
      const flow=path(d,tone,width,"none",parent,{"data-flow":tone===water?"water":"direction"});
      move(flow,[{strokeDasharray:"0 "+length},{strokeDasharray:length+" 0"}],
        {duration:1100,delay,fill:"both"});
      return flow;
    }
    function twoLines(head,line,x=155){
      text(x,82,head,"head");
      text(x,112,line);
    }
    function nodes(first,second,tone=clay){
      rect(20,53,132,72);
      reveal(rect(187,53,132,72,tone===water?"#ddeae6":"#e4e9d2",tone),270);
      for(const [i,copy] of first.entries())text(86,79+i*24,copy,"center");
      for(const [i,copy] of second.entries())reveal(text(253,79+i*24,copy,"center"),310+i*95);
      trace("M157 88h24m-6-4 6 4-6 4",40,{tone,width:1.8});
    }
    function mountain(x,y,w,offset=0){
      path("M"+x+" "+(y+41)+"l"+w*.26+" -29 "+w*.21+" -11 "+w*.21+" 8 "+w*.32+" 32Z",
        offset?forest:"#867057",1.4,offset?"#ccd7bd":"#d8c7a3");
    }
    function fir(x,y,h,parent=root,color=forest){
      path("M"+x+" "+y+"v-"+h+"m0 2l-"+h*.23+" "+h*.28+"h"+h*.15+"l-"+h*.19+" "+h*.25+
        "h"+h*.18+"l-"+h*.24+" "+h*.27+"h"+h*.65+"l-"+h*.24+" -"+h*.27+"h"+h*.18+
        "l-"+h*.19+" -"+h*.25+"h"+h*.15+"Z",color,1.25,"#b7cbae",parent);
    }
    function roots(x,y,wide,parent=root,healthy=true){
      const color=healthy?forest:"#8c765d";
      path("M"+x+" "+(y-31)+"V"+(y+25)+"m0-8q-"+wide*.4+" 4-"+wide*.52+" 13m"+wide*.52+"-12q"+wide*.28+" 4 "+wide*.45+" 12",
        "#775a43",1.7,"none",parent);
      path("M"+x+" "+(y-14)+"q-15-15-20-7 2 9 20 7m0-7q13-13 19-7-3 10-19 7",
        color,1.9,healthy?"#8da87c":"#c7b993",parent);
      if(wide>33)path("M"+x+" "+(y+6)+"q-18 2-32 13m32-12q16 0 30 9m-31 1l-15 16m17-16 18 15","#775a43",1.45,"none",parent);
    }
    function ditch(covered){
      mountain(22,49,280);
      path("M22 115H118Q158 123 206 115H320","#aa9474",2);
      if(covered){
        path("M57 105H291","#705b43",14);
        for(const x of [119,150,181,212,243]){
          path("M"+x+" 106v30",clay,2.7);
        }
        path("M60 103H291","#d7c096",6);
        text(173,147,"沟在下，渠槽在上","center");
      }else{
        const rock=group();
        path("M120 64l24-6 7 19-18 14-17-11Z",clay,1.5,"#bd9a74",rock);
        move(rock,[{transform:"translate(0,0)"},{transform:"translate(15px,24px)",opacity:.2}],{duration:850,fill:"both"});
        trace("M39 104H299",274,{tone:clay,delay:430});
        text(168,146,"削出能垒渠的山腰","center");
      }
    }
    function branch(level){
      const branches=[
        ["M108 89Q163 89 211 59H308","一干"],
        ["M108 89H308","二干"],
        ["M108 89Q170 90 205 119H308","三干"],
      ];
      rect(25,69,82,39,"#e2efdf",water);
      text(66,94,"分水岭","center");
      for(const [i,[d,label]] of branches.entries()){
        path(d,"#a9beb1",5);
        trace(d,240,{delay:190+i*180});
        if(level==="field"){
          trace("M285 "+(59+i*30)+"l13-10m-7 11 11 7",38,{delay:720+i*150,width:2});
          for(let j=0;j<3;j++)reveal(rect(309+j*4,55+i*30,4,8,"#9fb98a",forest),960+i*180+j*140);
        }else text(259,54+i*30,label,"center");
      }
      text(170,148,level==="field"?"三条干渠再接支渠、斗渠":"三干渠在分水岭附近由上游分出","center");
    }
    function seedbed(showRoll){
      rect(26,70,119,60,"#d3b989",clay);
      for(const y of [78,93,108,122])path("M36 "+y+"h99","#9a7755",1.2);
      for(const [i,x] of [43,61,79,97,115,130].entries())reveal(dot(x,94,2.8,forest),i*80);
      if(showRoll){
        const roller=group();
        rect(100,66,24,62,"#bca782",clay,roller);
        path("M109 67V54h45l13 9m-57 58v12h32",ink,2,"none",roller);
        slide(roller,-68,0,1220,260);
      }else{
        const rake=group();
        path("M95 57l23 17m-8 9 15-15m-21 14 5 6m1-11 4 6m0-10 5 6m1-12 5 6",clay,2,"none",rake);
        slide(rake,-58,10,1050,240);
      }
      twoLines(showRoll?"滚过苗床，让盖土紧实":"种子落在土里，覆土要匀","苗圃操作 · 关系示意",161);
    }
    if(state==="build-ledge"||state==="aqueduct"){
      ditch(state==="aqueduct");
      return;
    }
    if(state==="three-branches"||state==="field-water"){
      branch(state==="field-water"?"field":"main");
      return;
    }
    if(state==="intake"||state==="grade"){
      mountain(21,51,298);
      if(state==="intake"){
        path("M25 113q36-18 78-13t190-5","#c0d4c6",10);
        trace("M25 113q36-18 78-13t190-5",282,{width:4});
        rect(101,87,14,34,"#d2b58b",clay);
        trace("M113 97h51l29-21h110",224,{delay:380,width:5});
        text(55,141,"浊漳河","center");
        text(134,133,"进水闸","center");
        text(253,69,"一部分河水进渠","center");
      }else{
        path("M29 91h49l39 7 62 9 130 17",clay,8);
        trace("M29 86h49l39 7 62 9 130 17",294,{width:5});
        text(64,79,"渠首 · 较高","center");
        text(254,143,"渠尾 · 较低，坡度夸张","center");
      }
      return;
    }
    if(state==="1962-rate"||state==="1963-rate"||state==="trial-rate"){
      const trial=state==="trial-rate";
      const first=state==="1962-rate";
      text(23,94,trial?"超过90%":first?"低于5%":"低于8%","number");
      text(179,75,trial?"试验林秋后清点":"多数苗木没能成活","head");
      text(179,104,trial?"多种记载均超过九成":"数字是报道给的上限");
      path("M24 126H315","#a8b298",7);
      if(trial)trace("M25 126H287",263,{tone:forest,width:6});
      else{
        const max=first?39:48;
        trace("M25 126H"+max,25,{tone:clay,width:6});
        path("M"+max+" 117v18",clay,1.4);
      }
      return;
    }
    if(state==="seedbed"||state==="roll-bed"){
      seedbed(state==="roll-bed");
      return;
    }
    if(state==="carry-water"||state==="workers"){
      mountain(17,59,137);
      path("M26 121q50 0 120-20","#a28a60",1.7,"none",root,{"stroke-dasharray":"4 4"});
      const load=group();
      path("M63 76l58 12m-51-10-3 19m48-10 1 18m-49-8h15l-3 13H70Zm43 8h16l-3 13h-10Z",clay,2,"#d4bd96",load);
      slide(load,-29,9,1250);
      twoLines(state==="workers"?"铁锨、抬筐、口粮":"翻山挑水","同一路上要往返");
      return;
    }
    if(state==="gate"||state==="measure"){
      rect(34,60,80,69,"#e0ebe0",water);
      trace("M23 111H130",110,{width:4});
      path("M68 126V65h19v61m-12-44h9m-9 11h9m-9 11h9",ink,2);
      if(state==="gate"){
        const blade=rect(61,96,34,30,"#ad8970",clay);
        move(blade,[{transform:"translateY(0)"},{transform:"translateY(-26px)"}],{duration:900,fill:"both"});
      }else reveal(dot(82,102,5,water),460);
      twoLines(state==="gate"?"根据春灌用水调闸":"记水位，也记流量","让下游用水接得上");
      return;
    }
    if(["outside-seedlings","dry-roots","cold-wind","better-roots","lift-seedlings"].includes(state)){
      const strong=["better-roots","lift-seedlings"].includes(state);
      const plant=group();
      roots(77,96,strong?59:26,plant,strong);
      if(state==="outside-seedlings")slide(plant,-47,0);
      if(state==="dry-roots"){
        const bead=dot(121,110,4,water);
        move(bead,[{transform:"translateY(-12px)",opacity:1},{transform:"translateY(13px)",opacity:0}],{duration:990,fill:"both"});
      }
      if(state==="cold-wind"){
        for(const [i,y] of [60,74,89].entries())trace("M18 "+y+"q32-8 96-3",104,{tone:"#6f8591",delay:i*180,width:1.5});
        move(plant,[{transform:"rotate(0deg)"},{transform:"rotate(8deg)"},{transform:"rotate(0deg)"}],{duration:1100,fill:"both"});
      }
      const copy={
        "outside-seedlings":["异地调来的苗","运到坝上再栽"],
        "dry-roots":["苗根失水","长途调运增加损伤"],
        "cold-wind":["坝上风大、干冷","外地苗难适应"],
        "better-roots":["苗矮一些、根旺一些","选能适应坝上的苗"],
        "lift-seedlings":["入秋选苗","顾着根部别干掉"],
      }[state];
      twoLines(...copy);
      return;
    }
    if(state==="basin"||state==="planting"||state==="forest-care"){
      mountain(20,57,152,1);
      mountain(163,55,150,1);
      path("M32 118q118 4 273-2",forest);
      for(const [i,x] of [109,145,175,211,242].entries()){
        const stem=group();
        fir(x,115,21+i%2*8,stem);
        if(state!=="basin")slide(stem,0,10,430,110*i);
        else stem.remove();
      }
      text(169,143,{basin:"三面环山，缓地适合机械下地",planting:"试着成片栽落叶松", "forest-care":"补植 · 日常巡视 · 防火"}[state],"center");
      return;
    }
    if(state==="lookout"||state==="lookout-log"){
      for(const [i,x] of [32,64,100,132].entries())fir(x,129,23+i%2*9);
      path("M65 106l13-49h24l14 49m-48-12h43M78 76h23M69 59l22-18 21 18Z",clay,2,"#e4d2af");
      if(state==="lookout")trace("M99 66l49-5m-49 6 58 12",100,{tone:forest,width:1.2});
      else{
        rect(111,56,28,38,paper,forest);
        for(const [i,y] of [64,72,80].entries())trace("M115 "+y+"h18",20,{tone:clay,width:1.4,delay:170*i});
      }
      twoLines(state==="lookout"?"望远镜看林区":"瞭望日志","把情况报给分场",164);
      return;
    }
    const pairs={
      "lin-county":[["上一段 · 四子王旗","草原上安家"],["河南林县","太行山东麓"]],
      shortage:[["1959年遇大旱","几条河先断流"],["旧渠缺来水","村民翻山挑水"]],
      "water-source":[["林县境内","旱季水源不稳"],["山西平顺","浊漳河仍有水"]],
      agreement:[["河南 · 林县提出","请从浊漳河引水"],["山西 · 同意引水","选侯壁断下作渠首"]],
      villagers:[["平顺王家庄等村","让出沿线用地"],["修渠工人","得到施工与后勤帮助"]],
      loss:[["民工发现掉土","吴祖太、李茂德到洞内"],["隧洞突然塌方","两人遇难"]],
      "young-builders":[["抽调300名青年","凿开岩壁"],["贯通后","这一段叫青年洞"]],
      "test-water":[["1964年底","总干渠试放水"],["水沿总干渠","到了分水岭"]],
      "open-water":[["山西平顺","浊漳河渠首"],["1965年4月5日","分水岭举行典礼"]],
      "finish-canal":[["1966年","三条干渠通水"],["1969年","支渠、斗渠配套"]],
      "canal-office":[["1965年 · 分水岭","成立管理所"],["随后 · 灌区","各段有人负责"]],
      "canal-care":[["沿渠道巡查","清淤、修闸"],["按时节","安排往下游送水"]],
      upland:[["前一段 · 河南林县","红旗渠"],["河北围场北部","高地 · 塞罕坝"]],
      "forest-team":[["王尚海、刘文仕","组织建场"],["年轻职工","来到坝上造林"]],
      "local-nursery":[["从外地调苗","不易适应"],["改在坝上育苗","选适合当地的苗"]],
      "six-students":[["陈彦娴等六人","从承德二中写信"],["刘文仕","林场接收她们"]],
      "stay-on":[["家里希望调回承德","陈彦娴选择留下"],["一直在林场工作","直到退休"]],
      "two-legacies":[["林县 · 红旗渠","量水、分水、巡渠"],["围场 · 塞罕坝","养苗、护林、防火"]],
      beijing:[["上一站 · 塞罕坝","从林区向南"],["1961年 · 北京","于敏的选择"]],
    };
    const pair=pairs[state];
    if(pair)nodes(...pair,state in waterCards?water:forest);
  }

  window.tourCanalForestStage={cards,draw};
})();
