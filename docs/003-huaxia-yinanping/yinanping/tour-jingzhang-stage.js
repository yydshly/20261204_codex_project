(() => {
  "use strict";

  const cards={
    funding:["archive","1905年 · 自办京张铁路","用既有铁路收益筹款","由中国工程人员勘测、设计和施工。"],
    sections:["archive","1905年 · 筑路分三段","先认山前、关沟和山后三段","节点图按施工分段，长度并非比例。"],
    grade:["archive","南口至八达岭 · 高差示意","火车要从山沟爬上山脊","高度示意，非实测纵断面。"],
    choose:["archive","青龙桥 · 关沟选线","用折返分段爬坡，缩短穿山隧道","线路关系示意。"],
    portals:["archive","八达岭 · 隧道剖面示意","两端洞口相向开凿","先看山体两端。"],
    shafts:["archive","八达岭 · 隧道剖面示意","另从山上开两口竖井","竖井深度和间距为示意。"],
    faces:["archive","八达岭 · 隧道剖面示意","六个工作面可以同时推进","两端各一个，每口井下各两个。"],
    tools:["archive","詹天佑日记 · 开凿工具","工人在现场试过机器和手钻","这一段作业比较后，采用手钻。"],
    through:["archive","1908年5月 · 八达岭","各段凿进，最后在山里贯通","贯通位置示意。"],
    inbound:["archive","青龙桥 · 折返原理示意","① 由南口上坡，进站前拉后推","同一列车两头各有一台机车。"],
    stopped:["archive","青龙桥 · 折返原理示意","② 开过岔口，在站线上停下","只示一条站线和两股坡道。"],
    reversed:["archive","青龙桥 · 折返原理示意","③ 改道岔，原车尾成为车头","车身停在原处，行驶方向改变。"],
    outbound:["archive","青龙桥 · 折返原理示意","④ 走另一股道，驶向八达岭","原先从后面推的机车改作牵引。"],
    parallel:["archive","京张铁路工程草案 · 分段并行","山里开隧道，山后同时备料开工","原计划以骡车沿大道转运材料。"],
    dates:["archive","1909年 · 工程与运营的节点","铺轨、全线通车、举行典礼","典礼在南口，日期与全线通车分开。"],
    inspection:["archive","南口 · 验道专车","有工人随车学习验收","根据《京张路工撮影》照片释读。"],
    oldPhoto:["archive","《京张路工撮影》· 同生照相号","1909年的青龙桥车站","拍摄于旧线通车前后。"],
    awards:["archive","铁路工成之后 · 纪念执照","178面纪念奖牌","纪念馆藏有一张工程司获奖牌执照。"],
    protected:["memory","今日寻迹 · 关沟段","南口站、折返线、青龙桥站","老站房与詹天佑墓在保护范围内。"],
    modern:["memory","2019年12月30日 · 北京至张家口","京张高铁开通","北端为今张家口站，与1909年旧站分开。"],
  };
  const timeline=[["7月4日","最后一段铺轨"],["9月24日","全线通车"],["10月2日","南口典礼"]];
  const switchStates=new Set(["inbound","stopped","reversed","outbound"]);
  const tunnelStates=new Set(["portals","shafts","faces","through"]);

  function draw({panel,state,title,detail,svg,path,words,move}){
    const art=svg(panel,"g",{"aria-hidden":"true"});
    const label=(parent,x,y,text,style="copy")=>words(parent,x,y,text,"tour-jingzhang-"+style);
    const line=(parent,d,style)=>path(parent,d,"tour-jingzhang-"+style);
    const fade=(node,index=0)=>move(node,[{opacity:.12,transform:"translateY(3px)"},{opacity:1,transform:"translateY(0)"}],
      {duration:520,delay:index*150,easing:"ease-out"});
    const drawLine=(node,duration,delay=0)=>move(node,[{strokeDashoffset:node.getTotalLength()},{strokeDashoffset:0}],
      {duration,delay,easing:"ease-in-out"});

    function track(d){
      const rails=line(art,d,"track");
      svg(art,"path",{d,class:"tour-jingzhang-ties"});
      return rails;
    }
    function triangle(x,y,direction,parent=art){
      return line(parent,"M"+x+" "+y+"l"+(-direction*6)+" -3v6z","tip");
    }
    function trainPiece(index,lead,parent){
      const car=svg(parent,"g",{"data-train-car":index===0?"A":index===2?"B":"coach","data-leads":lead});
      const side=svg(car,"g",{transform:index===0?"scale(-1 1)":"scale(1 1)"});
      line(side,index===1?"M-12-4h24v9h-24Zm4 0v-4h16v4":
        "M-12 5V0h3v-5h3v3h8v-6h8v13Z","locomotive");
      for(const cx of [-6,6])svg(side,"circle",{cx,cy:5,r:2.2,class:"tour-jingzhang-wheel"});
      return car;
    }
    function animateTrain(rail){
      const full=rail.getTotalLength();
      const start=state==="inbound"?full-26:34;
      const finish=state==="outbound"?full-26:34;
      const reverse=state==="reversed"||state==="outbound";
      const steps=state==="inbound"||state==="outbound"?28:1;
      for (let index=0;index<3;index++){
        const car=trainPiece(index,index===(reverse?2:0),art);
        const frames=Array.from({length:steps+1},(_,i)=>{
          const t=i/steps;
          const at=start+(finish-start)*t+(index-1)*23;
          const p=rail.getPointAtLength(at);
          const a=rail.getPointAtLength(at-2),b=rail.getPointAtLength(at+2);
          const turn=Math.atan2(a.y-b.y,a.x-b.x)*180/Math.PI;
          // The locomotives face opposite ends; only the leading role changes.
          return {transform:"translate("+p.x+"px,"+(p.y-6)+"px) rotate("+turn+"deg)"};
        });
        car.style.transform=frames[0].transform;
        move(car,frames,{duration:state==="outbound"?2600:2350,
          easing:state==="inbound"?"cubic-bezier(.2,.55,.6,1)":state==="outbound"?"cubic-bezier(.55,0,.65,1)":"linear"});
      }
    }
    function drawSwitchback() {
      art.setAttribute("data-train-phase",state);
      const stub="M310 107H211";
      const south=stub+"Q183 107 165 123L44 151";
      const summit=stub+"Q177 107 140 94L39 84";
      const lower=track(south);
      const upper=track(summit);
      line(art,state==="inbound"||state==="stopped"?south:summit,"active-track");
      line(art,"M302 94v19m-3-19 9 0M211 103v8","signal");
      label(art,218,88,"站线 · 青龙桥","copy");
      label(art,15,76,"八达岭隧道","copy");
      label(art,15,168,"来向 · 南口","copy");
      const direction=state==="inbound"?1:state==="outbound"?-1:0;
      if(direction)triangle(direction>0?128:103,direction>0?134:90,direction);
      if(state==="stopped"||state==="reversed")label(art,238,132,state==="stopped"?"停车":"道岔改向","accent");
      animateTrain(state==="outbound"?upper:lower);
    }
    function drawTunnel(){
      const ground=line(art,"M18 147L52 113l31-9 38-28 33 10 30-15 28 13 25 4 37 23 45 36Z","hill");
      fade(ground);
      line(art,"M19 142H319","bed");
      label(art,18,160,"南洞口","copy");
      label(art,284,160,"北洞口","copy");
      if(state!=="portals"){
        for (const [i,x] of [127,209].entries()){
          const shaft=line(art,"M"+x+" "+(i===0?79:83)+"v63","shaft");
          const length=shaft.getTotalLength();
          shaft.setAttribute("stroke-dasharray",length);
          if(state==="shafts")drawLine(shaft,960,i*150);
          label(art,x-13,73,"竖井","copy");
        }
      }
      const faces=[["M20 142H64",64,1],["M316 142H272",272,-1]];
      if(state==="faces")faces.push(["M127 142H88",88,-1],["M127 142H160",160,1],["M209 142H174",174,-1],["M209 142H251",251,1]);
      if(state==="through"){
        const bore=line(art,"M19 142H319","boring");
        bore.setAttribute("stroke-dasharray",300);
        drawLine(bore,1450);
        label(art,145,163,"贯通","accent");
        return;
      }
      faces.forEach(([d,x,direction],i)=>{
        const mark=line(art,d,"boring");
        mark.setAttribute("data-working-face",i+1);
        mark.setAttribute("stroke-dasharray",mark.getTotalLength());
        drawLine(mark,740,(i%2)*120);
        fade(triangle(x,142,direction),i%2);
      });
    }
    function drawPhases(labels){
      labels.forEach(([tag,what],i)=>{
        const x=18+107*i;
        const item=svg(art,"g",{"data-step":i+1});
        svg(item,"rect",{x,y:83,width:91,height:57,rx:4,class:"tour-jingzhang-ticket"});
        label(item,x+45,104,tag,"center");
        label(item,x+45,125,what,"small-center");
        if(i)line(item,"M"+(x-14)+" 111h11l-4-3m4 3-4 3","guide");
        fade(item,i);
      });
    }

    label(art,17,60,title,"title");
    if(switchStates.has(state)){
      drawSwitchback();
      return;
    }
    if(tunnelStates.has(state)){
      drawTunnel();
      return;
    }
    if(state==="dates"||state==="sections"){
      drawPhases(state==="dates"?timeline:[["山前","丰台至南口"],["关沟","南口至岔道城"],["山后","岔道城至张家口"]]);
    } else if(state==="oldPhoto"){
      svg(art,"image",{x:20,y:71,width:134,height:90,href:"assets/tour/sources/jingzhang-qinglong-1909.webp",
        preserveAspectRatio:"xMidYMid meet"});
      label(art,163,102,"1909年 · 青龙桥车站");
      label(art,163,128,"同生照相号 · 公版","detail");
    } else if(state==="grade"||state==="choose"){
      const terrain=line(art,"M18 150l52-8 38-16 30 3 35-19 29-33 50 10 27-14 44 77Z","hill");
      fade(terrain);
      if(state==="grade"){
        line(art,"M19 137L107 121 164 100 207 82","bed");
        label(art,21,161,"南口","copy");
        label(art,177,76,"八达岭","copy");
      } else {
        line(art,"M20 136L229 103 141 97 301 80","active-track");
        label(art,222,125,"青龙桥折返","copy");
        label(art,254,72,"越岭","copy");
      }
    } else if(state==="tools"){
      line(art,"M40 135l51-55m-65 52 20 8m34-66 17 15m15 42 40-21 27 27","tool");
      label(art,190,102,"现场用手钻");
      label(art,190,128,"工具动作示意","detail");
    } else if(state==="inspection"){
      const engine=trainPiece(0,true,art);
      engine.style.transform="translate(97px,118px) scale(-1,1)";
      for(const x of [133,166])svg(art,"rect",{x,y:113,width:27,height:10,class:"tour-jingzhang-locomotive"});
      line(art,"M80 128H207","track");
      label(art,216,122,"验道专车","copy");
    } else if(state==="awards"){
      svg(art,"circle",{cx:51,cy:112,r:24,class:"tour-jingzhang-ticket"});
      line(art,"M44 108l7-7 7 7-7 12Z","guide");
      label(art,91,109,"178 面","accent");
      label(art,91,132,"验收之后议定制作","copy");
    } else {
      const figure=line(art,"M20 88h39v45H20zM28 100h23m-23 10h23m-23 10h23","tool");
      fade(figure);
      label(art,75,115,detail,"detail");
    }
  }

  window.tourJingzhangStage={cards,draw};
})();
