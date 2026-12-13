(() => {
  const cards={
    capital:["paper","1950年代中期 · 北京","同仁医院在崇文门","从海峡到眼科门诊"],
    question:["paper","门诊里 · 沙眼为何要追查","重症会伤到视力","当时还没有确定病原"],
    clinic:["paper","老城里 · 从前门往东","正阳门 → 崇文门","同仁医院 · 东交民巷东口"],
    lid:["paper","眼部变化 · 位置示意","",""],
    cornea:["paper","倒睫可能损伤角膜 · 位置示意","",""],
    teams:["paper","1954年6月 · 两家机构合作","",""],
    clinical:["paper","同仁医院眼科 · 临床观察","张晓楼与同事","辨认、记录典型病例"],
    lab:["paper","北京生物制品研究所 · 实验室","",""],
    clue:["paper","显微镜下的线索 · 示意","",""],
    search:["paper","1954年6月—1955年6月 · 第一年的病例","",""],
    found:["paper","1955年 · 研究取得突破","",""],
    evidence:["paper","把病情和研究证据对起来","",""],
    "news-1956":["paper","《人民日报》· 1956年8月3日","",""],
    "journal-1956":["paper","《微生物学报》· 1956年","",""],
    "journal-1957":["paper","《中华医学杂志》英文版 · 1957年6月","",""],
    name:["paper","同一病原 · 名称随分类改变","",""],
    "news-1958":["paper","《人民日报》· 1958年9月22日","",""],
    dates:["paper","1958年9月 · 两条有日期的记录","",""],
    medal:["paper","1981年 · 追赠","国际沙眼防治组织","授予汤飞凡沙眼金质奖章"],
    stamp:["paper","1992年 · 纪念邮票","汤飞凡","姓名与生卒年"],
    continuity:["paper","共同工作继续","张晓楼、金秀英、王克乾等","眼科团队接着研究和防治"],
    field:["paper","1965年 · 大兴县农村","同仁医院巡回医疗队","张晓楼负责眼病防治组"],
    family:["paper","当年的报道 · 病人未具名","",""],
    screening:["paper","后来 · 走到学校和乡村","眼科与基层医务人员","查眼病、接诊与随访"],
    prevention:["paper","防治延伸到日常生活","",""],
    "public-health":["paper","2019年 · 世界卫生组织确认","",""],
    return:["paper","从病例到防治","",""],
    next:["paper","下一篇 · 北京，1958年","邓稼先","一次改做保密科研的调动"],
  };
  function draw({panel,state,title,detail,svg,move}){
    const ink="#2c463a", clay="#944e36", moss="#547557", paper="#fff4d8", flax="#d4bd8e", blue="#416a79";
    const root=svg(panel,"g",{"aria-hidden":"true"});
    const path=(d,stroke=ink,width=1.8,fill="none",attrs={})=>svg(root,"path",{
      d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round",...attrs,
    });
    const box=(x,y,width,height,fill=paper,stroke=flax,rx=3)=>svg(root,"rect",{x,y,width,height,rx,fill,stroke});
    const dot=(cx,cy,r,fill)=>svg(root,"circle",{cx,cy,r,fill});
    const text=(x,y,value,type="line")=>{
      const node=svg(root,"text",{x,y,class:"tour-tang-"+type});
      node.textContent=value;
      return node;
    };
    const reveal=(node,delay=0)=>move(node,[{opacity:0},{opacity:1}],{duration:390,delay,fill:"both"});
    const trace=(node,n)=>move(node,[{strokeDasharray:"0 "+n},{strokeDasharray:n+" 0"}],{duration:950,fill:"both"});
    function lineArrow(x,y,end,color=clay){
      trace(path("M"+x+" "+y+"H"+end+"m-6-5 6 5-6 5",color,1.9),end-x+15);
    }
    function sheet(x=29,y=56,w=83,h=76){
      box(x,y,w,h,paper,flax);
      path("M"+(x+11)+" "+(y+16)+"h"+(w-22),clay,2.3);
      for(let i=0;i<4;i++)path("M"+(x+11)+" "+(y+29+i*9)+"h"+(w-21-i%2*11),flax,1.2);
    }
    function eye(showCornea){
      box(18,53,129,82,"#ebe5cb",flax,4);
      path("M88 58Q130 69 124 100Q121 125 91 130",blue,2.2,"#d7e1d6");
      path("M32 75Q71 73 106 85Q111 92 101 101L73 97Q60 88 32 94",clay,2,"#d0a582");
      const tip=path("M109 87q11 5 11 14m-15-12q11 5 11 14m-15-11q10 4 10 12",ink,1.6);
      if(showCornea){
        reveal(dot(122,100,4,clay),340);
        trace(path("M121 100L159 100",clay,1.6),38);
      }else reveal(tip,160);
      text(168,76,showCornea?"睫毛向内磨擦角膜":"眼睑内侧留下疤","head");
      text(168,105,showCornea?"长期损伤可影响视力":"眼睑可能向内翻");
      text(168,132,showCornea?"蓝线指眼球前侧":"棕色指上眼睑");
    }
    const slots=(values,y=83)=>{
      const positions=values.length===3?[18,125,232]:[23,188];
      const w=values.length===3?90:127;
      values.forEach((value,i)=>{
        const x=positions[i];
        reveal(box(x,y-24,w,51,i===values.length-1?"#e3e8ce":paper,i===values.length-1?moss:flax),i*185);
        reveal(text(x+w/2,y+7,value,"center"),i*185);
        if(i+1<values.length)lineArrow(x+w+3,y+1,positions[i+1]-3,moss);
      });
    };
    function clinic(){
      box(27,88,93,42,paper,flax);
      path("M21 88l51-25 54 25Z",ink,1.4,"#dfc497");
      path("M73 97v19m-10-9h20",moss,2.6);
      path("M17 133h112",moss);
    }
    if(state==="lid"||state==="cornea"){
      eye(state==="cornea");
      return;
    }
    if(state==="teams"){
      box(20,58,133,65,"#e6ebd7",moss);
      box(186,58,133,65,"#f2dfc8",clay);
      text(86,83,"张晓楼 · 眼科","center");
      text(252,83,"汤飞凡 · 研究所","center");
      text(86,107,"接诊与观察","center");
      text(252,107,"查找病原线索","center");
      lineArrow(157,92,182,moss);
      return;
    }
    if(state==="lab"){
      path("M42 120h76m-53-4q39-10 36-32l-9-14m-41 31h27m-18-18 28-24m-27 16 24-20",blue,4);
      text(146,79,"汤飞凡与研究所同事","head");
      text(146,106,"黄元桐、李一飞等");
      text(146,130,"依据《人民日报》合作名单");
      return;
    }
    if(state==="clue"){
      svg(root,"circle",{cx:76,cy:97,r:37,fill:"#e9ebd5",stroke:moss,"stroke-width":2});
      path("M53 92Q61 72 86 77q20 11 15 29q-17 20-39 7z",moss,1.7,"#d9ddbd");
      reveal(dot(83,97,6,clay),310);
      trace(path("M90 98L126 98",clay,1.45),35);
      text(149,81,"细胞内的异常小团","head");
      text(149,109,"当时已观察到包涵体");
      text(149,133,"病原仍待查证");
      return;
    }
    if(state==="search"){
      text(26,105,"101","number");
      text(113,89,"份典型病例的记录","head");
      text(113,123,"这一阶段仍未找到病原");
      for(const x of [111,158,205,252])reveal(path("M"+x+" 136h39",flax,1.5),x);
      return;
    }
    if(state==="found"){
      slots(["病原找到","多例互证"]);
      text(169,130,"1955年 · 实验室取得证据","center");
      return;
    }
    if(state==="evidence"||state==="return"){
      const summary=state==="return";
      slots(summary?["眼科病例","研究成果","基层防治"]:["病例观察","病原证据","相互印证"]);
      return;
    }
    if(state==="journal-1957"){
      box(18,50,302,83,paper,flax);
      text(31,72,"沙眼病原研究","head");
      path("M28 82h281",flax);
      for(const [i,name] of ["汤飞凡","张晓楼","黄元桐","王克乾"].entries()){
        reveal(text(60+i*73,107,name,"center"),i*110);
      }
      text(168,148,"据期刊题录排版","center");
      return;
    }
    if(state==="name"){
      slots(["旧称 · 病毒","今名 · 衣原体"]);
      return;
    }
    if(state==="dates"){
      slots(["9月22日见报","9月30日去世"]);
      return;
    }
    if(state==="family"){
      sheet();
      text(147,77,"一对中年夫妇","head");
      text(147,105,"妻子重沙眼，已失明多年");
      text(147,132,"一家人担心进城诊治的花费");
      return;
    }
    if(state==="prevention"){
      slots(["筛查","诊治","清洁用水"]);
      return;
    }
    if(state==="public-health"){
      text(25,104,"2019","number");
      text(137,77,"世界卫生组织确认","head");
      text(137,103,"沙眼在中国已不再构成");
      text(137,127,"公共卫生问题");
      return;
    }
    if(state==="news-1956"||state==="journal-1956"||state==="news-1958"){
      sheet();
      const [copy,sub]={
        "news-1956":["初步找到砂眼病原","标题用当时的「砂眼」"],
        "journal-1956":["沙眼病原研究","刊载于《微生物学报》"],
        "news-1958":["公开批判会议","汤飞凡被当时报纸点名"],
      }[state];
      text(141,83,copy,"head");text(141,113,sub);
      return;
    }
    switch(state){
      case "capital": case "clinic": case "clinical": case "field": case "screening":
        clinic();
        break;
      case "medal":
        path("M58 74V56h40v18l-20 17Z",clay,1.5,"#b1744b");
        svg(root,"circle",{cx:78,cy:104,r:16,fill:"#d4aa62",stroke:clay,"stroke-width":1.5});
        break;
      case "stamp":
        box(41,54,69,80,"#efe3c6",moss,1);
        path("M48 62h55v65H48Z",moss,1.7,"none",{"stroke-dasharray":"2 2"});
        text(76,99,"1992","center");
        break;
      default:
        sheet();
    }
    text(142,85,title,"head");
    text(142,114,detail);
  }
  window.tourTangFeifanStage={cards,draw};
})();
