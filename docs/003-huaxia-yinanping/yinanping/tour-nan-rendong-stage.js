(() => {
  const cards={
    scale:["paper","先找放得下望远镜的地方"],
    radio:["sky","射电望远镜 · 接收天体发来的无线电波"],
    travel:["land","北京 → 贵州 · 到现场查勘"],
    basin:["land","峰丛围着低地 · 大窝凼地形示意"],
    shield:["land","周围的山挡住一部分外来电波"],
    satellite:["paper","先看卫星图，再到实地复查"],
    survey:["paper","90处洼地画了详细地形图"],
    selected:["land","2006年 · 工程选定贵州平塘大窝凼"],
    guide:["land","杨朝明和杨天信给调查队带路"],
    climb:["land","石头和灌木之间，有些地方得攀着走"],
    rain:["land","问天气和落石 · 听住在山里的人怎么说"],
    homes:["paper","洼地里的12户人家要搬走"],
    move:["land","大窝凼 → 克度镇金星村"],
    shop:["paper","搬到镇上后，夫妻俩学做轮胎生意"],
    revisit:["land","2017年 · 搬迁户代表回洼地看望远镜"],
    start:["land","2011年 · 整理洼地和边坡"],
    ring:["land","沿洼地边缘架起支撑，索网挂在其上"],
    panels:["land","索网上逐片安装反射面板"],
    receiver:["sky","面板反射电波，由上方接收舱接收"],
    ceremony:["paper","2016年9月25日 · 望远镜落成启用"],
    tracking:["sky","跟踪天体 · 反射面和接收舱一起工作"],
    signal:["sky","2017年8月27日 · 稳定跟踪并接收信号"],
    loss:["paper","2017年9月15日 · 南仁东因病去世"],
    trial:["paper","2019年 · 向国内研究者试开放"],
    approved:["paper","2020年1月11日 · 通过国家验收"],
    star:["sky","2018年 · 小行星命名为南仁东星"],
    ongoing:["sky","团队继续观测，后来向全球开放"],
    next:["land","下一篇 · 2001年的海南外海"],
  };

  function draw({panel,state,svg,move}) {
    const ink="#3e574d", forest="#67846a", moss="#a5b692", field="#dde6ce";
    const paper="#f7eed7", brown="#9b7858", red="#955641", blue="#567f8f", night="#294850", gold="#ebc686";
    const root=svg(panel,"g",{class:"tour-nan-survey-illustration","aria-hidden":"true"});
    const g=(parent=root,attrs={})=>svg(parent,"g",attrs);
    const at=(x,y,parent=root)=>g(parent,{transform:"translate("+x+" "+y+")"});
    const rect=(x,y,w,h,fill=paper,stroke=brown,parent=root)=>
      svg(parent,"rect",{x,y,width:w,height:h,fill,stroke,rx:2});
    const dot=(cx,cy,r,fill,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const path=(d,stroke=ink,fill="none",parent=root,width=1.6,attrs={})=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs});
    function words(x,y,text,{size=14,fill=ink,parent=root}={}) {
      svg(parent,"text",{x,y,fill,"font-size":size,"font-weight":650,"text-anchor":"middle"}).textContent=text;
    }
    const note=text=>words(170,151,text,{size:13});
    function arrive(node,delay=0,x=0,y=6) {
      move(node,[{opacity:0,transform:"translate("+x+"px,"+y+"px)"},{opacity:1,transform:"translate(0,0)"}],
        {duration:580,delay,easing:"ease-out"});
    }
    function drawLine(d,color=ink,parent=root,duration=1050) {
      const trail=path(d,color,"none",parent,2.1,{pathLength:1});
      move(trail,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration,easing:"ease-out"});
    }
    function people(x,y,color,parent=root) {
      const h=g(at(x,y,parent));
      dot(0,-19,5.2,color,h);
      path("M0-13v14m-8-6 8-6 8 6M0 1l-6 10m6-10 6 10",color,"none",h,2.8);
      return h;
    }
    function hillside(sky=false) {
      rect(15,45,310,90,sky?night:"#eff0db",sky?night:moss);
      path("M16 122l35-50 28 11 18-27 40 51 34 10 34-13 35-45 16 14 15-19 53 71v10H16Z",
        sky?"#4c6a6c":forest,sky?"#4c655c":moss);
      path("M16 130l36-19 31 4 22-14 34 22 32 7 35-12 29-18 20 13 27-11 42 28v5H16Z",
        sky?"#698077":forest,sky?"#607a6b":field);
      if(sky)for(const [x,y] of [[42,63],[112,58],[197,54],[290,61]])dot(x,y,1.7,paper);
    }
    function house(x,y,parent=root) {
      const h=g(at(x,y,parent));
      rect(-14,-12,28,19,paper,ink,h);
      path("M-18-12L0-25l18 13Z",ink,red,h);
      rect(-4,-3,8,10,brown,ink,h);
      return h;
    }
    function follow(d,painter) {
      const trail=path(d,red,"none",root,1.45,{"stroke-dasharray":"4 5"});
      const actor=g(root,{"data-nan-travel":state});
      painter(actor);
      const length=trail.getTotalLength(), last=trail.getPointAtLength(length);
      actor.setAttribute("transform","translate("+last.x+" "+last.y+")");
      const frames=Array.from({length:15},(_,i)=>{
        const pos=trail.getPointAtLength(length*i/14);
        return {transform:"translate("+pos.x+"px,"+(pos.y-i%2)+"px)"};
      });
      move(actor,frames,{duration:2250,easing:"ease-in-out"});
    }
    function paired(left,right) {
      [left,right].forEach(([title,caption],i)=>{
        const x=92+i*156,h=g();
        rect(x-65,54,130,75,i?field:paper,brown,h);
        words(x,81,title,{size:16,parent:h});
        words(x,107,caption,{size:13,parent:h});
        arrive(h,i*180);
      });
    }
    function waves(tracking=false) {
      const signal=g(root,{"data-nan-signal":state});
      const pulse="M39 96h20l10 1 11-2 9 2h18l15-4 12 6 10-5 13 1h18l12-11 9 18 12-33 9 34 13-10 12 1 13-3 10 3h28";
      drawLine(pulse,tracking?gold:blue,signal,1560);
    }
    function reflector({surface="complete",sky=false,beams=false,tracking=false}={}) {
      hillside(sky);
      const edge=path("M60 90Q170 164 280 90",sky?paper:blue,"none",root,3.5);
      if(surface!=="ring") {
        const pieces=g(root,{"data-nan-reflector":surface});
        const cells=[
          "M64 92Q103 117 125 122L110 108Z",
          "M110 108L125 122Q143 128 168 128L153 117Z",
          "M153 117L168 128Q195 128 217 121L190 117Z",
          "M190 117L217 121Q247 114 275 92L238 109Z",
        ];
        cells.forEach((d,i)=>{
          const block=path(d,sky?paper:blue,i%2?"#a1bcc0":"#d5e2db",pieces,1.1);
          if(surface==="panels")arrive(block,140+i*155,0,-12);
        });
      }
      if(surface==="ring") {
        const net=g();
        for(const [x,y] of [[82,103],[107,115],[133,125],[170,128],[203,125],[234,114],[258,103]])
          path("M"+x+" "+y+"l"+(170-x)+" "+(115-y),ink,"none",net,1);
        arrive(edge,0);arrive(net,360);
      }
      if(beams||tracking) {
        const carriage=g(root,{"data-nan-receiver":state});
        path("M92 74l80-15 77 12",gold,"none",carriage,1.5);
        rect(160,60,23,12,gold,brown,carriage);
        if(tracking)move(carriage,[{transform:"translateX(-12px)"},{transform:"translateX(9px)"}],
          {duration:1690,easing:"ease-in-out"});
        const incoming=g();
        for(const [dx,x] of [[-26,106],[8,170],[43,229]]) {
          const d="M"+(x+dx)+" 49L"+x+" 110 173 72";
          drawLine(d,gold,incoming,1250);
        }
        dot(173,72,3.8,paper);
      }
    }

    switch(state) {
      case "scale":
        paired(["先定用途","接收微弱电波"],["先找地点","放得下大反射面"]);break;
      case "radio":
        rect(15,45,310,89,night,night);
        dot(65,86,6,gold);
        path("M78 78q14 9 0 18m12-23q23 13 0 28m14-35q34 18 0 36",gold,"none",root,1.4);
        drawLine("M122 87H252",paper);
        path("M249 75q-18 16 0 31h27q19-18 0-31Z",paper,blue);
        note("信号用线条示意 · 射电波本身不可见");break;
      case "travel":
        hillside();
        follow("M66 116Q136 101 192 105T275 83",h=>{
          rect(-26,-10,52,14,blue,ink,h);
          path("M-18-5h7m5 0h7m5 0h7m5 0h4",paper,"none",h,2);
          dot(-15,6,3,ink,h);dot(16,6,3,ink,h);
        });
        note("从北京进贵州 · 铁路方向示意");break;
      case "basin":
      case "shield":
      case "selected":
        hillside();
        if(state==="basin") {
          drawLine("M100 77Q169 143 238 77",red);
          words(168,76,"群山围出的洼地");
        }else if(state==="shield") {
          drawLine("M23 64q18 3 35 23m258-23q-19 6-34 23",blue);
          drawLine("M134 53l18 50m57-49-17 46",red);
          words(169,74,"减弱地面干扰",{size:13});
        }else {
          dot(172,120,7,red);
          words(171,76,"克度镇 · 大窝凼");
        }
        note(state==="selected"?"台址在克度镇，县城在东北方向":"山地剖面 · 形状和比例为示意");break;
      case "satellite":
      case "survey": {
        const drawing=g();
        rect(32,53,275,77,"#ecf0df",brown,drawing);
        for(const [i,[x,y]] of [[71,88],[120,104],[184,79],[242,102],[274,78]].entries()) {
          path("M"+(x-18)+" "+y+"q2-17 15-14 22-1 24 16-13 14-31 9Z",forest,"none",drawing,1.1);
          path("M"+(x-12)+" "+y+"q14-16 23 0-12 9-23 0Z",moss,"none",drawing,1.2);
          dot(x,y,i===2?5:2,i===2?red:moss,drawing);
        }
        arrive(drawing);
        note(state==="survey"?"90处画详图 · 据朱博勤回忆":"候选洼地先在图上圈出");
        break;
      }
      case "guide":
      case "climb":
        hillside();
        if(state==="climb")path("M238 80l6-28m-5 12-11-8m13 7 13-8",forest,"none",root,2.2);
        follow(state==="guide"?"M49 122Q114 98 152 114T257 84":"M91 121l31-16 29 4 18-17 28 2 28-26",h=>{
          people(-18,-5,blue,h);people(0,-6,forest,h);people(19,-7,red,h);
        });
        note(state==="guide"?"杨朝明、杨天信 · 带调查队入山":"攀着树枝和石头挪过去 · 山道示意");break;
      case "rain": {
        hillside();
        const rain=g();
        for(const x of [41,78,117,156,191,230,270,307])path("M"+x+" 54l-9 13m15 1-9 12",blue,"none",rain,1.15);
        move(rain,[{transform:"translateY(-8px)",opacity:0},{transform:"translateY(8px)",opacity:.9},
          {transform:"translateY(16px)",opacity:.32}],{duration:1530});
        note("下雨有无落石 · 听村民怎么说");break;
      }
      case "homes": {
        const row=g();
        for(let i=0;i<12;i++)house(47+(i%6)*49,81+Math.floor(i/6)*43,row);
        arrive(row);
        note("首批12户 · 只画户数，住家位置未详");break;
      }
      case "move":
      case "revisit": {
        hillside();house(60,106);house(269,91);
        follow(state==="move"?"M75 114Q143 131 257 96":"M255 97Q145 127 75 113",h=>{
          people(-8,-9,red,h);people(13,-10,blue,h);
          if(state==="move")rect(-17,-30,13,11,brown,ink,h);
        });
        note(state==="move"?"从凼底搬到镇上 · 方向示意":"从镇上回访旧居一带 · 彭勃讲解");break;
      }
      case "shop":
        rect(58,65,224,66,paper,brown);
        path("M53 68h234l-14-13H69Z",red,red);
        for(const x of [100,143,219]) {
          dot(x,105,15,ink);
          dot(x,105,7,paper);
        }
        arrive(people(180,106,red));
        note("杨天信和妻子 · 搬到镇上后");break;
      case "start":
        hillside();drawLine("M81 115Q170 137 261 115",red);
        note("先勘察和开挖，再修整边坡");break;
      case "ring":
        reflector({surface:"ring"});note("外圈支撑与索网示意");break;
      case "panels":
        reflector({surface:"panels"});note("面板拼合成反射面 · 数量示意");break;
      case "receiver":
      case "tracking":
        reflector({sky:true,beams:true,tracking:state==="tracking"});
        note(state==="receiver"?"地面反射面把电波汇到空中的接收舱":"瞄准一个天体，接收舱随观测调整");break;
      case "ceremony":
        paired(["2011年","大窝凼开工"],["2016年9月25日","设备落成 · 进入调试"]);break;
      case "signal":
        rect(15,45,310,90,night,night);
        path("M31 117H308M31 56v61",paper,"none",root,1.1);
        waves(true);note("示意波形 · 非观测原始数据");break;
      case "loss":
        paired(["2016年","南仁东出席落成仪式"],["2017年9月15日","南仁东因病去世"]);break;
      case "trial":
        paired(["2016年","建成 · 开始调试"],["2019年","通过工艺验收 · 试开放"]);break;
      case "approved":
        paired(["2019年","国内试开放"],["2020年1月11日","国家验收 · 正式运行"]);break;
      case "star": {
        rect(15,45,310,89,night,night);
        path("M89 104q53-66 146-35t-152 56q-27-15 6-33",blue,"none",root,1.1,{"stroke-dasharray":"3 5"});
        const star=g();dot(133,77,6,gold,star);words(218,108,"79694",{size:19,fill:paper,parent:star});
        arrive(star,130,0);
        note("南仁东星 · 小行星命名");break;
      }
      case "ongoing":
        reflector({sky:true,beams:true});
        note("调试、验收以后 · 开放给研究者继续观测");break;
      case "next":
        paired(["贵州平塘","大窝凼 · 天眼"],["海南陵水","下一段 · 海上搜寻"]);break;
    }
  }

  window.tourNanRendongStage={
    cards:Object.fromEntries(Object.entries(cards).map(([state,[kind,title]])=>[state,[kind,title,"",""]])),
    draw,
  };
})();
