(() => {
  const titles={
    papers:"北京 · 于敏早期的基础研究",
    study:"彭桓武小组 · 从参与到带组",
    invitation:"1961年1月12日 · 钱三强谈话",
    choice:"放下原来的研究 · 转入新任务",
    closed:"工作由此转入保密范围",
    teams:"1965年初 · 几个理论小组合在一起讨论",
    discussion:"鸣放会 · 年轻同事也能发言",
    schedule:"北京 · 能用计算机的时间有限",
    jiading:"上海嘉定 · 一起工作的人",
    prepare:"嘉定 · 分头准备计算",
    computer:"机房 · 轮到上机的同事",
    "paper-tape":"整理结果 · 从机器到纸带",
    "read-back":"拿到纸带 · 一项项读",
    recheck:"碰到数对不上 · 回头查",
    report:"进展传回北京 · 同事再复核",
    milestone:"1967年6月 · 首颗氢弹试验成功",
    family:"孙玉芹 · 知道丈夫出差",
    rooms:"北京 · 三代五口人，两间屋",
    kitchen:"家人休息时 · 于敏转到厨房工作",
    candy:"孩子记得的是上海奶糖",
    "family-later":"于辛长大后，渐渐知道父亲做什么",
    "second-choice":"后来又有一次机会回去做基础研究",
    award:"1999年 · 两弹一星功勋奖章",
    memory:"于辛翻出旧报纸，开始了解父亲",
    lankao:"下一篇 · 1962年，从北京到兰考",
  };
  const cards=Object.fromEntries(Object.entries(titles).map(([state,title])=>[
    state,[["family","rooms","kitchen","candy","family-later","memory"].includes(state)?"family":"research",title,"",""],
  ]));

  function draw({panel,state,svg,move}){
    const ink="#364b47", soft="#9e9b84", blue="#357185", rust="#a7573b", paper="#fffbef", tint="#e2ece8";
    const root=svg(panel,"g",{class:"tour-yu-min-illustration","aria-hidden":"true"});
    const rect=(x,y,width,height,fill=paper,stroke=soft,parent=root)=>
      svg(parent,"rect",{x,y,width,height,rx:3,stroke,fill});
    const path=(d,stroke=ink,width=1.7,fill="none",parent=root)=>
      svg(parent,"path",{d,stroke,fill,"stroke-width":width,"stroke-linecap":"round","stroke-linejoin":"round"});
    const dot=(cx,cy,r,fill=rust,parent=root)=>svg(parent,"circle",{cx,cy,r,fill});
    const text=(x,y,copy,small=false)=>{
      const node=svg(root,"text",{x,y,class:small?"tour-ym-note":"tour-ym-label","text-anchor":"middle"});
      node.textContent=copy;
      return node;
    };
    function slide(node,x,y,delay=0){
      move(node,[{transform:"translate("+x+"px,"+y+"px)",opacity:0},{transform:"translate(0,0)",opacity:1}],
        {duration:700,delay,fill:"both",easing:"ease-out"});
    }
    function reveal(node,delay=0){
      move(node,[{opacity:0},{opacity:1}],{duration:420,delay,fill:"both"});
    }
    function page(x,y,color=paper){
      const g=svg(root,"g",{});
      rect(x,y,34,43,color,soft,g);
      path(`M${x+7} ${y+11} h20 m-20 8 h20 m-20 8 h14`,soft,1.1,"none",g);
      return g;
    }
    function folder(x,y,closed=false){
      const g=svg(root,"g",{});
      path(`M${x} ${y+9}v-7h21l6 7h41v40H${x}Z`,soft,1.5,"#d4c29b",g);
      rect(x+1,y+15,66,34,closed?"#d2a489":"#eeddbc",soft,g);
      if(closed){
        path(`M${x+30} ${y+30} v-4 a5 5 0 0 1 10 0v4`,ink,1.7,"none",g);
        rect(x+29,y+30,12,10,rust,ink,g);
      }
      return g;
    }
    function arrow(x,y,length){
      const end=x+length;
      const head=length<0?6:-6;
      const node=path(`M${x} ${y}H${end}m${head} -5 ${-head} 5 ${head} 5`,rust,1.9);
      node.setAttribute("pathLength","1");
      move(node,[{strokeDasharray:"0 1"},{strokeDasharray:"1 0"}],{duration:780,fill:"both"});
    }
    function captionPair(first,second){
      text(81,125,first);
      text(253,125,second);
    }
    function workstation(x,y){
      const g=svg(root,"g",{});
      rect(x,y,75,49,"#c1d1cb",ink,g);
      rect(x+8,y+8,48,25,"#536760",ink,g);
      path(`M${x+10} ${y+42}h48`,ink,1.4,"none",g);
      dot(x+65,y+13,2.5,rust,g);
      dot(x+65,y+23,2.5,"#72876e",g);
      return g;
    }
    function tape(x,y){
      const g=svg(root,"g",{});
      path(`M${x} ${y}h88v21h-88Z`,soft,1.3,paper,g);
      path(`M${x+8} ${y+6}h72m-72 9h72`,"#b8ac92",1.1,"none",g);
      return g;
    }
    function people(x,y){
      const g=svg(root,"g",{});
      for(const [dx,color] of [[0,blue],[19,rust],[38,"#667650"]]){
        dot(x+dx,y,5,color,g);
        path(`M${x+dx-7} ${y+19}v-5a7 6 0 0 1 14 0v5Z`,color,1.2,color,g);
      }
      return g;
    }
    function locations(a,b,unit=""){
      captionPair(a,b);
      dot(81,79,7,blue);
      dot(253,79,8,rust);
      arrow(99,79,138);
      if(unit)text(167,105,unit,true);
    }
    switch(state){
      case "papers":
        slide(page(55,54),0,13);
        slide(page(85,58,tint),0,17,130);
        arrow(125,81,80);
        slide(people(232,69),0,12,360);
        captionPair("基础理论","论文与讨论");
        break;
      case "study":
      case "discussion":
      case "teams":
      case "jiading":
        rect(48,54,236,51,tint,"#769083");
        if(state==="study"||state==="teams"){
          const names=state==="study"?["彭桓武","于敏"]:["邓稼先","周光召","黄祖洽","于敏"];
          for(const [index,name] of names.entries())reveal(text(64+(index+.5)*204/names.length,84,name),index*115);
          text(166,128,state==="study"?"原子核理论小组":"各组带着问题一起讨论",true);
        }else{
          slide(people(69,70),0,14);
          slide(page(150,58),0,10,240);
          slide(people(228,70),0,14,410);
          text(166,128,state==="discussion"?"年轻人也可以发言":"孙和生、蔡少辉等赴沪，于敏分析结果",true);
        }
        break;
      case "invitation":
      case "choice":
      case "closed":
      case "second-choice":
        slide(page(65,57),0,12);
        arrow(116,81,89);
        slide(folder(219,52,state==="closed"),0,13,220);
        if(state==="invitation")captionPair("钱三强","于敏接手");
        if(state==="choice")captionPair("基础课题","接受新任务");
        if(state==="closed")captionPair("原先的论文","保密任务");
        if(state==="second-choice")captionPair("有机会回科学院","留在原来的团队");
        break;
      case "schedule":
        slide(workstation(45,55),0,14);
        arrow(140,79,57);
        slide(folder(214,54),0,11,300);
        captionPair("北京机时紧张","赴上海借机");
        break;
      case "prepare":
      case "computer":
      case "paper-tape":
      case "read-back":
      case "recheck":
      case "report": {
        const machineActive=["computer","paper-tape"].includes(state), check=["read-back","recheck","report"].includes(state);
        if(machineActive)slide(workstation(42,51),0,12);
        else slide(page(63,54),0,11);
        if(state==="recheck")arrow(217,79,-90);
        else arrow(138,79,71);
        if(check){
          slide(people(231,68),11,0,210);
          if(state==="recheck")reveal(text(167,104,"重新核对",true),420);
        }else slide(tape(215,64),-21,0,210);
        const labels={prepare:["准备计算","分工衔接"],computer:["轮流上机","接收纸带"],"paper-tape":["机房","整理结果"],"read-back":["拿到记录","逐项复核"],recheck:["回查机器","发现不一致"],report:["上海汇报","几组同事复核"]};
        captionPair(...labels[state]);
        break;
      }
      case "milestone":
        for(const [index,label] of ["1961年","1965年","1967年"].entries()){
          const x=60+index*106;
          reveal(dot(x,81,6,index===2?rust:blue),index*200);
          reveal(text(x,112,label),index*200);
        }
        arrow(69,81,196);
        text(165,137,"从接手研究到试验成功",true);
        break;
      case "rooms":
      case "kitchen":
        for(const [x,w,label,highlight] of [[20,93,"工作的一间",state==="rooms"],[120,86,"家里另一间",false],[213,98,"厨房",state==="kitchen"]]){
          rect(x,55,w,50,highlight?"#ead5bd":paper,highlight?rust:soft);
          text(x+w/2,84,label,true);
        }
        if(state==="kitchen")arrow(67,112,186);
        text(164,136,"生活关系示意 · 无房屋平面记录",true);
        break;
      case "candy":
        dot(83,77,9,blue);
        arrow(102,77,113);
        slide(path("M216 72l-10-8v25l10-7q13 11 28 0l12 7V64l-12 8q-15-11-28 0Z",soft,1.5,"#ead0aa"),-20,0,270);
        captionPair("从上海出差回来","托同事带奶糖");
        break;
      case "family":
      case "family-later":
      case "memory":
        slide(people(57,70),0,11);
        arrow(121,80,78);
        slide(state==="family"?folder(212,52,true):page(235,54,tint),0,10,240);
        if(state==="family")captionPair("孙玉芹","所做工作保密");
        if(state==="family-later")captionPair("儿子的记忆","后来了解到的工作");
        if(state==="memory")captionPair("于辛整理旧报纸","开始向同事求证");
        break;
      case "award":
        slide(path("M145 53h40l-9 20h-22Z",rust,1.5,"#cc8c63"),0,14);
        reveal(dot(165,88,17,"#c8a35d"),260);
        text(165,125,"公开授勋 · 1999年");
        break;
      case "lankao":
        locations("从北京","到河南兰考","拨回1962年");
        break;
    }
  }

  window.tourYuMinStage={cards,draw};
})();
