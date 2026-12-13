(() => {
  const entries={
    industry:["city","震前唐山 · 煤矿、工厂和铁路"],
    time:["ground","1976年7月28日 03:42 · 7.8级"],
    damage:["ground","住宅、厂房、交通同时受损"],
    epicenter:["ground","主震震中 · 按抗震纪念碑记载"],
    broken:["ground","铁路、桥梁同时受损"],
    search:["ground","从倒屋里出来，先找身边的人"],
    beam:["ground","刘俊明所记 · 梁下有一处空隙"],
    voices:["ground","夫妻呼救 · 吕静华在隔壁应声"],
    neighbors:["care","郭建平与邻里 · 合力帮一家人脱困"],
    unlisted:["care","另外四位救人者 · 当时没问到姓名"],
    phone:["ground","电话打不通 · 天亮接到电报"],
    shovel:["care","王建民进城 · 放下相机，拿起铁锨"],
    camera:["paper","后来留下的现场记录 · 王建民拍摄"],
    beds:["care","本地病床紧张 · 需要分流"],
    platform:["care","唐山北部 · 车灯照亮接驳站台"],
    window:["care","车门处转不过弯 · 从车窗递进担架"],
    onboard:["care","车厢改成临时病房 · 沿途照料"],
    receiving:["care","烟台 · 当地居民带担架来接"],
    hospital:["care","青岛 · 伤员分送各医院"],
    letter:["paper","从青岛寄信 · 刘丽青代笔"],
    home:["paper","丈夫先回唐山 · 孩子有邻居照顾过"],
    reunion:["care","九月初 · 杨树久在青岛见到妻子"],
    kept:["paper","家属保存的信封和信纸"],
    utilities:["city","先接通水电、道路和铁路"],
    shelters:["city","入冬前 · 先住进简易住房"],
    plan:["city","1979年起 · 重建全面展开"],
    apartments:["city","陡河以北 · 河北里首批住宅"],
    districts:["city","住宅、道路、管线与公共设施"],
    works:["memory","保留的遗址 · 原机车车辆厂铸钢车间"],
    registry:["paper","王蕾参与登记 · 家属邻居来报名字"],
    check:["paper","征集名单和档案 · 一项项核对"],
    document:["paper","熊明安找到单位证明 · 朋友帮办手续"],
    engraved:["memory","2017年 · 彭丛宾补刻熊春柏的名字"],
    archive:["memory","档案、家人和邻居一起留下记忆"],
  };
  const cards=Object.fromEntries(Object.entries(entries).map(([state,[kind,title]])=>[state,[kind,title,"",""]]));

  function draw({panel,state,svg,move}){
    const ink="#374b46", brick="#95654e", rust="#8c4a3b", slate="#5e7b87", mint="#819783";
    const pale="#dae1d3", stone="#bdad96", paper="#faf0d6", gold="#ae8858";
    const root=svg(panel,"g",{class:"tour-tangshan-illustration","aria-hidden":"true"});
    const group=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const box=(x,y,width,height,fill=paper,stroke=ink,parent=root)=>
      svg(parent,"rect",{x,y,width,height,rx:2.5,fill,stroke});
    const path=(d,stroke=ink,fill="none",parent=root,width=1.7,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-linecap":"round","stroke-linejoin":"round","stroke-width":width,...attrs});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    function label(x,y,value,parent=root){
      const el=svg(parent,"text",{x,y,class:"tour-tang-stage-text","text-anchor":"middle"});
      el.textContent=value;
    }
    function arrive(node,delay=0,x=0,y=9){
      move(node,[{opacity:0,transform:`translate(${x}px,${y}px)`},{opacity:1,transform:"translate(0,0)"}],
        {duration:650,delay,fill:"both",easing:"ease-out"});
    }
    function trace(d,color=slate,delay=0){
      const line=path(d,color,"none",root,2.1,{pathLength:1});
      move(line,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:1050,delay,fill:"both"});
    }
    function person(x,y,color,parent=root){
      dot(x,y,5,color,parent);
      path(`M${x-9} ${y+25}l3-14 6-4 7 4 2 14Z`,color,color,parent);
    }
    function dwelling(x,y,color=stone,{broken=false,parent=root}={}){
      const g=group(parent,{transform:`translate(${x} ${y})`});
      if(broken){
        path("M0 33V20l17-16 19 9 10-7 17 14v13Z",brick,color,g);
        path("M15 30 25 19l10 9m13-13-8 15",rust,"none",g,1.4);
      }else{
        box(0,13,63,29,color,brick,g);
        path("M-4 15 30 0 67 15Z",brick,"#a6896c",g);
        box(26,25,10,17,paper,brick,g);
      }
      return g;
    }
    function building(x,y,{w=59,h=55,fill=pale,parent=root}={}){
      const g=group(parent);
      box(x,y,w,h,fill,ink,g);
      for(let j=10;j<h-9;j+=15)for(let i=9;i<w-8;i+=16)box(x+i,y+j,7,6,paper,ink,g);
      return g;
    }
    function stretcher(x,y,parent=root){
      const g=group(parent);
      path(`M${x} ${y}h58m-48 3v5m39-5v5`,ink,"none",g,2);
      box(x+6,y-8,44,8,pale,slate,g);
      dot(x+12,y-11,3,mint,g);
      return g;
    }
    function railcar(){
      const g=group();
      box(76,65,189,52,"#d7e1d9",slate,g);
      for(const x of [93,130,168,206])box(x,75,23,20,paper,slate,g);
      box(241,75,13,35,pale,slate,g);
      for(const x of [102,134,216,248])dot(x,118,6,slate,g);
      path("M51 127h230m-230 6h230",stone,"none",g,1.7);
      return g;
    }
    function letter(x,y,{closed=false}={}){
      const g=group();
      if(closed){
        box(x,y,91,53,paper,brick,g);
        path(`M${x+1} ${y+3}l44 30 45-30`,gold,"none",g);
      }else{
        box(x,y,96,70,paper,gold,g);
        for(let line=y+13;line<y+65;line+=10)path(`M${x+11} ${line}h68`,gold,"none",g,1.1);
      }
      return g;
    }
    function rings(){
      const origin=group(root,{transform:"translate(169 89)"});
      for(let i=0;i<3;i++){
        const ring=svg(origin,"circle",{cx:0,cy:0,r:34,fill:"none",stroke:rust,"stroke-width":1.8});
        move(ring,[{transform:"scale(.1)",opacity:.1},{transform:"scale(1)",opacity:.52}],
          {duration:920,delay:i*185,fill:"both"});
      }
      dot(0,0,4,rust,origin);
    }
    if(state==="industry"){
      const g=group();
      dwelling(32,72,stone,{parent:g});
      building(119,59,{w:68,h:56,parent:g});
      path("M213 113V88l18-10v9l18-9v9l18-9v35Zm25-30V57h10v24",ink,stone,g);
      path("M25 123h281m-277 6h271",slate,"none",g);
      arrive(g);
      label(165,148,"冀东工业城区");
    }else if(state==="time"||state==="epicenter"){
      rings();
      label(169,145,state==="time"?"凌晨三点四十二分":"示意波纹不代表受灾边界");
    }else if(state==="damage"||state==="broken"||state==="search"){
      const left=dwelling(58,73,stone,{broken:true});
      const right=dwelling(192,79,stone,{broken:true});
      arrive(left,0,-8,-7);
      arrive(right,170,6,-7);
      if(state==="broken"){
        path("M25 126H123l8-13 21 17m28 0 22-13 9 12h104",slate,"none",root,2.6);
        label(170,150,"部分铁路和桥梁中断");
      }else if(state==="search"){
        const residents=group();
        person(113,109,ink,residents);
        person(161,111,brick,residents);
        person(232,109,slate,residents);
        arrive(residents,240,20,1);
        label(171,151,"幸存者就近寻找家人与邻居");
      }else label(170,145,"城区多处房屋倒塌");
    }else if(state==="beam"||state==="voices"||state==="neighbors"){
      const beam=group();
      path("M35 119l40-26 60-4 13 12h51l17-14 53 15 36 17Z",brick,stone,beam);
      path("M102 87l137-16 3 11-138 16Z",ink,"#c3c0ab",beam);
      arrive(beam,0,0,-12);
      if(state==="voices"){
        trace("M125 114q-10-15-25-15m117 15q10-16 25-16",slate,310);
        label(171,148,"相邻两处被困 · 轮流出声");
      }else if(state==="neighbors"){
        const helpers=group();
        person(82,74,brick,helpers);
        person(124,66,slate,helpers);
        person(253,69,ink,helpers);
        arrive(helpers,200,13,0);
        trace("M211 90l14-18m-9 5 9-5-1 10",rust,540);
        label(170,149,"附近居民合力施救");
      }else label(172,145,"梁下留下的空隙 · 剖面示意");
    }else if(state==="unlisted"){
      for(const [i,x] of [91,131,171,211,251].entries()){
        const g=group();
        person(x,80,i===0?brick:mint,g);
        arrive(g,170*i);
      }
      label(170,142,"记下的姓名 · 郭建平");
    }else if(state==="phone"){
      box(53,70,59,51,pale,slate);
      box(226,70,59,51,pale,slate);
      path("M113 96h39m35 0h38m-62-10 12 21m-12 0 12-21",rust,"none",root,2.4);
      label(82,100,"秦皇岛");
      label(256,100,"唐山");
      label(170,145,"震后电话中断");
    }else if(state==="shovel"||state==="camera"){
      const tools=group();
      box(66,74,77,41,"#aea796",ink,tools);
      dot(104,94,15,slate,tools);
      box(83,66,23,8,stone,ink,tools);
      path("M213 109l42-43m-44 38-12 8-4 15 17-4 8-12Z",ink,pale,tools,2.8);
      arrive(tools,180,state==="camera"?6:-9,2);
      label(106,149,"相机");
      label(225,149,"救援工具");
    }else if(state==="beds"||state==="hospital"||state==="reunion"){
      const g=group();
      if(state==="beds"){
        for(const x of [42,132,221])stretcher(x,109,g);
      }else{
        building(125,58,{w:90,h:64,parent:g});
        person(103,92,slate,g);
        person(241,92,brick,g);
      }
      arrive(g,180);
      label(171,147,state==="beds"?"伤员等待分流":state==="hospital"?"青岛医院接诊":"一家人重见");
    }else if(state==="platform"||state==="window"||state==="onboard"||state==="receiving"){
      const train=railcar();
      arrive(train,0,-23,0);
      if(state==="platform"){
        trace("M109 92v34m75-34v34m67-34v34",gold,570);
        person(55,101,brick);
        person(289,102,mint);
      }else if(state==="window"){
        const g=group();
        stretcher(175,95,g);
        arrive(g,350,64,31);
      }else if(state==="onboard"){
        const g=group();
        stretcher(93,103,g);
        stretcher(170,103,g);
        arrive(g,350);
        person(274,90,mint);
      }else{
        const g=group();
        stretcher(97,133,g);
        person(38,111,brick,g);
        person(283,108,mint,g);
        arrive(g,390,22,0);
      }
      if(state!=="receiving")label(171,152,state==="platform"?"重新打开车厢灯":state==="window"?"担架经车窗转入":"车厢里照料");
    }else if(state==="letter"||state==="home"||state==="kept"||state==="document"){
      const sheet=letter(62,56);
      const envelope=letter(188,76,{closed:true});
      arrive(sheet);
      arrive(envelope,230,22,0);
      label(165,149,{
        letter:"八月七日 · 到青岛的消息",home:"问到孩子的去处",kept:"家信保存了下来",document:"用单位证明补登遗漏的姓名",
      }[state]);
    }else if(state==="utilities"||state==="plan"||state==="apartments"||state==="districts"||state==="shelters"){
      if(state==="utilities"||state==="plan"||state==="districts"){
        path("M46 129h243m-223-20h206m-192 0V69m84 40V50m83 59V79",stone,"none",root,1.9);
        trace("M45 126H291m-208 0V62m81 64V55m86 71V61",slate,120);
      }
      if(state==="shelters"){
        for(const [i,x] of [41,131,220].entries())arrive(dwelling(x,75),i*230);
        label(170,147,"震后临时住房");
      }else if(state==="apartments"||state==="districts"){
        for(const [i,x] of [48,141,234].entries())arrive(building(x,68,{w:65,h:53}),i*230);
        label(170,148,state==="apartments"?"陡河以北 · 成片住宅":"居住片区与公共设施");
      }else label(170,148,state==="plan"?"重建规划 · 连通街区":"供水 · 电力 · 交通");
    }else if(state==="works"){
      path("M44 127V78l30 8 31-33 28 11 34 26 26-13 31 17 23-28 41 28v33Z",brick,stone);
      path("M74 116V90m52 31V73m48 48V99m64 22V94",rust,"none",root,2.9);
      label(174,149,"机车车辆厂遗址 · 示意");
    }else if(state==="registry"||state==="check"||state==="archive"){
      arrive(letter(67,51));
      arrive(letter(179,63),250);
      trace("M157 90h20",slate,300);
      label(113,147,state==="archive"?"档案":"登记");
      label(232,147,state==="registry"?"亲友的名字":"核对");
    }else if(state==="engraved"){
      box(37,51,267,78,"#d7d6ca",ink);
      for(const x of [68,119,219,264])path(`M${x} 62v55`,"#a29e8f","none",root,1.1);
      const display=group();
      box(129,72,85,35,"#ede5ce",gold,display);
      label(171,95,"熊春柏",display);
      arrive(display,360,0,5);
      label(170,151,"纪念墙补刻示意");
    }
  }

  window.tourTangshanEarthquakeStage={cards,draw};
})();
